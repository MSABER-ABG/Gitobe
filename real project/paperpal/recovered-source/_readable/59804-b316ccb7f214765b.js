(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[59804], { 9298: (t, e, r) => {
  "use strict";
  function n(t2, e2) {
    var r2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t2);
      e2 && (n2 = n2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function o(t2) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = null != arguments[e2] ? arguments[e2] : {};
      e2 % 2 ? n(Object(r2), true).forEach(function(e3) {
        u(t2, e3, r2[e3]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t2, Object.getOwnPropertyDescriptors(r2)) : n(Object(r2)).forEach(function(e3) {
        Object.defineProperty(t2, e3, Object.getOwnPropertyDescriptor(r2, e3));
      });
    }
    return t2;
  }
  function i(t2) {
    return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  r.d(e, { A: () => d });
  function a(t2, e2) {
    if (e2.has(t2)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function u(t2, e2, r2) {
    return (e2 = s(e2)) in t2 ? Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }) : t2[e2] = r2, t2;
  }
  function s(t2) {
    var e2 = (function(t3, e3) {
      if ("object" != i(t3) || !t3) return t3;
      var r2 = t3[Symbol.toPrimitive];
      if (void 0 !== r2) {
        var n2 = r2.call(t3, e3 || "default");
        if ("object" != i(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e3 ? String : Number)(t3);
    })(t2, "string");
    return "symbol" == i(e2) ? e2 : e2 + "";
  }
  function l(t2, e2, r2) {
    if ("function" == typeof t2 ? t2 === e2 : t2.has(e2)) return arguments.length < 3 ? e2 : r2;
    throw TypeError("Private element is not present on this object");
  }
  function c(t2, e2) {
    var r2 = /\$/g, n2 = [t2];
    if (null == e2) return n2;
    for (var o2 = 0, i2 = Object.keys(e2); o2 < i2.length; o2++) {
      var a2 = i2[o2];
      if ("_" !== a2) {
        var u2 = e2[a2];
        "string" == typeof u2 && (u2 = r2[Symbol.replace](u2, "$$$$")), n2 = (function(t3, e3, r3) {
          var n3 = [];
          return t3.forEach(function(t4) {
            return "string" != typeof t4 ? n3.push(t4) : e3[Symbol.split](t4).forEach(function(t5, e4, o3) {
              "" !== t5 && n3.push(t5), e4 < o3.length - 1 && n3.push(r3);
            });
          }), n3;
        })(n2, RegExp("%\\{".concat(a2, "\\}"), "g"), u2);
      }
    }
    return n2;
  }
  var f = function(t2) {
    throw Error("missing string: ".concat(t2));
  }, p = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakSet(), d = (function() {
    var t2, e2;
    return t2 = function t3(e3) {
      var r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = r2.onMissingKey;
      if (!(this instanceof t3)) throw TypeError("Cannot call a class as a function");
      a(this, h), h.add(this), u(this, "locale", void 0), a(this, p), p.set(this, void 0), this.locale = { strings: {}, pluralize: function(t4) {
        return +(1 !== t4);
      } }, Array.isArray(e3) ? e3.forEach(l(h, this, y), this) : l(h, this, y).call(this, e3), p.set(l(p, this), void 0 === n2 ? f : n2);
    }, e2 = [{ key: "translate", value: function(t3, e3) {
      return this.translateArray(t3, e3).join("");
    } }, { key: "translateArray", value: function(t3, e3) {
      var r2 = this.locale.strings[t3];
      if (null == r2 && (p.get(l(p, this)).call(this, t3), r2 = t3), "object" === i(r2)) {
        if (e3 && void 0 !== e3.smart_count) return c(r2[this.locale.pluralize(e3.smart_count)], e3);
        throw Error("Attempted to use a string with plural forms, but no value was given for %{smart_count}");
      }
      if ("string" != typeof r2) throw Error("string was not a string");
      return c(r2, e3);
    } }], (function(t3, e3) {
      for (var r2 = 0; r2 < e3.length; r2++) {
        var n2 = e3[r2];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t3, s(n2.key), n2);
      }
    })(t2.prototype, e2), Object.defineProperty(t2, "prototype", { writable: false }), t2;
  })();
  function y(t2) {
    if (null != t2 && t2.strings) {
      var e2 = this.locale;
      Object.assign(this.locale, { strings: o(o({}, e2.strings), t2.strings), pluralize: t2.pluralize || e2.pluralize });
    }
  }
}, 9628: (t, e, r) => {
  "use strict";
  r.d(e, { P2: () => s, v1: () => l });
  var n = r(80263), o = r(53239);
  function i(t2, e2) {
    return (function(t3) {
      if (Array.isArray(t3)) return t3;
    })(t2) || (function(t3, e3) {
      var r2 = null == t3 ? null : "undefined" != typeof Symbol && t3[Symbol.iterator] || t3["@@iterator"];
      if (null != r2) {
        var n2, o2, i2, a2, u2 = [], s2 = true, l2 = false;
        try {
          if (i2 = (r2 = r2.call(t3)).next, 0 === e3) {
            if (Object(r2) !== r2) return;
            s2 = false;
          } else for (; !(s2 = (n2 = i2.call(r2)).done) && (u2.push(n2.value), u2.length !== e3); s2 = true) ;
        } catch (t4) {
          l2 = true, o2 = t4;
        } finally {
          try {
            if (!s2 && null != r2.return && (a2 = r2.return(), Object(a2) !== a2)) return;
          } finally {
            if (l2) throw o2;
          }
        }
        return u2;
      }
    })(t2, e2) || (function(t3, e3) {
      if (t3) {
        if ("string" == typeof t3) return a(t3, e3);
        var r2 = {}.toString.call(t3).slice(8, -1);
        return "Object" === r2 && t3.constructor && (r2 = t3.constructor.name), "Map" === r2 || "Set" === r2 ? Array.from(t3) : "Arguments" === r2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r2) ? a(t3, e3) : void 0;
      }
    })(t2, e2) || (function() {
      throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function a(t2, e2) {
    (null == e2 || e2 > t2.length) && (e2 = t2.length);
    for (var r2 = 0, n2 = Array(e2); r2 < e2; r2++) n2[r2] = t2[r2];
    return n2;
  }
  var u = (0, o.createContext)({ uppy: void 0, status: "init", progress: 0 });
  function s(t2) {
    var e2 = t2.uppy, r2 = t2.children, a2 = i((0, o.useState)("init"), 2), s2 = a2[0], l2 = a2[1], c = i((0, o.useState)(0), 2), f = c[0], p = c[1];
    return (0, o.useEffect)(function() {
      if (!e2) throw Error("UppyContextProvider: passing `uppy` as a prop is required");
      var t3, r3, n2, o2, i2, a3, u2, s3, c2, f2, h, d, y = (r3 = (t3 = { uppy: e2, onStatusChange: function(t4) {
        l2(t4);
      }, onProgressChange: function(t4) {
        p(t4);
      } }).uppy, n2 = t3.onStatusChange, o2 = t3.onProgressChange, i2 = function() {
        n2("ready");
      }, a3 = function() {
        n2("uploading");
      }, u2 = function() {
        n2("uploading");
      }, s3 = function(t4) {
        var e3, r4;
        (null != t4 && null != (e3 = t4.failed) && e3.length || null != t4 && null != (r4 = t4.successful) && r4.length) && (n2("complete"), o2(0));
      }, c2 = function() {
        n2("error"), o2(0);
      }, f2 = function() {
        n2("init"), o2(0);
      }, h = function() {
        n2("paused");
      }, d = function(t4) {
        o2(t4);
      }, r3.on("file-added", i2), r3.on("file-removed", function() {
        0 === r3.getFiles().length && n2("init");
      }), r3.on("progress", d), r3.on("upload", a3), r3.on("complete", s3), r3.on("error", c2), r3.on("cancel-all", f2), r3.on("pause-all", h), r3.on("resume-all", u2), { cleanup: function() {
        r3.off("file-added", i2), r3.off("progress", d), r3.off("upload", a3), r3.off("complete", s3), r3.off("error", c2), r3.off("cancel-all", f2), r3.off("pause-all", h), r3.off("resume-all", u2);
      } });
      return function() {
        return y.cleanup();
      };
    }, [e2]), (0, n.jsx)(u.Provider, { value: { uppy: e2, status: s2, progress: f }, children: r2 });
  }
  function l() {
    var t2 = (0, o.useContext)(u);
    if (!t2.uppy) throw Error("Uppy hooks must be called within a UppyContextProvider");
    return t2;
  }
}, 19773: (t, e, r) => {
  var n = r(77488), o = r(61230), i = r(25007), a = n ? n.toStringTag : void 0;
  t.exports = function(t2) {
    return null == t2 ? void 0 === t2 ? "[object Undefined]" : "[object Null]" : a && a in Object(t2) ? o(t2) : i(t2);
  };
}, 22363: (t) => {
  t.exports = function(t2) {
    return null != t2 && "object" == typeof t2;
  };
}, 25007: (t) => {
  var e = Object.prototype.toString;
  t.exports = function(t2) {
    return e.call(t2);
  };
}, 28913: (t, e, r) => {
  var n = r(77386), o = /[\/\+\.]/;
  t.exports = function(t2, e2) {
    function r2(e3) {
      var r3 = n(e3, t2, o);
      return r3 && r3.length >= 2;
    }
    return e2 ? r2(e2.split(";")[0]) : r2;
  };
}, 29117: (t, e, r) => {
  "use strict";
  r.d(e, { B4: () => g, KQ: () => b, c4: () => w });
  var n = r(56829), o = r(28913);
  function i(t2) {
    return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  function a(t2) {
    return (function(t3) {
      if (Array.isArray(t3)) return s(t3);
    })(t2) || (function(t3) {
      if ("undefined" != typeof Symbol && null != t3[Symbol.iterator] || null != t3["@@iterator"]) return Array.from(t3);
    })(t2) || u(t2) || (function() {
      throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function u(t2, e2) {
    if (t2) {
      if ("string" == typeof t2) return s(t2, e2);
      var r2 = {}.toString.call(t2).slice(8, -1);
      return "Object" === r2 && t2.constructor && (r2 = t2.constructor.name), "Map" === r2 || "Set" === r2 ? Array.from(t2) : "Arguments" === r2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r2) ? s(t2, e2) : void 0;
    }
  }
  function s(t2, e2) {
    (null == e2 || e2 > t2.length) && (e2 = t2.length);
    for (var r2 = 0, n2 = Array(e2); r2 < e2; r2++) n2[r2] = t2[r2];
    return n2;
  }
  function l(t2, e2) {
    for (var r2 = 0; r2 < e2.length; r2++) {
      var n2 = e2[r2];
      n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t2, m(n2.key), n2);
    }
  }
  function c(t2, e2, r2) {
    return e2 && l(t2.prototype, e2), r2 && l(t2, r2), Object.defineProperty(t2, "prototype", { writable: false }), t2;
  }
  function f(t2, e2) {
    if (!(t2 instanceof e2)) throw TypeError("Cannot call a class as a function");
  }
  function p(t2) {
    var e2 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (p = function(t3) {
      if (null === t3 || !(function(t4) {
        try {
          return -1 !== Function.toString.call(t4).indexOf("[native code]");
        } catch (e3) {
          return "function" == typeof t4;
        }
      })(t3)) return t3;
      if ("function" != typeof t3) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e2) {
        if (e2.has(t3)) return e2.get(t3);
        e2.set(t3, r2);
      }
      function r2() {
        return (function(t4, e3, r3) {
          if (h()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e3);
          var o2 = new (t4.bind.apply(t4, n2))();
          return r3 && d(o2, r3.prototype), o2;
        })(t3, arguments, y(this).constructor);
      }
      return r2.prototype = Object.create(t3.prototype, { constructor: { value: r2, enumerable: false, writable: true, configurable: true } }), d(r2, t3);
    })(t2);
  }
  function h() {
    try {
      var t2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t3) {
    }
    return (h = function() {
      return !!t2;
    })();
  }
  function d(t2, e2) {
    return (d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t3, e3) {
      return t3.__proto__ = e3, t3;
    })(t2, e2);
  }
  function y(t2) {
    return (y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t3) {
      return t3.__proto__ || Object.getPrototypeOf(t3);
    })(t2);
  }
  function v(t2, e2, r2) {
    return (e2 = m(e2)) in t2 ? Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }) : t2[e2] = r2, t2;
  }
  function m(t2) {
    var e2 = (function(t3, e3) {
      if ("object" != i(t3) || !t3) return t3;
      var r2 = t3[Symbol.toPrimitive];
      if (void 0 !== r2) {
        var n2 = r2.call(t3, e3 || "default");
        if ("object" != i(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e3 ? String : Number)(t3);
    })(t2, "string");
    return "symbol" == i(e2) ? e2 : e2 + "";
  }
  var b = { maxFileSize: null, minFileSize: null, maxTotalFileSize: null, maxNumberOfFiles: null, minNumberOfFiles: null, allowedFileTypes: null, requiredMetaFields: [] }, g = (function(t2) {
    function e2(t3, r2) {
      var n2, o2, a2, u2;
      return f(this, e2), a2 = e2, u2 = [t3], a2 = y(a2), v(o2 = (function(t4, e3) {
        if (e3 && ("object" == i(e3) || "function" == typeof e3)) return e3;
        if (void 0 !== e3) throw TypeError("Derived constructors may only return object or undefined");
        var r3 = t4;
        if (void 0 === r3) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r3;
      })(this, h() ? Reflect.construct(a2, u2 || [], y(this).constructor) : a2.apply(this, u2)), "isUserFacing", void 0), v(o2, "file", void 0), v(o2, "isRestriction", true), o2.isUserFacing = null == (n2 = null == r2 ? void 0 : r2.isUserFacing) || n2, null != r2 && r2.file && (o2.file = r2.file), o2;
    }
    if ("function" != typeof t2 && null !== t2) throw TypeError("Super expression must either be null or a function");
    return e2.prototype = Object.create(t2 && t2.prototype, { constructor: { value: e2, writable: true, configurable: true } }), Object.defineProperty(e2, "prototype", { writable: false }), t2 && d(e2, t2), c(e2);
  })(p(Error)), w = c(function t2(e2, r2) {
    f(this, t2), v(this, "getI18n", void 0), v(this, "getOpts", void 0), this.getI18n = r2, this.getOpts = function() {
      var t3, r3 = e2();
      if ((null == (t3 = r3.restrictions) ? void 0 : t3.allowedFileTypes) != null && !Array.isArray(r3.restrictions.allowedFileTypes)) throw TypeError("`restrictions.allowedFileTypes` must be an array");
      return r3;
    };
  }, [{ key: "validateAggregateRestrictions", value: function(t2, e2) {
    var r2 = this.getOpts().restrictions, o2 = r2.maxTotalFileSize, i2 = r2.maxNumberOfFiles;
    if (i2 && t2.filter(function(t3) {
      return !t3.isGhost;
    }).length + e2.length > i2) throw new g("".concat(this.getI18n()("youCanOnlyUploadX", { smart_count: i2 })));
    if (o2) {
      var u2 = [].concat(a(t2), a(e2)).reduce(function(t3, e3) {
        var r3;
        return t3 + (null != (r3 = e3.size) ? r3 : 0);
      }, 0);
      if (u2 > o2) throw new g(this.getI18n()("aggregateExceedsSize", { sizeAllowed: n(o2), size: n(u2) }));
    }
  } }, { key: "validateSingleFile", value: function(t2) {
    var e2, r2 = this.getOpts().restrictions, i2 = r2.maxFileSize, a2 = r2.minFileSize, u2 = r2.allowedFileTypes;
    if (u2 && !u2.some(function(e3) {
      return e3.includes("/") ? !!t2.type && o(t2.type.replace(/;.*?$/, ""), e3) : "." === e3[0] && !!t2.extension && t2.extension.toLowerCase() === e3.slice(1).toLowerCase();
    })) {
      var s2 = u2.join(", ");
      throw new g(this.getI18n()("youCanOnlyUploadFileTypes", { types: s2 }), { file: t2 });
    }
    if (i2 && null != t2.size && t2.size > i2) throw new g(this.getI18n()("exceedsSize", { size: n(i2), file: null != (e2 = t2.name) ? e2 : this.getI18n()("unnamed") }), { file: t2 });
    if (a2 && null != t2.size && t2.size < a2) throw new g(this.getI18n()("inferiorSize", { size: n(a2) }), { file: t2 });
  } }, { key: "validate", value: function(t2, e2) {
    var r2 = this;
    e2.forEach(function(t3) {
      r2.validateSingleFile(t3);
    }), this.validateAggregateRestrictions(t2, e2);
  } }, { key: "validateMinNumberOfFiles", value: function(t2) {
    var e2 = this.getOpts().restrictions.minNumberOfFiles;
    if (e2 && Object.keys(t2).length < e2) throw new g(this.getI18n()("youHaveToAtLeastSelectX", { smart_count: e2 }));
  } }, { key: "getMissingRequiredMetaFields", value: function(t2) {
    var e2, r2, n2 = new g(this.getI18n()("missingRequiredMetaFieldOnFile", { fileName: null != (e2 = t2.name) ? e2 : this.getI18n()("unnamed") })), o2 = this.getOpts().restrictions.requiredMetaFields, i2 = [], a2 = (function(t3, e3) {
      var r3 = "undefined" != typeof Symbol && t3[Symbol.iterator] || t3["@@iterator"];
      if (!r3) {
        if (Array.isArray(t3) || (r3 = u(t3))) {
          r3 && (t3 = r3);
          var n3 = 0, o3 = function() {
          };
          return { s: o3, n: function() {
            return n3 >= t3.length ? { done: true } : { done: false, value: t3[n3++] };
          }, e: function(t4) {
            throw t4;
          }, f: o3 };
        }
        throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var i3, a3 = true, s3 = false;
      return { s: function() {
        r3 = r3.call(t3);
      }, n: function() {
        var t4 = r3.next();
        return a3 = t4.done, t4;
      }, e: function(t4) {
        s3 = true, i3 = t4;
      }, f: function() {
        try {
          a3 || null == r3.return || r3.return();
        } finally {
          if (s3) throw i3;
        }
      } };
    })(o2);
    try {
      for (a2.s(); !(r2 = a2.n()).done; ) {
        var s2 = r2.value;
        Object.hasOwn(t2.meta, s2) && "" !== t2.meta[s2] || i2.push(s2);
      }
    } catch (t3) {
      a2.e(t3);
    } finally {
      a2.f();
    }
    return { missingFields: i2, error: n2 };
  } }]);
}, 31181: (t) => {
  var e = /\s/;
  t.exports = function(t2) {
    for (var r = t2.length; r-- && e.test(t2.charAt(r)); ) ;
    return r;
  };
}, 37033: (t, e, r) => {
  "use strict";
  function n(t2) {
    return (n = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  function o(t2, e2) {
    var r2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t2);
      e2 && (n2 = n2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function i(t2) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = null != arguments[e2] ? arguments[e2] : {};
      e2 % 2 ? o(Object(r2), true).forEach(function(e3) {
        u(t2, e3, r2[e3]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t2, Object.getOwnPropertyDescriptors(r2)) : o(Object(r2)).forEach(function(e3) {
        Object.defineProperty(t2, e3, Object.getOwnPropertyDescriptor(r2, e3));
      });
    }
    return t2;
  }
  r.d(e, { A: () => tN });
  function a(t2, e2) {
    if (e2.has(t2)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function u(t2, e2, r2) {
    return (e2 = s(e2)) in t2 ? Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }) : t2[e2] = r2, t2;
  }
  function s(t2) {
    var e2 = (function(t3, e3) {
      if ("object" != n(t3) || !t3) return t3;
      var r2 = t3[Symbol.toPrimitive];
      if (void 0 !== r2) {
        var o2 = r2.call(t3, e3 || "default");
        if ("object" != n(o2)) return o2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e3 ? String : Number)(t3);
    })(t2, "string");
    return "symbol" == n(e2) ? e2 : e2 + "";
  }
  function l(t2, e2) {
    return t2.get(c(t2, e2));
  }
  function c(t2, e2, r2) {
    if ("function" == typeof t2 ? t2 === e2 : t2.has(e2)) return arguments.length < 3 ? e2 : r2;
    throw TypeError("Private element is not present on this object");
  }
  var f = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakSet(), h = (function() {
    var t2, e2;
    return t2 = function t3() {
      var e3;
      if (!(this instanceof t3)) throw TypeError("Cannot call a class as a function");
      a(this, p), p.add(this), u(this, "state", {}), e3 = /* @__PURE__ */ new Set(), a(this, f), f.set(this, e3);
    }, e2 = [{ key: "getState", value: function() {
      return this.state;
    } }, { key: "setState", value: function(t3) {
      var e3 = i({}, this.state), r2 = i(i({}, this.state), t3);
      this.state = r2, c(p, this, d).call(this, e3, r2, t3);
    } }, { key: "subscribe", value: function(t3) {
      var e3 = this;
      return l(f, this).add(t3), function() {
        l(f, e3).delete(t3);
      };
    } }], (function(t3, e3) {
      for (var r2 = 0; r2 < e3.length; r2++) {
        var n2 = e3[r2];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t3, s(n2.key), n2);
      }
    })(t2.prototype, e2), Object.defineProperty(t2, "prototype", { writable: false }), t2;
  })();
  function d() {
    for (var t2 = arguments.length, e2 = Array(t2), r2 = 0; r2 < t2; r2++) e2[r2] = arguments[r2];
    l(f, this).forEach(function(t3) {
      t3.apply(void 0, e2);
    });
  }
  u(h, "VERSION", "5.0.0");
  var y = r(9298);
  function v(t2) {
    var e2 = t2.lastIndexOf(".");
    return -1 === e2 || e2 === t2.length - 1 ? { name: t2, extension: void 0 } : { name: t2.slice(0, e2), extension: t2.slice(e2 + 1) };
  }
  let m = { __proto__: null, md: "text/markdown", markdown: "text/markdown", mp4: "video/mp4", mp3: "audio/mp3", svg: "image/svg+xml", jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", heic: "image/heic", heif: "image/heif", yaml: "text/yaml", yml: "text/yaml", csv: "text/csv", tsv: "text/tab-separated-values", tab: "text/tab-separated-values", avi: "video/x-msvideo", mks: "video/x-matroska", mkv: "video/x-matroska", mov: "video/quicktime", dicom: "application/dicom", doc: "application/msword", msg: "application/vnd.ms-outlook", docm: "application/vnd.ms-word.document.macroenabled.12", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", dot: "application/msword", dotm: "application/vnd.ms-word.template.macroenabled.12", dotx: "application/vnd.openxmlformats-officedocument.wordprocessingml.template", xla: "application/vnd.ms-excel", xlam: "application/vnd.ms-excel.addin.macroenabled.12", xlc: "application/vnd.ms-excel", xlf: "application/x-xliff+xml", xlm: "application/vnd.ms-excel", xls: "application/vnd.ms-excel", xlsb: "application/vnd.ms-excel.sheet.binary.macroenabled.12", xlsm: "application/vnd.ms-excel.sheet.macroenabled.12", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", xlt: "application/vnd.ms-excel", xltm: "application/vnd.ms-excel.template.macroenabled.12", xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template", xlw: "application/vnd.ms-excel", txt: "text/plain", text: "text/plain", conf: "text/plain", log: "text/plain", pdf: "application/pdf", zip: "application/zip", "7z": "application/x-7z-compressed", rar: "application/x-rar-compressed", tar: "application/x-tar", gz: "application/gzip", dmg: "application/x-apple-diskimage" };
  function b(t2) {
    if (t2.type) return t2.type;
    var e2, r2 = t2.name ? null == (e2 = v(t2.name).extension) ? void 0 : e2.toLowerCase() : null;
    return r2 && r2 in m ? m[r2] : "application/octet-stream";
  }
  function g(t2) {
    return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  function w(t2, e2) {
    var r2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t2);
      e2 && (n2 = n2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function O(t2) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = null != arguments[e2] ? arguments[e2] : {};
      e2 % 2 ? w(Object(r2), true).forEach(function(e3) {
        var n2, o2, i2;
        n2 = t2, o2 = e3, i2 = r2[e3], (o2 = (function(t3) {
          var e4 = (function(t4, e5) {
            if ("object" != g(t4) || !t4) return t4;
            var r3 = t4[Symbol.toPrimitive];
            if (void 0 !== r3) {
              var n3 = r3.call(t4, e5 || "default");
              if ("object" != g(n3)) return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === e5 ? String : Number)(t4);
          })(t3, "string");
          return "symbol" == g(e4) ? e4 : e4 + "";
        })(o2)) in n2 ? Object.defineProperty(n2, o2, { value: i2, enumerable: true, configurable: true, writable: true }) : n2[o2] = i2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t2, Object.getOwnPropertyDescriptors(r2)) : w(Object(r2)).forEach(function(e3) {
        Object.defineProperty(t2, e3, Object.getOwnPropertyDescriptor(r2, e3));
      });
    }
    return t2;
  }
  function S(t2) {
    var e2 = "";
    return t2.replace(/[^A-Z0-9]/gi, function(t3) {
      return e2 += "-".concat(t3.charCodeAt(0).toString(32)), "/";
    }) + e2;
  }
  var k = r(57263), j = r(93095);
  let P = (t2 = 21) => {
    let e2 = "", r2 = t2;
    for (; r2--; ) e2 += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
    return e2;
  }, x = { strings: { addBulkFilesFailed: { 0: "Failed to add %{smart_count} file due to an internal error", 1: "Failed to add %{smart_count} files due to internal errors" }, youCanOnlyUploadX: { 0: "You can only upload %{smart_count} file", 1: "You can only upload %{smart_count} files" }, youHaveToAtLeastSelectX: { 0: "You have to select at least %{smart_count} file", 1: "You have to select at least %{smart_count} files" }, aggregateExceedsSize: "You selected %{size} of files, but maximum allowed size is %{sizeAllowed}", exceedsSize: "%{file} exceeds maximum allowed size of %{size}", missingRequiredMetaField: "Missing required meta fields", missingRequiredMetaFieldOnFile: "Missing required meta fields in %{fileName}", inferiorSize: "This file is smaller than the allowed size of %{size}", youCanOnlyUploadFileTypes: "You can only upload: %{types}", noMoreFilesAllowed: "Cannot add more files", noDuplicates: "Cannot add the duplicate file '%{fileName}', it already exists", companionError: "Connection with Companion failed", authAborted: "Authentication aborted", companionUnauthorizeHint: "To unauthorize to your %{provider} account, please go to %{url}", failedToUpload: "Failed to upload %{file}", noInternetConnection: "No Internet connection", connectedToInternet: "Connected to the Internet", noFilesFound: "You have no files or folders here", noSearchResults: "Unfortunately, there are no results for this search", selectX: { 0: "Select %{smart_count}", 1: "Select %{smart_count}" }, allFilesFromFolderNamed: "All files from folder %{name}", openFolderNamed: "Open folder %{name}", cancel: "Cancel", logOut: "Log out", logIn: "Log in", pickFiles: "Pick files", pickPhotos: "Pick photos", filter: "Filter", resetFilter: "Reset filter", loading: "Loading...", loadedXFiles: "Loaded %{numFiles} files", authenticateWithTitle: "Please authenticate with %{pluginName} to select files", authenticateWith: "Connect to %{pluginName}", signInWithGoogle: "Sign in with Google", searchImages: "Search for images", enterTextToSearch: "Enter text to search for images", search: "Search", resetSearch: "Reset search", emptyFolderAdded: "No files were added from empty folder", addedNumFiles: "Added %{numFiles} file(s)", folderAlreadyAdded: 'The folder "%{folder}" was already added', folderAdded: { 0: "Added %{smart_count} file from %{folder}", 1: "Added %{smart_count} files from %{folder}" }, additionalRestrictionsFailed: "%{count} additional restrictions were not fulfilled", unnamed: "Unnamed", pleaseWait: "Please wait" } };
  function E(t2) {
    return t2 < 10 ? "0".concat(t2) : t2.toString();
  }
  function T() {
    var t2 = /* @__PURE__ */ new Date(), e2 = E(t2.getHours()), r2 = E(t2.getMinutes()), n2 = E(t2.getSeconds());
    return "".concat(e2, ":").concat(r2, ":").concat(n2);
  }
  var F = { debug: function() {
  }, warn: function() {
  }, error: function() {
    for (var t2, e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++) r2[n2] = arguments[n2];
    return (t2 = console).error.apply(t2, ["[Uppy] [".concat(T(), "]")].concat(r2));
  } }, _ = { debug: function() {
    for (var t2, e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++) r2[n2] = arguments[n2];
    return (t2 = console).debug.apply(t2, ["[Uppy] [".concat(T(), "]")].concat(r2));
  }, warn: function() {
    for (var t2, e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++) r2[n2] = arguments[n2];
    return (t2 = console).warn.apply(t2, ["[Uppy] [".concat(T(), "]")].concat(r2));
  }, error: function() {
    for (var t2, e2 = arguments.length, r2 = Array(e2), n2 = 0; n2 < e2; n2++) r2[n2] = arguments[n2];
    return (t2 = console).error.apply(t2, ["[Uppy] [".concat(T(), "]")].concat(r2));
  } }, A = r(29117);
  function C(t2, e2) {
    var r2 = "undefined" != typeof Symbol && t2[Symbol.iterator] || t2["@@iterator"];
    if (!r2) {
      if (Array.isArray(t2) || (r2 = X(t2)) || e2 && t2 && "number" == typeof t2.length) {
        r2 && (t2 = r2);
        var n2 = 0, o2 = function() {
        };
        return { s: o2, n: function() {
          return n2 >= t2.length ? { done: true } : { done: false, value: t2[n2++] };
        }, e: function(t3) {
          throw t3;
        }, f: o2 };
      }
      throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var i2, a2 = true, u2 = false;
    return { s: function() {
      r2 = r2.call(t2);
    }, n: function() {
      var t3 = r2.next();
      return a2 = t3.done, t3;
    }, e: function(t3) {
      u2 = true, i2 = t3;
    }, f: function() {
      try {
        a2 || null == r2.return || r2.return();
      } finally {
        if (u2) throw i2;
      }
    } };
  }
  function U(t2) {
    return (function(t3) {
      if (Array.isArray(t3)) return K(t3);
    })(t2) || (function(t3) {
      if ("undefined" != typeof Symbol && null != t3[Symbol.iterator] || null != t3["@@iterator"]) return Array.from(t3);
    })(t2) || X(t2) || (function() {
      throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function M(t2, e2) {
    return (M = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t3, e3) {
      return t3.__proto__ = e3, t3;
    })(t2, e2);
  }
  function R() {
    try {
      var t2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t3) {
    }
    return (R = function() {
      return !!t2;
    })();
  }
  function I(t2) {
    return (I = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t3) {
      return typeof t3;
    } : function(t3) {
      return t3 && "function" == typeof Symbol && t3.constructor === Symbol && t3 !== Symbol.prototype ? "symbol" : typeof t3;
    })(t2);
  }
  function N() {
    var t2 = q(), e2 = t2.m(N), r2 = (Object.getPrototypeOf ? Object.getPrototypeOf(e2) : e2.__proto__).constructor;
    function n2(t3) {
      var e3 = "function" == typeof t3 && t3.constructor;
      return !!e3 && (e3 === r2 || "GeneratorFunction" === (e3.displayName || e3.name));
    }
    var o2 = { throw: 1, return: 2, break: 3, continue: 3 };
    function i2(t3) {
      var e3, r3;
      return function(n3) {
        e3 || (e3 = { stop: function() {
          return r3(n3.a, 2);
        }, catch: function() {
          return n3.v;
        }, abrupt: function(t4, e4) {
          return r3(n3.a, o2[t4], e4);
        }, delegateYield: function(t4, o3, i3) {
          return e3.resultName = o3, r3(n3.d, z(t4), i3);
        }, finish: function(t4) {
          return r3(n3.f, t4);
        } }, r3 = function(t4, r4, o3) {
          n3.p = e3.prev, n3.n = e3.next;
          try {
            return t4(r4, o3);
          } finally {
            e3.next = n3.n;
          }
        }), e3.resultName && (e3[e3.resultName] = n3.v, e3.resultName = void 0), e3.sent = n3.v, e3.next = n3.n;
        try {
          return t3.call(this, e3);
        } finally {
          n3.p = e3.prev, n3.n = e3.next;
        }
      };
    }
    return (N = function() {
      return { wrap: function(e3, r3, n3, o3) {
        return t2.w(i2(e3), r3, n3, o3 && o3.reverse());
      }, isGeneratorFunction: n2, mark: t2.m, awrap: function(t3, e3) {
        return new G(t3, e3);
      }, AsyncIterator: L, async: function(t3, e3, r3, o3, a2) {
        return (n2(e3) ? D : function(t4, e4, r4, n3, o4) {
          var i3 = D(t4, e4, r4, n3, o4);
          return i3.next().then(function(t5) {
            return t5.done ? t5.value : i3.next();
          });
        })(i2(t3), e3, r3, o3, a2);
      }, keys: W, values: z };
    })();
  }
  function z(t2) {
    if (null != t2) {
      var e2 = t2["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r2 = 0;
      if (e2) return e2.call(t2);
      if ("function" == typeof t2.next) return t2;
      if (!isNaN(t2.length)) return { next: function() {
        return t2 && r2 >= t2.length && (t2 = void 0), { value: t2 && t2[r2++], done: !t2 };
      } };
    }
    throw TypeError(I(t2) + " is not iterable");
  }
  function W(t2) {
    var e2 = Object(t2), r2 = [];
    for (var n2 in e2) r2.unshift(n2);
    return function t3() {
      for (; r2.length; ) if ((n2 = r2.pop()) in e2) return t3.value = n2, t3.done = false, t3;
      return t3.done = true, t3;
    };
  }
  function D(t2, e2, r2, n2, o2) {
    return new L(q().w(t2, e2, r2, n2), o2 || Promise);
  }
  function L(t2, e2) {
    var r2;
    this.next || (B(L.prototype), B(L.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
      return this;
    })), B(this, "_invoke", function(n2, o2, i2) {
      function a2() {
        return new e2(function(r3, o3) {
          !(function r4(n3, o4, i3, a3) {
            try {
              var u2 = t2[n3](o4), s2 = u2.value;
              return s2 instanceof G ? e2.resolve(s2.v).then(function(t3) {
                r4("next", t3, i3, a3);
              }, function(t3) {
                r4("throw", t3, i3, a3);
              }) : e2.resolve(s2).then(function(t3) {
                u2.value = t3, i3(u2);
              }, function(t3) {
                return r4("throw", t3, i3, a3);
              });
            } catch (t3) {
              a3(t3);
            }
          })(n2, i2, r3, o3);
        });
      }
      return r2 = r2 ? r2.then(a2, a2) : a2();
    }, true);
  }
  function q() {
    var t2, e2, r2 = "function" == typeof Symbol ? Symbol : {}, n2 = r2.iterator || "@@iterator", o2 = r2.toStringTag || "@@toStringTag";
    function i2(r3, n3, o3, i3) {
      var s3 = Object.create((n3 && n3.prototype instanceof u2 ? n3 : u2).prototype);
      return B(s3, "_invoke", (function(r4, n4, o4) {
        var i4, u3, s4, l3 = 0, c3 = o4 || [], f3 = false, p2 = { p: 0, n: 0, v: t2, a: h2, f: h2.bind(t2, 4), d: function(e3, r5) {
          return i4 = e3, u3 = 0, s4 = t2, p2.n = r5, a2;
        } };
        function h2(r5, n5) {
          for (u3 = r5, s4 = n5, e2 = 0; !f3 && l3 && !o5 && e2 < c3.length; e2++) {
            var o5, i5 = c3[e2], h3 = p2.p, d2 = i5[2];
            r5 > 3 ? (o5 = d2 === n5) && (s4 = i5[(u3 = i5[4]) ? 5 : (u3 = 3, 3)], i5[4] = i5[5] = t2) : i5[0] <= h3 && ((o5 = r5 < 2 && h3 < i5[1]) ? (u3 = 0, p2.v = n5, p2.n = i5[1]) : h3 < d2 && (o5 = r5 < 3 || i5[0] > n5 || n5 > d2) && (i5[4] = r5, i5[5] = n5, p2.n = d2, u3 = 0));
          }
          if (o5 || r5 > 1) return a2;
          throw f3 = true, n5;
        }
        return function(o5, c4, d2) {
          if (l3 > 1) throw TypeError("Generator is already running");
          for (f3 && 1 === c4 && h2(c4, d2), u3 = c4, s4 = d2; (e2 = u3 < 2 ? t2 : s4) || !f3; ) {
            i4 || (u3 ? u3 < 3 ? (u3 > 1 && (p2.n = -1), h2(u3, s4)) : p2.n = s4 : p2.v = s4);
            try {
              if (l3 = 2, i4) {
                if (u3 || (o5 = "next"), e2 = i4[o5]) {
                  if (!(e2 = e2.call(i4, s4))) throw TypeError("iterator result is not an object");
                  if (!e2.done) return e2;
                  s4 = e2.value, u3 < 2 && (u3 = 0);
                } else 1 === u3 && (e2 = i4.return) && e2.call(i4), u3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), u3 = 1);
                i4 = t2;
              } else if ((e2 = (f3 = p2.n < 0) ? s4 : r4.call(n4, p2)) !== a2) break;
            } catch (e3) {
              i4 = t2, u3 = 1, s4 = e3;
            } finally {
              l3 = 1;
            }
          }
          return { value: e2, done: f3 };
        };
      })(r3, o3, i3), true), s3;
    }
    var a2 = {};
    function u2() {
    }
    function s2() {
    }
    function l2() {
    }
    e2 = Object.getPrototypeOf;
    var c2 = l2.prototype = u2.prototype = Object.create([][n2] ? e2(e2([][n2]())) : (B(e2 = {}, n2, function() {
      return this;
    }), e2));
    function f2(t3) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t3, l2) : (t3.__proto__ = l2, B(t3, o2, "GeneratorFunction")), t3.prototype = Object.create(c2), t3;
    }
    return s2.prototype = l2, B(c2, "constructor", l2), B(l2, "constructor", s2), s2.displayName = "GeneratorFunction", B(l2, o2, "GeneratorFunction"), B(c2), B(c2, o2, "Generator"), B(c2, n2, function() {
      return this;
    }), B(c2, "toString", function() {
      return "[object Generator]";
    }), (q = function() {
      return { w: i2, m: f2 };
    })();
  }
  function B(t2, e2, r2, n2) {
    var o2 = Object.defineProperty;
    try {
      o2({}, "", {});
    } catch (t3) {
      o2 = 0;
    }
    (B = function(t3, e3, r3, n3) {
      function i2(e4, r4) {
        B(t3, e4, function(t4) {
          return this._invoke(e4, r4, t4);
        });
      }
      e3 ? o2 ? o2(t3, e3, { value: r3, enumerable: !n3, configurable: !n3, writable: !n3 }) : t3[e3] = r3 : (i2("next", 0), i2("throw", 1), i2("return", 2));
    })(t2, e2, r2, n2);
  }
  function G(t2, e2) {
    this.v = t2, this.k = e2;
  }
  function H(t2, e2, r2, n2, o2, i2, a2) {
    try {
      var u2 = t2[i2](a2), s2 = u2.value;
    } catch (t3) {
      return void r2(t3);
    }
    u2.done ? e2(s2) : Promise.resolve(s2).then(n2, o2);
  }
  function $(t2) {
    return function() {
      var e2 = this, r2 = arguments;
      return new Promise(function(n2, o2) {
        var i2 = t2.apply(e2, r2);
        function a2(t3) {
          H(i2, n2, o2, a2, u2, "next", t3);
        }
        function u2(t3) {
          H(i2, n2, o2, a2, u2, "throw", t3);
        }
        a2(void 0);
      });
    };
  }
  function Y(t2, e2) {
    return (function(t3) {
      if (Array.isArray(t3)) return t3;
    })(t2) || (function(t3, e3) {
      var r2 = null == t3 ? null : "undefined" != typeof Symbol && t3[Symbol.iterator] || t3["@@iterator"];
      if (null != r2) {
        var n2, o2, i2, a2, u2 = [], s2 = true, l2 = false;
        try {
          if (i2 = (r2 = r2.call(t3)).next, 0 === e3) {
            if (Object(r2) !== r2) return;
            s2 = false;
          } else for (; !(s2 = (n2 = i2.call(r2)).done) && (u2.push(n2.value), u2.length !== e3); s2 = true) ;
        } catch (t4) {
          l2 = true, o2 = t4;
        } finally {
          try {
            if (!s2 && null != r2.return && (a2 = r2.return(), Object(a2) !== a2)) return;
          } finally {
            if (l2) throw o2;
          }
        }
        return u2;
      }
    })(t2, e2) || X(t2, e2) || (function() {
      throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function X(t2, e2) {
    if (t2) {
      if ("string" == typeof t2) return K(t2, e2);
      var r2 = {}.toString.call(t2).slice(8, -1);
      return "Object" === r2 && t2.constructor && (r2 = t2.constructor.name), "Map" === r2 || "Set" === r2 ? Array.from(t2) : "Arguments" === r2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r2) ? K(t2, e2) : void 0;
    }
  }
  function K(t2, e2) {
    (null == e2 || e2 > t2.length) && (e2 = t2.length);
    for (var r2 = 0, n2 = Array(e2); r2 < e2; r2++) n2[r2] = t2[r2];
    return n2;
  }
  function V(t2, e2) {
    var r2 = Object.keys(t2);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t2);
      e2 && (n2 = n2.filter(function(e3) {
        return Object.getOwnPropertyDescriptor(t2, e3).enumerable;
      })), r2.push.apply(r2, n2);
    }
    return r2;
  }
  function J(t2) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = null != arguments[e2] ? arguments[e2] : {};
      e2 % 2 ? V(Object(r2), true).forEach(function(e3) {
        tt(t2, e3, r2[e3]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t2, Object.getOwnPropertyDescriptors(r2)) : V(Object(r2)).forEach(function(e3) {
        Object.defineProperty(t2, e3, Object.getOwnPropertyDescriptor(r2, e3));
      });
    }
    return t2;
  }
  function Q(t2, e2, r2) {
    Z(t2, e2), e2.set(t2, r2);
  }
  function Z(t2, e2) {
    if (e2.has(t2)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function tt(t2, e2, r2) {
    return (e2 = te(e2)) in t2 ? Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }) : t2[e2] = r2, t2;
  }
  function te(t2) {
    var e2 = (function(t3, e3) {
      if ("object" != I(t3) || !t3) return t3;
      var r2 = t3[Symbol.toPrimitive];
      if (void 0 !== r2) {
        var n2 = r2.call(t3, e3 || "default");
        if ("object" != I(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e3 ? String : Number)(t3);
    })(t2, "string");
    return "symbol" == I(e2) ? e2 : e2 + "";
  }
  function tr(t2, e2) {
    return t2.get(to(t2, e2));
  }
  function tn(t2, e2, r2) {
    return t2.set(to(t2, e2), r2), r2;
  }
  function to(t2, e2, r2) {
    if ("function" == typeof t2 ? t2 === e2 : t2.has(e2)) return arguments.length < 3 ? e2 : r2;
    throw TypeError("Private element is not present on this object");
  }
  var ti = { totalProgress: 0, allowNewUpload: true, error: null, recoveredState: null }, ta = /* @__PURE__ */ new WeakMap(), tu = /* @__PURE__ */ new WeakMap(), ts = /* @__PURE__ */ new WeakMap(), tl = /* @__PURE__ */ new WeakMap(), tc = /* @__PURE__ */ new WeakMap(), tf = /* @__PURE__ */ new WeakMap(), tp = /* @__PURE__ */ new WeakMap(), th = /* @__PURE__ */ new WeakSet(), td = /* @__PURE__ */ new WeakMap(), ty = /* @__PURE__ */ new WeakMap(), tv = /* @__PURE__ */ new WeakMap(), tm = /* @__PURE__ */ new WeakMap(), tb = (function() {
    var t2, e2, r2, n2;
    function o2(t3) {
      var e3 = this;
      if (!(this instanceof o2)) throw TypeError("Cannot call a class as a function");
      Z(this, th), th.add(this), Q(this, ta, /* @__PURE__ */ Object.create(null)), Q(this, tu, void 0), Q(this, ts, void 0), Q(this, tl, j()), Q(this, tc, /* @__PURE__ */ new Set()), Q(this, tf, /* @__PURE__ */ new Set()), Q(this, tp, /* @__PURE__ */ new Set()), tt(this, "defaultLocale", void 0), tt(this, "locale", void 0), tt(this, "opts", void 0), tt(this, "store", void 0), tt(this, "i18n", void 0), tt(this, "i18nArray", void 0), tt(this, "scheduledAutoProceed", null), tt(this, "wasOffline", false), Q(this, td, function(t4, r4) {
        var n4 = t4 ? e3.getFile(t4.id) : void 0;
        if (null == t4 || !n4) return void e3.log("Not setting progress for a file that has been removed: ".concat(null == t4 ? void 0 : t4.id));
        if (100 === n4.progress.percentage) return void e3.log("Not setting progress for a file that has been already uploaded: ".concat(t4.id));
        var o3 = { bytesTotal: r4.bytesTotal, percentage: null != r4.bytesTotal && Number.isFinite(r4.bytesTotal) && r4.bytesTotal > 0 ? Math.round(r4.bytesUploaded / r4.bytesTotal * 100) : void 0 };
        null != n4.progress.uploadStarted ? e3.setFileState(t4.id, { progress: J(J(J({}, n4.progress), o3), {}, { bytesUploaded: r4.bytesUploaded }) }) : e3.setFileState(t4.id, { progress: J(J({}, n4.progress), o3) }), tr(ty, e3).call(e3);
      }), Q(this, ty, k(function() {
        return to(th, e3, tF).call(e3);
      }, 500, { leading: true, trailing: true })), Q(this, tv, this.updateOnlineStatus.bind(this)), Q(this, tm, /* @__PURE__ */ new Map()), this.defaultLocale = x;
      var r3 = { id: "uppy", autoProceed: false, allowMultipleUploadBatches: true, debug: false, restrictions: A.KQ, meta: {}, onBeforeFileAdded: function(t4, e4) {
        return !Object.hasOwn(e4, t4.id);
      }, onBeforeUpload: function(t4) {
        return t4;
      }, store: new h(), logger: F, infoTimeout: 5e3 }, n3 = J(J({}, r3), t3);
      this.opts = J(J({}, n3), {}, { restrictions: J(J({}, r3.restrictions), null == t3 ? void 0 : t3.restrictions) }), null != t3 && t3.logger && t3.debug ? this.log("You are using a custom `logger`, but also set `debug: true`, which uses built-in logger to output logs to console. Ignoring `debug: true` and using your custom `logger`.", "warning") : null != t3 && t3.debug && (this.opts.logger = _), this.log("Using Core v".concat(o2.VERSION)), this.i18nInit(), this.store = this.opts.store, this.setState(J(J({}, ti), {}, { plugins: {}, files: {}, currentUploads: {}, capabilities: { uploadProgress: (function(t4) {
        if (null == t4 && "undefined" != typeof navigator && (t4 = navigator.userAgent), !t4) return true;
        var e4 = /Edge\/(\d+\.\d+)/.exec(t4);
        if (!e4) return true;
        var r4 = e4[1].split(".", 2), n4 = parseInt(r4[0], 10), o3 = parseInt(r4[1], 10);
        return !!(n4 < 15) || 15 === n4 && !!(o3 < 15063) || !!(n4 > 18) || 18 === n4 && !!(o3 >= 18218);
      })(), individualCancellation: true, resumableUploads: false }, meta: J({}, this.opts.meta), info: [] })), tn(tu, this, new A.c4(function() {
        return e3.opts;
      }, function() {
        return e3.i18n;
      })), tn(ts, this, this.store.subscribe(function(t4, r4, n4) {
        e3.emit("state-update", t4, r4, n4), e3.updateAll(r4);
      })), this.opts.debug && (window[this.opts.id] = this), to(th, this, tA).call(this);
    }
    return n2 = [{ key: "emit", value: function(t3) {
      for (var e3, r3 = arguments.length, n3 = Array(r3 > 1 ? r3 - 1 : 0), o3 = 1; o3 < r3; o3++) n3[o3 - 1] = arguments[o3];
      (e3 = tr(tl, this)).emit.apply(e3, [t3].concat(n3));
    } }, { key: "on", value: function(t3, e3) {
      return tr(tl, this).on(t3, e3), this;
    } }, { key: "once", value: function(t3, e3) {
      return tr(tl, this).once(t3, e3), this;
    } }, { key: "off", value: function(t3, e3) {
      return tr(tl, this).off(t3, e3), this;
    } }, { key: "updateAll", value: function(t3) {
      this.iteratePlugins(function(e3) {
        e3.update(t3);
      });
    } }, { key: "setState", value: function(t3) {
      this.store.setState(t3);
    } }, { key: "getState", value: function() {
      return this.store.getState();
    } }, { key: "patchFilesState", value: function(t3) {
      var e3 = this.getState().files;
      this.setState({ files: J(J({}, e3), Object.fromEntries(Object.entries(t3).map(function(t4) {
        var r3 = Y(t4, 2), n3 = r3[0], o3 = r3[1];
        return [n3, J(J({}, e3[n3]), o3)];
      }))) });
    } }, { key: "setFileState", value: function(t3, e3) {
      if (!this.getState().files[t3]) throw Error("Can\u2019t set state for ".concat(t3, " (the file could have been removed)"));
      this.patchFilesState(tt({}, t3, e3));
    } }, { key: "i18nInit", value: function() {
      var t3 = this, e3 = new y.A([this.defaultLocale, this.opts.locale], { onMissingKey: function(e4) {
        return t3.log("Missing i18n string: ".concat(e4), "error");
      } });
      this.i18n = e3.translate.bind(e3), this.i18nArray = e3.translateArray.bind(e3), this.locale = e3.locale;
    } }, { key: "setOptions", value: function(t3) {
      this.opts = J(J(J({}, this.opts), t3), {}, { restrictions: J(J({}, this.opts.restrictions), null == t3 ? void 0 : t3.restrictions) }), t3.meta && this.setMeta(t3.meta), this.i18nInit(), t3.locale && this.iteratePlugins(function(e3) {
        e3.setOptions(t3);
      }), this.setState(void 0);
    } }, { key: "resetProgress", value: function() {
      var t3 = { percentage: 0, bytesUploaded: false, uploadComplete: false, uploadStarted: null }, e3 = J({}, this.getState().files), r3 = /* @__PURE__ */ Object.create(null);
      Object.keys(e3).forEach(function(n3) {
        r3[n3] = J(J({}, e3[n3]), {}, { progress: J(J({}, e3[n3].progress), t3), tus: void 0, transloadit: void 0 });
      }), this.setState(J({ files: r3 }, ti));
    } }, { key: "clear", value: function() {
      var t3 = this.getState(), e3 = t3.capabilities;
      if (Object.keys(t3.currentUploads).length > 0 && !e3.individualCancellation) throw Error("The installed uploader plugin does not allow removing files during an upload.");
      this.setState(J(J({}, ti), {}, { files: {} }));
    } }, { key: "addPreProcessor", value: function(t3) {
      tr(tc, this).add(t3);
    } }, { key: "removePreProcessor", value: function(t3) {
      return tr(tc, this).delete(t3);
    } }, { key: "addPostProcessor", value: function(t3) {
      tr(tp, this).add(t3);
    } }, { key: "removePostProcessor", value: function(t3) {
      return tr(tp, this).delete(t3);
    } }, { key: "addUploader", value: function(t3) {
      tr(tf, this).add(t3);
    } }, { key: "removeUploader", value: function(t3) {
      return tr(tf, this).delete(t3);
    } }, { key: "setMeta", value: function(t3) {
      var e3 = J(J({}, this.getState().meta), t3), r3 = J({}, this.getState().files);
      Object.keys(r3).forEach(function(e4) {
        r3[e4] = J(J({}, r3[e4]), {}, { meta: J(J({}, r3[e4].meta), t3) });
      }), this.log("Adding metadata:"), this.log(t3), this.setState({ meta: e3, files: r3 });
    } }, { key: "setFileMeta", value: function(t3, e3) {
      var r3 = J({}, this.getState().files);
      if (!r3[t3]) return void this.log("Was trying to set metadata for a file that has been removed: ".concat(t3));
      var n3 = J(J({}, r3[t3].meta), e3);
      r3[t3] = J(J({}, r3[t3]), {}, { meta: n3 }), this.setState({ files: r3 });
    } }, { key: "getFile", value: function(t3) {
      return this.getState().files[t3];
    } }, { key: "getFiles", value: function() {
      return Object.values(this.getState().files);
    } }, { key: "getFilesByIds", value: function(t3) {
      var e3 = this;
      return t3.map(function(t4) {
        return e3.getFile(t4);
      });
    } }, { key: "getObjectOfFilesPerState", value: function() {
      for (var t3 = this.getState(), e3 = t3.files, r3 = t3.totalProgress, n3 = t3.error, o3 = Object.values(e3), i2 = [], a2 = [], u2 = [], s2 = [], l2 = [], c2 = [], f2 = [], p2 = [], h2 = [], d2 = 0; d2 < o3.length; d2++) {
        var y2 = o3[d2], v2 = y2.progress;
        !v2.uploadComplete && v2.uploadStarted && (i2.push(y2), y2.isPaused || p2.push(y2)), v2.uploadStarted || a2.push(y2), (v2.uploadStarted || v2.preprocess || v2.postprocess) && u2.push(y2), v2.uploadStarted && s2.push(y2), y2.isPaused && l2.push(y2), v2.uploadComplete && c2.push(y2), y2.error && f2.push(y2), (v2.preprocess || v2.postprocess) && h2.push(y2);
      }
      return { newFiles: a2, startedFiles: u2, uploadStartedFiles: s2, pausedFiles: l2, completeFiles: c2, erroredFiles: f2, inProgressFiles: i2, inProgressNotPausedFiles: p2, processingFiles: h2, isUploadStarted: s2.length > 0, isAllComplete: 100 === r3 && c2.length === o3.length && 0 === h2.length, isAllErrored: !!n3 && f2.length === o3.length, isAllPaused: 0 !== i2.length && l2.length === i2.length, isUploadInProgress: i2.length > 0, isSomeGhost: o3.some(function(t4) {
        return t4.isGhost;
      }) };
    } }, { key: "validateRestrictions", value: function(t3) {
      var e3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.getFiles();
      try {
        tr(tu, this).validate(e3, [t3]);
      } catch (t4) {
        return t4;
      }
      return null;
    } }, { key: "validateSingleFile", value: function(t3) {
      try {
        tr(tu, this).validateSingleFile(t3);
      } catch (t4) {
        return t4.message;
      }
      return null;
    } }, { key: "validateAggregateRestrictions", value: function(t3) {
      var e3 = this.getFiles();
      try {
        tr(tu, this).validateAggregateRestrictions(e3, t3);
      } catch (t4) {
        return t4.message;
      }
      return null;
    } }, { key: "checkIfFileAlreadyExists", value: function(t3) {
      var e3 = this.getState().files;
      return !!e3[t3] && !e3[t3].isGhost;
    } }, { key: "addFile", value: function(t3) {
      to(th, this, tS).call(this, t3);
      var e3 = to(th, this, tP).call(this, [t3]), r3 = e3.nextFilesState, n3 = e3.validFilesToAdd, o3 = e3.errors, i2 = o3.filter(function(t4) {
        return t4.isRestriction;
      });
      if (to(th, this, tg).call(this, i2), o3.length > 0) throw o3[0];
      this.setState({ files: r3 });
      var a2 = Y(n3, 1)[0];
      return this.emit("file-added", a2), this.emit("files-added", n3), this.log("Added file: ".concat(a2.name, ", ").concat(a2.id, ", mime type: ").concat(a2.type)), to(th, this, tj).call(this), a2.id;
    } }, { key: "addFiles", value: function(t3) {
      var e3 = this;
      to(th, this, tS).call(this);
      var r3 = to(th, this, tP).call(this, t3), n3 = r3.nextFilesState, o3 = r3.validFilesToAdd, i2 = r3.errors, a2 = i2.filter(function(t4) {
        return t4.isRestriction;
      });
      to(th, this, tg).call(this, a2);
      var u2 = i2.filter(function(t4) {
        return !t4.isRestriction;
      });
      if (u2.length > 0) {
        var s2 = "Multiple errors occurred while adding files:\n";
        if (u2.forEach(function(t4) {
          s2 += "\n * ".concat(t4.message);
        }), this.info({ message: this.i18n("addBulkFilesFailed", { smart_count: u2.length }), details: s2 }, "error", this.opts.infoTimeout), "function" == typeof AggregateError) throw AggregateError(u2, s2);
        var l2 = Error(s2);
        throw l2.errors = u2, l2;
      }
      this.setState({ files: n3 }), o3.forEach(function(t4) {
        e3.emit("file-added", t4);
      }), this.emit("files-added", o3), o3.length > 5 ? this.log("Added batch of ".concat(o3.length, " files")) : Object.values(o3).forEach(function(t4) {
        e3.log("Added file: ".concat(t4.name, "\n id: ").concat(t4.id, "\n type: ").concat(t4.type));
      }), o3.length > 0 && to(th, this, tj).call(this);
    } }, { key: "removeFiles", value: function(t3) {
      var e3 = this, r3 = this.getState(), n3 = r3.files, o3 = r3.currentUploads, i2 = J({}, n3), a2 = J({}, o3), u2 = /* @__PURE__ */ Object.create(null);
      function s2(t4) {
        return void 0 === u2[t4];
      }
      t3.forEach(function(t4) {
        n3[t4] && (u2[t4] = n3[t4], delete i2[t4]);
      }), Object.keys(a2).forEach(function(t4) {
        var r4 = o3[t4].fileIDs.filter(s2);
        if (0 === r4.length) return void delete a2[t4];
        var n4 = e3.getState().capabilities;
        if (r4.length !== o3[t4].fileIDs.length && !n4.individualCancellation) throw Error("The installed uploader plugin does not allow removing files during an upload.");
        a2[t4] = J(J({}, o3[t4]), {}, { fileIDs: r4 });
      });
      var l2 = { currentUploads: a2, files: i2 };
      0 === Object.keys(i2).length && (l2.allowNewUpload = true, l2.error = null, l2.recoveredState = null), this.setState(l2), tr(ty, this).call(this);
      var c2 = Object.keys(u2);
      c2.forEach(function(t4) {
        e3.emit("file-removed", u2[t4]);
      }), c2.length > 5 ? this.log("Removed ".concat(c2.length, " files")) : this.log("Removed files: ".concat(c2.join(", ")));
    } }, { key: "removeFile", value: function(t3) {
      this.removeFiles([t3]);
    } }, { key: "pauseResume", value: function(t3) {
      if (this.getState().capabilities.resumableUploads && !this.getFile(t3).progress.uploadComplete) {
        var e3 = this.getFile(t3), r3 = !e3.isPaused;
        return this.setFileState(t3, { isPaused: r3 }), this.emit("upload-pause", e3, r3), r3;
      }
    } }, { key: "pauseAll", value: function() {
      var t3 = J({}, this.getState().files);
      Object.keys(t3).filter(function(e3) {
        return !t3[e3].progress.uploadComplete && t3[e3].progress.uploadStarted;
      }).forEach(function(e3) {
        var r3 = J(J({}, t3[e3]), {}, { isPaused: true });
        t3[e3] = r3;
      }), this.setState({ files: t3 }), this.emit("pause-all");
    } }, { key: "resumeAll", value: function() {
      var t3 = J({}, this.getState().files);
      Object.keys(t3).filter(function(e3) {
        return !t3[e3].progress.uploadComplete && t3[e3].progress.uploadStarted;
      }).forEach(function(e3) {
        var r3 = J(J({}, t3[e3]), {}, { isPaused: false, error: null });
        t3[e3] = r3;
      }), this.setState({ files: t3 }), this.emit("resume-all");
    } }, { key: "retryAll", value: (t2 = $(N().mark(function t3() {
      var e3;
      return N().wrap(function(t4) {
        for (; ; ) switch (t4.prev = t4.next) {
          case 0:
            return t4.next = 2, to(th, this, tE).call(this);
          case 2:
            return e3 = t4.sent, this.emit("complete", e3), t4.abrupt("return", e3);
          case 5:
          case "end":
            return t4.stop();
        }
      }, t3, this);
    })), function() {
      return t2.apply(this, arguments);
    }) }, { key: "cancelAll", value: function() {
      this.emit("cancel-all");
      var t3 = Object.keys(this.getState().files);
      t3.length && this.removeFiles(t3), this.setState(ti);
    } }, { key: "retryUpload", value: function(t3) {
      this.setFileState(t3, { error: null, isPaused: false }), this.emit("upload-retry", this.getFile(t3));
      var e3 = to(th, this, tC).call(this, [t3], { forceAllowNewUpload: true });
      return to(th, this, tR).call(this, e3);
    } }, { key: "logout", value: function() {
      this.iteratePlugins(function(t3) {
        var e3, r3;
        null == (e3 = t3.provider) || null == (r3 = e3.logout) || r3.call(e3);
      });
    } }, { key: /* @__PURE__ */ Symbol.for("uppy test: updateTotalProgress"), value: function() {
      return to(th, this, tF).call(this);
    } }, { key: "updateOnlineStatus", value: function() {
      var t3;
      null == (t3 = window.navigator.onLine) || t3 ? (this.emit("is-online"), this.wasOffline && (this.emit("back-online"), this.info(this.i18n("connectedToInternet"), "success", 3e3), this.wasOffline = false)) : (this.emit("is-offline"), this.info(this.i18n("noInternetConnection"), "error", 0), this.wasOffline = true);
    } }, { key: "getID", value: function() {
      return this.opts.id;
    } }, { key: "use", value: function(t3) {
      if ("function" != typeof t3) throw TypeError("Expected a plugin class, but got ".concat(null === t3 ? "null" : I(t3), ".") + " Please verify that the plugin was imported and spelled correctly.");
      for (var e3 = arguments.length, r3 = Array(e3 > 1 ? e3 - 1 : 0), n3 = 1; n3 < e3; n3++) r3[n3 - 1] = arguments[n3];
      var o3 = (function(t4, e4, r4) {
        if (R()) return Reflect.construct.apply(null, arguments);
        var n4 = [null];
        n4.push.apply(n4, e4);
        var o4 = new (t4.bind.apply(t4, n4))();
        return r4 && M(o4, r4.prototype), o4;
      })(t3, [this].concat(r3)), i2 = o3.id;
      if (!i2) throw Error("Your plugin must have an id");
      if (!o3.type) throw Error("Your plugin must have a type");
      var a2 = this.getPlugin(i2);
      if (a2) throw Error("Already found a plugin named '".concat(a2.id, "'. ") + "Tried to use: '".concat(i2, "'.\n") + "Uppy plugins must have unique `id` options.");
      return t3.VERSION && this.log("Using ".concat(i2, " v").concat(t3.VERSION)), o3.type in tr(ta, this) ? tr(ta, this)[o3.type].push(o3) : tr(ta, this)[o3.type] = [o3], o3.install(), this.emit("plugin-added", o3), this;
    } }, { key: "getPlugin", value: function(t3) {
      for (var e3 = 0, r3 = Object.values(tr(ta, this)); e3 < r3.length; e3++) {
        var n3 = r3[e3].find(function(e4) {
          return e4.id === t3;
        });
        if (null != n3) return n3;
      }
    } }, { key: /* @__PURE__ */ Symbol.for("uppy test: getPlugins"), value: function(t3) {
      return tr(ta, this)[t3];
    } }, { key: "iteratePlugins", value: function(t3) {
      Object.values(tr(ta, this)).flat(1).forEach(t3);
    } }, { key: "removePlugin", value: function(t3) {
      this.log("Removing plugin ".concat(t3.id)), this.emit("plugin-remove", t3), t3.uninstall && t3.uninstall();
      var e3 = tr(ta, this)[t3.type], r3 = e3.findIndex(function(e4) {
        return e4.id === t3.id;
      });
      -1 !== r3 && e3.splice(r3, 1);
      var n3 = { plugins: J(J({}, this.getState().plugins), {}, tt({}, t3.id, void 0)) };
      this.setState(n3);
    } }, { key: "destroy", value: function() {
      var t3 = this;
      this.log("Closing Uppy instance ".concat(this.opts.id, ": removing all files and uninstalling plugins")), this.cancelAll(), tr(ts, this).call(this), this.iteratePlugins(function(e3) {
        t3.removePlugin(e3);
      }), window.removeEventListener && (window.removeEventListener("online", tr(tv, this)), window.removeEventListener("offline", tr(tv, this)));
    } }, { key: "hideInfo", value: function() {
      var t3 = this.getState().info;
      this.setState({ info: t3.slice(1) }), this.emit("info-hidden");
    } }, { key: "info", value: function(t3) {
      var e3 = this, r3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "info", n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e3, o3 = "object" === I(t3);
      this.setState({ info: [].concat(U(this.getState().info), [{ type: r3, message: o3 ? t3.message : t3, details: o3 ? t3.details : null }]) }), setTimeout(function() {
        return e3.hideInfo();
      }, n3), this.emit("info-visible");
    } }, { key: "log", value: function(t3, e3) {
      var r3 = this.opts.logger;
      switch (e3) {
        case "error":
          r3.error(t3);
          break;
        case "warning":
          r3.warn(t3);
          break;
        default:
          r3.debug(t3);
      }
    } }, { key: "registerRequestClient", value: function(t3, e3) {
      tr(tm, this).set(t3, e3);
    } }, { key: "getRequestClientForFile", value: function(t3) {
      if (!t3.remote) throw Error("Tried to get RequestClient for a non-remote file ".concat(t3.id));
      var e3 = tr(tm, this).get(t3.remote.requestClientId);
      if (null == e3) throw Error('requestClientId "'.concat(t3.remote.requestClientId, '" not registered for file "').concat(t3.id, '"'));
      return e3;
    } }, { key: "restore", value: (e2 = $(N().mark(function t3(e3) {
      var r3;
      return N().wrap(function(t4) {
        for (; ; ) switch (t4.prev = t4.next) {
          case 0:
            if (this.log('Core: attempting to restore upload "'.concat(e3, '"')), this.getState().currentUploads[e3]) {
              t4.next = 4;
              break;
            }
            throw to(th, this, tM).call(this, e3), Error("Nonexistent upload");
          case 4:
            return t4.next = 6, to(th, this, tR).call(this, e3);
          case 6:
            return r3 = t4.sent, this.emit("complete", r3), t4.abrupt("return", r3);
          case 9:
          case "end":
            return t4.stop();
        }
      }, t3, this);
    })), function(t3) {
      return e2.apply(this, arguments);
    }) }, { key: /* @__PURE__ */ Symbol.for("uppy test: createUpload"), value: function() {
      for (var t3, e3 = arguments.length, r3 = Array(e3), n3 = 0; n3 < e3; n3++) r3[n3] = arguments[n3];
      return (t3 = to(th, this, tC)).call.apply(t3, [this].concat(r3));
    } }, { key: "addResultData", value: function(t3, e3) {
      if (!to(th, this, tU).call(this, t3)) return void this.log("Not setting result for an upload that has been removed: ".concat(t3));
      var r3 = this.getState().currentUploads, n3 = J(J({}, r3[t3]), {}, { result: J(J({}, r3[t3].result), e3) });
      this.setState({ currentUploads: J(J({}, r3), {}, tt({}, t3, n3)) });
    } }, { key: "upload", value: (r2 = $(N().mark(function t3() {
      var e3, r3, n3, o3, i2 = this;
      return N().wrap(function(t4) {
        for (; ; ) switch (t4.prev = t4.next) {
          case 0:
            if (null != (o3 = tr(ta, this).uploader) && o3.length || this.log("No uploader type plugins are used", "warning"), e3 = this.getState().files, !(to(th, this, tx).call(this).length > 0)) {
              t4.next = 14;
              break;
            }
            return t4.next = 6, to(th, this, tE).call(this);
          case 6:
            if (r3 = t4.sent, this.getFiles().filter(function(t5) {
              return null == t5.progress.uploadStarted;
            }).length > 0) {
              t4.next = 11;
              break;
            }
            return this.emit("complete", r3), t4.abrupt("return", r3);
          case 11:
            e3 = this.getState().files;
          case 14:
            if (false !== (n3 = this.opts.onBeforeUpload(e3))) {
              t4.next = 17;
              break;
            }
            return t4.abrupt("return", Promise.reject(Error("Not starting the upload because onBeforeUpload returned false")));
          case 17:
            return n3 && "object" === I(n3) && (e3 = n3, this.setState({ files: e3 })), t4.abrupt("return", Promise.resolve().then(function() {
              return tr(tu, i2).validateMinNumberOfFiles(e3);
            }).catch(function(t5) {
              throw to(th, i2, tg).call(i2, [t5]), t5;
            }).then(function() {
              if (!to(th, i2, tO).call(i2, e3)) throw new A.B4(i2.i18n("missingRequiredMetaField"));
            }).catch(function(t5) {
              throw t5;
            }).then($(N().mark(function t5() {
              var r4, n4, o4, a2;
              return N().wrap(function(t6) {
                for (; ; ) switch (t6.prev = t6.next) {
                  case 0:
                    return r4 = Object.values(i2.getState().currentUploads).flatMap(function(t7) {
                      return t7.fileIDs;
                    }), n4 = [], Object.keys(e3).forEach(function(t7) {
                      var e4 = i2.getFile(t7);
                      e4.progress.uploadStarted || -1 !== r4.indexOf(t7) || n4.push(e4.id);
                    }), o4 = to(th, i2, tC).call(i2, n4), t6.next = 7, to(th, i2, tR).call(i2, o4);
                  case 7:
                    return a2 = t6.sent, i2.emit("complete", a2), t6.abrupt("return", a2);
                  case 10:
                  case "end":
                    return t6.stop();
                }
              }, t5);
            }))).catch(function(t5) {
              throw i2.emit("error", t5), i2.log(t5, "error"), t5;
            }));
          case 19:
          case "end":
            return t4.stop();
        }
      }, t3, this);
    })), function() {
      return r2.apply(this, arguments);
    }) }], (function(t3, e3) {
      for (var r3 = 0; r3 < e3.length; r3++) {
        var n3 = e3[r3];
        n3.enumerable = n3.enumerable || false, n3.configurable = true, "value" in n3 && (n3.writable = true), Object.defineProperty(t3, te(n3.key), n3);
      }
    })(o2.prototype, n2), Object.defineProperty(o2, "prototype", { writable: false }), o2;
  })();
  function tg(t2) {
    var e2, r2 = this, n2 = C(t2);
    try {
      for (n2.s(); !(e2 = n2.n()).done; ) {
        var o2 = e2.value;
        o2.isRestriction ? this.emit("restriction-failed", o2.file, o2) : this.emit("error", o2, o2.file), this.log(o2, "warning");
      }
    } catch (t3) {
      n2.e(t3);
    } finally {
      n2.f();
    }
    var i2 = t2.filter(function(t3) {
      return t3.isUserFacing;
    }), a2 = i2.slice(0, 4), u2 = i2.slice(4);
    a2.forEach(function(t3) {
      var e3 = t3.message, n3 = t3.details;
      r2.info({ message: e3, details: void 0 === n3 ? "" : n3 }, "error", r2.opts.infoTimeout);
    }), u2.length > 0 && this.info({ message: this.i18n("additionalRestrictionsFailed", { count: u2.length }) });
  }
  function tw(t2) {
    var e2 = tr(tu, this).getMissingRequiredMetaFields(t2), r2 = e2.missingFields, n2 = e2.error;
    return r2.length > 0 ? (this.setFileState(t2.id, { missingRequiredMetaFields: r2, error: n2.message }), this.log(n2.message), this.emit("restriction-failed", t2, n2), false) : (0 === r2.length && t2.missingRequiredMetaFields && this.setFileState(t2.id, { missingRequiredMetaFields: [] }), true);
  }
  function tO(t2) {
    for (var e2 = true, r2 = 0, n2 = Object.values(t2); r2 < n2.length; r2++) {
      var o2 = n2[r2];
      to(th, this, tw).call(this, o2) || (e2 = false);
    }
    return e2;
  }
  function tS(t2) {
    if (false === this.getState().allowNewUpload) {
      var e2 = new A.B4(this.i18n("noMoreFilesAllowed"), { file: t2 });
      throw to(th, this, tg).call(this, [e2]), e2;
    }
  }
  function tk(t2) {
    var e2 = t2 instanceof File ? { name: t2.name, type: t2.type, size: t2.size, data: t2 } : t2, r2 = b(e2), n2 = e2.name ? e2.name : "image" === r2.split("/")[0] ? "".concat(r2.split("/")[0], ".").concat(r2.split("/")[1]) : "noname", o2 = v(n2).extension, i2 = (function(t3, e3) {
      if (t3.isRemote && t3.remote && (/* @__PURE__ */ new Set(["box", "dropbox", "drive", "facebook", "unsplash"])).has(t3.remote.provider)) return t3.id;
      var r3, n3, o3 = b(t3);
      return r3 = O(O({}, t3), {}, { type: o3 }), n3 = e3 || "uppy", "string" == typeof r3.name && (n3 += "-".concat(S(r3.name.toLowerCase()))), void 0 !== r3.type && (n3 += "-".concat(r3.type)), r3.meta && "string" == typeof r3.meta.relativePath && (n3 += "-".concat(S(r3.meta.relativePath.toLowerCase()))), void 0 !== r3.data.size && (n3 += "-".concat(r3.data.size)), void 0 !== r3.data.lastModified && (n3 += "-".concat(r3.data.lastModified)), n3;
    })(e2, this.getID()), a2 = e2.meta || {};
    a2.name = n2, a2.type = r2;
    var u2 = Number.isFinite(e2.data.size) ? e2.data.size : null;
    return { source: e2.source || "", id: i2, name: n2, extension: o2 || "", meta: J(J({}, this.getState().meta), a2), type: r2, data: e2.data, progress: { percentage: 0, bytesUploaded: false, bytesTotal: u2, uploadComplete: false, uploadStarted: null }, size: u2, isGhost: false, isRemote: e2.isRemote || false, remote: e2.remote, preview: e2.preview };
  }
  function tj() {
    var t2 = this;
    this.opts.autoProceed && !this.scheduledAutoProceed && (this.scheduledAutoProceed = setTimeout(function() {
      t2.scheduledAutoProceed = null, t2.upload().catch(function(e2) {
        e2.isRestriction || t2.log(e2.stack || e2.message || e2);
      });
    }, 4));
  }
  function tP(t2) {
    var e2, r2 = this.getState().files, n2 = J({}, r2), o2 = [], i2 = [], a2 = C(t2);
    try {
      for (a2.s(); !(e2 = a2.n()).done; ) {
        var u2 = e2.value;
        try {
          var s2, l2, c2 = to(th, this, tk).call(this, u2), f2 = null == (s2 = r2[c2.id]) ? void 0 : s2.isGhost;
          if (f2) {
            var p2 = r2[c2.id];
            c2 = J(J({}, p2), {}, { isGhost: false, data: u2.data }), this.log("Replaced the blob in the restored ghost file: ".concat(c2.name, ", ").concat(c2.id));
          }
          var h2 = this.opts.onBeforeFileAdded(c2, n2);
          if (r2 = this.getState().files, n2 = J(J({}, r2), n2), !h2 && this.checkIfFileAlreadyExists(c2.id)) throw new A.B4(this.i18n("noDuplicates", { fileName: null != (l2 = c2.name) ? l2 : this.i18n("unnamed") }), { file: u2 });
          if (false !== h2 || f2) "object" === I(h2) && null !== h2 && (c2 = h2);
          else throw new A.B4("Cannot add the file because onBeforeFileAdded returned false.", { isUserFacing: false, file: u2 });
          tr(tu, this).validateSingleFile(c2), n2[c2.id] = c2, o2.push(c2);
        } catch (t3) {
          i2.push(t3);
        }
      }
    } catch (t3) {
      a2.e(t3);
    } finally {
      a2.f();
    }
    try {
      tr(tu, this).validateAggregateRestrictions(Object.values(r2), o2);
    } catch (t3) {
      return i2.push(t3), { nextFilesState: r2, validFilesToAdd: [], errors: i2 };
    }
    return { nextFilesState: n2, validFilesToAdd: o2, errors: i2 };
  }
  function tx() {
    var t2 = this.getState().files;
    return Object.keys(t2).filter(function(e2) {
      var r2 = t2[e2];
      return r2.error && (!r2.missingRequiredMetaFields || 0 === r2.missingRequiredMetaFields.length);
    });
  }
  function tE() {
    return tT.apply(this, arguments);
  }
  function tT() {
    return (tT = $(N().mark(function t2() {
      var e2, r2, n2;
      return N().wrap(function(t3) {
        for (; ; ) switch (t3.prev = t3.next) {
          case 0:
            if (e2 = to(th, this, tx).call(this), r2 = J({}, this.getState().files), e2.forEach(function(t4) {
              r2[t4] = J(J({}, r2[t4]), {}, { isPaused: false, error: null });
            }), this.setState({ files: r2, error: null }), this.emit("retry-all", this.getFilesByIds(e2)), 0 !== e2.length) {
              t3.next = 7;
              break;
            }
            return t3.abrupt("return", { successful: [], failed: [] });
          case 7:
            return n2 = to(th, this, tC).call(this, e2, { forceAllowNewUpload: true }), t3.abrupt("return", to(th, this, tR).call(this, n2));
          case 9:
          case "end":
            return t3.stop();
        }
      }, t2, this);
    }))).apply(this, arguments);
  }
  function tF() {
    var t2, e2, r2 = to(th, this, t_).call(this), n2 = null;
    null != r2 && ((n2 = Math.round(100 * r2)) > 100 ? n2 = 100 : n2 < 0 && (n2 = 0)), this.emit("progress", null != (t2 = n2) ? t2 : 0), this.setState({ totalProgress: null != (e2 = n2) ? e2 : 0 });
  }
  function t_() {
    var t2 = this.getFiles().filter(function(t3) {
      return t3.progress.uploadStarted || t3.progress.preprocess || t3.progress.postprocess;
    });
    if (0 === t2.length) return 0;
    if (t2.every(function(t3) {
      return t3.progress.uploadComplete;
    })) return 1;
    var e2 = function(t3) {
      return null != t3.progress.bytesTotal && 0 !== t3.progress.bytesTotal;
    }, r2 = t2.filter(e2), n2 = t2.filter(function(t3) {
      return !e2(t3);
    });
    if (r2.every(function(t3) {
      return t3.progress.uploadComplete;
    }) && n2.length > 0 && !n2.every(function(t3) {
      return t3.progress.uploadComplete;
    })) return null;
    var o2 = r2.reduce(function(t3, e3) {
      var r3;
      return t3 + (null != (r3 = e3.progress.bytesTotal) ? r3 : 0);
    }, 0), i2 = r2.reduce(function(t3, e3) {
      return t3 + (e3.progress.bytesUploaded || 0);
    }, 0);
    return 0 === o2 ? 0 : i2 / o2;
  }
  function tA() {
    var t2 = this, e2 = function(e3, r3, n2) {
      var o2 = e3.message || "Unknown error";
      e3.details && (o2 += " ".concat(e3.details)), t2.setState({ error: o2 }), null != r3 && r3.id in t2.getState().files && t2.setFileState(r3.id, { error: o2, response: n2 });
    };
    this.on("error", e2), this.on("upload-error", function(r3, n2, o2) {
      if (e2(n2, r3, o2), "object" === I(n2) && n2.message) {
        t2.log(n2.message, "error");
        var i2, a2 = Error(t2.i18n("failedToUpload", { file: null != (i2 = null == r3 ? void 0 : r3.name) ? i2 : "" }));
        a2.isUserFacing = true, a2.details = n2.message, n2.details && (a2.details += " ".concat(n2.details)), to(th, t2, tg).call(t2, [a2]);
      } else to(th, t2, tg).call(t2, [n2]);
    });
    var r2 = null;
    this.on("upload-stalled", function(e3, n2) {
      var o2 = e3.message, i2 = n2.map(function(t3) {
        return t3.meta.name;
      }).join(", ");
      r2 || (t2.info({ message: o2, details: i2 }, "warning", t2.opts.infoTimeout), r2 = setTimeout(function() {
        r2 = null;
      }, t2.opts.infoTimeout)), t2.log("".concat(o2, " ").concat(i2).trim(), "warning");
    }), this.on("upload", function() {
      t2.setState({ error: null });
    }), this.on("upload-start", function(e3) {
      var r3 = Object.fromEntries(e3.filter(function(e4) {
        var r4 = null != e4 && t2.getFile(e4.id);
        return r4 || t2.log("Not setting progress for a file that has been removed: ".concat(null == e4 ? void 0 : e4.id)), r4;
      }).map(function(t3) {
        return [t3.id, { progress: { uploadStarted: Date.now(), uploadComplete: false, bytesUploaded: 0, bytesTotal: t3.size } }];
      }));
      t2.patchFilesState(r3);
    }), this.on("upload-progress", tr(td, this)), this.on("upload-success", function(e3, r3) {
      if (null == e3 || !t2.getFile(e3.id)) return void t2.log("Not setting progress for a file that has been removed: ".concat(null == e3 ? void 0 : e3.id));
      var n2 = t2.getFile(e3.id).progress;
      t2.setFileState(e3.id, { progress: J(J({}, n2), {}, { postprocess: tr(tp, t2).size > 0 ? { mode: "indeterminate" } : void 0, uploadComplete: true, percentage: 100, bytesUploaded: n2.bytesTotal }), response: r3, uploadURL: r3.uploadURL, isPaused: false }), null == e3.size && t2.setFileState(e3.id, { size: r3.bytesUploaded || n2.bytesTotal }), tr(ty, t2).call(t2);
    }), this.on("preprocess-progress", function(e3, r3) {
      if (null == e3 || !t2.getFile(e3.id)) return void t2.log("Not setting progress for a file that has been removed: ".concat(null == e3 ? void 0 : e3.id));
      t2.setFileState(e3.id, { progress: J(J({}, t2.getFile(e3.id).progress), {}, { preprocess: r3 }) });
    }), this.on("preprocess-complete", function(e3) {
      if (null == e3 || !t2.getFile(e3.id)) return void t2.log("Not setting progress for a file that has been removed: ".concat(null == e3 ? void 0 : e3.id));
      var r3 = J({}, t2.getState().files);
      r3[e3.id] = J(J({}, r3[e3.id]), {}, { progress: J({}, r3[e3.id].progress) }), delete r3[e3.id].progress.preprocess, t2.setState({ files: r3 });
    }), this.on("postprocess-progress", function(e3, r3) {
      if (null == e3 || !t2.getFile(e3.id)) return void t2.log("Not setting progress for a file that has been removed: ".concat(null == e3 ? void 0 : e3.id));
      t2.setFileState(e3.id, { progress: J(J({}, t2.getState().files[e3.id].progress), {}, { postprocess: r3 }) });
    }), this.on("postprocess-complete", function(e3) {
      if (null == e3 || !t2.getFile(e3.id)) return void t2.log("Not setting progress for a file that has been removed: ".concat(null == e3 ? void 0 : e3.id));
      var r3 = J({}, t2.getState().files);
      r3[e3.id] = J(J({}, r3[e3.id]), {}, { progress: J({}, r3[e3.id].progress) }), delete r3[e3.id].progress.postprocess, t2.setState({ files: r3 });
    }), this.on("restored", function() {
      tr(ty, t2).call(t2);
    }), this.on("dashboard:file-edit-complete", function(e3) {
      e3 && to(th, t2, tw).call(t2, e3);
    }), window.addEventListener && (window.addEventListener("online", tr(tv, this)), window.addEventListener("offline", tr(tv, this)), setTimeout(tr(tv, this), 3e3));
  }
  function tC(t2) {
    var e2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r2 = e2.forceAllowNewUpload, n2 = this.getState(), o2 = n2.allowNewUpload, i2 = n2.currentUploads;
    if (!o2 && !(void 0 !== r2 && r2)) throw Error("Cannot create a new upload: already uploading.");
    var a2 = P();
    return this.emit("upload", a2, this.getFilesByIds(t2)), this.setState({ allowNewUpload: false !== this.opts.allowMultipleUploadBatches && false !== this.opts.allowMultipleUploads, currentUploads: J(J({}, i2), {}, tt({}, a2, { fileIDs: t2, step: 0, result: {} })) }), a2;
  }
  function tU(t2) {
    return this.getState().currentUploads[t2];
  }
  function tM(t2) {
    var e2 = J({}, this.getState().currentUploads);
    delete e2[t2], this.setState({ currentUploads: e2 });
  }
  function tR(t2) {
    return tI.apply(this, arguments);
  }
  function tI() {
    return (tI = $(N().mark(function t2(e2) {
      var r2, n2, o2, i2, a2, u2, s2, l2, c2, f2, p2 = this;
      return N().wrap(function(t3) {
        for (; ; ) switch (t3.prev = t3.next) {
          case 0:
            n2 = (r2 = function() {
              return p2.getState().currentUploads[e2];
            })(), o2 = [].concat(U(tr(tc, this)), U(tr(tf, this)), U(tr(tp, this))), t3.prev = 3, i2 = n2.step || 0;
          case 5:
            if (!(i2 < o2.length)) {
              t3.next = 17;
              break;
            }
            if (n2) {
              t3.next = 8;
              break;
            }
            return t3.abrupt("break", 17);
          case 8:
            return a2 = o2[i2], this.setState({ currentUploads: J(J({}, this.getState().currentUploads), {}, tt({}, e2, J(J({}, n2), {}, { step: i2 }))) }), u2 = n2.fileIDs, t3.next = 13, a2(u2, e2);
          case 13:
            n2 = r2();
          case 14:
            i2++, t3.next = 5;
            break;
          case 17:
            t3.next = 23;
            break;
          case 19:
            throw t3.prev = 19, t3.t0 = t3.catch(3), to(th, this, tM).call(this, e2), t3.t0;
          case 23:
            return n2 && (n2.fileIDs.forEach(function(t4) {
              var e3 = p2.getFile(t4);
              null != e3 && e3.progress.postprocess && p2.emit("postprocess-complete", e3);
            }), l2 = (s2 = n2.fileIDs.map(function(t4) {
              return p2.getFile(t4);
            })).filter(function(t4) {
              return !t4.error;
            }), c2 = s2.filter(function(t4) {
              return t4.error;
            }), this.addResultData(e2, { successful: l2, failed: c2, uploadID: e2 }), n2 = r2()), n2 && (f2 = n2.result, to(th, this, tM).call(this, e2)), null == f2 && (this.log("Not setting result for an upload that has been removed: ".concat(e2)), f2 = { successful: [], failed: [], uploadID: e2 }), t3.abrupt("return", f2);
          case 27:
          case "end":
            return t3.stop();
        }
      }, t2, this, [[3, 19]]);
    }))).apply(this, arguments);
  }
  tt(tb, "VERSION", "5.0.2");
  let tN = tb;
}, 42468: (t, e, r) => {
  var n = r(55229), o = "object" == typeof self && self && self.Object === Object && self;
  t.exports = n || o || Function("return this")();
}, 55229: (t, e, r) => {
  t.exports = "object" == typeof r.g && r.g && r.g.Object === Object && r.g;
}, 56829: (t) => {
  "use strict";
  t.exports = function(t2) {
    if ("number" != typeof t2 || Number.isNaN(t2)) throw TypeError(`Expected a number, got ${typeof t2}`);
    let e = Math.abs(t2);
    if (t2 < 0 && (e = -e), 0 === e) return "0 B";
    let r = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"], n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), r.length - 1), o = Number(e / 1024 ** n), i = r[n];
    return `${o >= 10 || o % 1 == 0 ? Math.round(o) : o.toFixed(1)} ${i}`;
  };
}, 57263: (t, e, r) => {
  var n = r(77796), o = r(64676);
  t.exports = function(t2, e2, r2) {
    var i = true, a = true;
    if ("function" != typeof t2) throw TypeError("Expected a function");
    return o(r2) && (i = "leading" in r2 ? !!r2.leading : i, a = "trailing" in r2 ? !!r2.trailing : a), n(t2, e2, { leading: i, maxWait: e2, trailing: a });
  };
}, 61230: (t, e, r) => {
  var n = r(77488), o = Object.prototype, i = o.hasOwnProperty, a = o.toString, u = n ? n.toStringTag : void 0;
  t.exports = function(t2) {
    var e2 = i.call(t2, u), r2 = t2[u];
    try {
      t2[u] = void 0;
      var n2 = true;
    } catch (t3) {
    }
    var o2 = a.call(t2);
    return n2 && (e2 ? t2[u] = r2 : delete t2[u]), o2;
  };
}, 61737: (t, e, r) => {
  var n = r(83299);
  e.operation = function(t2) {
    return new n(e.timeouts(t2), { forever: t2 && (t2.forever || t2.retries === 1 / 0), unref: t2 && t2.unref, maxRetryTime: t2 && t2.maxRetryTime });
  }, e.timeouts = function(t2) {
    if (t2 instanceof Array) return [].concat(t2);
    var e2 = { retries: 10, factor: 2, minTimeout: 1e3, maxTimeout: 1 / 0, randomize: false };
    for (var r2 in t2) e2[r2] = t2[r2];
    if (e2.minTimeout > e2.maxTimeout) throw Error("minTimeout is greater than maxTimeout");
    for (var n2 = [], o = 0; o < e2.retries; o++) n2.push(this.createTimeout(o, e2));
    return t2 && t2.forever && !n2.length && n2.push(this.createTimeout(o, e2)), n2.sort(function(t3, e3) {
      return t3 - e3;
    }), n2;
  }, e.createTimeout = function(t2, e2) {
    var r2 = Math.round((e2.randomize ? Math.random() + 1 : 1) * Math.max(e2.minTimeout, 1) * Math.pow(e2.factor, t2));
    return Math.min(r2, e2.maxTimeout);
  }, e.wrap = function(t2, r2, n2) {
    if (r2 instanceof Array && (n2 = r2, r2 = null), !n2) for (var o in n2 = [], t2) "function" == typeof t2[o] && n2.push(o);
    for (var i = 0; i < n2.length; i++) {
      var a = n2[i], u = t2[a];
      t2[a] = (function(n3) {
        var o2 = e.operation(r2), i2 = Array.prototype.slice.call(arguments, 1), a2 = i2.pop();
        i2.push(function(t3) {
          o2.retry(t3) || (t3 && (arguments[0] = o2.mainError()), a2.apply(this, arguments));
        }), o2.attempt(function() {
          n3.apply(t2, i2);
        });
      }).bind(t2, u), t2[a].options = r2;
    }
  };
}, 64676: (t) => {
  t.exports = function(t2) {
    var e = typeof t2;
    return null != t2 && ("object" == e || "function" == e);
  };
}, 67223: (t, e, r) => {
  var n = r(67509), o = r(64676), i = r(89723), a = 0 / 0, u = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, l = /^0o[0-7]+$/i, c = parseInt;
  t.exports = function(t2) {
    if ("number" == typeof t2) return t2;
    if (i(t2)) return a;
    if (o(t2)) {
      var e2 = "function" == typeof t2.valueOf ? t2.valueOf() : t2;
      t2 = o(e2) ? e2 + "" : e2;
    }
    if ("string" != typeof t2) return 0 === t2 ? t2 : +t2;
    t2 = n(t2);
    var r2 = s.test(t2);
    return r2 || l.test(t2) ? c(t2.slice(2), r2 ? 2 : 8) : u.test(t2) ? a : +t2;
  };
}, 67509: (t, e, r) => {
  var n = r(31181), o = /^\s+/;
  t.exports = function(t2) {
    return t2 ? t2.slice(0, n(t2) + 1).replace(o, "") : t2;
  };
}, 71945: (t, e, r) => {
  var n = r(42468);
  t.exports = function() {
    return n.Date.now();
  };
}, 77386: (t) => {
  "use strict";
  function e(t2, e2) {
    this.text = t2 = t2 || "", this.hasWild = ~t2.indexOf("*"), this.separator = e2, this.parts = t2.split(e2);
  }
  e.prototype.match = function(t2) {
    var e2, r, n = true, o = this.parts, i = o.length;
    if ("string" == typeof t2 || t2 instanceof String) if (this.hasWild || this.text == t2) {
      for (e2 = 0, r = (t2 || "").split(this.separator); n && e2 < i; e2++) if ("*" === o[e2]) continue;
      else n = e2 < r.length && o[e2] === r[e2];
      n = n && r;
    } else n = false;
    else if ("function" == typeof t2.splice) for (n = [], e2 = t2.length; e2--; ) this.match(t2[e2]) && (n[n.length] = t2[e2]);
    else if ("object" == typeof t2) for (var a in n = {}, t2) this.match(a) && (n[a] = t2[a]);
    return n;
  }, t.exports = function(t2, r, n) {
    var o = new e(t2, n || /[\/\.]/);
    return void 0 !== r ? o.match(r) : o;
  };
}, 77488: (t, e, r) => {
  t.exports = r(42468).Symbol;
}, 77796: (t, e, r) => {
  var n = r(64676), o = r(71945), i = r(67223), a = Math.max, u = Math.min;
  t.exports = function(t2, e2, r2) {
    var s, l, c, f, p, h, d = 0, y = false, v = false, m = true;
    if ("function" != typeof t2) throw TypeError("Expected a function");
    function b(e3) {
      var r3 = s, n2 = l;
      return s = l = void 0, d = e3, f = t2.apply(n2, r3);
    }
    function g(t3) {
      var r3 = t3 - h, n2 = t3 - d;
      return void 0 === h || r3 >= e2 || r3 < 0 || v && n2 >= c;
    }
    function w() {
      var t3, r3, n2, i2 = o();
      if (g(i2)) return O(i2);
      p = setTimeout(w, (t3 = i2 - h, r3 = i2 - d, n2 = e2 - t3, v ? u(n2, c - r3) : n2));
    }
    function O(t3) {
      return (p = void 0, m && s) ? b(t3) : (s = l = void 0, f);
    }
    function S() {
      var t3, r3 = o(), n2 = g(r3);
      if (s = arguments, l = this, h = r3, n2) {
        if (void 0 === p) return d = t3 = h, p = setTimeout(w, e2), y ? b(t3) : f;
        if (v) return clearTimeout(p), p = setTimeout(w, e2), b(h);
      }
      return void 0 === p && (p = setTimeout(w, e2)), f;
    }
    return e2 = i(e2) || 0, n(r2) && (y = !!r2.leading, c = (v = "maxWait" in r2) ? a(i(r2.maxWait) || 0, e2) : c, m = "trailing" in r2 ? !!r2.trailing : m), S.cancel = function() {
      void 0 !== p && clearTimeout(p), d = 0, s = h = l = p = void 0;
    }, S.flush = function() {
      return void 0 === p ? f : O(o());
    }, S;
  };
}, 80009: (t, e, r) => {
  "use strict";
  function n(t10) {
    return (n = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function o(t10) {
    var e10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (o = function(t11) {
      if (null === t11 || !(function(t12) {
        try {
          return -1 !== Function.toString.call(t12).indexOf("[native code]");
        } catch (e11) {
          return "function" == typeof t12;
        }
      })(t11)) return t11;
      if ("function" != typeof t11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e10) {
        if (e10.has(t11)) return e10.get(t11);
        e10.set(t11, r10);
      }
      function r10() {
        return (function(t12, e11, r11) {
          if (i()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e11);
          var o2 = new (t12.bind.apply(t12, n2))();
          return r11 && a(o2, r11.prototype), o2;
        })(t11, arguments, u(this).constructor);
      }
      return r10.prototype = Object.create(t11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), a(r10, t11);
    })(t10);
  }
  function i() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (i = function() {
      return !!t10;
    })();
  }
  function a(t10, e10) {
    return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function u(t10) {
    return (u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function s(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != n(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var o2 = r10.call(t11, e11 || "default");
        if ("object" != n(o2)) return o2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == n(e10) ? e10 : e10 + "";
  }
  r.d(e, { A: () => nu });
  var l = (function(t10) {
    function e10() {
      var t11, r10, o2, a2, l2, c2;
      if (!(this instanceof e10)) throw TypeError("Cannot call a class as a function");
      for (var f2 = arguments.length, p2 = Array(f2), h2 = 0; h2 < f2; h2++) p2[h2] = arguments[h2];
      return r10 = e10, o2 = [].concat(p2), r10 = u(r10), a2 = t11 = (function(t12, e11) {
        if (e11 && ("object" == n(e11) || "function" == typeof e11)) return e11;
        if (void 0 !== e11) throw TypeError("Derived constructors may only return object or undefined");
        var r11 = t12;
        if (void 0 === r11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r11;
      })(this, i() ? Reflect.construct(r10, o2 || [], u(this).constructor) : r10.apply(this, o2)), c2 = "UserFacingApiError", (l2 = s(l2 = "name")) in a2 ? Object.defineProperty(a2, l2, { value: c2, enumerable: true, configurable: true, writable: true }) : a2[l2] = c2, t11;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return e10.prototype = Object.create(t10 && t10.prototype, { constructor: { value: e10, writable: true, configurable: true } }), Object.defineProperty(e10, "prototype", { writable: false }), t10 && a(e10, t10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
  })(o(Error));
  function c(t10) {
    return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function f(t10) {
    var e10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (f = function(t11) {
      if (null === t11 || !(function(t12) {
        try {
          return -1 !== Function.toString.call(t12).indexOf("[native code]");
        } catch (e11) {
          return "function" == typeof t12;
        }
      })(t11)) return t11;
      if ("function" != typeof t11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e10) {
        if (e10.has(t11)) return e10.get(t11);
        e10.set(t11, r10);
      }
      function r10() {
        return (function(t12, e11, r11) {
          if (p()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e11);
          var o2 = new (t12.bind.apply(t12, n2))();
          return r11 && h(o2, r11.prototype), o2;
        })(t11, arguments, d(this).constructor);
      }
      return r10.prototype = Object.create(t11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), h(r10, t11);
    })(t10);
  }
  function p() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (p = function() {
      return !!t10;
    })();
  }
  function h(t10, e10) {
    return (h = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function d(t10) {
    return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function y(t10, e10, r10) {
    return (e10 = v(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function v(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != c(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != c(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == c(e10) ? e10 : e10 + "";
  }
  var m = (function(t10) {
    function e10(t11) {
      var r10, n2, o2, i2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (!(this instanceof e10)) throw TypeError("Cannot call a class as a function");
      return n2 = ["This looks like a network error, the endpoint might be blocked by an internet provider or a firewall."], r10 = d(r10 = e10), y(o2 = (function(t12, e11) {
        if (e11 && ("object" == c(e11) || "function" == typeof e11)) return e11;
        if (void 0 !== e11) throw TypeError("Derived constructors may only return object or undefined");
        var r11 = t12;
        if (void 0 === r11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r11;
      })(this, p() ? Reflect.construct(r10, n2 || [], d(this).constructor) : r10.apply(this, n2)), "cause", void 0), y(o2, "isNetworkError", void 0), y(o2, "request", void 0), o2.cause = t11, o2.isNetworkError = true, o2.request = i2, o2;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return e10.prototype = Object.create(t10 && t10.prototype, { constructor: { value: e10, writable: true, configurable: true } }), Object.defineProperty(e10, "prototype", { writable: false }), t10 && h(e10, t10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
  })(f(Error));
  function b(t10, e10) {
    return Object.hasOwn(t10, e10);
  }
  function g(t10) {
    return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function w(t10) {
    var e10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (w = function(t11) {
      if (null === t11 || !(function(t12) {
        try {
          return -1 !== Function.toString.call(t12).indexOf("[native code]");
        } catch (e11) {
          return "function" == typeof t12;
        }
      })(t11)) return t11;
      if ("function" != typeof t11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e10) {
        if (e10.has(t11)) return e10.get(t11);
        e10.set(t11, r10);
      }
      function r10() {
        return (function(t12, e11, r11) {
          if (O()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e11);
          var o2 = new (t12.bind.apply(t12, n2))();
          return r11 && S(o2, r11.prototype), o2;
        })(t11, arguments, k(this).constructor);
      }
      return r10.prototype = Object.create(t11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), S(r10, t11);
    })(t10);
  }
  function O() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (O = function() {
      return !!t10;
    })();
  }
  function S(t10, e10) {
    return (S = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function k(t10) {
    return (k = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function j(t10, e10, r10) {
    return (e10 = P(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function P(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != g(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != g(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == g(e10) ? e10 : e10 + "";
  }
  var x = (function(t10) {
    function e10(t11, r10) {
      var n2, o2, i2;
      if (!(this instanceof e10)) throw TypeError("Cannot call a class as a function");
      return o2 = e10, i2 = [t11], o2 = k(o2), j(n2 = (function(t12, e11) {
        if (e11 && ("object" == g(e11) || "function" == typeof e11)) return e11;
        if (void 0 !== e11) throw TypeError("Derived constructors may only return object or undefined");
        var r11 = t12;
        if (void 0 === r11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r11;
      })(this, O() ? Reflect.construct(o2, i2 || [], k(this).constructor) : o2.apply(this, i2)), "isNetworkError", void 0), j(n2, "cause", void 0), n2.cause = null == r10 ? void 0 : r10.cause, n2.cause && b(n2.cause, "isNetworkError") ? n2.isNetworkError = n2.cause.isNetworkError : n2.isNetworkError = false, n2;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return e10.prototype = Object.create(t10 && t10.prototype, { constructor: { value: e10, writable: true, configurable: true } }), Object.defineProperty(e10, "prototype", { writable: false }), t10 && S(e10, t10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
  })(w(Error)), E = r(96875);
  let T = Object.prototype.toString, F = (t10) => "[object Error]" === T.call(t10), _ = /* @__PURE__ */ new Set(["network error", "Failed to fetch", "NetworkError when attempting to fetch resource.", "The Internet connection appears to be offline.", "Network request failed", "fetch failed", "terminated", " A network error occurred.", "Network connection lost"]);
  class A extends Error {
    constructor(t10) {
      super(), t10 instanceof Error ? (this.originalError = t10, { message: t10 } = t10) : (this.originalError = Error(t10), this.originalError.stack = this.stack), this.name = "AbortError", this.message = t10;
    }
  }
  let C = (t10, e10, r10) => {
    let n2 = r10.retries - (e10 - 1);
    return t10.attemptNumber = e10, t10.retriesLeft = n2, t10;
  };
  async function U(t10, e10) {
    return new Promise((r10, n2) => {
      e10 = { ...e10 }, e10.onFailedAttempt ??= () => {
      }, e10.shouldRetry ??= () => true, e10.retries ??= 10;
      let o2 = E.operation(e10), i2 = () => {
        o2.stop(), n2(e10.signal?.reason);
      };
      e10.signal && !e10.signal.aborted && e10.signal.addEventListener("abort", i2, { once: true });
      let a2 = () => {
        e10.signal?.removeEventListener("abort", i2), o2.stop();
      };
      o2.attempt(async (i3) => {
        try {
          let e11 = await t10(i3);
          a2(), r10(e11);
        } catch (t11) {
          try {
            if (!(t11 instanceof Error)) throw TypeError(`Non-error was thrown: "${t11}". You should only throw errors.`);
            if (t11 instanceof A) throw t11.originalError;
            if (t11 instanceof TypeError && !(function(t12) {
              if (!(t12 && F(t12) && "TypeError" === t12.name && "string" == typeof t12.message)) return false;
              let { message: e11, stack: r11 } = t12;
              return "Load failed" === e11 ? void 0 === r11 || "__sentry_captured__" in t12 : !!e11.startsWith("error sending request for url") || _.has(e11);
            })(t11)) throw t11;
            if (C(t11, i3, e10), await e10.shouldRetry(t11) || (o2.stop(), n2(t11)), await e10.onFailedAttempt(t11), !o2.retry(t11)) throw o2.mainError();
          } catch (t12) {
            C(t12, i3, e10), a2(), n2(t12);
          }
        }
      });
    });
  }
  function M(t10) {
    return (M = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function R(t10) {
    var e10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (R = function(t11) {
      if (null === t11 || !(function(t12) {
        try {
          return -1 !== Function.toString.call(t12).indexOf("[native code]");
        } catch (e11) {
          return "function" == typeof t12;
        }
      })(t11)) return t11;
      if ("function" != typeof t11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e10) {
        if (e10.has(t11)) return e10.get(t11);
        e10.set(t11, r10);
      }
      function r10() {
        return (function(t12, e11, r11) {
          if (I()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e11);
          var o2 = new (t12.bind.apply(t12, n2))();
          return r11 && N(o2, r11.prototype), o2;
        })(t11, arguments, z(this).constructor);
      }
      return r10.prototype = Object.create(t11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), N(r10, t11);
    })(t10);
  }
  function I() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (I = function() {
      return !!t10;
    })();
  }
  function N(t10, e10) {
    return (N = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function z(t10) {
    return (z = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function W(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != M(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != M(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == M(e10) ? e10 : e10 + "";
  }
  var D = (function(t10) {
    function e10() {
      var t11, r10, n2, o2, i2, a2;
      if (!(this instanceof e10)) throw TypeError("Cannot call a class as a function");
      return n2 = ["Authorization required"], r10 = z(r10 = e10), o2 = t11 = (function(t12, e11) {
        if (e11 && ("object" == M(e11) || "function" == typeof e11)) return e11;
        if (void 0 !== e11) throw TypeError("Derived constructors may only return object or undefined");
        var r11 = t12;
        if (void 0 === r11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r11;
      })(this, I() ? Reflect.construct(r10, n2 || [], z(this).constructor) : r10.apply(this, n2)), a2 = void 0, (i2 = W(i2 = "isAuthError")) in o2 ? Object.defineProperty(o2, i2, { value: a2, enumerable: true, configurable: true, writable: true }) : o2[i2] = a2, t11.name = "AuthError", t11.isAuthError = true, t11;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return e10.prototype = Object.create(t10 && t10.prototype, { constructor: { value: e10, writable: true, configurable: true } }), Object.defineProperty(e10, "prototype", { writable: false }), t10 && N(e10, t10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
  })(R(Error));
  function L(t10) {
    return (L = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function q() {
    var t10 = Y(), e10 = t10.m(q), r10 = (Object.getPrototypeOf ? Object.getPrototypeOf(e10) : e10.__proto__).constructor;
    function n2(t11) {
      var e11 = "function" == typeof t11 && t11.constructor;
      return !!e11 && (e11 === r10 || "GeneratorFunction" === (e11.displayName || e11.name));
    }
    var o2 = { throw: 1, return: 2, break: 3, continue: 3 };
    function i2(t11) {
      var e11, r11;
      return function(n3) {
        e11 || (e11 = { stop: function() {
          return r11(n3.a, 2);
        }, catch: function() {
          return n3.v;
        }, abrupt: function(t12, e12) {
          return r11(n3.a, o2[t12], e12);
        }, delegateYield: function(t12, o3, i3) {
          return e11.resultName = o3, r11(n3.d, B(t12), i3);
        }, finish: function(t12) {
          return r11(n3.f, t12);
        } }, r11 = function(t12, r12, o3) {
          n3.p = e11.prev, n3.n = e11.next;
          try {
            return t12(r12, o3);
          } finally {
            e11.next = n3.n;
          }
        }), e11.resultName && (e11[e11.resultName] = n3.v, e11.resultName = void 0), e11.sent = n3.v, e11.next = n3.n;
        try {
          return t11.call(this, e11);
        } finally {
          n3.p = e11.prev, n3.n = e11.next;
        }
      };
    }
    return (q = function() {
      return { wrap: function(e11, r11, n3, o3) {
        return t10.w(i2(e11), r11, n3, o3 && o3.reverse());
      }, isGeneratorFunction: n2, mark: t10.m, awrap: function(t11, e11) {
        return new K(t11, e11);
      }, AsyncIterator: $, async: function(t11, e11, r11, o3, a2) {
        return (n2(e11) ? H : function(t12, e12, r12, n3, o4) {
          var i3 = H(t12, e12, r12, n3, o4);
          return i3.next().then(function(t13) {
            return t13.done ? t13.value : i3.next();
          });
        })(i2(t11), e11, r11, o3, a2);
      }, keys: G, values: B };
    })();
  }
  function B(t10) {
    if (null != t10) {
      var e10 = t10["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r10 = 0;
      if (e10) return e10.call(t10);
      if ("function" == typeof t10.next) return t10;
      if (!isNaN(t10.length)) return { next: function() {
        return t10 && r10 >= t10.length && (t10 = void 0), { value: t10 && t10[r10++], done: !t10 };
      } };
    }
    throw TypeError(L(t10) + " is not iterable");
  }
  function G(t10) {
    var e10 = Object(t10), r10 = [];
    for (var n2 in e10) r10.unshift(n2);
    return function t11() {
      for (; r10.length; ) if ((n2 = r10.pop()) in e10) return t11.value = n2, t11.done = false, t11;
      return t11.done = true, t11;
    };
  }
  function H(t10, e10, r10, n2, o2) {
    return new $(Y().w(t10, e10, r10, n2), o2 || Promise);
  }
  function $(t10, e10) {
    var r10;
    this.next || (X($.prototype), X($.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
      return this;
    })), X(this, "_invoke", function(n2, o2, i2) {
      function a2() {
        return new e10(function(r11, o3) {
          !(function r12(n3, o4, i3, a3) {
            try {
              var u2 = t10[n3](o4), s2 = u2.value;
              return s2 instanceof K ? e10.resolve(s2.v).then(function(t11) {
                r12("next", t11, i3, a3);
              }, function(t11) {
                r12("throw", t11, i3, a3);
              }) : e10.resolve(s2).then(function(t11) {
                u2.value = t11, i3(u2);
              }, function(t11) {
                return r12("throw", t11, i3, a3);
              });
            } catch (t11) {
              a3(t11);
            }
          })(n2, i2, r11, o3);
        });
      }
      return r10 = r10 ? r10.then(a2, a2) : a2();
    }, true);
  }
  function Y() {
    var t10, e10, r10 = "function" == typeof Symbol ? Symbol : {}, n2 = r10.iterator || "@@iterator", o2 = r10.toStringTag || "@@toStringTag";
    function i2(r11, n3, o3, i3) {
      var s3 = Object.create((n3 && n3.prototype instanceof u2 ? n3 : u2).prototype);
      return X(s3, "_invoke", (function(r12, n4, o4) {
        var i4, u3, s4, l3 = 0, c3 = o4 || [], f3 = false, p2 = { p: 0, n: 0, v: t10, a: h2, f: h2.bind(t10, 4), d: function(e11, r13) {
          return i4 = e11, u3 = 0, s4 = t10, p2.n = r13, a2;
        } };
        function h2(r13, n5) {
          for (u3 = r13, s4 = n5, e10 = 0; !f3 && l3 && !o5 && e10 < c3.length; e10++) {
            var o5, i5 = c3[e10], h3 = p2.p, d2 = i5[2];
            r13 > 3 ? (o5 = d2 === n5) && (s4 = i5[(u3 = i5[4]) ? 5 : (u3 = 3, 3)], i5[4] = i5[5] = t10) : i5[0] <= h3 && ((o5 = r13 < 2 && h3 < i5[1]) ? (u3 = 0, p2.v = n5, p2.n = i5[1]) : h3 < d2 && (o5 = r13 < 3 || i5[0] > n5 || n5 > d2) && (i5[4] = r13, i5[5] = n5, p2.n = d2, u3 = 0));
          }
          if (o5 || r13 > 1) return a2;
          throw f3 = true, n5;
        }
        return function(o5, c4, d2) {
          if (l3 > 1) throw TypeError("Generator is already running");
          for (f3 && 1 === c4 && h2(c4, d2), u3 = c4, s4 = d2; (e10 = u3 < 2 ? t10 : s4) || !f3; ) {
            i4 || (u3 ? u3 < 3 ? (u3 > 1 && (p2.n = -1), h2(u3, s4)) : p2.n = s4 : p2.v = s4);
            try {
              if (l3 = 2, i4) {
                if (u3 || (o5 = "next"), e10 = i4[o5]) {
                  if (!(e10 = e10.call(i4, s4))) throw TypeError("iterator result is not an object");
                  if (!e10.done) return e10;
                  s4 = e10.value, u3 < 2 && (u3 = 0);
                } else 1 === u3 && (e10 = i4.return) && e10.call(i4), u3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), u3 = 1);
                i4 = t10;
              } else if ((e10 = (f3 = p2.n < 0) ? s4 : r12.call(n4, p2)) !== a2) break;
            } catch (e11) {
              i4 = t10, u3 = 1, s4 = e11;
            } finally {
              l3 = 1;
            }
          }
          return { value: e10, done: f3 };
        };
      })(r11, o3, i3), true), s3;
    }
    var a2 = {};
    function u2() {
    }
    function s2() {
    }
    function l2() {
    }
    e10 = Object.getPrototypeOf;
    var c2 = l2.prototype = u2.prototype = Object.create([][n2] ? e10(e10([][n2]())) : (X(e10 = {}, n2, function() {
      return this;
    }), e10));
    function f2(t11) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t11, l2) : (t11.__proto__ = l2, X(t11, o2, "GeneratorFunction")), t11.prototype = Object.create(c2), t11;
    }
    return s2.prototype = l2, X(c2, "constructor", l2), X(l2, "constructor", s2), s2.displayName = "GeneratorFunction", X(l2, o2, "GeneratorFunction"), X(c2), X(c2, o2, "Generator"), X(c2, n2, function() {
      return this;
    }), X(c2, "toString", function() {
      return "[object Generator]";
    }), (Y = function() {
      return { w: i2, m: f2 };
    })();
  }
  function X(t10, e10, r10, n2) {
    var o2 = Object.defineProperty;
    try {
      o2({}, "", {});
    } catch (t11) {
      o2 = 0;
    }
    (X = function(t11, e11, r11, n3) {
      function i2(e12, r12) {
        X(t11, e12, function(t12) {
          return this._invoke(e12, r12, t12);
        });
      }
      e11 ? o2 ? o2(t11, e11, { value: r11, enumerable: !n3, configurable: !n3, writable: !n3 }) : t11[e11] = r11 : (i2("next", 0), i2("throw", 1), i2("return", 2));
    })(t10, e10, r10, n2);
  }
  function K(t10, e10) {
    this.v = t10, this.k = e10;
  }
  function V(t10, e10) {
    var r10 = Object.keys(t10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t10);
      e10 && (n2 = n2.filter(function(e11) {
        return Object.getOwnPropertyDescriptor(t10, e11).enumerable;
      })), r10.push.apply(r10, n2);
    }
    return r10;
  }
  function J(t10) {
    for (var e10 = 1; e10 < arguments.length; e10++) {
      var r10 = null != arguments[e10] ? arguments[e10] : {};
      e10 % 2 ? V(Object(r10), true).forEach(function(e11) {
        tp(t10, e11, r10[e11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t10, Object.getOwnPropertyDescriptors(r10)) : V(Object(r10)).forEach(function(e11) {
        Object.defineProperty(t10, e11, Object.getOwnPropertyDescriptor(r10, e11));
      });
    }
    return t10;
  }
  function Q(t10, e10, r10) {
    Z(t10, e10), e10.set(t10, r10);
  }
  function Z(t10, e10) {
    if (e10.has(t10)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function tt(t10, e10) {
    return t10.get(tr(t10, e10));
  }
  function te(t10, e10, r10) {
    return t10.set(tr(t10, e10), r10), r10;
  }
  function tr(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  function tn(t10, e10, r10, n2, o2, i2, a2) {
    try {
      var u2 = t10[i2](a2), s2 = u2.value;
    } catch (t11) {
      return void r10(t11);
    }
    u2.done ? e10(s2) : Promise.resolve(s2).then(n2, o2);
  }
  function to(t10) {
    return function() {
      var e10 = this, r10 = arguments;
      return new Promise(function(n2, o2) {
        var i2 = t10.apply(e10, r10);
        function a2(t11) {
          tn(i2, n2, o2, a2, u2, "next", t11);
        }
        function u2(t11) {
          tn(i2, n2, o2, a2, u2, "throw", t11);
        }
        a2(void 0);
      });
    };
  }
  function ti(t10, e10) {
    for (var r10 = 0; r10 < e10.length; r10++) {
      var n2 = e10[r10];
      n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t10, th(n2.key), n2);
    }
  }
  function ta(t10, e10, r10) {
    return e10 && ti(t10.prototype, e10), r10 && ti(t10, r10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  }
  function tu(t10, e10) {
    if (!(t10 instanceof e10)) throw TypeError("Cannot call a class as a function");
  }
  function ts(t10) {
    var e10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (ts = function(t11) {
      if (null === t11 || !(function(t12) {
        try {
          return -1 !== Function.toString.call(t12).indexOf("[native code]");
        } catch (e11) {
          return "function" == typeof t12;
        }
      })(t11)) return t11;
      if ("function" != typeof t11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== e10) {
        if (e10.has(t11)) return e10.get(t11);
        e10.set(t11, r10);
      }
      function r10() {
        return (function(t12, e11, r11) {
          if (tl()) return Reflect.construct.apply(null, arguments);
          var n2 = [null];
          n2.push.apply(n2, e11);
          var o2 = new (t12.bind.apply(t12, n2))();
          return r11 && tc(o2, r11.prototype), o2;
        })(t11, arguments, tf(this).constructor);
      }
      return r10.prototype = Object.create(t11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), tc(r10, t11);
    })(t10);
  }
  function tl() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (tl = function() {
      return !!t10;
    })();
  }
  function tc(t10, e10) {
    return (tc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function tf(t10) {
    return (tf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function tp(t10, e10, r10) {
    return (e10 = th(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function th(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != L(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != L(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == L(e10) ? e10 : e10 + "";
  }
  var td = (function(t10) {
    function e10(t11) {
      var r10, n2, o2, i2 = t11.statusCode, a2 = t11.message;
      return tu(this, e10), r10 = e10, n2 = [a2], r10 = tf(r10), tp(o2 = (function(t12, e11) {
        if (e11 && ("object" == L(e11) || "function" == typeof e11)) return e11;
        if (void 0 !== e11) throw TypeError("Derived constructors may only return object or undefined");
        var r11 = t12;
        if (void 0 === r11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r11;
      })(this, tl() ? Reflect.construct(r10, n2 || [], tf(this).constructor) : r10.apply(this, n2)), "statusCode", void 0), o2.name = "HttpError", o2.statusCode = i2, o2;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return e10.prototype = Object.create(t10 && t10.prototype, { constructor: { value: e10, writable: true, configurable: true } }), Object.defineProperty(e10, "prototype", { writable: false }), t10 && tc(e10, t10), ta(e10);
  })(ts(Error));
  function ty() {
    return (ty = to(q().mark(function t10(e10) {
      var r10, n2;
      return q().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            if (401 !== e10.status) {
              t11.next = 2;
              break;
            }
            throw new D();
          case 2:
            if (!e10.ok) {
              t11.next = 4;
              break;
            }
            return t11.abrupt("return", e10.json());
          case 4:
            return r10 = "Failed request with status: ".concat(e10.status, ". ").concat(e10.statusText), t11.prev = 5, t11.next = 8, e10.json();
          case 8:
            (n2 = t11.sent).message && (r10 = "".concat(r10, " message: ").concat(n2.message)), n2.requestId && (r10 = "".concat(r10, " request-Id: ").concat(n2.requestId)), t11.next = 16;
            break;
          case 13:
            throw t11.prev = 13, t11.t0 = t11.catch(5), Error(r10, { cause: t11.t0 });
          case 16:
            if (!(e10.status >= 400 && e10.status <= 499 && n2.message)) {
              t11.next = 18;
              break;
            }
            throw new l(n2.message);
          case 18:
            throw new td({ statusCode: e10.status, message: r10 });
          case 19:
          case "end":
            return t11.stop();
        }
      }, t10, null, [[5, 13]]);
    }))).apply(this, arguments);
  }
  var tv = /* @__PURE__ */ new WeakMap(), tm = /* @__PURE__ */ new WeakSet(), tb = /* @__PURE__ */ new WeakMap(), tg = (function() {
    var t10, e10, r10, n2, o2, i2;
    return ta(function t11(e11, r11) {
      var n3, o3 = this;
      tu(this, t11), Z(this, tm), tm.add(this), Q(this, tv, void 0), tp(this, "uppy", void 0), tp(this, "opts", void 0), Q(this, tb, (n3 = to(q().mark(function t12(e12) {
        var r12, n4, i3, a2, u2;
        return q().wrap(function(t13) {
          for (; ; ) switch (t13.prev = t13.next) {
            case 0:
              if (n4 = e12.file, i3 = e12.postBody, a2 = e12.signal, (null == (r12 = n4.remote) ? void 0 : r12.url) != null) {
                t13.next = 3;
                break;
              }
              throw Error("Cannot connect to an undefined URL");
            case 3:
              return t13.next = 5, o3.post(n4.remote.url, J(J({}, n4.remote.body), i3), { signal: a2 });
            case 5:
              return u2 = t13.sent, t13.abrupt("return", u2.token);
            case 7:
            case "end":
              return t13.stop();
          }
        }, t12);
      })), function(t12) {
        return n3.apply(this, arguments);
      })), this.uppy = e11, this.opts = r11, this.onReceiveResponse = this.onReceiveResponse.bind(this), te(tv, this, r11.companionHeaders);
    }, [{ key: "setCompanionHeaders", value: function(t11) {
      te(tv, this, t11);
    } }, { key: /* @__PURE__ */ Symbol.for("uppy test: getCompanionHeaders"), value: function() {
      return tt(tv, this);
    } }, { key: "hostname", get: function() {
      var t11 = this.uppy.getState().companion, e11 = this.opts.companionUrl;
      return (null != t11 && t11[e11] ? t11[e11] : e11).replace(/\/$/, "");
    } }, { key: "headers", value: (t10 = to(q().mark(function t11() {
      var e11, r11 = arguments;
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return e11 = J({ Accept: "application/json" }, r11.length > 0 && void 0 !== r11[0] && r11[0] ? void 0 : { "Content-Type": "application/json" }), t12.abrupt("return", J(J({}, e11), tt(tv, this)));
          case 3:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function() {
      return t10.apply(this, arguments);
    }) }, { key: "onReceiveResponse", value: function(t11) {
      var e11 = t11.headers, r11 = this.uppy.getState().companion || {}, n3 = this.opts.companionUrl;
      e11.has("i-am") && e11.get("i-am") !== r11[n3] && this.uppy.setState({ companion: J(J({}, r11), {}, tp({}, n3, e11.get("i-am"))) });
    } }, { key: "request", value: (e10 = to(q().mark(function t11(e11) {
      var r11, n3, o3, i3, a2, u2, s2, l2;
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return r11 = e11.path, o3 = void 0 === (n3 = e11.method) ? "GET" : n3, i3 = e11.data, a2 = e11.skipPostResponse, u2 = e11.signal, t12.prev = 1, t12.next = 4, this.headers(!i3);
          case 4:
            return s2 = t12.sent, t12.next = 7, (function() {
              return fetch.apply(void 0, arguments).catch(function(t13) {
                if ("AbortError" === t13.name) throw t13;
                throw new m(t13);
              });
            })(tr(tm, this, tw).call(this, r11), { method: o3, signal: u2, headers: s2, credentials: this.opts.companionCookiesRule || "same-origin", body: i3 ? JSON.stringify(i3) : null });
          case 7:
            return l2 = t12.sent, a2 || this.onReceiveResponse(l2), t12.next = 11, (function(t13) {
              return ty.apply(this, arguments);
            })(l2);
          case 11:
            return t12.abrupt("return", t12.sent);
          case 14:
            if (t12.prev = 14, t12.t0 = t12.catch(1), !(t12.t0.isAuthError || "UserFacingApiError" === t12.t0.name || "AbortError" === t12.t0.name)) {
              t12.next = 18;
              break;
            }
            throw t12.t0;
          case 18:
            throw new x("Could not ".concat(o3, " ").concat(tr(tm, this, tw).call(this, r11)), { cause: t12.t0 });
          case 19:
          case "end":
            return t12.stop();
        }
      }, t11, this, [[1, 14]]);
    })), function(t11) {
      return e10.apply(this, arguments);
    }) }, { key: "get", value: (r10 = to(q().mark(function t11(e11, r11) {
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return t12.abrupt("return", this.request(J(J({}, r11), {}, { path: e11 })));
          case 1:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, e11) {
      return r10.apply(this, arguments);
    }) }, { key: "post", value: (n2 = to(q().mark(function t11(e11, r11, n3) {
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return t12.abrupt("return", this.request(J(J({}, n3), {}, { path: e11, method: "POST", data: r11 })));
          case 1:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, e11, r11) {
      return n2.apply(this, arguments);
    }) }, { key: "delete", value: (o2 = to(q().mark(function t11(e11, r11, n3) {
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return t12.abrupt("return", this.request(J(J({}, n3), {}, { path: e11, method: "DELETE", data: r11 })));
          case 1:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, e11, r11) {
      return o2.apply(this, arguments);
    }) }, { key: "uploadRemoteFile", value: (i2 = to(q().mark(function t11(e11, r11, n3) {
      var o3, i3, a2, u2 = this;
      return q().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return t12.prev = 0, i3 = (o3 = n3 || {}).signal, a2 = o3.getQueue, t12.next = 4, U(to(q().mark(function t13() {
              var n4, o4, s2, l2;
              return q().wrap(function(t14) {
                for (; ; ) switch (t14.prev = t14.next) {
                  case 0:
                    if (null == (o4 = null == (n4 = u2.uppy.getFile(e11.id)) ? void 0 : n4.serverToken)) {
                      t14.next = 4;
                      break;
                    }
                    return u2.uppy.log("Connecting to exiting websocket ".concat(o4)), t14.abrupt("return", tr(tm, u2, tO).call(u2, { file: e11, queue: a2(), signal: i3 }));
                  case 4:
                    return s2 = a2().wrapPromiseFunction(to(q().mark(function t15() {
                      var e12, r12, n5, o5, i4, a3 = arguments;
                      return q().wrap(function(t16) {
                        for (; ; ) switch (t16.prev = t16.next) {
                          case 0:
                            for (t16.prev = 0, n5 = Array(r12 = a3.length), o5 = 0; o5 < r12; o5++) n5[o5] = a3[o5];
                            return t16.next = 4, (e12 = tt(tb, u2)).call.apply(e12, [u2].concat(n5));
                          case 4:
                            return t16.abrupt("return", t16.sent);
                          case 7:
                            if (t16.prev = 7, t16.t0 = t16.catch(0), !t16.t0.isAuthError) {
                              t16.next = 11;
                              break;
                            }
                            throw new A(t16.t0);
                          case 11:
                            if (null != t16.t0.cause) {
                              t16.next = 13;
                              break;
                            }
                            throw t16.t0;
                          case 13:
                            if (!("HttpError" === (i4 = t16.t0.cause).name && !([408, 409, 429, 418, 423].includes(i4.statusCode) || i4.statusCode >= 500 && i4.statusCode <= 599 && ![501, 505].includes(i4.statusCode)))) {
                              t16.next = 17;
                              break;
                            }
                            throw new A(i4);
                          case 17:
                            throw i4;
                          case 18:
                          case "end":
                            return t16.stop();
                        }
                      }, t15, null, [[0, 7]]);
                    })), { priority: -1 }), t14.next = 7, s2({ file: e11, postBody: r11, signal: i3 }).abortOn(i3);
                  case 7:
                    if (l2 = t14.sent, u2.uppy.getFile(e11.id)) {
                      t14.next = 10;
                      break;
                    }
                    return t14.abrupt("return", void 0);
                  case 10:
                    return u2.uppy.setFileState(e11.id, { serverToken: l2 }), t14.abrupt("return", tr(tm, u2, tO).call(u2, { file: u2.uppy.getFile(e11.id), queue: a2(), signal: i3 }));
                  case 12:
                  case "end":
                    return t14.stop();
                }
              }, t13);
            })), { retries: 10, signal: i3, onFailedAttempt: function(t13) {
              return u2.uppy.log("Retrying upload due to: ".concat(t13.message), "warning");
            } });
          case 4:
            return t12.abrupt("return", t12.sent);
          case 7:
            if (t12.prev = 7, t12.t0 = t12.catch(0), "AbortError" !== t12.t0.name) {
              t12.next = 11;
              break;
            }
            return t12.abrupt("return", void 0);
          case 11:
            throw this.uppy.emit("upload-error", e11, t12.t0), t12.t0;
          case 13:
          case "end":
            return t12.stop();
        }
      }, t11, this, [[0, 7]]);
    })), function(t11, e11, r11) {
      return i2.apply(this, arguments);
    }) }]);
  })();
  function tw(t10) {
    return /^(https?:|)\/\//.test(t10) ? t10 : "".concat(this.hostname, "/").concat(t10);
  }
  function tO(t10) {
    return tS.apply(this, arguments);
  }
  function tS() {
    return (tS = to(q().mark(function t10(e10) {
      var r10, n2, o2, i2, a2, u2, s2 = this;
      return q().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return r10 = e10.file, n2 = e10.queue, o2 = e10.signal, a2 = this.uppy.getState().capabilities, t11.prev = 2, t11.next = 5, new Promise(function(t12, e11) {
              var u3, l2, c2, f2 = r10.serverToken, p2 = (function(t13) {
                var e12, r11 = null == (e12 = /^(?:https?:\/\/|\/\/)?(?:[^@\n]+@)?([^\n]+)/i.exec(t13)) ? void 0 : e12[1], n3 = /^http:\/\//i.test(t13) ? "ws" : "wss";
                return "".concat(n3, "://").concat(r11);
              })(r10.remote.companionUrl), h2 = r10.isPaused, d2 = function(t13, e12) {
                if (null == u3 || u3.readyState !== u3.OPEN) {
                  var n3;
                  s2.uppy.log('Cannot send "'.concat(t13, '" to socket ').concat(r10.id, " because the socket state was ").concat(String(null == (n3 = u3) ? void 0 : n3.readyState)), "warning");
                  return;
                }
                u3.send(JSON.stringify({ action: t13, payload: null != e12 ? e12 : {} }));
              };
              function y2() {
                a2.resumableUploads && (h2 ? d2("pause") : d2("resume"));
              }
              var v2 = (function() {
                var o3 = to(q().mark(function o4() {
                  var i3, a3;
                  return q().wrap(function(o5) {
                    for (; ; ) switch (o5.prev = o5.next) {
                      case 0:
                        return a3 = function() {
                          clearTimeout(c2), h2 || (c2 = setTimeout(function() {
                            return i3(Error("Timeout waiting for message from Companion socket"));
                          }, 3e5));
                        }, l2 && l2.abort(), l2 = new AbortController(), i3 = function(t13) {
                          var n3, o6;
                          s2.uppy.setFileState(r10.id, { serverToken: null }), null == (n3 = l2) || null == (o6 = n3.abort) || o6.call(n3), e11(t13);
                        }, o5.prev = 4, o5.next = 7, n2.wrapPromiseFunction(to(q().mark(function e12() {
                          var n3;
                          return q().wrap(function(e13) {
                            for (; ; ) switch (e13.prev = e13.next) {
                              case 0:
                                return n3 = (function() {
                                  var e14 = to(q().mark(function e15() {
                                    return q().wrap(function(e16) {
                                      for (; ; ) switch (e16.prev = e16.next) {
                                        case 0:
                                          return e16.abrupt("return", new Promise(function(e17, n4) {
                                            u3 = new WebSocket("".concat(p2, "/api/").concat(f2)), a3(), u3.addEventListener("close", function() {
                                              u3 = void 0, n4(Error("Socket closed unexpectedly"));
                                            }), u3.addEventListener("error", function(t13) {
                                              var e18;
                                              s2.uppy.log("Companion socket error ".concat(JSON.stringify(t13), ", closing socket"), "warning"), null == (e18 = u3) || e18.close();
                                            }), u3.addEventListener("open", function() {
                                              y2();
                                            }), u3.addEventListener("message", function(e18) {
                                              a3();
                                              try {
                                                var n5 = JSON.parse(e18.data), o7 = n5.action, u4 = n5.payload;
                                                switch (o7) {
                                                  case "progress":
                                                    !(function(t13, e19, r11) {
                                                      var n6, o8 = e19.progress, i4 = e19.bytesUploaded, a4 = e19.bytesTotal;
                                                      o8 && (t13.uppy.log("Upload progress: ".concat(o8)), t13.uppy.emit("upload-progress", r11, { uploadStarted: null != (n6 = r11.progress.uploadStarted) ? n6 : 0, bytesUploaded: i4, bytesTotal: a4 }));
                                                    })(s2, u4, s2.uppy.getFile(r10.id));
                                                    break;
                                                  case "success":
                                                    var c3, f3, p3, h3, d3, y3 = null == (c3 = u4.response) ? void 0 : c3.responseText;
                                                    s2.uppy.emit("upload-success", s2.uppy.getFile(r10.id), { uploadURL: u4.url, status: null != (f3 = null == (p3 = u4.response) ? void 0 : p3.status) ? f3 : 200, body: y3 ? JSON.parse(y3) : void 0 }), null == (h3 = l2) || null == (d3 = h3.abort) || d3.call(h3), t12();
                                                    break;
                                                  case "error":
                                                    var v3 = u4.error.message;
                                                    throw Object.assign(Error(v3), { cause: u4.error });
                                                  default:
                                                    s2.uppy.log("Companion socket unknown action ".concat(o7), "warning");
                                                }
                                              } catch (t13) {
                                                i3(t13);
                                              }
                                            });
                                            var o6 = function() {
                                              s2.uppy.log("Closing socket ".concat(r10.id)), clearTimeout(c2), u3 && u3.close(), u3 = void 0;
                                            };
                                            l2.signal.addEventListener("abort", function() {
                                              o6();
                                            });
                                          }));
                                        case 1:
                                        case "end":
                                          return e16.stop();
                                      }
                                    }, e15);
                                  }));
                                  return function() {
                                    return e14.apply(this, arguments);
                                  };
                                })(), e13.next = 3, U(n3, { retries: 10, signal: l2.signal, onFailedAttempt: function() {
                                  l2.signal.aborted || s2.uppy.log("Retrying websocket ".concat(r10.id));
                                } });
                              case 3:
                              case "end":
                                return e13.stop();
                            }
                          }, e12);
                        })))().abortOn(l2.signal);
                      case 7:
                        o5.next = 14;
                        break;
                      case 9:
                        if (o5.prev = 9, o5.t0 = o5.catch(4), !l2.signal.aborted) {
                          o5.next = 13;
                          break;
                        }
                        return o5.abrupt("return");
                      case 13:
                        i3(o5.t0);
                      case 14:
                      case "end":
                        return o5.stop();
                    }
                  }, o4, null, [[4, 9]]);
                }));
                return function() {
                  return o3.apply(this, arguments);
                };
              })(), m2 = function(t13) {
                a2.resumableUploads && (h2 = t13, u3 && y2());
              }, b2 = function(e12) {
                var n3, o3;
                a2.individualCancellation && e12.id === r10.id && (d2("cancel"), null == (n3 = l2) || null == (o3 = n3.abort) || o3.call(n3), s2.uppy.log("upload ".concat(r10.id, " was removed")), t12());
              }, g2 = function() {
                var e12, n3;
                d2("cancel"), null == (e12 = l2) || null == (n3 = e12.abort) || n3.call(e12), s2.uppy.log("upload ".concat(r10.id, " was canceled")), t12();
              }, w2 = function(t13, e12) {
                (null == t13 ? void 0 : t13.id) === r10.id && m2(e12);
              }, O2 = function() {
                return m2(true);
              }, S2 = function() {
                return m2(false);
              };
              s2.uppy.on("file-removed", b2), s2.uppy.on("cancel-all", g2), s2.uppy.on("upload-pause", w2), s2.uppy.on("pause-all", O2), s2.uppy.on("resume-all", S2), i2 = function() {
                s2.uppy.off("file-removed", b2), s2.uppy.off("cancel-all", g2), s2.uppy.off("upload-pause", w2), s2.uppy.off("pause-all", O2), s2.uppy.off("resume-all", S2);
              }, o2.addEventListener("abort", function() {
                var t13;
                null == (t13 = l2) || t13.abort();
              }), v2();
            });
          case 5:
            return t11.abrupt("return", t11.sent);
          case 6:
            return t11.prev = 6, null == (u2 = i2) || u2(), t11.finish(6);
          case 9:
          case "end":
            return t11.stop();
        }
      }, t10, this, [[2, , 6, 9]]);
    }))).apply(this, arguments);
  }
  tp(tg, "VERSION", "5.0.1");
  var tk = r(9298);
  function tj(t10) {
    return (tj = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function tP(t10, e10) {
    var r10 = Object.keys(t10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t10);
      e10 && (n2 = n2.filter(function(e11) {
        return Object.getOwnPropertyDescriptor(t10, e11).enumerable;
      })), r10.push.apply(r10, n2);
    }
    return r10;
  }
  function tx(t10) {
    for (var e10 = 1; e10 < arguments.length; e10++) {
      var r10 = null != arguments[e10] ? arguments[e10] : {};
      e10 % 2 ? tP(Object(r10), true).forEach(function(e11) {
        tE(t10, e11, r10[e11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t10, Object.getOwnPropertyDescriptors(r10)) : tP(Object(r10)).forEach(function(e11) {
        Object.defineProperty(t10, e11, Object.getOwnPropertyDescriptor(r10, e11));
      });
    }
    return t10;
  }
  function tE(t10, e10, r10) {
    return (e10 = tT(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function tT(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != tj(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != tj(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == tj(e10) ? e10 : e10 + "";
  }
  var tF = (function() {
    var t10, e10;
    return t10 = function t11(e11, r10) {
      if (!(this instanceof t11)) throw TypeError("Cannot call a class as a function");
      tE(this, "uppy", void 0), tE(this, "opts", void 0), tE(this, "id", void 0), tE(this, "defaultLocale", void 0), tE(this, "i18n", void 0), tE(this, "i18nArray", void 0), tE(this, "type", void 0), tE(this, "VERSION", void 0), this.uppy = e11, this.opts = null != r10 ? r10 : {};
    }, e10 = [{ key: "getPluginState", value: function() {
      var t11 = this.uppy.getState().plugins;
      return (null == t11 ? void 0 : t11[this.id]) || {};
    } }, { key: "setPluginState", value: function(t11) {
      var e11 = this.uppy.getState().plugins;
      this.uppy.setState({ plugins: tx(tx({}, e11), {}, tE({}, this.id, tx(tx({}, e11[this.id]), t11))) });
    } }, { key: "setOptions", value: function(t11) {
      this.opts = tx(tx({}, this.opts), t11), this.setPluginState(void 0), this.i18nInit();
    } }, { key: "i18nInit", value: function() {
      var t11 = new tk.A([this.defaultLocale, this.uppy.locale, this.opts.locale]);
      this.i18n = t11.translate.bind(t11), this.i18nArray = t11.translateArray.bind(t11), this.setPluginState(void 0);
    } }, { key: "addTarget", value: function(t11) {
      throw Error("Extend the addTarget method to add your plugin to another plugin's target");
    } }, { key: "install", value: function() {
    } }, { key: "uninstall", value: function() {
    } }, { key: "update", value: function(t11) {
    } }, { key: "afterUpdate", value: function() {
    } }], (function(t11, e11) {
      for (var r10 = 0; r10 < e11.length; r10++) {
        var n2 = e11[r10];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t11, tT(n2.key), n2);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function t_(t10) {
    return (t_ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function tA(t10, e10) {
    if (t10) {
      if ("string" == typeof t10) return tC(t10, e10);
      var r10 = {}.toString.call(t10).slice(8, -1);
      return "Object" === r10 && t10.constructor && (r10 = t10.constructor.name), "Map" === r10 || "Set" === r10 ? Array.from(t10) : "Arguments" === r10 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r10) ? tC(t10, e10) : void 0;
    }
  }
  function tC(t10, e10) {
    (null == e10 || e10 > t10.length) && (e10 = t10.length);
    for (var r10 = 0, n2 = Array(e10); r10 < e10; r10++) n2[r10] = t10[r10];
    return n2;
  }
  function tU(t10, e10, r10) {
    (function(t11, e11) {
      if (e11.has(t11)) throw TypeError("Cannot initialize the same private elements twice on an object");
    })(t10, e10), e10.set(t10, r10);
  }
  function tM(t10, e10) {
    return t10.get(tR(t10, e10));
  }
  function tR(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  var tI = /* @__PURE__ */ new WeakMap(), tN = /* @__PURE__ */ new WeakMap(), tz = (function() {
    var t10, e10;
    return t10 = function t11(e11) {
      if (!(this instanceof t11)) throw TypeError("Cannot call a class as a function");
      tU(this, tI, void 0), tU(this, tN, []), tI.set(tR(tI, this), e11);
    }, e10 = [{ key: "on", value: function(t11, e11) {
      return tM(tN, this).push([t11, e11]), tM(tI, this).on(t11, e11);
    } }, { key: "remove", value: function() {
      var t11, e11 = (function(t12, e12) {
        var r11 = "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
        if (!r11) {
          if (Array.isArray(t12) || (r11 = tA(t12))) {
            r11 && (t12 = r11);
            var n3 = 0, o3 = function() {
            };
            return { s: o3, n: function() {
              return n3 >= t12.length ? { done: true } : { done: false, value: t12[n3++] };
            }, e: function(t13) {
              throw t13;
            }, f: o3 };
          }
          throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }
        var i3, a2 = true, u2 = false;
        return { s: function() {
          r11 = r11.call(t12);
        }, n: function() {
          var t13 = r11.next();
          return a2 = t13.done, t13;
        }, e: function(t13) {
          u2 = true, i3 = t13;
        }, f: function() {
          try {
            a2 || null == r11.return || r11.return();
          } finally {
            if (u2) throw i3;
          }
        } };
      })(tM(tN, this).splice(0));
      try {
        for (e11.s(); !(t11 = e11.n()).done; ) {
          var r10, n2 = (r10 = t11.value, (function(t12) {
            if (Array.isArray(t12)) return t12;
          })(r10) || (function(t12, e12) {
            var r11 = null == t12 ? null : "undefined" != typeof Symbol && t12[Symbol.iterator] || t12["@@iterator"];
            if (null != r11) {
              var n3, o3, i3, a2, u2 = [], s2 = true, l2 = false;
              try {
                i3 = (r11 = r11.call(t12)).next, false;
                for (; !(s2 = (n3 = i3.call(r11)).done) && (u2.push(n3.value), u2.length !== e12); s2 = true) ;
              } catch (t13) {
                l2 = true, o3 = t13;
              } finally {
                try {
                  if (!s2 && null != r11.return && (a2 = r11.return(), Object(a2) !== a2)) return;
                } finally {
                  if (l2) throw o3;
                }
              }
              return u2;
            }
          })(r10, 2) || tA(r10, 2) || (function() {
            throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })()), o2 = n2[0], i2 = n2[1];
          tM(tI, this).off(o2, i2);
        }
      } catch (t12) {
        e11.e(t12);
      } finally {
        e11.f();
      }
    } }, { key: "onFilePause", value: function(t11, e11) {
      this.on("upload-pause", function(r10, n2) {
        t11 === (null == r10 ? void 0 : r10.id) && e11(n2);
      });
    } }, { key: "onFileRemove", value: function(t11, e11) {
      this.on("file-removed", function(r10) {
        t11 === r10.id && e11(r10.id);
      });
    } }, { key: "onPause", value: function(t11, e11) {
      this.on("upload-pause", function(r10, n2) {
        t11 === (null == r10 ? void 0 : r10.id) && e11(n2);
      });
    } }, { key: "onRetry", value: function(t11, e11) {
      this.on("upload-retry", function(r10) {
        t11 === (null == r10 ? void 0 : r10.id) && e11();
      });
    } }, { key: "onRetryAll", value: function(t11, e11) {
      var r10 = this;
      this.on("retry-all", function() {
        tM(tI, r10).getFile(t11) && e11();
      });
    } }, { key: "onPauseAll", value: function(t11, e11) {
      var r10 = this;
      this.on("pause-all", function() {
        tM(tI, r10).getFile(t11) && e11();
      });
    } }, { key: "onCancelAll", value: function(t11, e11) {
      var r10 = this;
      this.on("cancel-all", function() {
        tM(tI, r10).getFile(t11) && e11.apply(void 0, arguments);
      });
    } }, { key: "onResumeAll", value: function(t11, e11) {
      var r10 = this;
      this.on("resume-all", function() {
        tM(tI, r10).getFile(t11) && e11();
      });
    } }], (function(t11, e11) {
      for (var r10 = 0; r10 < e11.length; r10++) {
        var n2 = e11[r10];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t11, (function(t12) {
          var e12 = (function(t13, e13) {
            if ("object" != t_(t13) || !t13) return t13;
            var r11 = t13[Symbol.toPrimitive];
            if (void 0 !== r11) {
              var n3 = r11.call(t13, e13 || "default");
              if ("object" != t_(n3)) return n3;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === e13 ? String : Number)(t13);
          })(t12, "string");
          return "symbol" == t_(e12) ? e12 : e12 + "";
        })(n2.key), n2);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function tW(t10) {
    return (tW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function tD(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != tW(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != tW(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == tW(e10) ? e10 : e10 + "";
  }
  function tL(t10, e10, r10) {
    tq(t10, e10), e10.set(t10, r10);
  }
  function tq(t10, e10) {
    if (e10.has(t10)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function tB(t10, e10, r10) {
    return t10.set(tH(t10, e10), r10), r10;
  }
  function tG(t10, e10) {
    return t10.get(tH(t10, e10));
  }
  function tH(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  function t$(t10) {
    var e10 = this;
    if (null != t10) {
      var r10, n2 = function() {
        return e10.abort(t10.reason);
      };
      t10.addEventListener("abort", n2, { once: true });
      var o2 = function() {
        t10.removeEventListener("abort", n2);
      };
      null == (r10 = this.then) || r10.call(this, o2, o2);
    }
    return this;
  }
  var tY = /* @__PURE__ */ new WeakMap(), tX = /* @__PURE__ */ new WeakMap(), tK = /* @__PURE__ */ new WeakMap(), tV = /* @__PURE__ */ new WeakMap(), tJ = /* @__PURE__ */ new WeakMap(), tQ = /* @__PURE__ */ new WeakMap(), tZ = /* @__PURE__ */ new WeakMap(), t0 = /* @__PURE__ */ new WeakSet(), t1 = /* @__PURE__ */ new WeakMap(), t3 = /* @__PURE__ */ new WeakMap(), t2 = (function() {
    var t10, e10;
    return t10 = function t11(e11) {
      var r10, n2, o2 = this;
      if (!(this instanceof t11)) throw TypeError("Cannot call a class as a function");
      tq(this, t0), t0.add(this), tL(this, tY, 0), tL(this, tX, []), tL(this, tK, false), tL(this, tV, void 0), tL(this, tJ, 1), tL(this, tQ, void 0), tL(this, tZ, void 0), n2 = void 0, (r10 = tD(r10 = "limit")) in this ? Object.defineProperty(this, r10, { value: n2, enumerable: true, configurable: true, writable: true }) : this[r10] = n2, tL(this, t1, function() {
        return o2.resume();
      }), tL(this, t3, function() {
        if (tG(tK, o2)) return void tB(tZ, o2, setTimeout(tG(t3, o2), 0));
        tB(tJ, o2, o2.limit), o2.limit = Math.ceil((tG(tQ, o2) + tG(tJ, o2)) / 2);
        for (var t12 = tG(tJ, o2); t12 <= o2.limit; t12++) tH(t0, o2, t8).call(o2);
        tG(tQ, o2) - tG(tJ, o2) > 3 ? tB(tZ, o2, setTimeout(tG(t3, o2), 2e3)) : tB(tJ, o2, Math.floor(tG(tJ, o2) / 2));
      }), "number" != typeof e11 || 0 === e11 ? this.limit = 1 / 0 : this.limit = e11;
    }, e10 = [{ key: "run", value: function(t11, e11) {
      return !tG(tK, this) && tG(tY, this) < this.limit ? tH(t0, this, t4).call(this, t11) : tH(t0, this, t7).call(this, t11, e11);
    } }, { key: "wrapSyncFunction", value: function(t11, e11) {
      var r10 = this;
      return function() {
        for (var n2 = arguments.length, o2 = Array(n2), i2 = 0; i2 < n2; i2++) o2[i2] = arguments[i2];
        var a2 = r10.run(function() {
          return t11.apply(void 0, o2), queueMicrotask(function() {
            return a2.done();
          }), function() {
          };
        }, e11);
        return { abortOn: t$, abort: function() {
          a2.abort();
        } };
      };
    } }, { key: "wrapPromiseFunction", value: function(t11, e11) {
      var r10 = this;
      return function() {
        for (var n2, o2 = arguments.length, i2 = Array(o2), a2 = 0; a2 < o2; a2++) i2[a2] = arguments[a2];
        var u2 = new Promise(function(o3, a3) {
          n2 = r10.run(function() {
            var e12, r11;
            try {
              r11 = Promise.resolve(t11.apply(void 0, i2));
            } catch (t12) {
              r11 = Promise.reject(t12);
            }
            return r11.then(function(t12) {
              e12 ? a3(e12) : (n2.done(), o3(t12));
            }, function(t12) {
              e12 ? a3(e12) : (n2.done(), a3(t12));
            }), function(t12) {
              e12 = Error("Cancelled", { cause: t12 });
            };
          }, e11);
        });
        return u2.abort = function(t12) {
          n2.abort(t12);
        }, u2.abortOn = t$, u2;
      };
    } }, { key: "resume", value: function() {
      tB(tK, this, false), clearTimeout(tG(tV, this));
      for (var t11 = 0; t11 < this.limit; t11++) tH(t0, this, t8).call(this);
    } }, { key: "pause", value: function() {
      var t11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      tB(tK, this, true), clearTimeout(tG(tV, this)), null != t11 && tB(tV, this, setTimeout(tG(t1, this), t11));
    } }, { key: "rateLimit", value: function(t11) {
      clearTimeout(tG(tZ, this)), this.pause(t11), this.limit > 1 && Number.isFinite(this.limit) && (tB(tQ, this, this.limit - 1), this.limit = tG(tJ, this), tB(tZ, this, setTimeout(tG(t3, this), t11)));
    } }, { key: "isPaused", get: function() {
      return tG(tK, this);
    } }], (function(t11, e11) {
      for (var r10 = 0; r10 < e11.length; r10++) {
        var n2 = e11[r10];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t11, tD(n2.key), n2);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function t4(t10) {
    var e10, r10 = this;
    tB(tY, this, tG(tY, this) + 1);
    var n2 = false;
    try {
      e10 = t10();
    } catch (t11) {
      throw tB(tY, this, tG(tY, this) - 1), t11;
    }
    return { abort: function(t11) {
      var o2;
      n2 || (n2 = true, tB(tY, r10, tG(tY, r10) - 1), null == (o2 = e10) || o2(t11), tH(t0, r10, t8).call(r10));
    }, done: function() {
      n2 || (n2 = true, tB(tY, r10, tG(tY, r10) - 1), tH(t0, r10, t8).call(r10));
    } };
  }
  function t8() {
    var t10 = this;
    queueMicrotask(function() {
      return tH(t0, t10, t5).call(t10);
    });
  }
  function t5() {
    if (!(tG(tK, this) || tG(tY, this) >= this.limit) && 0 !== tG(tX, this).length) {
      var t10 = tG(tX, this).shift();
      if (null == t10) throw Error("Invariant violation: next is null");
      var e10 = tH(t0, this, t4).call(this, t10.fn);
      t10.abort = e10.abort, t10.done = e10.done;
    }
  }
  function t7(t10, e10) {
    var r10 = this, n2 = { fn: t10, priority: (null == e10 ? void 0 : e10.priority) || 0, abort: function() {
      tH(t0, r10, t6).call(r10, n2);
    }, done: function() {
      throw Error("Cannot mark a queued request as done: this indicates a bug");
    } }, o2 = tG(tX, this).findIndex(function(t11) {
      return n2.priority > t11.priority;
    });
    return -1 === o2 ? tG(tX, this).push(n2) : tG(tX, this).splice(o2, 0, n2), n2;
  }
  function t6(t10) {
    var e10 = tG(tX, this).indexOf(t10);
    -1 !== e10 && tG(tX, this).splice(e10, 1);
  }
  function t9(t10, e10) {
    return true === t10 ? Object.keys(e10) : Array.isArray(t10) ? t10 : [];
  }
  /* @__PURE__ */ Symbol("__queue");
  var et = globalThis.AbortController;
  globalThis.AbortSignal;
  var ee = function() {
    var t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "Aborted", e10 = arguments.length > 1 ? arguments[1] : void 0, r10 = new DOMException(t10, "AbortError");
    return null != e10 && b(e10, "cause") && Object.defineProperty(r10, "cause", { __proto__: null, configurable: true, writable: true, value: e10.cause }), r10;
  };
  function er(t10) {
    return (er = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function en() {
    var t10 = es(), e10 = t10.m(en), r10 = (Object.getPrototypeOf ? Object.getPrototypeOf(e10) : e10.__proto__).constructor;
    function n2(t11) {
      var e11 = "function" == typeof t11 && t11.constructor;
      return !!e11 && (e11 === r10 || "GeneratorFunction" === (e11.displayName || e11.name));
    }
    var o2 = { throw: 1, return: 2, break: 3, continue: 3 };
    function i2(t11) {
      var e11, r11;
      return function(n3) {
        e11 || (e11 = { stop: function() {
          return r11(n3.a, 2);
        }, catch: function() {
          return n3.v;
        }, abrupt: function(t12, e12) {
          return r11(n3.a, o2[t12], e12);
        }, delegateYield: function(t12, o3, i3) {
          return e11.resultName = o3, r11(n3.d, eo(t12), i3);
        }, finish: function(t12) {
          return r11(n3.f, t12);
        } }, r11 = function(t12, r12, o3) {
          n3.p = e11.prev, n3.n = e11.next;
          try {
            return t12(r12, o3);
          } finally {
            e11.next = n3.n;
          }
        }), e11.resultName && (e11[e11.resultName] = n3.v, e11.resultName = void 0), e11.sent = n3.v, e11.next = n3.n;
        try {
          return t11.call(this, e11);
        } finally {
          n3.p = e11.prev, n3.n = e11.next;
        }
      };
    }
    return (en = function() {
      return { wrap: function(e11, r11, n3, o3) {
        return t10.w(i2(e11), r11, n3, o3 && o3.reverse());
      }, isGeneratorFunction: n2, mark: t10.m, awrap: function(t11, e11) {
        return new ec(t11, e11);
      }, AsyncIterator: eu, async: function(t11, e11, r11, o3, a2) {
        return (n2(e11) ? ea : function(t12, e12, r12, n3, o4) {
          var i3 = ea(t12, e12, r12, n3, o4);
          return i3.next().then(function(t13) {
            return t13.done ? t13.value : i3.next();
          });
        })(i2(t11), e11, r11, o3, a2);
      }, keys: ei, values: eo };
    })();
  }
  function eo(t10) {
    if (null != t10) {
      var e10 = t10["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r10 = 0;
      if (e10) return e10.call(t10);
      if ("function" == typeof t10.next) return t10;
      if (!isNaN(t10.length)) return { next: function() {
        return t10 && r10 >= t10.length && (t10 = void 0), { value: t10 && t10[r10++], done: !t10 };
      } };
    }
    throw TypeError(er(t10) + " is not iterable");
  }
  function ei(t10) {
    var e10 = Object(t10), r10 = [];
    for (var n2 in e10) r10.unshift(n2);
    return function t11() {
      for (; r10.length; ) if ((n2 = r10.pop()) in e10) return t11.value = n2, t11.done = false, t11;
      return t11.done = true, t11;
    };
  }
  function ea(t10, e10, r10, n2, o2) {
    return new eu(es().w(t10, e10, r10, n2), o2 || Promise);
  }
  function eu(t10, e10) {
    var r10;
    this.next || (el(eu.prototype), el(eu.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
      return this;
    })), el(this, "_invoke", function(n2, o2, i2) {
      function a2() {
        return new e10(function(r11, o3) {
          !(function r12(n3, o4, i3, a3) {
            try {
              var u2 = t10[n3](o4), s2 = u2.value;
              return s2 instanceof ec ? e10.resolve(s2.v).then(function(t11) {
                r12("next", t11, i3, a3);
              }, function(t11) {
                r12("throw", t11, i3, a3);
              }) : e10.resolve(s2).then(function(t11) {
                u2.value = t11, i3(u2);
              }, function(t11) {
                return r12("throw", t11, i3, a3);
              });
            } catch (t11) {
              a3(t11);
            }
          })(n2, i2, r11, o3);
        });
      }
      return r10 = r10 ? r10.then(a2, a2) : a2();
    }, true);
  }
  function es() {
    var t10, e10, r10 = "function" == typeof Symbol ? Symbol : {}, n2 = r10.iterator || "@@iterator", o2 = r10.toStringTag || "@@toStringTag";
    function i2(r11, n3, o3, i3) {
      var s3 = Object.create((n3 && n3.prototype instanceof u2 ? n3 : u2).prototype);
      return el(s3, "_invoke", (function(r12, n4, o4) {
        var i4, u3, s4, l3 = 0, c3 = o4 || [], f3 = false, p2 = { p: 0, n: 0, v: t10, a: h2, f: h2.bind(t10, 4), d: function(e11, r13) {
          return i4 = e11, u3 = 0, s4 = t10, p2.n = r13, a2;
        } };
        function h2(r13, n5) {
          for (u3 = r13, s4 = n5, e10 = 0; !f3 && l3 && !o5 && e10 < c3.length; e10++) {
            var o5, i5 = c3[e10], h3 = p2.p, d2 = i5[2];
            r13 > 3 ? (o5 = d2 === n5) && (s4 = i5[(u3 = i5[4]) ? 5 : (u3 = 3, 3)], i5[4] = i5[5] = t10) : i5[0] <= h3 && ((o5 = r13 < 2 && h3 < i5[1]) ? (u3 = 0, p2.v = n5, p2.n = i5[1]) : h3 < d2 && (o5 = r13 < 3 || i5[0] > n5 || n5 > d2) && (i5[4] = r13, i5[5] = n5, p2.n = d2, u3 = 0));
          }
          if (o5 || r13 > 1) return a2;
          throw f3 = true, n5;
        }
        return function(o5, c4, d2) {
          if (l3 > 1) throw TypeError("Generator is already running");
          for (f3 && 1 === c4 && h2(c4, d2), u3 = c4, s4 = d2; (e10 = u3 < 2 ? t10 : s4) || !f3; ) {
            i4 || (u3 ? u3 < 3 ? (u3 > 1 && (p2.n = -1), h2(u3, s4)) : p2.n = s4 : p2.v = s4);
            try {
              if (l3 = 2, i4) {
                if (u3 || (o5 = "next"), e10 = i4[o5]) {
                  if (!(e10 = e10.call(i4, s4))) throw TypeError("iterator result is not an object");
                  if (!e10.done) return e10;
                  s4 = e10.value, u3 < 2 && (u3 = 0);
                } else 1 === u3 && (e10 = i4.return) && e10.call(i4), u3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), u3 = 1);
                i4 = t10;
              } else if ((e10 = (f3 = p2.n < 0) ? s4 : r12.call(n4, p2)) !== a2) break;
            } catch (e11) {
              i4 = t10, u3 = 1, s4 = e11;
            } finally {
              l3 = 1;
            }
          }
          return { value: e10, done: f3 };
        };
      })(r11, o3, i3), true), s3;
    }
    var a2 = {};
    function u2() {
    }
    function s2() {
    }
    function l2() {
    }
    e10 = Object.getPrototypeOf;
    var c2 = l2.prototype = u2.prototype = Object.create([][n2] ? e10(e10([][n2]())) : (el(e10 = {}, n2, function() {
      return this;
    }), e10));
    function f2(t11) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t11, l2) : (t11.__proto__ = l2, el(t11, o2, "GeneratorFunction")), t11.prototype = Object.create(c2), t11;
    }
    return s2.prototype = l2, el(c2, "constructor", l2), el(l2, "constructor", s2), s2.displayName = "GeneratorFunction", el(l2, o2, "GeneratorFunction"), el(c2), el(c2, o2, "Generator"), el(c2, n2, function() {
      return this;
    }), el(c2, "toString", function() {
      return "[object Generator]";
    }), (es = function() {
      return { w: i2, m: f2 };
    })();
  }
  function el(t10, e10, r10, n2) {
    var o2 = Object.defineProperty;
    try {
      o2({}, "", {});
    } catch (t11) {
      o2 = 0;
    }
    (el = function(t11, e11, r11, n3) {
      function i2(e12, r12) {
        el(t11, e12, function(t12) {
          return this._invoke(e12, r12, t12);
        });
      }
      e11 ? o2 ? o2(t11, e11, { value: r11, enumerable: !n3, configurable: !n3, writable: !n3 }) : t11[e11] = r11 : (i2("next", 0), i2("throw", 1), i2("return", 2));
    })(t10, e10, r10, n2);
  }
  function ec(t10, e10) {
    this.v = t10, this.k = e10;
  }
  function ef(t10, e10, r10, n2, o2, i2, a2) {
    try {
      var u2 = t10[i2](a2), s2 = u2.value;
    } catch (t11) {
      return void r10(t11);
    }
    u2.done ? e10(s2) : Promise.resolve(s2).then(n2, o2);
  }
  function ep(t10) {
    return function() {
      var e10 = this, r10 = arguments;
      return new Promise(function(n2, o2) {
        var i2 = t10.apply(e10, r10);
        function a2(t11) {
          ef(i2, n2, o2, a2, u2, "next", t11);
        }
        function u2(t11) {
          ef(i2, n2, o2, a2, u2, "throw", t11);
        }
        a2(void 0);
      });
    };
  }
  function eh(t10, e10) {
    (null == e10 || e10 > t10.length) && (e10 = t10.length);
    for (var r10 = 0, n2 = Array(e10); r10 < e10; r10++) n2[r10] = t10[r10];
    return n2;
  }
  var ed = new TextEncoder(), ey = { name: "HMAC", hash: "SHA-256" };
  function ev() {
    return (ev = ep(en().mark(function t10(e10) {
      var r10;
      return en().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return r10 = globalThis.crypto.subtle, t11.abrupt("return", r10.digest(ey.hash, ed.encode(e10)));
          case 2:
          case "end":
            return t11.stop();
        }
      }, t10);
    }))).apply(this, arguments);
  }
  function em() {
    return (em = ep(en().mark(function t10(e10) {
      var r10;
      return en().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return r10 = globalThis.crypto.subtle, t11.abrupt("return", r10.importKey("raw", "string" == typeof e10 ? ed.encode(e10) : e10, ey, false, ["sign"]));
          case 2:
          case "end":
            return t11.stop();
        }
      }, t10);
    }))).apply(this, arguments);
  }
  function eb(t10) {
    for (var e10 = new Uint8Array(t10), r10 = "", n2 = 0; n2 < e10.length; n2++) r10 += e10[n2].toString(16).padStart(2, "0");
    return r10;
  }
  function eg(t10, e10) {
    return ew.apply(this, arguments);
  }
  function ew() {
    return (ew = ep(en().mark(function t10(e10, r10) {
      return en().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return t11.t0 = globalThis.crypto.subtle, t11.t1 = ey, t11.next = 5, (function(t12) {
              return em.apply(this, arguments);
            })(e10);
          case 5:
            return t11.t2 = t11.sent, t11.t3 = ed.encode(r10), t11.abrupt("return", t11.t0.sign.call(t11.t0, t11.t1, t11.t2, t11.t3));
          case 8:
          case "end":
            return t11.stop();
        }
      }, t10);
    }))).apply(this, arguments);
  }
  function eO() {
    return (eO = ep(en().mark(function t10(e10) {
      var r10, n2, o2, i2, a2, u2, s2, l2, c2, f2, p2, h2, d2, y2, v2, m2, b2, g2, w2, O2, S2, k2, j2, P2, x2;
      return en().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return r10 = e10.accountKey, n2 = e10.accountSecret, o2 = e10.sessionToken, i2 = e10.bucketName, a2 = e10.Key, u2 = e10.Region, s2 = e10.expires, l2 = e10.uploadId, c2 = e10.partNumber, f2 = "s3", p2 = "".concat(f2, ".").concat(u2, ".amazonaws.com"), h2 = "/".concat(i2, "/").concat(encodeURI(a2).replace(/[;?:@&=+$,#!'()*]/g, function(t12) {
              return "%".concat(t12.charCodeAt(0).toString(16).toUpperCase());
            })), d2 = "UNSIGNED-PAYLOAD", v2 = (y2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]|\.\d+/g, "")).slice(0, 8), m2 = "".concat(v2, "/").concat(u2, "/").concat(f2, "/aws4_request"), (b2 = new URL("https://".concat(p2).concat(h2))).searchParams.set("X-Amz-Algorithm", "AWS4-HMAC-SHA256"), b2.searchParams.set("X-Amz-Content-Sha256", d2), b2.searchParams.set("X-Amz-Credential", "".concat(r10, "/").concat(m2)), b2.searchParams.set("X-Amz-Date", y2), b2.searchParams.set("X-Amz-Expires", s2), b2.searchParams.set("X-Amz-Security-Token", o2), b2.searchParams.set("X-Amz-SignedHeaders", "host"), c2 && b2.searchParams.set("partNumber", c2), l2 && b2.searchParams.set("uploadId", l2), b2.searchParams.set("x-id", c2 && l2 ? "UploadPart" : "PutObject"), g2 = (function(t12) {
              var e11, r11 = t12.method, n3 = t12.CanonicalUri, o3 = t12.CanonicalQueryString, i3 = t12.SignedHeaders, a3 = t12.HashedPayload, u3 = Object.keys(i3).map(function(t13) {
                return t13.toLowerCase();
              }).sort();
              return [void 0 === r11 ? "PUT" : r11, void 0 === n3 ? "/" : n3, void 0 === o3 ? "" : o3].concat((function(t13) {
                if (Array.isArray(t13)) return eh(t13);
              })(e11 = u3.map(function(t13) {
                return "".concat(t13, ":").concat(i3[t13]);
              })) || (function(t13) {
                if ("undefined" != typeof Symbol && null != t13[Symbol.iterator] || null != t13["@@iterator"]) return Array.from(t13);
              })(e11) || (function(t13, e12) {
                if (t13) {
                  if ("string" == typeof t13) return eh(t13, void 0);
                  var r12 = {}.toString.call(t13).slice(8, -1);
                  return "Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12 ? Array.from(t13) : "Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12) ? eh(t13, e12) : void 0;
                }
              })(e11) || (function() {
                throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(), ["", u3.join(";"), a3]).join("\n");
            })({ CanonicalUri: h2, CanonicalQueryString: b2.search.slice(1), SignedHeaders: { host: p2 }, HashedPayload: d2 }), t11.t0 = eb, t11.next = 23, (function(t12) {
              return ev.apply(this, arguments);
            })(g2);
          case 23:
            return t11.t1 = t11.sent, w2 = (0, t11.t0)(t11.t1), O2 = ["AWS4-HMAC-SHA256", y2, m2, w2].join("\n"), t11.next = 28, eg("AWS4".concat(n2), v2);
          case 28:
            return S2 = t11.sent, t11.next = 31, eg(S2, u2);
          case 31:
            return k2 = t11.sent, t11.next = 34, eg(k2, f2);
          case 34:
            return j2 = t11.sent, t11.next = 37, eg(j2, "aws4_request");
          case 37:
            return P2 = t11.sent, t11.t2 = eb, t11.next = 41, eg(P2, O2);
          case 41:
            return t11.t3 = t11.sent, x2 = (0, t11.t2)(t11.t3), b2.searchParams.set("X-Amz-Signature", x2), t11.abrupt("return", b2);
          case 45:
          case "end":
            return t11.stop();
        }
      }, t10);
    }))).apply(this, arguments);
  }
  function eS(t10) {
    return (eS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function ek(t10, e10) {
    var r10 = Object.keys(t10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t10);
      e10 && (n2 = n2.filter(function(e11) {
        return Object.getOwnPropertyDescriptor(t10, e11).enumerable;
      })), r10.push.apply(r10, n2);
    }
    return r10;
  }
  function ej(t10) {
    for (var e10 = 1; e10 < arguments.length; e10++) {
      var r10 = null != arguments[e10] ? arguments[e10] : {};
      e10 % 2 ? ek(Object(r10), true).forEach(function(e11) {
        eE(t10, e11, r10[e11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t10, Object.getOwnPropertyDescriptors(r10)) : ek(Object(r10)).forEach(function(e11) {
        Object.defineProperty(t10, e11, Object.getOwnPropertyDescriptor(r10, e11));
      });
    }
    return t10;
  }
  function eP(t10, e10, r10) {
    ex(t10, e10), e10.set(t10, r10);
  }
  function ex(t10, e10) {
    if (e10.has(t10)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function eE(t10, e10, r10) {
    return (e10 = eT(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function eT(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != eS(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != eS(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == eS(e10) ? e10 : e10 + "";
  }
  function eF(t10, e10, r10) {
    return t10.set(eA(t10, e10), r10), r10;
  }
  function e_(t10, e10) {
    return t10.get(eA(t10, e10));
  }
  function eA(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  var eC = { getChunkSize: function(t10) {
    return Math.ceil(t10.size / 1e4);
  }, onProgress: function() {
  }, onPartComplete: function() {
  }, onSuccess: function() {
  }, onError: function(t10) {
    throw t10;
  } }, eU = /* @__PURE__ */ Symbol("pausing upload, not an actual error"), eM = /* @__PURE__ */ new WeakMap(), eR = /* @__PURE__ */ new WeakMap(), eI = /* @__PURE__ */ new WeakMap(), eN = /* @__PURE__ */ new WeakMap(), ez = /* @__PURE__ */ new WeakMap(), eW = /* @__PURE__ */ new WeakMap(), eD = /* @__PURE__ */ new WeakMap(), eL = /* @__PURE__ */ new WeakMap(), eq = /* @__PURE__ */ new WeakMap(), eB = /* @__PURE__ */ new WeakMap(), eG = /* @__PURE__ */ new WeakMap(), eH = /* @__PURE__ */ new WeakMap(), e$ = /* @__PURE__ */ new WeakMap(), eY = /* @__PURE__ */ new WeakSet(), eX = /* @__PURE__ */ new WeakMap(), eK = /* @__PURE__ */ new WeakMap(), eV = (function() {
    var t10, e10;
    return t10 = function t11(e11, r10) {
      var n2, o2, i2 = this;
      if (!(this instanceof t11)) throw TypeError("Cannot call a class as a function");
      ex(this, eY), eY.add(this), eE(this, "options", void 0), eP(this, eM, new et()), eP(this, eR, []), eP(this, eI, []), eP(this, eN, void 0), eP(this, ez, void 0), eP(this, eW, false), eP(this, eD, void 0), eP(this, eL, void 0), eP(this, eq, void 0), eP(this, eB, void 0), eP(this, eG, function(t12) {
        return (null == t12 ? void 0 : t12.cause) === eU ? null : e_(eD, i2).call(i2, t12);
      }), eP(this, eH, 1e4), eP(this, e$, 5242880), eP(this, eX, function(t12) {
        return function(e12) {
          if (e12.lengthComputable) {
            e_(eI, i2)[t12].uploaded = (function(t13) {
              if ("string" == typeof t13) return parseInt(t13, 10);
              if ("number" == typeof t13) return t13;
              throw TypeError("Expected a number");
            })(e12.loaded);
            var r11 = e_(eI, i2).reduce(function(t13, e13) {
              return t13 + e13.uploaded;
            }, 0);
            i2.options.onProgress(r11, e_(eN, i2).size);
          }
        };
      }), eP(this, eK, function(t12) {
        return function(e12) {
          e_(eR, i2)[t12] = null, e_(eI, i2)[t12].etag = e12, e_(eI, i2)[t12].done = true, i2.options.onPartComplete({ PartNumber: t12 + 1, ETag: e12 });
        };
      }), this.options = ej(ej({}, eC), r10), null != (n2 = this.options).getChunkSize || (n2.getChunkSize = eC.getChunkSize), eF(eN, this, e11), eF(ez, this, r10.file), eF(eL, this, this.options.onSuccess), eF(eD, this, this.options.onError), eF(eq, this, this.options.shouldUseMultipart), eF(eB, this, r10.uploadId && r10.key), eA(eY, this, eJ).call(this);
    }, e10 = [{ key: "start", value: function() {
      e_(eW, this) ? (e_(eM, this).signal.aborted || e_(eM, this).abort(eU), eF(eM, this, new et()), eA(eY, this, eZ).call(this)) : e_(eB, this) ? (this.options.companionComm.restoreUploadFile(e_(ez, this), { uploadId: this.options.uploadId, key: this.options.key }), eA(eY, this, eZ).call(this)) : eA(eY, this, eQ).call(this);
    } }, { key: "pause", value: function() {
      e_(eM, this).abort(eU), eF(eM, this, new et());
    } }, { key: "abort", value: function(t11) {
      null != t11 && t11.really ? eA(eY, this, e0).call(this) : this.pause();
    } }, { key: /* @__PURE__ */ Symbol.for("uppy test: getChunkState"), value: function() {
      return e_(eI, this);
    } }], (function(t11, e11) {
      for (var r10 = 0; r10 < e11.length; r10++) {
        var n2 = e11[r10];
        n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t11, eT(n2.key), n2);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function eJ() {
    var t10 = this, e10 = e_(eN, this).size, r10 = "function" == typeof e_(eq, this) ? e_(eq, this).call(this, e_(ez, this)) : !!e_(eq, this);
    if (r10 && e10 > e_(e$, this)) {
      var n2 = Math.max(this.options.getChunkSize(e_(eN, this)), e_(e$, this)), o2 = Math.floor(e10 / n2);
      o2 > e_(eH, this) && (o2 = e_(eH, this), n2 = e10 / e_(eH, this)), eF(eR, this, Array(o2));
      for (var i2 = function(o3, i3) {
        var a3 = Math.min(e10, o3 + n2);
        if (e_(eR, t10)[i3] = { getData: function() {
          return e_(eN, t10).slice(o3, a3);
        }, onProgress: e_(eX, t10).call(t10, i3), onComplete: e_(eK, t10).call(t10, i3), shouldUseMultipart: r10 }, e_(eB, t10)) {
          var u3 = o3 + n2 > e10 ? e10 - o3 : n2;
          e_(eR, t10)[i3].setAsUploaded = function() {
            e_(eR, t10)[i3] = null, e_(eI, t10)[i3].uploaded = u3;
          };
        }
      }, a2 = 0, u2 = 0; a2 < e10; a2 += n2, u2++) i2(a2, u2);
    } else eF(eR, this, [{ getData: function() {
      return e_(eN, t10);
    }, onProgress: e_(eX, this).call(this, 0), onComplete: e_(eK, this).call(this, 0), shouldUseMultipart: r10 }]);
    eF(eI, this, e_(eR, this).map(function() {
      return { uploaded: 0 };
    }));
  }
  function eQ() {
    this.options.companionComm.uploadFile(e_(ez, this), e_(eR, this), e_(eM, this).signal).then(e_(eL, this), e_(eG, this)), eF(eW, this, true);
  }
  function eZ() {
    this.options.companionComm.resumeUploadFile(e_(ez, this), e_(eR, this), e_(eM, this).signal).then(e_(eL, this), e_(eG, this));
  }
  function e0() {
    var t10 = this;
    e_(eM, this).abort(), this.options.companionComm.abortFileUpload(e_(ez, this)).catch(function(e10) {
      return t10.options.log(e10);
    });
  }
  function e1(t10) {
    if (null != t10 && t10.aborted) throw ee("The operation was aborted", { cause: t10.reason });
  }
  function e3(t10) {
    return (e3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function e2(t10, e10) {
    (null == e10 || e10 > t10.length) && (e10 = t10.length);
    for (var r10 = 0, n2 = Array(e10); r10 < e10; r10++) n2[r10] = t10[r10];
    return n2;
  }
  function e4(t10, e10) {
    var r10 = Object.keys(t10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t10);
      e10 && (n2 = n2.filter(function(e11) {
        return Object.getOwnPropertyDescriptor(t10, e11).enumerable;
      })), r10.push.apply(r10, n2);
    }
    return r10;
  }
  function e8(t10) {
    for (var e10 = 1; e10 < arguments.length; e10++) {
      var r10 = null != arguments[e10] ? arguments[e10] : {};
      e10 % 2 ? e4(Object(r10), true).forEach(function(e11) {
        var n2, o2, i2;
        n2 = t10, o2 = e11, i2 = r10[e11], (o2 = ra(o2)) in n2 ? Object.defineProperty(n2, o2, { value: i2, enumerable: true, configurable: true, writable: true }) : n2[o2] = i2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t10, Object.getOwnPropertyDescriptors(r10)) : e4(Object(r10)).forEach(function(e11) {
        Object.defineProperty(t10, e11, Object.getOwnPropertyDescriptor(r10, e11));
      });
    }
    return t10;
  }
  function e5() {
    var t10 = re(), e10 = t10.m(e5), r10 = (Object.getPrototypeOf ? Object.getPrototypeOf(e10) : e10.__proto__).constructor;
    function n2(t11) {
      var e11 = "function" == typeof t11 && t11.constructor;
      return !!e11 && (e11 === r10 || "GeneratorFunction" === (e11.displayName || e11.name));
    }
    var o2 = { throw: 1, return: 2, break: 3, continue: 3 };
    function i2(t11) {
      var e11, r11;
      return function(n3) {
        e11 || (e11 = { stop: function() {
          return r11(n3.a, 2);
        }, catch: function() {
          return n3.v;
        }, abrupt: function(t12, e12) {
          return r11(n3.a, o2[t12], e12);
        }, delegateYield: function(t12, o3, i3) {
          return e11.resultName = o3, r11(n3.d, e7(t12), i3);
        }, finish: function(t12) {
          return r11(n3.f, t12);
        } }, r11 = function(t12, r12, o3) {
          n3.p = e11.prev, n3.n = e11.next;
          try {
            return t12(r12, o3);
          } finally {
            e11.next = n3.n;
          }
        }), e11.resultName && (e11[e11.resultName] = n3.v, e11.resultName = void 0), e11.sent = n3.v, e11.next = n3.n;
        try {
          return t11.call(this, e11);
        } finally {
          n3.p = e11.prev, n3.n = e11.next;
        }
      };
    }
    return (e5 = function() {
      return { wrap: function(e11, r11, n3, o3) {
        return t10.w(i2(e11), r11, n3, o3 && o3.reverse());
      }, isGeneratorFunction: n2, mark: t10.m, awrap: function(t11, e11) {
        return new rn(t11, e11);
      }, AsyncIterator: rt, async: function(t11, e11, r11, o3, a2) {
        return (n2(e11) ? e9 : function(t12, e12, r12, n3, o4) {
          var i3 = e9(t12, e12, r12, n3, o4);
          return i3.next().then(function(t13) {
            return t13.done ? t13.value : i3.next();
          });
        })(i2(t11), e11, r11, o3, a2);
      }, keys: e6, values: e7 };
    })();
  }
  function e7(t10) {
    if (null != t10) {
      var e10 = t10["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r10 = 0;
      if (e10) return e10.call(t10);
      if ("function" == typeof t10.next) return t10;
      if (!isNaN(t10.length)) return { next: function() {
        return t10 && r10 >= t10.length && (t10 = void 0), { value: t10 && t10[r10++], done: !t10 };
      } };
    }
    throw TypeError(e3(t10) + " is not iterable");
  }
  function e6(t10) {
    var e10 = Object(t10), r10 = [];
    for (var n2 in e10) r10.unshift(n2);
    return function t11() {
      for (; r10.length; ) if ((n2 = r10.pop()) in e10) return t11.value = n2, t11.done = false, t11;
      return t11.done = true, t11;
    };
  }
  function e9(t10, e10, r10, n2, o2) {
    return new rt(re().w(t10, e10, r10, n2), o2 || Promise);
  }
  function rt(t10, e10) {
    var r10;
    this.next || (rr(rt.prototype), rr(rt.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
      return this;
    })), rr(this, "_invoke", function(n2, o2, i2) {
      function a2() {
        return new e10(function(r11, o3) {
          !(function r12(n3, o4, i3, a3) {
            try {
              var u2 = t10[n3](o4), s2 = u2.value;
              return s2 instanceof rn ? e10.resolve(s2.v).then(function(t11) {
                r12("next", t11, i3, a3);
              }, function(t11) {
                r12("throw", t11, i3, a3);
              }) : e10.resolve(s2).then(function(t11) {
                u2.value = t11, i3(u2);
              }, function(t11) {
                return r12("throw", t11, i3, a3);
              });
            } catch (t11) {
              a3(t11);
            }
          })(n2, i2, r11, o3);
        });
      }
      return r10 = r10 ? r10.then(a2, a2) : a2();
    }, true);
  }
  function re() {
    var t10, e10, r10 = "function" == typeof Symbol ? Symbol : {}, n2 = r10.iterator || "@@iterator", o2 = r10.toStringTag || "@@toStringTag";
    function i2(r11, n3, o3, i3) {
      var s3 = Object.create((n3 && n3.prototype instanceof u2 ? n3 : u2).prototype);
      return rr(s3, "_invoke", (function(r12, n4, o4) {
        var i4, u3, s4, l3 = 0, c3 = o4 || [], f3 = false, p2 = { p: 0, n: 0, v: t10, a: h2, f: h2.bind(t10, 4), d: function(e11, r13) {
          return i4 = e11, u3 = 0, s4 = t10, p2.n = r13, a2;
        } };
        function h2(r13, n5) {
          for (u3 = r13, s4 = n5, e10 = 0; !f3 && l3 && !o5 && e10 < c3.length; e10++) {
            var o5, i5 = c3[e10], h3 = p2.p, d2 = i5[2];
            r13 > 3 ? (o5 = d2 === n5) && (s4 = i5[(u3 = i5[4]) ? 5 : (u3 = 3, 3)], i5[4] = i5[5] = t10) : i5[0] <= h3 && ((o5 = r13 < 2 && h3 < i5[1]) ? (u3 = 0, p2.v = n5, p2.n = i5[1]) : h3 < d2 && (o5 = r13 < 3 || i5[0] > n5 || n5 > d2) && (i5[4] = r13, i5[5] = n5, p2.n = d2, u3 = 0));
          }
          if (o5 || r13 > 1) return a2;
          throw f3 = true, n5;
        }
        return function(o5, c4, d2) {
          if (l3 > 1) throw TypeError("Generator is already running");
          for (f3 && 1 === c4 && h2(c4, d2), u3 = c4, s4 = d2; (e10 = u3 < 2 ? t10 : s4) || !f3; ) {
            i4 || (u3 ? u3 < 3 ? (u3 > 1 && (p2.n = -1), h2(u3, s4)) : p2.n = s4 : p2.v = s4);
            try {
              if (l3 = 2, i4) {
                if (u3 || (o5 = "next"), e10 = i4[o5]) {
                  if (!(e10 = e10.call(i4, s4))) throw TypeError("iterator result is not an object");
                  if (!e10.done) return e10;
                  s4 = e10.value, u3 < 2 && (u3 = 0);
                } else 1 === u3 && (e10 = i4.return) && e10.call(i4), u3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), u3 = 1);
                i4 = t10;
              } else if ((e10 = (f3 = p2.n < 0) ? s4 : r12.call(n4, p2)) !== a2) break;
            } catch (e11) {
              i4 = t10, u3 = 1, s4 = e11;
            } finally {
              l3 = 1;
            }
          }
          return { value: e10, done: f3 };
        };
      })(r11, o3, i3), true), s3;
    }
    var a2 = {};
    function u2() {
    }
    function s2() {
    }
    function l2() {
    }
    e10 = Object.getPrototypeOf;
    var c2 = l2.prototype = u2.prototype = Object.create([][n2] ? e10(e10([][n2]())) : (rr(e10 = {}, n2, function() {
      return this;
    }), e10));
    function f2(t11) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t11, l2) : (t11.__proto__ = l2, rr(t11, o2, "GeneratorFunction")), t11.prototype = Object.create(c2), t11;
    }
    return s2.prototype = l2, rr(c2, "constructor", l2), rr(l2, "constructor", s2), s2.displayName = "GeneratorFunction", rr(l2, o2, "GeneratorFunction"), rr(c2), rr(c2, o2, "Generator"), rr(c2, n2, function() {
      return this;
    }), rr(c2, "toString", function() {
      return "[object Generator]";
    }), (re = function() {
      return { w: i2, m: f2 };
    })();
  }
  function rr(t10, e10, r10, n2) {
    var o2 = Object.defineProperty;
    try {
      o2({}, "", {});
    } catch (t11) {
      o2 = 0;
    }
    (rr = function(t11, e11, r11, n3) {
      function i2(e12, r12) {
        rr(t11, e12, function(t12) {
          return this._invoke(e12, r12, t12);
        });
      }
      e11 ? o2 ? o2(t11, e11, { value: r11, enumerable: !n3, configurable: !n3, writable: !n3 }) : t11[e11] = r11 : (i2("next", 0), i2("throw", 1), i2("return", 2));
    })(t10, e10, r10, n2);
  }
  function rn(t10, e10) {
    this.v = t10, this.k = e10;
  }
  function ro(t10, e10, r10, n2, o2, i2, a2) {
    try {
      var u2 = t10[i2](a2), s2 = u2.value;
    } catch (t11) {
      return void r10(t11);
    }
    u2.done ? e10(s2) : Promise.resolve(s2).then(n2, o2);
  }
  function ri(t10) {
    return function() {
      var e10 = this, r10 = arguments;
      return new Promise(function(n2, o2) {
        var i2 = t10.apply(e10, r10);
        function a2(t11) {
          ro(i2, n2, o2, a2, u2, "next", t11);
        }
        function u2(t11) {
          ro(i2, n2, o2, a2, u2, "throw", t11);
        }
        a2(void 0);
      });
    };
  }
  function ra(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != e3(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != e3(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == e3(e10) ? e10 : e10 + "";
  }
  function ru(t10, e10, r10) {
    rs(t10, e10), e10.set(t10, r10);
  }
  function rs(t10, e10) {
    if (e10.has(t10)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function rl(t10, e10) {
    return t10.get(rf(t10, e10));
  }
  function rc(t10, e10, r10) {
    return t10.set(rf(t10, e10), r10), r10;
  }
  function rf(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  var rp = /* @__PURE__ */ new WeakMap(), rh = /* @__PURE__ */ new WeakMap(), rd = /* @__PURE__ */ new WeakMap(), ry = /* @__PURE__ */ new WeakMap(), rv = /* @__PURE__ */ new WeakMap(), rm = /* @__PURE__ */ new WeakMap(), rb = /* @__PURE__ */ new WeakMap(), rg = /* @__PURE__ */ new WeakMap(), rw = /* @__PURE__ */ new WeakMap(), rO = /* @__PURE__ */ new WeakMap(), rS = /* @__PURE__ */ new WeakMap(), rk = /* @__PURE__ */ new WeakMap(), rj = /* @__PURE__ */ new WeakMap(), rP = /* @__PURE__ */ new WeakSet(), rx = (function() {
    var t10, e10, r10, n2, o2, i2, a2;
    return i2 = function t11(e11, r11, n3, o3) {
      if (!(this instanceof t11)) throw TypeError("Cannot call a class as a function");
      rs(this, rP), rP.add(this), ru(this, rp, void 0), ru(this, rh, /* @__PURE__ */ new WeakMap()), ru(this, rd, void 0), ru(this, ry, void 0), ru(this, rv, void 0), ru(this, rm, void 0), ru(this, rb, void 0), ru(this, rg, void 0), ru(this, rw, void 0), ru(this, rO, void 0), ru(this, rS, void 0), ru(this, rk, void 0), ru(this, rj, void 0), rc(rg, this, e11), rc(rS, this, n3), rc(rj, this, o3), this.setOptions(r11);
    }, a2 = [{ key: "setOptions", value: function(t11) {
      var e11, r11 = rl(rg, this);
      "abortMultipartUpload" in t11 && rc(rp, this, r11.wrapPromiseFunction(t11.abortMultipartUpload, { priority: 1 })), "createMultipartUpload" in t11 && rc(rd, this, r11.wrapPromiseFunction(t11.createMultipartUpload, { priority: -1 })), "signPart" in t11 && rc(ry, this, r11.wrapPromiseFunction(t11.signPart)), "listParts" in t11 && rc(rm, this, r11.wrapPromiseFunction(t11.listParts)), "completeMultipartUpload" in t11 && rc(rO, this, r11.wrapPromiseFunction(t11.completeMultipartUpload, { priority: 1 })), "retryDelays" in t11 && rc(rw, this, null != (e11 = t11.retryDelays) ? e11 : []), "uploadPartBytes" in t11 && rc(rk, this, r11.wrapPromiseFunction(t11.uploadPartBytes, { priority: 1 / 0 })), "getUploadParameters" in t11 && rc(rv, this, r11.wrapPromiseFunction(t11.getUploadParameters));
    } }, { key: "getUploadId", value: (t10 = ri(e5().mark(function t11(e11, r11) {
      var n3, o3, i3, a3 = this;
      return e5().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            if (null != (n3 = rl(rh, this).get(e11.data))) {
              t12.next = 3;
              break;
            }
            return t12.abrupt("break", 13);
          case 3:
            return t12.prev = 3, t12.next = 6, n3;
          case 6:
            return t12.abrupt("return", t12.sent);
          case 9:
            t12.prev = 9, t12.t0 = t12.catch(3);
          case 11:
            t12.next = 0;
            break;
          case 13:
            return o3 = rl(rd, this).call(this, rl(rj, this).call(this, e11), r11), i3 = function() {
              o3.abort(r11.reason), rl(rh, a3).delete(e11.data);
            }, r11.addEventListener("abort", i3, { once: true }), rl(rh, this).set(e11.data, o3), o3.then((function() {
              var t13 = ri(e5().mark(function t14(n4) {
                return e5().wrap(function(t15) {
                  for (; ; ) switch (t15.prev = t15.next) {
                    case 0:
                      r11.removeEventListener("abort", i3), rl(rS, a3).call(a3, e11, n4), rl(rh, a3).set(e11.data, n4);
                    case 3:
                    case "end":
                      return t15.stop();
                  }
                }, t14);
              }));
              return function(e12) {
                return t13.apply(this, arguments);
              };
            })(), function() {
              r11.removeEventListener("abort", i3), rl(rh, a3).delete(e11.data);
            }), t12.abrupt("return", o3);
          case 19:
          case "end":
            return t12.stop();
        }
      }, t11, this, [[3, 9]]);
    })), function(e11, r11) {
      return t10.apply(this, arguments);
    }) }, { key: "abortFileUpload", value: (e10 = ri(e5().mark(function t11(e11) {
      var r11, n3;
      return e5().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            if (null != (r11 = rl(rh, this).get(e11.data))) {
              t12.next = 3;
              break;
            }
            return t12.abrupt("return");
          case 3:
            return rl(rh, this).delete(e11.data), rl(rS, this).call(this, e11, /* @__PURE__ */ Object.create(null)), t12.prev = 5, t12.next = 8, r11;
          case 8:
            n3 = t12.sent, t12.next = 14;
            break;
          case 11:
            return t12.prev = 11, t12.t0 = t12.catch(5), t12.abrupt("return");
          case 14:
            return t12.next = 16, rl(rp, this).call(this, rl(rj, this).call(this, e11), n3);
          case 16:
          case "end":
            return t12.stop();
        }
      }, t11, this, [[5, 11]]);
    })), function(t11) {
      return e10.apply(this, arguments);
    }) }, { key: "uploadFile", value: (r10 = ri(e5().mark(function t11(e11, r11, n3) {
      var o3, i3, a3, u2, s2 = this;
      return e5().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            if (e1(n3), !(1 === r11.length && !r11[0].shouldUseMultipart)) {
              t12.next = 3;
              break;
            }
            return t12.abrupt("return", rf(rP, this, rF).call(this, e11, r11[0], n3));
          case 3:
            return t12.next = 5, this.getUploadId(e11, n3);
          case 5:
            return i3 = (o3 = t12.sent).uploadId, a3 = o3.key, e1(n3), t12.prev = 9, t12.next = 12, Promise.all(r11.map(function(t13, r12) {
              return s2.uploadChunk(e11, r12 + 1, t13, n3);
            }));
          case 12:
            return u2 = t12.sent, e1(n3), t12.next = 16, rl(rO, this).call(this, rl(rj, this).call(this, e11), { key: a3, uploadId: i3, parts: u2, signal: n3 }, n3).abortOn(n3);
          case 16:
            return t12.abrupt("return", t12.sent);
          case 19:
            throw t12.prev = 19, t12.t0 = t12.catch(9), (null === t12.t0 || void 0 === t12.t0 ? void 0 : t12.t0.cause) !== eU && (null === t12.t0 || void 0 === t12.t0 ? void 0 : t12.t0.name) !== "AbortError" && this.abortFileUpload(e11), t12.t0;
          case 23:
          case "end":
            return t12.stop();
        }
      }, t11, this, [[9, 19]]);
    })), function(t11, e11, n3) {
      return r10.apply(this, arguments);
    }) }, { key: "restoreUploadFile", value: function(t11, e11) {
      rl(rh, this).set(t11.data, e11);
    } }, { key: "resumeUploadFile", value: (n2 = ri(e5().mark(function t11(e11, r11, n3) {
      var o3, i3, a3, u2, s2, l2 = this;
      return e5().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            if (e1(n3), !(1 === r11.length && null != r11[0] && !r11[0].shouldUseMultipart)) {
              t12.next = 3;
              break;
            }
            return t12.abrupt("return", rf(rP, this, rF).call(this, e11, r11[0], n3));
          case 3:
            return t12.next = 5, this.getUploadId(e11, n3);
          case 5:
            return i3 = (o3 = t12.sent).uploadId, a3 = o3.key, e1(n3), t12.next = 11, rl(rm, this).call(this, rl(rj, this).call(this, e11), { uploadId: i3, key: a3, signal: n3 }, n3).abortOn(n3);
          case 11:
            return u2 = t12.sent, e1(n3), t12.next = 15, Promise.all(r11.map(function(t13, r12) {
              var o4, i4 = r12 + 1, a4 = u2.find(function(t14) {
                return t14.PartNumber === i4;
              });
              return null == a4 ? l2.uploadChunk(e11, i4, t13, n3) : (null == t13 || null == (o4 = t13.setAsUploaded) || o4.call(t13), { PartNumber: i4, ETag: a4.ETag });
            }));
          case 15:
            return s2 = t12.sent, e1(n3), t12.abrupt("return", rl(rO, this).call(this, rl(rj, this).call(this, e11), { key: a3, uploadId: i3, parts: s2, signal: n3 }, n3).abortOn(n3));
          case 18:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, e11, r11) {
      return n2.apply(this, arguments);
    }) }, { key: "uploadChunk", value: (o2 = ri(e5().mark(function t11(e11, r11, n3, o3) {
      var i3, a3, u2, s2, l2, c2, f2, p2, h2 = this;
      return e5().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return e1(o3), t12.next = 3, this.getUploadId(e11, o3);
          case 3:
            a3 = (i3 = t12.sent).uploadId, u2 = i3.key, s2 = rl(rw, this).values(), l2 = rl(rw, this).values(), c2 = function() {
              var t13 = s2.next();
              return null == t13 || t13.done ? null : t13.value;
            }, f2 = e5().mark(function t13() {
              var i4, s3, f3, p3, d2;
              return e5().wrap(function(t14) {
                for (; ; ) switch (t14.prev = t14.next) {
                  case 0:
                    return e1(o3), i4 = n3.getData(), s3 = n3.onProgress, f3 = n3.onComplete, t14.prev = 3, t14.next = 6, rl(ry, h2).call(h2, rl(rj, h2).call(h2, e11), { uploadId: a3, key: u2, partNumber: r11, body: i4, signal: o3 }).abortOn(o3);
                  case 6:
                    p3 = t14.sent, t14.next = 17;
                    break;
                  case 9:
                    if (t14.prev = 9, t14.t0 = t14.catch(3), !(null == (d2 = c2()) || o3.aborted)) {
                      t14.next = 14;
                      break;
                    }
                    throw t14.t0;
                  case 14:
                    return t14.next = 16, new Promise(function(t15) {
                      return setTimeout(t15, d2);
                    });
                  case 16:
                    return t14.abrupt("return", 0);
                  case 17:
                    return e1(o3), t14.prev = 18, t14.t1 = e8, t14.t2 = { PartNumber: r11 }, t14.next = 23, rl(rk, h2).call(h2, { signature: p3, body: i4, size: i4.size, onProgress: s3, onComplete: f3, signal: o3 }).abortOn(o3);
                  case 23:
                    return t14.t3 = t14.sent, t14.t4 = (0, t14.t1)(t14.t2, t14.t3), t14.abrupt("return", { v: t14.t4 });
                  case 28:
                    return t14.prev = 28, t14.t5 = t14.catch(18), t14.next = 32, rf(rP, h2, rE).call(h2, t14.t5, l2);
                  case 32:
                    if (t14.sent) {
                      t14.next = 34;
                      break;
                    }
                    throw t14.t5;
                  case 34:
                  case "end":
                    return t14.stop();
                }
              }, t13, null, [[3, 9], [18, 28]]);
            });
          case 10:
            return t12.delegateYield(f2(), "t0", 11);
          case 11:
            if (0 !== (p2 = t12.t0)) {
              t12.next = 14;
              break;
            }
            return t12.abrupt("continue", 16);
          case 14:
            if (!p2) {
              t12.next = 16;
              break;
            }
            return t12.abrupt("return", p2.v);
          case 16:
            t12.next = 10;
            break;
          case 18:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, e11, r11, n3) {
      return o2.apply(this, arguments);
    }) }], (function(t11, e11) {
      for (var r11 = 0; r11 < e11.length; r11++) {
        var n3 = e11[r11];
        n3.enumerable = n3.enumerable || false, n3.configurable = true, "value" in n3 && (n3.writable = true), Object.defineProperty(t11, ra(n3.key), n3);
      }
    })(i2.prototype, a2), Object.defineProperty(i2, "prototype", { writable: false }), i2;
  })();
  function rE(t10, e10) {
    return rT.apply(this, arguments);
  }
  function rT() {
    return (rT = ri(e5().mark(function t10(e10, r10) {
      var n2, o2, i2, a2, u2, s2, l2 = this;
      return e5().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            if (n2 = rl(rg, this), null != (o2 = null == e10 || null == (s2 = e10.source) ? void 0 : s2.status)) {
              t11.next = 4;
              break;
            }
            return t11.abrupt("return", false);
          case 4:
            if (403 !== o2 || "Request has expired" !== e10.message) {
              t11.next = 16;
              break;
            }
            if (n2.isPaused) {
              t11.next = 14;
              break;
            }
            if (1 !== n2.limit && null != rl(rb, this)) {
              t11.next = 11;
              break;
            }
            if (!(null == (i2 = r10.next()) || i2.done)) {
              t11.next = 10;
              break;
            }
            return t11.abrupt("return", false);
          case 10:
            rc(rb, this, i2.value);
          case 11:
            return n2.rateLimit(0), t11.next = 14, new Promise(function(t12) {
              return setTimeout(t12, rl(rb, l2));
            });
          case 14:
            t11.next = 37;
            break;
          case 16:
            if (429 !== o2) {
              t11.next = 24;
              break;
            }
            if (n2.isPaused) {
              t11.next = 22;
              break;
            }
            if (!(null == (a2 = r10.next()) || a2.done)) {
              t11.next = 21;
              break;
            }
            return t11.abrupt("return", false);
          case 21:
            n2.rateLimit(a2.value);
          case 22:
            t11.next = 37;
            break;
          case 24:
            if (!(o2 > 400 && o2 < 500 && 409 !== o2)) {
              t11.next = 28;
              break;
            }
            return t11.abrupt("return", false);
          case 28:
            if ("undefined" == typeof navigator || false !== navigator.onLine) {
              t11.next = 32;
              break;
            }
            n2.isPaused || (n2.pause(), window.addEventListener("online", function() {
              n2.resume();
            }, { once: true })), t11.next = 37;
            break;
          case 32:
            if (!(null == (u2 = r10.next()) || u2.done)) {
              t11.next = 35;
              break;
            }
            return t11.abrupt("return", false);
          case 35:
            return t11.next = 37, new Promise(function(t12) {
              return setTimeout(t12, u2.value);
            });
          case 37:
            return t11.abrupt("return", true);
          case 38:
          case "end":
            return t11.stop();
        }
      }, t10, this);
    }))).apply(this, arguments);
  }
  function rF(t10, e10, r10) {
    return r_.apply(this, arguments);
  }
  function r_() {
    return (r_ = ri(e5().mark(function t10(e10, r10, n2) {
      var o2, i2, a2, u2, s2, l2, c2, f2, p2, h2, d2, y2, v2, m2;
      return e5().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            return t11.next = 2, rl(rv, this).call(this, rl(rj, this).call(this, e10), { signal: n2 }).abortOn(n2);
          case 2:
            return u2 = void 0 === (a2 = (i2 = t11.sent).method) ? "POST" : a2, s2 = i2.url, l2 = i2.fields, c2 = i2.headers, p2 = r10.getData(), "POST" === u2.toUpperCase() ? (h2 = new FormData(), Object.entries(l2).forEach(function(t12) {
              var e11 = (function(t13) {
                if (Array.isArray(t13)) return t13;
              })(t12) || (function(t13, e12) {
                var r12 = null == t13 ? null : "undefined" != typeof Symbol && t13[Symbol.iterator] || t13["@@iterator"];
                if (null != r12) {
                  var n4, o3, i3, a3, u3 = [], s3 = true, l3 = false;
                  try {
                    i3 = (r12 = r12.call(t13)).next, false;
                    for (; !(s3 = (n4 = i3.call(r12)).done) && (u3.push(n4.value), u3.length !== e12); s3 = true) ;
                  } catch (t14) {
                    l3 = true, o3 = t14;
                  } finally {
                    try {
                      if (!s3 && null != r12.return && (a3 = r12.return(), Object(a3) !== a3)) return;
                    } finally {
                      if (l3) throw o3;
                    }
                  }
                  return u3;
                }
              })(t12, 2) || (function(t13, e12) {
                if (t13) {
                  if ("string" == typeof t13) return e2(t13, 2);
                  var r12 = {}.toString.call(t13).slice(8, -1);
                  return "Object" === r12 && t13.constructor && (r12 = t13.constructor.name), "Map" === r12 || "Set" === r12 ? Array.from(t13) : "Arguments" === r12 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r12) ? e2(t13, e12) : void 0;
                }
              })(t12, 2) || (function() {
                throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
              })(), r11 = e11[0], n3 = e11[1];
              return h2.set(r11, n3);
            }), h2.set("file", p2), f2 = h2) : f2 = p2, d2 = r10.onProgress, y2 = r10.onComplete, t11.next = 13, rl(rk, this).call(this, { signature: { url: s2, headers: c2, method: u2 }, body: f2, size: p2.size, onProgress: d2, onComplete: y2, signal: n2 }).abortOn(n2);
          case 13:
            return v2 = t11.sent, m2 = null == l2 ? void 0 : l2.key, rl(rS, this).call(this, e10, { key: m2 }), t11.abrupt("return", e8(e8({}, v2), {}, { location: null != (o2 = v2.location) ? o2 : (function(t12) {
              var e11 = new URL(t12);
              return e11.search = "", e11.hash = "", e11.href;
            })(s2), bucket: null == l2 ? void 0 : l2.bucket, key: m2 }));
          case 17:
          case "end":
            return t11.stop();
        }
      }, t10, this);
    }))).apply(this, arguments);
  }
  function rA(t10) {
    return (rA = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t11) {
      return typeof t11;
    } : function(t11) {
      return t11 && "function" == typeof Symbol && t11.constructor === Symbol && t11 !== Symbol.prototype ? "symbol" : typeof t11;
    })(t10);
  }
  function rC(t10, e10) {
    (null == e10 || e10 > t10.length) && (e10 = t10.length);
    for (var r10 = 0, n2 = Array(e10); r10 < e10; r10++) n2[r10] = t10[r10];
    return n2;
  }
  function rU() {
    var t10 = rz(), e10 = t10.m(rU), r10 = (Object.getPrototypeOf ? Object.getPrototypeOf(e10) : e10.__proto__).constructor;
    function n2(t11) {
      var e11 = "function" == typeof t11 && t11.constructor;
      return !!e11 && (e11 === r10 || "GeneratorFunction" === (e11.displayName || e11.name));
    }
    var o2 = { throw: 1, return: 2, break: 3, continue: 3 };
    function i2(t11) {
      var e11, r11;
      return function(n3) {
        e11 || (e11 = { stop: function() {
          return r11(n3.a, 2);
        }, catch: function() {
          return n3.v;
        }, abrupt: function(t12, e12) {
          return r11(n3.a, o2[t12], e12);
        }, delegateYield: function(t12, o3, i3) {
          return e11.resultName = o3, r11(n3.d, rM(t12), i3);
        }, finish: function(t12) {
          return r11(n3.f, t12);
        } }, r11 = function(t12, r12, o3) {
          n3.p = e11.prev, n3.n = e11.next;
          try {
            return t12(r12, o3);
          } finally {
            e11.next = n3.n;
          }
        }), e11.resultName && (e11[e11.resultName] = n3.v, e11.resultName = void 0), e11.sent = n3.v, e11.next = n3.n;
        try {
          return t11.call(this, e11);
        } finally {
          n3.p = e11.prev, n3.n = e11.next;
        }
      };
    }
    return (rU = function() {
      return { wrap: function(e11, r11, n3, o3) {
        return t10.w(i2(e11), r11, n3, o3 && o3.reverse());
      }, isGeneratorFunction: n2, mark: t10.m, awrap: function(t11, e11) {
        return new rD(t11, e11);
      }, AsyncIterator: rN, async: function(t11, e11, r11, o3, a2) {
        return (n2(e11) ? rI : function(t12, e12, r12, n3, o4) {
          var i3 = rI(t12, e12, r12, n3, o4);
          return i3.next().then(function(t13) {
            return t13.done ? t13.value : i3.next();
          });
        })(i2(t11), e11, r11, o3, a2);
      }, keys: rR, values: rM };
    })();
  }
  function rM(t10) {
    if (null != t10) {
      var e10 = t10["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r10 = 0;
      if (e10) return e10.call(t10);
      if ("function" == typeof t10.next) return t10;
      if (!isNaN(t10.length)) return { next: function() {
        return t10 && r10 >= t10.length && (t10 = void 0), { value: t10 && t10[r10++], done: !t10 };
      } };
    }
    throw TypeError(rA(t10) + " is not iterable");
  }
  function rR(t10) {
    var e10 = Object(t10), r10 = [];
    for (var n2 in e10) r10.unshift(n2);
    return function t11() {
      for (; r10.length; ) if ((n2 = r10.pop()) in e10) return t11.value = n2, t11.done = false, t11;
      return t11.done = true, t11;
    };
  }
  function rI(t10, e10, r10, n2, o2) {
    return new rN(rz().w(t10, e10, r10, n2), o2 || Promise);
  }
  function rN(t10, e10) {
    var r10;
    this.next || (rW(rN.prototype), rW(rN.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function() {
      return this;
    })), rW(this, "_invoke", function(n2, o2, i2) {
      function a2() {
        return new e10(function(r11, o3) {
          !(function r12(n3, o4, i3, a3) {
            try {
              var u2 = t10[n3](o4), s2 = u2.value;
              return s2 instanceof rD ? e10.resolve(s2.v).then(function(t11) {
                r12("next", t11, i3, a3);
              }, function(t11) {
                r12("throw", t11, i3, a3);
              }) : e10.resolve(s2).then(function(t11) {
                u2.value = t11, i3(u2);
              }, function(t11) {
                return r12("throw", t11, i3, a3);
              });
            } catch (t11) {
              a3(t11);
            }
          })(n2, i2, r11, o3);
        });
      }
      return r10 = r10 ? r10.then(a2, a2) : a2();
    }, true);
  }
  function rz() {
    var t10, e10, r10 = "function" == typeof Symbol ? Symbol : {}, n2 = r10.iterator || "@@iterator", o2 = r10.toStringTag || "@@toStringTag";
    function i2(r11, n3, o3, i3) {
      var s3 = Object.create((n3 && n3.prototype instanceof u2 ? n3 : u2).prototype);
      return rW(s3, "_invoke", (function(r12, n4, o4) {
        var i4, u3, s4, l3 = 0, c3 = o4 || [], f3 = false, p2 = { p: 0, n: 0, v: t10, a: h2, f: h2.bind(t10, 4), d: function(e11, r13) {
          return i4 = e11, u3 = 0, s4 = t10, p2.n = r13, a2;
        } };
        function h2(r13, n5) {
          for (u3 = r13, s4 = n5, e10 = 0; !f3 && l3 && !o5 && e10 < c3.length; e10++) {
            var o5, i5 = c3[e10], h3 = p2.p, d2 = i5[2];
            r13 > 3 ? (o5 = d2 === n5) && (s4 = i5[(u3 = i5[4]) ? 5 : (u3 = 3, 3)], i5[4] = i5[5] = t10) : i5[0] <= h3 && ((o5 = r13 < 2 && h3 < i5[1]) ? (u3 = 0, p2.v = n5, p2.n = i5[1]) : h3 < d2 && (o5 = r13 < 3 || i5[0] > n5 || n5 > d2) && (i5[4] = r13, i5[5] = n5, p2.n = d2, u3 = 0));
          }
          if (o5 || r13 > 1) return a2;
          throw f3 = true, n5;
        }
        return function(o5, c4, d2) {
          if (l3 > 1) throw TypeError("Generator is already running");
          for (f3 && 1 === c4 && h2(c4, d2), u3 = c4, s4 = d2; (e10 = u3 < 2 ? t10 : s4) || !f3; ) {
            i4 || (u3 ? u3 < 3 ? (u3 > 1 && (p2.n = -1), h2(u3, s4)) : p2.n = s4 : p2.v = s4);
            try {
              if (l3 = 2, i4) {
                if (u3 || (o5 = "next"), e10 = i4[o5]) {
                  if (!(e10 = e10.call(i4, s4))) throw TypeError("iterator result is not an object");
                  if (!e10.done) return e10;
                  s4 = e10.value, u3 < 2 && (u3 = 0);
                } else 1 === u3 && (e10 = i4.return) && e10.call(i4), u3 < 2 && (s4 = TypeError("The iterator does not provide a '" + o5 + "' method"), u3 = 1);
                i4 = t10;
              } else if ((e10 = (f3 = p2.n < 0) ? s4 : r12.call(n4, p2)) !== a2) break;
            } catch (e11) {
              i4 = t10, u3 = 1, s4 = e11;
            } finally {
              l3 = 1;
            }
          }
          return { value: e10, done: f3 };
        };
      })(r11, o3, i3), true), s3;
    }
    var a2 = {};
    function u2() {
    }
    function s2() {
    }
    function l2() {
    }
    e10 = Object.getPrototypeOf;
    var c2 = l2.prototype = u2.prototype = Object.create([][n2] ? e10(e10([][n2]())) : (rW(e10 = {}, n2, function() {
      return this;
    }), e10));
    function f2(t11) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t11, l2) : (t11.__proto__ = l2, rW(t11, o2, "GeneratorFunction")), t11.prototype = Object.create(c2), t11;
    }
    return s2.prototype = l2, rW(c2, "constructor", l2), rW(l2, "constructor", s2), s2.displayName = "GeneratorFunction", rW(l2, o2, "GeneratorFunction"), rW(c2), rW(c2, o2, "Generator"), rW(c2, n2, function() {
      return this;
    }), rW(c2, "toString", function() {
      return "[object Generator]";
    }), (rz = function() {
      return { w: i2, m: f2 };
    })();
  }
  function rW(t10, e10, r10, n2) {
    var o2 = Object.defineProperty;
    try {
      o2({}, "", {});
    } catch (t11) {
      o2 = 0;
    }
    (rW = function(t11, e11, r11, n3) {
      function i2(e12, r12) {
        rW(t11, e12, function(t12) {
          return this._invoke(e12, r12, t12);
        });
      }
      e11 ? o2 ? o2(t11, e11, { value: r11, enumerable: !n3, configurable: !n3, writable: !n3 }) : t11[e11] = r11 : (i2("next", 0), i2("throw", 1), i2("return", 2));
    })(t10, e10, r10, n2);
  }
  function rD(t10, e10) {
    this.v = t10, this.k = e10;
  }
  function rL(t10, e10, r10, n2, o2, i2, a2) {
    try {
      var u2 = t10[i2](a2), s2 = u2.value;
    } catch (t11) {
      return void r10(t11);
    }
    u2.done ? e10(s2) : Promise.resolve(s2).then(n2, o2);
  }
  function rq(t10) {
    return function() {
      var e10 = this, r10 = arguments;
      return new Promise(function(n2, o2) {
        var i2 = t10.apply(e10, r10);
        function a2(t11) {
          rL(i2, n2, o2, a2, u2, "next", t11);
        }
        function u2(t11) {
          rL(i2, n2, o2, a2, u2, "throw", t11);
        }
        a2(void 0);
      });
    };
  }
  function rB(t10, e10) {
    var r10 = Object.keys(t10);
    if (Object.getOwnPropertySymbols) {
      var n2 = Object.getOwnPropertySymbols(t10);
      e10 && (n2 = n2.filter(function(e11) {
        return Object.getOwnPropertyDescriptor(t10, e11).enumerable;
      })), r10.push.apply(r10, n2);
    }
    return r10;
  }
  function rG(t10) {
    for (var e10 = 1; e10 < arguments.length; e10++) {
      var r10 = null != arguments[e10] ? arguments[e10] : {};
      e10 % 2 ? rB(Object(r10), true).forEach(function(e11) {
        rQ(t10, e11, r10[e11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t10, Object.getOwnPropertyDescriptors(r10)) : rB(Object(r10)).forEach(function(e11) {
        Object.defineProperty(t10, e11, Object.getOwnPropertyDescriptor(r10, e11));
      });
    }
    return t10;
  }
  function rH(t10, e10) {
    for (var r10 = 0; r10 < e10.length; r10++) {
      var n2 = e10[r10];
      n2.enumerable = n2.enumerable || false, n2.configurable = true, "value" in n2 && (n2.writable = true), Object.defineProperty(t10, rZ(n2.key), n2);
    }
  }
  function r$() {
    try {
      var t10 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t11) {
    }
    return (r$ = function() {
      return !!t10;
    })();
  }
  function rY() {
    return (rY = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(t10, e10, r10) {
      var n2 = (function(t11, e11) {
        for (; !{}.hasOwnProperty.call(t11, e11) && null !== (t11 = rX(t11)); ) ;
        return t11;
      })(t10, e10);
      if (n2) {
        var o2 = Object.getOwnPropertyDescriptor(n2, e10);
        return o2.get ? o2.get.call(arguments.length < 3 ? t10 : r10) : o2.value;
      }
    }).apply(null, arguments);
  }
  function rX(t10) {
    return (rX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t11) {
      return t11.__proto__ || Object.getPrototypeOf(t11);
    })(t10);
  }
  function rK(t10, e10) {
    return (rK = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t11, e11) {
      return t11.__proto__ = e11, t11;
    })(t10, e10);
  }
  function rV(t10, e10, r10) {
    rJ(t10, e10), e10.set(t10, r10);
  }
  function rJ(t10, e10) {
    if (e10.has(t10)) throw TypeError("Cannot initialize the same private elements twice on an object");
  }
  function rQ(t10, e10, r10) {
    return (e10 = rZ(e10)) in t10 ? Object.defineProperty(t10, e10, { value: r10, enumerable: true, configurable: true, writable: true }) : t10[e10] = r10, t10;
  }
  function rZ(t10) {
    var e10 = (function(t11, e11) {
      if ("object" != rA(t11) || !t11) return t11;
      var r10 = t11[Symbol.toPrimitive];
      if (void 0 !== r10) {
        var n2 = r10.call(t11, e11 || "default");
        if ("object" != rA(n2)) return n2;
        throw TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e11 ? String : Number)(t11);
    })(t10, "string");
    return "symbol" == rA(e10) ? e10 : e10 + "";
  }
  function r0(t10, e10) {
    return t10.get(r3(t10, e10));
  }
  function r1(t10, e10, r10) {
    return t10.set(r3(t10, e10), r10), r10;
  }
  function r3(t10, e10, r10) {
    if ("function" == typeof t10 ? t10 === e10 : t10.has(e10)) return arguments.length < 3 ? e10 : r10;
    throw TypeError("Private element is not present on this object");
  }
  function r2(t10) {
    if (null != t10 && t10.error) {
      var e10 = Error(t10.message);
      throw Object.assign(e10, t10.error), e10;
    }
    return t10;
  }
  function r4(t10) {
    var e10 = t10.Expiration;
    if (e10) {
      var r10 = Math.floor((new Date(e10) - Date.now()) / 1e3);
      if (r10 > 9) return r10;
    }
  }
  function r8(t10) {
    var e10 = t10.meta, r10 = t10.allowedMetaFields, n2 = t10.querify, o2 = void 0 !== n2 && n2, i2 = null != r10 ? r10 : Object.keys(e10);
    return e10 ? Object.fromEntries(i2.filter(function(t11) {
      return null != e10[t11];
    }).map(function(t11) {
      var r11 = String(e10[t11]);
      return [o2 ? "metadata[".concat(t11, "]") : t11, r11];
    })) : {};
  }
  var r5 = { allowedMetaFields: true, limit: 6, getTemporarySecurityCredentials: false, shouldUseMultipart: function(t10) {
    return (t10.size || 0) > 104857600;
  }, retryDelays: [0, 1e3, 3e3, 5e3] }, r7 = /* @__PURE__ */ new WeakMap(), r6 = /* @__PURE__ */ new WeakMap(), r9 = /* @__PURE__ */ new WeakSet(), nt = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), nn = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ni = /* @__PURE__ */ new WeakMap(), na = /* @__PURE__ */ new WeakMap(), nu = (function(t10) {
    var e10, r10, n2, o2;
    function i2(t11, e11) {
      if (!(this instanceof i2)) throw TypeError("Cannot call a class as a function");
      r11 = i2, n3 = [t11, rG(rG({}, r5), {}, { uploadPartBytes: i2.uploadPartBytes, createMultipartUpload: null, listParts: null, abortMultipartUpload: null, completeMultipartUpload: null, signPart: null, getUploadParameters: null }, e11)], r11 = rX(r11), rJ(o3 = s2 = (function(t12, e12) {
        if (e12 && ("object" == rA(e12) || "function" == typeof e12)) return e12;
        if (void 0 !== e12) throw TypeError("Derived constructors may only return object or undefined");
        var r12 = t12;
        if (void 0 === r12) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return r12;
      })(this, r$() ? Reflect.construct(r11, n3 || [], rX(this).constructor) : r11.apply(this, n3)), r9), r9.add(o3), rV(s2, r7, void 0), rV(s2, r6, void 0), rQ(s2, "requests", void 0), rQ(s2, "uploaderEvents", void 0), rQ(s2, "uploaders", void 0), rV(s2, nt, void 0), rV(s2, ne, function(t12, e12) {
        var r12 = e12.key, n4 = e12.uploadId, o4 = s2.uppy.getFile(t12.id);
        null != o4 && s2.uppy.setFileState(t12.id, { s3Multipart: rG(rG({}, o4.s3Multipart), {}, { key: r12, uploadId: n4 }) });
      }), rV(s2, nr, function(t12) {
        return s2.uppy.getFile(t12.id) || t12;
      }), rV(s2, nn, (a2 = rq(rU().mark(function t12(e12) {
        var r12, n4, o4, i3;
        return rU().wrap(function(t13) {
          for (; ; ) switch (t13.prev = t13.next) {
            case 0:
              if (0 !== e12.length) {
                t13.next = 2;
                break;
              }
              return t13.abrupt("return", void 0);
            case 2:
              return n4 = (r12 = s2.uppy.getFilesByIds(e12).filter(function(t14) {
                return !("error" in t14 && t14.error);
              })).filter(function(t14) {
                var e13;
                return !(null != (e13 = t14.progress) && e13.uploadStarted) || !t14.isRestored;
              }), s2.uppy.emit("upload-start", n4), o4 = r12.map(function(t14) {
                if (t14.isRemote) {
                  var e13 = function() {
                    return s2.requests;
                  };
                  r0(ni, s2).call(s2, false);
                  var r13 = new AbortController(), n5 = function(e14) {
                    e14.id === t14.id && r13.abort();
                  };
                  s2.uppy.on("file-removed", n5);
                  var o5 = s2.uppy.getRequestClientForFile(t14).uploadRemoteFile(t14, r3(r9, s2, nh).call(s2, t14), { signal: r13.signal, getQueue: e13 });
                  return s2.requests.wrapSyncFunction(function() {
                    s2.uppy.off("file-removed", n5);
                  }, { priority: -1 })(), o5;
                }
                return r3(r9, s2, np).call(s2, t14);
              }), t13.next = 9, Promise.allSettled(o4);
            case 9:
              return i3 = t13.sent, r0(ni, s2).call(s2, true), t13.abrupt("return", i3);
            case 12:
            case "end":
              return t13.stop();
          }
        }, t12);
      })), function(t12) {
        return a2.apply(this, arguments);
      })), rV(s2, no, function() {
        var t12;
        null == (t12 = r0(r6, s2)) || t12.setCompanionHeaders(s2.opts.headers);
      }), rV(s2, ni, function(t12) {
        var e12 = s2.uppy.getState().capabilities;
        s2.uppy.setState({ capabilities: rG(rG({}, e12), {}, { resumableUploads: t12 }) });
      }), rV(s2, na, function() {
        r0(ni, s2).call(s2, true);
      }), s2.type = "uploader", s2.id = s2.opts.id || "AwsS3Multipart", r3(r9, s2, ns).call(s2, e11);
      for (var r11, n3, o3, a2, u2, s2, l2 = { createMultipartUpload: s2.createMultipartUpload, listParts: s2.listParts, abortMultipartUpload: s2.abortMultipartUpload, completeMultipartUpload: s2.completeMultipartUpload, signPart: null != e11 && e11.getTemporarySecurityCredentials ? s2.createSignedURL : s2.signPart, getUploadParameters: null != e11 && e11.getTemporarySecurityCredentials ? s2.createSignedURL : s2.getUploadParameters }, c2 = 0, f2 = Object.keys(l2); c2 < f2.length; c2++) {
        var p2 = f2[c2];
        null == s2.opts[p2] && (s2.opts[p2] = l2[p2].bind(s2));
      }
      return s2.requests = null != (u2 = s2.opts.rateLimitedQueue) ? u2 : new t2(s2.opts.limit), r1(r7, s2, new rx(s2.requests, s2.opts, r0(ne, s2), r0(nr, s2))), s2.uploaders = /* @__PURE__ */ Object.create(null), s2.uploaderEvents = /* @__PURE__ */ Object.create(null), s2;
    }
    if ("function" != typeof t10 && null !== t10) throw TypeError("Super expression must either be null or a function");
    return i2.prototype = Object.create(t10 && t10.prototype, { constructor: { value: i2, writable: true, configurable: true } }), Object.defineProperty(i2, "prototype", { writable: false }), t10 && rK(i2, t10), n2 = [{ key: /* @__PURE__ */ Symbol.for("uppy test: getClient"), value: function() {
      return r0(r6, this);
    } }, { key: "setOptions", value: function(t11) {
      var e11, r11, n3;
      r0(r7, this).setOptions(t11), (e11 = "setOptions", r11 = this, n3 = rY(rX(i2.prototype), e11, r11), "function" == typeof n3 ? function(t12) {
        return n3.apply(r11, t12);
      } : n3)([t11]), r3(r9, this, ns).call(this, t11);
    } }, { key: "resetUploaderReferences", value: function(t11, e11) {
      this.uploaders[t11] && (this.uploaders[t11].abort({ really: (null == e11 ? void 0 : e11.abort) || false }), this.uploaders[t11] = null), this.uploaderEvents[t11] && (this.uploaderEvents[t11].remove(), this.uploaderEvents[t11] = null);
    } }, { key: "createMultipartUpload", value: function(t11, e11) {
      r3(r9, this, nl).call(this, "createMultipartUpload"), e1(e11);
      var r11 = t9(this.opts.allowedMetaFields, t11.meta), n3 = r8({ meta: t11.meta, allowedMetaFields: r11 });
      return r0(r6, this).post("s3/multipart", { filename: t11.name, type: t11.type, metadata: n3 }, { signal: e11 }).then(r2);
    } }, { key: "listParts", value: function(t11, e11, r11) {
      var n3, o3 = e11.key, i3 = e11.uploadId, a2 = e11.signal;
      null != a2 || (a2 = r11), r3(r9, this, nl).call(this, "listParts"), e1(a2);
      var u2 = encodeURIComponent(o3);
      return r0(r6, this).get("s3/multipart/".concat(encodeURIComponent(i3), "?key=").concat(u2), { signal: a2 }).then(r2);
    } }, { key: "completeMultipartUpload", value: function(t11, e11, r11) {
      var n3, o3 = e11.key, i3 = e11.uploadId, a2 = e11.parts, u2 = e11.signal;
      null != u2 || (u2 = r11), r3(r9, this, nl).call(this, "completeMultipartUpload"), e1(u2);
      var s2 = encodeURIComponent(o3), l2 = encodeURIComponent(i3);
      return r0(r6, this).post("s3/multipart/".concat(l2, "/complete?key=").concat(s2), { parts: a2.map(function(t12) {
        return { ETag: t12.ETag, PartNumber: t12.PartNumber };
      }) }, { signal: u2 }).then(r2);
    } }, { key: "createSignedURL", value: (e10 = rq(rU().mark(function t11(e11, r11) {
      var n3, o3, i3, a2, u2;
      return rU().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            return t12.next = 2, r3(r9, this, nc).call(this, r11);
          case 2:
            return o3 = r4((n3 = t12.sent).credentials) || 604800, i3 = r11.uploadId, a2 = r11.key, u2 = r11.partNumber, t12.t0 = o3, t12.t1 = {}, t12.t2 = "", t12.next = 10, (function(t13) {
              return eO.apply(this, arguments);
            })({ accountKey: n3.credentials.AccessKeyId, accountSecret: n3.credentials.SecretAccessKey, sessionToken: n3.credentials.SessionToken, expires: o3, bucketName: n3.bucket, Region: n3.region, Key: null != a2 ? a2 : "".concat(crypto.randomUUID(), "-").concat(e11.name), uploadId: i3, partNumber: u2 });
          case 10:
            return t12.t3 = t12.sent, t12.t4 = t12.t2.concat.call(t12.t2, t12.t3), t12.t5 = { "Content-Type": e11.type }, t12.abrupt("return", { method: "PUT", expires: t12.t0, fields: t12.t1, url: t12.t4, headers: t12.t5 });
          case 14:
          case "end":
            return t12.stop();
        }
      }, t11, this);
    })), function(t11, r11) {
      return e10.apply(this, arguments);
    }) }, { key: "signPart", value: function(t11, e11) {
      var r11 = e11.uploadId, n3 = e11.key, o3 = e11.partNumber, i3 = e11.signal;
      if (r3(r9, this, nl).call(this, "signPart"), e1(i3), null == r11 || null == n3 || null == o3) throw Error("Cannot sign without a key, an uploadId, and a partNumber");
      var a2 = encodeURIComponent(n3);
      return r0(r6, this).get("s3/multipart/".concat(encodeURIComponent(r11), "/").concat(o3, "?key=").concat(a2), { signal: i3 }).then(r2);
    } }, { key: "abortMultipartUpload", value: function(t11, e11) {
      var r11 = e11.key, n3 = e11.uploadId, o3 = e11.signal;
      r3(r9, this, nl).call(this, "abortMultipartUpload");
      var i3 = encodeURIComponent(r11), a2 = encodeURIComponent(n3);
      return r0(r6, this).delete("s3/multipart/".concat(a2, "?key=").concat(i3), void 0, { signal: o3 }).then(r2);
    } }, { key: "getUploadParameters", value: function(t11, e11) {
      r3(r9, this, nl).call(this, "getUploadParameters");
      var r11 = t11.meta, n3 = r11.type, o3 = new URLSearchParams(rG({ filename: r11.name, type: n3 }, r8({ meta: r11, allowedMetaFields: t9(this.opts.allowedMetaFields, t11.meta), querify: true })));
      return r0(r6, this).get("s3/params?".concat(o3), e11);
    } }, { key: "install", value: function() {
      r0(ni, this).call(this, true), this.uppy.addPreProcessor(r0(no, this)), this.uppy.addUploader(r0(nn, this)), this.uppy.on("cancel-all", r0(na, this));
    } }, { key: "uninstall", value: function() {
      this.uppy.removePreProcessor(r0(no, this)), this.uppy.removeUploader(r0(nn, this)), this.uppy.off("cancel-all", r0(na, this));
    } }], o2 = [{ key: "uploadPartBytes", value: (r10 = rq(rU().mark(function t11(e11) {
      var r11, n3, o3, i3, a2, u2, s2, l2, c2, f2, p2, h2;
      return rU().wrap(function(t12) {
        for (; ; ) switch (t12.prev = t12.next) {
          case 0:
            if (n3 = (r11 = e11.signature).url, o3 = r11.expires, i3 = r11.headers, u2 = void 0 === (a2 = r11.method) ? "PUT" : a2, s2 = e11.body, c2 = void 0 === (l2 = e11.size) ? s2.size : l2, f2 = e11.onProgress, p2 = e11.onComplete, e1(h2 = e11.signal), null != n3) {
              t12.next = 4;
              break;
            }
            throw Error("Cannot upload to an undefined URL");
          case 4:
            return t12.abrupt("return", new Promise(function(t13, e12) {
              var r12 = new XMLHttpRequest();
              function a3() {
                r12.abort();
              }
              function l3() {
                null == h2 || h2.removeEventListener("abort", a3);
              }
              r12.open(u2, n3, true), i3 && Object.keys(i3).forEach(function(t14) {
                r12.setRequestHeader(t14, i3[t14]);
              }), r12.responseType = "text", "number" == typeof o3 && (r12.timeout = 1e3 * o3), null == h2 || h2.addEventListener("abort", a3), r12.upload.addEventListener("progress", function(t14) {
                f2(t14);
              }), r12.addEventListener("abort", function() {
                l3(), e12(ee());
              }), r12.addEventListener("timeout", function() {
                l3();
                var t14 = Error("Request has expired");
                t14.source = { status: 403 }, e12(t14);
              }), r12.addEventListener("load", function() {
                if (l3(), 403 === r12.status && r12.responseText.includes("<Message>Request has expired</Message>")) {
                  var n4 = Error("Request has expired");
                  n4.source = r12, e12(n4);
                  return;
                }
                if (r12.status < 200 || r12.status >= 300) {
                  var o4 = Error("Non 2xx");
                  o4.source = r12, e12(o4);
                  return;
                }
                null == f2 || f2({ loaded: c2, lengthComputable: true });
                var i4, a4 = r12.getAllResponseHeaders().trim().split(/[\r\n]+/), s3 = { __proto__: null }, h3 = (function(t14, e13) {
                  var r13 = "undefined" != typeof Symbol && t14[Symbol.iterator] || t14["@@iterator"];
                  if (!r13) {
                    if (Array.isArray(t14) || (r13 = (function(t15, e14) {
                      if (t15) {
                        if ("string" == typeof t15) return rC(t15, void 0);
                        var r14 = {}.toString.call(t15).slice(8, -1);
                        return "Object" === r14 && t15.constructor && (r14 = t15.constructor.name), "Map" === r14 || "Set" === r14 ? Array.from(t15) : "Arguments" === r14 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r14) ? rC(t15, e14) : void 0;
                      }
                    })(t14))) {
                      r13 && (t14 = r13);
                      var n5 = 0, o5 = function() {
                      };
                      return { s: o5, n: function() {
                        return n5 >= t14.length ? { done: true } : { done: false, value: t14[n5++] };
                      }, e: function(t15) {
                        throw t15;
                      }, f: o5 };
                    }
                    throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                  }
                  var i5, a5 = true, u3 = false;
                  return { s: function() {
                    r13 = r13.call(t14);
                  }, n: function() {
                    var t15 = r13.next();
                    return a5 = t15.done, t15;
                  }, e: function(t15) {
                    u3 = true, i5 = t15;
                  }, f: function() {
                    try {
                      a5 || null == r13.return || r13.return();
                    } finally {
                      if (u3) throw i5;
                    }
                  } };
                })(a4);
                try {
                  for (h3.s(); !(i4 = h3.n()).done; ) {
                    var d2 = i4.value.split(": "), y2 = d2.shift(), v2 = d2.join(": ");
                    s3[y2] = v2;
                  }
                } catch (t14) {
                  h3.e(t14);
                } finally {
                  h3.f();
                }
                var m2 = s3.etag, b2 = s3.location;
                if ("POST" === u2.toUpperCase() && null == b2 && console.error("@uppy/aws-s3: Could not read the Location header. This likely means CORS is not configured correctly on the S3 Bucket. See https://uppy.io/docs/aws-s3/#setting-up-your-s3-bucket"), null == m2) return void console.error("@uppy/aws-s3: Could not read the ETag header. This likely means CORS is not configured correctly on the S3 Bucket. See https://uppy.io/docs/aws-s3/#setting-up-your-s3-bucket");
                null == p2 || p2(m2), t13(rG(rG({}, s3), {}, { ETag: m2 }));
              }), r12.addEventListener("error", function(t14) {
                l3();
                var r13 = Error("Unknown error");
                r13.source = t14.target, e12(r13);
              }), r12.send(s2);
            }));
          case 5:
          case "end":
            return t12.stop();
        }
      }, t11);
    })), function(t11) {
      return r10.apply(this, arguments);
    }) }], n2 && rH(i2.prototype, n2), o2 && rH(i2, o2), Object.defineProperty(i2, "prototype", { writable: false }), i2;
  })(tF);
  function ns(t10) {
    null != t10 && ("endpoint" in t10 || "companionUrl" in t10 || "headers" in t10 || "companionHeaders" in t10 || "cookiesRule" in t10 || "companionCookiesRule" in t10) && ("companionUrl" in t10 && !("endpoint" in t10) && this.uppy.log("`companionUrl` option has been removed in @uppy/aws-s3, use `endpoint` instead.", "warning"), "companionHeaders" in t10 && !("headers" in t10) && this.uppy.log("`companionHeaders` option has been removed in @uppy/aws-s3, use `headers` instead.", "warning"), "companionCookiesRule" in t10 && !("cookiesRule" in t10) && this.uppy.log("`companionCookiesRule` option has been removed in @uppy/aws-s3, use `cookiesRule` instead.", "warning"), "endpoint" in t10 ? r1(r6, this, new tg(this.uppy, { pluginId: this.id, provider: "AWS", companionUrl: this.opts.endpoint, companionHeaders: this.opts.headers, companionCookiesRule: this.opts.cookiesRule })) : ("headers" in t10 && r0(no, this).call(this), "cookiesRule" in t10 && (r0(r6, this).opts.companionCookiesRule = t10.cookiesRule)));
  }
  function nl(t10) {
    if (!r0(r6, this)) throw Error("Expected a `endpoint` option containing a URL, or if you are not using Companion, a custom `".concat(t10, "` implementation."));
  }
  function nc(t10) {
    return nf.apply(this, arguments);
  }
  function nf() {
    return (nf = rq(rU().mark(function t10(e10) {
      var r10, n2 = this;
      return rU().wrap(function(t11) {
        for (; ; ) switch (t11.prev = t11.next) {
          case 0:
            if (e1(null == e10 ? void 0 : e10.signal), null != r0(nt, this)) {
              t11.next = 12;
              break;
            }
            return true === (r10 = this.opts.getTemporarySecurityCredentials) ? (r3(r9, this, nl).call(this, "getTemporarySecurityCredentials"), r1(nt, this, r0(r6, this).get("s3/sts", e10).then(r2))) : r1(nt, this, r10(e10)), t11.t0 = r1, t11.t1 = nt, t11.t2 = this, t11.next = 9, r0(nt, this);
          case 9:
            t11.t3 = t11.sent, (0, t11.t0)(t11.t1, t11.t2, t11.t3), setTimeout(function() {
              r1(nt, n2, null);
            }, 500 * (r4(r0(nt, this).credentials) || 0));
          case 12:
            return t11.abrupt("return", r0(nt, this));
          case 13:
          case "end":
            return t11.stop();
        }
      }, t10, this);
    }))).apply(this, arguments);
  }
  function np(t10) {
    var e10 = this;
    return new Promise(function(r10, n2) {
      var o2 = new eV(t10.data, rG({ companionComm: r0(r7, e10), log: function() {
        var t11;
        return (t11 = e10.uppy).log.apply(t11, arguments);
      }, getChunkSize: e10.opts.getChunkSize ? e10.opts.getChunkSize.bind(e10) : void 0, onProgress: function(r11, n3) {
        var o3, i3 = e10.uppy.getFile(t10.id);
        e10.uppy.emit("upload-progress", i3, { uploadStarted: null != (o3 = i3.progress.uploadStarted) ? o3 : 0, bytesUploaded: r11, bytesTotal: n3 });
      }, onError: function(r11) {
        e10.uppy.log(r11), e10.uppy.emit("upload-error", t10, r11), e10.resetUploaderReferences(t10.id), n2(r11);
      }, onSuccess: function(n3) {
        var o3 = { body: rG({}, n3), status: 200, uploadURL: n3.location };
        e10.resetUploaderReferences(t10.id), e10.uppy.emit("upload-success", r0(nr, e10).call(e10, t10), o3), n3.location && e10.uppy.log("Download ".concat(t10.name, " from ").concat(n3.location)), r10(void 0);
      }, onPartComplete: function(r11) {
        e10.uppy.emit("s3-multipart:part-uploaded", r0(nr, e10).call(e10, t10), r11);
      }, file: t10, shouldUseMultipart: e10.opts.shouldUseMultipart }, t10.s3Multipart));
      e10.uploaders[t10.id] = o2;
      var i2 = new tz(e10.uppy);
      e10.uploaderEvents[t10.id] = i2, i2.onFileRemove(t10.id, function(n3) {
        o2.abort(), e10.resetUploaderReferences(t10.id, { abort: true }), r10("upload ".concat(n3, " was removed"));
      }), i2.onCancelAll(t10.id, function() {
        o2.abort(), e10.resetUploaderReferences(t10.id, { abort: true }), r10("upload ".concat(t10.id, " was canceled"));
      }), i2.onFilePause(t10.id, function(t11) {
        t11 ? o2.pause() : o2.start();
      }), i2.onPauseAll(t10.id, function() {
        o2.pause();
      }), i2.onResumeAll(t10.id, function() {
        o2.start();
      }), o2.start();
    });
  }
  function nh(t10) {
    var e10;
    return rG(rG({}, null == (e10 = t10.remote) ? void 0 : e10.body), {}, { protocol: "s3-multipart", size: t10.data.size, metadata: t10.meta });
  }
  rQ(nu, "VERSION", "5.0.1");
}, 83299: (t) => {
  function e(t2, e2) {
    "boolean" == typeof e2 && (e2 = { forever: e2 }), this._originalTimeouts = JSON.parse(JSON.stringify(t2)), this._timeouts = t2, this._options = e2 || {}, this._maxRetryTime = e2 && e2.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeoutCb = null, this._timeout = null, this._operationStart = null, this._timer = null, this._options.forever && (this._cachedTimeouts = this._timeouts.slice(0));
  }
  t.exports = e, e.prototype.reset = function() {
    this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0);
  }, e.prototype.stop = function() {
    this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null;
  }, e.prototype.retry = function(t2) {
    if (this._timeout && clearTimeout(this._timeout), !t2) return false;
    var e2 = (/* @__PURE__ */ new Date()).getTime();
    if (t2 && e2 - this._operationStart >= this._maxRetryTime) return this._errors.push(t2), this._errors.unshift(Error("RetryOperation timeout occurred")), false;
    this._errors.push(t2);
    var r = this._timeouts.shift();
    if (void 0 === r) if (!this._cachedTimeouts) return false;
    else this._errors.splice(0, this._errors.length - 1), r = this._cachedTimeouts.slice(-1);
    var n = this;
    return this._timer = setTimeout(function() {
      n._attempts++, n._operationTimeoutCb && (n._timeout = setTimeout(function() {
        n._operationTimeoutCb(n._attempts);
      }, n._operationTimeout), n._options.unref && n._timeout.unref()), n._fn(n._attempts);
    }, r), this._options.unref && this._timer.unref(), true;
  }, e.prototype.attempt = function(t2, e2) {
    this._fn = t2, e2 && (e2.timeout && (this._operationTimeout = e2.timeout), e2.cb && (this._operationTimeoutCb = e2.cb));
    var r = this;
    this._operationTimeoutCb && (this._timeout = setTimeout(function() {
      r._operationTimeoutCb();
    }, r._operationTimeout)), this._operationStart = (/* @__PURE__ */ new Date()).getTime(), this._fn(this._attempts);
  }, e.prototype.try = function(t2) {
    console.log("Using RetryOperation.try() is deprecated"), this.attempt(t2);
  }, e.prototype.start = function(t2) {
    console.log("Using RetryOperation.start() is deprecated"), this.attempt(t2);
  }, e.prototype.start = e.prototype.try, e.prototype.errors = function() {
    return this._errors;
  }, e.prototype.attempts = function() {
    return this._attempts;
  }, e.prototype.mainError = function() {
    if (0 === this._errors.length) return null;
    for (var t2 = {}, e2 = null, r = 0, n = 0; n < this._errors.length; n++) {
      var o = this._errors[n], i = o.message, a = (t2[i] || 0) + 1;
      t2[i] = a, a >= r && (e2 = o, r = a);
    }
    return e2;
  };
}, 89723: (t, e, r) => {
  var n = r(19773), o = r(22363);
  t.exports = function(t2) {
    return "symbol" == typeof t2 || o(t2) && "[object Symbol]" == n(t2);
  };
}, 93095: (t) => {
  t.exports = function() {
    var t2 = {}, e = t2._fns = {};
    return t2.emit = function(t3, r, n, o, i, a, u) {
      var s = (function(t4) {
        for (var r2 = e[t4] ? e[t4] : [], n2 = t4.indexOf(":"), o2 = -1 === n2 ? [t4] : [t4.substring(0, n2), t4.substring(n2 + 1)], i2 = Object.keys(e), a2 = 0, u2 = i2.length; a2 < u2; a2++) {
          var s2 = i2[a2];
          if ("*" === s2 && (r2 = r2.concat(e[s2])), 2 === o2.length && o2[0] === s2) {
            r2 = r2.concat(e[s2]);
            break;
          }
        }
        return r2;
      })(t3);
      s.length && (function(t4, e2, r2) {
        for (var n2 = 0, o2 = e2.length; n2 < o2 && e2[n2]; n2++) e2[n2].event = t4, e2[n2].apply(e2[n2], r2);
      })(t3, s, [r, n, o, i, a, u]);
    }, t2.on = function(t3, r) {
      e[t3] || (e[t3] = []), e[t3].push(r);
    }, t2.once = function(e2, r) {
      this.on(e2, function n() {
        r.apply(this, arguments), t2.off(e2, n);
      });
    }, t2.off = function(t3, e2) {
      var r = [];
      if (t3 && e2) for (var n = this._fns[t3], o = 0, i = n ? n.length : 0; o < i; o++) n[o] !== e2 && r.push(n[o]);
      r.length ? this._fns[t3] = r : delete this._fns[t3];
    }, t2;
  };
}, 96875: (t, e, r) => {
  t.exports = r(61737);
} }]);
