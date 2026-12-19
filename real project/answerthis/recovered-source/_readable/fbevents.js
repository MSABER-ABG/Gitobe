fbq.version = "2.9.451";
fbq._releaseSegment = "stable";
fbq.pendingConfigs = ["global_config"];
fbq.__openBridgeRollout = 1;
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    if (a2.execStart = e.performance && e.performance.now && e.performance.now(), !(function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })()) return;
    function i(e2, t2, n2) {
      return t2 = f(t2), l(e2, m() ? Reflect.construct(t2, n2 || [], f(e2).constructor) : t2.apply(e2, n2));
    }
    function l(e2, t2) {
      if (t2 && (G(t2) == "object" || typeof t2 == "function")) return t2;
      if (t2 !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
      return s(e2);
    }
    function s(e2) {
      if (e2 === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e2;
    }
    function u(e2, t2) {
      if (typeof t2 != "function" && t2 !== null) throw new TypeError("Super expression must either be null or a function");
      e2.prototype = Object.create(t2 && t2.prototype, { constructor: { value: e2, writable: true, configurable: true } }), Object.defineProperty(e2, "prototype", { writable: false }), t2 && _(e2, t2);
    }
    function c(e2) {
      var t2 = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
      return c = function(n2) {
        if (n2 === null || !p(n2)) return n2;
        if (typeof n2 != "function") throw new TypeError("Super expression must either be null or a function");
        if (t2 !== void 0) {
          if (t2.has(n2)) return t2.get(n2);
          t2.set(n2, e3);
        }
        function e3() {
          return d(n2, arguments, f(this).constructor);
        }
        return e3.prototype = Object.create(n2.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), _(e3, n2);
      }, c(e2);
    }
    function d(e2, t2, n2) {
      if (m()) return Reflect.construct.apply(null, arguments);
      var r2 = [null];
      r2.push.apply(r2, t2);
      var o2 = new (e2.bind.apply(e2, r2))();
      return n2 && _(o2, n2.prototype), o2;
    }
    function m() {
      try {
        var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
      } catch (e3) {
      }
      return (m = function() {
        return !!e2;
      })();
    }
    function p(e2) {
      try {
        return Function.toString.call(e2).indexOf("[native code]") !== -1;
      } catch (t2) {
        return typeof e2 == "function";
      }
    }
    function _(e2, t2) {
      return _ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e3, t3) {
        return e3.__proto__ = t3, e3;
      }, _(e2, t2);
    }
    function f(e2) {
      return f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e3) {
        return e3.__proto__ || Object.getPrototypeOf(e3);
      }, f(e2);
    }
    function g() {
      var e2, t2, n2 = typeof Symbol == "function" ? Symbol : {}, r2 = n2.iterator || "@@iterator", o2 = n2.toStringTag || "@@toStringTag";
      function a3(n3, r3, o3, a4) {
        var s3 = r3 && r3.prototype instanceof l2 ? r3 : l2, u3 = Object.create(s3.prototype);
        return h(u3, "_invoke", (function(n4, r4, o4) {
          var a5, l3, s4, u4 = 0, c3 = o4 || [], d3 = false, m3 = { p: 0, n: 0, v: e2, a: p2, f: p2.bind(e2, 4), d: function(n5, r5) {
            return a5 = n5, l3 = 0, s4 = e2, m3.n = r5, i2;
          } };
          function p2(n5, r5) {
            for (l3 = n5, s4 = r5, t2 = 0; !d3 && u4 && !o5 && t2 < c3.length; t2++) {
              var o5, a6 = c3[t2], p3 = m3.p, _2 = a6[2];
              n5 > 3 ? (o5 = _2 === r5) && (s4 = a6[(l3 = a6[4]) ? 5 : (l3 = 3, 3)], a6[4] = a6[5] = e2) : a6[0] <= p3 && ((o5 = n5 < 2 && p3 < a6[1]) ? (l3 = 0, m3.v = r5, m3.n = a6[1]) : p3 < _2 && (o5 = n5 < 3 || a6[0] > r5 || r5 > _2) && (a6[4] = n5, a6[5] = r5, m3.n = _2, l3 = 0));
            }
            if (o5 || n5 > 1) return i2;
            throw d3 = true, r5;
          }
          return function(o5, c4, _2) {
            if (u4 > 1) throw TypeError("Generator is already running");
            for (d3 && c4 === 1 && p2(c4, _2), l3 = c4, s4 = _2; (t2 = l3 < 2 ? e2 : s4) || !d3; ) {
              a5 || (l3 ? l3 < 3 ? (l3 > 1 && (m3.n = -1), p2(l3, s4)) : m3.n = s4 : m3.v = s4);
              try {
                if (u4 = 2, a5) {
                  if (l3 || (o5 = "next"), t2 = a5[o5]) {
                    if (!(t2 = t2.call(a5, s4))) throw TypeError("iterator result is not an object");
                    if (!t2.done) return t2;
                    s4 = t2.value, l3 < 2 && (l3 = 0);
                  } else l3 === 1 && (t2 = a5.return) && t2.call(a5), l3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), l3 = 1);
                  a5 = e2;
                } else if ((t2 = (d3 = m3.n < 0) ? s4 : n4.call(r4, m3)) !== i2) break;
              } catch (t3) {
                a5 = e2, l3 = 1, s4 = t3;
              } finally {
                u4 = 1;
              }
            }
            return { value: t2, done: d3 };
          };
        })(n3, o3, a4), true), u3;
      }
      var i2 = {};
      function l2() {
      }
      function s2() {
      }
      function u2() {
      }
      t2 = Object.getPrototypeOf;
      var c2 = [][r2] ? t2(t2([][r2]())) : (h(t2 = {}, r2, function() {
        return this;
      }), t2), d2 = u2.prototype = l2.prototype = Object.create(c2);
      function m2(e3) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(e3, u2) : (e3.__proto__ = u2, h(e3, o2, "GeneratorFunction")), e3.prototype = Object.create(d2), e3;
      }
      return s2.prototype = u2, h(d2, "constructor", u2), h(u2, "constructor", s2), s2.displayName = "GeneratorFunction", h(u2, o2, "GeneratorFunction"), h(d2), h(d2, o2, "Generator"), h(d2, r2, function() {
        return this;
      }), h(d2, "toString", function() {
        return "[object Generator]";
      }), (g = function() {
        return { w: a3, m: m2 };
      })();
    }
    function h(e2, t2, n2, r2) {
      var o2 = Object.defineProperty;
      try {
        o2({}, "", {});
      } catch (e3) {
        o2 = 0;
      }
      h = function(t3, n3, r3, a3) {
        function e3(e4, n4) {
          h(t3, e4, function(t4) {
            return this._invoke(e4, n4, t4);
          });
        }
        n3 ? o2 ? o2(t3, n3, { value: r3, enumerable: !a3, configurable: !a3, writable: !a3 }) : t3[n3] = r3 : (e3("next", 0), e3("throw", 1), e3("return", 2));
      }, h(e2, t2, n2, r2);
    }
    function y(e2, t2, n2, r2, o2, a3, i2) {
      try {
        var l2 = e2[a3](i2), s2 = l2.value;
      } catch (e3) {
        return void n2(e3);
      }
      l2.done ? t2(s2) : Promise.resolve(s2).then(r2, o2);
    }
    function C(e2) {
      return function() {
        var t2 = this, n2 = arguments;
        return new Promise(function(r2, o2) {
          var a3 = e2.apply(t2, n2);
          function i2(e3) {
            y(a3, r2, o2, i2, l2, "next", e3);
          }
          function l2(e3) {
            y(a3, r2, o2, i2, l2, "throw", e3);
          }
          i2(void 0);
        });
      };
    }
    function b(e2, t2) {
      var n2 = Object.keys(e2);
      if (Object.getOwnPropertySymbols) {
        var r2 = Object.getOwnPropertySymbols(e2);
        t2 && (r2 = r2.filter(function(t3) {
          return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
        })), n2.push.apply(n2, r2);
      }
      return n2;
    }
    function v(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var n2 = arguments[t2] != null ? arguments[t2] : {};
        t2 % 2 ? b(Object(n2), true).forEach(function(t3) {
          S(e2, t3, n2[t3]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(n2)) : b(Object(n2)).forEach(function(t3) {
          Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(n2, t3));
        });
      }
      return e2;
    }
    function S(e2, t2, n2) {
      return (t2 = x(t2)) in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
    }
    function R(e2) {
      return k(e2) || E(e2) || q(e2) || L();
    }
    function L() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function E(e2) {
      if (typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] != null || e2["@@iterator"] != null) return Array.from(e2);
    }
    function k(e2) {
      if (Array.isArray(e2)) return U(e2);
    }
    function I(e2, t2) {
      if (!(e2 instanceof t2)) throw new TypeError("Cannot call a class as a function");
    }
    function T(e2, t2) {
      for (var n2 = 0; n2 < t2.length; n2++) {
        var r2 = t2[n2];
        r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e2, x(r2.key), r2);
      }
    }
    function D(e2, t2, n2) {
      return t2 && T(e2.prototype, t2), n2 && T(e2, n2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
    }
    function x(e2) {
      var t2 = $(e2, "string");
      return G(t2) == "symbol" ? t2 : t2 + "";
    }
    function $(e2, t2) {
      if (G(e2) != "object" || !e2) return e2;
      var n2 = e2[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n2 !== void 0) {
        var r2 = n2.call(e2, t2 || "default");
        if (G(r2) != "object") return r2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t2 === "string" ? String : Number)(e2);
    }
    function P(e2, t2) {
      M(e2, t2), t2.add(e2);
    }
    function N(e2, t2, n2) {
      M(e2, t2), t2.set(e2, n2);
    }
    function M(e2, t2) {
      if (t2.has(e2)) throw new TypeError("Cannot initialize the same private elements twice on an object");
    }
    function w(e2, t2) {
      return e2.get(F(e2, t2));
    }
    function A(e2, t2, n2) {
      return e2.set(F(e2, t2), n2), n2;
    }
    function F(e2, t2, n2) {
      if (typeof e2 == "function" ? e2 === t2 : e2.has(t2)) return arguments.length < 3 ? t2 : n2;
      throw new TypeError("Private element is not present on this object");
    }
    function O(e2, t2) {
      var n2 = typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e2["@@iterator"];
      if (!n2) {
        if (Array.isArray(e2) || (n2 = q(e2)) || t2 && e2 && typeof e2.length == "number") {
          n2 && (e2 = n2);
          var r2 = 0, o2 = function() {
          };
          return { s: o2, n: function() {
            return r2 >= e2.length ? { done: true } : { done: false, value: e2[r2++] };
          }, e: function(t3) {
            throw t3;
          }, f: o2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var a3, i2 = true, l2 = false;
      return { s: function() {
        n2 = n2.call(e2);
      }, n: function() {
        var e3 = n2.next();
        return i2 = e3.done, e3;
      }, e: function(t3) {
        l2 = true, a3 = t3;
      }, f: function() {
        try {
          i2 || n2.return == null || n2.return();
        } finally {
          if (l2) throw a3;
        }
      } };
    }
    function B(e2, t2) {
      return H(e2) || V(e2, t2) || q(e2, t2) || W();
    }
    function W() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function q(e2, t2) {
      if (e2) {
        if (typeof e2 == "string") return U(e2, t2);
        var n2 = {}.toString.call(e2).slice(8, -1);
        return n2 === "Object" && e2.constructor && (n2 = e2.constructor.name), n2 === "Map" || n2 === "Set" ? Array.from(e2) : n2 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? U(e2, t2) : void 0;
      }
    }
    function U(e2, t2) {
      (t2 == null || t2 > e2.length) && (t2 = e2.length);
      for (var n2 = 0, r2 = Array(t2); n2 < t2; n2++) r2[n2] = e2[n2];
      return r2;
    }
    function V(e2, t2) {
      var n2 = e2 == null ? null : typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e2["@@iterator"];
      if (n2 != null) {
        var r2, o2, a3, i2, l2 = [], s2 = true, u2 = false;
        try {
          if (a3 = (n2 = n2.call(e2)).next, t2 === 0) {
            if (Object(n2) !== n2) return;
            s2 = false;
          } else for (; !(s2 = (r2 = a3.call(n2)).done) && (l2.push(r2.value), l2.length !== t2); s2 = true) ;
        } catch (e3) {
          u2 = true, o2 = e3;
        } finally {
          try {
            if (!s2 && n2.return != null && (i2 = n2.return(), Object(i2) !== i2)) return;
          } finally {
            if (u2) throw o2;
          }
        }
        return l2;
      }
    }
    function H(e2) {
      if (Array.isArray(e2)) return e2;
    }
    function G(e2) {
      "@babel/helpers - typeof";
      return G = typeof Symbol == "function" && typeof (typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && typeof Symbol == "function" && e3.constructor === Symbol && e3 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : typeof e3;
      }, G(e2);
    }
    a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("gateCheck", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsEvents"), t3 = e3.gateCheckEvent, n3 = a2.getFbeventsModules("SignalsFBEventsLogging"), r3 = n3.logUserError;
          function i3(e4, n4, o3, a3) {
            var i4 = function() {
            }, l2 = typeof n4 == "function" ? n4 : i4, s2 = typeof o3 == "function" ? o3 : i4;
            if (typeof e4 != "string" || e4 === "") {
              r3({ type: "INVALID_FBQ_METHOD_PARAMETER", method: "gateCheck", invalidParamName: "gateName", invalidParamValue: e4, params: [e4, n4, o3, a3] });
              return;
            }
            t3.trigger(e4, l2, s2, typeof a3 == "string" ? a3 : null);
          }
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("generateEventId", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function e3() {
            var e4 = (/* @__PURE__ */ new Date()).getTime(), t4 = "xxxxxxxsx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(t5) {
              var n3 = (e4 + Math.random() * 16) % 16 | 0;
              return e4 = Math.floor(e4 / 16), (t5 === "x" ? n3 : n3 & 3 | 8).toString(16);
            });
            return t4;
          }
          function t3(t4, n3) {
            var r3 = e3();
            return (n3 != null ? n3 : "none") + "." + (t4 != null ? t4 : "none") + "." + r3;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("handleEventIdOverride", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging");
          function t3(t4, n3, r3, o3, a3) {
            if (t4 != null && (t4.eventID != null || t4.event_id != null)) {
              var i3 = t4.eventID, l2 = t4.event_id, s2 = i3 != null ? i3 : l2;
              s2 != null && G(s2) === "object" && ("eventID" in s2 || "event_id" in s2 ? s2 = s2.eventID != null ? s2.eventID : s2.event_id : e3.logUserError({ pixelID: o3 || "", type: "INVALID_EVENT_ID_FORMAT", eventName: a3 })), s2 == null && (n3.event_id != null || n3.eventID != null) && e3.consoleWarn("eventID is being sent in the 3rd parameter, it should be in the 4th parameter."), r3.containsKey("eid") ? s2 == null || s2.length == 0 ? e3.logUserError({ pixelID: o3 || "", type: "NO_EVENT_ID" }) : r3.replaceEntry("eid", s2) : r3.append("eid", s2);
            }
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsDOBType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), t3 = e3.looksLikeHashed, n3 = e3.trim, r3 = a2.getFbeventsModules("SignalsFBEventsLogging"), i3 = r3.logError;
          function l2(e4, t4, n4) {
            var r4 = (/* @__PURE__ */ new Date()).getFullYear();
            if (e4 < 1800 || e4 > r4 + 1 || t4 < 1 || t4 > 12) return false;
            var o3 = new Date(e4, t4, 0).getDate();
            return !(n4 < 1 || n4 > o3);
          }
          function s2(e4) {
            return e4.replace(/\D/g, " ");
          }
          function u2(e4, t4, n4) {
            var r4 = 0, o3 = 0, a3 = 0;
            return e4 > 31 ? (r4 = e4, o3 = t4 > 12 ? n4 : t4, a3 = t4 > 12 ? t4 : n4) : t4 > 31 ? (r4 = t4, o3 = n4 > 12 ? e4 : n4, a3 = n4 > 12 ? n4 : e4) : (r4 = n4, o3 = e4 > 12 ? t4 : e4, a3 = e4 > 12 ? e4 : t4), l2(r4, o3, a3) ? String(r4).padStart(4, "0") + String(o3).padStart(2, "0") + String(a3).padStart(2, "0") : null;
          }
          function c2(e4) {
            var t4 = n3(s2(e4)), r4 = t4.split(" ").filter(function(e5) {
              return e5.length > 0;
            });
            if (r4.length >= 3) {
              var o3 = parseInt(r4[0]), a3 = parseInt(r4[1]), i4 = parseInt(r4[2]);
              return u2(o3, a3, i4);
            }
            return r4.length === 1 && r4[0].length === 8 ? r4[0] : e4;
          }
          function d2(e4) {
            return t3(e4) ? e4 : c2(e4);
          }
          function m2(e4) {
            if (e4 == null) return null;
            if (typeof e4 != "string") return e4;
            try {
              return d2(e4);
            } catch (e5) {
              e5.message = "[normalizeDOB]: ".concat(e5.message), i3(e5);
            }
            return e4;
          }
          o2.exports = m2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsEmailType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), t3 = e3.looksLikeHashed, n3 = e3.trim, r3 = /^[\w!#$%&\'*+/=?^`{|}~-]+(?:\.[\w!#$%&\'*+/=?^`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
          function i3(e4) {
            return r3.test(e4);
          }
          function l2(e4) {
            var r4 = null;
            if (e4 != null) if (t3(e4)) r4 = e4;
            else {
              var o3 = n3(e4.toLowerCase());
              r4 = i3(o3) ? o3 : null;
            }
            return r4;
          }
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsEnumType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsShared"), t3 = e3.unicodeSafeTruncate, n3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), r3 = a2.getFbeventsModules("SignalsFBEventsLogging"), i3 = r3.logTaggedError, l2 = n3.looksLikeHashed, s2 = n3.trim;
          function u2(e4) {
            var n4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, o3 = null, a3 = n4.caseInsensitive, u3 = n4.lowercase, c2 = n4.options, d2 = n4.synonyms, m2 = n4.truncate, p2 = n4.uppercase;
            if (e4 != null && c2 != null && Array.isArray(c2) && c2.length) if (typeof e4 == "string" && l2(e4)) o3 = e4;
            else {
              var _2 = s2(String(e4));
              if (u3 === true && (_2 = _2.toLowerCase()), p2 === true && (_2 = _2.toUpperCase()), m2 != null && m2 !== 0 && (_2 = t3(_2, m2)), r4 && d2 != null) try {
                var f2 = d2[_2];
                f2 != null && (_2 = f2);
              } catch (e5) {
                i3(e5, "gender_synonyms");
              }
              if (a3 === true) {
                for (var g2 = _2.toLowerCase(), h2 = 0; h2 < c2.length; ++h2) if (g2 === c2[h2].toLowerCase()) {
                  _2 = c2[h2];
                  break;
                }
              }
              o3 = c2.indexOf(_2) > -1 ? _2 : null;
            }
            return o3;
          }
          o2.exports = u2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsPhoneNumberType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logError, n3 = e3.logTaggedError, r3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), i3 = r3.looksLikeHashed, l2 = /^0*/, s2 = /(?:(?![0-9\uD800-\uDFFF])[^]|[\uD800-\uDBFF][\uDC00-\uDFFF])/gi, u2 = /^\s*(?:\+|00)/, c2 = { US: ["1", 10, 10], CA: ["1", 10, 10], GB: ["44", 10, 9], IE: ["353", 10, 7], AU: ["61", 9, 9], NZ: ["64", 10, 8], DE: ["49", 15, 5], FR: ["33", 9, 9], IT: ["39", 11, 6], ES: ["34", 9, 9], PT: ["351", 9, 9], NL: ["31", 11, 9], BE: ["32", 9, 8], CH: ["41", 9, 9], AT: ["43", 13, 4], SE: ["46", 9, 7], NO: ["47", 8, 8], DK: ["45", 8, 8], FI: ["358", 10, 5], PL: ["48", 9, 7], CZ: ["420", 9, 9], GR: ["30", 10, 10], RO: ["40", 9, 6], HU: ["36", 9, 8], BR: ["55", 11, 10], MX: ["52", 11, 10], AR: ["54", 11, 10], CL: ["56", 9, 9], CO: ["57", 10, 10], PE: ["51", 9, 8], IN: ["91", 10, 10], ID: ["62", 12, 7], MY: ["60", 10, 8], SG: ["65", 8, 8], PH: ["63", 10, 6], TH: ["66", 9, 8], VN: ["84", 10, 9], JP: ["81", 10, 9], KR: ["82", 10, 5], CN: ["86", 11, 7], HK: ["852", 8, 8], TW: ["886", 9, 8], ZA: ["27", 9, 5], NG: ["234", 10, 7], EG: ["20", 10, 8], AE: ["971", 9, 8], SA: ["966", 9, 9], IL: ["972", 12, 8], TR: ["90", 10, 10], RU: ["7", 10, 10], UA: ["380", 9, 9] }, d2 = 6, m2 = { HU: "06", IT: "" };
          function p2() {
            if (typeof navigator == "undefined" || navigator == null) return null;
            var e4 = navigator.languages, t4 = e4 != null && e4.length > 0 ? e4[0] : navigator.language;
            if (t4 == null || typeof t4 != "string") return null;
            var n4 = t4.split("-");
            if (n4.length < 2) return null;
            var r4 = n4[n4.length - 1].toUpperCase();
            return /^[A-Z]{2}$/.test(r4) ? r4 : null;
          }
          function _2(e4, t4, n4, r4) {
            var o3 = m2[e4];
            if (o3 == null) return n4;
            var a3 = t4.replace(s2, "");
            return o3 === "" ? /^0[1-9]/.test(a3) && a3.length <= r4 ? a3 : n4 : a3.length > r4 && a3.indexOf(o3) === 0 && a3.length - o3.length <= r4 ? a3.slice(o3.length) : n4;
          }
          function f2(e4, t4) {
            try {
              if (u2.test(e4)) return t4;
              var r4 = p2(), o3 = r4 != null ? c2[r4] : null;
              if (r4 == null || o3 == null) return t4;
              var a3 = B(o3, 3), i4 = a3[0], l3 = a3[1], s3 = a3[2], m3 = _2(r4, e4, t4, l3);
              return m3.length < Math.max(d2, s3) || m3.length > l3 || m3.indexOf(i4) === 0 && m3.length - i4.length >= s3 ? m3 : i4 + m3;
            } catch (e5) {
              return n3(e5, "phone_country_code"), t4;
            }
          }
          function g2(e4, n4, r4) {
            try {
              if (e4 == null) return null;
              if (i3(e4)) return e4;
              var o3 = String(e4), a3 = o3.replace(s2, "").replace(l2, "");
              return r4 ? f2(o3, a3) : a3;
            } catch (e5) {
              e5.message = "[normalizePhoneNumber]: ".concat(e5.message), t3(e5);
            }
            return e4;
          }
          o2.exports = g2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsPostalCodeType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), t3 = a2.getFbeventsModules("SignalsFBEventsLogging"), n3 = t3.logTaggedError, r3 = e3.looksLikeHashed, i3 = e3.trim;
          function l2(e4, t4) {
            var o3 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, a3 = null;
            if (e4 != null && typeof e4 == "string") if (r3(e4)) a3 = e4;
            else {
              var l3 = i3(String(e4).toLowerCase().split("-", 1)[0]);
              if (o3) try {
                l3 = l3.replace(/\s+/g, "");
              } catch (e5) {
                n3(e5, "zip_strip_spaces");
              }
              l3.length >= 2 && (a3 = l3);
            }
            return a3;
          }
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("normalizeSignalsFBEventsStringType", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.keys, n3 = a2.getFbeventsModules("SignalsFBEventsShared"), r3 = n3.unicodeSafeTruncate, i3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), l2 = i3.looksLikeHashed, s2 = i3.strip, u2 = a2.getFbeventsModules("SignalsPixelPIIConstants"), c2 = u2.STATE_MAPPINGS, d2 = u2.COUNTRY_MAPPINGS, m2 = a2.getFbeventsModules("SignalsFBEventsLogging"), p2 = m2.logError, _2 = m2.logTaggedError, f2 = /^(?:none|null|undefined|unknown|false|true|other|n\/a|(?:select|choose|please)\b.*)$/i;
          function g2(e4, t4) {
            var n4 = String(e4).trim();
            return f2.test(n4) || t4 && n4.toLowerCase() === "nan";
          }
          function h2(e4) {
            var t4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n4 = null;
            if (e4 != null) if (l2(e4) && typeof e4 == "string") t4.rejectHashed !== true && (n4 = e4);
            else {
              var o3 = String(e4);
              t4.strip != null && (o3 = s2(o3, t4.strip)), t4.lowercase === true ? o3 = o3.toLowerCase() : t4.uppercase === true && (o3 = o3.toUpperCase()), t4.truncate != null && t4.truncate !== 0 && (o3 = r3(o3, t4.truncate)), t4.test != null && t4.test !== "" ? n4 = new RegExp(t4.test).test(o3) ? o3 : null : n4 = o3;
            }
            return n4;
          }
          function y2(e4) {
            return h2(e4, { strip: "whitespace_and_punctuation" });
          }
          function C2(e4, n4) {
            if (e4.length === 2) return e4;
            if (n4[e4] != null) return n4[e4];
            var r4 = O(t3(n4)), o3;
            try {
              for (r4.s(); !(o3 = r4.n()).done; ) {
                var a3 = o3.value;
                if (e4.includes(a3)) {
                  var i4 = n4[a3];
                  return i4;
                }
              }
            } catch (e5) {
              r4.e(e5);
            } finally {
              r4.f();
            }
            return e4.toLowerCase();
          }
          function b2(e4, t4) {
            if (l2(e4) || typeof e4 != "string") return e4;
            var n4 = e4;
            switch (n4 = n4.toLowerCase().trim(), n4 = n4.replace(/[^a-z]/g, ""), n4 = C2(n4, t4), n4.length) {
              case 0:
                return null;
              case 1:
                return n4;
              default:
                return n4.substring(0, 2);
            }
          }
          function v2(e4, t4, n4) {
            if (e4 == null || g2(e4, true)) return null;
            var r4 = e4;
            try {
              r4 = b2(e4, d2);
            } catch (e5) {
              e5.message = "[NormalizeCountry]: " + e5.message, p2(e5);
            }
            return h2(r4, { truncate: 2, strip: "all_non_latin_alpha_numeric", test: "^[a-z]+", lowercase: true });
          }
          function S2(e4, t4, n4) {
            if (e4 == null || g2(e4, false)) return null;
            if (n4) try {
              return h2(e4, { strip: "all_non_latin_alpha_numeric", test: "^[a-z]+", lowercase: true });
            } catch (e5) {
              _2(e5, "state_full_name");
            }
            var r4 = e4;
            try {
              r4 = b2(e4, c2);
            } catch (e5) {
              e5.message = "[NormalizeState]: " + e5.message, p2(e5);
            }
            return h2(r4, { truncate: 2, strip: "all_non_latin_alpha_numeric", test: "^[a-z]+", lowercase: true });
          }
          function R2(e4) {
            return h2(e4, { strip: "all_non_latin_alpha_numeric", test: "^[a-z]+" });
          }
          o2.exports = { normalize: h2, normalizeName: y2, normalizeCity: R2, normalizeState: S2, normalizeCountry: v2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("PixelQueue", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsLogging"), n3 = t3.logWarning, r3 = a2.getFbeventsModules("WebStorage"), i3 = r3.getLocalStorage, l2 = a2.getFbeventsModules("WebStorageMutex"), s2 = a2.getFbeventsModules("SignalsFBEventsPageStatusMonitor"), u2 = s2.initPageStatusMonitor, c2 = s2.subscribeToPageStatus, d2 = 1440 * 60 * 1e3, m2 = 30 * 1e3, p2 = 5;
          function _2(e3) {
            var t4 = e3.prev, n4 = e3.next;
            n4 && (n4.prev = t4), t4 && (t4.next = n4), e3.next = null, e3.prev = null;
          }
          function f2(e3, t4) {
            return { item: e3, next: null, prev: null, retryCount: 0, enqueuedAt: t4 != null ? t4 : Date.now() };
          }
          function g2() {
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e3) {
              var t4 = Math.random() * 16 | 0, n4 = e3 === "x" ? t4 : t4 & 3 | 8;
              return n4.toString(16);
            });
          }
          function h2(e3, t4) {
            var n4;
            return e3 + "^$" + ((n4 = t4 == null ? void 0 : t4.queueNameSuffix) !== null && n4 !== void 0 ? n4 : "");
          }
          var y2 = /* @__PURE__ */ new WeakMap(), C2 = /* @__PURE__ */ new WeakMap(), b2 = /* @__PURE__ */ new WeakMap(), v2 = /* @__PURE__ */ new WeakMap(), S2 = /* @__PURE__ */ new WeakMap(), R2 = /* @__PURE__ */ new WeakMap(), L2 = /* @__PURE__ */ new WeakMap(), E2 = /* @__PURE__ */ new WeakMap(), k2 = /* @__PURE__ */ new WeakMap(), T2 = /* @__PURE__ */ new WeakMap(), x2 = /* @__PURE__ */ new WeakMap(), $2 = /* @__PURE__ */ new WeakMap(), M2 = /* @__PURE__ */ new WeakMap(), B2 = /* @__PURE__ */ new WeakMap(), W2 = /* @__PURE__ */ new WeakMap(), q2 = /* @__PURE__ */ new WeakSet(), U2 = (function() {
            function t4(n4, r4) {
              var o3, a3, i4 = this;
              I(this, t4), P(this, q2), N(this, y2, void 0), N(this, C2, void 0), N(this, b2, void 0), N(this, v2, void 0), N(this, S2, void 0), N(this, R2, void 0), N(this, L2, void 0), N(this, E2, 0), N(this, k2, void 0), N(this, T2, void 0), N(this, x2, void 0), N(this, $2, void 0), N(this, M2, void 0), N(this, B2, void 0), N(this, W2, void 0);
              var l3 = { prev: null, next: null, retryCount: 0, enqueuedAt: 0 };
              A(y2, this, l3), A(C2, this, l3), A(b2, this, l3.next), A(v2, this, n4), A(R2, this, (o3 = r4 == null ? void 0 : r4.queueNameSuffix) !== null && o3 !== void 0 ? o3 : ""), A(S2, this, h2(n4, r4)), A(L2, this, null), A(E2, this, 0), A(k2, this, (a3 = r4 == null ? void 0 : r4.maxAgeInMs) !== null && a3 !== void 0 ? a3 : d2), A($2, this, w(S2, this) + "^$" + g2()), A(x2, this, null), A(M2, this, false), A(B2, this, false), A(W2, this, false), A(T2, this, [c2(function(e3) {
                e3 === "inactive" && F(q2, i4, H2).call(i4);
              })]), typeof e2 != "undefined" && e2.requestAnimationFrame ? e2.requestAnimationFrame(function() {
                return F(q2, i4, z).call(i4);
              }) : setTimeout(function() {
                return F(q2, i4, z).call(i4);
              }, 0);
            }
            return D(t4, [{ key: "setHandler", value: function(t5) {
              return A(L2, this, t5), F(q2, this, Q).call(this), this;
            } }, { key: "enqueue", value: function(t5) {
              F(q2, this, X).call(this, t5), this.isActive() ? F(q2, this, Q).call(this) : F(q2, this, J).call(this);
            } }, { key: "dequeueItem", value: function() {
              if (w(x2, this) != null) return null;
              for (var e3 = w(b2, this); e3 && e3.retryCount >= p2; ) e3 = e3.next;
              return e3 ? (A(b2, this, e3.next), e3) : (A(b2, this, null), null);
            } }, { key: "markItemAsCompleted", value: function(t5) {
              var e3, n4, r4 = t5.prev, o3 = t5.next;
              _2(t5), w(C2, this) === t5 && A(C2, this, r4 != null ? r4 : w(y2, this)), w(b2, this) === t5 && A(b2, this, o3), A(E2, this, (e3 = w(E2, this), n4 = e3--, e3)), this.isActive() || F(q2, this, J).call(this);
            } }, { key: "markItemAsFailed", value: function(t5) {
              var e3 = t5.retryCount || 0, n4 = e3 + 1;
              t5.retryCount = n4, !(n4 >= p2) && (w(C2, this) !== t5 && (_2(t5), w(b2, this) === t5 && A(b2, this, t5.next), F(q2, this, V2).call(this, t5)), this.isActive() && F(q2, this, Q).call(this));
            } }, { key: "markItem", value: function(t5, n4) {
              n4 ? this.markItemAsCompleted(t5) : this.markItemAsFailed(t5);
            } }, { key: "length", value: function() {
              return w(E2, this);
            } }, { key: "isActive", value: function() {
              var e3 = w(x2, this);
              return e3 == null ? true : Date.now() - e3 > m2 ? (F(q2, this, G2).call(this), true) : false;
            } }, { key: "getFullName", value: function() {
              return w(S2, this);
            } }, { key: "getQueueNameSuffix", value: function() {
              return w(R2, this);
            } }, { key: "disableStorage", value: function() {
              A(W2, this, true);
            } }, { key: "destroy", value: function() {
              w(T2, this).forEach(function(e3) {
                return e3();
              });
            } }]);
          })();
          function V2(e3) {
            var t4, n4 = (t4 = w(C2, this)) !== null && t4 !== void 0 ? t4 : w(y2, this);
            n4.next = e3, e3.prev = n4, e3.next = null, A(C2, this, e3), w(b2, this) == null && A(b2, this, e3);
          }
          function H2() {
            w(x2, this) == null && (A(x2, this, Date.now()), F(q2, this, j).call(this));
          }
          function G2() {
            (w(x2, this) != null || !w(M2, this)) && (A(M2, this, true), A(x2, this, null), F(q2, this, z).call(this));
          }
          function z() {
            F(q2, this, Y).call(this), F(q2, this, K).call(this);
          }
          function j() {
            F(q2, this, J).call(this);
          }
          function K() {
            w(E2, this) > 0 && w(L2, this) && w(L2, this).call(this, this);
          }
          function Q() {
            var t4 = this;
            if (!w(B2, this) && !(w(E2, this) === 0 || !w(L2, this))) {
              A(B2, this, true);
              var r4 = function() {
                try {
                  A(B2, t4, false), F(q2, t4, K).call(t4);
                } catch (e3) {
                  n3(e3, "pixel", "qualityChecker");
                }
              };
              typeof e2 != "undefined" && e2.requestAnimationFrame ? e2.requestAnimationFrame(r4) : setTimeout(r4, 0);
            }
          }
          function X(e3, t4) {
            var n4, r4, o3 = f2(e3, t4);
            F(q2, this, V2).call(this, o3), A(E2, this, (n4 = w(E2, this), r4 = n4++, n4));
          }
          function Y() {
            var e3 = this, t4 = i3();
            if (t4) {
              var r4 = this.getFullName() + "^$", o3 = new l2(r4);
              o3.lock(function(o4) {
                var a3 = Date.now() - w(k2, e3);
                try {
                  for (var i4 = 0; i4 < t4.length; i4++) {
                    var l3 = t4.key(i4);
                    if (typeof l3 == "string" && l3.startsWith(r4)) {
                      var s3 = t4.getItem(l3);
                      if (t4.removeItem(l3), s3 != null && s3.startsWith("{")) try {
                        var u3 = JSON.parse(s3);
                        if (u3.ts > a3) {
                          var c3 = O(u3.items), d3;
                          try {
                            for (c3.s(); !(d3 = c3.n()).done; ) {
                              var m3, p3 = d3.value, _3 = (m3 = p3.enqueuedAt) !== null && m3 !== void 0 ? m3 : u3.ts, f3 = p3.item;
                              _3 > a3 && F(q2, e3, X).call(e3, f3, _3);
                            }
                          } catch (e4) {
                            c3.e(e4);
                          } finally {
                            c3.f();
                          }
                        }
                      } catch (e4) {
                      }
                    }
                  }
                } catch (e4) {
                  n3(e4, "pixel", "qualityChecker");
                } finally {
                  o4.unlock(), F(q2, e3, Q).call(e3);
                }
              });
            }
          }
          function J() {
            var e3 = i3();
            if (e3 && !w(W2, this)) {
              var t4 = F(q2, this, Z).call(this);
              if (t4.length === 0) {
                e3.getItem(w($2, this)) != null && e3.removeItem(w($2, this));
                return;
              }
              var r4 = { ts: Date.now(), items: t4 };
              try {
                e3.setItem(w($2, this), JSON.stringify(r4));
              } catch (e4) {
                n3(e4, "pixel", "qualityChecker");
              }
            }
          }
          function Z() {
            for (var e3 = [], t4 = w(y2, this).next, n4 = Date.now() - w(k2, this); t4; ) t4.enqueuedAt > n4 && e3.push({ item: t4.item, enqueuedAt: t4.enqueuedAt }), t4 = t4.next;
            return e3;
          }
          typeof e2 != "undefined" && u2(), o2.exports = U2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsConvertNodeToHTMLElement", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function e3(e4) {
            return (typeof HTMLElement == "undefined" ? "undefined" : G(HTMLElement)) === "object" ? e4 instanceof HTMLElement : e4 !== null && G(e4) === "object" && e4.nodeType === Node.ELEMENT_NODE && typeof e4.nodeName == "string";
          }
          function t3(t4) {
            return e3(t4) ? t4 : null;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsEventPayload", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), t3 = /* @__PURE__ */ new WeakMap(), n3 = (function() {
            function n4() {
              I(this, n4), N(this, t3, void 0), A(t3, this, /* @__PURE__ */ new Map());
            }
            return D(n4, [{ key: "has", value: function(n5) {
              return w(t3, this).has(n5);
            } }, { key: "get", value: function(n5) {
              var e4 = w(t3, this).get(n5);
              return e4 == null || e4.length === 0 ? null : e4[e4.length - 1];
            } }, { key: "getAll", value: function(n5) {
              var e4 = w(t3, this).get(n5);
              return e4 ? R(e4) : null;
            } }, { key: "getEventId", value: function() {
              for (var e4 = ["eid", "eid[]", encodeURIComponent("eid[]")], t4 = 0, n5 = e4; t4 < n5.length; t4++) {
                var r3 = n5[t4], o3 = this.get(r3);
                if (o3 != null && o3.length > 0) return o3;
              }
              return null;
            } }, { key: "getAllParams", value: function() {
              var e4 = [], n5 = O(w(t3, this).entries()), r3;
              try {
                for (n5.s(); !(r3 = n5.n()).done; ) {
                  var o3 = B(r3.value, 2), a3 = o3[0], i3 = o3[1], l2 = O(i3), s2;
                  try {
                    for (l2.s(); !(s2 = l2.n()).done; ) {
                      var u2 = s2.value;
                      e4.push({ name: a3, value: u2 });
                    }
                  } catch (e5) {
                    l2.e(e5);
                  } finally {
                    l2.f();
                  }
                }
              } catch (e5) {
                n5.e(e5);
              } finally {
                n5.f();
              }
              return e4;
            } }, { key: "forEach", value: function(n5) {
              var e4 = O(w(t3, this).entries()), r3;
              try {
                for (e4.s(); !(r3 = e4.n()).done; ) {
                  var o3 = B(r3.value, 2), a3 = o3[0], i3 = o3[1], l2 = O(i3), s2;
                  try {
                    for (l2.s(); !(s2 = l2.n()).done; ) {
                      var u2 = s2.value;
                      n5(a3, u2);
                    }
                  } catch (e5) {
                    l2.e(e5);
                  } finally {
                    l2.f();
                  }
                }
              } catch (t4) {
                e4.e(t4);
              } finally {
                e4.f();
              }
            } }, { key: "set", value: function(n5, r3) {
              return w(t3, this).set(n5, [r3]), this;
            } }, { key: "setFromArray", value: function(n5, r3) {
              return r3.length > 0 && w(t3, this).set(n5, R(r3)), this;
            } }, { key: "setAsDict", value: function(t4, n5) {
              for (var e4 = 0; e4 < n5.length; e4++) this.set("".concat(t4, "[").concat(e4, "]"), n5[e4]);
              return this;
            } }, { key: "append", value: function(n5, r3) {
              var e4 = w(t3, this).get(n5);
              return e4 != null ? e4.push(r3) : w(t3, this).set(n5, [r3]), this;
            } }, { key: "delete", value: function(n5) {
              return w(t3, this).delete(n5), this;
            } }, { key: "merge", value: function(t4) {
              var e4 = this;
              return t4.forEach(function(t5, n5) {
                e4.append(t5, n5);
              }), this;
            } }, { key: "toQueryString", value: function() {
              var e4 = [];
              return this.forEach(function(t4, n5) {
                e4.push("".concat(t4, "=").concat(encodeURIComponent(n5)));
              }), e4.join("&");
            } }, { key: "toFormData", value: function() {
              var t4 = new FormData(), n5 = e3.eval("fix_fbevent_uri_error");
              return this.forEach(function(e4, r3) {
                if (n5) try {
                  t4.append(decodeURIComponent(e4), r3);
                } catch (n6) {
                  t4.append(e4, r3);
                }
                else t4.append(decodeURIComponent(e4), r3);
              }), t4;
            } }, { key: "toObject", value: function() {
              var e4 = {};
              return this.forEach(function(t4, n5) {
                e4[t4] = n5;
              }), e4;
            } }, { key: "toJSON", value: function() {
              return this.getAllParams();
            } }], [{ key: "fromJSON", value: function(t4) {
              var e4 = new n4(), r3 = O(t4), o3;
              try {
                for (r3.s(); !(o3 = r3.n()).done; ) {
                  var a3 = o3.value, i3 = a3.name, l2 = a3.value;
                  e4.append(i3, l2);
                }
              } catch (e5) {
                r3.e(e5);
              } finally {
                r3.f();
              }
              return e4;
            } }]);
          })();
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsEventValidation", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logUserError, n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.hasOwn, i3 = /^[+-]?\d+(\.\d+)?$/, l2 = "number", s2 = "currency_code", u2 = { EGP: 1, NGN: 1, PKR: 1, BDT: 1, UAH: 1, DZD: 1, KES: 1, LKR: 1, AED: 1, ARS: 1, AUD: 1, BOB: 1, BRL: 1, CAD: 1, CHF: 1, CLP: 1, CNY: 1, COP: 1, CRC: 1, CZK: 1, DKK: 1, EUR: 1, GBP: 1, GTQ: 1, HKD: 1, HNL: 1, HUF: 1, IDR: 1, ILS: 1, INR: 1, ISK: 1, JPY: 1, KRW: 1, MOP: 1, MXN: 1, MYR: 1, NIO: 1, NOK: 1, NZD: 1, PEN: 1, PHP: 1, PLN: 1, PYG: 1, QAR: 1, RON: 1, RUB: 1, SAR: 1, SEK: 1, SGD: 1, THB: 1, TRY: 1, TWD: 1, USD: 1, UYU: 1, VEF: 1, VND: 1, ZAR: 1 }, c2 = { value: { isRequired: true, type: l2 }, currency: { isRequired: true, type: s2 } }, d2 = { AddPaymentInfo: {}, AddToCart: {}, AddToWishlist: {}, CompleteRegistration: {}, Contact: {}, CustomEvent: { validationSchema: { event: { isRequired: true } } }, CustomizeProduct: {}, Donate: {}, FindLocation: {}, InitiateCheckout: {}, Lead: {}, PageView: {}, PixelInitialized: {}, Purchase: { validationSchema: c2 }, Schedule: {}, Search: {}, StartTrial: {}, SubmitApplication: {}, Subscribe: {}, ViewContent: {} }, m2 = { agent: true, automaticmatchingconfig: true, codeless: true, tracksingleonly: true, "cbdata.onetrustid": true };
          function p2() {
            return { error: null, warnings: [] };
          }
          function _2(e4) {
            return { error: e4, warnings: [] };
          }
          function f2(e4) {
            return { error: null, warnings: e4 };
          }
          function g2(e4) {
            if (e4) {
              var t4 = e4.toLowerCase(), n4 = m2[t4];
              if (n4 !== true) return _2({ metadata: t4, type: "UNSUPPORTED_METADATA_ARGUMENT" });
            }
            return p2();
          }
          function h2(e4) {
            var t4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            if (!e4) return _2({ type: "NO_EVENT_NAME" });
            var n4 = d2[e4];
            return n4 ? y2(e4, t4, n4) : f2([{ eventName: e4, type: "NONSTANDARD_EVENT" }]);
          }
          function y2(e4, t4, n4) {
            var o3 = n4.validationSchema, a3 = [];
            for (var c3 in o3) if (r3(o3, c3)) {
              var d3 = o3[c3], m3 = t4[c3];
              if (d3) {
                if (d3.isRequired != null && !r3(t4, c3)) return _2({ eventName: e4, param: c3, type: "REQUIRED_PARAM_MISSING" });
                if (d3.type != null && typeof d3.type == "string") {
                  var p3 = true;
                  switch (d3.type) {
                    case l2:
                      {
                        var g3 = (typeof m3 == "string" || typeof m3 == "number") && i3.test("".concat(m3));
                        g3 && Number(m3) < 0 && a3.push({ eventName: e4 || "null", param: c3, type: "NEGATIVE_EVENT_PARAM" }), p3 = g3;
                      }
                      break;
                    case s2:
                      p3 = typeof m3 == "string" && !!u2[m3.toUpperCase()];
                      break;
                  }
                  if (!p3) return _2({ eventName: e4, param: c3, type: "INVALID_PARAM" });
                }
              }
            }
            return f2(a3);
          }
          function C2(e4, n4) {
            var r4 = h2(e4, n4);
            if (r4.error && t3(r4.error), r4.warnings) for (var o3 = 0; o3 < r4.warnings.length; o3++) t3(r4.warnings[o3]);
            return r4;
          }
          o2.exports = { VALID_CURRENCY_CODES: u2, validateEvent: h2, validateEventAndLog: C2, validateMetadata: g2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAddGmailSuffixToEmail", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), t3 = e3.looksLikeHashed, n3 = a2.getFbeventsModules("SignalsFBEventsLogging"), r3 = n3.logError, i3 = a2.getFbeventsModules("SignalsFBEventsUtils"), l2 = i3.hasOwn, s2 = /^[a-z0-9.]{6,30}$/i, u2 = { undefined: true, unknown: true };
          function c2(e4) {
            var t4 = e4.trim();
            return s2.test(t4) && !l2(u2, t4.toLowerCase());
          }
          function d2(e4) {
            try {
              if (e4 == null || G(e4) !== "object") return e4;
              var n4 = e4.em;
              n4 != null && typeof n4 == "string" && c2(n4) && !t3(n4) && !n4.includes("@") && (e4.em = n4 + "@gmail.com");
              var o3 = e4.email;
              o3 != null && typeof o3 == "string" && c2(o3) && !t3(o3) && !o3.includes("@") && (e4.email = o3 + "@gmail.com");
            } catch (e5) {
              e5.message = "[NormalizeAddSuffix]:" + e5.message, r3(e5);
            }
            return e4;
          }
          o2.exports = d2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAdvertiserFiredEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID");
          function n3(e4) {
            var n4 = t3(e4);
            return n4 != null ? [n4] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsAdvertiserFireState", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsAdvertiserFiredEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsUtils"), n3 = t3.hasOwn, r3 = {};
          function i3(t4) {
            t4 == null || t4 === "" || n3(r3, t4) || (r3[t4] = true, e3.trigger(t4));
          }
          function l2(e4) {
            return n3(r3, e4);
          }
          o2.exports = { hasAdvertiserFired: l2, recordAdvertiserFire: i3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAsyncParamUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsSendEventImpl");
          function t3(e4) {
            for (e4.asyncParamPromisesAllSettled = true; e4.eventQueue.length > 0; ) {
              var t4 = e4.eventQueue.shift();
              t4 != null && n3(e4, t4);
            }
          }
          function n3(t4, n4) {
            var r4 = R(t4.asyncParamFetchers.values()), o3 = O(r4), a3;
            try {
              for (o3.s(); !(a3 = o3.n()).done; ) {
                var i3 = a3.value, l2 = i3.callback;
                l2 != null && l2(i3.result, n4, t4);
              }
            } catch (e4) {
              o3.e(e4);
            } finally {
              o3.f();
            }
            e3(n4, t4);
          }
          function r3(e4) {
            var n4 = R(e4.asyncParamFetchers.keys());
            Promise.allSettled(R(e4.asyncParamFetchers.values()).map(function(e5) {
              return e5.request;
            })).then(function(r4) {
              e4.asyncParamPromisesAllSettled = true, r4.forEach(function(t4, r5) {
                if (t4.status === "fulfilled") {
                  var o3 = n4[r5], a3 = e4.asyncParamFetchers.get(o3);
                  a3 != null && a3.result == null && (a3.result = t4.value, e4.asyncParamFetchers.set(o3, a3));
                }
              }), t3(e4);
            });
          }
          o2.exports = { flushAsyncParamEventQueue: t3, registerAsyncParamAllSettledListener: r3, appendAsyncParamsAndSendEvent: n3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAutomaticMatchingAIConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = e3.coerce, r3 = t3.objectWithFields({ key: t3.string(), selector: t3.string(), type: t3.string() }), i3 = function(t4) {
            return t4 == null ? null : n3(t4, r3);
          }, l2 = t3.objectWithFields({ rules: t3.allowNull(t3.mapOf(i3)), activeRuleIds: t3.allowNull(t3.arrayOf(t3.string())), activeTransmissionKeys: t3.allowNull(t3.arrayOf(t3.string())), maxValuesPerKey: t3.allowNull(t3.number()), maxElementsPerRule: t3.allowNull(t3.number()), selectedMatchKeys: t3.allowNull(t3.arrayOf(t3.string())), transmissionEnabledKeys: t3.allowNull(t3.arrayOf(t3.string())) });
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAutomaticMatchingRegexConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ maxCandidateLength: t3.allowNull(t3.number()), maxDepth: t3.allowNull(t3.number()), maxKeysPerNode: t3.allowNull(t3.number()), maxMatches: t3.allowNull(t3.number()), maxNodes: t3.allowNull(t3.number()), maxRootKeys: t3.allowNull(t3.number()), maxScanMs: t3.allowNull(t3.number()) }), r3 = t3.objectWithFields({ maxCandidateLength: t3.number(), maxDepth: t3.number(), maxKeysPerNode: t3.number(), maxMatches: t3.number(), maxNodes: t3.number(), maxRootKeys: t3.number(), maxScanMs: t3.number(), profileLimits: t3.allowNull(t3.mapOf(n3)) });
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsAutomaticPageViewEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent");
          function t3() {
            return [];
          }
          o2.exports = new e3(t3);
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsBaseEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.map, n3 = e3.keys, r3 = (function() {
            function e4(t4) {
              I(this, e4), S(this, "_regKey", 0), S(this, "_subscriptions", {}), this._coerceArgs = t4 || null;
            }
            return D(e4, [{ key: "listen", value: function(t4) {
              var e5 = this, n4 = "".concat(this._regKey++);
              return this._subscriptions[n4] = t4, function() {
                delete e5._subscriptions[n4];
              };
            } }, { key: "listenOnce", value: function(t4) {
              var e5 = null, n4 = function() {
                return e5 && e5(), e5 = null, t4.apply(void 0, arguments);
              };
              return e5 = this.listen(n4), e5;
            } }, { key: "trigger", value: function() {
              for (var e5 = this, r4 = arguments.length, o3 = new Array(r4), a3 = 0; a3 < r4; a3++) o3[a3] = arguments[a3];
              return t3(n3(this._subscriptions), function(t4) {
                if (t4 in e5._subscriptions && e5._subscriptions[t4] != null) {
                  var n4;
                  return (n4 = e5._subscriptions)[t4].apply(n4, o3);
                } else return null;
              });
            } }, { key: "triggerWeakly", value: function() {
              var e5 = this._coerceArgs != null ? this._coerceArgs.apply(this, arguments) : null;
              return e5 == null ? [] : this.trigger.apply(this, R(e5));
            } }]);
          })();
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsBotBlockingConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ rules: t3.objectWithFields({ spider_bot_rules: t3.string(), browser_patterns: t3.string(), doc_link_exemption: t3.allowNull(t3.objectWithFields({ token: t3.string(), doc_link: t3.string() })) }) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsBrowserPropertiesConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ delayInMs: t3.allowNull(t3.number()), enableEventSuppression: t3.allowNull(t3.boolean()), enableBackupTimeout: t3.allowNull(t3.boolean()), experiment: t3.allowNull(t3.string()), fbcParamsConfig: t3.allowNull(t3.objectWithFields({ params: t3.allowNull(t3.arrayOf(t3.objectWithFields({ ebp_path: t3.string(), prefix: t3.string(), query: t3.string() }))) })), enableFbcParamSplitIOS: t3.allowNull(t3.boolean()), enableFbcParamSplitAndroid: t3.allowNull(t3.boolean()), enableAemSourceTagToLocalStorage: t3.allowNull(t3.boolean()), enableEBPaaP: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsBrowserPropertiesPlatformConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enableIOS: t3.allowNull(t3.boolean()), enableAndroid: t3.allowNull(t3.boolean()), platformKeys: t3.allowNull(t3.arrayOf(t3.string())), usePlatformKeys: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsBufferConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ delayInMs: t3.number(), experimentName: t3.allowNull(t3.string()), enableMultiEid: t3.allowNull(t3.boolean()), onlyBufferPageView: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsButtonClickedEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = new e3();
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCCRuleEvaluatorConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ ccRules: t3.allowNull(t3.arrayOf(t3.allowNull(t3.objectWithFields({ id: t3.allowNull(t3.stringOrNumber()), rule: t3.allowNull(t3.objectOrString()) })))), wcaRules: t3.allowNull(t3.arrayOf(t3.allowNull(t3.objectWithFields({ id: t3.allowNull(t3.stringOrNumber()), rule: t3.allowNull(t3.objectOrString()) })))), valueRules: t3.allowNull(t3.arrayOf(t3.allowNull(t3.objectWithFields({ id: t3.allowNull(t3.stringOrNumber()), rule: t3.allowNull(t3.objectOrString()) })))), blacklistedIframeReferrers: t3.allowNull(t3.mapOf(t3.boolean())) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCensor", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.each, n3 = e3.map;
          function r3(e4) {
            if (e4 == null) return null;
            if (e4 === "") return "";
            var t4;
            if (typeof e4 == "number") t4 = e4.toString();
            else if (typeof e4 == "string") t4 = e4;
            else return null;
            var n4 = /[A-Z]/g, r4 = /[a-z]/g, o3 = /[0-9]/g, a3 = /(?:[\0-\x1F0-9A-Za-z\x7F-\u201C\u201E-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, i4 = t4.replace(n4, "^");
            return i4 = i4.replace(r4, "*"), i4 = i4.replace(o3, "#"), i4 = i4.replace(a3, "~"), i4;
          }
          var i3 = ["ph", "phone", "em", "email", "fn", "ln", "f_name", "l_name", "external_id", "gender", "db", "dob", "ct", "st", "zp", "country", "city", "state", "zip", "zip_code", "cn", "firstName", "surname", "pn", "name", "lastName", "bd", "first_name", "address", "last_name", "birthday", "email_preferences_token", "consent_global_email_nl", "consent_global_email_drip", "consent_fide_email_nl", "consent_fide_email_drip", "$country", "$city", "$gender", "dOB", "user_email", "email_sha256", "primaryPhone", "lastNameEng", "firstNameEng", "eMailAddress", "pp", "postcode", "profile_name", "account_name", "email_paypal", "fbq_custom_name"], l2 = n3(i3, function(e4) {
            return "ud[".concat(e4, "]");
          }).concat(n3(i3, function(e4) {
            return "udff[".concat(e4, "]");
          }));
          function s2(e4) {
            var n4 = {};
            return t3(i3, function(t4) {
              var o3 = r3(e4[t4]);
              o3 != null && (n4[t4] = o3);
            }), n4;
          }
          o2.exports = { censoredIneligibleKeysWithUD: l2, getCensoredPayload: s2, censorPII: r3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCheckGateEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = new e3();
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsClientHintConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ delayInMs: t3.allowNull(t3.number()), disableBackupTimeout: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsClientSidePixelForkingConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ forkedPixelIds: t3.allowNull(t3.arrayOf(t3.string())), forkedPixelIdsInBrowserChannel: t3.allowNull(t3.arrayOf(t3.string())), forkedPixelIdsInServerChannel: t3.allowNull(t3.arrayOf(t3.string())), forkedPixelsInBrowserChannel: t3.arrayOf(t3.objectWithFields({ destination_pixel_id: t3.string(), domains: t3.allowNull(t3.arrayOf(t3.string())) })), forkedPixelsInServerChannel: t3.arrayOf(t3.objectWithFields({ destination_pixel_id: t3.string(), domains: t3.allowNull(t3.arrayOf(t3.string())) })) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceAutomaticMatchingAIConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = a2.getFbeventsModules("SignalsFBEventsAutomaticMatchingAIConfigTypedef");
          function r3(e4) {
            return t3(e4, n3);
          }
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceAutomaticMatchingConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = e3.Typed, r3 = n3.objectWithFields({ selectedMatchKeys: n3.arrayOf(n3.string()) });
          function i3(e4) {
            return t3(e4, r3);
          }
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceAutomaticMatchingRegexConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = a2.getFbeventsModules("SignalsFBEventsAutomaticMatchingRegexConfigTypedef");
          function r3(e4) {
            return t3(e4, n3);
          }
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceBatchingConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = e3.coerce, r3 = e3.enforce, i3 = t3.objectWithFields({ max_batch_size: t3.number(), wait_time_ms: t3.number() }), l2 = function(o3) {
            var e4 = n3(o3, i3);
            return e4 != null ? { batchWaitTimeMs: e4.wait_time_ms, maxBatchSize: e4.max_batch_size } : r3(o3, t3.objectWithFields({ batchWaitTimeMs: t3.number(), maxBatchSize: t3.number() }));
          };
          o2.exports = function(e4) {
            return n3(e4, l2);
          };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceInferredEventsConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = e3.Typed, r3 = n3.objectWithFields({ buttonSelector: n3.allowNull(n3.enumeration({ EXTENDED: "extended" })), disableRestrictedData: n3.allowNull(n3.boolean()), maxButtonHeight: n3.allowNull(n3.number()), tagIncrementalButtonClicks: n3.allowNull(n3.boolean()), tagUntrustedButtonClicks: n3.allowNull(n3.boolean()), requireIncrementalPII: n3.allowNull(n3.boolean()), sendLowValueIncrementalClicks: n3.allowNull(n3.boolean()), sendIABIncrementalClicks: n3.allowNull(n3.boolean()), maxButtonTextLength: n3.allowNull(n3.number()), stepOverContentlessAncestors: n3.allowNull(n3.boolean()), stepOverUndersizedAncestors: n3.allowNull(n3.boolean()), acceptShortButtonLabels: n3.allowNull(n3.boolean()), traverseShadowRoots: n3.allowNull(n3.boolean()) });
          function i3(e4) {
            return t3(e4, r3);
          }
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceParameterExtractors", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.map, n3 = a2.getFbeventsModules("signalsFBEventsCoerceStandardParameter"), r3 = n3.coerceStandardParmeter, i3 = n3.coerceParameterName;
          function l2(e4) {
            if (e4 == null || G(e4) !== "object") return null;
            var t4 = e4.domain_uri, n4 = e4.event_type, r4 = e4.extractor_type, o3 = e4.id, a3 = typeof t4 == "string" ? t4 : null, i4 = n4 != null && typeof n4 == "string" && n4 !== "" ? n4 : null, l3 = o3 != null && typeof o3 == "string" && o3 !== "" ? o3 : null, s3 = r4 === "CONSTANT_VALUE" || r4 === "CSS" || r4 === "GLOBAL_VARIABLE" || r4 === "GTM" || r4 === "JSON_LD" || r4 === "META_TAG" || r4 === "OPEN_GRAPH" || r4 === "RDFA" || r4 === "SCHEMA_DOT_ORG" || r4 === "URI" ? r4 : null;
            return a3 != null && i4 != null && l3 != null && s3 != null ? { domain_uri: a3, event_type: i4, extractor_type: s3, id: l3 } : null;
          }
          function s2(e4) {
            if (e4 == null || G(e4) !== "object") return null;
            var t4 = e4.extractor_config;
            if (t4 == null || G(t4) !== "object") return null;
            var n4 = t4.parameter_type, o3 = t4.value, a3 = t4.custom_parameter_name, l3 = i3(a3), s3 = r3(n4), u3 = null;
            l3 != null && (u3 = l3, s3 == null && (s3 = l3));
            var c3 = o3 != null && typeof o3 == "string" && o3 !== "" ? o3 : null;
            return s3 != null && c3 != null ? u3 != null ? { parameter_type: s3, value: c3, custom_parameter_name: u3 } : { parameter_type: s3, value: c3 } : null;
          }
          function u2(e4) {
            if (e4 == null || G(e4) !== "object") return null;
            var t4 = e4.parameter_type, n4 = e4.selector, o3 = e4.custom_parameter_name, a3 = i3(o3), l3 = r3(t4), s3 = null;
            a3 != null && (s3 = a3, l3 == null && (l3 = a3));
            var u3 = n4 != null && typeof n4 == "string" && n4 !== "" ? n4 : null;
            return l3 != null && u3 != null ? s3 != null ? { parameter_type: l3, selector: u3, custom_parameter_name: s3 } : { parameter_type: l3, selector: u3 } : null;
          }
          function c2(e4) {
            if (e4 == null || G(e4) !== "object") return null;
            var n4 = e4.extractor_config;
            if (n4 == null || G(n4) !== "object") return null;
            var r4 = n4.parameter_selectors;
            if (Array.isArray(r4)) {
              var o3 = t3(r4, u2), a3 = [], i4 = O(o3), l3;
              try {
                for (i4.s(); !(l3 = i4.n()).done; ) {
                  var s3 = l3.value;
                  s3 != null && a3.push(s3);
                }
              } catch (e5) {
                i4.e(e5);
              } finally {
                i4.f();
              }
              if (o3.length === a3.length) return { parameter_selectors: a3 };
            }
            return null;
          }
          function d2(e4) {
            if (e4 == null || G(e4) !== "object") return null;
            var t4 = e4.extractor_config;
            if (t4 == null || G(t4) !== "object") return null;
            var n4 = t4.context, o3 = t4.parameter_type, a3 = t4.value, l3 = t4.custom_parameter_name, s3 = n4 != null && typeof n4 == "string" && n4 !== "" ? n4 : null, u3 = i3(l3), c3 = r3(o3), d3 = null;
            u3 != null && (d3 = u3, c3 == null && (c3 = u3));
            var m3 = a3 != null && typeof a3 == "string" && a3 !== "" ? a3 : null;
            return s3 != null && c3 != null && m3 != null ? d3 != null ? { context: s3, parameter_type: c3, value: m3, custom_parameter_name: d3 } : { context: s3, parameter_type: c3, value: m3 } : null;
          }
          function m2(e4) {
            var t4 = l2(e4);
            if (t4 == null || e4 == null || G(e4) !== "object") return null;
            var n4 = t4.domain_uri, r4 = t4.event_type, o3 = t4.extractor_type, a3 = t4.id;
            if (o3 === "CSS") {
              var i4 = c2(e4);
              if (i4 != null) return { domain_uri: n4, event_type: r4, extractor_config: i4, extractor_type: "CSS", id: a3 };
            }
            if (o3 === "CONSTANT_VALUE") {
              var u3 = s2(e4);
              if (u3 != null) return { domain_uri: n4, event_type: r4, extractor_config: u3, extractor_type: "CONSTANT_VALUE", id: a3 };
            }
            if (o3 === "GLOBAL_VARIABLE") return { domain_uri: n4, event_type: r4, extractor_type: "GLOBAL_VARIABLE", id: a3 };
            if (o3 === "GTM") return { domain_uri: n4, event_type: r4, extractor_type: "GTM", id: a3 };
            if (o3 === "JSON_LD") return { domain_uri: n4, event_type: r4, extractor_type: "JSON_LD", id: a3 };
            if (o3 === "META_TAG") return { domain_uri: n4, event_type: r4, extractor_type: "META_TAG", id: a3 };
            if (o3 === "OPEN_GRAPH") return { domain_uri: n4, event_type: r4, extractor_type: "OPEN_GRAPH", id: a3 };
            if (o3 === "RDFA") return { domain_uri: n4, event_type: r4, extractor_type: "RDFA", id: a3 };
            if (o3 === "SCHEMA_DOT_ORG") return { domain_uri: n4, event_type: r4, extractor_type: "SCHEMA_DOT_ORG", id: a3 };
            if (o3 === "URI") {
              var m3 = d2(e4);
              if (m3 != null) return { domain_uri: n4, event_type: r4, extractor_config: m3, extractor_type: "URI", id: a3 };
            }
            return null;
          }
          o2.exports = m2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoercePixelID", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logUserError, n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.Typed, i3 = n3.coerce, l2 = /^\d+$/;
          function s2(e4) {
            return e4 === void 0 ? "undefined" : e4 === null ? "null" : typeof e4 == "string" ? e4 === "" ? "an empty string" : l2.test(e4) ? "a ".concat(e4.length, "-digit string") : "a non-numeric string" : typeof e4 == "number" ? isNaN(e4) ? "NaN" : isFinite(e4) ? e4 < 0 ? "a negative number" : e4 % 1 !== 0 ? "a decimal number" : "a number too large to be exact" : "a non-finite number" : "a value of type ".concat(G(e4));
          }
          function u2(e4) {
            var n4 = i3(e4, r3.fbid());
            return n4 == null ? (t3({ pixelID: s2(e4), type: "INVALID_PIXEL_ID" }), null) : n4;
          }
          o2.exports = u2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCoerceStandardParameter", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = ["content_category", "content_ids", "content_name", "content_type", "currency", "contents", "num_items", "order_id", "predicted_ltv", "search_string", "status", "subscription_id", "value", "id", "item_price", "quantity", "ct", "db", "em", "external_id", "fn", "ge", "ln", "namespace", "ph", "st", "zp"];
          function t3(t4) {
            var n4;
            return typeof t4 != "string" ? null : (n4 = e3.find(function(e4) {
              return e4 === t4;
            })) !== null && n4 !== void 0 ? n4 : null;
          }
          function n3(e4) {
            return typeof e4 != "string" || !/^[a-zA-Z0-9_]{1,100}$/.test(e4) ? null : e4;
          }
          o2.exports = { coerceStandardParmeter: t3, coerceParameterName: n3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsComparedManagers", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsURLManager"), r3 = a2.getFbeventsModules("SignalsFBEventsCookieManager"), i3 = a2.getFbeventsModules("SignalsFBEventsRawCookieOps"), l2 = i3.readCookieRaw, s2 = i3.doRawCookieWrite, u2 = a2.getFbeventsModules("SignalsFBEventsLogging"), c2 = u2.logWarning, d2 = false;
          function m2(e4) {
            d2 = e4;
          }
          function p2() {
            var t3 = n2.href, r4 = e3.getURL();
            return t3 !== r4 && c2(new Error("[URLManager] getURL mismatch: control=".concat(t3, ", test=").concat(r4))), d2 ? r4 : t3;
          }
          function _2() {
            var n3 = t2.referrer, r4 = e3.getReferrer();
            return n3 !== r4 && c2(new Error("[URLManager] getReferrer mismatch: control=".concat(n3, ", test=").concat(r4))), d2 ? r4 : n3;
          }
          function f2(e4) {
            var t3 = l2(e4), n3 = r3.getCookieRaw(e4);
            return t3 !== n3 && c2(new Error("[CookieManager] getCookieRaw mismatch: cookie name=".concat(e4))), d2 ? n3 : t3;
          }
          function g2(e4) {
            d2 ? r3.setCookieRaw(e4) : s2(e4);
          }
          o2.exports = { getComparedURL: p2, getComparedReferrer: _2, getComparedCookieRaw: f2, setComparedCookieRaw: g2, setRolloutEnabled: m2, updateCookieCache: r3.updateCookieCache };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsConfigLoadedEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID");
          function n3(e4) {
            var n4 = t3(e4);
            return n4 != null ? [n4] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsConfigStore", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsCoerceAutomaticMatchingConfig"), t3 = a2.getFbeventsModules("signalsFBEventsCoerceAutomaticMatchingAIConfig"), n3 = a2.getFbeventsModules("signalsFBEventsCoerceAutomaticMatchingRegexConfig"), r3 = a2.getFbeventsModules("signalsFBEventsCoerceBatchingConfig"), i3 = a2.getFbeventsModules("signalsFBEventsCoerceInferredEventsConfig"), l2 = a2.getFbeventsModules("signalsFBEventsCoercePixelID"), s2 = a2.getFbeventsModules("SignalsFBEventsLogging"), u2 = s2.logError, c2 = a2.getFbeventsModules("SignalsFBEventsUtils"), d2 = c2.hasOwn, m2 = a2.getFbeventsModules("SignalsFBEventsQE"), p2 = a2.getFbeventsModules("SignalsFBEventsBrowserPropertiesConfigTypedef"), _2 = a2.getFbeventsModules("SignalsFBEventsBufferConfigTypedef"), f2 = a2.getFbeventsModules("SignalsFBEventsESTRuleEngineConfigTypedef"), g2 = a2.getFbeventsModules("SignalsFBEventsDataProcessingOptionsConfigTypedef"), h2 = a2.getFbeventsModules("SignalsFBEventsDisabledExtensionsConfigTypedef"), y2 = a2.getFbeventsModules("SignalsFBEventsDefaultCustomDataConfigTypedef"), C2 = a2.getFbeventsModules("SignalsFBEventsMicrodataConfigTypedef"), b2 = a2.getFbeventsModules("SignalsFBEventsOpenBridgeConfigTypedef"), v2 = a2.getFbeventsModules("SignalsFBEventsParallelFireConfigTypedef"), R2 = a2.getFbeventsModules("SignalsFBEventsProhibitedSourcesTypedef"), L2 = a2.getFbeventsModules("SignalsFBEventsTriggerSgwPixelTrackCommandConfigTypedef"), E2 = a2.getFbeventsModules("SignalsFBEventsTyped"), k2 = E2.Typed, T2 = E2.coerce, x2 = a2.getFbeventsModules("SignalsFBEventsUnwantedDataTypedef"), $2 = a2.getFbeventsModules("SignalsFBEventsEventValidationConfigTypedef"), P2 = a2.getFbeventsModules("SignalsFBEventsProtectedDataModeConfigTypedef"), N2 = a2.getFbeventsModules("SignalsFBEventsClientHintConfigTypedef"), M2 = a2.getFbeventsModules("SignalsFBEventsCCRuleEvaluatorConfigTypedef"), w2 = a2.getFbeventsModules("SignalsFBEventsRestrictedDomainsConfigTypedef"), A2 = a2.getFbeventsModules("SignalsFBEventsIABPCMAEBridgeConfigTypedef"), F2 = a2.getFbeventsModules("SignalsFBEventsCookieDeprecationLabelConfigTypedef"), O2 = a2.getFbeventsModules("SignalsFBEventsUnwantedEventsConfigTypedef"), B2 = a2.getFbeventsModules("SignalsFBEventsUnwantedEventNamesConfigTypedef"), W2 = a2.getFbeventsModules("SignalsFBEventsUnwantedParamsConfigTypedef"), q2 = a2.getFbeventsModules("SignalsFBEventsStandardParamChecksConfigTypedef"), U2 = a2.getFbeventsModules("SignalsFBEventsSmartSetupPixelConfigTypedef"), V2 = a2.getFbeventsModules("SignalsFBEventsClientSidePixelForkingConfigTypedef"), H2 = a2.getFbeventsModules("SignalsFBEventsCookieConfigTypedef"), G2 = a2.getFbeventsModules("SignalsFBEventsGatingConfigTypedef"), z = a2.getFbeventsModules("SignalsFBEventsProhibitedPixelConfigTypedef"), j = a2.getFbeventsModules("SignalsFBEventsWebchatConfigTypedef"), K = a2.getFbeventsModules("SignalsFBEventsImagePixelOpenBridgeConfigTypedef"), Q = a2.getFbeventsModules("SignalsFBEventsBotBlockingConfigTypedef"), X = a2.getFbeventsModules("SignalsFBEventsQualityCheckerConfigTypedef"), Y = a2.getFbeventsModules("SignalsFBEventsMetaQEConfigTypedef"), J = a2.getFbeventsModules("SignalsFBEventsGoogleAnalyticsBridgeConfigTypedef"), Z = a2.getFbeventsModules("SignalsFBEventsBrowserPropertiesPlatformConfigTypedef"), ee = a2.getFbeventsModules("SignalsFBEventsMicrodataFieldTransmissionConfigTypedef"), te = a2.getFbeventsModules("SignalsFBEventsRegexParamFilterConfigTypedef"), ne = a2.getFbeventsModules("SignalsFBEventsMicrodataCoverageConfigTypedef"), re = ne.SignalsFBEventsMicrodataCoverageConfigTypedef, oe = a2.getFbeventsModules("SignalsFBEventsHighIntentVisitConfigTypedef"), ae = oe.SignalsFBEventsHighIntentVisitConfigTypedef, ie = a2.getFbeventsModules("SignalsFBEventsDeliveryCheckConfigTypedef"), le = ie.SignalsFBEventsDeliveryCheckConfigTypedef, se = a2.getFbeventsModules("SignalsFBEventsShopifySandboxContextConfigTypedef"), ue = a2.getFbeventsModules("SignalsFBEventsShopifySandboxConfigTypedef"), ce = a2.getFbeventsModules("SignalsFBEventsSkipOpenBridgeConfigTypedef"), de = a2.getFbeventsModules("SignalsFBEventsPDLExplicitUserDataConfigTypedef"), me = a2.getFbeventsModules("SignalsFBEventsVVPConfigTypedef"), pe = a2.getFbeventsModules("SignalsFBEventsWebTeeConfigTypedef"), _e = "global", fe = { automaticMatching: e3, automaticMatchingRegex: n3, automaticMatchingAI: t3, openbridge: b2, batching: r3, inferredEvents: i3, microdata: C2, prohibitedSources: R2, unwantedData: x2, dataProcessingOptions: g2, parallelfire: v2, buffer: _2, browserProperties: p2, defaultCustomData: y2, estRuleEngine: f2, eventValidation: $2, protectedDataMode: P2, clientHint: N2, ccRuleEvaluator: M2, restrictedDomains: w2, IABPCMAEBridge: A2, cookieDeprecationLabel: F2, unwantedEvents: O2, unwantedEventNames: B2, unwantedParams: W2, standardParamChecks: q2, smartSetup: U2, clientSidePixelForking: V2, cookie: H2, gating: G2, prohibitedPixels: z, triggersgwpixeltrackcommand: L2, webchat: j, imagepixelopenbridge: K, botblocking: Q, disabledExtensions: h2, qualityChecker: X, metaQE: Y, googleAnalyticsBridge: J, browserPropertiesPlatform: Z, microdataFieldTransmission: ee, regexParamFilter: te, microdataCoverage: re, highIntentVisit: ae, deliveryCheck: le, shopifySandboxContext: se, shopifySandbox: ue, skipOpenbridge: ce, pdlExplicitUserData: de, vvp: me, webTee: pe };
          function ge() {
            for (var e4 = {}, t4 = Object.keys(fe), n4 = 0; n4 < t4.length; n4++) e4[t4[n4]] = {};
            return e4;
          }
          var he = (function() {
            function e4() {
              I(this, e4), S(this, "_configStore", ge());
            }
            return D(e4, [{ key: "set", value: function(t4, n4, r4) {
              var e5 = t4 == null ? _e : l2(t4);
              if (e5 != null) {
                var o3 = ye(n4);
                o3 != null && this._configStore[o3] != null && (this._configStore[o3][e5] = fe[o3] != null ? fe[o3](r4) : r4);
              }
            } }, { key: "setExperimental", value: function(t4) {
              var e5 = k2.objectWithFields({ config: k2.object(), experimentName: k2.string(), pixelID: l2, pluginName: k2.string() }), n4 = T2(t4, e5);
              if (n4 != null) {
                var r4 = n4.config, o3 = n4.experimentName, a3 = n4.pixelID, i4 = n4.pluginName;
                m2.isInTest(o3) && this.set(a3, i4, r4);
              }
            } }, { key: "get", value: function(t4, n4) {
              return this._configStore[n4][t4 != null ? t4 : _e];
            } }, { key: "getWithGlobalFallback", value: function(t4, n4) {
              var e5 = _e, r4 = this._configStore[n4];
              return t4 != null && d2(r4, t4) && (e5 = t4), r4[e5];
            } }, { key: "getAutomaticMatchingConfig", value: function(t4) {
              return u2(new Error("Calling legacy api getAutomaticMatchingConfig")), this.get(t4, "automaticMatching");
            } }, { key: "getInferredEventsConfig", value: function(t4) {
              return u2(new Error("Calling legacy api getInferredEventsConfig")), this.get(t4, "inferredEvents");
            } }]);
          })();
          function ye(e4) {
            var t4, n4 = T2(e4, k2.string());
            if (n4 == null) return null;
            var r4 = Object.keys(fe);
            return (t4 = r4.find(function(e5) {
              return e5 === n4;
            })) !== null && t4 !== void 0 ? t4 : null;
          }
          var Ce = new he();
          o2.exports = Ce;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCookieConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ fbcParamsConfig: t3.allowNull(t3.objectWithFields({ params: t3.allowNull(t3.arrayOf(t3.objectWithFields({ ebp_path: t3.string(), prefix: t3.string(), query: t3.string() }))) })), enableFbcParamSplitAll: t3.allowNull(t3.boolean()), maxMultiFbcQueueSize: t3.allowNull(t3.number()), enableFbcParamSplitSafariOnly: t3.allowNull(t3.boolean()), enableAemSourceTagToLocalStorage: t3.allowNull(t3.boolean()), enableBetterFbcDetection: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCookieDeprecationLabelConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ delayInMs: t3.allowNull(t3.number()), disableBackupTimeout: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCookieManager", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsRawCookieOps"), t3 = e3.readCookieRaw, n3 = e3.doRawCookieWrite, r3 = [];
          function i3(e4) {
            for (var n4 = 0; n4 < r3.length; n4++) {
              var o3 = r3[n4];
              if (o3 != null && !o3.disabled) return o3.getCookieRaw(e4);
            }
            return t3(e4);
          }
          function l2(e4) {
            for (var t4 = 0; t4 < r3.length; t4++) {
              var o3 = r3[t4];
              if (o3 != null && !o3.disabled && o3.setCookieRaw != null) {
                o3.setCookieRaw(e4);
                return;
              }
            }
            n3(e4);
          }
          function s2(e4, t4) {
            for (var n4 = 0; n4 < r3.length; n4++) {
              var o3 = r3[n4];
              if (o3 != null && !o3.disabled && o3.updateCookieCache != null) {
                o3.updateCookieCache(e4, t4);
                return;
              }
            }
          }
          o2.exports = { providers: r3, getCookieRaw: i3, setCookieRaw: l2, updateCookieCache: s2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsCorrectPIIPlacement", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logError, n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.each, i3 = n3.keys, l2 = a2.getFbeventsModules("SignalsPixelPIIUtils"), s2 = l2.isZipCode, u2 = a2.getFbeventsModules("SignalsPixelPIIUtils"), c2 = u2.isEmail, d2 = u2.isPhoneNumber, m2 = u2.getGenderCharacter, p2 = a2.getFbeventsModules("SignalsPixelPIIConstants"), _2 = p2.PII_KEYS_TO_ALIASES_EXPANDED, f2 = { external_id: true, extern_id: true, uid: true, userid: true, subscription_id: true, lead_id: true, order_id: true, fb_login_id: true, partner_id: true, fbp: true, fbc: true, madid: true };
          function g2(e4) {
            try {
              if (e4 == null || G(e4) !== "object") return e4;
              var n4 = {};
              r3(i3(e4), function(t4) {
                typeof t4 == "string" && typeof t4.toLowerCase == "function" ? n4[t4.toLowerCase()] = e4[t4] : n4[t4] = e4[t4];
              }), r3(i3(_2), function(t4) {
                if (e4[t4] == null) {
                  var o3 = _2[t4];
                  r3(o3, function(r4) {
                    e4[t4] == null && r4 in n4 && n4[r4] != null && (e4[t4] = n4[r4]);
                  });
                }
              }), r3(i3(e4), function(t4) {
                var n5 = e4[t4];
                if (n5 != null && !(typeof t4 == "string" && f2[t4.toLowerCase()] === true)) {
                  if (e4.em == null && c2(n5)) {
                    e4.em = n5;
                    return;
                  }
                  if (e4.ph == null && d2(n5)) {
                    e4.ph = n5;
                    return;
                  }
                  if (e4.zp == null && s2(n5)) {
                    e4.zp = n5;
                    return;
                  }
                  if (e4.ge == null && typeof n5 == "string" && typeof n5.toLowerCase == "function" && (m2(n5.toLowerCase()) == "m" || m2(n5.toLowerCase()) == "f")) {
                    e4.ge = m2(n5);
                    return;
                  }
                }
              });
            } catch (e5) {
              e5.message = "[Placement Fix]:" + e5.message, t3(e5);
            }
            return e4;
          }
          o2.exports = g2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsCreateTrustedTypePolicy", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function t3(t4, n3) {
            try {
              if (e2.trustedTypes && e2.trustedTypes.createPolicy) {
                var r3 = e2.trustedTypes;
                return r3.createPolicy(t4, { createScriptURL: n3 });
              }
            } catch (e3) {
            }
            return null;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsDataProcessingOptionsConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ dataProcessingOptions: t3.withValidation({ def: t3.arrayOf(t3.string()), validators: [function(e4) {
            return e4.reduce(function(e5, t4) {
              return e5 === true && t4 === "LDU";
            }, true);
          }] }), dataProcessingCountry: t3.withValidation({ def: t3.allowNull(t3.number()), validators: [function(e4) {
            return e4 === null || e4 === 0 || e4 === 1;
          }] }), dataProcessingState: t3.withValidation({ def: t3.allowNull(t3.number()), validators: [function(e4) {
            return e4 === null || e4 === 0 || e4 === 1e3;
          }] }) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsDefaultCustomDataConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enable_order_id: t3.boolean(), enable_value: t3.boolean(), enable_currency: t3.boolean(), enable_contents: t3.boolean(), enable_content_ids: t3.boolean(), enable_content_type: t3.boolean(), experiment: t3.allowNull(t3.string()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsDeliveryCheckConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ selector: t3.string(), phrases: t3.arrayOf(t3.string()) }), r3 = t3.objectWithFields({ version: t3.number(), watchMs: t3.number(), maxEventsPerPage: t3.number(), failPhrases: t3.arrayOf(t3.string()), successPhrases: t3.arrayOf(t3.string()), controlKeywords: t3.arrayOf(t3.string()), hints: t3.arrayOf(n3) });
          o2.exports = { SignalsFBEventsDeliveryCheckConfigTypedef: r3, SignalsFBEventsDeliveryCheckHintTypedef: n3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsDisabledExtensionsConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ disabledExtensions: t3.withValidation({ def: t3.arrayOf(t3.string()), validators: [function(e4) {
            return e4.reduce(function(e5, t4) {
              return e5 === true && t4 === "whatsapp_marketing_messaging_customer_subscription";
            }, true);
          }] }) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsDoAutomaticMatching", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.keys, n3 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), r3 = a2.getFbeventsModules("SignalsFBEventsEvents"), i3 = r3.piiAutomatched, l2 = a2.getFbeventsModules("SignalsFBEventsPhoneValueEligibility"), s2 = l2.filterInvalidPhoneUserData, u2 = l2.filterInvalidPhoneSourceAttributedUserData, c2 = a2.getFbeventsModules("signalsFBEventsUserDataMultiValue"), d2 = c2.ALTERNATE_USER_DATA_SOURCE, m2 = c2.FORM_FIELD_SOURCES, p2 = c2.replaceOwnEntries, _2 = c2.userDataToSourceAttributed;
          function f2(e4, r4, o3, a3) {
            var l3 = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {}, c3 = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : null, f3 = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : d2.LIGHT_DOM_FIELDS, g2 = c3 != null ? c3 : n3.get(r4.id, "automaticMatching");
            if (g2 != null) {
              var h2 = s2(o3), y2 = a3 != null ? u2(a3) : null, C2 = t3(h2).length > 0, b2 = y2 != null && t3(y2).length > 0;
              if (!(!C2 && !b2)) {
                var v2 = g2.selectedMatchKeys, S2 = _2(h2, f3), R2 = m2.indexOf(f3) >= 0 ? m2 : [f3], L2 = r4.alternateUserDataFormFields, E2 = O(t3(h2)), k2;
                try {
                  for (E2.s(); !(k2 = E2.n()).done; ) {
                    var I2 = k2.value;
                    if (v2.indexOf(I2) >= 0) {
                      var T2;
                      L2[I2] = p2(I2, L2[I2], (T2 = S2[I2]) !== null && T2 !== void 0 ? T2 : null, R2);
                    }
                  }
                } catch (e5) {
                  E2.e(e5);
                } finally {
                  E2.f();
                }
                if (y2 != null) {
                  var D2 = O(t3(y2)), x2;
                  try {
                    for (D2.s(); !(x2 = D2.n()).done; ) {
                      var $2 = x2.value;
                      if (v2.indexOf($2) >= 0) {
                        var P2 = y2[$2];
                        L2[$2] = p2($2, L2[$2], P2 == null ? null : P2.slice(), R2);
                      }
                    }
                  } catch (e5) {
                    D2.e(e5);
                  } finally {
                    D2.f();
                  }
                }
                var N2 = O(t3(h2)), M2;
                try {
                  for (N2.s(); !(M2 = N2.n()).done; ) {
                    var w2 = M2.value;
                    v2.indexOf(w2) >= 0 && (r4.userDataFormFields[w2] = h2[w2]);
                  }
                } catch (e5) {
                  N2.e(e5);
                } finally {
                  N2.f();
                }
                var A2 = O(t3(l3)), F2;
                try {
                  for (A2.s(); !(F2 = A2.n()).done; ) {
                    var B2 = F2.value;
                    v2.indexOf(B2) >= 0 && (r4.censoredUserDataFormatFormFields[B2] = l3[B2]);
                  }
                } catch (e5) {
                  A2.e(e5);
                } finally {
                  A2.f();
                }
                i3.trigger(r4);
              }
            }
          }
          o2.exports = f2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsESTRuleEngineConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ experimentName: t3.allowNull(t3.string()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsEvents", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsAdvertiserFiredEvent"), n3 = a2.getFbeventsModules("SignalsFBEventsButtonClickedEvent"), r3 = a2.getFbeventsModules("SignalsFBEventsCheckGateEvent"), i3 = a2.getFbeventsModules("SignalsFBEventsConfigLoadedEvent"), l2 = a2.getFbeventsModules("SignalsFBEventsFiredEvent"), s2 = a2.getFbeventsModules("SignalsFBEventsGetCustomParametersEvent"), u2 = a2.getFbeventsModules("SignalsFBEventsGetIWLParametersEvent"), c2 = a2.getFbeventsModules("SignalsFBEventsIWLBootStrapEvent"), d2 = a2.getFbeventsModules("SignalsFBEventsPIIAutomatchedEvent"), m2 = a2.getFbeventsModules("SignalsFBEventsPIIConflictingEvent"), p2 = a2.getFbeventsModules("SignalsFBEventsPIIInvalidatedEvent"), _2 = a2.getFbeventsModules("SignalsFBEventsPluginLoadedEvent"), f2 = a2.getFbeventsModules("SignalsFBEventsSetEventIDEvent"), g2 = a2.getFbeventsModules("SignalsFBEventsSetIWLExtractorsEvent"), h2 = a2.getFbeventsModules("SignalsFBEventsSetIWLParameterRulesEvent"), y2 = a2.getFbeventsModules("SignalsFBEventsSetUserDataForPDLEvent"), C2 = a2.getFbeventsModules("SignalsFBEventsSetESTRules"), b2 = a2.getFbeventsModules("SignalsFBEventsSetCCRules"), v2 = a2.getFbeventsModules("SignalsFBEventsValidateCustomParametersEvent"), S2 = a2.getFbeventsModules("SignalsFBEventsLateValidateCustomParametersEvent"), R2 = a2.getFbeventsModules("SignalsFBEventsValidateUrlParametersEvent"), L2 = a2.getFbeventsModules("SignalsFBEventsValidateGetClickIDFromBrowserProperties"), E2 = a2.getFbeventsModules("SignalsFBEventsValidateGetIMEFromBrowserPropertiesPlatform"), k2 = a2.getFbeventsModules("SignalsFBEventsExtractPII"), I2 = a2.getFbeventsModules("SignalsFBEventsGetESTFiredRulesEvent"), T2 = a2.getFbeventsModules("SignalsFBEventsGetAutomaticParametersEvent"), D2 = a2.getFbeventsModules("SignalsFBEventsSendEventEvent"), x2 = a2.getFbeventsModules("SignalsFBEventsAutomaticPageViewEvent"), $2 = a2.getFbeventsModules("SignalsFBEventsWebChatEvent"), P2 = new e3(), N2 = new e3(), M2 = { advertiserFired: t3, buttonClicked: n3, gateCheckEvent: r3, configLoaded: i3, consentRevoked: N2, execEnd: P2, fired: l2, getCustomParameters: s2, getIWLParameters: u2, iwlBootstrap: c2, piiAutomatched: d2, piiConflicting: m2, piiInvalidated: p2, pluginLoaded: _2, setEventId: f2, setIWLExtractors: g2, setIWLParameterRules: h2, setUserDataForPDL: y2, setESTRules: C2, setCCRules: b2, validateCustomParameters: v2, lateValidateCustomParameters: S2, validateUrlParameters: R2, getClickIDFromBrowserProperties: L2, getIMEFromBrowserPropertiesPlatform: E2, extractPii: k2, getESTFiredRules: I2, getAutomaticParameters: T2, SendEventEvent: D2, automaticPageView: x2, webchatEvent: $2 };
          o2.exports = M2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsEventValidationConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ unverifiedEventNames: t3.allowNull(t3.arrayOf(t3.string())), enableEventSanitization: t3.allowNull(t3.boolean()), restrictedEventNames: t3.allowNull(t3.arrayOf(t3.string())) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsExperimentNames", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          o2.exports = { NO_OP_EXPERIMENT: "no_op_exp", AUTOMATIC_PARAMETERS_JSON_AUTO_FIX: "automatic_parameters_json_auto_fix", BUTTON_CLICK_OPTIMIZE_EXPERIMENT_V2: "button_click_optimize_experiment_v2", HIGH_FETCH_PRIORITY_IMAGE: "high_fetch_priority_image", MICRODATA_REFACTOR_MIGRATION_AUTOMATIC_PARAMETERS: "microdata_refactor_migration_automatic_parameters", MICRODATA_REFACTOR_MIGRATION_PAGE_META_DATA: "microdata_refactor_migration_page_meta_data", COOKIE_TTL_FIX: "cookie_ttl_fix", IN_MEMORY_COOKIE_JAR: "in_memory_cookie_jar", PAGE_TITLE_OG_FALLBACK: "page_title_og_fallback", SMART_SETUP_MINED_DETERMINISTIC_RULES: "smart_setup_mined_deterministic_rules", MICRODATA_TWITTER_CARD_TAGS: "microdata_twitter_card_tags", SS_SBC_TOTAL_PRICE_EXTRACTION: "ss_sbc_total_price_extraction", SS_NPVO_TOTAL_PRICE_EXTRACTION: "ss_npvo_total_price_extraction" };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsExperimentsTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.arrayOf(t3.objectWithFields({ allocation: t3.number(), code: t3.string(), name: t3.string(), passRate: t3.number() }));
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsExperimentsV2Typedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.arrayOf(t3.objectWithFields({ evaluationType: t3.enumeration({ eventlevel: "EVENT_LEVEL", pageloadlevel: "PAGE_LOAD_LEVEL" }), universe: t3.string(), allocation: t3.number(), code: t3.string(), name: t3.string(), passRate: t3.number() }));
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsExtractPII", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(e4, n4, o3) {
            var a3 = r3(e4, t3), i4 = n4 instanceof HTMLElement ? n4 : null, l3 = o3 instanceof HTMLElement ? o3 : null;
            return a3 != null ? [a3, i4, l3] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsFBQ", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var r3 = a2.getFbeventsModules("SignalsEventValidation"), i3 = a2.getFbeventsModules("handleEventIdOverride"), l2 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), s2 = a2.getFbeventsModules("SignalsFBEventsEvents"), u2 = s2.configLoaded, c2 = s2.consentRevoked, d2 = a2.getFbeventsModules("SignalsFBEventsFireLock"), m2 = a2.getFbeventsModules("SignalsFBEventsJSLoader"), p2 = a2.getFbeventsModules("SignalsFBEventsLogging"), _2 = a2.getFbeventsModules("SignalsFBEventsOptIn"), f2 = a2.getFbeventsModules("SignalsFBEventsUtils"), g2 = a2.getFbeventsModules("signalsFBEventsAdvertiserFireState"), h2 = g2.recordAdvertiserFire, y2 = a2.getFbeventsModules("SignalsFBEventsGetValidUrl"), C2 = a2.getFbeventsModules("signalsFBEventsGetIsMobileDevice"), b2 = a2.getFbeventsModules("SignalsFBEventsResolveLink"), L2 = a2.getFbeventsModules("SignalsFBEventsQEV2"), E2 = a2.getFbeventsModules("SignalsFBEventsModuleEncodings"), k2 = a2.getFbeventsModules("SignalsParamList"), T2 = a2.getFbeventsModules("signalsFBEventsSendEvent"), x2 = T2.sendEvent, $2 = a2.getFbeventsModules("SignalsFBEventsAsyncParamUtils"), P2 = $2.registerAsyncParamAllSettledListener, N2 = $2.flushAsyncParamEventQueue, M2 = f2.each, w2 = f2.keys, A2 = f2.map, F2 = f2.some, O2 = p2.logError, B2 = p2.logInfoString, W2 = p2.logUserError, q2 = p2.META_PIXEL_PRODUCT_NAME, U2 = a2.getFbeventsModules("SignalsFBEventsPixelQueueState"), V2 = U2.trySetQueueHandler, H2 = a2.getFbeventsModules("skipOpenbridgeState"), G2 = H2.isOpenbridgeSkipped, z = { AutomaticMatching: true, AutomaticMatchingForPartnerIntegrations: true, DefaultCustomData: true, Buffer: true, CommonIncludes: true, FirstPartyCookies: true, IWLBootstrapper: true, IWLParameters: true, IWLParameterRules: true, IdentifyIntegration: true, InferredEvents: true, Microdata: true, MicrodataJsonLd: true, OpenBridge: true, ParallelFire: true, ProhibitedSources: true, Timespent: true, UnwantedData: true, LocalComputation: true, IABPCMAEBridge: true, BrowserProperties: true, ESTRuleEngine: true, EventValidation: true, ProtectedDataMode: true, VVPClientSide: true, ClientHint: true, CCRuleEvaluator: true, ProhibitedPixels: true, LastExternalReferrer: true, CookieDeprecationLabel: true, UnwantedEvents: true, UnwantedEventNames: true, UnwantedParams: true, StandardParamChecks: true, ShopifyAppIntegratedPixel: true, ShopifySandbox: true, clientSidePixelForking: true, ShadowTest: true, TopicsAPI: true, Gating: true, AutomaticParameters: true, LeadEventId: true, EngagementData: true, TriggerSgwPixelTrackCommand: true, DomainBlocking: true, WebChat: true, ScrollDepth: true, PageMetadata: true, WebsitePerformance: true, ImagePixelOpenBridge: true, SmartSetup: true, SmartSetupSelfSupervisedRule: true, SmartSetupTotalPriceExtraction: true, BotBlocking: true, URLParamSchematization: true, PrivacyPreservingDataLookup: true, WebTee: true, GoogleAnalyticsBridge: true, BrowserPropertiesPlatform: true, MicrodataFieldTransmission: true, RegexParamFilter: true, MicrodataCoverage: true, Timezone: true, AutomaticMatchingRegex: true, AutomaticMatchingAI: true, AtomicSession: true, HighIntentVisit: true, DeliveryCheck: true }, j = { Track: 0, TrackCustom: 4, TrackSingle: 1, TrackSingleCustom: 2, TrackSingleSystem: 3, TrackSystem: 5 }, K = "global_config", Q = 200, X = ["InferredEvents", "Microdata", "AutomaticParameters", "EngagementData", "PageMetadata", "ScrollDepth", "WebChat", "MicrodataCoverage", "MicrodataFieldTransmission", "AutomaticMatchingRegex", "AutomaticMatchingAI", "SmartSetup", "SmartSetupSelfSupervisedRule", "SmartSetupTotalPriceExtraction", "WebTee", "HighIntentVisit", "DeliveryCheck"], Y = { AutomaticSetup: X }, J = { AutomaticMatching: ["inferredevents", "identity"], AutomaticMatchingForPartnerIntegrations: ["automaticmatchingforpartnerintegrations"], CommonIncludes: ["commonincludes"], DefaultCustomData: ["defaultcustomdata"], FirstPartyCookies: ["cookie"], IWLBootstrapper: ["iwlbootstrapper"], IWLParameters: ["iwlparameters"], IWLParameterRules: ["iwlparameterrules"], ESTRuleEngine: ["estruleengine"], IdentifyIntegration: ["identifyintegration"], Buffer: ["buffer"], InferredEvents: ["inferredevents", "identity"], Microdata: ["microdata", "identity"], MicrodataJsonLd: ["jsonld_microdata"], ParallelFire: ["parallelfire"], ProhibitedSources: ["prohibitedsources"], Timespent: ["timespent"], UnwantedData: ["unwanteddata"], LocalComputation: ["localcomputation"], IABPCMAEBridge: ["iabpcmaebridge"], BrowserProperties: ["browserproperties"], EventValidation: ["eventvalidation"], ProtectedDataMode: ["protecteddatamode"], VVPClientSide: ["vvp"], ClientHint: ["clienthint"], CCRuleEvaluator: ["ccruleevaluator"], ProhibitedPixels: ["prohibitedpixels"], LastExternalReferrer: ["lastexternalreferrer"], CookieDeprecationLabel: ["cookiedeprecationlabel"], UnwantedEvents: ["unwantedevents"], UnwantedEventNames: ["unwantedeventnames"], UnwantedParams: ["unwantedparams"], ShopifyAppIntegratedPixel: ["shopifyappintegratedpixel"], ShopifySandbox: ["shopifysandbox"], clientSidePixelForking: ["clientsidepixelforking"], TopicsAPI: ["topicsapi"], Gating: ["gating"], AutomaticParameters: ["automaticparameters"], LeadEventId: ["leadeventid"], EngagementData: ["engagementdata"], TriggerSgwPixelTrackCommand: ["triggersgwpixeltrackcommand"], DomainBlocking: ["domainblocking"], WebChat: ["webchat"], ScrollDepth: ["scrolldepth"], PageMetadata: ["pagemetadata"], WebsitePerformance: ["websiteperformance"], ImagePixelOpenBridge: ["imagepixelopenbridge"], SmartSetup: ["smartsetup"], SmartSetupSelfSupervisedRule: ["smartsetupselfsupervisedrule"], SmartSetupTotalPriceExtraction: ["smartsetuptotalpriceextraction"], BotBlocking: ["botblocking"], URLParamSchematization: ["urlparamschematization"], PrivacyPreservingDataLookup: ["privacypreservingdatalookup"], WebTee: ["webtee"], GoogleAnalyticsBridge: ["googleanalyticsbridge"], BrowserPropertiesPlatform: ["browserpropertiesplatform"], MicrodataFieldTransmission: ["microdatafieldtransmission"], RegexParamFilter: ["regexparamfilter"], MicrodataCoverage: ["microdatacoverage"], Timezone: ["timezone"], AutomaticMatchingRegex: ["automaticmatchingregex", "identity"], AutomaticMatchingAI: ["automaticmatchingai", "identity"], AtomicSession: ["atomicsession"], HighIntentVisit: ["highintentvisit"], DeliveryCheck: ["deliverycheck"] };
          function Z(e3) {
            return !!(z[e3] || Y[e3]);
          }
          var ee = function(t3) {
            var e3 = t3.pixelID, n3 = t3.version, r4 = t3.releaseSegment, o3 = t3.noMin, a3 = t3.domain, i4 = t3.optinMetaEnabledCapi, l3 = t3.isMobile, s3 = new k2(function(e4) {
              return { finalValue: e4 };
            });
            return s3.append("v", n3), s3.append("r", r4), o3 === true && s3.append("no_min", true), a3 != null && a3 != "" && s3.append("domain", a3), i4 === true && s3.append("optin_meta_enabled_capi", true), l3 === true && s3.append("im", 1), E2.addEncodings(s3), "".concat(m2.CONFIG.CDN_BASE_URL, "signals/config/").concat(e3, "?").concat(s3.toPayload().toQueryString());
          };
          function te(e3) {
            var t3 = e3.pixelID, n3 = e3.version, r4 = e3.releaseSegment, o3 = e3.domain, a3 = e3.noMin, i4 = e3.optinMetaEnabledCapi, l3 = e3.isMobile;
            m2.loadJSFile(ee({ pixelID: t3, version: n3, releaseSegment: r4, noMin: a3, domain: o3, optinMetaEnabledCapi: i4, isMobile: l3 }));
          }
          var ne = (function() {
            function o3(e3, t3) {
              var n3 = this;
              I(this, o3), S(this, "VALID_FEATURES", z), S(this, "optIns", new _2(Y)), S(this, "configsLoaded", {}), S(this, "locks", d2.global), S(this, "pluginConfig", l2), S(this, "disableFirstPartyCookies", false), S(this, "disableAutoConfig", false), S(this, "disableSmartSetup", false), S(this, "asyncParamFetchers", /* @__PURE__ */ new Map()), S(this, "eventQueue", []), S(this, "asyncParamPromisesAllSettled", true), S(this, "optinMetaEnabledCapiPixels", /* @__PURE__ */ new Set()), S(this, "isMobile", C2()), S(this, "disableAsyncParamBackupTimeout", false), S(this, "fbp", null), this.VERSION = e3.version, this.RELEASE_SEGMENT = e3._releaseSegment, this.pixelsByID = t3, this.fbq = e3, M2(e3.pendingConfigs || [], function(e4) {
                return n3.locks.lockConfig(e4);
              });
            }
            return D(o3, [{ key: "optIn", value: function(t3, n3) {
              var e3 = this, r4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
              if (typeof n3 != "string" || !Z(n3)) throw new Error('Invalid Argument: "' + n3 + '" is not a valid opt-in feature');
              return Z(n3) && (this.optIns.optIn(t3, n3, r4), M2([n3].concat(R(Y[n3] || [])), function(t4) {
                J[t4] && M2(J[t4], function(t5) {
                  return e3.fbq.loadPlugin(t5);
                });
              })), this;
            } }, { key: "optOut", value: function(t3, n3) {
              return this.optIns.optOut(t3, n3), this;
            } }, { key: "consent", value: function(t3) {
              if (t3 === "revoke") {
                var e3 = this.locks.isConsentLocked();
                this.locks.lockConsent(), e3 || c2.trigger();
              } else t3 === "grant" ? this.locks.unlockConsent() : W2({ action: t3, type: "INVALID_CONSENT_ACTION" });
              return this;
            } }, { key: "setUserProperties", value: function(t3, n3) {
              var e3 = this.pluginConfig.get(null, "dataProcessingOptions");
              if (!(e3 != null && e3.dataProcessingOptions.includes("LDU"))) {
                if (!f2.hasOwn(this.pixelsByID, t3)) {
                  W2({ pixelID: t3, type: "PIXEL_NOT_INITIALIZED" });
                  return;
                }
                this.trackSingleSystem({ systemCategory: "user_properties", pixel: t3, eventName: "UserProperties", customData: v({}, n3) });
              }
            } }, { key: "trackSingle", value: function(t3, n3, o4, a3) {
              return r3.validateEventAndLog(n3, o4), this.trackSingleGeneric({ pixel: t3, eventName: n3, customData: o4, trackMethod: j.TrackSingle, eventData: a3 });
            } }, { key: "trackSingleCustom", value: function(t3, n3, r4, o4) {
              return this.trackSingleGeneric({ pixel: t3, eventName: n3, customData: r4, trackMethod: j.TrackSingleCustom, eventData: o4 });
            } }, { key: "trackSingleSystem", value: function(t3) {
              var e3 = t3.systemCategory, n3 = t3.pixel, r4 = t3.eventName, o4 = t3.customData, a3 = t3.eventData, i4 = t3.customParams, l3 = t3.experimentId;
              return this.trackSingleGeneric({ pixel: n3, eventName: r4, customData: o4, trackMethod: j.TrackSingleSystem, eventData: a3 || null, systemCategory: e3, customParams: i4, experimentId: l3 });
            } }, { key: "trackSingleGeneric", value: function(t3) {
              var e3 = t3.pixel, n3 = t3.eventName, r4 = t3.customData, o4 = t3.trackMethod, a3 = t3.eventData, i4 = t3.systemCategory, l3 = t3.customParams, s3 = t3.experimentId, u3 = typeof e3 == "string" ? e3 : e3.id, c3 = s3;
              if ((c3 == null || c3 === "") && (c3 = Date.now().toString()), !f2.hasOwn(this.pixelsByID, u3)) {
                var d3 = { pixelID: u3, type: "PIXEL_NOT_INITIALIZED" };
                return i4 == null ? W2(d3) : O2(new Error(d3.type + " " + d3.pixelID)), this;
              }
              (i4 == null || i4 === "user_properties") && h2(u3);
              var m3 = this.getDefaultSendData(u3, n3, a3, c3);
              return m3.customData = r4, i4 != null && (m3.customParameters = { es: i4 }), l3 != null && (m3.customParameters = v(v({}, m3.customParameters), l3)), m3.customParameters = v(v({}, m3.customParameters), {}, { tm: "".concat(o4) }), this.fire(m3, false), this;
            } }, { key: "_validateSend", value: function(t3, n3) {
              if (!t3.eventName || !t3.eventName.length) {
                var e3 = L2.isInMetaQEControl(t3.pixelId);
                if (!e3) t3.eventName = "", t3.customParameters = v(v({}, t3.customParameters), {}, { "ie[d]": "1" }), W2({ type: "NO_EVENT_NAME" });
                else throw new Error("Event name not specified");
              }
              if (!t3.pixelId || !t3.pixelId.length) throw new Error("PixelId not specified");
              if (t3.set && M2(A2(w2(t3.set), function(e4) {
                return r3.validateMetadata(e4);
              }), function(e4) {
                if (e4.error) throw new Error(e4.error);
                e4.warnings.length && M2(e4.warnings, W2);
              }), n3) {
                var o4 = r3.validateEvent(t3.eventName, t3.customData || {});
                if (o4.error) throw new Error(o4.error);
                o4.warnings && o4.warnings.length && M2(o4.warnings, W2);
              }
              return this;
            } }, { key: "_argsHasAnyUserData", value: function(t3) {
              var e3 = t3.userData != null && w2(t3.userData).length > 0, n3 = t3.userDataFormFields != null && w2(t3.userDataFormFields).length > 0;
              return e3 || n3;
            } }, { key: "fire", value: function(n3) {
              var t3 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
              if (this._validateSend(n3, t3), this._argsHasAnyUserData(n3) && !this.fbq.loadPlugin("identity") || this.locks.isLocked()) return e2.fbq("fire", n3), this;
              var r4 = n3.customParameters, o4 = "";
              r4 && r4.es && typeof r4.es == "string" && (o4 = r4.es), n3.customData = n3.customData || {};
              var a3 = this.fbq.getEventCustomParameters(this.getPixel(n3.pixelId), n3.eventName, n3.customData, o4, n3.eventData);
              return i3(n3.eventData, n3.customData || {}, a3, n3.pixelId, n3.eventName), r4 && M2(w2(r4), function(e3) {
                if (a3.containsKey(e3)) {
                  var t4 = L2.isInMetaQEControl(n3.pixelId);
                  if (!t4) a3.replaceEntry(e3, r4[e3]), a3.append("ie[c]", "1");
                  else throw new Error("Custom parameter ".concat(e3, " already specified."));
                } else a3.append(e3, r4[e3]);
              }), x2({ customData: n3.customData, customParams: a3, eventName: n3.eventName, eventData: n3.eventData, id: n3.pixelId, piiTranslator: null, experimentId: n3.experimentId }, this), this;
            } }, { key: "callMethod", value: function(t3) {
              var e3 = t3[0], n3 = Array.from(t3).slice(1);
              if (typeof e3 != "string") {
                W2({ type: "FBQ_NO_METHOD_NAME" });
                return;
              }
              if (typeof this[e3] == "function") try {
                this[e3].apply(this, n3);
              } catch (e4) {
                O2(e4);
              }
              else W2({ method: e3, type: "INVALID_FBQ_METHOD" });
            } }, { key: "getDefaultSendData", value: function(t3, n3, r4, o4) {
              var e3 = this.getPixel(t3), a3 = { eventData: r4 || {}, eventName: n3, pixelId: t3, experimentId: o4 };
              return e3 && (e3.userData && (a3.userData = e3.userData), e3.agent != null && e3.agent !== "" ? a3.set = { agent: e3.agent } : this.fbq.agent != null && this.fbq.agent !== "" && (a3.set = { agent: this.fbq.agent })), a3;
            } }, { key: "getOptedInPixels", value: function(t3) {
              var e3 = this;
              return this.optIns.listPixelIds(t3).map(function(t4) {
                return e3.pixelsByID[t4];
              }).filter(Boolean);
            } }, { key: "getPixel", value: function(t3) {
              return this.pixelsByID[t3];
            } }, { key: "loadConfig", value: function(r4) {
              if (!(this.fbq.disableConfigLoading === true || f2.hasOwn(this.configsLoaded, r4)) && (this.locks.lockConfig(r4), !this.fbq.pendingConfigs || F2(this.fbq.pendingConfigs, function(e4) {
                return e4 === r4;
              }) === false)) {
                var e3 = n2.href, o4 = t2.referrer, a3 = b2(e3, o4, { google: true }), i4 = y2(a3), l3 = "";
                i4 != null && (l3 = i4.hostname), te({ pixelID: r4, version: this.VERSION, releaseSegment: this.RELEASE_SEGMENT != null ? this.RELEASE_SEGMENT : "stable", domain: l3, noMin: this.fbq._no_min, optinMetaEnabledCapi: this.optinMetaEnabledCapiPixels.has(r4), isMobile: this.isMobile });
              }
            } }, { key: "configLoaded", value: function(t3) {
              var e3 = this;
              this.configsLoaded[t3] = true, u2.trigger(t3), this.locks.releaseConfig(t3), V2(t3, this.fbq.version, this.fbq._releaseSegment, this.pluginConfig.get(t3, "qualityChecker")), t3 !== K && (P2(this), this.disableAsyncParamBackupTimeout || setTimeout(function() {
                N2(e3);
              }, Q));
            } }, { key: "skipOpenbridge", value: function(t3) {
              return G2(this.pluginConfig, t3) ? this : (this.pluginConfig.set(t3, "skipOpenbridge", { enabled: true }), B2("[skipOpenbridge] Enabled for pixel.", q2, "skipOpenbridge", JSON.stringify([{ category: "skip_openbridge_enabled", ids: [t3] }])), this);
            } }, { key: "optinMetaEnabledCapi", value: function(t3) {
              return this.optinMetaEnabledCapiPixels.add(t3), this;
            } }]);
          })();
          o2.exports = ne;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsFeatureGate", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsConfigStore");
          function t3(e4, t4) {
            return isNaN(t4) ? false : n3(e4, t4.toString());
          }
          function n3(t4, n4) {
            var r3 = e3.get(n4, "gating");
            if (r3 == null || r3.gatings == null) return false;
            var o3 = r3.gatings.find(function(e4) {
              return e4 != null && e4.name === t4;
            });
            return o3 != null && o3.passed === true;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsFillParamList", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsParamList"), n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.hasOwn, i3 = a2.getFbeventsModules("signalsFBEventsGetIsWebWorker"), l2 = a2.getFbeventsModules("SignalsFBEventsQE"), s2 = a2.getFbeventsModules("SignalsFBEventsQEV2"), u2 = a2.getFbeventsModules("SignalsFBEventsComparedManagers"), c2 = e2.top !== e2;
          function d2(n4) {
            var o3 = n4.customData, a3 = n4.customParams, d3 = n4.eventName, m2 = n4.id, p2 = n4.piiTranslator, _2 = n4.documentLink, f2 = n4.referrerLink, g2 = n4.timestamp, h2 = n4.experimentId, y2 = o3 != null ? v({}, o3) : null, C2 = u2.getComparedURL();
            r3(n4, "documentLink") ? C2 = _2 : n4.documentLink = C2;
            var b2 = u2.getComparedReferrer();
            r3(n4, "referrerLink") ? b2 = f2 : n4.referrerLink = b2;
            var S2 = new t3(p2);
            S2.append("id", m2), S2.append("ev", d3), S2.append("dl", C2), S2.append("rl", b2), S2.append("if", c2), S2.append("ts", g2), S2.append("iw", i3()), S2.append("cd", y2), S2.append("sw", e2.screen.width), S2.append("sh", e2.screen.height), a3 && S2.addRange(a3);
            var R2 = l2.get();
            R2 != null && S2.append("exp", l2.getCode()), s2.isInTest("event_level_no_op_experiment", h2);
            var L2 = m2 == null ? void 0 : m2.toString(), E2 = s2.getExperimentResultParams(h2, L2);
            return E2 != null && E2.length > 0 && S2.append("expv2", E2), S2;
          }
          o2.exports = d2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsFilterProtectedModeEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = a2.getFbeventsModules("SignalsFBEventsMessageParamsTypedef"), i3 = new e3(n3.tuple([r3]));
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsFiredEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsEventPayload");
          function n3(e4, n4) {
            var r4 = null;
            (e4 === "GET" || e4 === "POST" || e4 === "BEACON" || e4 === "FETCH") && (r4 = e4);
            var o3 = n4 instanceof t3 ? n4 : null;
            return r4 != null && o3 != null ? [r4, o3] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsFireEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logError, n3 = e3.logInfo, r3 = e3.logInfoString, i3 = a2.getFbeventsModules("SignalsFBEventsEvents"), l2 = i3.fired, s2 = a2.getFbeventsModules("SignalsFBEventsQE"), u2 = a2.getFbeventsModules("SignalsFBEventsExperimentNames"), c2 = u2.NO_OP_EXPERIMENT, d2 = a2.getFbeventsModules("SignalsFBEventsQEV2"), m2 = a2.getFbeventsModules("signalsFBEventsSendBeacon"), p2 = a2.getFbeventsModules("signalsFBEventsSendGET"), _2 = a2.getFbeventsModules("signalsFBEventsSendFormPOST"), f2 = a2.getFbeventsModules("signalsFBEventsSendFetch"), g2 = a2.getFbeventsModules("SignalsFBEventsForkEvent"), h2 = a2.getFbeventsModules("SignalsFBEventsGetTimingsEvent"), y2 = a2.getFbeventsModules("signalsFBEventsGetIsChrome"), C2 = a2.getFbeventsModules("signalsFBEventsFillParamList"), b2 = a2.getFbeventsModules("signalsFBEventsFeatureGate"), v2 = "SubscribedButtonClick", S2 = "SubscribedPageVisibilityClosed", R2 = "PageClosed", L2 = "SubscribedPageLifecycle";
          function E2(e4) {
            g2.trigger(e4), e4.id === "568414510204424" && n3(new Error("Event fired for pixel 568414510204424"), "pixel", e4.eventName);
            var t4 = C2(e4);
            h2.trigger(t4), s2.isInTest(c2);
            var r4 = t4.toPayload();
            k2(r4, e4.experimentId);
          }
          function k2(e4, n4) {
            var o3 = e4.get("ev"), a3 = !y2(), i4 = e4.get("es"), s3 = o3 === S2 && i4 === "automatic" || o3 === L2 && i4 === "automatic" || o3 === R2 && i4 === "timespent";
            if ((s3 || a3 && o3 === v2) && m2(e4)) {
              l2.trigger("BEACON", e4);
              return;
            }
            var u3 = e4.get("id"), c3 = !d2.isInMetaQEControl(u3), g3 = d2.getExperimentResultParams(n4, u3);
            if (p2(e4, { highFetchPriority: c3, expv2: g3 })) {
              l2.trigger("GET", e4);
              return;
            }
            if ((a3 || s3) && m2(e4)) {
              l2.trigger("BEACON", e4);
              return;
            }
            var h3 = u3 != null && b2("shopify_sandbox_fetch_fallback", u3);
            h3 ? _2(e4, void 0, function(e5) {
              e5.set("ie[i]", "1"), f2(e5).then(function(n5) {
                r3("[FETCH fallback]:".concat(n5.reason), "pixel", "signalsFBEventsFireEvent"), l2.trigger("FETCH", e5), n5.ok || t3(n5.error || new Error("[FETCH]:".concat(n5.reason)), "pixel", "signalsFBEventsFireEvent");
              }).catch(function(e6) {
                t3(e6, "pixel", "signalsFBEventsFireEvent");
              });
            }) : _2(e4), l2.trigger("POST", e4);
          }
          o2.exports = E2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsFireLock", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function(e3) {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsUtils"), n3 = t3.each, r3 = t3.hasOwn, i3 = t3.keys, l2 = (function() {
            function e4() {
              I(this, e4), S(this, "_locks", {}), S(this, "_callbacks", []);
            }
            return D(e4, [{ key: "lock", value: function(t4) {
              this._locks[t4] = true;
            } }, { key: "release", value: function(t4) {
              r3(this._locks, t4) && (delete this._locks[t4], i3(this._locks).length === 0 && n3(this._callbacks, function(e5) {
                return e5(t4);
              }));
            } }, { key: "onUnlocked", value: function(t4) {
              this._callbacks.push(t4);
            } }, { key: "isLocked", value: function() {
              return i3(this._locks).length > 0;
            } }, { key: "lockPlugin", value: function(t4) {
              this.lock("plugin:".concat(t4));
            } }, { key: "releasePlugin", value: function(t4) {
              this.release("plugin:".concat(t4));
            } }, { key: "lockConfig", value: function(t4) {
              this.lock("config:".concat(t4));
            } }, { key: "releaseConfig", value: function(t4) {
              this.release("config:".concat(t4));
            } }, { key: "lockConsent", value: function() {
              this.lock("consent");
            } }, { key: "unlockConsent", value: function() {
              this.release("consent");
            } }, { key: "isConsentLocked", value: function() {
              return r3(this._locks, "consent");
            } }]);
          })();
          e3 = l2, S(l2, "global", new e3()), o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsForkEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.Typed, i3 = r3.objectWithFields({ customData: r3.allowNull(r3.object()), customParams: function(n4) {
            return n4 instanceof t3 ? n4 : void 0;
          }, eventName: r3.string(), id: r3.string(), piiTranslator: function(t4) {
            return typeof t4 == "function" ? t4 : void 0;
          }, documentLink: r3.allowNull(r3.string()), referrerLink: r3.allowNull(r3.string()) }), l2 = new e3(r3.tuple([i3]));
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGatingConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ gatings: t3.allowNull(t3.arrayOf(t3.allowNull(t3.objectWithFields({ name: t3.allowNull(t3.string()), passed: t3.allowNull(t3.boolean()) })))) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetAutomaticParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = t3.coerce;
          function i3(e4, t4) {
            var o3 = r3(e4, n3.string()), a3 = r3(t4, n3.string());
            return o3 != null && a3 != null ? [o3, a3] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetCustomParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.Typed, i3 = n3.coerce;
          function l2(e4, n4, o3, a3, l3) {
            var s3 = i3(e4, t3), u2 = i3(n4, r3.string()), c2 = {};
            o3 != null && G(o3) === "object" && (c2 = o3);
            var d2 = a3 != null && typeof a3 == "string" ? a3 : void 0, m2 = {};
            return l3 != null && G(l3) === "object" && (m2 = l3), s3 != null && u2 != null ? [s3, u2, c2, d2, m2] : null;
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetESTFiredRulesEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(e4, n4) {
            var o3 = r3(e4, t3);
            return o3 == null || !(n4 instanceof MouseEvent) ? null : [o3, n4];
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsGetIsChrome", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function t3() {
            var t4 = e2.chrome, n3 = e2.navigator, r3 = n3.vendor, o3 = e2.opr !== void 0, a4 = n3.userAgent.indexOf("Edg") > -1, i2 = n3.userAgent.match("CriOS");
            return !i2 && t4 !== null && t4 !== void 0 && r3 === "Google Inc." && o3 === false && a4 === false;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsGetIsMobileDevice", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function t3() {
            var t4 = e2.navigator;
            if (t4 == null) return false;
            var n3 = t4.userAgent;
            return typeof n3 != "string" ? false : n3.indexOf("Mobile") >= 0;
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsGetIsWebWorker", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function e3() {
            try {
              return typeof WorkerGlobalScope != "undefined" && self instanceof WorkerGlobalScope || typeof WorkerNavigator != "undefined" || typeof WorkerLocation != "undefined" || typeof DedicatedWorkerGlobalScope != "undefined";
            } catch (e4) {
              return false;
            }
          }
          o2.exports = e3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetIWLParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsConvertNodeToHTMLElement"), n3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), r3 = a2.getFbeventsModules("SignalsFBEventsTyped"), i3 = r3.coerce;
          function l2() {
            for (var e4 = arguments.length, r4 = new Array(e4), o3 = 0; o3 < e4; o3++) r4[o3] = arguments[o3];
            var a3 = r4[0];
            if (a3 == null || G(a3) !== "object") return null;
            var l3 = a3.unsafePixel, s3 = a3.unsafeTarget, u2 = i3(l3, n3), c2 = s3 instanceof Node ? t3(s3) : null;
            return u2 != null && c2 != null ? [{ pixel: u2, target: c2 }] : null;
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetTimingsEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList");
          function n3(e4) {
            var n4 = e4 instanceof t3 ? e4 : null;
            return n4 != null ? [n4] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetValidUrl", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          o2.exports = function(t3) {
            if (t3 == null) return null;
            try {
              var e3 = new URL(t3);
              return e3;
            } catch (e4) {
              return null;
            }
          };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGoogleAnalyticsBridgeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ measurementId: t3.string() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGuardrail", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsGuardrailTypedef"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = function() {
            return Math.random();
          }, i3 = {};
          function l2(e4) {
            var t4 = e4.passRate;
            t4 != null && (e4.passed = r3() < t4);
          }
          var s2 = (function() {
            function t4() {
              I(this, t4);
            }
            return D(t4, [{ key: "setGuardrailsUnsafe", value: function(r4) {
              var t5 = n3(r4, e3);
              if (t5 != null) {
                this._guardrails = t5;
                var o3 = O(this._guardrails), a3;
                try {
                  for (o3.s(); !(a3 = o3.n()).done; ) {
                    var l3 = a3.value;
                    if (l3.name != null) {
                      var s3 = l3.name, u3 = { passed: null }, c2 = v(v({}, u3), l3);
                      i3[s3] = c2;
                    }
                  }
                } catch (e4) {
                  o3.e(e4);
                } finally {
                  o3.f();
                }
              }
            } }, { key: "eval", value: function(t5, n4) {
              var e4 = i3[t5];
              return e4 ? e4.enableForPixels != null && n4 != null && e4.enableForPixels.includes(n4) ? true : e4.passed != null ? e4.passed : (l2(e4), e4.passed != null ? e4.passed : false) : false;
            } }, { key: "enable", value: function(t5) {
              var e4 = i3[t5];
              if (e4 != null) e4.passed = true;
              else {
                var n4 = { passed: true };
                i3[t5] = n4;
              }
            } }, { key: "disable", value: function(t5) {
              var e4 = i3[t5];
              if (e4 != null) e4.passed = false;
              else {
                var n4 = { passed: false };
                i3[t5] = n4;
              }
            } }]);
          })(), u2 = new s2();
          o2.exports = u2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGuardrailTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.arrayOf(t3.objectWithFields({ name: t3.allowNull(t3.string()), passRate: t3.allowNull(t3.number()), enableForPixels: t3.allowNull(t3.arrayOf(t3.string())), code: t3.allowNull(t3.string()), passed: t3.allowNull(t3.boolean()) }));
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsHighIntentVisitConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = { BROAD: "broad", BALANCED: "balanced", STRICT: "strict" }, r3 = t3.mapOf(t3.number());
          function i3(e4) {
            return Array.isArray(e4) && e4.length === 0 ? {} : r3(e4);
          }
          var l2 = t3.objectWithFields({ sbcCount: t3.number(), sbcActivity: t3.number(), inferredFunnel: t3.number(), pageViewActivity: t3.number() }), s2 = t3.objectWithFields({ broad: t3.number(), balanced: t3.number(), strict: t3.number() }), u2 = t3.objectWithFields({ eventName: t3.string(), textKeywords: t3.arrayOf(t3.string()), urlKeywords: t3.arrayOf(t3.string()) }), c2 = t3.objectWithFields({ formulaVersion: t3.number(), weights: l2, sbcCountBandFloors: t3.arrayOf(t3.number()), activityBandFloorsSec: t3.arrayOf(t3.number()), gapCapSec: t3.number(), funnelStageByEvent: i3, tierThresholds: s2, tiersToEmit: t3.arrayOf(t3.enumeration(n3)), clickRules: t3.arrayOf(u2), strongPurchaseKeywords: t3.arrayOf(t3.string()) });
          o2.exports = { SignalsFBEventsHighIntentVisitConfigTypedef: c2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsIABPCMAEBridgeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enableAutoEventId: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsImagePixelOpenBridgeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enabled: t3.boolean() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsInjectMethod", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsMakeSafe");
          function t3(t4, n3, r3) {
            var o3 = t4[n3], a3 = e3(r3);
            t4[n3] = function() {
              for (var e4 = arguments.length, t5 = new Array(e4), n4 = 0; n4 < e4; n4++) t5[n4] = arguments[n4];
              var r4 = o3.apply(this, t5);
              return a3.apply(this, t5), r4;
            };
          }
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsIsHostMeta", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          o2.exports = function(t3) {
            if (typeof t3 != "string") return false;
            var e3 = t3.match(/^(.*\.)*(meta\.com)\.?$/i);
            return e3 !== null;
          };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsIsURLFromMeta", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsIsHostMeta");
          function t3(e4) {
            if (typeof e4 != "string" || e4 === "") return null;
            try {
              var t4 = new URL(e4);
              return t4.hostname;
            } catch (e5) {
              return null;
            }
          }
          function n3(n4, r3) {
            var o3 = t3(n4), a3 = t3(r3), i3 = o3 != null && e3(o3), l2 = a3 != null && e3(a3);
            return i3 || l2;
          }
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsIWLBootStrapEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID");
          function n3() {
            for (var e4 = arguments.length, n4 = new Array(e4), r4 = 0; r4 < e4; r4++) n4[r4] = arguments[r4];
            var o3 = n4[0];
            if (o3 == null || G(o3) !== "object") return null;
            var a3 = o3.graphToken, i3 = o3.pixelID, l2 = t3(i3);
            return a3 != null && typeof a3 == "string" && l2 != null ? [{ graphToken: a3, pixelID: l2 }] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsJSLoader", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsCreateTrustedTypePolicy"), n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.stringStartsWith, i3 = "https://connect.facebook.net/", l2 = { CDN_BASE_URL: i3, SGW_INSTANCE_FRL: "https://gw.conversionsapigateway.com" };
          function s2() {
            for (var e4 = t2.getElementsByTagName("script"), n4 = 0; n4 < e4.length; n4++) {
              var r4 = e4[n4];
              if (r4 && r4.src && r4.src.indexOf(l2.CDN_BASE_URL) !== -1) return r4;
            }
            return null;
          }
          var u2 = e3("connect.facebook.net/fbevents", function(e4) {
            var t3 = r3(e4, l2.CDN_BASE_URL) || r3(e4, i3), n4 = r3(e4, l2.SGW_INSTANCE_FRL);
            if (!t3 && !n4) throw new Error("Disallowed script URL");
            return e4;
          });
          function c2(e4) {
            var n4 = t2.createElement("script");
            u2 != null ? n4.src = u2.createScriptURL(e4) : n4.src = e4, n4.async = true;
            var r4 = s2();
            return r4 && r4.parentNode ? r4.parentNode.insertBefore(n4, r4) : t2.head && t2.head.firstChild && t2.head.appendChild(n4), n4;
          }
          o2.exports = { CONFIG: l2, DEFAULT_CDN_BASE_URL: i3, loadJSFile: c2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsLateValidateCustomParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed;
          function i3() {
            for (var e4 = arguments.length, t4 = new Array(e4), o3 = 0; o3 < e4; o3++) t4[o3] = arguments[o3];
            return n3(t4, r3.tuple([r3.string(), r3.object(), r3.string(), r3.identity()]));
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsLegacyExperimentGroupsTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = e3.enforce, r3 = a2.getFbeventsModules("SignalsFBEventsTypeVersioning"), i3 = r3.upgrade;
          function l2(e4) {
            return e4 != null && G(e4) === "object" ? Object.values(e4) : null;
          }
          var s2 = function(r4) {
            var e4 = Array.isArray(r4) ? r4 : l2(r4);
            return n3(e4, t3.arrayOf(t3.objectWithFields({ code: t3.string(), name: t3.string(), passRate: t3.number(), range: t3.tuple([t3.number(), t3.number()]) })));
          };
          function u2(e4) {
            var t4 = e4.name, n4 = e4.code, r4 = e4.range, o3 = e4.passRate;
            return { allocation: r4[1] - r4[0], code: n4, name: t4, passRate: o3 };
          }
          o2.exports = i3(s2, function(e4) {
            return e4.map(u2);
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsLocalStorageTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ setItem: t3.func(), getItem: t3.func() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsLocalStorageUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsLocalStorageTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(t4, n4) {
            e2.localStorage.setItem(t4, n4);
          }
          function l2(t4) {
            return e2.localStorage.getItem(t4);
          }
          function s2(t4) {
            e2.localStorage.removeItem(t4);
          }
          function u2() {
            var n4 = null;
            try {
              n4 = r3(e2.localStorage, t3);
            } catch (e3) {
              return false;
            }
            return n4 != null;
          }
          function c2(e3) {
            var t4 = e3.trim().toLowerCase();
            if (t4.length === 0) return false;
            var n4 = ["true", "false", "null", "undefined", "0", "1"];
            return !n4.includes(t4);
          }
          function d2(e3) {
            if (e3 == null) return null;
            var t4 = String(e3);
            if (t4.length === 0 || !c2(t4)) return null;
            try {
              var n4 = JSON.parse(t4);
              if (Array.isArray(n4) && n4.length > 0) {
                var r4 = n4.filter(function(e4) {
                  return typeof e4 == "string" && c2(e4);
                }).join(",");
                return r4.length > 0 ? r4 : null;
              } else if (G(n4) === "object" && n4 !== null) {
                var o3 = Object.values(n4).filter(function(e4) {
                  return typeof e4 == "string" && c2(e4);
                }).join(",");
                return o3.length > 0 ? o3 : null;
              }
            } catch (e4) {
              return t4;
            }
            return t4;
          }
          function m2(e3) {
            for (var t4 = [/event/i, /click/i, /sent/i, /tracking/i, /analytics/i, /log/i, /flag/i, /toggle/i, /enabled/i, /disabled/i], n4 = 0, r4 = t4; n4 < r4.length; n4++) {
              var o3 = r4[n4];
              if (o3.test(e3)) return true;
            }
            return false;
          }
          function p2() {
            if (!u2()) return null;
            try {
              for (var t4 = [/(last|recent).*search/i, /search.*(history|keyword)/i, /^search$/i], n4 = e2.localStorage, r4 = [], o3 = 0; o3 < n4.length; o3++) {
                var a3 = n4.key(o3);
                if (a3 != null && !m2(a3)) {
                  var i4 = O(t4), s3;
                  try {
                    for (i4.s(); !(s3 = i4.n()).done; ) {
                      var c3 = s3.value;
                      if (c3.test(a3)) {
                        r4.push(a3);
                        break;
                      }
                    }
                  } catch (e3) {
                    i4.e(e3);
                  } finally {
                    i4.f();
                  }
                }
              }
              for (var p3 = 0, _2 = r4; p3 < _2.length; p3++) {
                var f2 = _2[p3], g2 = l2(f2), h2 = d2(g2);
                if (h2 != null) return h2;
              }
            } catch (e3) {
              return null;
            }
          }
          o2.exports = { setLocalStorageItem: i3, getLocalStorageItem: l2, removeLocalStorageItem: s2, isLocalStorageSupported: u2, getSearchHistoryKeywords: p2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsLogging", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var n3 = a2.getFbeventsModules("signalsFBEventsIsURLFromMeta"), r3 = a2.getFbeventsModules("SignalsFBEventsUtils"), i3 = r3.hasOwn, l2 = r3.isArray, s2 = r3.isInstanceOf, u2 = r3.map, c2 = a2.getFbeventsModules("SignalsParamList"), d2 = a2.getFbeventsModules("signalsFBEventsSendGET"), m2 = a2.getFbeventsModules("SignalsFBEventsJSLoader"), p2 = false;
          function _2() {
            p2 = true;
          }
          var f2 = true;
          function g2() {
            f2 = false;
          }
          var h2 = false;
          function y2() {
            h2 = true;
          }
          var C2 = "console", b2 = "warn", v2 = [];
          function S2(t3) {
            e2[C2] && e2[C2][b2] && (e2[C2][b2](t3), h2 && v2.push(t3));
          }
          var R2 = false;
          function L2() {
            R2 = true;
          }
          function E2(e3) {
            R2 || S2("[Meta Pixel] - ".concat(e3));
          }
          var k2 = "Meta Pixel Error", I2 = function() {
            e2.postMessage != null && e2.postMessage.apply(e2, arguments);
          }, T2 = {}, D2 = { FBQ_NO_METHOD_NAME: "You must provide an argument to fbq().", CONFLICTING_VERSIONS: "Multiple pixels with conflicting versions were detected on this page.", MULTIPLE_PIXELS: "Multiple pixels were detected on this page.", NO_EVENT_NAME: 'Missing event name. Track events must be logged with an event name fbq("track", eventName)', RESTRICTED_EVENT: "You are attempting to send a restricted event. The event was suppressed. Go to Events Manager to learn more.", UNVERIFIED_EVENT: "You are attempting to send an unverified event. The event was suppressed. Go to Events Manager to learn more.", UNWANTED_CUSTOM_DATA: "Removed parameters from custom data due to potential violations. Go to Events Manager to learn more.", UNWANTED_EVENT_NAME: "Blocked Event due to potential violations.", UNWANTED_URL_DATA: "Removed URL query parameters due to potential violations." };
          function x2(e3) {
            var t3 = D2[e3.type];
            if (t3 != null) return t3;
            switch (e3.type) {
              case "INVALID_FBQ_METHOD": {
                var n4 = e3.method;
                return `"fbq('`.concat(n4, `', ...);" is not a valid fbq command.`);
              }
              case "INVALID_FBQ_METHOD_PARAMETER": {
                var r4 = e3.invalidParamName, o3 = e3.invalidParamValue, a3 = e3.method, i4 = e3.params;
                return `Call to "fbq('`.concat(a3, "', ").concat(P2(i4), ');" with parameter "').concat(r4, '" has an invalid value of "').concat($2(o3), '"');
              }
              case "INVALID_PIXEL_ID": {
                var l3 = e3.pixelID;
                return "Invalid PixelID: ".concat(l3, ".");
              }
              case "DUPLICATE_PIXEL_ID": {
                var s3 = e3.pixelID;
                return "Duplicate Pixel ID: ".concat(s3, ".");
              }
              case "SET_METADATA_ON_UNINITIALIZED_PIXEL_ID": {
                var u3 = e3.metadataValue, c3 = e3.pixelID;
                return "Trying to set argument ".concat(u3, " for uninitialized Pixel ID ").concat(c3, ".");
              }
              case "UNSUPPORTED_METADATA_ARGUMENT": {
                var d3 = e3.metadata;
                return "Unsupported metadata argument: ".concat(d3, ".");
              }
              case "REQUIRED_PARAM_MISSING": {
                var m3 = e3.param, p3 = e3.eventName;
                return "Required parameter '".concat(m3, "' is missing for event '").concat(p3, "'.");
              }
              case "INVALID_PARAM": {
                var _3 = e3.param, f3 = e3.eventName;
                return "Parameter '".concat(_3, "' is invalid for event '").concat(f3, "'.");
              }
              case "NO_EVENT_ID": {
                var g3 = e3.pixelID;
                return "got null or empty eventID from 4th parameter for Pixel ID: ".concat(g3, ".");
              }
              case "INVALID_EVENT_ID_FORMAT": {
                var h3 = e3.pixelID, y3 = e3.eventName;
                return "Incorrect eventID type. The eventID parameter needs to be a string for Pixel ID: ".concat(h3, " for event '").concat(y3);
              }
              case "NONSTANDARD_EVENT": {
                var C3 = e3.eventName;
                return "You are sending a non-standard event '".concat(C3, "'. ") + "The preferred way to send these events is using trackCustom. See 'https://developers.facebook.com/docs/ads-for-websites/pixel-events/#events' for more information.";
              }
              case "NEGATIVE_EVENT_PARAM": {
                var b3 = e3.param, v3 = e3.eventName;
                return "Parameter '".concat(b3, "' is negative for event '").concat(v3, "'.");
              }
              case "PII_INVALID_TYPE": {
                var S3 = e3.key_type, R3 = e3.key_val;
                return "An invalid ".concat(S3, " was specified for '").concat(R3, "'. This data will not be sent with any events for this Pixel.");
              }
              case "PII_UNHASHED_PII": {
                var L3 = e3.key;
                return "The value for the '".concat(L3, "' key appeared to be PII. This data will not be sent with any events for this Pixel.");
              }
              case "INVALID_CONSENT_ACTION": {
                var E3 = e3.action;
                return `"fbq('`.concat(E3, `', ...);" is not a valid fbq('consent', ...) action. Valid actions are 'revoke' and 'grant'.`);
              }
              case "INVALID_JSON_LD": {
                var k3 = e3.jsonLd;
                return "Unable to parse JSON-LD tag. Malformed JSON found: '".concat(k3, "'.");
              }
              case "SITE_CODELESS_OPT_OUT": {
                var I3 = e3.pixelID;
                return "Unable to open Codeless events interface for pixel as the site has opted out. Pixel ID: ".concat(I3, ".");
              }
              case "PIXEL_NOT_INITIALIZED": {
                var T3 = e3.pixelID;
                return "Pixel ".concat(T3, " not found");
              }
              case "INVALID_PARAM_FORMAT": {
                var x3 = e3.invalidParamName;
                return "Invalid parameter format for ".concat(x3, ". Please refer https://developers.facebook.com/docs/meta-pixel/reference/ for valid parameter specifications.");
              }
              case "UNABLE_LOAD_FBQ": {
                var N3 = e3.error;
                return "Unable to load FBQ: The Facebook Pixel library could not be loaded. ".concat(N3);
              }
              default:
                return U2(new Error("INVALID_USER_ERROR - ".concat(e3.type, " - ").concat(JSON.stringify(e3)))), "Invalid User Error.";
            }
          }
          var $2 = function(t3) {
            if (typeof t3 == "string") return "'".concat(t3, "'");
            if (typeof t3 == "undefined") return "undefined";
            if (t3 === null) return "null";
            if (!l2(t3) && t3.constructor != null && t3.constructor.name != null) return String(t3.constructor.name);
            try {
              return JSON.stringify(t3) || "undefined";
            } catch (e3) {
              return "undefined";
            }
          }, P2 = function(t3) {
            return u2(t3, $2).join(", ");
          };
          function N2(e3) {
            try {
              var t3 = e3.toString(), n4 = null, r4 = null;
              if (s2(e3, Error)) {
                n4 = e3.fileName;
                var o3 = e3.stackTrace;
                r4 = o3 != null && o3 !== "" ? o3 : e3.stack;
              }
              return { str: t3, fileName: n4, stack: r4 };
            } catch (e4) {
              return { str: "unreadable error", fileName: null, stack: null };
            }
          }
          function M2() {
            var t3 = e2.fbq.instance.pluginConfig.get(null, "dataProcessingOptions");
            return !!(t3 != null && t3.dataProcessingOptions.includes("LDU"));
          }
          function w2() {
            return e2.fbq && e2.fbq._releaseSegment ? e2.fbq._releaseSegment : "unknown";
          }
          function A2() {
            var r4 = Math.random(), o3 = w2();
            return f2 && r4 < 0.01 || o3 === "canary" || n3(e2.location.href, t2.referrer) || e2.fbq.alwaysLogErrors;
          }
          var F2 = /(Cannot use \'in\' operator to search for \'[^\']*\' in )[^\n]*/g, O2 = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
          function B2(e3) {
            return e3.replace(F2, "$1<redacted>").replace(O2, "<redacted>");
          }
          function W2(t3, n4, r4, o3, a3, i4) {
            try {
              if (M2() || e2.fbq && e2.fbq.disableErrorLogging || !A2()) return;
              var l3 = new c2(null);
              o3 != null && o3 !== "" ? l3.append("p", o3) : l3.append("p", "pixel"), a3 != null && a3 !== "" && l3.append("pn", a3), l3.append("sl", r4.toString()), l3.append("v", e2.fbq && e2.fbq.version ? e2.fbq.version : "unknown"), l3.append("e", B2(t3.str)), t3.fileName != null && t3.fileName !== "" && l3.append("f", t3.fileName), t3.stack != null && t3.stack !== "" && l3.append("s", B2(t3.stack)), l3.append("ue", n4 ? "1" : "0"), l3.append("rs", w2()), i4 != null && i4 !== "" && l3.append("ed", B2(i4));
              var s3 = l3.toPayload();
              d2(s3, { url: m2.CONFIG.CDN_BASE_URL + "/log/error", ignoreRequestLengthCheck: true });
            } catch (e3) {
            }
          }
          function q2(t3) {
            var n4 = JSON.stringify(t3);
            if (!i3(T2, n4)) T2[n4] = true;
            else return;
            var r4 = x2(t3);
            E2(r4);
            var o3 = "pixelID" in t3 && t3.pixelID != null ? t3.pixelID : null;
            I2({ action: "FB_LOG", logMessage: r4, logType: k2, error: t3, pixelId: o3, url: e2.location.href }, "*"), W2({ str: r4, fileName: null, stack: null }, true, 0);
          }
          function U2(e3, t3, n4) {
            if (e3 instanceof TypeError) {
              H2(e3, t3, n4);
              return;
            }
            var r4 = N2(e3);
            W2(r4, false, 0, t3, n4), p2 && E2(r4.str);
          }
          function V2(e3, t3) {
            var n4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : t3, r4 = null;
            if (e3 instanceof Error) try {
              e3.message = "[".concat(t3, "] ").concat(e3.message), r4 = e3;
            } catch (e4) {
            }
            if (r4 == null) {
              var o3 = "unreadable thrown value";
              try {
                o3 = String(e3);
              } catch (e4) {
              }
              r4 = new Error("[".concat(t3, "] ").concat(o3));
            }
            U2(r4, j, n4);
          }
          function H2(e3, t3, n4, r4) {
            var o3 = N2(e3);
            W2(o3, false, 1, t3, n4, r4), p2 && E2(o3.str);
          }
          function G2(e3, t3, n4) {
            var r4 = N2(e3);
            W2(r4, false, 2, t3, n4), p2 && E2(r4.str);
          }
          function z(e3, t3, n4, r4) {
            W2({ str: e3, fileName: null, stack: null }, false, 2, t3, n4, r4), p2 && E2(e3);
          }
          var j = "pixel", K = { META_PIXEL_PRODUCT_NAME: j, consoleWarn: S2, disableAllLogging: L2, disableSampling: g2, enableVerboseDebugLogging: _2, logError: U2, logTaggedError: V2, logUserError: q2, logWarning: H2, logInfoString: z, logInfo: G2, enableBufferedLoggedWarnings: y2, bufferedLoggedWarnings: v2 };
          o2.exports = K;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsMakeSafe", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logError;
          function n3(e4) {
            return function() {
              try {
                for (var n4 = arguments.length, r3 = new Array(n4), o3 = 0; o3 < n4; o3++) r3[o3] = arguments[o3];
                e4.apply(this, r3);
              } catch (e5) {
                t3(e5);
              }
            };
          }
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMessageParamsTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = a2.getFbeventsModules("SignalsParamList"), r3 = t3.objectWithFields({ customData: t3.allowNull(t3.object()), customParams: function(t4) {
            return t4 instanceof n3 ? t4 : void 0;
          }, eventName: t3.string(), id: t3.string(), piiTranslator: function(t4) {
            return typeof t4 == "function" ? t4 : void 0;
          }, documentLink: t3.allowNull(t3.string()), referrerLink: t3.allowNull(t3.string()) });
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMetaQEConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ meta_qe: t3.objectWithFields({ in_treatment: t3.boolean(), in_control: t3.boolean() }) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMethods", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("gateCheck"), t3 = { gateCheck: e3 };
          o2.exports = t3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMicrodataConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ waitTimeMs: t3.allowNull(t3.withValidation({ def: t3.number(), validators: [function(e4) {
            return e4 > 0 && e4 < 1e4;
          }] })), enablePageHash: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMicrodataCoverageConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ knownFields: t3.arrayOf(t3.lowercaseString()), ignorePatterns: t3.arrayOf(t3.string()), maxUnknownFields: t3.number() }), r3 = t3.objectWithFields({ version: t3.string(), jsonLd: t3.allowNull(n3), openGraph: t3.allowNull(n3), schemaOrg: t3.allowNull(n3), rdfa: t3.allowNull(n3), unknownFieldSamplingRate: t3.allowNull(t3.number()), samplingRate: t3.allowNull(t3.number()) });
          o2.exports = { SignalsFBEventsMicrodataCoverageSourceConfigTypedef: n3, SignalsFBEventsMicrodataCoverageConfigTypedef: r3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMicrodataExtractionConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = e3.enforce, r3 = t3.objectWithFields({ schemaOrgPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), jsonLdPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), openGraphPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), dublinCorePropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), twitterCardPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), rdfaPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), samplingRate: t3.allowNull(t3.number()) }), i3 = t3.objectWithFields({ schemaOrgPropertyNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), jsonLdTypeNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), openGraphTypeNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), openGraphTypeHints: t3.allowNull(t3.arrayOf(t3.lowercaseString())), dublinCoreTypeHints: t3.allowNull(t3.arrayOf(t3.lowercaseString())), twitterCardTypeNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), twitterCardTypeHints: t3.allowNull(t3.arrayOf(t3.lowercaseString())), rdfaTypeNames: t3.allowNull(t3.arrayOf(t3.lowercaseString())), fields: t3.allowNull(t3.mapOf(function(e4) {
            return n3(e4, r3);
          })), objects: t3.allowNull(t3.mapOf(function(e4) {
            return n3(e4, i3);
          })), maxObjects: t3.allowNull(t3.number()), maxExtractedObjects: t3.allowNull(t3.number()), samplingRate: t3.allowNull(t3.number()) }), l2 = t3.objectWithFields({ objects: t3.allowNull(t3.mapOf(function(e4) {
            return n3(e4, i3);
          })), version: t3.string() });
          o2.exports = { SignalsFBEventsMicrodataFieldConfigTypedef: r3, SignalsFBEventsMicrodataObjectConfigTypedef: i3, SignalsFBEventsMicrodataGlobalConfigTypedef: l2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMicrodataFieldTransmissionConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsMicrodataExtractionConfigTypedef"), t3 = e3.SignalsFBEventsMicrodataGlobalConfigTypedef, n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.Typed, i3 = n3.enforce, l2 = r3.objectWithFields({ schema: r3.allowNull(function(e4) {
            return i3(e4, t3);
          }), samplingRate: r3.allowNull(r3.number()), fbeventsCacheTtlMs: r3.allowNull(r3.number()) });
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsMobileAppBridge", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsTelemetry"), n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.each, i3 = n3.hasOwn, l2 = "fbmq-0.1", s2 = { AddPaymentInfo: "fb_mobile_add_payment_info", AddToCart: "fb_mobile_add_to_cart", AddToWishlist: "fb_mobile_add_to_wishlist", CompleteRegistration: "fb_mobile_complete_registration", InitiateCheckout: "fb_mobile_initiated_checkout", Other: "other", Purchase: "fb_mobile_purchase", Search: "fb_mobile_search", ViewContent: "fb_mobile_content_view" }, u2 = { content_ids: "fb_content_id", content_type: "fb_content_type", currency: "fb_currency", num_items: "fb_num_items", search_string: "fb_search_string", value: "_valueToSum", contents: "fb_content" }, c2 = {};
          function d2(e3) {
            return "fbmq_" + e3[1];
          }
          function m2(t4) {
            if (i3(c2, t4[0]) && i3(c2[t4[0]], t4[1])) return true;
            var n4 = e2[d2(t4)], r4 = n4 && n4.getProtocol.call && n4.getProtocol() === l2 ? n4 : null;
            return r4 !== null && (c2[t4[0]] = c2[t4[0]] || {}, c2[t4[0]][t4[1]] = r4), r4 !== null;
          }
          function p2(e3) {
            var t4 = [], n4 = c2[e3.id] || {};
            for (var r4 in n4) i3(n4, r4) && t4.push(n4[r4]);
            return t4;
          }
          function _2(e3) {
            return p2(e3).length > 0;
          }
          function f2(e3) {
            return i3(s2, e3) ? s2[e3] : e3;
          }
          function g2(e3) {
            return i3(u2, e3) ? u2[e3] : e3;
          }
          function h2(e3) {
            if (typeof e3 == "string") return e3;
            if (typeof e3 == "number") return isNaN(e3) ? void 0 : e3;
            try {
              return JSON.stringify(e3);
            } catch (e4) {
            }
            if (e3.toString && e3.toString.call) return e3.toString();
          }
          function y2(e3) {
            var t4 = {};
            if (e3 != null && G(e3) === "object") {
              for (var n4 in e3) if (i3(e3, n4)) {
                var r4 = h2(e3[n4]);
                r4 != null && (t4[g2(n4)] = r4);
              }
            }
            return t4;
          }
          var C2 = 0;
          function b2() {
            var e3 = C2;
            C2 = 0, t3.logMobileNativeForwarding(e3);
          }
          function v2(e3, t4, n4) {
            r3(p2(e3), function(r4) {
              return r4.sendEvent(e3.id, f2(t4), JSON.stringify(y2(n4)));
            }), C2++, setTimeout(b2, 0);
          }
          o2.exports = { pixelHasActiveBridge: _2, registerBridge: m2, sendEvent: v2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsModuleBitmap", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = 4095;
          function t3(t4) {
            if (typeof btoa != "function") return null;
            for (var n3 = [], r3 = 0; r3 < t4.length; r3++) {
              var o3 = t4[r3];
              if (Math.floor(o3) !== o3 || o3 < 0 || o3 > e3) return null;
              for (var a4 = Math.floor(o3 / 8); n3.length <= a4; ) n3.push(0);
              n3[a4] = n3[a4] | 128 >> o3 % 8;
            }
            for (var i2 = "", l2 = 0; l2 < n3.length; l2++) i2 += String.fromCharCode(n3[l2]);
            try {
              return btoa(i2).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
            } catch (e4) {
              return null;
            }
          }
          o2.exports = { encodeModuleBitmap: t3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsModuleEncodings", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = a2.getFbeventsModules("SignalsFBEventsModuleEncodingsTypedef"), i3 = a2.getFbeventsModules("SignalsFBEventsTyped"), l2 = i3.Typed, s2 = a2.getFbeventsModules("SignalsFBEventsUtils"), u2 = s2.keys, c2 = a2.getFbeventsModules("SignalsFBEventsModuleBitmap"), d2 = c2.encodeModuleBitmap, m2 = (function() {
            function t4() {
              I(this, t4);
            }
            return D(t4, [{ key: "setModuleEncodingsUnsafe", value: function(t5) {
              var e3 = n3(t5, r3);
              e3 != null && (this.moduleEncodings = e3);
            } }, { key: "addEncodings", value: function(r4) {
              if (!(e2.fbq == null || e2.fbq.__fbeventsResolvedModules == null) && this.moduleEncodings != null) {
                var t5 = n3(e2.fbq.__fbeventsResolvedModules, l2.object());
                if (t5 != null) {
                  var o3 = [], a3 = this.moduleEncodings.map;
                  if (a3 != null) {
                    var i4 = O(u2(t5)), s3;
                    try {
                      for (i4.s(); !(s3 = i4.n()).done; ) {
                        var c3 = s3.value;
                        c3 in a3 && o3.push(a3[c3]);
                      }
                    } catch (e3) {
                      i4.e(e3);
                    } finally {
                      i4.f();
                    }
                  }
                  if (o3.length > 0) {
                    this.moduleEncodings.hash != null && r4.append("hme", this.moduleEncodings.hash);
                    var m3 = this.moduleEncodings.compact === true ? d2(o3) : null;
                    m3 != null ? r4.append("ex_mb", m3) : r4.append("ex_m", o3.join(","));
                  }
                }
              }
            } }]);
          })(), p2 = new m2();
          o2.exports = p2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsModuleEncodingsTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed;
          function n3(e4) {
            return e4 === true;
          }
          var r3 = t3.objectWithFields({ map: t3.allowNull(t3.mapOf(t3.number())), hash: t3.allowNull(t3.string()), compact: n3 });
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsNetworkConfig", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = { ENDPOINT: "https://www.facebook.com/tr/", INSTAGRAM_TRIGGER_ATTRIBUTION: "https://www.instagram.com/tr/", TRANSPORT_FORM_ATTRIBUTE: "data-fbq-transport", TOPICS_API_ENDPOINT: "https://www.facebook.com/privacy_sandbox/topics/registration/" };
          o2.exports = e3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsNormalizers", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("normalizeSignalsFBEventsStringType"), t3 = e3.normalize, n3 = e3.normalizeState, r3 = e3.normalizeCountry;
          o2.exports = { email: a2.getFbeventsModules("normalizeSignalsFBEventsEmailType"), enum: a2.getFbeventsModules("normalizeSignalsFBEventsEnumType"), postal_code: a2.getFbeventsModules("normalizeSignalsFBEventsPostalCodeType"), phone_number: a2.getFbeventsModules("normalizeSignalsFBEventsPhoneNumberType"), dob: a2.getFbeventsModules("normalizeSignalsFBEventsDOBType"), normalize_state: n3, normalize_country: r3, string: t3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsOpenBridgeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ endpoints: t3.arrayOf(t3.objectWithFields({ targetDomain: t3.allowNull(t3.string()), endpoint: t3.allowNull(t3.string()), usePathCookie: t3.allowNull(t3.boolean()), fallbackDomain: t3.allowNull(t3.string()), mpcFallbackDomain: t3.allowNull(t3.string()), enrichmentEnabled: t3.allowNull(t3.boolean()), enrichmentDisabled: t3.allowNull(t3.boolean()), clearEnrichmentCookie: t3.allowNull(t3.boolean()), alwaysRetry: t3.allowNull(t3.boolean()), sbcPassthroughEnabled: t3.allowNull(t3.boolean()) })), eventsFilter: t3.allowNull(t3.objectWithFields({ filteringMode: t3.allowNull(t3.string()), eventNames: t3.allowNull(t3.arrayOf(t3.string())) })), additionalUserData: t3.allowNull(t3.objectWithFields({ sendFBLoginID: t3.allowNull(t3.boolean()), useSGWUserData: t3.allowNull(t3.boolean()) })), blockedWebsites: t3.allowNull(t3.arrayOf(t3.string())) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsOptIn", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.each, n3 = e3.filter, r3 = e3.hasOwn, i3 = e3.keys, l2 = e3.some;
          function s2(e4) {
            t3(i3(e4), function(t4) {
              if (l2(e4[t4], function(t5) {
                return r3(e4, t5);
              })) throw new Error("Circular subOpts are not allowed. " + t4 + " depends on another subOpt");
            });
          }
          var u2 = (function() {
            function e4() {
              var t4 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
              I(this, e4), S(this, "_opts", {}), this._subOpts = t4, s2(this._subOpts);
            }
            return D(e4, [{ key: "_getOpts", value: function(t4) {
              return [].concat(R(r3(this._subOpts, t4) ? this._subOpts[t4] : []), [t4]);
            } }, { key: "_setOpt", value: function(t4, n4, r4) {
              var e5 = this._opts[n4];
              if (e5 == null) {
                var o3 = {};
                this._opts[n4] = o3, e5 = o3;
              }
              e5[t4] = r4;
            } }, { key: "optIn", value: function(n4, r4) {
              var e5 = this, o3 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
              return t3(this._getOpts(r4), function(t4) {
                var a3 = o3 == true && e5.isOptedOut(n4, r4);
                a3 || e5._setOpt(n4, t4, true);
              }), this;
            } }, { key: "optOut", value: function(n4, r4) {
              var e5 = this;
              return t3(this._getOpts(r4), function(t4) {
                return e5._setOpt(n4, t4, false);
              }), this;
            } }, { key: "isOptedIn", value: function(t4, n4) {
              return this._opts[n4] != null && this._opts[n4][t4] === true;
            } }, { key: "isOptedOut", value: function(t4, n4) {
              return this._opts[n4] != null && this._opts[n4][t4] === false;
            } }, { key: "listPixelIds", value: function(t4) {
              var e5 = this._opts[t4];
              return e5 != null ? n3(i3(e5), function(t5) {
                return e5[t5] === true;
              }) : [];
            } }]);
          })();
          o2.exports = u2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPageStatusEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = t3.coerce;
          function i3(e4) {
            var t4 = r3(e4, n3.string());
            return t4 === "active" || t4 === "inactive" ? [t4] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPageStatusMonitor", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var n3 = a2.getFbeventsModules("SignalsFBEventsPageStatusEvent"), r3 = false;
          function i3() {
            r3 || typeof e2 != "undefined" && (r3 = true, e2.addEventListener("pagehide", function() {
              n3.trigger("inactive");
            }), typeof t2 != "undefined" && t2.visibilityState && t2.addEventListener("visibilitychange", function() {
              t2.visibilityState === "hidden" ? n3.trigger("inactive") : t2.visibilityState === "visible" && n3.trigger("active");
            }));
          }
          function l2(e3) {
            return n3.listen(e3);
          }
          function s2(e3) {
            return n3.listenOnce(e3);
          }
          o2.exports = { initPageStatusMonitor: i3, subscribeToPageStatus: l2, subscribeToPageStatusOnce: s2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsParallelFireConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ target: t3.string() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPDLExplicitUserDataConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = Object.freeze({ em: "em", ph: "ph", external_id: "external_id" }), r3 = t3.objectWithFields({ acceptedFields: t3.allowNull(t3.arrayOf(t3.enumeration(n3))) });
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsPhoneShape", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsPixelPIIConstants"), t3 = e3.PHONE_NUMBER_REGEX, n3 = e3.VALID_DATE_REGEX_FORMATS, r3 = a2.getFbeventsModules("SignalsPixelRestrictedValue"), i3 = r3.countDigits, l2 = r3.isRestrictedValue, s2 = a2.getFbeventsModules("SignalsFBEventsLogging"), u2 = s2.logTaggedError, c2 = a2.getFbeventsModules("SignalsFBEventsUtils"), d2 = c2.keys, m2 = c2.map, p2 = c2.some, _2 = 7, f2 = 15, g2 = /^\+?[\d\-.() ]+$/, h2 = m2(d2(n3), function(e4) {
            return new RegExp(e4);
          });
          function y2(e4) {
            if (e4.indexOf("-") < 0 && e4.indexOf(".") < 0) return false;
            var t4 = e4.replace(/\./g, "-");
            return p2(h2, function(e5) {
              return e5.test(t4);
            });
          }
          function C2(e4, n4) {
            if (n4) try {
              return g2.test(e4);
            } catch (e5) {
              u2(e5, "email_phone_coverage");
            }
            return t3.test(e4);
          }
          function b2(e4, t4) {
            if (y2(e4) || !C2(e4, t4)) return false;
            var n4 = i3(e4);
            return n4 >= _2 && n4 <= f2 && !l2(e4);
          }
          o2.exports = { MAX_PHONE_DIGITS: f2, MIN_PHONE_DIGITS: _2, PHONE_CHARS_ONLY: g2, isPhoneShaped: b2, looksLikeDate: y2, matchesPhoneShape: C2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPhoneValueEligibility", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), t3 = a2.getFbeventsModules("SignalsPixelPIIConstants"), n3 = t3.PII_KEY_ALIAS_TO_SHORT_CODE, r3 = t3.PII_KEYS_TO_ALIASES_EXPANDED, i3 = a2.getFbeventsModules("SignalsFBEventsUtils"), l2 = i3.filter, s2 = i3.hasOwn, u2 = i3.keys, c2 = n3, d2 = { "": true, null: true, undefined: true, unknown: true, none: true, nan: true, "n/a": true, false: true, true: true, "[object object]": true };
          function m2(e4) {
            return e4 == null || typeof e4 == "string" && s2(d2, e4.trim().toLowerCase());
          }
          function p2() {
            try {
              return e3.eval("drop_invalid_phone_sentinels");
            } catch (e4) {
              return false;
            }
          }
          function _2(e4) {
            var t4 = e4.toLowerCase();
            return t4 === "ph" || s2(c2, t4) && c2[t4] === "ph" || r3.ph.indexOf(t4) >= 0;
          }
          function f2(e4) {
            return p2() && m2(e4);
          }
          function g2(e4, t4) {
            return p2() && _2(e4) && m2(t4);
          }
          function h2(e4) {
            if (!p2()) return e4;
            var t4 = e4, n4 = O(u2(e4)), r4;
            try {
              for (n4.s(); !(r4 = n4.n()).done; ) {
                var o3 = r4.value;
                _2(o3) && m2(e4[o3]) && (t4 === e4 && (t4 = v({}, e4)), delete t4[o3]);
              }
            } catch (e5) {
              n4.e(e5);
            } finally {
              n4.f();
            }
            return t4;
          }
          function y2(e4) {
            if (!p2()) return e4;
            var t4 = e4, n4 = O(u2(e4)), r4;
            try {
              for (n4.s(); !(r4 = n4.n()).done; ) {
                var o3 = r4.value, a3 = e4[o3];
                if (_2(o3)) {
                  var i4 = a3 == null ? [] : l2(a3, function(e5) {
                    return !m2(e5.value);
                  });
                  (a3 == null || i4.length === 0 || i4.length !== a3.length) && (t4 === e4 && (t4 = v({}, e4)), i4.length === 0 ? delete t4[o3] : t4[o3] = i4);
                }
              }
            } catch (e5) {
              n4.e(e5);
            } finally {
              n4.f();
            }
            return t4;
          }
          o2.exports = { filterInvalidPhoneUserData: h2, filterInvalidPhoneSourceAttributedUserData: y2, shouldDropInvalidPhoneValue: f2, shouldDropInvalidPhoneValueForKey: g2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPIIAutomatchedEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(e4) {
            var n4 = r3(e4, t3);
            return n4 != null ? [n4] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPIIConflictingEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(e4) {
            var n4 = r3(e4, t3);
            return n4 != null ? [n4] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPIIInvalidatedEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce;
          function i3(e4) {
            var n4 = r3(e4, t3);
            return n4 != null ? [n4] : null;
          }
          var l2 = new e3(i3);
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPixelCookie", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logWarning, n3 = e3.META_PIXEL_PRODUCT_NAME, r3 = a2.getFbeventsModules("SignalsFBEventsUtils"), i3 = r3.getCurrentTime, l2 = "fb", s2 = 4, u2 = 5, c2 = ["AQ", "Ag", "Aw", "BA", "BQ", "Bg"], d2 = 2, m2 = 8, p2 = "__DOT__", _2 = new RegExp(p2, "g"), f2 = /\./g, g2 = "cookie", h2 = (function() {
            function e4(t4) {
              I(this, e4), typeof t4 == "string" ? this.maybeUpdatePayload(t4) : (this.subdomainIndex = t4.subdomainIndex, this.creationTime = t4.creationTime, this.payload = t4.payload, this.appendix = t4.appendix);
            }
            return D(e4, [{ key: "pack", value: function() {
              var e5 = this.payload != null ? this.payload.replace(f2, p2) : "", t4 = [l2, this.subdomainIndex, this.creationTime, e5, this.appendix].filter(function(e6) {
                return e6 != null;
              });
              return t4.join(".");
            } }, { key: "maybeUpdatePayload", value: function(t4) {
              (this.payload === null || this.payload !== t4) && (this.payload = t4, this.creationTime = i3());
            } }], [{ key: "unpack", value: function(o3) {
              try {
                var r4 = o3.split(".");
                if (r4.length !== s2 && r4.length !== u2) return null;
                var a3 = B(r4, 5), i4 = a3[0], p3 = a3[1], f3 = a3[2], h3 = a3[3], y2 = a3[4];
                if (y2 != null) {
                  if (y2.length !== d2 && y2.length !== m2) throw new Error("Illegal appendix length");
                  if (y2.length === d2 && !c2.includes(y2)) throw new Error("Illegal appendix");
                }
                if (i4 !== l2) if (i4.includes(l2)) t3(new Error("Unexpected version number '".concat(r4[0], "'")), n3, g2);
                else throw new Error("Unexpected version number '".concat(r4[0], "'"));
                var C2 = parseInt(p3, 10);
                if (isNaN(C2)) throw new Error("Illegal subdomain index '".concat(r4[1], "'"));
                var b2 = parseInt(f3, 10);
                if (isNaN(b2)) throw new Error("Illegal creation time '".concat(r4[2], "'"));
                if (h3 == null || h3 === "") throw new Error("Empty cookie payload");
                var v2 = h3.replace(_2, ".");
                return new e4({ creationTime: b2, payload: v2, subdomainIndex: C2, appendix: y2 });
              } catch (e5) {
                return t3(e5, n3, g2), null;
              }
            } }]);
          })();
          o2.exports = h2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPixelPIISchema", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsPixelPIIConstants"), t3 = e3.GENDER_SYNONYMS;
          o2.exports = { default: { type: "string", typeParams: { lowercase: true, strip: "whitespace_only" } }, ph: { type: "phone_number" }, em: { type: "email" }, fn: { type: "string", typeParams: { lowercase: true, strip: "whitespace_and_punctuation" } }, ln: { type: "string", typeParams: { lowercase: true, strip: "whitespace_and_punctuation" } }, zp: { type: "postal_code" }, ct: { type: "string", typeParams: { lowercase: true, strip: "all_non_latin_alpha_numeric", test: "^[a-z]+" } }, st: { type: "normalize_state" }, country: { type: "normalize_country" }, db: { type: "dob" }, dob: { type: "date" }, doby: { type: "string", typeParams: { test: "^[0-9]{4,4}$" } }, ge: { type: "enum", typeParams: { lowercase: true, options: ["f", "m"], synonyms: t3 } }, dobm: { type: "string", typeParams: { test: "^(0?[1-9]|1[012])$|^jan|^feb|^mar|^apr|^may|^jun|^jul|^aug|^sep|^oct|^nov|^dec" } }, dobd: { type: "string", typeParams: { test: "^(([0]?[1-9])|([1-2][0-9])|(3[01]))$" } } };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPixelQueueState", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logWarning, n3 = a2.getFbeventsModules("PixelQueue"), r3 = a2.getFbeventsModules("SignalsEventPayload"), i3 = a2.getFbeventsModules("signalsFBEventsSendGET"), l2 = a2.getFbeventsModules("signalsFBEventsSendFetch"), s2 = a2.getFbeventsModules("SignalsFBEventsComparedManagers"), u2 = 197307666770807, c2 = String(u2), d2 = "z0", m2 = "z1", p2 = "z2", _2 = null, f2 = null, g2 = null;
          function h2(e4) {
            _2 == null && (_2 = new n3(e4));
          }
          function y2(e4) {
            if (e4 == null) return null;
            if (Array.isArray(e4)) return e4;
            if (typeof e4.length != "number") return null;
            var n4 = [];
            try {
              for (var r4 = 0; r4 < e4.length; r4++) n4.push(e4[r4]);
            } catch (e5) {
              return t3(e5, "pixel", "qualityChecker"), null;
            }
            return n4;
          }
          function C2(e4) {
            var t4 = O(e4), n4;
            try {
              for (t4.s(); !(n4 = t4.n()).done; ) {
                var r4 = n4.value;
                b2(r4);
              }
            } catch (e5) {
              t4.e(e5);
            } finally {
              t4.f();
            }
          }
          function b2(e4) {
            var n4 = y2(e4);
            if (n4 != null) {
              if (_2 == null) {
                try {
                  if (n4.length > 1 && n4[0] === "init") {
                    var r4 = n4[1];
                    (typeof r4 == "number" && r4 === u2 || typeof r4 == "string" && r4 === c2) && h2("fbevents");
                  }
                } catch (e5) {
                  t3(e5, "pixel", "qualityChecker");
                }
                return;
              }
              try {
                S2(n4);
              } catch (e5) {
                t3(e5, "pixel", "qualityChecker");
              }
            }
          }
          function S2(e4) {
            if (_2 != null) {
              var t4 = _2;
              if (e4[0] === "track" && !(e4.length < 3)) {
                var n4 = e4[1], r4 = e4[2], o3 = e4[3];
                if (typeof n4 == "string" && !(r4 == null || G(r4) !== "object")) {
                  var a3 = { eventName: n4, params: v({}, r4), eventData: o3 };
                  t4.enqueue(a3);
                }
              }
            }
          }
          function R2(e4, t4, n4, r4) {
            var o3;
            if (e4 === c2) {
              f2 = t4, g2 = n4;
              var a3 = (o3 = r4 == null ? void 0 : r4.enabled) !== null && o3 !== void 0 ? o3 : false;
              L2(a3);
            }
          }
          function L2(e4) {
            if (_2 != null) {
              var n4 = _2;
              try {
                e4 ? n4.setHandler(k2()) : (n4.disableStorage(), n4.setHandler(E2()));
              } catch (e5) {
                t3(e5, "pixel", "qualityChecker");
              }
            }
          }
          function E2() {
            return function(e4) {
              for (var t4; t4 = e4.dequeueItem(); ) (function(t5) {
                e4.markItemAsCompleted(t5);
              })(t4);
            };
          }
          function k2() {
            var e4 = s2.getComparedURL(), t4 = s2.getComparedReferrer();
            return function(n4) {
              for (var r4; r4 = n4.dequeueItem(); ) (function(r5) {
                I2(n4, r5, e4, t4), T2(n4, r5, e4, t4), D2(n4, r5, e4, t4);
              })(r4);
            };
          }
          function I2(e4, t4, n4, r4) {
            var o3, a3 = t4.item, i4 = a3.eventName, s3 = a3.eventData, u3 = x2(i4, (o3 = s3 == null ? void 0 : s3.eventID) !== null && o3 !== void 0 ? o3 : "", n4, r4);
            u3.append("qttag", d2), l2(u3).then(function(n5) {
              e4.markItemAsCompleted(t4);
            }).catch(function(n5) {
              e4.markItemAsFailed(t4);
            });
          }
          function T2(e4, t4, n4, r4) {
            var o3, a3 = t4.item, l3 = a3.eventName, s3 = a3.eventData, u3 = x2(l3, (o3 = s3 == null ? void 0 : s3.eventID) !== null && o3 !== void 0 ? o3 : "", n4, r4);
            u3.append("qttag", m2), i3(u3);
          }
          function D2(e4, t4, n4, r4) {
            var o3, a3 = t4.item, l3 = a3.eventName, s3 = a3.eventData, u3 = x2(l3, (o3 = s3 == null ? void 0 : s3.eventID) !== null && o3 !== void 0 ? o3 : "", n4, r4);
            u3.append("qttag", p2), i3(u3, { highFetchPriority: true });
          }
          function x2(e4, t4, n4, o3) {
            var a3 = new r3();
            return a3.append("id", c2), a3.append("ev", e4), a3.append("eid", t4), a3.append("dl", n4), a3.append("rl", o3), a3.append("a", "fbq_js"), a3.append("ts", String((/* @__PURE__ */ new Date()).valueOf())), a3.append("v", f2 != null ? f2 : "0.0.404"), g2 != null && a3.append("r", g2), a3;
          }
          o2.exports = { tryInitQueue: C2, tryEnqueueCommand: b2, trySetQueueHandler: R2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPixelTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ eventCount: t3.number(), id: t3.fbid(), userData: t3.mapOf(t3.string()), userDataFormFields: t3.mapOf(t3.string()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPlugin", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = D(function e4(t3) {
            I(this, e4), S(this, "__fbEventsPlugin", 1), this.plugin = t3, this.__fbEventsPlugin = 1;
          });
          o2.exports = e3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPluginLoadedEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent");
          function t3(e4) {
            var t4 = e4 != null && typeof e4 == "string" ? e4 : null;
            return t4 != null ? [t4] : null;
          }
          o2.exports = new e3(t3);
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsPluginManager", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), t3 = a2.getFbeventsModules("SignalsFBEventsEvents"), n3 = t3.pluginLoaded, r3 = a2.getFbeventsModules("SignalsFBEventsJSLoader"), i3 = a2.getFbeventsModules("SignalsFBEventsLogging"), l2 = i3.logWarning, s2 = a2.getFbeventsModules("SignalsFBEventsUtils"), u2 = s2.hasOwn, c2 = a2.getFbeventsModules("SignalsFBEventsPlugin");
          function d2(e4) {
            return "fbevents.plugins.".concat(e4);
          }
          function m2(e4, t4) {
            if (e4 === "fbevents") return new c2(function() {
            });
            if (t4 instanceof c2) return t4;
            if (t4 == null || G(t4) !== "object") return l2(new Error("Invalid pluginAPI registered ".concat(e4))), new c2(function() {
            });
            var n4 = t4.__fbEventsPlugin, r4 = t4.plugin;
            return n4 !== 1 || typeof r4 != "function" ? (l2(new Error("Invalid plugin registered ".concat(e4))), new c2(function() {
            })) : new c2(r4);
          }
          var p2 = (function() {
            function t4(e4, n4) {
              I(this, t4), S(this, "_loadedPlugins", {}), this._instance = e4, this._lock = n4;
            }
            return D(t4, [{ key: "registerPlugin", value: function(r4, o3) {
              u2(this._loadedPlugins, r4) || (this._loadedPlugins[r4] = m2(r4, o3), this._loadedPlugins[r4].plugin(a2, this._instance, e3), n3.trigger(r4), this._lock.releasePlugin(r4));
            } }, { key: "loadPlugin", value: function(t5) {
              if (/^[a-zA-Z]\w+$/.test(t5) === false) throw new Error("Invalid plugin name: ".concat(t5));
              var e4 = d2(t5);
              if (this._loadedPlugins[e4]) return true;
              if (a2.fbIsModuleLoaded(e4)) return this.registerPlugin(e4, a2.getFbeventsModules(e4)), true;
              var n4 = "".concat(r3.CONFIG.CDN_BASE_URL, "signals/plugins/").concat(t5, ".js?v=").concat(a2.version);
              return this._loadedPlugins[e4] ? false : (this._lock.lockPlugin(e4), r3.loadJSFile(n4), true);
            } }]);
          })();
          o2.exports = p2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProcessCCRulesEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList");
          function n3() {
            for (var e4 = arguments.length, n4 = new Array(e4), r4 = 0; r4 < e4; r4++) n4[r4] = arguments[r4];
            var o3 = n4[0], a3 = n4[1], i3 = o3 instanceof t3 ? o3 : null, l2 = G(a3) === "object" ? a3 == null ? {} : v({}, a3) : null;
            return i3 != null ? [i3, l2] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProcessEmailAddress", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), t3 = e3.looksLikeHashed, n3 = a2.getFbeventsModules("SignalsFBEventsLogging"), r3 = n3.logError, i3 = a2.getFbeventsModules("SignalsFBEventsUtils"), l2 = i3.each, s2 = i3.keys, u2 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), c2 = u2.trim, d2 = ["em", "email"];
          function m2(e4) {
            try {
              if (e4 == null || G(e4) !== "object") return e4;
              l2(s2(e4), function(n4) {
                var r4 = e4[n4];
                if (!t3(r4) && !(typeof d2.includes == "function" && !d2.includes(n4) || r4 == null || typeof r4 != "string")) {
                  var o3 = c2(r4);
                  o3.length !== 0 && (o3[o3.length - 1] === "," && (o3 = o3.slice(0, o3.length - 1)), e4[n4] = o3);
                }
              });
            } catch (e5) {
              e5.message = "[NormalizeEmailAddress]: " + e5.message, r3(e5);
            }
            return e4;
          }
          o2.exports = m2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProhibitedPixelConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ lockWebpage: t3.allowNull(t3.boolean()), blockReason: t3.allowNull(t3.string()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProhibitedSourcesTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ prohibitedSources: t3.arrayOf(t3.objectWithFields({ domain: t3.allowNull(t3.string()) })) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProtectedDataModeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ standardParams: t3.mapOf(t3.boolean()), disableAM: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsQE", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), t3 = a2.getFbeventsModules("SignalsFBEventsExperimentsTypedef"), n3 = a2.getFbeventsModules("SignalsFBEventsLegacyExperimentGroupsTypedef"), r3 = a2.getFbeventsModules("SignalsFBEventsTypeVersioning"), i3 = a2.getFbeventsModules("SignalsFBEventsTyped"), l2 = i3.coerce, s2 = a2.getFbeventsModules("SignalsFBEventsUtils"), u2 = s2.reduce, c2 = function() {
            return Math.random();
          };
          function d2(e4) {
            for (var t4 = u2(e4, function(e5, t5, n5) {
              if (n5 === 0) return e5.push([0, t5.allocation]), e5;
              var r5 = B(e5[n5 - 1], 2), o4 = r5[0], a4 = r5[1];
              return e5.push([a4, a4 + t5.allocation]), e5;
            }, []), n4 = c2(), r4 = 0; r4 < e4.length; r4++) {
              var o3 = e4[r4], a3 = o3.passRate, i4 = o3.code, l3 = o3.name, s3 = B(t4[r4], 2), d3 = s3[0], m3 = s3[1];
              if (n4 >= d3 && n4 < m3) {
                var p3 = c2() < a3;
                return { code: i4, isInExperimentGroup: p3, name: l3 };
              }
            }
            return null;
          }
          var m2 = (function() {
            function o3() {
              I(this, o3), S(this, "_result", null), S(this, "_hasRolled", false), S(this, "_isExposed", false), S(this, "CONTROL", "CONTROL"), S(this, "TEST", "TEST"), S(this, "UNASSIGNED", "UNASSIGNED");
            }
            return D(o3, [{ key: "setExperimentsUnsafe", value: function(o4) {
              var e4 = l2(o4, r3.waterfall([n3, t3]));
              e4 != null && (this._experiments = e4, this._hasRolled = false, this._result = null, this._isExposed = false);
            } }, { key: "get", value: function(t4) {
              if (!this._hasRolled) {
                var e4 = this._experiments;
                if (e4 == null) return null;
                var n4 = d2(e4);
                n4 != null && (this._result = n4), this._hasRolled = true;
              }
              return t4 == null || t4 === "" ? this._result : this._result != null && this._result.name === t4 ? this._result : null;
            } }, { key: "getCode", value: function() {
              var e4 = this.get();
              if (e4 == null) return "";
              var t4 = 0;
              return e4.isInExperimentGroup && (t4 |= 1), this._isExposed && (t4 |= 2), e4.code + t4.toString();
            } }, { key: "getAssignmentFor", value: function(t4) {
              var e4 = this.get();
              return e4 != null && e4.name === t4 ? (this._isExposed = true, e4.isInExperimentGroup ? this.TEST : this.CONTROL) : this.UNASSIGNED;
            } }, { key: "isInTest", value: function(n4) {
              if (e3.eval("release_" + n4)) return true;
              var t4 = this.get();
              return t4 != null && t4.name === n4 ? (this._isExposed = true, t4.isInExperimentGroup) : false;
            } }, { key: "clearExposure", value: function() {
              this._isExposed = false;
            } }]);
          })(), p2 = new m2();
          o2.exports = p2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsQEV2", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), t3 = a2.getFbeventsModules("SignalsFBEventsExperimentsV2Typedef"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce, i3 = function() {
            return Math.random();
          }, l2 = "meta_qe";
          function s2(e4) {
            for (var t4 = i3(), n4 = 0, r4 = 0, o3 = 0; o3 < e4.length; o3++) {
              var a3 = e4[o3], l3 = a3.passRate, s3 = a3.code, u3 = a3.name, c3 = a3.allocation;
              if (r4 = n4 + c3, t4 >= n4 && t4 < r4) {
                var d2 = i3() < l3;
                return { isExposed: false, isInTest: d2, code: s3, name: u3 };
              }
              n4 = r4;
            }
            return null;
          }
          var u2 = (function() {
            function n4() {
              I(this, n4), S(this, "_experiments", []), S(this, "_pageLoadLevelEvaluationExperimentResults", /* @__PURE__ */ new Map()), S(this, "_eventLevelEvaluationExperimentResults", /* @__PURE__ */ new Map()), S(this, "_metaQEExposed", false), S(this, "PAGE_LOAD_LEVEL", "PAGE_LOAD_LEVEL"), S(this, "EVENT_LEVEL", "EVENT_LEVEL");
            }
            return D(n4, [{ key: "_getMetaQEConfig", value: function(n5) {
              return e3.get(n5, "metaQE");
            } }, { key: "isInMetaQETreatment", value: function(t4) {
              var e4 = this._getMetaQEConfig(t4);
              return e4 != null ? (this._metaQEExposed = true, e4.meta_qe.in_treatment) : false;
            } }, { key: "isInMetaQEControl", value: function(t4) {
              var e4 = this._getMetaQEConfig(t4);
              return e4 != null ? (this._metaQEExposed = true, e4.meta_qe.in_control) : false;
            } }, { key: "setExperimentsUnsafe", value: function(n5) {
              var e4 = r3(n5, t3);
              e4 != null && (this._experiments = e4);
            } }, { key: "_reset", value: function() {
              this._pageLoadLevelEvaluationExperimentResults.clear(), this._eventLevelEvaluationExperimentResults.clear(), this._metaQEExposed = false;
            } }, { key: "clearExposure", value: function(t4) {
              this._eventLevelEvaluationExperimentResults.has(t4) && this._eventLevelEvaluationExperimentResults.delete(t4);
            } }, { key: "isInTest", value: function(t4, n5) {
              return this.getTreatmentAssignment(t4, n5) === true;
            } }, { key: "getTreatmentAssignment", value: function(t4, n5) {
              var e4 = this._getExperimentByName(t4);
              if (e4 == null) return null;
              var r4 = this._getExperimentResultForUniverse(e4.universe, e4.evaluationType, n5);
              return r4 == null || r4.name !== t4 ? null : (r4.isExposed = true, r4.isInTest);
            } }, { key: "isInTestPageLoadLevelExperiment", value: function(t4) {
              var e4 = this._getExperimentByName(t4);
              if (e4 == null || e4.evaluationType != this.PAGE_LOAD_LEVEL) return false;
              var n5 = this._getPageLoadLevelExperimentResult(e4.universe);
              return n5 == null || n5.name !== t4 ? false : (n5.isExposed = true, n5.isInTest);
            } }, { key: "getExperimentResultParams", value: function(t4, n5) {
              for (var e4 = [], r4 = 0; r4 < this._experiments.length; r4++) {
                var o3 = this._experiments[r4], a3 = this._getExperimentResultForUniverse(o3.universe, o3.evaluationType, t4);
                if (a3 != null) {
                  var i4 = this._getParamByResult(a3);
                  e4.includes(i4) || e4.push(i4);
                }
              }
              var l3 = this.getMetaQEParam(n5);
              return l3 != null && !e4.includes(l3) && e4.push(l3), e4;
            } }, { key: "getMetaQEParam", value: function(t4) {
              var e4 = this._getMetaQEConfig(t4);
              if (e4 == null || !e4.meta_qe.in_treatment && !e4.meta_qe.in_control) return null;
              var n5 = this._getExperimentByName(l2);
              if (n5 == null) return null;
              var r4 = 0;
              return e4.meta_qe.in_treatment && (r4 |= 1), this._metaQEExposed && (r4 |= 2), n5.code + r4.toString();
            } }, { key: "_getParamByResult", value: function(t4) {
              var e4 = 0;
              return t4.isInTest && (e4 |= 1), t4.isExposed && (e4 |= 2), t4.code + e4.toString();
            } }, { key: "_getExperimentResultForUniverse", value: function(t4, n5, r4) {
              return n5 === this.PAGE_LOAD_LEVEL ? this._getPageLoadLevelExperimentResult(t4) : this._getEventLevelExperimentResult(t4, r4);
            } }, { key: "_getPageLoadLevelExperimentResult", value: function(t4) {
              if (this._pageLoadLevelEvaluationExperimentResults.has(t4)) return this._pageLoadLevelEvaluationExperimentResults.get(t4);
              var e4 = this._getExperimentsByUniverse(t4), n5 = s2(e4);
              return this._pageLoadLevelEvaluationExperimentResults.set(t4, n5), n5;
            } }, { key: "_getEventLevelExperimentResult", value: function(t4, n5) {
              if (this._eventLevelEvaluationExperimentResults.has(n5)) {
                var e4 = this._eventLevelEvaluationExperimentResults.get(n5);
                if (e4 && e4.has(t4)) return e4.get(t4);
              }
              var r4 = this._getExperimentsByUniverse(t4), o3 = s2(r4);
              this._eventLevelEvaluationExperimentResults.has(n5) || this._eventLevelEvaluationExperimentResults.set(n5, /* @__PURE__ */ new Map());
              var a3 = this._eventLevelEvaluationExperimentResults.get(n5);
              return a3 && a3.set(t4, o3), o3;
            } }, { key: "_getExperimentByName", value: function(t4) {
              for (var e4 = 0; e4 < this._experiments.length; e4++) {
                var n5 = this._experiments[e4];
                if (n5.name === t4) return n5;
              }
              return null;
            } }, { key: "_getExperimentsByUniverse", value: function(t4) {
              for (var e4 = [], n5 = 0; n5 < this._experiments.length; n5++) {
                var r4 = this._experiments[n5];
                r4.universe === t4 && e4.push(r4);
              }
              return e4;
            } }]);
          })(), c2 = new u2();
          o2.exports = c2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsQualityCheckerConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enabled: t3.boolean() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsRawCookieOps", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), n3 = e3.logWarning, r3 = a2.getFbeventsModules("SignalsFBEventsUtils"), i3 = r3.hasOwn, l2 = a2.getFbeventsModules("SignalsFBEventsLocalStorageUtils"), s2 = l2.setLocalStorageItem, u2 = l2.getLocalStorageItem, c2 = l2.isLocalStorageSupported, d2 = false, m2 = "0", p2 = "fbcEbpOrigin", _2 = "";
          function f2(e4) {
            d2 = e4;
          }
          function g2() {
            return m2;
          }
          function h2(e4) {
            if (_2 = e4, c2()) try {
              s2(p2, e4);
            } catch (e5) {
            }
          }
          function y2() {
            if (_2 !== "") return _2;
            if (c2()) try {
              var e4 = u2(p2);
              if (typeof e4 == "string" && e4 !== "") return _2 = e4, e4;
            } catch (e5) {
            }
            return "";
          }
          function C2(e4) {
            for (var t3 = null, n4 = -1, r4 = 0; r4 < e4.length; r4++) {
              var o3 = e4[r4], a3 = o3.split(".");
              if (!(a3.length < 4 || a3[0] !== "fb")) {
                var i4 = parseInt(a3[2], 10);
                Number.isNaN(i4) || i4 > n4 && (t3 = o3, n4 = i4);
              }
            }
            return t3;
          }
          function b2(e4) {
            if (d2) {
              if (e4.length <= 1) {
                m2 = "0";
                return;
              }
              var t3 = C2(e4);
              if (t3 == null) {
                m2 = "2";
                return;
              }
              m2 = t3 !== e4[0] ? "1" : "0";
            }
          }
          function v2(e4) {
            var r4 = [];
            try {
              for (var o3 = t2.cookie.split(";"), a3 = "^\\s*".concat(e4, "=\\s*(.*?)\\s*$"), l3 = new RegExp(a3), s3 = 0; s3 < o3.length; s3++) {
                var u3 = o3[s3].match(l3);
                u3 && r4.push(u3[1]);
              }
              return b2(r4), r4 && i3(r4, "0") && typeof r4[0] == "string" ? r4[0] : "";
            } catch (e5) {
              return n3("Fail to read from cookie: " + e5.message), "";
            }
          }
          function S2(e4) {
            t2.cookie = e4;
          }
          function R2(e4) {
            var t3 = e4.indexOf("=");
            if (t3 < 0) return null;
            var n4 = e4.substring(0, t3), r4 = e4.indexOf(";", t3), o3 = r4 >= 0 ? e4.substring(t3 + 1, r4) : e4.substring(t3 + 1);
            return { name: n4, value: o3 };
          }
          o2.exports = { parseCookieString: R2, readCookieRaw: v2, doRawCookieWrite: S2, setEnableBetterFbcDetection: f2, getBetterFbcAvailable: g2, setFbcEbpOrigin: h2, getFbcEbpOrigin: y2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsRegexParamFilterConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ require_exact_match: t3.boolean(), potential_matches: t3.allowNull(t3.arrayOf(t3.string())) }), r3 = t3.objectWithFields({ regexParamFilter: t3.allowNull(t3.mapOf(t3.allowNull(t3.arrayOf(t3.allowNull(n3))))) });
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsResolveLegacyArguments", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = "report";
          function t3(e4) {
            var t4 = B(e4, 1), n4 = t4[0];
            return e4.length === 1 && Array.isArray(n4) ? { args: n4, isLegacySyntax: true } : { args: e4, isLegacySyntax: false };
          }
          function n3(t4) {
            var n4 = B(t4, 2), r4 = n4[0], o3 = n4[1];
            if (typeof r4 == "string" && r4.slice(0, e3.length) === e3) {
              var a4 = r4.slice(e3.length);
              return a4 === "CustomEvent" ? (o3 != null && G(o3) === "object" && typeof o3.event == "string" && (a4 = o3.event), ["trackCustom", a4].concat(t4.slice(1))) : ["track", a4].concat(t4.slice(1));
            }
            return t4;
          }
          function r3(e4) {
            var r4 = t3(e4), o3 = r4.args, a4 = r4.isLegacySyntax, i2 = n3(o3);
            return { args: i2, isLegacySyntax: a4 };
          }
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsResolveLink", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsGetValidUrl"), n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.keys;
          function i3(n4, o3, a3) {
            var i4 = e2.top !== e2;
            if (!i4) {
              var l2;
              return ((l2 = n4 == null ? void 0 : n4.length) !== null && l2 !== void 0 ? l2 : 0) > 0 ? n4 : o3;
            }
            if (o3 == null || o3.length === 0) return n4;
            if (a3 != null) {
              var s2 = t3(o3);
              if (!s2) return n4;
              var u2 = s2.origin, c2 = r3(a3).some(function(e3) {
                return e3 != null && u2.includes(e3);
              });
              if (c2) return n4;
            }
            return o3;
          }
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsRestrictedDomainsConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ restrictedDomains: t3.allowNull(t3.arrayOf(t3.allowNull(t3.string()))), blacklistedIframeReferrers: t3.allowNull(t3.mapOf(t3.boolean())) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendBeacon", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsNetworkConfig"), n3 = a2.getFbeventsModules("SignalsFBEventsLogging"), r3 = n3.logWarning;
          function i3(n4, o3) {
            try {
              if (!e2.navigator || !e2.navigator.sendBeacon) return false;
              var a3 = o3 || {}, i4 = a3.url, l2 = i4 === void 0 ? t3.ENDPOINT : i4;
              return n4.set("rqm", "SB"), e2.navigator.sendBeacon(l2, n4.toFormData());
            } catch (e3) {
              return e3 instanceof Error && r3(new Error("[SendBeacon]:" + e3.message)), false;
            }
          }
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSendCloudbridgeEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = a2.getFbeventsModules("SignalsFBEventsMessageParamsTypedef"), i3 = new e3(n3.tuple([r3]));
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsEvents"), t3 = e3.setEventId, n3 = a2.getFbeventsModules("SignalsParamList"), r3 = a2.getFbeventsModules("SignalsFBEventsProcessCCRulesEvent"), i3 = a2.getFbeventsModules("SignalsFBEventsLateValidateCustomParametersEvent"), l2 = a2.getFbeventsModules("SignalsFBEventsUtils"), s2 = l2.each, u2 = l2.keys, c2 = a2.getFbeventsModules("SignalsFBEventsSetFilteredEventName"), d2 = a2.getFbeventsModules("SignalsFBEventsAsyncParamUtils"), m2 = d2.appendAsyncParamsAndSendEvent, p2 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), _2 = a2.getFbeventsModules("signalsFBEventsFillParamList");
          function f2(e4, o3) {
            e4.customData = v({}, e4.customData), e4.timestamp = (/* @__PURE__ */ new Date()).valueOf();
            var a3 = null, l3 = e4.customParams;
            if (l3 != null && (a3 = p2.eval("multi_eid_fix") ? l3.getEventId() : l3.get("eid")), a3 == null || a3 === "") {
              e4.customParams = e4.customParams || new n3();
              var d3 = e4.customParams;
              e4.id != null && t3.trigger(String(e4.id), d3, e4.eventName);
            }
            var f3 = r3.trigger(_2(e4), e4.customData);
            f3 != null && s2(f3, function(t4) {
              t4 != null && s2(u2(t4), function(r4) {
                e4.customParams = e4.customParams || new n3(), e4.customParams.append(r4, t4[r4]);
              });
            });
            var g2 = i3.trigger(String(e4.id), e4.customData || {}, e4.eventName, e4.customParams || new n3());
            g2 && s2(g2, function(t4) {
              t4 && s2(u2(t4), function(r4) {
                e4.customParams = e4.customParams || new n3(), e4.customParams.append(r4, t4[r4]);
              });
            });
            var h2 = c2.trigger(_2(e4));
            h2 != null && s2(h2, function(t4) {
              t4 != null && s2(u2(t4), function(r4) {
                e4.customParams = e4.customParams || new n3(), e4.customParams.append(r4, t4[r4]);
              });
            }), o3.asyncParamPromisesAllSettled ? m2(o3, e4) : o3.eventQueue.push(e4);
          }
          o2.exports = { sendEvent: f2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSendEventEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.Typed, i3 = r3.objectWithFields({ customData: r3.allowNull(r3.object()), customParams: function(n4) {
            return n4 instanceof t3 ? n4 : void 0;
          }, eventName: r3.string(), id: r3.string(), piiTranslator: function(t4) {
            return typeof t4 == "function" ? t4 : void 0;
          }, documentLink: r3.allowNull(r3.string()), referrerLink: r3.allowNull(r3.string()) }), l2 = new e3(r3.tuple([i3]));
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendEventImpl", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsSendEventEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsSendCloudbridgeEvent"), n3 = a2.getFbeventsModules("SignalsFBEventsFilterProtectedModeEvent"), r3 = a2.getFbeventsModules("SignalsFBEventsGetAutomaticParametersEvent"), i3 = a2.getFbeventsModules("SignalsFBEventsUtils"), l2 = i3.some, s2 = a2.getFbeventsModules("signalsFBEventsFireEvent"), u2 = a2.getFbeventsModules("SignalsFBEventsUtils"), c2 = u2.each, d2 = u2.hasOwn, m2 = u2.keys, p2 = a2.getFbeventsModules("SignalsParamList"), _2 = a2.getFbeventsModules("signalsFBEventsFeatureGate"), f2 = a2.getFbeventsModules("SignalsPixelCookieUtils"), g2 = f2.writeNewCookie, h2 = f2.CLICKTHROUGH_COOKIE_PARAM, y2 = a2.getFbeventsModules("SignalsFBEventsComparedManagers"), C2 = "_fbleid", b2 = 10080 * 60 * 1e3, v2 = a2.getFbeventsModules("generateEventId");
          function S2(e4, t4) {
            if (e4.id != null && _2("offsite_clo_beta_event_id_coverage", String(e4.id)) && e4.eventName === "Lead" && e4.customParams != null) {
              var n4 = e4.customParams.get(h2), r4 = e4.customParams != null ? e4.customParams.get("eid") : null;
              if (n4 != null && n4.trim() != "") {
                var o3 = r4 != null ? r4 : v2(t4 && t4.VERSION || "undefined", "LCP");
                r4 == null && e4.customParams != null && e4.customParams.append("eid", o3), g2(C2, o3, b2);
              }
            }
          }
          function R2(e4) {
            var t4 = r3.trigger(String(e4.id), e4.eventName);
            t4 != null && c2(t4, function(t5) {
              t5 != null && c2(m2(t5), function(n4) {
                e4.customParams = e4.customParams || new p2(), e4.customParams.append(n4, t5[n4]);
              });
            });
          }
          function L2(e4) {
            var t4 = e4.customParams;
            if (t4 != null) {
              var n4 = e4.documentLink;
              n4 !== y2.getComparedURL() && t4.append("dlc", "1");
              var r4 = e4.referrerLink;
              r4 !== y2.getComparedReferrer() && t4.append("rlc", "1");
            }
          }
          function E2(r4, o3) {
            var a3 = e3.trigger(r4);
            if (!l2(a3, function(e4) {
              return e4;
            })) {
              S2(r4, o3), R2(r4), n3.trigger(r4), L2(r4);
              var i4 = t3.trigger(r4);
              if (!l2(i4, function(e4) {
                return e4;
              })) {
                var u3 = d2(r4, "customData") && typeof r4.customData != "undefined" && r4.customData !== null;
                u3 || (r4.customData = {}), s2(r4);
              }
            }
          }
          o2.exports = E2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendFetch", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsNetworkConfig"), n3 = 2048, r3 = 8e3;
          function i3(t4) {
            var n4 = typeof e2 != "undefined" && typeof e2.DOMException != "undefined";
            if (n4 && t4 instanceof e2.DOMException) {
              var r4 = t4.name;
              return r4 === "AbortError" ? "abort" : r4 === "SecurityError" ? "security" : "unknown";
            }
            if (t4 instanceof TypeError) return "network";
            if (t4 instanceof Error) {
              var o3 = t4.name;
              if (o3 === "AbortError") return "abort";
              if (o3 === "SecurityError") return "security";
              if (o3 === "TypeError") return "network";
            }
            return "unknown";
          }
          function l2() {
            return typeof e2 != "undefined" && "AbortController" in e2 ? new e2.AbortController() : { signal: void 0, abort: function() {
            } };
          }
          function s2(e3, t4) {
            return u2.apply(this, arguments);
          }
          function u2() {
            return u2 = C(g().m(function o3(a3, s3) {
              var u3, c2, d2, m2, p2, _2, f2, h2, y2, C2, b2, S2, R2, L2;
              return g().w(function(o4) {
                for (; ; ) switch (o4.p = o4.n) {
                  case 0:
                    return u3 = s3 != null ? s3 : {}, c2 = u3.url, d2 = c2 === void 0 ? t3.ENDPOINT : c2, a3.set("rqm", "fetch"), m2 = a3.toQueryString(), p2 = d2 + "?" + m2, _2 = p2.length > n3, f2 = l2(), h2 = setTimeout(function() {
                      return f2.abort();
                    }, r3), y2 = "no-cors", C2 = "include", b2 = v({ method: _2 ? "POST" : "GET", mode: y2, credentials: C2, cache: "no-store", keepalive: true, signal: f2.signal, fetchPriority: "high" }, _2 ? { headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: a3.toQueryString() } : {}), o4.p = 1, S2 = _2 ? d2 : p2, o4.n = 2, e2.fetch(S2, b2);
                  case 2:
                    return o4.a(2, { ok: true, reason: "delivered" });
                  case 3:
                    return o4.p = 3, L2 = o4.v, R2 = i3(L2), o4.a(2, { ok: false, reason: R2, error: L2 });
                  case 4:
                    return o4.p = 4, clearTimeout(h2), o4.f(4);
                  case 5:
                    return o4.a(2);
                }
              }, o3, null, [[1, 3, 4, 5]]);
            })), u2.apply(this, arguments);
          }
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendFormPOST", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var n3 = a2.getFbeventsModules("SignalsFBEventsNetworkConfig"), r3 = a2.getFbeventsModules("SignalsFBEventsUtils"), i3 = r3.listenOnce, l2 = a2.getFbeventsModules("SignalsFBEventsLogging"), s2 = l2.logError, u2 = l2.logWarning, c2 = a2.getFbeventsModules("SignalsFBEventsGuardrail");
          function d2(r4, o3, a3) {
            try {
              var l3 = "fb" + Math.random().toString().replace(".", ""), d3 = t2.createElement("form");
              d3.method = "post", d3.action = o3 != null ? o3 : n3.ENDPOINT, d3.target = l3, d3.acceptCharset = "utf-8", d3.style.display = "none", d3.setAttribute(n3.TRANSPORT_FORM_ATTRIBUTE, "");
              var m2 = !!(e2.attachEvent && !e2.addEventListener), p2 = t2.createElement("iframe");
              m2 && (p2.name = l3), p2.src = "about:blank", p2.id = l3, p2.name = l3, d3.appendChild(p2);
              var _2 = c2.eval("fix_fbevent_uri_error"), f2 = false, g2 = null;
              return i3(p2, "load", function() {
                r4.set("rqm", "formPOST"), r4.forEach(function(e3, n4) {
                  var r5 = t2.createElement("input");
                  if (_2) try {
                    r5.name = decodeURIComponent(e3);
                  } catch (t3) {
                    r5.name = e3, u2(t3, "pixel", "SendFormPOST");
                  }
                  else r5.name = decodeURIComponent(e3);
                  r5.value = n4, d3.appendChild(r5);
                }), i3(p2, "load", function() {
                  f2 = true, g2 != null && clearTimeout(g2), d3.parentNode && d3.parentNode.removeChild(d3);
                }), d3.submit();
              }), t2.body != null && t2.body.appendChild(d3), a3 && (g2 = setTimeout(function() {
                f2 || a3(r4);
              }, 5e3)), true;
            } catch (e3) {
              return e3 instanceof Error && s2(new Error("[POST]:" + e3.message)), true;
            }
          }
          o2.exports = d2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSendGET", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsNetworkConfig"), n3 = a2.getFbeventsModules("SignalsFBEventsShouldRestrictReferrerEvent"), r3 = a2.getFbeventsModules("SignalsFBEventsUtils"), i3 = r3.some, l2 = 2048, s2 = 32 * 1024;
          function u2() {
            if (e2.navigator == null) return false;
            var t4 = e2.navigator.userAgent;
            if (t4 == null) return false;
            if (t4.indexOf("Android") >= 0 && (t4.indexOf("FB_IAB") >= 0 || t4.indexOf("Instagram") >= 0)) return true;
            var n4 = t4.indexOf("iPhone") >= 0 || t4.indexOf("iPad") >= 0;
            return !!(n4 && (t4.indexOf("FBIOS") >= 0 || t4.indexOf("Instagram") >= 0 || t4.indexOf("MessengerForiOS") >= 0 || t4.indexOf("MessengerLiteForiOS") >= 0));
          }
          function c2() {
            return u2() ? s2 : l2;
          }
          function d2(e3, r4) {
            try {
              var o3 = r4 || {}, a3 = o3.ignoreRequestLengthCheck, l3 = a3 === void 0 ? false : a3, s3 = o3.url, u3 = s3 === void 0 ? t3.ENDPOINT : s3, d3 = o3.highFetchPriority, m2 = d3 === void 0 ? false : d3, p2 = o3.expv2;
              e3.set("rqm", l3 ? "FGET" : "GET"), p2 != null && p2.length > 0 && e3.setAsDict("expv2", p2);
              var _2 = e3.toQueryString(), f2 = u3 + "?" + _2;
              if (l3 || f2.length < c2()) {
                var g2 = new Image();
                r4 != null && r4.errorHandler != null && (g2.onerror = r4.errorHandler);
                var h2 = n3.trigger(e3);
                return i3(h2, function(e4) {
                  return e4;
                }) && (g2.referrerPolicy = "origin"), m2 && (g2.fetchPriority = "high"), g2.src = f2, true;
              }
              return false;
            } catch (e4) {
              return false;
            }
          }
          o2.exports = d2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetCCRules", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed, i3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID"), l2 = r3.arrayOf(r3.objectWithFields({ id: r3.number(), rule: r3.string() }));
          function s2() {
            for (var e4 = arguments.length, t4 = new Array(e4), r4 = 0; r4 < e4; r4++) t4[r4] = arguments[r4];
            var o3 = t4[0];
            if (o3 == null || G(o3) !== "object") return null;
            var a3 = o3.pixelID, s3 = o3.rules, u3 = i3(a3);
            if (u3 == null) return null;
            var c2 = n3(s3, l2);
            return [{ rules: c2, pixelID: u3 }];
          }
          var u2 = new e3(s2);
          o2.exports = u2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetESTRules", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed, i3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID"), l2 = r3.objectWithFields({ condition: r3.objectOrString(), derived_event_name: r3.string(), rule_status: r3.allowNull(r3.string()), transformations: r3.allowNull(r3.array()), rule_id: r3.allowNull(r3.string()), source: r3.allowNull(r3.number()) }), s2 = r3.arrayOf(l2);
          function u2() {
            for (var e4 = arguments.length, t4 = new Array(e4), r4 = 0; r4 < e4; r4++) t4[r4] = arguments[r4];
            var o3 = t4[0];
            if (o3 == null || G(o3) !== "object") return null;
            var a3 = o3.pixelID, l3 = o3.rules, u3 = i3(a3);
            if (u3 == null) return null;
            var c3 = n3(l3, s2);
            return [{ rules: c3, pixelID: u3 }];
          }
          var c2 = new e3(u2);
          o2.exports = c2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetEventIDEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce, i3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID");
          function l2(e4, n4, o3) {
            var a3 = i3(e4), l3 = n4 instanceof t3 ? n4 : null, s3 = r3(o3, String);
            return a3 != null && l3 != null && s3 != null ? [a3, l3, s3] : null;
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetFilteredEventName", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsParamList");
          function n3(e4) {
            var n4 = e4 instanceof t3 ? e4 : null;
            return n4 != null ? [n4] : null;
          }
          var r3 = new e3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetIWLExtractorsEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsUtils"), n3 = t3.map, r3 = a2.getFbeventsModules("signalsFBEventsCoerceParameterExtractors"), i3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID");
          function l2() {
            for (var e4 = arguments.length, t4 = new Array(e4), o3 = 0; o3 < e4; o3++) t4[o3] = arguments[o3];
            var a3 = t4[0];
            if (a3 == null || G(a3) !== "object") return null;
            var l3 = a3.pixelID, s3 = a3.extractors, u2 = i3(l3), c2 = Array.isArray(s3) ? n3(s3, r3) : null, d2 = [];
            if (c2 != null) {
              var m2 = O(c2), p2;
              try {
                for (m2.s(); !(p2 = m2.n()).done; ) {
                  var _2 = p2.value;
                  _2 != null && d2.push(_2);
                }
              } catch (e5) {
                m2.e(e5);
              } finally {
                m2.f();
              }
            }
            return d2.length > 0 && u2 != null ? [{ extractors: d2, pixelID: u2 }] : null;
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetIWLParameterRulesEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed, i3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID"), l2 = r3.objectWithFields({ condition: r3.objectOrString(), derived_event_name: r3.string(), rule_id: r3.allowNull(r3.string()), extractors: r3.allowNull(r3.array()) });
          function s2(e4) {
            var t4 = l2(e4);
            return { condition: t4.condition, derived_event_name: t4.derived_event_name, rule_id: t4.rule_id, extractors: t4.extractors };
          }
          var u2 = r3.arrayOf(s2);
          function c2() {
            for (var e4 = arguments.length, t4 = new Array(e4), r4 = 0; r4 < e4; r4++) t4[r4] = arguments[r4];
            var o3 = t4[0];
            if (o3 == null || G(o3) !== "object") return null;
            var a3 = o3.pixelID, l3 = o3.rules, s3 = i3(a3);
            if (s3 == null) return null;
            var c3 = n3(l3, u2);
            return [{ rules: c3, pixelID: s3 }];
          }
          var d2 = new e3(c2);
          o2.exports = d2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSetUserDataForPDLEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("signalsFBEventsCoercePixelID"), n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.keys, i3 = /^[A-Za-z0-9_-]{43}$/;
          function l2(e4) {
            return typeof e4 == "string" && e4.length > 0 ? e4 : void 0;
          }
          function s2(e4) {
            return typeof e4 == "string" && i3.test(e4) ? e4 : void 0;
          }
          function u2() {
            for (var e4 = arguments.length, n4 = new Array(e4), o3 = 0; o3 < e4; o3++) n4[o3] = arguments[o3];
            var a3 = n4[0];
            if (a3 == null || G(a3) !== "object") return null;
            var i4 = a3.pixelID, u3 = a3.userData, c3 = t3(i4);
            if (c3 == null || u3 == null || G(u3) !== "object") return null;
            for (var d2 = [["em", l2(u3.em)], ["emHash", s2(u3.emHash)], ["ph", l2(u3.ph)], ["phHash", s2(u3.phHash)], ["external_id", l2(u3.external_id)]], m2 = {}, p2 = 0, _2 = d2; p2 < _2.length; p2++) {
              var f2 = B(_2[p2], 2), g2 = f2[0], h2 = f2[1];
              h2 != null && (m2[g2] = h2);
            }
            return r3(m2).length === 0 ? null : [{ userData: m2, pixelID: c3 }];
          }
          var c2 = new e3(u2);
          o2.exports = c2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsShared", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          (function() {
            "use strict";
            var n3 = { 3: function(t3, n4, r4) {
              var e3 = r4(2640);
              t3.exports = e3;
            }, 182: function(t3, n4, r4) {
              var e3 = r4(2073), o3 = r4(4003), a5 = TypeError;
              t3.exports = function(t4) {
                if (e3(t4)) return t4;
                throw a5(o3(t4) + " is not a function");
              };
            }, 235: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(6759), a5 = r4(7803), i3 = r4(8890), l3 = e3("".charAt), s3 = e3("".charCodeAt), u3 = e3("".slice), c3 = function(t4) {
                return function(e4, n5) {
                  var r5, c4, d3 = a5(i3(e4)), m3 = o3(n5), p3 = d3.length;
                  return m3 < 0 || m3 >= p3 ? t4 ? "" : void 0 : (r5 = s3(d3, m3)) < 55296 || r5 > 56319 || m3 + 1 === p3 || (c4 = s3(d3, m3 + 1)) < 56320 || c4 > 57343 ? t4 ? l3(d3, m3) : r5 : t4 ? u3(d3, m3, m3 + 2) : c4 - 56320 + (r5 - 55296 << 10) + 65536;
                };
              };
              t3.exports = { codeAt: c3(false), charAt: c3(true) };
            }, 244: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = e3({}.toString), a5 = e3("".slice);
              t3.exports = function(e4) {
                return a5(o3(e4), 8, -1);
              };
            }, 266: function(t3, n4, r4) {
              var e3 = r4(182), o3 = r4(5809), a5 = r4(6731), i3 = r4(954), l3 = TypeError, s3 = function(n5) {
                return function(t4, r5, s4, u3) {
                  e3(r5);
                  var c3 = o3(t4), d3 = a5(c3), m3 = i3(c3), p3 = n5 ? m3 - 1 : 0, _3 = n5 ? -1 : 1;
                  if (s4 < 2) for (; ; ) {
                    if (p3 in d3) {
                      u3 = d3[p3], p3 += _3;
                      break;
                    }
                    if (p3 += _3, n5 ? p3 < 0 : m3 <= p3) throw l3("Reduce of empty array with no initial value");
                  }
                  for (; n5 ? p3 >= 0 : m3 > p3; p3 += _3) p3 in d3 && (u3 = r5(u3, d3[p3], p3, c3));
                  return u3;
                };
              };
              t3.exports = { left: s3(false), right: s3(true) };
            }, 347: function(t3) {
              t3.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
            }, 492: function(t3, n4, r4) {
              var e3 = r4(8471);
              t3.exports = function(t4, n5, r5, o3) {
                return o3 && o3.enumerable ? t4[n5] = r5 : e3(t4, n5, r5), t4;
              };
            }, 538: function(t3, n4, r4) {
              var e3 = r4(7131);
              t3.exports = function(t4, n5) {
                var r5 = [][t4];
                return !!r5 && e3(function() {
                  r5.call(null, n5 || function() {
                    return 1;
                  }, 1);
                });
              };
            }, 651: function(t3, n4, r4) {
              var e3 = r4(3557), o3 = r4(7980), a5 = e3("keys");
              t3.exports = function(e4) {
                return a5[e4] || (a5[e4] = o3(e4));
              };
            }, 789: function(t3) {
              t3.exports = function(e3, t4) {
                return { value: e3, done: t4 };
              };
            }, 802: function(t3, n4, r4) {
              r4(1284);
              var e3 = r4(8843);
              t3.exports = e3("Array", "filter");
            }, 892: function(t3, n4, r4) {
              var e3 = r4(6215);
              t3.exports = e3;
            }, 909: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = Object.defineProperty;
              t3.exports = function(t4, n5) {
                try {
                  o3(e3, t4, { value: n5, configurable: true, writable: true });
                } catch (r5) {
                  e3[t4] = n5;
                }
                return n5;
              };
            }, 954: function(t3, n4, r4) {
              var e3 = r4(2954);
              t3.exports = function(t4) {
                return e3(t4.length);
              };
            }, 1001: function(t3, n4, r4) {
              var e3 = r4(892);
              t3.exports = e3;
            }, 1004: function(t3, n4, r4) {
              var e3 = r4(7235);
              t3.exports = e3 && !(typeof Symbol != "function" || Symbol.sham) && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol";
            }, 1049: function(t3) {
              var e3 = Math.ceil, n4 = Math.floor;
              t3.exports = Math.trunc || function(t4) {
                var r4 = +t4;
                return (r4 > 0 ? n4 : e3)(r4);
              };
            }, 1059: function(t3, n4, r4) {
              r4(7765);
              var e3 = r4(8843);
              t3.exports = e3("Array", "find");
            }, 1113: function(t3) {
              t3.exports = {};
            }, 1225: function(t3, n4, r4) {
              var e3 = r4(7131), o3 = r4(6615), a5 = r4(6312), i3 = o3("species");
              t3.exports = function(t4) {
                return a5 >= 51 || !e3(function() {
                  var e4 = [];
                  return (e4.constructor = {})[i3] = function() {
                    return { foo: 1 };
                  }, e4[t4](Boolean).foo !== 1;
                });
              };
            }, 1284: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(2217).filter;
              e3({ target: "Array", proto: true, forced: !r4(1225)("filter") }, { filter: function(t4) {
                return o3(this, t4, arguments.length > 1 ? arguments[1] : void 0);
              } });
            }, 1306: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(2217).map;
              e3({ target: "Array", proto: true, forced: !r4(1225)("map") }, { map: function(t4) {
                return o3(this, t4, arguments.length > 1 ? arguments[1] : void 0);
              } });
            }, 1731: function(t3, n4, r4) {
              var e3 = r4(7452);
              t3.exports = e3;
            }, 1938: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(1981), a5 = r4(9e3), i3 = r4(2073), l3 = r4(5687).f, s3 = r4(3488), u3 = r4(7675), c3 = r4(2116), d3 = r4(8471), m3 = r4(4373), p3 = function(t4) {
                var e4 = function(r5, a6, i4) {
                  if (this instanceof e4) {
                    switch (arguments.length) {
                      case 0:
                        return new t4();
                      case 1:
                        return new t4(r5);
                      case 2:
                        return new t4(r5, a6);
                    }
                    return new t4(r5, a6, i4);
                  }
                  return o3(t4, this, arguments);
                };
                return e4.prototype = t4.prototype, e4;
              };
              t3.exports = function(t4, n5) {
                var r5, o4, _3, f3, g3, h3, y3, C3, b3, v3 = t4.target, S3 = t4.global, R3 = t4.stat, L3 = t4.proto, E3 = S3 ? e3 : R3 ? e3[v3] : (e3[v3] || {}).prototype, k3 = S3 ? u3 : u3[v3] || d3(u3, v3, {})[v3], I3 = k3.prototype;
                for (f3 in n5) o4 = !(r5 = s3(S3 ? f3 : v3 + (R3 ? "." : "#") + f3, t4.forced)) && E3 && m3(E3, f3), h3 = k3[f3], o4 && (y3 = t4.dontCallGetSet ? (b3 = l3(E3, f3)) && b3.value : E3[f3]), g3 = o4 && y3 ? y3 : n5[f3], o4 && G(h3) == G(g3) || (C3 = t4.bind && o4 ? c3(g3, e3) : t4.wrap && o4 ? p3(g3) : L3 && i3(g3) ? a5(g3) : g3, (t4.sham || g3 && g3.sham || h3 && h3.sham) && d3(C3, "sham", true), d3(k3, f3, C3), L3 && (m3(u3, _3 = v3 + "Prototype") || d3(u3, _3, {}), d3(u3[_3], f3, g3), t4.real && I3 && (r5 || !I3[f3]) && d3(I3, f3, g3)));
              };
            }, 1972: function(t3, n4, r4) {
              var e3 = r4(244);
              t3.exports = Array.isArray || function(t4) {
                return e3(t4) === "Array";
              };
            }, 1981: function(t3, n4, r4) {
              var e3 = r4(5164), o3 = Function.prototype, a5 = o3.apply, i3 = o3.call;
              t3.exports = (typeof Reflect == "undefined" ? "undefined" : G(Reflect)) == "object" && Reflect.apply || (e3 ? i3.bind(a5) : function() {
                return i3.apply(a5, arguments);
              });
            }, 2073: function(t3, n4, r4) {
              var e3 = r4(7023), o3 = e3.all;
              t3.exports = e3.IS_HTMLDDA ? function(e4) {
                return typeof e4 == "function" || e4 === o3;
              } : function(e4) {
                return typeof e4 == "function";
              };
            }, 2116: function(t3, n4, r4) {
              var e3 = r4(9e3), o3 = r4(182), a5 = r4(5164), i3 = e3(e3.bind);
              t3.exports = function(e4, t4) {
                return o3(e4), t4 === void 0 ? e4 : a5 ? i3(e4, t4) : function() {
                  return e4.apply(t4, arguments);
                };
              };
            }, 2217: function(t3, n4, r4) {
              var e3 = r4(2116), o3 = r4(9036), a5 = r4(6731), i3 = r4(5809), l3 = r4(954), s3 = r4(6601), u3 = o3([].push), c3 = function(n5) {
                var t4 = n5 === 1, r5 = n5 === 2, o4 = n5 === 3, c4 = n5 === 4, d3 = n5 === 6, m3 = n5 === 7, p3 = n5 === 5 || d3;
                return function(_3, f3, g3, h3) {
                  for (var y3, C3, b3 = i3(_3), v3 = a5(b3), S3 = e3(f3, g3), R3 = l3(v3), L3 = 0, E3 = h3 || s3, k3 = t4 ? E3(_3, R3) : r5 || m3 ? E3(_3, 0) : void 0; R3 > L3; L3++) if ((p3 || L3 in v3) && (C3 = S3(y3 = v3[L3], L3, b3), n5)) if (t4) k3[L3] = C3;
                  else if (C3) switch (n5) {
                    case 3:
                      return true;
                    case 5:
                      return y3;
                    case 6:
                      return L3;
                    case 2:
                      u3(k3, y3);
                  }
                  else switch (n5) {
                    case 4:
                      return false;
                    case 7:
                      u3(k3, y3);
                  }
                  return d3 ? -1 : o4 || c4 ? c4 : k3;
                };
              };
              t3.exports = { forEach: c3(0), map: c3(1), filter: c3(2), some: c3(3), every: c3(4), find: c3(5), findIndex: c3(6), filterReject: c3(7) };
            }, 2373: function(t3, n4, r4) {
              var e3, o3, a5, i3 = r4(7131), l3 = r4(2073), s3 = r4(5774), u3 = r4(3628), c3 = r4(3439), d3 = r4(492), m3 = r4(6615), p3 = r4(3599), _3 = m3("iterator"), f3 = false;
              [].keys && ("next" in (a5 = [].keys()) ? (o3 = c3(c3(a5))) !== Object.prototype && (e3 = o3) : f3 = true), !s3(e3) || i3(function() {
                var t4 = {};
                return e3[_3].call(t4) !== t4;
              }) ? e3 = {} : p3 && (e3 = u3(e3)), l3(e3[_3]) || d3(e3, _3, function() {
                return this;
              }), t3.exports = { IteratorPrototype: e3, BUGGY_SAFARI_ITERATORS: f3 };
            }, 2506: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(7131);
              t3.exports = e3 && o3(function() {
                return Object.defineProperty(function() {
                }, "prototype", { value: 42, writable: false }).prototype !== 42;
              });
            }, 2633: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(7131), a5 = r4(6171);
              t3.exports = !e3 && !o3(function() {
                return Object.defineProperty(a5("div"), "a", { get: function() {
                  return 7;
                } }).a !== 7;
              });
            }, 2640: function(t3, n4, r4) {
              var e3 = r4(3109);
              t3.exports = e3;
            }, 2780: function(t3, n4, r4) {
              var e3, o3 = r4(1938), a5 = r4(9e3), i3 = r4(5687).f, l3 = r4(2954), s3 = r4(7803), u3 = r4(5923), c3 = r4(8890), d3 = r4(7288), m3 = r4(3599), p3 = a5("".startsWith), _3 = a5("".slice), f3 = Math.min, g3 = d3("startsWith");
              o3({ target: "String", proto: true, forced: !!(m3 || g3 || (e3 = i3(String.prototype, "startsWith"), !e3 || e3.writable)) && !g3 }, { startsWith: function(t4) {
                var e4 = s3(c3(this));
                u3(t4);
                var n5 = l3(f3(arguments.length > 1 ? arguments[1] : void 0, e4.length)), r5 = s3(t4);
                return p3 ? p3(e4, r5, n5) : _3(e4, n5, n5 + r5.length) === r5;
              } });
            }, 2843: function(t3, n4, r4) {
              var e3 = r4(8347), o3 = r4(7959);
              t3.exports = function(t4, n5, r5, a5) {
                try {
                  return a5 ? n5(e3(r5)[0], r5[1]) : n5(r5);
                } catch (e4) {
                  o3(t4, "throw", e4);
                }
              };
            }, 2954: function(t3, n4, r4) {
              var e3 = r4(6759), o3 = Math.min;
              t3.exports = function(t4) {
                return t4 > 0 ? o3(e3(t4), 9007199254740991) : 0;
              };
            }, 3057: function(t3, n4, r4) {
              var e3 = r4(5164), o3 = Function.prototype.call;
              t3.exports = e3 ? o3.bind(o3) : function() {
                return o3.apply(o3, arguments);
              };
            }, 3109: function(t3, n4, r4) {
              r4(7019);
              var e3 = r4(8843);
              t3.exports = e3("Array", "includes");
            }, 3381: function(t3, n4, r4) {
              var e3 = r4(9036);
              t3.exports = e3({}.isPrototypeOf);
            }, 3439: function(t3, n4, r4) {
              var e3 = r4(4373), o3 = r4(2073), a5 = r4(5809), i3 = r4(651), l3 = r4(7007), s3 = i3("IE_PROTO"), u3 = Object, c3 = u3.prototype;
              t3.exports = l3 ? u3.getPrototypeOf : function(t4) {
                var n5 = a5(t4);
                if (e3(n5, s3)) return n5[s3];
                var r5 = n5.constructor;
                return o3(r5) && n5 instanceof r5 ? r5.prototype : n5 instanceof u3 ? c3 : null;
              };
            }, 3488: function(t3, n4, r4) {
              var e3 = r4(7131), o3 = r4(2073), a5 = /#|\.prototype\./, i3 = function(n5, r5) {
                var t4 = s3[l3(n5)];
                return t4 === c3 || t4 !== u3 && (o3(r5) ? e3(r5) : !!r5);
              }, l3 = i3.normalize = function(e4) {
                return String(e4).replace(a5, ".").toLowerCase();
              }, s3 = i3.data = {}, u3 = i3.NATIVE = "N", c3 = i3.POLYFILL = "P";
              t3.exports = i3;
            }, 3514: function(t3, n4, r4) {
              var e3 = r4(182), o3 = r4(6153);
              t3.exports = function(t4, n5) {
                var r5 = t4[n5];
                return o3(r5) ? void 0 : e3(r5);
              };
            }, 3550: function(t3, n4, r4) {
              var e3 = r4(3);
              t3.exports = e3;
            }, 3557: function(t3, n4, r4) {
              var e3 = r4(3599), o3 = r4(4993);
              (t3.exports = function(e4, t4) {
                return o3[e4] || (o3[e4] = t4 !== void 0 ? t4 : {});
              })("versions", []).push({ version: "3.32.2", mode: e3 ? "pure" : "global", copyright: "\xA9 2014-2023 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.32.2/LICENSE", source: "https://github.com/zloirock/core-js" });
            }, 3599: function(t3) {
              t3.exports = true;
            }, 3628: function(n4, r4, o3) {
              var e3, a5 = o3(8347), i3 = o3(9157), l3 = o3(347), s3 = o3(6145), u3 = o3(9417), c3 = o3(6171), d3 = o3(651), m3 = "prototype", p3 = "script", _3 = d3("IE_PROTO"), f3 = function() {
              }, g3 = function(t3) {
                return "<" + p3 + ">" + t3 + "</" + p3 + ">";
              }, h3 = function(t3) {
                t3.write(g3("")), t3.close();
                var e4 = t3.parentWindow.Object;
                return t3 = null, e4;
              }, y3 = function() {
                try {
                  e3 = new ActiveXObject("htmlfile");
                } catch (e4) {
                }
                var n5, r5, o4;
                y3 = typeof t2 != "undefined" ? t2.domain && e3 ? h3(e3) : (r5 = c3("iframe"), o4 = "java" + p3 + ":", r5.style.display = "none", u3.appendChild(r5), r5.src = String(o4), (n5 = r5.contentWindow.document).open(), n5.write(g3("document.F=Object")), n5.close(), n5.F) : h3(e3);
                for (var a6 = l3.length; a6--; ) delete y3[m3][l3[a6]];
                return y3();
              };
              s3[_3] = true, n4.exports = Object.create || function(e4, t3) {
                var n5;
                return e4 !== null ? (f3[m3] = a5(e4), n5 = new f3(), f3[m3] = null, n5[_3] = e4) : n5 = y3(), t3 === void 0 ? n5 : i3.f(n5, t3);
              };
            }, 3768: function(t3) {
              t3.exports = function(e3, t4) {
                return { enumerable: !(1 & e3), configurable: !(2 & e3), writable: !(4 & e3), value: t4 };
              };
            }, 3825: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(6864);
              e3({ target: "Array", stat: true, forced: !r4(8224)(function(e4) {
                Array.from(e4);
              }) }, { from: o3 });
            }, 3859: function(t3, n4, r4) {
              var e3 = r4(802);
              t3.exports = e3;
            }, 3969: function(t3, n4, r4) {
              var e3 = r4(7827), o3 = r4(2073), a5 = r4(3381), i3 = r4(1004), l3 = Object;
              t3.exports = i3 ? function(e4) {
                return G(e4) == "symbol";
              } : function(t4) {
                var n5 = e3("Symbol");
                return o3(n5) && a5(n5.prototype, l3(t4));
              };
            }, 4003: function(t3) {
              var e3 = String;
              t3.exports = function(t4) {
                try {
                  return e3(t4);
                } catch (e4) {
                  return "Object";
                }
              };
            }, 4084: function(t3) {
              t3.exports = typeof navigator != "undefined" && String(navigator.userAgent) || "";
            }, 4090: function(t3, n4, r4) {
              r4(8132);
              var e3 = r4(8843);
              t3.exports = e3("Array", "reduce");
            }, 4373: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(5809), a5 = e3({}.hasOwnProperty);
              t3.exports = Object.hasOwn || function(e4, t4) {
                return a5(o3(e4), t4);
              };
            }, 4512: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(4373), a5 = r4(9441), i3 = r4(4581).indexOf, l3 = r4(6145), s3 = e3([].push);
              t3.exports = function(e4, t4) {
                var n5, r5 = a5(e4), u3 = 0, c3 = [];
                for (n5 in r5) !o3(l3, n5) && o3(r5, n5) && s3(c3, n5);
                for (; t4.length > u3; ) o3(r5, n5 = t4[u3++]) && (~i3(c3, n5) || s3(c3, n5));
                return c3;
              };
            }, 4581: function(t3, n4, r4) {
              var e3 = r4(9441), o3 = r4(8630), a5 = r4(954), i3 = function(n5) {
                return function(t4, r5, i4) {
                  var l3, s3 = e3(t4), u3 = a5(s3), c3 = o3(i4, u3);
                  if (n5 && r5 != r5) {
                    for (; u3 > c3; ) if ((l3 = s3[c3++]) != l3) return true;
                  } else for (; u3 > c3; c3++) if ((n5 || c3 in s3) && s3[c3] === r5) return n5 || c3 || 0;
                  return !n5 && -1;
                };
              };
              t3.exports = { includes: i3(true), indexOf: i3(false) };
            }, 4619: function(t3, n4, r4) {
              var e3 = r4(7006), o3 = r4(8347), a5 = r4(8934);
              t3.exports = Object.setPrototypeOf || ("__proto__" in {} ? (function() {
                var t4, n5 = false, r5 = {};
                try {
                  (t4 = e3(Object.prototype, "__proto__", "set"))(r5, []), n5 = r5 instanceof Array;
                } catch (e4) {
                }
                return function(e4, r6) {
                  return o3(e4), a5(r6), n5 ? t4(e4, r6) : e4.__proto__ = r6, e4;
                };
              })() : void 0);
            }, 4734: function(t3, n4, r4) {
              var e3 = r4(1059);
              t3.exports = e3;
            }, 4817: function(t3, n4, r4) {
              var e3 = r4(6002);
              t3.exports = e3;
            }, 4909: function(t3, n4, r4) {
              var e3 = r4(5423);
              t3.exports = function t4(n5, r5) {
                return !(!n5 || !r5) && (n5 === r5 || !e3(n5) && (e3(r5) ? t4(n5, r5.parentNode) : "contains" in n5 ? n5.contains(r5) : !!n5.compareDocumentPosition && !!(16 & n5.compareDocumentPosition(r5))));
              };
            }, 4970: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(4373), a5 = Function.prototype, i3 = e3 && Object.getOwnPropertyDescriptor, l3 = o3(a5, "name"), s3 = l3 && function() {
              }.name === "something", u3 = l3 && (!e3 || e3 && i3(a5, "name").configurable);
              t3.exports = { EXISTS: l3, PROPER: s3, CONFIGURABLE: u3 };
            }, 4993: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(909), a5 = "__core-js_shared__", i3 = e3[a5] || o3(a5, {});
              t3.exports = i3;
            }, 5023: function(t3, n4, r4) {
              var e3 = r4(9830);
              t3.exports = e3;
            }, 5045: function(t3, n4, r4) {
              var e3 = r4(3057), o3 = r4(5774), a5 = r4(3969), i3 = r4(3514), l3 = r4(6034), s3 = r4(6615), u3 = TypeError, c3 = s3("toPrimitive");
              t3.exports = function(t4, n5) {
                if (!o3(t4) || a5(t4)) return t4;
                var r5, s4 = i3(t4, c3);
                if (s4) {
                  if (n5 === void 0 && (n5 = "default"), r5 = e3(s4, t4, n5), !o3(r5) || a5(r5)) return r5;
                  throw u3("Can't convert object to primitive value");
                }
                return n5 === void 0 && (n5 = "number"), l3(t4, n5);
              };
            }, 5051: function(t3, n4, r4) {
              var e3 = r4(7104), o3 = r4(6381).f, a5 = r4(8471), i3 = r4(4373), l3 = r4(5759), s3 = r4(6615)("toStringTag");
              t3.exports = function(t4, n5, r5, u3) {
                if (t4) {
                  var c3 = r5 ? t4 : t4.prototype;
                  i3(c3, s3) || o3(c3, s3, { configurable: true, value: n5 }), u3 && !e3 && a5(c3, "toString", l3);
                }
              };
            }, 5109: function(t3, n4, r4) {
              var e3 = r4(7004);
              t3.exports = e3;
            }, 5141: function(t3, n4, r4) {
              var e3 = r4(5045), o3 = r4(3969);
              t3.exports = function(t4) {
                var n5 = e3(t4, "string");
                return o3(n5) ? n5 : n5 + "";
              };
            }, 5164: function(t3, n4, r4) {
              var e3 = r4(7131);
              t3.exports = !e3(function() {
                var e4 = function() {
                }.bind();
                return typeof e4 != "function" || Object.prototype.hasOwnProperty.call(e4, "prototype");
              });
            }, 5391: function(n4, r4, o3) {
              var t3 = function(t4) {
                return t4 && t4.Math === Math && t4;
              };
              n4.exports = t3((typeof globalThis == "undefined" ? "undefined" : G(globalThis)) == "object" && globalThis) || t3(G(e2) == "object" && e2) || t3((typeof self == "undefined" ? "undefined" : G(self)) == "object" && self) || t3(G(o3.g) == "object" && o3.g) || /* @__PURE__ */ (function() {
                return this;
              })() || this || Function("return this")();
            }, 5423: function(t3, n4, r4) {
              var e3 = r4(5504);
              t3.exports = function(t4) {
                return e3(t4) && t4.nodeType == 3;
              };
            }, 5504: function(r4) {
              r4.exports = function(n4) {
                var r5 = (n4 ? n4.ownerDocument || n4 : t2).defaultView || e2;
                return !(!n4 || !(typeof r5.Node == "function" ? n4 instanceof r5.Node : G(n4) == "object" && typeof n4.nodeType == "number" && typeof n4.nodeName == "string"));
              };
            }, 5556: function(t3, n4, r4) {
              var e3 = r4(4512), o3 = r4(347);
              t3.exports = Object.keys || function(t4) {
                return e3(t4, o3);
              };
            }, 5560: function(t3, n4, r4) {
              var e3 = r4(7131);
              t3.exports = !e3(function() {
                return Object.defineProperty({}, 1, { get: function() {
                  return 7;
                } })[1] !== 7;
              });
            }, 5663: function(t3, n4, r4) {
              var e3 = r4(7104), o3 = r4(2073), a5 = r4(244), i3 = r4(6615)("toStringTag"), l3 = Object, s3 = a5(/* @__PURE__ */ (function() {
                return arguments;
              })()) === "Arguments";
              t3.exports = e3 ? a5 : function(e4) {
                var t4, n5, r5;
                return e4 === void 0 ? "Undefined" : e4 === null ? "Null" : typeof (n5 = (function(e5, t5) {
                  try {
                    return e5[t5];
                  } catch (e6) {
                  }
                })(t4 = l3(e4), i3)) == "string" ? n5 : s3 ? a5(t4) : (r5 = a5(t4)) === "Object" && o3(t4.callee) ? "Arguments" : r5;
              };
            }, 5669: function(t3, n4, r4) {
              var e3 = r4(6615), o3 = r4(1113), a5 = e3("iterator"), i3 = Array.prototype;
              t3.exports = function(e4) {
                return e4 !== void 0 && (o3.Array === e4 || i3[a5] === e4);
              };
            }, 5687: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(3057), a5 = r4(6337), i3 = r4(3768), l3 = r4(9441), s3 = r4(5141), u3 = r4(4373), c3 = r4(2633), d3 = Object.getOwnPropertyDescriptor;
              n4.f = e3 ? d3 : function(e4, t4) {
                if (e4 = l3(e4), t4 = s3(t4), c3) try {
                  return d3(e4, t4);
                } catch (e5) {
                }
                if (u3(e4, t4)) return i3(!o3(a5.f, e4, t4), e4[t4]);
              };
            }, 5759: function(t3, n4, r4) {
              var e3 = r4(7104), o3 = r4(5663);
              t3.exports = e3 ? {}.toString : function() {
                return "[object " + o3(this) + "]";
              };
            }, 5774: function(t3, n4, r4) {
              var e3 = r4(2073), o3 = r4(7023), a5 = o3.all;
              t3.exports = o3.IS_HTMLDDA ? function(t4) {
                return G(t4) == "object" ? t4 !== null : e3(t4) || t4 === a5;
              } : function(t4) {
                return G(t4) == "object" ? t4 !== null : e3(t4);
              };
            }, 5809: function(t3, n4, r4) {
              var e3 = r4(8890), o3 = Object;
              t3.exports = function(t4) {
                return o3(e3(t4));
              };
            }, 5837: function(t3, n4, r4) {
              var e3 = r4(4734);
              t3.exports = e3;
            }, 5856: function(t3, n4, r4) {
              var e3 = r4(5774), o3 = r4(244), a5 = r4(6615)("match");
              t3.exports = function(t4) {
                var n5;
                return e3(t4) && ((n5 = t4[a5]) !== void 0 ? !!n5 : o3(t4) === "RegExp");
              };
            }, 5923: function(t3, n4, r4) {
              var e3 = r4(5856), o3 = TypeError;
              t3.exports = function(t4) {
                if (e3(t4)) throw o3("The method doesn't accept regular expressions");
                return t4;
              };
            }, 6002: function(t3, n4, r4) {
              var e3 = r4(1731);
              t3.exports = e3;
            }, 6034: function(t3, n4, r4) {
              var e3 = r4(3057), o3 = r4(2073), a5 = r4(5774), i3 = TypeError;
              t3.exports = function(t4, n5) {
                var r5, l3;
                if (n5 === "string" && o3(r5 = t4.toString) && !a5(l3 = e3(r5, t4)) || o3(r5 = t4.valueOf) && !a5(l3 = e3(r5, t4)) || n5 !== "string" && o3(r5 = t4.toString) && !a5(l3 = e3(r5, t4))) return l3;
                throw i3("Can't convert object to primitive value");
              };
            }, 6065: function(t3) {
              t3.exports = function() {
              };
            }, 6145: function(t3) {
              t3.exports = {};
            }, 6153: function(t3) {
              t3.exports = function(e3) {
                return e3 == null;
              };
            }, 6171: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(5774), a5 = e3.document, i3 = o3(a5) && o3(a5.createElement);
              t3.exports = function(e4) {
                return i3 ? a5.createElement(e4) : {};
              };
            }, 6188: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(3057), a5 = r4(3599), i3 = r4(4970), l3 = r4(2073), s3 = r4(7102), u3 = r4(3439), c3 = r4(4619), d3 = r4(5051), m3 = r4(8471), p3 = r4(492), _3 = r4(6615), f3 = r4(1113), g3 = r4(2373), h3 = i3.PROPER, y3 = i3.CONFIGURABLE, C3 = g3.IteratorPrototype, b3 = g3.BUGGY_SAFARI_ITERATORS, v3 = _3("iterator"), S3 = "keys", R3 = "values", L3 = "entries", E3 = function() {
                return this;
              };
              t3.exports = function(t4, n5, r5, i4, _4, g4, k3) {
                s3(r5, n5, i4);
                var I3, T3, D3, x3 = function(t5) {
                  if (t5 === _4 && w3) return w3;
                  if (!b3 && t5 && t5 in N3) return N3[t5];
                  switch (t5) {
                    case S3:
                    case R3:
                    case L3:
                      return function() {
                        return new r5(this, t5);
                      };
                  }
                  return function() {
                    return new r5(this);
                  };
                }, $3 = n5 + " Iterator", P3 = false, N3 = t4.prototype, M3 = N3[v3] || N3["@@iterator"] || _4 && N3[_4], w3 = !b3 && M3 || x3(_4), A3 = n5 === "Array" && N3.entries || M3;
                if (A3 && (I3 = u3(A3.call(new t4()))) !== Object.prototype && I3.next && (a5 || u3(I3) === C3 || (c3 ? c3(I3, C3) : l3(I3[v3]) || p3(I3, v3, E3)), d3(I3, $3, true, true), a5 && (f3[$3] = E3)), h3 && _4 === R3 && M3 && M3.name !== R3 && (!a5 && y3 ? m3(N3, "name", R3) : (P3 = true, w3 = function() {
                  return o3(M3, this);
                })), _4) if (T3 = { values: x3(R3), keys: g4 ? w3 : x3(S3), entries: x3(L3) }, k3) for (D3 in T3) (b3 || P3 || !(D3 in N3)) && p3(N3, D3, T3[D3]);
                else e3({ target: n5, proto: true, forced: b3 || P3 }, T3);
                return a5 && !k3 || N3[v3] === w3 || p3(N3, v3, w3, { name: _4 }), f3[n5] = w3, T3;
              };
            }, 6215: function(t3, n4, r4) {
              var e3 = r4(4090);
              t3.exports = e3;
            }, 6312: function(t3, n4, r4) {
              var e3, o3, a5 = r4(5391), i3 = r4(4084), l3 = a5.process, s3 = a5.Deno, u3 = l3 && l3.versions || s3 && s3.version, c3 = u3 && u3.v8;
              c3 && (o3 = (e3 = c3.split("."))[0] > 0 && e3[0] < 4 ? 1 : +(e3[0] + e3[1])), !o3 && i3 && (!(e3 = i3.match(/Edge\/(\d+)/)) || e3[1] >= 74) && (e3 = i3.match(/Chrome\/(\d+)/)) && (o3 = +e3[1]), t3.exports = o3;
            }, 6337: function(t3, n4) {
              var e3 = {}.propertyIsEnumerable, r4 = Object.getOwnPropertyDescriptor, o3 = r4 && !e3.call({ 1: 2 }, 1);
              n4.f = o3 ? function(e4) {
                var t4 = r4(this, e4);
                return !!t4 && t4.enumerable;
              } : e3;
            }, 6381: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(2633), a5 = r4(2506), i3 = r4(8347), l3 = r4(5141), s3 = TypeError, u3 = Object.defineProperty, c3 = Object.getOwnPropertyDescriptor, d3 = "enumerable", m3 = "configurable", p3 = "writable";
              n4.f = e3 ? a5 ? function(e4, t4, n5) {
                if (i3(e4), t4 = l3(t4), i3(n5), typeof e4 == "function" && t4 === "prototype" && "value" in n5 && p3 in n5 && !n5[p3]) {
                  var r5 = c3(e4, t4);
                  r5 && r5[p3] && (e4[t4] = n5.value, n5 = { configurable: m3 in n5 ? n5[m3] : r5[m3], enumerable: d3 in n5 ? n5[d3] : r5[d3], writable: false });
                }
                return u3(e4, t4, n5);
              } : u3 : function(e4, t4, n5) {
                if (i3(e4), t4 = l3(t4), i3(n5), o3) try {
                  return u3(e4, t4, n5);
                } catch (e5) {
                }
                if ("get" in n5 || "set" in n5) throw s3("Accessors not supported");
                return "value" in n5 && (e4[t4] = n5.value), e4;
              };
            }, 6399: function(t3, n4, r4) {
              var e3 = r4(5663), o3 = r4(3514), a5 = r4(6153), i3 = r4(1113), l3 = r4(6615)("iterator");
              t3.exports = function(t4) {
                if (!a5(t4)) return o3(t4, l3) || o3(t4, "@@iterator") || i3[e3(t4)];
              };
            }, 6408: function(t3) {
              t3.exports = function(e3) {
                if (e3 != null) return e3;
                throw new Error("Got unexpected null or undefined");
              };
            }, 6553: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(7131), a5 = r4(2073), i3 = r4(5663), l3 = r4(7827), s3 = r4(6678), u3 = function() {
              }, c3 = [], d3 = l3("Reflect", "construct"), m3 = /^\s*(?:class|function)\b/, p3 = e3(m3.exec), _3 = !m3.exec(u3), f3 = function(t4) {
                if (!a5(t4)) return false;
                try {
                  return d3(u3, c3, t4), true;
                } catch (e4) {
                  return false;
                }
              }, g3 = function(t4) {
                if (!a5(t4)) return false;
                switch (i3(t4)) {
                  case "AsyncFunction":
                  case "GeneratorFunction":
                  case "AsyncGeneratorFunction":
                    return false;
                }
                try {
                  return _3 || !!p3(m3, s3(t4));
                } catch (e4) {
                  return true;
                }
              };
              g3.sham = true, t3.exports = !d3 || o3(function() {
                var e4;
                return f3(f3.call) || !f3(Object) || !f3(function() {
                  e4 = true;
                }) || e4;
              }) ? g3 : f3;
            }, 6601: function(t3, n4, r4) {
              var e3 = r4(9077);
              t3.exports = function(t4, n5) {
                return new (e3(t4))(n5 === 0 ? 0 : n5);
              };
            }, 6615: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(3557), a5 = r4(4373), i3 = r4(7980), l3 = r4(7235), s3 = r4(1004), u3 = e3.Symbol, c3 = o3("wks"), d3 = s3 ? u3.for || u3 : u3 && u3.withoutSetter || i3;
              t3.exports = function(e4) {
                return a5(c3, e4) || (c3[e4] = l3 && a5(u3, e4) ? u3[e4] : d3("Symbol." + e4)), c3[e4];
              };
            }, 6678: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(2073), a5 = r4(4993), i3 = e3(Function.toString);
              o3(a5.inspectSource) || (a5.inspectSource = function(e4) {
                return i3(e4);
              }), t3.exports = a5.inspectSource;
            }, 6731: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(7131), a5 = r4(244), i3 = Object, l3 = e3("".split);
              t3.exports = o3(function() {
                return !i3("z").propertyIsEnumerable(0);
              }) ? function(e4) {
                return a5(e4) === "String" ? l3(e4, "") : i3(e4);
              } : i3;
            }, 6759: function(t3, n4, r4) {
              var e3 = r4(1049);
              t3.exports = function(t4) {
                var n5 = +t4;
                return n5 != n5 || n5 === 0 ? 0 : e3(n5);
              };
            }, 6864: function(t3, n4, r4) {
              var e3 = r4(2116), o3 = r4(3057), a5 = r4(5809), i3 = r4(2843), l3 = r4(5669), s3 = r4(6553), u3 = r4(954), c3 = r4(8724), d3 = r4(7013), m3 = r4(6399), p3 = Array;
              t3.exports = function(t4) {
                var n5 = a5(t4), r5 = s3(this), _3 = arguments.length, f3 = _3 > 1 ? arguments[1] : void 0, g3 = f3 !== void 0;
                g3 && (f3 = e3(f3, _3 > 2 ? arguments[2] : void 0));
                var h3, y3, C3, b3, v3, S3, R3 = m3(n5), L3 = 0;
                if (!R3 || this === p3 && l3(R3)) for (h3 = u3(n5), y3 = r5 ? new this(h3) : p3(h3); h3 > L3; L3++) S3 = g3 ? f3(n5[L3], L3) : n5[L3], c3(y3, L3, S3);
                else for (v3 = (b3 = d3(n5, R3)).next, y3 = r5 ? new this() : []; !(C3 = o3(v3, b3)).done; L3++) S3 = g3 ? i3(b3, f3, [C3.value, L3], true) : C3.value, c3(y3, L3, S3);
                return y3.length = L3, y3;
              };
            }, 7004: function(t3, n4, r4) {
              var e3 = r4(3859);
              t3.exports = e3;
            }, 7006: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = r4(182);
              t3.exports = function(t4, n5, r5) {
                try {
                  return e3(o3(Object.getOwnPropertyDescriptor(t4, n5)[r5]));
                } catch (e4) {
                }
              };
            }, 7007: function(t3, n4, r4) {
              var e3 = r4(7131);
              t3.exports = !e3(function() {
                function e4() {
                }
                return e4.prototype.constructor = null, Object.getPrototypeOf(new e4()) !== e4.prototype;
              });
            }, 7013: function(t3, n4, r4) {
              var e3 = r4(3057), o3 = r4(182), a5 = r4(8347), i3 = r4(4003), l3 = r4(6399), s3 = TypeError;
              t3.exports = function(t4, n5) {
                var r5 = arguments.length < 2 ? l3(t4) : n5;
                if (o3(r5)) return a5(e3(r5, t4));
                throw s3(i3(t4) + " is not iterable");
              };
            }, 7019: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(4581).includes, a5 = r4(7131), i3 = r4(6065);
              e3({ target: "Array", proto: true, forced: a5(function() {
                return !Array(1).includes();
              }) }, { includes: function(t4) {
                return o3(this, t4, arguments.length > 1 ? arguments[1] : void 0);
              } }), i3("includes");
            }, 7023: function(n4) {
              var e3 = G(t2) == "object" && t2.all, r4 = e3 === void 0 && e3 !== void 0;
              n4.exports = { all: e3, IS_HTMLDDA: r4 };
            }, 7078: function(t3, n4, r4) {
              var e3 = r4(7481);
              t3.exports = e3;
            }, 7102: function(t3, n4, r4) {
              var e3 = r4(2373).IteratorPrototype, o3 = r4(3628), a5 = r4(3768), i3 = r4(5051), l3 = r4(1113), s3 = function() {
                return this;
              };
              t3.exports = function(t4, n5, r5, u3) {
                var c3 = n5 + " Iterator";
                return t4.prototype = o3(e3, { next: a5(+!u3, r5) }), i3(t4, c3, false, true), l3[c3] = s3, t4;
              };
            }, 7104: function(t3, n4, r4) {
              var e3 = {};
              e3[r4(6615)("toStringTag")] = "z", t3.exports = String(e3) === "[object z]";
            }, 7131: function(t3) {
              t3.exports = function(e3) {
                try {
                  return !!e3();
                } catch (e4) {
                  return true;
                }
              };
            }, 7235: function(t3, n4, r4) {
              var e3 = r4(6312), o3 = r4(7131), a5 = r4(5391).String;
              t3.exports = !!Object.getOwnPropertySymbols && !o3(function() {
                var t4 = /* @__PURE__ */ Symbol("symbol detection");
                return !a5(t4) || !(Object(t4) instanceof Symbol) || !(typeof Symbol != "function" || Symbol.sham) && e3 && e3 < 41;
              });
            }, 7244: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(244);
              t3.exports = o3(e3.process) === "process";
            }, 7288: function(t3, n4, r4) {
              var e3 = r4(6615)("match");
              t3.exports = function(t4) {
                var n5 = /./;
                try {
                  "/./"[t4](n5);
                } catch (r5) {
                  try {
                    return n5[e3] = false, "/./"[t4](n5);
                  } catch (e4) {
                  }
                }
                return false;
              };
            }, 7452: function(t3, n4, r4) {
              r4(1306);
              var e3 = r4(8843);
              t3.exports = e3("Array", "map");
            }, 7481: function(t3, n4, r4) {
              var e3 = r4(7888);
              t3.exports = e3;
            }, 7632: function(t3, n4, r4) {
              var e3 = r4(235).charAt, o3 = r4(7803), a5 = r4(9257), i3 = r4(6188), l3 = r4(789), s3 = "String Iterator", u3 = a5.set, c3 = a5.getterFor(s3);
              i3(String, "String", function(e4) {
                u3(this, { type: s3, string: o3(e4), index: 0 });
              }, function() {
                var t4, n5 = c3(this), r5 = n5.string, o4 = n5.index;
                return o4 >= r5.length ? l3(void 0, true) : (t4 = e3(r5, o4), n5.index += t4.length, l3(t4, false));
              });
            }, 7675: function(t3) {
              t3.exports = {};
            }, 7765: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(2217).find, a5 = r4(6065), i3 = "find", l3 = true;
              i3 in [] && Array(1)[i3](function() {
                l3 = false;
              }), e3({ target: "Array", proto: true, forced: l3 }, { find: function(t4) {
                return o3(this, t4, arguments.length > 1 ? arguments[1] : void 0);
              } }), a5(i3);
            }, 7779: function(t3) {
              function e3(t4, n4) {
                for (var r4 = t4.length, o3 = 0; r4--; ) {
                  var a5 = t4[o3++];
                  Array.isArray(a5) ? e3(a5, n4) : n4.push(a5);
                }
              }
              t3.exports = function(t4) {
                var n4 = [];
                return e3(t4, n4), n4;
              };
            }, 7803: function(t3, n4, r4) {
              var e3 = r4(5663), o3 = String;
              t3.exports = function(t4) {
                if (e3(t4) === "Symbol") throw TypeError("Cannot convert a Symbol value to a string");
                return o3(t4);
              };
            }, 7827: function(t3, n4, r4) {
              var e3 = r4(7675), o3 = r4(5391), a5 = r4(2073), i3 = function(t4) {
                return a5(t4) ? t4 : void 0;
              };
              t3.exports = function(t4, n5) {
                return arguments.length < 2 ? i3(e3[t4]) || i3(o3[t4]) : e3[t4] && e3[t4][n5] || o3[t4] && o3[t4][n5];
              };
            }, 7888: function(t3, n4, r4) {
              r4(7632), r4(3825);
              var e3 = r4(7675);
              t3.exports = e3.Array.from;
            }, 7959: function(t3, n4, r4) {
              var e3 = r4(3057), o3 = r4(8347), a5 = r4(3514);
              t3.exports = function(t4, n5, r5) {
                var i3, l3;
                o3(t4);
                try {
                  if (!(i3 = a5(t4, "return"))) {
                    if (n5 === "throw") throw r5;
                    return r5;
                  }
                  i3 = e3(i3, t4);
                } catch (e4) {
                  l3 = true, i3 = e4;
                }
                if (n5 === "throw") throw r5;
                if (l3) throw i3;
                return o3(i3), r5;
              };
            }, 7980: function(t3, n4, r4) {
              var e3 = r4(9036), o3 = 0, a5 = Math.random(), i3 = e3(1 .toString);
              t3.exports = function(e4) {
                return "Symbol(" + (e4 === void 0 ? "" : e4) + ")_" + i3(++o3 + a5, 36);
              };
            }, 7981: function(t3, n4, r4) {
              var e3 = r4(9012);
              t3.exports = e3;
            }, 8132: function(t3, n4, r4) {
              var e3 = r4(1938), o3 = r4(266).left, a5 = r4(538), i3 = r4(6312);
              e3({ target: "Array", proto: true, forced: !r4(7244) && i3 > 79 && i3 < 83 || !a5("reduce") }, { reduce: function(t4) {
                var e4 = arguments.length;
                return o3(this, t4, e4, e4 > 1 ? arguments[1] : void 0);
              } });
            }, 8224: function(t3, n4, r4) {
              var e3 = r4(6615)("iterator"), o3 = false;
              try {
                var a5 = 0, i3 = { next: function() {
                  return { done: !!a5++ };
                }, return: function() {
                  o3 = true;
                } };
                i3[e3] = function() {
                  return this;
                }, Array.from(i3, function() {
                  throw 2;
                });
              } catch (e4) {
              }
              t3.exports = function(t4, n5) {
                try {
                  if (!n5 && !o3) return false;
                } catch (e4) {
                  return false;
                }
                var r5 = false;
                try {
                  var a6 = {};
                  a6[e3] = function() {
                    return { next: function() {
                      return { done: r5 = true };
                    } };
                  }, t4(a6);
                } catch (e4) {
                }
                return r5;
              };
            }, 8327: function(t3, n4, r4) {
              var e3 = r4(7078);
              t3.exports = e3;
            }, 8347: function(t3, n4, r4) {
              var e3 = r4(5774), o3 = String, a5 = TypeError;
              t3.exports = function(t4) {
                if (e3(t4)) return t4;
                throw a5(o3(t4) + " is not an object");
              };
            }, 8471: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(6381), a5 = r4(3768);
              t3.exports = e3 ? function(e4, t4, n5) {
                return o3.f(e4, t4, a5(1, n5));
              } : function(e4, t4, n5) {
                return e4[t4] = n5, e4;
              };
            }, 8630: function(t3, n4, r4) {
              var e3 = r4(6759), o3 = Math.max, a5 = Math.min;
              t3.exports = function(t4, n5) {
                var r5 = e3(t4);
                return r5 < 0 ? o3(r5 + n5, 0) : a5(r5, n5);
              };
            }, 8698: function(t3, n4, r4) {
              var e3 = r4(5391), o3 = r4(2073), a5 = e3.WeakMap;
              t3.exports = o3(a5) && /native code/.test(String(a5));
            }, 8724: function(t3, n4, r4) {
              var e3 = r4(5141), o3 = r4(6381), a5 = r4(3768);
              t3.exports = function(t4, n5, r5) {
                var i3 = e3(n5);
                i3 in t4 ? o3.f(t4, i3, a5(0, r5)) : t4[i3] = r5;
              };
            }, 8760: function(t3, n4, r4) {
              var e3 = r4(5837);
              t3.exports = e3;
            }, 8843: function(t3, n4, r4) {
              var e3 = r4(7827);
              t3.exports = e3;
            }, 8890: function(t3, n4, r4) {
              var e3 = r4(6153), o3 = TypeError;
              t3.exports = function(t4) {
                if (e3(t4)) throw o3("Can't call method on " + t4);
                return t4;
              };
            }, 8934: function(t3, n4, r4) {
              var e3 = r4(2073), o3 = String, a5 = TypeError;
              t3.exports = function(t4) {
                if (G(t4) == "object" || e3(t4)) return t4;
                throw a5("Can't set " + o3(t4) + " as a prototype");
              };
            }, 9e3: function(t3, n4, r4) {
              var e3 = r4(244), o3 = r4(9036);
              t3.exports = function(t4) {
                if (e3(t4) === "Function") return o3(t4);
              };
            }, 9012: function(t3, n4, r4) {
              r4(2780);
              var e3 = r4(8843);
              t3.exports = e3("String", "startsWith");
            }, 9036: function(t3, n4, r4) {
              var e3 = r4(5164), o3 = Function.prototype, a5 = o3.call, i3 = e3 && o3.bind.bind(a5, a5);
              t3.exports = e3 ? i3 : function(e4) {
                return function() {
                  return a5.apply(e4, arguments);
                };
              };
            }, 9077: function(t3, n4, r4) {
              var e3 = r4(1972), o3 = r4(6553), a5 = r4(5774), i3 = r4(6615)("species"), l3 = Array;
              t3.exports = function(t4) {
                var n5;
                return e3(t4) && (n5 = t4.constructor, (o3(n5) && (n5 === l3 || e3(n5.prototype)) || a5(n5) && (n5 = n5[i3]) === null) && (n5 = void 0)), n5 === void 0 ? l3 : n5;
              };
            }, 9157: function(t3, n4, r4) {
              var e3 = r4(5560), o3 = r4(2506), a5 = r4(6381), i3 = r4(8347), l3 = r4(9441), s3 = r4(5556);
              n4.f = e3 && !o3 ? Object.defineProperties : function(e4, t4) {
                i3(e4);
                for (var n5, r5 = l3(t4), o4 = s3(t4), u3 = o4.length, c3 = 0; u3 > c3; ) a5.f(e4, n5 = o4[c3++], r5[n5]);
                return e4;
              };
            }, 9257: function(t3, n4, r4) {
              var e3, o3, a5, i3 = r4(8698), l3 = r4(5391), s3 = r4(5774), u3 = r4(8471), c3 = r4(4373), d3 = r4(4993), m3 = r4(651), p3 = r4(6145), _3 = "Object already initialized", f3 = l3.TypeError, g3 = l3.WeakMap;
              if (i3 || d3.state) {
                var h3 = d3.state || (d3.state = new g3());
                h3.get = h3.get, h3.has = h3.has, h3.set = h3.set, e3 = function(t4, n5) {
                  if (h3.has(t4)) throw f3(_3);
                  return n5.facade = t4, h3.set(t4, n5), n5;
                }, o3 = function(t4) {
                  return h3.get(t4) || {};
                }, a5 = function(t4) {
                  return h3.has(t4);
                };
              } else {
                var y3 = m3("state");
                p3[y3] = true, e3 = function(t4, n5) {
                  if (c3(t4, y3)) throw f3(_3);
                  return n5.facade = t4, u3(t4, y3, n5), n5;
                }, o3 = function(t4) {
                  return c3(t4, y3) ? t4[y3] : {};
                }, a5 = function(t4) {
                  return c3(t4, y3);
                };
              }
              t3.exports = { set: e3, get: o3, has: a5, enforce: function(n5) {
                return a5(n5) ? o3(n5) : e3(n5, {});
              }, getterFor: function(t4) {
                return function(e4) {
                  var n5;
                  if (!s3(e4) || (n5 = o3(e4)).type !== t4) throw f3("Incompatible receiver, " + t4 + " required");
                  return n5;
                };
              } };
            }, 9417: function(t3, n4, r4) {
              var e3 = r4(7827);
              t3.exports = e3("document", "documentElement");
            }, 9441: function(t3, n4, r4) {
              var e3 = r4(6731), o3 = r4(8890);
              t3.exports = function(t4) {
                return e3(o3(t4));
              };
            }, 9830: function(t3, n4, r4) {
              var e3 = r4(7981);
              t3.exports = e3;
            } }, r3 = {};
            function a4(e3) {
              var t3 = r3[e3];
              if (t3 !== void 0) return t3.exports;
              var o3 = r3[e3] = { exports: {} };
              return n3[e3].call(o3.exports, o3, o3.exports, a4), o3.exports;
            }
            a4.n = function(e3) {
              var t3 = e3 && e3.__esModule ? function() {
                return e3.default;
              } : function() {
                return e3;
              };
              return a4.d(t3, { a: t3 }), t3;
            }, a4.d = function(e3, t3) {
              for (var n4 in t3) a4.o(t3, n4) && !a4.o(e3, n4) && Object.defineProperty(e3, n4, { enumerable: true, get: t3[n4] });
            }, a4.g = (function() {
              if ((typeof globalThis == "undefined" ? "undefined" : G(globalThis)) == "object") return globalThis;
              try {
                return this || new Function("return this")();
              } catch (t3) {
                if (G(e2) == "object") return e2;
              }
            })(), a4.o = function(e3, t3) {
              return Object.prototype.hasOwnProperty.call(e3, t3);
            }, a4.r = function(e3) {
              typeof Symbol != "undefined" && (typeof Symbol != "function" || Symbol.toStringTag) && Object.defineProperty(e3, typeof Symbol == "function" ? Symbol.toStringTag : "@@toStringTag", { value: "Module" }), Object.defineProperty(e3, "__esModule", { value: true });
            };
            var i2 = {};
            a4.r(i2), a4.d(i2, { MicrodataExtractionMethods: function() {
              return Fa;
            }, SignalsESTCustomData: function() {
              return or;
            }, SignalsESTRuleEngine: function() {
              return Wn;
            }, getJsonLDForExtractors: function() {
              return we;
            }, getParameterExtractorFromGraphPayload: function() {
              return Ae;
            }, inferredEventsSharedUtils: function() {
              return Aa;
            }, signalsConvertNodeToHTMLElement: function() {
              return I2;
            }, signalsExtractButtonFeatures: function() {
              return ar;
            }, signalsExtractForm: function() {
              return sr;
            }, signalsExtractPageFeatures: function() {
              return ir;
            }, signalsGetButtonActionType: function() {
              return _r;
            }, signalsGetButtonImageUrl: function() {
              return Xe;
            }, signalsGetTextFromElement: function() {
              return u2;
            }, signalsGetTextOrValueFromElement: function() {
              return Ve;
            }, signalsGetTruncatedButtonText: function() {
              return ur;
            }, signalsGetValueFromHTMLElement: function() {
              return d2;
            }, signalsGetWrappingButton: function() {
              return yr;
            }, signalsGetWrappingButtonCandidates: function() {
              return hr;
            }, signalsIsIWLElement: function() {
              return cr;
            }, signalsIsSaneButton: function() {
              return ut;
            }, signalsSaneButtonRejectReason: function() {
              return st;
            }, signalsShadowGateProbe: function() {
              return br;
            }, unicodeSafeTruncate: function() {
              return We;
            } });
            var l2 = {};
            a4.r(l2), a4.d(l2, { BUTTON_SELECTORS: function() {
              return Ge;
            }, BUTTON_SELECTOR_FORM_BLACKLIST: function() {
              return je;
            }, BUTTON_SELECTOR_SEPARATOR: function() {
              return He;
            }, EXPLICIT_BUTTON_SELECTORS: function() {
              return Qe;
            }, EXTENDED_BUTTON_SELECTORS: function() {
              return Ke;
            }, LINK_TARGET_SELECTORS: function() {
              return ze;
            } });
            var s2 = {};
            function u2(e3) {
              if (e3 == null) return null;
              if (e3.innerText != null && e3.innerText.length !== 0) return e3.innerText;
              var t3 = e3.text;
              return t3 != null && typeof t3 == "string" && t3.length !== 0 ? t3 : e3.textContent != null && e3.textContent.length > 0 ? e3.textContent : null;
            }
            a4.r(s2), a4.d(s2, { cleanDescription: function() {
              return Vo;
            }, decodeHtmlEntities: function() {
              return qo;
            }, deduplicateProductContents: function() {
              return Pa;
            }, extractJsonLd: function() {
              return ra;
            }, extractMetaTagData: function() {
              return ka;
            }, extractOpenGraph: function() {
              return Sa;
            }, extractRDFa: function() {
              return wa;
            }, extractSchemaOrg: function() {
              return Zo;
            }, jsonRepair: function() {
              return Ma;
            }, mergeProductMetadata: function() {
              return zo;
            }, normalizeWhitespace: function() {
              return Uo;
            }, stripHtmlTags: function() {
              return Wo;
            }, stripJsonComments: function() {
              return Na;
            } });
            var c2 = 500;
            function d2(e3) {
              var t3 = e3.tagName.toLowerCase(), n4 = void 0;
              switch (t3) {
                case "meta":
                  n4 = e3.getAttribute("content");
                  break;
                case "audio":
                case "embed":
                case "iframe":
                case "img":
                case "source":
                case "track":
                case "video":
                  n4 = e3.getAttribute("src");
                  break;
                case "a":
                case "area":
                case "link":
                  n4 = e3.getAttribute("href");
                  break;
                case "object":
                  n4 = e3.getAttribute("data");
                  break;
                case "data":
                case "meter":
                  n4 = e3.getAttribute("value");
                  break;
                case "time":
                  n4 = e3.getAttribute("datetime");
                  break;
                default:
                  n4 = u2(e3) || "";
              }
              return t3 === "span" && (n4 == null || typeof n4 == "string" && n4 === "") && (n4 = e3.getAttribute("content")), typeof n4 == "string" ? n4.substr(0, c2) : "";
            }
            var m2 = ["Order", "AggregateOffer", "CreativeWork", "Event", "MenuItem", "Product", "Service", "Trip", "ActionAccessSpecification", "ConsumeAction", "MediaSubscription", "Organization", "Person"], p2 = a4(4909), _2 = a4.n(p2), f2 = a4(6408), g2 = a4.n(f2), h2 = a4(5109), y2 = a4.n(h2), C2 = a4(8327), b2 = a4.n(C2), v2 = a4(3550), S2 = a4.n(v2), R2 = a4(4817), L2 = a4.n(R2), E2 = function(n4) {
              for (var e3 = L2()(m2, function(e4) {
                return '[vocab$="'.concat("http://schema.org/", '"][typeof$="').concat(e4, '"]');
              }).join(", "), r4 = [], o3 = b2()(t2.querySelectorAll(e3)), a5 = []; o3.length > 0; ) {
                var i3 = o3.pop();
                if (!S2()(r4, i3)) {
                  var l3 = { "@context": "http://schema.org" };
                  a5.push({ htmlElement: i3, jsonLD: l3 });
                  for (var s3 = [{ element: i3, workingNode: l3 }]; s3.length; ) {
                    var u3 = s3.pop(), c3 = u3.element, p3 = u3.workingNode, f3 = g2()(c3.getAttribute("typeof"));
                    p3["@type"] = f3;
                    for (var h3 = b2()(c3.querySelectorAll("[property]")).reverse(); h3.length; ) {
                      var C3 = h3.pop();
                      if (!S2()(r4, C3)) {
                        r4.push(C3);
                        var v3 = g2()(C3.getAttribute("property"));
                        if (C3.hasAttribute("typeof")) {
                          var R3 = {};
                          p3[v3] = R3, s3.push({ element: c3, workingNode: p3 }), s3.push({ element: C3, workingNode: R3 });
                          break;
                        }
                        p3[v3] = d2(C3);
                      }
                    }
                  }
                }
              }
              return y2()(a5, function(e4) {
                return _2()(e4.htmlElement, n4);
              });
            };
            function k2(e3) {
              return k2 = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, k2(e3);
            }
            function I2(e3) {
              return ((typeof HTMLElement == "undefined" ? "undefined" : k2(HTMLElement)) === "object" ? e3 instanceof HTMLElement || e3 != null && e3.nodeType === 1 && typeof e3.nodeName == "string" : e3 != null && k2(e3) === "object" && e3 !== null && e3.nodeType === 1 && typeof e3.nodeName == "string") ? e3 : null;
            }
            var T2 = /^\s*:scope/gi, D2 = function(t3, n4) {
              if (n4[n4.length - 1] === ">") return [];
              var e3 = n4[0] === ">";
              if ((D2.CAN_USE_SCOPE || !n4.match(T2)) && !e3) try {
                return t3.querySelectorAll(n4);
              } catch (e4) {
                return [];
              }
              var r4 = n4;
              e3 && (r4 = ":scope ".concat(n4));
              var o3 = false;
              t3.id || (t3.id = "__fb_scoped_query_selector_" + Date.now(), o3 = true);
              try {
                return t3.querySelectorAll(r4.replace(T2, "#" + t3.id));
              } catch (e4) {
                return [];
              } finally {
                o3 && (t3.id = "");
              }
            };
            D2.CAN_USE_SCOPE = true;
            var x2 = t2.createElement("div");
            try {
              x2.querySelectorAll(":scope *");
            } catch (e3) {
              D2.CAN_USE_SCOPE = false;
            }
            var $2 = D2, P2 = a4(7779), N2 = a4.n(P2), M2 = a4(1001), w2 = a4.n(M2), A2 = a4(5023), F2 = a4.n(A2);
            function O2(e3) {
              return (function(e4) {
                if (Array.isArray(e4)) return q2(e4);
              })(e3) || (function(e4) {
                if (typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] != null || e4["@@iterator"] != null) return Array.from(e4);
              })(e3) || W2(e3) || (function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function B2(e3, t3) {
              return (function(e4) {
                if (Array.isArray(e4)) return e4;
              })(e3) || (function(e4, t4) {
                var n4 = e4 == null ? null : typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e4["@@iterator"];
                if (n4 != null) {
                  var r4, o3, a5, i3, l3 = [], s3 = true, u3 = false;
                  try {
                    if (a5 = (n4 = n4.call(e4)).next, t4 === 0) {
                      if (Object(n4) !== n4) return;
                      s3 = false;
                    } else for (; !(s3 = (r4 = a5.call(n4)).done) && (l3.push(r4.value), l3.length !== t4); s3 = true) ;
                  } catch (e5) {
                    u3 = true, o3 = e5;
                  } finally {
                    try {
                      if (!s3 && n4.return != null && (i3 = n4.return(), Object(i3) !== i3)) return;
                    } finally {
                      if (u3) throw o3;
                    }
                  }
                  return l3;
                }
              })(e3, t3) || W2(e3, t3) || (function() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function W2(e3, t3) {
              if (e3) {
                if (typeof e3 == "string") return q2(e3, t3);
                var n4 = {}.toString.call(e3).slice(8, -1);
                return n4 === "Object" && e3.constructor && (n4 = e3.constructor.name), n4 === "Map" || n4 === "Set" ? Array.from(e3) : n4 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4) ? q2(e3, t3) : void 0;
              }
            }
            function q2(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            var U2 = "children(", V2 = "closest(";
            function H2(e3, t3) {
              return z(e3, y2()(L2()(t3.split(/((?:closest|children)\([^)]+\))/), function(e4) {
                return e4.trim();
              }), Boolean));
            }
            function z(e3, t3) {
              var n4 = function(t4, n5) {
                return n5.substring(t4.length, n5.length - 1).trim();
              }, r4 = L2()(t3, function(e4) {
                return F2()(e4, V2) ? { selector: n4(V2, e4), type: "closest" } : F2()(e4, U2) ? { selector: n4(U2, e4), type: "children" } : { selector: e4, type: "standard" };
              }), o3 = w2()(r4, function(e4, t4) {
                if (t4.type !== "standard") return [].concat(O2(e4), [t4]);
                var n5 = e4[e4.length - 1];
                return n5 && n5.type === "standard" ? (n5.selector += " " + t4.selector, e4) : [].concat(O2(e4), [t4]);
              }, []);
              return w2()(o3, function(e4, t4) {
                return y2()(N2()(L2()(e4, function(e5) {
                  return j(e5, t4);
                })), Boolean);
              }, [e3]);
            }
            var j = function(t3, n4) {
              var e3 = n4.selector;
              switch (n4.type) {
                case "children":
                  if (t3 == null) return [];
                  var r4 = e3.split(",");
                  if (r4.length < 2) throw new Error("Invalid selector format: ".concat(e3));
                  var o3 = B2(r4, 2), a5 = o3[0], i3 = o3[1], l3 = b2()(y2()(b2()(t3.childNodes), function(e4) {
                    return I2(e4) != null && e4.matches(i3);
                  })), s3 = parseInt(a5, 0);
                  return s3 < 0 || s3 >= l3.length ? [] : [l3[s3]];
                case "closest":
                  return t3.parentNode ? [t3.parentNode.closest(e3)] : [];
                default:
                  return b2()($2(t3, e3));
              }
            };
            if (Element.prototype.matches || (Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector), !Element.prototype.closest) {
              var K = t2.documentElement;
              Element.prototype.closest = function(e3) {
                var t3 = this;
                if (!K.contains(t3)) return null;
                do {
                  if (t3.matches(e3)) return t3;
                  t3 = t3.parentElement || t3.parentNode;
                } while (t3 !== null && t3.nodeType === 1);
                return null;
              };
            }
            var Q = ["og", "product", "music", "video", "article", "book", "profile", "website", "twitter"];
            function X(e3) {
              return X = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, X(e3);
            }
            function Y(e3, t3) {
              var n4 = Object.keys(e3);
              if (Object.getOwnPropertySymbols) {
                var r4 = Object.getOwnPropertySymbols(e3);
                t3 && (r4 = r4.filter(function(t4) {
                  return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
                })), n4.push.apply(n4, r4);
              }
              return n4;
            }
            function J(e3) {
              for (var t3 = 1; t3 < arguments.length; t3++) {
                var n4 = arguments[t3] != null ? arguments[t3] : {};
                t3 % 2 ? Y(Object(n4), true).forEach(function(t4) {
                  Z(e3, t4, n4[t4]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n4)) : Y(Object(n4)).forEach(function(t4) {
                  Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n4, t4));
                });
              }
              return e3;
            }
            function Z(e3, t3, n4) {
              return (t3 = (function(e4) {
                var t4 = (function(e5, t5) {
                  if (X(e5) != "object" || !e5) return e5;
                  var n5 = e5[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                  if (n5 !== void 0) {
                    var r4 = n5.call(e5, t5 || "default");
                    if (X(r4) != "object") return r4;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return (t5 === "string" ? String : Number)(e5);
                })(e4, "string");
                return X(t4) == "symbol" ? t4 : t4 + "";
              })(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n4, enumerable: true, configurable: true, writable: true }) : e3[t3] = n4, e3;
            }
            var ee = function() {
              var e3 = w2()(y2()(L2()(b2()(t2.querySelectorAll("meta[property]")), function(e4) {
                var t3 = e4.getAttribute("property"), n4 = e4.getAttribute("content");
                return typeof t3 == "string" && t3.indexOf(":") !== -1 && typeof n4 == "string" && S2()(Q, t3.split(":")[0]) ? { key: t3, value: n4.substr(0, c2) } : null;
              }), Boolean), function(e4, t3) {
                return J(J({}, e4), {}, Z({}, t3.key, e4[t3.key] || t3.value));
              }, {});
              return e3["og:type"] !== "product.item" ? null : { "@context": "http://schema.org", "@type": "Product", offers: { price: e3["product:price:amount"], priceCurrency: e3["product:price:currency"] }, productID: e3["product:retailer_item_id"] };
            }, te = a4(8760), ne = a4.n(te);
            function re(e3) {
              return re = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, re(e3);
            }
            function oe(e3, t3) {
              var n4 = Object.keys(e3);
              if (Object.getOwnPropertySymbols) {
                var r4 = Object.getOwnPropertySymbols(e3);
                t3 && (r4 = r4.filter(function(t4) {
                  return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
                })), n4.push.apply(n4, r4);
              }
              return n4;
            }
            function ae(e3) {
              for (var t3 = 1; t3 < arguments.length; t3++) {
                var n4 = arguments[t3] != null ? arguments[t3] : {};
                t3 % 2 ? oe(Object(n4), true).forEach(function(t4) {
                  ie(e3, t4, n4[t4]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n4)) : oe(Object(n4)).forEach(function(t4) {
                  Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n4, t4));
                });
              }
              return e3;
            }
            function ie(e3, t3, n4) {
              return (t3 = se(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n4, enumerable: true, configurable: true, writable: true }) : e3[t3] = n4, e3;
            }
            function le(e3, t3) {
              for (var n4 = 0; n4 < t3.length; n4++) {
                var r4 = t3[n4];
                r4.enumerable = r4.enumerable || false, r4.configurable = true, "value" in r4 && (r4.writable = true), Object.defineProperty(e3, se(r4.key), r4);
              }
            }
            function se(e3) {
              var t3 = (function(e4, t4) {
                if (re(e4) != "object" || !e4) return e4;
                var n4 = e4[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                if (n4 !== void 0) {
                  var r4 = n4.call(e4, t4 || "default");
                  if (re(r4) != "object") return r4;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return (t4 === "string" ? String : Number)(e4);
              })(e3, "string");
              return re(t3) == "symbol" ? t3 : t3 + "";
            }
            var ue = (function() {
              return e3 = function e4(n5) {
                (function(e5, t3) {
                  if (!(e5 instanceof t3)) throw new TypeError("Cannot call a class as a function");
                })(this, e4), this._anchorElement = t2.createElement("a"), this._anchorElement.href = n5;
              }, (n4 = [{ key: "hash", get: function() {
                return this._anchorElement.hash;
              } }, { key: "host", get: function() {
                return this._anchorElement.host;
              } }, { key: "hostname", get: function() {
                return this._anchorElement.hostname;
              } }, { key: "pathname", get: function() {
                return this._anchorElement.pathname.replace(/(^\/?)/, "/");
              } }, { key: "port", get: function() {
                return this._anchorElement.port;
              } }, { key: "protocol", get: function() {
                return this._anchorElement.protocol;
              } }, { key: "searchParams", get: function() {
                var e4 = this;
                return { get: function(n5) {
                  if (e4._parsedQuery != null) return e4._parsedQuery[n5] || null;
                  var t3 = e4._anchorElement.search;
                  if (t3 === "" || t3 == null) return e4._parsedQuery = {}, null;
                  var r5 = t3[0] === "?" ? t3.substring(1) : t3;
                  return e4._parsedQuery = w2()(r5.split("&"), function(e5, t4) {
                    var n6 = t4.split("=");
                    return n6 == null || n6.length !== 2 ? e5 : ae(ae({}, e5), {}, ie({}, decodeURIComponent(n6[0]), decodeURIComponent(n6[1])));
                  }, {}), e4._parsedQuery[n5] || null;
                } };
              } }, { key: "toString", value: function() {
                return this._anchorElement.href;
              } }, { key: "toJSON", value: function() {
                return this._anchorElement.href;
              } }]) && le(e3.prototype, n4), r4 && le(e3, r4), Object.defineProperty(e3, "prototype", { writable: false }), e3;
              var e3, n4, r4;
            })(), ce = "PATH", de = "QUERY_STRING";
            function me(e3) {
              return (function(e4) {
                if (Array.isArray(e4)) return _e(e4);
              })(e3) || (function(e4) {
                if (typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] != null || e4["@@iterator"] != null) return Array.from(e4);
              })(e3) || pe(e3) || (function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function pe(e3, t3) {
              if (e3) {
                if (typeof e3 == "string") return _e(e3, t3);
                var n4 = {}.toString.call(e3).slice(8, -1);
                return n4 === "Object" && e3.constructor && (n4 = e3.constructor.name), n4 === "Map" || n4 === "Set" ? Array.from(e3) : n4 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4) ? _e(e3, t3) : void 0;
              }
            }
            function _e(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            function fe(e3, t3) {
              var n4 = g2()(I2(e3)).className, r4 = g2()(I2(t3)).className, o3 = n4.split(" "), a5 = r4.split(" ");
              return o3.filter(function(e4) {
                return a5.includes(e4);
              }).toString();
            }
            var ge = 0, he = 1, ye = 2;
            function Ce(e3, t3) {
              if (e3 && !t3 || !e3 && t3 || e3 === void 0 || t3 === void 0 || e3.nodeType !== t3.nodeType || e3.nodeName !== t3.nodeName) return ge;
              var n4 = I2(e3), r4 = I2(t3);
              if (n4 && !r4 || !n4 && r4) return ge;
              if (n4 && r4) {
                if (n4.tagName !== r4.tagName) return ge;
                if (n4.className === r4.className) return he;
              }
              return ye;
            }
            function be(e3, t3, n4, r4) {
              var o3 = Ce(e3, r4.node);
              return o3 === ge ? o3 : n4 > 0 && t3 !== r4.index ? ge : o3 === 1 ? he : r4.relativeClass.length === 0 ? ge : (fe(e3, r4.node), r4.relativeClass, he);
            }
            function ve(e3, t3, n4, r4) {
              if (r4 === n4.length - 1) {
                if (!be(e3, t3, r4, n4[r4])) return null;
                var o3 = I2(e3);
                if (o3) return [o3];
              }
              if (!e3 || !be(e3, t3, r4, n4[r4])) return null;
              for (var a5 = [], i3 = e3.firstChild, l3 = 0; i3; ) {
                var s3 = ve(i3, l3, n4, r4 + 1);
                s3 && a5.push.apply(a5, me(s3)), i3 = i3.nextSibling, l3 += 1;
              }
              return a5;
            }
            function Se(e3, t3) {
              var n4, r4 = [], o3 = (function(e4, t4) {
                var n5 = typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e4["@@iterator"];
                if (!n5) {
                  if (Array.isArray(e4) || (n5 = pe(e4)) || t4 && e4 && typeof e4.length == "number") {
                    n5 && (e4 = n5);
                    var r5 = 0, o4 = function() {
                    };
                    return { s: o4, n: function() {
                      return r5 >= e4.length ? { done: true } : { done: false, value: e4[r5++] };
                    }, e: function(t5) {
                      throw t5;
                    }, f: o4 };
                  }
                  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                var a6, i3 = true, l3 = false;
                return { s: function() {
                  n5 = n5.call(e4);
                }, n: function() {
                  var e5 = n5.next();
                  return i3 = e5.done, e5;
                }, e: function(t5) {
                  l3 = true, a6 = t5;
                }, f: function() {
                  try {
                    i3 || n5.return == null || n5.return();
                  } finally {
                    if (l3) throw a6;
                  }
                } };
              })(e3);
              try {
                for (o3.s(); !(n4 = o3.n()).done; ) {
                  var a5 = ve(n4.value, 0, t3, 0);
                  a5 && r4.push.apply(r4, me(a5));
                }
              } catch (e4) {
                o3.e(e4);
              } finally {
                o3.f();
              }
              return r4;
            }
            function Re(e3, t3) {
              var n4 = (function(e4, t4) {
                for (var n5 = function(t5) {
                  var e5 = t5.parentNode;
                  if (!e5) return -1;
                  for (var n6 = e5.firstChild, r6 = 0; n6 && n6 !== t5; ) n6 = n6.nextSibling, r6 += 1;
                  return n6 === t5 ? r6 : -1;
                }, r5 = e4, o3 = t4, a5 = [], i3 = []; !r5.isSameNode(o3); ) {
                  var l3 = Ce(r5, o3);
                  if (l3 === ge) return null;
                  var s3 = "";
                  if (l3 === ye && (s3 = fe(r5, o3)).length === 0 || (a5.push({ node: r5, relativeClass: s3, index: n5(r5) }), i3.push(o3), r5 = r5.parentNode, o3 = o3.parentNode, !r5 || !o3)) return null;
                }
                return r5 && o3 && r5.isSameNode(o3) && a5.length > 0 ? { parentNode: r5, node1Tree: a5.reverse(), node2Tree: i3.reverse() } : null;
              })(e3, t3);
              if (!n4) return null;
              var r4 = (function(e4, t4, n5) {
                for (var r5 = [], o3 = e4.firstChild; o3; ) o3.isSameNode(t4.node) || o3.isSameNode(n5) || !Ce(t4.node, o3) || r5.push(o3), o3 = o3.nextSibling;
                return r5;
              })(n4.parentNode, n4.node1Tree[0], n4.node2Tree[0]);
              return r4 && r4.length !== 0 ? Se(r4, n4.node1Tree) : null;
            }
            function Le(e3) {
              return Le = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, Le(e3);
            }
            function Ee(e3, t3) {
              return (function(e4) {
                if (Array.isArray(e4)) return e4;
              })(e3) || (function(e4, t4) {
                var n4 = e4 == null ? null : typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e4["@@iterator"];
                if (n4 != null) {
                  var r4, o3, a5, i3, l3 = [], s3 = true, u3 = false;
                  try {
                    if (a5 = (n4 = n4.call(e4)).next, t4 === 0) {
                      if (Object(n4) !== n4) return;
                      s3 = false;
                    } else for (; !(s3 = (r4 = a5.call(n4)).done) && (l3.push(r4.value), l3.length !== t4); s3 = true) ;
                  } catch (e5) {
                    u3 = true, o3 = e5;
                  } finally {
                    try {
                      if (!s3 && n4.return != null && (i3 = n4.return(), Object(i3) !== i3)) return;
                    } finally {
                      if (u3) throw o3;
                    }
                  }
                  return l3;
                }
              })(e3, t3) || (function(e4, t4) {
                if (e4) {
                  if (typeof e4 == "string") return ke(e4, t4);
                  var n4 = {}.toString.call(e4).slice(8, -1);
                  return n4 === "Object" && e4.constructor && (n4 = e4.constructor.name), n4 === "Map" || n4 === "Set" ? Array.from(e4) : n4 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4) ? ke(e4, t4) : void 0;
                }
              })(e3, t3) || (function() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function ke(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            function Ie(e3, t3) {
              var n4 = Object.keys(e3);
              if (Object.getOwnPropertySymbols) {
                var r4 = Object.getOwnPropertySymbols(e3);
                t3 && (r4 = r4.filter(function(t4) {
                  return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
                })), n4.push.apply(n4, r4);
              }
              return n4;
            }
            function Te(e3) {
              for (var t3 = 1; t3 < arguments.length; t3++) {
                var n4 = arguments[t3] != null ? arguments[t3] : {};
                t3 % 2 ? Ie(Object(n4), true).forEach(function(t4) {
                  De(e3, t4, n4[t4]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n4)) : Ie(Object(n4)).forEach(function(t4) {
                  Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n4, t4));
                });
              }
              return e3;
            }
            function De(e3, t3, n4) {
              return (t3 = (function(e4) {
                var t4 = (function(e5, t5) {
                  if (Le(e5) != "object" || !e5) return e5;
                  var n5 = e5[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                  if (n5 !== void 0) {
                    var r4 = n5.call(e5, t5 || "default");
                    if (Le(r4) != "object") return r4;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return (t5 === "string" ? String : Number)(e5);
                })(e4, "string");
                return Le(t4) == "symbol" ? t4 : t4 + "";
              })(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n4, enumerable: true, configurable: true, writable: true }) : e3[t3] = n4, e3;
            }
            var xe = w2()(["CONSTANT_VALUE", "CSS", "URI", "SCHEMA_DOT_ORG", "JSON_LD", "RDFA", "OPEN_GRAPH", "GTM", "META_TAG", "GLOBAL_VARIABLE"], function(e3, t3, n4) {
              return Te(Te({}, e3), {}, De({}, t3, n4));
            }, {}), $e = /* @__PURE__ */ new Set(["value", "currency", "content_ids", "content_type", "order_id"]), Pe = { "@context": "http://schema.org", "@type": "Product", additionalType: void 0, offers: { price: void 0, priceCurrency: void 0 }, order_id: void 0, productID: void 0 }, Ne = function(t3, n4, r4) {
              var e3, o3, a5, i3;
              if (r4 == null) return t3;
              var l3 = g2()(t3.offers);
              return { "@context": "http://schema.org", "@type": "Product", additionalType: (e3 = t3.additionalType) !== null && e3 !== void 0 ? e3 : n4 === "content_type" ? r4 : void 0, offers: { price: (o3 = l3.price) !== null && o3 !== void 0 ? o3 : n4 === "value" ? r4 : void 0, priceCurrency: (a5 = l3.priceCurrency) !== null && a5 !== void 0 ? a5 : n4 === "currency" ? r4 : void 0 }, order_id: t3.order_id != null ? t3.order_id : n4 === "order_id" ? r4 : void 0, productID: (i3 = t3.productID) !== null && i3 !== void 0 ? i3 : n4 === "content_ids" ? r4 : void 0 };
            };
            function Me(n4, r4) {
              var o3 = r4.sort(function(e3, t3) {
                return xe[e3.extractorType] > xe[t3.extractorType] ? 1 : -1;
              });
              return y2()(N2()(L2()(o3, function(r5) {
                switch (r5.extractorType) {
                  case "SCHEMA_DOT_ORG":
                    return L2()((function(e3) {
                      for (var n5 = "schema.org/", r6 = L2()(m2, function(e4) {
                        return '[itemtype$="'.concat(n5).concat(e4, '"]');
                      }).join(", "), o5 = [], a6 = b2()(t2.querySelectorAll(r6)), i4 = []; a6.length > 0; ) {
                        var l4 = a6.pop();
                        if (!S2()(o5, l4)) {
                          var s4 = { "@context": "http://schema.org" };
                          i4.push({ htmlElement: l4, jsonLD: s4 });
                          for (var u4 = [{ element: l4, workingNode: s4 }]; u4.length; ) {
                            var c4 = u4.pop(), p4 = c4.element, f4 = c4.workingNode, h4 = g2()(p4.getAttribute("itemtype"));
                            f4["@type"] = h4.substr(h4.indexOf(n5) + 11);
                            for (var C4 = b2()(p4.querySelectorAll("[itemprop]")).reverse(); C4.length; ) {
                              var v4 = C4.pop();
                              if (!S2()(o5, v4)) {
                                o5.push(v4);
                                var R4 = g2()(v4.getAttribute("itemprop"));
                                if (v4.hasAttribute("itemscope")) {
                                  var E3 = {};
                                  f4[R4] = E3, u4.push({ element: p4, workingNode: f4 }), u4.push({ element: v4, workingNode: E3 });
                                  break;
                                }
                                f4[R4] = d2(v4);
                              }
                            }
                          }
                        }
                      }
                      return y2()(i4, function(t3) {
                        return _2()(t3.htmlElement, e3);
                      });
                    })(n4), function(e3) {
                      return { extractorID: r5.id, jsonLD: e3.jsonLD };
                    });
                  case "RDFA":
                    return L2()(E2(n4), function(e3) {
                      return { extractorID: r5.id, jsonLD: e3.jsonLD };
                    });
                  case "OPEN_GRAPH":
                    return { extractorID: r5.id, jsonLD: ee() };
                  case "CSS":
                    var o4 = L2()(r5.extractorConfig.parameterSelectors, function(e3) {
                      var t3;
                      return (t3 = H2(n4, e3.selector)) === null || t3 === void 0 ? void 0 : t3[0];
                    });
                    if (o4 == null) return null;
                    if (o4.length === 2) {
                      var a5 = o4[0], i3 = o4[1];
                      if (a5 != null && i3 != null) {
                        var l3 = Re(a5, i3);
                        l3 && o4.push.apply(o4, l3);
                      }
                    }
                    var s3 = r5.extractorConfig.parameterSelectors[0].parameterType, u3 = r5.extractorConfig.parameterSelectors[0].customParameterName;
                    if (u3 != null || !$e.has(s3)) {
                      var c3 = o4[0], p3 = (c3 == null ? void 0 : c3.innerText) || (c3 == null ? void 0 : c3.textContent) || "";
                      return { extractorID: r5.id, customParam: u3 || s3, value: p3 };
                    }
                    var f3 = L2()(o4, function(e3) {
                      var t3 = (e3 == null ? void 0 : e3.innerText) || (e3 == null ? void 0 : e3.textContent);
                      return [s3, t3];
                    }), h3 = L2()(y2()(f3, function(e3) {
                      return Ee(e3, 1)[0] !== "totalPrice";
                    }), function(e3) {
                      var t3 = Ee(e3, 2), n5 = t3[0], r6 = t3[1];
                      return Ne(Pe, n5, r6);
                    });
                    if (r5.eventType === "InitiateCheckout" || r5.eventType === "Purchase") {
                      var C3 = ne()(f3, function(e3) {
                        return Ee(e3, 1)[0] === "totalPrice";
                      });
                      C3 && (h3 = [{ "@context": "http://schema.org", "@type": "ItemList", itemListElement: L2()(h3, function(e3, t3) {
                        return { "@type": "ListItem", item: e3, position: t3 + 1 };
                      }), totalPrice: C3[1] != null ? C3[1] : void 0 }]);
                    }
                    return L2()(h3, function(e3) {
                      return { extractorID: r5.id, jsonLD: e3 };
                    });
                  case "CONSTANT_VALUE":
                    var v3 = r5.extractorConfig, R3 = v3.parameterType, k3 = v3.value, I3 = v3.customParameterName;
                    return I3 == null && $e.has(R3) ? { extractorID: r5.id, jsonLD: Ne(Pe, R3, k3) } : { extractorID: r5.id, customParam: I3 || R3, value: k3 || "" };
                  case "URI":
                    var T3 = r5.extractorConfig, D3 = T3.parameterType, x3 = T3.customParameterName, $3 = (function(e3, t3, n5) {
                      var r6 = new ue(e3);
                      switch (t3) {
                        case ce:
                          var o5 = y2()(L2()(r6.pathname.split("/"), function(e4) {
                            return e4.trim();
                          }), Boolean), a6 = parseInt(n5, 10);
                          return a6 < o5.length ? o5[a6] : null;
                        case de:
                          return r6.searchParams.get(n5);
                      }
                      return null;
                    })(e2.location.href, r5.extractorConfig.context, r5.extractorConfig.value);
                    return x3 == null && $e.has(D3) ? { extractorID: r5.id, jsonLD: Ne(Pe, D3, $3) } : { extractorID: r5.id, customParam: x3 || D3, value: $3 || "" };
                  default:
                    throw new Error("Extractor ".concat(r5.extractorType, " not mapped"));
                }
              })), function(e3) {
                return e3.customParam != null || !!e3.jsonLD;
              });
            }
            Me.EXTRACTOR_PRECEDENCE = xe;
            var we = Me;
            function Ae(e3) {
              var t3;
              switch (e3.extractor_type) {
                case "CSS":
                  var n4;
                  if (e3.extractor_config == null) throw new Error("extractor_config must be set");
                  var r4 = e3.extractor_config;
                  if (r4.parameter_type) throw new Error("extractor_config must be set");
                  return { domainURI: new ue(e3.domain_uri), eventType: e3.event_type, extractorConfig: (t3 = r4, { parameterSelectors: L2()(t3.parameter_selectors, function(e4) {
                    var t4 = { parameterType: e4.parameter_type, selector: e4.selector };
                    return e4.custom_parameter_name != null && (t4.customParameterName = e4.custom_parameter_name), t4;
                  }) }), extractorType: "CSS", id: g2()(e3.id), ruleId: (n4 = e3.event_rule) === null || n4 === void 0 ? void 0 : n4.id };
                case "CONSTANT_VALUE":
                  var o3;
                  if (e3.extractor_config == null) throw new Error("extractor_config must be set");
                  var a5 = e3.extractor_config;
                  if (a5.parameter_selectors) throw new Error("extractor_config must be set");
                  return { domainURI: new ue(e3.domain_uri), eventType: e3.event_type, extractorConfig: Fe(a5), extractorType: "CONSTANT_VALUE", id: g2()(e3.id), ruleId: (o3 = e3.event_rule) === null || o3 === void 0 ? void 0 : o3.id };
                case "URI":
                  var i3;
                  if (e3.extractor_config == null) throw new Error("extractor_config must be set");
                  var l3 = e3.extractor_config;
                  if (l3.parameter_selectors) throw new Error("extractor_config must be set");
                  return { domainURI: new ue(e3.domain_uri), eventType: e3.event_type, extractorConfig: Oe(l3), extractorType: "URI", id: g2()(e3.id), ruleId: (i3 = e3.event_rule) === null || i3 === void 0 ? void 0 : i3.id };
                default:
                  var s3;
                  return { domainURI: new ue(e3.domain_uri), eventType: e3.event_type, extractorType: e3.extractor_type, id: g2()(e3.id), ruleId: (s3 = e3.event_rule) === null || s3 === void 0 ? void 0 : s3.id };
              }
            }
            function Fe(e3) {
              var t3 = { parameterType: e3.parameter_type, value: e3.value };
              return e3.custom_parameter_name != null && (t3.customParameterName = e3.custom_parameter_name), t3;
            }
            function Oe(e3) {
              var t3 = { context: e3.context, parameterType: e3.parameter_type, value: e3.value };
              return e3.custom_parameter_name != null && (t3.customParameterName = e3.custom_parameter_name), t3;
            }
            var Be = function(t3, n4, r4) {
              return typeof t3 != "string" ? "" : t3.length < r4 && n4 === 0 ? t3 : [].concat(b2()(t3)).slice(n4, n4 + r4).join("");
            }, We = function(t3, n4) {
              return Be(t3, 0, n4);
            }, qe = 120, Ue = ["button", "submit", "input", "li", "option", "progress", "param"];
            function Ve(e3) {
              var t3 = u2(e3);
              if (t3 != null && t3.trim() !== "") return We(t3, qe);
              var n4 = e3.type, r4 = e3.value;
              if (n4 != null && S2()(Ue, n4) && r4 != null && r4 !== "") return We(r4, qe);
              var o3 = e3.getAttribute("aria-label");
              return We(o3 != null && o3 !== "" ? o3 : "", qe);
            }
            var He = ", ", Ge = ["input[type='button']", "input[type='image']", "input[type='submit']", "button", "[class*=btn]", "[class*=Btn]", "[class*=submit]", "[class*=Submit]", "[class*=button]", "[class*=Button]", "[role*=button]", "[href^='tel:']", "[href^='callto:']", "[href^='mailto:']", "[href^='sms:']", "[href^='skype:']", "[href^='whatsapp:']", "[id*=btn]", "[id*=Btn]", "[id*=button]", "[id*=Button]", "a"].join(He), ze = ["[href^='http://']", "[href^='https://']"].join(He), je = ["[href^='tel:']", "[href^='callto:']", "[href^='sms:']", "[href^='skype:']", "[href^='whatsapp:']"].join(He), Ke = Ge, Qe = ["input[type='button']", "input[type='submit']", "button", "a"].join(He);
            function Xe(t3) {
              var n4, r4, o3 = "";
              if (t3.tagName === "IMG") return t3.getAttribute("src") || "";
              var a5 = (n4 = (r4 = t3.ownerDocument) === null || r4 === void 0 ? void 0 : r4.defaultView) !== null && n4 !== void 0 ? n4 : e2;
              if (a5.getComputedStyle) {
                var i3 = a5.getComputedStyle(t3).getPropertyValue("background-image");
                if (i3 != null && i3 !== "none" && i3.length > 0) return i3;
              }
              if (t3.tagName === "INPUT" && t3.getAttribute("type") === "image") {
                var l3 = t3.getAttribute("src");
                if (l3 != null) return l3;
              }
              var s3 = t3.getElementsByTagName("img");
              if (s3.length !== 0) {
                var u3 = s3.item(0);
                o3 = (u3 ? u3.getAttribute("src") : null) || "";
              }
              return o3;
            }
            var Ye = ["sms:", "mailto:", "tel:", "whatsapp:", "https://wa.me/", "skype:", "callto:"], Je = /[\-!$><-==&_\/\?\.,0-9:; \]\[%~\"\{\}\)\(\+\@\^\`\*\#\|\\]/g, Ze = /((([a-z])(?=[A-Z]))|(([A-Z])(?=[A-Z][a-z])))/g, et = /(^\S{1}(?!\S))|((\s)\S{1}(?!\S))/g, tt = /\s+/g, nt = /[0-9\u05d0-\u05ea\u0600-\u06ff\u0900-\u097f\u0e00-\u0e7f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uff10-\uff19]/;
            function rt(e3) {
              var t3 = arguments.length > 1 && arguments[1] !== void 0 && arguments[1];
              if ((function(e4) {
                var t4 = Ye;
                if (!e4.hasAttribute("href")) return false;
                var n5 = e4.getAttribute("href");
                return n5 != null && !!ne()(t4, function(e5) {
                  return F2()(n5, e5);
                });
              })(e3)) return true;
              var n4 = Ve(e3);
              return !!(function(e4) {
                return e4.replace(Je, " ").replace(Ze, function(e5) {
                  return e5 + " ";
                }).replace(et, function(e5) {
                  return We(e5, e5.length - 1) + " ";
                }).replace(tt, " ").trim().toLowerCase();
              })(n4) || t3 && (function(e4) {
                return e4.toLowerCase() !== e4.toUpperCase() || nt.test(e4);
              })(n4) || !!Xe(e3) || e3.querySelector("svg") != null || !!e3.getAttribute("aria-label");
            }
            var ot = 600, at = 10;
            function it(e3) {
              return typeof e3.getBoundingClientRect == "function" && e3.getBoundingClientRect().height || e3.offsetHeight;
            }
            function lt(e3) {
              var t3 = it(e3);
              return isNaN(t3) || t3 <= at;
            }
            function st(e3, n4, r4) {
              var o3 = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
              if (e3 == null) return "absent";
              if (e3 === t2.body) return "body";
              if (n4 !== "height") {
                var a5 = it(e3), i3 = r4 != null ? r4 : ot;
                if (isNaN(a5) || a5 >= i3 || a5 <= at) return "height";
              }
              return n4 === "no_content" || rt(e3, o3) ? null : "no_content";
            }
            function ut(e3) {
              return st(e3) == null;
            }
            function ct(e3, t3) {
              for (var n4 = 0; n4 < t3.length; n4++) {
                var r4 = t3[n4];
                r4.enumerable = r4.enumerable || false, r4.configurable = true, "value" in r4 && (r4.writable = true), Object.defineProperty(e3, dt(r4.key), r4);
              }
            }
            function dt(e3) {
              var t3 = (function(e4, t4) {
                if (mt(e4) != "object" || !e4) return e4;
                var n4 = e4[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                if (n4 !== void 0) {
                  var r4 = n4.call(e4, t4 || "default");
                  if (mt(r4) != "object") return r4;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return (t4 === "string" ? String : Number)(e4);
              })(e3, "string");
              return mt(t3) == "symbol" ? t3 : t3 + "";
            }
            function mt(e3) {
              return mt = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, mt(e3);
            }
            var pt = Object.prototype.toString, _t = !("addEventListener" in t2);
            function ft(e3) {
              return Array.isArray ? Array.isArray(e3) : pt.call(e3) === "[object Array]";
            }
            function gt(e3) {
              return e3 != null && mt(e3) === "object" && ft(e3) === false;
            }
            function ht(e3) {
              return gt(e3) === true && Object.prototype.toString.call(e3) === "[object Object]";
            }
            var yt = Number.isInteger || function(e3) {
              return typeof e3 == "number" && isFinite(e3) && Math.floor(e3) === e3;
            }, Ct = Object.prototype.hasOwnProperty, bt = !{ toString: null }.propertyIsEnumerable("toString"), vt = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"], St = vt.length;
            function Rt(e3) {
              if (mt(e3) !== "object" && (typeof e3 != "function" || e3 === null)) throw new TypeError("Object.keys called on non-object");
              var t3 = [];
              for (var n4 in e3) Ct.call(e3, n4) && t3.push(n4);
              if (bt) for (var r4 = 0; r4 < St; r4++) Ct.call(e3, vt[r4]) && t3.push(vt[r4]);
              return t3;
            }
            function Lt(e3, t3) {
              if (e3 == null) throw new TypeError(" array is null or not defined");
              var n4 = Object(e3), r4 = n4.length >>> 0;
              if (typeof t3 != "function") throw new TypeError(t3 + " is not a function");
              for (var o3 = new Array(r4), a5 = 0; a5 < r4; ) {
                var i3 = void 0;
                a5 in n4 && (i3 = t3(n4[a5], a5, n4), o3[a5] = i3), a5++;
              }
              return o3;
            }
            function Et(e3) {
              if (typeof e3 != "function") throw new TypeError();
              for (var t3 = Object(this), n4 = t3.length >>> 0, r4 = arguments.length >= 2 ? arguments[1] : void 0, o3 = 0; o3 < n4; o3++) if (o3 in t3 && e3.call(r4, t3[o3], o3, t3)) return true;
              return false;
            }
            function kt(e3) {
              if (this == null) throw new TypeError();
              var t3 = Object(this), n4 = t3.length >>> 0;
              if (typeof e3 != "function") throw new TypeError();
              for (var r4 = [], o3 = arguments.length >= 2 ? arguments[1] : void 0, a5 = 0; a5 < n4; a5++) if (a5 in t3) {
                var i3 = t3[a5];
                e3.call(o3, i3, a5, t3) && r4.push(i3);
              }
              return r4;
            }
            function It(e3, t3) {
              try {
                return t3(e3);
              } catch (e4) {
                if (e4 instanceof TypeError) {
                  if (Tt.test(e4)) return null;
                  if (Dt.test(e4)) return;
                }
                throw e4;
              }
            }
            var Tt = /^null | null$|^[^(]* null /i, Dt = /^undefined | undefined$|^[^(]* undefined /i;
            It.default = It;
            var xt = { FBSet: (function() {
              return e3 = function e4(t4) {
                (function(e5, t5) {
                  if (!(e5 instanceof t5)) throw new TypeError("Cannot call a class as a function");
                })(this, e4), this.items = t4 || [];
              }, (t3 = [{ key: "has", value: function(t4) {
                return Et.call(this.items, function(e4) {
                  return e4 === t4;
                });
              } }, { key: "add", value: function(t4) {
                this.items.push(t4);
              } }]) && ct(e3.prototype, t3), n4 && ct(e3, n4), Object.defineProperty(e3, "prototype", { writable: false }), e3;
              var e3, t3, n4;
            })(), castTo: function(t3) {
              return t3;
            }, each: function(t3, n4) {
              Lt.call(this, t3, n4);
            }, filter: function(t3, n4) {
              return kt.call(t3, n4);
            }, idx: It, isArray: ft, isEmptyObject: function(t3) {
              return Rt(t3).length === 0;
            }, isInstanceOf: function(t3, n4) {
              return n4 != null && t3 instanceof n4;
            }, isInteger: yt, isNumber: function(t3) {
              return typeof t3 == "number" || typeof t3 == "string" && /^\d+$/.test(t3);
            }, isObject: gt, isPlainObject: function(t3) {
              if (ht(t3) === false) return false;
              var e3 = t3.constructor;
              if (typeof e3 != "function") return false;
              var n4 = e3.prototype;
              return ht(n4) !== false && Object.prototype.hasOwnProperty.call(n4, "isPrototypeOf") !== false;
            }, isSafeInteger: function(t3) {
              return yt(t3) && t3 >= 0 && t3 <= Number.MAX_SAFE_INTEGER;
            }, keys: Rt, listenOnce: function(t3, n4, r4) {
              var e3 = _t ? "on" + n4 : n4, o3 = _t ? t3.attachEvent : t3.addEventListener, a5 = _t ? t3.detachEvent : t3.removeEventListener, i3 = function() {
                a5 && a5.call(t3, e3, i3, false), r4();
              };
              o3 && o3.call(t3, e3, i3, false);
            }, map: Lt, reduce: function(t3, n4, r4, o3) {
              if (t3 == null) throw new TypeError(" array is null or not defined");
              if (typeof n4 != "function") throw new TypeError(n4 + " is not a function");
              var e3, a5 = Object(t3), i3 = a5.length >>> 0, l3 = 0;
              if (r4 != null || o3 === true) e3 = r4;
              else {
                for (; l3 < i3 && !(l3 in a5); ) l3++;
                if (l3 >= i3) throw new TypeError("Reduce of empty array with no initial value");
                e3 = a5[l3++];
              }
              for (; l3 < i3; ) l3 in a5 && (e3 = n4(e3, a5[l3], l3, t3)), l3++;
              return e3;
            }, some: function(t3, n4) {
              return Et.call(t3, n4);
            }, stringIncludes: function(t3, n4) {
              return t3 != null && n4 != null && t3.indexOf(n4) >= 0;
            }, stringStartsWith: function(t3, n4) {
              return t3 != null && n4 != null && t3.indexOf(n4) === 0;
            } }, $t = xt;
            function Pt(e3, t3) {
              var n4 = Object.keys(e3);
              if (Object.getOwnPropertySymbols) {
                var r4 = Object.getOwnPropertySymbols(e3);
                t3 && (r4 = r4.filter(function(t4) {
                  return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
                })), n4.push.apply(n4, r4);
              }
              return n4;
            }
            function Nt(e3) {
              for (var t3 = 1; t3 < arguments.length; t3++) {
                var n4 = arguments[t3] != null ? arguments[t3] : {};
                t3 % 2 ? Pt(Object(n4), true).forEach(function(t4) {
                  Mt(e3, t4, n4[t4]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n4)) : Pt(Object(n4)).forEach(function(t4) {
                  Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n4, t4));
                });
              }
              return e3;
            }
            function Mt(e3, t3, n4) {
              return (t3 = Ft(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n4, enumerable: true, configurable: true, writable: true }) : e3[t3] = n4, e3;
            }
            function wt(e3) {
              return wt = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, wt(e3);
            }
            function At(e3, t3) {
              for (var n4 = 0; n4 < t3.length; n4++) {
                var r4 = t3[n4];
                r4.enumerable = r4.enumerable || false, r4.configurable = true, "value" in r4 && (r4.writable = true), Object.defineProperty(e3, Ft(r4.key), r4);
              }
            }
            function Ft(e3) {
              var t3 = (function(e4, t4) {
                if (wt(e4) != "object" || !e4) return e4;
                var n4 = e4[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                if (n4 !== void 0) {
                  var r4 = n4.call(e4, t4 || "default");
                  if (wt(r4) != "object") return r4;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return (t4 === "string" ? String : Number)(e4);
              })(e3, "string");
              return wt(t3) == "symbol" ? t3 : t3 + "";
            }
            function Ot(e3, t3, n4) {
              return t3 = Ut(t3), (function(e4, t4) {
                if (t4 && (wt(t4) == "object" || typeof t4 == "function")) return t4;
                if (t4 !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
                return (function(e5) {
                  if (e5 === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                  return e5;
                })(e4);
              })(e3, Wt() ? Reflect.construct(t3, n4 || [], Ut(e3).constructor) : t3.apply(e3, n4));
            }
            function Bt(e3) {
              var t3 = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
              return Bt = function(n4) {
                if (n4 === null || !(function(e5) {
                  try {
                    return Function.toString.call(e5).indexOf("[native code]") !== -1;
                  } catch (t4) {
                    return typeof e5 == "function";
                  }
                })(n4)) return n4;
                if (typeof n4 != "function") throw new TypeError("Super expression must either be null or a function");
                if (t3 !== void 0) {
                  if (t3.has(n4)) return t3.get(n4);
                  t3.set(n4, e4);
                }
                function e4() {
                  return (function(e5, t4, n5) {
                    if (Wt()) return Reflect.construct.apply(null, arguments);
                    var r4 = [null];
                    r4.push.apply(r4, t4);
                    var o3 = new (e5.bind.apply(e5, r4))();
                    return n5 && qt(o3, n5.prototype), o3;
                  })(n4, arguments, Ut(this).constructor);
                }
                return e4.prototype = Object.create(n4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), qt(e4, n4);
              }, Bt(e3);
            }
            function Wt() {
              try {
                var e3 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
                }));
              } catch (e4) {
              }
              return (Wt = function() {
                return !!e3;
              })();
            }
            function qt(e3, t3) {
              return qt = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e4, t4) {
                return e4.__proto__ = t4, e4;
              }, qt(e3, t3);
            }
            function Ut(e3) {
              return Ut = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e4) {
                return e4.__proto__ || Object.getPrototypeOf(e4);
              }, Ut(e3);
            }
            var Vt = $t.isSafeInteger, Ht = $t.reduce, Gt = (function(e3) {
              function t3() {
                var e4, n5 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
                return (function(e5, t4) {
                  if (!(e5 instanceof t4)) throw new TypeError("Cannot call a class as a function");
                })(this, t3), (e4 = Ot(this, t3, [n5])).name = "PixelCoercionError", e4;
              }
              return (function(e4, t4) {
                if (typeof t4 != "function" && t4 !== null) throw new TypeError("Super expression must either be null or a function");
                e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, writable: true, configurable: true } }), Object.defineProperty(e4, "prototype", { writable: false }), t4 && qt(e4, t4);
              })(t3, e3), n4 = t3, r4 && At(n4.prototype, r4), o3 && At(n4, o3), Object.defineProperty(n4, "prototype", { writable: false }), n4;
              var n4, r4, o3;
            })(Bt(Error));
            function zt() {
              return function(e3) {
                if (e3 == null || !Array.isArray(e3)) throw new Gt();
                return e3;
              };
            }
            function jt(e3, t3) {
              try {
                return t3(e3);
              } catch (e4) {
                if (e4.name === "PixelCoercionError") return null;
                throw e4;
              }
            }
            function Kt(e3, t3) {
              return t3(e3);
            }
            function Qt(e3) {
              if (!e3) throw new Gt();
            }
            function Xt(e3) {
              var t3 = e3.def, n4 = e3.validators;
              return function(e4) {
                var r4 = Kt(e4, t3);
                return n4.forEach(function(e5) {
                  if (!e5(r4)) throw new Gt();
                }), r4;
              };
            }
            var Yt = /^[1-9][0-9]{0,25}$/, Jt = { allowNull: function(t3) {
              return function(e3) {
                return e3 == null ? null : t3(e3);
              };
            }, array: zt, arrayOf: function(t3) {
              return function(e3) {
                return Kt(e3, Jt.array()).map(t3);
              };
            }, assert: Qt, boolean: function() {
              return function(e3) {
                if (typeof e3 != "boolean") throw new Gt();
                return e3;
              };
            }, enumeration: function(t3) {
              return function(e3) {
                if ((n4 = t3, Object.values(n4)).includes(e3)) return e3;
                var n4;
                throw new Gt();
              };
            }, fbid: function() {
              return Xt({ def: function(t3) {
                var e3 = jt(t3, Jt.number());
                return e3 != null ? (Jt.assert(Vt(e3)), "".concat(e3)) : Kt(t3, Jt.string());
              }, validators: [function(e3) {
                return Yt.test(e3);
              }] });
            }, mapOf: function(t3) {
              return function(e3) {
                var n4 = Kt(e3, Jt.object());
                return Ht(Object.keys(n4), function(e4, r4) {
                  return Nt(Nt({}, e4), {}, Mt({}, r4, t3(n4[r4])));
                }, {});
              };
            }, matches: function(t3) {
              return function(e3) {
                var n4 = Kt(e3, Jt.string());
                if (t3.test(n4)) return n4;
                throw new Gt();
              };
            }, number: function() {
              return function(e3) {
                if (typeof e3 != "number") throw new Gt();
                return e3;
              };
            }, object: function() {
              return function(e3) {
                if (wt(e3) !== "object" || Array.isArray(e3) || e3 == null) throw new Gt();
                return e3;
              };
            }, objectOrString: function() {
              return function(e3) {
                if (wt(e3) !== "object" && typeof e3 != "string" || Array.isArray(e3) || e3 == null) throw new Gt();
                return e3;
              };
            }, objectWithFields: function(t3) {
              return function(e3) {
                var n4 = Kt(e3, Jt.object());
                return Ht(Object.keys(t3), function(e4, r4) {
                  if (e4 == null) return null;
                  var o3 = (0, t3[r4])(n4[r4]);
                  return Nt(Nt({}, e4), {}, Mt({}, r4, o3));
                }, {});
              };
            }, string: function() {
              return function(e3) {
                if (typeof e3 != "string") throw new Gt();
                return e3;
              };
            }, stringOrNumber: function() {
              return function(e3) {
                if (typeof e3 != "string" && typeof e3 != "number") throw new Gt();
                return e3;
              };
            }, tuple: function(t3) {
              return function(e3) {
                var n4 = Kt(e3, zt());
                return Qt(n4.length === t3.length), n4.map(function(e4, n5) {
                  return Kt(e4, t3[n5]);
                });
              };
            }, withValidation: Xt, func: function() {
              return function(e3) {
                if (typeof e3 != "function" || e3 == null) throw new Gt();
                return e3;
              };
            } }, Zt = { Typed: Jt, coerce: jt, enforce: Kt, PixelCoercionError: Gt }, en = Zt.Typed, tn = en.objectWithFields({ type: en.withValidation({ def: en.number(), validators: [function(e3) {
              return e3 >= 1 && e3 <= 3;
            }] }), conditions: en.arrayOf(en.objectWithFields({ targetType: en.withValidation({ def: en.number(), validators: [function(e3) {
              return e3 >= 1 && e3 <= 6;
            }] }), extractor: en.allowNull(en.withValidation({ def: en.number(), validators: [function(e3) {
              return e3 >= 1 && e3 <= 11;
            }] })), operator: en.withValidation({ def: en.number(), validators: [function(e3) {
              return e3 >= 1 && e3 <= 4;
            }] }), action: en.withValidation({ def: en.number(), validators: [function(e3) {
              return e3 >= 1 && e3 <= 4;
            }] }), value: en.allowNull(en.string()) })) }), nn = "*";
            function rn(e3) {
              var t3 = [], n4 = e3;
              do {
                var r4 = n4.indexOf(nn);
                r4 < 0 ? (t3.push(n4), n4 = "") : r4 === 0 ? (t3.push(nn), n4 = n4.slice(1)) : (t3.push(n4.slice(0, r4)), n4 = n4.slice(r4));
              } while (n4.length > 0);
              return t3;
            }
            var on = function(t3, n4) {
              for (var e3 = rn(t3), r4 = n4, o3 = 0; o3 < e3.length; o3++) {
                var a5 = e3[o3];
                if (a5 !== nn) {
                  if (r4.indexOf(a5) !== 0) return false;
                  r4 = r4.slice(a5.length);
                } else {
                  if (o3 === e3.length - 1) return true;
                  var i3 = e3[o3 + 1];
                  if (i3 === nn) continue;
                  var l3 = r4.indexOf(i3);
                  if (l3 < 0) return false;
                  r4 = r4.slice(l3);
                }
              }
              return r4 === "";
            };
            function an(e3) {
              return an = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, an(e3);
            }
            function ln(e3, t3) {
              return (function(e4) {
                if (Array.isArray(e4)) return e4;
              })(e3) || (function(e4, t4) {
                var n4 = e4 == null ? null : typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e4["@@iterator"];
                if (n4 != null) {
                  var r4, o3, a5, i3, l3 = [], s3 = true, u3 = false;
                  try {
                    if (a5 = (n4 = n4.call(e4)).next, t4 === 0) {
                      if (Object(n4) !== n4) return;
                      s3 = false;
                    } else for (; !(s3 = (r4 = a5.call(n4)).done) && (l3.push(r4.value), l3.length !== t4); s3 = true) ;
                  } catch (e5) {
                    u3 = true, o3 = e5;
                  } finally {
                    try {
                      if (!s3 && n4.return != null && (i3 = n4.return(), Object(i3) !== i3)) return;
                    } finally {
                      if (u3) throw o3;
                    }
                  }
                  return l3;
                }
              })(e3, t3) || (function(e4, t4) {
                if (e4) {
                  if (typeof e4 == "string") return sn(e4, t4);
                  var n4 = {}.toString.call(e4).slice(8, -1);
                  return n4 === "Object" && e4.constructor && (n4 = e4.constructor.name), n4 === "Map" || n4 === "Set" ? Array.from(e4) : n4 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4) ? sn(e4, t4) : void 0;
                }
              })(e3, t3) || (function() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function sn(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            var un = Zt.enforce, cn = on, dn = Object.freeze({ CLICK: 1, LOAD: 2, BECOME_VISIBLE: 3, TRACK: 4 }), mn = Object.freeze({ BUTTON: 1, PAGE: 2, JS_VARIABLE: 3, EVENT: 4, ELEMENT: 6 }), pn = Object.freeze({ CONTAINS: 1, EQUALS: 2, DOMAIN_MATCHES: 3, STRING_MATCHES: 4 }), _n = Object.freeze({ URL: 1, TOKENIZED_TEXT_V1: 2, TOKENIZED_TEXT_V2: 3, TEXT: 4, CLASS_NAME: 5, ELEMENT_ID: 6, EVENT_NAME: 7, DESTINATION_URL: 8, DOMAIN: 9, PAGE_TITLE: 10, IMAGE_URL: 11 }), fn = Object.freeze({ ALL: 1, ANY: 2, NONE: 3 });
            function gn(e3, t3) {
              switch (e3) {
                case dn.LOAD:
                  return t3.event === "PageView";
                case dn.CLICK:
                  return t3.event === "SubscribedButtonClick";
                case dn.TRACK:
                  return true;
                case dn.BECOME_VISIBLE:
                default:
                  return false;
              }
            }
            function hn(e3, t3) {
              switch (e3) {
                case _n.URL:
                  return t3.resolvedLink;
                case _n.DOMAIN:
                  return new URL(t3.resolvedLink).hostname;
                case _n.PAGE_TITLE:
                  if (t3.pageFeatures != null) return JSON.parse(t3.pageFeatures).title.toLowerCase();
                  break;
                default:
                  return null;
              }
            }
            function yn(e3, t3) {
              var n4;
              t3.buttonText != null && (n4 = t3.buttonText.toLowerCase());
              var r4 = {};
              switch (t3.buttonFeatures != null && (r4 = JSON.parse(t3.buttonFeatures)), e3) {
                case _n.DESTINATION_URL:
                  return r4.destination;
                case _n.TEXT:
                  return n4;
                case _n.TOKENIZED_TEXT_V1:
                  return n4 == null ? null : Sn(n4);
                case _n.TOKENIZED_TEXT_V2:
                  return n4 == null ? null : Rn(n4);
                case _n.ELEMENT_ID:
                  return r4.id;
                case _n.CLASS_NAME:
                  return r4.classList;
                case _n.IMAGE_URL:
                  return r4.imageUrl;
                default:
                  return null;
              }
            }
            function Cn(e3, t3) {
              return e3 === _n.EVENT_NAME ? t3.event : null;
            }
            function bn(e3) {
              return e3.split("#")[0];
            }
            function vn(e3, t3) {
              var n4 = e3.replace(/[\-!$><-==&_\/\?\.,0-9:; \]\[%~\"\{\}\)\(\+\@\^\`]/g, " "), r4 = n4.replace(/([A-Z])/g, " $1").split(" ");
              if (r4 == null || r4.length === 0) return "";
              n4 = ln(r4, 1)[0];
              for (var o3 = 1; o3 < r4.length; o3++) r4[o3 - 1] != null && r4[o3] != null && r4[o3 - 1].length === 1 && r4[o3].length === 1 && r4[o3 - 1] === r4[o3 - 1].toUpperCase() && r4[o3] === r4[o3].toUpperCase() ? n4 += r4[o3] : n4 += " " + r4[o3];
              var a5 = n4.split(" ");
              if (a5 == null || a5.length === 0) return n4;
              n4 = "";
              for (var i3 = t3 ? 1 : 2, l3 = 0; l3 < a5.length; l3++) a5[l3] != null && a5[l3].length > i3 && (n4 += a5[l3] + " ");
              return n4.replace(/\s+/g, " ");
            }
            function Sn(e3) {
              var t3 = vn(e3, true).toLowerCase().split(" ");
              return t3.filter(function(e4, n4) {
                return t3.indexOf(e4) === n4;
              }).join(" ").trim();
            }
            function Rn(e3) {
              return vn(e3, false).toLowerCase().trim();
            }
            function Ln(e3, t3) {
              if (t3.startsWith("*.")) {
                var n4 = t3.slice(2).split(".").reverse(), r4 = e3.split(".").reverse();
                if (n4.length !== r4.length) return false;
                for (var o3 = 0; o3 < n4.length; o3++) if (n4[o3] !== r4[o3]) return false;
                return true;
              }
              return e3 === t3;
            }
            function En(e3) {
              try {
                var t3 = new URL(e3), n4 = t3.searchParams;
                return n4.delete("utm_source"), n4.delete("utm_medium"), n4.delete("utm_campaign"), n4.delete("utm_content"), n4.delete("utm_term"), n4.delete("utm_id"), n4.delete("utm_name"), n4.delete("fbclid"), n4.delete("fb_action_ids"), n4.delete("fb_action_types"), n4.delete("fb_source"), n4.delete("fb_aggregation_id"), n4.sort(), t3.origin + t3.pathname + "?" + n4.toString();
              } catch (t4) {
                return e3;
              }
            }
            function kn(e3) {
              try {
                return unescape(encodeURIComponent(e3));
              } catch (t3) {
                return e3;
              }
            }
            function In(e3, t3) {
              var n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = e3 === t3 || e3.toLowerCase() === kn(t3).toLowerCase() || Sn(e3) === t3 || bn(e3) === bn(t3);
              if (!n4 || r4) return r4;
              var o3 = t3.toLowerCase(), a5 = e3.toLowerCase();
              return r4 = (r4 = (r4 = (r4 = (r4 = r4 || a5 === o3) || kn(a5).toLowerCase() === kn(o3).toLowerCase()) || Sn(a5) === o3) || bn(a5) === bn(o3)) || En(a5) === En(o3);
            }
            function Tn(e3, t3) {
              var n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2];
              if (!gn(e3.action, t3)) return false;
              var r4 = (function(e4, t4, n5) {
                if (t4 == null) return null;
                switch (e4) {
                  case mn.PAGE:
                    return hn(t4, n5);
                  case mn.BUTTON:
                    return yn(t4, n5);
                  case mn.EVENT:
                    return Cn(t4, n5);
                  default:
                    return null;
                }
              })(e3.targetType, e3.extractor, t3);
              if (r4 == null) return false;
              var o3 = e3.value;
              return o3 != null && (e3.extractor !== _n.TOKENIZED_TEXT_V1 && e3.extractor !== _n.TOKENIZED_TEXT_V2 || (o3 = o3.toLowerCase()), (function(e4, t4, n5) {
                var r5 = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
                switch (e4) {
                  case pn.EQUALS:
                    return In(t4, n5, r5);
                  case pn.CONTAINS:
                    return n5 != null && n5.includes(t4);
                  case pn.DOMAIN_MATCHES:
                    return Ln(n5, t4);
                  case pn.STRING_MATCHES:
                    return n5 != null && cn(t4, n5);
                  default:
                    return false;
                }
              })(e3.operator, o3, r4, n4));
            }
            var Dn = /[\-!$><-==&_\/\?\.,0-9:; \]\[%~\"\{\}\)\(\+\@\^\`]/g, xn = /[\t\n\u000b\f\r \u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/, $n = /[\ud800-\udbff][\udc00-\udfff]/g;
            function Pn(e3, t3) {
              for (var n4 = e3.replace(Dn, " ").toLowerCase().split(xn), r4 = [], o3 = 0; o3 < n4.length; o3++) {
                var a5, i3 = n4[o3];
                i3.length - ((a5 = i3.match($n)) !== null && a5 !== void 0 ? a5 : []).length > t3 && !r4.includes(i3) && r4.push(i3);
              }
              return r4.join(" ");
            }
            function Nn(e3) {
              return e3.replace(/([a-z])(?=[A-Z])/g, "$1 ").replace(/([A-Z])(?=[A-Z][a-z])/g, "$1 ");
            }
            function Mn(e3) {
              return e3.replace(/\+/g, " ").replace(/(?:%[0-9a-fA-F]{2})+/g, function(e4) {
                try {
                  return decodeURIComponent(e4);
                } catch (t3) {
                  return e4;
                }
              });
            }
            function wn(e3) {
              var t3 = e3 == null ? null : JSON.parse(e3);
              return t3 == null || an(t3) !== "object" || Array.isArray(t3) ? {} : t3;
            }
            function An(e3, t3) {
              var n4 = e3.innerText, r4 = e3.value, o3 = e3.tag, a5 = typeof n4 == "string" ? n4 : "", i3 = typeof r4 == "string" ? r4 : "";
              return typeof o3 == "string" && o3.toLowerCase() === "button" ? a5.trim() !== "" ? a5 : i3 !== "" ? i3 : t3 : i3.trim() !== "" ? i3 : a5 !== "" ? a5 : t3;
            }
            function Fn(e3, t3) {
              var n4 = e3.extractor, r4 = e3.operator;
              if (e3.value == null || n4 == null || !gn(e3.action, t3)) return false;
              var o3 = (function(e4) {
                if (!/[\u0080-\u00ff]/.test(e4) || /[^\u0000-\u00ff]/.test(e4)) return e4;
                try {
                  return decodeURIComponent(escape(e4));
                } catch (t4) {
                  return e4;
                }
              })(e3.value), a5 = [o3], i3 = [];
              switch (e3.targetType) {
                case mn.PAGE:
                  switch (n4) {
                    case _n.URL:
                      a5 = [o3, Mn(o3)], t3.resolvedLink != null && i3.push(Mn(t3.resolvedLink));
                      break;
                    case _n.DOMAIN:
                      i3.push(hn(n4, t3));
                      break;
                    case _n.PAGE_TITLE:
                      var l3 = wn(t3.pageFeatures).title;
                      if (typeof l3 != "string") return false;
                      i3.push(l3.toLowerCase(), l3.replace(/[A-Z]+/g, function(e4) {
                        return e4.toLowerCase();
                      }));
                      break;
                    default:
                      return false;
                  }
                  break;
                case mn.BUTTON:
                  var s3 = wn(t3.buttonFeatures), u3 = t3.buttonText, c3 = u3 == null ? [] : [u3, An(s3, u3)];
                  switch (n4) {
                    case _n.DESTINATION_URL:
                      var d3 = s3.destination;
                      if (typeof d3 != "string") return false;
                      i3.push(d3, (function(e4) {
                        return /^(mailto|tel):/i.test(e4) ? e4.split("?")[0] : e4;
                      })(d3));
                      break;
                    case _n.TEXT:
                      if (r4 === pn.CONTAINS) {
                        var m3 = o3.toLowerCase();
                        return c3.some(function(e4) {
                          return e4.toLowerCase().includes(m3);
                        });
                      }
                      c3.forEach(function(e4) {
                        return i3.push(e4, e4.toLowerCase());
                      });
                      break;
                    case _n.TOKENIZED_TEXT_V1:
                    case _n.TOKENIZED_TEXT_V2:
                      var p3 = n4 === _n.TOKENIZED_TEXT_V1 ? 1 : 2;
                      c3.forEach(function(e4) {
                        return i3.push(Pn(e4, p3), Pn(Nn(e4), p3));
                      });
                      var _3 = Pn((a5 = [o3.toLowerCase()])[0], p3);
                      if (r4 === pn.EQUALS && _3 !== "" && i3.includes(_3)) return true;
                      break;
                    case _n.ELEMENT_ID:
                    case _n.CLASS_NAME:
                    case _n.IMAGE_URL:
                      i3.push(yn(n4, t3));
                      break;
                    default:
                      return false;
                  }
                  break;
                case mn.EVENT:
                  i3.push(Cn(n4, t3));
                  break;
                default:
                  return false;
              }
              return a5.some(function(e4) {
                return i3.some(function(t4) {
                  return typeof t4 == "string" && (function(e5, t5, n5) {
                    switch (e5) {
                      case pn.EQUALS:
                        var r5 = t5.toLowerCase(), o4 = n5.toLowerCase();
                        return bn(r5) === bn(o4) || En(r5) === En(o4) || o4 !== "" && [Pn(t5, 1), Pn(Nn(t5), 1)].includes(o4);
                      case pn.CONTAINS:
                        return n5.includes(t5);
                      case pn.DOMAIN_MATCHES:
                        return (function(e6, t6) {
                          var n6 = function(t7) {
                            return t7.startsWith("www.") ? t7.slice(4) : t7;
                          }, r6 = t6.toLowerCase(), o5 = r6.startsWith("*.");
                          o5 && (r6 = r6.slice(2)), r6 = n6(r6);
                          var a6 = n6(e6.toLowerCase());
                          if (!o5) return a6 === r6;
                          var i4 = r6.split(".").reverse(), l4 = a6.split(".").reverse();
                          return i4.length <= l4.length && i4.every(function(e7, t7) {
                            return e7 === l4[t7];
                          });
                        })(n5, t5);
                      case pn.STRING_MATCHES:
                        return cn(t5, n5);
                      default:
                        return false;
                    }
                  })(r4, e4, t4);
                });
              });
            }
            function On(e3) {
              return un(typeof e3 == "string" ? JSON.parse(e3) : e3, tn);
            }
            function Bn(e3, t3) {
              switch (e3) {
                case fn.ALL:
                  return !t3.includes(false);
                case fn.ANY:
                  return t3.includes(true);
                case fn.NONE:
                  return !t3.includes(true);
              }
              return false;
            }
            var Wn = { isMatchESTRule: function(t3, n4) {
              var e3 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = On(t3);
              return Bn(r4.type, r4.conditions.map(function(t4) {
                return Tn(t4, n4, e3);
              }));
            }, isMatchESTRuleParity: function(t3, n4) {
              var e3 = On(t3);
              return Bn(e3.type, e3.conditions.map(function(e4) {
                return Tn(e4, n4, true) || Fn(e4, n4);
              }));
            }, getKeywordsStringFromTextV1: Sn, getKeywordsStringFromTextV2: Rn, domainMatches: Ln, equalsCompare: In }, qn = Zt.coerce, Un = Zt.Typed, Vn = $t.each, Hn = $t.filter, Gn = $t.reduce, zn = ["product", "product_group", "vehicle", "automotive_model"], jn = Un.objectWithFields({ "@context": Un.string(), additionalType: Un.allowNull(Un.string()), offers: Un.allowNull(Un.objectWithFields({ priceCurrency: Un.allowNull(Un.string()), price: Un.allowNull(Un.string()) })), order_id: function(t3) {
              return typeof t3 == "string" ? t3 : null;
            }, productID: Un.allowNull(Un.string()), sku: Un.allowNull(Un.string()), "@type": Un.string() }), Kn = Un.objectWithFields({ "@context": Un.string(), "@type": Un.string(), item: jn }), Qn = Un.objectWithFields({ "@context": Un.string(), "@type": Un.string(), itemListElement: Un.array(), totalPrice: Un.allowNull(Un.string()) });
            function Xn(e3) {
              var t3 = qn(e3, jn);
              if (t3 == null) return null;
              var n4 = typeof t3.productID == "string" ? t3.productID : null, r4 = typeof t3.sku == "string" ? t3.sku : null, o3 = t3.offers, a5 = null, i3 = null;
              o3 != null && (a5 = er(o3.price), i3 = o3.priceCurrency);
              var l3 = typeof t3.additionalType == "string" && zn.includes(t3.additionalType) ? t3.additionalType : null, s3 = typeof t3.order_id == "string" ? t3.order_id : null, u3 = [n4, r4], c3 = {};
              return (u3 = Hn(u3, function(e4) {
                return e4 != null;
              })).length && (c3.content_ids = u3), i3 != null && (c3.currency = i3), a5 != null && (c3.value = a5), l3 != null && (c3.content_type = l3), s3 != null && (c3.order_id = s3), [c3];
            }
            function Yn(e3) {
              var t3 = qn(e3, Kn);
              return t3 == null ? null : Zn([t3.item]);
            }
            function Jn(e3) {
              var t3 = qn(e3, Qn);
              if (t3 == null) return null;
              var n4 = typeof t3.totalPrice == "string" ? t3.totalPrice : null;
              n4 = er(n4);
              var r4 = Zn(t3.itemListElement), o3 = null;
              return r4 != null && r4.length > 0 && (o3 = Gn(r4, function(e4, t4) {
                var n5 = t4.value;
                if (n5 == null) return e4;
                try {
                  var r5 = parseFloat(n5);
                  return e4 == null ? r5 : e4 + r5;
                } catch (t5) {
                  return e4;
                }
              }, null, true)), r4 = [{ value: n4 }, { value: o3 != null ? o3.toString() : null }].concat(r4);
            }
            function Zn(e3) {
              var t3 = [];
              return Vn(e3, function(n4) {
                if (e3 != null) {
                  var r4 = typeof n4["@type"] == "string" ? n4["@type"] : null;
                  if (r4 !== null) {
                    var o3 = null;
                    switch (r4) {
                      case "Product":
                        o3 = Xn(n4);
                        break;
                      case "ItemList":
                        o3 = Jn(n4);
                        break;
                      case "ListItem":
                        o3 = Yn(n4);
                    }
                    o3 != null && (t3 = t3.concat(o3));
                  }
                }
              }), t3 = Hn(t3, function(e4) {
                return e4 != null;
              }), Vn(t3, function(e4) {
                Vn(Object.keys(e4), function(t4) {
                  var n4 = e4[t4];
                  Array.isArray(n4) && n4.length > 0 || typeof n4 == "string" && n4 !== "" || delete e4[t4];
                });
              }), t3 = Hn(t3, function(e4) {
                return Object.keys(e4).length > 0;
              });
            }
            function er(e3) {
              if (e3 == null) return null;
              var t3 = e3.replace(/\\u[\dA-F]{4}/gi, function(e4) {
                var t4 = e4.replace(/\\u/g, ""), n5 = parseInt(t4, 16);
                return String.fromCharCode(n5);
              });
              if (t3 = (function(e4) {
                var t4 = e4;
                if (t4.length >= 3) {
                  var n5 = t4.substring(t4.length - 3);
                  if (/((\.)(\d)(0)|(\,)(0)(0))/.test(n5)) {
                    var r4 = n5.charAt(0), o3 = n5.charAt(1), a5 = n5.charAt(2);
                    o3 !== "0" && (r4 += o3), a5 !== "0" && (r4 += a5), r4.length === 1 && (r4 = ""), t4 = t4.substring(0, t4.length - 3) + r4;
                  }
                }
                return t4;
              })(t3 = (t3 = (t3 = t3.replace(/[^\d,\.]/g, "")).replace(/(\.){2,}/g, "")).replace(/(\,){2,}/g, "")), !tr(t3)) return null;
              var n4 = (function(e4) {
                var t4 = e4, n5 = (function(e5) {
                  var t5 = e5.replace(/\,/g, "");
                  return rr(t5 = nr(t5), false);
                })(t4), r4 = (function(e5) {
                  var t5 = e5.replace(/\./g, "");
                  return rr(t5 = nr(t5 = t5.replace(/\,/g, ".")), true);
                })(t4);
                if (n5 == null || r4 == null) return n5 != null ? n5 : r4 != null ? r4 : null;
                var o3 = r4.length;
                return o3 > 0 && r4.charAt(o3 - 1) !== "0" && (o3 -= 1), n5.length >= o3 ? n5 : r4;
              })(t3);
              return n4 == null ? null : tr(t3 = n4) ? t3 : null;
            }
            function tr(e3) {
              return /\d/.test(e3);
            }
            function nr(e3) {
              var t3 = e3, n4 = t3.indexOf(".");
              return n4 < 0 ? t3 : t3 = t3.substring(0, n4 + 1) + t3.substring(n4 + 1).replace(/\./g, "");
            }
            function rr(e3, t3) {
              try {
                var n4 = parseFloat(e3);
                if (typeof (o3 = n4) != "number" || Number.isNaN(o3)) return null;
                var r4 = t3 ? 3 : 2;
                return parseFloat(n4.toFixed(r4)).toString();
              } catch (e4) {
                return null;
              }
              var o3;
            }
            var or = { genCustomData: Zn, reduceCustomData: function(t3) {
              if (t3.length === 0) return {};
              var e3 = Gn(t3, function(e4, t4) {
                return Vn(Object.keys(t4), function(n4) {
                  var r4 = t4[n4], o3 = e4[n4];
                  if (o3 == null) e4[n4] = r4;
                  else if (Array.isArray(o3)) {
                    var a5 = Array.isArray(r4) ? r4 : [r4];
                    e4[n4] = o3.concat(a5);
                  }
                }), e4;
              }, {});
              return Vn(Object.keys(e3), function(t4) {
                e3[t4], e3[t4] == null && delete e3[t4];
              }), e3;
            }, getProductData: Xn, getItemListData: Jn, getListItemData: Yn, genNormalizePrice: er }, ar = function(t3, n4) {
              var e3 = t3.id, r4 = t3.tagName, o3 = u2(t3), a5 = r4.toLowerCase(), i3 = t3.className, l3 = t3.querySelectorAll(Ge).length, s3 = null;
              t3.tagName === "A" && t3 instanceof HTMLAnchorElement && t3.href ? s3 = t3.href : n4 != null && n4 instanceof HTMLFormElement && n4.action && (s3 = n4.action), typeof s3 != "string" && (s3 = "");
              var c3 = { classList: i3, destination: s3, id: e3, imageUrl: Xe(t3), innerText: o3 || "", numChildButtons: l3, tag: a5, type: t3.getAttribute("type") };
              return (t3 instanceof HTMLInputElement || t3 instanceof HTMLSelectElement || t3 instanceof HTMLTextAreaElement || t3 instanceof HTMLButtonElement) && (c3.name = t3.name, c3.value = t3.value), t3 instanceof HTMLAnchorElement && (c3.name = t3.name), c3;
            }, ir = function() {
              var e3 = t2.querySelector("title");
              return { title: We(e3 && e3.text, 500) };
            }, lr = function(t3, n4) {
              var e3 = t3, r4 = t3.matches || e3.matchesSelector || e3.mozMatchesSelector || e3.msMatchesSelector || e3.oMatchesSelector || e3.webkitMatchesSelector || null;
              return r4 !== null && r4.call(t3, n4);
            }, sr = function(t3) {
              if (t3 instanceof HTMLInputElement) return t3.form;
              if (lr(t3, je)) return null;
              for (var e3 = I2(t3); e3.nodeName !== "FORM"; ) {
                var n4 = I2(e3.parentElement);
                if (n4 == null) return null;
                e3 = n4;
              }
              return e3;
            }, ur = function(t3) {
              return Ve(t3).substring(0, 200);
            }, cr = function(n4) {
              if (e2.FacebookIWL != null && e2.FacebookIWL.getIWLRoot != null && typeof e2.FacebookIWL.getIWLRoot == "function") {
                var t3 = e2.FacebookIWL.getIWLRoot();
                return t3 && t3.contains(n4);
              }
              return false;
            }, dr = "Outbound", mr = "Download", pr = [".pdf", ".docx", ".doc", ".txt", ".jpg", ".jpeg", ".png", ".gif", ".mp3", ".wav", ".ogg", ".zip", ".rar", ".7z", ".exe", ".msi", ".xlsx", ".xls", ".pptx", ".ppt"], _r = function(n4) {
              var t3 = [], r4 = e2.location.hostname, o3 = n4.getAttribute("href");
              return o3 !== null && o3 !== "" && typeof o3 == "string" && (o3.startsWith("http://") || o3.startsWith("https://")) && (new URL(o3).host !== r4 && t3.push(dr), pr.some(function(e3) {
                return o3.endsWith(e3);
              }) && t3.push(mr)), t3;
            }, fr = (0, $t.filter)(Ge.split(He), function(e3) {
              return e3 !== "a";
            }).join(He), gr = ["button", "input[type='button']", "input[type='image']", "input[type='submit']", "a[href]", "[role*=button]"].join(He);
            function hr(e3, t3) {
              for (var n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = arguments.length > 3 && arguments[3] !== void 0 && arguments[3], o3 = arguments.length > 4 ? arguments[4] : void 0, a5 = arguments.length > 5 && arguments[5] !== void 0 && arguments[5], i3 = arguments.length > 6 && arguments[6] !== void 0 && arguments[6], l3 = e3, s3 = null; l3 != null; ) {
                var u3 = st(l3, null, o3, i3), c3 = r4 && u3 === "no_content" || a5 && u3 === "height" && lt(l3) && !lr(l3, gr);
                if (u3 != null && !c3) break;
                if (c3) {
                  var d3 = l3.parentNode;
                  l3 = n4 && d3 != null && d3.nodeType === 11 ? I2(d3.host) : I2(d3);
                } else {
                  if (lr(l3, t3 ? Ge : fr)) return { button: l3, linkFallback: s3 };
                  if (s3 == null && lr(l3, ze)) {
                    var m3 = _r(l3);
                    m3 != null && m3.length > 0 && (s3 = l3);
                  }
                  var p3 = l3.parentNode;
                  l3 = n4 && p3 != null && p3.nodeType === 11 ? I2(p3.host) : I2(p3);
                }
              }
              return { button: null, linkFallback: s3 };
            }
            var yr = function(t3, n4) {
              return hr(t3, n4, arguments.length > 2 && arguments[2] !== void 0 && arguments[2]).button;
            }, Cr = 50;
            function br(e3, t3) {
              for (var n4 = { bareAnchor: false, height: false, noContent: false, walkHalted: false }, r4 = !t3, o3 = true, a5 = true, i3 = true, l3 = e3, s3 = 0; l3 != null && s3 < Cr && (r4 || o3 || a5 || i3); ) {
                s3++;
                var u3 = st(l3);
                if (u3 === "absent" || u3 === "body") break;
                var c3 = u3 == null, d3 = void 0, m3 = void 0;
                c3 ? (d3 = true, m3 = true) : u3 === "no_content" ? (d3 = true, m3 = false) : (d3 = false, m3 = st(l3, "height") == null);
                var p3 = (o3 || a5 || i3) && lr(l3, t3 ? Ge : fr);
                r4 && (c3 ? lr(l3, Ge) && (n4.bareAnchor = true, r4 = false) : r4 = false), o3 && (d3 ? p3 && (n4.noContent = true, o3 = false) : o3 = false), a5 && (m3 ? p3 && (n4.height = true, a5 = false) : a5 = false), i3 && c3 && p3 && (n4.walkHalted = true, i3 = false), l3 = I2(l3.parentNode);
              }
              return n4;
            }
            var vr = 32, Sr = 10, Rr = 9, Lr = 13, Er = 160, kr = 8192, Ir = 8202, Tr = 8239, Dr = 8287, xr = 12288;
            function $r(e3) {
              return /^[0-9A-Fa-f]$/.test(e3);
            }
            function Pr(e3) {
              return e3 >= "0" && e3 <= "9";
            }
            function Nr(e3) {
              return ",:[]/{}()\n+".includes(e3);
            }
            function Mr(e3) {
              return e3 >= "a" && e3 <= "z" || e3 >= "A" && e3 <= "Z" || e3 === "_" || e3 === "$";
            }
            function wr(e3) {
              return e3 >= "a" && e3 <= "z" || e3 >= "A" && e3 <= "Z" || e3 === "_" || e3 === "$" || e3 >= "0" && e3 <= "9";
            }
            var Ar = /^(http|https|ftp|mailto|file|data|irc):\/\/$/, Fr = /^[A-Za-z0-9-._~:/?#@!$&\'()*+;=]$/;
            function Or(e3) {
              return ",[]/{}\n+".includes(e3);
            }
            function Br(e3) {
              return Hr(e3) || Wr.test(e3);
            }
            var Wr = /^[[{\w-]$/;
            function qr(e3, t3) {
              var n4 = e3.charCodeAt(t3);
              return n4 === vr || n4 === Sr || n4 === Rr || n4 === Lr;
            }
            function Ur(e3, t3) {
              var n4 = e3.charCodeAt(t3);
              return n4 === vr || n4 === Rr || n4 === Lr;
            }
            function Vr(e3, t3) {
              var n4 = e3.charCodeAt(t3);
              return n4 === Er || n4 >= kr && n4 <= Ir || n4 === Tr || n4 === Dr || n4 === xr;
            }
            function Hr(e3) {
              return Gr(e3) || jr(e3);
            }
            function Gr(e3) {
              return e3 === '"' || e3 === "\u201C" || e3 === "\u201D";
            }
            function zr(e3) {
              return e3 === '"';
            }
            function jr(e3) {
              return e3 === "'" || e3 === "\u2018" || e3 === "\u2019" || e3 === "`" || e3 === "\xB4";
            }
            function Kr(e3) {
              return e3 === "'";
            }
            function Qr(e3, t3) {
              var n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = e3.lastIndexOf(t3);
              return r4 !== -1 ? e3.substring(0, r4) + (n4 ? "" : e3.substring(r4 + 1)) : e3;
            }
            function Xr(e3, t3) {
              var n4 = e3.length;
              if (!qr(e3, n4 - 1)) return e3 + t3;
              for (; qr(e3, n4 - 1); ) n4--;
              return e3.substring(0, n4) + t3 + e3.substring(n4);
            }
            function Yr(e3, t3, n4) {
              return e3.substring(0, t3) + e3.substring(t3 + n4);
            }
            function Jr(e3, t3) {
              var n4 = typeof Symbol != "undefined" && e3[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e3["@@iterator"];
              if (!n4) {
                if (Array.isArray(e3) || (n4 = (function(e4, t4) {
                  if (e4) {
                    if (typeof e4 == "string") return Zr(e4, t4);
                    var n5 = {}.toString.call(e4).slice(8, -1);
                    return n5 === "Object" && e4.constructor && (n5 = e4.constructor.name), n5 === "Map" || n5 === "Set" ? Array.from(e4) : n5 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n5) ? Zr(e4, t4) : void 0;
                  }
                })(e3)) || t3 && e3 && typeof e3.length == "number") {
                  n4 && (e3 = n4);
                  var r4 = 0, o3 = function() {
                  };
                  return { s: o3, n: function() {
                    return r4 >= e3.length ? { done: true } : { done: false, value: e3[r4++] };
                  }, e: function(t4) {
                    throw t4;
                  }, f: o3 };
                }
                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              }
              var a5, i3 = true, l3 = false;
              return { s: function() {
                n4 = n4.call(e3);
              }, n: function() {
                var e4 = n4.next();
                return i3 = e4.done, e4;
              }, e: function(t4) {
                l3 = true, a5 = t4;
              }, f: function() {
                try {
                  i3 || n4.return == null || n4.return();
                } finally {
                  if (l3) throw a5;
                }
              } };
            }
            function Zr(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            var eo = { "\b": "\\b", "\f": "\\f", "\n": "\\n", "\r": "\\r", "	": "\\t" }, to = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "	" };
            function no(e3) {
              var t3 = 0, n4 = "";
              s3(["```", "[```", "{```"]), o3() || (function() {
                throw new Error("Unexpected end of json string at position ".concat(e3.length));
              })(), s3(["```", "```]", "```}"]);
              var r4 = u3(",");
              for (r4 && a5(), Br(e3[t3]) && (function(e4) {
                return /[,\n][ \t\r]*$/.test(e4);
              })(n4) ? (r4 || (n4 = Xr(n4, ",")), (function() {
                for (var e4 = true, t4 = true; t4; ) e4 ? e4 = false : u3(",") || (n4 = Xr(n4, ",")), t4 = o3();
                t4 || (n4 = Qr(n4, ",")), n4 = "[\n".concat(n4, "\n]");
              })()) : r4 && (n4 = Qr(n4, ",")); e3[t3] === "}" || e3[t3] === "]"; ) t3++, a5();
              if (t3 >= e3.length) return n4;
              function o3() {
                a5();
                var r5 = (function() {
                  if (e3[t3] !== "{") return false;
                  n4 += "{", t3++, a5(), c3(",") && a5();
                  for (var r6 = true; t3 < e3.length && e3[t3] !== "}"; ) {
                    if (r6 ? r6 = false : (u3(",") || (n4 = Xr(n4, ",")), a5()), m3(), !(p3() || S3(true))) {
                      e3[t3] === "}" || e3[t3] === "{" || e3[t3] === "]" || e3[t3] === "[" || e3[t3] === void 0 ? n4 = Qr(n4, ",") : k3();
                      break;
                    }
                    a5();
                    var i4 = u3(":"), l4 = t3 >= e3.length;
                    i4 || (Br(e3[t3]) || l4 ? n4 = Xr(n4, ":") : I3()), o3() || (i4 || l4 ? n4 += "null" : I3());
                  }
                  return (function() {
                    e3[t3] === "}" ? (n4 += "}", t3++) : n4 = Xr(n4, "}");
                  })(), true;
                })() || (function() {
                  if (e3[t3] === "[") {
                    n4 += "[", t3++, a5(), c3(",") && a5();
                    for (var r6 = true; t3 < e3.length && e3[t3] !== "]"; ) if (r6 ? r6 = false : u3(",") || (n4 = Xr(n4, ",")), m3(), !o3()) {
                      n4 = Qr(n4, ",");
                      break;
                    }
                    return e3[t3] === "]" ? (n4 += "]", t3++) : n4 = Xr(n4, "]"), true;
                  }
                  return false;
                })() || p3() || (function() {
                  var r6 = t3;
                  if (e3[t3] === "-") {
                    if (t3++, L3()) return E3(r6), true;
                    if (!Pr(e3[t3])) return t3 = r6, false;
                  }
                  for (; Pr(e3[t3]); ) t3++;
                  if (e3[t3] === ".") {
                    if (t3++, L3()) return E3(r6), true;
                    if (!Pr(e3[t3])) return t3 = r6, false;
                    for (; Pr(e3[t3]); ) t3++;
                  }
                  if (e3[t3] === "e" || e3[t3] === "E") {
                    if (t3++, e3[t3] !== "-" && e3[t3] !== "+" || t3++, L3()) return E3(r6), true;
                    if (!Pr(e3[t3])) return t3 = r6, false;
                    for (; Pr(e3[t3]); ) t3++;
                  }
                  if (!L3()) return t3 = r6, false;
                  if (t3 > r6) {
                    var o4 = e3.slice(r6, t3), a6 = /^0\d/.test(o4);
                    return n4 += a6 ? '"'.concat(o4, '"') : o4, true;
                  }
                  return false;
                })() || v3("true", "true") || v3("false", "false") || v3("null", "null") || v3("True", "true") || v3("False", "false") || v3("None", "null") || S3(false) || (function() {
                  if (e3[t3] === "/") {
                    var r6 = t3;
                    for (t3++; t3 < e3.length && (e3[t3] !== "/" || e3[t3 - 1] === "\\"); ) t3++;
                    return t3++, n4 += '"'.concat(e3.substring(r6, t3), '"'), true;
                  }
                })();
                return a5(), r5;
              }
              function a5() {
                var e4 = !(arguments.length > 0 && arguments[0] !== void 0) || arguments[0], n5 = t3, r5 = i3(e4);
                do
                  (r5 = l3()) && (r5 = i3(e4));
                while (r5);
                return t3 > n5;
              }
              function i3(r5) {
                for (var o4 = r5 ? qr : Ur, a6 = ""; ; ) if (o4(e3, t3)) a6 += e3[t3], t3++;
                else {
                  if (!Vr(e3, t3)) break;
                  a6 += " ", t3++;
                }
                return a6.length > 0 && (n4 += a6, true);
              }
              function l3() {
                if (e3[t3] === "/" && e3[t3 + 1] === "*") {
                  for (; t3 < e3.length && !ro(e3, t3); ) t3++;
                  return t3 += 2, true;
                }
                if (e3[t3] === "/" && e3[t3 + 1] === "/") {
                  for (; t3 < e3.length && e3[t3] !== "\n"; ) t3++;
                  return true;
                }
                return false;
              }
              function s3(n5) {
                if ((function(n6) {
                  var r5, o4 = Jr(n6);
                  try {
                    for (o4.s(); !(r5 = o4.n()).done; ) {
                      var a6 = r5.value, i4 = t3 + a6.length;
                      if (e3.slice(t3, i4) === a6) return t3 = i4, true;
                    }
                  } catch (e4) {
                    o4.e(e4);
                  } finally {
                    o4.f();
                  }
                  return false;
                })(n5)) {
                  if (Mr(e3[t3])) for (; t3 < e3.length && wr(e3[t3]); ) t3++;
                  return a5(), true;
                }
                return false;
              }
              function u3(r5) {
                return e3[t3] === r5 && (n4 += e3[t3], t3++, true);
              }
              function c3(n5) {
                return e3[t3] === n5 && (t3++, true);
              }
              function d3() {
                return c3("\\");
              }
              function m3() {
                return a5(), e3[t3] === "." && e3[t3 + 1] === "." && e3[t3 + 2] === "." && (t3 += 3, a5(), c3(","), true);
              }
              function p3() {
                var r5 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], o4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : -1, a6 = e3[t3] === "\\";
                if (a6 && (t3++, a6 = true), !Hr(e3[t3])) return false;
                var i4 = zr(e3[t3]) ? zr : Kr(e3[t3]) ? Kr : jr(e3[t3]) ? jr : Gr, l4 = t3, s4 = n4.length, u4 = '"';
                for (t3++; ; ) {
                  var c4 = { str: u4, stopAtDelimiter: r5, iBefore: l4, oBefore: s4, stopAtIndex: o4, isEndQuote: i4 }, m4 = _3(c4);
                  if (m4 !== null) return m4;
                  var p4 = f3(c4);
                  if (p4 !== null) return p4;
                  var b4 = g3(c4);
                  if (b4 !== null) {
                    if (b4.shouldContinue) {
                      u4 = b4.str;
                      continue;
                    }
                    return b4.result;
                  }
                  var v4 = h3(c4);
                  if (v4 !== null) return v4;
                  var S4 = y3(u4);
                  u4 = S4 !== null ? S4 : C3(u4), a6 && d3();
                }
              }
              function _3(r5) {
                if (t3 >= e3.length) {
                  var o4 = r5.str, a6 = r5.stopAtDelimiter, i4 = r5.iBefore, l4 = r5.oBefore, s4 = R3(t3 - 1);
                  if (!a6 && Nr(e3.charAt(s4))) return t3 = i4, n4 = n4.substring(0, l4), p3(true);
                  var u4 = Xr(o4, '"');
                  return n4 += u4, true;
                }
                return null;
              }
              function f3(e4) {
                if (t3 === e4.stopAtIndex) {
                  var r5 = Xr(e4.str, '"');
                  return n4 += r5, true;
                }
                return null;
              }
              function g3(r5) {
                if (r5.isEndQuote(e3[t3])) {
                  var o4 = r5.str, i4 = r5.stopAtDelimiter, l4 = r5.iBefore, s4 = r5.oBefore, u4 = t3, c4 = o4.length, d4 = o4 + '"';
                  if (t3++, n4 += d4, a5(false), i4 || t3 >= e3.length || Nr(e3[t3]) || Hr(e3[t3]) || Pr(e3[t3])) return b3(), { result: true, shouldContinue: false };
                  var m4 = R3(u4 - 1), _4 = e3.charAt(m4);
                  return _4 === "," ? (t3 = l4, n4 = n4.substring(0, s4), { result: p3(false, m4), shouldContinue: false }) : Nr(_4) ? (t3 = l4, n4 = n4.substring(0, s4), { result: p3(true), shouldContinue: false }) : (n4 = n4.substring(0, s4), t3 = u4 + 1, { str: "".concat(d4.substring(0, c4), "\\").concat(d4.substring(c4)), shouldContinue: true });
                }
                return null;
              }
              function h3(r5) {
                if (r5.stopAtDelimiter && Or(e3[t3])) {
                  var o4 = r5.iBefore, a6 = r5.str;
                  if (e3[t3 - 1] === ":" && Ar.test(e3.substring(o4 + 1, t3 + 2))) for (; t3 < e3.length && Fr.test(e3[t3]); ) a6 += e3[t3], t3++;
                  var i4 = Xr(a6, '"');
                  return n4 += i4, b3(), true;
                }
                return null;
              }
              function y3(n5) {
                if (e3[t3] === "\\") {
                  var r5 = e3.charAt(t3 + 1);
                  if (to[r5] !== void 0) n5 += e3.slice(t3, t3 + 2), t3 += 2;
                  else if (r5 === "u") {
                    for (var o4 = 2; o4 < 6 && $r(e3[t3 + o4]); ) o4++;
                    o4 === 6 ? (n5 += e3.slice(t3, t3 + 6), t3 += 6) : t3 + o4 >= e3.length ? t3 = e3.length : (function() {
                      var n6 = e3.slice(t3, t3 + 6);
                      throw new Error('Invalid unicode character "'.concat(n6, '" at position ').concat(t3));
                    })();
                  } else n5 += r5, t3 += 2;
                  return n5;
                }
                return null;
              }
              function C3(n5) {
                var r5, o4 = e3.charAt(t3);
                return o4 === '"' && e3[t3 - 1] !== "\\" ? (n5 += "\\".concat(o4), t3++) : (r5 = o4) === "\n" || r5 === "\r" || r5 === "	" || r5 === "\b" || r5 === "\f" ? (n5 += eo[o4], t3++) : (o4 >= " " || (function(e4) {
                  throw new Error("Invalid character ".concat(JSON.stringify(e4), " at position ").concat(t3));
                })(o4), n5 += o4, t3++), n5;
              }
              function b3() {
                var r5 = false;
                for (a5(); e3[t3] === "+"; ) {
                  r5 = true, t3++, a5();
                  var o4 = (n4 = Qr(n4, '"', true)).length, i4 = p3();
                  n4 = i4 ? Yr(n4, o4, 1) : Xr(n4, '"');
                }
                return r5;
              }
              function v3(r5, o4) {
                return e3.slice(t3, t3 + r5.length) === r5 && (n4 += o4, t3 += r5.length, true);
              }
              function S3(r5) {
                var a6 = t3;
                if (Mr(e3[t3])) {
                  for (; t3 < e3.length && wr(e3[t3]); ) t3++;
                  for (var i4 = t3; qr(e3, i4); ) i4++;
                  if (e3[i4] === "(") return t3 = i4 + 1, o3(), e3[t3] === ")" && (t3++, e3[t3] === ";" && t3++), true;
                }
                if ((function(n5, r6) {
                  for (; t3 < e3.length && !Or(e3[t3]) && !Hr(e3[t3]) && (!r6 || e3[t3] !== ":"); ) t3++;
                  if (e3[t3 - 1] === ":" && Ar.test(e3.substring(n5, t3 + 2))) for (; t3 < e3.length && Fr.test(e3[t3]); ) t3++;
                })(a6, r5), t3 > a6) {
                  for (; qr(e3, t3 - 1) && t3 > 0; ) t3--;
                  var l4 = e3.slice(a6, t3);
                  return n4 += l4 === "undefined" ? "null" : JSON.stringify(l4), e3[t3] === '"' && t3++, true;
                }
              }
              function R3(t4) {
                for (var n5 = t4; n5 > 0 && qr(e3, n5); ) n5--;
                return n5;
              }
              function L3() {
                return t3 >= e3.length || Nr(e3[t3]) || qr(e3, t3);
              }
              function E3(r5) {
                n4 += "".concat(e3.slice(r5, t3), "0");
              }
              function k3() {
                throw new Error("Object key expected at position ".concat(t3));
              }
              function I3() {
                throw new Error("Colon expected at position ".concat(t3));
              }
              (function() {
                throw new Error("Unexpected character ".concat(JSON.stringify(e3[t3]), " at position ").concat(t3));
              })();
            }
            function ro(e3, t3) {
              return e3[t3] === "*" && e3[t3 + 1] === "/";
            }
            function oo(e3) {
              return oo = typeof Symbol == "function" && G(typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e4) {
                return G(e4);
              } : function(e4) {
                return e4 && typeof Symbol == "function" && e4.constructor === Symbol && e4 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : G(e4);
              }, oo(e3);
            }
            function ao(e3) {
              return (function(e4) {
                if (Array.isArray(e4)) return io(e4);
              })(e3) || (function(e4) {
                if (typeof Symbol != "undefined" && e4[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] != null || e4["@@iterator"] != null) return Array.from(e4);
              })(e3) || (function(e4, t3) {
                if (e4) {
                  if (typeof e4 == "string") return io(e4, t3);
                  var n4 = {}.toString.call(e4).slice(8, -1);
                  return n4 === "Object" && e4.constructor && (n4 = e4.constructor.name), n4 === "Map" || n4 === "Set" ? Array.from(e4) : n4 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n4) ? io(e4, t3) : void 0;
                }
              })(e3) || (function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })();
            }
            function io(e3, t3) {
              (t3 == null || t3 > e3.length) && (t3 = e3.length);
              for (var n4 = 0, r4 = Array(t3); n4 < t3; n4++) r4[n4] = e3[n4];
              return r4;
            }
            function lo(e3, t3) {
              var n4 = Object.keys(e3);
              if (Object.getOwnPropertySymbols) {
                var r4 = Object.getOwnPropertySymbols(e3);
                t3 && (r4 = r4.filter(function(t4) {
                  return Object.getOwnPropertyDescriptor(e3, t4).enumerable;
                })), n4.push.apply(n4, r4);
              }
              return n4;
            }
            function so(e3) {
              for (var t3 = 1; t3 < arguments.length; t3++) {
                var n4 = arguments[t3] != null ? arguments[t3] : {};
                t3 % 2 ? lo(Object(n4), true).forEach(function(t4) {
                  uo(e3, t4, n4[t4]);
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e3, Object.getOwnPropertyDescriptors(n4)) : lo(Object(n4)).forEach(function(t4) {
                  Object.defineProperty(e3, t4, Object.getOwnPropertyDescriptor(n4, t4));
                });
              }
              return e3;
            }
            function uo(e3, t3, n4) {
              return (t3 = (function(e4) {
                var t4 = (function(e5, t5) {
                  if (oo(e5) != "object" || !e5) return e5;
                  var n5 = e5[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
                  if (n5 !== void 0) {
                    var r4 = n5.call(e5, t5 || "default");
                    if (oo(r4) != "object") return r4;
                    throw new TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return (t5 === "string" ? String : Number)(e5);
                })(e4, "string");
                return oo(t4) == "symbol" ? t4 : t4 + "";
              })(t3)) in e3 ? Object.defineProperty(e3, t3, { value: n4, enumerable: true, configurable: true, writable: true }) : e3[t3] = n4, e3;
            }
            var co = $t.each, mo = $t.filter, po = $t.FBSet, _o = 500, fo = 12e4, go = ["og:image"], ho = [{ property: "image", type: "Product" }], yo = ["gtin", "gtin8", "gtin12", "gtin13", "gtin14", "isbn"], Co = ["product", "https://schema.org/product", "http://schema.org/product"], bo = ["offer", "https://schema.org/offer", "http://schema.org/offer"], vo = ["aggregateoffer", "https://schema.org/aggregateoffer", "http://schema.org/aggregateoffer"], So = ["aggregaterating", "https://schema.org/aggregaterating", "http://schema.org/aggregaterating"], Ro = ["brand", "https://schema.org/brand", "http://schema.org/brand"], Lo = ["mpn"], Eo = ["name"], ko = ["description"], Io = ["aggregaterating"], To = ["availability"], Do = ["price", "lowprice"], xo = ["pricecurrency"], $o = ["sku", "productid", "@id"], Po = ["offers", "offer"], No = ["pricespecification"], Mo = ["url"], wo = ["itemcondition"], Ao = ["keywords"], Fo = ["category"], Oo = ["brand"], Bo = ["name", "description", "ids", "aggregate_rating", "item_condition", "keywords", "category", "brand"];
            function Wo(e3) {
              return e3.replace(/<[^>]+>/g, "");
            }
            function qo(e3) {
              var t3 = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'" };
              return e3.replace(/&(amp|lt|gt|quot|#39|apos);/g, function(e4) {
                var n4;
                return (n4 = t3[e4]) !== null && n4 !== void 0 ? n4 : e4;
              }).replace(/&#x([0-9a-fA-F]+);/g, function(e4, t4) {
                return String.fromCharCode(parseInt(t4, 16));
              }).replace(/&#(\d+);/g, function(e4, t4) {
                return String.fromCharCode(parseInt(t4, 10));
              });
            }
            function Uo(e3) {
              return e3.replace(/\s+/g, " ").trim();
            }
            function Vo(e3) {
              if (e3 == null || typeof e3 != "string") return null;
              var t3 = Uo(qo(Wo(e3)));
              return t3 === "" ? null : t3;
            }
            function Ho(e3, t3) {
              return ho.some(function(n4) {
                return (e3 === "https://schema.org/".concat(n4.type) || e3 === "http://schema.org/".concat(n4.type)) && n4.property === t3;
              });
            }
            function Go(e3) {
              return Object.keys(e3).length === 0;
            }
            function zo(e3) {
              for (var t3 = { automaticParameters: {}, productID: null, productUrl: null, productContents: [], productUrls: [] }, n4 = 0; n4 < e3.length; n4++) {
                var r4 = e3[n4];
                if (t3.automaticParameters = jo(t3.automaticParameters, r4.automaticParameters), t3.productContents = Ko(t3.productContents, r4.productContents), r4.productUrls != null) for (var o3 = 0; o3 < r4.productUrls.length; o3++) {
                  var a5 = r4.productUrls[o3];
                  t3.productUrls.includes(a5) || t3.productUrls.push(a5);
                }
                r4.productID != null && t3.productID == null && (t3.productID = r4.productID), r4.productUrl != null && t3.productUrl == null && (t3.productUrl = r4.productUrl);
              }
              return t3;
            }
            function jo(e3, t3) {
              return t3.currency != null && (e3.currency = t3.currency), t3.contents != null && Array.isArray(t3.contents) && (e3.contents == null ? e3.contents = t3.contents : e3.contents = e3.contents.concat(t3.contents)), e3;
            }
            function Ko(e3, t3) {
              return e3 == null ? t3 || [] : t3 == null ? e3 || [] : e3.concat(t3);
            }
            function Qo(e3, t3) {
              var n4 = e3.getAttribute(t3);
              return n4 == null || typeof n4 != "string" ? "" : n4;
            }
            function Xo(e3, t3, n4) {
              return !n4.has(e3) && !!t3.contains(e3) && (function(e4, t4) {
                for (var n5 = e4.parentElement; n5 != null; ) {
                  if (n5.hasAttribute("itemscope")) {
                    var r4 = n5.getAttribute("itemtype");
                    if (typeof r4 == "string" && Co.includes(r4.toLowerCase())) return n5;
                  }
                  if (n5 === t4) return t4;
                  n5 = n5.parentElement;
                }
                return t4;
              })(e3, t3) === t3;
            }
            function Yo(e3) {
              for (var t3 = e3.querySelectorAll("[itemprop]"), n4 = [], r4 = 0; r4 < t3.length; r4++) {
                for (var o3 = t3[r4], a5 = o3.parentElement; a5 != null && a5 !== e3 && !a5.hasAttribute("itemscope"); ) a5 = a5.parentElement;
                a5 === e3 && n4.push(o3);
              }
              return n4;
            }
            function Jo() {
              var e3 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], n4 = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], r4 = t2.querySelectorAll("[itemscope]");
              if (r4.length === 0) return { automaticParameters: {}, allProductContents: [] };
              var o3 = mo(r4, function(e4) {
                return Co.includes(Qo(e4, "itemtype").toLowerCase());
              });
              if (o3.length === 0) return { automaticParameters: {}, allProductContents: [] };
              var a5 = {}, i3 = [];
              return o3.forEach(function(t3) {
                var r5 = (function(e4) {
                  var t4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], n5 = null, r6 = null, o4 = null, a6 = null, i4 = [{ itempropsLowerCase: ["price"], property: "item_price", apply: function(t5) {
                    return pa(t5);
                  }, getDefault: function() {
                    return null;
                  }, setDefault: function(t5) {
                  } }, { itempropsLowerCase: ["availability"], property: "availability", apply: function(t5) {
                    return Ra(t5);
                  }, getDefault: function() {
                    return null;
                  }, setDefault: function(t5) {
                  } }, { itempropsLowerCase: ["mpn"], property: "mpn", apply: function(t5) {
                    return t5;
                  }, getDefault: function() {
                    return r6;
                  }, setDefault: function(t5) {
                    r6 = t5;
                  } }, { itempropsLowerCase: yo, property: "gtin", apply: function(t5) {
                    return t5;
                  }, getDefault: function() {
                    return o4;
                  }, setDefault: function(t5) {
                    o4 = t5;
                  } }, { itempropsLowerCase: ["productid", "sku", "product_id"], property: "id", apply: function(t5) {
                    return t5;
                  }, getDefault: function() {
                    return n5;
                  }, setDefault: function(t5) {
                    n5 = t5;
                  } }, { itempropsLowerCase: ["pricecurrency"], property: "currency", apply: function(t5) {
                    return null;
                  }, getDefault: function() {
                    return a6;
                  }, setDefault: function(t5) {
                    a6 = t5;
                  } }], l3 = {};
                  if (arguments.length > 1 && arguments[1] !== void 0 && arguments[1]) {
                    Yo(e4).forEach(function(e5) {
                      var t5 = e5.getAttribute("itemprop");
                      if (typeof t5 == "string" && t5 !== "") {
                        var n6 = d2(e5);
                        n6 != null && n6 !== "" && i4.forEach(function(e6) {
                          var r7 = e6.setDefault, o5 = e6.itempropsLowerCase;
                          (0, e6.getDefault)() == null && o5.includes(t5.toLowerCase()) && r7(n6);
                        });
                      }
                    });
                    var s3 = mo(e4.querySelectorAll("[itemscope]"), function(e5) {
                      return bo.includes(Qo(e5, "itemtype").toLowerCase());
                    }), u3 = [];
                    s3.forEach(function(e5) {
                      var t5 = {};
                      Yo(e5).forEach(function(e6) {
                        var n6 = e6.getAttribute("itemprop");
                        if (typeof n6 == "string" && n6 !== "") {
                          var r7 = d2(e6);
                          r7 != null && r7 !== "" && i4.forEach(function(e7) {
                            var o5 = e7.apply, a7 = e7.property;
                            if (e7.itempropsLowerCase.includes(n6.toLowerCase())) {
                              var i5 = o5(r7);
                              ya(t5, a7, i5);
                            }
                          });
                        }
                      }), u3.push(t5);
                    }), u3.forEach(function(e5) {
                      ya(e5, "mpn", e5.mpn ? e5.mpn : r6), ya(e5, "gtin", e5.gtin ? e5.gtin : o4), ya(e5, "id", e5.id ? e5.id : n5);
                    }), da(l3 = { currency: a6 }, true, u3);
                  }
                  var c3 = {};
                  if (t4) for (var m3 = e4.querySelectorAll("[itemscope]"), p3 = [e4].concat(ao(m3)), _3 = new po(), f3 = p3.length - 1; f3 >= 0; f3--) {
                    var g3 = p3[f3], h3 = g3.getAttribute("itemtype");
                    if (typeof h3 == "string" && h3 !== "" && (g3 === e4 || !Co.includes(h3.toLowerCase()))) for (var y3 = Yo(g3), C3 = 0; C3 < y3.length; C3++) {
                      var b3 = y3[C3];
                      if (Xo(b3, e4, _3)) {
                        _3.add(b3);
                        var v3 = b3.getAttribute("itemprop");
                        if (typeof v3 == "string" && v3 !== "") {
                          var S3 = d2(b3);
                          S3 != null && S3 !== "" && ea(c3, h3, v3, S3);
                        }
                      }
                    }
                  }
                  return { automaticParameters: l3, productContentData: c3 };
                })(t3, e3, n4);
                a5 = jo(a5, r5.automaticParameters), n4 && i3.push(r5.productContentData);
              }), { automaticParameters: a5, allProductContents: i3 };
            }
            function Zo() {
              var e3 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = t2.querySelectorAll("[itemscope]"), o3 = [], a5 = (function(e4) {
                for (var t3 = new po(), n5 = 0; n5 < e4.length; n5++) t3.add(e4[n5]);
                return t3;
              })(r4), i3 = {}, l3 = {}, s3 = { automaticParameters: {}, productID: null, productUrl: null, productContents: [] }, u3 = e3 || n4 ? Jo(e3, n4) : { automaticParameters: {}, allProductContents: [] }, c3 = u3.automaticParameters, m3 = u3.allProductContents, p3 = (function(e4) {
                for (var t3 = e4.scopes, n5 = e4.seenProperties, r5 = e4.scopeSchemas, o4 = e4.productMetadata, a6 = e4.contentData, i4 = e4.includeAutomaticParameters, l4 = e4.productContentData, s4 = e4.includeProductContent, u4 = null, c4 = null, m4 = t3.length - 1; m4 >= 0; m4--) {
                  var p4 = t3[m4], _4 = p4.getAttribute("itemtype");
                  if (typeof _4 == "string" && _4 !== "") {
                    for (var f3 = {}, g3 = p4.querySelectorAll("[itemprop]"), h3 = 0; h3 < g3.length; h3++) {
                      var y3 = g3[h3];
                      if (!n5.has(y3)) {
                        n5.add(y3);
                        var C3 = y3.getAttribute("itemprop");
                        if (typeof C3 == "string" && C3 !== "") {
                          var b3 = d2(y3);
                          if (b3 != null && b3 !== "") {
                            var v3 = f3[C3];
                            v3 != null && Ho(_4, C3) ? Array.isArray(v3) ? f3[C3].push(b3) : f3[C3] = [v3, b3] : (o4.productID == null && (C3.toLowerCase() === "productid" ? u4 = b3 : C3.toLowerCase() === "sku" && (c4 = b3)), o4.productUrl == null && C3 === "url" && (o4.productUrl = b3), i4 && ta(a6, o4, C3, b3), s4 && ea(l4, _4, C3, b3), f3[C3] = b3);
                          }
                        }
                      }
                    }
                    r5.unshift({ schema: { dimensions: { h: p4.clientHeight, w: p4.clientWidth }, properties: f3, subscopes: [], type: _4 }, scope: p4 });
                  }
                }
                return { localProductID: u4, SKU: c4 };
              })({ scopes: r4, seenProperties: a5, scopeSchemas: o3, productMetadata: s3, contentData: i3, includeAutomaticParameters: e3, productContentData: l3, includeProductContent: n4 });
              (function(e4, t3, n5) {
                t3 != null ? e4.productID = t3 : n5 != null && (e4.productID = n5);
              })(s3, p3.localProductID, p3.SKU), c3.contents == null && (c3.contents = []), c3.contents.push(i3), da(s3.automaticParameters, e3, c3.contents), ma(s3.productContents, n4, [].concat(ao(m3), [l3]));
              var _3 = (function(e4) {
                for (var t3 = [], n5 = [], r5 = 0; r5 < e4.length; r5++) {
                  for (var o4 = e4[r5], a6 = o4.scope, i4 = o4.schema, l4 = n5.length - 1; l4 >= 0; l4--) {
                    if (n5[l4].scope.contains(a6)) {
                      n5[l4].schema.subscopes.push(i4);
                      break;
                    }
                    n5.pop();
                  }
                  n5.length === 0 && t3.push(i4), n5.push({ schema: i4, scope: a6 });
                }
                return t3;
              })(o3);
              return { extractedProperties: _3, productMetadata: s3 };
            }
            function ea(e3, t3, n4, r4) {
              var o3, a5 = n4.toLowerCase();
              a5 !== "productid" && a5 !== "sku" || (e3.ids == null ? e3.ids = [r4] : e3.ids.includes(r4) || e3.ids.push(r4)), Co.includes(t3.toLowerCase()) && a5 === "name" && (e3.name = r4), Co.includes(t3.toLowerCase()) && a5 === "description" && (e3.description = (o3 = Vo(r4)) !== null && o3 !== void 0 ? o3 : r4), So.includes(t3.toLowerCase()) && (e3.aggregate_rating == null && (e3.aggregate_rating = {}), a5 === "ratingvalue" ? e3.aggregate_rating.ratingValue = r4 : a5 === "ratingcount" ? e3.aggregate_rating.ratingCount = r4 : a5 === "reviewcount" ? e3.aggregate_rating.reviewCount = r4 : a5 === "bestrating" ? e3.aggregate_rating.bestRating = r4 : a5 === "worstrating" && (e3.aggregate_rating.worstRating = r4)), bo.includes(t3.toLowerCase()) && e3.item_condition == null && n4 === "itemCondition" && ya(e3, "item_condition", Ra(r4)), Co.includes(t3.toLowerCase()) && e3.keywords == null && n4 === "keywords" && (e3.keywords = r4), Ro.includes(t3.toLowerCase()) && e3.brand == null && n4 === "name" && (e3.brand = r4), Co.includes(t3.toLowerCase()) && (e3.category == null && n4 === "category" && (e3.category = r4), e3.brand == null && n4 === "brand" && (e3.brand = r4));
            }
            function ta(e3, t3, n4, r4) {
              var o3 = n4.toLowerCase();
              t3.automaticParameters.currency == null && o3 === "pricecurrency" && (t3.automaticParameters.currency = r4), e3.id != null || o3 !== "productid" && o3 !== "sku" || (e3.id = r4), e3.mpn == null && o3 === "mpn" && (e3.mpn = r4), e3.gtin == null && yo.includes(o3) && (e3.gtin = r4), e3.item_price == null && o3 === "price" && ya(e3, "item_price", pa(r4)), e3.availability == null && o3 === "availability" && ya(e3, "availability", Ra(r4));
            }
            function na(e3, t3) {
              if (e3 == null) return { content: [], currency: null };
              var n4 = {}, r4 = (function(e4) {
                var t4 = { price: null, currency: null };
                if (e4 == null) return t4;
                t4.currency = ba(e4, xo), t4.price = pa(ba(e4, Do));
                var n5 = (function(e5) {
                  var t5 = { price: null, currency: null };
                  return e5 == null ? t5 : Array.isArray(e5) ? (e5.length === 0 || co(e5, function(e6) {
                    e6.priceCurrency != null && (t5.currency = ba(e6, xo)), t5.price = (function(e7, t6) {
                      return e7 == null ? t6 : t6 == null ? e7 : e7 > t6 ? t6 : e7;
                    })(pa(ba(e6, Do)), t5.price);
                  }), t5) : (t5.currency = ba(e5, xo), t5.price = pa(ba(e5, Do)), t5);
                })(ba(e4, No));
                return t4.price == null && (t4.price = n5.price), t4.currency == null && (t4.currency = n5.currency), t4;
              })(e3), o3 = ba(e3, Lo, t3.mpn), a5 = ba(e3, yo, t3.gtin);
              ya(n4, "mpn", o3), ya(n4, "gtin", a5), ya(n4, "item_price", r4.price), ya(n4, "availability", Ra(ba(e3, To)));
              var i3 = (function(e4, t4) {
                var n5 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null, r5 = [];
                if (n5 && r5.push(n5), oo(e4) !== "object") return r5;
                var o4 = [];
                return co(Object.keys(e4), function(n6) {
                  t4.includes(n6.toLowerCase()) && Ca(e4[n6]) && o4.push(e4[n6]);
                }), o4.length > 0 ? o4 : r5;
              })(e3, $o, t3.id), l3 = (function(e4, t4) {
                var n5 = [];
                return t4.forEach(function(t5) {
                  if (t5 != null) {
                    var r5 = so({}, e4);
                    r5.id = t5, n5.push(r5);
                  }
                }), n5.length !== 0 || Go(e4) || n5.push(e4), n5;
              })(n4, i3);
              return { content: l3, currency: r4.currency };
            }
            function ra() {
              for (var e3 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], n4 = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], r4 = arguments.length > 2 ? arguments[2] : void 0, o3 = arguments.length > 3 && arguments[3] !== void 0 && arguments[3], a5 = { automaticParameters: {}, productID: null, productUrl: null, productContents: [] }, i3 = [], l3 = [], s3 = t2.querySelectorAll('script[type="application/ld+json"]'), u3 = 0, c3 = [], d3 = {}, m3 = 0; m3 < s3.length; m3++) {
                var p3 = s3[m3].textContent || s3[m3].innerText;
                if (p3 != null && p3 !== "") try {
                  if ((u3 += p3.length) > fo) return da(a5.automaticParameters, e3, c3), ma(a5.productContents, o3, [d3]), { extractedProperties: i3, invalidInnerTexts: l3, productMetadata: a5 };
                  for (var _3 = oa(p3, n4), f3 = 0; f3 < _3.length; f3++) {
                    var g3 = _3[f3];
                    ua(_3, ba(g3, ["mainentity"])), ua(_3, ba(g3, ["@graph"])), ua(_3, ba(g3, ["hasvariant"]));
                    var h3 = {}, y3 = aa({ json: g3, productMetadata: a5, contentData: h3, includeAutomaticParameters: e3, productContentData: d3, includeProductContent: o3, logInfo: r4 }), C3 = y3.isTypeProduct, b3 = y3.offers;
                    if ((a5.productUrl == null || C3) && b3 != null) {
                      var v3 = la({ offers: b3, productMetadata: a5, contentData: h3, includeAutomaticParameters: e3, productContentData: d3, includeProductContent: o3, logInfo: r4 });
                      c3 = c3.concat(v3);
                    }
                    i3.push(g3);
                  }
                } catch (e4) {
                  l3.push(p3);
                }
              }
              return da(a5.automaticParameters, e3, c3), ma(a5.productContents, o3, [d3]), { extractedProperties: i3, invalidInnerTexts: l3, productMetadata: a5 };
            }
            function oa(e3, t3) {
              var n4 = null;
              n4 = Na(e3);
              try {
                n4 = JSON.parse(n4.replace(/[\n\r\t]+/g, " "));
              } catch (e4) {
                if (!t3) throw e4;
                try {
                  n4 = Ma(n4), n4 = JSON.parse(n4.replace(/[\n\r\t]+/g, " "));
                } catch (t4) {
                  throw new Error("Failed to parse JSON even after repair attempt. Original error: ".concat(e4.message));
                }
              }
              return Array.isArray(n4) || (n4 = [n4]), n4;
            }
            function aa(e3) {
              var t3 = e3.json, n4 = e3.productMetadata, r4 = e3.contentData, o3 = e3.includeAutomaticParameters, a5 = e3.productContentData, i3 = e3.includeProductContent, l3 = ca(t3), s3 = Co.includes(l3), u3 = ba(t3, Po);
              if (!s3) return { isTypeProduct: s3, offers: u3 };
              var c3 = ba(t3, $o);
              if (n4.productID != null && n4.productID !== "" || (n4.productID = c3), o3 && (ya(r4, "id", c3), ya(r4, "mpn", ba(t3, Lo)), ya(r4, "gtin", ba(t3, yo))), i3) {
                c3 && (a5.ids == null ? a5.ids = [c3] : a5.ids.includes(c3) || a5.ids.push(c3)), ya(a5, "name", ba(t3, Eo)), ya(a5, "description", Vo(ba(t3, ko))), ya(a5, "aggregate_rating", ba(t3, Io)), ya(a5, "keywords", ba(t3, Ao)), ya(a5, "category", ba(t3, Fo));
                var d3 = ba(t3, Oo);
                typeof d3 == "string" ? a5.brand = d3 : ya(a5, "brand", ba(d3, Eo));
              }
              return sa(t3, n4), ia(t3, n4), { isTypeProduct: s3, offers: u3 };
            }
            function ia(e3, t3) {
              var n4 = ba(e3, Mo);
              n4 != null && n4 !== "" && (t3.productUrls == null && (t3.productUrls = []), t3.productUrls.push(n4));
            }
            function la(e3) {
              var t3 = e3.offers, n4 = e3.productMetadata, r4 = e3.contentData, o3 = e3.includeAutomaticParameters, a5 = e3.productContentData, i3 = e3.includeProductContent, l3 = [], s3 = [];
              if (Array.isArray(t3)) s3 = t3;
              else {
                var u3 = ca(t3), c3 = bo.includes(u3), d3 = vo.includes(u3);
                (c3 || d3) && (s3 = [t3]);
              }
              return s3.length === 0 || co(s3, function(e4) {
                if (sa(e4, n4), ia(e4, n4), o3) {
                  var t4 = na(e4, r4);
                  n4.automaticParameters.currency == null && (n4.automaticParameters.currency = t4.currency), l3 = l3.concat(t4.content);
                }
                i3 && ((function(e5, t5) {
                  if (e5 != null) {
                    var n5 = ba(e5, $o);
                    n5 != null && (t5.ids == null ? t5.ids = [n5] : t5.ids.includes(n5) || t5.ids.push(n5));
                  }
                })(e4, a5), (function(e5, t5, n5) {
                  e5 != null && ya(t5, "item_condition", Ra(ba(e5, wo, n5.item_condition)));
                })(e4, a5, r4));
              }), l3;
            }
            function sa(e3, t3) {
              var n4 = ba(e3, Mo);
              t3.productUrl != null && t3.productUrl !== "" || (t3.productUrl = n4);
            }
            function ua(e3, t3) {
              if (t3 != null) {
                var n4 = t3;
                Array.isArray(t3) || (n4 = [t3]), e3.push.apply(e3, ao(n4));
              }
            }
            function ca(e3) {
              return e3 == null ? "" : typeof e3["@type"] == "string" && e3["@type"] != null ? e3["@type"].toLowerCase() : "";
            }
            function da(e3, t3, n4) {
              if (t3) {
                var r4 = n4.filter(function(e4) {
                  return !Go(e4);
                });
                r4.length !== 0 && (e3.contents = r4);
              }
            }
            function ma(e3, t3, n4) {
              if (t3) {
                var r4 = n4.map(function(e4) {
                  return (function(e5) {
                    for (var t4 = {}, n5 = 0, r5 = Object.keys(e5); n5 < r5.length; n5++) {
                      var o3 = r5[n5];
                      Bo.includes(o3) && (t4[o3] = e5[o3]);
                    }
                    return t4;
                  })(e4);
                }).filter(function(e4) {
                  return !Go(e4);
                });
                r4.length !== 0 && e3.push.apply(e3, ao(r4));
              }
            }
            function pa(e3) {
              return typeof e3 == "string" ? (function(e4) {
                var t3 = e4.replace(_a, "").replace(fa, "");
                if (t3 === "") return null;
                var n4 = t3, r4 = t3.lastIndexOf(","), o3 = t3.lastIndexOf(".");
                r4 === -1 && o3 === -1 || (n4 = (function(e5, t4) {
                  var n5 = e5.lastIndexOf(t4), r5 = e5.slice(0, n5).replace(ga, ""), o4 = e5.slice(n5 + 1).replace(ga, ""), a6 = e5.indexOf(t4) !== n5 || o4.length === 3 && ha.test(r5);
                  return a6 ? r5 + o4 : o4 === "" ? r5 === "" ? "0" : r5 : "".concat(r5 === "" ? "0" : r5, ".").concat(o4);
                })(t3, r4 > o3 ? "," : "."));
                var a5 = parseFloat(n4);
                return isNaN(a5) ? null : a5;
              })(e3) : typeof e3 == "number" ? e3 : null;
            }
            var _a = /[^0-9.,\'\s]/g, fa = /[\s\']/g, ga = /\D/g, ha = /[1-9]/;
            function ya(e3, t3, n4) {
              n4 != null && (e3[t3] = n4);
            }
            function Ca(e3) {
              return e3 != null && (typeof e3 != "string" || e3 !== "");
            }
            function ba(e3, t3) {
              var n4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
              if (e3 == null || oo(e3) !== "object") return n4;
              var r4 = Object.keys(e3), o3 = {};
              co(r4, function(n5) {
                t3.includes(n5.toLowerCase()) && (o3[n5.toLowerCase()] = e3[n5]);
              });
              var a5 = t3.find(function(e4) {
                return Ca(o3[e4]);
              });
              return a5 ? o3[a5] : n4;
            }
            function va(e3, t3, n4, r4, o3, a5, i3) {
              var l3, s3 = arguments.length > 7 && arguments[7] !== void 0 && arguments[7], u3 = null, c3 = null, d3 = false, m3 = n4[e3];
              return m3 != null && (l3 = e3, go.includes(l3)) ? Array.isArray(m3) ? n4[e3].push(t3) : n4[e3] = [m3, t3] : (t3 && (r4.productID != null && r4.productID !== "" || (e3 === "product:retailer_item_id" && (u3 = t3, d3 = true), e3 === "product:sku" && (c3 = t3, d3 = true)), r4.productUrl != null && r4.productUrl !== "" || e3 !== "og:url" || (r4.productUrl = t3), e3 === "og:type" && t3.toLowerCase().includes("product") && (d3 = true), s3 && (function(e4, t4, n5) {
                var r5;
                n5.name != null || e4 !== "product:name" && e4 !== "og:title" || (n5.name = t4), n5.description != null || e4 !== "product:description" && e4 !== "og:description" || (n5.description = (r5 = Vo(t4)) !== null && r5 !== void 0 ? r5 : t4), e4 !== "product:retailer_item_id" && e4 !== "product:sku" || (n5.ids == null ? n5.ids = [t4] : n5.ids.includes(t4) || n5.ids.push(t4)), e4 !== "product:brand" && e4 !== "og:brand" || (n5.brand = t4), e4 !== "product:category" && e4 !== "og:category" || (n5.category = t4), n5.item_condition != null || e4 !== "product:condition" && e4 !== "og:condition" || ya(n5, "item_condition", Ra(t4)), n5.keywords != null || e4 !== "product:keywords" && e4 !== "og:keywords" || (n5.keywords = t4);
              })(e3, t3, i3), a5 && (function(e4, t4, n5, r5) {
                n5.automaticParameters.currency != null || e4 !== "product:price:currency" && e4 !== "og:price:currency" || (n5.automaticParameters.currency = t4), r5.id != null || e4 !== "product:retailer_item_id" && e4 !== "product:sku" || (r5.id = t4), r5.mpn == null && e4 === "product:mfr_part_no" && (r5.mpn = t4), r5.gtin == null && yo.map(function(e5) {
                  return "product:".concat(e5);
                }).includes(e4) && (r5.gtin = t4), r5.item_price != null || e4 !== "product:price:amount" && e4 !== "og:price:amount" || ya(r5, "item_price", pa(t4)), r5.availability != null || e4 !== "product:availability" && e4 !== "og:availability" || ya(r5, "availability", Ra(t4));
              })(e3, t3, r4, o3)), n4[e3] = t3), { productRetailerItemID: u3, productSKU: c3, isProduct: d3 };
            }
            function Sa() {
              for (var e3 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], n4 = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r4 = { automaticParameters: {}, productID: null, productUrl: null, productContents: [] }, o3 = new po(["og", "product", "music", "video", "article", "book", "profile", "website", "twitter"]), a5 = {}, i3 = null, l3 = null, s3 = false, u3 = {}, c3 = {}, d3 = t2.querySelectorAll("meta[property]"), m3 = 0; m3 < d3.length; m3++) {
                var p3 = d3[m3], _3 = p3.getAttribute("property"), f3 = p3.getAttribute("content");
                if (typeof _3 == "string" && _3.indexOf(":") !== -1 && typeof f3 == "string" && o3.has(_3.split(":")[0])) {
                  var g3 = va(_3, We(f3, _o), a5, r4, u3, e3, c3, n4);
                  g3.productRetailerItemID && (i3 = g3.productRetailerItemID), g3.productSKU && (l3 = g3.productSKU), g3.isProduct === true && (s3 = true);
                }
              }
              return i3 != null ? r4.productID = i3 : l3 != null && (r4.productID = l3), da(r4.automaticParameters, e3, [u3]), s3 && ma(r4.productContents, n4, [c3]), { extractedProperties: a5, productMetadata: r4 };
            }
            function Ra(e3) {
              if (typeof e3 != "string" && !(e3 instanceof String)) return null;
              var t3 = e3.split("/");
              return t3.length > 0 ? t3[t3.length - 1] : "";
            }
            var La = { description: true, keywords: true }, Ea = { "twitter:title": true, "twitter:description": true, "twitter:image": true };
            function ka() {
              var e3 = arguments.length > 0 && arguments[0] !== void 0 && arguments[0], n4 = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], r4 = t2.querySelector("title"), o3 = r4 && (r4.textContent || r4.innerText);
              if (e3 && (!o3 || o3.trim() === "")) {
                var a5 = t2.querySelector('meta[property="og:title"]');
                if (a5) {
                  var i3 = a5.getAttribute("content");
                  i3 && (o3 = i3);
                }
              }
              var l3 = { title: We(o3, _o) }, s3 = (function() {
                var e4 = t2.querySelector('meta[property="og:locale"]');
                if (e4 != null) {
                  var n5 = e4.getAttribute("content");
                  if (n5 != null && n5 !== "") return n5.substring(0, Ia);
                }
                var r5 = t2.documentElement;
                if (r5 != null) {
                  var o4 = r5.getAttribute("lang");
                  if (o4 != null && o4 !== "") return o4.substring(0, Ia);
                }
                var a6 = t2.querySelector('meta[http-equiv="content-language"]');
                if (a6 != null) {
                  var i4 = a6.getAttribute("content");
                  if (i4 != null && i4 !== "") return i4.substring(0, Ia);
                }
                return null;
              })();
              s3 != null && (l3.locale = s3);
              for (var u3 = t2.querySelectorAll("meta[name]"), c3 = 0; c3 < u3.length; c3++) {
                var d3 = u3[c3], m3 = d3.getAttribute("name"), p3 = d3.getAttribute("content");
                typeof m3 == "string" && typeof p3 == "string" && (La[m3] || n4 && Ea[m3]) && (l3[m3] = We(p3, _o));
              }
              return l3;
            }
            var Ia = 50;
            function Ta(e3) {
              return String(e3).replace(/\s+/g, " ").trim().toLowerCase();
            }
            function Da(e3, t3) {
              var n4 = e3.name, r4 = t3.name;
              if (n4 != null && r4 != null) {
                var o3 = Ta(n4), a5 = Ta(r4);
                if (o3 !== "" && a5 !== "" && o3 === a5) return true;
              }
              var i3 = e3.ids, l3 = t3.ids;
              if (Array.isArray(i3) && Array.isArray(l3)) {
                for (var s3 = l3.map(function(e4) {
                  return Ta(e4);
                }), u3 = 0; u3 < i3.length; u3++) if (s3.includes(Ta(i3[u3]))) return true;
              }
              return false;
            }
            function xa(e3, t3) {
              if (e3 === t3) return true;
              if (e3 == null || t3 == null) return e3 == null && t3 == null;
              if (oo(e3) !== oo(t3)) return false;
              if (typeof e3 == "string" && typeof t3 == "string") return Ta(e3) === Ta(t3);
              if (oo(e3) === "object" && oo(t3) === "object") {
                var n4 = Object.keys(e3), r4 = Object.keys(t3);
                if (n4.length !== r4.length) return false;
                for (var o3 = 0; o3 < n4.length; o3++) {
                  var a5 = n4[o3];
                  if (!xa(e3[a5], t3[a5])) return false;
                }
                return true;
              }
              return false;
            }
            function $a(e3, t3) {
              var n4, r4, o3, a5, i3, l3 = {}, s3 = (n4 = e3.ids, r4 = t3.ids, o3 = [], a5 = new po(), i3 = function(t4) {
                if (Array.isArray(t4)) for (var e4 = 0; e4 < t4.length; e4++) {
                  var n5 = Ta(t4[e4]);
                  a5.has(n5) || (a5.add(n5), o3.push(t4[e4]));
                }
              }, i3(n4), i3(r4), o3);
              s3.length > 0 && (l3.ids = s3);
              for (var u3 = 0; u3 < Bo.length; u3++) {
                var c3 = Bo[u3];
                if (c3 !== "ids") {
                  var d3 = e3[c3], m3 = t3[c3];
                  if (d3 != null || m3 != null) if (d3 == null) l3[c3] = m3;
                  else if (m3 == null) l3[c3] = d3;
                  else if (xa(d3, m3)) l3[c3] = d3;
                  else {
                    if (c3 !== "description" || typeof d3 != "string" || typeof m3 != "string") return null;
                    var p3 = Ta(d3), _3 = Ta(m3);
                    if (p3.includes(_3)) l3[c3] = d3;
                    else {
                      if (!_3.includes(p3)) return null;
                      l3[c3] = m3;
                    }
                  }
                }
              }
              return l3;
            }
            function Pa(e3) {
              if (e3.length <= 1) return e3;
              for (var t3 = [], n4 = 0; n4 < e3.length; n4++) {
                for (var r4 = e3[n4], o3 = false, a5 = 0; a5 < t3.length; a5++) if (Da(r4, t3[a5])) {
                  var i3 = $a(t3[a5], r4);
                  if (i3 != null) {
                    t3[a5] = i3, o3 = true;
                    break;
                  }
                }
                o3 || t3.push(so({}, r4));
              }
              return t3;
            }
            function Na(e3) {
              return e3 == null ? null : e3.replace(/\\"|\"(?:\\"|[^\"])*\"|(\/\/.*|\/\*[\s\S]*?\*\/)/g, function(e4, t3) {
                return t3 ? "" : e4;
              });
            }
            function Ma(e3) {
              if (e3 == null) return null;
              try {
                return no(e3);
              } catch (t3) {
                return e3;
              }
            }
            function wa() {
              return { extractedProperties: [], productMetadata: { automaticParameters: {}, productID: null, productUrl: null, productContents: [], productUrls: [] } };
            }
            var Aa = l2, Fa = s2;
            o2.exports = i2;
          })();
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsShopifySandboxConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enableSandboxProviders: t3.boolean(), sandboxProviderRollout: t3.boolean() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsShopifySandboxContextConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ pixelId: t3.string(), runtimeContext: t3.string(), browser: t3.allowNull(t3.object()), context: t3.object(), initialCookies: t3.identity() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsShopifyUtil", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = e3.Typed, r3 = a2.getFbeventsModules("signalsFBEventsFeatureGate"), i3 = a2.getFbeventsModules("SignalsFBEventsLogging"), l2 = i3.logError, s2 = a2.getFbeventsModules("SignalsFBEventsUtils"), u2 = s2.some, c2 = ["collection_viewed", "cart_viewed"], d2 = "CheckoutAlertDisplayed", m2 = ["CHECKOUT_ERROR", "CONTACT_ERROR", "DELIVERY_ERROR", "DISCOUNT_ERROR", "INPUT_INVALID", "INPUT_REQUIRED", "INVENTORY_ERROR", "MERCHANDISE_ERROR", "PAYMENT_ERROR"], p2 = ["cart", "cart.buyerIdentity.email", "cart.buyerIdentity.phone", "cart.discountCode", "cart.poNumber", "cart.deliveryGroups[0].deliveryAddress", "cart.deliveryGroups[0].deliveryAddress.address", "cart.deliveryGroups[0].deliveryAddress.address1", "cart.deliveryGroups[0].deliveryAddress.address2", "cart.deliveryGroups[0].deliveryAddress.city", "cart.deliveryGroups[0].deliveryAddress.company", "cart.deliveryGroups[0].deliveryAddress.countryCode", "cart.deliveryGroups[0].deliveryAddress.district", "cart.deliveryGroups[0].deliveryAddress.firstName", "cart.deliveryGroups[0].deliveryAddress.lastName", "cart.deliveryGroups[0].deliveryAddress.line2", "cart.deliveryGroups[0].deliveryAddress.neighborhood", "cart.deliveryGroups[0].deliveryAddress.phone", "cart.deliveryGroups[0].deliveryAddress.provinceCode", "cart.deliveryGroups[0].deliveryAddress.streetName", "cart.deliveryGroups[0].deliveryAddress.streetNumber", "cart.deliveryGroups[0].deliveryAddress.subdistrict", "cart.deliveryGroups[0].deliveryAddress.zip", "cart.billingAddress.address1", "cart.billingAddress.address2", "cart.billingAddress.city", "cart.billingAddress.company", "cart.billingAddress.countryCode", "cart.billingAddress.firstName", "cart.billingAddress.lastName", "cart.billingAddress.phone", "cart.billingAddress.provinceCode", "cart.billingAddress.zip", "cart.paymentLines[0]", "cart.paymentLines[0].card.expiry", "cart.paymentLines[0].card.name", "cart.paymentLines[0].card.number", "cart.paymentLines[0].card.verificationValue", "cart.paymentLines[0].billingAddress.address1", "cart.paymentLines[0].billingAddress.address2", "cart.paymentLines[0].billingAddress.city", "cart.paymentLines[0].billingAddress.company", "cart.paymentLines[0].billingAddress.countryCode", "cart.paymentLines[0].billingAddress.district", "cart.paymentLines[0].billingAddress.firstName", "cart.paymentLines[0].billingAddress.lastName", "cart.paymentLines[0].billingAddress.phone", "cart.paymentLines[0].billingAddress.provinceCode", "cart.paymentLines[0].billingAddress.streetName", "cart.paymentLines[0].billingAddress.streetNumber", "cart.paymentLines[0].billingAddress.zip"];
          function _2(e4, r4) {
            if (e4 !== "ViewContent") return false;
            var o3 = t3(r4, n3.objectWithFields({ shopify_event_name: n3.allowNull(n3.string()) }));
            return (o3 == null ? void 0 : o3.shopify_event_name) != null && c2.includes(o3.shopify_event_name);
          }
          function f2(e4, o3, a3, i4, s3) {
            i4 = i4 || {};
            try {
              if (s3 == null || Object.keys(s3).length === 0 || !e4) return i4;
              var u3 = r3("content_type_opt", o3), c3 = r3("enable_product_variant_id", o3), d3 = r3("enable_shopify_payment_fields", o3), m3 = r3("enable_shopify_search_contents", o3), p3 = t3(s3, n3.objectWithFields({ product_variant_ids: n3.allowNull(n3.arrayOf(n3.stringOrNumber())), content_type_favor_variant: n3.allowNull(n3.string()), contents: n3.allowNull(n3.arrayOf(n3.allowNull(n3.object()))), order_id: n3.allowNull(n3.stringOrNumber()), payment_method: n3.allowNull(n3.objectWithFields({ gateway: n3.allowNull(n3.string()), name: n3.allowNull(n3.string()), type: n3.allowNull(n3.string()) })) }));
              return p3 == null ? i4 : (p3.order_id != null && (i4.order_id = p3.order_id), d3 && p3.payment_method != null && (i4.payment_method = p3.payment_method), a3 === "Search" ? (m3 && p3.contents != null && p3.contents.length > 0 && (i4.contents = p3.contents), i4) : (c3 ? p3.contents != null && p3.contents.length > 0 && (i4.contents = p3.contents) : u3 && (i4.content_ids = p3.product_variant_ids, i4.content_type = p3.content_type_favor_variant), i4));
            } catch (e5) {
              return e5.message = "[Shopify]: ".concat(e5.message), l2(e5), i4;
            }
          }
          function g2(e4) {
            var r4 = t3(e4, n3.objectWithFields({ alert_type: n3.allowNull(n3.string()), alert_target: n3.allowNull(n3.string()) })), o3 = r4 == null ? void 0 : r4.alert_type;
            if (o3 == null || !u2(m2, function(e5) {
              return e5 === o3;
            })) return null;
            var a3 = { "sca[t]": o3 }, i4 = r4 == null ? void 0 : r4.alert_target;
            return i4 != null && u2(p2, function(e5) {
              return e5 === i4;
            }) && (a3["sca[f]"] = i4), a3;
          }
          o2.exports = { CHECKOUT_ALERT_DISPLAYED: d2, getCheckoutAlertParams: g2, isIncrementalShopifyEvent: _2, updateContentDataForShopify: f2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsShouldRestrictReferrerEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsEventPayload"), t3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent");
          function n3(t4) {
            var n4 = t4 instanceof e3 ? t4 : null;
            return n4 != null ? [n4] : null;
          }
          var r3 = new t3(n3);
          o2.exports = r3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSkipOpenBridgeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enabled: t3.boolean() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsSmartSetupPixelConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.coerce, n3 = e3.Typed, r3 = a2.getFbeventsModules("smartSetupCanary"), i3 = r3.coerceCanary, l2 = n3.objectWithFields({ type: n3.string(), selector: n3.string(), key: n3.string(), source: n3.allowNull(n3.string()), isCandidate: n3.allowNull(n3.boolean()) }), s2 = function(t4) {
            var e4 = v({}, l2(t4)), r4 = n3.object()(t4);
            r4.canary !== void 0 && (e4.canary = i3(r4.canary));
            var o3 = r4.extended_lease_until_ms;
            return o3 !== void 0 && (e4.extended_lease_until_ms = typeof o3 == "number" ? o3 : null), e4;
          }, u2 = n3.objectWithFields({ baseSampleRate: n3.allowNull(n3.number()), candidateSampleRate: n3.allowNull(n3.number()), timingSampleRate: n3.allowNull(n3.number()) }), c2 = n3.objectWithFields({ p: n3.string(), q: n3.string() }), d2 = function(r4) {
            for (var e4 = [], o3 = n3.array()(r4), a3 = 0; a3 < o3.length; a3++) {
              var i4 = t3(o3[a3], c2);
              i4 != null && e4.push(i4);
            }
            return e4;
          }, m2 = n3.objectWithFields({ rules: n3.allowNull(n3.mapOf(n3.allowNull(s2))), maxEntriesPerKey: n3.allowNull(n3.number()), maxValueLength: n3.allowNull(n3.number()), maxElementsPerRule: n3.allowNull(n3.number()), maxGalleryImagesPerRule: n3.allowNull(n3.number()), anyAttributeImageFallback: n3.allowNull(n3.boolean()), ruleCostTelemetry: n3.allowNull(u2) }), p2 = function(r4) {
            var e4 = v({}, m2(r4)), o3 = n3.object()(r4);
            o3.families != null && (e4.families = t3(o3.families, d2));
            var a3 = t3(o3.pageKindGuard, n3.boolean());
            return a3 != null && (e4.pageKindGuard = a3), e4;
          };
          o2.exports = p2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsSPANavigationUtil", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var a4 = n2.href, i2 = t2.referrer;
          function l2(e3) {
            s2(e3), u2(e3);
          }
          function s2(t3) {
            if (t3.fbq.disablePushState !== true && !(!("pushState" in r2) || !("replaceState" in r2))) {
              var o3 = function() {
                t3.automaticPageView.trigger(), i2 = a4, a4 = n2.href, a4 !== i2 && t3.onPageChange();
              }, l3 = t3.makeSafe(o3);
              t3.injectMethod(r2, "pushState", l3), t3.injectMethod(r2, "replaceState", l3), e2.addEventListener("popstate", l3, false);
            }
          }
          function u2(t3) {
            "onpageshow" in e2 && e2.addEventListener("pageshow", function(e3) {
              e3.persisted && (t3.automaticPageView.trigger(), t3.onPageChange());
            });
          }
          o2.exports = { setupSPANavigation: l2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsStandardParamChecksConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ standardParamChecks: t3.allowNull(t3.mapOf(t3.allowNull(t3.arrayOf(t3.allowNull(t3.objectWithFields({ require_exact_match: t3.boolean(), potential_matches: t3.allowNull(t3.arrayOf(t3.string())) })))))) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTelemetry", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsLogging"), n3 = a2.getFbeventsModules("SignalsEventPayload"), r3 = a2.getFbeventsModules("signalsFBEventsSendGET"), i3 = 0.01, l2 = Math.random(), s2 = e2.fbq && e2.fbq._releaseSegment ? e2.fbq._releaseSegment : "unknown", u2 = l2 < i3 || s2 === "canary", c2 = "https://connect.facebook.net/log/fbevents_telemetry/";
          function d2(o3) {
            var a3 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, i4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
            if (!(!i4 && !u2)) try {
              var l3 = new n3();
              l3.append("v", e2.fbq && e2.fbq.version ? e2.fbq.version : "unknown"), l3.append("rs", s2), l3.append("e", o3), l3.append("p", String(a3)), r3(l3, { ignoreRequestLengthCheck: true, url: c2 });
            } catch (e3) {
              t3.logError(e3);
            }
          }
          function m2(e3) {
            d2("FBMQ_FORWARDED", e3, true);
          }
          function p2(e3, n4) {
            t3.logInfoString("[WebPDL] ".concat(e3), t3.META_PIXEL_PRODUCT_NAME, "privacypreservingdatalookup", JSON.stringify([{ category: e3, key: String(n4) }]));
          }
          o2.exports = { logMobileNativeForwarding: m2, logPdlWebMatchOutcome: p2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTrackEventEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = n3.objectWithFields({ pixelID: n3.allowNull(n3.string()), eventName: n3.string(), customData: n3.allowNull(n3.object()), eventData: n3.allowNull(n3.object()), eventId: n3.allowNull(n3.string()) }), i3 = new e3(n3.tuple([r3]));
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTriggerSgwPixelTrackCommandConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ sgwPixelId: t3.allowNull(t3.string()), sgwHostUrl: t3.allowNull(t3.string()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsTryOr", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logTaggedError;
          function n3(e4, n4, r3) {
            try {
              return r3();
            } catch (r4) {
              return t3(r4, e4), n4;
            }
          }
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTyped", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, l2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.reduce, n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.isSafeInteger, l3 = (function(e4) {
            function t4() {
              var e5, n4 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", r4 = arguments.length > 1 ? arguments[1] : void 0;
              I(this, t4);
              var o3 = r4 != null ? "".concat(r4, ": ").concat(n4) : n4;
              return e5 = i(this, t4, [o3]), e5.name = "FBEventsCoercionError", e5;
            }
            return u(t4, e4), D(t4);
          })(c(Error));
          function s2(e4) {
            return Object.values(e4);
          }
          function d2() {
            return function(e4) {
              if (typeof e4 != "boolean") throw new l3("Expected boolean, got ".concat(G(e4)), "Typed.boolean");
              return e4;
            };
          }
          function m2() {
            return function(e4) {
              if (typeof e4 != "number") throw new l3("Expected number, got ".concat(G(e4)), "Typed.number");
              return e4;
            };
          }
          function p2() {
            return function(e4) {
              return e4;
            };
          }
          function _2() {
            return function(e4) {
              if (typeof e4 == "string") return e4;
              if (G(e4) === "object" && e4 !== null) try {
                return JSON.stringify(e4);
              } catch (e5) {
                throw new l3("Expected string, got object that cannot be stringified", "Typed.string");
              }
              throw new l3("Expected string, got ".concat(G(e4)), "Typed.string");
            };
          }
          function f2() {
            return function(e4) {
              var t4 = N2(e4, W2.string());
              return t4.trim().toLowerCase();
            };
          }
          function g2() {
            return function(e4) {
              if (typeof e4 != "string" && typeof e4 != "number") throw new l3("Expected string or number, got ".concat(G(e4)), "Typed.stringOrNumber");
              return e4;
            };
          }
          function h2() {
            return function(e4) {
              if (G(e4) !== "object" || Array.isArray(e4) || e4 == null) throw new l3("Expected object, got ".concat(G(e4)).concat(Array.isArray(e4) ? " (array)" : ""), "Typed.object");
              return e4;
            };
          }
          function y2() {
            return function(e4) {
              if (G(e4) !== "object" || Array.isArray(e4) || e4 == null) throw new l3("Expected object, got ".concat(G(e4)).concat(Array.isArray(e4) ? " (array)" : ""), "Typed.mutableObject");
              return v({}, e4);
            };
          }
          function C2() {
            return function(e4) {
              if (G(e4) !== "object" || Array.isArray(e4) || e4 == null) throw new l3("Expected object, got ".concat(G(e4)).concat(Array.isArray(e4) ? " (array)" : ""), "Typed.stringRecord");
              for (var t4 = {}, n4 = 0, r4 = Object.keys(e4); n4 < r4.length; n4++) {
                var o3 = r4[n4], a3 = e4[o3];
                if (typeof a3 != "string") throw new l3('Expected all values to be strings, but key "'.concat(o3, '" has type ').concat(G(a3)), "Typed.stringRecord");
                t4[o3] = a3;
              }
              return t4;
            };
          }
          function b2() {
            return function(e4) {
              if (G(e4) !== "object" && typeof e4 != "string" || Array.isArray(e4) || e4 == null) throw new l3("Expected object or string, got ".concat(G(e4)).concat(Array.isArray(e4) ? " (array)" : ""), "Typed.objectOrString");
              return e4;
            };
          }
          function R2() {
            return function(e4) {
              if (typeof e4 != "function" || e4 == null) throw new l3("Expected function, got ".concat(G(e4)), "Typed.func");
              return e4;
            };
          }
          function L2() {
            return function(e4) {
              if (e4 == null || !Array.isArray(e4)) throw new l3("Expected array, got ".concat(G(e4)), "Typed.array");
              return e4;
            };
          }
          function E2(e4) {
            return function(t4) {
              if (s2(e4).includes(t4)) return t4;
              throw new l3("Expected one of [".concat(s2(e4).join(", "), "], got ").concat(String(t4)), "Typed.enumeration");
            };
          }
          function k2(e4) {
            return function(t4) {
              return N2(t4, W2.array()).map(e4);
            };
          }
          function T2(e4) {
            return function(n4) {
              var r4 = N2(n4, W2.object());
              return t3(Object.keys(r4), function(t4, n5) {
                return t4[n5] = e4(r4[n5]), t4;
              }, {});
            };
          }
          function x2(e4) {
            return function(t4) {
              return t4 == null ? null : e4(t4);
            };
          }
          function $2(e4) {
            return function(n4) {
              var r4 = N2(n4, W2.object()), o3 = t3(Object.keys(e4), function(t4, n5) {
                var o4 = e4[n5], a3 = r4[n5], i2 = o4(a3);
                return v(v({}, t4), {}, S({}, n5, i2));
              }, {});
              return o3;
            };
          }
          function P2(e4, t4) {
            try {
              return t4(e4);
            } catch (e5) {
              if (e5.name === "FBEventsCoercionError") return null;
              throw e5;
            }
          }
          function N2(e4, t4) {
            return t4(e4);
          }
          function M2(e4) {
            return function(t4) {
              var n4 = N2(t4, W2.string());
              if (e4.test(n4)) return n4;
              throw new l3('String "'.concat(n4, '" does not match pattern ').concat(e4.toString()), "Typed.matches");
            };
          }
          function w2(e4) {
            if (!e4) throw new l3("Assertion failed", "Typed.assert");
          }
          function A2(e4) {
            return function(t4) {
              var n4 = N2(t4, L2());
              return w2(n4.length === e4.length), n4.map(function(t5, n5) {
                return N2(t5, e4[n5]);
              });
            };
          }
          function F2(e4) {
            var t4 = e4.def, n4 = e4.validators;
            return function(e5) {
              var r4 = N2(e5, t4);
              return n4.forEach(function(e6) {
                if (!e6(r4)) throw new l3("Validation failed for value: ".concat(String(r4)), "Typed.withValidation");
              }), r4;
            };
          }
          var O2 = /^[1-9][0-9]{0,25}$/;
          function B2() {
            return F2({ def: function(t4) {
              var e4 = P2(t4, W2.number());
              return e4 != null ? (W2.assert(r3(e4)), "".concat(e4)) : N2(t4, W2.string());
            }, validators: [function(e4) {
              return O2.test(e4);
            }] });
          }
          var W2 = { allowNull: x2, array: L2, arrayOf: k2, assert: w2, boolean: d2, enumeration: E2, fbid: B2, identity: p2, mapOf: T2, matches: M2, mutableObject: y2, number: m2, object: h2, objectOrString: b2, objectWithFields: $2, string: _2, stringOrNumber: g2, stringRecord: C2, tuple: A2, withValidation: F2, func: R2, lowercaseString: f2 };
          o2.exports = { Typed: W2, coerce: P2, enforce: N2, FBEventsCoercionError: l3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTypeVersioning", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.enforce, n3 = e3.FBEventsCoercionError;
          function r3(e4) {
            return function(r4) {
              for (var o3 = 0; o3 < e4.length; o3++) {
                var a3 = e4[o3];
                try {
                  return t3(r4, a3);
                } catch (e5) {
                  if (e5.name === "FBEventsCoercionError") continue;
                  throw e5;
                }
              }
              throw new n3();
            };
          }
          function i3(e4, n4) {
            return function(r4) {
              return n4(t3(r4, e4));
            };
          }
          var l2 = { waterfall: r3, upgrade: i3 };
          o2.exports = l2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsUnwantedDataTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ blacklisted_keys: t3.allowNull(t3.mapOf(t3.mapOf(t3.arrayOf(t3.string())))), sensitive_keys: t3.allowNull(t3.mapOf(t3.mapOf(t3.arrayOf(t3.string())))) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsUnwantedEventNamesConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ unwantedEventNames: t3.allowNull(t3.mapOf(t3.allowNull(t3.number()))) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsUnwantedEventsConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ restrictedEventNames: t3.allowNull(t3.mapOf(t3.allowNull(t3.number()))) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsUnwantedParamsConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ unwantedParams: t3.allowNull(t3.arrayOf(t3.string())) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsURLManager", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = [];
          function r3() {
            for (var t3 = 0; t3 < e3.length; t3++) {
              var r4 = e3[t3];
              if (r4 != null && !r4.disabled) return r4.getURL();
            }
            return n2.href;
          }
          function a4() {
            for (var n3 = 0; n3 < e3.length; n3++) {
              var r4 = e3[n3];
              if (r4 != null && !r4.disabled) return r4.getReferrer();
            }
            return t2.referrer;
          }
          o2.exports = { providers: e3, getURL: r3, getReferrer: a4 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsUserDataMultiValue", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsPixelPIIUtils"), t3 = e3.getNormalizedPIIValue, n3 = a2.getFbeventsModules("SignalsFBEventsValidationUtils"), r3 = n3.looksLikeHashed, i3 = a2.getFbeventsModules("SignalsFBEventsUtils"), l2 = i3.keys, s2 = i3.some, u2 = a2.getFbeventsModules("signalsFBEventsTryOr"), c2 = 7, d2 = Object.freeze({ EXPLICIT_API: 0, LIGHT_DOM_FIELDS: 1, SHADOW_DOM_FIELDS: 2, EXPANDED_TEXT_WIDGETS: 3, SAME_ORIGIN_IFRAME_FIELDS: 4, FORM_DATA: 5, PARTNER_INTEGRATION: 6, SCANNED_NAMED_PATHS: 7, SCANNED_PAGE_INPUTS: 8 }), m2 = [d2.SCANNED_NAMED_PATHS, d2.SCANNED_PAGE_INPUTS], p2 = [d2.LIGHT_DOM_FIELDS, d2.SHADOW_DOM_FIELDS, d2.EXPANDED_TEXT_WIDGETS, d2.SAME_ORIGIN_IFRAME_FIELDS, d2.FORM_DATA];
          function _2(e4, t4) {
            for (var n4 = 0; n4 < e4.length; n4++) if (e4[n4].value === t4) return true;
            return false;
          }
          function f2(e4, n4, r4) {
            var o3;
            return (o3 = t3(e4, n4, r4)) !== null && o3 !== void 0 ? o3 : n4;
          }
          function g2(e4, t4, n4) {
            var r4 = f2(t4, n4, true);
            return s2(e4 != null ? e4 : [], function(e5) {
              return f2(t4, e5.value, true) === r4;
            });
          }
          function h2(e4) {
            return e4 === "" || r3(e4) ? e4 : "+".concat(e4);
          }
          function y2(e4) {
            var t4 = e4.ph;
            return t4 == null ? e4 : v(v({}, e4), {}, { ph: h2(t4) });
          }
          function C2(e4, n4, r4) {
            if (e4 !== "ph") return t3(e4, n4, r4);
            var o3 = t3(e4, n4, true);
            return o3 == null ? null : h2(o3);
          }
          function b2(e4) {
            for (var t4 = {}, n4 = function(n5, r5) {
              r5 != null && r5 !== "" && (t4["".concat(n5, ":").concat(f2(n5, r5, true))] = true);
            }, r4 = 0, o3 = [e4.userData, e4.userDataFormFields, e4.sgwUserDataFormFields]; r4 < o3.length; r4++) {
              var a3 = o3[r4], i4 = O(l2(a3 != null ? a3 : {})), s3;
              try {
                for (i4.s(); !(s3 = i4.n()).done; ) {
                  var u3 = s3.value;
                  n4(u3, a3 == null ? void 0 : a3[u3]);
                }
              } catch (e5) {
                i4.e(e5);
              } finally {
                i4.f();
              }
            }
            for (var c3 = 0, d3 = [e4.alternateUserData, e4.alternateUserDataFormFields, e4.userDataWebsiteVariables, e4.userDataAI]; c3 < d3.length; c3++) {
              var m3 = d3[c3], p3 = O(l2(m3 != null ? m3 : {})), _3;
              try {
                for (p3.s(); !(_3 = p3.n()).done; ) {
                  var g3 = _3.value, h3 = m3 == null ? void 0 : m3[g3];
                  if (Array.isArray(h3)) {
                    var y3 = O(h3), C3;
                    try {
                      for (y3.s(); !(C3 = y3.n()).done; ) {
                        var b3 = C3.value;
                        n4(g3, b3.value);
                      }
                    } catch (e5) {
                      y3.e(e5);
                    } finally {
                      y3.f();
                    }
                  }
                }
              } catch (e5) {
                p3.e(e5);
              } finally {
                p3.f();
              }
            }
            return t4;
          }
          function S2(e4, t4) {
            return s2(l2(b2(t4)), function(t5) {
              return e4[t5] !== true;
            });
          }
          function R2(e4, t4, n4) {
            var r4 = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
            if (e4 == null) return null;
            for (var o3 = {}, a3 = l2(e4), i4 = 0; i4 < a3.length; i4++) for (var s3 = a3[i4], u3 = e4[s3] || [], d3 = 0; d3 < u3.length; d3++) {
              var m3 = u3[d3], p3 = o3[s3] || [];
              r4 && m3.value === "" || _2(p3, m3.value) || p3.length >= c2 || (o3[s3] = p3.concat(m3));
            }
            for (var f3 = l2(t4), g3 = 0; g3 < f3.length; g3++) {
              var h3 = f3[g3], y3 = t4[h3];
              if (!(y3 == null || r4 && y3 === "")) {
                var C3 = o3[h3] || [];
                _2(C3, y3) || C3.length >= c2 || (o3[h3] = C3.concat({ source: n4, value: y3 }));
              }
            }
            return o3;
          }
          function L2(e4, t4, n4, r4) {
            for (var o3 = Array.isArray(n4) ? n4 : null, a3 = Array.isArray(t4) ? t4 : [], i4 = function() {
              var t5 = a3[l3], n5 = o3;
              o3 = u2("aam_keep_other_writers", n5, function() {
                var o4 = n5 || [];
                return r4.indexOf(t5.source) >= 0 || g2(o4, e4, t5.value) || o4.length >= c2 ? n5 : o4.concat(t5);
              });
            }, l3 = 0; l3 < a3.length; l3++) i4();
            return o3;
          }
          function E2(e4, t4) {
            return R2({}, e4 || {}, t4) || {};
          }
          function k2(e4) {
            for (var t4 = {}, n4 = l2(e4 || {}), r4 = 0; r4 < n4.length; r4++) for (var o3, a3 = n4[r4], i4 = (o3 = e4 == null ? void 0 : e4[a3]) !== null && o3 !== void 0 ? o3 : [], s3 = 0; s3 < i4.length; s3++) if (i4[s3].value !== "") {
              t4[a3] = i4[s3].value;
              break;
            }
            return t4;
          }
          function I2(e4) {
            for (var t4 = l2(e4 || {}), n4 = 0; n4 < t4.length; n4++) {
              var r4 = e4 == null ? void 0 : e4[t4[n4]];
              if (r4 != null && r4.length > 0) return true;
            }
            return false;
          }
          function T2(e4) {
            for (var t4 = {}, n4 = l2(e4 || {}), r4 = 0; r4 < n4.length; r4++) {
              var o3 = n4[r4], a3 = e4 == null ? void 0 : e4[o3];
              a3 != null && (t4[o3] = [a3]);
            }
            return t4;
          }
          function D2(e4) {
            for (var t4 = {}, n4 = l2(e4 || {}), r4 = 0; r4 < n4.length; r4++) {
              var o3 = n4[r4], a3 = e4 == null ? void 0 : e4[o3];
              a3 != null && a3.length > 0 && (t4[o3] = a3[0]);
            }
            return t4;
          }
          function x2(e4) {
            for (var t4 = l2(e4 || {}), n4 = 0; n4 < t4.length; n4++) {
              var r4 = e4 == null ? void 0 : e4[t4[n4]];
              if (r4 != null && r4.length > 0) return true;
            }
            return false;
          }
          o2.exports = { MAX_VALUES_PER_KEY: c2, ALTERNATE_USER_DATA_SOURCE: d2, appendUserDataToSourceAttributed: R2, FORM_FIELD_SOURCES: p2, firstValueUserData: D2, firstValueSourceAttributedUserData: k2, hasMultiValueUserData: x2, hasNewShippedUserData: S2, hasSourceAttributedUserData: I2, hashInput: f2, normalizeForStaging: C2, replaceOwnEntries: L2, SCANNED_SOURCES: m2, shippedUserDataHashes: b2, shipsAsSameHash: g2, userDataToSourceAttributed: E2, userDataToMultiValue: T2, withStagedPhone: y2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsUserDataParams", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logTaggedError, n3 = a2.getFbeventsModules("SignalsFBEventsPIIInvalidatedEvent"), r3 = "b68919aff001d8366249403a2544fba2d833084f1ad22839b6310aadacb6a138";
          function i3(e4) {
            if (typeof e4 != "string") return null;
            var t4 = e4.toLowerCase().trim(), n4 = t4.endsWith("@icloud.com"), r4 = t4.endsWith("@privaterelay.appleid.com");
            if (n4) return 2;
            if (r4) return 1;
          }
          function l2(e4) {
            if (e4 == null) return { override: {}, privateEmailDomain: null };
            var t4 = i3(e4);
            return t4 == null ? { override: {}, privateEmailDomain: null } : { override: t4 === 1 ? { em: r3 } : {}, privateEmailDomain: t4 };
          }
          function s2(e4) {
            if (e4 == null || e4.length === 0) return { override: {}, privateEmailDomain: null };
            for (var t4 = null, n4 = false, o3 = [], a3 = 0; a3 < e4.length; a3++) {
              var l3 = e4[a3];
              if (l3 != null) {
                var s3 = i3(l3.value);
                s3 != null && (t4 = s3), s3 === 1 ? (o3.push({ source: l3.source, value: r3 }), n4 = true) : o3.push(l3);
              }
            }
            return { override: n4 ? { em: o3 } : {}, privateEmailDomain: t4 };
          }
          function u2(e4) {
            if (e4 == null || e4.length === 0) return { override: {}, privateEmailDomain: null };
            for (var t4 = null, n4 = false, o3 = [], a3 = 0; a3 < e4.length; a3++) {
              var l3 = e4[a3];
              if (l3 != null) {
                var s3 = i3(l3.value);
                s3 != null && (t4 = s3), s3 === 1 ? (o3.push({ ruleId: l3.ruleId, value: r3 }), n4 = true) : o3.push(l3);
              }
            }
            return { override: n4 ? { em: o3 } : {}, privateEmailDomain: t4 };
          }
          function c2(e4, r4) {
            var o3 = false, a3 = function(n4, a4) {
              try {
                r4.append(n4, a4, true);
              } catch (e5) {
                t3(e5, "pii_invalidated:".concat(n4), "pii_invalidated"), o3 = true;
              }
            }, i4 = function(n4, a4) {
              try {
                r4.appendSourceAttributedMultiValue(n4, a4);
              } catch (e5) {
                n4 !== "aud" && t3(e5, "pii_invalidated:".concat(n4), "pii_invalidated"), o3 = true;
              }
            }, c3 = function(n4, a4) {
              try {
                r4.appendRuleAttributedMultiValue(n4, a4);
              } catch (e5) {
                t3(e5, "pii_invalidated:".concat(n4), "pii_invalidated"), o3 = true;
              }
            };
            try {
              for (var d2 = e4 && e4.userData || {}, m2 = e4 && e4.censoredUserDataFormat || {}, p2 = e4 && e4.censoredUserDataFormatFormFields || {}, _2 = e4 && e4.userDataFormFields || {}, f2 = e4 && e4.alternateUserDataFormFields || {}, g2 = e4 && e4.alternateUserData || {}, h2 = e4 && e4.userDataWebsiteVariables || {}, y2 = e4 && e4.userDataAI || {}, C2 = l2(d2.em), b2 = l2(_2.em), S2 = s2(g2.em), R2 = s2(f2.em), L2 = s2(h2.em), E2 = u2(y2.em), k2, I2 = 0, T2 = [E2, L2, C2, b2, S2, R2]; I2 < T2.length; I2++) {
                var D2 = T2[I2];
                D2.privateEmailDomain != null && (k2 = D2.privateEmailDomain);
              }
              k2 != null && r4.append("ped", k2), Object.keys(m2).length > 0 && r4.append("cud", m2), Object.keys(p2).length > 0 && r4.append("cudff", p2), a3("ud", v(v({}, d2), C2.override)), i4("aud", v(v({}, g2), S2.override)), a3("udff", v(v({}, _2), b2.override)), i4("audff", v(v({}, f2), R2.override)), i4("udwv", v(v({}, h2), L2.override)), c3("udai", v(v({}, y2), E2.override));
            } catch (e5) {
              t3(e5, "pii_invalidated"), o3 = true;
            }
            o3 && e4 != null && n3.trigger(e4);
          }
          o2.exports = { getPrivateEmailDomain: i3, appendUserDataParams: c2, redactedEmailHash: r3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = Object.prototype.toString, n3 = Object.prototype.hasOwnProperty;
          function r3(e4, t3) {
            return n3.call(e4, t3);
          }
          var a4 = !("addEventListener" in t2);
          function i2(e4, t3) {
            return t3 != null && e4 instanceof t3;
          }
          function l2(t3) {
            return Array.isArray ? Array.isArray(t3) : e3.call(t3) === "[object Array]";
          }
          function s2(e4) {
            return typeof e4 == "number" || typeof e4 == "string" && /^\d+$/.test(e4);
          }
          function u2(e4) {
            return e4 != null && G(e4) === "object" && !l2(e4);
          }
          function c2(t3) {
            return u2(t3) && e3.call(t3) === "[object Object]";
          }
          function d2(e4) {
            if (!c2(e4)) return false;
            var t3 = e4.constructor;
            if (typeof t3 != "function") return false;
            var n4 = t3.prototype;
            return !(!c2(n4) || !r3(n4, "isPrototypeOf"));
          }
          var m2 = typeof Number.isInteger == "function" ? function(e4) {
            return Number.isInteger(e4);
          } : function(e4) {
            return typeof e4 == "number" && isFinite(e4) && Math.floor(e4) === e4;
          };
          function p2(e4) {
            return m2(e4) && e4 >= 0 && e4 <= Number.MAX_SAFE_INTEGER;
          }
          function _2(e4, t3, n4) {
            var r4 = a4 ? "on" + t3 : t3, o3 = a4 ? e4.attachEvent : e4.addEventListener, i3 = a4 ? e4.detachEvent : e4.removeEventListener, l3 = function() {
              i3 && i3.call(e4, r4, l3, false), n4();
            };
            o3 && o3.call(e4, r4, l3, false);
          }
          var f2 = Object.prototype.propertyIsEnumerable, g2 = !f2.call({ toString: null }, "toString"), h2 = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"], y2 = h2.length;
          function C2(e4) {
            if (G(e4) !== "object" && (typeof e4 != "function" || e4 === null)) throw new TypeError("Object.keys called on non-object");
            var t3 = [];
            for (var r4 in e4) n3.call(e4, r4) && t3.push(r4);
            if (g2) for (var o3 = 0; o3 < y2; o3++) n3.call(e4, h2[o3]) && t3.push(h2[o3]);
            return t3;
          }
          function b2(e4, t3) {
            if (e4 == null) throw new TypeError("array is null or not defined");
            var n4 = e4.length;
            if (typeof t3 != "function") throw new TypeError(t3 + " is not a function");
            for (var r4 = new Array(n4), o3 = 0; o3 < n4; ) o3 in e4 && (r4[o3] = t3(e4[o3], o3, e4)), o3++;
            return r4;
          }
          function v2(e4, t3, n4) {
            if (e4 == null) throw new TypeError("array is null or not defined");
            if (typeof t3 != "function") throw new TypeError(t3 + " is not a function");
            var r4 = e4.length, o3 = 0, a5;
            if (n4 != null) a5 = n4;
            else {
              for (; o3 < r4 && !(o3 in e4); ) o3++;
              if (o3 >= r4) throw new TypeError("Reduce of empty array with no initial value");
              a5 = e4[o3++];
            }
            for (; o3 < r4; ) o3 in e4 && (a5 = t3(a5, e4[o3], o3, e4)), o3++;
            return a5;
          }
          function S2(e4, t3) {
            if (typeof t3 != "function") throw new TypeError();
            if (e4 == null) return false;
            for (var n4 = e4.length, r4 = 0; r4 < n4; r4++) if (r4 in e4 && t3(e4[r4], r4, e4)) return true;
            return false;
          }
          function R2(e4) {
            return C2(e4).length === 0;
          }
          function L2(e4, t3) {
            if (e4 == null) throw new TypeError("array is null or not defined");
            if (typeof t3 != "function") throw new TypeError();
            for (var n4 = e4.length, r4 = [], o3 = 0; o3 < n4; o3++) if (o3 in e4) {
              var a5 = e4[o3];
              t3(a5, o3, e4) && r4.push(a5);
            }
            return r4;
          }
          function E2(e4, t3) {
            try {
              return t3(e4);
            } catch (e5) {
              if (e5 instanceof Error && e5.name === "TypeError") {
                if (k2.test(e5.message)) return null;
                if (T2.test(e5.message)) return;
              }
              throw e5;
            }
          }
          var k2 = /^null | null$|^[^(]* null /i, T2 = /^undefined | undefined$|^[^(]* undefined /i;
          E2.default = E2;
          var x2 = (function() {
            function e4(t3) {
              I(this, e4), this.items = t3 || [];
            }
            return D(e4, [{ key: "has", value: function(t3) {
              return S2(this.items, function(e5) {
                return e5 === t3;
              });
            } }, { key: "add", value: function(t3) {
              this.items.push(t3);
            } }]);
          })();
          function $2(e4, t3) {
            return e4 == null || t3 == null ? false : e4.indexOf(t3) >= 0;
          }
          function P2(e4, t3) {
            return e4 == null || t3 == null ? false : e4.indexOf(t3) === 0;
          }
          function N2(e4) {
            return e4.filter(function(t3, n4) {
              return e4.indexOf(t3) === n4;
            });
          }
          function M2() {
            var e4 = Date.now();
            return typeof e4 == "number" ? e4 : (/* @__PURE__ */ new Date()).getTime();
          }
          var w2 = { FBSet: x2, each: function(t3, n4) {
            if (t3 != null) for (var e4 = t3.length, r4 = 0; r4 < e4; r4++) n4(t3[r4], r4);
          }, filter: function(t3, n4) {
            return L2(t3, n4);
          }, getCurrentTime: M2, idx: E2, isArray: l2, isEmptyObject: R2, isInstanceOf: i2, isInteger: m2, isNumber: s2, isObject: u2, isPlainObject: d2, isSafeInteger: p2, keys: C2, listenOnce: _2, map: b2, reduce: v2, some: function(t3, n4) {
            return S2(t3, n4);
          }, stringIncludes: $2, stringStartsWith: P2, hasOwn: r3, removeDuplicates: N2 };
          o2.exports = w2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsValidateCustomParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed, i3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef");
          function l2() {
            for (var e4 = arguments.length, t4 = new Array(e4), o3 = 0; o3 < e4; o3++) t4[o3] = arguments[o3];
            return n3(t4, r3.tuple([i3, r3.object(), r3.string()]));
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsValidateGetClickIDFromBrowserProperties", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent");
          function t3(e4) {
            var t4 = e4 != null && typeof e4 == "string" && e4 !== "" ? e4 : null;
            return t4 != null ? [t4] : null;
          }
          var n3 = new e3(t3);
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsValidateGetIMEFromBrowserPropertiesPlatform", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent");
          function t3(e4) {
            var t4 = e4 != null && typeof e4 == "number" ? e4 : null;
            return t4 != null ? [t4] : null;
          }
          var n3 = new e3(t3);
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsValidateUrlParametersEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.coerce, r3 = t3.Typed, i3 = a2.getFbeventsModules("SignalsFBEventsPixelTypedef");
          function l2() {
            for (var e4 = arguments.length, t4 = new Array(e4), o3 = 0; o3 < e4; o3++) t4[o3] = arguments[o3];
            return n3(t4, r3.tuple([i3, r3.mapOf(r3.string()), r3.string(), r3.object()]));
          }
          var s2 = new e3(l2);
          o2.exports = s2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsValidationUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.stringStartsWith, n3 = /^[a-f0-9]{64}$/i, r3 = /^\s+|\s+$/g, i3 = /\s+/g, l2 = /[!\"#$%&\'()*+,\-./:;<=>?@ [\\\]^_`{|}~\s]+/g, s2 = /[^a-zA-Z0-9]+/g, u2 = /^1\(?\d{3}\)?\d{7}$/, c2 = /^47\d{8}$/, d2 = /^\d{1,4}\(?\d{2,3}\)?\d{4,}$/;
          function m2(e4) {
            return typeof e4 == "string" ? e4.replace(r3, "") : "";
          }
          function p2(e4) {
            var t4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "whitespace_only", n4 = "";
            if (typeof e4 == "string") switch (t4) {
              case "whitespace_only":
                n4 = e4.replace(i3, "");
                break;
              case "whitespace_and_punctuation":
                n4 = e4.replace(l2, "");
                break;
              case "all_non_latin_alpha_numeric":
                n4 = e4.replace(s2, "");
                break;
            }
            return n4;
          }
          function _2(e4) {
            return typeof e4 == "string" && n3.test(e4);
          }
          function f2(e4) {
            var n4 = String(e4).replace(/[-\s]+/g, "").replace(/^\+?0{0,2}/, "");
            return t3(n4, "0") ? false : t3(n4, "1") ? u2.test(n4) : t3(n4, "47") ? c2.test(n4) : d2.test(n4);
          }
          o2.exports = { isInternationalPhoneNumber: f2, looksLikeHashed: _2, strip: p2, trim: m2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsVVPConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ enabled: t3.boolean(), rules: t3.arrayOf(t3.objectWithFields({ place: t3.number(), keyRegex: t3.allowNull(t3.string()), valueRegex: t3.allowNull(t3.string()), keyNegativeRegex: t3.allowNull(t3.string()) })), standardParams: t3.mapOf(t3.boolean()), inScopeEventNames: t3.allowNull(t3.arrayOf(t3.string())), isShadowEnabled: t3.allowNull(t3.boolean()) });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsWebchatConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ automaticEventNamesEnabled: t3.arrayOf(t3.string()), automaticEventsEnabled: t3.boolean(), pixelDataToWebchatEnabled: t3.boolean() });
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsWebChatEvent", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsBaseEvent"), t3 = a2.getFbeventsModules("SignalsFBEventsTyped"), n3 = t3.Typed, r3 = n3.objectWithFields({ pixelID: n3.allowNull(n3.string()), eventName: n3.string(), customData: n3.allowNull(n3.mutableObject()), eventData: n3.allowNull(n3.object()), customParams: n3.allowNull(n3.stringRecord()) }), i3 = new e3(n3.tuple([r3]));
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsWebTeeConfigTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = e3.coerce, r3 = t3.objectWithFields({ serverPublicKey: t3.allowNull(t3.string()), bundle: t3.allowNull(t3.string()), attestationId: t3.allowNull(t3.string()), expiresAt: t3.allowNull(t3.number()) }), i3 = function(t4) {
            return n3(t4, r3);
          };
          o2.exports = i3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsParamList", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsCensor"), t3 = e3.censoredIneligibleKeysWithUD, n3 = a2.getFbeventsModules("SignalsFBEventsUtils"), r3 = n3.hasOwn, i3 = a2.getFbeventsModules("SignalsEventPayload"), l2 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), s2 = "deep", u2 = "shallow", c2 = ["eid"];
          function d2(e4) {
            var t4 = JSON;
            return t4 == null || !t4.stringify ? Object.prototype.toString.call(e4) : t4.stringify(e4);
          }
          var m2 = (function() {
            function e4(t4) {
              I(this, e4), S(this, "_params", /* @__PURE__ */ new Map()), this._piiTranslator = t4;
            }
            return D(e4, [{ key: "containsKey", value: function(t4) {
              return this._params.has(t4);
            } }, { key: "get", value: function(t4) {
              var e5 = this._params.get(t4);
              return e5 == null || e5.length === 0 ? null : e5[e5.length - 1];
            } }, { key: "getAll", value: function(t4) {
              var e5 = this._params.get(t4);
              return e5 || null;
            } }, { key: "getAllParams", value: function() {
              var e5 = [], t4 = O(this._params.entries()), n4;
              try {
                for (t4.s(); !(n4 = t4.n()).done; ) {
                  var r4 = B(n4.value, 2), o3 = r4[0], a3 = r4[1], i4 = O(a3), l3;
                  try {
                    for (i4.s(); !(l3 = i4.n()).done; ) {
                      var s3 = l3.value;
                      e5.push({ name: o3, value: s3 });
                    }
                  } catch (e6) {
                    i4.e(e6);
                  } finally {
                    i4.f();
                  }
                }
              } catch (e6) {
                t4.e(e6);
              } finally {
                t4.f();
              }
              return e5;
            } }, { key: "replaceEntry", value: function(t4, n4) {
              this._removeKey(t4), this.append(t4, n4);
            } }, { key: "replaceObjectEntry", value: function(t4, n4) {
              this._removeObjectKey(t4, n4), this.append(t4, n4);
            } }, { key: "addRange", value: function(t4) {
              this.addParams(t4.getAllParams());
            } }, { key: "addParams", value: function(t4) {
              for (var e5 = 0; e5 < t4.length; e5++) {
                var n4 = t4[e5];
                this._append({ name: n4.name, value: n4.value }, u2, false);
              }
              return this;
            } }, { key: "append", value: function(t4, n4) {
              var e5 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
              return this._append({ name: encodeURIComponent(t4), value: n4 }, s2, e5), this;
            } }, { key: "_appendAttributedMultiValue", value: function(t4, n4, o3, a3) {
              var e5 = encodeURIComponent(t4), i4 = null;
              for (var l3 in n4) if (r3(n4, l3)) {
                var s3 = n4[l3];
                if (s3 != null) for (var c3 = "".concat(e5, "[").concat(encodeURIComponent(l3), "]"), d3 = 0; d3 < s3.length; d3++) {
                  var m3 = s3[d3], p2 = "".concat(c3, "[").concat(d3, "][v]");
                  try {
                    this._append({ name: p2, value: m3.value }, u2, true), this.containsKey(p2) && this._append({ name: "".concat(c3, "[").concat(d3, "][").concat(o3, "]"), value: a3(m3) }, u2, false);
                  } catch (e6) {
                    i4 == null && (i4 = e6);
                  }
                }
              }
              if (i4 != null) throw i4;
              return this;
            } }, { key: "appendRuleAttributedMultiValue", value: function(t4, n4) {
              return this._appendAttributedMultiValue(t4, n4, "r", function(e5) {
                return e5.ruleId;
              });
            } }, { key: "appendSourceAttributedMultiValue", value: function(t4, n4) {
              return this._appendAttributedMultiValue(t4, n4, "s", function(e5) {
                return e5.source;
              });
            } }, { key: "appendHash", value: function(t4) {
              var e5 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
              for (var n4 in t4) r3(t4, n4) && this._append({ name: encodeURIComponent(n4), value: t4[n4] }, s2, e5);
              return this;
            } }, { key: "_removeKey", value: function(t4) {
              this._params.delete(t4);
            } }, { key: "_removeObjectKey", value: function(t4, n4) {
              for (var e5 in n4) if (r3(n4, e5)) {
                var o3 = "".concat(t4, "[").concat(encodeURIComponent(e5), "]");
                this._removeKey(o3);
              }
            } }, { key: "_append", value: function(t4, n4, r4) {
              var e5 = t4.name, o3 = t4.value;
              if (o3 != null) for (var a3 = 0; a3 < c2.length; a3++) {
                var i4 = c2[a3];
                i4 === e5 && this._removeKey(e5);
              }
              o3 == null || typeof o3 == "number" || typeof o3 == "boolean" || typeof o3 == "string" ? this._appendPrimitive(e5, o3, r4) : n4 === s2 && G(o3) === "object" ? this._appendObject(e5, o3, r4) : this._appendPrimitive(e5, d2(o3), r4);
            } }, { key: "_translateValue", value: function(n4, r4, o3) {
              if (typeof r4 == "boolean") return r4 ? "true" : "false";
              if (!o3) return "".concat(r4);
              if (!this._piiTranslator) throw new Error("Cannot translate value for key '".concat(n4, "' - translator is not initialized"));
              var e5 = this._piiTranslator(n4, "".concat(r4));
              return e5 == null ? null : (t3.includes(n4) && l2.eval("send_normalized_ud_format") && this._appendPrimitive("nc" + n4, e5.censoredFormat, false), e5.finalValue);
            } }, { key: "_appendPrimitive", value: function(t4, n4, r4) {
              if (n4 != null) {
                var e5 = this._translateValue(t4, n4, r4);
                if (e5 != null) {
                  var o3 = this._params.get(t4);
                  o3 != null ? (o3.push(e5), this._params.set(t4, o3)) : this._params.set(t4, [e5]);
                }
              }
            } }, { key: "_appendObject", value: function(t4, n4, o3) {
              var e5 = null;
              for (var a3 in n4) if (r3(n4, a3)) {
                var i4 = "".concat(t4, "[").concat(encodeURIComponent(a3), "]");
                try {
                  this._append({ name: i4, value: n4[a3] }, u2, o3);
                } catch (t5) {
                  e5 == null && (e5 = t5);
                }
              }
              if (e5 != null) throw e5;
            } }, { key: "each", value: function(t4) {
              var e5 = O(this._params.entries()), n4;
              try {
                for (e5.s(); !(n4 = e5.n()).done; ) {
                  var r4 = B(n4.value, 2), o3 = r4[0], a3 = r4[1], i4 = O(a3), l3;
                  try {
                    for (i4.s(); !(l3 = i4.n()).done; ) {
                      var s3 = l3.value;
                      t4(o3, s3);
                    }
                  } catch (e6) {
                    i4.e(e6);
                  } finally {
                    i4.f();
                  }
                }
              } catch (t5) {
                e5.e(t5);
              } finally {
                e5.f();
              }
            } }, { key: "getEventId", value: function() {
              for (var e5 = ["eid", "eid[]", encodeURIComponent("eid[]")], t4 = 0, n4 = e5; t4 < n4.length; t4++) {
                var r4 = n4[t4], o3 = this.get(r4);
                if (o3 != null && o3.length > 0) return o3;
              }
              return null;
            } }, { key: "toPayload", value: function() {
              var e5 = new i3();
              return this.each(function(t4, n4) {
                e5.append(t4, n4);
              }), e5;
            } }], [{ key: "fromHash", value: function(n4, r4) {
              return new e4(r4).appendHash(n4);
            } }]);
          })();
          o2.exports = m2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsPixelCookieUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsPixelCookie"), n3 = a2.getFbeventsModules("signalsFBEventsGetIsChrome"), r3 = a2.getFbeventsModules("SignalsFBEventsLogging"), i3 = r3.logWarning, l2 = a2.getFbeventsModules("SignalsFBEventsQEV2"), s2 = a2.getFbeventsModules("SignalsFBEventsExperimentNames"), u2 = s2.COOKIE_TTL_FIX, c2 = a2.getFbeventsModules("SignalsFBEventsUtils"), d2 = c2.getCurrentTime, m2 = a2.getFbeventsModules("SignalsFBEventsComparedManagers"), p2 = a2.getFbeventsModules("SignalsFBEventsLocalStorageUtils"), _2 = p2.getLocalStorageItem, f2 = p2.setLocalStorageItem, g2 = p2.isLocalStorageSupported, h2 = 2160 * 60 * 60 * 1e3, y2 = "multiFbc", C2 = 1e3, b2 = "_fbc", v2 = "fbc", S2 = "fbcs", L2 = "aems", E2 = "_fbp", k2 = "fbp", I2 = "fbclid", T2 = [{ prefix: "", query: "fbclid", ebp_path: "clickID" }], D2 = { params: T2 }, x2 = false;
          function $2(e3) {
            var t4 = l2.isInTestPageLoadLevelExperiment(u2);
            if (t4) {
              var n4 = d2();
              return new Date(n4 + Math.round(e3)).toUTCString();
            }
            return new Date(Date.now() + Math.round(e3)).toUTCString();
          }
          function P2(e3) {
            var n4 = m2.getComparedCookieRaw(e3);
            return typeof n4 != "string" || n4 === "" ? null : t3.unpack(n4);
          }
          function N2(e3, t4) {
            return e3.slice(e3.length - 1 - t4).join(".");
          }
          function M2(e3, t4, r4, o3) {
            return "".concat(e3, "=").concat(t4, ";") + "expires=".concat($2(o3), ";") + "domain=.".concat(r4, ";") + "".concat(n3() ? "SameSite=Lax;" : "") + "path=/";
          }
          function w2(e3, t4, r4, o3) {
            return "".concat(e3, "=").concat(t4, ";") + "max-age=".concat(Math.floor(o3 / C2), ";") + "domain=.".concat(r4, ";") + "".concat(n3() ? "SameSite=Lax;" : "") + "path=/";
          }
          function A2(e3, t4, n4) {
            var r4 = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : h2, o3 = encodeURIComponent(t4);
            try {
              m2.setComparedCookieRaw(M2(e3, o3, n4, r4));
            } catch (e4) {
              i3("Fail to write cookie: " + e4.message);
            }
            var a3 = P2(e3);
            if (a3 == null) {
              var s3 = l2.isInTestPageLoadLevelExperiment(u2);
              if (s3) try {
                m2.setComparedCookieRaw(w2(e3, o3, n4, r4));
              } catch (e4) {
                i3("Fail to write cookie with max-age: " + e4.message);
              }
            }
          }
          function F2(t4, n4) {
            var r4 = e2.location.hostname, o3 = r4.split(".");
            if (n4.subdomainIndex == null) throw new Error("Subdomain index not set on cookie.");
            var a3 = N2(o3, n4.subdomainIndex);
            return A2(t4, n4.pack(), a3, h2), m2.updateCookieCache(t4, n4.pack()), n4;
          }
          function O2(n4, r4) {
            for (var o3 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : h2, a3 = e2.location.hostname, i4 = a3.split("."), l3 = new t3(r4), s3 = 0; s3 < i4.length; s3++) {
              var u3 = N2(i4, s3);
              l3.subdomainIndex = s3, A2(n4, l3.pack(), u3, o3);
              var c3 = m2.getComparedCookieRaw(n4);
              if (c3 != null && c3 != "" && t3.unpack(c3) != null) return m2.updateCookieCache(n4, l3.pack()), l3;
            }
            return m2.updateCookieCache(n4, l3.pack()), l3;
          }
          function B2(e3, n4) {
            try {
              if (!g2()) return;
              var r4 = _2(y2);
              r4 == null ? r4 = "" : r4 = String(r4);
              var o3 = t3.unpack(e3), a3 = o3 == null ? null : o3.payload;
              if (r4 !== "" && a3 != null) {
                var l3 = r4.split(",").some(function(e4) {
                  var n5 = t3.unpack(e4);
                  return n5 != null && n5.payload === a3;
                });
                if (l3) return r4;
              }
              var s3 = Date.now();
              s3 = typeof s3 == "number" ? s3 : (/* @__PURE__ */ new Date()).getTime();
              var u3 = r4.split(",").slice(0, n4 - 1).map(function(e4) {
                return t3.unpack(e4);
              }).filter(function(e4) {
                return e4 != null && e4.creationTime != null && s3 - e4.creationTime < h2;
              }).map(function(e4) {
                return e4 && e4.pack();
              }).filter(function(e4) {
                return e4 != null && e4 !== "";
              }), c3 = [e3].concat(R(u3)).join(",");
              return f2(y2, c3), c3;
            } catch (e4) {
              var d3 = e4 instanceof Error ? e4.message : String(e4), m3 = new Error("[Multi Fbc Error] Error in adding multi fbc: " + d3);
              e4 instanceof Error && e4.stack != null && (m3.stack = e4.stack), i3(m3, "pixel", "cookie");
            }
          }
          o2.exports = { addToMultiFbcQueue: B2, MULTI_FBC_KEY: y2, buildCookieString: M2, readPackedCookie: P2, writeNewCookie: O2, writeExistingCookie: F2, CLICK_ID_PARAMETER: I2, CLICKTHROUGH_COOKIE_NAME: b2, CLICKTHROUGH_COOKIE_PARAM: v2, DOMAIN_SCOPED_BROWSER_ID_COOKIE_NAME: E2, DOMAIN_SCOPED_BROWSER_ID_COOKIE_PARAM: k2, DEFAULT_FBC_PARAMS: T2, DEFAULT_FBC_PARAM_CONFIG: D2, DEFAULT_ENABLE_FBC_PARAM_SPLIT: x2, MULTI_CLICKTHROUGH_COOKIE_PARAM: S2, NINETY_DAYS_IN_MS: h2, AEM_SOURCE_PAYLOAD_KEY: L2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsPixelPIIConstants", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsUtils"), t3 = e3.keys, n3 = e3.map, r3 = { ct: "ct", city: "ct", dob: "db", dobd: "dobd", dobm: "dobm", doby: "doby", email: "em", fn: "fn", f_name: "fn", gen: "ge", ln: "ln", l_name: "ln", phone: "ph", st: "st", state: "st", zip: "zp", zip_code: "zp", pn: "ph", primaryphone: "ph", user_email: "em", emailaddress: "em", email_sha256: "em", email_paypal: "em", consent_global_email_nl: "em", consent_global_email_drip: "em", consent_fide_email_nl: "em", consent_fide_email_drip: "em", bd: "db", birthday: "db", dateofbirth: "db", gender: "ge", firstname: "fn", lastname: "ln", postal: "zp", cn: "country", extern_id: "external_id", external_id: "external_id" }, i3 = { em: ["email", "email_address", "emailaddress", "user_email", "consent_global_email_nl", "consent_global_email_drip", "consent_fide_email_nl", "consent_fide_email_drip", "email_sha256", "email_paypal"], ph: ["primaryphone", "primary_phone", "pn", "phone", "phone_number", "tel", "mobile"], ln: ["lastname", "last_name", "surname", "lastnameeng"], fn: ["f_name", "firstname", "first_name", "firstnameeng", "name", "profile_name", "account_name", "fbq_custom_name"], ge: ["gender", "gen", "$gender"], db: ["dob", "bd", "birthday", "d0b", "dateofbirth"], ct: ["city", "$city"], st: ["state", "$state"], zp: ["zipcode", "zip_code", "zip", "postcode", "post_code", "postal"], country: ["cn"], external_id: ["uid", "userid"] }, l2 = { CITY: ["city"], COUNTRY: ["country"], DATE: ["date", "dt", "day", "dobd"], DOB: ["birth", "bday", "bdate", "bmonth", "byear", "dob"], EMAIL: ["email"], FEMALE: ["female", "girl", "woman"], FIRST_NAME: ["firstname", "fn", "fname", "givenname", "forename"], GENDER_FIELDS: ["gender", "gen", "sex"], GENDER_VALUES: ["male", "boy", "man", "female", "girl", "woman"], LAST_NAME: ["lastname", "ln", "lname", "surname", "sname", "familyname"], MALE: ["male", "boy", "man"], MONTH: ["month", "mo", "mnth", "dobm"], NAME: ["name", "fullname"], PHONE_NUMBER: ["phone", "mobile", "contact"], RESTRICTED: ["ssn", "unique", "cc", "card", "cvv", "cvc", "cvn", "creditcard", "billing", "security", "social", "pass"], STATE: ["state", "province"], USERNAME: ["username"], YEAR: ["year", "yr", "doby"], ZIP_CODE: ["zip", "zcode", "pincode", "pcode", "postalcode", "postcode"] }, s2 = { male: "m", man: "m", boy: "m", guy: "m", he: "m", him: "m", female: "f", woman: "f", girl: "f", gal: "f", she: "f", her: "f" }, u2 = { alabama: "al", alaska: "ak", arizona: "az", arkansas: "ar", california: "ca", colorado: "co", connecticut: "ct", delaware: "de", florida: "fl", georgia: "ga", hawaii: "hi", idaho: "id", illinois: "il", indiana: "in", iowa: "ia", kansas: "ks", kentucky: "ky", louisiana: "la", maine: "me", maryland: "md", massachusetts: "ma", michigan: "mi", minnesota: "mn", mississippi: "ms", missouri: "mo", montana: "mt", nebraska: "ne", nevada: "nv", newhampshire: "nh", newjersey: "nj", newmexico: "nm", newyork: "ny", northcarolina: "nc", northdakota: "nd", ohio: "oh", oklahoma: "ok", oregon: "or", pennsylvania: "pa", rhodeisland: "ri", southcarolina: "sc", southdakota: "sd", tennessee: "tn", texas: "tx", utah: "ut", vermont: "vt", virginia: "va", washington: "wa", westvirginia: "wv", wisconsin: "wi", wyoming: "wy" }, c2 = { ontario: "on", quebec: "qc", britishcolumbia: "bc", alberta: "ab", saskatchewan: "sk", manitoba: "mb", novascotia: "ns", newbrunswick: "nb", princeedwardisland: "pe", newfoundlandandlabrador: "nl", yukon: "yt", northwestterritories: "nt", nunavut: "nu" }, d2 = v(v({}, c2), u2), m2 = { unitedstates: "us", usa: "us", ind: "in", afghanistan: "af", alandislands: "ax", albania: "al", algeria: "dz", americansamoa: "as", andorra: "ad", angola: "ao", anguilla: "ai", antarctica: "aq", antiguaandbarbuda: "ag", argentina: "ar", armenia: "am", aruba: "aw", australia: "au", austria: "at", azerbaijan: "az", bahamas: "bs", bahrain: "bh", bangladesh: "bd", barbados: "bb", belarus: "by", belgium: "be", belize: "bz", benin: "bj", bermuda: "bm", bhutan: "bt", boliviaplurinationalstateof: "bo", bolivia: "bo", bonairesinteustatinsandsaba: "bq", bosniaandherzegovina: "ba", botswana: "bw", bouvetisland: "bv", brazil: "br", britishindianoceanterritory: "io", bruneidarussalam: "bn", brunei: "bn", bulgaria: "bg", burkinafaso: "bf", burundi: "bi", cambodia: "kh", cameroon: "cm", canada: "ca", capeverde: "cv", caymanislands: "ky", centralafricanrepublic: "cf", chad: "td", chile: "cl", china: "cn", christmasisland: "cx", cocoskeelingislands: "cc", colombia: "co", comoros: "km", congo: "cg", congothedemocraticrepublicofthe: "cd", democraticrepublicofthecongo: "cd", cookislands: "ck", costarica: "cr", cotedivoire: "ci", ivorycoast: "ci", croatia: "hr", cuba: "cu", curacao: "cw", cyprus: "cy", czechrepublic: "cz", denmark: "dk", djibouti: "dj", dominica: "dm", dominicanrepublic: "do", ecuador: "ec", egypt: "eg", elsalvador: "sv", equatorialguinea: "gq", eritrea: "er", estonia: "ee", ethiopia: "et", falklandislandsmalvinas: "fk", faroeislands: "fo", fiji: "fj", finland: "fi", france: "fr", frenchguiana: "gf", frenchpolynesia: "pf", frenchsouthernterritories: "tf", gabon: "ga", gambia: "gm", georgia: "ge", germany: "de", ghana: "gh", gibraltar: "gi", greece: "gr", greenland: "gl", grenada: "gd", guadeloupe: "gp", guam: "gu", guatemala: "gt", guernsey: "gg", guinea: "gn", guineabissau: "gw", guyana: "gy", haiti: "ht", heardislandandmcdonaldislands: "hm", holyseevaticancitystate: "va", vatican: "va", honduras: "hn", hongkong: "hk", hungary: "hu", iceland: "is", india: "in", indonesia: "id", iranislamicrepublicof: "ir", iran: "ir", iraq: "iq", ireland: "ie", isleofman: "im", israel: "il", italy: "it", jamaica: "jm", japan: "jp", jersey: "je", jordan: "jo", kazakhstan: "kz", kenya: "ke", kiribati: "ki", koreademocraticpeoplesrepublicof: "kp", northkorea: "kp", korearepublicof: "kr", southkorea: "kr", kuwait: "kw", kyrgyzstan: "kg", laopeoplesdemocraticrepublic: "la", laos: "la", latvia: "lv", lebanon: "lb", lesotho: "ls", liberia: "lr", libya: "ly", liechtenstein: "li", lithuania: "lt", luxembourg: "lu", macao: "mo", macedoniatheformeryugoslavrepublicof: "mk", macedonia: "mk", madagascar: "mg", malawi: "mw", malaysia: "my", maldives: "mv", mali: "ml", malta: "mt", marshallislands: "mh", martinique: "mq", mauritania: "mr", mauritius: "mu", mayotte: "yt", mexico: "mx", micronesiafederatedstatesof: "fm", micronesia: "fm", moldovarepublicof: "md", moldova: "md", monaco: "mc", mongolia: "mn", montenegro: "me", montserrat: "ms", morocco: "ma", mozambique: "mz", myanmar: "mm", namibia: "na", nauru: "nr", nepal: "np", netherlands: "nl", newcaledonia: "nc", newzealand: "nz", nicaragua: "ni", niger: "ne", nigeria: "ng", niue: "nu", norfolkisland: "nf", northernmarianaislands: "mp", norway: "no", oman: "om", pakistan: "pk", palau: "pw", palestinestateof: "ps", palestine: "ps", panama: "pa", papuanewguinea: "pg", paraguay: "py", peru: "pe", philippines: "ph", pitcairn: "pn", poland: "pl", portugal: "pt", puertorico: "pr", qatar: "qa", reunion: "re", romania: "ro", russianfederation: "ru", russia: "ru", rwanda: "rw", saintbarthelemy: "bl", sainthelenaascensionandtristandacunha: "sh", saintkittsandnevis: "kn", saintlucia: "lc", saintmartinfrenchpart: "mf", saintpierreandmiquelon: "pm", saintvincentandthegrenadines: "vc", samoa: "ws", sanmarino: "sm", saotomeandprincipe: "st", saudiarabia: "sa", senegal: "sn", serbia: "rs", seychelles: "sc", sierraleone: "sl", singapore: "sg", sintmaartenductchpart: "sx", slovakia: "sk", slovenia: "si", solomonislands: "sb", somalia: "so", southafrica: "za", southgeorgiaandthesouthsandwichislands: "gs", southsudan: "ss", spain: "es", srilanka: "lk", sudan: "sd", suriname: "sr", svalbardandjanmayen: "sj", eswatini: "sz", swaziland: "sz", sweden: "se", switzerland: "ch", syrianarabrepublic: "sy", syria: "sy", taiwanprovinceofchina: "tw", taiwan: "tw", tajikistan: "tj", tanzaniaunitedrepublicof: "tz", tanzania: "tz", thailand: "th", timorleste: "tl", easttimor: "tl", togo: "tg", tokelau: "tk", tonga: "to", trinidadandtobago: "tt", tunisia: "tn", turkey: "tr", turkmenistan: "tm", turksandcaicosislands: "tc", tuvalu: "tv", uganda: "ug", ukraine: "ua", unitedarabemirates: "ae", unitedkingdom: "gb", unitedstatesofamerica: "us", unitedstatesminoroutlyingislands: "um", uruguay: "uy", uzbekistan: "uz", vanuatu: "vu", venezuelabolivarianrepublicof: "ve", venezuela: "ve", vietnam: "vn", virginislandsbritish: "vg", virginislandsus: "vi", wallisandfutuna: "wf", westernsahara: "eh", yemen: "ye", zambia: "zm", zimbabwe: "zw" }, p2 = /^\+?\d{1,4}[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/, _2 = /^[\w!#$%&\'*+/=?^`{|}~-]+(?:\.[\w!#$%&\'*+/=?^`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i, f2 = /^\d{5}(?:[-\s]\d{4})?$/, g2 = Object.freeze({ US: "^\\d{5}$" }), h2 = n3(t3(g2), function(e4) {
            return g2[e4];
          }), y2 = {};
          y2["^\\d{1,2}/\\d{1,2}/\\d{4}$"] = ["DD/MM/YYYY", "MM/DD/YYYY"], y2["^\\d{1,2}-\\d{1,2}-\\d{4}$"] = ["DD-MM-YYYY", "MM-DD-YYYY"], y2["^\\d{4}/\\d{1,2}/\\d{1,2}$"] = ["YYYY/MM/DD"], y2["^\\d{4}-\\d{1,2}-\\d{1,2}$"] = ["YYYY-MM-DD"], y2["^\\d{1,2}/\\d{1,2}/\\d{2}$"] = ["DD/MM/YY", "MM/DD/YY"], y2["^\\d{1,2}-\\d{1,2}-\\d{2}$"] = ["DD-MM-YY", "MM-DD-YY"], y2["^\\d{2}/\\d{1,2}/\\d{1,2}$"] = ["YY/MM/DD"], y2["^\\d{2}-\\d{1,2}-\\d{1,2}$"] = ["YY-MM-DD"];
          var C2 = ["MM-DD-YYYY", "MM/DD/YYYY", "DD-MM-YYYY", "DD/MM/YYYY", "YYYY-MM-DD", "YYYY/MM/DD", "MM-DD-YY", "MM/DD/YY", "DD-MM-YY", "DD/MM/YY", "YY-MM-DD", "YY/MM/DD"];
          o2.exports = { COUNTRY_MAPPINGS: m2, EMAIL_REGEX: _2, PHONE_NUMBER_REGEX: p2, POSSIBLE_FEATURE_FIELDS: l2, GENDER_SYNONYMS: s2, PII_KEY_ALIAS_TO_SHORT_CODE: r3, SIGNALS_FBEVENTS_DATE_FORMATS: C2, VALID_DATE_REGEX_FORMATS: y2, ZIP_REGEX_VALUES: h2, ZIP_CODE_REGEX: f2, STATE_MAPPINGS: d2, PII_KEYS_TO_ALIASES_EXPANDED: i3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsPixelPIIUtils", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsCensor"), n3 = e3.censorPII, r3 = a2.getFbeventsModules("SignalsFBEventsNormalizers"), i3 = a2.getFbeventsModules("SignalsFBEventsPixelPIISchema"), l2 = a2.getFbeventsModules("SignalsFBEventsUtils"), s2 = a2.getFbeventsModules("SignalsFBEventsGuardrail"), u2 = a2.getFbeventsModules("SignalsFBEventsLogging"), c2 = u2.logTaggedError, d2 = a2.getFbeventsModules("signalsFBEventsTryOr"), m2 = a2.getFbeventsModules("signalsFBEventsGetIsWebWorker"), p2 = a2.getFbeventsModules("normalizeSignalsFBEventsEmailType"), _2 = a2.getFbeventsModules("normalizeSignalsFBEventsPostalCodeType"), f2 = a2.getFbeventsModules("normalizeSignalsFBEventsPhoneNumberType"), g2 = a2.getFbeventsModules("SignalsFBEventsPhoneValueEligibility"), h2 = g2.shouldDropInvalidPhoneValue, y2 = a2.getFbeventsModules("normalizeSignalsFBEventsStringType"), C2 = y2.normalizeName, b2 = y2.normalizeCity, R2 = y2.normalizeState, L2 = a2.getFbeventsModules("SignalsPixelPIIConstants"), E2 = L2.EMAIL_REGEX, k2 = L2.GENDER_SYNONYMS, I2 = L2.POSSIBLE_FEATURE_FIELDS, T2 = L2.PII_KEY_ALIAS_TO_SHORT_CODE, D2 = L2.PII_KEYS_TO_ALIASES_EXPANDED, x2 = L2.ZIP_REGEX_VALUES, $2 = L2.ZIP_CODE_REGEX, P2 = L2.STATE_MAPPINGS, N2 = L2.COUNTRY_MAPPINGS, M2 = a2.getFbeventsModules("SignalsPixelRestrictedValue"), w2 = M2.isRestrictedValue, A2 = a2.getFbeventsModules("signalsFBEventsPhoneShape"), F2 = A2.isPhoneShaped, W2 = A2.matchesPhoneShape, q2 = l2.some, U2 = l2.stringIncludes, V2 = l2.keys, H2 = l2.filter, G2 = T2;
          function z(e4) {
            var t3 = e4.id, n4 = e4.keyword, r4 = e4.name, o3 = e4.placeholder, a3 = e4.value;
            return n4.length > 2 ? U2(r4, n4) || U2(t3, n4) || U2(o3, n4) || U2(a3, n4) : r4 === n4 || t3 === n4 || o3 === n4 || a3 === n4;
          }
          function j(e4) {
            var t3 = e4.id, n4 = e4.keywords, r4 = e4.name, o3 = e4.placeholder, a3 = e4.value;
            return q2(n4, function(e5) {
              return z({ id: t3, keyword: e5, name: r4, placeholder: o3, value: a3 });
            });
          }
          function K(e4) {
            return e4 != null && typeof e4 == "string" && E2.test(e4);
          }
          var Q = /[\uFF01-\uFF5E]/g, X = /[\u2024\u3002\uFE52\uFF61]/g, Y = /%40|&#0*64;|&#x0*40;|&commat;|\\u0040|\\x40/gi, J = /%2e|&#0*46;|&#x0*2e;|&period;|\\u002e|\\x2e/gi, Z = 0;
          function ee() {
            return Z;
          }
          function te(e4) {
            var t3 = e4.replace(Q, function(e5) {
              return String.fromCharCode(e5.charCodeAt(0) - 65248);
            }).replace(/\uFE6B/g, "@").replace(X, ".");
            return t3.indexOf("@") >= 0 ? t3 : t3.replace(Y, "@").replace(J, ".");
          }
          function ne(e4) {
            var t3 = e4;
            return typeof t3 == "number" && typeof t3.toString == "function" && (t3 = t3.toString()), t3 != null && typeof t3 == "string" && t3.length > 6 && W2(t3, false);
          }
          function re(e4) {
            var t3 = e4;
            return typeof t3 == "number" && typeof t3.toString == "function" && (t3 = t3.toString()), t3 != null && typeof t3 == "string" && $2.test(t3);
          }
          function oe(e4) {
            var t3 = e4.value, n4 = e4.parentElement, r4 = e4.previousElementSibling, o3 = null;
            if ((r4 instanceof HTMLInputElement || r4 instanceof HTMLTextAreaElement) && (o3 = r4.value), o3 == null || typeof o3 != "string" || n4 == null) return null;
            var a3 = n4.innerText != null ? n4.innerText : n4.textContent;
            if (a3 == null || a3.indexOf("@") < 0) return null;
            var i4 = "".concat(o3, "@").concat(t3);
            return E2.test(i4) ? i4 : null;
          }
          function ae(e4) {
            try {
              var t3 = e4.value;
              if (t3 == null || t3 === "") return null;
              for (var n4 = e4.parentElement, r4 = null; n4 != null; ) {
                if (n4 instanceof HTMLFormElement) {
                  r4 = n4;
                  break;
                }
                n4 = n4.parentElement;
              }
              if (r4 == null) return null;
              for (var o3 = r4.querySelectorAll("input,textarea"), a3 = null, i4 = 0; i4 < o3.length; i4++) {
                var l3 = o3[i4];
                if (l3 === e4) break;
                (l3 instanceof HTMLInputElement || l3 instanceof HTMLTextAreaElement) && (a3 = l3);
              }
              if (a3 == null) return null;
              var s3 = a3.value;
              if (s3 == null || s3 === "") return null;
              var u3 = "".concat(s3, "@").concat(t3);
              return E2.test(u3) ? u3 : null;
            } catch (e5) {
              return c2(e5, "split_email_form_scan"), null;
            }
          }
          function ie(e4) {
            var t3 = oe(e4);
            return t3 != null ? t3 : ae(e4);
          }
          var le = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.con": "gmail.com", "gmail.co": "gmail.com", "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.con": "hotmail.com", "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.con": "yahoo.com", "outlok.com": "outlook.com", "outloo.com": "outlook.com", "iclould.com": "icloud.com", gmailcom: "gmail.com", hotmailcom: "hotmail.com", yahoocom: "yahoo.com", outlookcom: "outlook.com" };
          function se(e4) {
            var t3 = e4.lastIndexOf("@");
            if (t3 < 0) return e4;
            var n4 = e4.slice(t3 + 1), r4 = le[n4];
            return r4 != null ? "".concat(e4.slice(0, t3), "@").concat(r4) : e4;
          }
          var ue = ["correo", "\u96FB\u5B50\u4FE1\u7BB1", "\u4FE1\u7BB1", "\uC774\uBA54\uC77C", "\uBA54\uC77C"];
          function ce(e4) {
            var t3 = e4 instanceof HTMLInputElement ? e4.type.toLowerCase() : "";
            return t3 === "email" ? true : Je(e4) === "em" || ut(e4) === "em";
          }
          function de(e4, t3) {
            return ce(e4) || it(e4, t3) === "em" || lt(e4) === "em";
          }
          function me(e4, t3) {
            var n4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r4 = n4.expandedKeywords, o3 = r4 === void 0 ? false : r4, a3 = n4.extendedSignals, i4 = a3 === void 0 ? false : a3, l3 = t3 instanceof HTMLInputElement ? t3.type.toLowerCase() : "", s3 = t3.getAttribute("autocomplete"), u3 = s3 != null ? s3.toLowerCase() : "";
            if (l3 === "email" || u3 === "email") return true;
            var c3 = e4.name, d3 = e4.id, m3 = e4.placeholder, p3 = o3 ? I2.EMAIL.concat(ue) : I2.EMAIL;
            return j({ id: d3, keywords: p3, name: c3, placeholder: m3 }) ? true : i4 && de(t3, e4.value);
          }
          function pe(e4, t3, n4) {
            try {
              var r4 = n4, o3 = e4.value;
              if (K(o3)) return r4 ? se(o3) : o3;
              var a3 = n4 ? ie(t3) : oe(t3);
              if (a3 != null) return a3;
              if (r4 && o3.indexOf(",") >= 0) {
                for (var i4 = o3.split(","), l3 = i4.length >= 2, s3 = 0; s3 < i4.length; s3++) if (!K(i4[s3].trim())) {
                  l3 = false;
                  break;
                }
                if (l3) return Z++, se(i4[0].trim());
              }
              var u3 = n4, d3 = n4;
              if (r4 && me(e4, t3, { expandedKeywords: u3, extendedSignals: d3 })) {
                var m3 = se(o3);
                if (K(m3)) return m3;
              }
              return null;
            } catch (t4) {
              c2(t4, "email_field_keyword_detection");
              var p3 = e4.value;
              return K(p3) ? p3 : null;
            }
          }
          var _e = H2(I2.PHONE_NUMBER, function(e4) {
            return e4 !== "contact";
          });
          function fe(e4, t3) {
            var n4 = e4.name, r4 = e4.id, o3 = e4.placeholder;
            return t3 === "postal-code" || j({ id: r4, keywords: I2.ZIP_CODE, name: n4, placeholder: o3 });
          }
          var ge = ["telefon", "tel\xE9fon", "celular", "\u96FB\u8A71"], he = ["tel", "cell"], ye = ["\u7535\u8BDD", "\u96FB\u8A71", "\u624B\u673A", "\u624B\u6A5F", "\u643A\u5E2F", "\uC804\uD654", "\uD734\uB300\uD3F0", "\uD578\uB4DC\uD3F0", "\u0442\u0435\u043B\u0435\u0444\u043E\u043D", "\u03C4\u03B7\u03BB\u03AD\u03C6\u03C9\u03BD", "\u03C4\u03B7\u03BB\u03B5\u03C6\u03CE\u03BD", "\u03C4\u03B7\u03BB\u03B5\u03C6\u03C9\u03BD", "\u03BA\u03B9\u03BD\u03B7\u03C4", "\u0647\u0627\u062A\u0641", "\u062C\u0648\u0627\u0644", "\u0645\u0648\u0628\u0627\u064A\u0644", "\u062A\u0644\u0641\u0646", "\u0645\u0648\u0628\u0627\u06CC\u0644", "\u0641\u0648\u0646", "\u05D8\u05DC\u05E4\u05D5\u05DF", "\u05E0\u05D9\u05D9\u05D3", "\u092B\u094B\u0928", "\u092B\u093C\u094B\u0928", "\u092E\u094B\u092C\u093E\u0907\u0932", "\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C", "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23", "\u0111i\u1EC7ntho\u1EA1i", "dienthoai", "telefoon", "mobiel", "mobil", "handy", "puhelin", "telepon", "ponsel", "m\xF3vil", "movil", "telem\xF3vel", "telemovel", "cellulare", "portable"];
          function Ce(e4, t3) {
            var n4 = e4.name, r4 = e4.id, o3 = e4.placeholder;
            return q2(t3, function(e5) {
              return n4 === e5 || r4 === e5 || o3 === e5;
            });
          }
          function be(e4, t3) {
            var n4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, r4 = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false, o3 = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : null, a3 = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false, i4 = e4.name, l3 = e4.id, s3 = e4.placeholder, u3 = e4.value, c3 = r4 ? fe(e4, o3) : u3.length <= 6 && I2.ZIP_CODE.includes(l3);
            return a3 && (Ce(e4, he) || j({ id: l3, keywords: ge, name: i4, placeholder: s3 })) ? true : t3 === "tel" && !c3 || j({ id: l3, keywords: n4 ? _e : I2.PHONE_NUMBER, name: i4, placeholder: s3 });
          }
          function ve(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.FIRST_NAME, name: t3, placeholder: r4 });
          }
          function Se(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.LAST_NAME, name: t3, placeholder: r4 });
          }
          function Re(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.NAME, name: t3, placeholder: r4 }) && !j({ id: n4, keywords: I2.USERNAME, name: t3, placeholder: r4 });
          }
          function Le(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.CITY, name: t3, placeholder: r4 });
          }
          function Ee(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.STATE, name: t3, placeholder: r4 });
          }
          function ke(e4) {
            var t3 = e4.name, n4 = e4.id, r4 = e4.placeholder;
            return j({ id: n4, keywords: I2.COUNTRY, name: t3, placeholder: r4 });
          }
          function Ie(e4, t3, n4) {
            var r4 = e4.name, o3 = e4.id, a3 = e4.placeholder, i4 = e4.value;
            return (t3 === "checkbox" || t3 === "radio") && n4 === true ? j({ id: o3, keywords: I2.GENDER_VALUES, name: r4, placeholder: a3, value: i4 }) : t3 === "text" ? j({ id: o3, keywords: I2.GENDER_FIELDS, name: r4, placeholder: a3 }) : false;
          }
          function Te(e4, t3) {
            var n4 = e4.name, r4 = e4.id;
            return t3 !== "" && q2(x2, function(e5) {
              var n5 = t3.match(String(e5));
              return n5 != null && n5[0] === t3;
            }) || j({ id: r4, keywords: I2.ZIP_CODE, name: n4 });
          }
          function De(e4) {
            var t3 = e4.name, n4 = e4.id;
            return j({ id: n4, keywords: I2.RESTRICTED, name: t3 });
          }
          var xe = ["externalid", "externid", "userid", "subscriptionid", "leadid", "orderid", "fbloginid", "partnerid", "madid", "uid", "fbp", "fbc"];
          function $e(e4) {
            return Pe(e4.name) || Pe(e4.id);
          }
          function Pe(e4) {
            var t3 = { id: "", name: qe(e4) };
            return De(t3) || j({ id: t3.id, keywords: xe, name: t3.name });
          }
          var Ne = ["current-password", "new-password", "one-time-code"], Me = ["code", "otp", "accountnum", "accountno", "acctnum", "acctno", "bankaccount"], we = ["pw", "pwd", "acct", "account"];
          function Ae(e4) {
            var t3 = "aam_page_input_phone_veto";
            return d2(t3, true, function() {
              var t4 = Ye(e4);
              return t4 != null && (Ne.indexOf(t4) >= 0 || t4.indexOf("cc-") === 0);
            }) || d2(t3, true, function() {
              var t4 = qe(e4.id), n4 = qe(e4.name);
              return j({ id: t4, keywords: Me, name: n4 }) || Ce({ id: t4, name: n4 }, we) || n4.endsWith("pin") || t4.endsWith("pin");
            });
          }
          var Fe = H2(I2.RESTRICTED, function(e4) {
            return e4 !== "billing";
          });
          function Oe(e4) {
            var t3 = e4.name, n4 = e4.id;
            return j({ id: n4, keywords: Fe, name: t3 });
          }
          function Be(e4, t3, n4) {
            try {
              return !Oe(e4) && !Oe(t3) && typeof n4 == "string" && !w2(n4);
            } catch (e5) {
              return c2(e5, "billing_field_unblock"), false;
            }
          }
          function We(e4, t3) {
            try {
              return ce(e4) && typeof t3 == "string" && !w2(t3);
            } catch (e5) {
              return c2(e5, "email_phone_coverage"), false;
            }
          }
          function qe(e4) {
            return e4.trim().toLowerCase().replace(/[_-]/g, "");
          }
          function Ue(e4) {
            return e4.trim().toLowerCase().replace(/[_\-\s]/g, "");
          }
          function Ve(e4) {
            return e4.trim().toLowerCase();
          }
          function He(e4) {
            return q2(I2.MALE, function(t3) {
              return t3 === e4;
            }) ? "m" : q2(I2.FEMALE, function(t3) {
              return t3 === e4;
            }) ? "f" : "";
          }
          function Ge(e4, t3) {
            if (t3) try {
              var n4 = k2[e4];
              if (n4 != null) return n4;
            } catch (e5) {
              c2(e5, "gender_synonyms");
            }
            return He(e4);
          }
          function ze(e4) {
            var t3 = e4.toLowerCase();
            return G2[t3] !== void 0 ? G2[t3] : t3;
          }
          var je = (function() {
            for (var e4 = {}, t3 = 0, n4 = Object.entries(D2); t3 < n4.length; t3++) {
              var r4 = B(n4[t3], 2), o3 = r4[0], a3 = r4[1];
              if (Array.isArray(a3)) {
                var i4 = O(a3), l3;
                try {
                  for (i4.s(); !(l3 = i4.n()).done; ) {
                    var s3 = l3.value;
                    typeof s3 == "string" && e4[s3] === void 0 && (e4[s3] = o3);
                  }
                } catch (e5) {
                  i4.e(e5);
                } finally {
                  i4.f();
                }
              }
            }
            for (var u3 = 0, c3 = Object.entries(G2); u3 < c3.length; u3++) {
              var d3 = B(c3[u3], 2), m3 = d3[0], p3 = d3[1];
              typeof p3 == "string" && (e4[m3] = p3);
            }
            return e4;
          })();
          function Ke(e4) {
            var t3 = e4.toLowerCase();
            return je[t3] !== void 0 ? je[t3] : t3;
          }
          function Qe(e4, t3) {
            var n4 = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false, o3 = ze(e4), a3 = i3[o3];
            (a3 == null || a3.length === 0) && (a3 = i3.default);
            var l3 = r3[a3.type];
            if (l3 == null) return null;
            var s3 = l3(t3, a3.typeParams, n4);
            return s3 != null && s3 !== "" ? s3 : null;
          }
          var Xe = { email: "em", tel: "ph", "tel-national": "ph", "given-name": "fn", "family-name": "ln", "postal-code": "zp", "address-level2": "ct", "address-level1": "st" };
          function Ye(e4) {
            var t3 = e4.getAttribute("autocomplete");
            if (t3 == null || t3 === "") return null;
            var n4 = t3.toLowerCase().trim().split(/\s+/), r4 = n4.length - 1;
            return n4[r4] === "webauthn" && r4 > 0 && r4--, n4[r4];
          }
          function Je(e4) {
            try {
              var t3 = Ye(e4);
              if (t3 == null) return null;
              var n4 = Xe[t3];
              return n4 != null ? n4 : null;
            } catch (e5) {
              return c2(e5, "autocomplete_field_classification"), null;
            }
          }
          function Ze(e4) {
            var n4 = e4.getAttribute("aria-label");
            if (n4 != null && n4.trim() !== "") return n4;
            var r4 = e4.getAttribute("aria-labelledby");
            if (r4 != null && r4.trim() !== "") {
              for (var o3 = r4.trim().split(/\s+/), a3 = "", i4 = 0; i4 < o3.length; i4++) {
                var l3 = t2.getElementById(o3[i4]);
                l3 != null && l3.textContent != null && (a3 += " ".concat(l3.textContent));
              }
              if (a3.trim() !== "") return a3;
            }
            if (m2()) return null;
            var s3 = e4.labels;
            if (s3 != null && s3.length > 0) {
              for (var u3 = "", c3 = 0; c3 < s3.length; c3++) {
                var d3 = s3[c3].textContent;
                d3 != null && (u3 += " ".concat(d3));
              }
              if (u3.trim() !== "") return u3;
            }
            return null;
          }
          var et = [{ code: "em", keywords: I2.EMAIL }, { code: "ph", keywords: I2.PHONE_NUMBER }, { code: "fn", keywords: I2.FIRST_NAME }, { code: "ln", keywords: I2.LAST_NAME }, { code: "ct", keywords: I2.CITY }, { code: "st", keywords: I2.STATE }, { code: "zp", keywords: I2.ZIP_CODE }], tt = I2.EMAIL.concat(ue), nt = I2.PHONE_NUMBER.concat(ge), rt = [{ code: "em", keywords: tt }, { code: "ph", keywords: nt }, { code: "fn", keywords: I2.FIRST_NAME }, { code: "ln", keywords: I2.LAST_NAME }, { code: "ct", keywords: I2.CITY }, { code: "st", keywords: I2.STATE }, { code: "zp", keywords: I2.ZIP_CODE }];
          function ot(e4) {
            return e4.toLowerCase().replace(/[\s_\-.,:;/\\()[\]{}|*+?!\"\']/g, "");
          }
          function at(e4, t3, n4) {
            var r4 = j({ id: e4, keywords: tt, name: e4 });
            return r4 ? K(t3) ? "em" : !ce(n4) && F2(t3, true) ? "ph" : null : null;
          }
          function it(e4) {
            var t3 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
            try {
              var n4 = Ze(e4);
              if (n4 == null) return null;
              var r4 = ot(n4);
              if (r4 === "") return null;
              var o3 = rt, a3 = at(r4, t3, e4);
              if (a3 != null) return a3;
              for (var i4 = 0; i4 < o3.length; i4++) {
                var l3 = o3[i4];
                if (j({ id: r4, keywords: l3.keywords, name: r4 })) return l3.code;
              }
              return null;
            } catch (e5) {
              return c2(e5, "email_phone_coverage"), null;
            }
          }
          function lt(e4) {
            try {
              var t3 = e4.attributes;
              if (t3 == null) return null;
              for (var n4 = "", r4 = 0; r4 < t3.length; r4++) {
                var o3 = t3[r4];
                o3 != null && o3.name != null && o3.name.indexOf("data-") === 0 && (n4 += " ".concat(o3.name.slice(5)), o3.value != null && o3.value !== "" && (n4 += " ".concat(o3.value)));
              }
              var a3 = n4.toLowerCase().replace(/[^a-z0-9]/g, "");
              if (a3 === "") return null;
              for (var i4 = 0; i4 < et.length; i4++) {
                var l3 = et[i4];
                if (j({ id: a3, keywords: l3.keywords, name: a3 })) return l3.code;
              }
              return null;
            } catch (e5) {
              return c2(e5, "data_attribute_classification"), null;
            }
          }
          var st = { email: "em", tel: "ph" };
          function ut(e4) {
            try {
              var t3 = e4.getAttribute("inputmode");
              if (t3 == null || t3 === "") return null;
              var n4 = st[t3.toLowerCase().trim()];
              return n4 != null ? n4 : null;
            } catch (e5) {
              return c2(e5, "inputmode_classification"), null;
            }
          }
          var ct = _e.concat(ge, ye);
          function dt(e4) {
            var t3 = "aam_page_input_phone_signal", n4 = function(n5) {
              return d2(t3, false, n5);
            }, r4 = d2(t3, "", function() {
              return e4.value;
            }), o3 = { id: d2(t3, "", function() {
              return qe(e4.id);
            }), name: d2(t3, "", function() {
              return qe(e4.name);
            }), placeholder: d2(t3, "", function() {
              var t4;
              return qe((t4 = e4.getAttribute("placeholder")) !== null && t4 !== void 0 ? t4 : "");
            }), value: d2(t3, "", function() {
              return Ve(r4);
            }) }, a3 = d2(t3, "", function() {
              return e4 instanceof HTMLInputElement ? e4.type.toLowerCase() : "";
            }), i4 = d2(t3, null, function() {
              return e4.getAttribute("autocomplete");
            });
            if (n4(function() {
              return be(o3, a3, true, true, i4, true);
            }) || n4(function() {
              return Je(e4) === "ph";
            }) || n4(function() {
              return ut(e4) === "ph";
            }) || n4(function() {
              return it(e4) === "ph";
            }) || n4(function() {
              return lt(e4) === "ph";
            })) return true;
            var l3 = d2(t3, "", function() {
              var t4 = Ze(e4);
              return t4 == null ? "" : ot(t4);
            });
            return n4(function() {
              return q2([o3.name, o3.id, o3.placeholder, l3], function(e5) {
                var t4 = e5.replace(/\s/g, "");
                return q2(ct, function(e6) {
                  return t4.indexOf(e6) >= 0;
                });
              });
            });
          }
          var mt = { country: "country", "country-name": "country", bday: "db", "bday-year": "doby", "bday-month": "dobm", "bday-day": "dobd" };
          function pt(e4) {
            try {
              var t3 = e4.getAttribute("autocomplete");
              if (t3 == null || t3 === "") return null;
              var n4 = t3.toLowerCase().trim().split(/\s+/), r4 = n4[n4.length - 1], o3 = mt[r4];
              return o3 != null ? o3 : null;
            } catch (e5) {
              return c2(e5, "autocomplete_expanded_tokens"), null;
            }
          }
          function _t(e4, t3, n4) {
            if (e4 == null) return null;
            var r4 = Qe(e4, t3, n4);
            return r4 == null ? null : { data: S({}, e4, r4), rawCensored: {} };
          }
          function ft(e4, t3) {
            try {
              var n4 = _t(Je(e4), t3, true);
              if (n4 != null) return n4;
            } catch (e5) {
              c2(e5, "autocomplete_field_classification");
            }
            var r4 = _t(it(e4, t3), t3, true);
            if (r4 != null) return r4;
            var o3 = _t(lt(e4), t3, true);
            if (o3 != null) return o3;
            var a3 = _t(ut(e4), t3, true);
            if (a3 != null) return a3;
            var i4 = _t(pt(e4), t3, false);
            return i4 != null ? i4 : null;
          }
          function gt(e4, t3, r4, o3, a3, i4) {
            var l3 = s2.eval("send_censored_ph"), u3 = i4, c3 = i4, d3 = t3.getAttribute("autocomplete"), m3 = i4;
            if (ve(e4)) return { data: { fn: C2(e4.value) }, rawCensored: l3 ? { fn: n3(a3) } : {} };
            if (Se(e4)) return { data: { ln: C2(e4.value) }, rawCensored: l3 ? { ln: n3(a3) } : {} };
            if (be(e4, r4, u3, c3, d3, m3)) return h2(e4.value) ? null : { data: { ph: f2(e4.value, null, i4) }, rawCensored: l3 ? { ph: n3(e4.value) } : {} };
            if (Re(e4)) {
              var p3 = a3.split(" "), g3 = p3[0];
              p3.shift();
              var y3 = p3.join(" "), S2 = e4.value.split(" "), L3 = { fn: C2(S2[0]) };
              S2.shift();
              var E3 = { ln: C2(S2.join(" ")) };
              return { data: v(v({}, L3), E3), rawCensored: l3 ? { fn: n3(g3), ln: n3(y3) } : {} };
            } else {
              if (Le(e4)) return { data: { ct: b2(e4.value) }, rawCensored: { ct: n3(a3) } };
              if (Ee(e4)) return { data: { st: R2(e4.value, null, i4) }, rawCensored: l3 ? { st: n3(a3) } : {} };
              if (r4 != null && Ie(e4, r4, o3)) return { data: { ge: Ge(e4.value, i4) }, rawCensored: l3 ? { ge: n3(a3) } : {} };
              if (Te(e4, a3)) return { data: { zp: _2(e4.value, null, i4) }, rawCensored: l3 ? { zp: n3(a3) } : {} };
            }
            if (!i4) return null;
            var k3 = ft(t3, a3);
            return k3 != null ? k3 : u3 && be(e4, r4, false, c3, d3, m3) ? h2(e4.value) ? null : { data: { ph: f2(e4.value, null, i4) }, rawCensored: l3 ? { ph: n3(e4.value) } : {} } : null;
          }
          var ht = 254;
          function yt(e4, t3) {
            if (e4.value.length > ht) return null;
            var n4 = te(e4.value);
            if (n4 === e4.value) return null;
            var r4 = pe(v(v({}, e4), {}, { value: n4 }), t3, true);
            return r4 != null ? { data: { em: p2(r4) }, rawCensored: {} } : null;
          }
          function Ct(e4, t3) {
            var r4, o3 = t3.value;
            if (typeof o3 != "string") return null;
            var a3 = t3 instanceof HTMLInputElement && t3.checked === true, i4 = e4.name, l3 = e4.id, u3 = e4.inputType, c3 = e4.placeholder, d3 = { id: qe(i4), name: qe(l3), placeholder: c3 != null && qe(c3) || "", value: Ve(o3) }, m3 = { id: Ue(i4), name: Ue(l3), placeholder: c3 != null && Ue(c3) || "", value: Ve(o3) }, _3 = De(d3) || De(m3), f3 = _3 && Be(d3, m3, o3), g3 = _3 && !f3 && We(t3, o3);
            if (_3 && !f3 && !g3 || u3 === "password" || o3 === "") return null;
            var h3 = pe(d3, t3, false), y3 = pe(m3, t3, true);
            if (y3 != null) return { normalized: h3 != null && !_3 ? { em: p2(h3) } : {}, alternateNormalized: { em: p2(y3) }, rawCensored: !g3 && s2.eval("send_censored_em") ? { em: n3(o3) } : {} };
            var C3 = _3 ? null : gt(d3, t3, u3, a3, o3, false), b3 = (r4 = yt(m3, t3)) !== null && r4 !== void 0 ? r4 : gt(m3, t3, u3, a3, o3, true);
            return C3 == null && b3 == null ? null : { normalized: C3 != null ? C3.data : {}, alternateNormalized: b3 != null ? b3.data : {}, rawCensored: C3 != null ? C3.rawCensored : {} };
          }
          function bt(e4, t3) {
            var n4 = e4.toLowerCase().replace(/[^a-z]/g, "");
            return n4 === "" ? false : t3[n4] != null ? true : n4.length === 2 && q2(V2(t3), function(e5) {
              return t3[e5] === n4;
            });
          }
          var vt = /\b(?:select|choose|pick|please)\b/i;
          function St(e4, t3) {
            if (t3 == null || t3 === "") return null;
            try {
              var r4 = { id: qe(e4.name), name: qe(e4.id), placeholder: "", value: Ve(t3) };
              if (De(r4)) return null;
              var o3 = s2.eval("send_censored_ph");
              if (Ee(r4)) {
                if (!bt(t3, P2)) return null;
                var a3 = R2(r4.value, null, false);
                return a3 == null || a3 === "" ? null : { normalized: { st: a3 }, rawCensored: o3 ? { st: n3(t3) } : {} };
              } else if (ke(r4)) {
                if (!bt(t3, N2)) return null;
                var i4 = Qe("country", t3);
                return i4 == null || i4 === "" ? null : { normalized: { country: i4 }, rawCensored: o3 ? { country: n3(t3) } : {} };
              } else if (Le(r4)) {
                if (vt.test(t3)) return null;
                var l3 = b2(r4.value);
                return l3 == null || l3 === "" ? null : { normalized: { ct: l3 }, rawCensored: o3 ? { ct: n3(t3) } : {} };
              }
            } catch (e5) {
              c2(e5, "select_field_extraction");
            }
            return null;
          }
          function Rt(e4, t3) {
            var n4 = t3.selectedOptions;
            if (n4 != null && n4.length > 1) {
              for (var r4 = 0; r4 < n4.length; r4++) {
                var o3 = St(e4, n4[r4].value);
                if (o3 != null) return o3;
              }
              return null;
            }
            return St(e4, t3.value);
          }
          o2.exports = { correctEmailDomainTypo: se, extractPIIFields: Ct, extractSelectPII: St, extractSelectPIIFromElement: Rt, getNormalizedPIIKey: ze, getNormalizedPIIKeyExpanded: Ke, getNormalizedPIIValue: Qe, foldEmailCharacters: te, isEmail: K, getEmailListCutCount: ee, getGenderCharacter: He, hasPhoneFieldSignal: dt, isNonPhoneNumberField: Ae, isPhoneNumber: ne, isValueScanExcludedField: $e, isValueScanExcludedName: Pe, isZipCode: re };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsPixelRestrictedValue", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = 13, t3 = 3, n3 = 4, r3 = 9, a4 = /^[\d \-.()+/]+$/;
          function i2(e4) {
            for (var t4 = 0, n4 = 0; n4 < e4.length; n4++) {
              var r4 = e4.charCodeAt(n4);
              r4 >= 48 && r4 <= 57 && t4++;
            }
            return t4;
          }
          function l2(e4) {
            for (var t4 = 0, n4 = false, r4 = e4.length - 1; r4 >= 0; r4--) {
              var o3 = e4.charCodeAt(r4);
              if (!(o3 < 48 || o3 > 57)) {
                var a5 = o3 - 48;
                n4 && (a5 *= 2, a5 > 9 && (a5 -= 9)), t4 += a5, n4 = !n4;
              }
            }
            return t4 % 10 === 0;
          }
          function s2(t4, n4) {
            return n4 >= e3 && l2(t4);
          }
          function u2(e4) {
            if (!a4.test(e4)) return false;
            var o3 = i2(e4);
            return o3 >= t3 && o3 <= n3 || o3 === r3 || s2(e4, o3);
          }
          o2.exports = { MIN_CARD_DIGITS: e3, countDigits: i2, isPaymentCardShaped: s2, isRestrictedValue: u2, passesLuhn: l2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("skipOpenbridgeState", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = "sob";
          function t3(e4, t4) {
            if (t4 == null || t4 === "") return false;
            var n3 = e4.get(t4, "skipOpenbridge");
            return n3 != null && n3.enabled === true;
          }
          o2.exports = { SKIP_OPENBRIDGE_PARAM: e3, isOpenbridgeSkipped: t3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("smartSetupCanary", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsUtils"), n3 = t3.keys, r3 = t3.some, i3 = t3.isSafeInteger, l2 = a2.getFbeventsModules("smartSetupPageKind"), s2 = l2.classifyPage, u2 = 3600 * 1e3, c2 = 100, d2 = 16 * 1024, m2 = 768, p2 = 256, _2 = function(t4) {
            return typeof t4 == "string" && /^[a-f0-9]{64}$/.test(t4);
          }, f2 = function(t4) {
            return /^[A-Za-z0-9_-]{1,128}$/.test(t4);
          };
          function g2(e3) {
            if (e3 == null || G(e3) !== "object" || Array.isArray(e3)) return { invalid: true };
            var t4 = e3.identity, n4 = e3.epoch, r4 = e3.sampleRate, o3 = e3.mode, a3 = e3.expiresAtMs;
            return typeof t4 != "string" || !_2(t4) || typeof n4 != "number" || !i3(n4) || n4 <= 0 || typeof r4 != "number" || !i3(r4) || r4 < 1 || r4 > 1e4 || o3 !== "shadow" && o3 !== "canary" && o3 !== "paused" && o3 !== "graduated" || typeof a3 != "number" || !i3(a3) || a3 <= 0 ? { invalid: true } : { identity: t4, epoch: n4, sampleRate: r4, mode: o3, expiresAtMs: a3 };
          }
          var h2 = null;
          function y2(e3) {
            if (h2 == null) {
              h2 = -1;
              try {
                var t4 = Math.random();
                Number.isFinite(t4) && t4 >= 0 && t4 < 1 && (h2 = Math.floor(t4 * 1e4));
              } catch (e4) {
                h2 = -1;
              }
            }
            var n4 = h2;
            return n4 != null && n4 >= 0 && n4 < e3;
          }
          function C2(e3) {
            var t4 = e3.rules;
            if (t4 == null) return false;
            for (var r4 = n3(t4), o3 = 0; o3 < r4.length; o3++) {
              var a3 = t4[r4[o3]];
              if (a3 != null && a3.canary !== void 0) return true;
            }
            return false;
          }
          function b2() {
            return { rows: [], pageKind: "unknown", pageKindResolved: false, droppedRows: 0, measurementGap: false, reservedBytes: p2, nonce: null, nonceAttempted: false };
          }
          function S2(t4) {
            if (!t4.nonceAttempted) {
              t4.nonceAttempted = true;
              try {
                var n4 = e2.crypto;
                if (n4 == null || typeof n4.getRandomValues != "function") return t4.measurementGap = true, false;
                var r4 = new Uint8Array(16);
                n4.getRandomValues(r4);
                for (var o3 = "", a3 = 0; a3 < r4.length; a3++) {
                  var i4 = r4[a3].toString(16);
                  o3 += i4.length === 1 ? "0" + i4 : i4;
                }
                t4.nonce = o3;
              } catch (e3) {
                t4.measurementGap = true;
              }
            }
            return t4.nonce != null;
          }
          function R2(e3) {
            return e3.pageKindResolved || (e3.pageKind = s2(), e3.pageKindResolved = true), e3.pageKind;
          }
          function L2(e3, t4, n4, r4) {
            var o3, a3, i4, l3, s3, p3 = g2(n4), _3 = "invalid" in p3 ? null : p3, C3 = (o3 = _3 == null ? void 0 : _3.mode) !== null && o3 !== void 0 ? o3 : "invalid", b3 = _3 != null && y2(_3.sampleRate);
            h2 === -1 && (e3.measurementGap = true);
            var v2 = "none";
            try {
              var L3 = Date.now();
              _3 == null || !f2(t4) || !Number.isFinite(L3) || _3.epoch > Math.floor(L3 / 1e3) || _3.expiresAtMs > L3 + u2 ? v2 = "invalid_config" : L3 >= _3.expiresAtMs ? v2 = "expired" : C3 === "paused" ? v2 = "paused" : C3 === "canary" && !b3 ? v2 = "out_of_arm" : r4 ? C3 === "canary" && R2(e3) !== "ordinary" && (v2 = "sensitive_page") : v2 = "source_gate";
            } catch (e4) {
              v2 = "invalid_config";
            }
            if (v2 === "out_of_arm") return { execute: false, row: null };
            var E3 = v2 === "none" || C3 === "shadow" && v2 === "expired" && r4;
            if (C3 === "shadow" && !b3 && E3) return { execute: E3, row: null };
            if (R2(e3), !S2(e3) && C3 !== "shadow" && (v2 = "telemetry_gap"), !f2(t4) || e3.rows.length >= c2 || e3.reservedBytes + m2 > d2) return e3.droppedRows++, e3.measurementGap = true, { execute: C3 === "shadow" && E3, row: null };
            var k3 = { rid: t4, identity: (a3 = _3 == null ? void 0 : _3.identity) !== null && a3 !== void 0 ? a3 : null, epoch: (i4 = _3 == null ? void 0 : _3.epoch) !== null && i4 !== void 0 ? i4 : null, sampleRate: (l3 = _3 == null ? void 0 : _3.sampleRate) !== null && l3 !== void 0 ? l3 : null, mode: C3, expiresAtMs: (s3 = _3 == null ? void 0 : _3.expiresAtMs) !== null && s3 !== void 0 ? s3 : null, firstObservation: false, eligible: b3 ? 1 : 0, executed: 0, failed: 0, failure: "none", matched: 0, elapsedMs: null, extractedValues: 0, outputEntries: 0, outputValues: 0, outputBytes: 0, wouldSkip: e3.pageKind !== "ordinary", skip: v2, gap: v2 === "invalid_config" || C3 === "shadow" && v2 === "expired" };
            return e3.rows.push(k3), e3.reservedBytes += m2, { execute: E3 && v2 !== "telemetry_gap", row: k3 };
          }
          var E2 = /* @__PURE__ */ new Set();
          function k2(e3) {
            if (!(e3.identity == null || e3.epoch == null)) {
              var t4 = e3.identity + ":" + String(e3.epoch);
              if (!E2.has(t4)) {
                if (E2.size >= 1e4) {
                  e3.gap = true;
                  return;
                }
                E2.add(t4), e3.firstObservation = true;
              }
            }
          }
          function I2(e3) {
            try {
              e3.rows.length > 0 && S2(e3);
              var t4 = JSON.stringify(v(v({ v: e3.nonce == null ? 1 : 2 }, e3.nonce == null ? {} : { nonce: e3.nonce }), {}, { pageKind: e3.pageKind, rows: e3.rows, droppedRows: e3.droppedRows, measurementGap: e3.measurementGap || r3(e3.rows, function(e4) {
                return e4.gap;
              }) }));
              if (t4.length <= d2) return t4;
            } catch (t5) {
              e3.measurementGap = true;
            }
            return null;
          }
          function T2(e3) {
            for (var t4 = 0, n4 = 0; n4 < e3.length; n4++) {
              var r4 = e3.charCodeAt(n4);
              r4 < 128 ? t4++ : r4 < 2048 ? t4 += 2 : r4 >= 55296 && r4 <= 56319 && n4 + 1 < e3.length && e3.charCodeAt(n4 + 1) >= 56320 && e3.charCodeAt(n4 + 1) <= 57343 ? (t4 += 4, n4++) : t4 += 3;
            }
            return t4;
          }
          o2.exports = { beginRule: L2, coerceCanary: g2, hasGovernedRules: C2, newCanaryContext: b2, markFirstObservation: k2, serializeCanary: I2, utf8Bytes: T2, MAX_LEASE_MS: u2, MAX_ROWS: c2, MAX_ENVELOPE_BYTES: d2 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("smartSetupPageKind", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function n3() {
            try {
              var n4 = e2.location.pathname;
              if (typeof n4 != "string" || n4.length > 4096) return "unknown";
              var r3 = decodeURIComponent(n4).toLowerCase().split("/");
              if (r3.length > 64) return "unknown";
              for (var o3 = 0; o3 < r3.length; o3++) {
                var a4 = r3[o3];
                if (/^(checkout|check-out|payment|payments|billing)(?:[._-]|$)/.test(a4)) return "checkout";
                if (/^(account|accounts|my-account|profile|myaccount)(?:[._-]|$)/.test(a4)) return "account";
                if (/^(order|orders|order-tracking|track-order|tracking)(?:[._-]|$)/.test(a4)) return "order_tracking";
                if (/^(login|log-in|signin|sign-in|auth|register|password)(?:[._-]|$)/.test(a4)) return "login";
              }
              return t2.querySelector('input[type="password"]') != null ? "password" : "ordinary";
            } catch (e3) {
              return "unknown";
            }
          }
          o2.exports = { classifyPage: n3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("WebStorage", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var t3 = typeof e2 != "undefined" ? e2 : self, n3 = { getLocalStorage: function() {
            try {
              var e3 = t3.localStorage, n4 = e3;
              if (e3 != null && typeof n4.setItem == "function" && typeof n4.removeItem == "function") {
                var r3 = "__test__" + Date.now();
                return e3.setItem(r3, ""), e3.removeItem(r3), e3;
              }
            } catch (e4) {
              return null;
            }
            return null;
          } };
          o2.exports = n3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("WebStorageMutex", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          function e3() {
            return Date.now();
          }
          function t3() {
            return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e4) {
              var t4 = Math.random() * 16 | 0, n4 = e4 === "x" ? t4 : t4 & 3 | 8;
              return n4.toString(16);
            });
          }
          var n3 = "pixel_mutex:", r3 = 1e3, i3 = a2.getFbeventsModules("WebStorage"), l2 = i3.getLocalStorage, s2 = t3(), u2 = null, c2 = false;
          function d2() {
            return c2 || (c2 = true, u2 = l2()), u2;
          }
          function m2(e4) {
            return n3 + e4;
          }
          function p2() {
            return "".concat(e3(), "-").concat(Math.random().toString(16).slice(2), "-").concat(t3());
          }
          function _2(e4) {
            var t4 = d2();
            if (!t4) return null;
            var n4 = t4.getItem(m2(e4));
            if (n4 == null) return null;
            try {
              var r4 = JSON.parse(n4);
              if (r4 && typeof r4.ownerId == "string" && typeof r4.token == "string" && Number.isFinite(r4.expiresAt)) return r4;
            } catch (e5) {
              return null;
            }
            return null;
          }
          function f2(e4, t4) {
            var n4 = d2();
            if (!n4) return false;
            try {
              var r4 = JSON.stringify(t4);
              return n4.setItem(m2(e4), r4), n4.getItem(m2(e4)) === r4;
            } catch (e5) {
              return false;
            }
          }
          function g2(e4) {
            var t4 = d2();
            if (t4) try {
              t4.removeItem(m2(e4));
            } catch (e5) {
              return;
            }
          }
          var h2 = /* @__PURE__ */ new WeakMap(), y2 = /* @__PURE__ */ new WeakSet(), C2 = (function() {
            function t4(e4) {
              I(this, t4), P(this, y2), N(this, h2, void 0), this.name = e4, A(h2, this, null);
            }
            return D(t4, [{ key: "lock", value: function(n4, r4, o3) {
              var t5 = this;
              w(h2, this) && (clearTimeout(w(h2, this)), A(h2, this, null));
              var a3 = _2(this.name);
              (!a3 || a3.ownerId === s2 || a3.expiresAt < e3()) && F(y2, this, v2).call(this, o3), A(h2, this, setTimeout(function() {
                A(h2, t5, null), F(y2, t5, b2).call(t5) ? n4(t5) : r4 && r4(t5);
              }, 0));
            } }, { key: "unlock", value: function() {
              w(h2, this) && (clearTimeout(w(h2, this)), A(h2, this, null)), F(y2, this, b2).call(this) && g2(this.name);
            } }], [{ key: "__testSetPageId", value: function(t5) {
              s2 = t5;
            } }]);
          })();
          function b2() {
            var t4 = _2(this.name);
            return !!(t4 && t4.ownerId === s2 && t4.expiresAt >= e3());
          }
          function v2(e4) {
            var t4 = Math.max(1, e4 == null ? r3 : e4), n4 = _2(this.name);
            if (n4 && n4.expiresAt >= Date.now() && n4.ownerId !== s2) return false;
            var o3 = { ownerId: s2, token: p2(), expiresAt: Date.now() + t4 };
            return !!f2(this.name, o3);
          }
          o2.exports = C2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.commonincludes", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsPlugin");
          o2.exports = new e3(function(e4, t3) {
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.commonincludes"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.commonincludes", o.exports), a2.ensureModuleRegistered("fbevents.plugins.commonincludes", function() {
      return o.exports;
    });
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    if (a2.execStart = e.performance && e.performance.now && e.performance.now(), !(function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })()) return;
    function i(e2) {
      "@babel/helpers - typeof";
      return i = typeof Symbol == "function" && typeof (typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && typeof Symbol == "function" && e3.constructor === Symbol && e3 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : typeof e3;
      }, i(e2);
    }
    function l(e2, t2) {
      for (var n2 = 0; n2 < t2.length; n2++) {
        var r2 = t2[n2];
        r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e2, u(r2.key), r2);
      }
    }
    function s(e2, t2, n2) {
      return t2 && l(e2.prototype, t2), n2 && l(e2, n2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
    }
    function u(e2) {
      var t2 = c(e2, "string");
      return i(t2) == "symbol" ? t2 : t2 + "";
    }
    function c(e2, t2) {
      if (i(e2) != "object" || !e2) return e2;
      var n2 = e2[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n2 !== void 0) {
        var r2 = n2.call(e2, t2 || "default");
        if (i(r2) != "object") return r2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t2 === "string" ? String : Number)(e2);
    }
    function d(e2, t2) {
      if (!(e2 instanceof t2)) throw new TypeError("Cannot call a class as a function");
    }
    function m(e2, t2, n2) {
      return t2 = g(t2), p(e2, f() ? Reflect.construct(t2, n2 || [], g(e2).constructor) : t2.apply(e2, n2));
    }
    function p(e2, t2) {
      if (t2 && (i(t2) == "object" || typeof t2 == "function")) return t2;
      if (t2 !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
      return _(e2);
    }
    function _(e2) {
      if (e2 === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e2;
    }
    function f() {
      try {
        var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
      } catch (e3) {
      }
      return (f = function() {
        return !!e2;
      })();
    }
    function g(e2) {
      return g = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e3) {
        return e3.__proto__ || Object.getPrototypeOf(e3);
      }, g(e2);
    }
    function h(e2, t2) {
      if (typeof t2 != "function" && t2 !== null) throw new TypeError("Super expression must either be null or a function");
      e2.prototype = Object.create(t2 && t2.prototype, { constructor: { value: e2, writable: true, configurable: true } }), Object.defineProperty(e2, "prototype", { writable: false }), t2 && y(e2, t2);
    }
    function y(e2, t2) {
      return y = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e3, t3) {
        return e3.__proto__ = t3, e3;
      }, y(e2, t2);
    }
    function C(e2, t2) {
      return L(e2) || R(e2, t2) || v(e2, t2) || b();
    }
    function b() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function v(e2, t2) {
      if (e2) {
        if (typeof e2 == "string") return S(e2, t2);
        var n2 = {}.toString.call(e2).slice(8, -1);
        return n2 === "Object" && e2.constructor && (n2 = e2.constructor.name), n2 === "Map" || n2 === "Set" ? Array.from(e2) : n2 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? S(e2, t2) : void 0;
      }
    }
    function S(e2, t2) {
      (t2 == null || t2 > e2.length) && (t2 = e2.length);
      for (var n2 = 0, r2 = Array(t2); n2 < t2; n2++) r2[n2] = e2[n2];
      return r2;
    }
    function R(e2, t2) {
      var n2 = e2 == null ? null : typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e2["@@iterator"];
      if (n2 != null) {
        var r2, o2, a3, i2, l2 = [], s2 = true, u2 = false;
        try {
          if (a3 = (n2 = n2.call(e2)).next, t2 === 0) {
            if (Object(n2) !== n2) return;
            s2 = false;
          } else for (; !(s2 = (r2 = a3.call(n2)).done) && (l2.push(r2.value), l2.length !== t2); s2 = true) ;
        } catch (e3) {
          u2 = true, o2 = e3;
        } finally {
          try {
            if (!s2 && n2.return != null && (i2 = n2.return(), Object(i2) !== i2)) return;
          } finally {
            if (u2) throw o2;
          }
        }
        return l2;
      }
    }
    function L(e2) {
      if (Array.isArray(e2)) return e2;
    }
    a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("sha256_with_dependencies_new", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function e3(e4) {
            for (var t4 = "", n4, r4, o3 = 0; o3 < e4.length; o3++) n4 = e4.charCodeAt(o3), r4 = o3 + 1 < e4.length ? e4.charCodeAt(o3 + 1) : 0, n4 >= 55296 && n4 <= 56319 && r4 >= 56320 && r4 <= 57343 && (n4 = 65536 + ((n4 & 1023) << 10) + (r4 & 1023), o3++), n4 <= 127 ? t4 += String.fromCharCode(n4) : n4 <= 2047 ? t4 += String.fromCharCode(192 | n4 >>> 6 & 31, 128 | n4 & 63) : n4 <= 65535 ? t4 += String.fromCharCode(224 | n4 >>> 12 & 15, 128 | n4 >>> 6 & 63, 128 | n4 & 63) : n4 <= 2097151 && (t4 += String.fromCharCode(240 | n4 >>> 18 & 7, 128 | n4 >>> 12 & 63, 128 | n4 >>> 6 & 63, 128 | n4 & 63));
            return t4;
          }
          function t3(e4, t4) {
            return t4 >>> e4 | t4 << 32 - e4;
          }
          function n3(e4, t4, n4) {
            return e4 & t4 ^ ~e4 & n4;
          }
          function r3(e4, t4, n4) {
            return e4 & t4 ^ e4 & n4 ^ t4 & n4;
          }
          function a4(e4) {
            return t3(2, e4) ^ t3(13, e4) ^ t3(22, e4);
          }
          function i2(e4) {
            return t3(6, e4) ^ t3(11, e4) ^ t3(25, e4);
          }
          function l2(e4) {
            return t3(7, e4) ^ t3(18, e4) ^ e4 >>> 3;
          }
          function s2(e4) {
            return t3(17, e4) ^ t3(19, e4) ^ e4 >>> 10;
          }
          function u2(e4, t4) {
            return e4[t4 & 15] += s2(e4[t4 + 14 & 15]) + e4[t4 + 9 & 15] + l2(e4[t4 + 1 & 15]);
          }
          var c2 = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298], d2 = new Array(8), m2 = new Array(2), p2 = new Array(64), _2 = new Array(16), f2 = "0123456789abcdef";
          function g2(e4, t4) {
            var n4 = (e4 & 65535) + (t4 & 65535), r4 = (e4 >> 16) + (t4 >> 16) + (n4 >> 16);
            return r4 << 16 | n4 & 65535;
          }
          function h2() {
            m2[0] = m2[1] = 0, d2[0] = 1779033703, d2[1] = 3144134277, d2[2] = 1013904242, d2[3] = 2773480762, d2[4] = 1359893119, d2[5] = 2600822924, d2[6] = 528734635, d2[7] = 1541459225;
          }
          function y2() {
            var e4, t4, o3, l3, s3, m3, f3, h3, y3, C3;
            o3 = d2[0], l3 = d2[1], s3 = d2[2], m3 = d2[3], f3 = d2[4], h3 = d2[5], y3 = d2[6], C3 = d2[7];
            for (var b3 = 0; b3 < 16; b3++) _2[b3] = p2[(b3 << 2) + 3] | p2[(b3 << 2) + 2] << 8 | p2[(b3 << 2) + 1] << 16 | p2[b3 << 2] << 24;
            for (var v3 = 0; v3 < 64; v3++) e4 = C3 + i2(f3) + n3(f3, h3, y3) + c2[v3], v3 < 16 ? e4 += _2[v3] : e4 += u2(_2, v3), t4 = a4(o3) + r3(o3, l3, s3), C3 = y3, y3 = h3, h3 = f3, f3 = g2(m3, e4), m3 = s3, s3 = l3, l3 = o3, o3 = g2(e4, t4);
            d2[0] += o3, d2[1] += l3, d2[2] += s3, d2[3] += m3, d2[4] += f3, d2[5] += h3, d2[6] += y3, d2[7] += C3;
          }
          function C2(e4, t4) {
            var n4, r4, o3 = 0;
            r4 = m2[0] >> 3 & 63;
            var a5 = t4 & 63;
            for ((m2[0] += t4 << 3) < t4 << 3 && m2[1]++, m2[1] += t4 >> 29, n4 = 0; n4 + 63 < t4; n4 += 64) {
              for (var i3 = r4; i3 < 64; i3++) p2[i3] = e4.charCodeAt(o3++);
              y2(), r4 = 0;
            }
            for (var l3 = 0; l3 < a5; l3++) p2[l3] = e4.charCodeAt(o3++);
          }
          function b2() {
            var e4 = m2[0] >> 3 & 63;
            if (p2[e4++] = 128, e4 <= 56) for (var t4 = e4; t4 < 56; t4++) p2[t4] = 0;
            else {
              for (var n4 = e4; n4 < 64; n4++) p2[n4] = 0;
              y2();
              for (var r4 = 0; r4 < 56; r4++) p2[r4] = 0;
            }
            p2[56] = m2[1] >>> 24 & 255, p2[57] = m2[1] >>> 16 & 255, p2[58] = m2[1] >>> 8 & 255, p2[59] = m2[1] & 255, p2[60] = m2[0] >>> 24 & 255, p2[61] = m2[0] >>> 16 & 255, p2[62] = m2[0] >>> 8 & 255, p2[63] = m2[0] & 255, y2();
          }
          function v2() {
            for (var e4 = "", t4 = 0; t4 < 8; t4++) for (var n4 = 28; n4 >= 0; n4 -= 4) e4 += f2.charAt(d2[t4] >>> n4 & 15);
            return e4;
          }
          function S2(e4) {
            for (var t4 = 0, n4 = 0; n4 < 8; n4++) for (var r4 = 28; r4 >= 0; r4 -= 4) e4[t4++] = f2.charCodeAt(d2[n4] >>> r4 & 15);
          }
          function R2(e4, t4) {
            if (h2(), C2(e4, e4.length), b2(), t4) S2(t4);
            else return v2();
          }
          function L2(t4) {
            var n4 = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : true, r4 = arguments.length > 2 ? arguments[2] : void 0;
            if (t4 == null) return null;
            var o3 = t4;
            return n4 && (o3 = e3(t4)), R2(o3, r4);
          }
          o2.exports = L2;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.identity", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsCensor"), t3 = e3.censorPII, n3 = a2.getFbeventsModules("SignalsFBEventsLogging"), r3 = n3.logUserError, i3 = a2.getFbeventsModules("SignalsFBEventsPlugin"), l2 = a2.getFbeventsModules("SignalsFBEventsUtils"), u2 = l2.FBSet, c2 = a2.getFbeventsModules("SignalsFBEventsPhoneValueEligibility"), p2 = c2.shouldDropInvalidPhoneValueForKey, _2 = a2.getFbeventsModules("SignalsPixelPIIUtils"), f2 = _2.getNormalizedPIIKey, g2 = _2.getNormalizedPIIValue, y2 = a2.getFbeventsModules("sha256_with_dependencies_new"), b2 = /^[A-Fa-f0-9]{64}$|^[A-Fa-f0-9]{32}$/, v2 = /^[\w!#$%&\'*+/=?^`{|}~-]+(?:\.[\w!#$%&\'*+/=?^`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i, S2 = new u2(["uid"]), R2 = new u2(["ge", "country", "st"]);
          function L2(e4) {
            return e4 == null ? false : v2.test(e4);
          }
          function E(e4, t4, n4) {
            var o3 = f2(e4);
            if (t4 == null || t4 === "" || p2(e4, t4)) return null;
            var a3 = g2(o3, t4, n4);
            if (o3 === "em" && !L2(a3)) throw r3({ key_type: "email address", key_val: e4, type: "PII_INVALID_TYPE" }), new Error("Invalid email format for key '".concat(e4, "'"));
            return a3 != null && a3 != "" ? a3 : R2.has(o3) ? null : t4;
          }
          function k(e4, n4) {
            if (n4 == null) return null;
            var o3 = /\[(.*?)\]/.exec(e4);
            if (o3 == null) throw new Error("Invalid key format, expected bracket notation like 'ud[em]' but got: ".concat(e4));
            var a3 = false;
            e4.length > 0 && e4[0] === "a" && (a3 = true);
            var i4 = C(o3, 2), l3 = i4[1];
            if (S2.has(l3)) {
              if (L2(n4)) throw r3({ key: e4, type: "PII_UNHASHED_PII" }), new Error("Email for key '".concat(e4, "' needs to be hashed"));
              return { finalValue: n4 };
            }
            if (b2.test(n4)) {
              var s2 = n4.toLowerCase();
              return { finalValue: s2, censoredFormat: t3(s2) };
            }
            var u3 = E(l3, n4, a3);
            return u3 != null && u3 != "" ? { finalValue: y2(u3), censoredFormat: t3(u3) } : null;
          }
          var I = (function(e4) {
            function t4(e5) {
              var n4;
              return d(this, t4), n4 = m(this, t4, [function(t5) {
                t5.piiTranslator = e5;
              }]), n4.piiTranslator = e5, n4;
            }
            return h(t4, e4), s(t4);
          })(i3), T = new I(k);
          o2.exports = T;
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.identity"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.identity", o.exports), a2.ensureModuleRegistered("fbevents.plugins.identity", function() {
      return o.exports;
    });
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("signalsFBEventsGetIwlUrl", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("signalsFBEventsCreateTrustedTypePolicy"), n3 = a2.getFbeventsModules("signalsFBEventsGetTier"), r3 = t3("facebook.com/signals/iwl", function(t4) {
            var n4 = typeof e2.URL == "function" ? e2.URL : e2.webkitURL, r4 = new n4(t4), o3 = r4.hostname.endsWith(".facebook.com") && r4.pathname == "/signals/iwl.js";
            if (!o3) throw new Error("Disallowed script URL");
            return t4;
          });
          o2.exports = function(t4, o3, a3, i2, l) {
            var e3 = n3(o3), s = e3 == null ? "www.facebook.com" : "www.".concat(e3, ".facebook.com"), u = "https://".concat(s, "/signals/iwl.js?pixel_id=").concat(encodeURIComponent(t4), "&access_token=").concat(encodeURIComponent(a3));
            return i2 === true && (u += "&from_extension=true"), l != null && l !== "" && (u += "&page_domain=".concat(encodeURIComponent(l))), r3 != null ? r3.createScriptURL(u) : u;
          };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("signalsFBEventsGetTier", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = /^https:\/\/www\.([A-Za-z0-9.]+)\.facebook\.com\/tr\/?$/, t3 = ["https://www.facebook.com/tr", "https://www.facebook.com/tr/"];
          o2.exports = function(r3) {
            if (t3.indexOf(r3) !== -1) return null;
            var n3 = e3.exec(r3);
            if (n3 == null) throw new Error("Malformed tier: ".concat(r3));
            return n3[1];
          };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.iwlbootstrapper", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var n3 = a2.getFbeventsModules("SignalsFBEventsIWLBootStrapEvent"), r3 = a2.getFbeventsModules("SignalsFBEventsLogging"), i2 = a2.getFbeventsModules("SignalsFBEventsNetworkConfig"), l = a2.getFbeventsModules("SignalsFBEventsPlugin"), s = a2.getFbeventsModules("SignalsFBEventsUtils"), u = s.hasOwn, c = a2.getFbeventsModules("signalsFBEventsGetIwlUrl"), d = a2.getFbeventsModules("signalsFBEventsGetTier"), m = r3.logUserError;
          function p() {
            return typeof performance != "undefined" ? performance.now() : Date.now();
          }
          var _ = /^https:\/\/.*\.facebook\.com$/i, f = /^https:\/\/.*\.internalfb\.com$/i, g = "FACEBOOK_IWL_CONFIG_STORAGE_KEY", h = "signals-browser-extension", y = { getItem: function(t3) {
            return null;
          }, removeItem: function(t3) {
          }, setItem: function(t3, n4) {
          } }, C = y;
          o2.exports = new l(function(r4, o3) {
            try {
              C = e2.sessionStorage ? e2.sessionStorage : y;
            } catch (e3) {
              return;
            }
            var a3 = false, l2 = null;
            function s2(n4, r5, o4, l3, s3) {
              var u2 = t2.createElement("script");
              u2.async = true, u2.onload = function() {
                if (e2.__iwlBootstrapTiming && (e2.__iwlBootstrapTiming.scriptLoadEnd = p()), !e2.FacebookIWL || !e2.FacebookIWL.init) {
                  delete e2.__iwlBootstrapTiming;
                  return;
                }
                var t3 = d(i2.ENDPOINT);
                t3 != null && e2.FacebookIWL.set && e2.FacebookIWL.set("tier", t3), o4();
              }, e2.FacebookIWLSessionEnd = function() {
                C.removeItem(g), l3 ? (a3 = false, l3()) : e2.close();
              }, u2.src = c(n4, i2.ENDPOINT, r5, s3, typeof e2 != "undefined" && e2.location != null ? e2.location.hostname : void 0);
              var m2 = t2.body;
              m2 && (e2.__iwlBootstrapTiming && (e2.__iwlBootstrapTiming.scriptLoadStart = p()), m2.appendChild(u2));
            }
            var b = function(t3) {
              return !!(o3 && o3.pixelsByID && u(o3.pixelsByID, t3));
            };
            function v(t3, n4) {
              if (!a3) {
                var r5 = C.getItem(g);
                if (!(r5 == null || r5 === "")) {
                  var o4 = JSON.parse(r5), i3 = o4.pixelID, l3 = o4.graphToken, u2 = o4.sessionStartTime, c2 = o4.valueCurrencyDiagnostics, d2 = o4.deepLinkContext;
                  a3 = true, s2(i3, l3, function() {
                    var t4 = b(i3) ? i3.toString() : null;
                    e2.__iwlBootstrapTiming && (e2.__iwlBootstrapTiming.initStart = p());
                    try {
                      e2.FacebookIWL.init(t4, l3, u2, c2, d2);
                    } finally {
                      e2.__iwlBootstrapTiming && (e2.__iwlBootstrapTiming.initEnd = p()), e2.FacebookIWL.logBootstrapTiming && e2.FacebookIWL.logBootstrapTiming(), delete e2.__iwlBootstrapTiming;
                    }
                  }, t3, n4);
                }
              }
            }
            function S(t3, n4, r5) {
              a3 || s2(t3, n4, function() {
                return e2.FacebookIWL.showConfirmModal(t3);
              }, void 0, r5);
            }
            function R(e3, t3, n4, r5, o4, a4, i3) {
              C.setItem(g, JSON.stringify({ graphToken: e3, pixelID: t3, sessionStartTime: n4, valueCurrencyDiagnostics: a4 != null ? a4 : void 0, deepLinkContext: i3 != null ? i3 : void 0 })), v(r5, o4);
            }
            n3.listen(function(t3) {
              var n4 = t3.graphToken, r5 = t3.pixelID;
              R(n4, r5), e2.FacebookIWLSessionEnd = function() {
                return C.removeItem(g);
              };
            });
            function L(t3) {
              var n4 = t3.data, r5 = n4.graphToken, a4 = n4.msg_type, i3 = n4.pixelID, s3 = n4.sessionStartTime, c2 = n4.source, d2 = n4.valueCurrencyDiagnostics, y2 = n4.deepLinkContext;
              if (o3 && o3.pixelsByID && o3.pixelsByID[i3] && o3.pixelsByID[i3].codeless === "false") {
                m({ pixelID: i3, type: "SITE_CODELESS_OPT_OUT" });
                return;
              }
              var b2 = _.test(t3.origin) || f.test(t3.origin) || c2 === h && t3.source === e2;
              if (!(C.getItem(g) || !b2 || !(t3.data && (a4 === "FACEBOOK_IWL_BOOTSTRAP" || a4 === "FACEBOOK_IWL_CONFIRM_DOMAIN")))) {
                if (!u(o3.pixelsByID, i3)) {
                  t3.source.postMessage("FACEBOOK_IWL_ERROR_PIXEL_DOES_NOT_MATCH", t3.origin);
                  return;
                }
                switch (a4) {
                  case "FACEBOOK_IWL_BOOTSTRAP": {
                    e2.__iwlBootstrapTiming = { listenerReadyAt: l2, bootstrapReceivedAt: p() }, t3.source.postMessage("FACEBOOK_IWL_BOOTSTRAP_ACK", t3.origin);
                    var v2 = c2 === h && t3.source === e2, L2 = v2 ? function() {
                      return t3.source.postMessage("FACEBOOK_IWL_SESSION_ENDED", t3.origin);
                    } : void 0;
                    R(r5, i3, s3, L2, v2, d2, y2);
                    break;
                  }
                  case "FACEBOOK_IWL_CONFIRM_DOMAIN": {
                    t3.source.postMessage("FACEBOOK_IWL_CONFIRM_DOMAIN_ACK", t3.origin), S(i3, r5);
                    break;
                  }
                }
              }
            }
            if (C.getItem(g)) {
              v();
              return;
            }
            l2 = p(), e2.addEventListener("message", L);
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.iwlbootstrapper"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.iwlbootstrapper", o.exports), a2.ensureModuleRegistered("fbevents.plugins.iwlbootstrapper", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    if (a2.execStart = e.performance && e.performance.now && e.performance.now(), !(function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })()) return;
    function i(e2) {
      "@babel/helpers - typeof";
      return i = typeof Symbol == "function" && typeof (typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && typeof Symbol == "function" && e3.constructor === Symbol && e3 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : typeof e3;
      }, i(e2);
    }
    function l(e2, t2) {
      for (var n2 = 0; n2 < t2.length; n2++) {
        var r2 = t2[n2];
        r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e2, y(r2.key), r2);
      }
    }
    function s(e2, t2, n2) {
      return t2 && l(e2.prototype, t2), n2 && l(e2, n2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
    }
    function u(e2, t2) {
      if (!(e2 instanceof t2)) throw new TypeError("Cannot call a class as a function");
    }
    function c(e2, t2, n2) {
      return t2 = _(t2), d(e2, p() ? Reflect.construct(t2, n2 || [], _(e2).constructor) : t2.apply(e2, n2));
    }
    function d(e2, t2) {
      if (t2 && (i(t2) == "object" || typeof t2 == "function")) return t2;
      if (t2 !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
      return m(e2);
    }
    function m(e2) {
      if (e2 === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e2;
    }
    function p() {
      try {
        var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
      } catch (e3) {
      }
      return (p = function() {
        return !!e2;
      })();
    }
    function _(e2) {
      return _ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e3) {
        return e3.__proto__ || Object.getPrototypeOf(e3);
      }, _(e2);
    }
    function f(e2, t2) {
      if (typeof t2 != "function" && t2 !== null) throw new TypeError("Super expression must either be null or a function");
      e2.prototype = Object.create(t2 && t2.prototype, { constructor: { value: e2, writable: true, configurable: true } }), Object.defineProperty(e2, "prototype", { writable: false }), t2 && g(e2, t2);
    }
    function g(e2, t2) {
      return g = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e3, t3) {
        return e3.__proto__ = t3, e3;
      }, g(e2, t2);
    }
    function h(e2, t2, n2) {
      return (t2 = y(t2)) in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
    }
    function y(e2) {
      var t2 = C(e2, "string");
      return i(t2) == "symbol" ? t2 : t2 + "";
    }
    function C(e2, t2) {
      if (i(e2) != "object" || !e2) return e2;
      var n2 = e2[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n2 !== void 0) {
        var r2 = n2.call(e2, t2 || "default");
        if (i(r2) != "object") return r2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t2 === "string" ? String : Number)(e2);
    }
    a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEventsOptTrackingOptions", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          o2.exports = { AUTO_CONFIG_OPT_OUT: 1, AUTO_CONFIG: 2, CONFIG_LOADING: 4, SUPPORTS_DEFINE_PROPERTY: 8, SUPPORTS_SEND_BEACON: 16, HAS_INVALIDATED_PII: 32, SHOULD_PROXY: 64, IS_HEADLESS: 128, IS_SELENIUM: 256, HAS_DETECTION_FAILED: 512, HAS_CONFLICTING_PII: 1024, HAS_AUTOMATCHED_PII: 2048, FIRST_PARTY_COOKIES: 4096, IS_SHADOW_TEST: 8192, SMART_SETUP_OPT_OUT: 16384, IS_FIRST_EVENT: 32768, IS_WEBDRIVER: 65536 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsProxyState", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = false;
          o2.exports = { getShouldProxy: function() {
            return e3;
          }, setShouldProxy: function(n3) {
            e3 = n3;
          } };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsTimespentMarkerState", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var e3 = {};
          o2.exports = { arm: function(n3) {
            e3[n3] = true;
          }, consume: function(n3) {
            return e3[n3] !== true ? false : (e3[n3] = false, true);
          } };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.opttracking", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsEvents"), n3 = t3.getCustomParameters, r3 = t3.piiAutomatched, i3 = t3.piiConflicting, l2 = t3.piiInvalidated, d2 = a2.getFbeventsModules("SignalsFBEventsOptTrackingOptions"), m2 = a2.getFbeventsModules("SignalsFBEventsPlugin"), p2 = a2.getFbeventsModules("SignalsFBEventsProxyState"), _2 = a2.getFbeventsModules("SignalsFBEventsTimespentMarkerState"), g2 = a2.getFbeventsModules("SignalsFBEventsUtils"), y2 = g2.some, C2 = false;
          function b() {
            try {
              var e3 = {};
              Object.defineProperty(e3, "test", {});
            } catch (e4) {
              return false;
            }
            return true;
          }
          function v() {
            return !!(e2.navigator && e2.navigator.sendBeacon);
          }
          function S(e3, t4) {
            return e3 ? t4 : 0;
          }
          var R = ["_selenium", "callSelenium", "_Selenium_IDE_Recorder"], L = ["__webdriver_evaluate", "__selenium_evaluate", "__webdriver_script_function", "__webdriver_script_func", "__webdriver_script_fn", "__fxdriver_evaluate", "__driver_unwrapped", "__webdriver_unwrapped", "__driver_evaluate", "__selenium_unwrapped", "__fxdriver_unwrapped"];
          function E() {
            if (I(R)) return true;
            var t4 = y2(L, function(t5) {
              return !!e2.document[t5];
            });
            if (t4) return true;
            var n4 = e2.document;
            for (var r4 in n4) if (r4.match(/\$[a-z]dc_/) && n4[r4].cache_) return true;
            if (e2.external && e2.external.toString && e2.external.toString().indexOf("Sequentum") >= 0) return true;
            if (n4.documentElement && n4.documentElement.getAttribute) {
              var o3 = y2(["selenium", "webdriver", "driver"], function(t5) {
                return !!e2.document.documentElement.getAttribute(t5);
              });
              if (o3) return true;
            }
            return false;
          }
          function k() {
            return !!(I(["_phantom", "__nightmare", "callPhantom"]) || /HeadlessChrome/.test(e2.navigator.userAgent));
          }
          function I(t4) {
            var n4 = y2(t4, function(t5) {
              return !!e2[t5];
            });
            return n4;
          }
          function T() {
            var t4 = 0, n4 = 0, r4 = 0, o3 = 0;
            try {
              t4 = S(E(), d2.IS_SELENIUM), n4 = S(k(), d2.IS_HEADLESS), r4 = S(e2.navigator.webdriver === true, d2.IS_WEBDRIVER);
            } catch (e3) {
              o3 = d2.HAS_DETECTION_FAILED;
            }
            return { hasDetectionFailed: o3, isHeadless: n4, isSelenium: t4, isWebdriver: r4 };
          }
          var D = (function(e3) {
            function t4() {
              var e4;
              u(this, t4);
              for (var n4 = arguments.length, r4 = new Array(n4), o3 = 0; o3 < n4; o3++) r4[o3] = arguments[o3];
              return e4 = c(this, t4, [].concat(r4)), h(e4, "OPTIONS", d2), e4;
            }
            return f(t4, e3), s(t4);
          })(m2), x = new D(function(e3, t4) {
            if (!C2) {
              var o3 = {};
              l2.listen(function(e4) {
                e4 != null && (o3[typeof e4 == "string" ? e4 : e4.id] = true);
              });
              var a3 = {};
              i3.listen(function(e4) {
                e4 != null && (a3[typeof e4 == "string" ? e4 : e4.id] = true);
              });
              var s2 = {};
              r3.listen(function(e4) {
                e4 != null && (s2[typeof e4 == "string" ? e4 : e4.id] = true);
              }), n3.listen(function(n4) {
                var r4 = t4.optIns, i4 = S(n4 != null && r4.isOptedOut(n4.id, "AutomaticSetup") && r4.isOptedOut(n4.id, "InferredEvents") && r4.isOptedOut(n4.id, "Microdata"), d2.AUTO_CONFIG_OPT_OUT), l3 = S(n4 != null && (r4.isOptedIn(n4.id, "AutomaticSetup") || r4.isOptedIn(n4.id, "InferredEvents") || r4.isOptedIn(n4.id, "Microdata")), d2.AUTO_CONFIG), u2 = S(e3.disableConfigLoading !== true, d2.CONFIG_LOADING), c2 = S(b(), d2.SUPPORTS_DEFINE_PROPERTY), m3 = S(v(), d2.SUPPORTS_SEND_BEACON), f2 = S(n4 != null && a3[n4.id], d2.HAS_CONFLICTING_PII), g3 = S(n4 != null && o3[n4.id], d2.HAS_INVALIDATED_PII), h2 = S(n4 != null && s2[n4.id], d2.HAS_AUTOMATCHED_PII), y3 = S(p2.getShouldProxy(), d2.SHOULD_PROXY), C3 = S(n4 != null && r4.isOptedIn(n4.id, "FirstPartyCookies"), d2.FIRST_PARTY_COOKIES), R2 = S(n4 != null && r4.isOptedIn(n4.id, "ShadowTest"), d2.IS_SHADOW_TEST), L2 = S(n4 != null && (t4.disableSmartSetup || r4.isOptedOut(n4.id, "SmartSetup")), d2.SMART_SETUP_OPT_OUT), E2 = S(n4 != null && _2.consume(n4.id), d2.IS_FIRST_EVENT), k2 = T(), I2 = i4 | l3 | u2 | c2 | m3 | g3 | y3 | k2.isHeadless | k2.isSelenium | k2.hasDetectionFailed | k2.isWebdriver | f2 | h2 | C3 | R2 | L2 | E2;
                return { o: I2 };
              }), C2 = true;
            }
          });
          o2.exports = x;
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.opttracking"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.opttracking", o.exports), a2.ensureModuleRegistered("fbevents.plugins.opttracking", function() {
      return o.exports;
    });
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.prohibitedsources", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), n3 = a2.getFbeventsModules("SignalsFBEventsEvents"), r3 = n3.configLoaded, i2 = a2.getFbeventsModules("SignalsFBEventsLogging"), l = a2.getFbeventsModules("SignalsFBEventsPlugin"), s = a2.getFbeventsModules("SignalsFBEventsUtils"), u = s.filter, c = a2.getFbeventsModules("sha256_with_dependencies_new"), d = new l(function(n4, o3) {
            r3.listen(function(n5) {
              var r4 = o3.optIns.isOptedIn(n5, "ProhibitedSources");
              if (r4) {
                var a3 = o3.getPixel(n5);
                if (a3 != null) {
                  var l2 = t3.get(a3.id, "prohibitedSources");
                  if (l2 != null) {
                    var s2 = u(l2.prohibitedSources, function(t4) {
                      return t4.domain != null && t4.domain === c(e2.location.hostname);
                    }).length > 0;
                    s2 && (o3.locks.lock("prohibited_sources_".concat(n5)), i2.consoleWarn("[fbpixel] " + a3.id + " is unavailable. Go to Events Manager to learn more"));
                  }
                }
              }
            });
          });
          o2.exports = d;
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.prohibitedsources"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.prohibitedsources", o.exports), a2.ensureModuleRegistered("fbevents.plugins.prohibitedsources", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("signalsFBEventsIsLegacyURLUnavailable", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          function e3() {
            try {
              return typeof URL != "function";
            } catch (e4) {
              return true;
            }
          }
          o2.exports = e3;
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.unwanteddata", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsEvents"), n3 = t3.validateCustomParameters, r3 = t3.validateUrlParameters, i2 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), l = a2.getFbeventsModules("SignalsFBEventsLogging"), s = a2.getFbeventsModules("SignalsFBEventsPlugin"), u = a2.getFbeventsModules("signalsFBEventsIsLegacyURLUnavailable"), c = a2.getFbeventsModules("SignalsFBEventsUtils"), d = a2.getFbeventsModules("sha256_with_dependencies_new"), m = c.map, p = false;
          o2.exports = new s(function(t4, o3) {
            n3.listen(function(e3, n4, r4) {
              if (e3 == null) return {};
              t4.performanceMark("fbevents:start:unwantedDataProcessing", e3.id);
              var a4 = o3.optIns.isOptedIn(e3.id, "UnwantedData");
              if (!a4) return {};
              var s2 = o3.optIns.isOptedIn(e3.id, "ProtectedDataMode"), u2 = i2.get(e3.id, "unwantedData");
              if (u2 == null) return {};
              var p2 = false, _ = [], f = [], g = {};
              if (u2.blacklisted_keys != null) {
                var h = u2.blacklisted_keys[r4];
                if (h != null) {
                  var y = h.cd;
                  m(y, function(e4) {
                    c.hasOwn(n4, e4) && (p2 = true, _.push(e4), delete n4[e4]);
                  });
                }
              }
              if (u2.sensitive_keys != null) {
                var C = u2.sensitive_keys[r4];
                if (C != null) {
                  var b = C.cd;
                  Object.keys(n4).forEach(function(e4) {
                    m(b, function(t5) {
                      d(e4) === t5 && (p2 = true, f.push(t5), delete n4[e4]);
                    });
                  });
                }
              }
              if (g.unwantedParams = _, g.restrictedParams = f, p2 && !s2) {
                var v = _.length > 0, S = f.length > 0;
                if (v || S) {
                  t4.performanceMark("fbevents:end:unwantedDataProcessing", e3.id), l.logUserError({ type: "UNWANTED_CUSTOM_DATA" });
                  var R = {};
                  return v && (R.up = _.join(",")), S && (R.rp = f.join(",")), R;
                }
              }
              return t4.performanceMark("fbevents:end:unwantedDataProcessing", e3.id), {};
            });
            function a3(e3, t5, n4, r4, o4) {
              var a4 = new URLSearchParams(t5.search), i3 = [], l2 = [], s2 = {};
              if (n4.blacklisted_keys != null) {
                var u2 = n4.blacklisted_keys[r4];
                if (u2 != null) {
                  var c2 = u2.url;
                  m(c2, function(e4) {
                    a4.has(e4) && (p = true, i3.push(e4), a4.set(e4, "_removed_"));
                  });
                }
              }
              if (n4.sensitive_keys != null) {
                var _ = n4.sensitive_keys[r4];
                if (_ != null) {
                  var f = _.url;
                  a4.forEach(function(e4, t6) {
                    m(f, function(e5) {
                      d(t6) === e5 && (p = true, l2.push(e5), a4.set(t6, "_removed_"));
                    });
                  });
                }
              }
              return s2.unwantedParams = i3, s2.restrictedParams = l2, p ? (o4 || (i3.length > 0 && e3.append("up_url", i3.join(",")), l2.length > 0 && e3.append("rp_url", l2.join(","))), a4.toString()) : "";
            }
            r3.listen(function(n4, r4, s2, d2) {
              if (n4 != null) {
                t4.performanceMark("fbevents:start:validateUrlProcessing", n4.id);
                var m2 = o3.optIns.isOptedIn(n4.id, "UnwantedData");
                if (m2) {
                  var _ = o3.optIns.isOptedIn(n4.id, "ProtectedDataMode"), f = i2.get(n4.id, "unwantedData");
                  if (f != null) {
                    var g = typeof e2.URL == "function" ? e2.URL : e2.webkitURL;
                    p = false, u() && c.some(["dl", "rl"], function(e3) {
                      return c.hasOwn(r4, e3) && r4[e3].length > 0;
                    }) && d2.replaceObjectEntry("ie", { n: "1" }), ["dl", "rl"].forEach(function(e3) {
                      if (c.hasOwn(r4, e3) && r4[e3].length > 0) {
                        if (typeof g != "function" || typeof g.canParse == "function" && !g.canParse(r4[e3])) {
                          typeof g == "function" && d2.replaceObjectEntry("ie", { url_parse_fix: "1" }), delete r4[e3];
                          return;
                        }
                        var t5;
                        try {
                          t5 = new g(r4[e3]);
                        } catch (t6) {
                          d2.replaceObjectEntry("ie", { url_parse_fix: "1" }), delete r4[e3], l.logError(t6, "pixel", "unwanteddata");
                          return;
                        }
                        var n5 = a3(d2, t5, f, s2, _);
                        p && n5.length > 0 && (t5.search = n5, r4[e3] = t5.toString());
                      }
                    }), p && l.logUserError({ type: "UNWANTED_URL_DATA" }), t4.performanceMark("fbevents:end:validateUrlProcessing", n4.id);
                  }
                }
              }
            });
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.unwanteddata"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.unwanteddata", o.exports), a2.ensureModuleRegistered("fbevents.plugins.unwanteddata", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.eventvalidation", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsPlugin"), t3 = a2.getFbeventsModules("SignalsFBEventsSendEventEvent"), n3 = a2.getFbeventsModules("SignalsFBEventsTyped"), r3 = n3.coerce, i2 = n3.Typed, l = a2.getFbeventsModules("SignalsFBEventsLogging"), s = l.logUserError, u = a2.getFbeventsModules("sha256_with_dependencies_new"), c = new e3(function(e4, n4) {
            t3.listen(function(e5) {
              var t4 = e5.id, o3 = e5.eventName, a3 = r3(t4, i2.fbid());
              if (a3 == null) return false;
              var l2 = n4.optIns.isOptedIn(a3, "EventValidation");
              if (!l2) return false;
              var c2 = n4.pluginConfig.get(a3, "eventValidation");
              if (c2 == null) return false;
              var d = c2.unverifiedEventNames, m = c2.restrictedEventNames, p = false, _ = false, f = u(o3);
              return d && (p = d.includes(o3) || f != null && d.includes(f), p && s({ type: "UNVERIFIED_EVENT" })), m && (_ = m.includes(o3) || f != null && m.includes(f), _ && s({ type: "RESTRICTED_EVENT" })), p || _;
            });
          });
          o2.exports = c;
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.eventvalidation"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.eventvalidation", o.exports), a2.ensureModuleRegistered("fbevents.plugins.eventvalidation", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    if (a2.execStart = e.performance && e.performance.now && e.performance.now(), !(function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })()) return;
    function i(e2, t2) {
      var n2 = typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e2["@@iterator"];
      if (!n2) {
        if (Array.isArray(e2) || (n2 = l(e2)) || t2 && e2 && typeof e2.length == "number") {
          n2 && (e2 = n2);
          var r2 = 0, o2 = function() {
          };
          return { s: o2, n: function() {
            return r2 >= e2.length ? { done: true } : { done: false, value: e2[r2++] };
          }, e: function(t3) {
            throw t3;
          }, f: o2 };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var a3, i2 = true, s2 = false;
      return { s: function() {
        n2 = n2.call(e2);
      }, n: function() {
        var e3 = n2.next();
        return i2 = e3.done, e3;
      }, e: function(t3) {
        s2 = true, a3 = t3;
      }, f: function() {
        try {
          i2 || n2.return == null || n2.return();
        } finally {
          if (s2) throw a3;
        }
      } };
    }
    function l(e2, t2) {
      if (e2) {
        if (typeof e2 == "string") return s(e2, t2);
        var n2 = {}.toString.call(e2).slice(8, -1);
        return n2 === "Object" && e2.constructor && (n2 = e2.constructor.name), n2 === "Map" || n2 === "Set" ? Array.from(e2) : n2 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? s(e2, t2) : void 0;
      }
    }
    function s(e2, t2) {
      (t2 == null || t2 > e2.length) && (t2 = e2.length);
      for (var n2 = 0, r2 = Array(t2); n2 < t2; n2++) r2[n2] = e2[n2];
      return r2;
    }
    a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEventsClientHintTypedef", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsTyped"), t3 = e3.Typed, n3 = t3.objectWithFields({ brands: t3.array(), platform: t3.allowNull(t3.string()), getHighEntropyValues: t3.func() }), r3 = t3.objectWithFields({ model: t3.allowNull(t3.string()), platformVersion: t3.allowNull(t3.string()), fullVersionList: t3.array() });
          o2.exports = { userAgentDataTypedef: n3, highEntropyResultTypedef: r3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEventsGetIsAndroidChrome", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i2 = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("signalsFBEventsGetIsChrome");
          function t3(e4) {
            return e4 === void 0 ? false : e4.platform === "Android" && e4.brands.map(function(e5) {
              return e5.brand;
            }).join(", ").includes("Chrome");
          }
          function n3(t4) {
            var n4 = t4.indexOf("Android") >= 0, r3 = e3();
            return n4 && r3;
          }
          o2.exports = { checkIsAndroidChromeWithClientHint: t3, checkIsAndroidChrome: n3 };
        })(), o2.exports;
      })(e, t, n, r);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.clienthint", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, l2 = o2.exports;
        return (function() {
          "use strict";
          var t3 = a2.getFbeventsModules("SignalsFBEventsPlugin"), n3 = a2.getFbeventsModules("SignalsParamList"), r3 = a2.getFbeventsModules("SignalsFBEventsLogging"), l3 = r3.logWarning, s2 = r3.logInfo, u = r3.META_PIXEL_PRODUCT_NAME, c = a2.getFbeventsModules("SignalsFBEventsTyped"), d = c.coerce, m = a2.getFbeventsModules("SignalsFBEventsClientHintTypedef"), p = m.userAgentDataTypedef, _ = m.highEntropyResultTypedef, f = a2.getFbeventsModules("SignalsFBEventsGetIsAndroidChrome"), g = f.checkIsAndroidChrome, h = "chmd", y = "chpv", C = "chfv", b = [h, y, C], v = "clientHint", S = "clienthint";
          function R(e3) {
            var t4 = d(e3, _);
            if (t4 == null) return s2(new Error("[ClientHint Error] getHighEntropyValues returned null from Android Chrome source"), u, S), /* @__PURE__ */ new Map();
            var n4 = /* @__PURE__ */ new Map();
            n4.set(h, String(t4.model)), n4.set(y, String(t4.platformVersion));
            var r4, o3, a3 = i(t4.fullVersionList), l4;
            try {
              for (a3.s(); !(l4 = a3.n()).done; ) o3 = l4.value, o3.brand.includes("Chrome") && (r4 = o3.version);
            } catch (e4) {
              a3.e(e4);
            } finally {
              a3.f();
            }
            return n4.set(C, String(r4)), n4;
          }
          function L(e3, t4) {
            var n4 = i(b), r4;
            try {
              for (n4.s(); !(r4 = n4.n()).done; ) {
                var o3 = r4.value;
                e3.get(o3) == null && e3.append(o3, t4.get(o3));
              }
            } catch (e4) {
              n4.e(e4);
            } finally {
              n4.f();
            }
          }
          function E(e3, t4, r4) {
            var o3 = R(e3), a3 = t4.customParams || new n3();
            L(a3, o3), t4.customParams = a3;
          }
          var k = new t3(function(t4, n4) {
            var r4 = d(e2.navigator.userAgentData, p);
            if (r4 == null) {
              e2.navigator.userAgentData != null && l3(new Error("[ClientHint Error] UserAgentData coerce error"), u, S);
              return;
            } else if (!g(e2.navigator.userAgent)) return;
            var o3 = e2.navigator.userAgentData.getHighEntropyValues(["model", "platformVersion", "fullVersionList"]).then(function(e3) {
              var t5 = n4.asyncParamFetchers.get(v);
              return t5 != null && t5.result == null && (t5.result = e3, n4.asyncParamFetchers.set(v, t5)), e3;
            }).catch(function(e3) {
              var t5 = e3 instanceof Error ? e3.message : String(e3);
              l3(new Error("[ClientHint Error] Fetch error: ".concat(t5)), u, S);
            });
            n4.asyncParamFetchers.set(v, { request: o3, callback: E }), n4.asyncParamPromisesAllSettled = false;
          });
          o2.exports = k;
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.clienthint"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.clienthint", o.exports), a2.ensureModuleRegistered("fbevents.plugins.clienthint", function() {
      return o.exports;
    });
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.unwantedparams", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsEvents"), t3 = e3.validateCustomParameters, n3 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), r3 = a2.getFbeventsModules("SignalsFBEventsPlugin"), i2 = a2.getFbeventsModules("SignalsFBEventsUtils"), l = i2.each, s = i2.hasOwn;
          o2.exports = new r3(function(e4, r4) {
            t3.listen(function(t4, o3, a3) {
              if (t4 == null) return {};
              e4.performanceMark("fbevents:start:unwantedParamsProcessing", t4.id);
              var i3 = r4.optIns.isOptedIn(t4.id, "UnwantedParams");
              if (!i3) return {};
              var u = n3.get(t4.id, "unwantedParams");
              if (u == null || u.unwantedParams == null) return {};
              var c = [];
              return l(u.unwantedParams, function(e5) {
                s(o3, e5) && (c.push(e5), delete o3[e5]);
              }), e4.performanceMark("fbevents:end:unwantedParamsProcessing", t4.id), c.length > 0 ? { spb: c.join(",") } : {};
            });
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.unwantedparams"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.unwantedparams", o.exports), a2.ensureModuleRegistered("fbevents.plugins.unwantedparams", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.standardparamchecks", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsLogging"), t3 = e3.logUserError, n3 = a2.getFbeventsModules("SignalsFBEventsEvents"), r3 = n3.lateValidateCustomParameters, i2 = a2.getFbeventsModules("SignalsFBEventsConfigStore"), l = a2.getFbeventsModules("SignalsFBEventsPlugin"), s = a2.getFbeventsModules("SignalsFBEventsUtils"), u = s.each, c = s.some, d = s.keys;
          function m(e4, t4) {
            var n4;
            if (!t4) return false;
            if (t4.require_exact_match) {
              var r4;
              return c((r4 = t4.potential_matches) !== null && r4 !== void 0 ? r4 : [], function(t5) {
                return t5.toLowerCase() === e4.toLowerCase();
              });
            }
            return c((n4 = t4.potential_matches) !== null && n4 !== void 0 ? n4 : [], function(t5) {
              return new RegExp(t5).test(e4);
            });
          }
          o2.exports = new l(function(e4, n4) {
            r3.listen(function(e5, r4, o3) {
              var a3 = n4.optIns.isOptedIn(e5, "StandardParamChecks");
              if (!a3) return {};
              var l2 = i2.get(e5, "standardParamChecks");
              if (l2 == null || l2.standardParamChecks == null) return {};
              var s2 = [];
              return u(d(r4), function(n5) {
                var o4 = l2.standardParamChecks ? l2.standardParamChecks[n5] || [] : [];
                if (!o4 || o4.length == 0) return {};
                var a4 = c(o4, function(e6) {
                  return m(String(r4[n5]), e6);
                });
                a4 || (s2.push(n5), t3({ invalidParamName: n5, pixelID: e5, type: "INVALID_PARAM_FORMAT" }));
              }), u(s2, function(e6) {
                delete r4[e6];
              }), s2.length > 0 ? { rks: s2.join(",") } : {};
            });
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.standardparamchecks"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.standardparamchecks", o.exports), a2.ensureModuleRegistered("fbevents.plugins.standardparamchecks", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    a2.execStart = e.performance && e.performance.now && e.performance.now(), (function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })() && (a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents.plugins.gating", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, i = o2.exports;
        return (function() {
          "use strict";
          var e3 = a2.getFbeventsModules("SignalsFBEventsPlugin"), t3 = a2.getFbeventsModules("SignalsFBEventsEvents"), n3 = t3.gateCheckEvent, r3 = t3.configLoaded, i2 = a2.getFbeventsModules("signalsFBEventsFeatureGate"), l = a2.getFbeventsModules("SignalsFBEventsUtils"), s = l.each, u = l.keys;
          o2.exports = new e3(function(e4, t4) {
            var o3 = [];
            function a3(e5, t5, n4, r4) {
              var o4 = i2(e5, r4), a4 = o4 ? t5 : n4;
              try {
                a4(e5, r4);
              } catch (e6) {
              }
            }
            function l2(e5, t5, n4, r4, a4) {
              o3.push({ gateName: e5, onEnabled: t5, onDisabled: n4, pixelID: r4, checkedPixels: a4 });
            }
            function c(e5, n4, r4, o4) {
              if (t4.configsLoaded[o4]) {
                a3(e5, n4, r4, o4);
                return;
              }
              l2(e5, n4, r4, o4, /* @__PURE__ */ new Set());
            }
            function d(e5, n4, r4) {
              var o4 = /* @__PURE__ */ new Set(), i3 = u(t4.pixelsByID);
              s(i3, function(i4) {
                t4.configsLoaded[i4] && (a3(e5, n4, r4, i4), o4.add(i4));
              }), l2(e5, n4, r4, null, o4);
            }
            function m(e5, t5) {
              var n4 = e5.gateName, r4 = e5.onEnabled, o4 = e5.onDisabled, i3 = e5.pixelID;
              return i3 !== t5 ? false : (a3(n4, r4, o4, t5), true);
            }
            function p(e5, t5) {
              var n4 = e5.gateName, r4 = e5.onEnabled, o4 = e5.onDisabled, i3 = e5.checkedPixels;
              i3.has(t5) || (a3(n4, r4, o4, t5), i3.add(t5));
            }
            n3.listen(function(e5, t5, n4, r4) {
              r4 != null ? c(e5, t5, n4, r4) : d(e5, t5, n4);
            }), r3.listen(function(e5) {
              var t5 = [];
              s(o3, function(n4) {
                if (n4.pixelID != null) {
                  var r4 = m(n4, e5);
                  r4 || t5.push(n4);
                } else p(n4, e5), t5.push(n4);
              }), o3.length = 0, s(t5, function(e6) {
                return o3.push(e6);
              });
            });
          });
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents.plugins.gating"), a2.registerPlugin && a2.registerPlugin("fbevents.plugins.gating", o.exports), a2.ensureModuleRegistered("fbevents.plugins.gating", function() {
      return o.exports;
    }));
  })();
})(window, document, location, history);
(function(e, t, n, r) {
  var o = { exports: {} }, a = o.exports;
  (function() {
    var a2 = e.fbq;
    if (a2.execStart = e.performance && e.performance.now && e.performance.now(), !(function() {
      var t2 = e.postMessage || function() {
      };
      return a2 ? true : (t2({ action: "FB_LOG", logType: "Facebook Pixel Error", logMessage: "Pixel code is not installed correctly on this page" }, "*"), "error" in console, false);
    })()) return;
    function i(e2) {
      "@babel/helpers - typeof";
      return i = typeof Symbol == "function" && typeof (typeof Symbol == "function" ? Symbol.iterator : "@@iterator") == "symbol" ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && typeof Symbol == "function" && e3.constructor === Symbol && e3 !== (typeof Symbol == "function" ? Symbol.prototype : "@@prototype") ? "symbol" : typeof e3;
      }, i(e2);
    }
    function l(e2, t2) {
      var n2 = Object.keys(e2);
      if (Object.getOwnPropertySymbols) {
        var r2 = Object.getOwnPropertySymbols(e2);
        t2 && (r2 = r2.filter(function(t3) {
          return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
        })), n2.push.apply(n2, r2);
      }
      return n2;
    }
    function s(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var n2 = arguments[t2] != null ? arguments[t2] : {};
        t2 % 2 ? l(Object(n2), true).forEach(function(t3) {
          u(e2, t3, n2[t3]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(n2)) : l(Object(n2)).forEach(function(t3) {
          Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(n2, t3));
        });
      }
      return e2;
    }
    function u(e2, t2, n2) {
      return (t2 = c(t2)) in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
    }
    function c(e2) {
      var t2 = d(e2, "string");
      return i(t2) == "symbol" ? t2 : t2 + "";
    }
    function d(e2, t2) {
      if (i(e2) != "object" || !e2) return e2;
      var n2 = e2[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n2 !== void 0) {
        var r2 = n2.call(e2, t2 || "default");
        if (i(r2) != "object") return r2;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t2 === "string" ? String : Number)(e2);
    }
    function m(e2, t2) {
      return g(e2) || p(e2, t2) || C(e2, t2) || f();
    }
    function p(e2, t2) {
      var n2 = e2 == null ? null : typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] || e2["@@iterator"];
      if (n2 != null) {
        var r2, o2, a3, i2, l2 = [], s2 = true, u2 = false;
        try {
          if (a3 = (n2 = n2.call(e2)).next, t2 === 0) {
            if (Object(n2) !== n2) return;
            s2 = false;
          } else for (; !(s2 = (r2 = a3.call(n2)).done) && (l2.push(r2.value), l2.length !== t2); s2 = true) ;
        } catch (e3) {
          u2 = true, o2 = e3;
        } finally {
          try {
            if (!s2 && n2.return != null && (i2 = n2.return(), Object(i2) !== i2)) return;
          } finally {
            if (u2) throw o2;
          }
        }
        return l2;
      }
    }
    function _(e2) {
      return g(e2) || b(e2) || C(e2) || f();
    }
    function f() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function g(e2) {
      if (Array.isArray(e2)) return e2;
    }
    function h(e2) {
      return v(e2) || b(e2) || C(e2) || y();
    }
    function y() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function C(e2, t2) {
      if (e2) {
        if (typeof e2 == "string") return S(e2, t2);
        var n2 = {}.toString.call(e2).slice(8, -1);
        return n2 === "Object" && e2.constructor && (n2 = e2.constructor.name), n2 === "Map" || n2 === "Set" ? Array.from(e2) : n2 === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2) ? S(e2, t2) : void 0;
      }
    }
    function b(e2) {
      if (typeof Symbol != "undefined" && e2[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"] != null || e2["@@iterator"] != null) return Array.from(e2);
    }
    function v(e2) {
      if (Array.isArray(e2)) return S(e2);
    }
    function S(e2, t2) {
      (t2 == null || t2 > e2.length) && (t2 = e2.length);
      for (var n2 = 0, r2 = Array(t2); n2 < t2; n2++) r2[n2] = e2[n2];
      return r2;
    }
    a2.__fbeventsModules || (a2.__fbeventsModules = {}, a2.__fbeventsResolvedModules = {}, a2.getFbeventsModules = function(e2) {
      return a2.__fbeventsResolvedModules[e2] || (a2.__fbeventsResolvedModules[e2] = a2.__fbeventsModules[e2]()), a2.__fbeventsResolvedModules[e2];
    }, a2.fbIsModuleLoaded = function(e2) {
      return !!a2.__fbeventsModules[e2];
    }, a2.ensureModuleRegistered = function(e2, t2) {
      a2.fbIsModuleLoaded(e2) || (a2.__fbeventsModules[e2] = t2);
    }), a2.ensureModuleRegistered("SignalsFBEvents", function() {
      return (function(e2, t2, n2, r2) {
        var o2 = { exports: {} }, a3 = o2.exports;
        return (function() {
          "use strict";
          var t3 = e2.fbq;
          t3.execStart = e2.performance && typeof e2.performance.now == "function" ? e2.performance.now() : null, t3.performanceMark = function(t4, n4) {
            var r4 = e2.fbq && e2.fbq._releaseSegment ? e2.fbq._releaseSegment : "unknown";
            if (r4 === "canary" && e2.performance != null && typeof e2.performance.mark == "function") try {
              e2.performance.mark(n4 != null ? "".concat(t4, "_").concat(n4) : t4);
            } catch (e3) {
            }
          };
          var n3 = t3.getFbeventsModules("SignalsFBEventsNetworkConfig"), r3 = t3.getFbeventsModules("SignalsFBEventsQE"), a4 = t3.getFbeventsModules("SignalsParamList"), i2 = t3.getFbeventsModules("signalsFBEventsSendEvent"), l2 = i2.sendEvent, u2 = t3.getFbeventsModules("SignalsFBEventsUtils"), c2 = t3.getFbeventsModules("SignalsFBEventsLogging"), d2 = t3.getFbeventsModules("SignalsEventValidation"), p2 = t3.getFbeventsModules("handleEventIdOverride"), f2 = t3.getFbeventsModules("SignalsFBEventsFBQ"), g2 = t3.getFbeventsModules("SignalsFBEventsJSLoader"), y2 = t3.getFbeventsModules("SignalsFBEventsFireLock"), C2 = t3.getFbeventsModules("SignalsFBEventsMobileAppBridge"), b2 = t3.getFbeventsModules("signalsFBEventsInjectMethod"), v2 = t3.getFbeventsModules("signalsFBEventsMakeSafe"), S2 = t3.getFbeventsModules("signalsFBEventsResolveLegacyArguments"), R = t3.getFbeventsModules("SignalsFBEventsPluginManager"), L = t3.getFbeventsModules("signalsFBEventsCoercePixelID"), E = t3.getFbeventsModules("SignalsFBEventsEvents"), k = t3.getFbeventsModules("SignalsFBEventsTyped"), I = k.coerce, T = k.Typed, D = t3.getFbeventsModules("SignalsFBEventsGuardrail"), x = t3.getFbeventsModules("SignalsFBEventsModuleEncodings"), $ = t3.getFbeventsModules("signalsFBEventsDoAutomaticMatching"), P = t3.getFbeventsModules("SignalsFBEventsTrackEventEvent"), N = t3.getFbeventsModules("signalsFBEventsAdvertiserFireState"), M = N.recordAdvertiserFire, w = t3.getFbeventsModules("SignalsFBEventsCensor"), A = w.getCensoredPayload, F = t3.getFbeventsModules("signalsFBEventsUserDataMultiValue"), O = F.ALTERNATE_USER_DATA_SOURCE, B = F.userDataToSourceAttributed, W = t3.getFbeventsModules("SignalsFBEventsMethods"), q = W.gateCheck, U = t3.getFbeventsModules("signalsFBEventsShopifyUtil"), V = U.CHECKOUT_ALERT_DISPLAYED, H = U.getCheckoutAlertParams, G = U.isIncrementalShopifyEvent, z = U.updateContentDataForShopify, j = t3.getFbeventsModules("signalsFBEventsSPANavigationUtil"), K = j.setupSPANavigation, Q = t3.getFbeventsModules("signalsFBEventsUserDataParams"), X = Q.appendUserDataParams, Y = u2.each, J = u2.FBSet, Z = u2.isEmptyObject, ee = u2.isPlainObject, te = u2.isNumber, ne = u2.keys, re = u2.stringStartsWith, oe = E.execEnd, ae = E.fired, ie = E.getCustomParameters, le = E.iwlBootstrap, se = E.piiAutomatched, ue = E.setIWLExtractors, ce = E.setIWLParameterRules, de = E.setUserDataForPDL, me = E.validateCustomParameters, pe = E.validateUrlParameters, _e = E.setESTRules, fe = E.setCCRules, ge = E.automaticPageView, he = E.webchatEvent, ye = t3.getFbeventsModules("SignalsFBEventsCorrectPIIPlacement"), Ce = t3.getFbeventsModules("SignalsFBEventsProcessEmailAddress"), be = t3.getFbeventsModules("SignalsFBEventsAddGmailSuffixToEmail"), ve = t3.getFbeventsModules("SignalsFBEventsPhoneValueEligibility"), Se = ve.filterInvalidPhoneUserData, Re = t3.getFbeventsModules("SignalsFBEventsQEV2"), Le = t3.getFbeventsModules("signalsFBEventsFeatureGate"), Ee = t3.getFbeventsModules("SignalsFBEventsPixelQueueState"), ke = Ee.tryInitQueue, Ie = Ee.tryEnqueueCommand, Te = t3.getFbeventsModules("SignalsFBEventsComparedManagers"), De = c2.logError, xe = c2.logInfo, $e = c2.logUserError, Pe = c2.META_PIXEL_PRODUCT_NAME, Ne = y2.global, Me = -1, we = false, Ae = false, Fe = [], Oe = {}, Be = { PageView: new J(), PixelInitialized: new J() }, We = new f2(t3, Oe), qe = new R(We, Ne), Ue = new J(["eid"]), Ve = "SignalsFBEvents";
          function He(e3, t4, n4, r4) {
            $e({ invalidParamName: e3, invalidParamValue: t4, method: n4, params: r4, type: "INVALID_FBQ_METHOD_PARAMETER" });
          }
          function Ge(e3) {
            for (var t4 in e3) u2.hasOwn(e3, t4) && (this[t4] = e3[t4]);
            return this;
          }
          function ze() {
            try {
              return Ie(arguments), je.apply(this, arguments);
            } catch (e3) {
              De(e3);
            }
          }
          function je() {
            for (var e3 = arguments.length, n4 = new Array(e3), r4 = 0; r4 < e3; r4++) n4[r4] = arguments[r4];
            try {
              if (Ne.isLocked() && n4[0] !== "consent") {
                t3.queue.push(arguments);
                return;
              }
              var o3 = S2(n4), a5 = h(o3.args), i3 = o3.isLegacySyntax, l3 = a5.shift();
              switch (l3) {
                case "addPixelId":
                  we = true, Xe.apply(this, a5);
                  break;
                case "init":
                  Ae = true, Xe.apply(this, a5);
                  break;
                case "set":
                  Ke.apply(this, a5);
                  break;
                case "gateCheck":
                  q.apply(this, a5);
                  break;
                case "track":
                  if (te(a5[0])) {
                    rt.apply(this, a5);
                    break;
                  }
                  if (i3 === true) {
                    et.apply(this, a5);
                    break;
                  }
                  Ze.apply(this, a5);
                  break;
                case "trackCustom":
                  et.apply(this, a5);
                  break;
                case "trackShopify":
                  nt.apply(this, a5);
                  break;
                case "trackWebchat":
                  tt.apply(this, a5);
                  break;
                case "send":
                  ot.apply(this, a5);
                  break;
                case "on":
                  {
                    var s2 = _(a5), u3 = s2[0], c3 = s2.slice(1), d3 = E[u3];
                    d3 && d3.triggerWeakly(c3);
                  }
                  break;
                case "loadPlugin":
                  qe.loadPlugin(a5[0]);
                  break;
                case "skipOpenbridge":
                  {
                    var p3 = m(a5, 1), f3 = p3[0];
                    typeof f3 == "string" ? We.skipOpenbridge(f3) : He("pixel_id", f3, "skipOpenbridge", a5);
                  }
                  break;
                case "optinMetaEnabledCapi":
                  {
                    var g3 = m(a5, 1), y3 = g3[0];
                    typeof y3 == "string" ? We.optinMetaEnabledCapi(y3) : He("pixel_id", y3, "optinMetaEnabledCapi", a5);
                  }
                  break;
                case "disabledExtensions": {
                  var C3 = m(a5, 1), b3 = C3[0];
                  We.pluginConfig.set(null, "disabledExtensions", { disabledExtensions: b3 });
                  break;
                }
                case "dataProcessingOptions":
                  switch (a5.length) {
                    case 1: {
                      var v3 = m(a5, 1), R2 = v3[0];
                      We.pluginConfig.set(null, "dataProcessingOptions", { dataProcessingOptions: R2, dataProcessingCountry: null, dataProcessingState: null });
                      break;
                    }
                    case 3:
                    case 4: {
                      var L2 = m(a5, 3), k2 = L2[0], I2 = L2[1], T2 = L2[2];
                      We.pluginConfig.set(null, "dataProcessingOptions", { dataProcessingOptions: k2, dataProcessingCountry: I2, dataProcessingState: T2 });
                      break;
                    }
                  }
                  break;
                default:
                  We.callMethod(arguments);
                  break;
              }
            } catch (e4) {
              De(e4);
            }
          }
          function Ke(e3) {
            for (var o3 = arguments.length, a5 = new Array(o3 > 1 ? o3 - 1 : 0), i3 = 1; i3 < o3; i3++) a5[i3 - 1] = arguments[i3];
            var l3 = [e3].concat(a5);
            switch (e3) {
              case "endpoint": {
                var s2 = a5[0];
                if (typeof s2 != "string") throw new Error("endpoint value must be a string");
                n3.ENDPOINT = s2;
                break;
              }
              case "cdn": {
                var c3 = a5[0];
                if (typeof c3 != "string") throw new Error("cdn value must be a string");
                g2.CONFIG.CDN_BASE_URL = c3;
                break;
              }
              case "releaseSegment": {
                var m2 = a5[0];
                if (typeof m2 != "string") {
                  He("new_release_segment", m2, "set", l3);
                  break;
                }
                t3._releaseSegment = m2;
                break;
              }
              case "autoConfig": {
                var p3 = a5[0], _2 = a5[1], f3 = p3 === true || p3 === "true" ? "optIn" : "optOut";
                typeof _2 == "string" ? We.callMethod([f3, _2, "AutomaticSetup"]) : _2 === void 0 ? We.disableAutoConfig = f3 === "optOut" : He("pixel_id", _2, "set", l3);
                break;
              }
              case "smartSetup": {
                var h2 = a5[0], y3 = a5[1], b3 = h2 === true || h2 === "true" ? "optIn" : "optOut";
                typeof y3 == "string" ? We.callMethod([b3, y3, "SmartSetup"]) : y3 === void 0 ? We.disableSmartSetup = b3 === "optOut" : He("pixel_id", y3, "set", l3);
                break;
              }
              case "firstPartyCookies": {
                var v3 = a5[0], S3 = a5[1], R2 = v3 === true || v3 === "true" ? "optIn" : "optOut";
                typeof S3 == "string" ? We.callMethod([R2, S3, "FirstPartyCookies"]) : S3 === void 0 ? We.disableFirstPartyCookies = R2 === "optOut" : He("pixel_id", S3, "set", l3);
                break;
              }
              case "experiments": {
                r3.setExperimentsUnsafe.apply(r3, a5);
                break;
              }
              case "experimentsV2": {
                Re.setExperimentsUnsafe.apply(Re, a5);
                break;
              }
              case "guardrails": {
                D.setGuardrailsUnsafe.apply(D, a5);
                break;
              }
              case "moduleEncodings": {
                x.setModuleEncodingsUnsafe.apply(x, a5);
                break;
              }
              case "mobileBridge": {
                var L2 = a5[0], E2 = a5[1];
                if (typeof L2 != "string") {
                  He("pixel_id", L2, "set", l3);
                  break;
                }
                if (typeof E2 != "string") {
                  He("app_id", E2, "set", l3);
                  break;
                }
                C2.registerBridge([L2, E2]);
                break;
              }
              case "iwlExtractors": {
                var k2 = a5[0], P2 = a5[1];
                ue.triggerWeakly({ extractors: P2, pixelID: k2 });
                break;
              }
              case "iwlParameterRules": {
                var N2 = a5[0], M2 = a5[1];
                ce.triggerWeakly({ rules: M2, pixelID: N2 });
                break;
              }
              case "userDataForPDL": {
                var w2 = a5[0], A2 = a5[1];
                de.triggerWeakly({ userData: w2, pixelID: A2 });
                break;
              }
              case "estRules": {
                var F2 = a5[0], B2 = a5[1];
                _e.triggerWeakly({ rules: B2, pixelID: F2 });
                break;
              }
              case "ccRules": {
                var W2 = a5[0], q2 = a5[1];
                fe.triggerWeakly({ rules: q2, pixelID: W2 });
                break;
              }
              case "startIWLBootstrap": {
                var U2 = a5[0], V2 = a5[1];
                le.triggerWeakly({ graphToken: U2, pixelID: V2 });
                break;
              }
              case "parallelfire": {
                var H2 = a5[0], G2 = a5[1];
                We.pluginConfig.set(H2, "parallelfire", { target: G2 });
                break;
              }
              case "openbridge": {
                var z2 = a5[0], j2 = a5[1];
                z2 !== null && j2 !== null && typeof z2 == "string" && typeof j2 == "string" && (We.callMethod(["optIn", z2, "OpenBridge"]), We.pluginConfig.set(z2, "openbridge", { endpoints: [{ endpoint: j2 }] }));
                break;
              }
              case "trackSingleOnly": {
                var K2 = a5[0], Q2 = a5[1], X2 = I(K2, T.boolean()), Y2 = I(Q2, T.fbid());
                if (Y2 == null) {
                  He("pixel_id", Q2, "set", l3);
                  break;
                }
                if (X2 == null) {
                  He("on_or_off", K2, "set", l3);
                  break;
                }
                var J2 = d2.validateMetadata(e3);
                J2.error && $e(J2.error), J2.warnings && J2.warnings.forEach(function(e4) {
                  $e(e4);
                }), u2.hasOwn(Oe, Y2) ? Oe[Y2].trackSingleOnly = X2 : $e({ metadataValue: e3, pixelID: Y2, type: "SET_METADATA_ON_UNINITIALIZED_PIXEL_ID" });
                break;
              }
              case "shopifySandboxContext": {
                var Z2 = a5[0];
                if (Z2 != null && ee(Z2)) {
                  var te2 = Z2.pixelId;
                  typeof te2 == "string" && te2.length > 0 && We.pluginConfig.set(te2, "shopifySandboxContext", Z2);
                }
                break;
              }
              case "userData": {
                var ne2 = a5[0], re2 = ne2 == null || ee(ne2);
                if (!re2) {
                  He("user_data", ne2, "set", l3);
                  return;
                }
                for (var oe2 = 0; oe2 < Fe.length; oe2++) {
                  var ae2 = Fe[oe2], ie2 = We.optIns.isOptedIn(ae2.id, "AutomaticMatching"), se2 = We.optIns.isOptedIn(ae2.id, "ShopifyAppIntegratedPixel");
                  !Le("enable_shopify_additional_events", ae2.id) && se2 && ne2 && u2.hasOwn(ne2, "external_id") && delete ne2.external_id, ie2 && se2 ? $(We, ae2, ne2, null, {}, null, O.EXPLICIT_API) : He("pixel_id", ae2.id, "set", l3);
                }
                break;
              }
              default: {
                Qe(e3, a5, l3);
                break;
              }
            }
          }
          function Qe(e3, t4, n4) {
            var r4 = We.pluginConfig.getWithGlobalFallback(null, "dataProcessingOptions"), o3 = r4 != null && r4.dataProcessingOptions.includes("LDU"), a5 = m(t4, 2), i3 = a5[0], l3 = a5[1];
            if (typeof e3 != "string") {
              if (o3) return;
              He("setting", e3, "set", n4);
              return;
            }
            if (typeof i3 != "string") {
              if (o3) return;
              He("value", i3, "set", n4);
              return;
            }
            if (typeof l3 != "string") {
              if (o3) return;
              He("pixel_id", l3, "set", n4);
              return;
            }
            Je(e3, i3, l3);
          }
          t3._initHandlers = [], t3._initsDone = {};
          function Xe(e3, t4, n4) {
            try {
              var r4 = t4;
              Me = Me === -1 ? Date.now() : Me;
              var o3 = L(e3);
              if (o3 == null) return;
              var a5 = r4 == null || ee(r4);
              a5 || He("user_data", r4, "init", [e3, r4]), a5 && r4 != null && (r4 = Se(r4));
              var i3 = D.eval("send_censored_ph", o3) || D.eval("send_censored_em", o3), l3 = {};
              a5 && i3 && (l3 = A(r4 || {})), r4 != null && (r4 = Ce(r4), r4 = ye(r4), r4 = be(r4));
              var s2 = We.pluginConfig.get(o3, "protectedDataMode"), c3 = We.optIns.isOptedIn(o3, "ProtectedDataMode"), d3 = true;
              if (c3 && s2 != null && s2.disableAM === true && (d3 = false), u2.hasOwn(Oe, o3)) {
                r4 != null && Z(Oe[o3].userData) ? (Oe[o3].userData = d3 && a5 ? r4 || {} : {}, Oe[o3].alternateUserData = d3 && a5 ? B(r4, O.EXPLICIT_API) : {}, Oe[o3].censoredUserDataFormat = d3 ? l3 : {}, qe.loadPlugin("identity"), se.trigger(Oe[o3])) : $e({ pixelID: o3, type: "DUPLICATE_PIXEL_ID" });
                return;
              }
              var m2 = { agent: n4 ? n4.agent : null, eventCount: 0, id: o3, userData: d3 && a5 ? r4 || {} : {}, alternateUserData: d3 && a5 ? B(r4, O.EXPLICIT_API) : {}, userDataFormFields: {}, alternateUserDataFormFields: {}, censoredUserDataFormat: d3 ? l3 : {}, censoredUserDataFormatFormFields: {}, userDataWebsiteVariables: {}, userDataAI: {} };
              Fe.push(m2), Oe[o3] = m2, r4 != null && qe.loadPlugin("identity"), We.optIns.isOptedIn(o3, "OpenBridge") && qe.loadPlugin("openbridge3"), Ye(), We.loadConfig(o3);
            } catch (e4) {
              De(e4, "pixel", "Init");
            }
          }
          function Ye() {
            for (var e3 = 0; e3 < t3._initHandlers.length; e3++) {
              var n4 = t3._initHandlers[e3];
              t3._initsDone[e3] || (t3._initsDone[e3] = {});
              for (var r4 = 0; r4 < Fe.length; r4++) {
                var o3 = Fe[r4];
                t3._initsDone[e3][o3.id] || (t3._initsDone[e3][o3.id] = true, n4(o3));
              }
            }
          }
          function Je(e3, t4, n4) {
            var r4 = d2.validateMetadata(e3);
            if (r4.error && $e(r4.error), r4.warnings && r4.warnings.forEach(function(e4) {
              $e(e4);
            }), u2.hasOwn(Oe, n4)) {
              for (var o3 = 0, a5 = Fe.length; o3 < a5; o3++) if (Fe[o3].id === n4) {
                Fe[o3][e3] = t4;
                break;
              }
            } else $e({ metadataValue: t4, pixelID: n4, type: "SET_METADATA_ON_UNINITIALIZED_PIXEL_ID" });
          }
          function Ze(e3, t4, n4) {
            var r4 = t4 || {};
            d2.validateEventAndLog(e3, r4);
            var o3 = e3;
            o3 === "CustomEvent" && typeof r4.event == "string" && (o3 = r4.event), et.call(this, o3, r4, n4);
          }
          function et(n4, o3, i3, l3) {
            var c3 = this, d3 = i3, m2 = false, p3 = null;
            this == null && (c3 = new Ge({ allowDuplicatePageViews: true, isAutomaticPageView: true }), p3 = new a4(t3.piiTranslator), p3.append("ie[a]", "1")), l3 != null && ne(l3).length > 0 && (p3 == null && (p3 = new a4(t3.piiTranslator)), Object.keys(l3).forEach(function(e3) {
              p3.append(e3, l3[e3]);
            }));
            try {
              D.eval("reset_init_time_on_spa_page_change") && c3.isAutomaticPageView && (Me = Me !== -1 ? Date.now() : Me);
              for (var _2 = 0, f3 = Fe.length; _2 < f3; _2++) {
                var g3 = Fe[_2], h2 = Date.now().toString(), y3 = e2.fbq.instance.pluginConfig.get(g3.id, "buffer"), C3 = false;
                if (y3 != null && (C3 = y3.onlyBufferPageView === true && r3.isInTest("spa_pageview_fix")), C3 = c3.allowDuplicatePageViews || C3, c3.isAutomaticPageView && (d3 = s(s({}, d3), {}, { isAutomaticPageView: true })), !(!(n4 === "PageView" && C3) && u2.hasOwn(Be, n4) && Be[n4].has(g3.id)) && g3.trackSingleOnly !== true) try {
                  st({ customData: o3, eventData: d3, eventName: n4, pixel: g3, additionalCustomParams: p3, experimentId: h2 }), u2.hasOwn(Be, n4) && Be[n4].add(g3.id);
                } catch (e3) {
                  De(e3, Pe, Ve);
                }
              }
            } finally {
            }
          }
          function tt(e3, t4, n4, r4) {
            try {
              for (var o3 = 0, a5 = Fe.length; o3 < a5; o3++) {
                var i3 = Fe[o3];
                i3 == null || i3.id == null || he.triggerWeakly([{ pixelID: i3.id, eventName: e3, customData: t4 != null ? t4 : {}, eventData: n4, customParams: r4 }]);
              }
            } catch (e4) {
              De(e4, "pixel", "webchat");
            }
          }
          function nt(e3, t4, n4, r4, o3, a5) {
            if (t4 === V) {
              var i3 = H(a5);
              i3 != null && et.call(this, V, {}, r4, i3);
              return;
            }
            var l3 = G(t4, o3), u3 = Le("enable_shopify_additional_events", e3);
            if (!(l3 && !u3)) {
              var c3 = {};
              l3 && (c3 = s(s({}, c3), {}, { "ie[f]": "1" }));
              var m2 = We.optIns.isOptedIn(e3, "ShopifyAppIntegratedPixel"), p3 = z(m2, e3, t4, n4, o3);
              d2.validateEventAndLog(t4, p3);
              var _2 = t4;
              _2 === "CustomEvent" && typeof p3.event == "string" && (_2 = p3.event), et.call(this, _2, p3, r4, c3);
            }
          }
          function rt(e3, t4) {
            var n4 = Date.now().toString();
            st({ customData: t4, eventName: e3, experimentId: n4 });
          }
          function ot(e3, t4, n4) {
            Fe.forEach(function(n5) {
              var r4 = Date.now().toString();
              st({ customData: t4, eventName: e3, pixel: n5, experimentId: r4 });
            });
          }
          function at(e3, n4, r4, o3, i3, l3) {
            var u3 = new a4(t3.piiTranslator);
            l3 != null && (u3 = l3), X(e3, u3), u3.append("v", t3.version), t3._releaseSegment != null && t3._releaseSegment !== "" && u3.append("r", t3._releaseSegment), u3.append("a", e3 != null && e3.agent != null && e3.agent !== "" ? e3.agent : t3.agent), e3 && (u3.append("ec", e3.eventCount), e3.eventCount++);
            var c3 = ie.trigger(e3, n4, r4, o3, i3);
            Y(c3, function(t4) {
              return Y(ne(t4), function(n5) {
                if (u3.containsKey(n5)) {
                  if (!Ue.has(n5)) if (n5 === "bfs" && ee(t4[n5]) && ee(u3.get(n5))) {
                    var r5 = u3.get(n5), o4 = s(s({}, r5), t4[n5]);
                    u3.replaceEntry(n5, o4);
                  } else {
                    var a5 = Re.isInMetaQEControl(e3 == null ? void 0 : e3.id);
                    if (a5) throw new Error("Custom parameter ".concat(n5, " has already been specified."));
                    var i4 = u3.get(n5), l4 = t4 != null ? t4[n5] : null;
                    xe(i4 === l4 ? new Error("[SignalsFBEvents] ".concat(n5, " param is the same as the existing value.")) : new Error("[SignalsFBEvents] ".concat(n5, " param is different from the existing value.")), Pe, Ve), u3.replaceEntry(n5, l4 != null ? l4 : i4), !u3.containsKey("ie[c]") && !u3.containsKey("ie%5Bc%5D") && u3.append("ie[c]", 1);
                  }
                  t4 && (it(n5, t4[n5]) || lt(n5, t4[n5])) && u3.replaceEntry(n5, t4[n5]);
                } else u3.append(n5, t4[n5]);
              });
            }), u3.append("it", Me);
            var d3 = e3 && e3.codeless === "false";
            u3.append("coo", d3);
            var m2 = We.pluginConfig.getWithGlobalFallback(e3 ? e3.id : null, "dataProcessingOptions");
            if (m2 != null) {
              var p3 = m2.dataProcessingCountry, _2 = m2.dataProcessingOptions, f3 = m2.dataProcessingState;
              u3.append("dpo", _2.join(",")), u3.append("dpoco", p3), u3.append("dpost", f3);
            }
            var g3 = We.pluginConfig.getWithGlobalFallback(e3 ? e3.id : null, "disabledExtensions");
            if (g3 != null) {
              var h2 = g3.disabledExtensions;
              u3.append("de", h2.join(","));
            }
            return u3;
          }
          function it(e3, t4) {
            return (e3 === "eid" || e3 === "eid%5B%5D") && t4 != null && typeof t4 == "string" && re(t4, "ob3_plugin-set");
          }
          function lt(e3, t4) {
            return (e3 === "eid" || e3 === "eid%5B%5D") && t4 != null && typeof t4 == "string" && re(t4, "sgwpixel_plugin-set");
          }
          function st(e3) {
            var t4 = e3.customData, n4 = e3.eventData, r4 = e3.eventName, o3 = e3.pixel, a5 = e3.additionalCustomParams, i3 = e3.experimentId, s2 = t4 || {};
            if (o3 != null && C2.pixelHasActiveBridge(o3)) {
              C2.sendEvent(o3, r4, s2);
              return;
            }
            var u3 = at(o3, r4, s2, void 0, n4, a5);
            p2(n4, s2, u3, o3 == null ? void 0 : o3.id, r4), P.trigger({ pixelID: o3 ? o3.id : null, eventName: r4, customData: s2, eventData: n4, eventId: u3.getEventId() }), o3 != null && (n4 == null ? void 0 : n4.isAutomaticPageView) !== true && M(o3.id);
            var c3 = me.trigger(o3, s2, r4);
            Y(c3, function(e4) {
              e4 != null && Y(ne(e4), function(t5) {
                t5 != null && u3.append(t5, e4[t5]);
              });
            });
            var d3 = Te.getComparedURL(), m2 = Te.getComparedReferrer(), _2 = {};
            d3 != null && (_2.dl = d3), m2 != null && (_2.rl = m2), Z(_2) || pe.trigger(o3, _2, r4, u3), l2({ customData: s2, customParams: u3, eventName: r4, id: o3 ? o3.id : null, piiTranslator: null, documentLink: _2.dl ? _2.dl : "", referrerLink: _2.rl ? _2.rl : "", eventData: n4, experimentId: i3 }, We);
          }
          function ut() {
            for (; e2.fbq.queue && e2.fbq.queue.length && !Ne.isLocked(); ) {
              var t4 = e2.fbq.queue.shift();
              je.apply(e2.fbq, t4);
            }
          }
          Ne.onUnlocked(function() {
            ut();
          }), t3.pixelId != null && t3.pixelId !== "" && (we = true, Xe(t3.pixelId)), (we && Ae || e2.fbq !== e2._fbq) && $e({ type: "CONFLICTING_VERSIONS" }), Fe.length > 1 && $e({ type: "MULTIPLE_PIXELS" }), ae.listenOnce(function() {
            K({ fbq: t3, automaticPageView: ge, onPageChange: function() {
              var e3 = new Ge({ allowDuplicatePageViews: true, isAutomaticPageView: true });
              ze.call(e3, "trackCustom", "PageView");
            }, makeSafe: v2, injectMethod: b2 });
          });
          function ct(e3) {
            t3._initHandlers.push(e3), Ye();
          }
          function dt() {
            return { pixelInitializationTime: Me, pixels: Fe };
          }
          function mt(e3) {
            e3.instance = We, e3.callMethod = ze, e3._initHandlers = [], e3._initsDone = {}, e3.send = ot, e3.getEventCustomParameters = at, e3.addInitHandler = ct, e3.getState = dt, e3.init = Xe, e3.set = Ke, e3.gateCheck = q, e3.loadPlugin = function(e4) {
              return qe.loadPlugin(e4);
            }, e3.registerPlugin = function(e4, t4) {
              qe.registerPlugin(e4, t4);
            };
          }
          mt(e2.fbq), ke(e2.fbq.queue), ut(), o2.exports = { doExport: mt }, oe.trigger();
        })(), o2.exports;
      })(e, t, n, r);
    }), o.exports = a2.getFbeventsModules("SignalsFBEvents"), a2.registerPlugin && a2.registerPlugin("fbevents", o.exports), a2.ensureModuleRegistered("fbevents", function() {
      return o.exports;
    });
  })();
})(window, document, location, history);
fbq.registerPlugin("global_config", { __fbEventsPlugin: 1, plugin: function(fbq2, instance, config) {
  fbq2.loadPlugin("commonincludes");
  fbq2.loadPlugin("identity");
  fbq2.loadPlugin("opttracking");
  fbq2.set("experiments", [{ "allocation": 0.01, "code": "c", "name": "no_op_exp", "passRate": 0.5 }]);
  fbq2.set("guardrails", [{ "name": "no_op", "code": "a", "passRate": 1, "enableForPixels": ["569835061642423"] }, { "name": "multi_eid_fix", "code": "d", "passRate": 0, "enableForPixels": ["909978539160024", "966604283536489"] }, { "name": "send_censored_ph", "code": "f", "passRate": 1, "enableForPixels": ["569835061642423"] }, { "name": "send_censored_em", "code": "g", "passRate": 1, "enableForPixels": ["569835061642423"] }, { "name": "fix_fbevent_uri_error", "code": "j", "passRate": 1, "enableForPixels": [] }, { "name": "send_normalized_ud_format", "code": "e", "passRate": 1, "enableForPixels": ["569835061642423"] }, { "name": "enable_automatic_parameter_logging", "code": "i", "passRate": 1, "enableForPixels": [] }, { "name": "release_spa_pageview_fix", "code": "l", "passRate": 1, "enableForPixels": ["569835061642423"] }, { "name": "reset_init_time_on_spa_page_change", "code": "o", "passRate": 1, "enableForPixels": [] }, { "name": "get_keywords_from_local_storage", "code": "r", "passRate": 0, "enableForPixels": ["569835061642423", "1728810767262484", "197307666770807", "568414510204424"] }, { "name": "bot_blocking_client_side_block_enabled", "code": "s", "passRate": 0.99, "enableForPixels": ["1306783967701444"] }, { "name": "page_locale_metadata_enabled", "code": "t", "passRate": 1, "enableForPixels": ["1728810767262484"] }]);
  fbq2.set("moduleEncodings", { "map": { "gateCheck": 0, "generateEventId": 1, "handleEventIdOverride": 2, "normalizeSignalsFBEventsDOBType": 3, "normalizeSignalsFBEventsEmailType": 4, "normalizeSignalsFBEventsEnumType": 5, "normalizeSignalsFBEventsPhoneNumberType": 6, "normalizeSignalsFBEventsPostalCodeType": 7, "normalizeSignalsFBEventsStringType": 8, "PixelQueue": 9, "SignalsConvertNodeToHTMLElement": 10, "SignalsEventPayload": 11, "SignalsEventValidation": 12, "SignalsFBEventsAddGmailSuffixToEmail": 13, "SignalsFBEventsAdvertiserFiredEvent": 14, "signalsFBEventsAdvertiserFireState": 15, "SignalsFBEventsAsyncParamUtils": 16, "SignalsFBEventsAutomaticMatchingAIConfigTypedef": 17, "SignalsFBEventsAutomaticMatchingRegexConfigTypedef": 18, "SignalsFBEventsAutomaticPageViewEvent": 19, "SignalsFBEventsBaseEvent": 20, "SignalsFBEventsBotBlockingConfigTypedef": 21, "SignalsFBEventsBrowserPropertiesConfigTypedef": 22, "SignalsFBEventsBrowserPropertiesPlatformConfigTypedef": 23, "SignalsFBEventsBufferConfigTypedef": 24, "SignalsFBEventsButtonClickedEvent": 25, "SignalsFBEventsCCRuleEvaluatorConfigTypedef": 26, "SignalsFBEventsCensor": 27, "SignalsFBEventsCheckGateEvent": 28, "SignalsFBEventsClientHintConfigTypedef": 29, "SignalsFBEventsClientSidePixelForkingConfigTypedef": 30, "signalsFBEventsCoerceAutomaticMatchingAIConfig": 31, "signalsFBEventsCoerceAutomaticMatchingConfig": 32, "signalsFBEventsCoerceAutomaticMatchingRegexConfig": 33, "signalsFBEventsCoerceBatchingConfig": 34, "signalsFBEventsCoerceInferredEventsConfig": 35, "signalsFBEventsCoerceParameterExtractors": 36, "signalsFBEventsCoercePixelID": 37, "signalsFBEventsCoerceStandardParameter": 38, "SignalsFBEventsComparedManagers": 39, "SignalsFBEventsConfigLoadedEvent": 40, "SignalsFBEventsConfigStore": 41, "SignalsFBEventsCookieConfigTypedef": 42, "SignalsFBEventsCookieDeprecationLabelConfigTypedef": 43, "SignalsFBEventsCookieManager": 44, "SignalsFBEventsCorrectPIIPlacement": 45, "signalsFBEventsCreateTrustedTypePolicy": 46, "SignalsFBEventsDataProcessingOptionsConfigTypedef": 47, "SignalsFBEventsDefaultCustomDataConfigTypedef": 48, "SignalsFBEventsDeliveryCheckConfigTypedef": 49, "SignalsFBEventsDisabledExtensionsConfigTypedef": 50, "signalsFBEventsDoAutomaticMatching": 51, "SignalsFBEventsESTRuleEngineConfigTypedef": 52, "SignalsFBEventsEvents": 53, "SignalsFBEventsEventValidationConfigTypedef": 54, "SignalsFBEventsExperimentNames": 55, "SignalsFBEventsExperimentsTypedef": 56, "SignalsFBEventsExperimentsV2Typedef": 57, "SignalsFBEventsExtractPII": 58, "SignalsFBEventsFBQ": 59, "signalsFBEventsFeatureGate": 60, "signalsFBEventsFillParamList": 61, "SignalsFBEventsFilterProtectedModeEvent": 62, "SignalsFBEventsFiredEvent": 63, "signalsFBEventsFireEvent": 64, "SignalsFBEventsFireLock": 65, "SignalsFBEventsForkEvent": 66, "SignalsFBEventsGatingConfigTypedef": 67, "SignalsFBEventsGetAutomaticParametersEvent": 68, "SignalsFBEventsGetCustomParametersEvent": 69, "SignalsFBEventsGetESTFiredRulesEvent": 70, "signalsFBEventsGetIsChrome": 71, "signalsFBEventsGetIsMobileDevice": 72, "signalsFBEventsGetIsWebWorker": 73, "SignalsFBEventsGetIWLParametersEvent": 74, "SignalsFBEventsGetTimingsEvent": 75, "SignalsFBEventsGetValidUrl": 76, "SignalsFBEventsGoogleAnalyticsBridgeConfigTypedef": 77, "SignalsFBEventsGuardrail": 78, "SignalsFBEventsGuardrailTypedef": 79, "SignalsFBEventsHighIntentVisitConfigTypedef": 80, "SignalsFBEventsIABPCMAEBridgeConfigTypedef": 81, "SignalsFBEventsImagePixelOpenBridgeConfigTypedef": 82, "signalsFBEventsInjectMethod": 83, "signalsFBEventsIsHostMeta": 84, "signalsFBEventsIsURLFromMeta": 85, "SignalsFBEventsIWLBootStrapEvent": 86, "SignalsFBEventsJSLoader": 87, "SignalsFBEventsLateValidateCustomParametersEvent": 88, "SignalsFBEventsLegacyExperimentGroupsTypedef": 89, "SignalsFBEventsLocalStorageTypedef": 90, "SignalsFBEventsLocalStorageUtils": 91, "SignalsFBEventsLogging": 92, "signalsFBEventsMakeSafe": 93, "SignalsFBEventsMessageParamsTypedef": 94, "SignalsFBEventsMetaQEConfigTypedef": 95, "SignalsFBEventsMethods": 96, "SignalsFBEventsMicrodataConfigTypedef": 97, "SignalsFBEventsMicrodataCoverageConfigTypedef": 98, "SignalsFBEventsMicrodataExtractionConfigTypedef": 99, "SignalsFBEventsMicrodataFieldTransmissionConfigTypedef": 100, "SignalsFBEventsMobileAppBridge": 101, "SignalsFBEventsModuleBitmap": 102, "SignalsFBEventsModuleEncodings": 103, "SignalsFBEventsModuleEncodingsTypedef": 104, "SignalsFBEventsNetworkConfig": 105, "SignalsFBEventsNormalizers": 106, "SignalsFBEventsOpenBridgeConfigTypedef": 107, "SignalsFBEventsOptIn": 108, "SignalsFBEventsPageStatusEvent": 109, "SignalsFBEventsPageStatusMonitor": 110, "SignalsFBEventsParallelFireConfigTypedef": 111, "SignalsFBEventsPDLExplicitUserDataConfigTypedef": 112, "signalsFBEventsPhoneShape": 113, "SignalsFBEventsPhoneValueEligibility": 114, "SignalsFBEventsPIIAutomatchedEvent": 115, "SignalsFBEventsPIIConflictingEvent": 116, "SignalsFBEventsPIIInvalidatedEvent": 117, "SignalsFBEventsPixelCookie": 118, "SignalsFBEventsPixelPIISchema": 119, "SignalsFBEventsPixelQueueState": 120, "SignalsFBEventsPixelTypedef": 121, "SignalsFBEventsPlugin": 122, "SignalsFBEventsPluginLoadedEvent": 123, "SignalsFBEventsPluginManager": 124, "SignalsFBEventsProcessCCRulesEvent": 125, "SignalsFBEventsProcessEmailAddress": 126, "SignalsFBEventsProhibitedPixelConfigTypedef": 127, "SignalsFBEventsProhibitedSourcesTypedef": 128, "SignalsFBEventsProtectedDataModeConfigTypedef": 129, "SignalsFBEventsQE": 130, "SignalsFBEventsQEV2": 131, "SignalsFBEventsQualityCheckerConfigTypedef": 132, "SignalsFBEventsRawCookieOps": 133, "SignalsFBEventsRegexParamFilterConfigTypedef": 134, "signalsFBEventsResolveLegacyArguments": 135, "SignalsFBEventsResolveLink": 136, "SignalsFBEventsRestrictedDomainsConfigTypedef": 137, "signalsFBEventsSendBeacon": 138, "SignalsFBEventsSendCloudbridgeEvent": 139, "signalsFBEventsSendEvent": 140, "SignalsFBEventsSendEventEvent": 141, "signalsFBEventsSendEventImpl": 142, "signalsFBEventsSendFetch": 143, "signalsFBEventsSendFormPOST": 144, "signalsFBEventsSendGET": 145, "SignalsFBEventsSetCCRules": 146, "SignalsFBEventsSetESTRules": 147, "SignalsFBEventsSetEventIDEvent": 148, "SignalsFBEventsSetFilteredEventName": 149, "SignalsFBEventsSetIWLExtractorsEvent": 150, "SignalsFBEventsSetIWLParameterRulesEvent": 151, "SignalsFBEventsSetUserDataForPDLEvent": 152, "SignalsFBEventsShared": 153, "SignalsFBEventsShopifySandboxConfigTypedef": 154, "SignalsFBEventsShopifySandboxContextConfigTypedef": 155, "signalsFBEventsShopifyUtil": 156, "SignalsFBEventsShouldRestrictReferrerEvent": 157, "SignalsFBEventsSkipOpenBridgeConfigTypedef": 158, "SignalsFBEventsSmartSetupPixelConfigTypedef": 159, "signalsFBEventsSPANavigationUtil": 160, "SignalsFBEventsStandardParamChecksConfigTypedef": 161, "SignalsFBEventsTelemetry": 162, "SignalsFBEventsTrackEventEvent": 163, "SignalsFBEventsTriggerSgwPixelTrackCommandConfigTypedef": 164, "signalsFBEventsTryOr": 165, "SignalsFBEventsTyped": 166, "SignalsFBEventsTypeVersioning": 167, "SignalsFBEventsUnwantedDataTypedef": 168, "SignalsFBEventsUnwantedEventNamesConfigTypedef": 169, "SignalsFBEventsUnwantedEventsConfigTypedef": 170, "SignalsFBEventsUnwantedParamsConfigTypedef": 171, "SignalsFBEventsURLManager": 172, "signalsFBEventsUserDataMultiValue": 173, "signalsFBEventsUserDataParams": 174, "SignalsFBEventsUtils": 175, "SignalsFBEventsValidateCustomParametersEvent": 176, "SignalsFBEventsValidateGetClickIDFromBrowserProperties": 177, "SignalsFBEventsValidateGetIMEFromBrowserPropertiesPlatform": 178, "SignalsFBEventsValidateUrlParametersEvent": 179, "SignalsFBEventsValidationUtils": 180, "SignalsFBEventsVVPConfigTypedef": 181, "SignalsFBEventsWebchatConfigTypedef": 182, "SignalsFBEventsWebChatEvent": 183, "SignalsFBEventsWebTeeConfigTypedef": 184, "SignalsParamList": 185, "SignalsPixelCookieUtils": 186, "SignalsPixelPIIConstants": 187, "SignalsPixelPIIUtils": 188, "SignalsPixelRestrictedValue": 189, "skipOpenbridgeState": 190, "smartSetupCanary": 191, "smartSetupPageKind": 192, "WebStorage": 193, "WebStorageMutex": 194, "SignalsFBEvents": 195, "SignalsFBEvents.plugins.atomicsession": 196, "SignalsFBEventsAtomicSessionClock": 197, "signalsFBEventsAtomicSessionEligibility": 198, "SignalsFBEventsAtomicSessionLifecycle": 199, "SignalsFBEventsAtomicSessionScroll": 200, "SignalsFBEventsAtomicSessionState": 201, "signalsFBEventsMonotonicNow": 202, "SignalsPageVisibilityUtil": 203, "SignalsFBEvents.plugins.automaticmatchingai": 204, "signalsFBEventsExtractFromLearnedRules": 205, "signalsFBEventsExtractFromWebsiteVariables": 206, "SignalsFBEvents.plugins.automaticmatchingregex": 207, "signalsFBEventsExtractFromDocumentText": 208, "signalsFBEventsExtractFromJsonScripts": 209, "signalsFBEventsExtractFromLocalStorage": 210, "signalsFBEventsExtractFromPageInputs": 211, "signalsFBEventsExtractFromSSOGlobals": 212, "signalsFBEventsGetIsIosInAppBrowser": 213, "signalsFBEventsGetIsSafariOrMobileSafari": 214, "signalsFBEventsResolveScanProfile": 215, "SignalsFBEvents.plugins.automaticparameters": 216, "sha256_with_dependencies_new": 217, "SignalsFBEventsBuildMicrodata": 218, "SignalsFBEventsExtractMicrodataFromJsonLdV2": 219, "SignalsFBEventsExtractMicrodataFromOpenGraphV2": 220, "SignalsFBEventsExtractMicrodataFromSchemaOrgV2": 221, "signalsFBEventsExtractMicrodataSchemas": 222, "SignalsFBEventsMicrodata": 223, "SignalsFBEventsParseMicrodataUtils": 224, "SignalsFBEventsProcessMicrodata": 225, "SignalsFBEvents.plugins.botblocking": 226, "SignalsFBEventsBlockFlags": 227, "SignalsFBEventsBotDetectionEngine": 228, "SignalsFBEvents.plugins.browserproperties": 229, "SignalsFBEvents.plugins.cookie": 230, "SignalsFBEventsBrowserPropertiesTypedef": 231, "SignalsFBEventsFbcCombiner": 232, "signalsFBEventsGetIsAndroid": 233, "signalsFBEventsGetIsAndroidIAW": 234, "signalsFBEventsIsHostFacebook": 235, "signalsFBEventsShouldNotDropCookie": 236, "SignalsFBEventsURLUtil": 237, "SignalsFBEvents.plugins.browserpropertiesplatform": 238, "SignalsFBEvents.plugins.buffer": 239, "SignalsFBEvents.plugins.ccruleevaluator": 240, "SignalsFBEventsCCRuleEngine": 241, "SignalsFBEventsTransformToCCInput": 242, "SignalsFBEvents.plugins.clienthint": 243, "SignalsFBEventsClientHintTypedef": 244, "SignalsFBEventsGetIsAndroidChrome": 245, "SignalsFBEvents.plugins.clientsidepixelforking": 246, "SignalsPixelClientSideForkingUtils": 247, "SignalsFBEvents.plugins.commonincludes": 248, "SignalsFBEvents.plugins.cookiedeprecationlabel": 249, "SignalsFBEvents.plugins.debug": 250, "SignalsFBEvents.plugins.defaultcustomdata": 251, "SignalsFBEvents.plugins.deliverycheck": 252, "signalsFBEventsDeliveryCheckDetector": 253, "signalsFBEventsDeliveryCheckVisibility": 254, "signalsFBEventsElementDoesMatch": 255, "signalsFBEventsGetWrappingButton": 256, "SignalsFBEvents.plugins.engagementdata": 257, "signalsFBEventsEngagementDataAuthorization": 258, "SignalsFBEventsEngagementDataClock": 259, "signalsFBEventsEngagementDataEligibility": 260, "SignalsFBEventsEngagementDataLifecycle": 261, "SignalsFBEventsEngagementDataScroll": 262, "SignalsFBEventsEngagementDataState": 263, "SignalsFBEventsEngagementDataSummary": 264, "SignalsFBEvents.plugins.estruleengine": 265, "SignalsFBEventsESTRuleSource": 266, "signalsFBEventsMakeSafeString": 267, "SignalsFBEvents.plugins.eventvalidation": 268, "SignalsFBEvents.plugins.gating": 269, "SignalsFBEvents.plugins.googleanalyticsbridge": 270, "SignalsFBEvents.plugins.highintentvisit": 271, "signalsFBEventsHighIntentVisitFunnelStage": 272, "signalsFBEventsHighIntentVisitScore": 273, "signalsFBEventsHighIntentVisitSession": 274, "SignalsFBEvents.plugins.iabpcmaebridge": 275, "SignalsFBEvents.plugins.identifyintegration": 276, "getDeepStackTrace": 277, "getIntegrationCandidates": 278, "SignalsFBEvents.plugins.identity": 279, "SignalsFBEvents.plugins.imagepixelopenbridge": 280, "SignalsFBEvents.plugins.inferredevents": 281, "onlineTotalPriceExtractor": 282, "purchaseIntentGate": 283, "signalsFBEventsClassifyEmptyButton": 284, "signalsFBEventsCollapseUserData": 285, "signalsFBEventsExtractEventPayload": 286, "signalsFBEventsExtractFormFieldFeatures": 287, "signalsFBEventsExtractFromInputs": 288, "signalsFBEventsExtractPageFeatures": 289, "SignalsFBEventsFeatureCounter": 290, "signalsFBEventsGetIsMetaInAppBrowser": 291, "signalsFBEventsSPAFormObserver": 292, "SignalsFBEventsThrottler": 293, "signalsFBEventsWarningAggregator": 294, "smartSetupSafeString": 295, "smartSetupSelfSupervisedRule": 296, "totalPriceLabels": 297, "SignalsFBEvents.plugins.iwlbootstrapper": 298, "signalsFBEventsGetIwlUrl": 299, "signalsFBEventsGetTier": 300, "SignalsFBEvents.plugins.iwlparameterrules": 301, "SignalsFBEvents.plugins.iwlparameters": 302, "SignalsFBEvents.plugins.jsonld_microdata": 303, "SignalsFBEvents.plugins.lastexternalreferrer": 304, "SignalsFBEvents.plugins.microdata": 305, "SignalsFBEvents.plugins.microdatacoverage": 306, "SignalsFBEventsBitmapEncoder": 307, "SignalsFBEventsConfigDrivenParsingUtils": 308, "SignalsFBEventsCoverageExtractor": 309, "SignalsFBEventsCoverageJsonLdExtractor": 310, "SignalsFBEventsCoverageOpenGraphExtractor": 311, "SignalsFBEventsCoverageRDFaExtractor": 312, "SignalsFBEventsCoverageSchemaOrgExtractor": 313, "SignalsFBEventsMicrodataErrors": 314, "SignalsFBEventsMicrodataHash": 315, "SignalsFBEvents.plugins.microdatafieldtransmission": 316, "SignalsFBEventsConfigDrivenParser": 317, "SignalsFBEventsDublinCoreParser": 318, "SignalsFBEventsJsonLdParser": 319, "SignalsFBEventsMicrodataCache": 320, "SignalsFBEventsMicrodataSelector": 321, "SignalsFBEventsOpenGraphParser": 322, "SignalsFBEventsRDFaParser": 323, "SignalsFBEventsResponseOptimizer": 324, "SignalsFBEventsSchemaOrgParser": 325, "SignalsFBEventsTwitterCardParser": 326, "SignalsFBEvents.plugins.openbridge3": 327, "addEndpointToUrl": 328, "buildAndSendFlowBag": 329, "cbsdk_fbevents_embed": 330, "ExperimentUtil": 331, "getRegistrableDomain": 332, "isErrorExpected": 333, "keys": 334, "newEventID": 335, "openBridgeAdvancedMatching": 336, "openBridgeConstants": 337, "openBridgeCspMonitor": 338, "openBridgeDomainFilter": 339, "OpenBridgeFBLogin": 340, "openBridgeUserDataUtils": 341, "ResolveLinks": 342, "sendBeacon": 343, "sendPOST": 344, "sendPOSTWithFetch": 345, "sendToCloudbridgeWithPostService": 346, "sendViaBeaconOrFetch": 347, "typedef": 348, "SignalsFBEvents.plugins.openbridgerollout": 349, "SignalsFBEvents.plugins.opttracking": 350, "SignalsFBEventsOptTrackingOptions": 351, "SignalsFBEventsProxyState": 352, "SignalsFBEventsTimespentMarkerState": 353, "SignalsFBEvents.plugins.pagemetadata": 354, "SignalsFBEvents.plugins.parallelfire": 355, "signalsFBEventsSendXHR": 356, "SignalsFBEvents.plugins.performance": 357, "SignalsFBEventsPerformanceTiming": 358, "SignalsFBEvents.plugins.privacypreservingdatalookup": 359, "PdlKvClient": 360, "PdlWasmTypes": 361, "ristretto255": 362, "tweetnacl": 363, "WebPDL": 364, "WebPDLUtility": 365, "SignalsFBEvents.plugins.prohibitedpixels": 366, "SignalsFBEvents.plugins.prohibitedsources": 367, "SignalsFBEvents.plugins.protecteddatamode": 368, "signalsFBEventsIsLegacyURLUnavailable": 369, "SignalsFBEvents.plugins.regexparamfilter": 370, "SignalsFBEvents.plugins.scrolldepth": 371, "SignalsFBEvents.plugins.shopifyappintegratedpixel": 372, "SignalsFBEvents.plugins.shopifysandbox": 373, "SignalsFBEvents.plugins.smartsetup": 374, "smartSetupBuildResult": 375, "smartSetupDomAttr": 376, "smartSetupExtendedRules": 377, "smartSetupFamilyRules": 378, "smartSetupImageUrl": 379, "smartSetupJsonPath": 380, "smartSetupPdpShippingReturns": 381, "smartSetupProcessContent": 382, "smartSetupPromotions": 383, "smartSetupUrlFamily": 384, "smartSetupVariantPresence": 385, "SignalsFBEvents.plugins.smartsetupselfsupervisedrule": 386, "smartSetupCoercePriceValue": 387, "SignalsFBEvents.plugins.smartsetuptotalpriceextraction": 388, "SignalsFBEvents.plugins.standardparamchecks": 389, "SignalsFBEvents.plugins.timespent": 390, "SignalsFBEventsTimespentTracking": 391, "SignalsFBEvents.plugins.timezone": 392, "SignalsFBEvents.plugins.topicsapi": 393, "SignalsFBEvents.plugins.triggersgwpixeltrackcommand": 394, "SignalsFBEvents.plugins.unwanteddata": 395, "SignalsFBEvents.plugins.unwantedeventnames": 396, "SignalsFBEvents.plugins.unwantedevents": 397, "SignalsFBEvents.plugins.unwantedparams": 398, "SignalsFBEvents.plugins.urlparamschematization": 399, "AllowableQueryBucketizedValues": 400, "AllowableQueryKeys": 401, "AllowableQueryValues": 402, "AllowedRegexParameterValue": 403, "AllowedURLParameterValue": 404, "BucketedURLParameterValue": 405, "EnumExtractor": 406, "FBIDsExtractor": 407, "FBIDValidator": 408, "IURLParameterValue": 409, "URLParameterConfig": 410, "URLSchematization": 411, "URLSchematizer": 412, "UtmIdFetcher": 413, "SignalsFBEvents.plugins.vvp": 414, "SignalsFBEvents.plugins.webchat": 415, "SignalsFBEvents.plugins.websiteperformance": 416, "SignalsFBEvents.plugins.webtee": 417, "webtee": 418, "WebTeeClient": 419, "WebTeeWasm": 420, "WebTeeWasmTypes": 421, "SignalsFBEventsAtomicSessionSummary": 422, "SignalsFBevents.plugins.automaticmatchingforpartnerintegrations": 423, "PixelCustomDataAndUserDataEnum": 424, "SignalsIWLParameterExtractorEnum": 425, "StandardEventsEnum": 426, "index": 427, "SignalsFBEventsCookieProviderType": 428, "SignalsFBEventsESTCustomData": 429, "SignalsFBEventsEnums": 430, "SignalsFBEventsFormFieldFeaturesType": 431, "SignalsFBEventsTypes": 432, "SignalsFBEventsURLProviderType": 433, "SignalsFBEventsWildcardMatches": 434, "SignalsInteractionUtil": 435, "SignalsFBEventsAutomaticEventsTypes": 436, "signalsFBEventsExtractButtonFeatures": 437, "signalsFBEventsExtractForm": 438, "signalsFBEventsGetTruncatedButtonText": 439, "signalsFBEventsIsIWLElement": 440, "signalsFBEventsIsSaneAndNotDisabledButton": 441, "fbevents_embed": 442, "SignalsFBEventsConfigTypes": 443, "SignalsFBEventsConfigDrivenParserInterface": 444, "SignalsFBEventsCoverageParserInterface": 445, "DataBag": 446, "topics_api_utility_lib": 447, "signalsFBEventsAtomicSessionAuthorization": 448, "signalsFBEventsGetIsChromeInclIOS": 449, "signalsFBEventsGetIsWebview": 450, "analytics_debug": 451, "analytics_ecommerce": 452, "analytics_enhanced_ecommerce": 453, "analytics_enhanced_link_attribution": 454, "analytics_release": 455, "proxy_polyfill": 456, "SignalsFBEventsESTRuleConditionTypedef": 457, "TestUtils": 458, "loadBaseCode": 459, "paramFilterFixtures": 460 }, "hash": "2bce2dea3ba0746c8e86d56d719d9d40e07a31e69680ad8741fdaa160fc9a329", "compact": true });
  config.set(null, "batching", { "batchWaitTimeMs": 10, "maxBatchSize": 10 });
  config.set(null, "microdata", { "waitTimeMs": 500 });
  fbq2.set("experimentsV2", [{ "allocation": 0, "code": "mr", "name": "mpc_fallback_recovery_incrementality", "passRate": 0.5, "universe": "mpc_fallback_recovery_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 1, "code": "pl", "name": "page_load_level_no_op_experiment", "passRate": 0.5, "universe": "page_load_level_no_op_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "el", "name": "event_level_no_op_experiment", "passRate": 0.5, "universe": "event_level_no_op_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 1, "code": "bc", "name": "button_click_optimize_experiment_v2", "passRate": 1, "universe": "button_click_experiment_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 0, "code": "se", "name": "process_additional_shopify_events", "passRate": 0, "universe": "shopify_events_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "ra", "name": "microdata_refactor_migration_automatic_parameters", "passRate": 0, "universe": "microdata_refactor_migration_automatic_parameters", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "rp", "name": "microdata_refactor_migration_page_meta_data", "passRate": 0, "universe": "microdata_refactor_migration_page_meta_data", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 0.5, "code": "ct", "name": "cookie_ttl_fix", "passRate": 0.5, "universe": "cookie_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 0.5, "code": "im", "name": "in_memory_cookie_jar", "passRate": 0.5, "universe": "cookie_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "hf", "name": "high_fetch_priority_image", "passRate": 0.5, "universe": "high_fetch_priority_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 0.1, "code": "pr", "name": "post_setup_recovery", "passRate": 0.5, "universe": "post_setup_recovery", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 0, "code": "zz", "name": "meta_qe", "passRate": 0, "universe": "qe_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 0.05, "code": "pt", "name": "page_title_og_fallback", "passRate": 0.5, "universe": "page_title_og_fallback_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 0.01, "code": "ai", "name": "android_iab_max_get_length_32k", "passRate": 0.5, "universe": "android_iab_max_get_length_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 0.1, "code": "mt", "name": "microdata_twitter_card_tags", "passRate": 0.5, "universe": "microdata_twitter_card_universe", "evaluationType": "EVENT_LEVEL" }, { "allocation": 1, "code": "md", "name": "smart_setup_mined_deterministic_rules", "passRate": 0.95, "universe": "smart_setup_mined_deterministic_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "ot", "name": "ss_online_total_price_extraction", "passRate": 1, "universe": "ss_online_total_price_extraction_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "hv", "name": "ss_online_total_price_extraction_has_value", "passRate": 1, "universe": "ss_online_total_price_extraction_has_value_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "rh", "name": "aam_regex_holdout", "passRate": 0, "universe": "aam_regex_holdout_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "ah", "name": "aam_ai_holdout", "passRate": 0, "universe": "aam_ai_holdout_universe", "evaluationType": "PAGE_LOAD_LEVEL" }, { "allocation": 1, "code": "nv", "name": "ss_npvo_total_price_extraction", "passRate": 0.5, "universe": "ss_npvo_total_price_extraction_universe", "evaluationType": "PAGE_LOAD_LEVEL" }]);
  instance.configLoaded("global_config");
} });
