!(function() {
  "use strict";
  var t, e, r, n, o, i, a, c, u, s, l, f = {}, p = {};
  function h(t2) {
    var e2 = p[t2];
    if (void 0 !== e2) return e2.exports;
    var r2 = p[t2] = { exports: {} };
    return f[t2](r2, r2.exports, h), r2.exports;
  }
  h.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || Function("return this")();
    } catch (t2) {
      if ("object" == typeof window) return window;
    }
  })(), h.rv = function() {
    return "1.3.15";
  }, h.ruid = "bundler=rspack@1.3.15", (t = c || (c = {})).WINDOWS_PHONE = "Windows Phone", t.ANDROID = "android", t.IOS = "ios", t.PC = "pc", (e = u || (u = {})).MUSICAL_LY = "musical_ly", e.MUSICALLY_GO = "musically_go", e.TRILL = "trill", e.ULTRALITE = "ultralite", e.LEMON8 = "lemon8", e.TTLINK = "ttlink", (a = {})[u.LEMON8] = {}, a[u.TTLINK] = {}, a[u.MUSICAL_LY] = ((o = {})[c.IOS] = "33.4.0", o[c.ANDROID] = "23.1.0", o), a[u.TRILL] = ((i = {})[c.IOS] = "33.4.0", i[c.ANDROID] = "23.1.0", i), (r = s || (s = {})).STANDARD = "standard", r.AGENT = "agent";
  var y = function() {
    return "undefined" != typeof window ? window : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : void 0 !== h.g ? h.g : Function("return this")();
  }, d = function() {
    return y().TiktokAnalyticsObject || "ttq";
  }, _ = function() {
    return y()[d()];
  }, v = function(t2) {
    try {
      var e2 = _()._plugins || {};
      if (null != e2[t2]) return !!e2[t2];
      return true;
    } catch (t3) {
      return true;
    }
  };
  function g() {
    g = function() {
      return t2;
    };
    var t2 = {}, e2 = Object.prototype, r2 = e2.hasOwnProperty, n2 = Object.defineProperty || function(t3, e3, r3) {
      t3[e3] = r3.value;
    }, o2 = "function" == typeof Symbol ? Symbol : {}, i2 = o2.iterator || "@@iterator", a2 = o2.asyncIterator || "@@asyncIterator", c2 = o2.toStringTag || "@@toStringTag";
    function u2(t3, e3, r3) {
      return Object.defineProperty(t3, e3, { value: r3, enumerable: true, configurable: true, writable: true }), t3[e3];
    }
    try {
      u2({}, "");
    } catch (t3) {
      u2 = function(t4, e3, r3) {
        return t4[e3] = r3;
      };
    }
    function s2(t3, e3, r3, o3) {
      var i3, a3, c3, u3, s3 = Object.create((e3 && e3.prototype instanceof p2 ? e3 : p2).prototype);
      return n2(s3, "_invoke", { value: (i3 = t3, a3 = r3, c3 = new E(o3 || []), u3 = "suspendedStart", function(t4, e4) {
        if ("executing" === u3) throw Error("Generator is already running");
        if ("completed" === u3) {
          if ("throw" === t4) throw e4;
          return N();
        }
        for (c3.method = t4, c3.arg = e4; ; ) {
          var r4 = c3.delegate;
          if (r4) {
            var n3 = (function t5(e5, r5) {
              var n4 = r5.method, o5 = e5.iterator[n4];
              if (void 0 === o5) return r5.delegate = null, "throw" === n4 && e5.iterator.return && (r5.method = "return", r5.arg = void 0, t5(e5, r5), "throw" === r5.method) || "return" !== n4 && (r5.method = "throw", r5.arg = TypeError("The iterator does not provide a '" + n4 + "' method")), f2;
              var i4 = l2(o5, e5.iterator, r5.arg);
              if ("throw" === i4.type) return r5.method = "throw", r5.arg = i4.arg, r5.delegate = null, f2;
              var a4 = i4.arg;
              return a4 ? a4.done ? (r5[e5.resultName] = a4.value, r5.next = e5.nextLoc, "return" !== r5.method && (r5.method = "next", r5.arg = void 0), r5.delegate = null, f2) : a4 : (r5.method = "throw", r5.arg = TypeError("iterator result is not an object"), r5.delegate = null, f2);
            })(r4, c3);
            if (n3) {
              if (n3 === f2) continue;
              return n3;
            }
          }
          if ("next" === c3.method) c3.sent = c3._sent = c3.arg;
          else if ("throw" === c3.method) {
            if ("suspendedStart" === u3) throw u3 = "completed", c3.arg;
            c3.dispatchException(c3.arg);
          } else "return" === c3.method && c3.abrupt("return", c3.arg);
          u3 = "executing";
          var o4 = l2(i3, a3, c3);
          if ("normal" === o4.type) {
            if (u3 = c3.done ? "completed" : "suspendedYield", o4.arg === f2) continue;
            return { value: o4.arg, done: c3.done };
          }
          "throw" === o4.type && (u3 = "completed", c3.method = "throw", c3.arg = o4.arg);
        }
      }) }), s3;
    }
    function l2(t3, e3, r3) {
      try {
        return { type: "normal", arg: t3.call(e3, r3) };
      } catch (t4) {
        return { type: "throw", arg: t4 };
      }
    }
    t2.wrap = s2;
    var f2 = {};
    function p2() {
    }
    function h2() {
    }
    function y2() {
    }
    var d2 = {};
    u2(d2, i2, function() {
      return this;
    });
    var _2 = Object.getPrototypeOf, v2 = _2 && _2(_2(T([])));
    v2 && v2 !== e2 && r2.call(v2, i2) && (d2 = v2);
    var m2 = y2.prototype = p2.prototype = Object.create(d2);
    function b2(t3) {
      ["next", "throw", "return"].forEach(function(e3) {
        u2(t3, e3, function(t4) {
          return this._invoke(e3, t4);
        });
      });
    }
    function w2(t3, e3) {
      var o3;
      n2(this, "_invoke", { value: function(n3, i3) {
        function a3() {
          return new e3(function(o4, a4) {
            !(function n4(o5, i4, a5, c3) {
              var u3 = l2(t3[o5], t3, i4);
              if ("throw" !== u3.type) {
                var s3 = u3.arg, f3 = s3.value;
                return f3 && "object" == typeof f3 && r2.call(f3, "__await") ? e3.resolve(f3.__await).then(function(t4) {
                  n4("next", t4, a5, c3);
                }, function(t4) {
                  n4("throw", t4, a5, c3);
                }) : e3.resolve(f3).then(function(t4) {
                  s3.value = t4, a5(s3);
                }, function(t4) {
                  return n4("throw", t4, a5, c3);
                });
              }
              c3(u3.arg);
            })(n3, i3, o4, a4);
          });
        }
        return o3 = o3 ? o3.then(a3, a3) : a3();
      } });
    }
    function O2(t3) {
      var e3 = { tryLoc: t3[0] };
      1 in t3 && (e3.catchLoc = t3[1]), 2 in t3 && (e3.finallyLoc = t3[2], e3.afterLoc = t3[3]), this.tryEntries.push(e3);
    }
    function I(t3) {
      var e3 = t3.completion || {};
      e3.type = "normal", delete e3.arg, t3.completion = e3;
    }
    function E(t3) {
      this.tryEntries = [{ tryLoc: "root" }], t3.forEach(O2, this), this.reset(true);
    }
    function T(t3) {
      if (t3) {
        var e3 = t3[i2];
        if (e3) return e3.call(t3);
        if ("function" == typeof t3.next) return t3;
        if (!isNaN(t3.length)) {
          var n3 = -1, o3 = function e4() {
            for (; ++n3 < t3.length; ) if (r2.call(t3, n3)) return e4.value = t3[n3], e4.done = false, e4;
            return e4.value = void 0, e4.done = true, e4;
          };
          return o3.next = o3;
        }
      }
      return { next: N };
    }
    function N() {
      return { value: void 0, done: true };
    }
    return h2.prototype = y2, n2(m2, "constructor", { value: y2, configurable: true }), n2(y2, "constructor", { value: h2, configurable: true }), h2.displayName = u2(y2, c2, "GeneratorFunction"), t2.isGeneratorFunction = function(t3) {
      var e3 = "function" == typeof t3 && t3.constructor;
      return !!e3 && (e3 === h2 || "GeneratorFunction" === (e3.displayName || e3.name));
    }, t2.mark = function(t3) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t3, y2) : (t3.__proto__ = y2, u2(t3, c2, "GeneratorFunction")), t3.prototype = Object.create(m2), t3;
    }, t2.awrap = function(t3) {
      return { __await: t3 };
    }, b2(w2.prototype), u2(w2.prototype, a2, function() {
      return this;
    }), t2.AsyncIterator = w2, t2.async = function(e3, r3, n3, o3, i3) {
      void 0 === i3 && (i3 = Promise);
      var a3 = new w2(s2(e3, r3, n3, o3), i3);
      return t2.isGeneratorFunction(r3) ? a3 : a3.next().then(function(t3) {
        return t3.done ? t3.value : a3.next();
      });
    }, b2(m2), u2(m2, c2, "Generator"), u2(m2, i2, function() {
      return this;
    }), u2(m2, "toString", function() {
      return "[object Generator]";
    }), t2.keys = function(t3) {
      var e3 = Object(t3), r3 = [];
      for (var n3 in e3) r3.push(n3);
      return r3.reverse(), function t4() {
        for (; r3.length; ) {
          var n4 = r3.pop();
          if (n4 in e3) return t4.value = n4, t4.done = false, t4;
        }
        return t4.done = true, t4;
      };
    }, t2.values = T, E.prototype = { constructor: E, reset: function(t3) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(I), !t3) for (var e3 in this) "t" === e3.charAt(0) && r2.call(this, e3) && !isNaN(+e3.slice(1)) && (this[e3] = void 0);
    }, stop: function() {
      this.done = true;
      var t3 = this.tryEntries[0].completion;
      if ("throw" === t3.type) throw t3.arg;
      return this.rval;
    }, dispatchException: function(t3) {
      if (this.done) throw t3;
      var e3 = this;
      function n3(r3, n4) {
        return a3.type = "throw", a3.arg = t3, e3.next = r3, n4 && (e3.method = "next", e3.arg = void 0), !!n4;
      }
      for (var o3 = this.tryEntries.length - 1; o3 >= 0; --o3) {
        var i3 = this.tryEntries[o3], a3 = i3.completion;
        if ("root" === i3.tryLoc) return n3("end");
        if (i3.tryLoc <= this.prev) {
          var c3 = r2.call(i3, "catchLoc"), u3 = r2.call(i3, "finallyLoc");
          if (c3 && u3) {
            if (this.prev < i3.catchLoc) return n3(i3.catchLoc, true);
            if (this.prev < i3.finallyLoc) return n3(i3.finallyLoc);
          } else if (c3) {
            if (this.prev < i3.catchLoc) return n3(i3.catchLoc, true);
          } else {
            if (!u3) throw Error("try statement without catch or finally");
            if (this.prev < i3.finallyLoc) return n3(i3.finallyLoc);
          }
        }
      }
    }, abrupt: function(t3, e3) {
      for (var n3 = this.tryEntries.length - 1; n3 >= 0; --n3) {
        var o3 = this.tryEntries[n3];
        if (o3.tryLoc <= this.prev && r2.call(o3, "finallyLoc") && this.prev < o3.finallyLoc) {
          var i3 = o3;
          break;
        }
      }
      i3 && ("break" === t3 || "continue" === t3) && i3.tryLoc <= e3 && e3 <= i3.finallyLoc && (i3 = null);
      var a3 = i3 ? i3.completion : {};
      return a3.type = t3, a3.arg = e3, i3 ? (this.method = "next", this.next = i3.finallyLoc, f2) : this.complete(a3);
    }, complete: function(t3, e3) {
      if ("throw" === t3.type) throw t3.arg;
      return "break" === t3.type || "continue" === t3.type ? this.next = t3.arg : "return" === t3.type ? (this.rval = this.arg = t3.arg, this.method = "return", this.next = "end") : "normal" === t3.type && e3 && (this.next = e3), f2;
    }, finish: function(t3) {
      for (var e3 = this.tryEntries.length - 1; e3 >= 0; --e3) {
        var r3 = this.tryEntries[e3];
        if (r3.finallyLoc === t3) return this.complete(r3.completion, r3.afterLoc), I(r3), f2;
      }
    }, catch: function(t3) {
      for (var e3 = this.tryEntries.length - 1; e3 >= 0; --e3) {
        var r3 = this.tryEntries[e3];
        if (r3.tryLoc === t3) {
          var n3 = r3.completion;
          if ("throw" === n3.type) {
            var o3 = n3.arg;
            I(r3);
          }
          return o3;
        }
      }
      throw Error("illegal catch attempt");
    }, delegateYield: function(t3, e3, r3) {
      return this.delegate = { iterator: T(t3), resultName: e3, nextLoc: r3 }, "next" === this.method && (this.arg = void 0), f2;
    } }, t2;
  }
  function m(t2, e2, r2) {
    return (m = !(function() {
      if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return false;
      if ("function" == typeof Proxy) return true;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        })), true;
      } catch (t3) {
        return false;
      }
    })() ? function(t3, e3, r3) {
      var n2 = [null];
      n2.push.apply(n2, e3);
      var o2 = new (Function.bind.apply(t3, n2))();
      return r3 && b(o2, r3.prototype), o2;
    } : Reflect.construct.bind()).apply(null, arguments);
  }
  function b(t2, e2) {
    return (b = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t3, e3) {
      return t3.__proto__ = e3, t3;
    })(t2, e2);
  }
  var w = { error: [] };
  (n = l || (l = {})).LOAD_START = "load_start", n.LOAD_END = "load_end", n.BEFORE_INIT = "before_init", n.INIT_START = "init_start", n.INIT_END = "init_end", n.JSB_INIT_START = "jsb_init_start", n.JSB_INIT_END = "jsb_init_end", n.BEFORE_AD_INFO_INIT_START = "before_ad_info_init_start", n.AD_INFO_INIT_START = "ad_info_init_start", n.AD_INFO_INIT_END = "ad_info_init_end", n.IDENTIFY_INIT_START = "identify_init_start", n.IDENTIFY_INIT_END = "identify_init_end", n.PLUGIN_INIT_START = "_init_start", n.PLUGIN_INIT_END = "_init_end", n.PIXEL_SEND = "pixel_send", n.PIXEL_SEND_PCM = "pixel_send_PCM", n.JSB_SEND = "jsb_send", n.HTTP_SEND = "http_send", n.HANDLE_CACHE = "handle_cache", n.INIT_ERROR = "init_error", n.PIXEL_EMPTY = "pixel_empty", n.JSB_ERROR = "jsb_error", n.API_ERROR = "api_error", n.PLUGIN_ERROR = "plugin_error", n.CUSTOM_INFO = "custom_info", n.CUSTOM_ERROR = "custom_error", n.CUSTOM_TIMER = "custom_timer";
  try {
    let I = function(t2) {
      return null === t2 ? "NULL" : void 0 === t2 ? "UNDEFINED" : "[object Object]" === Object.prototype.toString.call(t2) || "[object Array]" === Object.prototype.toString.call(t2) ? JSON.stringify(t2) : t2.toString();
    };
    (function() {
      if (/function bind\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(Function.prototype.bind.toString())) return true;
      function t2() {
      }
      return new (t2.bind.apply(t2, [void 0, 1]))() instanceof t2;
    })() && !Function.prototype._ttq_bind ? Object.defineProperty(Function.prototype, "_ttq_bind", { value: Function.prototype.bind, enumerable: false, writable: false, configurable: false }) : Function.prototype._ttq_bind || Object.defineProperty(Function.prototype, "_ttq_bind", { value: function(t2) {
      if ("function" != typeof this) throw TypeError("What is being called by bind is not a function.");
      var e2 = t2 || window, r2 = Array.prototype.slice.call(arguments).slice(1), n2 = /* @__PURE__ */ Symbol("key");
      return e2[n2] = this, function t3() {
        return this instanceof t3 ? m(e2[n2], r2.concat(Array.prototype.slice.call(arguments))) : e2[n2].apply(e2, r2.concat(Array.prototype.slice.call(arguments)));
      };
    }, enumerable: false, writable: false, configurable: false }), Object._ttq_keys || (Object._ttq_keys = function(t2) {
      try {
        if (Array.isArray(t2)) return Object.keys(t2).filter(function(t3) {
          return -1 === ["each", "eachSlice", "all", "any", "collect", "detect", "findAll", "grep", "include", "inGroupsOf", "inject", "invoke", "max", "min", "partition", "pluck", "reject", "sortBy", "toArray", "zip", "size", "inspect", "select", "member", "_reverse", "_each", "clear", "first", "last", "compact", "flatten", "without", "uniq", "intersect", "clone", "toJSON", "remove", "swap", "putAll"].indexOf(t3);
        });
        return Object.keys(t2);
      } catch (e2) {
        return Object.keys(t2);
      }
    });
    var O = d();
    /function Map\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(Map.toString()) ? window[O]._ttq_map = Map : window[O]._ttq_map || (window[O]._ttq_map = function() {
      this.items = {}, this.size = 0;
    }, window[O]._ttq_map.prototype.set = function(t2, e2) {
      return !this.has(t2) && (this.items[I(t2)] = e2, this.size++), this;
    }, window[O]._ttq_map.prototype.get = function(t2) {
      return this.items[I(t2)];
    }, window[O]._ttq_map.prototype.has = function(t2) {
      return void 0 !== this.items[I(t2)];
    }, window[O]._ttq_map.prototype.delete = function(t2) {
      return this.has(t2) && (delete this.items[I(t2)], this.size--), this;
    }, window[O]._ttq_map.prototype.clear = function() {
      this.items = {}, this.size = 0;
    }, window[O]._ttq_map.prototype.keys = function() {
      var t2 = g().mark(n2), e2 = [];
      for (var r2 in this.items) this.has(r2) && e2.push(r2);
      function n2() {
        return g().wrap(function(t3) {
          for (; ; ) switch (t3.prev = t3.next) {
            case 0:
              return t3.delegateYield(e2, "t0", 1);
            case 1:
            case "end":
              return t3.stop();
          }
        }, t2);
      }
      return n2();
    }, window[O]._ttq_map.prototype.values = function() {
      var t2 = g().mark(n2), e2 = [];
      for (var r2 in this.items) this.has(r2) && e2.push(this.items[r2]);
      function n2() {
        return g().wrap(function(t3) {
          for (; ; ) switch (t3.prev = t3.next) {
            case 0:
              return t3.delegateYield(e2, "t0", 1);
            case 1:
            case "end":
              return t3.stop();
          }
        }, t2);
      }
      return n2();
    }), (function() {
      if (/function create\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(Map.toString())) {
        Object._ttq_create = Object.create;
        return;
      }
      Object._ttq_create = /* @__PURE__ */ (function() {
        function t2() {
        }
        var e2 = Object.prototype.hasOwnProperty;
        return function(r2, n2) {
          if ("object" != typeof r2 && "function" != typeof r2) throw TypeError("Object prototype may only be an Object or null");
          t2.prototype = r2;
          var o2 = new t2();
          return t2.prototype = null, null != n2 && Object.keys(n2).forEach(function(t3) {
            var r3 = n2[t3];
            if ("object" == typeof r3 && null !== r3) e2.call(r3, "value") ? o2[t3] = r3.value : ("function" == typeof r3.get || "function" == typeof r3.set) && Object.defineProperty(o2, t3, r3);
            else throw TypeError("Property description must be an object: " + r3);
          }), o2;
        };
      })();
    })();
  } catch (t2) {
    !(function(t3, e2, r2, n2) {
      void 0 === r2 && (r2 = {}), void 0 === n2 && (n2 = false);
      try {
        var o2 = _(), i2 = null == o2.getPlugin ? void 0 : o2.getPlugin("Monitor");
        i2 && i2.error && "function" == typeof i2.error ? i2.error.call(i2, t3, e2, r2, n2) : v("Monitor") && w.error.push({ event: t3, err: e2, detail: r2, withoutJSB: n2 });
      } catch (t4) {
      }
    })(l.INIT_ERROR, t2);
  }
})();
!(function() {
  var t = { 278: function(t2, e2, r2) {
    t2 = r2.nmd(t2);
    var n, o = "__lodash_hash_undefined__", i = "[object Arguments]", a = "[object Boolean]", c = "[object Date]", u = "[object Function]", s = "[object GeneratorFunction]", l = "[object Map]", f = "[object Number]", h = "[object Object]", p = "[object Promise]", d = "[object RegExp]", v = "[object Set]", _ = "[object String]", m = "[object Symbol]", g = "[object WeakMap]", y = "[object ArrayBuffer]", E = "[object DataView]", b = "[object Float32Array]", w = "[object Float64Array]", O = "[object Int8Array]", I = "[object Int16Array]", T = "[object Int32Array]", S = "[object Uint8Array]", R = "[object Uint8ClampedArray]", N = "[object Uint16Array]", L = "[object Uint32Array]", A = /\w*$/, x = /^\[object .+?Constructor\]$/, P = /^(?:0|[1-9]\d*)$/, C = {};
    C[i] = C["[object Array]"] = C[y] = C[E] = C[a] = C[c] = C[b] = C[w] = C[O] = C[I] = C[T] = C[l] = C[f] = C[h] = C[d] = C[v] = C[_] = C[m] = C[S] = C[R] = C[N] = C[L] = true, C["[object Error]"] = C[u] = C[g] = false;
    var k = "object" == typeof r2.g && r2.g && r2.g.Object === Object && r2.g, D = "object" == typeof self && self && self.Object === Object && self, M = k || D || Function("return this")(), j = e2 && !e2.nodeType && e2, F = j && t2 && !t2.nodeType && t2, U = F && F.exports === j;
    function G(t3, e3) {
      return t3.set(e3[0], e3[1]), t3;
    }
    function H(t3, e3) {
      return t3.add(e3), t3;
    }
    function V(t3, e3, r3, n2) {
      var o2 = -1, i2 = t3 ? t3.length : 0;
      for (n2 && i2 && (r3 = t3[++o2]); ++o2 < i2; ) r3 = e3(r3, t3[o2], o2, t3);
      return r3;
    }
    function q(t3) {
      var e3 = false;
      if (null != t3 && "function" != typeof t3.toString) try {
        e3 = !!(t3 + "");
      } catch (t4) {
      }
      return e3;
    }
    function B(t3) {
      var e3 = -1, r3 = Array(t3.size);
      return t3.forEach(function(t4, n2) {
        r3[++e3] = [n2, t4];
      }), r3;
    }
    function K(t3, e3) {
      return function(r3) {
        return t3(e3(r3));
      };
    }
    function W(t3) {
      var e3 = -1, r3 = Array(t3.size);
      return t3.forEach(function(t4) {
        r3[++e3] = t4;
      }), r3;
    }
    var Y = Array.prototype, J = Function.prototype, X = Object.prototype, z = M["__core-js_shared__"], Q = (n = /[^.]+$/.exec(z && z.keys && z.keys.IE_PROTO || "")) ? "Symbol(src)_1." + n : "", Z = J.toString, $ = X.hasOwnProperty, tt = X.toString, te = RegExp("^" + Z.call($).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"), tr = U ? M.Buffer : void 0, tn = M.Symbol, to = M.Uint8Array, ti = K(Object.getPrototypeOf, Object), ta = Object.create, tc = X.propertyIsEnumerable, tu = Y.splice, ts = Object.getOwnPropertySymbols, tl = tr ? tr.isBuffer : void 0, tf = K(Object.keys, Object), th = tk(M, "DataView"), tp = tk(M, "Map"), td = tk(M, "Promise"), tv = tk(M, "Set"), t_ = tk(M, "WeakMap"), tm = tk(Object, "create"), tg = tF(th), ty = tF(tp), tE = tF(td), tb = tF(tv), tw = tF(t_), tO = tn ? tn.prototype : void 0, tI = tO ? tO.valueOf : void 0;
    function tT(t3) {
      var e3 = -1, r3 = t3 ? t3.length : 0;
      for (this.clear(); ++e3 < r3; ) {
        var n2 = t3[e3];
        this.set(n2[0], n2[1]);
      }
    }
    function tS(t3) {
      var e3 = -1, r3 = t3 ? t3.length : 0;
      for (this.clear(); ++e3 < r3; ) {
        var n2 = t3[e3];
        this.set(n2[0], n2[1]);
      }
    }
    function tR(t3) {
      var e3 = -1, r3 = t3 ? t3.length : 0;
      for (this.clear(); ++e3 < r3; ) {
        var n2 = t3[e3];
        this.set(n2[0], n2[1]);
      }
    }
    function tN(t3) {
      this.__data__ = new tS(t3);
    }
    function tL(t3, e3, r3) {
      var n2 = t3[e3];
      $.call(t3, e3) && tU(n2, r3) && (void 0 !== r3 || e3 in t3) || (t3[e3] = r3);
    }
    function tA(t3, e3) {
      for (var r3 = t3.length; r3--; ) if (tU(t3[r3][0], e3)) return r3;
      return -1;
    }
    function tx(t3) {
      var e3 = new t3.constructor(t3.byteLength);
      return new to(e3).set(new to(t3)), e3;
    }
    function tP(t3, e3, r3, n2) {
      r3 || (r3 = {});
      for (var o2 = -1, i2 = e3.length; ++o2 < i2; ) {
        var a2 = e3[o2], c2 = n2 ? n2(r3[a2], t3[a2], a2, r3, t3) : void 0;
        tL(r3, a2, void 0 === c2 ? t3[a2] : c2);
      }
      return r3;
    }
    function tC(t3, e3) {
      var r3, n2, o2 = t3.__data__;
      return ("string" == (n2 = typeof (r3 = e3)) || "number" == n2 || "symbol" == n2 || "boolean" == n2 ? "__proto__" !== r3 : null === r3) ? o2["string" == typeof e3 ? "string" : "hash"] : o2.map;
    }
    function tk(t3, e3) {
      var r3, n2 = null == t3 ? void 0 : t3[e3];
      return !(!tB(n2) || (r3 = n2, Q && Q in r3)) && (tq(n2) || q(n2) ? te : x).test(tF(n2)) ? n2 : void 0;
    }
    tT.prototype.clear = function() {
      this.__data__ = tm ? tm(null) : {};
    }, tT.prototype.delete = function(t3) {
      return this.has(t3) && delete this.__data__[t3];
    }, tT.prototype.get = function(t3) {
      var e3 = this.__data__;
      if (tm) {
        var r3 = e3[t3];
        return r3 === o ? void 0 : r3;
      }
      return $.call(e3, t3) ? e3[t3] : void 0;
    }, tT.prototype.has = function(t3) {
      var e3 = this.__data__;
      return tm ? void 0 !== e3[t3] : $.call(e3, t3);
    }, tT.prototype.set = function(t3, e3) {
      return this.__data__[t3] = tm && void 0 === e3 ? o : e3, this;
    }, tS.prototype.clear = function() {
      this.__data__ = [];
    }, tS.prototype.delete = function(t3) {
      var e3 = this.__data__, r3 = tA(e3, t3);
      return !(r3 < 0) && (r3 == e3.length - 1 ? e3.pop() : tu.call(e3, r3, 1), true);
    }, tS.prototype.get = function(t3) {
      var e3 = this.__data__, r3 = tA(e3, t3);
      return r3 < 0 ? void 0 : e3[r3][1];
    }, tS.prototype.has = function(t3) {
      return tA(this.__data__, t3) > -1;
    }, tS.prototype.set = function(t3, e3) {
      var r3 = this.__data__, n2 = tA(r3, t3);
      return n2 < 0 ? r3.push([t3, e3]) : r3[n2][1] = e3, this;
    }, tR.prototype.clear = function() {
      this.__data__ = { hash: new tT(), map: new (tp || tS)(), string: new tT() };
    }, tR.prototype.delete = function(t3) {
      return tC(this, t3).delete(t3);
    }, tR.prototype.get = function(t3) {
      return tC(this, t3).get(t3);
    }, tR.prototype.has = function(t3) {
      return tC(this, t3).has(t3);
    }, tR.prototype.set = function(t3, e3) {
      return tC(this, t3).set(t3, e3), this;
    }, tN.prototype.clear = function() {
      this.__data__ = new tS();
    }, tN.prototype.delete = function(t3) {
      return this.__data__.delete(t3);
    }, tN.prototype.get = function(t3) {
      return this.__data__.get(t3);
    }, tN.prototype.has = function(t3) {
      return this.__data__.has(t3);
    }, tN.prototype.set = function(t3, e3) {
      var r3 = this.__data__;
      if (r3 instanceof tS) {
        var n2 = r3.__data__;
        if (!tp || n2.length < 199) return n2.push([t3, e3]), this;
        r3 = this.__data__ = new tR(n2);
      }
      return r3.set(t3, e3), this;
    };
    var tD = ts ? K(ts, Object) : function() {
      return [];
    }, tM = function(t3) {
      return tt.call(t3);
    };
    function tj(t3) {
      var e3 = t3 && t3.constructor;
      return t3 === ("function" == typeof e3 && e3.prototype || X);
    }
    function tF(t3) {
      if (null != t3) {
        try {
          return Z.call(t3);
        } catch (t4) {
        }
        try {
          return t3 + "";
        } catch (t4) {
        }
      }
      return "";
    }
    function tU(t3, e3) {
      return t3 === e3 || t3 != t3 && e3 != e3;
    }
    (th && tM(new th(new ArrayBuffer(1))) != E || tp && tM(new tp()) != l || td && tM(td.resolve()) != p || tv && tM(new tv()) != v || t_ && tM(new t_()) != g) && (tM = function(t3) {
      var e3 = tt.call(t3), r3 = e3 == h ? t3.constructor : void 0, n2 = r3 ? tF(r3) : void 0;
      if (n2) switch (n2) {
        case tg:
          return E;
        case ty:
          return l;
        case tE:
          return p;
        case tb:
          return v;
        case tw:
          return g;
      }
      return e3;
    });
    var tG = Array.isArray;
    function tH(t3) {
      var e3;
      return null != t3 && "number" == typeof (e3 = t3.length) && e3 > -1 && e3 % 1 == 0 && e3 <= 9007199254740991 && !tq(t3);
    }
    var tV = tl || function() {
      return false;
    };
    function tq(t3) {
      var e3 = tB(t3) ? tt.call(t3) : "";
      return e3 == u || e3 == s;
    }
    function tB(t3) {
      var e3 = typeof t3;
      return !!t3 && ("object" == e3 || "function" == e3);
    }
    function tK(t3) {
      return tH(t3) ? (function(t4, e3) {
        var r3, n2, o2, a2, c2, u2 = tG(t4) || (o2 = n2 = r3 = t4) && "object" == typeof o2 && tH(n2) && $.call(r3, "callee") && (!tc.call(r3, "callee") || tt.call(r3) == i) ? (function(t5, e4) {
          for (var r4 = -1, n3 = Array(t5); ++r4 < t5; ) n3[r4] = e4(r4);
          return n3;
        })(t4.length, String) : [], s2 = u2.length, l2 = !!s2;
        for (var f2 in t4) {
          $.call(t4, f2) && !(l2 && ("length" == f2 || (a2 = f2, (c2 = null == (c2 = s2) ? 9007199254740991 : c2) && ("number" == typeof a2 || P.test(a2)) && a2 > -1 && a2 % 1 == 0 && a2 < c2))) && u2.push(f2);
        }
        return u2;
      })(t3) : (function(t4) {
        if (!tj(t4)) return tf(t4);
        var e3 = [];
        for (var r3 in Object(t4)) $.call(t4, r3) && "constructor" != r3 && e3.push(r3);
        return e3;
      })(t3);
    }
    t2.exports = function(t3) {
      return (function t4(e3, r3, n2, o2, p2, g2, x2) {
        if (o2 && (P2 = g2 ? o2(e3, p2, g2, x2) : o2(e3)), void 0 !== P2) return P2;
        if (!tB(e3)) return e3;
        var P2, k2 = tG(e3);
        if (k2) {
          if (M2 = (D2 = e3).length, j2 = D2.constructor(M2), M2 && "string" == typeof D2[0] && $.call(D2, "index") && (j2.index = D2.index, j2.input = D2.input), P2 = j2, !r3) {
            var D2, M2, j2, F2 = e3, U2 = P2, K2 = -1, Y2 = F2.length;
            for (U2 || (U2 = Array(Y2)); ++K2 < Y2; ) U2[K2] = F2[K2];
            return U2;
          }
        } else {
          var J2, X2, z2, Q2, Z2, tt2 = tM(e3), te2 = tt2 == u || tt2 == s;
          if (tV(e3)) {
            var tr2 = e3, tn2 = r3;
            if (tn2) return tr2.slice();
            var to2 = new tr2.constructor(tr2.length);
            return tr2.copy(to2), to2;
          }
          if (tt2 == h || tt2 == i || te2 && !g2) {
            if (q(e3)) return g2 ? e3 : {};
            if (P2 = "function" != typeof (J2 = te2 ? {} : e3).constructor || tj(J2) ? {} : tB(X2 = ti(J2)) ? ta(X2) : {}, !r3) {
              return z2 = e3, Q2 = (Z2 = P2) && tP(e3, tK(e3), Z2), tP(z2, tD(z2), Q2);
            }
          } else {
            if (!C[tt2]) return g2 ? e3 : {};
            P2 = (function(t5, e4, r4, n3) {
              var o3, i2, u2, s2 = t5.constructor;
              switch (e4) {
                case y:
                  return tx(t5);
                case a:
                case c:
                  return new s2(+t5);
                case E:
                  return o3 = n3 ? tx(t5.buffer) : t5.buffer, new t5.constructor(o3, t5.byteOffset, t5.byteLength);
                case b:
                case w:
                case O:
                case I:
                case T:
                case S:
                case R:
                case N:
                case L:
                  return i2 = n3 ? tx(t5.buffer) : t5.buffer, new t5.constructor(i2, t5.byteOffset, t5.length);
                case l:
                  return V(n3 ? r4(B(t5), true) : B(t5), G, new t5.constructor());
                case f:
                case _:
                  return new s2(t5);
                case d:
                  return (u2 = new t5.constructor(t5.source, A.exec(t5))).lastIndex = t5.lastIndex, u2;
                case v:
                  return V(n3 ? r4(W(t5), true) : W(t5), H, new t5.constructor());
                case m:
                  return tI ? Object(tI.call(t5)) : {};
              }
            })(e3, tt2, t4, r3);
          }
        }
        x2 || (x2 = new tN());
        var tc2 = x2.get(e3);
        if (tc2) return tc2;
        if (x2.set(e3, P2), !k2) var tu2 = n2 ? (function(t5) {
          var e4;
          return e4 = tK(t5), tG(t5) ? e4 : (function(t6, e5) {
            for (var r4 = -1, n3 = e5.length, o3 = t6.length; ++r4 < n3; ) t6[o3 + r4] = e5[r4];
            return t6;
          })(e4, tD(t5));
        })(e3) : tK(e3);
        return !(function(t5, e4) {
          for (var r4 = -1, n3 = t5 ? t5.length : 0; ++r4 < n3 && false !== e4(t5[r4], r4, t5); ) ;
        })(tu2 || e3, function(i2, a2) {
          tu2 && (i2 = e3[a2 = i2]), tL(P2, a2, t4(i2, r3, n2, o2, a2, e3, x2));
        }), P2;
      })(t3, true, true);
    };
  }, 616: function() {
  } }, e = {};
  function r(n) {
    var o = e[n];
    if (void 0 !== o) return o.exports;
    var i = e[n] = { id: n, loaded: false, exports: {} };
    return t[n](i, i.exports, r), i.loaded = true, i.exports;
  }
  r.n = function(t2) {
    var e2 = t2 && t2.__esModule ? function() {
      return t2.default;
    } : function() {
      return t2;
    };
    return r.d(e2, { a: e2 }), e2;
  }, r.d = function(t2, e2) {
    for (var n in e2) r.o(e2, n) && !r.o(t2, n) && Object.defineProperty(t2, n, { enumerable: true, get: e2[n] });
  }, r.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || Function("return this")();
    } catch (t2) {
      if ("object" == typeof window) return window;
    }
  })(), r.o = function(t2, e2) {
    return Object.prototype.hasOwnProperty.call(t2, e2);
  }, r.nmd = function(t2) {
    return t2.paths = [], t2.children || (t2.children = []), t2;
  }, r.rv = function() {
    return "1.3.15";
  }, r.ruid = "bundler=rspack@1.3.15", (function() {
    "use strict";
    var t2, e2, n, o, i = "tt_adInfo", a = "tt_appInfo", c = "_tt_enable_cookie", u = "_ttp", s = "tt_sessionId", l = "tt_pixel_session_index", f = "ttcsid";
    (ct = c9 || (c9 = {})).WINDOWS_PHONE = "Windows Phone", ct.ANDROID = "android", ct.IOS = "ios", ct.PC = "pc", (ce = c7 || (c7 = {})).MUSICAL_LY = "musical_ly", ce.MUSICALLY_GO = "musically_go", ce.TRILL = "trill", ce.ULTRALITE = "ultralite", ce.LEMON8 = "lemon8", ce.TTLINK = "ttlink";
    var h = ((c4 = {})[c7.LEMON8] = {}, c4[c7.TTLINK] = {}, c4[c7.MUSICAL_LY] = ((c5 = {})[c9.IOS] = "33.4.0", c5[c9.ANDROID] = "23.1.0", c5), c4[c7.TRILL] = ((c8 = {})[c9.IOS] = "33.4.0", c8[c9.ANDROID] = "23.1.0", c8), c4), p = { expires: 390 }, d = "ttoclid", v = "tt_auto_zip_code", _ = { V1: "aam_v1", RM_KEYWORDS: "aam_rm_keywords", DATA_LAYER: "aam_data_layer", TEXT: "aam_text" }, m = { PIXEL_LEVEL: "eb_pixel_level", EVENT_LEVEL: "eb_event_level" };
    (cr = ut || (ut = {})).STANDARD = "standard", cr.AGENT = "agent";
    var g = { TTQ: /* @__PURE__ */ Symbol.for("TTQ"), GLOBAL_TTQ: /* @__PURE__ */ Symbol.for("GLOBAL_TTQ"), SHOPIFY_TTQ: /* @__PURE__ */ Symbol.for("SHOPIFY_TTQ"), ENV: /* @__PURE__ */ Symbol.for("ENV"), CONTEXT: /* @__PURE__ */ Symbol.for("CONTEXT"), REPORTER: /* @__PURE__ */ Symbol.for("REPORTER"), REPORTERS: /* @__PURE__ */ Symbol.for("REPORTERS"), PLUGIN: /* @__PURE__ */ Symbol.for("PLUGIN"), PLUGINS: /* @__PURE__ */ Symbol.for("PLUGINS"), TTQ_GLOBAL_OPTIONS: /* @__PURE__ */ Symbol.for("TTQ_GLOBAL_OPTIONS"), EVENT_EMITTER: /* @__PURE__ */ Symbol.for("EVENT_EMITTER"), SENSITIVE_REDACTOR: /* @__PURE__ */ Symbol.for("SENSITIVE_REDACTOR"), PERFORMANCE_PLUGIN: /* @__PURE__ */ Symbol.for("PERFORMANCE_PLUGIN"), INTERACTION_PLUGIN: /* @__PURE__ */ Symbol.for("INTERACTION_PLUGIN"), INTERACTION_PLUGIN_MONITOR: /* @__PURE__ */ Symbol.for("INTERACTION_PLUGIN_MONITOR"), PERFORMANCE_PLUGIN_MONITOR: /* @__PURE__ */ Symbol.for("PERFORMANCE_PLUGIN_MONITOR"), ADVANCED_MATCHING_PLUGIN: /* @__PURE__ */ Symbol.for("ADVANCED_MATCHING_PLUGIN"), AUTO_ADVANCED_MATCHING_PLUGIN: /* @__PURE__ */ Symbol.for("AUTO_ADVANCED_MATCHING_PLUGIN"), CALLBACK_PLUGIN: /* @__PURE__ */ Symbol.for("CALLBACK_PLUGIN"), IDENTIFY_PLUGIN: /* @__PURE__ */ Symbol.for("IDENTIFY_PLUGIN"), MONITOR_PLUGIN: /* @__PURE__ */ Symbol.for("MONITOR_PLUGIN"), WEB_FL_PLUGIN: /* @__PURE__ */ Symbol.for("WEB_FL_PLUGIN"), SHOPIFY_PLUGIN: /* @__PURE__ */ Symbol.for("SHOPIFY_PLUGIN"), BLUEPRINT_RUNTIME_PLUGIN: /* @__PURE__ */ Symbol.for("BLUEPRINT_RUNTIME_PLUGIN"), AUTO_CONFIG_PLUGIN: /* @__PURE__ */ Symbol.for("AUTO_CONFIG_PLUGIN"), DIAGNOSTICS_CONSOLE_PLUGIN: /* @__PURE__ */ Symbol.for("DIAGNOSTICS_CONSOLE_PLUGIN"), COMPETITOR_INSIGHT_PLUGIN: /* @__PURE__ */ Symbol.for("COMPETITOR_INSIGHT_PLUGIN"), EVENT_BUILDER_PLUGIN: /* @__PURE__ */ Symbol.for("EVENT_BUILDER_PLUGIN"), ENRICH_IPV6_PLUGIN: /* @__PURE__ */ Symbol.for("ENRICH_IPV6_PLUGIN"), LPV_PLUGIN: /* @__PURE__ */ Symbol.for("LPV_PLUGIN"), RUNTIME_MEASUREMENT_PLUGIN: /* @__PURE__ */ Symbol.for("RUNTIME_MEASUREMENT_PLUGIN"), TEXT_TREE_WALKER_PLUGIN: /* @__PURE__ */ Symbol.for("TEXT_TREE_WALKER_PLUGIN"), PAGE_PERFORMANCE_MONITOR: /* @__PURE__ */ Symbol.for("PAGE_PERFORMANCE_MONITOR"), PAGE_INTERACTION_MONITOR: /* @__PURE__ */ Symbol.for("PAGE_INTERACTION_MONITOR"), PAGEDATA_PLUGIN: /* @__PURE__ */ Symbol.for("PAGEDATA_PLUGIN"), CDP_VISITER_PLUGIN: /* @__PURE__ */ Symbol.for("CDP_VISITER_PLUGIN"), HISTORY_OBSERVER: /* @__PURE__ */ Symbol.for("HISTORY_OBSERVER"), INTERACTION_OBSERVER: /* @__PURE__ */ Symbol.for("INTERACTION_OBSERVER"), BATCH_SERVICE: /* @__PURE__ */ Symbol.for("BATCH_SERVICE"), REPORT_SERVICE: /* @__PURE__ */ Symbol.for("REPORT_SERVICE"), AD_SERVICE: /* @__PURE__ */ Symbol.for("AD_SERVICE"), APP_SERVICE: /* @__PURE__ */ Symbol.for("APP_SERVICE"), BRIDGE_SERVICE: /* @__PURE__ */ Symbol.for("BRIDGE"), HTTP_SERVICE: /* @__PURE__ */ Symbol.for("HTTP_SERVICE"), COOKIE_SERVICE: /* @__PURE__ */ Symbol.for("COOKIE_SERVICE"), CONSENT_SERVICE: /* @__PURE__ */ Symbol.for("CONSENT_SERVICE"), INTER_ID_SERVICE: /* @__PURE__ */ Symbol.for("INTER_ID_SERVICE"), JS_BRIDGE: /* @__PURE__ */ Symbol.for("JS_BRIDGE"), TTQ_REPORTERS: /* @__PURE__ */ Symbol.for("TTQ_REPORTERS"), INTERACTION_MONITOR: /* @__PURE__ */ Symbol.for("INTERACTION_MONITOR"), PERFORMANCE_MONITOR: /* @__PURE__ */ Symbol.for("PERFORMANCE_MONITOR"), SANDBOX_PIXEL_API: /* @__PURE__ */ Symbol("SANDBOX_PIXEL_API") };
    (cn = ue || (ue = {})).LOAD_START = "load_start", cn.LOAD_END = "load_end", cn.BEFORE_INIT = "before_init", cn.INIT_START = "init_start", cn.INIT_END = "init_end", cn.JSB_INIT_START = "jsb_init_start", cn.JSB_INIT_END = "jsb_init_end", cn.BEFORE_AD_INFO_INIT_START = "before_ad_info_init_start", cn.AD_INFO_INIT_START = "ad_info_init_start", cn.AD_INFO_INIT_END = "ad_info_init_end", cn.IDENTIFY_INIT_START = "identify_init_start", cn.IDENTIFY_INIT_END = "identify_init_end", cn.PLUGIN_INIT_START = "_init_start", cn.PLUGIN_INIT_END = "_init_end", cn.PIXEL_SEND = "pixel_send", cn.PIXEL_SEND_PCM = "pixel_send_PCM", cn.JSB_SEND = "jsb_send", cn.HTTP_SEND = "http_send", cn.HANDLE_CACHE = "handle_cache", cn.INIT_ERROR = "init_error", cn.PIXEL_EMPTY = "pixel_empty", cn.JSB_ERROR = "jsb_error", cn.API_ERROR = "api_error", cn.PLUGIN_ERROR = "plugin_error", cn.CUSTOM_INFO = "custom_info", cn.CUSTOM_ERROR = "custom_error", cn.CUSTOM_TIMER = "custom_timer";
    var y = null, E = function(t10) {
      y = t10;
    }, b = function() {
      return "undefined" != typeof window ? window : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : void 0 !== r.g ? r.g : Function("return this")();
    }, w = function() {
      return b().TiktokAnalyticsObject || "ttq";
    }, O = function() {
      var t10 = b();
      return y || t10[w()];
    }, I = function() {
      var t10 = b();
      return void 0 !== t10.DedicatedWorkerGlobalScope ? t10 instanceof t10.DedicatedWorkerGlobalScope : "DedicatedWorkerGlobalScope" === t10.constructor.name;
    }, T = function() {
      return !!O()._is_onsite;
    }, S = function() {
      var t10 = b();
      return ("object" == typeof navigator && navigator.userAgent ? navigator.userAgent : "") || t10._userAgent;
    }, R = function(t10) {
      try {
        var e10 = O();
        return e10 && e10._self_host_config && e10._self_host_config[t10] || "";
      } catch (t11) {
        return "";
      }
    }, N = function(t10, e10) {
      void 0 === e10 && (e10 = []);
      try {
        return e10.includes(t10);
      } catch (t11) {
        return false;
      }
    }, L = function(t10) {
      var e10 = O(), r10 = e10._i || {}, n10 = t10 && r10[t10];
      return t10 && n10 && n10._partner ? n10._partner : e10._partner ? e10._partner : "";
    }, A = function(t10) {
      var e10 = O(), r10 = e10._i || {};
      return Object.keys(r10).filter(function(e11) {
        return r10[e11]._partner === t10;
      }).length > 0 || e10._partner === t10;
    }, x = function() {
      return ((O() || [])._cc || "").toUpperCase();
    }, P = function(t10) {
      try {
        var e10 = O()._plugins || {};
        if (null != e10[t10]) return !!e10[t10];
        return true;
      } catch (t11) {
        return true;
      }
    }, C = function() {
      try {
        var t10 = O()._ppf;
        return null == t10.printAndClear ? void 0 : t10.printAndClear();
      } catch (t11) {
      }
    }, k = function() {
      try {
        var t10, e10 = O(), r10 = null == (t10 = e10._container) ? void 0 : t10.get(g.INTER_ID_SERVICE);
        if (r10) return r10.getInterId() || null;
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "getCurrentInterId" });
      }
      return null;
    }, D = { info: [], error: [] };
    function M(t10, e10, r10, n10) {
      void 0 === e10 && (e10 = {}), void 0 === r10 && (r10 = false), void 0 === n10 && (n10 = false);
      try {
        var o10 = O(), i10 = null == o10.getPlugin ? void 0 : o10.getPlugin("Monitor");
        i10 && i10.info && "function" == typeof i10.info ? i10.info.call(i10, t10, e10, r10, n10) : P("Monitor") && D.info.push({ event: t10, detail: e10, withoutJSB: r10, forceReport: n10 });
      } catch (t11) {
      }
    }
    function j(t10, e10, r10, n10) {
      void 0 === r10 && (r10 = {}), void 0 === n10 && (n10 = false);
      try {
        var o10 = O(), i10 = null == o10.getPlugin ? void 0 : o10.getPlugin("Monitor");
        i10 && i10.error && "function" == typeof i10.error ? i10.error.call(i10, t10, e10, r10, n10) : P("Monitor") && D.error.push({ event: t10, err: e10, detail: r10, withoutJSB: n10 });
      } catch (t11) {
      }
    }
    function F(t10, e10) {
      try {
        var r10 = O(), n10 = null == r10.getPlugin ? void 0 : r10.getPlugin("DiagnosticsConsole");
        n10 && n10.warn.apply(n10, [t10, e10]);
      } catch (t11) {
      }
    }
    function U() {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var t10 = { taskName: window.ttq._pf_tn, functionName: "getPixelDetail", start: performance.now() };
      } catch (t11) {
      }
      var e10 = { lib: "ttq", pixelCode: "MOCK_SHOP_ID" };
      try {
        var r10 = document && document.currentScript, n10 = r10 && r10.getAttribute("data-id") || "", o10 = w() || "ttq";
        e10 = { pixelCode: n10, lib: o10 };
      } catch (t11) {
        e10 = { lib: "ttq", pixelCode: "" };
      }
      try {
        window.ttq && window.ttq._ppf && (t10.end = performance.now(), window.ttq._ppf.push(t10));
      } catch (t11) {
      }
      return e10;
    }
    var G = function() {
      try {
        var t10 = O();
        if (!(t10 && t10._legacy && 0 !== t10._legacy.length)) return false;
        return Object.keys(t10._t).length > Object.keys(t10._legacy || []).length || t10.reporters.length > Object.keys(t10._legacy || []).length;
      } catch (t11) {
        return false;
      }
    };
    function H(t10) {
      var e10 = Error(t10);
      return e10.source = "ulid", e10;
    }
    (co = ur || (ur = {}))[co.NOT_SURE = 0] = "NOT_SURE", co[co.INVOKE_METHOD_ENABLED = 1] = "INVOKE_METHOD_ENABLED", co[co.INVOKE_METHOD_NOT_ENABLED = 2] = "INVOKE_METHOD_NOT_ENABLED", (ci = un || (un = {})).NORMAL = "1", ci.NOT_CROSS_DOMAIN_IFRAME = "2", ci.CROSS_DOMAIN_IFRAME = "3", ci.WEB_WORKER = "4", ci.SANDBOX_IFRAME = "5", ci.GTM_IFRAME = "6", ci.URL_IN_QUERY_IFRAME = "7", ci.UNKNOWN_IFRAME = "8";
    var V = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", q = V.length, B = (ca || (ca = (function() {
      var t10 = arguments.length > 0 && void 0 !== arguments[0] && arguments[0], e10 = arguments[1];
      e10 || (e10 = "undefined" != typeof window ? window : null);
      var n10 = e10 && (e10.crypto || e10.msCrypto);
      if (n10) return function() {
        var t11 = new Uint8Array(1);
        return n10.getRandomValues(t11), t11[0] / 255;
      };
      try {
        var o10 = r(616);
        return function() {
          return o10.randomBytes(1).readUInt8() / 255;
        };
      } catch (t11) {
      }
      if (t10) return function() {
        return Math.random();
      };
      throw H("secure crypto unusable, insecure Math.random not allowed");
    })()), function(t10) {
      return isNaN(t10) && (t10 = Date.now()), (function(t11, e10) {
        if (isNaN(t11)) throw Error(t11 + " must be a number");
        if (t11 > 281474976710655) throw H("cannot encode time greater than 281474976710655");
        if (t11 < 0) throw H("time must be positive");
        if (false === Number.isInteger(t11)) throw H("time must be an integer");
        for (var r10 = void 0, n10 = ""; e10 > 0; e10--) r10 = t11 % q, n10 = V.charAt(r10) + n10, t11 = (t11 - r10) / q;
        return n10;
      })(t10, 10) + (function(t11, e10) {
        for (var r10 = ""; t11 > 0; t11--) r10 = (function(t12) {
          var e11 = Math.floor(t12() * q);
          return e11 === q && (e11 = q - 1), V.charAt(e11);
        })(e10) + r10;
        return r10;
      })(16, ca);
    }), K = { Email: 1, Phone: 2 };
    (cc = uo || (uo = {})).EMPTY_VALUE = "empty_value", cc.WRONG_FORMAT = "wrong_format", cc.CORRECT_FORMAT = "correct_format", cc.HASHED = "hashed", cc.HASHED_ERR = "hashed_err", cc.HASHED_CORRECT = "hashed_correct", cc.PLAINTEXT_EMAIL = "plaintext_email", cc.PLAINTEXT_PHONE = "plaintext_phone", (cu = ui || (ui = {})).EMPTY_VALUE = "empty_value", cu.PLAIN_EMAIL = "plain_email", cu.PLAIN_PHONE = "plain_phone", cu.HASHED = "hashed", cu.FILTER_EVENTS = "filter_events", cu.UNKNOWN_INVALID = "unknown_invalid", cu.BASE64_STRING_HASHED = "base64_string_hashed", cu.BASE64_HEX_HASHED = "base64_hex_hashed", cu.PLAIN_MDN_EMAIL = "plain_mdn_email", cu.ZIP_CODE_IS_NOT_HASHED = "zip_code_is_not_hashed", cu.ZIP_CODE_IS_NOT_US = "zip_code_is_not_us", cu.ZIP_CODE_IS_HASHED = "zip_code_is_hashed", cu.ZIP_CODE_IS_US = "zip_code_is_us", (cs = ua || (ua = {})).Manual = "manual", cs.ManualV2 = "manual_v2", cs.Auto = "auto", cs.EBManual = "eb_manual", (cl = uc || (uc = {})).empty = "empty", cl.whitespace = "whitespace", cl.hardcode = "hardcode", cl.encode = "encode", (cf = uu || (uu = {})).letterCase = "letter_case", cf.isNotValidEmail = "is_not_valid_email", cf.isNotPossibleEmail = "is_not_possible_email", cf.domainTypo = "domain_typo", cf.addressFormat = "address_format", (ch = us || (us = {})).invalidCountry = "invalid_country", ch.notANumber = "not_a_number", ch.tooShort = "too_short", ch.tooLong = "too_long", ch.invalidLength = "invalid_length", ch.emptyCountryCodeThroughIP = "empty_country_code_through_ip", ch.invalidCountryAfterInjectPlus = "invalid_country_after_inject_plus", ch.notANumberAfterInjectPlus = "not_a_number_after_inject_plus", ch.tooShortAfterInjectPlus = "too_short_after_inject_plus", ch.tooLongAfterInjectPlus = "too_long_after_inject_plus", ch.invalidLengthAfterInjectPlus = "invalid_length_after_inject_plus", ch.invalidCountryAfterInjectCountry = "invalid_country_after_inject_country", ch.notANumberAfterInjectCountry = "not_a_number_after_inject_country", ch.tooShortAfterInjectCountry = "too_short_after_inject_country", ch.tooLongAfterInjectCountry = "too_long_after_inject_country", ch.invalidLengthAfterInjectCountry = "invalid_length_after_inject_country", (cp = ul || (ul = {})).missing = "missing", cp.valid = "valid", cp.invalid = "invalid";
    var W = { raw_email: { label: ul.missing }, raw_auto_email: { label: ul.missing }, raw_phone: { label: ul.missing }, raw_auto_phone: { label: ul.missing }, hashed_email: { label: ul.missing }, hashed_phone: { label: ul.missing }, raw_eb_email: { label: ul.missing }, raw_eb_phone: { label: ul.missing }, hashed_eb_email: { label: ul.missing }, hashed_eb_phone: { label: ul.missing } };
    (cd = uf || (uf = {}))[cd.UNKNOWN = 0] = "UNKNOWN", cd[cd.HOLD = 1] = "HOLD", cd[cd.REVOKE = 2] = "REVOKE", cd[cd.GRANT = 3] = "GRANT";
    var Y = ["phone_number", "email", "external_id"], J = ["email", "phone"], X = { EMAIL_IS_HASHED: "email_is_hashed", PHONE_IS_HASHED: "phone_is_hashed", SHA256_EMAIL: "sha256_email", SHA256_PHONE: "sha256_phone" }, z = "auto_trigger_type";
    function Q() {
      var t10 = Date.now();
      return ("number" != typeof t10 || isNaN(t10) || !isFinite(t10) || t10 < 0) && (t10 = (/* @__PURE__ */ new Date()).getTime()), t10;
    }
    (cv = uh || (uh = {})).AUTO_CONFIG_CONTENT = "auto_config_content", cv.AUTO_CONFIG_FORM = "auto_config_form", cv.AUTO_CONFIG_CLICK = "auto_config_click", cv.EB_RULE_COMPUTE_TOKENIZE_TEXT = "eb_rule_compute_tokenize_text", cv.EB_RULE_COMPUTE_IMG_SRC = "eb_rule_compute_img_src", cv.EB_RULE_COMPUTE_ELEMENT_XPATH = "eb_rule_compute_element_xpath", cv.EB_PARAMETER_V2 = "eb_parameter_v2", cv.EB_PARAMETER_V1 = "eb_parameter_v1";
    var Z = function(t10) {
      return "[object Object]" === Object.prototype.toString.call(t10);
    }, $ = function(t10, e10) {
      return Object.keys(t10).filter(function(t11) {
        return e10.some(function(e11) {
          return t11.toLowerCase().includes(e11.toLowerCase());
        });
      });
    }, tt = function(t10, e10, r10) {
      var n10 = {};
      return Object.keys(t10).forEach(function(o10) {
        var i10, a10 = t10[o10];
        if ("string" == typeof a10) {
          var c10 = r10(a10);
          c10 && c10 !== e10.get(String(o10)) && Object.assign(n10, ((i10 = {})[o10] = c10, i10));
        }
      }), n10;
    }, te = function(t10) {
      return t10 + "-" + Q() + "-" + (Math.floor(Math.random() * (9e12 - 1)) + 1e12);
    }, tr = function(t10, e10, r10) {
      return void 0 === r10 && (r10 = "-"), "" + t10 + r10 + e10;
    };
    function tn(t10, e10, r10, n10) {
      void 0 === e10 && (e10 = 500), void 0 === r10 && (r10 = { trailing: false });
      var o10 = 0, i10 = null, a10 = null, c10 = n10 ? t10.bind(n10) : t10, u10 = r10.trailing;
      return function() {
        for (var t11 = Q(), r11 = arguments.length, n11 = Array(r11), s10 = 0; s10 < r11; s10++) n11[s10] = arguments[s10];
        a10 = n11;
        var l10 = e10 - (t11 - o10);
        l10 <= 0 ? (i10 && (clearTimeout(i10), i10 = null), c10.apply(void 0, n11), o10 = t11) : !i10 && u10 && (i10 = setTimeout(function() {
          i10 = null, o10 = Q(), c10.apply(void 0, a10);
        }, l10));
      };
    }
    var to = function(t10) {
      return /^(0|([1-9]\d*))$/.test("" + t10);
    };
    function ti() {
      ti = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function ta(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    var tc = function(t10) {
      return t10;
    }, tu = function(t10) {
      tc = t10;
    }, ts = function(t10) {
      return tc(t10);
    }, tl = function(t10) {
      return !!t10;
    }, tf = function(t10) {
      return void 0 !== t10.metric_name;
    }, th = function(t10) {
      return "CompletePayment" === t10 || "Purchase" === t10;
    }, tp = function(t10) {
      var e10;
      return Object.keys((null == t10 || null == (e10 = t10.context) ? void 0 : e10.user) || {}).some(function(t11) {
        return -1 !== Y.indexOf(t11);
      });
    };
    function td(t10, e10) {
      var r10, n10 = t10;
      return function() {
        if (n10) {
          for (var o10 = arguments.length, i10 = Array(o10), a10 = 0; a10 < o10; a10++) i10[a10] = arguments[a10];
          r10 = t10.apply(e10, i10), n10 = null;
        }
        return r10;
      };
    }
    var tv = function(t10) {
      var e10;
      return void 0 === (e10 = t10) && (e10 = 21), crypto.getRandomValues(new Uint8Array(e10)).reduce(function(t11, e11) {
        return (e11 &= 63) < 36 ? t11 += e11.toString(36) : e11 < 62 ? t11 += (e11 - 26).toString(36).toUpperCase() : e11 > 62 ? t11 += "-" : t11 += "_", t11;
      }, "");
    }, t_ = function() {
      for (var t10 = B(Q()); 27 !== t10.length; ) t10.length > 27 ? t10 = t10.slice(0, 27) : t10 += "_";
      return t10;
    }, tm = function(t10, e10) {
      if (0 === Object.keys(t10).length) return {};
      var r10 = { identity_params: {} }, n10 = { email: ["email_is_hashed", "sha256_email"], phone_number: ["phone_is_hashed", "sha256_phone"], zip_code: ["zip_code"] };
      return Object.entries(e10).forEach(function(e11) {
        var o10 = e11[0];
        e11[1] && n10[o10] && n10[o10].forEach(function(e12) {
          if (r10.identity_params[e12] = [uo.EMPTY_VALUE], t10[e12]) {
            var n11 = t10[e12] || [uo.EMPTY_VALUE];
            r10.identity_params && (r10.identity_params[e12] = [].concat(n11));
          }
        });
      }), r10;
    }, tg = function(t10, e10) {
      var r10 = { identity_params: {} };
      return 0 === Object.keys(t10).length ? {} : (Object.entries(e10).forEach(function(e11) {
        var n10 = e11[0];
        if (e11[1]) if (t10[n10] && t10[n10].length) {
          var o10 = t10[n10] || [uo.EMPTY_VALUE];
          r10.identity_params[n10] = [].concat(o10);
        } else r10.identity_params[n10] = [uo.EMPTY_VALUE];
      }), r10);
    };
    function ty(t10, e10) {
      var r10 = Object.assign({}, t10);
      return e10.forEach(function(t11) {
        null !== r10[t11] && void 0 !== r10[t11] && delete r10[t11];
      }), r10;
    }
    var tE = function(t10, e10) {
      if (!t10) return {};
      var r10 = {};
      return Object.keys(t10).forEach(function(n10) {
        e10[n10] && (r10[n10] = t10[n10]);
      }), r10;
    };
    function tb(t10, e10, r10) {
      var n10, o10 = r10 ? t10.bind(r10) : t10;
      return function() {
        for (var t11 = arguments.length, r11 = Array(t11), i10 = 0; i10 < t11; i10++) r11[i10] = arguments[i10];
        clearTimeout(n10), n10 = setTimeout(function() {
          o10.apply(void 0, r11);
        }, e10);
      };
    }
    function tw(t10) {
      return tO.apply(this, arguments);
    }
    function tO() {
      var t10;
      return t10 = ti().mark(function t11(e10) {
        return ti().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return void 0 === e10 && (e10 = 500), t12.abrupt("return", new Promise(function(t13) {
                setTimeout(function() {
                  t13(true);
                }, e10);
              }));
            case 2:
            case "end":
              return t12.stop();
          }
        }, t11);
      }), (tO = function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            ta(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            ta(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      }).apply(this, arguments);
    }
    var tI = ["input[type='button']", "input[type='image']", "input[type='submit']", "button", "[class*=btn]", "[class*=Btn]", "[class*=button]", "[class*=Button]", "[role*=button]", "[id*=btn]", "[id*=Btn]", "[id*=button]", "[id*=Button]", "a"], tT = ["[href^='tel:']", "[href^='callto:']", "[href^='sms:']", "[href^='skype:']", "[href^='whatsapp:']", "[href^='mailto:']"], tS = function(t10) {
      var e10 = tI.some(function(e11) {
        return t10.matches(e11);
      }), r10 = tT.some(function(e11) {
        return t10.matches(e11);
      });
      return e10 && !r10;
    }, tR = function(t10, e10, r10, n10) {
      void 0 === n10 && (n10 = true);
      var o10 = r10.trim();
      return e10.some(function(e11) {
        var r11 = t10.getAttribute(e11);
        if (null === r11) return false;
        var i10 = r11.trim();
        return n10 ? i10.toLowerCase() === o10.toLowerCase() : i10 === o10;
      });
    };
    function tN(t10, e10) {
      var r10 = {};
      return t10 && ("string" == typeof t10 || "number" == typeof t10 ? r10.external_id = t10.toString() : Z(t10) && (r10 = t10)), e10 && Z(e10) && Object.assign(r10, e10), r10;
    }
    var tL = function(t10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e10, r10 = { taskName: window.ttq._pf_tn, functionName: "getPixelScriptByPixelCode", start: performance.now() };
      } catch (t11) {
      }
      for (var n10 = Array.prototype.slice.call(document.getElementsByTagName("script")), o10 = 0; o10 < n10.length; o10++) {
        var i10 = n10[o10];
        if (i10.innerHTML && i10.innerHTML.indexOf(t10) > -1) {
          e10 = i10;
          break;
        }
      }
      try {
        window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10));
      } catch (t11) {
      }
      return e10;
    }, tA = function(t10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e10 = { taskName: window.ttq._pf_tn, functionName: "getPixelInstalledPosition", start: performance.now() };
      } catch (t11) {
      }
      var r10 = "unknown";
      try {
        var n10 = t10 && tL(t10);
        n10 && (tx(n10) && (r10 = "isInHead"), tC(n10) && (r10 = "isInBodyTop10"));
      } catch (t11) {
      }
      try {
        window.ttq && window.ttq._ppf && (e10.end = performance.now(), window.ttq._ppf.push(e10));
      } catch (t11) {
      }
      return r10;
    }, tx = function t10(e10) {
      var r10 = e10.parentElement;
      return !!r10 && ("HEAD" === r10.tagName || t10(r10));
    }, tP = function(t10, e10) {
      for (var r10 = [document.body], n10 = 0; n10 <= t10 && r10.length; ) {
        var o10, i10 = r10.pop();
        if (i10 === e10) return true;
        if (!((null == i10 ? void 0 : i10.tagName.toLowerCase()) === "script" && (null == (o10 = i10.src) ? void 0 : o10.indexOf("analytics.tiktok.com")) > -1)) {
          if (n10++, "object" == typeof i10 && i10.children) for (var a10 = i10.children.length - 1; a10 >= 0; a10--) r10.push(i10.children[a10]);
        }
      }
      return false;
    }, tC = function(t10) {
      return tP(10, t10);
    }, tk = /function WeakSet\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(WeakSet.toString()), tD = /function WeakMap\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(WeakMap.toString());
    /function Date\(\) \{[\s\S]*\[native code\][\s\S]*\}/.test(Date.toString());
    var tM = function(t10, e10, r10) {
      var n10 = Object.getPrototypeOf(t10);
      "proto" === r10 && n10 && "function" == typeof n10[e10] && (n10[e10] = function() {
      }), "instance" === r10 && t10 && "function" == typeof t10[e10] && (t10[e10] = function() {
      });
    };
    (c_ = up || (up = {})).EXTERNAL = "external", c_.APP = "app", c_.TIKTOK = "tiktok";
    var tj = { ID: /* @__PURE__ */ Symbol.for("ID"), Type: /* @__PURE__ */ Symbol.for("type"), Partner: /* @__PURE__ */ Symbol.for("partner"), Options: /* @__PURE__ */ Symbol.for("Options"), Plugins: /* @__PURE__ */ Symbol.for("Plugins"), Rules: /* @__PURE__ */ Symbol.for("Rules"), PixelRules: /* @__PURE__ */ Symbol.for("PixelRules"), Info: /* @__PURE__ */ Symbol.for("Info"), ExtraParams: /* @__PURE__ */ Symbol.for("extraParams"), WebLibraryInfo: /* @__PURE__ */ Symbol.for("WebLibraryInfo"), SignalType: /* @__PURE__ */ Symbol.for("SignalType"), IsOnsitePage: /* @__PURE__ */ Symbol.for("IsOnsitePage") };
    (cm = ud || (ud = {}))[cm.OFFSITE = 0] = "OFFSITE", cm[cm.ONSITE = 1] = "ONSITE";
    var tF = function() {
      var t10, e10;
      return (null == (t10 = O()) || null == (e10 = t10._env) ? void 0 : e10.env) || up.EXTERNAL;
    }, tU = function() {
      var t10, e10;
      return null != (t10 = null == (e10 = O()) ? void 0 : e10._is_onsite) ? t10 : ud.OFFSITE;
    }, tG = function(t10) {
      return (t10 || tF()) !== up.EXTERNAL;
    }, tH = function(t10) {
      return (t10 || tF()) === up.TIKTOK;
    }, tV = function() {
      var t10 = S();
      return /windows phone/i.test(t10) ? c9.WINDOWS_PHONE : /android/i.test(t10) ? c9.ANDROID : /iPad|iPhone|iPod/.test(t10) ? c9.IOS : c9.PC;
    }, tq = function() {
      try {
        return navigator.userAgentData.getHighEntropyValues(["model", "platformVersion"]);
      } catch (t10) {
        return Promise.resolve({});
      }
    }, tB = function() {
      return "android" === tV();
    }, tK = function() {
      return "ios" === tV();
    }, tW = function() {
      return false;
    }, tY = function() {
      return window.top !== window;
    }, tJ = td(function() {
      return /open_news/i.test(S());
    }), tX = td(function() {
      return /ultralite/i.test(S());
    }), tz = function() {
      try {
        return window && window.top && window.top.location.href, false;
      } catch (t10) {
        return true;
      }
    }, tQ = function() {
      try {
        var t10 = new URL(decodeURIComponent(window.location.href)), e10 = /https?:\/\/[^\s/$.?#].[^\s]*/i;
        return e10.test(t10.search) || e10.test(t10.pathname);
      } catch (t11) {
        return false;
      }
    }, tZ = function() {
      try {
        if (!tz()) return un.NOT_CROSS_DOMAIN_IFRAME;
        if (tQ()) return un.URL_IN_QUERY_IFRAME;
        if (window.google_tag_manager) return un.GTM_IFRAME;
        if (window.name && "web-pixel-sandbox" === window.name) return un.SANDBOX_IFRAME;
        return un.CROSS_DOMAIN_IFRAME;
      } catch (t10) {
        return un.UNKNOWN_IFRAME;
      }
    }, t$ = function() {
      return I() ? un.WEB_WORKER : tY() ? tZ() : un.NORMAL;
    }, t0 = function() {
      var t10 = S();
      if (t10) for (var e10 = 0, r10 = Object.values(c7); e10 < r10.length; e10++) {
        var n10 = r10[e10];
        if (t10.includes(n10)) return n10;
      }
    }, t1 = function() {
      var t10 = S();
      if (t10) {
        var e10 = t10.match(/\bapp_version\/(\S*)/), r10 = e10 && e10[1] ? e10[1].match(/^\d+\.\d+\.\d+$/) : void 0;
        if (r10) return r10[0];
        var n10 = RegExp("\\b(" + Object.values(c7).join("|") + ")_(\\d+\\.\\d+\\.\\d+)"), o10 = t10.match(n10);
        if (o10) return o10[2];
      }
    }, t22 = function() {
      var t10 = S();
      if (t10) for (var e10 = Object.keys(c7), r10 = 0; r10 < e10.length; r10++) {
        var n10 = RegExp("\\b" + c7[e10[r10]] + "_(\\S*)"), o10 = t10.match(n10), i10 = o10 && o10[1] ? o10[1].match(/^\d+\.\d+\.\d+$/) : void 0;
        if (i10) return i10[0];
      }
    }, t3 = function() {
      var t10 = t0();
      if (!t10 || !h[t10]) return false;
      var e10 = h[t10], r10 = tV();
      if (!e10[r10]) return true;
      var n10 = tK() ? t22() : tB() ? t1() : null;
      return !!n10 && t5(e10[r10], n10);
    }, t6 = function(t10) {
      var e10 = O();
      return !!(null != e10 && e10._vids && -1 !== e10._vids.indexOf(t10));
    }, t5 = function(t10, e10) {
      for (var r10 = t10.split("."), n10 = e10.split("."), o10 = 0; o10 < Math.max(r10.length, n10.length); o10++) {
        var i10 = parseInt(r10[o10]) || Number.MAX_VALUE, a10 = parseInt(n10[o10]) || -1;
        if (i10 < a10) break;
        if (i10 > a10) return false;
      }
      return true;
    }, t8 = function(t10) {
      var e10 = t0();
      return void 0 !== e10 && t10.has(e10);
    }, t4 = function() {
      var t10 = b();
      try {
        return !!(t10.Shopify && t10.Shopify.shop && t10.Shopify.shop.indexOf(".myshopify.com") > 0 || t10.name && t10.name.startsWith("web-pixel-sandbox-CUSTOM-shopify"));
      } catch (t11) {
      }
      return false;
    }, t9 = function() {
      var t10 = O();
      return "object" == typeof t10 && t10._i ? t10._i : {};
    }, t7 = function(t10, e10) {
      var r10 = t9() || {};
      Object.keys(r10).forEach(function(n10) {
        var o10 = r10[n10];
        o10._init || o10.push([t10].concat(e10));
      });
    }, et = function(t10, e10, r10) {
      var n10 = (t9() || {})[t10];
      if (n10) {
        if (n10._init) return;
        n10.push([e10].concat(r10));
      }
    }, ee = function(t10, e10, r10, n10) {
      try {
        var o10, i10 = O(), a10 = null == (o10 = i10._container) ? void 0 : o10.get(g.EVENT_EMITTER);
        if (!a10) throw Error("EventEmitter is not found - addEventListener");
        n10 && a10.setObserverConfig(n10);
        var c10 = r10.throttle, u10 = r10.interval;
        a10.on(t10, e10, { throttle: c10, interval: u10 });
      } catch (e11) {
        j(ue.CUSTOM_ERROR, e11, { custom_name: "addEventListener", custom_enum: t10 });
      }
    }, er = function(t10) {
      try {
        var e10, r10 = O(), n10 = null == (e10 = r10._container) ? void 0 : e10.get(g.EVENT_EMITTER);
        if (!n10) throw Error("EventEmitter is not found - emitEvent");
        for (var o10 = arguments.length, i10 = Array(o10 > 1 ? o10 - 1 : 0), a10 = 1; a10 < o10; a10++) i10[a10 - 1] = arguments[a10];
        n10.emit.apply(n10, [t10].concat(i10));
      } catch (e11) {
        j(ue.CUSTOM_ERROR, e11, { custom_name: "emitEvent", custom_enum: t10 });
      }
    }, en = function(t10, e10, r10) {
      try {
        var n10, o10 = O(), i10 = null == (n10 = o10._container) ? void 0 : n10.get(g.EVENT_EMITTER);
        if (!i10) throw Error("EventEmitter is not found - subscribeEvent");
        i10.on(t10, e10, r10);
      } catch (e11) {
        j(ue.CUSTOM_ERROR, e11, { custom_name: "subscribeEvent", custom_enum: t10 });
      }
    };
    (cg = uv || (uv = {})).PIXEL_CODE = "pixelCode", cg.EVENT_SOURCE_ID = "eventSourceId", cg.SHOP_ID = "shopId", (cy = u_ || (u_ = {})).CLICK = "click", cy.SCROLL = "scroll", (cE = um || (um = {})).BEFORE_REPORT = "beforeReport", cE.QUEUE = "queue", (cb = ug || (ug = {})).URL_CHANGE = "url_change", cb.COOKIE_TTCSID_CHANGE = "cookie_ttcsid_change", cb.HANDLE_CACHE = "handle_cache", cb.LCP = "lcp", (uy || (uy = {})).UPDATE_CONFIG = "observer:updateConfig", (cw = uE || (uE = {})).INIT_START = "initStart", cw.INIT_END = "initEnd", cw.PATCH_END = "patchEnd", cw.CONTEXT_INIT_START = "contextInitStart", cw.CONTEXT_INIT_END = "contextInitEnd", cw.PAGE_URL_WILL_CHANGE = "pageUrlWillChange", cw.PAGE_URL_DID_CHANGE = "pageUrlDidChange", cw.PAGE_DID_LOAD = "pageDidLoad", cw.PAGE_WILL_LEAVE = "pageWillLeave", cw.PAGE_LCP = "pageLcp", cw.AD_INFO_INIT_START = "adInfoInitStart", cw.AD_INFO_INIT_END = "adInfoInitEnd", cw.BEFORE_AD_INFO_INIT_START = "beforeAdInfoInitStart", cw.PIXEL_SEND = "pixelSend", cw.PIXEL_DID_MOUNT = "pixelDidMount", cw.SESSION_START = "sessionStart", (cO = ub || (ub = {})).UNKNOWN = "-1", cO.LOADING = "0", cO.INTERACTIVE = "1", cO.COMPLETE = "2", (cI = uw || (uw = {})).HISTORY_CHANGE = "hc", cI.URL_CHANGE = "uc";
    var eo = ["page", "track", "identify"], ei = ["holdConsent", "revokeConsent", "grantConsent"], ea = ["identify"], ec = ["instance", "instances", "loadPixel", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
    (cT = uO || (uO = {})).EMPTY_EVENT_TYPE_NAME = "EMPTY_EVENT_TYPE_NAME", cT.MISMATCHED_EVENT_TYPE_NAME_FOR_CUSTOM_EVENT = "MISMATCHED_EVENT_TYPE_NAME_FOR_CUSTOM_EVENT", cT.LONG_EVENT_TYPE_NAME = "LONG_EVENT_TYPE_NAME", cT.MISSING_VALUE_PARAMETER = "MISSING_VALUE_PARAMETER", cT.MISSING_CURRENCY_PARAMETER = "MISSING_CURRENCY_PARAMETER", cT.MISSING_CONTENT_ID = "MISSING_CONTENT_ID", cT.MISSING_EMAIL_AND_PHONE = "MISSING_EMAIL_AND_PHONE", cT.INVALID_EVENT_PARAMETER_VALUE = "INVALID_EVENT_PARAMETER_VALUE", cT.INVALID_CURRENCY_CODE = "INVALID_CURRENCY_CODE", cT.INVALID_CONTENT_ID = "INVALID_CONTENT_ID", cT.INVALID_CONTENT_TYPE = "INVALID_CONTENT_TYPE", cT.INVALID_EMAIL_FORMAT = "INVALID_EMAIL_FORMAT", cT.INVALID_PHONE_NUMBER_FORMAT = "INVALID_PHONE_NUMBER_FORMAT", cT.INVALID_EMAIL_INFORMATION = "INVALID_EMAIL_INFORMATION", cT.INVALID_PHONE_NUMBER_INFORMATION = "INVALID_PHONE_NUMBER_INFORMATION", cT.DUPLICATE_PIXEL_CODE = "DUPLICATE_PIXEL_CODE", cT.MISSING_PIXEL_CODE = "MISSING_PIXEL_CODE", cT.INVALID_PIXEL_CODE = "INVALID_PIXEL_CODE";
    var eu = function(t10, e10, r10) {
      t10.isBound(e10) ? t10.rebind(e10).toConstantValue(r10) : t10.bind(e10).toConstantValue(r10);
    }, es = function() {
      var t10 = O();
      return t10 && t10._i || {};
    }, el = function(t10, e10, r10) {
      void 0 === r10 && (r10 = ud.OFFSITE);
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var n10 = { taskName: window.ttq._pf_tn, functionName: "webTtqFactory", start: performance.now() };
      } catch (t11) {
      }
      eu(t10, g.ENV, e10), eu(t10, tj.SignalType, r10);
      var o10 = t10.get(g.TTQ);
      try {
        window.ttq && window.ttq._ppf && (n10.end = performance.now(), window.ttq._ppf.push(n10));
      } catch (t11) {
      }
      return o10;
    }, ef = function(t10, e10) {
      var r10, n10 = e10.id, o10 = e10.type, i10 = void 0 === o10 ? uv.PIXEL_CODE : o10, a10 = e10.info, c10 = e10.options, u10 = e10.plugins, s10 = void 0 === u10 ? {} : u10, l10 = e10.rules, f10 = e10.pixel_rules;
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var h2 = { taskName: window.ttq._pf_tn, functionName: "webReporterFactory", start: performance.now() };
      } catch (t11) {
      }
      var p2 = t10.get(g.TTQ), d2 = t10.get(g.TTQ_REPORTERS);
      if (!d2.some(function(t11) {
        return t11.getReporterId() === n10;
      })) {
        eu(t10, tj.ID, n10), eu(t10, tj.Type, i10), eu(t10, tj.Info, a10 || ((r10 = {})[i10] = n10, r10)), eu(t10, tj.Options, void 0 === c10 ? {} : c10), eu(t10, tj.Plugins, s10), eu(t10, tj.Rules, void 0 === l10 ? [] : l10), eu(t10, tj.PixelRules, void 0 === f10 ? [] : f10), p2.enableFirstPartyCookie((null == a10 ? void 0 : a10.firstPartyCookieEnabled) || false);
        var v2 = t10.get(g.REPORTER);
        if (s10) {
          var _2 = s10.AdvancedMatching, m2 = s10.AutoAdvancedMatching, y2 = {};
          _2 && Object.assign(y2, _2), m2 && Object.assign(y2, m2), v2.setAdvancedMatchingAvailableProperties(y2);
        }
        v2.on(um.BEFORE_REPORT, function(t11, e11, r11, n11, o11) {
          p2.dispatch(uE.PIXEL_SEND, t11, e11, r11, n11, o11);
        }, {}), d2.push(v2), t10.rebind(g.TTQ_REPORTERS).toConstantValue(d2), p2.dispatch(uE.PIXEL_DID_MOUNT, v2);
        try {
          window.ttq && window.ttq._ppf && (h2.end = performance.now(), window.ttq._ppf.push(h2));
        } catch (t11) {
        }
        return v2;
      }
    }, eh = function(t10, e10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var r10 = { taskName: window.ttq._pf_tn, functionName: "mergeWebGlobalTtq", start: performance.now() };
      } catch (t11) {
      }
      ["getReporter", "usePlugin", "getPlugin", "resetCookieExpires"].forEach(function(r11) {
        t10[r11] = function() {
          for (var t11 = arguments.length, n10 = Array(t11), o10 = 0; o10 < t11; o10++) n10[o10] = arguments[o10];
          return e10[r11].apply(e10, n10);
        };
      }), t10.context = e10.context, t10.reporters = e10.reporters;
      try {
        window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10));
      } catch (t11) {
      }
      return t10;
    }, ep = function(t10, e10) {
      var r10 = t10 || {}, n10 = r10._partner, o10 = r10._ttp, i10 = r10._self_host_config, a10 = r10._usd_exchange_rate, c10 = r10._legacy;
      return Object.assign(e10, { partner: n10, ttp: o10, cc: r10._cc, self_host_config: i10, usd_exchange_rate: a10, legacy: c10, variation_id: r10._variation_id, vids: r10._vids, server_unqiue_id: r10._server_unique_id, currency_list: r10._currency_list, plugins: r10._plugins, aam: r10._aam, auto_config: r10._auto_config, cde: r10._cde, cookieBasedSessionConfig: r10._csid_config, localServiceConfig: r10._ttls_config, page_data: r10._page_data }), e10;
    }, ed = function(t10, e10) {
      var r10 = t10.get(g.TTQ_GLOBAL_OPTIONS) || {};
      ep(e10, r10), t10.isBound(g.TTQ_GLOBAL_OPTIONS) ? t10.rebind(g.TTQ_GLOBAL_OPTIONS).toConstantValue(r10) : t10.bind(g.TTQ_GLOBAL_OPTIONS).toConstantValue(r10);
    }, ev = function(t10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e10 = { taskName: window.ttq._pf_tn, functionName: "freezeAPI", start: performance.now() };
      } catch (t11) {
      }
      var r10 = b(), n10 = w(), o10 = O(), i10 = U().pixelCode, a10 = void 0 === i10 ? "" : i10;
      ec.forEach(function(e11) {
        Object.defineProperty(o10, e11, { get: function() {
          return function() {
            try {
              var r11 = Array.prototype.slice.call(arguments);
              return ei.indexOf(e11) > -1 && setTimeout(function() {
                M(ue.CUSTOM_INFO, { pixelCode: a10, custom_name: e11 });
              }), t10[e11].apply(t10, r11);
            } catch (t11) {
              return j(ue.API_ERROR, t11, { extJSON: { api: e11 } }), {};
            }
          };
        }, set: function() {
        } });
      }), eo.forEach(function(e11) {
        Object.defineProperty(o10, e11, { get: function() {
          return function() {
            try {
              var r11 = 1 == arguments.length && void 0 === arguments[0] ? [] : Array.prototype.slice.call(arguments);
              return ea.indexOf(e11) > -1 && setTimeout(function() {
                M(ue.CUSTOM_INFO, { pixelCode: a10, custom_name: e11 });
              }), t7(e11, r11), t10[e11].apply(t10, r11);
            } catch (t11) {
              return j(ue.API_ERROR, t11, { extJSON: { api: e11 } }), {};
            }
          };
        }, set: function() {
        } });
      }), r10[n10]._mounted = true, r10[n10].initialize = true, E(r10[n10]);
      try {
        window.ttq && window.ttq._ppf && (e10.end = performance.now(), window.ttq._ppf.push(e10));
      } catch (t11) {
      }
    }, e_ = function(t10, e10, r10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var n10 = { taskName: window.ttq._pf_tn, functionName: "handleCache", start: performance.now() };
      } catch (t11) {
      }
      er(ug.HANDLE_CACHE), em(e10), Object.entries(es()).forEach(function(n11) {
        var o10 = n11[0], i10 = n11[1];
        if (!i10._init && ("Tealium" === L(o10) || T() || i10.info) && (e10.getReporter(o10) ? F(uO.DUPLICATE_PIXEL_CODE) : (r10 || ef)(t10, { id: o10, type: uv.PIXEL_CODE, info: i10.info, options: i10.options, rules: i10.rules, pixel_rules: i10.pixel_rules, plugins: i10.plugins }), i10._init = true, i10.length > 0)) for (; i10.length; ) {
          var a10 = i10.shift();
          if (a10) {
            var c10 = a10[0], u10 = a10.slice(1), s10 = e10.instance(o10);
            if (s10) switch (c10) {
              case "identify":
                s10.identify(u10[0], u10[1]);
                break;
              case "page":
                e10.page(u10[0]);
                break;
              case "track":
                s10.track(u10[0], u10[1], u10[2] || {});
                break;
              default:
                s10[c10] ? s10[c10](u10[0], u10[1], u10[2] || {}) : j(ue.CUSTOM_ERROR, Error("action not find: " + c10));
            }
          }
        }
      }), eg(e10);
      try {
        window.ttq && window.ttq._ppf && (n10.end = performance.now(), window.ttq._ppf.push(n10));
      } catch (t11) {
      }
    }, em = function(t10) {
      try {
        var e10 = O();
        [].concat(ei, ea).forEach(function(r10) {
          e10.find(function(n10, o10) {
            var i10 = n10[0], a10 = n10.slice(1);
            if (i10 === r10) return t10[r10].apply(t10, a10), e10.splice(o10, 1), true;
          });
        });
      } catch (t11) {
        j(ue.API_ERROR, t11, { extJSON: { api: "handleP0APICache" } });
      }
    }, eg = function(t10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e10 = { taskName: window.ttq._pf_tn, functionName: "handleGlobalCache", start: performance.now() };
      } catch (t11) {
      }
      var r10 = O();
      if (r10.length > 0) for (; r10.length; ) {
        var n10 = r10.shift();
        if (n10) {
          var o10 = n10[0], i10 = n10.slice(1);
          switch (!A("Tealium") && t7(o10, i10), o10) {
            case "identify":
              t10.identify(i10[0], i10[1]);
              break;
            case "page":
              t10.page(i10[0]);
              break;
            case "track":
              t10.track(i10[0], i10[1], i10[2] || {});
              break;
            case "enableCookie":
              t10.enableCookie();
              break;
            case "disableCookie":
              t10.disableCookie();
              break;
            case "holdConsent":
              t10.holdConsent();
              break;
            case "revokeConsent":
              t10.revokeConsent();
              break;
            case "grantConsent":
              t10.grantConsent();
          }
        }
      }
      try {
        window.ttq && window.ttq._ppf && (e10.end = performance.now(), window.ttq._ppf.push(e10));
      } catch (t11) {
      }
    };
    function ey(t10, e10, r10) {
      return (ey = !(function() {
        if ("undefined" == typeof Reflect || !Reflect.construct || Reflect.construct.sham) return false;
        if ("function" == typeof Proxy) return true;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
          })), true;
        } catch (t11) {
          return false;
        }
      })() ? function(t11, e11, r11) {
        var n10 = [null];
        n10.push.apply(n10, e11);
        var o10 = new (Function.bind.apply(t11, n10))();
        return r11 && eE(o10, r11.prototype), o10;
      } : Reflect.construct.bind()).apply(null, arguments);
    }
    function eE(t10, e10) {
      return (eE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var eb = "_ttq_inject", ew = (function() {
      function t10() {
        this.bindings = {}, this.rebind = this.bind;
      }
      var e10 = t10.prototype;
      return e10.bind = function(t11) {
        var e11 = this;
        return { to: function(r10) {
          return e11.bindings[t11.toString()] = { constructor: r10, singleton: false }, e11;
        }, toConstantValue: function(r10) {
          return e11.bindings[t11.toString()] = { value: r10, singleton: true }, e11;
        } };
      }, e10.isBound = function(t11) {
        return !!this.bindings[t11.toString()];
      }, e10.inSingletonScope = function() {
        var t11 = Object.keys(this.bindings), e11 = t11[t11.length - 1];
        if (e11) {
          var r10 = this.bindings[e11];
          r10 && (this.bindings[e11] = Object.assign(Object.assign({}, r10), { singleton: true }));
        }
        return this;
      }, e10.get = function(t11) {
        var e11 = this.bindings[t11.toString()];
        if (!e11) throw Error("No binding found for identifier: " + String(t11));
        return void 0 !== e11.value ? e11.value : e11.singleton ? (e11.instance || (e11.instance = this.createInstance(e11.constructor)), e11.instance) : this.createInstance(e11.constructor);
      }, e10.createInstance = function(t11) {
        var e11 = this;
        if (!t11) throw Error("Cannot create instance because constructor is not defined.");
        var r10 = (t11[eb] || []).map(function(t12) {
          try {
            return e11.get(t12.identifier);
          } catch (e12) {
            if (t12.optional) return;
            throw e12;
          }
        });
        return ey(t11, r10);
      }, t10;
    })();
    function eO() {
      return function(t10) {
      };
    }
    function eI(t10) {
      return function(e10, r10, n10) {
        e10[eb] = e10[eb] || [], e10[eb][n10] = Object.assign({}, e10[eb][n10], { identifier: t10 });
      };
    }
    function eT() {
      return function(t10, e10, r10) {
        t10[eb] = t10[eb] || [], t10[eb][r10] = Object.assign({}, t10[eb][r10], { optional: true });
      };
    }
    (cS = uI || (uI = {})).BIND = "bind", cS.REBIND = "rebind";
    var eS = 0, eR = 0, eN = function(t10) {
      var e10 = {};
      return document.cookie.split(";").forEach(function(t11) {
        var r10 = t11.split("=");
        e10[r10[0].trim()] = r10.slice(1).join("=");
      }), e10[t10] || "";
    }, eL = function(t10) {
      if (0 === document.cookie.length) return "";
      var e10 = eN(t10);
      return e10 ? unescape(e10) : "";
    }, eA = function(t10, e10, r10, n10) {
      try {
        if (r10) {
          var o10 = window.location.hostname.split(".");
          if (eR = o10.length, (eS = eM()) && eS < eR) {
            r10.domain = "." + o10.slice(eR - eS - 1).join("."), ej(t10, e10, r10, n10);
            return;
          }
          for (var i10 = "", a10 = 0; a10 < eR && (r10.domain = i10 = "." + o10[eR - a10 - 1] + i10, eS = a10, !ej(t10, e10, r10, n10)); a10++) ;
        } else document.cookie = t10 + "=" + e10 + eU(r10);
      } catch (t11) {
        j(ue.API_ERROR, t11, { extJSON: { position: "setCookieToHighestDomain" } });
      }
    }, ex = function(t10) {
      var e10 = t10.index, r10 = t10.main;
      sessionStorage.setItem(l, JSON.stringify({ index: e10, main: r10 }));
    }, eP = /^\d{13}$/, eC = function(t10, e10) {
      if (!t10) return "";
      var r10 = eP.test(String(e10)) ? "." + e10 : "";
      return t10.split(".")[0] + ".tt." + (t4() ? 0 : eM()) + r10;
    }, ek = function(t10) {
      var e10 = t10.split(".");
      return e10.length >= 3 && e10.includes("tt") && "" !== e10[2] && !isNaN(Number(e10[2])) && Number(e10[2]) >= 0;
    }, eD = function(t10) {
      if (ek(t10)) {
        var e10 = t10.split(".")[3];
        return eP.test(e10 || "") ? Number(e10) : void 0;
      }
    }, eM = function() {
      if (eS) return eS;
      var t10 = eL(u);
      return t10 && ek(t10) ? Number(t10.split(".")[2]) : 0;
    }, ej = function(t10, e10, r10, n10) {
      return t10 !== u || ek(e10) || (e10 = eC(e10, n10)), document.cookie = t10 + "=" + e10 + eU(r10), e10 === eL(t10);
    }, eF = function(t10, e10, r10) {
      void 0 === r10 && (r10 = decodeURIComponent);
      var n10 = e10 + "=", o10 = t10.split(";").find(function(t11) {
        return t11.trim().startsWith(n10);
      });
      return void 0 === o10 ? void 0 : r10(o10.trim().slice(n10.length));
    }, eU = function(t10) {
      void 0 === t10 && (t10 = {});
      var e10 = Object.assign({}, { path: "/" }, t10);
      "number" == typeof e10.expires && (e10.expires = new Date(Q() + 864e5 * e10.expires)), e10.expires instanceof Date && (e10.expires = e10.expires.toUTCString());
      var r10 = "";
      for (var n10 in e10) e10[n10] && (r10 += "; " + n10, true !== e10[n10] && (r10 += "=" + e10[n10].split(";")[0]));
      return r10;
    }, eG = function(t10, e10, r10, n10) {
      void 0 === r10 && (r10 = "/"), void 0 === n10 && (n10 = new Date(Q() + 864e5).toUTCString()), eA(t10, e10, { path: r10, expires: n10 });
    }, eH = function(t10) {
      return t10 && t10.cde ? Object.assign({}, p, { expires: t10.cde }) : p;
    }, eV = function() {
      var t10 = eL(u);
      if (t10 && ek(t10)) {
        var e10 = eM(), r10 = window.location.hostname.split("."), n10 = "." + r10.slice(r10.length - e10 - 1).join(".");
        return null != n10 ? n10 : void 0;
      }
    }, eq = { cachedReferrer: "", cachedTitle: "", cachedHref: "", timer: null };
    function eB(t10, e10) {
      try {
        var r10 = new URL(t10), n10 = r10.searchParams.getAll(e10);
        if (0 !== n10.length) return n10[n10.length - 1] || "";
        return new URLSearchParams(r10.hash).get(e10) || "";
      } catch (t11) {
        return "";
      }
    }
    var eK = function(t10, e10, r10) {
      try {
        var n10 = eB(e10, t10);
        if (n10) return n10;
        return eB(r10 || "", t10);
      } catch (t11) {
      }
      return "";
    };
    function eW() {
      eq.cachedHref = window.location.href, eq.cachedReferrer = document.referrer, eq.cachedTitle = document.title, eq.timer && clearTimeout(eq.timer), eq.timer = setTimeout(function() {
        eq.cachedHref = "", eq.cachedReferrer = "", eq.cachedTitle = "", eq.timer = null;
      }, 3e3);
    }
    var eY = function() {
      if (!tY()) return (window.location.href !== eq.cachedHref || null === eq.timer) && eW(), { url: eq.cachedHref, referrer: eq.cachedReferrer, title: eq.cachedTitle };
      if (!tz()) {
        var t10, e10, r10, n10, o10, i10;
        return { url: (null == (t10 = window) || null == (e10 = t10.top) ? void 0 : e10.location.href) || "", referrer: (null == (r10 = window) || null == (n10 = r10.top) ? void 0 : n10.document.referrer) || "", title: (null == (o10 = window) || null == (i10 = o10.top) ? void 0 : i10.document.title) || "" };
      }
      if ((null === eq.timer || window.location.href !== eq.cachedHref) && eW(), /doubleclick\.net/.test(window.location.hostname)) {
        var a10 = window.location.pathname, c10 = {};
        return a10.split(";").forEach(function(t11) {
          var e11 = t11.split("="), r11 = e11[0], n11 = e11[1];
          r11 && n11 && (c10[r11] = decodeURIComponent(n11));
        }), { url: c10["~oref"] || eq.cachedHref, referrer: eq.cachedReferrer, title: eq.cachedTitle };
      }
      return { url: eq.cachedHref, referrer: eq.cachedReferrer, title: eq.cachedTitle };
    }, eJ = function(t10) {
      var e10 = eY().url;
      try {
        return new URL(t10 || e10);
      } catch (t11) {
      }
      return null;
    }, eX = function(t10) {
      var e10;
      return (null == t10 || null == (e10 = t10.localServiceConfig) ? void 0 : e10.key) || d;
    }, ez = function(t10) {
      if (!t10) return false;
      try {
        var e10 = eV();
        if (!e10) return false;
        var r10 = new URL(t10).hostname, n10 = e10.slice(1);
        return r10 === n10 || r10.endsWith(e10);
      } catch (t11) {
        return false;
      }
    }, eQ = function(t10) {
      try {
        var e10 = window.sessionStorage.getItem(t10);
        if (!e10) return null;
        return JSON.parse(e10);
      } catch (t11) {
        return null;
      }
    }, eZ = function(t10) {
      try {
        window.sessionStorage.removeItem(t10);
      } catch (t11) {
      }
    }, e$ = function(t10, e10) {
      try {
        var r10 = JSON.stringify(e10);
        window.sessionStorage.setItem(t10, r10);
      } catch (t11) {
      }
    }, e0 = "https://analytics.tiktok.com/api/v2", e1 = e0 + "/pixel", e22 = e0 + "/performance", e3 = e0 + "/interaction", e6 = e0 + "/performance_interaction", e5 = e0 + "/pixel/perf", e8 = e0 + "/pixel/inter", e4 = e0 + "/pixel/act", e9 = e0 + "/monitor", e7 = "https://analytics-ipv6.tiktokw.us/ipv6/enrich_ipv6", rt = "ttclid", re = "_toutiao_params";
    function rr() {
      return (rr = Object.assign ? Object.assign.bind() : function(t10) {
        for (var e10 = 1; e10 < arguments.length; e10++) {
          var r10 = arguments[e10];
          for (var n10 in r10) Object.prototype.hasOwnProperty.call(r10, n10) && (t10[n10] = r10[n10]);
        }
        return t10;
      }).apply(this, arguments);
    }
    (cR = uT || (uT = {})).INTER_ID_TRIGGER = "inter_id", cR.ORIGIN_TRIGGER = "origin_trigger";
    var rn = function(t10, e10) {
      var r10;
      return !!(null != e10 && null != (r10 = e10.cookieBasedSessionConfig) && r10.enable && t10.firstPartyCookieEnabled && false !== t10.csidEnabled);
    }, ro = function() {
      var t10 = (/* @__PURE__ */ new Date()).getTime();
      return { sessionId: t10.toString() + "::" + tv(20), sessionCount: 1, lastEventTS: t10, isSessionStart: true, hasReportedES: 0 };
    }, ri = function(t10) {
      var e10 = {};
      return t10.split("; ").forEach(function(t11) {
        var r10 = t11.split("="), n10 = r10[0], o10 = r10[1];
        if (n10.startsWith(f)) {
          var i10 = n10.replace(f, "").replace("_", ""), a10 = o10.split("::"), c10 = (a10[0] + "::" + a10[1]).split("."), u10 = c10[0], s10 = c10[1], l10 = c10[2], h2 = c10[3], p2 = "";
          2 !== a10.length && "" === i10 && (p2 = a10.splice(2).join("::")), u10 && to(s10) && to(l10) && (e10[i10] = rr({ sessionId: u10, sessionCount: Number(s10), lastEventTS: Number(l10), hasReportedES: Number(+("1" === h2)) }, p2 && { inter_id: p2 }));
        }
      }), e10;
    }, ra = function(t10, e10) {
      void 0 === e10 && (e10 = uT.ORIGIN_TRIGGER);
      var r10 = t10.sessionCount, n10 = t10.lastEventTS, o10 = Q();
      return o10 - n10 > 18e5 ? { sessionId: o10.toString() + "::" + tv(20), sessionCount: r10 + 1, lastEventTS: o10, isSessionStart: true } : rr({}, t10, { lastEventTS: e10 === uT.INTER_ID_TRIGGER ? n10 : o10, isSessionStart: false });
    }, rc = function(t10) {
      var e10 = t10.sessionId, r10 = t10.sessionCount, n10 = t10.lastEventTS, o10 = t10.hasReportedES, i10 = t10.inter_id;
      return e10 + "." + r10 + "." + n10 + "." + (null != o10 ? o10 : 0) + (i10 ? "::" + i10 : "");
    }, ru = function(t10, e10, r10) {
      var n10 = t10 || {}, o10 = n10.sessionId, i10 = n10.sessionCount, a10 = n10.isSessionStart;
      return Object.assign({ csid: void 0 === o10 ? "" : o10, page_csid: e10 ? e10.sessionId : "", csct: void 0 === i10 ? 1 : i10 }, void 0 !== a10 && a10 ? { css: 1 } : {}, r10 ? { pixel_code: r10 } : {});
    }, rs = /^\d{13}$/, rl = function(t10) {
      var e10 = t10.lastIndexOf("."), r10 = t10.slice(e10 + 1);
      return e10 <= 0 || !rs.test(r10) ? { clickId: t10 } : { clickId: t10.slice(0, e10), observedAt: Number(r10) };
    }, rf = function(t10, e10) {
      return t10 ? e10 && rl(e10).clickId === t10 ? e10 : t10 + "." + Q() : "";
    }, rh = function(t10, e10) {
      try {
        var r10, n10, o10 = eK(rt, t10, e10), i10 = o10 ? rf(o10) : void 0;
        r10 = t10, n10 = e10, !eB(r10, rt) && eB(n10, rt) && !ri("undefined" != typeof document && document.cookie || "")[""] && i10 && M(ue.CUSTOM_INFO, { custom_name: "ttclid_loss_scenario", custom_enum: "ttclid_referrer_recovery" }, false, true);
        var a10 = eK("ext_params", t10, e10) || void 0, c10 = eK(re, t10, e10) || void 0, u10 = parseInt(eK("ttuts", t10, e10), 10) || void 0, s10 = c10 ? JSON.parse(c10) : {}, l10 = s10.log_extra, f10 = void 0 === l10 ? void 0 : l10, h2 = s10.idc, p2 = void 0 === h2 ? void 0 : h2, d2 = s10.cid, v2 = void 0 === d2 ? void 0 : d2;
        return { callback: i10, ext_params: a10, log_extra: f10, creative_id: v2, idc: p2, ttuts: u10, ad_info_from: (f10 || p2 || v2) && "url" };
      } catch (t11) {
        return {};
      }
    }, rp = function(t10, e10) {
      try {
        var r10 = t10.log_extra, n10 = t10.ttuts;
        if (!tK()) return true;
        if (!tH(e10)) {
          if (null != n10) return 1 !== n10;
          return true;
        }
        if (r10) {
          var o10 = JSON.parse(r10);
          return 1 !== o10.user_tracking_status;
        }
        if (null === t10.ATTStatus || void 0 === t10.ATTStatus) return true;
        return 3 === t10.ATTStatus;
      } catch (t11) {
        return false;
      }
    }, rd = function(t10, e10) {
      var r10 = {};
      try {
        var n10 = t10.creative_id, o10 = (t10.callback, t10.idc), i10 = t10.convert_id, a10 = t10.ad_info_from, c10 = t10.ad_info_status, u10 = t10.log_extra, s10 = t10.ext_params, l10 = t10.ATTStatus;
        if (n10 && (r10.creative_id = n10), o10 && (r10.idc = o10), i10 && (r10.convert_id = i10), a10 && (r10.ad_info_from = a10), c10 && (r10.ad_info_status = c10), s10 && (r10.ext_params = s10), l10 && (r10.ATTStatus = l10), u10) {
          var f10 = JSON.parse(u10), h2 = f10.ad_user_agent, p2 = f10.ad_id, d2 = f10.rit, v2 = f10.ocbs, _2 = f10.vid, m2 = f10.idc, g2 = f10.country_id;
          p2 && (r10.ad_id = p2), d2 && (r10.rit = d2), h2 && (r10.ad_user_agent = h2), v2 && (r10.ocbs = v2), _2 && (r10.vid = _2), m2 && (r10.idc = m2), g2 && (r10.country_id = g2);
        }
        return r10;
      } catch (t11) {
        return e10 && e10(t11), r10;
      }
    }, rv = function(t10, e10, r10) {
      void 0 === t10 && (t10 = ""), void 0 === e10 && (e10 = "");
      try {
        var n10 = eK("tt_test_id", t10, r10);
        return n10 && n10 !== e10 && eG("tt_test_id", n10, void 0, "session"), n10 || e10;
      } catch (t11) {
        return "";
      }
    }, r_ = (function() {
      function t10(t11) {
        this.pixelCode = "", this.loaded = false, this.status = 1, this.name = "", this.advertiserID = "", this.setupMode = 0, this.partner = "", this.reporterInfo = {}, this.plugins = {}, this.options = {}, this.rules = [], this.pixelCode = t11;
      }
      var e10 = t10.prototype;
      return e10.getParameterInfo = function() {
        return Promise.resolve({ pixelCode: this.pixelCode, name: this.name, status: this.status, setupMode: this.setupMode, advertiserID: this.advertiserID, partner: this.partner, is_onsite: false, advancedMatchingAvailableProperties: {} });
      }, e10.getReporterId = function() {
        return "";
      }, e10.getReporterUniqueLoadId = function() {
        return "";
      }, e10.getReporterPartner = function() {
      }, e10.getReporterInfo = function() {
        return { reporter: {} };
      }, e10.getReportResultSet = function() {
        return [];
      }, e10.isOnsite = function() {
        return false;
      }, e10.isPartnerReporter = function() {
        return false;
      }, e10.setAdvancedMatchingAvailableProperties = function(t11) {
      }, e10.clearHistory = function() {
      }, e10.page = function(t11) {
      }, e10.identify = function(t11, e11) {
      }, e10.track = function(t11, e11, r10) {
        return Promise.resolve(null);
      }, e10.getUserInfo = function(t11) {
        return {};
      }, e10.getReporterMatchedUserFormatInfo = function() {
        return {};
      }, e10.getReporterMatchedUserFormatInfoV2 = function() {
        return {};
      }, e10.assemblyData = function() {
        return { event: "", message_id: "", event_id: "", is_onsite: false, properties: {}, context: { ad: {}, device: {}, library: { name: "", version: "" }, page: { url: "" }, pageview_id: "", session_id: "", variation_id: "", user: {} }, partner: "", timestamp: "" };
      }, e10.assemblySelfHostData = function() {
        return this.assemblyData();
      }, e10.trackSync = function() {
      }, e10.getReportEventHistoryKey = function(t11) {
        return "tiktok";
      }, e10.hasReportEventHistory = function(t11, e11) {
        return false;
      }, e10.getCookieBasedSession = function() {
        return ro();
      }, e10.setCookieBasedSession = function(t11) {
      }, t10;
    })();
    new r_("empty");
    var rm = (function() {
      function t10(t11, e11, r10, n10) {
        this.initialize = false, this.plugins = [], this.observers = [], this.reporters = [], this.context = t11, this.reportService = e11, r10 && (this.emitter = r10), n10 && (this.sensitiveRedactor = n10);
      }
      var e10 = t10.prototype;
      return e10.init = function(t11, e11) {
        this.initContextInfo(t11, e11), this.initialize = true;
      }, e10.initContextInfo = function(t11, e11) {
        var r10 = this;
        this.dispatch(uE.CONTEXT_INIT_START), this.initAdInfo(t11, e11), this.initAppInfo(t11, e11), this.initLocalServiceInfo(), this.reportService.pushPreposition(Promise.resolve().then(function() {
          return r10.initUserInfo();
        })), this.initTestId(t11, e11), this.dispatch(uE.CONTEXT_INIT_END);
      }, e10.setPageIndex = function(t11) {
      }, e10.setPageInfo = function(t11, e11) {
        var r10 = this.context.getPageInfo().url;
        if (r10 !== t11) {
          this.dispatch(uE.PAGE_URL_WILL_CHANGE, e11 || r10, t11);
          var n10 = this.context.setPageInfo(t11, e11 || r10);
          (null == n10 ? void 0 : n10.pageIndex) && this.setPageIndex(n10.pageIndex), this.dispatch(uE.PAGE_URL_DID_CHANGE, t11, r10);
        }
      }, e10.initAdInfo = function(t11, e11) {
      }, e10.initOffsiteAdInfo = function(t11) {
      }, e10.initAppInfo = function(t11, e11) {
      }, e10.initUserInfo = function() {
      }, e10.initTestId = function(t11, e11) {
      }, e10.usePlugin = function(t11) {
        try {
          if (!this.plugins.find(function(e12) {
            return e12.name === t11.name;
          })) {
            this.plugins.push(t11);
            var e11 = t11.name;
            e11 && (this[e11[0].toLowerCase() + e11.slice(1) + "Plugin"] = t11);
          }
        } catch (t12) {
        }
      }, e10.useObserver = function(t11) {
        try {
          if (!this.observers.find(function(e12) {
            return e12.name === t11.name;
          })) {
            this.observers.push(t11);
            var e11 = t11.name;
            e11 && (this["" + (e11[0].toLowerCase() + e11.slice(1))] = t11);
          }
        } catch (t12) {
        }
      }, e10.getPlugin = function(t11) {
        return this.plugins.find(function(e11) {
          return e11.name === t11;
        }) || null;
      }, e10.getReporter = function(t11) {
        return this.reporters.find(function(e11) {
          return e11.getReporterId() === t11;
        });
      }, e10.instance = function(t11) {
        var e11 = this.getReporter(t11);
        return e11 || (j(ue.PIXEL_EMPTY, Error(""), { pixelCode: t11 }), new r_(t11));
      }, e10.instances = function() {
        return this.reporters;
      }, e10.identify = function(t11, e11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var r10 = { taskName: window.ttq._pf_tn || "identify_api_handler", functionName: window.ttq._pf_tn && "identify_api_handler", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "identify_api_handler");
          }
        } catch (t12) {
        }
        var n10 = tN(t11, e11);
        this.context.setUserInfo(n10, e11);
        try {
          window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10), "identify_api_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
        } catch (t12) {
        }
      }, e10.page = function(t11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var e11 = { taskName: window.ttq._pf_tn || "page_api_handler", functionName: window.ttq._pf_tn && "page_api_handler", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "page_api_handler");
          }
        } catch (t12) {
        }
        t11.url !== this.context.getPageInfo().url && (this.setPageInfo(t11.url, t11.referrer), this.reporters.forEach(function(t12) {
          t12.clearHistory();
        }));
        var r10 = Object.assign({}, t11);
        delete r10.url, delete r10.referrer, this.reporters.forEach(function(t12) {
          t12.page(r10);
        });
        try {
          window.ttq && window.ttq._ppf && (e11.end = performance.now(), window.ttq._ppf.push(e11), "page_api_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
        } catch (t12) {
        }
      }, e10.isOnsitePage = function() {
        return this.context.getSignalType() === ud.ONSITE || this.reporters.every(function(t11) {
          return t11.isOnsite();
        });
      }, e10.track = function(t11, e11, r10) {
        void 0 === e11 && (e11 = {}), void 0 === r10 && (r10 = {});
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var n10 = { taskName: window.ttq._pf_tn || "track_api_handler", functionName: window.ttq._pf_tn && "track_api_handler", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "track_api_handler");
          }
        } catch (t12) {
        }
        this.instances().forEach(function(n11, o10) {
          n11.track(t11, e11, Object.assign({ _i: o10 }, r10));
        });
        try {
          window.ttq && window.ttq._ppf && (n10.end = performance.now(), window.ttq._ppf.push(n10), "track_api_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
        } catch (t12) {
        }
      }, e10.dispatch = function(t11) {
        for (var e11 = arguments.length, r10 = Array(e11 > 1 ? e11 - 1 : 0), n10 = 1; n10 < e11; n10++) r10[n10 - 1] = arguments[n10];
        this.plugins.concat(this.observers).forEach(function(e12) {
          if ("function" == typeof e12[t11]) try {
            e12[t11].apply(e12, r10);
          } catch (n11) {
            j(ue.PLUGIN_ERROR, n11, { extJSON: { plugin_name: e12.name, cycle_name: t11, data: r10 } });
          }
        });
      }, e10.getAllReportResultSet = function() {
        return this.instances().reduce(function(t11, e11) {
          return t11.concat(e11.getReportResultSet());
        }, []);
      }, e10.resetCookieExpires = function() {
      }, e10.enableCookie = function() {
      }, e10.disableCookie = function() {
      }, e10.enableFirstPartyCookie = function(t11) {
      }, e10.holdConsent = function() {
      }, e10.revokeConsent = function() {
      }, e10.grantConsent = function() {
      }, e10.initLocalServiceInfo = function() {
      }, t10;
    })();
    function rg() {
      rg = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function ry(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    rm = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], rm);
    var rE = (cN = rg().mark(function t10(e10, r10) {
      return rg().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            if (void 0 === r10 && (r10 = 1), !(r10 >= 0)) {
              t11.next = 13;
              break;
            }
            return t11.prev = 2, t11.next = 5, (function(t12) {
              return new Promise(function(e11, r11) {
                var n10 = document.createElement("script");
                n10.type = "text/javascript", n10.async = true, n10.src = t12;
                var o10 = document.getElementsByTagName("script")[0];
                o10 && o10.parentNode ? o10.parentNode.insertBefore(n10, o10) : r11("none element"), n10.onload = function() {
                  e11(true);
                }, n10.onerror = r11;
              });
            })(e10);
          case 5:
            return t11.abrupt("return", Promise.resolve(true));
          case 8:
            return t11.prev = 8, t11.t0 = t11.catch(2), t11.abrupt("return", rE.call(null, e10, r10 - 1));
          case 11:
            t11.next = 14;
            break;
          case 13:
            throw Error;
          case 14:
          case "end":
            return t11.stop();
        }
      }, t10, null, [[2, 8]]);
    }), cL = function() {
      var t10 = this, e10 = arguments;
      return new Promise(function(r10, n10) {
        var o10 = cN.apply(t10, e10);
        function i10(t11) {
          ry(o10, r10, n10, i10, a10, "next", t11);
        }
        function a10(t11) {
          ry(o10, r10, n10, i10, a10, "throw", t11);
        }
        i10(void 0);
      });
    }, function(t10, e10) {
      return cL.apply(this, arguments);
    });
    (cA = uS || (uS = {})).TRACK = "track", cA.PERFORMANCE = "performance", cA.INTERACTION = "interaction", cA.PCM = "PCM", cA.PERFORMANCE_INTERACTION = "performance_interaction", cA.SELFHOST = "selfhost", cA.AUTO_CONFIG = "auto_config", cA.PAGE = "Pf", cA.PAGE_PERFORMANCE = "page_performance", cA.PAGE_INTERACTION = "page_interaction";
    var rb = ["EnrichAM"];
    function rw(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    (cx = uR || (uR = {})).LDU = "limited_data_use", cx.EVENTID = "eventID", cx.EVENT_ID = "event_id", (cP = uN || (uN = {}))[cP.defaultReport = 0] = "defaultReport", cP[cP.httpReport = 1] = "httpReport", cP[cP.htmlHttpReport = 2] = "htmlHttpReport", (cC = uL || (uL = {}))[cC.P0 = 0] = "P0", cC[cC.P1 = 1] = "P1", cC[cC.P2 = 2] = "P2";
    var rO = ["ttuts", "ad_info_from"], rI = "Pageview", rT = [], rS = "EngagedSession", rR = { ViewContent: { ea: { name: "on_web_detail" }, aliases: ["ViewForm", "ViewConsultationPage", "ViewDownloadPage"] }, Lead: { ea: { name: "form" }, aliases: ["SubmitForm"] }, ClickButton: { ea: { name: "button" }, aliases: ["ClickInDownloadPage", "ClickInConsultationPage", "ClickForm"] }, Download: { ea: { name: "download_start" }, aliases: ["ClickToDownload"] }, Purchase: { ea: { name: "shopping" }, aliases: ["CompletePayment"] }, Contact: { ea: { name: "consult" }, aliases: ["Consult", "ConsultByPhone"] }, StartTrial: { ea: { name: "start_trial" }, aliases: [] }, CompleteRegistration: { ea: { name: "on_web_register" }, aliases: ["Registration"] }, AddToCart: { ea: { name: "on_web_cart" }, aliases: [] }, PlaceAnOrder: { ea: { name: "on_web_order" }, aliases: ["Checkout"] }, AddPaymentInfo: { ea: { name: "add_billing" }, aliases: ["AddBilling"] }, InitiateCheckout: { ea: { name: "initiate_order" }, aliases: ["StartCheckout"] }, Search: { ea: { name: "on_web_search" }, aliases: [] }, AddToWishlist: { ea: { name: "on_web_add_to_wishlist" }, aliases: [] }, Subscribe: { ea: { name: "on_web_subscribe" }, aliases: [] }, FindLocation: { ea: { name: "FindLocation" }, aliases: [] }, Schedule: { ea: { name: "Schedule" }, aliases: [] }, CustomizeProduct: { ea: { name: "CustomizeProduct" }, aliases: [] }, SubmitApplication: { ea: { name: "SubmitApplication" }, aliases: [] }, ApplicationApproval: { ea: { name: "ApplicationApproval" }, aliases: [] }, Pageview: { ea: { name: "pageview" }, aliases: [], skipIAB: true } }, rN = Object.entries(rR).reduce(function(t10, e10) {
      var r10 = e10[0];
      return e10[1].aliases.forEach(function(e11) {
        t10[e11] = r10;
      }), t10;
    }, {}), rL = Object.entries(rR).reduce(function(t10, e10) {
      var r10 = e10[0], n10 = e10[1];
      return n10.ea && (t10[r10] = n10.ea.name), t10;
    }, {}), rA = ["AED", "ALL", "AMD", "ARS", "AUD", "AZN", "BDT", "BGN", "BHD", "BIF", "BOB", "BRL", "BYN", "CAD", "CHF", "CLP", "CNY", "COP", "CRC", "CZK", "DKK", "DOP", "DZD", "EGP", "EUR", "GBP", "GEL", "GTQ", "HKD", "HNL", "HUF", "IDR", "ILS", "INR", "IQD", "ISK", "JOD", "JPY", "KES", "KHR", "KRW", "KWD", "KZT", "LBP", "MAD", "MOP", "MXN", "MYR", "NGN", "NIO", "NOK", "NZD", "OMR", "PAB", "PEN", "PHP", "PKR", "PLN", "PYG", "QAR", "RON", "RSD", "RUB", "SAR", "SEK", "SGD", "THB", "TND", "TRY", "TWD", "TZS", "UAH", "USD", "UZS", "VES", "VND", "ZAR"], rx = (function() {
      function t10() {
        this.subscriberMap = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map();
      }
      var e10 = t10.prototype;
      return e10.on = function(t11, e11, r10) {
        try {
          var n10 = Object.assign({ throttle: false, debounce: false, once: false, interval: 500 }, r10), o10 = this.subscriberMap.get(t11) || [];
          if (o10.some(function(t12) {
            return t12.originalCallback === e11;
          })) return;
          o10.push({ originalCallback: e11, wrappedCallback: this.wrapCallback(e11, n10), options: n10 }), o10.sort(function(t12, e12) {
            return (e12.options.priority || 0) - (t12.options.priority || 0);
          }), this.subscriberMap.set(t11, o10);
        } catch (e12) {
          j(ue.CUSTOM_ERROR, e12, { custom_name: "EventEmitter", custom_enum: t11 });
        }
      }, e10.emit = function(t11) {
        for (var e11 = this, r10 = arguments.length, n10 = Array(r10 > 1 ? r10 - 1 : 0), o10 = 1; o10 < r10; o10++) n10[o10 - 1] = arguments[o10];
        (this.subscriberMap.get(t11) || []).forEach(function(r11) {
          try {
            r11.wrappedCallback.apply(r11, n10);
          } catch (r12) {
            j(ue.CUSTOM_ERROR, r12, { custom_name: "EventEmitter", custom_enum: t11, extJSON: { message: "" + JSON.stringify(e11.subscriberMap.get(t11)) } });
          }
        });
      }, e10.off = function(t11, e11) {
        var r10 = this.subscriberMap.get(t11) || [];
        this.subscriberMap.set(t11, r10.filter(function(t12) {
          return t12.originalCallback !== e11;
        }));
      }, e10.clear = function() {
        this.subscriberMap.clear();
      }, e10.wrapCallback = function(t11, e11) {
        var r10;
        return e11.async && (r10 = t11, t11 = function() {
          for (var t12 = arguments.length, e12 = Array(t12), n10 = 0; n10 < t12; n10++) e12[n10] = arguments[n10];
          Promise.resolve().then(function() {
            return r10.apply(void 0, e12);
          });
        }), e11.throttle && (t11 = tn(t11, e11.interval || 500, { trailing: e11.trailing || false })), e11.debounce && (t11 = tb(t11, e11.interval || 500)), e11.once && (t11 = td(t11)), t11;
      }, e10.setObserverConfig = function(t11) {
        this.emit(uy.UPDATE_CONFIG, t11);
      }, t10;
    })();
    rx = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], rx);
    var rP = function(t10, e10) {
      if ("selfhost" === t10 && e10 && R(e10)) return "https://" + R(e10) + "/api/v2/pixel";
      var r10 = { track: e1, performance: e22, interaction: e3, performance_interaction: e6, auto_config: e4, page_performance: e5, page_interaction: e8 }[t10];
      return r10 || null;
    };
    function rC() {
      return (rC = Object.assign ? Object.assign.bind() : function(t10) {
        for (var e10 = 1; e10 < arguments.length; e10++) {
          var r10 = arguments[e10];
          for (var n10 in r10) Object.prototype.hasOwnProperty.call(r10, n10) && (t10[n10] = r10[n10]);
        }
        return t10;
      }).apply(this, arguments);
    }
    function rk(t10, e10) {
      return (rk = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var rD = (function(t10) {
      function e10(e11, r11) {
        var n10;
        return (n10 = t10.call(this) || this).reporterInfo = {}, n10.options = {}, n10.plugins = {}, n10.rules = [], n10.reportEventHistory = {}, n10.reportResultSet = [], n10.selfHostConfig = {}, n10.currentHref = "", n10.advancedMatchingAvailableProperties = { external_id: true, partner_id: true }, n10.session = ro(), n10.reportService = r11, n10.context = e11, n10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, rk(e10, t10);
      var r10 = e10.prototype;
      return r10.getParameterInfo = function() {
        var t11 = this;
        return this.getInstance().then(function() {
          var e11 = t11.reporterInfo, r11 = e11.name, n10 = e11.status, o10 = e11.setupMode, i10 = e11.advertiserID, a10 = e11.is_onsite;
          return { pixelCode: t11.getReporterId(), name: void 0 === r11 ? "" : r11, status: void 0 === n10 ? 1 : n10, setupMode: void 0 === o10 ? 0 : o10, advertiserID: (void 0 === i10 ? "" : i10).toString(), partner: t11.getReporterPartner() || "", is_onsite: void 0 !== a10 && a10, advancedMatchingAvailableProperties: t11.advancedMatchingAvailableProperties, rules: t11.rules };
        });
      }, r10.getInstance = function() {
        return this.pixelPromise = Promise.resolve(this);
      }, r10.getReporterId = function() {
        return "";
      }, r10.getReporterUniqueLoadId = function() {
        return "" + this.getReporterId();
      }, r10.getReporterPartner = function() {
      }, r10.getReporterInfo = function() {
        return { pixel: { code: this.getReporterId() } };
      }, r10.setAdvancedMatchingAvailableProperties = function(t11) {
        this.advancedMatchingAvailableProperties = Object.assign({}, this.advancedMatchingAvailableProperties, t11);
      }, r10.isOnsite = function() {
        return false;
      }, r10.isPartnerReporter = function() {
        return false;
      }, r10.getReportResultSet = function() {
        return this.reportResultSet;
      }, r10.getUserInfo = function(t11) {
        return {};
      }, r10.getReporterMatchedUserFormatInfo = function() {
        return {};
      }, r10.getReporterMatchedUserFormatInfoV2 = function() {
        return {};
      }, r10.getReportEventHistoryKey = function(t11) {
        return "tiktok";
      }, r10.getCookieBasedSession = function() {
        return this.session;
      }, r10.setCookieBasedSession = function(t11) {
        return t11 && (this.session = t11), this.session;
      }, r10.convertCookieBasedSession = function(t11, e11, r11) {
        return {};
      }, r10.clearHistory = function() {
        this.reportEventHistory = {};
      }, r10.pushReport = function(t11, e11) {
        void 0 === e11 && (e11 = "tiktok"), this.reportEventHistory[e11] || (this.reportEventHistory[e11] = []), this.reportEventHistory[e11].push(t11);
      }, r10.hasReportEventHistory = function(t11, e11) {
        var r11 = this.getReportEventHistoryKey(e11);
        return this.reportEventHistory[r11] ? !!(rT.includes(t11) && this.reportEventHistory[r11].includes(t11)) : (this.reportEventHistory[r11] = [], false);
      }, r10.page = function(t11) {
        void 0 === t11 && (t11 = {});
      }, r10.identify = function(t11, e11) {
      }, r10.track = function(t11, e11, r11, n10, o10) {
        var i10 = this, a10 = n10 || uS.TRACK, c10 = o10 || uN.defaultReport;
        return !this.reportService || this.hasReportEventHistory(t11, c10) ? Promise.resolve(null) : (this.pushReport(t11, this.getReportEventHistoryKey(c10)), this.reportService.reportPreTasks.then(function() {
          try {
            if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
              var n11 = { taskName: window.ttq._pf_tn || "track_after_report_preposition", functionName: window.ttq._pf_tn && "track_after_report_preposition", start: performance.now() };
              window.ttq._pf_tn || (window.ttq._pf_tn = "track_after_report_preposition");
            }
          } catch (t12) {
          }
          var o11 = i10.getReporterId(), u10 = i10.trackSync(o11, t11, e11, r11, a10, c10);
          i10.trackPostTask({ reporterId: o11, eventType: t11, properties: e11, eventConfig: r11, type: a10, reportType: c10, reportData: u10 });
          try {
            window.ttq && window.ttq._ppf && (n11.end = performance.now(), window.ttq._ppf.push(n11), "track_after_report_preposition" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t12) {
          }
          return Promise.resolve({ reporterId: o11, eventType: t11, properties: e11, eventConfig: r11, type: a10, reportType: c10, reportData: u10 });
        }));
      }, r10.getEventType = function(t11) {
        return t11;
      }, r10.trackPostTask = function(t11) {
      }, r10.trackSync = function(t11, e11, r11, n10, o10, i10, a10) {
        void 0 === o10 && (o10 = uS.TRACK), void 0 === i10 && (i10 = uN.defaultReport);
        var c10 = o10 !== uS.SELFHOST ? this.assemblyData(t11, e11, r11, n10, o10) : this.assemblySelfHostData(t11, e11, r11, n10, o10), u10 = a10 || rP(o10, t11);
        if (null !== u10 && this.reportService) return this.emit(um.BEFORE_REPORT, t11, e11, c10, n10, o10), this.reportResultSet.push(this.reportService.report(u10, c10, i10, uL.P0)), c10;
      }, r10.handlePropertiesToOptions = function(t11, e11) {
        var r11 = {};
        return e11.forEach(function(e12) {
          r11[e12] = t11[e12], delete t11[e12];
        }), r11;
      }, r10.assemblyData = function(t11, e11, r11, n10, o10) {
        void 0 === r11 && (r11 = {}), void 0 === n10 && (n10 = {}), void 0 === o10 && (o10 = uS.TRACK);
        var i10 = this.context.getAllData(), a10 = i10.adInfo, c10 = i10.userInfo, u10 = i10.appInfo, s10 = i10.pageSign, l10 = i10.libraryInfo, f10 = i10.pageInfo, h2 = i10.signalType, p2 = s10.sessionId, d2 = s10.variationId, v2 = Object.assign({}, r11), _2 = v2 && v2.is_standard_mode;
        v2 && v2.pixelMethod && delete v2.pixelMethod;
        var m2 = Object.assign({}, l10, { version: this.context.isLegacyPixel(t11) ? "legacy-" + l10.version : l10.version }), g2 = Object.assign({}, ty(a10, rO), { device_id: u10.device_id, uid: u10.user_id }), y2 = this.handlePropertiesToOptions(v2, [uR.LDU, uR.EVENTID, uR.EVENT_ID]), E2 = this.options.limited_data_use, b2 = null !== y2.limited_data_use && void 0 !== y2.limited_data_use ? y2.limited_data_use : E2;
        null == b2 ? delete y2.limited_data_use : y2.limited_data_use = !!b2;
        var w2 = n10 && (n10.event_id || n10.eventID) || "";
        y2.event_id = w2 || y2.event_id || y2.eventID || "", delete y2.eventID;
        var O2 = this.getReporterInfo();
        O2.pixel && (O2.pixel.runtime = t$(), _2 === ut.AGENT ? O2.pixel.mode = ut.AGENT : _2 && (O2.pixel.mode = ut.STANDARD));
        var I2 = this.getUserInfo(ua.Manual) || {}, T2 = this.getUserInfo(ua.ManualV2) || {}, S2 = this.getReporterMatchedUserFormatInfoV2() || {}, R2 = this.getUserInfo(ua.Auto) || {};
        R2.auto_trigger_type && (Object.assign(v2, { auto_trigger_type: R2.auto_trigger_type }), delete R2.auto_trigger_type);
        var N2 = this.getUserInfo(ua.EBManual) || {};
        tB() && Object.assign(v2, { android_version: u10.android_version, device_model: u10.device_model });
        var L2 = {};
        c10.anonymous_id && (L2.anonymous_id = c10.anonymous_id);
        var A2 = this.getEventType(e11), x2 = this.convertCookieBasedSession(o10, n10.pixelSession, n10.pageSession);
        return Object.assign({ event: A2, event_id: w2, message_id: tr(te("messageId"), t11), is_onsite: !!h2, timestamp: (/* @__PURE__ */ new Date()).toJSON(), context: rC({ ad: g2, device: { platform: u10.platform }, user: Object.assign({}, L2, I2, T2, R2, N2) }, O2, { page: Object.assign({}, f10), library: Object.assign({}, m2), session_id: tr(p2, t11), pageview_id: tr(this.context.getPageViewId(), this.getReporterUniqueLoadId(), "::"), variation_id: d2 || "" }, x2), _inspection: S2, properties: v2 }, y2);
      }, r10.assemblySelfHostData = function(t11, e11, r11, n10, o10) {
        return void 0 === r11 && (r11 = {}), void 0 === n10 && (n10 = {}), this.assemblyData(t11, e11, r11, n10, o10);
      }, e10;
    })(rx);
    rD = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], rD);
    var rM = ["event_experiment", "dynamic_parameter_config", "eb_version", "eb_rule_id", "tf", "trigger_source", "inter_id"], rj = function() {
      return "US" === x() || t6("77853059");
    }, rF = function(t10) {
      var e10 = t10.getUserInfo().anonymous_id, r10 = eL(u);
      e10 !== r10 && t10.setUserInfoWithoutIdentifyPlugin({ anonymous_id: r10 });
    }, rU = function(t10, e10, r10) {
      try {
        var n10 = window.location.hostname.split(".");
        if (void 0 !== uA && uA < n10.length) {
          document.cookie = t10 + "=" + e10 + eU(Object.assign({}, r10, { domain: "." + n10.slice(uA).join(".") }));
          return;
        }
        for (var o10 = n10.length - 2; o10 >= 0; o10--) {
          var i10 = "." + n10.slice(o10).join(".");
          if (document.cookie = t10 + "=" + e10 + eU(Object.assign({}, r10, { domain: i10 })), eL(t10) === e10) {
            uA = o10;
            break;
          }
        }
      } catch (t11) {
      }
    }, rG = function(t10, e10, r10, n10) {
      void 0 === n10 && (n10 = uT.ORIGIN_TRIGGER);
      var o10 = ro();
      return e10 && (o10 = ra(e10, n10)), rU(t10 ? f + "_" + t10 : f, rc(o10), eH(r10)), o10;
    }, rH = /* @__PURE__ */ new Set([",", "?", ";", "!", "\u3001", "\uFF0C", "\u3002", "\uFF1F", "\uFF1B", "\uFF01", ":", "\uFF1A", " "]);
    (ck = uP || (uP = {})).ID_SSN = "ID_SSN", ck.PASSPORT = "PASSPORT", ck.DRIVING_LICENSE = "DRIVING_LICENSE", ck.PHONE = "PHONE", ck.EMAIL = "EMAIL", ck.CREDIT_CARD = "CREDIT_CARD", ck.RACE_ETHNIC = "RACE_ETHNIC", ck.RELIGION = "RELIGION", ck.SEXUAL_ORIENTATION = "SEXUAL_ORIENTATION", ck.POLITICAL_AFFILIATION = "POLITICAL_AFFILIATION", ck.UNION_MEMBERSHIP = "UNION_MEMBERSHIP", ck.CRIMINAL_RECORD = "CRIMINAL_RECORD", ck.DEFAULT = "***";
    var rV = ((ux = {})[uP.RACE_ETHNIC] = ["asian", "black", "white", "caucasian", "hispanic", "latino", "arab", "middle eastern", "african american", "native american", "indigenous", "pacific islander", "jewish", "afro", "mulatto", "mestizo", "racial", "ethnicity", "ethnic group"], ux[uP.RELIGION] = ["christian", "catholic", "protestant", "baptist", "orthodox", "muslim", "islam", "islamic", "sunni", "shia", "jewish", "judaism", "synagogue", "hebrew", "hindu", "hinduism", "vedic", "bhagavad", "buddhist", "buddhism", "taoism", "shinto", "atheist", "agnostic", "secular", "religious belief"], ux[uP.SEXUAL_ORIENTATION] = ["heterosexual", "homosexual", "bisexual", "pansexual", "gay", "lesbian", "lgbt", "lgbtq", "queer", "asexual", "sexual orientation", "gender identity", "trans", "transgender", "nonbinary", "non-binary"], ux[uP.POLITICAL_AFFILIATION] = ["democrat", "democratic", "republican", "libertarian", "conservative", "liberal", "progressive", "nationalist", "communist", "socialism", "socialist", "marxist", "left-wing", "right-wing", "maga", "antifa", "alt-right", "green party", "political party", "political ideology"], ux[uP.UNION_MEMBERSHIP] = ["labor union", "trade union", "union member", "collective bargaining", "strike", "unionized", "organized labor", "workers' union", "teamsters", "AFL-CIO", "IBEW", "union dues", "union card"], ux[uP.CRIMINAL_RECORD] = ["arrest", "arrested", "convicted", "conviction", "felony", "felon", "misdemeanor", "parole", "probation", "criminal record", "jail", "prison", "inmate", "suspect", "indictment", "charged with", "mugshot"], ux), rq = Object.values(uP).reduce(function(t10, e10) {
      return t10[e10] = "<#" + e10 + "#>", t10;
    }, {}), rB = { prefix: "(?<!<#)", suffix: "(?!(?:[^<]*>|[^>]*<))" }, rK = rQ(["(?:\\+?\\d{1,3}[\\s-]?|\\(\\+?\\d{1,3}\\)[\\s-]?)?(?:\\d{2,4}[\\s-]?|\\(\\d{2,4}\\)[\\s-]?)?(?:\\d[\\s-]?){5,}"], rB, "g"), rW = rQ(["([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\\.[a-zA-Z0-9._-]+)"], rB, "gi"), rY = rQ(["(?:(?:4[0-9]{3}|5[1-5][0-9]{2}|6011|65[0-9]{2}|3[47][0-9]{2}|3(?:0[0-5]|[68][0-9])|2131|1800|35\\d{2})[-\\s]?(?:[0-9]{4}[-\\s]?){2}[0-9]{3,4}|62[0-9]{3}[-\\s]?(?:[0-9]{4}[-\\s]?){2,3}[0-9]{3,4})$(?![\\d])"], rB, "g"), rJ = rQ(["\\d{3}-\\d{2}-\\d{4}|\\d{9}", "\\d{17}(\\d|X|x)$", "[A-CEGHJ-PR-TW-Z]{2}\\d{6}[A-D]?", "(?:[A-Z]\\d{10}|\\d{10})", "[A-Z0-9]{12}"], rB, "g"), rX = rQ(["[EDS]\\d{8}", "[A-HJ-NP-Z][A-HJ-NP-Z0-9]{8}", "[A-Z]{2}\\d{6}"], rB, "g"), rz = rQ(["\\d{17}[\\dXx]", "[A-Z0-9]{16}", "[A-Z0-9]{10,12}", "[A-Z0-9]{12}"], rB, "g");
    function rQ(t10, e10, r10) {
      return void 0 === e10 && (e10 = { prefix: "", suffix: "" }), void 0 === r10 && (r10 = ""), t10.map(function(t11) {
        try {
          var n10, o10, i10, a10 = new RegExp(t11, r10), c10 = a10.source;
          if (c10.startsWith("^") && c10.endsWith("$")) return a10;
          return n10 = a10, o10 = e10.prefix, i10 = e10.suffix, void 0 === o10 && (o10 = ""), void 0 === i10 && (i10 = ""), RegExp("" + o10 + n10.source + i10, n10.flags);
        } catch (t12) {
          return /[]/;
        }
      });
    }
    function rZ(t10, e10) {
      return (rZ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var r$ = (function(t10) {
      function e10(e11) {
        (n10 = t10.call(this, e11.context, e11.reportService) || this).ttp = "", n10.loaded = false;
        var r11, n10, o10 = e11.id, i10 = e11.type, a10 = e11.isOnsitePage, c10 = e11.reporterInfo, u10 = e11.ttqOptions, s10 = e11.plugins, l10 = e11.rules, f10 = e11.pixel_rules, h2 = e11.options;
        return n10.id = o10, n10.pixelCode = o10, n10.type = i10, n10.isOnsitePage = a10, n10.options = (void 0 === h2 ? {} : h2) || {}, n10.plugins = (void 0 === s10 ? {} : s10) || {}, n10.rules = (void 0 === l10 ? [] : l10) || [], n10.pixel_rules = (void 0 === f10 ? [] : f10) || [], n10.reporterInfo = Object.assign(c10 || {}, ((r11 = {})[i10] = o10, r11)), n10.ttp = u10.ttp || "", n10.currency_list = u10.currency_list || null, n10.ttqPartner = u10.partner || "", n10.selfHostConfig = u10.self_host_config || {}, n10.ttqOptions = u10, n10.pixelPromise = n10.getInstance(), n10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, rZ(e10, t10);
      var r10 = e10.prototype;
      return r10.identify = function(t11, e11) {
        var r11 = tN(t11, e11);
        this.context.setUserInfo(r11, Object.assign({ reporterId: this.id }, (null == e11 ? void 0 : e11.trigger_source) && { trigger_source: e11.trigger_source }));
      }, r10.getReporterId = function() {
        return this.id || "";
      }, r10.getReporterUniqueLoadId = function() {
        return this.reporterInfo.loadId + "-" + this.getReporterId();
      }, r10.getReporterPartner = function() {
        var t11;
        return (null == (t11 = this.reporterInfo) ? void 0 : t11.partner) || "";
      }, r10.setPixelInfo = function(t11, e11, r11) {
        var n10, o10 = this.type;
        this.reporterInfo = Object.assign(this.reporterInfo, Object.assign({}, t11), ((n10 = {})[o10] = this.getReporterId(), n10)), e11 && (this.rules = e11), r11 && (this.plugins = r11);
      }, r10.getInstance = function() {
        return Promise.resolve(this);
      }, r10.getReporterInfo = function() {
        return this.reporterInfo.pixelCode ? t10.prototype.getReporterInfo.call(this) : { shop_id: this.reporterInfo.shopId, eventSourceId: this.reporterInfo.eventSourceId };
      }, r10.getUserInfo = function(t11) {
        var e11 = this.context.getUserInfo(), r11 = tE(e11, Object.assign({}, this.advancedMatchingAvailableProperties));
        switch (t11) {
          case ua.Manual:
            return tE(this.isPartnerReporter() ? r11 : e11, { external_id: true, email: true, phone_number: true, ttoclid: true });
          case ua.ManualV2:
            return tE(this.isPartnerReporter() ? r11 : e11, { first_name: true, last_name: true, city: true, state: true, country: true, zip_code: true, partner_id: true, ttoclid: true });
          case ua.EBManual:
            return tE(e11, { eb_email: this.advancedMatchingAvailableProperties.auto_email, eb_phone_number: this.advancedMatchingAvailableProperties.auto_phone_number, acp: this.advancedMatchingAvailableProperties.auto_email || this.advancedMatchingAvailableProperties.auto_phone_number });
          case ua.Auto:
            var n10 = tE(r11, { external_id: true, auto_email: true, auto_phone_number: true, ttoclid: true });
            return Object.assign(n10, tE(e11, { auto_zip_code: this.advancedMatchingAvailableProperties.auto_address })), Object.assign(n10, (n10.auto_email || n10.auto_phone_number) && e11.auto_trigger_type ? { auto_trigger_type: e11.auto_trigger_type } : {});
          default:
            return r11;
        }
      }, r10.getReporterMatchedUserFormatInfo = function() {
        var t11 = this.context.getUserFormatInfo(), e11 = tg(t11, this.isPartnerReporter() ? this.advancedMatchingAvailableProperties : { external_id: true, email: true, phone_number: true }), r11 = tE(t11, { auto_email: true, auto_phone_number: true });
        return Object.keys(r11).length > 0 && (e11.identity_params || (e11.identity_params = {}), Object.assign(e11.identity_params, r11)), e11;
      }, r10.getReporterMatchedUserFormatInfoV2 = function() {
        return tm(this.context.getUserFormatInfoV2(), this.isPartnerReporter() ? this.advancedMatchingAvailableProperties : { external_id: true, email: true, phone_number: true, first_name: true, last_name: true, city: true, state: true, country: true, zip_code: true, partner_id: true });
      }, r10.isOnsite = function() {
        var t11;
        return !!(null == (t11 = this.reporterInfo) ? void 0 : t11.is_onsite);
      }, r10.isPartnerReporter = function() {
        var t11 = this.getReporterPartner();
        return !!(t11 && "None" !== t11);
      }, r10.getSignalDiagnosticLabels = function() {
        var t11 = this.context.getSignalDiagnosticLabels();
        if (!t11) return Object.assign({}, W);
        var e11 = this.advancedMatchingAvailableProperties, r11 = e11.email, n10 = e11.phone_number, o10 = e11.auto_email, i10 = e11.auto_phone_number, a10 = tE(t11, { raw_email: r11 = !this.isPartnerReporter() || r11, raw_phone: n10 = !this.isPartnerReporter() || n10, hashed_email: r11, hashed_phone: n10, raw_auto_email: o10, raw_auto_phone: i10, raw_eb_email: true, raw_eb_phone: true, hashed_eb_email: true, hashed_eb_phone: true }), c10 = {};
        return (o10 || i10) && Object.keys(t11).forEach(function(e12) {
          e12.startsWith("aam_") && (c10[e12] = t11[e12]);
        }), Object.assign({}, W, a10, c10);
      }, r10.setCookieBasedSession = function(t11) {
        return t11 && (this.session = t11), this.session;
      }, r10.convertCookieBasedSession = function(t11, e11, r11) {
        return rn(this.reporterInfo, this.ttqOptions) && t11 !== uS.AUTO_CONFIG && e11 && r11 ? ru(e11, r11) : {};
      }, r10.assemblyData = function(e11, r11, n10, o10, i10) {
        void 0 === n10 && (n10 = {}), void 0 === o10 && (o10 = {}), void 0 === i10 && (i10 = uS.TRACK);
        var a10, c10, u10, s10, l10 = t10.prototype.assemblyData.call(this, e11, r11, n10, o10, i10);
        l10.is_onsite = this.isOnsitePage.value;
        var f10 = L(e11) || this.ttqPartner;
        f10 && (l10.partner = f10), l10.signal_diagnostic_labels = this.getSignalDiagnosticLabels();
        var h2 = O().getPlugin("SensitiveRedactor");
        if (h2) {
          h2.registerEncryptRedactor({ keywords: [], regexArray: rW }, ts);
          var p2 = h2.processSync(l10.signal_diagnostic_labels, "encrypt");
          p2.success ? l10.signal_diagnostic_labels = p2.redactedOutput : j(ue.CUSTOM_ERROR, p2.error, { custom_name: "sensitive_redactor_error", extJSON: { message: "signal_diagnostic_labels" } });
        }
        var d2 = S();
        d2 && (l10.context.userAgent = d2);
        var v2 = (function() {
          try {
            var t11 = document.readyState;
            if ("loading" == t11) return ub.LOADING;
            if ("interactive" == t11) return ub.INTERACTIVE;
            if ("complete" == t11) return ub.COMPLETE;
            return ub.UNKNOWN;
          } catch (t12) {
            return ub.UNKNOWN;
          }
        })();
        if (v2 && (l10.context.page.load_progress = v2), !I() && Object.keys(this.context.userInfoFieldAllowlist).length) {
          var _2 = Object.entries(this.context.userInfoFieldAllowlist).filter(function(t11) {
            var r12 = t11[1];
            return -1 === r12.indexOf("all") && -1 == r12.indexOf(e11);
          }).map(function(t11) {
            return t11[0];
          });
          l10.context.user = ty(l10.context.user, _2);
        }
        if (null == (u10 = l10.context.user.acp) ? void 0 : u10.length) {
          var m2 = !!l10.context.user.eb_email, y2 = !!l10.context.user.eb_phone_number, E2 = l10.context.user.acp.filter(function(t11) {
            var e12 = t11.type;
            return e12 === K.Email ? m2 : e12 === K.Phone && y2;
          });
          E2.length > 0 ? l10.context.user.acp = E2 : delete l10.context.user.acp;
        }
        a10 = l10.properties, void 0 === (c10 = l10._inspection) && (c10 = {}), rM.forEach(function(t11) {
          a10.hasOwnProperty(t11) && (c10[t11] = a10[t11], delete a10[t11]);
        }), l10._inspection = c10;
        var b2 = null == (s10 = null == o10 ? void 0 : o10.cookieValues) ? void 0 : s10[rt];
        b2 && (l10._inspection.cio = b2), i10 !== uS.PAGE && (l10._inspection.ppf = C()), l10._inspection.vids = this.context.getVids();
        var w2 = k();
        if (w2 && rn(this.reporterInfo, this.ttqOptions) && (function() {
          try {
            var t11 = O(), e12 = null == t11 || null == (r12 = t11._container) ? void 0 : r12.get(g.TTQ_REPORTERS);
            if (!e12) return false;
            for (var r12, n11, o11 = (function(t12, e13) {
              var r13 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
              if (r13) return (r13 = r13.call(t12)).next.bind(r13);
              if (Array.isArray(t12) || (r13 = (function(t13, e14) {
                if (t13) {
                  if ("string" == typeof t13) return rw(t13, void 0);
                  var r14 = Object.prototype.toString.call(t13).slice(8, -1);
                  if ("Object" === r14 && t13.constructor && (r14 = t13.constructor.name), "Map" === r14 || "Set" === r14) return Array.from(t13);
                  if ("Arguments" === r14 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r14)) return rw(t13, e14);
                }
              })(t12))) {
                r13 && (t12 = r13);
                var n12 = 0;
                return function() {
                  return n12 >= t12.length ? { done: true } : { done: false, value: t12[n12++] };
                };
              }
              throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            })(e12); !(n11 = o11()).done; ) {
              var i11 = n11.value;
              if (i11.plugins && true === i11.plugins.AutoConfigV2) return true;
            }
            return false;
          } catch (t12) {
            return j(ue.CUSTOM_ERROR, t12, { custom_name: "jelly-core_config", custom_enum: "hasPixelEnableAutoConfigV2" }), false;
          }
        })() && (l10._inspection.inter_id = w2), th(r11) && this.plugins.AutoConfigV2) {
          var T2 = this.context.getTransactionId();
          T2 && (l10._inspection.dynamic_parameter_config = { value: T2 });
        }
        return l10.context.ad.sdk_env = tF(), l10.context.ad.jsb_status = (function() {
          try {
            var t11, e12;
            return [ur.INVOKE_METHOD_ENABLED, ur.INVOKE_METHOD_NOT_ENABLED][[!!(null != (t11 = window) && null != (e12 = t11.ToutiaoJSBridge) && e12.invokeMethod), true].findIndex(function(t12) {
              return t12;
            })];
          } catch (t12) {
            return ur.NOT_SURE;
          }
        })(), i10 !== uS.INTERACTION && i10 !== uS.PERFORMANCE && i10 !== uS.PERFORMANCE_INTERACTION || false !== this.context.getEnableAdTracking() || this.isOnsitePage.value || (l10.context.user = {}, l10.context.ad = this.context.getOffsiteAdInfo(), l10.context.ad = ty(l10.context.ad, rO)), l10.properties.reporterId && delete l10.properties.reporterId, l10;
      }, r10.page = function(t11) {
        void 0 === t11 && (t11 = {});
        var e11 = eY().url;
        e11 !== this.currentHref && (this.currentHref = e11, this.track(rI, t11, {}));
      }, r10.track = function(e11, r11, n10, o10, i10) {
        var a10 = this;
        void 0 === r11 && (r11 = {}), void 0 === n10 && (n10 = {}), void 0 === o10 && (o10 = uS.TRACK), void 0 === i10 && (i10 = uN.defaultReport);
        var c10 = function() {
          try {
            if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
              var c11 = { taskName: window.ttq._pf_tn || "track_after_reporter_init", functionName: window.ttq._pf_tn && "track_after_reporter_init", start: performance.now() };
              window.ttq._pf_tn || (window.ttq._pf_tn = "track_after_reporter_init");
            }
          } catch (t11) {
          }
          var u10 = a10.getReporterId();
          if (rb.includes(e11)) return t10.prototype.track.call(a10, e11, r11, n10, o10, i10);
          var s10 = Object.assign({}, n10);
          a10.selfHostConfig[u10] && !n10.eventID && (s10 = Object.assign({}, s10, { eventID: tr(te("default_eventId"), u10) }));
          try {
            window.ttq && window.ttq._ppf && (c11.end = performance.now(), window.ttq._ppf.push(c11), "track_after_reporter_init" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t11) {
          }
          return t10.prototype.track.call(a10, e11, r11, s10, o10, i10);
        };
        return this.loaded ? c10() : this.getInstance().then(c10);
      }, r10.getEventType = function(t11) {
        return rN[t11] || t11;
      }, r10.trackSync = function(e11, r11, n10, o10, i10, a10, c10) {
        if (void 0 === n10 && (n10 = {}), void 0 === o10 && (o10 = {}), void 0 === i10 && (i10 = uS.TRACK), void 0 === a10 && (a10 = uN.defaultReport), "track" === i10 && M(ue.PIXEL_SEND, { pixelCode: e11, extJSON: { event: r11 } }), i10 !== uS.TRACK) return void t10.prototype.trackSync.call(this, e11, r11, n10, o10, i10, a10, c10);
        n10 && "string" == typeof n10.currency && (n10.currency = n10.currency.toUpperCase());
        var u10, s10 = this.context.getTestID();
        if (s10) {
          var l10 = this.assemblyData(e11, r11, n10, o10);
          return l10.tt_test_id = s10, l10.context.ad = {}, null == (u10 = this === null || void 0 === this ? void 0 : this.reportService) || u10.report(c10 || e1, l10, uN.htmlHttpReport, uL.P0), l10;
        }
        if (n10 && "object" == typeof n10) {
          var f10, h2 = n10, p2 = h2.value, d2 = h2.currency;
          void 0 === p2 || !isNaN(p2) && p2 >= 0 || M(ue.CUSTOM_ERROR, { pixelCode: e11, custom_name: "invalid_value", extJSON: { event: r11, value: p2, currency: d2 } }), void 0 === d2 || (void 0 === (f10 = this.currency_list) && (f10 = null), (f10 || rA).includes(d2)) || M(ue.CUSTOM_ERROR, { pixelCode: e11, custom_name: "invalid_currency", extJSON: { event: r11, value: p2, currency: d2 } });
        }
        return t10.prototype.trackSync.call(this, e11, r11, n10, o10, i10, a10, c10);
      }, r10.trackPostTask = function(t11) {
        var e11 = t11.reporterId, r11 = t11.eventType, n10 = t11.properties, o10 = t11.eventConfig;
        rb.includes(r11) || this.selfHostConfig[e11] && !this.hasReportEventHistory(r11, uN.htmlHttpReport) && (this.pushReport(r11, this.getReportEventHistoryKey(uN.htmlHttpReport)), this.trackSync(e11, r11, n10, o10, uS.SELFHOST, uN.htmlHttpReport));
      }, r10.getReportEventHistoryKey = function(t11) {
        return t11 === uN.htmlHttpReport ? this.selfHostConfig[this.getReporterId()] : "tiktok";
      }, r10.assemblySelfHostData = function(t11, e11, r11, n10, o10) {
        void 0 === r11 && (r11 = {}), void 0 === n10 && (n10 = {});
        var i10 = this.assemblyData(t11, e11, r11, n10, o10), a10 = this.ttp;
        return a10 && (i10.context.user.ttp = a10), i10;
      }, e10;
    })(rD);
    function r0(t10, e10) {
      return (r0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var r1 = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, r2 = (function(t10) {
      function e10(e11, r11, n10, o10, i10, a10, c10, u10, s10, l10, f10) {
        return t10.call(this, { id: e11, type: r11, isOnsitePage: n10, context: o10, reporterInfo: i10, ttqOptions: a10, reportService: c10, plugins: u10, rules: s10, pixel_rules: l10, options: f10 }) || this;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, r0(e10, t10);
      var r10 = e10.prototype;
      return r10.getInstance = function() {
        var t11, e11 = this;
        if (this.pixelPromise) return this.pixelPromise;
        var r11 = (t11 = this.id, t9()[t11] || {});
        return T() || r11 && r11.info ? (this.loaded = true, this.pixelPromise = Promise.resolve(this)) : (this.pixelPromise = new Promise(function(t12, r12) {
          var n10, o10, i10 = eJ();
          rE((n10 = e11.id, o10 = (null == i10 ? void 0 : i10.hostname) || "", (tW() ? "/static/config.js" : "https://analytics.tiktok.com/i18n/pixel/config.js") + "?sdkid=" + n10 + "&hostname=" + o10)).then(function() {
            e11.loaded = true, t12(e11);
          }).catch(function(t13) {
            e11.pixelPromise = null, r12(t13);
          });
        }), this.pixelPromise);
      }, r10.setCookieBasedSession = function(e11) {
        if (!rn(this.reporterInfo, this.ttqOptions)) return t10.prototype.setCookieBasedSession.call(this, e11);
        var r11 = rG(this.pixelCode, e11, this.ttqOptions);
        return t10.prototype.setCookieBasedSession.call(this, r11);
      }, r10.track = function(e11, r11, n10, o10, i10) {
        var a10;
        if (void 0 === r11 && (r11 = {}), void 0 === n10 && (n10 = {}), void 0 === o10 && (o10 = uS.TRACK), void 0 === i10 && (i10 = uN.defaultReport), o10 === uS.TRACK && this.reportTrackWithPii(e11, r11, n10), a10 = r11, ["[object Object]", "[object Array]"].includes(Object.prototype.toString.call(a10)) || (r11 = { description: JSON.stringify(r11) }), n10 && n10.pixel_code && this.getReporterId() !== n10.pixel_code) return Promise.resolve(null);
        if (rn(this.reporterInfo, this.ttqOptions)) {
          var c10 = document.cookie, u10 = ri(c10);
          !u10[""] && document.referrer && ez(document.referrer) && M(ue.CUSTOM_INFO, { custom_name: "ttclid_loss_scenario", custom_enum: "broken_chain_diagnostic" }, false, true);
          try {
            var s10, l10 = eF(c10, rt, unescape);
            void 0 !== l10 && (n10.cookieValues = ((s10 = {})[rt] = l10, s10));
          } catch (t11) {
          }
          Object.assign(n10, { pixelSession: this.setCookieBasedSession(u10[this.getReporterId()]), pageSession: this.context.setPageCookieBasedSession(u10[""]) });
        }
        return t10.prototype.track.call(this, e11, r11, n10, o10, i10);
      }, r10.reportTrackWithPii = function(t11, e11, r11) {
        try {
          if (rb.includes(t11)) return;
          var n10 = $(e11, J), o10 = $(r11, J), i10 = n10.length + o10.length;
          if (!i10) return;
          M(ue.CUSTOM_INFO, { pixelCode: this.getReporterId(), custom_name: "track_pii_in_event_params", custom_enum: String(i10), extJSON: { message: JSON.stringify(Object.assign({ event: t11, properties_pii_fields: n10, event_config_pii_fields: o10 }, e11.trigger_source && { trigger_source: e11.trigger_source })) } }, false, true);
        } catch (t12) {
        }
      }, e10;
    })(r$);
    function r3(t10, e10) {
      return (r3 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var r6 = (function(t10) {
      function e10() {
        return t10.apply(this, arguments) || this;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, r3(e10, t10);
      var r10 = e10.prototype;
      return r10.getInstance = function() {
        return this.pixelPromise = Promise.resolve(this), this.pixelPromise;
      }, r10.track = function(t11, e11, r11) {
        return void 0 === e11 && (e11 = {}), void 0 === r11 && (r11 = {}), et(this.getReporterId(), "track", [t11, e11, r11]), Promise.resolve(null);
      }, e10;
    })(r2 = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), r1(0, eI(tj.ID)), r1(1, eI(tj.Type)), r1(2, eI(tj.IsOnsitePage)), r1(3, eI(g.CONTEXT)), r1(4, eI(tj.Info)), r1(5, eI(g.TTQ_GLOBAL_OPTIONS)), r1(6, eI(g.REPORT_SERVICE)), r1(7, eI(tj.Plugins)), r1(7, eT()), r1(8, eI(tj.Rules)), r1(8, eT()), r1(9, eI(tj.PixelRules)), r1(9, eT()), r1(10, eI(tj.Options)), r1(10, eT())], r2));
    function r5() {
      r5 = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function r8(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function r4(t10) {
      return function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            r8(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            r8(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      };
    }
    function r9(t10, e10) {
      return (r9 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var r7 = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, nt = (function(t10) {
      function e10(e11, r11, n11, o10, i10, a10, c10, u10, s10, l10, f10, h2, p2, d2, v2, _2, m2, g2, y2, E2, b2, w2, O2, I2, T2, S2, R2, N2, L2) {
        (A2 = t10.call(this, e11, i10, l10, f10) || this).context = e11, A2.env = s10, A2.reporters = r11, A2.globalTtqOption = h2, A2.cookieService = a10, A2.reportService = i10, A2.consentService = c10, A2.adService = n11, A2.appService = o10, A2.clickInteractionIdService = u10, A2.historyObserver = I2, A2.interactionObserver = T2, A2.autoAdvancedMatchingPlugin = d2, A2.callbackPlugin = v2, A2.identifyPlugin = _2, A2.monitorPlugin = p2, A2.shopifyPlugin = m2, A2.blueprintRuntimePlugin = L2, A2.autoConfigPlugin = g2, A2.diagnosticsConsolePlugin = y2, A2.eventBuilderPlugin = E2, A2.pagedataPlugin = O2, A2.enrichIpv6Plugin = b2, A2.lpvPlugin = w2, A2.runtimeMeasurementPlugin = S2, A2.textTreeWalkerPlugin = R2, A2.cdpVisiterPlugin = N2, A2.eventEmitter = l10, A2.sensitiveRedactor = f10, A2.historyObserver && A2.useObserver(A2.historyObserver), A2.interactionObserver && A2.useObserver(A2.interactionObserver), A2.autoAdvancedMatchingPlugin && A2.usePlugin(A2.autoAdvancedMatchingPlugin), A2.callbackPlugin && A2.usePlugin(A2.callbackPlugin), A2.identifyPlugin && A2.usePlugin(A2.identifyPlugin), A2.monitorPlugin && A2.usePlugin(A2.monitorPlugin), A2.shopifyPlugin && A2.usePlugin(A2.shopifyPlugin), A2.blueprintRuntimePlugin && A2.usePlugin(A2.blueprintRuntimePlugin), A2.autoConfigPlugin && A2.usePlugin(A2.autoConfigPlugin), A2.diagnosticsConsolePlugin && A2.usePlugin(A2.diagnosticsConsolePlugin), A2.eventBuilderPlugin && A2.usePlugin(A2.eventBuilderPlugin), A2.enrichIpv6Plugin && A2.usePlugin(A2.enrichIpv6Plugin), A2.lpvPlugin && A2.usePlugin(A2.lpvPlugin), A2.runtimeMeasurementPlugin && A2.usePlugin(A2.runtimeMeasurementPlugin), A2.textTreeWalkerPlugin && A2.usePlugin(A2.textTreeWalkerPlugin), A2.cdpVisiterPlugin && A2.usePlugin(A2.cdpVisiterPlugin), A2.sensitiveRedactor && A2.usePlugin(A2.sensitiveRedactor), A2.monitorPlugin && (D.info.forEach(function(t11) {
          var e12;
          null == (e12 = A2.monitorPlugin) || e12.info(t11.event, t11.detail, t11.withoutJSB, t11.forceReport);
        }), D.error.forEach(function(t11) {
          var e12;
          null == (e12 = A2.monitorPlugin) || e12.error(t11.event, t11.err, t11.detail, t11.withoutJSB);
        }), D.info = [], D.error = []), A2.dispatch(uE.INIT_START), A2.pagedataPlugin && A2.usePlugin(A2.pagedataPlugin), A2.onPageLoaded(), A2.initLCPListener(), A2.onPageLeave();
        var A2, x2 = eY(), P2 = x2.url, C2 = x2.referrer;
        return A2.init(P2, C2), A2.setPageInfo(P2, C2), A2.dispatch(uE.INIT_END), A2;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, r9(e10, t10);
      var r10, n10 = e10.prototype;
      return n10.initAdInfo = function(t11, e11) {
        this.dispatch(uE.BEFORE_AD_INFO_INIT_START);
        var r11 = eQ(i);
        if (r11) return void this.initAdCache(r11);
        if (t3()) {
          var n11 = rh(t11, e11);
          n11 && (n11.creative_id && n11.log_extra || n11.callback) && (this.dispatch(uE.AD_INFO_INIT_START), e$(i, n11), this.setAdInfo(n11), this.initOffsiteAdInfo(n11));
          return;
        }
        this.initBaseAdInfo(t11, e11);
      }, n10.initAdCache = function(t11) {
        this.dispatch(uE.AD_INFO_INIT_START), t11.ad_info_from = "cache", t11.ad_info_status = "fulfilled(cache)", this.setAdInfo(t11), this.initOffsiteAdInfo(t11);
      }, n10.initBaseAdInfo = function(t11, e11) {
        var r11 = this;
        this.adService.webBridgeService.jsbridge && this.dispatch(uE.AD_INFO_INIT_START), this.reportService.pushPreposition(r4(r5().mark(function n11() {
          var o10;
          return r5().wrap(function(n12) {
            for (; ; ) switch (n12.prev = n12.next) {
              case 0:
                return n12.prev = 0, n12.next = 3, r11.adService.getAdInfo(t11, e11);
              case 3:
                o10 = n12.sent, r11.context.setAdInfo(o10), r11.initOffsiteAdInfo(o10), n12.next = 11;
                break;
              case 8:
                n12.prev = 8, n12.t0 = n12.catch(0), j(ue.INIT_ERROR, n12.t0, { extJSON: { position: "initAdInfo" } });
              case 11:
              case "end":
                return n12.stop();
            }
          }, n11, null, [[0, 8]]);
        }))());
      }, n10.initOffsiteAdInfo = function(t11) {
        var e11 = rd(t11, function(t12) {
          j(ue.INIT_ERROR, t12, { extJSON: { position: "handleAdInfoOfficial" } });
        });
        this.context.setOffsiteAdInfo(e11);
        var r11 = rp(t11, this.env);
        this.context.setEnableAdTracking(r11), this.dispatch(uE.AD_INFO_INIT_END, { extJSON: { enabledAdTracking: r11 } });
      }, n10.initAppInfo = function(t11, e11) {
        var r11 = this, n11 = eQ(a);
        if (n11) return void this.context.setAppInfo(n11);
        this.reportService.pushPreposition(r4(r5().mark(function n12() {
          var o10;
          return r5().wrap(function(n13) {
            for (; ; ) switch (n13.prev = n13.next) {
              case 0:
                return n13.next = 2, r11.initBaseAppInfo(t11, e11);
              case 2:
                return o10 = n13.sent, n13.abrupt("return", o10);
              case 4:
              case "end":
                return n13.stop();
            }
          }, n12);
        }))());
      }, r10 = r4(r5().mark(function t11(e11, r11) {
        var n11;
        return r5().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.next = 2, this.appService.getAppInfo(e11, r11);
            case 2:
              return n11 = t12.sent, this.context.setAppInfo(n11), t12.abrupt("return", n11);
            case 5:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), n10.initBaseAppInfo = function(t11, e11) {
        return r10.apply(this, arguments);
      }, n10.initTestId = function(t11, e11) {
        if (!this.context.getTestID()) {
          var r11 = rv(t11, eL("tt_test_id"), e11);
          this.context.setTestID(r11);
        }
      }, n10.initUserInfo = function() {
        this.setCookieInfo();
        var t11 = this.context;
        if (rj()) {
          var e11 = eQ(v);
          e11 && t11.setUserInfoWithoutIdentifyPlugin({ auto_zip_code: e11 });
        }
      }, n10.initLocalServiceInfo = function() {
        var t11, e11, r11 = eQ(d);
        if (r11) return void this.context.setUserInfoWithoutIdentifyPlugin(((t11 = {})[d] = r11, t11));
        var n11 = eY(), o10 = n11.url, i10 = n11.referrer, a10 = eK(eX(this.globalTtqOption), o10, i10);
        a10 && (e$(d, a10), this.context.setUserInfoWithoutIdentifyPlugin(((e11 = {})[d] = a10, e11)));
      }, n10.setPageIndex = function(t11) {
        t11 && ex(t11);
      }, n10.instance = function(t11) {
        this.beforeAPIExecution();
        var e11 = this.getReporter(t11);
        return e11 || new r6(t11, uv.PIXEL_CODE, { value: false }, this.context, { pixelCode: t11 }, {}, {});
      }, n10.instances = function() {
        return this.beforeAPIExecution(), this.reporters;
      }, n10.page = function(e11) {
        this.beforeAPIExecution();
        var r11 = eY(), n11 = r11.url, o10 = r11.referrer;
        t10.prototype.page.call(this, Object.assign({ url: (null == e11 ? void 0 : e11.page) || n11, referrer: (null == e11 ? void 0 : e11.referrer) || o10 }, e11));
      }, n10.track = function(e11, r11, n11) {
        void 0 === r11 && (r11 = {}), void 0 === n11 && (n11 = {});
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var o10 = { taskName: window.ttq._pf_tn, functionName: "web_track_handler", start: performance.now() };
        } catch (t11) {
        }
        this.beforeAPIExecution();
        var i10 = n11.pixel_code;
        if (void 0 === i10 && t10.prototype.track.call(this, e11, r11, n11), void 0 !== i10) {
          var a10 = this.instance(i10);
          a10 instanceof r6 || a10.track(e11, r11, n11);
        }
        try {
          window.ttq && window.ttq._ppf && (o10.end = performance.now(), window.ttq._ppf.push(o10));
        } catch (t11) {
        }
      }, n10.identify = function(e11, r11) {
        this.beforeAPIExecution(), t10.prototype.identify.call(this, e11, r11);
      }, n10.setAdInfo = function(t11) {
        this.context.setAdInfo(t11);
      }, n10.enableFirstPartyCookie = function(t11) {
        this.cookieService.enableFirstPartyCookie(t11), t11 && this.setCookieInfo();
      }, n10.enableCookie = function() {
        this.cookieService.enableFirstPartyCookie(true), this.setCookieInfo(), this.cookieService.enableCookie();
      }, n10.disableCookie = function() {
        this.cookieService.disableCookie(), this.context.setUserInfoWithoutIdentifyPlugin({ anonymous_id: void 0 }), this.disablePangleCookie();
      }, n10.holdConsent = function() {
        this.consentService.setConsentMode(uf.HOLD);
      }, n10.revokeConsent = function() {
        this.consentService.setConsentMode(uf.REVOKE), this.autoConfigPlugin && this.autoConfigPlugin.reportRevokeConsent();
      }, n10.grantConsent = function() {
        this.consentService.setConsentMode(uf.GRANT);
      }, n10.disablePangleCookie = function() {
      }, n10.setAnonymousId = function(t11) {
        this.cookieService.setAnonymousId(t11), this.initUserInfo();
      }, n10.resetCookieExpires = function() {
        this.cookieService.resetExpires();
      }, n10.setCookieInfo = function() {
        if (this.cookieService.canUseCookie()) {
          var t11 = this.cookieService.getAnonymousId();
          t11 && this.context.setUserInfoWithoutIdentifyPlugin({ anonymous_id: t11 });
        }
      }, n10.initLCPListener = function() {
        var t11, e11 = this;
        (void 0 === t11 && (t11 = 5e3), new Promise(function(e12) {
          var r11, n11, o10 = false, i10 = "timeout", a10 = function() {
            if (!o10) {
              o10 = true;
              try {
                null == n11 || n11.disconnect();
              } catch (t12) {
                j(ue.CUSTOM_ERROR, t12, { extJSON: { position: "waitForLCPOrTimeoutDetailed" } });
              }
              clearTimeout(c10), e12({ reason: i10, lcpTime: r11 });
            }
          }, c10 = setTimeout(a10, t11);
          if ("undefined" == typeof PerformanceObserver) {
            i10 = "unsupported", a10();
            return;
          }
          try {
            n11 = new PerformanceObserver(function(t12) {
              var e13 = t12.getEntries();
              e13.length > 0 && (r11 = e13[e13.length - 1].startTime, i10 = "lcp", a10());
            }), n11.observe({ type: "largest-contentful-paint", buffered: true });
          } catch (t12) {
            j(ue.CUSTOM_ERROR, t12, { extJSON: { position: "waitForLCPOrTimeoutDetailedCatch" } }), i10 = "unsupported", a10();
          }
        })).then(function(t12) {
          "lcp" === t12.reason && void 0 !== t12.lcpTime && (er(ug.LCP), e11.dispatch(uE.PAGE_LCP, { startTime: t12.lcpTime, value: t12.lcpTime, reason: t12.reason }));
        }).catch(function(t12) {
          j(ue.CUSTOM_ERROR, t12, { extJSON: { position: "initLCPListener" } });
        });
      }, n10.onPageLoaded = function() {
        var t11 = this;
        window.addEventListener("load", function() {
          t11.dispatch(uE.PAGE_DID_LOAD);
        }, { once: true });
      }, n10.onPageLeave = function() {
        var t11 = this, e11 = td(function() {
          var e12 = Q();
          t11.dispatch(uE.PAGE_WILL_LEAVE, e12), t11.consentService.updateCache();
        });
        document.addEventListener("visibilitychange", function() {
          "hidden" === document.visibilityState && e11();
        }), "onpagehide" in window && window.addEventListener("pagehide", function() {
          e11();
        }), window.addEventListener("beforeunload", function() {
          return e11;
        }, { once: true });
      }, n10.beforeAPIExecution = function() {
        try {
          var t11, e11;
          t11 = this.context, eY().url === t11.getPageInfo().url || this.setPageInfo(eY().url), e11 = this.context, eL(u) === e11.getUserInfo().anonymous_id || rF(this.context);
        } catch (t12) {
          j(ue.API_ERROR, t12, { extJSON: { position: "beforeAPIExecution" } });
        }
      }, n10.loadPixel = function(t11, e11) {
        if (t11) {
          if (this.reporters.find(function(e12) {
            return e12.getReporterId() === t11;
          })) return void F(uO.DUPLICATE_PIXEL_CODE);
          O().load(t11, e11 || {});
        }
      }, e10;
    })(rm), ne = nt = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), r7(0, eI(g.CONTEXT)), r7(1, eI(g.TTQ_REPORTERS)), r7(2, eI(g.AD_SERVICE)), r7(3, eI(g.APP_SERVICE)), r7(4, eI(g.REPORT_SERVICE)), r7(5, eI(g.COOKIE_SERVICE)), r7(6, eI(g.CONSENT_SERVICE)), r7(7, eI(g.INTER_ID_SERVICE)), r7(8, eI(g.ENV)), r7(9, eI(g.EVENT_EMITTER)), r7(10, eI(g.SENSITIVE_REDACTOR)), r7(11, eI(g.TTQ_GLOBAL_OPTIONS)), r7(12, eI(g.MONITOR_PLUGIN)), r7(12, eT()), r7(13, eI(g.AUTO_ADVANCED_MATCHING_PLUGIN)), r7(13, eT()), r7(14, eI(g.CALLBACK_PLUGIN)), r7(14, eT()), r7(15, eI(g.IDENTIFY_PLUGIN)), r7(15, eT()), r7(16, eI(g.SHOPIFY_PLUGIN)), r7(16, eT()), r7(17, eI(g.AUTO_CONFIG_PLUGIN)), r7(17, eT()), r7(18, eI(g.DIAGNOSTICS_CONSOLE_PLUGIN)), r7(18, eT()), r7(19, eI(g.EVENT_BUILDER_PLUGIN)), r7(19, eT()), r7(20, eI(g.ENRICH_IPV6_PLUGIN)), r7(20, eT()), r7(21, eI(g.LPV_PLUGIN)), r7(21, eT()), r7(22, eI(g.PAGEDATA_PLUGIN)), r7(22, eT()), r7(23, eI(g.HISTORY_OBSERVER)), r7(23, eT()), r7(24, eI(g.INTERACTION_OBSERVER)), r7(24, eT()), r7(25, eI(g.RUNTIME_MEASUREMENT_PLUGIN)), r7(25, eT()), r7(26, eI(g.TEXT_TREE_WALKER_PLUGIN)), r7(26, eT()), r7(27, eI(g.CDP_VISITER_PLUGIN)), r7(27, eT()), r7(28, eI(g.BLUEPRINT_RUNTIME_PLUGIN)), r7(28, eT())], nt);
    function nr() {
      return (nr = Object.assign ? Object.assign.bind() : function(t10) {
        for (var e10 = 1; e10 < arguments.length; e10++) {
          var r10 = arguments[e10];
          for (var n10 in r10) Object.prototype.hasOwnProperty.call(r10, n10) && (t10[n10] = r10[n10]);
        }
        return t10;
      }).apply(this, arguments);
    }
    var nn = (function() {
      function t10(t11, e11) {
        this.userFormatInfo = {}, this.userFormatInfoV2 = {}, this.enableAdTracking = true, this.offsiteAdInfo = {}, this.tt_test_id = "", this.transactionId = "", this.signalDiagnosticLabels = nr({}, W), this.pageCookieBasedSession = ro(), this.userInfoFieldAllowlist = {}, this.init(t11), this.eventEmitter = e11;
      }
      var e10 = t10.prototype;
      return e10.init = function(t11) {
        this.userInfo = {}, this.adInfo = {}, this.appInfo = {}, this.pageInfo = { url: "", referrer: "" }, this.pageSign = { sessionId: "", pageId: "" }, this.libraryInfo = t11;
      }, e10.getAllData = function() {
        return { userInfo: this.userInfo, adInfo: this.adInfo, appInfo: this.appInfo, libraryInfo: this.libraryInfo, pageInfo: this.pageInfo, pageSign: this.pageSign, signalType: this.signalType, userFormatInfo: this.userFormatInfo, userFormatInfoV2: this.userFormatInfoV2, enableAdTracking: this.enableAdTracking, offsiteAdInfo: this.offsiteAdInfo, tt_test_id: this.tt_test_id, transactionId: this.transactionId };
      }, e10.getLibraryInfo = function() {
        return this.libraryInfo;
      }, e10.setSignalType = function(t11) {
        this.signalType = t11;
      }, e10.getSignalType = function() {
        return this.signalType;
      }, e10.setTestID = function(t11) {
        this.tt_test_id = t11;
      }, e10.getTestID = function() {
        return this.tt_test_id;
      }, e10.setTransactionId = function(t11) {
        this.transactionId = t11;
      }, e10.getTransactionId = function() {
        return this.transactionId;
      }, e10.setEnableAdTracking = function(t11) {
        this.enableAdTracking = t11;
      }, e10.getEnableAdTracking = function() {
        return this.enableAdTracking;
      }, e10.setOffsiteAdInfo = function(t11) {
        this.offsiteAdInfo = Object.assign({}, this.offsiteAdInfo, t11);
      }, e10.getOffsiteAdInfo = function() {
        return this.offsiteAdInfo;
      }, e10.getUserFormatInfo = function() {
        return this.userFormatInfo;
      }, e10.setUserFormatInfo = function(t11) {
        void 0 === t11 && (t11 = {}), Object.assign(this.userFormatInfo, t11);
      }, e10.getUserFormatInfoV2 = function() {
        return this.userFormatInfoV2;
      }, e10.setUserFormatInfoV2 = function(t11) {
        void 0 === t11 && (t11 = {}), Object.assign(this.userFormatInfoV2, t11);
      }, e10.setUserInfo = function(t11, e11) {
        void 0 === t11 && (t11 = {}), Object.assign(this.userInfo, t11);
      }, e10.setUserInfoWithoutIdentifyPlugin = function(t11) {
        t11 && Object.assign(this.userInfo, t11);
      }, e10.getUserInfo = function() {
        return this.userInfo;
      }, e10.getAdInfo = function() {
        return this.adInfo;
      }, e10.setAdInfo = function(t11) {
        t11 && (this.adInfo ? this.adInfo = Object.assign({}, this.adInfo, t11) : this.adInfo = t11);
      }, e10.getAppInfo = function() {
        return this.appInfo;
      }, e10.setAppInfo = function(t11) {
        t11 && (this.appInfo = Object.assign({}, this.appInfo, t11));
      }, e10.getPageInfo = function() {
        return this.pageInfo;
      }, e10.getPageSign = function() {
        return this.pageSign;
      }, e10.setPageInfo = function(t11, e11) {
        var r10 = nr({}, this.pageInfo), n10 = nr({}, this.pageSign);
        if (r10.url !== t11) {
          var o10 = r10.url;
          if (void 0 !== r10.url && (r10.referrer = r10.url), void 0 !== e11 && (r10.referrer = e11), void 0 !== n10.pageIndex) {
            var i10 = n10.pageIndex, a10 = i10.index, c10 = i10.sub, u10 = i10.main;
            n10.pageIndex = { index: ++a10, sub: ++c10, main: u10 };
          }
          return r10.url = t11, this.pageInfo = r10, this.pageSign = n10, { from: o10, pageIndex: n10.pageIndex };
        }
      }, e10.setPageInfoData = function(t11) {
        this.pageInfo = Object.assign({}, this.pageInfo, t11);
      }, e10.getSessionIdFromCache = function() {
        return null;
      }, e10.setSessionIdToCache = function(t11) {
      }, e10.setSignalDiagnosticLabels = function(t11) {
        Object.assign(this.signalDiagnosticLabels, t11);
      }, e10.getSignalDiagnosticLabels = function() {
        return this.signalDiagnosticLabels;
      }, e10.getPageId = function(t11) {
        return void 0 === t11 && (t11 = "" + Q()), t11 + "-" + tv(5);
      }, e10.getPageViewId = function() {
        var t11 = this.pageSign, e11 = t11.pageId, r10 = t11.pageIndex;
        return "" + e11 + (r10 ? "." + r10.main + "." + r10.sub : "");
      }, e10.getVariationId = function() {
        return "";
      }, e10.getVids = function() {
        return "";
      }, e10.isLegacyPixel = function(t11) {
        return false;
      }, e10.initPageSign = function() {
        var t11 = this.getSessionIdFromCache();
        null === t11 && (t11 = te("sessionId"), this.setSessionIdToCache(t11));
        var e11 = { sessionId: t11, pageId: te("pageId") };
        this.pageSign = e11;
      }, e10.getPageCookieBasedSession = function() {
        return this.pageCookieBasedSession;
      }, e10.setPageCookieBasedSession = function(t11, e11) {
        return void 0 === e11 && (e11 = uT.ORIGIN_TRIGGER), t11 && (this.pageCookieBasedSession = t11), this.eventEmitter && this.eventEmitter.emit(ug.COOKIE_TTCSID_CHANGE, this.pageCookieBasedSession), this.pageCookieBasedSession;
      }, t10;
    })();
    function no(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    function ni(t10, e10) {
      return (ni = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    nn = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], nn);
    var na = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, nc = { eb_email: "auto_email", eb_phone_number: "auto_phone_number" }, nu = (function(t10) {
      function e10(e11, r11, n10, o10, i10, a10) {
        var c10;
        return (c10 = t10.call(this, e11, o10) || this).setSignalType(a10 || ud.OFFSITE), c10.pageSign = { sessionId: "", pageId: "", variationId: "", vids: "", pageIndex: { main: -1, sub: -1, index: -1 } }, c10.legacy = n10.legacy || [], c10.variationId = n10.variation_id || "", c10.vids = n10.vids || "", c10.serverUniqueId = n10.server_unqiue_id || "", c10.ttqOptions = n10, c10.reportService = r11, c10.initPageSign(), tH(i10) && tK() && (c10.enableAdTracking = false), c10.data = (function(t11) {
          if (void 0 === t11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t11;
        })(c10), c10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, ni(e10, t10);
      var r10 = e10.prototype;
      return r10.getSessionIdFromCache = function() {
        var t11 = null;
        try {
          t11 = JSON.parse(sessionStorage.getItem(s) || "");
        } catch (t12) {
        }
        return t11;
      }, r10.setSessionIdToCache = function(t11) {
        e$(s, t11);
      }, r10.getVariationId = function() {
        return this.variationId;
      }, r10.getVids = function() {
        return this.vids;
      }, r10.isLegacyPixel = function(t11) {
        return N(t11, this.legacy);
      }, r10.assignPageInfo = function(t11) {
        Object.assign(this.pageInfo, t11);
      }, r10.mergeACPs = function(t11, e11) {
        void 0 === t11 && (t11 = []), void 0 === e11 && (e11 = []);
        var r11 = t11.slice();
        return e11.forEach(function(t12) {
          var e12 = r11.findIndex(function(e13) {
            return e13.source === t12.source;
          });
          e12 > -1 ? r11[e12] = t12 : r11.push(t12);
        }), r11;
      }, r10.getSessionIndex = function() {
        var t11 = { main: -1, sub: -1, index: -1 };
        try {
          var e11 = JSON.parse(sessionStorage.getItem(l) || "{}");
          if (e11) return Object.assign({}, t11, e11);
        } catch (t12) {
        }
        return t11;
      }, r10.setUserInfo = function(t11, e11) {
        var r11 = this;
        void 0 === t11 && (t11 = {});
        var n10 = null == e11 ? void 0 : e11.reporterId, o10 = null == e11 ? void 0 : e11.trigger_source;
        if (0 !== Object.keys(t11).length) {
          var i10 = {};
          Object.entries(t11).forEach(function(t12) {
            var e12, o11, a11, c11 = t12[0], u10 = t12[1];
            if (u10) {
              if (r11.userInfoFieldAllowlist[c11] || (r11.userInfoFieldAllowlist[c11] = []), n10 ? null == (e12 = r11.userInfoFieldAllowlist[c11]) || e12.push(n10) : null == (o11 = r11.userInfoFieldAllowlist[c11]) || o11.push("all"), c11 === z) return void r11.setUserInfoWithoutIdentifyPlugin(((a11 = {})[z] = String(u10), a11));
              i10[c11] = String(u10).trim();
            }
          });
          var a10 = O(), c10 = null == a10 ? void 0 : a10.getPlugin("Identify");
          c10 && this.reportService.pushPreposition(c10.handleUserProperties(i10, t11, o10).then(function(t12) {
            void 0 === t12 && (t12 = {});
            try {
              if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
                var o11 = { taskName: window.ttq._pf_tn || "identify_after_encryption", functionName: window.ttq._pf_tn && "identify_after_encryption", start: performance.now() };
                window.ttq._pf_tn || (window.ttq._pf_tn = "identify_after_encryption");
              }
            } catch (t13) {
            }
            var a11 = t12, u10 = a11.userProperties, s10 = a11.userDataFormat, l10 = a11.userDataFormatV2;
            if (u10) {
              var f10 = 1 === Object.keys(u10).filter(function(t13) {
                return "trigger_source" !== t13;
              }).length && Object.prototype.hasOwnProperty.call(u10, "auto_zip_code");
              t12.acp && t12.acp.length > 0 && (u10.acp = r11.mergeACPs(r11.userInfo.acp, t12.acp)), Object.assign(r11.userInfo, u10), u10.auto_zip_code && e$(v, u10.auto_zip_code);
              var h2 = r11.getUserFormatInfo() || {}, p2 = r11.getUserFormatInfoV2() || {}, d2 = r11.getSignalDiagnosticLabels() || {};
              if (r11.setUserFormatInfo(Object.assign({}, h2, s10)), r11.setUserFormatInfoV2(Object.assign({}, p2, l10)), r11.setSignalDiagnosticLabels(Object.assign({}, d2, t12.identifierLabel || {})), f10) return;
              var _2 = Object.keys(r11.userInfo), m2 = _2.some(function(t13) {
                return "auto_email" === t13 || "auto_phone_number" === t13;
              });
              if (0 === _2.length || 1 === Object.keys(i10).length && Object.keys(i10).includes("external_id")) return;
              var g2 = c10.reporters[0];
              if (n10) g2 = c10.reporters.find(function(t13) {
                return t13.getReporterId() === n10;
              });
              else if (m2 || _2.some(function(t13) {
                return nc[t13];
              })) {
                for (var y2, E2, b2 = (function(t13, e12) {
                  var r12 = "undefined" != typeof Symbol && t13[Symbol.iterator] || t13["@@iterator"];
                  if (r12) return (r12 = r12.call(t13)).next.bind(r12);
                  if (Array.isArray(t13) || (r12 = (function(t14, e13) {
                    if (t14) {
                      if ("string" == typeof t14) return no(t14, void 0);
                      var r13 = Object.prototype.toString.call(t14).slice(8, -1);
                      if ("Object" === r13 && t14.constructor && (r13 = t14.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t14);
                      if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return no(t14, e13);
                    }
                  })(t13))) {
                    r12 && (t13 = r12);
                    var n11 = 0;
                    return function() {
                      return n11 >= t13.length ? { done: true } : { done: false, value: t13[n11++] };
                    };
                  }
                  throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                })(_2); !(E2 = b2()).done && "break" !== (function() {
                  var t13 = E2.value, e12 = nc[t13] || t13, r12 = c10.reporters.find(function(t14) {
                    var r13, n11;
                    return null == (n11 = null == (r13 = null == t14 ? void 0 : t14.plugins) ? void 0 : r13.AutoAdvancedMatching) ? void 0 : n11[e12];
                  });
                  if (r12) return y2 = r12, "break";
                })(); ) ;
                y2 && (g2 = y2);
              } else g2 = c10.reporters.find(function(t13) {
                if (Object.keys(t13.getUserInfo(ua.Manual)).length) return true;
              });
              var w2 = g2 ? Object.keys(Object.assign({}, g2.getUserInfo(ua.Manual), g2.getUserInfo(ua.Auto), g2.getUserInfo(ua.EBManual))) : [];
              g2 && w2.length && g2.track("EnrichAM", e11 || {}, {}, uS.TRACK);
            }
            try {
              window.ttq && window.ttq._ppf && (o11.end = performance.now(), window.ttq._ppf.push(o11), "identify_after_encryption" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
            } catch (t13) {
            }
          }).catch(function(t12) {
            j(ue.API_ERROR, t12, { extJSON: { api: "identify" } });
          }));
        }
      }, r10.initPageSign = function() {
        var t11, e11, r11 = this.getSessionIdFromCache();
        null === r11 && (r11 = (t11 = this.serverUniqueId) ? "" + t11 + "::" + tv(20) : te("sessionId"), this.setSessionIdToCache(r11));
        var n10 = this.getPageId((e11 = r11) ? e11.split("::")[0] : ""), o10 = this.getVariationId(), i10 = this.getSessionIndex(), a10 = eV();
        i10.main++, this.pageSign = { sessionId: r11, pageId: n10, variationId: o10, pageIndex: i10, etldPlusOne: a10 };
      }, r10.setPageCookieBasedSession = function(e11, r11) {
        void 0 === r11 && (r11 = uT.ORIGIN_TRIGGER);
        var n10 = rG("", e11, this.ttqOptions, r11);
        return t10.prototype.setPageCookieBasedSession.call(this, n10);
      }, e10;
    })(nn);
    nu = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), na(0, eI(tj.WebLibraryInfo)), na(1, eI(g.REPORT_SERVICE)), na(2, eI(g.TTQ_GLOBAL_OPTIONS)), na(3, eI(g.EVENT_EMITTER)), na(4, eI(g.ENV)), na(4, eT()), na(5, eI(tj.SignalType)), na(5, eT())], nu);
    var ns = String.fromCharCode.bind(String), nl = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="), nf = function(t10) {
      for (var e10, r10, n10, o10, i10 = "", a10 = t10.length % 3, c10 = 0; c10 < t10.length; ) {
        if ((r10 = t10.charCodeAt(c10++)) > 255 || (n10 = t10.charCodeAt(c10++)) > 255 || (o10 = t10.charCodeAt(c10++)) > 255) throw TypeError("invalid character found");
        i10 += nl[(e10 = r10 << 16 | n10 << 8 | o10) >> 18 & 63] + nl[e10 >> 12 & 63] + nl[e10 >> 6 & 63] + nl[63 & e10];
      }
      return a10 ? i10.slice(0, a10 - 3) + "===".substring(a10) : i10;
    }, nh = function(t10) {
      if (t10.length < 2) {
        var e10 = t10.charCodeAt(0);
        return e10 < 128 ? t10 : e10 < 2048 ? ns(192 | e10 >>> 6) + ns(128 | 63 & e10) : ns(224 | e10 >>> 12 & 15) + ns(128 | e10 >>> 6 & 63) + ns(128 | 63 & e10);
      }
      var r10 = 65536 + (t10.charCodeAt(0) - 55296) * 1024 + (t10.charCodeAt(1) - 56320);
      return ns(240 | r10 >>> 18 & 7) + ns(128 | r10 >>> 12 & 63) + ns(128 | r10 >>> 6 & 63) + ns(128 | 63 & r10);
    }, np = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, nd = function(t10) {
      return nf(JSON.stringify(t10).replace(np, nh)).replace(/=/g, "").replace(/[+\/]/g, function(t11) {
        return "+" === t11 ? "-" : "_";
      });
    };
    function nv() {
      nv = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function n_(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    var nm = (function() {
      function t10(t11, e11, r11) {
        this.httpService = t11, this.bridgeService = e11, this.reportPreTasks = r11;
      }
      var e10, r10, n10 = t10.prototype;
      return n10.pushPreposition = function(t11) {
        this.reportPreTasks.push(t11);
      }, e10 = nv().mark(function t11(e11, r11, n11, o10) {
        return nv().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.abrupt("return", Promise.resolve());
            case 1:
            case "end":
              return t12.stop();
          }
        }, t11);
      }), r10 = function() {
        var t11 = this, r11 = arguments;
        return new Promise(function(n11, o10) {
          var i10 = e10.apply(t11, r11);
          function a10(t12) {
            n_(i10, n11, o10, a10, c10, "next", t12);
          }
          function c10(t12) {
            n_(i10, n11, o10, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, n10.report = function(t11, e11, n11, o10) {
        return r10.apply(this, arguments);
      }, t10;
    })();
    nm = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], nm);
    var ng = function(t10, e10) {
      var r10 = new URL(t10);
      return Object.keys(e10).forEach(function(t11) {
        var n10 = e10[t11].toJSON ? e10[t11].toJSON() : String(e10[t11]);
        r10.searchParams.set(t11, n10);
      }), r10.toString();
    }, ny = function(t10) {
      var e10 = Array(t10.length), r10 = 0;
      return new Promise(function(n10, o10) {
        for (var i10 = function(o11) {
          var i11 = t10[o11];
          i11 && "function" == typeof i11.then ? i11.then(function(i12) {
            e10[o11] = { status: "fulfilled", value: i12 }, ++r10 === t10.length && n10(e10);
          }).catch(function(i12) {
            e10[o11] = { status: "rejected", reason: i12 }, ++r10 === t10.length && n10(e10);
          }) : (e10[o11] = { status: "fulfilled", value: i11 }, ++r10 === t10.length && n10(e10));
        }, a10 = 0; a10 < t10.length; a10++) i10(a10);
      });
    };
    (cD = uC || (uC = {}))[cD.PENDING = 0] = "PENDING", cD[cD.FULFILLED = 1] = "FULFILLED";
    var nE = (function() {
      function t10() {
        this.promiseQueue = [], this.status = uC.FULFILLED;
      }
      var e10 = t10.prototype;
      return e10.push = function(t11) {
        this.status = uC.PENDING, this.promiseQueue.push(t11);
      }, e10.then = function(t11) {
        var e11, r10 = this;
        return this.status === uC.FULFILLED ? Promise.resolve(t11()) : (e11 = this.promiseQueue, "function" == typeof Promise.allSettled ? Promise.allSettled(e11) : ny(e11)).then(function() {
          return r10.status = uC.FULFILLED, t11();
        });
      }, t10;
    })();
    function nb() {
      nb = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nw(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function nO(t10) {
      return function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            nw(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            nw(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      };
    }
    function nI(t10, e10) {
      return (nI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var nT = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, nS = (function(t10) {
      function e10(e11, r11, n11, o11) {
        var i11;
        return (i11 = t10.call(this, e11, r11, new nE()) || this).supportSendAnalyticsEvent = true, i11.hasReportedEAConfig = false, i11.consentService = n11, i11.consentService.on(um.QUEUE, function(t11) {
          t11.forEach(function(t12) {
            var e12 = t12.url, r12 = t12.data, n12 = t12.type;
            i11.report(e12, r12, n12, uL.P0);
          });
        }), i11.env = o11, i11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, nI(e10, t10);
      var r10, n10, o10, i10 = e10.prototype;
      return r10 = nO(nb().mark(function t11(e11, r11, n11) {
        var o11, i11, a10, c10, u10, s10, l10;
        return nb().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (this.bridgeService.jsbridge) {
                t12.next = 2;
                break;
              }
              return t12.abrupt("return");
            case 2:
              return s10 = !!(u10 = r11).context && (null == (i11 = null == (o11 = u10.context) ? void 0 : o11.ad) ? void 0 : i11.ad_info_status) === "timeout", l10 = {}, t12.prev = 5, t12.next = 8, this.bridgeService.send(u10, s10);
            case 8:
              if (!(!(l10 = t12.sent) || 1 !== l10.code)) {
                t12.next = 11;
                break;
              }
              throw Error("[fetch bridge] sendLog error: code " + (l10 && l10.code) + ", data: " + (l10 && JSON.stringify(l10)));
            case 11:
              return tl(u10.event) && M(ue.JSB_SEND, { pixelCode: null == (a10 = u10.context.pixel) ? void 0 : a10.code, app_name: tX() ? "ultralite" : "", extJSON: { event: u10.event, event_id: u10.event_id, need_inject_ad_info: s10 } }), t12.abrupt("return", l10);
            case 15:
              t12.prev = 15, t12.t0 = t12.catch(5), tl(u10.event) && j(ue.JSB_ERROR, t12.t0, { pixelCode: null == (c10 = u10.context.pixel) ? void 0 : c10.code, custom_name: "sendReportData", custom_enum: l10 && l10.code ? "" + l10.code : "non", app_name: t0() || "", extJSON: { position: "sendReportData" } }), tX() && tB() && this.sendHttpReport(e11, u10, n11);
            case 19:
            case "end":
              return t12.stop();
          }
        }, t11, this, [[5, 15]]);
      })), i10.send = function(t11, e11, n11) {
        return r10.apply(this, arguments);
      }, n10 = nO(nb().mark(function t11(e11, r11, n11, o11, i11) {
        var a10;
        return nb().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (void 0 === o11 && (o11 = true), !(tl(r11.event) && t6("75804114"))) {
                t12.next = 6;
                break;
              }
              this.httpService.sendByImage(e11, { analytics_message: n11 }, true), t12.next = 10;
              break;
            case 6:
              return t12.next = 8, this.httpService.send(e11, r11, i11);
            case 8:
              t12.sent || this.httpService.sendByImage(e11, { analytics_message: n11 });
            case 10:
              o11 && M(ue.HTTP_SEND, { pixelCode: null == (a10 = r11.context.pixel) ? void 0 : a10.code, extJSON: { event: r11.event, event_id: r11.event_id } });
            case 11:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), i10.sendHttpReport = function(t11, e11, r11, o11, i11) {
        return n10.apply(this, arguments);
      }, i10.beforeReport = function(t11, e11, r11) {
        void 0 === r11 && (r11 = uN.defaultReport);
        var n11, o11 = this.consentService.getConsentMode();
        return o11 === uf.REVOKE ? (null == (n11 = null == e11 ? void 0 : e11.auto_collected_properties) ? void 0 : n11.page_trigger) === "RevokeConsent" : o11 !== uf.HOLD || (this.consentService.cacheReportTask(t11, e11, r11), false);
      }, o10 = nO(nb().mark(function t11(e11, r11, n11, o11) {
        var i11, a10, c10, u10;
        return nb().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (void 0 === n11 && (n11 = uN.defaultReport), void 0 === o11 && (o11 = uL.P0), o11 === uL.P0) {
                t12.next = 8;
                break;
              }
              return t12.next = 5, tw(0);
            case 5:
              return t12.next = 7, this.report(e11, r11, n11, uL.P0);
            case 7:
            case 16:
              return t12.abrupt("return", t12.sent);
            case 8:
              if (this.beforeReport(e11, r11, n11)) {
                t12.next = 11;
                break;
              }
              return t12.abrupt("return");
            case 11:
              if (this.bridgeService.jsbridge && this.notifyIABKeyEvent(r11), i11 = nd(r11), !(n11 === uN.defaultReport && this.bridgeService.jsbridge)) {
                t12.next = 17;
                break;
              }
              return t12.next = 16, this.send(e11, r11, i11);
            case 17:
              if (!(n11 === uN.httpReport && this.bridgeService.jsbridge && tH(this.env) && !tJ() && this.supportSendAnalyticsEvent)) {
                t12.next = 36;
                break;
              }
              return a10 = e11, t12.prev = 19, a10 = new URL(e11).pathname, t12.next = 23, this.bridgeService.sendAnalyticsEvent({ path: a10, method: "POST", data: r11 });
            case 23:
              if (u10 = Error("sendAnalyticsEvent not support: code " + (c10 = t12.sent) + ", path: " + a10 + ", data: " + JSON.stringify(r11)), null != c10 && -2 !== c10) {
                t12.next = 28;
                break;
              }
              throw this.supportSendAnalyticsEvent = false, u10;
            case 28:
              if (1 !== c10) {
                t12.next = 30;
                break;
              }
              return t12.abrupt("return");
            case 30:
              throw u10;
            case 33:
              t12.prev = 33, t12.t0 = t12.catch(19), j(ue.CUSTOM_ERROR, t12.t0, { custom_name: "sendAnalyticsEvent", custom_enum: String(c10) }, true);
            case 36:
              this.sendHttpReport(e11, r11, i11, !!(tl(r11.event) && tp(r11)), r11.action ? 3 : void 0);
            case 37:
            case "end":
              return t12.stop();
          }
        }, t11, this, [[19, 33]]);
      })), i10.report = function(t11, e11, r11, n11) {
        return o10.apply(this, arguments);
      }, i10.notifyIABKeyEvent = function(t11) {
        var e11, r11, n11, o11 = (function() {
          try {
            var t12 = (function() {
              try {
                var t13, e13 = b(), r12 = null == e13 || null == (t13 = e13.__globalprops) ? void 0 : t13.getGlobalProps();
                if (!r12) return {};
                return JSON.parse(r12) || {};
              } catch (t14) {
                return {};
              }
            })(), e12 = null == t12 ? void 0 : t12.ea_config;
            if (!e12) return {};
            return "string" == typeof e12 ? JSON.parse(e12) : e12;
          } catch (t13) {
            return {};
          }
        })();
        if (!o11.ea_event && !(null == (e11 = o11.high_intent_event) ? void 0 : e11.length)) return;
        this.reportEAConfigOnce(o11);
        var i11 = tf(t11) ? t11.custom_enum : t11.event;
        if ("string" == typeof i11 && i11) {
          var a10 = rN[i11] || i11, c10 = rR[a10];
          if (null == c10 || !c10.skipIAB) {
            var u10 = +(null != (r11 = o11.high_intent_event) && !!r11.includes(i11)), s10 = rL[a10] || a10, l10 = +((null == (n11 = o11.ea_event) ? void 0 : n11.toLowerCase()) === s10.toLowerCase());
            (u10 || l10) && this.bridgeService.sendIABKeyEvent({ isEAEvent: l10, isHighIntentEvent: u10, eventType: l10 ? a10 : i11 }).catch(function() {
            });
          }
        }
      }, i10.reportEAConfigOnce = function(t11) {
        this.hasReportedEAConfig || (this.hasReportedEAConfig = true, M(ue.CUSTOM_INFO, { custom_name: "ea_config", custom_enum: "init", extJSON: { message: JSON.stringify(t11) } }));
      }, i10.reportFL = function(t11) {
        this.bridgeService.jsbridge && this.bridgeService.updateWebFlData(t11);
      }, e10;
    })(nm);
    function nR() {
      nR = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nN(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    nS = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), nT(0, eI(g.HTTP_SERVICE)), nT(1, eI(g.BRIDGE_SERVICE)), nT(2, eI(g.CONSENT_SERVICE)), nT(3, eI(g.ENV)), nT(3, eT())], nS);
    var nL = (function() {
      function t10(t11) {
        this.webBridgeService = t11;
      }
      var e10, r10, n10 = t10.prototype;
      return e10 = nR().mark(function t11(e11, r11) {
        var n11, o10, a10, c10;
        return nR().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (n11 = this.getAdInfoFromURL(e11, r11), !this.webBridgeService.jsbridge) {
                t12.next = 7;
                break;
              }
              return t12.next = 4, this.webBridgeService.getAdInfo();
            case 4:
              t12.t0 = t12.sent, t12.next = 8;
              break;
            case 7:
              t12.t0 = {};
            case 8:
              return o10 = t12.t0, (a10 = Object.assign({}, n11, o10)).callback && (a10.callback = (c10 = n11.callback) && rl(c10).clickId === rl(a10.callback).clickId ? c10 : rf(a10.callback)), a10 && (a10.creative_id && a10.log_extra || a10.callback) && e$(i, a10), t12.abrupt("return", a10);
            case 13:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), r10 = function() {
        var t11 = this, r11 = arguments;
        return new Promise(function(n11, o10) {
          var i10 = e10.apply(t11, r11);
          function a10(t12) {
            nN(i10, n11, o10, a10, c10, "next", t12);
          }
          function c10(t12) {
            nN(i10, n11, o10, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, n10.getAdInfo = function(t11, e11) {
        return r10.apply(this, arguments);
      }, n10.getAdInfoFromURL = function(t11, e11) {
        return rh(t11, e11);
      }, t10;
    })();
    function nA() {
      nA = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nx(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    nL = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), (cM = eI(g.BRIDGE_SERVICE), function(t10, e10) {
      cM(t10, e10, 0);
    })], nL);
    var nP = (function() {
      function t10(t11) {
        this.webBridgeService = t11;
      }
      var e10, r10, n10 = t10.prototype;
      return e10 = nA().mark(function t11(e11, r11) {
        var n11, o10, i10, c10;
        return nA().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if ((n11 = this.getAppInfoFromURL(e11, r11)).platform = tV(), !tB()) {
                t12.next = 10;
                break;
              }
              return t12.next = 5, tq();
            case 5:
              i10 = (o10 = t12.sent).model, c10 = o10.platformVersion, n11.device_model = i10, n11.android_version = c10;
            case 10:
              return "{}" !== JSON.stringify(n11) && e$(a, n11), t12.abrupt("return", n11);
            case 12:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), r10 = function() {
        var t11 = this, r11 = arguments;
        return new Promise(function(n11, o10) {
          var i10 = e10.apply(t11, r11);
          function a10(t12) {
            nx(i10, n11, o10, a10, c10, "next", t12);
          }
          function c10(t12) {
            nx(i10, n11, o10, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, n10.getAppInfo = function(t11, e11) {
        return r10.apply(this, arguments);
      }, n10.getAppInfoFromURL = function(t11, e11) {
        try {
          var r11 = eK(re, t11, e11), n11 = r11 && JSON.parse(r11), o10 = n11.device_id, i10 = n11.uid;
          return { device_id: o10, user_id: i10 };
        } catch (t12) {
          return {};
        }
      }, t10;
    })();
    nP = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), (cj = eI(g.BRIDGE_SERVICE), function(t10, e10) {
      cj(t10, e10, 0);
    })], nP);
    var nC = "ad_analytics_msg";
    function nk() {
      nk = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nD(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function nM(t10) {
      return function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            nD(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            nD(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      };
    }
    var nj = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, nF = (function() {
      function t10(t11, e11) {
        this.env = t11, tG(this.env) && (this.jsbridge = e11), this.bridgeTimeout = 400;
      }
      var e10, r10, n10, o10, i10, a10, c10, u10, s10 = t10.prototype;
      return e10 = nM(nk().mark(function t11() {
        var e11 = this;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (this.jsbridge) {
                t12.next = 3;
                break;
              }
              return j(ue.JSB_ERROR, Error("tt bridge error when getting ad info"), { extJSON: { position: "getAdInfo" } }), t12.abrupt("return", Promise.resolve({}));
            case 3:
              return t12.abrupt("return", new Promise((function() {
                var t13 = nM(nk().mark(function t14(r11) {
                  var n11;
                  return nk().wrap(function(t15) {
                    for (; ; ) switch (t15.prev = t15.next) {
                      case 0:
                        return t15.prev = 0, t15.next = 3, e11.callAdInfo();
                      case 3:
                        (n11 = t15.sent).ad_info_from = "jsb", n11.ad_info_status = n11.ad_info_status || "fulfilled", r11(n11), t15.next = 13;
                        break;
                      case 9:
                        t15.prev = 9, t15.t0 = t15.catch(0), r11({}), j(ue.JSB_ERROR, t15.t0, { extJSON: { position: "getAdInfo" } });
                      case 13:
                      case "end":
                        return t15.stop();
                    }
                  }, t14, null, [[0, 9]]);
                }));
                return function(e12) {
                  return t13.apply(this, arguments);
                };
              })()));
            case 4:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), s10.getAdInfo = function() {
        return e10.apply(this, arguments);
      }, r10 = nM(nk().mark(function t11() {
        var e11, r11;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.prev = 0, t12.next = 3, this.call("adInfo", {}, tY() ? 3500 : 5e3);
            case 3:
              if ((e11 = t12.sent).data) {
                t12.next = 6;
                break;
              }
              return t12.abrupt("return", Promise.reject("adInfo no data"));
            case 6:
              return r11 = { creative_id: e11.data.cid, log_extra: e11.data.log_extra }, t12.abrupt("return", r11);
            case 10:
              if (t12.prev = 10, t12.t0 = t12.catch(0), "JSBRIDGE TIMEOUT" !== t12.t0) {
                t12.next = 17;
                break;
              }
              return M(ue.CUSTOM_INFO, { custom_name: "ad_info_init_timeout" }), t12.abrupt("return", { ad_info_status: "timeout" });
            case 17:
              return j(ue.JSB_ERROR, t12.t0, { extJSON: { position: "getAdInfo" } }), t12.abrupt("return", {});
            case 19:
            case "end":
              return t12.stop();
          }
        }, t11, this, [[0, 10]]);
      })), s10.callAdInfo = function() {
        return r10.apply(this, arguments);
      }, n10 = nM(nk().mark(function t11() {
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.abrupt("return", Promise.resolve({}));
            case 1:
            case "end":
              return t12.stop();
          }
        }, t11);
      })), s10.getAppInfo = function() {
        return n10.apply(this, arguments);
      }, o10 = nM(nk().mark(function t11(e11, r11) {
        var n11, o11, i11, a11, c11, u11, s11, l10, f10, h2, p2, d2;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (this.jsbridge) {
                t12.next = 2;
                break;
              }
              return t12.abrupt("return", Promise.resolve());
            case 2:
              return i11 = (null == (o11 = null == (n11 = null == e11 ? void 0 : e11.context) ? void 0 : n11.ad) ? void 0 : o11.creative_id) || "0", a11 = nd(e11), c11 = tf(e11) ? "insight_log_monitor" : "insight_log", u11 = { analytics_message: a11, trackLogData: JSON.stringify(e11), category: "ad_analytics_msg", tag: nC, label: c11 }, tJ() && (u11.is_ad_event = 1), f10 = { eventName: nC, labelName: c11, value: i11, extValue: "0", extJson: u11 }, "insight_log_monitor" === c11 && t8(/* @__PURE__ */ new Set([c7.MUSICAL_LY, c7.TRILL, c7.ULTRALITE])) ? (l10 = "x.reportAppLog", h2 = { eventName: "insight_log_monitor", params: u11 }, s11 = this.call("x.reportAppLog", h2, this.bridgeTimeout)) : t3() || tf(e11) ? (l10 = "sendLog", s11 = this.call("sendLog", f10, this.bridgeTimeout)) : tH(this.env) ? tK() && r11 ? (p2 = { eventName: c11, params: u11 }, l10 = "sendLogWithAdInfo", s11 = this.call("sendLogWithAdInfo", p2, this.bridgeTimeout)) : (l10 = "sendLog", s11 = this.call("sendLog", f10, this.bridgeTimeout)) : (d2 = { event_name: c11, version: 2, properties: u11 }, l10 = "track_event", s11 = this.call("track_event", d2, 400)), setTimeout(function() {
                M(ue.CUSTOM_INFO, { custom_name: "send_report_data", extJSON: { api_name: l10 } });
              }), t12.abrupt("return", s11);
            case 11:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), s10.send = function(t11, e11) {
        return o10.apply(this, arguments);
      }, i10 = nM(nk().mark(function t11(e11, r11, n11, o11) {
        var i11 = this;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return void 0 === r11 && (r11 = {}), void 0 === n11 && (n11 = 400), void 0 === o11 && (o11 = true), t12.abrupt("return", new Promise(function(t13, a11) {
                var c11;
                if (!i11.jsbridge) {
                  a11("JSBRIDGE ERROR"), o11 && j(ue.JSB_ERROR, Error("JSBRIDGE ERROR"), { extJSON: { position: "getCallPromise" } });
                  return;
                }
                n11 > 0 && (c11 = window.setTimeout(function() {
                  a11("JSBRIDGE TIMEOUT"), o11 && j(ue.JSB_ERROR, Error("JSBRIDGE TIMEOUT"), { extJSON: { position: "getCallPromise", method: e11 } });
                }, n11)), i11.jsbridge && i11.jsbridge.call && i11.jsbridge.call(e11, r11, function(e12) {
                  t13((function(t14, e13) {
                    void 0 === e13 && (e13 = true);
                    var r12 = {};
                    try {
                      if ("string" == typeof t14) r12.data = JSON.parse(t14);
                      else if (t14.code && t14.data && t14.ret ? 0 : 1) if (void 0 !== t14.code) {
                        var n12 = Object.assign({}, t14), o12 = n12.code;
                        r12.code = o12, delete n12.code, n12.data ? r12.data = n12.data : r12.data = n12;
                      } else r12.data = t14;
                      else (r12 = t14).__data && (r12.data = r12.__data);
                    } catch (t15) {
                      e13 && j(ue.JSB_ERROR, t15, { extJSON: { position: "getCallPromise bridge.call" } });
                    }
                    return r12;
                  })(e12, o11)), window.clearTimeout(c11);
                });
              }));
            case 4:
            case "end":
              return t12.stop();
          }
        }, t11);
      })), s10.call = function(t11, e11, r11, n11) {
        return i10.apply(this, arguments);
      }, a10 = nM(nk().mark(function t11(e11) {
        var r11, n11, o11, i11, a11;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return r11 = e11.method, n11 = e11.path, o11 = e11.params, i11 = e11.data, t12.next = 3, this.call("sendAnalyticsEvent", { method: r11, path: n11, params: o11, data: i11, header: { "Content-Type": "application/json" } }, 0, false);
            case 3:
              return a11 = t12.sent, t12.abrupt("return", null == a11 ? void 0 : a11.code);
            case 5:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), s10.sendAnalyticsEvent = function(t11) {
        return a10.apply(this, arguments);
      }, c10 = nM(nk().mark(function t11(e11) {
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (!(tH(this.env) && tK())) {
                t12.next = 2;
                break;
              }
              return t12.abrupt("return", this.call("updateFLLocalConv", e11, this.bridgeTimeout));
            case 2:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), s10.updateWebFlData = function(t11) {
        return c10.apply(this, arguments);
      }, u10 = nM(nk().mark(function t11(e11) {
        var r11, n11;
        return nk().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.prev = 0, t12.next = 3, this.call("sendIABKeyEvent", e11, this.bridgeTimeout, false);
            case 3:
              if (1 === (n11 = null == (r11 = t12.sent) ? void 0 : r11.code)) {
                t12.next = 7;
                break;
              }
              throw Error("sendIABKeyEvent error: code " + n11);
            case 7:
              return t12.abrupt("return", n11);
            case 10:
              return t12.prev = 10, t12.t0 = t12.catch(0), j(ue.CUSTOM_ERROR, t12.t0, { custom_name: "sendIABKeyEvent", custom_enum: "jsb_call", extJSON: { position: "sendIABKeyEvent" } }), t12.abrupt("return", void 0);
            case 14:
            case "end":
              return t12.stop();
          }
        }, t11, this, [[0, 10]]);
      })), s10.sendIABKeyEvent = function(t11) {
        return u10.apply(this, arguments);
      }, t10;
    })();
    function nU() {
      nU = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nG(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    nF = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), nj(0, eI(g.ENV)), nj(0, eT()), nj(1, eI(g.JS_BRIDGE)), nj(1, eT())], nF);
    var nH = (function() {
      function t10() {
      }
      var e10, r10, n10 = t10.prototype;
      return e10 = nU().mark(function t11(e11, r11, n11) {
        var o10;
        return nU().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (void 0 === n11 && (n11 = 0), t12.prev = 1, !(!navigator || !navigator.sendBeacon)) {
                t12.next = 4;
                break;
              }
              return t12.abrupt("return", false);
            case 4:
              if (!(!(o10 = navigator.sendBeacon(e11, JSON.stringify(r11))) && "number" == typeof n11 && n11 > 0)) {
                t12.next = 10;
                break;
              }
              return n11--, t12.next = 9, tw(200);
            case 9:
              return t12.abrupt("return", this.send(e11, r11, n11));
            case 10:
              return t12.abrupt("return", o10);
            case 13:
              return t12.prev = 13, t12.t0 = t12.catch(1), t12.abrupt("return", false);
            case 16:
            case "end":
              return t12.stop();
          }
        }, t11, this, [[1, 13]]);
      }), r10 = function() {
        var t11 = this, r11 = arguments;
        return new Promise(function(n11, o10) {
          var i10 = e10.apply(t11, r11);
          function a10(t12) {
            nG(i10, n11, o10, a10, c10, "next", t12);
          }
          function c10(t12) {
            nG(i10, n11, o10, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, n10.send = function(t11, e11, n11) {
        return r10.apply(this, arguments);
      }, n10.sendByImage = function(t11, e11, r11, n11) {
        void 0 === r11 && (r11 = false);
        var o10 = new Image();
        n11 && (o10.onerror = function() {
          n11();
        }), r11 && o10.setAttribute("fetchpriority", "high"), o10.src = ng(t11, e11);
      }, t10;
    })();
    function nV() {
      nV = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function nq(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    nH = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], nH);
    var nB = (function() {
      function t10(t11) {
        this.cookieExpireOption = eH(t11);
      }
      var e10, r10, n10 = t10.prototype;
      return n10.genCookieID = function() {
        return t_();
      }, e10 = nV().mark(function t11() {
        return nV().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return eA(c, "1", this.cookieExpireOption), t12.abrupt("return", rE(tW() ? "/static/enable_cookie.js" : "https://analytics.tiktok.com/i18n/pixel/enable_cookie"));
            case 2:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), r10 = function() {
        var t11 = this, r11 = arguments;
        return new Promise(function(n11, o10) {
          var i10 = e10.apply(t11, r11);
          function a10(t12) {
            nq(i10, n11, o10, a10, c10, "next", t12);
          }
          function c10(t12) {
            nq(i10, n11, o10, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, n10.enableCookie = function() {
        return r10.apply(this, arguments);
      }, n10.enableFirstPartyCookie = function(t11) {
        if (t11) {
          eA(c, "1", this.cookieExpireOption);
          var e11 = this.getAnonymousId();
          this.setAnonymousId(e11 || this.genCookieID());
        }
      }, n10.disableCookie = function() {
        eA(c, "0", this.cookieExpireOption), eA(u, "", Object.assign(this.cookieExpireOption, { expires: -1 })), rE(tW() ? "/static/disable_cookie.js" : "https://analytics.tiktok.com/i18n/pixel/disable_cookie");
      }, n10.setAnonymousId = function(t11) {
        var e11 = this.getAnonymousId(), r11 = e11 || t11;
        if (r11) {
          var n11 = r11.split(".")[0], o10 = eD(r11) || (e11 ? void 0 : Q());
          eA(u, n11, this.cookieExpireOption, o10);
        }
      }, n10.getAnonymousId = function() {
        return eL(u) || "";
      }, n10.canUseCookie = function() {
        try {
          return "0" !== eL(c);
        } catch (t11) {
        }
        return false;
      }, n10.resetExpires = function() {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var t11 = { taskName: window.ttq._pf_tn, functionName: "resetExpires", start: performance.now() };
        } catch (t12) {
        }
        var e11 = eL(c);
        e11 && eA(c, e11, this.cookieExpireOption);
        var r11 = this.getAnonymousId();
        r11 && this.setAnonymousId(r11);
        try {
          window.ttq && window.ttq._ppf && (t11.end = performance.now(), window.ttq._ppf.push(t11));
        } catch (t12) {
        }
      }, t10;
    })();
    function nK(t10, e10) {
      return (nK = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    nB = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), (cF = eI(g.TTQ_GLOBAL_OPTIONS), function(t10, e10) {
      cF(t10, e10, 0);
    })], nB), (cU = uk || (uk = {}))[cU.P0 = 4] = "P0", cU[cU.P1 = 3] = "P1", cU[cU.P2 = 2] = "P2", cU[cU.P3 = 1] = "P3";
    var nW = "tt_hold_events", nY = (function(t10) {
      function e10() {
        var e11;
        return e11 = t10.apply(this, arguments) || this, e11.consentMode = uf.UNKNOWN, e11.queue = [], e11.debounceUpdateCache = tb(function() {
          e11.updateCache();
        }, 200, (function(t11) {
          if (void 0 === t11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t11;
        })(e11)), e11.handleHistoryQueue = td(function() {
          var t11 = eQ(nW);
          Array.isArray(t11) && (e11.queue = e11.queue.concat(t11), e11.changeQueueWithConsent());
        }), e11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, nK(e10, t10);
      var r10 = e10.prototype;
      return r10.on = function(e11, r11) {
        t10.prototype.on.call(this, e11, r11, {}), this.handleHistoryQueue();
      }, r10.setConsentMode = function(t11) {
        this.consentMode = t11, this.changeQueueWithConsent();
      }, r10.changeQueueWithConsent = function() {
        switch (this.consentMode) {
          case uf.REVOKE:
            this.cleanQueue();
            break;
          case uf.GRANT:
            this.releaseQueue(), this.cleanQueue();
          case uf.HOLD:
          case uf.UNKNOWN:
        }
      }, r10.getConsentMode = function() {
        return this.consentMode;
      }, r10.cacheReportTask = function(t11, e11, r11) {
        void 0 === r11 && (r11 = uN.defaultReport), this.queue.push({ url: t11, data: e11, type: r11 }), this.debounceUpdateCache();
      }, r10.cleanQueue = function() {
        this.queue = [], eZ(nW);
      }, r10.updateCache = function() {
        this.queue && this.queue.length > 0 && e$(nW, this.queue);
      }, r10.releaseQueue = function() {
        var t11 = this;
        this.queue.sort(function(e11, r11) {
          return t11.getEventPriority(r11.data) - t11.getEventPriority(e11.data);
        }), this.emit(um.QUEUE, this.queue);
      }, r10.getEventPriority = function(t11) {
        return t11.event && t11.event.length > 0 ? uk.P0 : t11.action && t11.action.length > 0 ? uk.P1 : "" === t11.event ? uk.P2 : uk.P3;
      }, e10;
    })(rx);
    function nJ() {
      return document.visibilityState;
    }
    nY = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], nY), (cG = uD || (uD = {})).CLICK = "click", cG.SCROLL = "scroll", cG.COOKIE_CHANGE = "cookie_change", cG.PAGE_START = "page_start", cG.URL_CHANGE = "url_change", cG.SELF = "self", cG.PIXEL_INIT = "pixel_init", cG.PAGE_SHOW = "page_show";
    var nX = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, nz = (function() {
      function t10(t11, e11) {
        this.clickContext = { type: "click", clickX: 0, clickY: 0, last_inter_relative_ts: 0, seq: 0 }, this.scrollContext = { type: "scroll", scrollY: 0, last_inter_relative_ts: 0, seq: 0 }, this.sessionLoadTS = 0, this.last_page_start_relative_ts = 0, this.last_pixel_init_relative_ts = 0, this.inter_id = "", this.INTER_ID_SEPARATOR = "::", this.documentVisibleStateCode = 0, this.hasInit = false, this.eventEmitter = t11, this.webContext = e11, (function() {
          try {
            var t12 = es(), e12 = O();
            return Object.values(t12).some(function(t13) {
              var r10, n10, o10;
              return (null == (r10 = t13.info) ? void 0 : r10.firstPartyCookieEnabled) && (null == (n10 = null == e12 ? void 0 : e12._csid_config) ? void 0 : n10.enable) && (null == (o10 = t13.info) ? void 0 : o10.csidEnabled) !== false;
            });
          } catch (t13) {
            return j(ue.CUSTOM_ERROR, t13, { custom_name: "WebInterIdService", custom_enum: "hasPixelEnabledSessionCookie" }), false;
          }
        })() && false === this.hasInit && (this.hasInit = true, this.init());
      }
      var e10 = t10.prototype;
      return e10.init = function() {
        this.subscribeEvents(), this.listenEvents();
      }, e10.subscribeEvents = function() {
        this.subscribePixelInitEvent(), this.subscribeSessionCookieChangeEvent(), this.subscribeURLChangeEvent(), this.subscribeClickEvent(), this.subscribeScrollEvent();
      }, e10.listenEvents = function() {
        this.listenPageShowEvent();
      }, e10.initInterIdFromSessionCookie = function(t11) {
        try {
          var e11 = t11.inter_id.split("::"), r10 = e11[0].split(".");
          r10[0], r10[1], r10[2];
          var n10 = e11[1], o10 = e11[2];
          this.updateSessionLoadTS(t11, false), this.updatePageStartTS(uD.PAGE_START, false), this.updatePixelInitTS(false), this.updateClickContext((function(t12) {
            try {
              var e12 = t12.split(".");
              if (4 !== e12.length) return;
              var r11 = e12[0], n11 = e12[1], o11 = e12[2], i10 = e12[3];
              return { type: "click", clickX: Number(o11), clickY: Number(i10), last_inter_relative_ts: Number(r11), seq: Number(n11) };
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "WebInterIdService", custom_enum: "getClickContextFromString" });
            }
          })(n10), false), this.updateScrollContext((function(t12) {
            try {
              var e12 = t12.split(".");
              if (3 !== e12.length) return;
              var r11 = e12[0], n11 = e12[1], o11 = e12[2];
              return { type: "scroll", scrollY: Number(o11), last_inter_relative_ts: Number(r11), seq: Number(n11) };
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "WebInterIdService", custom_enum: "getScrollContextFromString" });
            }
          })(o10), true);
        } catch (e12) {
          j(ue.CUSTOM_ERROR, e12, { custom_name: "WebInterIdService", custom_enum: "initInterIdFromSessionCookie", extJSON: { message: "" + t11.inter_id } });
        }
      }, e10.generateInterId = function(t11) {
        try {
          return this.inter_id = "" + this.assemblyPageContext() + this.INTER_ID_SEPARATOR + this.assemblyClickContext(this.clickContext) + this.INTER_ID_SEPARATOR + this.assemblyScrollContext(this.scrollContext), this.inter_id;
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: "WebInterIdService", custom_enum: "generateInterId" }), "";
        }
      }, e10.updateClickContext = function(t11, e11) {
        void 0 === e11 && (e11 = true), this.clickContext = t11, e11 && this.setInterIdInPageSessionCookie(this.getInterId());
      }, e10.updateScrollContext = function(t11, e11) {
        var r10 = this;
        void 0 === e11 && (e11 = true), this.scrollContext = t11, this.throttleScrollSetInCookieHandler || (this.throttleScrollSetInCookieHandler = tn(function() {
          r10.setInterIdInPageSessionCookie(r10.getInterId());
        }, 1e3, { trailing: true })), e11 && this.throttleScrollSetInCookieHandler();
      }, e10.updatePageStartTS = function(t11, e11) {
        void 0 === e11 && (e11 = true);
        var r10 = this.getSessionLoadTS();
        if (0 === r10 && t11 === uD.PAGE_START) {
          var n10 = parseInt(performance.now().toString(), 10);
          this.last_page_start_relative_ts = 0 - n10;
        } else if (0 !== r10 && t11 === uD.PAGE_START) {
          var o10 = parseInt(performance.now().toString(), 10);
          this.last_page_start_relative_ts = Q() - o10 - r10;
        } else this.last_page_start_relative_ts = Q() - r10;
        e11 && this.setInterIdInPageSessionCookie(this.getInterId());
      }, e10.updateSessionLoadTS = function(t11, e11) {
        void 0 === e11 && (e11 = true);
        var r10 = t11.sessionId.split("::")[0], n10 = this.getSessionLoadTS();
        n10 !== Number(r10) && (0 === n10 && this.updatePageStartTS(uD.PAGE_START, false), this.setSessionLoadTS(r10 ? Number(r10) : 0), e11 && this.setInterIdInPageSessionCookie(this.getInterId()));
      }, e10.updatePixelInitTS = function(t11) {
        void 0 === t11 && (t11 = true);
        var e11 = this.getSessionLoadTS();
        0 === e11 ? this.last_pixel_init_relative_ts = 0 : this.last_pixel_init_relative_ts = Q() - e11, t11 && this.setInterIdInPageSessionCookie(this.getInterId());
      }, e10.assemblyClickContext = function(t11) {
        return t11.last_inter_relative_ts + "." + t11.seq + "." + t11.clickX + "." + t11.clickY;
      }, e10.assemblyScrollContext = function(t11) {
        return t11.last_inter_relative_ts + "." + t11.seq + "." + t11.scrollY;
      }, e10.assemblyPageContext = function() {
        return "visible" === nJ() ? this.documentVisibleStateCode = 1 : "prerender" === nJ() ? this.documentVisibleStateCode = -1 : this.documentVisibleStateCode = 0, this.documentVisibleStateCode + "." + this.last_page_start_relative_ts + "." + this.last_pixel_init_relative_ts;
      }, e10.subscribeClickEvent = function() {
        var t11 = this;
        this.eventEmitter.on(u_.CLICK, function(e11) {
          var r10 = t11.getSessionLoadTS(), n10 = (function(t12, e12, r11) {
            var n11, o10;
            try {
              if (false === t12.isTrusted) return;
              return { type: "click", clickX: null != (n11 = parseInt(t12.pageX.toString(), 10)) ? n11 : 0, clickY: null != (o10 = parseInt(t12.pageY.toString(), 10)) ? o10 : 0, last_inter_relative_ts: Q() - r11, seq: e12.seq + 1 };
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "WebInterIdService", custom_enum: "getClickContextFromEvent" });
            }
          })(e11, t11.clickContext, r10);
          n10 && t11.updateClickContext(n10);
        }, {});
      }, e10.subscribeScrollEvent = function() {
        var t11 = this;
        ee(u_.SCROLL, function(e11) {
          var r10 = t11.getSessionLoadTS(), n10 = (function(t12, e12, r11) {
            var n11;
            try {
              if (false === t12.isTrusted) return;
              return { type: "scroll", scrollY: null != (n11 = parseInt(window.scrollY.toString(), 10)) ? n11 : 0, last_inter_relative_ts: Q() - r11, seq: e12.seq + 1 };
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "WebInterIdService", custom_enum: "updateScrollContext", extJSON: { message: "" + t13.type } });
            }
          })(e11, t11.scrollContext, r10);
          n10 && t11.updateScrollContext(n10);
        }, { throttle: true, interval: 200 }, { observerType: u_.SCROLL, pluginName: "WebInterIdService", target: window, environment: "window", listenEventTypes: [u_.SCROLL], mode: "append" });
      }, e10.subscribeSessionCookieChangeEvent = function() {
        var t11 = this;
        this.eventEmitter.on(ug.COOKIE_TTCSID_CHANGE, function(e11) {
          var r10 = t11.getSessionLoadTS();
          if (0 === r10 && 0 === t11.clickContext.seq && 0 === t11.scrollContext.seq && e11.inter_id) return void t11.initInterIdFromSessionCookie(e11);
          t11.updateSessionLoadTS(e11, 0 === r10);
        }, {});
      }, e10.subscribePixelInitEvent = function() {
        var t11 = this;
        this.eventEmitter.on(ug.HANDLE_CACHE, function() {
          t11.updatePixelInitTS(false);
        }, {});
      }, e10.subscribeURLChangeEvent = function() {
        var t11 = this;
        this.eventEmitter.on(ug.URL_CHANGE, function(e11, r10) {
          t11.updatePageStartTS(uD.URL_CHANGE);
        }, {});
      }, e10.listenPageShowEvent = function() {
        var t11 = this;
        "onpageshow" in window && window.addEventListener("pageshow", function(e11) {
          if (e11.persisted) {
            var r10 = t11.getInterId();
            t11.updatePageStartTS(uD.PAGE_SHOW), M(ue.CUSTOM_INFO, { custom_name: "WebInterIdService", custom_enum: "BFCache", extJSON: { message: r10 + "|" + t11.getInterId() } });
          }
        });
      }, e10.setInterIdInPageSessionCookie = function(t11) {
        var e11 = this.webContext.getPageCookieBasedSession();
        e11.inter_id = t11, this.webContext.setPageCookieBasedSession(e11, uT.INTER_ID_TRIGGER);
      }, e10.setSessionLoadTS = function(t11) {
        this.sessionLoadTS = t11;
      }, e10.getSessionLoadTS = function() {
        return this.sessionLoadTS;
      }, e10.getInterId = function() {
        return this.isPerformanceNowSupported() ? this.generateInterId(uD.SELF) : "";
      }, e10.isPerformanceNowSupported = function() {
        return "undefined" != typeof globalThis && "object" == typeof globalThis.performance && "function" == typeof globalThis.performance.now;
      }, t10;
    })();
    nz = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([nX(0, eI(g.EVENT_EMITTER)), nX(1, eI(g.CONTEXT))], nz);
    var nQ = (function() {
      function t10(t11) {
        var e11 = t11.name, r10 = t11.context, n10 = t11.reporters;
        this.reporters = [], this.context = r10, this.reporters = n10, this.name = e11;
      }
      var e10 = t10.prototype;
      return e10.initStart = function() {
      }, e10.initEnd = function() {
      }, e10.adInfoInitStart = function() {
      }, e10.adInfoInitEnd = function() {
      }, e10.contextInitStart = function() {
      }, e10.contextInitEnd = function() {
      }, e10.pageUrlWillChange = function(t11, e11) {
      }, e10.pageUrlDidChange = function(t11, e11) {
      }, e10.pageDidLoad = function() {
      }, e10.pageWillLeave = function(t11) {
      }, e10.pageLcp = function(t11) {
      }, e10.pixelSend = function(t11, e11, r10, n10, o10) {
      }, e10.pixelDidMount = function(t11) {
      }, e10.sessionStart = function(t11, e11) {
      }, e10.patchEnd = function() {
      }, t10;
    })();
    function nZ(t10, e10) {
      return (nZ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var n$ = (function(t10) {
      function e10() {
        return t10.apply(this, arguments) || this;
      }
      return e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, nZ(e10, t10), e10;
    })(nQ = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO()], nQ));
    function n0(t10, e10) {
      return (n0 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var n1 = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, n2 = (function(t10) {
      function e10(e11, r10) {
        var n10;
        return (n10 = t10.call(this, { name: "Callback", reporters: r10, context: e11 }) || this).ttclidCookieValue = "undefined" != typeof document ? eL(rt) : "", n10;
      }
      return e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, n0(e10, t10), e10.prototype.pixelDidMount = function(t11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e11 = { taskName: window.ttq._pf_tn, functionName: "callback_plugin_pixelDidMount", start: performance.now() };
        } catch (t12) {
        }
        var r10 = eY(), n10 = eK(rt, r10.url, r10.referrer);
        if (n10) {
          var o10 = rf(n10, this.ttclidCookieValue);
          o10 && this.ttclidCookieValue !== o10 && (eG(rt, o10), this.ttclidCookieValue = o10);
          try {
            window.ttq && window.ttq._ppf && (e11.end = performance.now(), window.ttq._ppf.push(e11));
          } catch (t12) {
          }
        }
      }, e10;
    })(n$);
    n2 = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), n1(0, eI(g.CONTEXT)), n1(1, eI(g.TTQ_REPORTERS))], n2);
    var n3 = { isHash: function(t10) {
      return false;
    }, genIdentifierLabelByUserProperties: function(t10) {
      return {};
    } }, n6 = { validatePhoneNumberLength: function(t10) {
    }, parsePhoneNumberFromString: function(t10) {
    } }, n5 = { tryDecodeHashedBase64String: function(t10) {
      return null;
    }, tryDecodeHashedBase64Hex: function(t10) {
      return null;
    } }, n8 = { checkEmailFormat: function(t10) {
      return false;
    }, checkMDNEmailFormat: function(t10) {
      return false;
    } }, n4 = function(t10) {
      var e10 = t10.parsePhoneNumberFromString, r10 = t10.validatePhoneNumberLength;
      n6.parsePhoneNumberFromString = e10, n6.validatePhoneNumberLength = r10;
    }, n9 = function(t10) {
      var e10 = t10.isHash, r10 = t10.genIdentifierLabelByUserProperties;
      n3.isHash = e10, n3.genIdentifierLabelByUserProperties = r10;
    }, n7 = function(t10) {
      var e10 = t10.tryDecodeHashedBase64String, r10 = t10.tryDecodeHashedBase64Hex;
      n5.tryDecodeHashedBase64String = e10, n5.tryDecodeHashedBase64Hex = r10;
    }, ot = function(t10) {
      var e10 = t10.checkEmailFormat, r10 = t10.checkMDNEmailFormat;
      n8.checkEmailFormat = e10, n8.checkMDNEmailFormat = r10;
    }, oe = function(t10) {
      var e10 = t10.parsePhoneNumberFromString, r10 = t10.validatePhoneNumberLength, n10 = t10.isHash, o10 = t10.genIdentifierLabelByUserProperties, i10 = t10.tryDecodeHashedBase64String, a10 = t10.tryDecodeHashedBase64Hex, c10 = t10.checkEmailFormat, u10 = t10.checkMDNEmailFormat, s10 = t10.sha256;
      ot({ checkEmailFormat: c10, checkMDNEmailFormat: u10 }), n7({ tryDecodeHashedBase64String: i10, tryDecodeHashedBase64Hex: a10 }), n9({ isHash: n10, genIdentifierLabelByUserProperties: o10 }), n4({ parsePhoneNumberFromString: e10, validatePhoneNumberLength: r10 }), tu(s10);
    }, or = function(t10, e10, r10) {
      void 0 === e10 && (e10 = ""), void 0 === r10 && (r10 = n6.parsePhoneNumberFromString);
      var n10 = t10, o10 = e10 ? r10(t10, e10) : r10(t10);
      return o10 ? n10 = "86" === o10.countryCallingCode ? o10.nationalNumber : o10.number : t10.replace(/[^0-9]/g, "").length > 0 && (n10 = t10.replace(/[^0-9]/g, "")), n10;
    }, on = ["(null)", "", `''"`, void 0, "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", "eb045d78d273107348b0300c01d29b7552d622abbc6faf81b3ec55359aa9950c", "not set", null, "6181738008c985a1b5f106b796c98e719efcc3c0ff68ddcd14a049825f4900a8", "2a539d6520266b56c3b0c525b9e6128858baeccb5ee9b694a2906e123c8d6dd3", "c6e52c372287175a895926604fa738a0ad279538a67371cd56909c7917e69ea1", "None", "74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b", "f24f02d3c35894296522abac8c4b2439b1c1b650e1fb4c97c0f3c50b580b0a3c", "no", "a683c5c5349f6f7fb903ba8a9e7e55d0ba1b8f03579f95be83f4954c33e81098", "f18a2548c063c5a2b1560c6f2b9ec44bf9ed9017884404016d74f330119aaefe", "449f06574cd639e1826848ff5d70ba95904574be84f34e61baa526d517dfb493", "fcbcf165908dd18a9e49f7ff27810176db8e9f63b4352213741664245224f8aa", "NA", "bc857c49633bbc75644c51f36b16b2f768cc0ee13f65402ec7c32c96308272dd", "42cbf37902c6911d7b4e371fe8f8708a0ceda6946249d4a3e23de8d5e60ae8b7"];
    function oo(t10, e10) {
      return (oo = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var oi = (function(t10) {
      function e10(e11) {
        var r11 = e11.name, n10 = e11.context, o10 = e11.reporters;
        return t10.call(this, { name: r11, reporters: o10, context: n10 }) || this;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, oo(e10, t10);
      var r10 = e10.prototype;
      return r10.setIdentifyUtils = function(t11) {
        var e11 = t11.isHash, r11 = t11.sha256, n10 = t11.genIdentifierLabelByUserProperties, o10 = t11.tryDecodeHashedBase64String, i10 = t11.tryDecodeHashedBase64Hex, a10 = t11.validatePhoneNumberLength, c10 = t11.parsePhoneNumberFromString, u10 = t11.checkEmailFormat, s10 = t11.checkMDNEmailFormat;
        oe({ isHash: e11, sha256: r11, genIdentifierLabelByUserProperties: n10, tryDecodeHashedBase64String: o10, tryDecodeHashedBase64Hex: i10, validatePhoneNumberLength: a10, parsePhoneNumberFromString: c10, checkEmailFormat: u10, checkMDNEmailFormat: s10 }), this.parsePhoneNumberFromString = c10, this.checkMDNEmailFormat = s10, this.checkEmailFormat = u10, this.sha256 = r11;
      }, r10.baseHandleUserProperties = function(t11, e11, r11) {
        var n10 = this;
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var o10 = { taskName: window.ttq._pf_tn || "identify_encryption", functionName: window.ttq._pf_tn && "identify_encryption", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "identify_encryption");
          }
        } catch (t12) {
        }
        if (t11) {
          var i10 = this.identifyParamsFormattedInfo(t11), a10 = this.identifyParamsFormattedInfoV2(t11), c10 = n3.genIdentifierLabelByUserProperties(e11), u10 = [];
          this.handlePIIDiagnostics(a10), Object.entries(t11).forEach(function(e12) {
            var o11 = e12[0], i11 = e12[1], s10 = void 0 === i11 ? "" : i11;
            if (s10) {
              var l10 = String(s10);
              if (["email", "phone_number", "sha256_email", "sha256_phone_number"].includes(o11)) {
                var f10 = n10.getUserDataFormatInfoV2KeyName(o11), h2 = n5.tryDecodeHashedBase64Hex(l10);
                if (null !== h2) t11[o11] = h2, null !== f10 && (a10 = n10.updateUserDataFormatV2Label(f10, ui.BASE64_HEX_HASHED, a10));
                else {
                  var p2 = n5.tryDecodeHashedBase64String(l10);
                  p2 && (t11[o11] = p2, null !== f10 && (a10 = n10.updateUserDataFormatV2Label(f10, ui.BASE64_STRING_HASHED, a10)));
                }
              }
              switch ("zip_code" === o11 && l10 && (n3.isHash(l10) ? a10 = n10.updateUserDataFormatV2Label("zip_code", ui.ZIP_CODE_IS_HASHED, a10) : (a10 = n10.updateUserDataFormatV2Label("zip_code", ui.ZIP_CODE_IS_NOT_HASHED, a10), n10.isZipFromUs(t11) ? (t11.zip_code = n10.sha256(n10.truncateString(l10, 5)), a10 = n10.updateUserDataFormatV2Label("zip_code", ui.ZIP_CODE_IS_US, a10)) : (t11.zip_code = n10.sha256(l10), a10 = n10.updateUserDataFormatV2Label("zip_code", ui.ZIP_CODE_IS_NOT_US, a10)))), o11) {
                case "email":
                  t11.email = n3.isHash(l10) && !n10.checkEmailFormat(l10) ? l10 : n10.sha256(n10.handleEmail(l10));
                  break;
                case "eb_email":
                  var d2 = n3.isHash(l10) && !n10.checkEmailFormat(l10);
                  t11.eb_email = d2 ? l10 : n10.sha256(n10.handleEmail(l10)), n10.collectACP(u10, c10, { triggerSource: r11, type: K.Email, piiWord: "email", isHashed: d2, value: t11.eb_email, rawLabelKey: "raw_eb_email", hashedLabelKey: "hashed_eb_email" });
                  break;
                case "phone_number":
                  t11.phone_number = n3.isHash(l10) ? l10 : n10.sha256(n10.handlePhoneNumber(l10));
                  break;
                case "eb_phone_number":
                  var v2 = n3.isHash(l10);
                  t11.eb_phone_number = v2 ? l10 : n10.sha256(n10.handlePhoneNumber(l10)), n10.collectACP(u10, c10, { triggerSource: r11, type: K.Phone, piiWord: "phone", isHashed: v2, value: t11.eb_phone_number, rawLabelKey: "raw_eb_phone", hashedLabelKey: "hashed_eb_phone" });
                  break;
                case "auto_email":
                  t11.auto_email = n10.sha256(n10.handleEmail(l10));
                  break;
                case "auto_phone_number":
                  t11.auto_phone_number = n10.sha256(n10.handlePhoneNumber(l10));
                  break;
                case "auto_zip_code":
                  t11.auto_zip_code = n10.handleAutoZipCode(l10, t11);
                  break;
                case "first_name":
                  t11.first_name = n3.isHash(l10) ? l10 : n10.sha256(l10);
                  break;
                case "last_name":
                  t11.last_name = n3.isHash(l10) ? l10 : n10.sha256(l10);
                  break;
                case "city":
                  t11.city = n10.truncateString(l10, 80);
                  break;
                case "state":
                  t11.state = n10.truncateString(l10, 80);
                  break;
                case "country":
                  t11.country = n10.truncateString(l10, 80);
                  break;
                default:
                  return;
              }
            }
          }), t11.sha256_email && (t11.email = this.handleCheckHashedEmailValue(String(t11.sha256_email), i10)), t11.sha256_phone_number && (t11.phone_number = this.handleCheckHashedPhoneValue(String(t11.sha256_phone_number), i10));
          try {
            window.ttq && window.ttq._ppf && (o10.end = performance.now(), window.ttq._ppf.push(o10), "identify_encryption" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t12) {
          }
          return { userProperties: t11, userDataFormat: i10, userDataFormatV2: a10, identifierLabel: c10, acp: u10 };
        }
      }, r10.getACPSource = function(t11, e11, r11) {
        if (t11 && Object.values(m).includes(t11)) return null;
        var n10, o10 = ((n10 = {})[_.DATA_LAYER] = "dl", n10[_.TEXT] = "ts", n10), i10 = t11 ? o10[t11] : void 0;
        return i10 ? "aam_" + i10 + "_" + (r11 ? "hash" : "raw") + "_" + { email: "em", phone: "ph" }[e11] : null;
      }, r10.collectACP = function(t11, e11, r11) {
        var n10 = r11.triggerSource, o10 = r11.type, i10 = r11.piiWord, a10 = r11.isHashed, c10 = r11.value, u10 = r11.rawLabelKey, s10 = r11.hashedLabelKey;
        if (c10) {
          var l10 = this.getACPSource(n10, i10, a10);
          if (l10) {
            t11.push({ type: o10, value: c10, source: l10 });
            var f10 = e11[a10 ? s10 : u10];
            f10 && (e11[l10] = f10);
          }
        }
      }, r10.identifyParamsFormattedInfo = function(t11) {
        var e11 = this, r11 = {}, n10 = /^sha256_(.*)$/;
        return Object.entries(t11).forEach(function(t12) {
          var o10 = t12[0], i10 = t12[1], a10 = String(void 0 === i10 ? "" : i10), c10 = o10.match(n10);
          switch (o10) {
            case "email":
              e11.handleEmailFormat(a10, o10, r11);
              break;
            case "phone_number":
              e11.handlePhoneNumberFormat(a10, "phone_number", r11);
              break;
            case "auto_email":
              e11.handleEmailFormat(a10, "auto_email", r11);
              break;
            case "auto_phone_number":
              e11.handlePhoneNumberFormat(a10, "auto_phone_number", r11);
              break;
            case (c10 || {}).input:
              var u10 = null == c10 ? void 0 : c10.pop();
              u10 && Y.includes(u10) && (r11[u10] = [uo.HASHED]);
              break;
            case "first_name":
            case "last_name":
            case "city":
            case "state":
            case "country":
            case "zip_code":
            case "partner_id":
              e11.handleNewPiisFormat(a10, o10, r11);
              break;
            default:
              r11[o10] = [uo.CORRECT_FORMAT];
          }
        }), r11;
      }, r10.identifyParamsFormattedInfoV2 = function(t11) {
        var e11 = this, r11 = {};
        return Object.entries(t11).forEach(function(t12) {
          var n10 = t12[0], o10 = t12[1], i10 = String(void 0 === o10 ? "" : o10);
          switch (n10) {
            case "email":
              e11.handlePixelValidation(i10, X.EMAIL_IS_HASHED, r11);
              break;
            case "phone_number":
              e11.handlePixelValidation(i10, X.PHONE_IS_HASHED, r11);
              break;
            case "sha256_email":
              e11.handlePixelValidation(i10, X.SHA256_EMAIL, r11);
              break;
            case "sha256_phone_number":
              e11.handlePixelValidation(i10, X.SHA256_PHONE, r11);
              break;
            case "first_name":
            case "last_name":
            case "city":
            case "state":
            case "country":
            case "zip_code":
            case "partner_id":
              break;
            default:
              r11[n10] = [ui.UNKNOWN_INVALID];
          }
        }), r11;
      }, r10.updateUserDataFormatV2Label = function(t11, e11, r11) {
        var n10, o10;
        return (null === r11[t11] || void 0 === r11[t11] || (null == (n10 = r11[t11]) ? void 0 : n10.includes(ui.UNKNOWN_INVALID))) && (r11[t11] = []), null == (o10 = r11[t11]) || o10.push(e11), r11;
      }, r10.getUserDataFormatInfoV2KeyName = function(t11) {
        return { email: "email_is_hashed", phone_number: "phone_is_hashed", sha256_email: "sha256_email", sha256_phone_number: "sha256_phone", zip_code: "zip_code" }[t11] || null;
      }, r10.handlePIIDiagnostics = function(t11) {
      }, r10.handleEmail = function(t11) {
        return t11.toLowerCase();
      }, r10.handlePhoneNumber = function(t11, e11) {
        return void 0 === e11 && (e11 = this.parsePhoneNumberFromString), or(t11, "", e11);
      }, r10.handleCheckHashedEmailValue = function(t11, e11, r11) {
        return (void 0 === r11 && (r11 = this.checkEmailFormat), e11.email = e11.email || [], n3.isHash(t11)) ? (null == e11 || e11.email.push(uo.HASHED_CORRECT), t11) : r11(t11) ? (null == e11 || e11.email.push(uo.PLAINTEXT_EMAIL), this.sha256(this.handleEmail(String(t11)))) : (null == e11 || e11.email.push(uo.HASHED_ERR), this.sha256(t11));
      }, r10.handleCheckHashedPhoneValue = function(t11, e11, r11) {
        return (void 0 === r11 && (r11 = this.parsePhoneNumberFromString), e11.phone_number = e11.phone_number || [], n3.isHash(t11)) ? (null == e11 || e11.phone_number.push(uo.HASHED_CORRECT), t11) : r11(t11) ? (e11.phone_number.push(uo.PLAINTEXT_PHONE), this.sha256(this.handlePhoneNumber(String(t11), r11))) : (null == e11 || e11.phone_number.push(uo.HASHED_ERR), this.sha256(t11));
      }, r10.handlePixelValidation = function(t11, e11, r11) {
        r11[e11] = [], on.includes(t11) && r11[e11].push(ui.FILTER_EVENTS), t11 && n3.isHash(t11) && r11[e11].push(ui.HASHED), t11 && this.checkEmailFormat(t11) && r11[e11].push(ui.PLAIN_EMAIL), t11 && this.checkMDNEmailFormat(t11) && r11[e11].push(ui.PLAIN_MDN_EMAIL), t11 && this.parsePhoneNumberFromString(t11) && r11[e11].push(ui.PLAIN_PHONE), t11 && 0 === r11[e11].length && r11[e11].push(ui.UNKNOWN_INVALID);
      }, r10.isZipFromUs = function(t11) {
        var e11;
        return (null == (e11 = t11.country) ? void 0 : e11.toLowerCase()) === "us";
      }, r10.handleAutoZipCode = function(t11, e11) {
        if (n3.isHash(t11)) return t11;
        var r11, n10 = null == (r11 = e11.country) ? void 0 : r11.toLowerCase(), o10 = n10 ? "us" === n10 : "US" === x();
        return this.sha256(o10 ? this.truncateString(t11, 5) : t11);
      }, r10.truncateString = function(t11, e11) {
        var r11 = Array.from(t11);
        return r11.length <= e11 ? t11 : r11.slice(0, e11).join("");
      }, r10.handlePhoneNumberFormat = function(t11, e11, r11) {
        var n10 = this.handleCheckPhoneNumber(String(t11), this.parsePhoneNumberFromString);
        r11[e11] = n10;
      }, r10.handleCheckPhoneNumber = function(t11, e11) {
        void 0 === e11 && (e11 = this.parsePhoneNumberFromString);
        var r11 = [];
        return t11 ? n3.isHash(t11) ? r11.push(uo.HASHED) : e11(t11) ? r11.push(uo.CORRECT_FORMAT) : r11.push(uo.WRONG_FORMAT) : r11.push(uo.EMPTY_VALUE), r11;
      }, r10.handleCheckEmail = function(t11, e11) {
        void 0 === e11 && (e11 = this.checkEmailFormat);
        var r11 = [];
        return t11 ? n3.isHash(t11) ? r11.push(uo.HASHED) : e11(t11) ? r11.push(uo.CORRECT_FORMAT) : r11.push(uo.WRONG_FORMAT) : r11.push(uo.EMPTY_VALUE), r11;
      }, r10.handleEmailFormat = function(t11, e11, r11) {
        var n10 = this.handleCheckEmail(String(t11), this.checkEmailFormat);
        r11 && r11[e11] && (r11[e11] || []).includes(uo.HASHED) || (r11[e11] = n10);
      }, r10.handleNewPiisFormat = function(t11, e11, r11) {
        t11 && (r11[e11] = [uo.CORRECT_FORMAT]);
      }, e10;
    })(n$);
    function oa() {
      oa = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function oc(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function ou(t10, e10) {
      return (ou = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var os = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, ol = (function(t10) {
      function e10(e11, r11) {
        var n11;
        return (n11 = t10.call(this, { name: "Identify", reporters: r11, context: e11 }) || this).init(), n11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, ou(e10, t10);
      var r10, n10, o10 = e10.prototype;
      return o10.init = function() {
        return this.pluginPromise || (M(ue.IDENTIFY_INIT_START), this.pluginPromise = rE(tW() ? "/static/identify.js" : "https://analytics.tiktok.com/i18n/pixel/static/identify_acc0a459.js").then(function() {
          M(ue.IDENTIFY_INIT_END);
        }).catch(function() {
          var t11 = Error("Loading chunk identify failed.\n(error: " + window.location.host + "/static/identify.js)");
          return t11.name = "ChunkLoadError", Promise.reject(t11);
        })), this.pluginPromise;
      }, r10 = oa().mark(function t11(e11, r11, n11) {
        return oa().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (e11) {
                t12.next = 2;
                break;
              }
              return t12.abrupt("return", void 0);
            case 2:
              return t12.next = 4, this.init();
            case 4:
              return t12.abrupt("return", this.baseHandleUserProperties(e11, r11, n11));
            case 5:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), n10 = function() {
        var t11 = this, e11 = arguments;
        return new Promise(function(n11, o11) {
          var i10 = r10.apply(t11, e11);
          function a10(t12) {
            oc(i10, n11, o11, a10, c10, "next", t12);
          }
          function c10(t12) {
            oc(i10, n11, o11, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, o10.handleUserProperties = function(t11, e11, r11) {
        return n10.apply(this, arguments);
      }, o10.handlePIIDiagnostics = function(t11) {
        try {
          var e11 = t11.email_is_hashed, r11 = void 0 === e11 ? [] : e11, n11 = t11.sha256_email, o11 = void 0 === n11 ? [] : n11, i10 = t11.phone_is_hashed, a10 = void 0 === i10 ? [] : i10, c10 = t11.sha256_phone, u10 = void 0 === c10 ? [] : c10;
          if (r11.includes(ui.UNKNOWN_INVALID) || o11.includes(ui.UNKNOWN_INVALID)) return void F(uO.INVALID_EMAIL_FORMAT);
          if (a10.includes(ui.UNKNOWN_INVALID) || u10.includes(ui.UNKNOWN_INVALID)) return void F(uO.INVALID_PHONE_NUMBER_FORMAT);
          if (r11.includes(ui.FILTER_EVENTS) || o11.includes(ui.FILTER_EVENTS)) return void F(uO.INVALID_EMAIL_INFORMATION);
          if (a10.includes(ui.FILTER_EVENTS) || u10.includes(ui.FILTER_EVENTS)) return void F(uO.INVALID_PHONE_NUMBER_INFORMATION);
        } catch (t12) {
        }
      }, e10;
    })(oi);
    ol = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), os(0, eI(g.CONTEXT)), os(1, eI(g.TTQ_REPORTERS))], ol), (cH = uM || (uM = {})).ERROR_FORMAT = "error_format", cH.OVER_LENGTH = "over_length_3e4", cH.FILTER_SENSITIVE_FIELDS = "filter_sensitive_fields";
    var of = "form_detail_error";
    (cV = uj || (uj = {})).GET_ELEMENTS_ERROR = "get_elements_error", cV.INIT_ERROR = "init_error", cV.ASSEMBLE_FORM_DETAIL_ERROR = "assemble_form_detail_error", cV.DETECT_FORM_ELEMENT_ERROR = "detect_form_element_error", cV.GET_OVERALL_FORM_DETAIL_ERROR = "get_overall_form_detail_error", cV.FORM_OBSERVER_ERROR = "form_observer_error", cV.OVER_LENGTH = "over_length_3e4", (cq = uF || (uF = {})).METADATA = "Metadata", cq.CLICK = "Click", cq.DIRECT = "Direct", cq.EX = "Ex", (cB = uU || (uU = {})).AUTO_COLLECTION = "AUTO_COLLECTION", cB.AUTO_FORM = "AUTO_FORM", cB.AUTO_CLICK = "AUTO_CLICK", cB.AUTO_VC = "AUTO_VC", cB.AUTO_VC_REVERSE = "AUTO_VC_REVERSE", (cK = uG || (uG = {})).AUTO_FORM = "form_rules", cK.AUTO_VC = "vc_rules", cK.AUTO_VC_REVERSE = "vc_rules_reverse", (cW = uH || (uH = {})).PAGE_LEAVE = "PageLeave", cW.PAGE_VIEW = "PageView", cW.DOM_CHANGE = "DomChange", cW.URL_CHANGE = "UrlChange", cW.CLICK = "Click", cW.SCROLL = "Scroll", cW.REVOKE_CONSENT = "RevokeConsent", cW.FORM_VISIBLE = "tts-lf-form_visible", cW.START_FILL_FORM = "tts-lf-start_fill_form", cW.KEY_FIELD_FILL = "tts-lf-key_field_fill", cW.PAGE_FIRST_CLICK = "tts-lr-page-first-click";
    var oh = ["AnatomicalStructure", "AnatomicalSystem", "ApprovedIndication", "ArriveAction", "Artery", "BioChemEntity", "BloodTest", "Bone", "BorrowAction", "BrainStructure", "BrokerageAccount", "CDCPMDRecord", "ChemicalSubstance", "CovidTestingFacility", "DDxElement", "DepartAction", "DepositAccount", "DiagnosticLab", "DiagnosticProcedure", "Diet", "DietarySupplement", "DoseSchedule", "ElementarySchool", "HighSchool", "ExercisePlan", "Gene", "GovernmentBenefitsType", "GovernmentService", "HealthAspectEnumeration", "HealthInsurancePlan", "HealthPlanCostSharingSpecification", "HealthTopicContent", "Hospital", "ImagingTest", "InfectiousAgentClass", "InvestmentFund", "InvestmentOrDeposit", "Invoice", "Joint", "LendAction", "LifestyleModification", "Ligament", "LoanOrCredit", "LymphaticVessel", "MaximumDoseSchedule", "MedicalAudience", "MedicalAudienceType", "MedicalCause", "MedicalCode", "MedicalCondition", "MedicalConditionStage", "MedicalContraindication", "MedicalDevice", "MedicalEntity", "MedicalEvidenceLevel", "MedicalGuidelineContraindication", "MedicalIndication", "MedicalIntangible", "MedicalObservationalStudy", "MedicalOrganization", "MedicalProcedure", "MedicalProcedureType", "MedicalRiskCalculator", "MedicalRiskFactor", "MedicalRiskScore", "MedicalSign", "MedicalSignOrSymptom", "MedicalStudy", "MedicalSymptom", "MedicalTest", "MedicalTestPanel", "MedicalTherapy", "MedicalTrial", "MiddleSchool", "MoneyTransfer", "Muscle", "Nerve", "OccupationalTherapy", "Order", "PalliativeProcedure", "ParentAudience", "PathologyTest", "Patient", "PeopleAudience", "Person", "Pharmacy", "PhysicalActivity", "PhysicalTherapy", "Physician", "PoliticalParty", "Preschool", "PreventionIndication", "Protein", "PsychologicalTreatment", "RadiationTherapy", "RecommendedDoseSchedule", "ReportedDoseSchedule", "School", "Substance", "SuperficialAnatomy", "SurgicalProcedure", "Text", "TherapeuticProcedure", "TreatmentIndication", "URL", "Vein", "Vessel", "VitalSign", "WorkersUnion", "PostalAddress", "AddressLocality", "StreetAddress"];
    (cY = uq || (uq = {})).V1 = "v1", cY.V2 = "v2";
    var op = { IRRELEVANT_KEYWORDS: /* @__PURE__ */ new Set(["CLOSE", "OPEN"]), TERMINATION_TAGS: /* @__PURE__ */ new Set(["UL", "OL", "BODY", "HTML", "DOCUMENT", "MAIN"]), VALID_IMG_KEYWORDS: /* @__PURE__ */ new Set(["https", "http", "product", "goods", "img", "image", "jpg", "jpeg", "png", "webp"]), INVALID_IMG_KEYWORDS: /* @__PURE__ */ new Set(["icon", "logo", "svg", "gif"]), DYNAMIC_IMAGE_ATTRS: ["data-src", "data-original"], INVALID_LINK_PATTERNS: [], VALID_LINK_PATTERNS: [/^https?:\/\//], EXCLUDE_CLASSES: /* @__PURE__ */ new Set(["hover", "active", "focus", "current", "first", "last"]), MAIN_IMG_MIN_SIZE: 100, MAX_TRAVERSE_LAYERS: 10, MAX_IMG_COUNT: 6, HIGH_SIZE_THRESHOLD: 0.8, SKIP_ELEMENT: /* @__PURE__ */ new Set(["SVG", "POLYGON"]), SIBLING_SIMILARITY_THRESHOLD: 0.7, SIBLING_NODE_COUNT_THRESHOLD: 10, SIMILAR_WIDTH_THRESHOLD: 0.1, SIMILAR_HEIGHT_THRESHOLD: 0.4, PRIORITY_CONFIG: { destination: ["composedPath", "container"], image_url: ["composedPath", "container"], inner_text: ["container", "composedPath"] }, MIN_SIZE_ABSOLUTE_VALUE: 100, MAX_INNER_TEXT_LENGTH: 2e3 }, od = { MONEY_SYMBOLS: /* @__PURE__ */ new Set(["$", "\xA5", "\xA3", "\u20A9", "\u20AB", "\uFDFC", "\u20AC", "\u0E3F", "\u20B9", "\u20BD", "z\u0142", "\u20A6", "\u062F.\u0625", "\u20B1", "TL", "JPY", "EUR", "GBP", "INR", "BRL", "CAD	", "AUD", "RUB", "MXN", "KRW", "TRY", "RM", "SEK", "THB", "SGD", "ARS", ":-", "RS", "\u5186"]), MIN_IMG_SIZE: 30, MAX_COMPRESS_STRING_LENGTH: 200, INVALID_DATA_SIMILARITY_THRESHOLD: 0.6, MAX_PRODUCTS_COUNT: 8 };
    (cJ = uB || (uB = {})).COMPOSED_PATH = "composedPath", cJ.FIND_PRODUCT_CARD = "findProductCard", cJ.CHECKOUT = "checkout";
    var ov = "checkout", o_ = /* @__PURE__ */ new Set(["destination", "image_url", "from"]), om = /* @__PURE__ */ new Set(["x", "y", "num_child_buttons", "timestamp", "xpath", "tag", "from", "destination"]), og = ((uV = {})[uP.EMAIL] = rW, uV[uP.PASSPORT] = rX, uV[uP.ID_SSN] = rJ, uV[uP.CREDIT_CARD] = rY, uV[uP.DRIVING_LICENSE] = rz, uV[uP.PHONE] = rK, uV);
    function oy(t10, e10) {
      var r10 = "undefined" != typeof Symbol && t10[Symbol.iterator] || t10["@@iterator"];
      if (r10) return (r10 = r10.call(t10)).next.bind(r10);
      if (Array.isArray(t10) || (r10 = (function(t11, e11) {
        if (t11) {
          if ("string" == typeof t11) return oE(t11, void 0);
          var r11 = Object.prototype.toString.call(t11).slice(8, -1);
          if ("Object" === r11 && t11.constructor && (r11 = t11.constructor.name), "Map" === r11 || "Set" === r11) return Array.from(t11);
          if ("Arguments" === r11 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r11)) return oE(t11, e11);
        }
      })(t10)) || e10 && t10 && "number" == typeof t10.length) {
        r10 && (t10 = r10);
        var n10 = 0;
        return function() {
          return n10 >= t10.length ? { done: true } : { done: false, value: t10[n10++] };
        };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function oE(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var ob = function t10(e10) {
      if (!e10 || e10.nodeType !== Node.ELEMENT_NODE) return "";
      if (e10 === document.documentElement) return "/HTML";
      for (var r10 = 1, n10 = e10.previousSibling; n10; ) n10.nodeType === Node.ELEMENT_NODE && n10.tagName === e10.tagName && r10++, n10 = n10.previousSibling;
      var o10 = e10.tagName.toLowerCase();
      return t10(e10.parentNode) + "/" + o10 + "[" + r10 + "]";
    };
    function ow(t10, e10) {
      return function() {
        for (var r10 = arguments.length, n10 = Array(r10), o10 = 0; o10 < r10; o10++) n10[o10] = arguments[o10];
        window.requestIdleCallback && window.requestIdleCallback(t10.bind.apply(t10, [e10].concat(n10))), t10.apply(e10, n10);
      };
    }
    function oO(t10) {
      var e10 = t10.options, r10 = t10.plugins;
      return e10 && false !== e10.autoConfig && r10 && r10.AutoConfig;
    }
    function oI(t10, e10) {
      if (!uG[e10]) return true;
      var r10 = t10.plugins;
      return e10 === uU.AUTO_VC_REVERSE ? oO(t10) && r10[al] && !r10[al][uG.AUTO_VC] : oO(t10) && r10[al] && r10[al][uG[e10]];
    }
    function oT(t10) {
      if (!t10) return false;
      var e10 = t10.toLowerCase();
      return Array.from(op.VALID_IMG_KEYWORDS).some(function(t11) {
        return e10.includes(t11);
      }) && !Array.from(op.INVALID_IMG_KEYWORDS).some(function(t11) {
        return e10.includes(t11);
      });
    }
    function oS(t10) {
      var e10;
      return !!t10 && t10 instanceof Element && op.TERMINATION_TAGS.has(null == (e10 = t10.tagName) ? void 0 : e10.toUpperCase());
    }
    function oR(t10) {
      return new Set(t10.className.split(/\s+/).filter(Boolean));
    }
    function oN(t10, e10, r10) {
      if (void 0 === r10 && (r10 = /* @__PURE__ */ new Set([])), 0 === t10.size && 0 === e10.size) return 1;
      if (0 === t10.size || 0 === e10.size) return 0;
      function n10(t11) {
        var e11 = Array.from(r10);
        return new Set(Array.from(t11).filter(function(t12) {
          return !e11.some(function(e12) {
            return t12.includes(e12);
          });
        }));
      }
      var o10, i10, a10 = n10(t10), c10 = n10(e10), u10 = a10[Symbol.iterator](), s10 = c10[Symbol.iterator](), l10 = 0, f10 = 0;
      do {
        if (o10 = u10.next(), i10 = s10.next(), !o10.value || !i10.value) break;
        o10.value === i10.value || c10.has(o10.value) || 2 >= (function(t11, e11) {
          if (!t11 || !e11) return 0;
          for (var r11 = t11.length, n11 = e11.length, o11 = Array.from({ length: r11 + 1 }, function() {
            return Array(n11 + 1).fill(0);
          }), i11 = 0; i11 <= r11; i11++) o11[i11][0] = i11;
          for (var a11 = 0; a11 <= n11; a11++) o11[0][a11] = a11;
          for (var c11 = 1; c11 <= r11; c11++) for (var u11 = 1; u11 <= n11; u11++) t11[c11 - 1] === e11[u11 - 1] ? o11[c11][u11] = o11[c11 - 1][u11 - 1] : o11[c11][u11] = Math.min(o11[c11 - 1][u11] + 1, o11[c11][u11 - 1] + 1, o11[c11 - 1][u11 - 1] + 1);
          return o11[r11][n11];
        })(o10.value, i10.value) ? (l10++, f10 += 1) : f10 += 2;
      } while (!o10.done || !i10.done);
      return l10 / f10;
    }
    function oL(t10) {
      if (!t10) return null;
      for (var e10, r10 = oy(op.DYNAMIC_IMAGE_ATTRS); !(e10 = r10()).done; ) {
        var n10 = e10.value, o10 = t10.getAttribute(n10);
        if (o10 && oT(o10)) return o10;
      }
      if (t10.src && oT(t10.src)) return t10.src;
      var i10 = t10.getAttribute("srcset");
      if (i10) {
        var a10 = i10.split(",").find(function(t11) {
          return oT(t11.trim().split(" ")[0]);
        });
        if (a10) return a10.split(" ")[0];
      }
      return null;
    }
    function oA(t10) {
      if (!(t10 instanceof HTMLAnchorElement)) return null;
      var e10 = t10.href;
      return !(function(t11) {
        if (!t11) return false;
        var e11 = t11.trim();
        return op.VALID_LINK_PATTERNS.some(function(t12) {
          return new RegExp(t12).test(e11);
        }) && !op.INVALID_LINK_PATTERNS.some(function(t12) {
          return new RegExp(t12).test(e11);
        });
      })(e10) ? null : e10;
    }
    function ox(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var oP = tk ? /* @__PURE__ */ new WeakSet() : /* @__PURE__ */ new Set(), oC = false;
    function ok(t10) {
      var e10 = oD(t10.innerText).toUpperCase();
      if (!t10 || "" == e10) return false;
      for (var r10 = Array.from(od.MONEY_SYMBOLS), n10 = 0; n10 < r10.length; n10++) {
        var o10 = r10[n10];
        if (e10.includes(o10)) return true;
      }
      return false;
    }
    function oD(t10) {
      return t10 ? t10.replace(/\n/g, " ").replace(/\s+/g, " ").trim() : "";
    }
    function oM(t10, e10) {
      var r10 = "undefined" != typeof Symbol && t10[Symbol.iterator] || t10["@@iterator"];
      if (r10) return (r10 = r10.call(t10)).next.bind(r10);
      if (Array.isArray(t10) || (r10 = (function(t11, e11) {
        if (t11) {
          if ("string" == typeof t11) return oj(t11, void 0);
          var r11 = Object.prototype.toString.call(t11).slice(8, -1);
          if ("Object" === r11 && t11.constructor && (r11 = t11.constructor.name), "Map" === r11 || "Set" === r11) return Array.from(t11);
          if ("Arguments" === r11 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r11)) return oj(t11, e11);
        }
      })(t10)) || e10 && t10 && "number" == typeof t10.length) {
        r10 && (t10 = r10);
        var n10 = 0;
        return function() {
          return n10 >= t10.length ? { done: true } : { done: false, value: t10[n10++] };
        };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function oj(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var oF = function(t10) {
      var e10 = t10.parentNode, r10 = 0, n10 = false;
      try {
        n10 = tS(t10);
      } catch (e11) {
        j(ue.CUSTOM_ERROR, e11, { custom_name: "button_check_error", custom_enum: "auto_click", extJSON: { element: t10 } }), n10 = false;
      }
      if (n10) return { buttonFlag: true, triggerElement: t10 };
      for (; r10 < 5 && e10 && e10 !== document; ) {
        var o10 = false;
        try {
          o10 = tS(e10);
        } catch (e11) {
          j(ue.CUSTOM_ERROR, e11, { custom_name: "button_check_error", custom_enum: "auto_click", extJSON: { element: t10 } }), o10 = false;
        }
        if (o10) return { buttonFlag: true, triggerElement: e10 };
        e10 = e10.parentNode, r10++;
      }
      return { buttonFlag: false, triggerElement: t10 };
    }, oU = function t10(e10) {
      for (var r10 = 0, n10 = e10.children, o10 = 0; o10 < n10.length; o10++) {
        var i10 = n10[o10], a10 = false;
        try {
          a10 = tS(i10);
        } catch (t11) {
          j(ue.CUSTOM_ERROR, t11, { custom_name: "button_check_error", custom_enum: "auto_click", extJSON: { element: i10 } }), a10 = false;
        }
        a10 && r10++, r10 += t10(i10);
      }
      return r10;
    }, oG = function(t10) {
      var e10, r10, n10, o10, i10 = "";
      if ("A" === t10.tagName.toUpperCase()) i10 = null != (e10 = t10.getAttribute("href")) ? e10 : "";
      else if ("BUTTON" === t10.tagName.toUpperCase()) {
        var a10 = null != (r10 = t10.getAttribute("onclick")) ? r10 : "", c10 = null != (n10 = t10.getAttribute("formaction")) ? n10 : "", u10 = a10.match(/^.*=(['"])(.*)\1.*$/);
        c10 ? i10 = c10 : u10 && (i10 = u10[2]);
      } else "FORM" === t10.tagName.toUpperCase() && (i10 = null != (o10 = t10.getAttribute("action")) ? o10 : "");
      return i10;
    }, oH = function(t10, e10) {
      void 0 === e10 && (e10 = true);
      for (var r10, n10, o10, i10, a10, c10, u10, s10 = t10.attributes, l10 = { type: "", value: "", name: "", class: "", dataset: "", id: "", tag: "", destination: "", xpath: "", inner_text: "", image_url: "", num_child_buttons: 0 }, f10 = 0; f10 < s10.length; f10++) {
        var h2 = s10[f10];
        l10[h2.name] = h2.value;
      }
      l10.dataset = JSON.stringify(t10.dataset), l10.id = null != (r10 = t10.id) ? r10 : "", l10.class = null != (n10 = t10.className) ? n10 : "", l10.tag = t10.tagName, l10.destination = oG(t10), l10.name = null != (o10 = t10.getAttribute("name")) ? o10 : "", l10.value = null != (i10 = t10.getAttribute("value")) ? i10 : "", l10.type = null != (a10 = t10.getAttribute("type")) ? a10 : "", l10.rect = t10.getBoundingClientRect();
      try {
        l10.xpath = ob(t10);
      } catch (e11) {
        l10.xpath = "", j(ue.CUSTOM_ERROR, e11, { custom_name: "button_check_error", custom_enum: "auto_click", extJSON: { element: t10 } });
      }
      return l10.inner_text = null != (c10 = t10.innerText) ? c10 : "", l10.image_url = null != (u10 = t10.getAttribute("src")) ? u10 : "", l10.num_child_buttons = e10 ? oU(t10) : 0, l10;
    }, oV = function(t10) {
      var e10 = t10.tag, r10 = t10.class, n10 = t10.destination, o10 = t10.id, i10 = t10.name, a10 = t10.type, c10 = t10.value, u10 = t10.rect, s10 = t10.xpath, l10 = t10.inner_text, f10 = t10.image_url, h2 = { tag: e10, attributes: {}, inner_text: l10, xpath: s10, num_child_buttons: t10.num_child_buttons, timestamp: (/* @__PURE__ */ new Date()).toISOString(), position: u10 ? { x: u10.x, y: u10.y } : { x: "", y: "" } };
      return r10 && (h2.attributes.class = r10), n10 && (h2.attributes.destination = n10), o10 && (h2.attributes.id = o10), i10 && (h2.attributes.name = i10), a10 && (h2.attributes.type = a10), c10 && (h2.attributes.value = c10), f10 && (h2.image_url = f10), h2;
    };
    function oq(t10) {
      if (!t10) return null;
      for (var e10, r10 = Array.from(t10.querySelectorAll("a")), n10 = r10.filter(function(t11) {
        return 0 !== t11.getElementsByTagName("img").length;
      }), o10 = oM(n10); !(e10 = o10()).done; ) {
        var i10 = oA(e10.value);
        if (i10) return i10;
      }
      for (var a10 = 0; a10 < r10.length; a10++) {
        var c10 = r10[a10];
        if (!n10.includes(c10)) {
          var u10 = oA(c10);
          if (u10) return u10;
        }
      }
      return null;
    }
    function oB(t10, e10) {
      if (void 0 === e10 && (e10 = { RequiredLinkData: false, RequiredImageData: false, RequiredWeightAndHeight: true }), !(t10 instanceof HTMLElement) || !t10.tagName || oS(t10) || op.SKIP_ELEMENT.has(null == (r10 = t10.tagName) ? void 0 : r10.toUpperCase()) || !t10.parentNode || e10.RequiredWeightAndHeight && 1 != oK(t10)) return false;
      var r10, n10 = (function(t11, e11) {
        if (!t11 || !t11.parentElement || e11 <= 0) return [];
        var r11 = Array.from(t11.parentElement.children).filter(function(e12) {
          return e12 instanceof HTMLElement && e12.tagName == t11.tagName;
        }), n11 = r11.indexOf(t11);
        if (-1 === n11) return [];
        var o11 = r11.length - n11 - 1, i11 = Math.min(Math.ceil(e11 / 2), n11), a11 = Math.min(e11 - i11, o11);
        i11 + a11 < e11 && (i11 = Math.min(e11 - a11, n11));
        for (var c11 = [], u11 = 1; u11 <= i11; u11++) c11.push(r11[n11 - u11]);
        for (var s11 = [], l10 = 1; l10 <= a11; l10++) s11.push(r11[n11 + l10]);
        return [].concat(c11, s11).slice(0, e11);
      })(t10, op.SIBLING_NODE_COUNT_THRESHOLD);
      if (e10.RequiredWeightAndHeight && (n10 = n10.filter(function(t11) {
        return 1 == oK(t11);
      })), 0 === n10.length) return false;
      var o10 = t10.offsetWidth, i10 = t10.offsetHeight, a10 = oR(t10), c10 = n10.slice(0, op.SIBLING_NODE_COUNT_THRESHOLD).reduce(function(t11, r11) {
        var n11 = Math.abs(r11.offsetWidth - o10) / o10, c11 = Math.abs(r11.offsetHeight - i10) / i10, u11 = oN(a10, oR(r11), op.EXCLUDE_CLASSES);
        return e10.RequiredWeightAndHeight ? n11 <= op.SIMILAR_WIDTH_THRESHOLD && c11 <= op.SIMILAR_HEIGHT_THRESHOLD && u11 >= op.SIBLING_SIMILARITY_THRESHOLD ? t11 + 1 : t11 - 1 : u11 >= op.SIBLING_SIMILARITY_THRESHOLD ? t11 + 1 : t11 - 1;
      }, 0), u10 = t10.getElementsByTagName("a").length > 0, s10 = t10.getElementsByTagName("img").length > 0;
      return e10.RequiredLinkData ? c10 >= 0 && u10 : e10.RequiredImageData ? c10 >= 0 && s10 : c10 > 0 && (u10 || s10);
    }
    function oK(t10) {
      if (!t10) return 0;
      var e10 = window.innerHeight || document.documentElement.clientHeight;
      return t10.offsetHeight / e10 > op.HIGH_SIZE_THRESHOLD ? 2 : t10.offsetHeight < op.MIN_SIZE_ABSOLUTE_VALUE ? 0 : 1;
    }
    var oW = { getMicroData: true, getJSONLD: true, getOpenGraph: true, getMetaData: true };
    function oY(t10, e10) {
      return (void 0 === e10 && (e10 = 500), "string" != typeof t10) ? "" : (t10 = t10.trim()).length < e10 ? t10 : t10.slice(0, 500);
    }
    function oJ(t10) {
      return void 0 === t10 && (t10 = []), { items: t10, has: function(t11) {
        return this.items.some(function(e10) {
          return e10 === t11;
        });
      }, add: function(t11) {
        this.has(t11) || this.items.push(t11);
      } };
    }
    function oX(t10, e10) {
      if ("object" != typeof t10) return t10;
      if (Array.isArray(t10)) return t10.map(function(t11) {
        return oX(t11, e10);
      });
      var r10 = {};
      for (var n10 in t10) !(function(t11, e11) {
        return !!e11 && e11.length > 0 && e11.some(function(e12) {
          return t11.toLowerCase() === e12.toLowerCase();
        });
      })(n10, e10) && (r10[n10] = oX(t10[n10], e10));
      return r10;
    }
    function oz(t10) {
      return Array.isArray(t10) ? t10.some(function(t11) {
        return oz(t11);
      }) : "string" == typeof t10 && (t10 = t10.toLowerCase().replace(/https?:\/\/schema\.org\//, ""), oh.some(function(e10) {
        return t10 === e10.toLowerCase();
      }));
    }
    var oQ = ["form", "[id*=form], [class*=form]"], oZ = ["label"], o$ = ["input,select,textarea"], o0 = ["radio", "checkbox"], o1 = ["hidden", "reset", "submit", "password"];
    function o2(t10, e10) {
      try {
        for (var r10 = 0; r10 < t10.length; r10++) {
          var n10 = e10.querySelectorAll(t10[r10]);
          if (n10 && n10.length > 0) return Array.from(n10);
        }
        return [];
      } catch (t11) {
        return j(ue.CUSTOM_ERROR, t11, { custom_name: of, custom_enum: uj.GET_ELEMENTS_ERROR }), [];
      }
    }
    function o3(t10) {
      var e10 = "";
      return !(function t11(r10) {
        for (; r10; ) r10.nodeType === Node.TEXT_NODE ? e10 += r10.textContent : "SELECT" !== r10.nodeName && r10.firstChild && t11(r10.firstChild), r10 = r10.nextSibling;
      })(t10.firstChild), e10.replace(/[\t\n]/g, "").trim();
    }
    function o6(t10) {
      if (!t10) return false;
      var e10 = window.getComputedStyle(t10);
      return !("none" === e10.display || "visible" !== e10.visibility || (function t11(e11) {
        return !(!e11 || e11.isSameNode(document.body) || e11.isSameNode(document)) && ("0" == window.getComputedStyle(e11).opacity || t11(e11.parentElement));
      })(t10)) && (0 !== t10.offsetWidth || 0 !== t10.offsetHeight);
    }
    function o5(t10) {
      var e10 = t10.getAttribute("type");
      return !!e10 && o1.indexOf(e10) > -1;
    }
    function o8(t10) {
      return t10 && (/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi.test(t10) || /(\+?0?86-?)?1[3-9]\d{9}/g.test(t10) || /(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g.test(t10) || /^[\-!$><-==&_\/\?\.,0-9:; \]\[%~\"\{\}\)\(\+\@\^\`]/g.test(t10) || oh.some(function(e10) {
        return t10.toLowerCase().indexOf(e10.toLowerCase()) > -1;
      })) ? "__Text__" : t10;
    }
    (cX = uK || (uK = {}))[cX.CONTAIN = 0] = "CONTAIN", cX[cX.ID = 1] = "ID", cX[cX.SELECTOR = 2] = "SELECTOR";
    var o4 = (function() {
      function t10(t11) {
        var e11 = this;
        this.formUpdateHandlers = [], this.answerMap = {}, t11.find(function(t12) {
          var r10 = e11.getRules(t12);
          return !!r10 && (e11.rules = r10, true);
        }), this.init();
      }
      var e10 = t10.prototype;
      return e10.getRules = function(t11) {
        var e11 = t11.plugins && t11.plugins.AutoConfig;
        return e11 && e11[uG.AUTO_FORM];
      }, e10.init = function() {
        var t11 = this;
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e11 = { taskName: window.ttq._pf_tn, functionName: "initAutoForm_init", start: performance.now() };
        } catch (t12) {
        }
        try {
          this.forms = this.detectFormElement(), this.forms && this.forms.forEach(function(e12) {
            e12.formDetail = t11.assembleFormDetail(e12), t11.startFormObserver(e12, t11.formUpdateHandlers);
          });
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: of, custom_enum: uj.INIT_ERROR });
        }
        try {
          window.ttq && window.ttq._ppf && (e11.end = performance.now(), window.ttq._ppf.push(e11));
        } catch (t12) {
        }
      }, e10.getOverallFormDetail = function() {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var t11 = { taskName: window.ttq._pf_tn, functionName: "initAutoForm_getOverallFormDetail", start: performance.now() };
        } catch (t12) {
        }
        var e11 = "[]";
        try {
          this.forms && this.forms.length > 0 && (this.forms.some(function(t12) {
            var e12 = t12.el;
            return !document.body.contains(e12);
          }) && this.init(), e11 = JSON.stringify(this.forms.map(function(t12) {
            return t12.formDetail;
          }).filter(function(t12) {
            return t12;
          })));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: of, custom_enum: uj.GET_OVERALL_FORM_DETAIL_ERROR });
        }
        try {
          window.ttq && window.ttq._ppf && (t11.end = performance.now(), window.ttq._ppf.push(t11));
        } catch (t12) {
        }
        return e11;
      }, e10.addFormUpdateHandler = function(t11) {
        this.formUpdateHandlers.push(t11);
      }, e10.startFormObserver = function(t11, e11) {
        var r10 = this;
        try {
          var n10 = tb(function() {
            var n11, o11 = r10.assembleFormDetail(t11);
            (!t11.formDetail || o11 && (n11 = t11.formDetail, Object.keys((function t12(e12, r11) {
              var n12 = {};
              for (var o12 in e12) if (e12.hasOwnProperty(o12) && !r11.hasOwnProperty(o12)) n12[o12] = e12[o12];
              else if (e12.hasOwnProperty(o12) && r11.hasOwnProperty(o12) && e12[o12] !== r11[o12]) if ("object" == typeof e12[o12] && "object" == typeof r11[o12]) {
                var i10 = t12(e12[o12], r11[o12]);
                Object.keys(i10).length > 0 && (n12[o12] = i10);
              } else n12[o12] = e12[o12];
              for (var a10 in r11) r11.hasOwnProperty(a10) && !e12.hasOwnProperty(a10) && (n12[a10] = r11[a10]);
              return n12;
            })(o11, n11)).length > 0)) && (t11.formDetail = o11, e11.forEach(function(e12) {
              return e12.call(r10, t11.formDetail);
            }));
          }, 2e3, this);
          if (t11.el.parentNode) {
            var o10 = t11.el.parentNode;
            this.observer && this.observer.disconnect(), this.observer = new MutationObserver(n10), this.observer.observe(o10, { attributes: true, childList: true, subtree: true }), o10.addEventListener("click", n10, { capture: true });
          }
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: of, custom_enum: uj.FORM_OBSERVER_ERROR });
        }
      }, e10.detectFormElement = function() {
        try {
          var t11, e11, r10 = [0, 0, 0], n10 = (t11 = this.rules, (e11 = o2(t11 || oQ, document)).filter(function(t12) {
            return !e11.some(function(e12) {
              return e12.contains(t12) && e12 !== t12;
            });
          }));
          if (!n10) return [];
          var o10 = n10.map(function(t12) {
            return { el: t12, questions: [] };
          });
          return o10.forEach(function(t12) {
            var e12, n11, o11 = (e12 = t12.el, o2(oZ, e12)), i10 = /* @__PURE__ */ new Set([]);
            o11.forEach(function(e13) {
              var n12 = (function(t13, e14) {
                var r11 = o2(o$, t13);
                if (r11 && r11.length) return { els: r11, from: uK.CONTAIN };
                var n13 = t13.getAttribute("for");
                if (n13 && (r11 = o2(["input[id='" + n13 + "'],select[id='" + n13 + "'],textarea[id='" + n13 + "']"], e14))) return { els: r11, from: uK.ID };
                return false;
              })(e13, t12.el);
              if (n12) {
                var o12 = n12.els, a10 = n12.from, c10 = o12.filter(function(t13) {
                  return !o5(t13);
                }).map(function(t13) {
                  return i10.add(t13), { el: t13, from: a10 };
                });
                c10 && c10.length && (r10[a10] = 1, t12.questions.push({ el: e13, answers: c10 }));
              }
            }), (n11 = t12.el, o2(o$, n11)).filter(function(t13) {
              return !o5(t13);
            }).forEach(function(e13) {
              if (!i10.has(e13)) {
                r10[uK.SELECTOR] = 1;
                var n12, o12 = (n12 = t12.el, (function t13(e14) {
                  return null == e14 || e14.isSameNode(n12) ? n12 : o3(e14).length > 0 ? e14 : t13(e14.parentNode);
                })(e13.parentNode));
                t12.questions.push({ el: o12, answers: [{ el: e13, from: uK.SELECTOR }] });
              }
            });
          }), M(ue.CUSTOM_INFO, { custom_name: "form_detail_answer_from", custom_enum: r10.join("") }), o10;
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: of, custom_enum: uj.DETECT_FORM_ELEMENT_ERROR }), [];
        }
      }, e10.calculateQuestionFilledTime = function(t11) {
        var e11 = t11.el, r10 = t11.answers, n10 = ob(e11), o10 = r10.reduce(function(t12, e12) {
          var r11 = e12.el, n11 = r11.getAttribute("type");
          return n11 && o0.indexOf(n11.toLowerCase()) > -1 ? t12 + "," + r11.checked : t12 + "," + r11.value;
        }, "");
        this.answerMap[n10] || (this.answerMap[n10] = { defaultValue: o10, value: o10 });
        var i10 = this.answerMap[n10], a10 = i10.defaultValue, c10 = i10.filledTime;
        return (this.answerMap[n10].value = o10, a10 === o10) ? void delete this.answerMap[n10].filledTime : c10 || (this.answerMap[n10].filledTime = +/* @__PURE__ */ new Date());
      }, e10.assembleFormDetail = function(t11) {
        var e11 = this, r10 = t11.el, n10 = t11.questions;
        try {
          var o10 = { xpath: ob(r10), id: r10.id, name: o8(r10.getAttribute("name")), tag: r10.tagName.toLowerCase(), class_name: r10.className, questions: [], width: r10.offsetWidth, height: r10.offsetHeight, is_visible: o6(r10) };
          return o10.questions = n10.map(function(t12) {
            var r11 = t12.el, n11 = t12.answers, o11 = { xpath: ob(r11), id: r11.id, name: o8(o3(r11)), tag: r11.tagName.toLowerCase(), class_name: r11.className, filled_time: e11.calculateQuestionFilledTime(t12), answers: [], width: r11.offsetWidth, height: r11.offsetHeight, is_visible: o6(r11) };
            return n11.forEach(function(t13) {
              var e12 = t13.el, r12 = t13.from;
              e12 && "SELECT" === e12.tagName.toUpperCase() ? o11.answers = o11.answers.concat(Array.from(e12.querySelectorAll("option")).map(function(t14) {
                return { xpath: ob(t14), id: t14.id, name: o8(t14.value || t14.innerText), tag: t14.tagName.toLowerCase(), class_name: t14.className, from: r12, width: t14.offsetWidth, height: t14.offsetHeight, is_visible: o6(e12) };
              })) : o11.answers.push({ xpath: ob(e12), id: e12.id, name: o8(e12.getAttribute("name")), tag: e12.tagName.toLowerCase(), class_name: e12.className, input_type: e12.getAttribute("type"), placeholder: o8(e12.getAttribute("placeholder")), from: r12, width: e12.offsetWidth, height: e12.offsetHeight, is_visible: o6(e12) });
            }), o11;
          }), o10;
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: of, custom_enum: uj.ASSEMBLE_FORM_DETAIL_ERROR });
          return;
        }
      }, t10;
    })(), o9 = "::url", o7 = ["United States", "US", "Canada", "CA", "Australia", "AU", "Mexico", "MX", "Argentina", "AR", "Chile", "CL", "Colombia", "CO", "Fiji", "FJ", "Liberia", "LR", "Namibia", "NA", "New Zealand", "NZ", "Singapore", "SG", "Solomon Islands", "SB", "Suriname", "SR", "South Africa", "ZA", "Barbados", "BB", "Belize", "BZ", "Cuba", "CU", "Dominican Republic", "DO", "Guyana", "GY", "Jamaica", "JM", "Cayman Islands", "KY", "Trinidad and Tobago", "TT", "Tuvalu", "TV", "Zimbabwe", "ZW", "United Kingdom", "GB", "Egypt", "EG", "Falkland Islands", "FK", "Gibraltar", "GI", "Guernsey", "GG", "Isle of Man", "IM", "Jersey", "JE", "Lebanon", "LB", "Saint Helena", "SH", "Syria", "SY", "Sudan", "SD", "Japan", "JP", "China", "CN", "Japan", "JP", "CN", "South Korea", "KR", "Philippines", "PH", "Cuba", "CU", "Sweden", "SE", "Norway", "NO", "Denmark", "DK", "Iceland", "IS", "Costa Rica", "CR", "El Salvador", "SV", "Bolivia", "BO", "Venezuela", "VE", "Bahamas", "BS", "Brunei", "BN", "Ethiopia", "ET", "Eritrea", "ER", "Iran", "IR", "Oman", "OM", "Qatar", "QA", "Saudi Arabia", "SA", "Yemen", "YE", "Bulgaria", "BG", "Kyrgyzstan", "KG", "Central African CFA franc zone", "XAF", "West African CFA franc zone", "XOF"].map(function(t10) {
      return t10.toUpperCase();
    }), it = ["AED", "AFN", "ALL", "AMD", "ANG", "AOA", "ARS", "AUD", "AWG", "AZN", "BAM", "BBD", "BDT", "BGN", "BHD", "BIF", "BMD", "BND", "BOB", "BOV", "BRL", "BSD", "BTC", "BTN", "BWP", "BYN", "BYR", "BZD", "CAD", "CDF", "CHE", "CHF", "CHW", "CLF", "CLP", "CNH", "CNY", "COP", "COU", "CRC", "CUC", "CUP", "CVE", "CZK", "DJF", "DKK", "DOP", "DZD", "EEK", "EGP", "ERN", "ETB", "ETH", "EUR", "FJD", "FKP", "GBP", "GEL", "GGP", "GHC", "GHS", "GIP", "GMD", "GNF", "GTQ", "GYD", "HKD", "HNL", "HRK", "HTG", "HUF", "IDR", "ILS", "IMP", "INR", "IQD", "IRR", "ISK", "JEP", "JMD", "JOD", "JPY", "KES", "KGS", "KHR", "KMF", "KPW", "KRW", "KWD", "KYD", "KZT", "LAK", "LBP", "LKR", "LRD", "LSL", "LTC", "LTL", "LVL", "LYD", "MAD", "MDL", "MGA", "MKD", "MMK", "MNT", "MOP", "MRO", "MRU", "MUR", "MVR", "MWK", "MXN", "MXV", "MYR", "MZN", "NAD", "NGN", "NIO", "NOK", "NPR", "NZD", "OMR", "PAB", "PEN", "PGK", "PHP", "PKR", "PLN", "PYG", "QAR", "RMB", "RON", "RSD", "RUB", "RWF", "SAR", "SBD", "SCR", "SDG", "SEK", "SGD", "SHP", "SLL", "SOS", "SRD", "SSP", "STD", "STN", "SVC", "SYP", "SZL", "THB", "TJS", "TMT", "TND", "TOP", "TRL", "TRY", "TTD", "TVD", "TWD", "TZS", "UAH", "UGX", "USD", "UYI", "UYU", "UYW", "UZS", "VEF", "VES", "VND", "VUV", "WST", "XAF", "XBT", "XCD", "XOF", "XPF", "XSU", "XUA", "YER", "ZAR", "ZMW", "ZWD", "ZWL"];
    function ie(t10, e10) {
      var r10 = "undefined" != typeof Symbol && t10[Symbol.iterator] || t10["@@iterator"];
      if (r10) return (r10 = r10.call(t10)).next.bind(r10);
      if (Array.isArray(t10) || (r10 = (function(t11, e11) {
        if (t11) {
          if ("string" == typeof t11) return ir(t11, void 0);
          var r11 = Object.prototype.toString.call(t11).slice(8, -1);
          if ("Object" === r11 && t11.constructor && (r11 = t11.constructor.name), "Map" === r11 || "Set" === r11) return Array.from(t11);
          if ("Arguments" === r11 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r11)) return ir(t11, e11);
        }
      })(t10)) || e10 && t10 && "number" == typeof t10.length) {
        r10 && (t10 = r10);
        var n10 = 0;
        return function() {
          return n10 >= t10.length ? { done: true } : { done: false, value: t10[n10++] };
        };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function ir(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var io = ["firstidxpath", "absolutexpath", "threeleveltagclassxpath"], ii = ["modelxpath"], ia = function(t10, e10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var r10 = { taskName: window.ttq._pf_tn, functionName: "updateParameterInferenceData", start: performance.now() };
      } catch (t11) {
      }
      try {
        var n10 = t10.getPageInfo(), o10 = iv(n10.url, e10);
        n10.url.includes("checkout") && o10 && iE(o10, n10.url, e10), o10 && id(o10);
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData" });
      }
      try {
        window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10));
      } catch (t11) {
      }
    }, ic = function(t10) {
      try {
        var e10 = t10.plugins && t10.plugins.AutoConfig;
        return e10 && e10.vc_rules;
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "getVcRules" });
        return;
      }
    }, iu = function(t10) {
      try {
        var e10 = t10.plugins && t10.plugins.AutoConfig;
        return e10 && e10.pi_rules;
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "updatePIRulesData", custom_enum: "getPIRules" });
        return;
      }
    }, is = function(t10) {
      try {
        if (!t10) return null;
        for (var e10, r10 = ie(t10); !(e10 = r10()).done; ) {
          var n10 = e10.value;
          if (n10.parameter_enhancement) return n10.parameter_enhancement;
        }
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "getEnhancementRules" });
      }
      return null;
    }, il = function(t10) {
      var e10;
      try {
        if (!t10) return null;
        var r10 = null, n10 = document.evaluate(t10, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
        if (n10) {
          var o10 = (null == (e10 = n10.textContent) ? void 0 : e10.trim()) || null;
          o10 && (r10 = o10);
        }
        return r10;
      } catch (t11) {
        return j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "getEnhancementRuleDataByXPath" }), null;
      }
    }, ih = function(t10) {
      if (!t10) return null;
      var e10 = t10.split("|||").filter(function(t11) {
        return "" !== t11;
      });
      if (e10.length < 2) return null;
      var r10 = e10[0], n10 = e10[1], o10 = e10[2];
      return { pattern: r10, replacement: n10, flags: void 0 === o10 ? "" : o10 };
    }, ip = function(t10, e10) {
      if (!t10) return null;
      for (var r10, n10 = null, o10 = ie(e10); !(r10 = o10()).done && !(n10 = il(t10[r10.value])); ) ;
      if (!n10) return null;
      var i10 = n10, a10 = (null == t10 ? void 0 : t10.format_method) && ih(t10.format_method);
      if (a10) try {
        var c10 = a10.pattern, u10 = a10.replacement, s10 = a10.flags, l10 = new RegExp(c10, s10);
        i10 = n10.replace(l10, u10);
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "parseFormatMethod" });
      }
      var f10 = Object.assign({}, t10, { parameterOriValue: n10, parameterValue: i10 });
      return io.forEach(function(t11) {
        delete f10[t11];
      }), ii.forEach(function(t11) {
        delete f10[t11];
      }), f10;
    }, id = function(t10) {
      try {
        var e10 = is(t10);
        if (!e10) return null;
        var r10 = {};
        for (var n10 in e10) if (e10.hasOwnProperty(n10)) {
          var o10 = e10[n10];
          if (o10) {
            var i10 = void 0;
            (i10 = (i10 = ip(o10.helper_rule, io)) && i10.parameterValue ? i10 : ip(o10.model_rule, ii)) && (r10[n10] = Object.assign({}, i10), M(ue.CUSTOM_INFO, { custom_name: "updateParameterInferenceData", custom_enum: "enhancement_rule_result", extJSON: { message: JSON.stringify(o10) + "||" + JSON.stringify(i10) } }));
          }
        }
        return r10 && 0 !== Object.keys(r10).length && (ib(iT, r10), M(ue.CUSTOM_INFO, { custom_name: "updateParameterInferenceData", custom_enum: "enhancement_properties", extJSON: { message: "" + JSON.stringify(r10) } })), Object.keys(r10).length > 0 ? r10 : null;
      } catch (t11) {
        return j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "enhancement_parameter_inference" }), null;
      }
    }, iv = function(t10, e10) {
      var r10 = null;
      for (var n10 in e10) if (t10.includes(n10)) return e10[n10];
      return null;
    }, i_ = function(t10, e10) {
      var r10 = (function(t11, e11) {
        try {
          for (var r11, n11 = document.evaluate(t11, document, null, XPathResult.ORDERED_NODE_ITERATOR_TYPE, null), o10 = null; r11 = n11.iterateNext(); ) /\d/.test(r11.innerText) && (o10 = r11);
          if (!o10 && e11) for (var i10 = document.getElementsByClassName(e11), a10 = 0; a10 < i10.length; a10++) {
            var c10 = i10[a10];
            c10 instanceof HTMLElement && /\d/.test(c10.innerText) && (o10 = c10);
          }
          return o10;
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: "updateParameterInferenceData", custom_enum: "getLastElementWithNumber" }), null;
        }
      })(t10, e10), n10 = null == r10 ? void 0 : r10.textContent;
      return { priceNumberString: n10 ? (function(t11) {
        var e11 = t11.match(/(?:\d[\d\s,.]*\d|\d)/g);
        if (e11) {
          for (var r11, n11, o10, i10, a10 = e11[0], c10 = ie(e11); !(i10 = c10()).done; ) if (i10.value !== a10) return null;
          return r11 = a10.replace(/[\s,\.]/g, ""), n11 = Math.max(a10.lastIndexOf("."), a10.lastIndexOf(",")), o10 = false, -1 !== n11 && n11 >= a10.length - 3 && (o10 = true), o10 && (r11 = r11.slice(0, n11 - (a10.length - 1)) + "." + r11.slice(n11 - (a10.length - 1))), r11;
        }
        return null;
      })(n10) : null, textContent: n10 };
    }, im = function(t10) {
      if (!t10) return { currencyCode: null, currencyCodeFromeXpath: null };
      var e10, r10 = null == (e10 = document.evaluate(t10, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue) ? void 0 : e10.textContent, n10 = ((null == r10 ? void 0 : r10.trim()) ? it.includes(r10.toUpperCase().trim()) : null) ? null == r10 ? void 0 : r10.toUpperCase().trim() : null;
      return { currencyCode: r10, currencyCodeFromeXpath: n10 };
    }, ig = function(t10) {
      if (!t10) return { countryCode: null, countryCodeFromXpath: null };
      var e10, r10 = null == (e10 = document.evaluate(t10, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue) ? void 0 : e10.textContent, n10 = ((null == r10 ? void 0 : r10.trim()) ? o7.includes(r10.toUpperCase().trim()) : null) ? null == r10 ? void 0 : r10.toUpperCase().trim() : null;
      return { countryCode: r10, countryCodeFromXpath: n10 };
    }, iy = function(t10) {
      try {
        var e10 = new URL(t10).hostname.split(".");
        for (var r10 in e10) if (o7.includes(e10[r10].toUpperCase())) return e10[r10].toUpperCase();
      } catch (t11) {
      }
      return null;
    }, iE = function(t10, e10, r10) {
      try {
        if (t10) for (var n10, o10 = ie(t10); !(n10 = o10()).done; ) {
          var i10 = n10.value;
          if (i10.valueXpath && i10.currency && i10.currency.val) {
            var a10 = i10.currency.val, c10 = i_(i10.valueXpath, i10.currency.val), u10 = c10.textContent, s10 = c10.priceNumberString;
            if (s10 && u10) {
              var l10 = im(i10.currency.xpath), f10 = l10.currencyCode, h2 = l10.currencyCodeFromeXpath;
              f10 && M(ue.CUSTOM_INFO, { custom_name: "auto_value_currency_currency_code_form_xpath", extJSON: { url: e10, currencyCode: f10, vcConfig: r10 } });
              var p2 = ig(i10.countryCodeXpath), d2 = p2.countryCode, v2 = p2.countryCodeFromXpath;
              d2 && M(ue.CUSTOM_INFO, { custom_name: "auto_value_currency_country_form_xpath", extJSON: { url: e10, country: d2, vcConfig: r10 } });
              var _2 = { value: s10, currency: h2 || a10, ori_value: u10, rule_key: i10.rule_key, country_code: v2 };
              return v2 || (_2.country_code = iy(e10)), M(ue.CUSTOM_INFO, { custom_name: "auto_value_currency_update_info", extJSON: { url: e10, autoProperties: _2, vcConfig: r10 } }), ib(iI, _2), _2;
            }
          }
        }
        return null;
      } catch (t11) {
        return j(ue.CUSTOM_ERROR, t11, { custom_name: "updateParameterInferenceData", custom_enum: "updateAutoVCData" }), null;
      }
    }, ib = function(t10, e10) {
      try {
        sessionStorage.setItem(t10, JSON.stringify(e10));
      } catch (t11) {
      }
    }, iw = function(t10) {
      try {
        var e10 = sessionStorage.getItem(t10);
        return e10 ? JSON.parse(e10) : null;
      } catch (t11) {
        return null;
      }
    }, iO = function(t10) {
      try {
        sessionStorage.removeItem(t10);
      } catch (t11) {
      }
    }, iI = "value_currency_rule", iT = "parameter_inference_rule";
    (cz = uW || (uW = {})).FirstIdXPath = "firstIdXPath", cz.AbsoluteXPath = "absoluteXPath", cz.ThreeLeveltagClassXPath = "threeLeveltagClassXPath", (cQ = uY || (uY = {})).InsightsHelper = "insights_helper", cQ.AiAgent = "ai_agent", (cZ = uJ || (uJ = {})).DomXpath = "dom_xpath", cZ.UrlPath = "url_path", cZ.UrlQuery = "url_query", (c$ = uX || (uX = {})).Query = "query", c$.Path = "path", (uz || (uz = {})).Segment = "segment";
    var iS = [uW.FirstIdXPath, uW.AbsoluteXPath, uW.ThreeLeveltagClassXPath], iR = "pi_rules", iN = [uY.InsightsHelper, uY.AiAgent], iL = function(t10) {
      var e10;
      return !(!t10 || "object" != typeof t10 || Array.isArray(t10)) && "string" == typeof t10.xpath_key && ((e10 = t10.xpath_key) === uW.FirstIdXPath || e10 === uW.AbsoluteXPath || e10 === uW.ThreeLeveltagClassXPath) && "string" == typeof t10.xpath;
    }, iA = function(t10) {
      try {
        var e10 = JSON.parse(t10);
        if (!Array.isArray(e10)) return j(ue.CUSTOM_ERROR, Error("pi_rules dom_xpath rule_detail is not array"), { custom_name: iR, custom_enum: "normalize_dom_xpath_rule_detail_invalid" }), [];
        return e10.filter(iL);
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: iR, custom_enum: "normalize_dom_xpath_rule_detail" });
      }
      return [];
    }, ix = function(t10, e10) {
      for (var r10 in e10) if (Object.prototype.hasOwnProperty.call(e10, r10) && t10.includes(r10)) return e10[r10];
      return null;
    }, iP = function(t10) {
      var e10 = iA(t10);
      if (!e10.length) return null;
      for (var r10 = 0; r10 < iS.length; r10++) {
        var n10 = (function() {
          var t11 = iS[r10], n11 = e10.find(function(e11) {
            return e11.xpath_key === t11;
          });
          if (!n11) return "continue";
          var o10 = il(n11.xpath);
          if (o10) return { v: o10 };
        })();
        if ("continue" !== n10 && "object" == typeof n10) return n10.v;
      }
      return null;
    }, iC = function(t10) {
      try {
        var e10 = JSON.parse(t10);
        if (!(!(!e10 || "object" != typeof e10 || Array.isArray(e10)) && (e10.component === uX.Query || e10.component === uX.Path))) return j(ue.CUSTOM_ERROR, Error("pi_rules url_path rule_detail is invalid"), { custom_name: iR, custom_enum: "normalize_url_path_rule_detail_invalid" }), null;
        return e10;
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: iR, custom_enum: "normalize_url_path_rule_detail" });
      }
      return null;
    }, ik = function(t10) {
      try {
        var e10 = JSON.parse(t10);
        if (!(!(!e10 || "object" != typeof e10 || Array.isArray(e10)) && e10.component === uX.Query)) return j(ue.CUSTOM_ERROR, Error("pi_rules url_query rule_detail is invalid"), { custom_name: iR, custom_enum: "normalize_url_query_rule_detail_invalid" }), null;
        return e10;
      } catch (t11) {
        j(ue.CUSTOM_ERROR, t11, { custom_name: iR, custom_enum: "normalize_url_query_rule_detail" });
      }
      return null;
    }, iD = function(t10, e10) {
      try {
        if (e10.component === uX.Query) {
          if (!e10.key) return null;
          var r10 = new URL(t10).searchParams.get(e10.key);
          return r10 && r10.length > 0 ? r10 : null;
        }
        if (e10.component === uX.Path && e10.mode === uz.Segment) {
          if (!e10.trigger || "number" != typeof e10.parameter_value) return null;
          var n10 = new URL(t10).pathname.split("/").filter(function(t11) {
            return t11.length > 0;
          }), o10 = e10.trigger, i10 = e10.parameter_value;
          if (o10.index < 0 || o10.index >= n10.length || n10[o10.index] !== o10.key_word || i10 < 0 || i10 >= n10.length) return null;
          return n10[i10];
        }
        return null;
      } catch (t11) {
        return null;
      }
    }, iM = function(t10, e10) {
      for (var r10 = 0; r10 < iN.length; r10++) {
        var n10 = e10[iN[r10]];
        if (n10) {
          var o10 = null;
          if (n10.rule_object_type === uJ.DomXpath) o10 = iP(n10.rule_detail);
          else if (n10.rule_object_type === uJ.UrlPath) {
            var i10 = iC(n10.rule_detail);
            if (!i10) continue;
            o10 = iD(t10, i10);
          } else {
            if (n10.rule_object_type !== uJ.UrlQuery) continue;
            var a10 = ik(n10.rule_detail);
            if (!a10) continue;
            o10 = iD(t10, a10);
          }
          if (o10) return { url: t10, parameterValue: o10, parameterOriValue: o10, rule_id: n10.rule_id, rule_version: n10.rule_version, accuracy: n10.accuracy };
        }
      }
      return null;
    }, ij = function(t10, e10) {
      try {
        var r10 = t10.getPageInfo(), n10 = ix(r10.url, e10);
        if (!n10) return null;
        var o10 = {}, i10 = n10.dom_xpath;
        if (i10 && "object" == typeof i10) for (var a10 = 0, c10 = Object.keys(i10); a10 < c10.length; a10++) {
          var u10 = c10[a10], s10 = i10[u10];
          if (s10) {
            var l10 = iM(r10.url, s10);
            l10 && (o10[u10] = l10);
          }
        }
        var f10 = n10.url_path;
        if (f10 && "object" == typeof f10) for (var h2 = 0, p2 = Object.keys(f10); h2 < p2.length; h2++) {
          var d2 = p2[h2], v2 = f10[d2];
          if (v2) {
            var _2 = iM(r10.url, v2);
            _2 && (o10[d2 + o9] = _2);
          }
        }
        var m2 = n10.url_query;
        if (m2 && "object" == typeof m2) for (var g2 = 0, y2 = Object.keys(m2); g2 < y2.length; g2++) {
          var E2 = y2[g2], b2 = m2[E2];
          if (b2) {
            var w2 = iM(r10.url, b2);
            w2 && (o10[E2 + o9] = w2);
          }
        }
        var O2 = Object.keys(o10).length > 0;
        return O2 && (ib(iT, o10), M(ue.CUSTOM_INFO, { custom_name: iR, custom_enum: "pi_results", extJSON: { message: JSON.stringify(o10) } })), O2 ? o10 : null;
      } catch (t11) {
        return j(ue.CUSTOM_ERROR, t11, { custom_name: iR, custom_enum: "update_pi_rules_data" }), null;
      }
    }, iF = [uH.CLICK, uH.SCROLL], iU = (function() {
      function t10(t11) {
        var e11 = this;
        this.handlerArray = t11, iF.forEach(function(t12) {
          window.addEventListener(t12.toLowerCase(), tb(function() {
            e11.interactionHandler(t12);
          }, 2e3, e11), { capture: true, passive: true });
        });
      }
      var e10 = t10.prototype;
      return e10.iterateHandlerArray = function(t11) {
        this.handlerArray.forEach(function(e11) {
          return e11(t11);
        });
      }, e10.interactionHandler = function(t11) {
        var e11 = this;
        this.timeoutId && clearTimeout(this.timeoutId), this.iterateHandlerArray(t11), this.timeoutId = setTimeout(function() {
          e11.iterateHandlerArray(t11);
        }, 2e3);
      }, t10;
    })(), iG = (function() {
      function t10() {
        this.history = {};
      }
      var e10 = t10.prototype;
      return e10.hasReport = function(t11, e11, r10) {
        var n10 = this.genHistoryKey(t11, e11);
        return this.history[n10] && this.history[n10].indexOf(r10) > -1;
      }, e10.addHistory = function(t11, e11, r10) {
        var n10 = this.genHistoryKey(t11, e11);
        this.history[n10] || (this.history[n10] = []), this.history[n10].push(r10);
      }, e10.clearHistory = function() {
        this.history = {};
      }, e10.genHistoryKey = function(t11, e11) {
        return t11 + ":" + e11;
      }, t10;
    })();
    function iH() {
      iH = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function iV(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function iq(t10) {
      return function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            iV(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            iV(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      };
    }
    var iB = (function() {
      function t10(t11, e11, r11, n10) {
        this.context = t11, this.reportHistory = new iG(), this.reporters = e11, this.reportService = r11, this.ttqOptions = n10;
      }
      var e10, r10 = t10.prototype;
      return r10.report = function(t11, e11, r11) {
        var n10 = this, o10 = rP(uS.AUTO_CONFIG), i10 = r11 ? this.getReportPixelList(r11, e11) : this.reporters.filter(function(t12) {
          return oO(t12);
        }), a10 = this.assemblyReportData(t11, e11, i10);
        a10 && o10 && this.reportService.reportPreTasks.then(function() {
          n10.reportService.report(o10, a10, uN.defaultReport, uL.P0);
        });
      }, e10 = iq(iH().mark(function t11(e11, r11, n10) {
        var o10, i10, a10 = this;
        return iH().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (void 0 === n10 && (n10 = "report"), o10 = JSON.parse(JSON.stringify(r11)), i10 = function(t13) {
                return !!t13 && t13.getReporterId() === e11 && !!oO(t13);
              }, this.reporters.some(function(t13) {
                return i10(t13);
              })) {
                t12.next = 5;
                break;
              }
              return t12.abrupt("return", "pixel_unavailable");
            case 5:
              return t12.abrupt("return", this.reportService.reportPreTasks.then(iq(iH().mark(function t13() {
                var r12, c10, u10;
                return iH().wrap(function(t14) {
                  for (; ; ) switch (t14.prev = t14.next) {
                    case 0:
                      if (r12 = a10.reporters.find(function(t15) {
                        return i10(t15);
                      })) {
                        t14.next = 3;
                        break;
                      }
                      return t14.abrupt("return", "pixel_unavailable");
                    case 3:
                      if (c10 = a10.assemblyReportData(uF.EX, o10, [r12])) {
                        t14.next = 6;
                        break;
                      }
                      return t14.abrupt("return", "pixel_unavailable");
                    case 6:
                      if ("report" !== n10 && M(ue.CUSTOM_INFO, { pixelCode: e11, custom_name: "smart_pixel_ex_preview", extJSON: { message: JSON.stringify({ action: c10.action, event_id: c10.event_id, message_id: c10.message_id, auto_collected_properties: c10.auto_collected_properties, context: { pixel: c10.context.pixel } }) } }), "monitor" !== n10) {
                        t14.next = 9;
                        break;
                      }
                      return t14.abrupt("return", "monitor_only");
                    case 9:
                      if (u10 = rP(uS.AUTO_CONFIG)) {
                        t14.next = 12;
                        break;
                      }
                      throw Error("AutoConfig report URL is unavailable");
                    case 12:
                      return t14.next = 14, a10.reportService.report(u10, c10, uN.defaultReport, uL.P0);
                    case 14:
                      return t14.abrupt("return", "submitted");
                    case 15:
                    case "end":
                      return t14.stop();
                  }
                }, t13);
              }))));
            case 6:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), r10.reportEx = function(t11, r11, n10) {
        return e10.apply(this, arguments);
      }, r10.clearHistory = function() {
        this.reportHistory.clearHistory();
      }, r10.getReportPixelList = function(t11, e11) {
        var r11 = this, n10 = JSON.stringify(Object.assign({}, e11, { page_trigger: void 0 }));
        return this.reporters.filter(function(e12) {
          return !!oO(e12) && oI(e12, t11);
        }).filter(function(e12) {
          var o10 = e12.getReporterId();
          return !([uU.AUTO_COLLECTION, uU.AUTO_FORM].indexOf(t11) > -1 && r11.reportHistory.hasReport(t11, o10, n10)) && (r11.reportHistory.addHistory(t11, o10, n10), e12);
        });
      }, r10.getCookieBasedSessions = function(t11) {
        var e11 = [], r11 = ri(document.cookie), n10 = t11.filter(function(t12) {
          var e12, r12;
          return !!(null == (e12 = null == t12 ? void 0 : t12.reporterInfo) ? void 0 : e12.firstPartyCookieEnabled) && (null == (r12 = null == t12 ? void 0 : t12.reporterInfo) ? void 0 : r12.csidEnabled) !== false;
        });
        if (0 === n10.length) return e11;
        var o10 = this.context.setPageCookieBasedSession(r11[""]);
        return n10.forEach(function(t12) {
          var n11 = t12.getReporterId(), i10 = t12.setCookieBasedSession(r11[n11]);
          e11.push(ru(i10, o10, n11));
        }), e11;
      }, r10.assemblyReportData = function(t11, e11, r11) {
        if (0 !== r11.length) {
          var n10, o10, i10, a10 = r11.map(function(t12) {
            return t12.getReporterId();
          }), c10 = this.context.getPageSign(), u10 = (null == (o10 = null == (n10 = this.ttqOptions) ? void 0 : n10.cookieBasedSessionConfig) ? void 0 : o10.enable) ? this.getCookieBasedSessions(r11) : [], s10 = r11[0], l10 = s10.assemblyData(s10.getReporterId(), "", {}, {}, uS.AUTO_CONFIG);
          return delete l10.event, l10.action = t11, l10.auto_collected_properties = e11, l10.context.pixel || (l10.context.pixel = {}), l10.context.pixel.code = a10[0], l10.context.pixel.codes = a10.join("|"), l10.context.index = null == (i10 = c10.pageIndex) ? void 0 : i10.index, l10.context.session_id = c10.sessionId, l10.context.pageview_id = tr(this.context.getPageViewId(), s10.reporterInfo.loadId, "::"), l10.context.sessions = u10, l10.message_id = l10.message_id.replace(/-[^-]*$/, ""), l10;
        }
      }, t10;
    })(), iK = ["form", '[id*="form" i]', '[class*="form" i]', '[id*="lead" i]', '[class*="lead" i]', '[id*="contact" i]', '[class*="contact" i]'], iW = ["input[type=submit]", "button[type=submit]"], iY = /submit|send|apply|contact|lead/i, iJ = /mail/i, iX = /phone|mobile|tel/i, iz = /search/i, iQ = /password/i, iZ = { FIELD_ACTIVATION: "field_activation", FIELD_EXTRA: "field_extra", SUBMIT_STRONG: "submit_strong", SUBMIT_WEAK: "submit_weak", NATIVE_FORM: "native_form", EMAIL: "email", PHONE: "phone", VISIBLE: "visible", STRONG_FORM_PASSWORD: "strong_form_password", WEAK_FORM_PASSWORD: "weak_form_password", STRONG_FORM_SEARCH: "strong_form_search", WEAK_FORM_SEARCH: "weak_form_search", ZERO_SIZE: "zero_size", ZERO_FIELD: "zero_field" }, i$ = ((uQ = {})[iZ.FIELD_ACTIVATION] = 4, uQ[iZ.FIELD_EXTRA] = 2, uQ[iZ.SUBMIT_STRONG] = 5, uQ[iZ.SUBMIT_WEAK] = 2, uQ[iZ.NATIVE_FORM] = 5, uQ[iZ.EMAIL] = 12, uQ[iZ.PHONE] = 12, uQ[iZ.VISIBLE] = 5, uQ[iZ.STRONG_FORM_SEARCH] = -15, uQ[iZ.WEAK_FORM_SEARCH] = -50, uQ[iZ.ZERO_SIZE] = -50, uQ[iZ.ZERO_FIELD] = -30, uQ[iZ.WEAK_FORM_PASSWORD] = -30, uQ[iZ.STRONG_FORM_PASSWORD] = -15, uQ), i0 = { FORM_VISIBLE: "form_visible", START_FILL_FORM: "start_fill_form", KEY_FIELD_FILL: "key_field_fill" }, i1 = ((uZ = {})[i0.FORM_VISIBLE] = uH.FORM_VISIBLE, uZ[i0.START_FILL_FORM] = uH.START_FILL_FORM, uZ[i0.KEY_FIELD_FILL] = uH.KEY_FIELD_FILL, uZ), i2 = "form_funnel", i3 = "default_id";
    function i6(t10) {
      return "form" === t10.tagName.toLowerCase();
    }
    function i5(t10) {
      return t10.querySelectorAll('input:not([type="hidden"]), textarea, select').length;
    }
    function i8(t10) {
      try {
        if (false === t10.isTrusted) return false;
        return t10.composedPath().some(function(t11) {
          if (!(t11 instanceof HTMLElement)) return false;
          var e10 = t11.tagName;
          return !!("INPUT" === e10 || "TEXTAREA" === e10 || "SELECT" === e10 || "BUTTON" === e10 || "A" === e10 && /btn|submit|apply/i.test(t11.className)) || "LABEL" === e10 || "button" === t11.getAttribute("role");
        });
      } catch (t11) {
        return false;
      }
    }
    (c0 = u$ || (u$ = {})).INIT = "init", c0.CLICK = "click", c0.SCROLL = "scroll";
    var i4 = (function() {
      function t10(t11, e11, r10) {
        this.visibleReported = false, this.firstInteractReported = false, this.keyInputInteractReported = { phone: false, email: false }, this.formId = t11, this.root = e11, this.onEvent = r10;
      }
      var e10 = t10.prototype;
      return e10.updateRoot = function(t11) {
        this.root = t11;
      }, e10.destroy = function() {
        this.visibleTimer && clearTimeout(this.visibleTimer);
      }, e10.handleScroll = function() {
        return this.checkVisible(u$.SCROLL), true;
      }, e10.handleClick = function(t11) {
        try {
          var e11 = t11.composedPath().filter(function(t12) {
            return t12 instanceof HTMLElement;
          });
          if (!e11.includes(this.root)) return false;
          return this.checkVisible(u$.CLICK), this.handleFirstInteract(t11), this.handleInputInteract(e11), true;
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "handle_click", extJSON: { message: this.formId + "|" + k() } }), false;
        }
      }, e10.checkVisible = function(t11) {
        var e11 = this;
        try {
          if (this.visibleReported || !this.isInViewport()) return;
          if (t11 === u$.CLICK) return void this.reportVisible();
          if (this.visibleTimer) return;
          this.visibleTimer = setTimeout(function() {
            try {
              e11.visibleTimer = void 0, !e11.visibleReported && e11.isInViewport() && e11.reportVisible();
            } catch (t12) {
            }
          }, 500);
        } catch (e12) {
          j(ue.CUSTOM_ERROR, e12, { custom_name: i2, custom_enum: "check_visible", extJSON: { message: t11 + "|" + this.formId + "|" + k() } });
        }
      }, e10.reportVisible = function() {
        this.visibleReported || (this.visibleReported = true, this.onEvent(i0.FORM_VISIBLE));
      }, e10.handleFirstInteract = function(t11) {
        try {
          if (this.firstInteractReported || !i8(t11)) return;
          this.firstInteractReported = true, this.onEvent(i0.START_FILL_FORM);
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: i0.START_FILL_FORM, extJSON: { message: this.formId + "|" + k() } });
        }
      }, e10.handleInputInteract = function(t11) {
        try {
          if (this.keyInputInteractReported.phone && this.keyInputInteractReported.email) return;
          var e11 = null;
          if (!(e11 = t11.find(function(t12) {
            return t12 instanceof HTMLInputElement || t12 instanceof HTMLTextAreaElement;
          }) || null)) {
            var r10 = t11.find(function(t12) {
              return t12 instanceof HTMLLabelElement;
            });
            r10 && (r10.htmlFor && (e11 = document.getElementById(r10.htmlFor)), e11 || (e11 = r10.querySelector("input,textarea")));
          }
          if (!e11) {
            var n10 = document.activeElement;
            (n10 instanceof HTMLInputElement || n10 instanceof HTMLTextAreaElement) && this.root.contains(n10) && (e11 = n10);
          }
          if (!e11) return;
          var o10 = [e11.name, e11.id, e11.placeholder, e11.type, e11.title, e11.className, e11.getAttribute("aria-label")].filter(Boolean).join(" "), i10 = null;
          if ("email" === e11.type || /mail/i.test(o10) ? i10 = "email" : ("tel" === e11.type || /phone|mobile/i.test(o10)) && (i10 = "phone"), !i10) return;
          this.keyInputInteractReported[i10] || (this.keyInputInteractReported[i10] = true, this.onEvent(i0.KEY_FIELD_FILL, i10));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: i0.KEY_FIELD_FILL, extJSON: { message: this.formId + "|" + k() } });
        }
      }, e10.isInViewport = function() {
        var t11 = this.root.getBoundingClientRect();
        return t11.width > 0 && t11.height > 0 && t11.bottom > 0 && t11.right > 0 && t11.top < window.innerHeight && t11.left < window.innerWidth;
      }, t10;
    })(), i9 = (function() {
      function t10() {
        this.weakMap = /* @__PURE__ */ new WeakMap(), this.fingerprintMap = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map(), this.beginFormIdSeed = 0;
      }
      var e10 = t10.prototype;
      return e10.resolve = function(t11) {
        var e11 = this.weakMap.get(t11);
        if (e11) return e11;
        var r10 = this.computeFingerprint(t11), n10 = this.fingerprintMap.get(r10);
        if (n10) return this.weakMap.set(t11, n10), n10;
        var o10 = this.generateFormId();
        return this.weakMap.set(t11, o10), this.fingerprintMap.set(r10, o10), o10;
      }, e10.computeFingerprint = function(t11) {
        try {
          var e11 = t11.getBoundingClientRect(), r10 = [Math.round(e11.top / 20), Math.round(e11.left / 20), Math.round(e11.width / 20), Math.round(e11.height / 20)].join("_"), n10 = t11.querySelectorAll("input,textarea,select"), o10 = {};
          n10.forEach(function(t12) {
            var e12 = t12.tagName.toLowerCase();
            o10[e12] = (o10[e12] || 0) + 1;
          });
          for (var i10 = Object.entries(o10).sort().map(function(t12) {
            var e12 = t12[0], r11 = t12[1];
            return e12 + ":" + r11;
          }).join("|"), a10 = 0, c10 = t11; c10; ) a10++, c10 = c10.parentElement;
          return [t11.tagName, r10, i10, Math.floor(a10 / 3)].join("::");
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "resolver_computerFingerprint" }), i3;
        }
      }, e10.generateFormId = function() {
        return "form_" + ++this.beginFormIdSeed;
      }, t10;
    })();
    function i7(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var at = (function() {
      function t10(t11, e11) {
        this.TOP_K = 0, this.MIN_SCORE_THRESHOLD = 0, this.TOP_K = t11, this.MIN_SCORE_THRESHOLD = e11;
      }
      var e10 = t10.prototype;
      return e10.score = function(t11) {
        var e11 = this;
        try {
          return t11.map(function(t12) {
            return e11.scoreSingle(t12);
          }).filter(function(t12) {
            return t12.score >= e11.MIN_SCORE_THRESHOLD;
          }).sort(function(t12, e12) {
            return e12.score - t12.score;
          }).slice(0, this.TOP_K);
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "scorer_score" }), [];
        }
      }, e10.scoreSingle = function(t11) {
        try {
          var e11 = this.extractFeatures(t11), r10 = this.calculateScore(e11);
          return { el: t11, score: r10, breakdown: e11 };
        } catch (e12) {
          return j(ue.CUSTOM_ERROR, e12, { custom_name: i2, custom_enum: "scorer_scoreSingle", extJSON: { message: (t11 ? null == t11 ? void 0 : t11.className : "") + "|" + (t11 ? null == t11 ? void 0 : t11.id : "") } }), { score: 0, el: t11, breakdown: null };
        }
      }, e10.extractFeatures = function(t11) {
        var e11 = Array.from(t11.querySelectorAll("input,select,textarea")).filter(function(t12) {
          return t12 && (null == t12 ? void 0 : t12.type) !== "hidden" && !(null == t12 ? void 0 : t12.disabled);
        }), r10 = t11.getBoundingClientRect();
        return { fieldCount: e11.length, submiButtontLevel: this.detectSubmit(t11), hasEmail: this.detectEmail(e11), hasPhone: this.detectPhone(e11), hasPassword: e11.some(function(t12) {
          return "password" === t12.type || iQ.test(t12.className || "");
        }), hasSearch: e11.some(function(t12) {
          return "search" === t12.type || iz.test(t12.className || "");
        }), isForm: "FORM" === t11.tagName, visible: r10.width > 50 && r10.height > 50, zeroSize: 0 === r10.width || 0 === r10.height, scoreMap: {} };
      }, e10.calculateScore = function(t11) {
        try {
          var e11 = 0, r10 = function(r11, n11) {
            0 !== n11 && (t11.scoreMap[r11] = n11), e11 += n11;
          };
          if (t11.fieldCount >= 1) {
            r10(iZ.FIELD_ACTIVATION, i$[iZ.FIELD_ACTIVATION]);
            var n10 = Math.min(t11.fieldCount - 1, 2);
            n10 > 0 && r10(iZ.FIELD_EXTRA, n10 * i$[iZ.FIELD_EXTRA]);
          } else r10(iZ.ZERO_FIELD, i$[iZ.ZERO_FIELD]);
          return "strong" === t11.submiButtontLevel ? r10(iZ.SUBMIT_STRONG, i$[iZ.SUBMIT_STRONG]) : "weak" === t11.submiButtontLevel && r10(iZ.SUBMIT_WEAK, i$[iZ.SUBMIT_WEAK]), t11.isForm && r10(iZ.NATIVE_FORM, i$[iZ.NATIVE_FORM]), t11.hasEmail && r10(iZ.EMAIL, i$[iZ.EMAIL]), t11.hasPhone && r10(iZ.PHONE, i$[iZ.PHONE]), t11.visible && r10(iZ.VISIBLE, i$[iZ.VISIBLE]), t11.zeroSize && r10(iZ.ZERO_SIZE, i$[iZ.ZERO_SIZE]), t11.hasPassword && t11.hasPhone ? r10(iZ.STRONG_FORM_PASSWORD, i$[iZ.STRONG_FORM_PASSWORD]) : t11.hasPassword && r10(iZ.WEAK_FORM_PASSWORD, i$[iZ.WEAK_FORM_PASSWORD]), t11.hasSearch && t11.hasPhone ? r10(iZ.STRONG_FORM_SEARCH, i$[iZ.STRONG_FORM_SEARCH]) : t11.hasSearch && r10(iZ.WEAK_FORM_SEARCH, i$[iZ.WEAK_FORM_SEARCH]), e11;
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "scorer_calculateScore" }), 0;
        }
      }, e10.detectSubmit = function(t11) {
        for (var e11, r10 = (function(t12, e12) {
          var r11 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
          if (r11) return (r11 = r11.call(t12)).next.bind(r11);
          if (Array.isArray(t12) || (r11 = (function(t13, e13) {
            if (t13) {
              if ("string" == typeof t13) return i7(t13, void 0);
              var r12 = Object.prototype.toString.call(t13).slice(8, -1);
              if ("Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12) return Array.from(t13);
              if ("Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12)) return i7(t13, e13);
            }
          })(t12))) {
            r11 && (t12 = r11);
            var n11 = 0;
            return function() {
              return n11 >= t12.length ? { done: true } : { done: false, value: t12[n11++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(iW); !(e11 = r10()).done; ) {
          var n10 = e11.value;
          if (t11.querySelector(n10)) return "strong";
        }
        for (var o10 = Array.from(t11.querySelectorAll("button,a,[role=button]")), i10 = 0; i10 < o10.length; i10++) {
          var a10 = o10[i10], c10 = ((null == a10 ? void 0 : a10.textContent) || "").toLowerCase(), u10 = ((a10.id || "") + " " + (a10.className || "")).toLowerCase();
          if (iY.test(c10 + u10)) return "strong";
        }
        return o10.length > 0 ? "weak" : "none";
      }, e10.detectEmail = function(t11) {
        return t11.some(function(t12) {
          return "email" === t12.type || iJ.test((t12.name || "") + (t12.id || "") + (t12.placeholder || "") + ((null == t12 ? void 0 : t12.className) || ""));
        });
      }, e10.detectPhone = function(t11) {
        return t11.some(function(t12) {
          return "tel" === t12.type || iX.test((t12.name || "") + (t12.id || "") + (t12.placeholder || "") + ((null == t12 ? void 0 : t12.className) || ""));
        });
      }, t10;
    })(), ae = (function() {
      function t10() {
      }
      var e10 = t10.prototype;
      return e10.scan = function() {
        try {
          var t11 = [], e11 = this.getExplicitRoots();
          if (t11.push.apply(t11, e11), 0 === t11.length) {
            var r10 = this.getFallbackRoots();
            t11.push.apply(t11, r10);
          }
          return this.normalizeRoots(t11);
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "scanner_scan" }), [];
        }
      }, e10.getExplicitRoots = function() {
        try {
          var t11 = /* @__PURE__ */ new Set();
          return iK.forEach(function(e11) {
            try {
              var r10 = document.querySelectorAll(e11);
              r10.length <= 100 && r10.forEach(function(e12) {
                t11.add(e12);
              });
            } catch (t12) {
            }
          }), Array.from(t11);
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "scanner_get_explicit_roots" }), [];
        }
      }, e10.getFallbackRoots = function() {
        return [];
      }, e10.normalizeRoots = function(t11) {
        if (!t11.length) return [];
        var e11 = this.filterRootCandidates(t11);
        if (e11.length <= 1) return e11;
        var r10 = /* @__PURE__ */ new Set();
        return this.resolveContainment(e11, r10), e11.filter(function(t12) {
          return !r10.has(t12);
        });
      }, e10.filterRootCandidates = function(t11) {
        return t11.filter(function(t12) {
          try {
            return ["FORM", "DIV", "SECTION", "ARTICLE", "ASIDE", "MAIN", "NAV", "HEADER", "FOOTER"].includes(t12.tagName);
          } catch (t13) {
            return false;
          }
        });
      }, e10.resolveContainment = function(t11, e11) {
        try {
          for (var r10 = 0; r10 < t11.length; r10++) {
            var n10 = t11[r10];
            if (!e11.has(n10)) for (var o10 = 0; o10 < t11.length; o10++) {
              if (r10 !== o10) {
                var i10 = t11[o10];
                !e11.has(i10) && n10.contains(i10) && (this.resolveFormPriority(n10, i10, e11) || this.resolveFieldAggregation(n10, i10, e11));
              }
            }
          }
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "scanner_resolve_containment" });
        }
      }, e10.resolveFormPriority = function(t11, e11, r10) {
        var n10 = i6(t11), o10 = i6(e11);
        return o10 && !n10 ? (r10.add(t11), true) : !!n10 && !o10 && (r10.add(e11), true);
      }, e10.resolveFieldAggregation = function(t11, e11, r10) {
        if (!(i6(t11) || i6(e11))) {
          var n10 = i5(t11), o10 = i5(e11);
          if (n10 === o10) return void r10.add(t11);
          n10 > o10 && r10.add(e11);
        }
      }, t10;
    })();
    function ar(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var an = (function() {
      function t10(t11) {
        this.interactors = {}, this.hasReportPerformance = false, this.scanner = new ae(), this.scorer = new at(3, 18), this.identity = new i9(), this.reportLeadFunnelEvent = t11, this.init();
      }
      var e10 = t10.prototype;
      return e10.init = function() {
        this.subscribeEvents(), this.refreshForms(u$.INIT), this.dispatchVisible(u$.INIT);
      }, e10.subscribeEvents = function() {
        var t11 = this;
        en(u_.CLICK, function(e11) {
          return t11.handleClick(e11);
        }, { throttle: true, interval: 500 }), en(u_.SCROLL, function() {
          return t11.handleScroll();
        }, { throttle: true, interval: 1e3, trailing: true }), en(ug.URL_CHANGE, function() {
          t11.refreshForms(u$.INIT), t11.dispatchVisible(u$.INIT);
        }, { throttle: true, interval: 500 }), en(ug.LCP, function() {
          t11.refreshForms(u$.INIT);
        }, {});
      }, e10.handleScroll = function() {
        var t11 = this;
        Object.keys(this.interactors).forEach(function(e11) {
          t11.interactors[e11].handleScroll();
        });
      }, e10.handleClick = function(t11) {
        var e11 = this;
        false !== t11.isTrusted && (true === i8(t11) && this.refreshForms(u$.CLICK), Object.keys(this.interactors).forEach(function(r10) {
          e11.interactors[r10].handleClick(t11);
        }));
      }, e10.dispatchVisible = function(t11) {
        var e11 = this;
        Object.keys(this.interactors).forEach(function(r10) {
          e11.interactors[r10].checkVisible(t11);
        });
      }, e10.refreshForms = function(t11) {
        var e11 = this;
        try {
          for (var r10, n10 = performance.now(), o10 = this.scanner.scan(), i10 = this.scorer.score(o10), a10 = {}, c10 = (function(t12, e12) {
            var r11 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
            if (r11) return (r11 = r11.call(t12)).next.bind(r11);
            if (Array.isArray(t12) || (r11 = (function(t13, e13) {
              if (t13) {
                if ("string" == typeof t13) return ar(t13, void 0);
                var r12 = Object.prototype.toString.call(t13).slice(8, -1);
                if ("Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12) return Array.from(t13);
                if ("Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12)) return ar(t13, e13);
              }
            })(t12))) {
              r11 && (t12 = r11);
              var n11 = 0;
              return function() {
                return n11 >= t12.length ? { done: true } : { done: false, value: t12[n11++] };
              };
            }
            throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })(i10); !(r10 = c10()).done; ) {
            var u10 = (function() {
              var t12 = r10.value.el, n11 = e11.identity.resolve(t12);
              if (n11 === i3) return "continue";
              if (e11.interactors[n11]) {
                var o11 = e11.interactors[n11];
                o11.updateRoot(t12), a10[n11] = o11;
              } else a10[n11] = new i4(n11, t12, function(t13, r11) {
                return e11.handleFunnelEvent(n11, t13, r11);
              });
            })();
            if ("continue" === u10) continue;
          }
          Object.keys(this.interactors).forEach(function(t12) {
            a10[t12] || e11.interactors[t12].destroy();
          }), this.interactors = a10;
          var s10 = performance.now();
          this.hasReportPerformance || t11 === u$.INIT || (this.hasReportPerformance = true, M(ue.CUSTOM_INFO, { custom_name: i2, custom_enum: "performance_refresh_forms", extJSON: { message: "" + (s10 - n10) } }));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: i2, custom_enum: "refresh_forms" });
        }
      }, e10.handleFunnelEvent = function(t11, e11, r10) {
        M(ue.CUSTOM_INFO, { custom_name: i2, custom_enum: e11, extJSON: { message: t11 + "|" + k() + "|" + (r10 || "") } }, false, true);
        var n10 = i1[e11];
        n10 && this.reportLeadFunnelEvent && this.reportLeadFunnelEvent(n10);
      }, t10;
    })();
    function ao() {
      ao = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function ai(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function aa(t10) {
      return function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            ai(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            ai(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      };
    }
    function ac(t10) {
      if (void 0 === t10) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
      return t10;
    }
    function au(t10, e10) {
      return (au = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var as = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, al = "AutoConfig", af = "tt_auto_config_v2_test", ah = ["7039626978839838722"], ap = (function(t10) {
      function e10(e11, r11, n11, o10) {
        var i10, a10, c10, u10;
        (i10 = t10.call(this, { name: al, reporters: r11, context: e11 }) || this).autoCollectedMetadata = {}, i10.initializeVersion1 = false, i10.initializeVersion2 = false, i10.signal_insights_config = null, i10.pi_rules = null, i10.intent_data = [], i10.currentPixelCode = "", i10.hasFormFunnelInit = false, i10.hasReportedPageFirstClick = false, i10.autoFormUpdateHandler = tb(function(t11) {
          try {
            if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
              var e12 = { taskName: window.ttq._pf_tn || "auto_config_form_handler", functionName: window.ttq._pf_tn && "auto_config_form_handler", start: performance.now() };
              window.ttq._pf_tn || (window.ttq._pf_tn = "auto_config_form_handler");
            }
          } catch (t12) {
          }
          if (i10.autoForm) {
            if (i10.autoCollectedFormDetail = i10.autoForm.getOverallFormDetail(), i10.autoCollectedFormDetail.length > 3e4) return void j(ue.CUSTOM_ERROR, { message: "" + String(i10.autoCollectedFormDetail.length) }, { custom_name: of, custom_enum: uj.OVER_LENGTH });
            i10.actTracker.report(uF.METADATA, { page_trigger: t11, form_details: i10.autoCollectedFormDetail }, uU.AUTO_FORM);
          }
          try {
            window.ttq && window.ttq._ppf && (e12.end = performance.now(), window.ttq._ppf.push(e12), "auto_config_form_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t12) {
          }
        }, 200, ac(i10)), i10.autoCollectionUpdateHandler = tb(function(t11) {
          try {
            if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
              var e12 = { taskName: window.ttq._pf_tn || "auto_config_metadata_handler", functionName: window.ttq._pf_tn && "auto_config_metadata_handler", start: performance.now() };
              window.ttq._pf_tn || (window.ttq._pf_tn = "auto_config_metadata_handler");
            }
          } catch (t12) {
          }
          i10.autoCollectedMetadata = (function(t12) {
            var e13 = { open_graph: "{}", microdata: "[]", json_ld: "[]", meta: "{}" };
            try {
              e13.microdata = (function() {
                if (!oW.getMetaData) return "[]";
                for (var t13 = document.querySelectorAll("[itemscope]"), e14 = [], r13 = oJ(), n13 = 0; n13 < t13.length; n13++) r13.add(t13[n13]);
                for (var o12 = t13.length - 1; o12 >= 0; o12--) {
                  var i11 = t13[o12], a11 = i11.getAttribute("itemtype");
                  if ("string" == typeof a11 && "" !== a11) {
                    for (var c11 = {}, u11 = i11.querySelectorAll("[itemprop]"), s10 = 0; s10 < u11.length; s10++) {
                      var l10 = u11[s10];
                      if (!r13.has(l10)) {
                        r13.add(l10);
                        var f10 = l10.getAttribute("itemprop");
                        if ("string" == typeof f10 && "" !== f10) {
                          var h2 = (function(t14) {
                            var e15;
                            switch (t14.tagName.toLowerCase()) {
                              case "meta":
                                e15 = t14.getAttribute("content");
                                break;
                              case "audio":
                              case "embed":
                              case "iframe":
                              case "img":
                              case "source":
                              case "track":
                              case "video":
                                e15 = t14.getAttribute("src");
                                break;
                              case "a":
                              case "area":
                              case "link":
                                e15 = t14.getAttribute("href");
                                break;
                              case "object":
                                e15 = t14.getAttribute("data");
                                break;
                              case "data":
                              case "meter":
                                e15 = t14.getAttribute("value");
                                break;
                              case "time":
                                e15 = t14.getAttribute("datetime");
                                break;
                              default:
                                e15 = (function(t15) {
                                  if (t15) {
                                    if (t15.innerText && t15.innerText.length > 0) return t15.innerText;
                                    if (t15.textContent && t15.textContent.length > 0) return t15.textContent;
                                  }
                                  return "";
                                })(t14) || "";
                            }
                            return "string" == typeof e15 ? oY(e15) : "";
                          })(l10);
                          if (null != h2) {
                            var p2 = c11[f10];
                            null != p2 && (function(t14, e15) {
                              return null != [{ property: "image", type: "Product" }].filter(function(r14) {
                                return (t14 === "https://schema.org/" + r14.type || t14 === "http://schema.org/" + r14.type) && r14.property === e15;
                              })[0];
                            })(a11, f10) ? Array.isArray(p2) ? c11[f10].push(h2) : c11[f10] = [p2, h2] : c11[f10] = h2;
                          }
                        }
                      }
                    }
                    e14.unshift({ schema: { dimensions: { h: i11.clientHeight, w: i11.clientWidth }, properties: oz(a11) ? {} : c11, subscopes: [], type: a11 }, scope: i11 });
                  }
                }
                for (var d2 = [], v2 = [], _2 = 0; _2 < e14.length; _2++) {
                  for (var m2 = e14[_2], g2 = m2.scope, y2 = m2.schema, E2 = d2.length - 1; E2 >= 0; E2--) if (d2[E2].scope.contains(g2)) {
                    d2[E2].schema.subscopes.push(y2);
                    break;
                  } else d2.pop();
                  0 === d2.length && v2.push(y2), d2.push({ schema: y2, scope: g2 });
                }
                var b2 = JSON.stringify(v2);
                return b2.length > 3e4 && (b2 = "[]", oW.getMicroData = false), b2;
              })();
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "assemble_auto_config_failed", custom_enum: "microdata" });
            }
            try {
              var r12 = (function() {
                if (!oW.getJSONLD) return { data: "[]", errors: [] };
                for (var t13 = [], e14 = [], r13 = document.querySelectorAll('script[type="application/ld+json"]'), n13 = 0, o12 = 0; o12 < r13.length; o12++) {
                  var i11 = r13[o12].innerText;
                  if (null != i11 && "" !== i11) {
                    if ((n13 += i11.length) > 3e4) return oW.getJSONLD = false, { data: JSON.stringify([]), errors: [{ name: uM.OVER_LENGTH, message: "" + String(n13) }] };
                    var a11 = void 0;
                    try {
                      a11 = JSON.parse(i11.replace(/[\n\r\t]+/g, " "));
                    } catch (t14) {
                      e14.push({ name: uM.ERROR_FORMAT, message: t14.message });
                    }
                    try {
                      a11 = (function t14(e15) {
                        if ("object" != typeof e15) return e15;
                        if (Array.isArray(e15)) return e15.map(function(e16) {
                          return t14(e16);
                        });
                        var r14 = Object.assign({}, e15), n14 = r14["@type"];
                        for (var o13 in r14) "@type" !== o13 && "@context" !== o13 && ("object" == typeof r14[o13] ? r14[o13] = t14(r14[o13]) : n14 && oz(n14) && delete r14[o13]);
                        return r14;
                      })(a11);
                    } catch (t14) {
                      return { data: JSON.stringify([]), errors: [{ name: uM.FILTER_SENSITIVE_FIELDS, message: t14.message }] };
                    }
                    a11 && t13.push(a11);
                  }
                }
                return { data: JSON.stringify(t13), errors: e14 };
              })(), n12 = r12.data, o11 = r12.errors;
              e13.json_ld = n12, o11 && o11.forEach(function(t13) {
                var e14 = t13.name, r13 = t13.message;
                j(ue.CUSTOM_ERROR, { message: r13 }, { custom_name: "parse_json_ld_failed", custom_enum: e14 });
              });
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "assemble_auto_config_failed", custom_enum: "json_ld" });
            }
            try {
              e13.open_graph = (function(t13) {
                if (!oW.getOpenGraph) return "{}";
                for (var e14 = oJ(["og", "product", "music", "video", "article", "book", "profile", "website", "twitter"]), r13 = {}, n13 = document.querySelectorAll("meta[property],meta[name]"), o12 = 0; o12 < n13.length; o12++) {
                  var i11 = n13[o12], a11 = i11.getAttribute("property") || i11.getAttribute("name"), c11 = oY(i11.getAttribute("content"));
                  if ("string" == typeof a11 && -1 !== a11.indexOf(":") && "string" == typeof c11 && e14.has(a11.split(":")[0])) {
                    var u11 = r13[a11];
                    null != u11 && (function(t14) {
                      return null != ["og:image"].filter(function(e15) {
                        return e15 === t14;
                      })[0];
                    })(a11) ? Array.isArray(u11) ? r13[a11].push(c11) : r13[a11] = [u11, c11] : r13[a11] = c11;
                  }
                }
                return JSON.stringify(oX(r13, t13));
              })(t12.open_graph);
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "assemble_auto_config_failed", custom_enum: "open_graph" });
            }
            try {
              e13.meta = (function(t13) {
                if (!oW.getMetaData) return "{}";
                var e14 = {}, r13 = oJ(["description", "keywords", "keyword"]), n13 = document.querySelector("title");
                n13 && (e14.title = oY(n13.innerText));
                for (var o12 = document.querySelectorAll("meta[property],meta[name]"), i11 = 0; i11 < o12.length; i11++) {
                  var a11 = o12[i11], c11 = a11.getAttribute("name") || a11.getAttribute("property"), u11 = oY(a11.getAttribute("content"));
                  "string" == typeof c11 && "string" == typeof u11 && r13.has(c11) && (e14[c11] = u11);
                }
                return JSON.stringify(oX({ title: e14.title, "meta:description": e14.description, "meta:keywords": e14.keywords || e14.keyword }, t13));
              })(t12.meta);
            } catch (t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "assemble_auto_config_failed", custom_enum: "meta" });
            }
            return e13;
          })(i10.filter), i10.actTracker.report(uF.METADATA, { page_trigger: t11, content_data: i10.autoCollectedMetadata }, uU.AUTO_COLLECTION);
          try {
            window.ttq && window.ttq._ppf && (e12.end = performance.now(), window.ttq._ppf.push(e12), "auto_config_metadata_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t12) {
          }
        }, 200, ac(i10)), u10 = aa(ao().mark(function t11(e12) {
          var r12, n12, o11, a11, c11, u11, s10, l10;
          return ao().wrap(function(t12) {
            for (; ; ) switch (t12.prev = t12.next) {
              case 0:
                if (t12.prev = 0, r12 = i10.initializeVersion2 ? "v2" : "v1", o11 = (n12 = oF(e12.target)).buttonFlag, a11 = n12.triggerElement, c11 = (function(t13) {
                  var e13;
                  try {
                    var r13, n13, o12, i11, a12, c12, u12, s11 = {}, l11 = {}, f10 = t13.composedPath(), h2 = (function(t14) {
                      for (var e14 = t14.target; e14; ) if (e14 instanceof Node) {
                        if (e14.nodeType === Node.ELEMENT_NODE) return e14;
                        e14 = e14.parentNode;
                      } else break;
                      return null;
                    })(t13);
                    if (!h2 || oS(h2) || h2 instanceof HTMLElement && (o12 = (null == (r13 = h2.className) ? void 0 : r13.toUpperCase()) || "", i11 = (null == (n13 = h2.id) ? void 0 : n13.toUpperCase()) || "", Array.from(op.IRRELEVANT_KEYWORDS).some(function(t14) {
                      return o12.includes(t14) || i11.includes(t14);
                    }))) return null;
                    s11 = (function(t14) {
                      for (var e14, r14 = { from: uB.COMPOSED_PATH }, n14 = false, o13 = false, i12 = oM(t14); !(e14 = i12()).done; ) {
                        var a13 = e14.value;
                        if (!o13 && a13 instanceof HTMLImageElement) {
                          var c13 = oL(a13);
                          c13 && (r14.image_url = c13, o13 = true);
                        }
                        if (!n14 && a13 instanceof HTMLAnchorElement) {
                          var u13 = oA(a13);
                          if (u13) {
                            r14.destination = u13, r14.inner_text = a13.innerText, n14 = true;
                            break;
                          }
                        }
                      }
                      return r14;
                    })(f10);
                    var p2 = (function(t14) {
                      for (var e14, r14 = oM(t14); !(e14 = r14()).done; ) {
                        var n14 = e14.value;
                        try {
                          if (oB(n14)) return n14;
                        } catch (t15) {
                          j(ue.CUSTOM_ERROR, t15, { custom_name: "auto_click", custom_enum: "find_card_container_error" });
                          break;
                        }
                      }
                      return null;
                    })(f10);
                    p2 && (l11 = (function(t14) {
                      var e14 = { from: uB.FIND_PRODUCT_CARD };
                      if (e14.inner_text = t14.innerText, !e14.image_url) {
                        var r14 = (function(t15) {
                          if (!t15) return null;
                          var e15 = Array.from(t15.getElementsByTagName("img"));
                          if (0 === e15.length) return null;
                          var r15 = e15.reduce(function(t16, e16) {
                            var r16 = oL(e16);
                            if (!r16) return t16;
                            var n15 = e16.offsetWidth, o13 = e16.offsetHeight;
                            return n15 < op.MAIN_IMG_MIN_SIZE && o13 < op.MAIN_IMG_MIN_SIZE ? t16 : [].concat(t16, [{ img: e16, src: r16, width: n15, height: o13 }]);
                          }, []);
                          return 0 === r15.length ? null : r15.reduce(function(t16, e16) {
                            return e16.width > t16.width ? e16 : t16;
                          });
                        })(t14);
                        r14 && (e14.image_url = r14.src);
                      }
                      if (!e14.destination) {
                        var n14 = oq(t14);
                        n14 && (e14.destination = n14);
                      }
                      return e14;
                    })(p2));
                    var d2 = (a12 = { composedPath: s11, container: l11 }, c12 = op.PRIORITY_CONFIG, u12 = {}, Object.entries(c12).forEach(function(t14) {
                      for (var e14, r14 = t14[0], n14 = t14[1], o13 = oy(n14); !(e14 = o13()).done; ) {
                        var i12 = a12[e14.value][r14];
                        if (i12) {
                          u12[r14] = i12;
                          break;
                        }
                      }
                    }), u12), v2 = d2.destination || d2.image_url;
                    if (p2 ? d2.from = uB.FIND_PRODUCT_CARD : d2.from = uB.COMPOSED_PATH, d2.inner_text = oD(d2.inner_text), (null == (e13 = d2.inner_text) ? void 0 : e13.length) > op.MAX_INNER_TEXT_LENGTH) return null;
                    return v2 ? d2 : null;
                  } catch (t14) {
                    return j(ue.CUSTOM_ERROR, t14, { custom_name: "auto_click", custom_enum: "findRelatedParameter_error" }), null;
                  }
                })(e12), !("v1" === r12 && !a11 || "v1" === r12 && !tS(a11) || "v2" === r12 && !o11 && !c11)) {
                  t12.next = 6;
                  break;
                }
                return t12.abrupt("return");
              case 6:
                if (i10.queryDeepIntentData(), i10.pi_rules ? ij(i10.context, i10.pi_rules) : i10.signal_insights_config && ia(i10.context, i10.signal_insights_config), !a11) {
                  t12.next = 20;
                  break;
                }
                return u11 = oV(oH(a11)), t12.next = 12, i10.sensitiveRedactor.processAsync(u11, "replace", om);
              case 12:
                if ((s10 = t12.sent).success) {
                  t12.next = 16;
                  break;
                }
                return j(ue.CUSTOM_ERROR, s10.error, { custom_name: "auto_click", custom_enum: "sensitive_filter_error" }), t12.abrupt("return");
              case 16:
                l10 = s10.redactedOutput, c11 && o11 ? l10.filter_version = uq.V1 : c11 && !o11 && (l10.filter_version = uq.V2), i10.reportPageFirstClickOnce(e12, l10), i10.reportButtonClick({ triggerElement: l10, intent_data: [].concat(i10.intent_data, c11 ? [c11] : []) });
              case 20:
                t12.next = 25;
                break;
              case 22:
                t12.prev = 22, t12.t0 = t12.catch(0), j(ue.CUSTOM_ERROR, t12.t0, { custom_name: "auto_click", custom_enum: "auto_click_callback_error" });
              case 25:
              case "end":
                return t12.stop();
            }
          }, t11, null, [[0, 22]]);
        })), i10.autoClickCallback = function(t11) {
          return u10.apply(this, arguments);
        }, i10.filter = n11.auto_config || { open_graph: [], microdata: [], json_ld: [], meta: [] }, i10.actTracker = new iB(e11, r11, o10, n11);
        try {
          ((null == (a10 = null == n11 ? void 0 : n11.plugins) ? void 0 : a10.AutoClick) === false || -1 !== eL(af).indexOf("1")) && tM(ac(i10), "autoClickCallback", "instance"), ((null == (c10 = null == n11 ? void 0 : n11.plugins) ? void 0 : c10.Metadata) === false || -1 !== eL(af).indexOf("2")) && tM(ac(i10), "autoCollectionUpdateHandler", "instance");
        } catch (t11) {
        }
        return i10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, au(e10, t10);
      var r10, n10 = e10.prototype;
      return n10.initBaseFeature = function() {
        var t11 = this.getAutoConfigVersion(this.currentPixelCode), e11 = this.reporters.some(function(t12) {
          return oO(t12);
        });
        this.initializeVersion2 || ("v1" === t11 && !this.initializeVersion1 && e11 && (this.initializeVersion1 = true, this.initAutoCollection(), this.initInteractionListener(), this.initAutoClick(t11)), "v2" === t11 && e11 && (this.initializeVersion1 || (this.initAutoCollection(), this.initInteractionListener()), this.initAutoClick(t11), this.initializeVersion2 = true), this.initFormFunnel());
      }, n10.initExtraFeature = function() {
        !this.autoForm && (this.initializeVersion2 || this.initializeVersion1) && this.reporters.some(function(t11) {
          return oI(t11, uU.AUTO_FORM);
        }) && this.initAutoForm(), this.initAutoVC();
      }, n10.queryDeepIntentData = function() {
        try {
          var t11 = (function() {
            try {
              var t12 = (i10 = (o10 = eY()).url, a10 = o10.title, c10 = new URL(i10).pathname.toLowerCase().includes(ov), u10 = a10.toLowerCase().includes(ov), { isCheckoutPage: c10 || u10, isUrlMatch: c10, isTitleMatch: u10 }), e11 = t12.isCheckoutPage, r11 = t12.isUrlMatch, n11 = t12.isTitleMatch;
              if (!e11) return null;
              oC || (oC = true, M(ue.CUSTOM_INFO, { custom_name: "auto_click", custom_enum: "checkout_page_identified", extJSON: { message: +!!r11 + "|" + +!!n11 } }));
              for (var o10, i10, a10, c10, u10, s10, l10 = /* @__PURE__ */ new Set([]), f10 = [], h2 = [], p2 = Array.from(document.getElementsByTagName("img")).filter(function(t13) {
                for (var e12 = t13.className, r12 = 0, n12 = Array.from(op.INVALID_IMG_KEYWORDS); r12 < n12.length; r12++) {
                  var o11 = n12[r12];
                  if (e12.includes(o11)) return false;
                }
                return true;
              }), d2 = (function(t13, e12) {
                var r12 = "undefined" != typeof Symbol && t13[Symbol.iterator] || t13["@@iterator"];
                if (r12) return (r12 = r12.call(t13)).next.bind(r12);
                if (Array.isArray(t13) || (r12 = (function(t14, e13) {
                  if (t14) {
                    if ("string" == typeof t14) return ox(t14, void 0);
                    var r13 = Object.prototype.toString.call(t14).slice(8, -1);
                    if ("Object" === r13 && t14.constructor && (r13 = t14.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t14);
                    if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return ox(t14, e13);
                  }
                })(t13))) {
                  r12 && (t13 = r12);
                  var n12 = 0;
                  return function() {
                    return n12 >= t13.length ? { done: true } : { done: false, value: t13[n12++] };
                  };
                }
                throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(p2); !(s10 = d2()).done; ) {
                var v2 = s10.value;
                if (f10.length > od.MAX_PRODUCTS_COUNT) break;
                if (!oP.has(v2)) {
                  if (oP.add(v2), !(v2.height < od.MIN_IMG_SIZE)) {
                    var _2 = oL(v2);
                    if (_2) {
                      for (var m2 = [], g2 = f10.length, y2 = v2.parentElement, E2 = 0; E2 < 15 && y2 && 2 != oK(y2) && (E2++, !l10.has(y2)); ) {
                        if (m2.push(y2), oB(y2, { RequiredWeightAndHeight: !!y2.clientWidth, RequiredImageData: true, RequiredLinkData: false }) && ok(y2) && oD(y2.innerText).length <= od.MAX_COMPRESS_STRING_LENGTH) {
                          h2.push(y2);
                          var b2 = oq(y2), w2 = oD(y2.innerText);
                          f10.push({ image_url: _2, inner_text: w2, destination: b2 || "", from: uB.CHECKOUT }), l10.add(y2);
                          break;
                        }
                        y2 = y2.parentElement;
                      }
                      if (g2 == f10.length) {
                        var O2 = (function(t13) {
                          var e12 = null;
                          try {
                            var r12 = { from: uB.CHECKOUT };
                            if (0 == t13.length) return { intentData: null, containerNode: null };
                            for (var n12 = t13.length - 1; n12 >= 0; n12--) {
                              var o11 = t13[n12], i11 = oq(o11);
                              if (ok(o11)) e12 = o11, r12.inner_text = oD(o11.innerText), r12.destination = i11 || r12.destination;
                              else break;
                            }
                            if (!e12 || !r12.inner_text || r12.inner_text.length > od.MAX_COMPRESS_STRING_LENGTH) return { intentData: null, containerNode: null };
                            return { intentData: r12, containerNode: e12 };
                          } catch (t14) {
                            return j(ue.CUSTOM_ERROR, t14, { custom_name: "auto_click", custom_enum: "reverseCheckoutPageInfo_error" }), { intentData: null, containerNode: null };
                          }
                        })(m2), I2 = O2.intentData, T2 = O2.containerNode;
                        T2 && I2 && (h2.push(T2), I2.image_url = _2, f10.push(I2));
                      }
                    }
                  }
                }
              }
              if ((function(t13, e12) {
                if (!(t13.length <= od.MAX_PRODUCTS_COUNT)) {
                  for (var r12 = oR(e12[od.MAX_PRODUCTS_COUNT]), n12 = od.MAX_PRODUCTS_COUNT, o11 = od.MAX_PRODUCTS_COUNT - 1; o11 >= 0; o11--) if (oN(r12, oR(e12[o11])) > od.INVALID_DATA_SIMILARITY_THRESHOLD) n12--;
                  else break;
                  t13.splice(n12), e12.splice(n12);
                }
              })(f10, h2), 0 == f10.length) return null;
              return f10;
            } catch (t13) {
              return j(ue.CUSTOM_ERROR, t13, { custom_name: "auto_click", custom_enum: "queryCheckoutPageIntentData_error" }), null;
            }
          })();
          t11 && (this.intent_data = (function(t12) {
            for (var e11, r11 = /* @__PURE__ */ new Set(), n11 = [], o10 = oM(t12); !(e11 = o10()).done; ) {
              var i10 = e11.value, a10 = i10.image_url;
              r11.has(a10) || (r11.add(a10), n11.push(i10));
            }
            return n11;
          })([].concat(this.intent_data, t11)), M(ue.CUSTOM_INFO, { custom_name: "auto_click", custom_enum: "queryCheckoutPageIntentData", extJSON: { message: "" + this.intent_data.length } }));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "autoclick", custom_enum: "queryDeepIntentData" });
        }
      }, n10.initInteractionListener = function() {
        var t11 = this;
        this.reporters.some(function(t12) {
          var e11 = t12.options;
          return e11 && false !== e11.autoConfigListener;
        }) && new iU([function(e11) {
          ow(t11.autoCollectionUpdateHandler, t11)(e11);
        }, function(e11) {
          ow(t11.autoFormUpdateHandler, t11)(e11);
        }]);
      }, n10.initAutoClick = function(t11) {
        var e11 = this;
        ee(u_.CLICK, this.autoClickCallback, { throttle: true, interval: 1e3 }, { observerType: u_.CLICK, pluginName: al, pluginVersion: t11, target: "v2" === t11 ? window : tI, environment: "window", listenEventTypes: [u_.CLICK], mode: "append" });
        try {
          if (this.sensitiveRedactor) return;
          this.sensitiveRedactor = O().getPlugin("SensitiveRedactor"), Object.entries(og).forEach(function(t12) {
            var r11 = t12[0], n11 = t12[1];
            e11.sensitiveRedactor.registerReplaceRedactor({ keywords: [], regexArray: n11, tag: r11 });
          }), Object.entries(rV).forEach(function(t12) {
            var r11 = t12[0], n11 = t12[1];
            e11.sensitiveRedactor.registerReplaceRedactor({ keywords: n11, regexArray: [], tag: r11 });
          });
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "auto_click", custom_enum: "sensitive_init_error" });
        }
      }, n10.initAutoVC = function() {
        var t11 = this;
        try {
          if (this.reporters.find(function(e11) {
            var r11 = iu(e11);
            return !!r11 && (t11.pi_rules = r11, true);
          })) {
            this.signal_insights_config = null;
            return;
          }
          this.reporters.find(function(e11) {
            var r11 = ic(e11);
            return !!r11 && (t11.signal_insights_config = r11, true);
          }) || (this.signal_insights_config = null);
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "auto_click", custom_enum: "init_auto_vc" }), this.pi_rules = null, this.signal_insights_config = null;
        }
      }, n10.initAutoCollection = function() {
      }, n10.initAutoForm = function() {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var t11 = { taskName: window.ttq._pf_tn, functionName: "initAutoForm", start: performance.now() };
        } catch (t12) {
        }
        this.autoForm = new o4(this.reporters), this.autoForm.addFormUpdateHandler(this.autoFormUpdateHandler.bind(this)), this.autoCollectedFormDetail = this.autoForm.getOverallFormDetail();
        try {
          window.ttq && window.ttq._ppf && (t11.end = performance.now(), window.ttq._ppf.push(t11));
        } catch (t12) {
        }
      }, n10.initFormFunnel = function() {
        var t11 = this;
        !this.hasFormFunnelInit && this.reporters.some(function(t12) {
          return oO(t12);
        }) && (this.hasFormFunnelInit = true, this.formTracker = new an(function(e11) {
          t11.actTracker.report(uF.DIRECT, { page_trigger: e11 });
        }));
      }, n10.pixelDidMount = function(t11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e11 = { taskName: window.ttq._pf_tn, functionName: "auto_config_plugin_pixelDidMount", start: performance.now() };
        } catch (t12) {
        }
        this.currentPixelCode = t11.getReporterId(), this.initBaseFeature(), this.initExtraFeature();
        try {
          window.ttq && window.ttq._ppf && (e11.end = performance.now(), window.ttq._ppf.push(e11));
        } catch (t12) {
        }
      }, n10.patchEnd = function() {
        this.initBaseFeature(), this.initExtraFeature();
      }, n10.pixelSend = function(t11, e11, r11) {
        var n11 = this.reporters.find(function(e12) {
          return e12.getReporterId() === t11;
        });
        this.currentPixelCode = t11, this.pi_rules ? ij(this.context, this.pi_rules) : this.signal_insights_config && ia(this.context, this.signal_insights_config);
        var o10 = this.pi_rules || this.signal_insights_config;
        if (n11 && o10 && (iw(iI) || iw(iT))) {
          (th(e11) || "Pageview" === e11 || "InitiateCheckout" === e11 || "PlaceAnOrder" === e11) && (i10 = iw(iI));
          var i10, a10 = iw(iT), c10 = { vc_properties: Object.assign(Object.assign({}, i10 && { value: i10.value, currency: i10.currency, ori_value: i10.ori_value, rule_key: i10.rule_key }), a10 && { parameter_inference: a10 }) };
          r11.auto_collected_properties = Object.assign(Object.assign({}, r11.auto_collected_properties), c10);
        }
        th(e11) && setTimeout(function() {
          iO(iI);
        }, 500), "Pageview" === e11 && (!n11 || oO(n11)) && (ow(this.autoCollectionUpdateHandler, this)(uH.PAGE_VIEW), ow(this.autoFormUpdateHandler, this)(uH.PAGE_VIEW));
      }, n10.pageUrlDidChange = function(t11, e11) {
        null != e11 && "" != e11 && (this.autoCollectionUpdateHandler(uH.URL_CHANGE), this.autoFormUpdateHandler(uH.URL_CHANGE));
      }, n10.pageWillLeave = function() {
        this.autoCollectionUpdateHandler(uH.PAGE_LEAVE), this.autoFormUpdateHandler(uH.PAGE_LEAVE);
      }, n10.reportRevokeConsent = function() {
        this.actTracker.report(uF.CLICK, { page_trigger: uH.REVOKE_CONSENT });
      }, n10.reportPageFirstClickOnce = function(t11, e11) {
        if (!this.hasReportedPageFirstClick && t11 && false !== t11.isTrusted) {
          var r11 = eQ(i);
          (null == r11 ? void 0 : r11.callback) && (this.hasReportedPageFirstClick = true, this.actTracker.report(uF.DIRECT, { page_trigger: uH.PAGE_FIRST_CLICK, trigger_element: e11 }));
        }
      }, r10 = aa(ao().mark(function t11(e11) {
        var r11, n11, o10, i10;
        return ao().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (r11 = iw(iI) || void 0, (n11 = iw(iT) || void 0) && ((r11 = r11 || {}).parameter_inference = n11), ("v1" == (this.initializeVersion2 ? "v2" : "v1") || "1" === eL(af)) && (e11.intent_data = e11.intent_data.filter(function(t13) {
                return t13.from === uB.CHECKOUT;
              })), o10 = void 0, e11.intent_data.length) {
                t12.next = 10;
                break;
              }
              o10 = void 0, t12.next = 14;
              break;
            case 10:
              return t12.next = 12, this.sensitiveRedactor.processAsync(e11.intent_data, "replace", o_);
            case 12:
              (i10 = t12.sent).success && (o10 = i10.redactedOutput);
            case 14:
              this.actTracker.report(uF.CLICK, { page_trigger: uH.CLICK, trigger_element: e11.triggerElement, vc_properties: r11, intent_data: o10 }, uU.AUTO_VC), this.actTracker.report(uF.CLICK, { page_trigger: uH.CLICK, trigger_element: e11.triggerElement, intent_data: o10 }, uU.AUTO_VC_REVERSE);
            case 16:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      })), n10.reportButtonClick = function(t11) {
        return r10.apply(this, arguments);
      }, n10.getAutoConfigVersion = function(t11) {
        try {
          var e11 = this.reporters.find(function(e12) {
            return e12.getReporterId() === t11;
          });
          if (!e11) return "v1";
          var r11 = e11.plugins, n11 = r11 && r11.AutoConfigV2;
          if (eL(af) || Object.values(this.reporters).some(function(t12) {
            var e12;
            return ah.includes(null == (e12 = t12.reporterInfo) ? void 0 : e12.advertiserID);
          }) && n11) return "v2";
          return n11 ? "v2" : "v1";
        } catch (t12) {
          return j(ue.CUSTOM_ERROR, t12, { custom_name: "auto_click", custom_enum: "get_auto_config_version_error" }), "v1";
        }
      }, e10;
    })(n$);
    ap = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), as(0, eI(g.CONTEXT)), as(1, eI(g.TTQ_REPORTERS)), as(2, eI(g.TTQ_GLOBAL_OPTIONS)), as(3, eI(g.REPORT_SERVICE))], ap);
    var ad = r(278), av = r.n(ad), a_ = { EMPTY_EVENT_TYPE_NAME: { title: "Missing Event Name", desc: "The event name for one or more of your events is empty. This can affect the accuracy of reporting for your conversions.", suggestion: "Go to your source code and add a name that follows our format requirements and TikTok policies.", link: "https://ads.tiktok.com/marketing_api/docs?rid=5ipocbxyw8v&id=1701890973258754" }, INVALID_CONTENT_ID: { title: "Missing value for content ID", desc: "Include a value for your 'content_id' parameter. This is required for Video Shopping Ads (VSA).", suggestion: "If you are or plan to run Video Shopping Ads (VSA), go to your source code and include a value for the 'content_id' parameter.", link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, INVALID_CONTENT_TYPE: { title: "Invalid content type", desc: 'The content type for one or more of your events is not valid. Content type must be either "product", "product_group", "destination", "hotel", "flight" or "vehicle".', suggestion: "Go to your source code and update the content type.", link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, INVALID_CURRENCY_CODE: { title: "Invalid currency code", desc: "The currency code for one or more of your events isn't supported. This can affect the accuracy of reporting for your ROAS.", suggestion: "Go to your source code and update the 'currency' parameters with a supported currency code.", link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, INVALID_EMAIL_FORMAT: { title: "Incorrect email format", desc: "The email format for your events does not match the format supported. This can impact Advanced Matching and your ad performance.", suggestion: "Go to your source code and update the format of your shared emails. It should follow 'xxx@xxx.com' format.", link: "https://ads.tiktok.com/marketing_api/docs?id=1739585700402178" }, INVALID_EMAIL_INFORMATION: { title: "Invalid email information", desc: "The emails shared with your events were invalid.", suggestion: `Go to your source code to double check shared emails. Leave your string empty when customer information isn't available. Avoid spaces, "undefined", or other hardcoded values.`, link: "https://ads.tiktok.com/marketing_api/docs?id=1739585700402178" }, INVALID_EVENT_PARAMETER_VALUE: { title: "Invalid value parameter", desc: "The 'value' parameter for one or more of your events is invalid. This is used calculate ROAS for people and the bid for your highest value customers. Parameters must be an integer or in the decimal format (e.g. 9.99). Also, they can't contain currency symbols, special characters, letters, or commas.", suggestion: "Go to your source code and update the 'value' parameter. It can only include numbers greater than or equal to zero (e.g. 9.99). Do not include currency symbols, special characters, letters, or commas.", link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, INVALID_PHONE_NUMBER_FORMAT: { title: "Incorrect phone number format", desc: "The phone number format for your events doesn't follow the E.164 format. This can affect Advanced Matching and your ad performance.", suggestion: "Go to your source code and update your shared phone numbers. It should follow the E.164 format.", link: "https://ads.tiktok.com/marketing_api/docs?id=1739585700402178" }, INVALID_PHONE_NUMBER_INFORMATION: { title: "Invalid phone number information", desc: "The phone numbers shared with your events were invalid.", suggestion: `Go to your source code to double check shared phone numbers. Leave your string empty when customer information isn't available. Avoid spaces, "undefined", or other hardcoded values.`, link: "https://ads.tiktok.com/marketing_api/docs?id=1739585700402178" }, LONG_EVENT_TYPE_NAME: { title: "Event Name Too Long", desc: "1 event type exceeds the 50 character limit.", suggestion: "Go to your source code and make these event names 50 characters or less.", link: "https://ads.tiktok.com/help/article/custom-events?lang=en" }, MISMATCHED_EVENT_TYPE_NAME_FOR_CUSTOM_EVENT: { title: "Invalid Event Name Format", desc: "1 event name was rejected for not following TikTok format requirements.", suggestion: "Go to your source code and update these event types according to TikTok format requirements.", link: "https://ads.tiktok.com/help/article/custom-events?lang=en" }, MISSING_CONTENT_ID: { title: "Missing 'content_id' paramter", desc: "The 'content_id' parameter isn't being received. This is required for Video Shopping Ads (VSA).", suggestion: "Include the 'content_id' parameter in your source code. This is required for Video Shopping Ads (VSA).", link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, MISSING_CURRENCY_PARAMETER: { title: 'Missing "currency" parameter', desc: "Events shared are missing a 'currency' parameter. This impacts our ability to receive the value amount correctly, which can affect the accuracy of reporting for your return on ad spend.", suggestion: 'Go to your source code and include the "currency" parameter. You can check supported currency codes. {{learn_more}}', link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, MISSING_EMAIL_AND_PHONE: { title: "Missing email and phone number", desc: "Email and phone number info isn't being received. This information is required for Complete Payment events.", suggestion: "Improve your email and phone coverage. This allows you to attribute more conversions and reach more people with your ads.", link: "https://ads.tiktok.com/marketing_api/docs?rid=5ipocbxyw8v&id=1701890972946433" }, MISSING_VALUE_PARAMETER: { title: 'Missing "value" parameter', desc: "Events shared are missing a 'value' parameter'. This is used calculate ROAS for people and the bid for your highest value customers. ", suggestion: 'Go to your source code and include the "value" parameter.', link: "https://ads.tiktok.com/help/article/standard-events-parameters?redirected=2" }, DUPLICATE_PIXEL_CODE: { title: "Duplicate Pixel ID", desc: "The pixel ID is duplicate. This could impact the pixel data accuracy.", suggestion: "Please double check and delete any unnecessary pixel code.", link: "" }, MISSING_PIXEL_CODE: { title: "Missing pixel ID", desc: "Some of the events sent to your TikTok account are missing a pixel ID.", suggestion: "Go to your source code and double check that the 20-character pixel ID has been added to the ttq.load() function. Don't send null values or spaces. If you edited the base code, ensure the event.js has the 'sdkid' in the Chrome network panel.", link: "" }, INVALID_PIXEL_CODE: { title: "Invalid pixel ID", desc: "The pixel ID is invalid. This could prevent your pixel from receiving data.", suggestion: "Please go to Events Manager and find the correct pixel ID.", link: "" } }, am = /^[a-zA-Z\d]([a-zA-Z_\-\d ]{0,}[a-zA-Z_\-\d])?$/, ag = ["product", "product_group", "destination", "hotel", "flight", "vehicle"], ay = ["email_is_hashed", "phone_is_hashed", "sha256_email", "sha256_phone"], aE = ["Purchase", "CompletePayment", "InitiateCheckout", "AddToCart", "PlaceAnOrder", "ViewContent", "AddToWishlist"], ab = function(t10) {
      return void 0 === t10;
    }, aw = function(t10, e10) {
      if (uO[t10]) {
        var r10 = b(), n10 = a_[t10], o10 = "[TikTok Pixel] - " + n10.title;
        n10.desc && (o10 += "\nIssue: " + n10.desc), n10.suggestion && (o10 += "\nSuggestion: " + n10.suggestion), e10 && Object.keys(e10).forEach(function(t11) {
          o10 = o10.split("{{" + t11 + "}}").join(e10[t11]);
        }), o10 = o10.trim(), n10.link && (o10 += " See " + n10.link + " for more information."), r10 && r10.console && r10.console.warn && r10.console.warn(o10);
      }
    };
    (c1 = u0 || (u0 = {}))[c1.Live = 0] = "Live", c1[c1.NoRecord = 1] = "NoRecord";
    var aO = function(t10) {
      var e10 = t10.event, r10 = void 0 === e10 ? "" : e10;
      return !!(["null", "undefined"].includes(r10) || /^\s*$/.test(r10)) || !r10;
    }, aI = function(t10) {
      var e10 = t10.event;
      return !!aO(t10) || am.test(void 0 === e10 ? "" : e10);
    }, aT = function(t10) {
      var e10 = t10.event;
      return (void 0 === e10 ? "" : e10).length <= 50;
    }, aS = function(t10) {
      var e10 = t10.event, r10 = t10._inspection;
      if (th(e10)) {
        var n10 = (void 0 === r10 ? {} : r10).identity_params, o10 = void 0 === n10 ? {} : n10;
        return 0 === Object.keys(o10).length || ay.every(function(t11) {
          return (o10[t11] || []).includes(ui.EMPTY_VALUE);
        });
      }
      return false;
    }, aR = function(t10) {
      var e10 = t10._inspection, r10 = void 0 === e10 ? {} : e10;
      return !!r10 && !!r10.identity_params && ((r10.identity_params.email_is_hashed || []).includes(ui.FILTER_EVENTS) || (r10.identity_params.sha256_email || []).includes(ui.FILTER_EVENTS));
    }, aN = function(t10) {
      var e10 = t10._inspection, r10 = void 0 === e10 ? {} : e10;
      return !!r10 && !!r10.identity_params && ((r10.identity_params.email_is_hashed || []).includes(ui.UNKNOWN_INVALID) || (r10.identity_params.sha256_email || []).includes(ui.UNKNOWN_INVALID));
    }, aL = function(t10) {
      var e10 = t10._inspection, r10 = void 0 === e10 ? {} : e10;
      return !!r10 && !!r10.identity_params && ((r10.identity_params.phone_is_hashed || []).includes(ui.FILTER_EVENTS) || (r10.identity_params.sha256_phone || []).includes(ui.FILTER_EVENTS));
    }, aA = function(t10) {
      var e10 = t10._inspection, r10 = void 0 === e10 ? {} : e10;
      return !!r10 && !!r10.identity_params && ((r10.identity_params.phone_is_hashed || []).includes(ui.UNKNOWN_INVALID) || (r10.identity_params.sha256_phone || []).includes(ui.UNKNOWN_INVALID));
    }, ax = function(t10) {
      var e10 = t10.event, r10 = t10.properties, n10 = void 0 === r10 ? {} : r10;
      if (aE.includes(void 0 === e10 ? "" : e10)) {
        if (ab(n10.contents) && ab(n10.content_id)) return true;
        if (!ab(n10.contents)) return !Array.isArray(n10.contents) || n10.contents.length < 1 || !n10.contents.every(function(t11) {
          return t11 && !ab(t11.content_id);
        });
      }
      return false;
    }, aP = function(t10) {
      var e10 = t10.properties, r10 = void 0 === e10 ? {} : e10, n10 = r10.content_id, o10 = r10.contents;
      return !(!ab(n10) && /^\s*$/.test(n10)) && (!(!ab(o10) && Array.isArray(o10)) || o10.every(function(t11) {
        return t11 && !ab(t11.content_id) && !/^\s*$/.test(t11.content_id);
      }));
    }, aC = function(t10) {
      var e10 = t10.properties.content_type;
      return !e10 || ag.includes(e10);
    }, ak = function(t10) {
      var e10 = t10.properties.value;
      return !e10 || !!("number" == typeof e10 || "string" == typeof e10 && (/^\d+(\.\d+)?$/.test(e10) || /^\d+$/.test(e10)));
    }, aD = function(t10) {
      var e10 = t10.event, r10 = t10.properties, n10 = void 0 === r10 ? {} : r10;
      return !!(th(void 0 === e10 ? "" : e10) && ab(n10.value) || !ab(n10.currency) && ab(n10.value));
    }, aM = function(t10) {
      var e10 = t10.properties.currency;
      return !e10 || rA.includes(e10);
    }, aj = function(t10) {
      var e10 = t10.event, r10 = t10.properties, n10 = void 0 === r10 ? {} : r10;
      return !!(th(void 0 === e10 ? "" : e10) && ab(n10.currency) || !ab(n10.value) && ab(n10.currency));
    };
    function aF(t10, e10) {
      return (aF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var aU = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, aG = (function(t10) {
      function e10(e11, r11, n10) {
        var o10, i10;
        return (o10 = t10.call(this, { name: "DiagnosticsConsole", reporters: r11, context: e11 }) || this).isEnableDiagnosticsConsole = false, o10.isEnableDiagnosticsConsole = !!(null == (i10 = null == n10 ? void 0 : n10.plugins) ? void 0 : i10.DiagnosticsConsole), o10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, aF(e10, t10);
      var r10 = e10.prototype;
      return r10.isDisableDiagnosticsConsole = function() {
        try {
          if (this.isEnableDiagnosticsConsole) return !!Object.values(this.reporters).some(function(t11) {
            var e11, r11;
            return void 0 !== (null == (e11 = null == t11 ? void 0 : t11.options) ? void 0 : e11.diagnostics) && !(null == (r11 = null == t11 ? void 0 : t11.options) ? void 0 : r11.diagnostics);
          });
          return true;
        } catch (t11) {
          return false;
        }
      }, r10.warn = function(t11, e11) {
        try {
          if (this.isDisableDiagnosticsConsole()) return;
          aw(t11, e11);
        } catch (e12) {
          j(ue.CUSTOM_ERROR, e12, { custom_name: "diagnostics_console", custom_enum: t11 });
        }
      }, r10.pixelDidMount = function(t11) {
        var e11 = this;
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var r11 = { taskName: window.ttq._pf_tn, functionName: "console_plugin_pixelDidMount", start: performance.now() };
        } catch (t12) {
        }
        t11.getParameterInfo().then(function(t12) {
          e11.handlePixelInfoValidate(t12);
        }).catch(function(t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "diagnostics_console", custom_enum: "pixel" });
        });
        try {
          window.ttq && window.ttq._ppf && (r11.end = performance.now(), window.ttq._ppf.push(r11));
        } catch (t12) {
        }
      }, r10.pixelSend = function(t11, e11, r11, n10, o10) {
        void 0 === n10 && (n10 = {});
        try {
          n10 && n10._i || o10 !== uS.TRACK || e11 === rI || this.handleEventPayloadValidate(av()(r11 || {}));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "diagnostics_console", custom_enum: "track" });
        }
      }, r10.handlePixelInfoValidate = function(t11) {
        if (t11.status !== u0.Live) return void this.warn(uO.INVALID_PIXEL_CODE);
      }, r10.handleEventPayloadValidate = function(t11) {
        t11.properties || (t11.properties = {}), aO(t11) && this.warn(uO.EMPTY_EVENT_TYPE_NAME), aI(t11) || this.warn(uO.MISMATCHED_EVENT_TYPE_NAME_FOR_CUSTOM_EVENT), aT(t11) || this.warn(uO.LONG_EVENT_TYPE_NAME), aS(t11) && this.warn(uO.MISSING_EMAIL_AND_PHONE), aR(t11) && this.warn(uO.INVALID_EMAIL_INFORMATION), aN(t11) && this.warn(uO.INVALID_EMAIL_FORMAT), aL(t11) && this.warn(uO.INVALID_PHONE_NUMBER_INFORMATION), aA(t11) && this.warn(uO.INVALID_PHONE_NUMBER_FORMAT), ax(t11) && this.warn(uO.MISSING_CONTENT_ID), aP(t11) || this.warn(uO.INVALID_CONTENT_ID), aC(t11) || this.warn(uO.INVALID_CONTENT_TYPE), ak(t11) || this.warn(uO.INVALID_EVENT_PARAMETER_VALUE), aD(t11) && this.warn(uO.MISSING_VALUE_PARAMETER), aM(t11) || this.warn(uO.INVALID_CURRENCY_CODE), aj(t11) && this.warn(uO.MISSING_CURRENCY_PARAMETER, { learn_more: "" });
      }, e10;
    })(n$);
    aG = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), aU(0, eI(g.CONTEXT)), aU(1, eI(g.TTQ_REPORTERS)), aU(2, eI(g.TTQ_GLOBAL_OPTIONS))], aG);
    var aH = "https://analytics.tiktok.com/i18n/pixel/eb.js", aV = "_tt_event_builder";
    function aq(t10, e10) {
      return (aq = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    (c2 = u1 || (u1 = {})).EVENT_BUILD_BOOTSTRAP_ACK = "event_builder_bootstrap_ack", c2.EVENT_BUILD_WRONG_CODE = "event_builder_wrong_code", c2.EVENT_BUILD_BOOTSTRAP = "event_builder_bootstrap";
    var aB = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, aK = (function(t10) {
      function e10(e11, r10) {
        var n10;
        return (n10 = t10.call(this, { name: "EventBuilder", reporters: r10, context: e11 }) || this).pluginMounted = false, n10;
      }
      return e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, aq(e10, t10), e10.prototype.pixelDidMount = function(t11) {
        var e11 = this;
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var r10 = { taskName: window.ttq._pf_tn, functionName: "event_builder_plugin_pixelDidMount", start: performance.now() };
        } catch (t12) {
        }
        if (!this.pluginMounted) {
          this.pluginMounted = true;
          var n10 = O(), o10 = function(t12) {
            t12.data.type === u1.EVENT_BUILD_BOOTSTRAP && !n10._event_builder_pickup_sdk_loaded && (e11.reporters.find(function(e12) {
              return e12.getReporterId() === t12.data.pixelCode;
            }) ? (n10._event_builder_pickup_sdk_loaded = true, e$(aV, t12.data), rE(aH).then(function() {
              window.opener.window.postMessage({ type: u1.EVENT_BUILD_BOOTSTRAP_ACK }, "*");
            }).catch(function(t13) {
              j(ue.CUSTOM_ERROR, t13, { custom_name: "event_builder_load_error", custom_enum: "load_ebjs" });
            })) : n10._event_builder_pickup_sdk_verify_flag || (setTimeout(function() {
              e11.reporters.find(function(e12) {
                return e12.getReporterId() === t12.data.pixelCode;
              }) || window.opener.window.postMessage({ type: u1.EVENT_BUILD_WRONG_CODE }, "*");
            }, 5e3), n10._event_builder_pickup_sdk_verify_flag = true));
          };
          !n10._event_builder_pickup_sdk_loaded && (eQ(aV) ? rE(aH).then(function() {
            n10._event_builder_pickup_sdk_loaded = true;
          }) : window.opener && (window.addEventListener("message", o10), setTimeout(function() {
            window.removeEventListener("message", o10);
          }, 8e3)));
          try {
            window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10));
          } catch (t12) {
          }
        }
      }, e10;
    })(n$);
    function aW(t10, e10) {
      return (aW = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    aK = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), aB(0, eI(g.CONTEXT)), aB(1, eI(g.TTQ_REPORTERS))], aK);
    var aY = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, aJ = "tt_pixel_is_enrich_ipv6_triggered_by_enrich_am", aX = (function(t10) {
      function e10(e11, r11, n10, o10) {
        var i10;
        return (i10 = t10.call(this, { name: "EnrichIpv6", reporters: r11, context: e11 }) || this).hasReported = false, i10.shouldReportAfterEnrichAM = false, i10.reportService = n10, i10.env = o10, i10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, aW(e10, t10);
      var r10 = e10.prototype;
      return r10.isPixelEnrichIpv6 = function() {
        var t11 = this.reporters;
        return !!t11 && 0 !== t11.length && t11.every(function(t12) {
          return t12 && t12.plugins && true === t12.plugins.EnrichIpv6;
        });
      }, r10.isEnrichIpv6V2SwitchOn = function() {
        var t11 = "EnrichIpv6V2";
        try {
          var e11 = O()._plugins || {};
          if (null != e11[t11]) return !!e11[t11];
          return false;
        } catch (t12) {
          return false;
        }
      }, r10.buildEnrichIpv6Data = function(t11) {
        var e11 = this.isEnrichIpv6V2SwitchOn() ? "#source=2" : "#source=1";
        return Object.assign(Object.assign({}, t11), { event: "EnrichIpv6", trigger_event: t11.event, message_id: t11.message_id + e11 });
      }, r10.pixelSend = function(t11, e11, r11, n10, o10) {
        void 0 === n10 && (n10 = {});
        try {
          var i10;
          if (o10 !== uS.TRACK || !("Shopify" === L(t11) || this.isEnrichIpv6V2SwitchOn()) || tG(this.env) || !(r11 && r11.message_id) || ((null == (i10 = this.context.getPageSign().pageIndex) ? void 0 : i10.index) === 0 && !this.hasReported && this.isPixelEnrichIpv6() && (this.hasReported = true, this.reportService.report(e7, this.buildEnrichIpv6Data(r11), uN.htmlHttpReport)), "true" === sessionStorage.getItem(aJ))) return;
          "EnrichAM" === e11 && (this.shouldReportAfterEnrichAM = true), this.shouldReportAfterEnrichAM && this.isPixelEnrichIpv6() && (this.shouldReportAfterEnrichAM = false, sessionStorage.setItem(aJ, "true"), this.reportService.report(e7, this.buildEnrichIpv6Data(r11), uN.htmlHttpReport));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "enrich_ipv6_report" });
        }
      }, e10;
    })(n$);
    function az(t10) {
      return performance && performance.timing ? t10 ? Q() - t10 : Q() - performance.timing.navigationStart : -1;
    }
    function aQ(t10, e10) {
      return function() {
        for (var r10 = arguments.length, n10 = Array(r10), o10 = 0; o10 < r10; o10++) n10[o10] = arguments[o10];
        window.requestIdleCallback ? window.requestIdleCallback(t10.bind.apply(t10, [e10].concat(n10))) : t10.apply(e10, n10);
      };
    }
    function aZ(t10, e10) {
      void 0 === e10 && (e10 = 4);
      try {
        if (Number.isInteger(t10)) return t10;
        return parseFloat(t10.toFixed(e10));
      } catch (t11) {
        return -1;
      }
    }
    function a$(t10, e10, r10) {
      var n10 = t10.plugins, o10 = u3[e10];
      return !o10 || true === n10[sV] && (null == r10 ? void 0 : r10[o10]) === true;
    }
    aX = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), aY(0, eI(g.CONTEXT)), aY(1, eI(g.TTQ_REPORTERS)), aY(2, eI(g.REPORT_SERVICE)), aY(3, eI(g.ENV))], aX), (c3 = u2 || (u2 = {})).FIRST_CONTENTFUL_PAINT = "fcp", c3.LARGEST_CONTENTFUL_PAINT = "lcp", c3.FIRST_INPUT_DELAY = "fid", c3.TIME_TO_FIRST_BYTE = "ttfb", c3.PAGE_LEAVE = "pl", c3.LOAD_FINISH = "lf", c3.TIME_WINDOW_TRACKER = "twt", c3.TIME_TO_INTERACTIVE = "tti", (c6 = u3 || (u3 = {})).performance = "performance", c6.interaction = "interaction";
    var a0 = (function() {
      function t10(t11, e11, r10, n10) {
        n10 ? (this.reportService = r10, this.context = t11, this.reporters = e11, this.reportUrl = n10) : j(ue.CUSTOM_ERROR, Error("empty reportUrl"), { custom_name: "empty_reportUrl", custom_enum: "page_perf_monitor" });
      }
      var e10 = t10.prototype;
      return e10.getResult = function(t11) {
        return { action_event: t11 };
      }, e10.report = function(t11) {
        var e11 = this;
        if (void 0 !== t11) {
          var r10 = this.getReportPixelList(), n10 = this.assemblyReportData(uS.PAGE, t11, r10);
          n10 && this.reportService.reportPreTasks.then(function() {
            e11.reportService.report(e11.reportUrl, n10, uN.defaultReport, uL.P0);
          }), this.resetAfterReport();
        }
      }, e10.getReportPixelList = function() {
        return this.reporters;
      }, e10.assemblyReportData = function(t11, e11, r10) {
        if (0 !== r10.length) {
          var n10, o10 = r10.map(function(t12) {
            return t12.getReporterId();
          }), i10 = this.context.getPageSign(), a10 = r10[0], c10 = a10.assemblyData(a10.getReporterId(), "", {}, {}, uS.PAGE);
          return delete c10.event, c10.action = t11, c10.auto_collected_properties = e11, c10.context.pixel || (c10.context.pixel = {}), c10.context.pixel.code = o10[0], c10.context.pixel.codes = o10.join("|"), c10.context.index = null == (n10 = i10.pageIndex) ? void 0 : n10.index, c10.context.session_id = i10.sessionId, c10.context.pageview_id = tr(this.context.getPageViewId(), a10.reporterInfo.loadId, "::"), c10.message_id = c10.message_id.replace(/-[^-]*$/, ""), c10;
        }
      }, t10;
    })();
    function a1(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    function a2(t10, e10) {
      return (a2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var a3, a6, a5, a8, a4, a9, a7, ct, ce, cr, cn, co, ci, ca, cc, cu, cs, cl, cf, ch, cp, cd, cv, c_, cm, cg, cy, cE, cb, cw, cO, cI, cT, cS, cR, cN, cL, cA, cx, cP, cC, ck, cD, cM, cj, cF, cU, cG, cH, cV, cq, cB, cK, cW, cY, cJ, cX, cz, cQ, cZ, c$, c0, c1, c2, c3, c6, c5, c8, c4, c9, c7, ut, ue, ur, un, uo, ui, ua, uc, uu, us, ul, uf, uh, up, ud, uv, u_, um, ug, uy, uE, ub, uw, uO, uI, uT, uS, uR, uN, uL, uA, ux, uP, uC, uk, uD, uM, uj, uF, uU, uG, uH, uV, uq, uB, uK, uW, uY, uJ, uX, uz, uQ, uZ, u$, u0, u1, u2, u3, u6, u5, u8, u4, u9 = (function(t10) {
      function e10(e11, r11, n10, o10, i10) {
        var a10;
        return void 0 === i10 && (i10 = []), (a10 = t10.call(this, e11, r11, n10, o10) || this).clickTimes = 0, a10.clickTimesTotal = 0, a10.scrollTimes = 0, a10.scrollTimesTotal = 0, a10.stayTime = 0, a10.stayTimeReported = false, a10.rules = [], a10.rules = i10, a10.init(), a10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, a2(e10, t10);
      var r10 = e10.prototype;
      return r10.init = function() {
        var t11, e11, r11 = this;
        t11 = aQ(this.updateClickTimes, this), ee(u_.CLICK, function(e12) {
          t11();
        }, { throttle: true, interval: 100 }, { observerType: u_.CLICK, pluginName: "PageInteractionMonitor", target: window, environment: "window", listenEventTypes: [u_.CLICK], mode: "append" }), e11 = aQ(this.updateScrollTimes, this), ee(u_.SCROLL, function(t12) {
          e11();
        }, { throttle: true, interval: 500 }, { observerType: u_.SCROLL, pluginName: "PageInteractionMonitor", target: window, environment: "window", listenEventTypes: [u_.SCROLL], mode: "append" }), setInterval(function() {
          r11.reportInteraction();
        }, 1e4);
      }, r10.reportInteraction = function() {
        this.isUpdated() && (this.report(this.getResult(u2.TIME_WINDOW_TRACKER)), this.resetAfterReport());
      }, r10.getResult = function(t11) {
        return this.getResultOnWindowTracker(t11);
      }, r10.getResultOnPageLeave = function(t11) {
        var e11;
        if (this.updateStayTime(), this.shouldReport() && !this.stayTimeReported) return this.stayTimeReported = true, e11 = { metrics_type: "ct|st|pl", ct: this.clickTimes, st: this.scrollTimes, pl: this.stayTime }, { action_event: t11, inter: { ct: this.clickTimes, st: this.scrollTimes, pl: this.stayTime }, page_inter: e11 };
      }, r10.getResultOnWindowTracker = function(t11) {
        var e11;
        return e11 = { metrics_type: "ct|st", ct: this.clickTimes, st: this.scrollTimes }, { action_event: t11, inter: { ct: this.clickTimes, st: this.scrollTimes }, page_inter: e11 };
      }, r10.updateClickTimes = function() {
        this.clickTimes += 1, this.clickTimesTotal += 1;
      }, r10.updateScrollTimes = function() {
        this.scrollTimes += 1, this.scrollTimesTotal += 1;
      }, r10.updateStayTime = function() {
        this.stayTime = Math.floor(az());
      }, r10.shouldReport = function() {
        for (var t11, e11 = (function(t12, e12) {
          var r12 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
          if (r12) return (r12 = r12.call(t12)).next.bind(r12);
          if (Array.isArray(t12) || (r12 = (function(t13, e13) {
            if (t13) {
              if ("string" == typeof t13) return a1(t13, void 0);
              var r13 = Object.prototype.toString.call(t13).slice(8, -1);
              if ("Object" === r13 && t13.constructor && (r13 = t13.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t13);
              if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return a1(t13, e13);
            }
          })(t12))) {
            r12 && (t12 = r12);
            var n10 = 0;
            return function() {
              return n10 >= t12.length ? { done: true } : { done: false, value: t12[n10++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(this.rules); !(t11 = e11()).done; ) {
          var r11 = t11.value;
          try {
            if (!r11({ clickTimes: this.clickTimesTotal, scrollTimes: this.scrollTimesTotal, stayTime: this.stayTime })) return false;
          } catch (t12) {
            return false;
          }
        }
        return true;
      }, r10.isUpdated = function() {
        return 0 != this.clickTimes || 0 != this.scrollTimes;
      }, r10.resetAfterReport = function() {
        this.clickTimes = 0, this.scrollTimes = 0;
      }, e10;
    })(a0), u7 = function(t10) {
      setTimeout(function() {
        t10(u2.TIME_TO_INTERACTIVE, -1);
      }, 0);
    }, st = function(t10) {
      var e10 = function() {
        new Promise(function(t11, e11) {
          setTimeout(function() {
            if ((function() {
              try {
                return !!(performance && performance.getEntriesByType);
              } catch (t12) {
                return false;
              }
            })()) {
              var r10 = performance.getEntriesByType("navigation");
              if (r10.length > 0) {
                var n10 = r10[0];
                t11(n10.loadEventEnd - n10.startTime);
              } else window.performance.timing ? t11(window.performance.timing.loadEventEnd - window.performance.timing.navigationStart || -1) : e11("Performance timing not supported");
            }
          }, 0);
        }).then(function(e11) {
          t10(u2.LOAD_FINISH, e11);
        }).catch(function(e11) {
          t10(u2.LOAD_FINISH, -1);
        });
      };
      "complete" === window.document.readyState ? e10() : window.addEventListener("load", e10);
    }, se = -1, sr = function(t10) {
      addEventListener("pageshow", function(e10) {
        e10.persisted && (se = e10.timeStamp, t10(e10));
      }, true);
    }, sn = function() {
      return window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    }, so = function() {
      var t10 = sn();
      return t10 && t10.activationStart || 0;
    }, si = function(t10, e10) {
      var r10 = sn(), n10 = "navigate";
      return se >= 0 ? n10 = "back-forward-cache" : r10 && (document.prerendering || so() > 0 ? n10 = "prerender" : document.wasDiscarded ? n10 = "restore" : r10.type && (n10 = r10.type.replace(/_/g, "-"))), { name: t10, value: void 0 === e10 ? -1 : e10, rating: "good", delta: 0, entries: [], id: "v3-".concat(Date.now(), "-").concat(Math.floor(8999999999999 * Math.random()) + 1e12), navigationType: n10 };
    }, sa = function(t10, e10, r10) {
      try {
        if (PerformanceObserver.supportedEntryTypes.includes(t10)) {
          var n10 = new PerformanceObserver(function(t11) {
            Promise.resolve().then(function() {
              e10(t11.getEntries());
            });
          });
          return n10.observe(Object.assign({ type: t10, buffered: true }, r10 || {})), n10;
        }
      } catch (t11) {
      }
    }, sc = function(t10, e10, r10, n10) {
      var o10, i10;
      return function(a10) {
        var c10;
        e10.value >= 0 && (a10 || n10) && ((i10 = e10.value - (o10 || 0)) || void 0 === o10) && (o10 = e10.value, e10.delta = i10, c10 = e10.value, e10.rating = c10 > r10[1] ? "poor" : c10 > r10[0] ? "needs-improvement" : "good", t10(e10));
      };
    }, su = function(t10) {
      requestAnimationFrame(function() {
        return requestAnimationFrame(function() {
          return t10();
        });
      });
    }, ss = function(t10) {
      var e10 = function(e11) {
        "pagehide" !== e11.type && "hidden" !== document.visibilityState || t10(e11);
      };
      addEventListener("visibilitychange", e10, true), addEventListener("pagehide", e10, true);
    }, sl = function(t10) {
      var e10 = false;
      return function(r10) {
        e10 || (t10(r10), e10 = true);
      };
    }, sf = -1, sh = function() {
      return "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0;
    }, sp = function(t10) {
      "hidden" === document.visibilityState && sf > -1 && (sf = "visibilitychange" === t10.type ? t10.timeStamp : 0, sv());
    }, sd = function() {
      addEventListener("visibilitychange", sp, true), addEventListener("prerenderingchange", sp, true);
    }, sv = function() {
      removeEventListener("visibilitychange", sp, true), removeEventListener("prerenderingchange", sp, true);
    }, s_ = function() {
      return sf < 0 && (sf = sh(), sd(), sr(function() {
        setTimeout(function() {
          sf = sh(), sd();
        }, 0);
      })), { get firstHiddenTime() {
        return sf;
      } };
    }, sm = function(t10) {
      document.prerendering ? addEventListener("prerenderingchange", function() {
        return t10();
      }, true) : t10();
    }, sg = [1800, 3e3], sy = function(t10, e10) {
      e10 = e10 || {}, sm(function() {
        var r10, n10 = s_(), o10 = si("FCP"), i10 = sa("paint", function(t11) {
          t11.forEach(function(t12) {
            "first-contentful-paint" === t12.name && (i10.disconnect(), t12.startTime < n10.firstHiddenTime && (o10.value = Math.max(t12.startTime - so(), 0), o10.entries.push(t12), r10(true)));
          });
        });
        i10 && (r10 = sc(t10, o10, sg, e10.reportAllChanges), sr(function(n11) {
          r10 = sc(t10, o10 = si("FCP"), sg, e10.reportAllChanges), su(function() {
            o10.value = performance.now() - n11.timeStamp, r10(true);
          });
        }));
      });
    }, sE = [0.1, 0.25], sb = function(t10, e10) {
      e10 = e10 || {}, sy(sl(function() {
        var r10, n10 = si("CLS", 0), o10 = 0, i10 = [], a10 = function(t11) {
          t11.forEach(function(t12) {
            if (!t12.hadRecentInput) {
              var e11 = i10[0], r11 = i10[i10.length - 1];
              o10 && t12.startTime - r11.startTime < 1e3 && t12.startTime - e11.startTime < 5e3 ? (o10 += t12.value, i10.push(t12)) : (o10 = t12.value, i10 = [t12]);
            }
          }), o10 > n10.value && (n10.value = o10, n10.entries = i10, r10());
        }, c10 = sa("layout-shift", a10);
        c10 && (r10 = sc(t10, n10, sE, e10.reportAllChanges), ss(function() {
          a10(c10.takeRecords()), r10(true);
        }), sr(function() {
          o10 = 0, r10 = sc(t10, n10 = si("CLS", 0), sE, e10.reportAllChanges), su(function() {
            return r10();
          });
        }), setTimeout(r10, 0));
      }));
    }, sw = { passive: true, capture: true }, sO = /* @__PURE__ */ new Date(), sI = function(t10, e10) {
      u6 || (u6 = e10, u5 = t10, u8 = /* @__PURE__ */ new Date(), sR(removeEventListener), sT());
    }, sT = function() {
      if (u5 >= 0 && u5 < u8 - sO) {
        var t10 = { entryType: "first-input", name: u6.type, target: u6.target, cancelable: u6.cancelable, startTime: u6.timeStamp, processingStart: u6.timeStamp + u5 };
        u4.forEach(function(e10) {
          e10(t10);
        }), u4 = [];
      }
    }, sS = function(t10) {
      if (t10.cancelable) {
        var e10, r10, n10, o10 = (t10.timeStamp > 1e12 ? /* @__PURE__ */ new Date() : performance.now()) - t10.timeStamp;
        "pointerdown" == t10.type ? (e10 = function() {
          sI(o10, t10), n10();
        }, r10 = function() {
          n10();
        }, n10 = function() {
          removeEventListener("pointerup", e10, sw), removeEventListener("pointercancel", r10, sw);
        }, addEventListener("pointerup", e10, sw), addEventListener("pointercancel", r10, sw)) : sI(o10, t10);
      }
    }, sR = function(t10) {
      ["mousedown", "keydown", "touchstart", "pointerdown"].forEach(function(e10) {
        return t10(e10, sS, sw);
      });
    }, sN = [100, 300], sL = function(t10, e10) {
      e10 = e10 || {}, sm(function() {
        var r10, n10 = s_(), o10 = si("FID"), i10 = function(t11) {
          t11.startTime < n10.firstHiddenTime && (o10.value = t11.processingStart - t11.startTime, o10.entries.push(t11), r10(true));
        }, a10 = function(t11) {
          t11.forEach(i10);
        }, c10 = sa("first-input", a10);
        r10 = sc(t10, o10, sN, e10.reportAllChanges), c10 && ss(sl(function() {
          a10(c10.takeRecords()), c10.disconnect();
        })), c10 && sr(function() {
          r10 = sc(t10, o10 = si("FID"), sN, e10.reportAllChanges), u4 = [], u5 = -1, u6 = null, sR(addEventListener), u4.push(i10), sT();
        });
      });
    }, sA = [2500, 4e3], sx = {}, sP = function(t10, e10) {
      e10 = e10 || {}, sm(function() {
        var r10, n10 = s_(), o10 = si("LCP"), i10 = function(t11) {
          var e11 = t11[t11.length - 1];
          e11 && e11.startTime < n10.firstHiddenTime && (o10.value = Math.max(e11.startTime - so(), 0), o10.entries = [e11], r10());
        }, a10 = sa("largest-contentful-paint", i10);
        if (a10) {
          r10 = sc(t10, o10, sA, e10.reportAllChanges);
          var c10 = sl(function() {
            sx[o10.id] || (i10(a10.takeRecords()), a10.disconnect(), sx[o10.id] = true, r10(true));
          });
          ["keydown", "click"].forEach(function(t11) {
            addEventListener(t11, function() {
              return setTimeout(c10, 0);
            }, true);
          }), ss(c10), sr(function(n11) {
            r10 = sc(t10, o10 = si("LCP"), sA, e10.reportAllChanges), su(function() {
              o10.value = performance.now() - n11.timeStamp, sx[o10.id] = true, r10(true);
            });
          });
        }
      });
    }, sC = [800, 1800], sk = function t10(e10) {
      document.prerendering ? sm(function() {
        return t10(e10);
      }) : "complete" !== document.readyState ? addEventListener("load", function() {
        return t10(e10);
      }, true) : setTimeout(e10, 0);
    }, sD = function(t10, e10) {
      e10 = e10 || {};
      var r10 = si("TTFB"), n10 = sc(t10, r10, sC, e10.reportAllChanges);
      sk(function() {
        var o10 = sn();
        if (o10) {
          var i10 = o10.responseStart;
          if (i10 <= 0 || i10 > performance.now()) return;
          r10.value = Math.max(i10 - so(), 0), r10.entries = [o10], n10(true), sr(function() {
            (n10 = sc(t10, r10 = si("TTFB", 0), sC, e10.reportAllChanges))(true);
          });
        }
      });
    };
    function sM(t10, e10) {
      return (sM = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var sj = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, sF = (function(t10) {
      function e10(e11, r11, n10, o10) {
        var i10;
        return (i10 = t10.call(this, e11, r11, n10, o10) || this).cls = -1, i10.init(), i10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, sM(e10, t10);
      var r10 = e10.prototype;
      return r10.init = function() {
        sb(this.clsHandler.bind(this), { reportAllChanges: true }), sD(this.webVitalHandler.bind(this)), sy(this.webVitalHandler.bind(this)), sP(this.webVitalHandler.bind(this), { reportAllChanges: true }), sL(this.webVitalHandler.bind(this)), u7(this.baseHandler.bind(this)), st(this.baseHandler.bind(this));
      }, r10.getResult = function(t11) {
        var e11 = Math.floor(az()), r11 = { ttns: e11, cls: aZ(this.cls), idx: this.getSessionIndex(), pep: aZ(this.getPep()) }, n10 = ["cls", "idx", "pep"];
        n10.unshift(t11);
        var o10 = { metrics_type: n10.join("|"), cls: r11.cls, idx: r11.idx, pep: r11.pep };
        return o10[t11] = e11, { action_event: t11, perf: r11, page_perf: o10 };
      }, r10.resetAfterReport = function() {
      }, r10.clsHandler = function(t11) {
        this.cls = t11.value || -1;
      }, r10.webVitalHandler = function(t11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var e11, r11 = { taskName: window.ttq._pf_tn || "page_data_web_vital_handler", functionName: window.ttq._pf_tn && "page_data_web_vital_handler", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "page_data_web_vital_handler");
          }
        } catch (t12) {
        }
        var n10 = this.getResult(t11.name.toLocaleLowerCase());
        n10.perf && (n10.perf.ttns = (null == t11 ? void 0 : t11.value) ? Math.floor(t11.value) : -1), n10.page_perf && (n10.page_perf[t11.name.toLocaleLowerCase()] = null == (e11 = null == n10 ? void 0 : n10.perf) ? void 0 : e11.ttns), this.report(n10), this.resetAfterReport();
        try {
          window.ttq && window.ttq._ppf && (r11.end = performance.now(), window.ttq._ppf.push(r11), "page_data_web_vital_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
        } catch (t12) {
        }
      }, r10.baseHandler = function(t11, e11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var r11, n10 = { taskName: window.ttq._pf_tn || "page_data_base_handler", functionName: window.ttq._pf_tn && "page_data_base_handler", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "page_data_base_handler");
          }
        } catch (t12) {
        }
        var o10 = this.getResult(t11);
        o10.perf && (o10.perf.ttns = e11 ? Math.floor(e11) : -1), o10.page_perf && (o10.page_perf[t11] = null == (r11 = o10.perf) ? void 0 : r11.ttns), this.report(o10), this.resetAfterReport();
        try {
          window.ttq && window.ttq._ppf && (n10.end = performance.now(), window.ttq._ppf.push(n10), "page_data_base_handler" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
        } catch (t12) {
        }
      }, r10.getSessionIndex = function() {
        var t11, e11 = null == (t11 = this.context.getPageSign().pageIndex) ? void 0 : t11.main;
        return null == e11 ? -1 : e11;
      }, r10.getCurrScrollPosition = function() {
        return document.documentElement.scrollTop || document.body.scrollTop;
      }, r10.getViewportHeight = function() {
        return window.innerHeight || document.documentElement.clientHeight;
      }, r10.getMaxHeight = function() {
        var t11 = document.body, e11 = document.documentElement;
        return Math.max(t11.scrollHeight, t11.offsetHeight, e11.clientHeight, e11.scrollHeight, e11.offsetHeight);
      }, r10.getPep = function() {
        return (this.getCurrScrollPosition() + this.getViewportHeight()) / this.getMaxHeight();
      }, e10;
    })(a0);
    sF = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([sj(0, eI(g.CONTEXT)), sj(1, eI(g.TTQ_REPORTERS)), sj(2, eI(g.REPORT_SERVICE))], sF);
    var sU = [function(t10) {
      var e10 = t10.clickTimes, r10 = t10.scrollTimes;
      return e10 >= 1 || r10 >= 1;
    }];
    function sG(t10, e10) {
      return (sG = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var sH = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, sV = "PageData", sq = (function(t10) {
      function e10(e11, r11, n10, o10, i10) {
        var a10;
        return void 0 === i10 && (i10 = {}), (a10 = t10.call(this, { name: sV, reporters: r11, context: e11 }) || this).monitors = [], a10.isPagePerfInit = false, a10.isPageInterInit = false, a10.reportService = n10, a10.context = e11, a10.reporters = r11, a10.env = o10, a10.ttqOptions = i10 || {}, a10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, sG(e10, t10);
      var r10 = e10.prototype;
      return r10.init = function(t11) {
        this.isPageInterEnabled(t11) && this.initInteraction(), this.isPagePerfEnabled(t11) && this.initPerformance();
      }, r10.initInteraction = function() {
        this.isPageInterInit || (this.interactionMonitor = new u9(this.context, this.reporters, this.reportService, rP(uS.PAGE_INTERACTION), sU), this.monitors.push(this.interactionMonitor), this.isPageInterInit = true);
      }, r10.initPerformance = function() {
        this.isPagePerfInit || (this.performanceMonitor = new sF(this.context, this.reporters, this.reportService, rP(uS.PAGE_PERFORMANCE)), this.monitors.push(this.performanceMonitor), this.isPagePerfInit = true);
      }, r10.isPagePerfEnabled = function(t11) {
        return tG(this.env) || a$(t11, u3.performance, this.ttqOptions.page_data);
      }, r10.isPageInterEnabled = function(t11) {
        return tG(this.env) || a$(t11, u3.interaction, this.ttqOptions.page_data);
      }, r10.report = function(t11) {
        if (this.isPageInterInit) {
          var e11 = this.interactionMonitor.getResultOnPageLeave(t11);
          void 0 !== e11 && (this.interactionMonitor.report(e11), this.interactionMonitor.resetAfterReport());
        }
      }, r10.pageWillLeave = function(t11) {
        this.report(u2.PAGE_LEAVE);
      }, r10.pixelDidMount = function(t11) {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var e11 = { taskName: window.ttq._pf_tn, functionName: "page_plugin_pixelDidMount", start: performance.now() };
        } catch (t12) {
        }
        this.init(t11);
        try {
          window.ttq && window.ttq._ppf && (e11.end = performance.now(), window.ttq._ppf.push(e11));
        } catch (t12) {
        }
      }, e10;
    })(n$);
    sq = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), sH(0, eI(g.CONTEXT)), sH(1, eI(g.TTQ_REPORTERS)), sH(2, eI(g.REPORT_SERVICE)), sH(3, eI(g.ENV)), sH(4, eI(g.TTQ_GLOBAL_OPTIONS))], sq);
    var sB = { initAllModule: 1, webTtqFactory: 2, handleCache: 3, webReporterFactory: 4, initAutoForm: 5, auto_config_plugin_pixelDidMount: 6, callback_plugin_pixelDidMount: 7, console_plugin_pixelDidMount: 8, event_builder_plugin_pixelDidMount: 9, shopify_plugin_pixelDidMount: 10, page_plugin_pixelDidMount: 11, competitor_insight_plugin_init: 12, getPixelInstalledPosition: 13, getPixelScriptByPixelCode: 14, resetExpires: 15, freezeAPI: 16, handlePixelRules: 17, mergeWebGlobalTtq: 18, handleGlobalCache: 22, getPixelDetail: 19, basettq_init_context_info: 20, initAutoForm_getOverallFormDetail: 21, web_track_handler: 23, identify_api_handler: 24, updateParameterInferenceData: 25 }, sK = { identify_api_handler: { id: 1, fn: [] }, identify_encryption: { id: 2, fn: [] }, identify_after_encryption: { id: 3, fn: [] }, track_api_handler: { id: 4, fn: [] }, track_after_reporter_init: { id: 5, fn: [] }, track_after_report_preposition: { id: 6, fn: [] }, init: { id: 7, fn: [sB.initAllModule, sB.webTtqFactory, sB.handleCache, sB.webReporterFactory, sB.initAutoForm, sB.freezeAPI, sB.handlePixelRules, sB.resetExpires, sB.mergeWebGlobalTtq, sB.auto_config_plugin_pixelDidMount, sB.callback_plugin_pixelDidMount, sB.console_plugin_pixelDidMount, sB.event_builder_plugin_pixelDidMount, sB.shopify_plugin_pixelDidMount, sB.page_plugin_pixelDidMount, sB.competitor_insight_plugin_init, sB.getPixelInstalledPosition, sB.getPixelScriptByPixelCode, sB.handleGlobalCache, sB.basettq_init_context_info, sB.initAutoForm_getOverallFormDetail, sB.web_track_handler, sB.identify_api_handler, sB.updateParameterInferenceData] }, page_api_handler: { id: 8, fn: [] }, auto_advanced_matching_handler: { id: 9, fn: [] }, auto_config_metadata_handler: { id: 10, fn: [] }, auto_config_click_handler: { id: 11, fn: [] }, auto_config_form_handler: { id: 12, fn: [] }, event_builder_dispatcher: { id: 13, fn: [] }, page_data_web_vital_handler: { id: 14, fn: [] }, page_data_base_handler: { id: 15, fn: [] } }, sW = (function() {
      function t10() {
        this.queue = [], this.currentTaskMap = {};
      }
      var e10 = t10.prototype;
      return e10.handleCache = function(t11) {
        var e11 = this;
        t11.forEach(function(t12) {
          e11.push(t12);
        });
      }, e10.push = function(t11) {
        var e11 = t11.taskName, r10 = t11.functionName, n10 = t11.start, o10 = Math.round((t11.end - n10) * 1e3), i10 = e11 && this.getTaskIdFromName(e11);
        if (i10) {
          var a10 = this.currentTaskMap[i10];
          if (a10 || (this.currentTaskMap[i10] = a10 = { id: i10, d: -1 }), r10) {
            var c10 = this.getFunctionIdFromName(r10);
            c10 && (a10.f = [].concat(a10.f || [], [{ id: c10, d: o10 }]));
          } else a10.d = o10, this.queue.push(a10), delete this.currentTaskMap[i10];
        }
      }, e10.print = function() {
        return this.queue;
      }, e10.printAndClear = function() {
        var t11 = this.print();
        return this.clear(), t11;
      }, e10.clear = function() {
        this.queue = [];
      }, e10.getTaskIdFromName = function(t11) {
        var e11;
        return null == (e11 = sK[t11]) ? void 0 : e11.id;
      }, e10.getFunctionIdFromName = function(t11) {
        return sB[t11];
      }, t10;
    })();
    function sY(t10, e10) {
      return (sY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var sJ = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, sX = (function(t10) {
      function e10(e11, r10) {
        var n10;
        return (n10 = t10.call(this, { name: "RuntimeMeasurement", reporters: r10, context: e11 }) || this).initialize = false, n10.init(), n10;
      }
      return e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, sY(e10, t10), e10.prototype.init = function() {
        if (!this.initialize) {
          this.performanceDataQueue = new sW();
          var t11 = O();
          t11 && t11._ppf && (this.performanceDataQueue.handleCache(t11._ppf), t11._ppf = this.performanceDataQueue), this.initialize = true;
        }
      }, e10;
    })(n$);
    sX = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), sJ(0, eI(g.CONTEXT)), sJ(1, eI(g.TTQ_REPORTERS))], sX), (t2 = a3 || (a3 = {}))[t2.OTHER = 0] = "OTHER", t2[t2.ANDROID = 1] = "ANDROID", t2[t2.IOS = 2] = "IOS";
    var sz = [ue.LOAD_START, ue.LOAD_END, ue.INIT_START, ue.INIT_END, ue.JSB_INIT_START, ue.JSB_INIT_END, ue.AD_INFO_INIT_START, ue.AD_INFO_INIT_END, ue.IDENTIFY_INIT_START, ue.IDENTIFY_INIT_END, ue.PLUGIN_INIT_START, ue.PLUGIN_INIT_END], sQ = [ue.BEFORE_INIT, ue.INIT_START, ue.INIT_END, ue.HTTP_SEND, ue.AD_INFO_INIT_END];
    function sZ(t10) {
      try {
        if (!performance || !performance.timing) return -1;
        if (t10) return Q() - t10;
        return Q() - performance.timing.navigationStart;
      } catch (t11) {
      }
      return -1;
    }
    var s$ = function(t10, e10) {
      void 0 === e10 && (e10 = "");
      try {
        var r10 = [], n10 = performance.getEntriesByType("resource");
        if (n10 && Array.isArray(n10)) {
          var o10 = [RegExp("/i18n/pixel/events\\.js\\?sdkid=" + t10), RegExp("/i18n/pixel/sdk\\.js\\?sdkid=" + t10)];
          n10.forEach(function(t11) {
            var e11 = t11.name, n11 = t11.duration;
            o10.some(function(t12) {
              return t12.test(e11);
            }) && r10.push({ name: e11, duration: n11 });
          });
          var i10 = document && document.currentScript, a10 = i10 && i10.src;
          if (a10 || !a10 && e10) {
            var c10 = n10.find(function(t11) {
              return t11.name.indexOf(a10 || e10) > -1;
            });
            c10 && r10.push({ name: c10.name, duration: c10.duration });
          }
        }
        return r10;
      } catch (t11) {
        return [];
      }
    };
    function s0() {
      s0 = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function s1(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function s2(t10, e10) {
      return (s2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    (e2 = a6 || (a6 = {}))[e2.NOT_DETERMINED = 0] = "NOT_DETERMINED", e2[e2.RESTRICTED = 1] = "RESTRICTED", e2[e2.DENIED = 2] = "DENIED", e2[e2.AUTHORIZED = 3] = "AUTHORIZED";
    var s3 = (function(t10) {
      function e10(e11) {
        (r11 = t10.call(this, { name: "Monitor", reporters: e11.reporters, context: e11.context }) || this).hasReportMap = {}, r11.cachedData = [], r11.contextInitEndStatus = false, r11.legacy = [];
        var r11, n11 = e11.pixelDetails, o11 = e11.reportService, i10 = e11.httpService, a10 = e11.env, c10 = e11.ttqOptions;
        return r11.env = a10, r11.lib = n11.lib, r11.pixelCode = n11.pixelCode, r11.reportService = o11, r11.httpService = i10, r11.contextInitEndStatus = false, r11.platform = tB() ? a3.ANDROID : tK() ? a3.IOS : a3.OTHER, r11.partner = c10.partner || "", c10.legacy && (r11.legacy = c10.legacy), r11.ttqOptions = c10, r11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, s2(e10, t10);
      var r10, n10, o10 = e10.prototype;
      return o10.reportSwitch = function() {
        return !this.reporters.some(function(t11) {
          var e11;
          return (null == (e11 = t11.options) ? void 0 : e11.monitor) === false;
        });
      }, o10.recordReportLog = function(t11) {
        var e11 = t11.pixel_code;
        this.hasReportMap[e11] || (this.hasReportMap[e11] = []), this.hasReportMap[e11].push(t11);
      }, r10 = s0().mark(function t11(e11, r11) {
        return s0().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              return t12.next = 2, this.httpService.send(e11, r11);
            case 2:
              !t12.sent && this.httpService.sendByImage && this.httpService.sendByImage(e11, { log_message: nd(r11) });
            case 4:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), n10 = function() {
        var t11 = this, e11 = arguments;
        return new Promise(function(n11, o11) {
          var i10 = r10.apply(t11, e11);
          function a10(t12) {
            s1(i10, n11, o11, a10, c10, "next", t12);
          }
          function c10(t12) {
            s1(i10, n11, o11, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, o10.send = function(t11, e11) {
        return n10.apply(this, arguments);
      }, o10.sendByReportService = function(t11) {
        var e11, r11 = (e11 = t11.metric_name, sQ.indexOf(e11) > -1);
        this.reportService.report(e9, t11, r11 ? uN.defaultReport : uN.htmlHttpReport, r11 ? uL.P0 : uL.P1);
      }, o10.report = function(t11, e11) {
        return (void 0 === e11 && (e11 = false), this.recordReportLog(t11), e11) ? void this.send(e9, t11) : this.contextInitEndStatus ? void this.sendByReportService(t11) : void this.cachedData.push(t11);
      }, o10.contextInitEnd = function() {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var t11 = { taskName: window.ttq._pf_tn, functionName: "monitor_plogin_context_init_end", start: performance.now() };
        } catch (t12) {
        }
        for (this.contextInitEndStatus = true; this.cachedData.length; ) {
          var e11 = this.cachedData.shift();
          e11 && null != e11.metric_name && this.sendByReportService(e11);
        }
        try {
          window.ttq && window.ttq._ppf && (t11.end = performance.now(), window.ttq._ppf.push(t11));
        } catch (t12) {
        }
      }, o10.info = function(t11, e11, r11, n11) {
        if (void 0 === e11 && (e11 = {}), void 0 === r11 && (r11 = false), void 0 === n11 && (n11 = false), this.reportSwitch() && P("Monitor") || n11) try {
          var o11 = this.assemblyBaseData(t11, e11);
          if (this.isRepeatLog(o11)) return;
          this.report(o11, r11);
        } catch (t12) {
        }
      }, o10.error = function(t11, e11, r11, n11) {
        if (void 0 === r11 && (r11 = {}), void 0 === n11 && (n11 = false), this.reportSwitch() && P("Monitor")) try {
          var o11 = this.assemblyBaseData(t11, r11);
          if (Object.assign(o11.ext_json || {}, { message: e11.message, stack: e11.stack }), this.isRepeatLog(o11)) return;
          this.report(o11, n11);
        } catch (t12) {
        }
      }, o10.isRepeatLog = function(t11) {
        var e11 = t11.pixel_code, r11 = t11.metric_name;
        if (!e11 || !r11) return false;
        var n11 = sz.some(function(t12) {
          return r11.indexOf(t12) > -1;
        }), o11 = this.hasReportMap[e11], i10 = o11 && o11.some(function(t12) {
          return t12.metric_name === r11;
        });
        return n11 && i10;
      }, o10.getReportInfo = function(t11) {
        var e11 = this.reporters.find(function(e12) {
          return e12.getReporterId() === t11;
        });
        if (e11) return e11.reporterInfo;
        var r11 = O()._i[t11];
        if (r11) return r11.info;
      }, o10.assemblyBaseData = function(t11, e11) {
        var r11 = e11 || {}, n11 = r11.pixelCode, o11 = r11.extJSON, i10 = r11.custom_name, a10 = r11.custom_enum, c10 = r11.app_name, u10 = r11.latency, s10 = O(), l10 = this.env, f10 = this.platform, h2 = this.context, p2 = this.reporters, d2 = h2.getAllData(), v2 = d2.libraryInfo, _2 = d2.pageInfo, m2 = d2.adInfo, g2 = d2.pageSign, y2 = d2.enableAdTracking, E2 = h2.getVariationId(), b2 = h2.getVids(), w2 = this.legacy || [], I2 = m2 && m2.log_extra && (function(t12) {
          try {
            return JSON.parse(t12);
          } catch (t13) {
            return {};
          }
        })(m2.log_extra) || {}, T2 = p2.map(function(t12) {
          return t12.getReporterId();
        }), R2 = n11 || U().pixelCode || this.pixelCode || this.reporters[0] && this.reporters[0].getReporterId() || Object.keys(s10._i)[0] || "", N2 = this.getReportInfo(R2), A2 = w2.length ? w2.includes(R2) ? "legacy-ttq" : "ttq" : this.lib, x2 = L(R2) || this.partner || "non", P2 = y2 ? a6.AUTHORIZED : a6.DENIED, C2 = { metric_name: t11, pixel_code: R2, platform: f10, app_name: (void 0 === c10 ? "" : c10) || (void 0 === l10 ? "" : l10), net_type: (function() {
          try {
            var t12 = navigator && (navigator.connection || navigator.mozConnection || navigator.webkitConnection);
            return t12 ? t12.effectiveType : "";
          } catch (t13) {
          }
          return "";
        })(), placement: I2.placement || "non", lib: { lib_version: v2 && v2.version || "", ttq_name: A2 }, in_iframe: Number(t$()), time_to_last_start: -1, time_to_navigation_start: -1, latency: void 0 === u10 ? 0 : u10, page_url: _2 && _2.url || eY().url, att_status: P2, pageview_id: this.context.getPageViewId() || "", session_id: g2 && g2.sessionId || "", variation_id: E2, vids: b2, load_id: N2 && N2.loadId || "", ad_id: String(m2.ad_id), creative_id: String(m2.creative_id || I2.creative_id), user_agent: S(), pixel_monitor_version: "v2", custom_name: i10, custom_enum: a10, partner: x2, ext_json: { performance: [], pixel_list: T2.toString(), ad_info_from: m2.ad_info_from, pixel_api_conflict_flag: G() } };
        return o11 && Object.assign(C2.ext_json, o11), C2;
      }, o10.initStart = function(t11) {
        this.info(ue.INIT_START, t11);
      }, o10.initEnd = function(t11) {
        this.info(ue.INIT_END, t11);
      }, o10.jsbInitStart = function() {
        this.info(ue.JSB_INIT_START);
      }, o10.jsbInitEnd = function() {
        this.info(ue.JSB_INIT_END);
      }, o10.beforeAdInfoInitStart = function(t11) {
        this.info(ue.BEFORE_AD_INFO_INIT_START, t11);
      }, o10.adInfoInitStart = function(t11) {
        this.info(ue.AD_INFO_INIT_START, t11);
      }, o10.adInfoInitEnd = function(t11) {
        this.info(ue.AD_INFO_INIT_END, t11);
      }, o10.pluginInitStart = function(t11) {
        this.info(t11 + ue.PLUGIN_INIT_START);
      }, o10.pluginInitEnd = function(t11) {
        this.info(t11 + ue.PLUGIN_INIT_END);
      }, e10;
    })(n$);
    function s6(t10, e10) {
      return (s6 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var s5 = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, s8 = (function(t10) {
      function e10(e11, r11, n10, o10, i10, a10) {
        var c10;
        return (c10 = t10.call(this, { pixelDetails: U(), context: e11, reporters: r11, reportService: n10, httpService: o10, env: i10, ttqOptions: a10 }) || this).statusTimeline = {}, c10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, s6(e10, t10);
      var r10 = e10.prototype;
      return r10.getDurationTime = function(t11) {
        try {
          var e11, r11 = (e11 = t11.match(/_(start|end)$/)) && e11[1];
          if (!r11) return 0;
          var n10 = t11.split("_").slice(0, -1).join("_"), o10 = this.statusTimeline[n10];
          switch (!o10 && (this.statusTimeline[n10] = {}, o10 = this.statusTimeline[n10]), r11) {
            case "start":
              o10.start = o10.start || Q();
              break;
            case "end":
              if (!o10.start) return -1;
              return o10.end = o10.end || Q(), o10.end - o10.start;
          }
        } catch (t12) {
        }
        return 0;
      }, r10.assemblyBaseData = function(e11, r11) {
        var n10 = t10.prototype.assemblyBaseData.call(this, e11, r11), o10 = n10.pixel_code, i10 = n10.latency, a10 = this.getReportInfo(o10), c10 = a10 && a10.loadStart;
        return Object.assign(n10, { time_to_last_start: c10 ? sZ(c10) : -1, time_to_navigation_start: sZ(), latency: i10 = i10 || this.getDurationTime(e11) }), [ue.BEFORE_INIT, ue.IDENTIFY_INIT_END].includes(e11) && (n10.ext_json = n10.ext_json || {}, n10.ext_json.performance = s$(o10, e11 === ue.IDENTIFY_INIT_END ? "identify" : "")), n10;
      }, e10;
    })(s3);
    function s4(t10) {
      return void 0 === t10 && (t10 = true), new Promise(function(e10) {
        try {
          var r10 = "undefined" != typeof window ? window : void 0;
          if (r10 && "function" == typeof r10.requestIdleCallback) return void (t10 ? r10.requestIdleCallback(function() {
            return e10(true);
          }, { timeout: 1e3 }) : r10.requestIdleCallback(function(t11) {
            try {
              var r11 = "function" == typeof t11.timeRemaining ? t11.timeRemaining() : 0;
              e10(r11 > 3);
            } catch (t12) {
              e10(true);
            }
          }));
          if ("function" == typeof requestAnimationFrame) {
            var n10 = performance.now();
            requestAnimationFrame(function() {
              var r11 = performance.now() - n10;
              e10(r11 < 10 || t10);
            });
          } else setTimeout(function() {
            return e10(true);
          }, 0);
        } catch (t11) {
          j(ue.CUSTOM_ERROR, t11, { custom_name: "delayidle_error", custom_enum: "catch_error" }), e10(true);
        }
      });
    }
    s8 = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), s5(0, eI(g.CONTEXT)), s5(1, eI(g.TTQ_REPORTERS)), s5(2, eI(g.REPORT_SERVICE)), s5(3, eI(g.HTTP_SERVICE)), s5(4, eI(g.ENV)), s5(5, eI(g.TTQ_GLOBAL_OPTIONS))], s8);
    var s9 = ["script", "style", "noscript", "pre", "code", "svg", "canvas", "math", "kbd", "samp"];
    function s7(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    function lt() {
      lt = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function le(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function lr() {
      var t10;
      return t10 = lt().mark(function t11(e10) {
        var r10, n10, o10, i10, a10, c10, u10, s10, l10, f10, h2, p2, d2, v2, _2, m2, g2, y2, E2, b2, w2, O2, I2, T2, S2, R2, N2, L2, A2, x2, P2, C2, k2, D2, F2, U2, G2, H2, V2, q2, B2, K2, W2, Y2;
        return lt().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              var J2, X2;
              if (U2 = function() {
                var t13, e11 = performance.now(), r11 = 0;
                try {
                  for (; r11 < v2; r11++) {
                    var n11 = C2.next(), o11 = n11.value;
                    if (n11.done) return F2 += performance.now() - e11, { done: true, stopped: false, timeExceeded: false, processed: r11 };
                    T2++;
                    var i11 = null != (t13 = null == o11 ? void 0 : o11.nodeValue) ? t13 : "";
                    if (i11) {
                      if (i11.length > b2) {
                        N2++;
                        continue;
                      }
                      if (k2(o11)) return A2 = true, F2 += performance.now() - e11, { done: false, stopped: true, timeExceeded: false, processed: r11 + 1 };
                      if (performance.now() - e11 >= m2) return F2 += performance.now() - e11, { done: false, stopped: false, timeExceeded: true, processed: r11 + 1 };
                    }
                  }
                  return F2 += performance.now() - e11, { done: false, stopped: false, timeExceeded: false, processed: v2 };
                } catch (t14) {
                  return F2 += performance.now() - e11, j(ue.CUSTOM_ERROR, t14, { custom_name: "text_tree_walker_plugin", custom_enum: "run_one_batch_error" }), { done: true, stopped: false, timeExceeded: false, processed: r11 };
                }
              }, void 0 === e10 && (e10 = {}), n10 = performance.now(), a10 = void 0 === (i10 = (o10 = e10).root) ? document : i10, c10 = o10.patterns, s10 = void 0 === (u10 = o10.maxTotalHits) ? 60 : u10, f10 = void 0 === (l10 = o10.maxHitsPerPattern) ? 50 : l10, p2 = void 0 === (h2 = o10.ignoreTags) ? s9 : h2, v2 = void 0 === (d2 = o10.chunkSize) ? 500 : d2, m2 = void 0 === (_2 = o10.maxChunkMs) ? 8 : _2, y2 = void 0 === (g2 = o10.minTextLength) ? 5 : g2, b2 = void 0 === (E2 = o10.maxTextLength) ? 100 : E2, w2 = Array.from(new Set([].concat(p2, s9))), 0 !== (O2 = (Array.isArray(J2 = null == c10 ? void 0 : c10.filter(function(t13) {
                return !!t13;
              })) && J2.length ? J2 : []).map(function(t13) {
                return { name: t13.name, regex: t13.regex, preCheck: "function" == typeof t13.preCheck ? t13.preCheck : function() {
                  return true;
                }, normalize: "function" == typeof t13.normalize ? t13.normalize : function(t14) {
                  return t14;
                }, hits: [], set: /* @__PURE__ */ new Set(), stoppedEarly: false, resultDomDetail: [] };
              })).length) {
                t12.next = 9;
                break;
              }
              return X2 = n10, I2 = { textNodesVisited: 0, skippedByTag: 0, skippedByPrecheck: 0, skippedByLength: 0, totalFound: 0, stoppedEarly: false, collect_ms: 0, processing_ms: 0, total_ms: +(performance.now() - X2).toFixed(2), chunks: 0 }, t12.abrupt("return", { patterns: [], totals: I2 });
            case 9:
              T2 = 0, S2 = 0, R2 = 0, N2 = 0, L2 = 0, A2 = false, x2 = 0, P2 = { skippedByLength: { v: 0 }, skippedByPrecheck: { v: 0 }, totalFound: { v: 0 } }, C2 = (function(t13, e11, r11) {
                var n11, o11 = new Set(e11.map(function(t14) {
                  return t14.toLowerCase();
                })), i11 = document.createTreeWalker(t13, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function(t14) {
                  if (t14.nodeType === Node.ELEMENT_NODE) {
                    var e12;
                    return (e12 = t14.tagName.toLowerCase(), o11.has(e12) || 0) ? (null == r11 || r11(), NodeFilter.FILTER_REJECT) : NodeFilter.FILTER_ACCEPT;
                  }
                  return t14.nodeType === Node.TEXT_NODE ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
                } });
                return (n11 = { next: function() {
                  for (var t14; t14 = i11.nextNode(); ) if (t14.nodeType === Node.TEXT_NODE) {
                    var e12 = t14;
                    if (!e12.nodeValue || !e12.nodeValue.trim()) continue;
                    return { value: e12, done: false };
                  }
                  return { value: void 0, done: true };
                } })[Symbol.iterator] = function() {
                  return this;
                }, n11;
              })(null != (r10 = a10.documentElement) ? r10 : a10, w2, function() {
                S2++;
              }), k2 = (function(t13) {
                var e11 = t13.compiled, r11 = t13.minTextLength, n11 = t13.maxHitsPerPattern, o11 = t13.maxTotalHits, i11 = t13.counters;
                return function(t14) {
                  try {
                    if (i11.totalFound.v >= o11) return true;
                    var a11 = null != (c11 = t14.nodeValue) ? c11 : "";
                    if (!a11) return false;
                    if (a11.length < r11) return i11.skippedByLength.v++, false;
                    for (var c11, u11, s11, l11, f11, h3, p3, d3, v3 = -1 !== a11.indexOf("@"), _3 = /\d/.test(a11), m3 = e11.some(function(t15) {
                      return t15.name.includes("phone");
                    }) && _3 ? (function(t15) {
                      for (var e12 = 0, r12 = 0; r12 < t15.length; r12++) {
                        var n12 = t15.charCodeAt(r12);
                        n12 >= 48 && n12 <= 57 && e12++;
                      }
                      return e12;
                    })(a11) : 0, g3 = (function(t15, e12) {
                      var r12 = "undefined" != typeof Symbol && t15[Symbol.iterator] || t15["@@iterator"];
                      if (r12) return (r12 = r12.call(t15)).next.bind(r12);
                      if (Array.isArray(t15) || (r12 = (function(t16, e13) {
                        if (t16) {
                          if ("string" == typeof t16) return s7(t16, void 0);
                          var r13 = Object.prototype.toString.call(t16).slice(8, -1);
                          if ("Object" === r13 && t16.constructor && (r13 = t16.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t16);
                          if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return s7(t16, e13);
                        }
                      })(t15))) {
                        r12 && (t15 = r12);
                        var n12 = 0;
                        return function() {
                          return n12 >= t15.length ? { done: true } : { done: false, value: t15[n12++] };
                        };
                      }
                      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                    })(e11); !(d3 = g3()).done; ) {
                      var y3 = d3.value;
                      if (!y3.stoppedEarly) {
                        if ("email" === y3.name) {
                          if (!v3) {
                            i11.skippedByPrecheck.v++;
                            continue;
                          }
                        } else if (y3.name.includes("phone") && !(_3 && m3 >= 7)) {
                          i11.skippedByPrecheck.v++;
                          continue;
                        }
                        if (!y3.preCheck(a11)) {
                          i11.skippedByPrecheck.v++;
                          continue;
                        }
                        var E3 = void 0;
                        try {
                          E3 = RegExp(y3.regex, "ig").exec(a11);
                        } catch (t15) {
                          return true;
                        }
                        if (E3) {
                          var b3 = { text: a11, index: E3.index, node: t14 }, w3 = y3.normalize(E3[0], b3);
                          if (w3 && (i11.totalFound.v++, y3.hits.push(w3), y3.set.add(w3), t14.parentElement && y3.resultDomDetail.push({ id: null != (s11 = null == (u11 = t14.parentElement) ? void 0 : u11.id) ? s11 : "", className: null != (f11 = null == (l11 = t14.parentElement) ? void 0 : l11.className) ? f11 : "", tagName: null != (p3 = null == (h3 = t14.parentElement) ? void 0 : h3.tagName) ? p3 : "" }), y3.hits.length >= n11 && (y3.stoppedEarly = true), i11.totalFound.v >= o11)) return true;
                        }
                      }
                    }
                    return false;
                  } catch (t15) {
                    return j(ue.CUSTOM_ERROR, t15, { custom_name: "text_tree_walker_plugin", custom_enum: "process_text_node_error" }), false;
                  }
                };
              })({ compiled: O2, minTextLength: y2, maxHitsPerPattern: f10, maxTotalHits: s10, counters: P2 }), D2 = performance.now(), F2 = 0;
            case 22:
              if (x2++, H2 = (G2 = U2()).done, V2 = G2.stopped, q2 = G2.timeExceeded, B2 = G2.processed, !(H2 || V2)) {
                t12.next = 27;
                break;
              }
              return t12.abrupt("break", 48);
            case 27:
              if (!(B2 < v2)) {
                t12.next = 38;
                break;
              }
              if (!q2) {
                t12.next = 37;
                break;
              }
              return t12.prev = 29, t12.next = 32, s4(false);
            case 32:
              t12.next = 37;
              break;
            case 34:
              return t12.prev = 34, t12.t0 = t12.catch(29), t12.abrupt("break", 48);
            case 37:
              return t12.abrupt("break", 48);
            case 38:
              return t12.prev = 38, t12.next = 41, s4(false);
            case 41:
              t12.next = 46;
              break;
            case 43:
              return t12.prev = 43, t12.t1 = t12.catch(38), t12.abrupt("break", 48);
            case 46:
              t12.next = 22;
              break;
            case 48:
              return K2 = performance.now(), R2 = P2.skippedByPrecheck.v, N2 += P2.skippedByLength.v, L2 = P2.totalFound.v, !(function(t13, e11) {
                M(ue.CUSTOM_INFO, { custom_name: "text_tree_walker_plugin", custom_enum: "perf_log", extJSON: { message: JSON.stringify(e11) } });
                var r11 = t13.map(function(t14) {
                  return { pattern: t14.name, hits: t14.hits, unique: t14.unique, resultDomDetails: t14.resultDomDetail };
                });
                M(ue.CUSTOM_INFO, { custom_name: "text_tree_walker_plugin", custom_enum: "results_log", extJSON: { message: JSON.stringify(r11) } });
              })(W2 = O2.map(function(t13) {
                return { name: t13.name, hits: t13.hits.length, unique: t13.set.size, values: Array.from(t13.set), resultDomDetail: t13.resultDomDetail };
              }), Y2 = { textNodesVisited: T2, skippedByTag: S2, skippedByPrecheck: R2, skippedByLength: N2, totalFound: L2, stoppedEarly: A2, collect_ms: +(K2 - D2).toFixed(2), processing_ms: +F2.toFixed(2), total_ms: +(performance.now() - n10).toFixed(2), chunks: x2 }), t12.abrupt("return", { patterns: W2, totals: Y2 });
            case 56:
            case "end":
              return t12.stop();
          }
        }, t11, null, [[29, 34], [38, 43]]);
      }), (lr = function() {
        var e10 = this, r10 = arguments;
        return new Promise(function(n10, o10) {
          var i10 = t10.apply(e10, r10);
          function a10(t11) {
            le(i10, n10, o10, a10, c10, "next", t11);
          }
          function c10(t11) {
            le(i10, n10, o10, a10, c10, "throw", t11);
          }
          a10(void 0);
        });
      }).apply(this, arguments);
    }
    var ln = /\D/g, lo = /\+/g, li = { name: "phone_intl", regex: "(?<![A-Za-z0-9])(?:\\+\\d{1,3})?(?:\\(\\d{1,4}\\)|\\d{1,4})?(?:[ -])?\\d{5,12}(?![A-Za-z0-9])", preCheck: function(t10) {
      return /\d/.test(t10) && !/@/.test(t10);
    }, normalize: function(t10) {
      var e10 = t10.trim();
      if (!/^[\d()\s\-+]+$/.test(e10)) return null;
      var r10 = (e10.match(lo) || []).length;
      if (r10 > 1 || 1 === r10 && "+" !== e10[0]) return null;
      var n10 = e10.replace(ln, "").length;
      if (n10 < 7 || n10 > 15) return null;
      var o10 = (e10.match(/\(/g) || []).length;
      if (o10 !== (e10.match(/\)/g) || []).length || o10 > 0 && !/\(\d{1,4}\)/.test(e10)) return null;
      var i10 = e10;
      if (i10.startsWith("+")) {
        var a10 = i10.match(/^\+\d{1,3}/);
        if (!a10) return null;
        i10 = i10.slice(a10[0].length);
      }
      var c10 = i10.match(/^(?:\(\d{1,4}\)|\d{1,4})(?:[ -])?/);
      return (c10 && (i10 = i10.slice(c10[0].length)), /^\d{5,12}$/.test(i10)) ? e10 : null;
    } }, la = { name: "email", regex: "[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}", visibilityMode: "all", preCheck: function(t10) {
      return t10.includes("@");
    } };
    function lc() {
      lc = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function lu(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    function ls(t10, e10) {
      return (ls = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var ll = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, lf = (function(t10) {
      function e10(e11, r11, n11) {
        var o11;
        return (o11 = t10.call(this, { name: "TextTreeWalkerPlugin", reporters: r11, context: e11 }) || this).context = e11, o11.reporters = r11, o11.lcpTriggered = false, o11.hasDoneFirstScan = false, o11.isScanning = false, o11.eventEmitter = n11, o11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, ls(e10, t10);
      var r10, n10, o10 = e10.prototype;
      return o10.pageLcp = function() {
        var t11 = this;
        this.lcpTriggered || (this.lcpTriggered = true, setTimeout(function() {
          try {
            t11.getPIIFromTextNode(), t11.hasDoneFirstScan = true;
          } catch (t12) {
            j(ue.CUSTOM_ERROR, t12, { custom_name: "text_tree_walker_plugin", custom_enum: "get_pii_from_textnode" });
          }
        }, 2e3));
      }, r10 = lc().mark(function t11() {
        var e11, r11, n11, o11, i10, a10, c10, u10, s10, l10, f10, h2;
        return lc().wrap(function(t12) {
          for (; ; ) switch (t12.prev = t12.next) {
            case 0:
              if (!this.isScanning) {
                t12.next = 2;
                break;
              }
              return t12.abrupt("return");
            case 2:
              if (this.activeReporter || (this.activeReporter = this.reporters.find(function(t13) {
                var e12, r12, n12, o12;
                return (null == (r12 = null == (e12 = t13.plugins) ? void 0 : e12.AutoAdvancedMatching) ? void 0 : r12.auto_email) || (null == (o12 = null == (n12 = t13.plugins) ? void 0 : n12.AutoAdvancedMatching) ? void 0 : o12.auto_phone_number);
              })), !(!tk || !(function() {
                try {
                  return !!(O()._plugins || {}).EnableTextWalker;
                } catch (t13) {
                  return false;
                }
              })() || !this.activeReporter)) {
                t12.next = 5;
                break;
              }
              return t12.abrupt("return");
            case 5:
              if (u10 = (c10 = null != (r11 = null == (e11 = this.activeReporter.plugins) ? void 0 : e11.AutoAdvancedMatching) ? r11 : {}).auto_email, s10 = c10.auto_phone_number, 0 !== [u10 && la, s10 && li].filter(Boolean).length) {
                t12.next = 9;
                break;
              }
              return t12.abrupt("return");
            case 9:
              return this.isScanning = true, t12.next = 12, (function(t13) {
                return lr.apply(this, arguments);
              })({ root: document.body, ignoreTags: ["a"], patterns: [u10 && la, false], minTextLength: 5, maxTextLength: 1e3 });
            case 12:
              if (f10 = null != (o11 = null == (n11 = (l10 = t12.sent.patterns).find(function(t13) {
                return "email" === t13.name;
              })) ? void 0 : n11.values) ? o11 : [], h2 = null != (a10 = null == (i10 = l10.find(function(t13) {
                return "phone_intl" === t13.name;
              })) ? void 0 : i10.values) ? a10 : [], this.isScanning = false, 0 !== f10.length || 0 !== h2.length) {
                t12.next = 19;
                break;
              }
              return t12.abrupt("return");
            case 19:
              this.sendToAutoAdvancedMatchingPlugin(f10[0], h2[0]);
            case 20:
            case "end":
              return t12.stop();
          }
        }, t11, this);
      }), n10 = function() {
        var t11 = this, e11 = arguments;
        return new Promise(function(n11, o11) {
          var i10 = r10.apply(t11, e11);
          function a10(t12) {
            lu(i10, n11, o11, a10, c10, "next", t12);
          }
          function c10(t12) {
            lu(i10, n11, o11, a10, c10, "throw", t12);
          }
          a10(void 0);
        });
      }, o10.getPIIFromTextNode = function() {
        return n10.apply(this, arguments);
      }, o10.sendToAutoAdvancedMatchingPlugin = function(t11, e11) {
        var r11 = { source: _.TEXT, timestamp: Q(), email: t11, phone: e11, detectedAt: "page_load" };
        this.eventEmitter.emit("PII_DETECTED", r11);
      }, o10.pixelSend = function(t11, e11) {
        if (this.hasDoneFirstScan && "Pageview" === e11) {
          var r11, n11 = null == (r11 = this.activeReporter) ? void 0 : r11.getReporterId();
          n11 && n11 === t11 && this.getPIIFromTextNode();
        }
      }, e10;
    })(n$);
    lf = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), ll(0, eI(g.CONTEXT)), ll(1, eI(g.TTQ_REPORTERS)), ll(2, eI(g.EVENT_EMITTER))], lf);
    var lh = { FORM_EMAIL: "A1", FORM_PHONE: "A2", DL_EMAIL_PLAIN: "B1", DL_EMAIL_HASHED: "B2", DL_PHONE_PLAIN: "B3", DL_PHONE_HASHED: "B4" };
    function lp(t10) {
      var e10 = t10.plugins, r10 = t10.options;
      return (null == r10 ? void 0 : r10.autoConfig) !== false && !!(null != e10 && e10.AutoConfig);
    }
    function ld(t10) {
      var e10;
      return (null == (e10 = O()) ? void 0 : e10._pal) === 1 && t10.some(lp);
    }
    var lv = /* @__PURE__ */ new Set();
    function l_(t10) {
      try {
        if (lv.has(t10)) return;
        lv.add(t10), M(ue.CUSTOM_INFO, { custom_name: "pal", custom_enum: t10 }, false, true);
      } catch (t11) {
      }
    }
    var lm = ["phone", "telephone", "cellphone"], lg = ["email"], ly = ["ecommerce.purchase.actionField.id", "order_id"], lE = "dataLayer", lb = { totalEnqueued: 0, totalProcessedBatches: 0, totalProcessedItems: 0, totalTraverseErrors: 0, totalFound: 0, totalRevisits: 0, totalDropped: 0, lastBatchDurationMs: 0, lastItemDurationMs: 0, maxBatchDurationMs: 0, maxItemDurationMs: 0 }, lw = function(t10, e10, r10) {
      return void 0 === r10 && (r10 = function() {
        return true;
      }), { kind: t10, matchKey: function(t11) {
        return e10.some(function(e11) {
          return t11.toLowerCase().includes(e11.toLowerCase());
        });
      }, acceptValue: r10 };
    }, lO = function(t10) {
      return void 0 === t10 && (t10 = lg), lw("email", t10);
    }, lI = function(t10) {
      return void 0 === t10 && (t10 = lm), lw("phone", t10);
    }, lT = function(t10, e10) {
      void 0 === t10 && (t10 = "dataLayer");
      var r10 = e10.cdpRef, n10 = e10.hookCdpPush, o10 = e10.enqueueCurrentCdp, i10 = e10.err, a10 = function(t11) {
        try {
          n10(t11), o10();
        } catch (t12) {
          i10("intercept_cdp_hook_error", t12);
        }
      };
      try {
        var c10 = window[t10], u10 = Array.isArray(c10) ? c10 : void 0;
        if (u10) return r10 = u10, a10(r10), r10;
        return r10 = [], Object.defineProperty(window, t10, { configurable: true, enumerable: true, get: function() {
          return r10;
        }, set: function(t11) {
          Array.isArray(t11) ? (r10 = t11, a10(r10)) : i10("intercept_cdp_set_non_array_error");
        } }), r10;
      } catch (t11) {
        return i10("intercept_cdp_set_property_error", t11), r10;
      }
    }, lS = function(t10, e10) {
      j(ue.CUSTOM_ERROR, e10 || Error(t10), { custom_name: "cdp_visiter_plugin", custom_enum: t10 });
    }, lR = function(t10) {
      try {
        return JSON.stringify(t10);
      } catch (t11) {
        return "[unserializable]";
      }
    }, lN = function(t10) {
      return !!t10 && ("object" == typeof t10 || "function" == typeof t10);
    }, lL = function(t10, e10) {
      void 0 === e10 && (e10 = 120);
      try {
        if (null == t10) return String(t10);
        if ("string" == typeof t10) {
          var r10 = t10.trim();
          return r10.length > e10 ? r10.slice(0, e10) + "\u2026" : r10;
        }
        if ("number" == typeof t10 || "boolean" == typeof t10) return String(t10);
        var n10 = lR(t10);
        return n10.length > e10 ? n10.slice(0, e10) + "\u2026" : n10;
      } catch (t11) {
        return "[unserializable]";
      }
    };
    function lA(t10) {
      return null != t10 && "object" == typeof t10 && Object.prototype.hasOwnProperty.call(t10, "0") && Object.prototype.hasOwnProperty.call(t10, "1") && !Object.prototype.hasOwnProperty.call(t10, "event");
    }
    function lx(t10) {
      try {
        var e10 = null == t10 ? void 0 : t10["0"], r10 = null == t10 ? void 0 : t10["1"], n10 = null == t10 ? void 0 : t10["2"];
        if ("event" === e10 && "string" == typeof r10) return Object.assign(Object.assign({ event: r10 }, n10 && "object" == typeof n10 ? n10 : {}), { _source: "_normalized_args" });
        if ("string" == typeof r10) return Object.assign(Object.assign({ event: r10 }, n10 && "object" == typeof n10 ? n10 : {}), { _source: "_normalized_args_loose" });
      } catch (t11) {
      }
      return t10;
    }
    function lP(t10) {
      try {
        if (Array.isArray(t10)) return t10.map(function(t11) {
          return lA(t11) ? lx(t11) : t11;
        });
        if (lA(t10)) return lx(t10);
        return t10;
      } catch (e10) {
        return t10;
      }
    }
    function lC(t10) {
      try {
        if (t10 && "object" == typeof t10 && "string" == typeof t10.event) return t10.event;
      } catch (t11) {
      }
    }
    function lk(t10, e10) {
      var r10 = "undefined" != typeof Symbol && t10[Symbol.iterator] || t10["@@iterator"];
      if (r10) return (r10 = r10.call(t10)).next.bind(r10);
      if (Array.isArray(t10) || (r10 = (function(t11, e11) {
        if (t11) {
          if ("string" == typeof t11) return lD(t11, void 0);
          var r11 = Object.prototype.toString.call(t11).slice(8, -1);
          if ("Object" === r11 && t11.constructor && (r11 = t11.constructor.name), "Map" === r11 || "Set" === r11) return Array.from(t11);
          if ("Arguments" === r11 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r11)) return lD(t11, e11);
        }
      })(t10)) || e10 && t10 && "number" == typeof t10.length) {
        r10 && (t10 = r10);
        var n10 = 0;
        return function() {
          return n10 >= t10.length ? { done: true } : { done: false, value: t10[n10++] };
        };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function lD(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var lM = function(t10) {
      var e10 = /* @__PURE__ */ new WeakMap(), r10 = [], n10 = function(t11, e11, r11, n11) {
        try {
          for (var o10, i10 = lk(t11); !(o10 = i10()).done; ) for (var a10, c10 = o10.value, u10 = lP(c10), s10 = Array.isArray(u10) ? u10 : [u10], l10 = lk(s10); !(a10 = l10()).done; ) {
            var f10 = a10.value, h2 = lC(f10);
            e11(f10, { path: n11, source: r11, eventName: h2 });
          }
        } catch (t12) {
          lS("hooked_push_catch", t12);
        }
      };
      return { hookDataLayerPush: function(o10) {
        if (!(!Array.isArray(o10) || e10.has(o10))) {
          var i10 = o10.push;
          if ("function" == typeof i10) {
            var a10 = function() {
              for (var e11 = arguments.length, r11 = Array(e11), o11 = 0; o11 < e11; o11++) r11[o11] = arguments[o11];
              var a11 = i10.apply(this, r11);
              return n10(r11, t10, "push", "dataLayer.push"), a11;
            };
            try {
              var c10, u10 = Object.getOwnPropertyDescriptor(o10, "push"), s10 = u10 && ("get" in u10 || "set" in u10);
              if (!u10 || !s10 && u10.configurable && u10.writable) Object.defineProperty(o10, "push", { configurable: true, writable: true, enumerable: !!u10 && u10.enumerable, value: a10 }), e10.set(o10, true), c10 = function() {
                try {
                  Object.defineProperty(o10, "push", { configurable: true, writable: true, enumerable: !!u10 && u10.enumerable, value: i10 });
                  try {
                    e10.delete(o10);
                  } catch (t11) {
                  }
                } catch (t11) {
                  lS("unhook_error", t11);
                }
              }, r10.push(c10);
              else if (s10 && true === u10.configurable) {
                M(ue.CUSTOM_INFO, { custom_name: "cdp_visiter_plugin", custom_enum: "push_accessor_property" });
                var l10 = u10.get, f10 = u10.set;
                Object.defineProperty(o10, "push", { configurable: true, enumerable: u10.enumerable, get: function() {
                  var e11;
                  if ("function" == typeof l10) try {
                    e11 = l10.call(this);
                  } catch (t11) {
                    lS("original_getter_error", t11);
                  }
                  return "function" == typeof e11 ? function() {
                    for (var r11 = arguments.length, o11 = Array(r11), i11 = 0; i11 < r11; i11++) o11[i11] = arguments[i11];
                    var a11 = e11.apply(this, o11);
                    return n10(o11, t10, "push", "dataLayer.push"), a11;
                  } : a10;
                }, set: function(t11) {
                  if ("function" == typeof f10) try {
                    f10.call(this, t11);
                  } catch (t12) {
                    lS("original_setter_error", t12);
                  }
                  i10 = t11, "function" != typeof f10 && Object.defineProperty(this, "push", { configurable: true, writable: true, enumerable: u10.enumerable, value: t11 });
                } }), e10.set(o10, true), c10 = function() {
                  try {
                    Object.defineProperty(o10, "push", { configurable: true, writable: true, enumerable: u10.enumerable, value: i10 });
                    try {
                      e10.delete(o10);
                    } catch (t11) {
                    }
                  } catch (t11) {
                    lS("unhook_error", t11);
                  }
                }, r10.push(c10);
              } else M(ue.CUSTOM_INFO, { custom_name: "cdp_visiter_plugin", custom_enum: "push_unwritable" });
            } catch (t11) {
              lS("hooked_defineProperty_error", t11);
            }
          }
        }
      }, enqueueCurrentDataLayer: function(e11) {
        try {
          var r11 = e11 || window.dataLayer;
          if (Array.isArray(r11)) for (var n11 = lP(r11), o10 = Array.isArray(n11) ? n11 : r11, i10 = 0; i10 < o10.length; i10++) {
            var a10 = o10[i10], c10 = lC(a10);
            t10(a10, { path: "dataLayer[" + i10 + "]", source: "initial", eventName: c10 });
          }
          else if (r11 && "object" == typeof r11) {
            var u10 = lP(r11), s10 = lC(u10);
            t10(u10, { path: "dataLayer", source: "initial", eventName: s10 });
          }
        } catch (t11) {
          lS("initial_enqueue_error", t11);
        }
      }, unhook: function() {
        for (; r10.length > 0; ) try {
          var t11 = r10.pop();
          t11 && t11();
        } catch (t12) {
          lS("unhook_function_error", t12);
        }
      }, isHooked: function(t11) {
        return !!t11 && "object" == typeof t11 && e10.has(t11);
      } };
    }, lj = function(t10) {
      var e10 = null, r10 = false, n10 = lM(t10), o10 = function(t11) {
        void 0 === t11 && (t11 = lE), e10 = lT(t11, { cdpRef: e10, hookCdpPush: n10.hookDataLayerPush, enqueueCurrentCdp: function() {
          n10.enqueueCurrentDataLayer(e10);
        }, err: lS });
      };
      return { init: function() {
        if (!r10) {
          r10 = true;
          try {
            o10(lE);
          } catch (t11) {
            lS("intercept_dataLayer", t11);
          }
        }
      }, rescan: function() {
        return n10.enqueueCurrentDataLayer(e10);
      }, destroy: function() {
        n10.unhook(), e10 = null, r10 = false;
      }, getDataLayerRef: function() {
        return e10;
      } };
    };
    function lF(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var lU = function(t10, e10) {
      var r10 = /* @__PURE__ */ new WeakMap(), n10 = /* @__PURE__ */ new Set(), o10 = { totalFound: 0, totalTraverseErrors: 0, totalRevisits: 0 }, i10 = function(t11, r11, i11, a11, c11, u10) {
        var s10 = { kind: t11, key: r11, value: i11, path: a11, source: c11, event: u10, ts: Q() }, l10 = lL(s10.value, 200), f10 = s10.kind + "|" + l10;
        n10.has(f10) || (n10.add(f10), o10.totalFound += 1, e10(s10));
      }, a10 = function(e11, r11, n11, o11, a11) {
        for (var c11, u10 = (function(t11, e12) {
          var r12 = "undefined" != typeof Symbol && t11[Symbol.iterator] || t11["@@iterator"];
          if (r12) return (r12 = r12.call(t11)).next.bind(r12);
          if (Array.isArray(t11) || (r12 = (function(t12, e13) {
            if (t12) {
              if ("string" == typeof t12) return lF(t12, void 0);
              var r13 = Object.prototype.toString.call(t12).slice(8, -1);
              if ("Object" === r13 && t12.constructor && (r13 = t12.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t12);
              if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return lF(t12, e13);
            }
          })(t11))) {
            r12 && (t11 = r12);
            var n12 = 0;
            return function() {
              return n12 >= t11.length ? { done: true } : { done: false, value: t11[n12++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(t10.extractors); !(c11 = u10()).done; ) {
          var s10 = c11.value;
          try {
            if (!s10.matchKey(e11) || s10.acceptValue && !s10.acceptValue(r11, n11)) continue;
            i10(s10.kind, e11, r11, n11, o11, a11);
          } catch (t11) {
            lS("runExtractorsCatch" + s10.kind + "Error", t11);
          }
        }
      }, c10 = function(e11) {
        var r11 = e11.toLowerCase();
        return t10.skipKeys.map(function(t11) {
          return t11.toLowerCase();
        }).some(function(t11) {
          return r11.includes(t11);
        });
      };
      return { traverse: function e11(n11, i11) {
        var u10 = i11.depth, s10 = i11.path, l10 = void 0 === s10 ? "" : s10, f10 = i11.source, h2 = i11.budgetLimit, p2 = i11.eventName;
        if (!(u10 > t10.maxDepth)) {
          var d2 = 0;
          if (!(0 >= h2) && (d2++, !(!lN(n11) || lN(n11) && n11 instanceof Element))) {
            var v2 = r10.get(n11) || 0;
            if (v2 >= 3) return void o10.totalRevisits++;
            if (r10.set(n11, v2 + 1), !Array.isArray(n11) && "object" == typeof n11 && t10.maxObjectKeyLength && t10.maxObjectKeyLength > 0 && Object.keys(n11).length > t10.maxObjectKeyLength) return;
            var _2 = "string" == typeof (null == n11 ? void 0 : n11.event) ? n11.event : void 0, m2 = p2 || _2;
            if (Array.isArray(n11)) {
              try {
                for (var g2 = 0; g2 < n11.length && !(d2 >= h2); g2++) {
                  if (lN(n11[g2])) {
                    var y2 = n11[g2], E2 = r10.get(y2) || 0;
                    if (E2 >= 3) {
                      o10.totalRevisits++;
                      continue;
                    }
                    r10.set(y2, E2 + 1);
                  }
                  e11(n11[g2], { depth: u10 + 1, path: l10 + "[" + g2 + "]", source: f10, budgetLimit: h2, eventName: m2 });
                }
              } catch (t11) {
                o10.totalTraverseErrors++, lS("traverse_array_error", t11);
              }
              return;
            }
            try {
              for (var b2 = 0, w2 = Object.entries(n11); b2 < w2.length; b2++) {
                var O2 = w2[b2], I2 = O2[0], T2 = O2[1];
                if (!c10(I2)) {
                  var S2 = l10 ? l10 + "." + I2 : I2;
                  if (a10(I2, T2, S2, f10, m2), d2 >= h2) break;
                  lN(T2) && e11(T2, { depth: u10 + 1, path: S2, source: f10, budgetLimit: h2, eventName: m2 });
                }
              }
            } catch (t11) {
              o10.totalTraverseErrors++, lS("traverse_object_entries_error", t11), M(ue.CUSTOM_INFO, { custom_name: "cdp_visiter_plugin", custom_enum: "traverse_object_entries_error_stats", extJSON: { message: JSON.stringify(Object.assign({ path: l10 || "" }, o10)) } });
            }
          }
        }
      }, getDedup: function() {
        return Array.from(n10);
      }, getStats: function() {
        return Object.assign(Object.assign({}, o10), { totalRevisits: o10.totalRevisits });
      }, resetVisited: function(t11) {
        void 0 === t11 && (t11 = false), t11 ? r10 = /* @__PURE__ */ new WeakMap() : o10.totalRevisits > 100 && (r10 = /* @__PURE__ */ new WeakMap(), o10.totalRevisits = 0);
      } };
    };
    function lG() {
      lG = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function lH(t10, e10, r10, n10, o10, i10, a10) {
      try {
        var c10 = t10[i10](a10), u10 = c10.value;
      } catch (t11) {
        r10(t11);
        return;
      }
      c10.done ? e10(u10) : Promise.resolve(u10).then(n10, o10);
    }
    var lV = function(t10, e10, r10) {
      var n10, o10, i10 = [], a10 = Object.assign({}, lb), c10 = false, u10 = false, s10 = 0, l10 = 0, f10 = function() {
        return "function" == typeof (null == performance ? void 0 : performance.now) ? performance.now() : Q();
      }, h2 = (n10 = lG().mark(function n11() {
        var o11, p2, d2, v2, _2, m2, g2, y2, E2, b2, w2;
        return lG().wrap(function(n12) {
          for (; ; ) switch (n12.prev = n12.next) {
            case 0:
              if (!c10) {
                n12.next = 2;
                break;
              }
              return n12.abrupt("return");
            case 2:
              return c10 = true, n12.prev = 3, n12.next = 6, s4(false);
            case 6:
              if (n12.sent) {
                n12.next = 13;
                break;
              }
              return o11 = Math.min(1e3, 20 * (1 << s10)), s10 = Math.min(s10 + 1, 10), c10 = false, i10.length && setTimeout(h2, Math.floor(o11)), n12.abrupt("return");
            case 13:
              if (s10 = 0, p2 = f10(), d2 = Math.min(t10.maxNodesPerTraverse, t10.maxNodePerBatch), v2 = 0, _2 = 0, !(++l10 >= 100)) {
                n12.next = 27;
                break;
              }
              return i10.length = 0, l10 = 0, a10.totalDropped = (a10.totalDropped || 0) + i10.length, M(ue.CUSTOM_INFO, { custom_name: "cdp_visiter_plugin", custom_enum: "max_batch_count" }), e10.resetVisited(true), c10 = false, n12.abrupt("return");
            case 27:
              m2 = l10 % 10 == 0, e10.resetVisited(m2);
            case 29:
              if (!i10.length) {
                n12.next = 43;
                break;
              }
              if (!(f10() - p2 >= t10.maxMsPerBatch)) {
                n12.next = 32;
                break;
              }
              return n12.abrupt("break", 43);
            case 32:
              if (!(_2 >= d2)) {
                n12.next = 34;
                break;
              }
              return n12.abrupt("break", 43);
            case 34:
              g2 = i10.shift(), v2++, y2 = f10();
              try {
                e10.traverse(g2.node, { depth: 0, path: g2.path || "dataLayer.push", source: g2.source || "push", budgetLimit: d2, eventName: g2.eventName });
              } catch (t11) {
                a10.totalTraverseErrors += 1, lS("traverse_catch", t11);
              }
              E2 = f10() - y2, a10.lastItemDurationMs = E2, E2 > a10.maxItemDurationMs && (a10.maxItemDurationMs = E2), n12.next = 29;
              break;
            case 43:
              b2 = f10() - p2, a10.lastBatchDurationMs = b2, b2 > a10.maxBatchDurationMs && (a10.maxBatchDurationMs = b2), a10.totalProcessedBatches += 1, a10.totalProcessedItems += v2, e10.getStats && (w2 = e10.getStats()) && w2.totalRevisits && (a10.totalRevisits = (a10.totalRevisits || 0) + w2.totalRevisits), r10(a10), n12.next = 56;
              break;
            case 52:
              n12.prev = 52, n12.t0 = n12.catch(3), lS("schedule_catch", n12.t0), u10 = true;
            case 56:
              return n12.prev = 56, c10 = false, i10.length && !u10 && h2(), u10 = false, n12.finish(56);
            case 61:
            case "end":
              return n12.stop();
          }
        }, n11, null, [[3, 52, 56, 61]]);
      }), o10 = function() {
        var t11 = this, e11 = arguments;
        return new Promise(function(r11, o11) {
          var i11 = n10.apply(t11, e11);
          function a11(t12) {
            lH(i11, r11, o11, a11, c11, "next", t12);
          }
          function c11(t12) {
            lH(i11, r11, o11, a11, c11, "throw", t12);
          }
          a11(void 0);
        });
      }, function() {
        return o10.apply(this, arguments);
      });
      return { enqueue: function(e11, r11) {
        "number" == typeof t10.maxQueueSize && t10.maxQueueSize > 0 && i10.length >= t10.maxQueueSize && i10.shift(), i10.push(Object.assign({ node: e11 }, r11)), a10.totalEnqueued += 1, h2();
      }, getQueueSize: function() {
        return i10.length;
      }, getStats: function() {
        return Object.freeze(Object.assign({}, a10));
      }, updateStats: function(t11) {
        r10(a10 = Object.assign(Object.assign({}, a10), t11));
      } };
    }, lq = { maxDepth: 3, maxNodesPerTraverse: 1e3, maxObjectKeyLength: 20, skipKeys: ["html", "snapshot", "content", "description", "fullstate", "raw", "payload", "products", "catalog", "recommendations", "dom", "tree", "schema", "source", "trace", "stack", "contact", "setting", "fake", "visitor", "allow", "md5"], extractors: [], onFound: function() {
    }, maxNodePerBatch: 100, maxMsPerBatch: 8, maxQueueSize: 1e3 }, lB = function(t10) {
      if (!t10) return { init: function() {
      }, rescan: function() {
      }, getQueueSize: function() {
        return 0;
      }, getStats: function() {
        return Object.freeze(Object.assign({}, lb));
      }, getFoundKeys: function() {
        return [];
      }, destroy: function() {
      }, config: {} };
      var e10, r10, n10 = Object.assign(Object.assign({}, lq), { extractors: [lO(), lI()] }), o10 = Object.assign(Object.assign(Object.assign({}, n10), t10), { extractors: (null == t10 ? void 0 : t10.extractors) || n10.extractors, maxQueueSize: null != (e10 = null == t10 ? void 0 : t10.maxQueueSize) ? e10 : n10.maxQueueSize, maxObjectKeyLength: null != (r10 = null == t10 ? void 0 : t10.maxObjectKeyLength) ? r10 : n10.maxObjectKeyLength }), i10 = Object.assign({}, lb), a10 = lU(o10, function(t11) {
        var e11, r11;
        try {
          null == (r11 = null == (e11 = o10.extractors.find(function(e12) {
            return e12.kind === t11.kind;
          })) ? void 0 : e11.onHit) || r11.call(e11, t11);
        } catch (t12) {
          lS("extractor_onHit_error", t12);
        }
        try {
          o10.onFound(t11);
        } catch (t12) {
          lS("on_found_error", t12);
        }
      }), c10 = lV(o10, a10, function(t11) {
        i10 = Object.assign(Object.assign({}, i10), t11);
      }), u10 = lj(c10.enqueue);
      return { init: u10.init, rescan: u10.rescan, getQueueSize: c10.getQueueSize, getStats: c10.getStats, getFoundKeys: function() {
        return a10.getDedup();
      }, destroy: function() {
        try {
          try {
            var t11 = Object.getOwnPropertyDescriptor(window, "dataLayer");
            if (t11 && (t11.get || t11.set) && t11.configurable) {
              delete window.dataLayer;
              var e11 = u10.getDataLayerRef();
              void 0 !== e11 && (window.dataLayer = e11);
            }
          } catch (t12) {
          }
          u10.destroy();
        } catch (t12) {
          lS("destroy_error", t12);
        }
      }, config: o10 };
    };
    function lK(t10, e10) {
      return (lK = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var lW = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, lY = (function(t10) {
      function e10(e11, r11, n10) {
        var o10;
        return (o10 = t10.call(this, { name: "CdpVisiterPlugin", reporters: r11, context: e11 }) || this).context = e11, o10.reporters = r11, o10.lcpTriggered = false, o10.scanner = null, o10.eventEmitter = n10, o10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, lK(e10, t10);
      var r10 = e10.prototype;
      return r10.pageLcp = function() {
        if (!this.lcpTriggered) {
          this.lcpTriggered = true;
          var t11 = this.reporters.some(function(t12) {
            var e11;
            return (e11 = t12.plugins) && e11.EnableDatalayerVisiter || false;
          });
          (tk && tD || 0) && t11 && this.tryProxyDataLayer();
        }
      }, r10.tryProxyDataLayer = function() {
        var t11 = this, e11 = function() {
          var t12, e12;
          return (null != (e12 = null == (t12 = null == window ? void 0 : window.dataLayer) ? void 0 : t12.length) ? e12 : 0) > 0;
        };
        if (e11()) return void this.extractDataLayerIfReady();
        setTimeout(function() {
          e11() && t11.extractDataLayerIfReady();
        }, 3e3);
      }, r10.extractDataLayerIfReady = function() {
        try {
          this.extractDataLayer();
        } catch (t11) {
          j(ue.CUSTOM_ERROR, t11, { custom_name: "cdp_visiter_plugin", custom_enum: "extract_dataLayer_catch" });
        }
      }, r10.extractDataLayer = function() {
        var t11 = this, e11 = this.decidePiiStrategy();
        if (e11) {
          var r11 = e11.mode, n10 = e11.wantEmail, o10 = e11.wantPhone, i10 = "aam" === r11 && this.decideTidStrategy(), a10 = lB({ maxNodePerBatch: 600, maxMsPerBatch: 8, extractors: [n10 && lO(["email"]), o10 && lI(["phone", "telephone"]), i10 && lw("tid", ["transaction_id"]), i10 && lw("tid", ["id"], function(t12, e12) {
            return !!ly.some(function(t13) {
              return null == e12 ? void 0 : e12.includes(t13);
            });
          })].filter(function(t12) {
            return !!t12;
          }), onFound: function(e12) {
            if ((null == e12 ? void 0 : e12.kind) === "tid" && e12.value) return void t11.handleTidHit(e12);
            var n11 = (function(t12) {
              var e13 = null == t12 ? void 0 : t12.value;
              if ("string" != typeof e13 || !e13) return null;
              var r12 = 64 === e13.length;
              return "email" === t12.kind ? e13.includes("@") ? lh.DL_EMAIL_PLAIN : r12 ? lh.DL_EMAIL_HASHED : null : "phone" === t12.kind ? r12 ? lh.DL_PHONE_HASHED : lh.DL_PHONE_PLAIN : null;
            })(e12);
            n11 && t11.handlePiiHit(e12, n11, r11);
          } });
          this.scanner = a10, this.scanner.init();
        }
      }, r10.decidePiiStrategy = function() {
        var t11 = this.reporters.some(function(t12) {
          var e12, r12;
          return !!(null == (r12 = null == (e12 = t12.plugins) ? void 0 : e12.AutoAdvancedMatching) ? void 0 : r12.auto_email);
        }), e11 = this.reporters.some(function(t12) {
          var e12, r12;
          return !!(null == (r12 = null == (e12 = t12.plugins) ? void 0 : e12.AutoAdvancedMatching) ? void 0 : r12.auto_phone_number);
        }), r11 = t11 || e11, n10 = ld(this.reporters);
        if (!r11 && !n10) return null;
        var o10 = !r11;
        return { mode: o10 ? "probe" : "aam", wantEmail: o10 || t11, wantPhone: o10 || e11 };
      }, r10.decideTidStrategy = function() {
        return this.reporters.some(function(t11) {
          var e11;
          return null == (e11 = t11.plugins) ? void 0 : e11.AutoConfigV2;
        });
      }, r10.handlePiiHit = function(t11, e11, r11) {
        "aam" === r11 && this.sendToAutoAdvancedMatchingPlugin(Object.assign(Object.assign({}, "email" === t11.kind && { email: t11.value }), "phone" === t11.kind && { phone: t11.value })), "probe" === r11 && l_(e11);
      }, r10.handleTidHit = function(t11) {
        M(ue.CUSTOM_INFO, { custom_name: "cdp_visiter_plugin", custom_enum: "ga_data_detected", extJSON: { message: JSON.stringify({ path: t11.path, event: t11.event || "", value: String(t11.value) }) } }, false, true), this.context.setTransactionId(String(t11.value));
      }, r10.sendToAutoAdvancedMatchingPlugin = function(t11) {
        var e11 = void 0 === t11 ? {} : t11, r11 = e11.email, n10 = e11.phone;
        try {
          var o10 = { source: _.DATA_LAYER, timestamp: Q(), email: r11, phone: n10, detectedAt: "data_layer" };
          this.eventEmitter.emit("PII_DETECTED", o10);
        } catch (t12) {
        }
      }, e10;
    })(n$);
    function lJ(t10, e10) {
      return (lJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    lY = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), lW(0, eI(g.CONTEXT)), lW(1, eI(g.TTQ_REPORTERS)), lW(2, eI(g.EVENT_EMITTER))], lY);
    var lX = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, lz = (function(t10) {
      function e10(e11, r11) {
        var n10;
        return (n10 = t10.call(this, { name: "LPV", reporters: r11, context: e11 }) || this).pluginHasReportedESRecord = {}, n10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, lJ(e10, t10);
      var r10 = e10.prototype;
      return r10.isLPVSwitchOn = function(t11) {
        return t11.plugins && true === t11.plugins.EnableLPV;
      }, r10.buildLPVData = function() {
        return { trigger_source: "pixel_self" };
      }, r10.buildSecondJumpESData = function() {
        return { lpv_trigger_type: "second_jump", trigger_source: "pixel_self" };
      }, r10.buildDuration10sESData = function() {
        return { lpv_trigger_type: "duration_10s", trigger_source: "pixel_self" };
      }, r10.markHasReportedES = function(t11) {
        this.pluginHasReportedESRecord[t11.getReporterId()] = true, t11.setCookieBasedSession(Object.assign(Object.assign({}, t11.getCookieBasedSession()), { hasReportedES: 1 }));
      }, r10.startEngagedSessionTimer = function(t11, e11) {
        var r11 = this;
        void 0 === e11 && (e11 = {});
        var n10 = null, o10 = 0, i10 = true, a10 = null == t11 ? void 0 : t11.getCookieBasedSession().hasReportedES, c10 = function() {
          r11.checkHasReportedES(e11, t11.getReporterId()) || (t11.track(rS, r11.buildDuration10sESData(), {}, uS.TRACK, uN.defaultReport), r11.markHasReportedES(t11));
        }, u10 = function(e12) {
          if (!(a10 = null == t11 ? void 0 : t11.getCookieBasedSession().hasReportedES)) {
            n10 = setTimeout(c10, 1e3 * e12);
            var r12 = Q();
            document.addEventListener("visibilitychange", function t12() {
              "hidden" !== document.visibilityState || a10 || (n10 && clearTimeout(n10), i10 = false, n10 = null, o10 += Math.floor((Q() - r12) / 1e3), document.removeEventListener("visibilitychange", t12));
            });
          }
        };
        u10(10), document.addEventListener("visibilitychange", function() {
          if (a10 = null == t11 ? void 0 : t11.getCookieBasedSession().hasReportedES, "visible" === document.visibilityState && !a10 && !i10) {
            var e12 = 10 - o10;
            e12 <= 0 ? c10() : u10(e12);
          }
        }), window.addEventListener("beforeunload", function() {
          n10 && clearTimeout(n10);
        });
      }, r10.pixelSend = function(t11, e11, r11, n10, o10) {
        void 0 === n10 && (n10 = {});
        try {
          if (o10 !== uS.TRACK || (null == (i10 = r11._inspection) ? void 0 : i10.trigger_source) === "pixel_self") return;
          var i10, a10, c10 = this.reporters.find(function(e12) {
            return e12.getReporterId() === t11;
          });
          if (!c10 || !this.isLPVSwitchOn(c10)) return;
          var u10 = (null == (a10 = null == n10 ? void 0 : n10.pixelSession) ? void 0 : a10.isSessionStart) || false, s10 = this.context.getPageInfo().referrer, l10 = this.context.getPageSign().etldPlusOne, f10 = this.context.getPageSign().pageIndex;
          u10 && c10.track("LandingPageView", this.buildLPVData(), {}, uS.TRACK, uN.defaultReport), this.checkHasReportedES(n10, t11) || (!u10 && (s10 && l10 && s10.includes(l10) || f10 && f10.index > 0) ? (c10.track(rS, this.buildSecondJumpESData(), {}, uS.TRACK, uN.defaultReport), this.markHasReportedES(c10)) : this.startEngagedSessionTimer(c10, n10));
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: "lpv_report" });
        }
      }, r10.checkHasReportedES = function(t11, e11) {
        var r11;
        return !!(this.pluginHasReportedESRecord[e11] || (null == (r11 = null == t11 ? void 0 : t11.pixelSession) ? void 0 : r11.hasReportedES));
      }, e10;
    })(n$);
    lz = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), lX(0, eI(g.CONTEXT)), lX(1, eI(g.TTQ_REPORTERS))], lz);
    var lQ = [{ identifier: g.MONITOR_PLUGIN, to: s8, name: "Monitor", required: true }, { identifier: g.AUTO_CONFIG_PLUGIN, to: ap, name: "AutoConfig", required: false }, { identifier: g.DIAGNOSTICS_CONSOLE_PLUGIN, to: aG, name: "DiagnosticsConsole", required: false }, { identifier: g.RUNTIME_MEASUREMENT_PLUGIN, to: sX, name: "RuntimeMeasurement", required: false }, { identifier: g.CALLBACK_PLUGIN, to: n2, name: "Callback" }, { identifier: g.IDENTIFY_PLUGIN, to: ol, name: "Identify", required: true }, { identifier: g.EVENT_BUILDER_PLUGIN, to: aK, name: "EventBuilder" }, { identifier: g.ENRICH_IPV6_PLUGIN, to: aX, name: "EnrichIpv6" }, { identifier: g.PAGEDATA_PLUGIN, to: sq, name: "PageData" }, { identifier: g.LPV_PLUGIN, to: lz, name: "LPV" }, { identifier: g.TEXT_TREE_WALKER_PLUGIN, to: lf, name: "TextTreeWalker", required: false }, { identifier: g.CDP_VISITER_PLUGIN, to: lY, name: "CdpVisiter", required: false }];
    (n = a5 || (a5 = {})).ANCHOR = "anchor", n.BACK = "back", n.ANCHOR_BACK = "anchor_back", (o = a8 || (a8 = {}))[o.ANCHOR = 17] = "ANCHOR";
    var lZ = ["class", "id", "role"], l$ = ["[class*=back]", "[id*=back]", "[role*=back]"], l0 = ["zip", "cep"], l1 = /[\s\u3000\-_*.,;:!?"'`~@#$%^&+=|/\\()\[\]{}<>，。！？：；、“”‘’（）【】《》…·]+/g, l2 = /[^a-z0-9]+/, l3 = /^[\w!#\$%&\'\*\+\/\=\?\^`\{\|\}~\-]+(:?\.[\w!#\$%&\'\*\+\/\=\?\^`\{\|\}~\-]+)*@(?:[a-z0-9](?:[a-z0-9\-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9\-]*[a-z0-9])?$/, l6 = function(t10) {
      return "function" == typeof Element ? t10 instanceof Element : t10 && "object" == typeof t10 && t10.nodeType === Node.ELEMENT_NODE && "string" == typeof t10.nodeName;
    }, l5 = function(t10, e10) {
      var r10 = t10.matches || t10.matchesSelector || t10.mozMatchesSelector || t10.msMatchesSelector || t10.oMatchesSelector || t10.webkitMatchesSelector || null;
      return !!(null !== r10 && r10.call(t10, e10.join(","))) || t10 instanceof HTMLButtonElement && !!e10.includes("button[type='" + t10.type + "']");
    }, l8 = function(t10) {
      if ("a" !== t10.nodeName.toLowerCase() || t10.hasAttribute("download")) return false;
      var e10 = (t10.getAttribute("target") || "").toLowerCase();
      if (e10 && "_self" !== e10) return false;
      var r10 = t10.getAttribute("href");
      if (null === r10) return true;
      var n10 = r10.trim();
      return !!(!n10 || /^#+$/.test(n10)) || /^javascript:\s*void(?:\s*\(\s*0\s*\)|\s+0)\s*;?\s*$/i.test(n10);
    }, l4 = function(t10) {
      if (!t10 || t10 === document.body) return false;
      if (t10.getBoundingClientRect && "function" == typeof t10.getBoundingClientRect) {
        var e10 = t10.getBoundingClientRect().height || t10.offsetHeight || 11;
        return e10 > 10 && e10 < 600;
      }
      return true;
    }, l9 = function(t10) {
      return t10.trim().toLowerCase();
    }, l7 = function(t10, e10) {
      return !!t10 && !!e10 && t10.indexOf(e10) >= 0;
    }, ft = function(t10) {
      return "string" == typeof t10 && l3.test(t10);
    }, fe = function(t10) {
      if (!t10) return null;
      for (var e10 = t10.parentElement, r10 = t10, n10 = ""; r10; ) (r10 = r10.previousElementSibling) && (r10 instanceof HTMLInputElement || r10 instanceof HTMLTextAreaElement) && (n10 = r10.value, r10 = null);
      if (!n10 || "string" != typeof n10 || !e10 || 0 > (e10.innerText || e10.textContent || "").indexOf("@")) return null;
      var o10 = n10 + "@" + t10.value;
      return ft(o10) ? o10 : null;
    }, fr = function(t10, e10) {
      var r10 = t10.id, n10 = t10.name, o10 = t10.placeholder, i10 = void 0 === o10 ? "" : o10, a10 = t10.value, c10 = void 0 === a10 ? "" : a10;
      return e10.filter(function(t11) {
        return t11.length > 2 ? l7(n10, t11) || l7(r10, t11) || l7(i10, t11) || l7(c10, t11) : n10 === t11 || r10 === t11 || i10 === t11 || c10 === t11;
      });
    }, fn = function(t10) {
      return t10.toLowerCase().replace(l1, "");
    }, fo = ["postcode", "zipcode", "postalcode", "c\xF3digo postal", "codigo postal", "code postal", "postleitzahl", "\u90AE\u7F16", "\u90AE\u653F\u7F16\u7801", "\u90F5\u4FBF\u756A\u53F7", "\uC6B0\uD3B8\uBC88\uD638"].map(function(t10) {
      return fn(t10);
    }), fi = function(t10) {
      if (!t10) return null;
      var e10, r10 = t10.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase(), n10 = r10.split(l2), o10 = l0.find(function(t11) {
        return n10.includes(t11);
      });
      if (o10) return o10;
      var i10 = fn(r10);
      return null != (e10 = fo.find(function(t11) {
        return i10.includes(t11);
      })) ? e10 : null;
    }, fa = function(t10) {
      var e10 = /* @__PURE__ */ new Set(), r10 = t10.labels;
      if (r10) for (var n10 = 0; n10 < r10.length; n10++) {
        var o10 = r10[n10].textContent;
        o10 && e10.add(o10);
      }
      var i10 = (t10.getAttribute("aria-labelledby") || "").trim();
      return i10 && i10.split(/\s+/).forEach(function(t11) {
        var r11 = document.getElementById(t11);
        (null == r11 ? void 0 : r11.textContent) && e10.add(r11.textContent);
      }), Array.from(e10).join(" ").toLowerCase();
    }, fc = function(t10, e10) {
      void 0 === e10 && (e10 = t10.value.trim());
      for (var r10 = [["name", t10.getAttribute("name") || ""], ["id", t10.getAttribute("id") || ""], ["placeholder", t10.getAttribute("placeholder") || ""], ["autocomplete", t10.getAttribute("autocomplete") || ""], ["aria-label", t10.getAttribute("aria-label") || ""], ["title", t10.getAttribute("title") || ""], ["class", t10.getAttribute("class") || ""], ["label", fa(t10)]], n10 = 0; n10 < r10.length; n10++) {
        var o10 = r10[n10], i10 = o10[0], a10 = fi(o10[1]);
        if (a10) return fs(e10, i10, a10), true;
      }
      return false;
    }, fu = /* @__PURE__ */ new Set(), fs = function(t10, e10, r10) {
      try {
        if (fu.has(t10)) return;
        fu.add(t10), M(ue.CUSTOM_INFO, { custom_name: "azc", extJSON: { message: JSON.stringify({ s: e10, k: r10, l: t10.length }) } }, false, true);
      } catch (t11) {
      }
    }, fl = function(t10) {
      var e10 = t10.value.trim();
      return e10 && /\d/.test(e10) && "-1" !== e10 && "0" !== e10 && fc(t10, e10) ? { auto_zip_code: e10 } : null;
    };
    function ff(t10, e10) {
      return (ff = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fh = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, fp = "AutoAdvancedMatching", fd = (function(t10) {
      function e10(e11, r11, n11, o10) {
        var i10;
        return (i10 = t10.call(this, { name: fp, reporters: r11, context: e11 }) || this).rateMS = 1e3, i10.lastTime = 0, i10.lastElement = null, i10.matchHistory = [], i10.identifiedClickPII = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map(), i10.aamEnabled = false, i10.probeActive = false, i10.zipCodeEnabled = false, i10.handleUserAction = function(t11) {
          try {
            if (i10.refreshActivation(), !i10.aamEnabled && !i10.probeActive) return;
            var e12 = O() || [], r12 = t11 && t11.target && t11.target instanceof Node && l6(t11.target) ? t11.target : null;
            if (!r12 || !i10.throttle(r12)) return;
            var n12 = i10.getWrappingButton(r12);
            if (!n12) return;
            var o11 = i10.getFormByButton(n12.element);
            if (i10.config.in_form && !o11) return;
            var a10 = i10.getUserDataByForm(o11);
            if (0 === Object.keys(a10).length) return;
            if (!i10.aamEnabled) return void i10.logAAMAvailabilityFromForm(a10);
            var c10 = i10.getPhoneSuppressionReason(n12);
            if (c10 && (i10.reportPhoneSuppression(c10, a10), a10.auto_phone_number && delete a10.auto_phone_number), 0 === Object.keys(a10).length) return;
            void 0 === i10.dedupEnabled && (i10.dedupEnabled = t6("77502531"));
            var u10 = i10.dedupEnabled ? tt(a10, i10.identifiedClickPII, function(t12) {
              return t12.trim();
            }) : a10;
            try {
              var s10 = Object.keys(a10).filter(function(t12) {
                var e13;
                return (null == (e13 = a10[t12]) ? void 0 : e13.trim()) && void 0 === u10[t12];
              });
              s10.length > 0 && M(ue.CUSTOM_INFO, { custom_name: "aam_click_pii_duplicate", custom_enum: String(s10.length), extJSON: { message: JSON.stringify({ pii_fields: s10 }) } }, false, true);
            } catch (t12) {
            }
            if (0 === Object.keys(u10).length || !(null == e12 ? void 0 : e12.identify)) return;
            var l10 = Object.assign({}, u10, { auto_trigger_type: i10.getTriggerType(n12.triggerTypes, !!o11), trigger_source: a10.eb_email ? _.RM_KEYWORDS : _.V1 });
            e12.identify(l10), i10.dedupEnabled && Object.keys(u10).forEach(function(t12) {
              return i10.identifiedClickPII.set(t12, String(u10[t12]));
            }), i10.matchHistory.push(Object.assign({}, l10));
          } catch (t12) {
            j(ue.CUSTOM_ERROR, t12, { custom_name: "advancedMatching" });
          }
        }, i10.eventEmitter = o10, i10.config = n11.aam || { in_form: true, selectors: {}, exclude_selectors: [], phone_regex: "", phone_selectors: [], restricted_keywords: [] }, i10.phoneRegex = i10.config.phone_regex ? new RegExp(i10.config.phone_regex) : null, i10.init(), i10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, ff(e10, t10);
      var r10, n10 = e10.prototype;
      return n10.init = function() {
        this.eventEmitter.on("PII_DETECTED", this.handlePIIDetected.bind(this), {}), "undefined" != typeof window && "undefined" != typeof document && (this.eventEmitter.on(u_.CLICK, this.handleUserAction, { priority: 100 }), this.eventEmitter.setObserverConfig({ observerType: u_.CLICK, pluginName: fp, target: window, listenEventTypes: [u_.CLICK], environment: "window", mode: "append" }));
      }, n10.refreshActivation = function() {
        this.aamEnabled || (this.aamEnabled = this.hasAamEnabledReporter()), this.probeActive || (this.probeActive = ld(this.reporters));
      }, n10.hasAamEnabledReporter = function() {
        return this.reporters.some(function(t11) {
          var e11, r11, n11, o10;
          return (null == (r11 = null == (e11 = t11.plugins) ? void 0 : e11.AutoAdvancedMatching) ? void 0 : r11.auto_email) || (null == (o10 = null == (n11 = t11.plugins) ? void 0 : n11.AutoAdvancedMatching) ? void 0 : o10.auto_phone_number);
        });
      }, n10.logAAMAvailabilityFromForm = function(t11) {
        t11.auto_email && l_(lh.FORM_EMAIL), t11.auto_phone_number && l_(lh.FORM_PHONE);
      }, n10.getPhoneSuppressionReason = function(t11) {
        var e11 = t11.anchorNewlyAllowed, r11 = t11.backNewlyAllowed;
        return e11 && r11 ? a5.ANCHOR_BACK : e11 ? a5.ANCHOR : r11 ? a5.BACK : null;
      }, n10.reportPhoneSuppression = function(t11, e11) {
        try {
          M(ue.CUSTOM_INFO, { custom_name: "aam_phone_suppression", custom_enum: t11, extJSON: { message: JSON.stringify({ suppression_reason: t11, has_email: !!e11.auto_email, has_phone: !!e11.auto_phone_number }) } }, false, true);
        } catch (t12) {
        }
      }, n10.shouldCollectZipCode = function() {
        return rj() && this.reporters.some(function(t11) {
          var e11, r11;
          return (null == (r11 = null == (e11 = null == t11 ? void 0 : t11.plugins) ? void 0 : e11.AutoAdvancedMatching) ? void 0 : r11.auto_address) === true;
        });
      }, n10.handlePIIDetected = function(t11) {
        var e11 = t11.email, r11 = t11.phone, n11 = t11.source, o10 = Object.assign(Object.assign({}, e11 && { eb_email: e11 }), r11 && { eb_phone_number: r11 });
        if (0 !== Object.keys(o10).length) {
          var i10 = O();
          null == i10 || i10.identify(o10, { trigger_source: n11 }), this.mergeTextPIIIntoMatchHistory(o10, n11);
        }
      }, n10.mergeTextPIIIntoMatchHistory = function(t11, e11) {
        var r11 = Object.assign(Object.assign({}, t11), { auto_trigger_type: e11, auto_timestamp: Q() });
        this.matchHistory.push(r11);
      }, n10.throttle = function(t11) {
        var e11 = false;
        return (!this.lastElement || !this.lastTime || Q() - this.lastTime >= this.rateMS || this.lastElement !== t11) && (e11 = true), this.lastElement = t11, this.lastTime = Q(), e11;
      }, n10.getWrappingButton = function(t11) {
        if (!t11 || !l4(t11) || this.getElementExclusion(t11)) return null;
        var e11 = this.isRelaxedBackPath(t11), r11 = this.getElementTriggerMatch(t11);
        if (r11) return r11.backNewlyAllowed = e11, r11;
        var n11 = t11.parentNode, o10 = n11 && l6(n11) ? this.getWrappingButton(n11) : null;
        return o10 && e11 && (o10.backNewlyAllowed = true), o10;
      }, n10.getElementExclusion = function(t11) {
        var e11 = this.config.exclude_selectors || [];
        return this.isConditionRelaxationEnabled ? this.resolveBackExclusion(t11, e11) : e11.length > 0 && l5(t11, e11);
      }, n10.resolveBackExclusion = function(t11, e11) {
        if (tR(t11, lZ, "back", false)) return true;
        var r11 = e11.filter(function(t12) {
          return !l$.includes(t12);
        });
        return r11.length > 0 && l5(t11, r11);
      }, n10.isRelaxedBackPath = function(t11) {
        return this.isConditionRelaxationEnabled && l5(t11, l$);
      }, n10.getElementTriggerMatch = function(t11) {
        var e11 = this, r11 = this.config.selectors || {}, n11 = Object.keys(r11);
        if (0 === n11.length) return l5(t11, n11), null;
        var o10 = n11.filter(function(t12) {
          return e11.isConditionRelaxationEnabled || r11[t12] !== a8.ANCHOR;
        });
        if (0 === o10.length || !l5(t11, o10)) return null;
        var i10 = o10.filter(function(e12) {
          return l5(t11, [e12]);
        }).map(function(t12) {
          return r11[t12];
        });
        return (!i10.includes(a8.ANCHOR) || l8(t11) || (i10 = i10.filter(function(t12) {
          return t12 !== a8.ANCHOR;
        })), 0 === i10.length) ? null : { element: t11, triggerTypes: i10, anchorNewlyAllowed: 1 === i10.length && i10[0] === a8.ANCHOR, backNewlyAllowed: false };
      }, n10.getFormByButton = function(t11) {
        if (t11 instanceof HTMLInputElement) return t11.form;
        for (var e11 = t11; "FORM" !== e11.nodeName.toUpperCase(); ) {
          var r11 = e11.parentElement;
          if (!r11) return null;
          e11 = r11;
        }
        return e11;
      }, n10.getUserDataByForm = function(t11) {
        var e11 = {}, r11 = t11 || document;
        this.zipCodeEnabled || (this.zipCodeEnabled = this.shouldCollectZipCode());
        for (var n11 = r11.querySelectorAll("input,textarea,select"), o10 = 0; o10 < n11.length; o10++) {
          var i10 = n11[o10];
          if (i10 instanceof HTMLInputElement || i10 instanceof HTMLTextAreaElement) {
            var a10 = this.getPIIFieldsByInput(i10);
            a10 && Object.assign(e11, a10);
          } else if (i10 instanceof HTMLSelectElement) {
            var c10 = this.zipCodeEnabled ? fl(i10) : null;
            c10 && Object.assign(e11, c10);
          }
        }
        return e11;
      }, n10.getPIIFieldsByInput = function(t11) {
        if ("password" === t11.getAttribute("type") || !t11.value) return null;
        var e11 = fr({ id: l9(t11.id).replace(/[_-]/g, ""), name: l9(t11.name).replace(/[_-]/g, "") }, this.config.restricted_keywords), r11 = this.getEmailOrPhone(t11);
        return r11 ? 0 === e11.length || r11.auto_email && t6("77537398") ? r11 : null : this.zipCodeEnabled ? fl(t11) : null;
      }, n10.getEmailOrPhone = function(t11) {
        var e11 = t11.value;
        if (ft(e11)) return { auto_email: l9(e11) };
        var r11 = fe(t11);
        if (r11) return { auto_email: l9(r11) };
        if ("US" === x() && e11.replace(/\D/g, "").length < 10) return null;
        var n11 = { id: l9(t11.id).replace(/[_-]/g, ""), name: l9(t11.name).replace(/[_-]/g, ""), placeholder: l9(t11.placeholder ? t11.placeholder : "").replace(/[_-]/g, "") }, o10 = !(this.config.phone_selectors.length > 0) || "tel" === t11.getAttribute("type") || "tel" === t11.getAttribute("inputmode") || fr(n11, this.config.phone_selectors).length > 0, i10 = !this.phoneRegex || this.phoneRegex.test(e11);
        return o10 && i10 ? { auto_phone_number: e11 } : null;
      }, n10.getTriggerType = function(t11, e11) {
        try {
          if (0 === t11.length) return "";
          return t11.join(",") + "-" + +!!e11;
        } catch (t12) {
          return "";
        }
      }, r10 = [{ key: "isConditionRelaxationEnabled", get: function() {
        return void 0 === this.conditionRelaxationEnabled && (this.conditionRelaxationEnabled = t6("77537398")), this.conditionRelaxationEnabled;
      } }], (function(t11, e11) {
        for (var r11 = 0; r11 < e11.length; r11++) {
          var n11 = e11[r11];
          n11.enumerable = n11.enumerable || false, n11.configurable = true, "value" in n11 && (n11.writable = true), Object.defineProperty(t11, (function(t12) {
            var e12 = (function(t13, e13) {
              if ("object" != typeof t13 || null === t13) return t13;
              var r12 = t13[Symbol.toPrimitive];
              if (void 0 !== r12) {
                var n12 = r12.call(t13, e13 || "default");
                if ("object" != typeof n12) return n12;
                throw TypeError("@@toPrimitive must return a primitive value.");
              }
              return ("string" === e13 ? String : Number)(t13);
            })(t12, "string");
            return "symbol" == typeof e12 ? e12 : String(e12);
          })(n11.key), n11);
        }
      })(e10.prototype, r10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
    })(n$);
    fd = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), fh(0, eI(g.CONTEXT)), fh(1, eI(g.TTQ_REPORTERS)), fh(2, eI(g.TTQ_GLOBAL_OPTIONS)), fh(3, eI(g.EVENT_EMITTER))], fd);
    var fv = function(t10, e10) {
      t10.isBound(g.AUTO_ADVANCED_MATCHING_PLUGIN) || t10.bind(g.AUTO_ADVANCED_MATCHING_PLUGIN).to(fd).inSingletonScope(), hl(g.AUTO_ADVANCED_MATCHING_PLUGIN, "AutoAdvancedMatching") && e10.usePlugin(t10.get(g.AUTO_ADVANCED_MATCHING_PLUGIN));
    };
    function f_(t10, e10) {
      return (f_ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fm = (function(t10) {
      function e10(e11) {
        var r11;
        return (r11 = t10.call(this, e11) || this).observers = /* @__PURE__ */ new Set([]), r11;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, f_(e10, t10);
      var r10 = e10.prototype;
      return r10.addObserver = function(t11) {
        this.observers.has(t11) || this.observers.add(t11);
      }, r10.removeObserver = function(t11) {
        this.observers.delete(t11);
      }, r10.notifyObservers = function(t11, e11) {
        this.observers.forEach(function(r11) {
          return r11.call(e11, t11);
        });
      }, e10;
    })(nQ), fg = "HistoryObserver";
    (a4 || (a4 = {})).DYNAMIC_WEB_PAGEVIEW = "dynamic_web_pageview";
    var fy = ["GoogleTagManagerClient", "GoogleTagManagerServer"];
    function fE(t10, e10) {
      var r10 = history[t10];
      return function() {
        var t11 = Array.prototype.slice.call(arguments);
        r10.apply(history, t11), e10();
      };
    }
    function fb(t10) {
      var e10 = t10.options, r10 = t10.plugins;
      return e10 && false !== e10.historyObserver && r10 && r10[fg];
    }
    function fw(t10, e10) {
      var r10 = eY().url, n10 = t10.context.getPageInfo().url;
      if (r10 !== n10) {
        var o10, i10 = t10.context.setPageInfo(r10, n10);
        i10 && i10.pageIndex && ex(i10.pageIndex), er(ug.URL_CHANGE, r10, n10), t10.reporters.filter((o10 = a4.DYNAMIC_WEB_PAGEVIEW, function(t11) {
          var e11 = t11.plugins;
          return !!(fb(t11) && e11[fg] && e11[fg][o10]);
        })).forEach(function(t11) {
          setTimeout(function() {
            t11.page(e10);
          });
        });
      }
    }
    function fO(t10, e10) {
      return (fO = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fI = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, fT = (function(t10) {
      function e10(e11, r11) {
        var n10;
        return (n10 = t10.call(this, { name: fg, reporters: r11, context: e11 }) || this).enableListenSPAHistoryChange = false, n10.listenSPAHistoryChange = td(function() {
          var t11 = function() {
            n10.enableListenSPAHistoryChange && n10.notifyObservers({ tf: uw.HISTORY_CHANGE });
          }, e12 = function() {
            for (var e13 = arguments.length, r12 = Array(e13), n11 = 0; n11 < e13; n11++) r12[n11] = arguments[n11];
            setTimeout(function() {
              return t11.apply(void 0, r12);
            }, 0);
          };
          window.addEventListener("popstate", e12), history.pushState = fE("pushState", t11), history.replaceState = fE("replaceState", t11);
        }), n10.dynamicWebPageviewHandler = fw.bind(null, (function(t11) {
          if (void 0 === t11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t11;
        })(n10)), n10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, fO(e10, t10);
      var r10 = e10.prototype;
      return r10.initListener = function(t11) {
        this.enableListenSPAHistoryChange = (function(t12) {
          if (!t12) return false;
          var e11 = L(), r11 = t12.getReporterPartner();
          return !(e11 && !fy.includes(e11) || r11 && t12.isPartnerReporter() && !fy.includes(r11));
        })(t11), this.enableListenSPAHistoryChange && this.listenSPAHistoryChange();
      }, r10.pixelSend = function(t11, e11) {
        var r11 = this.reporters.find(function(e12) {
          return e12.getReporterId() === t11;
        });
        r11 && fb(r11) && (e11 && "string" == typeof e11 && "pageview" === e11.toLowerCase() && this.addObserver(this.dynamicWebPageviewHandler), this.initListener(r11));
      }, r10.pageUrlWillChange = function() {
        if (this.enableListenSPAHistoryChange) return void this.notifyObservers({ tf: uw.HISTORY_CHANGE });
        this.notifyObservers({ tf: uw.URL_CHANGE, event_experiment: "pageview" });
      }, e10;
    })(fm);
    function fS(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    fT = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), fI(0, eI(g.CONTEXT)), fI(1, eI(g.TTQ_REPORTERS))], fT);
    var fR = (function() {
      function t10(t11) {
        var e11 = this;
        this.configMap = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map(), this.listeners = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map(), this.listenedElementsSet = tk ? /* @__PURE__ */ new WeakSet() : /* @__PURE__ */ new Set(), this.handleEvent = function(t12) {
          try {
            e11.sendEvent(t12);
          } catch (t13) {
            j(ue.CUSTOM_ERROR, t13, { custom_name: e11.getObserverType() + "Observer", custom_enum: "handleEvent_error" });
          }
        }, this.eventEmitter = t11, this.configMap = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map();
      }
      var e10 = t10.prototype;
      return e10.setupListeners = function(t11) {
        var e11 = this;
        try {
          t11.forEach(function(t12) {
            "window" === t12.environment && t12.listenEventTypes.forEach(function(r10) {
              Array.isArray(t12.target) ? document.querySelectorAll(t12.target.join(", ")).forEach(function(t13) {
                e11.bindListener(t13, r10);
              }) : e11.bindListener(t12.target, r10);
            });
          });
        } catch (t12) {
          j(ue.CUSTOM_ERROR, t12, { custom_name: this.getObserverType() + "Observer", custom_enum: "setupListeners_error" });
        }
      }, e10.teardownListeners = function(t11) {
        var e11 = this;
        if (t11) {
          var r10 = this.configMap.get(t11);
          r10 && r10.length && r10.forEach(function(r11) {
            var n10, o10 = r11.target;
            if (Array.isArray(o10)) {
              var i10 = o10.join(", ");
              n10 = document.querySelectorAll(i10);
            } else n10 = [o10];
            n10.forEach(function(t12) {
              for (var n11, o11 = (function(t13, e12) {
                var r12 = "undefined" != typeof Symbol && t13[Symbol.iterator] || t13["@@iterator"];
                if (r12) return (r12 = r12.call(t13)).next.bind(r12);
                if (Array.isArray(t13) || (r12 = (function(t14, e13) {
                  if (t14) {
                    if ("string" == typeof t14) return fS(t14, void 0);
                    var r13 = Object.prototype.toString.call(t14).slice(8, -1);
                    if ("Object" === r13 && t14.constructor && (r13 = t14.constructor.name), "Map" === r13 || "Set" === r13) return Array.from(t14);
                    if ("Arguments" === r13 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r13)) return fS(t14, e13);
                  }
                })(t13))) {
                  r12 && (t13 = r12);
                  var n12 = 0;
                  return function() {
                    return n12 >= t13.length ? { done: true } : { done: false, value: t13[n12++] };
                  };
                }
                throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(r11.listenEventTypes); !(n11 = o11()).done; ) {
                var i11 = n11.value, a10 = e11.listeners.get(i11) || e11.handleEvent;
                t12.removeEventListener(i11, a10), e11.listenedElementsSet.delete(t12), e11.listeners.delete(i11);
              }
            }), e11.configMap.delete(t11);
          });
        }
      }, e10.updateConfig = function(t11) {
        if (t11) {
          var e11;
          if (this.validateConfig(t11)) {
            var r10 = "append" === t11.mode && null != (e11 = this.configMap.get(t11.pluginName)) ? e11 : [];
            "append" !== t11.mode && this.teardownListeners(t11.pluginName), r10.push(t11), this.configMap.set(t11.pluginName, r10), this.setupListeners([t11]);
          }
        }
      }, e10.sendEvent = function(t11) {
        this.eventEmitter.emit(t11.type, t11);
      }, e10.validateConfig = function(t11) {
        return !!t11 && !!t11.observerType && !!t11.listenEventTypes && !!t11.pluginName;
      }, e10.getConfigMap = function() {
        return this.configMap;
      }, t10;
    })();
    function fN(t10, e10) {
      return (fN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fL = (function(t10) {
      function e10(e11) {
        return t10.call(this, e11) || this;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, fN(e10, t10);
      var r10 = e10.prototype;
      return r10.bindListener = function(t11, e11) {
        !this.listenedElementsSet.has(t11) && (this.listenedElementsSet.add(t11), t11 instanceof Element && tT.some(function(e12) {
          return t11.matches(e12);
        }) || t11.addEventListener(e11, this.handleEvent, { capture: true, passive: true }));
      }, r10.getObserverType = function() {
        return "click";
      }, e10;
    })(fR);
    function fA(t10, e10) {
      return (fA = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fx = (function(t10) {
      function e10(e11) {
        return t10.call(this, e11) || this;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, fA(e10, t10);
      var r10 = e10.prototype;
      return r10.bindListener = function(t11, e11) {
        var r11 = this;
        if (!this.listenedElementsSet.has(t11)) {
          this.listenedElementsSet.add(t11);
          var n10 = tn(function(t12) {
            return r11.handleEvent(t12);
          }, 200, { trailing: true });
          t11.addEventListener(e11, n10, { passive: true, capture: true }), this.listeners.set(e11, n10);
        }
      }, r10.getObserverType = function() {
        return "scroll";
      }, e10;
    })(fR);
    function fP(t10, e10) {
      return (fP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var fC = function(t10, e10) {
      return function(r10, n10) {
        e10(r10, n10, t10);
      };
    }, fk = (function(t10) {
      function e10(e11, r11, n10) {
        var o10;
        return (o10 = t10.call(this, { name: "INTERACTION_OBSERVER", reporters: r11, context: e11 }) || this).observersMap = new window[window.TiktokAnalyticsObject || "ttq"]._ttq_map([]), o10.eventEmitter = n10, o10.eventEmitter.on(uy.UPDATE_CONFIG, o10.updateObserverConfig.bind((function(t11) {
          if (void 0 === t11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return t11;
        })(o10)), {}), o10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, fP(e10, t10);
      var r10 = e10.prototype;
      return r10.registerObserver = function(t11) {
        var e11;
        switch (t11) {
          case "click":
            e11 = new fL(this.eventEmitter);
            break;
          case "scroll":
            e11 = new fx(this.eventEmitter);
            break;
          default:
            return;
        }
        this.observersMap.set(t11, e11);
      }, r10.unregisterObserver = function(t11) {
        var e11 = this.observersMap.get(t11);
        e11 && (e11.getConfigMap().forEach(function(t12, r11) {
          e11.teardownListeners(r11);
        }), this.observersMap.delete(t11));
      }, r10.destroyAll = function() {
        var t11 = this;
        this.observersMap.forEach(function(e11, r11) {
          t11.unregisterObserver(r11);
        }), this.observersMap.clear();
      }, r10.updateObserverConfig = function(t11) {
        var e11 = t11.observerType, r11 = this.observersMap.get(e11);
        r11 || (this.registerObserver(e11), r11 = this.observersMap.get(e11)), r11 && r11.updateConfig(t11);
      }, e10;
    })(fm);
    fk = (function(t10, e10, r10, n10) {
      var o10, i10 = arguments.length, a10 = i10 < 3 ? e10 : null === n10 ? n10 = Object.getOwnPropertyDescriptor(e10, r10) : n10;
      if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a10 = Reflect.decorate(t10, e10, r10, n10);
      else for (var c10 = t10.length - 1; c10 >= 0; c10--) (o10 = t10[c10]) && (a10 = (i10 < 3 ? o10(a10) : i10 > 3 ? o10(e10, r10, a10) : o10(e10, r10)) || a10);
      return i10 > 3 && a10 && Object.defineProperty(e10, r10, a10), a10;
    })([eO(), fC(0, eI(g.CONTEXT)), fC(1, eI(g.TTQ_REPORTERS)), fC(2, eI(g.EVENT_EMITTER))], fk);
    var fD = [{ identifier: g.HISTORY_OBSERVER, to: fT, name: "HistoryObserver" }, { identifier: g.INTERACTION_OBSERVER, to: fk, name: "InteractionObserver" }];
    function fM() {
      fM = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function fj(t10, e10) {
      var r10 = "undefined" != typeof Symbol && t10[Symbol.iterator] || t10["@@iterator"];
      if (r10) return (r10 = r10.call(t10)).next.bind(r10);
      if (Array.isArray(t10) || (r10 = (function(t11, e11) {
        if (t11) {
          if ("string" == typeof t11) return fF(t11, void 0);
          var r11 = Object.prototype.toString.call(t11).slice(8, -1);
          if ("Object" === r11 && t11.constructor && (r11 = t11.constructor.name), "Map" === r11 || "Set" === r11) return Array.from(t11);
          if ("Arguments" === r11 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r11)) return fF(t11, e11);
        }
      })(t10)) || e10 && t10 && "number" == typeof t10.length) {
        r10 && (t10 = r10);
        var n10 = 0;
        return function() {
          return n10 >= t10.length ? { done: true } : { done: false, value: t10[n10++] };
        };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function fF(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var fU = function(t10, e10, r10, n10) {
      return new (r10 || (r10 = Promise))(function(o10, i10) {
        function a10(t11) {
          try {
            u10(n10.next(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function c10(t11) {
          try {
            u10(n10.throw(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function u10(t11) {
          var e11;
          t11.done ? o10(t11.value) : ((e11 = t11.value) instanceof r10 ? e11 : new r10(function(t12) {
            t12(e11);
          })).then(a10, c10);
        }
        u10((n10 = n10.apply(t10, e10 || [])).next());
      });
    }, fG = function(t10, e10) {
      if ("string" != typeof t10) throw TypeError("text must be a non-empty string");
      if ("number" != typeof e10 || e10 <= 0) throw TypeError("targetLength must be a positive integer");
      for (var r10 = [], n10 = 0, o10 = t10.length; n10 < o10; ) {
        var i10 = Math.min(n10 + e10, o10);
        if (i10 === o10) {
          var a10 = t10.slice(n10).trim();
          a10 && r10.push(a10);
          break;
        }
        if (fH(t10[i10] || "")) {
          var c10 = fV(t10, i10), u10 = c10.leftBound, s10 = c10.rightBound;
          if (i10 - u10 <= s10 - i10) {
            var l10 = t10.slice(n10, u10 + 1).trim();
            l10 && r10.push(l10);
            var f10 = t10.slice(u10 + 1, s10 + 1).trim();
            f10 && r10.push(f10), n10 = s10 + 1;
          } else {
            var h2 = t10.slice(n10, s10 + 1).trim();
            h2 && r10.push(h2), n10 = s10 + 1;
          }
        } else {
          var p2 = t10.slice(n10, i10).trim();
          p2 && r10.push(p2), n10 = i10;
        }
      }
      return r10;
    }, fH = function(t10) {
      if (1 !== t10.length) throw TypeError("char must be a single character");
      return !rH.has(t10);
    }, fV = function(t10, e10) {
      for (var r10 = e10, n10 = e10; r10 > 0 && fH(t10[r10]); ) r10--;
      for (; n10 < t10.length && fH(t10[n10]); ) n10++;
      return { leftBound: r10, rightBound: n10 };
    }, fq = function(t10) {
      return rq[t10] || rq[uP.DEFAULT];
    };
    function fB(t10) {
      return null === t10 ? "null" : void 0 === t10 ? "undefined" : Array.isArray(t10) ? "array" : t10 instanceof Date ? "date" : t10 instanceof RegExp ? "regexp" : t10 instanceof Map ? "map" : t10 instanceof Set ? "set" : "symbol" == typeof t10 ? "symbol" : typeof t10;
    }
    function fK(t10) {
      if (!(null == t10 ? void 0 : t10.length)) return [];
      for (var e10 = t10.slice().sort(function(t11, e11) {
        return t11.start - e11.start || e11.end - t11.end;
      }), r10 = [], n10 = e10[0], o10 = 1; o10 < e10.length; o10++) {
        var i10 = e10[o10];
        i10.start >= n10.end ? (r10.push(n10), n10 = i10) : i10.end > n10.end && (n10 = { start: n10.start, end: i10.end, value: i10.value });
      }
      return r10.push(n10), r10;
    }
    var fW = (function() {
      function t10() {
      }
      var e10 = t10.prototype;
      return e10.decompose = function(t11) {
        for (var e11 = [], r10 = 0, n10 = 0, o10 = t11.length, i10 = "text", a10 = "", c10 = ""; n10 < o10; ) {
          var u10 = t11[n10];
          "text" === i10 ? "<" === u10 ? (r10 = this.processTextBuffer(c10, e11, r10), c10 = "", i10 = "tag", a10 = "<") : c10 += u10 : (a10 += u10, ">" === u10 && (r10 = this.parseTag(a10, e11, r10), i10 = "text", a10 = "")), n10++;
        }
        return r10 = this.processTextBuffer(c10, e11, r10), a10 && (r10 = this.parseTag(a10, e11, r10)), e11;
      }, e10.processTextBuffer = function(t11, e11, r10) {
        var n10 = t11.trim();
        if (!n10) return r10;
        if (n10.length <= 30) {
          var o10 = { type: "text", value: n10, position: r10++ };
          return e11.push(o10), r10;
        }
        return fG(n10, 30).forEach(function(t12) {
          var n11 = { type: "text", value: t12, position: r10++ };
          e11.push(n11);
        }), r10;
      }, e10.parseTag = function(t11, e11, r10) {
        var n10 = r10;
        if (!t11) return n10;
        if (t11.startsWith("</")) {
          var o10 = { type: "tagEnd", name: t11.slice(2, -1).trim(), position: n10++ };
          return e11.push(o10), n10;
        }
        var i10 = t11.slice(1, -1).trim(), a10 = i10.indexOf(" ");
        if (-1 === a10) {
          var c10 = { type: "tagStart", name: i10, position: n10++ }, u10 = { type: "tagStartClose", name: i10, position: n10++ };
          return e11.push(c10, u10), n10;
        }
        var s10 = i10.slice(0, a10).trim(), l10 = i10.slice(a10 + 1).trim(), f10 = this.parseAttributes(l10), h2 = { type: "tagStart", name: s10, position: n10++ };
        e11.push(h2), f10.forEach(function(t12) {
          var r11 = { type: "attribute", key: t12[0], value: t12[1], position: n10++ };
          e11.push(r11);
        });
        var p2 = { type: "tagStartClose", name: s10, position: n10++ };
        return e11.push(p2), n10;
      }, e10.parseAttributes = function(t11) {
        for (var e11, r10, n10, o10, i10 = [], a10 = /([\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s'"]+)))?/g; null !== (o10 = a10.exec(t11)); ) {
          var c10 = o10[1].trim(), u10 = null != (n10 = null != (r10 = null != (e11 = o10[2]) ? e11 : o10[3]) ? r10 : o10[4]) ? n10 : "";
          i10.push([c10, u10]);
        }
        return i10;
      }, t10;
    })(), fY = (function() {
      function t10() {
      }
      return t10.prototype.decompose = function(t11, e10) {
        var r10 = this;
        void 0 === e10 && (e10 = "");
        var n10 = [], o10 = 0;
        return Array.isArray(t11) ? t11.forEach(function(t12, i10) {
          var a10 = e10 ? e10 + "." + i10 : String(i10);
          if (null !== t12 && "object" == typeof t12) {
            var c10 = r10.decompose(t12, a10);
            n10.push.apply(n10, c10);
          } else "string" === fB(t12) && t12.length > 30 ? fG(t12, 30).forEach(function(t13) {
            n10.push({ type: "array-item", key: a10, value: t13, position: o10++ });
          }) : n10.push({ type: "array-item", key: a10, value: t12, position: o10++ });
        }) : null !== t11 && "object" == typeof t11 && Object.keys(t11).forEach(function(i10) {
          var a10 = e10 ? e10 + "." + i10 : i10, c10 = t11[i10];
          if (null !== c10 && "object" == typeof c10) {
            var u10 = r10.decompose(c10, a10);
            n10.push.apply(n10, u10);
          } else "string" === fB(c10) && c10.length > 30 ? fG(c10, 30).forEach(function(t12) {
            n10.push({ type: "object-property", key: a10, value: t12, name: i10, position: o10++ });
          }) : n10.push({ type: "object-property", key: a10, value: c10, name: i10, position: o10++ });
        }), n10;
      }, t10;
    })();
    function fJ(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    var fX = (function() {
      function t10() {
      }
      return t10.prototype.recompose = function(t11, e10) {
        for (var r10, n10 = "", o10 = (function(t12, e11) {
          var r11 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
          if (r11) return (r11 = r11.call(t12)).next.bind(r11);
          if (Array.isArray(t12) || (r11 = (function(t13, e12) {
            if (t13) {
              if ("string" == typeof t13) return fJ(t13, void 0);
              var r12 = Object.prototype.toString.call(t13).slice(8, -1);
              if ("Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12) return Array.from(t13);
              if ("Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12)) return fJ(t13, e12);
            }
          })(t12))) {
            r11 && (t12 = r11);
            var n11 = 0;
            return function() {
              return n11 >= t12.length ? { done: true } : { done: false, value: t12[n11++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(t11); !(r10 = o10()).done; ) {
          var i10 = r10.value;
          switch (i10.type) {
            case "tagStart":
              n10 += "<" + i10.name;
              break;
            case "attribute":
              n10 += " " + i10.key + '="' + i10.redactedValue + '"';
              break;
            case "tagStartClose":
              n10 += ">";
              break;
            case "text":
              n10 += i10.redactedValue;
              break;
            case "tagEnd":
              n10 += "</" + i10.name + ">";
          }
        }
        return n10;
      }, t10;
    })(), fz = (function() {
      function t10() {
      }
      return t10.prototype.recompose = function(t11, e10) {
        var r10;
        return r10 = Array.isArray(e10) ? [] : {}, 0 === t11.length || t11.forEach(function(t12) {
          var e11 = t12.key, n10 = t12.redactedValue, o10 = t12.type;
          if (e11) {
            var i10 = e11.split("."), a10 = r10;
            i10.forEach(function(t13, e12) {
              var r11 = e12 === i10.length - 1, c10 = i10[e12 + 1], u10 = "array-item" === o10 || !r11 && void 0 !== c10 && !isNaN(Number(c10));
              void 0 === a10[t13] && (a10[t13] = u10 ? [] : {}), r11 ? a10[t13] && "string" == typeof a10[t13] ? a10[t13] += n10 : a10[t13] = n10 : a10 = a10[t13];
            });
          }
        }), r10;
      }, t10;
    })();
    function fQ() {
      fQ = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    var fZ = function(t10, e10, r10, n10) {
      return new (r10 || (r10 = Promise))(function(o10, i10) {
        function a10(t11) {
          try {
            u10(n10.next(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function c10(t11) {
          try {
            u10(n10.throw(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function u10(t11) {
          var e11;
          t11.done ? o10(t11.value) : ((e11 = t11.value) instanceof r10 ? e11 : new r10(function(t12) {
            t12(e11);
          })).then(a10, c10);
        }
        u10((n10 = n10.apply(t10, e10 || [])).next());
      });
    }, f$ = (function() {
      function t10(t11) {
        this.matcher = t11;
      }
      var e10 = t10.prototype;
      return e10.redactSync = function(t11, e11) {
        var r10 = this, n10 = fK(this.matcher.match(t11));
        return e11((function(t12, e12, r11) {
          if (!e12 || 0 === e12.length) return t12;
          for (var n11, o10 = "", i10 = 0, a10 = fj(e12); !(n11 = a10()).done; ) {
            var c10 = n11.value;
            c10.start > i10 && (o10 += t12.slice(i10, c10.start)), o10 += r11(c10), i10 = c10.end;
          }
          return i10 < t12.length && (o10 += t12.slice(i10)), o10;
        })(t11, n10, function(t12) {
          return r10.processMatchSync(t12.value);
        }));
      }, e10.redactAsync = function(t11, e11) {
        return fZ(this, void 0, void 0, fQ().mark(function r10() {
          var n10, o10, i10 = this;
          return fQ().wrap(function(r11) {
            for (; ; ) switch (r11.prev = r11.next) {
              case 0:
                return n10 = fK(this.matcher.match(t11)), r11.next = 3, (function(t12, e12, r12) {
                  return fU(this, void 0, void 0, fM().mark(function n11() {
                    var o11, i11, a10, c10, u10, s10;
                    return fM().wrap(function(n12) {
                      for (; ; ) switch (n12.prev = n12.next) {
                        case 0:
                          if (!(!e12 || 0 === e12.length)) {
                            n12.next = 2;
                            break;
                          }
                          return n12.abrupt("return", t12);
                        case 2:
                          o11 = "", i11 = 0, a10 = fj(e12);
                        case 5:
                          if ((c10 = a10()).done) {
                            n12.next = 15;
                            break;
                          }
                          return (u10 = c10.value).start > i11 && (o11 += t12.slice(i11, u10.start)), n12.next = 10, r12(u10);
                        case 10:
                          s10 = n12.sent, o11 += s10, i11 = u10.end;
                        case 13:
                          n12.next = 5;
                          break;
                        case 15:
                          return i11 < t12.length && (o11 += t12.slice(i11)), n12.abrupt("return", o11);
                        case 17:
                        case "end":
                          return n12.stop();
                      }
                    }, n11);
                  }));
                })(t11, n10, function(t12) {
                  return fZ(i10, void 0, void 0, fQ().mark(function e12() {
                    return fQ().wrap(function(e13) {
                      for (; ; ) switch (e13.prev = e13.next) {
                        case 0:
                          return e13.next = 2, this.processMatchAsync(t12.value);
                        case 2:
                          return e13.abrupt("return", e13.sent);
                        case 3:
                        case "end":
                          return e13.stop();
                      }
                    }, e12, this);
                  }));
                });
              case 3:
                return o10 = r11.sent, r11.next = 6, e11(o10);
              case 6:
                return r11.abrupt("return", r11.sent);
              case 7:
              case "end":
                return r11.stop();
            }
          }, r10, this);
        }));
      }, t10;
    })();
    function f0() {
      f0 = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function f1(t10, e10) {
      return (f1 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var f2 = (function(t10) {
      function e10(e11, r11) {
        var n10;
        return void 0 === r11 && (r11 = uP.DEFAULT), (n10 = t10.call(this, e11) || this).tag = r11, n10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, f1(e10, t10);
      var r10 = e10.prototype;
      return r10.processMatchSync = function() {
        return fq(this.tag);
      }, r10.processMatchAsync = function() {
        var t11, e11, r11, n10;
        return t11 = this, e11 = void 0, r11 = void 0, n10 = f0().mark(function t12() {
          return f0().wrap(function(t13) {
            for (; ; ) switch (t13.prev = t13.next) {
              case 0:
                return t13.abrupt("return", fq(this.tag));
              case 1:
              case "end":
                return t13.stop();
            }
          }, t12, this);
        }), new (r11 || (r11 = Promise))(function(o10, i10) {
          function a10(t12) {
            try {
              u10(n10.next(t12));
            } catch (t13) {
              i10(t13);
            }
          }
          function c10(t12) {
            try {
              u10(n10.throw(t12));
            } catch (t13) {
              i10(t13);
            }
          }
          function u10(t12) {
            var e12;
            t12.done ? o10(t12.value) : ((e12 = t12.value) instanceof r11 ? e12 : new r11(function(t13) {
              t13(e12);
            })).then(a10, c10);
          }
          u10((n10 = n10.apply(t11, e11 || [])).next());
        });
      }, e10;
    })(f$);
    function f3() {
      f3 = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    function f6(t10, e10) {
      return (f6 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var f5 = (function(t10) {
      function e10(e11, r11, n10) {
        var o10;
        return (o10 = t10.call(this, e11) || this).hashSync = r11, o10.hashAsync = n10, o10;
      }
      e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, f6(e10, t10);
      var r10 = e10.prototype;
      return r10.processMatchSync = function(t11) {
        return this.hashSync(t11);
      }, r10.processMatchAsync = function(t11) {
        var e11, r11, n10, o10;
        return e11 = this, r11 = void 0, n10 = void 0, o10 = f3().mark(function e12() {
          return f3().wrap(function(e13) {
            for (; ; ) switch (e13.prev = e13.next) {
              case 0:
                return e13.abrupt("return", this.hashAsync ? this.hashAsync(t11) : (function(t12) {
                  return fU(this, void 0, void 0, fM().mark(function e14() {
                    var r12, n11;
                    return fM().wrap(function(e15) {
                      for (; ; ) switch (e15.prev = e15.next) {
                        case 0:
                          return r12 = new TextEncoder().encode(t12), e15.next = 4, crypto.subtle.digest("SHA-256", r12);
                        case 4:
                          return n11 = Array.from(new Uint8Array(e15.sent)).map(function(t13) {
                            return t13.toString(16).padStart(2, "0");
                          }).join(""), e15.abrupt("return", n11);
                        case 8:
                        case "end":
                          return e15.stop();
                      }
                    }, e14);
                  }));
                })(t11));
              case 1:
              case "end":
                return e13.stop();
            }
          }, e12, this);
        }), new (n10 || (n10 = Promise))(function(t12, i10) {
          function a10(t13) {
            try {
              u10(o10.next(t13));
            } catch (t14) {
              i10(t14);
            }
          }
          function c10(t13) {
            try {
              u10(o10.throw(t13));
            } catch (t14) {
              i10(t14);
            }
          }
          function u10(e12) {
            var r12;
            e12.done ? t12(e12.value) : ((r12 = e12.value) instanceof n10 ? r12 : new n10(function(t13) {
              t13(r12);
            })).then(a10, c10);
          }
          u10((o10 = o10.apply(e11, r11 || [])).next());
        });
      }, e10;
    })(f$);
    function f8(t10, e10) {
      (null == e10 || e10 > t10.length) && (e10 = t10.length);
      for (var r10 = 0, n10 = Array(e10); r10 < e10; r10++) n10[r10] = t10[r10];
      return n10;
    }
    function f4(t10, e10) {
      return (f4 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
        return t11.__proto__ = e11, t11;
      })(t10, e10);
    }
    var f9 = (function(t10) {
      function e10(e11) {
        var r10, n10, o10 = t10.call(this) || this;
        return o10.patterns = [].concat((null != (r10 = null == e11 ? void 0 : e11.keywords) ? r10 : []).map(function(t11) {
          return RegExp(t11.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
        }), null != (n10 = null == e11 ? void 0 : e11.regexArray) ? n10 : []), o10;
      }
      return e10.prototype = Object._ttq_create(t10.prototype), e10.prototype.constructor = e10, f4(e10, t10), e10.prototype.match = function(t11) {
        if (!t11) return [];
        for (var r10, n10 = [], o10 = (function(t12, e11) {
          var r11 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
          if (r11) return (r11 = r11.call(t12)).next.bind(r11);
          if (Array.isArray(t12) || (r11 = (function(t13, e12) {
            if (t13) {
              if ("string" == typeof t13) return f8(t13, void 0);
              var r12 = Object.prototype.toString.call(t13).slice(8, -1);
              if ("Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12) return Array.from(t13);
              if ("Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12)) return f8(t13, e12);
            }
          })(t12))) {
            r11 && (t12 = r11);
            var n11 = 0;
            return function() {
              return n11 >= t12.length ? { done: true } : { done: false, value: t12[n11++] };
            };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        })(this.patterns); !(r10 = o10()).done; ) {
          var i10 = r10.value;
          try {
            i10.lastIndex = 0;
          } catch (t12) {
          }
          for (var a10 = void 0, c10 = 0; null !== (a10 = i10.exec(t11)) && c10++ < e10.MAX_LOOP_COUNT && a10[0] && (n10.push({ start: a10.index, end: a10.index + a10[0].length, value: a10[0] }), i10.global); ) ;
        }
        return n10;
      }, e10;
    })(function() {
    });
    function f7() {
      f7 = function() {
        return t10;
      };
      var t10 = {}, e10 = Object.prototype, r10 = e10.hasOwnProperty, n10 = Object.defineProperty || function(t11, e11, r11) {
        t11[e11] = r11.value;
      }, o10 = "function" == typeof Symbol ? Symbol : {}, i10 = o10.iterator || "@@iterator", a10 = o10.asyncIterator || "@@asyncIterator", c10 = o10.toStringTag || "@@toStringTag";
      function u10(t11, e11, r11) {
        return Object.defineProperty(t11, e11, { value: r11, enumerable: true, configurable: true, writable: true }), t11[e11];
      }
      try {
        u10({}, "");
      } catch (t11) {
        u10 = function(t12, e11, r11) {
          return t12[e11] = r11;
        };
      }
      function s10(t11, e11, r11, o11) {
        var i11, a11, c11, u11, s11 = Object._ttq_create((e11 && e11.prototype instanceof h2 ? e11 : h2).prototype);
        return n10(s11, "_invoke", { value: (i11 = t11, a11 = r11, c11 = new O2(o11 || []), u11 = "suspendedStart", function(t12, e12) {
          if ("executing" === u11) throw Error("Generator is already running");
          if ("completed" === u11) {
            if ("throw" === t12) throw e12;
            return T2();
          }
          for (c11.method = t12, c11.arg = e12; ; ) {
            var r12 = c11.delegate;
            if (r12) {
              var n11 = (function t13(e13, r13) {
                var n12 = r13.method, o13 = e13.iterator[n12];
                if (void 0 === o13) return r13.delegate = null, "throw" === n12 && e13.iterator.return && (r13.method = "return", r13.arg = void 0, t13(e13, r13), "throw" === r13.method) || "return" !== n12 && (r13.method = "throw", r13.arg = TypeError("The iterator does not provide a '" + n12 + "' method")), f10;
                var i12 = l10(o13, e13.iterator, r13.arg);
                if ("throw" === i12.type) return r13.method = "throw", r13.arg = i12.arg, r13.delegate = null, f10;
                var a12 = i12.arg;
                return a12 ? a12.done ? (r13[e13.resultName] = a12.value, r13.next = e13.nextLoc, "return" !== r13.method && (r13.method = "next", r13.arg = void 0), r13.delegate = null, f10) : a12 : (r13.method = "throw", r13.arg = TypeError("iterator result is not an object"), r13.delegate = null, f10);
              })(r12, c11);
              if (n11) {
                if (n11 === f10) continue;
                return n11;
              }
            }
            if ("next" === c11.method) c11.sent = c11._sent = c11.arg;
            else if ("throw" === c11.method) {
              if ("suspendedStart" === u11) throw u11 = "completed", c11.arg;
              c11.dispatchException(c11.arg);
            } else "return" === c11.method && c11.abrupt("return", c11.arg);
            u11 = "executing";
            var o12 = l10(i11, a11, c11);
            if ("normal" === o12.type) {
              if (u11 = c11.done ? "completed" : "suspendedYield", o12.arg === f10) continue;
              return { value: o12.arg, done: c11.done };
            }
            "throw" === o12.type && (u11 = "completed", c11.method = "throw", c11.arg = o12.arg);
          }
        }) }), s11;
      }
      function l10(t11, e11, r11) {
        try {
          return { type: "normal", arg: t11.call(e11, r11) };
        } catch (t12) {
          return { type: "throw", arg: t12 };
        }
      }
      t10.wrap = s10;
      var f10 = {};
      function h2() {
      }
      function p2() {
      }
      function d2() {
      }
      var v2 = {};
      u10(v2, i10, function() {
        return this;
      });
      var _2 = Object.getPrototypeOf, m2 = _2 && _2(_2(I2([])));
      m2 && m2 !== e10 && r10.call(m2, i10) && (v2 = m2);
      var g2 = d2.prototype = h2.prototype = Object._ttq_create(v2);
      function y2(t11) {
        ["next", "throw", "return"].forEach(function(e11) {
          u10(t11, e11, function(t12) {
            return this._invoke(e11, t12);
          });
        });
      }
      function E2(t11, e11) {
        var o11;
        n10(this, "_invoke", { value: function(n11, i11) {
          function a11() {
            return new e11(function(o12, a12) {
              !(function n12(o13, i12, a13, c11) {
                var u11 = l10(t11[o13], t11, i12);
                if ("throw" !== u11.type) {
                  var s11 = u11.arg, f11 = s11.value;
                  return f11 && "object" == typeof f11 && r10.call(f11, "__await") ? e11.resolve(f11.__await).then(function(t12) {
                    n12("next", t12, a13, c11);
                  }, function(t12) {
                    n12("throw", t12, a13, c11);
                  }) : e11.resolve(f11).then(function(t12) {
                    s11.value = t12, a13(s11);
                  }, function(t12) {
                    return n12("throw", t12, a13, c11);
                  });
                }
                c11(u11.arg);
              })(n11, i11, o12, a12);
            });
          }
          return o11 = o11 ? o11.then(a11, a11) : a11();
        } });
      }
      function b2(t11) {
        var e11 = { tryLoc: t11[0] };
        1 in t11 && (e11.catchLoc = t11[1]), 2 in t11 && (e11.finallyLoc = t11[2], e11.afterLoc = t11[3]), this.tryEntries.push(e11);
      }
      function w2(t11) {
        var e11 = t11.completion || {};
        e11.type = "normal", delete e11.arg, t11.completion = e11;
      }
      function O2(t11) {
        this.tryEntries = [{ tryLoc: "root" }], t11.forEach(b2, this), this.reset(true);
      }
      function I2(t11) {
        if (t11) {
          var e11 = t11[i10];
          if (e11) return e11.call(t11);
          if ("function" == typeof t11.next) return t11;
          if (!isNaN(t11.length)) {
            var n11 = -1, o11 = function e12() {
              for (; ++n11 < t11.length; ) if (r10.call(t11, n11)) return e12.value = t11[n11], e12.done = false, e12;
              return e12.value = void 0, e12.done = true, e12;
            };
            return o11.next = o11;
          }
        }
        return { next: T2 };
      }
      function T2() {
        return { value: void 0, done: true };
      }
      return p2.prototype = d2, n10(g2, "constructor", { value: d2, configurable: true }), n10(d2, "constructor", { value: p2, configurable: true }), p2.displayName = u10(d2, c10, "GeneratorFunction"), t10.isGeneratorFunction = function(t11) {
        var e11 = "function" == typeof t11 && t11.constructor;
        return !!e11 && (e11 === p2 || "GeneratorFunction" === (e11.displayName || e11.name));
      }, t10.mark = function(t11) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t11, d2) : (t11.__proto__ = d2, u10(t11, c10, "GeneratorFunction")), t11.prototype = Object._ttq_create(g2), t11;
      }, t10.awrap = function(t11) {
        return { __await: t11 };
      }, y2(E2.prototype), u10(E2.prototype, a10, function() {
        return this;
      }), t10.AsyncIterator = E2, t10.async = function(e11, r11, n11, o11, i11) {
        void 0 === i11 && (i11 = Promise);
        var a11 = new E2(s10(e11, r11, n11, o11), i11);
        return t10.isGeneratorFunction(r11) ? a11 : a11.next().then(function(t11) {
          return t11.done ? t11.value : a11.next();
        });
      }, y2(g2), u10(g2, c10, "Generator"), u10(g2, i10, function() {
        return this;
      }), u10(g2, "toString", function() {
        return "[object Generator]";
      }), t10.keys = function(t11) {
        var e11 = Object(t11), r11 = [];
        for (var n11 in e11) r11.push(n11);
        return r11.reverse(), function t12() {
          for (; r11.length; ) {
            var n12 = r11.pop();
            if (n12 in e11) return t12.value = n12, t12.done = false, t12;
          }
          return t12.done = true, t12;
        };
      }, t10.values = I2, O2.prototype = { constructor: O2, reset: function(t11) {
        if (this.prev = 0, this.next = 0, this.sent = this._sent = void 0, this.done = false, this.delegate = null, this.method = "next", this.arg = void 0, this.tryEntries.forEach(w2), !t11) for (var e11 in this) "t" === e11.charAt(0) && r10.call(this, e11) && !isNaN(+e11.slice(1)) && (this[e11] = void 0);
      }, stop: function() {
        this.done = true;
        var t11 = this.tryEntries[0].completion;
        if ("throw" === t11.type) throw t11.arg;
        return this.rval;
      }, dispatchException: function(t11) {
        if (this.done) throw t11;
        var e11 = this;
        function n11(r11, n12) {
          return a11.type = "throw", a11.arg = t11, e11.next = r11, n12 && (e11.method = "next", e11.arg = void 0), !!n12;
        }
        for (var o11 = this.tryEntries.length - 1; o11 >= 0; --o11) {
          var i11 = this.tryEntries[o11], a11 = i11.completion;
          if ("root" === i11.tryLoc) return n11("end");
          if (i11.tryLoc <= this.prev) {
            var c11 = r10.call(i11, "catchLoc"), u11 = r10.call(i11, "finallyLoc");
            if (c11 && u11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            } else if (c11) {
              if (this.prev < i11.catchLoc) return n11(i11.catchLoc, true);
            } else {
              if (!u11) throw Error("try statement without catch or finally");
              if (this.prev < i11.finallyLoc) return n11(i11.finallyLoc);
            }
          }
        }
      }, abrupt: function(t11, e11) {
        for (var n11 = this.tryEntries.length - 1; n11 >= 0; --n11) {
          var o11 = this.tryEntries[n11];
          if (o11.tryLoc <= this.prev && r10.call(o11, "finallyLoc") && this.prev < o11.finallyLoc) {
            var i11 = o11;
            break;
          }
        }
        i11 && ("break" === t11 || "continue" === t11) && i11.tryLoc <= e11 && e11 <= i11.finallyLoc && (i11 = null);
        var a11 = i11 ? i11.completion : {};
        return a11.type = t11, a11.arg = e11, i11 ? (this.method = "next", this.next = i11.finallyLoc, f10) : this.complete(a11);
      }, complete: function(t11, e11) {
        if ("throw" === t11.type) throw t11.arg;
        return "break" === t11.type || "continue" === t11.type ? this.next = t11.arg : "return" === t11.type ? (this.rval = this.arg = t11.arg, this.method = "return", this.next = "end") : "normal" === t11.type && e11 && (this.next = e11), f10;
      }, finish: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.finallyLoc === t11) return this.complete(r11.completion, r11.afterLoc), w2(r11), f10;
        }
      }, catch: function(t11) {
        for (var e11 = this.tryEntries.length - 1; e11 >= 0; --e11) {
          var r11 = this.tryEntries[e11];
          if (r11.tryLoc === t11) {
            var n11 = r11.completion;
            if ("throw" === n11.type) {
              var o11 = n11.arg;
              w2(r11);
            }
            return o11;
          }
        }
        throw Error("illegal catch attempt");
      }, delegateYield: function(t11, e11, r11) {
        return this.delegate = { iterator: I2(t11), resultName: e11, nextLoc: r11 }, "next" === this.method && (this.arg = void 0), f10;
      } }, t10;
    }
    f9.MAX_LOOP_COUNT = 5;
    var ht = function(t10, e10, r10, n10) {
      return new (r10 || (r10 = Promise))(function(o10, i10) {
        function a10(t11) {
          try {
            u10(n10.next(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function c10(t11) {
          try {
            u10(n10.throw(t11));
          } catch (t12) {
            i10(t12);
          }
        }
        function u10(t11) {
          var e11;
          t11.done ? o10(t11.value) : ((e11 = t11.value) instanceof r10 ? e11 : new r10(function(t12) {
            t12(e11);
          })).then(a10, c10);
        }
        u10((n10 = n10.apply(t10, e10 || [])).next());
      });
    }, he = (function() {
      function t10() {
        this.pipelines = { replace: [], encrypt: [] }, this.htmlDecomposer = new fW(), this.elementDecomposer = new fY(), this.htmlRecomposer = new fX(), this.elementRecomposer = new fz();
      }
      var e10 = t10.prototype;
      return e10.registerReplaceRedactor = function(t11) {
        if ("function" != typeof t11.redactSync || "function" != typeof t11.redactAsync) throw Error("Redactor must implement redactSync and redactAsync");
        this.pipelines.replace.push(t11);
      }, e10.registerEncryptRedactor = function(t11) {
        if ("function" != typeof t11.redactSync || "function" != typeof t11.redactAsync) throw Error("Redactor must implement redactSync and redactAsync");
        this.pipelines.encrypt.push(t11);
      }, e10.createReplaceRedactor = function(t11) {
        var e11;
        return new f2(new f9({ keywords: null == t11 ? void 0 : t11.keywords, regexArray: null == t11 ? void 0 : t11.regexArray }), null != (e11 = null == t11 ? void 0 : t11.tag) ? e11 : uP.DEFAULT);
      }, e10.createEncryptionRedactor = function(t11, e11, r10) {
        return new f5(new f9({ keywords: null == t11 ? void 0 : t11.keywords, regexArray: null == t11 ? void 0 : t11.regexArray }), e11, r10);
      }, e10.dispatchSync = function(t11, e11, r10) {
        var n10 = this, o10 = t11[e11];
        if (!o10) return r10;
        var i10 = function(o11) {
          return void 0 === o11 && (o11 = r10), n10.dispatchSync(t11, e11 + 1, o11);
        };
        try {
          return o10.redactSync(r10, i10);
        } catch (t12) {
          return i10(r10);
        }
      }, e10.dispatchAsync = function(t11, e11, r10) {
        return ht(this, void 0, void 0, f7().mark(function n10() {
          var o10, i10, a10 = this;
          return f7().wrap(function(n11) {
            for (; ; ) switch (n11.prev = n11.next) {
              case 0:
                if (o10 = t11[e11]) {
                  n11.next = 3;
                  break;
                }
                return n11.abrupt("return", r10);
              case 3:
                return i10 = function(n12) {
                  return void 0 === n12 && (n12 = r10), ht(a10, void 0, void 0, f7().mark(function r11() {
                    return f7().wrap(function(r12) {
                      for (; ; ) switch (r12.prev = r12.next) {
                        case 0:
                          return r12.abrupt("return", this.dispatchAsync(t11, e11 + 1, n12));
                        case 1:
                        case "end":
                          return r12.stop();
                      }
                    }, r11, this);
                  }));
                }, n11.prev = 4, n11.next = 7, o10.redactAsync(r10, i10);
              case 7:
              case 14:
                return n11.abrupt("return", n11.sent);
              case 10:
                return n11.prev = 10, n11.t0 = n11.catch(4), n11.next = 14, i10(r10);
              case 15:
              case "end":
                return n11.stop();
            }
          }, n10, null, [[4, 10]]);
        }));
      }, e10.selectEngines = function(t11) {
        return "string" == typeof t11 ? { decomposer: this.htmlDecomposer, recomposer: this.htmlRecomposer } : { decomposer: this.elementDecomposer, recomposer: this.elementRecomposer };
      }, e10.processSync = function(t11, e11, r10) {
        var n10 = this;
        try {
          if ("string" != typeof t11 && "object" != typeof t11 || "object" == typeof t11 && null === t11) return { originalInput: t11, success: false, error: Error("Input must be string or object") };
          var o10 = this.selectEngines(t11), i10 = o10.decomposer, a10 = o10.recomposer, c10 = i10.decompose(t11), u10 = "encrypt" == e11 ? this.pipelines.encrypt : this.pipelines.replace, s10 = c10.map(function(t12) {
            if (r10 && t12.name && r10.has(t12.name)) return Object.assign(Object.assign({}, t12), { redactedValue: null != (e12 = t12.value) ? e12 : "" });
            if (null == (o11 = t12.type) ? void 0 : o11.includes("tag")) return Object.assign(Object.assign({}, t12), { redactedValue: "" });
            var e12, o11, i11, a11 = null != (i11 = t12.value) ? i11 : "", c11 = n10.dispatchSync(u10, 0, a11);
            return Object.assign(Object.assign({}, t12), { redactedValue: c11 });
          }), l10 = a10.recompose(s10, t11);
          return { originalInput: t11, success: true, redactedOutput: l10 };
        } catch (e12) {
          return { originalInput: t11, success: false, error: e12 };
        }
      }, e10.processAsync = function(t11, e11, r10) {
        return ht(this, void 0, void 0, f7().mark(function n10() {
          var o10, i10, a10, c10, u10, s10, l10, f10 = this;
          return f7().wrap(function(n11) {
            for (; ; ) switch (n11.prev = n11.next) {
              case 0:
                if (n11.prev = 0, ("string" == typeof t11 || "object" == typeof t11) && ("object" != typeof t11 || null !== t11)) {
                  n11.next = 3;
                  break;
                }
                return n11.abrupt("return", { originalInput: t11, success: false, error: Error("Input must be string or object") });
              case 3:
                return i10 = (o10 = this.selectEngines(t11)).decomposer, a10 = o10.recomposer, c10 = i10.decompose(t11), u10 = "encrypt" == e11 ? this.pipelines.encrypt : this.pipelines.replace, n11.next = 8, Promise.all(c10.map(function(t12) {
                  return ht(f10, void 0, void 0, f7().mark(function e12() {
                    var n12, o11, i11, a11, c11;
                    return f7().wrap(function(e13) {
                      for (; ; ) switch (e13.prev = e13.next) {
                        case 0:
                          if (!(r10 && t12.name && r10.has(t12.name))) {
                            e13.next = 2;
                            break;
                          }
                          return e13.abrupt("return", Object.assign(Object.assign({}, t12), { redactedValue: null != (n12 = t12.value) ? n12 : "" }));
                        case 2:
                          if (!(null == (o11 = t12.type) ? void 0 : o11.includes("tag"))) {
                            e13.next = 4;
                            break;
                          }
                          return e13.abrupt("return", Object.assign(Object.assign({}, t12), { redactedValue: "" }));
                        case 4:
                          return a11 = null != (i11 = t12.value) ? i11 : "", e13.next = 7, this.dispatchAsync(u10, 0, a11);
                        case 7:
                          return c11 = e13.sent, e13.abrupt("return", Object.assign(Object.assign({}, t12), { redactedValue: c11 }));
                        case 9:
                        case "end":
                          return e13.stop();
                      }
                    }, e12, this);
                  }));
                }));
              case 8:
                return s10 = n11.sent, l10 = a10.recompose(s10, t11), n11.abrupt("return", { originalInput: t11, success: true, redactedOutput: l10 });
              case 13:
                return n11.prev = 13, n11.t0 = n11.catch(0), n11.abrupt("return", { originalInput: t11, success: false, error: n11.t0 });
              case 16:
              case "end":
                return n11.stop();
            }
          }, n10, this, [[0, 13]]);
        }));
      }, t10;
    })(), hr = (function() {
      function t10() {
        this.name = "SensitiveRedactor", this.engine = new he();
      }
      var e10 = t10.prototype;
      return e10.registerReplaceRedactor = function(t11) {
        var e11 = this.engine.createReplaceRedactor(t11);
        return this.engine.registerReplaceRedactor(e11), this;
      }, e10.registerEncryptRedactor = function(t11, e11, r10) {
        var n10 = this.engine.createEncryptionRedactor(t11, e11, r10);
        return this.engine.registerEncryptRedactor(n10), this;
      }, e10.processSync = function(t11, e11, r10) {
        return void 0 === e11 && (e11 = "replace"), this.engine.processSync(t11, e11, r10);
      }, e10.processAsync = function(t11, e11, r10) {
        return void 0 === e11 && (e11 = "replace"), this.engine.processAsync(t11, e11, r10);
      }, t10;
    })(), hn = O(), ho = (null == hn ? void 0 : hn._container) || new ew(), hi = (null == hn ? void 0 : hn._container) ? uI.REBIND : uI.BIND;
    tF();
    var ha = ho[hi](g.ENV), hc = ho[hi](tj.SignalType);
    ho[hi](tj.ID), ho[hi](tj.Type), ho[hi](tj.Options), ho[hi](tj.Plugins), ho[hi](tj.Rules), ho[hi](tj.PixelRules), ho[hi](tj.Info);
    var hu = ho[hi](tj.WebLibraryInfo), hs = ho[hi](g.TTQ_GLOBAL_OPTIONS);
    try {
      if (!ho.get(g.TTQ_GLOBAL_OPTIONS)) throw Error("");
    } catch (t10) {
      hs.toConstantValue({});
    }
    function hl(t10, e10) {
      return !!(hn && hn._mounted && !hn.getPlugin(e10) && ho.isBound(t10));
    }
    var hf = function(t10, e10) {
      var r10 = tU();
      hu.toConstantValue({ name: "pixel.js", version: "2.2.1", options: void 0 }), ha.toConstantValue(e10), hc.toConstantValue(r10);
    }, hh = function(t10) {
      (null == t10 ? void 0 : t10._container) || (ho.bind(g.TTQ).to(ne).inSingletonScope(), ho.bind(g.CONTEXT).to(nu).inSingletonScope(), ho.bind(g.REPORTER).to(r2), ho.bind(g.TTQ_REPORTERS).toConstantValue([]), ho.bind(g.REPORT_SERVICE).to(nS).inSingletonScope(), ho.bind(g.AD_SERVICE).to(nL).inSingletonScope(), ho.bind(g.APP_SERVICE).to(nP).inSingletonScope(), ho.bind(g.BRIDGE_SERVICE).to(nF).inSingletonScope(), ho.bind(g.HTTP_SERVICE).to(nH).inSingletonScope(), ho.bind(tj.IsOnsitePage).toConstantValue({ value: false }), ho.bind(g.COOKIE_SERVICE).to(nB).inSingletonScope(), ho.bind(g.CONSENT_SERVICE).to(nY).inSingletonScope(), ho.bind(g.EVENT_EMITTER).to(rx).inSingletonScope(), ho.bind(g.INTER_ID_SERVICE).to(nz).inSingletonScope(), ho.bind(g.SENSITIVE_REDACTOR).to(hr).inSingletonScope()), t10 && !t10._container && (t10._container = ho);
    }, hp = function() {
      lQ.forEach(function(t10) {
        var e10 = t10.to, r10 = t10.name, n10 = void 0 === r10 ? "" : r10, o10 = t10.required, i10 = t10.identifier;
        (void 0 !== o10 && o10 || P(n10)) && !ho.isBound(i10) && ho.bind(i10).to(e10).inSingletonScope(), hl(i10, n10) && hn.usePlugin(ho.get(i10));
      });
    }, hd = function() {
      fD.forEach(function(t10) {
        var e10 = t10.to, r10 = t10.name, n10 = t10.identifier;
        P(void 0 === r10 ? "" : r10) && !ho.isBound(n10) && ho.bind(n10).to(e10).inSingletonScope();
      });
    }, hv = function(t10, e10, r10) {
      try {
        if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var n10 = { taskName: window.ttq._pf_tn, functionName: "initAllModule", start: performance.now() };
      } catch (t11) {
      }
      hf(t10, r10), ed(e10, t10), hd(), hh(t10), hp(), fv(e10, t10);
      try {
        window.ttq && window.ttq._ppf && (n10.end = performance.now(), window.ttq._ppf.push(n10));
      } catch (t11) {
      }
    }, h_ = function() {
      try {
        var t10 = ho.get(g.MONITOR_PLUGIN);
        if (t10) return t10;
        return null;
      } catch (t11) {
        return null;
      }
    }, hm = function() {
      try {
        ho.get(g.EVENT_EMITTER);
      } catch (t10) {
        j(ue.CUSTOM_ERROR, t10, { custom_name: "emitterFactory" });
      }
    }, hg = function() {
      try {
        ho.get(g.SENSITIVE_REDACTOR);
      } catch (t10) {
        j(ue.CUSTOM_ERROR, t10, { custom_name: "sensitiveRedactorFactory" });
      }
    }, hy = function() {
      try {
        ho.isBound(g.INTERACTION_OBSERVER) && ho.get(g.INTERACTION_OBSERVER);
      } catch (t10) {
        j(ue.CUSTOM_ERROR, t10, { custom_name: "interactionObserverFactory" });
      }
    }, hE = function() {
      hm(), hy(), hg();
    }, hb = function(t10) {
      if (!t10 || "object" != typeof t10 || Array.isArray(t10)) return false;
      var e10 = t10.kind;
      return "string" == typeof e10 && 0 === e10.indexOf("blueprint/");
    }, hw = function(t10) {
      var e10 = [], r10 = [];
      return Array.isArray(t10) && t10.forEach(function(t11) {
        (hb(t11) ? e10 : r10).push(t11);
      }), { blueprintItems: e10, legacyRules: r10 };
    }, hO = function(t10) {
      var e10 = this.constructor;
      return this.then(function(r10) {
        return e10.resolve(t10()).then(function() {
          return r10;
        });
      }, function(r10) {
        return e10.resolve(t10()).then(function() {
          return e10.reject(r10);
        });
      });
    }, hI = function(t10) {
      return new this(function(e10, r10) {
        if (!(t10 && void 0 !== t10.length)) return r10(TypeError(typeof t10 + " " + t10 + " is not iterable(cannot read property Symbol(Symbol.iterator))"));
        var n10 = Array.prototype.slice.call(t10);
        if (0 === n10.length) return e10([]);
        for (var o10 = n10.length, i10 = 0; i10 < n10.length; i10++) !(function t11(r11, i11) {
          if (i11 && ("object" == typeof i11 || "function" == typeof i11)) {
            var a10 = i11.then;
            if ("function" == typeof a10) return void a10.call(i11, function(e11) {
              t11(r11, e11);
            }, function(t12) {
              n10[r11] = { status: "rejected", reason: t12 }, 0 == --o10 && e10(n10);
            });
          }
          n10[r11] = { status: "fulfilled", value: i11 }, 0 == --o10 && e10(n10);
        })(i10, n10[i10]);
      });
    };
    function hT(t10, e10) {
      this.name = "AggregateError", this.errors = t10, this.message = e10 || "";
    }
    hT.prototype = Error.prototype;
    var hS = function(t10) {
      var e10 = this;
      return new e10(function(r10, n10) {
        if (!(t10 && void 0 !== t10.length)) return n10(TypeError("Promise.any accepts an array"));
        var o10 = Array.prototype.slice.call(t10);
        if (0 === o10.length) return n10();
        for (var i10 = [], a10 = 0; a10 < o10.length; a10++) try {
          e10.resolve(o10[a10]).then(r10).catch(function(t11) {
            i10.push(t11), i10.length === o10.length && n10(new hT(i10, "All promises were rejected"));
          });
        } catch (t11) {
          n10(t11);
        }
      });
    }, hR = setTimeout;
    function hN(t10) {
      return !!(t10 && void 0 !== t10.length);
    }
    function hL() {
    }
    function hA(t10) {
      if (!(this instanceof hA)) throw TypeError("Promises must be constructed via new");
      if ("function" != typeof t10) throw TypeError("not a function");
      this._state = 0, this._handled = false, this._value = void 0, this._deferreds = [], hM(t10, this);
    }
    function hx(t10, e10) {
      for (; 3 === t10._state; ) t10 = t10._value;
      if (0 === t10._state) return void t10._deferreds.push(e10);
      t10._handled = true, hA._immediateFn(function() {
        var r10, n10 = 1 === t10._state ? e10.onFulfilled : e10.onRejected;
        if (null === n10) return void (1 === t10._state ? hP : hC)(e10.promise, t10._value);
        try {
          r10 = n10(t10._value);
        } catch (t11) {
          hC(e10.promise, t11);
          return;
        }
        hP(e10.promise, r10);
      });
    }
    function hP(t10, e10) {
      try {
        if (e10 === t10) throw TypeError("A promise cannot be resolved with itself.");
        if (e10 && ("object" == typeof e10 || "function" == typeof e10)) {
          var r10 = e10.then;
          if (e10 instanceof hA) {
            t10._state = 3, t10._value = e10, hk(t10);
            return;
          }
          if ("function" == typeof r10) return void hM(function() {
            r10.apply(e10, arguments);
          }, t10);
        }
        t10._state = 1, t10._value = e10, hk(t10);
      } catch (e11) {
        hC(t10, e11);
      }
    }
    function hC(t10, e10) {
      t10._state = 2, t10._value = e10, hk(t10);
    }
    function hk(t10) {
      2 === t10._state && 0 === t10._deferreds.length && hA._immediateFn(function() {
        t10._handled || hA._unhandledRejectionFn(t10._value);
      });
      for (var e10 = 0, r10 = t10._deferreds.length; e10 < r10; e10++) hx(t10, t10._deferreds[e10]);
      t10._deferreds = null;
    }
    function hD(t10, e10, r10) {
      this.onFulfilled = "function" == typeof t10 ? t10 : null, this.onRejected = "function" == typeof e10 ? e10 : null, this.promise = r10;
    }
    function hM(t10, e10) {
      var r10 = false;
      try {
        t10(function(t11) {
          r10 || (r10 = true, hP(e10, t11));
        }, function(t11) {
          r10 || (r10 = true, hC(e10, t11));
        });
      } catch (t11) {
        if (r10) return;
        r10 = true, hC(e10, t11);
      }
    }
    hA.prototype.catch = function(t10) {
      return this.then(null, t10);
    }, hA.prototype.then = function(t10, e10) {
      var r10 = new this.constructor(hL);
      return hx(this, new hD(t10, e10, r10)), r10;
    }, hA.prototype.finally = hO, hA.all = function(t10) {
      return new hA(function(e10, r10) {
        if (!hN(t10)) return r10(TypeError("Promise.all accepts an array"));
        var n10 = Array.prototype.slice.call(t10);
        if (0 === n10.length) return e10([]);
        for (var o10 = n10.length, i10 = 0; i10 < n10.length; i10++) !(function t11(i11, a10) {
          try {
            if (a10 && ("object" == typeof a10 || "function" == typeof a10)) {
              var c10 = a10.then;
              if ("function" == typeof c10) return void c10.call(a10, function(e11) {
                t11(i11, e11);
              }, r10);
            }
            n10[i11] = a10, 0 == --o10 && e10(n10);
          } catch (t12) {
            r10(t12);
          }
        })(i10, n10[i10]);
      });
    }, hA.any = hS, hA.allSettled = hI, hA.resolve = function(t10) {
      return t10 && "object" == typeof t10 && t10.constructor === hA ? t10 : new hA(function(e10) {
        e10(t10);
      });
    }, hA.reject = function(t10) {
      return new hA(function(e10, r10) {
        r10(t10);
      });
    }, hA.race = function(t10) {
      return new hA(function(e10, r10) {
        if (!hN(t10)) return r10(TypeError("Promise.race accepts an array"));
        for (var n10 = 0, o10 = t10.length; n10 < o10; n10++) hA.resolve(t10[n10]).then(e10, r10);
      });
    }, hA._immediateFn = "function" == typeof setImmediate && function(t10) {
      setImmediate(t10);
    } || function(t10) {
      hR(t10, 0);
    }, hA._unhandledRejectionFn = function(t10) {
    };
    var hj = (function() {
      if ("undefined" != typeof self) return self;
      if ("undefined" != typeof window) return window;
      if (void 0 !== r.g) return r.g;
      throw Error("unable to locate global object");
    })();
    "function" != typeof hj.Promise ? hj.Promise = hA : (hj.Promise.prototype.finally || (hj.Promise.prototype.finally = hO), hj.Promise.allSettled || (hj.Promise.allSettled = hI), hj.Promise.any || (hj.Promise.any = hS));
    var hF = w();
    try {
      !(function() {
        try {
          if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) {
            var t10, e10, r10 = { taskName: window.ttq._pf_tn || "init", functionName: window.ttq._pf_tn && "init", start: performance.now() };
            window.ttq._pf_tn || (window.ttq._pf_tn = "init");
          }
        } catch (t11) {
        }
        var n10 = U().pixelCode, o10 = O(), i10 = tF(), a10 = tU();
        if (hv(o10, ho, i10), P("Monitor")) {
          var c10 = h_();
          null == c10 || c10.info(ue.BEFORE_INIT, { pixelCode: n10, extJSON: { stack: tA(n10) } });
        }
        if (hE(), o10) {
          if (o10._mounted || (a9 = el(ho, i10, a10), window[hF] = eh(o10, a9)), o10._mounted) {
            M(ue.HANDLE_CACHE, { pixelCode: n10 }), e_(ho, o10);
            try {
              ho.get(tj.ID);
            } catch (e11) {
              M(ue.CUSTOM_INFO, { custom_name: "troubleshooting", custom_enum: "container_get_id_false", extJSON: { message: (null == o10 ? void 0 : o10.initialize) + "|" + (null == o10 ? void 0 : o10._mounted) + "|" + (null == (t10 = null == o10 ? void 0 : o10._i[n10]) ? void 0 : t10._init) } });
            }
            ho.get(g.TTQ).dispatch(uE.PATCH_END);
          } else o10.resetCookieExpires && o10.resetCookieExpires(), e_(ho, a9), ev(a9);
          var u10 = ho.get(tj.IsOnsitePage);
          u10.value = a10 === ud.ONSITE || o10.reporters.every(function(t11) {
            return t11.isOnsite();
          }), ho.rebind(tj.IsOnsitePage).toConstantValue(u10);
          try {
            if (window.ttq && !window.ttq._ppf && (window.ttq._ppf = []), window.ttq && window.ttq._ppf) var s10 = { taskName: window.ttq._pf_tn, functionName: "handlePixelRules", start: performance.now() };
          } catch (t11) {
          }
          o10.reporters.forEach(function(t11) {
            var e11, r11 = hw(t11.rules).legacyRules;
            (r11.length > 0 || (null == (e11 = t11.pixel_rules) ? void 0 : e11.length) > 0) && a7 && new a7(t11.getReporterId(), r11, t11.pixel_rules);
          });
          try {
            window.ttq && window.ttq._ppf && (s10.end = performance.now(), window.ttq._ppf.push(s10));
          } catch (t11) {
          }
          var l10 = ho.get(g.TTQ);
          null == (e10 = l10.blueprintRuntimePlugin) || e10.installRules(l10);
          try {
            window.ttq && window.ttq._ppf && (r10.end = performance.now(), window.ttq._ppf.push(r10), "init" === window.ttq._pf_tn && (window.ttq._pf_tn = ""));
          } catch (t11) {
          }
        }
      })();
    } catch (t10) {
      j(ue.INIT_ERROR, t10);
    }
  })();
})();
