;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "bbe369d5-211c-d66c-9d80-0c882c4cc003");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 45646, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(470645), n = e.i(760853), i = e.i(24790);
  let a = (0, e.i(216912).f)(function(e2, a2) {
    let { onClose: o } = (0, n.p)(), u = (0, n.u)();
    return (0, t.jsx)(i.f, { size: "sm", onClick: o, className: (0, r.f)("chakra-popover__close-btn", e2.className), __css: u.closeButton, ref: a2, ...e2 });
  });
  a.displayName = "PopoverCloseButton", e.s(["f", 0, a]);
}, 28561, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true });
  for (var n = "u" > typeof window && /Mac|iPod|iPhone|iPad/.test(window.navigator.platform), i = { alt: "altKey", control: "ctrlKey", meta: "metaKey", shift: "shiftKey" }, a = { add: "+", break: "pause", cmd: "meta", command: "meta", ctl: "control", ctrl: "control", del: "delete", down: "arrowdown", esc: "escape", ins: "insert", left: "arrowleft", mod: n ? "meta" : "control", opt: "alt", option: "alt", return: "enter", right: "arrowright", space: " ", spacebar: " ", up: "arrowup", win: "meta", windows: "meta" }, o = { backspace: 8, tab: 9, enter: 13, shift: 16, control: 17, alt: 18, pause: 19, capslock: 20, escape: 27, " ": 32, pageup: 33, pagedown: 34, end: 35, home: 36, arrowleft: 37, arrowup: 38, arrowright: 39, arrowdown: 40, insert: 45, delete: 46, meta: 91, numlock: 144, scrolllock: 145, ";": 186, "=": 187, ",": 188, "-": 189, ".": 190, "/": 191, "`": 192, "[": 219, "\\": 220, "]": 221, "'": 222 }, u = 1; u < 20; u++) o["f" + u] = 111 + u;
  function l(e2, t2, r2) {
    !t2 || "byKey" in t2 || (r2 = t2, t2 = null), Array.isArray(e2) || (e2 = [e2]);
    var n2 = e2.map(function(e3) {
      return s(e3, t2);
    }), i2 = function(e3) {
      return n2.some(function(t3) {
        return c(t3, e3);
      });
    };
    return null == r2 ? i2 : i2(r2);
  }
  function s(e2, t2) {
    var r2 = t2 && t2.byKey, n2 = {}, u2 = (e2 = e2.replace("++", "+add")).split("+"), l2 = u2.length;
    for (var s2 in i) n2[i[s2]] = false;
    var c2 = true, m = false, p = void 0;
    try {
      for (var v, g = u2[Symbol.iterator](); !(c2 = (v = g.next()).done); c2 = true) {
        var b = v.value, y = b.endsWith("?") && b.length > 1;
        y && (b = b.slice(0, -1));
        var h = f(b), _ = i[h];
        if (b.length > 1 && !_ && !a[b] && !o[h]) throw TypeError('Unknown modifier: "' + b + '"');
        1 !== l2 && _ || (r2 ? n2.key = h : n2.which = d(b)), _ && (n2[_] = !y || null);
      }
    } catch (e3) {
      m = true, p = e3;
    } finally {
      try {
        !c2 && g.return && g.return();
      } finally {
        if (m) throw p;
      }
    }
    return n2;
  }
  function c(e2, t2) {
    for (var r2 in e2) {
      var n2 = e2[r2], i2 = void 0;
      if (null != n2 && (null != (i2 = "key" === r2 && null != t2.key ? t2.key.toLowerCase() : "which" === r2 ? 91 === n2 && 93 === t2.which ? 91 : t2.which : t2[r2]) || false !== n2) && i2 !== n2) return false;
    }
    return true;
  }
  function d(e2) {
    return o[e2 = f(e2)] || e2.toUpperCase().charCodeAt(0);
  }
  function f(e2) {
    return a[e2 = e2.toLowerCase()] || e2;
  }
  r.default = l, r.isHotkey = l, r.isCodeHotkey = function(e2, t2) {
    return l(e2, t2);
  }, r.isKeyHotkey = function(e2, t2) {
    return l(e2, { byKey: true }, t2);
  }, r.parseHotkey = s, r.compareHotkey = c, r.toKeyCode = d, r.toKeyName = f;
}, 628513, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  }, o = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || n(t2, e2, r2);
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = r.z = void 0;
  let u = a(e.r(647362));
  r.z = u, r.default = u, o(e.r(647362), r);
  for (var l = Object.getOwnPropertyNames(r), s = 0; s < l.length; s++) {
    var c, d = Object.getOwnPropertyDescriptor(r, l[s]);
    if (d && d.get && d.configurable) {
      try {
        c = d.get();
      } catch (e2) {
        continue;
      }
      void 0 !== c && Object.defineProperty(r, l[s], { value: c, writable: false, enumerable: d.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 516312, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.slugify = r.toUpperCase = r.toLowerCase = r.trim = r.normalize = r.overwrite = r.mime = r.properties = r.property = r.endsWith = r.startsWith = r.includes = r.uppercase = r.lowercase = r.regex = r.length = r.minLength = r.maxLength = r.size = r.minSize = r.maxSize = r.multipleOf = r.nonnegative = r.nonpositive = r.negative = r.positive = r.gte = r.gt = r.lte = r.lt = void 0;
  var n = e.r(571303);
  Object.defineProperty(r, "lt", { enumerable: true, get: function() {
    return n._lt;
  } }), Object.defineProperty(r, "lte", { enumerable: true, get: function() {
    return n._lte;
  } }), Object.defineProperty(r, "gt", { enumerable: true, get: function() {
    return n._gt;
  } }), Object.defineProperty(r, "gte", { enumerable: true, get: function() {
    return n._gte;
  } }), Object.defineProperty(r, "positive", { enumerable: true, get: function() {
    return n._positive;
  } }), Object.defineProperty(r, "negative", { enumerable: true, get: function() {
    return n._negative;
  } }), Object.defineProperty(r, "nonpositive", { enumerable: true, get: function() {
    return n._nonpositive;
  } }), Object.defineProperty(r, "nonnegative", { enumerable: true, get: function() {
    return n._nonnegative;
  } }), Object.defineProperty(r, "multipleOf", { enumerable: true, get: function() {
    return n._multipleOf;
  } }), Object.defineProperty(r, "maxSize", { enumerable: true, get: function() {
    return n._maxSize;
  } }), Object.defineProperty(r, "minSize", { enumerable: true, get: function() {
    return n._minSize;
  } }), Object.defineProperty(r, "size", { enumerable: true, get: function() {
    return n._size;
  } }), Object.defineProperty(r, "maxLength", { enumerable: true, get: function() {
    return n._maxLength;
  } }), Object.defineProperty(r, "minLength", { enumerable: true, get: function() {
    return n._minLength;
  } }), Object.defineProperty(r, "length", { enumerable: true, get: function() {
    return n._length;
  } }), Object.defineProperty(r, "regex", { enumerable: true, get: function() {
    return n._regex;
  } }), Object.defineProperty(r, "lowercase", { enumerable: true, get: function() {
    return n._lowercase;
  } }), Object.defineProperty(r, "uppercase", { enumerable: true, get: function() {
    return n._uppercase;
  } }), Object.defineProperty(r, "includes", { enumerable: true, get: function() {
    return n._includes;
  } }), Object.defineProperty(r, "startsWith", { enumerable: true, get: function() {
    return n._startsWith;
  } }), Object.defineProperty(r, "endsWith", { enumerable: true, get: function() {
    return n._endsWith;
  } }), Object.defineProperty(r, "property", { enumerable: true, get: function() {
    return n._property;
  } }), Object.defineProperty(r, "properties", { enumerable: true, get: function() {
    return n._properties;
  } }), Object.defineProperty(r, "mime", { enumerable: true, get: function() {
    return n._mime;
  } }), Object.defineProperty(r, "overwrite", { enumerable: true, get: function() {
    return n._overwrite;
  } }), Object.defineProperty(r, "normalize", { enumerable: true, get: function() {
    return n._normalize;
  } }), Object.defineProperty(r, "trim", { enumerable: true, get: function() {
    return n._trim;
  } }), Object.defineProperty(r, "toLowerCase", { enumerable: true, get: function() {
    return n._toLowerCase;
  } }), Object.defineProperty(r, "toUpperCase", { enumerable: true, get: function() {
    return n._toUpperCase;
  } }), Object.defineProperty(r, "slugify", { enumerable: true, get: function() {
    return n._slugify;
  } });
  for (var i = Object.getOwnPropertyNames(r), a = 0; a < i.length; a++) {
    var o, u = Object.getOwnPropertyDescriptor(r, i[a]);
    if (u && u.get && u.configurable) {
      try {
        o = u.get();
      } catch (e2) {
        continue;
      }
      void 0 !== o && Object.defineProperty(r, i[a], { value: o, writable: false, enumerable: u.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 946310, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.string = function(e2) {
    return o._coercedString(u.ZodString, e2);
  }, r.number = function(e2) {
    return o._coercedNumber(u.ZodNumber, e2);
  }, r.boolean = function(e2) {
    return o._coercedBoolean(u.ZodBoolean, e2);
  }, r.bigint = function(e2) {
    return o._coercedBigint(u.ZodBigInt, e2);
  }, r.date = function(e2) {
    return o._coercedDate(u.ZodDate, e2);
  };
  let o = a(e.r(571303)), u = a(e.r(873716));
  for (var l = Object.getOwnPropertyNames(r), s = 0; s < l.length; s++) {
    var c, d = Object.getOwnPropertyDescriptor(r, l[s]);
    if (d && d.get && d.configurable) {
      try {
        c = d.get();
      } catch (e2) {
        continue;
      }
      void 0 !== c && Object.defineProperty(r, l[s], { value: c, writable: false, enumerable: d.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 761547, (e, t, r) => {
  "use strict";
  var n, i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), a = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), o = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && i(t2, e2, r2);
    return a(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.ZodFirstPartyTypeKind = r.config = r.$brand = r.ZodIssueCode = void 0, r.setErrorMap = function(e2) {
    u.config({ customError: e2 });
  }, r.getErrorMap = function() {
    return u.config().customError;
  };
  let u = o(e.r(571303));
  r.ZodIssueCode = { invalid_type: "invalid_type", too_big: "too_big", too_small: "too_small", invalid_format: "invalid_format", not_multiple_of: "not_multiple_of", unrecognized_keys: "unrecognized_keys", invalid_union: "invalid_union", invalid_key: "invalid_key", invalid_element: "invalid_element", invalid_value: "invalid_value", custom: "custom" };
  var l = e.r(571303);
  Object.defineProperty(r, "$brand", { enumerable: true, get: function() {
    return l.$brand;
  } }), Object.defineProperty(r, "config", { enumerable: true, get: function() {
    return l.config;
  } }), n || (r.ZodFirstPartyTypeKind = n = {});
  for (var s = Object.getOwnPropertyNames(r), c = 0; c < s.length; c++) {
    var d, f = Object.getOwnPropertyDescriptor(r, s[c]);
    if (f && f.get && f.configurable) {
      try {
        d = f.get();
      } catch (e2) {
        continue;
      }
      void 0 !== d && Object.defineProperty(r, s[c], { value: d, writable: false, enumerable: f.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 541468, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.deepPartial = function(e2) {
    return (0, o.visit)(e2, { object: (e3) => e3.partial(), union: (e3) => {
      let t2 = e3._zod.def;
      return void 0 === t2.discriminator ? e3 : u.union(t2.options);
    } });
  };
  let o = e.r(591569), u = a(e.r(873716));
  for (var l = Object.getOwnPropertyNames(r), s = 0; s < l.length; s++) {
    var c, d = Object.getOwnPropertyDescriptor(r, l[s]);
    if (d && d.get && d.configurable) {
      try {
        c = d.get();
      } catch (e2) {
        continue;
      }
      void 0 !== c && Object.defineProperty(r, l[s], { value: c, writable: false, enumerable: d.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 24486, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.ZodRealError = r.ZodError = void 0;
  let o = a(e.r(571303)), u = e.r(571303), l = a(e.r(77331)), s = new WeakSet([Object.prototype, Error.prototype]);
  function c(e2, t2, r2) {
    Object.defineProperty(e2, t2, { configurable: true, enumerable: false, get() {
      let e3 = r2(this);
      return Object.defineProperty(this, t2, { value: e3, configurable: true, writable: true }), e3;
    }, set(e3) {
      Object.defineProperty(this, t2, { value: e3, configurable: true, writable: true });
    } });
  }
  let d = (e2, t2) => {
    u.$ZodError.init(e2, t2), e2.name = "ZodError";
    let r2 = Object.getPrototypeOf(e2);
    s.has(r2) || (s.add(r2), c(r2, "format", (e3) => (t3) => o.formatError(e3, t3)), c(r2, "flatten", (e3) => (t3) => o.flattenError(e3, t3)), c(r2, "addIssue", (e3) => (t3) => {
      e3.issues.push(t3), e3.message = JSON.stringify(e3.issues, l.jsonStringifyReplacer, 2);
    }), c(r2, "addIssues", (e3) => (t3) => {
      e3.issues.push(...t3), e3.message = JSON.stringify(e3.issues, l.jsonStringifyReplacer, 2);
    }), Object.defineProperty(r2, "isEmpty", { configurable: true, enumerable: false, get() {
      return 0 === this.issues.length;
    } }));
  };
  r.ZodError = o.$constructor("ZodError", d), r.ZodRealError = o.$constructor("ZodError", d, void 0, { Parent: Error });
  for (var f = Object.getOwnPropertyNames(r), m = 0; m < f.length; m++) {
    var p, v = Object.getOwnPropertyDescriptor(r, f[m]);
    if (v && v.get && v.configurable) {
      try {
        p = v.get();
      } catch (e2) {
        continue;
      }
      void 0 !== p && Object.defineProperty(r, f[m], { value: p, writable: false, enumerable: v.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 647362, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  }, o = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || n(t2, e2, r2);
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.coerce = r.iso = r.ZodISODuration = r.ZodISOTime = r.ZodISODate = r.ZodISODateTime = r.locales = r.output = r.input = r.deepPartial = r.fromJSONSchema = r.toJSONSchema = r.getDiscriminatedOption = r.ZodCompileUnsupportedError = r.ZodCompileAsyncError = r.withParser = r.compile = r.toZod = r.INVALID = r.NEVER = r.util = r.TimePrecision = r.flattenError = r.formatError = r.prettifyError = r.treeifyError = r.regexes = r.clone = r.$brand = r.$input = r.$output = r.memoizer = r.config = r.registry = r.globalRegistry = r.core = void 0, r.core = a(e.r(571303)), o(e.r(873716), r), o(e.r(516312), r), o(e.r(24486), r), o(e.r(863978), r), o(e.r(761547), r);
  var u = e.r(571303);
  Object.defineProperty(r, "globalRegistry", { enumerable: true, get: function() {
    return u.globalRegistry;
  } }), Object.defineProperty(r, "registry", { enumerable: true, get: function() {
    return u.registry;
  } }), Object.defineProperty(r, "config", { enumerable: true, get: function() {
    return u.config;
  } }), Object.defineProperty(r, "memoizer", { enumerable: true, get: function() {
    return u.memoizer;
  } }), Object.defineProperty(r, "$output", { enumerable: true, get: function() {
    return u.$output;
  } }), Object.defineProperty(r, "$input", { enumerable: true, get: function() {
    return u.$input;
  } }), Object.defineProperty(r, "$brand", { enumerable: true, get: function() {
    return u.$brand;
  } }), Object.defineProperty(r, "clone", { enumerable: true, get: function() {
    return u.clone;
  } }), Object.defineProperty(r, "regexes", { enumerable: true, get: function() {
    return u.regexes;
  } }), Object.defineProperty(r, "treeifyError", { enumerable: true, get: function() {
    return u.treeifyError;
  } }), Object.defineProperty(r, "prettifyError", { enumerable: true, get: function() {
    return u.prettifyError;
  } }), Object.defineProperty(r, "formatError", { enumerable: true, get: function() {
    return u.formatError;
  } }), Object.defineProperty(r, "flattenError", { enumerable: true, get: function() {
    return u.flattenError;
  } }), Object.defineProperty(r, "TimePrecision", { enumerable: true, get: function() {
    return u.TimePrecision;
  } }), Object.defineProperty(r, "util", { enumerable: true, get: function() {
    return u.util;
  } }), Object.defineProperty(r, "NEVER", { enumerable: true, get: function() {
    return u.NEVER;
  } }), Object.defineProperty(r, "INVALID", { enumerable: true, get: function() {
    return u.INVALID;
  } }), Object.defineProperty(r, "toZod", { enumerable: true, get: function() {
    return u.toZod;
  } }), Object.defineProperty(r, "compile", { enumerable: true, get: function() {
    return u.compile;
  } }), Object.defineProperty(r, "withParser", { enumerable: true, get: function() {
    return u.withParser;
  } }), Object.defineProperty(r, "ZodCompileAsyncError", { enumerable: true, get: function() {
    return u.ZodCompileAsyncError;
  } }), Object.defineProperty(r, "ZodCompileUnsupportedError", { enumerable: true, get: function() {
    return u.ZodCompileUnsupportedError;
  } }), Object.defineProperty(r, "getDiscriminatedOption", { enumerable: true, get: function() {
    return u.getDiscriminatedOption;
  } });
  var l = e.r(505137);
  Object.defineProperty(r, "toJSONSchema", { enumerable: true, get: function() {
    return l.toJSONSchema;
  } });
  var s = e.r(127690);
  Object.defineProperty(r, "fromJSONSchema", { enumerable: true, get: function() {
    return s.fromJSONSchema;
  } });
  var c = e.r(541468);
  Object.defineProperty(r, "deepPartial", { enumerable: true, get: function() {
    return c.deepPartial;
  } });
  var d = e.r(477529);
  Object.defineProperty(r, "input", { enumerable: true, get: function() {
    return d.input;
  } }), Object.defineProperty(r, "output", { enumerable: true, get: function() {
    return d.output;
  } }), r.locales = a(e.r(22304));
  var f = e.r(751177);
  Object.defineProperty(r, "ZodISODateTime", { enumerable: true, get: function() {
    return f.ZodISODateTime;
  } }), Object.defineProperty(r, "ZodISODate", { enumerable: true, get: function() {
    return f.ZodISODate;
  } }), Object.defineProperty(r, "ZodISOTime", { enumerable: true, get: function() {
    return f.ZodISOTime;
  } }), Object.defineProperty(r, "ZodISODuration", { enumerable: true, get: function() {
    return f.ZodISODuration;
  } }), r.iso = a(e.r(751177)), r.coerce = a(e.r(946310));
  for (var m = Object.getOwnPropertyNames(r), p = 0; p < m.length; p++) {
    var v, g = Object.getOwnPropertyDescriptor(r, m[p]);
    if (g && g.get && g.configurable) {
      try {
        v = g.get();
      } catch (e2) {
        continue;
      }
      void 0 !== v && Object.defineProperty(r, m[p], { value: v, writable: false, enumerable: g.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 127690, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.fromJSONSchema = function(e2, t2) {
    var r2, n2;
    let i2, a2;
    if ("boolean" == typeof e2) return e2 ? c.any() : c.never();
    try {
      i2 = JSON.parse(JSON.stringify(e2));
    } catch {
      throw Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
    }
    let u2 = { version: (r2 = i2, n2 = t2?.defaultTarget, "https://json-schema.org/draft/2020-12/schema" === (a2 = r2.$schema) ? "draft-2020-12" : "http://json-schema.org/draft-07/schema#" === a2 ? "draft-7" : "http://json-schema.org/draft-04/schema#" === a2 ? "draft-4" : n2 ?? "draft-2020-12"), defs: i2.$defs || i2.definitions || {}, refs: /* @__PURE__ */ new Map(), processing: /* @__PURE__ */ new Set(), rootSchema: i2, registry: t2?.registry ?? o.globalRegistry };
    return h(i2, u2);
  };
  let o = e.r(774804), u = e.r(77331), l = a(e.r(516312)), s = a(e.r(751177)), c = { ...a(e.r(873716)), ...l, iso: s }, d = /* @__PURE__ */ new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
  function f(e2, t2) {
    return e2.map((e3, r2) => r2 < t2 ? e3 : e3.optional());
  }
  let m = /* @__PURE__ */ new Set(["items", "prefixItems", "additionalItems", "additionalProperties", "contains", "propertyNames", "not", "if", "then", "else", "allOf", "anyOf", "oneOf", "unevaluatedItems", "unevaluatedProperties", "contentSchema"]), p = /* @__PURE__ */ new Set(["properties", "patternProperties", "dependentSchemas", "dependencies", "$defs", "definitions"]);
  function v(e2) {
    return "object" == typeof e2 && null !== e2 && (Array.isArray(e2) ? e2.some(v) : "string" == typeof e2.$ref || Object.entries(e2).some(([e3, t2]) => m.has(e3) ? v(t2) : !!p.has(e3) && "object" == typeof t2 && null !== t2 && Object.values(t2).some(v)));
  }
  function g(e2) {
    return 1 === e2 ? "element" : "elements";
  }
  function b(e2, t2) {
    if (false !== e2) return void 0 === e2 || true === e2 ? c.any() : h(e2, t2);
  }
  let y = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
  function h(e2, t2) {
    if ("boolean" == typeof e2) return e2 ? c.any() : c.never();
    let r2 = (function e3(t3, r3) {
      var n3, i3, a2, o2;
      let l2;
      if (void 0 !== t3.not) {
        if ("object" == typeof t3.not && 0 === Object.keys(t3.not).length) return c.never();
        throw Error("not is not supported in Zod (except { not: {} } for never)");
      }
      if (void 0 !== t3.unevaluatedItems) throw Error("unevaluatedItems is not supported");
      if (void 0 !== t3.unevaluatedProperties) throw Error("unevaluatedProperties is not supported");
      if (void 0 !== t3.if || void 0 !== t3.then || void 0 !== t3.else) throw Error("Conditional schemas (if/then/else) are not supported");
      if (void 0 !== t3.dependentSchemas || void 0 !== t3.dependentRequired) throw Error("dependentSchemas and dependentRequired are not supported");
      if (t3.$ref) {
        let e4 = t3.$ref;
        if (r3.refs.has(e4)) return r3.refs.get(e4);
        if (r3.processing.has(e4)) return c.lazy(() => {
          if (!r3.refs.has(e4)) throw Error(`Circular reference not resolved: ${e4}`);
          return r3.refs.get(e4);
        });
        r3.processing.add(e4);
        let n4 = h((function(e5, t4) {
          if (!e5.startsWith("#")) throw Error("External $ref is not supported, only local refs (#/...) are allowed");
          let r4 = e5.slice(1).split("/").filter(Boolean);
          if (0 === r4.length) return t4.rootSchema;
          let n5 = "draft-2020-12" === t4.version ? "$defs" : "definitions";
          if (r4[0] === n5) {
            let n6 = void 0 === r4[1] ? void 0 : r4[1].replace(/~1/g, "/").replace(/~0/g, "~");
            if (!n6 || !t4.defs[n6]) throw Error(`Reference not found: ${e5}`);
            return t4.defs[n6];
          }
          throw Error(`Reference not found: ${e5}`);
        })(e4, r3), r3);
        return r3.refs.set(e4, n4), r3.processing.delete(e4), n4;
      }
      if (void 0 !== t3.enum) {
        let e4 = t3.enum;
        if ("openapi-3.0" === r3.version && true === t3.nullable && 1 === e4.length && null === e4[0]) return c.null();
        if (0 === e4.length) return c.never();
        if (1 === e4.length) return c.literal(e4[0]);
        if (e4.every((e5) => "string" == typeof e5)) return c.enum(e4);
        let n4 = e4.map((e5) => c.literal(e5));
        return n4.length < 2 ? n4[0] : c.union([n4[0], n4[1], ...n4.slice(2)]);
      }
      if (void 0 !== t3.const) return c.literal(t3.const);
      let s2 = t3.type;
      if (Array.isArray(s2)) {
        let n4 = s2.map((n5) => e3({ ...t3, type: n5 }, r3));
        return 0 === n4.length ? c.never() : 1 === n4.length ? n4[0] : c.union(n4);
      }
      if (!s2) return c.any();
      switch (s2) {
        case "string": {
          let e4 = c.string();
          if (t3.format) {
            let r4 = t3.format;
            "email" === r4 ? e4 = e4.check(c.email()) : "uri" === r4 || "uri-reference" === r4 ? e4 = e4.check(c.url()) : "uuid" === r4 || "guid" === r4 ? e4 = e4.check(c.uuid()) : "date-time" === r4 ? e4 = e4.check(c.iso.datetime({ offset: true })) : "date" === r4 ? e4 = e4.check(c.iso.date()) : "time" === r4 ? e4 = e4.check(c.regex(y)) : "duration" === r4 ? e4 = e4.check(c.iso.duration()) : "hostname" === r4 ? e4 = e4.check(c.hostname()) : "ipv4" === r4 ? e4 = e4.check(c.ipv4()) : "ipv6" === r4 ? e4 = e4.check(c.ipv6()) : "mac" === r4 ? e4 = e4.check(c.mac()) : "cidr" === r4 ? e4 = e4.check(c.cidrv4()) : "cidr-v6" === r4 ? e4 = e4.check(c.cidrv6()) : "base64" === r4 ? e4 = e4.check(c.base64()) : "base64url" === r4 ? e4 = e4.check(c.base64url()) : "e164" === r4 ? e4 = e4.check(c.e164()) : "credit_card" === r4 ? e4 = e4.check(c.creditCard()) : "iban" === r4 ? e4 = e4.check(c.iban()) : "jwt" === r4 ? e4 = e4.check(c.jwt()) : "emoji" === r4 ? e4 = e4.check(c.emoji()) : "nanoid" === r4 ? e4 = e4.check(c.nanoid()) : "cuid" === r4 ? e4 = e4.check(c.cuid()) : "cuid2" === r4 ? e4 = e4.check(c.cuid2()) : "ulid" === r4 ? e4 = e4.check(c.ulid()) : "xid" === r4 ? e4 = e4.check(c.xid()) : "ksuid" === r4 && (e4 = e4.check(c.ksuid()));
          }
          "number" == typeof t3.minLength && (e4 = e4.min(t3.minLength)), "number" == typeof t3.maxLength && (e4 = e4.max(t3.maxLength)), t3.pattern && (e4 = e4.regex(new RegExp(t3.pattern))), l2 = e4;
          break;
        }
        case "number":
        case "integer": {
          let e4 = "integer" === s2 ? c.number().int() : c.number();
          "number" == typeof t3.minimum && true !== t3.exclusiveMinimum && (e4 = e4.min(t3.minimum)), "number" == typeof t3.maximum && true !== t3.exclusiveMaximum && (e4 = e4.max(t3.maximum)), "number" == typeof t3.exclusiveMinimum ? e4 = e4.gt(t3.exclusiveMinimum) : true === t3.exclusiveMinimum && "number" == typeof t3.minimum && (e4 = e4.gt(t3.minimum)), "number" == typeof t3.exclusiveMaximum ? e4 = e4.lt(t3.exclusiveMaximum) : true === t3.exclusiveMaximum && "number" == typeof t3.maximum && (e4 = e4.lt(t3.maximum)), "number" == typeof t3.multipleOf && (e4 = e4.multipleOf(t3.multipleOf)), l2 = e4;
          break;
        }
        case "boolean":
          l2 = c.boolean();
          break;
        case "null":
          l2 = c.null();
          break;
        case "object": {
          let e4 = {}, a3 = t3.properties || {}, o3 = new Set(t3.required || []), s3 = "object" == typeof t3.additionalProperties ? h(t3.additionalProperties, r3) : void 0;
          for (let [t4, n4] of Object.entries(a3)) {
            let i4 = h(n4, r3);
            (0, u.assignProp)(e4, t4, o3.has(t4) ? i4 : i4.optional());
          }
          if (t3.patternProperties) {
            let n4 = t3.patternProperties, i4 = Object.keys(n4), a4 = [];
            for (let e5 of i4) {
              let t4 = h(n4[e5], r3), i5 = c.string().regex(new RegExp(e5));
              a4.push(c.looseRecord(i5, t4));
            }
            let o4 = [];
            if (Object.keys(e4).length > 0 && o4.push(c.object(e4).passthrough()), o4.push(...a4), 0 === o4.length) l2 = c.object({}).passthrough();
            else if (1 === o4.length) l2 = o4[0];
            else {
              let e5 = c.intersection(o4[0], o4[1]);
              for (let t4 = 2; t4 < o4.length; t4++) e5 = c.intersection(e5, o4[t4]);
              l2 = e5;
            }
            if (false === t3.additionalProperties) {
              let t4 = Object.keys(e4), r4 = i4.map((e5) => new RegExp(e5)), n5 = l2;
              l2 = l2.check((e5) => {
                if (!(0, u.isPlainObject)(e5.value)) return;
                let i5 = [];
                for (let n6 of Object.keys(e5.value)) !t4.includes(n6) && (r4.some((e6) => e6.test(n6)) || i5.push(n6));
                i5.length && e5.issues.push({ code: "unrecognized_keys", keys: i5, input: e5.value, inst: n5 });
              });
            }
          } else {
            let r4 = c.object(e4);
            l2 = false === t3.additionalProperties ? r4.strict() : s3 ? r4.catchall(s3) : r4.passthrough();
          }
          let d2 = void 0 !== t3.propertyNames && true !== t3.propertyNames, f2 = "number" == typeof t3.minProperties ? t3.minProperties : void 0, m2 = "number" == typeof t3.maxProperties ? t3.maxProperties : void 0;
          if (d2 || void 0 !== f2 || void 0 !== m2) {
            let e5;
            d2 && (e5 = h("object" == typeof t3.propertyNames && void 0 === t3.propertyNames.type ? { type: "string", ...t3.propertyNames } : t3.propertyNames, r3)), n3 = l2, i3 = { keySchema: e5, minProperties: f2, maxProperties: m2 }, l2 = c.transform((e6) => e6).check((e6) => {
              let t4 = e6.value;
              if ("object" != typeof t4 || null === t4 || Array.isArray(t4)) return;
              let r4 = Object.getOwnPropertyNames(t4);
              if (void 0 !== i3.minProperties && r4.length < i3.minProperties && e6.issues.push({ origin: "object", code: "too_small", minimum: i3.minProperties, inclusive: true, message: `Too small: expected object to have >=${i3.minProperties} properties`, input: t4, inst: n3, continue: true }), void 0 !== i3.maxProperties && r4.length > i3.maxProperties && e6.issues.push({ origin: "object", code: "too_big", maximum: i3.maxProperties, inclusive: true, message: `Too big: expected object to have <=${i3.maxProperties} properties`, input: t4, inst: n3, continue: true }), i3.keySchema) for (let t5 of r4) {
                let r5 = i3.keySchema.safeParse(t5);
                r5.success || e6.issues.push({ code: "invalid_key", origin: "record", issues: r5.error.issues, input: t5, path: [t5], continue: true });
              }
            }).pipe(n3);
          }
          break;
        }
        case "array": {
          let e4 = t3.prefixItems, n4 = t3.items;
          if (e4 && Array.isArray(e4)) {
            let i4 = "number" == typeof t3.minItems ? t3.minItems : 0, a3 = f(e4.map((e5) => h(e5, r3)), i4), o3 = Array.isArray(n4) ? void 0 : b(n4, r3), u2 = c.tuple(a3);
            l2 = o3 ? u2.rest(o3) : u2, "number" == typeof t3.minItems && (l2 = l2.check(c.minLength(t3.minItems))), "number" == typeof t3.maxItems && (l2 = l2.check(c.maxLength(t3.maxItems)));
          } else if (Array.isArray(n4)) {
            let e5 = "number" == typeof t3.minItems ? t3.minItems : 0, i4 = f(n4.map((e6) => h(e6, r3)), e5), a3 = b(t3.additionalItems, r3), o3 = c.tuple(i4);
            l2 = a3 ? o3.rest(a3) : o3, "number" == typeof t3.minItems && (l2 = l2.check(c.minLength(t3.minItems))), "number" == typeof t3.maxItems && (l2 = l2.check(c.maxLength(t3.maxItems)));
          } else if (void 0 !== n4) {
            let e5 = h(n4, r3), i4 = c.array(e5);
            "number" == typeof t3.minItems && (i4 = i4.min(t3.minItems)), "number" == typeof t3.maxItems && (i4 = i4.max(t3.maxItems)), l2 = i4;
          } else l2 = c.array(c.any());
          (true === t3.uniqueItems || void 0 !== t3.contains) && (a2 = l2, o2 = { uniqueItems: true === t3.uniqueItems, containsSchema: void 0 !== t3.contains ? h(t3.contains, r3) : void 0, minContains: "number" == typeof t3.minContains ? t3.minContains : void 0, maxContains: "number" == typeof t3.maxContains ? t3.maxContains : void 0 }, l2 = c.transform((e5) => e5).check((e5) => {
            let t4 = e5.value;
            if (Array.isArray(t4)) {
              if (true === o2.uniqueItems) {
                let r4 = /* @__PURE__ */ new Map();
                for (let n5 = 0; n5 < t4.length; n5++) {
                  let i4 = (function e6(t5, r5) {
                    if (null === t5) return "z";
                    let n6 = typeof t5;
                    if ("object" !== n6) {
                      if ("number" === n6 && Number.isNaN(t5)) return null;
                      let e7 = String(t5);
                      return `${n6[0]}${e7.length}:${e7}`;
                    }
                    if (r5.has(t5)) return null;
                    r5.add(t5);
                    try {
                      if (Array.isArray(t5)) {
                        let n8 = [];
                        for (let i6 of t5) {
                          let t6 = e6(i6, r5);
                          if (null === t6) return null;
                          n8.push(t6);
                        }
                        return `a${n8.length}:[${n8.join(",")}]`;
                      }
                      let n7 = Object.keys(t5).sort(), i5 = [];
                      for (let a4 of n7) {
                        let n8 = e6(t5[a4], r5);
                        if (null === n8) return null;
                        i5.push(`${a4.length}:${a4}=${n8}`);
                      }
                      return `o${i5.length}:{${i5.join(",")}}`;
                    } finally {
                      r5.delete(t5);
                    }
                  })(t4[n5], /* @__PURE__ */ new Set());
                  if (null === i4) continue;
                  let a3 = r4.get(i4);
                  if (void 0 === a3) {
                    r4.set(i4, n5);
                    continue;
                  }
                  e5.issues.push({ code: "custom", message: `Array items must be unique: element at index ${n5} duplicates the one at index ${a3}`, input: t4, path: [n5], continue: true });
                }
              }
              if (o2.containsSchema) {
                let r4 = o2.minContains ?? 1, n5 = void 0 !== o2.maxContains ? o2.maxContains + 1 : 1 / 0, i4 = 0;
                for (let e6 of t4) if (o2.containsSchema.safeParse(e6).success && ++i4 >= n5) break;
                i4 < r4 && e5.issues.push({ code: "custom", message: `Array must contain at least ${r4} matching ${g(r4)}; found ${i4}`, input: t4, continue: true }), void 0 !== o2.maxContains && i4 > o2.maxContains && e5.issues.push({ code: "custom", message: `Array must contain at most ${o2.maxContains} matching ${g(o2.maxContains)}`, input: t4, continue: true });
              }
            }
          }).pipe(a2));
          break;
        }
        default:
          throw Error(`Unsupported type: ${s2}`);
      }
      return l2;
    })(e2, t2), n2 = e2.type || void 0 !== e2.enum || void 0 !== e2.const;
    if (e2.anyOf && Array.isArray(e2.anyOf)) {
      let i3 = e2.anyOf.map((e3) => h(e3, t2)), a2 = c.union(i3);
      r2 = n2 ? c.intersection(r2, a2) : a2;
    }
    if (e2.oneOf && Array.isArray(e2.oneOf)) {
      let i3 = e2.oneOf.map((e3) => h(e3, t2)), a2 = c.xor(i3);
      r2 = n2 ? c.intersection(r2, a2) : a2;
    }
    if (e2.allOf && Array.isArray(e2.allOf)) if (0 === e2.allOf.length) r2 = n2 ? r2 : c.any();
    else {
      let i3 = n2 ? r2 : h(e2.allOf[0], t2), a2 = +!n2;
      for (let r3 = a2; r3 < e2.allOf.length; r3++) i3 = c.intersection(i3, h(e2.allOf[r3], t2));
      r2 = i3;
    }
    true === e2.nullable && "openapi-3.0" === t2.version && (r2 = c.nullable(r2)), true === e2.readOnly && (r2 = c.readonly(r2)), void 0 !== e2.default && (r2 = r2.default(e2.default));
    let i2 = {};
    for (let t3 of ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"]) t3 in e2 && (i2[t3] = e2[t3]);
    for (let t3 of ["contentEncoding", "contentMediaType", "contentSchema"]) t3 in e2 && (i2[t3] = e2[t3]);
    if ("object" === e2.type && void 0 === e2.$ref) for (let t3 of (void 0 === e2.propertyNames || v(e2.propertyNames) || (i2.propertyNames = e2.propertyNames), ["minProperties", "maxProperties"])) void 0 !== e2[t3] && (i2[t3] = e2[t3]);
    if ("array" === e2.type && void 0 === e2.$ref) for (let t3 of (void 0 === e2.contains || v(e2.contains) || (i2.contains = e2.contains), ["uniqueItems", "minContains", "maxContains"])) void 0 !== e2[t3] && (i2[t3] = e2[t3]);
    for (let t3 of Object.keys(e2)) d.has(t3) || (0, u.assignProp)(i2, t3, e2[t3]);
    return Object.keys(i2).length > 0 && t2.registry.add(r2, i2), e2.description && (r2 = r2.describe(e2.description)), r2;
  }
  for (var _ = Object.getOwnPropertyNames(r), $ = 0; $ < _.length; $++) {
    var x, O = Object.getOwnPropertyDescriptor(r, _[$]);
    if (O && O.get && O.configurable) {
      try {
        x = O.get();
      } catch (e2) {
        continue;
      }
      void 0 !== x && Object.defineProperty(r, _[$], { value: x, writable: false, enumerable: O.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 477529, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.input = function(e2) {
    return (0, u.visit)(e2, { pipe: (e3) => {
      var t2;
      return (t2 = e3._zod.def).in._zod.traits.has("$ZodTransform") ? s(t2) : t2.in;
    }, default: (e3, t2) => t2 ? l.optional(e3._zod.def.innerType) : e3, catch: (e3, t2) => t2 ? e3._zod.def.innerType : e3 });
  }, r.output = function(e2) {
    return (0, u.visit)(e2, { pipe: (e3) => s(e3._zod.def), prefault: (e3, t2) => t2 ? e3._zod.def.innerType : e3 });
  };
  let o = e.r(77331), u = e.r(591569), l = a(e.r(873716));
  function s(e2) {
    return (function(e3, t2) {
      if (!t2?.length) return e3;
      let r2 = e3._zod.def;
      return (0, o.clone)(e3, (0, o.mergeDefs)(r2, { checks: [...r2.checks ?? [], ...t2] }), { parent: true });
    })(e2.out, e2.checks);
  }
  for (var c = Object.getOwnPropertyNames(r), d = 0; d < c.length; d++) {
    var f, m = Object.getOwnPropertyDescriptor(r, c[d]);
    if (m && m.get && m.configurable) {
      try {
        f = m.get();
      } catch (e2) {
        continue;
      }
      void 0 !== f && Object.defineProperty(r, c[d], { value: f, writable: false, enumerable: m.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 751177, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.ZodISOTime = r.ZodISODuration = r.ZodISODateTime = r.ZodISODate = void 0, r.datetime = function(e2) {
    return o._isoDateTime(u.ZodISODateTime, e2);
  }, r.date = function(e2) {
    return o._isoDate(u.ZodISODate, e2);
  }, r.time = function(e2) {
    return o._isoTime(u.ZodISOTime, e2);
  }, r.duration = function(e2) {
    return o._isoDuration(u.ZodISODuration, e2);
  };
  let o = a(e.r(571303)), u = e.r(873716);
  var l = e.r(873716);
  Object.defineProperty(r, "ZodISODate", { enumerable: true, get: function() {
    return l.ZodISODate;
  } }), Object.defineProperty(r, "ZodISODateTime", { enumerable: true, get: function() {
    return l.ZodISODateTime;
  } }), Object.defineProperty(r, "ZodISODuration", { enumerable: true, get: function() {
    return l.ZodISODuration;
  } }), Object.defineProperty(r, "ZodISOTime", { enumerable: true, get: function() {
    return l.ZodISOTime;
  } });
  for (var s = Object.getOwnPropertyNames(r), c = 0; c < s.length; c++) {
    var d, f = Object.getOwnPropertyDescriptor(r, s[c]);
    if (f && f.get && f.configurable) {
      try {
        d = f.get();
      } catch (e2) {
        continue;
      }
      void 0 !== d && Object.defineProperty(r, s[c], { value: d, writable: false, enumerable: f.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 863978, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.safeDecodeAsync = r.safeEncodeAsync = r.safeDecode = r.safeEncode = r.decodeAsync = r.encodeAsync = r.decode = r.encode = r.validateAsync = r.validate = r.safeParseAsync = r.safeParse = r.parseAsync = r.parse = void 0;
  let o = a(e.r(571303)), u = e.r(24486);
  r.parse = o._parse(u.ZodRealError), r.parseAsync = o._parseAsync(u.ZodRealError), r.safeParse = o._safeParse(u.ZodRealError), r.safeParseAsync = o._safeParseAsync(u.ZodRealError);
  var l = e.r(571303);
  Object.defineProperty(r, "validate", { enumerable: true, get: function() {
    return l.validate;
  } }), Object.defineProperty(r, "validateAsync", { enumerable: true, get: function() {
    return l.validateAsync;
  } }), r.encode = o._encode(u.ZodRealError), r.decode = o._decode(u.ZodRealError), r.encodeAsync = o._encodeAsync(u.ZodRealError), r.decodeAsync = o._decodeAsync(u.ZodRealError), r.safeEncode = o._safeEncode(u.ZodRealError), r.safeDecode = o._safeDecode(u.ZodRealError), r.safeEncodeAsync = o._safeEncodeAsync(u.ZodRealError), r.safeDecodeAsync = o._safeDecodeAsync(u.ZodRealError);
  for (var s = Object.getOwnPropertyNames(r), c = 0; c < s.length; c++) {
    var d, f = Object.getOwnPropertyDescriptor(r, s[c]);
    if (f && f.get && f.configurable) {
      try {
        d = f.get();
      } catch (e2) {
        continue;
      }
      void 0 !== d && Object.defineProperty(r, s[c], { value: d, writable: false, enumerable: f.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 873716, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  }, o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.ZodIntersection = r.ZodDiscriminatedUnion = r.ZodXor = r.ZodUnion = r.ZodObject = r.ZodArray = r.ZodDate = r.ZodVoid = r.ZodNever = r.ZodUnknown = r.ZodAny = r.ZodNull = r.ZodUndefined = r.ZodSymbol = r.ZodBigIntFormat = r.ZodBigInt = r.ZodBoolean = r.ZodNumberFormat = r.ZodNumber = r.ZodCustomStringFormat = r.ZodJWT = r.ZodIBAN = r.ZodCreditCard = r.ZodE164 = r.ZodBase64URL = r.ZodBase64 = r.ZodCIDRv6 = r.ZodCIDRv4 = r.ZodIPv6 = r.ZodMAC = r.ZodIPv4 = r.ZodKSUID = r.ZodXID = r.ZodULID = r.ZodCUID2 = r.ZodCUID = r.ZodNanoID = r.ZodEmoji = r.ZodURL = r.ZodUUID = r.ZodGUID = r.ZodEmail = r.ZodISODuration = r.ZodISOTime = r.ZodISODate = r.ZodISODateTime = r.ZodStringFormat = r.ZodString = r._ZodString = r.ZodType = void 0, r.stringbool = r.ZodInstanceOf = r.meta = r.describe = r.ZodCustom = r.ZodFunction = r.ZodPromise = r.ZodLazy = r.ZodTemplateLiteral = r.ZodReadonly = r.ZodPreprocess = r.ZodCodec = r.ZodPipe = r.ZodNaN = r.ZodCatch = r.ZodSuccess = r.ZodNonOptional = r.ZodPrefault = r.ZodDefault = r.ZodNullable = r.ZodExactOptional = r.ZodOptional = r.ZodTransform = r.ZodFile = r.ZodLiteral = r.ZodEnum = r.ZodSet = r.ZodMap = r.ZodRecord = r.ZodTuple = void 0, r.string = g, r.email = function(e2) {
    return u._email(r.ZodEmail, e2);
  }, r.guid = function(e2) {
    return u._guid(r.ZodGUID, e2);
  }, r.uuid = function(e2) {
    return u._uuid(r.ZodUUID, e2);
  }, r.uuidv4 = function(e2) {
    return u._uuidv4(r.ZodUUID, e2);
  }, r.uuidv6 = function(e2) {
    return u._uuidv6(r.ZodUUID, e2);
  }, r.uuidv7 = function(e2) {
    return u._uuidv7(r.ZodUUID, e2);
  }, r.url = function(e2) {
    return u._url(r.ZodURL, e2);
  }, r.httpUrl = function(e2) {
    return u._url(r.ZodURL, { protocol: c.httpProtocol, hostname: c.domain, ...l.util.normalizeParams(e2) });
  }, r.emoji = function(e2) {
    return u._emoji(r.ZodEmoji, e2);
  }, r.nanoid = function(e2) {
    return u._nanoid(r.ZodNanoID, e2);
  }, r.cuid = function(e2) {
    return u._cuid(r.ZodCUID, e2);
  }, r.cuid2 = function(e2) {
    return u._cuid2(r.ZodCUID2, e2);
  }, r.ulid = function(e2) {
    return u._ulid(r.ZodULID, e2);
  }, r.xid = function(e2) {
    return u._xid(r.ZodXID, e2);
  }, r.ksuid = function(e2) {
    return u._ksuid(r.ZodKSUID, e2);
  }, r.ipv4 = function(e2) {
    return u._ipv4(r.ZodIPv4, e2);
  }, r.mac = function(e2) {
    return u._mac(r.ZodMAC, e2);
  }, r.ipv6 = function(e2) {
    return u._ipv6(r.ZodIPv6, e2);
  }, r.cidrv4 = function(e2) {
    return u._cidrv4(r.ZodCIDRv4, e2);
  }, r.cidrv6 = function(e2) {
    return u._cidrv6(r.ZodCIDRv6, e2);
  }, r.base64 = function(e2) {
    return u._base64(r.ZodBase64, e2);
  }, r.base64url = function(e2) {
    return u._base64url(r.ZodBase64URL, e2);
  }, r.e164 = function(e2) {
    return u._e164(r.ZodE164, e2);
  }, r.creditCard = function(e2) {
    return u._creditCard(r.ZodCreditCard, e2);
  }, r.iban = function(e2) {
    return u._iban(r.ZodIBAN, e2);
  }, r.jwt = function(e2) {
    return u._jwt(r.ZodJWT, e2);
  }, r.stringFormat = function(e2, t2, n2 = {}) {
    return u._stringFormat(r.ZodCustomStringFormat, e2, t2, n2);
  }, r.hostname = function(e2) {
    return u._stringFormat(r.ZodCustomStringFormat, "hostname", c.hostname, e2);
  }, r.hex = function(e2) {
    return u._stringFormat(r.ZodCustomStringFormat, "hex", c.hex, e2);
  }, r.currencyCode = function(e2) {
    return u._stringFormat(r.ZodCustomStringFormat, "currency_code", c.currencyCode, e2);
  }, r.hash = function(e2, t2) {
    let n2 = t2?.enc ?? "hex", i2 = `${e2}_${n2}`, a2 = u.regexes[i2];
    if (!a2) throw Error(`Unrecognized hash format: ${i2}`);
    return u._stringFormat(r.ZodCustomStringFormat, i2, a2, t2);
  }, r.number = b, r.int = y, r.float32 = function(e2) {
    return u._float32(r.ZodNumberFormat, e2);
  }, r.float64 = function(e2) {
    return u._float64(r.ZodNumberFormat, e2);
  }, r.int32 = function(e2) {
    return u._int32(r.ZodNumberFormat, e2);
  }, r.uint32 = function(e2) {
    return u._uint32(r.ZodNumberFormat, e2);
  }, r.boolean = h, r.bigint = function(e2) {
    return u._bigint(r.ZodBigInt, e2);
  }, r.int64 = function(e2) {
    return u._int64(r.ZodBigIntFormat, e2);
  }, r.uint64 = function(e2) {
    return u._uint64(r.ZodBigIntFormat, e2);
  }, r.symbol = function(e2) {
    return u._symbol(r.ZodSymbol, e2);
  }, r.undefined = function(e2) {
    return u._undefined(r.ZodUndefined, e2);
  }, r.null = _, r.any = function() {
    return u._any(r.ZodAny);
  }, r.unknown = $, r.never = x, r.void = function(e2) {
    return u._void(r.ZodVoid, e2);
  }, r.date = function(e2) {
    return u._date(r.ZodDate, e2);
  }, r.array = O, r.keyof = function(e2) {
    return P(Object.keys(e2._zod.def.shape));
  }, r.object = function(e2, t2) {
    let n2 = { type: "object", shape: e2 ?? {}, ...l.util.normalizeParams(t2) };
    return new r.ZodObject(n2);
  }, r.strictObject = function(e2, t2) {
    return new r.ZodObject({ type: "object", shape: e2, catchall: x(), ...l.util.normalizeParams(t2) });
  }, r.looseObject = function(e2, t2) {
    return new r.ZodObject({ type: "object", shape: e2, catchall: $(), ...l.util.normalizeParams(t2) });
  }, r.union = w, r.xor = function(e2, t2) {
    return new r.ZodXor({ type: "union", options: e2, inclusive: false, ...l.util.normalizeParams(t2) });
  }, r.discriminatedUnion = function(e2, t2, n2) {
    return new r.ZodDiscriminatedUnion({ type: "union", options: t2, discriminator: e2, ...l.util.normalizeParams(n2) });
  }, r.intersection = k, r.tuple = I, r.record = j, r.partialRecord = function(e2, t2, n2) {
    return new r.ZodRecord({ type: "record", keyType: e2, valueType: t2, ...l.util.normalizeParams(n2), partial: true });
  }, r.looseRecord = function(e2, t2, n2) {
    return new r.ZodRecord({ type: "record", keyType: e2, valueType: t2, mode: "loose", ...l.util.normalizeParams(n2) });
  }, r.map = function(e2, t2, n2) {
    return new r.ZodMap({ type: "map", keyType: e2, valueType: t2, ...l.util.normalizeParams(n2) });
  }, r.set = function(e2, t2) {
    return new r.ZodSet({ type: "set", valueType: e2, ...l.util.normalizeParams(t2) });
  }, r.enum = P, r.nativeEnum = function(e2, t2) {
    return new r.ZodEnum({ type: "enum", entries: e2, ...l.util.normalizeParams(t2) });
  }, r.literal = function(e2, t2) {
    return new r.ZodLiteral({ type: "literal", values: Array.isArray(e2) ? e2 : [e2], ...l.util.normalizeParams(t2) });
  }, r.file = function(e2) {
    return u._file(r.ZodFile, e2);
  }, r.transform = S, r.optional = z, r.exactOptional = Z, r.nullable = D, r.nullish = function(e2) {
    return z(D(e2));
  }, r._default = N, r.prefault = U, r.nonoptional = A, r.success = function(e2) {
    return new r.ZodSuccess({ type: "success", innerType: e2 });
  }, r.catch = M, r.nan = function(e2) {
    return u._nan(r.ZodNaN, e2);
  }, r.pipe = T, r.codec = function(e2, t2, n2) {
    return new r.ZodCodec({ type: "pipe", in: e2, out: t2, transform: n2.decode, reverseTransform: n2.encode });
  }, r.invertCodec = function(e2) {
    let t2 = e2._zod.def;
    return new r.ZodCodec({ type: "pipe", in: t2.out, out: t2.in, transform: t2.reverseTransform, reverseTransform: t2.transform });
  }, r.readonly = E, r.templateLiteral = function(e2, t2) {
    return new r.ZodTemplateLiteral({ type: "template_literal", parts: e2, ...l.util.normalizeParams(t2) });
  }, r.lazy = C, r.promise = function(e2) {
    return new r.ZodPromise({ type: "promise", innerType: e2 });
  }, r._function = L, r.function = L, r._function = L, r.function = L, r.check = function(e2) {
    let t2 = new u.$ZodCheck({ check: "custom" });
    return t2._zod.check = e2, t2;
  }, r.custom = function(e2, t2) {
    return u._custom(r.ZodCustom, e2 ?? (() => true), t2);
  }, r.refine = V, r.superRefine = R, r.instanceof = function(e2, t2 = {}) {
    let n2 = new r.ZodInstanceOf({ type: "custom", check: "custom", fn: (t3) => t3 instanceof e2, abort: true, ...l.util.normalizeParams(t2) });
    return n2._zod.bag.Class = e2, n2._zod.check = (t3) => {
      t3.value instanceof e2 || t3.issues.push({ code: "invalid_type", expected: e2.name, input: t3.value, inst: n2, path: [...n2._zod.def.path ?? []] });
    }, n2;
  }, r.json = function(e2) {
    let t2 = C(() => w([g(e2), b(), h(), _(), O(t2), j(g(), t2)]));
    return t2;
  }, r.preprocess = function(e2, t2) {
    return new r.ZodPreprocess({ type: "pipe", in: S(e2), out: t2 });
  };
  let u = a(e.r(571303)), l = e.r(571303), s = a(e.r(505137)), c = a(e.r(34738)), d = e.r(393929), f = o(e.r(574887)), m = a(e.r(516312)), p = a(e.r(863978));
  function v() {
    u.globalConfig.memoizer || u.config({ memoizer: u.memoizer() });
  }
  function g(e2) {
    return u._string(r.ZodString, e2);
  }
  function b(e2) {
    return u._number(r.ZodNumber, e2);
  }
  function y(e2) {
    return u._int(r.ZodNumberFormat, e2);
  }
  function h(e2) {
    return u._boolean(r.ZodBoolean, e2);
  }
  function _(e2) {
    return u._null(r.ZodNull, e2);
  }
  function $() {
    return u._unknown(r.ZodUnknown);
  }
  function x(e2) {
    return u._never(r.ZodNever, e2);
  }
  function O(e2, t2) {
    return u._array(r.ZodArray, e2, t2);
  }
  function w(e2, t2) {
    return new r.ZodUnion({ type: "union", options: e2, ...l.util.normalizeParams(t2) });
  }
  function k(e2, t2) {
    return new r.ZodIntersection({ type: "intersection", left: e2, right: t2 });
  }
  function I(e2, t2, n2) {
    let i2 = t2 instanceof u.$ZodType, a2 = i2 ? n2 : t2, o2 = i2 ? t2 : null;
    return new r.ZodTuple({ type: "tuple", items: e2, rest: o2, ...l.util.normalizeParams(a2) });
  }
  function j(e2, t2, n2) {
    return new r.ZodRecord(t2 && t2._zod ? { type: "record", keyType: e2, valueType: t2, ...l.util.normalizeParams(n2) } : { type: "record", keyType: g(), valueType: e2, ...l.util.normalizeParams(t2) });
  }
  function P(e2, t2) {
    let n2 = Array.isArray(e2) ? Object.fromEntries(e2.map((e3) => [e3, e3])) : e2;
    return new r.ZodEnum({ type: "enum", entries: n2, ...l.util.normalizeParams(t2) });
  }
  function S(e2) {
    return new r.ZodTransform({ type: "transform", transform: e2 });
  }
  function z(e2) {
    return new r.ZodOptional({ type: "optional", innerType: e2 });
  }
  function Z(e2) {
    return new r.ZodExactOptional({ type: "optional", innerType: e2 });
  }
  function D(e2) {
    return new r.ZodNullable({ type: "nullable", innerType: e2 });
  }
  function N(e2, t2) {
    return new r.ZodDefault({ type: "default", innerType: e2, get defaultValue() {
      return "function" == typeof t2 ? t2() : l.util.shallowClone(t2);
    } });
  }
  function U(e2, t2) {
    return new r.ZodPrefault({ type: "prefault", innerType: e2, get defaultValue() {
      return "function" == typeof t2 ? t2() : l.util.shallowClone(t2);
    } });
  }
  function A(e2, t2) {
    return new r.ZodNonOptional({ type: "nonoptional", innerType: e2, ...l.util.normalizeParams(t2) });
  }
  function M(e2, t2) {
    return new r.ZodCatch({ type: "catch", innerType: e2, catchValue: "function" == typeof t2 ? t2 : u.util.constantCatch(t2) });
  }
  function T(e2, t2) {
    return new r.ZodPipe({ type: "pipe", in: e2, out: t2 });
  }
  function E(e2) {
    return new r.ZodReadonly({ type: "readonly", innerType: e2 });
  }
  function C(e2) {
    return new r.ZodLazy({ type: "lazy", getter: e2 });
  }
  function L(e2) {
    return new r.ZodFunction({ type: "function", input: Array.isArray(e2?.input) ? I(e2?.input) : e2?.input ?? O($()), output: e2?.output ?? $() });
  }
  function V(e2, t2 = {}) {
    return u._refine(r.ZodCustom, e2, t2);
  }
  function R(e2, t2) {
    return u._superRefine(e2, t2);
  }
  r.ZodType = u.$constructor("ZodType", (e2, t2) => (u.globalConfig.localeError || u.config((0, f.default)()), u.$ZodType.init(e2, t2), e2.def = t2, e2.type = t2.type, e2), { check(...e2) {
    let t2 = this.def;
    return this.clone(l.util.mergeDefs(t2, { checks: [...t2.checks ?? [], ...e2.map((e3) => "function" == typeof e3 ? { _zod: { check: e3, def: { check: "custom" }, onattach: [] } } : e3)] }), { parent: true });
  }, with(...e2) {
    return this.check(...e2);
  }, clone(e2, t2) {
    return u.clone(this, e2, t2);
  }, brand() {
    return this;
  }, register(e2, t2) {
    return e2.add(this, t2), this;
  }, refine(e2, t2) {
    return this.check(V(e2, t2));
  }, superRefine(e2, t2) {
    return this.check(R(e2, t2));
  }, overwrite(e2) {
    return this.check(m.overwrite(e2));
  }, optional() {
    return z(this);
  }, exactOptional() {
    return Z(this);
  }, nullable() {
    return D(this);
  }, nullish() {
    return z(D(this));
  }, nonoptional(e2) {
    return A(this, e2);
  }, array() {
    return O(this);
  }, or(e2) {
    return w([this, e2]);
  }, and(e2) {
    return k(this, e2);
  }, transform(e2) {
    return T(this, S(e2));
  }, default(e2) {
    return N(this, e2);
  }, prefault(e2) {
    return U(this, e2);
  }, catch(e2) {
    return M(this, e2);
  }, pipe(e2) {
    return T(this, e2);
  }, readonly() {
    return E(this);
  }, describe(e2) {
    let t2 = this.clone();
    return u.globalRegistry.add(t2, { description: e2 }), t2;
  }, meta(...e2) {
    if (0 === e2.length) return u.globalRegistry.get(this);
    let t2 = this.clone();
    return u.globalRegistry.add(t2, e2[0]), t2;
  }, isOptional() {
    return this.safeParse(void 0).success;
  }, isNullable() {
    return this.safeParse(null).success;
  }, apply(e2, ...t2) {
    return 0 === t2.length ? e2(this) : e2(this, ...t2);
  }, get "~standard"() {
    return l.util.hide(this, "~standard", { ...u.standardProps(this), jsonSchema: { input: (0, d.createStandardJSONSchemaMethod)(this, "input"), output: (0, d.createStandardJSONSchemaMethod)(this, "output") } });
  }, set "~standard"(e2) {
    l.util.own(this, "~standard", e2);
  }, parse: function e2(t2, r2) {
    return p.parse(this, t2, r2, { callee: e2 });
  }, parseAsync: async function e2(t2, r2) {
    return await p.parseAsync(this, t2, r2, { callee: e2 });
  }, safeParse(e2, t2) {
    return p.safeParse(this, e2, t2);
  }, async safeParseAsync(e2, t2) {
    return p.safeParseAsync(this, e2, t2);
  }, get spa() {
    return this?.safeParseAsync;
  }, set spa(e2) {
    l.util.own(this, "spa", e2);
  }, validate(e2, t2) {
    return p.validate(this, e2, t2);
  }, validateAsync(e2, t2) {
    return p.validateAsync(this, e2, t2);
  }, encode: function e2(t2, r2) {
    return p.encode(this, t2, r2, { callee: e2 });
  }, decode: function e2(t2, r2) {
    return p.decode(this, t2, r2, { callee: e2 });
  }, encodeAsync: async function e2(t2, r2) {
    return await p.encodeAsync(this, t2, r2, { callee: e2 });
  }, decodeAsync: async function e2(t2, r2) {
    return await p.decodeAsync(this, t2, r2, { callee: e2 });
  }, safeEncode(e2, t2) {
    return p.safeEncode(this, e2, t2);
  }, safeDecode(e2, t2) {
    return p.safeDecode(this, e2, t2);
  }, async safeEncodeAsync(e2, t2) {
    return p.safeEncodeAsync(this, e2, t2);
  }, async safeDecodeAsync(e2, t2) {
    return p.safeDecodeAsync(this, e2, t2);
  }, toJSONSchema(e2) {
    return (0, d.createToJSONSchemaMethod)(this, {})(e2);
  }, get description() {
    return u.globalRegistry.get(this)?.description;
  }, get _def() {
    return this._zod.def;
  } }), r._ZodString = u.$constructor("_ZodString", (e2, t2) => {
    u.$ZodString.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.stringProcessor(e2, t3, r2, n2);
  }, l.util.derived({ format: (e2) => s.aggregateChecks(e2).format ?? null, minLength: (e2) => s.aggregateChecks(e2).minimum ?? null, maxLength: (e2) => s.aggregateChecks(e2).maximum ?? null }, { regex(...e2) {
    return this.check(m.regex(...e2));
  }, includes(...e2) {
    return this.check(m.includes(...e2));
  }, startsWith(...e2) {
    return this.check(m.startsWith(...e2));
  }, endsWith(...e2) {
    return this.check(m.endsWith(...e2));
  }, min(...e2) {
    return this.check(m.minLength(...e2));
  }, max(...e2) {
    return this.check(m.maxLength(...e2));
  }, length(...e2) {
    return this.check(m.length(...e2));
  }, nonempty(...e2) {
    return this.check(m.minLength(1, ...e2));
  }, lowercase(e2) {
    return this.check(m.lowercase(e2));
  }, uppercase(e2) {
    return this.check(m.uppercase(e2));
  }, trim() {
    return this.check(m.trim());
  }, normalize(...e2) {
    return this.check(m.normalize(...e2));
  }, toLowerCase() {
    return this.check(m.toLowerCase());
  }, toUpperCase() {
    return this.check(m.toUpperCase());
  }, slugify() {
    return this.check(m.slugify());
  } })), r.ZodString = u.$constructor("ZodString", (e2, t2) => {
    u.$ZodString.init(e2, t2), r._ZodString.init(e2, t2);
  }, { email(e2) {
    return this.check(u._email(r.ZodEmail, e2));
  }, url(e2) {
    return this.check(u._url(r.ZodURL, e2));
  }, jwt(e2) {
    return this.check(u._jwt(r.ZodJWT, e2));
  }, emoji(e2) {
    return this.check(u._emoji(r.ZodEmoji, e2));
  }, guid(e2) {
    return this.check(u._guid(r.ZodGUID, e2));
  }, uuid(e2) {
    return this.check(u._uuid(r.ZodUUID, e2));
  }, uuidv4(e2) {
    return this.check(u._uuidv4(r.ZodUUID, e2));
  }, uuidv6(e2) {
    return this.check(u._uuidv6(r.ZodUUID, e2));
  }, uuidv7(e2) {
    return this.check(u._uuidv7(r.ZodUUID, e2));
  }, nanoid(e2) {
    return this.check(u._nanoid(r.ZodNanoID, e2));
  }, cuid(e2) {
    return this.check(u._cuid(r.ZodCUID, e2));
  }, cuid2(e2) {
    return this.check(u._cuid2(r.ZodCUID2, e2));
  }, ulid(e2) {
    return this.check(u._ulid(r.ZodULID, e2));
  }, base64(e2) {
    return this.check(u._base64(r.ZodBase64, e2));
  }, base64url(e2) {
    return this.check(u._base64url(r.ZodBase64URL, e2));
  }, xid(e2) {
    return this.check(u._xid(r.ZodXID, e2));
  }, ksuid(e2) {
    return this.check(u._ksuid(r.ZodKSUID, e2));
  }, ipv4(e2) {
    return this.check(u._ipv4(r.ZodIPv4, e2));
  }, ipv6(e2) {
    return this.check(u._ipv6(r.ZodIPv6, e2));
  }, cidrv4(e2) {
    return this.check(u._cidrv4(r.ZodCIDRv4, e2));
  }, cidrv6(e2) {
    return this.check(u._cidrv6(r.ZodCIDRv6, e2));
  }, e164(e2) {
    return this.check(u._e164(r.ZodE164, e2));
  }, datetime(e2) {
    return this.check(u._isoDateTime(r.ZodISODateTime, e2));
  }, date(e2) {
    return this.check(u._isoDate(r.ZodISODate, e2));
  }, time(e2) {
    return this.check(u._isoTime(r.ZodISOTime, e2));
  }, duration(e2) {
    return this.check(u._isoDuration(r.ZodISODuration, e2));
  } }), r.ZodStringFormat = u.$constructor("ZodStringFormat", (e2, t2) => {
    u.$ZodStringFormat.init(e2, t2), r._ZodString.init(e2, t2);
  }), r.ZodISODateTime = u.$constructor("ZodISODateTime", (e2, t2) => {
    u.$ZodISODateTime.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodISODate = u.$constructor("ZodISODate", (e2, t2) => {
    u.$ZodISODate.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodISOTime = u.$constructor("ZodISOTime", (e2, t2) => {
    u.$ZodISOTime.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodISODuration = u.$constructor("ZodISODuration", (e2, t2) => {
    u.$ZodISODuration.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodEmail = u.$constructor("ZodEmail", (e2, t2) => {
    u.$ZodEmail.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodGUID = u.$constructor("ZodGUID", (e2, t2) => {
    u.$ZodGUID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodUUID = u.$constructor("ZodUUID", (e2, t2) => {
    u.$ZodUUID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodURL = u.$constructor("ZodURL", (e2, t2) => {
    u.$ZodURL.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodEmoji = u.$constructor("ZodEmoji", (e2, t2) => {
    u.$ZodEmoji.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodNanoID = u.$constructor("ZodNanoID", (e2, t2) => {
    u.$ZodNanoID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCUID = u.$constructor("ZodCUID", (e2, t2) => {
    u.$ZodCUID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCUID2 = u.$constructor("ZodCUID2", (e2, t2) => {
    u.$ZodCUID2.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodULID = u.$constructor("ZodULID", (e2, t2) => {
    u.$ZodULID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodXID = u.$constructor("ZodXID", (e2, t2) => {
    u.$ZodXID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodKSUID = u.$constructor("ZodKSUID", (e2, t2) => {
    u.$ZodKSUID.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodIPv4 = u.$constructor("ZodIPv4", (e2, t2) => {
    u.$ZodIPv4.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodMAC = u.$constructor("ZodMAC", (e2, t2) => {
    u.$ZodMAC.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodIPv6 = u.$constructor("ZodIPv6", (e2, t2) => {
    u.$ZodIPv6.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCIDRv4 = u.$constructor("ZodCIDRv4", (e2, t2) => {
    u.$ZodCIDRv4.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCIDRv6 = u.$constructor("ZodCIDRv6", (e2, t2) => {
    u.$ZodCIDRv6.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodBase64 = u.$constructor("ZodBase64", (e2, t2) => {
    u.$ZodBase64.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodBase64URL = u.$constructor("ZodBase64URL", (e2, t2) => {
    u.$ZodBase64URL.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodE164 = u.$constructor("ZodE164", (e2, t2) => {
    u.$ZodE164.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCreditCard = u.$constructor("ZodCreditCard", (e2, t2) => {
    u.$ZodCreditCard.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodIBAN = u.$constructor("ZodIBAN", (e2, t2) => {
    u.$ZodIBAN.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodJWT = u.$constructor("ZodJWT", (e2, t2) => {
    u.$ZodJWT.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodCustomStringFormat = u.$constructor("ZodCustomStringFormat", (e2, t2) => {
    u.$ZodCustomStringFormat.init(e2, t2), r.ZodStringFormat.init(e2, t2);
  }), r.ZodNumber = u.$constructor("ZodNumber", (e2, t2) => {
    u.$ZodNumber.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.numberProcessor(e2, t3, r2, n2), e2.isFinite = true;
  }, l.util.derived({ minValue: (e2) => {
    let { minimum: t2, exclusiveMinimum: r2 } = s.aggregateChecks(e2);
    return Math.max(t2 ?? -1 / 0, r2 ?? -1 / 0);
  }, maxValue: (e2) => {
    let { maximum: t2, exclusiveMaximum: r2 } = s.aggregateChecks(e2);
    return Math.min(t2 ?? 1 / 0, r2 ?? 1 / 0);
  }, isInt: (e2) => {
    let { isInt: t2, multipleOf: r2 } = s.aggregateChecks(e2);
    return !!t2 || !!r2?.some(Number.isSafeInteger);
  }, format: (e2) => s.aggregateChecks(e2).format ?? null }, { gt(e2, t2) {
    return this.check(m.gt(e2, t2));
  }, gte(e2, t2) {
    return this.check(m.gte(e2, t2));
  }, min(e2, t2) {
    return this.check(m.gte(e2, t2));
  }, lt(e2, t2) {
    return this.check(m.lt(e2, t2));
  }, lte(e2, t2) {
    return this.check(m.lte(e2, t2));
  }, max(e2, t2) {
    return this.check(m.lte(e2, t2));
  }, int(e2) {
    return this.check(y(e2));
  }, safe(e2) {
    return this.check(y(e2));
  }, positive(e2) {
    return this.check(m.gt(0, e2));
  }, nonnegative(e2) {
    return this.check(m.gte(0, e2));
  }, negative(e2) {
    return this.check(m.lt(0, e2));
  }, nonpositive(e2) {
    return this.check(m.lte(0, e2));
  }, multipleOf(e2, t2) {
    return this.check(m.multipleOf(e2, t2));
  }, step(e2, t2) {
    return this.check(m.multipleOf(e2, t2));
  }, finite() {
    return this;
  } })), r.ZodNumberFormat = u.$constructor("ZodNumberFormat", (e2, t2) => {
    u.$ZodNumberFormat.init(e2, t2), r.ZodNumber.init(e2, t2);
  }), r.ZodBoolean = u.$constructor("ZodBoolean", (e2, t2) => {
    u.$ZodBoolean.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.booleanProcessor(e2, t3, r2, n2);
  }), r.ZodBigInt = u.$constructor("ZodBigInt", (e2, t2) => {
    u.$ZodBigInt.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.bigintProcessor(e2, t3, r2, n2);
  }, l.util.derived({ minValue: (e2) => s.aggregateChecks(e2).minimum ?? null, maxValue: (e2) => s.aggregateChecks(e2).maximum ?? null, format: (e2) => s.aggregateChecks(e2).format ?? null }, { gte(e2, t2) {
    return this.check(m.gte(e2, t2));
  }, min(e2, t2) {
    return this.check(m.gte(e2, t2));
  }, gt(e2, t2) {
    return this.check(m.gt(e2, t2));
  }, lt(e2, t2) {
    return this.check(m.lt(e2, t2));
  }, lte(e2, t2) {
    return this.check(m.lte(e2, t2));
  }, max(e2, t2) {
    return this.check(m.lte(e2, t2));
  }, positive(e2) {
    return this.check(m.gt(BigInt(0), e2));
  }, negative(e2) {
    return this.check(m.lt(BigInt(0), e2));
  }, nonpositive(e2) {
    return this.check(m.lte(BigInt(0), e2));
  }, nonnegative(e2) {
    return this.check(m.gte(BigInt(0), e2));
  }, multipleOf(e2, t2) {
    return this.check(m.multipleOf(e2, t2));
  } })), r.ZodBigIntFormat = u.$constructor("ZodBigIntFormat", (e2, t2) => {
    u.$ZodBigIntFormat.init(e2, t2), r.ZodBigInt.init(e2, t2);
  }), r.ZodSymbol = u.$constructor("ZodSymbol", (e2, t2) => {
    u.$ZodSymbol.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.symbolProcessor(e2, t3, r2, n2);
  }), r.ZodUndefined = u.$constructor("ZodUndefined", (e2, t2) => {
    u.$ZodUndefined.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.undefinedProcessor(e2, t3, r2, n2);
  }), r.ZodNull = u.$constructor("ZodNull", (e2, t2) => {
    u.$ZodNull.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.nullProcessor(e2, t3, r2, n2);
  }), r.ZodAny = u.$constructor("ZodAny", (e2, t2) => {
    u.$ZodAny.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.anyProcessor(e2, t3, r2, n2);
  }), r.ZodUnknown = u.$constructor("ZodUnknown", (e2, t2) => {
    u.$ZodUnknown.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.unknownProcessor(e2, t3, r2, n2);
  }), r.ZodNever = u.$constructor("ZodNever", (e2, t2) => {
    u.$ZodNever.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.neverProcessor(e2, t3, r2, n2);
  }), r.ZodVoid = u.$constructor("ZodVoid", (e2, t2) => {
    u.$ZodVoid.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.voidProcessor(e2, t3, r2, n2);
  }), r.ZodDate = u.$constructor("ZodDate", (e2, t2) => {
    u.$ZodDate.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.dateProcessor(e2, t3, r2, n2), e2.min = (t3, r2) => e2.check(m.gte(t3, r2)), e2.max = (t3, r2) => e2.check(m.lte(t3, r2));
  }, l.util.derived({ minDate: (e2) => {
    let { minimum: t2 } = s.aggregateChecks(e2);
    return t2 ? new Date(t2) : null;
  }, maxDate: (e2) => {
    let { maximum: t2 } = s.aggregateChecks(e2);
    return t2 ? new Date(t2) : null;
  } }, {})), r.ZodArray = u.$constructor("ZodArray", (e2, t2) => {
    v(), u.$ZodArray.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.arrayProcessor(e2, t3, r2, n2), e2.element = t2.element;
  }, { min(e2, t2) {
    return this.check(m.minLength(e2, t2));
  }, nonempty(e2) {
    return this.check(m.minLength(1, e2));
  }, max(e2, t2) {
    return this.check(m.maxLength(e2, t2));
  }, length(e2, t2) {
    return this.check(m.length(e2, t2));
  }, unwrap() {
    return this.element;
  } }), r.ZodObject = u.$constructor("ZodObject", (e2, t2) => {
    v(), u.$ZodObjectJIT.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.objectProcessor(e2, t3, r2, n2), l.util.installLazyProp(e2, "shape", (e3) => e3._zod.def.shape, false);
  }, { keyof() {
    return P(Object.keys(this._zod.def.shape));
  }, catchall(e2) {
    return this.clone(l.util.mergeDefs(this._zod.def, { catchall: e2 }));
  }, passthrough() {
    return this.clone(l.util.mergeDefs(this._zod.def, { catchall: $() }));
  }, loose() {
    return this.clone(l.util.mergeDefs(this._zod.def, { catchall: $() }));
  }, strict() {
    return this.clone(l.util.mergeDefs(this._zod.def, { catchall: x() }));
  }, strip() {
    return this.clone(l.util.mergeDefs(this._zod.def, { catchall: void 0 }));
  }, extend(e2) {
    return l.util.extend(this, e2);
  }, safeExtend(e2) {
    return l.util.safeExtend(this, e2);
  }, merge(e2) {
    return l.util.merge(this, e2);
  }, pick(e2) {
    return l.util.pick(this, e2);
  }, omit(e2) {
    return l.util.omit(this, e2);
  }, partial(...e2) {
    return l.util.partial(r.ZodOptional, this, e2[0]);
  }, exactPartial(...e2) {
    return l.util.partial(r.ZodExactOptional, this, e2[0], "exactPartial");
  }, required(...e2) {
    return l.util.required(r.ZodNonOptional, this, e2[0]);
  } }), r.ZodUnion = u.$constructor("ZodUnion", (e2, t2) => {
    u.$ZodUnion.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.unionProcessor(e2, t3, r2, n2), e2.options = t2.options;
  }), r.ZodXor = u.$constructor("ZodXor", (e2, t2) => {
    r.ZodUnion.init(e2, t2), u.$ZodXor.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.unionProcessor(e2, t3, r2, n2), e2.options = t2.options;
  }), r.ZodDiscriminatedUnion = u.$constructor("ZodDiscriminatedUnion", (e2, t2) => {
    r.ZodUnion.init(e2, t2), u.$ZodDiscriminatedUnion.init(e2, t2);
  }), r.ZodIntersection = u.$constructor("ZodIntersection", (e2, t2) => {
    u.$ZodIntersection.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.intersectionProcessor(e2, t3, r2, n2);
  }), r.ZodTuple = u.$constructor("ZodTuple", (e2, t2) => {
    v(), u.$ZodTuple.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.tupleProcessor(e2, t3, r2, n2);
  }, { rest(e2) {
    return this.clone({ ...this._zod.def, rest: e2 });
  }, partial() {
    let e2 = this._zod.def;
    if (e2.checks?.length) throw Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({ ...e2, items: e2.items.map((e3) => new r.ZodOptional({ type: "optional", innerType: e3 })) });
  } }), r.ZodRecord = u.$constructor("ZodRecord", (e2, t2) => {
    v(), u.$ZodRecord.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.recordProcessor(e2, t3, r2, n2), e2.keyType = t2.keyType, e2.valueType = t2.valueType;
  }), r.ZodMap = u.$constructor("ZodMap", (e2, t2) => {
    v(), u.$ZodMap.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.mapProcessor(e2, t3, r2, n2), e2.keyType = t2.keyType, e2.valueType = t2.valueType, e2.min = (...t3) => e2.check(u._minSize(...t3)), e2.nonempty = (t3) => e2.check(u._minSize(1, t3)), e2.max = (...t3) => e2.check(u._maxSize(...t3)), e2.size = (...t3) => e2.check(u._size(...t3));
  }), r.ZodSet = u.$constructor("ZodSet", (e2, t2) => {
    v(), u.$ZodSet.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.setProcessor(e2, t3, r2, n2), e2.min = (...t3) => e2.check(u._minSize(...t3)), e2.nonempty = (t3) => e2.check(u._minSize(1, t3)), e2.max = (...t3) => e2.check(u._maxSize(...t3)), e2.size = (...t3) => e2.check(u._size(...t3));
  }), r.ZodEnum = u.$constructor("ZodEnum", (e2, t2) => {
    u.$ZodEnum.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n3) => s.enumProcessor(e2, t3, r2, n3), e2.enum = t2.entries, e2.options = [...e2._zod.values];
    let n2 = new Set(Object.keys(t2.entries));
    e2.extract = (e3, i2) => {
      let a2 = {};
      for (let r2 of e3) if (n2.has(r2)) a2[r2] = t2.entries[r2];
      else throw Error(`Key ${r2} not found in enum`);
      return new r.ZodEnum({ ...t2, checks: [], ...l.util.normalizeParams(i2), entries: a2 });
    }, e2.exclude = (e3, i2) => {
      let a2 = { ...t2.entries };
      for (let t3 of e3) if (n2.has(t3)) delete a2[t3];
      else throw Error(`Key ${t3} not found in enum`);
      return new r.ZodEnum({ ...t2, checks: [], ...l.util.normalizeParams(i2), entries: a2 });
    };
  }), r.ZodLiteral = u.$constructor("ZodLiteral", (e2, t2) => {
    u.$ZodLiteral.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.literalProcessor(e2, t3, r2, n2), e2.values = new Set(t2.values), Object.defineProperty(e2, "value", { get() {
      if (t2.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t2.values[0];
    } });
  }), r.ZodFile = u.$constructor("ZodFile", (e2, t2) => {
    u.$ZodFile.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.fileProcessor(e2, t3, r2, n2), e2.min = (t3, r2) => e2.check(u._minSize(t3, r2)), e2.max = (t3, r2) => e2.check(u._maxSize(t3, r2)), e2.mime = (t3, r2) => e2.check(u._mime(Array.isArray(t3) ? t3 : [t3], r2));
  }), r.ZodTransform = u.$constructor("ZodTransform", (e2, t2) => {
    v(), u.$ZodTransform.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.transformProcessor(e2, t3, r2, n2), e2._zod.parse = (r2, n2) => {
      if ("backward" === n2.direction) throw new u.$ZodEncodeError(e2.constructor.name);
      r2.addIssue = (n3) => {
        "string" == typeof n3 ? r2.issues.push(l.util.issue(n3, r2.value, t2)) : (n3.fatal && (n3.continue = false), n3.code ?? (n3.code = "custom"), "input" in n3 || (n3.input = r2.value), n3.inst ?? (n3.inst = e2), r2.issues.push(l.util.issue(n3)));
      };
      let i2 = t2.transform(r2.value, r2);
      return i2 instanceof Promise ? i2.then((e3) => (r2.value = e3, r2)) : (r2.value = i2, r2);
    };
  }), r.ZodOptional = u.$constructor("ZodOptional", (e2, t2) => {
    u.$ZodOptional.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.optionalProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodExactOptional = u.$constructor("ZodExactOptional", (e2, t2) => {
    u.$ZodExactOptional.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.optionalProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodNullable = u.$constructor("ZodNullable", (e2, t2) => {
    u.$ZodNullable.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.nullableProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodDefault = u.$constructor("ZodDefault", (e2, t2) => {
    u.$ZodDefault.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.defaultProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType, e2.removeDefault = e2.unwrap;
  }), r.ZodPrefault = u.$constructor("ZodPrefault", (e2, t2) => {
    u.$ZodPrefault.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.prefaultProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodNonOptional = u.$constructor("ZodNonOptional", (e2, t2) => {
    u.$ZodNonOptional.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.nonoptionalProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodSuccess = u.$constructor("ZodSuccess", (e2, t2) => {
    u.$ZodSuccess.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.successProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodCatch = u.$constructor("ZodCatch", (e2, t2) => {
    u.$ZodCatch.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.catchProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType, e2.removeCatch = e2.unwrap;
  }), r.ZodNaN = u.$constructor("ZodNaN", (e2, t2) => {
    u.$ZodNaN.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.nanProcessor(e2, t3, r2, n2);
  }), r.ZodPipe = u.$constructor("ZodPipe", (e2, t2) => {
    u.$ZodPipe.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.pipeProcessor(e2, t3, r2, n2), e2.in = t2.in, e2.out = t2.out;
  }), r.ZodCodec = u.$constructor("ZodCodec", (e2, t2) => {
    r.ZodPipe.init(e2, t2), u.$ZodCodec.init(e2, t2);
  }), r.ZodPreprocess = u.$constructor("ZodPreprocess", (e2, t2) => {
    r.ZodPipe.init(e2, t2), u.$ZodPreprocess.init(e2, t2);
  }), r.ZodReadonly = u.$constructor("ZodReadonly", (e2, t2) => {
    u.$ZodReadonly.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.readonlyProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodTemplateLiteral = u.$constructor("ZodTemplateLiteral", (e2, t2) => {
    u.$ZodTemplateLiteral.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.templateLiteralProcessor(e2, t3, r2, n2);
  }), r.ZodLazy = u.$constructor("ZodLazy", (e2, t2) => {
    u.$ZodLazy.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.lazyProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.getter();
  }), r.ZodPromise = u.$constructor("ZodPromise", (e2, t2) => {
    u.$ZodPromise.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.promiseProcessor(e2, t3, r2, n2), e2.unwrap = () => e2._zod.def.innerType;
  }), r.ZodFunction = u.$constructor("ZodFunction", (e2, t2) => {
    u.$ZodFunction.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.functionProcessor(e2, t3, r2, n2);
  }), r.ZodCustom = u.$constructor("ZodCustom", (e2, t2) => {
    u.$ZodCustom.init(e2, t2), r.ZodType.init(e2, t2), e2._zod.processJSONSchema = (t3, r2, n2) => s.customProcessor(e2, t3, r2, n2);
  }), r.describe = u.describe, r.meta = u.meta, r.ZodInstanceOf = u.$constructor("ZodInstanceOf", (e2, t2) => {
    r.ZodCustom.init(e2, t2);
  }, { properties(e2, t2) {
    return this.check(u._properties(e2, t2));
  } }), r.stringbool = (...e2) => u._stringbool({ Codec: r.ZodCodec, Boolean: r.ZodBoolean, String: r.ZodString }, ...e2);
  for (var B = Object.getOwnPropertyNames(r), F = 0; F < B.length; F++) {
    var J, K = Object.getOwnPropertyDescriptor(r, B[F]);
    if (K && K.get && K.configurable) {
      try {
        J = K.get();
      } catch (e2) {
        continue;
      }
      void 0 !== J && Object.defineProperty(r, B[F], { value: J, writable: false, enumerable: K.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 766768, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.TimePrecision = void 0, r._string = function(e2, t2) {
    return new e2(c({ type: "string", ...s.normalizeParams(t2) }));
  }, r._coercedString = function(e2, t2) {
    return new e2(c({ type: "string", coerce: true, ...s.normalizeParams(t2) }));
  }, r._email = function(e2, t2) {
    return new e2({ type: "string", format: "email", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._guid = function(e2, t2) {
    return new e2({ type: "string", format: "guid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._uuid = function(e2, t2) {
    return new e2({ type: "string", format: "uuid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._uuidv4 = function(e2, t2) {
    return new e2({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v4", ...s.normalizeParams(t2) });
  }, r._uuidv6 = function(e2, t2) {
    return new e2({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v6", ...s.normalizeParams(t2) });
  }, r._uuidv7 = function(e2, t2) {
    return new e2({ type: "string", format: "uuid", check: "string_format", abort: false, version: "v7", ...s.normalizeParams(t2) });
  }, r._url = function(e2, t2) {
    return new e2({ type: "string", format: "url", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._emoji = function(e2, t2) {
    return new e2({ type: "string", format: "emoji", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._nanoid = function(e2, t2) {
    return new e2({ type: "string", format: "nanoid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._cuid = function(e2, t2) {
    return new e2({ type: "string", format: "cuid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._cuid2 = function(e2, t2) {
    return new e2({ type: "string", format: "cuid2", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._ulid = function(e2, t2) {
    return new e2({ type: "string", format: "ulid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._xid = function(e2, t2) {
    return new e2({ type: "string", format: "xid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._ksuid = function(e2, t2) {
    return new e2({ type: "string", format: "ksuid", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._ipv4 = function(e2, t2) {
    return new e2({ type: "string", format: "ipv4", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._ipv6 = function(e2, t2) {
    return new e2({ type: "string", format: "ipv6", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._mac = function(e2, t2) {
    return new e2({ type: "string", format: "mac", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._cidrv4 = function(e2, t2) {
    return new e2({ type: "string", format: "cidrv4", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._cidrv6 = function(e2, t2) {
    return new e2({ type: "string", format: "cidrv6", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._base64 = function(e2, t2) {
    return new e2({ type: "string", format: "base64", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._base64url = function(e2, t2) {
    return new e2({ type: "string", format: "base64url", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._e164 = function(e2, t2) {
    return new e2({ type: "string", format: "e164", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._creditCard = function(e2, t2) {
    return new e2({ type: "string", format: "credit_card", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._iban = function(e2, t2) {
    return new e2({ type: "string", format: "iban", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._jwt = function(e2, t2) {
    return new e2({ type: "string", format: "jwt", check: "string_format", abort: false, ...s.normalizeParams(t2) });
  }, r._isoDateTime = function(e2, t2) {
    return new e2({ type: "string", format: "datetime", check: "string_format", offset: false, local: false, precision: null, ...s.normalizeParams(t2) });
  }, r._isoDate = function(e2, t2) {
    return new e2({ type: "string", format: "date", check: "string_format", ...s.normalizeParams(t2) });
  }, r._isoTime = function(e2, t2) {
    return new e2({ type: "string", format: "time", check: "string_format", precision: null, ...s.normalizeParams(t2) });
  }, r._isoDuration = function(e2, t2) {
    return new e2({ type: "string", format: "duration", check: "string_format", ...s.normalizeParams(t2) });
  }, r._number = function(e2, t2) {
    return new e2(c({ type: "number", checks: [], ...s.normalizeParams(t2) }));
  }, r._coercedNumber = function(e2, t2) {
    return new e2(c({ type: "number", coerce: true, checks: [], ...s.normalizeParams(t2) }));
  }, r._int = function(e2, t2) {
    return new e2({ type: "number", check: "number_format", abort: false, format: "safeint", ...s.normalizeParams(t2) });
  }, r._float32 = function(e2, t2) {
    return new e2({ type: "number", check: "number_format", abort: false, format: "float32", ...s.normalizeParams(t2) });
  }, r._float64 = function(e2, t2) {
    return new e2({ type: "number", check: "number_format", abort: false, format: "float64", ...s.normalizeParams(t2) });
  }, r._int32 = function(e2, t2) {
    return new e2({ type: "number", check: "number_format", abort: false, format: "int32", ...s.normalizeParams(t2) });
  }, r._uint32 = function(e2, t2) {
    return new e2({ type: "number", check: "number_format", abort: false, format: "uint32", ...s.normalizeParams(t2) });
  }, r._boolean = function(e2, t2) {
    return new e2({ type: "boolean", ...s.normalizeParams(t2) });
  }, r._coercedBoolean = function(e2, t2) {
    return new e2({ type: "boolean", coerce: true, ...s.normalizeParams(t2) });
  }, r._bigint = function(e2, t2) {
    return new e2({ type: "bigint", ...s.normalizeParams(t2) });
  }, r._coercedBigint = function(e2, t2) {
    return new e2({ type: "bigint", coerce: true, ...s.normalizeParams(t2) });
  }, r._int64 = function(e2, t2) {
    return new e2({ type: "bigint", check: "bigint_format", abort: false, format: "int64", ...s.normalizeParams(t2) });
  }, r._uint64 = function(e2, t2) {
    return new e2({ type: "bigint", check: "bigint_format", abort: false, format: "uint64", ...s.normalizeParams(t2) });
  }, r._symbol = function(e2, t2) {
    return new e2({ type: "symbol", ...s.normalizeParams(t2) });
  }, r._undefined = function(e2, t2) {
    return new e2({ type: "undefined", ...s.normalizeParams(t2) });
  }, r._null = function(e2, t2) {
    return new e2({ type: "null", ...s.normalizeParams(t2) });
  }, r._any = function(e2) {
    return new e2({ type: "any" });
  }, r._unknown = function(e2) {
    return new e2({ type: "unknown" });
  }, r._never = function(e2, t2) {
    return new e2({ type: "never", ...s.normalizeParams(t2) });
  }, r._void = function(e2, t2) {
    return new e2({ type: "void", ...s.normalizeParams(t2) });
  }, r._date = function(e2, t2) {
    return new e2({ type: "date", ...s.normalizeParams(t2) });
  }, r._coercedDate = function(e2, t2) {
    return new e2({ type: "date", coerce: true, ...s.normalizeParams(t2) });
  }, r._nan = function(e2, t2) {
    return new e2({ type: "nan", ...s.normalizeParams(t2) });
  }, r._lt = d, r._lte = f, r._max = f, r._lte = f, r._max = f, r._gt = m, r._gte = p, r._min = p, r._gte = p, r._min = p, r._positive = function(e2) {
    return m(0, e2);
  }, r._negative = function(e2) {
    return d(0, e2);
  }, r._nonpositive = function(e2) {
    return f(0, e2);
  }, r._nonnegative = function(e2) {
    return p(0, e2);
  }, r._multipleOf = function(e2, t2) {
    return new o.$ZodCheckMultipleOf({ check: "multiple_of", ...s.normalizeParams(t2), value: e2 });
  }, r._maxSize = function(e2, t2) {
    return new o.$ZodCheckMaxSize({ check: "max_size", ...s.normalizeParams(t2), maximum: e2 });
  }, r._minSize = function(e2, t2) {
    return new o.$ZodCheckMinSize({ check: "min_size", ...s.normalizeParams(t2), minimum: e2 });
  }, r._size = function(e2, t2) {
    return new o.$ZodCheckSizeEquals({ check: "size_equals", ...s.normalizeParams(t2), size: e2 });
  }, r._maxLength = function(e2, t2) {
    return new o.$ZodCheckMaxLength({ check: "max_length", ...s.normalizeParams(t2), maximum: e2 });
  }, r._minLength = function(e2, t2) {
    return new o.$ZodCheckMinLength({ check: "min_length", ...s.normalizeParams(t2), minimum: e2 });
  }, r._length = function(e2, t2) {
    return new o.$ZodCheckLengthEquals({ check: "length_equals", ...s.normalizeParams(t2), length: e2 });
  }, r._regex = function(e2, t2) {
    return new o.$ZodCheckRegex({ check: "string_format", format: "regex", ...s.normalizeParams(t2), pattern: e2 });
  }, r._lowercase = function(e2) {
    return new o.$ZodCheckLowerCase({ check: "string_format", format: "lowercase", ...s.normalizeParams(e2) });
  }, r._uppercase = function(e2) {
    return new o.$ZodCheckUpperCase({ check: "string_format", format: "uppercase", ...s.normalizeParams(e2) });
  }, r._includes = function(e2, t2) {
    return new o.$ZodCheckIncludes({ check: "string_format", format: "includes", ...s.normalizeParams(t2), includes: e2 });
  }, r._startsWith = function(e2, t2) {
    return new o.$ZodCheckStartsWith({ check: "string_format", format: "starts_with", ...s.normalizeParams(t2), prefix: e2 });
  }, r._endsWith = function(e2, t2) {
    return new o.$ZodCheckEndsWith({ check: "string_format", format: "ends_with", ...s.normalizeParams(t2), suffix: e2 });
  }, r._property = function(e2, t2, r2) {
    return new o.$ZodCheckProperty({ check: "property", property: e2, schema: t2, ...s.normalizeParams(r2) });
  }, r._properties = function(e2, t2) {
    return new o.$ZodCheckProperties({ check: "properties", shape: e2, ...s.normalizeParams(t2) });
  }, r._mime = function(e2, t2) {
    return new o.$ZodCheckMimeType({ check: "mime_type", mime: e2, ...s.normalizeParams(t2) });
  }, r._overwrite = v, r._normalize = function(e2) {
    return v((t2) => t2.normalize(e2));
  }, r._trim = function() {
    return v((e2) => e2.trim());
  }, r._toLowerCase = function() {
    return v((e2) => e2.toLowerCase());
  }, r._toUpperCase = function() {
    return v((e2) => e2.toUpperCase());
  }, r._slugify = function() {
    return v((e2) => s.slugify(e2));
  }, r._array = function(e2, t2, r2) {
    return new e2({ type: "array", element: t2, ...s.normalizeParams(r2) });
  }, r._union = function(e2, t2, r2) {
    return new e2({ type: "union", options: t2, ...s.normalizeParams(r2) });
  }, r._xor = function(e2, t2, r2) {
    return new e2({ type: "union", options: t2, inclusive: false, ...s.normalizeParams(r2) });
  }, r._discriminatedUnion = function(e2, t2, r2, n2) {
    return new e2({ type: "union", options: r2, discriminator: t2, ...s.normalizeParams(n2) });
  }, r._intersection = function(e2, t2, r2) {
    return new e2({ type: "intersection", left: t2, right: r2 });
  }, r._tuple = function(e2, t2, r2, n2) {
    let i2 = r2 instanceof l.$ZodType, a2 = i2 ? n2 : r2;
    return new e2({ type: "tuple", items: t2, rest: i2 ? r2 : null, ...s.normalizeParams(a2) });
  }, r._record = function(e2, t2, r2, n2) {
    return new e2({ type: "record", keyType: t2, valueType: r2, ...s.normalizeParams(n2) });
  }, r._map = function(e2, t2, r2, n2) {
    return new e2({ type: "map", keyType: t2, valueType: r2, ...s.normalizeParams(n2) });
  }, r._set = function(e2, t2, r2) {
    return new e2({ type: "set", valueType: t2, ...s.normalizeParams(r2) });
  }, r._enum = function(e2, t2, r2) {
    return new e2({ type: "enum", entries: Array.isArray(t2) ? Object.fromEntries(t2.map((e3) => [e3, e3])) : t2, ...s.normalizeParams(r2) });
  }, r._nativeEnum = function(e2, t2, r2) {
    return new e2({ type: "enum", entries: t2, ...s.normalizeParams(r2) });
  }, r._literal = function(e2, t2, r2) {
    return new e2({ type: "literal", values: Array.isArray(t2) ? t2 : [t2], ...s.normalizeParams(r2) });
  }, r._file = function(e2, t2) {
    return new e2({ type: "file", ...s.normalizeParams(t2) });
  }, r._transform = function(e2, t2) {
    return new e2({ type: "transform", transform: t2 });
  }, r._optional = function(e2, t2) {
    return new e2({ type: "optional", innerType: t2 });
  }, r._nullable = function(e2, t2) {
    return new e2({ type: "nullable", innerType: t2 });
  }, r._default = function(e2, t2, r2) {
    return new e2({ type: "default", innerType: t2, get defaultValue() {
      return "function" == typeof r2 ? r2() : s.shallowClone(r2);
    } });
  }, r._nonoptional = function(e2, t2, r2) {
    return new e2({ type: "nonoptional", innerType: t2, ...s.normalizeParams(r2) });
  }, r._success = function(e2, t2) {
    return new e2({ type: "success", innerType: t2 });
  }, r._catch = function(e2, t2, r2) {
    return new e2({ type: "catch", innerType: t2, catchValue: "function" == typeof r2 ? r2 : s.constantCatch(r2) });
  }, r._pipe = function(e2, t2, r2) {
    return new e2({ type: "pipe", in: t2, out: r2 });
  }, r._readonly = function(e2, t2) {
    return new e2({ type: "readonly", innerType: t2 });
  }, r._templateLiteral = function(e2, t2, r2) {
    return new e2({ type: "template_literal", parts: t2, ...s.normalizeParams(r2) });
  }, r._lazy = function(e2, t2) {
    return new e2({ type: "lazy", getter: t2 });
  }, r._promise = function(e2, t2) {
    return new e2({ type: "promise", innerType: t2 });
  }, r._custom = function(e2, t2, r2) {
    let n2 = s.normalizeParams(r2);
    return n2.abort ?? (n2.abort = true), new e2({ type: "custom", check: "custom", fn: t2, ...n2 });
  }, r._refine = function(e2, t2, r2) {
    return new e2({ type: "custom", check: "custom", fn: t2, ...s.normalizeParams(r2) });
  }, r._superRefine = function(e2, t2) {
    let r2 = g((t3) => (t3.addIssue = (e3) => {
      "string" == typeof e3 ? t3.issues.push(s.issue(e3, t3.value, r2._zod.def)) : (e3.fatal && (e3.continue = false), e3.code ?? (e3.code = "custom"), "input" in e3 || (e3.input = t3.value), e3.inst ?? (e3.inst = r2), e3.continue ?? (e3.continue = !r2._zod.def.abort), t3.issues.push(s.issue(e3)));
    }, e2(t3.value, t3)), t2);
    return r2;
  }, r._check = g, r.describe = function(e2) {
    let t2 = new o.$ZodCheck({ check: "describe" });
    return t2._zod.onattach = [(t3) => {
      let r2 = u.globalRegistry.get(t3) ?? {};
      u.globalRegistry.add(t3, { ...r2, description: e2 });
    }], t2._zod.check = () => {
    }, t2;
  }, r.meta = function(e2) {
    let t2 = new o.$ZodCheck({ check: "meta" });
    return t2._zod.onattach = [(t3) => {
      let r2 = u.globalRegistry.get(t3) ?? {};
      u.globalRegistry.add(t3, { ...r2, ...e2 });
    }], t2._zod.check = () => {
    }, t2;
  }, r._stringbool = function(e2, t2) {
    let r2 = s.normalizeParams(t2), n2 = r2.truthy ?? ["true", "1", "yes", "on", "y", "enabled"], i2 = r2.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
    "sensitive" !== r2.case && (n2 = n2.map((e3) => "string" == typeof e3 ? e3.toLowerCase() : e3), i2 = i2.map((e3) => "string" == typeof e3 ? e3.toLowerCase() : e3));
    let a2 = new Set(n2), o2 = new Set(i2), u2 = e2.Codec ?? l.$ZodCodec, c2 = e2.Boolean ?? l.$ZodBoolean, d2 = new u2({ type: "pipe", in: new (e2.String ?? l.$ZodString)({ type: "string", error: r2.error }), out: new c2({ type: "boolean", error: r2.error }), transform: (e3, t3) => {
      let n3 = e3;
      return "sensitive" !== r2.case && (n3 = n3.toLowerCase()), !!a2.has(n3) || !o2.has(n3) && (t3.issues.push({ code: "invalid_value", expected: "stringbool", values: [...a2, ...o2], input: t3.value, inst: d2, continue: false }), {});
    }, reverseTransform: (e3, t3) => true === e3 ? n2[0] || "true" : i2[0] || "false", error: r2.error });
    return d2._zod.bag.truthy = n2, d2._zod.bag.falsy = i2, d2._zod.bag.case = r2.case ?? "insensitive", d2;
  }, r._stringFormat = function(e2, t2, r2, n2 = {}) {
    let i2 = { check: "string_format", type: "string", format: t2, fn: "function" == typeof r2 ? r2 : (e3) => r2.test(e3), ...s.normalizeParams(n2) };
    return r2 instanceof RegExp && (i2.pattern = r2), new e2(i2);
  };
  let o = a(e.r(234852)), u = a(e.r(774804)), l = a(e.r(559581)), s = a(e.r(77331));
  function c(e2) {
    return e2.checks && (e2.checks = [...e2.checks]), e2;
  }
  function d(e2, t2) {
    return new o.$ZodCheckLessThan({ check: "less_than", ...s.normalizeParams(t2), value: e2, inclusive: false });
  }
  function f(e2, t2) {
    return new o.$ZodCheckLessThan({ check: "less_than", ...s.normalizeParams(t2), value: e2, inclusive: true });
  }
  function m(e2, t2) {
    return new o.$ZodCheckGreaterThan({ check: "greater_than", ...s.normalizeParams(t2), value: e2, inclusive: false });
  }
  function p(e2, t2) {
    return new o.$ZodCheckGreaterThan({ check: "greater_than", ...s.normalizeParams(t2), value: e2, inclusive: true });
  }
  function v(e2) {
    return new o.$ZodCheckOverwrite({ check: "overwrite", tx: e2 });
  }
  function g(e2, t2) {
    let r2 = new o.$ZodCheck({ check: "custom", ...s.normalizeParams(t2) });
    return r2._zod.check = e2, r2;
  }
  r.TimePrecision = { Any: null, Minute: -1, Second: 0, Millisecond: 3, Microsecond: 6 };
  for (var b = Object.getOwnPropertyNames(r), y = 0; y < b.length; y++) {
    var h, _ = Object.getOwnPropertyDescriptor(r, b[y]);
    if (_ && _.get && _.configurable) {
      try {
        h = _.get();
      } catch (e2) {
        continue;
      }
      void 0 !== h && Object.defineProperty(r, b[y], { value: h, writable: false, enumerable: _.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 234852, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.$ZodCheckOverwrite = r.$ZodCheckMimeType = r.$ZodCheckProperties = r.$ZodCheckProperty = r.$ZodCheckEndsWith = r.$ZodCheckStartsWith = r.$ZodCheckIncludes = r.$ZodCheckUpperCase = r.$ZodCheckLowerCase = r.$ZodCheckRegex = r.$ZodCheckStringFormat = r.$ZodCheckLengthEquals = r.$ZodCheckMinLength = r.$ZodCheckMaxLength = r.$ZodCheckSizeEquals = r.$ZodCheckMinSize = r.$ZodCheckMaxSize = r.$ZodCheckBigIntFormat = r.$ZodCheckNumberFormat = r.$ZodCheckMultipleOf = r.$ZodCheckGreaterThan = r.$ZodCheckLessThan = r.$ZodCheck = void 0;
  let o = a(e.r(62458)), u = a(e.r(34738)), l = a(e.r(77331));
  r.$ZodCheck = o.$constructor("$ZodCheck", (e2, t2) => {
    var r2;
    e2._zod ?? (e2._zod = {}), e2._zod.def = t2, (r2 = e2._zod).onattach ?? (r2.onattach = []);
  });
  let s = (e2) => {
    let t2 = e2.value;
    return !l.nullish(t2) && void 0 !== t2.size;
  }, c = (e2) => {
    let t2 = e2.value;
    return !l.nullish(t2) && void 0 !== t2.length;
  }, d = { number: "number", bigint: "bigint", object: "date" };
  function f(e2, t2, r2) {
    e2.issues.length && t2.issues.push(...l.prefixIssues(r2, e2.issues));
  }
  r.$ZodCheckLessThan = o.$constructor("$ZodCheckLessThan", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = d[typeof t2.value];
    e2._zod.check = (r2) => {
      (t2.inclusive ? r2.value <= t2.value : r2.value < t2.value) || r2.issues.push({ origin: d[typeof r2.value] ?? n2, code: "too_big", maximum: "object" == typeof t2.value ? t2.value.getTime() : t2.value, input: r2.value, inclusive: t2.inclusive, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckGreaterThan = o.$constructor("$ZodCheckGreaterThan", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = d[typeof t2.value];
    e2._zod.check = (r2) => {
      (t2.inclusive ? r2.value >= t2.value : r2.value > t2.value) || r2.issues.push({ origin: d[typeof r2.value] ?? n2, code: "too_small", minimum: "object" == typeof t2.value ? t2.value.getTime() : t2.value, input: r2.value, inclusive: t2.inclusive, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckMultipleOf = o.$constructor("$ZodCheckMultipleOf", (e2, t2) => {
    r.$ZodCheck.init(e2, t2), e2._zod.check = (r2) => {
      if (typeof r2.value != typeof t2.value) throw Error("Cannot mix number and bigint in multiple_of check.");
      ("bigint" == typeof r2.value ? t2.value !== BigInt(0) && r2.value % t2.value === BigInt(0) : 0 === l.floatSafeRemainder(r2.value, t2.value)) || r2.issues.push({ origin: typeof r2.value, code: "not_multiple_of", divisor: t2.value, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckNumberFormat = o.$constructor("$ZodCheckNumberFormat", (e2, t2) => {
    r.$ZodCheck.init(e2, t2), t2.format = t2.format || "float64";
    let n2 = t2.format?.includes("int"), i2 = n2 ? "int" : "number", [a2, o2] = l.NUMBER_FORMAT_RANGES[t2.format];
    e2._zod.check = (r2) => {
      let u2 = r2.value;
      if (n2) {
        if (!Number.isInteger(u2)) return void r2.issues.push({ expected: i2, format: t2.format, code: "invalid_type", continue: false, input: u2, inst: e2 });
        if (!Number.isSafeInteger(u2)) return void (u2 > 0 ? r2.issues.push({ input: u2, code: "too_big", maximum: Number.MAX_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e2, origin: i2, inclusive: true, continue: !t2.abort }) : r2.issues.push({ input: u2, code: "too_small", minimum: Number.MIN_SAFE_INTEGER, note: "Integers must be within the safe integer range.", inst: e2, origin: i2, inclusive: true, continue: !t2.abort }));
      }
      u2 < a2 && r2.issues.push({ origin: "number", input: u2, code: "too_small", minimum: a2, inclusive: true, inst: e2, continue: !t2.abort }), u2 > o2 && r2.issues.push({ origin: "number", input: u2, code: "too_big", maximum: o2, inclusive: true, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckBigIntFormat = o.$constructor("$ZodCheckBigIntFormat", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let [n2, i2] = l.BIGINT_FORMAT_RANGES[t2.format];
    e2._zod.check = (r2) => {
      let a2 = r2.value;
      a2 < n2 && r2.issues.push({ origin: "bigint", input: a2, code: "too_small", minimum: n2, inclusive: true, inst: e2, continue: !t2.abort }), a2 > i2 && r2.issues.push({ origin: "bigint", input: a2, code: "too_big", maximum: i2, inclusive: true, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckMaxSize = o.$constructor("$ZodCheckMaxSize", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = s), e2._zod.check = (r2) => {
      let n3 = r2.value;
      n3.size <= t2.maximum || r2.issues.push({ origin: l.getSizableOrigin(n3), code: "too_big", maximum: t2.maximum, inclusive: true, input: n3, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckMinSize = o.$constructor("$ZodCheckMinSize", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = s), e2._zod.check = (r2) => {
      let n3 = r2.value;
      n3.size >= t2.minimum || r2.issues.push({ origin: l.getSizableOrigin(n3), code: "too_small", minimum: t2.minimum, inclusive: true, input: n3, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckSizeEquals = o.$constructor("$ZodCheckSizeEquals", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = s), e2._zod.check = (r2) => {
      let n3 = r2.value, i2 = n3.size;
      if (i2 === t2.size) return;
      let a2 = i2 > t2.size;
      r2.issues.push({ origin: l.getSizableOrigin(n3), ...a2 ? { code: "too_big", maximum: t2.size } : { code: "too_small", minimum: t2.size }, inclusive: true, exact: true, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckMaxLength = o.$constructor("$ZodCheckMaxLength", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = c), e2._zod.check = (r2) => {
      let n3 = r2.value, i2 = n3.length;
      if (("string" == typeof n3 && i2 > t2.maximum ? l.codePointLength(n3) : i2) <= t2.maximum) return;
      let a2 = l.getLengthableOrigin(n3);
      r2.issues.push({ origin: a2, code: "too_big", maximum: t2.maximum, inclusive: true, input: n3, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckMinLength = o.$constructor("$ZodCheckMinLength", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = c), e2._zod.check = (r2) => {
      let n3 = r2.value, i2 = n3.length;
      if (("string" == typeof n3 && i2 >= t2.minimum && i2 < 2 * t2.minimum ? l.codePointLength(n3) : i2) >= t2.minimum) return;
      let a2 = l.getLengthableOrigin(n3);
      r2.issues.push({ origin: a2, code: "too_small", minimum: t2.minimum, inclusive: true, input: n3, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckLengthEquals = o.$constructor("$ZodCheckLengthEquals", (e2, t2) => {
    var n2;
    r.$ZodCheck.init(e2, t2), (n2 = e2._zod.def).when ?? (n2.when = c), e2._zod.check = (r2) => {
      let n3 = r2.value, i2 = n3.length, a2 = "string" == typeof n3 && i2 >= t2.length && i2 <= 2 * t2.length ? l.codePointLength(n3) : i2;
      if (a2 === t2.length) return;
      let o2 = l.getLengthableOrigin(n3), u2 = a2 > t2.length;
      r2.issues.push({ origin: o2, ...u2 ? { code: "too_big", maximum: t2.length } : { code: "too_small", minimum: t2.length }, inclusive: true, exact: true, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckStringFormat = o.$constructor("$ZodCheckStringFormat", (e2, t2) => {
    var n2, i2;
    r.$ZodCheck.init(e2, t2), t2.pattern ? (n2 = e2._zod).check ?? (n2.check = (r2) => {
      t2.pattern.lastIndex = 0, t2.pattern.test(r2.value) || r2.issues.push({ origin: "string", code: "invalid_format", format: t2.format, input: r2.value, ...t2.pattern ? { pattern: t2.pattern.toString() } : {}, inst: e2, continue: !t2.abort });
    }) : (i2 = e2._zod).check ?? (i2.check = () => {
    });
  }), r.$ZodCheckRegex = o.$constructor("$ZodCheckRegex", (e2, t2) => {
    r.$ZodCheckStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      t2.pattern.lastIndex = 0, t2.pattern.test(r2.value) || r2.issues.push({ origin: "string", code: "invalid_format", format: "regex", input: r2.value, pattern: t2.pattern.toString(), inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckLowerCase = o.$constructor("$ZodCheckLowerCase", (e2, t2) => {
    t2.pattern ?? (t2.pattern = u.lowercase), r.$ZodCheckStringFormat.init(e2, t2);
  }), r.$ZodCheckUpperCase = o.$constructor("$ZodCheckUpperCase", (e2, t2) => {
    t2.pattern ?? (t2.pattern = u.uppercase), r.$ZodCheckStringFormat.init(e2, t2);
  }), r.$ZodCheckIncludes = o.$constructor("$ZodCheckIncludes", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = l.escapeRegex(t2.includes), i2 = new RegExp("number" == typeof t2.position ? `^.{${t2.position},}${n2}` : n2);
    t2.pattern = i2, e2._zod.check = (r2) => {
      r2.value.includes(t2.includes, t2.position) || r2.issues.push({ origin: "string", code: "invalid_format", format: "includes", includes: t2.includes, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckStartsWith = o.$constructor("$ZodCheckStartsWith", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = RegExp(`^${l.escapeRegex(t2.prefix)}.*`);
    t2.pattern ?? (t2.pattern = n2), e2._zod.check = (r2) => {
      r2.value.startsWith(t2.prefix) || r2.issues.push({ origin: "string", code: "invalid_format", format: "starts_with", prefix: t2.prefix, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckEndsWith = o.$constructor("$ZodCheckEndsWith", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = RegExp(`.*${l.escapeRegex(t2.suffix)}$`);
    t2.pattern ?? (t2.pattern = n2), e2._zod.check = (r2) => {
      r2.value.endsWith(t2.suffix) || r2.issues.push({ origin: "string", code: "invalid_format", format: "ends_with", suffix: t2.suffix, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckProperty = o.$constructor("$ZodCheckProperty", (e2, t2) => {
    r.$ZodCheck.init(e2, t2), e2._zod.check = (e3) => {
      let r2 = t2.schema._zod.run({ value: e3.value[t2.property], issues: [] }, {});
      if (r2 instanceof Promise) return r2.then((r3) => f(r3, e3, t2.property));
      f(r2, e3, t2.property);
    };
  }), r.$ZodCheckProperties = o.$constructor("$ZodCheckProperties", (e2, t2) => {
    let n2;
    r.$ZodCheck.init(e2, t2), l.hide(e2, Symbol.iterator, function* () {
      yield e2;
    }), e2._zod.check = (r2) => {
      let i2;
      if (null == r2.value) return void r2.issues.push({ expected: "object", code: "invalid_type", input: r2.value, inst: e2 });
      n2 ?? (n2 = Reflect.ownKeys(t2.shape).map((e3) => [e3, t2.shape[e3]]));
      let a2 = r2.value;
      for (let [e3, t3] of n2) {
        let n3 = t3._zod.run({ value: a2[e3], issues: [] }, {});
        n3 instanceof Promise ? (i2 ?? (i2 = []), i2.push(n3.then((t4) => f(t4, r2, e3)))) : f(n3, r2, e3);
      }
      if (i2) return Promise.all(i2).then(() => void 0);
    };
  }), r.$ZodCheckMimeType = o.$constructor("$ZodCheckMimeType", (e2, t2) => {
    r.$ZodCheck.init(e2, t2);
    let n2 = new Set(t2.mime);
    e2._zod.check = (r2) => {
      n2.has(r2.value.type) || r2.issues.push({ code: "invalid_value", values: t2.mime, input: r2.value.type, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCheckOverwrite = o.$constructor("$ZodCheckOverwrite", (e2, t2) => {
    r.$ZodCheck.init(e2, t2), e2._zod.check = (e3) => {
      e3.value = t2.tx(e3.value);
    };
  });
  for (var m = Object.getOwnPropertyNames(r), p = 0; p < m.length; p++) {
    var v, g = Object.getOwnPropertyDescriptor(r, m[p]);
    if (g && g.get && g.configurable) {
      try {
        v = g.get();
      } catch (e2) {
        continue;
      }
      void 0 !== v && Object.defineProperty(r, m[p], { value: v, writable: false, enumerable: g.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 682684, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.ZodCompileUnsupportedError = r.ZodCompileAsyncError = r.INVALID = void 0, r.compile = function(e2, t2) {
    try {
      let t3 = g(e2), r2 = v(e2, t3);
      return r2._zod.bag.validator = (function(e3, t4) {
        try {
          return g(e3, { assertOnly: true });
        } catch {
          return t4;
        }
      })(e2, t3), r2;
    } catch (r2) {
      if (t2?.strict) throw r2;
      return e2;
    }
  }, r.withParser = v, r.compileFn = g;
  let o = e.r(62458), u = e.r(538699), l = e.r(928525), s = a(e.r(34738)), c = e.r(559581), d = a(e.r(77331));
  r.INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
  let f = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
  class m extends Error {
    constructor(e2 = "z.compile does not support async refinements, transforms, or checks") {
      super(e2), this.name = "ZodCompileAsyncError";
    }
  }
  r.ZodCompileAsyncError = m;
  class p extends Error {
    constructor(e2, t2 = true) {
      super(`z.compile does not support ${e2}; this schema must use the runtime parser`), this.name = "ZodCompileUnsupportedError", this.islandable = t2;
    }
  }
  function v(e2, t2) {
    if ((0, l.isRecursiveSchema)(e2)) throw new p("a schema whose subtree contains a reference cycle");
    let n2 = d.clone(e2), i2 = e2._zod.run, a2 = i2.__originalRun ?? i2, o2 = (e3, n3) => {
      if (n3?.async || n3?.direction === "backward" || n3?.skipChecks || n3?.[f] || n3 && (0, l.isBackEdge)(n3, e3.value)) return a2(e3, n3);
      let i3 = t2(e3.value);
      return i3 !== r.INVALID ? (e3.value = i3, e3) : (n3 && (n3[f] = true), a2(e3, n3));
    };
    return o2.__originalRun = a2, n2._zod.bag.fallbackRun = a2, n2._zod.bag.validator = t2, n2._zod.run = o2, i2.__originalRun || (function(e3, t3, n3) {
      if ("function" == typeof t3.safeParse) {
        let i3 = t3.safeParse;
        e3.safeParse = (e4, t4) => {
          let a3 = n3(e4);
          return a3 !== r.INVALID ? { success: true, data: a3 } : i3(e4, t4);
        };
      }
      if ("function" == typeof t3.parse) {
        let i3 = t3.parse;
        e3.parse = (e4, t4) => {
          let a3 = n3(e4);
          return a3 !== r.INVALID ? a3 : i3(e4, t4);
        };
      }
    })(n2, e2, t2), n2;
  }
  function g(e2, t2) {
    let n2, i2 = true;
    try {
      i2 = (0, l.isRecursiveSchema)(e2);
    } catch {
    }
    if (i2) throw new p("a schema whose subtree contains a reference cycle");
    let a2 = { constants: /* @__PURE__ */ new Map(), constantCounter: 0, varCounter: 0, definite: true }, o2 = new u.Doc(["input"]), s2 = Z(o2, a2, e2, "input", !t2?.assertOnly);
    o2.write(null === s2 ? "return true;" : `return ${s2};`);
    let c2 = ["INVALID", ...a2.constants.keys()], d2 = [r.INVALID, ...a2.constants.values()], f2 = o2.content.join("\n"), m2 = t2?.debug ? c2.length > 0 ? `// Constants: ${c2.join(", ")}
${f2}` : f2 : "", v2 = Function, g2 = `return (input) => {
${f2}
}`;
    try {
      n2 = new v2(...c2, g2)(...d2);
    } catch (e3) {
      throw new p(`this schema (generated code failed to evaluate: ${e3.message})`);
    }
    return t2?.debug && (n2.code = m2), n2.definite = a2.definite, n2;
  }
  function b(e2, t2) {
    for (let [r3, n2] of e2.constants) if (n2 === t2) return r3;
    let r2 = `c${e2.constantCounter++}`;
    return e2.constants.set(r2, t2), r2;
  }
  function y(e2, t2) {
    return e2.definite = false, b(e2, t2);
  }
  function h(e2) {
    return `v${e2.varCounter++}`;
  }
  function _(e2, t2) {
    let n2 = e2._zod.run({ value: t2, issues: [] }, {});
    return n2 && "function" == typeof n2.then ? r.INVALID : 0 === n2.issues.length ? n2.value : r.INVALID;
  }
  function $(e2, t2, r2, n2, i2 = true) {
    let a2 = e2.content.length, o2 = t2.constants.size, u2 = t2.constantCounter, l2 = t2.varCounter;
    try {
      return Z(e2, t2, r2, n2, i2);
    } catch (g2) {
      var s2, c2, d2, f2;
      let i3, m2, v2;
      if (!(g2 instanceof p) || !g2.islandable) throw g2;
      if (e2.content.length = a2, t2.constants.size > o2) for (let e3 of Array.from(t2.constants.keys()).slice(o2)) t2.constants.delete(e3);
      return t2.constantCounter = u2, t2.varCounter = l2, s2 = e2, c2 = t2, d2 = r2, f2 = n2, c2.definite = false, i3 = b(c2, d2), m2 = b(c2, _), v2 = h(c2), s2.write(`const ${v2} = ${m2}(${i3}, ${f2});`), s2.write(`if (${v2} === INVALID) return INVALID;`), v2;
    }
  }
  r.ZodCompileUnsupportedError = p;
  let x = /* @__PURE__ */ new Set(["max_size", "min_size", "size_equals", "max_length", "min_length", "length_equals"]);
  function O(e2, t2, r2, n2) {
    let i2 = b(t2, d.codePointLength), a2 = h(t2);
    return e2.write(`const ${a2} = typeof ${r2} === "string" && ${n2} ? ${i2}(${r2}) : ${r2}.length;`), a2;
  }
  function w(e2, t2) {
    if ("number" != typeof e2 || !Number.isFinite(e2)) throw new p(`${t2} bound of type ${typeof e2}`);
    return `${e2}`;
  }
  function k(e2, t2) {
    if ("bigint" == typeof t2) return `${t2}n`;
    if ("number" == typeof t2) {
      if (Number.isNaN(t2)) throw new p("comparison check with NaN bound");
      return `${t2}`;
    }
    if (t2 instanceof Date) {
      if (Number.isNaN(t2.getTime())) throw new p("comparison check with Invalid Date bound");
      return b(e2, t2);
    }
    throw new p(`comparison check bound of type ${typeof t2}`);
  }
  function I(e2, t2, r2) {
    let n2 = t2.format;
    switch (n2) {
      case "safeint":
        e2.write(`if (!Number.isSafeInteger(${r2})) return INVALID;`);
        break;
      case "int32":
        e2.write(`if (!Number.isInteger(${r2}) || ${r2} < -2147483648 || ${r2} > 2147483647) return INVALID;`);
        break;
      case "uint32":
        e2.write(`if (!Number.isInteger(${r2}) || ${r2} < 0 || ${r2} > 4294967295) return INVALID;`);
        break;
      case "float32":
        e2.write(`if (!Number.isFinite(${r2}) || ${r2} < -3.4028234663852886e38 || ${r2} > 3.4028234663852886e38) return INVALID;`);
        break;
      case "float64":
        e2.write(`if (!Number.isFinite(${r2})) return INVALID;`);
        break;
      default:
        throw new p(`number format ${n2}`);
    }
  }
  function j() {
    throw new o.$ZodAsyncError();
  }
  function P(e2) {
    this.issues.push(e2);
  }
  let S = /* @__PURE__ */ new Set(["cidrv4", "cuid", "cuid2", "date", "datetime", "duration", "e164", "email", "emoji", "ends_with", "guid", "includes", "ipv4", "ksuid", "lowercase", "mac", "nanoid", "regex", "starts_with", "time", "ulid", "uppercase", "uuid", "xid"]);
  function z(e2, t2, r2, n2, i2 = true) {
    let a2 = r2.format;
    if ("base64" === a2) {
      let r3 = b(t2, c.isValidBase64);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("base64url" === a2) {
      let r3 = b(t2, c.isValidBase64URL);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("jwt" === a2) {
      let i3 = b(t2, c.isValidJWT), a3 = b(t2, r2.alg ?? null);
      return e2.write(`if (!${i3}(${n2}, ${a3})) return INVALID;`), n2;
    }
    if ("ipv6" === a2) {
      let r3 = b(t2, c.isValidIPv6);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("cidrv6" === a2) {
      let r3 = b(t2, c.isValidCIDRv6);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("credit_card" === a2) {
      let r3 = b(t2, c.isValidCreditCard);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("iban" === a2) {
      let r3 = b(t2, c.isValidIBAN);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if ("url" === a2 || "httpurl" === a2 || r2.normalize || void 0 !== r2.hostname || void 0 !== r2.protocol) {
      let a3 = b(t2, c.validateURL), o3 = b(t2, r2), u3 = h(t2), l2 = h(t2);
      if (e2.write(`const ${u3} = ${n2}.trim();`), e2.write(`const ${l2} = ${a3}(${u3}, ${o3});`), e2.write(`if (typeof ${l2} === "number") return INVALID;`), void 0 !== r2.hostname) {
        let r3 = b(t2, c.urlHostnameOk);
        e2.write(`if (!${r3}(${l2}, ${o3}.hostname)) return INVALID;`);
      }
      if (void 0 !== r2.protocol) {
        let r3 = b(t2, c.urlProtocolOk);
        e2.write(`if (!${r3}(${l2}, ${o3}.protocol)) return INVALID;`);
      }
      if (!i2) return null;
      let s2 = h(t2), d2 = r2.normalize ? `${l2}.href` : `${b(t2, c.stripTabAndNewline)}(${u3})`;
      return e2.write(`const ${s2} = ${d2};`), s2;
    }
    let o2 = r2.fn;
    if (o2) {
      if (E(o2)) throw new p(`async string format ${a2}`);
      let r3 = b(t2, o2);
      return e2.write(`if (!${r3}(${n2})) return INVALID;`), n2;
    }
    if (S.has(a2) && r2.pattern) {
      let i3 = b(t2, r2.pattern);
      return e2.write(`${i3}.lastIndex = 0;`), e2.write(`if (!${i3}.test(${n2})) return INVALID;`), n2;
    }
    let u2 = r2.format;
    switch (u2) {
      case "regex":
        throw new p("regex format without a pattern");
      case "lowercase":
        e2.write(`if (${n2} !== ${n2}.toLowerCase()) return INVALID;`);
        break;
      case "uppercase":
        e2.write(`if (${n2} !== ${n2}.toUpperCase()) return INVALID;`);
        break;
      case "includes":
        e2.write(`if (!${n2}.includes(${d.esc(r2.includes)})) return INVALID;`);
        break;
      case "starts_with": {
        let t3 = r2.prefix;
        e2.write(`if (${n2}.slice(0, ${t3.length}) !== ${d.esc(t3)}) return INVALID;`);
        break;
      }
      case "ends_with": {
        let t3 = r2.suffix;
        e2.write(`if (${n2}.slice(-${t3.length}) !== ${d.esc(t3)}) return INVALID;`);
        break;
      }
      default:
        throw new p(`string format ${u2}`);
    }
    return n2;
  }
  function Z(e2, t2, n2, i2, a2 = true) {
    var o2, u2, l2, f2, v2, _2, S2, L2, V2, R2, B2, F, J, K, W, G, X, q, H, Y, Q, ee, et, er, en, ei, ea, eo, eu, el, es, ec, ed, ef, em, ep, ev, eg, eb;
    let ey, eh = n2._zod.def, e_ = eh.type;
    if (eh.coerce) throw new p(`coercion (z.coerce.${e_}())`);
    let e$ = a2 || !!eh.checks?.length;
    switch (e_) {
      case "string":
        ey = (function(e3, t3, r2, n3, i3 = true) {
          e3.write(`if (typeof ${n3} !== "string") return INVALID;`);
          let a3 = r2._zod.def;
          return void 0 === a3.format ? n3 : z(e3, t3, a3, n3, i3);
        })(e2, t2, n2, i2, e$);
        break;
      case "number":
        let ex;
        o2 = e2, u2 = n2, l2 = i2, o2.write(`if (typeof ${l2} !== "number" || !Number.isFinite(${l2})) return INVALID;`), "number_format" === (ex = u2._zod.def).check && ex.format && I(o2, { format: ex.format }, l2), ey = l2;
        break;
      case "boolean":
        f2 = e2, v2 = i2, f2.write(`if (typeof ${v2} !== "boolean") return INVALID;`), ey = v2;
        break;
      case "bigint":
        ey = (function(e3, t3, r2) {
          e3.write(`if (typeof ${r2} !== "bigint") return INVALID;`);
          let n3 = t3._zod.def;
          if (n3.format) switch (n3.format) {
            case "int64":
              e3.write(`if (${r2} < -9223372036854775808n || ${r2} > 9223372036854775807n) return INVALID;`);
              break;
            case "uint64":
              e3.write(`if (${r2} < 0n || ${r2} > 18446744073709551615n) return INVALID;`);
          }
          return r2;
        })(e2, n2, i2);
        break;
      case "symbol":
        _2 = e2, S2 = i2, _2.write(`if (typeof ${S2} !== "symbol") return INVALID;`), ey = S2;
        break;
      case "undefined":
        L2 = e2, V2 = i2, L2.write(`if (${V2} !== undefined) return INVALID;`), ey = V2;
        break;
      case "null":
        R2 = e2, B2 = i2, R2.write(`if (${B2} !== null) return INVALID;`), ey = B2;
        break;
      case "any":
      case "unknown":
        ey = i2;
        break;
      case "never":
        e2.write("return INVALID;"), ey = i2;
        break;
      case "void":
        F = e2, J = i2, F.write(`if (${J} !== undefined) return INVALID;`), ey = J;
        break;
      case "nan":
        K = e2, W = i2, K.write(`if (typeof ${W} !== "number" || !Number.isNaN(${W})) return INVALID;`), ey = W;
        break;
      case "date":
        G = e2, X = i2, G.write(`if (!(${X} instanceof Date) || Number.isNaN(${X}.getTime())) return INVALID;`), ey = X;
        break;
      case "object":
        ey = (function(e3, t3, r2, n3, i3 = true) {
          let a3 = r2._zod.def;
          e3.write(`if (typeof ${n3} !== "object" || ${n3} === null || Array.isArray(${n3})) return INVALID;`);
          let o3 = a3.shape, u3 = Object.keys(o3), l3 = Object.getOwnPropertySymbols(o3), s2 = l3.length ? [...u3, ...l3] : u3, c2 = (e4) => "symbol" == typeof e4 ? b(t3, e4) : d.esc(e4);
          if (u3.includes("__proto__")) throw new p('object shape key "__proto__"');
          let f3 = /* @__PURE__ */ new Map();
          for (let r3 of s2) {
            let a4 = o3[r3], u4 = c2(r3), l4 = h(t3);
            if (e3.write(`const ${l4} = ${n3}[${u4}];`), void 0 !== a4._zod.optin) {
              let i4 = h(t3);
              e3.write(`let ${i4} = (() => {`), e3.indented((e4) => {
                let r4 = $(e4, t3, a4, l4);
                e4.write(`return ${r4};`);
              }), e3.write("})();"), "optional" === a4._zod.optout ? (e3.write(`if (${i4} === INVALID) {`), e3.indented((e4) => {
                e4.write(`if (${u4} in ${n3}) return INVALID;`), e4.write(`${i4} = undefined;`);
              }), e3.write("}")) : e3.write(`if (${i4} === INVALID) return INVALID;`), f3.set(r3, i4);
            } else {
              var m2;
              void 0 === (m2 = a4)._zod.optin && (function e4(t4) {
                if (t4._zod.def.coerce) return true;
                let r4 = t4._zod.def;
                switch (r4.type) {
                  case "any":
                  case "unknown":
                  case "undefined":
                  case "void":
                  case "default":
                  case "prefault":
                  case "transform":
                  case "custom":
                  case "lazy":
                  case "catch":
                  default:
                    return true;
                  case "string":
                  case "number":
                  case "boolean":
                  case "bigint":
                  case "symbol":
                  case "null":
                  case "never":
                  case "nan":
                  case "date":
                  case "object":
                  case "array":
                  case "tuple":
                  case "record":
                  case "map":
                  case "set":
                  case "file":
                  case "template_literal":
                    return false;
                  case "nonoptional":
                    return !!r4.innerType && e4(r4.innerType);
                  case "literal":
                    return !!r4.values?.includes(void 0);
                  case "enum":
                    return !!t4._zod.values?.has(void 0);
                  case "optional":
                  case "nullable":
                  case "readonly":
                  case "success":
                    return !r4.innerType || e4(r4.innerType);
                  case "union":
                    return !r4.options || r4.options.some(e4);
                  case "intersection":
                    if (!r4.left || !r4.right) return true;
                    return e4(r4.left) && e4(r4.right);
                  case "pipe":
                    return !r4.in || e4(r4.in);
                }
              })(m2) && e3.write(`if (!(${u4} in ${n3})) return INVALID;`);
              let o4 = $(e3, t3, a4, l4, i3);
              null !== o4 && f3.set(r3, o4);
            }
          }
          let v3 = a3.catchall, g2 = "none";
          if (v3) {
            let t4 = v3._zod.def.type;
            if ("never" === t4) {
              let t5 = u3.map((e4) => `k !== ${d.esc(e4)}`).join(" && ") || "true";
              e3.write(`for (const k in ${n3}) {`), e3.indented((e4) => {
                e4.write(`if (${t5}) return INVALID;`);
              }), e3.write("}");
            } else g2 = "unknown" !== t4 && "any" !== t4 || v3._zod.def.checks?.length ? "schema" : "passthrough";
          }
          let y2 = h(t3), _3 = s2.some((e4) => N(o3[e4]) || D(o3[e4]));
          if (!i3) {
            if ("schema" === g2) {
              let r3 = u3.length > 0 ? b(t3, new Set(u3)) : null;
              e3.write(`for (const k in ${n3}) {`), e3.indented((e4) => {
                e4.write('if (k === "__proto__") continue;'), r3 && e4.write(`if (${r3}.has(k)) continue;`);
                let i4 = h(t3);
                e4.write(`const ${i4} = ${n3}[k];`), $(e4, t3, v3, i4, false);
              }), e3.write("}");
            }
            return null;
          }
          if (_3) for (let t4 of (e3.write(`const ${y2} = {};`), s2)) {
            let r3 = c2(t4), i4 = f3.get(t4);
            D(o3[t4]) ? e3.write(`if (${r3} in ${n3}) ${y2}[${r3}] = ${i4};`) : N(o3[t4]) ? e3.write(`if (${i4} !== undefined || ${r3} in ${n3}) ${y2}[${r3}] = ${i4};`) : e3.write(`${y2}[${r3}] = ${i4};`);
          }
          else {
            let t4 = s2.map((e4) => `${"symbol" == typeof e4 ? `[${c2(e4)}]` : d.esc(e4)}: ${f3.get(e4)}`).join(", ");
            e3.write(`const ${y2} = { ${t4} };`);
          }
          if ("none" !== g2) {
            let r3 = u3.length > 0 ? b(t3, new Set(u3)) : null;
            e3.write(`for (const k in ${n3}) {`), e3.indented((e4) => {
              if (e4.write('if (k === "__proto__") continue;'), r3 && e4.write(`if (${r3}.has(k)) continue;`), "passthrough" === g2) e4.write(`${y2}[k] = ${n3}[k];`);
              else {
                let r4 = h(t3);
                e4.write(`const ${r4} = ${n3}[k];`);
                let i4 = $(e4, t3, v3, r4);
                e4.write(`${y2}[k] = ${i4};`);
              }
            }), e3.write("}");
          }
          return y2;
        })(e2, t2, n2, i2, e$);
        break;
      case "optional":
        ey = (function(e3, t3, r2, n3, i3 = true) {
          var a3;
          let o3 = r2._zod.def;
          if (a3 = r2, a3._zod.traits?.has("$ZodExactOptional") === true) return Z(e3, t3, o3.innerType, n3, i3);
          if ("defaulted" === o3.innerType._zod.optin) {
            let r3 = h(t3), i4 = h(t3);
            return e3.write(`let ${r3};`), e3.write(`if (${n3} === undefined) {`), e3.indented((e4) => {
              e4.write(`const ${i4} = (() => {`), e4.indented((e5) => {
                let r4 = Z(e5, t3, o3.innerType, n3);
                e5.write(`return ${r4};`);
              }), e4.write("})();"), e4.write(`if (${i4} !== INVALID) ${r3} = ${i4};`);
            }), e3.write("} else {"), e3.indented((e4) => {
              let i5 = Z(e4, t3, o3.innerType, n3);
              e4.write(`${r3} = ${i5};`);
            }), e3.write("}"), r3;
          }
          let u3 = i3 ? h(t3) : null;
          return u3 && e3.write(`let ${u3};`), e3.write(`if (${n3} !== undefined) {`), e3.indented((e4) => {
            let r3 = Z(e4, t3, o3.innerType, n3, i3);
            u3 && null !== r3 && e4.write(`${u3} = ${r3};`);
          }), e3.write("}"), u3;
        })(e2, t2, n2, i2, e$);
        break;
      case "nullable":
        ey = (function(e3, t3, r2, n3, i3 = true) {
          let a3 = r2._zod.def, o3 = i3 ? h(t3) : null;
          return o3 && e3.write(`let ${o3} = null;`), e3.write(`if (${n3} !== null) {`), e3.indented((e4) => {
            let r3 = Z(e4, t3, a3.innerType, n3, i3);
            o3 && null !== r3 && e4.write(`${o3} = ${r3};`);
          }), e3.write("}"), o3;
        })(e2, t2, n2, i2, e$);
        break;
      case "array":
        ey = (function(e3, t3, r2, n3, i3 = true) {
          let a3 = r2._zod.def;
          e3.write(`if (!Array.isArray(${n3})) return INVALID;`), U(e3, r2, `${n3}.length`);
          let o3 = i3 ? h(t3) : null, u3 = h(t3), l3 = h(t3);
          return o3 && e3.write(`const ${o3} = new Array(${n3}.length);`), e3.write(`for (let ${u3} = 0; ${u3} < ${n3}.length; ${u3}++) {`), e3.indented((e4) => {
            e4.write(`const ${l3} = ${n3}[${u3}];`);
            let r3 = $(e4, t3, a3.element, l3, i3);
            o3 && null !== r3 && e4.write(`${o3}[${u3}] = ${r3};`);
          }), e3.write("}"), o3;
        })(e2, t2, n2, i2, e$);
        break;
      case "literal":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def.values;
          if (1 !== i3.length) {
            let r3 = b(t3, new Set(i3));
            return e3.write(`if (!${r3}.has(${n3})) return INVALID;`), n3;
          }
          let a3 = i3[0];
          if ("number" == typeof a3 && Number.isNaN(a3)) {
            let r3 = b(t3, new Set(i3));
            return e3.write(`if (!${r3}.has(${n3})) return INVALID;`), n3;
          }
          if ("string" == typeof a3) e3.write(`if (${n3} !== ${d.esc(a3)}) return INVALID;`);
          else if ("number" == typeof a3 || "boolean" == typeof a3) e3.write(`if (${n3} !== ${a3}) return INVALID;`);
          else if (null === a3) e3.write(`if (${n3} !== null) return INVALID;`);
          else if (void 0 === a3) e3.write(`if (${n3} !== undefined) return INVALID;`);
          else if ("bigint" == typeof a3) e3.write(`if (${n3} !== ${a3}n) return INVALID;`);
          else throw new p(`literal type ${typeof a3}`);
          return n3;
        })(e2, t2, n2, i2);
        break;
      case "enum":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.values;
          if (!i3) throw new p("enum schema without enumerated values");
          let a3 = b(t3, i3);
          return e3.write(`if (!${a3}.has(${n3})) return INVALID;`), n3;
        })(e2, t2, n2, i2);
        break;
      case "readonly": {
        let r2 = A(e2, t2, n2, i2), a3 = h(t2);
        e2.write(`const ${a3} = Object.freeze(${r2});`), ey = a3;
        break;
      }
      case "success":
        A(e2, t2, n2, i2), ey = "true";
        break;
      case "default":
      case "prefault":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def, a3 = Object.getOwnPropertyDescriptor(r2._zod.def, "defaultValue") ? () => r2._zod.def.defaultValue : void 0;
          if ("prefault" === r2._zod.def.type) {
            if (!a3) return Z(e3, t3, i3.innerType, n3);
            let r3 = b(t3, a3), o4 = h(t3);
            return e3.write(`let ${o4} = ${n3};`), e3.write(`if (${n3} === undefined) ${o4} = ${r3}();`), Z(e3, t3, i3.innerType, o4);
          }
          let o3 = h(t3);
          if (a3) {
            let r3 = b(t3, a3), u3 = b(t3, d.shallowClone);
            e3.write(`let ${o3};`), e3.write(`if (${n3} === undefined) {`), e3.indented((e4) => {
              e4.write(`${o3} = ${u3}(${r3}());`);
            }), e3.write("} else {"), e3.indented((e4) => {
              let a4 = Z(e4, t3, i3.innerType, n3);
              e4.write(`${o3} = ${a4} === undefined ? ${u3}(${r3}()) : ${a4};`);
            }), e3.write("}");
          } else e3.write(`let ${o3};`), e3.write(`if (${n3} !== undefined) {`), e3.indented((e4) => {
            let r3 = Z(e4, t3, i3.innerType, n3);
            e4.write(`${o3} = ${r3};`);
          }), e3.write("}");
          return o3;
        })(e2, t2, n2, i2);
        break;
      case "nonoptional":
        let eO, ew;
        q = e2, H = t2, Y = n2, Q = i2, eO = Z(q, H, Y._zod.def.innerType, Q), ew = h(H), q.write(`const ${ew} = ${eO};`), q.write(`if (${ew} === undefined) return INVALID;`), ey = ew;
        break;
      case "tuple":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def, a3 = i3.items, o3 = i3.rest;
          e3.write(`if (!Array.isArray(${n3})) return INVALID;`);
          let u3 = M(a3, "optin"), l3 = M(a3, "optout");
          o3 ? e3.write(`if (${n3}.length < ${u3}) return INVALID;`) : e3.write(`if (${n3}.length < ${u3} || ${n3}.length > ${a3.length}) return INVALID;`);
          let s2 = h(t3);
          e3.write(`const ${s2} = [];`);
          for (let r3 = 0; r3 < a3.length; r3++) {
            let i4 = a3[r3];
            if (r3 >= l3) e3.write(`if (${s2}.length === ${r3}) {`), e3.indented((e4) => {
              e4.write(`if (${r3} < ${n3}.length) {`), e4.indented((e5) => {
                let a4 = h(t3);
                e5.write(`const ${a4} = ${n3}[${r3}];`);
                let o4 = $(e5, t3, i4, a4);
                e5.write(`${s2}[${r3}] = ${o4};`);
              }), e4.write("} else {"), e4.indented((e5) => {
                if (D(i4)) return void e5.write(`${s2}.length = ${r3};`);
                let n4 = h(t3), a4 = h(t3);
                e5.write(`const ${n4} = undefined;`), e5.write(`const ${a4} = (() => {`), e5.indented((e6) => {
                  let r4 = $(e6, t3, i4, n4);
                  e6.write(`return ${r4};`);
                }), e5.write("})();"), e5.write(`if (${a4} === INVALID || ${a4} === undefined) ${s2}.length = ${r3};`), e5.write(`else ${s2}[${r3}] = ${a4};`);
              }), e4.write("}");
            }), e3.write("}");
            else {
              let a4 = h(t3);
              e3.write(`const ${a4} = ${n3}[${r3}];`);
              let o4 = $(e3, t3, i4, a4);
              e3.write(`${s2}[${r3}] = ${o4};`);
            }
          }
          if (o3) {
            let r3 = h(t3), i4 = h(t3);
            e3.write(`for (let ${r3} = ${a3.length}; ${r3} < ${n3}.length; ${r3}++) {`), e3.indented((e4) => {
              e4.write(`const ${i4} = ${n3}[${r3}];`);
              let a4 = $(e4, t3, o3, i4);
              e4.write(`${s2}[${r3}] = ${a4};`);
            }), e3.write("}");
          }
          return s2;
        })(e2, t2, n2, i2);
        break;
      case "union":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def, a3 = i3.options;
          if (i3.discriminator) return (function(e4, t4, r3, n4) {
            if (r3.unionFallback) throw new p("discriminated union with unionFallback");
            if (0 === r3.options.length) return e4.write("return INVALID;"), n4;
            let i4 = h(t4), a4 = h(t4);
            e4.write(`const ${i4} = ${n4}?.[${d.esc(r3.discriminator)}];`), e4.write(`let ${a4};`);
            let o4 = true, u3 = /* @__PURE__ */ new Set();
            for (let l3 of r3.options) {
              let s2 = l3._zod.propValues?.[r3.discriminator];
              if (!s2 || 0 === s2.size) throw new p("discriminated union option without static discriminator values");
              for (let e5 of s2) {
                if (u3.has(e5)) throw new p(`duplicate discriminator value ${String(e5)}`);
                u3.add(e5);
              }
              let c2 = Array.from(s2, (e5) => (function(e6, t5, r4) {
                if ("string" == typeof r4) return `${t5} === ${d.esc(r4)}`;
                if ("number" == typeof r4) return Number.isNaN(r4) ? `Number.isNaN(${t5})` : `${t5} === ${r4}`;
                if ("boolean" == typeof r4) return `${t5} === ${r4}`;
                if (null === r4) return `${t5} === null`;
                if (void 0 === r4) return `${t5} === undefined`;
                if ("bigint" == typeof r4) return `${t5} === ${r4}n`;
                if ("symbol" == typeof r4) {
                  let n5 = b(e6, r4);
                  return `${t5} === ${n5}`;
                }
                throw new p(`literal discriminator value ${String(r4)}`);
              })(t4, i4, e5)), f3 = o4 ? "if" : "else if";
              e4.write(`${f3} (${c2.join(" || ")}) {`), e4.indented((e5) => {
                let r4 = Z(e5, t4, l3, n4);
                e5.write(`${a4} = ${r4};`);
              }), e4.write("}"), o4 = false;
            }
            return e4.write("else { return INVALID; }"), a4;
          })(e3, t3, i3, n3);
          if (false === i3.inclusive) throw new p("exclusive unions (z.xor)");
          if (0 === a3.length) return e3.write("return INVALID;"), n3;
          if (1 === a3.length) return Z(e3, t3, a3[0], n3);
          if (a3.every((e4) => "literal" === e4._zod.def.type && !e4._zod.def.checks?.length)) {
            let r3 = b(t3, new Set(a3.flatMap((e4) => e4._zod.def.values)));
            return e3.write(`if (!${r3}.has(${n3})) return INVALID;`), n3;
          }
          let o3 = h(t3);
          e3.write(`let ${o3};`);
          for (let r3 = 0; r3 < a3.length; r3++) {
            let i4 = a3[r3];
            0 === r3 ? e3.write(`${o3} = (() => {`) : e3.write(`if (${o3} === INVALID) ${o3} = (() => {`), e3.indented((e4) => {
              let r4 = Z(e4, t3, i4, n3);
              e4.write(`return ${r4};`);
            }), e3.write("})();");
          }
          return e3.write(`if (${o3} === INVALID) return INVALID;`), o3;
        })(e2, t2, n2, i2);
        break;
      case "intersection":
        let ek, eI, ej, eP, eS;
        ee = e2, et = t2, er = n2, en = i2, ek = er._zod.def, et.definite = false, eI = $(ee, et, ek.left, en), ej = $(ee, et, ek.right, en), eP = b(et, c.mergeValues), eS = h(et), ee.write(`const ${eS} = ${eP}(${eI}, ${ej});`), ee.write(`if (!${eS}.valid) return INVALID;`), ey = `${eS}.data`;
        break;
      case "record":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def, a3 = b(t3, d.isPlainObject);
          e3.write(`if (!${a3}(${n3})) return INVALID;`);
          let o3 = h(t3), u3 = h(t3), l3 = h(t3);
          e3.write(`const ${o3} = {};`);
          let c2 = i3.partial ? void 0 : i3.keyType._zod.values;
          if (c2) {
            let r3 = [];
            for (let a5 of c2) {
              var f3, m2;
              if ("string" != typeof a5 && "number" != typeof a5 && "symbol" != typeof a5) throw new p(`record key value ${String(a5)}`);
              let u4 = "number" == typeof a5 ? a5.toString() : a5;
              if ("__proto__" === u4) throw new p('record key "__proto__"');
              r3.push(u4);
              let l4 = b(t3, a5), s2 = Z(e3, t3, i3.keyType, l4), c3 = h(t3);
              e3.write(`const ${c3} = ${n3}[${f3 = t3, "string" == typeof (m2 = u4) ? d.esc(m2) : b(f3, m2)}];`);
              let v4 = $(e3, t3, i3.valueType, c3);
              e3.write(`${o3}[${s2}] = ${v4};`);
            }
            let a4 = b(t3, new Set(r3));
            return e3.write(`for (const ${u3} in ${n3}) {`), e3.indented((e4) => {
              e4.write(`if (${a4}.has(${u3})) continue;`), "loose" === i3.mode ? e4.write(`if (${u3} !== "__proto__") ${o3}[${u3}] = ${n3}[${u3}];`) : e4.write("return INVALID;");
            }), e3.write("}"), o3;
          }
          let v3 = i3.keyType._zod.def;
          if (!("string" === v3.type && void 0 === v3.format && !v3.coerce && (v3.checks?.length ?? 0) === 0)) {
            let r3 = "loose" === i3.mode, a4 = g(i3.keyType);
            false === a4.definite && (t3.definite = false);
            let l4 = b(t3, a4), c3 = b(t3, s.number), d2 = h(t3);
            return T(e3, t3, n3, u3, (e4) => {
              e4.write(`let ${d2} = ${l4}(${u3});`), e4.write(`if (${d2} === INVALID && typeof ${u3} === "string" && ${c3}.test(${u3})) ${d2} = ${l4}(Number(${u3}));`), r3 ? e4.write(`if (${d2} === INVALID) { ${o3}[${u3}] = ${n3}[${u3}]; continue; }`) : e4.write(`if (${d2} === INVALID) return INVALID;`), e4.write(`if (${d2} === "__proto__") continue;`);
              let a5 = h(t3);
              e4.write(`const ${a5} = ${n3}[${u3}];`);
              let s2 = $(e4, t3, i3.valueType, a5);
              e4.write(`${o3}[${d2}] = ${s2};`);
            }), o3;
          }
          return T(e3, t3, n3, u3, (e4) => {
            e4.write(`const ${l3} = ${n3}[${u3}];`);
            let r3 = $(e4, t3, i3.valueType, l3);
            e4.write(`${o3}[${u3}] = ${r3};`);
          }, "return INVALID;"), o3;
        })(e2, t2, n2, i2);
        break;
      case "map":
        let ez, eZ, eD, eN;
        ei = e2, ea = t2, eo = n2, eu = i2, ez = eo._zod.def, ei.write(`if (!(${eu} instanceof Map)) return INVALID;`), U(ei, eo, `${eu}.size`), eZ = h(ea), eD = h(ea), eN = h(ea), ei.write(`const ${eZ} = new Map();`), ei.write(`for (const [${eD}, ${eN}] of ${eu}) {`), ei.indented((e3) => {
          let t3 = Z(e3, ea, ez.keyType, eD), r2 = Z(e3, ea, ez.valueType, eN);
          e3.write(`${eZ}.set(${t3}, ${r2});`);
        }), ei.write("}"), ey = eZ;
        break;
      case "set":
        let eU, eA, eM;
        el = e2, es = t2, ec = n2, ed = i2, eU = ec._zod.def, el.write(`if (!(${ed} instanceof Set)) return INVALID;`), U(el, ec, `${ed}.size`), eA = h(es), eM = h(es), el.write(`const ${eA} = new Set();`), el.write(`for (const ${eM} of ${ed}) {`), el.indented((e3) => {
          let t3 = Z(e3, es, eU.valueType, eM);
          e3.write(`${eA}.add(${t3});`);
        }), el.write("}"), ey = eA;
        break;
      case "file":
        ef = e2, em = i2, ef.write(`if (!(${em} instanceof File)) return INVALID;`), ey = em;
        break;
      case "template_literal":
        ey = (function(e3, t3, r2, n3) {
          e3.write(`if (typeof ${n3} !== "string") return INVALID;`);
          let i3 = r2._zod.pattern;
          if (i3) {
            let r3 = b(t3, i3);
            e3.write(`${r3}.lastIndex = 0;`), e3.write(`if (!${r3}.test(${n3})) return INVALID;`);
          }
          return n3;
        })(e2, t2, n2, i2);
        break;
      case "lazy":
        let eT, eE, eC;
        ep = e2, ev = t2, eg = n2, eb = i2, eT = y(ev, eg._zod.def.getter), eE = b(ev, { parser: null }), ep.write(`if (!${eE}.parser) {`), ep.indented((e3) => {
          e3.write(`const inner = ${eT}();`), e3.write(`${eE}.parser = function(input) {`), e3.indented((e4) => {
            e4.write("const result = inner._zod.run({ value: input, issues: [] }, {});"), e4.write("return result.issues.length === 0 ? result.value : INVALID;");
          }), e3.write("};");
        }), ep.write("}"), eC = h(ev), ep.write(`const ${eC} = ${eE}.parser(${eb});`), ep.write(`if (${eC} === INVALID) return INVALID;`), ey = eC;
        break;
      case "pipe":
        ey = (function(e3, t3, n3, i3) {
          let a3 = n3._zod.def, o3 = Z(e3, t3, a3.in, i3);
          if (!a3.transform) return Z(e3, t3, a3.out, o3);
          {
            if (E(a3.transform)) throw new m("z.compile: async transforms in pipes are not supported");
            let n4 = a3.transform, i4 = y(t3, (e4) => {
              let t4 = { value: e4, issues: [], addIssue: P }, i5 = n4(e4, t4);
              return i5 instanceof Promise ? r.INVALID : 0 === t4.issues.length ? i5 : r.INVALID;
            }), u3 = h(t3);
            return e3.write(`const ${u3} = ${i4}(${o3});`), e3.write(`if (${u3} === INVALID) return INVALID;`), Z(e3, t3, a3.out, u3);
          }
        })(e2, t2, n2, i2);
        break;
      case "custom":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def;
          if (i3.fn) {
            if (E(i3.fn)) throw new m("z.compile: async custom predicates are not supported");
            let r3 = y(t3, i3.fn), a3 = b(t3, j), o3 = h(t3);
            e3.write(`const ${o3} = ${r3}(${n3});`), e3.write(`if (${o3} instanceof Promise) ${a3}();`), e3.write(`if (!${o3}) return INVALID;`);
          } else throw new p("custom schema without a predicate function");
          return n3;
        })(e2, t2, n2, i2);
        break;
      case "transform":
        ey = (function(e3, t3, n3, i3) {
          let a3 = n3._zod.def;
          if (a3.transform) {
            if (E(a3.transform)) throw new m("z.compile: async transforms are not supported");
            let n4 = a3.transform, o3 = y(t3, (e4) => {
              let t4 = { value: e4, issues: [], addIssue: P }, i4 = n4(e4, t4);
              return i4 instanceof Promise ? r.INVALID : 0 === t4.issues.length ? i4 : r.INVALID;
            }), u3 = h(t3);
            return e3.write(`const ${u3} = ${o3}(${i3});`), e3.write(`if (${u3} === INVALID) return INVALID;`), u3;
          }
          return i3;
        })(e2, t2, n2, i2);
        break;
      case "catch":
        ey = (function(e3, t3, r2, n3) {
          let i3 = r2._zod.def;
          if (!i3.catchValue[d.CONSTANT_CATCH]) throw new p("catch with a callback (only a constant catch value compiles)", false);
          let a3 = h(t3);
          e3.write(`let ${a3} = (() => {`), e3.indented((e4) => {
            let r3 = $(e4, t3, i3.innerType, n3);
            e4.write(`return ${r3};`);
          }), e3.write("})();");
          let o3 = b(t3, i3.innerType), u3 = y(t3, i3.catchValue), l3 = b(t3, C);
          return e3.write(`if (${a3} === INVALID) {`), e3.indented((e4) => {
            e4.write(`${a3} = ${l3}(${o3}, ${u3}, ${n3});`), e4.write(`if (${a3} === INVALID) return INVALID;`);
          }), e3.write("}"), a3;
        })(e2, t2, n2, i2);
        break;
      default:
        throw new p(`schema type ${e_}`);
    }
    return null === ey ? null : (function(e3, t3, n3, i3) {
      let a3 = n3._zod.def.checks;
      if (!a3 || 0 === a3.length) return i3;
      let o3 = i3;
      for (let n4 of a3) {
        let i4 = n4._zod.def;
        if (i4.when && !x.has(i4.check)) throw new p('check with a custom "when" condition');
        switch (i4.check) {
          case "greater_than":
            !(function(e4, t4, r2, n5) {
              let i5 = r2.inclusive ? "<" : "<=";
              e4.write(`if (${n5} ${i5} ${k(t4, r2.value)}) return INVALID;`);
            })(e3, t3, i4, o3);
            break;
          case "less_than":
            !(function(e4, t4, r2, n5) {
              let i5 = r2.inclusive ? ">" : ">=";
              e4.write(`if (${n5} ${i5} ${k(t4, r2.value)}) return INVALID;`);
            })(e3, t3, i4, o3);
            break;
          case "multiple_of":
            !(function(e4, t4, r2, n5) {
              if ("bigint" == typeof r2.value) {
                if (r2.value === BigInt(0)) throw new p("multiple_of check with a zero divisor");
                e4.write(`if (${n5} % ${r2.value}n !== 0n) return INVALID;`);
              } else {
                let i5 = b(t4, d.floatSafeRemainder);
                e4.write(`if (${i5}(${n5}, ${w(r2.value, "multiple_of")}) !== 0) return INVALID;`);
              }
            })(e3, t3, i4, o3);
            break;
          case "number_format":
            I(e3, i4, o3);
            break;
          case "min_length": {
            let r2 = w(i4.minimum, "min_length"), n5 = O(e3, t3, o3, `${o3}.length >= ${r2} && ${o3}.length < ${2 * i4.minimum}`);
            e3.write(`if (${n5} < ${r2}) return INVALID;`);
            break;
          }
          case "max_length": {
            let r2 = w(i4.maximum, "max_length"), n5 = O(e3, t3, o3, `${o3}.length > ${r2}`);
            e3.write(`if (${n5} > ${r2}) return INVALID;`);
            break;
          }
          case "length_equals": {
            let r2 = w(i4.length, "length_equals"), n5 = O(e3, t3, o3, `${o3}.length >= ${r2} && ${o3}.length <= ${2 * i4.length}`);
            e3.write(`if (${n5} !== ${r2}) return INVALID;`);
            break;
          }
          case "min_size":
            e3.write(`if (${o3}.size < ${w(i4.minimum, "min_size")}) return INVALID;`);
            break;
          case "max_size":
            e3.write(`if (${o3}.size > ${w(i4.maximum, "max_size")}) return INVALID;`);
            break;
          case "size_equals":
            e3.write(`if (${o3}.size !== ${w(i4.size, "size_equals")}) return INVALID;`);
            break;
          case "string_format":
            o3 = z(e3, t3, i4, o3);
            break;
          case "custom":
            o3 = (function(e4, t4, n5, i5) {
              let a4 = n5._zod.def;
              if (a4.fn) {
                if (E(a4.fn)) throw new m("z.compile: async .refine() predicates are not supported");
                let r2 = y(t4, a4.fn), n6 = b(t4, j), o4 = h(t4);
                return e4.write(`const ${o4} = ${r2}(${i5});`), e4.write(`if (${o4} instanceof Promise) ${n6}();`), e4.write(`if (!${o4}) return INVALID;`), i5;
              }
              if (n5._zod.check) {
                if (E(n5._zod.check)) throw new m("z.compile: async .superRefine() / check functions are not supported");
                let a5 = n5._zod.check, o4 = y(t4, (e5) => {
                  let t5 = { value: e5, issues: [], addIssue: P };
                  return a5(t5) instanceof Promise && j(), 0 === t5.issues.length ? t5.value : r.INVALID;
                }), u3 = h(t4);
                return e4.write(`const ${u3} = ${o4}(${i5});`), e4.write(`if (${u3} === INVALID) return INVALID;`), u3;
              }
              throw new p("custom check without a predicate or check function");
            })(e3, t3, n4, o3);
            break;
          case "bigint_format":
            !(function(e4, t4, r2) {
              let n5 = t4.format;
              if (n5) switch (n5) {
                case "int64":
                  e4.write(`if (${r2} < -9223372036854775808n || ${r2} > 9223372036854775807n) return INVALID;`);
                  break;
                case "uint64":
                  e4.write(`if (${r2} < 0n || ${r2} > 18446744073709551615n) return INVALID;`);
                  break;
                default:
                  throw new p(`bigint format ${n5}`);
              }
            })(e3, i4, o3);
            break;
          case "mime_type":
            !(function(e4, t4, r2, n5) {
              let i5 = r2.mime;
              if (i5 && i5.length > 0) {
                let r3 = b(t4, new Set(i5));
                e4.write(`if (!${r3}.has(${n5}.type)) return INVALID;`);
              }
            })(e3, t3, i4, o3);
            break;
          case "property":
            !(function(e4, t4, r2, n5) {
              let i5 = `${n5}[${JSON.stringify(r2.property)}]`;
              Z(e4, t4, r2.schema, i5);
            })(e3, t3, i4, o3);
            break;
          case "properties":
            !(function(e4, t4, r2, n5) {
              if (r2.when) throw new p('check with a custom "when" condition');
              e4.write(`if (${n5} == null) return INVALID;`);
              let i5 = r2.shape;
              for (let r3 of Reflect.ownKeys(i5)) {
                let a4 = "symbol" == typeof r3 ? b(t4, r3) : d.esc(r3), o4 = h(t4);
                e4.write(`const ${o4} = ${n5}[${a4}];`), $(e4, t4, i5[r3], o4, false);
              }
            })(e3, t3, i4, o3);
            break;
          case "overwrite": {
            let r2 = h(t3);
            (function(e4, t4, r3, n5, i5) {
              let a4 = r3._zod.def.tx;
              if (!a4) throw new p("overwrite check without a transform function");
              if (E(a4)) throw new m("z.compile: async overwrite transforms are not supported");
              let o4 = b(t4, a4);
              e4.write(`const ${i5} = ${o4}(${n5});`);
            })(e3, t3, n4, o3, r2), o3 = r2;
            break;
          }
          default:
            throw new p(`check type ${i4.check}`);
        }
      }
      return o3;
    })(e2, t2, n2, ey);
  }
  function D(e2) {
    return "optional" === e2._zod.optin && "optional" === e2._zod.optout;
  }
  function N(e2) {
    return ("defaulted" !== e2._zod.optin || "optional" === e2._zod.optout) && (function e3(t2) {
      let r2 = t2._zod.def;
      switch (r2.type) {
        case "string":
        case "number":
        case "boolean":
        case "bigint":
        case "symbol":
        case "null":
        case "nan":
        case "date":
        case "object":
        case "array":
        case "tuple":
        case "record":
        case "map":
        case "set":
        case "file":
        case "template_literal":
        case "never":
        case "success":
          return false;
        case "literal":
          return !!r2.values?.includes(void 0);
        case "enum":
          return !!t2._zod.values?.has(void 0);
        case "optional":
        default:
          return true;
        case "nullable":
        case "readonly":
        case "nonoptional":
          return !r2.innerType || e3(r2.innerType);
        case "union":
          return !r2.options || r2.options.some(e3);
        case "intersection":
          return !r2.left || !r2.right || e3(r2.left) || e3(r2.right);
        case "pipe":
          return !r2.out || e3(r2.out);
      }
    })(e2);
  }
  function U(e2, t2, r2) {
    for (let [n2, i2] of d.sizeCaps(t2._zod.def.checks)) e2.write(`if (${r2} > ${w(n2, i2._zod.def.check)}) return INVALID;`);
  }
  function A(e2, t2, r2, n2) {
    return Z(e2, t2, r2._zod.def.innerType, n2);
  }
  function M(e2, t2) {
    for (let r2 = e2.length - 1; r2 >= 0; r2--) if (!("optin" === t2 ? void 0 !== e2[r2]._zod.optin : "optional" === e2[r2]._zod.optout)) return r2 + 1;
    return 0;
  }
  function T(e2, t2, r2, n2, i2, a2) {
    let o2 = b(t2, Object.prototype.propertyIsEnumerable), u2 = h(t2), l2 = h(t2), s2 = h(t2);
    e2.write(`const ${u2} = Object.getOwnPropertySymbols(${r2});`), e2.write(`const ${l2} = Object.getOwnPropertyNames(${r2});`), e2.write(`for (let ${s2} = 0; ${s2} < ${l2}.length; ${s2}++) {`), e2.indented((e3) => {
      e3.write(`const ${n2} = ${l2}[${s2}];`), e3.write(`if (${n2} === "__proto__" || !${o2}.call(${r2}, ${n2})) continue;`), i2(e3);
    }), e2.write("}"), e2.write(`for (let ${s2} = 0; ${s2} < ${u2}.length; ${s2}++) {`), e2.indented((e3) => {
      e3.write(`const ${n2} = ${u2}[${s2}];`), e3.write(`if (!${o2}.call(${r2}, ${n2})) continue;`), a2 ? e3.write(a2) : i2(e3);
    }), e2.write("}");
  }
  function E(e2) {
    return "function" == typeof e2 && ("AsyncFunction" === e2.constructor.name || "AsyncFunction" === e2[Symbol.toStringTag]);
  }
  function C(e2, t2, n2) {
    let i2 = e2._zod.run({ value: n2, issues: [] }, {});
    return i2 && "function" == typeof i2.then ? r.INVALID : 0 === i2.issues.length ? i2.value : t2();
  }
  for (var L = Object.getOwnPropertyNames(r), V = 0; V < L.length; V++) {
    var R, B = Object.getOwnPropertyDescriptor(r, L[V]);
    if (B && B.get && B.configurable) {
      try {
        R = B.get();
      } catch (e2) {
        continue;
      }
      void 0 !== R && Object.defineProperty(r, L[V], { value: R, writable: false, enumerable: B.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 62458, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.globalConfig = r.$ZodEncodeError = r.$ZodAsyncError = r.$brand = r.NEVER = void 0, r.$constructor = function(e2, t2, r2, o2) {
    function u2(e3) {
      this.def = e3, this.constr = f, this.traits = /* @__PURE__ */ new Set();
    }
    u2.prototype = {};
    let l2 = r2 && /* @__PURE__ */ new WeakSet();
    function s2(a2, o3) {
      if (a2._zod) {
        if (a2._zod.traits.has(e2)) return;
      } else {
        i.value = new u2(o3);
        try {
          Object.defineProperty(a2, "_zod", i);
        } finally {
          i.value = void 0;
        }
      }
      if (a2._zod.traits.add(e2), t2(a2, o3), l2) {
        let e3 = Object.getPrototypeOf(a2), t3 = a2._zod.constr.prototype, i2 = e3;
        for (; i2 && i2 !== t3; ) i2 = Object.getPrototypeOf(i2);
        let o4 = i2 ?? e3;
        l2.has(o4) || (l2.add(o4), (0, n.members)(o4, r2));
      }
      let s3 = f.prototype;
      for (let e3 in s3) Object.prototype.hasOwnProperty.call(s3, e3) && (e3 in a2 || (a2[e3] = s3[e3].bind(a2)));
    }
    let c2 = o2?.Parent ?? Object;
    class d extends c2 {
    }
    function f(e3) {
      let t3 = o2?.Parent ? (function(e4) {
        let t4 = a;
        if (t4) {
          let r4 = t4.stackTraceLimit;
          if ("number" == typeof r4) {
            try {
              t4.stackTraceLimit = 0;
            } catch {
              return a = null, new e4();
            }
            try {
              return new e4();
            } finally {
              t4.stackTraceLimit = r4;
            }
          }
        }
        return new e4();
      })(d) : this;
      s2(t3, e3);
      let r3 = t3._zod.deferred;
      if (r3) {
        for (let e4 of r3) e4();
        t3._zod.deferred = void 0;
      }
      let n2 = globalThis.__zod_globalConfig?.postProcessor;
      return n2 && n2(t3), t3;
    }
    return Object.defineProperty(d, "name", { value: e2 }), Object.defineProperty(f, "init", { value: s2 }), Object.defineProperty(f, Symbol.hasInstance, { value: (t3) => !!o2?.Parent && t3 instanceof o2.Parent || t3?._zod?.traits?.has(e2) }), Object.defineProperty(f, "name", { value: e2 }), f;
  }, r.config = function(e2) {
    return e2 && Object.assign(r.globalConfig, e2), r.globalConfig;
  };
  let n = e.r(77331);
  r.NEVER = Object.freeze({ status: "aborted" });
  let i = { value: void 0, enumerable: false }, a = "captureStackTrace" in Error ? Error : null;
  r.$brand = /* @__PURE__ */ Symbol("zod_brand"), r.$ZodAsyncError = class extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  }, r.$ZodEncodeError = class extends Error {
    constructor(e2) {
      super(`Encountered unidirectional transform during encode: ${e2}`), this.name = "ZodEncodeError";
    }
  }, (l = globalThis).__zod_globalConfig ?? (l.__zod_globalConfig = {}), r.globalConfig = globalThis.__zod_globalConfig;
  for (var o = Object.getOwnPropertyNames(r), u = 0; u < o.length; u++) {
    var l, s, c = Object.getOwnPropertyDescriptor(r, o[u]);
    if (c && c.get && c.configurable) {
      try {
        s = c.get();
      } catch (e2) {
        continue;
      }
      void 0 !== s && Object.defineProperty(r, o[u], { value: s, writable: false, enumerable: c.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 538699, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.Doc = void 0, r.Doc = class {
    constructor(e2 = [], t2 = {}) {
      this.content = [], this.indent = 0, this.args = e2, this.closed = t2;
    }
    indented(e2) {
      this.indent += 1;
      try {
        e2(this);
      } finally {
        this.indent -= 1;
      }
    }
    write(e2) {
      if ("function" == typeof e2) {
        e2(this, { execution: "sync" }), e2(this, { execution: "async" });
        return;
      }
      let t2 = e2.split("\n").filter((e3) => e3), r2 = Math.min(...t2.map((e3) => e3.length - e3.trimStart().length));
      for (let e3 of t2.map((e4) => e4.slice(r2)).map((e4) => " ".repeat(2 * this.indent) + e4)) this.content.push(e3);
    }
    compile() {
      let e2 = Function, t2 = this?.content ?? [""];
      return new e2(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t2.join("\n")}
};`)(...Object.values(this.closed));
    }
  };
  for (var n = Object.getOwnPropertyNames(r), i = 0; i < n.length; i++) {
    var a, o = Object.getOwnPropertyDescriptor(r, n[i]);
    if (o && o.get && o.configurable) {
      try {
        a = o.get();
      } catch (e2) {
        continue;
      }
      void 0 !== a && Object.defineProperty(r, n[i], { value: a, writable: false, enumerable: o.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 215131, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.$ZodRealError = r.$ZodError = void 0, r.flattenError = function(e2, t2 = (e3) => e3.message) {
    let r2 = {}, n2 = [];
    for (let o2 of e2.issues) if (o2.path.length > 0) {
      var i2, a2;
      (i2 = o2.path[0], a2 = () => [], !Object.prototype.hasOwnProperty.call(r2, i2) && ("__proto__" === i2 ? Object.defineProperty(r2, i2, { value: a2(), writable: true, enumerable: true, configurable: true }) : r2[i2] = a2()), r2[i2]).push(t2(o2));
    } else n2.push(t2(o2));
    return { formErrors: n2, fieldErrors: r2 };
  }, r.formatError = function(e2, t2 = (e3) => e3.message) {
    let r2 = { _errors: [] }, n2 = (e3, i2 = []) => {
      for (let a2 of e3.issues) if ("invalid_union" === a2.code && a2.errors.length) a2.errors.map((e4) => n2({ issues: e4 }, [...i2, ...a2.path]));
      else if ("invalid_key" === a2.code) n2({ issues: a2.issues }, [...i2, ...a2.path]);
      else if ("invalid_element" === a2.code) n2({ issues: a2.issues }, [...i2, ...a2.path]);
      else {
        let e4 = [...i2, ...a2.path];
        if (0 === e4.length) r2._errors.push(t2(a2));
        else {
          let n3 = r2, i3 = 0;
          for (; i3 < e4.length; ) {
            let r3 = e4[i3], o2 = i3 === e4.length - 1;
            if ("_errors" === r3) {
              o2 && n3._errors.push(t2(a2)), i3++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(n3, r3) || Object.defineProperty(n3, r3, { value: { _errors: [] }, enumerable: true, writable: true, configurable: true });
            let u2 = n3[r3];
            o2 && u2._errors.push(t2(a2)), n3 = u2, i3++;
          }
        }
      }
    };
    return n2(e2), r2;
  }, r.treeifyError = function(e2, t2 = (e3) => e3.message) {
    let r2 = { errors: [] }, n2 = (e3, i2 = []) => {
      var a2;
      for (let o2 of e3.issues) if ("invalid_union" === o2.code && o2.errors.length) o2.errors.map((e4) => n2({ issues: e4 }, [...i2, ...o2.path]));
      else if ("invalid_key" === o2.code) n2({ issues: o2.issues }, [...i2, ...o2.path]);
      else if ("invalid_element" === o2.code) n2({ issues: o2.issues }, [...i2, ...o2.path]);
      else {
        let e4 = [...i2, ...o2.path];
        if (0 === e4.length) {
          r2.errors.push(t2(o2));
          continue;
        }
        let n3 = r2, u2 = 0;
        for (; u2 < e4.length; ) {
          let r3 = e4[u2], i3 = u2 === e4.length - 1;
          "string" == typeof r3 ? (n3.properties ?? (n3.properties = {}), Object.prototype.hasOwnProperty.call(n3.properties, r3) || Object.defineProperty(n3.properties, r3, { value: { errors: [] }, enumerable: true, writable: true, configurable: true }), n3 = n3.properties[r3]) : (n3.items ?? (n3.items = []), (a2 = n3.items)[r3] ?? (a2[r3] = { errors: [] }), n3 = n3.items[r3]), i3 && n3.errors.push(t2(o2)), u2++;
        }
      }
    };
    return n2(e2), r2;
  }, r.toDotPath = f, r.prettifyError = function(e2) {
    let t2 = [];
    for (let r2 of [...e2.issues].sort((e3, t3) => (e3.path ?? []).length - (t3.path ?? []).length)) t2.push(`\u2716 ${r2.message}`), r2.path?.length && t2.push(`  \u2192 at ${f(r2.path)}`);
    return t2.join("\n");
  };
  let o = e.r(62458), u = a(e.r(77331)), l = { get: function() {
    let e2 = this._zod;
    return e2.message ?? (e2.message = JSON.stringify(e2.def, u.jsonStringifyReplacer, 2)), e2.message;
  }, set: function(e2) {
    this._zod.message = e2;
  }, enumerable: true, configurable: true }, s = { value: void 0, enumerable: false }, c = new WeakSet([Object.prototype, Error.prototype]), d = (e2, t2) => {
    e2.name = "$ZodError", s.value = t2, Object.defineProperty(e2, "issues", s), s.value = void 0, Object.defineProperty(e2, "message", l);
    let r2 = Object.getPrototypeOf(e2);
    c.has(r2) || (c.add(r2), Object.defineProperty(r2, "toString", { configurable: true, enumerable: false, get() {
      let e3 = () => this.message;
      return Object.defineProperty(this, "toString", { value: e3, configurable: true, writable: true }), e3;
    }, set(e3) {
      Object.defineProperty(this, "toString", { value: e3, configurable: true, writable: true });
    } }));
  };
  function f(e2) {
    let t2 = [];
    for (let r2 of e2.map((e3) => "object" == typeof e3 ? e3.key : e3)) "number" == typeof r2 ? t2.push(`[${r2}]`) : "symbol" == typeof r2 ? t2.push(`[${JSON.stringify(String(r2))}]`) : /[^\w$]/.test(r2) ? t2.push(`[${JSON.stringify(r2)}]`) : (t2.length && t2.push("."), t2.push(r2));
    return t2.join("");
  }
  r.$ZodError = (0, o.$constructor)("$ZodError", d), r.$ZodRealError = (0, o.$constructor)("$ZodError", d, void 0, { Parent: Error });
  for (var m = Object.getOwnPropertyNames(r), p = 0; p < m.length; p++) {
    var v, g = Object.getOwnPropertyDescriptor(r, m[p]);
    if (g && g.get && g.configurable) {
      try {
        v = g.get();
      } catch (e2) {
        continue;
      }
      void 0 !== v && Object.defineProperty(r, m[p], { value: v, writable: false, enumerable: g.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 571303, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__exportStar || function(e2, t2) {
    for (var r2 in e2) "default" === r2 || Object.prototype.hasOwnProperty.call(t2, r2) || n(t2, e2, r2);
  }, o = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.JSONSchema = r.JSONSchemaGenerator = r.toJSONSchema = r.locales = r.regexes = r.toZod = r.util = void 0, a(e.r(62458), r), a(e.r(353808), r), a(e.r(215131), r), a(e.r(559581), r), a(e.r(928525), r), a(e.r(234852), r), a(e.r(763066), r), r.util = o(e.r(77331));
  var u = e.r(77331);
  Object.defineProperty(r, "toZod", { enumerable: true, get: function() {
    return u.toZod;
  } }), r.regexes = o(e.r(34738)), r.locales = o(e.r(22304)), a(e.r(774804), r), a(e.r(538699), r), a(e.r(682684), r), a(e.r(766768), r), a(e.r(393929), r);
  var l = e.r(505137);
  Object.defineProperty(r, "toJSONSchema", { enumerable: true, get: function() {
    return l.toJSONSchema;
  } });
  var s = e.r(178763);
  Object.defineProperty(r, "JSONSchemaGenerator", { enumerable: true, get: function() {
    return s.JSONSchemaGenerator;
  } }), r.JSONSchema = o(e.r(618631));
  for (var c = Object.getOwnPropertyNames(r), d = 0; d < c.length; d++) {
    var f, m = Object.getOwnPropertyDescriptor(r, c[d]);
    if (m && m.get && m.configurable) {
      try {
        f = m.get();
      } catch (e2) {
        continue;
      }
      void 0 !== f && Object.defineProperty(r, c[d], { value: f, writable: false, enumerable: m.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 178763, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.JSONSchemaGenerator = void 0;
  let n = e.r(505137), i = e.r(393929);
  r.JSONSchemaGenerator = class {
    get metadataRegistry() {
      return this.ctx.metadataRegistry;
    }
    get target() {
      return this.ctx.target;
    }
    get unrepresentable() {
      return this.ctx.unrepresentable;
    }
    get override() {
      return this.ctx.override;
    }
    get io() {
      return this.ctx.io;
    }
    get counter() {
      return this.ctx.counter;
    }
    set counter(e2) {
      this.ctx.counter = e2;
    }
    get seen() {
      return this.ctx.seen;
    }
    constructor(e2) {
      let t2 = e2?.target ?? "draft-2020-12";
      "draft-4" === t2 && (t2 = "draft-04"), "draft-7" === t2 && (t2 = "draft-07"), this.ctx = (0, i.initializeContext)({ processors: n.allProcessors, target: t2, ...e2?.metadata && { metadata: e2.metadata }, ...e2?.unrepresentable && { unrepresentable: e2.unrepresentable }, ...e2?.override && { override: e2.override }, ...e2?.io && { io: e2.io } });
    }
    process(e2, t2 = { path: [], schemaPath: [] }) {
      return (0, i.processSchema)(e2, this.ctx, t2);
    }
    emit(e2, t2) {
      t2 && (t2.cycles && (this.ctx.cycles = t2.cycles), t2.reused && (this.ctx.reused = t2.reused), t2.external && (this.ctx.external = t2.external)), this.ctx.sharedDefsExtractedFor = void 0, this.ctx.sharedEmitDoneFor = void 0, (0, i.extractDefs)(this.ctx, e2);
      let { "~standard": r2, ...n2 } = (0, i.finalize)(this.ctx, e2);
      return n2;
    }
  };
  for (var a = Object.getOwnPropertyNames(r), o = 0; o < a.length; o++) {
    var u, l = Object.getOwnPropertyDescriptor(r, a[o]);
    if (l && l.get && l.configurable) {
      try {
        u = l.get();
      } catch (e2) {
        continue;
      }
      void 0 !== u && Object.defineProperty(r, a[o], { value: u, writable: false, enumerable: l.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 505137, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.allProcessors = r.lazyProcessor = r.optionalProcessor = r.promiseProcessor = r.readonlyProcessor = r.pipeProcessor = r.catchProcessor = r.prefaultProcessor = r.defaultProcessor = r.nonoptionalProcessor = r.nullableProcessor = r.recordProcessor = r.tupleProcessor = r.intersectionProcessor = r.unionProcessor = r.objectProcessor = r.arrayProcessor = r.setProcessor = r.mapProcessor = r.transformProcessor = r.functionProcessor = r.customProcessor = r.successProcessor = r.fileProcessor = r.templateLiteralProcessor = r.nanProcessor = r.literalProcessor = r.enumProcessor = r.dateProcessor = r.unknownProcessor = r.anyProcessor = r.neverProcessor = r.voidProcessor = r.undefinedProcessor = r.nullProcessor = r.symbolProcessor = r.bigintProcessor = r.booleanProcessor = r.numberProcessor = r.stringProcessor = void 0, r.aggregateChecks = $, r.toJSONSchema = function(e2, t2) {
    if ("_idmap" in e2) {
      let n3 = (0, l.initializeContext)({ ...t2, processors: r.allProcessors }), i2 = {};
      for (let t3 of e2._idmap.entries()) {
        let [e3, r2] = t3;
        (0, l.processSchema)(r2, n3);
      }
      let a2 = {};
      for (let r2 of (n3.external = { registry: e2, uri: t2?.uri, defs: i2 }, e2._idmap.entries())) {
        let [e3, t3] = r2;
        (0, l.extractDefs)(n3, t3), (0, s.assignProp)(a2, e3, (0, l.finalize)(n3, t3));
      }
      return Object.keys(i2).length > 0 && (a2.__shared = { ["draft-2020-12" === n3.target ? "$defs" : "definitions"]: i2 }), { schemas: a2 };
    }
    let n2 = (0, l.initializeContext)({ ...t2, processors: r.allProcessors });
    return (0, l.processSchema)(e2, n2), (0, l.extractDefs)(n2, e2), (0, l.finalize)(n2, e2);
  };
  let o = a(e.r(34738)), u = e.r(559581), l = e.r(393929), s = e.r(77331), c = (e2, t2, r2) => {
    (void 0 === e2[t2] || r2 > e2[t2]) && (e2[t2] = r2);
  }, d = (e2, t2, r2) => {
    (void 0 === e2[t2] || r2 < e2[t2]) && (e2[t2] = r2);
  }, f = (e2, t2) => {
    c(e2, "minimum", t2), d(e2, "maximum", t2);
  }, m = (e2, t2) => {
    e2.multipleOf ?? (e2.multipleOf = []), e2.multipleOf.includes(t2) || e2.multipleOf.push(t2);
  }, p = (e2, t2) => {
    e2.patterns ?? (e2.patterns = /* @__PURE__ */ new Set()), e2.patterns.add(t2);
  }, v = (e2, t2) => {
    e2.mime = e2.mime ? e2.mime.filter((e3) => t2.includes(e3)) : [...t2];
  }, g = (e2, t2) => {
    e2.format = t2, t2.includes("int") && (e2.isInt = true);
  }, b = (e2, t2) => c(e2, "minimum", t2.minimum), y = (e2, t2) => d(e2, "maximum", t2.maximum), h = (e2) => (t2, r2) => {
    g(t2, r2.format);
    let [n2, i2] = e2[r2.format];
    c(t2, "minimum", n2), d(t2, "maximum", i2);
  }, _ = { greater_than: (e2, t2) => c(e2, t2.inclusive ? "minimum" : "exclusiveMinimum", t2.value), less_than: (e2, t2) => d(e2, t2.inclusive ? "maximum" : "exclusiveMaximum", t2.value), multiple_of: (e2, t2) => m(e2, t2.value), number_format: h(s.NUMBER_FORMAT_RANGES), bigint_format: h(s.BIGINT_FORMAT_RANGES), min_length: b, max_length: y, length_equals: (e2, t2) => f(e2, t2.length), min_size: b, max_size: y, size_equals: (e2, t2) => f(e2, t2.size), string_format: (e2, t2) => {
    g(e2, t2.format), t2.pattern && p(e2, t2.pattern), ("base64" === t2.format || "base64url" === t2.format) && (e2.contentEncoding = t2.format), (t2.local || -1 === t2.precision) && (e2.laxFormat = true);
  }, mime_type: (e2, t2) => v(e2, t2.mime) };
  function $(e2) {
    let t2 = {}, r2 = e2._zod.def;
    for (let n3 of e2._zod.traits.has("$ZodCheck") ? [e2, ...r2.checks ?? []] : r2.checks ?? []) _[n3._zod.def.check]?.(t2, n3._zod.def);
    let n2 = e2._zod.bag;
    for (let e3 of (void 0 !== n2.minimum && c(t2, "minimum", n2.minimum), void 0 !== n2.exclusiveMinimum && c(t2, "exclusiveMinimum", n2.exclusiveMinimum), void 0 !== n2.maximum && d(t2, "maximum", n2.maximum), void 0 !== n2.exclusiveMaximum && d(t2, "exclusiveMaximum", n2.exclusiveMaximum), void 0 !== n2.multipleOf && m(t2, n2.multipleOf), void 0 !== n2.format && (t2.format ?? (t2.format = n2.format), n2.format.includes("int") && (t2.isInt = true)), n2.mime && v(t2, n2.mime), n2.patterns ?? [])) p(t2, e3);
    return t2;
  }
  let x = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" }, O = /* @__PURE__ */ new Map([[u.base64Charset, o.base64], [u.base64urlCharset, o.base64url]]), w = (e2) => O.get(e2) ?? e2;
  function k(e2) {
    let t2 = e2._zod.def;
    return "pipe" === t2.type && t2.in._zod.traits.has("$ZodTransform") ? k(t2.out) : "catch" === t2.type ? k(t2.innerType) : e2._zod.optin;
  }
  r.stringProcessor = (e2, t2, r2, n2) => {
    r2.type = "string";
    let { minimum: i2, maximum: a2, format: o2, patterns: u2, contentEncoding: l2, laxFormat: s2 } = $(e2);
    if ("number" == typeof i2 && (r2.minLength = i2), "number" == typeof a2 && (r2.maxLength = a2), o2 && (r2.format = x[o2] ?? o2, "" === r2.format && delete r2.format, ("time" === o2 || s2) && delete r2.format), l2 && (r2.contentEncoding = l2), u2 && u2.size > 0) {
      let e3 = [...u2].map(w);
      1 === e3.length ? r2.pattern = e3[0].source : e3.length > 1 && (r2.allOf = [...e3.map((e4) => ({ ..."draft-07" === t2.target || "draft-04" === t2.target || "openapi-3.0" === t2.target ? { type: "string" } : {}, pattern: e4.source }))]);
    }
  }, r.numberProcessor = (e2, t2, r2, n2) => {
    let { minimum: i2, maximum: a2, multipleOf: o2, exclusiveMaximum: u2, exclusiveMinimum: s2, isInt: c2 } = $(e2);
    r2.type = c2 ? "integer" : "number";
    let d2 = "number" == typeof s2 && s2 >= (i2 ?? -1 / 0), f2 = "number" == typeof u2 && u2 <= (a2 ?? 1 / 0), m2 = "draft-04" === t2.target || "openapi-3.0" === t2.target;
    if (d2 ? m2 ? (r2.minimum = s2, r2.exclusiveMinimum = true) : r2.exclusiveMinimum = s2 : "number" == typeof i2 && (r2.minimum = i2), f2 ? m2 ? (r2.maximum = u2, r2.exclusiveMaximum = true) : r2.exclusiveMaximum = u2 : "number" == typeof a2 && (r2.maximum = a2), o2) {
      let i3 = /* @__PURE__ */ new Set();
      for (let a4 of o2) Number.isFinite(a4) && 0 !== a4 ? i3.add(Math.abs(a4)) : (0, l.handleUnrepresentable)(e2, t2, r2, n2, `A multipleOf divisor of ${a4} cannot be represented in JSON Schema`);
      let [a3, ...u3] = i3;
      void 0 !== a3 && (r2.multipleOf = a3), u3.length && (r2.allOf = [...r2.allOf ?? [], ...u3.map((e3) => ({ multipleOf: e3 }))]);
    }
  }, r.booleanProcessor = (e2, t2, r2, n2) => {
    r2.type = "boolean";
  }, r.bigintProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "BigInt cannot be represented in JSON Schema");
  }, r.symbolProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Symbols cannot be represented in JSON Schema");
  }, r.nullProcessor = (e2, t2, r2, n2) => {
    "openapi-3.0" === t2.target ? (r2.type = "string", r2.nullable = true, r2.enum = [null]) : r2.type = "null";
  }, r.undefinedProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Undefined cannot be represented in JSON Schema");
  }, r.voidProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Void cannot be represented in JSON Schema");
  }, r.neverProcessor = (e2, t2, r2, n2) => {
    r2.not = {};
  }, r.anyProcessor = (e2, t2, r2, n2) => {
  }, r.unknownProcessor = (e2, t2, r2, n2) => {
  }, r.dateProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Date cannot be represented in JSON Schema");
  }, r.enumProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = (0, s.getEnumValues)(i2.entries);
    if (0 === a2.length) {
      r2.not = {};
      return;
    }
    a2.every((e3) => "number" == typeof e3) && (r2.type = "number"), a2.every((e3) => "string" == typeof e3) && (r2.type = "string"), r2.enum = a2;
  }, r.literalProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    if (0 === i2.values.length) {
      r2.not = {};
      return;
    }
    let a2 = [];
    for (let o2 of i2.values) if (void 0 === o2) {
      if ((0, l.handleUnrepresentable)(e2, t2, r2, n2, "Literal `undefined` cannot be represented in JSON Schema")) return;
    } else if ("bigint" == typeof o2) {
      if ((0, l.handleUnrepresentable)(e2, t2, r2, n2, "BigInt literals cannot be represented in JSON Schema")) return;
      a2.push(Number(o2));
    } else a2.push(o2);
    if (0 === a2.length) ;
    else if (1 === a2.length) {
      let e3 = a2[0];
      r2.type = null === e3 ? "null" : typeof e3, "draft-04" === t2.target || "openapi-3.0" === t2.target ? r2.enum = [e3] : r2.const = e3;
    } else a2.every((e3) => "number" == typeof e3) && (r2.type = "number"), a2.every((e3) => "string" == typeof e3) && (r2.type = "string"), a2.every((e3) => "boolean" == typeof e3) && (r2.type = "boolean"), a2.every((e3) => null === e3) && (r2.type = "null"), r2.enum = a2;
  }, r.nanProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "NaN cannot be represented in JSON Schema");
  }, r.templateLiteralProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.pattern;
    if (!i2) throw Error("Pattern not found in template literal");
    r2.type = "string", r2.pattern = i2.source;
  }, r.fileProcessor = (e2, t2, r2, n2) => {
    r2.type = "string", r2.format = "binary", r2.contentEncoding = "binary";
    let { minimum: i2, maximum: a2, mime: o2 } = $(e2);
    void 0 !== i2 && (r2.minLength = i2), void 0 !== a2 && (r2.maxLength = a2), o2 && (0 === o2.length ? r2.not = {} : 1 === o2.length ? r2.contentMediaType = o2[0] : r2.anyOf = o2.map((e3) => ({ contentMediaType: e3 })));
  }, r.successProcessor = (e2, t2, r2, n2) => {
    r2.type = "boolean";
  }, r.customProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Custom types cannot be represented in JSON Schema");
  }, r.functionProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Function types cannot be represented in JSON Schema");
  }, r.transformProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Transforms cannot be represented in JSON Schema");
  }, r.mapProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Map cannot be represented in JSON Schema");
  }, r.setProcessor = (e2, t2, r2, n2) => {
    (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Set cannot be represented in JSON Schema");
  }, r.arrayProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, { minimum: a2, maximum: o2 } = $(e2);
    "number" == typeof a2 && (r2.minItems = a2), "number" == typeof o2 && (r2.maxItems = o2), r2.type = "array", r2.items = (0, l.processSchema)(i2.element, t2, { ...n2, path: [...n2.path, "items"] });
  }, r.objectProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = i2.shape;
    if (Object.getOwnPropertySymbols(a2).length && (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Symbol keys cannot be represented in JSON Schema")) return;
    for (let e3 in r2.type = "object", r2.properties = {}, a2) (0, s.assignProp)(r2.properties, e3, (0, l.processSchema)(a2[e3], t2, { ...n2, path: [...n2.path, "properties", e3] }));
    let o2 = [];
    for (let e3 of Object.keys(a2)) {
      let r3 = i2.shape[e3];
      ("input" === t2.io ? void 0 === k(r3) : void 0 === r3._zod.optout) && o2.push(e3);
    }
    o2.length > 0 && (r2.required = o2), i2.catchall?._zod.def.type === "never" ? r2.additionalProperties = false : i2.catchall ? i2.catchall && (r2.additionalProperties = (0, l.processSchema)(i2.catchall, t2, { ...n2, path: [...n2.path, "additionalProperties"] })) : "output" === t2.io && (r2.additionalProperties = false);
  }, r.unionProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = false === i2.inclusive, o2 = i2.options.map((e3, r3) => (0, l.processSchema)(e3, t2, { ...n2, path: [...n2.path, a2 ? "oneOf" : "anyOf", r3] }));
    a2 ? r2.oneOf = o2 : r2.anyOf = o2;
  }, r.intersectionProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = (0, l.processSchema)(i2.left, t2, { ...n2, path: [...n2.path, "allOf", 0] }), o2 = (0, l.processSchema)(i2.right, t2, { ...n2, path: [...n2.path, "allOf", 1] }), u2 = (e3) => "allOf" in e3 && 1 === Object.keys(e3).length, s2 = [...u2(a2) ? a2.allOf : [a2], ...u2(o2) ? o2.allOf : [o2]];
    r2.allOf = s2, t2.intersections.push(s2);
  }, r.tupleProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    r2.type = "array";
    let a2 = "draft-2020-12" === t2.target ? "prefixItems" : "items", o2 = "draft-2020-12" === t2.target || "openapi-3.0" === t2.target ? "items" : "additionalItems", u2 = i2.items.map((e3, r3) => (0, l.processSchema)(e3, t2, { ...n2, path: [...n2.path, a2, r3] })), s2 = i2.rest ? (0, l.processSchema)(i2.rest, t2, { ...n2, path: [...n2.path, o2, ..."openapi-3.0" === t2.target ? [i2.items.length] : []] }) : null, c2 = i2.items.length;
    for (; c2 > 0; ) {
      let e3 = i2.items[c2 - 1];
      if (!("input" === t2.io ? void 0 !== k(e3) : "optional" === e3._zod.optout)) break;
      c2--;
    }
    let d2 = i2.items.length, f2 = !i2.rest;
    "draft-2020-12" === t2.target ? (r2.prefixItems = u2, f2 ? r2.items = false : s2 && (r2.items = s2)) : "openapi-3.0" === t2.target ? (r2.items = { anyOf: u2 }, s2 && r2.items.anyOf.push(s2)) : (r2.items = u2, f2 ? r2.additionalItems = false : s2 && (r2.additionalItems = s2)), c2 > 0 && (r2.minItems = c2), f2 && (r2.maxItems = d2);
    let { minimum: m2, maximum: p2 } = $(e2);
    "number" == typeof m2 && (r2.minItems = m2), "number" == typeof p2 && (r2.maxItems = p2);
  };
  let I = /* @__PURE__ */ new WeakMap();
  r.recordProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    r2.type = "object";
    let a2 = i2.keyType, u2 = $(a2).patterns;
    if ("loose" === i2.mode && u2 && u2.size > 0) {
      let e3 = (0, l.processSchema)(i2.valueType, t2, { ...n2, path: [...n2.path, "patternProperties", "*"] });
      for (let t3 of (r2.patternProperties = {}, u2)) (0, s.assignProp)(r2.patternProperties, w(t3).source, e3);
    } else {
      if ("draft-07" === t2.target || "draft-2020-12" === t2.target) {
        r2.propertyNames = (0, l.processSchema)(i2.keyType, t2, { ...n2, path: [...n2.path, "propertyNames"] });
        let a3 = I.get(t2);
        a3 || (a3 = [], I.set(t2, a3), t2.deferred.push(() => (function(e3) {
          let t3 = /* @__PURE__ */ new Map();
          for (let r4 of e3.seen.values()) r4.def && !t3.has(r4.schema) && t3.set(r4.schema, r4);
          let r3 = /* @__PURE__ */ new Map();
          for (let n3 of I.get(e3) ?? []) {
            let i3 = e3.seen.get(n3), a4 = (i3?.def ?? i3?.schema)?.propertyNames;
            if (!a4 || true === a4 || r3.has(a4)) continue;
            let u3 = (function e4(t4, r4, n4) {
              if (r4.$ref) {
                if (n4.has(r4)) return r4;
                n4.add(r4);
                let i5 = t4.get(r4)?.def;
                if (!i5) return r4;
                let a6 = e4(t4, i5, n4);
                return a6 === i5 ? r4 : a6;
              }
              for (let i5 of ["anyOf", "oneOf"]) {
                let a6 = r4[i5];
                if (!Array.isArray(a6)) continue;
                let o2 = a6.map((r5) => e4(t4, r5, n4));
                o2.some((e5, t5) => e5 !== a6[t5]) && (r4 = { ...r4, [i5]: o2 });
              }
              let i4 = Array.isArray(r4.type) ? r4.type : [r4.type], a5 = !i4.includes("string") && i4.some((e5) => "number" === e5 || "integer" === e5), u4 = r4.enum ?? (void 0 !== r4.const ? [r4.const] : void 0);
              if (!a5 && !u4?.some((e5) => "number" == typeof e5)) return r4;
              let { minimum: l2, maximum: s2, exclusiveMinimum: c3, exclusiveMaximum: d3, multipleOf: f2, format: m2, id: p2, ...v2 } = r4;
              return v2.enum ? v2.enum = v2.enum.map((e5) => "number" == typeof e5 ? String(e5) : e5) : "number" == typeof v2.const && (v2.const = String(v2.const)), a5 && (v2.type = "string", u4 || (v2.pattern = (i4.includes("number") ? o.number : o.integer).source)), v2;
            })(t3, a4, /* @__PURE__ */ new Set());
            u3 !== a4 && r3.set(a4, u3);
          }
          if (r3.size) for (let t4 of e3.seen.values()) for (let e4 of [t4.schema, t4.def]) {
            let t5 = e4 && r3.get(e4.propertyNames);
            t5 && (e4.propertyNames = t5);
          }
        })(t2))), a3.push(e2);
      }
      r2.additionalProperties = (0, l.processSchema)(i2.valueType, t2, { ...n2, path: [...n2.path, "additionalProperties"] });
    }
    let c2 = a2._zod.values, d2 = "input" === t2.io && void 0 !== k(i2.valueType);
    if (c2 && !i2.partial && !d2) {
      let e3 = [...c2].filter((e4) => "string" == typeof e4 || "number" == typeof e4);
      e3.length > 0 && (r2.required = e3.map(String));
    }
  }, r.nullableProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = (0, l.processSchema)(i2.innerType, t2, n2), o2 = t2.seen.get(e2);
    "openapi-3.0" === t2.target ? (o2.ref = i2.innerType, r2.nullable = true) : r2.anyOf = [a2, { type: "null" }];
  }, r.nonoptionalProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    (0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType;
  };
  let j = /* @__PURE__ */ Symbol();
  function P(e2, t2, r2, n2, i2) {
    let a2 = false, o2 = JSON.stringify(e2, (e3, t3) => "bigint" != typeof t3 ? t3 : (a2 = true, null));
    return a2 ? ((0, l.handleUnrepresentable)(t2, r2, n2, i2, "BigInt defaults cannot be represented in JSON Schema"), j) : JSON.parse(o2);
  }
  r.defaultProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    (0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType;
    let a2 = P(i2.defaultValue, e2, t2, r2, n2);
    a2 !== j && (r2.default = a2);
  }, r.prefaultProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    if ((0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType, "input" !== t2.io) return;
    let a2 = P(i2.defaultValue, e2, t2, r2, n2);
    a2 !== j && (r2._prefault = a2);
  }, r.catchProcessor = (e2, t2, r2, n2) => {
    let i2, a2 = e2._zod.def;
    (0, l.processSchema)(a2.innerType, t2, n2), t2.seen.get(e2).ref = a2.innerType;
    try {
      i2 = a2.catchValue(void 0);
    } catch {
      (0, l.handleUnrepresentable)(e2, t2, r2, n2, "Dynamic catch values are not supported in JSON Schema");
      return;
    }
    r2.default = i2;
  }, r.pipeProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def, a2 = i2.in._zod.traits.has("$ZodTransform"), o2 = "input" === t2.io ? a2 ? i2.out : i2.in : i2.out;
    (0, l.processSchema)(o2, t2, n2), t2.seen.get(e2).ref = o2;
  }, r.readonlyProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    (0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType, r2.readOnly = true;
  }, r.promiseProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    (0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType;
  }, r.optionalProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.def;
    (0, l.processSchema)(i2.innerType, t2, n2), t2.seen.get(e2).ref = i2.innerType;
  }, r.lazyProcessor = (e2, t2, r2, n2) => {
    let i2 = e2._zod.innerType;
    (0, l.processSchema)(i2, t2, n2), t2.seen.get(e2).ref = i2;
  }, r.allProcessors = { string: r.stringProcessor, number: r.numberProcessor, boolean: r.booleanProcessor, bigint: r.bigintProcessor, symbol: r.symbolProcessor, null: r.nullProcessor, undefined: r.undefinedProcessor, void: r.voidProcessor, never: r.neverProcessor, any: r.anyProcessor, unknown: r.unknownProcessor, date: r.dateProcessor, enum: r.enumProcessor, literal: r.literalProcessor, nan: r.nanProcessor, template_literal: r.templateLiteralProcessor, file: r.fileProcessor, success: r.successProcessor, custom: r.customProcessor, function: r.functionProcessor, transform: r.transformProcessor, map: r.mapProcessor, set: r.setProcessor, array: r.arrayProcessor, object: r.objectProcessor, union: r.unionProcessor, intersection: r.intersectionProcessor, tuple: r.tupleProcessor, record: r.recordProcessor, nullable: r.nullableProcessor, nonoptional: r.nonoptionalProcessor, default: r.defaultProcessor, prefault: r.prefaultProcessor, catch: r.catchProcessor, pipe: r.pipeProcessor, readonly: r.readonlyProcessor, promise: r.promiseProcessor, optional: r.optionalProcessor, lazy: r.lazyProcessor };
  for (var S = Object.getOwnPropertyNames(r), z = 0; z < S.length; z++) {
    var Z, D = Object.getOwnPropertyDescriptor(r, S[z]);
    if (D && D.get && D.configurable) {
      try {
        Z = D.get();
      } catch (e2) {
        continue;
      }
      void 0 !== Z && Object.defineProperty(r, S[z], { value: Z, writable: false, enumerable: D.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 618631, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true });
  for (var n = Object.getOwnPropertyNames(r), i = 0; i < n.length; i++) {
    var a, o = Object.getOwnPropertyDescriptor(r, n[i]);
    if (o && o.get && o.configurable) {
      try {
        a = o.get();
      } catch (e2) {
        continue;
      }
      void 0 !== a && Object.defineProperty(r, n[i], { value: a, writable: false, enumerable: o.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 928525, (e, t, r) => {
  "use strict";
  let n;
  var i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), a = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), o = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && i(t2, e2, r2);
    return a(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.$ZodCyclicError = void 0, r.isRecursiveSchema = function(e2) {
    return 0 !== p(e2, /* @__PURE__ */ new Set(), true);
  }, r.memoizer = function() {
    return g;
  }, r.isBackEdge = b;
  let u = o(e.r(77331));
  class l extends Error {
    constructor() {
      super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
    }
  }
  r.$ZodCyclicError = l;
  let s = "~memo", c = [];
  function d(e2) {
    return null !== e2 && "object" == typeof e2;
  }
  function f(e2) {
    return e2.map((e3) => e3.path ? { ...e3, path: e3.path.slice() } : { ...e3 });
  }
  let m = /* @__PURE__ */ new WeakMap();
  function p(e2, t2, r2) {
    var n2, i2;
    let a2 = m.get(e2);
    if (void 0 !== a2) return 2 * !!a2;
    if (t2.has(e2)) return 2;
    t2.add(e2);
    let o2 = 0, l2 = (e3) => {
      if (2 !== o2 && e3?._zod) {
        let n3 = p(e3, t2, r2);
        n3 > o2 && (o2 = n3);
      }
    }, s2 = (e3) => {
      e3 > o2 && (o2 = e3);
    }, c2 = e2._zod.def;
    switch (c2.type) {
      case "object": {
        let e3 = u.rawShape(c2);
        s2(e3 ? ((e4, n3) => {
          let i3 = 0;
          for (let a3 of Reflect.ownKeys(e4)) {
            let o3 = Object.getOwnPropertyDescriptor(e4, a3);
            if (n3 && !o3.enumerable) continue;
            let u2 = o3.get ? 1 : o3.value?._zod ? p(o3.value, t2, r2) : 0;
            u2 > i3 && (i3 = u2);
          }
          return i3;
        })(e3, true) : 1), l2(c2.catchall);
        break;
      }
      case "array":
        l2(c2.element);
        break;
      case "tuple":
        for (let e3 of c2.items) l2(e3);
        l2(c2.rest);
        break;
      case "record":
      case "map":
        l2(c2.keyType), l2(c2.valueType);
        break;
      case "set":
        l2(c2.valueType);
        break;
      case "union":
        for (let e3 of c2.options) l2(e3);
        break;
      case "intersection":
        l2(c2.left), l2(c2.right);
        break;
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success":
        l2(c2.innerType);
        break;
      case "pipe":
        l2(c2.in), l2(c2.out);
        break;
      case "function":
        l2(c2.input), l2(c2.output);
        break;
      case "lazy": {
        let n3 = c2._cachedInner ?? (r2 ? e2._zod.innerType : void 0);
        s2(n3 ? p(n3, t2, false) : 1);
        break;
      }
      case "template_literal":
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        break;
      default:
        for (let e3 in c2) {
          let t3 = Object.getOwnPropertyDescriptor(c2, e3);
          if (!t3 || t3.get) continue;
          let r3 = t3.value;
          if (r3 && "object" == typeof r3) {
            if (r3._zod) l2(r3);
            else if (Array.isArray(r3)) for (let e4 of r3) l2(e4);
          }
        }
    }
    return t2.delete(e2), n2 = e2, 1 !== (i2 = o2) && m.set(n2, 2 === i2), i2;
  }
  let v = [], g = { alloc(e2, t2, r2) {
    let i2 = n;
    if (!i2) return r2;
    n = void 0;
    let a2 = { value: r2, issues: null };
    return i2.set(t2.value, a2), v.push(a2), r2;
  }, guard(e2) {
    var t2;
    (t2 = e2._zod).deferred ?? (t2.deferred = []), e2._zod.deferred.push(() => {
      let t3 = e2._zod.parse, r2 = (e3, r3) => {
        if ("backward" !== r3.direction && b(r3, e3.value)) throw new l();
        return t3(e3, r3);
      };
      e2._zod.parse = r2, e2._zod.run === t3 && (e2._zod.run = r2);
    });
  }, attach(e2) {
    var t2;
    let r2, i2, a2, o2 = false;
    (t2 = e2._zod).deferred ?? (t2.deferred = []), e2._zod.deferred.push(() => {
      let t3 = e2._zod.parse, u2 = (l2, m2) => {
        let g2;
        if (void 0 === r2) {
          let n2 = p(e2, /* @__PURE__ */ new Set(), false);
          if (0 === n2) return e2._zod.parse = t3, e2._zod.run === u2 && (e2._zod.run = t3), t3(l2, m2);
          2 === n2 || o2 ? r2 = true : o2 = true;
        }
        let b2 = l2.value;
        if (!d(b2)) return t3(l2, m2);
        let y2 = m2[s];
        if (y2 || (y2 = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, m2[s] = y2), i2 === m2) g2 = a2;
        else {
          var h2;
          let t4;
          (t4 = (h2 = y2).buckets.get(e2)) || (t4 = /* @__PURE__ */ new WeakMap(), h2.buckets.set(e2, t4)), g2 = t4, i2 = m2, a2 = g2;
        }
        let _2 = g2.get(b2);
        if (_2) return l2.value = _2.value, _2.issues ? _2.issues.length && l2.issues.push(...f(_2.issues)) : (l2.memo = true, y2.backEdges ?? (y2.backEdges = /* @__PURE__ */ new WeakSet()), y2.backEdges.add(_2.value)), l2;
        n = g2;
        let $2 = v.length, x = t3(l2, m2);
        n = void 0;
        let O = v.length > $2 ? v.pop() : void 0;
        return x instanceof Promise ? x.then((e3) => (O && (O.issues = e3.issues.length ? f(e3.issues) : c), e3)) : (O && (O.issues = x.issues.length ? f(x.issues) : c), x);
      };
      e2._zod.parse = u2, e2._zod.run === t3 && (e2._zod.run = u2);
    });
  } };
  function b(e2, t2) {
    let r2 = e2[s]?.backEdges;
    return void 0 !== r2 && d(t2) && r2.has(t2);
  }
  for (var y = Object.getOwnPropertyNames(r), h = 0; h < y.length; h++) {
    var _, $ = Object.getOwnPropertyDescriptor(r, y[h]);
    if ($ && $.get && $.configurable) {
      try {
        _ = $.get();
      } catch (e2) {
        continue;
      }
      void 0 !== _ && Object.defineProperty(r, y[h], { value: _, writable: false, enumerable: $.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 353808, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.safeDecodeAsync = r._safeDecodeAsync = r.safeEncodeAsync = r._safeEncodeAsync = r.safeDecode = r._safeDecode = r.safeEncode = r._safeEncode = r.decodeAsync = r._decodeAsync = r.encodeAsync = r._encodeAsync = r.decode = r._decode = r.encode = r._encode = r.validateAsync = r.validate = r.safeParseAsync = r._safeParseAsync = r.safeParse = r._safeParse = r.parseAsync = r._parseAsync = r.parse = r._parse = void 0;
  let o = a(e.r(62458)), u = a(e.r(215131)), l = a(e.r(77331));
  function s(e2, t2) {
    return { callee: t2?.callee ?? e2, Err: t2?.Err };
  }
  function c(e2, t2, r2) {
    let n2;
    return { success: false, get error() {
      return n2 || (n2 = new e2(t2.map((e3) => l.finalizeIssue(e3, r2, o.config()))), t2 = void 0, r2 = void 0), n2;
    }, set error(e3) {
      n2 = e3, t2 = void 0, r2 = void 0;
    } };
  }
  r._parse = (e2) => {
    let t2 = (r2, n2, i2, a2) => {
      let u2 = i2 ? { ...i2, async: false } : { async: false }, s2 = r2._zod.run({ value: n2, issues: [] }, u2);
      if (s2 instanceof Promise) throw new o.$ZodAsyncError();
      if (s2.issues.length) {
        let r3 = new (a2?.Err ?? e2)(s2.issues.map((e3) => l.finalizeIssue(e3, u2, o.config())));
        throw l.captureStackTrace(r3, a2?.callee ?? t2), r3;
      }
      return s2.value;
    };
    return t2;
  }, r.parse = (0, r._parse)(u.$ZodRealError), r._parseAsync = (e2) => {
    let t2 = async (r2, n2, i2, a2) => {
      let u2 = i2 ? { ...i2, async: true } : { async: true }, s2 = r2._zod.run({ value: n2, issues: [] }, u2);
      if (s2 instanceof Promise && (s2 = await s2), s2.issues.length) {
        let r3 = new (a2?.Err ?? e2)(s2.issues.map((e3) => l.finalizeIssue(e3, u2, o.config())));
        throw l.captureStackTrace(r3, a2?.callee ?? t2), r3;
      }
      return s2.value;
    };
    return t2;
  }, r.parseAsync = (0, r._parseAsync)(u.$ZodRealError), r._safeParse = (e2) => (t2, r2, n2) => {
    let i2 = n2 ? { ...n2, async: false } : { async: false }, a2 = t2._zod.run({ value: r2, issues: [] }, i2);
    if (a2 instanceof Promise) throw new o.$ZodAsyncError();
    return a2.issues.length ? c(e2, a2.issues, i2) : { success: true, data: a2.value };
  }, r.safeParse = (0, r._safeParse)(u.$ZodRealError), r._safeParseAsync = (e2) => async (t2, r2, n2) => {
    let i2 = n2 ? { ...n2, async: true } : { async: true }, a2 = t2._zod.run({ value: r2, issues: [] }, i2);
    return a2 instanceof Promise && (a2 = await a2), a2.issues.length ? c(e2, a2.issues, i2) : { success: true, data: a2.value };
  }, r.safeParseAsync = (0, r._safeParseAsync)(u.$ZodRealError);
  let d = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), f = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
  r.validate = (e2, t2, r2) => {
    let n2 = e2._zod.bag.validator;
    if (void 0 !== n2) {
      if (n2(t2) !== d) return true;
      if (true === n2.definite && void 0 === r2) return false;
    }
    var i2 = e2, a2 = t2, u2 = r2;
    let l2, s2 = u2 ? { ...u2, async: false, abortEarly: true } : { async: false, abortEarly: true }, c2 = i2._zod.bag.fallbackRun;
    if (c2 ? (s2[f] = true, l2 = c2({ value: a2, issues: [] }, s2)) : l2 = i2._zod.run({ value: a2, issues: [] }, s2), l2 instanceof Promise) throw new o.$ZodAsyncError();
    return 0 === l2.issues.length;
  }, r.validateAsync = async (e2, t2, r2) => {
    let n2 = r2 ? { ...r2, async: true, abortEarly: true } : { async: true, abortEarly: true }, i2 = e2._zod.run({ value: t2, issues: [] }, n2);
    return i2 instanceof Promise && (i2 = await i2), 0 === i2.issues.length;
  }, r._encode = (e2) => {
    let t2 = (0, r._parse)(e2), n2 = (e3, r2, i2, a2) => t2(e3, r2, i2 ? { ...i2, direction: "backward" } : { direction: "backward" }, s(n2, a2));
    return n2;
  }, r.encode = (0, r._encode)(u.$ZodRealError), r._decode = (e2) => {
    let t2 = (0, r._parse)(e2), n2 = (e3, r2, i2, a2) => t2(e3, r2, i2, s(n2, a2));
    return n2;
  }, r.decode = (0, r._decode)(u.$ZodRealError), r._encodeAsync = (e2) => {
    let t2 = (0, r._parseAsync)(e2), n2 = async (e3, r2, i2, a2) => {
      let o2 = i2 ? { ...i2, direction: "backward" } : { direction: "backward" };
      return await t2(e3, r2, o2, s(n2, a2));
    };
    return n2;
  }, r.encodeAsync = (0, r._encodeAsync)(u.$ZodRealError), r._decodeAsync = (e2) => {
    let t2 = (0, r._parseAsync)(e2), n2 = async (e3, r2, i2, a2) => await t2(e3, r2, i2, s(n2, a2));
    return n2;
  }, r.decodeAsync = (0, r._decodeAsync)(u.$ZodRealError), r._safeEncode = (e2) => (t2, n2, i2) => {
    let a2 = i2 ? { ...i2, direction: "backward" } : { direction: "backward" };
    return (0, r._safeParse)(e2)(t2, n2, a2);
  }, r.safeEncode = (0, r._safeEncode)(u.$ZodRealError), r._safeDecode = (e2) => (t2, n2, i2) => (0, r._safeParse)(e2)(t2, n2, i2), r.safeDecode = (0, r._safeDecode)(u.$ZodRealError), r._safeEncodeAsync = (e2) => async (t2, n2, i2) => {
    let a2 = i2 ? { ...i2, direction: "backward" } : { direction: "backward" };
    return (0, r._safeParseAsync)(e2)(t2, n2, a2);
  }, r.safeEncodeAsync = (0, r._safeEncodeAsync)(u.$ZodRealError), r._safeDecodeAsync = (e2) => async (t2, n2, i2) => (0, r._safeParseAsync)(e2)(t2, n2, i2), r.safeDecodeAsync = (0, r._safeDecodeAsync)(u.$ZodRealError);
  for (var m = Object.getOwnPropertyNames(r), p = 0; p < m.length; p++) {
    var v, g = Object.getOwnPropertyDescriptor(r, m[p]);
    if (g && g.get && g.configurable) {
      try {
        v = g.get();
      } catch (e2) {
        continue;
      }
      void 0 !== v && Object.defineProperty(r, m[p], { value: v, writable: false, enumerable: g.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 34738, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.sha1_base64 = r.sha1_hex = r.md5_base64url = r.md5_base64 = r.md5_hex = r.hex = r.uppercase = r.lowercase = r.undefined = r.null = r.boolean = r.number = r.integer = r.bigint = r.string = r.anyString = r.date = r.iban = r.currencyCode = r.creditCard = r.e164 = r.httpProtocol = r.domain = r.hostname = r.base64url = r.base64 = r.cidrv6 = r.cidrv4 = r.mac = r.ipv6 = r.ipv4 = r.browserEmail = r.idnEmail = r.unicodeEmail = r.rfc5322Email = r.html5Email = r.email = r.uuid7 = r.uuid6 = r.uuid4 = r.uuid = r.guid = r.extendedDuration = r.duration = r.nanoid = r.ksuid = r.xid = r.ulid = r.cuid2 = r.cuid = void 0, r.sha512_base64url = r.sha512_base64 = r.sha512_hex = r.sha384_base64url = r.sha384_base64 = r.sha384_hex = r.sha256_base64url = r.sha256_base64 = r.sha256_hex = r.sha1_base64url = void 0, r.nanoidOfLength = function(e2) {
    return RegExp(`^[a-zA-Z0-9_-]{${e2}}$`);
  }, r.emoji = function() {
    return RegExp("^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$", "u");
  }, r.time = function(e2) {
    return RegExp(`^${l(e2)}$`);
  }, r.datetime = function(e2) {
    let t2 = ["Z"];
    e2.offset && t2.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
    let r2 = `${l({ precision: e2.precision, seconds: true })}(?:${t2.join("|")})`, n2 = e2.local ? `${r2}|${l({ precision: e2.precision })}` : r2;
    return RegExp(`^${u}T(?:${n2})$`);
  };
  let o = a(e.r(77331));
  r.cuid = /^[cC][0-9a-z]{6,}$/, r.cuid2 = /^[0-9a-z]+$/, r.ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, r.xid = /^[0-9a-vA-V]{20}$/, r.ksuid = /^[A-Za-z0-9]{27}$/, r.nanoid = /^[a-zA-Z0-9_-]{21}$/, r.duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, r.extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, r.guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, r.uuid = (e2) => e2 ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, r.uuid4 = (0, r.uuid)(4), r.uuid6 = (0, r.uuid)(6), r.uuid7 = (0, r.uuid)(7), r.email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, r.html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, r.rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, r.unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u, r.idnEmail = r.unicodeEmail, r.browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, r.ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, r.ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, r.mac = (e2) => {
    let t2 = o.escapeRegex(e2 ?? ":");
    return RegExp(`^(?:[0-9A-F]{2}${t2}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t2}){5}[0-9a-f]{2}$`);
  }, r.cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, r.cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, r.base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, r.base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, r.hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, r.domain = /^(?=.{1,253}$)([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/, r.httpProtocol = /^https?$/, r.e164 = /^\+[1-9]\d{6,14}$/, r.creditCard = /^\d(?:[ -]?\d){11,18}$/, r.currencyCode = /^(?:AED|AFN|ALL|AMD|AOA|ARS|AUD|AWG|AZN|BAM|BBD|BDT|BHD|BIF|BMD|BND|BOB|BOV|BRL|BSD|BTN|BWP|BYN|BZD|CAD|CDF|CHE|CHF|CHW|CLF|CLP|CNY|COP|COU|CRC|CUP|CVE|CZK|DJF|DKK|DOP|DZD|EGP|ERN|ETB|EUR|FJD|FKP|GBP|GEL|GHS|GIP|GMD|GNF|GTQ|GYD|HKD|HNL|HTG|HUF|IDR|ILS|INR|IQD|IRR|ISK|JMD|JOD|JPY|KES|KGS|KHR|KMF|KPW|KRW|KWD|KYD|KZT|LAK|LBP|LKR|LRD|LSL|LYD|MAD|MDL|MGA|MKD|MMK|MNT|MOP|MRU|MUR|MVR|MWK|MXN|MXV|MYR|MZN|NAD|NGN|NIO|NOK|NPR|NZD|OMR|PAB|PEN|PGK|PHP|PKR|PLN|PYG|QAR|RON|RSD|RUB|RWF|SAR|SBD|SCR|SDG|SEK|SGD|SHP|SLE|SOS|SRD|SSP|STN|SVC|SYP|SZL|THB|TJS|TMT|TND|TOP|TRY|TTD|TWD|TZS|UAH|UGX|USD|USN|UYI|UYU|UYW|UZS|VED|VES|VND|VUV|WST|XAD|XAF|XAG|XAU|XBA|XBB|XBC|XBD|XCD|XCG|XDR|XOF|XPD|XPF|XPT|XSU|XTS|XUA|XXX|YER|ZAR|ZMW|ZWG)$/, r.iban = /^[A-Z]{2}(?!00|01|99)\d{2}[A-Z0-9]{11,30}$/;
  let u = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
  function l(e2) {
    let t2 = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e2.precision ? -1 === e2.precision ? `${t2}` : 0 === e2.precision ? `${t2}:[0-5]\\d` : `${t2}:[0-5]\\d\\.\\d{${e2.precision}}` : e2.seconds ? `${t2}:[0-5]\\d(?:\\.\\d+)?` : `${t2}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  }
  function s(e2, t2) {
    return RegExp(`^[A-Za-z0-9+/]{${e2}}${t2}$`);
  }
  function c(e2) {
    return RegExp(`^[A-Za-z0-9_-]{${e2}}$`);
  }
  r.date = RegExp(`^${u}$`), r.anyString = /^[\s\S]{0,}$/, r.string = (e2) => {
    let t2 = e2 ? `[\\s\\S]{${e2?.minimum ?? 0},${e2?.maximum ?? ""}}` : "[\\s\\S]*";
    return RegExp(`^${t2}$`);
  }, r.bigint = /^-?\d+n?$/, r.integer = /^-?\d+$/, r.number = /^-?\d+(?:\.\d+)?$/, r.boolean = /^(?:true|false)$/i, r.null = /^null$/i, r.undefined = /^undefined$/i, r.lowercase = /^[^A-Z]*$/, r.uppercase = /^[^a-z]*$/, r.hex = /^[0-9a-fA-F]*$/, r.md5_hex = /^[0-9a-fA-F]{32}$/, r.md5_base64 = s(22, "=="), r.md5_base64url = c(22), r.sha1_hex = /^[0-9a-fA-F]{40}$/, r.sha1_base64 = s(27, "="), r.sha1_base64url = c(27), r.sha256_hex = /^[0-9a-fA-F]{64}$/, r.sha256_base64 = s(43, "="), r.sha256_base64url = c(43), r.sha384_hex = /^[0-9a-fA-F]{96}$/, r.sha384_base64 = s(64, ""), r.sha384_base64url = c(64), r.sha512_hex = /^[0-9a-fA-F]{128}$/, r.sha512_base64 = s(86, "=="), r.sha512_base64url = c(86);
  for (var d = Object.getOwnPropertyNames(r), f = 0; f < d.length; f++) {
    var m, p = Object.getOwnPropertyDescriptor(r, d[f]);
    if (p && p.get && p.configurable) {
      try {
        m = p.get();
      } catch (e2) {
        continue;
      }
      void 0 !== m && Object.defineProperty(r, d[f], { value: m, writable: false, enumerable: p.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 774804, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.globalRegistry = r.$ZodRegistry = r.$input = r.$output = void 0, r.registry = i, r.$output = /* @__PURE__ */ Symbol("ZodOutput"), r.$input = /* @__PURE__ */ Symbol("ZodInput");
  class n {
    constructor() {
      this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
    }
    add(e2, ...t2) {
      let r2 = t2[0];
      return this._map.set(e2, r2), r2 && "object" == typeof r2 && "id" in r2 && this._idmap.set(r2.id, e2), this;
    }
    clear() {
      return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
    }
    remove(e2) {
      let t2 = this._map.get(e2);
      return t2 && "object" == typeof t2 && "id" in t2 && this._idmap.delete(t2.id), this._map.delete(e2), this;
    }
    get(e2) {
      let t2 = e2._zod.parent;
      if (t2) {
        let r2 = { ...this.get(t2) ?? {} };
        delete r2.id;
        let n2 = { ...r2, ...this._map.get(e2) };
        return Object.keys(n2).length ? n2 : void 0;
      }
      return this._map.get(e2);
    }
    has(e2) {
      return this._map.has(e2);
    }
  }
  function i() {
    return new n();
  }
  r.$ZodRegistry = n, (u = globalThis).__zod_globalRegistry ?? (u.__zod_globalRegistry = i()), r.globalRegistry = globalThis.__zod_globalRegistry;
  for (var a = Object.getOwnPropertyNames(r), o = 0; o < a.length; o++) {
    var u, l, s = Object.getOwnPropertyDescriptor(r, a[o]);
    if (s && s.get && s.configurable) {
      try {
        l = s.get();
      } catch (e2) {
        continue;
      }
      void 0 !== l && Object.defineProperty(r, a[o], { value: l, writable: false, enumerable: s.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 559581, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.$ZodObject = r.$ZodArray = r.$ZodDate = r.$ZodVoid = r.$ZodNever = r.$ZodUnknown = r.$ZodAny = r.$ZodNull = r.$ZodUndefined = r.$ZodSymbol = r.$ZodBigIntFormat = r.$ZodBigInt = r.$ZodBoolean = r.$ZodNumberFormat = r.$ZodNumber = r.$ZodCustomStringFormat = r.$ZodJWT = r.$ZodIBAN = r.$ZodCreditCard = r.$ZodE164 = r.$ZodBase64URL = r.base64urlCharset = r.$ZodBase64 = r.base64Charset = r.$ZodCIDRv6 = r.$ZodCIDRv4 = r.$ZodMAC = r.$ZodIPv6 = r.$ZodIPv4 = r.$ZodISODuration = r.$ZodISOTime = r.$ZodISODate = r.$ZodISODateTime = r.$ZodKSUID = r.$ZodXID = r.$ZodULID = r.$ZodCUID2 = r.$ZodCUID = r.$ZodNanoID = r.$ZodEmoji = r.$ZodURL = r.URL_UNPARSEABLE = r.URL_BAD_FORMAT = r.$ZodEmail = r.$ZodUUID = r.$ZodGUID = r.$ZodStringFormat = r.$ZodString = r.clone = r.$ZodType = void 0, r.$ZodCustom = r.$ZodLazy = r.$ZodPromise = r.$ZodFunction = r.$ZodTemplateLiteral = r.$ZodReadonly = r.$ZodPreprocess = r.$ZodCodec = r.$ZodPipe = r.$ZodNaN = r.$ZodCatch = r.$ZodSuccess = r.$ZodNonOptional = r.$ZodPrefault = r.$ZodDefault = r.$ZodNullable = r.$ZodExactOptional = r.$ZodOptional = r.$ZodTransform = r.$ZodFile = r.$ZodLiteral = r.$ZodEnum = r.$ZodSet = r.$ZodMap = r.$ZodRecord = r.$ZodTuple = r.$ZodIntersection = r.$ZodDiscriminatedUnion = r.$ZodXor = r.$ZodUnion = r.$ZodObjectJIT = void 0, r.standardProps = v, r.canParseURL = b, r.validateURL = y, r.parseURLObject = h, r.stripTabAndNewline = $, r.urlHostnameOk = x, r.urlProtocolOk = O, r.isValidIPv6 = k, r.isValidCIDRv6 = I, r.isValidBase64 = j, r.isValidBase64URL = P, r.isValidCreditCard = z, r.isValidIBAN = Z, r.isValidJWT = D, r.getDiscriminatedOption = function(e2, t2) {
    let r2 = e2._zod, n2 = r2.bag.optionsMap;
    n2 || (n2 = F(r2.def), r2.bag.optionsMap = n2);
    let i2 = n2.get(t2);
    if (null === i2) throw Error(`Ambiguous discriminator value "${String(t2)}"`);
    return i2;
  }, r.mergeValues = J;
  let o = a(e.r(234852)), u = a(e.r(62458)), l = e.r(538699), s = e.r(353808), c = a(e.r(34738)), d = a(e.r(77331)), f = e.r(763066);
  r.$ZodType = u.$constructor("$ZodType", (e2, t2) => {
    var r2;
    e2 ?? (e2 = {}), e2._zod.def = t2, e2._zod.bag = e2._zod.bag || {}, e2._zod.version = f.version;
    let n2 = e2._zod.def.checks, i2 = e2._zod.traits.has("$ZodCheck") ? [e2, ...n2 ?? []] : n2?.length ? [...n2] : [];
    for (let t3 of i2) for (let r3 of t3._zod.onattach) r3(e2);
    if (0 === i2.length) (r2 = e2._zod).deferred ?? (r2.deferred = []), e2._zod.deferred?.push(() => {
      e2._zod.run = e2._zod.parse;
    });
    else {
      let t3 = (t4, r4, n3) => {
        let i3;
        if (t4.memo) return t4;
        let a2 = d.aborted(t4);
        for (let o2 of r4) {
          if (o2._zod.def.when) {
            if (d.explicitlyAborted(t4) || !o2._zod.def.when(t4)) continue;
          } else if (a2) continue;
          let r5 = t4.issues.length, l2 = o2._zod.check(t4);
          if (l2 instanceof Promise && n3?.async === false) throw new u.$ZodAsyncError();
          if (i3 || l2 instanceof Promise) i3 = (i3 ?? Promise.resolve()).then(async () => {
            await l2, t4.issues.length !== r5 && (d.attachSchema(t4.issues, r5, e2), a2 || (a2 = d.aborted(t4, r5)));
          });
          else {
            if (t4.issues.length === r5) continue;
            d.attachSchema(t4.issues, r5, e2), a2 || (a2 = d.aborted(t4, r5));
          }
        }
        return i3 ? i3.then(() => t4) : t4;
      }, r3 = (r4, n3, a2) => {
        if (d.aborted(r4)) return r4.aborted = true, r4;
        let o2 = t3(n3, i2, a2);
        if (o2 instanceof Promise) {
          if (false === a2.async) throw new u.$ZodAsyncError();
          return o2.then((t4) => e2._zod.parse(t4, a2));
        }
        return e2._zod.parse(o2, a2);
      };
      e2._zod.run = (n3, a2) => {
        if (a2.skipChecks) return e2._zod.parse(n3, a2);
        if ("backward" === a2.direction) {
          let t4 = e2._zod.parse({ value: n3.value, issues: [] }, { ...a2, skipChecks: true });
          return t4 instanceof Promise ? t4.then((e3) => r3(e3, n3, a2)) : r3(t4, n3, a2);
        }
        let o2 = e2._zod.parse(n3, a2);
        if (o2 instanceof Promise) {
          if (false === a2.async) throw new u.$ZodAsyncError();
          return o2.then((e3) => t3(e3, i2, a2));
        }
        return t3(o2, i2, a2);
      };
    }
  }, { get "~standard"() {
    return d.hide(this, "~standard", v(this));
  }, set "~standard"(e2) {
    d.own(this, "~standard", e2);
  } });
  let m = (e2, t2) => e2.issues.length ? { issues: e2.issues.map((e3) => d.finalizeIssue(e3, t2, u.config())) } : { value: e2.value };
  async function p(e2, t2) {
    let r2 = { async: true };
    return m(await e2._zod.run({ value: t2, issues: [] }, r2), r2);
  }
  function v(e2) {
    return { validate: (t2) => {
      let r2 = { async: false };
      try {
        let n2 = e2._zod.run({ value: t2, issues: [] }, r2);
        if (!(n2 instanceof Promise)) return m(n2, r2);
      } catch (e3) {
      }
      return p(e2, t2);
    }, vendor: "zod", version: 1 };
  }
  var g = e.r(77331);
  function b(e2) {
    try {
      if ("u" > typeof URL && "function" == typeof URL.canParse) return URL.canParse(e2);
      return new URL(e2), true;
    } catch {
      return false;
    }
  }
  function y(e2, t2) {
    return "normalize" in t2 || "hostname" in t2 || "protocol" in t2 ? h(e2, t2) : b(e2) || r.URL_UNPARSEABLE;
  }
  function h(e2, t2) {
    if (!t2.normalize && t2.protocol?.source === c.httpProtocol.source && !/^https?:\/\//i.test(e2)) return r.URL_BAD_FORMAT;
    try {
      if ("u" > typeof URL) {
        let t3 = URL;
        if ("function" == typeof t3.parse) return t3.parse(e2) ?? r.URL_UNPARSEABLE;
      }
      return new URL(e2);
    } catch {
      return r.URL_UNPARSEABLE;
    }
  }
  Object.defineProperty(r, "clone", { enumerable: true, get: function() {
    return g.clone;
  } }), r.$ZodString = u.$constructor("$ZodString", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = t2.pattern ?? c.anyString, e2._zod.parse = (r2, n2) => {
      if (t2.coerce) try {
        r2.value = String(r2.value);
      } catch (e3) {
      }
      return "string" == typeof r2.value || r2.issues.push({ expected: "string", code: "invalid_type", input: r2.value, inst: e2 }), r2;
    };
  }), r.$ZodStringFormat = u.$constructor("$ZodStringFormat", (e2, t2) => {
    o.$ZodCheckStringFormat.init(e2, t2), r.$ZodString.init(e2, t2);
  }), r.$ZodGUID = u.$constructor("$ZodGUID", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.guid), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodUUID = u.$constructor("$ZodUUID", (e2, t2) => {
    if (t2.version) {
      let e3 = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[t2.version];
      if (void 0 === e3) throw Error(`Invalid UUID version: "${t2.version}"`);
      t2.pattern ?? (t2.pattern = c.uuid(e3));
    } else t2.pattern ?? (t2.pattern = c.uuid());
    r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodEmail = u.$constructor("$ZodEmail", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.email), r.$ZodStringFormat.init(e2, t2);
  }), r.URL_BAD_FORMAT = 1, r.URL_UNPARSEABLE = 2;
  let _ = /[\t\n\r]/g;
  function $(e2) {
    return e2.replace(_, "");
  }
  function x(e2, t2) {
    return t2.lastIndex = 0, t2.test(e2.hostname);
  }
  function O(e2, t2) {
    return t2.lastIndex = 0, t2.test(e2.protocol.endsWith(":") ? e2.protocol.slice(0, -1) : e2.protocol);
  }
  r.$ZodURL = u.$constructor("$ZodURL", (e2, t2) => {
    r.$ZodStringFormat.init(e2, t2), e2._zod.check = (n2) => {
      try {
        let i2 = n2.value.trim(), a2 = y(i2, t2);
        if (a2 === r.URL_BAD_FORMAT) return void n2.issues.push({ code: "invalid_format", format: "url", note: "Invalid URL format", input: n2.value, inst: e2, continue: !t2.abort });
        if (a2 === r.URL_UNPARSEABLE) return void n2.issues.push({ code: "invalid_format", format: "url", input: n2.value, inst: e2, continue: !t2.abort });
        if (true === a2) {
          n2.value = $(i2);
          return;
        }
        t2.hostname && !x(a2, t2.hostname) && n2.issues.push({ code: "invalid_format", format: "url", note: "Invalid hostname", pattern: t2.hostname.source, input: n2.value, inst: e2, continue: !t2.abort }), t2.protocol && !O(a2, t2.protocol) && n2.issues.push({ code: "invalid_format", format: "url", note: "Invalid protocol", pattern: t2.protocol.source, input: n2.value, inst: e2, continue: !t2.abort }), n2.value = t2.normalize ? a2.href : $(i2);
        return;
      } catch (r2) {
        n2.issues.push({ code: "invalid_format", format: "url", input: n2.value, inst: e2, continue: !t2.abort });
      }
    };
  }), r.$ZodEmoji = u.$constructor("$ZodEmoji", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.emoji()), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodNanoID = u.$constructor("$ZodNanoID", (e2, t2) => {
    if (void 0 !== t2.length && (!Number.isInteger(t2.length) || t2.length < 1)) throw Error(`Invalid nanoid length: ${t2.length}`);
    t2.pattern ?? (t2.pattern = void 0 === t2.length ? c.nanoid : c.nanoidOfLength(t2.length)), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodCUID = u.$constructor("$ZodCUID", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.cuid), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodCUID2 = u.$constructor("$ZodCUID2", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.cuid2), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodULID = u.$constructor("$ZodULID", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.ulid), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodXID = u.$constructor("$ZodXID", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.xid), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodKSUID = u.$constructor("$ZodKSUID", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.ksuid), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodISODateTime = u.$constructor("$ZodISODateTime", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.datetime(t2)), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodISODate = u.$constructor("$ZodISODate", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.date), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodISOTime = u.$constructor("$ZodISOTime", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.time(t2)), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodISODuration = u.$constructor("$ZodISODuration", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.duration), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodIPv4 = u.$constructor("$ZodIPv4", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.ipv4), r.$ZodStringFormat.init(e2, t2);
  });
  let w = /^[0-9a-fA-F:.]+$/;
  function k(e2) {
    return !!w.test(e2) && b(`http://[${e2}]`);
  }
  function I(e2) {
    let t2 = e2.split("/");
    if (2 !== t2.length) return false;
    let [r2, n2] = t2;
    if (!n2) return false;
    let i2 = Number(n2);
    return `${i2}` === n2 && !(i2 < 0) && !(i2 > 128) && k(r2);
  }
  function j(e2) {
    if ("" === e2) return true;
    if (/\s/.test(e2) || e2.length % 4 != 0) return false;
    try {
      return atob(e2), true;
    } catch {
      return false;
    }
  }
  function P(e2) {
    if (!r.base64urlCharset.test(e2)) return false;
    let t2 = e2.replace(/[-_]/g, (e3) => "-" === e3 ? "+" : "/");
    return j(t2.padEnd(4 * Math.ceil(t2.length / 4), "="));
  }
  r.$ZodIPv6 = u.$constructor("$ZodIPv6", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.ipv6), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      k(r2.value) || r2.issues.push({ code: "invalid_format", format: "ipv6", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodMAC = u.$constructor("$ZodMAC", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.mac(t2.delimiter)), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodCIDRv4 = u.$constructor("$ZodCIDRv4", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.cidrv4), r.$ZodStringFormat.init(e2, t2);
  }), r.$ZodCIDRv6 = u.$constructor("$ZodCIDRv6", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.cidrv6), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      I(r2.value) || r2.issues.push({ code: "invalid_format", format: "cidrv6", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/, r.$ZodBase64 = u.$constructor("$ZodBase64", (e2, t2) => {
    t2.pattern ?? (t2.pattern = r.base64Charset), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      j(r2.value) || r2.issues.push({ code: "invalid_format", format: "base64", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.base64urlCharset = /^[A-Za-z0-9_-]*$/, r.$ZodBase64URL = u.$constructor("$ZodBase64URL", (e2, t2) => {
    t2.pattern ?? (t2.pattern = r.base64urlCharset), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      P(r2.value) || r2.issues.push({ code: "invalid_format", format: "base64url", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodE164 = u.$constructor("$ZodE164", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.e164), r.$ZodStringFormat.init(e2, t2);
  });
  let S = /[- ]/g;
  function z(e2) {
    return !!c.creditCard.test(e2) && (function(e3) {
      let t2 = e3.length, r2 = 1, n2 = 0;
      for (; t2; ) {
        let i2 = e3.charCodeAt(--t2) - 48;
        r2 ^= 1, n2 += r2 ? [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][i2] : i2;
      }
      return n2 % 10 == 0;
    })(e2.replace(S, ""));
  }
  function Z(e2) {
    return !!c.iban.test(e2) && (function(e3) {
      let t2 = 0, r2 = e3.length;
      for (let n2 = 4; n2 < r2; n2++) {
        let r3 = e3.charCodeAt(n2);
        t2 = (r3 >= 65 ? 100 * t2 + (r3 - 55) : 10 * t2 + (r3 - 48)) % 97;
      }
      for (let r3 = 0; r3 < 4; r3++) {
        let n2 = e3.charCodeAt(r3);
        t2 = (n2 >= 65 ? 100 * t2 + (n2 - 55) : 10 * t2 + (n2 - 48)) % 97;
      }
      return 1 === t2;
    })(e2);
  }
  function D(e2, t2 = null) {
    try {
      let r2 = e2.split(".");
      if (3 !== r2.length) return false;
      let [n2] = r2;
      if (!n2) return false;
      let i2 = JSON.parse(atob(n2));
      if ("typ" in i2 && i2?.typ !== "JWT" || !i2.alg || t2 && (!("alg" in i2) || i2.alg !== t2)) return false;
      return true;
    } catch {
      return false;
    }
  }
  function N(e2, t2) {
    let r2 = d.sizeCaps(e2._zod.def.checks);
    if (!r2.length) return;
    let n2 = Math.min(...r2.map((e3) => e3[0])), i2 = e2._zod.parse;
    e2._zod.parse = (r3, a2) => {
      let o2 = t2(r3.value);
      if (o2 > n2 && !a2?.skipChecks && a2?.direction !== "backward") {
        for (let [t3, n3] of d.sizeCaps(e2._zod.def.checks)) if (o2 > t3 && n3._zod.def.when(r3)) {
          let t4 = r3.issues.length;
          return n3._zod.check(r3), r3.issues[t4].continue = false, d.attachSchema(r3.issues, t4, e2), r3;
        }
      }
      return i2(r3, a2);
    };
  }
  r.$ZodCreditCard = u.$constructor("$ZodCreditCard", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.creditCard), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      z(r2.value) || r2.issues.push({ code: "invalid_format", format: "credit_card", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodIBAN = u.$constructor("$ZodIBAN", (e2, t2) => {
    t2.pattern ?? (t2.pattern = c.iban), r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      Z(r2.value) || r2.issues.push({ code: "invalid_format", format: "iban", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodJWT = u.$constructor("$ZodJWT", (e2, t2) => {
    r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      D(r2.value, t2.alg) || r2.issues.push({ code: "invalid_format", format: "jwt", input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodCustomStringFormat = u.$constructor("$ZodCustomStringFormat", (e2, t2) => {
    r.$ZodStringFormat.init(e2, t2), e2._zod.check = (r2) => {
      t2.fn(r2.value) || r2.issues.push({ code: "invalid_format", format: t2.format, input: r2.value, inst: e2, continue: !t2.abort });
    };
  }), r.$ZodNumber = u.$constructor("$ZodNumber", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = c.number, e2._zod.parse = (r2, n2) => {
      if (t2.coerce) try {
        r2.value = Number(r2.value);
      } catch (e3) {
      }
      let i2 = r2.value;
      if ("number" == typeof i2 && !Number.isNaN(i2) && Number.isFinite(i2)) return r2;
      let a2 = "number" == typeof i2 ? Number.isNaN(i2) ? "NaN" : Number.isFinite(i2) ? void 0 : String(i2) : void 0;
      return r2.issues.push({ expected: "number", code: "invalid_type", input: i2, inst: e2, ...a2 ? { received: a2 } : {} }), r2;
    };
  }), r.$ZodNumberFormat = u.$constructor("$ZodNumberFormat", (e2, t2) => {
    o.$ZodCheckNumberFormat.init(e2, t2), r.$ZodNumber.init(e2, t2);
  }), r.$ZodBoolean = u.$constructor("$ZodBoolean", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = c.boolean, e2._zod.parse = (r2, n2) => {
      if (t2.coerce) try {
        r2.value = !!r2.value;
      } catch (e3) {
      }
      let i2 = r2.value;
      return "boolean" == typeof i2 || r2.issues.push({ expected: "boolean", code: "invalid_type", input: i2, inst: e2 }), r2;
    };
  }), r.$ZodBigInt = u.$constructor("$ZodBigInt", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = c.bigint, e2._zod.parse = (r2, n2) => {
      if (t2.coerce) try {
        r2.value = BigInt(r2.value);
      } catch (e3) {
      }
      return "bigint" == typeof r2.value || r2.issues.push({ expected: "bigint", code: "invalid_type", input: r2.value, inst: e2 }), r2;
    };
  }), r.$ZodBigIntFormat = u.$constructor("$ZodBigIntFormat", (e2, t2) => {
    o.$ZodCheckBigIntFormat.init(e2, t2), r.$ZodBigInt.init(e2, t2);
  }), r.$ZodSymbol = u.$constructor("$ZodSymbol", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (t3, r2) => {
      let n2 = t3.value;
      return "symbol" == typeof n2 || t3.issues.push({ expected: "symbol", code: "invalid_type", input: n2, inst: e2 }), t3;
    };
  }), r.$ZodUndefined = u.$constructor("$ZodUndefined", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = c.undefined, e2._zod.values = /* @__PURE__ */ new Set([void 0]), e2._zod.parse = (t3, r2) => {
      let n2 = t3.value;
      return void 0 === n2 || t3.issues.push({ expected: "undefined", code: "invalid_type", input: n2, inst: e2 }), t3;
    };
  }), r.$ZodNull = u.$constructor("$ZodNull", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.pattern = c.null, e2._zod.values = /* @__PURE__ */ new Set([null]), e2._zod.parse = (t3, r2) => {
      let n2 = t3.value;
      return null === n2 || t3.issues.push({ expected: "null", code: "invalid_type", input: n2, inst: e2 }), t3;
    };
  }), r.$ZodAny = u.$constructor("$ZodAny", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (e3) => e3;
  }), r.$ZodUnknown = u.$constructor("$ZodUnknown", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (e3) => e3;
  }), r.$ZodNever = u.$constructor("$ZodNever", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (t3, r2) => (t3.issues.push({ expected: "never", code: "invalid_type", input: t3.value, inst: e2 }), t3);
  }), r.$ZodVoid = u.$constructor("$ZodVoid", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (t3, r2) => {
      let n2 = t3.value;
      return void 0 === n2 || t3.issues.push({ expected: "void", code: "invalid_type", input: n2, inst: e2 }), t3;
    };
  }), r.$ZodDate = u.$constructor("$ZodDate", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (r2, n2) => {
      if (t2.coerce) try {
        r2.value = new Date(r2.value);
      } catch (e3) {
      }
      let i2 = r2.value, a2 = i2 instanceof Date;
      return a2 && !Number.isNaN(i2.getTime()) || r2.issues.push({ expected: "date", code: "invalid_type", input: i2, ...a2 ? { received: "Invalid Date" } : {}, inst: e2 }), r2;
    };
  });
  let U = (e2) => Array.isArray(e2) ? e2.length : -1, A = (e2) => e2 instanceof Map ? e2.size : -1, M = (e2) => e2 instanceof Set ? e2.size : -1;
  function T(e2, t2, r2) {
    e2.issues.length && t2.issues.push(...d.prefixIssues(r2, e2.issues)), t2.value[r2] = e2.value;
  }
  function E(e2, t2, r2, n2, i2, a2) {
    let o2 = r2 in n2, u2 = "optional" === a2;
    if (o2 || !u2 || "optional" !== i2) {
      if (e2.issues.length) {
        if (void 0 !== i2 && u2 && !o2) return;
        t2.issues.push(...d.prefixIssues(r2, e2.issues));
      }
      if (!o2 && void 0 === i2) {
        e2.issues.length || t2.issues.push({ code: "invalid_type", expected: "nonoptional", input: void 0, path: [r2] });
        return;
      }
      void 0 === e2.value ? (o2 || "defaulted" === i2 && !u2) && (t2.value[r2] = void 0) : t2.value[r2] = e2.value;
    }
  }
  r.$ZodArray = u.$constructor("$ZodArray", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = u.globalConfig.memoizer;
    n2?.attach(e2), e2._zod.parse = (r2, i2) => {
      let a2 = r2.value;
      if (!Array.isArray(a2)) return r2.issues.push({ expected: "array", code: "invalid_type", input: a2, inst: e2 }), r2;
      r2.value = n2 ? n2.alloc(e2, r2, Array(a2.length), i2) : Array(a2.length);
      let o2 = [], u2 = i2?.abortEarly;
      for (let e3 = 0; e3 < a2.length; e3++) {
        let n3 = a2[e3], l2 = t2.element._zod.run({ value: n3, issues: [] }, i2);
        if (l2 instanceof Promise) o2.push(l2.then((t3) => T(t3, r2, e3)));
        else if (T(l2, r2, e3), u2 && 0 !== l2.issues.length && d.aborted(l2)) break;
      }
      return o2.length ? Promise.all(o2).then(() => r2) : r2;
    }, N(e2, U);
  });
  let C = [];
  function L(e2) {
    let t2 = Object.keys(e2.shape), r2 = Object.getOwnPropertySymbols(e2.shape), n2 = r2.length ? r2 : C, i2 = n2.length ? [...t2, ...n2] : t2;
    for (let t3 of i2) if (!e2.shape?.[t3]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t3)}": expected a Zod schema`);
    let a2 = d.optionalKeys(e2.shape);
    return { ...e2, allKeys: i2, symbolKeys: n2, keySet: new Set(t2), numKeys: t2.length, optionalKeys: new Set(a2) };
  }
  function V(e2, t2, r2, n2, i2, a2, o2) {
    let u2 = [], l2 = i2.keySet, s2 = i2.catchall._zod, c2 = s2.def.type, f2 = s2.optin, m2 = s2.optout, p2 = 0;
    for (let i3 in t2) {
      if (o2 && r2.issues.length !== p2) {
        if (d.aborted(r2, p2)) break;
        p2 = r2.issues.length;
      }
      if (l2.has(i3)) continue;
      if ("__proto__" === i3) {
        "never" === c2 && u2.push(i3);
        continue;
      }
      if ("never" === c2) {
        u2.push(i3);
        continue;
      }
      let a3 = s2.run({ value: t2[i3], issues: [] }, n2);
      a3 instanceof Promise ? e2.push(a3.then((e3) => E(e3, r2, i3, t2, f2, m2))) : E(a3, r2, i3, t2, f2, m2);
    }
    return (u2.length && r2.issues.push({ code: "unrecognized_keys", keys: u2, input: t2, inst: a2, continue: true }), e2.length) ? Promise.all(e2).then(() => r2) : r2;
  }
  function R(e2, t2, r2, n2) {
    for (let r3 of e2) if (0 === r3.issues.length) return t2.value = r3.value, t2;
    let i2 = e2.filter((e3) => !d.aborted(e3));
    return 1 === i2.length ? (t2.value = i2[0].value, i2[0]) : (t2.issues.push({ code: "invalid_union", input: t2.value, inst: r2, errors: e2.map((e3) => e3.issues.map((e4) => d.finalizeIssue(e4, n2, u.config()))) }), t2);
  }
  function B(e2, t2, r2, n2) {
    let i2 = [];
    for (let t3 = 0; t3 < e2.length; t3++) 0 === e2[t3].issues.length && i2.push(t3);
    return 1 === i2.length ? t2.value = e2[i2[0]].value : 0 === i2.length ? t2.issues.push({ code: "invalid_union", input: t2.value, inst: r2, errors: e2.map((e3) => e3.issues.map((e4) => d.finalizeIssue(e4, n2, u.config()))) }) : t2.issues.push({ code: "invalid_union", input: t2.value, inst: r2, errors: [], inclusive: false, matches: i2 }), t2;
  }
  function F(e2) {
    let t2 = /* @__PURE__ */ new Map();
    for (let r2 of e2.options) {
      let n2 = r2._zod.propValues?.[e2.discriminator];
      if (!n2 || 0 === n2.size) throw Error(`Invalid discriminated union option at index "${e2.options.indexOf(r2)}"`);
      for (let e3 of n2) if (t2.has(e3)) {
        if (void 0 !== e3) throw Error(`Duplicate discriminator value "${String(e3)}"`);
        t2.set(e3, null);
      } else t2.set(e3, r2);
    }
    return t2;
  }
  function J(e2, t2) {
    if (e2 === t2 || e2 instanceof Date && t2 instanceof Date && +e2 == +t2) return { valid: true, data: e2 };
    if (d.isPlainObject(e2) && d.isPlainObject(t2)) {
      let r2 = Object.keys(t2), n2 = Object.keys(e2).filter((e3) => -1 !== r2.indexOf(e3)), i2 = { ...e2, ...t2 };
      for (let r3 of (Object.prototype.hasOwnProperty.call(i2, "__proto__") && delete i2.__proto__, n2)) {
        if ("__proto__" === r3) continue;
        let n3 = J(e2[r3], t2[r3]);
        if (!n3.valid) return { valid: false, mergeErrorPath: [r3, ...n3.mergeErrorPath] };
        i2[r3] = n3.data;
      }
      return { valid: true, data: i2 };
    }
    if (Array.isArray(e2) && Array.isArray(t2)) {
      if (e2.length !== t2.length) return { valid: false, mergeErrorPath: [] };
      let r2 = [];
      for (let n2 = 0; n2 < e2.length; n2++) {
        let i2 = J(e2[n2], t2[n2]);
        if (!i2.valid) return { valid: false, mergeErrorPath: [n2, ...i2.mergeErrorPath] };
        r2.push(i2.data);
      }
      return { valid: true, data: r2 };
    }
    return { valid: false, mergeErrorPath: [] };
  }
  function K(e2, t2, r2) {
    let n2, i2 = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Map(), o2 = (e3, t3) => {
      let r3;
      if ("unrecognized_keys" !== e3.code || e3.path?.length) if ("invalid_key" !== e3.code || "record" !== e3.origin || e3.path?.length !== 1) return false;
      else {
        let t4 = String(e3.path[0]);
        a2.has(t4) || a2.set(t4, e3), r3 = [t4];
      }
      else n2 ?? (n2 = e3), r3 = e3.keys;
      for (let e4 of r3) i2.has(e4) || i2.set(e4, {}), i2.get(e4)[t3] = true;
      return true;
    };
    for (let r3 of t2.issues) o2(r3, "l") || e2.issues.push(r3);
    for (let t3 of r2.issues) o2(t3, "r") || e2.issues.push(t3);
    let u2 = [...i2].filter(([, e3]) => e3.l && e3.r).map(([e3]) => e3);
    if (u2.length) {
      let t3 = n2 ? u2.filter((e3) => n2.keys.includes(e3)) : [];
      for (let r3 of (t3.length && e2.issues.push({ ...n2, keys: t3 }), u2)) !t3.includes(r3) && a2.has(r3) && e2.issues.push(a2.get(r3));
    }
    let l2 = J(t2.value, r2.value);
    if (!l2.valid) {
      if (d.aborted(e2)) return e2;
      throw Error(`Unmergable intersection. Error path: ${JSON.stringify(l2.mergeErrorPath)}`);
    }
    return e2.value = l2.data, e2;
  }
  function W(e2, t2) {
    for (let r2 = e2.length - 1; r2 >= 0; r2--) if (!("optin" === t2 ? void 0 !== e2[r2]._zod.optin : "optional" === e2[r2]._zod.optout)) return r2 + 1;
    return 0;
  }
  function G(e2, t2, r2) {
    e2.issues.length && t2.issues.push(...d.prefixIssues(r2, e2.issues)), t2.value[r2] = e2.value;
  }
  function X(e2, t2, r2, n2, i2) {
    for (let a2 = 0; a2 < r2.length; a2++) {
      let o2 = e2[a2], u2 = a2 < n2.length;
      if (!u2 && a2 >= i2 && "optional" === r2[a2]._zod.optin) {
        t2.value.length = a2;
        break;
      }
      if (o2.issues.length) {
        if (!u2 && a2 >= i2) {
          t2.value.length = a2;
          break;
        }
        t2.issues.push(...d.prefixIssues(a2, o2.issues));
      }
      t2.value[a2] = o2.value;
    }
    for (let e3 = t2.value.length - 1; e3 >= n2.length; e3--) if ("optional" === r2[e3]._zod.optout && void 0 === t2.value[e3]) t2.value.length = e3;
    else break;
    return t2;
  }
  function q(e2, t2, r2, n2, i2, a2, o2) {
    e2.issues.length && (d.propertyKeyTypes.has(typeof n2) ? r2.issues.push(...d.prefixIssues(n2, e2.issues)) : r2.issues.push({ code: "invalid_key", origin: "map", input: i2, inst: a2, issues: e2.issues.map((e3) => d.finalizeIssue(e3, o2, u.config())) })), t2.issues.length && (d.propertyKeyTypes.has(typeof n2) ? r2.issues.push(...d.prefixIssues(n2, t2.issues)) : r2.issues.push({ origin: "map", code: "invalid_element", input: i2, inst: a2, key: n2, issues: t2.issues.map((e3) => d.finalizeIssue(e3, o2, u.config())) })), r2.value.set(e2.value, t2.value);
  }
  function H(e2, t2) {
    e2.issues.length && t2.issues.push(...e2.issues), t2.value.add(e2.value);
  }
  function Y(e2, t2) {
    return e2.value = t2.issues.length ? void 0 : t2.value, e2;
  }
  function Q(e2, t2) {
    return void 0 === e2.value && (e2.value = t2.defaultValue), e2;
  }
  function ee(e2, t2) {
    return e2.issues.length || void 0 !== e2.value || e2.issues.push({ code: "invalid_type", expected: "nonoptional", input: e2.value, inst: t2 }), e2;
  }
  function et(e2, t2, r2, n2) {
    return t2.issues.length ? e2.value = r2.catchValue({ ...t2, value: e2.value, error: { issues: t2.issues.map((e3) => d.finalizeIssue(e3, n2, u.config())) }, input: e2.value }) : (e2.value = t2.value, t2.memo && (e2.memo = true)), e2;
  }
  function er(e2, t2, r2) {
    return e2.issues.some((e3) => "unrecognized_keys" !== e3.code) ? (e2.aborted = true, e2) : t2._zod.run({ value: e2.value, issues: e2.issues }, r2);
  }
  function en(e2, t2, r2) {
    if (e2.issues.length) return e2.aborted = true, e2;
    if ("forward" === (r2.direction || "forward")) {
      let n2 = t2.transform(e2.value, e2);
      return n2 instanceof Promise ? n2.then((n3) => ei(e2, n3, t2.out, r2)) : ei(e2, n2, t2.out, r2);
    }
    {
      let n2 = t2.reverseTransform(e2.value, e2);
      return n2 instanceof Promise ? n2.then((n3) => ei(e2, n3, t2.in, r2)) : ei(e2, n2, t2.in, r2);
    }
  }
  function ei(e2, t2, r2, n2) {
    return e2.issues.length ? (e2.aborted = true, e2) : r2._zod.run({ value: t2, issues: e2.issues }, n2);
  }
  function ea(e2) {
    return e2.memo || (e2.value = Object.freeze(e2.value)), e2;
  }
  function eo(e2, t2, r2, n2) {
    if (!e2) {
      let e3 = { code: "custom", input: r2, inst: n2, path: [...n2._zod.def.path ?? []], continue: !n2._zod.def.abort };
      n2._zod.def.params && (e3.params = n2._zod.def.params), t2.issues.push(d.issue(e3));
    }
  }
  r.$ZodObject = u.$constructor("$ZodObject", (e2, t2) => {
    let n2;
    r.$ZodType.init(e2, t2);
    let i2 = Object.getOwnPropertyDescriptor(t2, "shape"), a2 = i2?.get ? i2.get.raw : t2.shape ?? {};
    if (a2) {
      let e3 = () => {
        let r2 = { ...a2 };
        return Object.defineProperty(t2, "shape", { value: r2 }), e3.raw = r2, r2;
      };
      e3.raw = a2, Object.defineProperty(t2, "shape", { get: e3 });
    }
    let o2 = d.cached(() => L(t2));
    d.defineLazyInternal(e2, "propValues", (e3) => {
      let t3 = e3.def.shape, r2 = {};
      for (let e4 in t3) {
        let n3 = t3[e4]._zod;
        if (n3.values) {
          for (let t4 of (Object.prototype.hasOwnProperty.call(r2, e4) || d.assignProp(r2, e4, /* @__PURE__ */ new Set()), n3.values)) r2[e4].add(t4);
          void 0 !== n3.optin && r2[e4].add(void 0);
        }
      }
      return r2;
    });
    let l2 = d.isObject, s2 = t2.catchall, c2 = u.globalConfig.memoizer;
    c2?.attach(e2), e2._zod.parse = (t3, r2) => {
      n2 ?? (n2 = o2.value);
      let i3 = t3.value;
      if (!l2(i3)) return t3.issues.push({ expected: "object", code: "invalid_type", input: i3, inst: e2 }), t3;
      t3.value = c2 ? c2.alloc(e2, t3, {}, r2) : {};
      let a3 = [], u2 = n2.shape, f2 = r2?.abortEarly, m2 = t3.issues.length;
      for (let e3 of n2.allKeys) {
        if (f2 && t3.issues.length !== m2) {
          if (d.aborted(t3, m2)) break;
          m2 = t3.issues.length;
        }
        if ("__proto__" === e3) continue;
        let n3 = u2[e3], o3 = n3._zod.optin, l3 = n3._zod.optout, s3 = n3._zod.run({ value: i3[e3], issues: [] }, r2);
        s3 instanceof Promise ? a3.push(s3.then((r3) => E(r3, t3, e3, i3, o3, l3))) : E(s3, t3, e3, i3, o3, l3);
      }
      return s2 ? V(a3, i3, t3, r2, o2.value, e2, true === f2) : a3.length ? Promise.all(a3).then(() => t3) : t3;
    };
  }), r.$ZodObjectJIT = u.$constructor("$ZodObjectJIT", (e2, t2) => {
    let n2, i2;
    r.$ZodObject.init(e2, t2);
    let a2 = e2._zod.parse, o2 = d.cached(() => L(t2)), s2 = u.globalConfig.memoizer, c2 = d.isObject, f2 = !u.globalConfig.jitless, m2 = d.allowsEval, p2 = f2 && m2.value, v2 = t2.catchall;
    e2._zod.parse = (r2, u2) => {
      i2 ?? (i2 = o2.value);
      let m3 = r2.value;
      return c2(m3) ? f2 && p2 && u2?.async === false && true !== u2.jitless ? (n2 || (n2 = ((t3) => {
        let r3 = o2.value, n3 = r3.symbolKeys, i3 = new l.Doc(["payload", "ctx"], { shape: t3, inst: e2, memo: s2, syms: n3 }), a3 = (e3) => `shape[${e3}]._zod.run({ value: input[${e3}], issues: [] }, ctx)`, u3 = (e3, t4) => `
          let ${e3}_ab = false;
          for (let i = 0; i < ${e3}.issues.length; i++) {
            const iss = ${e3}.issues[i];
            iss.path = iss.path ? [${t4}, ...iss.path] : [${t4}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e3}_ab = true;
          }
          if (${e3}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
        i3.write("const input = payload.value;");
        let c3 = /* @__PURE__ */ Object.create(null), f3 = 0;
        for (let e3 of r3.allKeys) c3[e3] = `key_${f3++}`;
        for (let e3 of (i3.write(s2 ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};"), r3.allKeys)) {
          if ("__proto__" === e3) continue;
          let r4 = c3[e3], o3 = "symbol" == typeof e3 ? `syms[${n3.indexOf(e3)}]` : d.esc(e3), l2 = `${o3} in input`, s3 = t3[e3], f4 = s3?._zod?.optin, m4 = void 0 !== f4, p3 = s3?._zod?.optout === "optional";
          if (i3.write(`const ${r4} = ${a3(o3)};`), m4 && p3) {
            let e4 = "optional" === f4 ? `${r4}_present` : `${r4}.value !== undefined || ${r4}_present`;
            i3.write(`
        const ${r4}_present = ${l2};
        if (!${r4}.issues.length || ${r4}_present) {
          if (${r4}.issues.length) {${u3(r4, o3)}
          }

          if (${e4}) {
            newResult[${o3}] = ${r4}.value;
          }
        }

      `);
          } else m4 ? (i3.write(`
        if (${r4}.issues.length) {${u3(r4, o3)}
        }
      `), "defaulted" === f4 ? i3.write(`newResult[${o3}] = ${r4}.value;`) : i3.write(`
        if (${r4}.value !== undefined || ${l2}) {
          newResult[${o3}] = ${r4}.value;
        }
      `)) : i3.write(`
        const ${r4}_present = ${l2};
        if (${r4}.issues.length) {${u3(r4, o3)}
        }
        if (!${r4}_present && !${r4}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${o3}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${r4}_present) {
          newResult[${o3}] = ${r4}.value;
        }

      `);
        }
        return i3.write("payload.value = newResult;"), i3.write("return payload;"), i3.compile();
      })(t2.shape)), r2 = n2(r2, u2), v2) ? V([], m3, r2, u2, i2, e2, u2?.abortEarly === true) : r2 : a2(r2, u2) : (r2.issues.push({ expected: "object", code: "invalid_type", input: m3, inst: e2 }), r2);
    };
  }), r.$ZodUnion = u.$constructor("$ZodUnion", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "optin", (e3) => e3.def.options.some((e4) => "defaulted" === e4._zod.optin) ? "defaulted" : e3.def.options.some((e4) => void 0 !== e4._zod.optin) ? "optional" : void 0), d.defineLazyInternal(e2, "optout", (e3) => e3.def.options.some((e4) => "optional" === e4._zod.optout) ? "optional" : void 0), d.defineLazyInternal(e2, "values", (e3) => {
      if (e3.def.options.every((e4) => e4._zod.values)) return new Set(e3.def.options.flatMap((e4) => Array.from(e4._zod.values)));
    }), d.defineLazyInternal(e2, "pattern", (e3) => {
      if (e3.def.options.every((e4) => e4._zod.pattern)) {
        let t3 = e3.def.options.map((e4) => e4._zod.pattern);
        return RegExp(`^(${t3.map((e4) => d.cleanRegex(e4.source)).join("|")})$`);
      }
    });
    let n2 = 1 === t2.options.length ? t2.options[0]._zod.run : null;
    e2._zod.parse = (r2, i2) => {
      if (n2) return n2(r2, i2);
      let a2 = false, o2 = [];
      for (let e3 of t2.options) {
        let t3 = e3._zod.run({ value: r2.value, issues: [] }, i2);
        if (t3 instanceof Promise) o2.push(t3), a2 = true;
        else {
          if (0 === t3.issues.length) return t3;
          o2.push(t3);
        }
      }
      return a2 ? Promise.all(o2).then((t3) => R(t3, r2, e2, i2)) : R(o2, r2, e2, i2);
    };
  }), r.$ZodXor = u.$constructor("$ZodXor", (e2, t2) => {
    r.$ZodUnion.init(e2, t2), t2.inclusive = false;
    let n2 = 1 === t2.options.length ? t2.options[0]._zod.run : null;
    e2._zod.parse = (r2, i2) => {
      if (n2) return n2(r2, i2);
      let a2 = false, o2 = [];
      for (let e3 of t2.options) {
        let t3 = e3._zod.run({ value: r2.value, issues: [] }, i2);
        t3 instanceof Promise ? (o2.push(t3), a2 = true) : o2.push(t3);
      }
      return a2 ? Promise.all(o2).then((t3) => B(t3, r2, e2, i2)) : B(o2, r2, e2, i2);
    };
  }), r.$ZodDiscriminatedUnion = u.$constructor("$ZodDiscriminatedUnion", (e2, t2) => {
    t2.inclusive = false, r.$ZodUnion.init(e2, t2);
    let n2 = e2._zod.parse;
    d.defineLazyInternal(e2, "propValues", (e3) => {
      let t3 = {}, r2 = 0;
      for (let n3 of e3.def.options) {
        let i3 = n3._zod.propValues;
        if (!i3 || 0 === Object.keys(i3).length) throw Error(`Invalid discriminated union option at index "${e3.def.options.indexOf(n3)}"`);
        for (let [n4, a2] of (i3[e3.def.discriminator]?.has(void 0) && r2++, Object.entries(i3))) for (let e4 of (Object.prototype.hasOwnProperty.call(t3, n4) || d.assignProp(t3, n4, /* @__PURE__ */ new Set()), a2)) t3[n4].add(e4);
      }
      return !e3.def.unionFallback && r2 > 1 && t3[e3.def.discriminator]?.delete(void 0), t3;
    }), t2.options.forEach((e3, r2) => {
      let n3 = d.rawShape(e3._zod.def);
      if (n3 && !Object.prototype.hasOwnProperty.call(n3, t2.discriminator)) throw Error(`Invalid discriminated union option at index "${r2}"`);
    });
    let i2 = d.cached(() => F(t2));
    e2._zod.parse = (r2, a2) => {
      let o2 = r2.value;
      if (!d.isObject(o2)) return r2.issues.push({ code: "invalid_type", expected: "object", input: o2, inst: e2 }), r2;
      let u2 = o2?.[t2.discriminator], l2 = i2.value.get(u2);
      return l2 && (void 0 !== u2 || "backward" !== a2.direction) ? l2._zod.run(r2, a2) : t2.unionFallback || "backward" === a2.direction ? n2(r2, a2) : (r2.issues.push({ code: "invalid_union", errors: [], note: "No matching discriminator", discriminator: t2.discriminator, options: Array.from(i2.value.keys()).filter((e3) => null !== i2.value.get(e3)), input: o2, path: [t2.discriminator], inst: e2 }), r2);
    };
  }), r.$ZodIntersection = u.$constructor("$ZodIntersection", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (e3, r2) => {
      let n2 = e3.value, i2 = t2.left._zod.run({ value: n2, issues: [] }, r2), a2 = t2.right._zod.run({ value: n2, issues: [] }, r2);
      return i2 instanceof Promise || a2 instanceof Promise ? Promise.all([i2, a2]).then(([t3, r3]) => K(e3, t3, r3)) : K(e3, i2, a2);
    };
  }), r.$ZodTuple = u.$constructor("$ZodTuple", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = t2.items, i2 = u.globalConfig.memoizer;
    i2?.attach(e2), e2._zod.parse = (r2, a2) => {
      let o2 = r2.value;
      if (!Array.isArray(o2)) return r2.issues.push({ input: o2, inst: e2, expected: "tuple", code: "invalid_type" }), r2;
      r2.value = i2 ? i2.alloc(e2, r2, [], a2) : [];
      let u2 = [], l2 = W(n2, "optin"), s2 = W(n2, "optout");
      if (!t2.rest) {
        if (o2.length < l2) return r2.issues.push({ code: "too_small", minimum: l2, inclusive: true, input: o2, inst: e2, origin: "array" }), r2;
        o2.length > n2.length && r2.issues.push({ code: "too_big", maximum: n2.length, inclusive: true, input: o2, inst: e2, origin: "array" });
      }
      let c2 = Array(n2.length), f2 = t2.rest ? a2?.abortEarly : void 0, m2 = false;
      for (let e3 = 0; e3 < n2.length; e3++) {
        let t3 = n2[e3]._zod.run({ value: o2[e3], issues: [] }, a2);
        t3 instanceof Promise ? u2.push(t3.then((t4) => {
          c2[e3] = t4;
        })) : (c2[e3] = t3, f2 && !m2 && t3.issues.length && (m2 = d.aborted(t3)));
      }
      if (t2.rest && !m2) {
        let e3 = n2.length - 1, i3 = o2.slice(n2.length), l3 = r2.issues.length;
        for (let n3 of i3) {
          if (f2 && r2.issues.length !== l3) {
            if (d.aborted(r2, l3)) break;
            l3 = r2.issues.length;
          }
          e3++;
          let i4 = t2.rest._zod.run({ value: n3, issues: [] }, a2);
          i4 instanceof Promise ? u2.push(i4.then((t3) => G(t3, r2, e3))) : G(i4, r2, e3);
        }
      }
      return u2.length ? Promise.all(u2).then(() => X(c2, r2, n2, o2, s2)) : X(c2, r2, n2, o2, s2);
    };
  }), r.$ZodRecord = u.$constructor("$ZodRecord", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = u.globalConfig.memoizer;
    n2?.attach(e2), e2._zod.parse = (r2, i2) => {
      let a2 = r2.value;
      if (!d.isPlainObject(a2)) return r2.issues.push({ expected: "record", code: "invalid_type", input: a2, inst: e2 }), r2;
      let o2 = [], l2 = t2.keyType._zod.values;
      if (l2 && !t2.partial) {
        let s2;
        r2.value = n2 ? n2.alloc(e2, r2, {}, i2) : {};
        let c2 = /* @__PURE__ */ new Set();
        for (let n3 of l2) if ("string" == typeof n3 || "number" == typeof n3 || "symbol" == typeof n3) {
          if (c2.add("number" == typeof n3 ? n3.toString() : n3), "__proto__" === n3) continue;
          let l3 = t2.keyType._zod.run({ value: n3, issues: [] }, i2);
          if (l3 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
          if (l3.issues.length) {
            r2.issues.push({ code: "invalid_key", origin: "record", issues: l3.issues.map((e3) => d.finalizeIssue(e3, i2, u.config())), input: n3, path: [n3], inst: e2 });
            continue;
          }
          let s3 = l3.value;
          if ("__proto__" === s3) continue;
          let f2 = t2.valueType._zod.run({ value: a2[n3], issues: [] }, i2);
          f2 instanceof Promise ? o2.push(f2.then((e3) => {
            e3.issues.length && r2.issues.push(...d.prefixIssues(n3, e3.issues)), r2.value[s3] = e3.value;
          })) : (f2.issues.length && r2.issues.push(...d.prefixIssues(n3, f2.issues)), r2.value[s3] = f2.value);
        }
        for (let e3 in a2) if (!c2.has(e3)) if ("loose" === t2.mode) {
          if ("__proto__" === e3) continue;
          r2.value[e3] = a2[e3];
        } else (s2 = s2 ?? []).push(e3);
        s2 && s2.length > 0 && r2.issues.push({ code: "unrecognized_keys", input: a2, inst: e2, keys: s2, continue: true });
      } else {
        let s2;
        for (let f2 of (r2.value = n2 ? n2.alloc(e2, r2, {}, i2) : {}, Reflect.ownKeys(a2))) {
          if ("__proto__" === f2 || !Object.prototype.propertyIsEnumerable.call(a2, f2)) continue;
          let n3 = t2.keyType._zod.run({ value: f2, issues: [] }, i2);
          if (n3 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
          if ("string" == typeof f2 && c.number.test(f2) && n3.issues.length) {
            let e3 = t2.keyType._zod.run({ value: Number(f2), issues: [] }, i2);
            if (e3 instanceof Promise) throw Error("Async schemas not supported in object keys currently");
            0 === e3.issues.length && (n3 = e3);
          }
          if (n3.issues.length) {
            "loose" === t2.mode ? r2.value[f2] = a2[f2] : l2 ? (s2 = s2 ?? []).push(f2) : r2.issues.push({ code: "invalid_key", origin: "record", issues: n3.issues.map((e3) => d.finalizeIssue(e3, i2, u.config())), input: f2, path: [f2], inst: e2 });
            continue;
          }
          let m2 = n3.value;
          if ("__proto__" === m2) continue;
          let p2 = t2.valueType._zod.run({ value: a2[f2], issues: [] }, i2);
          p2 instanceof Promise ? o2.push(p2.then((e3) => {
            e3.issues.length && r2.issues.push(...d.prefixIssues(f2, e3.issues)), r2.value[m2] = e3.value;
          })) : (p2.issues.length && r2.issues.push(...d.prefixIssues(f2, p2.issues)), r2.value[m2] = p2.value);
        }
        s2 && s2.length > 0 && r2.issues.push({ code: "unrecognized_keys", input: a2, inst: e2, keys: s2, continue: true });
      }
      return o2.length ? Promise.all(o2).then(() => r2) : r2;
    };
  }), r.$ZodMap = u.$constructor("$ZodMap", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = u.globalConfig.memoizer;
    n2?.attach(e2), e2._zod.parse = (r2, i2) => {
      let a2 = r2.value;
      if (!(a2 instanceof Map)) return r2.issues.push({ expected: "map", code: "invalid_type", input: a2, inst: e2 }), r2;
      let o2 = [];
      r2.value = n2 ? n2.alloc(e2, r2, /* @__PURE__ */ new Map(), i2) : /* @__PURE__ */ new Map();
      let u2 = i2?.abortEarly, l2 = r2.issues.length;
      for (let [n3, s2] of a2) {
        if (u2 && r2.issues.length !== l2) {
          if (d.aborted(r2, l2)) break;
          l2 = r2.issues.length;
        }
        let c2 = t2.keyType._zod.run({ value: n3, issues: [] }, i2), f2 = t2.valueType._zod.run({ value: s2, issues: [] }, i2);
        c2 instanceof Promise || f2 instanceof Promise ? o2.push(Promise.all([c2, f2]).then(([t3, o3]) => {
          q(t3, o3, r2, n3, a2, e2, i2);
        })) : q(c2, f2, r2, n3, a2, e2, i2);
      }
      return o2.length ? Promise.all(o2).then(() => r2) : r2;
    }, N(e2, A);
  }), r.$ZodSet = u.$constructor("$ZodSet", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = u.globalConfig.memoizer;
    n2?.attach(e2), e2._zod.parse = (r2, i2) => {
      let a2 = r2.value;
      if (!(a2 instanceof Set)) return r2.issues.push({ input: a2, inst: e2, expected: "set", code: "invalid_type" }), r2;
      let o2 = [];
      r2.value = n2 ? n2.alloc(e2, r2, /* @__PURE__ */ new Set(), i2) : /* @__PURE__ */ new Set();
      let u2 = i2?.abortEarly, l2 = r2.issues.length;
      for (let e3 of a2) {
        if (u2 && r2.issues.length !== l2) {
          if (d.aborted(r2, l2)) break;
          l2 = r2.issues.length;
        }
        let n3 = t2.valueType._zod.run({ value: e3, issues: [] }, i2);
        n3 instanceof Promise ? o2.push(n3.then((e4) => H(e4, r2))) : H(n3, r2);
      }
      return o2.length ? Promise.all(o2).then(() => r2) : r2;
    }, N(e2, M);
  }), r.$ZodEnum = u.$constructor("$ZodEnum", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = d.getEnumValues(t2.entries), i2 = new Set(n2);
    e2._zod.values = i2, d.defineLazyInternal(e2, "pattern", (e3) => {
      let t3 = d.getEnumValues(e3.def.entries).filter((e4) => d.propertyKeyTypes.has(typeof e4));
      return new RegExp(t3.length ? `^(${t3.map((e4) => d.escapeRegex(e4.toString())).join("|")})$` : "^[^\\s\\S]$");
    }), e2._zod.parse = (t3, r2) => {
      let a2 = t3.value;
      return i2.has(a2) || t3.issues.push({ code: "invalid_value", values: n2, input: a2, inst: e2 }), t3;
    };
  }), r.$ZodLiteral = u.$constructor("$ZodLiteral", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = new Set(t2.values);
    e2._zod.values = n2, d.defineLazyInternal(e2, "pattern", (e3) => {
      let t3 = e3.def.values;
      return new RegExp(t3.length ? `^(${t3.map((e4) => "string" == typeof e4 ? d.escapeRegex(e4) : e4 ? d.escapeRegex(e4.toString()) : String(e4)).join("|")})$` : "^[^\\s\\S]$");
    }), e2._zod.parse = (r2, i2) => {
      let a2 = r2.value;
      return n2.has(a2) || r2.issues.push({ code: "invalid_value", values: t2.values, input: a2, inst: e2 }), r2;
    };
  }), r.$ZodFile = u.$constructor("$ZodFile", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (t3, r2) => {
      let n2 = t3.value;
      return n2 instanceof File || t3.issues.push({ expected: "file", code: "invalid_type", input: n2, inst: e2 }), t3;
    };
  }), r.$ZodTransform = u.$constructor("$ZodTransform", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.optin = "optional", u.globalConfig.memoizer?.guard(e2), e2._zod.parse = (r2, n2) => {
      if ("backward" === n2.direction) throw new u.$ZodEncodeError(e2.constructor.name);
      let i2 = t2.transform(r2.value, r2);
      if (n2.async) return (i2 instanceof Promise ? i2 : Promise.resolve(i2)).then((e3) => (r2.value = e3, r2));
      if (i2 instanceof Promise) throw new u.$ZodAsyncError();
      return r2.value = i2, r2;
    };
  }), r.$ZodOptional = u.$constructor("$ZodOptional", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "optin", (e3) => "defaulted" === e3.def.innerType._zod.optin ? "defaulted" : "optional"), e2._zod.optout = "optional", d.defineLazyInternal(e2, "values", (e3) => {
      let t3 = e3.def.innerType._zod.values;
      return t3 ? /* @__PURE__ */ new Set([...t3, void 0]) : void 0;
    }), d.defineLazyInternal(e2, "pattern", (e3) => {
      let t3 = e3.def.innerType._zod.pattern;
      return t3 ? RegExp(`^(${d.cleanRegex(t3.source)})?$`) : void 0;
    }), e2._zod.parse = (e3, r2) => {
      if (void 0 === e3.value) {
        if ("defaulted" !== t2.innerType._zod.optin) return e3;
        let n2 = t2.innerType._zod.run({ value: e3.value, issues: [] }, r2);
        return n2 instanceof Promise ? n2.then((t3) => Y(e3, t3)) : Y(e3, n2);
      }
      return t2.innerType._zod.run(e3, r2);
    };
  }), r.$ZodExactOptional = u.$constructor("$ZodExactOptional", (e2, t2) => {
    r.$ZodOptional.init(e2, t2), d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values), d.defineLazyInternal(e2, "pattern", (e3) => e3.def.innerType._zod.pattern), e2._zod.parse = (e3, r2) => t2.innerType._zod.run(e3, r2);
  }), r.$ZodNullable = u.$constructor("$ZodNullable", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "optin", (e3) => e3.def.innerType._zod.optin), d.defineLazyInternal(e2, "optout", (e3) => e3.def.innerType._zod.optout), d.defineLazyInternal(e2, "pattern", (e3) => {
      let t3 = e3.def.innerType._zod.pattern;
      return t3 ? RegExp(`^(${d.cleanRegex(t3.source)}|null)$`) : void 0;
    }), d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e3.def.innerType._zod.values, null]) : void 0), e2._zod.parse = (e3, r2) => null === e3.value ? e3 : t2.innerType._zod.run(e3, r2);
  }), r.$ZodDefault = u.$constructor("$ZodDefault", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.optin = "defaulted", d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values), e2._zod.parse = (e3, r2) => {
      if ("backward" === r2.direction) return t2.innerType._zod.run(e3, r2);
      if (void 0 === e3.value) return e3.value = t2.defaultValue, e3;
      let n2 = t2.innerType._zod.run(e3, r2);
      return n2 instanceof Promise ? n2.then((e4) => Q(e4, t2)) : Q(n2, t2);
    };
  }), r.$ZodPrefault = u.$constructor("$ZodPrefault", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.optin = "defaulted", d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values), e2._zod.parse = (e3, r2) => ("backward" === r2.direction || void 0 === e3.value && (e3.value = t2.defaultValue), t2.innerType._zod.run(e3, r2));
  }), r.$ZodNonOptional = u.$constructor("$ZodNonOptional", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "values", (e3) => {
      let t3 = e3.def.innerType._zod.values;
      return t3 ? new Set([...t3].filter((e4) => void 0 !== e4)) : void 0;
    }), e2._zod.parse = (r2, n2) => {
      let i2 = t2.innerType._zod.run(r2, n2);
      return i2 instanceof Promise ? i2.then((t3) => ee(t3, e2)) : ee(i2, e2);
    };
  }), r.$ZodSuccess = u.$constructor("$ZodSuccess", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (e3, r2) => {
      if ("backward" === r2.direction) throw new u.$ZodEncodeError("ZodSuccess");
      let n2 = t2.innerType._zod.run(e3, r2);
      return n2 instanceof Promise ? n2.then((t3) => (e3.value = 0 === t3.issues.length, e3)) : (e3.value = 0 === n2.issues.length, e3);
    };
  }), r.$ZodCatch = u.$constructor("$ZodCatch", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "optin", (e3) => "defaulted" === e3.def.innerType._zod.optin ? "defaulted" : "optional"), d.defineLazyInternal(e2, "optout", (e3) => e3.def.innerType._zod.optout), d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values), e2._zod.parse = (e3, r2) => {
      if ("backward" === r2.direction) return t2.innerType._zod.run(e3, r2);
      let n2 = t2.innerType._zod.run({ value: e3.value, issues: [] }, r2);
      return n2 instanceof Promise ? n2.then((n3) => et(e3, n3, t2, r2)) : et(e3, n2, t2, r2);
    };
  }), r.$ZodNaN = u.$constructor("$ZodNaN", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (t3, r2) => ("number" == typeof t3.value && Number.isNaN(t3.value) || t3.issues.push({ input: t3.value, inst: e2, expected: "nan", code: "invalid_type" }), t3);
  }), r.$ZodPipe = u.$constructor("$ZodPipe", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "values", (e3) => e3.def.in._zod.values), d.defineLazyInternal(e2, "optin", (e3) => e3.def.in._zod.optin), d.defineLazyInternal(e2, "optout", (e3) => e3.def.out._zod.optout), d.defineLazyInternal(e2, "propValues", (e3) => e3.def.in._zod.propValues), e2._zod.parse = (e3, r2) => {
      if ("backward" === r2.direction) {
        let n3 = t2.out._zod.run(e3, r2);
        return n3 instanceof Promise ? n3.then((e4) => er(e4, t2.in, r2)) : er(n3, t2.in, r2);
      }
      let n2 = t2.in._zod.run(e3, r2);
      return n2 instanceof Promise ? n2.then((e4) => er(e4, t2.out, r2)) : er(n2, t2.out, r2);
    };
  }), r.$ZodCodec = u.$constructor("$ZodCodec", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "values", (e3) => e3.def.in._zod.values), d.defineLazyInternal(e2, "optin", (e3) => e3.def.in._zod.optin), d.defineLazyInternal(e2, "optout", (e3) => e3.def.out._zod.optout), d.defineLazyInternal(e2, "propValues", (e3) => e3.def.in._zod.propValues), e2._zod.parse = (e3, r2) => {
      if ("forward" === (r2.direction || "forward")) {
        let n2 = t2.in._zod.run(e3, r2);
        return n2 instanceof Promise ? n2.then((e4) => en(e4, t2, r2)) : en(n2, t2, r2);
      }
      {
        let n2 = t2.out._zod.run(e3, r2);
        return n2 instanceof Promise ? n2.then((e4) => en(e4, t2, r2)) : en(n2, t2, r2);
      }
    };
  }), r.$ZodPreprocess = u.$constructor("$ZodPreprocess", (e2, t2) => {
    r.$ZodPipe.init(e2, t2);
  }), r.$ZodReadonly = u.$constructor("$ZodReadonly", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazyInternal(e2, "propValues", (e3) => e3.def.innerType._zod.propValues), d.defineLazyInternal(e2, "values", (e3) => e3.def.innerType._zod.values), d.defineLazyInternal(e2, "optin", (e3) => e3.def.innerType?._zod?.optin), d.defineLazyInternal(e2, "optout", (e3) => e3.def.innerType?._zod?.optout), e2._zod.parse = (e3, r2) => {
      if ("backward" === r2.direction) return t2.innerType._zod.run(e3, r2);
      let n2 = t2.innerType._zod.run(e3, r2);
      return n2 instanceof Promise ? n2.then(ea) : ea(n2);
    };
  }), r.$ZodTemplateLiteral = u.$constructor("$ZodTemplateLiteral", (e2, t2) => {
    r.$ZodType.init(e2, t2);
    let n2 = [];
    for (let e3 of t2.parts) if ("object" == typeof e3 && null !== e3) {
      let t3 = (function e4(t4) {
        let r2 = t4._zod.def, n3 = t4._zod.pattern?.source, i2 = r2.innerType ?? t4._zod.innerType;
        if (i2) {
          let t5 = i2._zod.pattern?.source, r3 = e4(i2);
          return n3 && t5 && r3 && r3 !== t5 ? n3.replace(d.cleanRegex(t5), () => d.cleanRegex(r3)) : n3;
        }
        if (r2.options) {
          let t5 = r2.options.map(e4);
          if (t5.every(Boolean)) return `^(${t5.map((e5) => d.cleanRegex(e5)).join("|")})$`;
        }
        return (function(e5) {
          let t5, r3, n4 = e5._zod.def, i3 = n4.pattern, a2 = !!n4.format?.includes("int");
          for (let e6 of n4.checks ?? []) {
            let n5 = e6._zod.def;
            n5.pattern && (i3 = n5.pattern), a2 || (a2 = !!n5.format?.includes("int"));
            let o3 = n5.minimum ?? n5.length, u2 = n5.maximum ?? n5.length;
            void 0 !== o3 && (void 0 === t5 || o3 > t5) && (t5 = o3), void 0 !== u2 && (void 0 === r3 || u2 < r3) && (r3 = u2);
          }
          if (i3) return i3.source;
          if (void 0 !== t5 && void 0 !== r3 && t5 > r3) return "(?!)";
          if (void 0 !== t5 || void 0 !== r3) return c.string({ minimum: t5, maximum: r3 }).source;
          let o2 = e5._zod.pattern;
          return (a2 && o2 === c.number ? c.integer : o2)?.source;
        })(t4);
      })(e3);
      if (!t3) throw Error(`Invalid template literal part, no pattern found: ${[...e3._zod.traits].shift()}`);
      n2.push(d.cleanRegex(t3));
    } else if (null === e3 || d.primitiveTypes.has(typeof e3)) n2.push(d.escapeRegex(`${e3}`));
    else throw Error(`Invalid template literal part: ${e3}`);
    e2._zod.pattern = RegExp(`^${n2.join("")}$`), e2._zod.parse = (r2, n3) => ("string" != typeof r2.value ? r2.issues.push({ input: r2.value, inst: e2, expected: "string", code: "invalid_type" }) : (e2._zod.pattern.lastIndex = 0, e2._zod.pattern.test(r2.value) || r2.issues.push({ input: r2.value, inst: e2, code: "invalid_format", format: t2.format ?? "template_literal", pattern: e2._zod.pattern.source })), r2);
  }), r.$ZodFunction = u.$constructor("$ZodFunction", (e2, t2) => (r.$ZodType.init(e2, t2), Object.defineProperty(e2, "_def", { value: t2 }), e2._zod.def = t2, e2.implement = (t3) => {
    if ("function" != typeof t3) throw Error("implement() must be called with a function");
    return Object.defineProperty(function(...r2) {
      let n2 = Reflect.apply(t3, this, e2._def.input ? (0, s.parse)(e2._def.input, r2) : r2);
      return e2._def.output ? (0, s.parse)(e2._def.output, n2) : n2;
    }, "_zod", { value: e2._zod, enumerable: false });
  }, e2.implementAsync = (t3) => {
    if ("function" != typeof t3) throw Error("implementAsync() must be called with a function");
    return Object.defineProperty(async function(...r2) {
      let n2 = e2._def.input ? await (0, s.parseAsync)(e2._def.input, r2) : r2, i2 = await Reflect.apply(t3, this, n2);
      return e2._def.output ? await (0, s.parseAsync)(e2._def.output, i2) : i2;
    }, "_zod", { value: e2._zod, enumerable: false });
  }, e2._zod.parse = (t3, r2) => ("function" != typeof t3.value ? t3.issues.push({ code: "invalid_type", expected: "function", input: t3.value, inst: e2 }) : e2._def.output && "promise" === e2._def.output._zod.def.type ? t3.value = e2.implementAsync(t3.value) : t3.value = e2.implement(t3.value), t3), e2.input = (...t3) => {
    let n2 = e2.constructor;
    return new n2(Array.isArray(t3[0]) ? { type: "function", input: new r.$ZodTuple({ type: "tuple", items: t3[0], rest: t3[1] }), output: e2._def.output } : { type: "function", input: t3[0], output: e2._def.output });
  }, e2.output = (t3) => new e2.constructor({ type: "function", input: e2._def.input, output: t3 }), e2)), r.$ZodPromise = u.$constructor("$ZodPromise", (e2, t2) => {
    r.$ZodType.init(e2, t2), e2._zod.parse = (e3, r2) => Promise.resolve(e3.value).then((e4) => t2.innerType._zod.run({ value: e4, issues: [] }, r2));
  }), r.$ZodLazy = u.$constructor("$ZodLazy", (e2, t2) => {
    r.$ZodType.init(e2, t2), d.defineLazy(e2._zod, "innerType", () => (t2._cachedInner || (t2._cachedInner = t2.getter()), t2._cachedInner)), d.defineLazyInternal(e2, "pattern", (e3) => e3.innerType?._zod?.pattern), d.defineLazyInternal(e2, "propValues", (e3) => e3.innerType?._zod?.propValues), d.defineLazyInternal(e2, "optin", (e3) => e3.innerType?._zod?.optin ?? void 0), d.defineLazyInternal(e2, "optout", (e3) => e3.innerType?._zod?.optout ?? void 0), e2._zod.parse = (t3, r2) => e2._zod.innerType._zod.run(t3, r2);
  }), r.$ZodCustom = u.$constructor("$ZodCustom", (e2, t2) => {
    o.$ZodCheck.init(e2, t2), r.$ZodType.init(e2, t2), e2._zod.parse = (e3, t3) => e3, e2._zod.check = (r2) => {
      let n2 = r2.value, i2 = t2.fn(n2);
      if (i2 instanceof Promise) return i2.then((t3) => eo(t3, r2, n2, e2));
      eo(i2, r2, n2, e2);
    };
  });
  for (var eu = Object.getOwnPropertyNames(r), el = 0; el < eu.length; el++) {
    var es, ec = Object.getOwnPropertyDescriptor(r, eu[el]);
    if (ec && ec.get && ec.configurable) {
      try {
        es = ec.get();
      } catch (e2) {
        continue;
      }
      void 0 !== es && Object.defineProperty(r, eu[el], { value: es, writable: false, enumerable: ec.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 393929, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.createStandardJSONSchemaMethod = r.createToJSONSchemaMethod = void 0, r.initializeContext = o, r.handleUnrepresentable = function(e2, t2, r2, n2, i2) {
    let a2 = "function" == typeof t2.unrepresentable ? t2.unrepresentable({ zodSchema: e2, path: n2.path, message: i2 }) : t2.unrepresentable;
    if ("any" === a2) return false;
    if (void 0 === a2 || "throw" === a2) throw Error(i2);
    return Object.assign(r2, a2), true;
  }, r.processSchema = u, r.process = u, r.processSchema = u, r.process = u, r.extractDefs = s, r.finalize = p;
  let n = e.r(774804), i = e.r(77331);
  function a(e2, ...t2) {
    for (let r2 of t2) for (let t3 of Reflect.ownKeys(r2)) Object.prototype.propertyIsEnumerable.call(r2, t3) && (0, i.assignProp)(e2, t3, r2[t3]);
    return e2;
  }
  function o(e2) {
    let t2 = e2?.target ?? "draft-2020-12";
    return "draft-4" === t2 && (t2 = "draft-04"), "draft-7" === t2 && (t2 = "draft-07"), { processors: e2.processors ?? {}, metadataRegistry: e2?.metadata ?? n.globalRegistry, target: t2, unrepresentable: e2?.unrepresentable ?? "throw", override: e2?.override ?? (() => {
    }), io: e2?.io ?? "output", counter: 0, seen: /* @__PURE__ */ new Map(), sharedDefsExtractedFor: void 0, sharedEmitDoneFor: void 0, cycles: e2?.cycles ?? "ref", reused: e2?.reused ?? "inline", intersections: [], deferred: [], external: e2?.external ?? void 0 };
  }
  function u(e2, t2, r2 = { path: [], schemaPath: [] }) {
    var n2;
    let i2 = e2._zod.def, o2 = t2.seen.get(e2);
    if (o2) return o2.count++, r2.schemaPath.includes(e2) && (o2.cycle = r2.path), o2.schema;
    let l2 = { schema: {}, count: 1, cycle: void 0, path: r2.path };
    t2.seen.set(e2, l2), t2.sharedDefsExtractedFor = void 0, t2.sharedEmitDoneFor = void 0;
    let s2 = e2._zod.toJSONSchema?.();
    if (s2) l2.schema = s2;
    else {
      let n3 = { ...r2, schemaPath: [...r2.schemaPath, e2], path: r2.path };
      if (e2._zod.processJSONSchema) e2._zod.processJSONSchema(t2, l2.schema, n3);
      else {
        let r3 = l2.schema, a3 = t2.processors[i2.type];
        if (!a3) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i2.type}`);
        a3(e2, t2, r3, n3);
      }
      let a2 = e2._zod.parent;
      a2 && (l2.ref || (l2.ref = a2), u(a2, t2, n3), t2.seen.get(a2).isParent = true);
    }
    let c2 = t2.metadataRegistry.get(e2);
    return c2 && a(l2.schema, c2), "input" === t2.io && (function e3(t3, r3) {
      let n3 = r3 ?? { seen: /* @__PURE__ */ new Set() };
      if (n3.seen.has(t3)) return false;
      n3.seen.add(t3);
      let i3 = t3._zod.def;
      if ("transform" === i3.type) return true;
      if ("array" === i3.type) return e3(i3.element, n3);
      if ("set" === i3.type) return e3(i3.valueType, n3);
      if ("lazy" === i3.type) return e3(i3.getter(), n3);
      if ("promise" === i3.type || "optional" === i3.type || "nonoptional" === i3.type || "nullable" === i3.type || "readonly" === i3.type || "default" === i3.type || "prefault" === i3.type || "catch" === i3.type) return e3(i3.innerType, n3);
      if ("intersection" === i3.type) return e3(i3.left, n3) || e3(i3.right, n3);
      if ("record" === i3.type || "map" === i3.type) return e3(i3.keyType, n3) || e3(i3.valueType, n3);
      if ("pipe" === i3.type) return !!t3._zod.traits.has("$ZodCodec") || e3(i3.in, n3) || e3(i3.out, n3);
      if ("object" === i3.type) {
        for (let t4 in i3.shape) if (e3(i3.shape[t4], n3)) return true;
        return false;
      }
      if ("union" === i3.type) {
        for (let t4 of i3.options) if (e3(t4, n3)) return true;
        return false;
      }
      if ("tuple" === i3.type) {
        for (let t4 of i3.items) if (e3(t4, n3)) return true;
        if (i3.rest && e3(i3.rest, n3)) return true;
      }
      return false;
    })(e2) && (delete l2.schema.examples, delete l2.schema.default), "input" === t2.io && "_prefault" in l2.schema && ((n2 = l2.schema).default ?? (n2.default = l2.schema._prefault)), delete l2.schema._prefault, t2.seen.get(e2).schema;
  }
  function l(e2) {
    return e2.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  function s(e2, t2) {
    let r2 = e2.seen.get(t2);
    if (!r2) throw Error("Unprocessed schema. This is a bug in Zod.");
    if (e2.external && e2.sharedDefsExtractedFor === e2.external) return;
    let n2 = /* @__PURE__ */ new Map();
    for (let t3 of e2.seen.entries()) {
      let r3 = e2.metadataRegistry.get(t3[0])?.id;
      if (r3) {
        let e3 = n2.get(r3);
        if (e3 && e3 !== t3[0]) throw Error(`Duplicate schema id "${r3}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
        n2.set(r3, t3[0]);
      }
    }
    let i2 = (t3) => {
      if (t3[1].schema.$ref) return;
      let n3 = t3[1], { ref: i3, defId: a2 } = ((t4) => {
        let n4 = "draft-2020-12" === e2.target ? "$defs" : "definitions";
        if (e2.external) {
          let r3 = e2.external.registry.get(t4[0])?.id, i5 = e2.external.uri ?? ((e3) => e3);
          if (r3) return { ref: i5(r3) };
          let a4 = t4[1].defId ?? t4[1].schema.id ?? `schema${e2.counter++}`;
          return t4[1].defId = a4, { defId: a4, ref: `${i5("__shared")}#/${n4}/${l(a4)}` };
        }
        let i4 = `#/${n4}/`;
        if (t4[1] === r2 && !t4[1].schema.id) return { ref: "#" };
        let a3 = t4[1].schema.id ?? `__schema${e2.counter++}`;
        return { defId: a3, ref: i4 + l(a3) };
      })(t3);
      n3.def = { ...n3.schema }, a2 && (n3.defId = a2);
      let o2 = n3.schema;
      for (let e3 in o2) delete o2[e3];
      o2.$ref = i3;
    };
    if ("throw" === e2.cycles) for (let t3 of e2.seen.entries()) {
      let e3 = t3[1];
      if (e3.cycle) throw Error(`Cycle detected: #/${e3.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
    for (let r3 of e2.seen.entries()) {
      let n3 = r3[1];
      if (t2 === r3[0]) {
        i2(r3);
        continue;
      }
      if (e2.external) {
        let n4 = e2.external.registry.get(r3[0])?.id;
        if (t2 !== r3[0] && n4) {
          i2(r3);
          continue;
        }
      }
      if (e2.metadataRegistry.get(r3[0])?.id || n3.cycle) {
        i2(r3);
        continue;
      }
      n3.count > 1 && "ref" === e2.reused && i2(r3);
    }
    e2.external && (e2.sharedDefsExtractedFor = e2.external);
  }
  let c = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), d = ["oneOf", "anyOf"];
  function f(e2) {
    let t2 = e2.additionalProperties;
    return void 0 === t2 || false === t2 || "object" != typeof t2 || null === t2 ? null : Object.keys(t2).length ? t2 : null;
  }
  function m(e2) {
    let t2 = [];
    for (let r3 of e2) {
      if ("object" != typeof r3 || "object" !== r3.type) return null;
      for (let e3 in r3) if (!c.has(e3)) return null;
      t2.push(r3);
    }
    let r2 = {}, n2 = /* @__PURE__ */ new Set();
    for (let e3 of t2) {
      for (let n3 in e3.properties) {
        if (Object.prototype.hasOwnProperty.call(r2, n3)) continue;
        let e4 = [];
        for (let r3 of t2) {
          let t3 = r3.properties?.[n3] ?? f(r3);
          null != t3 && (e4.some((e5) => JSON.stringify(e5) === JSON.stringify(t3)) || e4.push(t3));
        }
        let a3 = 1 === e4.length ? e4[0] : m(e4) ?? { allOf: e4 };
        (0, i.assignProp)(r2, n3, a3);
      }
      for (let t3 of e3.required ?? []) n2.add(t3);
    }
    let a2 = { type: "object", properties: r2 };
    if (n2.size && (a2.required = [...n2]), t2.every((e3) => false === e3.additionalProperties)) a2.additionalProperties = false;
    else {
      let e3 = [];
      for (let r3 of t2) {
        let t3 = f(r3);
        t3 && !e3.some((e4) => JSON.stringify(e4) === JSON.stringify(t3)) && e3.push(t3);
      }
      1 === e3.length ? a2.additionalProperties = e3[0] : e3.length > 1 && (a2.additionalProperties = { allOf: e3 });
    }
    return a2;
  }
  function p(e2, t2) {
    let n2 = e2.seen.get(t2);
    if (!n2) throw Error("Unprocessed schema. This is a bug in Zod.");
    let o2 = (t3) => {
      let r2 = e2.seen.get(t3);
      if (null === r2.ref) return;
      let n3 = r2.def ?? r2.schema, i2 = { ...n3 }, u3 = r2.ref;
      if (r2.ref = null, u3) {
        o2(u3);
        let r3 = e2.seen.get(u3), l4 = r3.schema;
        if (l4.$ref && ("draft-07" === e2.target || "draft-04" === e2.target || "openapi-3.0" === e2.target) ? (n3.allOf = n3.allOf ?? [], n3.allOf.push(l4)) : a(n3, l4), a(n3, i2), t3._zod.parent === u3) for (let e3 in n3) "$ref" !== e3 && "allOf" !== e3 && (e3 in i2 || delete n3[e3]);
        if (l4.$ref && r3.def) for (let e3 in n3) "$ref" !== e3 && "allOf" !== e3 && e3 in r3.def && JSON.stringify(n3[e3]) === JSON.stringify(r3.def[e3]) && delete n3[e3];
      }
      let l3 = t3._zod.parent;
      if (l3 && l3 !== u3) {
        o2(l3);
        let t4 = e2.seen.get(l3);
        if (t4?.schema.$ref && (n3.$ref = t4.schema.$ref, t4.def)) for (let e3 in n3) "$ref" !== e3 && "allOf" !== e3 && e3 in t4.def && JSON.stringify(n3[e3]) === JSON.stringify(t4.def[e3]) && delete n3[e3];
      }
      e2.override({ zodSchema: t3, jsonSchema: n3, path: r2.path ?? [] });
    };
    if (!e2.external || e2.sharedEmitDoneFor !== e2.external) {
      for (let t3 of [...e2.seen.entries()].reverse()) o2(t3[0]);
      if ("openapi-3.0" !== e2.target) for (let t3 of e2.seen.entries()) !(function e3(t4) {
        let r2 = t4.anyOf;
        if (!Array.isArray(r2) || 0 === r2.length || void 0 !== t4.type) return;
        let n3 = [];
        for (let t5 of r2) {
          if (!t5 || "object" != typeof t5) return;
          e3(t5);
          let r3 = Object.keys(t5);
          if (1 !== r3.length || "type" !== r3[0]) return;
          let i2 = t5.type;
          for (let e4 of Array.isArray(i2) ? i2 : [i2]) {
            if ("string" != typeof e4) return;
            n3.includes(e4) || n3.push(e4);
          }
        }
        delete t4.anyOf, t4.type = 1 === n3.length ? n3[0] : n3;
      })(t3[1].def ?? t3[1].schema);
      for (let t3 of e2.deferred) t3();
      if (e2.intersections.length) {
        let t3 = /* @__PURE__ */ new Map();
        for (let r2 of e2.seen.values()) for (let e3 of [r2.schema, r2.def]) {
          let r3 = e3?.allOf;
          if (!Array.isArray(r3)) continue;
          let n3 = t3.get(r3);
          n3 ? n3.push(e3) : t3.set(r3, [e3]);
        }
        for (let r2 of e2.intersections) for (let e3 of t3.get(r2) ?? []) !(function(e4) {
          let t4 = e4.allOf;
          if (!Array.isArray(t4) || t4.length < 2) return;
          for (let t5 of c) if (t5 in e4) return;
          let r3 = t4.filter((e5) => d.some((t5) => Array.isArray(e5[t5]))), n3 = null;
          if (r3.length) {
            let e5 = r3[0], i2 = d.find((t5) => Array.isArray(e5[t5]));
            if (1 !== Object.keys(e5).length) return;
            let a2 = t4.filter((t5) => t5 !== e5), o3 = e5[i2].map((e6) => m([...a2, e6]));
            if (o3.some((e6) => !e6)) return;
            n3 = { [i2]: o3 };
          } else n3 = m(t4);
          n3 && (delete e4.allOf, a(e4, n3));
        })(e3);
      }
    }
    let u2 = {};
    if ("draft-2020-12" === e2.target ? u2.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e2.target ? u2.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e2.target ? u2.$schema = "http://json-schema.org/draft-04/schema#" : e2.target, e2.external?.uri) {
      let r2 = e2.external.registry.get(t2)?.id;
      if (!r2) throw Error("Schema is missing an `id` property");
      u2.$id = e2.external.uri(r2);
    }
    a(u2, n2.defId ? n2.schema : n2.def ?? n2.schema);
    let l2 = e2.metadataRegistry.get(t2)?.id;
    void 0 !== l2 && u2.id === l2 && delete u2.id;
    let s2 = e2.external?.defs ?? {};
    if (!e2.external || e2.sharedEmitDoneFor !== e2.external) for (let t3 of e2.seen.entries()) {
      let e3 = t3[1];
      e3.def && e3.defId && (e3.def.id === e3.defId && delete e3.def.id, (0, i.assignProp)(s2, e3.defId, e3.def));
    }
    e2.external && (e2.sharedEmitDoneFor = e2.external), e2.external || Object.keys(s2).length > 0 && ("draft-2020-12" === e2.target ? u2.$defs = s2 : u2.definitions = s2);
    try {
      let n3 = JSON.parse(JSON.stringify(u2));
      return Object.defineProperty(n3, "~standard", { value: { ...t2["~standard"], jsonSchema: { input: (0, r.createStandardJSONSchemaMethod)(t2, "input", e2.processors), output: (0, r.createStandardJSONSchemaMethod)(t2, "output", e2.processors) } }, enumerable: false, writable: false }), n3;
    } catch (e3) {
      throw Error("Error converting schema to JSON.");
    }
  }
  r.createToJSONSchemaMethod = (e2, t2 = {}) => (r2) => {
    let n2 = o({ ...r2, processors: t2 });
    return u(e2, n2), s(n2, e2), p(n2, e2);
  }, r.createStandardJSONSchemaMethod = (e2, t2, r2 = {}) => (n2) => {
    let { libraryOptions: i2, target: a2 } = n2 ?? {}, l2 = o({ ...i2 ?? {}, target: a2, io: t2, processors: r2 });
    return u(e2, l2), s(l2, e2), p(l2, e2);
  };
  for (var v = Object.getOwnPropertyNames(r), g = 0; g < v.length; g++) {
    var b, y = Object.getOwnPropertyDescriptor(r, v[g]);
    if (y && y.get && y.configurable) {
      try {
        b = y.get();
      } catch (e2) {
        continue;
      }
      void 0 !== b && Object.defineProperty(r, v[g], { value: b, writable: false, enumerable: y.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 77331, (e, t, r) => {
  "use strict";
  let n;
  Object.defineProperty(r, "__esModule", { value: true }), r.CONSTANT_CATCH = r.Class = r.BIGINT_FORMAT_RANGES = r.NUMBER_FORMAT_RANGES = r.primitiveTypes = r.propertyKeyTypes = r.getParsedType = r.allowsEval = r.captureStackTrace = void 0, r.assertEqual = function(e2) {
    return e2;
  }, r.assertNotEqual = function(e2) {
    return e2;
  }, r.toZod = function() {
    return (e2) => e2;
  }, r.assertIs = function(e2) {
  }, r.assertNever = function(e2) {
    throw Error("Unexpected value in exhaustive check");
  }, r.assert = function(e2) {
  }, r.getEnumValues = function(e2) {
    let t2 = Object.values(e2).filter((e3) => "number" == typeof e3);
    return Object.entries(e2).filter(([e3, r2]) => -1 === t2.indexOf(+e3)).map(([e3, t3]) => t3);
  }, r.joinValues = function(e2, t2 = "|") {
    return e2.map((e3) => y(e3)).join(t2);
  }, r.jsonStringifyReplacer = function(e2, t2) {
    return "bigint" == typeof t2 ? t2.toString() : t2;
  }, r.cached = o, r.nullish = function(e2) {
    return null == e2;
  }, r.cleanRegex = function(e2) {
    let t2 = +!!e2.startsWith("^"), r2 = e2.endsWith("$") ? e2.length - 1 : e2.length;
    return e2.slice(t2, r2);
  }, r.floatSafeRemainder = function(e2, t2) {
    let r2 = e2 / t2, n2 = Math.round(r2), i2 = 4 * Number.EPSILON * Math.max(Math.abs(r2), 1);
    return Math.abs(r2 - n2) < i2 ? 0 : r2 - n2;
  }, r.defineLazy = function(e2, t2, r2) {
    let n2;
    Object.defineProperty(e2, t2, { get() {
      if (n2 !== u) return void 0 === n2 && (n2 = u, n2 = r2()), n2;
    }, set(r3) {
      Object.defineProperty(e2, t2, { value: r3 });
    }, configurable: true });
  }, r.objectClone = function(e2) {
    return Object.create(Object.getPrototypeOf(e2), Object.getOwnPropertyDescriptors(e2));
  }, r.assignProp = l, r.rawShape = s, r.mergeDefs = p, r.cloneDef = function(e2) {
    return p(e2._zod.def);
  }, r.getElementAtPath = function(e2, t2) {
    return t2 ? t2.reduce((e3, t3) => e3?.[t3], e2) : e2;
  }, r.promiseAllObject = function(e2) {
    let t2 = Object.keys(e2);
    return Promise.all(t2.map((t3) => e2[t3])).then((e3) => {
      let r2 = {};
      for (let n2 = 0; n2 < t2.length; n2++) r2[t2[n2]] = e3[n2];
      return r2;
    });
  }, r.randomString = function(e2 = 10) {
    let t2 = "abcdefghijklmnopqrstuvwxyz", r2 = "";
    for (let n2 = 0; n2 < e2; n2++) r2 += t2[Math.floor(Math.random() * t2.length)];
    return r2;
  }, r.esc = function(e2) {
    return JSON.stringify(e2);
  }, r.slugify = function(e2) {
    return e2.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
  }, r.isObject = v, r.isPlainObject = g, r.shallowClone = function(e2) {
    return g(e2) ? { ...e2 } : Array.isArray(e2) ? [...e2] : e2 instanceof Map ? new Map(e2) : e2 instanceof Set ? new Set(e2) : e2;
  }, r.numKeys = function(e2) {
    let t2 = 0;
    for (let r2 in e2) Object.prototype.hasOwnProperty.call(e2, r2) && t2++;
    return t2;
  }, r.escapeRegex = function(e2) {
    return e2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }, r.clone = b, r.normalizeParams = function(e2) {
    if (!e2) return {};
    if ("string" == typeof e2) return { error: () => e2 };
    if (e2?.message !== void 0) {
      if (e2?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
      e2.error = e2.message;
    }
    return (delete e2.message, "string" == typeof e2.error) ? { ...e2, error: () => e2.error } : e2;
  }, r.createTransparentProxy = function(e2) {
    let t2;
    return new Proxy({}, { get: (r2, n2, i2) => (t2 ?? (t2 = e2()), Reflect.get(t2, n2, i2)), set: (r2, n2, i2, a2) => (t2 ?? (t2 = e2()), Reflect.set(t2, n2, i2, a2)), has: (r2, n2) => (t2 ?? (t2 = e2()), Reflect.has(t2, n2)), deleteProperty: (r2, n2) => (t2 ?? (t2 = e2()), Reflect.deleteProperty(t2, n2)), ownKeys: (r2) => (t2 ?? (t2 = e2()), Reflect.ownKeys(t2)), getOwnPropertyDescriptor: (r2, n2) => (t2 ?? (t2 = e2()), Reflect.getOwnPropertyDescriptor(t2, n2)), defineProperty: (r2, n2, i2) => (t2 ?? (t2 = e2()), Reflect.defineProperty(t2, n2, i2)) });
  }, r.stringifyPrimitive = y, r.optionalKeys = function(e2) {
    return Object.keys(e2).filter((t2) => void 0 !== e2[t2]._zod.optin && "optional" === e2[t2]._zod.optout);
  }, r.pick = function(e2, t2) {
    let r2 = e2._zod.def, n2 = r2.checks;
    if (n2 && n2.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
    let i2 = {};
    return m(i2, e2, h(e2, t2)), b(e2, p(r2, { shape: i2, checks: [] }));
  }, r.omit = function(e2, t2) {
    let r2 = e2._zod.def, n2 = r2.checks;
    if (n2 && n2.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
    let i2 = new Set(h(e2, t2)), a2 = {};
    return m(a2, e2, Reflect.ownKeys(c(e2)).filter((e3) => !i2.has(e3))), b(e2, p(r2, { shape: a2, checks: [] }));
  }, r.extend = function(e2, t2) {
    if (!g(t2)) throw Error("Invalid input to extend: expected a plain object");
    let r2 = e2._zod.def.checks;
    if (r2 && r2.length > 0) {
      let r3 = c(e2);
      for (let e3 of Reflect.ownKeys(t2)) if (void 0 !== Object.getOwnPropertyDescriptor(r3, e3)) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
    }
    return b(e2, p(e2._zod.def, { shape: _(e2, t2) }));
  }, r.safeExtend = function(e2, t2) {
    if (!g(t2)) throw Error("Invalid input to safeExtend: expected a plain object");
    return b(e2, p(e2._zod.def, { shape: _(e2, t2) }));
  }, r.merge = function(e2, t2) {
    if (!t2?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
    if (e2._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
    let r2 = {};
    m(r2, e2, Reflect.ownKeys(c(e2))), m(r2, t2, Reflect.ownKeys(c(t2)));
    let n2 = p(e2._zod.def, { shape: r2, get catchall() {
      return t2._zod.def.catchall;
    }, checks: t2._zod.def.checks ?? [] });
    return b(e2, n2);
  }, r.partial = function(e2, t2, r2, n2 = "partial") {
    let i2 = t2._zod.def.checks;
    if (i2 && i2.length > 0) throw Error(`.${n2}() cannot be used on object schemas containing refinements`);
    let a2 = r2 ? new Set(h(t2, r2)) : void 0, o2 = {};
    return m(o2, t2, Reflect.ownKeys(c(t2)), e2 && ((t3, r3) => a2 && !a2.has(r3) ? t3 : new e2({ type: "optional", innerType: t3 }))), b(t2, p(t2._zod.def, { shape: o2, checks: [] }));
  }, r.required = function(e2, t2, r2) {
    let n2 = r2 ? new Set(h(t2, r2)) : void 0, i2 = {};
    return m(i2, t2, Reflect.ownKeys(c(t2)), (t3, r3) => n2 && !n2.has(r3) ? t3 : new e2({ type: "nonoptional", innerType: t3 })), b(t2, p(t2._zod.def, { shape: i2 }));
  }, r.aborted = function(e2, t2 = 0) {
    if (true === e2.aborted) return true;
    for (let r2 = t2; r2 < e2.issues.length; r2++) if (e2.issues[r2]?.continue !== true) return true;
    return false;
  }, r.explicitlyAborted = function(e2, t2 = 0) {
    if (true === e2.aborted) return true;
    for (let r2 = t2; r2 < e2.issues.length; r2++) if (e2.issues[r2]?.continue === false) return true;
    return false;
  }, r.prefixIssues = function(e2, t2) {
    return t2.map((t3) => (t3.path ?? (t3.path = []), t3.path.unshift(e2), t3));
  }, r.unwrapMessage = $, r.sizeCaps = function(e2) {
    let t2 = [];
    for (let r2 of e2 ?? []) {
      let e3 = r2._zod.def;
      if (!/_(length|size)$|_equals$/.test(e3.check)) break;
      let n2 = e3.maximum ?? e3.length ?? e3.size;
      n2 >= 0 && t2.push([n2, r2]);
    }
    return t2;
  }, r.attachSchema = function(e2, t2, r2) {
    var n2;
    for (let i2 = t2; i2 < e2.length; i2++) (n2 = e2[i2]).schema ?? (n2.schema = r2);
  }, r.finalizeIssue = function(e2, t2, r2) {
    let n2 = e2.inst?._zod?.traits;
    n2?.has("$ZodType") && (n2.has("$ZodCheck") ? e2.schema ?? (e2.schema = e2.inst) : e2.schema = e2.inst);
    let i2 = e2.schema !== e2.inst ? e2.schema?._zod.def?.error : void 0, a2 = e2.message ? e2.message : $(e2.inst?._zod.def?.error?.(e2)) ?? $(i2?.(e2)) ?? $(t2?.error?.(e2)) ?? $(r2.customError?.(e2)) ?? $(r2.localeError?.(e2)) ?? "Invalid input", o2 = {};
    for (let t3 of Object.keys(e2)) "inst" !== t3 && "schema" !== t3 && "continue" !== t3 && "input" !== t3 && "__proto__" !== t3 && (o2[t3] = e2[t3]);
    return o2.path ?? (o2.path = []), o2.message = a2, t2?.reportInput && (o2.input = e2.input), o2;
  }, r.getSizableOrigin = function(e2) {
    return e2 instanceof Set ? "set" : e2 instanceof Map ? "map" : e2 instanceof File ? "file" : "unknown";
  }, r.codePointLength = function(e2) {
    let t2 = e2.length;
    if (!x.test(e2)) return t2;
    let r2 = t2;
    for (let n2 = 0; n2 < t2 - 1; n2++) (64512 & e2.charCodeAt(n2)) == 55296 && (64512 & e2.charCodeAt(n2 + 1)) == 56320 && (r2--, n2++);
    return r2;
  }, r.getLengthableOrigin = function(e2) {
    return Array.isArray(e2) ? "array" : "string" == typeof e2 ? "string" : "unknown";
  }, r.parsedType = function(e2) {
    let t2 = typeof e2;
    switch (t2) {
      case "number":
        return Number.isNaN(e2) ? "nan" : "number";
      case "object":
        if (null === e2) return "null";
        if (Array.isArray(e2)) return "array";
        if (e2 && Object.getPrototypeOf(e2) !== Object.prototype && "constructor" in e2 && e2.constructor) return e2.constructor.name;
    }
    return t2;
  }, r.issue = function(...e2) {
    let [t2, r2, n2] = e2;
    return "string" == typeof t2 ? { message: t2, code: "custom", input: r2, inst: n2 } : { ...t2 };
  }, r.cleanEnum = function(e2) {
    return Object.entries(e2).filter(([e3, t2]) => Number.isNaN(Number.parseInt(e3, 10))).map((e3) => e3[1]);
  }, r.base64ToUint8Array = O, r.uint8ArrayToBase64 = w, r.base64urlToUint8Array = function(e2) {
    let t2 = e2.replace(/-/g, "+").replace(/_/g, "/"), r2 = "=".repeat((4 - t2.length % 4) % 4);
    return O(t2 + r2);
  }, r.uint8ArrayToBase64url = function(e2) {
    return w(e2).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }, r.hexToUint8Array = function(e2) {
    let t2 = e2.replace(/^0x/, "");
    if (t2.length % 2 != 0) throw Error("Invalid hex string length");
    let r2 = new Uint8Array(t2.length / 2);
    for (let e3 = 0; e3 < t2.length; e3 += 2) r2[e3 / 2] = Number.parseInt(t2.slice(e3, e3 + 2), 16);
    return r2;
  }, r.uint8ArrayToHex = function(e2) {
    return Array.from(e2).map((e3) => e3.toString(16).padStart(2, "0")).join("");
  }, r.members = function(e2, t2) {
    for (let r2 in t2) {
      let n2 = Object.getOwnPropertyDescriptor(t2, r2);
      n2.get ? Object.defineProperty(e2, r2, { ...n2, enumerable: false }) : (function(e3, t3, r3) {
        Object.defineProperty(e3, t3, { configurable: true, get() {
          return this == null ? r3 : k(this, t3, r3.bind(this));
        }, set(e4) {
          k(this, t3, e4);
        } });
      })(e2, r2, n2.value);
    }
  }, r.own = k, r.hide = function(e2, t2, r2) {
    return k(e2, t2, r2, false);
  }, r.derived = function(e2, t2) {
    for (let r2 in e2) {
      let n2 = e2[r2];
      Object.defineProperty(t2, r2, { configurable: true, enumerable: true, get() {
        return k(this, r2, n2(this));
      }, set(e3) {
        k(this, r2, e3);
      } });
    }
    return t2;
  }, r.defineLazyInternal = function(e2, t2, r2) {
    let i2 = Object.getPrototypeOf(e2._zod);
    if (t2 in i2 && n !== e2._zod) {
      n = void 0;
      return;
    }
    n = e2._zod, Object.defineProperty(i2, t2, { configurable: true, get() {
      Object.defineProperty(this, t2, j);
      let e3 = I;
      I = false;
      try {
        let n2 = r2(this);
        return I ? delete this[t2] : Object.defineProperty(this, t2, { configurable: true, writable: true, value: n2 }), I = I || e3, n2;
      } catch (r3) {
        throw delete this[t2], I = I || e3, r3;
      }
    }, set(e3) {
      Object.defineProperty(this, t2, { configurable: true, writable: true, value: e3 });
    } });
  }, r.installLazyProp = function(e2, t2, r2, n2) {
    let i2, a2 = t2 in (i2 = Object.getPrototypeOf(e2)) ? void 0 : i2;
    a2 && Object.defineProperty(a2, t2, { configurable: true, get() {
      let e3 = { configurable: true, writable: true, enumerable: n2, value: void 0 };
      return Object.defineProperty(this, t2, e3), e3.value = r2(this), Object.defineProperty(this, t2, e3), e3.value;
    }, set(e3) {
      Object.defineProperty(this, t2, { configurable: true, writable: true, enumerable: n2, value: e3 });
    } });
  }, r.constantCatch = function(e2) {
    let t2 = () => e2;
    return t2[r.CONSTANT_CATCH] = true, t2;
  };
  let i = e.r(62458);
  class a {
    constructor(e2) {
      this._getter = e2, this._value = void 0;
    }
    get value() {
      let e2 = this._getter;
      return void 0 !== e2 && (this._value = e2(), this._getter = void 0), this._value;
    }
  }
  function o(e2) {
    return new a(e2);
  }
  let u = /* @__PURE__ */ Symbol("evaluating");
  function l(e2, t2, r2) {
    Object.defineProperty(e2, t2, { value: r2, writable: true, enumerable: true, configurable: true });
  }
  function s(e2) {
    let t2 = Object.getOwnPropertyDescriptor(e2, "shape");
    return t2?.get ? t2.get.raw : t2?.value;
  }
  function c(e2) {
    return s(e2._zod.def) ?? e2._zod.def.shape;
  }
  function d(e2, t2, r2) {
    Object.defineProperty(e2, t2, { get() {
      let e3 = r2();
      return l(this, t2, e3), e3;
    }, enumerable: true, configurable: true });
  }
  function f(e2, t2, r2) {
    t2 in e2 ? l(e2, t2, r2) : e2[t2] = r2;
  }
  function m(e2, t2, r2, n2) {
    let i2 = c(t2);
    for (let a2 of r2) {
      let r3 = Object.getOwnPropertyDescriptor(i2, a2);
      r3.enumerable && (r3.get ? d(e2, a2, () => {
        let e3 = t2._zod.def.shape[a2];
        return n2 ? n2(e3, a2) : e3;
      }) : f(e2, a2, n2 ? n2(r3.value, a2) : r3.value));
    }
  }
  function p(...e2) {
    let t2 = {};
    for (let r2 of e2) Object.assign(t2, Object.getOwnPropertyDescriptors(r2));
    return Object.defineProperties({}, t2);
  }
  function v(e2) {
    return "object" == typeof e2 && null !== e2 && !Array.isArray(e2);
  }
  function g(e2) {
    if (false === v(e2)) return false;
    let t2 = e2.constructor;
    if (void 0 === t2 || "function" != typeof t2) return true;
    let r2 = t2.prototype;
    return false !== v(r2) && false !== Object.prototype.hasOwnProperty.call(r2, "isPrototypeOf");
  }
  function b(e2, t2, r2) {
    let n2 = new e2._zod.constr(t2 ?? e2._zod.def);
    return (!t2 || r2?.parent) && (n2._zod.parent = e2), n2;
  }
  function y(e2) {
    return "bigint" == typeof e2 ? e2.toString() + "n" : "string" == typeof e2 ? `"${e2}"` : `${e2}`;
  }
  function h(e2, t2) {
    let r2 = c(e2), n2 = [];
    for (let e3 of Reflect.ownKeys(t2)) {
      if (!Object.getOwnPropertyDescriptor(r2, e3)?.enumerable) throw Error(`Unrecognized key: "${String(e3)}"`);
      t2[e3] && n2.push(e3);
    }
    return n2;
  }
  function _(e2, t2) {
    let r2 = {};
    m(r2, e2, Reflect.ownKeys(c(e2)));
    for (let e3 of Reflect.ownKeys(t2)) {
      let n2 = Object.getOwnPropertyDescriptor(t2, e3);
      n2.enumerable && (n2.get ? d(r2, e3, () => t2[e3]) : f(r2, e3, n2.value));
    }
    return r2;
  }
  function $(e2) {
    return "string" == typeof e2 ? e2 : e2?.message;
  }
  r.captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (...e2) => {
  }, r.allowsEval = o(() => {
    if (i.globalConfig.jitless || "u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return false;
    try {
      return Function(""), true;
    } catch (e2) {
      return false;
    }
  }), r.getParsedType = (e2) => {
    let t2 = typeof e2;
    switch (t2) {
      case "undefined":
        return "undefined";
      case "string":
        return "string";
      case "number":
        return Number.isNaN(e2) ? "nan" : "number";
      case "boolean":
        return "boolean";
      case "function":
        return "function";
      case "bigint":
        return "bigint";
      case "symbol":
        return "symbol";
      case "object":
        if (Array.isArray(e2)) return "array";
        if (null === e2) return "null";
        if (e2.then && "function" == typeof e2.then && e2.catch && "function" == typeof e2.catch) return "promise";
        if ("u" > typeof Map && e2 instanceof Map) return "map";
        if ("u" > typeof Set && e2 instanceof Set) return "set";
        if ("u" > typeof Date && e2 instanceof Date) return "date";
        if ("u" > typeof File && e2 instanceof File) return "file";
        return "object";
      default:
        throw Error(`Unknown data type: ${t2}`);
    }
  }, r.propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]), r.primitiveTypes = /* @__PURE__ */ new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]), r.NUMBER_FORMAT_RANGES = { safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER], int32: [-2147483648, 2147483647], uint32: [0, 4294967295], float32: [-34028234663852886e22, 34028234663852886e22], float64: [-Number.MAX_VALUE, Number.MAX_VALUE] }, r.BIGINT_FORMAT_RANGES = { int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")], uint64: [BigInt(0), BigInt("18446744073709551615")] };
  let x = /[\uD800-\uDBFF]/;
  function O(e2) {
    let t2 = atob(e2), r2 = new Uint8Array(t2.length);
    for (let e3 = 0; e3 < t2.length; e3++) r2[e3] = t2.charCodeAt(e3);
    return r2;
  }
  function w(e2) {
    let t2 = "";
    for (let r2 = 0; r2 < e2.length; r2++) t2 += String.fromCharCode(e2[r2]);
    return btoa(t2);
  }
  function k(e2, t2, r2, n2 = true) {
    return Object.defineProperty(e2, t2, { configurable: true, writable: true, enumerable: n2, value: r2 }), r2;
  }
  r.Class = class {
    constructor(...e2) {
    }
  };
  let I = false, j = { configurable: true, get() {
    I = true;
  } };
  r.CONSTANT_CATCH = "~constantCatch";
  for (var P = Object.getOwnPropertyNames(r), S = 0; S < P.length; S++) {
    var z, Z = Object.getOwnPropertyDescriptor(r, P[S]);
    if (Z && Z.get && Z.configurable) {
      try {
        z = Z.get();
      } catch (e2) {
        continue;
      }
      void 0 !== z && Object.defineProperty(r, P[S], { value: z, writable: false, enumerable: Z.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 763066, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.version = void 0, r.version = { major: 4, minor: 6, patch: 7 };
  for (var n = Object.getOwnPropertyNames(r), i = 0; i < n.length; i++) {
    var a, o = Object.getOwnPropertyDescriptor(r, n[i]);
    if (o && o.get && o.configurable) {
      try {
        a = o.get();
      } catch (e2) {
        continue;
      }
      void 0 !== a && Object.defineProperty(r, n[i], { value: a, writable: false, enumerable: o.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 591569, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.visit = function(e2, t2) {
    let r2 = "function" == typeof t2 ? t2 : (e3, r3) => {
      let n3 = t2[e3._zod.def.type];
      return n3 ? n3(e3, r3) : e3;
    }, n2 = /* @__PURE__ */ new Map();
    return (function e3(t3) {
      let i2 = n2.get(t3);
      if (i2 === l) return new o.$ZodLazy({ type: "lazy", getter: () => n2.get(t3) });
      if (void 0 !== i2) return i2;
      n2.set(t3, l);
      let a2 = (function(t4) {
        let r3 = t4._zod.def;
        switch (r3.type) {
          case "object": {
            let n3 = r3.shape, i3 = Object.keys(n3), a3 = false, o2 = {};
            for (let t5 of i3) {
              let r4 = e3(n3[t5]);
              r4 !== n3[t5] && (a3 = true), o2[t5] = r4;
            }
            let l2 = r3.catchall;
            return r3.catchall && (l2 = e3(r3.catchall)) !== r3.catchall && (a3 = true), a3 ? (0, u.clone)(t4, { ...r3, shape: o2, catchall: l2 }) : t4;
          }
          case "array": {
            let n3 = e3(r3.element);
            return n3 === r3.element ? t4 : (0, u.clone)(t4, { ...r3, element: n3 });
          }
          case "tuple": {
            let n3 = r3.items, i3 = false, a3 = [];
            for (let t5 of n3) {
              let r4 = e3(t5);
              r4 !== t5 && (i3 = true), a3.push(r4);
            }
            let o2 = r3.rest;
            return r3.rest && (o2 = e3(r3.rest)) !== r3.rest && (i3 = true), i3 ? (0, u.clone)(t4, { ...r3, items: a3, rest: o2 }) : t4;
          }
          case "record":
          case "map": {
            let n3 = e3(r3.keyType), i3 = e3(r3.valueType);
            return n3 === r3.keyType && i3 === r3.valueType ? t4 : (0, u.clone)(t4, { ...r3, keyType: n3, valueType: i3 });
          }
          case "set": {
            let n3 = e3(r3.valueType);
            return n3 === r3.valueType ? t4 : (0, u.clone)(t4, { ...r3, valueType: n3 });
          }
          case "union": {
            let n3 = r3.options, i3 = false, a3 = [];
            for (let t5 of n3) {
              let r4 = e3(t5);
              r4 !== t5 && (i3 = true), a3.push(r4);
            }
            return i3 ? (0, u.clone)(t4, { ...r3, options: a3 }) : t4;
          }
          case "intersection": {
            let n3 = e3(r3.left), i3 = e3(r3.right);
            return n3 === r3.left && i3 === r3.right ? t4 : (0, u.clone)(t4, { ...r3, left: n3, right: i3 });
          }
          case "optional":
          case "nullable":
          case "default":
          case "prefault":
          case "catch":
          case "readonly":
          case "nonoptional":
          case "promise":
          case "success": {
            let n3 = e3(r3.innerType);
            return n3 === r3.innerType ? t4 : (0, u.clone)(t4, { ...r3, innerType: n3 });
          }
          case "pipe": {
            let n3 = e3(r3.in), i3 = e3(r3.out);
            return n3 === r3.in && i3 === r3.out ? t4 : (0, u.clone)(t4, { ...r3, in: n3, out: i3 });
          }
          case "function": {
            let n3 = e3(r3.input), i3 = e3(r3.output);
            return n3 === r3.input && i3 === r3.output ? t4 : (0, u.clone)(t4, { ...r3, input: n3, output: i3 });
          }
          case "lazy": {
            let n3 = r3.getter, { _cachedInner: i3, ...a3 } = r3;
            return (0, u.clone)(t4, { ...a3, getter: () => e3(n3()) });
          }
          default:
            return t4;
        }
      })(t3), s2 = r2(a2, a2 !== t3);
      return n2.set(t3, s2), s2;
    })(e2);
  };
  let o = a(e.r(559581)), u = e.r(77331), l = /* @__PURE__ */ Symbol("z.visit/resolving");
  for (var s = Object.getOwnPropertyNames(r), c = 0; c < s.length; c++) {
    var d, f = Object.getOwnPropertyDescriptor(r, s[c]);
    if (f && f.get && f.configurable) {
      try {
        d = f.get();
      } catch (e2) {
        continue;
      }
      void 0 !== d && Object.defineProperty(r, s[c], { value: d, writable: false, enumerable: f.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 192669, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u062D\u0631\u0641", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, file: { unit: "\u0628\u0627\u064A\u062A", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, array: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, set: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" }, map: { unit: "\u0639\u0646\u0635\u0631", verb: "\u0623\u0646 \u064A\u062D\u0648\u064A" } }, t2 = { regex: "\u0645\u062F\u062E\u0644", email: "\u0628\u0631\u064A\u062F \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A", url: "\u0631\u0627\u0628\u0637", emoji: "\u0625\u064A\u0645\u0648\u062C\u064A", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u062A\u0627\u0631\u064A\u062E \u0648\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO", date: "\u062A\u0627\u0631\u064A\u062E \u0628\u0645\u0639\u064A\u0627\u0631 ISO", time: "\u0648\u0642\u062A \u0628\u0645\u0639\u064A\u0627\u0631 ISO", duration: "\u0645\u062F\u0629 \u0628\u0645\u0639\u064A\u0627\u0631 ISO", ipv4: "\u0639\u0646\u0648\u0627\u0646 IPv4", ipv6: "\u0639\u0646\u0648\u0627\u0646 IPv6", mac: "\u0639\u0646\u0648\u0627\u0646 MAC", cidrv4: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv4", cidrv6: "\u0645\u062F\u0649 \u0639\u0646\u0627\u0648\u064A\u0646 \u0628\u0635\u064A\u063A\u0629 IPv6", base64: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64-encoded", base64url: "\u0646\u064E\u0635 \u0628\u062A\u0631\u0645\u064A\u0632 base64url-encoded", json_string: "\u0646\u064E\u0635 \u0639\u0644\u0649 \u0647\u064A\u0626\u0629 JSON", e164: "\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0628\u0645\u0639\u064A\u0627\u0631 E.164", credit_card: "\u0631\u0642\u0645 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0627\u0626\u062A\u0645\u0627\u0646", currency_code: "\u0631\u0645\u0632 \u0627\u0644\u0639\u0645\u0644\u0629", iban: "IBAN", jwt: "JWT", template_literal: "\u0645\u062F\u062E\u0644" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 instanceof ${n2.expected}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${i2}`;
          return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${e3}\u060C \u0648\u0644\u0643\u0646 \u062A\u0645 \u0625\u062F\u062E\u0627\u0644 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0645\u062F\u062E\u0644\u0627\u062A \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644\u0629: \u064A\u0641\u062A\u0631\u0636 \u0625\u062F\u062E\u0627\u0644 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062A\u0648\u0642\u0639 \u0627\u0646\u062A\u0642\u0627\u0621 \u0623\u062D\u062F \u0647\u0630\u0647 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A: ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return ` \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${n2.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${t3} ${n2.maximum.toString()} ${r3.unit ?? "\u0639\u0646\u0635\u0631"}`;
          return `\u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0623\u0646 \u062A\u0643\u0648\u0646 ${n2.origin ?? "\u0627\u0644\u0642\u064A\u0645\u0629"} ${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${n2.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${t3} ${n2.minimum.toString()} ${r3.unit}`;
          return `\u0623\u0635\u063A\u0631 \u0645\u0646 \u0627\u0644\u0644\u0627\u0632\u0645: \u064A\u0641\u062A\u0631\u0636 \u0644\u0640 ${n2.origin} \u0623\u0646 \u064A\u0643\u0648\u0646 ${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0636\u0645\u0651\u064E\u0646 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u0646\u064E\u0635 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0646\u0645\u0637 ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644`;
        case "not_multiple_of":
          return `\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644: \u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0646 \u0645\u0636\u0627\u0639\u0641\u0627\u062A ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u0645\u0639\u0631\u0641${n2.keys.length > 1 ? "\u0627\u062A" : ""} \u063A\u0631\u064A\u0628${n2.keys.length > 1 ? "\u0629" : ""}: ${o.joinValues(n2.keys, "\u060C ")}`;
        case "invalid_key":
          return `\u0645\u0639\u0631\u0641 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644";
        case "invalid_element":
          return `\u0645\u062F\u062E\u0644 \u063A\u064A\u0631 \u0645\u0642\u0628\u0648\u0644 \u0641\u064A ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 979210, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "simvol", verb: "olmal\u0131d\u0131r" }, file: { unit: "bayt", verb: "olmal\u0131d\u0131r" }, array: { unit: "element", verb: "olmal\u0131d\u0131r" }, set: { unit: "element", verb: "olmal\u0131d\u0131r" }, map: { unit: "element", verb: "olmal\u0131d\u0131r" } }, t2 = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", credit_card: "kredit kart\u0131 n\xF6mr\u0259si", currency_code: "valyuta kodu", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n instanceof ${n2.expected}, daxil olan ${i2}`;
          return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${e3}, daxil olan ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Yanl\u0131\u015F d\u0259y\u0259r: g\xF6zl\u0259nil\u0259n ${o.stringifyPrimitive(n2.values[0])}`;
          return `Yanl\u0131\u015F se\xE7im: a\u015Fa\u011F\u0131dak\u0131lardan biri olmal\u0131d\u0131r: ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${n2.origin ?? "d\u0259y\u0259r"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "element"}`;
          return `\xC7ox b\xF6y\xFCk: g\xF6zl\u0259nil\u0259n ${n2.origin ?? "d\u0259y\u0259r"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\xC7ox ki\xE7ik: g\xF6zl\u0259nil\u0259n ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Yanl\u0131\u015F m\u0259tn: "${n2.prefix}" il\u0259 ba\u015Flamal\u0131d\u0131r`;
          if ("ends_with" === n2.format) return `Yanl\u0131\u015F m\u0259tn: "${n2.suffix}" il\u0259 bitm\u0259lidir`;
          if ("includes" === n2.format) return `Yanl\u0131\u015F m\u0259tn: "${n2.includes}" daxil olmal\u0131d\u0131r`;
          if ("regex" === n2.format) return `Yanl\u0131\u015F m\u0259tn: ${n2.pattern} \u015Fablonuna uy\u011Fun olmal\u0131d\u0131r`;
          return `Yanl\u0131\u015F ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Yanl\u0131\u015F \u0259d\u0259d: ${n2.divisor} il\u0259 b\xF6l\xFCn\u0259 bil\u0259n olmal\u0131d\u0131r`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan a\xE7ar${n2.keys.length > 1 ? "lar" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} daxilind\u0259 yanl\u0131\u015F a\xE7ar`;
        case "invalid_union":
        default:
          return "Yanl\u0131\u015F d\u0259y\u0259r";
        case "invalid_element":
          return `${n2.origin} daxilind\u0259 yanl\u0131\u015F d\u0259y\u0259r`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 949580, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: { one: "\u0441\u0456\u043C\u0432\u0430\u043B", few: "\u0441\u0456\u043C\u0432\u0430\u043B\u044B", many: "\u0441\u0456\u043C\u0432\u0430\u043B\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, array: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, set: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, map: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" }, file: { unit: { one: "\u0431\u0430\u0439\u0442", few: "\u0431\u0430\u0439\u0442\u044B", many: "\u0431\u0430\u0439\u0442\u0430\u045E" }, verb: "\u043C\u0435\u0446\u044C" } }, t2 = { regex: "\u0443\u0432\u043E\u0434", email: "email \u0430\u0434\u0440\u0430\u0441", url: "URL", emoji: "\u044D\u043C\u043E\u0434\u0437\u0456", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0430 \u0456 \u0447\u0430\u0441", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0447\u0430\u0441", duration: "ISO \u043F\u0440\u0430\u0446\u044F\u0433\u043B\u0430\u0441\u0446\u044C", ipv4: "IPv4 \u0430\u0434\u0440\u0430\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0430\u0441", mac: "MAC \u0430\u0434\u0440\u0430\u0441", cidrv4: "IPv4 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u044B\u044F\u043F\u0430\u0437\u043E\u043D", base64: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64", base64url: "\u0440\u0430\u0434\u043E\u043A \u0443 \u0444\u0430\u0440\u043C\u0430\u0446\u0435 base64url", json_string: "JSON \u0440\u0430\u0434\u043E\u043A", e164: "\u043D\u0443\u043C\u0430\u0440 E.164", credit_card: "\u043D\u0443\u043C\u0430\u0440 \u043A\u0440\u044D\u0434\u044B\u0442\u043D\u0430\u0439 \u043A\u0430\u0440\u0442\u044B", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B", iban: "IBAN", jwt: "JWT", template_literal: "\u0443\u0432\u043E\u0434" }, r2 = { nan: "NaN", number: "\u043B\u0456\u043A", array: "\u043C\u0430\u0441\u0456\u045E" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F instanceof ${n2.expected}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${i2}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u045E\u0441\u044F ${e3}, \u0430\u0442\u0440\u044B\u043C\u0430\u043D\u0430 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0432\u0430\u0440\u044B\u044F\u043D\u0442: \u0447\u0430\u043A\u0430\u045E\u0441\u044F \u0430\u0434\u0437\u0456\u043D \u0437 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.maximum), r3.unit.one, r3.unit.few, r3.unit.many);
            return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${r3.verb} ${t3}${n2.maximum.toString()} ${e3}`;
          }
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u0432\u044F\u043B\u0456\u043A\u0456: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435"} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.minimum), r3.unit.one, r3.unit.few, r3.unit.many);
            return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${n2.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 ${r3.verb} ${t3}${n2.minimum.toString()} ${e3}`;
          }
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u0430 \u043C\u0430\u043B\u044B: \u0447\u0430\u043A\u0430\u043B\u0430\u0441\u044F, \u0448\u0442\u043E ${n2.origin} \u043F\u0430\u0432\u0456\u043D\u043D\u0430 \u0431\u044B\u0446\u044C ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u043F\u0430\u0447\u044B\u043D\u0430\u0446\u0446\u0430 \u0437 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u0430\u043A\u0430\u043D\u0447\u0432\u0430\u0446\u0446\u0430 \u043D\u0430 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0437\u043C\u044F\u0448\u0447\u0430\u0446\u044C "${n2.includes}"`;
          if ("regex" === n2.format) return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u0440\u0430\u0434\u043E\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0430\u0434\u043F\u0430\u0432\u044F\u0434\u0430\u0446\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${n2.pattern}`;
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043B\u0456\u043A: \u043F\u0430\u0432\u0456\u043D\u0435\u043D \u0431\u044B\u0446\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0441\u043F\u0430\u0437\u043D\u0430\u043D\u044B ${n2.keys.length > 1 ? "\u043A\u043B\u044E\u0447\u044B" : "\u043A\u043B\u044E\u0447"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u043A\u043B\u044E\u0447 \u0443 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u044B \u045E\u0432\u043E\u0434";
        case "invalid_element":
          return `\u041D\u044F\u043F\u0440\u0430\u0432\u0456\u043B\u044C\u043D\u0430\u0435 \u0437\u043D\u0430\u0447\u044D\u043D\u043D\u0435 \u045E ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  function u(e2, t2, r2, n2) {
    let i2 = Math.abs(e2), a2 = i2 % 10, o2 = i2 % 100;
    return o2 >= 11 && o2 <= 19 ? n2 : 1 === a2 ? t2 : a2 >= 2 && a2 <= 4 ? r2 : n2;
  }
  t.exports = r.default;
}, 778689, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, file: { unit: "\u0431\u0430\u0439\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, array: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, set: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" }, map: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430", verb: "\u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430" } }, t2 = { regex: "\u0432\u0445\u043E\u0434", email: "\u0438\u043C\u0435\u0439\u043B \u0430\u0434\u0440\u0435\u0441", url: "URL", emoji: "\u0435\u043C\u043E\u0434\u0436\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0432\u0440\u0435\u043C\u0435", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0432\u0440\u0435\u043C\u0435", duration: "ISO \u043F\u0440\u043E\u0434\u044A\u043B\u0436\u0438\u0442\u0435\u043B\u043D\u043E\u0441\u0442", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441", mac: "MAC \u0430\u0434\u0440\u0435\u0441", cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", base64: "base64-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437", base64url: "base64url-\u043A\u043E\u0434\u0438\u0440\u0430\u043D \u043D\u0438\u0437", json_string: "JSON \u043D\u0438\u0437", e164: "E.164 \u043D\u043E\u043C\u0435\u0440", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0430", currency_code: "\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0445\u043E\u0434" }, r2 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0438\u0432" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D instanceof ${n2.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${i2}`;
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${e3}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434: \u043E\u0447\u0430\u043A\u0432\u0430\u043D ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u043E\u043F\u0446\u0438\u044F: \u043E\u0447\u0430\u043A\u0432\u0430\u043D\u043E \u0435\u0434\u043D\u043E \u043E\u0442 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${n2.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`;
          return `\u0422\u0432\u044A\u0440\u0434\u0435 \u0433\u043E\u043B\u044F\u043C\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${n2.origin ?? "\u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442"} \u0434\u0430 \u0431\u044A\u0434\u0435 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${n2.origin} \u0434\u0430 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u0422\u0432\u044A\u0440\u0434\u0435 \u043C\u0430\u043B\u043A\u043E: \u043E\u0447\u0430\u043A\u0432\u0430 \u0441\u0435 ${n2.origin} \u0434\u0430 \u0431\u044A\u0434\u0435 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format": {
          if ("starts_with" === n2.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u0432\u0430 \u0441 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0437\u0430\u0432\u044A\u0440\u0448\u0432\u0430 \u0441 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0432\u043A\u043B\u044E\u0447\u0432\u0430 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043D\u0438\u0437: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0441\u044A\u0432\u043F\u0430\u0434\u0430 \u0441 ${n2.pattern}`;
          let e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D";
          return "emoji" === n2.format && (e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "datetime" === n2.format && (e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "date" === n2.format && (e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), "time" === n2.format && (e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E"), "duration" === n2.format && (e3 = "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430"), `${e3} ${t2[n2.format] ?? n2.format}`;
        }
        case "not_multiple_of":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u043E \u0447\u0438\u0441\u043B\u043E: \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0431\u044A\u0434\u0435 \u043A\u0440\u0430\u0442\u043D\u043E \u043D\u0430 ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0437\u043F\u043E\u0437\u043D\u0430\u0442${n2.keys.length > 1 ? "\u0438" : ""} \u043A\u043B\u044E\u0447${n2.keys.length > 1 ? "\u043E\u0432\u0435" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043A\u043B\u044E\u0447 \u0432 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0432\u0445\u043E\u0434";
        case "invalid_element":
          return `\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0441\u0442\u043E\u0439\u043D\u043E\u0441\u0442 \u0432 ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 116420, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0985\u0995\u09CD\u09B7\u09B0", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, file: { unit: "\u09AC\u09BE\u0987\u099F", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, array: { unit: "\u0986\u0987\u099F\u09C7\u09AE", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, set: { unit: "\u0986\u0987\u099F\u09C7\u09AE", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" }, map: { unit: "\u098F\u09A8\u09CD\u099F\u09CD\u09B0\u09BF", verb: "\u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7" } }, t2 = { regex: "\u0987\u09A8\u09AA\u09C1\u099F", email: "\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", url: "URL", emoji: "\u0987\u09AE\u09CB\u099C\u09BF", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u09A4\u09BE\u09B0\u09BF\u0996 \u0993 \u09B8\u09AE\u09AF\u09BC", date: "ISO \u09A4\u09BE\u09B0\u09BF\u0996", time: "ISO \u09B8\u09AE\u09AF\u09BC", duration: "ISO \u09B8\u09AE\u09AF\u09BC\u0995\u09BE\u09B2", ipv4: "IPv4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", ipv6: "IPv6 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", mac: "MAC \u09A0\u09BF\u0995\u09BE\u09A8\u09BE", cidrv4: "IPv4 \u09B0\u09C7\u099E\u09CD\u099C", cidrv6: "IPv6 \u09B0\u09C7\u099E\u09CD\u099C", base64: "base64-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", base64url: "base64url-\u098F\u09A8\u0995\u09CB\u09A1\u09C7\u09A1 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", json_string: "JSON \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982", e164: "E.164 \u09A8\u09AE\u09CD\u09AC\u09B0", credit_card: "\u0995\u09CD\u09B0\u09C7\u09A1\u09BF\u099F \u0995\u09BE\u09B0\u09CD\u09A1 \u09A8\u09AE\u09CD\u09AC\u09B0", currency_code: "\u09AE\u09C1\u09A6\u09CD\u09B0\u09BE \u0995\u09CB\u09A1", iban: "IBAN", jwt: "JWT", template_literal: "\u0987\u09A8\u09AA\u09C1\u099F" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${e3}, \u09AA\u09CD\u09B0\u09BE\u09AA\u09CD\u09A4 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F: \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0985\u09AC\u09C8\u09A7 \u0985\u09AA\u09B6\u09A8: ${o.joinValues(n2.values, " | ")} \u098F\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${n2.origin ?? "\u09AE\u09BE\u09A8"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u098F\u09B2\u09BF\u09AE\u09C7\u09A8\u09CD\u099F"} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09A8\u09C7\u0995 \u09AC\u09A1\u09BC: ${n2.origin ?? "\u09AE\u09BE\u09A8"} ${t3}${n2.maximum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09A8\u09C7\u0995 \u099B\u09CB\u099F: ${n2.origin} ${t3}${n2.minimum.toString()} \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${n2.prefix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C1\u09B0\u09C1 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("ends_with" === n2.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${n2.suffix}" \u09A6\u09BF\u09AF\u09BC\u09C7 \u09B6\u09C7\u09B7 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("includes" === n2.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: "${n2.includes}" \u0985\u09A8\u09CD\u09A4\u09B0\u09CD\u09AD\u09C1\u0995\u09CD\u09A4 \u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          if ("regex" === n2.format) return `\u0985\u09AC\u09C8\u09A7 \u09B8\u09CD\u099F\u09CD\u09B0\u09BF\u0982: ${n2.pattern} \u09AA\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09CD\u09A8 \u09AE\u09BF\u09B2\u09A4\u09C7 \u09B9\u09AC\u09C7`;
          return `\u0985\u09AC\u09C8\u09A7 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0985\u09AC\u09C8\u09A7 \u09A8\u09AE\u09CD\u09AC\u09B0: ${n2.divisor} \u098F\u09B0 \u0997\u09C1\u09A3\u09BF\u09A4\u0995 \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7`;
        case "unrecognized_keys":
          return `\u0985\u099A\u09C7\u09A8\u09BE \u0995\u09C0${n2.keys.length > 1 ? "\u0997\u09C1\u09B2\u09CB" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} \u098F \u0985\u09AC\u09C8\u09A7 \u0995\u09C0`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0985\u09AC\u09C8\u09A7 \u09A1\u09BF\u09B8\u0995\u09CD\u09B0\u09BF\u09AE\u09BF\u09A8\u09C7\u099F\u09B0 \u09AE\u09BE\u09A8\u0964 \u09AA\u09CD\u09B0\u09A4\u09CD\u09AF\u09BE\u09B6\u09BF\u09A4 ${e3}`;
          }
          return "\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F";
        case "invalid_element":
          return `${n2.origin} \u098F \u0985\u09AC\u09C8\u09A7 \u09AE\u09BE\u09A8`;
        default:
          return "\u0985\u09AC\u09C8\u09A7 \u0987\u09A8\u09AA\u09C1\u099F";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 128453, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "car\xE0cters", verb: "contenir" }, file: { unit: "bytes", verb: "contenir" }, array: { unit: "elements", verb: "contenir" }, set: { unit: "elements", verb: "contenir" }, map: { unit: "elements", verb: "contenir" } }, t2 = { regex: "entrada", email: "adre\xE7a electr\xF2nica", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data i hora ISO", date: "data ISO", time: "hora ISO", duration: "durada ISO", ipv4: "adre\xE7a IPv4", ipv6: "adre\xE7a IPv6", mac: "adre\xE7a MAC", cidrv4: "rang IPv4", cidrv6: "rang IPv6", base64: "cadena codificada en base64", base64url: "cadena codificada en base64url", json_string: "cadena JSON", e164: "n\xFAmero E.164", credit_card: "n\xFAmero de targeta de cr\xE8dit", currency_code: "codi de moneda", iban: "IBAN", jwt: "JWT", template_literal: "entrada" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Tipus inv\xE0lid: s'esperava instanceof ${n2.expected}, s'ha rebut ${i2}`;
          return `Tipus inv\xE0lid: s'esperava ${e3}, s'ha rebut ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Valor inv\xE0lid: s'esperava ${o.stringifyPrimitive(n2.values[0])}`;
          return `Opci\xF3 inv\xE0lida: s'esperava una de ${o.joinValues(n2.values, " o ")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "com a m\xE0xim" : "menys de", r3 = e2[n2.origin] ?? null;
          if (r3) return `Massa gran: s'esperava que ${n2.origin ?? "el valor"} contingu\xE9s ${t3} ${n2.maximum.toString()} ${r3.unit ?? "elements"}`;
          return `Massa gran: s'esperava que ${n2.origin ?? "el valor"} fos ${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? "com a m\xEDnim" : "m\xE9s de", r3 = e2[n2.origin] ?? null;
          if (r3) return `Massa petit: s'esperava que ${n2.origin} contingu\xE9s ${t3} ${n2.minimum.toString()} ${r3.unit}`;
          return `Massa petit: s'esperava que ${n2.origin} fos ${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Format inv\xE0lid: ha de comen\xE7ar amb "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Format inv\xE0lid: ha d'acabar amb "${n2.suffix}"`;
          if ("includes" === n2.format) return `Format inv\xE0lid: ha d'incloure "${n2.includes}"`;
          if ("regex" === n2.format) return `Format inv\xE0lid: ha de coincidir amb el patr\xF3 ${n2.pattern}`;
          return `Format inv\xE0lid per a ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `N\xFAmero inv\xE0lid: ha de ser m\xFAltiple de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Clau${n2.keys.length > 1 ? "s" : ""} no reconeguda${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Clau inv\xE0lida a ${n2.origin}`;
        case "invalid_union":
        default:
          return "Entrada inv\xE0lida";
        case "invalid_element":
          return `Element inv\xE0lid a ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 259874, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u067E\u06CC\u062A", verb: "\u0628\u06CE\u062A" }, file: { unit: "\u0628\u0627\u06CC\u062A", verb: "\u0628\u06CE\u062A" }, array: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" }, set: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" }, map: { unit: "\u062F\u0627\u0646\u06D5", verb: "\u0628\u06CE\u062A" } }, t2 = { regex: "regex", email: "\u0626\u06CC\u0645\u06D5\u06CC\u06B5", url: "\u0628\u06D5\u0633\u062A\u06D5\u0631 (URL)", emoji: "\u0626\u06CC\u0645\u06C6\u062C\u06CC", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0695\u06CE\u06A9\u06D5\u0648\u062A \u0648 \u06A9\u0627\u062A", date: "\u0695\u06CE\u06A9\u06D5\u0648\u062A", time: "\u06A9\u0627\u062A", duration: "\u0645\u0627\u0648\u06D5", ipv4: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC IPv4", ipv6: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC IPv6", mac: "\u0646\u0627\u0648\u0646\u06CC\u0634\u0627\u0646\u06CC MAC", cidrv4: "\u0645\u06D5\u0648\u062F\u0627\u06CC IPv4", cidrv6: "\u0645\u06D5\u0648\u062F\u0627\u06CC IPv6", base64: "\u062F\u06D5\u0642\u06CC base64", base64url: "\u062F\u06D5\u0642\u06CC base64url", json_string: "\u062F\u06D5\u0642\u06CC JSON", e164: "\u0698\u0645\u0627\u0631\u06D5\u06CC E.164", credit_card: "\u0698\u0645\u0627\u0631\u06D5\u06CC \u06A9\u0627\u0631\u062A\u06CC \u06A9\u0631\u06CE\u062F\u06CC\u062A", currency_code: "\u06A9\u06C6\u062F\u06CC \u062F\u0631\u0627\u0648", iban: "IBAN", jwt: "JWT", template_literal: "\u062A\u06CE\u06A9\u0631\u062F\u06D5" }, r2 = { nan: "NaN", string: "\u0646\u0648\u0648\u0633\u06CC\u0646", number: "\u0698\u0645\u0627\u0631\u06D5", boolean: "boolean", array: "array", object: "object", date: "\u0695\u06CE\u06A9\u06D5\u0648\u062A", integer: "\u0698\u0645\u0627\u0631\u06D5", float: "\u0698\u0645\u0627\u0631\u06D5", null: "null", undefined: "undefined", function: "function", symbol: "symbol", unknown: "unknown", promise: "promise", void: "void", never: "never", map: "map", set: "set" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3, a2 = ["\u0627", "\u0648", "\u06C6", "\u0648\u0648", "\u06D5", "\u06CC", "\u06CE"].some((e4) => i2.endsWith(e4)) ? "\u06CC\u06D5" : "\u06D5", u = /^[a-zA-Z]+$/.test(i2);
          if ("null" === t3 || "undefined" === t3) return "\u062F\u0627\u0648\u0627\u06A9\u0631\u0627\u0648\u06D5";
          return `\u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${e3} \u0628\u06CE\u062A\u060C \u0628\u06D5\u06B5\u0627\u0645 ${i2}${u ? "" : a2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0648\u0633\u062A\u06D5: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 ${o.stringifyPrimitive(n2.values[0])} \u0628\u06CE\u062A`;
          return `\u0647\u06D5\u06B5\u0628\u0698\u0627\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648\u06D5 \u06CC\u06D5\u06A9\u06CE\u06A9 \u0628\u06CE\u062A \u0644\u06D5 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = e2[n2.origin] ?? null;
          if (t3) return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${n2.maximum.toString()} ${t3.unit} ${t3.verb}`;
          return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u0632\u06C6\u0631\u06D5\u0648\u06D5 ${n2.maximum.toString()} \u0628\u06CE\u062A`;
        }
        case "too_small": {
          let t3 = e2[n2.origin] ?? null;
          if (t3) return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${n2.minimum.toString()} ${t3.unit} ${t3.verb}`;
          return `\u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0628\u06D5 \u0644\u0627\u06CC\u06D5\u0646\u06CC \u06A9\u06D5\u0645\u06D5\u0648\u06D5 ${n2.minimum.toString()} \u0628\u06CE\u062A`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u062F\u06D5\u0633\u062A\u067E\u06CE\u0628\u06A9\u0627\u062A \u0628\u06D5 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u06A9\u06C6\u062A\u0627\u06CC\u06CC\u0628\u06CE\u062A \u0628\u06D5 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 "${n2.includes}" \u0644\u06D5\u062E\u06C6\u0628\u06AF\u0631\u06CE\u062A`;
          if ("regex" === n2.format) return `\u062F\u06D5\u0642\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u067E\u06CE\u0648\u06CC\u0633\u062A\u06D5 \u0644\u06D5\u06AF\u06D5\u06B5 \u067E\u0627\u062A\u06CE\u0631\u0646\u06CC ${n2.pattern} \u0628\u06AF\u0648\u0646\u062C\u06CE\u062A`;
          return `\u0628\u06D5\u0647\u0627\u06CC ${t2[n2.format] ?? n2.format} \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`;
        case "not_multiple_of":
          return `\u0698\u0645\u0627\u0631\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A: \u062F\u06D5\u0628\u06CE\u062A \u0686\u06D5\u0646\u062F \u0647\u06CE\u0646\u062F\u06D5 \u0628\u06CE\u062A \u0628\u06C6 ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u06A9\u0644\u06CC\u0644\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u06A9\u0644\u06CC\u0644\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A \u0644\u06D5 ${n2.origin}`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0628\u06D5\u0647\u0627\u06CC \u0646\u06D5\u0646\u0627\u0633\u0631\u0627\u0648 \u0647\u06D5\u06CC\u06D5. \u0628\u06D5\u0647\u0627\u06CC \u0686\u0627\u0648\u06D5\u0695\u0648\u0627\u0646\u06A9\u0631\u0627\u0648: ${e3}`;
          }
          return "\u06CC\u06D5\u06A9\u06AF\u0631\u062A\u0646\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A";
        case "invalid_element":
          return `${n2.origin} \u0628\u06D5\u0647\u0627\u06A9\u06D5 \u0646\u0627\u062F\u0631\u0648\u0633\u062A\u06D5`;
        default:
          return "\u062A\u06CE\u06A9\u0631\u062F\u06D5\u06CC \u0646\u0627\u062F\u0631\u0648\u0633\u062A";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 153477, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "znak\u016F", verb: "m\xEDt" }, file: { unit: "bajt\u016F", verb: "m\xEDt" }, array: { unit: "prvk\u016F", verb: "m\xEDt" }, set: { unit: "prvk\u016F", verb: "m\xEDt" }, map: { unit: "prvk\u016F", verb: "m\xEDt" } }, t2 = { regex: "regul\xE1rn\xED v\xFDraz", email: "e-mailov\xE1 adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "datum a \u010Das ve form\xE1tu ISO", date: "datum ve form\xE1tu ISO", time: "\u010Das ve form\xE1tu ISO", duration: "doba trv\xE1n\xED ISO", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "rozsah IPv4", cidrv6: "rozsah IPv6", base64: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64", base64url: "\u0159et\u011Bzec zak\xF3dovan\xFD ve form\xE1tu base64url", json_string: "\u0159et\u011Bzec ve form\xE1tu JSON", e164: "\u010D\xEDslo E.164", credit_card: "\u010D\xEDslo kreditn\xED karty", currency_code: "k\xF3d m\u011Bny", iban: "IBAN", jwt: "JWT", template_literal: "vstup" }, r2 = { nan: "NaN", number: "\u010D\xEDslo", string: "\u0159et\u011Bzec", function: "funkce", array: "pole" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no instanceof ${n2.expected}, obdr\u017Eeno ${i2}`;
          return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${e3}, obdr\u017Eeno ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Neplatn\xFD vstup: o\u010Dek\xE1v\xE1no ${o.stringifyPrimitive(n2.values[0])}`;
          return `Neplatn\xE1 mo\u017Enost: o\u010Dek\xE1v\xE1na jedna z hodnot ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${n2.origin ?? "hodnota"} mus\xED m\xEDt ${t3}${n2.maximum.toString()} ${r3.unit ?? "prvk\u016F"}`;
          return `Hodnota je p\u0159\xEDli\u0161 velk\xE1: ${n2.origin ?? "hodnota"} mus\xED b\xFDt ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${n2.origin ?? "hodnota"} mus\xED m\xEDt ${t3}${n2.minimum.toString()} ${r3.unit ?? "prvk\u016F"}`;
          return `Hodnota je p\u0159\xEDli\u0161 mal\xE1: ${n2.origin ?? "hodnota"} mus\xED b\xFDt ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED za\u010D\xEDnat na "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED kon\u010Dit na "${n2.suffix}"`;
          if ("includes" === n2.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED obsahovat "${n2.includes}"`;
          if ("regex" === n2.format) return `Neplatn\xFD \u0159et\u011Bzec: mus\xED odpov\xEDdat vzoru ${n2.pattern}`;
          return `Neplatn\xFD form\xE1t ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Neplatn\xE9 \u010D\xEDslo: mus\xED b\xFDt n\xE1sobkem ${n2.divisor}`;
        case "unrecognized_keys":
          return `Nezn\xE1m\xE9 kl\xED\u010De: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Neplatn\xFD kl\xED\u010D v ${n2.origin}`;
        case "invalid_union":
        default:
          return "Neplatn\xFD vstup";
        case "invalid_element":
          return `Neplatn\xE1 hodnota v ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 744002, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "tegn", verb: "havde" }, file: { unit: "bytes", verb: "havde" }, array: { unit: "elementer", verb: "indeholdt" }, set: { unit: "elementer", verb: "indeholdt" }, map: { unit: "elementer", verb: "indeholdt" } }, t2 = { regex: "input", email: "e-mailadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkesl\xE6t", date: "ISO-dato", time: "ISO-klokkesl\xE6t", duration: "ISO-varighed", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spektrum", cidrv6: "IPv6-spektrum", base64: "base64-kodet streng", base64url: "base64url-kodet streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kreditkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", string: "streng", number: "tal", boolean: "boolean", array: "liste", object: "objekt", set: "s\xE6t", file: "fil" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ugyldigt input: forventede instanceof ${n2.expected}, fik ${i2}`;
          return `Ugyldigt input: forventede ${e3}, fik ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ugyldig v\xE6rdi: forventede ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ugyldigt valg: forventede en af f\xF8lgende ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `For stor: forventede ${a2 ?? "value"} ${i2.verb} ${t3} ${n2.maximum.toString()} ${i2.unit ?? "elementer"}`;
          return `For stor: forventede ${a2 ?? "value"} havde ${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `For lille: forventede ${a2} ${i2.verb} ${t3} ${n2.minimum.toString()} ${i2.unit}`;
          return `For lille: forventede ${a2} havde ${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ugyldig streng: skal starte med "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Ugyldig streng: skal ende med "${n2.suffix}"`;
          if ("includes" === n2.format) return `Ugyldig streng: skal indeholde "${n2.includes}"`;
          if ("regex" === n2.format) return `Ugyldig streng: skal matche m\xF8nsteret ${n2.pattern}`;
          return `Ugyldig ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ugyldigt tal: skal v\xE6re deleligt med ${n2.divisor}`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Ukendte n\xF8gler" : "Ukendt n\xF8gle"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8gle i ${n2.origin}`;
        case "invalid_union":
          return "Ugyldigt input: matcher ingen af de tilladte typer";
        case "invalid_element":
          return `Ugyldig v\xE6rdi i ${n2.origin}`;
        default:
          return "Ugyldigt input";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 293670, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "Zeichen", verb: "zu haben" }, file: { unit: "Bytes", verb: "zu haben" }, array: { unit: "Elemente", verb: "zu haben" }, set: { unit: "Elemente", verb: "zu haben" }, map: { unit: "Elemente", verb: "zu haben" } }, t2 = { regex: "Eingabe", email: "E-Mail-Adresse", url: "URL", emoji: "Emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-Datum und -Uhrzeit", date: "ISO-Datum", time: "ISO-Uhrzeit", duration: "ISO-Dauer", ipv4: "IPv4-Adresse", ipv6: "IPv6-Adresse", mac: "MAC-Adresse", cidrv4: "IPv4-Bereich", cidrv6: "IPv6-Bereich", base64: "Base64-codierter String", base64url: "Base64-URL-codierter String", json_string: "JSON-String", e164: "E.164-Nummer", credit_card: "Kreditkartennummer", currency_code: "W\xE4hrungscode", iban: "IBAN", jwt: "JWT", template_literal: "Eingabe" }, r2 = { nan: "NaN", number: "Zahl", array: "Array" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ung\xFCltige Eingabe: erwartet instanceof ${n2.expected}, erhalten ${i2}`;
          return `Ung\xFCltige Eingabe: erwartet ${e3}, erhalten ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ung\xFCltige Eingabe: erwartet ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ung\xFCltige Option: erwartet eine von ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Zu gro\xDF: erwartet, dass ${n2.origin ?? "Wert"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "Elemente"} hat`;
          return `Zu gro\xDF: erwartet, dass ${n2.origin ?? "Wert"} ${t3}${n2.maximum.toString()} ist`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Zu klein: erwartet, dass ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} hat`;
          return `Zu klein: erwartet, dass ${n2.origin} ${t3}${n2.minimum.toString()} ist`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ung\xFCltiger String: muss mit "${n2.prefix}" beginnen`;
          if ("ends_with" === n2.format) return `Ung\xFCltiger String: muss mit "${n2.suffix}" enden`;
          if ("includes" === n2.format) return `Ung\xFCltiger String: muss "${n2.includes}" enthalten`;
          if ("regex" === n2.format) return `Ung\xFCltiger String: muss dem Muster ${n2.pattern} entsprechen`;
          return `Ung\xFCltig: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ung\xFCltige Zahl: muss ein Vielfaches von ${n2.divisor} sein`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Unbekannte Schl\xFCssel" : "Unbekannter Schl\xFCssel"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ung\xFCltiger Schl\xFCssel in ${n2.origin}`;
        case "invalid_union":
        default:
          return "Ung\xFCltige Eingabe";
        case "invalid_element":
          return `Ung\xFCltiger Wert in ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 731353, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u03C7\u03B1\u03C1\u03B1\u03BA\u03C4\u03AE\u03C1\u03B5\u03C2", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, file: { unit: "bytes", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, array: { unit: "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, set: { unit: "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" }, map: { unit: "\u03BA\u03B1\u03C4\u03B1\u03C7\u03C9\u03C1\u03AE\u03C3\u03B5\u03B9\u03C2", verb: "\u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9" } }, t2 = { regex: "\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2", email: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1 \u03BA\u03B1\u03B9 \u03CE\u03C1\u03B1", date: "ISO \u03B7\u03BC\u03B5\u03C1\u03BF\u03BC\u03B7\u03BD\u03AF\u03B1", time: "ISO \u03CE\u03C1\u03B1", duration: "ISO \u03B4\u03B9\u03AC\u03C1\u03BA\u03B5\u03B9\u03B1", ipv4: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv4", ipv6: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 IPv6", mac: "\u03B4\u03B9\u03B5\u03CD\u03B8\u03C5\u03BD\u03C3\u03B7 MAC", cidrv4: "\u03B5\u03CD\u03C1\u03BF\u03C2 IPv4", cidrv6: "\u03B5\u03CD\u03C1\u03BF\u03C2 IPv6", base64: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64", base64url: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC \u03BA\u03C9\u03B4\u03B9\u03BA\u03BF\u03C0\u03BF\u03B9\u03B7\u03BC\u03AD\u03BD\u03B7 \u03C3\u03B5 base64url", json_string: "\u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC JSON", e164: "\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 E.164", credit_card: "\u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2 \u03C0\u03B9\u03C3\u03C4\u03C9\u03C4\u03B9\u03BA\u03AE\u03C2 \u03BA\u03AC\u03C1\u03C4\u03B1\u03C2", currency_code: "\u03BA\u03C9\u03B4\u03B9\u03BA\u03CC\u03C2 \u03BD\u03BF\u03BC\u03AF\u03C3\u03BC\u03B1\u03C4\u03BF\u03C2", iban: "IBAN", jwt: "JWT", template_literal: "\u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if ("string" == typeof n2.expected && /^[A-Z]/.test(n2.expected)) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD instanceof ${n2.expected}, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${i2}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${e3}, \u03BB\u03AE\u03C6\u03B8\u03B7\u03BA\u03B5 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03C0\u03B9\u03BB\u03BF\u03B3\u03AE: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD \u03AD\u03BD\u03B1 \u03B1\u03C0\u03CC ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${n2.origin ?? "\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u03C3\u03C4\u03BF\u03B9\u03C7\u03B5\u03AF\u03B1"}`;
          return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B5\u03B3\u03AC\u03BB\u03BF: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${n2.origin ?? "\u03C4\u03B9\u03BC\u03AE"} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${n2.origin} \u03BD\u03B1 \u03AD\u03C7\u03B5\u03B9 ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u03A0\u03BF\u03BB\u03CD \u03BC\u03B9\u03BA\u03C1\u03CC: \u03B1\u03BD\u03B1\u03BC\u03B5\u03BD\u03CC\u03C4\u03B1\u03BD ${n2.origin} \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03BE\u03B5\u03BA\u03B9\u03BD\u03AC \u03BC\u03B5 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B5\u03BB\u03B5\u03B9\u03CE\u03BD\u03B5\u03B9 \u03BC\u03B5 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C0\u03B5\u03C1\u03B9\u03AD\u03C7\u03B5\u03B9 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C3\u03C5\u03BC\u03B2\u03BF\u03BB\u03BF\u03C3\u03B5\u03B9\u03C1\u03AC: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03C4\u03B1\u03B9\u03C1\u03B9\u03AC\u03B6\u03B5\u03B9 \u03BC\u03B5 \u03C4\u03BF \u03BC\u03BF\u03C4\u03AF\u03B2\u03BF ${n2.pattern}`;
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF\u03C2 \u03B1\u03C1\u03B9\u03B8\u03BC\u03CC\u03C2: \u03C0\u03C1\u03AD\u03C0\u03B5\u03B9 \u03BD\u03B1 \u03B5\u03AF\u03BD\u03B1\u03B9 \u03C0\u03BF\u03BB\u03BB\u03B1\u03C0\u03BB\u03AC\u03C3\u03B9\u03BF \u03C4\u03BF\u03C5 ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u0386\u03B3\u03BD\u03C9\u03C3\u03C4${n2.keys.length > 1 ? "\u03B1" : "\u03BF"} \u03BA\u03BB\u03B5\u03B9\u03B4${n2.keys.length > 1 ? "\u03B9\u03AC" : "\u03AF"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03BF \u03BA\u03BB\u03B5\u03B9\u03B4\u03AF \u03C3\u03C4\u03BF ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03B5\u03AF\u03C3\u03BF\u03B4\u03BF\u03C2";
        case "invalid_element":
          return `\u039C\u03B7 \u03AD\u03B3\u03BA\u03C5\u03C1\u03B7 \u03C4\u03B9\u03BC\u03AE \u03C3\u03C4\u03BF ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 574887, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e2 = { string: { unit: "characters", verb: "to have" }, file: { unit: "bytes", verb: "to have" }, array: { unit: "items", verb: "to have" }, set: { unit: "items", verb: "to have" }, map: { unit: "entries", verb: "to have" } }, t2 = { regex: "input", email: "email address", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datetime", date: "ISO date", time: "ISO time", duration: "ISO duration", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded string", base64url: "base64url-encoded string", json_string: "JSON string", e164: "E.164 number", currency_code: "currency code", credit_card: "credit card number", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN" };
      function n2(e3, t3) {
        return "number" !== e3 || "number" != typeof t3 || Number.isFinite(t3) ? r2[e3] ?? e3 : String(t3);
      }
      return (r3) => {
        switch (r3.code) {
          case "invalid_type": {
            let e3 = n2(r3.expected), t3 = n2(o.parsedType(r3.input), r3.input);
            return `Invalid input: expected ${e3}, received ${t3}`;
          }
          case "invalid_value":
            if (1 === r3.values.length) return `Invalid input: expected ${o.stringifyPrimitive(r3.values[0])}`;
            return `Invalid option: expected one of ${o.joinValues(r3.values, "|")}`;
          case "too_big": {
            let t3 = r3.exact ? "exactly " : r3.inclusive ? "<=" : "<", n3 = e2[r3.origin] ?? null;
            if (n3) return `Too big: expected ${r3.origin ?? "value"} to have ${t3}${r3.maximum.toString()} ${n3.unit ?? "elements"}`;
            return `Too big: expected ${r3.origin ?? "value"} to be ${t3}${r3.maximum.toString()}`;
          }
          case "too_small": {
            let t3 = r3.exact ? "exactly " : r3.inclusive ? ">=" : ">", n3 = e2[r3.origin] ?? null;
            if (n3) return `Too small: expected ${r3.origin} to have ${t3}${r3.minimum.toString()} ${n3.unit}`;
            return `Too small: expected ${r3.origin} to be ${t3}${r3.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === r3.format) return `Invalid string: must start with "${r3.prefix}"`;
            if ("ends_with" === r3.format) return `Invalid string: must end with "${r3.suffix}"`;
            if ("includes" === r3.format) return `Invalid string: must include "${r3.includes}"`;
            if ("regex" === r3.format) return `Invalid string: must match pattern ${r3.pattern}`;
            return `Invalid ${t2[r3.format] ?? r3.format}`;
          case "not_multiple_of":
            return `Invalid number: must be a multiple of ${r3.divisor}`;
          case "unrecognized_keys":
            return `Unrecognized key${r3.keys.length > 1 ? "s" : ""}: ${o.joinValues(r3.keys, ", ")}`;
          case "invalid_key":
            return `Invalid key in ${r3.origin}`;
          case "invalid_union":
            if (r3.options && Array.isArray(r3.options) && r3.options.length > 0) {
              let e3 = r3.options.map((e4) => `'${e4}'`).join(" | ");
              return `Invalid discriminator value. Expected ${e3}`;
            }
            if (false === r3.inclusive) return "Invalid input: more than one option matched";
            return "Invalid input";
          case "invalid_element":
            return `Invalid value in ${r3.origin}`;
          default:
            return "Invalid input";
        }
      };
    })() };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 74007, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "karaktrojn", verb: "havi" }, file: { unit: "bajtojn", verb: "havi" }, array: { unit: "elementojn", verb: "havi" }, set: { unit: "elementojn", verb: "havi" }, map: { unit: "elementojn", verb: "havi" } }, t2 = { regex: "enigo", email: "retadreso", url: "URL", emoji: "emo\u011Dio", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-datotempo", date: "ISO-dato", time: "ISO-tempo", duration: "ISO-da\u016Dro", ipv4: "IPv4-adreso", ipv6: "IPv6-adreso", mac: "MAC-adreso", cidrv4: "IPv4-rango", cidrv6: "IPv6-rango", base64: "64-ume kodita karaktraro", base64url: "URL-64-ume kodita karaktraro", json_string: "JSON-karaktraro", e164: "E.164-nombro", credit_card: "kreditkarta numero", currency_code: "valuta kodo", iban: "IBAN", jwt: "JWT", template_literal: "enigo" }, r2 = { nan: "NaN", number: "nombro", array: "tabelo", null: "senvalora" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Nevalida enigo: atendi\u011Dis instanceof ${n2.expected}, ricevi\u011Dis ${i2}`;
          return `Nevalida enigo: atendi\u011Dis ${e3}, ricevi\u011Dis ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Nevalida enigo: atendi\u011Dis ${o.stringifyPrimitive(n2.values[0])}`;
          return `Nevalida opcio: atendi\u011Dis unu el ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Tro granda: atendi\u011Dis ke ${n2.origin ?? "valoro"} havu ${t3}${n2.maximum.toString()} ${r3.unit ?? "elementojn"}`;
          return `Tro granda: atendi\u011Dis ke ${n2.origin ?? "valoro"} havu ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Tro malgranda: atendi\u011Dis ke ${n2.origin} havu ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Tro malgranda: atendi\u011Dis ke ${n2.origin} estu ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Nevalida karaktraro: devas komenci\u011Di per "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Nevalida karaktraro: devas fini\u011Di per "${n2.suffix}"`;
          if ("includes" === n2.format) return `Nevalida karaktraro: devas inkluzivi "${n2.includes}"`;
          if ("regex" === n2.format) return `Nevalida karaktraro: devas kongrui kun la modelo ${n2.pattern}`;
          return `Nevalida ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Nevalida nombro: devas esti oblo de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Nekonata${n2.keys.length > 1 ? "j" : ""} \u015Dlosilo${n2.keys.length > 1 ? "j" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Nevalida \u015Dlosilo en ${n2.origin}`;
        case "invalid_union":
        default:
          return "Nevalida enigo";
        case "invalid_element":
          return `Nevalida valoro en ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 918183, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "caracteres", verb: "tener" }, file: { unit: "bytes", verb: "tener" }, array: { unit: "elementos", verb: "tener" }, set: { unit: "elementos", verb: "tener" } }, t2 = { regex: "entrada", email: "direcci\xF3n de correo electr\xF3nico", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "fecha y hora ISO", date: "fecha ISO", time: "hora ISO", duration: "duraci\xF3n ISO", ipv4: "direcci\xF3n IPv4", ipv6: "direcci\xF3n IPv6", mac: "direcci\xF3n MAC", cidrv4: "rango IPv4", cidrv6: "rango IPv6", base64: "cadena codificada en base64", base64url: "URL codificada en base64", json_string: "cadena JSON", e164: "n\xFAmero E.164", credit_card: "n\xFAmero de tarjeta de cr\xE9dito", currency_code: "c\xF3digo de moneda", iban: "IBAN", jwt: "JWT", template_literal: "entrada" }, r2 = { nan: "NaN", string: "texto", number: "n\xFAmero", boolean: "booleano", array: "arreglo", object: "objeto", set: "conjunto", file: "archivo", date: "fecha", bigint: "n\xFAmero grande", symbol: "s\xEDmbolo", undefined: "indefinido", null: "nulo", function: "funci\xF3n", map: "mapa", record: "registro", tuple: "tupla", enum: "enumeraci\xF3n", union: "uni\xF3n", literal: "literal", promise: "promesa", void: "vac\xEDo", never: "nunca", unknown: "desconocido", any: "cualquiera" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Entrada inv\xE1lida: se esperaba instanceof ${n2.expected}, recibido ${i2}`;
          return `Entrada inv\xE1lida: se esperaba ${e3}, recibido ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Entrada inv\xE1lida: se esperaba ${o.stringifyPrimitive(n2.values[0])}`;
          return `Opci\xF3n inv\xE1lida: se esperaba una de ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `Demasiado grande: se esperaba que ${a2 ?? "valor"} tuviera ${t3}${n2.maximum.toString()} ${i2.unit ?? "elementos"}`;
          return `Demasiado grande: se esperaba que ${a2 ?? "valor"} fuera ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `Demasiado peque\xF1o: se esperaba que ${a2} tuviera ${t3}${n2.minimum.toString()} ${i2.unit}`;
          return `Demasiado peque\xF1o: se esperaba que ${a2} fuera ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Cadena inv\xE1lida: debe comenzar con "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Cadena inv\xE1lida: debe terminar en "${n2.suffix}"`;
          if ("includes" === n2.format) return `Cadena inv\xE1lida: debe incluir "${n2.includes}"`;
          if ("regex" === n2.format) return `Cadena inv\xE1lida: debe coincidir con el patr\xF3n ${n2.pattern}`;
          return `Inv\xE1lido ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `N\xFAmero inv\xE1lido: debe ser m\xFAltiplo de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Llave${n2.keys.length > 1 ? "s" : ""} desconocida${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Llave inv\xE1lida en ${r2[n2.origin] ?? n2.origin}`;
        case "invalid_union":
        default:
          return "Entrada inv\xE1lida";
        case "invalid_element":
          return `Valor inv\xE1lido en ${r2[n2.origin] ?? n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 593369, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u06A9\u0627\u0631\u0627\u06A9\u062A\u0631", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, file: { unit: "\u0628\u0627\u06CC\u062A", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, array: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, set: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" }, map: { unit: "\u0622\u06CC\u062A\u0645", verb: "\u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F" } }, t2 = { regex: "\u0648\u0631\u0648\u062F\u06CC", email: "\u0622\u062F\u0631\u0633 \u0627\u06CC\u0645\u06CC\u0644", url: "URL", emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", date: "\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u0632\u0648", time: "\u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", duration: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u06CC\u0632\u0648", ipv4: "IPv4 \u0622\u062F\u0631\u0633", ipv6: "IPv6 \u0622\u062F\u0631\u0633", mac: "MAC \u0622\u062F\u0631\u0633", cidrv4: "IPv4 \u062F\u0627\u0645\u0646\u0647", cidrv6: "IPv6 \u062F\u0627\u0645\u0646\u0647", base64: "base64-encoded \u0631\u0634\u062A\u0647", base64url: "base64url-encoded \u0631\u0634\u062A\u0647", json_string: "JSON \u0631\u0634\u062A\u0647", e164: "E.164 \u0639\u062F\u062F", credit_card: "\u0634\u0645\u0627\u0631\u0647 \u06A9\u0627\u0631\u062A \u0627\u0639\u062A\u0628\u0627\u0631\u06CC", currency_code: "\u06A9\u062F \u0627\u0631\u0632", iban: "IBAN", jwt: "JWT", template_literal: "\u0648\u0631\u0648\u062F\u06CC" }, r2 = { nan: "NaN", number: "\u0639\u062F\u062F", array: "\u0622\u0631\u0627\u06CC\u0647" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A instanceof ${n2.expected} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${i2} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
          return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${e3} \u0645\u06CC\u200C\u0628\u0648\u062F\u060C ${i2} \u062F\u0631\u06CC\u0627\u0641\u062A \u0634\u062F`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A ${o.stringifyPrimitive(n2.values[0])} \u0645\u06CC\u200C\u0628\u0648\u062F`;
          return `\u06AF\u0632\u06CC\u0646\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0645\u06CC\u200C\u0628\u0627\u06CC\u0633\u062A \u06CC\u06A9\u06CC \u0627\u0632 ${o.joinValues(n2.values, "|")} \u0645\u06CC\u200C\u0628\u0648\u062F`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${n2.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0639\u0646\u0635\u0631"} \u0628\u0627\u0634\u062F`;
          return `\u062E\u06CC\u0644\u06CC \u0628\u0632\u0631\u06AF: ${n2.origin ?? "\u0645\u0642\u062F\u0627\u0631"} \u0628\u0627\u06CC\u062F ${t3}${n2.maximum.toString()} \u0628\u0627\u0634\u062F`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${n2.origin} \u0628\u0627\u06CC\u062F ${t3}${n2.minimum.toString()} ${r3.unit} \u0628\u0627\u0634\u062F`;
          return `\u062E\u06CC\u0644\u06CC \u06A9\u0648\u0686\u06A9: ${n2.origin} \u0628\u0627\u06CC\u062F ${t3}${n2.minimum.toString()} \u0628\u0627\u0634\u062F`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${n2.prefix}" \u0634\u0631\u0648\u0639 \u0634\u0648\u062F`;
          if ("ends_with" === n2.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 "${n2.suffix}" \u062A\u0645\u0627\u0645 \u0634\u0648\u062F`;
          if ("includes" === n2.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0634\u0627\u0645\u0644 "${n2.includes}" \u0628\u0627\u0634\u062F`;
          if ("regex" === n2.format) return `\u0631\u0634\u062A\u0647 \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0628\u0627 \u0627\u0644\u06AF\u0648\u06CC ${n2.pattern} \u0645\u0637\u0627\u0628\u0642\u062A \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F`;
          return `${t2[n2.format] ?? n2.format} \u0646\u0627\u0645\u0639\u062A\u0628\u0631`;
        case "not_multiple_of":
          return `\u0639\u062F\u062F \u0646\u0627\u0645\u0639\u062A\u0628\u0631: \u0628\u0627\u06CC\u062F \u0645\u0636\u0631\u0628 ${n2.divisor} \u0628\u0627\u0634\u062F`;
        case "unrecognized_keys":
          return `\u06A9\u0644\u06CC\u062F${n2.keys.length > 1 ? "\u0647\u0627\u06CC" : ""} \u0646\u0627\u0634\u0646\u0627\u0633: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u06A9\u0644\u06CC\u062F \u0646\u0627\u0634\u0646\u0627\u0633 \u062F\u0631 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631";
        case "invalid_element":
          return `\u0645\u0642\u062F\u0627\u0631 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 27243, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "merkki\xE4", subject: "merkkijonon" }, file: { unit: "tavua", subject: "tiedoston" }, array: { unit: "alkiota", subject: "listan" }, set: { unit: "alkiota", subject: "joukon" }, map: { unit: "alkiota", subject: "kuvauksen" }, number: { unit: "", subject: "luvun" }, bigint: { unit: "", subject: "suuren kokonaisluvun" }, int: { unit: "", subject: "kokonaisluvun" }, date: { unit: "", subject: "p\xE4iv\xE4m\xE4\xE4r\xE4n" } }, t2 = { regex: "s\xE4\xE4nn\xF6llinen lauseke", email: "s\xE4hk\xF6postiosoite", url: "URL-osoite", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-aikaleima", date: "ISO-p\xE4iv\xE4m\xE4\xE4r\xE4", time: "ISO-aika", duration: "ISO-kesto", ipv4: "IPv4-osoite", ipv6: "IPv6-osoite", mac: "MAC-osoite", cidrv4: "IPv4-alue", cidrv6: "IPv6-alue", base64: "base64-koodattu merkkijono", base64url: "base64url-koodattu merkkijono", json_string: "JSON-merkkijono", e164: "E.164-luku", credit_card: "luottokortin numero", currency_code: "valuuttakoodi", iban: "IBAN", jwt: "JWT", template_literal: "templaattimerkkijono" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Virheellinen tyyppi: odotettiin instanceof ${n2.expected}, oli ${i2}`;
          return `Virheellinen tyyppi: odotettiin ${e3}, oli ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Virheellinen sy\xF6te: t\xE4ytyy olla ${o.stringifyPrimitive(n2.values[0])}`;
          return `Virheellinen valinta: t\xE4ytyy olla yksi seuraavista: ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Liian suuri: ${r3.subject} t\xE4ytyy olla ${t3}${n2.maximum.toString()} ${r3.unit}`.trim();
          return `Liian suuri: arvon t\xE4ytyy olla ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Liian pieni: ${r3.subject} t\xE4ytyy olla ${t3}${n2.minimum.toString()} ${r3.unit}`.trim();
          return `Liian pieni: arvon t\xE4ytyy olla ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Virheellinen sy\xF6te: t\xE4ytyy alkaa "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Virheellinen sy\xF6te: t\xE4ytyy loppua "${n2.suffix}"`;
          if ("includes" === n2.format) return `Virheellinen sy\xF6te: t\xE4ytyy sis\xE4lt\xE4\xE4 "${n2.includes}"`;
          if ("regex" === n2.format) return `Virheellinen sy\xF6te: t\xE4ytyy vastata s\xE4\xE4nn\xF6llist\xE4 lauseketta ${n2.pattern}`;
          return `Virheellinen ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Virheellinen luku: t\xE4ytyy olla luvun ${n2.divisor} monikerta`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return "Virheellinen avain tietueessa";
        case "invalid_union":
          return "Virheellinen unioni";
        case "invalid_element":
          return "Virheellinen arvo joukossa";
        default:
          return "Virheellinen sy\xF6te";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 3341, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "caract\xE8res", verb: "avoir" }, file: { unit: "octets", verb: "avoir" }, array: { unit: "\xE9l\xE9ments", verb: "avoir" }, set: { unit: "\xE9l\xE9ments", verb: "avoir" }, map: { unit: "\xE9l\xE9ments", verb: "avoir" } }, t2 = { regex: "entr\xE9e", email: "adresse courriel", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "date-heure ISO", date: "date ISO", time: "heure ISO", duration: "dur\xE9e ISO", ipv4: "adresse IPv4", ipv6: "adresse IPv6", mac: "adresse MAC", cidrv4: "plage IPv4", cidrv6: "plage IPv6", base64: "cha\xEEne encod\xE9e en base64", base64url: "cha\xEEne encod\xE9e en base64url", json_string: "cha\xEEne JSON", e164: "num\xE9ro E.164", credit_card: "num\xE9ro de carte de cr\xE9dit", currency_code: "code de devise", iban: "IBAN", jwt: "JWT", template_literal: "entr\xE9e" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Entr\xE9e invalide : attendu instanceof ${n2.expected}, re\xE7u ${i2}`;
          return `Entr\xE9e invalide : attendu ${e3}, re\xE7u ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Entr\xE9e invalide : attendu ${o.stringifyPrimitive(n2.values[0])}`;
          return `Option invalide : attendu l'une des valeurs suivantes ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "\u2264" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Trop grand : attendu que ${n2.origin ?? "la valeur"} ait ${t3}${n2.maximum.toString()} ${r3.unit}`;
          return `Trop grand : attendu que ${n2.origin ?? "la valeur"} soit ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? "\u2265" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Trop petit : attendu que ${n2.origin} ait ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Trop petit : attendu que ${n2.origin} soit ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Cha\xEEne invalide : doit commencer par "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Cha\xEEne invalide : doit se terminer par "${n2.suffix}"`;
          if ("includes" === n2.format) return `Cha\xEEne invalide : doit inclure "${n2.includes}"`;
          if ("regex" === n2.format) return `Cha\xEEne invalide : doit correspondre au motif ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} invalide`;
        case "not_multiple_of":
          return `Nombre invalide : doit \xEAtre un multiple de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Cl\xE9${n2.keys.length > 1 ? "s" : ""} non reconnue${n2.keys.length > 1 ? "s" : ""} : ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Cl\xE9 invalide dans ${n2.origin}`;
        case "invalid_union":
        default:
          return "Entr\xE9e invalide";
        case "invalid_element":
          return `Valeur invalide dans ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 936715, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "caract\xE8res", verb: "avoir" }, file: { unit: "octets", verb: "avoir" }, array: { unit: "\xE9l\xE9ments", verb: "avoir" }, set: { unit: "\xE9l\xE9ments", verb: "avoir" } }, t2 = { regex: "expression r\xE9guli\xE8re", email: "adresse e-mail", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "date et heure ISO", date: "date ISO", time: "heure ISO", duration: "dur\xE9e ISO", ipv4: "adresse IPv4", ipv6: "adresse IPv6", mac: "adresse MAC", cidrv4: "plage IPv4", cidrv6: "plage IPv6", base64: "cha\xEEne de caract\xE8res encod\xE9e en base64", base64url: "cha\xEEne de caract\xE8res encod\xE9e en base64url", json_string: "cha\xEEne de caract\xE8res JSON", e164: "num\xE9ro au format E.164", credit_card: "num\xE9ro de carte de cr\xE9dit", currency_code: "code de devise", iban: "IBAN", jwt: "JWT", template_literal: "entr\xE9e" }, r2 = { string: "cha\xEEne de caract\xE8res", number: "nombre", int: "entier", boolean: "bool\xE9en", bigint: "grand entier", symbol: "symbole", undefined: "ind\xE9fini", null: "null", never: "jamais", void: "vide", date: "date", array: "tableau", object: "objet", tuple: "tuple", record: "record", map: "map", set: "ensemble", file: "fichier", nonoptional: "non optionnel", nan: "NaN", function: "fonction" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Entr\xE9e invalide : instance de ${n2.expected} attendu, ${i2} re\xE7u`;
          return `Entr\xE9e invalide : ${e3} attendu, ${i2} re\xE7u`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Entr\xE9e invalide : ${o.stringifyPrimitive(n2.values[0])} attendu`;
          return `Option invalide : une valeur parmi ${o.joinValues(n2.values, "|")} attendue`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", i2 = e2[n2.origin] ?? null;
          if (i2) return `Trop grand : ${r2[n2.origin] ?? "valeur"} doit ${i2.verb} ${t3}${n2.maximum.toString()} ${i2.unit ?? "\xE9l\xE9ment(s)"}`;
          return `Trop grand : ${r2[n2.origin] ?? "valeur"} doit \xEAtre ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", i2 = e2[n2.origin] ?? null;
          if (i2) return `Trop petit : ${r2[n2.origin] ?? "valeur"} doit ${i2.verb} ${t3}${n2.minimum.toString()} ${i2.unit}`;
          return `Trop petit : ${r2[n2.origin] ?? "valeur"} doit \xEAtre ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Cha\xEEne de caract\xE8res invalide : doit commencer par "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Cha\xEEne de caract\xE8res invalide : doit se terminer par "${n2.suffix}"`;
          if ("includes" === n2.format) return `Cha\xEEne de caract\xE8res invalide : doit inclure "${n2.includes}"`;
          if ("regex" === n2.format) return `Cha\xEEne de caract\xE8res invalide : doit correspondre au motif ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} invalide`;
        case "not_multiple_of":
          return `Nombre invalide : doit \xEAtre un multiple de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Cl\xE9${n2.keys.length > 1 ? "s" : ""} non reconnue${n2.keys.length > 1 ? "s" : ""} : ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Cl\xE9 invalide dans ${n2.origin}`;
        case "invalid_union":
        default:
          return "Entr\xE9e invalide";
        case "invalid_element":
          return `Valeur invalide dans ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 668634, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0A85\u0A95\u0ACD\u0AB7\u0AB0", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, file: { unit: "\u0AAC\u0ABE\u0AAF\u0A9F", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, array: { unit: "\u0A86\u0A87\u0A9F\u0AAE", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, set: { unit: "\u0A86\u0A87\u0A9F\u0AAE", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" }, map: { unit: "\u0A8F\u0AA8\u0ACD\u0A9F\u0ACD\u0AB0\u0AC0", verb: "\u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F" } }, t2 = { regex: "\u0A87\u0AA8\u0AAA\u0AC1\u0A9F", email: "\u0A88\u0AAE\u0AC7\u0A87\u0AB2 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", url: "URL", emoji: "\u0A87\u0AAE\u0ACB\u0A9C\u0AC0", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96 \u0A85\u0AA8\u0AC7 \u0AB8\u0AAE\u0AAF", date: "ISO \u0AA4\u0ABE\u0AB0\u0AC0\u0A96", time: "ISO \u0AB8\u0AAE\u0AAF", duration: "ISO \u0A85\u0AB5\u0AA7\u0ABF", ipv4: "IPv4 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", ipv6: "IPv6 \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", mac: "MAC \u0A8F\u0AA1\u0ACD\u0AB0\u0AC7\u0AB8", cidrv4: "IPv4 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0", cidrv6: "IPv6 \u0AB6\u0ACD\u0AB0\u0AC7\u0AA3\u0AC0", base64: "base64-\u0A8F\u0AA8\u0ACD\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", base64url: "base64url-\u0A8F\u0AA8\u0ACD\u0A95\u0ACB\u0AA1\u0AC7\u0AA1 \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", json_string: "JSON \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97", e164: "E.164 \u0AA8\u0A82\u0AAC\u0AB0", credit_card: "\u0A95\u0ACD\u0AB0\u0AC7\u0AA1\u0ABF\u0A9F \u0A95\u0ABE\u0AB0\u0ACD\u0AA1 \u0AA8\u0A82\u0AAC\u0AB0", currency_code: "\u0A9A\u0AB2\u0AA3 \u0A95\u0ACB\u0AA1", iban: "IBAN", jwt: "JWT", template_literal: "\u0A87\u0AA8\u0AAA\u0AC1\u0A9F" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${e3}, \u0AAA\u0ACD\u0AB0\u0ABE\u0AAA\u0ACD\u0AA4 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F: \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB5\u0ABF\u0A95\u0AB2\u0ACD\u0AAA: ${o.joinValues(n2.values, " | ")} \u0AAE\u0ABE\u0AA7\u0ACD\u0AAF\u0AAE\u0AA5\u0AC0 \u0A8F\u0A95 \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${n2.origin ?? "\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0A8F\u0AB2\u0ABF\u0AAE\u0AC7\u0AA8\u0ACD\u0A9F"} \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A96\u0AC2\u0AAC \u0AAE\u0ACB\u0A9F\u0AC1\u0A82: ${n2.origin ?? "\u0AAE\u0AC2\u0AB2\u0ACD\u0AAF"} ${t3}${n2.maximum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} \u0AB9\u0ACB\u0AB5\u0ABE \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A96\u0AC2\u0AAC \u0AA8\u0ABE\u0AA8\u0AC1\u0A82: ${n2.origin} ${t3}${n2.minimum.toString()} \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${n2.prefix}" \u0AA5\u0AC0 \u0AB6\u0AB0\u0AC2 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("ends_with" === n2.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${n2.suffix}" \u0AAA\u0AB0 \u0AB8\u0AAE\u0ABE\u0AAA\u0ACD\u0AA4 \u0AA5\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("includes" === n2.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: "${n2.includes}" \u0AB6\u0ABE\u0AAE\u0AC7\u0AB2 \u0AB9\u0ACB\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          if ("regex" === n2.format) return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0ABF\u0A82\u0A97: \u0AAA\u0AC7\u0A9F\u0AB0\u0ACD\u0AA8 ${n2.pattern} \u0AB8\u0ABE\u0AA5\u0AC7 \u0AAE\u0AC7\u0AB3 \u0A96\u0ABE\u0AB5\u0AC1\u0A82 \u0A9C\u0ACB\u0A88\u0A8F`;
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA8\u0A82\u0AAC\u0AB0: ${n2.divisor} \u0AA8\u0ACB \u0A97\u0AC1\u0AA3\u0ABE\u0A82\u0A95 \u0AB9\u0ACB\u0AB5\u0ACB \u0A9C\u0ACB\u0A88\u0A8F`;
        case "unrecognized_keys":
          return `\u0A93\u0AB3\u0A96\u0AC0 \u0AB6\u0A95\u0ABE\u0AA4\u0ABE \u0AA8\u0AB9\u0AC0\u0A82 \u0AA4\u0AC7 \u0A95\u0AC0${n2.keys.length > 1 ? "\u0A93" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A95\u0AC0`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AA1\u0ABF\u0AB8\u0ACD\u0A95\u0ACD\u0AB0\u0ABF\u0AAE\u0ABF\u0AA8\u0AC7\u0A9F\u0AB0 \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF. \u0A85\u0AAA\u0AC7\u0A95\u0ACD\u0AB7\u0ABF\u0AA4 ${e3}`;
          }
          return "\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F";
        case "invalid_element":
          return `${n2.origin} \u0AAE\u0ABE\u0A82 \u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0AAE\u0AC2\u0AB2\u0ACD\u0AAF`;
        default:
          return "\u0A85\u0AAE\u0ABE\u0AA8\u0ACD\u0AAF \u0A87\u0AA8\u0AAA\u0AC1\u0A9F";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 607883, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2, n2, i2, a2, u, l, s;
    return { localeError: (e2 = { string: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA", gender: "f" }, number: { label: "\u05DE\u05E1\u05E4\u05E8", gender: "m" }, boolean: { label: "\u05E2\u05E8\u05DA \u05D1\u05D5\u05DC\u05D9\u05D0\u05E0\u05D9", gender: "m" }, bigint: { label: "BigInt", gender: "m" }, date: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA", gender: "m" }, array: { label: "\u05DE\u05E2\u05E8\u05DA", gender: "m" }, object: { label: "\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8", gender: "m" }, null: { label: "\u05E2\u05E8\u05DA \u05E8\u05D9\u05E7 (null)", gender: "m" }, undefined: { label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8 (undefined)", gender: "m" }, symbol: { label: "\u05E1\u05D9\u05DE\u05D1\u05D5\u05DC (Symbol)", gender: "m" }, function: { label: "\u05E4\u05D5\u05E0\u05E7\u05E6\u05D9\u05D4", gender: "f" }, map: { label: "\u05DE\u05E4\u05D4 (Map)", gender: "f" }, set: { label: "\u05E7\u05D1\u05D5\u05E6\u05D4 (Set)", gender: "f" }, file: { label: "\u05E7\u05D5\u05D1\u05E5", gender: "m" }, promise: { label: "Promise", gender: "m" }, NaN: { label: "NaN", gender: "m" }, unknown: { label: "\u05E2\u05E8\u05DA \u05DC\u05D0 \u05D9\u05D3\u05D5\u05E2", gender: "m" }, value: { label: "\u05E2\u05E8\u05DA", gender: "m" } }, t2 = { string: { unit: "\u05EA\u05D5\u05D5\u05D9\u05DD", shortLabel: "\u05E7\u05E6\u05E8", longLabel: "\u05D0\u05E8\u05D5\u05DA" }, file: { unit: "\u05D1\u05D9\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, array: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, set: { unit: "\u05E4\u05E8\u05D9\u05D8\u05D9\u05DD", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" }, number: { unit: "", shortLabel: "\u05E7\u05D8\u05DF", longLabel: "\u05D2\u05D3\u05D5\u05DC" } }, r2 = (t3) => t3 ? e2[t3] : void 0, n2 = (t3) => {
      let n3 = r2(t3);
      return n3 ? n3.label : t3 ?? e2.unknown.label;
    }, i2 = (e3) => `\u05D4${n2(e3)}`, a2 = (e3) => {
      let t3 = r2(e3);
      return "f" === (t3?.gender ?? "m") ? "\u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05D9\u05D5\u05EA" : "\u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA";
    }, u = (e3) => e3 ? t2[e3] ?? null : null, l = { regex: { label: "\u05E7\u05DC\u05D8", gender: "m" }, email: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC", gender: "f" }, url: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA \u05E8\u05E9\u05EA", gender: "f" }, emoji: { label: "\u05D0\u05D9\u05DE\u05D5\u05D2'\u05D9", gender: "m" }, uuid: { label: "UUID", gender: "m" }, uuidv4: { label: "UUIDv4", gender: "m" }, uuidv6: { label: "UUIDv6", gender: "m" }, nanoid: { label: "nanoid", gender: "m" }, guid: { label: "GUID", gender: "m" }, cuid: { label: "cuid", gender: "m" }, cuid2: { label: "cuid2", gender: "m" }, ulid: { label: "ULID", gender: "m" }, xid: { label: "XID", gender: "m" }, ksuid: { label: "KSUID", gender: "m" }, datetime: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA \u05D5\u05D6\u05DE\u05DF ISO", gender: "m" }, date: { label: "\u05EA\u05D0\u05E8\u05D9\u05DA ISO", gender: "m" }, time: { label: "\u05D6\u05DE\u05DF ISO", gender: "m" }, duration: { label: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF ISO", gender: "m" }, ipv4: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv4", gender: "f" }, ipv6: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA IPv6", gender: "f" }, mac: { label: "\u05DB\u05EA\u05D5\u05D1\u05EA MAC", gender: "f" }, cidrv4: { label: "\u05D8\u05D5\u05D5\u05D7 IPv4", gender: "m" }, cidrv6: { label: "\u05D8\u05D5\u05D5\u05D7 IPv6", gender: "m" }, base64: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64", gender: "f" }, base64url: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D1\u05D1\u05E1\u05D9\u05E1 64 \u05DC\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05E8\u05E9\u05EA", gender: "f" }, json_string: { label: "\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA JSON", gender: "f" }, e164: { label: "\u05DE\u05E1\u05E4\u05E8 E.164", gender: "m" }, credit_card: { label: "\u05DE\u05E1\u05E4\u05E8 \u05DB\u05E8\u05D8\u05D9\u05E1 \u05D0\u05E9\u05E8\u05D0\u05D9", gender: "m" }, currency_code: { label: "\u05E7\u05D5\u05D3 \u05DE\u05D8\u05D1\u05E2", gender: "m" }, iban: { label: "IBAN", gender: "m" }, jwt: { label: "JWT", gender: "m" }, template_literal: { label: "\u05E7\u05DC\u05D8", gender: "m" }, ends_with: { label: "\u05E7\u05DC\u05D8", gender: "m" }, includes: { label: "\u05E7\u05DC\u05D8", gender: "m" }, lowercase: { label: "\u05E7\u05DC\u05D8", gender: "m" }, starts_with: { label: "\u05E7\u05DC\u05D8", gender: "m" }, uppercase: { label: "\u05E7\u05DC\u05D8", gender: "m" } }, s = { nan: "NaN" }, (t3) => {
      switch (t3.code) {
        case "invalid_type": {
          let r3 = t3.expected, i3 = s[r3 ?? ""] ?? n2(r3), a3 = o.parsedType(t3.input), u2 = s[a3] ?? e2[a3]?.label ?? a3;
          if (/^[A-Z]/.test(t3.expected)) return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA instanceof ${t3.expected}, \u05D4\u05EA\u05E7\u05D1\u05DC ${u2}`;
          return `\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${i3}, \u05D4\u05EA\u05E7\u05D1\u05DC ${u2}`;
        }
        case "invalid_value": {
          if (1 === t3.values.length) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05E2\u05E8\u05DA \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA ${o.stringifyPrimitive(t3.values[0])}`;
          let e3 = t3.values.map((e4) => o.stringifyPrimitive(e4));
          if (2 === t3.values.length) return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${e3[0]} \u05D0\u05D5 ${e3[1]}`;
          let r3 = e3[e3.length - 1], n3 = e3.slice(0, -1).join(", ");
          return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D4\u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D5\u05EA \u05D4\u05DF ${n3} \u05D0\u05D5 ${r3}`;
        }
        case "too_big": {
          let e3 = u(t3.origin), r3 = i2(t3.origin ?? "value");
          if ("string" === t3.origin) return `${e3?.longLabel ?? "\u05D0\u05E8\u05D5\u05DA"} \u05DE\u05D3\u05D9: ${r3} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${t3.maximum.toString()} ${e3?.unit ?? ""} ${t3.inclusive ? "\u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA" : "\u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05EA\u05E8"}`.trim();
          if ("number" === t3.origin) {
            let e4 = t3.inclusive ? `\u05E7\u05D8\u05DF \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${t3.maximum}` : `\u05E7\u05D8\u05DF \u05DE-${t3.maximum}`;
            return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${r3} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${e4}`;
          }
          if ("array" === t3.origin || "set" === t3.origin) {
            let n4 = "set" === t3.origin ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA", i3 = t3.inclusive ? `${t3.maximum} ${e3?.unit ?? ""} \u05D0\u05D5 \u05E4\u05D7\u05D5\u05EA` : `\u05E4\u05D7\u05D5\u05EA \u05DE-${t3.maximum} ${e3?.unit ?? ""}`;
            return `\u05D2\u05D3\u05D5\u05DC \u05DE\u05D3\u05D9: ${r3} ${n4} \u05DC\u05D4\u05DB\u05D9\u05DC ${i3}`.trim();
          }
          let n3 = t3.inclusive ? "<=" : "<", o2 = a2(t3.origin ?? "value");
          if (e3?.unit) return `${e3.longLabel} \u05DE\u05D3\u05D9: ${r3} ${o2} ${n3}${t3.maximum.toString()} ${e3.unit}`;
          return `${e3?.longLabel ?? "\u05D2\u05D3\u05D5\u05DC"} \u05DE\u05D3\u05D9: ${r3} ${o2} ${n3}${t3.maximum.toString()}`;
        }
        case "too_small": {
          let e3 = u(t3.origin), r3 = i2(t3.origin ?? "value");
          if ("string" === t3.origin) return `${e3?.shortLabel ?? "\u05E7\u05E6\u05E8"} \u05DE\u05D3\u05D9: ${r3} \u05E6\u05E8\u05D9\u05DB\u05D4 \u05DC\u05D4\u05DB\u05D9\u05DC ${t3.minimum.toString()} ${e3?.unit ?? ""} ${t3.inclusive ? "\u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8" : "\u05DC\u05E4\u05D7\u05D5\u05EA"}`.trim();
          if ("number" === t3.origin) {
            let e4 = t3.inclusive ? `\u05D2\u05D3\u05D5\u05DC \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05DC-${t3.minimum}` : `\u05D2\u05D3\u05D5\u05DC \u05DE-${t3.minimum}`;
            return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${r3} \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA ${e4}`;
          }
          if ("array" === t3.origin || "set" === t3.origin) {
            let n4 = "set" === t3.origin ? "\u05E6\u05E8\u05D9\u05DB\u05D4" : "\u05E6\u05E8\u05D9\u05DA";
            if (1 === t3.minimum && t3.inclusive) {
              let e4 = (t3.origin, "\u05DC\u05E4\u05D7\u05D5\u05EA \u05E4\u05E8\u05D9\u05D8 \u05D0\u05D7\u05D3");
              return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${r3} ${n4} \u05DC\u05D4\u05DB\u05D9\u05DC ${e4}`;
            }
            let i3 = t3.inclusive ? `${t3.minimum} ${e3?.unit ?? ""} \u05D0\u05D5 \u05D9\u05D5\u05EA\u05E8` : `\u05D9\u05D5\u05EA\u05E8 \u05DE-${t3.minimum} ${e3?.unit ?? ""}`;
            return `\u05E7\u05D8\u05DF \u05DE\u05D3\u05D9: ${r3} ${n4} \u05DC\u05D4\u05DB\u05D9\u05DC ${i3}`.trim();
          }
          let n3 = t3.inclusive ? ">=" : ">", o2 = a2(t3.origin ?? "value");
          if (e3?.unit) return `${e3.shortLabel} \u05DE\u05D3\u05D9: ${r3} ${o2} ${n3}${t3.minimum.toString()} ${e3.unit}`;
          return `${e3?.shortLabel ?? "\u05E7\u05D8\u05DF"} \u05DE\u05D3\u05D9: ${r3} ${o2} ${n3}${t3.minimum.toString()}`;
        }
        case "invalid_format": {
          if ("starts_with" === t3.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC \u05D1 "${t3.prefix}"`;
          if ("ends_with" === t3.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05E1\u05EA\u05D9\u05D9\u05DD \u05D1 "${t3.suffix}"`;
          if ("includes" === t3.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05DB\u05DC\u05D5\u05DC "${t3.includes}"`;
          if ("regex" === t3.format) return `\u05D4\u05DE\u05D7\u05E8\u05D5\u05D6\u05EA \u05D7\u05D9\u05D9\u05D1\u05EA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05DC\u05EA\u05D1\u05E0\u05D9\u05EA ${t3.pattern}`;
          let e3 = l[t3.format], r3 = e3?.label ?? t3.format, n3 = e3?.gender ?? "m";
          return `${r3} \u05DC\u05D0 ${"f" === n3 ? "\u05EA\u05E7\u05D9\u05E0\u05D4" : "\u05EA\u05E7\u05D9\u05DF"}`;
        }
        case "not_multiple_of":
          return `\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF: \u05D7\u05D9\u05D9\u05D1 \u05DC\u05D4\u05D9\u05D5\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC ${t3.divisor}`;
        case "unrecognized_keys":
          return `\u05DE\u05E4\u05EA\u05D7${t3.keys.length > 1 ? "\u05D5\u05EA" : ""} \u05DC\u05D0 \u05DE\u05D6\u05D5\u05D4${t3.keys.length > 1 ? "\u05D9\u05DD" : "\u05D4"}: ${o.joinValues(t3.keys, ", ")}`;
        case "invalid_key":
          return "\u05E9\u05D3\u05D4 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1\u05D0\u05D5\u05D1\u05D9\u05D9\u05E7\u05D8";
        case "invalid_union":
        default:
          return "\u05E7\u05DC\u05D8 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF";
        case "invalid_element": {
          let e3 = i2(t3.origin ?? "array");
          return `\u05E2\u05E8\u05DA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D1${e3}`;
        }
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 158088, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0905\u0915\u094D\u0937\u0930", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, file: { unit: "\u092C\u093E\u0907\u091F\u094D\u0938", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, array: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, set: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" }, map: { unit: "\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F\u092F\u093E\u0901", verb: "\u0930\u0916\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F" } }, t2 = { regex: "\u0907\u0928\u092A\u0941\u091F", email: "\u0908\u092E\u0947\u0932 \u092A\u0924\u093E", url: "URL", emoji: "\u0907\u092E\u094B\u091C\u0940", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0924\u093F\u0925\u093F \u0914\u0930 \u0938\u092E\u092F", date: "ISO \u0924\u093F\u0925\u093F", time: "ISO \u0938\u092E\u092F", duration: "ISO \u0905\u0935\u0927\u093F", ipv4: "IPv4 \u092A\u0924\u093E", ipv6: "IPv6 \u092A\u0924\u093E", mac: "MAC \u092A\u0924\u093E", cidrv4: "IPv4 \u0936\u094D\u0930\u0947\u0923\u0940", cidrv6: "IPv6 \u0936\u094D\u0930\u0947\u0923\u0940", base64: "Base64-\u090F\u0928\u094D\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", base64url: "Base64URL-\u090F\u0928\u094D\u0915\u094B\u0921\u0947\u0921 \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", json_string: "JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917", e164: "E.164 \u0938\u0902\u0916\u094D\u092F\u093E", credit_card: "\u0915\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0938\u0902\u0916\u094D\u092F\u093E", currency_code: "\u092E\u0941\u0926\u094D\u0930\u093E \u0915\u094B\u0921", iban: "IBAN", jwt: "JWT", template_literal: "\u0907\u0928\u092A\u0941\u091F" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e3}, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${n2.origin ?? "\u092E\u093E\u0928"} \u092E\u0947\u0902 ${t3}${n2.maximum} ${r3.unit} \u0939\u094B\u0902`;
          return `\u092C\u0939\u0941\u0924 \u092C\u0921\u093C\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${n2.origin ?? "\u092E\u093E\u0928"} ${t3}${n2.maximum} \u0939\u094B`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${n2.origin} \u092E\u0947\u0902 ${t3}${n2.minimum} ${r3.unit} \u0939\u094B\u0902`;
          return `\u092C\u0939\u0941\u0924 \u091B\u094B\u091F\u093E: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u0925\u093E \u0915\u093F ${n2.origin} ${t3}${n2.minimum} \u0939\u094B`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${n2.prefix}" \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("ends_with" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: "${n2.suffix}" \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("includes" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u0907\u0938\u092E\u0947\u0902 "${n2.includes}" \u0936\u093E\u092E\u093F\u0932 \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          if ("regex" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0902\u0917: \u092A\u0948\u091F\u0930\u094D\u0928 ${n2.pattern} \u0938\u0947 \u092E\u0947\u0932 \u0916\u093E\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: \u092F\u0939 ${n2.divisor} \u0915\u093E \u0917\u0941\u0923\u091C \u0939\u094B\u0928\u093E \u091A\u093E\u0939\u093F\u090F`;
        case "unrecognized_keys":
          return `\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u0902\u091C\u0940${n2.keys.length > 1 ? "\u092F\u093E\u0901" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u0902\u091C\u0940: ${n2.origin} \u092E\u0947\u0902`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0905\u092E\u093E\u0928\u094D\u092F \u0921\u093F\u0938\u094D\u0915\u094D\u0930\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e3}`;
          }
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
        case "invalid_element":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${n2.origin} \u092E\u0947\u0902`;
        default:
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 333524, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "znakova", verb: "imati" }, file: { unit: "bajtova", verb: "imati" }, array: { unit: "stavki", verb: "imati" }, set: { unit: "stavki", verb: "imati" } }, t2 = { regex: "unos", email: "email adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum i vrijeme", date: "ISO datum", time: "ISO vrijeme", duration: "ISO trajanje", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "IPv4 raspon", cidrv6: "IPv6 raspon", base64: "base64 kodirani tekst", base64url: "base64url kodirani tekst", json_string: "JSON tekst", e164: "E.164 broj", credit_card: "broj kreditne kartice", currency_code: "kod valute", iban: "IBAN", jwt: "JWT", template_literal: "unos" }, r2 = { nan: "NaN", string: "tekst", number: "broj", boolean: "boolean", array: "niz", object: "objekt", set: "skup", file: "datoteka", date: "datum", bigint: "bigint", symbol: "simbol", undefined: "undefined", null: "null", function: "funkcija", map: "mapa" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Neispravan unos: o\u010Dekuje se instanceof ${n2.expected}, a primljeno je ${i2}`;
          return `Neispravan unos: o\u010Dekuje se ${e3}, a primljeno je ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Neispravna vrijednost: o\u010Dekivano ${o.stringifyPrimitive(n2.values[0])}`;
          return `Neispravna opcija: o\u010Dekivano jedno od ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `Preveliko: o\u010Dekivano da ${a2 ?? "vrijednost"} ima ${t3}${n2.maximum.toString()} ${i2.unit ?? "elemenata"}`;
          return `Preveliko: o\u010Dekivano da ${a2 ?? "vrijednost"} bude ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", i2 = e2[n2.origin] ?? null, a2 = r2[n2.origin] ?? n2.origin;
          if (i2) return `Premalo: o\u010Dekivano da ${a2} ima ${t3}${n2.minimum.toString()} ${i2.unit}`;
          return `Premalo: o\u010Dekivano da ${a2} bude ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Neispravan tekst: mora zapo\u010Dinjati s "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Neispravan tekst: mora zavr\u0161avati s "${n2.suffix}"`;
          if ("includes" === n2.format) return `Neispravan tekst: mora sadr\u017Eavati "${n2.includes}"`;
          if ("regex" === n2.format) return `Neispravan tekst: mora odgovarati uzorku ${n2.pattern}`;
          return `Neispravna ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Neispravan broj: mora biti vi\u0161ekratnik od ${n2.divisor}`;
        case "unrecognized_keys":
          return `Neprepoznat${n2.keys.length > 1 ? "i klju\u010Devi" : " klju\u010D"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Neispravan klju\u010D u ${r2[n2.origin] ?? n2.origin}`;
        case "invalid_union":
        default:
          return "Neispravan unos";
        case "invalid_element":
          return `Neispravna vrijednost u ${r2[n2.origin] ?? n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 200151, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "karakter", verb: "legyen" }, file: { unit: "byte", verb: "legyen" }, array: { unit: "elem", verb: "legyen" }, set: { unit: "elem", verb: "legyen" }, map: { unit: "elem", verb: "legyen" } }, t2 = { regex: "bemenet", email: "email c\xEDm", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO id\u0151b\xE9lyeg", date: "ISO d\xE1tum", time: "ISO id\u0151", duration: "ISO id\u0151intervallum", ipv4: "IPv4 c\xEDm", ipv6: "IPv6 c\xEDm", mac: "MAC c\xEDm", cidrv4: "IPv4 tartom\xE1ny", cidrv6: "IPv6 tartom\xE1ny", base64: "base64-k\xF3dolt string", base64url: "base64url-k\xF3dolt string", json_string: "JSON string", e164: "E.164 sz\xE1m", credit_card: "hitelk\xE1rtyasz\xE1m", currency_code: "p\xE9nznemk\xF3d", iban: "IBAN", jwt: "JWT", template_literal: "bemenet" }, r2 = { nan: "NaN", number: "sz\xE1m", array: "t\xF6mb" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k instanceof ${n2.expected}, a kapott \xE9rt\xE9k ${i2}`;
          return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${e3}, a kapott \xE9rt\xE9k ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\xC9rv\xE9nytelen bemenet: a v\xE1rt \xE9rt\xE9k ${o.stringifyPrimitive(n2.values[0])}`;
          return `\xC9rv\xE9nytelen opci\xF3: valamelyik \xE9rt\xE9k v\xE1rt ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `T\xFAl nagy: ${n2.origin ?? "\xE9rt\xE9k"} m\xE9rete t\xFAl nagy ${t3}${n2.maximum.toString()} ${r3.unit ?? "elem"}`;
          return `T\xFAl nagy: a bemeneti \xE9rt\xE9k ${n2.origin ?? "\xE9rt\xE9k"} t\xFAl nagy: ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${n2.origin} m\xE9rete t\xFAl kicsi ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `T\xFAl kicsi: a bemeneti \xE9rt\xE9k ${n2.origin} t\xFAl kicsi ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\xC9rv\xE9nytelen string: "${n2.prefix}" \xE9rt\xE9kkel kell kezd\u0151dnie`;
          if ("ends_with" === n2.format) return `\xC9rv\xE9nytelen string: "${n2.suffix}" \xE9rt\xE9kkel kell v\xE9gz\u0151dnie`;
          if ("includes" === n2.format) return `\xC9rv\xE9nytelen string: "${n2.includes}" \xE9rt\xE9ket kell tartalmaznia`;
          if ("regex" === n2.format) return `\xC9rv\xE9nytelen string: ${n2.pattern} mint\xE1nak kell megfelelnie`;
          return `\xC9rv\xE9nytelen ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\xC9rv\xE9nytelen sz\xE1m: ${n2.divisor} t\xF6bbsz\xF6r\xF6s\xE9nek kell lennie`;
        case "unrecognized_keys":
          return `Ismeretlen kulcs${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\xC9rv\xE9nytelen kulcs ${n2.origin}`;
        case "invalid_union":
        default:
          return "\xC9rv\xE9nytelen bemenet";
        case "invalid_element":
          return `\xC9rv\xE9nytelen \xE9rt\xE9k: ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 72787, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: { one: "\u0576\u0577\u0561\u0576", many: "\u0576\u0577\u0561\u0576\u0576\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, file: { unit: { one: "\u0562\u0561\u0575\u0569", many: "\u0562\u0561\u0575\u0569\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, array: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, set: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" }, map: { unit: { one: "\u057F\u0561\u0580\u0580", many: "\u057F\u0561\u0580\u0580\u0565\u0580" }, verb: "\u0578\u0582\u0576\u0565\u0576\u0561\u056C" } }, t2 = { regex: "\u0574\u0578\u0582\u057F\u0584", email: "\u0567\u056C. \u0570\u0561\u057D\u0581\u0565", url: "URL", emoji: "\u0567\u0574\u0578\u057B\u056B", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E \u0587 \u056A\u0561\u0574", date: "ISO \u0561\u0574\u057D\u0561\u0569\u056B\u057E", time: "ISO \u056A\u0561\u0574", duration: "ISO \u057F\u0587\u0578\u0572\u0578\u0582\u0569\u0575\u0578\u0582\u0576", ipv4: "IPv4 \u0570\u0561\u057D\u0581\u0565", ipv6: "IPv6 \u0570\u0561\u057D\u0581\u0565", mac: "MAC \u0570\u0561\u057D\u0581\u0565", cidrv4: "IPv4 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584", cidrv6: "IPv6 \u0574\u056B\u057B\u0561\u056F\u0561\u0575\u0584", base64: "base64 \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572", base64url: "base64url \u0571\u0587\u0561\u0579\u0561\u0583\u0578\u057E \u057F\u0578\u0572", json_string: "JSON \u057F\u0578\u0572", e164: "E.164 \u0570\u0561\u0574\u0561\u0580", credit_card: "\u056F\u0580\u0565\u0564\u056B\u057F \u0584\u0561\u0580\u057F\u056B \u0570\u0561\u0574\u0561\u0580", currency_code: "\u0561\u0580\u056A\u0578\u0582\u0575\u0569\u056B \u056F\u0578\u0564", iban: "IBAN", jwt: "JWT", template_literal: "\u0574\u0578\u0582\u057F\u0584" }, r2 = { nan: "NaN", number: "\u0569\u056B\u057E", array: "\u0566\u0561\u0576\u0563\u057E\u0561\u056E" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 instanceof ${n2.expected}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${i2}`;
          return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${e3}, \u057D\u057F\u0561\u0581\u057E\u0565\u056C \u0567 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 ${o.stringifyPrimitive(n2.values[1])}`;
          return `\u054D\u056D\u0561\u056C \u057F\u0561\u0580\u0562\u0565\u0580\u0561\u056F\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567\u0580 \u0570\u0565\u057F\u0587\u0575\u0561\u056C\u0576\u0565\u0580\u056B\u0581 \u0574\u0565\u056F\u0568\u055D ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.maximum), r3.unit.one, r3.unit.many);
            return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${l(n2.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${t3}${n2.maximum.toString()} ${e3}`;
          }
          return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0574\u0565\u056E \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${l(n2.origin ?? "\u0561\u0580\u056A\u0565\u0584")} \u056C\u056B\u0576\u056B ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.minimum), r3.unit.one, r3.unit.many);
            return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${l(n2.origin)} \u056F\u0578\u0582\u0576\u0565\u0576\u0561 ${t3}${n2.minimum.toString()} ${e3}`;
          }
          return `\u0549\u0561\u0583\u0561\u0566\u0561\u0576\u0581 \u0583\u0578\u0584\u0580 \u0561\u0580\u056A\u0565\u0584\u2024 \u057D\u057A\u0561\u057D\u057E\u0578\u0582\u0574 \u0567, \u0578\u0580 ${l(n2.origin)} \u056C\u056B\u0576\u056B ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057D\u056F\u057D\u057E\u056B "${n2.prefix}"-\u0578\u057E`;
          if ("ends_with" === n2.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0561\u057E\u0561\u0580\u057F\u057E\u056B "${n2.suffix}"-\u0578\u057E`;
          if ("includes" === n2.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u057A\u0561\u0580\u0578\u0582\u0576\u0561\u056F\u056B "${n2.includes}"`;
          if ("regex" === n2.format) return `\u054D\u056D\u0561\u056C \u057F\u0578\u0572\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0570\u0561\u0574\u0561\u057A\u0561\u057F\u0561\u057D\u056D\u0561\u0576\u056B ${n2.pattern} \u0571\u0587\u0561\u0579\u0561\u0583\u056B\u0576`;
          return `\u054D\u056D\u0561\u056C ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u054D\u056D\u0561\u056C \u0569\u056B\u057E\u2024 \u057A\u0565\u057F\u0584 \u0567 \u0562\u0561\u0566\u0574\u0561\u057A\u0561\u057F\u056B\u056F \u056C\u056B\u0576\u056B ${n2.divisor}-\u056B`;
        case "unrecognized_keys":
          return `\u0549\u0573\u0561\u0576\u0561\u0579\u057E\u0561\u056E \u0562\u0561\u0576\u0561\u056C\u056B${n2.keys.length > 1 ? "\u0576\u0565\u0580" : ""}. ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u054D\u056D\u0561\u056C \u0562\u0561\u0576\u0561\u056C\u056B ${l(n2.origin)}-\u0578\u0582\u0574`;
        case "invalid_union":
        default:
          return "\u054D\u056D\u0561\u056C \u0574\u0578\u0582\u057F\u0584\u0561\u0563\u0580\u0578\u0582\u0574";
        case "invalid_element":
          return `\u054D\u056D\u0561\u056C \u0561\u0580\u056A\u0565\u0584 ${l(n2.origin)}-\u0578\u0582\u0574`;
      }
    }) };
  };
  let o = a(e.r(77331));
  function u(e2, t2, r2) {
    return 1 === Math.abs(e2) ? t2 : r2;
  }
  function l(e2) {
    if (!e2) return "";
    let t2 = e2[e2.length - 1];
    return e2 + (["\u0561", "\u0565", "\u0568", "\u056B", "\u0578", "\u0578\u0582", "\u0585"].includes(t2) ? "\u0576" : "\u0568");
  }
  t.exports = r.default;
}, 432980, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "karakter", verb: "memiliki" }, file: { unit: "byte", verb: "memiliki" }, array: { unit: "item", verb: "memiliki" }, set: { unit: "item", verb: "memiliki" }, map: { unit: "item", verb: "memiliki" } }, t2 = { regex: "input", email: "alamat email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "tanggal dan waktu format ISO", date: "tanggal format ISO", time: "jam format ISO", duration: "durasi format ISO", ipv4: "alamat IPv4", ipv6: "alamat IPv6", mac: "alamat MAC", cidrv4: "rentang alamat IPv4", cidrv6: "rentang alamat IPv6", base64: "string dengan enkode base64", base64url: "string dengan enkode base64url", json_string: "string JSON", e164: "angka E.164", credit_card: "nomor kartu kredit", currency_code: "kode mata uang", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Input tidak valid: diharapkan instanceof ${n2.expected}, diterima ${i2}`;
          return `Input tidak valid: diharapkan ${e3}, diterima ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Input tidak valid: diharapkan ${o.stringifyPrimitive(n2.values[0])}`;
          return `Pilihan tidak valid: diharapkan salah satu dari ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Terlalu besar: diharapkan ${n2.origin ?? "value"} memiliki ${t3}${n2.maximum.toString()} ${r3.unit ?? "elemen"}`;
          return `Terlalu besar: diharapkan ${n2.origin ?? "value"} menjadi ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Terlalu kecil: diharapkan ${n2.origin} memiliki ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Terlalu kecil: diharapkan ${n2.origin} menjadi ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `String tidak valid: harus dimulai dengan "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `String tidak valid: harus berakhir dengan "${n2.suffix}"`;
          if ("includes" === n2.format) return `String tidak valid: harus menyertakan "${n2.includes}"`;
          if ("regex" === n2.format) return `String tidak valid: harus sesuai pola ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} tidak valid`;
        case "not_multiple_of":
          return `Angka tidak valid: harus kelipatan dari ${n2.divisor}`;
        case "unrecognized_keys":
          return `Kunci tidak dikenali ${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Kunci tidak valid di ${n2.origin}`;
        case "invalid_union":
        default:
          return "Input tidak valid";
        case "invalid_element":
          return `Nilai tidak valid di ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 22304, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.sv = r.sl = r.sk = r.ru = r.ro = r.ptBR = r.pt = r.pl = r.ps = r.ota = r.no = r.nn = r.nl = r.ne = r.ms = r.mk = r.lt = r.ko = r.kn = r.km = r.kh = r.ka = r.ja = r.it = r.is = r.id = r.hy = r.hu = r.hr = r.hi = r.he = r.gu = r.frCA = r.fr = r.fi = r.fa = r.es = r.eo = r.en = r.el = r.de = r.da = r.cs = r.ckb = r.ca = r.bn = r.bg = r.be = r.az = r.ar = void 0, r.yo = r.zhTW = r.zhCN = r.vi = r.uz = r.ur = r.uk = r.ua = r.tr = r.tk = r.th = r.tg = r.ta = void 0;
  var i = e.r(192669);
  Object.defineProperty(r, "ar", { enumerable: true, get: function() {
    return n(i).default;
  } });
  var a = e.r(979210);
  Object.defineProperty(r, "az", { enumerable: true, get: function() {
    return n(a).default;
  } });
  var o = e.r(949580);
  Object.defineProperty(r, "be", { enumerable: true, get: function() {
    return n(o).default;
  } });
  var u = e.r(778689);
  Object.defineProperty(r, "bg", { enumerable: true, get: function() {
    return n(u).default;
  } });
  var l = e.r(116420);
  Object.defineProperty(r, "bn", { enumerable: true, get: function() {
    return n(l).default;
  } });
  var s = e.r(128453);
  Object.defineProperty(r, "ca", { enumerable: true, get: function() {
    return n(s).default;
  } });
  var c = e.r(259874);
  Object.defineProperty(r, "ckb", { enumerable: true, get: function() {
    return n(c).default;
  } });
  var d = e.r(153477);
  Object.defineProperty(r, "cs", { enumerable: true, get: function() {
    return n(d).default;
  } });
  var f = e.r(744002);
  Object.defineProperty(r, "da", { enumerable: true, get: function() {
    return n(f).default;
  } });
  var m = e.r(293670);
  Object.defineProperty(r, "de", { enumerable: true, get: function() {
    return n(m).default;
  } });
  var p = e.r(731353);
  Object.defineProperty(r, "el", { enumerable: true, get: function() {
    return n(p).default;
  } });
  var v = e.r(574887);
  Object.defineProperty(r, "en", { enumerable: true, get: function() {
    return n(v).default;
  } });
  var g = e.r(74007);
  Object.defineProperty(r, "eo", { enumerable: true, get: function() {
    return n(g).default;
  } });
  var b = e.r(918183);
  Object.defineProperty(r, "es", { enumerable: true, get: function() {
    return n(b).default;
  } });
  var y = e.r(593369);
  Object.defineProperty(r, "fa", { enumerable: true, get: function() {
    return n(y).default;
  } });
  var h = e.r(27243);
  Object.defineProperty(r, "fi", { enumerable: true, get: function() {
    return n(h).default;
  } });
  var _ = e.r(936715);
  Object.defineProperty(r, "fr", { enumerable: true, get: function() {
    return n(_).default;
  } });
  var $ = e.r(3341);
  Object.defineProperty(r, "frCA", { enumerable: true, get: function() {
    return n($).default;
  } });
  var x = e.r(668634);
  Object.defineProperty(r, "gu", { enumerable: true, get: function() {
    return n(x).default;
  } });
  var O = e.r(607883);
  Object.defineProperty(r, "he", { enumerable: true, get: function() {
    return n(O).default;
  } });
  var w = e.r(158088);
  Object.defineProperty(r, "hi", { enumerable: true, get: function() {
    return n(w).default;
  } });
  var k = e.r(333524);
  Object.defineProperty(r, "hr", { enumerable: true, get: function() {
    return n(k).default;
  } });
  var I = e.r(200151);
  Object.defineProperty(r, "hu", { enumerable: true, get: function() {
    return n(I).default;
  } });
  var j = e.r(72787);
  Object.defineProperty(r, "hy", { enumerable: true, get: function() {
    return n(j).default;
  } });
  var P = e.r(432980);
  Object.defineProperty(r, "id", { enumerable: true, get: function() {
    return n(P).default;
  } });
  var S = e.r(268196);
  Object.defineProperty(r, "is", { enumerable: true, get: function() {
    return n(S).default;
  } });
  var z = e.r(683667);
  Object.defineProperty(r, "it", { enumerable: true, get: function() {
    return n(z).default;
  } });
  var Z = e.r(586648);
  Object.defineProperty(r, "ja", { enumerable: true, get: function() {
    return n(Z).default;
  } });
  var D = e.r(127290);
  Object.defineProperty(r, "ka", { enumerable: true, get: function() {
    return n(D).default;
  } });
  var N = e.r(500155);
  Object.defineProperty(r, "kh", { enumerable: true, get: function() {
    return n(N).default;
  } });
  var U = e.r(887335);
  Object.defineProperty(r, "km", { enumerable: true, get: function() {
    return n(U).default;
  } });
  var A = e.r(290791);
  Object.defineProperty(r, "kn", { enumerable: true, get: function() {
    return n(A).default;
  } });
  var M = e.r(297165);
  Object.defineProperty(r, "ko", { enumerable: true, get: function() {
    return n(M).default;
  } });
  var T = e.r(703303);
  Object.defineProperty(r, "lt", { enumerable: true, get: function() {
    return n(T).default;
  } });
  var E = e.r(136935);
  Object.defineProperty(r, "mk", { enumerable: true, get: function() {
    return n(E).default;
  } });
  var C = e.r(295097);
  Object.defineProperty(r, "ms", { enumerable: true, get: function() {
    return n(C).default;
  } });
  var L = e.r(276123);
  Object.defineProperty(r, "ne", { enumerable: true, get: function() {
    return n(L).default;
  } });
  var V = e.r(575846);
  Object.defineProperty(r, "nl", { enumerable: true, get: function() {
    return n(V).default;
  } });
  var R = e.r(349863);
  Object.defineProperty(r, "nn", { enumerable: true, get: function() {
    return n(R).default;
  } });
  var B = e.r(840858);
  Object.defineProperty(r, "no", { enumerable: true, get: function() {
    return n(B).default;
  } });
  var F = e.r(711057);
  Object.defineProperty(r, "ota", { enumerable: true, get: function() {
    return n(F).default;
  } });
  var J = e.r(100524);
  Object.defineProperty(r, "ps", { enumerable: true, get: function() {
    return n(J).default;
  } });
  var K = e.r(647806);
  Object.defineProperty(r, "pl", { enumerable: true, get: function() {
    return n(K).default;
  } });
  var W = e.r(225210);
  Object.defineProperty(r, "pt", { enumerable: true, get: function() {
    return n(W).default;
  } });
  var G = e.r(512443);
  Object.defineProperty(r, "ptBR", { enumerable: true, get: function() {
    return n(G).default;
  } });
  var X = e.r(651934);
  Object.defineProperty(r, "ro", { enumerable: true, get: function() {
    return n(X).default;
  } });
  var q = e.r(556364);
  Object.defineProperty(r, "ru", { enumerable: true, get: function() {
    return n(q).default;
  } });
  var H = e.r(251319);
  Object.defineProperty(r, "sk", { enumerable: true, get: function() {
    return n(H).default;
  } });
  var Y = e.r(432362);
  Object.defineProperty(r, "sl", { enumerable: true, get: function() {
    return n(Y).default;
  } });
  var Q = e.r(608168);
  Object.defineProperty(r, "sv", { enumerable: true, get: function() {
    return n(Q).default;
  } });
  var ee = e.r(700471);
  Object.defineProperty(r, "ta", { enumerable: true, get: function() {
    return n(ee).default;
  } });
  var et = e.r(26973);
  Object.defineProperty(r, "tg", { enumerable: true, get: function() {
    return n(et).default;
  } });
  var er = e.r(988266);
  Object.defineProperty(r, "th", { enumerable: true, get: function() {
    return n(er).default;
  } });
  var en = e.r(999567);
  Object.defineProperty(r, "tk", { enumerable: true, get: function() {
    return n(en).default;
  } });
  var ei = e.r(177767);
  Object.defineProperty(r, "tr", { enumerable: true, get: function() {
    return n(ei).default;
  } });
  var ea = e.r(976673);
  Object.defineProperty(r, "ua", { enumerable: true, get: function() {
    return n(ea).default;
  } });
  var eo = e.r(264509);
  Object.defineProperty(r, "uk", { enumerable: true, get: function() {
    return n(eo).default;
  } });
  var eu = e.r(516040);
  Object.defineProperty(r, "ur", { enumerable: true, get: function() {
    return n(eu).default;
  } });
  var el = e.r(261817);
  Object.defineProperty(r, "uz", { enumerable: true, get: function() {
    return n(el).default;
  } });
  var es = e.r(534569);
  Object.defineProperty(r, "vi", { enumerable: true, get: function() {
    return n(es).default;
  } });
  var ec = e.r(265900);
  Object.defineProperty(r, "zhCN", { enumerable: true, get: function() {
    return n(ec).default;
  } });
  var ed = e.r(271656);
  Object.defineProperty(r, "zhTW", { enumerable: true, get: function() {
    return n(ed).default;
  } });
  var ef = e.r(557174);
  Object.defineProperty(r, "yo", { enumerable: true, get: function() {
    return n(ef).default;
  } });
  for (var em = Object.getOwnPropertyNames(r), ep = 0; ep < em.length; ep++) {
    var ev, eg = Object.getOwnPropertyDescriptor(r, em[ep]);
    if (eg && eg.get && eg.configurable) {
      try {
        ev = eg.get();
      } catch (e2) {
        continue;
      }
      void 0 !== ev && Object.defineProperty(r, em[ep], { value: ev, writable: false, enumerable: eg.enumerable, configurable: false });
    }
  }
  Object.freeze(r);
}, 268196, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "stafi", verb: "a\xF0 hafa" }, file: { unit: "b\xE6ti", verb: "a\xF0 hafa" }, array: { unit: "hluti", verb: "a\xF0 hafa" }, set: { unit: "hluti", verb: "a\xF0 hafa" }, map: { unit: "hluti", verb: "a\xF0 hafa" } }, t2 = { regex: "gildi", email: "netfang", url: "vefsl\xF3\xF0", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dagsetning og t\xEDmi", date: "ISO dagsetning", time: "ISO t\xEDmi", duration: "ISO t\xEDmalengd", ipv4: "IPv4 address", ipv6: "IPv6 address", mac: "MAC address", cidrv4: "IPv4 range", cidrv6: "IPv6 range", base64: "base64-encoded strengur", base64url: "base64url-encoded strengur", json_string: "JSON strengur", e164: "E.164 t\xF6lugildi", credit_card: "kreditkortan\xFAmer", currency_code: "gjaldmi\xF0ilsk\xF3\xF0i", iban: "IBAN", jwt: "JWT", template_literal: "gildi" }, r2 = { nan: "NaN", number: "n\xFAmer", array: "fylki" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Rangt gildi: \xDE\xFA sl\xF3st inn ${i2} \xFEar sem \xE1 a\xF0 vera instanceof ${n2.expected}`;
          return `Rangt gildi: \xDE\xFA sl\xF3st inn ${i2} \xFEar sem \xE1 a\xF0 vera ${e3}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Rangt gildi: gert r\xE1\xF0 fyrir ${o.stringifyPrimitive(n2.values[0])}`;
          return `\xD3gilt val: m\xE1 vera eitt af eftirfarandi ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${n2.origin ?? "gildi"} hafi ${t3}${n2.maximum.toString()} ${r3.unit ?? "hluti"}`;
          return `Of st\xF3rt: gert er r\xE1\xF0 fyrir a\xF0 ${n2.origin ?? "gildi"} s\xE9 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${n2.origin} hafi ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Of l\xEDti\xF0: gert er r\xE1\xF0 fyrir a\xF0 ${n2.origin} s\xE9 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 byrja \xE1 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 enda \xE1 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 innihalda "${n2.includes}"`;
          if ("regex" === n2.format) return `\xD3gildur strengur: ver\xF0ur a\xF0 fylgja mynstri ${n2.pattern}`;
          return `Rangt ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `R\xF6ng tala: ver\xF0ur a\xF0 vera margfeldi af ${n2.divisor}`;
        case "unrecognized_keys":
          return `\xD3\xFEekkt ${n2.keys.length > 1 ? "ir lyklar" : "ur lykill"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Rangur lykill \xED ${n2.origin}`;
        case "invalid_union":
        default:
          return "Rangt gildi";
        case "invalid_element":
          return `Rangt gildi \xED ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 683667, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "caratteri", verb: "avere" }, file: { unit: "byte", verb: "avere" }, array: { unit: "elementi", verb: "avere" }, set: { unit: "elementi", verb: "avere" }, map: { unit: "elementi", verb: "avere" } }, t2 = { regex: "input", email: "indirizzo email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data e ora ISO", date: "data ISO", time: "ora ISO", duration: "durata ISO", ipv4: "indirizzo IPv4", ipv6: "indirizzo IPv6", mac: "indirizzo MAC", cidrv4: "intervallo IPv4", cidrv6: "intervallo IPv6", base64: "stringa codificata in base64", base64url: "URL codificata in base64", json_string: "stringa JSON", e164: "numero E.164", credit_card: "numero di carta di credito", currency_code: "codice valuta", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", number: "numero", array: "vettore" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Input non valido: atteso instanceof ${n2.expected}, ricevuto ${i2}`;
          return `Input non valido: atteso ${e3}, ricevuto ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Input non valido: atteso ${o.stringifyPrimitive(n2.values[0])}`;
          return `Opzione non valida: atteso uno tra ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Troppo grande: ${n2.origin ?? "valore"} deve avere ${t3}${n2.maximum.toString()} ${r3.unit ?? "elementi"}`;
          return `Troppo grande: ${n2.origin ?? "valore"} deve essere ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Troppo piccolo: ${n2.origin} deve avere ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Troppo piccolo: ${n2.origin} deve essere ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Stringa non valida: deve iniziare con "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Stringa non valida: deve terminare con "${n2.suffix}"`;
          if ("includes" === n2.format) return `Stringa non valida: deve includere "${n2.includes}"`;
          if ("regex" === n2.format) return `Stringa non valida: deve corrispondere al pattern ${n2.pattern}`;
          return `Input non valido: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Numero non valido: deve essere un multiplo di ${n2.divisor}`;
        case "unrecognized_keys":
          return `Chiav${n2.keys.length > 1 ? "i" : "e"} non riconosciut${n2.keys.length > 1 ? "e" : "a"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Chiave non valida in ${n2.origin}`;
        case "invalid_union":
        default:
          return "Input non valido";
        case "invalid_element":
          return `Valore non valido in ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 586648, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u6587\u5B57", verb: "\u3067\u3042\u308B" }, file: { unit: "\u30D0\u30A4\u30C8", verb: "\u3067\u3042\u308B" }, array: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" }, set: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" }, map: { unit: "\u8981\u7D20", verb: "\u3067\u3042\u308B" } }, t2 = { regex: "\u5165\u529B\u5024", email: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9", url: "URL", emoji: "\u7D75\u6587\u5B57", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO\u65E5\u6642", date: "ISO\u65E5\u4ED8", time: "ISO\u6642\u523B", duration: "ISO\u671F\u9593", ipv4: "IPv4\u30A2\u30C9\u30EC\u30B9", ipv6: "IPv6\u30A2\u30C9\u30EC\u30B9", mac: "MAC\u30A2\u30C9\u30EC\u30B9", cidrv4: "IPv4\u7BC4\u56F2", cidrv6: "IPv6\u7BC4\u56F2", base64: "base64\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217", base64url: "base64url\u30A8\u30F3\u30B3\u30FC\u30C9\u6587\u5B57\u5217", json_string: "JSON\u6587\u5B57\u5217", e164: "E.164\u756A\u53F7", credit_card: "\u30AF\u30EC\u30B8\u30C3\u30C8\u30AB\u30FC\u30C9\u756A\u53F7", currency_code: "\u901A\u8CA8\u30B3\u30FC\u30C9", iban: "IBAN", jwt: "JWT", template_literal: "\u5165\u529B\u5024" }, r2 = { nan: "NaN", number: "\u6570\u5024", array: "\u914D\u5217" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u7121\u52B9\u306A\u5165\u529B: instanceof ${n2.expected}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${i2}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
          return `\u7121\u52B9\u306A\u5165\u529B: ${e3}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F\u304C\u3001${i2}\u304C\u5165\u529B\u3055\u308C\u307E\u3057\u305F`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u7121\u52B9\u306A\u5165\u529B: ${o.stringifyPrimitive(n2.values[0])}\u304C\u671F\u5F85\u3055\u308C\u307E\u3057\u305F`;
          return `\u7121\u52B9\u306A\u9078\u629E: ${o.joinValues(n2.values, "\u3001")}\u306E\u3044\u305A\u308C\u304B\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        case "too_big": {
          let t3 = n2.inclusive ? "\u4EE5\u4E0B\u3067\u3042\u308B" : "\u3088\u308A\u5C0F\u3055\u3044", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u5927\u304D\u3059\u304E\u308B\u5024: ${n2.origin ?? "\u5024"}\u306F${n2.maximum.toString()}${r3.unit ?? "\u8981\u7D20"}${t3}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u5927\u304D\u3059\u304E\u308B\u5024: ${n2.origin ?? "\u5024"}\u306F${n2.maximum.toString()}${t3}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? "\u4EE5\u4E0A\u3067\u3042\u308B" : "\u3088\u308A\u5927\u304D\u3044", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${n2.origin}\u306F${n2.minimum.toString()}${r3.unit}${t3}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u5C0F\u3055\u3059\u304E\u308B\u5024: ${n2.origin}\u306F${n2.minimum.toString()}${t3}\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${n2.prefix}"\u3067\u59CB\u307E\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("ends_with" === n2.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${n2.suffix}"\u3067\u7D42\u308F\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("includes" === n2.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: "${n2.includes}"\u3092\u542B\u3080\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          if ("regex" === n2.format) return `\u7121\u52B9\u306A\u6587\u5B57\u5217: \u30D1\u30BF\u30FC\u30F3${n2.pattern}\u306B\u4E00\u81F4\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
          return `\u7121\u52B9\u306A${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u7121\u52B9\u306A\u6570\u5024: ${n2.divisor}\u306E\u500D\u6570\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059`;
        case "unrecognized_keys":
          return `\u8A8D\u8B58\u3055\u308C\u3066\u3044\u306A\u3044\u30AD\u30FC${n2.keys.length > 1 ? "\u7FA4" : ""}: ${o.joinValues(n2.keys, "\u3001")}`;
        case "invalid_key":
          return `${n2.origin}\u5185\u306E\u7121\u52B9\u306A\u30AD\u30FC`;
        case "invalid_union":
        default:
          return "\u7121\u52B9\u306A\u5165\u529B";
        case "invalid_element":
          return `${n2.origin}\u5185\u306E\u7121\u52B9\u306A\u5024`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 127290, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u10E1\u10D8\u10DB\u10D1\u10DD\u10DA\u10DD", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, file: { unit: "\u10D1\u10D0\u10D8\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, array: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, set: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" }, map: { unit: "\u10D4\u10DA\u10D4\u10DB\u10D4\u10DC\u10E2\u10D8", verb: "\u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1" } }, t2 = { regex: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0", email: "\u10D4\u10DA-\u10E4\u10DD\u10E1\u10E2\u10D8\u10E1 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", url: "URL", emoji: "\u10D4\u10DB\u10DD\u10EF\u10D8", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8-\u10D3\u10E0\u10DD", date: "\u10D7\u10D0\u10E0\u10D8\u10E6\u10D8", time: "\u10D3\u10E0\u10DD", duration: "\u10EE\u10D0\u10DC\u10D2\u10E0\u10EB\u10DA\u10D8\u10D5\u10DD\u10D1\u10D0", ipv4: "IPv4 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", ipv6: "IPv6 \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", mac: "MAC \u10DB\u10D8\u10E1\u10D0\u10DB\u10D0\u10E0\u10D7\u10D8", cidrv4: "IPv4 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8", cidrv6: "IPv6 \u10D3\u10D8\u10D0\u10DE\u10D0\u10D6\u10DD\u10DC\u10D8", base64: "base64-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8", base64url: "base64url-\u10D9\u10DD\u10D3\u10D8\u10E0\u10D4\u10D1\u10E3\u10DA\u10D8 \u10D5\u10D4\u10DA\u10D8", json_string: "JSON \u10D5\u10D4\u10DA\u10D8", e164: "E.164 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8", credit_card: "\u10E1\u10D0\u10D9\u10E0\u10D4\u10D3\u10D8\u10E2\u10DD \u10D1\u10D0\u10E0\u10D0\u10D7\u10D8\u10E1 \u10DC\u10DD\u10DB\u10D4\u10E0\u10D8", currency_code: "\u10D5\u10D0\u10DA\u10E3\u10E2\u10D8\u10E1 \u10D9\u10DD\u10D3\u10D8", iban: "IBAN", jwt: "JWT", template_literal: "\u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0" }, r2 = { nan: "NaN", number: "\u10E0\u10D8\u10EA\u10EE\u10D5\u10D8", string: "\u10D5\u10D4\u10DA\u10D8", boolean: "\u10D1\u10E3\u10DA\u10D4\u10D0\u10DC\u10D8", function: "\u10E4\u10E3\u10DC\u10E5\u10EA\u10D8\u10D0", array: "\u10DB\u10D0\u10E1\u10D8\u10D5\u10D8" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 instanceof ${n2.expected}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${i2}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${e3}, \u10DB\u10D8\u10E6\u10D4\u10D1\u10E3\u10DA\u10D8 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D0\u10E0\u10D8\u10D0\u10DC\u10E2\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8\u10D0 \u10D4\u10E0\u10D7-\u10D4\u10E0\u10D7\u10D8 ${o.joinValues(n2.values, "|")}-\u10D3\u10D0\u10DC`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${n2.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} ${r3.verb} ${t3}${n2.maximum.toString()} ${r3.unit}`;
          return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10D3\u10D8\u10D3\u10D8: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${n2.origin ?? "\u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0"} \u10D8\u10E7\u10DD\u10E1 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${n2.origin} ${r3.verb} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u10D6\u10D4\u10D3\u10DB\u10D4\u10E2\u10D0\u10D3 \u10DE\u10D0\u10E2\u10D0\u10E0\u10D0: \u10DB\u10DD\u10E1\u10D0\u10DA\u10DD\u10D3\u10DC\u10D4\u10DA\u10D8 ${n2.origin} \u10D8\u10E7\u10DD\u10E1 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10EC\u10E7\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${n2.prefix}"-\u10D8\u10D7`;
          if ("ends_with" === n2.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10DB\u10D7\u10D0\u10D5\u10E0\u10D3\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 "${n2.suffix}"-\u10D8\u10D7`;
          if ("includes" === n2.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D8\u10EA\u10D0\u10D5\u10D3\u10D4\u10E1 "${n2.includes}"-\u10E1`;
          if ("regex" === n2.format) return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D5\u10D4\u10DA\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10E8\u10D4\u10D4\u10E1\u10D0\u10D1\u10D0\u10DB\u10D4\u10D1\u10DD\u10D3\u10D4\u10E1 \u10E8\u10D0\u10D1\u10DA\u10DD\u10DC\u10E1 ${n2.pattern}`;
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E0\u10D8\u10EA\u10EE\u10D5\u10D8: \u10E3\u10DC\u10D3\u10D0 \u10D8\u10E7\u10DD\u10E1 ${n2.divisor}-\u10D8\u10E1 \u10EF\u10D4\u10E0\u10D0\u10D3\u10D8`;
        case "unrecognized_keys":
          return `\u10E3\u10EA\u10DC\u10DD\u10D1\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1${n2.keys.length > 1 ? "\u10D4\u10D1\u10D8" : "\u10D8"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10D2\u10D0\u10E1\u10D0\u10E6\u10D4\u10D1\u10D8 ${n2.origin}-\u10E8\u10D8`;
        case "invalid_union":
        default:
          return "\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10E8\u10D4\u10E7\u10D5\u10D0\u10DC\u10D0";
        case "invalid_element":
          return `\u10D0\u10E0\u10D0\u10E1\u10EC\u10DD\u10E0\u10D8 \u10DB\u10DC\u10D8\u10E8\u10D5\u10DC\u10D4\u10DA\u10DD\u10D1\u10D0 ${n2.origin}-\u10E8\u10D8`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 500155, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return (0, i.default)();
  };
  let i = n(e.r(887335));
  t.exports = r.default;
}, 887335, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u178F\u17BD\u17A2\u1780\u17D2\u179F\u179A", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, file: { unit: "\u1794\u17C3", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, array: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, set: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" }, map: { unit: "\u1792\u17B6\u178F\u17BB", verb: "\u1782\u17BD\u179A\u1798\u17B6\u1793" } }, t2 = { regex: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B", email: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793\u17A2\u17CA\u17B8\u1798\u17C2\u179B", url: "URL", emoji: "\u179F\u1789\u17D2\u1789\u17B6\u17A2\u17B6\u179A\u1798\u17D2\u1798\u178E\u17CD", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 \u1793\u17B7\u1784\u1798\u17C9\u17C4\u1784 ISO", date: "\u1780\u17B6\u179B\u1794\u179A\u17B7\u1785\u17D2\u1786\u17C1\u1791 ISO", time: "\u1798\u17C9\u17C4\u1784 ISO", duration: "\u179A\u1799\u17C8\u1796\u17C1\u179B ISO", ipv4: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4", ipv6: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6", mac: "\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 MAC", cidrv4: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv4", cidrv6: "\u178A\u17C2\u1793\u17A2\u17B6\u179F\u1799\u178A\u17D2\u178B\u17B6\u1793 IPv6", base64: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64", base64url: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u17A2\u17CA\u17B7\u1780\u17BC\u178A base64url", json_string: "\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A JSON", e164: "\u179B\u17C1\u1781 E.164", credit_card: "\u179B\u17C1\u1781\u1794\u17D0\u178E\u17D2\u178E\u17A5\u178E\u1791\u17B6\u1793", currency_code: "\u1780\u17BC\u178A\u179A\u17BC\u1794\u17B7\u1799\u1794\u17D0\u178E\u17D2\u178E", iban: "IBAN", jwt: "JWT", template_literal: "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B" }, r2 = { nan: "NaN", number: "\u179B\u17C1\u1781", array: "\u17A2\u17B6\u179A\u17C1 (Array)", null: "\u1782\u17D2\u1798\u17B6\u1793\u178F\u1798\u17D2\u179B\u17C3 (null)" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A instanceof ${n2.expected} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${i2}`;
          return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${e3} \u1794\u17C9\u17BB\u1793\u17D2\u178F\u17C2\u1791\u1791\u17BD\u179B\u1794\u17B6\u1793 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1794\u1789\u17D2\u1785\u17BC\u179B\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u1787\u1798\u17D2\u179A\u17BE\u179F\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1787\u17B6\u1798\u17BD\u1799\u1780\u17D2\u1793\u17BB\u1784\u1785\u17C6\u178E\u17C4\u1798 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${n2.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${t3} ${n2.maximum.toString()} ${r3.unit ?? "\u1792\u17B6\u178F\u17BB"}`;
          return `\u1792\u17C6\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${n2.origin ?? "\u178F\u1798\u17D2\u179B\u17C3"} ${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${n2.origin} ${t3} ${n2.minimum.toString()} ${r3.unit}`;
          return `\u178F\u17BC\u1785\u1796\u17C1\u1780\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1780\u17B6\u179A ${n2.origin} ${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1785\u17B6\u1794\u17CB\u1795\u17D2\u178F\u17BE\u1798\u178A\u17C4\u1799 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1794\u1789\u17D2\u1785\u1794\u17CB\u178A\u17C4\u1799 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u1798\u17B6\u1793 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u1781\u17D2\u179F\u17C2\u17A2\u1780\u17D2\u179F\u179A\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1795\u17D2\u1782\u17BC\u1795\u17D2\u1782\u1784\u1793\u17B9\u1784\u1791\u1798\u17D2\u179A\u1784\u17CB\u178A\u17C2\u179B\u1794\u17B6\u1793\u1780\u17C6\u178E\u178F\u17CB ${n2.pattern}`;
          return `\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u179B\u17C1\u1781\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u17D6 \u178F\u17D2\u179A\u17BC\u179C\u178F\u17C2\u1787\u17B6\u1796\u17A0\u17BB\u1782\u17BB\u178E\u1793\u17C3 ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u179A\u1780\u1783\u17BE\u1789\u179F\u17C4\u1798\u17B7\u1793\u179F\u17D2\u1782\u17B6\u179B\u17CB\u17D6 ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u179F\u17C4\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C";
        case "invalid_element":
          return `\u1791\u17B7\u1793\u17D2\u1793\u1793\u17D0\u1799\u1798\u17B7\u1793\u178F\u17D2\u179A\u17B9\u1798\u178F\u17D2\u179A\u17BC\u179C\u1793\u17C5\u1780\u17D2\u1793\u17BB\u1784 ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 290791, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0C85\u0C95\u0CCD\u0CB7\u0CB0\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, file: { unit: "\u0CAC\u0CC8\u0C9F\u0CCD\u200C\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, array: { unit: "\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, set: { unit: "\u0CB5\u0CB8\u0CCD\u0CA4\u0CC1\u0C97\u0CB3\u0CC1", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" }, map: { unit: "entries", verb: "\u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1" } }, t2 = { regex: "\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD", email: "email \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95\u0CA6 \u0CB8\u0CAE\u0CAF", date: "ISO \u0CA6\u0CBF\u0CA8\u0CBE\u0C82\u0C95", time: "ISO \u0CB8\u0CAE\u0CAF", duration: "ISO \u0C85\u0CB5\u0CA7\u0CBF", ipv4: "IPv4 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", ipv6: "IPv6 \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", mac: "MAC \u0CB5\u0CBF\u0CB3\u0CBE\u0CB8", cidrv4: "IPv4 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF", cidrv6: "IPv6 \u0CB5\u0CCD\u0CAF\u0CBE\u0CAA\u0CCD\u0CA4\u0CBF\u0CAF", base64: "base64-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", base64url: "base64url-encoded\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", json_string: "JSON\u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD", e164: "E.164 \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6", credit_card: "\u0C95\u0CCD\u0CB0\u0CC6\u0CA1\u0CBF\u0C9F\u0CCD \u0C95\u0CBE\u0CB0\u0CCD\u0CA1\u0CCD \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6", currency_code: "\u0C95\u0CB0\u0CC6\u0CA8\u0CCD\u0CB8\u0CBF \u0C95\u0CCB\u0CA1\u0CCD", iban: "IBAN", jwt: "JWT", template_literal: "\u0C87\u0CA8\u0CCD\u0CAA\u0CC1\u0C9F\u0CCD" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${e3}, \u0CB8\u0CCD\u0CB5\u0CC0\u0C95\u0CB0\u0CBF\u0CB8\u0CBF\u0CA6\u0CA8\u0CC1 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C86\u0CAF\u0CCD\u0C95\u0CC6: \u0C87\u0CB5\u0CC1\u0C97\u0CB3\u0CB2\u0CCD\u0CB2\u0CBF \u0C92\u0C82\u0CA6\u0CA8\u0CCD\u0CA8\u0CC1 \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${n2.origin ?? "value"} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0C85\u0C82\u0CB6\u0C97\u0CB3\u0CC1"}`;
          return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0CA6\u0CCA\u0CA1\u0CCD\u0CA1\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${n2.origin ?? "value"} \u0C8E\u0C82\u0CA6\u0CC1 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${n2.origin} \u0CB9\u0CCA\u0C82\u0CA6\u0CB2\u0CC1 ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CBF\u0C95\u0CCD\u0C95\u0CA6\u0CC1: \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${n2.origin} \u0C8E\u0C82\u0CA6\u0CC1 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0CAA\u0CCD\u0CB0\u0CBE\u0CB0\u0C82\u0CAD\u0CBF\u0CB8\u0CAC\u0CC7\u0C95\u0CC1 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C87\u0CA6\u0CB0\u0CCA\u0C82\u0CA6\u0CBF\u0C97\u0CC6 \u0C95\u0CCA\u0CA8\u0CC6\u0C97\u0CCA\u0CB3\u0CCD\u0CB3\u0CAC\u0CC7\u0C95\u0CC1 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0C92\u0CB3\u0C97\u0CCA\u0C82\u0CA1\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0CB8\u0CCD\u0C9F\u0CCD\u0CB0\u0CBF\u0C82\u0C97\u0CCD: \u0CAE\u0CBE\u0CA6\u0CB0\u0CBF\u0C97\u0CC6 \u0CB9\u0CCA\u0C82\u0CA6\u0CBF\u0C95\u0CC6\u0CAF\u0CBE\u0C97\u0CAC\u0CC7\u0C95\u0CC1 ${n2.pattern}`;
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6: \u0CAC\u0CB9\u0CC1\u0CB8\u0C82\u0C96\u0CCD\u0CAF\u0CC6\u0CAF\u0CBE\u0C97\u0CBF\u0CB0\u0CAC\u0CC7\u0C95\u0CC1 ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u0C97\u0CC1\u0CB0\u0CC1\u0CA4\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CA6 \u0C95\u0CC0 ${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6 \u0C95\u0CC0 \u0C87\u0CA8\u0CCD ${n2.origin}`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CA4\u0CBE\u0CB0\u0CA4\u0CAE\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF. \u0CA8\u0CBF\u0CB0\u0CC0\u0C95\u0CCD\u0CB7\u0CBF\u0CB8\u0CB2\u0CBE\u0C97\u0CBF\u0CA6\u0CC6 ${e3}`;
          }
          return "\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD";
        case "invalid_element":
          return `\u0CB0\u0CB2\u0CCD\u0CB2\u0CBF \u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0CAE\u0CCC\u0CB2\u0CCD\u0CAF ${n2.origin}`;
        default:
          return "\u0C85\u0CAE\u0CBE\u0CA8\u0CCD\u0CAF \u0C87\u0CA8\u0CCD\u200C\u0CAA\u0CC1\u0C9F\u0CCD";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 297165, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\uBB38\uC790", verb: "to have" }, file: { unit: "\uBC14\uC774\uD2B8", verb: "to have" }, array: { unit: "\uAC1C", verb: "to have" }, set: { unit: "\uAC1C", verb: "to have" }, map: { unit: "\uAC1C", verb: "to have" } }, t2 = { regex: "\uC785\uB825", email: "\uC774\uBA54\uC77C \uC8FC\uC18C", url: "URL", emoji: "\uC774\uBAA8\uC9C0", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \uB0A0\uC9DC\uC2DC\uAC04", date: "ISO \uB0A0\uC9DC", time: "ISO \uC2DC\uAC04", duration: "ISO \uAE30\uAC04", ipv4: "IPv4 \uC8FC\uC18C", ipv6: "IPv6 \uC8FC\uC18C", mac: "MAC \uC8FC\uC18C", cidrv4: "IPv4 \uBC94\uC704", cidrv6: "IPv6 \uBC94\uC704", base64: "base64 \uC778\uCF54\uB529 \uBB38\uC790\uC5F4", base64url: "base64url \uC778\uCF54\uB529 \uBB38\uC790\uC5F4", json_string: "JSON \uBB38\uC790\uC5F4", e164: "E.164 \uBC88\uD638", credit_card: "\uC2E0\uC6A9\uCE74\uB4DC \uBC88\uD638", currency_code: "\uD1B5\uD654 \uCF54\uB4DC", iban: "IBAN", jwt: "JWT", template_literal: "\uC785\uB825" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 instanceof ${n2.expected}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${i2}\uC785\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C \uC785\uB825: \uC608\uC0C1 \uD0C0\uC785\uC740 ${e3}, \uBC1B\uC740 \uD0C0\uC785\uC740 ${i2}\uC785\uB2C8\uB2E4`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\uC798\uBABB\uB41C \uC785\uB825: \uAC12\uC740 ${o.stringifyPrimitive(n2.values[0])} \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C \uC635\uC158: ${o.joinValues(n2.values, "\uB610\uB294 ")} \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
        case "too_big": {
          let t3 = n2.inclusive ? "\uC774\uD558" : "\uBBF8\uB9CC", r3 = "\uBBF8\uB9CC" === t3 ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4", i2 = e2[n2.origin] ?? null, a2 = i2?.unit ?? "\uC694\uC18C";
          if (i2) return `${n2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${n2.maximum.toString()}${a2} ${t3}${r3}`;
          return `${n2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4: ${n2.maximum.toString()} ${t3}${r3}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? "\uC774\uC0C1" : "\uCD08\uACFC", r3 = "\uC774\uC0C1" === t3 ? "\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4" : "\uC5EC\uC57C \uD569\uB2C8\uB2E4", i2 = e2[n2.origin] ?? null, a2 = i2?.unit ?? "\uC694\uC18C";
          if (i2) return `${n2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${n2.minimum.toString()}${a2} ${t3}${r3}`;
          return `${n2.origin ?? "\uAC12"}\uC774 \uB108\uBB34 \uC791\uC2B5\uB2C8\uB2E4: ${n2.minimum.toString()} ${t3}${r3}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${n2.prefix}"(\uC73C)\uB85C \uC2DC\uC791\uD574\uC57C \uD569\uB2C8\uB2E4`;
          if ("ends_with" === n2.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${n2.suffix}"(\uC73C)\uB85C \uB05D\uB098\uC57C \uD569\uB2C8\uB2E4`;
          if ("includes" === n2.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: "${n2.includes}"\uC744(\uB97C) \uD3EC\uD568\uD574\uC57C \uD569\uB2C8\uB2E4`;
          if ("regex" === n2.format) return `\uC798\uBABB\uB41C \uBB38\uC790\uC5F4: \uC815\uADDC\uC2DD ${n2.pattern} \uD328\uD134\uACFC \uC77C\uCE58\uD574\uC57C \uD569\uB2C8\uB2E4`;
          return `\uC798\uBABB\uB41C ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\uC798\uBABB\uB41C \uC22B\uC790: ${n2.divisor}\uC758 \uBC30\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4`;
        case "unrecognized_keys":
          return `\uC778\uC2DD\uD560 \uC218 \uC5C6\uB294 \uD0A4: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\uC798\uBABB\uB41C \uD0A4: ${n2.origin}`;
        case "invalid_union":
        default:
          return "\uC798\uBABB\uB41C \uC785\uB825";
        case "invalid_element":
          return `\uC798\uBABB\uB41C \uAC12: ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 703303, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e2 = { string: { unit: { one: "simbolis", few: "simboliai", many: "simboli\u0173" }, verb: { smaller: { inclusive: "turi b\u016Bti ne ilgesn\u0117 kaip", notInclusive: "turi b\u016Bti trumpesn\u0117 kaip" }, bigger: { inclusive: "turi b\u016Bti ne trumpesn\u0117 kaip", notInclusive: "turi b\u016Bti ilgesn\u0117 kaip" } } }, file: { unit: { one: "baitas", few: "baitai", many: "bait\u0173" }, verb: { smaller: { inclusive: "turi b\u016Bti ne didesnis kaip", notInclusive: "turi b\u016Bti ma\u017Eesnis kaip" }, bigger: { inclusive: "turi b\u016Bti ne ma\u017Eesnis kaip", notInclusive: "turi b\u016Bti didesnis kaip" } } }, array: { unit: { one: "element\u0105", few: "elementus", many: "element\u0173" }, verb: { smaller: { inclusive: "turi tur\u0117ti ne daugiau kaip", notInclusive: "turi tur\u0117ti ma\u017Eiau kaip" }, bigger: { inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip", notInclusive: "turi tur\u0117ti daugiau kaip" } } }, set: { unit: { one: "element\u0105", few: "elementus", many: "element\u0173" }, verb: { smaller: { inclusive: "turi tur\u0117ti ne daugiau kaip", notInclusive: "turi tur\u0117ti ma\u017Eiau kaip" }, bigger: { inclusive: "turi tur\u0117ti ne ma\u017Eiau kaip", notInclusive: "turi tur\u0117ti daugiau kaip" } } } };
      function t2(t3, r3, n3, i2) {
        let a2 = e2[t3] ?? null;
        return null === a2 ? a2 : { unit: a2.unit[r3], verb: a2.verb[i2][n3 ? "inclusive" : "notInclusive"] };
      }
      let r2 = { regex: "\u012Fvestis", email: "el. pa\u0161to adresas", url: "URL", emoji: "jaustukas", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO data ir laikas", date: "ISO data", time: "ISO laikas", duration: "ISO trukm\u0117", ipv4: "IPv4 adresas", ipv6: "IPv6 adresas", mac: "MAC adresas", cidrv4: "IPv4 tinklo prefiksas (CIDR)", cidrv6: "IPv6 tinklo prefiksas (CIDR)", base64: "base64 u\u017Ekoduota eilut\u0117", base64url: "base64url u\u017Ekoduota eilut\u0117", json_string: "JSON eilut\u0117", e164: "E.164 numeris", credit_card: "kredito kortel\u0117s numeris", currency_code: "valiutos kodas", iban: "IBAN", jwt: "JWT", template_literal: "\u012Fvestis" }, n2 = { nan: "NaN", number: "skai\u010Dius", bigint: "sveikasis skai\u010Dius", string: "eilut\u0117", boolean: "login\u0117 reik\u0161m\u0117", undefined: "neapibr\u0117\u017Eta reik\u0161m\u0117", function: "funkcija", symbol: "simbolis", array: "masyvas", object: "objektas", null: "nulin\u0117 reik\u0161m\u0117" };
      return (e3) => {
        switch (e3.code) {
          case "invalid_type": {
            let t3 = n2[e3.expected] ?? e3.expected, r3 = o.parsedType(e3.input), i2 = n2[r3] ?? r3;
            if (/^[A-Z]/.test(e3.expected)) return `Gautas tipas ${i2}, o tik\u0117tasi - instanceof ${e3.expected}`;
            return `Gautas tipas ${i2}, o tik\u0117tasi - ${t3}`;
          }
          case "invalid_value":
            if (1 === e3.values.length) return `Privalo b\u016Bti ${o.stringifyPrimitive(e3.values[0])}`;
            return `Privalo b\u016Bti vienas i\u0161 ${o.joinValues(e3.values, "|")} pasirinkim\u0173`;
          case "too_big": {
            let r3 = n2[e3.origin] ?? e3.origin, i2 = t2(e3.origin, l(Number(e3.maximum)), e3.inclusive ?? false, "smaller");
            if (i2?.verb) return `${u(r3 ?? e3.origin ?? "reik\u0161m\u0117")} ${i2.verb} ${e3.maximum.toString()} ${i2.unit ?? "element\u0173"}`;
            let a2 = e3.inclusive ? "ne didesnis kaip" : "ma\u017Eesnis kaip";
            return `${u(r3 ?? e3.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a2} ${e3.maximum.toString()} ${i2?.unit}`;
          }
          case "too_small": {
            let r3 = n2[e3.origin] ?? e3.origin, i2 = t2(e3.origin, l(Number(e3.minimum)), e3.inclusive ?? false, "bigger");
            if (i2?.verb) return `${u(r3 ?? e3.origin ?? "reik\u0161m\u0117")} ${i2.verb} ${e3.minimum.toString()} ${i2.unit ?? "element\u0173"}`;
            let a2 = e3.inclusive ? "ne ma\u017Eesnis kaip" : "didesnis kaip";
            return `${u(r3 ?? e3.origin ?? "reik\u0161m\u0117")} turi b\u016Bti ${a2} ${e3.minimum.toString()} ${i2?.unit}`;
          }
          case "invalid_format":
            if ("starts_with" === e3.format) return `Eilut\u0117 privalo prasid\u0117ti "${e3.prefix}"`;
            if ("ends_with" === e3.format) return `Eilut\u0117 privalo pasibaigti "${e3.suffix}"`;
            if ("includes" === e3.format) return `Eilut\u0117 privalo \u012Ftraukti "${e3.includes}"`;
            if ("regex" === e3.format) return `Eilut\u0117 privalo atitikti ${e3.pattern}`;
            return `Neteisingas ${r2[e3.format] ?? e3.format}`;
          case "not_multiple_of":
            return `Skai\u010Dius privalo b\u016Bti ${e3.divisor} kartotinis.`;
          case "unrecognized_keys":
            return `Neatpa\u017Eint${e3.keys.length > 1 ? "i" : "as"} rakt${e3.keys.length > 1 ? "ai" : "as"}: ${o.joinValues(e3.keys, ", ")}`;
          case "invalid_key":
            return "Rastas klaidingas raktas";
          case "invalid_union":
          default:
            return "Klaidinga \u012Fvestis";
          case "invalid_element": {
            let t3 = n2[e3.origin] ?? e3.origin;
            return `${u(t3 ?? e3.origin ?? "reik\u0161m\u0117")} turi klaiding\u0105 \u012Fvest\u012F`;
          }
        }
      };
    })() };
  };
  let o = a(e.r(77331)), u = (e2) => e2.charAt(0).toUpperCase() + e2.slice(1);
  function l(e2) {
    let t2 = Math.abs(e2), r2 = t2 % 10, n2 = t2 % 100;
    return n2 >= 11 && n2 <= 19 || 0 === r2 ? "many" : 1 === r2 ? "one" : "few";
  }
  t.exports = r.default;
}, 136935, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0437\u043D\u0430\u0446\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, file: { unit: "\u0431\u0430\u0458\u0442\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, array: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, set: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" }, map: { unit: "\u0441\u0442\u0430\u0432\u043A\u0438", verb: "\u0434\u0430 \u0438\u043C\u0430\u0430\u0442" } }, t2 = { regex: "\u0432\u043D\u0435\u0441", email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u043D\u0430 \u0435-\u043F\u043E\u0448\u0442\u0430", url: "URL", emoji: "\u0435\u043C\u043E\u045F\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0443\u043C \u0438 \u0432\u0440\u0435\u043C\u0435", date: "ISO \u0434\u0430\u0442\u0443\u043C", time: "ISO \u0432\u0440\u0435\u043C\u0435", duration: "ISO \u0432\u0440\u0435\u043C\u0435\u0442\u0440\u0430\u0435\u045A\u0435", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441\u0430", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441\u0430", mac: "MAC \u0430\u0434\u0440\u0435\u0441\u0430", cidrv4: "IPv4 \u043E\u043F\u0441\u0435\u0433", cidrv6: "IPv6 \u043E\u043F\u0441\u0435\u0433", base64: "base64-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430", base64url: "base64url-\u0435\u043D\u043A\u043E\u0434\u0438\u0440\u0430\u043D\u0430 \u043D\u0438\u0437\u0430", json_string: "JSON \u043D\u0438\u0437\u0430", e164: "E.164 \u0431\u0440\u043E\u0458", credit_card: "\u0431\u0440\u043E\u0458 \u043D\u0430 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u0447\u043A\u0430", currency_code: "\u043A\u043E\u0434 \u043D\u0430 \u0432\u0430\u043B\u0443\u0442\u0430", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u043D\u0435\u0441" }, r2 = { nan: "NaN", number: "\u0431\u0440\u043E\u0458", array: "\u043D\u0438\u0437\u0430" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 instanceof ${n2.expected}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${i2}`;
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${e3}, \u043F\u0440\u0438\u043C\u0435\u043D\u043E ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Invalid input: expected ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0413\u0440\u0435\u0448\u0430\u043D\u0430 \u043E\u043F\u0446\u0438\u0458\u0430: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 \u0435\u0434\u043D\u0430 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${n2.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0438\u043C\u0430 ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0438"}`;
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u0433\u043E\u043B\u0435\u043C: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${n2.origin ?? "\u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442\u0430"} \u0434\u0430 \u0431\u0438\u0434\u0435 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${n2.origin} \u0434\u0430 \u0438\u043C\u0430 ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u041F\u0440\u0435\u043C\u043D\u043E\u0433\u0443 \u043C\u0430\u043B: \u0441\u0435 \u043E\u0447\u0435\u043A\u0443\u0432\u0430 ${n2.origin} \u0434\u0430 \u0431\u0438\u0434\u0435 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u043F\u043E\u0447\u043D\u0443\u0432\u0430 \u0441\u043E "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0437\u0430\u0432\u0440\u0448\u0443\u0432\u0430 \u0441\u043E "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0432\u043A\u043B\u0443\u0447\u0443\u0432\u0430 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u041D\u0435\u0432\u0430\u0436\u0435\u0447\u043A\u0430 \u043D\u0438\u0437\u0430: \u043C\u043E\u0440\u0430 \u0434\u0430 \u043E\u0434\u0433\u043E\u0430\u0440\u0430 \u043D\u0430 \u043F\u0430\u0442\u0435\u0440\u043D\u043E\u0442 ${n2.pattern}`;
          return `Invalid ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u0431\u0440\u043E\u0458: \u043C\u043E\u0440\u0430 \u0434\u0430 \u0431\u0438\u0434\u0435 \u0434\u0435\u043B\u0438\u0432 \u0441\u043E ${n2.divisor}`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D\u0438 \u043A\u043B\u0443\u0447\u0435\u0432\u0438" : "\u041D\u0435\u043F\u0440\u0435\u043F\u043E\u0437\u043D\u0430\u0435\u043D \u043A\u043B\u0443\u0447"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0413\u0440\u0435\u0448\u0435\u043D \u043A\u043B\u0443\u0447 \u0432\u043E ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u0413\u0440\u0435\u0448\u0435\u043D \u0432\u043D\u0435\u0441";
        case "invalid_element":
          return `\u0413\u0440\u0435\u0448\u043D\u0430 \u0432\u0440\u0435\u0434\u043D\u043E\u0441\u0442 \u0432\u043E ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 295097, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "aksara", verb: "mempunyai" }, file: { unit: "bait", verb: "mempunyai" }, array: { unit: "elemen", verb: "mempunyai" }, set: { unit: "elemen", verb: "mempunyai" }, map: { unit: "elemen", verb: "mempunyai" } }, t2 = { regex: "input", email: "alamat e-mel", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "tarikh masa ISO", date: "tarikh ISO", time: "masa ISO", duration: "tempoh ISO", ipv4: "alamat IPv4", ipv6: "alamat IPv6", mac: "alamat MAC", cidrv4: "julat IPv4", cidrv6: "julat IPv6", base64: "string dikodkan base64", base64url: "string dikodkan base64url", json_string: "string JSON", e164: "nombor E.164", credit_card: "nombor kad kredit", currency_code: "kod mata wang", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", number: "nombor" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Input tidak sah: dijangka instanceof ${n2.expected}, diterima ${i2}`;
          return `Input tidak sah: dijangka ${e3}, diterima ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Input tidak sah: dijangka ${o.stringifyPrimitive(n2.values[0])}`;
          return `Pilihan tidak sah: dijangka salah satu daripada ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Terlalu besar: dijangka ${n2.origin ?? "nilai"} ${r3.verb} ${t3}${n2.maximum.toString()} ${r3.unit ?? "elemen"}`;
          return `Terlalu besar: dijangka ${n2.origin ?? "nilai"} adalah ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Terlalu kecil: dijangka ${n2.origin} ${r3.verb} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Terlalu kecil: dijangka ${n2.origin} adalah ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `String tidak sah: mesti bermula dengan "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `String tidak sah: mesti berakhir dengan "${n2.suffix}"`;
          if ("includes" === n2.format) return `String tidak sah: mesti mengandungi "${n2.includes}"`;
          if ("regex" === n2.format) return `String tidak sah: mesti sepadan dengan corak ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} tidak sah`;
        case "not_multiple_of":
          return `Nombor tidak sah: perlu gandaan ${n2.divisor}`;
        case "unrecognized_keys":
          return `Kunci tidak dikenali: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Kunci tidak sah dalam ${n2.origin}`;
        case "invalid_union":
        default:
          return "Input tidak sah";
        case "invalid_element":
          return `Nilai tidak sah dalam ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 276123, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0905\u0915\u094D\u0937\u0930", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, file: { unit: "\u092C\u093E\u0907\u091F", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, array: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, set: { unit: "\u0924\u0924\u094D\u0935", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" }, map: { unit: "\u092A\u094D\u0930\u0935\u093F\u0937\u094D\u091F\u093F", verb: "\u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B" } }, t2 = { regex: "\u0907\u0928\u092A\u0941\u091F", email: "\u0907\u092E\u0947\u0932 \u0920\u0947\u0917\u093E\u0928\u093E", url: "URL", emoji: "\u0907\u092E\u094B\u091C\u0940", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u092E\u093F\u0924\u093F \u0930 \u0938\u092E\u092F", date: "ISO \u092E\u093F\u0924\u093F", time: "ISO \u0938\u092E\u092F", duration: "ISO \u0905\u0935\u0927\u093F", ipv4: "IPv4 \u0920\u0947\u0917\u093E\u0928\u093E", ipv6: "IPv6 \u0920\u0947\u0917\u093E\u0928\u093E", mac: "MAC \u0920\u0947\u0917\u093E\u0928\u093E", cidrv4: "IPv4 \u0926\u093E\u092F\u0930\u093E", cidrv6: "IPv6 \u0926\u093E\u092F\u0930\u093E", base64: "base64-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919", base64url: "base64url-\u0907\u0928\u094D\u0915\u094B\u0921 \u0917\u0930\u093F\u090F\u0915\u094B \u0938\u094D\u091F\u094D\u0930\u093F\u0919", json_string: "JSON \u0938\u094D\u091F\u094D\u0930\u093F\u0919", e164: "E.164 \u0928\u092E\u094D\u092C\u0930", credit_card: "\u0915\u094D\u0930\u0947\u0921\u093F\u091F \u0915\u093E\u0930\u094D\u0921 \u0928\u092E\u094D\u092C\u0930", currency_code: "\u092E\u0941\u0926\u094D\u0930\u093E \u0915\u094B\u0921", iban: "IBAN", jwt: "JWT", template_literal: "\u0907\u0928\u092A\u0941\u091F" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e3}, \u092A\u094D\u0930\u093E\u092A\u094D\u0924 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0935\u093F\u0915\u0932\u094D\u092A: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 \u092E\u093E\u0928\u0939\u0930\u0942 \u092E\u0927\u094D\u092F\u0947 \u090F\u0915 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${n2.origin ?? "\u092E\u093E\u0928"} \u092E\u093E ${t3}${n2.maximum.toString()} ${r3.unit} ${r3.verb}`;
          return `\u0927\u0947\u0930\u0948 \u0920\u0942\u0932\u094B: ${n2.origin ?? "\u092E\u093E\u0928"} ${t3}${n2.maximum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${n2.origin} \u092E\u093E ${t3}${n2.minimum.toString()} ${r3.unit} ${r3.verb}`;
          return `\u0927\u0947\u0930\u0948 \u0938\u093E\u0928\u094B: ${n2.origin} ${t3}${n2.minimum.toString()} \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${n2.prefix}" \u092C\u093E\u091F \u0938\u0941\u0930\u0941 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("ends_with" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${n2.suffix}" \u092E\u093E \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("includes" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: "${n2.includes}" \u0938\u092E\u093E\u0935\u0947\u0936 \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
          if ("regex" === n2.format) return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u094D\u091F\u094D\u0930\u093F\u0919: \u0922\u093E\u0901\u091A\u093E ${n2.pattern} \u0938\u0901\u0917 \u092E\u0947\u0932 \u0916\u093E\u0928\u0941\u092A\u0930\u094D\u091B`;
          return `\u0905\u092E\u093E\u0928\u094D\u092F ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0938\u0902\u0916\u094D\u092F\u093E: ${n2.divisor} \u0915\u094B \u0917\u0941\u0923\u091C \u0939\u0941\u0928\u0941\u092A\u0930\u094D\u091B`;
        case "unrecognized_keys":
          return `\u0905\u092A\u0930\u093F\u091A\u093F\u0924 \u0915\u0941\u091E\u094D\u091C\u0940${n2.keys.length > 1 ? "\u0939\u0930\u0942" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u0915\u0941\u091E\u094D\u091C\u0940: ${n2.origin} \u092E\u093E`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u0905\u092E\u093E\u0928\u094D\u092F \u0921\u093F\u0938\u094D\u0915\u094D\u0930\u093F\u092E\u093F\u0928\u0947\u091F\u0930 \u092E\u093E\u0928: \u0905\u092A\u0947\u0915\u094D\u0937\u093F\u0924 ${e3}`;
          }
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
        case "invalid_element":
          return `\u0905\u092E\u093E\u0928\u094D\u092F \u092E\u093E\u0928: ${n2.origin} \u092E\u093E`;
        default:
          return "\u0905\u092E\u093E\u0928\u094D\u092F \u0907\u0928\u092A\u0941\u091F";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 575846, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "tekens", verb: "heeft" }, file: { unit: "bytes", verb: "heeft" }, array: { unit: "elementen", verb: "heeft" }, set: { unit: "elementen", verb: "heeft" }, map: { unit: "elementen", verb: "heeft" } }, t2 = { regex: "invoer", email: "emailadres", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum en tijd", date: "ISO datum", time: "ISO tijd", duration: "ISO duur", ipv4: "IPv4-adres", ipv6: "IPv6-adres", mac: "MAC-adres", cidrv4: "IPv4-bereik", cidrv6: "IPv6-bereik", base64: "base64-gecodeerde tekst", base64url: "base64 URL-gecodeerde tekst", json_string: "JSON string", e164: "E.164-nummer", credit_card: "creditcardnummer", currency_code: "valutacode", iban: "IBAN", jwt: "JWT", template_literal: "invoer" }, r2 = { nan: "NaN", number: "getal" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ongeldige invoer: verwacht instanceof ${n2.expected}, ontving ${i2}`;
          return `Ongeldige invoer: verwacht ${e3}, ontving ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ongeldige invoer: verwacht ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ongeldige optie: verwacht \xE9\xE9n van ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null, i2 = "date" === n2.origin ? "laat" : "string" === n2.origin ? "lang" : "groot";
          if (r3) return `Te ${i2}: verwacht dat ${n2.origin ?? "waarde"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "elementen"} ${r3.verb}`;
          return `Te ${i2}: verwacht dat ${n2.origin ?? "waarde"} ${t3}${n2.maximum.toString()} is`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null, i2 = "date" === n2.origin ? "vroeg" : "string" === n2.origin ? "kort" : "klein";
          if (r3) return `Te ${i2}: verwacht dat ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} ${r3.verb}`;
          return `Te ${i2}: verwacht dat ${n2.origin} ${t3}${n2.minimum.toString()} is`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ongeldige tekst: moet met "${n2.prefix}" beginnen`;
          if ("ends_with" === n2.format) return `Ongeldige tekst: moet op "${n2.suffix}" eindigen`;
          if ("includes" === n2.format) return `Ongeldige tekst: moet "${n2.includes}" bevatten`;
          if ("regex" === n2.format) return `Ongeldige tekst: moet overeenkomen met patroon ${n2.pattern}`;
          return `Ongeldig: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ongeldig getal: moet een veelvoud van ${n2.divisor} zijn`;
        case "unrecognized_keys":
          return `Onbekende key${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ongeldige key in ${n2.origin}`;
        case "invalid_union":
        default:
          return "Ongeldige invoer";
        case "invalid_element":
          return `Ongeldige waarde in ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 349863, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "teikn", verb: "\xE5 ha" }, file: { unit: "bytes", verb: "\xE5 ha" }, array: { unit: "element", verb: "\xE5 innehalde" }, set: { unit: "element", verb: "\xE5 innehalde" }, map: { unit: "element", verb: "\xE5 innehalde" } }, t2 = { regex: "input", email: "e-postadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkeslett", date: "ISO-dato", time: "ISO-klokkeslett", duration: "ISO-varigheit", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spekter", cidrv6: "IPv6-spekter", base64: "base64-enkoda streng", base64url: "base64url-enkoda streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kredittkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", number: "tal", array: "liste" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ugyldig input: forventa instanceof ${n2.expected}, fekk ${i2}`;
          return `Ugyldig input: forventa ${e3}, fekk ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ugyldig verdi: forventa ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ugyldig val: forventa eitt av ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `For stor(t): forventa ${n2.origin ?? "value"} til \xE5 ha ${t3}${n2.maximum.toString()} ${r3.unit ?? "element"}`;
          return `For stor(t): forventa ${n2.origin ?? "value"} til \xE5 ha ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `For lite(n): forventa ${n2.origin} til \xE5 ha ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `For lite(n): forventa ${n2.origin} til \xE5 ha ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ugyldig streng: m\xE5 starte med "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Ugyldig streng: m\xE5 slutte med "${n2.suffix}"`;
          if ("includes" === n2.format) return `Ugyldig streng: m\xE5 innehalde "${n2.includes}"`;
          if ("regex" === n2.format) return `Ugyldig streng: m\xE5 matche m\xF8nsteret ${n2.pattern}`;
          return `Ugyldig ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ugyldig tal: m\xE5 vere eit multiplum av ${n2.divisor}`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Ukjende n\xF8klar" : "Ukjend n\xF8kkel"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8kkel i ${n2.origin}`;
        case "invalid_union":
        default:
          return "Ugyldig input";
        case "invalid_element":
          return `Ugyldig verdi i ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 840858, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "tegn", verb: "\xE5 ha" }, file: { unit: "bytes", verb: "\xE5 ha" }, array: { unit: "elementer", verb: "\xE5 inneholde" }, set: { unit: "elementer", verb: "\xE5 inneholde" }, map: { unit: "elementer", verb: "\xE5 inneholde" } }, t2 = { regex: "input", email: "e-postadresse", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO dato- og klokkeslett", date: "ISO-dato", time: "ISO-klokkeslett", duration: "ISO-varighet", ipv4: "IPv4-adresse", ipv6: "IPv6-adresse", mac: "MAC-adresse", cidrv4: "IPv4-spekter", cidrv6: "IPv6-spekter", base64: "base64-enkodet streng", base64url: "base64url-enkodet streng", json_string: "JSON-streng", e164: "E.164-nummer", credit_card: "kredittkortnummer", currency_code: "valutakode", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", number: "tall", array: "liste" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ugyldig input: forventet instanceof ${n2.expected}, fikk ${i2}`;
          return `Ugyldig input: forventet ${e3}, fikk ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ugyldig verdi: forventet ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ugyldig valg: forventet en av ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `For stor(t): forventet ${n2.origin ?? "value"} til \xE5 ha ${t3}${n2.maximum.toString()} ${r3.unit ?? "elementer"}`;
          return `For stor(t): forventet ${n2.origin ?? "value"} til \xE5 ha ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `For lite(n): forventet ${n2.origin} til \xE5 ha ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `For lite(n): forventet ${n2.origin} til \xE5 ha ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ugyldig streng: m\xE5 starte med "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Ugyldig streng: m\xE5 ende med "${n2.suffix}"`;
          if ("includes" === n2.format) return `Ugyldig streng: m\xE5 inneholde "${n2.includes}"`;
          if ("regex" === n2.format) return `Ugyldig streng: m\xE5 matche m\xF8nsteret ${n2.pattern}`;
          return `Ugyldig ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ugyldig tall: m\xE5 v\xE6re et multiplum av ${n2.divisor}`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Ukjente n\xF8kler" : "Ukjent n\xF8kkel"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ugyldig n\xF8kkel i ${n2.origin}`;
        case "invalid_union":
        default:
          return "Ugyldig input";
        case "invalid_element":
          return `Ugyldig verdi i ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 711057, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "harf", verb: "olmal\u0131d\u0131r" }, file: { unit: "bayt", verb: "olmal\u0131d\u0131r" }, array: { unit: "unsur", verb: "olmal\u0131d\u0131r" }, set: { unit: "unsur", verb: "olmal\u0131d\u0131r" }, map: { unit: "unsur", verb: "olmal\u0131d\u0131r" } }, t2 = { regex: "giren", email: "epostag\xE2h", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO heng\xE2m\u0131", date: "ISO tarihi", time: "ISO zaman\u0131", duration: "ISO m\xFCddeti", ipv4: "IPv4 ni\u015F\xE2n\u0131", ipv6: "IPv6 ni\u015F\xE2n\u0131", mac: "MAC ni\u015F\xE2n\u0131", cidrv4: "IPv4 menzili", cidrv6: "IPv6 menzili", base64: "base64-\u015Fifreli metin", base64url: "base64url-\u015Fifreli metin", json_string: "JSON metin", e164: "E.164 say\u0131s\u0131", credit_card: "i'tib\xE2r kart\u0131 numaras\u0131", currency_code: "para birimi kodu", iban: "IBAN", jwt: "JWT", template_literal: "giren" }, r2 = { nan: "NaN", number: "numara", array: "saf", null: "gayb" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `F\xE2sit giren: umulan instanceof ${n2.expected}, al\u0131nan ${i2}`;
          return `F\xE2sit giren: umulan ${e3}, al\u0131nan ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `F\xE2sit giren: umulan ${o.stringifyPrimitive(n2.values[0])}`;
          return `F\xE2sit tercih: m\xFBteberler ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Fazla b\xFCy\xFCk: ${n2.origin ?? "value"}, ${t3}${n2.maximum.toString()} ${r3.unit ?? "elements"} sahip olmal\u0131yd\u0131.`;
          return `Fazla b\xFCy\xFCk: ${n2.origin ?? "value"}, ${t3}${n2.maximum.toString()} olmal\u0131yd\u0131.`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Fazla k\xFC\xE7\xFCk: ${n2.origin}, ${t3}${n2.minimum.toString()} ${r3.unit} sahip olmal\u0131yd\u0131.`;
          return `Fazla k\xFC\xE7\xFCk: ${n2.origin}, ${t3}${n2.minimum.toString()} olmal\u0131yd\u0131.`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `F\xE2sit metin: "${n2.prefix}" ile ba\u015Flamal\u0131.`;
          if ("ends_with" === n2.format) return `F\xE2sit metin: "${n2.suffix}" ile bitmeli.`;
          if ("includes" === n2.format) return `F\xE2sit metin: "${n2.includes}" ihtiv\xE2 etmeli.`;
          if ("regex" === n2.format) return `F\xE2sit metin: ${n2.pattern} nak\u015F\u0131na uymal\u0131.`;
          return `F\xE2sit ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `F\xE2sit say\u0131: ${n2.divisor} kat\u0131 olmal\u0131yd\u0131.`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan anahtar ${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} i\xE7in tan\u0131nmayan anahtar var.`;
        case "invalid_union":
          return "Giren tan\u0131namad\u0131.";
        case "invalid_element":
          return `${n2.origin} i\xE7in tan\u0131nmayan k\u0131ymet var.`;
        default:
          return "K\u0131ymet tan\u0131namad\u0131.";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 647806, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "znak\xF3w", verb: "mie\u0107" }, file: { unit: "bajt\xF3w", verb: "mie\u0107" }, array: { unit: "element\xF3w", verb: "mie\u0107" }, set: { unit: "element\xF3w", verb: "mie\u0107" }, map: { unit: "element\xF3w", verb: "mie\u0107" } }, t2 = { regex: "wyra\u017Cenie", email: "adres email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "data i godzina w formacie ISO", date: "data w formacie ISO", time: "godzina w formacie ISO", duration: "czas trwania ISO", ipv4: "adres IPv4", ipv6: "adres IPv6", mac: "adres MAC", cidrv4: "zakres IPv4", cidrv6: "zakres IPv6", base64: "ci\u0105g znak\xF3w zakodowany w formacie base64", base64url: "ci\u0105g znak\xF3w zakodowany w formacie base64url", json_string: "ci\u0105g znak\xF3w w formacie JSON", e164: "liczba E.164", credit_card: "numer karty kredytowej", currency_code: "kod waluty", iban: "IBAN", jwt: "JWT", template_literal: "wej\u015Bcie" }, r2 = { nan: "NaN", number: "liczba", array: "tablica" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano instanceof ${n2.expected}, otrzymano ${i2}`;
          return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${e3}, otrzymano ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Nieprawid\u0142owe dane wej\u015Bciowe: oczekiwano ${o.stringifyPrimitive(n2.values[0])}`;
          return `Nieprawid\u0142owa opcja: oczekiwano jednej z warto\u015Bci ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Za du\u017Ca warto\u015B\u0107: oczekiwano, \u017Ce ${n2.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${t3}${n2.maximum.toString()} ${r3.unit ?? "element\xF3w"}`;
          return `Zbyt du\u017C(y/a/e): oczekiwano, \u017Ce ${n2.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Za ma\u0142a warto\u015B\u0107: oczekiwano, \u017Ce ${n2.origin ?? "warto\u015B\u0107"} b\u0119dzie mie\u0107 ${t3}${n2.minimum.toString()} ${r3.unit ?? "element\xF3w"}`;
          return `Zbyt ma\u0142(y/a/e): oczekiwano, \u017Ce ${n2.origin ?? "warto\u015B\u0107"} b\u0119dzie wynosi\u0107 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zaczyna\u0107 si\u0119 od "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi ko\u0144czy\u0107 si\u0119 na "${n2.suffix}"`;
          if ("includes" === n2.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi zawiera\u0107 "${n2.includes}"`;
          if ("regex" === n2.format) return `Nieprawid\u0142owy ci\u0105g znak\xF3w: musi odpowiada\u0107 wzorcowi ${n2.pattern}`;
          return `Nieprawid\u0142ow(y/a/e) ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Nieprawid\u0142owa liczba: musi by\u0107 wielokrotno\u015Bci\u0105 ${n2.divisor}`;
        case "unrecognized_keys":
          return `Nierozpoznane klucze${n2.keys.length > 1 ? "s" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Nieprawid\u0142owy klucz w ${n2.origin}`;
        case "invalid_union":
        default:
          return "Nieprawid\u0142owe dane wej\u015Bciowe";
        case "invalid_element":
          return `Nieprawid\u0142owa warto\u015B\u0107 w ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 100524, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, file: { unit: "\u0628\u0627\u06CC\u067C\u0633", verb: "\u0648\u0644\u0631\u064A" }, array: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, set: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" }, map: { unit: "\u062A\u0648\u06A9\u064A", verb: "\u0648\u0644\u0631\u064A" } }, t2 = { regex: "\u0648\u0631\u0648\u062F\u064A", email: "\u0628\u0631\u06CC\u069A\u0646\u0627\u0644\u06CC\u06A9", url: "\u06CC\u0648 \u0622\u0631 \u0627\u0644", emoji: "\u0627\u06CC\u0645\u0648\u062C\u064A", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0646\u06CC\u067C\u0647 \u0627\u0648 \u0648\u062E\u062A", date: "\u0646\u06D0\u067C\u0647", time: "\u0648\u062E\u062A", duration: "\u0645\u0648\u062F\u0647", ipv4: "\u062F IPv4 \u067E\u062A\u0647", ipv6: "\u062F IPv6 \u067E\u062A\u0647", mac: "\u062F MAC \u067E\u062A\u0647", cidrv4: "\u062F IPv4 \u0633\u0627\u062D\u0647", cidrv6: "\u062F IPv6 \u0633\u0627\u062D\u0647", base64: "base64-encoded \u0645\u062A\u0646", base64url: "base64url-encoded \u0645\u062A\u0646", json_string: "JSON \u0645\u062A\u0646", e164: "\u062F E.164 \u0634\u0645\u06D0\u0631\u0647", credit_card: "\u062F \u06A9\u0631\u06CC\u0689\u06CC\u067C \u06A9\u0627\u0631\u062A \u0634\u0645\u06CC\u0631\u0647", currency_code: "\u062F \u0627\u0633\u0639\u0627\u0631\u0648 \u06A9\u0648\u0689", iban: "IBAN", jwt: "JWT", template_literal: "\u0648\u0631\u0648\u062F\u064A" }, r2 = { nan: "NaN", number: "\u0639\u062F\u062F", array: "\u0627\u0631\u06D0" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F instanceof ${n2.expected} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${i2} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
          return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${e3} \u0648\u0627\u06CC, \u0645\u06AB\u0631 ${i2} \u062A\u0631\u0644\u0627\u0633\u0647 \u0634\u0648`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0646\u0627\u0633\u0645 \u0648\u0631\u0648\u062F\u064A: \u0628\u0627\u06CC\u062F ${o.stringifyPrimitive(n2.values[0])} \u0648\u0627\u06CC`;
          return `\u0646\u0627\u0633\u0645 \u0627\u0646\u062A\u062E\u0627\u0628: \u0628\u0627\u06CC\u062F \u06CC\u0648 \u0644\u0647 ${o.joinValues(n2.values, "|")} \u0685\u062E\u0647 \u0648\u0627\u06CC`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${n2.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0639\u0646\u0635\u0631\u0648\u0646\u0647"} \u0648\u0644\u0631\u064A`;
          return `\u0689\u06CC\u0631 \u0644\u0648\u06CC: ${n2.origin ?? "\u0627\u0631\u0632\u069A\u062A"} \u0628\u0627\u06CC\u062F ${t3}${n2.maximum.toString()} \u0648\u064A`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${n2.origin} \u0628\u0627\u06CC\u062F ${t3}${n2.minimum.toString()} ${r3.unit} \u0648\u0644\u0631\u064A`;
          return `\u0689\u06CC\u0631 \u06A9\u0648\u0686\u0646\u06CC: ${n2.origin} \u0628\u0627\u06CC\u062F ${t3}${n2.minimum.toString()} \u0648\u064A`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${n2.prefix}" \u0633\u0631\u0647 \u067E\u06CC\u0644 \u0634\u064A`;
          if ("ends_with" === n2.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F "${n2.suffix}" \u0633\u0631\u0647 \u067E\u0627\u06CC \u062A\u0647 \u0648\u0631\u0633\u064A\u0696\u064A`;
          if ("includes" === n2.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F "${n2.includes}" \u0648\u0644\u0631\u064A`;
          if ("regex" === n2.format) return `\u0646\u0627\u0633\u0645 \u0645\u062A\u0646: \u0628\u0627\u06CC\u062F \u062F ${n2.pattern} \u0633\u0631\u0647 \u0645\u0637\u0627\u0628\u0642\u062A \u0648\u0644\u0631\u064A`;
          return `${t2[n2.format] ?? n2.format} \u0646\u0627\u0633\u0645 \u062F\u06CC`;
        case "not_multiple_of":
          return `\u0646\u0627\u0633\u0645 \u0639\u062F\u062F: \u0628\u0627\u06CC\u062F \u062F ${n2.divisor} \u0645\u0636\u0631\u0628 \u0648\u064A`;
        case "unrecognized_keys":
          return `\u0646\u0627\u0633\u0645 ${n2.keys.length > 1 ? "\u06A9\u0644\u06CC\u0689\u0648\u0646\u0647" : "\u06A9\u0644\u06CC\u0689"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0646\u0627\u0633\u0645 \u06A9\u0644\u06CC\u0689 \u067E\u0647 ${n2.origin} \u06A9\u06D0`;
        case "invalid_union":
        default:
          return "\u0646\u0627\u0633\u0645\u0647 \u0648\u0631\u0648\u062F\u064A";
        case "invalid_element":
          return `\u0646\u0627\u0633\u0645 \u0639\u0646\u0635\u0631 \u067E\u0647 ${n2.origin} \u06A9\u06D0`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 512443, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e2 = { string: { unit: "caracteres" }, file: { unit: "bytes" }, array: { unit: "elementos" }, set: { unit: "elementos" }, map: { unit: "entradas" } }, t2 = { regex: "a entrada", email: "o endere\xE7o de e-mail", url: "o URL", emoji: "o emoji", uuid: "o UUID", uuidv4: "o UUIDv4", uuidv6: "o UUIDv6", nanoid: "o nanoid", guid: "o GUID", cuid: "o cuid", cuid2: "o cuid2", ulid: "o ULID", xid: "o XID", ksuid: "o KSUID", datetime: "a data e hora ISO", date: "a data ISO", time: "a hora ISO", duration: "a dura\xE7\xE3o ISO", ipv4: "o endere\xE7o IPv4", ipv6: "o endere\xE7o IPv6", mac: "o endere\xE7o MAC", cidrv4: "a faixa de endere\xE7os IPv4", cidrv6: "a faixa de endere\xE7os IPv6", base64: "o texto codificado em base64", base64url: "o texto codificado em base64url", json_string: "o texto JSON", e164: "o n\xFAmero E.164", credit_card: "o n\xFAmero de cart\xE3o de cr\xE9dito", currency_code: "o c\xF3digo de moeda", iban: "o IBAN", jwt: "o JWT", template_literal: "a entrada" }, r2 = { definite: "o", indefinite: "um" }, n2 = { definite: "a", indefinite: "uma" }, i2 = { string: { name: "texto", articles: r2 }, number: { name: "n\xFAmero", articles: r2 }, int: { name: "n\xFAmero inteiro", articles: r2 }, boolean: { name: "valor booleano", articles: r2 }, bigint: { name: "n\xFAmero bigint", articles: r2 }, symbol: { name: "s\xEDmbolo", articles: r2 }, undefined: { name: 'valor "undefined"', articles: r2 }, null: { name: 'valor "nulo"', articles: r2 }, never: { name: 'valor "never"', articles: r2 }, void: { name: 'valor "void"', articles: r2 }, date: { name: "data", articles: n2 }, array: { name: "vetor", articles: r2 }, object: { name: "objeto", articles: r2 }, tuple: { name: "tupla", articles: n2 }, record: { name: "registro", articles: r2 }, map: { name: "mapa", articles: r2 }, set: { name: "conjunto", articles: r2 }, file: { name: "arquivo", articles: r2 }, nonoptional: { name: "valor n\xE3o opcional", articles: r2 }, nan: { name: 'valor "NaN"', articles: r2 }, function: { name: "fun\xE7\xE3o", articles: n2 } };
      function a2(e3, t3) {
        let n3 = i2[e3] ?? { name: `valor "${e3}"`, articles: r2 };
        return `${n3.articles[t3]} ${n3.name}`;
      }
      return (r3) => {
        switch (r3.code) {
          case "invalid_type": {
            let e3 = a2(r3.expected, "indefinite"), t3 = a2(o.parsedType(r3.input), "indefinite");
            return `Entrada inv\xE1lida: esperava ${e3}, recebeu ${t3}`;
          }
          case "invalid_value":
            if (1 === r3.values.length) return `Entrada inv\xE1lida: esperava ${o.stringifyPrimitive(r3.values[0])}`;
            return `Op\xE7\xE3o inv\xE1lida: esperava uma das seguintes op\xE7\xF5es: ${o.joinValues(r3.values, "|")}`;
          case "too_big": {
            let t3 = r3.inclusive ? "<=" : "<", n3 = e2[r3.origin] ?? null;
            if (n3) return `Grande demais: esperava que ${a2(r3.origin, "definite")} tivesse ${t3} ${r3.maximum.toString()} ${n3.unit ?? "elementos"}`;
            return `Grande demais: esperava que ${a2(r3.origin, "definite")} fosse ${t3} ${r3.maximum.toString()}`;
          }
          case "too_small": {
            let t3 = r3.inclusive ? ">=" : ">", n3 = e2[r3.origin] ?? null;
            if (n3) return `Pequeno demais: esperava que ${a2(r3.origin, "definite")} tivesse ${t3} ${r3.minimum.toString()} ${n3.unit ?? "elementos"}`;
            return `Pequeno demais: esperava que ${a2(r3.origin, "definite")} fosse ${t3} ${r3.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === r3.format) return `Texto inv\xE1lido: deve come\xE7ar com "${r3.prefix}"`;
            if ("ends_with" === r3.format) return `Texto inv\xE1lido: deve terminar com "${r3.suffix}"`;
            if ("includes" === r3.format) return `Texto inv\xE1lido: deve incluir "${r3.includes}"`;
            if ("regex" === r3.format) return `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${r3.pattern}`;
            return `Formato d${t2[r3.format] ?? r3.format} inv\xE1lido`;
          case "not_multiple_of":
            return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${r3.divisor}`;
          case "unrecognized_keys": {
            let e3 = r3.keys.length > 1 ? "s" : "";
            return `Chave${e3} inv\xE1lida${e3}: ${o.joinValues(r3.keys, ", ")}`;
          }
          case "invalid_key":
          case "invalid_element":
            return `Entrada inv\xE1lida n${a2(r3.origin, "definite")}`;
          case "invalid_union":
            if (r3.options && Array.isArray(r3.options) && r3.options.length > 0) {
              let e3 = r3.options.map((e4) => `'${e4}'`).join(" | ");
              return `Valor de discrimina\xE7\xE3o inv\xE1lido. Esperava ${e3}`;
            }
            return "Entrada inv\xE1lida";
          default:
            return "Entrada inv\xE1lida";
        }
      };
    })() };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 225210, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return { localeError: /* @__PURE__ */ (() => {
      let e2 = { string: { unit: "caracteres" }, file: { unit: "bytes" }, array: { unit: "elementos" }, set: { unit: "elementos" }, map: { unit: "entradas" } }, t2 = { regex: "a entrada", email: "o endere\xE7o de e-mail", url: "o URL", emoji: "o emoji", uuid: "o UUID", uuidv4: "o UUIDv4", uuidv6: "o UUIDv6", nanoid: "o nanoid", guid: "o GUID", cuid: "o cuid", cuid2: "o cuid2", ulid: "o ULID", xid: "o XID", ksuid: "o KSUID", datetime: "a data e hora ISO", date: "a data ISO", time: "a hora ISO", duration: "a dura\xE7\xE3o ISO", ipv4: "o endere\xE7o IPv4", ipv6: "o endere\xE7o IPv6", mac: "o endere\xE7o MAC", cidrv4: "o intervalo de endere\xE7os IPv4", cidrv6: "o intervalo de endere\xE7os IPv6", base64: "o texto codificado em base64", base64url: "o texto codificado em base64url", json_string: "o texto JSON", e164: "o n\xFAmero E.164", credit_card: "o n\xFAmero de cart\xE3o de cr\xE9dito", currency_code: "o c\xF3digo de moeda", iban: "o IBAN", jwt: "o JWT", template_literal: "a entrada" }, r2 = { definite: "o", indefinite: "um" }, n2 = { definite: "a", indefinite: "uma" }, i2 = { string: { name: "texto", articles: r2 }, number: { name: "n\xFAmero", articles: r2 }, int: { name: "n\xFAmero inteiro", articles: r2 }, boolean: { name: "valor booleano", articles: r2 }, bigint: { name: "n\xFAmero bigint", articles: r2 }, symbol: { name: "s\xEDmbolo", articles: r2 }, undefined: { name: 'valor "undefined"', articles: r2 }, null: { name: 'valor "nulo"', articles: r2 }, never: { name: 'valor "never"', articles: r2 }, void: { name: 'valor "void"', articles: r2 }, date: { name: "data", articles: n2 }, array: { name: "vetor", articles: r2 }, object: { name: "objeto", articles: r2 }, tuple: { name: "tuplo", articles: r2 }, record: { name: "registo", articles: r2 }, map: { name: "mapa", articles: r2 }, set: { name: "conjunto", articles: r2 }, file: { name: "ficheiro", articles: r2 }, nonoptional: { name: "valor n\xE3o opcional", articles: r2 }, nan: { name: 'valor "NaN"', articles: r2 }, function: { name: "fun\xE7\xE3o", articles: n2 } };
      function a2(e3, t3) {
        let n3 = i2[e3] ?? { name: `valor "${e3}"`, articles: r2 };
        return `${n3.articles[t3]} ${n3.name}`;
      }
      return (r3) => {
        switch (r3.code) {
          case "invalid_type": {
            let e3 = a2(r3.expected, "indefinite"), t3 = a2(o.parsedType(r3.input), "indefinite");
            return `Entrada inv\xE1lida: esperava ${e3}, recebeu ${t3}`;
          }
          case "invalid_value":
            if (1 === r3.values.length) return `Entrada inv\xE1lida: esperava ${o.stringifyPrimitive(r3.values[0])}`;
            return `Op\xE7\xE3o inv\xE1lida: esperava uma das seguintes op\xE7\xF5es: ${o.joinValues(r3.values, "|")}`;
          case "too_big": {
            let t3 = r3.inclusive ? "<=" : "<", n3 = e2[r3.origin] ?? null;
            if (n3) return `Demasiado grande: esperava que ${a2(r3.origin, "definite")} tivesse ${t3} ${r3.maximum.toString()} ${n3.unit ?? "elementos"}`;
            return `Demasiado grande: esperava que ${a2(r3.origin, "definite")} fosse ${t3} ${r3.maximum.toString()}`;
          }
          case "too_small": {
            let t3 = r3.inclusive ? ">=" : ">", n3 = e2[r3.origin] ?? null;
            if (n3) return `Demasiado pequeno: esperava que ${a2(r3.origin, "definite")} tivesse ${t3} ${r3.minimum.toString()} ${n3.unit ?? "elementos"}`;
            return `Demasiado pequeno: esperava que ${a2(r3.origin, "definite")} fosse ${t3} ${r3.minimum.toString()}`;
          }
          case "invalid_format":
            if ("starts_with" === r3.format) return `Texto inv\xE1lido: deve come\xE7ar por "${r3.prefix}"`;
            if ("ends_with" === r3.format) return `Texto inv\xE1lido: deve terminar em "${r3.suffix}"`;
            if ("includes" === r3.format) return `Texto inv\xE1lido: deve incluir "${r3.includes}"`;
            if ("regex" === r3.format) return `Texto inv\xE1lido: deve corresponder ao padr\xE3o ${r3.pattern}`;
            return `Formato d${t2[r3.format] ?? r3.format} inv\xE1lido`;
          case "not_multiple_of":
            return `N\xFAmero inv\xE1lido: deve ser m\xFAltiplo de ${r3.divisor}`;
          case "unrecognized_keys": {
            let e3 = r3.keys.length > 1 ? "s" : "";
            return `Chave${e3} inv\xE1lida${e3}: ${o.joinValues(r3.keys, ", ")}`;
          }
          case "invalid_key":
          case "invalid_element":
            return `Entrada inv\xE1lida n${a2(r3.origin, "definite")}`;
          case "invalid_union":
            if (r3.options && Array.isArray(r3.options) && r3.options.length > 0) {
              let e3 = r3.options.map((e4) => `'${e4}'`).join(" | ");
              return `Valor de discrimina\xE7\xE3o inv\xE1lido. Esperava ${e3}`;
            }
            return "Entrada inv\xE1lida";
          default:
            return "Entrada inv\xE1lida";
        }
      };
    })() };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 651934, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "caractere", verb: "s\u0103 aib\u0103" }, file: { unit: "octe\u021Bi", verb: "s\u0103 aib\u0103" }, array: { unit: "elemente", verb: "s\u0103 aib\u0103" }, set: { unit: "elemente", verb: "s\u0103 aib\u0103" }, map: { unit: "intr\u0103ri", verb: "s\u0103 aib\u0103" } }, t2 = { regex: "intrare", email: "adres\u0103 de email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "dat\u0103 \u0219i or\u0103 ISO", date: "dat\u0103 ISO", time: "or\u0103 ISO", duration: "durat\u0103 ISO", ipv4: "adres\u0103 IPv4", ipv6: "adres\u0103 IPv6", mac: "adres\u0103 MAC", cidrv4: "interval IPv4", cidrv6: "interval IPv6", base64: "\u0219ir codat base64", base64url: "\u0219ir codat base64url", json_string: "\u0219ir JSON", e164: "num\u0103r E.164", credit_card: "num\u0103r de card de credit", currency_code: "cod valutar", iban: "IBAN", jwt: "JWT", template_literal: "intrare" }, r2 = { nan: "NaN", string: "\u0219ir", number: "num\u0103r", boolean: "boolean", function: "func\u021Bie", array: "matrice", object: "obiect", undefined: "nedefinit", symbol: "simbol", bigint: "num\u0103r mare", void: "void", never: "never", map: "hart\u0103", set: "set" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `Intrare invalid\u0103: a\u0219teptat ${e3}, primit ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Intrare invalid\u0103: a\u0219teptat ${o.stringifyPrimitive(n2.values[0])}`;
          return `Op\u021Biune invalid\u0103: a\u0219teptat una dintre ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Prea mare: a\u0219teptat ca ${n2.origin ?? "valoarea"} ${r3.verb} ${t3}${n2.maximum.toString()} ${r3.unit ?? "elemente"}`;
          return `Prea mare: a\u0219teptat ca ${n2.origin ?? "valoarea"} s\u0103 fie ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Prea mic: a\u0219teptat ca ${n2.origin} ${r3.verb} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Prea mic: a\u0219teptat ca ${n2.origin} s\u0103 fie ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0218ir invalid: trebuie s\u0103 \xEEnceap\u0103 cu "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u0218ir invalid: trebuie s\u0103 se termine cu "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u0218ir invalid: trebuie s\u0103 includ\u0103 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u0218ir invalid: trebuie s\u0103 se potriveasc\u0103 cu modelul ${n2.pattern}`;
          return `Format invalid: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Num\u0103r invalid: trebuie s\u0103 fie multiplu de ${n2.divisor}`;
        case "unrecognized_keys":
          return `Chei nerecunoscute: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Cheie invalid\u0103 \xEEn ${n2.origin}`;
        case "invalid_union":
        default:
          return "Intrare invalid\u0103";
        case "invalid_element":
          return `Valoare invalid\u0103 \xEEn ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 556364, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: { one: "\u0441\u0438\u043C\u0432\u043E\u043B", few: "\u0441\u0438\u043C\u0432\u043E\u043B\u0430", many: "\u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, file: { unit: { one: "\u0431\u0430\u0439\u0442", few: "\u0431\u0430\u0439\u0442\u0430", many: "\u0431\u0430\u0439\u0442" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, array: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, set: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" }, map: { unit: { one: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442", few: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430", many: "\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432" }, verb: "\u0438\u043C\u0435\u0442\u044C" } }, t2 = { regex: "\u0432\u0432\u043E\u0434", email: "email \u0430\u0434\u0440\u0435\u0441", url: "URL", emoji: "\u044D\u043C\u043E\u0434\u0437\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0434\u0430\u0442\u0430 \u0438 \u0432\u0440\u0435\u043C\u044F", date: "ISO \u0434\u0430\u0442\u0430", time: "ISO \u0432\u0440\u0435\u043C\u044F", duration: "ISO \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C", ipv4: "IPv4 \u0430\u0434\u0440\u0435\u0441", ipv6: "IPv6 \u0430\u0434\u0440\u0435\u0441", mac: "MAC \u0430\u0434\u0440\u0435\u0441", cidrv4: "IPv4 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", cidrv6: "IPv6 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D", base64: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64", base64url: "\u0441\u0442\u0440\u043E\u043A\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 base64url", json_string: "JSON \u0441\u0442\u0440\u043E\u043A\u0430", e164: "\u043D\u043E\u043C\u0435\u0440 E.164", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u044B", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u044B", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0432\u043E\u0434" }, r2 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0441\u0438\u0432" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C instanceof ${n2.expected}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${i2}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${e3}, \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0432\u043E\u0434: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0434\u043D\u043E \u0438\u0437 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.maximum), r3.unit.one, r3.unit.few, r3.unit.many);
            return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${t3}${n2.maximum.toString()} ${e3}`;
          }
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435"} \u0431\u0443\u0434\u0435\u0442 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) {
            let e3 = u(Number(n2.minimum), r3.unit.one, r3.unit.few, r3.unit.many);
            return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${n2.origin} \u0431\u0443\u0434\u0435\u0442 \u0438\u043C\u0435\u0442\u044C ${t3}${n2.minimum.toString()} ${e3}`;
          }
          return `\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: \u043E\u0436\u0438\u0434\u0430\u043B\u043E\u0441\u044C, \u0447\u0442\u043E ${n2.origin} \u0431\u0443\u0434\u0435\u0442 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0442\u044C\u0441\u044F \u0441 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u043D\u0430 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C "${n2.includes}"`;
          if ("regex" === n2.format) return `\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430: \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${n2.pattern}`;
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E: \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u044B\u043C ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D${n2.keys.length > 1 ? "\u044B\u0435" : "\u044B\u0439"} \u043A\u043B\u044E\u0447${n2.keys.length > 1 ? "\u0438" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0432 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435";
        case "invalid_element":
          return `\u041D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  function u(e2, t2, r2, n2) {
    let i2 = Math.abs(e2), a2 = i2 % 10, o2 = i2 % 100;
    return o2 >= 11 && o2 <= 19 ? n2 : 1 === a2 ? t2 : a2 >= 2 && a2 <= 4 ? r2 : n2;
  }
  t.exports = r.default;
}, 251319, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "znakov", verb: "ma\u0165" }, file: { unit: "bajtov", verb: "ma\u0165" }, array: { unit: "prvkov", verb: "ma\u0165" }, set: { unit: "prvkov", verb: "ma\u0165" }, map: { unit: "polo\u017Eiek", verb: "ma\u0165" } }, t2 = { regex: "regul\xE1rny v\xFDraz", email: "e-mailov\xE1 adresa", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "d\xE1tum a \u010Das vo form\xE1te ISO", date: "d\xE1tum vo form\xE1te ISO", time: "\u010Das vo form\xE1te ISO", duration: "doba trvania ISO", ipv4: "IPv4 adresa", ipv6: "IPv6 adresa", mac: "MAC adresa", cidrv4: "rozsah IPv4", cidrv6: "rozsah IPv6", base64: "re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64", base64url: "re\u0165azec zak\xF3dovan\xFD vo form\xE1te base64url", json_string: "re\u0165azec vo form\xE1te JSON", e164: "\u010D\xEDslo E.164", credit_card: "\u010D\xEDslo kreditnej karty", currency_code: "k\xF3d meny", iban: "IBAN", jwt: "JWT", template_literal: "vstup" }, r2 = { nan: "NaN", number: "\u010D\xEDslo", string: "re\u0165azec", function: "funkcia", array: "pole" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 instanceof ${n2.expected}, obdr\u017Ean\xE9 ${i2}`;
          return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 ${e3}, obdr\u017Ean\xE9 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE9 ${o.stringifyPrimitive(n2.values[0])}`;
          return `Neplatn\xFD vstup: o\u010Dak\xE1van\xE1 jedna z hodn\xF4t ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${n2.origin ?? "hodnota"} mus\xED ma\u0165 ${t3}${n2.maximum.toString()} ${r3.unit ?? "prvkov"}`;
          return `Hodnota je pr\xEDli\u0161 ve\u013Ek\xE1: ${n2.origin ?? "hodnota"} mus\xED by\u0165 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Hodnota je pr\xEDli\u0161 mal\xE1: ${n2.origin ?? "hodnota"} mus\xED ma\u0165 ${t3}${n2.minimum.toString()} ${r3.unit ?? "prvkov"}`;
          return `Hodnota je pr\xEDli\u0161 mal\xE1: ${n2.origin ?? "hodnota"} mus\xED by\u0165 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Neplatn\xFD re\u0165azec: mus\xED za\u010D\xEDna\u0165 na "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Neplatn\xFD re\u0165azec: mus\xED kon\u010Di\u0165 na "${n2.suffix}"`;
          if ("includes" === n2.format) return `Neplatn\xFD re\u0165azec: mus\xED obsahova\u0165 "${n2.includes}"`;
          if ("regex" === n2.format) return `Neplatn\xFD re\u0165azec: mus\xED zodpoveda\u0165 vzoru ${n2.pattern}`;
          return `Neplatn\xFD form\xE1t ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Neplatn\xE9 \u010D\xEDslo: mus\xED by\u0165 n\xE1sobkom ${n2.divisor}`;
        case "unrecognized_keys":
          return `Nezn\xE1me kl\xFA\u010De: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Neplatn\xFD kl\xFA\u010D v ${n2.origin}`;
        case "invalid_union":
        default:
          return "Neplatn\xFD vstup";
        case "invalid_element":
          return `Neplatn\xE1 hodnota v ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 432362, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "znakov", verb: "imeti" }, file: { unit: "bajtov", verb: "imeti" }, array: { unit: "elementov", verb: "imeti" }, set: { unit: "elementov", verb: "imeti" }, map: { unit: "elementov", verb: "imeti" } }, t2 = { regex: "vnos", email: "e-po\u0161tni naslov", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO datum in \u010Das", date: "ISO datum", time: "ISO \u010Das", duration: "ISO trajanje", ipv4: "IPv4 naslov", ipv6: "IPv6 naslov", mac: "MAC naslov", cidrv4: "obseg IPv4", cidrv6: "obseg IPv6", base64: "base64 kodiran niz", base64url: "base64url kodiran niz", json_string: "JSON niz", e164: "E.164 \u0161tevilka", credit_card: "\u0161tevilka kreditne kartice", currency_code: "koda valute", iban: "IBAN", jwt: "JWT", template_literal: "vnos" }, r2 = { nan: "NaN", number: "\u0161tevilo", array: "tabela" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Neveljaven vnos: pri\u010Dakovano instanceof ${n2.expected}, prejeto ${i2}`;
          return `Neveljaven vnos: pri\u010Dakovano ${e3}, prejeto ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Neveljaven vnos: pri\u010Dakovano ${o.stringifyPrimitive(n2.values[0])}`;
          return `Neveljavna mo\u017Enost: pri\u010Dakovano eno izmed ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Preveliko: pri\u010Dakovano, da bo ${n2.origin ?? "vrednost"} imelo ${t3}${n2.maximum.toString()} ${r3.unit ?? "elementov"}`;
          return `Preveliko: pri\u010Dakovano, da bo ${n2.origin ?? "vrednost"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Premajhno: pri\u010Dakovano, da bo ${n2.origin} imelo ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Premajhno: pri\u010Dakovano, da bo ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Neveljaven niz: mora se za\u010Deti z "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Neveljaven niz: mora se kon\u010Dati z "${n2.suffix}"`;
          if ("includes" === n2.format) return `Neveljaven niz: mora vsebovati "${n2.includes}"`;
          if ("regex" === n2.format) return `Neveljaven niz: mora ustrezati vzorcu ${n2.pattern}`;
          return `Neveljaven ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Neveljavno \u0161tevilo: mora biti ve\u010Dkratnik ${n2.divisor}`;
        case "unrecognized_keys":
          return `Neprepoznan${n2.keys.length > 1 ? "i klju\u010Di" : " klju\u010D"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Neveljaven klju\u010D v ${n2.origin}`;
        case "invalid_union":
        default:
          return "Neveljaven vnos";
        case "invalid_element":
          return `Neveljavna vrednost v ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 608168, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "tecken", verb: "att ha" }, file: { unit: "bytes", verb: "att ha" }, array: { unit: "objekt", verb: "att inneh\xE5lla" }, set: { unit: "objekt", verb: "att inneh\xE5lla" }, map: { unit: "objekt", verb: "att inneh\xE5lla" } }, t2 = { regex: "regulj\xE4rt uttryck", email: "e-postadress", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO-datum och tid", date: "ISO-datum", time: "ISO-tid", duration: "ISO-varaktighet", ipv4: "IPv4-adress", ipv6: "IPv6-adress", mac: "MAC-adress", cidrv4: "IPv4-spektrum", cidrv6: "IPv6-spektrum", base64: "base64-kodad str\xE4ng", base64url: "base64url-kodad str\xE4ng", json_string: "JSON-str\xE4ng", e164: "E.164-nummer", credit_card: "kreditkortsnummer", currency_code: "valutakod", iban: "IBAN", jwt: "JWT", template_literal: "mall-literal" }, r2 = { nan: "NaN", number: "antal", array: "lista" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ogiltig inmatning: f\xF6rv\xE4ntat instanceof ${n2.expected}, fick ${i2}`;
          return `Ogiltig inmatning: f\xF6rv\xE4ntat ${e3}, fick ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ogiltig inmatning: f\xF6rv\xE4ntat ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ogiltigt val: f\xF6rv\xE4ntade en av ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `F\xF6r stor(t): f\xF6rv\xE4ntade ${n2.origin ?? "v\xE4rdet"} att ha ${t3}${n2.maximum.toString()} ${r3.unit ?? "element"}`;
          return `F\xF6r stor(t): f\xF6rv\xE4ntat ${n2.origin ?? "v\xE4rdet"} att ha ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `F\xF6r lite(t): f\xF6rv\xE4ntade ${n2.origin ?? "v\xE4rdet"} att ha ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `F\xF6r lite(t): f\xF6rv\xE4ntade ${n2.origin ?? "v\xE4rdet"} att ha ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ogiltig str\xE4ng: m\xE5ste b\xF6rja med "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Ogiltig str\xE4ng: m\xE5ste sluta med "${n2.suffix}"`;
          if ("includes" === n2.format) return `Ogiltig str\xE4ng: m\xE5ste inneh\xE5lla "${n2.includes}"`;
          if ("regex" === n2.format) return `Ogiltig str\xE4ng: m\xE5ste matcha m\xF6nstret "${n2.pattern}"`;
          return `Ogiltig(t) ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ogiltigt tal: m\xE5ste vara en multipel av ${n2.divisor}`;
        case "unrecognized_keys":
          return `${n2.keys.length > 1 ? "Ok\xE4nda nycklar" : "Ok\xE4nd nyckel"}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Ogiltig nyckel i ${n2.origin ?? "v\xE4rdet"}`;
        case "invalid_union":
        default:
          return "Ogiltig input";
        case "invalid_element":
          return `Ogiltigt v\xE4rde i ${n2.origin ?? "v\xE4rdet"}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 700471, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0B8E\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, file: { unit: "\u0BAA\u0BC8\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, array: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, set: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" }, map: { unit: "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD", verb: "\u0B95\u0BCA\u0BA3\u0BCD\u0B9F\u0BBF\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD" } }, t2 = { regex: "\u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1", email: "\u0BAE\u0BBF\u0BA9\u0BCD\u0BA9\u0B9E\u0BCD\u0B9A\u0BB2\u0BCD \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u0BA4\u0BC7\u0BA4\u0BBF \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD", date: "ISO \u0BA4\u0BC7\u0BA4\u0BBF", time: "ISO \u0BA8\u0BC7\u0BB0\u0BAE\u0BCD", duration: "ISO \u0B95\u0BBE\u0BB2 \u0B85\u0BB3\u0BB5\u0BC1", ipv4: "IPv4 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", ipv6: "IPv6 \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", mac: "MAC \u0BAE\u0BC1\u0B95\u0BB5\u0BB0\u0BBF", cidrv4: "IPv4 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1", cidrv6: "IPv6 \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1", base64: "base64-encoded \u0B9A\u0BB0\u0BAE\u0BCD", base64url: "base64url-encoded \u0B9A\u0BB0\u0BAE\u0BCD", json_string: "JSON \u0B9A\u0BB0\u0BAE\u0BCD", e164: "E.164 \u0B8E\u0BA3\u0BCD", credit_card: "\u0B95\u0B9F\u0BA9\u0BCD \u0B85\u0B9F\u0BCD\u0B9F\u0BC8 \u0B8E\u0BA3\u0BCD", currency_code: "\u0BA8\u0BBE\u0BA3\u0BAF\u0B95\u0BCD \u0B95\u0BC1\u0BB1\u0BBF\u0BAF\u0BC0\u0B9F\u0BC1", iban: "IBAN", jwt: "JWT", template_literal: "input" }, r2 = { nan: "NaN", number: "\u0B8E\u0BA3\u0BCD", array: "\u0B85\u0BA3\u0BBF", null: "\u0BB5\u0BC6\u0BB1\u0BC1\u0BAE\u0BC8" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 instanceof ${n2.expected}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${i2}`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${e3}, \u0BAA\u0BC6\u0BB1\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${o.joinValues(n2.values, "|")} \u0B87\u0BB2\u0BCD \u0B92\u0BA9\u0BCD\u0BB1\u0BC1`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n2.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0B89\u0BB1\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD"} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BAE\u0BBF\u0B95 \u0BAA\u0BC6\u0BB0\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n2.origin ?? "\u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1"} ${t3}${n2.maximum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BAE\u0BBF\u0B95\u0B9A\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF\u0BA4\u0BC1: \u0B8E\u0BA4\u0BBF\u0BB0\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1 ${n2.origin} ${t3}${n2.minimum.toString()} \u0B86\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${n2.prefix}" \u0B87\u0BB2\u0BCD \u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("ends_with" === n2.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${n2.suffix}" \u0B87\u0BB2\u0BCD \u0BAE\u0BC1\u0B9F\u0BBF\u0BB5\u0B9F\u0BC8\u0BAF \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("includes" === n2.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: "${n2.includes}" \u0B90 \u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          if ("regex" === n2.format) return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B9A\u0BB0\u0BAE\u0BCD: ${n2.pattern} \u0BAE\u0BC1\u0BB1\u0BC8\u0BAA\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B9F\u0BA9\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B8E\u0BA3\u0BCD: ${n2.divisor} \u0B87\u0BA9\u0BCD \u0BAA\u0BB2\u0BAE\u0BBE\u0B95 \u0B87\u0BB0\u0BC1\u0B95\u0BCD\u0B95 \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD`;
        case "unrecognized_keys":
          return `\u0B85\u0B9F\u0BC8\u0BAF\u0BBE\u0BB3\u0BAE\u0BCD \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BBE\u0BA4 \u0BB5\u0BBF\u0B9A\u0BC8${n2.keys.length > 1 ? "\u0B95\u0BB3\u0BCD" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BB5\u0BBF\u0B9A\u0BC8`;
        case "invalid_union":
        default:
          return "\u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0B89\u0BB3\u0BCD\u0BB3\u0BC0\u0B9F\u0BC1";
        case "invalid_element":
          return `${n2.origin} \u0B87\u0BB2\u0BCD \u0BA4\u0BB5\u0BB1\u0BBE\u0BA9 \u0BAE\u0BA4\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 26973, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0430\u043B\u043E\u043C\u0430\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, file: { unit: "\u0431\u0430\u0439\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, array: { unit: "\u0443\u043D\u0441\u0443\u0440", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, set: { unit: "\u0443\u043D\u0441\u0443\u0440", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" }, map: { unit: "\u0441\u0430\u0431\u0442", verb: "\u0434\u043E\u0448\u0442\u0430 \u0431\u043E\u0448\u0430\u0434" } }, t2 = { regex: "\u0432\u0443\u0440\u0443\u0434", email: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 email", url: "URL", emoji: "\u044D\u043C\u043E\u04B7\u0438", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0441\u0430\u043D\u0430\u0432\u0443 \u0432\u0430\u049B\u0442\u0438 ISO", date: "\u0441\u0430\u043D\u0430\u0438 ISO", time: "\u0432\u0430\u049B\u0442\u0438 ISO", duration: "\u0434\u0430\u0432\u043E\u043C\u043D\u043E\u043A\u0438\u0438 ISO", ipv4: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv4", ipv6: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 IPv6", mac: "\u0441\u0443\u0440\u043E\u0493\u0430\u0438 MAC", cidrv4: "\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv4", cidrv6: "\u043C\u0430\u04B3\u0434\u0443\u0434\u0430\u0438 IPv6", base64: "\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64", base64url: "\u0441\u0430\u0442\u0440\u0438 \u0434\u0430\u0440 \u0444\u043E\u0440\u043C\u0430\u0442\u0438 base64url", json_string: "\u0441\u0430\u0442\u0440\u0438 JSON", e164: "\u0440\u0430\u049B\u0430\u043C\u0438 E.164", credit_card: "\u0440\u0430\u049B\u0430\u043C\u0438 \u043A\u043E\u0440\u0442\u0438 \u043A\u0440\u0435\u0434\u0438\u0442\u04E3", currency_code: "\u0440\u0430\u043C\u0437\u0438 \u0430\u0441\u044A\u043E\u0440", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0443\u0440\u0443\u0434" }, r2 = { nan: "NaN", number: "\u0440\u0430\u049B\u0430\u043C", string: "\u0441\u0430\u0442\u0440", array: "\u043C\u0430\u0441\u0441\u0438\u0432", object: "\u043E\u0431\u044A\u0435\u043A\u0442", date: "\u0441\u0430\u043D\u0430" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${e3} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442, ${i2} \u0433\u0438\u0440\u0438\u0444\u0442\u0430 \u0448\u0443\u0434`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: ${o.stringifyPrimitive(n2.values[0])} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
          return `\u0418\u043D\u0442\u0438\u0445\u043E\u0431\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u044F\u043A\u0435 \u0430\u0437 ${o.joinValues(n2.values, "|")} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D: ${n2.origin ?? "\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${t3}${n2.maximum.toString()} ${r3.unit} ${r3.verb}`;
          return `\u0425\u0435\u043B\u0435 \u043A\u0430\u043B\u043E\u043D: ${n2.origin ?? "\u049B\u0438\u043C\u0430\u0442"} \u0431\u043E\u044F\u0434 ${t3}${n2.maximum.toString()} \u0431\u043E\u0448\u0430\u0434`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${n2.origin} \u0431\u043E\u044F\u0434 ${t3}${n2.minimum.toString()} ${r3.unit} ${r3.verb}`;
          return `\u0425\u0435\u043B\u0435 \u0445\u0443\u0440\u0434: ${n2.origin} \u0431\u043E\u044F\u0434 ${t3}${n2.minimum.toString()} \u0431\u043E\u0448\u0430\u0434`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${n2.prefix}" \u043E\u0493\u043E\u0437 \u0448\u0430\u0432\u0430\u0434`;
          if ("ends_with" === n2.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u043E "${n2.suffix}" \u0430\u043D\u04B7\u043E\u043C \u0451\u0431\u0430\u0434`;
          if ("includes" === n2.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 "${n2.includes}"-\u0440\u043E \u0434\u0430\u0440 \u0431\u0430\u0440 \u0433\u0438\u0440\u0430\u0434`;
          if ("regex" === n2.format) return `\u0421\u0430\u0442\u0440\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 \u043D\u0430\u043C\u0443\u043D\u0430\u0438 ${n2.pattern} \u043C\u0443\u0432\u043E\u0444\u0438\u049B\u0430\u0442 \u043A\u0443\u043D\u0430\u0434`;
          return `${t2[n2.format] ?? n2.format}-\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442`;
        case "not_multiple_of":
          return `\u0420\u0430\u049B\u0430\u043C\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442: \u0431\u043E\u044F\u0434 \u0431\u0430 ${n2.divisor} \u0431\u0435 \u0431\u0430\u049B\u0438\u044F \u0442\u0430\u049B\u0441\u0438\u043C \u0448\u0430\u0432\u0430\u0434`;
        case "unrecognized_keys":
          return `\u041A\u0430\u043B\u0438\u0434${n2.keys.length > 1 ? "\u04B3\u043E\u0438" : "\u0438"} \u043D\u043E\u043C\u0430\u044A\u043B\u0443\u043C: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u041A\u0430\u043B\u0438\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${n2.origin}`;
        case "invalid_union":
          if (n2.options && Array.isArray(n2.options) && n2.options.length > 0) {
            let e3 = n2.options.map((e4) => `'${e4}'`).join(" | ");
            return `\u049A\u0438\u043C\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442\u0438 \u0434\u0438\u0441\u043A\u0440\u0438\u043C\u0438\u043D\u0430\u0442\u043E\u0440: ${e3} \u0438\u043D\u0442\u0438\u0437\u043E\u0440 \u043C\u0435\u0440\u0430\u0444\u0442`;
          }
          return "\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442";
        case "invalid_element":
          return `\u049A\u0438\u043C\u0430\u0442\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442 \u0434\u0430\u0440 ${n2.origin}`;
        default:
          return "\u0412\u0443\u0440\u0443\u0434\u0438 \u043D\u043E\u0434\u0443\u0440\u0443\u0441\u0442";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 988266, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0E15\u0E31\u0E27\u0E2D\u0E31\u0E01\u0E29\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, file: { unit: "\u0E44\u0E1A\u0E15\u0E4C", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, array: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, set: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" }, map: { unit: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", verb: "\u0E04\u0E27\u0E23\u0E21\u0E35" } }, t2 = { regex: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19", email: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2D\u0E35\u0E40\u0E21\u0E25", url: "URL", emoji: "\u0E2D\u0E34\u0E42\u0E21\u0E08\u0E34", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", date: "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E1A\u0E1A ISO", time: "\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", duration: "\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32\u0E41\u0E1A\u0E1A ISO", ipv4: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv4", ipv6: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 IPv6", mac: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48 MAC", cidrv4: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv4", cidrv6: "\u0E0A\u0E48\u0E27\u0E07 IP \u0E41\u0E1A\u0E1A IPv6", base64: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64", base64url: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A Base64 \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A URL", json_string: "\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E41\u0E1A\u0E1A JSON", e164: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28 (E.164)", credit_card: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E25\u0E02\u0E1A\u0E31\u0E15\u0E23\u0E40\u0E04\u0E23\u0E14\u0E34\u0E15", currency_code: "\u0E23\u0E2B\u0E31\u0E2A\u0E2A\u0E01\u0E38\u0E25\u0E40\u0E07\u0E34\u0E19", iban: "IBAN", jwt: "\u0E42\u0E17\u0E40\u0E04\u0E19 JWT", template_literal: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E49\u0E2D\u0E19" }, r2 = { nan: "NaN", number: "\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02", array: "\u0E2D\u0E32\u0E23\u0E4C\u0E40\u0E23\u0E22\u0E4C (Array)", null: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E48\u0E32 (null)" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 instanceof ${n2.expected} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${i2}`;
          return `\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${e3} \u0E41\u0E15\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0E04\u0E48\u0E32\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19 ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E04\u0E27\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "\u0E44\u0E21\u0E48\u0E40\u0E01\u0E34\u0E19" : "\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${n2.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${t3} ${n2.maximum.toString()} ${r3.unit ?? "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23"}`;
          return `\u0E40\u0E01\u0E34\u0E19\u0E01\u0E33\u0E2B\u0E19\u0E14: ${n2.origin ?? "\u0E04\u0E48\u0E32"} \u0E04\u0E27\u0E23\u0E21\u0E35${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? "\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22" : "\u0E21\u0E32\u0E01\u0E01\u0E27\u0E48\u0E32", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${n2.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${t3} ${n2.minimum.toString()} ${r3.unit}`;
          return `\u0E19\u0E49\u0E2D\u0E22\u0E01\u0E27\u0E48\u0E32\u0E01\u0E33\u0E2B\u0E19\u0E14: ${n2.origin} \u0E04\u0E27\u0E23\u0E21\u0E35${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E36\u0E49\u0E19\u0E15\u0E49\u0E19\u0E14\u0E49\u0E27\u0E22 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E25\u0E07\u0E17\u0E49\u0E32\u0E22\u0E14\u0E49\u0E27\u0E22 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35 "${n2.includes}" \u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21`;
          if ("regex" === n2.format) return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14 ${n2.pattern}`;
          return `\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E15\u0E49\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E33\u0E19\u0E27\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E32\u0E23\u0E14\u0E49\u0E27\u0E22 ${n2.divisor} \u0E44\u0E14\u0E49\u0E25\u0E07\u0E15\u0E31\u0E27`;
        case "unrecognized_keys":
          return `\u0E1E\u0E1A\u0E04\u0E35\u0E22\u0E4C\u0E17\u0E35\u0E48\u0E44\u0E21\u0E48\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u0E04\u0E35\u0E22\u0E4C\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${n2.origin}`;
        case "invalid_union":
          return "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07: \u0E44\u0E21\u0E48\u0E15\u0E23\u0E07\u0E01\u0E31\u0E1A\u0E23\u0E39\u0E1B\u0E41\u0E1A\u0E1A\u0E22\u0E39\u0E40\u0E19\u0E35\u0E22\u0E19\u0E17\u0E35\u0E48\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E44\u0E27\u0E49";
        case "invalid_element":
          return `\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07\u0E43\u0E19 ${n2.origin}`;
        default:
          return "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E21\u0E48\u0E16\u0E39\u0E01\u0E15\u0E49\u0E2D\u0E07";
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 999567, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "simwol", verb: "bolmaly" }, file: { unit: "ba\xFDt", verb: "bolmaly" }, array: { unit: "elementler", verb: "bolmaly" }, set: { unit: "elementler", verb: "bolmaly" }, map: { unit: "elementler", verb: "bolmaly" } }, t2 = { regex: "giri\u015F", email: "e-po\xE7ta salgysy", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO sene we wagt", date: "ISO sene", time: "ISO wagt", duration: "ISO wagt aralygy", ipv4: "IPv4 salgysy", ipv6: "IPv6 salgysy", mac: "MAC salgysy", cidrv4: "IPv4 aralygy", cidrv6: "IPv6 aralygy", base64: "base64 bilen \u015Fifrlenen setir", base64url: "base64url bilen \u015Fifrlenen setir", json_string: "JSON setiri", e164: "E.164 nomeri", credit_card: "kredit kartyny\u0148 nomeri", currency_code: "wal\xFDuta kody", iban: "IBAN", jwt: "JWT", template_literal: "\u015Fablon" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          return `N\xE4dogry baha: gara\u015Fylan ${e3} \xFDerine ${i2} alyndy`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `N\xE4dogry baha: ${o.stringifyPrimitive(n2.values[0])} bolmaly`;
          return `N\xE4dogry sa\xFDlaw: a\u015Fakdakylardan biri bolmaly: ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Has uly: gara\u015Fyl\xFDan ${n2.origin ?? "baha"} ${t3} ${n2.maximum.toString()} ${r3.unit ?? "element"}`;
          return `Has uly: gara\u015Fyl\xFDan ${n2.origin ?? "baha"} ${t3} ${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Has ki\xE7i: gara\u015Fyl\xFDan ${n2.origin} ${t3} ${n2.minimum.toString()} ${r3.unit}`;
          return `Has ki\xE7i: gara\u015Fyl\xFDan ${n2.origin} ${t3} ${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `N\xE4dogry setir: "${n2.prefix}" bilen ba\u015Flamaly`;
          if ("ends_with" === n2.format) return `N\xE4dogry setir: "${n2.suffix}" bilen gutarmaly`;
          if ("includes" === n2.format) return `N\xE4dogry setir: "${n2.includes}" saklamaly`;
          if ("regex" === n2.format) return `N\xE4dogry setir: ${n2.pattern} nusga la\xFDyk bolmaly`;
          return `N\xE4dogry ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `N\xE4dogry san: ${n2.divisor} bilen galyndysyz b\xF6l\xFCnmeli`;
        case "unrecognized_keys":
          return `Tanalma\xFDan a\xE7ar${n2.keys.length > 1 ? "lar" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} i\xE7inde n\xE4dogry a\xE7ar`;
        case "invalid_union":
        default:
          return "N\xE4dogry baha";
        case "invalid_element":
          return `${n2.origin} i\xE7inde n\xE4dogry baha`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 177767, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "karakter", verb: "olmal\u0131" }, file: { unit: "bayt", verb: "olmal\u0131" }, array: { unit: "\xF6\u011Fe", verb: "olmal\u0131" }, set: { unit: "\xF6\u011Fe", verb: "olmal\u0131" }, map: { unit: "\xF6\u011Fe", verb: "olmal\u0131" } }, t2 = { regex: "girdi", email: "e-posta adresi", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO tarih ve saat", date: "ISO tarih", time: "ISO saat", duration: "ISO s\xFCre", ipv4: "IPv4 adresi", ipv6: "IPv6 adresi", mac: "MAC adresi", cidrv4: "IPv4 aral\u0131\u011F\u0131", cidrv6: "IPv6 aral\u0131\u011F\u0131", base64: "base64 ile \u015Fifrelenmi\u015F metin", base64url: "base64url ile \u015Fifrelenmi\u015F metin", json_string: "JSON dizesi", e164: "E.164 say\u0131s\u0131", credit_card: "kredi kart\u0131 numaras\u0131", currency_code: "para birimi kodu", iban: "IBAN", jwt: "JWT", template_literal: "\u015Eablon dizesi" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Ge\xE7ersiz de\u011Fer: beklenen instanceof ${n2.expected}, al\u0131nan ${i2}`;
          return `Ge\xE7ersiz de\u011Fer: beklenen ${e3}, al\u0131nan ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Ge\xE7ersiz de\u011Fer: beklenen ${o.stringifyPrimitive(n2.values[0])}`;
          return `Ge\xE7ersiz se\xE7enek: a\u015Fa\u011F\u0131dakilerden biri olmal\u0131: ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\xC7ok b\xFCy\xFCk: beklenen ${n2.origin ?? "de\u011Fer"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\xF6\u011Fe"}`;
          return `\xC7ok b\xFCy\xFCk: beklenen ${n2.origin ?? "de\u011Fer"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\xC7ok k\xFC\xE7\xFCk: beklenen ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\xC7ok k\xFC\xE7\xFCk: beklenen ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Ge\xE7ersiz metin: "${n2.prefix}" ile ba\u015Flamal\u0131`;
          if ("ends_with" === n2.format) return `Ge\xE7ersiz metin: "${n2.suffix}" ile bitmeli`;
          if ("includes" === n2.format) return `Ge\xE7ersiz metin: "${n2.includes}" i\xE7ermeli`;
          if ("regex" === n2.format) return `Ge\xE7ersiz metin: ${n2.pattern} desenine uymal\u0131`;
          return `Ge\xE7ersiz ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Ge\xE7ersiz say\u0131: ${n2.divisor} ile tam b\xF6l\xFCnebilmeli`;
        case "unrecognized_keys":
          return `Tan\u0131nmayan anahtar${n2.keys.length > 1 ? "lar" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} i\xE7inde ge\xE7ersiz anahtar`;
        case "invalid_union":
        default:
          return "Ge\xE7ersiz de\u011Fer";
        case "invalid_element":
          return `${n2.origin} i\xE7inde ge\xE7ersiz de\u011Fer`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 976673, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    return (0, i.default)();
  };
  let i = n(e.r(264509));
  t.exports = r.default;
}, 264509, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u0441\u0438\u043C\u0432\u043E\u043B\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, file: { unit: "\u0431\u0430\u0439\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, array: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, set: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" }, map: { unit: "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432", verb: "\u043C\u0430\u0442\u0438\u043C\u0435" } }, t2 = { regex: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456", email: "\u0430\u0434\u0440\u0435\u0441\u0430 \u0435\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u043E\u0457 \u043F\u043E\u0448\u0442\u0438", url: "URL", emoji: "\u0435\u043C\u043E\u0434\u0437\u0456", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\u0434\u0430\u0442\u0430 \u0442\u0430 \u0447\u0430\u0441 ISO", date: "\u0434\u0430\u0442\u0430 ISO", time: "\u0447\u0430\u0441 ISO", duration: "\u0442\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C ISO", ipv4: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv4", ipv6: "\u0430\u0434\u0440\u0435\u0441\u0430 IPv6", mac: "\u0430\u0434\u0440\u0435\u0441\u0430 MAC", cidrv4: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv4", cidrv6: "\u0434\u0456\u0430\u043F\u0430\u0437\u043E\u043D IPv6", base64: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64", base64url: "\u0440\u044F\u0434\u043E\u043A \u0443 \u043A\u043E\u0434\u0443\u0432\u0430\u043D\u043D\u0456 base64url", json_string: "\u0440\u044F\u0434\u043E\u043A JSON", e164: "\u043D\u043E\u043C\u0435\u0440 E.164", credit_card: "\u043D\u043E\u043C\u0435\u0440 \u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0457 \u043A\u0430\u0440\u0442\u043A\u0438", currency_code: "\u043A\u043E\u0434 \u0432\u0430\u043B\u044E\u0442\u0438", iban: "IBAN", jwt: "JWT", template_literal: "\u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456" }, r2 = { nan: "NaN", number: "\u0447\u0438\u0441\u043B\u043E", array: "\u043C\u0430\u0441\u0438\u0432" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F instanceof ${n2.expected}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${i2}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${e3}, \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430 \u043E\u043F\u0446\u0456\u044F: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F \u043E\u0434\u043D\u0435 \u0437 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} ${r3.verb} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0456\u0432"}`;
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u0432\u0435\u043B\u0438\u043A\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${n2.origin ?? "\u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F"} \u0431\u0443\u0434\u0435 ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${n2.origin} ${r3.verb} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u0417\u0430\u043D\u0430\u0434\u0442\u043E \u043C\u0430\u043B\u0435: \u043E\u0447\u0456\u043A\u0443\u0454\u0442\u044C\u0441\u044F, \u0449\u043E ${n2.origin} \u0431\u0443\u0434\u0435 ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043F\u043E\u0447\u0438\u043D\u0430\u0442\u0438\u0441\u044F \u0437 "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0432\u0430\u0442\u0438\u0441\u044F \u043D\u0430 "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u043C\u0456\u0441\u0442\u0438\u0442\u0438 "${n2.includes}"`;
          if ("regex" === n2.format) return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0440\u044F\u0434\u043E\u043A: \u043F\u043E\u0432\u0438\u043D\u0435\u043D \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0430\u0442\u0438 \u0448\u0430\u0431\u043B\u043E\u043D\u0443 ${n2.pattern}`;
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0447\u0438\u0441\u043B\u043E: \u043F\u043E\u0432\u0438\u043D\u043D\u043E \u0431\u0443\u0442\u0438 \u043A\u0440\u0430\u0442\u043D\u0438\u043C ${n2.divisor}`;
        case "unrecognized_keys":
          return `\u041D\u0435\u0440\u043E\u0437\u043F\u0456\u0437\u043D\u0430\u043D\u0438\u0439 \u043A\u043B\u044E\u0447${n2.keys.length > 1 ? "\u0456" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u043A\u043B\u044E\u0447 \u0443 ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0456 \u0432\u0445\u0456\u0434\u043D\u0456 \u0434\u0430\u043D\u0456";
        case "invalid_element":
          return `\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F \u0443 ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 516040, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u062D\u0631\u0648\u0641", verb: "\u06C1\u0648\u0646\u0627" }, file: { unit: "\u0628\u0627\u0626\u0679\u0633", verb: "\u06C1\u0648\u0646\u0627" }, array: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" }, set: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" }, map: { unit: "\u0622\u0626\u0679\u0645\u0632", verb: "\u06C1\u0648\u0646\u0627" } }, t2 = { regex: "\u0627\u0646 \u067E\u0679", email: "\u0627\u06CC \u0645\u06CC\u0644 \u0627\u06CC\u0688\u0631\u06CC\u0633", url: "\u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644", emoji: "\u0627\u06CC\u0645\u0648\u062C\u06CC", uuid: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", uuidv4: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 4", uuidv6: "\u06CC\u0648 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC \u0648\u06CC 6", nanoid: "\u0646\u06CC\u0646\u0648 \u0622\u0626\u06CC \u0688\u06CC", guid: "\u062C\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", cuid: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", cuid2: "\u0633\u06CC \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC 2", ulid: "\u06CC\u0648 \u0627\u06CC\u0644 \u0622\u0626\u06CC \u0688\u06CC", xid: "\u0627\u06CC\u06A9\u0633 \u0622\u0626\u06CC \u0688\u06CC", ksuid: "\u06A9\u06D2 \u0627\u06CC\u0633 \u06CC\u0648 \u0622\u0626\u06CC \u0688\u06CC", datetime: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0688\u06CC\u0679 \u0679\u0627\u0626\u0645", date: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u062A\u0627\u0631\u06CC\u062E", time: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0648\u0642\u062A", duration: "\u0622\u0626\u06CC \u0627\u06CC\u0633 \u0627\u0648 \u0645\u062F\u062A", ipv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0627\u06CC\u0688\u0631\u06CC\u0633", ipv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0627\u06CC\u0688\u0631\u06CC\u0633", mac: "\u0627\u06CC\u0645 \u0627\u06D2 \u0633\u06CC \u0627\u06CC\u0688\u0631\u06CC\u0633", cidrv4: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 4 \u0631\u06CC\u0646\u062C", cidrv6: "\u0622\u0626\u06CC \u067E\u06CC \u0648\u06CC 6 \u0631\u06CC\u0646\u062C", base64: "\u0628\u06CC\u0633 64 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF", base64url: "\u0628\u06CC\u0633 64 \u06CC\u0648 \u0622\u0631 \u0627\u06CC\u0644 \u0627\u0646 \u06A9\u0648\u0688\u0688 \u0633\u0679\u0631\u0646\u06AF", json_string: "\u062C\u06D2 \u0627\u06CC\u0633 \u0627\u0648 \u0627\u06CC\u0646 \u0633\u0679\u0631\u0646\u06AF", e164: "\u0627\u06CC 164 \u0646\u0645\u0628\u0631", credit_card: "\u06A9\u0631\u06CC\u0688\u0679 \u06A9\u0627\u0631\u0688 \u0646\u0645\u0628\u0631", currency_code: "\u06A9\u0631\u0646\u0633\u06CC \u06A9\u0648\u0688", iban: "IBAN", jwt: "\u062C\u06D2 \u0688\u0628\u0644\u06CC\u0648 \u0679\u06CC", template_literal: "\u0627\u0646 \u067E\u0679" }, r2 = { nan: "NaN", number: "\u0646\u0645\u0628\u0631", array: "\u0622\u0631\u06D2", null: "\u0646\u0644" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: instanceof ${n2.expected} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${i2} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
          return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${e3} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627\u060C ${i2} \u0645\u0648\u0635\u0648\u0644 \u06C1\u0648\u0627`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679: ${o.stringifyPrimitive(n2.values[0])} \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
          return `\u063A\u0644\u0637 \u0622\u067E\u0634\u0646: ${o.joinValues(n2.values, "|")} \u0645\u06CC\u06BA \u0633\u06D2 \u0627\u06CC\u06A9 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${n2.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u06D2 ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u0639\u0646\u0627\u0635\u0631"} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
          return `\u0628\u06C1\u062A \u0628\u0691\u0627: ${n2.origin ?? "\u0648\u06CC\u0644\u06CC\u0648"} \u06A9\u0627 ${t3}${n2.maximum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${n2.origin} \u06A9\u06D2 ${t3}${n2.minimum.toString()} ${r3.unit} \u06C1\u0648\u0646\u06D2 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u06D2`;
          return `\u0628\u06C1\u062A \u0686\u06BE\u0648\u0679\u0627: ${n2.origin} \u06A9\u0627 ${t3}${n2.minimum.toString()} \u06C1\u0648\u0646\u0627 \u0645\u062A\u0648\u0642\u0639 \u062A\u06BE\u0627`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${n2.prefix}" \u0633\u06D2 \u0634\u0631\u0648\u0639 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("ends_with" === n2.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${n2.suffix}" \u067E\u0631 \u062E\u062A\u0645 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("includes" === n2.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: "${n2.includes}" \u0634\u0627\u0645\u0644 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          if ("regex" === n2.format) return `\u063A\u0644\u0637 \u0633\u0679\u0631\u0646\u06AF: \u067E\u06CC\u0679\u0631\u0646 ${n2.pattern} \u0633\u06D2 \u0645\u06CC\u0686 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
          return `\u063A\u0644\u0637 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u063A\u0644\u0637 \u0646\u0645\u0628\u0631: ${n2.divisor} \u06A9\u0627 \u0645\u0636\u0627\u0639\u0641 \u06C1\u0648\u0646\u0627 \u0686\u0627\u06C1\u06CC\u06D2`;
        case "unrecognized_keys":
          return `\u063A\u06CC\u0631 \u062A\u0633\u0644\u06CC\u0645 \u0634\u062F\u06C1 \u06A9\u06CC${n2.keys.length > 1 ? "\u0632" : ""}: ${o.joinValues(n2.keys, "\u060C ")}`;
        case "invalid_key":
          return `${n2.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u06A9\u06CC`;
        case "invalid_union":
        default:
          return "\u063A\u0644\u0637 \u0627\u0646 \u067E\u0679";
        case "invalid_element":
          return `${n2.origin} \u0645\u06CC\u06BA \u063A\u0644\u0637 \u0648\u06CC\u0644\u06CC\u0648`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 261817, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "belgi", verb: "bo\u2018lishi kerak" }, file: { unit: "bayt", verb: "bo\u2018lishi kerak" }, array: { unit: "element", verb: "bo\u2018lishi kerak" }, set: { unit: "element", verb: "bo\u2018lishi kerak" }, map: { unit: "yozuv", verb: "bo\u2018lishi kerak" } }, t2 = { regex: "kirish", email: "elektron pochta manzili", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO sana va vaqti", date: "ISO sana", time: "ISO vaqt", duration: "ISO davomiylik", ipv4: "IPv4 manzil", ipv6: "IPv6 manzil", mac: "MAC manzil", cidrv4: "IPv4 diapazon", cidrv6: "IPv6 diapazon", base64: "base64 kodlangan satr", base64url: "base64url kodlangan satr", json_string: "JSON satr", e164: "E.164 raqam", credit_card: "kredit karta raqami", currency_code: "valyuta kodi", iban: "IBAN", jwt: "JWT", template_literal: "kirish" }, r2 = { nan: "NaN", number: "raqam", array: "massiv" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `Noto\u2018g\u2018ri kirish: kutilgan instanceof ${n2.expected}, qabul qilingan ${i2}`;
          return `Noto\u2018g\u2018ri kirish: kutilgan ${e3}, qabul qilingan ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `Noto\u2018g\u2018ri kirish: kutilgan ${o.stringifyPrimitive(n2.values[0])}`;
          return `Noto\u2018g\u2018ri variant: quyidagilardan biri kutilgan ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Juda katta: kutilgan ${n2.origin ?? "qiymat"} ${t3}${n2.maximum.toString()} ${r3.unit} ${r3.verb}`;
          return `Juda katta: kutilgan ${n2.origin ?? "qiymat"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Juda kichik: kutilgan ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit} ${r3.verb}`;
          return `Juda kichik: kutilgan ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Noto\u2018g\u2018ri satr: "${n2.prefix}" bilan boshlanishi kerak`;
          if ("ends_with" === n2.format) return `Noto\u2018g\u2018ri satr: "${n2.suffix}" bilan tugashi kerak`;
          if ("includes" === n2.format) return `Noto\u2018g\u2018ri satr: "${n2.includes}" ni o\u2018z ichiga olishi kerak`;
          if ("regex" === n2.format) return `Noto\u2018g\u2018ri satr: ${n2.pattern} shabloniga mos kelishi kerak`;
          return `Noto\u2018g\u2018ri ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `Noto\u2018g\u2018ri raqam: ${n2.divisor} ning karralisi bo\u2018lishi kerak`;
        case "unrecognized_keys":
          return `Noma\u2019lum kalit${n2.keys.length > 1 ? "lar" : ""}: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} dagi kalit noto\u2018g\u2018ri`;
        case "invalid_union":
        default:
          return "Noto\u2018g\u2018ri kirish";
        case "invalid_element":
          return `${n2.origin} da noto\u2018g\u2018ri qiymat`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 534569, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "k\xFD t\u1EF1", verb: "c\xF3" }, file: { unit: "byte", verb: "c\xF3" }, array: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" }, set: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" }, map: { unit: "ph\u1EA7n t\u1EED", verb: "c\xF3" } }, t2 = { regex: "\u0111\u1EA7u v\xE0o", email: "\u0111\u1ECBa ch\u1EC9 email", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ng\xE0y gi\u1EDD ISO", date: "ng\xE0y ISO", time: "gi\u1EDD ISO", duration: "kho\u1EA3ng th\u1EDDi gian ISO", ipv4: "\u0111\u1ECBa ch\u1EC9 IPv4", ipv6: "\u0111\u1ECBa ch\u1EC9 IPv6", mac: "\u0111\u1ECBa ch\u1EC9 MAC", cidrv4: "d\u1EA3i IPv4", cidrv6: "d\u1EA3i IPv6", base64: "chu\u1ED7i m\xE3 h\xF3a base64", base64url: "chu\u1ED7i m\xE3 h\xF3a base64url", json_string: "chu\u1ED7i JSON", e164: "s\u1ED1 E.164", credit_card: "s\u1ED1 th\u1EBB t\xEDn d\u1EE5ng", currency_code: "m\xE3 ti\u1EC1n t\u1EC7", iban: "IBAN", jwt: "JWT", template_literal: "\u0111\u1EA7u v\xE0o" }, r2 = { nan: "NaN", number: "s\u1ED1", array: "m\u1EA3ng" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i instanceof ${n2.expected}, nh\u1EADn \u0111\u01B0\u1EE3c ${i2}`;
          return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${e3}, nh\u1EADn \u0111\u01B0\u1EE3c ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i ${o.stringifyPrimitive(n2.values[0])}`;
          return `T\xF9y ch\u1ECDn kh\xF4ng h\u1EE3p l\u1EC7: mong \u0111\u1EE3i m\u1ED9t trong c\xE1c gi\xE1 tr\u1ECB ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${n2.origin ?? "gi\xE1 tr\u1ECB"} ${r3.verb} ${t3}${n2.maximum.toString()} ${r3.unit ?? "ph\u1EA7n t\u1EED"}`;
          return `Qu\xE1 l\u1EDBn: mong \u0111\u1EE3i ${n2.origin ?? "gi\xE1 tr\u1ECB"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${n2.origin} ${r3.verb} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `Qu\xE1 nh\u1ECF: mong \u0111\u1EE3i ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i k\u1EBFt th\xFAc b\u1EB1ng "${n2.suffix}"`;
          if ("includes" === n2.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i bao g\u1ED3m "${n2.includes}"`;
          if ("regex" === n2.format) return `Chu\u1ED7i kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i kh\u1EDBp v\u1EDBi m\u1EABu ${n2.pattern}`;
          return `${t2[n2.format] ?? n2.format} kh\xF4ng h\u1EE3p l\u1EC7`;
        case "not_multiple_of":
          return `S\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7: ph\u1EA3i l\xE0 b\u1ED9i s\u1ED1 c\u1EE7a ${n2.divisor}`;
        case "unrecognized_keys":
          return `Kh\xF3a kh\xF4ng \u0111\u01B0\u1EE3c nh\u1EADn d\u1EA1ng: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `Kh\xF3a kh\xF4ng h\u1EE3p l\u1EC7 trong ${n2.origin}`;
        case "invalid_union":
        default:
          return "\u0110\u1EA7u v\xE0o kh\xF4ng h\u1EE3p l\u1EC7";
        case "invalid_element":
          return `Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 trong ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 557174, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\xE0mi", verb: "n\xED" }, file: { unit: "bytes", verb: "n\xED" }, array: { unit: "nkan", verb: "n\xED" }, set: { unit: "nkan", verb: "n\xED" }, map: { unit: "nkan", verb: "n\xED" } }, t2 = { regex: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9", email: "\xE0d\xEDr\u1EB9\u0301s\xEC \xECm\u1EB9\u0301l\xEC", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "\xE0k\xF3k\xF2 ISO", date: "\u1ECDj\u1ECD\u0301 ISO", time: "\xE0k\xF3k\xF2 ISO", duration: "\xE0k\xF3k\xF2 t\xF3 p\xE9 ISO", ipv4: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv4", ipv6: "\xE0d\xEDr\u1EB9\u0301s\xEC IPv6", mac: "\xE0d\xEDr\u1EB9\u0301s\xEC MAC", cidrv4: "\xE0gb\xE8gb\xE8 IPv4", cidrv6: "\xE0gb\xE8gb\xE8 IPv6", base64: "\u1ECD\u0300r\u1ECD\u0300 t\xED a k\u1ECD\u0301 n\xED base64", base64url: "\u1ECD\u0300r\u1ECD\u0300 base64url", json_string: "\u1ECD\u0300r\u1ECD\u0300 JSON", e164: "n\u1ECD\u0301mb\xE0 E.164", credit_card: "n\u1ECDmba kaadi gbese", currency_code: "koodu ow\xF3", iban: "IBAN", jwt: "JWT", template_literal: "\u1EB9\u0300r\u1ECD \xECb\xE1w\u1ECDl\xE9" }, r2 = { nan: "NaN", number: "n\u1ECD\u0301mb\xE0", array: "akop\u1ECD" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi instanceof ${n2.expected}, \xE0m\u1ECD\u0300 a r\xED ${i2}`;
          return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${e3}, \xE0m\u1ECD\u0300 a r\xED ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e: a n\xED l\xE1ti fi ${o.stringifyPrimitive(n2.values[0])}`;
          return `\xC0\u1E63\xE0y\xE0n a\u1E63\xEC\u1E63e: yan \u1ECD\u0300kan l\xE1ra ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${n2.origin ?? "iye"} ${r3.verb} ${t3}${n2.maximum} ${r3.unit}`;
          return `T\xF3 p\u1ECD\u0300 j\xF9: a n\xED l\xE1ti j\u1EB9\u0301 ${t3}${n2.maximum}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 p\xE9 ${n2.origin} ${r3.verb} ${t3}${n2.minimum} ${r3.unit}`;
          return `K\xE9r\xE9 ju: a n\xED l\xE1ti j\u1EB9\u0301 ${t3}${n2.minimum}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\u1EB9\u0300r\u1EB9\u0300 p\u1EB9\u0300l\xFA "${n2.prefix}"`;
          if ("ends_with" === n2.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 par\xED p\u1EB9\u0300l\xFA "${n2.suffix}"`;
          if ("includes" === n2.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 n\xED "${n2.includes}"`;
          if ("regex" === n2.format) return `\u1ECC\u0300r\u1ECD\u0300 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 b\xE1 \xE0p\u1EB9\u1EB9r\u1EB9 mu ${n2.pattern}`;
          return `A\u1E63\xEC\u1E63e: ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `N\u1ECD\u0301mb\xE0 a\u1E63\xEC\u1E63e: gb\u1ECD\u0301d\u1ECD\u0300 j\u1EB9\u0301 \xE8y\xE0 p\xEDp\xEDn ti ${n2.divisor}`;
        case "unrecognized_keys":
          return `B\u1ECDt\xECn\xEC \xE0\xECm\u1ECD\u0300: ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `B\u1ECDt\xECn\xEC a\u1E63\xEC\u1E63e n\xEDn\xFA ${n2.origin}`;
        case "invalid_union":
        default:
          return "\xCCb\xE1w\u1ECDl\xE9 a\u1E63\xEC\u1E63e";
        case "invalid_element":
          return `Iye a\u1E63\xEC\u1E63e n\xEDn\xFA ${n2.origin}`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 265900, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u5B57\u7B26", verb: "\u5305\u542B" }, file: { unit: "\u5B57\u8282", verb: "\u5305\u542B" }, array: { unit: "\u9879", verb: "\u5305\u542B" }, set: { unit: "\u9879", verb: "\u5305\u542B" }, map: { unit: "\u9879", verb: "\u5305\u542B" } }, t2 = { regex: "\u8F93\u5165", email: "\u7535\u5B50\u90AE\u4EF6", url: "URL", emoji: "\u8868\u60C5\u7B26\u53F7", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO\u65E5\u671F\u65F6\u95F4", date: "ISO\u65E5\u671F", time: "ISO\u65F6\u95F4", duration: "ISO\u65F6\u957F", ipv4: "IPv4\u5730\u5740", ipv6: "IPv6\u5730\u5740", mac: "MAC\u5730\u5740", cidrv4: "IPv4\u7F51\u6BB5", cidrv6: "IPv6\u7F51\u6BB5", base64: "base64\u7F16\u7801\u5B57\u7B26\u4E32", base64url: "base64url\u7F16\u7801\u5B57\u7B26\u4E32", json_string: "JSON\u5B57\u7B26\u4E32", e164: "E.164\u53F7\u7801", credit_card: "\u4FE1\u7528\u5361\u53F7", currency_code: "\u8D27\u5E01\u4EE3\u7801", iban: "IBAN", jwt: "JWT", template_literal: "\u8F93\u5165" }, r2 = { nan: "NaN", number: "\u6570\u5B57", array: "\u6570\u7EC4", null: "\u7A7A\u503C(null)" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B instanceof ${n2.expected}\uFF0C\u5B9E\u9645\u63A5\u6536 ${i2}`;
          return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${e3}\uFF0C\u5B9E\u9645\u63A5\u6536 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u65E0\u6548\u8F93\u5165\uFF1A\u671F\u671B ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u65E0\u6548\u9009\u9879\uFF1A\u671F\u671B\u4EE5\u4E0B\u4E4B\u4E00 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${n2.origin ?? "\u503C"} ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u4E2A\u5143\u7D20"}`;
          return `\u6570\u503C\u8FC7\u5927\uFF1A\u671F\u671B ${n2.origin ?? "\u503C"} ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${n2.origin} ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u6570\u503C\u8FC7\u5C0F\uFF1A\u671F\u671B ${n2.origin} ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${n2.prefix}" \u5F00\u5934`;
          if ("ends_with" === n2.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u4EE5 "${n2.suffix}" \u7ED3\u5C3E`;
          if ("includes" === n2.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u5305\u542B "${n2.includes}"`;
          if ("regex" === n2.format) return `\u65E0\u6548\u5B57\u7B26\u4E32\uFF1A\u5FC5\u987B\u6EE1\u8DB3\u6B63\u5219\u8868\u8FBE\u5F0F ${n2.pattern}`;
          return `\u65E0\u6548${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u65E0\u6548\u6570\u5B57\uFF1A\u5FC5\u987B\u662F ${n2.divisor} \u7684\u500D\u6570`;
        case "unrecognized_keys":
          return `\u51FA\u73B0\u672A\u77E5\u7684\u952E(key): ${o.joinValues(n2.keys, ", ")}`;
        case "invalid_key":
          return `${n2.origin} \u4E2D\u7684\u952E(key)\u65E0\u6548`;
        case "invalid_union":
        default:
          return "\u65E0\u6548\u8F93\u5165";
        case "invalid_element":
          return `${n2.origin} \u4E2D\u5305\u542B\u65E0\u6548\u503C(value)`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 271656, (e, t, r) => {
  "use strict";
  var n = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2);
    var i2 = Object.getOwnPropertyDescriptor(t2, r2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[r2];
    } }), Object.defineProperty(e2, n2, i2);
  } : function(e2, t2, r2, n2) {
    void 0 === n2 && (n2 = r2), e2[n2] = t2[r2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var r2 in e2) "default" !== r2 && Object.prototype.hasOwnProperty.call(e2, r2) && n(t2, e2, r2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(r, "__esModule", { value: true }), r.default = function() {
    let e2, t2, r2;
    return { localeError: (e2 = { string: { unit: "\u5B57\u5143", verb: "\u64C1\u6709" }, file: { unit: "\u4F4D\u5143\u7D44", verb: "\u64C1\u6709" }, array: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" }, set: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" }, map: { unit: "\u9805\u76EE", verb: "\u64C1\u6709" } }, t2 = { regex: "\u8F38\u5165", email: "\u90F5\u4EF6\u5730\u5740", url: "URL", emoji: "emoji", uuid: "UUID", uuidv4: "UUIDv4", uuidv6: "UUIDv6", nanoid: "nanoid", guid: "GUID", cuid: "cuid", cuid2: "cuid2", ulid: "ULID", xid: "XID", ksuid: "KSUID", datetime: "ISO \u65E5\u671F\u6642\u9593", date: "ISO \u65E5\u671F", time: "ISO \u6642\u9593", duration: "ISO \u671F\u9593", ipv4: "IPv4 \u4F4D\u5740", ipv6: "IPv6 \u4F4D\u5740", mac: "MAC \u4F4D\u5740", cidrv4: "IPv4 \u7BC4\u570D", cidrv6: "IPv6 \u7BC4\u570D", base64: "base64 \u7DE8\u78BC\u5B57\u4E32", base64url: "base64url \u7DE8\u78BC\u5B57\u4E32", json_string: "JSON \u5B57\u4E32", e164: "E.164 \u6578\u503C", credit_card: "\u4FE1\u7528\u5361\u865F", currency_code: "\u8CA8\u5E63\u4EE3\u78BC", iban: "IBAN", jwt: "JWT", template_literal: "\u8F38\u5165" }, r2 = { nan: "NaN" }, (n2) => {
      switch (n2.code) {
        case "invalid_type": {
          let e3 = r2[n2.expected] ?? n2.expected, t3 = o.parsedType(n2.input), i2 = r2[t3] ?? t3;
          if (/^[A-Z]/.test(n2.expected)) return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA instanceof ${n2.expected}\uFF0C\u4F46\u6536\u5230 ${i2}`;
          return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${e3}\uFF0C\u4F46\u6536\u5230 ${i2}`;
        }
        case "invalid_value":
          if (1 === n2.values.length) return `\u7121\u6548\u7684\u8F38\u5165\u503C\uFF1A\u9810\u671F\u70BA ${o.stringifyPrimitive(n2.values[0])}`;
          return `\u7121\u6548\u7684\u9078\u9805\uFF1A\u9810\u671F\u70BA\u4EE5\u4E0B\u5176\u4E2D\u4E4B\u4E00 ${o.joinValues(n2.values, "|")}`;
        case "too_big": {
          let t3 = n2.inclusive ? "<=" : "<", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${n2.origin ?? "\u503C"} \u61C9\u70BA ${t3}${n2.maximum.toString()} ${r3.unit ?? "\u500B\u5143\u7D20"}`;
          return `\u6578\u503C\u904E\u5927\uFF1A\u9810\u671F ${n2.origin ?? "\u503C"} \u61C9\u70BA ${t3}${n2.maximum.toString()}`;
        }
        case "too_small": {
          let t3 = n2.inclusive ? ">=" : ">", r3 = e2[n2.origin] ?? null;
          if (r3) return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${n2.origin} \u61C9\u70BA ${t3}${n2.minimum.toString()} ${r3.unit}`;
          return `\u6578\u503C\u904E\u5C0F\uFF1A\u9810\u671F ${n2.origin} \u61C9\u70BA ${t3}${n2.minimum.toString()}`;
        }
        case "invalid_format":
          if ("starts_with" === n2.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${n2.prefix}" \u958B\u982D`;
          if ("ends_with" === n2.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u4EE5 "${n2.suffix}" \u7D50\u5C3E`;
          if ("includes" === n2.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u5305\u542B "${n2.includes}"`;
          if ("regex" === n2.format) return `\u7121\u6548\u7684\u5B57\u4E32\uFF1A\u5FC5\u9808\u7B26\u5408\u683C\u5F0F ${n2.pattern}`;
          return `\u7121\u6548\u7684 ${t2[n2.format] ?? n2.format}`;
        case "not_multiple_of":
          return `\u7121\u6548\u7684\u6578\u5B57\uFF1A\u5FC5\u9808\u70BA ${n2.divisor} \u7684\u500D\u6578`;
        case "unrecognized_keys":
          return `\u7121\u6CD5\u8B58\u5225\u7684\u9375\u503C${n2.keys.length > 1 ? "\u5011" : ""}\uFF1A${o.joinValues(n2.keys, "\u3001")}`;
        case "invalid_key":
          return `${n2.origin} \u4E2D\u6709\u7121\u6548\u7684\u9375\u503C`;
        case "invalid_union":
        default:
          return "\u7121\u6548\u7684\u8F38\u5165\u503C";
        case "invalid_element":
          return `${n2.origin} \u4E2D\u6709\u7121\u6548\u7684\u503C`;
      }
    }) };
  };
  let o = a(e.r(77331));
  t.exports = r.default;
}, 352153, (e) => {
  "use strict";
  var t, r, n = e.i(875748), i = e.i(990820), a = ((t = {}).Active = "active", t.Archived = "archived", t), o = ((r = {}).Idle = "idle", r.Loading = "loading", r.Ready = "ready", r.Error = "error", r);
  let u = null;
  e.s(["A", () => a, "p", () => o, "Y", 0, (e2) => {
    let t2, r2, a2, o2, l, s, c, d, f;
    return u && u.workspaceId === e2 || (t2 = (0, n.f)(() => ({ byId: {}, lists: { active: { ids: [], status: "idle" }, archived: { ids: [], status: "idle" } } })), r2 = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Set(), o2 = /* @__PURE__ */ new Map(), l = (n2) => {
      if (null === e2) return Promise.resolve();
      "idle" === t2.getState().lists[n2].status && t2.setState((e3) => ({ lists: { ...e3.lists, [n2]: { ...e3.lists[n2], status: "loading" } } }));
      let u2 = (0, i.C)(e2, { archived: "archived" === n2 }).then((e3) => {
        o2.delete(n2), t2.setState((t3) => ({ byId: { ...t3.byId, ...Object.fromEntries(e3.map((e4) => [e4.id, e4])) }, lists: { ...t3.lists, [n2]: { ids: e3.map((e4) => e4.id), status: "ready" } } }));
      }).catch(() => {
        o2.set(n2, Date.now()), t2.setState((e3) => ({ lists: { ...e3.lists, [n2]: { ...e3.lists[n2], status: "error" } } }));
      }).finally(() => {
        r2.get(n2) === u2 && r2.delete(n2), a2.delete(n2) && l(n2);
      });
      return r2.set(n2, u2), u2;
    }, s = (e3) => r2.get(e3) ?? l(e3), c = (e3, t3) => e3.filter((e4) => e4 !== t3), d = (e3, t3, r3) => {
      let n2 = c(e3, t3);
      return n2.splice(Math.min(r3, n2.length), 0, t3), n2;
    }, f = (e3, t3, r3) => {
      let n2 = e3.filter((e4) => e4 !== t3), i2 = r3[t3];
      if (!i2) return n2;
      let a3 = n2.findIndex((e4) => {
        let t4 = r3[e4];
        return void 0 !== t4 && t4.lastActivity < i2.lastActivity;
      });
      return -1 === a3 ? n2.push(t3) : n2.splice(a3, 0, t3), n2;
    }, u = Object.assign(t2, { workspaceId: e2, actions: { ensureLoaded: (r3) => {
      if (null === e2) return;
      let n2 = t2.getState().lists[r3].status;
      "loading" === n2 || "ready" === n2 || "error" === n2 && Date.now() - (o2.get(r3) ?? 0) < 3e4 || s(r3);
    }, refresh: async (e3) => {
      let t3 = r2.get(e3);
      if (t3) {
        a2.add(e3), await t3, await r2.get(e3);
        return;
      }
      await s(e3);
    }, archiveChat: async (r3) => {
      if (null === e2) return;
      let n2 = t2.getState(), a3 = n2.lists.active.ids.indexOf(r3), o3 = n2.lists.archived.ids.indexOf(r3);
      t2.setState((e3) => ({ lists: { ...e3.lists, active: { ...e3.lists.active, ids: c(e3.lists.active.ids, r3) }, archived: { ...e3.lists.archived, ids: f(e3.lists.archived.ids, r3, e3.byId) } } }));
      try {
        await (0, i.m)({ harnessSessionId: r3, workspaceId: e2 });
      } catch (e3) {
        throw t2.setState((e4) => ({ lists: { ...e4.lists, active: { ...e4.lists.active, ids: -1 === a3 ? e4.lists.active.ids : d(e4.lists.active.ids, r3, a3) }, archived: { ...e4.lists.archived, ids: -1 === o3 ? c(e4.lists.archived.ids, r3) : d(e4.lists.archived.ids, r3, o3) } } })), e3;
      }
    }, unarchiveChat: async (r3) => {
      if (null === e2) return;
      let n2 = t2.getState(), a3 = n2.lists.active.ids.indexOf(r3), o3 = n2.lists.archived.ids.indexOf(r3);
      t2.setState((e3) => ({ lists: { ...e3.lists, archived: { ...e3.lists.archived, ids: c(e3.lists.archived.ids, r3) }, active: { ...e3.lists.active, ids: f(e3.lists.active.ids, r3, e3.byId) } } }));
      try {
        await (0, i.V)({ harnessSessionId: r3, workspaceId: e2 });
      } catch (e3) {
        throw t2.setState((e4) => ({ lists: { ...e4.lists, archived: { ...e4.lists.archived, ids: -1 === o3 ? e4.lists.archived.ids : d(e4.lists.archived.ids, r3, o3) }, active: { ...e4.lists.active, ids: -1 === a3 ? c(e4.lists.active.ids, r3) : d(e4.lists.active.ids, r3, a3) } } })), e3;
      }
    }, deleteChat: async (r3) => {
      if (null === e2) return;
      let n2 = t2.getState(), a3 = n2.lists.active.ids.indexOf(r3), o3 = n2.lists.archived.ids.indexOf(r3), u2 = n2.byId[r3];
      t2.setState((e3) => {
        let { [r3]: t3, ...n3 } = e3.byId;
        return { byId: n3, lists: { ...e3.lists, active: { ...e3.lists.active, ids: c(e3.lists.active.ids, r3) }, archived: { ...e3.lists.archived, ids: c(e3.lists.archived.ids, r3) } } };
      });
      try {
        await (0, i.R)({ harnessSessionId: r3, workspaceId: e2 });
      } catch (e3) {
        throw t2.setState((e4) => ({ byId: u2 ? { ...e4.byId, [r3]: u2 } : e4.byId, lists: { ...e4.lists, active: { ...e4.lists.active, ids: -1 === a3 ? e4.lists.active.ids : d(e4.lists.active.ids, r3, a3) }, archived: { ...e4.lists.archived, ids: -1 === o3 ? e4.lists.archived.ids : d(e4.lists.archived.ids, r3, o3) } } })), e3;
      }
    } } })), u;
  }]);
}, 451097, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(418755), n = e.i(792565);
  e.s(["f", 0, function(e2, i, a) {
    let o = (0, r.t)(), u = (0, r.g)(i), [l, s] = (0, n.j)(e2, false);
    return (0, t.useEffect)(() => {
      l && o(a);
    }, [o, a, l]), (0, t.useEffect)(() => {
      s(u);
    }, [s, u]), u;
  }]);
}, 246664, (e) => {
  "use strict";
  var t = e.i(982725), r = e.i(367792);
  let n = "gamma_help_intent";
  e.s(["K", 0, () => "true" === t.f.get(n), "c", 0, () => {
    t.f.set(n, "true", { domain: r.S.VISITOR_ID_COOKIE_DOMAIN, expires: 3, secure: true, sameSite: "lax" });
  }]);
}, 744720, (e) => {
  "use strict";
  var t = e.i(524473), r = e.i(325059);
  e.s(["f", 0, ({ direction: e2, leftIconOverride: n = t.eI, rightIconOverride: i = t.t6 }) => {
    let a = (0, r.i)();
    return "forward" === e2 ? a ? n : i : a ? i : n;
  }]);
}, 974727, 555940, 67640, 637849, (e) => {
  "use strict";
  var t = e.i(257654), r = e.i(191788), n = e.i(161385), i = e.i(820555), a = e.i(984898), o = e.i(84118), u = e.i(181287);
  let l = false, s = /* @__PURE__ */ new Set(), c = (e2) => {
    l !== e2 && (l = e2, s.forEach((e3) => e3()));
  }, d = (e2) => (s.add(e2), () => s.delete(e2)), f = () => l, m = () => false;
  e.s(["P", 0, c, "V", 0, () => (0, r.useSyncExternalStore)(d, f, m)], 555940);
  let p = false, v = /* @__PURE__ */ new Set(), g = (e2) => {
    p !== e2 && (p = e2, v.forEach((e3) => e3()));
  }, b = (e2) => (v.add(e2), () => v.delete(e2)), y = () => p, h = () => false;
  e.s(["w", 0, g, "N", 0, () => (0, r.useSyncExternalStore)(b, y, h)], 67640);
  let _ = false, $ = /* @__PURE__ */ new Set(), x = (e2) => {
    _ !== e2 && (_ = e2, $.forEach((e3) => e3()));
  }, O = (e2) => ($.add(e2), () => $.delete(e2)), w = () => _, k = () => false;
  e.s(["g", 0, x, "h", 0, () => (0, r.useSyncExternalStore)(O, w, k)], 637849);
  var I = e.i(498682);
  let j = new n.f();
  e.s(["S", 0, () => {
    (0, i.Q)() && (j.on("keyboard_inset", (e2) => {
      (0, o.K)(e2.height);
    }), j.on("iap_availability", (e2) => {
      (0, a.o)(e2.available);
    }), j.on("out_of_credits_handling", (e2) => {
      (0, u.C)(e2.available);
    }), j.on("share_panel_availability_handling", (e2) => {
      g(e2.available);
    }), j.on("share_link_availability", (e2) => {
      c(e2.available);
    }), j.on("voice_mode_availability", (e2) => {
      x(e2.available);
    }), window.addEventListener(t.MOBILE_TO_WEB_EVENT, (e2) => {
      let r2, { detail: n2 } = e2;
      if ("string" != typeof n2) return;
      try {
        r2 = JSON.parse(n2);
      } catch {
        return;
      }
      let { data: i2 } = t.MobileToWebMessageSchema.safeParse(r2);
      i2 && j.emit(i2.type, i2);
    }), (0, I.M)({ type: "iap_ready" }), (0, I.M)({ type: "bridge_ready" }));
  }, "O", 0, (e2, t2) => {
    let n2 = (0, r.useEffectEvent)(t2);
    (0, r.useEffect)(() => j.on(e2, (e3) => {
      n2(e3);
    }), [e2]);
  }], 974727);
}, 84118, (e) => {
  "use strict";
  var t = e.i(191788);
  let r = null, n = /* @__PURE__ */ new Set(), i = (e2) => (n.add(e2), () => n.delete(e2)), a = () => r, o = () => null;
  e.s(["K", 0, (e2) => {
    r !== e2 && (r = e2, n.forEach((e3) => e3()));
  }, "m", 0, () => (0, t.useSyncExternalStore)(i, a, o)]);
}, 181287, (e) => {
  "use strict";
  var t = e.i(191788);
  let r = false, n = /* @__PURE__ */ new Set(), i = (e2) => (n.add(e2), () => n.delete(e2)), a = () => r, o = () => false;
  e.s(["C", 0, (e2) => {
    r !== e2 && (r = e2, n.forEach((e3) => e3()));
  }, "y", 0, () => (0, t.useSyncExternalStore)(i, a, o)]);
}, 437940, 68694, (e) => {
  "use strict";
  var t = e.i(308822), r = e.i(977581), n = e.i(576826);
  function i(e2, t2, r2) {
    let { state: i2, view: a2 } = e2, o2 = i2.doc.firstChild;
    if (!o2 || "document" !== o2.type.name) return false;
    let u2 = (0, n.m)({ ...o2.attrs.docFlags, [t2]: r2 });
    return a2.dispatch(i2.tr.setNodeMarkup(0, void 0, { ...o2.attrs, docFlags: u2 })), true;
  }
  e.s(["f", 0, i], 68694);
  var a = e.i(854861), o = e.i(75524), u = e.i(353865);
  let l = "unwrapCardLayoutForCanvas";
  e.s(["m", 0, l, "D", 0, function(e2) {
    let n2 = e2.state.doc.firstChild?.attrs.docFlags;
    n2?.cardLayoutsEnabled && i(e2, "cardLayoutsEnabled", false);
    let s = e2.state.tr;
    (function(e3) {
      let n3 = e3.doc.firstChild;
      if (!n3 || "document" !== n3.type.name) return false;
      let i2 = [];
      for (let { node: l2, pos: s2 } of (e3.doc.descendants((e4, t2, r2) => !(0, u.U)(e4) || (r2 === n3 && i2.push({ node: e4, pos: t2 }), false)), i2.reverse())) {
        if (0 === (0, o.J)(l2).length) continue;
        let n4 = (0, r.K)(l2, a.E)[0]?.node, i3 = n4?.content ?? t.y.empty;
        0 !== i3.size && e3.replaceWith(s2 + 1, s2 + l2.nodeSize - 1, i3);
      }
      return !!e3.docChanged && (e3.setMeta(l, true), true);
    })(s) && e2.view.dispatch(s);
  }], 437940);
}, 24246, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(451097), n = e.i(731378);
  let i = "data-debug-grid-interactions", a = "gml-grid-interaction-debug-layer", o = { text: { label: "Text / caret", color: "rgb(56 189 248 / 0.22)", border: "rgb(14 165 233 / 0.8)" }, "cell-edge": { label: "Cell edge / reorder", color: "rgb(249 115 22 / 0.3)", border: "rgb(234 88 12 / 0.9)" }, resize: { label: "Resize seam", color: "rgb(168 85 247 / 0.32)", border: "rgb(147 51 234 / 0.9)" }, block: { label: "Block select / move", color: "rgb(34 197 94 / 0.25)", border: "rgb(22 163 74 / 0.85)" }, "grid-space": { label: "Grid / group space", color: "rgb(234 179 8 / 0.25)", border: "rgb(202 138 4 / 0.85)" }, selection: { label: "Selection territory", color: "rgb(244 63 94 / 0.2)", border: "rgb(225 29 72 / 0.8)" }, "card-padding": { label: "Card padding / select card", color: "rgb(20 184 166 / 0.25)", border: "rgb(13 148 136 / 0.85)" }, chrome: { label: "Chrome control", color: "rgb(100 116 139 / 0.3)", border: "rgb(71 85 105 / 0.9)" }, none: { label: "No grid action", color: "rgb(148 163 184 / 0.12)", border: "rgb(100 116 139 / 0.6)" } }, u = ["text", "cell-edge", "resize", "block", "grid-space", "selection", "card-padding", "chrome"], l = { text: "Text editing", "cell-edge": "Cell edge", resize: "Resize", block: "Block", "grid-space": "Grid space", selection: "Selection", "card-padding": "Card padding", chrome: "Control", none: "No grid action" }, s = () => document.body.hasAttribute(i);
  function c(e2) {
    let { surface: t2, click: r2, drag: n2 } = e2;
    return "chrome" === t2.kind ? "chrome" : "none" === t2.kind ? "none" : n2?.kind === "resize-seam" || n2?.kind === "resize-grid-edge" ? "resize" : "cell-edge" === t2.kind && (n2?.kind === "reorder-cell" || "move" === e2.cursor) ? "cell-edge" : "grid-space" === t2.kind ? "grid-space" : r2?.kind === "select-card" ? "card-padding" : r2?.kind === "native" && n2?.kind === "native" ? "text" : "block" === t2.kind ? "block" : r2?.kind === "select" ? "selection" : "none";
  }
  function d(e2, t2, r2) {
    if (!e2) return "None";
    switch (e2.kind) {
      case "native":
        if ("text" === r2) return "click" === t2 ? "Place caret" : "Select text";
        return "Browser default";
      case "select":
        return `Select ${e2.target.kind}`;
      case "resize-seam":
        return "horizontal" === e2.seam.axis ? "Resize columns" : "Resize rows";
      case "resize-grid-edge":
        return "Resize grid";
      case "reorder-cell":
        return "Reorder cell";
      case "move-grid":
        return "Move grid";
      case "marquee":
        return "Box select";
      case "select-card":
        return "Select card";
    }
  }
  let f = null, m = null, p = null;
  function v() {
    p && clearTimeout(p), p = null, m = null;
  }
  function g(e2, t2) {
    return e2?.canvasEl === t2.canvasEl && e2.cellEl === t2.cellEl && e2.stateKey === t2.stateKey && e2.scale === t2.scale && e2.rectKey === t2.rectKey && e2.pointerBucketX === t2.pointerBucketX && e2.pointerBucketY === t2.pointerBucketY;
  }
  function b(e2, t2, r2) {
    let n2 = document.createElement("div");
    return n2.style.position = "absolute", n2.style.left = `${t2.left}px`, n2.style.top = `${t2.top}px`, n2.style.width = `${Math.max(0, t2.width)}px`, n2.style.height = `${Math.max(0, t2.height)}px`, n2.style.pointerEvents = "none", Object.assign(n2.style, r2), e2.appendChild(n2), n2;
  }
  function y(e2, t2) {
    let r2 = e2.getBoundingClientRect(), n2 = t2.getBoundingClientRect(), i2 = Math.max(n2.left, r2.left), a2 = Math.min(n2.right, r2.right), o2 = Math.max(n2.top, r2.top), u2 = Math.min(n2.bottom, r2.bottom);
    return a2 <= i2 || u2 <= o2 ? null : { canvasRect: r2, left: i2, right: a2, top: o2, bottom: u2, rectKey: [i2, o2, a2, u2].map((e3) => e3.toFixed(2)).join(":") };
  }
  function h(e2, t2) {
    let { map: r2, scale: n2, canvasRect: i2, resolveAtPoint: a2 } = e2, u2 = null, l2 = t2.left, s2 = (e3) => {
      u2 && !(e3 <= l2) && (b(r2, { left: (l2 - i2.left) / n2, top: (t2.top - i2.top) / n2, width: (e3 - l2) / n2, height: (t2.bottom - t2.top) / n2 }, { background: o[u2].color }).dataset.gridInteractionRegion = u2);
    };
    for (let e3 = t2.left; e3 < t2.right; e3 += 8) {
      let r3 = a2(Math.min(e3 + 4, t2.right - 0.5), t2.sampleY), n3 = r3 ? c(r3) : "none";
      null == u2 ? (u2 = n3, l2 = e3) : n3 !== u2 && (s2(e3), u2 = n3, l2 = e3);
    }
    s2(t2.right);
  }
  function _(e2) {
    let t2 = document.getElementById(a);
    e2 && t2 && t2.parentElement !== e2 || (v(), t2?.remove(), f = null);
  }
  let $ = (0, n.L)({ showGridInteractionDebugOverlay: true });
  e.s(["c", 0, _, "v", 0, s, "A", 0, function(e2) {
    if (!s()) return void _();
    let { canvasEl: t2, cellEl: r2, scale: n2, clientX: i2, clientY: $2, verdict: x, stateKey: O } = e2;
    if (!r2.isConnected || n2 <= 0) return void _();
    let w = (function e3(t3) {
      let r3 = document.getElementById(a);
      r3 && r3.parentElement === t3 || (r3?.remove(), f = null, v(), (r3 = document.createElement("div")).id = a, r3.setAttribute("aria-hidden", "true"), r3.style.position = "absolute", r3.style.inset = "0", r3.style.pointerEvents = "none", r3.style.userSelect = "none", r3.style.zIndex = "10000", t3.appendChild(r3));
      let n3 = r3.querySelector("[data-grid-interaction-map]");
      n3 || ((n3 = document.createElement("div")).dataset.gridInteractionMap = "", n3.style.position = "absolute", n3.style.inset = "0", n3.style.pointerEvents = "none", r3.appendChild(n3));
      let i3 = r3.querySelector("[data-grid-interaction-marker]");
      i3 || ((i3 = document.createElement("div")).dataset.gridInteractionMarker = "", i3.style.position = "absolute", i3.style.borderRadius = "9999px", i3.style.background = "rgb(15 23 42 / 0.9)", i3.style.boxShadow = "0 0 0 2px rgb(255 255 255 / 0.95)", i3.style.pointerEvents = "none", r3.appendChild(i3));
      let o2 = r3.querySelector("[data-grid-interaction-hud]");
      if (!o2) {
        (o2 = document.createElement("div")).dataset.gridInteractionHud = "", o2.style.position = "absolute", o2.style.border = "1px solid rgb(148 163 184 / 0.55)", o2.style.borderRadius = "8px", o2.style.background = "rgb(15 23 42 / 0.94)", o2.style.color = "white", o2.style.width = "max-content", o2.style.pointerEvents = "none", o2.style.userSelect = "none", o2.style.boxShadow = "0 4px 16px rgb(15 23 42 / 0.25)";
        let e4 = document.createElement("div");
        e4.dataset.gridInteractionHudHeader = "", e4.style.display = "flex", e4.style.alignItems = "center";
        let t4 = document.createElement("span");
        t4.dataset.gridInteractionHudSwatch = "", t4.style.flex = "none", t4.style.borderRadius = "9999px";
        let n4 = document.createElement("strong");
        n4.dataset.gridInteractionHudTitle = "", e4.append(t4, n4);
        let i4 = document.createElement("div");
        for (let [e5, t5] of (i4.dataset.gridInteractionHudActions = "", i4.style.display = "grid", i4.style.gridTemplateColumns = "repeat(3, auto)", [["Click", "click"], ["Drag", "drag"], ["Cursor", "cursor"]])) {
          let r4 = document.createElement("div"), n5 = document.createElement("div");
          n5.textContent = e5, n5.style.color = "rgb(148 163 184)", n5.style.fontWeight = "700", n5.style.letterSpacing = "0.08em", n5.style.textTransform = "uppercase";
          let a3 = document.createElement("div");
          a3.dataset[`gridInteractionHud${t5[0].toUpperCase()}${t5.slice(1)}`] = "", a3.style.fontWeight = "700", r4.append(n5, a3), i4.appendChild(r4);
        }
        let a2 = document.createElement("div");
        a2.dataset.gridInteractionHudReason = "", a2.style.color = "rgb(226 232 240)";
        let u2 = document.createElement("div");
        u2.dataset.gridInteractionHudDetails = "", u2.style.color = "rgb(148 163 184)", u2.style.fontFamily = "monospace", o2.append(e4, i4, a2, u2), r3.appendChild(o2);
      }
      return o2.querySelector("[data-grid-interaction-hud-title]") ? { layer: r3, map: n3, hud: { root: o2, header: o2.querySelector("[data-grid-interaction-hud-header]"), swatch: o2.querySelector("[data-grid-interaction-hud-swatch]"), title: o2.querySelector("[data-grid-interaction-hud-title]"), actions: o2.querySelector("[data-grid-interaction-hud-actions]"), captions: Array.from(o2.querySelectorAll("[data-grid-interaction-hud-actions] > div > div:first-child")), click: o2.querySelector("[data-grid-interaction-hud-click]"), drag: o2.querySelector("[data-grid-interaction-hud-drag]"), cursor: o2.querySelector("[data-grid-interaction-hud-cursor]"), reason: o2.querySelector("[data-grid-interaction-hud-reason]"), details: o2.querySelector("[data-grid-interaction-hud-details]") }, marker: i3 } : (o2.remove(), e3(t3));
    })(t2), k = y(t2, r2);
    if (!k) return void _();
    let { canvasRect: I, left: j, top: P } = k, S = { canvasEl: t2, cellEl: r2, stateKey: O, scale: n2, rectKey: k.rectKey, pointerBucketX: Math.floor((i2 - j) / 8), pointerBucketY: Math.floor(($2 - P) / 8) }, z = (e3) => (e3 - I.left) / n2, Z = (e3) => (e3 - I.top) / n2;
    g(f, S) ? v() : g(m, S) || (v(), f && f.cellEl === r2 || (w.map.textContent = ""), m = S, p = setTimeout(() => {
      p = null;
      let n3 = m;
      if (m = null, !n3 || !s() || !r2.isConnected || w.layer.parentElement !== t2 || document.getElementById(a) !== w.layer) return;
      let i3 = y(t2, r2);
      i3 && i3.rectKey === n3.rectKey && (!(function(e3, t3, r3) {
        let { scale: n4, clientX: i4, clientY: a2, resolveAtPoint: l2 } = e3, { canvasRect: s2, left: d2, right: f2, top: m2, bottom: p2 } = r3, v2 = (e4) => (e4 - s2.left) / n4, g2 = (e4) => (e4 - s2.top) / n4, y2 = { map: t3.map, scale: n4, canvasRect: s2, resolveAtPoint: l2 }, _2 = Math.min(Math.max(i4, d2), f2 - 0.5), $3 = Math.min(Math.max(a2, m2), p2 - 0.5), x2 = Math.max(d2, _2 - 60), O2 = Math.min(f2, _2 + 60), w2 = Math.max(m2, $3 - 60), k2 = Math.min(p2, $3 + 60);
        t3.map.textContent = "", h(y2, { left: d2, right: f2, top: Math.max(m2, $3 - 2), bottom: Math.min(p2, $3 + 2), sampleY: $3 }), (function(e4, t4) {
          let { map: r4, scale: n5, canvasRect: i5, resolveAtPoint: a3 } = e4, u2 = null, l3 = t4.top, s3 = (e5) => {
            u2 && !(e5 <= l3) && (b(r4, { left: (t4.left - i5.left) / n5, top: (l3 - i5.top) / n5, width: (t4.right - t4.left) / n5, height: (e5 - l3) / n5 }, { background: o[u2].color }).dataset.gridInteractionRegion = u2);
          };
          for (let e5 = t4.top; e5 < t4.bottom; e5 += 8) {
            let r5 = Math.min(e5 + 4, t4.bottom - 0.5), n6 = a3(t4.sampleX, r5), i6 = n6 ? c(n6) : "none";
            null == u2 ? (u2 = i6, l3 = e5) : i6 !== u2 && (s3(e5), u2 = i6, l3 = e5);
          }
          s3(t4.bottom);
        })(y2, { left: Math.max(d2, _2 - 2), right: Math.min(f2, _2 + 2), top: m2, bottom: p2, sampleX: _2 });
        for (let e4 = w2; e4 < k2; e4 += 8) h(y2, { left: x2, right: O2, top: e4, bottom: Math.min(e4 + 8, k2), sampleY: Math.min(e4 + 4, k2 - 0.5) });
        b(t3.map, { left: v2(d2), top: g2(m2), width: (f2 - d2) / n4, height: (p2 - m2) / n4 }, { outline: `${1 / n4}px solid rgb(15 23 42 / 0.85)`, outlineOffset: `${-1 / n4}px` }), b(t3.map, { left: v2(x2), top: g2(w2), width: (O2 - x2) / n4, height: (k2 - w2) / n4 }, { outline: `${1 / n4}px dashed rgb(15 23 42 / 0.75)`, outlineOffset: `${-1 / n4}px` }), (function(e4, t4, r4, n5) {
          let i5 = document.createElement("div");
          i5.dataset.gridInteractionLegend = "", i5.style.position = "absolute", i5.style.left = `${t4}px`, i5.style.top = `${r4}px`, i5.style.display = "grid", i5.style.gridTemplateColumns = "auto auto", i5.style.gap = `${2 / n5}px ${6 / n5}px`, i5.style.padding = `${4 / n5}px`, i5.style.borderRadius = `${4 / n5}px`, i5.style.background = "rgb(255 255 255 / 0.9)", i5.style.color = "rgb(15 23 42)", i5.style.font = `600 ${9 / n5}px/${12 / n5}px monospace`, i5.style.boxShadow = "0 1px 5px rgb(15 23 42 / 0.2)";
          let a3 = document.createElement("span");
          for (let e5 of (a3.textContent = "Lens + crosshairs", a3.style.gridColumn = "1 / -1", a3.style.fontWeight = "800", i5.appendChild(a3), u)) {
            let t5 = o[e5], r5 = document.createElement("span");
            r5.style.width = `${8 / n5}px`, r5.style.height = `${8 / n5}px`, r5.style.alignSelf = "center", r5.style.background = t5.color, r5.style.border = `${1 / n5}px solid ${t5.border}`;
            let a4 = document.createElement("span");
            a4.textContent = t5.label, i5.append(r5, a4);
          }
          e4.appendChild(i5);
        })(t3.map, v2(d2) + 4 / n4, g2(m2) + 4 / n4, n4);
      })(e2, w, i3), f = n3);
    }, 80));
    let D = 7 / n2;
    w.marker.style.left = `${z(i2) - D / 2}px`, w.marker.style.top = `${Z($2) - D / 2}px`, w.marker.style.width = `${D}px`, w.marker.style.height = `${D}px`;
    let N = c(x), U = o[N], A = x.surface.reason;
    for (let e3 of (w.hud.title.textContent = l[N], w.hud.click.textContent = d(x.click, "click", N), w.hud.drag.textContent = d(x.drag, "drag", N), w.hud.cursor.textContent = (function(e4) {
      switch (e4) {
        case "text":
          return "I-beam";
        case "default":
          return "Arrow";
        case "move":
          return "Move";
        case "col-resize":
          return "Column resize";
        case "row-resize":
          return "Row resize";
        case null:
          return "Default";
      }
    })(x.cursor), w.hud.reason.textContent = `Rule: ${A.charAt(0).toUpperCase() + A.slice(1)}`, w.hud.details.textContent = (function(e4) {
      let { surface: t3 } = e4, r3 = [`Surface: ${t3.kind}`];
      return t3.cell && r3.push(`Cell: ${t3.cell.pos}\u2013${t3.cell.end}`), t3.target && (!t3.cell || t3.target.kind !== t3.cell.kind || t3.target.pos !== t3.cell.pos || t3.target.end !== t3.cell.end) && r3.push(`Target: ${t3.target.kind} ${t3.target.pos}\u2013${t3.target.end}`), t3.seam && r3.push(`Seam: ${t3.seam.gridPath.join(".") || "root"} #${t3.seam.boundaryIndex}`), r3.join(" \xB7 ");
    })(x), w.hud.swatch.style.width = `${9 / n2}px`, w.hud.swatch.style.height = `${9 / n2}px`, w.hud.swatch.style.background = U.color, w.hud.swatch.style.border = `${1 / n2}px solid ${U.border}`, w.hud.root.style.padding = `${8 / n2}px ${10 / n2}px`, w.hud.root.style.font = `500 ${11 / n2}px/${15 / n2}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`, w.hud.root.style.maxWidth = `${440 / n2}px`, w.hud.header.style.gap = `${6 / n2}px`, w.hud.title.style.fontSize = `${13 / n2}px`, w.hud.actions.style.gap = `${18 / n2}px`, w.hud.actions.style.marginTop = `${7 / n2}px`, w.hud.captions)) e3.style.fontSize = `${8 / n2}px`, e3.style.lineHeight = `${11 / n2}px`;
    w.hud.reason.style.marginTop = `${7 / n2}px`, w.hud.details.style.marginTop = `${3 / n2}px`, w.hud.details.style.fontSize = `${9 / n2}px`, w.hud.details.style.lineHeight = `${12 / n2}px`;
    let M = z(i2) + 12 / n2, T = Z($2) + 12 / n2;
    w.hud.root.style.left = `${M}px`, w.hud.root.style.top = `${T}px`;
    let E = I.width / n2, C = I.height / n2, L = Math.min(M, Math.max(0, E - w.hud.root.offsetWidth - 4 / n2)), V = Math.min(T, Math.max(0, C - w.hud.root.offsetHeight - 4 / n2));
    w.hud.root.style.left = `${L}px`, w.hud.root.style.top = `${V}px`;
  }, "U", 0, function() {
    let e2 = (0, r.f)("showGridInteractionDebugOverlay", n.O, $);
    (0, t.useEffect)(() => {
      if (!e2) {
        document.body.removeAttribute(i), _();
        return;
      }
      return document.body.setAttribute(i, ""), () => {
        document.body.removeAttribute(i), _();
      };
    }, [e2]);
  }]);
}, 598999, (e) => {
  "use strict";
  var t = e.i(451097), r = e.i(731378), n = e.i(418755);
  let i = (0, r.M)({ showLayoutScores: true });
  e.s(["F", 0, () => {
    (0, t.f)("showLayoutScores", r.H, i);
  }, "u", 0, () => (0, n.g)(r.H)]);
}, 783212, 805791, 238206, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(451097), n = e.i(731378), i = e.i(304961), a = e.i(75524), o = e.i(304521);
  let u = [{ side: "top", prefix: "border-top" }, { side: "right", prefix: "border-right" }, { side: "bottom", prefix: "border-bottom" }, { side: "left", prefix: "border-left" }], l = (e2) => e2 instanceof HTMLElement ? e2.matches(".gml-grid-cell-frame") ? e2 : e2.matches(".gml-grid-cell") ? e2.parentElement?.matches(".gml-grid-cell-frame") ? e2.parentElement : null : e2.querySelector(".gml-grid-cell-frame") : null, s = (e2) => {
    if (!(e2 instanceof HTMLElement)) return null;
    if (e2.matches(".gml-grid-cell")) return e2;
    let t2 = l(e2);
    return t2?.querySelector(":scope > .gml-grid-cell") ?? e2.querySelector(".gml-grid-cell");
  };
  e.s(["M", 0, l, "K", 0, s, "r", 0, (e2) => {
    var t2;
    let r2 = getComputedStyle(e2), n2 = [];
    for (let { side: e3, prefix: t3 } of u) {
      let i3 = r2.getPropertyValue(`${t3.replace(/([A-Z])/g, "-$1").toLowerCase()}-style`);
      if ("solid" !== i3 && "dashed" !== i3) continue;
      let a3 = parseFloat(r2.getPropertyValue(`${t3.replace(/([A-Z])/g, "-$1").toLowerCase()}-width`));
      if (!a3) continue;
      let u2 = (0, o.default)(r2.getPropertyValue(`${t3.replace(/([A-Z])/g, "-$1").toLowerCase()}-color`));
      u2.isValid() && 0 !== u2.getAlpha() && n2.push({ side: e3, borderStyle: i3, color: u2.toHexString(), width: a3 });
    }
    if (0 === n2.length) return null;
    let i2 = n2[0], a2 = 4 === n2.length ? "all" : 1 === n2.length ? i2.side : "all";
    return { style: i2.borderStyle, color: i2.color, sides: a2, width: (t2 = i2.width) < 1.5 ? "sm" : t2 < 3 ? "md" : "lg" };
  }], 805791);
  var c = e.i(176636);
  let d = (e2) => "gridItemLabel" !== e2.type.name && "cardNotes" !== e2.type.name && !e2.type.spec.group?.split(" ").includes("positionedBox"), f = (e2) => "image" === e2.type.name && !!(e2.attrs.fill || e2.attrs.background), m = (e2, t2, r2) => {
    let n2;
    try {
      n2 = e2.state.doc.resolve(t2);
    } catch {
      return [];
    }
    let i2 = n2.parent, a2 = [], o2 = n2.before(n2.depth) + 1;
    return i2.forEach((e3) => {
      let t3 = o2;
      o2 += e3.nodeSize, t3 === r2 || !d(e3) || f(e3) || a2.push({ pos: t3, nodeSize: e3.nodeSize });
    }), a2;
  }, p = (e2) => {
    let t2 = (0, i.M)(e2);
    if (!t2) return null;
    let r2 = (0, i.f)(e2, t2.widthPx);
    return (e3) => (0, i.O)(e3, r2);
  }, v = (e2, t2) => {
    let r2 = p(e2);
    if (!r2) return null;
    let n2 = e2.getBoundingClientRect(), i2 = t2.getBoundingClientRect();
    return 0 === i2.width && 0 === i2.height ? null : { topVB: r2(i2.top - n2.top), bottomVB: r2(i2.bottom - n2.top), rightVB: r2(i2.right - n2.left) };
  }, g = (e2, t2, r2, n2) => {
    let i2 = false;
    return e2.descendants((e3, a2) => {
      if (i2) return false;
      let o2 = t2 + 1 + a2;
      return (!(o2 >= r2) || !(o2 + e3.nodeSize <= n2)) && (e3.isTextblock ? (e3.content.size > 0 && (i2 = true), false) : "gallery" !== e3.type.name && (!e3.isLeaf || "spacer" === e3.type.name) || (i2 = true, false));
    }), i2;
  }, b = (e2, t2) => {
    let r2, n2 = e2.nodeAt(t2);
    if (!n2) return null;
    try {
      r2 = e2.resolve(t2);
    } catch {
      return null;
    }
    for (let e3 = 1; e3 <= r2.depth; e3++) {
      let i2 = r2.node(e3);
      if ("grid" !== i2.type.name) continue;
      let a2 = r2.before(e3);
      if (!g(i2, a2, t2, t2 + n2.nodeSize)) return { from: a2, to: a2 + i2.nodeSize };
    }
    return null;
  }, y = (e2, t2, r2, n2) => {
    let i2 = p(t2);
    if (!i2) return [];
    let a2 = t2.getBoundingClientRect(), o2 = e2.state.doc.nodeAt(n2), u2 = null != o2 ? n2 + o2.nodeSize : n2, l2 = [];
    for (let { pos: t3, nodeSize: s2 } of m(e2, r2, n2)) {
      let r3 = e2.nodeDOM(t3);
      if (!(r3 instanceof HTMLElement)) continue;
      let c2 = r3.getBoundingClientRect();
      if (0 === c2.width && 0 === c2.height) continue;
      let d2 = e2.state.doc.nodeAt(t3);
      l2.push({ pos: t3, nodeSize: s2, topVB: i2(c2.top - a2.top), bottomVB: i2(c2.bottom - a2.top), leftVB: i2(c2.left - a2.left), rightVB: i2(c2.right - a2.left), midVB: i2((c2.top + c2.bottom) / 2 - a2.top), spacer: d2?.type.name === "spacer", emptiedByDrag: null != d2 && null != o2 && t3 < n2 && u2 <= t3 + s2 && !g(d2, t3, n2, u2) });
    }
    return l2;
  }, h = (e2, t2) => e2 ? { ...e2, cell: t2.cell, nested: t2.nested, backdrop: t2.backdrop } : null, _ = (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      f(e3) && (t2 = true);
    }), t2;
  }, $ = (e2, t2, r2, n2) => {
    let i2 = e2.filter((e3) => !e3.emptiedByDrag), a2 = r2?.cell && null != r2.rightVB ? r2.rightVB : null;
    if (0 === i2.length) return r2 ? null == n2 ? r2.backdrop ? [{ minLeftVB: -1 / 0, maxLeftVB: (r2.rightVB ?? 1 / 0) + ("flow" === t2 ? 75 : 33), topVB: r2.topVB - 38, bottomVB: r2.bottomVB + 38 }] : [] : [{ minLeftVB: -1 / 0, maxLeftVB: (r2.nested ? 1 / 0 : null != a2 && 0 === e2.length ? Math.max(n2, a2) : n2) + ("flow" === t2 ? 75 : 33), topVB: r2.topVB - 38, bottomVB: r2.bottomVB + 38 }] : [];
    let o2 = Math.min(...i2.map((e3) => e3.leftVB)), u2 = i2.filter((e3) => !e3.spacer), l2 = u2.length ? Math.max(...u2.map((e3) => e3.rightVB)) : o2, s2 = Math.min(...i2.map((e3) => e3.topVB)), c2 = Math.max(...i2.map((e3) => e3.bottomVB)), d2 = "flow" === t2 ? 75 : 33, f2 = { minLeftVB: -1 / 0, maxLeftVB: (null != a2 ? Math.max(l2, a2) : l2) + d2, topVB: s2 - 38, bottomVB: c2 + 38 };
    return r2 ? r2.cell ? [{ ...f2, topVB: r2.topVB - 38, bottomVB: r2.bottomVB + 38 }] : [{ minLeftVB: -1 / 0, maxLeftVB: o2 + d2, topVB: r2.topVB - 38, bottomVB: r2.bottomVB + 38 }, f2] : [{ ...f2, minLeftVB: o2 - d2, maxLeftVB: o2 + d2 }];
  };
  e.s(["V", 0, 25, "a", 0, (e2, t2, r2, n2, i2, a2, o2, u2) => {
    let l2 = "flow" === n2, s2 = o2 ?? r2, c2 = a2?.cell && null != o2 ? [r2, o2] : [r2];
    if ($(e2, n2, a2, u2).some((e3) => t2 > e3.minLeftVB && t2 < e3.maxLeftVB && c2.some((t3) => t3 > e3.topVB && t3 < e3.bottomVB))) {
      let t3 = e2.length;
      for (let r3 = 0; r3 < e2.length; r3++) if (s2 < (l2 ? e2[r3].midVB + (i2 <= r3 ? 17 : -17) : e2[r3].midVB)) {
        t3 = r3;
        break;
      }
      return { intent: "flow", index: t3 };
    }
    return { intent: "free", index: i2 };
  }, "k", 0, b, "F", 0, $, "G", 0, m, "j", 0, (e2, t2, r2, n2) => {
    let i2 = m(e2, t2, r2);
    if (0 === i2.length) {
      let r3 = e2.state.doc.resolve(t2), n3 = r3.before(r3.depth) + 1;
      for (let e3 = 0; e3 < r3.parent.childCount; e3++) {
        let t3 = r3.parent.child(e3);
        if ("gridItemLabel" !== t3.type.name && !f(t3)) break;
        n3 += t3.nodeSize;
      }
      return n3;
    }
    if (n2 >= i2.length) {
      let e3 = i2[i2.length - 1];
      return e3.pos + e3.nodeSize;
    }
    return i2[Math.max(0, n2)].pos;
  }, "l", 0, f, "b", 0, d, "c", 0, (e2, t2, r2, n2, o2) => {
    let u2 = [], l2 = e2.state.doc.nodeAt(r2);
    if (!l2) return u2;
    let c2 = b(e2.state.doc, o2), d2 = (0, a.L)(l2), f2 = t2.getBoundingClientRect();
    if (!d2) {
      let r3 = t2.querySelector(".gml-card__body") ?? t2;
      u2.push({ railPos: n2, el: null, sibs: y(e2, t2, n2, o2), extent: h(v(t2, r3), { cell: false, nested: false, backdrop: _(l2) }), contentLeftVB: null });
    }
    return l2.descendants((n3, a2, l3) => {
      if (n3.type.spec.group?.split(" ").includes("positionedBox")) return false;
      if ("gridItem" !== n3.type.name) return true;
      let m2 = r2 + 1 + a2;
      if (null != c2 && m2 > c2.from && m2 < c2.to) return true;
      let p2 = e2.nodeDOM(m2);
      if (!(p2 instanceof HTMLElement)) return true;
      let g2 = s(p2);
      if (!g2) return true;
      let b2 = p2.getBoundingClientRect();
      return u2.push({ railPos: m2 + 1, el: p2, frozenRect: { left: b2.left - f2.left, top: b2.top - f2.top, right: b2.right - f2.left, bottom: b2.bottom - f2.top }, sibs: y(e2, t2, m2 + 1, o2), extent: h(v(t2, p2), { cell: true, nested: l3 !== d2?.node, backdrop: _(n3) }), contentLeftVB: ((e3, t3) => {
        let r3 = (0, i.M)(e3);
        if (!r3) return null;
        let n4 = e3.getBoundingClientRect(), a3 = (0, i.f)(e3, r3.widthPx), o3 = t3.getBoundingClientRect();
        if (0 === o3.width && 0 === o3.height) return null;
        let u3 = getComputedStyle(t3), l4 = (parseFloat(u3.borderLeftWidth) || 0) + (parseFloat(u3.paddingLeft) || 0);
        return (0, i.O)(o3.left - n4.left, a3) + (0, i.L)(l4);
      })(t2, g2) }), true;
    }), u2;
  }, "W", 0, y, "E", 0, (e2, t2, r2, n2) => {
    let i2 = e2.filter((e3) => e3.topVB > t2);
    if (0 === i2.length) return e2;
    let a2 = n2 ?? Math.min(...i2.map((e3) => e3.topVB)) - t2;
    if (a2 <= 0) return e2;
    let o2 = e2.filter(r2), u2 = o2.length > 0 ? a2 / o2.length : 0, l2 = /* @__PURE__ */ new Map(), s2 = 0;
    for (let n3 of [...e2].sort((e3, t3) => e3.topVB - t3.topVB)) l2.set(n3.pos, s2 - (n3.topVB > t2 ? a2 : 0)), r2(n3) && (s2 += u2);
    return e2.map((e3) => {
      let t3 = l2.get(e3.pos) ?? 0, n3 = e3.topVB + t3, i3 = e3.bottomVB + t3 + (r2(e3) ? u2 : 0);
      return { ...e3, topVB: n3, bottomVB: i3, midVB: (n3 + i3) / 2 };
    });
  }, "q", 0, (e2, t2, r2) => {
    let n2, i2;
    try {
      n2 = e2.state.doc.resolve(t2), i2 = e2.state.doc.resolve(r2);
    } catch {
      return null;
    }
    if ("gridItem" !== n2.parent.type.name || n2.before(n2.depth) === i2.before(i2.depth)) return null;
    let a2 = m(e2, t2, r2);
    if (0 === a2.length) return null;
    for (let t3 = 0; t3 < a2.length; t3++) {
      let r3 = e2.state.doc.nodeAt(a2[t3].pos);
      if (!r3 || !(0, c.F)(r3)) return null;
      let n3 = a2[t3 - 1];
      if (n3 && n3.pos + n3.nodeSize !== a2[t3].pos) return null;
    }
    let o2 = a2[a2.length - 1];
    return { from: a2[0].pos, to: o2.pos + o2.nodeSize };
  }, "n", 0, (e2, t2, r2, n2) => {
    let i2 = null, a2 = 1 / 0, o2 = null, u2 = null, l2 = 1 / 0;
    for (let s2 of e2) {
      if (!s2.el) {
        o2 = s2;
        continue;
      }
      let e3 = [s2.el.getBoundingClientRect()];
      if (s2.frozenRect && n2) {
        let t3 = s2.frozenRect;
        e3.push({ left: t3.left + n2.left, top: t3.top + n2.top, right: t3.right + n2.left, bottom: t3.bottom + n2.top });
      }
      for (let n3 of e3) {
        if (r2 < n3.top || r2 > n3.bottom) continue;
        if (t2 >= n3.left && t2 <= n3.right) {
          let e5 = (n3.right - n3.left) * (n3.bottom - n3.top);
          e5 < a2 && (a2 = e5, i2 = s2);
          continue;
        }
        let e4 = Math.max(n3.left - t2, t2 - n3.right);
        e4 > 0 && e4 <= 25 && e4 < l2 && (l2 = e4, u2 = s2);
      }
    }
    return i2?.el && u2?.el && i2.el.contains(u2.el) ? u2 : i2 ?? u2 ?? o2;
  }], 238206);
  let x = "data-debug-drop-zones", O = "gml-drop-zone-debug-layer", w = (e2, t2) => {
    let r2 = e2;
    for (let e3 of t2) {
      let t3 = [];
      for (let n2 of r2) {
        let r3 = Math.max(n2.left, e3.left), i2 = Math.max(n2.top, e3.top), a2 = Math.min(n2.right, e3.right), o2 = Math.min(n2.bottom, e3.bottom);
        if (a2 <= r3 || o2 <= i2) {
          t3.push(n2);
          continue;
        }
        n2.top < i2 && t3.push({ ...n2, bottom: i2 }), o2 < n2.bottom && t3.push({ ...n2, top: o2 }), n2.left < r3 && t3.push({ left: n2.left, right: r3, top: i2, bottom: o2 }), a2 < n2.right && t3.push({ left: a2, right: n2.right, top: i2, bottom: o2 });
      }
      r2 = t3;
    }
    return r2;
  }, k = (e2, t2, r2, n2, i2, a2) => {
    let o2 = document.createElement("div");
    return o2.style.position = "absolute", o2.style.left = `${t2}px`, o2.style.top = `${r2}px`, o2.style.width = `${Math.max(0, n2)}px`, o2.style.height = `${Math.max(0, i2)}px`, o2.style.pointerEvents = "none", Object.assign(o2.style, a2), e2.appendChild(o2), o2;
  }, I = (e2, t2, r2, n2, i2) => {
    let a2 = document.createElement("div");
    a2.textContent = n2, a2.style.position = "absolute", a2.style.left = `${t2}px`, a2.style.top = `${r2}px`, a2.style.padding = "1px 4px", a2.style.borderRadius = "0 0 4px 0", a2.style.background = i2, a2.style.color = "#fff", a2.style.font = "700 9px/1.4 monospace", a2.style.whiteSpace = "nowrap", a2.style.pointerEvents = "none", a2.style.userSelect = "none", e2.appendChild(a2);
  }, j = () => {
    document.getElementById(O)?.remove();
  }, P = (0, n.F)({ showDropZoneDebugOverlay: true });
  e.s(["X", 0, j, "f", 0, () => document.body.hasAttribute(x), "B", 0, (e2) => {
    let { canvasEl: t2, rails: r2, chosenRailPos: n2, intent: a2, index: o2, grabDX: u2, grabDY: l2, ghostHeightPt: s2 } = e2, c2 = (0, i.M)(t2);
    if (!c2) return;
    let d2 = t2.getBoundingClientRect(), f2 = d2.width / c2.widthPx;
    if (!f2) return;
    let m2 = document.getElementById(O);
    m2 && m2.parentElement === t2 || (m2?.remove(), (m2 = document.createElement("div")).id = O, m2.style.position = "absolute", m2.style.inset = "0", m2.style.pointerEvents = "none", m2.style.zIndex = "9999", t2.appendChild(m2)), m2.textContent = "";
    let p2 = (e3) => (e3 - d2.left) / f2, v2 = (e3) => (e3 - d2.top) / f2, g2 = 25 / f2;
    for (let e3 of r2) {
      if (!e3.extent) continue;
      let t3 = e3.el?.getBoundingClientRect() ?? null, c3 = t3 ? p2(t3.left) : 0, b2 = t3 ? p2(t3.right) : d2.width / f2, y2 = t3 ? v2(t3.top) : (0, i.S)(e3.extent.topVB), h2 = t3 ? v2(t3.bottom) : (0, i.S)(e3.extent.bottomVB), _2 = e3.railPos === n2;
      if (k(m2, c3, y2, b2 - c3, h2 - y2, { outline: "1px dashed rgb(148 163 184 / 0.9)", outlineOffset: "-1px" }), t3) {
        let e4 = { background: "rgb(245 158 11 / 0.18)", outline: "1px dashed rgb(245 158 11 / 0.7)", outlineOffset: "-1px" };
        k(m2, c3 - g2, y2, g2, h2 - y2, e4), k(m2, b2, y2, g2, h2 - y2, e4);
      }
      let x2 = $(e3.sibs, a2, e3.extent, e3.contentLeftVB);
      if (0 === x2.length) {
        I(m2, c3, y2, `rail ${e3.railPos} \xB7 empty`, "rgb(148 163 184 / 0.95)");
        continue;
      }
      let O2 = (0, i.S)(s2 / 2), j2 = (e4) => u2 / f2 + (0, i.S)(e4), P2 = (e4) => l2 / f2 + (0, i.S)(e4) - O2, S = c3 - g2, z = r2.filter((t4) => t4 !== e3 && t4.el && (!e3.el || e3.el.contains(t4.el))).map((e4) => {
        let t4 = e4.el.getBoundingClientRect();
        return { left: p2(t4.left) - g2, top: v2(t4.top), right: p2(t4.right), bottom: v2(t4.bottom) };
      });
      for (let e4 of x2) {
        let t4 = Math.max(S, j2(e4.minLeftVB)), r3 = Math.max(y2, P2(e4.topVB)), n3 = Math.min(b2, j2(e4.maxLeftVB)), i2 = Math.min(h2, P2(e4.bottomVB));
        if (!(n3 <= t4) && !(i2 <= r3)) for (let e5 of w([{ left: t4, top: r3, right: n3, bottom: i2 }], z)) k(m2, e5.left, e5.top, e5.right - e5.left, e5.bottom - e5.top, { background: _2 ? "rgb(34 197 94 / 0.28)" : "rgb(34 197 94 / 0.12)", outline: `1px solid rgb(34 197 94 / ${_2 ? 0.95 : 0.5})`, outlineOffset: "-1px" });
      }
      I(m2, c3, y2, _2 ? `rail ${e3.railPos} \xB7 ${a2} \xB7 slot ${o2}` : `rail ${e3.railPos}`, _2 ? "rgb(34 197 94 / 0.95)" : "rgb(148 163 184 / 0.95)");
    }
  }, "m", 0, function() {
    let e2 = (0, r.f)("showDropZoneDebugOverlay", n.N, P);
    (0, t.useEffect)(() => {
      if (!e2) {
        document.body.removeAttribute(x), j();
        return;
      }
      return document.body.setAttribute(x, ""), () => {
        document.body.removeAttribute(x), j();
      };
    }, [e2]);
  }], 783212);
}, 257654, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.MobileToWebMessageSchema = r.WebToMobileMessageSchema = r.MOBILE_TO_WEB_EVENT = void 0;
  var n = e.r(434202);
  Object.defineProperty(r, "MOBILE_TO_WEB_EVENT", { enumerable: true, get: function() {
    return n.MOBILE_TO_WEB_EVENT;
  } }), Object.defineProperty(r, "WebToMobileMessageSchema", { enumerable: true, get: function() {
    return n.WebToMobileMessageSchema;
  } }), Object.defineProperty(r, "MobileToWebMessageSchema", { enumerable: true, get: function() {
    return n.MobileToWebMessageSchema;
  } });
}, 434202, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", { value: true }), r.MobileToWebMessageSchema = r.MOBILE_TO_WEB_EVENT = r.WebToMobileMessageSchema = void 0;
  let n = e.r(628513);
  r.WebToMobileMessageSchema = n.z.discriminatedUnion("type", [n.z.object({ type: n.z.literal("presenter_session"), sessionId: n.z.string().nullable(), docId: n.z.string().optional() }), n.z.object({ type: n.z.literal("page_title_change"), title: n.z.string(), pageId: n.z.string() }), n.z.object({ type: n.z.literal("export_download"), url: n.z.string(), action: n.z.enum(["share", "save"]) }), n.z.object({ type: n.z.literal("doc_password_unlocked"), fileId: n.z.string(), pageIds: n.z.array(n.z.string()), password: n.z.string() }), n.z.object({ type: n.z.literal("analytics_track"), eventName: n.z.string(), properties: n.z.record(n.z.string(), n.z.unknown()).optional() }), n.z.object({ type: n.z.literal("analytics_page"), name: n.z.string(), properties: n.z.record(n.z.string(), n.z.unknown()).optional() }), n.z.object({ type: n.z.literal("log"), message: n.z.string() }), n.z.object({ type: n.z.literal("dictation_ready") }), n.z.object({ type: n.z.literal("dictation_start"), text: n.z.string(), surface: n.z.string(), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("dictation_stop"), via: n.z.string(), isSubmit: n.z.boolean(), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("dictation_cancel"), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("agent_session_created"), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("agent_session_opened"), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("voice_mode_start") }), n.z.object({ type: n.z.literal("agent_open_sidebar") }), n.z.object({ type: n.z.literal("onboarding_finish") }), n.z.object({ type: n.z.literal("doc_surface"), surface: n.z.enum(["harness", "editor"]), docId: n.z.string() }), n.z.object({ type: n.z.literal("share_panel_availability"), fileId: n.z.string(), canOpen: n.z.boolean() }), n.z.object({ type: n.z.literal("iap_ready") }), n.z.object({ type: n.z.literal("bridge_ready") }), n.z.object({ type: n.z.literal("out_of_credits") }), n.z.object({ type: n.z.literal("share_link"), url: n.z.string(), title: n.z.string().nullish(), text: n.z.string().nullish() })]), r.MOBILE_TO_WEB_EVENT = "gamma:mobile-to-web", r.MobileToWebMessageSchema = n.z.discriminatedUnion("type", [n.z.object({ type: n.z.literal("dictation_availability"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("dictation_state"), state: n.z.enum(["listening", "idle"]), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("dictation_text_change"), text: n.z.string(), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("dictation_volume"), value: n.z.number(), sessionId: n.z.string() }), n.z.object({ type: n.z.literal("iap_availability"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("share_panel_availability_handling"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("out_of_credits_handling"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("share_link_availability"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("voice_mode_availability"), available: n.z.boolean() }), n.z.object({ type: n.z.literal("keyboard_inset"), height: n.z.number() })]);
}]);
