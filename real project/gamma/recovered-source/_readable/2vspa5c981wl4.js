;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "df42f176-3500-0e98-2e7a-d47f3357a71d");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 241939, (t) => {
  "use strict";
  var e = t.i(189280), r = t.i(574476);
  function n(t2, n2) {
    t2.log("debug", "plugin", { plugin: n2.name });
    var i = (/* @__PURE__ */ new Date()).getTime(), o = n2[t2.event.type];
    return void 0 === o ? Promise.resolve(t2) : (function(t3) {
      return (0, e.W)(this, void 0, void 0, function() {
        return (0, e.t)(this, function(e2) {
          switch (e2.label) {
            case 0:
              return e2.trys.push([0, 2, , 3]), [4, t3()];
            case 1:
              return [2, e2.sent()];
            case 2:
              return [2, Promise.reject(e2.sent())];
            case 3:
              return [2];
          }
        });
      });
    })(function() {
      return o.apply(n2, [t2]);
    }).then(function(t3) {
      var e2 = (/* @__PURE__ */ new Date()).getTime() - i;
      return t3.stats.gauge("plugin_time", e2, ["plugin:".concat(n2.name)]), t3;
    }).catch(function(e2) {
      if (e2 instanceof r.a && "middleware_cancellation" === e2.type) throw e2;
      return e2 instanceof r.a ? t2.log("warn", e2.type, { plugin: n2.name, error: e2 }) : (t2.log("error", "plugin Error", { plugin: n2.name, error: e2 }), t2.stats.increment("plugin_error", 1, ["plugin:".concat(n2.name)])), e2;
    });
  }
  t.s(["R", 0, n, "B", 0, function(t2, e2) {
    return n(t2, e2).then(function(e3) {
      if (e3 instanceof r.W) return e3;
      t2.log("debug", "Context canceled"), t2.stats.increment("context_canceled"), t2.cancel(e3);
    });
  }]);
}, 43661, (t) => {
  "use strict";
  t.s(["f", 0, function() {
    var t2, e, r = false, n = new Promise(function(n2, i) {
      t2 = function() {
        for (var t3 = [], e2 = 0; e2 < arguments.length; e2++) t3[e2] = arguments[e2];
        r = true, n2.apply(void 0, t3);
      }, e = function() {
        for (var t3 = [], e2 = 0; e2 < arguments.length; e2++) t3[e2] = arguments[e2];
        r = true, i.apply(void 0, t3);
      };
    });
    return { resolve: t2, reject: e, promise: n, isSettled: function() {
      return r;
    } };
  }]);
}, 133097, 167425, 215493, 833692, 134285, 424074, 520834, 703753, (t) => {
  "use strict";
  var e, r = t.i(728975);
  function n() {
    return !(0, r.F)() || window.navigator.onLine;
  }
  t.s(["H", 0, function() {
    return !n();
  }, "c", 0, n], 133097);
  var i = t.i(189280), o = t.i(574476), s = t.i(909806), u = t.i(536893), a = function() {
    return "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : "u" > typeof window ? window : t.g;
  };
  t.s(["f", 0, a], 167425);
  var c = function() {
    for (var t2 = [], e2 = 0; e2 < arguments.length; e2++) t2[e2] = arguments[e2];
    var r2 = a();
    return (r2 && r2.fetch || u.default).apply(void 0, t2);
  };
  t.s(["f", 0, c], 215493);
  var p = "1.84.1";
  function l() {
    return "npm";
  }
  t.s(["f", 0, p], 833692), t.s(["f", 0, l], 134285);
  var f = "api.segment.io/v1";
  t.s(["f", 0, f], 424074);
  var d = function(t2, e2, r2) {
    var n2 = e2.reduce(function(t3, e3) {
      var r3 = e3.split(":"), n3 = r3[0], i2 = r3[1];
      return t3[n3] = i2, t3;
    }, {});
    return { type: "Counter", metric: t2, value: 1, tags: (0, i.u)((0, i.u)({}, n2), { library: "analytics.js", library_version: "web" === r2 ? "next-".concat(p) : "npm:next-".concat(p) }) };
  };
  function h(t2) {
    console.error("Error sending segment performance metrics", t2);
  }
  var y = (function() {
    function t2(t3) {
      var e2, r2, n2, i2, o2, s2 = this;
      if (this.host = null != (e2 = null == t3 ? void 0 : t3.host) ? e2 : f, this.sampleRate = null != (r2 = null == t3 ? void 0 : t3.sampleRate) ? r2 : 1, this.flushTimer = null != (n2 = null == t3 ? void 0 : t3.flushTimer) ? n2 : 3e4, this.maxQueueSize = null != (i2 = null == t3 ? void 0 : t3.maxQueueSize) ? i2 : 20, this.protocol = null != (o2 = null == t3 ? void 0 : t3.protocol) ? o2 : "https", this.queue = [], this.sampleRate > 0) {
        var u2 = false, a2 = function() {
          u2 || (u2 = true, s2.flush().catch(h), u2 = false, setTimeout(a2, s2.flushTimer));
        };
        a2();
      }
    }
    return t2.prototype.increment = function(t3, e2) {
      if (!(!t3.includes("analytics_js.") || 0 === e2.length || Math.random() > this.sampleRate) && !(this.queue.length >= this.maxQueueSize)) {
        var r2 = d(t3, e2, l());
        this.queue.push(r2), t3.includes("error") && this.flush().catch(h);
      }
    }, t2.prototype.flush = function() {
      return (0, i.W)(this, void 0, void 0, function() {
        var t3 = this;
        return (0, i.t)(this, function(e2) {
          switch (e2.label) {
            case 0:
              if (this.queue.length <= 0) return [2];
              return [4, this.send().catch(function(e3) {
                h(e3), t3.sampleRate = 0;
              })];
            case 1:
              return e2.sent(), [2];
          }
        });
      });
    }, t2.prototype.send = function() {
      return (0, i.W)(this, void 0, void 0, function() {
        var t3, e2;
        return (0, i.t)(this, function(r2) {
          return t3 = { series: this.queue }, this.queue = [], e2 = { "Content-Type": "text/plain" }, [2, c("".concat(this.protocol, "://").concat(this.host, "/m"), { headers: e2, body: JSON.stringify(t3), method: "POST" })];
        });
      });
    }, t2;
  })(), v = (function(t2) {
    function r2() {
      return null !== t2 && t2.apply(this, arguments) || this;
    }
    return (0, i.w)(r2, t2), r2.initRemoteMetrics = function(t3) {
      e = new y(t3);
    }, r2.prototype.increment = function(r3, n2, i2) {
      t2.prototype.increment.call(this, r3, n2, i2), null == e || e.increment(r3, null != i2 ? i2 : []);
    }, r2;
  })(s.K);
  t.s(["f", 0, v], 520834);
  var m = (function(t2) {
    function e2(e3, r2) {
      return t2.call(this, e3, r2, new v()) || this;
    }
    return (0, i.w)(e2, t2), e2.system = function() {
      return new this({ type: "track", event: "system" });
    }, e2;
  })(o.W);
  t.s(["f", 0, m], 703753);
}, 728975, (t) => {
  "use strict";
  function e() {
    return "u" > typeof window;
  }
  t.s(["F", 0, e, "l", 0, function() {
    return !e();
  }]);
}, 558296, (t) => {
  "use strict";
  t.s(["f", 0, function(t2, e) {
    var r = e.methodName, n = e.integrationName, i = e.type, o = e.didError;
    t2.stats.increment("analytics_js.integration.invoke".concat(void 0 !== o && o ? ".error" : ""), 1, ["method:".concat(r), "integration_name:".concat(n), "type:".concat(i)]);
  }]);
}, 38598, (t) => {
  "use strict";
  function e(t2) {
    return Array.prototype.slice.call(window.document.querySelectorAll("script")).find(function(e2) {
      return e2.src === t2;
    });
  }
  t.s(["q", 0, function(t2, r) {
    var n = e(t2);
    if (void 0 !== n) {
      var i = null == n ? void 0 : n.getAttribute("status");
      if ("loaded" === i) return Promise.resolve(n);
      if ("loading" === i) return new Promise(function(t3, e2) {
        n.addEventListener("load", function() {
          return t3(n);
        }), n.addEventListener("error", function(t4) {
          return e2(t4);
        });
      });
    }
    return new Promise(function(e2, n2) {
      var i2, o = window.document.createElement("script");
      o.type = "text/javascript", o.src = t2, o.async = true, o.setAttribute("status", "loading");
      for (var s = 0, u = Object.entries(null != r ? r : {}); s < u.length; s++) {
        var a = u[s], c = a[0], p = a[1];
        o.setAttribute(c, p);
      }
      o.onload = function() {
        o.onerror = o.onload = null, o.setAttribute("status", "loaded"), e2(o);
      }, o.onerror = function() {
        o.onerror = o.onload = null, o.setAttribute("status", "error"), n2(Error("Failed to load ".concat(t2)));
      };
      var l = window.document.querySelector("script");
      l ? null == (i2 = l.parentElement) || i2.insertBefore(o, l) : window.document.head.appendChild(o);
    });
  }, "l", 0, function(t2) {
    var r = e(t2);
    return void 0 !== r && r.remove(), Promise.resolve();
  }]);
}, 869385, (t) => {
  "use strict";
  var e = t.i(189280);
  t.s(["f", 0, function(t2, r) {
    var n, i = Object.entries(null != (n = r.integrations) ? n : {}).reduce(function(t3, r2) {
      var n2, i2, o = r2[0], s = r2[1];
      return "object" == typeof s ? (0, e.u)((0, e.u)({}, t3), ((n2 = {})[o] = s, n2)) : (0, e.u)((0, e.u)({}, t3), ((i2 = {})[o] = {}, i2));
    }, {});
    return Object.entries(t2.integrations).reduce(function(t3, r2) {
      var n2, o = r2[0], s = r2[1];
      return (0, e.u)((0, e.u)({}, t3), ((n2 = {})[o] = (0, e.u)((0, e.u)({}, s), i[o]), n2));
    }, {});
  }]);
}, 853598, (t) => {
  "use strict";
  var e = t.i(189280);
  t.s(["f", 0, function(t2, r) {
    return (0, e.W)(void 0, void 0, void 0, function() {
      var n;
      return (0, e.t)(this, function(i) {
        return [2, (n = function(i2) {
          return (0, e.W)(void 0, void 0, void 0, function() {
            var o;
            return (0, e.t)(this, function(e2) {
              switch (e2.label) {
                case 0:
                  if (!t2(i2)) return [3, 2];
                  return o = n, [4, r()];
                case 1:
                  return [2, o.apply(void 0, [e2.sent()])];
                case 2:
                  return [2];
              }
            });
          });
        })(void 0)];
      });
    });
  }]);
}, 733647, 822601, (t) => {
  "use strict";
  var e, r = "analytics";
  function n() {
    return window[r];
  }
  t.s(["k", 0, n, "s", 0, function(t2) {
    window[r] = t2;
  }, "F", 0, function(t2) {
    r = t2;
  }], 822601);
  var i = /(https:\/\/.*)\/analytics\.js\/v1\/(?:.*?)\/(?:platform|analytics.*)?/, o = function() {
    var t2;
    return Array.prototype.slice.call(document.querySelectorAll("script")).forEach(function(e2) {
      var r2, n2 = null != (r2 = e2.getAttribute("src")) ? r2 : "", o2 = i.exec(n2);
      o2 && o2[1] && (t2 = o2[1]);
    }), t2;
  }, s = function() {
    var t2;
    return null != e ? e : null == (t2 = n()) ? void 0 : t2._cdn;
  }, u = function() {
    var t2 = s();
    if (t2) return t2;
    var e2 = o();
    return e2 || "https://cdn.segment.com";
  };
  t.s(["_", 0, u, "P", 0, function() {
    var t2 = u();
    return "".concat(t2, "/next-integrations");
  }, "O", 0, function(t2) {
    var r2 = n();
    r2 && (r2._cdn = t2), e = t2;
  }], 733647);
}, 69717, 809503, 860589, (t) => {
  "use strict";
  var e = t.i(189280), r = (function() {
    function t2(t3) {
      var e2;
      this.callbacks = {}, this.warned = false, this.maxListeners = null != (e2 = null == t3 ? void 0 : t3.maxListeners) ? e2 : 10;
    }
    return t2.prototype.warnIfPossibleMemoryLeak = function(t3) {
      !this.warned && this.maxListeners && this.callbacks[t3].length > this.maxListeners && (console.warn("Event Emitter: Possible memory leak detected; ".concat(String(t3), " has exceeded ").concat(this.maxListeners, " listeners.")), this.warned = true);
    }, t2.prototype.on = function(t3, e2) {
      return this.callbacks[t3] ? (this.callbacks[t3].push(e2), this.warnIfPossibleMemoryLeak(t3)) : this.callbacks[t3] = [e2], this;
    }, t2.prototype.once = function(t3, e2) {
      var r2 = this, n2 = function() {
        for (var i2 = [], o2 = 0; o2 < arguments.length; o2++) i2[o2] = arguments[o2];
        r2.off(t3, n2), e2.apply(r2, i2);
      };
      return this.on(t3, n2), this;
    }, t2.prototype.off = function(t3, e2) {
      var r2, n2 = (null != (r2 = this.callbacks[t3]) ? r2 : []).filter(function(t4) {
        return t4 !== e2;
      });
      return this.callbacks[t3] = n2, this;
    }, t2.prototype.emit = function(t3) {
      for (var e2, r2 = this, n2 = [], i2 = 1; i2 < arguments.length; i2++) n2[i2 - 1] = arguments[i2];
      return (null != (e2 = this.callbacks[t3]) ? e2 : []).forEach(function(t4) {
        t4.apply(r2, n2);
      }), this;
    }, t2;
  })();
  t.s(["f", 0, r], 809503);
  var n = "onRemoveFromFuture", i = (function(t2) {
    function r2(e2, r3, n2) {
      var i2 = t2.call(this) || this;
      return i2.future = [], i2.maxAttempts = e2, i2.queue = r3, i2.seen = null != n2 ? n2 : {}, i2;
    }
    return (0, e.w)(r2, t2), r2.prototype.push = function() {
      for (var t3 = this, e2 = [], r3 = 0; r3 < arguments.length; r3++) e2[r3] = arguments[r3];
      var n2 = e2.map(function(e3) {
        return !(t3.updateAttempts(e3) > t3.maxAttempts || t3.includes(e3)) && (t3.queue.push(e3), true);
      });
      return this.queue = this.queue.sort(function(e3, r4) {
        return t3.getAttempts(e3) - t3.getAttempts(r4);
      }), n2;
    }, r2.prototype.pushWithBackoff = function(t3, e2) {
      if (void 0 === e2 && (e2 = 0), 0 == e2 && 0 === this.getAttempts(t3)) return this.push(t3)[0];
      var r3, n2, i2, o2, s2, u2 = (r3 = { attempt: this.getAttempts(t3) }, n2 = Math.random() + 1, i2 = r3.minTimeout, o2 = r3.factor, Math.min(n2 * (void 0 === i2 ? 500 : i2) * Math.pow(void 0 === o2 ? 2 : o2, r3.attempt), void 0 === (s2 = r3.maxTimeout) ? 1 / 0 : s2));
      return e2 > 0 && u2 < e2 && (u2 = e2), this.scheduleItem(t3, u2);
    }, r2.prototype.pushWithDelay = function(t3, e2) {
      return this.scheduleItem(t3, e2);
    }, r2.prototype.scheduleItem = function(t3, e2) {
      var r3 = this;
      return !(this.updateAttempts(t3) > this.maxAttempts || this.includes(t3)) && (setTimeout(function() {
        r3.queue.push(t3), r3.future = r3.future.filter(function(e3) {
          return e3.id !== t3.id;
        }), r3.emit(n);
      }, e2), this.future.push(t3), true);
    }, r2.prototype.getAttempts = function(t3) {
      var e2;
      return null != (e2 = this.seen[t3.id]) ? e2 : 0;
    }, r2.prototype.updateAttempts = function(t3) {
      return this.seen[t3.id] = this.getAttempts(t3) + 1, this.getAttempts(t3);
    }, r2.prototype.includes = function(t3) {
      return this.queue.includes(t3) || this.future.includes(t3) || !!this.queue.find(function(e2) {
        return e2.id === t3.id;
      }) || !!this.future.find(function(e2) {
        return e2.id === t3.id;
      });
    }, r2.prototype.pop = function() {
      return this.queue.shift();
    }, Object.defineProperty(r2.prototype, "length", { get: function() {
      return this.queue.length;
    }, enumerable: false, configurable: true }), Object.defineProperty(r2.prototype, "todo", { get: function() {
      return this.queue.length + this.future.length;
    }, enumerable: false, configurable: true }), r2;
  })(r);
  t.s(["R", 0, n, "Y", 0, i], 860589);
  var o = t.i(703753), s = t.i(728975), u = { getItem: function() {
  }, setItem: function() {
  }, removeItem: function() {
  } };
  try {
    u = (0, s.F)() && window.localStorage ? window.localStorage : u;
  } catch (t2) {
    console.warn("Unable to access localStorage", t2);
  }
  function a(t2) {
    var e2 = u.getItem(t2);
    return (e2 ? JSON.parse(e2) : []).map(function(t3) {
      return new o.f(t3.event, t3.id);
    });
  }
  function c(t2) {
    var e2 = u.getItem(t2);
    return e2 ? JSON.parse(e2) : {};
  }
  function p(t2) {
    u.removeItem(t2);
  }
  function l(t2, e2, r2) {
    void 0 === r2 && (r2 = 0);
    var n2 = "persisted-queue:v1:".concat(t2, ":lock"), i2 = u.getItem(n2), o2 = i2 ? JSON.parse(i2) : null, s2 = null === o2 || (/* @__PURE__ */ new Date()).getTime() > o2;
    if (s2) {
      u.setItem(n2, JSON.stringify((/* @__PURE__ */ new Date()).getTime() + 50)), e2(), u.removeItem(n2);
      return;
    }
    !s2 && r2 < 3 ? setTimeout(function() {
      l(t2, e2, r2 + 1);
    }, 50) : console.error("Unable to retrieve lock");
  }
  var f = (function(t2) {
    function r2(r3, n2) {
      var i2 = t2.call(this, r3, []) || this, o2 = "persisted-queue:v1:".concat(n2, ":items"), s2 = "persisted-queue:v1:".concat(n2, ":seen"), f2 = [], d = {};
      return l(n2, function() {
        try {
          f2 = a(o2), d = c(s2), p(o2), p(s2), i2.queue = (0, e.p)((0, e.p)([], f2, true), i2.queue, true), i2.seen = (0, e.u)((0, e.u)({}, d), i2.seen);
        } catch (t3) {
          console.error(t3);
        }
      }), window.addEventListener("pagehide", function() {
        if (i2.todo > 0) {
          var t3 = (0, e.p)((0, e.p)([], i2.queue, true), i2.future, true);
          try {
            l(n2, function() {
              var r4, n3, p2, l2;
              r4 = a(o2), n3 = (0, e.p)((0, e.p)([], t3, true), r4, true).reduce(function(t4, r5) {
                var n4;
                return (0, e.u)((0, e.u)({}, t4), ((n4 = {})[r5.id] = r5, n4));
              }, {}), u.setItem(o2, JSON.stringify(Object.values(n3))), p2 = i2.seen, l2 = c(s2), u.setItem(s2, JSON.stringify((0, e.u)((0, e.u)({}, l2), p2)));
            });
          } catch (t4) {
            console.error(t4);
          }
        }
      }), i2;
    }
    return (0, e.w)(r2, t2), r2;
  })(i);
  t.s(["f", 0, f], 69717);
}, 672091, 50415, 79057, 909806, 574476, 189120, (t) => {
  "use strict";
  for (var e, r = t.i(189280), n = 256, i = []; n--; ) i[n] = (n + 256).toString(16).substring(1);
  function o() {
    var t2, r2 = 0, o2 = "";
    if (!e || n + 16 > 256) {
      for (e = Array(r2 = 256); r2--; ) e[r2] = 256 * Math.random() | 0;
      r2 = n = 0;
    }
    for (; r2 < 16; r2++) t2 = e[n + r2], 6 == r2 ? o2 += i[15 & t2 | 64] : 8 == r2 ? o2 += i[63 & t2 | 128] : o2 += i[t2], 1 & r2 && r2 > 1 && r2 < 11 && (o2 += "-");
    return n++, o2;
  }
  function s(t2, e2, r2) {
    e2.split && (e2 = e2.split("."));
    for (var n2, i2, o2 = 0, s2 = e2.length, u2 = t2; o2 < s2 && "__proto__" != (i2 = "" + e2[o2++]) && "constructor" !== i2 && "prototype" !== i2; ) u2 = u2[i2] = o2 === s2 ? r2 : typeof (n2 = u2[i2]) == typeof e2 ? n2 : 0 * e2[o2] != 0 || ~("" + e2[o2]).indexOf(".") ? {} : [];
  }
  t.s(["f", 0, o], 50415), t.s(["f", 0, s], 79057);
  var u = (function() {
    function t2() {
      this._logs = [];
    }
    return t2.prototype.log = function(t3, e2, r2) {
      var n2 = /* @__PURE__ */ new Date();
      this._logs.push({ level: t3, message: e2, time: n2, extras: r2 });
    }, Object.defineProperty(t2.prototype, "logs", { get: function() {
      return this._logs;
    }, enumerable: false, configurable: true }), t2.prototype.flush = function() {
      if (this.logs.length > 1) {
        var t3 = this._logs.reduce(function(t4, e2) {
          var n2, i2, o2, s2 = (0, r.u)((0, r.u)({}, e2), { json: JSON.stringify(e2.extras, null, " "), extras: e2.extras });
          delete s2.time;
          var u2 = null != (o2 = null == (i2 = e2.time) ? void 0 : i2.toISOString()) ? o2 : "";
          return t4[u2] && (u2 = "".concat(u2, "-").concat(Math.random())), (0, r.u)((0, r.u)({}, t4), ((n2 = {})[u2] = s2, n2));
        }, {});
        console.table ? console.table(t3) : console.log(t3);
      } else this.logs.forEach(function(t4) {
        var e2 = t4.level, r2 = t4.message, n2 = t4.extras;
        "info" === e2 || "debug" === e2 ? console.log(r2, null != n2 ? n2 : "") : console[e2](r2, null != n2 ? n2 : "");
      });
      this._logs = [];
    }, t2;
  })(), a = (function() {
    function t2() {
      this.metrics = [];
    }
    return t2.prototype.increment = function(t3, e2, r2) {
      void 0 === e2 && (e2 = 1), this.metrics.push({ metric: t3, value: e2, tags: null != r2 ? r2 : [], type: "counter", timestamp: Date.now() });
    }, t2.prototype.gauge = function(t3, e2, r2) {
      this.metrics.push({ metric: t3, value: e2, tags: null != r2 ? r2 : [], type: "gauge", timestamp: Date.now() });
    }, t2.prototype.flush = function() {
      var t3 = this.metrics.map(function(t4) {
        return (0, r.u)((0, r.u)({}, t4), { tags: t4.tags.join(",") });
      });
      console.table ? console.table(t3) : console.log(t3), this.metrics = [];
    }, t2.prototype.serialize = function() {
      return this.metrics.map(function(t3) {
        return { m: t3.metric, v: t3.value, t: t3.tags, k: { gauge: "g", counter: "c" }[t3.type], e: t3.timestamp };
      });
    }, t2;
  })(), c = (function(t2) {
    function e2() {
      return null !== t2 && t2.apply(this, arguments) || this;
    }
    return (0, r.w)(e2, t2), e2.prototype.gauge = function() {
      for (var t3 = [], e3 = 0; e3 < arguments.length; e3++) t3[e3] = arguments[e3];
    }, e2.prototype.increment = function() {
      for (var t3 = [], e3 = 0; e3 < arguments.length; e3++) t3[e3] = arguments[e3];
    }, e2.prototype.flush = function() {
      for (var t3 = [], e3 = 0; e3 < arguments.length; e3++) t3[e3] = arguments[e3];
    }, e2.prototype.serialize = function() {
      for (var t3 = [], e3 = 0; e3 < arguments.length; e3++) t3[e3] = arguments[e3];
      return [];
    }, e2;
  })(a);
  t.s(["K", 0, a, "_", 0, c], 909806);
  var p = function(t2) {
    var e2, r2, n2;
    this.retry = null == (e2 = t2.retry) || e2, this.type = null != (r2 = t2.type) ? r2 : "plugin Error", this.reason = null != (n2 = t2.reason) ? n2 : "";
  }, l = (function() {
    function t2(t3, e2, r2, n2) {
      void 0 === e2 && (e2 = o()), void 0 === r2 && (r2 = new c()), void 0 === n2 && (n2 = new u()), this.attempts = 0, this.event = t3, this._id = e2, this.logger = n2, this.stats = r2;
    }
    return t2.system = function() {
    }, t2.prototype.isSame = function(t3) {
      return t3.id === this.id;
    }, t2.prototype.cancel = function(t3) {
      if (t3) throw t3;
      throw new p({ reason: "Context Cancel" });
    }, t2.prototype.log = function(t3, e2, r2) {
      this.logger.log(t3, e2, r2);
    }, Object.defineProperty(t2.prototype, "id", { get: function() {
      return this._id;
    }, enumerable: false, configurable: true }), t2.prototype.updateEvent = function(t3, e2) {
      var r2;
      if ("integrations" === t3.split(".")[0]) {
        var n2 = t3.split(".")[1];
        if ((null == (r2 = this.event.integrations) ? void 0 : r2[n2]) === false) return this.event;
      }
      return s(this.event, t3, e2), this.event;
    }, t2.prototype.failedDelivery = function() {
      return this._failedDelivery;
    }, t2.prototype.setFailedDelivery = function(t3) {
      this._failedDelivery = t3;
    }, t2.prototype.logs = function() {
      return this.logger.logs;
    }, t2.prototype.flush = function() {
      this.logger.flush(), this.stats.flush();
    }, t2.prototype.toJSON = function() {
      return { id: this._id, event: this.event, logs: this.logger.logs, metrics: this.stats.metrics };
    }, t2;
  })();
  t.s(["a", 0, p, "W", 0, l], 574476);
  var f = t.i(611646);
  function d(t2, e2) {
    var r2 = new f.Facade(t2, e2);
    return "track" === t2.type && (r2 = new f.Track(t2, e2)), "identify" === t2.type && (r2 = new f.Identify(t2, e2)), "page" === t2.type && (r2 = new f.Page(t2, e2)), "alias" === t2.type && (r2 = new f.Alias(t2, e2)), "group" === t2.type && (r2 = new f.Group(t2, e2)), "screen" === t2.type && (r2 = new f.Screen(t2, e2)), Object.defineProperty(r2, "obj", { value: t2, writable: true }), r2;
  }
  t.s(["f", 0, d], 189120), t.s(["applyDestinationMiddleware", 0, function(t2, e2, n2) {
    return (0, r.W)(this, void 0, void 0, function() {
      var i2, o2, s2, u2, a2;
      return (0, r.t)(this, function(c2) {
        switch (c2.label) {
          case 0:
            i2 = d(e2, { clone: true, traverse: false }).rawEvent(), o2 = 0, s2 = n2, c2.label = 1;
          case 1:
            if (!(o2 < s2.length)) return [3, 4];
            return u2 = s2[o2], [4, (function(e3, n3) {
              return (0, r.W)(this, void 0, void 0, function() {
                var i3, o3, s3;
                return (0, r.t)(this, function(u3) {
                  switch (u3.label) {
                    case 0:
                      return i3 = false, o3 = null, [4, n3({ payload: d(e3, { clone: true, traverse: false }), integration: t2, next: function(t3) {
                        i3 = true, null === t3 && (o3 = null), t3 && (o3 = t3.obj);
                      } })];
                    case 1:
                      return u3.sent(), i3 || null === o3 || (o3.integrations = (0, r.u)((0, r.u)({}, e3.integrations), ((s3 = {})[t2] = false, s3))), [2, o3];
                  }
                });
              });
            })(i2, u2)];
          case 2:
            if (null === (a2 = c2.sent())) return [2, null];
            i2 = a2, c2.label = 3;
          case 3:
            return o2++, [3, 1];
          case 4:
            return [2, i2];
        }
      });
    });
  }, "sourceMiddlewarePlugin", 0, function(t2, e2) {
    function n2(n3) {
      return (0, r.W)(this, void 0, void 0, function() {
        var i2;
        return (0, r.t)(this, function(r2) {
          switch (r2.label) {
            case 0:
              return i2 = false, [4, t2({ payload: d(n3.event, { clone: true, traverse: false }), integrations: null != e2 ? e2 : {}, next: function(t3) {
                i2 = true, t3 && (n3.event = t3.obj);
              } })];
            case 1:
              if (r2.sent(), !i2) throw new p({ retry: false, type: "middleware_cancellation", reason: "Middleware `next` function skipped" });
              return [2, n3];
          }
        });
      });
    }
    return { name: "Source Middleware ".concat(t2.name), type: "before", version: "0.1.0", isLoaded: function() {
      return true;
    }, load: function(t3) {
      return Promise.resolve(t3);
    }, track: n2, page: n2, screen: n2, identify: n2, alias: n2, group: n2 };
  }], 672091);
}, 414765, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true });
  var i = n(t.r(12145));
  function o(t2, e2) {
    return function() {
      var r2 = this.traits(), n2 = this.properties ? this.properties() : {};
      return i.default(r2, "address." + t2) || i.default(r2, t2) || (e2 ? i.default(r2, "address." + e2) : null) || (e2 ? i.default(r2, e2) : null) || i.default(n2, "address." + t2) || i.default(n2, t2) || (e2 ? i.default(n2, "address." + e2) : null) || (e2 ? i.default(n2, e2) : null);
    };
  }
  r.default = function(t2) {
    t2.zip = o("postalCode", "zip"), t2.country = o("country"), t2.street = o("street"), t2.state = o("state"), t2.city = o("city"), t2.region = o("region");
  };
}, 148311, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Alias = void 0;
  var i = n(t.r(840387)), o = t.r(89260);
  function s(t2, e2) {
    o.Facade.call(this, t2, e2);
  }
  r.Alias = s, i.default(s, o.Facade), s.prototype.action = function() {
    return "alias";
  }, s.prototype.type = s.prototype.action, s.prototype.previousId = function() {
    return this.field("previousId") || this.field("from");
  }, s.prototype.from = s.prototype.previousId, s.prototype.userId = function() {
    return this.field("userId") || this.field("to");
  }, s.prototype.to = s.prototype.userId;
}, 646361, (t, e, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.clone = void 0, r.clone = function t2(e2) {
    if ("[object Object]" === Object.prototype.toString.call(e2)) {
      var r2 = {};
      for (var n in e2) r2[n] = t2(e2[n]);
      return r2;
    }
    return Array.isArray(e2) ? e2.map(t2) : e2;
  };
}, 770712, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Delete = void 0;
  var i = n(t.r(840387)), o = t.r(89260);
  function s(t2, e2) {
    o.Facade.call(this, t2, e2);
  }
  r.Delete = s, i.default(s, o.Facade), s.prototype.type = function() {
    return "delete";
  };
}, 89260, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Facade = void 0;
  var i = n(t.r(414765)), o = t.r(646361), s = n(t.r(879912)), u = n(t.r(931081)), a = n(t.r(12145)), c = n(t.r(322156));
  function p(t2, e2) {
    e2 = e2 || {}, this.raw = o.clone(t2), "clone" in e2 || (e2.clone = true), e2.clone && (t2 = o.clone(t2)), "traverse" in e2 || (e2.traverse = true), "timestamp" in t2 ? t2.timestamp = u.default(t2.timestamp) : t2.timestamp = /* @__PURE__ */ new Date(), e2.traverse && c.default(t2), this.opts = e2, this.obj = t2;
  }
  r.Facade = p;
  var l = p.prototype;
  function f(t2) {
    return o.clone(t2);
  }
  l.proxy = function(t2) {
    var e2 = t2.split("."), r2 = this[t2 = e2.shift()] || this.field(t2);
    return r2 ? ("function" == typeof r2 && (r2 = r2.call(this) || {}), 0 === e2.length || (r2 = a.default(r2, e2.join("."))), this.opts.clone ? f(r2) : r2) : r2;
  }, l.field = function(t2) {
    var e2 = this.obj[t2];
    return this.opts.clone ? f(e2) : e2;
  }, p.proxy = function(t2) {
    return function() {
      return this.proxy(t2);
    };
  }, p.field = function(t2) {
    return function() {
      return this.field(t2);
    };
  }, p.multi = function(t2) {
    return function() {
      var e2 = this.proxy(t2 + "s");
      if (Array.isArray(e2)) return e2;
      var r2 = this.proxy(t2);
      return r2 && (r2 = [this.opts.clone ? o.clone(r2) : r2]), r2 || [];
    };
  }, p.one = function(t2) {
    return function() {
      var e2 = this.proxy(t2);
      if (e2) return e2;
      var r2 = this.proxy(t2 + "s");
      if (Array.isArray(r2)) return r2[0];
    };
  }, l.json = function() {
    var t2 = this.opts.clone ? o.clone(this.obj) : this.obj;
    return this.type && (t2.type = this.type()), t2;
  }, l.rawEvent = function() {
    return this.raw;
  }, l.options = function(t2) {
    var e2 = this.obj.options || this.obj.context || {}, r2 = this.opts.clone ? o.clone(e2) : e2;
    if (!t2) return r2;
    if (this.enabled(t2)) {
      var n2 = this.integrations(), i2 = n2[t2] || a.default(n2, t2);
      return "object" != typeof i2 && (i2 = a.default(this.options(), t2)), "object" == typeof i2 ? i2 : {};
    }
  }, l.context = l.options, l.enabled = function(t2) {
    var e2 = this.proxy("options.providers.all");
    "boolean" != typeof e2 && (e2 = this.proxy("options.all")), "boolean" != typeof e2 && (e2 = this.proxy("integrations.all")), "boolean" != typeof e2 && (e2 = true);
    var r2 = e2 && s.default(t2), n2 = this.integrations();
    if (n2.providers && n2.providers.hasOwnProperty(t2) && (r2 = n2.providers[t2]), n2.hasOwnProperty(t2)) {
      var i2 = n2[t2];
      r2 = "boolean" != typeof i2 || i2;
    }
    return !!r2;
  }, l.integrations = function() {
    return this.obj.integrations || this.proxy("options.providers") || this.options();
  }, l.active = function() {
    var t2 = this.proxy("options.active");
    return null == t2 && (t2 = true), t2;
  }, l.anonymousId = function() {
    return this.field("anonymousId") || this.field("sessionId");
  }, l.sessionId = l.anonymousId, l.groupId = p.proxy("options.groupId"), l.traits = function(t2) {
    var e2 = this.proxy("options.traits") || {}, r2 = this.userId();
    for (var n2 in t2 = t2 || {}, r2 && (e2.id = r2), t2) {
      var i2 = null == this[n2] ? this.proxy("options.traits." + n2) : this[n2]();
      null != i2 && (e2[t2[n2]] = i2, delete e2[n2]);
    }
    return e2;
  }, l.library = function() {
    var t2 = this.proxy("options.library");
    return t2 ? "string" == typeof t2 ? { name: t2, version: null } : t2 : { name: "unknown", version: null };
  }, l.device = function() {
    var t2 = this.proxy("context.device");
    ("object" != typeof t2 || null === t2) && (t2 = {});
    var e2 = this.library().name;
    return t2.type || (e2.indexOf("ios") > -1 && (t2.type = "ios"), e2.indexOf("android") > -1 && (t2.type = "android")), t2;
  }, l.userAgent = p.proxy("context.userAgent"), l.timezone = p.proxy("context.timezone"), l.timestamp = p.field("timestamp"), l.channel = p.field("channel"), l.ip = p.proxy("context.ip"), l.userId = p.field("userId"), i.default(l);
}, 226912, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Group = void 0;
  var i = n(t.r(840387)), o = n(t.r(560663)), s = n(t.r(931081)), u = t.r(89260);
  function a(t2, e2) {
    u.Facade.call(this, t2, e2);
  }
  r.Group = a, i.default(a, u.Facade);
  var c = a.prototype;
  c.action = function() {
    return "group";
  }, c.type = c.action, c.groupId = u.Facade.field("groupId"), c.created = function() {
    var t2 = this.proxy("traits.createdAt") || this.proxy("traits.created") || this.proxy("properties.createdAt") || this.proxy("properties.created");
    if (t2) return s.default(t2);
  }, c.email = function() {
    var t2 = this.proxy("traits.email");
    if (t2) return t2;
    var e2 = this.groupId();
    if (o.default(e2)) return e2;
  }, c.traits = function(t2) {
    var e2 = this.properties(), r2 = this.groupId();
    for (var n2 in t2 = t2 || {}, r2 && (e2.id = r2), t2) {
      var i2 = null == this[n2] ? this.proxy("traits." + n2) : this[n2]();
      null != i2 && (e2[t2[n2]] = i2, delete e2[n2]);
    }
    return e2;
  }, c.name = u.Facade.proxy("traits.name"), c.industry = u.Facade.proxy("traits.industry"), c.employees = u.Facade.proxy("traits.employees"), c.properties = function() {
    return this.field("traits") || this.field("properties") || {};
  };
}, 24732, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Identify = void 0;
  var i = t.r(89260), o = n(t.r(12145)), s = n(t.r(840387)), u = n(t.r(560663)), a = n(t.r(931081)), c = function(t2) {
    return t2.trim();
  };
  function p(t2, e2) {
    i.Facade.call(this, t2, e2);
  }
  r.Identify = p, s.default(p, i.Facade);
  var l = p.prototype;
  l.action = function() {
    return "identify";
  }, l.type = l.action, l.traits = function(t2) {
    var e2 = this.field("traits") || {}, r2 = this.userId();
    for (var n2 in t2 = t2 || {}, r2 && (e2.id = r2), t2) {
      var i2 = null == this[n2] ? this.proxy("traits." + n2) : this[n2]();
      null != i2 && (e2[t2[n2]] = i2, n2 !== t2[n2] && delete e2[n2]);
    }
    return e2;
  }, l.email = function() {
    var t2 = this.proxy("traits.email");
    if (t2) return t2;
    var e2 = this.userId();
    if (u.default(e2)) return e2;
  }, l.created = function() {
    var t2 = this.proxy("traits.created") || this.proxy("traits.createdAt");
    if (t2) return a.default(t2);
  }, l.companyCreated = function() {
    var t2 = this.proxy("traits.company.created") || this.proxy("traits.company.createdAt");
    if (t2) return a.default(t2);
  }, l.companyName = function() {
    return this.proxy("traits.company.name");
  }, l.name = function() {
    var t2 = this.proxy("traits.name");
    if ("string" == typeof t2) return c(t2);
    var e2 = this.firstName(), r2 = this.lastName();
    if (e2 && r2) return c(e2 + " " + r2);
  }, l.firstName = function() {
    var t2 = this.proxy("traits.firstName");
    if ("string" == typeof t2) return c(t2);
    var e2 = this.proxy("traits.name");
    if ("string" == typeof e2) return c(e2).split(" ")[0];
  }, l.lastName = function() {
    var t2 = this.proxy("traits.lastName");
    if ("string" == typeof t2) return c(t2);
    var e2 = this.proxy("traits.name");
    if ("string" == typeof e2) {
      var r2 = c(e2).indexOf(" ");
      if (-1 !== r2) return c(e2.substr(r2 + 1));
    }
  }, l.uid = function() {
    return this.userId() || this.username() || this.email();
  }, l.description = function() {
    return this.proxy("traits.description") || this.proxy("traits.background");
  }, l.age = function() {
    var t2 = this.birthday(), e2 = o.default(this.traits(), "age");
    return null != e2 ? e2 : t2 instanceof Date ? (/* @__PURE__ */ new Date()).getFullYear() - t2.getFullYear() : void 0;
  }, l.avatar = function() {
    var t2 = this.traits();
    return o.default(t2, "avatar") || o.default(t2, "photoUrl") || o.default(t2, "avatarUrl");
  }, l.position = function() {
    var t2 = this.traits();
    return o.default(t2, "position") || o.default(t2, "jobTitle");
  }, l.username = i.Facade.proxy("traits.username"), l.website = i.Facade.one("traits.website"), l.websites = i.Facade.multi("traits.website"), l.phone = i.Facade.one("traits.phone"), l.phones = i.Facade.multi("traits.phone"), l.address = i.Facade.proxy("traits.address"), l.gender = i.Facade.proxy("traits.gender"), l.birthday = i.Facade.proxy("traits.birthday");
}, 611646, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__assign || function() {
    return (n = Object.assign || function(t2) {
      for (var e2, r2 = 1, n2 = arguments.length; r2 < n2; r2++) for (var i2 in e2 = arguments[r2]) Object.prototype.hasOwnProperty.call(e2, i2) && (t2[i2] = e2[i2]);
      return t2;
    }).apply(this, arguments);
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Delete = r.Screen = r.Page = r.Track = r.Identify = r.Group = r.Alias = r.Facade = void 0;
  var i = t.r(89260);
  Object.defineProperty(r, "Facade", { enumerable: true, get: function() {
    return i.Facade;
  } });
  var o = t.r(148311);
  Object.defineProperty(r, "Alias", { enumerable: true, get: function() {
    return o.Alias;
  } });
  var s = t.r(226912);
  Object.defineProperty(r, "Group", { enumerable: true, get: function() {
    return s.Group;
  } });
  var u = t.r(24732);
  Object.defineProperty(r, "Identify", { enumerable: true, get: function() {
    return u.Identify;
  } });
  var a = t.r(51932);
  Object.defineProperty(r, "Track", { enumerable: true, get: function() {
    return a.Track;
  } });
  var c = t.r(363766);
  Object.defineProperty(r, "Page", { enumerable: true, get: function() {
    return c.Page;
  } });
  var p = t.r(802730);
  Object.defineProperty(r, "Screen", { enumerable: true, get: function() {
    return p.Screen;
  } });
  var l = t.r(770712);
  Object.defineProperty(r, "Delete", { enumerable: true, get: function() {
    return l.Delete;
  } }), r.default = n(n({}, i.Facade), { Alias: o.Alias, Group: s.Group, Identify: u.Identify, Track: a.Track, Page: c.Page, Screen: p.Screen, Delete: l.Delete });
}, 560663, (t, e, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true });
  var n = /.+\@.+\..+/;
  r.default = function(t2) {
    return n.test(t2);
  };
}, 879912, (t, e, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true });
  var n = { Salesforce: true };
  r.default = function(t2) {
    return !n[t2];
  };
}, 363766, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Page = void 0;
  var i = n(t.r(840387)), o = t.r(89260), s = t.r(51932), u = n(t.r(560663));
  function a(t2, e2) {
    o.Facade.call(this, t2, e2);
  }
  r.Page = a, i.default(a, o.Facade);
  var c = a.prototype;
  c.action = function() {
    return "page";
  }, c.type = c.action, c.category = o.Facade.field("category"), c.name = o.Facade.field("name"), c.title = o.Facade.proxy("properties.title"), c.path = o.Facade.proxy("properties.path"), c.url = o.Facade.proxy("properties.url"), c.referrer = function() {
    return this.proxy("context.referrer.url") || this.proxy("context.page.referrer") || this.proxy("properties.referrer");
  }, c.properties = function(t2) {
    var e2 = this.field("properties") || {}, r2 = this.category(), n2 = this.name();
    for (var i2 in t2 = t2 || {}, r2 && (e2.category = r2), n2 && (e2.name = n2), t2) {
      var o2 = null == this[i2] ? this.proxy("properties." + i2) : this[i2]();
      null != o2 && (e2[t2[i2]] = o2, i2 !== t2[i2] && delete e2[i2]);
    }
    return e2;
  }, c.email = function() {
    var t2 = this.proxy("context.traits.email") || this.proxy("properties.email");
    if (t2) return t2;
    var e2 = this.userId();
    if (u.default(e2)) return e2;
  }, c.fullName = function() {
    var t2 = this.category(), e2 = this.name();
    return e2 && t2 ? t2 + " " + e2 : e2;
  }, c.event = function(t2) {
    return t2 ? "Viewed " + t2 + " Page" : "Loaded a Page";
  }, c.track = function(t2) {
    var e2 = this.json();
    return e2.event = this.event(t2), e2.timestamp = this.timestamp(), e2.properties = this.properties(), new s.Track(e2, this.opts);
  };
}, 802730, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Screen = void 0;
  var i = n(t.r(840387)), o = t.r(363766), s = t.r(51932);
  function u(t2, e2) {
    o.Page.call(this, t2, e2);
  }
  r.Screen = u, i.default(u, o.Page), u.prototype.action = function() {
    return "screen";
  }, u.prototype.type = u.prototype.action, u.prototype.event = function(t2) {
    return t2 ? "Viewed " + t2 + " Screen" : "Loaded a Screen";
  }, u.prototype.track = function(t2) {
    var e2 = this.json();
    return e2.event = this.event(t2), e2.timestamp = this.timestamp(), e2.properties = this.properties(), new s.Track(e2, this.opts);
  };
}, 51932, (t, e, r) => {
  "use strict";
  var n = t.e && t.e.__importDefault || function(t2) {
    return t2 && t2.__esModule ? t2 : { default: t2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.Track = void 0;
  var i = n(t.r(840387)), o = t.r(89260), s = t.r(24732), u = n(t.r(560663)), a = n(t.r(12145));
  function c(t2, e2) {
    o.Facade.call(this, t2, e2);
  }
  r.Track = c, i.default(c, o.Facade);
  var p = c.prototype;
  p.action = function() {
    return "track";
  }, p.type = p.action, p.event = o.Facade.field("event"), p.value = o.Facade.proxy("properties.value"), p.category = o.Facade.proxy("properties.category"), p.id = o.Facade.proxy("properties.id"), p.productId = function() {
    return this.proxy("properties.product_id") || this.proxy("properties.productId");
  }, p.promotionId = function() {
    return this.proxy("properties.promotion_id") || this.proxy("properties.promotionId");
  }, p.cartId = function() {
    return this.proxy("properties.cart_id") || this.proxy("properties.cartId");
  }, p.checkoutId = function() {
    return this.proxy("properties.checkout_id") || this.proxy("properties.checkoutId");
  }, p.paymentId = function() {
    return this.proxy("properties.payment_id") || this.proxy("properties.paymentId");
  }, p.couponId = function() {
    return this.proxy("properties.coupon_id") || this.proxy("properties.couponId");
  }, p.wishlistId = function() {
    return this.proxy("properties.wishlist_id") || this.proxy("properties.wishlistId");
  }, p.reviewId = function() {
    return this.proxy("properties.review_id") || this.proxy("properties.reviewId");
  }, p.orderId = function() {
    return this.proxy("properties.id") || this.proxy("properties.order_id") || this.proxy("properties.orderId");
  }, p.sku = o.Facade.proxy("properties.sku"), p.tax = o.Facade.proxy("properties.tax"), p.name = o.Facade.proxy("properties.name"), p.price = o.Facade.proxy("properties.price"), p.total = o.Facade.proxy("properties.total"), p.repeat = o.Facade.proxy("properties.repeat"), p.coupon = o.Facade.proxy("properties.coupon"), p.shipping = o.Facade.proxy("properties.shipping"), p.discount = o.Facade.proxy("properties.discount"), p.shippingMethod = function() {
    return this.proxy("properties.shipping_method") || this.proxy("properties.shippingMethod");
  }, p.paymentMethod = function() {
    return this.proxy("properties.payment_method") || this.proxy("properties.paymentMethod");
  }, p.description = o.Facade.proxy("properties.description"), p.plan = o.Facade.proxy("properties.plan"), p.subtotal = function() {
    var t2 = a.default(this.properties(), "subtotal"), e2 = this.total() || this.revenue();
    if (t2) return t2;
    if (!e2) return 0;
    if (this.total()) {
      var r2 = this.tax();
      r2 && (e2 -= r2), (r2 = this.shipping()) && (e2 -= r2), (r2 = this.discount()) && (e2 += r2);
    }
    return e2;
  }, p.products = function() {
    var t2 = this.properties(), e2 = a.default(t2, "products");
    return Array.isArray(e2) ? e2.filter(function(t3) {
      return null !== t3;
    }) : [];
  }, p.quantity = function() {
    return (this.obj.properties || {}).quantity || 1;
  }, p.currency = function() {
    return (this.obj.properties || {}).currency || "USD";
  }, p.referrer = function() {
    return this.proxy("context.referrer.url") || this.proxy("context.page.referrer") || this.proxy("properties.referrer");
  }, p.query = o.Facade.proxy("options.query"), p.properties = function(t2) {
    var e2 = this.field("properties") || {};
    for (var r2 in t2 = t2 || {}) {
      var n2 = null == this[r2] ? this.proxy("properties." + r2) : this[r2]();
      null != n2 && (e2[t2[r2]] = n2, delete e2[r2]);
    }
    return e2;
  }, p.username = function() {
    return this.proxy("traits.username") || this.proxy("properties.username") || this.userId() || this.sessionId();
  }, p.email = function() {
    var t2 = this.proxy("traits.email") || this.proxy("properties.email") || this.proxy("options.traits.email");
    if (t2) return t2;
    var e2 = this.userId();
    if (u.default(e2)) return e2;
  }, p.revenue = function() {
    var t2 = this.proxy("properties.revenue"), e2 = this.event();
    return !t2 && e2 && e2.match(/^[ _]?completed[ _]?order[ _]?|^[ _]?order[ _]?completed[ _]?$/i) && (t2 = this.proxy("properties.total")), (function(t3) {
      if (t3 && ("number" == typeof t3 || "string" == typeof t3 && !isNaN(t3 = parseFloat(t3 = t3.replace(/\$/g, ""))))) return t3;
    })(t2);
  }, p.cents = function() {
    var t2 = this.revenue();
    return "number" != typeof t2 ? this.value() || 0 : 100 * t2;
  }, p.identify = function() {
    var t2 = this.json();
    return t2.traits = this.traits(), new s.Identify(t2, this.opts);
  };
}, 322156, (t, e, r) => {
  "use strict";
  var n = t.r(307608);
  e.exports = function t2(e2, r2) {
    var i, o, s, u;
    if (void 0 === r2 && (r2 = true), e2 && "object" == typeof e2) {
      return i = e2, o = r2, Object.keys(i).forEach(function(e3) {
        i[e3] = t2(i[e3], o);
      }), i;
    }
    if (Array.isArray(e2)) {
      return s = e2, u = r2, s.forEach(function(e3, r3) {
        s[r3] = t2(e3, u);
      }), s;
    }
    return n.is(e2, r2) ? n.parse(e2) : e2;
  };
}, 307608, (t, e, r) => {
  "use strict";
  var n = /^(\d{4})(?:-?(\d{2})(?:-?(\d{2}))?)?(?:([ T])(\d{2}):?(\d{2})(?::?(\d{2})(?:[,\.](\d{1,}))?)?(?:(Z)|([+\-])(\d{2})(?::?(\d{2}))?)?)?$/;
  r.parse = function(t2) {
    var e2 = [1, 5, 6, 7, 11, 12], r2 = n.exec(t2), i = 0;
    if (!r2) return new Date(t2);
    for (var o, s = 0; o = e2[s]; s++) r2[o] = parseInt(r2[o], 10) || 0;
    return r2[2] = parseInt(r2[2], 10) || 1, r2[3] = parseInt(r2[3], 10) || 1, r2[2]--, r2[8] = r2[8] ? (r2[8] + "00").substring(0, 3) : 0, " " === r2[4] ? i = (/* @__PURE__ */ new Date()).getTimezoneOffset() : "Z" !== r2[9] && r2[10] && (i = 60 * r2[11] + r2[12], "+" === r2[10] && (i = 0 - i)), new Date(Date.UTC(r2[1], r2[2], r2[3], r2[5], r2[6] + i, r2[7], r2[8]));
  }, r.is = function(t2, e2) {
    return "string" == typeof t2 && (!e2 || false !== /^\d{4}-\d{2}-\d{2}/.test(t2)) && n.test(t2);
  };
}, 840387, (t, e, r) => {
  "function" == typeof Object.create ? e.exports = function(t2, e2) {
    e2 && (t2.super_ = e2, t2.prototype = Object.create(e2.prototype, { constructor: { value: t2, enumerable: false, writable: true, configurable: true } }));
  } : e.exports = function(t2, e2) {
    if (e2) {
      t2.super_ = e2;
      var r2 = function() {
      };
      r2.prototype = e2.prototype, t2.prototype = new r2(), t2.prototype.constructor = t2;
    }
  };
}, 931081, (t, e, r) => {
  "use strict";
  var n = t.r(307608), i = t.r(447356), o = t.r(993895), s = Object.prototype.toString;
  e.exports = function(t2) {
    var e2;
    if ("[object Date]" === s.call(t2)) return t2;
    return "[object Number]" === s.call(t2) ? new Date((e2 = t2) < 315576e5 ? 1e3 * e2 : e2) : n.is(t2) ? n.parse(t2) : i.is(t2) ? i.parse(t2) : o.is(t2) ? o.parse(t2) : new Date(t2);
  };
}, 447356, (t, e, r) => {
  "use strict";
  var n = /\d{13}/;
  r.is = function(t2) {
    return n.test(t2);
  }, r.parse = function(t2) {
    return new Date(t2 = parseInt(t2, 10));
  };
}, 993895, (t, e, r) => {
  "use strict";
  var n = /\d{10}/;
  r.is = function(t2) {
    return n.test(t2);
  }, r.parse = function(t2) {
    return new Date(1e3 * parseInt(t2, 10));
  };
}, 536893, (t, e, r) => {
  "use strict";
  e.exports = self.fetch.bind(self), e.exports.default = e.exports;
}, 12145, (t, e, r) => {
  function n(t2) {
    return function(e2, r2, n2, i2) {
      var o2, u = i2 && "function" == typeof i2.normalizer ? i2.normalizer : s;
      r2 = u(r2);
      for (var a = false; !a; ) !(function() {
        for (o2 in e2) {
          var t3 = u(o2);
          if (0 === r2.indexOf(t3)) {
            var n3 = r2.substr(t3.length);
            if ("." === n3.charAt(0) || 0 === n3.length) {
              r2 = n3.substr(1);
              var i3 = e2[o2];
              if (null == i3 || !r2.length) {
                a = true;
                return;
              }
              e2 = i3;
              return;
            }
          }
        }
        o2 = void 0, a = true;
      })();
      if (o2) return null == e2 ? e2 : t2(e2, o2, n2);
    };
  }
  function i(t2, e2) {
    return t2.hasOwnProperty(e2) && delete t2[e2], t2;
  }
  function o(t2, e2, r2) {
    return t2.hasOwnProperty(e2) && (t2[e2] = r2), t2;
  }
  function s(t2) {
    return t2.replace(/[^a-zA-Z0-9\.]+/g, "").toLowerCase();
  }
  e.exports = n(function(t2, e2) {
    if (t2.hasOwnProperty(e2)) return t2[e2];
  }), e.exports.find = e.exports, e.exports.replace = function(t2, e2, r2, i2) {
    return n(o).call(this, t2, e2, r2, i2), t2;
  }, e.exports.del = function(t2, e2, r2) {
    return n(i).call(this, t2, e2, null, r2), t2;
  };
}]);
