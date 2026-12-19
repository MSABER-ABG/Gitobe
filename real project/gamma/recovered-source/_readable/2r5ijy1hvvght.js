;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "e0d5b9f1-f294-fd89-84d6-dccea74b0922");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 823941, (e, t, n) => {
  var r = "function" == typeof Float32Array;
  function i(e2, t2, n2) {
    return (((1 - 3 * n2 + 3 * t2) * e2 + (3 * n2 - 6 * t2)) * e2 + 3 * t2) * e2;
  }
  function o(e2, t2, n2) {
    return 3 * (1 - 3 * n2 + 3 * t2) * e2 * e2 + 2 * (3 * n2 - 6 * t2) * e2 + 3 * t2;
  }
  function s(e2) {
    return e2;
  }
  t.exports = function(e2, t2, n2, a) {
    if (!(0 <= e2 && e2 <= 1 && 0 <= n2 && n2 <= 1)) throw Error("bezier x values must be in [0, 1] range");
    if (e2 === t2 && n2 === a) return s;
    for (var l = r ? new Float32Array(11) : Array(11), c = 0; c < 11; ++c) l[c] = i(0.1 * c, e2, n2);
    return function(r2) {
      return 0 === r2 ? 0 : 1 === r2 ? 1 : i((function(t3) {
        for (var r3 = 0, s2 = 1; 10 !== s2 && l[s2] <= t3; ++s2) r3 += 0.1;
        var a2 = r3 + (t3 - l[--s2]) / (l[s2 + 1] - l[s2]) * 0.1, c2 = o(a2, e2, n2);
        if (c2 >= 1e-3) {
          for (var u = a2, d = 0; d < 4; ++d) {
            var f = o(u, e2, n2);
            if (0 === f) break;
            var p = i(u, e2, n2) - t3;
            u -= p / f;
          }
          return u;
        }
        return 0 === c2 ? a2 : (function(e3, t4, n3, r4, o2) {
          var s3, a3, l2 = 0;
          do
            (s3 = i(a3 = t4 + (n3 - t4) / 2, r4, o2) - e3) > 0 ? n3 = a3 : t4 = a3;
          while (Math.abs(s3) > 1e-7 && ++l2 < 10);
          return a3;
        })(t3, r3, r3 + 0.1, e2, n2);
      })(r2), t2, a);
    };
  };
}, 834688, (e, t, n) => {
  "use strict";
  var r = {}.hasOwnProperty, i = function(e2, t2) {
    if (!e2) return t2;
    var n2 = {};
    for (var i2 in t2) n2[i2] = r.call(e2, i2) ? e2[i2] : t2[i2];
    return n2;
  }, o = /[ -,\.\/:-@\[-\^`\{-~]/, s = /[ -,\.\/:-@\[\]\^`\{-~]/, a = /(^|\\+)?(\\[A-F0-9]{1,6})\x20(?![a-fA-F0-9\x20])/g, l = function e2(t2, n2) {
    "single" != (n2 = i(n2, e2.options)).quotes && "double" != n2.quotes && (n2.quotes = "single");
    for (var r2 = "double" == n2.quotes ? '"' : "'", l2 = n2.isIdentifier, c = t2.charAt(0), u = "", d = 0, f = t2.length; d < f; ) {
      var p = t2.charAt(d++), h = p.charCodeAt(), m = void 0;
      if (h < 32 || h > 126) {
        if (h >= 55296 && h <= 56319 && d < f) {
          var g = t2.charCodeAt(d++);
          (64512 & g) == 56320 ? h = ((1023 & h) << 10) + (1023 & g) + 65536 : d--;
        }
        m = "\\" + h.toString(16).toUpperCase() + " ";
      } else m = n2.escapeEverything ? o.test(p) ? "\\" + p : "\\" + h.toString(16).toUpperCase() + " " : /[\t\n\f\r\x0B]/.test(p) ? "\\" + h.toString(16).toUpperCase() + " " : "\\" == p || !l2 && ('"' == p && r2 == p || "'" == p && r2 == p) || l2 && s.test(p) ? "\\" + p : p;
      u += m;
    }
    return (l2 && (/^-[-\d]/.test(u) ? u = "\\-" + u.slice(1) : /\d/.test(c) && (u = "\\3" + c + " " + u.slice(1))), u = u.replace(a, function(e3, t3, n3) {
      return t3 && t3.length % 2 ? e3 : (t3 || "") + n3;
    }), !l2 && n2.wrap) ? r2 + u + r2 : u;
  };
  l.options = { escapeEverything: false, isIdentifier: false, quotes: "single", wrap: false }, l.version = "3.0.0", t.exports = l;
}, 239283, (e, t, n) => {
  (function() {
    (null !== n ? n : this).Lethargy = (function() {
      function e2(e3, t2, n2, r) {
        this.stability = null != e3 ? Math.abs(e3) : 8, this.sensitivity = null != t2 ? 1 + Math.abs(t2) : 100, this.tolerance = null != n2 ? 1 + Math.abs(n2) : 1.1, this.delay = null != r ? r : 150, this.lastUpDeltas = (function() {
          var e4, t3, n3;
          for (e4 = 1, n3 = [], t3 = 2 * this.stability; 1 <= t3 ? e4 <= t3 : e4 >= t3; 1 <= t3 ? e4++ : e4--) n3.push(null);
          return n3;
        }).call(this), this.lastDownDeltas = (function() {
          var e4, t3, n3;
          for (e4 = 1, n3 = [], t3 = 2 * this.stability; 1 <= t3 ? e4 <= t3 : e4 >= t3; 1 <= t3 ? e4++ : e4--) n3.push(null);
          return n3;
        }).call(this), this.deltasTimestamp = (function() {
          var e4, t3, n3;
          for (e4 = 1, n3 = [], t3 = 2 * this.stability; 1 <= t3 ? e4 <= t3 : e4 >= t3; 1 <= t3 ? e4++ : e4--) n3.push(null);
          return n3;
        }).call(this);
      }
      return e2.prototype.check = function(e3) {
        var t2;
        return (null != (e3 = e3.originalEvent || e3).wheelDelta ? t2 = e3.wheelDelta : null != e3.deltaY ? t2 = -40 * e3.deltaY : (null != e3.detail || 0 === e3.detail) && (t2 = -40 * e3.detail), this.deltasTimestamp.push(Date.now()), this.deltasTimestamp.shift(), t2 > 0) ? (this.lastUpDeltas.push(t2), this.lastUpDeltas.shift(), this.isInertia(1)) : (this.lastDownDeltas.push(t2), this.lastDownDeltas.shift(), this.isInertia(-1));
      }, e2.prototype.isInertia = function(e3) {
        var t2, n2, r, i, o, s;
        return null === (t2 = -1 === e3 ? this.lastDownDeltas : this.lastUpDeltas)[0] ? e3 : (!(this.deltasTimestamp[2 * this.stability - 2] + this.delay > Date.now()) || t2[0] !== t2[2 * this.stability - 1]) && (r = t2.slice(0, this.stability), n2 = t2.slice(this.stability, 2 * this.stability), s = r.reduce(function(e4, t3) {
          return e4 + t3;
        }), o = n2.reduce(function(e4, t3) {
          return e4 + t3;
        }), !!(Math.abs(s / r.length) < Math.abs((i = o / n2.length) * this.tolerance) && this.sensitivity < Math.abs(i)) && e3);
      }, e2.prototype.showLastUpDeltas = function() {
        return this.lastUpDeltas;
      }, e2.prototype.showLastDownDeltas = function() {
        return this.lastDownDeltas;
      }, e2;
    })();
  }).call(e.e);
}, 304903, (e, t, n) => {
  var r = e.r(518219), i = e.r(305792), o = e.r(372285), s = Math.max, a = Math.min;
  t.exports = function(e2, t2, n2) {
    var l = null == e2 ? 0 : e2.length;
    if (!l) return -1;
    var c = l - 1;
    return void 0 !== n2 && (c = o(n2), c = n2 < 0 ? s(l + c, 0) : a(c, l - 1)), r(e2, i(t2, 3), c, true);
  };
}, 425884, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), o = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), s = e.e && e.e.__importStar || (r = function(e2) {
    return (r = Object.getOwnPropertyNames || function(e3) {
      var t2 = [];
      for (var n2 in e3) Object.prototype.hasOwnProperty.call(e3, n2) && (t2[t2.length] = n2);
      return t2;
    })(e2);
  }, function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var n2 = r(e2), s2 = 0; s2 < n2.length; s2++) "default" !== n2[s2] && i(t2, e2, n2[s2]);
    return o(t2, e2), t2;
  }), a = (e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  })(e.r(747872)), l = s(e.r(726454)), c = function(e2) {
    return new a.default(e2);
  };
  Object.assign(c, l), delete c.__esModule, t.exports = c;
}, 708800, (e, t, n) => {
  "use strict";
  var r, i, o, s = e.e && e.e.__assign || function() {
    return (s = Object.assign || function(e2) {
      for (var t2, n2 = 1, r2 = arguments.length; n2 < r2; n2++) for (var i2 in t2 = arguments[n2]) Object.prototype.hasOwnProperty.call(t2, i2) && (e2[i2] = t2[i2]);
      return e2;
    }).apply(this, arguments);
  }, a = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), l = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), c = e.e && e.e.__importStar || (r = function(e2) {
    return (r = Object.getOwnPropertyNames || function(e3) {
      var t2 = [];
      for (var n2 in e3) Object.prototype.hasOwnProperty.call(e3, n2) && (t2[t2.length] = n2);
      return t2;
    })(e2);
  }, function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var n2 = r(e2), i2 = 0; i2 < n2.length; i2++) "default" !== n2[i2] && a(t2, e2, n2[i2]);
    return l(t2, e2), t2;
  }), u = e.e && e.e.__read || function(e2, t2) {
    var n2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!n2) return e2;
    var r2, i2, o2 = n2.call(e2), s2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(r2 = o2.next()).done; ) s2.push(r2.value);
    } catch (e3) {
      i2 = { error: e3 };
    } finally {
      try {
        r2 && !r2.done && (n2 = o2.return) && n2.call(o2);
      } finally {
        if (i2) throw i2.error;
      }
    }
    return s2;
  }, d = e.e && e.e.__spreadArray || function(e2, t2, n2) {
    if (n2 || 2 == arguments.length) for (var r2, i2 = 0, o2 = t2.length; i2 < o2; i2++) !r2 && i2 in t2 || (r2 || (r2 = Array.prototype.slice.call(t2, 0, i2)), r2[i2] = t2[i2]);
    return e2.concat(r2 || Array.prototype.slice.call(t2));
  }, f = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var p = f(e.r(268177)), h = f(e.r(187952)), m = f(e.r(874946)), g = f(e.r(54286)), v = f(e.r(139307)), x = f(e.r(476722)), y = f(e.r(628525)), b = f(e.r(373194)), k = c(e.r(178214)), j = f(e.r(418584)), S = f(e.r(530544)), C = f(e.r(394382)), w = f(e.r(531544)), E = c(e.r(279224)), O = c(e.r(516128)), T = c(e.r(428418)), I = e.r(219024), A = ((i = {})[O.space] = true, i[O.cr] = true, i[O.feed] = true, i[O.newline] = true, i[O.tab] = true, i), D = s(s({}, A), ((o = {})[O.comment] = true, o));
  function _(e2) {
    return { line: e2[E.FIELDS.START_LINE], column: e2[E.FIELDS.START_COL] };
  }
  function R(e2) {
    return { line: e2[E.FIELDS.END_LINE], column: e2[E.FIELDS.END_COL] };
  }
  function M(e2, t2, n2, r2) {
    return { start: { line: e2, column: t2 }, end: { line: n2, column: r2 } };
  }
  function P(e2) {
    return M(e2[E.FIELDS.START_LINE], e2[E.FIELDS.START_COL], e2[E.FIELDS.END_LINE], e2[E.FIELDS.END_COL]);
  }
  function L(e2, t2) {
    if (e2) return M(e2[E.FIELDS.START_LINE], e2[E.FIELDS.START_COL], t2[E.FIELDS.END_LINE], t2[E.FIELDS.END_COL]);
  }
  function F(e2, t2) {
    var n2 = e2[t2];
    if ("string" == typeof n2) return -1 !== n2.indexOf("\\") && ((0, I.ensureObject)(e2, "raws"), e2[t2] = (0, I.unesc)(n2), void 0 === e2.raws[t2] && (e2.raws[t2] = n2)), e2;
  }
  function U(e2, t2) {
    for (var n2 = -1, r2 = []; -1 !== (n2 = e2.indexOf(t2, n2 + 1)); ) r2.push(n2);
    return r2;
  }
  n.default = (function() {
    function e2(e3, t2) {
      void 0 === t2 && (t2 = {}), this.rule = e3, this.options = Object.assign({ lossy: false, safe: false }, t2), this.position = 0, this.nestingDepth = 0, this.maxNestingDepth = (0, I.resolveMaxNestingDepth)(this.options.maxNestingDepth), this.css = "string" == typeof this.rule ? this.rule : this.rule.selector, this.tokens = (0, E.default)({ css: this.css, error: this._errorGenerator(), safe: this.options.safe });
      var n2 = L(this.tokens[0], this.tokens[this.tokens.length - 1]);
      this.root = new p.default({ source: n2 }), this.root.errorGenerator = this._errorGenerator();
      var r2 = new h.default({ source: { start: { line: 1, column: 1 } }, sourceIndex: 0 });
      this.root.append(r2), this.current = r2, this.loop();
    }
    return e2.prototype._errorGenerator = function() {
      var e3 = this;
      return function(t2, n2) {
        return "string" == typeof e3.rule ? Error(t2) : e3.rule.error(t2, n2);
      };
    }, e2.prototype.attribute = function() {
      var e3 = [], t2 = this.currToken;
      for (this.position++; this.position < this.tokens.length && this.currToken[E.FIELDS.TYPE] !== O.closeSquare; ) e3.push(this.currToken), this.position++;
      if (!this.currToken) return this.expected("closing square bracket", t2[E.FIELDS.START_POS]);
      if (this.currToken[E.FIELDS.TYPE] !== O.closeSquare) return this.expected("closing square bracket", this.currToken[E.FIELDS.START_POS]);
      var n2 = e3.length, r2 = { source: M(t2[1], t2[2], this.currToken[3], this.currToken[4]), sourceIndex: t2[E.FIELDS.START_POS] };
      if (1 === n2 && !~[O.word].indexOf(e3[0][E.FIELDS.TYPE])) return this.expected("attribute", e3[0][E.FIELDS.START_POS]);
      for (var i2 = 0, o2 = "", s2 = "", a2 = null, l2 = false; i2 < n2; ) {
        var c2 = e3[i2], u2 = this.content(c2), d2 = e3[i2 + 1];
        switch (c2[E.FIELDS.TYPE]) {
          case O.space:
            if (l2 = true, this.options.lossy) break;
            if (a2) {
              (0, I.ensureObject)(r2, "spaces", a2);
              var f2 = r2.spaces[a2].after || "";
              r2.spaces[a2].after = f2 + u2;
              var p2 = (0, I.getProp)(r2, "raws", "spaces", a2, "after") || null;
              p2 && (r2.raws.spaces[a2].after = p2 + u2);
            } else o2 += u2, s2 += u2;
            break;
          case O.asterisk:
            if (d2[E.FIELDS.TYPE] === O.equals) r2.operator = u2, a2 = "operator";
            else if ((!r2.namespace || "namespace" === a2 && !l2) && d2) {
              o2 && ((0, I.ensureObject)(r2, "spaces", "attribute"), r2.spaces.attribute.before = o2, o2 = ""), s2 && ((0, I.ensureObject)(r2, "raws", "spaces", "attribute"), r2.raws.spaces.attribute.before = s2, s2 = ""), r2.namespace = (r2.namespace || "") + u2;
              var h2 = (0, I.getProp)(r2, "raws", "namespace") || null;
              h2 && (r2.raws.namespace += u2), a2 = "namespace";
            }
            l2 = false;
            break;
          case O.dollar:
            if ("value" === a2) {
              var m2 = (0, I.getProp)(r2, "raws", "value");
              r2.value += "$", m2 && (r2.raws.value = m2 + "$");
              break;
            }
          case O.caret:
            d2[E.FIELDS.TYPE] === O.equals && (r2.operator = u2, a2 = "operator"), l2 = false;
            break;
          case O.combinator:
            if ("~" === u2 && d2[E.FIELDS.TYPE] === O.equals && (r2.operator = u2, a2 = "operator"), "|" !== u2) {
              l2 = false;
              break;
            }
            d2[E.FIELDS.TYPE] === O.equals ? (r2.operator = u2, a2 = "operator") : r2.namespace || r2.attribute || (r2.namespace = true), l2 = false;
            break;
          case O.word:
            if (d2 && "|" === this.content(d2) && e3[i2 + 2] && e3[i2 + 2][E.FIELDS.TYPE] !== O.equals && !r2.operator && !r2.namespace) r2.namespace = u2, a2 = "namespace";
            else if (r2.attribute && ("attribute" !== a2 || l2)) if ((r2.value || "" === r2.value) && ("value" !== a2 || l2 || r2.quoteMark)) {
              var g2 = "i" === u2 || "I" === u2;
              (r2.value || "" === r2.value) && (r2.quoteMark || l2) ? (r2.insensitive = g2, g2 && "I" !== u2 || ((0, I.ensureObject)(r2, "raws"), r2.raws.insensitiveFlag = u2), a2 = "insensitive", o2 && ((0, I.ensureObject)(r2, "spaces", "insensitive"), r2.spaces.insensitive.before = o2, o2 = ""), s2 && ((0, I.ensureObject)(r2, "raws", "spaces", "insensitive"), r2.raws.spaces.insensitive.before = s2, s2 = "")) : (r2.value || "" === r2.value) && (a2 = "value", r2.value += u2, r2.raws.value && (r2.raws.value += u2));
            } else {
              var v2 = (0, I.unesc)(u2), m2 = (0, I.getProp)(r2, "raws", "value") || "", x2 = r2.value || "";
              r2.value = x2 + v2, r2.quoteMark = null, (v2 !== u2 || m2) && ((0, I.ensureObject)(r2, "raws"), r2.raws.value = (m2 || x2) + u2), a2 = "value";
            }
            else {
              o2 && ((0, I.ensureObject)(r2, "spaces", "attribute"), r2.spaces.attribute.before = o2, o2 = ""), s2 && ((0, I.ensureObject)(r2, "raws", "spaces", "attribute"), r2.raws.spaces.attribute.before = s2, s2 = ""), r2.attribute = (r2.attribute || "") + u2;
              var h2 = (0, I.getProp)(r2, "raws", "attribute") || null;
              h2 && (r2.raws.attribute += u2), a2 = "attribute";
            }
            l2 = false;
            break;
          case O.str:
            if (!r2.attribute || !r2.operator) return this.error("Expected an attribute followed by an operator preceding the string.", { index: c2[E.FIELDS.START_POS] });
            var y2 = (0, k.unescapeValue)(u2), b2 = y2.unescaped, j2 = y2.quoteMark;
            r2.value = b2, r2.quoteMark = j2, a2 = "value", (0, I.ensureObject)(r2, "raws"), r2.raws.value = u2, l2 = false;
            break;
          case O.equals:
            if (!r2.attribute) return this.expected("attribute", c2[E.FIELDS.START_POS], u2);
            if (r2.value) return this.error('Unexpected "=" found; an operator was already defined.', { index: c2[E.FIELDS.START_POS] });
            r2.operator = r2.operator ? r2.operator + u2 : u2, a2 = "operator", l2 = false;
            break;
          case O.comment:
            if (a2) if (l2 || d2 && d2[E.FIELDS.TYPE] === O.space || "insensitive" === a2) {
              var S2 = (0, I.getProp)(r2, "spaces", a2, "after") || "", C2 = (0, I.getProp)(r2, "raws", "spaces", a2, "after") || S2;
              (0, I.ensureObject)(r2, "raws", "spaces", a2), r2.raws.spaces[a2].after = C2 + u2;
            } else {
              var w2 = r2[a2] || "", T2 = (0, I.getProp)(r2, "raws", a2) || w2;
              (0, I.ensureObject)(r2, "raws"), r2.raws[a2] = T2 + u2;
            }
            else s2 += u2;
            break;
          default:
            return this.error('Unexpected "'.concat(u2, '" found.'), { index: c2[E.FIELDS.START_POS] });
        }
        i2++;
      }
      F(r2, "attribute"), F(r2, "namespace"), this.newNode(new k.default(r2)), this.position++;
    }, e2.prototype.parseWhitespaceEquivalentTokens = function(e3) {
      e3 < 0 && (e3 = this.tokens.length);
      var t2 = this.position, n2 = [], r2 = "", i2 = void 0;
      do
        if (A[this.currToken[E.FIELDS.TYPE]]) this.options.lossy || (r2 += this.content());
        else if (this.currToken[E.FIELDS.TYPE] === O.comment) {
          var o2 = {};
          r2 && (o2.before = r2, r2 = ""), i2 = new g.default({ value: this.content(), source: P(this.currToken), sourceIndex: this.currToken[E.FIELDS.START_POS], spaces: o2 }), n2.push(i2);
        }
      while (++this.position < e3);
      if (r2) {
        if (i2) i2.spaces.after = r2;
        else if (!this.options.lossy) {
          var s2 = this.tokens[t2], a2 = this.tokens[this.position - 1];
          n2.push(new y.default({ value: "", source: M(s2[E.FIELDS.START_LINE], s2[E.FIELDS.START_COL], a2[E.FIELDS.END_LINE], a2[E.FIELDS.END_COL]), sourceIndex: s2[E.FIELDS.START_POS], spaces: { before: r2, after: "" } }));
        }
      }
      return n2;
    }, e2.prototype.convertWhitespaceNodesToSpace = function(e3, t2) {
      var n2 = this;
      void 0 === t2 && (t2 = false);
      var r2 = "", i2 = "";
      return e3.forEach(function(e4) {
        var o2 = n2.lossySpace(e4.spaces.before, t2), s2 = n2.lossySpace(e4.rawSpaceBefore, t2);
        r2 += o2 + n2.lossySpace(e4.spaces.after, t2 && 0 === o2.length), i2 += o2 + e4.value + n2.lossySpace(e4.rawSpaceAfter, t2 && 0 === s2.length);
      }), i2 === r2 && (i2 = void 0), { space: r2, rawSpace: i2 };
    }, e2.prototype.isNamedCombinator = function(e3) {
      return void 0 === e3 && (e3 = this.position), this.tokens[e3 + 0] && this.tokens[e3 + 0][E.FIELDS.TYPE] === O.slash && this.tokens[e3 + 1] && this.tokens[e3 + 1][E.FIELDS.TYPE] === O.word && this.tokens[e3 + 2] && this.tokens[e3 + 2][E.FIELDS.TYPE] === O.slash;
    }, e2.prototype.namedCombinator = function() {
      if (this.isNamedCombinator()) {
        var e3 = this.content(this.tokens[this.position + 1]), t2 = (0, I.unesc)(e3).toLowerCase(), n2 = {};
        t2 !== e3 && (n2.value = "/".concat(e3, "/"));
        var r2 = new S.default({ value: "/".concat(t2, "/"), source: M(this.currToken[E.FIELDS.START_LINE], this.currToken[E.FIELDS.START_COL], this.tokens[this.position + 2][E.FIELDS.END_LINE], this.tokens[this.position + 2][E.FIELDS.END_COL]), sourceIndex: this.currToken[E.FIELDS.START_POS], raws: n2 });
        return this.position = this.position + 3, r2;
      }
      this.unexpected();
    }, e2.prototype.combinator = function() {
      var e3, t2 = this;
      if ("|" === this.content()) return this.namespace();
      var n2 = this.locateNextMeaningfulToken(this.position);
      if (n2 < 0 || this.tokens[n2][E.FIELDS.TYPE] === O.comma || this.tokens[n2][E.FIELDS.TYPE] === O.closeParenthesis) {
        var r2 = this.parseWhitespaceEquivalentTokens(n2);
        if (r2.length > 0) {
          var i2 = this.current.last;
          if (i2) {
            var o2 = this.convertWhitespaceNodesToSpace(r2), s2 = o2.space, a2 = o2.rawSpace;
            void 0 !== a2 && (i2.rawSpaceAfter += a2), i2.spaces.after += s2;
          } else r2.forEach(function(e4) {
            return t2.newNode(e4);
          });
        }
        return;
      }
      var l2 = this.currToken, c2 = void 0;
      if (n2 > this.position && (c2 = this.parseWhitespaceEquivalentTokens(n2)), this.isNamedCombinator() ? e3 = this.namedCombinator() : this.currToken[E.FIELDS.TYPE] === O.combinator ? (e3 = new S.default({ value: this.content(), source: P(this.currToken), sourceIndex: this.currToken[E.FIELDS.START_POS] }), this.position++) : A[this.currToken[E.FIELDS.TYPE]] || c2 || this.unexpected(), e3) {
        if (c2) {
          var u2 = this.convertWhitespaceNodesToSpace(c2), s2 = u2.space, a2 = u2.rawSpace;
          e3.spaces.before = s2, e3.rawSpaceBefore = a2;
        }
      } else {
        var d2 = this.convertWhitespaceNodesToSpace(c2, true), s2 = d2.space, a2 = d2.rawSpace;
        a2 || (a2 = s2);
        var f2 = {}, p2 = { spaces: {} };
        s2.endsWith(" ") && a2.endsWith(" ") ? (f2.before = s2.slice(0, s2.length - 1), p2.spaces.before = a2.slice(0, a2.length - 1)) : " " === s2[0] && " " === a2[0] ? (f2.after = s2.slice(1), p2.spaces.after = a2.slice(1)) : p2.value = a2, e3 = new S.default({ value: " ", source: L(l2, this.tokens[this.position - 1]), sourceIndex: l2[E.FIELDS.START_POS], spaces: f2, raws: p2 });
      }
      return this.currToken && this.currToken[E.FIELDS.TYPE] === O.space && (e3.spaces.after = this.optionalSpace(this.content()), this.position++), this.newNode(e3);
    }, e2.prototype.comma = function() {
      if (this.position === this.tokens.length - 1) {
        this.root.trailingComma = true, this.position++;
        return;
      }
      this.current._inferEndPosition();
      var e3 = new h.default({ source: { start: _(this.tokens[this.position + 1]) }, sourceIndex: this.tokens[this.position + 1][E.FIELDS.START_POS] });
      this.current.parent.append(e3), this.current = e3, this.position++;
    }, e2.prototype.comment = function() {
      var e3 = this.currToken;
      this.newNode(new g.default({ value: this.content(), source: P(e3), sourceIndex: e3[E.FIELDS.START_POS] })), this.position++;
    }, e2.prototype.error = function(e3, t2) {
      throw this.root.error(e3, t2);
    }, e2.prototype.missingBackslash = function() {
      return this.error("Expected a backslash preceding the semicolon.", { index: this.currToken[E.FIELDS.START_POS] });
    }, e2.prototype.missingParenthesis = function() {
      return this.expected("opening parenthesis", this.currToken[E.FIELDS.START_POS]);
    }, e2.prototype.missingSquareBracket = function() {
      return this.expected("opening square bracket", this.currToken[E.FIELDS.START_POS]);
    }, e2.prototype.unexpected = function() {
      return this.error("Unexpected '".concat(this.content(), "'. Escaping special characters with \\ may help."), this.currToken[E.FIELDS.START_POS]);
    }, e2.prototype.unexpectedPipe = function() {
      return this.error("Unexpected '|'.", this.currToken[E.FIELDS.START_POS]);
    }, e2.prototype.namespace = function() {
      var e3 = this.prevToken, t2 = !e3 || e3[E.FIELDS.TYPE] !== O.word && e3[E.FIELDS.TYPE] !== O.asterisk && e3[E.FIELDS.TYPE] !== O.ampersand || this.content(e3);
      return this.nextToken ? this.nextToken[E.FIELDS.TYPE] === O.word ? (this.position++, this.word(t2)) : this.nextToken[E.FIELDS.TYPE] === O.asterisk ? (this.position++, this.universal(t2)) : void this.unexpectedPipe() : this.unexpectedPipe();
    }, e2.prototype.nesting = function() {
      if (this.nextToken && "|" === this.content(this.nextToken)) return void this.position++;
      var e3 = this.currToken;
      this.newNode(new C.default({ value: this.content(), source: P(e3), sourceIndex: e3[E.FIELDS.START_POS] })), this.position++;
    }, e2.prototype.parentheses = function() {
      var e3 = this.current.last, t2 = 1, n2 = this.currToken;
      if (this.position++, e3 && e3.type === T.PSEUDO) {
        var r2 = new h.default({ source: { start: _(this.tokens[this.position]) }, sourceIndex: this.tokens[this.position][E.FIELDS.START_POS] }), i2 = this.current;
        e3.append(r2), this.current = r2, this.nestingDepth++;
        try {
          for (this.nestingDepth > this.maxNestingDepth && this.error("Cannot parse selector: nesting depth exceeds the maximum of ".concat(this.maxNestingDepth, "."), { index: this.currToken[E.FIELDS.START_POS] }); this.position < this.tokens.length && t2; ) this.currToken[E.FIELDS.TYPE] === O.openParenthesis && t2++, this.currToken[E.FIELDS.TYPE] === O.closeParenthesis && t2--, t2 ? this.parse() : (this.current.source.end = R(this.currToken), this.current.parent.source.end = R(this.currToken), this.position++);
        } finally {
          this.nestingDepth--;
        }
        this.current = i2;
      } else {
        for (var o2 = this.currToken, s2 = "(", a2 = void 0; this.position < this.tokens.length && t2; ) this.currToken[E.FIELDS.TYPE] === O.openParenthesis && t2++, this.currToken[E.FIELDS.TYPE] === O.closeParenthesis && t2--, a2 = this.currToken, s2 += this.parseParenthesisToken(this.currToken), this.position++;
        e3 ? e3.appendToPropertyAndEscape("value", s2, s2) : this.newNode(new y.default({ value: s2, source: M(o2[E.FIELDS.START_LINE], o2[E.FIELDS.START_COL], a2[E.FIELDS.END_LINE], a2[E.FIELDS.END_COL]), sourceIndex: o2[E.FIELDS.START_POS] }));
      }
      if (t2) return this.expected("closing parenthesis", (this.currToken || n2)[E.FIELDS.START_POS]);
    }, e2.prototype.pseudo = function() {
      for (var e3 = this, t2 = "", n2 = this.currToken; this.currToken && this.currToken[E.FIELDS.TYPE] === O.colon; ) t2 += this.content(), this.position++;
      return this.currToken ? this.currToken[E.FIELDS.TYPE] !== O.word ? this.expected(["pseudo-class", "pseudo-element"], this.currToken[E.FIELDS.START_POS]) : void this.splitWord(false, function(r2, i2) {
        t2 += r2, e3.newNode(new b.default({ value: t2, source: L(n2, e3.currToken), sourceIndex: n2[E.FIELDS.START_POS] })), i2 > 1 && e3.nextToken && e3.nextToken[E.FIELDS.TYPE] === O.openParenthesis && e3.error("Misplaced parenthesis.", { index: e3.nextToken[E.FIELDS.START_POS] });
      }) : this.expected(["pseudo-class", "pseudo-element"], this.position - 1);
    }, e2.prototype.space = function() {
      var e3 = this.content();
      0 === this.position || this.prevToken[E.FIELDS.TYPE] === O.comma || this.prevToken[E.FIELDS.TYPE] === O.openParenthesis || this.current.nodes.every(function(e4) {
        return "comment" === e4.type;
      }) ? (this.spaces = this.optionalSpace(e3), this.position++) : this.position === this.tokens.length - 1 || this.nextToken[E.FIELDS.TYPE] === O.comma || this.nextToken[E.FIELDS.TYPE] === O.closeParenthesis ? (this.current.last.spaces.after = this.optionalSpace(e3), this.position++) : this.combinator();
    }, e2.prototype.string = function() {
      var e3 = this.currToken;
      this.newNode(new y.default({ value: this.content(), source: P(e3), sourceIndex: e3[E.FIELDS.START_POS] })), this.position++;
    }, e2.prototype.universal = function(e3) {
      var t2 = this.nextToken;
      if (t2 && "|" === this.content(t2)) return this.position++, this.namespace();
      var n2 = this.currToken;
      this.newNode(new j.default({ value: this.content(), source: P(n2), sourceIndex: n2[E.FIELDS.START_POS] }), e3), this.position++;
    }, e2.prototype.splitWord = function(e3, t2) {
      for (var n2 = this, r2 = this.nextToken, i2 = this.content(); r2 && ~[O.dollar, O.caret, O.equals, O.word].indexOf(r2[E.FIELDS.TYPE]); ) {
        this.position++;
        var o2 = this.content();
        if (i2 += o2, o2.lastIndexOf("\\") === o2.length - 1) {
          var s2 = this.nextToken;
          s2 && s2[E.FIELDS.TYPE] === O.space && (i2 += this.requiredSpace(this.content(s2)), this.position++);
        }
        r2 = this.nextToken;
      }
      var a2 = U(i2, ".").filter(function(e4) {
        var t3 = "\\" === i2[e4 - 1], n3 = /^\d+\.\d+%$/.test(i2);
        return !t3 && !n3;
      }), l2 = U(i2, "#").filter(function(e4) {
        return "\\" !== i2[e4 - 1];
      }), c2 = U(i2, "#{");
      if (c2.length) {
        var f2 = new Set(c2);
        l2 = l2.filter(function(e4) {
          return !f2.has(e4);
        });
      }
      var p2 = new Set(a2), h2 = new Set(l2), g2 = (0, w.default)((function() {
        return Array.from(new Set(Array.prototype.concat.apply([], arguments)));
      })(d(d([0], u(a2), false), u(l2), false)));
      g2.forEach(function(r3, o3) {
        var s3, a3 = g2[o3 + 1] || i2.length, l3 = i2.slice(r3, a3);
        if (0 === o3 && t2) return t2.call(n2, l3, g2.length);
        var c3 = n2.currToken, u2 = c3[E.FIELDS.START_POS] + g2[o3], d2 = M(c3[1], c3[2] + r3, c3[3], c3[2] + (a3 - 1));
        if (p2.has(r3)) {
          var f3 = { value: l3.slice(1), source: d2, sourceIndex: u2 };
          s3 = new m.default(F(f3, "value"));
        } else if (h2.has(r3)) {
          var y2 = { value: l3.slice(1), source: d2, sourceIndex: u2 };
          s3 = new v.default(F(y2, "value"));
        } else {
          var b2 = { value: l3, source: d2, sourceIndex: u2 };
          F(b2, "value"), s3 = new x.default(b2);
        }
        n2.newNode(s3, e3), e3 = null;
      }), this.position++;
    }, e2.prototype.word = function(e3) {
      var t2 = this.nextToken;
      return t2 && "|" === this.content(t2) ? (this.position++, this.namespace()) : this.splitWord(e3);
    }, e2.prototype.loop = function() {
      for (; this.position < this.tokens.length; ) this.parse(true);
      return this.current._inferEndPosition(), this.root;
    }, e2.prototype.parse = function(e3) {
      switch (this.currToken[E.FIELDS.TYPE]) {
        case O.space:
          this.space();
          break;
        case O.comment:
          this.comment();
          break;
        case O.openParenthesis:
          this.parentheses();
          break;
        case O.closeParenthesis:
          e3 && this.missingParenthesis();
          break;
        case O.openSquare:
          this.attribute();
          break;
        case O.dollar:
        case O.caret:
        case O.equals:
        case O.word:
          this.word();
          break;
        case O.colon:
          this.pseudo();
          break;
        case O.comma:
          this.comma();
          break;
        case O.asterisk:
          this.universal();
          break;
        case O.ampersand:
          this.nesting();
          break;
        case O.slash:
        case O.combinator:
          this.combinator();
          break;
        case O.str:
          this.string();
          break;
        case O.closeSquare:
          this.missingSquareBracket();
        case O.semicolon:
          this.missingBackslash();
        default:
          this.unexpected();
      }
    }, e2.prototype.expected = function(e3, t2, n2) {
      if (Array.isArray(e3)) {
        var r2 = e3.pop();
        e3 = "".concat(e3.join(", "), " or ").concat(r2);
      }
      var i2 = /^[aeiou]/.test(e3[0]) ? "an" : "a";
      return n2 ? this.error("Expected ".concat(i2, " ").concat(e3, ', found "').concat(n2, '" instead.'), { index: t2 }) : this.error("Expected ".concat(i2, " ").concat(e3, "."), { index: t2 });
    }, e2.prototype.requiredSpace = function(e3) {
      return this.options.lossy ? " " : e3;
    }, e2.prototype.optionalSpace = function(e3) {
      return this.options.lossy ? "" : e3;
    }, e2.prototype.lossySpace = function(e3, t2) {
      return this.options.lossy ? t2 ? " " : "" : e3;
    }, e2.prototype.parseParenthesisToken = function(e3) {
      var t2 = this.content(e3);
      return e3[E.FIELDS.TYPE] === O.space ? this.requiredSpace(t2) : t2;
    }, e2.prototype.newNode = function(e3, t2) {
      return t2 && (/^ +$/.test(t2) && (this.options.lossy || (this.spaces = (this.spaces || "") + t2), t2 = true), e3.namespace = t2, F(e3, "namespace")), this.spaces && (e3.spaces.before = this.spaces, this.spaces = ""), this.current.append(e3);
    }, e2.prototype.content = function(e3) {
      return void 0 === e3 && (e3 = this.currToken), this.css.slice(e3[E.FIELDS.START_POS], e3[E.FIELDS.END_POS]);
    }, Object.defineProperty(e2.prototype, "currToken", { get: function() {
      return this.tokens[this.position];
    }, enumerable: false, configurable: true }), Object.defineProperty(e2.prototype, "nextToken", { get: function() {
      return this.tokens[this.position + 1];
    }, enumerable: false, configurable: true }), Object.defineProperty(e2.prototype, "prevToken", { get: function() {
      return this.tokens[this.position - 1];
    }, enumerable: false, configurable: true }), e2.prototype.locateNextMeaningfulToken = function(e3) {
      void 0 === e3 && (e3 = this.position + 1);
      for (var t2 = e3; t2 < this.tokens.length; ) if (!D[this.tokens[t2][E.FIELDS.TYPE]]) return t2;
      else {
        t2++;
        continue;
      }
      return -1;
    }, e2;
  })();
}, 747872, (e, t, n) => {
  "use strict";
  var r = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var i = r(e.r(708800));
  n.default = (function() {
    function e2(e3, t2) {
      this.func = e3 || function() {
      }, this.funcRes = null, this.options = t2;
    }
    return e2.prototype._shouldUpdateSelector = function(e3, t2) {
      return void 0 === t2 && (t2 = {}), false !== Object.assign({}, this.options, t2).updateSelector && "string" != typeof e3;
    }, e2.prototype._isLossy = function(e3) {
      return void 0 === e3 && (e3 = {}), false === Object.assign({}, this.options, e3).lossless;
    }, e2.prototype._root = function(e3, t2) {
      return void 0 === t2 && (t2 = {}), new i.default(e3, this._parseOptions(t2)).root;
    }, e2.prototype._parseOptions = function(e3) {
      var t2 = Object.assign({}, this.options, e3);
      return { lossy: this._isLossy(t2), maxNestingDepth: t2.maxNestingDepth };
    }, e2.prototype._stringifyOptions = function(e3) {
      return { maxNestingDepth: Object.assign({}, this.options, e3).maxNestingDepth };
    }, e2.prototype._run = function(e3, t2) {
      var n2 = this;
      return void 0 === t2 && (t2 = {}), new Promise(function(r2, i2) {
        try {
          var o = n2._root(e3, t2);
          Promise.resolve(n2.func(o)).then(function(r3) {
            var i3 = void 0;
            return n2._shouldUpdateSelector(e3, t2) && (e3.selector = i3 = o.toString(n2._stringifyOptions(t2))), { transform: r3, root: o, string: i3 };
          }).then(r2, i2);
        } catch (e4) {
          i2(e4);
          return;
        }
      });
    }, e2.prototype._runSync = function(e3, t2) {
      void 0 === t2 && (t2 = {});
      var n2 = this._root(e3, t2), r2 = this.func(n2);
      if (r2 && "function" == typeof r2.then) throw Error("Selector processor returned a promise to a synchronous call.");
      var i2 = void 0;
      return t2.updateSelector && "string" != typeof e3 && (e3.selector = i2 = n2.toString(this._stringifyOptions(t2))), { transform: r2, root: n2, string: i2 };
    }, e2.prototype.ast = function(e3, t2) {
      return this._run(e3, t2).then(function(e4) {
        return e4.root;
      });
    }, e2.prototype.astSync = function(e3, t2) {
      return this._runSync(e3, t2).root;
    }, e2.prototype.transform = function(e3, t2) {
      return this._run(e3, t2).then(function(e4) {
        return e4.transform;
      });
    }, e2.prototype.transformSync = function(e3, t2) {
      return this._runSync(e3, t2).transform;
    }, e2.prototype.process = function(e3, t2) {
      var n2 = this;
      return this._run(e3, t2).then(function(e4) {
        return e4.string || e4.root.toString(n2._stringifyOptions(t2));
      });
    }, e2.prototype.processSync = function(e3, t2) {
      var n2 = this._runSync(e3, t2);
      return n2.string || n2.root.toString(this._stringifyOptions(t2));
    }, e2;
  })();
}, 178214, (e, t, n) => {
  "use strict";
  var r, i, o = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), s = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true }), n.unescapeValue = g;
  var a = s(e.r(834688)), l = s(e.r(567824)), c = s(e.r(724028)), u = e.r(428418), d = e.r(494739), f = /^('|")([^]*)\1$/, p = d(function() {
  }, "Assigning an attribute a value containing characters that might need to be escaped is deprecated. Call attribute.setValue() instead."), h = d(function() {
  }, "Assigning attr.quoted is deprecated and has no effect. Assign to attr.quoteMark instead."), m = d(function() {
  }, "Constructing an Attribute selector with a value without specifying quoteMark is deprecated. Note: The value should be unescaped now.");
  function g(e2) {
    var t2 = false, n2 = null, r2 = e2, i2 = r2.match(f);
    return i2 && (n2 = i2[1], r2 = i2[2]), (r2 = (0, l.default)(r2)) !== e2 && (t2 = true), { deprecatedUsage: t2, unescaped: r2, quoteMark: n2 };
  }
  n.default = (function(e2) {
    function t2(t3) {
      void 0 === t3 && (t3 = {});
      var n2 = e2.call(this, (function(e3) {
        if (void 0 !== e3.quoteMark || void 0 === e3.value) return e3;
        m();
        var t4 = g(e3.value), n3 = t4.quoteMark, r2 = t4.unescaped;
        return e3.raws || (e3.raws = {}), void 0 === e3.raws.value && (e3.raws.value = e3.value), e3.value = r2, e3.quoteMark = n3, e3;
      })(t3)) || this;
      return n2.type = u.ATTRIBUTE, n2.raws = n2.raws || {}, Object.defineProperty(n2.raws, "unquoted", { get: d(function() {
        return n2.value;
      }, "attr.raws.unquoted is deprecated. Call attr.value instead."), set: d(function() {
        return n2.value;
      }, "Setting attr.raws.unquoted is deprecated and has no effect. attr.value is unescaped by default now.") }), n2._constructed = true, n2;
    }
    return o(t2, e2), t2.prototype.getQuotedValue = function(e3) {
      void 0 === e3 && (e3 = {});
      var t3 = v[this._determineQuoteMark(e3)];
      return (0, a.default)(this._value, t3);
    }, t2.prototype._determineQuoteMark = function(e3) {
      return e3.smart ? this.smartQuoteMark(e3) : this.preferredQuoteMark(e3);
    }, t2.prototype.setValue = function(e3, t3) {
      void 0 === t3 && (t3 = {}), this._value = e3, this._quoteMark = this._determineQuoteMark(t3), this._syncRawValue();
    }, t2.prototype.smartQuoteMark = function(e3) {
      var n2 = this.value, r2 = n2.replace(/[^']/g, "").length, i2 = n2.replace(/[^"]/g, "").length;
      if (r2 + i2 === 0) {
        var o2 = (0, a.default)(n2, { isIdentifier: true });
        if (o2 === n2) return t2.NO_QUOTE;
        var s2 = this.preferredQuoteMark(e3);
        if (s2 === t2.NO_QUOTE) {
          var l2 = this.quoteMark || e3.quoteMark || t2.DOUBLE_QUOTE, c2 = v[l2];
          if ((0, a.default)(n2, c2).length < o2.length) return l2;
        }
        return s2;
      }
      return i2 === r2 ? this.preferredQuoteMark(e3) : i2 < r2 ? t2.DOUBLE_QUOTE : t2.SINGLE_QUOTE;
    }, t2.prototype.preferredQuoteMark = function(e3) {
      var n2 = e3.preferCurrentQuoteMark ? this.quoteMark : e3.quoteMark;
      return void 0 === n2 && (n2 = e3.preferCurrentQuoteMark ? e3.quoteMark : this.quoteMark), void 0 === n2 && (n2 = t2.DOUBLE_QUOTE), n2;
    }, Object.defineProperty(t2.prototype, "quoted", { get: function() {
      var e3 = this.quoteMark;
      return "'" === e3 || '"' === e3;
    }, set: function(e3) {
      h();
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "quoteMark", { get: function() {
      return this._quoteMark;
    }, set: function(e3) {
      if (!this._constructed) {
        this._quoteMark = e3;
        return;
      }
      this._quoteMark !== e3 && (this._quoteMark = e3, this._syncRawValue());
    }, enumerable: false, configurable: true }), t2.prototype._syncRawValue = function() {
      var e3 = (0, a.default)(this._value, v[this.quoteMark]);
      e3 === this._value ? this.raws && delete this.raws.value : this.raws.value = e3;
    }, Object.defineProperty(t2.prototype, "qualifiedAttribute", { get: function() {
      return this.qualifiedName(this.raws.attribute || this.attribute);
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "insensitiveFlag", { get: function() {
      return this.insensitive ? "i" : "";
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "value", { get: function() {
      return this._value;
    }, set: function(e3) {
      if (this._constructed) {
        var t3 = g(e3), n2 = t3.deprecatedUsage, r2 = t3.unescaped, i2 = t3.quoteMark;
        n2 && p(), (r2 !== this._value || i2 !== this._quoteMark) && (this._value = r2, this._quoteMark = i2, this._syncRawValue());
      } else this._value = e3;
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "insensitive", { get: function() {
      return this._insensitive;
    }, set: function(e3) {
      !e3 && (this._insensitive = false, this.raws && ("I" === this.raws.insensitiveFlag || "i" === this.raws.insensitiveFlag) && (this.raws.insensitiveFlag = void 0)), this._insensitive = e3;
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "attribute", { get: function() {
      return this._attribute;
    }, set: function(e3) {
      this._handleEscapes("attribute", e3), this._attribute = e3;
    }, enumerable: false, configurable: true }), t2.prototype._handleEscapes = function(e3, t3) {
      if (this._constructed) {
        var n2 = (0, a.default)(t3, { isIdentifier: true });
        n2 !== t3 ? this.raws[e3] = n2 : delete this.raws[e3];
      }
    }, t2.prototype._spacesFor = function(e3) {
      return Object.assign({ before: "", after: "" }, this.spaces[e3] || {}, this.raws.spaces && this.raws.spaces[e3] || {});
    }, t2.prototype._stringFor = function(e3, t3, n2) {
      void 0 === t3 && (t3 = e3), void 0 === n2 && (n2 = x);
      var r2 = this._spacesFor(t3);
      return n2(this.stringifyProperty(e3), r2);
    }, t2.prototype.offsetOf = function(e3) {
      var t3 = 1, n2 = this._spacesFor("attribute");
      if (t3 += n2.before.length, "namespace" === e3 || "ns" === e3) return this.namespace ? t3 : -1;
      if ("attributeNS" === e3 || (t3 += this.namespaceString.length, this.namespace && (t3 += 1), "attribute" === e3)) return t3;
      t3 += this.stringifyProperty("attribute").length, t3 += n2.after.length;
      var r2 = this._spacesFor("operator");
      t3 += r2.before.length;
      var i2 = this.stringifyProperty("operator");
      if ("operator" === e3) return i2 ? t3 : -1;
      t3 += i2.length, t3 += r2.after.length;
      var o2 = this._spacesFor("value");
      t3 += o2.before.length;
      var s2 = this.stringifyProperty("value");
      return "value" === e3 ? s2 ? t3 : -1 : (t3 += s2.length, t3 += o2.after.length, t3 += this._spacesFor("insensitive").before.length, "insensitive" === e3 && this.insensitive) ? t3 : -1;
    }, t2.prototype.toString = function() {
      var e3 = this, t3 = [this.rawSpaceBefore, "["];
      return t3.push(this._stringFor("qualifiedAttribute", "attribute")), this.operator && (this.value || "" === this.value) && (t3.push(this._stringFor("operator")), t3.push(this._stringFor("value")), t3.push(this._stringFor("insensitiveFlag", "insensitive", function(t4, n2) {
        return !(t4.length > 0) || e3.quoted || 0 !== n2.before.length || e3.spaces.value && e3.spaces.value.after || (n2.before = " "), x(t4, n2);
      }))), t3.push("]"), t3.push(this.rawSpaceAfter), t3.join("");
    }, t2.NO_QUOTE = null, t2.SINGLE_QUOTE = "'", t2.DOUBLE_QUOTE = '"', t2;
  })(c.default);
  var v = ((i = { "'": { quotes: "single", wrap: true }, '"': { quotes: "double", wrap: true } })[null] = { isIdentifier: true }, i);
  function x(e2, t2) {
    return "".concat(t2.before).concat(e2).concat(t2.after);
  }
}, 874946, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(834688)), a = e.r(219024), l = o(e.r(704915)), c = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = c.CLASS, n2._constructed = true, n2;
    }
    return i(t2, e2), Object.defineProperty(t2.prototype, "value", { get: function() {
      return this._value;
    }, set: function(e3) {
      if (this._constructed) {
        var t3 = (0, s.default)(e3, { isIdentifier: true });
        t3 !== e3 ? ((0, a.ensureObject)(this, "raws"), this.raws.value = t3) : this.raws && delete this.raws.value;
      }
      this._value = e3;
    }, enumerable: false, configurable: true }), t2.prototype.valueToString = function() {
      return "." + e2.prototype.valueToString.call(this);
    }, t2;
  })(l.default);
}, 530544, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(704915)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.COMBINATOR, n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 54286, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(704915)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.COMMENT, n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 319355, (e, t, n) => {
  "use strict";
  var r = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true }), n.universal = n.tag = n.string = n.selector = n.root = n.pseudo = n.nesting = n.id = n.comment = n.combinator = n.className = n.attribute = void 0;
  var i = r(e.r(178214)), o = r(e.r(874946)), s = r(e.r(530544)), a = r(e.r(54286)), l = r(e.r(139307)), c = r(e.r(394382)), u = r(e.r(373194)), d = r(e.r(268177)), f = r(e.r(187952)), p = r(e.r(628525)), h = r(e.r(476722)), m = r(e.r(418584));
  n.attribute = function(e2) {
    return new i.default(e2);
  }, n.className = function(e2) {
    return new o.default(e2);
  }, n.combinator = function(e2) {
    return new s.default(e2);
  }, n.comment = function(e2) {
    return new a.default(e2);
  }, n.id = function(e2) {
    return new l.default(e2);
  }, n.nesting = function(e2) {
    return new c.default(e2);
  }, n.pseudo = function(e2) {
    return new u.default(e2);
  }, n.root = function(e2) {
    return new d.default(e2);
  }, n.selector = function(e2) {
    return new f.default(e2);
  }, n.string = function(e2) {
    return new p.default(e2);
  }, n.tag = function(e2) {
    return new h.default(e2);
  }, n.universal = function(e2) {
    return new m.default(e2);
  };
}, 327315, (e, t, n) => {
  "use strict";
  var r, i, o = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), s = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), a = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), l = e.e && e.e.__importStar || (i = function(e2) {
    return (i = Object.getOwnPropertyNames || function(e3) {
      var t2 = [];
      for (var n2 in e3) Object.prototype.hasOwnProperty.call(e3, n2) && (t2[t2.length] = n2);
      return t2;
    })(e2);
  }, function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var n2 = i(e2), r2 = 0; r2 < n2.length; r2++) "default" !== n2[r2] && s(t2, e2, n2[r2]);
    return a(t2, e2), t2;
  }), c = e.e && e.e.__values || function(e2) {
    var t2 = "function" == typeof Symbol && Symbol.iterator, n2 = t2 && e2[t2], r2 = 0;
    if (n2) return n2.call(e2);
    if (e2 && "number" == typeof e2.length) return { next: function() {
      return e2 && r2 >= e2.length && (e2 = void 0), { value: e2 && e2[r2++], done: !e2 };
    } };
    throw TypeError(t2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }, u = e.e && e.e.__read || function(e2, t2) {
    var n2 = "function" == typeof Symbol && e2[Symbol.iterator];
    if (!n2) return e2;
    var r2, i2, o2 = n2.call(e2), s2 = [];
    try {
      for (; (void 0 === t2 || t2-- > 0) && !(r2 = o2.next()).done; ) s2.push(r2.value);
    } catch (e3) {
      i2 = { error: e3 };
    } finally {
      try {
        r2 && !r2.done && (n2 = o2.return) && n2.call(o2);
      } finally {
        if (i2) throw i2.error;
      }
    }
    return s2;
  }, d = e.e && e.e.__spreadArray || function(e2, t2, n2) {
    if (n2 || 2 == arguments.length) for (var r2, i2 = 0, o2 = t2.length; i2 < o2; i2++) !r2 && i2 in t2 || (r2 || (r2 = Array.prototype.slice.call(t2, 0, i2)), r2[i2] = t2[i2]);
    return e2.concat(r2 || Array.prototype.slice.call(t2));
  }, f = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var p = e.r(219024), h = f(e.r(704915)), m = l(e.r(428418));
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.nodes || (n2.nodes = []), n2;
    }
    return o(t2, e2), t2.prototype.append = function(e3) {
      return e3.parent = this, this.nodes.push(e3), this;
    }, t2.prototype.prepend = function(e3) {
      for (var t3 in e3.parent = this, this.nodes.unshift(e3), this.indexes) this.indexes[t3]++;
      return this;
    }, t2.prototype.at = function(e3) {
      return this.nodes[e3];
    }, t2.prototype.index = function(e3) {
      return "number" == typeof e3 ? e3 : this.nodes.indexOf(e3);
    }, Object.defineProperty(t2.prototype, "first", { get: function() {
      return this.at(0);
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "last", { get: function() {
      return this.at(this.length - 1);
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "length", { get: function() {
      return this.nodes.length;
    }, enumerable: false, configurable: true }), t2.prototype.removeChild = function(e3) {
      var t3;
      for (var n2 in e3 = this.index(e3), this.at(e3).parent = void 0, this.nodes.splice(e3, 1), this.indexes) (t3 = this.indexes[n2]) >= e3 && (this.indexes[n2] = t3 - 1);
      return this;
    }, t2.prototype.removeAll = function() {
      var e3, t3;
      try {
        for (var n2 = c(this.nodes), r2 = n2.next(); !r2.done; r2 = n2.next()) r2.value.parent = void 0;
      } catch (t4) {
        e3 = { error: t4 };
      } finally {
        try {
          r2 && !r2.done && (t3 = n2.return) && t3.call(n2);
        } finally {
          if (e3) throw e3.error;
        }
      }
      return this.nodes = [], this;
    }, t2.prototype.empty = function() {
      return this.removeAll();
    }, t2.prototype.insertAfter = function(e3, t3) {
      t3.parent = this;
      for (var n2, r2, i2 = this.index(e3), o2 = [], s2 = 2; s2 < arguments.length; s2++) o2.push(arguments[s2]);
      for (var a2 in (n2 = this.nodes).splice.apply(n2, d([i2 + 1, 0, t3], u(o2), false)), t3.parent = this, this.indexes) i2 < (r2 = this.indexes[a2]) && (this.indexes[a2] = r2 + arguments.length - 1);
      return this;
    }, t2.prototype.insertBefore = function(e3, t3) {
      t3.parent = this;
      for (var n2, r2, i2 = this.index(e3), o2 = [], s2 = 2; s2 < arguments.length; s2++) o2.push(arguments[s2]);
      for (var a2 in (n2 = this.nodes).splice.apply(n2, d([i2, 0, t3], u(o2), false)), t3.parent = this, this.indexes) (r2 = this.indexes[a2]) >= i2 && (this.indexes[a2] = r2 + arguments.length - 1);
      return this;
    }, t2.prototype._findChildAtPosition = function(e3, t3) {
      var n2 = void 0;
      return this.each(function(r2) {
        if (r2.atPosition) {
          var i2 = r2.atPosition(e3, t3);
          if (i2) return n2 = i2, false;
        } else if (r2.isAtPosition(e3, t3)) return n2 = r2, false;
      }), n2;
    }, t2.prototype.atPosition = function(e3, t3) {
      return this.isAtPosition(e3, t3) ? this._findChildAtPosition(e3, t3) || this : void 0;
    }, t2.prototype._inferEndPosition = function() {
      this.last && this.last.source && this.last.source.end && (this.source = this.source || {}, this.source.end = this.source.end || {}, Object.assign(this.source.end, this.last.source.end));
    }, t2.prototype.each = function(e3) {
      this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach++;
      var t3, n2, r2 = this.lastEach;
      if (this.indexes[r2] = 0, this.length) {
        for (; this.indexes[r2] < this.length && (t3 = this.indexes[r2], false !== (n2 = e3(this.at(t3), t3))); ) this.indexes[r2] += 1;
        if (delete this.indexes[r2], false === n2) return false;
      }
    }, t2.prototype.walk = function(e3, t3) {
      if (void 0 === t3 && (t3 = 0), t3 > p.MAX_NESTING_DEPTH) throw Error("Cannot walk selector: nesting depth exceeds the maximum of ".concat(p.MAX_NESTING_DEPTH, "."));
      return this.each(function(n2, r2) {
        var i2 = e3(n2, r2);
        if (false !== i2 && n2.length && (i2 = n2.walk(e3, t3 + 1)), false === i2) return false;
      });
    }, t2.prototype.walkAttributes = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.ATTRIBUTE) return e3.call(t3, n2);
      });
    }, t2.prototype.walkClasses = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.CLASS) return e3.call(t3, n2);
      });
    }, t2.prototype.walkCombinators = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.COMBINATOR) return e3.call(t3, n2);
      });
    }, t2.prototype.walkComments = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.COMMENT) return e3.call(t3, n2);
      });
    }, t2.prototype.walkIds = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.ID) return e3.call(t3, n2);
      });
    }, t2.prototype.walkNesting = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.NESTING) return e3.call(t3, n2);
      });
    }, t2.prototype.walkPseudos = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.PSEUDO) return e3.call(t3, n2);
      });
    }, t2.prototype.walkTags = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.TAG) return e3.call(t3, n2);
      });
    }, t2.prototype.walkUniversals = function(e3) {
      var t3 = this;
      return this.walk(function(n2) {
        if (n2.type === m.UNIVERSAL) return e3.call(t3, n2);
      });
    }, t2.prototype.split = function(e3) {
      var t3 = this, n2 = [];
      return this.reduce(function(r2, i2, o2) {
        var s2 = e3.call(t3, i2);
        return n2.push(i2), s2 ? (r2.push(n2), n2 = []) : o2 === t3.length - 1 && r2.push(n2), r2;
      }, []);
    }, t2.prototype.map = function(e3) {
      return this.nodes.map(e3);
    }, t2.prototype.reduce = function(e3, t3) {
      return this.nodes.reduce(e3, t3);
    }, t2.prototype.every = function(e3) {
      return this.nodes.every(e3);
    }, t2.prototype.some = function(e3) {
      return this.nodes.some(e3);
    }, t2.prototype.filter = function(e3) {
      return this.nodes.filter(e3);
    }, t2.prototype.sort = function(e3) {
      return this.nodes.sort(e3);
    }, t2.prototype.toString = function(e3) {
      return void 0 === e3 && (e3 = {}), this._stringify(e3, 0, (0, p.resolveMaxNestingDepth)(e3.maxNestingDepth));
    }, t2.prototype._stringify = function(e3, t3, n2) {
      var r2 = this;
      return this.map(function(i2) {
        return r2._stringifyChild(i2, e3, t3, n2);
      }).join("");
    }, t2.prototype._stringifyChild = function(e3, t3, n2, r2) {
      return "function" == typeof e3._stringify ? e3._stringify(t3, n2, r2) : String(e3);
    }, t2;
  })(h.default);
}, 295372, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.isUniversal = n.isTag = n.isString = n.isSelector = n.isRoot = n.isPseudo = n.isNesting = n.isIdentifier = n.isComment = n.isCombinator = n.isClassName = n.isAttribute = void 0, n.isNode = s, n.isPseudoElement = l, n.isPseudoClass = function(e2) {
    return (0, n.isPseudo)(e2) && !l(e2);
  }, n.isContainer = function(e2) {
    return !!(s(e2) && e2.walk);
  }, n.isNamespace = function(e2) {
    return (0, n.isAttribute)(e2) || (0, n.isTag)(e2);
  };
  var r, i = e.r(428418), o = ((r = {})[i.ATTRIBUTE] = true, r[i.CLASS] = true, r[i.COMBINATOR] = true, r[i.COMMENT] = true, r[i.ID] = true, r[i.NESTING] = true, r[i.PSEUDO] = true, r[i.ROOT] = true, r[i.SELECTOR] = true, r[i.STRING] = true, r[i.TAG] = true, r[i.UNIVERSAL] = true, r);
  function s(e2) {
    return "object" == typeof e2 && o[e2.type];
  }
  function a(e2, t2) {
    return s(t2) && t2.type === e2;
  }
  function l(e2) {
    return (0, n.isPseudo)(e2) && e2.value && (e2.value.startsWith("::") || ":before" === e2.value.toLowerCase() || ":after" === e2.value.toLowerCase() || ":first-letter" === e2.value.toLowerCase() || ":first-line" === e2.value.toLowerCase());
  }
  n.isAttribute = a.bind(null, i.ATTRIBUTE), n.isClassName = a.bind(null, i.CLASS), n.isCombinator = a.bind(null, i.COMBINATOR), n.isComment = a.bind(null, i.COMMENT), n.isIdentifier = a.bind(null, i.ID), n.isNesting = a.bind(null, i.NESTING), n.isPseudo = a.bind(null, i.PSEUDO), n.isRoot = a.bind(null, i.ROOT), n.isSelector = a.bind(null, i.SELECTOR), n.isString = a.bind(null, i.STRING), n.isTag = a.bind(null, i.TAG), n.isUniversal = a.bind(null, i.UNIVERSAL);
}, 139307, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(704915)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.ID, n2;
    }
    return i(t2, e2), t2.prototype.valueToString = function() {
      return "#" + e2.prototype.valueToString.call(this);
    }, t2;
  })(s.default);
}, 726454, (e, t, n) => {
  "use strict";
  var r = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), i = e.e && e.e.__exportStar || function(e2, t2) {
    for (var n2 in e2) "default" === n2 || Object.prototype.hasOwnProperty.call(t2, n2) || r(t2, e2, n2);
  };
  Object.defineProperty(n, "__esModule", { value: true }), i(e.r(428418), n), i(e.r(319355), n), i(e.r(295372), n);
}, 724028, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(834688)), a = e.r(219024);
  n.default = (function(e2) {
    function t2() {
      return null !== e2 && e2.apply(this, arguments) || this;
    }
    return i(t2, e2), Object.defineProperty(t2.prototype, "namespace", { get: function() {
      return this._namespace;
    }, set: function(e3) {
      if (true === e3 || "*" === e3 || "&" === e3) {
        this._namespace = e3, this.raws && delete this.raws.namespace;
        return;
      }
      var t3 = (0, s.default)(e3, { isIdentifier: true });
      this._namespace = e3, t3 !== e3 ? ((0, a.ensureObject)(this, "raws"), this.raws.namespace = t3) : this.raws && delete this.raws.namespace;
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "ns", { get: function() {
      return this._namespace;
    }, set: function(e3) {
      this.namespace = e3;
    }, enumerable: false, configurable: true }), Object.defineProperty(t2.prototype, "namespaceString", { get: function() {
      if (!this.namespace) return "";
      var e3 = this.stringifyProperty("namespace");
      return true === e3 ? "" : e3;
    }, enumerable: false, configurable: true }), t2.prototype.qualifiedName = function(e3) {
      return this.namespace ? "".concat(this.namespaceString, "|").concat(e3) : e3;
    }, t2.prototype.valueToString = function() {
      return this.qualifiedName(e2.prototype.valueToString.call(this));
    }, t2;
  })(o(e.r(704915)).default);
}, 394382, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(704915)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.NESTING, n2.value = "&", n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 704915, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var r = e.r(219024), i = function(e2, t2, n2) {
    if (void 0 === n2 && (n2 = 0), n2 > r.MAX_NESTING_DEPTH) throw Error("Cannot clone selector: nesting depth exceeds the maximum of ".concat(r.MAX_NESTING_DEPTH, "."));
    if ("object" != typeof e2 || null === e2) return e2;
    var o = new e2.constructor();
    for (var s in e2) if (e2.hasOwnProperty(s)) {
      var a = e2[s], l = typeof a;
      "parent" === s && "object" === l ? t2 && (o[s] = t2) : a instanceof Array ? o[s] = a.map(function(e3) {
        return i(e3, o, n2 + 1);
      }) : o[s] = i(a, o, n2 + 1);
    }
    return o;
  };
  n.default = (function() {
    function e2(e3) {
      void 0 === e3 && (e3 = {}), Object.assign(this, e3), this.spaces = this.spaces || {}, this.spaces.before = this.spaces.before || "", this.spaces.after = this.spaces.after || "";
    }
    return e2.prototype.remove = function() {
      return this.parent && this.parent.removeChild(this), this.parent = void 0, this;
    }, e2.prototype.replaceWith = function() {
      if (this.parent) {
        for (var e3 in arguments) this.parent.insertBefore(this, arguments[e3]);
        this.remove();
      }
      return this;
    }, e2.prototype.next = function() {
      return this.parent.at(this.parent.index(this) + 1);
    }, e2.prototype.prev = function() {
      return this.parent.at(this.parent.index(this) - 1);
    }, e2.prototype.clone = function(e3) {
      void 0 === e3 && (e3 = {});
      var t2 = i(this);
      for (var n2 in e3) t2[n2] = e3[n2];
      return t2;
    }, e2.prototype.appendToPropertyAndEscape = function(e3, t2, n2) {
      this.raws || (this.raws = {});
      var r2 = this[e3], i2 = this.raws[e3];
      this[e3] = r2 + t2, i2 || n2 !== t2 ? this.raws[e3] = (i2 || r2) + n2 : delete this.raws[e3];
    }, e2.prototype.setPropertyAndEscape = function(e3, t2, n2) {
      this.raws || (this.raws = {}), this[e3] = t2, this.raws[e3] = n2;
    }, e2.prototype.setPropertyWithoutEscape = function(e3, t2) {
      this[e3] = t2, this.raws && delete this.raws[e3];
    }, e2.prototype.isAtPosition = function(e3, t2) {
      if (this.source && this.source.start && this.source.end) return !(this.source.start.line > e3) && !(this.source.end.line < e3) && (this.source.start.line !== e3 || !(this.source.start.column > t2)) && (this.source.end.line !== e3 || !(this.source.end.column < t2));
    }, e2.prototype.stringifyProperty = function(e3) {
      return this.raws && this.raws[e3] || this[e3];
    }, Object.defineProperty(e2.prototype, "rawSpaceBefore", { get: function() {
      var e3 = this.raws && this.raws.spaces && this.raws.spaces.before;
      return void 0 === e3 && (e3 = this.spaces && this.spaces.before), e3 || "";
    }, set: function(e3) {
      (0, r.ensureObject)(this, "raws", "spaces"), this.raws.spaces.before = e3;
    }, enumerable: false, configurable: true }), Object.defineProperty(e2.prototype, "rawSpaceAfter", { get: function() {
      var e3 = this.raws && this.raws.spaces && this.raws.spaces.after;
      return void 0 === e3 && (e3 = this.spaces.after), e3 || "";
    }, set: function(e3) {
      (0, r.ensureObject)(this, "raws", "spaces"), this.raws.spaces.after = e3;
    }, enumerable: false, configurable: true }), e2.prototype.valueToString = function() {
      return String(this.stringifyProperty("value"));
    }, e2.prototype.toString = function() {
      return [this.rawSpaceBefore, this.valueToString(), this.rawSpaceAfter].join("");
    }, e2.prototype._stringify = function() {
      return this.toString();
    }, e2;
  })();
}, 373194, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(327315)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.PSEUDO, n2;
    }
    return i(t2, e2), t2.prototype._stringify = function(e3, t3, n2) {
      var r2 = this;
      if (t3 >= n2) throw Error("Cannot serialize selector: nesting depth exceeds the maximum of ".concat(n2, "."));
      var i2 = this.length ? "(" + this.map(function(i3) {
        return r2._stringifyChild(i3, e3, t3 + 1, n2);
      }).join(",") + ")" : "";
      return [this.rawSpaceBefore, this.stringifyProperty("value"), i2, this.rawSpaceAfter].join("");
    }, t2;
  })(s.default);
}, 268177, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(327315)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.ROOT, n2;
    }
    return i(t2, e2), t2.prototype._stringify = function(e3, t3, n2) {
      var r2 = this, i2 = this.reduce(function(i3, o2) {
        return i3.push(r2._stringifyChild(o2, e3, t3, n2)), i3;
      }, []).join(",");
      return this.trailingComma ? i2 + "," : i2;
    }, t2.prototype.error = function(e3, t3) {
      return this._error ? this._error(e3, t3) : Error(e3);
    }, Object.defineProperty(t2.prototype, "errorGenerator", { set: function(e3) {
      this._error = e3;
    }, enumerable: false, configurable: true }), t2;
  })(s.default);
}, 187952, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(327315)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.SELECTOR, n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 628525, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + l(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(704915)), a = e.r(428418), l = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.STRING, n2;
    }
    return i(t2, e2), t2;
  })(s.default);
  n.default = l;
}, 476722, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(724028)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.TAG, n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 428418, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.UNIVERSAL = n.ATTRIBUTE = n.CLASS = n.COMBINATOR = n.COMMENT = n.ID = n.NESTING = n.PSEUDO = n.ROOT = n.SELECTOR = n.STRING = n.TAG = void 0, n.TAG = "tag", n.STRING = "string", n.SELECTOR = "selector", n.ROOT = "root", n.PSEUDO = "pseudo", n.NESTING = "nesting", n.ID = "id", n.COMMENT = "comment", n.COMBINATOR = "combinator", n.CLASS = "class", n.ATTRIBUTE = "attribute", n.UNIVERSAL = "universal";
}, 418584, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__extends || (r = function(e2, t2) {
    return (r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  }, function(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    r(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }), o = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true });
  var s = o(e.r(724028)), a = e.r(428418);
  n.default = (function(e2) {
    function t2(t3) {
      var n2 = e2.call(this, t3) || this;
      return n2.type = a.UNIVERSAL, n2.value = "*", n2;
    }
    return i(t2, e2), t2;
  })(s.default);
}, 531544, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.default = function(e2) {
    return e2.sort(function(e3, t2) {
      return e3 - t2;
    });
  };
}, 516128, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.combinator = n.word = n.comment = n.str = n.tab = n.newline = n.feed = n.cr = n.backslash = n.bang = n.slash = n.doubleQuote = n.singleQuote = n.space = n.greaterThan = n.pipe = n.equals = n.plus = n.caret = n.tilde = n.dollar = n.closeSquare = n.openSquare = n.closeParenthesis = n.openParenthesis = n.semicolon = n.colon = n.comma = n.at = n.asterisk = n.ampersand = void 0, n.ampersand = 38, n.asterisk = 42, n.at = 64, n.comma = 44, n.colon = 58, n.semicolon = 59, n.openParenthesis = 40, n.closeParenthesis = 41, n.openSquare = 91, n.closeSquare = 93, n.dollar = 36, n.tilde = 126, n.caret = 94, n.plus = 43, n.equals = 61, n.pipe = 124, n.greaterThan = 62, n.space = 32, n.singleQuote = 39, n.doubleQuote = 34, n.slash = 47, n.bang = 33, n.backslash = 92, n.cr = 13, n.feed = 12, n.newline = 10, n.tab = 9, n.str = n.singleQuote, n.comment = -1, n.word = -2, n.combinator = -3;
}, 279224, (e, t, n) => {
  "use strict";
  var r, i, o, s = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), a = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), l = e.e && e.e.__importStar || (r = function(e2) {
    return (r = Object.getOwnPropertyNames || function(e3) {
      var t2 = [];
      for (var n2 in e3) Object.prototype.hasOwnProperty.call(e3, n2) && (t2[t2.length] = n2);
      return t2;
    })(e2);
  }, function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var n2 = r(e2), i2 = 0; i2 < n2.length; i2++) "default" !== n2[i2] && s(t2, e2, n2[i2]);
    return a(t2, e2), t2;
  });
  Object.defineProperty(n, "__esModule", { value: true }), n.FIELDS = void 0, n.default = function(e2) {
    var t2, n2, r2, i2, o2, s2, a2, l2, p2, h2, m, g, v = [], x = e2.css.valueOf(), y = x.length, b = -1, k = 1, j = 0, S = 0;
    function C(t3, n3) {
      if (e2.safe) x += n3, l2 = x.length - 1;
      else throw e2.error("Unclosed " + t3, k, j - b, j);
    }
    for (; j < y; ) {
      switch ((t2 = x.charCodeAt(j)) === c.newline && (b = j, k += 1), t2) {
        case c.space:
        case c.tab:
        case c.newline:
        case c.cr:
        case c.feed:
          l2 = j;
          do
            l2 += 1, (t2 = x.charCodeAt(l2)) === c.newline && (b = l2, k += 1);
          while (t2 === c.space || t2 === c.newline || t2 === c.tab || t2 === c.cr || t2 === c.feed);
          g = c.space, r2 = k, n2 = l2 - b - 1, S = l2;
          break;
        case c.plus:
        case c.greaterThan:
        case c.tilde:
        case c.pipe:
          l2 = j;
          do
            l2 += 1, t2 = x.charCodeAt(l2);
          while (t2 === c.plus || t2 === c.greaterThan || t2 === c.tilde || t2 === c.pipe);
          g = c.combinator, r2 = k, n2 = j - b, S = l2;
          break;
        case c.asterisk:
        case c.ampersand:
        case c.bang:
        case c.comma:
        case c.equals:
        case c.dollar:
        case c.caret:
        case c.openSquare:
        case c.closeSquare:
        case c.colon:
        case c.semicolon:
        case c.openParenthesis:
        case c.closeParenthesis:
          l2 = j, g = t2, r2 = k, n2 = j - b, S = l2 + 1;
          break;
        case c.singleQuote:
        case c.doubleQuote:
          m = t2 === c.singleQuote ? "'" : '"', l2 = j;
          do
            for (i2 = false, -1 === (l2 = x.indexOf(m, l2 + 1)) && C("quote", m), o2 = l2; x.charCodeAt(o2 - 1) === c.backslash; ) o2 -= 1, i2 = !i2;
          while (i2);
          g = c.str, r2 = k, n2 = j - b, S = l2 + 1;
          break;
        default:
          t2 === c.slash && x.charCodeAt(j + 1) === c.asterisk ? (0 === (l2 = x.indexOf("*/", j + 2) + 1) && C("comment", "*/"), (s2 = (a2 = x.slice(j, l2 + 1).split("\n")).length - 1) > 0 ? (p2 = k + s2, h2 = l2 - a2[s2].length) : (p2 = k, h2 = b), g = c.comment, k = p2, r2 = p2, n2 = l2 - h2) : t2 === c.slash ? (l2 = j, g = t2, r2 = k, n2 = j - b, S = l2 + 1) : (l2 = (function(e3, t3) {
            var n3, r3 = t3;
            do {
              if (d[n3 = e3.charCodeAt(r3)]) break;
              n3 === c.backslash ? r3 = (function(e4, t4) {
                var n4 = t4, r4 = e4.charCodeAt(n4 + 1);
                if (u[r4]) ;
                else if (f[r4]) {
                  var i3 = 0;
                  do
                    n4++, i3++, r4 = e4.charCodeAt(n4 + 1);
                  while (f[r4] && i3 < 6);
                  i3 < 6 && r4 === c.space && n4++;
                } else n4++;
                return n4;
              })(e3, r3) + 1 : r3++;
            } while (r3 < e3.length);
            return r3 - 1;
          })(x, j), g = c.word, r2 = k, n2 = l2 - b), S = l2 + 1;
      }
      v.push([g, k, j - b, r2, n2, j, S]), h2 && (b = h2, h2 = null), j = S;
    }
    return v;
  };
  for (var c = l(e.r(516128)), u = ((i = {})[c.tab] = true, i[c.newline] = true, i[c.cr] = true, i[c.feed] = true, i), d = ((o = {})[c.space] = true, o[c.tab] = true, o[c.newline] = true, o[c.cr] = true, o[c.feed] = true, o[c.ampersand] = true, o[c.asterisk] = true, o[c.bang] = true, o[c.comma] = true, o[c.colon] = true, o[c.semicolon] = true, o[c.openParenthesis] = true, o[c.closeParenthesis] = true, o[c.openSquare] = true, o[c.closeSquare] = true, o[c.singleQuote] = true, o[c.doubleQuote] = true, o[c.plus] = true, o[c.pipe] = true, o[c.tilde] = true, o[c.greaterThan] = true, o[c.equals] = true, o[c.dollar] = true, o[c.caret] = true, o[c.slash] = true, o), f = {}, p = "0123456789abcdefABCDEF", h = 0; h < p.length; h++) f[p.charCodeAt(h)] = true;
  n.FIELDS = { TYPE: 0, START_LINE: 1, START_COL: 2, END_LINE: 3, END_COL: 4, START_POS: 5, END_POS: 6 };
}, 454083, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.default = function(e2) {
    for (var t2 = [], n2 = 1; n2 < arguments.length; n2++) t2[n2 - 1] = arguments[n2];
    for (; t2.length > 0; ) {
      var r = t2.shift();
      e2[r] || (e2[r] = {}), e2 = e2[r];
    }
  };
}, 70131, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.default = function(e2) {
    for (var t2 = [], n2 = 1; n2 < arguments.length; n2++) t2[n2 - 1] = arguments[n2];
    for (; t2.length > 0; ) {
      var r = t2.shift();
      if (!e2[r]) return;
      e2 = e2[r];
    }
    return e2;
  };
}, 219024, (e, t, n) => {
  "use strict";
  var r = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(n, "__esModule", { value: true }), n.MAX_NESTING_DEPTH = n.resolveMaxNestingDepth = n.stripComments = n.ensureObject = n.getProp = n.unesc = void 0;
  var i = e.r(567824);
  Object.defineProperty(n, "unesc", { enumerable: true, get: function() {
    return r(i).default;
  } });
  var o = e.r(70131);
  Object.defineProperty(n, "getProp", { enumerable: true, get: function() {
    return r(o).default;
  } });
  var s = e.r(454083);
  Object.defineProperty(n, "ensureObject", { enumerable: true, get: function() {
    return r(s).default;
  } });
  var a = e.r(39396);
  Object.defineProperty(n, "stripComments", { enumerable: true, get: function() {
    return r(a).default;
  } });
  var l = e.r(822114);
  Object.defineProperty(n, "resolveMaxNestingDepth", { enumerable: true, get: function() {
    return r(l).default;
  } }), Object.defineProperty(n, "MAX_NESTING_DEPTH", { enumerable: true, get: function() {
    return l.MAX_NESTING_DEPTH;
  } });
}, 822114, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.MAX_NESTING_DEPTH = void 0, n.default = function(e2) {
    return Number.isSafeInteger(e2) && e2 >= 0 ? e2 : n.MAX_NESTING_DEPTH;
  }, n.MAX_NESTING_DEPTH = 256;
}, 39396, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.default = function(e2) {
    for (var t2 = "", n2 = e2.indexOf("/*"), r = 0; n2 >= 0; ) {
      t2 += e2.slice(r, n2);
      var i = e2.indexOf("*/", n2 + 2);
      if (i < 0) return t2;
      r = i + 2, n2 = e2.indexOf("/*", r);
    }
    return t2 + e2.slice(r);
  };
}, 567824, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.default = function(e2) {
    if (!r.test(e2)) return e2;
    for (var t2 = "", n2 = 0; n2 < e2.length; n2++) {
      if ("\\" === e2[n2]) {
        var i = (function(e3) {
          for (var t3 = e3.toLowerCase(), n3 = "", r2 = false, i2 = 0; i2 < 6 && void 0 !== t3[i2]; i2++) {
            var o = t3.charCodeAt(i2), s = o >= 97 && o <= 102 || o >= 48 && o <= 57;
            if (r2 = 32 === o, !s) break;
            n3 += t3[i2];
          }
          if (0 !== n3.length) {
            var a = parseInt(n3, 16);
            return a >= 55296 && a <= 57343 || 0 === a || a > 1114111 ? ["\uFFFD", n3.length + +!!r2] : [String.fromCodePoint(a), n3.length + +!!r2];
          }
        })(e2.slice(n2 + 1, n2 + 7));
        if (void 0 !== i) {
          t2 += i[0], n2 += i[1];
          continue;
        }
        if ("\\" === e2[n2 + 1]) {
          t2 += "\\", n2++;
          continue;
        }
        e2.length === n2 + 1 && (t2 += e2[n2]);
        continue;
      }
      t2 += e2[n2];
    }
    return t2;
  };
  var r = /\\/;
}, 494739, (e, t, n) => {
  t.exports = function(e2, t2) {
    if (r("noDeprecation")) return e2;
    var n2 = false;
    return function() {
      if (!n2) {
        if (r("throwDeprecation")) throw Error(t2);
        r("traceDeprecation") ? console.trace(t2) : console.warn(t2), n2 = true;
      }
      return e2.apply(this, arguments);
    };
  };
  function r(t2) {
    try {
      if (!e.g.localStorage) return false;
    } catch (e2) {
      return false;
    }
    var n2 = e.g.localStorage[t2];
    return null != n2 && "true" === String(n2).toLowerCase();
  }
}, 817257, 113953, 420241, 869743, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(613616), r = e.i(892194), i = e.i(470645), o = e.i(198311), s = e.i(428624);
  let a = s.f.filmstrip, l = s.f.filmstrip - 1, c = { duration: 0.25 }, u = { duration: 0.25 }, d = "filmstrip-root", f = `.${d}`, p = "filmstrip-scroller", h = `.${p}`;
  e.s(["t", 0, c, "v", 0, u, "i", 0, l, "n", 0, d, "R", 0, f, "K", 0, p, "e", 0, h, "z", 0, a], 113953);
  let m = o.f.create(n.f);
  e.s(["f", 0, ({ side: e2, width: n2, animated: o2 = true, className: s2, children: l2, ...f2 }) => {
    let p2 = (0, r.W)("whiteAlpha.600", "whiteAlpha.100"), h2 = (0, r.W)("#F9FAFBDD", "elevation.2");
    return (0, t.jsx)(m, { className: (0, i.f)(d, s2), pos: "relative", direction: "column", zIndex: a, ...o2 ? { initial: { x: n2 * ("left" === e2 ? -1 : 1) + ("left" === e2 ? -16 : 16) }, animate: { x: 0, transition: c }, exit: { x: n2 * ("left" === e2 ? -1 : 1), transition: u } } : {}, borderRadius: "md", bg: h2, borderWidth: "1px", borderColor: p2, shadow: "lg", backdropFilter: "blur(20px)", maxHeight: "100%", ...f2, children: l2 });
  }], 817257);
  var g = e.i(428683), v = e.i(191788);
  let x = o.f.create(g.f);
  e.s(["f", 0, ({ className: e2, sx: n2, children: o2, ...s2 }) => {
    let a2 = (0, r.W)("blackAlpha.400", "whiteAlpha.500"), { colorMode: l2 } = (0, r.w)(), c2 = (0, v.useMemo)(() => {
      let e3;
      return { "--fs-item-border-color": (e3 = "dark" === l2) ? "var(--chakra-colors-whiteAlpha-300)" : "var(--chakra-colors-gray-200)", "--fs-item-box-shadow": "0 0 0 1px var(--fs-item-border-color)", "--fs-item-hover-box-shadow": "0 0 0 2px var(--fs-item-border-color)", "--fs-item-selected-ring-color": e3 ? "var(--chakra-colors-blue-300)" : "var(--chakra-colors-blue-600)", "--fs-item-active-ring-color": "var(--chakra-colors-blue-500)", "--fs-item-selected-ring-gap-color": e3 ? "var(--chakra-colors-gray-950)" : "var(--chakra-colors-white)", "--fs-item-selected-box-shadow": "0 0 0 1px var(--fs-item-selected-ring-gap-color), 0 0 0 4px var(--fs-item-selected-ring-color)", "--fs-nav-item-selected-box-shadow": "0 0 0 1px var(--fs-item-selected-ring-gap-color), 0 0 0 4px var(--fs-item-selected-ring-color)", "--fs-nav-item-active-box-shadow": "0 0 0 1px var(--fs-item-selected-ring-gap-color), 0 0 0 4px var(--fs-item-active-ring-color)", "--fs-text-item-selected-box-shadow": "0 0 0 2px var(--fs-item-selected-ring-color)", "--fs-text-item-active-box-shadow": "0 0 0 2px var(--fs-item-active-ring-color)", "--fs-item-selected-text-color": e3 ? "var(--chakra-colors-blue-200)" : "var(--chakra-colors-blue-500)", "--fs-item-active-card-number-color": e3 ? "var(--chakra-colors-blue-100)" : "var(--chakra-colors-blue-950)", "--fs-item-active-card-number-background-color": e3 ? "var(--chakra-colors-blue-900)" : "var(--chakra-colors-blue-100)", "--fs-item-active-card-number-hover-bg-color": e3 ? "var(--chakra-colors-blue-800)" : "var(--chakra-colors-blue-200)", "--fs-text-item-bg-color": e3 ? "var(--chakra-colors-gray-700)" : "var(--chakra-colors-gray-50)", "--fs-text-item-hover-bg-color": e3 ? "var(--chakra-colors-gray-600)" : "var(--chakra-colors-gray-100)", "--fs-text-item-active-bg-color": e3 ? "var(--chakra-colors-blue-800)" : "var(--chakra-colors-blue-50)", "--fs-text-item-active-hover-bg-color": e3 ? "var(--chakra-colors-blue-700)" : "var(--chakra-colors-blue-100)", "--fs-text-item-card-number-bg-color": e3 ? "var(--chakra-colors-gray-600)" : "var(--chakra-colors-gray-200)", "--fs-item-card-number-hover-bg-color": e3 ? "var(--chakra-colors-gray-500)" : "var(--chakra-colors-gray-300)" };
    }, [l2]);
    return (0, t.jsx)(x, { className: (0, i.f)(p, e2), layoutScroll: true, overflowY: "auto", position: "relative", p: "8px", pt: 0, css: c2, sx: { "&::-webkit-scrollbar": { opacity: 1, width: "5px" }, "&::-webkit-scrollbar-track": { opacity: 0, width: "5px" }, "&::-webkit-scrollbar-thumb": { background: a2, borderRadius: "full" }, ...n2 }, ...s2, children: o2 });
  }], 420241);
  var y = e.i(26087), b = e.i(710776), k = e.i(418755), j = e.i(85901), S = e.i(188407);
  let C = () => (0, S.Z)({ lg: 100, xl: 125, "2xl": 150 }) || 100;
  e.s(["F", 0, C, "j", 0, () => {
    let e2 = C(), t2 = (0, y.K)()?.filmstripPreviewWidth ?? e2, n2 = (0, k.g)(b.l), r2 = null !== n2 ? n2 : t2;
    return { previewWidth: r2, width: r2 + 40, fontSize: r2 / j.CONTENT_WIDTH_EM };
  }], 869743);
}, 395733, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(358280);
  e.s(["f", 0, () => ({ 100: (0, t.jsx)(n.O, { id: "xKi1hd" }), 200: (0, t.jsx)(n.O, { id: "c7s0mT" }), 300: (0, t.jsx)(n.O, { id: "4domrp" }), 400: (0, t.jsx)(n.O, { id: "3CTvmZ" }), 500: (0, t.jsx)(n.O, { id: "uDtGuX" }), 600: (0, t.jsx)(n.O, { id: "U9FxnD" }), 700: (0, t.jsx)(n.O, { id: "gw5LiU" }), 800: (0, t.jsx)(n.O, { id: "4eWNFN" }), 900: (0, t.jsx)(n.O, { id: "Y4B02e" }) })]);
}, 479433, (e) => {
  "use strict";
  var t, n, r, i, o, s, a, l, c = e.i(949125), u = e.i(221168);
  function d() {
    this.table = new Uint16Array(16), this.trans = new Uint16Array(288);
  }
  function f(e10, t10) {
    this.source = e10, this.sourceIndex = 0, this.tag = 0, this.bitcount = 0, this.dest = t10, this.destLen = 0, this.ltree = new d(), this.dtree = new d();
  }
  String.prototype.codePointAt || (t = (function() {
    try {
      var e10 = {}, t10 = Object.defineProperty, n3 = t10(e10, e10, e10) && t10;
    } catch (e11) {
    }
    return n3;
  })(), n = function(e10) {
    if (this == null) throw TypeError();
    var t10, n3 = String(this), r2 = n3.length, i2 = e10 ? Number(e10) : 0;
    if (i2 != i2 && (i2 = 0), !(i2 < 0) && !(i2 >= r2)) {
      var o2 = n3.charCodeAt(i2);
      return o2 >= 55296 && o2 <= 56319 && r2 > i2 + 1 && (t10 = n3.charCodeAt(i2 + 1)) >= 56320 && t10 <= 57343 ? (o2 - 55296) * 1024 + t10 - 56320 + 65536 : o2;
    }
  }, t ? t(String.prototype, "codePointAt", { value: n, configurable: true, writable: true }) : String.prototype.codePointAt = n);
  var p = new d(), h = new d(), m = new Uint8Array(30), g = new Uint16Array(30), v = new Uint8Array(30), x = new Uint16Array(30), y = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), b = new d(), k = new Uint8Array(320);
  function j(e10, t10, n3, r2) {
    var i2, o2;
    for (i2 = 0; i2 < n3; ++i2) e10[i2] = 0;
    for (i2 = 0; i2 < 30 - n3; ++i2) e10[i2 + n3] = i2 / n3 | 0;
    for (o2 = r2, i2 = 0; i2 < 30; ++i2) t10[i2] = o2, o2 += 1 << e10[i2];
  }
  var S = new Uint16Array(16);
  function C(e10, t10, n3, r2) {
    var i2, o2;
    for (i2 = 0; i2 < 16; ++i2) e10.table[i2] = 0;
    for (i2 = 0; i2 < r2; ++i2) e10.table[t10[n3 + i2]]++;
    for (e10.table[0] = 0, o2 = 0, i2 = 0; i2 < 16; ++i2) S[i2] = o2, o2 += e10.table[i2];
    for (i2 = 0; i2 < r2; ++i2) t10[n3 + i2] && (e10.trans[S[t10[n3 + i2]]++] = i2);
  }
  function w(e10, t10, n3) {
    if (!t10) return n3;
    for (; e10.bitcount < 24; ) e10.tag |= e10.source[e10.sourceIndex++] << e10.bitcount, e10.bitcount += 8;
    var r2 = e10.tag & 65535 >>> 16 - t10;
    return e10.tag >>>= t10, e10.bitcount -= t10, r2 + n3;
  }
  function E(e10, t10) {
    for (; e10.bitcount < 24; ) e10.tag |= e10.source[e10.sourceIndex++] << e10.bitcount, e10.bitcount += 8;
    var n3 = 0, r2 = 0, i2 = 0, o2 = e10.tag;
    do
      r2 = 2 * r2 + (1 & o2), o2 >>>= 1, ++i2, n3 += t10.table[i2], r2 -= t10.table[i2];
    while (r2 >= 0);
    return e10.tag = o2, e10.bitcount -= i2, t10.trans[n3 + r2];
  }
  function O(e10, t10, n3) {
    for (; ; ) {
      var r2, i2, o2, s2, a2 = E(e10, t10);
      if (256 === a2) return 0;
      if (a2 < 256) e10.dest[e10.destLen++] = a2;
      else for (a2 -= 257, r2 = w(e10, m[a2], g[a2]), i2 = E(e10, n3), s2 = o2 = e10.destLen - w(e10, v[i2], x[i2]); s2 < o2 + r2; ++s2) e10.dest[e10.destLen++] = e10.dest[s2];
    }
  }
  for (r = 0; r < 7; ++r) p.table[r] = 0;
  for (p.table[7] = 24, p.table[8] = 152, p.table[9] = 112, r = 0; r < 24; ++r) p.trans[r] = 256 + r;
  for (r = 0; r < 144; ++r) p.trans[24 + r] = r;
  for (r = 0; r < 8; ++r) p.trans[168 + r] = 280 + r;
  for (r = 0; r < 112; ++r) p.trans[176 + r] = 144 + r;
  for (r = 0; r < 5; ++r) h.table[r] = 0;
  for (h.table[5] = 32, r = 0; r < 32; ++r) h.trans[r] = r;
  j(m, g, 4, 3), j(v, x, 2, 1), m[28] = 0, g[28] = 258;
  var T = function(e10, t10) {
    var n3, r2, i2 = new f(e10, t10);
    do {
      switch (n3 = (function(e11) {
        e11.bitcount-- || (e11.tag = e11.source[e11.sourceIndex++], e11.bitcount = 7);
        var t11 = 1 & e11.tag;
        return e11.tag >>>= 1, t11;
      })(i2), w(i2, 2, 0)) {
        case 0:
          r2 = (function(e11) {
            for (var t11, n4, r3; e11.bitcount > 8; ) e11.sourceIndex--, e11.bitcount -= 8;
            if ((t11 = 256 * (t11 = e11.source[e11.sourceIndex + 1]) + e11.source[e11.sourceIndex]) !== (65535 & ~(256 * e11.source[e11.sourceIndex + 3] + e11.source[e11.sourceIndex + 2]))) return -3;
            for (e11.sourceIndex += 4, r3 = t11; r3; --r3) e11.dest[e11.destLen++] = e11.source[e11.sourceIndex++];
            return e11.bitcount = 0, 0;
          })(i2);
          break;
        case 1:
          r2 = O(i2, p, h);
          break;
        case 2:
          !(function(e11, t11, n4) {
            for (r3 = w(e11, 5, 257), i3 = w(e11, 5, 1), o2 = w(e11, 4, 4), s2 = 0; s2 < 19; ++s2) k[s2] = 0;
            for (s2 = 0; s2 < o2; ++s2) {
              var r3, i3, o2, s2, a2, l2, c2 = w(e11, 3, 0);
              k[y[s2]] = c2;
            }
            for (C(b, k, 0, 19), a2 = 0; a2 < r3 + i3; ) {
              var u2 = E(e11, b);
              switch (u2) {
                case 16:
                  var d2 = k[a2 - 1];
                  for (l2 = w(e11, 2, 3); l2; --l2) k[a2++] = d2;
                  break;
                case 17:
                  for (l2 = w(e11, 3, 3); l2; --l2) k[a2++] = 0;
                  break;
                case 18:
                  for (l2 = w(e11, 7, 11); l2; --l2) k[a2++] = 0;
                  break;
                default:
                  k[a2++] = u2;
              }
            }
            C(t11, k, 0, r3), C(n4, k, r3, i3);
          })(i2, i2.ltree, i2.dtree), r2 = O(i2, i2.ltree, i2.dtree);
          break;
        default:
          r2 = -3;
      }
      if (0 !== r2) throw Error("Data error");
    } while (!n3);
    if (i2.destLen < i2.dest.length) if ("function" == typeof i2.dest.slice) return i2.dest.slice(0, i2.destLen);
    else return i2.dest.subarray(0, i2.destLen);
    return i2.dest;
  };
  function I(e10, t10, n3, r2, i2) {
    return Math.pow(1 - i2, 3) * e10 + 3 * Math.pow(1 - i2, 2) * i2 * t10 + 3 * (1 - i2) * Math.pow(i2, 2) * n3 + Math.pow(i2, 3) * r2;
  }
  function A() {
    this.x1 = 0 / 0, this.y1 = 0 / 0, this.x2 = 0 / 0, this.y2 = 0 / 0;
  }
  function D() {
    this.commands = [], this.fill = "black", this.stroke = null, this.strokeWidth = 1;
  }
  function _(e10, t10) {
    e10 || (function(e11) {
      throw Error(e11);
    })(t10);
  }
  A.prototype.isEmpty = function() {
    return isNaN(this.x1) || isNaN(this.y1) || isNaN(this.x2) || isNaN(this.y2);
  }, A.prototype.addPoint = function(e10, t10) {
    "number" == typeof e10 && ((isNaN(this.x1) || isNaN(this.x2)) && (this.x1 = e10, this.x2 = e10), e10 < this.x1 && (this.x1 = e10), e10 > this.x2 && (this.x2 = e10)), "number" == typeof t10 && ((isNaN(this.y1) || isNaN(this.y2)) && (this.y1 = t10, this.y2 = t10), t10 < this.y1 && (this.y1 = t10), t10 > this.y2 && (this.y2 = t10));
  }, A.prototype.addX = function(e10) {
    this.addPoint(e10, null);
  }, A.prototype.addY = function(e10) {
    this.addPoint(null, e10);
  }, A.prototype.addBezier = function(e10, t10, n3, r2, i2, o2, s2, a2) {
    var l2 = [e10, t10], c2 = [n3, r2], u2 = [i2, o2], d2 = [s2, a2];
    this.addPoint(e10, t10), this.addPoint(s2, a2);
    for (var f2 = 0; f2 <= 1; f2++) {
      var p2 = 6 * l2[f2] - 12 * c2[f2] + 6 * u2[f2], h2 = -3 * l2[f2] + 9 * c2[f2] - 9 * u2[f2] + 3 * d2[f2], m2 = 3 * c2[f2] - 3 * l2[f2];
      if (0 === h2) {
        if (0 === p2) continue;
        var g2 = -m2 / p2;
        0 < g2 && g2 < 1 && (0 === f2 && this.addX(I(l2[f2], c2[f2], u2[f2], d2[f2], g2)), 1 === f2 && this.addY(I(l2[f2], c2[f2], u2[f2], d2[f2], g2)));
        continue;
      }
      var v2 = Math.pow(p2, 2) - 4 * m2 * h2;
      if (!(v2 < 0)) {
        var x2 = (-p2 + Math.sqrt(v2)) / (2 * h2);
        0 < x2 && x2 < 1 && (0 === f2 && this.addX(I(l2[f2], c2[f2], u2[f2], d2[f2], x2)), 1 === f2 && this.addY(I(l2[f2], c2[f2], u2[f2], d2[f2], x2)));
        var y2 = (-p2 - Math.sqrt(v2)) / (2 * h2);
        0 < y2 && y2 < 1 && (0 === f2 && this.addX(I(l2[f2], c2[f2], u2[f2], d2[f2], y2)), 1 === f2 && this.addY(I(l2[f2], c2[f2], u2[f2], d2[f2], y2)));
      }
    }
  }, A.prototype.addQuad = function(e10, t10, n3, r2, i2, o2) {
    var s2 = e10 + 2 / 3 * (n3 - e10), a2 = t10 + 2 / 3 * (r2 - t10);
    this.addBezier(e10, t10, s2, a2, s2 + 1 / 3 * (i2 - e10), a2 + 1 / 3 * (o2 - t10), i2, o2);
  }, D.prototype.moveTo = function(e10, t10) {
    this.commands.push({ type: "M", x: e10, y: t10 });
  }, D.prototype.lineTo = function(e10, t10) {
    this.commands.push({ type: "L", x: e10, y: t10 });
  }, D.prototype.curveTo = D.prototype.bezierCurveTo = function(e10, t10, n3, r2, i2, o2) {
    this.commands.push({ type: "C", x1: e10, y1: t10, x2: n3, y2: r2, x: i2, y: o2 });
  }, D.prototype.quadTo = D.prototype.quadraticCurveTo = function(e10, t10, n3, r2) {
    this.commands.push({ type: "Q", x1: e10, y1: t10, x: n3, y: r2 });
  }, D.prototype.close = D.prototype.closePath = function() {
    this.commands.push({ type: "Z" });
  }, D.prototype.extend = function(e10) {
    if (e10.commands) e10 = e10.commands;
    else if (e10 instanceof A) {
      var t10 = e10;
      this.moveTo(t10.x1, t10.y1), this.lineTo(t10.x2, t10.y1), this.lineTo(t10.x2, t10.y2), this.lineTo(t10.x1, t10.y2), this.close();
      return;
    }
    Array.prototype.push.apply(this.commands, e10);
  }, D.prototype.getBoundingBox = function() {
    for (var e10 = new A(), t10 = 0, n3 = 0, r2 = 0, i2 = 0, o2 = 0; o2 < this.commands.length; o2++) {
      var s2 = this.commands[o2];
      switch (s2.type) {
        case "M":
          e10.addPoint(s2.x, s2.y), t10 = r2 = s2.x, n3 = i2 = s2.y;
          break;
        case "L":
          e10.addPoint(s2.x, s2.y), r2 = s2.x, i2 = s2.y;
          break;
        case "Q":
          e10.addQuad(r2, i2, s2.x1, s2.y1, s2.x, s2.y), r2 = s2.x, i2 = s2.y;
          break;
        case "C":
          e10.addBezier(r2, i2, s2.x1, s2.y1, s2.x2, s2.y2, s2.x, s2.y), r2 = s2.x, i2 = s2.y;
          break;
        case "Z":
          r2 = t10, i2 = n3;
          break;
        default:
          throw Error("Unexpected path command " + s2.type);
      }
    }
    return e10.isEmpty() && e10.addPoint(0, 0), e10;
  }, D.prototype.draw = function(e10) {
    e10.beginPath();
    for (var t10 = 0; t10 < this.commands.length; t10 += 1) {
      var n3 = this.commands[t10];
      "M" === n3.type ? e10.moveTo(n3.x, n3.y) : "L" === n3.type ? e10.lineTo(n3.x, n3.y) : "C" === n3.type ? e10.bezierCurveTo(n3.x1, n3.y1, n3.x2, n3.y2, n3.x, n3.y) : "Q" === n3.type ? e10.quadraticCurveTo(n3.x1, n3.y1, n3.x, n3.y) : "Z" === n3.type && e10.closePath();
    }
    this.fill && (e10.fillStyle = this.fill, e10.fill()), this.stroke && (e10.strokeStyle = this.stroke, e10.lineWidth = this.strokeWidth, e10.stroke());
  }, D.prototype.toPathData = function(e10) {
    function t10() {
      for (var t11 = arguments, n4 = "", r3 = 0; r3 < arguments.length; r3 += 1) {
        var i3 = t11[r3];
        i3 >= 0 && r3 > 0 && (n4 += " "), n4 += Math.round(i3) === i3 ? "" + Math.round(i3) : i3.toFixed(e10);
      }
      return n4;
    }
    e10 = void 0 !== e10 ? e10 : 2;
    for (var n3 = "", r2 = 0; r2 < this.commands.length; r2 += 1) {
      var i2 = this.commands[r2];
      "M" === i2.type ? n3 += "M" + t10(i2.x, i2.y) : "L" === i2.type ? n3 += "L" + t10(i2.x, i2.y) : "C" === i2.type ? n3 += "C" + t10(i2.x1, i2.y1, i2.x2, i2.y2, i2.x, i2.y) : "Q" === i2.type ? n3 += "Q" + t10(i2.x1, i2.y1, i2.x, i2.y) : "Z" === i2.type && (n3 += "Z");
    }
    return n3;
  }, D.prototype.toSVG = function(e10) {
    var t10 = '<path d="';
    return t10 += this.toPathData(e10), t10 += '"', this.fill && "black" !== this.fill && (null === this.fill ? t10 += ' fill="none"' : t10 += ' fill="' + this.fill + '"'), this.stroke && (t10 += ' stroke="' + this.stroke + '" stroke-width="' + this.strokeWidth + '"'), t10 += "/>";
  }, D.prototype.toDOMElement = function(e10) {
    var t10 = this.toPathData(e10), n3 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    return n3.setAttribute("d", t10), n3;
  };
  var R = {}, M = {}, P = {};
  function L(e10) {
    return function() {
      return e10;
    };
  }
  M.BYTE = function(e10) {
    return _(e10 >= 0 && e10 <= 255, "Byte value should be between 0 and 255."), [e10];
  }, P.BYTE = L(1), M.CHAR = function(e10) {
    return [e10.charCodeAt(0)];
  }, P.CHAR = L(1), M.CHARARRAY = function(e10) {
    void 0 === e10 && (e10 = "", console.warn("Undefined CHARARRAY encountered and treated as an empty string. This is probably caused by a missing glyph name."));
    for (var t10 = [], n3 = 0; n3 < e10.length; n3 += 1) t10[n3] = e10.charCodeAt(n3);
    return t10;
  }, P.CHARARRAY = function(e10) {
    return void 0 === e10 ? 0 : e10.length;
  }, M.USHORT = function(e10) {
    return [e10 >> 8 & 255, 255 & e10];
  }, P.USHORT = L(2), M.SHORT = function(e10) {
    return e10 >= 32768 && (e10 = -(65536 - e10)), [e10 >> 8 & 255, 255 & e10];
  }, P.SHORT = L(2), M.UINT24 = function(e10) {
    return [e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10];
  }, P.UINT24 = L(3), M.ULONG = function(e10) {
    return [e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10];
  }, P.ULONG = L(4), M.LONG = function(e10) {
    return e10 >= 2147483648 && (e10 = -(4294967296 - e10)), [e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10];
  }, P.LONG = L(4), M.FIXED = M.ULONG, P.FIXED = P.ULONG, M.FWORD = M.SHORT, P.FWORD = P.SHORT, M.UFWORD = M.USHORT, P.UFWORD = P.USHORT, M.LONGDATETIME = function(e10) {
    return [0, 0, 0, 0, e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10];
  }, P.LONGDATETIME = L(8), M.TAG = function(e10) {
    return _(4 === e10.length, "Tag should be exactly 4 ASCII characters."), [e10.charCodeAt(0), e10.charCodeAt(1), e10.charCodeAt(2), e10.charCodeAt(3)];
  }, P.TAG = L(4), M.Card8 = M.BYTE, P.Card8 = P.BYTE, M.Card16 = M.USHORT, P.Card16 = P.USHORT, M.OffSize = M.BYTE, P.OffSize = P.BYTE, M.SID = M.USHORT, P.SID = P.USHORT, M.NUMBER = function(e10) {
    return e10 >= -107 && e10 <= 107 ? [e10 + 139] : e10 >= 108 && e10 <= 1131 ? [((e10 -= 108) >> 8) + 247, 255 & e10] : e10 >= -1131 && e10 <= -108 ? [((e10 = -e10 - 108) >> 8) + 251, 255 & e10] : e10 >= -32768 && e10 <= 32767 ? M.NUMBER16(e10) : M.NUMBER32(e10);
  }, P.NUMBER = function(e10) {
    return M.NUMBER(e10).length;
  }, M.NUMBER16 = function(e10) {
    return [28, e10 >> 8 & 255, 255 & e10];
  }, P.NUMBER16 = L(3), M.NUMBER32 = function(e10) {
    return [29, e10 >> 24 & 255, e10 >> 16 & 255, e10 >> 8 & 255, 255 & e10];
  }, P.NUMBER32 = L(5), M.REAL = function(e10) {
    var t10 = e10.toString(), n3 = /\.(\d*?)(?:9{5,20}|0{5,20})\d{0,2}(?:e(.+)|$)/.exec(t10);
    if (n3) {
      var r2 = parseFloat("1e" + ((n3[2] ? +n3[2] : 0) + n3[1].length));
      t10 = (Math.round(e10 * r2) / r2).toString();
    }
    for (var i2 = "", o2 = 0, s2 = t10.length; o2 < s2; o2 += 1) {
      var a2 = t10[o2];
      "e" === a2 ? i2 += "-" === t10[++o2] ? "c" : "b" : "." === a2 ? i2 += "a" : "-" === a2 ? i2 += "e" : i2 += a2;
    }
    i2 += 1 & i2.length ? "f" : "ff";
    for (var l2 = [30], c2 = 0, u2 = i2.length; c2 < u2; c2 += 2) l2.push(parseInt(i2.substr(c2, 2), 16));
    return l2;
  }, P.REAL = function(e10) {
    return M.REAL(e10).length;
  }, M.NAME = M.CHARARRAY, P.NAME = P.CHARARRAY, M.STRING = M.CHARARRAY, P.STRING = P.CHARARRAY, R.UTF8 = function(e10, t10, n3) {
    for (var r2 = [], i2 = 0; i2 < n3; i2++, t10 += 1) r2[i2] = e10.getUint8(t10);
    return String.fromCharCode.apply(null, r2);
  }, R.UTF16 = function(e10, t10, n3) {
    for (var r2 = [], i2 = n3 / 2, o2 = 0; o2 < i2; o2++, t10 += 2) r2[o2] = e10.getUint16(t10);
    return String.fromCharCode.apply(null, r2);
  }, M.UTF16 = function(e10) {
    for (var t10 = [], n3 = 0; n3 < e10.length; n3 += 1) {
      var r2 = e10.charCodeAt(n3);
      t10[t10.length] = r2 >> 8 & 255, t10[t10.length] = 255 & r2;
    }
    return t10;
  }, P.UTF16 = function(e10) {
    return 2 * e10.length;
  };
  var F = { "x-mac-croatian": "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\u0160\u2122\xB4\xA8\u2260\u017D\xD8\u221E\xB1\u2264\u2265\u2206\xB5\u2202\u2211\u220F\u0161\u222B\xAA\xBA\u03A9\u017E\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u0106\xAB\u010C\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u0110\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\uF8FF\xA9\u2044\u20AC\u2039\u203A\xC6\xBB\u2013\xB7\u201A\u201E\u2030\xC2\u0107\xC1\u010D\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u0111\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u03C0\xCB\u02DA\xB8\xCA\xE6\u02C7", "x-mac-cyrillic": "\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\u2020\xB0\u0490\xA3\xA7\u2022\xB6\u0406\xAE\xA9\u2122\u0402\u0452\u2260\u0403\u0453\u221E\xB1\u2264\u2265\u0456\xB5\u0491\u0408\u0404\u0454\u0407\u0457\u0409\u0459\u040A\u045A\u0458\u0405\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\u040B\u045B\u040C\u045C\u0455\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u201E\u040E\u045E\u040F\u045F\u2116\u0401\u0451\u044F\u0430\u0431\u0432\u0433\u0434\u0435\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E", "x-mac-gaelic": "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u1E02\xB1\u2264\u2265\u1E03\u010A\u010B\u1E0A\u1E0B\u1E1E\u1E1F\u0120\u0121\u1E40\xE6\xF8\u1E41\u1E56\u1E57\u027C\u0192\u017F\u1E60\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\u1E61\u1E9B\xFF\u0178\u1E6A\u20AC\u2039\u203A\u0176\u0177\u1E6B\xB7\u1EF2\u1EF3\u204A\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u2663\xD2\xDA\xDB\xD9\u0131\xDD\xFD\u0174\u0175\u1E84\u1E85\u1E80\u1E81\u1E82\u1E83", "x-mac-greek": "\xC4\xB9\xB2\xC9\xB3\xD6\xDC\u0385\xE0\xE2\xE4\u0384\xA8\xE7\xE9\xE8\xEA\xEB\xA3\u2122\xEE\xEF\u2022\xBD\u2030\xF4\xF6\xA6\u20AC\xF9\xFB\xFC\u2020\u0393\u0394\u0398\u039B\u039E\u03A0\xDF\xAE\xA9\u03A3\u03AA\xA7\u2260\xB0\xB7\u0391\xB1\u2264\u2265\xA5\u0392\u0395\u0396\u0397\u0399\u039A\u039C\u03A6\u03AB\u03A8\u03A9\u03AC\u039D\xAC\u039F\u03A1\u2248\u03A4\xAB\xBB\u2026\xA0\u03A5\u03A7\u0386\u0388\u0153\u2013\u2015\u201C\u201D\u2018\u2019\xF7\u0389\u038A\u038C\u038E\u03AD\u03AE\u03AF\u03CC\u038F\u03CD\u03B1\u03B2\u03C8\u03B4\u03B5\u03C6\u03B3\u03B7\u03B9\u03BE\u03BA\u03BB\u03BC\u03BD\u03BF\u03C0\u03CE\u03C1\u03C3\u03C4\u03B8\u03C9\u03C2\u03C7\u03C5\u03B6\u03CA\u03CB\u0390\u03B0\xAD", "x-mac-icelandic": "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\xDD\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\xD0\xF0\xDE\xFE\xFD\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7", "x-mac-inuit": "\u1403\u1404\u1405\u1406\u140A\u140B\u1431\u1432\u1433\u1434\u1438\u1439\u1449\u144E\u144F\u1450\u1451\u1455\u1456\u1466\u146D\u146E\u146F\u1470\u1472\u1473\u1483\u148B\u148C\u148D\u148E\u1490\u1491\xB0\u14A1\u14A5\u14A6\u2022\xB6\u14A7\xAE\xA9\u2122\u14A8\u14AA\u14AB\u14BB\u14C2\u14C3\u14C4\u14C5\u14C7\u14C8\u14D0\u14EF\u14F0\u14F1\u14F2\u14F4\u14F5\u1505\u14D5\u14D6\u14D7\u14D8\u14DA\u14DB\u14EA\u1528\u1529\u152A\u152B\u152D\u2026\xA0\u152E\u153E\u1555\u1556\u1557\u2013\u2014\u201C\u201D\u2018\u2019\u1558\u1559\u155A\u155D\u1546\u1547\u1548\u1549\u154B\u154C\u1550\u157F\u1580\u1581\u1582\u1583\u1584\u1585\u158F\u1590\u1591\u1592\u1593\u1594\u1595\u1671\u1672\u1673\u1674\u1675\u1676\u1596\u15A0\u15A1\u15A2\u15A3\u15A4\u15A5\u15A6\u157C\u0141\u0142", "x-mac-ce": "\xC4\u0100\u0101\xC9\u0104\xD6\xDC\xE1\u0105\u010C\xE4\u010D\u0106\u0107\xE9\u0179\u017A\u010E\xED\u010F\u0112\u0113\u0116\xF3\u0117\xF4\xF6\xF5\xFA\u011A\u011B\xFC\u2020\xB0\u0118\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\u0119\xA8\u2260\u0123\u012E\u012F\u012A\u2264\u2265\u012B\u0136\u2202\u2211\u0142\u013B\u013C\u013D\u013E\u0139\u013A\u0145\u0146\u0143\xAC\u221A\u0144\u0147\u2206\xAB\xBB\u2026\xA0\u0148\u0150\xD5\u0151\u014C\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\u014D\u0154\u0155\u0158\u2039\u203A\u0159\u0156\u0157\u0160\u201A\u201E\u0161\u015A\u015B\xC1\u0164\u0165\xCD\u017D\u017E\u016A\xD3\xD4\u016B\u016E\xDA\u016F\u0170\u0171\u0172\u0173\xDD\xFD\u0137\u017B\u0141\u017C\u0122\u02C7", macintosh: "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\uFB01\uFB02\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7", "x-mac-romanian": "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\u0102\u0218\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\u0103\u0219\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\u021A\u021B\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7", "x-mac-turkish": "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u011E\u011F\u0130\u0131\u015E\u015F\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\uF8A0\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7" };
  R.MACSTRING = function(e10, t10, n3, r2) {
    var i2 = F[r2];
    if (void 0 !== i2) {
      for (var o2 = "", s2 = 0; s2 < n3; s2++) {
        var a2 = e10.getUint8(t10 + s2);
        a2 <= 127 ? o2 += String.fromCharCode(a2) : o2 += i2[127 & a2];
      }
      return o2;
    }
  };
  var U = "function" == typeof WeakMap && /* @__PURE__ */ new WeakMap(), N = function(e10) {
    if (!i) for (var t10 in i = {}, F) i[t10] = new String(t10);
    var n3 = i[e10];
    if (void 0 !== n3) {
      if (U) {
        var r2 = U.get(n3);
        if (void 0 !== r2) return r2;
      }
      var o2 = F[e10];
      if (void 0 !== o2) {
        for (var s2 = {}, a2 = 0; a2 < o2.length; a2++) s2[o2.charCodeAt(a2)] = a2 + 128;
        return U && U.set(n3, s2), s2;
      }
    }
  };
  function B(e10) {
    return e10 >= -128 && e10 <= 127;
  }
  M.MACSTRING = function(e10, t10) {
    var n3 = N(t10);
    if (void 0 !== n3) {
      for (var r2 = [], i2 = 0; i2 < e10.length; i2++) {
        var o2 = e10.charCodeAt(i2);
        if (o2 >= 128 && void 0 === (o2 = n3[o2])) return;
        r2[i2] = o2;
      }
      return r2;
    }
  }, P.MACSTRING = function(e10, t10) {
    var n3 = M.MACSTRING(e10, t10);
    return void 0 !== n3 ? n3.length : 0;
  }, M.VARDELTAS = function(e10) {
    for (var t10 = 0, n3 = []; t10 < e10.length; ) {
      var r2 = e10[t10];
      t10 = 0 === r2 ? (function(e11, t11, n4) {
        for (var r3 = 0, i2 = e11.length; t11 < i2 && r3 < 64 && 0 === e11[t11]; ) ++t11, ++r3;
        return n4.push(128 | r3 - 1), t11;
      })(e10, t10, n3) : r2 >= -128 && r2 <= 127 ? (function(e11, t11, n4) {
        for (var r3 = 0, i2 = e11.length, o2 = t11; o2 < i2 && r3 < 64; ) {
          var s2 = e11[o2];
          if (!B(s2) || 0 === s2 && o2 + 1 < i2 && 0 === e11[o2 + 1]) break;
          ++o2, ++r3;
        }
        n4.push(r3 - 1);
        for (var a2 = t11; a2 < o2; ++a2) n4.push(e11[a2] + 256 & 255);
        return o2;
      })(e10, t10, n3) : (function(e11, t11, n4) {
        for (var r3 = 0, i2 = e11.length, o2 = t11; o2 < i2 && r3 < 64; ) {
          var s2 = e11[o2];
          if (0 === s2 || B(s2) && o2 + 1 < i2 && B(e11[o2 + 1])) break;
          ++o2, ++r3;
        }
        n4.push(64 | r3 - 1);
        for (var a2 = t11; a2 < o2; ++a2) {
          var l2 = e11[a2];
          n4.push(l2 + 65536 >> 8 & 255, l2 + 256 & 255);
        }
        return o2;
      })(e10, t10, n3);
    }
    return n3;
  }, M.INDEX = function(e10) {
    for (var t10 = 1, n3 = [1], r2 = [], i2 = 0; i2 < e10.length; i2 += 1) {
      var o2 = M.OBJECT(e10[i2]);
      Array.prototype.push.apply(r2, o2), t10 += o2.length, n3.push(t10);
    }
    if (0 === r2.length) return [0, 0];
    for (var s2 = [], a2 = 1 + Math.floor(Math.log(t10) / Math.log(2)) / 8 | 0, l2 = [void 0, M.BYTE, M.USHORT, M.UINT24, M.ULONG][a2], c2 = 0; c2 < n3.length; c2 += 1) {
      var u2 = l2(n3[c2]);
      Array.prototype.push.apply(s2, u2);
    }
    return Array.prototype.concat(M.Card16(e10.length), M.OffSize(a2), s2, r2);
  }, P.INDEX = function(e10) {
    return M.INDEX(e10).length;
  }, M.DICT = function(e10) {
    for (var t10 = [], n3 = Object.keys(e10), r2 = n3.length, i2 = 0; i2 < r2; i2 += 1) {
      var o2 = parseInt(n3[i2], 0), s2 = e10[o2];
      t10 = (t10 = t10.concat(M.OPERAND(s2.value, s2.type))).concat(M.OPERATOR(o2));
    }
    return t10;
  }, P.DICT = function(e10) {
    return M.DICT(e10).length;
  }, M.OPERATOR = function(e10) {
    return e10 < 1200 ? [e10] : [12, e10 - 1200];
  }, M.OPERAND = function(e10, t10) {
    var n3 = [];
    if (Array.isArray(t10)) for (var r2 = 0; r2 < t10.length; r2 += 1) _(e10.length === t10.length, "Not enough arguments given for type" + t10), n3 = n3.concat(M.OPERAND(e10[r2], t10[r2]));
    else if ("SID" === t10) n3 = n3.concat(M.NUMBER(e10));
    else if ("offset" === t10) n3 = n3.concat(M.NUMBER32(e10));
    else if ("number" === t10) n3 = n3.concat(M.NUMBER(e10));
    else if ("real" === t10) n3 = n3.concat(M.REAL(e10));
    else throw Error("Unknown operand type " + t10);
    return n3;
  }, M.OP = M.BYTE, P.OP = P.BYTE;
  var z = "function" == typeof WeakMap && /* @__PURE__ */ new WeakMap();
  function G(e10, t10, n3) {
    if (t10.length && ("coverageFormat" !== t10[0].name || 1 === t10[0].value)) for (var r2 = 0; r2 < t10.length; r2 += 1) {
      var i2 = t10[r2];
      this[i2.name] = i2.value;
    }
    if (this.tableName = e10, this.fields = t10, n3) for (var o2 = Object.keys(n3), s2 = 0; s2 < o2.length; s2 += 1) {
      var a2 = o2[s2], l2 = n3[a2];
      void 0 !== this[a2] && (this[a2] = l2);
    }
  }
  function X(e10, t10, n3) {
    void 0 === n3 && (n3 = t10.length);
    var r2 = Array(t10.length + 1);
    r2[0] = { name: e10 + "Count", type: "USHORT", value: n3 };
    for (var i2 = 0; i2 < t10.length; i2++) r2[i2 + 1] = { name: e10 + i2, type: "USHORT", value: t10[i2] };
    return r2;
  }
  function H(e10, t10, n3) {
    var r2 = t10.length, i2 = Array(r2 + 1);
    i2[0] = { name: e10 + "Count", type: "USHORT", value: r2 };
    for (var o2 = 0; o2 < r2; o2++) i2[o2 + 1] = { name: e10 + o2, type: "TABLE", value: n3(t10[o2], o2) };
    return i2;
  }
  function W(e10, t10, n3) {
    var r2 = t10.length, i2 = [];
    i2[0] = { name: e10 + "Count", type: "USHORT", value: r2 };
    for (var o2 = 0; o2 < r2; o2++) i2 = i2.concat(n3(t10[o2], o2));
    return i2;
  }
  function q(e10) {
    1 === e10.format ? G.call(this, "coverageTable", [{ name: "coverageFormat", type: "USHORT", value: 1 }].concat(X("glyph", e10.glyphs))) : 2 === e10.format ? G.call(this, "coverageTable", [{ name: "coverageFormat", type: "USHORT", value: 2 }].concat(W("rangeRecord", e10.ranges, function(e11) {
      return [{ name: "startGlyphID", type: "USHORT", value: e11.start }, { name: "endGlyphID", type: "USHORT", value: e11.end }, { name: "startCoverageIndex", type: "USHORT", value: e11.index }];
    }))) : _(false, "Coverage format must be 1 or 2.");
  }
  function V(e10) {
    G.call(this, "scriptListTable", W("scriptRecord", e10, function(e11, t10) {
      var n3 = e11.script, r2 = n3.defaultLangSys;
      return _(!!r2, "Unable to write GSUB: script " + e11.tag + " has no default language system."), [{ name: "scriptTag" + t10, type: "TAG", value: e11.tag }, { name: "script" + t10, type: "TABLE", value: new G("scriptTable", [{ name: "defaultLangSys", type: "TABLE", value: new G("defaultLangSys", [{ name: "lookupOrder", type: "USHORT", value: 0 }, { name: "reqFeatureIndex", type: "USHORT", value: r2.reqFeatureIndex }].concat(X("featureIndex", r2.featureIndexes))) }].concat(W("langSys", n3.langSysRecords, function(e12, t11) {
        var n4 = e12.langSys;
        return [{ name: "langSysTag" + t11, type: "TAG", value: e12.tag }, { name: "langSys" + t11, type: "TABLE", value: new G("langSys", [{ name: "lookupOrder", type: "USHORT", value: 0 }, { name: "reqFeatureIndex", type: "USHORT", value: n4.reqFeatureIndex }].concat(X("featureIndex", n4.featureIndexes))) }];
      }))) }];
    }));
  }
  function $(e10) {
    G.call(this, "featureListTable", W("featureRecord", e10, function(e11, t10) {
      var n3 = e11.feature;
      return [{ name: "featureTag" + t10, type: "TAG", value: e11.tag }, { name: "feature" + t10, type: "TABLE", value: new G("featureTable", [{ name: "featureParams", type: "USHORT", value: n3.featureParams }].concat(X("lookupListIndex", n3.lookupListIndexes))) }];
    }));
  }
  function Y(e10, t10) {
    G.call(this, "lookupListTable", H("lookup", e10, function(e11) {
      var n3 = t10[e11.lookupType];
      return _(!!n3, "Unable to write GSUB lookup type " + e11.lookupType + " tables."), new G("lookupTable", [{ name: "lookupType", type: "USHORT", value: e11.lookupType }, { name: "lookupFlag", type: "USHORT", value: e11.lookupFlag }].concat(H("subtable", e11.subtables, n3)));
    }));
  }
  M.CHARSTRING = function(e10) {
    if (z) {
      var t10 = z.get(e10);
      if (void 0 !== t10) return t10;
    }
    for (var n3 = [], r2 = e10.length, i2 = 0; i2 < r2; i2 += 1) {
      var o2 = e10[i2];
      n3 = n3.concat(M[o2.type](o2.value));
    }
    return z && z.set(e10, n3), n3;
  }, P.CHARSTRING = function(e10) {
    return M.CHARSTRING(e10).length;
  }, M.OBJECT = function(e10) {
    var t10 = M[e10.type];
    return _(void 0 !== t10, "No encoding function for type " + e10.type), t10(e10.value);
  }, P.OBJECT = function(e10) {
    var t10 = P[e10.type];
    return _(void 0 !== t10, "No sizeOf function for type " + e10.type), t10(e10.value);
  }, M.TABLE = function(e10) {
    for (var t10 = [], n3 = e10.fields.length, r2 = [], i2 = [], o2 = 0; o2 < n3; o2 += 1) {
      var s2 = e10.fields[o2], a2 = M[s2.type];
      _(void 0 !== a2, "No encoding function for field type " + s2.type + " (" + s2.name + ")");
      var l2 = e10[s2.name];
      void 0 === l2 && (l2 = s2.value);
      var c2 = a2(l2);
      "TABLE" === s2.type ? (i2.push(t10.length), t10 = t10.concat([0, 0]), r2.push(c2)) : t10 = t10.concat(c2);
    }
    for (var u2 = 0; u2 < r2.length; u2 += 1) {
      var d2 = i2[u2], f2 = t10.length;
      _(f2 < 65536, "Table " + e10.tableName + " too big."), t10[d2] = f2 >> 8, t10[d2 + 1] = 255 & f2, t10 = t10.concat(r2[u2]);
    }
    return t10;
  }, P.TABLE = function(e10) {
    for (var t10 = 0, n3 = e10.fields.length, r2 = 0; r2 < n3; r2 += 1) {
      var i2 = e10.fields[r2], o2 = P[i2.type];
      _(void 0 !== o2, "No sizeOf function for field type " + i2.type + " (" + i2.name + ")");
      var s2 = e10[i2.name];
      void 0 === s2 && (s2 = i2.value), t10 += o2(s2), "TABLE" === i2.type && (t10 += 2);
    }
    return t10;
  }, M.RECORD = M.TABLE, P.RECORD = P.TABLE, M.LITERAL = function(e10) {
    return e10;
  }, P.LITERAL = function(e10) {
    return e10.length;
  }, G.prototype.encode = function() {
    return M.TABLE(this);
  }, G.prototype.sizeOf = function() {
    return P.TABLE(this);
  }, q.prototype = Object.create(G.prototype), q.prototype.constructor = q, V.prototype = Object.create(G.prototype), V.prototype.constructor = V, $.prototype = Object.create(G.prototype), $.prototype.constructor = $, Y.prototype = Object.create(G.prototype), Y.prototype.constructor = Y;
  function K(e10, t10) {
    return e10.getUint8(t10);
  }
  function Z(e10, t10) {
    return e10.getUint16(t10, false);
  }
  function Q(e10, t10) {
    return e10.getUint32(t10, false);
  }
  var J = { byte: 1, uShort: 2, short: 2, uLong: 4, fixed: 4, longDateTime: 8, tag: 4 };
  function ee(e10, t10) {
    this.data = e10, this.offset = t10, this.relativeOffset = 0;
  }
  ee.prototype.parseByte = function() {
    var e10 = this.data.getUint8(this.offset + this.relativeOffset);
    return this.relativeOffset += 1, e10;
  }, ee.prototype.parseChar = function() {
    var e10 = this.data.getInt8(this.offset + this.relativeOffset);
    return this.relativeOffset += 1, e10;
  }, ee.prototype.parseCard8 = ee.prototype.parseByte, ee.prototype.parseUShort = function() {
    var e10 = this.data.getUint16(this.offset + this.relativeOffset);
    return this.relativeOffset += 2, e10;
  }, ee.prototype.parseCard16 = ee.prototype.parseUShort, ee.prototype.parseSID = ee.prototype.parseUShort, ee.prototype.parseOffset16 = ee.prototype.parseUShort, ee.prototype.parseShort = function() {
    var e10 = this.data.getInt16(this.offset + this.relativeOffset);
    return this.relativeOffset += 2, e10;
  }, ee.prototype.parseF2Dot14 = function() {
    var e10 = this.data.getInt16(this.offset + this.relativeOffset) / 16384;
    return this.relativeOffset += 2, e10;
  }, ee.prototype.parseULong = function() {
    var e10 = Q(this.data, this.offset + this.relativeOffset);
    return this.relativeOffset += 4, e10;
  }, ee.prototype.parseOffset32 = ee.prototype.parseULong, ee.prototype.parseFixed = function() {
    var e10, t10, n3 = (e10 = this.data, t10 = this.offset + this.relativeOffset, e10.getInt16(t10, false) + e10.getUint16(t10 + 2, false) / 65535);
    return this.relativeOffset += 4, n3;
  }, ee.prototype.parseString = function(e10) {
    var t10 = this.data, n3 = this.offset + this.relativeOffset, r2 = "";
    this.relativeOffset += e10;
    for (var i2 = 0; i2 < e10; i2++) r2 += String.fromCharCode(t10.getUint8(n3 + i2));
    return r2;
  }, ee.prototype.parseTag = function() {
    return this.parseString(4);
  }, ee.prototype.parseLongDateTime = function() {
    var e10 = Q(this.data, this.offset + this.relativeOffset + 4);
    return e10 -= 2082844800, this.relativeOffset += 8, e10;
  }, ee.prototype.parseVersion = function(e10) {
    var t10 = Z(this.data, this.offset + this.relativeOffset), n3 = Z(this.data, this.offset + this.relativeOffset + 2);
    return this.relativeOffset += 4, void 0 === e10 && (e10 = 4096), t10 + n3 / e10 / 10;
  }, ee.prototype.skip = function(e10, t10) {
    void 0 === t10 && (t10 = 1), this.relativeOffset += J[e10] * t10;
  }, ee.prototype.parseULongList = function(e10) {
    void 0 === e10 && (e10 = this.parseULong());
    for (var t10 = Array(e10), n3 = this.data, r2 = this.offset + this.relativeOffset, i2 = 0; i2 < e10; i2++) t10[i2] = n3.getUint32(r2), r2 += 4;
    return this.relativeOffset += 4 * e10, t10;
  }, ee.prototype.parseOffset16List = ee.prototype.parseUShortList = function(e10) {
    void 0 === e10 && (e10 = this.parseUShort());
    for (var t10 = Array(e10), n3 = this.data, r2 = this.offset + this.relativeOffset, i2 = 0; i2 < e10; i2++) t10[i2] = n3.getUint16(r2), r2 += 2;
    return this.relativeOffset += 2 * e10, t10;
  }, ee.prototype.parseShortList = function(e10) {
    for (var t10 = Array(e10), n3 = this.data, r2 = this.offset + this.relativeOffset, i2 = 0; i2 < e10; i2++) t10[i2] = n3.getInt16(r2), r2 += 2;
    return this.relativeOffset += 2 * e10, t10;
  }, ee.prototype.parseByteList = function(e10) {
    for (var t10 = Array(e10), n3 = this.data, r2 = this.offset + this.relativeOffset, i2 = 0; i2 < e10; i2++) t10[i2] = n3.getUint8(r2++);
    return this.relativeOffset += e10, t10;
  }, ee.prototype.parseList = function(e10, t10) {
    t10 || (t10 = e10, e10 = this.parseUShort());
    for (var n3 = Array(e10), r2 = 0; r2 < e10; r2++) n3[r2] = t10.call(this);
    return n3;
  }, ee.prototype.parseList32 = function(e10, t10) {
    t10 || (t10 = e10, e10 = this.parseULong());
    for (var n3 = Array(e10), r2 = 0; r2 < e10; r2++) n3[r2] = t10.call(this);
    return n3;
  }, ee.prototype.parseRecordList = function(e10, t10) {
    t10 || (t10 = e10, e10 = this.parseUShort());
    for (var n3 = Array(e10), r2 = Object.keys(t10), i2 = 0; i2 < e10; i2++) {
      for (var o2 = {}, s2 = 0; s2 < r2.length; s2++) {
        var a2 = r2[s2], l2 = t10[a2];
        o2[a2] = l2.call(this);
      }
      n3[i2] = o2;
    }
    return n3;
  }, ee.prototype.parseRecordList32 = function(e10, t10) {
    t10 || (t10 = e10, e10 = this.parseULong());
    for (var n3 = Array(e10), r2 = Object.keys(t10), i2 = 0; i2 < e10; i2++) {
      for (var o2 = {}, s2 = 0; s2 < r2.length; s2++) {
        var a2 = r2[s2], l2 = t10[a2];
        o2[a2] = l2.call(this);
      }
      n3[i2] = o2;
    }
    return n3;
  }, ee.prototype.parseStruct = function(e10) {
    if ("function" == typeof e10) return e10.call(this);
    for (var t10 = Object.keys(e10), n3 = {}, r2 = 0; r2 < t10.length; r2++) {
      var i2 = t10[r2], o2 = e10[i2];
      n3[i2] = o2.call(this);
    }
    return n3;
  }, ee.prototype.parseValueRecord = function(e10) {
    if (void 0 === e10 && (e10 = this.parseUShort()), 0 !== e10) {
      var t10 = {};
      return 1 & e10 && (t10.xPlacement = this.parseShort()), 2 & e10 && (t10.yPlacement = this.parseShort()), 4 & e10 && (t10.xAdvance = this.parseShort()), 8 & e10 && (t10.yAdvance = this.parseShort()), 16 & e10 && (t10.xPlaDevice = void 0, this.parseShort()), 32 & e10 && (t10.yPlaDevice = void 0, this.parseShort()), 64 & e10 && (t10.xAdvDevice = void 0, this.parseShort()), 128 & e10 && (t10.yAdvDevice = void 0, this.parseShort()), t10;
    }
  }, ee.prototype.parseValueRecordList = function() {
    for (var e10 = this.parseUShort(), t10 = this.parseUShort(), n3 = Array(t10), r2 = 0; r2 < t10; r2++) n3[r2] = this.parseValueRecord(e10);
    return n3;
  }, ee.prototype.parsePointer = function(e10) {
    var t10 = this.parseOffset16();
    if (t10 > 0) return new ee(this.data, this.offset + t10).parseStruct(e10);
  }, ee.prototype.parsePointer32 = function(e10) {
    var t10 = this.parseOffset32();
    if (t10 > 0) return new ee(this.data, this.offset + t10).parseStruct(e10);
  }, ee.prototype.parseListOfLists = function(e10) {
    for (var t10 = this.parseOffset16List(), n3 = t10.length, r2 = this.relativeOffset, i2 = Array(n3), o2 = 0; o2 < n3; o2++) {
      var s2 = t10[o2];
      if (0 === s2) {
        i2[o2] = void 0;
        continue;
      }
      if (this.relativeOffset = s2, e10) {
        for (var a2 = this.parseOffset16List(), l2 = Array(a2.length), c2 = 0; c2 < a2.length; c2++) this.relativeOffset = s2 + a2[c2], l2[c2] = e10.call(this);
        i2[o2] = l2;
      } else i2[o2] = this.parseUShortList();
    }
    return this.relativeOffset = r2, i2;
  }, ee.prototype.parseCoverage = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort(), n3 = this.parseUShort();
    if (1 === t10) return { format: 1, glyphs: this.parseUShortList(n3) };
    if (2 === t10) {
      for (var r2 = Array(n3), i2 = 0; i2 < n3; i2++) r2[i2] = { start: this.parseUShort(), end: this.parseUShort(), index: this.parseUShort() };
      return { format: 2, ranges: r2 };
    }
    throw Error("0x" + e10.toString(16) + ": Coverage format must be 1 or 2.");
  }, ee.prototype.parseClassDef = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    if (1 === t10) return { format: 1, startGlyph: this.parseUShort(), classes: this.parseUShortList() };
    if (2 === t10) return { format: 2, ranges: this.parseRecordList({ start: ee.uShort, end: ee.uShort, classId: ee.uShort }) };
    throw Error("0x" + e10.toString(16) + ": ClassDef format must be 1 or 2.");
  }, ee.list = function(e10, t10) {
    return function() {
      return this.parseList(e10, t10);
    };
  }, ee.list32 = function(e10, t10) {
    return function() {
      return this.parseList32(e10, t10);
    };
  }, ee.recordList = function(e10, t10) {
    return function() {
      return this.parseRecordList(e10, t10);
    };
  }, ee.recordList32 = function(e10, t10) {
    return function() {
      return this.parseRecordList32(e10, t10);
    };
  }, ee.pointer = function(e10) {
    return function() {
      return this.parsePointer(e10);
    };
  }, ee.pointer32 = function(e10) {
    return function() {
      return this.parsePointer32(e10);
    };
  }, ee.tag = ee.prototype.parseTag, ee.byte = ee.prototype.parseByte, ee.uShort = ee.offset16 = ee.prototype.parseUShort, ee.uShortList = ee.prototype.parseUShortList, ee.uLong = ee.offset32 = ee.prototype.parseULong, ee.uLongList = ee.prototype.parseULongList, ee.struct = ee.prototype.parseStruct, ee.coverage = ee.prototype.parseCoverage, ee.classDef = ee.prototype.parseClassDef;
  var et = { reserved: ee.uShort, reqFeatureIndex: ee.uShort, featureIndexes: ee.uShortList };
  ee.prototype.parseScriptList = function() {
    return this.parsePointer(ee.recordList({ tag: ee.tag, script: ee.pointer({ defaultLangSys: ee.pointer(et), langSysRecords: ee.recordList({ tag: ee.tag, langSys: ee.pointer(et) }) }) })) || [];
  }, ee.prototype.parseFeatureList = function() {
    return this.parsePointer(ee.recordList({ tag: ee.tag, feature: ee.pointer({ featureParams: ee.offset16, lookupListIndexes: ee.uShortList }) })) || [];
  }, ee.prototype.parseLookupList = function(e10) {
    return this.parsePointer(ee.list(ee.pointer(function() {
      var t10 = this.parseUShort();
      _(1 <= t10 && t10 <= 9, "GPOS/GSUB lookup type " + t10 + " unknown.");
      var n3 = this.parseUShort();
      return { lookupType: t10, lookupFlag: n3, subtables: this.parseList(ee.pointer(e10[t10])), markFilteringSet: 16 & n3 ? this.parseUShort() : void 0 };
    }))) || [];
  }, ee.prototype.parseFeatureVariationsList = function() {
    return this.parsePointer32(function() {
      var e10 = this.parseUShort(), t10 = this.parseUShort();
      return _(1 === e10 && t10 < 1, "GPOS/GSUB feature variations table unknown."), this.parseRecordList32({ conditionSetOffset: ee.offset32, featureTableSubstitutionOffset: ee.offset32 });
    }) || [];
  };
  var en = function(e10, t10) {
    for (var n3 = "", r2 = t10; r2 < t10 + 4; r2 += 1) n3 += String.fromCharCode(e10.getInt8(r2));
    return n3;
  }, er = function(e10, t10, n3) {
    for (var r2 = 0, i2 = 0; i2 < n3; i2 += 1) r2 <<= 8, r2 += e10.getUint8(t10 + i2);
    return r2;
  }, ei = function(e10, t10, n3) {
    for (var r2 = [], i2 = t10; i2 < n3; i2 += 1) r2.push(e10.getUint8(i2));
    return r2;
  }, eo = function(e10) {
    for (var t10 = "", n3 = 0; n3 < e10.length; n3 += 1) t10 += String.fromCharCode(e10[n3]);
    return t10;
  }, es = function(e10, t10) {
    var n3 = {};
    n3.version = Z(e10, t10), _(0 === n3.version, "cmap table version should be 0."), n3.numTables = Z(e10, t10 + 2);
    for (var r2 = -1, i2 = n3.numTables - 1; i2 >= 0; i2 -= 1) {
      var o2 = Z(e10, t10 + 4 + 8 * i2), s2 = Z(e10, t10 + 4 + 8 * i2 + 2);
      if (3 === o2 && (0 === s2 || 1 === s2 || 10 === s2) || 0 === o2 && (0 === s2 || 1 === s2 || 2 === s2 || 3 === s2 || 4 === s2)) {
        r2 = Q(e10, t10 + 4 + 8 * i2 + 4);
        break;
      }
    }
    if (-1 === r2) throw Error("No valid cmap sub-tables found.");
    var a2 = new ee(e10, t10 + r2);
    if (n3.format = a2.parseUShort(), 12 === n3.format) !(function(e11, t11) {
      t11.parseUShort(), e11.length = t11.parseULong(), e11.language = t11.parseULong(), e11.groupCount = n4 = t11.parseULong(), e11.glyphIndexMap = {};
      for (var n4, r3 = 0; r3 < n4; r3 += 1) for (var i3 = t11.parseULong(), o3 = t11.parseULong(), s3 = t11.parseULong(), a3 = i3; a3 <= o3; a3 += 1) e11.glyphIndexMap[a3] = s3, s3++;
    })(n3, a2);
    else if (4 === n3.format) !(function(e11, t11, n4, r3, i3) {
      e11.length = t11.parseUShort(), e11.language = t11.parseUShort(), e11.segCount = o3 = t11.parseUShort() >> 1, t11.skip("uShort", 3), e11.glyphIndexMap = {};
      for (var o3, s3 = new ee(n4, r3 + i3 + 14), a3 = new ee(n4, r3 + i3 + 16 + 2 * o3), l2 = new ee(n4, r3 + i3 + 16 + 4 * o3), c2 = new ee(n4, r3 + i3 + 16 + 6 * o3), u2 = r3 + i3 + 16 + 8 * o3, d2 = 0; d2 < o3 - 1; d2 += 1) for (var f2 = void 0, p2 = s3.parseUShort(), h2 = a3.parseUShort(), m2 = l2.parseShort(), g2 = c2.parseUShort(), v2 = h2; v2 <= p2; v2 += 1) 0 !== g2 ? 0 !== (f2 = Z(n4, u2 = c2.offset + c2.relativeOffset - 2 + g2 + (v2 - h2) * 2)) && (f2 = f2 + m2 & 65535) : f2 = v2 + m2 & 65535, e11.glyphIndexMap[v2] = f2;
    })(n3, a2, e10, t10, r2);
    else throw Error("Only format 4 and 12 cmap tables are supported (found format " + n3.format + ").");
    return n3;
  }, ea = function(e10) {
    var t10, n3 = true;
    for (t10 = e10.length - 1; t10 > 0; t10 -= 1) if (e10.get(t10).unicode > 65535) {
      console.log("Adding CMAP format 12 (needed!)"), n3 = false;
      break;
    }
    var r2 = [{ name: "version", type: "USHORT", value: 0 }, { name: "numTables", type: "USHORT", value: n3 ? 1 : 2 }, { name: "platformID", type: "USHORT", value: 3 }, { name: "encodingID", type: "USHORT", value: 1 }, { name: "offset", type: "ULONG", value: n3 ? 12 : 20 }];
    n3 || (r2 = r2.concat([{ name: "cmap12PlatformID", type: "USHORT", value: 3 }, { name: "cmap12EncodingID", type: "USHORT", value: 10 }, { name: "cmap12Offset", type: "ULONG", value: 0 }]));
    var i2 = new G("cmap", r2 = r2.concat([{ name: "format", type: "USHORT", value: 4 }, { name: "cmap4Length", type: "USHORT", value: 0 }, { name: "language", type: "USHORT", value: 0 }, { name: "segCountX2", type: "USHORT", value: 0 }, { name: "searchRange", type: "USHORT", value: 0 }, { name: "entrySelector", type: "USHORT", value: 0 }, { name: "rangeShift", type: "USHORT", value: 0 }]));
    for (i2.segments = [], t10 = 0; t10 < e10.length; t10 += 1) {
      for (var o2, s2, a2 = e10.get(t10), l2 = 0; l2 < a2.unicodes.length; l2 += 1) o2 = a2.unicodes[l2], s2 = t10, i2.segments.push({ end: o2, start: o2, delta: -(o2 - s2), offset: 0, glyphIndex: s2 });
      i2.segments = i2.segments.sort(function(e11, t11) {
        return e11.start - t11.start;
      });
    }
    i2.segments.push({ end: 65535, start: 65535, delta: 1, offset: 0 });
    var c2 = i2.segments.length, u2 = 0, d2 = [], f2 = [], p2 = [], h2 = [], m2 = [], g2 = [];
    for (t10 = 0; t10 < c2; t10 += 1) {
      var v2 = i2.segments[t10];
      v2.end <= 65535 && v2.start <= 65535 ? (d2 = d2.concat({ name: "end_" + t10, type: "USHORT", value: v2.end }), f2 = f2.concat({ name: "start_" + t10, type: "USHORT", value: v2.start }), p2 = p2.concat({ name: "idDelta_" + t10, type: "SHORT", value: v2.delta }), h2 = h2.concat({ name: "idRangeOffset_" + t10, type: "USHORT", value: v2.offset }), void 0 !== v2.glyphId && (m2 = m2.concat({ name: "glyph_" + t10, type: "USHORT", value: v2.glyphId }))) : u2 += 1, n3 || void 0 === v2.glyphIndex || (g2 = (g2 = (g2 = g2.concat({ name: "cmap12Start_" + t10, type: "ULONG", value: v2.start })).concat({ name: "cmap12End_" + t10, type: "ULONG", value: v2.end })).concat({ name: "cmap12Glyph_" + t10, type: "ULONG", value: v2.glyphIndex }));
    }
    if (i2.segCountX2 = (c2 - u2) * 2, i2.searchRange = 2 * Math.pow(2, Math.floor(Math.log(c2 - u2) / Math.log(2))), i2.entrySelector = Math.log(i2.searchRange / 2) / Math.log(2), i2.rangeShift = i2.segCountX2 - i2.searchRange, i2.fields = i2.fields.concat(d2), i2.fields.push({ name: "reservedPad", type: "USHORT", value: 0 }), i2.fields = i2.fields.concat(f2), i2.fields = i2.fields.concat(p2), i2.fields = i2.fields.concat(h2), i2.fields = i2.fields.concat(m2), i2.cmap4Length = 14 + 2 * d2.length + 2 + 2 * f2.length + 2 * p2.length + 2 * h2.length + 2 * m2.length, !n3) {
      var x2 = 16 + 4 * g2.length;
      i2.cmap12Offset = 20 + i2.cmap4Length, i2.fields = i2.fields.concat([{ name: "cmap12Format", type: "USHORT", value: 12 }, { name: "cmap12Reserved", type: "USHORT", value: 0 }, { name: "cmap12Length", type: "ULONG", value: x2 }, { name: "cmap12Language", type: "ULONG", value: 0 }, { name: "cmap12nGroups", type: "ULONG", value: g2.length / 3 }]), i2.fields = i2.fields.concat(g2);
    }
    return i2;
  }, el = [".notdef", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "endash", "dagger", "daggerdbl", "periodcentered", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "questiondown", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "emdash", "AE", "ordfeminine", "Lslash", "Oslash", "OE", "ordmasculine", "ae", "dotlessi", "lslash", "oslash", "oe", "germandbls", "onesuperior", "logicalnot", "mu", "trademark", "Eth", "onehalf", "plusminus", "Thorn", "onequarter", "divide", "brokenbar", "degree", "thorn", "threequarters", "twosuperior", "registered", "minus", "eth", "multiply", "threesuperior", "copyright", "Aacute", "Acircumflex", "Adieresis", "Agrave", "Aring", "Atilde", "Ccedilla", "Eacute", "Ecircumflex", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Ntilde", "Oacute", "Ocircumflex", "Odieresis", "Ograve", "Otilde", "Scaron", "Uacute", "Ucircumflex", "Udieresis", "Ugrave", "Yacute", "Ydieresis", "Zcaron", "aacute", "acircumflex", "adieresis", "agrave", "aring", "atilde", "ccedilla", "eacute", "ecircumflex", "edieresis", "egrave", "iacute", "icircumflex", "idieresis", "igrave", "ntilde", "oacute", "ocircumflex", "odieresis", "ograve", "otilde", "scaron", "uacute", "ucircumflex", "udieresis", "ugrave", "yacute", "ydieresis", "zcaron", "exclamsmall", "Hungarumlautsmall", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "266 ff", "onedotenleader", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "isuperior", "lsuperior", "msuperior", "nsuperior", "osuperior", "rsuperior", "ssuperior", "tsuperior", "ff", "ffi", "ffl", "parenleftinferior", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "exclamdownsmall", "centoldstyle", "Lslashsmall", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "Dotaccentsmall", "Macronsmall", "figuredash", "hypheninferior", "Ogoneksmall", "Ringsmall", "Cedillasmall", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "zerosuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall", "001.000", "001.001", "001.002", "001.003", "Black", "Bold", "Book", "Light", "Medium", "Regular", "Roman", "Semibold"], ec = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "", "endash", "dagger", "daggerdbl", "periodcentered", "", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "", "questiondown", "", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "", "ring", "cedilla", "", "hungarumlaut", "ogonek", "caron", "emdash", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "AE", "", "ordfeminine", "", "", "", "", "Lslash", "Oslash", "OE", "ordmasculine", "", "", "", "", "", "ae", "", "", "", "dotlessi", "", "", "lslash", "oslash", "oe", "germandbls"], eu = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "space", "exclamsmall", "Hungarumlautsmall", "", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "twodotenleader", "onedotenleader", "comma", "hyphen", "period", "fraction", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "colon", "semicolon", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "", "", "isuperior", "", "", "lsuperior", "msuperior", "nsuperior", "osuperior", "", "", "rsuperior", "ssuperior", "tsuperior", "", "ff", "fi", "fl", "ffi", "ffl", "parenleftinferior", "", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "exclamdownsmall", "centoldstyle", "Lslashsmall", "", "", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "", "Dotaccentsmall", "", "", "Macronsmall", "", "", "figuredash", "hypheninferior", "", "", "Ogoneksmall", "Ringsmall", "Cedillasmall", "", "", "", "onequarter", "onehalf", "threequarters", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "", "", "zerosuperior", "onesuperior", "twosuperior", "threesuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall"], ed = [".notdef", ".null", "nonmarkingreturn", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quotesingle", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "grave", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "braceleft", "bar", "braceright", "asciitilde", "Adieresis", "Aring", "Ccedilla", "Eacute", "Ntilde", "Odieresis", "Udieresis", "aacute", "agrave", "acircumflex", "adieresis", "atilde", "aring", "ccedilla", "eacute", "egrave", "ecircumflex", "edieresis", "iacute", "igrave", "icircumflex", "idieresis", "ntilde", "oacute", "ograve", "ocircumflex", "odieresis", "otilde", "uacute", "ugrave", "ucircumflex", "udieresis", "dagger", "degree", "cent", "sterling", "section", "bullet", "paragraph", "germandbls", "registered", "copyright", "trademark", "acute", "dieresis", "notequal", "AE", "Oslash", "infinity", "plusminus", "lessequal", "greaterequal", "yen", "mu", "partialdiff", "summation", "product", "pi", "integral", "ordfeminine", "ordmasculine", "Omega", "ae", "oslash", "questiondown", "exclamdown", "logicalnot", "radical", "florin", "approxequal", "Delta", "guillemotleft", "guillemotright", "ellipsis", "nonbreakingspace", "Agrave", "Atilde", "Otilde", "OE", "oe", "endash", "emdash", "quotedblleft", "quotedblright", "quoteleft", "quoteright", "divide", "lozenge", "ydieresis", "Ydieresis", "fraction", "currency", "guilsinglleft", "guilsinglright", "fi", "fl", "daggerdbl", "periodcentered", "quotesinglbase", "quotedblbase", "perthousand", "Acircumflex", "Ecircumflex", "Aacute", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Oacute", "Ocircumflex", "apple", "Ograve", "Uacute", "Ucircumflex", "Ugrave", "dotlessi", "circumflex", "tilde", "macron", "breve", "dotaccent", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "Lslash", "lslash", "Scaron", "scaron", "Zcaron", "zcaron", "brokenbar", "Eth", "eth", "Yacute", "yacute", "Thorn", "thorn", "minus", "multiply", "onesuperior", "twosuperior", "threesuperior", "onehalf", "onequarter", "threequarters", "franc", "Gbreve", "gbreve", "Idotaccent", "Scedilla", "scedilla", "Cacute", "cacute", "Ccaron", "ccaron", "dcroat"];
  function ef(e10) {
    this.font = e10;
  }
  function ep(e10) {
    this.cmap = e10;
  }
  function eh(e10, t10) {
    this.encoding = e10, this.charset = t10;
  }
  function em(e10) {
    switch (e10.version) {
      case 1:
        this.names = ed.slice();
        break;
      case 2:
        this.names = Array(e10.numberOfGlyphs);
        for (var t10 = 0; t10 < e10.numberOfGlyphs; t10++) e10.glyphNameIndex[t10] < ed.length ? this.names[t10] = ed[e10.glyphNameIndex[t10]] : this.names[t10] = e10.names[e10.glyphNameIndex[t10] - ed.length];
        break;
      case 2.5:
        this.names = Array(e10.numberOfGlyphs);
        for (var n3 = 0; n3 < e10.numberOfGlyphs; n3++) this.names[n3] = ed[n3 + e10.glyphNameIndex[n3]];
        break;
      default:
        this.names = [];
    }
  }
  ef.prototype.charToGlyphIndex = function(e10) {
    var t10 = e10.codePointAt(0), n3 = this.font.glyphs;
    if (n3) {
      for (var r2 = 0; r2 < n3.length; r2 += 1) for (var i2 = n3.get(r2), o2 = 0; o2 < i2.unicodes.length; o2 += 1) if (i2.unicodes[o2] === t10) return r2;
    }
    return null;
  }, ep.prototype.charToGlyphIndex = function(e10) {
    return this.cmap.glyphIndexMap[e10.codePointAt(0)] || 0;
  }, eh.prototype.charToGlyphIndex = function(e10) {
    var t10 = e10.codePointAt(0), n3 = this.encoding[t10];
    return this.charset.indexOf(n3);
  }, em.prototype.nameToGlyphIndex = function(e10) {
    return this.names.indexOf(e10);
  }, em.prototype.glyphIndexToName = function(e10) {
    return this.names[e10];
  };
  var eg = function(e10, t10, n3, r2, i2) {
    e10.beginPath(), e10.moveTo(t10, n3), e10.lineTo(r2, i2), e10.stroke();
  };
  function ev(e10) {
    this.bindConstructorValues(e10);
  }
  function ex(e10, t10, n3) {
    Object.defineProperty(e10, t10, { get: function() {
      return e10.path, e10[n3];
    }, set: function(t11) {
      e10[n3] = t11;
    }, enumerable: true, configurable: true });
  }
  function ey(e10, t10) {
    if (this.font = e10, this.glyphs = {}, Array.isArray(t10)) for (var n3 = 0; n3 < t10.length; n3++) {
      var r2 = t10[n3];
      r2.path.unitsPerEm = e10.unitsPerEm, this.glyphs[n3] = r2;
    }
    this.length = t10 && t10.length || 0;
  }
  ev.prototype.bindConstructorValues = function(e10) {
    var t10;
    this.index = e10.index || 0, this.name = e10.name || null, this.unicode = e10.unicode || void 0, this.unicodes = e10.unicodes || void 0 !== e10.unicode ? [e10.unicode] : [], "xMin" in e10 && (this.xMin = e10.xMin), "yMin" in e10 && (this.yMin = e10.yMin), "xMax" in e10 && (this.xMax = e10.xMax), "yMax" in e10 && (this.yMax = e10.yMax), "advanceWidth" in e10 && (this.advanceWidth = e10.advanceWidth), Object.defineProperty(this, "path", (t10 = e10.path || new D(), { configurable: true, get: function() {
      return "function" == typeof t10 && (t10 = t10()), t10;
    }, set: function(e11) {
      t10 = e11;
    } }));
  }, ev.prototype.addUnicode = function(e10) {
    0 === this.unicodes.length && (this.unicode = e10), this.unicodes.push(e10);
  }, ev.prototype.getBoundingBox = function() {
    return this.path.getBoundingBox();
  }, ev.prototype.getPath = function(e10, t10, n3, r2, i2) {
    e10 = void 0 !== e10 ? e10 : 0, t10 = void 0 !== t10 ? t10 : 0, n3 = void 0 !== n3 ? n3 : 72, r2 || (r2 = {});
    var o2, s2, a2 = r2.xScale, l2 = r2.yScale;
    if (r2.hinting && i2 && i2.hinting && (s2 = this.path && i2.hinting.exec(this, n3)), s2) o2 = i2.hinting.getCommands(s2), e10 = Math.round(e10), t10 = Math.round(t10), a2 = l2 = 1;
    else {
      o2 = this.path.commands;
      var c2 = 1 / (this.path.unitsPerEm || 1e3) * n3;
      void 0 === a2 && (a2 = c2), void 0 === l2 && (l2 = c2);
    }
    for (var u2 = new D(), d2 = 0; d2 < o2.length; d2 += 1) {
      var f2 = o2[d2];
      "M" === f2.type ? u2.moveTo(e10 + f2.x * a2, t10 + -f2.y * l2) : "L" === f2.type ? u2.lineTo(e10 + f2.x * a2, t10 + -f2.y * l2) : "Q" === f2.type ? u2.quadraticCurveTo(e10 + f2.x1 * a2, t10 + -f2.y1 * l2, e10 + f2.x * a2, t10 + -f2.y * l2) : "C" === f2.type ? u2.curveTo(e10 + f2.x1 * a2, t10 + -f2.y1 * l2, e10 + f2.x2 * a2, t10 + -f2.y2 * l2, e10 + f2.x * a2, t10 + -f2.y * l2) : "Z" === f2.type && u2.closePath();
    }
    return u2;
  }, ev.prototype.getContours = function() {
    if (void 0 === this.points) return [];
    for (var e10 = [], t10 = [], n3 = 0; n3 < this.points.length; n3 += 1) {
      var r2 = this.points[n3];
      t10.push(r2), r2.lastPointOfContour && (e10.push(t10), t10 = []);
    }
    return _(0 === t10.length, "There are still points left in the current contour."), e10;
  }, ev.prototype.getMetrics = function() {
    for (var e10 = this.path.commands, t10 = [], n3 = [], r2 = 0; r2 < e10.length; r2 += 1) {
      var i2 = e10[r2];
      "Z" !== i2.type && (t10.push(i2.x), n3.push(i2.y)), ("Q" === i2.type || "C" === i2.type) && (t10.push(i2.x1), n3.push(i2.y1)), "C" === i2.type && (t10.push(i2.x2), n3.push(i2.y2));
    }
    var o2 = { xMin: Math.min.apply(null, t10), yMin: Math.min.apply(null, n3), xMax: Math.max.apply(null, t10), yMax: Math.max.apply(null, n3), leftSideBearing: this.leftSideBearing };
    return isFinite(o2.xMin) || (o2.xMin = 0), isFinite(o2.xMax) || (o2.xMax = this.advanceWidth), isFinite(o2.yMin) || (o2.yMin = 0), isFinite(o2.yMax) || (o2.yMax = 0), o2.rightSideBearing = this.advanceWidth - o2.leftSideBearing - (o2.xMax - o2.xMin), o2;
  }, ev.prototype.draw = function(e10, t10, n3, r2, i2) {
    this.getPath(t10, n3, r2, i2).draw(e10);
  }, ev.prototype.drawPoints = function(e10, t10, n3, r2) {
    function i2(t11, n4, r3, i3) {
      e10.beginPath();
      for (var o3 = 0; o3 < t11.length; o3 += 1) e10.moveTo(n4 + t11[o3].x * i3, r3 + t11[o3].y * i3), e10.arc(n4 + t11[o3].x * i3, r3 + t11[o3].y * i3, 2, 0, 2 * Math.PI, false);
      e10.closePath(), e10.fill();
    }
    t10 = void 0 !== t10 ? t10 : 0, n3 = void 0 !== n3 ? n3 : 0, r2 = void 0 !== r2 ? r2 : 24;
    for (var o2 = 1 / this.path.unitsPerEm * r2, s2 = [], a2 = [], l2 = this.path, c2 = 0; c2 < l2.commands.length; c2 += 1) {
      var u2 = l2.commands[c2];
      void 0 !== u2.x && s2.push({ x: u2.x, y: -u2.y }), void 0 !== u2.x1 && a2.push({ x: u2.x1, y: -u2.y1 }), void 0 !== u2.x2 && a2.push({ x: u2.x2, y: -u2.y2 });
    }
    e10.fillStyle = "blue", i2(s2, t10, n3, o2), e10.fillStyle = "red", i2(a2, t10, n3, o2);
  }, ev.prototype.drawMetrics = function(e10, t10, n3, r2) {
    t10 = void 0 !== t10 ? t10 : 0, n3 = void 0 !== n3 ? n3 : 0, r2 = void 0 !== r2 ? r2 : 24, i2 = 1 / this.path.unitsPerEm * r2, e10.lineWidth = 1, e10.strokeStyle = "black", eg(e10, t10, -1e4, t10, 1e4), eg(e10, -1e4, n3, 1e4, n3);
    var i2, o2 = this.xMin || 0, s2 = this.yMin || 0, a2 = this.xMax || 0, l2 = this.yMax || 0, c2 = this.advanceWidth || 0;
    e10.strokeStyle = "blue", eg(e10, t10 + o2 * i2, -1e4, t10 + o2 * i2, 1e4), eg(e10, t10 + a2 * i2, -1e4, t10 + a2 * i2, 1e4), eg(e10, -1e4, n3 + -s2 * i2, 1e4, n3 + -s2 * i2), eg(e10, -1e4, n3 + -l2 * i2, 1e4, n3 + -l2 * i2), e10.strokeStyle = "green", eg(e10, t10 + c2 * i2, -1e4, t10 + c2 * i2, 1e4);
  }, ey.prototype.get = function(e10) {
    if (void 0 === this.glyphs[e10]) {
      this.font._push(e10), "function" == typeof this.glyphs[e10] && (this.glyphs[e10] = this.glyphs[e10]());
      var t10 = this.glyphs[e10], n3 = this.font._IndexToUnicodeMap[e10];
      if (n3) for (var r2 = 0; r2 < n3.unicodes.length; r2++) t10.addUnicode(n3.unicodes[r2]);
      this.font.cffEncoding ? this.font.isCIDFont ? t10.name = "gid" + e10 : t10.name = this.font.cffEncoding.charset[e10] : this.font.glyphNames.names && (t10.name = this.font.glyphNames.glyphIndexToName(e10)), this.glyphs[e10].advanceWidth = this.font._hmtxTableData[e10].advanceWidth, this.glyphs[e10].leftSideBearing = this.font._hmtxTableData[e10].leftSideBearing;
    } else "function" == typeof this.glyphs[e10] && (this.glyphs[e10] = this.glyphs[e10]());
    return this.glyphs[e10];
  }, ey.prototype.push = function(e10, t10) {
    this.glyphs[e10] = t10, this.length++;
  };
  var eb = function(e10, t10) {
    return new ev({ index: t10, font: e10 });
  }, ek = function(e10, t10, n3, r2, i2, o2) {
    return function() {
      var s2 = new ev({ index: t10, font: e10 });
      return s2.path = function() {
        n3(s2, r2, i2);
        var t11 = o2(e10.glyphs, s2);
        return t11.unitsPerEm = e10.unitsPerEm, t11;
      }, ex(s2, "xMin", "_xMin"), ex(s2, "xMax", "_xMax"), ex(s2, "yMin", "_yMin"), ex(s2, "yMax", "_yMax"), s2;
    };
  }, ej = function(e10, t10, n3, r2) {
    return function() {
      var i2 = new ev({ index: t10, font: e10 });
      return i2.path = function() {
        var t11 = n3(e10, i2, r2);
        return t11.unitsPerEm = e10.unitsPerEm, t11;
      }, i2;
    };
  };
  function eS(e10) {
    return e10.length < 1240 ? 107 : e10.length < 33900 ? 1131 : 32768;
  }
  function eC(e10, t10, n3) {
    var r2, i2, o2 = [], s2 = [], a2 = Z(e10, t10);
    if (0 !== a2) {
      var l2 = K(e10, t10 + 2);
      r2 = t10 + (a2 + 1) * l2 + 2;
      for (var c2 = t10 + 3, u2 = 0; u2 < a2 + 1; u2 += 1) o2.push(er(e10, c2, l2)), c2 += l2;
      i2 = r2 + o2[a2];
    } else i2 = t10 + 2;
    for (var d2 = 0; d2 < o2.length - 1; d2 += 1) {
      var f2 = ei(e10, r2 + o2[d2], r2 + o2[d2 + 1]);
      n3 && (f2 = n3(f2)), s2.push(f2);
    }
    return { objects: s2, startOffset: t10, endOffset: i2 };
  }
  function ew(e10, t10, n3) {
    var r2 = new ee(e10, t10 = void 0 !== t10 ? t10 : 0), i2 = [], o2 = [];
    for (n3 = void 0 !== n3 ? n3 : e10.length; r2.relativeOffset < n3; ) {
      var s2 = r2.parseByte();
      s2 <= 21 ? (12 === s2 && (s2 = 1200 + r2.parseByte()), i2.push([s2, o2]), o2 = []) : o2.push((function(e11, t11) {
        var n4, r3;
        if (28 === t11) return (n4 = e11.parseByte()) << 8 | (r3 = e11.parseByte());
        if (29 === t11) return n4 = e11.parseByte(), r3 = e11.parseByte(), n4 << 24 | r3 << 16 | e11.parseByte() << 8 | e11.parseByte();
        if (30 === t11) return (function(e12) {
          for (var t12 = "", n5 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "E", "E-", null, "-"]; ; ) {
            var r4 = e12.parseByte(), i3 = r4 >> 4, o3 = 15 & r4;
            if (15 === i3 || (t12 += n5[i3], 15 === o3)) break;
            t12 += n5[o3];
          }
          return parseFloat(t12);
        })(e11);
        if (t11 >= 32 && t11 <= 246) return t11 - 139;
        if (t11 >= 247 && t11 <= 250) return (t11 - 247) * 256 + (n4 = e11.parseByte()) + 108;
        if (t11 >= 251 && t11 <= 254) return -(256 * (t11 - 251)) - (n4 = e11.parseByte()) - 108;
        throw Error("Invalid b0 " + t11);
      })(r2, s2));
    }
    return (function(e11) {
      for (var t11 = {}, n4 = 0; n4 < e11.length; n4 += 1) {
        var r3 = e11[n4][0], i3 = e11[n4][1], o3 = void 0;
        if (o3 = 1 === i3.length ? i3[0] : i3, t11.hasOwnProperty(r3) && !isNaN(t11[r3])) throw Error("Object " + t11 + " already has key " + r3);
        t11[r3] = o3;
      }
      return t11;
    })(i2);
  }
  function eE(e10, t10) {
    return t10 <= 390 ? el[t10] : e10[t10 - 391];
  }
  function eO(e10, t10, n3) {
    for (var r2, i2 = {}, o2 = 0; o2 < t10.length; o2 += 1) {
      var s2 = t10[o2];
      if (Array.isArray(s2.type)) {
        var a2 = [];
        a2.length = s2.type.length;
        for (var l2 = 0; l2 < s2.type.length; l2++) void 0 === (r2 = void 0 !== e10[s2.op] ? e10[s2.op][l2] : void 0) && (r2 = void 0 !== s2.value && void 0 !== s2.value[l2] ? s2.value[l2] : null), "SID" === s2.type[l2] && (r2 = eE(n3, r2)), a2[l2] = r2;
        i2[s2.name] = a2;
      } else void 0 === (r2 = e10[s2.op]) && (r2 = void 0 !== s2.value ? s2.value : null), "SID" === s2.type && (r2 = eE(n3, r2)), i2[s2.name] = r2;
    }
    return i2;
  }
  var eT = [{ name: "version", op: 0, type: "SID" }, { name: "notice", op: 1, type: "SID" }, { name: "copyright", op: 1200, type: "SID" }, { name: "fullName", op: 2, type: "SID" }, { name: "familyName", op: 3, type: "SID" }, { name: "weight", op: 4, type: "SID" }, { name: "isFixedPitch", op: 1201, type: "number", value: 0 }, { name: "italicAngle", op: 1202, type: "number", value: 0 }, { name: "underlinePosition", op: 1203, type: "number", value: -100 }, { name: "underlineThickness", op: 1204, type: "number", value: 50 }, { name: "paintType", op: 1205, type: "number", value: 0 }, { name: "charstringType", op: 1206, type: "number", value: 2 }, { name: "fontMatrix", op: 1207, type: ["real", "real", "real", "real", "real", "real"], value: [1e-3, 0, 0, 1e-3, 0, 0] }, { name: "uniqueId", op: 13, type: "number" }, { name: "fontBBox", op: 5, type: ["number", "number", "number", "number"], value: [0, 0, 0, 0] }, { name: "strokeWidth", op: 1208, type: "number", value: 0 }, { name: "xuid", op: 14, type: [], value: null }, { name: "charset", op: 15, type: "offset", value: 0 }, { name: "encoding", op: 16, type: "offset", value: 0 }, { name: "charStrings", op: 17, type: "offset", value: 0 }, { name: "private", op: 18, type: ["number", "offset"], value: [0, 0] }, { name: "ros", op: 1230, type: ["SID", "SID", "number"] }, { name: "cidFontVersion", op: 1231, type: "number", value: 0 }, { name: "cidFontRevision", op: 1232, type: "number", value: 0 }, { name: "cidFontType", op: 1233, type: "number", value: 0 }, { name: "cidCount", op: 1234, type: "number", value: 8720 }, { name: "uidBase", op: 1235, type: "number" }, { name: "fdArray", op: 1236, type: "offset" }, { name: "fdSelect", op: 1237, type: "offset" }, { name: "fontName", op: 1238, type: "SID" }], eI = [{ name: "subrs", op: 19, type: "offset", value: 0 }, { name: "defaultWidthX", op: 20, type: "number", value: 0 }, { name: "nominalWidthX", op: 21, type: "number", value: 0 }];
  function eA(e10, t10, n3, r2) {
    for (var i2 = [], o2 = 0; o2 < n3.length; o2 += 1) {
      var s2 = (c2 = new DataView(new Uint8Array(n3[o2]).buffer), eO(ew(c2, 0, c2.byteLength), eT, r2));
      s2._subrs = [], s2._subrsBias = 0, s2._defaultWidthX = 0, s2._nominalWidthX = 0;
      var a2 = s2.private[0], l2 = s2.private[1];
      if (0 !== a2 && 0 !== l2) {
        var c2, u2 = eO(ew(e10, l2 + t10, a2), eI, r2);
        s2._defaultWidthX = u2.defaultWidthX, s2._nominalWidthX = u2.nominalWidthX, 0 !== u2.subrs && (s2._subrs = eC(e10, l2 + u2.subrs + t10).objects, s2._subrsBias = eS(s2._subrs)), s2._privateDict = u2;
      }
      i2.push(s2);
    }
    return i2;
  }
  function eD(e10, t10, n3) {
    var r2, i2, o2, s2, a2, l2, c2, u2, d2 = new D(), f2 = [], p2 = 0, h2 = false, m2 = false, g2 = 0, v2 = 0;
    if (e10.isCIDFont) {
      var x2 = e10.tables.cff.topDict._fdSelect[t10.index], y2 = e10.tables.cff.topDict._fdArray[x2];
      a2 = y2._subrs, l2 = y2._subrsBias, c2 = y2._defaultWidthX, u2 = y2._nominalWidthX;
    } else a2 = e10.tables.cff.topDict._subrs, l2 = e10.tables.cff.topDict._subrsBias, c2 = e10.tables.cff.topDict._defaultWidthX, u2 = e10.tables.cff.topDict._nominalWidthX;
    var b2 = c2;
    function k2(e11, t11) {
      m2 && d2.closePath(), d2.moveTo(e11, t11), m2 = true;
    }
    function j2() {
      f2.length % 2 == 0 || h2 || (b2 = f2.shift() + u2), p2 += f2.length >> 1, f2.length = 0, h2 = true;
    }
    return !(function n4(c3) {
      for (var x3, y3, S2, C2, w2, E2, O2, T2, I2, A2, D2, _2, R2 = 0; R2 < c3.length; ) {
        var M2 = c3[R2];
        switch (R2 += 1, M2) {
          case 1:
          case 3:
          case 18:
          case 23:
            j2();
            break;
          case 4:
            f2.length > 1 && !h2 && (b2 = f2.shift() + u2, h2 = true), v2 += f2.pop(), k2(g2, v2);
            break;
          case 5:
            for (; f2.length > 0; ) g2 += f2.shift(), v2 += f2.shift(), d2.lineTo(g2, v2);
            break;
          case 6:
            for (; f2.length > 0 && (g2 += f2.shift(), d2.lineTo(g2, v2), 0 !== f2.length); ) v2 += f2.shift(), d2.lineTo(g2, v2);
            break;
          case 7:
            for (; f2.length > 0 && (v2 += f2.shift(), d2.lineTo(g2, v2), 0 !== f2.length); ) g2 += f2.shift(), d2.lineTo(g2, v2);
            break;
          case 8:
            for (; f2.length > 0; ) r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          case 10:
            (E2 = a2[w2 = f2.pop() + l2]) && n4(E2);
            break;
          case 11:
            return;
          case 12:
            switch (M2 = c3[R2], R2 += 1, M2) {
              case 35:
                r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), O2 = o2 + f2.shift(), T2 = s2 + f2.shift(), I2 = O2 + f2.shift(), A2 = T2 + f2.shift(), D2 = I2 + f2.shift(), _2 = A2 + f2.shift(), g2 = D2 + f2.shift(), v2 = _2 + f2.shift(), f2.shift(), d2.curveTo(r2, i2, o2, s2, O2, T2), d2.curveTo(I2, A2, D2, _2, g2, v2);
                break;
              case 34:
                r2 = g2 + f2.shift(), i2 = v2, o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), O2 = o2 + f2.shift(), T2 = s2, I2 = O2 + f2.shift(), A2 = s2, D2 = I2 + f2.shift(), _2 = v2, g2 = D2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, O2, T2), d2.curveTo(I2, A2, D2, _2, g2, v2);
                break;
              case 36:
                r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), O2 = o2 + f2.shift(), T2 = s2, I2 = O2 + f2.shift(), A2 = s2, D2 = I2 + f2.shift(), _2 = A2 + f2.shift(), g2 = D2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, O2, T2), d2.curveTo(I2, A2, D2, _2, g2, v2);
                break;
              case 37:
                r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), O2 = o2 + f2.shift(), T2 = s2 + f2.shift(), I2 = O2 + f2.shift(), A2 = T2 + f2.shift(), D2 = I2 + f2.shift(), _2 = A2 + f2.shift(), Math.abs(D2 - g2) > Math.abs(_2 - v2) ? g2 = D2 + f2.shift() : v2 = _2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, O2, T2), d2.curveTo(I2, A2, D2, _2, g2, v2);
                break;
              default:
                console.log("Glyph " + t10.index + ": unknown operator 1200" + M2), f2.length = 0;
            }
            break;
          case 14:
            f2.length > 0 && !h2 && (b2 = f2.shift() + u2, h2 = true), m2 && (d2.closePath(), m2 = false);
            break;
          case 19:
          case 20:
            j2(), R2 += p2 + 7 >> 3;
            break;
          case 21:
            f2.length > 2 && !h2 && (b2 = f2.shift() + u2, h2 = true), v2 += f2.pop(), k2(g2 += f2.pop(), v2);
            break;
          case 22:
            f2.length > 1 && !h2 && (b2 = f2.shift() + u2, h2 = true), k2(g2 += f2.pop(), v2);
            break;
          case 24:
            for (; f2.length > 2; ) r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, g2, v2);
            g2 += f2.shift(), v2 += f2.shift(), d2.lineTo(g2, v2);
            break;
          case 25:
            for (; f2.length > 6; ) g2 += f2.shift(), v2 += f2.shift(), d2.lineTo(g2, v2);
            r2 = g2 + f2.shift(), i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          case 26:
            for (f2.length % 2 && (g2 += f2.shift()); f2.length > 0; ) r2 = g2, i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2, v2 = s2 + f2.shift(), d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          case 27:
            for (f2.length % 2 && (v2 += f2.shift()); f2.length > 0; ) r2 = g2 + f2.shift(), i2 = v2, o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2, d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          case 28:
            x3 = c3[R2], y3 = c3[R2 + 1], f2.push((x3 << 24 | y3 << 16) >> 16), R2 += 2;
            break;
          case 29:
            w2 = f2.pop() + e10.gsubrsBias, (E2 = e10.gsubrs[w2]) && n4(E2);
            break;
          case 30:
            for (; f2.length > 0 && (r2 = g2, i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2 + (1 === f2.length ? f2.shift() : 0), d2.curveTo(r2, i2, o2, s2, g2, v2), 0 !== f2.length); ) r2 = g2 + f2.shift(), i2 = v2, o2 = r2 + f2.shift(), v2 = (s2 = i2 + f2.shift()) + f2.shift(), g2 = o2 + (1 === f2.length ? f2.shift() : 0), d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          case 31:
            for (; f2.length > 0 && (r2 = g2 + f2.shift(), i2 = v2, o2 = r2 + f2.shift(), v2 = (s2 = i2 + f2.shift()) + f2.shift(), g2 = o2 + (1 === f2.length ? f2.shift() : 0), d2.curveTo(r2, i2, o2, s2, g2, v2), 0 !== f2.length); ) r2 = g2, i2 = v2 + f2.shift(), o2 = r2 + f2.shift(), s2 = i2 + f2.shift(), g2 = o2 + f2.shift(), v2 = s2 + (1 === f2.length ? f2.shift() : 0), d2.curveTo(r2, i2, o2, s2, g2, v2);
            break;
          default:
            M2 < 32 ? console.log("Glyph " + t10.index + ": unknown operator " + M2) : M2 < 247 ? f2.push(M2 - 139) : M2 < 251 ? (x3 = c3[R2], R2 += 1, f2.push((M2 - 247) * 256 + x3 + 108)) : M2 < 255 ? (x3 = c3[R2], R2 += 1, f2.push(-(256 * (M2 - 251)) - x3 - 108)) : (x3 = c3[R2], y3 = c3[R2 + 1], S2 = c3[R2 + 2], C2 = c3[R2 + 3], R2 += 4, f2.push((x3 << 24 | y3 << 16 | S2 << 8 | C2) / 65536));
        }
      }
    })(n3), t10.advanceWidth = b2, d2;
  }
  function e_(e10, t10) {
    var n3, r2 = el.indexOf(e10);
    return r2 >= 0 && (n3 = r2), (r2 = t10.indexOf(e10)) >= 0 ? n3 = r2 + el.length : (n3 = el.length + t10.length, t10.push(e10)), n3;
  }
  function eR(e10, t10, n3) {
    for (var r2 = {}, i2 = 0; i2 < e10.length; i2 += 1) {
      var o2 = e10[i2], s2 = t10[o2.name];
      void 0 !== s2 && !(function e11(t11, n4) {
        if (t11 === n4) return true;
        if (!(Array.isArray(t11) && Array.isArray(n4)) || t11.length !== n4.length) return false;
        for (var r3 = 0; r3 < t11.length; r3 += 1) if (!e11(t11[r3], n4[r3])) return false;
        return true;
      })(s2, o2.value) && ("SID" === o2.type && (s2 = e_(s2, n3)), r2[o2.op] = { name: o2.name, type: o2.type, value: s2 });
    }
    return r2;
  }
  function eM(e10, t10) {
    var n3 = new G("Top DICT", [{ name: "dict", type: "DICT", value: {} }]);
    return n3.dict = eR(eT, e10, t10), n3;
  }
  function eP(e10) {
    var t10 = new G("Top DICT INDEX", [{ name: "topDicts", type: "INDEX", value: [] }]);
    return t10.topDicts = [{ name: "topDict_0", type: "TABLE", value: e10 }], t10;
  }
  var eL = function(e10, t10, n3, r2) {
    n3.tables.cff = {};
    var i2, o2, s2, a2, l2 = ((s2 = {}).formatMajor = K(e10, t10), s2.formatMinor = K(e10, t10 + 1), s2.size = K(e10, t10 + 2), s2.offsetSize = K(e10, t10 + 3), s2.startOffset = t10, s2.endOffset = t10 + 4, s2), c2 = eC(e10, l2.endOffset, eo), u2 = eC(e10, c2.endOffset), d2 = eC(e10, u2.endOffset, eo);
    n3.gsubrs = eC(e10, d2.endOffset).objects, n3.gsubrsBias = eS(n3.gsubrs);
    var f2 = eA(e10, t10, u2.objects, d2.objects);
    if (1 !== f2.length) throw Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = " + f2.length);
    var p2 = f2[0];
    if (n3.tables.cff.topDict = p2, p2._privateDict && (n3.defaultWidthX = p2._privateDict.defaultWidthX, n3.nominalWidthX = p2._privateDict.nominalWidthX), void 0 !== p2.ros[0] && void 0 !== p2.ros[1] && (n3.isCIDFont = true), n3.isCIDFont) {
      var h2 = p2.fdArray, m2 = p2.fdSelect;
      if (0 === h2 || 0 === m2) throw Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");
      var g2 = eC(e10, h2 += t10), v2 = eA(e10, t10, g2.objects, d2.objects);
      p2._fdArray = v2, p2._fdSelect = (function(e11, t11, n4, r3) {
        var i3 = [], o3 = new ee(e11, t11), s3 = o3.parseCard8();
        if (0 === s3) for (var a3 = 0; a3 < n4; a3++) {
          if ((l3 = o3.parseCard8()) >= r3) throw Error("CFF table CID Font FDSelect has bad FD index value " + l3 + " (FD count " + r3 + ")");
          i3.push(l3);
        }
        else if (3 === s3) {
          var l3, c3, u3 = o3.parseCard16(), d3 = o3.parseCard16();
          if (0 !== d3) throw Error("CFF Table CID Font FDSelect format 3 range has bad initial GID " + d3);
          for (var f3 = 0; f3 < u3; f3++) {
            if (l3 = o3.parseCard8(), c3 = o3.parseCard16(), l3 >= r3) throw Error("CFF table CID Font FDSelect has bad FD index value " + l3 + " (FD count " + r3 + ")");
            if (c3 > n4) throw Error("CFF Table CID Font FDSelect format 3 range has bad GID " + c3);
            for (; d3 < c3; d3++) i3.push(l3);
            d3 = c3;
          }
          if (c3 !== n4) throw Error("CFF Table CID Font FDSelect format 3 range has bad final GID " + c3);
        } else throw Error("CFF Table CID Font FDSelect table has unsupported format " + s3);
        return i3;
      })(e10, m2 += t10, n3.numGlyphs, v2.length);
    }
    var x2 = t10 + p2.private[1], y2 = (i2 = p2.private[0], o2 = d2.objects, eO(ew(e10, x2, i2), eI, o2));
    n3.defaultWidthX = y2.defaultWidthX, n3.nominalWidthX = y2.nominalWidthX, 0 !== y2.subrs ? (n3.subrs = eC(e10, x2 + y2.subrs).objects, n3.subrsBias = eS(n3.subrs)) : (n3.subrs = [], n3.subrsBias = 0), r2.lowMemory ? n3.nGlyphs = (a2 = (function(e11, t11) {
      var n4, r3, i3 = [], o3 = Z(e11, t11);
      if (0 !== o3) {
        var s3 = K(e11, t11 + 2);
        n4 = t11 + (o3 + 1) * s3 + 2;
        for (var a3 = t11 + 3, l3 = 0; l3 < o3 + 1; l3 += 1) i3.push(er(e11, a3, s3)), a3 += s3;
        r3 = n4 + i3[o3];
      } else r3 = t11 + 2;
      return { offsets: i3, startOffset: t11, endOffset: r3 };
    })(e10, t10 + p2.charStrings)).offsets.length : n3.nGlyphs = (a2 = eC(e10, t10 + p2.charStrings)).objects.length;
    var b2 = (function(e11, t11, n4, r3) {
      var i3, o3, s3 = new ee(e11, t11);
      n4 -= 1;
      var a3 = [".notdef"], l3 = s3.parseCard8();
      if (0 === l3) for (var c3 = 0; c3 < n4; c3 += 1) i3 = s3.parseSID(), a3.push(eE(r3, i3));
      else if (1 === l3) for (; a3.length <= n4; ) {
        i3 = s3.parseSID(), o3 = s3.parseCard8();
        for (var u3 = 0; u3 <= o3; u3 += 1) a3.push(eE(r3, i3)), i3 += 1;
      }
      else if (2 === l3) for (; a3.length <= n4; ) {
        i3 = s3.parseSID(), o3 = s3.parseCard16();
        for (var d3 = 0; d3 <= o3; d3 += 1) a3.push(eE(r3, i3)), i3 += 1;
      }
      else throw Error("Unknown charset format " + l3);
      return a3;
    })(e10, t10 + p2.charset, n3.nGlyphs, d2.objects);
    if (0 === p2.encoding ? n3.cffEncoding = new eh(ec, b2) : 1 === p2.encoding ? n3.cffEncoding = new eh(eu, b2) : n3.cffEncoding = (function(e11, t11, n4) {
      var r3, i3 = {}, o3 = new ee(e11, t11), s3 = o3.parseCard8();
      if (0 === s3) for (var a3 = o3.parseCard8(), l3 = 0; l3 < a3; l3 += 1) i3[r3 = o3.parseCard8()] = l3;
      else if (1 === s3) {
        var c3 = o3.parseCard8();
        r3 = 1;
        for (var u3 = 0; u3 < c3; u3 += 1) for (var d3 = o3.parseCard8(), f3 = o3.parseCard8(), p3 = d3; p3 <= d3 + f3; p3 += 1) i3[p3] = r3, r3 += 1;
      } else throw Error("Unknown encoding format " + s3);
      return new eh(i3, n4);
    })(e10, t10 + p2.encoding, b2), n3.encoding = n3.encoding || n3.cffEncoding, n3.glyphs = new ey(n3), r2.lowMemory) n3._push = function(r3) {
      var i3 = (function(e11, t11, n4, r4) {
        var i4 = Z(n4, r4), o3 = 0;
        if (0 !== i4) {
          var s3 = K(n4, r4 + 2);
          o3 = r4 + (i4 + 1) * s3 + 2;
        }
        return ei(n4, o3 + t11[e11], o3 + t11[e11 + 1]);
      })(r3, a2.offsets, e10, t10 + p2.charStrings);
      n3.glyphs.push(r3, ej(n3, r3, eD, i3));
    };
    else for (var k2 = 0; k2 < n3.nGlyphs; k2 += 1) {
      var j2 = a2.objects[k2];
      n3.glyphs.push(k2, ej(n3, k2, eD, j2));
    }
  }, eF = function(e10, t10) {
    for (var n3, r2, i2, o2 = new G("CFF ", [{ name: "header", type: "RECORD" }, { name: "nameIndex", type: "RECORD" }, { name: "topDictIndex", type: "RECORD" }, { name: "stringIndex", type: "RECORD" }, { name: "globalSubrIndex", type: "RECORD" }, { name: "charsets", type: "RECORD" }, { name: "charStringsIndex", type: "RECORD" }, { name: "privateDict", type: "RECORD" }]), s2 = 1 / t10.unitsPerEm, a2 = { version: t10.version, fullName: t10.fullName, familyName: t10.familyName, weight: t10.weightName, fontBBox: t10.fontBBox || [0, 0, 0, 0], fontMatrix: [s2, 0, 0, s2, 0, 0], charset: 999, encoding: 0, charStrings: 999, private: [0, 999] }, l2 = [], c2 = 1; c2 < e10.length; c2 += 1) i2 = e10.get(c2), l2.push(i2.name);
    var u2 = [];
    o2.header = new G("Header", [{ name: "major", type: "Card8", value: 1 }, { name: "minor", type: "Card8", value: 0 }, { name: "hdrSize", type: "Card8", value: 4 }, { name: "major", type: "Card8", value: 1 }]), o2.nameIndex = (function(e11) {
      var t11 = new G("Name INDEX", [{ name: "names", type: "INDEX", value: [] }]);
      t11.names = [];
      for (var n4 = 0; n4 < e11.length; n4 += 1) t11.names.push({ name: "name_" + n4, type: "NAME", value: e11[n4] });
      return t11;
    })([t10.postScriptName]);
    var d2 = eM(a2, u2);
    return o2.topDictIndex = eP(d2), o2.globalSubrIndex = new G("Global Subr INDEX", [{ name: "subrs", type: "INDEX", value: [] }]), o2.charsets = (function(e11, t11) {
      for (var n4 = new G("Charsets", [{ name: "format", type: "Card8", value: 0 }]), r3 = 0; r3 < e11.length; r3 += 1) {
        var i3 = e_(e11[r3], t11);
        n4.fields.push({ name: "glyph_" + r3, type: "SID", value: i3 });
      }
      return n4;
    })(l2, u2), o2.charStringsIndex = (function(e11) {
      for (var t11 = new G("CharStrings INDEX", [{ name: "charStrings", type: "INDEX", value: [] }]), n4 = 0; n4 < e11.length; n4 += 1) {
        var r3 = e11.get(n4), i3 = (function(e12) {
          var t12 = [], n5 = e12.path;
          t12.push({ name: "width", type: "NUMBER", value: e12.advanceWidth });
          for (var r4 = 0, i4 = 0, o3 = 0; o3 < n5.commands.length; o3 += 1) {
            var s3 = void 0, a3 = void 0, l3 = n5.commands[o3];
            if ("Q" === l3.type) {
              var c3 = 1 / 3, u3 = 2 / 3;
              l3 = { type: "C", x: l3.x, y: l3.y, x1: Math.round(c3 * r4 + u3 * l3.x1), y1: Math.round(c3 * i4 + u3 * l3.y1), x2: Math.round(c3 * l3.x + u3 * l3.x1), y2: Math.round(c3 * l3.y + u3 * l3.y1) };
            }
            if ("M" === l3.type) s3 = Math.round(l3.x - r4), a3 = Math.round(l3.y - i4), t12.push({ name: "dx", type: "NUMBER", value: s3 }), t12.push({ name: "dy", type: "NUMBER", value: a3 }), t12.push({ name: "rmoveto", type: "OP", value: 21 }), r4 = Math.round(l3.x), i4 = Math.round(l3.y);
            else if ("L" === l3.type) s3 = Math.round(l3.x - r4), a3 = Math.round(l3.y - i4), t12.push({ name: "dx", type: "NUMBER", value: s3 }), t12.push({ name: "dy", type: "NUMBER", value: a3 }), t12.push({ name: "rlineto", type: "OP", value: 5 }), r4 = Math.round(l3.x), i4 = Math.round(l3.y);
            else if ("C" === l3.type) {
              var d3 = Math.round(l3.x1 - r4), f2 = Math.round(l3.y1 - i4), p2 = Math.round(l3.x2 - l3.x1), h2 = Math.round(l3.y2 - l3.y1);
              s3 = Math.round(l3.x - l3.x2), a3 = Math.round(l3.y - l3.y2), t12.push({ name: "dx1", type: "NUMBER", value: d3 }), t12.push({ name: "dy1", type: "NUMBER", value: f2 }), t12.push({ name: "dx2", type: "NUMBER", value: p2 }), t12.push({ name: "dy2", type: "NUMBER", value: h2 }), t12.push({ name: "dx", type: "NUMBER", value: s3 }), t12.push({ name: "dy", type: "NUMBER", value: a3 }), t12.push({ name: "rrcurveto", type: "OP", value: 8 }), r4 = Math.round(l3.x), i4 = Math.round(l3.y);
            }
          }
          return t12.push({ name: "endchar", type: "OP", value: 14 }), t12;
        })(r3);
        t11.charStrings.push({ name: r3.name, type: "CHARSTRING", value: i3 });
      }
      return t11;
    })(e10), n3 = {}, (r2 = new G("Private DICT", [{ name: "dict", type: "DICT", value: {} }])).dict = eR(eI, n3, u2), o2.privateDict = r2, o2.stringIndex = (function(e11) {
      var t11 = new G("String INDEX", [{ name: "strings", type: "INDEX", value: [] }]);
      t11.strings = [];
      for (var n4 = 0; n4 < e11.length; n4 += 1) t11.strings.push({ name: "string_" + n4, type: "STRING", value: e11[n4] });
      return t11;
    })(u2), a2.charset = o2.header.sizeOf() + o2.nameIndex.sizeOf() + o2.topDictIndex.sizeOf() + o2.stringIndex.sizeOf() + o2.globalSubrIndex.sizeOf(), a2.encoding = 0, a2.charStrings = a2.charset + o2.charsets.sizeOf(), a2.private[1] = a2.charStrings + o2.charStringsIndex.sizeOf(), o2.topDictIndex = eP(d2 = eM(a2, u2)), o2;
  }, eU = function(e10, t10) {
    var n3 = {}, r2 = new ee(e10, t10);
    return n3.version = r2.parseVersion(), n3.fontRevision = Math.round(1e3 * r2.parseFixed()) / 1e3, n3.checkSumAdjustment = r2.parseULong(), n3.magicNumber = r2.parseULong(), _(1594834165 === n3.magicNumber, "Font header has wrong magic number."), n3.flags = r2.parseUShort(), n3.unitsPerEm = r2.parseUShort(), n3.created = r2.parseLongDateTime(), n3.modified = r2.parseLongDateTime(), n3.xMin = r2.parseShort(), n3.yMin = r2.parseShort(), n3.xMax = r2.parseShort(), n3.yMax = r2.parseShort(), n3.macStyle = r2.parseUShort(), n3.lowestRecPPEM = r2.parseUShort(), n3.fontDirectionHint = r2.parseShort(), n3.indexToLocFormat = r2.parseShort(), n3.glyphDataFormat = r2.parseShort(), n3;
  }, eN = function(e10) {
    var t10 = Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) + 2082844800, n3 = t10;
    return e10.createdTimestamp && (n3 = e10.createdTimestamp + 2082844800), new G("head", [{ name: "version", type: "FIXED", value: 65536 }, { name: "fontRevision", type: "FIXED", value: 65536 }, { name: "checkSumAdjustment", type: "ULONG", value: 0 }, { name: "magicNumber", type: "ULONG", value: 1594834165 }, { name: "flags", type: "USHORT", value: 0 }, { name: "unitsPerEm", type: "USHORT", value: 1e3 }, { name: "created", type: "LONGDATETIME", value: n3 }, { name: "modified", type: "LONGDATETIME", value: t10 }, { name: "xMin", type: "SHORT", value: 0 }, { name: "yMin", type: "SHORT", value: 0 }, { name: "xMax", type: "SHORT", value: 0 }, { name: "yMax", type: "SHORT", value: 0 }, { name: "macStyle", type: "USHORT", value: 0 }, { name: "lowestRecPPEM", type: "USHORT", value: 0 }, { name: "fontDirectionHint", type: "SHORT", value: 2 }, { name: "indexToLocFormat", type: "SHORT", value: 0 }, { name: "glyphDataFormat", type: "SHORT", value: 0 }], e10);
  }, eB = function(e10, t10) {
    var n3 = {}, r2 = new ee(e10, t10);
    return n3.version = r2.parseVersion(), n3.ascender = r2.parseShort(), n3.descender = r2.parseShort(), n3.lineGap = r2.parseShort(), n3.advanceWidthMax = r2.parseUShort(), n3.minLeftSideBearing = r2.parseShort(), n3.minRightSideBearing = r2.parseShort(), n3.xMaxExtent = r2.parseShort(), n3.caretSlopeRise = r2.parseShort(), n3.caretSlopeRun = r2.parseShort(), n3.caretOffset = r2.parseShort(), r2.relativeOffset += 8, n3.metricDataFormat = r2.parseShort(), n3.numberOfHMetrics = r2.parseUShort(), n3;
  }, ez = function(e10, t10, n3, r2, i2, o2, s2) {
    if (s2.lowMemory) {
      e10._hmtxTableData = {};
      for (var a2, l2, c2 = new ee(t10, n3), u2 = 0; u2 < i2; u2 += 1) u2 < r2 && (a2 = c2.parseUShort(), l2 = c2.parseShort()), e10._hmtxTableData[u2] = { advanceWidth: a2, leftSideBearing: l2 };
    } else !(function(e11, t11, n4, r3, i3) {
      for (var o3, s3, a3 = new ee(e11, t11), l3 = 0; l3 < r3; l3 += 1) {
        l3 < n4 && (o3 = a3.parseUShort(), s3 = a3.parseShort());
        var c3 = i3.get(l3);
        c3.advanceWidth = o3, c3.leftSideBearing = s3;
      }
    })(t10, n3, r2, i2, o2);
  }, eG = function(e10) {
    for (var t10 = new G("hmtx", []), n3 = 0; n3 < e10.length; n3 += 1) {
      var r2 = e10.get(n3), i2 = r2.advanceWidth || 0, o2 = r2.leftSideBearing || 0;
      t10.fields.push({ name: "advanceWidth_" + n3, type: "USHORT", value: i2 }), t10.fields.push({ name: "leftSideBearing_" + n3, type: "SHORT", value: o2 });
    }
    return t10;
  }, eX = function(e10) {
    for (var t10 = new G("ltag", [{ name: "version", type: "ULONG", value: 1 }, { name: "flags", type: "ULONG", value: 0 }, { name: "numTags", type: "ULONG", value: e10.length }]), n3 = "", r2 = 12 + 4 * e10.length, i2 = 0; i2 < e10.length; ++i2) {
      var o2 = n3.indexOf(e10[i2]);
      o2 < 0 && (o2 = n3.length, n3 += e10[i2]), t10.fields.push({ name: "offset " + i2, type: "USHORT", value: r2 + o2 }), t10.fields.push({ name: "length " + i2, type: "USHORT", value: e10[i2].length });
    }
    return t10.fields.push({ name: "stringPool", type: "CHARARRAY", value: n3 }), t10;
  }, eH = function(e10, t10) {
    var n3 = new ee(e10, t10);
    _(1 === n3.parseULong(), "Unsupported ltag table version."), n3.skip("uLong", 1);
    for (var r2 = n3.parseULong(), i2 = [], o2 = 0; o2 < r2; o2++) {
      for (var s2 = "", a2 = t10 + n3.parseUShort(), l2 = n3.parseUShort(), c2 = a2; c2 < a2 + l2; ++c2) s2 += String.fromCharCode(e10.getInt8(c2));
      i2.push(s2);
    }
    return i2;
  }, eW = function(e10, t10) {
    var n3 = {}, r2 = new ee(e10, t10);
    return n3.version = r2.parseVersion(), n3.numGlyphs = r2.parseUShort(), 1 === n3.version && (n3.maxPoints = r2.parseUShort(), n3.maxContours = r2.parseUShort(), n3.maxCompositePoints = r2.parseUShort(), n3.maxCompositeContours = r2.parseUShort(), n3.maxZones = r2.parseUShort(), n3.maxTwilightPoints = r2.parseUShort(), n3.maxStorage = r2.parseUShort(), n3.maxFunctionDefs = r2.parseUShort(), n3.maxInstructionDefs = r2.parseUShort(), n3.maxStackElements = r2.parseUShort(), n3.maxSizeOfInstructions = r2.parseUShort(), n3.maxComponentElements = r2.parseUShort(), n3.maxComponentDepth = r2.parseUShort()), n3;
  }, eq = ["copyright", "fontFamily", "fontSubfamily", "uniqueID", "fullName", "version", "postScriptName", "trademark", "manufacturer", "designer", "description", "manufacturerURL", "designerURL", "license", "licenseURL", "reserved", "preferredFamily", "preferredSubfamily", "compatibleFullName", "sampleText", "postScriptFindFontName", "wwsFamily", "wwsSubfamily"], eV = { 0: "en", 1: "fr", 2: "de", 3: "it", 4: "nl", 5: "sv", 6: "es", 7: "da", 8: "pt", 9: "no", 10: "he", 11: "ja", 12: "ar", 13: "fi", 14: "el", 15: "is", 16: "mt", 17: "tr", 18: "hr", 19: "zh-Hant", 20: "ur", 21: "hi", 22: "th", 23: "ko", 24: "lt", 25: "pl", 26: "hu", 27: "es", 28: "lv", 29: "se", 30: "fo", 31: "fa", 32: "ru", 33: "zh", 34: "nl-BE", 35: "ga", 36: "sq", 37: "ro", 38: "cz", 39: "sk", 40: "si", 41: "yi", 42: "sr", 43: "mk", 44: "bg", 45: "uk", 46: "be", 47: "uz", 48: "kk", 49: "az-Cyrl", 50: "az-Arab", 51: "hy", 52: "ka", 53: "mo", 54: "ky", 55: "tg", 56: "tk", 57: "mn-CN", 58: "mn", 59: "ps", 60: "ks", 61: "ku", 62: "sd", 63: "bo", 64: "ne", 65: "sa", 66: "mr", 67: "bn", 68: "as", 69: "gu", 70: "pa", 71: "or", 72: "ml", 73: "kn", 74: "ta", 75: "te", 76: "si", 77: "my", 78: "km", 79: "lo", 80: "vi", 81: "id", 82: "tl", 83: "ms", 84: "ms-Arab", 85: "am", 86: "ti", 87: "om", 88: "so", 89: "sw", 90: "rw", 91: "rn", 92: "ny", 93: "mg", 94: "eo", 128: "cy", 129: "eu", 130: "ca", 131: "la", 132: "qu", 133: "gn", 134: "ay", 135: "tt", 136: "ug", 137: "dz", 138: "jv", 139: "su", 140: "gl", 141: "af", 142: "br", 143: "iu", 144: "gd", 145: "gv", 146: "ga", 147: "to", 148: "el-polyton", 149: "kl", 150: "az", 151: "nn" }, e$ = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 5, 11: 1, 12: 4, 13: 0, 14: 6, 15: 0, 16: 0, 17: 0, 18: 0, 19: 2, 20: 4, 21: 9, 22: 21, 23: 3, 24: 29, 25: 29, 26: 29, 27: 29, 28: 29, 29: 0, 30: 0, 31: 4, 32: 7, 33: 25, 34: 0, 35: 0, 36: 0, 37: 0, 38: 29, 39: 29, 40: 0, 41: 5, 42: 7, 43: 7, 44: 7, 45: 7, 46: 7, 47: 7, 48: 7, 49: 7, 50: 4, 51: 24, 52: 23, 53: 7, 54: 7, 55: 7, 56: 7, 57: 27, 58: 7, 59: 4, 60: 4, 61: 4, 62: 4, 63: 26, 64: 9, 65: 9, 66: 9, 67: 13, 68: 13, 69: 11, 70: 10, 71: 12, 72: 17, 73: 16, 74: 14, 75: 15, 76: 18, 77: 19, 78: 20, 79: 22, 80: 30, 81: 0, 82: 0, 83: 0, 84: 4, 85: 28, 86: 28, 87: 28, 88: 0, 89: 0, 90: 0, 91: 0, 92: 0, 93: 0, 94: 0, 128: 0, 129: 0, 130: 0, 131: 0, 132: 0, 133: 0, 134: 0, 135: 7, 136: 4, 137: 26, 138: 0, 139: 0, 140: 0, 141: 0, 142: 0, 143: 28, 144: 0, 145: 0, 146: 0, 147: 0, 148: 6, 149: 0, 150: 0, 151: 0 }, eY = { 1078: "af", 1052: "sq", 1156: "gsw", 1118: "am", 5121: "ar-DZ", 15361: "ar-BH", 3073: "ar", 2049: "ar-IQ", 11265: "ar-JO", 13313: "ar-KW", 12289: "ar-LB", 4097: "ar-LY", 6145: "ary", 8193: "ar-OM", 16385: "ar-QA", 1025: "ar-SA", 10241: "ar-SY", 7169: "aeb", 14337: "ar-AE", 9217: "ar-YE", 1067: "hy", 1101: "as", 2092: "az-Cyrl", 1068: "az", 1133: "ba", 1069: "eu", 1059: "be", 2117: "bn", 1093: "bn-IN", 8218: "bs-Cyrl", 5146: "bs", 1150: "br", 1026: "bg", 1027: "ca", 3076: "zh-HK", 5124: "zh-MO", 2052: "zh", 4100: "zh-SG", 1028: "zh-TW", 1155: "co", 1050: "hr", 4122: "hr-BA", 1029: "cs", 1030: "da", 1164: "prs", 1125: "dv", 2067: "nl-BE", 1043: "nl", 3081: "en-AU", 10249: "en-BZ", 4105: "en-CA", 9225: "en-029", 16393: "en-IN", 6153: "en-IE", 8201: "en-JM", 17417: "en-MY", 5129: "en-NZ", 13321: "en-PH", 18441: "en-SG", 7177: "en-ZA", 11273: "en-TT", 2057: "en-GB", 1033: "en", 12297: "en-ZW", 1061: "et", 1080: "fo", 1124: "fil", 1035: "fi", 2060: "fr-BE", 3084: "fr-CA", 1036: "fr", 5132: "fr-LU", 6156: "fr-MC", 4108: "fr-CH", 1122: "fy", 1110: "gl", 1079: "ka", 3079: "de-AT", 1031: "de", 5127: "de-LI", 4103: "de-LU", 2055: "de-CH", 1032: "el", 1135: "kl", 1095: "gu", 1128: "ha", 1037: "he", 1081: "hi", 1038: "hu", 1039: "is", 1136: "ig", 1057: "id", 1117: "iu", 2141: "iu-Latn", 2108: "ga", 1076: "xh", 1077: "zu", 1040: "it", 2064: "it-CH", 1041: "ja", 1099: "kn", 1087: "kk", 1107: "km", 1158: "quc", 1159: "rw", 1089: "sw", 1111: "kok", 1042: "ko", 1088: "ky", 1108: "lo", 1062: "lv", 1063: "lt", 2094: "dsb", 1134: "lb", 1071: "mk", 2110: "ms-BN", 1086: "ms", 1100: "ml", 1082: "mt", 1153: "mi", 1146: "arn", 1102: "mr", 1148: "moh", 1104: "mn", 2128: "mn-CN", 1121: "ne", 1044: "nb", 2068: "nn", 1154: "oc", 1096: "or", 1123: "ps", 1045: "pl", 1046: "pt", 2070: "pt-PT", 1094: "pa", 1131: "qu-BO", 2155: "qu-EC", 3179: "qu", 1048: "ro", 1047: "rm", 1049: "ru", 9275: "smn", 4155: "smj-NO", 5179: "smj", 3131: "se-FI", 1083: "se", 2107: "se-SE", 8251: "sms", 6203: "sma-NO", 7227: "sms", 1103: "sa", 7194: "sr-Cyrl-BA", 3098: "sr", 6170: "sr-Latn-BA", 2074: "sr-Latn", 1132: "nso", 1074: "tn", 1115: "si", 1051: "sk", 1060: "sl", 11274: "es-AR", 16394: "es-BO", 13322: "es-CL", 9226: "es-CO", 5130: "es-CR", 7178: "es-DO", 12298: "es-EC", 17418: "es-SV", 4106: "es-GT", 18442: "es-HN", 2058: "es-MX", 19466: "es-NI", 6154: "es-PA", 15370: "es-PY", 10250: "es-PE", 20490: "es-PR", 3082: "es", 1034: "es", 21514: "es-US", 14346: "es-UY", 8202: "es-VE", 2077: "sv-FI", 1053: "sv", 1114: "syr", 1064: "tg", 2143: "tzm", 1097: "ta", 1092: "tt", 1098: "te", 1054: "th", 1105: "bo", 1055: "tr", 1090: "tk", 1152: "ug", 1058: "uk", 1070: "hsb", 1056: "ur", 2115: "uz-Cyrl", 1091: "uz", 1066: "vi", 1106: "cy", 1160: "wo", 1157: "sah", 1144: "ii", 1130: "yo" }, eK = "utf-16", eZ = { 0: "macintosh", 1: "x-mac-japanese", 2: "x-mac-chinesetrad", 3: "x-mac-korean", 6: "x-mac-greek", 7: "x-mac-cyrillic", 9: "x-mac-devanagai", 10: "x-mac-gurmukhi", 11: "x-mac-gujarati", 12: "x-mac-oriya", 13: "x-mac-bengali", 14: "x-mac-tamil", 15: "x-mac-telugu", 16: "x-mac-kannada", 17: "x-mac-malayalam", 18: "x-mac-sinhalese", 19: "x-mac-burmese", 20: "x-mac-khmer", 21: "x-mac-thai", 22: "x-mac-lao", 23: "x-mac-georgian", 24: "x-mac-armenian", 25: "x-mac-chinesesimp", 26: "x-mac-tibetan", 27: "x-mac-mongolian", 28: "x-mac-ethiopic", 29: "x-mac-ce", 30: "x-mac-vietnamese", 31: "x-mac-extarabic" }, eQ = { 15: "x-mac-icelandic", 17: "x-mac-turkish", 18: "x-mac-croatian", 24: "x-mac-ce", 25: "x-mac-ce", 26: "x-mac-ce", 27: "x-mac-ce", 28: "x-mac-ce", 30: "x-mac-icelandic", 37: "x-mac-romanian", 38: "x-mac-ce", 39: "x-mac-ce", 40: "x-mac-ce", 143: "x-mac-inuit", 146: "x-mac-gaelic" };
  function eJ(e10, t10, n3) {
    switch (e10) {
      case 0:
        return eK;
      case 1:
        return eQ[n3] || eZ[t10];
      case 3:
        if (1 === t10 || 10 === t10) return eK;
    }
  }
  function e0(e10) {
    var t10 = {};
    for (var n3 in e10) t10[e10[n3]] = parseInt(n3);
    return t10;
  }
  function e1(e10, t10, n3, r2, i2, o2) {
    return new G("NameRecord", [{ name: "platformID", type: "USHORT", value: e10 }, { name: "encodingID", type: "USHORT", value: t10 }, { name: "languageID", type: "USHORT", value: n3 }, { name: "nameID", type: "USHORT", value: r2 }, { name: "length", type: "USHORT", value: i2 }, { name: "offset", type: "USHORT", value: o2 }]);
  }
  function e2(e10, t10) {
    var n3 = (function(e11, t11) {
      var n4 = e11.length, r3 = t11.length - n4 + 1;
      e: for (var i3 = 0; i3 < r3; i3++) for (; i3 < r3; i3++) {
        for (var o2 = 0; o2 < n4; o2++) if (t11[i3 + o2] !== e11[o2]) continue e;
        return i3;
      }
      return -1;
    })(e10, t10);
    if (n3 < 0) {
      n3 = t10.length;
      for (var r2 = 0, i2 = e10.length; r2 < i2; ++r2) t10.push(e10[r2]);
    }
    return n3;
  }
  var e4 = function(e10, t10, n3) {
    for (var r2 = {}, i2 = new ee(e10, t10), o2 = i2.parseUShort(), s2 = i2.parseUShort(), a2 = i2.offset + i2.parseUShort(), l2 = 0; l2 < s2; l2++) {
      var c2 = i2.parseUShort(), u2 = i2.parseUShort(), d2 = i2.parseUShort(), f2 = i2.parseUShort(), p2 = eq[f2] || f2, h2 = i2.parseUShort(), m2 = i2.parseUShort(), g2 = (function(e11, t11, n4) {
        switch (e11) {
          case 0:
            if (65535 === t11) return "und";
            if (n4) return n4[t11];
            break;
          case 1:
            return eV[t11];
          case 3:
            return eY[t11];
        }
      })(c2, d2, n3), v2 = eJ(c2, u2, d2);
      if (void 0 !== v2 && void 0 !== g2) {
        var x2 = void 0;
        if (x2 = v2 === eK ? R.UTF16(e10, a2 + m2, h2) : R.MACSTRING(e10, a2 + m2, h2, v2)) {
          var y2 = r2[p2];
          void 0 === y2 && (y2 = r2[p2] = {}), y2[g2] = x2;
        }
      }
    }
    return 1 === o2 && i2.parseUShort(), r2;
  }, e5 = function(e10, t10) {
    var n3, r2 = [], i2 = {}, o2 = e0(eq);
    for (var s2 in e10) {
      var a2 = o2[s2];
      if (void 0 === a2 && (a2 = s2), isNaN(n3 = parseInt(a2))) throw Error('Name table entry "' + s2 + '" does not exist, see nameTableNames for complete list.');
      i2[n3] = e10[s2], r2.push(n3);
    }
    for (var l2 = e0(eV), c2 = e0(eY), u2 = [], d2 = [], f2 = 0; f2 < r2.length; f2++) {
      var p2 = i2[n3 = r2[f2]];
      for (var h2 in p2) {
        var m2 = p2[h2], g2 = 1, v2 = l2[h2], x2 = e$[v2], y2 = eJ(g2, x2, v2), b2 = M.MACSTRING(m2, y2);
        void 0 === b2 && (g2 = 0, (v2 = t10.indexOf(h2)) < 0 && (v2 = t10.length, t10.push(h2)), x2 = 4, b2 = M.UTF16(m2));
        var k2 = e2(b2, d2);
        u2.push(e1(g2, x2, v2, n3, b2.length, k2));
        var j2 = c2[h2];
        if (void 0 !== j2) {
          var S2 = M.UTF16(m2), C2 = e2(S2, d2);
          u2.push(e1(3, 1, j2, n3, S2.length, C2));
        }
      }
    }
    u2.sort(function(e11, t11) {
      return e11.platformID - t11.platformID || e11.encodingID - t11.encodingID || e11.languageID - t11.languageID || e11.nameID - t11.nameID;
    });
    for (var w2 = new G("name", [{ name: "format", type: "USHORT", value: 0 }, { name: "count", type: "USHORT", value: u2.length }, { name: "stringOffset", type: "USHORT", value: 6 + 12 * u2.length }]), E2 = 0; E2 < u2.length; E2++) w2.fields.push({ name: "record_" + E2, type: "RECORD", value: u2[E2] });
    return w2.fields.push({ name: "strings", type: "LITERAL", value: d2 }), w2;
  }, e3 = [{ begin: 0, end: 127 }, { begin: 128, end: 255 }, { begin: 256, end: 383 }, { begin: 384, end: 591 }, { begin: 592, end: 687 }, { begin: 688, end: 767 }, { begin: 768, end: 879 }, { begin: 880, end: 1023 }, { begin: 11392, end: 11519 }, { begin: 1024, end: 1279 }, { begin: 1328, end: 1423 }, { begin: 1424, end: 1535 }, { begin: 42240, end: 42559 }, { begin: 1536, end: 1791 }, { begin: 1984, end: 2047 }, { begin: 2304, end: 2431 }, { begin: 2432, end: 2559 }, { begin: 2560, end: 2687 }, { begin: 2688, end: 2815 }, { begin: 2816, end: 2943 }, { begin: 2944, end: 3071 }, { begin: 3072, end: 3199 }, { begin: 3200, end: 3327 }, { begin: 3328, end: 3455 }, { begin: 3584, end: 3711 }, { begin: 3712, end: 3839 }, { begin: 4256, end: 4351 }, { begin: 6912, end: 7039 }, { begin: 4352, end: 4607 }, { begin: 7680, end: 7935 }, { begin: 7936, end: 8191 }, { begin: 8192, end: 8303 }, { begin: 8304, end: 8351 }, { begin: 8352, end: 8399 }, { begin: 8400, end: 8447 }, { begin: 8448, end: 8527 }, { begin: 8528, end: 8591 }, { begin: 8592, end: 8703 }, { begin: 8704, end: 8959 }, { begin: 8960, end: 9215 }, { begin: 9216, end: 9279 }, { begin: 9280, end: 9311 }, { begin: 9312, end: 9471 }, { begin: 9472, end: 9599 }, { begin: 9600, end: 9631 }, { begin: 9632, end: 9727 }, { begin: 9728, end: 9983 }, { begin: 9984, end: 10175 }, { begin: 12288, end: 12351 }, { begin: 12352, end: 12447 }, { begin: 12448, end: 12543 }, { begin: 12544, end: 12591 }, { begin: 12592, end: 12687 }, { begin: 43072, end: 43135 }, { begin: 12800, end: 13055 }, { begin: 13056, end: 13311 }, { begin: 44032, end: 55215 }, { begin: 55296, end: 57343 }, { begin: 67840, end: 67871 }, { begin: 19968, end: 40959 }, { begin: 57344, end: 63743 }, { begin: 12736, end: 12783 }, { begin: 64256, end: 64335 }, { begin: 64336, end: 65023 }, { begin: 65056, end: 65071 }, { begin: 65040, end: 65055 }, { begin: 65104, end: 65135 }, { begin: 65136, end: 65279 }, { begin: 65280, end: 65519 }, { begin: 65520, end: 65535 }, { begin: 3840, end: 4095 }, { begin: 1792, end: 1871 }, { begin: 1920, end: 1983 }, { begin: 3456, end: 3583 }, { begin: 4096, end: 4255 }, { begin: 4608, end: 4991 }, { begin: 5024, end: 5119 }, { begin: 5120, end: 5759 }, { begin: 5760, end: 5791 }, { begin: 5792, end: 5887 }, { begin: 6016, end: 6143 }, { begin: 6144, end: 6319 }, { begin: 10240, end: 10495 }, { begin: 40960, end: 42127 }, { begin: 5888, end: 5919 }, { begin: 66304, end: 66351 }, { begin: 66352, end: 66383 }, { begin: 66560, end: 66639 }, { begin: 118784, end: 119039 }, { begin: 119808, end: 120831 }, { begin: 1044480, end: 1048573 }, { begin: 65024, end: 65039 }, { begin: 917504, end: 917631 }, { begin: 6400, end: 6479 }, { begin: 6480, end: 6527 }, { begin: 6528, end: 6623 }, { begin: 6656, end: 6687 }, { begin: 11264, end: 11359 }, { begin: 11568, end: 11647 }, { begin: 19904, end: 19967 }, { begin: 43008, end: 43055 }, { begin: 65536, end: 65663 }, { begin: 65856, end: 65935 }, { begin: 66432, end: 66463 }, { begin: 66464, end: 66527 }, { begin: 66640, end: 66687 }, { begin: 66688, end: 66735 }, { begin: 67584, end: 67647 }, { begin: 68096, end: 68191 }, { begin: 119552, end: 119647 }, { begin: 73728, end: 74751 }, { begin: 119648, end: 119679 }, { begin: 7040, end: 7103 }, { begin: 7168, end: 7247 }, { begin: 7248, end: 7295 }, { begin: 43136, end: 43231 }, { begin: 43264, end: 43311 }, { begin: 43312, end: 43359 }, { begin: 43520, end: 43615 }, { begin: 65936, end: 65999 }, { begin: 66e3, end: 66047 }, { begin: 66208, end: 66271 }, { begin: 127024, end: 127135 }], e6 = function(e10, t10) {
    var n3 = {}, r2 = new ee(e10, t10);
    n3.version = r2.parseUShort(), n3.xAvgCharWidth = r2.parseShort(), n3.usWeightClass = r2.parseUShort(), n3.usWidthClass = r2.parseUShort(), n3.fsType = r2.parseUShort(), n3.ySubscriptXSize = r2.parseShort(), n3.ySubscriptYSize = r2.parseShort(), n3.ySubscriptXOffset = r2.parseShort(), n3.ySubscriptYOffset = r2.parseShort(), n3.ySuperscriptXSize = r2.parseShort(), n3.ySuperscriptYSize = r2.parseShort(), n3.ySuperscriptXOffset = r2.parseShort(), n3.ySuperscriptYOffset = r2.parseShort(), n3.yStrikeoutSize = r2.parseShort(), n3.yStrikeoutPosition = r2.parseShort(), n3.sFamilyClass = r2.parseShort(), n3.panose = [];
    for (var i2 = 0; i2 < 10; i2++) n3.panose[i2] = r2.parseByte();
    return n3.ulUnicodeRange1 = r2.parseULong(), n3.ulUnicodeRange2 = r2.parseULong(), n3.ulUnicodeRange3 = r2.parseULong(), n3.ulUnicodeRange4 = r2.parseULong(), n3.achVendID = String.fromCharCode(r2.parseByte(), r2.parseByte(), r2.parseByte(), r2.parseByte()), n3.fsSelection = r2.parseUShort(), n3.usFirstCharIndex = r2.parseUShort(), n3.usLastCharIndex = r2.parseUShort(), n3.sTypoAscender = r2.parseShort(), n3.sTypoDescender = r2.parseShort(), n3.sTypoLineGap = r2.parseShort(), n3.usWinAscent = r2.parseUShort(), n3.usWinDescent = r2.parseUShort(), n3.version >= 1 && (n3.ulCodePageRange1 = r2.parseULong(), n3.ulCodePageRange2 = r2.parseULong()), n3.version >= 2 && (n3.sxHeight = r2.parseShort(), n3.sCapHeight = r2.parseShort(), n3.usDefaultChar = r2.parseUShort(), n3.usBreakChar = r2.parseUShort(), n3.usMaxContent = r2.parseUShort()), n3;
  }, e8 = function(e10) {
    for (var t10 = 0; t10 < e3.length; t10 += 1) {
      var n3 = e3[t10];
      if (e10 >= n3.begin && e10 < n3.end) return t10;
    }
    return -1;
  }, e7 = function(e10, t10) {
    var n3 = {}, r2 = new ee(e10, t10);
    switch (n3.version = r2.parseVersion(), n3.italicAngle = r2.parseFixed(), n3.underlinePosition = r2.parseShort(), n3.underlineThickness = r2.parseShort(), n3.isFixedPitch = r2.parseULong(), n3.minMemType42 = r2.parseULong(), n3.maxMemType42 = r2.parseULong(), n3.minMemType1 = r2.parseULong(), n3.maxMemType1 = r2.parseULong(), n3.version) {
      case 1:
        n3.names = ed.slice();
        break;
      case 2:
        n3.numberOfGlyphs = r2.parseUShort(), n3.glyphNameIndex = Array(n3.numberOfGlyphs);
        for (var i2 = 0; i2 < n3.numberOfGlyphs; i2++) n3.glyphNameIndex[i2] = r2.parseUShort();
        n3.names = [];
        for (var o2 = 0; o2 < n3.numberOfGlyphs; o2++) if (n3.glyphNameIndex[o2] >= ed.length) {
          var s2 = r2.parseChar();
          n3.names.push(r2.parseString(s2));
        }
        break;
      case 2.5:
        n3.numberOfGlyphs = r2.parseUShort(), n3.offset = Array(n3.numberOfGlyphs);
        for (var a2 = 0; a2 < n3.numberOfGlyphs; a2++) n3.offset[a2] = r2.parseChar();
    }
    return n3;
  }, e9 = Array(9);
  e9[1] = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    return 1 === t10 ? { substFormat: 1, coverage: this.parsePointer(ee.coverage), deltaGlyphId: this.parseUShort() } : 2 === t10 ? { substFormat: 2, coverage: this.parsePointer(ee.coverage), substitute: this.parseOffset16List() } : void _(false, "0x" + e10.toString(16) + ": lookup type 1 format must be 1 or 2.");
  }, e9[2] = function() {
    var e10 = this.parseUShort();
    return _(1 === e10, "GSUB Multiple Substitution Subtable identifier-format must be 1"), { substFormat: e10, coverage: this.parsePointer(ee.coverage), sequences: this.parseListOfLists() };
  }, e9[3] = function() {
    var e10 = this.parseUShort();
    return _(1 === e10, "GSUB Alternate Substitution Subtable identifier-format must be 1"), { substFormat: e10, coverage: this.parsePointer(ee.coverage), alternateSets: this.parseListOfLists() };
  }, e9[4] = function() {
    var e10 = this.parseUShort();
    return _(1 === e10, "GSUB ligature table identifier-format must be 1"), { substFormat: e10, coverage: this.parsePointer(ee.coverage), ligatureSets: this.parseListOfLists(function() {
      return { ligGlyph: this.parseUShort(), components: this.parseUShortList(this.parseUShort() - 1) };
    }) };
  };
  var te = { sequenceIndex: ee.uShort, lookupListIndex: ee.uShort };
  e9[5] = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    if (1 === t10) return { substFormat: t10, coverage: this.parsePointer(ee.coverage), ruleSets: this.parseListOfLists(function() {
      var e11 = this.parseUShort(), t11 = this.parseUShort();
      return { input: this.parseUShortList(e11 - 1), lookupRecords: this.parseRecordList(t11, te) };
    }) };
    if (2 === t10) return { substFormat: t10, coverage: this.parsePointer(ee.coverage), classDef: this.parsePointer(ee.classDef), classSets: this.parseListOfLists(function() {
      var e11 = this.parseUShort(), t11 = this.parseUShort();
      return { classes: this.parseUShortList(e11 - 1), lookupRecords: this.parseRecordList(t11, te) };
    }) };
    if (3 === t10) {
      var n3 = this.parseUShort(), r2 = this.parseUShort();
      return { substFormat: t10, coverages: this.parseList(n3, ee.pointer(ee.coverage)), lookupRecords: this.parseRecordList(r2, te) };
    }
    _(false, "0x" + e10.toString(16) + ": lookup type 5 format must be 1, 2 or 3.");
  }, e9[6] = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    return 1 === t10 ? { substFormat: 1, coverage: this.parsePointer(ee.coverage), chainRuleSets: this.parseListOfLists(function() {
      return { backtrack: this.parseUShortList(), input: this.parseUShortList(this.parseShort() - 1), lookahead: this.parseUShortList(), lookupRecords: this.parseRecordList(te) };
    }) } : 2 === t10 ? { substFormat: 2, coverage: this.parsePointer(ee.coverage), backtrackClassDef: this.parsePointer(ee.classDef), inputClassDef: this.parsePointer(ee.classDef), lookaheadClassDef: this.parsePointer(ee.classDef), chainClassSet: this.parseListOfLists(function() {
      return { backtrack: this.parseUShortList(), input: this.parseUShortList(this.parseShort() - 1), lookahead: this.parseUShortList(), lookupRecords: this.parseRecordList(te) };
    }) } : 3 === t10 ? { substFormat: 3, backtrackCoverage: this.parseList(ee.pointer(ee.coverage)), inputCoverage: this.parseList(ee.pointer(ee.coverage)), lookaheadCoverage: this.parseList(ee.pointer(ee.coverage)), lookupRecords: this.parseRecordList(te) } : void _(false, "0x" + e10.toString(16) + ": lookup type 6 format must be 1, 2 or 3.");
  }, e9[7] = function() {
    _(1 === this.parseUShort(), "GSUB Extension Substitution subtable identifier-format must be 1");
    var e10 = this.parseUShort(), t10 = new ee(this.data, this.offset + this.parseULong());
    return { substFormat: 1, lookupType: e10, extension: e9[e10].call(t10) };
  }, e9[8] = function() {
    var e10 = this.parseUShort();
    return _(1 === e10, "GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1"), { substFormat: e10, coverage: this.parsePointer(ee.coverage), backtrackCoverage: this.parseList(ee.pointer(ee.coverage)), lookaheadCoverage: this.parseList(ee.pointer(ee.coverage)), substitutes: this.parseUShortList() };
  };
  var tt = Array(9);
  tt[1] = function(e10) {
    return 1 === e10.substFormat ? new G("substitutionTable", [{ name: "substFormat", type: "USHORT", value: 1 }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }, { name: "deltaGlyphID", type: "USHORT", value: e10.deltaGlyphId }]) : new G("substitutionTable", [{ name: "substFormat", type: "USHORT", value: 2 }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }].concat(X("substitute", e10.substitute)));
  }, tt[2] = function(e10) {
    return _(1 === e10.substFormat, "Lookup type 2 substFormat must be 1."), new G("substitutionTable", [{ name: "substFormat", type: "USHORT", value: 1 }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }].concat(H("seqSet", e10.sequences, function(e11) {
      return new G("sequenceSetTable", X("sequence", e11));
    })));
  }, tt[3] = function(e10) {
    return _(1 === e10.substFormat, "Lookup type 3 substFormat must be 1."), new G("substitutionTable", [{ name: "substFormat", type: "USHORT", value: 1 }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }].concat(H("altSet", e10.alternateSets, function(e11) {
      return new G("alternateSetTable", X("alternate", e11));
    })));
  }, tt[4] = function(e10) {
    return _(1 === e10.substFormat, "Lookup type 4 substFormat must be 1."), new G("substitutionTable", [{ name: "substFormat", type: "USHORT", value: 1 }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }].concat(H("ligSet", e10.ligatureSets, function(e11) {
      return new G("ligatureSetTable", H("ligature", e11, function(e12) {
        return new G("ligatureTable", [{ name: "ligGlyph", type: "USHORT", value: e12.ligGlyph }].concat(X("component", e12.components, e12.components.length + 1)));
      }));
    })));
  }, tt[6] = function(e10) {
    if (1 === e10.substFormat) return new G("chainContextTable", [{ name: "substFormat", type: "USHORT", value: e10.substFormat }, { name: "coverage", type: "TABLE", value: new q(e10.coverage) }].concat(H("chainRuleSet", e10.chainRuleSets, function(e11) {
      return new G("chainRuleSetTable", H("chainRule", e11, function(e12) {
        var t11 = X("backtrackGlyph", e12.backtrack, e12.backtrack.length).concat(X("inputGlyph", e12.input, e12.input.length + 1)).concat(X("lookaheadGlyph", e12.lookahead, e12.lookahead.length)).concat(X("substitution", [], e12.lookupRecords.length));
        return e12.lookupRecords.forEach(function(e13, n3) {
          t11 = t11.concat({ name: "sequenceIndex" + n3, type: "USHORT", value: e13.sequenceIndex }).concat({ name: "lookupListIndex" + n3, type: "USHORT", value: e13.lookupListIndex });
        }), new G("chainRuleTable", t11);
      }));
    })));
    if (2 === e10.substFormat) _(false, "lookup type 6 format 2 is not yet supported.");
    else if (3 === e10.substFormat) {
      var t10 = [{ name: "substFormat", type: "USHORT", value: e10.substFormat }];
      return t10.push({ name: "backtrackGlyphCount", type: "USHORT", value: e10.backtrackCoverage.length }), e10.backtrackCoverage.forEach(function(e11, n3) {
        t10.push({ name: "backtrackCoverage" + n3, type: "TABLE", value: new q(e11) });
      }), t10.push({ name: "inputGlyphCount", type: "USHORT", value: e10.inputCoverage.length }), e10.inputCoverage.forEach(function(e11, n3) {
        t10.push({ name: "inputCoverage" + n3, type: "TABLE", value: new q(e11) });
      }), t10.push({ name: "lookaheadGlyphCount", type: "USHORT", value: e10.lookaheadCoverage.length }), e10.lookaheadCoverage.forEach(function(e11, n3) {
        t10.push({ name: "lookaheadCoverage" + n3, type: "TABLE", value: new q(e11) });
      }), t10.push({ name: "substitutionCount", type: "USHORT", value: e10.lookupRecords.length }), e10.lookupRecords.forEach(function(e11, n3) {
        t10 = t10.concat({ name: "sequenceIndex" + n3, type: "USHORT", value: e11.sequenceIndex }).concat({ name: "lookupListIndex" + n3, type: "USHORT", value: e11.lookupListIndex });
      }), new G("chainContextTable", t10);
    }
    _(false, "lookup type 6 format must be 1, 2 or 3.");
  };
  var tn = function(e10, t10) {
    var n3 = new ee(e10, t10 = t10 || 0), r2 = n3.parseVersion(1);
    return (_(1 === r2 || 1.1 === r2, "Unsupported GSUB table version."), 1 === r2) ? { version: r2, scripts: n3.parseScriptList(), features: n3.parseFeatureList(), lookups: n3.parseLookupList(e9) } : { version: r2, scripts: n3.parseScriptList(), features: n3.parseFeatureList(), lookups: n3.parseLookupList(e9), variations: n3.parseFeatureVariationsList() };
  }, tr = function(e10, t10) {
    var n3 = new ee(e10, t10);
    _(1 === n3.parseULong(), "Unsupported META table version."), n3.parseULong(), n3.parseULong();
    for (var r2 = n3.parseULong(), i2 = {}, o2 = 0; o2 < r2; o2++) {
      var s2 = n3.parseTag(), a2 = n3.parseULong(), l2 = n3.parseULong(), c2 = R.UTF8(e10, t10 + a2, l2);
      i2[s2] = c2;
    }
    return i2;
  }, ti = function(e10) {
    var t10 = Object.keys(e10).length, n3 = "", r2 = 16 + 12 * t10, i2 = new G("meta", [{ name: "version", type: "ULONG", value: 1 }, { name: "flags", type: "ULONG", value: 0 }, { name: "offset", type: "ULONG", value: r2 }, { name: "numTags", type: "ULONG", value: t10 }]);
    for (var o2 in e10) {
      var s2 = n3.length;
      n3 += e10[o2], i2.fields.push({ name: "tag " + o2, type: "TAG", value: o2 }), i2.fields.push({ name: "offset " + o2, type: "ULONG", value: r2 + s2 }), i2.fields.push({ name: "length " + o2, type: "ULONG", value: e10[o2].length });
    }
    return i2.fields.push({ name: "stringPool", type: "CHARARRAY", value: n3 }), i2;
  };
  function to(e10) {
    return Math.log(e10) / Math.log(2) | 0;
  }
  function ts(e10) {
    for (; e10.length % 4 != 0; ) e10.push(0);
    for (var t10 = 0, n3 = 0; n3 < e10.length; n3 += 4) t10 += (e10[n3] << 24) + (e10[n3 + 1] << 16) + (e10[n3 + 2] << 8) + e10[n3 + 3];
    return t10 % 4294967296;
  }
  function ta(e10, t10, n3, r2) {
    return new G("Table Record", [{ name: "tag", type: "TAG", value: void 0 !== e10 ? e10 : "" }, { name: "checkSum", type: "ULONG", value: void 0 !== t10 ? t10 : 0 }, { name: "offset", type: "ULONG", value: void 0 !== n3 ? n3 : 0 }, { name: "length", type: "ULONG", value: void 0 !== r2 ? r2 : 0 }]);
  }
  function tl(e10, t10, n3) {
    for (var r2 = 0; r2 < t10.length; r2 += 1) {
      var i2 = e10.charToGlyphIndex(t10[r2]);
      if (i2 > 0) return e10.glyphs.get(i2).getMetrics();
    }
    return n3;
  }
  var tc = function(e10) {
    for (var t10, n3, r2 = [], i2 = [], o2 = [], s2 = [], a2 = [], l2 = [], c2 = [], u2 = 0, d2 = 0, f2 = 0, p2 = 0, h2 = 0, m2 = 0; m2 < e10.glyphs.length; m2 += 1) {
      var g2 = e10.glyphs.get(m2), v2 = 0 | g2.unicode;
      if (isNaN(g2.advanceWidth)) throw Error("Glyph " + g2.name + " (" + m2 + "): advanceWidth is not a number.");
      (n3 > v2 || void 0 === n3) && v2 > 0 && (n3 = v2), u2 < v2 && (u2 = v2);
      var x2 = e8(v2);
      if (x2 < 32) d2 |= 1 << x2;
      else if (x2 < 64) f2 |= 1 << x2 - 32;
      else if (x2 < 96) p2 |= 1 << x2 - 64;
      else if (x2 < 123) h2 |= 1 << x2 - 96;
      else throw Error("Unicode ranges bits > 123 are reserved for internal usage");
      if (".notdef" !== g2.name) {
        var y2 = g2.getMetrics();
        r2.push(y2.xMin), i2.push(y2.yMin), o2.push(y2.xMax), s2.push(y2.yMax), l2.push(y2.leftSideBearing), c2.push(y2.rightSideBearing), a2.push(g2.advanceWidth);
      }
    }
    var b2 = { xMin: Math.min.apply(null, r2), yMin: Math.min.apply(null, i2), xMax: Math.max.apply(null, o2), yMax: Math.max.apply(null, s2), advanceWidthMax: Math.max.apply(null, a2), advanceWidthAvg: (function(e11) {
      for (var t11 = 0, n4 = 0; n4 < e11.length; n4 += 1) t11 += e11[n4];
      return t11 / e11.length;
    })(a2), minLeftSideBearing: Math.min.apply(null, l2), maxLeftSideBearing: Math.max.apply(null, l2), minRightSideBearing: Math.min.apply(null, c2) };
    b2.ascender = e10.ascender, b2.descender = e10.descender;
    var k2 = eN({ flags: 3, unitsPerEm: e10.unitsPerEm, xMin: b2.xMin, yMin: b2.yMin, xMax: b2.xMax, yMax: b2.yMax, lowestRecPPEM: 3, createdTimestamp: e10.createdTimestamp }), j2 = new G("hhea", [{ name: "version", type: "FIXED", value: 65536 }, { name: "ascender", type: "FWORD", value: 0 }, { name: "descender", type: "FWORD", value: 0 }, { name: "lineGap", type: "FWORD", value: 0 }, { name: "advanceWidthMax", type: "UFWORD", value: 0 }, { name: "minLeftSideBearing", type: "FWORD", value: 0 }, { name: "minRightSideBearing", type: "FWORD", value: 0 }, { name: "xMaxExtent", type: "FWORD", value: 0 }, { name: "caretSlopeRise", type: "SHORT", value: 1 }, { name: "caretSlopeRun", type: "SHORT", value: 0 }, { name: "caretOffset", type: "SHORT", value: 0 }, { name: "reserved1", type: "SHORT", value: 0 }, { name: "reserved2", type: "SHORT", value: 0 }, { name: "reserved3", type: "SHORT", value: 0 }, { name: "reserved4", type: "SHORT", value: 0 }, { name: "metricDataFormat", type: "SHORT", value: 0 }, { name: "numberOfHMetrics", type: "USHORT", value: 0 }], { ascender: b2.ascender, descender: b2.descender, advanceWidthMax: b2.advanceWidthMax, minLeftSideBearing: b2.minLeftSideBearing, minRightSideBearing: b2.minRightSideBearing, xMaxExtent: b2.maxLeftSideBearing + (b2.xMax - b2.xMin), numberOfHMetrics: e10.glyphs.length }), S2 = new G("maxp", [{ name: "version", type: "FIXED", value: 20480 }, { name: "numGlyphs", type: "USHORT", value: e10.glyphs.length }]), C2 = new G("OS/2", [{ name: "version", type: "USHORT", value: 3 }, { name: "xAvgCharWidth", type: "SHORT", value: 0 }, { name: "usWeightClass", type: "USHORT", value: 0 }, { name: "usWidthClass", type: "USHORT", value: 0 }, { name: "fsType", type: "USHORT", value: 0 }, { name: "ySubscriptXSize", type: "SHORT", value: 650 }, { name: "ySubscriptYSize", type: "SHORT", value: 699 }, { name: "ySubscriptXOffset", type: "SHORT", value: 0 }, { name: "ySubscriptYOffset", type: "SHORT", value: 140 }, { name: "ySuperscriptXSize", type: "SHORT", value: 650 }, { name: "ySuperscriptYSize", type: "SHORT", value: 699 }, { name: "ySuperscriptXOffset", type: "SHORT", value: 0 }, { name: "ySuperscriptYOffset", type: "SHORT", value: 479 }, { name: "yStrikeoutSize", type: "SHORT", value: 49 }, { name: "yStrikeoutPosition", type: "SHORT", value: 258 }, { name: "sFamilyClass", type: "SHORT", value: 0 }, { name: "bFamilyType", type: "BYTE", value: 0 }, { name: "bSerifStyle", type: "BYTE", value: 0 }, { name: "bWeight", type: "BYTE", value: 0 }, { name: "bProportion", type: "BYTE", value: 0 }, { name: "bContrast", type: "BYTE", value: 0 }, { name: "bStrokeVariation", type: "BYTE", value: 0 }, { name: "bArmStyle", type: "BYTE", value: 0 }, { name: "bLetterform", type: "BYTE", value: 0 }, { name: "bMidline", type: "BYTE", value: 0 }, { name: "bXHeight", type: "BYTE", value: 0 }, { name: "ulUnicodeRange1", type: "ULONG", value: 0 }, { name: "ulUnicodeRange2", type: "ULONG", value: 0 }, { name: "ulUnicodeRange3", type: "ULONG", value: 0 }, { name: "ulUnicodeRange4", type: "ULONG", value: 0 }, { name: "achVendID", type: "CHARARRAY", value: "XXXX" }, { name: "fsSelection", type: "USHORT", value: 0 }, { name: "usFirstCharIndex", type: "USHORT", value: 0 }, { name: "usLastCharIndex", type: "USHORT", value: 0 }, { name: "sTypoAscender", type: "SHORT", value: 0 }, { name: "sTypoDescender", type: "SHORT", value: 0 }, { name: "sTypoLineGap", type: "SHORT", value: 0 }, { name: "usWinAscent", type: "USHORT", value: 0 }, { name: "usWinDescent", type: "USHORT", value: 0 }, { name: "ulCodePageRange1", type: "ULONG", value: 0 }, { name: "ulCodePageRange2", type: "ULONG", value: 0 }, { name: "sxHeight", type: "SHORT", value: 0 }, { name: "sCapHeight", type: "SHORT", value: 0 }, { name: "usDefaultChar", type: "USHORT", value: 0 }, { name: "usBreakChar", type: "USHORT", value: 0 }, { name: "usMaxContext", type: "USHORT", value: 0 }], Object.assign({ xAvgCharWidth: Math.round(b2.advanceWidthAvg), usFirstCharIndex: n3, usLastCharIndex: u2, ulUnicodeRange1: d2, ulUnicodeRange2: f2, ulUnicodeRange3: p2, ulUnicodeRange4: h2, sTypoAscender: b2.ascender, sTypoDescender: b2.descender, sTypoLineGap: 0, usWinAscent: b2.yMax, usWinDescent: Math.abs(b2.yMin), ulCodePageRange1: 1, sxHeight: tl(e10, "xyvw", { yMax: Math.round(b2.ascender / 2) }).yMax, sCapHeight: tl(e10, "HIKLEFJMNTZBDPRAGOQSUVWXY", b2).yMax, usDefaultChar: 32 * !!e10.hasChar(" "), usBreakChar: 32 * !!e10.hasChar(" ") }, e10.tables.os2)), w2 = eG(e10.glyphs), E2 = ea(e10.glyphs), O2 = e10.getEnglishName("fontFamily"), T2 = e10.getEnglishName("fontSubfamily"), I2 = O2 + " " + T2, A2 = e10.getEnglishName("postScriptName");
    A2 || (A2 = O2.replace(/\s/g, "") + "-" + T2);
    var D2 = {};
    for (var R2 in e10.names) D2[R2] = e10.names[R2];
    D2.uniqueID || (D2.uniqueID = { en: e10.getEnglishName("manufacturer") + ":" + I2 }), D2.postScriptName || (D2.postScriptName = { en: A2 }), D2.preferredFamily || (D2.preferredFamily = e10.names.fontFamily), D2.preferredSubfamily || (D2.preferredSubfamily = e10.names.fontSubfamily);
    var M2 = [], P2 = e5(D2, M2), L2 = M2.length > 0 ? eX(M2) : void 0, F2 = new G("post", [{ name: "version", type: "FIXED", value: 196608 }, { name: "italicAngle", type: "FIXED", value: 0 }, { name: "underlinePosition", type: "FWORD", value: 0 }, { name: "underlineThickness", type: "FWORD", value: 0 }, { name: "isFixedPitch", type: "ULONG", value: 0 }, { name: "minMemType42", type: "ULONG", value: 0 }, { name: "maxMemType42", type: "ULONG", value: 0 }, { name: "minMemType1", type: "ULONG", value: 0 }, { name: "maxMemType1", type: "ULONG", value: 0 }]), U2 = eF(e10.glyphs, { version: e10.getEnglishName("version"), fullName: I2, familyName: O2, weightName: T2, postScriptName: A2, unitsPerEm: e10.unitsPerEm, fontBBox: [0, b2.yMin, b2.ascender, b2.advanceWidthMax] }), N2 = e10.metas && Object.keys(e10.metas).length > 0 ? ti(e10.metas) : void 0, B2 = [k2, j2, S2, C2, P2, E2, F2, U2, w2];
    L2 && B2.push(L2), e10.tables.gsub && B2.push(new G("GSUB", [{ name: "version", type: "ULONG", value: 65536 }, { name: "scripts", type: "TABLE", value: new V((t10 = e10.tables.gsub).scripts) }, { name: "features", type: "TABLE", value: new $(t10.features) }, { name: "lookups", type: "TABLE", value: new Y(t10.lookups, tt) }])), N2 && B2.push(N2);
    for (var z2 = (function(e11) {
      var t11 = new G("sfnt", [{ name: "version", type: "TAG", value: "OTTO" }, { name: "numTables", type: "USHORT", value: 0 }, { name: "searchRange", type: "USHORT", value: 0 }, { name: "entrySelector", type: "USHORT", value: 0 }, { name: "rangeShift", type: "USHORT", value: 0 }]);
      t11.tables = e11, t11.numTables = e11.length;
      var n4 = Math.pow(2, to(t11.numTables));
      t11.searchRange = 16 * n4, t11.entrySelector = to(n4), t11.rangeShift = 16 * t11.numTables - t11.searchRange;
      for (var r3 = [], i3 = [], o3 = t11.sizeOf() + ta().sizeOf() * t11.numTables; o3 % 4 != 0; ) o3 += 1, i3.push({ name: "padding", type: "BYTE", value: 0 });
      for (var s3 = 0; s3 < e11.length; s3 += 1) {
        var a3 = e11[s3];
        _(4 === a3.tableName.length, "Table name" + a3.tableName + " is invalid.");
        var l3 = a3.sizeOf(), c3 = ta(a3.tableName, ts(a3.encode()), o3, l3);
        for (r3.push({ name: c3.tag + " Table Record", type: "RECORD", value: c3 }), i3.push({ name: a3.tableName + " table", type: "RECORD", value: a3 }), _(!isNaN(o3 += l3), "Something went wrong calculating the offset."); o3 % 4 != 0; ) o3 += 1, i3.push({ name: "padding", type: "BYTE", value: 0 });
      }
      return r3.sort(function(e12, t12) {
        return e12.value.tag > t12.value.tag ? 1 : -1;
      }), t11.fields = t11.fields.concat(r3), t11.fields = t11.fields.concat(i3), t11;
    })(B2), X2 = ts(z2.encode()), H2 = z2.fields, W2 = false, q2 = 0; q2 < H2.length; q2 += 1) if ("head table" === H2[q2].name) {
      H2[q2].value.checkSumAdjustment = 2981146554 - X2, W2 = true;
      break;
    }
    if (!W2) throw Error("Could not find head table with checkSum to adjust.");
    return z2;
  };
  function tu(e10, t10) {
    for (var n3 = 0, r2 = e10.length - 1; n3 <= r2; ) {
      var i2 = n3 + r2 >>> 1, o2 = e10[i2].tag;
      if (o2 === t10) return i2;
      o2 < t10 ? n3 = i2 + 1 : r2 = i2 - 1;
    }
    return -n3 - 1;
  }
  function td(e10, t10) {
    for (var n3 = 0, r2 = e10.length - 1; n3 <= r2; ) {
      var i2 = n3 + r2 >>> 1, o2 = e10[i2];
      if (o2 === t10) return i2;
      o2 < t10 ? n3 = i2 + 1 : r2 = i2 - 1;
    }
    return -n3 - 1;
  }
  function tf(e10, t10) {
    for (var n3, r2 = 0, i2 = e10.length - 1; r2 <= i2; ) {
      var o2 = r2 + i2 >>> 1, s2 = (n3 = e10[o2]).start;
      if (s2 === t10) return n3;
      s2 < t10 ? r2 = o2 + 1 : i2 = o2 - 1;
    }
    if (r2 > 0) return t10 > (n3 = e10[r2 - 1]).end ? 0 : n3;
  }
  function tp(e10, t10) {
    this.font = e10, this.tableName = t10;
  }
  function th(e10) {
    tp.call(this, e10, "gpos");
  }
  function tm(e10) {
    tp.call(this, e10, "gsub");
  }
  function tg(e10, t10, n3) {
    for (var r2 = e10.subtables, i2 = 0; i2 < r2.length; i2++) {
      var o2 = r2[i2];
      if (o2.substFormat === t10) return o2;
    }
    if (n3) return r2.push(n3), n3;
  }
  tp.prototype = { searchTag: tu, binSearch: td, getTable: function(e10) {
    var t10 = this.font.tables[this.tableName];
    return !t10 && e10 && (t10 = this.font.tables[this.tableName] = this.createDefaultTable()), t10;
  }, getScriptNames: function() {
    var e10 = this.getTable();
    return e10 ? e10.scripts.map(function(e11) {
      return e11.tag;
    }) : [];
  }, getDefaultScriptName: function() {
    var e10 = this.getTable();
    if (e10) {
      for (var t10 = false, n3 = 0; n3 < e10.scripts.length; n3++) {
        var r2 = e10.scripts[n3].tag;
        if ("DFLT" === r2) return r2;
        "latn" === r2 && (t10 = true);
      }
      if (t10) return "latn";
    }
  }, getScriptTable: function(e10, t10) {
    var n3 = this.getTable(t10);
    if (n3) {
      e10 = e10 || "DFLT";
      var r2 = n3.scripts, i2 = tu(n3.scripts, e10);
      if (i2 >= 0) return r2[i2].script;
      if (t10) {
        var o2 = { tag: e10, script: { defaultLangSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] }, langSysRecords: [] } };
        return r2.splice(-1 - i2, 0, o2), o2.script;
      }
    }
  }, getLangSysTable: function(e10, t10, n3) {
    var r2 = this.getScriptTable(e10, n3);
    if (r2) {
      if (!t10 || "dflt" === t10 || "DFLT" === t10) return r2.defaultLangSys;
      var i2 = tu(r2.langSysRecords, t10);
      if (i2 >= 0) return r2.langSysRecords[i2].langSys;
      if (n3) {
        var o2 = { tag: t10, langSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] } };
        return r2.langSysRecords.splice(-1 - i2, 0, o2), o2.langSys;
      }
    }
  }, getFeatureTable: function(e10, t10, n3, r2) {
    var i2 = this.getLangSysTable(e10, t10, r2);
    if (i2) {
      for (var o2, s2 = i2.featureIndexes, a2 = this.font.tables[this.tableName].features, l2 = 0; l2 < s2.length; l2++) if ((o2 = a2[s2[l2]]).tag === n3) return o2.feature;
      if (r2) {
        var c2 = a2.length;
        return _(0 === c2 || n3 >= a2[c2 - 1].tag, "Features must be added in alphabetical order."), o2 = { tag: n3, feature: { params: 0, lookupListIndexes: [] } }, a2.push(o2), s2.push(c2), o2.feature;
      }
    }
  }, getLookupTables: function(e10, t10, n3, r2, i2) {
    var o2 = this.getFeatureTable(e10, t10, n3, i2), s2 = [];
    if (o2) {
      for (var a2, l2 = o2.lookupListIndexes, c2 = this.font.tables[this.tableName].lookups, u2 = 0; u2 < l2.length; u2++) (a2 = c2[l2[u2]]).lookupType === r2 && s2.push(a2);
      if (0 === s2.length && i2) {
        a2 = { lookupType: r2, lookupFlag: 0, subtables: [], markFilteringSet: void 0 };
        var d2 = c2.length;
        return c2.push(a2), l2.push(d2), [a2];
      }
    }
    return s2;
  }, getGlyphClass: function(e10, t10) {
    switch (e10.format) {
      case 1:
        if (e10.startGlyph <= t10 && t10 < e10.startGlyph + e10.classes.length) return e10.classes[t10 - e10.startGlyph];
        return 0;
      case 2:
        var n3 = tf(e10.ranges, t10);
        return n3 ? n3.classId : 0;
    }
  }, getCoverageIndex: function(e10, t10) {
    switch (e10.format) {
      case 1:
        var n3 = td(e10.glyphs, t10);
        return n3 >= 0 ? n3 : -1;
      case 2:
        var r2 = tf(e10.ranges, t10);
        return r2 ? r2.index + t10 - r2.start : -1;
    }
  }, expandCoverage: function(e10) {
    if (1 === e10.format) return e10.glyphs;
    for (var t10 = [], n3 = e10.ranges, r2 = 0; r2 < n3.length; r2++) for (var i2 = n3[r2], o2 = i2.start, s2 = i2.end, a2 = o2; a2 <= s2; a2++) t10.push(a2);
    return t10;
  } }, th.prototype = tp.prototype, th.prototype.init = function() {
    var e10 = this.getDefaultScriptName();
    this.defaultKerningTables = this.getKerningTables(e10);
  }, th.prototype.getKerningValue = function(e10, t10, n3) {
    for (var r2 = 0; r2 < e10.length; r2++) for (var i2 = e10[r2].subtables, o2 = 0; o2 < i2.length; o2++) {
      var s2 = i2[o2], a2 = this.getCoverageIndex(s2.coverage, t10);
      if (!(a2 < 0)) switch (s2.posFormat) {
        case 1:
          for (var l2 = s2.pairSets[a2], c2 = 0; c2 < l2.length; c2++) {
            var u2 = l2[c2];
            if (u2.secondGlyph === n3) return u2.value1 && u2.value1.xAdvance || 0;
          }
          break;
        case 2:
          var d2 = this.getGlyphClass(s2.classDef1, t10), f2 = this.getGlyphClass(s2.classDef2, n3), p2 = s2.classRecords[d2][f2];
          return p2.value1 && p2.value1.xAdvance || 0;
      }
    }
    return 0;
  }, th.prototype.getKerningTables = function(e10, t10) {
    if (this.font.tables.gpos) return this.getLookupTables(e10, t10, "kern", 2);
  }, tm.prototype = tp.prototype, tm.prototype.createDefaultTable = function() {
    return { version: 1, scripts: [{ tag: "DFLT", script: { defaultLangSys: { reserved: 0, reqFeatureIndex: 65535, featureIndexes: [] }, langSysRecords: [] } }], features: [], lookups: [] };
  }, tm.prototype.getSingle = function(e10, t10, n3) {
    for (var r2 = [], i2 = this.getLookupTables(t10, n3, e10, 1), o2 = 0; o2 < i2.length; o2++) for (var s2 = i2[o2].subtables, a2 = 0; a2 < s2.length; a2++) {
      var l2 = s2[a2], c2 = this.expandCoverage(l2.coverage), u2 = void 0;
      if (1 === l2.substFormat) {
        var d2 = l2.deltaGlyphId;
        for (u2 = 0; u2 < c2.length; u2++) {
          var f2 = c2[u2];
          r2.push({ sub: f2, by: f2 + d2 });
        }
      } else {
        var p2 = l2.substitute;
        for (u2 = 0; u2 < c2.length; u2++) r2.push({ sub: c2[u2], by: p2[u2] });
      }
    }
    return r2;
  }, tm.prototype.getMultiple = function(e10, t10, n3) {
    for (var r2 = [], i2 = this.getLookupTables(t10, n3, e10, 2), o2 = 0; o2 < i2.length; o2++) for (var s2 = i2[o2].subtables, a2 = 0; a2 < s2.length; a2++) {
      var l2 = s2[a2], c2 = this.expandCoverage(l2.coverage), u2 = void 0;
      for (u2 = 0; u2 < c2.length; u2++) {
        var d2 = c2[u2], f2 = l2.sequences[u2];
        r2.push({ sub: d2, by: f2 });
      }
    }
    return r2;
  }, tm.prototype.getAlternates = function(e10, t10, n3) {
    for (var r2 = [], i2 = this.getLookupTables(t10, n3, e10, 3), o2 = 0; o2 < i2.length; o2++) for (var s2 = i2[o2].subtables, a2 = 0; a2 < s2.length; a2++) for (var l2 = s2[a2], c2 = this.expandCoverage(l2.coverage), u2 = l2.alternateSets, d2 = 0; d2 < c2.length; d2++) r2.push({ sub: c2[d2], by: u2[d2] });
    return r2;
  }, tm.prototype.getLigatures = function(e10, t10, n3) {
    for (var r2 = [], i2 = this.getLookupTables(t10, n3, e10, 4), o2 = 0; o2 < i2.length; o2++) for (var s2 = i2[o2].subtables, a2 = 0; a2 < s2.length; a2++) for (var l2 = s2[a2], c2 = this.expandCoverage(l2.coverage), u2 = l2.ligatureSets, d2 = 0; d2 < c2.length; d2++) for (var f2 = c2[d2], p2 = u2[d2], h2 = 0; h2 < p2.length; h2++) {
      var m2 = p2[h2];
      r2.push({ sub: [f2].concat(m2.components), by: m2.ligGlyph });
    }
    return r2;
  }, tm.prototype.addSingle = function(e10, t10, n3, r2) {
    var i2 = tg(this.getLookupTables(n3, r2, e10, 1, true)[0], 2, { substFormat: 2, coverage: { format: 1, glyphs: [] }, substitute: [] });
    _(1 === i2.coverage.format, "Single: unable to modify coverage table format " + i2.coverage.format);
    var o2 = t10.sub, s2 = this.binSearch(i2.coverage.glyphs, o2);
    s2 < 0 && (s2 = -1 - s2, i2.coverage.glyphs.splice(s2, 0, o2), i2.substitute.splice(s2, 0, 0)), i2.substitute[s2] = t10.by;
  }, tm.prototype.addMultiple = function(e10, t10, n3, r2) {
    _(t10.by instanceof Array && t10.by.length > 1, 'Multiple: "by" must be an array of two or more ids');
    var i2 = tg(this.getLookupTables(n3, r2, e10, 2, true)[0], 1, { substFormat: 1, coverage: { format: 1, glyphs: [] }, sequences: [] });
    _(1 === i2.coverage.format, "Multiple: unable to modify coverage table format " + i2.coverage.format);
    var o2 = t10.sub, s2 = this.binSearch(i2.coverage.glyphs, o2);
    s2 < 0 && (s2 = -1 - s2, i2.coverage.glyphs.splice(s2, 0, o2), i2.sequences.splice(s2, 0, 0)), i2.sequences[s2] = t10.by;
  }, tm.prototype.addAlternate = function(e10, t10, n3, r2) {
    var i2 = tg(this.getLookupTables(n3, r2, e10, 3, true)[0], 1, { substFormat: 1, coverage: { format: 1, glyphs: [] }, alternateSets: [] });
    _(1 === i2.coverage.format, "Alternate: unable to modify coverage table format " + i2.coverage.format);
    var o2 = t10.sub, s2 = this.binSearch(i2.coverage.glyphs, o2);
    s2 < 0 && (s2 = -1 - s2, i2.coverage.glyphs.splice(s2, 0, o2), i2.alternateSets.splice(s2, 0, 0)), i2.alternateSets[s2] = t10.by;
  }, tm.prototype.addLigature = function(e10, t10, n3, r2) {
    var i2 = this.getLookupTables(n3, r2, e10, 4, true)[0], o2 = i2.subtables[0];
    o2 || (o2 = { substFormat: 1, coverage: { format: 1, glyphs: [] }, ligatureSets: [] }, i2.subtables[0] = o2), _(1 === o2.coverage.format, "Ligature: unable to modify coverage table format " + o2.coverage.format);
    var s2 = t10.sub[0], a2 = t10.sub.slice(1), l2 = { ligGlyph: t10.by, components: a2 }, c2 = this.binSearch(o2.coverage.glyphs, s2);
    if (c2 >= 0) {
      for (var u2 = o2.ligatureSets[c2], d2 = 0; d2 < u2.length; d2++) if ((function(e11, t11) {
        var n4 = e11.length;
        if (n4 !== t11.length) return false;
        for (var r3 = 0; r3 < n4; r3++) if (e11[r3] !== t11[r3]) return false;
        return true;
      })(u2[d2].components, a2)) return;
      u2.push(l2);
    } else c2 = -1 - c2, o2.coverage.glyphs.splice(c2, 0, s2), o2.ligatureSets.splice(c2, 0, [l2]);
  }, tm.prototype.getFeature = function(e10, t10, n3) {
    if (/ss\d\d/.test(e10)) return this.getSingle(e10, t10, n3);
    switch (e10) {
      case "aalt":
      case "salt":
        return this.getSingle(e10, t10, n3).concat(this.getAlternates(e10, t10, n3));
      case "dlig":
      case "liga":
      case "rlig":
        return this.getLigatures(e10, t10, n3);
      case "ccmp":
        return this.getMultiple(e10, t10, n3).concat(this.getLigatures(e10, t10, n3));
      case "stch":
        return this.getMultiple(e10, t10, n3);
    }
  }, tm.prototype.add = function(e10, t10, n3, r2) {
    if (/ss\d\d/.test(e10)) return this.addSingle(e10, t10, n3, r2);
    switch (e10) {
      case "aalt":
      case "salt":
        if ("number" == typeof t10.by) return this.addSingle(e10, t10, n3, r2);
        return this.addAlternate(e10, t10, n3, r2);
      case "dlig":
      case "liga":
      case "rlig":
        return this.addLigature(e10, t10, n3, r2);
      case "ccmp":
        if (t10.by instanceof Array) return this.addMultiple(e10, t10, n3, r2);
        return this.addLigature(e10, t10, n3, r2);
    }
  };
  function tv(e10, t10) {
    if (!e10) throw t10;
  }
  function tx(e10, t10, n3, r2, i2) {
    var o2;
    return (t10 & r2) > 0 ? (o2 = e10.parseByte(), (t10 & i2) == 0 && (o2 = -o2), o2 = n3 + o2) : o2 = (t10 & i2) > 0 ? n3 : n3 + e10.parseShort(), o2;
  }
  function ty(e10, t10, n3) {
    var r2 = new ee(t10, n3);
    if (e10.numberOfContours = r2.parseShort(), e10._xMin = r2.parseShort(), e10._yMin = r2.parseShort(), e10._xMax = r2.parseShort(), e10._yMax = r2.parseShort(), e10.numberOfContours > 0) {
      for (var i2 = e10.endPointIndices = [], o2 = 0; o2 < e10.numberOfContours; o2 += 1) i2.push(r2.parseUShort());
      e10.instructionLength = r2.parseUShort(), e10.instructions = [];
      for (var s2 = 0; s2 < e10.instructionLength; s2 += 1) e10.instructions.push(r2.parseByte());
      var a2 = i2[i2.length - 1] + 1;
      d2 = [];
      for (var l2 = 0; l2 < a2; l2 += 1) if (f2 = r2.parseByte(), d2.push(f2), (8 & f2) > 0) for (var c2 = r2.parseByte(), u2 = 0; u2 < c2; u2 += 1) d2.push(f2), l2 += 1;
      if (_(d2.length === a2, "Bad flags."), i2.length > 0) {
        var d2, f2, p2, h2 = [];
        if (a2 > 0) {
          for (var m2 = 0; m2 < a2; m2 += 1) f2 = d2[m2], (p2 = {}).onCurve = !!(1 & f2), p2.lastPointOfContour = i2.indexOf(m2) >= 0, h2.push(p2);
          for (var g2 = 0, v2 = 0; v2 < a2; v2 += 1) f2 = d2[v2], (p2 = h2[v2]).x = tx(r2, f2, g2, 2, 16), g2 = p2.x;
          for (var x2 = 0, y2 = 0; y2 < a2; y2 += 1) f2 = d2[y2], (p2 = h2[y2]).y = tx(r2, f2, x2, 4, 32), x2 = p2.y;
        }
        e10.points = h2;
      } else e10.points = [];
    } else if (0 === e10.numberOfContours) e10.points = [];
    else {
      e10.isComposite = true, e10.points = [], e10.components = [];
      for (var b2 = true; b2; ) {
        d2 = r2.parseUShort();
        var k2 = { glyphIndex: r2.parseUShort(), xScale: 1, scale01: 0, scale10: 0, yScale: 1, dx: 0, dy: 0 };
        (1 & d2) > 0 ? (2 & d2) > 0 ? (k2.dx = r2.parseShort(), k2.dy = r2.parseShort()) : k2.matchedPoints = [r2.parseUShort(), r2.parseUShort()] : (2 & d2) > 0 ? (k2.dx = r2.parseChar(), k2.dy = r2.parseChar()) : k2.matchedPoints = [r2.parseByte(), r2.parseByte()], (8 & d2) > 0 ? k2.xScale = k2.yScale = r2.parseF2Dot14() : (64 & d2) > 0 ? (k2.xScale = r2.parseF2Dot14(), k2.yScale = r2.parseF2Dot14()) : (128 & d2) > 0 && (k2.xScale = r2.parseF2Dot14(), k2.scale01 = r2.parseF2Dot14(), k2.scale10 = r2.parseF2Dot14(), k2.yScale = r2.parseF2Dot14()), e10.components.push(k2), b2 = !!(32 & d2);
      }
      if (256 & d2) {
        e10.instructionLength = r2.parseUShort(), e10.instructions = [];
        for (var j2 = 0; j2 < e10.instructionLength; j2 += 1) e10.instructions.push(r2.parseByte());
      }
    }
  }
  function tb(e10, t10) {
    for (var n3 = [], r2 = 0; r2 < e10.length; r2 += 1) {
      var i2 = e10[r2], o2 = { x: t10.xScale * i2.x + t10.scale01 * i2.y + t10.dx, y: t10.scale10 * i2.x + t10.yScale * i2.y + t10.dy, onCurve: i2.onCurve, lastPointOfContour: i2.lastPointOfContour };
      n3.push(o2);
    }
    return n3;
  }
  function tk(e10) {
    var t10 = new D();
    if (!e10) return t10;
    for (var n3 = (function(e11) {
      for (var t11 = [], n4 = [], r3 = 0; r3 < e11.length; r3 += 1) {
        var i3 = e11[r3];
        n4.push(i3), i3.lastPointOfContour && (t11.push(n4), n4 = []);
      }
      return _(0 === n4.length, "There are still points left in the current contour."), t11;
    })(e10), r2 = 0; r2 < n3.length; ++r2) {
      var i2 = n3[r2], o2 = null, s2 = i2[i2.length - 1], a2 = i2[0];
      if (s2.onCurve) t10.moveTo(s2.x, s2.y);
      else if (a2.onCurve) t10.moveTo(a2.x, a2.y);
      else {
        var l2 = { x: (s2.x + a2.x) * 0.5, y: (s2.y + a2.y) * 0.5 };
        t10.moveTo(l2.x, l2.y);
      }
      for (var c2 = 0; c2 < i2.length; ++c2) if (o2 = s2, s2 = a2, a2 = i2[(c2 + 1) % i2.length], s2.onCurve) t10.lineTo(s2.x, s2.y);
      else {
        var u2 = a2;
        o2.onCurve || (s2.x, o2.x, s2.y, o2.y), a2.onCurve || (u2 = { x: (s2.x + a2.x) * 0.5, y: (s2.y + a2.y) * 0.5 }), t10.quadraticCurveTo(s2.x, s2.y, u2.x, u2.y);
      }
      t10.closePath();
    }
    return t10;
  }
  function tj(e10, t10) {
    if (t10.isComposite) for (var n3 = 0; n3 < t10.components.length; n3 += 1) {
      var r2 = t10.components[n3], i2 = e10.get(r2.glyphIndex);
      if (i2.getPath(), i2.points) {
        var o2 = void 0;
        if (void 0 === r2.matchedPoints) o2 = tb(i2.points, r2);
        else {
          if (r2.matchedPoints[0] > t10.points.length - 1 || r2.matchedPoints[1] > i2.points.length - 1) throw Error("Matched points out of range in " + t10.name);
          var s2 = t10.points[r2.matchedPoints[0]], a2 = i2.points[r2.matchedPoints[1]], l2 = { xScale: r2.xScale, scale01: r2.scale01, scale10: r2.scale10, yScale: r2.yScale, dx: 0, dy: 0 };
          a2 = tb([a2], l2)[0], l2.dx = s2.x - a2.x, l2.dy = s2.y - a2.y, o2 = tb(i2.points, l2);
        }
        t10.points = t10.points.concat(o2);
      }
    }
    return tk(t10.points);
  }
  var tS = function(e10, t10, n3, r2, i2) {
    if (i2.lowMemory) {
      var o2;
      return o2 = new ey(r2), r2._push = function(i3) {
        var s3 = n3[i3];
        s3 !== n3[i3 + 1] ? o2.push(i3, ek(r2, i3, ty, e10, t10 + s3, tj)) : o2.push(i3, eb(r2, i3));
      }, o2;
    }
    for (var s2 = new ey(r2), a2 = 0; a2 < n3.length - 1; a2 += 1) {
      var l2 = n3[a2];
      l2 !== n3[a2 + 1] ? s2.push(a2, ek(r2, a2, ty, e10, t10 + l2, tj)) : s2.push(a2, eb(r2, a2));
    }
    return s2;
  };
  function tC(e10) {
    this.font = e10, this.getCommands = function(e11) {
      return tk(e11).commands;
    }, this._fpgmState = this._prepState = void 0, this._errorState = 0;
  }
  function tw(e10) {
    return e10;
  }
  function tE(e10) {
    return Math.sign(e10) * Math.round(Math.abs(e10));
  }
  function tO(e10) {
    return Math.sign(e10) * Math.round(Math.abs(2 * e10)) / 2;
  }
  function tT(e10) {
    return Math.sign(e10) * (Math.round(Math.abs(e10) + 0.5) - 0.5);
  }
  function tI(e10) {
    return Math.sign(e10) * Math.ceil(Math.abs(e10));
  }
  function tA(e10) {
    return Math.sign(e10) * Math.floor(Math.abs(e10));
  }
  var tD = function(e10) {
    var t10 = this.srPeriod, n3 = this.srPhase, r2 = this.srThreshold, i2 = 1;
    return (e10 < 0 && (e10 = -e10, i2 = -1), e10 += r2 - n3, (e10 = Math.trunc(e10 / t10) * t10 + n3) < 0) ? n3 * i2 : e10 * i2;
  }, t_ = { x: 1, y: 0, axis: "x", distance: function(e10, t10, n3, r2) {
    return (n3 ? e10.xo : e10.x) - (r2 ? t10.xo : t10.x);
  }, interpolate: function(e10, t10, n3, r2) {
    var i2, o2, s2, a2, l2, c2, u2;
    if (!r2 || r2 === this) {
      if (i2 = e10.xo - t10.xo, o2 = e10.xo - n3.xo, l2 = t10.x - t10.xo, c2 = n3.x - n3.xo, 0 === (u2 = (s2 = Math.abs(i2)) + (a2 = Math.abs(o2)))) {
        e10.x = e10.xo + (l2 + c2) / 2;
        return;
      }
      e10.x = e10.xo + (l2 * a2 + c2 * s2) / u2;
      return;
    }
    (i2 = r2.distance(e10, t10, true, true), o2 = r2.distance(e10, n3, true, true), l2 = r2.distance(t10, t10, false, true), c2 = r2.distance(n3, n3, false, true), 0 === (u2 = (s2 = Math.abs(i2)) + (a2 = Math.abs(o2)))) ? t_.setRelative(e10, e10, (l2 + c2) / 2, r2, true) : t_.setRelative(e10, e10, (l2 * a2 + c2 * s2) / u2, r2, true);
  }, normalSlope: -1 / 0, setRelative: function(e10, t10, n3, r2, i2) {
    if (!r2 || r2 === this) {
      e10.x = (i2 ? t10.xo : t10.x) + n3;
      return;
    }
    var o2 = i2 ? t10.xo : t10.x, s2 = i2 ? t10.yo : t10.y, a2 = o2 + n3 * r2.x, l2 = s2 + n3 * r2.y;
    e10.x = a2 + (e10.y - l2) / r2.normalSlope;
  }, slope: 0, touch: function(e10) {
    e10.xTouched = true;
  }, touched: function(e10) {
    return e10.xTouched;
  }, untouch: function(e10) {
    e10.xTouched = false;
  } }, tR = { x: 0, y: 1, axis: "y", distance: function(e10, t10, n3, r2) {
    return (n3 ? e10.yo : e10.y) - (r2 ? t10.yo : t10.y);
  }, interpolate: function(e10, t10, n3, r2) {
    var i2, o2, s2, a2, l2, c2, u2;
    if (!r2 || r2 === this) {
      if (i2 = e10.yo - t10.yo, o2 = e10.yo - n3.yo, l2 = t10.y - t10.yo, c2 = n3.y - n3.yo, 0 === (u2 = (s2 = Math.abs(i2)) + (a2 = Math.abs(o2)))) {
        e10.y = e10.yo + (l2 + c2) / 2;
        return;
      }
      e10.y = e10.yo + (l2 * a2 + c2 * s2) / u2;
      return;
    }
    (i2 = r2.distance(e10, t10, true, true), o2 = r2.distance(e10, n3, true, true), l2 = r2.distance(t10, t10, false, true), c2 = r2.distance(n3, n3, false, true), 0 === (u2 = (s2 = Math.abs(i2)) + (a2 = Math.abs(o2)))) ? tR.setRelative(e10, e10, (l2 + c2) / 2, r2, true) : tR.setRelative(e10, e10, (l2 * a2 + c2 * s2) / u2, r2, true);
  }, normalSlope: 0, setRelative: function(e10, t10, n3, r2, i2) {
    if (!r2 || r2 === this) {
      e10.y = (i2 ? t10.yo : t10.y) + n3;
      return;
    }
    var o2 = i2 ? t10.xo : t10.x, s2 = i2 ? t10.yo : t10.y, a2 = o2 + n3 * r2.x;
    e10.y = s2 + n3 * r2.y + r2.normalSlope * (e10.x - a2);
  }, slope: 1 / 0, touch: function(e10) {
    e10.yTouched = true;
  }, touched: function(e10) {
    return e10.yTouched;
  }, untouch: function(e10) {
    e10.yTouched = false;
  } };
  function tM(e10, t10) {
    this.x = e10, this.y = t10, this.axis = void 0, this.slope = t10 / e10, this.normalSlope = -e10 / t10, Object.freeze(this);
  }
  function tP(e10, t10) {
    var n3 = Math.sqrt(e10 * e10 + t10 * t10);
    return (e10 /= n3, t10 /= n3, 1 === e10 && 0 === t10) ? t_ : 0 === e10 && 1 === t10 ? tR : new tM(e10, t10);
  }
  function tL(e10, t10, n3, r2) {
    this.x = this.xo = Math.round(64 * e10) / 64, this.y = this.yo = Math.round(64 * t10) / 64, this.lastPointOfContour = n3, this.onCurve = r2, this.prevPointOnContour = void 0, this.nextPointOnContour = void 0, this.xTouched = false, this.yTouched = false, Object.preventExtensions(this);
  }
  Object.freeze(t_), Object.freeze(tR), tM.prototype.distance = function(e10, t10, n3, r2) {
    return this.x * t_.distance(e10, t10, n3, r2) + this.y * tR.distance(e10, t10, n3, r2);
  }, tM.prototype.interpolate = function(e10, t10, n3, r2) {
    var i2, o2, s2, a2, l2, c2, u2;
    (s2 = r2.distance(e10, t10, true, true), a2 = r2.distance(e10, n3, true, true), i2 = r2.distance(t10, t10, false, true), o2 = r2.distance(n3, n3, false, true), 0 === (u2 = (l2 = Math.abs(s2)) + (c2 = Math.abs(a2)))) ? this.setRelative(e10, e10, (i2 + o2) / 2, r2, true) : this.setRelative(e10, e10, (i2 * c2 + o2 * l2) / u2, r2, true);
  }, tM.prototype.setRelative = function(e10, t10, n3, r2, i2) {
    r2 = r2 || this;
    var o2 = i2 ? t10.xo : t10.x, s2 = i2 ? t10.yo : t10.y, a2 = o2 + n3 * r2.x, l2 = s2 + n3 * r2.y, c2 = r2.normalSlope, u2 = this.slope, d2 = e10.x, f2 = e10.y;
    e10.x = (u2 * d2 - c2 * a2 + l2 - f2) / (u2 - c2), e10.y = u2 * (e10.x - d2) + f2;
  }, tM.prototype.touch = function(e10) {
    e10.xTouched = true, e10.yTouched = true;
  }, tL.prototype.nextTouched = function(e10) {
    for (var t10 = this.nextPointOnContour; !e10.touched(t10) && t10 !== this; ) t10 = t10.nextPointOnContour;
    return t10;
  }, tL.prototype.prevTouched = function(e10) {
    for (var t10 = this.prevPointOnContour; !e10.touched(t10) && t10 !== this; ) t10 = t10.prevPointOnContour;
    return t10;
  };
  var tF = Object.freeze(new tL(0, 0)), tU = { cvCutIn: 17 / 16, deltaBase: 9, deltaShift: 0.125, loop: 1, minDis: 1, autoFlip: true };
  function tN(e10, t10) {
    switch (this.env = e10, this.stack = [], this.prog = t10, e10) {
      case "glyf":
        this.zp0 = this.zp1 = this.zp2 = 1, this.rp0 = this.rp1 = this.rp2 = 0;
      case "prep":
        this.fv = this.pv = this.dpv = t_, this.round = tE;
    }
  }
  function tB(e10) {
    for (var t10 = e10.tZone = Array(e10.gZone.length), n3 = 0; n3 < t10.length; n3++) t10[n3] = new tL(0, 0);
  }
  function tz(e10, t10) {
    var n3, r2 = e10.prog, i2 = e10.ip, o2 = 1;
    do
      if (88 === (n3 = r2[++i2])) o2++;
      else if (89 === n3) o2--;
      else if (64 === n3) i2 += r2[i2 + 1] + 1;
      else if (65 === n3) i2 += 2 * r2[i2 + 1] + 1;
      else if (n3 >= 176 && n3 <= 183) i2 += n3 - 176 + 1;
      else if (n3 >= 184 && n3 <= 191) i2 += (n3 - 184 + 1) * 2;
      else if (t10 && 1 === o2 && 27 === n3) break;
    while (o2 > 0);
    e10.ip = i2;
  }
  function tG(e10, t10) {
    exports.DEBUG && console.log(t10.step, "SVTCA[" + e10.axis + "]"), t10.fv = t10.pv = t10.dpv = e10;
  }
  function tX(e10, t10) {
    exports.DEBUG && console.log(t10.step, "SPVTCA[" + e10.axis + "]"), t10.pv = t10.dpv = e10;
  }
  function tH(e10, t10) {
    exports.DEBUG && console.log(t10.step, "SFVTCA[" + e10.axis + "]"), t10.fv = e10;
  }
  function tW(e10, t10) {
    var n3, r2, i2 = t10.stack, o2 = i2.pop(), s2 = i2.pop(), a2 = t10.z2[o2], l2 = t10.z1[s2];
    exports.DEBUG && console.log("SPVTL[" + e10 + "]", o2, s2), e10 ? (n3 = a2.y - l2.y, r2 = l2.x - a2.x) : (n3 = l2.x - a2.x, r2 = l2.y - a2.y), t10.pv = t10.dpv = tP(n3, r2);
  }
  function tq(e10, t10) {
    var n3, r2, i2 = t10.stack, o2 = i2.pop(), s2 = i2.pop(), a2 = t10.z2[o2], l2 = t10.z1[s2];
    exports.DEBUG && console.log("SFVTL[" + e10 + "]", o2, s2), e10 ? (n3 = a2.y - l2.y, r2 = l2.x - a2.x) : (n3 = l2.x - a2.x, r2 = l2.y - a2.y), t10.fv = tP(n3, r2);
  }
  function tV(e10) {
    exports.DEBUG && console.log(e10.step, "POP[]"), e10.stack.pop();
  }
  function t$(e10, t10) {
    var n3 = t10.stack.pop(), r2 = t10.z0[n3], i2 = t10.fv, o2 = t10.pv;
    exports.DEBUG && console.log(t10.step, "MDAP[" + e10 + "]", n3);
    var s2 = o2.distance(r2, tF);
    e10 && (s2 = t10.round(s2)), i2.setRelative(r2, tF, s2, o2), i2.touch(r2), t10.rp0 = t10.rp1 = n3;
  }
  function tY(e10, t10) {
    var n3, r2, i2, o2 = t10.z2, s2 = o2.length - 2;
    exports.DEBUG && console.log(t10.step, "IUP[" + e10.axis + "]");
    for (var a2 = 0; a2 < s2; a2++) n3 = o2[a2], e10.touched(n3) || (r2 = n3.prevTouched(e10)) !== n3 && (r2 === (i2 = n3.nextTouched(e10)) && e10.setRelative(n3, n3, e10.distance(r2, r2, false, true), e10, true), e10.interpolate(n3, r2, i2, e10));
  }
  function tK(e10, t10) {
    for (var n3 = t10.stack, r2 = e10 ? t10.rp1 : t10.rp2, i2 = (e10 ? t10.z0 : t10.z1)[r2], o2 = t10.fv, s2 = t10.pv, a2 = t10.loop, l2 = t10.z2; a2--; ) {
      var c2 = n3.pop(), u2 = l2[c2], d2 = s2.distance(i2, i2, false, true);
      o2.setRelative(u2, u2, d2, s2), o2.touch(u2), exports.DEBUG && console.log(t10.step, (t10.loop > 1 ? "loop " + (t10.loop - a2) + ": " : "") + "SHP[" + (e10 ? "rp1" : "rp2") + "]", c2);
    }
    t10.loop = 1;
  }
  function tZ(e10, t10) {
    var n3 = t10.stack, r2 = e10 ? t10.rp1 : t10.rp2, i2 = (e10 ? t10.z0 : t10.z1)[r2], o2 = t10.fv, s2 = t10.pv, a2 = n3.pop(), l2 = t10.z2[t10.contours[a2]], c2 = l2;
    exports.DEBUG && console.log(t10.step, "SHC[" + e10 + "]", a2);
    var u2 = s2.distance(i2, i2, false, true);
    do
      c2 !== i2 && o2.setRelative(c2, c2, u2, s2), c2 = c2.nextPointOnContour;
    while (c2 !== l2);
  }
  function tQ(e10, t10) {
    var n3, r2, i2 = t10.stack, o2 = e10 ? t10.rp1 : t10.rp2, s2 = (e10 ? t10.z0 : t10.z1)[o2], a2 = t10.fv, l2 = t10.pv, c2 = i2.pop();
    switch (exports.DEBUG && console.log(t10.step, "SHZ[" + e10 + "]", c2), c2) {
      case 0:
        n3 = t10.tZone;
        break;
      case 1:
        n3 = t10.gZone;
        break;
      default:
        throw Error("Invalid zone");
    }
    for (var u2 = l2.distance(s2, s2, false, true), d2 = n3.length - 2, f2 = 0; f2 < d2; f2++) r2 = n3[f2], a2.setRelative(r2, r2, u2, l2);
  }
  function tJ(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop() / 64, i2 = n3.pop(), o2 = t10.z1[i2], s2 = t10.z0[t10.rp0], a2 = t10.fv, l2 = t10.pv;
    a2.setRelative(o2, s2, r2, l2), a2.touch(o2), exports.DEBUG && console.log(t10.step, "MSIRP[" + e10 + "]", r2, i2), t10.rp1 = t10.rp0, t10.rp2 = i2, e10 && (t10.rp0 = i2);
  }
  function t0(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop(), i2 = n3.pop(), o2 = t10.z0[i2], s2 = t10.fv, a2 = t10.pv, l2 = t10.cvt[r2];
    exports.DEBUG && console.log(t10.step, "MIAP[" + e10 + "]", r2, "(", l2, ")", i2);
    var c2 = a2.distance(o2, tF);
    e10 && (Math.abs(c2 - l2) < t10.cvCutIn && (c2 = l2), c2 = t10.round(c2)), s2.setRelative(o2, tF, c2, a2), 0 === t10.zp0 && (o2.xo = o2.x, o2.yo = o2.y), s2.touch(o2), t10.rp0 = t10.rp1 = i2;
  }
  function t1(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop(), i2 = t10.z2[r2];
    exports.DEBUG && console.log(t10.step, "GC[" + e10 + "]", r2), n3.push(64 * t10.dpv.distance(i2, tF, e10, false));
  }
  function t2(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop(), i2 = n3.pop(), o2 = t10.z1[r2], s2 = t10.z0[i2], a2 = t10.dpv.distance(s2, o2, e10, e10);
    exports.DEBUG && console.log(t10.step, "MD[" + e10 + "]", r2, i2, "->", a2), t10.stack.push(Math.round(64 * a2));
  }
  function t4(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop(), i2 = t10.fv, o2 = t10.pv, s2 = t10.ppem, a2 = t10.deltaBase + (e10 - 1) * 16, l2 = t10.deltaShift, c2 = t10.z0;
    exports.DEBUG && console.log(t10.step, "DELTAP[" + e10 + "]", r2, n3);
    for (var u2 = 0; u2 < r2; u2++) {
      var d2 = n3.pop(), f2 = n3.pop();
      if (a2 + ((240 & f2) >> 4) === s2) {
        var p2 = (15 & f2) - 8;
        p2 >= 0 && p2++, exports.DEBUG && console.log(t10.step, "DELTAPFIX", d2, "by", p2 * l2);
        var h2 = c2[d2];
        i2.setRelative(h2, h2, p2 * l2, o2);
      }
    }
  }
  function t5(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop();
    exports.DEBUG && console.log(t10.step, "ROUND[]"), n3.push(64 * t10.round(r2 / 64));
  }
  function t3(e10, t10) {
    var n3 = t10.stack, r2 = n3.pop(), i2 = t10.ppem, o2 = t10.deltaBase + (e10 - 1) * 16, s2 = t10.deltaShift;
    exports.DEBUG && console.log(t10.step, "DELTAC[" + e10 + "]", r2, n3);
    for (var a2 = 0; a2 < r2; a2++) {
      var l2 = n3.pop(), c2 = n3.pop();
      if (o2 + ((240 & c2) >> 4) === i2) {
        var u2 = (15 & c2) - 8;
        u2 >= 0 && u2++;
        var d2 = u2 * s2;
        exports.DEBUG && console.log(t10.step, "DELTACFIX", l2, "by", d2), t10.cvt[l2] += d2;
      }
    }
  }
  function t6(e10, t10) {
    var n3, r2, i2 = t10.stack, o2 = i2.pop(), s2 = i2.pop(), a2 = t10.z2[o2], l2 = t10.z1[s2];
    exports.DEBUG && console.log(t10.step, "SDPVTL[" + e10 + "]", o2, s2), e10 ? (n3 = a2.y - l2.y, r2 = l2.x - a2.x) : (n3 = l2.x - a2.x, r2 = l2.y - a2.y), t10.dpv = tP(n3, r2);
  }
  function t8(e10, t10) {
    var n3 = t10.stack, r2 = t10.prog, i2 = t10.ip;
    exports.DEBUG && console.log(t10.step, "PUSHB[" + e10 + "]");
    for (var o2 = 0; o2 < e10; o2++) n3.push(r2[++i2]);
    t10.ip = i2;
  }
  function t7(e10, t10) {
    var n3 = t10.ip, r2 = t10.prog, i2 = t10.stack;
    exports.DEBUG && console.log(t10.ip, "PUSHW[" + e10 + "]");
    for (var o2 = 0; o2 < e10; o2++) {
      var s2 = r2[++n3] << 8 | r2[++n3];
      32768 & s2 && (s2 = -((65535 ^ s2) + 1)), i2.push(s2);
    }
    t10.ip = n3;
  }
  function t9(e10, t10, n3, r2, i2, o2) {
    var s2, a2, l2, c2, u2 = o2.stack, d2 = e10 && u2.pop(), f2 = u2.pop(), p2 = o2.rp0, h2 = o2.z0[p2], m2 = o2.z1[f2], g2 = o2.minDis, v2 = o2.fv, x2 = o2.dpv;
    l2 = (a2 = s2 = x2.distance(m2, h2, true, true)) >= 0 ? 1 : -1, a2 = Math.abs(a2), e10 && (c2 = o2.cvt[d2], r2 && Math.abs(a2 - c2) < o2.cvCutIn && (a2 = c2)), n3 && a2 < g2 && (a2 = g2), r2 && (a2 = o2.round(a2)), v2.setRelative(m2, h2, l2 * a2, x2), v2.touch(m2), exports.DEBUG && console.log(o2.step, (e10 ? "MIRP[" : "MDRP[") + (t10 ? "M" : "m") + (n3 ? ">" : "_") + (r2 ? "R" : "_") + (0 === i2 ? "Gr" : 1 === i2 ? "Bl" : 2 === i2 ? "Wh" : "") + "]", e10 ? d2 + "(" + o2.cvt[d2] + "," + c2 + ")" : "", f2, "(d =", s2, "->", l2 * a2, ")"), o2.rp1 = o2.rp0, o2.rp2 = f2, t10 && (o2.rp0 = f2);
  }
  function ne(e10) {
    this.char = e10, this.state = {}, this.activeState = null;
  }
  function nt(e10, t10, n3) {
    this.contextName = n3, this.startIndex = e10, this.endOffset = t10;
  }
  function nn(e10, t10, n3) {
    this.contextName = e10, this.openRange = null, this.ranges = [], this.checkStart = t10, this.checkEnd = n3;
  }
  function nr(e10, t10) {
    this.context = e10, this.index = t10, this.length = e10.length, this.current = e10[t10], this.backtrack = e10.slice(0, t10), this.lookahead = e10.slice(t10 + 1);
  }
  function ni(e10) {
    this.eventId = e10, this.subscribers = [];
  }
  function no(e10) {
    var t10 = this, n3 = ["start", "end", "next", "newToken", "contextStart", "contextEnd", "insertToken", "removeToken", "removeRange", "replaceToken", "replaceRange", "composeRUD", "updateContextsRanges"];
    n3.forEach(function(e11) {
      Object.defineProperty(t10.events, e11, { value: new ni(e11) });
    }), e10 && n3.forEach(function(n4) {
      var r2 = e10[n4];
      "function" == typeof r2 && t10.events[n4].subscribe(r2);
    }), ["insertToken", "removeToken", "removeRange", "replaceToken", "replaceRange", "composeRUD"].forEach(function(e11) {
      t10.events[e11].subscribe(t10.updateContextsRanges);
    });
  }
  function ns(e10) {
    this.tokens = [], this.registeredContexts = {}, this.contextCheckers = [], this.events = {}, this.registeredModifiers = [], no.call(this, e10);
  }
  function na(e10) {
    return /[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(e10);
  }
  function nl(e10) {
    return /[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(e10);
  }
  function nc(e10) {
    return /[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(e10);
  }
  function nu(e10) {
    return /[A-z]/.test(e10);
  }
  function nd(e10) {
    this.font = e10, this.features = {};
  }
  function nf(e10) {
    this.id = e10.id, this.tag = e10.tag, this.substitution = e10.substitution;
  }
  function np(e10, t10) {
    if (!e10) return -1;
    switch (t10.format) {
      case 1:
        return t10.glyphs.indexOf(e10);
      case 2:
        for (var n3 = t10.ranges, r2 = 0; r2 < n3.length; r2++) {
          var i2 = n3[r2];
          if (e10 >= i2.start && e10 <= i2.end) {
            var o2 = e10 - i2.start;
            return i2.index + o2;
          }
        }
    }
    return -1;
  }
  function nh(e10, t10) {
    return -1 === np(e10, t10.coverage) ? null : e10 + t10.deltaGlyphId;
  }
  function nm(e10, t10) {
    var n3 = np(e10, t10.coverage);
    return -1 === n3 ? null : t10.substitute[n3];
  }
  function ng(e10, t10) {
    for (var n3 = [], r2 = 0; r2 < e10.length; r2++) {
      var i2 = e10[r2], o2 = t10.current, s2 = np(o2 = Array.isArray(o2) ? o2[0] : o2, i2);
      -1 !== s2 && n3.push(s2);
    }
    return n3.length !== e10.length ? -1 : n3;
  }
  function nv(e10, t10) {
    var n3 = t10.inputCoverage.length + t10.lookaheadCoverage.length + t10.backtrackCoverage.length;
    if (e10.context.length < n3) return [];
    var r2 = ng(t10.inputCoverage, e10);
    if (-1 === r2) return [];
    var i2 = t10.inputCoverage.length - 1;
    if (e10.lookahead.length < t10.lookaheadCoverage.length) return [];
    for (var o2 = e10.lookahead.slice(i2); o2.length && nc(o2[0].char); ) o2.shift();
    var s2 = new nr(o2, 0), a2 = ng(t10.lookaheadCoverage, s2), l2 = [].concat(e10.backtrack);
    for (l2.reverse(); l2.length && nc(l2[0].char); ) l2.shift();
    if (l2.length < t10.backtrackCoverage.length) return [];
    var c2 = new nr(l2, 0), u2 = ng(t10.backtrackCoverage, c2), d2 = r2.length === t10.inputCoverage.length && a2.length === t10.lookaheadCoverage.length && u2.length === t10.backtrackCoverage.length, f2 = [];
    if (d2) for (var p2 = 0; p2 < t10.lookupRecords.length; p2++) for (var h2 = t10.lookupRecords[p2].lookupListIndex, m2 = this.getLookupByIndex(h2), g2 = 0; g2 < m2.subtables.length; g2++) {
      var v2 = m2.subtables[g2], x2 = this.getLookupMethod(m2, v2);
      if ("12" === this.getSubstitutionType(m2, v2)) for (var y2 = 0; y2 < r2.length; y2++) {
        var b2 = x2(e10.get(y2));
        b2 && f2.push(b2);
      }
    }
    return f2;
  }
  function nx(e10, t10) {
    var n3, r2 = np(e10.current, t10.coverage);
    if (-1 === r2) return null;
    for (var i2 = t10.ligatureSets[r2], o2 = 0; o2 < i2.length; o2++) {
      n3 = i2[o2];
      for (var s2 = 0; s2 < n3.components.length && e10.lookahead[s2] === n3.components[s2]; s2++) if (s2 === n3.components.length - 1) return n3;
    }
    return null;
  }
  function ny(e10, t10) {
    var n3 = np(e10, t10.coverage);
    return -1 === n3 ? null : t10.sequences[n3];
  }
  tC.prototype.exec = function(e10, t10) {
    if ("number" != typeof t10) throw Error("Point size is not a number!");
    if (!(this._errorState > 2)) {
      var n3 = this.font, r2 = this._prepState;
      if (!r2 || r2.ppem !== t10) {
        var i2 = this._fpgmState;
        if (!i2) {
          tN.prototype = tU, (i2 = this._fpgmState = new tN("fpgm", n3.tables.fpgm)).funcs = [], i2.font = n3, exports.DEBUG && (console.log("---EXEC FPGM---"), i2.step = -1);
          try {
            s(i2);
          } catch (e11) {
            console.log("Hinting error in FPGM:" + e11), this._errorState = 3;
            return;
          }
        }
        tN.prototype = i2, (r2 = this._prepState = new tN("prep", n3.tables.prep)).ppem = t10;
        var o2 = n3.tables.cvt;
        if (o2) for (var l2 = r2.cvt = Array(o2.length), c2 = t10 / n3.unitsPerEm, u2 = 0; u2 < o2.length; u2++) l2[u2] = o2[u2] * c2;
        else r2.cvt = [];
        exports.DEBUG && (console.log("---EXEC PREP---"), r2.step = -1);
        try {
          s(r2);
        } catch (e11) {
          this._errorState < 2 && console.log("Hinting error in PREP:" + e11), this._errorState = 2;
        }
      }
      if (!(this._errorState > 1)) try {
        return a(e10, r2);
      } catch (e11) {
        this._errorState < 1 && (console.log("Hinting error:" + e11), console.log("Note: further hinting errors are silenced")), this._errorState = 1;
        return;
      }
    }
  }, a = function(e10, t10) {
    var n3, r2, i2, o2 = t10.ppem / t10.font.unitsPerEm, a2 = e10.components;
    if (tN.prototype = t10, a2) {
      var c2 = t10.font;
      r2 = [], n3 = [];
      for (var u2 = 0; u2 < a2.length; u2++) {
        var d2 = a2[u2], f2 = c2.glyphs.get(d2.glyphIndex);
        i2 = new tN("glyf", f2.instructions), exports.DEBUG && (console.log("---EXEC COMP " + u2 + "---"), i2.step = -1), l(f2, i2, o2, o2);
        for (var p2 = Math.round(d2.dx * o2), h2 = Math.round(d2.dy * o2), m2 = i2.gZone, g2 = i2.contours, v2 = 0; v2 < m2.length; v2++) {
          var x2 = m2[v2];
          x2.xTouched = x2.yTouched = false, x2.xo = x2.x = x2.x + p2, x2.yo = x2.y = x2.y + h2;
        }
        var y2 = r2.length;
        r2.push.apply(r2, m2);
        for (var b2 = 0; b2 < g2.length; b2++) n3.push(g2[b2] + y2);
      }
      e10.instructions && !i2.inhibitGridFit && ((i2 = new tN("glyf", e10.instructions)).gZone = i2.z0 = i2.z1 = i2.z2 = r2, i2.contours = n3, r2.push(new tL(0, 0), new tL(Math.round(e10.advanceWidth * o2), 0)), exports.DEBUG && (console.log("---EXEC COMPOSITE---"), i2.step = -1), s(i2), r2.length -= 2);
    } else i2 = new tN("glyf", e10.instructions), exports.DEBUG && (console.log("---EXEC GLYPH---"), i2.step = -1), l(e10, i2, o2, o2), r2 = i2.gZone;
    return r2;
  }, l = function(e10, t10, n3, r2) {
    for (var i2, o2, a2, l2 = e10.points || [], c2 = l2.length, u2 = t10.gZone = t10.z0 = t10.z1 = t10.z2 = [], d2 = t10.contours = [], f2 = 0; f2 < c2; f2++) i2 = l2[f2], u2[f2] = new tL(i2.x * n3, i2.y * r2, i2.lastPointOfContour, i2.onCurve);
    for (var p2 = 0; p2 < c2; p2++) i2 = u2[p2], o2 || (o2 = i2, d2.push(p2)), i2.lastPointOfContour ? (i2.nextPointOnContour = o2, o2.prevPointOnContour = i2, o2 = void 0) : (a2 = u2[p2 + 1], i2.nextPointOnContour = a2, a2.prevPointOnContour = i2);
    if (!t10.inhibitGridFit) {
      if (exports.DEBUG) {
        console.log("PROCESSING GLYPH", t10.stack);
        for (var h2 = 0; h2 < c2; h2++) console.log(h2, u2[h2].x, u2[h2].y);
      }
      if (u2.push(new tL(0, 0), new tL(Math.round(e10.advanceWidth * n3), 0)), s(t10), u2.length -= 2, exports.DEBUG) {
        console.log("FINISHED GLYPH", t10.stack);
        for (var m2 = 0; m2 < c2; m2++) console.log(m2, u2[m2].x, u2[m2].y);
      }
    }
  }, s = function(e10) {
    var t10, n3 = e10.prog;
    if (n3) {
      var r2 = n3.length;
      for (e10.ip = 0; e10.ip < r2; e10.ip++) {
        if (exports.DEBUG && e10.step++, !(t10 = o[n3[e10.ip]])) throw Error("unknown instruction: 0x" + Number(n3[e10.ip]).toString(16));
        t10(e10);
      }
    }
  }, o = [tG.bind(void 0, tR), tG.bind(void 0, t_), tX.bind(void 0, tR), tX.bind(void 0, t_), tH.bind(void 0, tR), tH.bind(void 0, t_), tW.bind(void 0, 0), tW.bind(void 0, 1), tq.bind(void 0, 0), tq.bind(void 0, 1), function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "SPVFS[]", n3, r2), e10.pv = e10.dpv = tP(r2, n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "SPVFS[]", n3, r2), e10.fv = tP(r2, n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = e10.pv;
    exports.DEBUG && console.log(e10.step, "GPV[]"), t10.push(16384 * n3.x), t10.push(16384 * n3.y);
  }, function(e10) {
    var t10 = e10.stack, n3 = e10.fv;
    exports.DEBUG && console.log(e10.step, "GFV[]"), t10.push(16384 * n3.x), t10.push(16384 * n3.y);
  }, function(e10) {
    e10.fv = e10.pv, exports.DEBUG && console.log(e10.step, "SFVTPV[]");
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop(), i2 = t10.pop(), o2 = t10.pop(), s2 = t10.pop(), a2 = e10.z0, l2 = e10.z1, c2 = a2[n3], u2 = a2[r2], d2 = l2[i2], f2 = l2[o2], p2 = e10.z2[s2];
    exports.DEBUG && console.log("ISECT[], ", n3, r2, i2, o2, s2);
    var h2 = c2.x, m2 = c2.y, g2 = u2.x, v2 = u2.y, x2 = d2.x, y2 = d2.y, b2 = f2.x, k2 = f2.y, j2 = (h2 - g2) * (y2 - k2) - (m2 - v2) * (x2 - b2), S2 = h2 * v2 - m2 * g2, C2 = x2 * k2 - y2 * b2;
    p2.x = (S2 * (x2 - b2) - C2 * (h2 - g2)) / j2, p2.y = (S2 * (y2 - k2) - C2 * (m2 - v2)) / j2;
  }, function(e10) {
    e10.rp0 = e10.stack.pop(), exports.DEBUG && console.log(e10.step, "SRP0[]", e10.rp0);
  }, function(e10) {
    e10.rp1 = e10.stack.pop(), exports.DEBUG && console.log(e10.step, "SRP1[]", e10.rp1);
  }, function(e10) {
    e10.rp2 = e10.stack.pop(), exports.DEBUG && console.log(e10.step, "SRP2[]", e10.rp2);
  }, function(e10) {
    var t10 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "SZP0[]", t10), e10.zp0 = t10, t10) {
      case 0:
        e10.tZone || tB(e10), e10.z0 = e10.tZone;
        break;
      case 1:
        e10.z0 = e10.gZone;
        break;
      default:
        throw Error("Invalid zone pointer");
    }
  }, function(e10) {
    var t10 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "SZP1[]", t10), e10.zp1 = t10, t10) {
      case 0:
        e10.tZone || tB(e10), e10.z1 = e10.tZone;
        break;
      case 1:
        e10.z1 = e10.gZone;
        break;
      default:
        throw Error("Invalid zone pointer");
    }
  }, function(e10) {
    var t10 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "SZP2[]", t10), e10.zp2 = t10, t10) {
      case 0:
        e10.tZone || tB(e10), e10.z2 = e10.tZone;
        break;
      case 1:
        e10.z2 = e10.gZone;
        break;
      default:
        throw Error("Invalid zone pointer");
    }
  }, function(e10) {
    var t10 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "SZPS[]", t10), e10.zp0 = e10.zp1 = e10.zp2 = t10, t10) {
      case 0:
        e10.tZone || tB(e10), e10.z0 = e10.z1 = e10.z2 = e10.tZone;
        break;
      case 1:
        e10.z0 = e10.z1 = e10.z2 = e10.gZone;
        break;
      default:
        throw Error("Invalid zone pointer");
    }
  }, function(e10) {
    e10.loop = e10.stack.pop(), exports.DEBUG && console.log(e10.step, "SLOOP[]", e10.loop);
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "RTG[]"), e10.round = tE;
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "RTHG[]"), e10.round = tT;
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SMD[]", t10), e10.minDis = t10 / 64;
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "ELSE[]"), tz(e10, false);
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "JMPR[]", t10), e10.ip += t10 - 1;
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SCVTCI[]", t10), e10.cvCutIn = t10 / 64;
  }, void 0, void 0, function(e10) {
    var t10 = e10.stack;
    exports.DEBUG && console.log(e10.step, "DUP[]"), t10.push(t10[t10.length - 1]);
  }, tV, function(e10) {
    exports.DEBUG && console.log(e10.step, "CLEAR[]"), e10.stack.length = 0;
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "SWAP[]"), t10.push(n3), t10.push(r2);
  }, function(e10) {
    var t10 = e10.stack;
    exports.DEBUG && console.log(e10.step, "DEPTH[]"), t10.push(t10.length);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "CINDEX[]", n3), t10.push(t10[t10.length - n3]);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "MINDEX[]", n3), t10.push(t10.splice(t10.length - n3, 1)[0]);
  }, void 0, void 0, void 0, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "LOOPCALL[]", n3, r2);
    var i2 = e10.ip, o2 = e10.prog;
    e10.prog = e10.funcs[n3];
    for (var a2 = 0; a2 < r2; a2++) s(e10), exports.DEBUG && console.log(++e10.step, a2 + 1 < r2 ? "next loopcall" : "done loopcall", a2);
    e10.ip = i2, e10.prog = o2;
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "CALL[]", t10);
    var n3 = e10.ip, r2 = e10.prog;
    e10.prog = e10.funcs[t10], s(e10), e10.ip = n3, e10.prog = r2, exports.DEBUG && console.log(++e10.step, "returning from", t10);
  }, function(e10) {
    if ("fpgm" !== e10.env) throw Error("FDEF not allowed here");
    var t10 = e10.stack, n3 = e10.prog, r2 = e10.ip, i2 = t10.pop(), o2 = r2;
    for (exports.DEBUG && console.log(e10.step, "FDEF[]", i2); 45 !== n3[++r2]; ) ;
    e10.ip = r2, e10.funcs[i2] = n3.slice(o2 + 1, r2);
  }, void 0, t$.bind(void 0, 0), t$.bind(void 0, 1), tY.bind(void 0, tR), tY.bind(void 0, t_), tK.bind(void 0, 0), tK.bind(void 0, 1), tZ.bind(void 0, 0), tZ.bind(void 0, 1), tQ.bind(void 0, 0), tQ.bind(void 0, 1), function(e10) {
    for (var t10 = e10.stack, n3 = e10.loop, r2 = e10.fv, i2 = t10.pop() / 64, o2 = e10.z2; n3--; ) {
      var s2 = t10.pop(), a2 = o2[s2];
      exports.DEBUG && console.log(e10.step, (e10.loop > 1 ? "loop " + (e10.loop - n3) + ": " : "") + "SHPIX[]", s2, i2), r2.setRelative(a2, a2, i2), r2.touch(a2);
    }
    e10.loop = 1;
  }, function(e10) {
    for (var t10 = e10.stack, n3 = e10.rp1, r2 = e10.rp2, i2 = e10.loop, o2 = e10.z0[n3], s2 = e10.z1[r2], a2 = e10.fv, l2 = e10.dpv, c2 = e10.z2; i2--; ) {
      var u2 = t10.pop(), d2 = c2[u2];
      exports.DEBUG && console.log(e10.step, (e10.loop > 1 ? "loop " + (e10.loop - i2) + ": " : "") + "IP[]", u2, n3, "<->", r2), a2.interpolate(d2, o2, s2, l2), a2.touch(d2);
    }
    e10.loop = 1;
  }, tJ.bind(void 0, 0), tJ.bind(void 0, 1), function(e10) {
    for (var t10 = e10.stack, n3 = e10.rp0, r2 = e10.z0[n3], i2 = e10.loop, o2 = e10.fv, s2 = e10.pv, a2 = e10.z1; i2--; ) {
      var l2 = t10.pop(), c2 = a2[l2];
      exports.DEBUG && console.log(e10.step, (e10.loop > 1 ? "loop " + (e10.loop - i2) + ": " : "") + "ALIGNRP[]", l2), o2.setRelative(c2, r2, 0, s2), o2.touch(c2);
    }
    e10.loop = 1;
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "RTDG[]"), e10.round = tO;
  }, t0.bind(void 0, 0), t0.bind(void 0, 1), function(e10) {
    var t10 = e10.prog, n3 = e10.ip, r2 = e10.stack, i2 = t10[++n3];
    exports.DEBUG && console.log(e10.step, "NPUSHB[]", i2);
    for (var o2 = 0; o2 < i2; o2++) r2.push(t10[++n3]);
    e10.ip = n3;
  }, function(e10) {
    var t10 = e10.ip, n3 = e10.prog, r2 = e10.stack, i2 = n3[++t10];
    exports.DEBUG && console.log(e10.step, "NPUSHW[]", i2);
    for (var o2 = 0; o2 < i2; o2++) {
      var s2 = n3[++t10] << 8 | n3[++t10];
      32768 & s2 && (s2 = -((65535 ^ s2) + 1)), r2.push(s2);
    }
    e10.ip = t10;
  }, function(e10) {
    var t10 = e10.stack, n3 = e10.store;
    n3 || (n3 = e10.store = []);
    var r2 = t10.pop(), i2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "WS", r2, i2), n3[i2] = r2;
  }, function(e10) {
    var t10 = e10.stack, n3 = e10.store, r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "RS", r2);
    var i2 = n3 && n3[r2] || 0;
    t10.push(i2);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "WCVTP", n3, r2), e10.cvt[r2] = n3 / 64;
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "RCVT", n3), t10.push(64 * e10.cvt[n3]);
  }, t1.bind(void 0, 0), t1.bind(void 0, 1), void 0, t2.bind(void 0, 0), t2.bind(void 0, 1), function(e10) {
    exports.DEBUG && console.log(e10.step, "MPPEM[]"), e10.stack.push(e10.ppem);
  }, void 0, function(e10) {
    exports.DEBUG && console.log(e10.step, "FLIPON[]"), e10.autoFlip = true;
  }, void 0, void 0, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "LT[]", n3, r2), t10.push(+(r2 < n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "LTEQ[]", n3, r2), t10.push(+(r2 <= n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "GT[]", n3, r2), t10.push(+(r2 > n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "GTEQ[]", n3, r2), t10.push(+(r2 >= n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "EQ[]", n3, r2), t10.push(+(n3 === r2));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "NEQ[]", n3, r2), t10.push(+(n3 !== r2));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "ODD[]", n3), t10.push(Math.trunc(n3) % 2 ? 1 : 0);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "EVEN[]", n3), t10.push(Math.trunc(n3) % 2 ? 0 : 1);
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "IF[]", t10), !t10 && (tz(e10, true), exports.DEBUG && console.log(e10.step, "EIF[]"));
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "EIF[]");
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "AND[]", n3, r2), t10.push(n3 && r2 ? 1 : 0);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "OR[]", n3, r2), t10.push(n3 || r2 ? 1 : 0);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "NOT[]", n3), t10.push(+!n3);
  }, t4.bind(void 0, 1), function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SDB[]", t10), e10.deltaBase = t10;
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SDS[]", t10), e10.deltaShift = Math.pow(0.5, t10);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "ADD[]", n3, r2), t10.push(r2 + n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "SUB[]", n3, r2), t10.push(r2 - n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "DIV[]", n3, r2), t10.push(64 * r2 / n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "MUL[]", n3, r2), t10.push(r2 * n3 / 64);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "ABS[]", n3), t10.push(Math.abs(n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "NEG[]", n3), t10.push(-n3);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "FLOOR[]", n3), t10.push(64 * Math.floor(n3 / 64));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop();
    exports.DEBUG && console.log(e10.step, "CEILING[]", n3), t10.push(64 * Math.ceil(n3 / 64));
  }, t5.bind(void 0, 0), t5.bind(void 0, 1), t5.bind(void 0, 2), t5.bind(void 0, 3), void 0, void 0, void 0, void 0, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "WCVTF[]", n3, r2), e10.cvt[r2] = n3 * e10.ppem / e10.font.unitsPerEm;
  }, t4.bind(void 0, 2), t4.bind(void 0, 3), t3.bind(void 0, 1), t3.bind(void 0, 2), t3.bind(void 0, 3), function(e10) {
    var t10, n3 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "SROUND[]", n3), e10.round = tD, 192 & n3) {
      case 0:
        t10 = 0.5;
        break;
      case 64:
        t10 = 1;
        break;
      case 128:
        t10 = 2;
        break;
      default:
        throw Error("invalid SROUND value");
    }
    switch (e10.srPeriod = t10, 48 & n3) {
      case 0:
        e10.srPhase = 0;
        break;
      case 16:
        e10.srPhase = 0.25 * t10;
        break;
      case 32:
        e10.srPhase = 0.5 * t10;
        break;
      case 48:
        e10.srPhase = 0.75 * t10;
        break;
      default:
        throw Error("invalid SROUND value");
    }
    0 == (n3 &= 15) ? e10.srThreshold = 0 : e10.srThreshold = (n3 / 8 - 0.5) * t10;
  }, function(e10) {
    var t10, n3 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "S45ROUND[]", n3), e10.round = tD, 192 & n3) {
      case 0:
        t10 = Math.sqrt(2) / 2;
        break;
      case 64:
        t10 = Math.sqrt(2);
        break;
      case 128:
        t10 = 2 * Math.sqrt(2);
        break;
      default:
        throw Error("invalid S45ROUND value");
    }
    switch (e10.srPeriod = t10, 48 & n3) {
      case 0:
        e10.srPhase = 0;
        break;
      case 16:
        e10.srPhase = 0.25 * t10;
        break;
      case 32:
        e10.srPhase = 0.5 * t10;
        break;
      case 48:
        e10.srPhase = 0.75 * t10;
        break;
      default:
        throw Error("invalid S45ROUND value");
    }
    0 == (n3 &= 15) ? e10.srThreshold = 0 : e10.srThreshold = (n3 / 8 - 0.5) * t10;
  }, void 0, void 0, function(e10) {
    exports.DEBUG && console.log(e10.step, "ROFF[]"), e10.round = tw;
  }, void 0, function(e10) {
    exports.DEBUG && console.log(e10.step, "RUTG[]"), e10.round = tI;
  }, function(e10) {
    exports.DEBUG && console.log(e10.step, "RDTG[]"), e10.round = tA;
  }, tV, tV, void 0, void 0, void 0, void 0, void 0, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SCANCTRL[]", t10);
  }, t6.bind(void 0, 0), t6.bind(void 0, 1), function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = 0;
    exports.DEBUG && console.log(e10.step, "GETINFO[]", n3), 1 & n3 && (r2 = 35), 32 & n3 && (r2 |= 4096), t10.push(r2);
  }, void 0, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop(), i2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "ROLL[]"), t10.push(r2), t10.push(n3), t10.push(i2);
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "MAX[]", n3, r2), t10.push(Math.max(r2, n3));
  }, function(e10) {
    var t10 = e10.stack, n3 = t10.pop(), r2 = t10.pop();
    exports.DEBUG && console.log(e10.step, "MIN[]", n3, r2), t10.push(Math.min(r2, n3));
  }, function(e10) {
    var t10 = e10.stack.pop();
    exports.DEBUG && console.log(e10.step, "SCANTYPE[]", t10);
  }, function(e10) {
    var t10 = e10.stack.pop(), n3 = e10.stack.pop();
    switch (exports.DEBUG && console.log(e10.step, "INSTCTRL[]", t10, n3), t10) {
      case 1:
        e10.inhibitGridFit = !!n3;
        return;
      case 2:
        e10.ignoreCvt = !!n3;
        return;
      default:
        throw Error("invalid INSTCTRL[] selector");
    }
  }, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, t8.bind(void 0, 1), t8.bind(void 0, 2), t8.bind(void 0, 3), t8.bind(void 0, 4), t8.bind(void 0, 5), t8.bind(void 0, 6), t8.bind(void 0, 7), t8.bind(void 0, 8), t7.bind(void 0, 1), t7.bind(void 0, 2), t7.bind(void 0, 3), t7.bind(void 0, 4), t7.bind(void 0, 5), t7.bind(void 0, 6), t7.bind(void 0, 7), t7.bind(void 0, 8), t9.bind(void 0, 0, 0, 0, 0, 0), t9.bind(void 0, 0, 0, 0, 0, 1), t9.bind(void 0, 0, 0, 0, 0, 2), t9.bind(void 0, 0, 0, 0, 0, 3), t9.bind(void 0, 0, 0, 0, 1, 0), t9.bind(void 0, 0, 0, 0, 1, 1), t9.bind(void 0, 0, 0, 0, 1, 2), t9.bind(void 0, 0, 0, 0, 1, 3), t9.bind(void 0, 0, 0, 1, 0, 0), t9.bind(void 0, 0, 0, 1, 0, 1), t9.bind(void 0, 0, 0, 1, 0, 2), t9.bind(void 0, 0, 0, 1, 0, 3), t9.bind(void 0, 0, 0, 1, 1, 0), t9.bind(void 0, 0, 0, 1, 1, 1), t9.bind(void 0, 0, 0, 1, 1, 2), t9.bind(void 0, 0, 0, 1, 1, 3), t9.bind(void 0, 0, 1, 0, 0, 0), t9.bind(void 0, 0, 1, 0, 0, 1), t9.bind(void 0, 0, 1, 0, 0, 2), t9.bind(void 0, 0, 1, 0, 0, 3), t9.bind(void 0, 0, 1, 0, 1, 0), t9.bind(void 0, 0, 1, 0, 1, 1), t9.bind(void 0, 0, 1, 0, 1, 2), t9.bind(void 0, 0, 1, 0, 1, 3), t9.bind(void 0, 0, 1, 1, 0, 0), t9.bind(void 0, 0, 1, 1, 0, 1), t9.bind(void 0, 0, 1, 1, 0, 2), t9.bind(void 0, 0, 1, 1, 0, 3), t9.bind(void 0, 0, 1, 1, 1, 0), t9.bind(void 0, 0, 1, 1, 1, 1), t9.bind(void 0, 0, 1, 1, 1, 2), t9.bind(void 0, 0, 1, 1, 1, 3), t9.bind(void 0, 1, 0, 0, 0, 0), t9.bind(void 0, 1, 0, 0, 0, 1), t9.bind(void 0, 1, 0, 0, 0, 2), t9.bind(void 0, 1, 0, 0, 0, 3), t9.bind(void 0, 1, 0, 0, 1, 0), t9.bind(void 0, 1, 0, 0, 1, 1), t9.bind(void 0, 1, 0, 0, 1, 2), t9.bind(void 0, 1, 0, 0, 1, 3), t9.bind(void 0, 1, 0, 1, 0, 0), t9.bind(void 0, 1, 0, 1, 0, 1), t9.bind(void 0, 1, 0, 1, 0, 2), t9.bind(void 0, 1, 0, 1, 0, 3), t9.bind(void 0, 1, 0, 1, 1, 0), t9.bind(void 0, 1, 0, 1, 1, 1), t9.bind(void 0, 1, 0, 1, 1, 2), t9.bind(void 0, 1, 0, 1, 1, 3), t9.bind(void 0, 1, 1, 0, 0, 0), t9.bind(void 0, 1, 1, 0, 0, 1), t9.bind(void 0, 1, 1, 0, 0, 2), t9.bind(void 0, 1, 1, 0, 0, 3), t9.bind(void 0, 1, 1, 0, 1, 0), t9.bind(void 0, 1, 1, 0, 1, 1), t9.bind(void 0, 1, 1, 0, 1, 2), t9.bind(void 0, 1, 1, 0, 1, 3), t9.bind(void 0, 1, 1, 1, 0, 0), t9.bind(void 0, 1, 1, 1, 0, 1), t9.bind(void 0, 1, 1, 1, 0, 2), t9.bind(void 0, 1, 1, 1, 0, 3), t9.bind(void 0, 1, 1, 1, 1, 0), t9.bind(void 0, 1, 1, 1, 1, 1), t9.bind(void 0, 1, 1, 1, 1, 2), t9.bind(void 0, 1, 1, 1, 1, 3)], ne.prototype.setState = function(e10, t10) {
    return this.state[e10] = t10, this.activeState = { key: e10, value: this.state[e10] }, this.activeState;
  }, ne.prototype.getState = function(e10) {
    return this.state[e10] || null;
  }, ns.prototype.inboundIndex = function(e10) {
    return e10 >= 0 && e10 < this.tokens.length;
  }, ns.prototype.composeRUD = function(e10) {
    var t10 = this, n3 = e10.map(function(e11) {
      return t10[e11[0]].apply(t10, e11.slice(1).concat(true));
    }), r2 = function(e11) {
      return "object" == typeof e11 && e11.hasOwnProperty("FAIL");
    };
    if (n3.every(r2)) return { FAIL: "composeRUD: one or more operations hasn't completed successfully", report: n3.filter(r2) };
    this.dispatch("composeRUD", [n3.filter(function(e11) {
      return !r2(e11);
    })]);
  }, ns.prototype.replaceRange = function(e10, t10, n3, r2) {
    t10 = null !== t10 ? t10 : this.tokens.length;
    var i2 = n3.every(function(e11) {
      return e11 instanceof ne;
    });
    if (!(!isNaN(e10) && this.inboundIndex(e10)) || !i2) return { FAIL: "replaceRange: invalid tokens or startIndex." };
    var o2 = this.tokens.splice.apply(this.tokens, [e10, t10].concat(n3));
    return r2 || this.dispatch("replaceToken", [e10, t10, n3]), [o2, n3];
  }, ns.prototype.replaceToken = function(e10, t10, n3) {
    if (!(!isNaN(e10) && this.inboundIndex(e10)) || !(t10 instanceof ne)) return { FAIL: "replaceToken: invalid token or index." };
    var r2 = this.tokens.splice(e10, 1, t10);
    return n3 || this.dispatch("replaceToken", [e10, t10]), [r2[0], t10];
  }, ns.prototype.removeRange = function(e10, t10, n3) {
    t10 = isNaN(t10) ? this.tokens.length : t10;
    var r2 = this.tokens.splice(e10, t10);
    return n3 || this.dispatch("removeRange", [r2, e10, t10]), r2;
  }, ns.prototype.removeToken = function(e10, t10) {
    if (!(!isNaN(e10) && this.inboundIndex(e10))) return { FAIL: "removeToken: invalid token index." };
    var n3 = this.tokens.splice(e10, 1);
    return t10 || this.dispatch("removeToken", [n3, e10]), n3;
  }, ns.prototype.insertToken = function(e10, t10, n3) {
    return e10.every(function(e11) {
      return e11 instanceof ne;
    }) ? (this.tokens.splice.apply(this.tokens, [t10, 0].concat(e10)), n3 || this.dispatch("insertToken", [e10, t10]), e10) : { FAIL: "insertToken: invalid token(s)." };
  }, ns.prototype.registerModifier = function(e10, t10, n3) {
    this.events.newToken.subscribe(function(r2, i2) {
      var o2 = [r2, i2], s2 = null === t10 || true === t10.apply(this, o2), a2 = [r2, i2];
      if (s2) {
        var l2 = n3.apply(this, a2);
        r2.setState(e10, l2);
      }
    }), this.registeredModifiers.push(e10);
  }, ni.prototype.subscribe = function(e10) {
    return "function" == typeof e10 ? this.subscribers.push(e10) - 1 : { FAIL: "invalid '" + this.eventId + "' event handler" };
  }, ni.prototype.unsubscribe = function(e10) {
    this.subscribers.splice(e10, 1);
  }, nr.prototype.setCurrentIndex = function(e10) {
    this.index = e10, this.current = this.context[e10], this.backtrack = this.context.slice(0, e10), this.lookahead = this.context.slice(e10 + 1);
  }, nr.prototype.get = function(e10) {
    switch (true) {
      case 0 === e10:
        return this.current;
      case (e10 < 0 && Math.abs(e10) <= this.backtrack.length):
        return this.backtrack.slice(e10)[0];
      case (e10 > 0 && e10 <= this.lookahead.length):
        return this.lookahead[e10 - 1];
      default:
        return null;
    }
  }, ns.prototype.rangeToText = function(e10) {
    if (e10 instanceof nt) return this.getRangeTokens(e10).map(function(e11) {
      return e11.char;
    }).join("");
  }, ns.prototype.getText = function() {
    return this.tokens.map(function(e10) {
      return e10.char;
    }).join("");
  }, ns.prototype.getContext = function(e10) {
    return this.registeredContexts[e10] || null;
  }, ns.prototype.on = function(e10, t10) {
    var n3 = this.events[e10];
    return n3 ? n3.subscribe(t10) : null;
  }, ns.prototype.dispatch = function(e10, t10) {
    var n3 = this, r2 = this.events[e10];
    r2 instanceof ni && r2.subscribers.forEach(function(e11) {
      e11.apply(n3, t10 || []);
    });
  }, ns.prototype.registerContextChecker = function(e10, t10, n3) {
    if (this.getContext(e10)) return { FAIL: "context name '" + e10 + "' is already registered." };
    if ("function" != typeof t10) return { FAIL: "missing context start check." };
    if ("function" != typeof n3) return { FAIL: "missing context end check." };
    var r2 = new nn(e10, t10, n3);
    return this.registeredContexts[e10] = r2, this.contextCheckers.push(r2), r2;
  }, ns.prototype.getRangeTokens = function(e10) {
    var t10 = e10.startIndex + e10.endOffset;
    return [].concat(this.tokens.slice(e10.startIndex, t10));
  }, ns.prototype.getContextRanges = function(e10) {
    var t10 = this.getContext(e10);
    return t10 ? t10.ranges : { FAIL: "context checker '" + e10 + "' is not registered." };
  }, ns.prototype.resetContextsRanges = function() {
    var e10 = this.registeredContexts;
    for (var t10 in e10) e10.hasOwnProperty(t10) && (e10[t10].ranges = []);
  }, ns.prototype.updateContextsRanges = function() {
    this.resetContextsRanges();
    for (var e10 = this.tokens.map(function(e11) {
      return e11.char;
    }), t10 = 0; t10 < e10.length; t10++) {
      var n3 = new nr(e10, t10);
      this.runContextCheck(n3);
    }
    this.dispatch("updateContextsRanges", [this.registeredContexts]);
  }, ns.prototype.setEndOffset = function(e10, t10) {
    var n3 = new nt(this.getContext(t10).openRange.startIndex, e10, t10), r2 = this.getContext(t10).ranges;
    return n3.rangeId = t10 + "." + r2.length, r2.push(n3), this.getContext(t10).openRange = null, n3;
  }, ns.prototype.runContextCheck = function(e10) {
    var t10 = this, n3 = e10.index;
    this.contextCheckers.forEach(function(r2) {
      var i2 = r2.contextName, o2 = t10.getContext(i2).openRange;
      if (!o2 && r2.checkStart(e10) && (o2 = new nt(n3, null, i2), t10.getContext(i2).openRange = o2, t10.dispatch("contextStart", [i2, n3])), o2 && r2.checkEnd(e10)) {
        var s2 = n3 - o2.startIndex + 1, a2 = t10.setEndOffset(s2, i2);
        t10.dispatch("contextEnd", [i2, a2]);
      }
    });
  }, ns.prototype.tokenize = function(e10) {
    this.tokens = [], this.resetContextsRanges();
    var t10 = Array.from(e10);
    this.dispatch("start");
    for (var n3 = 0; n3 < t10.length; n3++) {
      var r2 = t10[n3], i2 = new nr(t10, n3);
      this.dispatch("next", [i2]), this.runContextCheck(i2);
      var o2 = new ne(r2);
      this.tokens.push(o2), this.dispatch("newToken", [o2, i2]);
    }
    return this.dispatch("end", [this.tokens]), this.tokens;
  }, nd.prototype.getDefaultScriptFeaturesIndexes = function() {
    for (var e10 = this.font.tables.gsub.scripts, t10 = 0; t10 < e10.length; t10++) {
      var n3 = e10[t10];
      if ("DFLT" === n3.tag) return n3.script.defaultLangSys.featureIndexes;
    }
    return [];
  }, nd.prototype.getScriptFeaturesIndexes = function(e10) {
    if (!this.font.tables.gsub) return [];
    if (!e10) return this.getDefaultScriptFeaturesIndexes();
    for (var t10 = this.font.tables.gsub.scripts, n3 = 0; n3 < t10.length; n3++) {
      var r2 = t10[n3];
      if (r2.tag === e10 && r2.script.defaultLangSys) return r2.script.defaultLangSys.featureIndexes;
      var i2 = r2.langSysRecords;
      if (i2) for (var o2 = 0; o2 < i2.length; o2++) {
        var s2 = i2[o2];
        if (s2.tag === e10) return s2.langSys.featureIndexes;
      }
    }
    return this.getDefaultScriptFeaturesIndexes();
  }, nd.prototype.mapTagsToFeatures = function(e10, t10) {
    for (var n3 = {}, r2 = 0; r2 < e10.length; r2++) {
      var i2 = e10[r2].tag, o2 = e10[r2].feature;
      n3[i2] = o2;
    }
    this.features[t10].tags = n3;
  }, nd.prototype.getScriptFeatures = function(e10) {
    var t10 = this.features[e10];
    if (this.features.hasOwnProperty(e10)) return t10;
    var n3 = this.getScriptFeaturesIndexes(e10);
    if (!n3) return null;
    var r2 = this.font.tables.gsub;
    return t10 = n3.map(function(e11) {
      return r2.features[e11];
    }), this.features[e10] = t10, this.mapTagsToFeatures(t10, e10), t10;
  }, nd.prototype.getSubstitutionType = function(e10, t10) {
    return e10.lookupType.toString() + t10.substFormat.toString();
  }, nd.prototype.getLookupMethod = function(e10, t10) {
    var n3 = this;
    switch (this.getSubstitutionType(e10, t10)) {
      case "11":
        return function(e11) {
          return nh.apply(n3, [e11, t10]);
        };
      case "12":
        return function(e11) {
          return nm.apply(n3, [e11, t10]);
        };
      case "63":
        return function(e11) {
          return nv.apply(n3, [e11, t10]);
        };
      case "41":
        return function(e11) {
          return nx.apply(n3, [e11, t10]);
        };
      case "21":
        return function(e11) {
          return ny.apply(n3, [e11, t10]);
        };
      default:
        throw Error("lookupType: " + e10.lookupType + " - substFormat: " + t10.substFormat + " is not yet supported");
    }
  }, nd.prototype.lookupFeature = function(e10) {
    var t10 = e10.contextParams, n3 = t10.index, r2 = this.getFeature({ tag: e10.tag, script: e10.script });
    if (!r2) return Error("font '" + this.font.names.fullName.en + "' doesn't support feature '" + e10.tag + "' for script '" + e10.script + "'.");
    for (var i2 = this.getFeatureLookups(r2), o2 = [].concat(t10.context), s2 = 0; s2 < i2.length; s2++) for (var a2 = i2[s2], l2 = this.getLookupSubtables(a2), c2 = 0; c2 < l2.length; c2++) {
      var u2 = l2[c2], d2 = this.getSubstitutionType(a2, u2), f2 = this.getLookupMethod(a2, u2), p2 = void 0;
      switch (d2) {
        case "11":
          (p2 = f2(t10.current)) && o2.splice(n3, 1, new nf({ id: 11, tag: e10.tag, substitution: p2 }));
          break;
        case "12":
          (p2 = f2(t10.current)) && o2.splice(n3, 1, new nf({ id: 12, tag: e10.tag, substitution: p2 }));
          break;
        case "63":
          Array.isArray(p2 = f2(t10)) && p2.length && o2.splice(n3, 1, new nf({ id: 63, tag: e10.tag, substitution: p2 }));
          break;
        case "41":
          (p2 = f2(t10)) && o2.splice(n3, 1, new nf({ id: 41, tag: e10.tag, substitution: p2 }));
          break;
        case "21":
          (p2 = f2(t10.current)) && o2.splice(n3, 1, new nf({ id: 21, tag: e10.tag, substitution: p2 }));
      }
      t10 = new nr(o2, n3), (!Array.isArray(p2) || p2.length) && (p2 = null);
    }
    return o2.length ? o2 : null;
  }, nd.prototype.supports = function(e10) {
    if (!e10.script) return false;
    this.getScriptFeatures(e10.script);
    var t10 = this.features.hasOwnProperty(e10.script);
    if (!e10.tag) return t10;
    var n3 = this.features[e10.script].some(function(t11) {
      return t11.tag === e10.tag;
    });
    return t10 && n3;
  }, nd.prototype.getLookupSubtables = function(e10) {
    return e10.subtables || null;
  }, nd.prototype.getLookupByIndex = function(e10) {
    return this.font.tables.gsub.lookups[e10] || null;
  }, nd.prototype.getFeatureLookups = function(e10) {
    return e10.lookupListIndexes.map(this.getLookupByIndex.bind(this));
  }, nd.prototype.getFeature = function(e10) {
    if (!this.font) return { FAIL: "No font was found" };
    this.features.hasOwnProperty(e10.script) || this.getScriptFeatures(e10.script);
    var t10 = this.features[e10.script];
    return t10 ? t10.tags[e10.tag] ? this.features[e10.script].tags[e10.tag] : null : { FAIL: "No feature for script " + e10.script };
  };
  var nb = { 11: function(e10, t10, n3) {
    t10[n3].setState(e10.tag, e10.substitution);
  }, 12: function(e10, t10, n3) {
    t10[n3].setState(e10.tag, e10.substitution);
  }, 63: function(e10, t10, n3) {
    e10.substitution.forEach(function(r2, i2) {
      t10[n3 + i2].setState(e10.tag, r2);
    });
  }, 41: function(e10, t10, n3) {
    var r2 = t10[n3];
    r2.setState(e10.tag, e10.substitution.ligGlyph);
    for (var i2 = e10.substitution.components.length, o2 = 0; o2 < i2; o2++) (r2 = t10[n3 + o2 + 1]).setState("deleted", true);
  } };
  function nk(e10, t10, n3) {
    e10 instanceof nf && nb[e10.id] && nb[e10.id](e10, t10, n3);
  }
  function nj(e10) {
    var t10 = this, n3 = "arab", r2 = this.featuresTags[n3], i2 = this.tokenizer.getRangeTokens(e10);
    if (1 !== i2.length) {
      var o2 = new nr(i2.map(function(e11) {
        return e11.getState("glyphIndex");
      }), 0), s2 = new nr(i2.map(function(e11) {
        return e11.char;
      }), 0);
      i2.forEach(function(e11, a2) {
        if (!nc(e11.char)) {
          o2.setCurrentIndex(a2), s2.setCurrentIndex(a2);
          var l2, c2 = 0;
          switch ((function(e12) {
            for (var t11 = [].concat(e12.backtrack), n4 = t11.length - 1; n4 >= 0; n4--) {
              var r3 = t11[n4], i3 = nl(r3), o3 = nc(r3);
              if (!i3 && !o3) return true;
              if (i3) break;
            }
            return false;
          })(s2) && (c2 |= 1), (function(e12) {
            if (nl(e12.current)) return false;
            for (var t11 = 0; t11 < e12.lookahead.length; t11++) if (!nc(e12.lookahead[t11])) return true;
            return false;
          })(s2) && (c2 |= 2), c2) {
            case 1:
              l2 = "fina";
              break;
            case 2:
              l2 = "init";
              break;
            case 3:
              l2 = "medi";
          }
          if (-1 !== r2.indexOf(l2)) {
            var u2 = t10.query.lookupFeature({ tag: l2, script: n3, contextParams: o2 });
            if (u2 instanceof Error) return console.info(u2.message);
            u2.forEach(function(e12, t11) {
              e12 instanceof nf && (nk(e12, i2, t11), o2.context[t11] = e12.substitution);
            });
          }
        }
      });
    }
  }
  function nS(e10, t10) {
    return new nr(e10.map(function(e11) {
      return e11.activeState.value;
    }), t10 || 0);
  }
  function nC(e10) {
    var t10 = this, n3 = this.tokenizer.getRangeTokens(e10), r2 = nS(n3);
    r2.context.forEach(function(e11, i2) {
      r2.setCurrentIndex(i2);
      var o2 = t10.query.lookupFeature({ tag: "rlig", script: "arab", contextParams: r2 });
      o2.length && (o2.forEach(function(e12) {
        return nk(e12, n3, i2);
      }), r2 = nS(n3));
    });
  }
  function nw(e10, t10) {
    return new nr(e10.map(function(e11) {
      return e11.activeState.value;
    }), t10 || 0);
  }
  function nE(e10) {
    var t10 = this, n3 = this.tokenizer.getRangeTokens(e10), r2 = nw(n3);
    r2.context.forEach(function(e11, i2) {
      r2.setCurrentIndex(i2);
      var o2 = t10.query.lookupFeature({ tag: "liga", script: "latn", contextParams: r2 });
      o2.length && (o2.forEach(function(e12) {
        return nk(e12, n3, i2);
      }), r2 = nw(n3));
    });
  }
  function nO(e10) {
    this.baseDir = e10 || "ltr", this.tokenizer = new ns(), this.featuresTags = {};
  }
  function nT(e10) {
    var t10 = this.contextChecks[e10 + "Check"];
    return this.tokenizer.registerContextChecker(e10, t10.startCheck, t10.endCheck);
  }
  function nI() {
    return nT.call(this, "latinWord"), nT.call(this, "arabicWord"), nT.call(this, "arabicSentence"), this.tokenizer.tokenize(this.text);
  }
  function nA() {
    var e10 = this;
    this.tokenizer.getContextRanges("arabicSentence").forEach(function(t10) {
      var n3 = e10.tokenizer.getRangeTokens(t10);
      e10.tokenizer.replaceRange(t10.startIndex, t10.endOffset, n3.reverse());
    });
  }
  function nD() {
    if (-1 === this.tokenizer.registeredModifiers.indexOf("glyphIndex")) throw Error("glyphIndex modifier is required to apply arabic presentation features.");
  }
  function n_() {
    var e10 = this;
    this.featuresTags.hasOwnProperty("arab") && (nD.call(this), this.tokenizer.getContextRanges("arabicWord").forEach(function(t10) {
      nj.call(e10, t10);
    }));
  }
  function nR() {
    var e10 = this, t10 = "arab";
    this.featuresTags.hasOwnProperty(t10) && -1 !== this.featuresTags[t10].indexOf("rlig") && (nD.call(this), this.tokenizer.getContextRanges("arabicWord").forEach(function(t11) {
      nC.call(e10, t11);
    }));
  }
  function nM() {
    var e10 = this, t10 = "latn";
    this.featuresTags.hasOwnProperty(t10) && -1 !== this.featuresTags[t10].indexOf("liga") && (nD.call(this), this.tokenizer.getContextRanges("latinWord").forEach(function(t11) {
      nE.call(e10, t11);
    }));
  }
  function nP(e10) {
    (e10 = e10 || {}).tables = e10.tables || {}, e10.empty || (tv(e10.familyName, "When creating a new Font object, familyName is required."), tv(e10.styleName, "When creating a new Font object, styleName is required."), tv(e10.unitsPerEm, "When creating a new Font object, unitsPerEm is required."), tv(e10.ascender, "When creating a new Font object, ascender is required."), tv(e10.descender <= 0, "When creating a new Font object, negative descender value is required."), this.names = { fontFamily: { en: e10.familyName || " " }, fontSubfamily: { en: e10.styleName || " " }, fullName: { en: e10.fullName || e10.familyName + " " + e10.styleName }, postScriptName: { en: e10.postScriptName || (e10.familyName + e10.styleName).replace(/\s/g, "") }, designer: { en: e10.designer || " " }, designerURL: { en: e10.designerURL || " " }, manufacturer: { en: e10.manufacturer || " " }, manufacturerURL: { en: e10.manufacturerURL || " " }, license: { en: e10.license || " " }, licenseURL: { en: e10.licenseURL || " " }, version: { en: e10.version || "Version 0.1" }, description: { en: e10.description || " " }, copyright: { en: e10.copyright || " " }, trademark: { en: e10.trademark || " " } }, this.unitsPerEm = e10.unitsPerEm || 1e3, this.ascender = e10.ascender, this.descender = e10.descender, this.createdTimestamp = e10.createdTimestamp, this.tables = Object.assign(e10.tables, { os2: Object.assign({ usWeightClass: e10.weightClass || this.usWeightClasses.MEDIUM, usWidthClass: e10.widthClass || this.usWidthClasses.MEDIUM, fsSelection: e10.fsSelection || this.fsSelectionValues.REGULAR }, e10.tables.os2) })), this.supported = true, this.glyphs = new ey(this, e10.glyphs || []), this.encoding = new ef(this), this.position = new th(this), this.substitution = new tm(this), this.tables = this.tables || {}, this._push = null, this._hmtxTableData = {}, Object.defineProperty(this, "hinting", { get: function() {
      return this._hinting ? this._hinting : "truetype" === this.outlinesFormat ? this._hinting = new tC(this) : void 0;
    } });
  }
  nO.prototype.setText = function(e10) {
    this.text = e10;
  }, nO.prototype.contextChecks = { latinWordCheck: { startCheck: function(e10) {
    var t10 = e10.current, n3 = e10.get(-1);
    return null === n3 && nu(t10) || !nu(n3) && nu(t10);
  }, endCheck: function(e10) {
    var t10 = e10.get(1);
    return null === t10 || !nu(t10);
  } }, arabicWordCheck: { startCheck: function(e10) {
    var t10 = e10.current, n3 = e10.get(-1);
    return null === n3 && na(t10) || !na(n3) && na(t10);
  }, endCheck: function(e10) {
    var t10 = e10.get(1);
    return null === t10 || !na(t10);
  } }, arabicSentenceCheck: { startCheck: function(e10) {
    var t10 = e10.current, n3 = e10.get(-1);
    return (na(t10) || nc(t10)) && !na(n3);
  }, endCheck: function(e10) {
    var t10 = e10.get(1);
    switch (true) {
      case null === t10:
        return true;
      case (!na(t10) && !nc(t10)):
        var n3 = /\s/.test(t10);
        if (!n3) return true;
        if (n3 && !e10.lookahead.some(function(e11) {
          return na(e11) || nc(e11);
        })) return true;
        break;
      default:
        return false;
    }
  } } }, nO.prototype.registerFeatures = function(e10, t10) {
    var n3 = this, r2 = t10.filter(function(t11) {
      return n3.query.supports({ script: e10, tag: t11 });
    });
    this.featuresTags.hasOwnProperty(e10) ? this.featuresTags[e10] = this.featuresTags[e10].concat(r2) : this.featuresTags[e10] = r2;
  }, nO.prototype.applyFeatures = function(e10, t10) {
    if (!e10) throw Error("No valid font was provided to apply features");
    this.query || (this.query = new nd(e10));
    for (var n3 = 0; n3 < t10.length; n3++) {
      var r2 = t10[n3];
      this.query.supports({ script: r2.script }) && this.registerFeatures(r2.script, r2.tags);
    }
  }, nO.prototype.registerModifier = function(e10, t10, n3) {
    this.tokenizer.registerModifier(e10, t10, n3);
  }, nO.prototype.checkContextReady = function(e10) {
    return !!this.tokenizer.getContext(e10);
  }, nO.prototype.applyFeaturesToContexts = function() {
    this.checkContextReady("arabicWord") && (n_.call(this), nR.call(this)), this.checkContextReady("latinWord") && nM.call(this), this.checkContextReady("arabicSentence") && nA.call(this);
  }, nO.prototype.processText = function(e10) {
    this.text && this.text === e10 || (this.setText(e10), nI.call(this), this.applyFeaturesToContexts());
  }, nO.prototype.getBidiText = function(e10) {
    return this.processText(e10), this.tokenizer.getText();
  }, nO.prototype.getTextGlyphs = function(e10) {
    this.processText(e10);
    for (var t10 = [], n3 = 0; n3 < this.tokenizer.tokens.length; n3++) {
      var r2 = this.tokenizer.tokens[n3];
      if (!r2.state.deleted) {
        var i2 = r2.activeState.value;
        t10.push(Array.isArray(i2) ? i2[0] : i2);
      }
    }
    return t10;
  }, nP.prototype.hasChar = function(e10) {
    return null !== this.encoding.charToGlyphIndex(e10);
  }, nP.prototype.charToGlyphIndex = function(e10) {
    return this.encoding.charToGlyphIndex(e10);
  }, nP.prototype.charToGlyph = function(e10) {
    var t10 = this.charToGlyphIndex(e10), n3 = this.glyphs.get(t10);
    return n3 || (n3 = this.glyphs.get(0)), n3;
  }, nP.prototype.updateFeatures = function(e10) {
    return this.defaultRenderOptions.features.map(function(t10) {
      return "latn" === t10.script ? { script: "latn", tags: t10.tags.filter(function(t11) {
        return e10[t11];
      }) } : t10;
    });
  }, nP.prototype.stringToGlyphs = function(e10, t10) {
    var n3 = this, r2 = new nO();
    r2.registerModifier("glyphIndex", null, function(e11) {
      return n3.charToGlyphIndex(e11.char);
    });
    var i2 = t10 ? this.updateFeatures(t10.features) : this.defaultRenderOptions.features;
    r2.applyFeatures(this, i2);
    for (var o2 = r2.getTextGlyphs(e10), s2 = o2.length, a2 = Array(s2), l2 = this.glyphs.get(0), c2 = 0; c2 < s2; c2 += 1) a2[c2] = this.glyphs.get(o2[c2]) || l2;
    return a2;
  }, nP.prototype.nameToGlyphIndex = function(e10) {
    return this.glyphNames.nameToGlyphIndex(e10);
  }, nP.prototype.nameToGlyph = function(e10) {
    var t10 = this.nameToGlyphIndex(e10), n3 = this.glyphs.get(t10);
    return n3 || (n3 = this.glyphs.get(0)), n3;
  }, nP.prototype.glyphIndexToName = function(e10) {
    return this.glyphNames.glyphIndexToName ? this.glyphNames.glyphIndexToName(e10) : "";
  }, nP.prototype.getKerningValue = function(e10, t10) {
    e10 = e10.index || e10, t10 = t10.index || t10;
    var n3 = this.position.defaultKerningTables;
    return n3 ? this.position.getKerningValue(n3, e10, t10) : this.kerningPairs[e10 + "," + t10] || 0;
  }, nP.prototype.defaultRenderOptions = { kerning: true, features: [{ script: "arab", tags: ["init", "medi", "fina", "rlig"] }, { script: "latn", tags: ["liga", "rlig"] }] }, nP.prototype.forEachGlyph = function(e10, t10, n3, r2, i2, o2) {
    t10 = void 0 !== t10 ? t10 : 0, n3 = void 0 !== n3 ? n3 : 0, r2 = void 0 !== r2 ? r2 : 72, i2 = Object.assign({}, this.defaultRenderOptions, i2);
    var s2, a2 = 1 / this.unitsPerEm * r2, l2 = this.stringToGlyphs(e10, i2);
    if (i2.kerning) {
      var c2 = i2.script || this.position.getDefaultScriptName();
      s2 = this.position.getKerningTables(c2, i2.language);
    }
    for (var u2 = 0; u2 < l2.length; u2 += 1) {
      var d2 = l2[u2];
      o2.call(this, d2, t10, n3, r2, i2), d2.advanceWidth && (t10 += d2.advanceWidth * a2), i2.kerning && u2 < l2.length - 1 && (t10 += (s2 ? this.position.getKerningValue(s2, d2.index, l2[u2 + 1].index) : this.getKerningValue(d2, l2[u2 + 1])) * a2), i2.letterSpacing ? t10 += i2.letterSpacing * r2 : i2.tracking && (t10 += i2.tracking / 1e3 * r2);
    }
    return t10;
  }, nP.prototype.getPath = function(e10, t10, n3, r2, i2) {
    var o2 = new D();
    return this.forEachGlyph(e10, t10, n3, r2, i2, function(e11, t11, n4, r3) {
      var s2 = e11.getPath(t11, n4, r3, i2, this);
      o2.extend(s2);
    }), o2;
  }, nP.prototype.getPaths = function(e10, t10, n3, r2, i2) {
    var o2 = [];
    return this.forEachGlyph(e10, t10, n3, r2, i2, function(e11, t11, n4, r3) {
      var s2 = e11.getPath(t11, n4, r3, i2, this);
      o2.push(s2);
    }), o2;
  }, nP.prototype.getAdvanceWidth = function(e10, t10, n3) {
    return this.forEachGlyph(e10, 0, 0, t10, n3, function() {
    });
  }, nP.prototype.draw = function(e10, t10, n3, r2, i2, o2) {
    this.getPath(t10, n3, r2, i2, o2).draw(e10);
  }, nP.prototype.drawPoints = function(e10, t10, n3, r2, i2, o2) {
    this.forEachGlyph(t10, n3, r2, i2, o2, function(t11, n4, r3, i3) {
      t11.drawPoints(e10, n4, r3, i3);
    });
  }, nP.prototype.drawMetrics = function(e10, t10, n3, r2, i2, o2) {
    this.forEachGlyph(t10, n3, r2, i2, o2, function(t11, n4, r3, i3) {
      t11.drawMetrics(e10, n4, r3, i3);
    });
  }, nP.prototype.getEnglishName = function(e10) {
    var t10 = this.names[e10];
    if (t10) return t10.en;
  }, nP.prototype.validate = function() {
    var e10 = this;
    function t10(e11, t11) {
    }
    function n3(n4) {
      var r2 = e10.getEnglishName(n4);
      t10(r2 && r2.trim().length > 0);
    }
    n3("fontFamily"), n3("weightName"), n3("manufacturer"), n3("copyright"), n3("version"), t10(this.unitsPerEm > 0);
  }, nP.prototype.toTables = function() {
    return tc(this);
  }, nP.prototype.toBuffer = function() {
    return console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead."), this.toArrayBuffer();
  }, nP.prototype.toArrayBuffer = function() {
    for (var e10 = this.toTables().encode(), t10 = new ArrayBuffer(e10.length), n3 = new Uint8Array(t10), r2 = 0; r2 < e10.length; r2++) n3[r2] = e10[r2];
    return t10;
  }, nP.prototype.download = function(e10) {
    var t10 = this.getEnglishName("fontFamily"), n3 = this.getEnglishName("fontSubfamily");
    e10 = e10 || t10.replace(/\s/g, "") + "-" + n3 + ".otf";
    var r2 = this.toArrayBuffer();
    if ("u" > typeof window) if (window.URL = window.URL || window.webkitURL, window.URL) {
      var i2 = new Blob([new DataView(r2)], { type: "font/opentype" }), o2 = document.createElement("a");
      o2.href = window.URL.createObjectURL(i2), o2.download = e10;
      var s2 = document.createEvent("MouseEvents");
      s2.initEvent("click", true, false), o2.dispatchEvent(s2);
    } else console.warn("Font file could not be downloaded. Try using a different browser.");
    else ({}).writeFileSync(e10, (function(e11) {
      for (var t11 = new u.Buffer(e11.byteLength), n4 = new Uint8Array(e11), r3 = 0; r3 < t11.length; ++r3) t11[r3] = n4[r3];
      return t11;
    })(r2));
  }, nP.prototype.fsSelectionValues = { ITALIC: 1, UNDERSCORE: 2, NEGATIVE: 4, OUTLINED: 8, STRIKEOUT: 16, BOLD: 32, REGULAR: 64, USER_TYPO_METRICS: 128, WWS: 256, OBLIQUE: 512 }, nP.prototype.usWidthClasses = { ULTRA_CONDENSED: 1, EXTRA_CONDENSED: 2, CONDENSED: 3, SEMI_CONDENSED: 4, MEDIUM: 5, SEMI_EXPANDED: 6, EXPANDED: 7, EXTRA_EXPANDED: 8, ULTRA_EXPANDED: 9 }, nP.prototype.usWeightClasses = { THIN: 100, EXTRA_LIGHT: 200, LIGHT: 300, NORMAL: 400, MEDIUM: 500, SEMI_BOLD: 600, BOLD: 700, EXTRA_BOLD: 800, BLACK: 900 };
  var nL = function(e10, t10, n3) {
    var r2 = new ee(e10, t10);
    _(65536 === r2.parseULong(), "Unsupported fvar table version.");
    var i2 = r2.parseOffset16();
    r2.skip("uShort", 1);
    for (var o2 = r2.parseUShort(), s2 = r2.parseUShort(), a2 = r2.parseUShort(), l2 = r2.parseUShort(), c2 = [], u2 = 0; u2 < o2; u2++) c2.push((function(e11, t11, n4) {
      var r3 = {}, i3 = new ee(e11, t11);
      return r3.tag = i3.parseTag(), r3.minValue = i3.parseFixed(), r3.defaultValue = i3.parseFixed(), r3.maxValue = i3.parseFixed(), i3.skip("uShort", 1), r3.name = n4[i3.parseUShort()] || {}, r3;
    })(e10, t10 + i2 + u2 * s2, n3));
    for (var d2 = [], f2 = t10 + i2 + o2 * s2, p2 = 0; p2 < a2; p2++) d2.push((function(e11, t11, n4, r3) {
      var i3 = {}, o3 = new ee(e11, t11);
      i3.name = r3[o3.parseUShort()] || {}, o3.skip("uShort", 1), i3.coordinates = {};
      for (var s3 = 0; s3 < n4.length; ++s3) i3.coordinates[n4[s3].tag] = o3.parseFixed();
      return i3;
    })(e10, f2 + p2 * l2, c2, n3));
    return { axes: c2, instances: d2 };
  }, nF = function() {
    return { coverage: this.parsePointer(ee.coverage), attachPoints: this.parseList(ee.pointer(ee.uShortList)) };
  }, nU = function() {
    var e10 = this.parseUShort();
    return (_(1 === e10 || 2 === e10 || 3 === e10, "Unsupported CaretValue table version."), 1 === e10) ? { coordinate: this.parseShort() } : 2 === e10 ? { pointindex: this.parseShort() } : 3 === e10 ? { coordinate: this.parseShort() } : void 0;
  }, nN = function() {
    return this.parseList(ee.pointer(nU));
  }, nB = function() {
    return { coverage: this.parsePointer(ee.coverage), ligGlyphs: this.parseList(ee.pointer(nN)) };
  }, nz = function() {
    return this.parseUShort(), this.parseList(ee.pointer(ee.coverage));
  }, nG = function(e10, t10) {
    var n3 = new ee(e10, t10 = t10 || 0), r2 = n3.parseVersion(1);
    _(1 === r2 || 1.2 === r2 || 1.3 === r2, "Unsupported GDEF table version.");
    var i2 = { version: r2, classDef: n3.parsePointer(ee.classDef), attachList: n3.parsePointer(nF), ligCaretList: n3.parsePointer(nB), markAttachClassDef: n3.parsePointer(ee.classDef) };
    return r2 >= 1.2 && (i2.markGlyphSets = n3.parsePointer(nz)), i2;
  }, nX = Array(10);
  nX[1] = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    return 1 === t10 ? { posFormat: 1, coverage: this.parsePointer(ee.coverage), value: this.parseValueRecord() } : 2 === t10 ? { posFormat: 2, coverage: this.parsePointer(ee.coverage), values: this.parseValueRecordList() } : void _(false, "0x" + e10.toString(16) + ": GPOS lookup type 1 format must be 1 or 2.");
  }, nX[2] = function() {
    var e10 = this.offset + this.relativeOffset, t10 = this.parseUShort();
    _(1 === t10 || 2 === t10, "0x" + e10.toString(16) + ": GPOS lookup type 2 format must be 1 or 2.");
    var n3 = this.parsePointer(ee.coverage), r2 = this.parseUShort(), i2 = this.parseUShort();
    if (1 === t10) return { posFormat: t10, coverage: n3, valueFormat1: r2, valueFormat2: i2, pairSets: this.parseList(ee.pointer(ee.list(function() {
      return { secondGlyph: this.parseUShort(), value1: this.parseValueRecord(r2), value2: this.parseValueRecord(i2) };
    }))) };
    if (2 === t10) {
      var o2 = this.parsePointer(ee.classDef), s2 = this.parsePointer(ee.classDef), a2 = this.parseUShort(), l2 = this.parseUShort();
      return { posFormat: t10, coverage: n3, valueFormat1: r2, valueFormat2: i2, classDef1: o2, classDef2: s2, class1Count: a2, class2Count: l2, classRecords: this.parseList(a2, ee.list(l2, function() {
        return { value1: this.parseValueRecord(r2), value2: this.parseValueRecord(i2) };
      })) };
    }
  }, nX[3] = function() {
    return { error: "GPOS Lookup 3 not supported" };
  }, nX[4] = function() {
    return { error: "GPOS Lookup 4 not supported" };
  }, nX[5] = function() {
    return { error: "GPOS Lookup 5 not supported" };
  }, nX[6] = function() {
    return { error: "GPOS Lookup 6 not supported" };
  }, nX[7] = function() {
    return { error: "GPOS Lookup 7 not supported" };
  }, nX[8] = function() {
    return { error: "GPOS Lookup 8 not supported" };
  }, nX[9] = function() {
    return { error: "GPOS Lookup 9 not supported" };
  };
  var nH = function(e10, t10) {
    var n3 = new ee(e10, t10 = t10 || 0), r2 = n3.parseVersion(1);
    return (_(1 === r2 || 1.1 === r2, "Unsupported GPOS table version " + r2), 1 === r2) ? { version: r2, scripts: n3.parseScriptList(), features: n3.parseFeatureList(), lookups: n3.parseLookupList(nX) } : { version: r2, scripts: n3.parseScriptList(), features: n3.parseFeatureList(), lookups: n3.parseLookupList(nX), variations: n3.parseFeatureVariationsList() };
  }, nW = function(e10, t10) {
    var n3 = new ee(e10, t10), r2 = n3.parseUShort();
    if (0 === r2) return (function(e11) {
      var t11 = {};
      e11.skip("uShort"), _(0 === e11.parseUShort(), "Unsupported kern sub-table version."), e11.skip("uShort", 2);
      var n4 = e11.parseUShort();
      e11.skip("uShort", 3);
      for (var r3 = 0; r3 < n4; r3 += 1) {
        var i2 = e11.parseUShort(), o2 = e11.parseUShort(), s2 = e11.parseShort();
        t11[i2 + "," + o2] = s2;
      }
      return t11;
    })(n3);
    if (1 === r2) return (function(e11) {
      var t11 = {};
      e11.skip("uShort"), e11.parseULong() > 1 && console.warn("Only the first kern subtable is supported."), e11.skip("uLong");
      var n4 = e11.parseUShort();
      if (e11.skip("uShort"), 0 == (255 & n4)) {
        var r3 = e11.parseUShort();
        e11.skip("uShort", 3);
        for (var i2 = 0; i2 < r3; i2 += 1) {
          var o2 = e11.parseUShort(), s2 = e11.parseUShort(), a2 = e11.parseShort();
          t11[o2 + "," + s2] = a2;
        }
      }
      return t11;
    })(n3);
    throw Error("Unsupported kern table version (" + r2 + ").");
  }, nq = function(e10, t10, n3, r2) {
    for (var i2 = new ee(e10, t10), o2 = r2 ? i2.parseUShort : i2.parseULong, s2 = [], a2 = 0; a2 < n3 + 1; a2 += 1) {
      var l2 = o2.call(i2);
      r2 && (l2 *= 2), s2.push(l2);
    }
    return s2;
  };
  function nV(e10, t10) {
    for (var n3 = [], r2 = 12, i2 = 0; i2 < t10; i2 += 1) {
      var o2 = en(e10, r2), s2 = Q(e10, r2 + 4), a2 = Q(e10, r2 + 8), l2 = Q(e10, r2 + 12);
      n3.push({ tag: o2, checksum: s2, offset: a2, length: l2, compression: false }), r2 += 16;
    }
    return n3;
  }
  function n$(e10, t10) {
    if ("WOFF" !== t10.compression) return { data: e10, offset: t10.offset };
    var n3 = new Uint8Array(e10.buffer, t10.offset + 2, t10.compressedLength - 2), r2 = new Uint8Array(t10.length);
    if (T(n3, r2), r2.byteLength !== t10.length) throw Error("Decompression error: " + t10.tag + " decompressed length doesn't match recorded length");
    return { data: new DataView(r2.buffer, 0), offset: 0 };
  }
  e.i(185340);
  var nY = e.i(976154);
  let nK = (e10, t10 = [], n3 = []) => {
    for (let r2 of t10) if (0 === n3.length) {
      if (-1 !== e10.toLowerCase().indexOf(r2.toLowerCase())) return true;
    } else for (let t11 of n3) if (-1 !== e10.toLowerCase().indexOf(r2.toLowerCase()) && -1 !== e10.toLowerCase().indexOf(t11.toLowerCase())) return true;
    return false;
  };
  class nZ extends Error {
  }
  let nQ = { 100: "Thin", 200: "ExtraLight", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" }, nJ = (e10, t10) => {
    var n3;
    return !(n3 = nQ[t10]) || "Regular" === n3 || e10.toLowerCase().endsWith(` ${n3.toLowerCase()}`) ? e10 : `${e10} ${n3}`;
  }, n0 = (e10, t10, n3, r2, i2) => {
    let o2 = "";
    if (i2) for (let i3 = 0; i3 + 1 < r2; i3 += 2) o2 += String.fromCharCode(e10.getUint16(t10 + n3 + i3));
    else for (let i3 = 0; i3 < r2; i3++) o2 += String.fromCharCode(e10.getUint8(t10 + n3 + i3));
    return o2;
  }, n1 = async (e10) => new Promise((t10, n3) => {
    let r2 = new FileReader();
    r2.onload = (e11) => {
      let r3 = e11.target?.result;
      try {
        let e12 = (function(e13, t11) {
          t11 = null == t11 ? {} : t11;
          var n5, r4, i3, o3, s3, a2, l2, c2, u2, d2, f2, p2, h2, m2, g2, v2 = new nP({ empty: true }), x2 = new DataView(e13, 0), y2 = [], b2 = en(x2, 0);
          if (b2 === String.fromCharCode(0, 1, 0, 0) || "true" === b2 || "typ1" === b2) v2.outlinesFormat = "truetype", i3 = Z(x2, 4), y2 = nV(x2, i3);
          else if ("OTTO" === b2) v2.outlinesFormat = "cff", i3 = Z(x2, 4), y2 = nV(x2, i3);
          else if ("wOFF" === b2) {
            var k2 = en(x2, 4);
            if (k2 === String.fromCharCode(0, 1, 0, 0)) v2.outlinesFormat = "truetype";
            else if ("OTTO" === k2) v2.outlinesFormat = "cff";
            else throw Error("Unsupported OpenType flavor " + b2);
            i3 = Z(x2, 12), y2 = (function(e14, t12) {
              for (var n6 = [], r5 = 44, i4 = 0; i4 < t12; i4 += 1) {
                var o4 = en(e14, r5), s4 = Q(e14, r5 + 4), a3 = Q(e14, r5 + 8), l3 = Q(e14, r5 + 12), c3 = void 0;
                c3 = a3 < l3 && "WOFF", n6.push({ tag: o4, offset: s4, compression: c3, compressedLength: a3, length: l3 }), r5 += 20;
              }
              return n6;
            })(x2, i3);
          } else throw Error("Unsupported OpenType signature " + b2);
          for (var j2 = 0; j2 < i3; j2 += 1) {
            var S2 = y2[j2], C2 = void 0;
            switch (S2.tag) {
              case "cmap":
                C2 = n$(x2, S2), v2.tables.cmap = es(C2.data, C2.offset), v2.encoding = new ep(v2.tables.cmap);
                break;
              case "cvt ":
                g2 = new ee((C2 = n$(x2, S2)).data, C2.offset), v2.tables.cvt = g2.parseShortList(S2.length / 2);
                break;
              case "fvar":
                s3 = S2;
                break;
              case "fpgm":
                g2 = new ee((C2 = n$(x2, S2)).data, C2.offset), v2.tables.fpgm = g2.parseByteList(S2.length);
                break;
              case "head":
                C2 = n$(x2, S2), v2.tables.head = eU(C2.data, C2.offset), v2.unitsPerEm = v2.tables.head.unitsPerEm, n5 = v2.tables.head.indexToLocFormat;
                break;
              case "hhea":
                C2 = n$(x2, S2), v2.tables.hhea = eB(C2.data, C2.offset), v2.ascender = v2.tables.hhea.ascender, v2.descender = v2.tables.hhea.descender, v2.numberOfHMetrics = v2.tables.hhea.numberOfHMetrics;
                break;
              case "hmtx":
                d2 = S2;
                break;
              case "ltag":
                r4 = eH((C2 = n$(x2, S2)).data, C2.offset);
                break;
              case "maxp":
                C2 = n$(x2, S2), v2.tables.maxp = eW(C2.data, C2.offset), v2.numGlyphs = v2.tables.maxp.numGlyphs;
                break;
              case "name":
                h2 = S2;
                break;
              case "OS/2":
                C2 = n$(x2, S2), v2.tables.os2 = e6(C2.data, C2.offset);
                break;
              case "post":
                C2 = n$(x2, S2), v2.tables.post = e7(C2.data, C2.offset), v2.glyphNames = new em(v2.tables.post);
                break;
              case "prep":
                g2 = new ee((C2 = n$(x2, S2)).data, C2.offset), v2.tables.prep = g2.parseByteList(S2.length);
                break;
              case "glyf":
                a2 = S2;
                break;
              case "loca":
                p2 = S2;
                break;
              case "CFF ":
                o3 = S2;
                break;
              case "kern":
                f2 = S2;
                break;
              case "GDEF":
                l2 = S2;
                break;
              case "GPOS":
                c2 = S2;
                break;
              case "GSUB":
                u2 = S2;
                break;
              case "meta":
                m2 = S2;
            }
          }
          var w2 = n$(x2, h2);
          if (v2.tables.name = e4(w2.data, w2.offset, r4), v2.names = v2.tables.name, a2 && p2) {
            var E2 = 0 === n5, O2 = n$(x2, p2), T2 = nq(O2.data, O2.offset, v2.numGlyphs, E2), I2 = n$(x2, a2);
            v2.glyphs = tS(I2.data, I2.offset, T2, v2, t11);
          } else if (o3) {
            var A2 = n$(x2, o3);
            eL(A2.data, A2.offset, v2, t11);
          } else throw Error("Font doesn't contain TrueType or CFF outlines.");
          var D2 = n$(x2, d2);
          if (ez(v2, D2.data, D2.offset, v2.numberOfHMetrics, v2.numGlyphs, v2.glyphs, t11), t11.lowMemory ? (function(e14) {
            e14._IndexToUnicodeMap = {};
            for (var t12 = e14.tables.cmap.glyphIndexMap, n6 = Object.keys(t12), r5 = 0; r5 < n6.length; r5 += 1) {
              var i4 = n6[r5], o4 = t12[i4];
              void 0 === e14._IndexToUnicodeMap[o4] ? e14._IndexToUnicodeMap[o4] = { unicodes: [parseInt(i4)] } : e14._IndexToUnicodeMap[o4].unicodes.push(parseInt(i4));
            }
          })(v2) : (function(e14) {
            for (var t12, n6 = e14.tables.cmap.glyphIndexMap, r5 = Object.keys(n6), i4 = 0; i4 < r5.length; i4 += 1) {
              var o4 = r5[i4], s4 = n6[o4];
              (t12 = e14.glyphs.get(s4)).addUnicode(parseInt(o4));
            }
            for (var a3 = 0; a3 < e14.glyphs.length; a3 += 1) t12 = e14.glyphs.get(a3), e14.cffEncoding ? e14.isCIDFont ? t12.name = "gid" + a3 : t12.name = e14.cffEncoding.charset[a3] : e14.glyphNames.names && (t12.name = e14.glyphNames.glyphIndexToName(a3));
          })(v2), f2) {
            var _2 = n$(x2, f2);
            v2.kerningPairs = nW(_2.data, _2.offset);
          } else v2.kerningPairs = {};
          if (l2) {
            var R2 = n$(x2, l2);
            v2.tables.gdef = nG(R2.data, R2.offset);
          }
          if (c2) {
            var M2 = n$(x2, c2);
            v2.tables.gpos = nH(M2.data, M2.offset), v2.position.init();
          }
          if (u2) {
            var P2 = n$(x2, u2);
            v2.tables.gsub = tn(P2.data, P2.offset);
          }
          if (s3) {
            var L2 = n$(x2, s3);
            v2.tables.fvar = nL(L2.data, L2.offset, v2.names);
          }
          if (m2) {
            var F2 = n$(x2, m2);
            v2.tables.meta = tr(F2.data, F2.offset), v2.metas = v2.tables.meta;
          }
          return v2;
        })(r3), n4 = Object.values(e12.tables?.name?.preferredSubfamily ?? e12.tables?.name?.fontSubfamily)?.[0] ?? "", i2 = Object.values(e12.tables?.name?.fullName)?.[0] ?? "", o2 = Object.values(e12.tables?.name?.preferredFamily ?? e12.tables?.name?.fontFamily)?.[0] ?? "";
        if (e12.tables.fvar) throw new nZ();
        let s2 = r3 instanceof ArrayBuffer ? ((e13) => {
          let t11 = { windowsFamilyName: null, macFamilyName: null };
          try {
            let n5 = new DataView(e13), r4 = n5.getUint16(4), i3 = -1;
            for (let e14 = 0; e14 < r4; e14++) {
              let t12 = 12 + 16 * e14, r5 = String.fromCharCode(n5.getUint8(t12), n5.getUint8(t12 + 1), n5.getUint8(t12 + 2), n5.getUint8(t12 + 3));
              if ("name" === r5) {
                i3 = n5.getUint32(t12 + 8);
                break;
              }
            }
            if (-1 === i3) return t11;
            let o3 = n5.getUint16(i3 + 2), s3 = i3 + n5.getUint16(i3 + 4), a2 = null, l2 = null;
            for (let e14 = 0; e14 < o3; e14++) {
              let t12 = i3 + 6 + 12 * e14, r5 = n5.getUint16(t12), o4 = n5.getUint16(t12 + 6);
              if (1 !== o4) continue;
              let c2 = n5.getUint16(t12 + 8), u2 = n5.getUint16(t12 + 10);
              3 === r5 && null === a2 ? a2 = n0(n5, s3, u2, c2, true) : 1 === r5 && null === l2 && (l2 = n0(n5, s3, u2, c2, false));
            }
            return { windowsFamilyName: a2, macFamilyName: l2 };
          } catch {
            return t11;
          }
        })(r3) : { windowsFamilyName: null, macFamilyName: null };
        t10({ familyName: o2, isItalic: ((e13 = []) => {
          let t11 = ["italic", "oblique"];
          for (let n5 of e13) for (let e14 of t11) if (-1 !== n5.toLowerCase().indexOf(e14)) return true;
          return false;
        })([n4, i2]), weight: ((e13 = []) => {
          for (let t11 of e13) {
            if (nK(t11, ["thin"])) return 100;
            if (nK(t11, ["light", "lite"], ["extra", "ultra", "x"])) return 200;
            if (nK(t11, ["light"])) return 300;
            if (nK(t11, ["medium"])) return 500;
            if (nK(t11, ["bold"], ["demi", "semi"])) return 600;
            if (nK(t11, ["bold"], ["extra", "x"])) return 800;
            if (nK(t11, ["bold"])) return 700;
            if (nK(t11, ["black", "heavy", "ultra"])) return 900;
          }
          return 400;
        })([n4, i2]), windowsFamilyName: s2.windowsFamilyName, macFamilyName: s2.macFamilyName });
      } catch (e12) {
        n3(e12);
      }
    }, r2.onerror = (e11) => {
      console.error("[parseFontFile] unable to read the font file, providing defaults", e11), t10({ familyName: "", isItalic: false, weight: 400, windowsFamilyName: null, macFamilyName: null });
    }, r2.readAsArrayBuffer(e10);
  }), n2 = (e10, t10 = true) => e10.sort((e11, n3) => t10 ? Number(e11) - Number(n3) : Number(n3) - Number(e11));
  e.s(["o", 0, nZ, "Z", 0, (e10, t10) => {
    if (void 0 === t10) return;
    if (t10 > e10[e10.length - 1]) return e10[e10.length - 1];
    let n3 = 1 / 0, r2 = -1;
    for (let i2 = 0; i2 < e10.length; i2++) {
      let o2 = Math.abs(t10 - e10[i2]);
      if (o2 < n3) n3 = o2, r2 = i2;
      else break;
    }
    return e10[r2];
  }, "M", 0, (e10) => Object.values(e10.reduce((e11, t10) => {
    let n3 = t10.fontFile, r2 = [n3.weight, n3.isItalic, n3.fileType].join("__");
    return e11[r2] = e11[r2] || [], e11[r2].push(t10), e11;
  }, {})).reduce((e11, t10) => {
    if (t10.length > 1) for (let n3 of t10) e11[n3.uploadId] = true;
    return e11;
  }, {}), "O", 0, (e10) => {
    let t10, { extension: n3 } = -1 === (t10 = e10.lastIndexOf(".")) || t10 === e10.length - 1 ? { name: e10, extension: void 0 } : { name: e10.slice(0, t10), extension: e10.slice(t10 + 1) };
    return n3 === nY.dP.Otf || n3 === nY.dP.Ttf ? n3 : nY.dP.Ttf;
  }, "A", 0, ({ windowsFamilyName: e10, fontFamilyName: t10, weight: n3, isItalic: r2 }) => {
    if (r2 || !e10 || !t10) return null;
    let i2 = nJ(t10, n3), o2 = (e11) => e11.trim().toLowerCase();
    return o2(i2) === o2(e10) ? null : { expected: i2, actual: e10 };
  }, "U", 0, nJ, "e", 0, (e10) => n2(Array.from(new Set(e10.map((e11) => e11.weight)))), "q", 0, n2, "V", 0, (e10) => Object.keys(e10.reduce((e11, t10) => {
    let n3 = [t10.weight, t10.isItalic].join("__");
    return { ...e11, [n3]: true };
  }, {})).length, "N", 0, (e10) => e10.reduce((e11, t10) => {
    let n3 = t10.fontFile.weight;
    return { ...e11, [n3]: [...e11[n3] || [], t10] };
  }, {}), "E", 0, (e10) => {
    let { existingFont: t10 } = e10;
    if (!t10) return true;
    let n3 = { fontName: t10.name, fontId: t10.id, fontFiles: t10.fontFiles.map((e11) => ({ id: e11.id, name: e11.name, weight: e11.weight, isItalic: e11.isItalic, fileType: e11.fileType, sourceUrl: e11.sourceUrl })) }, r2 = { fontName: e10.fontName, fontId: e10.fontId, fontFiles: e10.uploadFontFiles.map((e11) => ({ id: e11.fontFile.id, name: e11.fontFile.name, weight: e11.fontFile.weight, isItalic: e11.fontFile.isItalic, fileType: e11.fontFile.fileType, sourceUrl: e11.fontFile.sourceUrl })) };
    return !(0, c.default)(n3, r2);
  }, "y", 0, n1, "l", 0, (e10) => !!e10 && 0 !== e10.length && -1 === e10.findIndex((e11) => !e11.isItalic)], 479433);
}, 791908, 487926, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), r = e.i(969641), i = e.i(358003), o = e.i(402818), s = e.i(555145), a = e.i(865639), l = e.i(382167), c = e.i(306841), u = e.i(882255), d = e.i(50034), f = e.i(887527), p = e.i(892194), h = e.i(406112), m = e.i(244180), g = e.i(760853), v = e.i(524473), x = e.i(575084), y = e.i(541075);
  e.i(828525);
  var b = e.i(896620), k = e.i(78608), j = e.i(358280), S = e.i(408122), C = e.i(70940), w = e.i(304903), E = e.i(191788), O = e.i(268876), T = e.i(810068);
  e.i(144786);
  var I = e.i(849187), A = e.i(395733), D = e.i(479433), _ = e.i(325059), R = e.i(103104), M = e.i(935020), P = e.i(959819), L = e.i(235680);
  let F = (e2, t2) => `${e2}-face-${t2}`, U = ({ id: e2, font: r2, weights: o2, anchorRect: a2, selectedWeight: l2, activeWeight: c2, fontStyle: u2, onPick: d2, onHoverWeight: p2, onMouseEnter: h2, onMouseLeave: g2 }) => {
    let v2 = (0, m.T)("Menu"), b2 = (0, E.useRef)(null), k2 = (0, _.i)(), [j2, S2] = (0, E.useState)(), [C2, w2] = (0, E.useState)(() => {
      let e3 = new Set(o2.filter((e4) => (0, L.r)(r2, e4, u2)));
      return { shown: e3.size === o2.length, loaded: e3 };
    });
    (0, E.useLayoutEffect)(() => {
      let e3 = b2.current?.offsetHeight ?? 40 * o2.length, t2 = window.innerWidth - 8 - 240, n2 = a2.right + 4, r3 = a2.left - 4 - 240, i2 = k2 ? r3 : n2, s2 = i2 >= 8 && i2 <= t2 ? i2 : Math.max(8, Math.min(t2, k2 ? n2 : r3));
      S2({ top: Math.max(8, Math.min(a2.top, window.innerHeight - 8 - e3)), left: s2 });
    }, [a2, o2.length, k2]), (0, E.useEffect)(() => {
      void 0 !== c2 && document.getElementById(F(e2, c2))?.scrollIntoView({ block: "nearest" });
    }, [e2, c2]), (0, E.useEffect)(() => {
      let e3 = o2.filter((e4) => !(0, L.r)(r2, e4, u2));
      if (0 === e3.length) return;
      let t2 = false, n2 = setTimeout(() => {
        t2 = true, w2((e4) => ({ ...e4, shown: true }));
      }, 250);
      for (let i2 of e3) (0, L.W)(r2, [i2], u2).then(() => {
        if (t2) return;
        let r3 = 0 === (e3 = e3.filter((e4) => e4 !== i2)).length;
        r3 && (t2 = true, clearTimeout(n2)), w2((e4) => ({ shown: e4.shown || r3, loaded: /* @__PURE__ */ new Set([...e4.loaded, i2]) }));
      });
      return () => {
        t2 = true, clearTimeout(n2);
      };
    }, [r2, o2, u2]);
    let O2 = (0, A.f)(), T2 = (0, L.m)(r2);
    return (0, t.jsx)(M.f, { children: (0, t.jsx)(n.f, { ref: b2, [P.b]: true, __css: v2.list, position: "fixed", zIndex: "modalPopover", w: "240px", maxH: "calc(100vh - 16px)", overflowY: "auto", py: 2, top: j2 ? `${j2.top}px` : void 0, left: j2 ? `${j2.left}px` : void 0, visibility: j2 && C2.shown ? "visible" : "hidden", role: "listbox", id: e2, "aria-label": r2.name, "data-testid": "fontFaceFlyout", onMouseEnter: h2, onMouseLeave: g2, onMouseDown: (e3) => e3.preventDefault(), children: o2.map((r3) => {
      let o3 = r3 === l2, a3 = C2.loaded.has(r3);
      return (0, t.jsx)(i.f.button, { id: F(e2, r3), role: "option", type: "button", tabIndex: -1, "aria-selected": o3, "data-focus": r3 === c2 ? "" : void 0, "data-testid": `fontFace-${r3}`, display: "block", w: "100%", h: "40px", textAlign: "start", outline: 0, userSelect: "none", sx: v2.item, onMouseMove: () => p2(r3), onMouseDown: (e3) => e3.preventDefault(), onClick: () => d2(r3), children: (0, t.jsxs)(s.f, { spacing: 3, h: "100%", children: [(0, t.jsx)(n.f, { as: "span", display: "inline-flex", flexShrink: 0, fontSize: "0.8em", opacity: +!!o3, "aria-hidden": true, children: (0, t.jsx)(y.f, { icon: x.Le }) }), (0, t.jsx)(f.f, { fontFamily: a3 ? T2 : void 0, fontSize: "lg", fontWeight: a3 ? r3 : void 0, fontStyle: a3 ? u2 : void 0, whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden", "data-face-loaded": a3 || void 0, children: O2[r3] ?? r3 })] }) }, r3);
    }) }) });
  }, N = ({ label: e2, description: r2, labelColor: i2 = "black", fontFamily: o2, fontStyle: a2 = "normal", fontWeight: l2 = 400 }) => {
    let c2 = (0, t.jsxs)(s.f, { alignItems: "baseline", children: [(0, t.jsx)(n.f, { color: "yellow.400", children: (0, t.jsx)(y.f, { icon: x.yQ }) }), (0, t.jsx)(f.f, { textAlign: "start", color: i2, fontWeight: l2, fontSize: "lg", fontFamily: o2, fontStyle: a2, children: e2 })] });
    return r2 ? (0, t.jsxs)(n.f, { children: [c2, (0, t.jsx)(f.f, { fontSize: "xs", color: "gray.500", children: r2 })] }) : c2;
  };
  e.s(["f", 0, N], 487926);
  var B = e.i(489340), z = e.i(743164);
  let G = O.g, X = { overflowX: "hidden" }, H = ({ style: e2, ...n2 }) => (0, t.jsx)("div", { style: { ...e2, height: `${parseFloat(String(e2.height)) + 8}px` }, ...n2 }), W = (e2) => "font" === e2.type && !e2.font?.archived, q = (e2) => (t2) => {
    ("ArrowDown" === t2.key || "ArrowUp" === t2.key) && (t2.preventDefault(), e2());
  }, V = (0, E.memo)(function({ index: e2, style: r2, data: a2 }) {
    let { items: c2, value: u2, activeIndex: d2, weight: p2, defaultFont: h2, defaultFontWeight: m2, defaultOptionSuffix: g2, mutedTextColor: S2, itemStyles: C2, dividerStyles: w2, optionId: O2, onHover: T2, onSelect: I2, faceWeightsById: _2, openFlyoutFontId: R2, faceFlyoutId: M2, onFaceRowHover: P2, onFaceRowLeave: F2, isPointerMove: U2, isRtl: B2 } = a2, z2 = c2[e2], G2 = (0, E.useMemo)(() => ({ ...r2, left: 8, right: 8, width: "auto" }), [r2]);
    if ("section" === z2.type) return (0, t.jsx)("div", { style: G2, role: "presentation", children: (0, t.jsx)(k.f, { m: 2, ms: 3, children: "Uploaded fonts" === z2.label ? (0, t.jsx)(j.O, { id: "syCKVA" }) : (0, t.jsx)(j.O, { id: "Z_0bkt" }) }) });
    if ("divider" === z2.type) return (0, t.jsx)("div", { style: G2, role: "presentation", children: (0, t.jsx)(o.f, { my: 2, sx: w2 }) });
    let { font: X2 } = z2, H2 = e2 === d2, q2 = z2.value === (u2 ?? ""), V2 = !W(z2), $2 = void 0 !== X2 && _2?.has(X2.id) === true, Y = { id: O2(e2), role: "option", type: "button", tabIndex: -1, value: z2.value, style: G2, "aria-selected": q2, "aria-disabled": V2 || void 0, "data-focus": H2 ? "" : void 0, "data-disabled": V2 ? "" : void 0, display: "flex", alignItems: "center", w: "100%", textAlign: "start", outline: 0, userSelect: "none", sx: C2, onMouseMove: V2 ? void 0 : (e3) => {
      U2(e3) && (T2(z2.id), $2 && X2 && P2?.(X2.id, e3.currentTarget));
    }, onMouseDown: (e3) => e3.preventDefault(), onClick: V2 ? void 0 : () => I2(e2) }, K = (0, t.jsx)(n.f, { as: "span", display: "inline-flex", flexShrink: 0, me: "0.75rem", fontSize: "0.8em", opacity: +!!q2, "aria-hidden": true, children: (0, t.jsx)(y.f, { icon: x.Le }) });
    if (!X2) {
      let e3 = void 0 === m2 ? void 0 : (0, A.f)()[m2], n2 = e3 ? (0, t.jsxs)(t.Fragment, { children: [h2, " ", e3] }) : h2;
      return (0, t.jsx)(b.f, { label: (0, t.jsxs)(t.Fragment, { children: [n2, " (", g2, ")"] }), placement: "top", openDelay: 500, children: (0, t.jsxs)(i.f.button, { ...Y, children: [K, (0, t.jsxs)(s.f, { spacing: 2, align: "baseline", minW: 0, children: [(0, t.jsx)(f.f, { fontFamily: `"${h2}"`, fontSize: "lg", fontWeight: m2 ?? p2, isTruncated: true, children: n2 }), (0, t.jsxs)(f.f, { as: "span", fontSize: "sm", color: S2, flexShrink: 0, children: ["(", g2, ")"] })] })] }) });
    }
    let Z = null !== X2.workspaceId && X2.fontFiles && (0, D.l)(X2.fontFiles) ? "italic" : "normal";
    if (V2) return (0, t.jsxs)(i.f.button, { ...Y, children: [K, (0, t.jsx)(N, { fontFamily: `"${X2.name}"`, label: X2.name, fontStyle: Z, description: (0, t.jsx)(j.O, { id: "gxQo-B" }) })] });
    let Q = $2 && R2 === X2.id;
    return (0, t.jsxs)(i.f.button, { ...Y, onMouseLeave: $2 ? F2 : void 0, "data-has-faces": $2 || void 0, "aria-haspopup": $2 ? "listbox" : void 0, "aria-expanded": $2 ? Q : void 0, "aria-controls": Q ? M2 : void 0, children: [K, (0, t.jsx)(l.f, { as: "link", href: X2.cssUrl, rel: "stylesheet", "data-gamma-font": X2.id }), (0, t.jsx)(f.f, { fontFamily: (0, L.m)(X2), fontSize: "lg", fontWeight: p2, fontStyle: Z, whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden", maxW: "100%", flex: "1 1 auto", children: X2.name }), $2 && (0, t.jsx)(n.f, { as: "span", display: "inline-flex", flexShrink: 0, ps: 2, "aria-hidden": true, children: (0, t.jsx)(y.f, { icon: B2 ? v.i4 : v.Vl }) })] });
  }), $ = ({ value: e2, updateValue: r2, onFontUploadClick: i2, onClose: o2, weight: s2 = "regular", defaultFont: l2, defaultFontWeight: c2, fonts: u2, showUploadFooter: d2 = true, defaultOptionSuffix: f2, faces: h2 }) => {
    let x2 = (0, m.T)("Menu", {}), b2 = (0, _.i)(), k2 = (0, p.W)("gray.200", "gray.600"), O2 = (0, p.W)("white", "elevation.2"), A2 = (0, p.W)("gray.300", "gray.600"), M2 = (0, p.W)("gray.400", "gray.500"), P2 = (0, p.W)("gray.400", "gray.500"), N2 = f2 ?? S.X._({ id: "WWU1RA", values: { GAMMA_PROPER_NOUN: R.Wk } }), z2 = (0, E.useRef)(null), q2 = (0, E.useRef)(null), $2 = (0, E.useId)(), Y = `${$2}-faces`, K = (0, E.useCallback)((e3) => `${$2}-option-${e3}`, [$2]), [Z, Q] = (0, E.useState)(""), [J, ee] = (0, E.useState)("selected"), [et, en] = (0, E.useState)({ start: 0, stop: -1 }), er = (0, E.useCallback)(({ overscanStartIndex: e3, overscanStopIndex: t2 }) => {
      en((n2) => n2.start === e3 && n2.stop === t2 ? n2 : { start: e3, stop: t2 });
    }, []), { isOpen: ei } = (0, g.p)();
    (0, E.useEffect)(() => {
      let e3;
      if (!ei) return;
      let t2 = performance.now() + 5e3, n2 = () => {
        let r3 = z2.current;
        r3 && document.activeElement !== r3 && (r3.focus({ preventScroll: true }), document.activeElement !== r3 && performance.now() < t2 && (e3 = requestAnimationFrame(n2)));
      };
      return n2(), () => cancelAnimationFrame(e3);
    }, [ei]);
    let { workspaceFonts: eo, globalFonts: es, defaultFonts: ea } = u2, el = (0, E.useMemo)(() => Z ? eo.filter((e3) => e3.name.toLowerCase().includes(Z.toLowerCase())) : eo, [eo, Z]), ec = (0, I.S)("monotypeFontsEnabled"), eu = (0, E.useMemo)(() => (0, B.q)({ globalFonts: es, defaultFonts: ea, searchTerm: Z, value: e2, showMonotype: ec }), [es, ea, Z, e2, ec]), ed = (0, E.useMemo)(() => [...eo, ...es.length > 0 ? es : []].find((t2) => t2.id === e2), [es, eo, e2]), ef = eo.filter((e3) => !e3.archived || e3.id === ed?.id).length > 0, ep = (0, E.useMemo)(() => {
      let e3 = /* @__PURE__ */ new Map();
      for (let t2 of [...eo, ...es]) e3.set(t2.id, t2);
      return e3;
    }, [eo, es]), eh = (0, E.useMemo)(() => {
      if (!h2) return;
      let e3 = /* @__PURE__ */ new Map();
      for (let t2 of ep.values()) {
        if (t2.archived) continue;
        let n2 = (0, B.X)(t2);
        n2.length > 1 && e3.set(t2.id, n2);
      }
      return e3;
    }, [h2, ep]), em = (0, E.useCallback)((e3) => null !== e3.workspaceId && (0, D.l)(e3.fontFiles ?? void 0) ? "italic" : "normal", []), [eg, ev] = (0, E.useState)(), [ex, ey] = (0, E.useState)(), eb = (0, E.useRef)(void 0), ek = (0, E.useRef)(void 0), ej = (0, E.useRef)(void 0), eS = (0, E.useCallback)(() => {
      clearTimeout(eb.current), clearTimeout(ek.current), clearTimeout(ej.current);
    }, []);
    (0, E.useEffect)(() => eS, [eS]);
    let eC = (0, E.useCallback)((e3) => {
      let t2 = ep.get(e3), n2 = eh?.get(e3);
      t2 && n2 && (0, L.W)(t2, n2, em(t2));
    }, [ep, eh, em]), ew = (0, E.useRef)(void 0), eE = (0, E.useCallback)((e3) => {
      let t2 = ew.current;
      return (!t2 || t2.x !== e3.clientX || t2.y !== e3.clientY) && (ew.current = { x: e3.clientX, y: e3.clientY }, true);
    }, []), eO = (0, E.useCallback)((e3, t2, n2) => {
      ev({ fontId: e3, anchorRect: t2.getBoundingClientRect() }), ey(n2);
    }, []), eT = (0, E.useRef)(void 0), eI = (0, E.useCallback)((e3, t2) => {
      eT.current !== e3 && (eT.current = e3, eS(), ek.current = setTimeout(() => {
        eC(e3);
      }, 50), eb.current = setTimeout(() => {
        eO(e3, t2);
      }, 120));
    }, [eS, eC, eO]), eA = (0, E.useCallback)(() => {
      eT.current = void 0, eS(), ej.current = setTimeout(() => {
        ev(void 0);
      }, 150);
    }, [eS]), eD = (0, E.useCallback)(() => {
      clearTimeout(ej.current);
    }, []), e_ = (0, E.useCallback)(() => {
      eT.current = void 0, eS(), ev(void 0);
    }, [eS]), eR = (0, E.useRef)(0), eM = (0, E.useCallback)(({ scrollOffset: e3 }) => {
      e3 !== eR.current && (eR.current = e3, e_());
    }, [e_]), eP = eg ? ep.get(eg.fontId) : void 0, eL = eg ? eh?.get(eg.fontId) : void 0, eF = void 0 !== eP && void 0 !== eL, eU = (0, E.useCallback)((e3) => {
      eg && (e_(), h2?.onPick(eg.fontId, e3), o2());
    }, [eg, h2, e_, o2]), eN = (0, E.useMemo)(() => {
      let t2 = [];
      if ((!Z || l2.toLowerCase().includes(Z.toLowerCase())) && t2.push({ type: "font", value: "", id: "default-font" }), ef) {
        let n2 = el.filter((t3) => {
          let n3 = t3.id !== e2, r3 = t3.archived && n3, i3 = t3.fontFiles?.length === 0 && n3;
          return !!t3.fontFiles && !i3 && !r3;
        });
        n2.length > 0 && t2.push({ type: "section", label: "Uploaded fonts", id: "section-workspace" }), n2.forEach((e3) => {
          t2.push({ type: "font", font: e3, value: e3.id, id: e3.id });
        }), n2.length > 0 && t2.push({ type: "divider", id: "divider" }), t2.push({ type: "section", label: "Built-in fonts", id: "section-builtin" });
      }
      return eu.forEach((e3) => {
        t2.push({ type: "font", font: e3, value: e3.id, id: e3.id });
      }), t2[0]?.id === "default-font" && t2.length > 1 && t2.splice(1, 0, { type: "divider", id: "divider-default" }), t2;
    }, [ef, el, eu, e2, Z, l2]), eB = (0, E.useCallback)((e3) => "divider" === eN[e3].type ? 17 : 40, [eN]), ez = Math.min(300, eN.reduce((e3, t2, n2) => e3 + eB(n2), 0) + 8);
    (0, E.useLayoutEffect)(() => {
      q2.current?.resetAfterIndex(0);
    }, [eN]);
    let eG = (0, E.useMemo)(() => eN.findIndex((t2) => "font" === t2.type && t2.value === (e2 ?? "")), [eN, e2]), eX = "selected" === J ? eG : "first" === J ? (0, C.default)(eN, W) : (0, C.default)(eN, (e3) => e3.id === J.id);
    (0, E.useEffect)(() => {
      "selected" === J && eG >= 0 && q2.current?.scrollToItem(eG, "start");
    }, [J, eG]);
    let eH = (0, E.useCallback)((e3) => {
      let t2 = eN[e3];
      t2 && W(t2) && (r2(t2.value || void 0), o2());
    }, [eN, r2, o2]), eW = (e3) => eh?.get(e3)?.[0], eq = eF && void 0 !== ex, eV = b2 ? "ArrowLeft" : "ArrowRight", e$ = b2 ? "ArrowRight" : "ArrowLeft", eY = (0, E.useCallback)((e3) => ee((t2) => "object" == typeof t2 && t2.id === e3 ? t2 : { id: e3 }), []), eK = (0, E.useMemo)(() => ({ items: eN, value: e2, activeIndex: eX, weight: s2, defaultFont: l2, defaultFontWeight: c2, defaultOptionSuffix: N2, mutedTextColor: P2, itemStyles: x2.item, dividerStyles: x2.divider, optionId: K, onHover: eY, onSelect: eH, faceWeightsById: eh, openFlyoutFontId: eg?.fontId, faceFlyoutId: Y, onFaceRowHover: eh ? eI : void 0, onFaceRowLeave: eh ? eA : void 0, isPointerMove: eE, isRtl: b2 }), [eN, e2, eX, s2, l2, c2, N2, P2, x2.item, x2.divider, K, eY, eH, eh, eg?.fontId, Y, eI, eA, eE, b2]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(n.f, { p: 3, borderBottom: "1px solid", borderColor: k2, children: (0, t.jsx)(a.f, { ref: z2, placeholder: S.X._({ id: "VPp-PK" }), value: Z, dir: Z ? "auto" : void 0, onChange: (e3) => {
      Q(e3.target.value), ee(e3.target.value ? "first" : "selected"), e_(), q2.current?.scrollTo(0);
    }, onKeyDown: (e3) => {
      if (!e3.nativeEvent.isComposing) if ("ArrowDown" === e3.key || "ArrowUp" === e3.key) {
        e3.preventDefault();
        let t2 = "ArrowDown" === e3.key ? 1 : -1;
        eq ? ((e4) => {
          if (!eL) return;
          let t3 = eL.length - 1, n2 = void 0 === ex ? -1 : eL.indexOf(ex);
          -1 === n2 ? ey(eL[1 === e4 ? 0 : t3]) : ey(eL[Math.min(t3, Math.max(0, n2 + e4))]);
        })(t2) : (e_(), ((e4) => {
          let t3 = -1 === eX ? 1 === e4 ? 0 : eN.length - 1 : eX + e4;
          if (t3 < 0 || t3 >= eN.length) return;
          let n2 = 1 === e4 ? (0, C.default)(eN, W, t3) : (0, w.default)(eN, W, t3);
          -1 !== n2 && (ee({ id: eN[n2].id }), q2.current?.scrollToItem(n2));
        })(t2));
      } else if (e3.key === eV) {
        if (eq) return void e3.preventDefault();
        if (eF && eg) {
          e3.preventDefault(), ey(eW(eg.fontId));
          return;
        }
        let t2 = eN[eX];
        t2?.value && eh?.has(t2.value) && (e3.preventDefault(), (() => {
          let e4 = eN[eX];
          if (!e4?.value || !eh?.has(e4.value)) return;
          let t3 = e4.value;
          eC(t3);
          let n2 = eW(t3), r3 = () => document.getElementById(K(eX)), i3 = () => {
            let e5 = r3();
            e5 && eO(t3, e5, n2);
          };
          r3() ? i3() : (q2.current?.scrollToItem(eX), requestAnimationFrame(i3));
        })());
      } else if (e3.key === e$ || "Escape" === e3.key) {
        if (!("Escape" === e3.key ? eF : eq)) return;
        e3.preventDefault(), e3.stopPropagation(), e_();
      } else "Enter" === e3.key && (e3.preventDefault(), eq ? eU(ex) : eH(eX));
    }, role: "combobox", "aria-expanded": true, "aria-controls": eq ? Y : $2, "aria-autocomplete": "list", "aria-activedescendant": eq ? F(Y, ex) : eX >= et.start && eX <= et.stop ? K(eX) : void 0, size: "sm", bg: O2, border: "1px solid", borderColor: A2, _focus: { borderColor: "blue.500", boxShadow: "0 0 0 1px var(--chakra-colors-blue-500)" }, _hover: { borderColor: M2 } }) }), (0, t.jsx)(n.f, { role: "listbox", id: $2, "aria-label": S.X._({ id: "I0oBSl" }), pt: 2, children: (0, t.jsx)(G, { ref: q2, height: ez, itemCount: eN.length, itemData: eK, itemSize: eB, width: "100%", direction: b2 ? "rtl" : "ltr", style: X, innerElementType: H, overscanCount: 20, onItemsRendered: er, onScroll: eM, children: V }) }), eg && eP && eL && (0, t.jsx)(U, { id: Y, font: eP, weights: eL, anchorRect: eg.anchorRect, selectedWeight: eP.id === e2 ? h2?.selectedWeight : void 0, activeWeight: ex, fontStyle: em(eP), onPick: eU, onHoverWeight: ey, onMouseEnter: eD, onMouseLeave: eA }, `${eP.id}:${em(eP)}`), d2 && (0, t.jsx)(T.f, { label: (0, t.jsx)(j.O, { id: "vNYIdl" }), leftIcon: (0, t.jsx)(y.f, { icon: v.Iw, fixedWidth: true }), onClick: i2, isSticky: true })] });
  };
  e.s(["l", 0, ({ value: e2, updateValue: i2, onFontUploadClick: o2, weight: s2 = "regular", defaultFont: a2, defaultFontLabel: g2, fonts: x2, ...b2 }) => {
    let k2 = (0, m.T)("Menu", {}), S2 = (0, p.W)("gray.200", "gray.600"), C2 = (0, p.W)("gray.700", "gray.300"), w2 = (0, p.W)("gray.400", "gray.500"), { isOpen: O2, onOpen: T2, onClose: I2 } = (0, h.f)(), { workspaceFonts: A2, globalFonts: _2 } = x2, [M2, P2, L2] = (0, E.useMemo)(() => {
      let t2 = [...A2, ..._2.length > 0 ? _2 : []];
      return [t2.find((t3) => t3.id === e2), (0, z.f)(t2, e2), (0, z.f)(t2, e2, false)];
    }, [_2, A2, e2]), F2 = false, U2 = "normal", B2 = "bold" === s2 ? 700 : 400;
    if (M2 && null !== M2.workspaceId) {
      F2 = true === M2.archived;
      let e3 = [...M2.fontFiles || []];
      U2 = (0, D.l)(e3) ? "italic" : "normal";
      let t2 = (0, D.e)(e3);
      B2 = (0, D.Z)(t2, "bold" === s2 ? 700 : 400) || 400;
    }
    return (0, t.jsxs)(c.f, { isOpen: O2, onOpen: T2, onClose: I2, autoFocus: false, matchWidth: true, isLazy: true, lazyBehavior: "unmount", placement: "bottom-start", strategy: "fixed", children: [(0, t.jsx)(d.f, { children: (0, t.jsx)(r.f, { size: "lg", borderRadius: "md", overflow: "hidden", rightIcon: (0, t.jsx)(y.f, { icon: v.dH, transform: "shrink-6" }), variant: "toolbar", px: 4, h: 10, w: "100%", border: "1px solid", borderColor: S2, ...b2, onKeyDown: (e3) => {
      b2.onKeyDown?.(e3), q(T2)(e3);
    }, children: (0, t.jsx)(n.f, { as: "span", flex: "1 1 auto", minW: 0, children: F2 ? (0, t.jsx)(N, { label: L2 || "", fontFamily: `"${P2}"`, labelColor: e2 ? C2 : w2, fontStyle: U2, fontWeight: B2 }) : (0, t.jsxs)(f.f, { textAlign: "start", fontFamily: `"${P2 || a2}"`, fontWeight: B2, color: e2 ? C2 : w2, fontStyle: U2, children: [(0, t.jsx)(l.f, { as: "link", href: M2?.cssUrl, rel: "stylesheet", "data-gamma-font": M2?.id }), L2 || (g2 ? `${a2} (${g2})` : (0, t.jsx)(j.O, { id: "Ff_YaY", values: { defaultFont: a2, GAMMA_PROPER_NOUN: R.Wk } }))] }) }) }) }), (0, t.jsx)(u.f, { sx: { ...k2.list, p: 0, overflow: "hidden" }, w: "100%", zIndex: "dropdown", children: (0, t.jsx)($, { value: e2, updateValue: i2, onFontUploadClick: o2, onClose: I2, weight: s2, defaultFont: a2, defaultOptionSuffix: g2, fonts: x2 }) })] });
  }, "P", 0, $, "Q", 0, q], 791908);
}, 235680, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(743164);
  let n = (e2) => {
    let n2 = ((0, t.f)([e2], e2.id) ?? e2.name).replace(/[\\"]/g, "\\$&").replace(/\n/g, "\\a ");
    return `"${n2}"`;
  }, r = (e2, t2, r2) => `${r2} ${t2} 16px ${n(e2)}`, i = (e2) => {
    if ("u" < typeof document) return null;
    for (let t2 of document.querySelectorAll('link[rel="stylesheet"][data-gamma-font]')) if (t2.dataset.gammaFont === e2) return t2;
    return null;
  }, o = async (e2, t2, n2) => {
    if ("u" > typeof document && document.fonts) {
      let o2;
      await (!(o2 = i(e2.id)) || o2.sheet ? Promise.resolve() : new Promise((e3) => {
        let t3 = () => {
          clearTimeout(n3), e3();
        }, n3 = setTimeout(t3, 1500);
        o2.addEventListener("load", t3, { once: true }), o2.addEventListener("error", t3, { once: true });
      })), await Promise.all(t2.map(async (t3) => {
        try {
          await document.fonts.load(r(e2, t3, n2));
        } catch {
        }
      }));
    }
  };
  e.s(["m", 0, n, "r", 0, (e2, t2, n2) => {
    if ("u" < typeof document || !document.fonts) return true;
    let o2 = i(e2.id);
    if (o2 && !o2.sheet) return false;
    try {
      return document.fonts.check(r(e2, t2, n2));
    } catch {
      return true;
    }
  }, "W", 0, o]);
}, 29704, (e) => {
  "use strict";
  let t;
  var n = e.i(350461), r = e.i(391398), i = e.i(428683), o = e.i(755147);
  e.i(314572);
  var s = e.i(133350), a = e.i(636339), l = e.i(955312), c = e.i(457947), u = e.i(168489), d = e.i(191788), f = e.i(422276), p = e.i(367792), h = e.i(701997), m = e.i(59614), g = e.i(135594), v = e.i(350807), x = e.i(479117), y = e.i(849187), b = e.i(82050), k = e.i(418755);
  e.i(254884);
  var j = e.i(753801);
  e.i(615835);
  var S = e.i(994633), C = e.i(279776), w = e.i(783210), E = e.i(69793), O = e.i(802237), T = e.i(256266);
  e.i(905506);
  var I = e.i(267158), A = e.i(162306), D = e.i(973047), _ = e.i(930645), R = e.i(372292), M = e.i(966792), P = e.i(922435), L = e.i(555145), F = e.i(864860);
  e.i(828525);
  var U = e.i(876533);
  e.i(197071);
  var N = e.i(564246), B = e.i(730943);
  e.i(144786);
  var z = e.i(710776), G = e.i(858846), X = e.i(218945), H = e.i(261442), W = e.i(256744), q = e.i(423822), V = e.i(219093), $ = e.i(795283), Y = e.i(175863), K = e.i(837438), Z = e.i(854861), Q = e.i(254140), J = e.i(622758), ee = e.i(329860), et = e.i(682215), en = e.i(713248);
  e.i(528403);
  var er = e.i(951190), ei = e.i(161754), eo = e.i(517800), es = e.i(757304), ea = e.i(188992), el = e.i(852061), ec = e.i(166513), eu = e.i(791901), ed = e.i(18151), ef = e.i(514528), ep = e.i(179164), eh = e.i(680297), em = e.i(361223), eg = e.i(754639), ev = e.i(470373), ex = e.i(629586), ey = e.i(238410), eb = e.i(998317), ek = e.i(757095), ej = e.i(456772), eS = e.i(496538), eC = e.i(183375), ew = e.i(960464), eE = e.i(274026), eO = e.i(592838), eT = e.i(335799), eI = e.i(524473);
  e.i(795399);
  var eA = e.i(297371), eD = e.i(836675), e_ = e.i(835128), eR = e.i(717834), eM = e.i(358280), eP = e.i(408122), eL = e.i(733437), eF = e.i(969641), eU = e.i(306841), eN = e.i(882255), eB = e.i(50034), ez = e.i(887527), eG = e.i(406112), eX = e.i(244180), eH = e.i(541075), eW = e.i(896620), eq = e.i(791908), eV = e.i(662072), e$ = e.i(283591), eY = e.i(742064), eK = e.i(489340), eZ = e.i(743164), eQ = e.i(429623), eQ = eQ, eJ = e.i(260251), e0 = e.i(676876), e1 = e.i(714521), e2 = e.i(959819), e4 = e.i(551880), e5 = e.i(576897), e3 = e.i(593624), e6 = e.i(455129), e8 = e.i(791306);
  let e7 = (e10, t10) => {
    let n10 = (0, eJ.Q)(e10, t10);
    return n10 ? (0, e0.w)(n10) : "default";
  }, e9 = (e10, t10) => {
    let n10 = (0, e1.A)(e10), r10 = t10.config.roleStyles, i2 = (0, eZ.f)(t10.fonts, t10.headingFont) || eV.w.headingFont;
    if ("title" === n10.type) {
      let e11 = r10?.display?.font;
      return e11 && (0, eZ.f)(t10.fonts, e11) || i2;
    }
    if ("heading" === n10.type) {
      let e11 = (0, e1.S)(n10.roleKey) ? r10?.subheading?.font : void 0;
      return e11 && (0, eZ.f)(t10.fonts, e11) || i2;
    }
    let o2 = "eyebrow" === n10.roleKey || "caption" === n10.roleKey ? r10?.[n10.roleKey]?.font : void 0;
    return o2 && (0, eZ.f)(t10.fonts, o2) || (0, eZ.f)(t10.fonts, t10.bodyFont) || eV.w.bodyFont;
  }, te = ({ selection: e10, onClose: t10 }) => {
    let n10 = (0, e$.j)(), o2 = (0, y.S)("contentFontFacePickerEnabled"), [s2, a2] = (0, d.useState)(), l2 = (0, d.useRef)(e10);
    (0, e_.f)((e11) => {
      a2(((e12, t11 = e12.state.selection) => {
        let { empty: n11, $from: r10 } = t11, i2 = n11 && r10.parentOffset > 0 ? -1 : 1, o3 = e12.view.domAtPos(r10.pos, i2), s3 = o3.node instanceof HTMLElement ? o3.node : o3.node.parentElement;
        return s3 ? getComputedStyle(s3).fontWeight : "400";
      })(e11, (0, e8.i)(l2.current, e11.state)));
    }, []);
    let c2 = (0, k.g)(e4.UK), u2 = (0, k.g)(b.$), { globalFonts: f2, workspaceFonts: p2, defaultFonts: h2 } = (0, e$.l)({ fetchAllGoogleFonts: true }), m2 = (0, eD.f)((t11) => (0, eJ.m)(t11, (0, e8.i)(e10, t11)).fontId), g2 = (0, eD.f)((t11) => (0, eJ.m)(t11, (0, e8.i)(e10, t11)).fontWeight), v2 = (0, eD.f)((t11) => (0, eJ.m)(t11, (0, e8.i)(e10, t11)).fontFamily), x2 = (0, d.useCallback)((e11) => e9((0, e0.w)(e11), c2), [c2]), j2 = (0, eD.f)((t11) => (0, eJ.f)(t11, x2, (0, e8.i)(e10, t11))), S2 = (0, eD.f)((t11) => e7(t11, (0, e8.i)(e10, t11))), C2 = e9(S2, c2), w2 = (0, d.useMemo)(() => {
      let e11, t11, n11, r10 = [...p2, ...f2], i2 = (e11 = (0, e1.A)(S2), t11 = c2.config.roleStyles, n11 = (e12) => e12 && (0, eZ.f)(c2.fonts, e12) ? e12 : void 0, "title" === e11.type ? n11(t11?.display?.font) ?? n11(c2.headingFont) : "heading" === e11.type ? n11((0, e1.S)(e11.roleKey) ? t11?.subheading?.font : void 0) ?? n11(c2.headingFont) : n11("eyebrow" === e11.roleKey || "caption" === e11.roleKey ? t11?.[e11.roleKey]?.font : void 0) ?? n11(c2.bodyFont));
      return r10.find((e12) => e12.id === i2) ?? r10.find((e12) => e12.name === C2);
    }, [S2, c2, p2, f2, C2]), E2 = (0, d.useMemo)(() => {
      let e11, t11, n11, r10 = (e11 = (0, e1.A)(S2), t11 = c2.config.roleStyles, n11 = (0, eQ.y)(c2, "heading"), "title" === e11.type ? t11?.display?.fontWeight ?? n11 : "heading" === e11.type ? ((0, e1.S)(e11.roleKey) ? t11?.subheading?.fontWeight : void 0) ?? n11 : ("eyebrow" === e11.roleKey || "caption" === e11.roleKey ? t11?.[e11.roleKey]?.fontWeight : void 0) ?? (0, eQ.y)(c2, "body")), i2 = (0, eK.X)(w2);
      return i2.length > 0 ? (0, eK.M)(r10, i2) : r10;
    }, [S2, c2, w2]), O2 = o2 ? (0, eK.n)({ currentFontId: m2, currentFontFamily: v2, currentFontWeight: g2, themeFont: w2, themeFontWeight: E2 }) : m2, T2 = (0, eR.f)((e11, t11, n11) => {
      if (!t11) return void (0, eJ.d)(e11, void 0);
      let r10 = [...p2, ...f2].find((e12) => e12.id === t11);
      r10 && u2 && (0, eY.B)(u2, { id: r10.id, name: r10.name, url: r10.cssUrl }), (0, eJ.d)(e11, { fontId: t11, fontFamily: r10?.name ?? void 0, fontWeight: n11 });
    }), I2 = (0, d.useCallback)((e11) => T2(e11), [T2]), A2 = (0, d.useMemo)(() => {
      let e11 = [...p2, ...f2].find((e12) => e12.id === O2), t11 = g2 ?? (void 0 === s2 ? void 0 : Number(s2));
      return e11 && void 0 !== t11 ? (0, eK.M)(t11, (0, eK.X)(e11)) ?? g2 : g2;
    }, [p2, f2, O2, g2, s2]), D2 = (0, d.useMemo)(() => ({ selectedWeight: j2 ? void 0 : A2, onPick: (e11, t11) => T2(e11, t11) }), [j2, A2, T2]), _2 = (0, d.useCallback)(() => {
      window.open((0, e5.W)(), "_blank");
    }, []);
    return (0, r.jsx)(i.f, { [e2.b]: true, onMouseDown: (e11) => e11.stopPropagation(), onKeyDown: (e11) => {
      "Escape" !== e11.key && e11.stopPropagation();
    }, children: (0, r.jsx)(eq.P, { value: j2 ? "mixed-selection-font" : O2, updateValue: I2, onFontUploadClick: _2, onClose: t10, weight: s2, defaultFont: C2, defaultFontWeight: o2 ? E2 : void 0, fonts: { globalFonts: f2, workspaceFonts: p2, defaultFonts: h2 }, showUploadFooter: n10, defaultOptionSuffix: eP.X._({ id: "bbjt8e" }), faces: o2 ? D2 : void 0 }) });
  }, tt = (0, d.memo)(function({ selection: e10, hideLabel: t10 = false }) {
    let n10 = (0, k.g)(e4.UK), o2 = (0, eX.T)("Menu", {}), s2 = (0, e6.y)(), { isOpen: a2, onOpen: l2, onClose: c2 } = (0, eG.f)(), u2 = (0, d.useCallback)(() => {
      c2(), s2();
    }, [c2, s2]), f2 = (0, eD.f)((t11) => (0, eJ.m)(t11, (0, e8.i)(e10, t11)).fontFamily), p2 = (0, d.useCallback)((e11) => e9((0, e0.w)(e11), n10), [n10]), h2 = (0, eD.f)((t11) => (0, eJ.f)(t11, p2, (0, e8.i)(e10, t11))), m2 = (0, eD.f)((t11) => e7(t11, (0, e8.i)(e10, t11))), g2 = h2 ? eP.X._({ id: "ysm9Y3" }) : f2 || e9(m2, n10);
    return (0, r.jsxs)(eU.f, { isOpen: a2, onOpen: l2, onClose: u2, autoFocus: false, returnFocusOnClose: false, placement: "bottom-start", isLazy: true, lazyBehavior: "unmount", children: [(0, r.jsx)(eW.f, { placement: "top", label: g2, children: (0, r.jsx)(i.f, { children: (0, r.jsx)(eB.f, { children: (0, r.jsx)(eF.f, { size: "sm", variant: "toolbar", leftIcon: t10 ? (0, r.jsx)(eH.f, { icon: eI.Xo, fixedWidth: true }) : void 0, rightIcon: (0, r.jsx)(e3.f, {}), "aria-label": t10 ? eP.X._({ id: "5Cj9Ws" }) : void 0, "data-testid": "fontFamilyMenuButton", onKeyDown: (0, eq.Q)(l2), children: !t10 && (0, r.jsx)(ez.f, { as: "span", display: "block", w: "16", me: -1, textAlign: "start", lineHeight: "short", isTruncated: true, children: g2 }) }) }) }) }), (0, r.jsx)(eN.f, { sx: { ...o2.list, p: 0, overflow: "hidden" }, w: "320px", "data-in-editor-focus": true, children: (0, r.jsx)(te, { selection: e10, onClose: u2 }) })] });
  }, (e10, t10) => e10.hideLabel === t10.hideLabel && (0, e8.F)(e10.selection, t10.selection));
  var tn = e.i(642470), tr = e.i(576826), ti = e.i(241297), to = e.i(42387), ts = e.i(234867), ta = e.i(831988), tl = e.i(20459), tc = e.i(833431), tu = e.i(719989), td = e.i(296690), tf = e.i(940437);
  let tp = (e10, t10) => {
    let n10;
    for (let r10 of (0, ts.V)(e10)) {
      let i2 = e10.doc.nodeAt(r10)?.attrs[t10] ?? null;
      if (void 0 === n10) n10 = i2;
      else if (n10 !== i2) return;
    }
    return n10;
  }, th = (e10, t10) => {
    let n10 = e10.doc.nodeAt(t10)?.attrs;
    return n10?.backgroundColor ?? (0, eA.f)(n10?.style).backgroundColor ?? null;
  }, tm = (e10) => {
    let t10;
    for (let n10 of (0, ts.f)(e10)) {
      let r10 = th(e10, n10);
      if (void 0 === t10) t10 = r10;
      else if (t10 !== r10) return;
    }
    return t10;
  }, tg = ({ editor: e10, selection: t10 }) => {
    let n10 = (0, y.S)("contentFontPickerEnabled"), i2 = (0, eR.f)((e11) => {
      (0, tl.t)(e11.view);
    }), o2 = (0, eR.f)((e11) => {
      (0, ta.m)(e11.view);
    }), s2 = (0, eR.f)((e11) => {
      (0, ta.E)(e11.view);
    }), [a2, l2] = (0, d.useState)(null);
    (0, e_.f)((e11) => {
      l2((0, ts.c)(e11));
    }, [t10]);
    let c2 = (0, tn.x)(), u2 = (0, eD.f)((e11) => (0, ts.V)(e11).every((t11) => (0, ts.O)(e11.doc, t11))), f2 = (0, eR.f)((e11, t11) => {
      let n11 = e11.chain();
      for (let r10 of (0, ts.V)(e11.state)) n11 = n11.updateAttributesAtPos(r10, { horizontalAlign: t11 ?? null });
      n11.toggleHorizontalAlign(t11 ?? null).run();
    }), p2 = (0, eR.f)((e11, t11) => {
      let n11 = e11.chain().focus();
      for (let r10 of (0, ts.V)(e11.state)) n11 = n11.updateAttributesAtPos(r10, { verticalAlign: t11 ?? null });
      n11.run();
    }), h2 = (0, eR.f)((e11, t11) => {
      let n11 = e11.chain();
      for (let r10 of (0, ts.f)(e11.state)) {
        let i3 = e11.state.doc.nodeAt(r10)?.attrs.style, o3 = (0, eA.f)(i3);
        n11 = n11.updateAttributesAtPos(r10, { backgroundColor: t11, ...o3.backgroundColor ? { style: o3.style || null } : {} });
      }
      n11.run();
    }), m2 = (0, eD.f)((e11) => (0, ta.q)(e11)), g2 = (0, eD.f)((e11) => (0, tl.k)(e11)), v2 = !m2 && g2, x2 = (0, eD.f)((e11) => (0, ts.V)(e11).length > 0), b2 = (0, eD.f)((e11) => (0, ts.f)(e11).length > 0), k2 = (0, eD.f)(tm), j2 = (0, eD.f)((e11) => (0, tr.T)(e11.doc)), S2 = (0, eD.f)((e11) => tp(e11, "horizontalAlign")), C2 = (0, eD.f)((e11) => tp(e11, "verticalAlign")), w2 = [];
    b2 && w2.push({ key: "fill", inline: (0, r.jsx)(tu.f, { color: k2 ?? void 0, onColorChange: h2, analyticsSource: "PositionedBoxBackground", tokenContext: j2 ? "fill" : void 0, icon: eI.nV, showSwatch: true, tooltipLabel: (0, r.jsx)(eM.O, { id: "r8c0fj" }), tooltipAriaLabel: eP.X._({ id: "r8c0fj" }) }) }), x2 && (n10 && w2.push({ key: "fontFamily", inline: (0, r.jsx)(tt, { selection: t10, hideLabel: true }) }), w2.push({ key: "textColor", inline: (0, r.jsx)(tc.f, { editor: e10 }) }, { key: "fontSize", inline: (0, r.jsx)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, children: (0, r.jsx)(tn.X, { ...c2, currentPt: a2, canSetPt: u2, canStepMixed: true, decreaseTestId: "font-size-decrease", increaseTestId: "font-size-increase" }) }) }, { key: "hAlign", inline: (0, r.jsx)(ti.G, { currentAlign: S2 ?? void 0, onAlignChange: f2 }) }, { key: "vAlign", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(ti.U, { currentAlign: C2 ?? void 0, onAlignChange: p2 }), (0, r.jsx)(G.m, {})] }) })), w2.push({ key: "align", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(to.f, { editor: e10 }), (0, r.jsx)(G.m, {})] }) }, { key: "group", inline: (0, r.jsx)(td.B, { icon: eI.Oa, label: (0, r.jsx)(eM.O, { id: "L8fEEm" }), onClick: i2, disabled: !v2, testId: "positioned-box-multi-group" }) }, { key: "lock", inline: (0, r.jsx)(td.B, { icon: eI.yG, label: m2 ? (0, r.jsx)(eM.O, { id: "VAOn4r" }) : (0, r.jsx)(eM.O, { id: "HD2Tiz" }), onClick: o2, isActive: m2, testId: "positioned-box-multi-lock-toggle" }) });
    let { bar: E2, folded: O2 } = (0, tf.f)(w2);
    return (0, r.jsxs)(L.f, { spacing: 1, alignItems: "center", children: [E2, (0, r.jsx)(eL.f, { selection: t10, handleDelete: s2, deleteDisabled: m2, showDuplicate: false, tools: O2 })] });
  }, tv = ({ selection: e10 }) => {
    let t10 = (0, eR.f)((e11) => {
      (0, tl.f)(e11.view);
    }), n10 = (0, eR.f)((e11) => {
      (0, ta.m)(e11.view);
    }), i2 = (0, eR.f)((e11) => {
      (0, ta.E)(e11.view);
    }), o2 = (0, eD.f)((t11) => t11.doc.nodeAt(e10.from)), s2 = o2?.type.name === "positionedGroup" ? o2 : null, a2 = !!s2?.attrs.locked, { bar: l2, folded: c2 } = (0, tf.f)(s2 ? [{ key: "ungroup", inline: (0, r.jsx)(td.B, { icon: eI.$P, label: (0, r.jsx)(eM.O, { id: "E4mitS" }), onClick: t10, disabled: a2, testId: "positioned-group-ungroup" }) }, { key: "lock", inline: (0, r.jsx)(td.B, { icon: eI.yG, label: a2 ? (0, r.jsx)(eM.O, { id: "VAOn4r" }) : (0, r.jsx)(eM.O, { id: "HD2Tiz" }), onClick: n10, isActive: a2, testId: "positioned-group-lock-toggle" }) }] : []);
    return s2 ? (0, r.jsxs)(L.f, { spacing: 1, alignItems: "center", children: [l2, (0, r.jsx)(eL.f, { selection: e10, handleDelete: i2, deleteDisabled: a2, showDuplicate: false, tools: c2 })] }) : null;
  };
  var tx = e.i(49202), ty = e.i(210956), tb = e.i(753748), tk = e.i(215531), tj = e.i(550963), tS = e.i(786928), tC = e.i(693423), tw = e.i(978207), tE = e.i(71514);
  let tO = ({ editor: e10, selection: t10 }) => {
    let n10 = (0, tS.Y)(), i2 = (0, eR.f)((e11) => {
      e11.view.focus(), n10({ isOpen: true });
    }), o2 = (0, eR.f)((e11, n11) => {
      let r10 = t10.from;
      e11.state.doc.nodeAt(r10) && e11.chain().updateNestedAttributesAtPos(r10, { image: { iconColor: n11 } }).setNodeSelection(r10).run();
    }), s2 = (0, eR.f)((e11) => {
      (0, ta.m)(e11.view);
    }), a2 = (0, eR.f)((e11) => {
      e11.commands.bringToFront();
    }), l2 = (0, eR.f)((e11) => {
      e11.commands.bringForward();
    }), c2 = (0, eR.f)((e11) => {
      e11.commands.sendBackward();
    }), u2 = (0, eR.f)((e11) => {
      e11.commands.sendToBack();
    }), d2 = (0, eR.f)((e11) => {
      e11.commands.deletePositionedBox();
    }), f2 = (0, eR.f)((e11) => {
      let n11 = t10.from, r10 = e11.state.doc.nodeAt(n11);
      r10 && tx.T.emit(tx.X.CREATE_COMMENT_FROM_SELECTION, { selectionPos: n11, parentPos: n11, text: (0, tk.f)(r10) });
    }), p2 = (0, eD.f)((e11) => e11.doc.nodeAt(t10.from)), h2 = t10 instanceof Y.C ? t10.node : p2, m2 = (0, eD.f)((e11) => (0, ta._)(e11.doc, t10.from)), g2 = (0, eD.f)((e11) => (0, tr.T)(e11.doc)), v2 = h2?.attrs.id ?? null, x2 = (0, k.g)((0, tb.W)(v2)), { startCrop: y2, confirmCrop: b2, cancelCrop: j2 } = (0, ty.f)(), S2 = (0, eR.f)((e11) => {
      let n11 = t10.from, r10 = e11.state.doc.nodeAt(n11);
      if (r10?.type.name !== "positionedImageBox") return;
      let i3 = r10.attrs.image;
      e11.chain().updateAttributesAtPos(n11, { image: { ...i3, resize: { ...i3?.resize, clipPath: null, clipType: null, clipAspectRatio: null } } }).run();
    }), C2 = h2?.type.name === "positionedImageBox" ? h2 : null, w2 = C2?.attrs.image, E2 = !!C2 && ((0, tj.d)(w2?.source) || (0, ee.v)(w2)), O2 = w2?.iconColor ?? null, T2 = !!C2?.attrs.locked, I2 = !!(w2?.resize?.clipPath && w2?.resize?.clipType), A2 = [{ key: "replace", inline: (0, r.jsx)(td.B, { icon: eI.t$, label: (0, r.jsx)(eM.O, { id: "YOzD_a" }), onClick: i2, testId: "edit-button", closesToolbarRow: true }) }];
    m2 && w2 && !E2 && v2 && !T2 && A2.push({ key: "crop", inline: (0, r.jsx)(td.B, { icon: eI.n3, label: (0, r.jsx)(eM.O, { id: "qKx-US" }), onClick: () => y2({ id: v2, clipType: "inset" }), testId: "positioned-image-box-crop", closesToolbarRow: true }) }), E2 && A2.push({ key: "recolor", inline: (0, r.jsx)(tu.f, { color: O2, onColorChange: o2, analyticsSource: "PositionedIconColor", tokenContext: g2 ? "fill" : void 0, tooltipLabel: (0, r.jsx)(eM.O, { id: "lJFpbw" }), tooltipAriaLabel: eP.X._({ id: "lJFpbw" }) }) }), A2.push({ key: "layer", inline: (0, r.jsx)(tE.f, { editor: e10, onFront: a2, onForward: l2, onBackward: c2, onBack: u2, canMoveForward: (0, ts.I)(e10), canMoveBackward: (0, ts.h)(e10) }) }), m2 && A2.push({ key: "lock", inline: (0, r.jsx)(td.B, { icon: eI.yG, label: T2 ? (0, r.jsx)(eM.O, { id: "VAOn4r" }) : (0, r.jsx)(eM.O, { id: "HD2Tiz" }), onClick: s2, isActive: T2, testId: "positioned-box-lock-toggle" }) });
    let { bar: D2, folded: _2 } = (0, tf.f)(A2);
    return C2 ? x2 && v2 ? (0, r.jsxs)(L.f, { spacing: 0, alignItems: "center", children: [(0, r.jsx)(tw.f, { id: v2 }), (0, r.jsx)(tC.f, { isResetDisabled: !I2, onReset: () => {
      j2({ id: v2 }), S2();
    }, onCancel: () => j2({ id: v2 }), onSave: () => b2({ id: v2 }), testIdPrefix: "positioned-image-box" })] }) : (0, r.jsxs)(L.f, { spacing: 1, alignItems: "center", children: [D2, (0, r.jsx)(eL.f, { selection: t10, handleDelete: d2, handleComment: f2, showComment: m2 && g2, showDuplicate: false, tools: _2 })] }) : null;
  };
  var tT = e.i(723989), tI = e.i(119099), tA = e.i(939103), tD = e.i(416384), t_ = e.i(881765), tR = e.i(99852), tM = e.i(227909), tP = e.i(802150);
  let tL = [0, 1, 2, 4, 8], tF = ({ fill: e10, stroke: t10, strokeWidth: n10, onFillChange: i2, onStrokeChange: o2, onStrokeWidthChange: s2, analyticsSource: a2, showNoFillOption: l2 = false, hideStrokeWidth: c2 = false }) => {
    let u2 = n10 ?? 1;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(tu.f, { color: e10 ?? void 0, onColorChange: i2, analyticsSource: `${a2}Fill`, tokenContext: "fill", showNoFillOption: l2, icon: eI.nV, tooltipLabel: (0, r.jsx)(eM.O, { id: "wrok4H" }), tooltipAriaLabel: eP.X._({ id: "wrok4H" }) }), (0, r.jsx)(tu.f, { color: t10 ?? void 0, onColorChange: o2, analyticsSource: `${a2}Stroke`, tokenContext: "line", icon: eI.cE, tooltipLabel: (0, r.jsx)(eM.O, { id: "o_S4BG" }), tooltipAriaLabel: eP.X._({ id: "o_S4BG" }) }), !c2 && (0, r.jsxs)(tP.x, { isLazy: true, children: [(0, r.jsx)(eW.f, { placement: "top", label: (0, r.jsx)(eM.O, { id: "z8Jy6g" }), shouldWrapChildren: true, children: (0, r.jsx)(tP.R, { as: eF.f, variant: "toolbar", size: "sm", onMouseDown: H.E, rightIcon: (0, r.jsx)(e3.f, {}), "data-testid": "stroke-width-dropdown", children: (0, r.jsx)(eH.f, { icon: eI._X }) }) }), (0, r.jsx)(tP.i, { "data-in-editor-focus": true, children: tL.map((e11) => (0, r.jsx)(tP.z, { icon: u2 === e11 ? (0, r.jsx)(tM.f, { w: "1rem" }) : (0, r.jsx)(ez.f, { w: "1rem" }), onMouseDown: H.E, onClick: () => s2(e11), "data-testid": `stroke-width-${e11}`, children: 0 === e11 ? eP.X._({ id: "xrJEAC" }) : eP.X._({ id: "hwY41b", values: { widthPt: e11 } }) }, e11)) })] })] });
  }, tU = ({ editor: e10, selection: t10 }) => {
    let n10 = t10 instanceof tI.f, i2 = t10.$from.nodeAfter, o2 = !!i2?.attrs.flipH, s2 = !!i2?.attrs.flipV, a2 = (0, eR.f)((e11, r10, { refocusEditor: i3 = true } = {}) => {
      let o3 = t10.from, s3 = e11.chain().updateAttributesAtPos(o3, r10);
      n10 || (i3 ? s3.selectNodeAtPos(o3) : s3.setNodeSelection(o3)), i3 && s3.focus(), s3.run();
    }), l2 = i2?.attrs.strokeWidth === 0, c2 = (0, d.useCallback)((e11) => a2({ fill: e11, ...e11 === tT.f && l2 ? { strokeWidth: 1 } : {} }, { refocusEditor: false }), [l2, a2]), u2 = (0, d.useCallback)((e11) => a2({ stroke: e11, ...null !== e11 && l2 ? { strokeWidth: 1 } : {} }, { refocusEditor: false }), [l2, a2]), f2 = (0, d.useCallback)((e11) => a2({ strokeWidth: e11 }), [a2]), p2 = (0, tD.y)(i2), h2 = (0, eR.f)((e11, r10, { refocusEditor: o3 }) => {
      if (!i2 || !p2) return r10;
      let { x: s3, y: l3, w: c3, h: u3 } = i2.attrs, d2 = n10 ? null : (0, tA.z)(e11.view.nodeDOM(t10.from), t10.$from.parent.attrs.crop), f3 = d2 && ("h" === p2 ? { min: d2.minY, max: d2.maxY } : { min: d2.minX, max: d2.maxX }), h3 = (0, tD.v)({ x: s3, y: l3, w: c3, h: u3 }, p2, r10, f3), m3 = "h" in h3 ? h3.h : h3.w;
      return m3 !== i2.attrs[p2] && a2(h3, { refocusEditor: o3 }), m3;
    }), m2 = (0, t_.B)(i2), g2 = (0, d.useCallback)((e11, t11) => (a2({ strokeWidth: e11 }, t11), e11), [a2]), v2 = (0, eR.f)((e11) => {
      e11.commands.focus();
    }), x2 = (0, d.useCallback)(() => a2({ flipH: !o2 }), [o2, a2]), y2 = (0, d.useCallback)(() => a2({ flipV: !s2 }), [s2, a2]), b2 = (0, eR.f)((e11, t11) => {
      "front" === t11 ? e11.commands.bringToFront() : "forward" === t11 ? e11.commands.bringForward() : "backward" === t11 ? e11.commands.sendBackward() : e11.commands.sendToBack();
    }), k2 = (0, eR.f)((e11) => {
      n10 ? (0, ta.E)(e11.view) : e11.commands.deletePositionedBox();
    }), j2 = (0, eR.f)((e11) => {
      (0, ta.m)(e11.view);
    }), S2 = (0, eD.f)((e11) => (0, ta._)(e11.doc, t10.from)), C2 = (0, eD.f)((e11) => n10 && (0, ta.l)(e11.doc, t10.from)), w2 = i2?.type.name === "shape" ? i2 : null, E2 = !!w2?.attrs.locked, O2 = !C2 && (0, ts.I)(e10), T2 = !C2 && (0, ts.h)(e10), I2 = w2 ? [{ key: "fillStroke", inline: (0, r.jsx)(tF, { fill: w2.attrs.fill ?? null, stroke: w2.attrs.stroke ?? null, strokeWidth: w2.attrs.strokeWidth ?? null, onFillChange: c2, onStrokeChange: u2, onStrokeWidthChange: f2, analyticsSource: "Shape", showNoFillOption: true, hideStrokeWidth: m2 }) }, ...m2 ? [{ key: "lineWeight", inline: (0, r.jsx)(tR.X, { thickness: w2.attrs.strokeWidth ?? 1, onChange: g2, onDismiss: v2 }) }] : [], ...p2 ? [{ key: "arrowThickness", inline: (0, r.jsx)(tR.W, { thickness: w2.attrs[p2], min: tD.w, max: tD.$, disabled: C2, onChange: h2, onDismiss: v2 }) }] : [], { key: "flip", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { icon: eI.tg, label: (0, r.jsx)(eM.O, { id: "aqaGWk" }), onClick: x2, isActive: o2, testId: "shape-flip-horizontal" }), (0, r.jsx)(td.B, { icon: eI.Vd, label: (0, r.jsx)(eM.O, { id: "sKtxXR" }), onClick: y2, isActive: s2, testId: "shape-flip-vertical" })] }) }, { key: "layer", inline: (0, r.jsx)(tE.f, { editor: e10, onFront: () => b2("front"), onForward: () => b2("forward"), onBackward: () => b2("backward"), onBack: () => b2("back"), canMoveForward: O2, canMoveBackward: T2 }) }] : [];
    w2 && S2 && I2.push({ key: "lock", inline: (0, r.jsx)(td.B, { icon: eI.yG, label: E2 ? (0, r.jsx)(eM.O, { id: "VAOn4r" }) : (0, r.jsx)(eM.O, { id: "HD2Tiz" }), onClick: j2, isActive: E2, testId: "positioned-box-lock-toggle" }) });
    let { bar: A2, folded: D2 } = (0, tf.f)(I2);
    return w2 ? (0, r.jsxs)(L.f, { spacing: 1, alignItems: "center", children: [A2, (0, r.jsx)(eL.f, { selection: t10, handleDelete: k2, deleteDisabled: C2, showDuplicate: false, tools: D2 })] }) : null;
  };
  var tN = e.i(819113), tB = e.i(514146);
  let tz = /* @__PURE__ */ new Set(["blockNode", "button", "calloutBox", "chart", "divider", "drawing", "embed", "gallery", "graphic", "graphyChart", "grid", "gridItem", "htmlBlock", "label", "smartDiagram", "smartLayout", "smartLayoutCell", "tableFull", "text"]), tG = /* @__PURE__ */ new Set(["button", "calloutBox", "divider", "gridItem", "label", "tableFull"]), tX = /* @__PURE__ */ new Set(["blockquote", "toggle"]), tH = ({ editor: e10, selection: t10, getMenu: n10 }) => {
    let i2 = (0, N.f)(), o2 = (0, eO.M)({ editor: e10, selection: t10 }), s2 = (0, eR.f)((e11) => (0, tB.n)(e11)), a2 = (0, eR.f)((e11) => (0, tB.E)(e11)), l2 = (0, eR.f)((e11, t11) => {
      if (!(t11.target instanceof HTMLInputElement)) return;
      let { nativeEvent: n11 } = t11;
      n11 instanceof FocusEvent && n11.relatedTarget instanceof Node && e11.view.dom.contains(n11.relatedTarget) || (0, tB.d)(e11);
    }), c2 = (0, eR.f)((e11) => (0, tB.R)(e11)), u2 = (0, tB.x)(i2, t10), d2 = u2 ? (0, tB.f)(i2.doc, u2) : null, f2 = d2 ? n10({ editor: e10, state: i2, selection: d2 }) : null;
    if (!o2) return null;
    if (o2.lineWeight || !d2 || !f2 || !tz.has(f2.key)) return (0, r.jsx)(eO.p, { editor: e10, selection: t10 });
    let p2 = !tG.has(f2.key), h2 = tX.has(u2?.child.type.name ?? ""), m2 = { freeformControls: (0, r.jsxs)(r.Fragment, { children: [h2 && (0, r.jsxs)(r.Fragment, { children: [o2.textColor, o2.fontSize, o2.hAlign, o2.vAlign, (0, r.jsx)(G.m, {})] }), p2 && (0, r.jsxs)(r.Fragment, { children: [o2.fill, o2.backgroundImage, (0, r.jsx)(G.m, {})] }), !h2 && o2.vAlignHasEffect && o2.vAlign, o2.sizing, o2.layer, o2.resetDiagramPin, o2.lock] }), releaseBlockSelection: c2, deleteBox: o2.isLocked ? null : o2.deleteBox, duplicateBox: o2.isLocked ? null : o2.duplicateBox, addComment: o2.addComment }, g2 = f2.component;
    return (0, r.jsx)(tN.U, { value: m2, children: (0, r.jsx)(L.f, { spacing: 2, alignItems: "center", "data-child-menu": f2.key, onPointerDownCapture: a2, onKeyDownCapture: l2, onChangeCapture: l2, onBlurCapture: l2, onClickCapture: s2, onClick: c2, children: (0, r.jsx)(g2, { editor: e10, selection: d2 }) }) });
  };
  var tW = e.i(621012);
  let tq = ({ selection: e10 }) => {
    let t10 = (0, et.w)(e10.keyPath), n10 = e10.from, i2 = e10.node.attrs.data, o2 = t10 ? (0, et.Y)(i2, t10) : null, s2 = (0, eR.f)((e11) => {
      e11.commands.selectNodeAtPos(n10);
    }), a2 = (0, eR.f)((e11, r10) => {
      if (!t10) return;
      let i3 = e11.state.doc.nodeAt(n10);
      i3 && e11.view.dispatch(e11.state.tr.setNodeAttribute(n10, "data", (0, et.p)(i3.attrs.data, t10, r10)));
    }), { bar: l2, folded: c2 } = (0, tf.f)([{ key: "parent", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { label: eP.X._({ id: "yGxcio" }), icon: eI.p$, flipIcon: "horizontal", onClick: s2, testId: "smart-diagram-art-select-parent" }), (0, r.jsx)(G.m, {})] }) }, { key: "color", inline: (0, r.jsx)(tu.f, { color: o2 ?? void 0, onColorChange: a2, analyticsSource: "SmartDiagram" }) }]);
    return (0, r.jsxs)(L.f, { spacing: 2, alignItems: "center", children: [l2, c2 && (0, r.jsx)(tW.f, { tools: c2 })] });
  };
  e.i(734710);
  var tV = e.i(430378), t$ = e.i(78387), tY = e.i(639809), tK = e.i(47976), tZ = e.i(895059), tQ = e.i(235629), tJ = e.i(990272), t0 = e.i(601456), t1 = e.i(23894), t2 = e.i(623148), t4 = e.i(931126), t5 = e.i(30528), t3 = e.i(173328), t6 = e.i(774119), t8 = e.i(25747), t7 = e.i(399180);
  let t9 = ({ editor: e10, selection: t10 }) => {
    let n10 = t10.node, i2 = n10.attrs, { templateKey: o2, horizontalAlign: s2 } = i2, a2 = i2.data?.colorScheme ?? null, l2 = t10.from, c2 = (0, en.n)(i2.templateKey) ? 0 : i2.data?.step?.length ?? 0, { currentWorkspace: u2 } = (0, t8.G)(), f2 = (0, tZ.f)(), p2 = (0, d.useMemo)(() => (0, t0.A)(f2), [f2]), h2 = (0, d.useMemo)(() => (0, t0._)(), []), m2 = !!o2 && h2.includes(o2), g2 = !!o2 && p2.includes(o2) || m2, v2 = (0, en.n)(o2), x2 = (0, y.S)("diagramDrawingEditor"), b2 = (0, y.S)("swapMenu"), k2 = (0, eR.f)((e11) => {
      i2.id && (0, t3.f)(e11, i2.id, l2);
    }), { transformDiagramType: j2, isTransforming: S2 } = (0, tQ.f)({ editor: e10, docId: e10.gammaDocId || "", workspaceId: u2?.id || "" }), { min: C2, max: w2 } = (0, d.useMemo)(() => o2 ? (0, t6.k)(o2) : { min: 1, max: 5 }, [o2]), E2 = !!(0, t5.r)(n10) || (0, t5.E)(n10).some(Boolean), O2 = (0, eR.f)((e11) => {
      let t11 = (0, t5._)(e11.state.tr, l2);
      e11.view.dispatch(t11);
    }), T2 = (0, eR.f)((e11) => {
      let { view: t11 } = e11, r10 = t11.nodeDOM(l2), i3 = r10 instanceof HTMLElement ? r10.querySelector("[data-node-smart-diagram-testid]") ?? r10 : null, o3 = (0, t4.r)(n10, i3 ? (0, t1.s)(i3).width : void 0);
      if (!o3) return;
      let s3 = t11.state.tr;
      (0, t4.B)(s3, l2, { widthPt: o3, font: (0, t4.A)(i3) }) && t11.dispatch(s3);
    }), I2 = c2 < w2, A2 = c2 > C2, D2 = (0, eR.f)((e11) => {
      e11.commands.addDiagramStep(l2), tV.f.track(t$.o.SMART_DIAGRAM_STEPS_UPDATED, { templateKey: o2, action: "add", stepIndex: c2, totalSteps: c2 + 1 });
    }), _2 = (0, eR.f)((e11) => {
      e11.commands.removeDiagramStep(l2), tV.f.track(t$.o.SMART_DIAGRAM_STEPS_UPDATED, { templateKey: o2, action: "remove", stepIndex: c2 - 1, totalSteps: c2 - 1 });
    }), R2 = (0, eR.f)((e11, t11) => {
      e11.chain().updateAttributesAtPos(l2, { horizontalAlign: t11 }).selectNodeAtPos(l2).run(), tV.f.track(t$.o.SMART_DIAGRAM_ALIGNMENT_CHANGED, { templateKey: o2, alignmentType: t11 });
    }), M2 = (0, eR.f)((e11, t11) => {
      let n11 = i2.data || {};
      e11.commands.updateAttributesAtPos(l2, { data: (0, et.F)({ ...n11, colorScheme: t11 }), stepColorOverrides: {} }), tV.f.track(t$.o.SMART_DIAGRAM_COLOR_SCHEME_CHANGED, { templateKey: o2, previousColorScheme: a2, newColorScheme: t11 });
    }), P2 = (0, eR.f)((e11, t11) => {
      if (!o2) return;
      let r10 = (0, t2.g)(n10);
      j2({ sourceTemplateKey: o2, targetTemplateKey: t11, sourceData: { ...i2.data, step: (i2.data?.step ?? []).map((e12, t12) => ({ ...e12, text: r10[t12] || e12.text || e12.title || e12.label || "Item" })) }, onSuccess: (t12) => {
        let r11 = (0, tJ._)(t12.variant), i3 = r11?.defaultColorScheme, o3 = [], s3 = [];
        t12.data?.step && Array.isArray(t12.data.step) && t12.data.step.forEach((e12) => {
          o3.push(e12.text || e12.title || e12.label || "Item"), s3.push(e12.icon?.src ? e12.icon : null);
        });
        let a3 = (0, t2.f)(n10), l3 = s3.map((e12, t13) => e12 || a3[t13] || null), u3 = (0, t2.e)(n10), d2 = (0, t2.J)(n10), f3 = Array.isArray(t12.data?.general) ? t12.data.general.map((e12) => e12?.text || e12?.title || e12?.label || void 0) : void 0, p3 = o3.length || c2, h3 = (0, t2.P)(t12.variant, p3, o3, l3, u3, f3, void 0, void 0, d2);
        if (0 === h3.length) return;
        let m3 = e11.state.selection.from, g3 = e11.state.doc.nodeAt(m3);
        g3 && "smartDiagram" === g3.type.name && e11.chain().deleteRange({ from: m3, to: m3 + g3.nodeSize }).insertContentAt(m3, { type: "smartDiagram", attrs: { ...g3.attrs, templateKey: t12.variant, data: (0, et.F)({ ...t12.data, colorScheme: i3 }), stepColorOverrides: {}, emphasizedStepIndex: null }, content: h3 }).selectNodeAtPos(m3).run();
      } });
    }), F2 = (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { label: eP.X._({ id: "pUON-Q" }), icon: eI.TF, disabled: !A2, onClick: _2, testId: "smart-diagram-remove-step" }), (0, r.jsx)(td.B, { label: eP.X._({ id: "xK4Xoz" }), icon: eI.Im, disabled: !I2, onClick: D2, testId: "smart-diagram-add-step" })] }), U2 = [];
    v2 && x2 && i2.id && U2.push({ key: "editDrawing", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { label: eP.X._({ id: "d39NhI" }), icon: eI.Hz, onClick: k2, closesToolbarRow: true, testId: "smart-diagram-edit-drawing" }), (0, r.jsx)(G.m, {})] }) }), g2 && !(b2 && o2?.startsWith("parametric_")) && U2.push({ key: "layout", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(tK.f, { offerParametric: f2, selected: o2, availableTemplateKeys: m2 ? h2 : p2, isLoading: S2, onChange: P2, label: eP.X._({ id: "FRoFGK" }) }), (0, r.jsx)(G.m, {})] }) }), U2.push({ key: "align", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(t7.G, { currentAlign: s2 ?? void 0, onAlignChange: (e11) => R2(e11 ?? null) }), (0, r.jsx)(G.m, {})] }) }), o2 && !(0, en.n)(o2) && U2.push({ key: "colorScheme", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(tY.f, { selected: a2 ?? void 0, onChange: M2, steps: c2, templateKey: o2, isCondensed: true }), (0, r.jsx)(G.m, {})] }) }), (I2 || A2) && U2.push({ key: "steps", inline: F2 }), v2 ? (0, t4.j)(n10) && U2.push({ key: "resetLabels", inline: (0, r.jsx)(td.B, { label: eP.X._({ id: "D7sGYS" }), icon: eI.sF, onClick: T2, testId: "smart-diagram-reset-labels" }) }) : E2 && U2.push({ key: "resetLabels", inline: (0, r.jsx)(td.B, { label: eP.X._({ id: "D7sGYS" }), icon: eI.sF, onClick: O2, testId: "smart-diagram-reset-labels" }) });
    let { bar: N2, folded: B2 } = (0, tf.f)(U2);
    return (0, r.jsxs)(L.f, { spacing: 2, alignItems: "center", children: [N2, (0, r.jsx)(eL.f, { selection: t10, showComment: true, showDuplicate: false, tools: B2 })] });
  };
  var ne = e.i(575084), nt = e.i(429161);
  let nn = ({ selection: e10 }) => {
    let t10 = e10.node.attrs, n10 = e10.from, i2 = e10.context.stepIndex ?? 0, o2 = t10.data?.step?.length ?? 0, s2 = t10.stepColorOverrides?.[i2] ?? null, a2 = t10.emphasizedStepIndex === i2, l2 = (0, d.useCallback)(() => n10, [n10]), { updateStepAttrs: c2, addStep: u2, removeStep: f2, canAddStep: p2, canRemoveStep: h2 } = (0, nt.f)({ getPos: l2, attrs: t10, stepCount: o2 }), m2 = (0, eR.f)((e11) => {
      e11.commands.selectNodeAtPos(n10);
    }), g2 = (0, d.useCallback)((e11) => {
      c2(i2, { color: e11 });
    }, [c2, i2]), v2 = (0, d.useCallback)(() => {
      c2(i2, { isEmphasized: !a2 }), tV.f.track(t$.o.SMART_DIAGRAM_OPTION_UPDATED, { optionType: "elementEmphasis", previousValue: a2, newValue: !a2 });
    }, [c2, i2, a2]), { bar: x2, folded: y2 } = (0, tf.f)([{ key: "parent", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { label: eP.X._({ id: "yGxcio" }), icon: eI.p$, flipIcon: "horizontal", onClick: m2, testId: "smart-diagram-select-parent" }), (0, r.jsx)(G.m, {})] }) }, { key: "style", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(tu.f, { color: s2 ?? void 0, onColorChange: g2, analyticsSource: "SmartDiagram" }), (0, r.jsx)(td.B, { label: eP.X._({ id: "m1crrt" }), icon: a2 ? ne._b : eI._b, isActive: a2, onClick: v2, testId: "smart-diagram-emphasize-step" }), (0, r.jsx)(G.m, {})] }) }, { key: "addStep", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(td.B, { label: eP.X._({ id: "27Owzu" }), icon: eI._w, iconRotation: 270, disabled: !p2, onClick: () => u2(i2), testId: "smart-diagram-add-step-before" }), (0, r.jsx)(td.B, { label: eP.X._({ id: "ExGznc" }), icon: eI._w, iconRotation: 90, disabled: !p2, onClick: () => u2(i2 + 1), testId: "smart-diagram-add-step-after" }), (0, r.jsx)(G.m, {})] }) }]), b2 = (0, r.jsx)(td.B, { label: eP.X._({ id: "dWEN7w" }), icon: eI.LT, color: "red.500", disabled: !h2, onClick: () => f2(i2), testId: "smart-diagram-delete-step", menuItem: null !== y2 });
    return (0, r.jsxs)(L.f, { spacing: 2, alignItems: "center", children: [x2, y2 ? (0, r.jsx)(tW.f, { tools: y2, children: b2 }) : b2] });
  };
  var nr = e.i(755453), ni = e.i(973506), no = e.i(376556), ns = e.i(98707), na = e.i(267971), nl = e.i(45954), nc = e.i(427779);
  let nu = ({ editor: e10, selection: t10 }) => {
    let { node: n10, from: i2 } = t10, o2 = (0, nl.E)(t10.$from.parent) ? t10.$from.parent.attrs : null, { editImage: s2 } = (0, ns.p)({ getPos: () => i2 }), { setMediaDrawerSourceKeyAction: a2 } = (0, na.x)(), l2 = (0, d.useCallback)((e11) => {
      a2((0, ee.y)(), true), s2(e11, false);
    }, [s2, a2]), { addColumnBefore: c2, addColumnAfter: u2, canChangeFocusPoint: f2, hasImage: p2, imageSlot: h2, imageType: m2, addDirection: g2, parentVariant: v2, cellOptions: x2, handleDelete: b2, updateAttributes: k2, resetImage: j2 } = (0, ns.b)({ attrs: n10.attrs, parentAttrs: o2 }), { toggleSmartLayoutVariantPanel: S2 } = (0, nc.f)(), C2 = (0, y.S)("swapMenu"), w2 = (0, eR.f)((e11, t11) => {
      let n11 = (0, nr.findParentNodeClosestToPos)(t11, nl.E);
      if (!n11) return;
      let r10 = n11.pos, i3 = r10 + n11.node.nodeSize;
      e11.commands.selectParentNode(), S2({ override: "open", isResizable: false, props: { selectedSmartLayoutRange: { from: r10, to: i3 }, editor: e11, node: n11.node } });
    }), E2 = [{ key: "parent", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(ni.f, { label: eP.X._({ id: "NFoeBH" }) }), (0, r.jsx)(G.m, {})] }) }];
    f2 && E2.push({ key: "focusPoint", inline: (0, r.jsx)(no.f, { pos: i2, node: n10 }) }), "always" === h2 || p2 ? E2.push({ key: "editImage", inline: (0, r.jsx)(td.B, { label: "icon" === m2 ? (0, r.jsx)(eM.O, { id: "JE_4q_" }) : (0, r.jsx)(eM.O, { id: "9IrgTy" }), icon: "icon" === m2 ? eI.K$ : eI.Vq, onClick: l2, closesToolbarRow: true }) }) : "optional" === h2 && E2.push({ key: "addImage", inline: (0, r.jsx)(td.B, { label: "icon" === m2 ? (0, r.jsx)(eM.O, { id: "1SYZRR" }) : (0, r.jsx)(eM.O, { id: "pVb3uA" }), icon: "icon" === m2 ? eI.K$ : eI.t$, onClick: l2, closesToolbarRow: true }) }), p2 && E2.push({ key: "resetImage", inline: (0, r.jsx)(td.B, { label: "icon" === m2 ? (0, r.jsx)(eM.O, { id: "-4mjS6" }) : (0, r.jsx)(eM.O, { id: "EyVcag" }), icon: eI.tZ, color: "red.500", onClick: () => j2(i2) }) }), E2.push({ key: "addBefore", inline: (0, r.jsxs)(r.Fragment, { children: [("always" === h2 || p2) && (0, r.jsx)(G.m, {}), (0, r.jsx)(td.B, { label: eP.X._({ id: "w7mkyz" }), iconRotation: "bottom" === g2 ? void 0 : 270, icon: eI._w, onClick: () => c2(i2), testId: "add-col-before-button" })] }) }, { key: "addAfter", inline: (0, r.jsx)(td.B, { label: eP.X._({ id: "1e37Dl" }), icon: eI._w, iconRotation: "bottom" === g2 ? 180 : 90, onClick: () => u2(i2 + n10.nodeSize), testId: "add-col-after-button" }) }), v2?.cellOptions.length && E2.push({ key: "cellOptions", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(eT.f, { size: "sm", alignItems: "center", children: v2.cellOptions.map((o3) => {
      let s3 = n10.attrs;
      if (o3.checkEnabled && !o3.checkEnabled({ options: s3.options, attrs: s3 })) return null;
      let a3 = x2[o3.key] ?? o3.defaultValue?.({ ctx: "menu" });
      return o3.Control ? (0, r.jsx)(o3.Control, { value: a3, updateValue: (e11, n11, { track: r10 = true } = {}) => {
        k2(t10.from, { options: { ...x2, [o3.key]: e11 } }), r10 && tV.f.track(t$.o.SMART_LAYOUT_CELL_OPTION_UPDATED, { variantKey: v2.key, optionKey: o3.key, previousValue: a3, newValue: e11 });
      }, editor: e10, option: o3, pos: i2 }, o3.key) : null;
    }) })] }) }), C2 || E2.push({ key: "changeLayout", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(td.B, { label: eP.X._({ id: "vR68Ol" }), icon: eI.PJ, onClick: () => w2(t10.$from), closesToolbarRow: true, testId: "smart-layout-cell-change-layout" })] }) });
    let { bar: O2, folded: T2 } = (0, tf.f)(E2);
    return (0, r.jsxs)(eT.f, { spacing: 1, size: "sm", alignItems: "center", children: [O2, (0, r.jsx)(eL.f, { selection: t10, handleDelete: b2, showComment: true, tools: T2 })] });
  };
  var nd = e.i(892194);
  e.i(58124);
  var nf = e.i(865594), np = e.i(232278), nh = e.i(591378), nm = e.i(747355), ng = e.i(706923);
  let nv = ({ variant: e10, variantKey: t10, updateVariant: n10 }) => {
    let i2 = (0, nd.W)("gray.50", "elevation.4"), o2 = (0, d.useMemo)(() => {
      let e11 = (0, nm.H)(), o3 = e11.find((e12) => e12.variants.some((e13) => e13.variant.key === t10))?.family.key;
      return e11.map((e12) => {
        let s3 = o3 === e12.family.key;
        return { key: `family-${e12.family.key}`, label: e12.family.name(), icon: e12.family.icon, background: s3 ? i2 : void 0, items: e12.variants.map((e13) => {
          let o4 = e13.variant, s4 = t10 === o4.key;
          return { key: `variant-${o4.key}`, label: o4.name(), icon: s4 ? (0, r.jsx)(tM.f, {}) : (0, r.jsx)(eH.f, { fixedWidth: true, icon: o4.icon }), background: s4 ? i2 : void 0, onClick: () => n10(o4.key) };
        }) };
      });
    }, [t10, n10, i2]), s2 = (0, d.useRef)(null), { onContextMenu: a2, menuProps: l2 } = (0, np.F)(s2);
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(eF.f, { variant: "toolbar", rightIcon: (0, r.jsx)(e3.f, {}), leftIcon: (0, r.jsx)(eH.f, { icon: e10.icon, fixedWidth: true }), size: "sm", "data-testid": "smart-layout-variant-dropdown", onMouseDown: (e11) => a2(e11), ref: s2, children: e10.name() }), (0, r.jsx)(nf.f, { ...l2, menuItems: o2, size: "small", inEditorContext: true })] });
  }, nx = ({ editor: e10, selection: t10 }) => {
    let { node: n10 } = t10, { options: i2, variantKey: o2 } = n10.attrs, s2 = (0, ng.y)(o2), a2 = (0, nm.H)().find((e11) => e11.variants.some((e12) => e12.variant.key === o2)), { toggleSmartLayoutVariantPanel: l2 } = (0, nc.f)(), c2 = (0, y.S)("swapMenu"), u2 = !!a2 && !c2, f2 = (0, eR.f)((e11, n11) => {
      e11.commands.updateNestedAttributesAtPos(t10.from, n11);
    }), p2 = (0, eR.f)((e11, r10, i3) => {
      n10.forEach((n11, o3) => {
        e11.commands.updateNestedAttributesAtPos(t10.from + o3 + 1, { options: { ...n11.attrs.options, [r10]: i3 } });
      });
    }), h2 = (0, eR.f)((e11) => {
      l2({ override: "open", isResizable: false, props: { selectedSmartLayoutRange: { from: t10.from, to: t10.to }, editor: e11, node: n10 } });
    }), m2 = (0, d.useCallback)((e11) => {
      f2({ variantKey: e11 }), tV.f.track(t$.o.SMART_LAYOUT_VARIANT_CHANGED, { previousVariant: o2, newVariant: e11, method: "formatting-bar-dropdown" });
    }, [f2, o2]), g2 = n10.attrs, v2 = (0, nh.b)(g2), x2 = s2.options.filter((e11) => !e11.checkEnabled || e11.checkEnabled({ options: v2, attrs: g2, node: n10 })).map((e11) => {
      let t11 = i2[e11.key] ?? e11.defaultValue?.({ ctx: "menu" });
      return { option: e11, value: t11, updateValue: (n11, r10, { track: s3 = true } = {}) => {
        f2({ options: { ...i2, [e11.key]: n11 } }), r10 && p2(e11.key, n11), s3 && tV.f.track(t$.o.SMART_LAYOUT_OPTION_UPDATED, { variantKey: o2, optionKey: e11.key, previousValue: t11, newValue: n11, updateChildren: r10, method: "formatting-bar" });
      } };
    }), b2 = [];
    for (let { option: t11, value: n11, updateValue: i3 } of (u2 && b2.push({ key: "variant", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nv, { variant: s2, variantKey: o2, updateVariant: m2 }), (0, r.jsx)(G.m, {})] }) }), x2)) "horizontalAlign" === t11.key ? b2.push({ key: t11.key, inline: (0, r.jsx)(t7.G, { currentAlign: n11 ?? void 0, onAlignChange: (e11) => i3(e11 ?? null) }) }) : t11.Control && b2.push({ key: t11.key, inline: (0, r.jsx)(t11.Control, { value: n11, updateValue: i3, editor: e10, option: t11 }) });
    u2 && b2.push({ key: "changeLayout", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(td.B, { label: eP.X._({ id: "vR68Ol" }), icon: eI.PJ, onClick: h2, closesToolbarRow: true, testId: "smart-layout-change-layout" })] }) });
    let { bar: k2, folded: j2 } = (0, tf.f)(b2, o2);
    return (0, r.jsxs)(L.f, { spacing: 2, alignItems: "center", children: [k2, (0, r.jsx)(eL.f, { selection: t10, showComment: true, showDuplicate: false, tools: j2 })] });
  };
  var ny = e.i(721455), nb = e.i(148318), nk = e.i(182895), nj = e.i(704273), nS = e.i(259658), nC = e.i(500425), nw = e.i(207518), nE = e.i(826480), nO = e.i(616396), nT = e.i(549022), nI = e.i(190946), nA = e.i(802105);
  let nD = ({ selection: e10, target: t10 }) => {
    let n10 = (0, nI.e)(e10), o2 = n10?.table.attrs, s2 = "cells" === t10 ? (0, nA.E)(e10) : null, a2 = "table" === t10 ? { borders: (0, nO.f)(o2?.borders, o2?.tableStyle), style: o2?.borderStyle ?? "solid", color: o2?.borderColor ?? null } : { borders: s2?.lines ?? "none", style: s2?.style ?? "solid", color: s2?.color ?? null }, l2 = (0, eR.f)((e11, n11, r10 = true) => {
      let { borders: i2, style: o3, color: s3 } = n11, a3 = r10 ? e11.chain().focus() : e11.chain();
      "cells" === t10 ? a3.setTableCellOutline("none" === i2 ? null : { lines: i2, style: o3, color: s3 }) : (a3.setTableBorders(i2).setTableBorderLine({ style: o3, color: s3 }), "none" === i2 && a3.setTableCellOutline(null)), a3.run();
    }), c2 = "none" !== a2.borders ? a2.borders : "table" === t10 ? "all" : "outer", u2 = (0, e6.y)(), d2 = n10 ? n10.bottom - n10.top : 0, f2 = n10 ? n10.right - n10.left : 0, p2 = [{ value: "none", label: eP.X._({ id: "_37H6S" }) }, { value: "outer", label: eP.X._({ id: "qnk1eO" }) }, { value: "rows", label: eP.X._({ id: "k9ISGK" }), isDisabled: d2 < 2 }, { value: "cols", label: eP.X._({ id: "j6fAGj" }), isDisabled: f2 < 2 }, { value: "all", label: eP.X._({ id: "VUNaJk" }) }], h2 = [{ value: "solid", label: eP.X._({ id: "hiuD-O" }) }, { value: "dashed", label: eP.X._({ id: "JdU1uu" }) }, { value: "dotted", label: eP.X._({ id: "VcVeUu" }) }];
    return (0, r.jsxs)(ny.k, { isLazy: true, closeOnSelect: false, onClose: u2, children: [(0, r.jsx)(eW.f, { placement: "top", label: "table" === t10 ? (0, r.jsx)(eM.O, { id: "hzkN0B" }) : (0, r.jsx)(eM.O, { id: "1l02Ay" }), children: (0, r.jsx)(nb.f, { as: eF.f, variant: "toolbar", rightIcon: (0, r.jsx)(e3.f, {}), onMouseDown: H.E, size: "sm", "data-testid": "table" === t10 ? "table-borders-button" : "table-cell-borders-button", children: (0, r.jsx)(eH.f, { icon: eI.wE }) }) }), (0, r.jsxs)(nj.f, { overflow: "hidden", "data-in-editor-focus": true, children: [(0, r.jsx)(nS.f, { type: "radio", value: a2.borders, children: p2.map((e11) => (0, r.jsx)(nk.f, { value: e11.value, isDisabled: e11.isDisabled, onClick: () => l2({ ...a2, borders: e11.value }), children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: ((e12) => {
      switch (e12) {
        case "none":
          return ne.xQ;
        case "outer":
          return eI.wE;
        case "rows":
          return nC.fE;
        case "cols":
          return nC.Dx;
        case "all":
          return ne.sF;
      }
    })(e11.value), fixedWidth: true }), (0, r.jsx)("span", { children: e11.label })] }) }, e11.value)) }), (0, r.jsx)(nE.f, {}), (0, r.jsx)(nS.f, { type: "radio", value: a2.style, children: h2.map((e11) => (0, r.jsx)(nk.f, { value: e11.value, onClick: () => l2({ ...a2, borders: c2, style: e11.value }), children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(i.f, { as: "span", w: 5, borderTopWidth: "2px", borderTopStyle: e11.value, borderTopColor: "currentColor" }), (0, r.jsx)("span", { children: e11.label })] }) }, e11.value)) }), (0, r.jsx)(nE.f, {}), (0, r.jsx)(nT.f, { currentColor: a2.color, onColorChange: (e11) => {
      ("none" !== a2.borders || null !== e11) && l2({ ...a2, borders: c2, color: e11 }, false);
    }, source: "TableBorders" })] })] });
  };
  var n_ = e.i(777693), nR = e.i(350831), nM = e.i(628888), nP = e.i(891020), nL = e.i(511756), nF = e.i(265304), nU = e.i(965214), nN = e.i(606004), nB = e.i(463330), nz = e.i(395367), nG = e.i(714136), nX = e.i(680266), nH = e.i(864935), nW = e.i(257199);
  let nq = ["1", "1.15", "1.5", "2"], nV = "default", n$ = (e10, t10, n10) => {
    t10.ranges.forEach(({ $from: t11, $to: r10 }) => {
      e10.nodesBetween(t11.pos, r10.pos, (e11, t12) => {
        if ("footnote" === e11.type.name) return false;
        e11.isTextblock && "toggleSummary" !== e11.type.name && e11.type.spec.attrs?.lineHeight && n10(e11, t12);
      });
    });
  }, nY = ({ editor: e10, selection: t10 }) => {
    let n10 = (0, eD.f)((e11) => {
      if (!(0, tr.T)(e11.doc)) return false;
      let n11 = false;
      return n$(e11.doc, (0, e8.i)(t10, e11), () => {
        n11 = true;
      }), n11;
    }), i2 = (0, eD.f)((e11) => {
      var n11;
      let r10;
      return n11 = (0, e8.i)(t10, e11), r10 = /* @__PURE__ */ new Set(), n$(e11.doc, n11, (e12) => {
        var t11;
        r10.add(null == (t11 = e12.attrs.lineHeight) ? nV : nq.find((e13) => Number(e13) === Number(t11)) ?? t11);
      }), 1 === r10.size ? [...r10][0] : null;
    }), o2 = (0, eR.f)((e11, n11) => {
      var r10, i3, o3;
      let { state: s2 } = e11, a2 = (r10 = s2.tr, i3 = (0, e8.i)(t10, s2), o3 = n11 === nV ? null : n11, n$(r10.doc, i3, (e12, t11) => {
        e12.attrs.lineHeight !== o3 && (r10.setNodeAttribute(t11, "lineHeight", o3), r10.setMeta("annotationEvent", { type: "update-node-attrs", pos: t11 }));
      }), r10);
      a2.docChanged && e11.view.dispatch(a2);
    });
    return n10 ? (0, r.jsx)(nW.f, { editor: e10, icon: eI._X, label: eP.X._({ id: "Pp8Ba_" }), testId: "lineSpacingSelect", children: (0, r.jsxs)(nS.f, { type: "radio", value: i2 ?? "", children: [(0, r.jsx)(nk.f, { value: nV, onClick: () => o2(nV), "data-testid": "lineSpacing-default", children: eP.X._({ id: "ovBPCi" }) }), nq.map((e11) => (0, r.jsx)(nk.f, { value: e11, onClick: () => o2(e11), "data-testid": `lineSpacing-${e11}`, children: e11.includes(".") ? e11 : `${e11}.0` }, e11))] }) }) : null;
  };
  var nK = e.i(530521), nZ = e.i(78608), nQ = e.i(572383), nJ = e.i(80192), n0 = e.i(157048), n1 = e.i(398358), n2 = e.i(761657), n4 = e.i(977581);
  let n5 = ({ editor: e10, selection: t10 }) => {
    let { isInOfflineMode: n10 } = (0, nN.f)(), i2 = (0, n0.f)(), o2 = (0, k.g)(e4.UK), { bodyFont: s2, headingFont: a2, fonts: l2 } = o2, c2 = `"${(0, eZ.f)(l2, s2) || eV.w.bodyFont}"`, u2 = `"${(0, eZ.f)(l2, a2) || eV.w.headingFont}"`, f2 = o2.config.roleStyles, p2 = f2?.subheading?.font ? (0, eZ.f)(l2, f2.subheading.font) : void 0, h2 = p2 ? `"${p2}"` : u2, m2 = f2?.display?.font ? (0, eZ.f)(l2, f2.display.font) : void 0, g2 = m2 ? `"${m2}"` : u2, v2 = (0, eD.f)((e11) => (0, tr.T)(e11.doc)), x2 = (0, nK.s)("colors", (0, nd.W)("white", "titanium.950")), y2 = (0, nd.W)("gray.400", "gray.500"), b2 = (0, d.useMemo)(() => (0, nQ.V)(o2, x2), [o2, x2]), j2 = (e11) => {
      if ("eyebrow" === e11) return { color: b2.eyebrowColorSolid, textTransform: f2?.eyebrow?.transform ?? "uppercase", fontStyle: f2?.eyebrow?.italic ? "italic" : "normal", fontWeight: 600, letterSpacing: "0.06em" };
      if ("caption" === e11) return { color: b2.captionColorSolid, textTransform: f2?.caption?.transform ?? "none", fontStyle: f2?.caption?.italic ? "italic" : "normal" };
      if ((0, e1.S)(e11)) {
        let e12 = f2?.subheading;
        if (!e12) return;
        return { textTransform: e12.transform ?? o2.config.headingTransform ?? "none", fontStyle: e12.italic ? "italic" : "normal" };
      }
    }, S2 = (0, eR.f)((e11, t11) => {
      e11.chain().focus().setFontSize(t11).run();
    }), C2 = (e11) => (0, e8.i)(t10, e11), w2 = (0, eD.f)((e11) => (0, n4.V)(e11, "heading", C2(e11))), E2 = (0, eD.f)((e11) => (0, n4.V)(e11, "title", C2(e11))), O2 = (0, eD.f)((e11) => (0, n4.V)(e11, "body", C2(e11))), T2 = (0, d.useCallback)(() => {
      (0, nJ.w)({ theme: o2, themeEditAction: i2, source: "text_size_menu" });
    }, [o2, i2]), I2 = (0, eD.f)((e11) => (0, e0.Q)(e11, C2(e11)));
    if (!O2 && !w2 && !E2) return null;
    let A2 = null != I2 && !(I2 in (0, n2.u)()), D2 = (0, e1.A)(I2 ?? "default") || (0, e1.A)("default"), _2 = (e11) => `${Math.sqrt(e11)}em`, R2 = (0, n1.b)(e10), M2 = !!e10.extensionManager.extensions.find((e11) => "slashMenu" === e11.name);
    return (0, r.jsxs)(ny.k, { closeOnSelect: true, isLazy: true, onClose: () => (0, e6.U)(e10), children: [(0, r.jsx)(eW.f, { placement: "top", label: eP.X._({ id: "LHlDHs" }), children: (0, r.jsx)(nb.f, { size: "sm", as: eF.f, leftIcon: (0, r.jsx)(eH.f, { icon: eI.yy, fixedWidth: true }), rightIcon: (0, r.jsx)(e3.f, {}), variant: "toolbar", children: (0, r.jsx)(ez.f, { as: "span", display: "block", w: "16", me: -1, textAlign: "start", lineHeight: "short", isTruncated: true, children: null === I2 ? (0, r.jsx)(eM.O, { id: "n3FkID" }) : "default" === I2 ? (0, r.jsx)(eM.O, { id: "dgSVPF" }) : A2 ? I2 : D2.label }) }) }), (0, r.jsxs)(nj.f, { maxH: "min(60em, 45vh)", overflowY: "auto", minW: "260px", children: [(0, r.jsxs)(L.f, { px: 3, pb: 1, justifyContent: "space-between", children: [(0, r.jsx)(nZ.f, { children: (0, r.jsx)(eM.O, { id: "LHlDHs" }) }), "disabled" !== i2 && (0, r.jsx)(eF.f, { variant: "link", fontSize: "sm", onClick: T2, isDisabled: n10, children: (0, r.jsx)(eM.O, { id: "K3-wBn" }) })] }), A2 && (0, r.jsx)(nS.f, { type: "radio", value: I2, children: (0, r.jsx)(nk.f, { value: I2, isDisabled: true, children: (0, r.jsx)(L.f, { children: (0, r.jsx)(ez.f, { fontFamily: c2, children: (0, r.jsx)(eM.O, { id: "HRK11k", values: { currentSize: I2 } }) }) }) }) }), O2 && (0, r.jsx)(nS.f, { type: "radio", value: I2 ?? "", children: (0, n2.q)().filter(([e11, t11]) => (!R2 || "default" === e11) && (!t11.tierOnly || !!v2)).map(([e11, { label: t11, size: n11, flagged: i3, shortcut: o3, roleKey: s3 }]) => {
      let a3 = (0, e1.E)(M2, o3);
      return (0, r.jsx)(nk.f, { value: e11, onClick: () => S2(e11), children: (0, r.jsxs)(L.f, { children: [(0, r.jsx)(ez.f, { fontFamily: c2, fontSize: _2(n11), ...j2(s3), children: t11 }), a3 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(F.f, {}), (0, r.jsx)(ez.f, { color: y2, children: o3 })] })] }) }, e11);
    }) }), w2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nE.f, {}), (0, r.jsx)(nS.f, { type: "radio", value: I2 ?? "", children: (0, n2.k)().filter(([, e11]) => !e11.tierOnly || v2).sort(([, e11], [, t11]) => {
      let n11 = +!!e11.tierOnly, r10 = +!!t11.tierOnly;
      return n11 !== r10 ? n11 - r10 : (t11.level ?? 0) - (e11.level ?? 0);
    }).map(([e11, { label: t11, size: n11, shortcut: i3, roleKey: o3 }]) => {
      let s3 = (0, e1.E)(M2, i3);
      return (0, r.jsx)(nk.f, { value: e11, onClick: () => S2(e11), children: (0, r.jsxs)(L.f, { children: [(0, r.jsx)(ez.f, { fontSize: _2(n11), fontWeight: "bold", fontFamily: (0, e1.S)(o3) ? h2 : u2, ...j2(o3), children: t11 }), s3 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(F.f, {}), (0, r.jsx)(ez.f, { color: y2, children: i3 })] })] }) }, e11);
    }) })] }), E2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nE.f, {}), (0, r.jsx)(nS.f, { type: "radio", value: I2 ?? "", children: (0, n2.v)().map(([e11, { label: t11, size: n11, shortcut: i3 }]) => {
      let o3 = (0, e1.E)(M2, i3);
      return (0, r.jsx)(nk.f, { value: e11, onClick: () => S2(e11), children: (0, r.jsxs)(L.f, { children: [(0, r.jsx)(ez.f, { fontSize: _2(n11), fontWeight: "bold", fontFamily: g2, children: t11 }), o3 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(F.f, {}), (0, r.jsx)(ez.f, { color: y2, children: i3 })] })] }) }, e11);
    }) })] })] })] });
  };
  var n3 = e.i(443179);
  let n6 = ["bold", "italic", "underline", "strike", "link"], n8 = ["code", "footnote"], n7 = ["numbered", "bullet", "todo"], n9 = /* @__PURE__ */ new Set(["link"]), re = ({ editor: e10, selection: t10, filterBy: n10, collapseItems: i2 = [], menuItems: o2, pinnedAction: s2, stylingTarget: a2 }) => {
    let { isInOfflineMode: l2 } = (0, nN.f)(), c2 = (0, k.g)(e4.Uf), u2 = (0, tN.H)(), f2 = (0, y.S)("contentFontPickerEnabled"), p2 = t10.empty, h2 = "rtl" === (0, nH.l)(e10.state, t10) ? "alignRight" : "alignLeft", m2 = (0, eR.f)((e11, t11) => {
      t11(e11);
    }), g2 = nz.H.flat(), v2 = (r10) => {
      let i3 = g2.find((e11) => e11.key === r10);
      if (!(!i3 || n10 && "comment" !== r10 && !i3[n10] || (0, nz.h)(e10, i3, l2, t10))) return i3;
    }, x2 = (e11) => {
      let t11 = v2(e11);
      return t11 ? b2(t11) : null;
    }, b2 = (n11) => {
      let { key: i3, name: o3, shortcut: s3, icon: a3, mark: l3, node: c3, checkActive: u3, apply: d2 } = n11, f3 = p2 && n9.has(i3), h3 = d2 || (l3 ? (e11) => e11.chain().toggleMark(l3).focus().run() : () => {
      }), g3 = u3 ? u3(e10, t10) : l3 ? e10.isActive(l3) : c3 ? e10.isActive(c3) : void 0;
      return (0, r.jsx)(td.B, { label: o3(), shortcut: s3, isActive: g3, disabled: f3, onClick: () => m2(h3), icon: a3, testId: i3 }, i3);
    }, j2 = n6.map(x2).filter((e11) => null !== e11), S2 = n8.map(x2).filter((e11) => null !== e11), C2 = n7.map(v2).filter((e11) => void 0 !== e11), w2 = C2.find((n11) => n11.checkActive?.(e10, t10)), E2 = v2("alignText"), O2 = v2("textColor"), T2 = !c2 && x2("comment"), I2 = void 0 === a2 ? (0, nX.d)(t10) : a2, A2 = (0, nG.w)(I2), D2 = [{ key: "textStyles", inline: (0, r.jsx)(eT.f, { size: "sm", onMouseDown: H.E, children: (0, r.jsx)(n5, { editor: e10, selection: t10 }) }, "textStyles") }];
    f2 && D2.push({ key: "fontFamily", inline: (0, r.jsx)(eT.f, { size: "sm", onMouseDown: H.E, children: (0, r.jsx)(tt, { selection: t10 }) }, "fontFamily") }), D2.push({ key: "fontSize", inline: (0, r.jsx)(eT.f, { spacing: 0, size: "sm", ms: 0.5, me: 1.5, onMouseDown: H.E, children: (0, r.jsx)(tn.B, { selection: t10 }) }, "fontSize") }), O2 && D2.push({ key: "color", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsxs)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, children: [(0, r.jsx)(n3.J, { selection: t10 }), (0, r.jsx)(n3.g, { selection: t10 })] }, "color")] }) }), j2.length > 0 && D2.push({ key: "marks", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, children: j2 }, "marks")] }) }), E2 && D2.push({ key: "align", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(nB.f, { editor: e10, shortcut: E2.shortcut, icon: (() => {
      let t11 = nH.k.find((t12) => t12.alignment === (0, nH.q)(e10.state));
      if (t11) return t11.icon;
      let n11 = nH.k.find((e11) => e11.key === h2);
      return n11?.icon || eI.nD;
    })(), testId: "alignText", label: E2.name() })] }) }), n10 || D2.push({ key: "lineSpacing", inline: (0, r.jsx)(nY, { editor: e10, selection: t10 }) }), C2.length > 0 && D2.push({ key: "list", inline: (0, r.jsx)(nW.f, { editor: e10, icon: w2?.icon ?? C2[0].icon, label: eP.X._({ id: "2BBAbc" }), testId: "listSelect", children: C2.map(b2) }) });
    let _2 = [...D2, ...i2];
    S2.length > 0 && _2.push({ key: "secondaryMarks", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, children: S2 }, "secondaryMarks")] }) });
    let { inline: R2, folded: M2 } = (0, tf.f)(_2), P2 = [...A2 ? [(0, r.jsx)(nG.a, { target: I2 }, "removeFormatting")] : []], L2 = P2.length > 0, F2 = (M2 || o2 || 1 !== P2.length ? null : P2[0]) ?? ((L2 || o2 || M2) && (0, r.jsxs)(tW.f, { label: o2 ? eP.X._({ id: "3Siwmw" }) : eP.X._({ id: "6YmZsV" }), testId: "moreFormatting", tools: M2, children: [P2, o2 && L2 && (0, r.jsx)(G.m, {}), o2] }));
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, _empty: { display: "none" }, children: [R2.textStyles, R2.fontFamily] }, "text"), R2.fontSize, R2.color, R2.marks, (0, r.jsxs)(eT.f, { spacing: 0, size: "sm", alignItems: "center", onMouseDown: H.E, _empty: { display: "none" }, sx: { [`& > .${G.r}`]: { marginEnd: 1 } }, children: [R2.align, R2.lineSpacing, R2.list] }, "align"), R2.secondaryMarks, i2.map((e11) => (0, r.jsx)(d.Fragment, { children: R2[e11.key] }, e11.key)), u2 ? (0, r.jsx)(tN.Y, { box: u2, tools: M2, pinnedAction: s2, moreItems: (0, r.jsxs)(r.Fragment, { children: [P2, o2 && L2 && (0, r.jsx)(G.m, {}), o2] }) }) : (0, r.jsxs)(r.Fragment, { children: [(F2 || T2 || s2) && (0, r.jsx)(G.m, {}), (0, r.jsxs)(eT.f, { spacing: 0, size: "sm", onMouseDown: H.E, _empty: { display: "none" }, children: [F2, T2, s2] }, "actions")] })] });
  }, rt = ({ selection: e10, tableNode: t10 }) => {
    let n10 = t10?.attrs, i2 = (0, nw.f)(n10?.striped, n10?.tableStyle), o2 = !!n10?.headerRow, s2 = !!n10?.headerColumn, a2 = (0, eR.f)((e11) => e11.commands.toggleTableStriped()), l2 = (0, eR.f)((e11) => e11.commands.toggleTableHeaderRow()), c2 = (0, eR.f)((e11) => e11.commands.toggleTableHeaderColumn());
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(nD, { selection: e10, target: "table" }), (0, r.jsx)(td.B, { label: (0, r.jsx)(eM.O, { id: "qi2pjO" }), icon: nM.f, isActive: i2, onClick: a2, testId: "table-striped-button" }), (0, r.jsx)(td.B, { label: (0, r.jsx)(eM.O, { id: "Gi0VDy" }), icon: nC.fE, isActive: o2, onClick: l2, testId: "table-header-row-button" }), (0, r.jsx)(td.B, { label: (0, r.jsx)(eM.O, { id: "XckaIr" }), icon: nC.Dx, isActive: s2, onClick: c2, testId: "table-header-col-button" })] });
  }, rn = ({ editor: e10, tableNode: t10 }) => {
    let n10 = (0, eR.f)((e11, t11) => e11.commands.setTableStyle(t11)), i2 = t10?.attrs.tableStyle || "striped";
    return (0, r.jsxs)(ny.k, { isLazy: true, onClose: () => (0, e6.U)(e10), children: [(0, r.jsx)(eW.f, { placement: "top", label: (0, r.jsx)(eM.O, { id: "p81m8h" }), children: (0, r.jsx)(nb.f, { as: eF.f, variant: "toolbar", rightIcon: (0, r.jsx)(e3.f, {}), onMouseDown: H.E, size: "sm", "data-testid": "table-style-button", children: (0, r.jsx)(eH.f, { icon: ((e11) => {
      switch (e11) {
        case "striped":
          return nM.f;
        case "bordered":
          return ne.sF;
        case "horizontal":
          return nC.fE;
        case "vertical":
          return nC.Dx;
        case "none":
          return ne.xQ;
        case "outer":
          return eI.wE;
      }
    })(i2), transform: "striped" === i2 ? "grow-7" : void 0 }) }) }), (0, r.jsx)(nj.f, { children: (0, r.jsxs)(nS.f, { type: "radio", value: i2, onChange: (e11) => n10(e11), children: [(0, r.jsx)(nk.f, { value: "striped", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: nM.f, transform: "grow-7", fixedWidth: true }), (0, r.jsx)(eM.O, { id: "0lzbCy" })] }) }), (0, r.jsx)(nk.f, { value: "bordered", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: ne.sF, fixedWidth: true }), (0, r.jsx)(eM.O, { id: "i-1Ogj" })] }) }), (0, r.jsx)(nk.f, { value: "horizontal", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: nC.fE, fixedWidth: true }), (0, r.jsx)(eM.O, { id: "Ngg5LS" })] }) }), (0, r.jsx)(nk.f, { value: "vertical", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: nC.Dx, fixedWidth: true }), (0, r.jsx)(eM.O, { id: "EMfuF8" })] }) }), (0, r.jsx)(nk.f, { value: "outer", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: eI.wE, fixedWidth: true }), (0, r.jsx)(eM.O, { id: "Hbid8p" })] }) }), (0, r.jsx)(nk.f, { value: "none", children: (0, r.jsxs)(L.f, { spacing: 2, children: [(0, r.jsx)(eH.f, { icon: ne.xQ, fixedWidth: true }), (0, r.jsx)(eM.O, { id: "Ris9h8" })] }) })] }) })] });
  }, rr = (e10) => {
    let t10 = Math.min(e10.$anchorCell.pos, e10.$headCell.pos), n10 = Math.max(e10.$anchorCell.pos, e10.$headCell.pos), r10 = (0, eR.f)((e11) => e11.chain().focus().deleteRow().run()), i2 = (0, eR.f)((e11) => {
      e11.commands.addRowBefore(), requestAnimationFrame(() => {
        e11.commands.focus(t10);
      });
    }), o2 = (0, eR.f)((e11) => {
      e11.commands.addRowAfter(), requestAnimationFrame(() => {
        e11.chain().focus(n10).goToNextCell().run();
      });
    }), s2 = (0, eR.f)((e11) => {
      e11.commands.deleteColumn(), requestAnimationFrame(() => {
        e11.commands.focus(t10);
      });
    }), a2 = (0, eR.f)((e11) => {
      let { left: n11 } = (0, nI.e)(e11.state.selection) || {};
      e11.commands.addColumnBefore(n11 ?? 0), requestAnimationFrame(() => {
        e11.commands.focus(t10);
      });
    }), l2 = (0, eR.f)((e11) => {
      let { left: n11 } = (0, nI.e)(e11.state.selection) || {};
      e11.commands.addColumnAfter(n11 ?? 0), requestAnimationFrame(() => {
        e11.chain().focus(t10).goToNextCell().run();
      });
    });
    return { deleteRow: r10, addRowBefore: i2, addRowAfter: o2, deleteColumn: s2, addColumnBefore: a2, addColumnAfter: l2, deleteTable: (0, eR.f)((e11) => e11.chain().focus().deleteTable().run()), equalizeColumns: (0, eR.f)((e11) => e11.commands.equalizeColumns()) };
  }, ri = nR.f.enabledForTables, ro = ({ editor: e10, selection: t10 }) => {
    let n10 = (0, tr.T)(e10.state.doc), i2 = (0, nr.findParentNode)(nF.b)(t10), { deleteTable: o2, equalizeColumns: s2 } = rr(t10), a2 = (0, tN.H)();
    return (0, r.jsx)(re, { editor: e10, selection: t10, filterBy: ri, stylingTarget: i2 ?? null, collapseItems: [{ key: "cellBackground", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(n_.f, { editor: e10, selection: t10 })] }) }, { key: "style", inline: n10 ? (0, r.jsx)(L.f, { spacing: 1, children: (0, r.jsx)(rt, { selection: t10, tableNode: i2?.node }) }) : (0, r.jsx)(rn, { editor: e10, tableNode: i2?.node }) }, { key: "equalize", inline: (0, r.jsx)(td.B, { label: (0, r.jsx)(eM.O, { id: "SOkhdm" }), icon: eI.MD, onClick: s2, testId: "equalize-columns-button" }) }], menuItems: !a2 && (0, r.jsx)(td.B, { menuItem: true, label: eP.X._({ id: "HSI88F" }), icon: eI.LT, onClick: o2, color: "red.500", testId: "delete-table-button" }) });
  }, rs = ({ editor: e10, selection: t10 }) => {
    let n10 = (0, tr.T)(e10.state.doc), { deleteRow: i2, addRowBefore: o2, addRowAfter: s2, deleteColumn: a2, addColumnBefore: l2, addColumnAfter: c2 } = rr(t10), u2 = (0, nL.f)(e10.schema, t10), d2 = e10.can().mergeCells(), f2 = e10.can().splitCell(), p2 = (0, eR.f)((e11) => e11.chain().focus().mergeCells().run()), h2 = (0, eR.f)((e11) => e11.chain().focus().splitCell().run()), m2 = t10.isRowSelection(), g2 = t10.isColSelection(), v2 = !g2 || m2, x2 = !m2 || g2, y2 = [{ id: "add-row-before-button", label: eP.X._({ id: "1ct6G_" }), onClick: o2 }, { id: "add-row-after-button", label: eP.X._({ id: "JUmxSq" }), rotation: 180, onClick: s2 }], b2 = [{ id: "add-col-before-button", label: eP.X._({ id: "mwcRkO" }), rotation: 270, isDisabled: !u2, onClick: l2 }, { id: "add-col-after-button", label: eP.X._({ id: "_93cy4" }), rotation: 90, isDisabled: !u2, onClick: c2 }], k2 = [...v2 ? [{ id: "delete-row-menu-item", label: eP.X._({ id: "0cspe_" }), icon: nP.t, color: "red.500", onClick: i2 }] : [], ...x2 ? [{ id: "delete-col-menu-item", label: eP.X._({ id: "GAohqx" }), icon: nP.C, color: "red.500", onClick: a2 }] : []], j2 = [...v2 ? y2 : [], ...x2 ? b2 : [], ...k2.map((e11, t11) => ({ ...e11, dividerBefore: 0 === t11 }))], S2 = m2 === g2 ? null : m2 ? "row" : "column";
    return (0, r.jsx)(re, { editor: e10, selection: t10, filterBy: ri, collapseItems: [{ key: "cellBackground", inline: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(n_.f, { editor: e10, selection: t10 })] }) }, ...n10 ? [{ key: "cellBorders", inline: (0, r.jsx)(nD, { selection: t10, target: "cells" }) }] : [], { key: "structure", inline: (0, r.jsx)(nU.f, { editor: e10, testId: "table-structure-menu", actions: j2 }) }], menuItems: (d2 || f2) && (0, r.jsxs)(r.Fragment, { children: [d2 && (0, r.jsx)(td.B, { menuItem: true, label: eP.X._({ id: "OPT6vZ" }), icon: eI.Oa, onClick: p2, testId: "merge-cells-button" }), f2 && (0, r.jsx)(td.B, { menuItem: true, label: eP.X._({ id: "oRXPxP" }), icon: eI.$P, onClick: h2, testId: "split-cell-button" })] }), pinnedAction: S2 && (0, r.jsx)(td.B, { label: "row" === S2 ? eP.X._({ id: "0cspe_" }) : eP.X._({ id: "GAohqx" }), icon: eI.LT, onClick: "row" === S2 ? i2 : a2, color: "red.500", testId: "row" === S2 ? "delete-row-button" : "delete-col-button" }) });
  }, ra = ({ editor: e10, selection: t10 }) => t10 instanceof er.f ? (0, r.jsx)(ro, { editor: e10, selection: t10 }) : null, rl = ({ editor: e10, selection: t10 }) => t10 instanceof er.f ? (0, r.jsx)(rs, { editor: e10, selection: t10 }) : null;
  var rc = e.i(857162), ru = e.i(15272);
  let rd = (e10) => "smartDiagram" === e10.type.name && e10.childCount > 0, rf = (e10) => (t ??= [{ key: "card", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "card" === e11.node.type.name, component: el.f }, { key: "cardAccent", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, Z.R)(e11.node), component: ea.f }, { key: "classicColumns", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, J.R)(e11.node), component: ef.f }, { key: "classicColumn", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, J.f)(e11.node), component: ed.f }, { key: "gridItem", predicate: ({ state: e11, selection: t10 }) => t10 instanceof Y.C && "gridItem" === t10.node.type.name && !(0, rc.w)(e11.doc, t10.from), component: eb.f }, { key: "grid", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "grid" === e11.node.type.name, component: ek.f }, { key: "divider", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "divider" === e11.node.type.name, component: eh.f }, { key: "smartLayoutCell", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, nl.n)(e11.node), component: nu }, { key: "smartLayout", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, nl.E)(e11.node), component: nx }, { key: "smartDiagramArt", predicate: ({ selection: e11 }) => e11 instanceof K.f && null !== (0, et.w)(e11.keyPath) && rd(e11.node), component: tq }, { key: "smartDiagramStep", predicate: ({ selection: e11 }) => e11 instanceof K.f && "step" === e11.context.selectionType && void 0 !== e11.context.stepIndex && rd(e11.node), component: nn }, { key: "smartDiagram", predicate: ({ selection: e11 }) => {
    let t10;
    return e11 instanceof Y.C && (rd(t10 = e11.node) || "smartDiagram" === t10.type.name && (0, en.n)(t10.attrs.templateKey));
  }, component: t9 }, { key: "calloutBox", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "calloutBox" === e11.node.type.name, component: es.f }, { key: "graphyChart", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "graphyChart" === e11.node.type.name && !(0, Q.$)(e11.node.attrs.chartData), component: ey.f }, { key: "chart", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "chart" === e11.node.type.name, component: eu.f }, { key: "mediaPlaceholder", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "mediaPlaceholder" === e11.node.type.name, component: eE.f }, { key: "gallery", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, ru.R)(e11.node) && e11.node.childCount > 0, component: ev.f }, { key: "contributors", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "contributors" === e11.node.type.name, component: ep.f }, { key: "label", predicate: ({ editor: e11, selection: t10 }) => e11.isActive("label") || t10 instanceof Y.C && "labelGroup" === t10.node.type.name, component: eC.f }, { key: "embed", predicate: ({ selection: e11 }) => e11 instanceof Y.C && (0, ee.s)(e11.node), component: eg.f }, { key: "tableOfContents", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "tableOfContents" === e11.node.type.name, component: ec.f }, { key: "htmlBlock", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "htmlBlock" === e11.node.type.name, component: ej.f }, { key: "graphic", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "graphic" === e11.node.type.name, component: ex.f }, { key: "image", predicate: ({ selection: e11 }) => e11 instanceof Y.C && "image" === e11.node.type.name, component: eS.f }, { key: "positionedImageBox", predicate: ({ state: e11, selection: t10 }) => t10 instanceof Y.C ? "positionedImageBox" === t10.node.type.name : t10 instanceof tI.f && !t10.isMulti && e11.doc.nodeAt(t10.from)?.type.name === "positionedImageBox", component: tO }, { key: "shape", predicate: ({ state: e11, selection: t10 }) => t10 instanceof Y.C ? "shape" === t10.node.type.name : t10 instanceof tI.f && !t10.isMulti && e11.doc.nodeAt(t10.from)?.type.name === "shape", component: tU }, { key: "positionedGroup", predicate: ({ state: e11, selection: t10 }) => t10 instanceof tI.f && !t10.isMulti && e11.doc.nodeAt(t10.from)?.type.name === "positionedGroup", component: tv }, { key: "positionedBoxMulti", predicate: ({ selection: e11 }) => e11 instanceof tI.f && e11.isMulti, component: tg }, { key: "singleChildBox", predicate: ({ state: e11, selection: t10 }) => null != (0, tB.x)(e11, t10), component: (e11) => (0, r.jsx)(tH, { ...e11, getMenu: rf }) }, { key: "positionedBox", predicate: ({ state: e11, selection: t10 }) => {
    let n10 = (e12) => "positionedTextbox" === e12 || "positionedContentBox" === e12;
    return t10 instanceof Y.C ? n10(t10.node.type.name) : t10 instanceof tI.f && !t10.isMulti && n10(e11.doc.nodeAt(t10.from)?.type.name);
  }, component: eO.p }, { key: "blockNode", predicate: ({ selection: e11 }) => (0, ei.B)(e11), component: ei.s }, { key: "drawing", predicate: ({ selection: e11 }) => e11 instanceof Y.C && ("drawing" === e11.node.type.name || "diagram" === e11.node.type.name), component: em.f }, { key: "tableFull", predicate: ({ selection: e11 }) => e11 instanceof er.f && e11.isRowSelection() && e11.isColSelection(), component: ra }, { key: "tableCell", predicate: ({ selection: e11 }) => e11 instanceof er.f, component: rl }, { key: "button", predicate: ({ editor: e11, selection: t10 }) => (e11.isActive("button") || t10 instanceof Y.C && "buttonGroup" === t10.node.type.name) && !e11.isSiteNavbarEditor, component: eo.f }, { key: "link", predicate: ({ editor: e11, selection: t10 }) => t10 instanceof Y.k && e11.isActive("link"), component: ew.f }, { key: "text", predicate: ({ selection: e11 }) => e11 instanceof Y.k && (!e11.empty || e11.$from.parent.isTextblock), component: re }]).find((t10) => t10.predicate(e10)) ?? null;
  var rp = e.i(671111), rh = e.i(285042), rm = e.i(935020), rg = e.i(341590), rv = e.i(875504), rx = e.i(49391), ry = e.i(816840), rb = e.i(570203), rk = e.i(429992), rj = e.i(903086), rS = e.i(338538), rC = e.i(75524), rw = e.i(353865);
  let rE = (e10, t10) => {
    let n10 = [];
    return e10.descendants((e11, r10) => {
      (0, rw.U)(e11) && t10.includes(e11.attrs.id) && n10.push({ node: e11, pos: r10 });
    }), n10;
  };
  var rO = e.i(161173);
  let rT = { "data-filmstrip-modal": true }, rI = ({ editor: e10, cardIds: t10 }) => {
    let { doc: n10 } = (0, N.f)(), i2 = rE(n10, t10), o2 = "slide" === (0, k.g)(e4.CM), s2 = (0, k.g)(e4.VA), a2 = (0, k.g)(e4.KT), { cardDimensions: l2, presentBackdrop: c2, cardMarginSettings: u2 } = (0, k.g)(e4.xR), f2 = (0, k.g)(e4.xD), p2 = (0, y.S)("canvasBackdrops"), h2 = (0, eG.f)(), [m2, g2] = (0, d.useState)(0), [v2, x2] = (0, d.useState)([]), b2 = (0, rj.m)(), j2 = o2 ? eP.X._({ id: "r-CKv7" }) : eP.X._({ id: "yF06sk" }), S2 = (0, eR.f)((e11, n11) => (0, rb.y)(e11, t10, n11)), C2 = (0, eR.f)((e11, t11) => {
      let n11;
      return n11 = e11.chain(), void (rE(e11.state.doc, v2).forEach(({ pos: e12 }) => {
        t11.background?.type === rS.v.NONE ? n11.updateAttributesAtPos(e12, t11) : n11.updateNestedAttributesAtPos(e12, t11);
      }), n11.run());
    }), w2 = (0, eR.f)((e11) => e11.chain().command(({ tr: e12 }) => (rE(e12.doc, t10).reverse().forEach(({ pos: t11 }) => (0, rx.P)(e12, t11, b2())), true)).run()), E2 = (0, eR.f)((e11) => e11.chain().command(({ tr: e12 }) => (rE(e12.doc, t10).reverse().forEach(({ pos: t11 }) => (0, rx.T)(e12, t11)), true)).run()), O2 = (0, eR.f)((e11, n11) => {
      let r10;
      return r10 = e11.chain(), void (rE(e11.state.doc, t10).forEach(({ node: e12, pos: t11 }) => {
        r10.updateNestedAttributesAtPos(t11, { cardMarginSettings: { ...e12.attrs.cardMarginSettings, isHidden: n11 } });
      }), r10.run());
    }), T2 = i2.map(({ node: e11 }) => e11.attrs), I2 = T2[0], A2 = !s2 || p2 && !f2 && ("fluid" === l2 || c2 || T2.some((e11) => e11.background.type !== rS.v.NONE)), D2 = s2 ? i2.filter(({ node: e11 }) => (0, rx.b)(e11)) : [], _2 = D2.some(({ node: e11 }) => (0, rx.Y)(e11)), R2 = "webpage" !== a2 && !(0, rv.n)(u2), M2 = T2.every((e11) => e11.cardMarginSettings?.isHidden);
    return (0, r.jsxs)(L.f, { spacing: 2, flexShrink: 0, "data-filmstrip-modal": true, children: [(0, r.jsxs)(ny.k, { isLazy: true, autoSelect: false, children: [(0, r.jsx)(eW.f, { label: j2, children: (0, r.jsx)(nb.f, { as: eF.f, variant: "toolbar", size: "sm", "aria-label": j2, "data-testid": "multi-card-background-color", onMouseDown: H.E, minW: "fit-content", rightIcon: (0, r.jsx)(e3.f, {}), children: (0, r.jsx)(rO.N, { icon: eI.nV }) }) }), (0, r.jsx)(rm.f, { children: (0, r.jsx)(nj.f, { overflow: "hidden", "data-in-editor-focus": "editor", "data-filmstrip-modal": true, zIndex: "modalPopover", children: (0, r.jsx)(ry.f, { doc: n10, cardIds: t10, onSelect: S2, source: "MultiCardToolbarColor" }) }) })] }), D2.length > 0 && (0, r.jsxs)(nW.f, { editor: e10, icon: eI.t$, label: eP.X._({ id: "mmsPuK" }), testId: "multi-card-background-image", menuListProps: rT, children: [(0, r.jsx)(rh.f, { icon: (0, r.jsx)(eH.f, { icon: eI.$E }), onClick: w2, "data-testid": "multi-card-background-image-add", children: o2 ? eP.X._({ id: "IUks70" }) : eP.X._({ id: "U0_0Od" }) }), _2 && (0, r.jsx)(rh.f, { icon: (0, r.jsx)(eH.f, { icon: eI.LT }), onClick: E2, "data-testid": "multi-card-background-image-remove", children: eP.X._({ id: "6rPI8S" }) })] }), A2 && I2 && (0, r.jsx)(td.B, { icon: eI.Qd, label: eP.X._({ id: "TRFVQv" }), onClick: () => {
      x2(t10), h2.onOpen();
    }, testId: "multi-card-backdrop" }), R2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(nW.f, { editor: e10, customIcon: (0, r.jsx)(rg.f, {}), label: eP.X._({ id: "gyjtZO" }), testId: "multi-card-headers-footers", menuListProps: rT, children: (0, r.jsx)(rh.f, { icon: (0, r.jsx)(eH.f, { icon: M2 ? eI.E2 : eI.uu }), onClick: () => O2(!M2), "data-testid": "multi-card-headers-footers-visibility", children: M2 ? o2 ? eP.X._({ id: "YYWm6-" }) : eP.X._({ id: "d1P0Cn" }) : o2 ? eP.X._({ id: "XwYx3x" }) : eP.X._({ id: "bHTM9q" }) }) })] }), I2 && (0, r.jsx)(rk.q, { editor: e10, updateNestedAttributes: C2, background: I2.background, container: I2.container, isOpen: h2.isOpen, onClose: h2.onClose, tabIndex: m2, setTabIndex: g2 })] });
  };
  var rA = e.i(472423), rD = e.i(13897), r_ = e.i(305542), rR = e.i(624068), rM = e.i(958359), rP = e.i(706095), rL = e.i(236783), rF = e.i(428037);
  let rU = (e10, t10) => t10 ? (0, rP.q)(e10) : !!e10 && null !== (0, rC.L)(e10), rN = ({ editor: e10, card: t10, onSelect: n10 }) => rU(t10, (0, y.S)("changeLayoutModal")) ? (0, r.jsx)(rB, { editor: e10, cardId: t10.attrs.id, onSelect: n10 }) : null, rB = ({ editor: e10, cardId: t10, onSelect: n10 }) => {
    let i2 = (0, y.S)("changeLayoutModal");
    return (0, r.jsx)(ny.k, { isLazy: true, autoSelect: false, onClose: () => {
      (0, rF.U)(e10) || (0, e6.U)(e10);
    }, children: ({ onClose: o2 }) => (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(rR.f, { label: eP.X._({ id: "yU0QVO" }), testId: "card-layouts-button", icon: eI.cU }), (0, r.jsx)(rm.f, { children: (0, r.jsx)(nj.f, { position: "relative", p: i2 ? 3 : 4, minW: "auto", zIndex: "modalPopover", "data-in-editor-focus": "editor", motionProps: i2 ? rL.L : void 0, children: (0, r.jsx)(rM.f, { editor: e10, cardId: t10, source: "cardToolbar", onSelect: () => {
      o2(), n10?.();
    } }) }) })] }) });
  };
  var rz = e.i(428624), rG = e.i(460383), rX = e.i(782862);
  let rH = (e10, t10, n10) => "grid" === t10.type.name ? !(0, rc.Z)(e10, n10) : "smartLayout" === t10.type.name || "smartDiagram" === t10.type.name && String(t10.attrs.templateKey ?? "").startsWith("parametric_"), rW = (e10, t10, n10) => {
    let r10 = [], i2 = e10.nodeAt(t10);
    i2 && (void 0 === n10 || t10 + i2.nodeSize === n10) && r10.push({ node: i2, pos: t10 });
    let o2 = e10.resolve(t10);
    for (let e11 = o2.depth; e11 > 0; e11--) r10.push({ node: o2.node(e11), pos: o2.before(e11) });
    return r10;
  }, rq = /* @__PURE__ */ new WeakMap(), rV = (e10, t10) => {
    let n10 = rq.get(e10);
    return void 0 === n10 && (n10 = (0, rX.y)(e10, t10).some((e11) => e11.options.some((e12) => !e12.active)), rq.set(e10, n10)), n10;
  };
  var r$ = e.i(136484);
  let rY = ({ editor: e10 }) => {
    let t10, n10 = (0, rp.c)(), o2 = (0, k.g)(e4.vN), s2 = (0, k.g)(e4.Uf), a2 = (0, k.g)(e4.DZ) ? { inert: true, pointerEvents: "none", opacity: 0.4, "aria-disabled": true } : {}, l2 = (0, X.C)(), c2 = (0, r$.T)(), u2 = (() => {
      let e11 = (0, k.g)(z.q), t11 = (0, eD.f)(({ selection: e12 }) => e12 instanceof Y.C && (0, rw.U)(e12.node) ? e12.node.attrs.id : null), n11 = e11.length > 1 || 1 === e11.length && e11[0] !== t11, [r10, i2] = (0, d.useState)(false);
      return (0, e_.f)((e12) => {
        if (!t11) return;
        let r11 = true, o3 = () => {
          let t12 = (0, r_.f)() && !n11;
          i2((0, n4.y)(e12) || t12);
        }, s3 = (t12) => {
          if (t12.relatedTarget instanceof Element) return;
          let { target: n12 } = t12;
          n12 instanceof Element && null !== n12.closest("[data-in-editor-focus]") ? setTimeout(() => {
            r11 && (n12.isConnected ? o3() : document.activeElement === document.body && (0, e6.U)(e12));
          }) : i2(false);
        };
        return o3(), document.addEventListener("focusin", o3), document.addEventListener("focusout", s3), () => {
          r11 = false, i2(false), document.removeEventListener("focusin", o3), document.removeEventListener("focusout", s3);
        };
      }, [t11, n11]), t11 ? r10 : null;
    })(), f2 = (0, y.S)("swapMenu"), p2 = (0, y.S)("changeLayoutModal"), h2 = ((e11, t11 = true) => {
      let [n11, r10] = (0, d.useState)(null);
      return (0, d.useEffect)(() => {
        if (!t11) return void r10(null);
        let n12 = () => {
          if (e11.isDestroyed) return null;
          try {
            return e11.view.dom ?? null;
          } catch {
            return null;
          }
        }, i2 = (t12) => {
          let i3, o4 = n12(), s3 = t12.target;
          if (!o4 || !(s3 instanceof Node) || !o4.contains(s3)) return;
          if (!(s3 instanceof Element) || !s3.closest(`[${rG.f}]`)) return r10(null);
          let { view: a3 } = e11;
          try {
            i3 = a3.posAtDOM(s3, 0);
          } catch {
            return r10(null);
          }
          let l3 = ((e12, t13) => {
            if (t13 < 0 || t13 > e12.content.size) return null;
            let n13 = e12.resolve(t13);
            for (let e13 = n13.depth; e13 > 0; e13--) if ("smartLayout" === n13.node(e13).type.name) return n13.before(e13);
            return null;
          })(a3.state.doc, i3);
          null === l3 || a3.state.selection instanceof Y.C && a3.state.selection.from === l3 || a3.dispatch(a3.state.tr.setSelection(Y.C.create(a3.state.doc, l3))), r10(i3);
        }, o3 = (e12) => {
          let t12 = n12();
          if (!t12 || !(e12.target instanceof Node) || !t12.contains(e12.target)) return;
          let i3 = e12.relatedTarget;
          !(i3 instanceof Node && t12.contains(i3)) && (i3 instanceof Element && i3.closest('[data-in-editor-focus], [data-testid="fixed-formatting-bar"]') || r10(null));
        };
        return document.addEventListener("focusin", i2), document.addEventListener("focusout", o3), () => {
          document.removeEventListener("focusin", i2), document.removeEventListener("focusout", o3);
        };
      }, [e11, t11]), n11;
    })(e10, f2), m2 = (u2 ?? c2) || null !== h2, g2 = (0, N.f)(), [v2, x2] = (0, d.useState)(null), b2 = (0, tB.j)(e10, g2), j2 = m2 ? rf({ editor: e10, state: g2, selection: b2 }) : null, S2 = (0, nX.n)(g2.selection), C2 = f2 && m2 ? ((e11, t11) => {
      for (let n11 of t11) if (rH(e11, n11.node, n11.pos) && rV(n11.node, n11.pos)) return n11;
      return null;
    })(t10 = g2.doc, b2.empty ? rW(t10, b2.from) : rW(t10, b2.from, b2.to)) : null, w2 = (0, k.g)(z.q), E2 = (0, k.g)(z.C) && w2.length > 1 ? w2 : null;
    return n10 && o2 ? (0, B.createPortal)((0, r.jsx)(U.f, { isDark: l2, force: true, children: (0, r.jsx)(i.f, { "data-testid": "fixed-formatting-bar", "data-bar-menu": j2?.key, "data-active-menu": "editor", "data-in-editor-focus": "editor", onMouseDown: (e11) => {
      e11.target instanceof Element && e11.target.closest('[draggable="true"], [data-insert-widget-popover], input, textarea') || (0, H.E)(e11);
    }, position: "relative", zIndex: rz.f.toolbar, w: "100%", h: "100%", color: l2 ? "whiteAlpha.900" : void 0, overflow: "visible", children: (0, r.jsx)(L.f, { ref: x2, spacing: 1, px: 2, h: "100%", minW: 0, alignItems: "center", sx: rA.f, children: (0, r.jsxs)(rD.d, { element: v2, contentKey: [j2?.key, !!E2, !!C2, s2].join("|"), children: [(0, r.jsx)(W.f, {}), (0, r.jsxs)(L.f, { spacing: 1, minW: 0, "data-testid": "fixed-formatting-bar-editing-controls", ...a2, children: [(0, r.jsx)(V.f, {}), !s2 && !E2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)($.f, { editor: e10, showCategoryShortcuts: !j2 })] }), m2 && S2 && rU(S2.node, p2) && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(rN, { editor: e10, card: S2.node })] }), C2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(rL.y, { editor: e10, pos: C2.pos })] }), E2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(rI, { editor: e10, cardIds: E2 })] }) : j2 ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(G.m, {}), (0, r.jsx)(j2.component, { editor: e10, selection: b2 })] }) : null] }), !s2 && (0, r.jsx)(F.f, { minW: 0 }), !s2 && (0, r.jsx)(i.f, { ...a2, children: (0, r.jsx)(q.f, {}) })] }) }) }) }), n10) : null;
  };
  var rK = e.i(182037), rZ = e.i(468122), rQ = e.i(729088), rJ = e.i(85547), r0 = e.i(62446), r1 = e.i(592664), r2 = e.i(661780), r4 = e.i(547366), r5 = e.i(270931), r3 = e.i(980655), r6 = e.i(579367), r8 = e.i(615393), r7 = e.i(529232), r9 = e.i(602235);
  let ie = (e10) => {
    let t10 = (0, r9.x)(e10.state.doc);
    t10 && !e10.isDestroyed && e10.commands.command(({ tr: e11 }) => (e11.setSelection(t10), true));
  }, it = ({ onCreate: e10 = () => {
  }, extensions: t10 = [], readOnly: u2 = true, shouldSupportComments: h2 = false, shouldSupportMenus: _2 = false, initialContent: L2, docId: F2, file: U2, animationsEnabled: N2 = true, scrollingParentSelector: B2, showNavigationControls: z2 = false, theme: G2, editorId: X2, nodeViewComponents: H2, isFrozen: W2 = false, children: q2 }) => {
    let V2 = (0, d.useMemo)(() => H2 ?? (0, r7.x)(), [H2]), $2 = (0, d.useMemo)(() => (0, r7.p)(), []), Y2 = (0, S.r)("edit", U2), K2 = U2?.workspace?.id, [Z2] = (0, d.useState)(_2), [Q2, J2] = (0, d.useState)(false), ee2 = (0, f.p)(), et2 = (0, k.g)(e4.E6), en2 = (0, k.g)(e4.DZ), er2 = et2 && !u2, ei2 = (0, d.useRef)(er2), eo2 = (0, x.i)();
    ei2.current = er2;
    let es2 = (0, k.g)(b.u), ea2 = (0, d.useMemo)(() => (0, r7.A)(), []), el2 = (0, c.f)(), ec2 = (0, y.S)("debugLogging"), eu2 = !!U2?.site, { setEditorRendered: ed2, onEditorUnload: ef2 } = (0, r3.Z)(X2);
    ((e11 = "body") => {
      (0, d.useEffect)(() => {
        let t11, n10 = document.querySelector(e11);
        if (!n10) return;
        let r10 = (e12) => {
          document.activeElement?.tagName === "IFRAME" && document.activeElement instanceof HTMLIFrameElement && !t11 ? (console.debug("[EditorCore] Prevented scrolling at page load from iframe", e12, document.activeElement), n10.scrollTo(0, 0), document.activeElement.blur()) : document.activeElement?.tagName === "IFRAME" && 0 === e12.target.scrollTop && t11 > 50 ? (console.debug("[EditorCore] Prevented scrolling to top from iframe", e12, t11, document.activeElement), n10.scrollTo(0, t11)) : t11 = e12.target.scrollTop;
        };
        return n10.addEventListener("scroll", r10, { passive: true }), () => n10.removeEventListener("scroll", r10);
      }, [e11]);
    })(B2), ((e11, t11 = true) => {
      let n10 = (0, j.a)("editor"), r10 = (0, k.g)((t12) => {
        let n11 = (0, e4.C9)(t12), r11 = (0, e4.US)(t12);
        return n11 === r8.f.SLIDE_VIEW && r11 ? (0, rJ.t)(r11) : e11;
      });
      (0, d.useEffect)(() => {
        t11 && r10 && n10.setScrollSelector(r10);
      }, [t11, n10, r10]);
    })(B2, !W2);
    let ep2 = (0, l.f)({ onBeforeCreate({ editor: e11 }) {
      e11.gammaDocId = F2;
    }, async onCreate({ editor: e11 }) {
      console.debug("[EditorCore][onCreate] TipTap editor is now ready"), (0, r9.k)(e11, ee2), requestAnimationFrame(() => {
        setTimeout(() => {
          e11.setEditable(ei2.current), J2(true);
        }, (0, T.G)() && "true" !== n.default.env.STORYBOOK ? 500 : 0);
      });
    }, onUpdate({ editor: e11 }) {
      r1.A.getState(e11.state)?.processChanges(ee2), rQ.Y.getState(e11.state)?.processChanges(ee2);
    }, onSelectionUpdate({ editor: e11 }) {
      console.debug("[EditorCore][onSelectionUpdate] selection updated", e11.state.selection.from, e11.state.selection.to, e11.state.selection);
    }, onDestroy() {
      ec2 && console.warn("[EditorCore][onDestroy] This should only happen on page navigation."), ef2(), ee2((0, e4.Xh)()), ee2((0, m.k)());
    }, extensions: ea2.concat(t10), content: L2, editable: er2, immediatelyRender: true, editorProps: { editable: () => ei2.current } });
    ep2.isReadOnly = !!u2;
    let eh2 = (0, d.useRef)(null);
    (0, P.f)({ editor: ep2, rootRef: eh2, isTargeting: en2 });
    let em2 = (0, rK.E)(h2 && !u2 && !W2);
    (0, g.K)(ep2), (0, d.useEffect)(() => {
      G2 && ee2((0, e4.JN)({ theme: G2 }));
    }, [G2, ee2]), (0, I.f)(() => {
      Q2 && (ep2.commands.migrateNativeEmojis(), ((e11, { setSelection: t11, waitForSync: n10 }) => new Promise((r10) => {
        setTimeout(() => {
          requestAnimationFrame(() => {
            t11 && !e11.isDestroyed && (ie(e11), n10 && ((e12) => {
              if (e12.state.doc.textContent) return;
              let t12 = ({ transaction: n11 }) => {
                let r11 = void 0 !== n11.getMeta(o.d);
                n11.selectionSet && !r11 ? e12.off("transaction", t12) : r11 && n11.docChanged && (e12.off("transaction", t12), requestAnimationFrame(() => ie(e12)));
              };
              e12.on("transaction", t12);
            })(e11)), r10();
          });
        });
      }))(ep2, { setSelection: !eo2, waitForSync: (0, v.v)() }).then(() => {
        ep2.isDestroyed || (console.debug("[EditorCore][ready] Menus initialized & focused at start - ready"), e10({ editor: ep2 }), requestAnimationFrame(() => {
          requestIdleCallback(() => {
            ed2();
          });
        }));
      }));
    }, [ep2, Q2, e10, ed2, eo2], [Q2]), (0, d.useEffect)(() => {
      ee2((0, e4.cG)({ isFrozen: W2 }));
    }, [W2, ee2]), (0, d.useEffect)(() => {
      ee2((0, e4.UQ)({ animationsEnabled: N2 && false === el2 }));
    }, [N2, el2, ee2]), (0, d.useEffect)(() => {
      ee2((0, e4.T$)({ commentsEnabled: h2 }));
    }, [h2, ee2]), (0, d.useEffect)(() => {
      var e11;
      return p.S.DEBUG_ENABLED && (ii.push(e11 = ep2), io(e11)), ep2.gammaOrgId = K2, ep2.gammaDocId = F2, ep2.editorId = X2, ep2.multipageEnabled = es2 || eu2, () => {
        let e12;
        p.S.DEBUG_ENABLED && (-1 !== (e12 = ii.lastIndexOf(ep2)) && ii.splice(e12, 1), io(ii[ii.length - 1]));
      };
    }, [ep2, F2, K2, X2, eu2, es2]), (0, d.useEffect)(() => {
      ep2 && ee2((0, e4.e)({ isAllowedToEdit: Y2 && !u2 }));
    }, [ep2, ee2, u2, Y2]), (0, r$.a)(ep2), (0, r$.g)(ep2), (0, r$.E)(ep2, er2), (0, r$.$)(ep2), (0, d.useEffect)(() => {
      ep2.setEditable(er2);
    }, [ep2, er2]);
    let eg2 = (0, E.f)() && !eo2, ev2 = (0, k.g)(O.Y), ex2 = (0, k.g)(e4.C9), ey2 = (0, k.g)(e4.VA);
    return (0, r.jsx)(r5.R, { value: X2, children: (0, r.jsxs)(i.f, { ref: eh2, id: "editor-core-root", className: "editor-core-root", "data-testid": "editor-core-root", "data-comment-targeting": em2 ? "" : void 0, "data-canvas-doc": ey2 ? "" : void 0, "data-editor-interaction-mode": en2 ? "targeting" : "editing", width: "100%", position: "relative", sx: { ...r6.f, '&[data-editor-interaction-mode="targeting"] .ProseMirror, &[data-editor-interaction-mode="targeting"] .ProseMirror *': { cursor: "crosshair !important" }, [`&[data-editor-interaction-mode="targeting"] [${D.r}]:enabled, &[data-editor-interaction-mode="targeting"] [${D.r}]:enabled *`]: { cursor: "pointer !important" }, [D._]: { display: "none !important", pointerEvents: "none !important" }, '&[data-editor-interaction-mode="targeting"] [data-card-overlay-ui][data-agent-working]': { display: "block !important" }, '&[data-editor-interaction-mode="targeting"] .ProseMirror': { caretColor: "transparent" }, '&[data-editor-interaction-mode="targeting"] .gml-selection-ring': { display: "none" }, '&[data-editor-interaction-mode="targeting"] .ProseMirror-gapcursor': { display: "none !important" }, '&[data-editor-interaction-mode="targeting"] .gml-box-frame[data-editable]:hover': { boxShadow: "none" }, '&[data-editor-interaction-mode="targeting"] .gml-box-frame[data-editable]:not(.editor-target):hover': { outlineColor: "transparent" }, [`&[data-editor-interaction-mode="targeting"] .${M.$}`]: { outline: "2px solid var(--chakra-colors-blue-600)", outlineOffset: "2px", borderRadius: "var(--chakra-radii-sm)" }, ...R.f, ...rZ.U }, visibility: Q2 ? "visible" : "hidden", children: [(0, r.jsx)(r0.f, {}), (0, r.jsxs)(a.f, { editor: ep2, nodeViewComponents: V2, markViewComponents: $2, children: [(0, r.jsx)(rK.C, { active: em2 }), (0, r.jsxs)(A.T, { editor: ep2, children: [(0, r.jsx)(s.f, { editor: ep2, style: { width: "100%", height: "100%" }, "data-testid": "tiptap-react-root-wrapper", className: "highlight-mask" }), Z2 && (0, r.jsx)(ir, { editor: ep2 }), Z2 && (0, r.jsx)(r4.f, { editorId: X2, children: (0, r.jsx)(ia, { children: (0, r.jsx)(is, { editor: ep2, scrollingParentSelector: B2 }) }) }), eg2 && (0, r.jsx)(w.f, {}), ex2 === r8.f.SLIDE_VIEW && !!ev2 && (0, r.jsx)(C.f, { showNavigationControls: z2 }), q2] })] })] }) });
  }, ir = ({ editor: e10 }) => {
    let t10 = (0, rp.g)(), n10 = (0, x.i)();
    return t10 && !n10 ? (0, r.jsx)(rY, { editor: e10 }) : null;
  }, ii = [];
  function io(e10) {
    if (!e10) {
      delete window.gammaEditorCore, delete window.contentToAIHTML, delete window.hashCard, delete window.__gmlPointerSurface;
      return;
    }
    window.gammaEditorCore = e10, window.__gmlPointerSurface = (t10, n10) => (0, r2.U)(e10.view, t10, n10), window.contentToAIHTML = (t10) => (0, r9.d)(e10, t10), window.hashCard = (e11) => {
      let t10 = performance.now(), n10 = window.contentToAIHTML(e11);
      if (n10) return { content: n10, hash: (0, h.f)(n10), duration: performance.now() - t10 };
    };
  }
  let is = (0, u.default)(() => e.A(750117).then((e10) => e10.EditorMenus), { loadableGenerated: { modules: [509160] }, ssr: false });
  class ia extends d.Component {
    state = { hasError: false };
    static getDerivedStateFromError() {
      return { hasError: true };
    }
    componentDidCatch(e10) {
      console.error("EditorMenus failed to render:", e10);
    }
    render() {
      return this.state.hasError ? null : this.props.children;
    }
  }
  e.s(["f", 0, (e10) => {
    let { isInsideDrawer: t10, onError: n10, ...i2 } = e10;
    return (0, r.jsx)(_.f, { isInsideDrawer: t10, docId: i2.docId, onError: n10, children: (0, r.jsx)(it, { ...i2 }) });
  }], 29704);
}, 264699, (e) => {
  "use strict";
  var t = e.i(175863), n = e.i(101904), r = e.i(966792), i = e.i(602235), o = e.i(75524), s = e.i(506810);
  let a = 60, l = (e2, n2 = a) => {
    if (e2.isDestroyed) return;
    if (!e2.isEditable) {
      n2 > 0 && requestAnimationFrame(() => l(e2, n2 - 1));
      return;
    }
    let r2 = (0, s.V)(e2), c = r2 ? (0, s.Z)(e2, r2) : [], u = ((e3, n3) => {
      let { selection: r3, doc: a2 } = e3, l2 = (0, o.v)(r3);
      if (null !== l2.pos && n3.some((e4) => e4.pos === l2.pos && e4.overlap > 0) || 0 === n3.length) return r3 instanceof t.k || r3 instanceof t.C && r3.from !== l2.pos ? r3 : null !== l2.pos ? (0, i.D)(a2, l2.pos) : (0, i.x)(a2);
      let c2 = (0, s.m)(n3)[0];
      return c2 ? (0, i.D)(a2, c2.pos) : (0, i.x)(a2);
    })(e2.state, c);
    u && e2.view.dispatch(e2.state.tr.setSelection(u).scrollIntoView()), e2.view.focus();
  };
  e.s(["V", 0, (e2, t2, i2) => {
    (0, r.N)(e2, false, t2, i2), (0, n.Q)({ name: "focusManualEditing" }) || requestAnimationFrame(() => l(e2));
  }, "i", 0, l]);
}, 256744, 423822, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), r = e.i(555145), i = e.i(892194), o = e.i(707065), s = e.i(524473), a = e.i(541075);
  e.i(314572);
  var l = e.i(717834), c = e.i(408122), u = e.i(103104), d = e.i(418755), f = e.i(81882), p = e.i(966792), h = e.i(264699), m = e.i(551880), g = e.i(296690);
  let v = "280ms cubic-bezier(0.34, 1.4, 0.64, 1)", x = o.q`
  0% { transform: scale(1) rotate(0deg); }
  40% { transform: scale(1.25) rotate(-12deg); }
  70% { transform: scale(0.95) rotate(6deg); }
  100% { transform: scale(1) rotate(0deg); }
`, y = { "@media (prefers-reduced-motion: reduce)": { transition: "none", animation: "none" } }, b = ({ icon: e2, label: n2, tooltip: r2, isActive: i2, onClick: o2, testId: s2, sx: l2 }) => (0, t.jsx)(g.B, { label: r2, isActive: i2, "aria-pressed": i2, "aria-label": i2 ? void 0 : r2, icon: i2 ? void 0 : e2, leftIcon: i2 ? (0, t.jsx)(a.f, { icon: e2, fixedWidth: true }) : void 0, h: 7, minW: 9, w: i2 ? "auto" : 9, px: 2 * !!i2, borderRadius: "base", bg: "transparent", zIndex: 1, transition: "color 200ms ease", _hover: i2 ? { bg: "transparent" } : void 0, _active: { bg: "transparent" }, sx: l2, onClick: o2, testId: s2, children: i2 ? n2 : null });
  e.s(["f", 0, () => {
    let { canToggleAgentEditing: e2 = false, isHostAgentOpen: o2, onOpenHostAgent: a2 } = (0, f.x)(), g2 = (0, d.g)(m.DZ), k2 = (0, i.W)("gray.100", "whiteAlpha.200"), j2 = (0, i.W)("white", "elevation.5"), S2 = (0, i.W)("gray.200", "whiteAlpha.300"), C2 = (0, l.f)((e3) => {
      !g2 || (0, p.b)(e3) || (0, h.V)(e3, "toolbar", o2);
    }), w2 = (0, l.f)((e3) => {
      g2 || (o2 || a2?.(), (0, p.N)(e3, true, "toolbar", o2));
    });
    if (!e2 && !g2) return null;
    let E2 = g2 ? 10 : 0.5, O2 = g2 ? 0.5 : 10;
    return (0, t.jsxs)(r.f, { position: "relative", spacing: 0.5, p: 0.5, bg: k2, borderRadius: "md", flexShrink: 0, "data-testid": "agent-editing-mode-toggle", children: [(0, t.jsx)(n.f, { "aria-hidden": true, position: "absolute", top: 0.5, insetStart: E2, insetEnd: O2, h: 7, borderRadius: "base", borderWidth: "1px", borderColor: S2, bg: j2, boxShadow: "sm", pointerEvents: "none", transition: `inset-inline-start ${v}, inset-inline-end ${v}`, sx: y, "data-testid": "agent-editing-mode-thumb" }), (0, t.jsx)(b, { icon: s.j1, label: c.X._({ id: "h6Ng0l" }), tooltip: c.X._({ id: "xLDEXA" }), isActive: !g2, onClick: C2, testId: "manual-editing-mode-button" }), (0, t.jsx)(b, { icon: s.zz, label: u.Hq, tooltip: c.X._({ id: "kl6j21" }), isActive: g2, sx: { "& svg": { animation: g2 ? `${x} 450ms ease-out` : void 0, ...y } }, onClick: w2, testId: "ai-editing-mode-button" })] });
  }], 256744);
  var k = e.i(44875), j = e.i(827546), S = e.i(903657), C = e.i(813254), w = e.i(138922), E = e.i(969641), O = e.i(344233), T = e.i(382167), I = e.i(721455), A = e.i(148318), D = e.i(826480), _ = e.i(285042), R = e.i(704273), M = e.i(935020), P = e.i(887527), L = e.i(406112), F = e.i(620020), U = e.i(500425);
  e.i(828525);
  var N = e.i(896620), B = e.i(835128), z = e.i(358280), G = e.i(755453), X = e.i(191788);
  e.i(254884);
  var H = e.i(753801);
  e.i(734710);
  var W = e.i(78387), q = e.i(468738), V = e.i(261442), $ = e.i(461383), Y = e.i(13897), K = e.i(558691), Z = e.i(972321), Q = e.i(98580), J = e.i(535187), ee = e.i(896678), et = e.i(559027), en = e.i(353865), er = e.i(593624), ei = e.i(455129);
  let eo = (e2) => {
    let { $from: t2 } = e2.selection, n2 = (0, G.findParentNodeClosestToPos)(t2, en.U);
    return n2 ? { pos: n2.pos, node: n2.node } : t2.nodeAfter && (0, en.U)(t2.nodeAfter) ? { pos: t2.pos, node: t2.nodeAfter } : null;
  }, es = (e2) => {
    let t2 = eo(e2);
    return t2 && (0, J.j)(t2.node) ? t2 : null;
  }, ea = { block: null, blockFreeform: false, card: null, cardFreeform: false, deck: false }, el = (e2, t2) => {
    if ((0, Q.l)(e2, t2), null == t2) return;
    let n2 = e2.view.nodeDOM(t2);
    n2 instanceof HTMLElement && (0, H.b)("editor").scrollElementIntoView({ element: n2, offsetFromTop: null });
  }, ec = "convert-to-freeform-button", eu = (0, $.b)(100, 50);
  e.s(["f", 0, () => {
    let e2, n2, o2, s2 = (0, Y.l)(), u2 = (0, d.g)(m.CM), f2 = (0, d.t)(), p2 = (0, q.T)(), h2 = (0, F.f)(), v2 = (0, i.W)("purple.800", "purple.100"), x2 = (0, i.W)("purple.200", "purple.500"), y2 = (0, i.W)("purple.50", "purple.700"), b2 = (0, i.W)("purple.100", "purple.600"), G2 = (e2 = (0, d.g)(m.VA), n2 = (0, d.g)(m.rT), e2 && null != n2), [H2, $2] = (0, X.useState)(ea), [ed, ef] = (0, X.useState)(false), ep = (0, L.f)(), eh = (0, X.useRef)(null);
    (0, X.useEffect)(() => {
      if (ep.isOpen) return f2((0, m.HC)({ suspended: true })), () => {
        f2((0, m.HC)({ suspended: false }));
      };
    }, [ep.isOpen, f2]), (0, B.f)((e3) => () => (0, Q.l)(e3, null), []);
    let em = (0, l.f)((e3) => {
      var t2;
      let n3, r2, i2;
      $2((t2 = e3.state, n3 = (0, Z.e)(t2), r2 = eo(t2), i2 = es(t2), { block: n3, blockFreeform: !n3 && ((e4) => {
        let { $from: t3 } = e4.selection;
        return (0, ee.B)(t3) || null != t3.nodeAfter && (0, ee.J)(t3.nodeAfter);
      })(t2), card: i2, cardFreeform: !i2 && null != r2 && ((e4) => {
        for (let t3 = 0; t3 < e4.childCount; t3++) {
          let n4 = e4.child(t3);
          if ("cardFreeformItem" === n4.type.name || (0, ee.J)(n4)) return true;
        }
        return false;
      })(r2.node), deck: ((e4) => {
        let t3 = e4.doc.firstChild;
        if (!t3) return false;
        for (let e5 = 0; e5 < t3.childCount; e5++) {
          let n4 = t3.child(e5);
          if ((0, en.U)(n4) && (0, J.j)(n4)) return true;
        }
        return false;
      })(t2) }));
    }), eg = (0, l.f)((e3) => {
      (0, Q.l)(e3, null), (0, ei.U)(e3);
    }), ev = (0, l.f)((e3) => {
      el(e3, (0, Z.e)(e3.state)?.pos ?? null);
    }), ex = (0, l.f)((e3) => {
      el(e3, es(e3.state)?.pos ?? null);
    }), ey = (0, l.f)((e3) => {
      (0, Q.l)(e3, null);
    }), eb = (0, l.f)((e3, t2) => {
      let n3 = (0, Z.e)(e3.state);
      n3 && n3.node.type === t2.node.type && (0, Z.q)(e3.view, n3.pos, "toolbar", e3.gammaDocId, e3);
    }), ek = (0, l.f)(async (e3) => {
      ef(true);
      try {
        if (!await eu(() => (0, J.H)(e3.view)).catch(() => false)) return void h2({ title: "slide" === u2 ? c.X._({ id: "yJvZ4B" }) : c.X._({ id: "IZaBxG" }), status: "error", duration: 5e3, position: "top" });
        let n3 = (0, J.d)(e3, { target: "freeform" });
        if (p2?.track(W.o.DOC_CONVERTED_TO_FREEFORM, { doc_id: e3.gammaDocId, source: "toolbar", cards_converted: n3.cardsConverted, cards_skipped: n3.cardsSkipped }), !n3.cardsConverted) return;
        let i2 = h2({ title: (0, t.jsxs)(r.f, { children: [(0, t.jsx)(P.f, { children: "slide" === u2 ? (0, t.jsx)(z.O, { id: "NtbyaY" }) : (0, t.jsx)(z.O, { id: "7exJU-" }) }), (0, t.jsx)(T.f, { textDecoration: "underline", onClick: () => {
          e3.commands.undo(), p2?.track(W.o.DOC_CONVERT_TO_FREEFORM_UNDONE, { doc_id: e3.gammaDocId }), h2.close(i2);
        }, children: (0, t.jsx)(z.O, { id: "9uI_rE" }) })] }), status: "info", duration: 3e3, position: "top" });
      } finally {
        ef(false), ep.onClose();
      }
    }), ej = (0, K.$)((e3) => es(e3.state)?.pos);
    if (!G2) return null;
    let { block: eS, blockFreeform: eC, card: ew, cardFreeform: eE, deck: eO } = H2, eT = (0, t.jsx)(a.f, { fixedWidth: true, icon: U.j4 }), eI = { color: v2, borderColor: x2, borderRadius: "base", _hover: { bg: y2, color: v2 }, _active: { bg: b2, color: v2 }, _expanded: { bg: b2, color: v2 } }, eA = eS ? (o2 = eS.node.type.name, (0, et.f)("gridItem" === o2 ? "gridCell" : o2)) : "", eD = eS ? (0, t.jsx)(z.O, { id: "woZDTo", values: { label: eA } }) : (0, t.jsx)(z.O, { id: "EwzgZV" }), e_ = "slide" === u2 ? c.X._({ id: "2vU8-9" }) : c.X._({ id: "bRbZ6D" });
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(I.k, { isLazy: true, onOpen: em, onClose: eg, children: [(0, t.jsx)(g.y, { label: (0, t.jsx)(z.O, { id: "0M9OtI" }), children: s2 ? (0, t.jsx)(A.f, { as: O.f, "aria-label": c.X._({ id: "Jn5DbR" }), icon: eT, variant: "plain", size: "sm", w: 8, px: 0, onMouseDown: V.E, "data-testid": ec, ...eI }) : (0, t.jsx)(A.f, { as: E.f, variant: "plain", size: "sm", leftIcon: eT, rightIcon: (0, t.jsx)(er.f, {}), onMouseDown: V.E, "data-testid": ec, ...eI, children: (0, t.jsx)(z.O, { id: "Jn5DbR" }) }) }), (0, t.jsx)(M.f, { children: (0, t.jsxs)(R.f, { "data-in-editor-focus": "editor", "data-testid": "convert-to-freeform-menu", minW: "auto", children: [(0, t.jsx)(N.f, { label: c.X._({ id: "CtFuoT" }), isDisabled: !eC, placement: "right", children: (0, t.jsx)(_.f, { "data-testid": "convert-to-freeform-block", isDisabled: !eS, isFocusable: eC, onFocus: ev, onBlur: ey, onClick: () => eS && eb(eS), children: eD }) }), (0, t.jsx)(N.f, { label: e_, isDisabled: !eE, placement: "right", children: (0, t.jsx)(_.f, { "data-testid": "convert-to-freeform-card", isDisabled: !ew, isFocusable: eE, onFocus: ex, onBlur: ey, onClick: () => ew && ej(), children: "slide" === u2 ? (0, t.jsx)(z.O, { id: "1W6sBh" }) : (0, t.jsx)(z.O, { id: "bFZESD" }) }) }), (0, t.jsx)(D.f, {}), (0, t.jsx)(_.f, { "data-testid": "convert-to-freeform-deck", isDisabled: !eO, onClick: ep.onOpen, children: "slide" === u2 ? (0, t.jsx)(z.O, { id: "0qY3V8" }) : (0, t.jsx)(z.O, { id: "IX9hw_" }) })] }) })] }), (0, t.jsx)(k.m, { isOpen: ep.isOpen, leastDestructiveRef: eh, onClose: ep.onClose, closeOnOverlayClick: !ed, closeOnEsc: !ed, children: (0, t.jsx)(w.f, { children: (0, t.jsxs)(k.B, { "data-in-editor-focus": "editor", "data-testid": "convert-to-freeform-deck-dialog", onMouseDown: (e3) => e3.stopPropagation(), children: [(0, t.jsx)(C.f, { children: "slide" === u2 ? (0, t.jsx)(z.O, { id: "dE7xPL" }) : (0, t.jsx)(z.O, { id: "P1wJqD" }) }), (0, t.jsx)(j.f, { children: (0, t.jsx)(P.f, { children: "slide" === u2 ? (0, t.jsx)(z.O, { id: "PSydEK" }) : (0, t.jsx)(z.O, { id: "tdgwj9" }) }) }), (0, t.jsx)(S.f, { children: (0, t.jsxs)(r.f, { spacing: 2, children: [(0, t.jsx)(E.f, { ref: eh, variant: "ghost", isDisabled: ed, onClick: ep.onClose, children: (0, t.jsx)(z.O, { id: "dEgA5A" }) }), (0, t.jsx)(E.f, { variant: "solid", isLoading: ed, onClick: ek, "data-testid": "convert-to-freeform-deck-confirm", children: (0, t.jsx)(z.O, { id: "hvZwVx" }) })] }) })] }) }) })] });
  }], 423822);
}, 219093, 795283, 714136, 680266, 472423, 621012, 819113, 733437, 161754, 399180, 940437, 517800, 757304, 188992, 161173, 257199, 965214, 757095, 852061, 166513, 791901, 18151, 514528, 179164, 680297, 361223, 754639, 470373, 693423, 629586, 238410, 998317, 456772, 978207, 496538, 183375, 791306, 443179, 960464, 274026, 514146, 642470, 99852, 71514, 592838, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(335799), r = e.i(524473), i = e.i(755147);
  e.i(314572);
  var o = e.i(835128), s = e.i(717834), a = e.i(408122), l = e.i(191788), c = e.i(167391), u = e.i(296690);
  e.s(["f", 0, () => {
    let [{ canUndo: e10, canRedo: d2 }, f2] = (0, l.useState)({ canUndo: false, canRedo: false }), p2 = (0, c.v)();
    (0, o.f)((e11) => {
      let t10 = () => {
        f2((t11) => {
          let n11 = { canUndo: e11.can().undo?.() ?? false, canRedo: e11.can().redo?.() ?? false };
          return t11.canUndo === n11.canUndo && t11.canRedo === n11.canRedo ? t11 : n11;
        });
      };
      if (t10(), p2) return p2.subscribe(t10);
      let n10 = i.R.getState(e11.state)?.undoManager;
      if (n10) return n10.on("stack-item-added", t10), n10.on("stack-item-popped", t10), n10.on("stack-item-updated", t10), n10.on("stack-cleared", t10), () => {
        n10.off("stack-item-added", t10), n10.off("stack-item-popped", t10), n10.off("stack-item-updated", t10), n10.off("stack-cleared", t10);
      };
    }, [p2]);
    let h2 = (0, s.f)((e11) => {
      p2 ? p2.undo() : e11.commands.undo?.();
    }), m2 = (0, s.f)((e11) => {
      p2 ? p2.redo() : e11.commands.redo?.();
    });
    return (0, t.jsxs)(n.f, { spacing: 0, size: "sm", children: [(0, t.jsx)(u.B, { icon: r.nU, label: a.X._({ id: "9uI_rE" }), shortcut: "Mod+Z", disabled: !e10, onClick: h2, testId: "undo-button" }), (0, t.jsx)(u.B, { icon: r._g, label: a.X._({ id: "H3oH0g" }), shortcut: "Mod+Shift+Z", disabled: !d2, onClick: m2, testId: "redo-button" })] });
  }], 219093);
  var d = e.i(428683), f = e.i(555145), p = e.i(344233), h = e.i(865080), m = e.i(541075), g = e.i(849187), v = e.i(607663);
  e.i(734710);
  var x = e.i(78387), y = e.i(576826), b = e.i(261442), k = e.i(13897), j = e.i(943862), S = e.i(168578), C = e.i(969641), w = e.i(613616), E = e.i(860686), O = e.i(865639), T = e.i(965837), I = e.i(774314), A = e.i(306841), D = e.i(882255), _ = e.i(50034), R = e.i(935020), M = e.i(918228), P = e.i(887527), L = e.i(892194), F = e.i(500425);
  e.i(828525);
  var U = e.i(78608), N = e.i(418588), B = e.i(358280);
  e.i(185340);
  var z = e.i(606004);
  e.i(144786), e.i(601019);
  var G = e.i(985894), X = e.i(632826), H = e.i(254848), W = e.i(884139), q = e.i(968924), V = e.i(204684);
  let $ = (0, l.memo)(({ isOpen: e10, setIsOpen: n10, editor: r10, insertableCategoriesListLocalized: i10, insertMethod: o2, initialCategory: c2, onCategoryChange: f2, keepFullLabel: h2 = false }) => {
    let g2 = (0, V.f)(), { GammaTooltipHiderContext: v2, hideTooltips: x2 } = (0, N.r)(), y2 = (0, k.l)("compactLast", !h2), j2 = e10 && !c2, S2 = c2 ? { bg: "transparent" } : void 0, w2 = a.X._({ id: "4gCq8e" }), E2 = a.X._({ id: "udXlaz" }), O2 = (0, l.useCallback)(() => {
      n10(false);
    }, [n10]), T2 = (0, s.f)((e11, t10) => {
      e11.isFocused && (0, b.E)(t10), n10((e12) => !e12 || !!c2);
    });
    return (0, t.jsxs)(A.f, { placement: "bottom-start", isOpen: e10, isLazy: true, lazyBehavior: "keepMounted", returnFocusOnClose: false, modifiers: [{ name: "preventOverflow", enabled: true, options: { padding: 20 } }], autoFocus: false, children: [y2 ? (0, t.jsx)(u.y, { label: w2, children: (0, t.jsx)(d.f, { children: (0, t.jsx)(_.f, { children: (0, t.jsx)(p.f, { "data-testid": "formatting-bar-add-block", "aria-label": w2, variant: j2 ? "activeToolbar" : "toolbar", _expanded: S2, size: "sm", icon: (0, t.jsx)(m.f, { fixedWidth: true, icon: F.uX }), onMouseDown: T2 }) }) }) }) : (0, t.jsx)(_.f, { children: (0, t.jsx)(C.f, { "data-testid": "formatting-bar-add-block", variant: j2 ? "activeToolbar" : "toolbar", _expanded: S2, size: "sm", leftIcon: (0, t.jsx)(m.f, { fixedWidth: true, icon: F.uX }), onMouseDown: T2, "aria-label": w2, children: h2 ? w2 : E2 }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(D.f, { bg: g2.popoverBackgroundColor, borderRadius: "xl", borderColor: g2.popoverBorderColor, shadow: "xl", zIndex: "overlay", overflow: "hidden", maxH: "90vh", w: "560px", maxW: "calc(100vw - 2.5rem)", p: 0, me: -0.5, className: X.q, position: "relative", "data-insert-widget-popover": true, "data-in-editor-focus": "editor", children: (0, t.jsx)(v2, { children: (0, t.jsx)(Y, { editor: r10, isOpen: e10, closeFn: O2, hideTooltips: x2, insertableCategoriesListLocalized: i10, insertMethod: o2, initialCategory: c2, onCategoryChange: f2 }) }) }) })] });
  });
  $.displayName = "SearchAllBlocks";
  let Y = (0, l.memo)(({ editor: e10, isOpen: n10, closeFn: i10, hideTooltips: o2, insertableCategoriesListLocalized: s2, insertMethod: c2, initialCategory: u2, onCategoryChange: h2 }) => {
    let v2 = (0, V.f)(), { isInOfflineMode: x2 } = (0, z.f)(), y2 = (0, g.R)(), b2 = (0, L.W)("blue.100", "whiteAlpha.200"), k2 = (0, L.W)("blue.800", "blue.100"), j2 = (0, l.useRef)(null), A2 = (0, l.useRef)(null), [D2, _2] = (0, l.useState)(""), R2 = (0, l.useDeferredValue)(D2), [F2, N2] = (0, l.useState)("all"), X2 = (0, l.useMemo)(() => s2.flat().filter(({ featureFlag: e11 }) => !e11 || y2[e11]), [s2, y2]);
    (0, l.useEffect)(() => {
      if (!n10) {
        _2(""), N2("all");
        return;
      }
      A2.current?.scrollTo({ top: 0 });
      let e11 = 0, t10 = 0, r10 = () => {
        let n11 = j2.current;
        !n11 || t10++ > 30 || (n11.focus({ preventScroll: true }), document.activeElement !== n11 && (e11 = requestAnimationFrame(r10)));
      };
      return e11 = requestAnimationFrame(r10), () => cancelAnimationFrame(e11);
    }, [n10]), (0, l.useEffect)(() => {
      n10 && N2(u2 ?? "all");
    }, [n10, u2]), (0, l.useEffect)(() => {
      A2.current?.scrollTo({ top: 0 });
    }, [F2]);
    let $2 = (0, l.useMemo)(() => X2.map((t10) => ({ ...t10, itemGroups: t10.itemGroups.filter(({ featureFlag: e11 }) => !e11 || y2[e11]).map((t11) => ({ ...t11, items: t11.items.filter((t12) => !(0, G.i)(e10.state, t12, false, x2)) })).filter((e11) => e11.items.length > 0) })).filter((e11) => e11.itemGroups.length > 0), [X2, e10, x2, y2]), Y2 = (0, l.useMemo)(() => $2.filter(({ key: e11 }) => "all" === F2 || F2 === e11).map((e11) => ({ ...e11, itemGroups: e11.itemGroups.map((e12) => ({ ...e12, items: e12.items.filter((e13) => !R2 || (0, W.O)(e13, R2)) })).filter((e12) => e12.items.length > 0) })).filter((e11) => e11.itemGroups.length > 0), [$2, F2, R2]);
    return (0, t.jsxs)(M.f, { spacing: 0, children: [(0, t.jsx)(d.f, { p: 3, borderBottom: "1px solid", borderColor: v2.searchInputBorderColor, children: (0, t.jsxs)(T.H, { size: "md", variant: "outline", children: [(0, t.jsx)(I.K, { pointerEvents: "none", children: (0, t.jsx)(S.f, { color: v2.searchInputIconColor }) }), (0, t.jsx)(O.f, { ref: j2, placeholder: a.X._({ id: "W_TXwD" }), value: D2, onChange: (e11) => _2(e11.target.value), onKeyDown: (t10) => {
      "Escape" === t10.key && (i10(), e10.commands.focus(null, { scrollIntoView: false }));
    }, backgroundColor: v2.searchInputBackgroundColor, color: v2.searchInputTextColor }), D2 && (0, t.jsx)(I.w, { children: (0, t.jsx)(p.f, { variant: "ghost", colorScheme: v2.searchInputCloseColorScheme, size: "xs", "aria-label": a.X._({ id: "V8yTm6" }), icon: (0, t.jsx)(m.f, { icon: r.gP }), onClick: () => _2("") }) })] }) }), (0, t.jsxs)(w.f, { alignItems: "stretch", minH: "0", children: [(0, t.jsxs)(M.f, { as: "nav", spacing: 1, p: 2, minW: "28", flexShrink: 0, alignItems: "stretch", children: [(0, t.jsx)(C.f, { size: "sm", variant: "ghost", justifyContent: "flex-start", fontWeight: "all" === F2 ? "600" : "400", bg: "all" === F2 ? b2 : void 0, color: "all" === F2 ? k2 : void 0, onClick: () => {
      N2("all"), h2?.(void 0);
    }, children: (0, t.jsx)(B.O, { id: "Ln7XIg" }) }), $2.map(({ key: e11, shortName: n11, icon: r10 }) => (0, t.jsx)(C.f, { size: "sm", variant: "ghost", justifyContent: "flex-start", leftIcon: (0, t.jsx)(m.f, { icon: r10, fixedWidth: true }), fontWeight: F2 === e11 ? "600" : "400", bg: F2 === e11 ? b2 : void 0, color: F2 === e11 ? k2 : void 0, onClick: () => {
      N2(e11), h2?.(e11);
    }, children: n11 }, e11))] }), (0, t.jsxs)(M.f, { ref: A2, flex: "1", spacing: 4, p: 2, maxH: "360px", overflow: "hidden auto", children: [Y2.map(({ key: n11, name: r10, icon: s3, itemGroups: a2 }) => (0, t.jsxs)(M.f, { as: "section", spacing: 2, children: [(0, t.jsxs)(f.f, { alignItems: "center", ms: 1, children: [(0, t.jsx)(m.f, { icon: s3 }), (0, t.jsx)(U.f, { as: "h2", children: r10 })] }), a2.map(({ subcategory: n12, items: r11 }, s4) => (0, t.jsxs)(M.f, { spacing: 2, children: [a2.length > 1 && (0, t.jsx)(U.f, { fontSize: "xs", ms: 1, children: n12 }), (0, t.jsx)(E.f, { gap: "1.5", gridTemplateColumns: "1fr 1fr 1fr", maxW: "100%", children: r11.map((n13) => (0, t.jsx)(H.f, { item: n13, onDragStart: () => (0, q.A)(n13, e10, i10, o2), onDragEnd: (t10) => (0, q.G)(n13, e10, t10, c2), onClick: () => (0, q.k)(n13, e10, i10, x2, c2) }, n13.key)) })] }, s4))] }, n11)), 0 === Y2.length && (0, t.jsx)(P.f, { fontSize: "sm", color: "gray.500", p: 2, children: (0, t.jsx)(B.O, { id: "X-k8ml" }) })] })] })] });
  });
  Y.displayName = "SearchAllBlocksPanel";
  let K = ({ fit: { wrapperRef: e10, innerRef: n10, visibleCount: r10 }, categories: i10, activeCategory: o2, onSelect: c2 }) => {
    let h2 = (0, g.R)(), v2 = (0, l.useMemo)(() => i10.flat().filter(({ featureFlag: e11 }) => !e11 || h2[e11]).map((e11) => e11.key === j.T.Text ? { ...e11, shortName: a.X._({ id: "xeiujy" }) } : e11), [i10, h2]), x2 = (0, s.f)((e11, t10, n11) => {
      e11.isFocused && (0, b.E)(t10), c2(n11);
    });
    return (0, t.jsx)(d.f, { ref: e10, minW: 0, flexShrink: 1, overflow: "hidden", children: (0, t.jsx)(f.f, { ref: n10, spacing: 0.5, w: "max-content", "data-testid": "formatting-bar-category-shortcuts", children: v2.map(({ key: e11, shortName: n11, icon: i11 }, s2) => {
      let a2 = o2 === e11 ? "activeToolbar" : "toolbar", l2 = s2 >= r10;
      return (0, t.jsx)(u.y, { label: n11, children: (0, t.jsx)(p.f, { "data-testid": `formatting-bar-category-${e11}`, "aria-label": n11, variant: a2, size: "sm", icon: (0, t.jsx)(m.f, { fixedWidth: true, icon: i11 }), onMouseDown: (t10) => x2(t10, e11), onClick: (t10) => {
        0 === t10.detail && c2(e11);
      }, visibility: l2 ? "hidden" : void 0, "aria-hidden": l2 || void 0 }) }, e11);
    }) }) });
  };
  e.s(["f", 0, ({ editor: e10, showCategoryShortcuts: n10 }) => {
    let r10 = (0, y.T)(e10.state.doc), i10 = (0, v.f)(r10 ? j.B : j._), [o2, s2] = (0, l.useState)(false), [a2, c2] = (0, l.useState)(), u2 = (0, l.useRef)(null), d2 = (0, l.useCallback)((e11) => {
      c2(void 0), s2(e11);
    }, []), p2 = (() => {
      let e11 = (0, k.G)(), t10 = (0, l.useRef)(null), n11 = (0, l.useRef)(null), [r11, i11] = (0, l.useState)(1 / 0), o3 = (0, l.useCallback)(() => {
        let r12 = t10.current, o4 = n11.current;
        if (!e11 || !r12 || !o4) return;
        let s3 = r12.getBoundingClientRect(), a3 = Array.from(o4.children), l2 = a3.findIndex((e12) => {
          let { left: t11, right: n12 } = e12.getBoundingClientRect();
          return t11 < s3.left - 1 || n12 > s3.right + 1;
        });
        i11(-1 === l2 ? a3.length : l2);
      }, [e11]);
      return (0, l.useLayoutEffect)(() => {
        if (!e11) return;
        let t11 = new ResizeObserver(o3);
        return t11.observe(e11), () => t11.disconnect();
      }, [e11, o3]), (0, l.useLayoutEffect)(o3), { wrapperRef: t10, innerRef: n11, visibleCount: r11, hidden: 0 === r11 };
    })(), m2 = n10 && !p2.hidden, g2 = (0, l.useRef)(m2);
    (0, l.useLayoutEffect)(() => {
      g2.current = m2;
    });
    let b2 = (0, l.useCallback)((e11) => {
      g2.current && c2(e11);
    }, []), S2 = (0, l.useCallback)((e11) => {
      o2 && a2 === e11 ? d2(false) : (c2(e11), s2(true));
    }, [o2, a2, d2]);
    return (0, h.f)({ ref: u2, handler: (e11) => {
      let t10 = e11.target;
      !(t10 instanceof Element) || t10.closest("[data-insert-widget-popover]") || d2(false);
    } }), (0, t.jsxs)(f.f, { ref: u2, spacing: 1, flexShrink: +!!n10, minW: 0, "data-guider-highlight": "formatting-bar-insert-tools", children: [(0, t.jsx)($, { editor: e10, isOpen: o2, setIsOpen: d2, insertableCategoriesListLocalized: i10, insertMethod: x._.FORMATTING_BAR, initialCategory: a2, onCategoryChange: b2, keepFullLabel: n10 }), n10 && (0, t.jsx)(K, { fit: p2, categories: i10, activeCategory: o2 ? a2 : void 0, onSelect: S2 })] });
  }], 795283);
  var Z = e.i(175863), Q = e.i(418755), J = e.i(241894), ee = e.i(957448);
  e.i(197071);
  var et = e.i(836675), en = e.i(759237), er = e.i(425884), ei = e.i(964369);
  let eo = /* @__PURE__ */ new Set(["positionedTextbox", "positionedContentBox", "positionedImageBox", "shape"]), es = (e10) => {
    try {
      return (0, er.default)((e11) => {
        e11.walkAttributes((e12) => {
          void 0 !== e12.value && (e12.quoteMark = '"');
        });
      }).processSync(e10, { lossless: false });
    } catch {
      return e10.trim();
    }
  }, ea = (e10) => {
    e10.each((e11) => {
      "atrule" === e11.type && e11.nodes && (ea(e11), 0 === e11.nodes.length && e11.remove());
    });
  }, el = (e10, t10) => {
    if (!e10) return { css: null, removed: false };
    let n10 = es(t10), r10 = false;
    try {
      let t11 = en.f.parse(e10);
      if (t11.walkRules((e11) => {
        let t12, i10 = e11.parent?.type === "rule";
        (es(e11.selector) === n10 || i10 && es((t12 = e11.selector, (0, ei.z)(t12).map((e12) => e12.includes("&") ? e12 : `& ${e12}`).join(", "))) === n10) && (e11.remove(), r10 = true);
      }), !r10) return { css: e10, removed: false };
      return ea(t11), { css: t11.toString().trim() || null, removed: true };
    } catch {
      return { css: e10, removed: false };
    }
  }, ec = (e10, t10) => {
    if (t10 < 0 || t10 > e10.content.size) return null;
    let n10 = e10.resolve(t10);
    for (let e11 = n10.depth; e11 >= 1; e11--) {
      let t11 = n10.node(e11);
      if ("card" === t11.type.name) return { pos: n10.before(e11), node: t11 };
    }
    return null;
  }, eu = (e10) => {
    let [t10, n10] = (0, l.useState)(null), r10 = e10?.pos ?? -1, i10 = e10?.node ?? null, s2 = ((e11) => {
      if (!e11) return "";
      let { pos: t11, node: n11 } = e11, r11 = n11.isTextblock ? "" : String(n11.childCount);
      return `${t11}|${n11.type.name}|${n11.attrs.class ?? ""}|${n11.attrs.style ?? ""}|${r11}`;
    })(e10), a2 = (0, et.f)((e11) => {
      if (!i10) return "";
      if ("card" === i10.type.name) return i10.attrs.css ?? "";
      let t11 = ec(e11.doc, r10);
      return t11?.node.attrs.css ?? "";
    });
    return (0, o.f)((e11) => {
      if (!i10) return void n10(null);
      let t11 = (i10.attrs.class ?? "").split(/\s+/).filter(Boolean).length > 0, o2 = !!i10.attrs.style && !eo.has(i10.type.name), a3 = null;
      if ("card" === i10.type.name) i10.attrs.css && (a3 = { pos: r10, selectors: "all" });
      else {
        let t12 = ec(e11.state.doc, r10), n11 = t12?.node.attrs.css, o3 = e11.view.nodeDOM(r10);
        if (t12 && n11 && o3 instanceof Element) {
          let n12 = `[data-card-id="${String(t12.node.attrs.id ?? "")}"]`, s3 = (0, ei.x)().filter((e12) => "card" === e12.source && !!e12.scope?.includes(n12)), l3 = /* @__PURE__ */ new Set();
          i10.forEach((t13, n13) => {
            if (!t13.isBlock) return;
            let i11 = e11.view.nodeDOM(r10 + 1 + n13);
            i11 instanceof Element && l3.add(i11);
          });
          let c2 = Array.from(new Set((0, ei.y)(o3, s3, l3).filter((e12) => !e12.condition?.includes("@container")).map((e12) => e12.selector)));
          c2.length && (a3 = { pos: t12.pos, selectors: c2 });
        }
      }
      let l2 = t11 || o2 || a3 ? { clearClass: t11, clearStyle: o2, card: a3 } : null;
      n10((e12) => {
        var t12, n11;
        let r11, i11;
        return e12?.key === s2 && (t12 = e12.clearable, t12 === (n11 = l2) || t12 && n11 && t12.clearClass === n11.clearClass && t12.clearStyle === n11.clearStyle && (t12.card && n11.card ? t12.card.pos === n11.card.pos && (r11 = t12.card.selectors, i11 = n11.card.selectors, "all" === r11 || "all" === i11 ? r11 === i11 : r11.length === i11.length && r11.every((e13, t13) => e13 === i11[t13])) : t12.card === n11.card)) ? e12 : { key: s2, clearable: l2 };
      });
    }, [s2, a2]), t10?.key === s2 ? t10.clearable : null;
  }, ed = (e10) => {
    let { selection: t10, doc: n10 } = e10;
    if (t10.empty) return false;
    let r10 = false;
    for (let { $from: e11, $to: i10 } of t10.ranges) if (n10.nodesBetween(e11.pos, i10.pos, (e12) => (e12.marks.length > 0 && (r10 = true), !r10)), r10) break;
    return r10;
  }, ef = (e10) => {
    let t10 = eu(e10);
    return (0, et.f)(ed) || null !== t10;
  }, ep = ({ target: e10, menuItem: n10 = false }) => {
    let i10 = eu(e10), o2 = (0, et.f)(ed), l2 = (0, s.f)((t10) => {
      let n11 = t10.chain().unsetAllMarks();
      if (e10 && i10) {
        let { pos: r10 } = e10, o3 = t10.state.doc.nodeAt(r10);
        if (o3) {
          let e11 = {};
          i10.clearClass && o3.attrs.class && (e11.class = null), i10.clearStyle && o3.attrs.style && (e11.style = null), Object.keys(e11).length && n11.updateAttributesAtPos(r10, e11);
        }
        if (i10.card) {
          let e11 = t10.state.doc.nodeAt(i10.card.pos), r11 = e11?.attrs.css ?? null;
          if (e11 && r11) {
            let e12 = "all" === i10.card.selectors ? null : ((e13, t11) => {
              let n12 = e13 ?? null, r12 = false;
              for (let e14 of t11) {
                let { css: t12, removed: i11 } = el(n12, e14);
                i11 && (r12 = true, n12 = t12);
              }
              return { css: n12, removed: r12 };
            })(r11, i10.card.selectors).css;
            e12 !== r11 && n11.updateAttributesAtPos(i10.card.pos, { css: e12 });
          }
        }
      }
      n11.run();
    });
    if (!o2 && !i10) return null;
    let c2 = a.X._({ id: "bj5jMy" });
    return (0, t.jsx)(u.B, { label: c2, "aria-label": c2, icon: r.Wn, onClick: l2, menuItem: n10, testId: "removeFormatting" });
  };
  e.s(["a", 0, ep, "w", 0, ef], 714136);
  var eh = e.i(119099), em = e.i(75524), eg = e.i(353865);
  e.i(528403);
  var ev = e.i(951190);
  let ex = (e10) => {
    let { $from: t10 } = e10, n10 = t10.nodeAfter;
    if (n10 && (0, eg.U)(n10)) return { pos: t10.pos, node: n10 };
    for (let e11 = t10.depth; e11 > 0; e11--) {
      let n11 = t10.node(e11);
      if ((0, eg.U)(n11)) return { pos: t10.before(e11), node: n11 };
    }
    return null;
  }, ey = (e10) => ((e11, t10) => {
    if (e11 instanceof eh.f) {
      if (1 !== e11.positions.length) return null;
      let t11 = e11.positions[0], n11 = e11.$from.doc.nodeAt(t11);
      return n11 ? { pos: t11, node: n11 } : null;
    }
    if (e11 instanceof ev.f) {
      let { $anchorCell: t11, $headCell: n11 } = e11;
      if (t11.pos !== n11.pos) return null;
      let r11 = t11.nodeAfter;
      return r11 ? { pos: t11.pos, node: r11 } : null;
    }
    if (e11 instanceof Z.C) return { pos: e11.from, node: e11.node };
    if (!(e11 instanceof Z.k)) return null;
    let { $from: n10, $to: r10 } = e11;
    return n10.depth > 0 && n10.parent.isTextblock ? n10.sameParent(r10) ? { pos: n10.before(), node: n10.parent } : null : t10;
  })(e10, ex(e10));
  e.s(["n", 0, ex, "d", 0, ey], 680266);
  var eb = e.i(383438), ek = e.i(551880), ej = e.i(858846), eS = e.i(406112), eC = e.i(593624), ew = e.i(455129);
  let eE = ":not(& .chakra-popover__popper *):not(& .chakra-menu__menu-list *)", eO = { [`& .chakra-button${eE}, & .chakra-input${eE}`]: { fontSize: "xs", "--fa-fw-width": "13px" }, [`& .chakra-button${eE}`]: { columnGap: 1.5, minW: "25px" }, [`& .chakra-button${eE} > .chakra-button__icon`]: { marginInline: 0 }, [`& .chakra-button${eE} svg, & .chakra-button${eE} .fa-layers`]: { boxSize: "13px" }, [`& .chakra-button${eE} svg[data-toolbar-chevron]`]: { boxSize: 2.5 }, [`& .chakra-button${eE} svg[data-prefix="fad"]`]: { boxSize: 3.5, "--fa-fw-width": "0.875rem" } };
  e.s(["f", 0, eO], 472423);
  let eT = [{ name: "preventOverflow", options: { padding: 16 } }], eI = ({ icon: e10, label: r10, testId: i10, tools: o2, children: a2 }) => {
    let { isOpen: c2, onOpen: f2, onClose: p2 } = (0, eS.f)(), h2 = (0, l.useRef)(null), g2 = (0, l.useRef)(null), v2 = (0, s.f)((e11) => {
      p2(), (0, ew.U)(e11);
    }), x2 = (0, l.useMemo)(() => ({ close: v2, horizontal: true, element: h2 }), [v2]);
    return (0, l.useEffect)(() => {
      if (!c2) return;
      let e11 = (e12) => {
        g2.current !== e12 && v2();
      };
      return document.addEventListener("pointerdown", e11), () => {
        document.removeEventListener("pointerdown", e11);
      };
    }, [c2, v2]), (0, t.jsx)(A.f, { isLazy: true, isOpen: c2, onOpen: f2, onClose: v2, placement: "bottom-start", closeOnBlur: false, closeOnEsc: false, returnFocusOnClose: false, initialFocusRef: h2, modifiers: eT, children: (0, t.jsxs)(d.f, { onPointerDownCapture: (e11) => {
      g2.current = e11.nativeEvent;
    }, children: [(0, t.jsx)(u.y, { label: r10, children: (0, t.jsx)(d.f, { children: (0, t.jsx)(_.f, { children: (0, t.jsx)(C.f, { variant: "toolbar", "aria-label": r10, "data-testid": i10, onMouseDown: b.E, rightIcon: (0, t.jsx)(eC.f, {}), children: (0, t.jsx)(m.f, { icon: e10 }) }) }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(D.f, { ref: h2, "data-in-editor-focus": "editor", "aria-label": r10, w: "max-content", maxW: "calc(100vw - 2rem)", zIndex: "modalPopover", rootProps: { zIndex: "modalPopover" }, dir: "ltr", p: 1.5, _focusVisible: { outline: 0, shadow: "xl" }, onKeyDown: (e11) => {
      "Escape" !== e11.key || e11.nativeEvent.isComposing || h2.current?.contains(e11.target) && (e11.preventDefault(), e11.stopPropagation(), v2());
    }, children: (0, t.jsx)(u.H.Provider, { value: x2, children: (0, t.jsxs)(n.f, { spacing: 2, rowGap: 2, size: "sm", alignItems: "center", flexWrap: "wrap", "data-testid": "toolbar-overflow", sx: { ...eO, [`& > .${ej.r}:first-child`]: { display: "none" } }, children: [o2, o2 && a2 && (0, t.jsx)(ej.m, {}), a2] }) }) }) })] }) });
  }, eA = ({ label: e10, testId: n10 = "toolbar-more-options", tools: i10, children: o2 }) => {
    let s2 = e10 ?? a.X._({ id: "3Siwmw" });
    return (0, t.jsx)(eI, { icon: r.vm, label: s2, testId: n10, tools: i10, children: o2 });
  };
  e.s(["f", 0, eA], 621012);
  let eD = (0, l.createContext)(null), e_ = eD.Provider, eR = () => (0, l.useContext)(eD), eM = ({ box: e10, moreItems: i10, tools: o2, pinnedAction: s2, stylingTarget: l2 }) => {
    let c2 = (0, Q.g)(ek.Uf);
    return (0, t.jsxs)(f.f, { spacing: 1, alignItems: "center", children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(f.f, { spacing: 1, alignItems: "center", onPointerDownCapture: e10.releaseBlockSelection, onClickCapture: e10.releaseBlockSelection, children: e10.freeformControls }), (0, t.jsx)(ej.m, {}), (0, t.jsxs)(n.f, { spacing: 0, size: "sm", alignItems: "center", onMouseDown: b.E, children: [(0, t.jsxs)(eA, { tools: o2, children: [i10, void 0 !== l2 && (0, t.jsx)(ep, { target: l2, menuItem: true }), (0, t.jsxs)(n.f, { spacing: 0, onPointerDownCapture: e10.releaseBlockSelection, onClickCapture: e10.releaseBlockSelection, children: [e10.duplicateBox && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "euc6Ns" }), icon: r.vf, onClick: e10.duplicateBox, testId: "duplicate-node-button", closesToolbarRow: true }), e10.deleteBox && (0, t.jsx)(J.f, { menuItem: true, handleDelete: e10.deleteBox })] })] }), e10.addComment && !c2 && (0, t.jsx)(u.B, { icon: r.fL, label: a.X._({ id: "oFsfkI" }), onClick: () => {
      e10.releaseBlockSelection(), e10.addComment?.();
    }, testId: "node-add-comment" }), s2] })] });
  };
  e.s(["U", 0, e_, "Y", 0, eM, "H", 0, eR], 819113);
  let eP = ({ selection: e10, handleDelete: n10, deleteDisabled: i10 = false, handleDuplicate: o2, handleComment: l2, showComment: c2 = false, showDuplicate: d2 = true, noDivider: f2 = false, moreItems: p2, tools: h2 }) => {
    let m2 = (0, Q.g)(ek.Uf), g2 = e10 instanceof Z.C ? e10 : null, v2 = (0, s.f)(() => {
      l2 ? l2() : g2 && (0, eb.f)(g2);
    }), x2 = ey(e10), y2 = ef(x2), b2 = d2 && g2 && (0, t.jsx)(ee.f, { menuItem: true, selection: g2, handleDuplicate: o2 }), k2 = !h2 && !p2 && !y2 && !b2, j2 = eR();
    return j2 ? (0, t.jsx)(eM, { box: j2, moreItems: p2, tools: h2, stylingTarget: x2 }) : (0, t.jsxs)(t.Fragment, { children: [!f2 && (0, t.jsx)(ej.m, {}), k2 ? (0, t.jsx)(J.f, { handleDelete: n10, disabled: i10 }) : (0, t.jsxs)(eA, { tools: h2, children: [p2, (0, t.jsx)(ep, { target: x2, menuItem: true }), b2, (0, t.jsx)(J.f, { menuItem: true, handleDelete: n10, disabled: i10 })] }), c2 && !m2 && (l2 || g2) && (0, t.jsx)(u.B, { icon: r.fL, label: a.X._({ id: "oFsfkI" }), onClick: v2, testId: "node-add-comment" })] });
  };
  e.s(["f", 0, eP], 733437);
  let eL = /* @__PURE__ */ new Set(["blockquote", "toggle", "math_display"]), eF = (e10) => e10 instanceof Z.C && eL.has(e10.node.type.name);
  e.s(["s", 0, ({ selection: e10 }) => eF(e10) ? (0, t.jsx)(n.f, { spacing: 2, size: "sm", alignItems: "center", children: (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, noDivider: true }) }) : null, "B", 0, eF], 161754);
  var eU = e.i(891494), eN = e.i(896620);
  e.i(841711);
  var eB = e.i(899990), ez = e.i(448906);
  e.i(619444);
  var eG = e.i(691149), eX = e.i(55985), eH = e.i(802150);
  let eW = [{ value: "left", icon: r.ZM, label: () => a.X._({ id: "IR6Txi" }) }, { value: "center", icon: r.ZS, iconRotation: 90, label: () => a.X._({ id: "8nOdkO" }) }, { value: "right", icon: r.T1, label: () => a.X._({ id: "pd0UH2" }) }], eq = [{ value: "left", icon: r.nD, label: () => a.X._({ id: "VjjKVj" }) }, { value: "center", icon: r.EZ, label: () => a.X._({ id: "95ckMP" }) }, { value: "right", icon: r.jV, label: () => a.X._({ id: "vTKw81" }) }], eV = [{ value: "top", icon: r.v9, label: () => a.X._({ id: "_Q0jUh" }) }, { value: "center", icon: r.ZS, label: () => a.X._({ id: "QhuQN2" }) }, { value: "bottom", icon: r.f4, label: () => a.X._({ id: "EPnxoe" }) }], e$ = ({ currentAlign: e10, onAlignChange: n10, iconStyle: r10 = "edge" }) => {
    let i10 = "text" === r10 ? eq : eW, o2 = ((e11) => {
      switch (e11) {
        case "left":
        case "start":
          return "left";
        case "center":
        case "middle":
          return "center";
        case "right":
        case "end":
          return "right";
        default:
          return;
      }
    })(e10), s2 = i10.find((e11) => e11.value === o2), l2 = s2?.icon || i10[0].icon, c2 = (0, L.W)("gray.100", "elevation.3");
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "0j-RGO" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: l2, rotation: s2?.iconRotation }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "horizontal-align-dropdown" }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, minW: "auto", p: 1, children: i10.map(({ value: e11, icon: r11, iconRotation: i11, label: s3 }) => (0, t.jsx)(eH.z, { "data-testid": `horizontal-align-${e11}`, borderRadius: "md", bg: o2 === e11 ? c2 : void 0, onClick: () => n10(e11), icon: (0, t.jsx)(m.f, { icon: r11, rotation: i11, fixedWidth: true }), children: s3() }, e11)) })] });
  }, eY = ({ currentAlign: e10, onAlignChange: n10 }) => {
    let i10 = ((e11) => {
      switch (e11) {
        case "top":
        case "start":
          return "top";
        case "center":
        case "middle":
          return "center";
        case "bottom":
        case "end":
          return "bottom";
        default:
          return;
      }
    })(e10), o2 = eV.find((e11) => e11.value === i10), s2 = o2?.icon || r.v9, l2 = (0, L.W)("gray.100", "elevation.3");
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "-ysFds" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: s2 }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "vertical-align-dropdown" }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, minW: "auto", p: 1, children: eV.map(({ value: e11, icon: r10, label: o3 }) => (0, t.jsx)(eH.z, { "data-testid": `vertical-align-${e11}`, borderRadius: "md", bg: i10 === e11 ? l2 : void 0, onClick: () => n10(e11), icon: (0, t.jsx)(m.f, { icon: r10, fixedWidth: true }), children: o3() }, e11)) })] });
  };
  e.s(["G", 0, e$, "U", 0, eY], 399180);
  var eK = e.i(49202), eZ = e.i(6419), eQ = e.i(704416), eJ = e.i(864935), e0 = e.i(215531), e1 = e.i(719989);
  let e2 = (e10, n10 = "") => {
    let r10 = (0, k._)(e10.length, [n10, ...e10.map((e11) => e11.key)].join("|")), i10 = new Set(e10.slice(Math.max(0, e10.length - r10)).map((e11) => e11.key)), o2 = {};
    for (let t10 of e10) o2[t10.key] = i10.has(t10.key) ? null : t10.inline;
    let s2 = (e11) => e11.length > 0 ? e11.map((e12) => (0, t.jsx)(l.Fragment, { children: e12.inline }, e12.key)) : null;
    return { inline: o2, bar: s2(e10.filter((e11) => !i10.has(e11.key))), folded: s2(e10.filter((e11) => i10.has(e11.key))) };
  };
  e.s(["f", 0, e2], 940437), e.s(["f", 0, ({ editor: e10, selection: i10 }) => {
    let o2 = e10.getAttributes("button"), { href: l2 } = o2, c2 = (0, Q.g)(ek.UK), p2 = (0, eB.f)(c2), h2 = (0, ez.f)(p2), g2 = (0, eG.f)(p2), v2 = o2.color, x2 = i10 instanceof Z.C && "buttonGroup" === i10.node.type.name ? i10.node : null, y2 = x2 ?? i10.$from.node(-1), k2 = eQ.j[y2.type.name], j2 = (0, eQ.m)().filter((e11) => k2.variants.includes(e11.key)), S2 = (0, s.f)((e11) => x2 ? e11.commands.deleteSelectionAndSelectNear() : e11.commands.handleButtonDelete(false)), w2 = (0, s.f)((e11) => {
      let { selection: t10 } = e11.state, n10 = e11.state.doc.resolve(t10.from), r10 = t10 instanceof Z.C ? t10.node : n10.node(), i11 = (0, eZ.Z)(n10);
      eK.T.emit(eK.X.CREATE_COMMENT_FROM_SELECTION, { selectionPos: t10.from, parentPos: i11 && !(0, eg.U)(i11.node) ? i11.pos : t10.from, text: (0, e0.f)(r10) });
    }), E2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes("button", { color: t10 });
    }), O2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes("button", { href: t10 });
    }), T2 = (0, s.f)((e11) => {
      e11.commands.updateAttributes("button", { href: "" });
    }), I2 = (0, s.f)((e11, t10) => {
      t10 && t10 !== (0, eJ.q)(e11.state) && e11.chain().toggleHorizontalAlign(t10).run();
    }), M2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes("button", { variant: t10 });
    }), P2 = [];
    x2 || P2.push({ key: "link", inline: (0, t.jsxs)(A.f, { isLazy: true, placement: "bottom", returnFocusOnClose: false, children: [(0, t.jsx)(eN.f, { placement: "top", label: (0, t.jsx)(B.O, { id: "yzF66j" }), children: (0, t.jsx)(d.f, { children: (0, t.jsx)(_.f, { children: (0, t.jsx)(C.f, { variant: l2 ? "activeToolbar" : "toolbar", size: "sm", "aria-label": a.X._({ id: "yzF66j" }), onMouseDown: b.E, "data-testid": "button-link-popover-trigger", children: (0, t.jsx)(m.f, { icon: r.f0, fixedWidth: true }) }) }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(D.f, { w: "22rem", zIndex: "modalPopover", "data-in-editor-focus": true, children: (0, t.jsx)(eU.f, { children: (0, t.jsx)(eX.f, { href: l2 || "", updateHref: O2, clearHref: T2, removeLink: l2 ? T2 : void 0, editor: e10 }) }) }) })] }) }), j2.length >= 2 && P2.push({ key: "variants", inline: (0, t.jsx)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: j2.map(({ name: n10, icon: r10, key: i11 }) => (0, t.jsx)(u.B, { label: n10, icon: r10, onClick: () => M2(i11), isActive: e10.isActive("button", { variant: i11 }), my: 0 }, n10)) }) }), k2.colorEnabled && P2.push({ key: "color", inline: (0, t.jsx)(e1.f, { color: v2 || (g2 ? null : h2), customModeColor: v2 || null, onColorChange: E2, analyticsSource: "ButtonColor", currentThemeColor: p2 }) }), k2.alignEnabled && P2.push({ key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: (0, eJ.q)(e10.state) ?? void 0, onAlignChange: I2 })] }) });
    let { bar: L2, folded: F2 } = e2(P2);
    return (0, t.jsxs)(f.f, { spacing: 2, children: [L2, (0, t.jsx)(eP, { selection: i10, handleDelete: S2, handleComment: w2, showComment: true, showDuplicate: false, tools: F2 })] });
  }], 517800);
  var e4 = e.i(799054);
  e.s(["f", 0, ({ selection: e10 }) => {
    let n10 = e10.node.attrs, r10 = (0, s.f)((t10, n11) => {
      t10.chain().updateAttributes("calloutBox", { color: n11 }).setNodeSelection(e10.from).run();
    }), { bar: i10, folded: o2 } = e2([{ key: "style", inline: (0, t.jsx)(e4.f, { attrs: n10, selection: e10 }) }, { key: "color", inline: (0, t.jsx)(e1.f, { color: n10.color || void 0, onColorChange: r10, analyticsSource: "CalloutBox" }) }]);
    return (0, t.jsxs)(f.f, { spacing: 2, alignItems: "center", children: [i10, (0, t.jsx)(eP, { selection: e10, showDuplicate: false, tools: o2 })] });
  }], 757304);
  var e5 = e.i(376556), e3 = e.i(956053), e6 = e.i(979504), e8 = e.i(459014), e7 = e.i(24066), e9 = e.i(892493), te = e.i(555027), tt = e.i(977581);
  e.s(["f", 0, ({ editor: e10, selection: i10 }) => {
    let { node: o2, from: l2 } = i10, c2 = o2.attrs, d2 = i10.$from.parent, f2 = d2.attrs.id, p2 = d2.attrs.layout, h2 = (0, tt.i)(i10.$from, eg.U).length > 1, { hasImage: m2, hasAccentImage: g2, canChangeFit: v2, fitType: x2, showChangeFocusPoint: y2 } = (0, e9.A)(c2, p2), b2 = "fit" === x2, k2 = (0, s.f)((e11) => {
      e11.commands.updateAttributesAtPos(l2, { fitType: b2 ? "fill" : "fit" });
    }), j2 = (0, s.f)((e11) => {
      e11.commands.convertImageToImageCard();
    }), S2 = (0, e6.f)({ source: "card-accent-formatting-menu", getPos: () => l2, findParentCard: true }), C2 = () => {
      f2 && e8.f.emit("toggleEditBackgroundDrawer", { openDrawer: true, cardId: f2 });
    }, { showImageCardOptions: w2, imageCardActionsMenuItems: E2 } = (0, te.f)({ disabled: !g2, canSetAsAccent: !h2, onTurnIntoCard: j2, onSetCardLayout: S2, isAccentImage: true, canTurnIntoCard: m2, selectedLayout: p2 }), O2 = [];
    v2 && O2.push({ key: "fit", inline: (0, t.jsx)(u.B, { label: b2 ? a.X._({ id: "sShDhp" }) : a.X._({ id: "VPxUGR" }), icon: r.R9, isActive: b2, onClick: k2 }) }), y2 && O2.push({ key: "focusPoint", inline: (0, t.jsx)(e5.f, { pos: l2, node: o2, isDisabled: b2 }) }), O2.push({ key: "editImage", inline: (0, t.jsxs)(t.Fragment, { children: [(v2 || y2) && (0, t.jsx)(ej.m, {}), w2 ? (0, t.jsx)(e3.f, { onEditImage: C2, imageCardMenuItems: E2, variant: "toolbar" }) : (0, t.jsx)(u.B, { label: g2 ? a.X._({ id: "XQFMOm" }) : a.X._({ id: "P5MuiB" }), icon: r.Vq, onClick: C2, closesToolbarRow: true })] }) }), g2 && O2.push({ key: "removeImage", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(u.B, { label: a.X._({ id: "sGYCGx" }), icon: r.tZ, color: "red.500", onClick: () => (0, e7.$)(e10, l2, true) })] }) }), O2.push({ key: "removeLayout", inline: (0, t.jsx)(u.B, { label: a.X._({ id: "6vLq-T" }), icon: r.LT, color: "red.500", onClick: () => (0, e7.$)(e10, l2, false) }) });
    let { bar: T2, folded: I2 } = e2(O2);
    return (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [T2, I2 && (0, t.jsx)(eA, { tools: I2 })] });
  }], 188992);
  var tn = e.i(158417), tr = e.i(564246), ti = e.i(48735), to = e.i(47735);
  e.i(795399);
  var ts = e.i(403619), ta = e.i(195676);
  let tl = (e10) => {
    switch (e10) {
      case "auto":
        return { label: (0, t.jsx)(B.O, { id: "R9Khdg" }), description: (0, t.jsx)(B.O, { id: "KfTcwv" }) };
      case "expand":
        return { label: (0, t.jsx)(B.O, { id: "1A3EXy" }), description: (0, t.jsx)(B.O, { id: "UQfa08" }) };
      case "custom":
        return { label: (0, t.jsx)(B.O, { id: "8Tg_JR" }), description: (0, t.jsx)(B.O, { id: "hbkvoL" }) };
      case "fill":
        return { label: (0, t.jsx)(B.O, { id: "TuM2Yu" }), description: (0, t.jsx)(B.O, { id: "IlEYmZ" }) };
      case "fit":
        return { label: (0, t.jsx)(B.O, { id: "u4iXQi" }), description: (0, t.jsx)(B.O, { id: "eD2KdG" }) };
    }
  }, tc = ({ value: e10, options: n10, onChange: i10, kind: o2 }) => {
    let s2 = "size" === o2 ? (0, t.jsx)(B.O, { id: "Cj2Gtd" }) : (0, t.jsx)(B.O, { id: "1-Obl3" }), l2 = "size" === o2 ? "image-size" : "image-fit";
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: s2, shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", size: "sm", "data-testid": "size" === o2 ? "image-size-settings" : "image-fit-dropdown", "aria-label": "size" === o2 ? a.X._({ id: "Cj2Gtd" }) : a.X._({ id: "1-Obl3" }), rightIcon: (0, t.jsx)(eC.f, {}), onMouseDown: b.E, children: tl(e10).label }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, children: n10.map((n11) => (0, t.jsx)(eH.z, { value: n11, role: "menuitemradio", "aria-checked": n11 === e10, "data-testid": `${l2}-option-${n11}`, icon: (0, t.jsx)(d.f, { visibility: n11 === e10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld }) }), onMouseDown: b.E, onClick: () => i10(n11), children: (0, t.jsxs)(M.f, { spacing: 0, maxW: "xs", children: [(0, t.jsx)(P.f, { children: tl(n11).label }), (0, t.jsx)(P.f, { fontSize: "sm", color: "gray.500", children: tl(n11).description })] }) }, n11)) })] });
  }, tu = ({ node: e10, pos: n10 }) => {
    let r10 = e10.attrs, i10 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributesAtPos(n10, (0, ta.Q)(r10, t10));
    }), o2 = { kind: "fit", value: "contain" === (0, ts.f)(r10) ? "fit" : "fill", options: ["fill", "fit"], onChange: i10 };
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tc, { ...o2 }), (0, t.jsx)(e5.f, { node: e10, pos: n10, isDisabled: "cover" !== (0, ts.f)(r10) })] });
  };
  var td = e.i(334562), tf = e.i(417781), tp = e.i(910648), th = e.i(49391), tm = e.i(525281), tg = e.i(721455), tv = e.i(148318), tx = e.i(704273), ty = e.i(304521), tb = e.i(549022), tk = e.i(227909), tj = e.i(402818), tS = e.i(812405), tC = e.i(865786), tw = e.i(878726), tE = e.i(595995), tO = e.i(654656), tT = e.i(855633), tI = e.i(953551);
  let tA = "360px", tD = { height: "auto", py: 1.5, "& > span": { display: "flex", alignItems: "center" } }, t_ = ({ options: e10, current: n10, onChange: r10, onReselect: i10, testIdPrefix: o2 = "cell-mode" }) => (0, t.jsx)(tE.i, { isFitted: true, variant: "soft-rounded", size: "sm", index: e10.findIndex(({ value: e11 }) => e11 === n10), onChange: (t10) => r10(e10[t10].value), children: (0, t.jsx)(tw.f, { gap: 1, children: e10.map(({ value: e11, label: r11, icon: s2 }) => (0, t.jsxs)(tC.f, { gap: 2, whiteSpace: "nowrap", "data-testid": `${o2}-${e11}`, onClick: i10 && e11 === n10 ? () => i10(e11) : void 0, children: [(0, t.jsx)(m.f, { icon: s2 }), r11] }, e11)) }) }), tR = ({ onReset: e10, testId: n10 }) => {
    let i10 = (0, L.W)("gray.50", "elevation.1");
    return (0, t.jsx)(w.f, { justifyContent: "center", alignItems: "center", px: 5, py: 3, bg: i10, mt: 2, children: (0, t.jsx)(C.f, { variant: "link", size: "sm", colorScheme: "gray", leftIcon: (0, t.jsx)(m.f, { icon: r.ir }), onClick: e10, "data-testid": n10, children: (0, t.jsx)(B.O, { id: "L-rMC9" }) }) });
  }, tM = ({ icon: e10, color: n10 }) => {
    let r10 = (0, L.W)("blackAlpha.400", "whiteAlpha.900");
    return (0, t.jsxs)(tO.f, { spacing: "2px", lineHeight: "1", children: [(0, t.jsx)(m.f, { icon: e10 }), (0, t.jsx)(d.f, { w: 5, h: "4px", bg: n10 ?? "transparent", borderRadius: "sm", borderWidth: "1px", borderColor: n10 ? "blackAlpha.400" : r10, borderStyle: n10 ? "solid" : "dashed" })] });
  }, tP = ({ label: e10, value: n10, min: r10, max: i10, step: o2, formatValue: s2, onChange: a2, testId: c2 }) => {
    let [u2, d2] = (0, l.useState)(false);
    return (0, t.jsxs)(tO.f, { align: "stretch", spacing: 2, px: "2", children: [(0, t.jsx)(P.f, { fontSize: "sm", children: e10 }), (0, t.jsxs)(f.f, { spacing: 3, children: [(0, t.jsx)(P.f, { fontSize: "xs", color: "gray.500", children: r10 }), (0, t.jsxs)(tS.k, { value: n10, min: r10, max: i10, step: o2, onChange: a2, onMouseEnter: () => d2(true), onMouseLeave: () => d2(false), colorScheme: "blue", size: "md", flex: 1, "data-testid": c2, children: [(0, t.jsx)(tS.p, { children: (0, t.jsx)(tS.y, {}) }), (0, t.jsx)(eN.f, { placement: "top", isOpen: u2, label: s2(n10), children: (0, t.jsx)(tS.n, {}) })] }), (0, t.jsx)(P.f, { fontSize: "xs", color: "gray.500", minW: "30px", textAlign: "end", children: i10 })] })] });
  }, tL = ({ fillStyle: e10, color: n10, customModeColor: i10 = n10 ?? null, fillOpacity: o2, onChangeFillStyle: s2, onChangeColor: l2, onChangeFillOpacity: c2, onReset: u2 }) => {
    let f2 = (0, ew.y)(), p2 = "none" === e10 ? null : n10 ?? null, h2 = (0, tI.M)("none" === e10 ? null : i10);
    return (0, t.jsxs)(tg.k, { isLazy: true, autoSelect: false, onOpen: h2.resetCustomMode, onClose: f2, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "r8c0fj" }), children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", size: "sm", "data-formatting-menu-button": true, "data-testid": "cell-fill-menu-button", sx: tD, rightIcon: (0, t.jsx)(eC.f, {}), onMouseDown: b.E, children: (0, t.jsx)(tM, { icon: r.nV, color: "none" === e10 ? void 0 : n10 }) }) }), (0, t.jsxs)(tx.f, { overflow: "hidden", w: tA, p: 0, "data-in-editor-focus": true, children: [(0, t.jsxs)(tO.f, { divider: (0, t.jsx)(tj.f, {}), align: "stretch", px: 2, pt: 2, children: [(0, t.jsx)(t_, { options: [{ value: "none", label: a.X._({ id: "MaFhfZ" }), icon: r._j }, { value: "solid", label: a.X._({ id: "TuM2Yu" }), icon: r.xl }, { value: "transparent", label: a.X._({ id: "sQyiWm" }), icon: r.EY }], current: e10, onChange: s2 }), (0, t.jsx)(tT.u, { currentColor: p2, customMode: h2, setColor: l2, wrapColors: true }), "transparent" === e10 && (0, t.jsx)(d.f, { py: 2, children: (0, t.jsx)(tP, { label: (0, t.jsx)(B.O, { id: "aoLy25" }), value: o2 ?? 25, min: 0, max: 100, step: 5, formatValue: (e11) => `${e11}%`, onChange: c2, testId: "cell-fill-opacity-slider" }) })] }), (0, t.jsx)(tR, { onReset: () => {
      h2.exitCustomMode(), u2();
    }, testId: "cell-fill-reset" })] })] });
  }, tF = [{ value: "sm", px: 1 }, { value: "md", px: 2 }, { value: "lg", px: 4 }], tU = ({ current: e10, onChange: n10 }) => (0, t.jsxs)(tO.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(P.f, { px: "2", fontSize: "sm", children: (0, t.jsx)(B.O, { id: "HzF9i3" }) }), (0, t.jsx)(tE.i, { variant: "soft-rounded", size: "sm", index: tF.findIndex(({ value: t10 }) => t10 === e10), onChange: (e11) => n10(tF[e11].value), children: (0, t.jsx)(tw.f, { gap: 1, px: 2, children: tF.map(({ value: e11, px: n11 }) => (0, t.jsx)(eN.f, { placement: "top", label: "sm" === e11 ? a.X._({ id: "hX-V8X" }) : "md" === e11 ? a.X._({ id: "NsbGKw" }) : a.X._({ id: "Fs42Te" }), children: (0, t.jsx)(tC.f, { py: 2, "data-testid": `cell-stroke-${e11}`, children: (0, t.jsx)(d.f, { w: 4, h: `${n11}px`, bg: "currentColor", borderRadius: "full" }) }) }, e11)) }) })] }), tN = ({ border: e10, borderRadius: n10, defaultBorderRadius: i10, showBorderRadius: o2, onChangeBorder: s2, onChangeBorderRadius: l2, onReset: c2 }) => {
    let u2 = (0, ew.y)(), f2 = e10?.style ?? "none", p2 = e10?.style && "none" !== e10.style ? e10.style : "solid", h2 = e10?.color ?? null, m2 = (0, tI.M)(h2);
    return (0, t.jsxs)(tg.k, { isLazy: true, autoSelect: false, onOpen: m2.resetCustomMode, onClose: u2, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "dCIGNG" }), children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", size: "sm", "data-formatting-menu-button": true, "data-testid": "cell-border-menu-button", sx: tD, rightIcon: (0, t.jsx)(eC.f, {}), onMouseDown: b.E, children: (0, t.jsx)(tM, { icon: r.xl, color: "none" === f2 ? void 0 : e10?.color }) }) }), (0, t.jsxs)(tx.f, { overflow: "hidden", w: tA, p: 0, "data-in-editor-focus": true, children: [(0, t.jsxs)(tO.f, { divider: (0, t.jsx)(tj.f, {}), align: "stretch", px: 2, pt: 2, children: [(0, t.jsx)(tO.f, { align: "stretch", spacing: 3, children: (0, t.jsx)(t_, { options: [{ value: "none", label: a.X._({ id: "5bIdhE" }), icon: r._j }, { value: "solid", label: a.X._({ id: "5bi1la" }), icon: r.xl }, { value: "dashed", label: a.X._({ id: "NsYAid" }), icon: r.pg }], current: f2, onChange: (t10) => {
      s2({ ...e10 ?? {}, style: t10 });
    } }) }), (0, t.jsx)(tT.u, { currentColor: h2, customMode: m2, setColor: (t10) => {
      s2({ ...e10 ?? {}, style: p2, color: t10 });
    }, wrapColors: true }), "none" !== f2 && (0, t.jsx)(d.f, { py: 2, children: (0, t.jsx)(tU, { current: e10?.width ?? "sm", onChange: (t10) => {
      s2({ ...e10 ?? {}, style: p2, width: t10 });
    } }) }), o2 && (0, t.jsx)(d.f, { py: 2, children: (0, t.jsx)(tP, { label: (0, t.jsx)(B.O, { id: "LuPgfG" }), value: n10 ?? i10, min: 0, max: 100, step: 4, formatValue: (e11) => `${e11}px`, onChange: l2, testId: "cell-border-radius-slider" }) })] }), (0, t.jsx)(tR, { onReset: () => {
      m2.exitCustomMode(), c2();
    }, testId: "cell-border-reset" })] })] });
  }, tB = [{ value: "all", icon: r.wE, label: () => a.X._({ id: "N40H-G" }) }, { value: "top", icon: r.O_, label: () => a.X._({ id: "WWy8TN" }) }, { value: "bottom", icon: r.Uv, label: () => a.X._({ id: "zsiX7I" }) }, { value: "left", icon: r.Dw, label: () => a.X._({ id: "UlKSMd" }) }, { value: "right", icon: r.rF, label: () => a.X._({ id: "nOPbWJ" }) }], tz = ({ sides: e10, onChangeSides: n10 }) => {
    let i10 = tB.find((t10) => t10.value === e10), o2 = (i10 ?? tB[0]).label();
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "lMWvsj" }), shouldWrapChildren: true, isFocusable: false, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: i10?.icon ?? r.wE }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "aria-label": a.X._({ id: "pBeRO-", values: { sideLabel: o2 } }), "data-testid": "border-placement-dropdown", children: (0, t.jsx)(P.f, { fontSize: "sm", children: o2 }) }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, fontSize: "md", children: tB.map(({ value: r10, icon: i11, label: o3 }) => (0, t.jsxs)(eH.z, { "data-testid": `border-placement-${r10}`, icon: e10 === r10 ? (0, t.jsx)(tk.f, { w: "1rem" }) : (0, t.jsx)(P.f, { w: "1rem" }), onClick: () => n10(r10), children: [(0, t.jsx)(m.f, { icon: i11, fixedWidth: true }), " ", o3()] }, r10)) })] });
  };
  e.s(["B", 0, tz, "E", 0, tN, "v", 0, tL, "N", 0, tM, "L", 0, t_, "w", 0, tA, "R", 0, tR], 161173);
  var tG = e.i(570203);
  let tX = ({ attrs: e10, getPos: n10, toolbar: i10 = false }) => {
    let o2 = (0, Q.g)(ek.UK), s2 = "slide" === (0, Q.g)(ek.CM) ? a.X._({ id: "r-CKv7" }) : a.X._({ id: "yF06sk" }), c2 = (0, ew.y)(), { setCardColor: u2, setCardGradient: p2, setCardToken: h2, currentColor: m2, currentToken: g2, currentCardColor: v2, themeCardThemeColor: x2 } = (0, tG.O)({ attrs: e10, getPos: n10 }), y2 = (0, L.W)("gray.300", "gray.600"), k2 = v2 ?? x2, j2 = !g2 && "linear-gradient" === k2.type, S2 = v2?.type === "linear-gradient", w2 = !v2 && !g2, E2 = (0, l.useMemo)(() => g2 ? (0, ez.f)((0, tn.a6)(g2, o2)) : "linear-gradient" === k2.type ? (0, eG.f)(k2) : (0, ez.f)(k2), [k2, g2, o2]), O2 = (0, l.useMemo)(() => w2 ? (0, t.jsx)(B.O, { id: "ovBPCi" }) : S2 ? (0, t.jsx)(B.O, { id: "_S8bMP" }) : "accent" === g2 ? (0, t.jsx)(B.O, { id: "Eax_et" }) : "heading" === g2 ? (0, t.jsx)(B.O, { id: "zgPjoD" }) : "surface" === g2 ? (0, t.jsx)(B.O, { id: "qiN9NB" }) : g2 ? (0, t.jsx)(B.O, { id: "PGm7V_" }) : (0, ty.default)(E2).toHexString(), [E2, g2, w2, S2]);
    return (0, t.jsxs)(tg.k, { isLazy: true, autoSelect: false, onClose: i10 ? c2 : void 0, children: [(0, t.jsx)(eN.f, { label: s2, isDisabled: !i10, children: (0, t.jsx)(tv.f, { as: C.f, variant: i10 ? "toolbar" : "plain", size: "sm", "aria-label": s2, "data-testid": "card-background-color", onMouseDown: i10 ? b.E : void 0, minW: "fit-content", textAlign: "start", rightIcon: (0, t.jsx)(eC.f, {}), children: (0, t.jsxs)(f.f, { spacing: 2, children: [i10 ? (0, t.jsx)(tM, { icon: r.nV, color: E2 }) : (0, t.jsx)(d.f, { as: "span", boxSize: 5, borderRadius: "md", border: "2px solid", borderColor: y2, bgColor: j2 ? void 0 : E2, backgroundImage: j2 ? E2 : void 0 }), !i10 && (0, t.jsx)(P.f, { fontFamily: w2 || S2 || g2 ? void 0 : "mono", textTransform: w2 || S2 || g2 ? void 0 : "uppercase", fontSize: "sm", children: O2 })] }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(tx.f, { overflow: "hidden", "data-in-editor-focus": "editor", zIndex: "modalPopover", children: (0, t.jsx)(tb.f, { currentColor: j2 ? null : m2 ?? null, onColorChange: u2, source: "CanvasCardColor", includeGradients: true, onSelectGradient: p2, currentThemeColor: v2, currentToken: g2, setToken: h2, tokenContext: "fill" }) }) })] });
  };
  var tH = e.i(558691), tW = e.i(831988), tq = e.i(285042), tV = e.i(341590), t$ = e.i(599350), tY = e.i(875504), tK = e.i(849254), tZ = e.i(979928);
  let tQ = ({ editor: e10, icon: n10, customIcon: r10, label: i10, testId: o2, autoSelect: a2, onOpen: c2, onClose: d2, menuListProps: f2, children: p2 }) => {
    let h2 = (0, s.f)((t10) => {
      d2?.(), (0, ew.U)(e10 ?? t10);
    }), g2 = (0, l.useContext)(u.H), v2 = (0, l.useMemo)(() => g2 ? { ...g2, horizontal: false } : null, [g2]);
    return (0, t.jsxs)(tg.k, { isLazy: true, autoSelect: a2, onOpen: c2, onClose: h2, children: [(0, t.jsx)(eN.f, { placement: "top", label: i10, children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", "data-testid": o2, "aria-label": i10, onMouseDown: b.E, rightIcon: (0, t.jsx)(eC.f, {}), children: r10 ?? (n10 && (0, t.jsx)(m.f, { icon: n10 })) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(tx.f, { "data-in-editor-focus": "editor", minW: "auto", zIndex: "modalPopover", dir: "ltr", p: 1.5, ...f2, children: (0, t.jsx)(u.H.Provider, { value: v2, children: p2 }) }) })] });
  };
  e.s(["f", 0, tQ], 257199);
  let tJ = ({ editor: e10, selection: n10, onEdit: i10 }) => {
    let { node: o2, from: c2 } = n10, d2 = o2.attrs, f2 = (0, l.useContext)(u.H), p2 = () => {
      i10(), f2?.close();
    }, h2 = (0, Q.g)(ek.KT), g2 = "slide" === (0, tZ.h)(h2), { cardMarginSettings: v2 } = (0, Q.g)(ek.xR), { isFirstCardAndHidden: x2, isLastCardAndHidden: y2, isHiddenByCardSettings: b2 } = (0, t$.f)(d2), k2 = (0, et.f)((e11) => (0, tK.w)(e11.doc, o2)), j2 = (0, tK.K)(o2), S2 = !(0, tY.n)(v2), C2 = x2 || y2, w2 = (0, s.f)((e11) => {
      e11.commands.updateNestedAttributesAtPos(c2, { cardMarginSettings: { ...d2.cardMarginSettings, isHidden: !b2 } });
    }), E2 = (0, s.f)((e11) => {
      (0, tK.R)(e11.view, c2), e11.commands.setNodeSelection(c2);
    }), O2 = (0, s.f)((e11) => {
      (0, tK.f)(e11.view, c2), e11.commands.setNodeSelection(c2);
    });
    return "webpage" === h2 ? null : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), S2 || j2 ? (0, t.jsxs)(tQ, { editor: e10, customIcon: (0, t.jsx)(tV.f, {}), label: a.X._({ id: "gyjtZO" }), testId: "card-headers-footers", children: [(0, t.jsx)(tq.f, { icon: (0, t.jsx)(m.f, { icon: r.il }), onClick: p2, "data-testid": "card-headers-footers-edit", children: (0, t.jsx)(B.O, { id: "QjbTpN" }) }), !j2 && S2 && (0, t.jsx)(tq.f, { isDisabled: !!C2, icon: (0, t.jsx)(m.f, { icon: b2 ? r.E2 : r.uu }), onClick: w2, "data-testid": "card-headers-footers-visibility", children: b2 ? g2 ? a.X._({ id: "73dUaG" }) : a.X._({ id: "S4C_9Y" }) : g2 ? a.X._({ id: "CD2_gn" }) : a.X._({ id: "IZsVAQ" }) }), !j2 && S2 && k2 && !C2 && !b2 && (0, t.jsx)(tq.f, { icon: (0, t.jsx)(m.f, { icon: r.j4 }), onClick: E2, "data-testid": "card-headers-footers-detach", children: (0, t.jsx)(B.O, { id: "MvLfoi" }) }), j2 && (0, t.jsx)(tq.f, { icon: (0, t.jsx)(m.f, { icon: r.Xe }), onClick: O2, "data-testid": "card-headers-footers-reset", children: (0, t.jsx)(B.O, { id: "sIVZW9" }) })] }) : (0, t.jsx)(u.B, { label: a.X._({ id: "gyjtZO" }), testId: "card-headers-footers", onClick: p2, children: (0, t.jsx)(tV.f, {}) }), (0, t.jsx)(ej.m, {})] });
  }, t0 = { prefix: "fas", iconName: "padding-all", icon: [448, 512, [], "", "M 384 80 C 392.8 80 400 87.2 400 96 V 416 C 400 424.8 392.8 432 384 432 H 64 C 55.2 432 48 424.8 48 416 V 96 C 48 87.2 55.2 80 64 80 H 384 Z M 64 32 C 28.7 32 0 60.7 0 96 V 416 C 0 451.3 28.7 480 64 480 H 384 C 419.3 480 448 451.3 448 416 V 96 C 448 60.7 419.3 32 384 32 H 64 ZM162 108H286A24 24 0 0 1 310 132V132A24 24 0 0 1 286 156H162A24 24 0 0 1 138 132V132A24 24 0 0 1 162 108ZM162 356H286A24 24 0 0 1 310 380V380A24 24 0 0 1 286 404H162A24 24 0 0 1 138 380V380A24 24 0 0 1 162 356ZM348 170H348A24 24 0 0 1 372 194V318A24 24 0 0 1 348 342H348A24 24 0 0 1 324 318V194A24 24 0 0 1 348 170ZM100 170H100A24 24 0 0 1 124 194V318A24 24 0 0 1 100 342H100A24 24 0 0 1 76 318V194A24 24 0 0 1 100 170Z"] }, t1 = { prefix: "fas", iconName: "padding-single", icon: [448, 512, [], "", "M 384 80 C 392.8 80 400 87.2 400 96 V 416 C 400 424.8 392.8 432 384 432 H 64 C 55.2 432 48 424.8 48 416 V 96 C 48 87.2 55.2 80 64 80 H 384 Z M 64 32 C 28.7 32 0 60.7 0 96 V 416 C 0 451.3 28.7 480 64 480 H 384 C 419.3 480 448 451.3 448 416 V 96 C 448 60.7 419.3 32 384 32 H 64 ZM138 128H310A24 24 0 0 1 334 152V152A24 24 0 0 1 310 176H138A24 24 0 0 1 114 152V152A24 24 0 0 1 138 128Z"] }, t2 = (e10) => (0, t.jsx)(m.f, { icon: t0, ...e10 }), t4 = { top: void 0, right: 90, bottom: 180, left: 270 }, t5 = ({ variant: e10, ...n10 }) => (0, t.jsx)(m.f, { icon: t1, rotation: t4[e10], ...n10 }), t3 = (e10) => t8(e10).flatMap(t6), t6 = (e10) => {
    let t10 = e10.querySelector(":scope > .gml-grid-cell");
    return t10 ? [e10, t10] : [e10];
  }, t8 = (e10) => Array.from(e10.querySelectorAll(":scope > .gml-grid__content > .gml-grid-cell-frame")), t7 = ["--gml-grid-gap", ...tn.n8], t9 = (e10) => Object.fromEntries(t7.map((t10) => [t10, e10.style.getPropertyValue(t10) || null])), ne = (e10, t10) => {
    for (let n10 of t7) {
      let r10 = t10[n10];
      null === r10 ? e10.style.removeProperty(n10) : e10.style.setProperty(n10, r10);
    }
  }, nt = (e10, t10) => {
    let n10 = `${t10}pt`;
    for (let t11 of (e10.style.setProperty("--gml-grid-gap", n10), tn.n8)) e10.style.removeProperty(t11);
    for (let t11 of t3(e10)) for (let e11 of t7) t11.style.setProperty(e11, n10);
  }, nn = (e10, t10, n10) => {
    let r10 = `--gml-grid-${t10}-gap`, i10 = `${n10}pt`;
    for (let t11 of (e10.style.setProperty(r10, i10), t3(e10))) t11.style.setProperty(r10, i10);
  };
  var nr = e.i(5032), ni = e.i(961479), no = e.i(427401), ns = e.i(7820);
  let na = { prefix: "far", iconName: "input-leading-zero", icon: [640, 512, [], "", "M576 112c8.8 0 16 7.2 16 16V384c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V128c0-8.8 7.2-16 16-16H576zM64 64C28.7 64 0 92.7 0 128V384c0 35.3 28.7 64 64 64H576c35.3 0 64-28.7 64-64V128c0-35.3-28.7-64-64-64H64zM160 160c35.3 0 64 28.7 64 64v64c0 35.3-28.7 64-64 64s-64-28.7-64-64V224c0-35.3 28.7-64 64-64zm0 48c-8.8 0-16 7.2-16 16v64c0 8.8 7.2 16 16 16s16-7.2 16-16V224c0-8.8-7.2-16-16-16zM264 184c0 13.3 10.7 24 24 24h8v96H280c-13.3 0-24 10.7-24 24s10.7 24 24 24h80c13.3 0 24-10.7 24-24s-10.7-24-24-24H344V184c0-13.3-10.7-24-24-24H288c-13.3 0-24 10.7-24 24z"] };
  var nl = e.i(91973), nc = e.i(841364);
  let nu = "10rem", nd = ({ icon: e10, label: n10, children: r10 }) => (0, t.jsxs)(f.f, { spacing: 3, justify: "space-between", children: [(0, t.jsxs)(f.f, { spacing: 2, children: [(0, t.jsx)(m.f, { icon: e10, fixedWidth: true }), (0, t.jsx)(P.f, { fontSize: "sm", children: n10 })] }), r10] }), nf = ({ isChecked: e10, onChange: n10 }) => (0, t.jsx)(d.f, { cursor: "pointer", onClick: (t10) => {
    t10.target instanceof HTMLInputElement || (t10.preventDefault(), n10(!e10));
  }, children: (0, t.jsx)(nd, { icon: na, label: (0, t.jsx)(B.O, { id: "UL2fBO" }), children: (0, t.jsx)(ns.f, { size: "sm", "aria-label": a.X._({ id: "UL2fBO" }), isChecked: e10, "data-testid": "grid-numbering-leading-zero", onChange: (e11) => n10(e11.target.checked) }) }) }), np = ({ numbering: e10, updateNumbering: n10, onReset: i10 }) => {
    let o2 = e10?.start ?? 1, s2 = e10?.format === "decimal-leading-zero", c2 = (0, l.useCallback)(() => n10({ start: o2 - 1 }), [n10, o2]), d2 = (0, l.useCallback)(() => n10({ start: o2 + 1 }), [n10, o2]), p2 = (0, l.useCallback)((e11) => {
      let t10 = parseInt(e11, 10);
      !Number.isNaN(t10) && t10 >= 0 && n10({ start: t10 });
    }, [n10]), h2 = (0, l.useCallback)((e11) => n10({ format: e11 ? "decimal-leading-zero" : "decimal" }), [n10]), m2 = (0, l.useCallback)((e11) => n10({ prefix: "" === e11 ? void 0 : e11 }), [n10]), g2 = (0, l.useCallback)((e11) => n10({ suffix: "" === e11 ? void 0 : e11 }), [n10]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(tO.f, { spacing: 3, align: "stretch", px: 4, pt: 3, pb: 1, children: [(0, t.jsx)(nd, { icon: r.rC, label: (0, t.jsx)(B.O, { id: "cAhSKK" }), children: (0, t.jsxs)(f.f, { spacing: 0.5, children: [(0, t.jsx)(u.B, { icon: r.qw, label: a.X._({ id: "KMAL5k" }), disabled: o2 <= 0, testId: "grid-numbering-start-decrement", onClick: c2 }), (0, t.jsx)(nl.U, { type: "number", min: 0, w: "12", px: 1, textAlign: "center", variant: "outline", "aria-label": a.X._({ id: "cAhSKK" }), "data-testid": "grid-numbering-start", value: String(o2), onCommit: p2 }), (0, t.jsx)(u.B, { icon: r.$E, label: a.X._({ id: "7CIh4N" }), testId: "grid-numbering-start-increment", onClick: d2 })] }) }), (0, t.jsx)(nf, { isChecked: s2, onChange: h2 }), (0, t.jsx)(nd, { icon: r.RO, label: (0, t.jsx)(B.O, { id: "rNqTKZ" }), children: (0, t.jsx)(nl.U, { w: nu, "aria-label": a.X._({ id: "rNqTKZ" }), placeholder: a.X._({ id: "ewgqFE" }), "data-testid": "grid-numbering-prefix", value: e10?.prefix ?? "", onCommit: m2 }) }), (0, t.jsx)(nd, { icon: r.RO, label: (0, t.jsx)(B.O, { id: "QJz8_3" }), children: (0, t.jsx)(nl.U, { w: nu, "aria-label": a.X._({ id: "QJz8_3" }), placeholder: a.X._({ id: "LO3zVF" }), "data-testid": "grid-numbering-suffix", value: e10?.suffix ?? "", onCommit: g2 }) })] }), (0, t.jsx)(tR, { onReset: i10, testId: "grid-numbering-reset" })] });
  }, nh = ({ marker: e10, numbering: n10, setMarkerType: i10, updateGridOptions: o2, onReset: s2, testIdPrefix: c2 = "grid-marker" }) => {
    let u2 = (0, nc.F)(e10), f2 = "number" === u2 && null != o2, p2 = (0, l.useCallback)((e11) => o2?.({ markerNumbering: { ...n10, ...e11 } }, { refocusEditor: false }), [o2, n10]), h2 = (0, l.useCallback)(() => o2?.({ markerNumbering: void 0 }, { refocusEditor: false }), [o2]);
    return (0, t.jsxs)(A.f, { isLazy: true, placement: "bottom-start", returnFocusOnClose: false, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "FJqkwn" }), children: (0, t.jsx)(d.f, { children: (0, t.jsx)(_.f, { children: (0, t.jsx)(C.f, { variant: "toolbar", size: "sm", "aria-label": a.X._({ id: "FJqkwn" }), "data-testid": `${c2}-menu-button`, rightIcon: (0, t.jsx)(eC.f, {}), onMouseDown: b.E, children: (0, t.jsx)(m.f, { icon: r.$O, fixedWidth: true }) }) }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsxs)(D.f, { w: tA, p: 0, overflow: "hidden", zIndex: "modalPopover", "data-in-editor-focus": true, children: [(0, t.jsx)(d.f, { px: 2, pt: 2, pb: f2 || s2 ? 0 : 2, children: (0, t.jsx)(t_, { options: [{ value: "none", label: a.X._({ id: "i2Q4hC" }), icon: r._j }, { value: "number", label: a.X._({ id: "HptUxX" }), icon: r.vk }, { value: "icon", label: a.X._({ id: "wwu18a" }), icon: r.K$ }], current: u2, onChange: i10, onReselect: i10, testIdPrefix: c2 }) }), f2 && (0, t.jsx)(np, { numbering: n10, updateNumbering: p2, onReset: h2 }), s2 && (0, t.jsx)(tR, { onReset: s2, testId: `${c2}-reset` })] }) })] });
  }, nm = /^-?(\d+\.?\d*|\.\d+)$/, ng = /^(-?(?:\d+\.?\d*|\.\d+))pt$/i, nv = (e10) => {
    if (null == e10) return null;
    if ("number" == typeof e10) return Number.isFinite(e10) ? e10 : null;
    let t10 = e10.trim();
    if (nm.test(t10)) return Number(t10);
    let n10 = ng.exec(t10);
    return n10 ? Number(n10[1]) : null;
  }, nx = ["top", "right", "bottom", "left"], ny = { top: "paddingTop", right: "paddingRight", bottom: "paddingBottom", left: "paddingLeft" }, nb = ["padding", ...nx.map((e10) => ny[e10])], nk = (e10) => {
    if ("number" == typeof e10) return [e10, e10, e10, e10];
    if (e10.includes("(")) return null;
    let t10 = e10.trim().split(/\s+/);
    switch (t10.length) {
      case 1:
        return [t10[0], t10[0], t10[0], t10[0]];
      case 2:
        return [t10[0], t10[1], t10[0], t10[1]];
      case 3:
        return [t10[0], t10[1], t10[2], t10[1]];
      case 4:
        return [t10[0], t10[1], t10[2], t10[3]];
      default:
        return null;
    }
  }, nj = (e10) => {
    if (!e10) return null;
    let t10 = [null, null, null, null];
    if (null != e10.padding) {
      let { padding: n10 } = e10, r10 = nk(n10), i10 = "string" == typeof n10 && n10.includes("(");
      if (!r10 && !i10) return null;
      t10 = r10 ?? [n10, n10, n10, n10];
    }
    return ([e10.paddingTop, e10.paddingRight, e10.paddingBottom, e10.paddingLeft].forEach((e11, n10) => {
      null != e11 && (t10[n10] = e11);
    }), t10.every((e11) => null == e11)) ? null : t10;
  }, nS = (e10, t10) => {
    let n10 = nj(e10), r10 = nj(t10);
    if (!n10 && !r10) return null;
    let i10 = [];
    for (let e11 = 0; e11 < 4; e11++) {
      let t11 = n10?.[e11] ?? r10?.[e11];
      if (null == t11) return null;
      let o2 = nv(t11);
      if (null == o2) return null;
      i10.push(Math.max(0, o2));
    }
    return i10;
  }, nC = (e10) => `calc(${e10} * var(--gml-length-unit, 1em))`, nw = (e10) => e10.map(nC).join(" "), nE = (e10, t10) => {
    let n10 = t10 ? [t10] : nx, r10 = e10.filter((e11) => null != e11).flatMap((e11) => n10.map((t11) => e11[nx.indexOf(t11)]));
    return { valuePt: r10.length ? Math.round(r10.reduce((e11, t11) => e11 + t11, 0) / r10.length) : 0, mixed: r10.some((e11) => e11 !== r10[0]) };
  }, nO = (e10) => Object.fromEntries(nb.map((t10) => [t10, e10?.[t10] ?? null])), nT = nO(null), nI = ["--cell-padding-top", "--cell-padding-right", "--cell-padding-bottom", "--cell-padding-left"], nA = ["--cell-padding", ...nI], nD = (e10) => ({ el: e10, values: Object.fromEntries(nA.map((t10) => [t10, e10.style.getPropertyValue(t10) || null])), padded: e10.getAttribute("data-padded") }), n_ = ({ el: e10, values: t10, padded: n10 }) => {
    for (let [n11, r10] of Object.entries(t10)) null === r10 ? e10.style.removeProperty(n11) : e10.style.setProperty(n11, r10);
    null === n10 ? e10.removeAttribute("data-padded") : e10.setAttribute("data-padded", n10);
  }, nR = (e10, t10) => {
    e10.style.setProperty("--cell-padding", nw(t10)), nI.forEach((n10, r10) => {
      e10.style.setProperty(n10, nC(t10[r10]));
    }), e10.setAttribute("data-padded", "true");
  }, nM = (e10, t10, { render: n10 }) => {
    let r10 = (e11, t11) => {
      null !== t11 && (e11.style.setProperty("--padding-preview-size", nw(t11)), n10 && nR(e11, t11));
    };
    r10(e10, t10.grid), t8(e10).forEach((e11, n11) => {
      let i10 = t10.cells[n11] ?? null;
      t6(e11).forEach((e12) => r10(e12, i10));
    });
  };
  var nP = e.i(703550);
  let nL = (e10, t10) => {
    if (!(t10 > 0)) return null;
    let n10 = getComputedStyle(e10), r10 = [n10.paddingTop, n10.paddingRight, n10.paddingBottom, n10.paddingLeft].map((e11) => Number.parseFloat(e11));
    return r10.some((e11) => !Number.isFinite(e11)) ? null : r10.map((e11) => Math.max(0, Math.round(e11 / t10 * 10) / 10));
  }, nF = (e10, t10) => e10 === t10 || !!e10 && !!t10 && e10.length === t10.length && e10.every((e11, n10) => {
    let r10 = t10[n10];
    return e11 === r10 || !!e11 && !!r10 && e11.every((e12, t11) => e12 === r10[t11]);
  });
  var nU = e.i(996651), nN = e.i(843946);
  let nB = ({ mode: e10, onChange: n10, label: r10, testId: i10 }) => {
    let o2 = (0, l.useId)();
    return (0, t.jsxs)(nU.K, { display: "flex", alignItems: "center", w: "auto", onClick: (t10) => {
      let r11 = t10.target instanceof Element ? t10.target : null;
      !(!r11 || r11 instanceof HTMLInputElement) && r11.closest("label") && (t10.preventDefault(), n10("all" === e10 ? "sides" : "all"));
    }, children: [(0, t.jsx)(nN.f, { htmlFor: o2, mb: 0, me: 2, fontSize: "xs", fontWeight: "500", color: "gray.600", cursor: "pointer", children: r10 }), (0, t.jsx)(ns.f, { id: o2, size: "sm", isChecked: "all" === e10, "data-testid": i10, onChange: (e11) => n10(e11.target.checked ? "all" : "sides") })] });
  };
  var nz = e.i(138220), nG = e.i(857162), nX = e.i(429623), nX = nX;
  let nH = (e10, t10, n10) => n10 && e10?.cellStyle != null && "none" !== e10.cellStyle ? Math.round((0, nX.c)(t10)) : 0;
  var nW = e.i(491511), nq = e.i(805791), nV = e.i(176636);
  e.i(566358);
  var n$ = e.i(907648);
  let nY = ({ icon: e10, label: n10, min: r10, max: i10, step: o2, value: s2, onChange: a2, onChangeEnd: c2, formatValue: u2, testId: d2 }) => {
    let [p2, h2] = (0, l.useState)(null), g2 = p2 ?? s2;
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: n10, shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: e10 }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": d2 }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, minW: "3xs", children: (0, t.jsxs)(f.f, { px: 2, py: 1, spacing: 3, children: [(0, t.jsxs)(tS.k, { min: r10, max: i10, step: o2, value: g2, onChange: (e11) => {
      c2 && h2(e11), a2?.(e11);
    }, onChangeEnd: (e11) => {
      c2 && (h2(null), e11 !== s2 && c2(e11));
    }, "aria-label": n10, focusThumbOnChange: false, colorScheme: "blue", size: "sm", children: [(0, t.jsx)(tS.p, { children: (0, t.jsx)(tS.y, {}) }), (0, t.jsx)(tS.n, {})] }), u2 && (0, t.jsx)(P.f, { fontSize: "sm", minW: 4, textAlign: "end", children: u2(g2) })] }) })] });
  };
  var nK = e.i(826480);
  let nZ = ({ actions: e10 }) => (0, t.jsx)(t.Fragment, { children: e10.map(({ id: e11, label: n10, icon: i10, color: o2, dividerBefore: s2, rotation: a2, isDisabled: c2, onClick: d2, onMouseEnter: f2, onMouseLeave: p2 }) => (0, t.jsxs)(l.Fragment, { children: [s2 && (0, t.jsx)(nK.f, {}), (0, t.jsx)(u.B, { menuItem: true, icon: i10 ?? r._w, iconRotation: a2, label: n10, color: o2, onClick: d2, onMouseEnter: f2, onMouseLeave: p2, disabled: c2, testId: e11 })] }, e11)) }), nQ = ({ editor: e10, testId: n10, actions: i10, onOpen: o2, onClose: s2, children: l2 }) => (0, t.jsxs)(tQ, { editor: e10, icon: r._w, label: a.X._({ id: "cXIbmh" }), testId: n10, onOpen: o2, onClose: s2, children: [(0, t.jsx)(nZ, { actions: i10 }), l2] });
  e.s(["f", 0, nQ], 965214);
  var nJ = e.i(498817), n0 = e.i(198311), n1 = e.i(457947);
  let n2 = ({ contentKey: e10, children: n10 }) => {
    let r10 = (0, l.useRef)(null), [i10, o2] = (0, l.useState)(null), [s2, a2] = (0, l.useState)(false), c2 = { duration: 0.15 * !(0, n1.f)(), ease: "easeInOut" };
    return (0, l.useLayoutEffect)(() => {
      let e11 = r10.current?.offsetHeight;
      e11 && e11 !== i10 && (null != i10 && a2(true), o2(e11));
    }, [e10, i10]), (0, t.jsx)(n0.f.div, { initial: false, animate: { height: i10 ?? "auto" }, transition: c2, onAnimationComplete: () => a2(false), style: { overflow: s2 ? "hidden" : void 0 }, children: (0, t.jsx)("div", { ref: r10, style: { position: "relative" }, children: (0, t.jsx)(nJ.f, { initial: false, mode: "popLayout", children: (0, t.jsx)(n0.f.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: c2, children: n10 }, e10) }) }) });
  };
  var n4 = e.i(131254);
  let n5 = ({ currentGap: e10, mixed: t10, max: n10, updateGap: r10, previewGap: i10, resyncKey: o2 }) => {
    let [s2, a2] = (0, l.useState)(() => t10 ? "" : String(e10)), [c2, u2] = (0, l.useState)(0), d2 = (0, l.useRef)(null), f2 = (0, l.useRef)(false), p2 = (0, l.useRef)(false), h2 = (0, l.useRef)(false), m2 = (0, l.useRef)(null), g2 = (0, l.useRef)(e10), v2 = (0, l.useMemo)(() => i10 ? (0, n4.default)(i10, 80, { leading: true, trailing: true }) : void 0, [i10]);
    (0, l.useEffect)(() => () => v2?.cancel(), [v2]);
    let x2 = () => {
      v2?.cancel(), i10?.(null);
    };
    (0, l.useEffect)(() => {
      let n11 = e10 !== g2.current;
      g2.current = e10, f2.current && document.activeElement === d2.current || p2.current || (n11 || null === m2.current || m2.current === e10 && !t10) && (n11 && (m2.current = null), a2(t10 ? "" : String(e10)));
    }, [e10, c2, t10, o2]);
    let y2 = (i11, o3) => {
      let s3 = i11 === e10 ? e10 : Math.min(n10, Math.max(0, Number.isFinite(i11) ? i11 : 0));
      a2(String(s3)), u2((e11) => e11 + 1), v2?.cancel(), (s3 !== e10 || t10) && (m2.current = s3, r10(s3, o3) || (m2.current = null, a2(t10 ? "" : String(e10))));
    }, b2 = Math.min(n10, Math.max(0, "" === s2.trim() ? e10 : Number(s2) || 0)), k2 = !(t10 && "" === s2.trim());
    return { setDraft: a2, preview: v2, previewDraft: (e11) => {
      if (!v2) return;
      let t11 = e11.trim();
      if ("" === t11) return void x2();
      let r11 = Number(t11);
      Number.isFinite(r11) && v2(Math.min(n10, Math.max(0, r11)));
    }, mixed: t10, inputRef: d2, isDraggingRef: p2, commitSliderValue: (n11) => {
      let i11 = Number.isFinite(n11) ? Math.max(0, n11) : 0;
      a2(String(i11)), u2((e11) => e11 + 1), v2?.cancel(), (i11 !== e10 || t10) && (m2.current = i11, r10(i11) || (m2.current = null, a2(t10 ? "" : String(e10))));
    }, commitDraftOnDismiss: () => {
      if (!f2.current) return;
      f2.current = false;
      let e11 = s2.trim();
      "" !== e11 && y2(Number(e11), { refocus: false });
    }, sliderValue: b2, showUnit: k2, inputProps: { value: s2, onFocus: () => {
      f2.current = true;
    }, onBlur: (n11) => {
      if (f2.current = false, h2.current) {
        h2.current = false, a2(t10 ? "" : String(e10)), x2();
        return;
      }
      let r11 = n11.currentTarget.parentElement?.closest("[data-in-editor-focus]");
      ((n12) => {
        let r12 = s2.trim();
        if ("" === r12) {
          a2(t10 ? "" : String(e10)), u2((e11) => e11 + 1), x2();
          return;
        }
        y2(Number(r12), n12);
      })(null != r11 && n11.relatedTarget instanceof Node && r11.contains(n11.relatedTarget) ? { refocus: false } : void 0);
    }, onKeyDown: (e11) => {
      if ("Escape" === e11.key) {
        h2.current = true, e11.currentTarget.blur();
        return;
      }
      e11.stopPropagation(), "Enter" === e11.key && e11.currentTarget.blur();
    } } };
  }, n3 = ({ field: e10, unit: n10, ariaLabel: r10, testId: i10, icon: o2, describedBy: s2 }) => {
    let l2 = !!n10 && e10.showUnit;
    return (0, t.jsxs)(T.H, { size: "sm", w: "100%", children: [o2 ? (0, t.jsx)(I.K, { pointerEvents: "none", color: "gray.500", fontSize: "sm", children: o2 }) : null, (0, t.jsx)(O.f, { ref: e10.inputRef, type: "number", min: 0, "aria-label": r10, "aria-describedby": s2, ...e10.inputProps, placeholder: e10.mixed ? a.X._({ id: "-UN6-J" }) : void 0, "data-in-editor-focus": true, "data-testid": i10, onMouseDown: (e11) => e11.stopPropagation(), onChange: (t10) => {
      e10.setDraft(t10.target.value), e10.previewDraft(t10.target.value);
    }, borderRadius: "md", ps: o2 ? 8 : void 0, pe: l2 ? 8 : void 0, _placeholder: { fontSize: "xs" } }), l2 ? (0, t.jsx)(I.w, { w: "auto", pe: 2.5, pointerEvents: "none", fontSize: "xs", color: "gray.500", children: n10 }) : null] });
  }, n6 = ({ spec: e10, unit: n10, max: r10, testIdPrefix: i10, registerDismissCommit: o2, describedBy: s2 }) => {
    let a2 = n5({ currentGap: e10.currentGap, mixed: e10.mixed ?? false, max: r10, updateGap: e10.updateGap, previewGap: e10.previewGap });
    return o2(e10.id, a2.commitDraftOnDismiss), (0, t.jsx)(n3, { field: a2, unit: n10, ariaLabel: e10.ariaLabel, testId: `${i10}-${e10.id}-input`, icon: e10.icon, describedBy: s2 });
  }, n8 = ({ currentGap: e10, mixed: n10 = false, updateGap: i10, previewGap: o2, dismissCommitRef: s2, unit: c2, max: u2 = 100, step: h2 = 2, ariaLabel: g2, icon: v2, testIdPrefix: x2, onReset: y2, heading: b2, headingAccessory: k2, description: j2, fields: S2 }) => {
    let C2 = (0, l.useId)(), w2 = (0, L.W)("gray.600", "gray.400"), E2 = j2 ? C2 : void 0, O2 = null != S2, T2 = n5({ currentGap: e10, mixed: n10, max: u2, updateGap: i10, previewGap: o2, resyncKey: O2 }), I2 = (0, l.useRef)({}), A2 = I2.current;
    I2.current = {};
    let D2 = (e11, t10) => {
      I2.current[e11] = t10;
    };
    S2 || D2("field", T2.commitDraftOnDismiss), s2 && (s2.current = () => {
      Object.values(I2.current).forEach((e11) => e11());
    });
    let _2 = (0, l.useRef)(O2);
    return (0, l.useLayoutEffect)(() => {
      if (_2.current === O2) return;
      _2.current = O2;
      let e11 = Object.values(A2);
      queueMicrotask(() => e11.forEach((e12) => e12()));
    }), (0, t.jsx)(d.f, { px: 3, py: 2, w: "240px", children: (0, t.jsxs)(tO.f, { spacing: 1, align: "stretch", children: [b2 || k2 ? (0, t.jsxs)(f.f, { justify: "space-between", spacing: 2, children: [b2 ? (0, t.jsx)(P.f, { fontSize: "xs", fontWeight: "600", color: "gray.600", children: b2 }) : null, k2] }) : null, (0, t.jsx)(n2, { contentKey: S2 ? "sides" : "all", children: S2 ? (0, t.jsx)(tO.f, { spacing: 2, align: "stretch", children: S2.map((e11, n11) => (0, t.jsx)(f.f, { spacing: 2, align: "stretch", children: e11.map((e12) => (0, t.jsx)(d.f, { flex: 1, minW: 0, children: (0, t.jsx)(n6, { spec: e12, unit: c2, max: u2, testIdPrefix: x2, registerDismissCommit: D2, describedBy: E2 }) }, e12.id)) }, n11)) }) : (0, t.jsxs)(f.f, { spacing: 2, align: "stretch", children: [(0, t.jsx)(d.f, { flex: 1, minW: 0, children: (0, t.jsxs)(f.f, { spacing: 3, pe: 2, h: "100%", children: [(0, t.jsx)(P.f, { fontSize: "xs", color: "gray.500", children: "0" }), (0, t.jsxs)(tS.k, { "aria-label": g2, value: T2.sliderValue, min: 0, max: u2, step: h2, onChange: (e11) => {
      T2.isDraggingRef.current = true, T2.setDraft(String(e11)), T2.preview?.(e11);
    }, onChangeEnd: (e11) => {
      T2.isDraggingRef.current && (T2.isDraggingRef.current = false, T2.commitSliderValue(e11));
    }, focusThumbOnChange: false, colorScheme: "blue", size: "md", flex: 1, "data-testid": `${x2}-slider`, children: [(0, t.jsx)(tS.p, { children: (0, t.jsx)(tS.y, {}) }), (0, t.jsx)(tS.n, { "aria-describedby": E2 })] })] }) }), (0, t.jsx)(d.f, { flex: 1, minW: 0, children: (0, t.jsx)(n3, { field: T2, unit: c2, ariaLabel: g2, testId: `${x2}-input`, icon: v2, describedBy: E2 }) }), y2 ? (0, t.jsx)(p.f, { "aria-label": a.X._({ id: "jJdwCB" }), icon: (0, t.jsx)(m.f, { icon: r.Xe }), size: "sm", variant: "ghost", "data-testid": `${x2}-reset`, onMouseDown: (e11) => e11.stopPropagation(), onClick: y2 }) : null] }) }), j2 ? (0, t.jsx)(P.f, { id: C2, fontSize: "xs", color: w2, children: j2 }) : null] }) });
  }, n7 = ({ onOpen: e10, onDismiss: t10 }) => {
    let n10 = (0, l.useRef)({ onOpen: e10, onDismiss: t10 });
    return n10.current = { onOpen: e10, onDismiss: t10 }, (0, l.useEffect)(() => (n10.current.onOpen(), () => n10.current.onDismiss()), []), null;
  }, n9 = ({ testIdPrefix: e10, gap: n10, padding: i10, equalize: o2 }) => {
    let s2 = (0, l.useRef)(() => {
    }), c2 = (0, l.useRef)(() => {
    }), u2 = a.X._({ id: "EL5s3L" });
    return (0, t.jsxs)(eH.x, { isLazy: true, placement: "bottom-start", children: [(0, t.jsx)(eN.f, { placement: "top", label: u2, shouldWrapChildren: true, isFocusable: false, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", size: "sm", "data-testid": `${e10}-spacing-menu-button`, "aria-label": u2, leftIcon: (0, t.jsx)(t2, {}), rightIcon: (0, t.jsx)(eC.f, {}) }) }), (0, t.jsxs)(eH.i, { "data-in-editor-focus": true, children: [(0, t.jsx)(n7, { onOpen: () => {
      n10?.beginPreviewGap?.(), i10?.beginPreviewGap?.();
    }, onDismiss: () => {
      n10?.endPreviewGap?.(), i10?.endPreviewGap?.(), s2.current(), c2.current();
    } }), n10 ? (0, t.jsx)(n8, { ...n10, dismissCommitRef: s2, heading: a.X._({ id: "amP6xv" }) }) : null, i10 ? (0, t.jsx)(n8, { ...i10, dismissCommitRef: c2, heading: a.X._({ id: "fdjq4c" }) }) : null, o2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tj.f, { my: 1 }), (0, t.jsx)(eH.z, { "data-testid": "grid-equalize", icon: (0, t.jsx)(m.f, { icon: r.l3, rotation: o2.rotation, fixedWidth: true }), onClick: o2.onClick, children: a.X._({ id: "Kc6S1_" }) })] }) : null] })] });
  }, re = { auto: r.t$, square: r.xl, landscape: r.SC, portrait: r.DV, circle: r.YH }, rt = ({ editor: e10, selection: i10, cardSelection: c2, cardFill: f2, fillImageMenu: h2, collapseItems: v2 = [], children: x2 }) => {
    let { node: b2 } = i10, k2 = (0, nG.Z)(e10.state.doc, i10.from), j2 = (0, g.S)("swapMenu"), S2 = c2?.from ?? i10.from, C2 = (0, ni.Z)(b2), w2 = !k2 && null != C2, E2 = (0, ni.N)(b2), O2 = (0, s.f)((e11, t10) => {
      (0, ni.I)(e11, i10.from, t10);
    }), T2 = (0, tt.K)(b2, (e11) => "gridItem" === e11.type.name)[0]?.node, I2 = T2?.attrs.options, A2 = (0, Q.g)(ek.UK), D2 = (0, nW.f)(I2, A2), _2 = T2?.attrs.backgroundColor ?? D2, R2 = null == _2 && I2?.fillStyle == null && f2?.color ? f2.color : void 0, M2 = _2 ?? R2, P2 = I2?.border ?? null, [L2, F2] = (0, l.useState)(null), [U2, N2] = (0, l.useState)(void 0), z2 = (0, tt.K)(b2, (e11) => "gridItem" === e11.type.name)[0]?.pos;
    (0, o.f)((e11) => {
      if (null == z2) {
        F2(null), N2(void 0);
        return;
      }
      let t10 = e11.view.nodeDOM(i10.from + z2 + 1), n10 = (0, nq.K)(t10);
      if (!n10) {
        F2(null), N2(void 0);
        return;
      }
      F2(I2?.border ? null : (0, nq.r)(n10));
      let r10 = (0, ty.default)(getComputedStyle(n10).backgroundColor);
      N2(r10.isValid() && 1 === r10.getAlpha() ? r10.toHexString() : void 0);
    }, [i10.from, z2, I2?.border, I2?.cellStyle, I2?.fillStyle, M2]);
    let G2 = P2 ?? L2, X2 = I2?.fillStyle ?? (M2 || U2 || (0, nz.s)(I2?.cellStyle) ? "solid" : "none"), H2 = I2?.horizontalAlign, W2 = I2?.verticalAlign, q2 = (0, l.useCallback)((t10, n10) => {
      let r10 = (0, tt.K)(b2, (e11) => "gridItem" === e11.type.name), o2 = e10.chain();
      r10.forEach(({ node: e11, pos: n11 }) => {
        let r11 = i10.from + n11 + 1;
        o2 = o2.updateNestedAttributesAtPos(r11, { options: (0, nV.$)(e11, { options: t10 }) ?? t10 });
      }), n10?.realignFillSpacers && (o2 = o2.realignFillSpacers(i10.from)), (o2 = n10?.refocusEditor === false ? o2.setNodeSelection(S2) : o2.selectNodeAtPos(S2).focus()).run();
    }, [e10, b2, i10.from, S2]), V2 = (0, l.useCallback)((t10, n10) => {
      let r10 = (0, tt.K)(b2, (e11) => "gridItem" === e11.type.name), o2 = e10.chain();
      n10?.clearCardFill && f2 && (o2 = o2.updateNestedAttributesAtPos(f2.pos, f2.clearAttrs)), r10.forEach(({ node: e11, pos: n11 }) => {
        let r11 = i10.from + n11 + 1, s2 = "function" == typeof t10 ? t10(e11) : t10, a2 = (0, nV.$)(e11, s2);
        o2 = o2.updateNestedAttributesAtPos(r11, a2 ? { ...s2, options: a2 } : s2);
      }), n10?.realignFillSpacers && (o2 = o2.realignFillSpacers(i10.from)), (o2 = n10?.refocusEditor === false ? o2.setNodeSelection(S2) : o2.selectNodeAtPos(S2).focus()).run();
    }, [e10, b2, i10.from, S2, f2]), $2 = (0, l.useCallback)((e11) => {
      R2 && f2 ? f2.setColor(e11) : V2({ backgroundColor: e11, options: { fillStyle: "none" === X2 ? "solid" : X2 } }, { refocusEditor: false });
    }, [V2, X2, f2, R2]), Y2 = (0, l.useCallback)((e11) => {
      R2 && f2 ? V2((t10) => ({ ..."none" === e11 ? { backgroundColor: null } : null == t10.attrs.backgroundColor ? { backgroundColor: R2 } : {}, options: { fillStyle: e11 } }), { clearCardFill: true }) : V2({ ..."none" === e11 ? { backgroundColor: null } : {}, options: { fillStyle: e11 } });
    }, [V2, f2, R2]), K2 = (0, l.useCallback)((e11) => {
      q2({ borderRadius: e11 });
    }, [q2]), Z2 = (0, l.useCallback)((e11) => {
      q2({ fillOpacity: e11 });
    }, [q2]), J2 = (0, l.useCallback)((e11) => {
      q2({ border: e11 }, { refocusEditor: false });
    }, [q2]), ee2 = (0, l.useCallback)(() => {
      V2((e11) => ({ backgroundColor: null, options: { ...e11.attrs.options?.color != null ? { color: null } : {}, fillStyle: null, fillOpacity: null } }), { clearCardFill: !!R2 });
    }, [V2, R2]), en2 = (0, l.useCallback)(() => {
      q2({ border: null, borderRadius: null });
    }, [q2]), er2 = (0, l.useCallback)((e11) => {
      q2({ border: { ...P2 ?? L2 ?? { style: "solid" }, sides: e11 } });
    }, [q2, P2, L2]), ei2 = (0, l.useCallback)((e11) => {
      q2({ horizontalAlign: e11 });
    }, [q2]), eo2 = (0, l.useCallback)((e11) => {
      V2({ options: { verticalAlign: e11 ?? null } }, { realignFillSpacers: true });
    }, [V2]), es2 = (0, s.f)((e11) => {
      e11.chain().equalizeGrid().focus().run();
    }), ea2 = b2.attrs.options?.imageAspect, el2 = b2.attrs.options?.imageShape, ec2 = "circle" === el2 ? "circle" : ea2, eu2 = [{ value: "auto", label: a.X._({ id: "R9Khdg" }) }, { value: "square", label: a.X._({ id: "1DA6ap" }) }, { value: "landscape", label: a.X._({ id: "XxIeKn" }) }, { value: "portrait", label: a.X._({ id: "3bV9gD" }) }, { value: "circle", label: a.X._({ id: "7xMmki" }) }], ed2 = (0, s.f)((e11, t10, { refocusEditor: n10 = true } = {}) => {
      let r10 = e11.chain().updateNestedAttributesAtPos(i10.from, { options: t10 });
      n10 && r10.selectNodeAtPos(S2).focus(), r10.run();
    }), ef2 = (0, s.f)((e11, t10) => {
      e11.chain().command(({ tr: e13 }) => ((0, nc.d)(e13, i10.from, t10), true)).run();
    }), ep2 = b2.attrs.options?.gridDirection === "vertical" ? "vertical" : "horizontal", eh2 = (0, l.useCallback)((t10, n10) => {
      ("horizontal" === ep2 == ("row" === t10) ? e10.commands.addPrimaryGroup({ gridNode: b2, gridPos: i10.from, before: n10, selectNewCell: true }) : e10.commands.addSecondaryGroup({ gridNode: b2, gridPos: i10.from, before: n10 })) && e10.chain().selectNodeAtPos(S2).focus().run();
    }, [e10, b2, i10.from, S2, ep2]), em2 = (0, l.useCallback)(() => eh2("column", true), [eh2]), eg2 = (0, l.useCallback)(() => eh2("column", false), [eh2]), ev2 = (0, l.useCallback)(() => eh2("row", true), [eh2]), ex2 = (0, l.useCallback)(() => eh2("row", false), [eh2]), ey2 = (0, l.useCallback)(() => {
      V2({ backgroundColor: null, options: { fillStyle: null, fillOpacity: null, borderRadius: null, border: null, horizontalAlign: null, verticalAlign: null, textColor: null, isEmphasized: null } }, { realignFillSpacers: true });
    }, [V2]), eb2 = (0, s.f)((e11) => {
      let t10 = e11.state.doc.nodeAt(i10.from);
      if (!t10) return;
      let n10 = i10.from + t10.nodeSize;
      e11.chain().insertContentAt(n10, (0, n$.B)(e11, t10.toJSON())).selectNodeAtPos(n10).focus().run();
    }), eS2 = b2.attrs.options?.spacing, ew2 = (0, et.f)((e11) => (0, y.T)(e11.doc)), eE2 = (0, nr.B)(b2.attrs.options, ew2), eO2 = eE2.row, eT2 = eE2.row !== eE2.column, [eI2, eD2] = (0, l.useState)(() => eT2 ? "sides" : "all"), e_2 = b2.attrs.options?.divider != null || "divider" === eS2, eR2 = (0, l.useRef)(null), eM2 = (0, l.useCallback)(() => {
      let t10 = eR2.current;
      if (!t10) return null;
      let n10 = e10.state.doc.nodeAt(t10.pos);
      if (!n10 || "grid" !== n10.type.name || null != t10.id && n10.attrs.id !== t10.id) return null;
      let r10 = e10.view.nodeDOM(t10.pos);
      return { pos: t10.pos, el: r10 instanceof HTMLElement && r10.classList.contains("gml-grid") ? r10 : null };
    }, [e10]), eL2 = (0, l.useRef)(null), eF2 = (0, l.useCallback)(() => {
      let t10 = e10.view.nodeDOM(i10.from), n10 = t10 instanceof HTMLElement && t10.classList.contains("gml-grid") ? t10 : null;
      eR2.current = n10 ? { pos: i10.from, id: b2.attrs.id ?? null, el: n10 } : null, n10?.setAttribute("data-gap-preview", "");
    }, [e10, i10.from, b2]), eU2 = (0, l.useCallback)(() => {
      let e11 = eL2.current;
      if (eL2.current = null, e11) for (let t10 of [e11, ...e11.cells]) ne(t10.el, t10.values);
    }, []), eB2 = (0, l.useCallback)((e11, t10) => {
      if (null === t10) return void eU2();
      let n10 = eM2()?.el;
      n10 && (eL2.current && eL2.current.el !== n10 && (eL2.current = null), eL2.current ??= { el: n10, values: t9(n10), cells: t3(n10).map((e13) => ({ el: e13, values: t9(e13) })) }, null === e11 ? nt(n10, t10) : nn(n10, e11, t10));
    }, [eM2, eU2]), ez2 = (0, l.useCallback)((e11) => eB2(null, e11), [eB2]), eG2 = (0, l.useCallback)(() => {
      eR2.current?.el.removeAttribute("data-gap-preview"), eU2();
    }, [eU2]), eX2 = (0, l.useCallback)((t10, n10, { refocus: r10 = true } = {}) => {
      let i11 = eM2();
      if (!i11) return false;
      eL2.current = null, i11.el && (null === t10 ? nt(i11.el, n10) : nn(i11.el, t10, n10));
      let o2 = null === t10 ? (0, nr.N)(e10.chain(), i11.pos, n10) : (0, nr.P)(e10.chain(), i11.pos, t10, n10);
      return r10 && o2.selectNodeAtPos(c2?.from ?? i11.pos).focus(), o2.run(), true;
    }, [e10, eM2, c2]), eW2 = (0, l.useCallback)((e11, t10) => eX2(null, e11, t10), [eX2]), eq2 = (e11, t10, n10) => ({ id: e11, currentGap: eE2[e11], ariaLabel: t10, icon: n10, updateGap: (t11, n11) => eX2(e11, t11, n11), previewGap: (t11) => eB2(e11, t11) }), eV2 = "sides" === eI2 ? [[eq2("row", a.X._({ id: "hL5-_P" }), (0, t.jsx)(m.f, { icon: r.MD, rotation: 90 })), eq2("column", a.X._({ id: "jEu4bB" }), (0, t.jsx)(m.f, { icon: r.MD }))]] : void 0, eK2 = (0, l.useMemo)(() => (0, tt.K)(b2, (e11) => "gridItem" === e11.type.name).map(({ node: e11 }) => nS(e11.attrs.options, b2.attrs.options)), [b2]), [eZ2, eQ2] = (0, l.useState)(null), eJ2 = (0, l.useMemo)(() => eK2.map((e11, t10) => e11 ?? eZ2?.[t10] ?? null), [eK2, eZ2]), e02 = (0, l.useMemo)(() => nS(b2.attrs.options), [b2]), { valuePt: e12, mixed: e42 } = nE(eJ2, null), [e52, e32] = (0, l.useState)(() => e42 ? "sides" : "all"), e62 = b2.attrs.id ?? null, [e82, e72] = (0, l.useState)(e62);
    e82 !== e62 && (e72(e62), e32(e42 ? "sides" : "all"));
    let e92 = (0, l.useRef)(null), te2 = (0, s.f)((e11) => {
      let t10 = e92.current;
      if (!t10) return null;
      let n10 = e11.state.doc.nodeAt(t10.pos);
      if (!n10 || "grid" !== n10.type.name || null != t10.id && n10.attrs.id !== t10.id) return null;
      let r10 = e11.view.nodeDOM(t10.pos);
      return { pos: t10.pos, el: r10 instanceof HTMLElement && r10.classList.contains("gml-grid") ? r10 : null };
    }), tn2 = (0, l.useRef)(null);
    (0, o.f)((e11) => {
      let t10 = e11.view.nodeDOM(i10.from), n10 = t10 instanceof HTMLElement && t10.classList.contains("gml-grid") ? t10 : null, r10 = n10 ? t8(n10) : [], o2 = null;
      if (n10 && r10.length) {
        let e13 = (0, nP.m)(n10);
        o2 = r10.map((t11) => {
          let n11 = t11.querySelector(":scope > .gml-grid-cell");
          return n11 ? nL(n11, e13) : null;
        });
      }
      eQ2((e13) => nF(e13, o2) ? e13 : o2), e92.current && !tn2.current && r10.forEach((e13, t11) => {
        if (eK2[t11]) return;
        let n11 = o2?.[t11];
        n11 ? e13.style.setProperty("--padding-preview-size", nw(n11)) : e13.style.removeProperty("--padding-preview-size");
      });
    }, [i10.from, eK2]);
    let tr2 = (0, l.useCallback)((e11) => {
      e11.style.setProperty("--padding-preview-size", e02 ? nw(e02) : nC(e12)), t8(e11).forEach((e13, t10) => {
        let n10 = eJ2[t10];
        n10 ? e13.style.setProperty("--padding-preview-size", nw(n10)) : e13.style.removeProperty("--padding-preview-size");
      });
    }, [e02, e12, eJ2]), ti2 = (0, s.f)((e11) => {
      let t10 = e11.state.doc.nodeAt(i10.from), n10 = e11.view.nodeDOM(i10.from), r10 = n10 instanceof HTMLElement && n10.classList.contains("gml-grid") ? n10 : null;
      t10 && "grid" === t10.type.name && r10 ? e92.current = { pos: i10.from, id: t10.attrs.id ?? null, el: r10 } : e92.current = null, e92.current && (r10.setAttribute("data-padding-preview", ""), tr2(r10));
    }), to2 = (0, l.useCallback)((e11, t10) => (({ side: e13, valuePt: t11, gridSides: n10, cellSides: r10 }) => {
      if (null === e13) {
        let e14 = [t11, t11, t11, t11];
        return { grid: e14, cells: r10.map(() => e14) };
      }
      let i11 = (n11) => {
        let r11;
        return n11 ? ((r11 = [...n11])[nx.indexOf(e13)] = t11, r11) : null;
      };
      return { grid: i11(n10), cells: r10.map(i11) };
    })({ side: e11, valuePt: t10, gridSides: e02, cellSides: eJ2 }), [e02, eJ2]), ts2 = (0, l.useCallback)(() => {
      let e11 = tn2.current;
      tn2.current = null, e11?.entries.forEach(n_);
    }, []), ta2 = (0, l.useCallback)((e11, t10) => {
      let n10 = te2()?.el;
      if (n10) {
        if (null === t10) {
          ts2(), tr2(n10);
          return;
        }
        tn2.current && tn2.current.el !== n10 && (tn2.current = null), tn2.current ??= { el: n10, entries: [n10, ...t3(n10)].map(nD) }, nM(n10, to2(e11, t10), { render: true });
      }
    }, [te2, ts2, tr2, to2]), tl2 = (0, l.useCallback)((e11) => ta2(null, e11), [ta2]), tc2 = (0, l.useCallback)(() => {
      let e11 = e92.current;
      if (e11) for (let t10 of (e11.el.removeAttribute("data-padding-preview"), e11.el.style.removeProperty("--padding-preview-size"), t3(e11.el))) t10.style.removeProperty("--padding-preview-size");
      ts2();
    }, [ts2]), tu2 = (0, s.f)((e11, t10, n10, { refocus: r10 = true } = {}) => {
      var i11, o2, s2, a2;
      let l2, u2 = te2();
      if (!u2) return false;
      ts2(), u2.el && nM(u2.el, to2(t10, n10), { render: false });
      let d2 = e11.state.doc.nodeAt(u2.pos);
      if (!d2) return false;
      let f3 = null === t10 ? (i11 = e11.chain(), o2 = u2.pos, i11.updateNestedAttributesAtPos(o2, { options: { ...nT, padding: n10 } }), d2.forEach((e13, t11) => {
        if ("gridItem" !== e13.type.name) return;
        let n11 = e13.attrs.options ?? {};
        nb.some((e14) => null != n11[e14]) && i11.updateNestedAttributesAtPos(o2 + 1 + t11, { options: nT });
      }), i11) : (s2 = e11.chain(), a2 = u2.pos, l2 = ny[t10], s2.updateNestedAttributesAtPos(a2, { options: { [l2]: n10 } }), d2.forEach((e13, n11) => {
        if ("gridItem" !== e13.type.name) return;
        let r11 = e13.attrs.options ?? {};
        if (null == r11.padding && null == r11[l2]) return;
        let i12 = null != r11.padding ? nk(r11.padding) : null;
        if (null != r11.padding && !i12) return;
        let o3 = { padding: null, [l2]: null };
        i12 && nx.forEach((e14, n12) => {
          let s3 = ny[e14];
          e14 !== t10 && null == r11[s3] && (o3[s3] = i12[n12]);
        }), s2.updateNestedAttributesAtPos(a2 + 1 + n11, { options: o3 });
      }), s2);
      return r10 && f3.selectNodeAtPos(c2?.from ?? u2.pos).focus(), f3.run(), true;
    }), td2 = (0, l.useCallback)((e11, t10) => tu2(null, e11, t10), [tu2]), tf2 = (0, l.useMemo)(() => {
      if ("sides" !== e52) return;
      let e11 = (e13, n10) => {
        let { valuePt: r10, mixed: i11 } = nE(eJ2, e13);
        return { id: e13, currentGap: r10, mixed: i11, ariaLabel: n10, icon: (0, t.jsx)(t5, { variant: e13 }), updateGap: (t10, n11) => tu2(e13, t10, n11), previewGap: (t10) => ta2(e13, t10) };
      };
      return [[e11("top", a.X._({ id: "WWy8TN" })), e11("bottom", a.X._({ id: "zsiX7I" }))], [e11("left", a.X._({ id: "UlKSMd" })), e11("right", a.X._({ id: "nOPbWJ" }))]];
    }, [e52, eJ2, tu2, ta2]), tp2 = [{ id: "grid-add-column-left-button", label: a.X._({ id: "Khs0Op" }), rotation: 270, onClick: em2 }, { id: "grid-add-column-right-button", label: a.X._({ id: "vUgQaF" }), rotation: 90, onClick: eg2 }, { id: "grid-add-row-above-button", label: a.X._({ id: "tT_bSk" }), onClick: ev2 }, { id: "grid-add-row-below-button", label: a.X._({ id: "6QCZMo" }), rotation: 180, onClick: ex2 }], th2 = (0, t.jsx)(n9, { testIdPrefix: "grid", gap: e_2 ? void 0 : { currentGap: eO2, mixed: eT2, updateGap: eW2, previewGap: ez2, beginPreviewGap: eF2, endPreviewGap: eG2, unit: "pt", max: 72, step: 2, ariaLabel: a.X._({ id: "amP6xv" }), icon: (0, t.jsx)(m.f, { icon: r.MD }), testIdPrefix: "grid-gap", headingAccessory: (0, t.jsx)(nB, { mode: eI2, onChange: eD2, testId: "grid-gap-mode", label: a.X._({ id: "HjzxKn" }) }), fields: eV2, description: "sides" === eI2 ? (0, t.jsx)(B.O, { id: "LW8gwO" }) : void 0 }, padding: { currentGap: e12, mixed: e42, updateGap: td2, previewGap: tl2, beginPreviewGap: ti2, endPreviewGap: tc2, unit: "pt", max: 40, step: 2, ariaLabel: a.X._({ id: "fdjq4c" }), icon: (0, t.jsx)(t2, {}), testIdPrefix: "grid-padding", headingAccessory: (0, t.jsx)(nB, { mode: e52, onChange: e32, testId: "grid-padding-mode", label: a.X._({ id: "HjzxKn" }) }), fields: tf2 }, equalize: { onClick: es2, rotation: "vertical" === ep2 ? 90 : void 0 } }), tm2 = G2 && "none" !== G2.style ? Array.isArray(G2.sides) ? "all" : G2.sides ?? "all" : void 0, { bar: tg2, folded: tv2 } = e2([...k2 || j2 ? [] : [{ key: "layouts", inline: (0, t.jsx)(no.W, { editor: e10, grid: b2, gridPos: i10.from }) }], ...null != ec2 ? [{ key: "imageAspect", inline: (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "qcO20R" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: p.f, variant: "toolbar", size: "sm", "aria-label": a.X._({ id: "qcO20R" }), rightIcon: (0, t.jsx)(eC.f, {}), "data-testid": "grid-image-aspect-dropdown", children: (0, t.jsx)(m.f, { icon: re[ec2] ?? r.xl, fixedWidth: true }) }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": "editor", children: eu2.map(({ value: n10, label: o2 }) => (0, t.jsx)(eH.z, { "data-testid": `grid-image-aspect-${n10}`, icon: (0, t.jsx)(d.f, { as: "span", visibility: ec2 === n10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld, fixedWidth: true }) }), onClick: () => {
      let t10;
      return t10 = "circle" === n10 ? { imageAspect: "square", imageShape: "circle" } : { imageAspect: n10, ..."circle" === el2 ? { imageShape: void 0 } : {} }, void e10.chain().updateNestedAttributesAtPos(i10.from, { options: t10 }).selectNodeAtPos(S2).focus().run();
    }, children: o2 }, n10)) })] }) }] : [], { key: "fill", inline: (0, t.jsx)(tL, { fillStyle: X2, color: M2 ?? U2, customModeColor: M2 ?? null, fillOpacity: I2?.fillOpacity, onChangeFillStyle: Y2, onChangeColor: $2, onChangeFillOpacity: Z2, onReset: ee2 }) }, ...h2 ? [{ key: "fillImage", inline: h2 }] : [], { key: "border", inline: (0, t.jsx)(tN, { border: G2, borderRadius: I2?.borderRadius, defaultBorderRadius: nH(I2, A2, ew2), showBorderRadius: !k2, onChangeBorder: J2, onChangeBorderRadius: K2, onReset: en2 }) }, ...tm2 ? [{ key: "borderPlacement", inline: (0, t.jsx)(tz, { sides: tm2, onChangeSides: er2 }) }] : [], { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: H2, onAlignChange: ei2 }), (0, t.jsx)(eY, { currentAlign: W2, onAlignChange: eo2 })] }) }, ...c2 ? [] : [{ key: "marker", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(nh, { marker: b2.attrs.options?.marker, numbering: b2.attrs.options?.markerNumbering, setMarkerType: ef2, updateGridOptions: ed2 })] }) }], ...w2 ? [{ key: "columns", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(nY, { icon: r.Op, label: a.X._({ id: "jEu4bB" }), min: 1, max: E2, step: 1, value: C2, onChangeEnd: O2, formatValue: String, testId: "grid-columns-slider" })] }) }] : [], { key: "structure", inline: (0, t.jsxs)(t.Fragment, { children: [!w2 && (0, t.jsx)(ej.m, {}), (0, t.jsx)(nQ, { editor: e10, testId: "grid-structure-menu", actions: tp2 })] }) }, { key: "spacing", inline: th2 }, ...v2]);
    return (0, t.jsxs)(n.f, { spacing: 2, size: "sm", flex: "row", alignItems: "center", children: [tg2, c2 ? tv2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(eA, { tools: tv2 })] }) : (0, t.jsx)(eP, { selection: i10, showComment: true, showDuplicate: !k2, handleDuplicate: eb2, tools: tv2, moreItems: (0, t.jsx)(u.B, { menuItem: true, label: a.X._({ id: "6hU6uw" }), icon: r.m1, testId: "grid-reset-styling", onClick: ey2 }) }), x2] });
  };
  e.s(["f", 0, rt], 757095), e.s(["f", 0, ({ editor: e10, selection: n10 }) => {
    let { node: i10, from: o2 } = n10, c2 = i10.attrs, d2 = (0, l.useCallback)(() => o2, [o2]), p2 = (0, em.L)(i10), h2 = (0, tr.f)(), m2 = p2 ? Z.C.create(h2.doc, o2 + 1 + p2.offset) : null, g2 = (0, Q.g)(ek.Uf), v2 = (0, Q.g)(ek.CM), { isInOfflineMode: x2 } = (0, z.f)(), y2 = (0, tH.a)(c2.id), { isOpen: b2, onOpen: k2, onClose: j2 } = (0, to.f)({ id: `downloadCardAsImageDisclosure-${c2.id}` }), S2 = (0, eS.f)(), { currentColor: C2, currentToken: w2, currentGradient: E2, setCardColor: O2 } = (0, tG.O)({ attrs: c2, getPos: d2 }), T2 = (0, Q.g)(ek.UK), I2 = w2 ? (0, ez.f)((0, tn.a6)(w2, T2)) : C2 ?? (E2 ? (0, ez.f)(E2) : void 0), A2 = (0, tW.n)(i10), D2 = (0, s.f)((e11) => {
      (0, tW.o)(e11.view, o2);
    }), _2 = A2 && (0, t.jsx)(u.B, { label: a.X._({ id: "Rr9Yv_" }), icon: r.Xa, onClick: D2, testId: "card-unlock-all" }), R2 = (0, s.f)(() => {
      m2 && (0, eb.f)(m2);
    }), M2 = m2 && !g2 && (0, t.jsx)(u.B, { icon: r.fL, label: a.X._({ id: "oFsfkI" }), onClick: R2, testId: "node-add-comment" }), P2 = (0, tp.c)(c2, "document" !== n10.$from.parent.type.name), L2 = (0, th.Y)(i10), F2 = (0, th.b)(i10) && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(td.i, { testIdPrefix: tm.I, children: (e11) => (0, t.jsx)(tm.k, { getPos: d2, node: i10, onClose: e11 }) }), L2 && (0, th.l)(L2.node) && (0, t.jsx)(tu, { node: L2.node, pos: o2 + 1 + L2.offset })] }), U2 = (F2 || P2) && (0, t.jsxs)(t.Fragment, { children: [F2, P2 && (0, t.jsx)(tp.g, { cardId: c2.id })] }), N2 = [...!m2 && U2 ? [{ key: "backgroundImage", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), U2] }) }] : [], { key: "headersFooters", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(tJ, { editor: e10, selection: n10, onEdit: S2.onOpen })] }) }, { key: "removeFormatting", inline: (0, t.jsx)(ep, { target: ey(n10) }) }, ..._2 ? [{ key: "unlockAll", inline: _2 }] : [], { key: "copyLink", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(u.B, { label: "slide" === v2 ? a.X._({ id: "0Juu05" }) : a.X._({ id: "_jZsWI" }), icon: r.dl, onClick: y2, closesToolbarRow: true, testId: "card-copy-link" })] }) }, { key: "export", inline: (0, t.jsx)(u.B, { label: "slide" === v2 ? a.X._({ id: "rG-Jns" }) : a.X._({ id: "RpQ78Q" }), icon: r.P2, onClick: k2, closesToolbarRow: true, disabled: x2, testId: "card-export" }) }], { bar: B2, folded: G2 } = e2(m2 ? [] : [{ key: "color", inline: (0, t.jsx)(tX, { attrs: c2, getPos: d2, toolbar: true }) }, ...N2]), X2 = (0, t.jsxs)(t.Fragment, { children: [b2 && (0, t.jsx)(tf.f, { onOpen: k2, isOpen: b2, onClose: j2, cardId: c2.id, inEditorFocusScope: true }), S2.isOpen && (0, t.jsx)(ti.f, { editor: e10, cardNode: i10, getPos: d2, isOpen: true, inEditorFocusScope: true, onClose: S2.onClose })] });
    return (0, t.jsx)(f.f, { spacing: 2, "data-testid": "card-toolbar", flexShrink: 0, children: m2 ? (0, t.jsxs)(rt, { editor: e10, selection: m2, cardSelection: n10, cardFill: { color: I2, setColor: O2, pos: o2, clearAttrs: (0, tG.D)(c2.container, null) }, fillImageMenu: U2, collapseItems: N2, children: [X2, M2] }) : (0, t.jsxs)(t.Fragment, { children: [B2, G2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(eA, { tools: G2 })] }), X2] }) });
  }], 852061), e.s(["f", 0, ({ selection: e10 }) => {
    let { nested: i10 } = e10.node.attrs, o2 = (0, Q.g)(ek.CM), a2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes("tableOfContents", { nested: t10 });
    }), { bar: l2, folded: c2 } = e2([{ key: "topLevel", inline: (0, t.jsx)(u.B, { testId: "toc-top-level-cards", label: "slide" === o2 ? (0, t.jsx)(B.O, { id: "JQP-O5" }) : (0, t.jsx)(B.O, { id: "TUyPcd" }), icon: r.JK, onClick: () => a2(false), isActive: !i10 }) }, { key: "nested", inline: (0, t.jsx)(u.B, { testId: "toc-nested-cards", label: "slide" === o2 ? (0, t.jsx)(B.O, { id: "cZfBOq" }) : (0, t.jsx)(B.O, { id: "tvbA-S" }), icon: r.b2, onClick: () => a2(true), isActive: i10 }) }]);
    return (0, t.jsxs)(n.f, { spacing: 2, size: "sm", alignItems: "center", children: [l2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: c2 })] });
  }], 166513);
  var rn = e.i(194279), rr = e.i(55158), ri = e.i(466511);
  let ro = ({ currentChartType: e10, updateChartType: n10 }) => {
    let r10 = rn.L[e10];
    return (0, t.jsxs)(tg.k, { children: [(0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", leftIcon: r10?.icon, rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "chart-type-dropdown", children: r10 ? r10.label() : (0, t.jsx)(B.O, { id: "uiZYmx" }) }), (0, t.jsx)(tx.f, { "data-in-editor-focus": true, children: Object.entries(rn.L).map(([r11, { icon: i10, label: o2 }]) => {
      let s2 = e10 === r11;
      return (0, t.jsx)(tq.f, { onClick: () => n10(r11), bg: s2 ? "deepocean.50" : void 0, children: (0, t.jsxs)(f.f, { spacing: 1, width: "100%", children: [(0, t.jsx)(d.f, { marginInlineEnd: 1, children: s2 ? (0, t.jsx)(tk.f, {}) : (0, t.jsx)(d.f, { width: "1em" }) }), (0, t.jsx)(d.f, { width: "1em", children: i10 }), (0, t.jsx)(d.f, { flex: "1", textAlign: "start", ms: 2, children: o2() })] }) }, r11);
    }) })] });
  };
  e.s(["f", 0, ({ selection: e10 }) => {
    let { chartType: n10, colorScheme: i10, horizontalAlign: o2 } = e10.node.attrs, a2 = (0, Q.g)(ek.UK), l2 = (0, ez.f)((0, rr.f)(a2)), c2 = (0, s.f)((t10, n11) => {
      t10.commands.updateAttributesAtPos(e10.from, n11);
    }), d2 = (0, s.f)((e11) => {
      e11.commands.editSelectedChart();
    }), { bar: p2, folded: h2 } = e2([{ key: "chartType", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ro, { currentChartType: n10, updateChartType: (e11) => c2({ chartType: e11 }) }), (0, t.jsx)(ej.m, {})] }) }, { key: "colorScheme", inline: (0, t.jsx)(ri.f, { accentColor: l2, selected: i10, steps: 5, onChange: (e11) => c2({ colorScheme: e11 }), menuButton: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "chart-color-scheme-dropdown", children: (0, t.jsx)(m.f, { icon: r.Js }) }) }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(e$, { currentAlign: o2 ?? void 0, onAlignChange: (e11) => {
      c2({ horizontalAlign: e11 ?? null });
    } }), (0, t.jsx)(ej.m, {})] }) }, { key: "editData", inline: (0, t.jsx)(u.B, { leftIcon: (0, t.jsx)(m.f, { icon: r.j1 }), testId: "chart-open-data-editor", onClick: d2, closesToolbarRow: true, children: (0, t.jsx)(B.O, { id: "44wbJb" }) }) }]);
    return (0, t.jsxs)(f.f, { spacing: 2, children: [p2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: h2 })] });
  }], 791901);
  var rs = e.i(973506), ra = e.i(808707);
  let rl = { top: "start", center: "center", bottom: "end" };
  e.s(["f", 0, ({ selection: e10 }) => {
    let { node: i10, from: o2 } = e10, l2 = e10.$from.parent.childCount < ra.L, { verticalAlign: c2, backgroundColor: d2 } = i10.attrs, f2 = (0, s.f)((e11) => {
      e11.chain().insertContentAt(o2, ra.K).run();
    }), p2 = (0, s.f)((e11) => {
      e11.chain().insertContentAt(o2 + i10.nodeSize, ra.K).run();
    }), h2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("gridCell", { verticalAlign: t10 ? rl[t10] : null }).selectNodeAtPos(o2).focus().run();
    }), m2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("gridCell", { backgroundColor: t10 }).setNodeSelection(o2).run();
    }), g2 = (0, s.f)((e11) => {
      e11.chain().selectInsideNodeAtPos(o2).handleLayoutDelete(true, false).run();
    }), v2 = [{ key: "editLayout", inline: (0, t.jsx)(rs.f, { label: a.X._({ id: "NFoeBH" }) }) }];
    l2 && v2.push({ key: "addBefore", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(u.B, { label: a.X._({ id: "bZ9ges" }), icon: r._w, iconRotation: 270, onClick: f2 })] }) }, { key: "addAfter", inline: (0, t.jsx)(u.B, { label: a.X._({ id: "7ibPpM" }), icon: r._w, iconRotation: 90, onClick: p2 }) }), v2.push({ key: "verticalAlign", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(eY, { currentAlign: c2 ?? void 0, onAlignChange: h2 })] }) }, { key: "color", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e1.f, { color: d2, onColorChange: m2, analyticsSource: "LayoutCell" })] }) });
    let { bar: x2, folded: y2 } = e2(v2);
    return (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [x2, (0, t.jsx)(eP, { selection: e10, handleDelete: g2, showDuplicate: l2, tools: y2 })] });
  }], 18151);
  var rc = e.i(818315), ru = e.i(991097), rd = e.i(622758), rf = e.i(777226);
  e.s(["f", 0, ({ selection: e10 }) => {
    let { node: i10, from: o2 } = e10, l2 = JSON.stringify(i10.attrs.colWidths), c2 = (0, ru.$)(), d2 = a.X._({ id: "Cj4okk" }), f2 = c2.find(({ value: e11 }) => JSON.stringify(e11) === l2), p2 = (0, s.f)((e11, t10) => {
      e11.commands.useLayoutPreset(o2, t10);
    }), h2 = (0, s.f)((e11) => {
      e11.commands.useLayoutPreset(o2, (0, rf.Q)(i10.childCount));
    }), g2 = (0, s.f)((e11, t10) => {
      let n10 = e11.chain().updateAttributes("gridLayout", { backgroundColor: t10 });
      null !== t10 && (0, rd.n)(e11.state.doc.resolve(o2)).forEach((e12) => {
        n10.updateAttributesAtPos(e12.pos, { backgroundColor: null });
      }), n10.setNodeSelection(o2).run();
    }), { bar: v2, folded: x2 } = e2([{ key: "presets", inline: (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: d2, shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: r.Op }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "aria-label": d2, "data-testid": "classic-columns-preset-select" }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, fontSize: "md", children: c2.map(({ testId: e11, name: n10, image: r10, value: i11 }) => {
      let o3 = f2?.testId === e11;
      return (0, t.jsx)(eH.z, { role: "menuitemradio", "aria-checked": o3, "data-testid": e11, icon: o3 ? (0, t.jsx)(tk.f, { w: "2rem" }) : (0, t.jsx)(rc.f, { h: "1rem", w: "2rem", objectFit: "cover", src: r10.src }), onClick: () => p2(i11), children: n10 }, e11);
    }) })] }) }, { key: "equalize", inline: (0, t.jsx)(u.B, { label: a.X._({ id: "SOkhdm" }), icon: r.MD, onClick: h2 }) }, { key: "color", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e1.f, { color: i10.attrs.backgroundColor, onColorChange: g2, analyticsSource: "Layout" })] }) }]);
    return (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [v2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: x2 })] });
  }], 514528);
  var rp = e.i(662727), rh = e.i(82050);
  let rm = ({ contributors: e10, hiddenContributorIds: n10 }) => {
    let r10 = 0 === n10.length, i10 = (0, s.f)((e11, t10) => {
      e11.commands.toggleOneContributorVisibility(t10);
    }), o2 = (0, s.f)((e11) => {
      e11.commands.toggleAllContributorsVisibility();
    });
    return (0, t.jsxs)(tg.k, { isLazy: true, children: [(0, t.jsx)(u.y, { label: a.X._({ id: "fzxBtp" }), children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", size: "sm", "data-testid": "contributor-visibility-dropdown", rightIcon: (0, t.jsx)(eC.f, {}), children: r10 ? (0, t.jsx)(B.O, { id: "lZw9AX" }) : (0, t.jsx)(B.O, { id: "8Tg_JR" }) }) }), (0, t.jsx)(tx.f, { minW: "max-content", children: (0, t.jsxs)(M.f, { spacing: 2, px: 3.5, py: 1, children: [(0, t.jsxs)(f.f, { spacing: 6, justifyContent: "space-between", children: [(0, t.jsx)(P.f, { children: (0, t.jsx)(B.O, { id: "lZw9AX" }) }), (0, t.jsx)(ns.f, { isChecked: r10, onChange: () => o2() })] }), (0, t.jsx)(tj.f, {}), (0, t.jsx)(U.f, { children: (0, t.jsx)(B.O, { id: "8Tg_JR" }) }), e10.map((o3) => {
      let s2 = e10.length - n10.length == 1 && !n10.includes(o3.user.id);
      return (0, t.jsxs)(f.f, { spacing: 6, justifyContent: "space-between", children: [(0, t.jsxs)(f.f, { spacing: 2, opacity: r10 ? 0.5 : 1, children: [(0, t.jsx)(rp.f, { size: "xs", src: o3.user.profileImageUrl }), (0, t.jsx)(P.f, { children: o3.user.displayName })] }), (0, t.jsx)(ns.f, { isChecked: !n10.includes(o3.user.id), onChange: () => i10(o3.user.id), isDisabled: s2 })] }, o3.user.id);
    })] }) })] });
  };
  e.s(["f", 0, ({ selection: e10 }) => {
    let { showTime: i10, hiddenContributorIds: o2, horizontalAlign: l2 } = e10.node.attrs, c2 = (0, Q.g)(rh.M) ?? [], d2 = (0, s.f)((t10, n10) => {
      t10.chain().updateAttributesAtPos(e10.from, { horizontalAlign: n10 ?? null }).selectNodeAtPos(e10.from).focus().run();
    }), f2 = (0, s.f)((e11) => {
      e11.commands.toggleShowTime();
    }), p2 = [{ key: "align", inline: (0, t.jsx)(e$, { currentAlign: l2 ?? void 0, onAlignChange: d2 }) }, { key: "time", inline: (0, t.jsx)(u.B, { icon: r.FB, label: a.X._({ id: "4ep6pq" }), isActive: i10, onClick: f2 }) }];
    c2.length > 1 && p2.push({ key: "visibility", inline: (0, t.jsx)(rm, { contributors: c2, hiddenContributorIds: o2 }) });
    let { bar: h2, folded: m2 } = e2(p2);
    return (0, t.jsxs)(n.f, { spacing: 2, size: "sm", alignItems: "center", children: [h2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: m2 })] });
  }], 179164);
  var rg = e.i(910691), rv = e.i(943105), rx = e.i(888242), ry = e.i(487446);
  e.s(["f", 0, ({ editor: e10, selection: r10 }) => {
    let i10 = r10.node.attrs, o2 = (0, y.T)(e10.state.doc), s2 = i10.thickness, c2 = i10.width || rv.f, f2 = (0, l.useMemo)(() => (0, rg.f)(i10.color), [i10.color]), p2 = (0, l.useCallback)((t10, { refocusEditor: n10 = true } = {}) => {
      let i11 = e10.chain().updateAttributes("divider", t10);
      n10 ? i11.selectNodeAtPos(r10.from).focus() : i11.setNodeSelection(r10.from), i11.run();
    }, [e10, r10.from]), h2 = rx.f.indexOf(c2), m2 = -1 === h2 ? rx.f.length - 1 : h2, g2 = ry.Z.find((e11) => e11.key === c2)?.label() ?? ry.Z[ry.Z.length - 1].label(), v2 = { iconStyle: "text", currentAlign: i10.horizontalAlign ?? (o2 ? void 0 : "center"), onAlignChange: (e11) => p2({ horizontalAlign: o2 ? e11 ?? null : e11 && "center" !== e11 ? e11 : null }) }, { bar: x2, folded: k2 } = e2([{ key: "thickness", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(n.f, { spacing: 0, size: "sm", onMouseDown: b.E, children: ry._.map((e11) => (0, t.jsx)(u.y, { label: e11.name(), children: (0, t.jsx)(d.f, { children: (0, t.jsx)(u.B, { label: void 0, isActive: s2 === e11.key, onClick: () => p2({ thickness: s2 === e11.key ? null : e11.key }), children: e11.icon }) }) }, e11.key)) }), (0, t.jsx)(ej.m, {})] }) }, { key: "width", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(u.y, { label: (0, t.jsx)(B.O, { id: "-M57ur", values: { currentWidthLabel: g2 } }), children: (0, t.jsx)(d.f, { w: "5em", px: 2, display: "flex", alignItems: "center", onMouseDown: b.E, children: (0, t.jsxs)(tS.k, { "aria-label": a.X._({ id: "Ya7H-6" }), min: 0, max: rx.f.length - 1, step: 1, value: m2, onChange: (e11) => {
      p2({ width: rx.f[e11] });
    }, focusThumbOnChange: false, colorScheme: "deepocean", size: "sm", children: [(0, t.jsx)(tS.p, { children: (0, t.jsx)(tS.y, {}) }), (0, t.jsx)(tS.n, { background: "deepocean.500" })] }) }) }), (0, t.jsx)(ej.m, {})] }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(e$, { ...v2 }), (0, t.jsx)(ej.m, {})] }) }, { key: "color", inline: (0, t.jsx)(e1.f, { color: f2 ? null : i10.color || void 0, onColorChange: (e11) => {
      p2({ color: e11 }, { refocusEditor: false });
    }, analyticsSource: "Divider", includeGradients: true, onSelectGradient: (e11) => {
      p2({ color: JSON.stringify(e11) });
    }, currentThemeColor: f2 ?? void 0, tokenContext: (0, y.T)(e10.state.doc) ? "line" : void 0 }) }]);
    return (0, t.jsxs)(n.f, { spacing: 2, size: "sm", flex: "row", alignItems: "center", children: [x2, (0, t.jsx)(eP, { selection: r10, showComment: true, showDuplicate: false, tools: k2 })] });
  }], 680297), e.s(["f", 0, ({ selection: e10 }) => {
    let { node: i10 } = e10, o2 = (0, s.f)((e11, t10) => {
      t10.stopPropagation(), e11.commands.editSelectedDrawingBlock?.();
    }), a2 = (0, s.f)((t10, n10) => {
      t10.chain().updateAttributesAtPos(e10.from, { horizontalAlign: n10 ?? null }).selectNodeAtPos(e10.from).focus().run();
    }), { bar: l2, folded: c2 } = e2([{ key: "edit", inline: (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "ePK91l" }), icon: r.Vq, onClick: o2, closesToolbarRow: true }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: i10.attrs.horizontalAlign ?? void 0, onAlignChange: a2 })] }) }]);
    return (0, t.jsxs)(n.f, { spacing: 0, size: "sm", alignItems: "center", children: [l2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: c2 })] });
  }], 361223);
  var rb = e.i(620020), rk = e.i(235704), rj = e.i(224960), rS = e.i(15272), rC = e.i(329860), rw = e.i(786928), rE = e.i(273379);
  let rO = "embed-formatting-invalid-error", rT = ({ currentClickBehavior: e10, onChange: n10 }) => {
    let i10 = { expand: { label: a.X._({ id: "1A3EXy" }), icon: r.Wh }, newTab: { label: a.X._({ id: "XGRJzS" }), icon: r.MR } };
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: (0, t.jsx)(B.O, { id: "S58tkK" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { variant: "toolbar", size: "sm", "aria-label": a.X._({ id: "PWv7TI" }), rightIcon: (0, t.jsx)(eC.f, {}), "data-testid": "click-behavior-dropdown", onMouseDown: b.E, children: (0, t.jsx)(m.f, { fixedWidth: true, icon: r.Ra }) }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, children: Object.keys(i10).map((o2) => {
      let s2 = i10[o2];
      return s2 ? (0, t.jsx)(eH.z, { "data-testid": `click-behavior-option-${o2}`, icon: (0, t.jsx)(d.f, { visibility: o2 === e10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld }) }), onMouseDown: b.E, onClick: () => n10(o2), children: (0, t.jsxs)(f.f, { spacing: 2, children: [(0, t.jsx)(m.f, { fixedWidth: true, icon: s2.icon }), (0, t.jsx)(P.f, { children: s2.label })] }) }, o2) : null;
    }) })] });
  }, rI = ["link", "button", "preview", "inline"], rA = ({ currentDisplayStyle: e10, onChange: n10 }) => {
    let i10 = { link: a.X._({ id: "yzF66j" }), button: a.X._({ id: "hxBFty" }), preview: a.X._({ id: "rdUucN" }), inline: a.X._({ id: "KKBlUU" }) };
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eH.R, { variant: "toolbar", size: "sm", rightIcon: (0, t.jsx)(eC.f, {}), "data-testid": "display-style-dropdown", onMouseDown: b.E, children: i10[e10] }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, children: rI.map((o2) => (0, t.jsx)(eH.z, { "data-testid": `display-style-option-${o2}`, icon: (0, t.jsx)(d.f, { visibility: o2 === e10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld }) }), onMouseDown: b.E, onClick: () => n10(o2), children: (0, t.jsx)(P.f, { children: i10[o2] }) }, o2)) })] });
  };
  e.s(["f", 0, ({ editor: e10, selection: n10 }) => {
    let i10 = (0, rb.f)(), o2 = (0, rw.Y)(), a2 = (0, s.f)((e11, t10) => {
      e11.view.focus(), o2({ isOpen: true }), t10.stopPropagation();
    }), c2 = (0, s.f)((e11, t10) => {
      "none" !== t10 && e11.commands.updateAttributes(n10.node.type.name, { clickBehavior: t10 });
    }), p2 = (0, s.f)((e11, t10) => {
      "link" === t10 ? e11.commands.convertMediaToLink() : "button" === t10 ? e11.commands.convertMediaToButton() : e11.commands.updateAttributes(n10.node.type.name, { displayStyle: t10 });
    }), h2 = (0, l.useCallback)((r10) => {
      let o3 = "embed.custom";
      (0, rk.K)(r10, (t10) => {
        o3 = t10.source || o3, (0, rE.z)({ editor: e10, selection: n10, attrs: t10, sourceKey: o3 });
      }).catch((e11) => {
        i10.isActive(rO) || i10({ id: rO, title: (0, t.jsx)(B.O, { id: "MWOB3g" }), description: (0, t.jsx)(B.O, { id: "iEFpL0" }), status: "error", position: "top", duration: 3e3, isClosable: true }), console.error("[caught] EmbedMenu error fetching URL", e11);
      });
    }, [e10, i10, n10]), m2 = n10.node.attrs, g2 = "displayStyle" in m2 && m2.displayStyle || "inline", v2 = (0, rC.Q)(m2), x2 = (0, rS.l)(n10.$from), y2 = "video" === n10.node.type.name, b2 = (0, rC.C)(m2, "preview" === g2 && !x2), k2 = m2.source ? (0, rj.L)(m2.source) : null, j2 = "inline" === g2 && (y2 || k2?.inlineInteractive) && !x2, S2 = [];
    x2 || S2.push({ key: "displayStyle", inline: (0, t.jsx)(rA, { currentDisplayStyle: g2, onChange: p2 }) }), S2.push({ key: "url", inline: (0, t.jsx)(d.f, { w: "17rem", flexShrink: 0, children: (0, t.jsx)(eX.f, { href: v2 || "", updateHref: h2, editor: e10, isEmbedLink: true }) }) }), j2 || S2.push({ key: "click", inline: (0, t.jsx)(rT, { currentClickBehavior: b2, onChange: c2 }) }), S2.push({ key: "advanced", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "sxkWRg" }), icon: r.Vo, onClick: a2, closesToolbarRow: true, testId: "embed-advanced" })] }) });
    let { bar: C2, folded: w2 } = e2(S2);
    return (0, t.jsxs)(f.f, { spacing: 2, children: [C2, (0, t.jsx)(eP, { selection: n10, showComment: true, showDuplicate: false, tools: w2 })] });
  }], 754639);
  var rD = e.i(596572), r_ = e.i(224852);
  let rR = [{ value: "square", icon: r.xl, label: () => a.X._({ id: "du_PIl" }) }, { value: "landscape", icon: r.WQ, label: () => a.X._({ id: "BZXXSi" }) }, { value: "portrait", icon: r.DV, label: () => a.X._({ id: "79gnko" }) }], rM = ({ currentDimensions: e10, onDimensionsChange: n10 }) => {
    let i10 = rR.find((t10) => t10.value === e10)?.icon || r.xl, o2 = (0, L.W)("gray.100", "elevation.3");
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: a.X._({ id: "7bRShe" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: i10 }), rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "gallery-dimensions-dropdown" }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, minW: "auto", p: 1, children: rR.map(({ value: r10, icon: i11, label: s2 }) => (0, t.jsx)(eH.z, { "data-testid": `gallery-dimensions-${r10}`, borderRadius: "md", bg: e10 === r10 ? o2 : void 0, onClick: () => n10(r10), icon: (0, t.jsx)(m.f, { icon: i11, fixedWidth: true }), children: s2() }, r10)) })] });
  };
  e.s(["f", 0, ({ editor: e10, selection: n10 }) => {
    let i10 = n10.node.attrs, { layout: o2, stretchFill: l2 } = i10, c2 = true === l2 || null === l2, d2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("gallery", { thumbHeight: t10 }).setNodeSelection(n10.from).focus().run();
    }), p2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("gallery", { thumbSpacing: t10 }).setNodeSelection(n10.from).focus().run();
    }), h2 = (0, s.f)((e11) => {
      e11.chain().updateAttributes("gallery", { stretchFill: !c2 }).setNodeSelection(n10.from).run();
    }), m2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("gallery", { dimensions: t10 }).setNodeSelection(n10.from).run();
    }), g2 = (0, s.f)((e11, t10) => {
      t10 && t10 !== (0, eJ.q)(e11.state) && e11.chain().toggleHorizontalAlign(t10).setNodeSelection(n10.from).run();
    }), v2 = (0, eJ.q)(e10.state) || void 0, x2 = [{ key: "layout", inline: (0, t.jsx)(rD.O, { editor: e10, selection: n10 }) }];
    "grid" === o2 && x2.push({ key: "dimensions", inline: (0, t.jsx)(rM, { currentDimensions: i10.dimensions, onDimensionsChange: m2 }) }), "flex" === o2 && x2.push({ key: "stretch", inline: (0, t.jsx)(u.B, { icon: r.D8, label: a.X._({ id: "57WAKT" }), isActive: c2, onClick: h2, testId: "gallery-stretch-to-fill" }) }), x2.push({ key: "size", inline: (0, t.jsx)(nY, { icon: r.J0, label: a.X._({ id: "Cj2Gtd" }), min: r_.U, max: r_.H, step: 0.25, value: i10.thumbHeight || r_.g, onChange: d2, testId: "gallery-size-slider" }) }), "logo" === o2 && x2.push({ key: "spacing", inline: (0, t.jsx)(nY, { icon: r.MD, label: a.X._({ id: "EL5s3L" }), min: r_.u, max: r_.q, step: 0.1, value: i10.thumbSpacing || r_.D, onChange: p2, testId: "gallery-spacing-slider" }) }), "flex" !== o2 || c2 || x2.push({ key: "align", inline: (0, t.jsx)(e$, { currentAlign: v2, onAlignChange: g2 }) });
    let { bar: y2, folded: b2 } = e2(x2);
    return 0 === n10.node.childCount ? null : (0, t.jsxs)(f.f, { spacing: 1, children: [y2, (0, t.jsx)(eP, { selection: n10, showComment: true, showDuplicate: true, tools: b2 })] });
  }], 470373);
  let rP = ({ isResetDisabled: e10, onReset: i10, onCancel: o2, onSave: s2, testIdPrefix: a2 }) => (0, t.jsxs)(n.f, { spacing: 0, size: "sm", alignItems: "center", children: [(0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "6Z0nnS" }), icon: r.Xe, disabled: e10, onClick: i10, testId: `${a2}-crop-reset` }), (0, t.jsx)(u.B, { color: "red.500", label: (0, t.jsx)(B.O, { id: "7Bn152" }), icon: r.gP, onClick: o2, testId: `${a2}-crop-cancel` }), (0, t.jsx)(u.B, { color: "green.500", label: (0, t.jsx)(B.O, { id: "ryQtQS" }), icon: r.Ld, onClick: s2, testId: `${a2}-crop-save` })] });
  e.s(["f", 0, rP], 693423);
  var rL = e.i(804508), rF = e.i(147573), rU = e.i(753748);
  e.s(["f", 0, ({ selection: e10 }) => {
    let { horizontalAlign: i10, crop: o2, src: a2, id: l2 } = e10.node.attrs, c2 = (0, rw.Y)(), d2 = (0, Q.g)((0, rU.W)(l2)), { startCrop: p2, confirmCrop: h2, cancelCrop: m2, resetCrop: g2 } = (0, rF.f)(), v2 = !(0, rL._)(o2), x2 = (0, s.f)((e11, t10) => {
      e11.view.focus(), c2({ isOpen: true }), t10.stopPropagation();
    }), y2 = (0, s.f)((t10, n10) => {
      if (!n10 || n10 === i10) return;
      let r10 = e10.from;
      t10.chain().updateAttributesAtPos(r10, { horizontalAlign: n10 }).selectNodeAtPos(r10).run();
    }), { bar: b2, folded: k2 } = e2([{ key: "tools", inline: (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [a2 && (0, t.jsx)(u.B, { label: v2 ? (0, t.jsx)(B.O, { id: "kRTGKt" }) : (0, t.jsx)(B.O, { id: "qKx-US" }), icon: r.n3, onClick: () => {
      l2 && p2({ id: l2 });
    }, testId: "graphic-crop", closesToolbarRow: true }), (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "ePK91l" }), icon: r.Vq, onClick: x2, closesToolbarRow: true, testId: "graphic-edit" })] }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: i10 ?? void 0, onAlignChange: y2 })] }) }]);
    return (0, t.jsxs)(f.f, { spacing: 0, alignItems: "center", children: [!d2 && (0, t.jsxs)(t.Fragment, { children: [b2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: k2 })] }), d2 && (0, t.jsx)(rP, { isResetDisabled: !v2, onReset: () => {
      l2 && g2({ id: l2 });
    }, onCancel: () => {
      l2 && m2({ id: l2 });
    }, onSave: () => {
      l2 && h2({ id: l2 });
    }, testIdPrefix: "graphic" })] });
  }], 629586);
  var rN = e.i(762368), rB = e.i(367792), rz = e.i(157965), rG = e.i(588319), rX = e.i(744814), rH = e.i(428856), rW = e.i(465691), rq = e.i(254140), rV = e.i(833682);
  let r$ = ({ currentColorScheme: e10, updateColorScheme: n10, hasCustomColors: i10, customColors: o2 }) => {
    let s2 = (0, Q.g)(ek.UK), c2 = (0, rX.f)(s2), u2 = c2[0] ? (0, ez.f)(c2[0]) : "#000000", { schemaOptions: p2 } = (0, rG.f)({ accentColor: u2, steps: 5 }), h2 = a.X._({ id: "ovBPCi" }), g2 = (0, l.useMemo)(() => (0, rz.r)(p2, h2), [p2, h2]), v2 = (0, l.useMemo)(() => {
      let e11 = (0, rz.q)(g2, u2).filter(([e12]) => !["alternating", "spin", "complement", "complement2"].includes(e12)), t10 = /* @__PURE__ */ new Set(), n11 = [];
      for (let [r10, i11] of e11) {
        let e12 = [0, 1, 2, 3, 4].map((e13) => i11.scale.get(e13) ?? "black").join(",");
        t10.has(e12) || (t10.add(e12), n11.push([r10, i11]));
      }
      return n11;
    }, [g2, u2]), x2 = "default" === e10 ? "monochrome" : e10;
    return (0, t.jsxs)(tg.k, { children: [(0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "graphy-chart-color-scheme-dropdown", children: (0, t.jsx)(m.f, { icon: r.Js }) }), (0, t.jsxs)(tx.f, { "data-in-editor-focus": true, children: [i10 && (0, t.jsx)(tq.f, { onClick: () => void 0, bg: "deepocean.50", "data-testid": "graphy-chart-color-scheme-custom", children: (0, t.jsxs)(f.f, { spacing: 1, width: "100%", children: [(0, t.jsx)(d.f, { marginInlineEnd: 1, children: (0, t.jsx)(tk.f, {}) }), (0, t.jsx)(f.f, { spacing: 0, borderRadius: "sm", overflow: "hidden", height: 4, children: o2.map((e11, n11) => (0, t.jsx)(d.f, { bg: e11, width: "1em", height: "100%" }, n11)) }), (0, t.jsx)(d.f, { flex: "1", textAlign: "start", ms: 2, children: (0, t.jsx)(B.O, { id: "8Tg_JR" }) })] }) }), v2.map(([e11, r10]) => {
      let o3 = !i10 && x2 === e11;
      return (0, t.jsx)(tq.f, { onClick: () => n10(e11), bg: o3 ? "deepocean.50" : void 0, children: (0, t.jsxs)(f.f, { spacing: 1, width: "100%", children: [(0, t.jsx)(d.f, { marginInlineEnd: 1, children: o3 ? (0, t.jsx)(tk.f, {}) : (0, t.jsx)(d.f, { width: "1em" }) }), (0, t.jsx)(f.f, { spacing: 0, borderRadius: "sm", overflow: "hidden", height: 4, children: [0, 1, 2, 3, 4].map((e12) => (0, t.jsx)(d.f, { bg: r10.scale.get(e12) ?? "black", width: "1em", height: "100%" }, e12)) }), (0, t.jsx)(d.f, { flex: "1", textAlign: "start", ms: 2, children: r10.label() })] }) }, e11);
    })] })] });
  }, rY = ({ currentChartType: e10, updateChartType: n10 }) => {
    let r10 = rH.E.find((t10) => t10.key === e10);
    return (0, t.jsxs)(tg.k, { children: [(0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", leftIcon: r10 ? (0, t.jsx)(m.f, { icon: r10.icon }) : void 0, rightIcon: (0, t.jsx)(eC.f, {}), size: "sm", "data-testid": "graphy-chart-type-dropdown", children: r10 ? r10.label() : (0, t.jsx)(B.O, { id: "uiZYmx" }) }), (0, t.jsx)(tx.f, { "data-in-editor-focus": true, children: rH.E.filter((e11) => !e11.hidden).map((r11) => {
      let i10 = e10 === r11.key;
      return (0, t.jsx)(tq.f, { onClick: () => n10(r11.key), bg: i10 ? "deepocean.50" : void 0, children: (0, t.jsxs)(f.f, { spacing: 1, width: "100%", children: [(0, t.jsx)(d.f, { marginInlineEnd: 1, children: i10 ? (0, t.jsx)(tk.f, {}) : (0, t.jsx)(d.f, { width: "1em" }) }), (0, t.jsx)(d.f, { width: "1em", children: (0, t.jsx)(m.f, { icon: r11.icon }) }), (0, t.jsx)(d.f, { flex: "1", textAlign: "start", ms: 2, children: r11.label() })] }) }, r11.key);
    }) })] });
  }, rK = ({ googleSheetsSource: e10, existingConfig: n10, onSyncComplete: i10 }) => {
    let { refreshFromSource: o2, isImporting: s2, pickerReady: a2 } = (0, rV.f)({ existingConfig: n10, onImportComplete: ({ config: e11, source: t10 }) => {
      i10(e11, t10);
    }, onError: (e11) => {
      console.error("Google Sheets sync error:", e11);
    } }), c2 = (0, l.useCallback)(() => {
      o2(e10);
    }, [e10, o2]);
    return (0, t.jsx)(eN.f, { label: a2 ? (0, t.jsx)(B.O, { id: "7aHW2Y" }) : (0, t.jsx)(B.O, { id: "Kgm8gN" }), children: (0, t.jsx)(C.f, { variant: "toolbar", leftIcon: (0, t.jsx)(m.f, { icon: r.Ht }), size: "sm", onClick: c2, isLoading: s2, isDisabled: !a2, "data-testid": "graphy-chart-sync-data", children: (0, t.jsx)(B.O, { id: "Nu4DdT" }) }) });
  }, rZ = ({ googleSheetsSource: e10, existingConfig: n10, onSyncComplete: r10 }) => rB.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID ? (0, t.jsx)(rN.u, { clientId: rB.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID, children: (0, t.jsx)(rK, { googleSheetsSource: e10, existingConfig: n10, onSyncComplete: r10 }) }) : null;
  e.s(["f", 0, ({ editor: e10, selection: n10 }) => {
    let { node: i10 } = n10, { chartType: o2, chartData: a2, horizontalAlign: c2, googleSheetsSource: d2 } = i10.attrs, [p2, h2] = (0, l.useState)(false), [g2, v2] = (0, l.useState)(a2), x2 = (0, l.useMemo)(() => (0, rH.t)(a2) || o2 || "line", [a2, o2]);
    (0, l.useEffect)(() => {
      v2(a2);
    }, [a2]);
    let y2 = (0, s.f)((e11, t10) => {
      e11.commands.updateNestedAttributesAtPos(n10.from, t10);
    }), b2 = (0, l.useCallback)((e11) => {
      let t10 = rH.E.find((t11) => t11.key === e11);
      if (!t10) return;
      let n11 = a2 || (0, rq.V)(x2);
      y2({ chartType: e11, chartData: (0, rq.Z)(n11, t10.graphyConfig.type) });
    }, [y2, a2, x2]), k2 = (0, l.useCallback)((e11) => {
      let t10 = a2 || (0, rq.V)(x2);
      y2({ chartData: (0, rq.p)(t10, e11) });
    }, [y2, a2, x2]), j2 = (0, l.useCallback)(() => {
      let { state: t10 } = e10, r10 = t10.doc.nodeAt(n10.from);
      v2(r10?.attrs.chartData || a2), h2(true);
    }, [e10, n10.from, a2]), S2 = (0, l.useCallback)(() => {
      h2(false);
    }, []), C2 = (0, l.useCallback)((e11) => {
      let t10 = (0, rH.t)(e11);
      t10 ? y2({ chartData: e11, chartType: t10 }) : y2({ chartData: e11 });
    }, [y2]), w2 = (0, l.useCallback)((e11) => {
      y2({ googleSheetsSource: e11 });
    }, [y2]), E2 = (0, l.useCallback)((e11, t10) => {
      let n11 = (0, rH.t)(e11);
      y2({ chartData: e11, googleSheetsSource: t10, ...n11 && { chartType: n11 } });
    }, [y2]), O2 = (0, l.useCallback)((e11) => {
      y2({ horizontalAlign: e11 ?? null });
    }, [y2]), T2 = (0, Q.g)(ek.UK), I2 = (0, Q.g)(ek.VA), A2 = (0, rq.E)((0, rq.b)(a2), T2, I2), D2 = (0, rq.h)(a2), _2 = (0, l.useMemo)(() => Object.values(D2 || {}).map((e11) => e11?.color).filter((e11) => !!e11), [D2]), R2 = _2.length > 0, M2 = [{ key: "chartType", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(rY, { currentChartType: x2, updateChartType: b2 }), (0, t.jsx)(ej.m, {})] }) }, { key: "colorScheme", inline: (0, t.jsx)(r$, { currentColorScheme: A2, updateColorScheme: k2, hasCustomColors: R2, customColors: _2 }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(e$, { currentAlign: c2 ?? void 0, onAlignChange: O2 }), (0, t.jsx)(ej.m, {})] }) }];
    d2 && a2 && M2.push({ key: "sync", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(rZ, { googleSheetsSource: d2, existingConfig: a2, onSyncComplete: E2 }), (0, t.jsx)(ej.m, {})] }) }), M2.push({ key: "editData", inline: (0, t.jsx)(u.B, { leftIcon: (0, t.jsx)(m.f, { icon: r.j1 }), testId: "graphy-chart-open-editor", onClick: j2, closesToolbarRow: true, children: (0, t.jsx)(B.O, { id: "44wbJb" }) }) });
    let { bar: P2, folded: L2 } = e2(M2);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(f.f, { spacing: 2, children: [P2, (0, t.jsx)(eP, { selection: n10, showComment: true, showDuplicate: false, tools: L2 })] }), (0, t.jsx)(rW.f, { isOpen: p2, onClose: S2, onChange: C2, initialConfig: g2, googleSheetsSource: d2, onGoogleSheetsSourceChange: w2 }, p2 ? "open" : "closed")] });
  }], 238410);
  var rQ = e.i(575084), rJ = e.i(974026), r0 = e.i(730943);
  let r1 = ({ rect: e10 }) => e10 ? (0, r0.createPortal)((0, t.jsx)(d.f, { position: "fixed", style: { left: e10.left, top: e10.top, width: e10.width, height: e10.height }, border: "2px dashed", borderColor: "blue.400", bg: "blue.100", opacity: 0.6, borderRadius: "md", pointerEvents: "none", zIndex: "overlay" }), document.body) : null;
  var r2 = e.i(427001);
  let r4 = (e10) => (0, t.jsxs)(r2.f, { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", ...e10, children: [(0, t.jsx)("rect", { x: "2.75", y: "5.75", width: "8.5", height: "12.5", rx: "1.5" }), (0, t.jsx)("path", { d: "M7 8.25V15.75", strokeDasharray: "1.5 1.5" }), (0, t.jsx)("rect", { x: "12.75", y: "5.75", width: "8.5", height: "12.5", rx: "1.5" })] }), r5 = (e10) => (0, t.jsxs)(r2.f, { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", ...e10, children: [(0, t.jsx)("rect", { x: "5.75", y: "2.75", width: "12.5", height: "8.5", rx: "1.5" }), (0, t.jsx)("path", { d: "M8.25 7H15.75", strokeDasharray: "1.5 1.5" }), (0, t.jsx)("rect", { x: "5.75", y: "12.75", width: "12.5", height: "8.5", rx: "1.5" })] });
  var r3 = e.i(211298), r6 = e.i(732960), r8 = e.i(608287), r7 = e.i(271765), r9 = e.i(280484), ie = e.i(972321);
  let it = { source: null };
  e.s(["f", 0, ({ selection: e10 }) => {
    let { node: i10 } = e10, c2 = i10.attrs.options?.cellStyle || "none", d2 = eR(), f2 = i10.attrs.options?.horizontalAlign, h2 = i10.attrs.options?.verticalAlign, g2 = i10.attrs.options?.textColor ?? null, v2 = i10.attrs.options?.border ?? null, x2 = (0, Q.g)(ek.UK), b2 = (0, et.f)((e11) => (0, y.T)(e11.doc)), k2 = (0, et.f)((t10) => (0, nG.h)(t10.doc, e10.from)), j2 = i10.attrs.options?.color ?? void 0, S2 = (0, nW.f)(i10.attrs.options, x2), C2 = i10.attrs.backgroundColor ?? S2, [w2, E2] = (0, l.useState)(it), [O2, T2] = (0, l.useState)(null);
    (0, o.f)((t10) => {
      var n10, r10;
      let o2, s2, a2, l2 = t10.view.nodeDOM(e10.from), u2 = (0, nq.K)(l2);
      if (!u2) {
        E2(it), T2(null);
        return;
      }
      T2(i10.attrs.options?.border ? null : (0, nq.r)(u2));
      let d3 = getComputedStyle(u2), f3 = d3.getPropertyValue("--cell-default-bg").trim(), p2 = (n10 = d3.backgroundColor, (o2 = (0, ty.default)(n10)).isValid() && 1 === o2.getAlpha() ? o2.toHexString() : void 0);
      if (f3) return void E2({ color: p2, source: "template" });
      if (i10.attrs.backgroundColor || S2) return void E2(it);
      let h3 = "none" !== d3.backgroundImage, m2 = (0, ty.default)(d3.backgroundColor), g3 = m2.isValid() && m2.getAlpha() > 0, v3 = d3.getPropertyValue("--cell-color").trim() || d3.getPropertyValue("--accent-color").trim(), x3 = (0, nz.s)(c2) ? g3 && !!v3 && (r10 = d3.backgroundColor, s2 = (0, ty.default)(r10), a2 = (0, ty.default)(v3), !(s2.isValid() && a2.isValid()) || s2.toRgbString() !== a2.toRgbString()) : g3;
      h3 || ["::before", "::after"].some((e11) => {
        let t11 = getComputedStyle(u2, e11), n11 = t11.content;
        if (!n11 || "none" === n11 || "normal" === n11) return false;
        let r11 = (0, ty.default)(t11.backgroundColor);
        return "none" !== t11.backgroundImage || r11.isValid() && r11.getAlpha() > 0;
      }) || x3 ? E2({ color: p2, source: "custom" }) : (0, nz.s)(c2) && g3 ? E2({ color: p2, source: "template" }) : E2(it);
    }, [e10.from, i10.attrs.backgroundColor, S2, i10.attrs.class, i10.attrs.options?.border, c2]);
    let I2 = v2 ?? O2, A2 = C2 ?? w2.color, D2 = i10.attrs.options?.fillStyle ?? (A2 || "solid" === c2 ? "solid" : "none"), _2 = e10.$from.parent, R2 = (0, r9.m)(_2), M2 = (0, r8.V)(e10.$from.doc, { kind: "cell", pos: e10.from, end: e10.from + i10.nodeSize }), P2 = M2?.kind === "grid" ? M2 : null, L2 = (0, s.f)((e11) => {
      P2 && (0, r6.J)(e11.view, P2);
    }), U2 = i10.attrs.options, N2 = !nz.y.includes(c2) || !!U2?.cellDecor && "none" !== U2.cellDecor || !!U2?.marker || !!_2.attrs.options?.marker, z2 = (0, s.f)((t10, n10, r10) => {
      let o2 = (0, nV.$)(i10, { options: n10 }) ?? n10, s2 = t10.chain().updateAttributesAtPos(e10.from, { options: { ...i10.attrs.options, ...o2 } });
      r10?.realignFillSpacers && (s2 = s2.realignFillSpacers(e10.from)), (s2 = r10?.refocusEditor === false ? s2.setNodeSelection(e10.from) : s2.selectNodeAtPos(e10.from).focus()).run();
    }), G2 = (0, l.useCallback)((e11) => {
      z2({ horizontalAlign: e11 });
    }, [z2]), X2 = (0, l.useCallback)((e11) => {
      z2({ verticalAlign: e11 ?? null }, { realignFillSpacers: true });
    }, [z2]), H2 = (0, nc.b)(e10.$from.doc, e10.from), W2 = (0, s.f)((t10, n10) => {
      t10.chain().command(({ tr: t11 }) => ((0, nc.c)(t11, e10.from, n10), true)).run();
    }), q2 = (0, l.useCallback)(() => W2("inherit"), [W2]), V2 = (0, l.useCallback)((e11) => {
      z2({ textColor: e11 }, { refocusEditor: false });
    }, [z2]), $2 = (0, s.f)((t10, n10) => {
      let r10 = { fillStyle: "none" === D2 ? "solid" : D2 };
      t10.chain().updateAttributesAtPos(e10.from, { backgroundColor: n10, options: { ...i10.attrs.options, ...(0, nV.$)(i10, { options: r10, backgroundColor: n10 }) ?? r10 } }).setNodeSelection(e10.from).run();
    }), Y2 = (0, s.f)((t10, n10) => {
      let r10 = { fillStyle: n10 };
      t10.chain().updateAttributesAtPos(e10.from, { ..."none" === n10 ? { backgroundColor: null } : {}, options: { ...i10.attrs.options, ...(0, nV.$)(i10, { options: r10, ..."none" === n10 ? { backgroundColor: null } : {} }) ?? r10 } }).selectNodeAtPos(e10.from).focus().run();
    }), K2 = (0, l.useCallback)((e11) => {
      z2({ borderRadius: e11 });
    }, [z2]), Z2 = (0, l.useCallback)((e11) => {
      z2({ fillOpacity: e11 });
    }, [z2]), J2 = (0, l.useCallback)((e11) => {
      z2({ border: e11 }, { refocusEditor: false });
    }, [z2]), en2 = (0, s.f)((t10) => {
      t10.chain().updateAttributesAtPos(e10.from, { backgroundColor: null, options: { ...i10.attrs.options, ...null != j2 ? { color: null } : {}, fillStyle: null, fillOpacity: null } }).selectNodeAtPos(e10.from).focus().run();
    }), er2 = (0, l.useCallback)(() => {
      z2({ border: null, borderRadius: null });
    }, [z2]), ei2 = (0, l.useCallback)((e11) => {
      z2({ border: { ...v2 ?? O2 ?? { style: "solid" }, sides: e11 } });
    }, [z2, v2, O2]), eo2 = e10.$from.parent, es2 = "grid" === eo2.type.name ? eo2.attrs.options : null, ea2 = (0, l.useMemo)(() => nS(i10.attrs.options, es2), [i10.attrs.options, es2]), [el2, ec2] = (0, l.useState)(null), eu2 = ea2 ?? el2, ed2 = eu2 ? Math.round((eu2[0] + eu2[1] + eu2[2] + eu2[3]) / 4) : 0, ef2 = null != eu2 && eu2.some((e11) => e11 !== eu2[0]), ep2 = (0, l.useRef)(null), eh2 = (0, s.f)((e11) => {
      let t10 = ep2.current;
      if (!t10) return null;
      let n10 = e11.state.doc.nodeAt(t10.pos);
      if (!n10 || "gridItem" !== n10.type.name || null != t10.id && n10.attrs.id !== t10.id) return null;
      let r10 = e11.view.nodeDOM(t10.pos);
      return { pos: t10.pos, el: (0, nq.K)(r10), frame: (0, nq.M)(r10) };
    }), em2 = (0, l.useRef)(null);
    (0, o.f)((t10) => {
      let n10 = (0, nq.K)(t10.view.nodeDOM(e10.from)), r10 = n10 ? nL(n10, (0, nP.m)(n10)) : null;
      ec2((e11) => nF(e11 && [e11], r10 && [r10]) ? e11 : r10);
      let i11 = ep2.current?.frame;
      !i11 || ea2 || em2.current || (r10 ? i11.style.setProperty("--padding-preview-size", nw(r10)) : i11.style.removeProperty("--padding-preview-size"));
    }, [e10.from, ea2]);
    let eg2 = (0, l.useCallback)((e11) => {
      e11.style.setProperty("--padding-preview-size", eu2 ? nw(eu2) : `calc(${ed2} * var(--gml-length-unit, 1em))`);
    }, [eu2, ed2]), ev2 = (0, l.useCallback)(() => {
      let e11 = em2.current;
      em2.current = null, e11 && n_(e11);
    }, []), ex2 = (0, s.f)((t10) => {
      let n10 = t10.state.doc.nodeAt(e10.from), r10 = (0, nq.M)(t10.view.nodeDOM(e10.from));
      ep2.current = n10 && "gridItem" === n10.type.name && r10 ? { pos: e10.from, id: n10.attrs.id ?? null, frame: r10, snapshot: nO(n10.attrs.options) } : null, ep2.current && (r10.setAttribute("data-padding-preview", ""), eg2(r10));
    }), ey2 = (0, l.useCallback)((e11) => {
      let t10 = eh2(), n10 = t10?.el;
      if (n10) {
        if (null === e11) {
          ev2(), t10.frame && eg2(t10.frame);
          return;
        }
        t10?.frame?.style.setProperty("--padding-preview-size", `calc(${e11} * var(--gml-length-unit, 1em))`), em2.current && em2.current.el !== n10 && (em2.current = null), em2.current ??= nD(n10), nR(n10, [e11, e11, e11, e11]);
      }
    }, [eh2, ev2, eg2]), eb2 = (0, l.useCallback)(() => {
      ep2.current?.frame.removeAttribute("data-padding-preview"), ep2.current?.frame.style.removeProperty("--padding-preview-size"), ev2();
    }, [ev2]), eS2 = (0, s.f)((e11, t10, { refocus: n10 = true } = {}) => {
      let r10 = eh2();
      if (!r10) return false;
      ev2(), r10.frame?.style.setProperty("--padding-preview-size", `calc(${t10} * var(--gml-length-unit, 1em))`);
      let i11 = e11.chain().updateNestedAttributesAtPos(r10.pos, { options: { padding: t10, paddingTop: null, paddingRight: null, paddingBottom: null, paddingLeft: null } });
      return n10 && i11.selectNodeAtPos(r10.pos).focus(), i11.run(), true;
    }), eC2 = (0, s.f)((e11) => {
      let t10, n10, r10 = ep2.current, i11 = eh2();
      if (!r10 || !i11) return;
      let o2 = e11.state.doc.nodeAt(i11.pos);
      if (!o2 || (t10 = nO(o2.attrs.options), n10 = r10.snapshot, nb.every((e12) => t10[e12] === n10[e12]))) return;
      ev2(), e11.chain().updateNestedAttributesAtPos(i11.pos, { options: r10.snapshot }).selectNodeAtPos(i11.pos).focus().run();
      let s2 = nS(r10.snapshot, es2);
      s2 ? r10.frame.style.setProperty("--padding-preview-size", nw(s2)) : r10.frame.style.removeProperty("--padding-preview-size");
    }), ew2 = false, eE2 = false, eO2 = null, eT2 = 0, eI2 = false;
    i10.forEach((t10, n10) => {
      "image" === t10.type.name && ("fill" === (0, rJ.f)(t10.attrs) && (eI2 = true), !ew2 && t10.attrs.background && (ew2 = true, eO2 = t10, eT2 = e10.from + 1 + n10, eE2 = !!(t10.attrs.src || t10.attrs.tempUrl) && !t10.attrs.showPlaceholder));
    });
    let eA2 = eO2 ? { node: eO2, pos: eT2 } : null, eD2 = (0, et.f)((e11) => null !== eA2 && !!eE2 && (0, ie.Z)(e11, eA2.pos)), e_2 = (0, rw.Y)(), eM2 = (0, s.f)((t10) => {
      let n10 = t10.state.doc.nodeAt(e10.from);
      if (n10?.type.name !== "gridItem") return;
      let r10 = null;
      n10.forEach((t11, n11) => {
        null === r10 && "image" === t11.type.name && t11.attrs.background && (r10 = e10.from + 1 + n11);
      }), null === r10 ? (r10 = (0, r3.E)(e10.from, n10), t10.chain().insertContentAt(r10, { type: "image", attrs: { background: true } }).selectNodeAtPos(r10).focus().run()) : t10.chain().selectNodeAtPos(r10).focus().run(), e_2({ isOpen: true });
    }), eL2 = (0, s.f)((t10) => {
      let n10 = t10.state.doc.nodeAt(e10.from);
      if (n10?.type.name !== "gridItem") return;
      let r10 = null;
      n10.forEach((t11, n11) => {
        if (null === r10 && "image" === t11.type.name && t11.attrs.background) {
          let i11 = e10.from + 1 + n11;
          r10 = { from: i11, to: i11 + t11.nodeSize };
        }
      }), r10 && t10.chain().deleteRange(r10).selectNodeAtPos(e10.from).focus().run();
    }), eF2 = (0, s.f)((t10) => {
      let n10 = t10.state.doc.nodeAt(e10.from);
      if (n10?.type.name !== "gridItem") return false;
      let r10 = null;
      return n10.forEach((t11, n11) => {
        null === r10 && "image" === t11.type.name && t11.attrs.background && (r10 = e10.from + 1 + n11);
      }), null !== r10 && (0, ie.q)(t10.view, r10, "backgroundMenu", t10.gammaDocId, t10);
    }), eU2 = (0, s.f)((t10, n10) => {
      let r10 = t10.state.doc.nodeAt(e10.from);
      r10?.type.name === "gridItem" && t10.commands.updateAttributesAtPos(e10.from, { options: { ...r10.attrs.options, backgroundOverlay: n10 ?? void 0 } });
    }), eB2 = (0, s.f)((t10) => {
      t10.commands.duplicateGridItemWithRedistribution(e10.from);
    }), ez2 = (0, s.f)((e11) => {
      e11.chain().handleDeleteOnGridItem(false, true, true).run();
    }), eG2 = (0, s.f)((t10, n10) => {
      let r10 = "left" === n10 || "above" === n10 ? "before" : "after";
      "horizontal" === R2 == ("left" === n10 || "right" === n10) ? t10.commands.addGridItemWithRedistribution(e10.from, r10, true) : t10.commands.addCrossGroupAtCell(e10.from, r10);
    }), eX2 = (0, l.useCallback)(() => eG2("left"), [eG2]), eH2 = (0, l.useCallback)(() => eG2("right"), [eG2]), eW2 = (0, l.useCallback)(() => eG2("above"), [eG2]), eq2 = (0, l.useCallback)(() => eG2("below"), [eG2]), eV2 = (0, s.f)((t10) => {
      t10.commands.splitGridItem(e10.from, "right");
    }), eK2 = (0, s.f)((t10) => {
      t10.commands.splitGridItem(e10.from, "below");
    }), { previewRect: eZ2, showPreview: eQ2, hidePreview: eJ2 } = ((e11) => {
      let [t10, n10] = (0, l.useState)(null), r10 = (0, s.f)((t11, r11) => {
        let i12 = t11.view.nodeDOM(e11), o2 = (0, nq.M)(i12);
        if (!o2) return;
        let s2 = o2.getBoundingClientRect(), a2 = o2.closest(".gml-grid__content")?.getBoundingClientRect() ?? s2;
        n10(((e12, t12, n11) => {
          switch (e12) {
            case "add-left":
              return { left: t12.left - 20, top: t12.top, width: 40, height: t12.height };
            case "add-right":
              return { left: t12.right - 20, top: t12.top, width: 40, height: t12.height };
            case "add-above":
              return { left: n11.left, top: t12.top - 20, width: n11.width, height: 40 };
            case "add-below":
              return { left: n11.left, top: t12.bottom - 20, width: n11.width, height: 40 };
            case "split-right":
              return { left: t12.left + t12.width / 2, top: t12.top, width: t12.width / 2, height: t12.height };
            case "split-below":
              return { left: t12.left, top: t12.top + t12.height / 2, width: t12.width, height: t12.height / 2 };
          }
        })(r11, s2, a2));
      }), i11 = (0, l.useCallback)(() => n10(null), []);
      return (0, l.useEffect)(() => n10(null), [e11]), { previewRect: t10, showPreview: r10, hidePreview: i11 };
    })(e10.from), e02 = (0, l.useRef)(false), e42 = (0, l.useCallback)(() => {
      e02.current = true;
    }, []), e52 = (0, l.useCallback)(() => {
      e02.current = false, eJ2();
    }, [eJ2]), e32 = (0, l.useCallback)((e11) => ({ onMouseEnter: () => {
      e02.current && eQ2(e11);
    }, onMouseLeave: eJ2 }), [eQ2, eJ2]), e62 = [{ id: "add-grid-cell-left-button", label: a.X._({ id: "FPPYe7" }), rotation: 270, onClick: eX2, ...e32("add-left") }, { id: "add-grid-cell-right-button", label: a.X._({ id: "Cx6q9z" }), rotation: 90, onClick: eH2, ...e32("add-right") }, { id: "add-grid-cell-above-button", label: a.X._({ id: "YN9u_4" }), onClick: eW2, ...e32("add-above") }, { id: "add-grid-cell-below-button", label: a.X._({ id: "cuIdse" }), rotation: 180, onClick: eq2, ...e32("add-below") }], e82 = !N2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(nK.f, {}), "vertical" === R2 ? (0, t.jsx)(tq.f, { icon: (0, t.jsx)(r4, { boxSize: "1.25em" }), onClick: eV2, "data-testid": "split-grid-cell-right-button", ...e32("split-right"), children: a.X._({ id: "a3s5Xc" }) }) : (0, t.jsx)(tq.f, { icon: (0, t.jsx)(r5, { boxSize: "1.25em" }), onClick: eK2, "data-testid": "split-grid-cell-below-button", ...e32("split-below"), children: a.X._({ id: "YT9w2P" }) })] }), e72 = (0, t.jsx)(n9, { testIdPrefix: "cell", padding: { currentGap: ed2, mixed: ef2, updateGap: eS2, previewGap: ey2, beginPreviewGap: ex2, endPreviewGap: eb2, unit: "pt", max: 40, step: 2, ariaLabel: a.X._({ id: "fdjq4c" }), icon: (0, t.jsx)(t2, {}), testIdPrefix: "cell-padding", onReset: eC2 } }), e92 = I2 && "none" !== I2.style ? Array.isArray(I2.sides) ? "all" : I2.sides ?? "all" : void 0, te2 = (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(td.i, { testIdPrefix: "grid-cell", children: (e11) => (0, t.jsx)(td.K, { hasImage: eE2, hasPlaceholder: ew2 && !eE2, onAddOrEdit: () => {
      e11(), eM2();
    }, onRemove: eL2, extraActions: eD2 && (0, t.jsx)(eN.f, { label: (0, t.jsx)(B.O, { id: "6ovSek" }), placement: "top", children: (0, t.jsx)(p.f, { "aria-label": a.X._({ id: "Jn5DbR" }), size: "sm", variant: "link", "data-testid": "grid-cell-background-image-detach", onClick: () => {
      eF2() && e11();
    }, icon: (0, t.jsx)(m.f, { fixedWidth: true, icon: F.j4 }) }) }), backgroundOverlay: i10.attrs.options?.backgroundOverlay, onOverlayChange: eU2, testIdPrefix: "grid-cell" }) }), eA2 && eE2 && (0, t.jsx)(tu, { node: eA2.node, pos: eA2.pos })] }), { bar: tt2, folded: tn2 } = e2([...P2 ? [{ key: "selectGrid", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(u.B, { onClick: L2, closesToolbarRow: true, label: a.X._({ id: "HcGvxr" }), children: (0, t.jsx)(m.f, { icon: r.p$, flip: "horizontal" }) }), (0, t.jsx)(ej.m, {})] }) }] : [], { key: "fill", inline: (0, t.jsx)(tL, { fillStyle: D2, color: A2, customModeColor: C2 ?? null, fillOpacity: i10.attrs.options?.fillOpacity, onChangeFillStyle: Y2, onChangeColor: $2, onChangeFillOpacity: Z2, onReset: en2 }) }, { key: "border", inline: (0, t.jsx)(tN, { border: I2, borderRadius: i10.attrs.options?.borderRadius, defaultBorderRadius: nH(i10.attrs.options, x2, b2), showBorderRadius: !k2, onChangeBorder: J2, onChangeBorderRadius: K2, onReset: er2 }) }, ...e92 ? [{ key: "borderPlacement", inline: (0, t.jsx)(tz, { sides: e92, onChangeSides: ei2 }) }] : [], ...eI2 ? [] : [{ key: "backgroundImage", inline: te2 }], { key: "textColor", inline: (0, t.jsx)(e1.f, { color: g2, onColorChange: V2, analyticsSource: "Grid cell text color", icon: rQ.Xo, tooltipLabel: a.X._({ id: "MapzEo" }) }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: f2, onAlignChange: G2 }), (0, t.jsx)(eY, { currentAlign: h2, onAlignChange: X2 })] }) }, { key: "marker", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(nh, { marker: H2, setMarkerType: W2, onReset: (0, r7.F)(i10) ? q2 : void 0, testIdPrefix: "cell-marker" })] }) }, { key: "spacing", inline: e72 }, { key: "structure", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(nQ, { testId: "grid-cell-structure-menu", onOpen: e42, onClose: e52, actions: e62, children: e82 })] }) }, ...d2 ? [] : [{ key: "duplicate", inline: (0, t.jsx)(ee.f, { selection: e10, handleDuplicate: eB2 }) }]]);
    return (0, t.jsxs)(n.f, { spacing: 2, size: "sm", flex: "row", alignItems: "center", children: [tt2, (0, t.jsx)(r1, { rect: eZ2 }), (0, t.jsx)(eP, { selection: e10, handleDelete: ez2, showComment: true, showDuplicate: false, tools: tn2 })] });
  }], 998317);
  var ir = e.i(152325);
  e.s(["f", 0, ({ selection: e10 }) => {
    let i10 = (0, s.f)((t10) => {
      let n10 = e10.node.attrs.id;
      n10 && (0, ir.A)(t10, n10);
    }), { bar: o2, folded: a2 } = e2([{ key: "edit", inline: (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "ePK91l" }), icon: r.Vq, onClick: i10, closesToolbarRow: true, testId: "html-block-edit" }) }]);
    return (0, t.jsxs)(n.f, { spacing: 0, size: "sm", alignItems: "center", children: [o2, (0, t.jsx)(eP, { selection: e10, showComment: true, showDuplicate: false, tools: a2 })] });
  }], 456772);
  var ii = e.i(829853), io = e.i(50044), is = e.i(255664);
  e.i(817502);
  var ia = e.i(202545), il = e.i(889053), ic = e.i(415258), iu = e.i(210956), id = e.i(204319), ip = e.i(267971), ih = e.i(391736);
  e.i(297036);
  var im = e.i(534316), ig = e.i(160396), iv = e.i(550963), ix = e.i(316353);
  let iy = ({ id: e10 }) => {
    let [n10, r10] = (0, l.useState)(""), [i10, o2] = (0, l.useState)("");
    (0, l.useEffect)(() => {
      let t10 = ix.f.on("cropWindowChange", (t11) => {
        t11.id === e10 && (r10(String(Math.round(t11.width))), o2(String(Math.round(t11.height))));
      });
      return ix.f.emit("requestCropWindow", { id: e10 }), t10;
    }, [e10]);
    let s2 = (t10, n11) => {
      let r11 = parseFloat(n11);
      !Number.isFinite(r11) || r11 <= 0 ? ix.f.emit("requestCropWindow", { id: e10 }) : ix.f.emit("setCropWindowSize", { id: e10, [t10]: r11 });
    }, c2 = (e11, t10, n11) => ({ value: t10, size: "sm", width: "3.5rem", textAlign: "center", inputMode: "decimal", onChange: (e12) => n11(e12.target.value), onBlur: (t11) => s2(e11, t11.target.value), onKeyDown: (t11) => {
      "Enter" === t11.key && s2(e11, t11.target.value), t11.stopPropagation();
    }, onMouseDown: (e12) => e12.stopPropagation() });
    return (0, t.jsxs)(f.f, { spacing: 1, px: 2, "data-in-editor-focus": true, "data-testid": "crop-size", children: [(0, t.jsx)(P.f, { fontSize: "sm", color: "gray.500", children: a.X._({ id: "QnXXNN" }) }), (0, t.jsx)(O.f, { "aria-label": a.X._({ id: "sEq-OI" }), "data-in-editor-focus": true, "data-testid": "crop-size-width", ...c2("width", n10, r10) }), (0, t.jsx)(P.f, { fontSize: "sm", color: "gray.500", children: a.X._({ id: "6fM7rn" }) }), (0, t.jsx)(O.f, { "aria-label": a.X._({ id: "iAZZv5" }), "data-in-editor-focus": true, "data-testid": "crop-size-height", ...c2("height", i10, o2) })] });
  };
  e.s(["f", 0, iy], 978207);
  let ib = () => ({ inset: { title: a.X._({ id: "Jn5DbR" }) }, circle: { title: a.X._({ id: "7xMmki" }) } }), ik = ({ clipType: e10, onChange: n10 }) => e10 ? (0, t.jsxs)(eH.x, { children: [(0, t.jsx)(eH.R, { size: "sm", borderRadius: "full", minWidth: "105px", rightIcon: (0, t.jsx)(eC.f, {}), variant: "toolbar", ps: 2, onMouseDown: b.E, children: ib()[e10].title }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, children: Object.entries(ib()).map(([i10, { title: o2 }]) => (0, t.jsx)(eH.z, { value: i10, fontSize: "sm", fontWeight: 600, icon: (0, t.jsx)(d.f, { visibility: i10 === e10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld }) }), onMouseDown: b.E, onClick: () => {
    n10(i10);
  }, children: (0, t.jsx)(P.f, { children: o2 }) }, i10)) })] }) : null, ij = { none: r.Rd, expand: r.CG, newTab: r.MR }, iS = ({ currentClickBehavior: e10, onChange: n10, enableNoClickBehavior: i10, canAddLink: o2 }) => {
    let s2, l2 = (s2 = !!o2, { none: { label: a.X._({ id: "gIjBW2" }) }, expand: { label: a.X._({ id: "1A3EXy" }) }, newTab: { label: s2 ? a.X._({ id: "YdDilE" }) : a.X._({ id: "XGRJzS" }) } });
    return (0, t.jsxs)(eH.x, { isLazy: true, children: [(0, t.jsx)(eN.f, { placement: "top", label: (0, t.jsx)(B.O, { id: "PWv7TI" }), shouldWrapChildren: true, children: (0, t.jsx)(eH.R, { as: C.f, variant: "toolbar", size: "sm", "aria-label": a.X._({ id: "PWv7TI" }), "data-testid": "click-behavior-dropdown", leftIcon: (0, t.jsx)(m.f, { fixedWidth: true, icon: r.Ra }), rightIcon: (0, t.jsx)(eC.f, {}), onMouseDown: b.E }) }), (0, t.jsx)(eH.i, { "data-in-editor-focus": true, children: Object.keys(l2).map((o3) => "none" !== o3 || i10 ? (0, t.jsx)(eH.z, { "data-testid": `click-behavior-option-${o3}`, icon: (0, t.jsx)(d.f, { visibility: o3 === e10 ? "visible" : "hidden", children: (0, t.jsx)(m.f, { icon: r.Ld }) }), onMouseDown: b.E, onClick: () => n10(o3), children: (0, t.jsxs)(f.f, { spacing: 2, children: [(0, t.jsx)(m.f, { icon: ij[o3], fixedWidth: true }), (0, t.jsx)(P.f, { children: l2[o3].label })] }) }, o3) : null) })] });
  };
  e.s(["f", 0, ({ editor: e10, selection: i10 }) => {
    let o2 = i10.node.attrs, { resize: c2, id: d2, href: p2, clickBehavior: h2, src: m2, tempUrl: g2, source: v2, fill: x2, background: b2 } = o2, k2 = (0, iv.d)(v2), { isInOfflineMode: j2 } = (0, z.f)(), S2 = (0, ii.f)(), C2 = (0, rb.f)(), w2 = S2.enabled && !!m2 && (0, io.f)(o2), { enterZoom: E2 } = (0, im.q)(d2), O2 = (0, s.f)((e11, t10) => {
      let n10 = i10.from;
      S2.submit({ editor: e11, pos: n10, kind: t10 }).catch((e12) => {
        C2({ title: e12 instanceof Error && e12.message ? e12.message : a.X._({ id: "chK4KZ" }), status: "error", duration: 5e3, isClosable: true });
      });
    }), T2 = (0, rw.Y)(), { setMediaDrawerSourceKeyAction: I2 } = (0, ip.x)(), A2 = (0, s.f)((e11, t10) => {
      e11.view.focus(), k2 && I2((0, rC.y)(), true), T2({ isOpen: true, shouldResetSourceKey: !k2 }), t10.stopPropagation();
    }), D2 = (0, s.f)((e11) => {
      let t10 = i10.node.toJSON();
      t10.attrs = { ...t10.attrs, id: (0, ih.v)() }, e11.chain().insertContentAt(i10.from + i10.node.nodeSize, t10).selectInsertedNode().run();
    }), _2 = (0, et.f)((e11) => (0, y.T)(e11.doc)), R2 = _2 && k2 ? (0, il.f)(h2, true) : (0, rC.Z)(h2), M2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes(ia.f.name, { clickBehavior: t10 });
    }), P2 = (0, ta.A)(i10.$from), L2 = (0, ta.L)(o2, i10.$from), F2 = (0, s.f)((e11, t10) => {
      let n10 = (0, ta.Z)({ attrs: o2, action: t10, canExpand: L2, measure: () => {
        let t11 = e11.view.nodeDOM(i10.from), n11 = (0, ic.m)(t11 instanceof HTMLElement ? t11 : null);
        return n11 ? (0, ic.r)(n11) : null;
      } });
      n10 && e11.commands.updateAttributes(ia.f.name, n10);
    }), U2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes(ia.f.name, (0, ta.Q)(o2, t10));
    }), N2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes(ia.f.name, { href: t10 });
    }), G2 = (0, s.f)((e11, t10) => {
      e11.commands.updateAttributes(ia.f.name, { iconColor: t10 });
    }), { setCropClipType: X2, confirmCrop: H2, cancelCrop: W2, startCrop: q2, resetCrop: V2 } = (0, iu.f)(), $2 = (0, Q.g)(rU.u), Y2 = (0, l.useCallback)(() => {
      (0, eb.f)(i10);
    }, [i10]), K2 = (0, Q.g)(ek.Uf), Z2 = (0, Q.g)((0, rU.W)(d2)), en2 = !!(c2?.clipPath && c2?.clipType), er2 = (0, is.j)(e10), ei2 = (0, rS.l)(i10.$from), eo2 = (0, ig.P)(m2 || g2 || void 0) || (0, ig.J)({ src: m2, source: v2 }), es2 = !ei2 && !er2 && !eo2, ea2 = (0, id.n)({ fill: x2, background: b2 }), el2 = !!b2, ec2 = es2 && !ea2, eu2 = !el2 && (!ea2 || _2), ed2 = ((0, iv.d)(v2) || (0, rC.v)(o2)) && _2, eh2 = _2 && !k2 && !eo2, em2 = (0, ta.g)(o2, P2), eg2 = (0, rJ.f)(o2), ev2 = (0, ta.W)(o2), ex2 = eh2 && es2 && "background" !== (0, rJ.f)(o2), eS2 = eh2 && !ei2 && (em2 || "fixed" === eg2) && "cover" === (0, ts.f)(o2) && !!(m2 || g2), eC2 = _2 && "fill" === eg2, ew2 = es2 && !(_2 && (0, rC.z)(o2)) && (!ea2 || eC2), eE2 = (0, eJ.q)(e10.state) || void 0, eO2 = (0, s.f)((e11, t10) => {
      t10 && t10 !== (0, eJ.q)(e11.state) && e11.chain().toggleHorizontalAlign(t10).run();
    }), eT2 = (0, s.f)((e11) => {
      e11.chain().selectParentNode().run();
    }), eI2 = [{ key: "tools", inline: (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [(0, t.jsxs)(tQ, { editor: e10, icon: r.t$, label: a.X._({ id: "hG89Ed" }), testId: "image-tools-menu", children: [ew2 && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "qKx-US" }), icon: r.n3, onClick: () => {
      d2 && q2({ id: d2, clipType: _2 ? "inset" : c2?.clipType });
    }, testId: "image-crop", closesToolbarRow: true }), ei2 && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "-v0hYZ" }), icon: r.PO, onClick: eT2, testId: "image-edit-gallery", closesToolbarRow: true }), (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "ePK91l" }), icon: r.Vq, onClick: A2, testId: "image-edit", closesToolbarRow: true }), w2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "OcutTC" }), icon: rQ.zz, disabled: j2, onClick: () => O2("upscale"), testId: "image-upscale", closesToolbarRow: true }), !el2 && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "ylbfBl" }), icon: rQ.zz, disabled: j2, onClick: () => O2("remove-background"), testId: "image-remove-background", closesToolbarRow: true })] }), eu2 && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "ACjxWW" }), icon: r.Wh, onClick: E2, testId: "image-zoom", closesToolbarRow: true })] }), ex2 && (0, t.jsx)(tc, { kind: "size", value: ev2, options: L2 ? ["auto", "expand", "custom"] : ["auto", "custom"], onChange: F2 }), eh2 && es2 && (em2 || "fixed" === eg2) && (0, t.jsx)(tc, { kind: "fit", value: "contain" === (0, ts.f)(o2) ? "fit" : "fill", options: ["fill", "fit"], onChange: U2 }), ed2 && (0, t.jsx)(e1.f, { color: o2.iconColor ?? null, onColorChange: G2, analyticsSource: "IconColor", tokenContext: "fill", tooltipLabel: (0, t.jsx)(B.O, { id: "lJFpbw" }), tooltipAriaLabel: a.X._({ id: "lJFpbw" }), buttonProps: { "aria-label": a.X._({ id: "lJFpbw" }) }, menuListProps: { "data-testid": "icon-recolor-menu" } }), eS2 && (0, t.jsx)(e5.f, { node: i10.node, pos: i10.from })] }) }];
    ec2 && eI2.push({ key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(e$, { currentAlign: eE2, onAlignChange: eO2 })] }) }), eu2 && eI2.push({ key: "click", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(iS, { currentClickBehavior: R2, onChange: M2, enableNoClickBehavior: true, canAddLink: true }), "newTab" === R2 && (0, t.jsx)(eX.f, { editor: e10, href: p2 || "", updateHref: N2, clearHref: () => {
      N2("");
    } })] }) });
    let { bar: eD2, folded: e_2 } = e2(eI2), eR2 = (0, s.f)((e11) => {
      (0, id.b)(e11);
    }), eM2 = (0, id.v)(i10.node), eP2 = ey(i10), eL2 = ef(eP2), eF2 = !e_2 && ea2 && !eL2 && !eM2;
    return (0, t.jsxs)(f.f, { spacing: 0, alignItems: "center", children: [!Z2 && (0, t.jsxs)(t.Fragment, { children: [eD2, (0, t.jsx)(ej.m, {}), (0, t.jsxs)(n.f, { spacing: 1, size: "sm", alignItems: "center", children: [eF2 ? (0, t.jsx)(J.f, {}) : (0, t.jsxs)(eA, { tools: e_2, children: [(0, t.jsx)(ep, { target: eP2, menuItem: true }), !ea2 && (0, t.jsx)(ee.f, { menuItem: true, selection: i10, handleDuplicate: D2 }), eM2 && (0, t.jsx)(u.B, { menuItem: true, label: (0, t.jsx)(B.O, { id: "5eaf8Z" }), icon: r.Xe, onClick: eR2, testId: "image-reset-formatting" }), (0, t.jsx)(J.f, { menuItem: true })] }), !er2 && !K2 && (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "oFsfkI" }), icon: r.fL, onClick: Y2, disabled: j2, testId: "image-add-comment" })] })] }), es2 && Z2 && (0, t.jsxs)(f.f, { spacing: 0, alignItems: "center", children: [!_2 && (0, t.jsx)(ik, { clipType: $2, onChange: (e11) => {
      X2({ clipType: e11 });
    } }), _2 && d2 && (0, t.jsx)(iy, { id: d2 }), (0, t.jsx)(rP, { isResetDisabled: !en2, onReset: () => {
      d2 && V2({ id: d2 });
    }, onCancel: () => {
      d2 && W2({ id: d2 });
    }, onSave: () => {
      d2 && H2({ id: d2 });
    }, testIdPrefix: "image" })] })] });
  }], 496538);
  var iC = e.i(241297), iw = e.i(133075), iE = e.i(648713), iO = e.i(144294);
  e.s(["f", 0, ({ editor: e10, selection: i10 }) => {
    let { color: o2, textColor: l2, variant: c2, icon: d2, uppercase: p2 } = e10.getAttributes("label"), h2 = p2 ?? true, m2 = (0, Q.g)(ek.VA), g2 = (0, iw.K)(), v2 = d2?.src || d2?.tempUrl, x2 = (0, iE.V)(i10), y2 = x2?.selectedGroup ?? null, k2 = x2?.parentLabel ?? null, j2 = x2?.labelGroup ?? null, S2 = x2?.reselectPos ?? void 0, C2 = j2?.node.attrs.horizontalAlign, w2 = j2?.node.attrs.size ?? "md", E2 = null != j2 && j2.node.childCount < iw.M, O2 = (e11, t10) => {
      if (!t10) return;
      let n10 = { ...(0, iO.f)().label, attrs: (0, iE.L)(t10.inheritFrom.attrs) };
      e11.chain().insertContentAt(t10.pos, n10).selectInsertedNode().run();
    }, T2 = (0, s.f)((e11) => O2(e11, x2?.insertBefore ?? null)), I2 = (0, s.f)((e11) => O2(e11, x2?.insertAfter ?? null)), A2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("label", t10).selectNodeAtPos(S2).run();
    }), D2 = (0, s.f)((e11, t10) => {
      e11.chain().updateAttributes("label", t10).setNodeSelection(S2).run();
    }), _2 = (0, s.f)((e11, t10) => {
      j2 && j2.node.attrs.size !== t10 && e11.chain().command(({ tr: e12 }) => (e12.setNodeAttribute(j2.pos, "size", t10), true)).selectNodeAtPos(S2).run();
    }), R2 = (0, s.f)((e11, t10) => {
      j2 && j2.node.attrs.horizontalAlign !== (t10 ?? null) && e11.chain().command(({ tr: e12 }) => (e12.setNodeAttribute(j2.pos, "horizontalAlign", t10 ?? null), true)).selectNodeAtPos(S2).run();
    }), { setMediaDrawerSourceKeyAction: M2 } = (0, ip.x)(), P2 = (0, s.f)((e11) => {
      k2 && (e11.commands.selectNodeAtPos(S2), M2((0, rC.y)(), true), setTimeout(() => {
        (0, rw.X)(false);
      }, 30));
    }), L2 = (0, s.f)((e11) => y2 ? e11.commands.deleteSelectionAndSelectNear() : e11.commands.handleLabelDelete(false)), F2 = (0, s.f)((e11) => {
      let { selection: t10 } = e11.state, n10 = e11.state.doc.resolve(t10.from), r10 = t10 instanceof Z.C ? t10.node : n10.node(), i11 = (0, eZ.Z)(n10);
      eK.T.emit(eK.X.CREATE_COMMENT_FROM_SELECTION, { selectionPos: t10.from, parentPos: i11 && !(0, eg.U)(i11.node) ? i11.pos : t10.from, text: (0, e0.f)(r10) });
    }), U2 = [{ key: "sm", abbr: "S", label: (0, t.jsx)(B.O, { id: "4Revpc" }) }, { key: "md", abbr: "M", label: (0, t.jsx)(B.O, { id: "agPptk" }) }, { key: "lg", abbr: "L", label: (0, t.jsx)(B.O, { id: "k7rCa_" }) }], N2 = [{ key: "variants", inline: (0, t.jsx)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: g2.map(({ name: e11, icon: n10, key: r10 }) => (0, t.jsx)(u.B, { label: e11, icon: n10, onClick: () => {
      A2({ variant: r10 });
    }, isActive: c2 === r10, my: 0 }, e11)) }) }];
    m2 && N2.push({ key: "size", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsx)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: U2.map(({ key: e11, label: n10, abbr: r10 }) => (0, t.jsx)(u.B, { label: n10, onClick: () => {
      _2(e11);
    }, isActive: w2 === e11, my: 0, children: r10 }, e11)) })] }) }), N2.push({ key: "colorAlign", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsxs)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: [(0, t.jsx)(e1.f, { color: o2 || void 0, onColorChange: (e11) => {
      D2({ color: e11 });
    }, analyticsSource: "Label" }), (0, t.jsx)(e1.f, { color: l2 || void 0, onColorChange: (e11) => {
      D2({ textColor: e11 });
    }, analyticsSource: "Label text color", icon: rQ.Xo, tooltipLabel: a.X._({ id: "MapzEo" }) }), (0, t.jsx)(iC.G, { currentAlign: C2 ?? void 0, onAlignChange: R2 })] })] }) }, { key: "icon", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsxs)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: [v2 ? (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "JE_4q_" }), icon: r.K$, onClick: P2, closesToolbarRow: true }) : (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "1SYZRR" }), icon: r.K$, onClick: P2, closesToolbarRow: true }), v2 && (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "-4mjS6" }), icon: r.tZ, color: "red.500", onClick: () => {
      A2({ icon: null });
    } }), (0, t.jsx)(u.B, { label: h2 ? (0, t.jsx)(B.O, { id: "thnUhW" }) : (0, t.jsx)(B.O, { id: "c54EGO" }), icon: r.Qu, onClick: () => {
      A2({ uppercase: !h2 });
    }, isActive: h2 })] })] }) }), E2 && N2.push({ key: "add", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(ej.m, {}), (0, t.jsxs)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: [(0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "95CA8S" }), icon: r._w, iconRotation: 270, onClick: T2 }), (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "qitlT3" }), icon: r._w, iconRotation: 90, onClick: I2 })] })] }) });
    let { bar: z2, folded: G2 } = e2(N2);
    return (0, t.jsxs)(f.f, { spacing: 2, children: [z2, (0, t.jsx)(eP, { selection: i10, handleDelete: L2, handleComment: F2, showComment: true, showDuplicate: false, tools: G2 })] });
  }], 183375);
  var iT = e.i(268813), iI = e.i(151370), iA = e.i(661834), iD = e.i(463330), i_ = e.i(303236), iR = e.i(913539), iM = e.i(308822), iP = e.i(730716), iL = e.i(709788), iF = e.i(959819), iU = e.i(878477), iN = e.i(488238);
  let iB = (e10, t10) => e10.$anchor.doc === t10.doc ? e10 : t10.selection;
  e.s(["F", 0, (e10, t10) => e10.$anchor.doc === t10.$anchor.doc && e10.eq(t10), "i", 0, iB], 791306);
  let iz = ({ selection: e10, isLinkText: n10 = false, defaultTextColor: i10 }) => {
    let o2 = (0, et.f)((e11) => (0, y.T)(e11.doc)), a2 = iV(e10, i10, n10), l2 = (0, ew.y)(), c2 = iW(), u2 = (0, s.f)((e11, t10) => {
      null !== t10 && iX(e11, n10, (e12) => e12.setTextColor(t10));
    }), d2 = (0, s.f)((e11, t10) => {
      iX(e11, n10, (e12) => e12.setTextColorToken(t10));
    }), f2 = (0, s.f)((e11) => {
      iX(e11, n10, (e12) => e12.unsetMark("textColor"));
    }), p2 = iH(n10);
    return (0, t.jsx)(tg.k, { isLazy: true, autoSelect: false, closeOnSelect: false, onClose: l2, children: ({ onClose: e11 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(eN.f, { placement: "top", label: (0, t.jsx)(B.O, { id: "76ESgh" }), children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", rightIcon: (0, t.jsx)(eC.f, {}), "data-testid": "textColor", onMouseDown: b.E, size: "sm", children: (0, t.jsx)(iL.f, { icon: r.Xo, color: a2.color || void 0 }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(tx.f, { "data-in-editor-focus": "editor", zIndex: "modalPopover", overflow: "hidden", onFocus: c2, [iF.b]: true, children: (0, t.jsx)(iP.f, { onClose: e11, children: (0, t.jsx)(tb.f, { currentColor: o2 && a2.token ? null : a2.color || null, customModeColor: "default" === a2.state || o2 && a2.token ? null : a2.color || null, onColorChange: u2, onColorSelect: () => p2(e11), currentToken: o2 ? a2.token : null, setToken: o2 ? (e12) => (0, iR.f)(e12) && d2(e12) : void 0, tokenContext: o2 ? "text" : void 0, unsetColor: f2, source: "TextColor" }) }) }) })] }) });
  }, iG = ({ selection: e10, isLinkText: n10 = false }) => {
    let i10 = iY(e10, n10), o2 = (0, ew.y)(), a2 = iW(), l2 = (0, s.f)((e11, t10) => {
      null !== t10 && iX(e11, n10, (e12) => e12.setHighlightColor(t10));
    }), c2 = (0, s.f)((e11) => {
      iX(e11, n10, (e12) => e12.unsetMark("highlight"));
    }), u2 = iH(n10);
    return (0, t.jsx)(tg.k, { isLazy: true, autoSelect: false, closeOnSelect: false, onClose: o2, children: ({ onClose: e11 }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(eN.f, { placement: "top", label: (0, t.jsx)(B.O, { id: "YtPgJl" }), children: (0, t.jsx)(tv.f, { as: C.f, variant: "toolbar", rightIcon: (0, t.jsx)(eC.f, {}), "data-testid": "highlightColor", onMouseDown: b.E, size: "sm", children: (0, t.jsx)(iL.f, { icon: r.df, color: i10.color || void 0 }) }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(tx.f, { "data-in-editor-focus": "editor", zIndex: "modalPopover", overflow: "hidden", onFocus: a2, [iF.b]: true, children: (0, t.jsx)(iP.f, { onClose: e11, children: (0, t.jsx)(tb.f, { currentColor: i10.color || "", onColorChange: l2, onColorSelect: () => u2(e11), unsetColor: c2, source: "TextHighlight" }) }) }) })] }) });
  }, iX = (e10, t10, n10) => {
    t10 && e10.state.selection.empty ? ((e11, t11) => {
      let { from: n11, to: r10 } = e11.state.selection;
      t11(e11.chain().extendMarkRange("link")).setTextSelection({ from: n11, to: r10 }).run();
    })(e10, n10) : n10(e10.chain()).run();
  }, iH = (e10) => (0, s.f)((t10, n10) => {
    t10.state.selection.empty && !e10 && (t10.commands.focus(), n10());
  }), iW = () => (0, s.f)((e10, t10) => {
    t10.target === t10.currentTarget && e10.view.focus();
  }), iq = (e10, t10, n10, r10) => {
    let { empty: i10, from: o2, to: s2, $head: a2 } = r10;
    return i10 ? n10 ? (0, tt.B)(e10.doc, o2, s2, t10) : null != t10.isInSet(e10.storedMarks || a2.marks()) : e10.doc.rangeHasMark(o2, s2, t10);
  }, iV = (e10, t10, n10) => {
    let r10 = (0, tr.f)(), [i10, s2] = (0, l.useState)({ state: null, color: null, token: null }), a2 = (0, l.useRef)(null);
    return (0, o.f)((r11) => {
      let i11 = iB(e10, r11.state), o2 = (e11) => {
        s2((t11) => t11.state === e11.state && t11.color === e11.color && t11.token === e11.token ? t11 : e11);
      };
      if (!iq(r11.state, r11.state.schema.marks.textColor, n10, i11)) {
        let e11;
        if (void 0 !== t10) e11 = t10;
        else {
          let { $from: t11 } = i11, n11 = r11.state.storedMarks || t11.marks(), o3 = null, s3 = [];
          for (let e12 = t11.depth - 1; e12 > 0; e12--) {
            let n12 = t11.node(e12);
            if ((0, eg.U)(n12)) {
              o3 = n12.attrs;
              break;
            }
            s3.push(n12.attrs);
          }
          let l3 = a2.current;
          l3 && l3.parentAttrs === t11.parent.attrs && l3.cardAttrs === o3 && l3.ancestorAttrs.length === s3.length && l3.ancestorAttrs.every((e12, t12) => e12 === s3[t12]) && iM.H.sameSet(l3.marks, n11) ? e11 = l3.color : (e11 = (0, iU.f)(r11, i11.from), a2.current = { parentAttrs: t11.parent.attrs, ancestorAttrs: s3, cardAttrs: o3, marks: n11, color: e11 });
        }
        o2({ state: "default", color: e11, token: null });
        return;
      }
      if ((0, iN.M)(r11.state, r11.state.schema.marks.textColor, i11)) return void o2({ state: "mixed", color: null, token: null });
      let l2 = (0, iN.l)(r11.state, "textColor", "hex", i11) || null, c2 = (0, iN.l)(r11.state, "textColor", "variant", i11) || null, u2 = (0, iR.f)(c2) ? c2 : null;
      o2(l2 || u2 ? { state: null, color: l2 ?? i$(r11, u2, i11.from) ?? (0, iU.f)(r11, i11.from), token: u2 } : { state: "mixed", color: null, token: null });
    }, [r10, e10, t10, n10]), i10;
  }, i$ = (e10, t10, n10) => {
    if (!t10) return null;
    let { node: r10 } = e10.view.domAtPos(n10), i10 = r10 instanceof HTMLElement ? r10 : r10.parentElement;
    if (!i10) return null;
    let o2 = getComputedStyle(i10);
    for (let [, e11] of (0, tn.R8)(t10).matchAll(/var\((--[\w-]+)/g)) {
      let t11 = o2.getPropertyValue(e11).trim();
      if (!t11) continue;
      let n11 = (0, ty.default)(t11);
      if (n11.isValid()) return (1 > n11.getAlpha() ? n11.toHex8String() : n11.toHexString()).toUpperCase();
    }
    return null;
  }, iY = (e10, t10) => {
    let n10 = (0, et.f)((n11) => iq(n11, n11.schema.marks.highlight, t10, iB(e10, n11))), r10 = (0, et.f)((t11) => (0, iN.l)(t11, "highlight", "hex", iB(e10, t11))), i10 = (0, et.f)((t11) => (0, iN.M)(t11, t11.schema.marks.highlight, iB(e10, t11)));
    return n10 ? r10 && !i10 ? { state: null, color: r10, token: null } : { state: "mixed", color: null, token: null } : { state: "default", color: null, token: null };
  };
  e.s(["g", 0, iG, "J", 0, iz], 443179), e.s(["f", 0, ({ editor: e10, selection: i10 }) => {
    let o2 = (0, Q.g)(ek.UK), c2 = e10.getAttributes("link").href || "", f2 = !e10.shouldUseLiteMenus, { isPageLink: p2, existingLink: h2 } = (0, iA.f)({ href: c2 }), m2 = !!((e10.multipageEnabled || e10.isSiteNavbarEditor) && h2?.docId), g2 = (0, ez.f)((0, iT.f)(o2));
    (0, l.useEffect)(() => (document.body.classList.add("formatting-menu-open"), () => {
      document.body.classList.remove("formatting-menu-open");
    }), []);
    let v2 = (0, s.f)((e11, t10) => {
      e11.commands.updateSurroundingLink(t10);
    }), x2 = (0, s.f)((e11) => {
      e11.commands.updateSurroundingLink("");
    }), y2 = (0, s.f)((e11) => e11.commands.removeSurroundingLink()), k2 = (0, rw.Y)(), j2 = (0, s.f)((e11, t10) => {
      e11.view.focus(), k2({ isOpen: true }), t10.stopPropagation();
    }), S2 = "rtl" === (0, eJ.l)(e10.state) ? "alignRight" : "alignLeft", C2 = f2 && c2 && !(0, i_.M)(c2) && i10 instanceof Z.k, w2 = f2 && !(0, i_.M)(c2), E2 = [{ key: "colors", inline: (0, t.jsxs)(n.f, { spacing: 0, size: "sm", isAttached: true, onMouseDown: b.E, children: [(0, t.jsx)(iz, { selection: i10, isLinkText: true, defaultTextColor: g2 }), (0, t.jsx)(iG, { selection: i10, isLinkText: true })] }) }, { key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(n.f, { spacing: 1, size: "sm", onMouseDown: b.E, children: (0, t.jsx)(iD.f, { editor: e10, icon: (() => {
      let t10 = eJ.k.find((t11) => t11.alignment === (0, eJ.q)(e10.state));
      if (t10) return t10.icon;
      let n10 = eJ.k.find((e11) => e11.key === S2);
      return n10?.icon || r.nD;
    })(), testId: "alignText", label: a.X._({ id: "6Hkcin" }) }) }), (0, t.jsx)(ej.m, {})] }) }];
    C2 && E2.push({ key: "display", inline: (0, t.jsx)(iI.f, { editor: e10, selection: i10, isDisabled: p2, variant: "toolbar" }) }), E2.push({ key: "url", inline: (0, t.jsx)(d.f, { w: m2 ? "auto" : "20rem", flexShrink: 0, children: (0, t.jsx)(eX.f, { href: c2, updateHref: v2, clearHref: x2, removeLink: y2, editor: e10 }) }) }), w2 && E2.push({ key: "advanced", inline: (0, t.jsx)(u.B, { icon: r.Vo, label: a.X._({ id: "NgYAj6" }), onClick: j2, testId: "link-advanced-settings", closesToolbarRow: true }) });
    let { bar: O2, folded: T2 } = e2(E2);
    return (0, t.jsxs)(t.Fragment, { children: [O2, T2 && (0, t.jsx)(eA, { tools: T2 })] });
  }], 960464), e.s(["f", 0, ({ editor: e10, selection: n10 }) => {
    let i10 = (0, rw.Y)(), o2 = (0, s.f)((e11, t10) => {
      e11.view.focus(), i10({ isOpen: true }), t10.stopPropagation();
    }), l2 = (0, s.f)((e11, t10) => {
      t10 !== eJ.k.find((t11) => t11.checkActive?.(e11))?.alignment && e11.chain().focus().toggleHorizontalAlign(t10).run();
    }), c2 = (0, is.j)(e10), d2 = (0, rS.l)(n10.$from), p2 = [];
    d2 || c2 || p2.push({ key: "align", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(e$, { currentAlign: eJ.k.find((t10) => t10.checkActive?.(e10))?.alignment ?? void 0, onAlignChange: (e11) => l2(e11 ?? null) }), (0, t.jsx)(ej.m, {})] }) }), d2 && p2.push({ key: "gallery", inline: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(rs.f, { label: a.X._({ id: "-v0hYZ" }), icon: r.PO }), (0, t.jsx)(ej.m, {})] }) }), p2.push({ key: "edit", inline: (0, t.jsx)(u.B, { label: (0, t.jsx)(B.O, { id: "ePK91l" }), icon: r.Vq, onClick: o2, testId: "edit-button", closesToolbarRow: true }) });
    let { bar: h2, folded: m2 } = e2(p2);
    return (0, t.jsxs)(f.f, { spacing: 0, alignItems: "center", children: [h2, (0, t.jsx)(eP, { selection: n10, showDuplicate: false, tools: m2 })] });
  }], 274026);
  var iK = e.i(297371), iZ = e.i(470020), iQ = e.i(244180), iJ = e.i(654597), i0 = e.i(676876), i1 = e.i(714521), i2 = e.i(832300), i4 = e.i(848315);
  let i5 = (e10) => e10?.type.name === "positionedTextbox" || e10?.type.name === "positionedContentBox", i3 = /* @__PURE__ */ new Set(["bullet", "numbered", "todo"]), i6 = (e10, t10) => {
    let n10;
    if (t10 instanceof Z.C) n10 = t10.from;
    else {
      if (!(t10 instanceof eh.f) || t10.isMulti) return null;
      n10 = t10.from;
    }
    let r10 = e10.doc.nodeAt(n10);
    if (!r10 || !i5(r10)) return null;
    let i10 = ((e11) => {
      if (0 === e11.childCount) return null;
      let t11 = e11.child(0);
      if (1 === e11.childCount) return t11;
      if (!i3.has(t11.type.name)) return null;
      for (let n11 = 1; n11 < e11.childCount; n11++) if (e11.child(n11).type.name !== t11.type.name) return null;
      return t11;
    })(r10);
    if (!i10) return null;
    let o2 = n10 + 1;
    return "grid" === i10.type.name && 1 === i10.childCount && "gridItem" === i10.child(0).type.name && (o2 += 1, i10 = i10.child(0)), { boxPos: n10, box: r10, childPos: o2, child: i10 };
  }, i8 = (e10, { boxPos: t10, box: n10, childPos: r10, child: i10 }) => {
    if (i10.isTextblock) return Z.k.between(e10.resolve(t10 + 1), e10.resolve(t10 + n10.nodeSize - 1));
    if ("table" === i10.type.name) {
      let t11 = i2.f.get(i10), n11 = r10 + 1, o2 = n11 + t11.map[0], s2 = n11 + t11.map[t11.map.length - 1];
      return ev.f.create(e10, o2, s2);
    }
    return Z.C.create(e10, r10);
  }, i7 = (e10, t10) => {
    let { selection: n10, doc: r10 } = e10, i10 = (e11) => t10 ? eh.f.single(r10, e11) : Z.C.create(r10, e11);
    if (i5(r10.nodeAt(n10.from))) return i10(n10.from);
    let { $from: o2 } = n10;
    for (let e11 = o2.depth; e11 > 0; e11--) if (i5(o2.node(e11))) return i10(o2.before(e11));
    return null;
  }, i9 = null, oe = (e10) => i9?.owner === e10, ot = (e10) => {
    i9?.owner.view.dom.removeAttribute(i4.w), e10?.owner.view.dom.setAttribute(i4.w, ""), i9 = e10;
  }, on = (e10, t10) => e10.tr.setSelection(t10).setMeta("addToHistory", false).setMeta("async", true), or = (e10, t10) => {
    let { view: n10 } = e10, { state: r10 } = n10, i10 = i6(r10, r10.selection);
    if (!i10) return null;
    let o2 = { owner: e10, asCanvas: r10.selection instanceof eh.f, clicked: t10 };
    return ot(o2), n10.dispatch(on(r10, i8(r10.doc, i10))), o2;
  }, oi = (e10) => {
    ot(null);
    let { view: t10 } = e10;
    t10.isDestroyed || t10.dispatch(t10.state.tr.setMeta("addToHistory", false));
  }, oo = (e10) => {
    if (!i9 || i9.owner !== e10) return;
    let { view: t10 } = e10;
    if (t10.state.storedMarks) return void oi(e10);
    let n10 = i7(t10.state, i9.asCanvas);
    ot(null), !n10 || t10.isDestroyed || n10.eq(t10.state.selection) || t10.dispatch(on(t10.state, n10));
  };
  e.s(["j", 0, (e10, t10) => i9 && i9.owner === e10 ? i7(t10, i9.asCanvas) ?? t10.selection : t10.selection, "n", 0, (e10) => {
    let t10 = i9 && i9.owner === e10 ? i9 : or(e10, true);
    t10 && (t10.clicked = true, setTimeout(() => {
      i9 === t10 && oi(e10);
    }));
  }, "d", 0, (e10) => {
    if (i9 && i9.owner === e10) return;
    let t10 = or(e10, false);
    t10 && setTimeout(() => {
      i9 !== t10 || t10.clicked || oo(e10);
    });
  }, "E", 0, (e10) => {
    if (i9 && i9.owner === e10) return;
    let t10 = or(e10, false);
    if (!t10) return;
    let n10 = () => {
      window.removeEventListener("pointerup", n10, true), window.removeEventListener("pointercancel", n10, true), setTimeout(() => {
        i9 !== t10 || t10.clicked || oo(e10);
      });
    };
    window.addEventListener("pointerup", n10, true), window.addEventListener("pointercancel", n10, true);
  }, "A", 0, oe, "R", 0, oo, "x", 0, i6, "f", 0, i8], 514146);
  let os = [8, 9, 10, 11, 12, 14, 18, 24, 30, 36, 48, 60, 72, 96], oa = "font-size-stepper-listbox", ol = (e10) => `font-size-stepper-option-${e10}`, oc = (e10) => Number.isInteger(e10) ? String(e10) : e10.toFixed(1), ou = ({ currentPt: e10, canStepMixed: n10 = false, onSetPt: i10, onStepMixed: o2, canSetPt: c2 = true, decreaseTestId: d2 = "fontSizeDecrease", increaseTestId: p2 = "fontSizeIncrease" }) => {
    let h2 = (0, iQ.T)("Menu", {}), [m2, g2] = (0, l.useState)(null != e10 ? oc(e10) : "");
    (0, l.useEffect)(() => {
      g2(null != e10 ? oc(e10) : "");
    }, [e10]);
    let { isOpen: v2, onOpen: x2, onClose: y2 } = (0, eS.f)(), b2 = (0, l.useRef)(null), k2 = (0, l.useRef)(false), [j2, S2] = (0, l.useState)(null), w2 = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
      v2 || S2(null);
    }, [v2]), (0, l.useEffect)(() => {
      w2.current?.scrollIntoView({ block: "nearest" });
    }, [j2]);
    let E2 = (0, l.useCallback)((e11) => {
      S2((t10) => null == t10 ? e11 > 0 ? 0 : os.length - 1 : Math.min(Math.max(t10 + e11, 0), os.length - 1));
    }, []), T2 = (0, s.f)((e11) => {
      e11.commands.focus();
    }), I2 = (0, l.useCallback)(() => {
      let t10 = Number(m2);
      if (Number.isFinite(t10) && t10 > 0) {
        let n11 = Math.min(Math.max(Math.round(10 * t10) / 10, 1), 400);
        n11 !== e10 && i10(n11);
      } else g2(null != e10 ? oc(e10) : "");
    }, [m2, e10, i10]), _2 = (0, l.useCallback)((t10) => {
      if (null == e10) return void o2?.(t10);
      let n11 = Math.round(e10 + t10);
      n11 < 1 || n11 > 400 || i10(n11);
    }, [e10, i10, o2]), R2 = null != o2 && !c2, M2 = null != e10 || n10, P2 = null != e10 && 1 >= Math.round(e10), L2 = null != e10 && Math.round(e10) >= 400;
    return (0, t.jsxs)(f.f, { spacing: 0.5, children: [R2 && (0, t.jsx)(u.B, { icon: r.qw, label: a.X._({ id: "-3R1LR" }), testId: d2, disabled: !M2 || P2, onClick: () => _2(-1) }), (0, t.jsxs)(A.f, { isOpen: v2, onClose: y2, initialFocusRef: b2, placement: "bottom", isLazy: true, returnFocusOnClose: false, children: [(0, t.jsx)(iZ.f, { children: (0, t.jsx)(O.f, { ref: b2, size: "sm", w: "10", px: 0.5, textAlign: "center", variant: "outline", "aria-label": a.X._({ id: "Yusx46" }), "data-testid": "fontSizeValue", isDisabled: !c2, role: "combobox", "aria-expanded": v2, "aria-controls": oa, "aria-autocomplete": "list", "aria-activedescendant": null != j2 ? ol(os[j2]) : void 0, [iF.b]: true, value: m2, onMouseDown: (e11) => e11.stopPropagation(), onFocus: (e11) => {
      e11.target.select(), x2();
    }, onChange: (e11) => {
      g2(e11.target.value), S2(null);
    }, onBlur: () => {
      k2.current ? k2.current = false : I2(), y2();
    }, onKeyDown: (t10) => {
      t10.stopPropagation(), "Enter" === t10.key ? (t10.preventDefault(), null != j2 ? (k2.current = true, i10(os[j2])) : (k2.current = true, I2(), k2.current = false), y2()) : "ArrowDown" === t10.key ? (t10.preventDefault(), E2(1)) : "ArrowUp" === t10.key ? (t10.preventDefault(), E2(-1)) : "Escape" === t10.key && (g2(null != e10 ? oc(e10) : ""), k2.current = true, y2(), T2());
    } }) }), (0, t.jsx)(D.f, { sx: { ...h2.list, minW: "16", w: "16" }, maxH: "240px", overflowY: "auto", children: (0, t.jsx)(tO.f, { spacing: 0, align: "stretch", py: 2, role: "listbox", id: oa, children: os.map((n11, r10) => (0, t.jsx)(C.f, { id: ol(n11), role: "option", "aria-selected": r10 === j2, ref: r10 === j2 ? w2 : void 0, size: "sm", variant: "unstyled", display: "flex", textAlign: "center", h: "auto", sx: h2.item, "data-focus": r10 === j2 || null == j2 && null != e10 && Math.round(e10) === n11 ? "" : void 0, onMouseEnter: () => S2(r10), onMouseLeave: () => S2(null), onMouseDown: (e11) => {
      e11.preventDefault(), k2.current = true, i10(n11), y2();
    }, children: n11 }, n11)) }) })] }), R2 && (0, t.jsx)(u.B, { icon: r.$E, label: a.X._({ id: "Z4p2Vv" }), testId: p2, disabled: !M2 || L2, onClick: () => _2(1) })] });
  }, od = () => ({ onStepMixed: (0, s.f)((e10, t10) => {
    e10.commands.updatePositionedBoxFontSize(t10);
  }), onSetPt: (0, s.f)((e10, t10) => {
    e10.commands.setPositionedBoxFontSize(t10);
  }) });
  e.s(["B", 0, ({ selection: e10 }) => {
    let n10 = (0, Q.g)(ek.UK), r10 = (0, l.useMemo)(() => (0, iJ.f)(n10), [n10]), i10 = (0, et.f)((t10) => (0, y.T)(t10.doc) && (0, tt.V)(t10, "body", iB(e10, t10))), o2 = (0, et.f)((t10) => ((e11, t11, n11) => {
      if (!n11.empty) return (0, i0.H)(e11, (e12) => {
        let n12 = (0, i1.H)(e12.attrs.fontSize);
        if (null != n12) return n12;
        let r12 = (0, i1.A)(e12.attrs.role || (0, i1.F)(e12)), i12 = r12 ? t11[r12.roleKey] : void 0;
        return null != i12 ? Math.round(10 * i12) / 10 : null;
      }, n11);
      let r11 = (0, i0.b)(e11, n11);
      if (null != r11) return r11;
      let i11 = (0, i0.O)(e11, n11), o3 = 1 === i11.length ? (0, i1.H)(i11[0]) : null;
      if (null != o3) return o3;
      let s2 = (0, i1.A)((0, i0.Q)(e11, n11) ?? "default"), a3 = s2 ? t11[s2.roleKey] : void 0;
      return null != a3 ? Math.round(10 * a3) / 10 : null;
    })(t10, r10, iB(e10, t10))), a2 = (0, s.f)((e11, t10) => {
      (0, i0.R)(e11.state) && !oe(e11) ? e11.chain().focus().setTextStyleFontSize(`${t10}pt`).run() : e11.chain().focus().setFontSize(`${t10}pt`).run();
    });
    return i10 ? (0, t.jsx)(ou, { currentPt: o2, onSetPt: a2 }) : null;
  }, "X", 0, ou, "x", 0, od], 642470);
  var of = e.i(304961), op = e.i(971127), oh = e.i(427050), om = e.i(234867), og = e.i(20459), ov = e.i(896678), ox = e.i(30528), oy = e.i(833431), ob = a;
  let ok = (e10) => Number.isInteger(e10) ? String(e10) : e10.toFixed(1), oj = ({ thickness: e10, min: n10, max: i10, disabled: o2 = false, onChange: s2, onDismiss: a2, labels: c2 = { value: ob.X._({ id: "e4R9zv" }), decrease: ob.X._({ id: "CRhahs" }), increase: ob.X._({ id: "aEKWbR" }) }, testIdPrefix: d2 = "arrow-thickness" }) => {
    let [p2, h2] = (0, l.useState)(ok(e10));
    (0, l.useEffect)(() => {
      h2(ok(e10));
    }, [e10]);
    let m2 = (0, l.useRef)(false), g2 = (e11) => Math.min(i10, Math.max(n10, Math.round(10 * e11) / 10)), v2 = (t10) => {
      if (p2 === ok(e10)) return false;
      let n11 = Number(p2);
      if (!Number.isFinite(n11) || n11 <= 0) return h2(ok(e10)), false;
      let r10 = g2(n11);
      if (r10 === e10) return h2(ok(e10)), false;
      let i11 = s2(r10, { refocusEditor: t10 });
      return h2(ok(i11)), i11 !== e10;
    }, x2 = (e11, t10) => g2(t10 > 0 ? Math.floor(e11) + t10 : Math.ceil(e11) + t10), y2 = (t10) => s2(x2(e10, t10), { refocusEditor: true });
    return (0, t.jsxs)(f.f, { spacing: 0.5, children: [(0, t.jsx)(u.B, { icon: r.qw, label: c2.decrease, testId: `${d2}-decrease`, disabled: o2 || e10 <= n10, onClick: () => y2(-1) }), (0, t.jsx)(eN.f, { placement: "top", label: c2.value, children: (0, t.jsx)(O.f, { size: "sm", w: "12", px: 1, textAlign: "center", variant: "outline", inputMode: "decimal", "aria-label": c2.value, "data-testid": `${d2}-value`, [iF.b]: true, value: p2, isDisabled: o2, onMouseDown: (e11) => e11.stopPropagation(), onFocus: (e11) => e11.target.select(), onChange: (e11) => h2(e11.target.value), onBlur: () => {
      if (m2.current) {
        m2.current = false;
        return;
      }
      v2(false);
    }, onKeyDown: (t10) => {
      if (t10.stopPropagation(), "Enter" === t10.key) t10.preventDefault(), m2.current = true, v2(true) || a2(), m2.current = false;
      else if ("ArrowUp" === t10.key || "ArrowDown" === t10.key) {
        var n11;
        let r10, i11;
        t10.preventDefault();
        let o3 = t10.shiftKey ? 10 : 1;
        n11 = "ArrowUp" === t10.key ? o3 : -o3, (i11 = x2(Number.isFinite(r10 = Number(p2)) && r10 > 0 ? r10 : e10, n11)) === e10 ? h2(ok(e10)) : h2(ok(s2(i11, { refocusEditor: false })));
      } else "Escape" === t10.key && (h2(ok(e10)), m2.current = true, a2(), m2.current = false);
    } }) }), (0, t.jsx)(u.B, { icon: r.$E, label: c2.increase, testId: `${d2}-increase`, disabled: o2 || e10 >= i10, onClick: () => y2(1) })] });
  }, oS = (e10) => (0, t.jsx)(oj, { min: oh.J, max: oh.f, ...e10, labels: { value: ob.X._({ id: "DqG83d" }), decrease: ob.X._({ id: "2gT0AO" }), increase: ob.X._({ id: "LsnWNq" }) }, testIdPrefix: "line-weight" });
  e.s(["W", 0, oj, "X", 0, oS], 99852);
  let oC = ({ editor: e10, onFront: n10, onForward: i10, onBackward: o2, onBack: s2, canMoveForward: l2, canMoveBackward: c2 }) => (0, t.jsxs)(tQ, { editor: e10, icon: r.MN, label: a.X._({ id: "ECHjfh" }), testId: "layer-order-dropdown", children: [(0, t.jsx)(u.B, { menuItem: true, icon: r.MN, label: a.X._({ id: "IS9_i3" }), onClick: n10, disabled: !l2, testId: "layer-bring-to-front" }), (0, t.jsx)(u.B, { menuItem: true, icon: r.DW, label: a.X._({ id: "i4A317" }), onClick: i10, disabled: !l2, testId: "layer-bring-forward" }), (0, t.jsx)(u.B, { menuItem: true, icon: r.LR, label: a.X._({ id: "yWNAen" }), onClick: o2, disabled: !c2, testId: "layer-send-backward" }), (0, t.jsx)(u.B, { menuItem: true, icon: r.dJ, label: a.X._({ id: "WMIp7w" }), onClick: s2, disabled: !c2, testId: "layer-send-to-back" })] });
  e.s(["f", 0, oC], 71514);
  let ow = ({ editor: e10, selection: i10 }) => {
    let c2 = i10 instanceof eh.f, d2 = (0, s.f)((e11, t10) => {
      let n10 = e11.chain().focus().updateAttributesAtPos(i10.from, { verticalAlign: t10 ?? null });
      c2 || n10.selectNodeAtPos(i10.from), n10.run();
    }), f2 = (0, s.f)((e11, t10) => {
      let n10 = i10.from, r10 = e11.chain().updateAttributesAtPos(n10, { horizontalAlign: t10 ?? null }).toggleHorizontalAlign(t10 ?? null);
      c2 || r10.selectNodeAtPos(n10), r10.run();
    }), p2 = i10.$from.nodeAfter, [h2, m2] = (0, l.useState)(null);
    (0, o.f)((e11) => {
      m2((0, om.L)(e11, i10.from));
    }, [p2, i10.from]);
    let g2 = od(), v2 = (0, et.f)((e11) => (0, om.O)(e11.doc, i10.from)), x2 = (0, s.f)((e11) => {
      c2 ? (0, og.O)(e11.view, i10.from, "front") : e11.commands.bringToFront();
    }), k2 = (0, s.f)((e11) => {
      c2 ? (0, og.O)(e11.view, i10.from, "forward") : e11.commands.bringForward();
    }), j2 = (0, s.f)((e11) => {
      c2 ? (0, og.O)(e11.view, i10.from, "backward") : e11.commands.sendBackward();
    }), S2 = (0, s.f)((e11) => {
      c2 ? (0, og.O)(e11.view, i10.from, "back") : e11.commands.sendToBack();
    }), C2 = (0, s.f)((e11) => {
      c2 ? (0, tW.E)(e11.view) : e11.commands.deletePositionedBox();
    }), w2 = (0, s.f)((e11) => {
      (0, tW.m)(e11.view);
    }), E2 = (0, s.f)((e11) => {
      i10 instanceof eh.f && (0, op.n)(e11, i10.positions, of.x, of.x);
    }), O2 = (0, s.f)((e11, t10) => {
      let n10 = i10.from, r10 = e11.state.doc.nodeAt(n10);
      if (!r10) return;
      let o2 = (0, iK.f)(r10.attrs.style), s2 = e11.chain().updateAttributesAtPos(n10, { backgroundColor: t10, ...o2.backgroundColor ? { style: o2.style || null } : {} });
      c2 || s2.setNodeSelection(n10), s2.run();
    }), T2 = (0, oh.K)(p2), I2 = (0, s.f)((e11, t10, { refocusEditor: n10 }) => {
      if (!p2 || !T2) return t10;
      let { x: r10, y: o2, w: s2, h: a2 } = p2.attrs, l2 = e11.chain().updateAttributesAtPos(i10.from, (0, oh.c)({ x: r10, y: o2, w: s2, h: a2 }, T2, t10));
      return c2 || l2.setNodeSelection(i10.from), n10 && l2.focus(), l2.run(), t10;
    }), A2 = (0, s.f)((e11) => {
      e11.commands.focus();
    }), D2 = (0, s.f)((e11, t10) => {
      let n10 = i10.from;
      e11.commands.updateAttributesAtPos(n10, { backgroundOverlay: t10 });
    }), _2 = (0, s.f)((e11) => {
      e11.view.focus(), (0, rw.X)();
    }), R2 = (0, s.f)((e11) => {
      let t10 = i10.from, n10 = e11.chain().updateAttributesAtPos(t10, { backgroundImage: null });
      c2 || n10.selectNodeAtPos(t10), n10.focus().run();
    }), M2 = (0, s.f)((e11) => {
      let t10 = i10.from, n10 = e11.state.doc.nodeAt(t10);
      if (!n10) return;
      if ("fixed" === n10.attrs.sizing) {
        let n11 = e11.chain().updateAttributesAtPos(t10, { sizing: "auto" });
        c2 || n11.selectNodeAtPos(t10), n11.run();
        return;
      }
      let r10 = e11.view.nodeDOM(t10), o2 = r10?.classList?.contains("gml-box-frame") ? r10 : r10?.querySelector(".gml-box-frame") ?? r10, s2 = o2 && o2.offsetHeight > 0 ? (0, of.L)(o2.offsetHeight) : null, a2 = e11.chain().updateAttributesAtPos(t10, { sizing: "fixed", ...null != s2 ? { h: Math.round(100 * s2) / 100 } : {} });
      c2 || a2.selectNodeAtPos(t10), a2.run();
    }), P2 = (0, s.f)((e11) => {
      let t10 = i10.from, n10 = e11.state.doc.nodeAt(t10);
      n10 && eK.T.emit(eK.X.CREATE_COMMENT_FROM_SELECTION, { selectionPos: t10, parentPos: t10, text: (0, e0.f)(n10) });
    }), L2 = "smartDiagram" === i10.$from.parent.type.name && !!p2?.attrs.meta?.diagramPin, F2 = p2?.attrs.meta?.diagramStepIndex ?? null, U2 = (0, s.f)((e11) => {
      if (!L2) return;
      let t10 = e11.state.doc.resolve(i10.from).before();
      e11.chain().command(({ tr: e12 }) => ((0, ox._)(e12, t10, F2), true)).selectNodeAtPos(i10.from).run();
    }), N2 = (0, et.f)((e11) => (0, ov.V)(e11.doc.resolve(i10.from).parent)), z2 = (0, et.f)((e11) => (0, tW._)(e11.doc, i10.from)), G2 = (0, et.f)((e11) => (0, y.T)(e11.doc));
    if (!p2 || "positionedTextbox" !== p2.type.name && "positionedContentBox" !== p2.type.name) return null;
    let { verticalAlign: X2, sizing: H2 } = p2.attrs, W2 = (0, om.P)(p2, { state: e10.state, boxPos: i10.from }), q2 = p2.attrs.backgroundColor ?? (0, iK.f)(p2.attrs.style).backgroundColor ?? void 0, V2 = "fixed" === H2, $2 = !!p2.attrs.locked, Y2 = p2.attrs.backgroundImage, K2 = !!((Y2?.src || Y2?.tempUrl) && !Y2?.showPlaceholder), Z2 = c2 && (0, tW.l)(e10.state.doc, i10.from), Q2 = (t10) => !Z2 && null != (0, og.R)(e10.state, i10.from, t10), J2 = c2 ? Q2("forward") : (0, om.I)(e10), ee2 = c2 ? Q2("backward") : (0, om.h)(e10), en2 = z2 && null != T2, er2 = { fill: (0, t.jsx)(e1.f, { color: q2, onColorChange: O2, analyticsSource: "PositionedBoxBackground", tokenContext: G2 ? "fill" : void 0, icon: r.nV, showSwatch: true, tooltipLabel: (0, t.jsx)(B.O, { id: "r8c0fj" }), tooltipAriaLabel: a.X._({ id: "r8c0fj" }) }), lineWeight: en2 && T2 ? (0, t.jsx)(oS, { thickness: p2.attrs[T2], max: (0, oh.M)(p2.attrs, T2), disabled: Z2, onChange: I2, onDismiss: A2 }) : null, backgroundImage: (0, t.jsx)(td.i, { testIdPrefix: "positioned-box", children: (e11) => (0, t.jsx)(td.K, { hasImage: K2, hasPlaceholder: !!Y2 && !K2, onAddOrEdit: () => {
      e11(), _2();
    }, onRemove: R2, backgroundOverlay: p2.attrs.backgroundOverlay, onOverlayChange: D2, testIdPrefix: "positioned-box" }) }), textColor: (0, t.jsx)(oy.f, { editor: e10 }), fontSize: (0, t.jsx)(n.f, { spacing: 0, size: "sm", onMouseDown: b.E, children: (0, t.jsx)(ou, { ...g2, currentPt: h2, canSetPt: v2, canStepMixed: true, decreaseTestId: "font-size-decrease", increaseTestId: "font-size-increase" }) }), hAlign: (0, t.jsx)(iC.G, { currentAlign: "mixed" === W2 ? void 0 : W2, onAlignChange: f2 }), vAlign: (0, t.jsx)(iC.U, { currentAlign: X2 ?? void 0, onAlignChange: d2 }), vAlignHasEffect: !z2 || V2, sizing: N2 ? (0, t.jsx)(u.B, { icon: r.fT, label: V2 ? (0, t.jsx)(B.O, { id: "kxU7a8" }) : (0, t.jsx)(B.O, { id: "FjX04k" }), onClick: M2, isActive: V2, testId: "positioned-box-sizing-toggle" }) : null, layer: (0, t.jsx)(oC, { editor: e10, onFront: x2, onForward: k2, onBackward: j2, onBack: S2, canMoveForward: J2, canMoveBackward: ee2 }), lock: z2 ? (0, t.jsx)(u.B, { icon: r.yG, label: $2 ? (0, t.jsx)(B.O, { id: "VAOn4r" }) : (0, t.jsx)(B.O, { id: "HD2Tiz" }), onClick: w2, isActive: $2, testId: "positioned-box-lock-toggle" }) : null, resetDiagramPin: L2 ? (0, t.jsx)(u.B, { icon: r.nU, label: a.X._({ id: "fKuGmy" }), onClick: U2, testId: "positioned-box-reset-diagram-pin" }) : null, isLocked: Z2, deleteBox: C2, duplicateBox: c2 ? E2 : null, addComment: z2 && G2 ? P2 : null };
    return en2 ? { ...er2, textColor: null, fontSize: null, hAlign: null, vAlign: null, sizing: null } : er2;
  };
  e.s(["p", 0, (e10) => {
    let n10 = ow(e10), { bar: r10, folded: i10 } = e2(n10 ? [["fill", n10.fill], ["lineWeight", n10.lineWeight], ["backgroundImage", n10.backgroundImage], ["textColor", n10.textColor], ["fontSize", n10.fontSize], ["hAlign", n10.hAlign], ["vAlign", n10.vAlign], ["sizing", n10.sizing], ["layer", n10.layer], ["resetDiagramPin", n10.resetDiagramPin], ["lock", n10.lock]].filter(([, e11]) => null != e11).map(([e11, t10]) => ({ key: e11, inline: t10 })) : []);
    return n10 ? (0, t.jsxs)(f.f, { spacing: 1, alignItems: "center", children: [r10, (0, t.jsx)(eP, { selection: e10.selection, handleDelete: n10.deleteBox, deleteDisabled: n10.isLocked, handleComment: n10.addComment ?? void 0, showComment: null != n10.addComment, showDuplicate: false, tools: i10 })] }) : null;
  }, "M", 0, ow], 592838);
}, 167391, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(145806), r = e.i(191788), i = e.i(802818), o = e.i(350807), s = e.i(850785);
  class a {
    connection;
    state;
    subscribers;
    offConnection;
    manager;
    isApplyingParentClear;
    constructor(e2 = (0, s.f)()) {
      this.connection = e2, this.state = { canUndo: false, canRedo: false }, this.subscribers = /* @__PURE__ */ new Set(), this.manager = null, this.isApplyingParentClear = false, this.offConnection = e2.on((e3) => {
        if ("historyState" === e3.type) {
          this.state = { canUndo: e3.canUndo, canRedo: e3.canRedo }, this.subscribers.forEach((e4) => e4());
          return;
        }
        let t2 = this.manager;
        if (t2) {
          if ("historyAction" === e3.type) "stopCapturing" === e3.action ? t2.stopCapturing() : this.applyTopItem(t2, e3.action) || this.connection.send({ type: "undoStack", event: "skipped", action: e3.action });
          else if ("historyClear" === e3.type) {
            this.isApplyingParentClear = true;
            try {
              t2.clear(e3.undo, e3.redo);
            } finally {
              this.isApplyingParentClear = false;
            }
          }
        }
      });
    }
    applyTopItem(e2, t2) {
      let n2 = "undo" === t2 ? "undoStack" : "redoStack", r2 = e2[n2], i2 = r2.pop();
      if (!i2) return false;
      e2[n2] = [i2];
      try {
        return ("undo" === t2 ? e2.undo() : e2.redo()) !== null;
      } finally {
        e2[n2] = r2;
      }
    }
    asUnifiedUndoManager() {
      return this;
    }
    register(e2) {
      this.manager = e2;
      let t2 = this.connection.send.bind(this.connection), n2 = () => !e2.undoing && !e2.redoing, r2 = () => {
        n2() && t2({ type: "undoStack", event: "added" });
      }, i2 = () => {
        n2() && t2({ type: "undoStack", event: "updated" });
      }, o2 = ({ undoStackCleared: e3, redoStackCleared: n3 }) => {
        this.isApplyingParentClear || t2({ type: "undoStack", event: "cleared", undo: e3, redo: n3 });
      };
      return e2.on("stack-item-added", r2), e2.on("stack-item-updated", i2), e2.on("stack-cleared", o2), e2.undoStack.forEach(r2), () => {
        e2.off("stack-item-added", r2), e2.off("stack-item-updated", i2), e2.off("stack-cleared", o2), this.manager === e2 && (this.manager = null);
      };
    }
    subscribe(e2) {
      return this.subscribers.add(e2), () => {
        this.subscribers.delete(e2);
      };
    }
    canUndo() {
      return this.state.canUndo;
    }
    canRedo() {
      return this.state.canRedo;
    }
    undo() {
      return !!this.state.canUndo && (this.connection.send({ type: "historyRequest", action: "undo" }), true);
    }
    redo() {
      return !!this.state.canRedo && (this.connection.send({ type: "historyRequest", action: "redo" }), true);
    }
    clear() {
    }
    destroy() {
      this.offConnection(), this.subscribers.clear(), this.manager = null;
    }
  }
  var l = e.i(849187), c = e.i(918437), u = e.i(549158);
  class d {
    undoStack = [];
    redoStack = [];
    managers = /* @__PURE__ */ new Map();
    subscribers = /* @__PURE__ */ new Set();
    activeManager = null;
    isClearing = false;
    isPerformingHistoryAction = false;
    isDestroyed = false;
    subscribe(e2) {
      return this.subscribers.add(e2), () => {
        this.subscribers.delete(e2);
      };
    }
    notifySubscribers() {
      for (let e2 of this.subscribers) e2();
    }
    register(e2) {
      if (this.isDestroyed) throw Error("Cannot register an UndoManager after destroy()");
      if (this.managers.has(e2)) throw Error("UndoManager is already registered");
      let t2 = (t3) => {
        this.isClearing || this.isPerformingHistoryAction || e2.undoing || e2.redoing || (this.recordUserActivity(e2, t3.stackItem, true), this.notifySubscribers());
      }, n2 = (t3) => {
        this.isClearing || this.isPerformingHistoryAction || e2.undoing || e2.redoing || (this.recordUserActivity(e2, t3.stackItem, false), this.notifySubscribers());
      }, r2 = ({ undoStackCleared: t3, redoStackCleared: n3 }) => {
        this.isClearing || (t3 && this.removeManagerEntries(this.undoStack, e2), n3 && this.removeManagerEntries(this.redoStack, e2), this.notifySubscribers());
      };
      for (let i3 of (e2.on("stack-item-added", t2), e2.on("stack-item-updated", n2), e2.on("stack-cleared", r2), this.managers.set(e2, { onStackItemAdded: t2, onStackItemUpdated: n2, onStackCleared: r2 }), e2.undoStack)) this.undoStack.push({ manager: e2, stackItem: i3 });
      e2.undoStack.length > 0 && (this.activeManager = e2), this.notifySubscribers();
      let i2 = true;
      return () => {
        i2 && (i2 = false, this.unregister(e2));
      };
    }
    canUndo() {
      return this.undoStack.length > 0;
    }
    canRedo() {
      return this.redoStack.length > 0;
    }
    undo() {
      try {
        return this.performHistoryAction("undo");
      } finally {
        this.notifySubscribers();
      }
    }
    redo() {
      try {
        return this.performHistoryAction("redo");
      } finally {
        this.notifySubscribers();
      }
    }
    clear() {
      if (!this.isDestroyed && !this.isClearing) {
        this.isClearing = true;
        try {
          for (let e2 of this.managers.keys()) e2.clear(), e2.stopCapturing();
          this.undoStack.splice(0), this.redoStack.splice(0), this.activeManager = null;
        } finally {
          this.isClearing = false;
        }
        this.notifySubscribers();
      }
    }
    destroy() {
      if (!this.isDestroyed) {
        for (let [e2, t2] of (this.clear(), this.managers)) this.removeListeners(e2, t2);
        this.managers.clear(), this.subscribers.clear(), this.isDestroyed = true;
      }
    }
    recordUserActivity(e2, t2, n2) {
      if (this.activeManager && this.activeManager !== e2 && this.activeManager.stopCapturing(), (this.redoStack.length > 0 || Array.from(this.managers.keys()).some((e3) => e3.redoStack.length > 0)) && this.clearRedoHistory(), this.activeManager = e2, n2) return void this.undoStack.push({ manager: e2, stackItem: t2 });
      let r2 = this.undoStack[this.undoStack.length - 1];
      (r2?.manager !== e2 || r2.stackItem !== t2) && this.undoStack.push({ manager: e2, stackItem: t2 });
    }
    clearRedoHistory() {
      this.isClearing = true;
      try {
        for (let e2 of this.managers.keys()) e2.clear(false, true);
        this.redoStack.splice(0);
      } finally {
        this.isClearing = false;
      }
    }
    performHistoryAction(e2) {
      let t2 = "undo" === e2 ? this.undoStack : this.redoStack;
      for (; t2.length > 0; ) {
        let n2, r2 = t2[t2.length - 1];
        if (!("undo" === e2 ? r2.manager.undoStack : r2.manager.redoStack).includes(r2.stackItem)) {
          t2.pop();
          continue;
        }
        this.isPerformingHistoryAction = true;
        try {
          n2 = this.performNativeHistoryAction(r2, e2);
        } finally {
          this.isPerformingHistoryAction = false;
        }
        if (this.removeMissingNativeEntries(t2, r2.manager, e2), !n2) continue;
        let i2 = "undo" === e2 ? r2.manager.redoStack : r2.manager.undoStack, o2 = "undo" === e2 ? this.redoStack : this.undoStack, s2 = i2[i2.length - 1];
        return s2 && o2.push({ manager: r2.manager, stackItem: s2 }), this.activeManager = r2.manager, true;
      }
      return false;
    }
    performNativeHistoryAction(e2, t2) {
      let n2 = e2.manager, r2 = "undo" === t2 ? n2.undoStack : n2.redoStack, i2 = r2.lastIndexOf(e2.stackItem);
      if (-1 === i2) return null;
      r2.splice(i2, 1), "undo" === t2 ? n2.undoStack = [e2.stackItem] : n2.redoStack = [e2.stackItem];
      try {
        return "undo" === t2 ? n2.undo() : n2.redo();
      } finally {
        "undo" === t2 ? n2.undoStack = r2 : n2.redoStack = r2;
      }
    }
    removeMissingNativeEntries(e2, t2, n2) {
      let r2 = new Set("undo" === n2 ? t2.undoStack : t2.redoStack);
      for (let n3 = e2.length - 1; n3 >= 0; n3--) {
        let i2 = e2[n3];
        i2.manager !== t2 || r2.has(i2.stackItem) || e2.splice(n3, 1);
      }
    }
    unregister(e2) {
      let t2 = this.managers.get(e2);
      t2 && (this.removeListeners(e2, t2), this.managers.delete(e2), this.removeManagerEntries(this.undoStack, e2), this.removeManagerEntries(this.redoStack, e2), this.activeManager === e2 && (this.activeManager = null), this.notifySubscribers());
    }
    removeListeners(e2, t2) {
      e2.off("stack-item-added", t2.onStackItemAdded), e2.off("stack-item-updated", t2.onStackItemUpdated), e2.off("stack-cleared", t2.onStackCleared);
    }
    removeManagerEntries(e2, t2) {
      for (let n2 = e2.length - 1; n2 >= 0; n2--) e2[n2].manager === t2 && e2.splice(n2, 1);
    }
  }
  let f = (0, r.createContext)(null), p = ({ children: e2, historyKey: n2 }) => {
    let i2 = (0, r.useMemo)(() => new a(), [n2]);
    return (0, r.useEffect)(() => () => i2.destroy(), [i2]), (0, t.jsx)(f.Provider, { value: i2.asUnifiedUndoManager(), children: e2 });
  }, h = ({ children: e2, historyKey: o2 }) => {
    let { ydoc: s2 } = (0, c.A)(), a2 = (0, l.S)("editorSandboxFrame"), p2 = (0, u.z)() || a2, h2 = (0, r.useRef)(/* @__PURE__ */ new WeakMap()).current, m = (0, r.useMemo)(() => ({ key: o2, manager: p2 ? new d() : null }), [p2, o2]).manager;
    return (0, r.useEffect)(() => {
      if (!m) return;
      let e3 = {};
      return h2.set(m, e3), () => {
        queueMicrotask(() => {
          h2.get(m) === e3 && (h2.delete(m), m.destroy());
        });
      };
    }, [h2, m]), (0, r.useEffect)(() => {
      if (!m || !s2) return;
      let e3 = new i.UndoManager(s2.getMap(n.A), { trackedOrigins: /* @__PURE__ */ new Set([n.L]), captureTimeout: 500 }), t2 = m.register(e3);
      return () => {
        t2(), e3.destroy();
      };
    }, [m, s2]), (0, t.jsx)(f.Provider, { value: m, children: e2 });
  };
  e.s(["m", 0, (e2) => (0, o.v)() ? (0, t.jsx)(p, { ...e2 }) : (0, t.jsx)(h, { ...e2 }), "v", 0, () => (0, r.useContext)(f)], 167391);
}, 279776, 785580, 11821, 475567, 246530, 162306, 63884, 726469, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(969641), r = e.i(613616), i = e.i(887527), o = e.i(865080), s = e.i(358280), a = e.i(28561), l = e.i(191788), c = e.i(730943), u = e.i(422276), d = e.i(849187);
  e.i(312434);
  var f = e.i(151345), p = e.i(136484), h = e.i(64835), m = e.i(551880), g = e.i(428683), v = e.i(935020);
  e.i(314572);
  var x = e.i(835128);
  e.i(144786);
  var y = e.i(731378), b = e.i(256111), k = e.i(418755), j = e.i(829814);
  let S = { src: e.i(628583).default, width: 536, height: 536, blurWidth: 0, blurHeight: 0 };
  var C = e.i(755453), w = e.i(131339), E = e.i(657729), O = e.i(329860);
  let T = (e10) => !!(e10.target && e10.target instanceof HTMLElement && "IFRAME" === e10.target.tagName), I = (e10, t2) => {
    let n2 = Math.max(t2.posAtCoords(e10)?.inside || -1);
    if (-1 != n2) try {
      return t2.state.doc.resolve(n2);
    } catch (e11) {
      return;
    }
  }, A = (e10) => "card" === e10.type.name ? !!(0, w.j)(e10.attrs.id) : !!((0, E.e)(e10) || ["button", "buttonGroup", "tableOfContents", "toggleSummary", "docMention", "cardMention"].includes(e10.type.name)), D = ["a[href]", "button", "input", "label", "select", "summary", "textarea", '[role="button"]'].map((e10) => `.gml-html-block ${e10}`).join(", "), _ = (e10) => !!(e10.closest("video[controls], [data-video-controls]") || e10.closest("[data-zoom-click-capture]") || e10.closest("[data-progress-bar]") || e10.closest(".link") || e10.closest("[data-footnote-label]") || e10.closest("[data-footnote-view]") || e10.closest(".footnote") || e10.closest(".footnote-label-view") || e10.closest("[data-collapse-card-button]") || e10.closest("[data-collapsed-card]") || e10.closest(D)), R = (e10) => e10 instanceof Element && !!(e10.closest("[data-editor-toolbar]") || e10.closest("[data-progress-bar]")), M = (e10, t2) => {
    if (_(e10)) return true;
    if (!t2?.nodeAfter) return false;
    let n2 = t2.nodeAfter;
    return !!(A(n2) || (0, C.findParentNodeClosestToPos)(t2, (e11) => A(e11))) && ((0, O.j)(n2.type) ? !!e10.closest("[data-content-reference], [data-zoom-click-capture]") : "gallery" !== n2.type.name || !!e10.closest(".gallery-content"));
  }, P = b.f + 2, L = (0, l.memo)(() => {
    let [e10, n2] = (0, l.useState)(true), i2 = (0, l.useRef)({ x: 0, y: 0 }), o2 = (0, l.useRef)(null), s2 = (0, l.useRef)(null), a2 = (0, l.useRef)(null), c2 = (0, l.useRef)(false), u2 = (0, l.useRef)("none"), d2 = (0, l.useRef)(false), f2 = (0, k.g)(y.q), p2 = (0, k.g)(m.XR), h2 = p2[0], b2 = p2[p2.length - 1], C2 = (0, k.g)(m.US), w2 = (0, l.useRef)("middle"), E2 = (0, k.g)(m.z2), O2 = (0, k.g)(m.f), A2 = (0, k.g)((e11) => !!(0, m.oC)(e11)?.pos), D2 = false === O2 ? Math.max(0.75, E2) : 1;
    w2.current = C2 === h2 ? "first" : C2 === b2 ? "last" : "middle", (0, x.f)((e11) => {
      let t2, r2, l2 = () => {
        if (!a2.current) return;
        let e12 = "none" !== u2.current || c2.current;
        a2.current.disabled = !e12;
      }, f3 = () => {
        cancelAnimationFrame(t2), t2 = requestAnimationFrame(() => {
          var e12;
          if (!o2.current || !s2.current) return;
          let t3 = i2.current.x - 30 * D2 / 2, n3 = i2.current.y - 30 * D2 / 2;
          o2.current.style.transform = `translate(${t3}px, ${n3}px)`, "left" === u2.current && (o2.current.style.transform += " scaleX(-1)"), e12 = "none" !== u2.current, o2.current && (o2.current.style.opacity = e12 ? "1" : "0"), l2();
        });
      }, p3 = () => {
        c2.current = false, l2();
      }, h3 = () => {
        clearTimeout(r2), r2 = setTimeout(() => {
          n2(false);
          let e12 = (0, k.R)().getState(), t3 = (0, m.fc)(e12), r3 = (0, m.vN)(e12);
          d2.current || t3 || r3 ? h3() : (c2.current = true, l2()), f3();
        }, 2e3);
      }, g2 = () => {
        n2(true), p3(), h3();
      };
      c2.current || (p3(), h3());
      let v2 = (t3) => {
        t3 && (g2(), i2.current = { x: t3.clientX, y: t3.clientY }, d2.current = R(t3.target));
        let n3 = i2.current.x, r3 = i2.current.y, s3 = t3?.target;
        if (!o2.current || !a2.current || !s3) return;
        if (t3 && T(t3)) {
          u2.current = "none", f3();
          return;
        }
        let l3 = n3 / window.innerWidth * 100;
        if (l3 > 20 && l3 < 80 || r3 <= P || !s3.closest(".ProseMirror") || A2 || M(s3, I({ left: n3, top: r3 }, e11.view))) {
          u2.current = "none", f3();
          return;
        }
        u2.current = l3 <= 20 ? "left" : "right", f3();
      }, x2 = () => {
        u2.current = "none", f3();
      }, y2 = (e12) => {
        T(e12) && (u2.current = "none", f3());
      }, b3 = (t3) => {
        if (g2(), !e11 || t3.button > 1 || (0, j.v)(e11.view)) return;
        let n3 = (0, k.R)().getState(), r3 = !!(0, m.fc)(n3), i3 = (0, m.vN)(n3);
        if (!r3 && !i3 && ["left", "right"].includes(u2.current)) {
          if (t3.target instanceof Element && _(t3.target)) return;
          t3.preventDefault(), t3.stopPropagation(), e11.commands.spotlightNextCard("left" === u2.current);
        }
      };
      return v2(), document.body.addEventListener("mousemove", v2), document.body.addEventListener("mouseleave", x2), document.body.addEventListener("mouseup", b3), document.body.addEventListener("mouseover", y2), () => {
        document.body.removeEventListener("mousemove", v2), document.body.removeEventListener("mouseleave", x2), document.body.removeEventListener("mouseup", b3), document.body.removeEventListener("mouseover", y2), clearTimeout(r2);
      };
    }, [D2, C2, A2]);
    let L2 = `${30 * D2}px`, U2 = `${30 * D2}px`;
    return (0, t.jsxs)(v.f, { children: [(0, t.jsx)("style", { ref: a2, children: "html * { cursor: none!important}" }), (0, t.jsx)(F, { position: "left", enabled: f2 }), (0, t.jsx)(F, { position: "right", enabled: f2 }), (0, t.jsx)(r.f, { ref: o2, position: "absolute", top: "0", left: "0", alignItems: "center", justifyContent: "center", className: "gamma-custom-cursor", width: L2, height: U2, opacity: 0, pointerEvents: "none", willChange: "transform", verticalAlign: "middle", zIndex: "tooltip", filter: "drop-shadow(3px 1px 2px rgb(0 0 0 / 0.1))", outline: f2 ? "2px solid pink" : void 0, children: (0, t.jsx)(g.f, { ref: s2, position: "absolute", width: L2, height: U2, sx: { "::before": { content: '""', opacity: +!!e10, transition: "opacity 0.2s", display: "block", backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundImage: `url(${S.src})`, width: "100%", height: "100%" } } }) })] });
  });
  L.displayName = "CustomCursor";
  let F = ({ position: e10, enabled: n2 }) => n2 ? (0, t.jsx)(g.f, { position: "absolute", top: "0", bottom: "0", left: "left" === e10 ? "calc(20% - 1px)" : void 0, right: "right" === e10 ? "calc(20% - 1px)" : void 0, width: "2px", height: "100%", zIndex: "tooltip", pointerEvents: "none", borderLeft: "2px dashed red" }) : null;
  var U = e.i(78387);
  e.i(254884);
  var N = e.i(753801);
  e.i(734710);
  var B = U, z = e.i(468738), G = e.i(906857);
  e.i(197071);
  var X = e.i(836675), H = e.i(949125);
  let W = (e10) => {
    let t2 = (0, k.g)(m.oC, (...e11) => (0, H.default)(...e11));
    return (0, l.useMemo)(() => ({ enabled: !!(e10 && t2 && (0, G.E)(e10, t2)), pos: t2?.pos }), [e10, t2]);
  }, q = () => {
    let e10 = (0, k.g)(m.oC, (...e11) => (0, H.default)(...e11));
    return (0, X.f)((t2) => !!e10 && (null == e10.pos || !(e10.pos > t2.doc.content.size)) && !!(0, G.M)(t2.doc, e10));
  };
  e.s(["B", 0, q, "M", 0, (e10) => {
    let t2 = (0, k.g)(m.Vu), n2 = (0, k.g)(m.HN, (...e11) => (0, H.default)(...e11));
    (0, l.useEffect)(() => {
      if (!e10 || !t2 || !n2) return;
      console.debug("[useScrollAndSpotlightSync] collaboratorBeingFollowed spotlight or scroll changed", JSON.stringify(n2, null, 2));
      let { spotlight: r2, scroll: i2 } = n2;
      e10.commands.syncSpotlightAndScroll({ spotlight: r2, scroll: i2, scrollOffset: 100 });
    }, [e10, t2, n2]);
  }, "p", 0, W], 785580), e.s([], 11821);
  var V = e.i(536913), $ = e.i(88279);
  let Y = { keyboard: B.x.KEYBOARD, buttonClick: B.x.BUTTON_CLICK, mouseClick: B.x.MOUSE_CLICK }, K = (e10, t2, n2 = true) => {
    let r2 = (0, N.b)("editor"), i2 = r2.scroller;
    if (!i2) return;
    e10.commands.turnOffSpotlight();
    let o2 = i2.scrollHeight - i2.offsetHeight;
    if ("down" === t2) {
      if (!(r2.isAtBottom(90) && n2 && e10.commands.spotlightNextCard(false, "top"))) {
        let e11 = i2.scrollTop + 0.5 * i2.offsetHeight;
        e11 > o2 - 150 && (e11 = o2), r2.scrollTo({ top: e11 });
      }
    } else if (!(r2.isAtTop(90) && n2 && e10.commands.spotlightNextCard(true, "bottom"))) {
      let e11 = i2.scrollTop - 0.5 * i2.offsetHeight;
      e11 < 150 && (e11 = 0), r2.scrollTo({ top: e11 });
    }
  }, Z = (e10 = B.$.MAIN_PRESENT_VIEW) => {
    let { editor: t2 } = (0, $.U)(), n2 = (0, z.T)(), { enabled: r2 } = W(t2), i2 = (0, k.Q)();
    return { handlePresentNavigationEvent: (0, l.useCallback)(({ eventType: r3, eventKey: o2, method: s2 = "keyboard", payload: a2 = {} }) => {
      if (!t2) return false;
      let l2 = i2.getState(), c2 = (0, m.oC)(l2), u2 = c2?.pos, d2 = !!(t2 && c2 && (0, G.E)(t2, c2)), f2 = Object.keys((0, m.WM)(l2).tree);
      switch (r3) {
        case "toggleSpotlight":
          return d2 ? t2?.commands.turnOffSpotlight() : t2?.commands.spotlightNextBlock(), i2.dispatch((0, m.oE)()), true;
        case "goToCard": {
          let { cardId: e11 } = a2;
          if (!e11) return false;
          return t2.commands.spotlightCardById(e11, d2), i2.dispatch((0, m._r)({ attached: false })), true;
        }
        case "arrowRight":
          if (i2.dispatch((0, m._r)({ attached: false })), n2?.trackDocEvent(B.o.PRESENT_MODE_NAVIGATED, { direction: B.n.CARD_NEXT, method: Y[s2], source: e10, ...void 0 !== o2 && { key: o2 } }), d2) return t2.commands.spotlightNextBlock();
          return t2.commands.spotlightNextCard();
        case "arrowLeft":
          if (i2.dispatch((0, m._r)({ attached: false })), n2?.trackDocEvent(B.o.PRESENT_MODE_NAVIGATED, { direction: B.n.CARD_PREV, method: Y[s2], source: e10, ...void 0 !== o2 && { key: o2 } }), d2) return t2.commands.spotlightNextBlock(true);
          return t2.commands.spotlightNextCard(true);
        case "arrowDown":
          if (i2.dispatch((0, m._r)({ attached: false })), !d2) {
            let e11 = (0, E.m)(t2.state.selection) && !(0, E.Y)(t2);
            return t2.commands.goToNextExpandableNode() || K(t2, "down", !e11), true;
          }
          return n2?.trackDocEvent(B.o.PRESENT_MODE_NAVIGATED, { direction: B.n.TELEPROMPTER_DOWN, method: Y[s2], source: e10, ...void 0 !== o2 && { key: o2 } }), t2.commands.spotlightNextBlock();
        case "arrowUp":
          if (i2.dispatch((0, m._r)({ attached: false })), !d2) {
            let e11 = (0, E.m)(t2.state.selection) && !(0, E.Y)(t2);
            return t2.commands.goToNextExpandableNode(true) || K(t2, "up", !e11), true;
          }
          return n2?.trackDocEvent(B.o.PRESENT_MODE_NAVIGATED, { direction: B.n.TELEPROMPTER_UP, method: Y[s2], source: e10, ...void 0 !== o2 && { key: o2 } }), t2.commands.spotlightNextBlock(true);
        case "restart":
          if (f2[0]) return t2.commands.spotlightCardById(f2[0]), i2.dispatch((0, m._r)({ attached: false })), true;
          return false;
        case "cancelCurrentAction": {
          let e11 = d2 && u2;
          if (t2.commands.spotlightCollapseNearestExpandableNode(e11 ? u2 : null)) return t2.commands.reHighlightExpandableNode(), true;
          if (d2) return t2.commands.turnOffSpotlight(), true;
          return i2.dispatch((0, m._r)({ attached: false })), n2?.track(B.o.CARD_COLLAPSED, { is_present_mode: true, method: "escape_key" }), t2.commands.ascendUpToParentCard(false);
        }
        case "toggleExpanded": {
          let e11 = d2 && u2;
          if (t2.commands.expandOrCollapseExpandableNode(e11 ? u2 : null)) return true;
          if (e11) {
            let e12 = t2.state.doc.resolve(u2).parent;
            if (e12 && (0, V.d)(e12)) return (0, V.Z)(e12.attrs.id, false), t2.commands.spotlightNextBlock(true), true;
            return t2.commands.spotlightCollapseNearestExpandableNode(u2);
          }
          return false;
        }
        default:
          return false;
      }
    }, [n2, t2, e10, i2]), spotlightingByBlock: r2 };
  };
  var Q = e.i(49202), J = e.i(975952), ee = e.i(860686), et = e.i(857051), en = e.i(344233), er = e.i(809701), ei = e.i(620020), eo = e.i(575084), es = e.i(541075), ea = e.i(408122), el = e.i(479117), ec = e.i(328573), eu = e.i(717834);
  let ed = () => {
    let e10 = (0, k.t)(), t2 = (0, k.Q)();
    return { editCardInPresentMode: (0, eu.f)((n2) => {
      (0, m.T0)(t2.getState()) && (e10((0, m.Gw)({ isEditingInSlideView: true })), e10((0, m._r)({ attached: false })), e10((0, m.oE)()), n2.commands.turnOffSpotlight());
    }) };
  }, ef = () => {
    let e10 = (0, k.g)(ec.v);
    return (t2) => {
      if (e10) return true;
      if (document.activeElement && document.activeElement !== document.body && document.activeElement !== document.documentElement) {
        var n2;
        let e11 = document.activeElement, r3 = (n2 = t2.key, e11.matches('.gml-html-block :is(input[type="checkbox"], input[type="radio"], summary, button, [role="button"])') ? " " === n2 || "Enter" === n2 : null);
        if (null !== r3) return r3;
        if (["input", "select", "textarea", "button"].includes(e11.tagName.toLowerCase())) return true;
        let i2 = e11.getAttribute("role");
        if (i2 && ["menuitem", "menu", "listbox", "combobox", "dialog", "button"].includes(i2) || e11.hasAttribute("data-focus-visible-added")) return true;
      }
      if (!(t2.target instanceof HTMLElement)) return false;
      let r2 = t2.target;
      return !!(r2?.closest?.("[data-gamma-child-tiptap-editor]") || r2?.closest?.("input, select, textarea, button") || r2?.closest?.('[role="menuitem"], [role="menu"], [role="listbox"], [role="combobox"], [role="dialog"], [role="button"]') || r2?.closest?.("[data-focus-visible-added]"));
    };
  };
  e.s(["f", 0, ef], 475567);
  let ep = (0, a.default)("mod+Escape"), eh = "present-video-typing-hint", em = /* @__PURE__ */ new Set(["h", "j", "k", "l", "s", "PageUp", "PageDown", "ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Enter", "Escape"]), eg = ({ enabled: e10, setActiveKey: t2 }) => {
    let { editCardInPresentMode: n2 } = ed(), r2 = (0, k.g)(ec.v), i2 = ef(), o2 = (0, el.i)(), { handlePresentNavigationEvent: s2, spotlightingByBlock: a2 } = Z();
    (0, l.useEffect)(function() {
      if (e10 && !o2) return f.f.on("keydown", "NAVIGATION_CONTROLS", (e11) => {
        if (e11?.metaKey || i2(e11)) return false;
        let r3 = e11.key;
        if (em.has(r3) && ("s" !== r3 && (t2(e11.key), setTimeout(() => {
          t2(null);
        }, 100)), e11.preventDefault()), " " === r3 && e11.shiftKey) return s2({ eventType: "arrowLeft", eventKey: r3 });
        switch (e11.key) {
          case "e":
            return n2(), true;
          case "s":
            return s2({ eventType: "toggleSpotlight", eventKey: r3 });
          case " ":
          case "l":
          case "ArrowRight":
            return s2({ eventType: "arrowRight", eventKey: r3 });
          case "h":
          case "ArrowLeft":
            return s2({ eventType: "arrowLeft", eventKey: r3 });
          case "j":
          case "ArrowDown":
          case "PageDown":
            return s2({ eventType: "arrowDown", eventKey: r3 });
          case "k":
          case "ArrowUp":
          case "PageUp":
            return s2({ eventType: "arrowUp", eventKey: r3 });
          case "r":
            return s2({ eventType: "restart", eventKey: r3 });
          case "Escape":
            if (ep(e11)) return false;
            return s2({ eventType: "cancelCurrentAction", eventKey: r3 });
          case "Enter":
            return s2({ eventType: "toggleExpanded", eventKey: r3 });
          default:
            return false;
        }
      });
    }, [n2, e10, s2, o2, r2, i2, t2]);
    let c2 = (0, ei.f)();
    return (0, l.useEffect)(function() {
      if (!e10 || o2 || r2) return;
      let t3 = 0, n3 = null, i3 = 0, s3 = (e11) => e11 instanceof HTMLIFrameElement && !!e11.closest("[data-video-embed]"), a3 = () => s3(document.activeElement) ? document.activeElement : null, l2 = (e11) => {
        n3 = e11, i3 = Date.now(), e11.blur(), window.focus(), e11.closest("[data-video-embed]")?.getAttribute("data-video-embed") !== "gated" || c2.isActive(eh) || c2({ id: eh, title: ea.X._({ id: "f0O-i-" }), status: "info", duration: 3e3, position: "bottom" });
      }, u2 = (e11) => {
        let r3;
        if ("Tab" !== e11.key) return;
        t3 = Date.now();
        let o3 = n3, s4 = !document.activeElement || document.activeElement === document.body;
        o3?.isConnected && Date.now() - i3 < 3e3 && (r3 = o3.getBoundingClientRect()).width > 0 && r3.right > 0 && r3.bottom > 0 && r3.left < window.innerWidth && r3.top < window.innerHeight && s4 && !e11.shiftKey && (e11.preventDefault(), n3 = null, c2.close(eh), o3.focus());
      }, d2 = () => {
        Date.now() - t3 < 500 || setTimeout(() => {
          let e11 = a3();
          e11 && !s3(document.fullscreenElement) && l2(e11);
        });
      }, f2 = () => {
        let e11 = document.fullscreenElement;
        if (s3(e11)) e11.focus();
        else {
          let e12 = a3();
          e12 && l2(e12);
        }
      };
      return window.addEventListener("keydown", u2, true), window.addEventListener("blur", d2), document.addEventListener("fullscreenchange", f2), () => {
        window.removeEventListener("keydown", u2, true), window.removeEventListener("blur", d2), document.removeEventListener("fullscreenchange", f2);
      };
    }, [e10, r2, o2, c2]), a2;
  }, ev = (t2) => {
    let n2 = new KeyboardEvent("keydown", { key: t2 });
    e.g.dispatchEvent(n2);
  }, ex = ({ shortcuts: e10 }) => (0, t.jsx)(i.f, { as: "span", color: "gray.400", ml: 2, children: e10.map((n2, r2) => (0, t.jsxs)(l.Fragment, { children: [n2, r2 === e10.length - 1 ? null : (0, t.jsx)(i.f, { fontSize: "11px", as: "span", color: "gray.500", mx: 1, children: "or" })] }, n2)) }), ey = ({ activeKey: e10, spotlightingByBlock: n2 }) => {
    let r2 = (0, k.g)(m.CM);
    return (0, t.jsx)(v.f, { children: (0, t.jsx)(g.f, { position: "absolute", bottom: 4, insetEnd: 6, zIndex: "sticky", children: (0, t.jsx)(ee.f, { gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(2, 1fr)", children: Object.values({ ArrowUp: { icon: eo.F_, label: (0, t.jsx)(s.O, { id: "VbggDE" }), ariaLabel: () => ea.X._({ id: "VbggDE" }), shortcuts: ["\u2191", "K"], key: "ArrowUp", onClick: () => {
      ev("ArrowUp");
    }, gridPos: [1, 2] }, ArrowLeft: { icon: eo.eI, label: "slide" === r2 ? (0, t.jsx)(s.O, { id: "Bi9a68" }) : (0, t.jsx)(s.O, { id: "fPaIbH" }), ariaLabel: () => "slide" === r2 ? ea.X._({ id: "Bi9a68" }) : ea.X._({ id: "fPaIbH" }), shortcuts: ["\u2190", "H"], key: "ArrowLeft", onClick: () => {
      ev("ArrowLeft");
    }, gridPos: [2, 1] }, ArrowDown: { icon: eo.FG, label: (0, t.jsx)(s.O, { id: "e3GOIZ" }), ariaLabel: () => ea.X._({ id: "e3GOIZ" }), shortcuts: ["\u2193", "J"], key: "ArrowDown", onClick: () => {
      ev("ArrowDown");
    }, gridPos: [2, 2] }, ArrowRight: { icon: eo.t6, label: "slide" === r2 ? (0, t.jsx)(s.O, { id: "78JEJ2" }) : (0, t.jsx)(s.O, { id: "-COkh8" }), ariaLabel: () => "slide" === r2 ? ea.X._({ id: "78JEJ2" }) : ea.X._({ id: "-COkh8" }), shortcuts: ["\u2192", "L"], key: "ArrowRight", onClick: () => {
      ev("ArrowRight");
    }, gridPos: [2, 3] }, Spotlight: { icon: eo.Hr, label: (0, t.jsx)(s.O, { id: "Xon9jp" }), ariaLabel: () => ea.X._({ id: "Xon9jp" }), shortcuts: ["S"], key: "S", onClick: () => {
      ev("s");
    }, gridPos: [1, 3] } }).map(({ gridPos: r3, icon: o2, label: s2, ariaLabel: a2, shortcuts: l2, key: c2, onClick: u2 }) => (0, t.jsx)(et.f, { gridColumn: r3[1], gridRow: r3[0], children: (0, t.jsx)(er.f, { hasArrow: true, placement: "top", label: (0, t.jsxs)(i.f, { whiteSpace: "nowrap", children: [s2, (0, t.jsx)(ex, { shortcuts: l2 })] }), children: (0, t.jsx)(en.f, { m: 1, shadow: "base", size: "md", variant: "S" == c2 && n2 ? "solid" : "plain", isActive: e10 === c2 || "S" === c2 && n2, onClick: u2, onMouseDown: (e11) => e11.preventDefault(), "aria-label": a2(), icon: (0, t.jsx)(es.f, { icon: o2 }) }) }) }, c2)) }) }) });
  };
  e.s(["B", 0, em, "v", 0, ey, "h", 0, eg], 246530);
  let eb = (0, l.memo)(() => {
    let e10 = (0, l.useRef)(null), n2 = (0, l.useRef)(false), r2 = (0, l.useRef)(false), i2 = (0, l.useRef)(null), o2 = (0, l.useRef)(false), { handlePresentNavigationEvent: s2 } = Z();
    return (0, x.f)((t2) => {
      let a2, l2 = () => {
        e10.current && (e10.current.disabled = !n2.current);
      }, c2 = () => {
        n2.current = false, l2();
      }, u2 = () => {
        clearTimeout(a2), a2 = setTimeout(() => {
          let e11 = (0, k.R)().getState(), t3 = (0, m.fc)(e11), i3 = (0, m.vN)(e11);
          r2.current || t3 || i3 ? u2() : (n2.current = true, l2());
        }, 2e3);
      }, d2 = () => {
        c2(), u2();
      };
      n2.current || (c2(), u2());
      let f2 = (e11) => {
        d2(), r2.current = R(e11.target);
      }, p2 = (e11) => {
        d2(), i2.current = { x: e11.clientX, y: e11.clientY }, o2.current = !!(0, m.fc)((0, k.R)().getState());
      }, h2 = (e11) => {
        d2();
        let n3 = i2.current;
        i2.current = null;
        let r3 = o2.current;
        if (o2.current = false, !t2 || 0 !== e11.button || n3 && Math.hypot(e11.clientX - n3.x, e11.clientY - n3.y) > 4 || (0, j.v)(t2.view)) return;
        let a3 = (0, k.R)().getState(), l3 = r3 || !!(0, m.fc)(a3), c3 = (0, m.vN)(a3);
        if (l3 || c3 || (0, m.oC)(a3)?.pos) return;
        let u3 = e11.target;
        !(u3 instanceof Element) || !u3.closest(".ProseMirror") || R(u3) || T(e11) || M(u3, I({ left: e11.clientX, top: e11.clientY }, t2.view)) || (e11.preventDefault(), e11.stopPropagation(), s2({ eventType: "arrowRight", method: "mouseClick" }));
      };
      return document.body.addEventListener("mousemove", f2), document.body.addEventListener("mousedown", p2), document.body.addEventListener("mouseup", h2), () => {
        document.body.removeEventListener("mousemove", f2), document.body.removeEventListener("mousedown", p2), document.body.removeEventListener("mouseup", h2), clearTimeout(a2);
      };
    }, [s2]), (0, t.jsx)(v.f, { children: (0, t.jsx)("style", { ref: e10, children: "html * { cursor: none!important}" }) });
  });
  eb.displayName = "PresentModeClickNavigation";
  var ek = e.i(721455), ej = e.i(285042), eS = e.i(704273), eC = e.i(897325), ew = e.i(524473);
  e.i(828525);
  var eE = e.i(876533), eO = e.i(98398), eT = e.i(218945);
  let eI = ({ children: e10, icon: n2, onClick: r2, shouldHide: i2 = false, ...o2 }) => i2 ? null : (0, t.jsx)(ej.f, { icon: n2, onClick: r2, ...o2, children: e10 }), eA = (0, l.forwardRef)(({ isOpen: e10, onClose: n2, readOnly: r2, clearPositioning: i2, rootStyles: o2 }, a2) => {
    let [c2, u2] = (0, l.useState)(null), d2 = (0, eC._)(a2, u2), { pos: f2, cardId: p2 } = (0, k.g)(m.mN), h2 = (0, k.g)(m.CM), g2 = q(), { editCardInPresentMode: x2 } = ed(), { handlePresentNavigationEvent: y2 } = Z(), b2 = (0, l.useRef)(void 0);
    (0, l.useEffect)(() => () => clearTimeout(b2.current), []);
    let j2 = (e11) => {
      n2(), clearTimeout(b2.current), b2.current = setTimeout(() => {
        y2({ eventType: e11, method: "buttonClick" });
      }, 100);
    }, S2 = (0, eT.C)(), C2 = (0, eu.f)((e11) => {
      g2 ? e11?.commands.turnOffSpotlight() : f2 ? e11?.commands.spotlightNodeAtPos(f2) : p2 && e11?.commands.spotlightNextBlock(), n2();
    });
    return (0, l.useEffect)(() => {
      c2?.parentElement?.addEventListener("contextmenu", (e11) => {
        e11.preventDefault(), e11.stopPropagation();
      });
    }, [c2]), (0, t.jsx)(v.f, { children: (0, t.jsx)(eE.f, { isDark: S2, children: (0, t.jsx)(ek.k, { isOpen: e10, closeOnBlur: false, isLazy: true, children: (0, t.jsxs)(eS.f, { onContextMenu: (e11) => {
      e11.preventDefault(), e11.stopPropagation();
    }, zIndex: "popover", ref: d2, rootProps: { style: o2 }, w: "260px", overflowY: "auto", onTransitionEnd: (t2) => {
      t2.target !== t2.currentTarget || e10 || i2();
    }, children: [(0, t.jsx)(eI, { "data-testid": "present-mode-menu-item-next", command: "\u2192", icon: (0, t.jsx)(es.f, { fixedWidth: true, icon: ew.t6 }), onClick: () => {
      j2("arrowRight");
    }, children: "slide" === h2 ? (0, t.jsx)(s.O, { id: "78JEJ2" }) : (0, t.jsx)(s.O, { id: "-COkh8" }) }), (0, t.jsx)(eI, { "data-testid": "present-mode-menu-item-previous", command: "\u2190", icon: (0, t.jsx)(es.f, { fixedWidth: true, icon: ew.eI }), onClick: () => {
      j2("arrowLeft");
    }, children: "slide" === h2 ? (0, t.jsx)(s.O, { id: "Bi9a68" }) : (0, t.jsx)(s.O, { id: "fPaIbH" }) }), (0, t.jsx)(eI, { "data-testid": "present-mode-menu-item-edit", command: (0, eO.e)("E"), shouldHide: r2, icon: (0, t.jsx)(es.f, { fixedWidth: true, icon: ew.j1 }), onClick: x2, children: "slide" === h2 ? (0, t.jsx)(s.O, { id: "vdNHA1" }) : (0, t.jsx)(s.O, { id: "XsOgPB" }) }), (0, t.jsx)(eI, { "data-testid": "present-mode-menu-item-spotlight", command: (0, eO.e)("S"), icon: (0, t.jsx)(es.f, { fixedWidth: true, icon: ew.UI }), onClick: C2, children: g2 ? (0, t.jsx)(s.O, { id: "CzYGrQ" }) : f2 ? (0, t.jsx)(s.O, { id: "LoLA00" }) : p2 ? (0, t.jsx)(s.O, { id: "X1FNEK" }) : null })] }) }) }) });
  });
  eA.displayName = "PresentModeContextMenuComponent";
  let eD = (0, l.memo)(eA);
  var e_ = e.i(560226);
  let eR = (0, e.i(358003).f)("div", { baseStyle: { fontSize: "0.24em", top: "50%", left: "50%", width: "100%", textAlign: "center", position: "absolute", transform: "translate(-50%, -50%)" } });
  eR.displayName = "CircularProgressLabel";
  var eM = e.i(148318), eP = e.i(826480), eL = e.i(182895), eF = e.i(259658), eU = e.i(457252), eN = e.i(896620), eB = e.i(182535), ez = e.i(564246), eG = e.i(823941), eX = e.i(239283), eH = e.i(413829), eW = e.i(85547);
  e.i(75524);
  var eq = e.i(353865), eV = e.i(803433);
  let e$ = { easeOutLinear: eV.b, easeOutSine: eV.$, easeOutCubic: eV.z, easeOutCirc: eV.G, easeOutQuad: eV.Z, easeOutQuart: eV.F, easeOutExpo: eV.N, bezierCustom1: (0, eG.default)(0.13, 0.97, 0.035, 0.73), bezierCustom2: (0, eG.default)(0.105, 1.15, 0.15, 0.355) }, eY = "down", eK = (e10) => e10 ? /* @__PURE__ */ new Date() - new Date(e10) : 1 / 0, eZ = () => {
    let e10 = (0, d.S)("debugLogging"), [n2, r2] = (0, l.useState)("easeOutExpo"), [i2, o2] = (0, l.useState)(1.5), [s2, a2] = (0, l.useState)(1200), { debugRef: c2, nextCardRef: u2, prevCardRef: f2, showNextCard: p2, showPrevCard: h2 } = ((e11) => {
      let t2 = (0, l.useMemo)(() => new eX.Lethargy(6, 120, 0.3, 150), []), { easing: n3 = "easeOutCubic", touchpadFactor: r3 = 1.5, triggerThreshold: i3 = 1200 } = e11 || {}, o3 = (0, N.a)("editor"), s3 = (0, k.g)(m.US), a3 = (0, l.useRef)(null), c3 = (0, l.useRef)(null), u3 = (0, l.useRef)(null), d2 = (0, l.useRef)(false), f3 = (0, l.useRef)(null), p3 = (0, l.useRef)(null), [h3, g3] = (0, l.useState)(false), [v3, y3] = (0, l.useState)(false), b3 = (0, l.useRef)({ counterTarget: 0, counterCurrent: 0, direction: eY }), j3 = (0, l.useCallback)(() => {
        if (!a3.current) return;
        let { counterTarget: e12 } = b3.current, t3 = e12 / i3 * 100, n4 = (t3 ?? 0) * 2.64, r4 = `${n4} ${264 - n4}`, o4 = a3.current.querySelector(".chakra-progress")?.lastElementChild, s4 = a3.current.querySelector(".chakra-progress__indicator");
        s4 && s4.setAttribute("stroke-dasharray", r4), o4 && (o4.innerHTML = `${t3.toFixed(0)}%`);
      }, [i3]), S3 = (0, l.useCallback)(() => {
        let e12 = u3.current, t3 = c3.current;
        if (!t3 || !e12) return;
        let r4 = e12.querySelector(".chakra-progress__indicator"), o4 = t3.querySelector(".chakra-progress__indicator");
        if (!r4 || !o4) return;
        let s4 = b3.current.counterCurrent / i3, a4 = (550 > eK(p3.current) ? 1 : s4 ?? 0) * 264, l2 = `${a4} ${264 - a4}`, d3 = Math.max(56 - 56 * e$[n3](Math.min(s4, 1)), 0);
        e12.style.transform = `translateY(${d3}px)`, t3.style.transform = `translateY(-${d3}px)`, o4.setAttribute("stroke-dasharray", l2), r4.setAttribute("stroke-dasharray", l2);
      }, [n3, i3]), C2 = (0, l.useCallback)(() => {
        let e12;
        if (d2.current) return;
        let t3 = (n4) => {
          let r4 = e12 ? n4 - e12 : 0;
          if (e12 = n4, 0.1 > Math.abs(b3.current.counterTarget - b3.current.counterCurrent)) {
            b3.current.counterCurrent = b3.current.counterTarget, S3(), d2.current = false;
            return;
          }
          b3.current.counterCurrent = (0, eV.h)(b3.current.counterCurrent, b3.current.counterTarget, (0, eH.default)(60 / (r4 ? 1e3 / r4 : 60) * 0.3, 0.3, 1)), S3(), requestAnimationFrame(t3);
        };
        requestAnimationFrame(t3);
      }, [S3]), w2 = (0, l.useCallback)(() => {
        b3.current.counterTarget = 0, g3(false), y3(false), j3(), C2();
      }, [C2, j3]);
      return (0, x.f)((e12) => {
        let n4, a4;
        if (!s3) return w2();
        let l2 = document.querySelector((0, eW.t)(s3));
        if (!l2) return w2();
        let d3 = (n5) => {
          if (n5.target.closest("[data-comments-wrapper]")) return;
          let s4 = t2.check(n5);
          if (null === u3.current || null === c3.current) return;
          let l3 = eK(f3.current);
          if (l3 < 500 || l3 < 1e3 && false === s4) return;
          let d4 = eK(p3.current);
          if (d4 < 500 || d4 < 1e3 && false === s4) return;
          let h5 = 0 === Math.abs(n5.deltaY) ? b3.current.direction : n5.deltaY > 0 ? eY : "up";
          if (!("down" === h5 ? o3.isAtBottom() : o3.isAtTop())) return;
          clearTimeout(a4);
          let m2 = n5.wheelDeltaY ? n5.wheelDeltaY === -3 * n5.deltaY : 0 === n5.deltaMode, v4 = Math.abs(void 0 !== n5.deltaY ? n5.deltaY : 40) * (m2 ? r3 : 1);
          if (h5 !== b3.current.direction) {
            b3.current.direction = h5, w2();
            return;
          }
          y3(h5 === eY), g3("up" === h5), b3.current.counterTarget += v4, b3.current.direction = h5, b3.current.counterTarget / i3 >= 1 ? (e12.commands.spotlightNextCard("up" === h5, "up" === h5 ? "bottom" : "top"), p3.current = +/* @__PURE__ */ new Date(), setTimeout(() => {
            w2(), j3();
          }, 250), setTimeout(() => {
            p3.current = null;
          }, 1e3)) : a4 = setTimeout(w2, 500), C2(), j3();
        }, h4 = () => {
          f3.current = +/* @__PURE__ */ new Date(), clearTimeout(n4), w2(), n4 = setTimeout(() => {
            f3.current = null;
          }, 1e3);
        };
        return l2.addEventListener("scroll", h4), l2.addEventListener("wheel", d3, { passive: true }), j3(), () => {
          l2.removeEventListener("scroll", h4), l2.removeEventListener("wheel", d3);
        };
      }, [t2, C2, n3, r3, i3, o3, j3, S3, w2, s3]), { debugRef: a3, nextCardRef: u3, prevCardRef: c3, showNextCard: v3, showPrevCard: h3 };
    })({ easing: n2, touchpadFactor: i2, triggerThreshold: s2 }), { prevCard: g2, nextCard: v2 } = (0, k.g)((e11) => {
      let t2 = (0, m.US)(e11) || "", n3 = (0, m.WM)(e11), r3 = Object.keys((n3.parents[t2] || []).reduce((e12, t3) => e12[t3], n3.tree)), i3 = null, o3 = null;
      return r3.forEach((e12, s3) => {
        if (e12 !== t2) return;
        let a3 = n3.parents[t2];
        0 === s3 ? a3.length && (i3 = { cardId: a3[a3.length - 1], isSibling: false }) : i3 = { cardId: r3[s3 - 1], isSibling: true }, s3 === r3.length - 1 ? a3.length && (o3 = { cardId: a3[a3.length - 1], isSibling: false }) : o3 = { cardId: r3[s3 + 1], isSibling: true };
      }), { prevCard: i3, nextCard: o3 };
    }, H.default), y2 = v2?.cardId, b2 = g2?.cardId, j2 = (0, ez.f)(), S2 = (0, l.useMemo)(() => {
      let e11 = null, t2 = null;
      return j2.doc.descendants((n3) => !(0, eq.U)(n3) || (n3.attrs.id === b2 ? e11 = n3 : n3.attrs.id === y2 && (t2 = n3), !!(!e11 && b2) || !!(!t2 && y2))), { prev: e11, next: t2 };
    }, [j2, y2, b2]);
    return (0, t.jsxs)(t.Fragment, { children: [e10 && (0, t.jsx)(eQ, { ref: c2, setEasing: r2, setTouchpadFactor: o2, setTriggerThreshold: a2 }), (0, t.jsx)(eJ, { ref: f2, direction: "up", node: S2.prev, enabled: h2, offset: 16 }), (0, t.jsx)(eJ, { ref: u2, direction: "down", node: S2.next, enabled: p2, offset: 24 })] });
  }, eQ = l.default.forwardRef(({ setEasing: e10, setTouchpadFactor: o2, setTriggerThreshold: s2 }, a2) => (0, t.jsxs)(r.f, { position: "absolute", alignItems: "center", bg: "gray.50", left: 2, bottom: 16, zIndex: "overlay", borderRadius: "md", border: "solid 2px var(--chakra-colors-trueblue-300)", p: 1, children: [(0, t.jsxs)(ek.k, { closeOnSelect: false, children: [(0, t.jsx)(eM.f, { as: n.f, colorScheme: "trueblue", children: "Options" }), (0, t.jsxs)(eS.f, { minWidth: "240px", children: [(0, t.jsx)(eN.f, { label: "How much total scrolling work do we need to do to trigger next/prev card?", placement: "right", children: (0, t.jsxs)(i.f, { color: "gray", fontSize: "sm", fontWeight: "600", ml: 2, pb: 2, children: ["Scroll Threshold", " ", (0, t.jsxs)("i", { children: ["(default=", 1200, ")"] })] }) }), (0, t.jsxs)(eU.a, { defaultValue: 1200, min: 100, max: 1e4, precision: 0, step: 100, onChange: (e11, t2) => s2(t2), children: [(0, t.jsx)(eU.M, {}), (0, t.jsxs)(eU.k, { children: [(0, t.jsx)(eU.Z, {}), (0, t.jsx)(eU.I, {})] })] }), (0, t.jsx)(eP.f, {}), (0, t.jsx)(eN.f, { label: "How much extra weight do we give to touchpad scroll events?", placement: "right", children: (0, t.jsxs)(i.f, { color: "gray", fontSize: "sm", fontWeight: "600", ml: 2, pb: 2, children: ["Touchpad Multiplier", " ", (0, t.jsxs)("i", { children: ["(default=", 1.5, ")"] })] }) }), (0, t.jsxs)(eU.a, { defaultValue: 1.5, min: 1, max: 10, precision: 1, step: 0.1, onChange: (e11, t2) => o2(t2), children: [(0, t.jsx)(eU.M, {}), (0, t.jsxs)(eU.k, { children: [(0, t.jsx)(eU.Z, {}), (0, t.jsx)(eU.I, {})] })] }), (0, t.jsx)(eP.f, {}), (0, t.jsxs)(eF.f, { defaultValue: "easeOutExpo", title: "Easing (of peek element)", type: "radio", onChange: (t2) => e10(t2), children: [(0, t.jsx)(eL.f, { value: "easeOutLinear", children: "easeOutLinear" }), (0, t.jsx)(eL.f, { value: "easeOutSine", children: "easeOutSine" }), (0, t.jsx)(eL.f, { value: "easeOutCubic", children: "easeOutCubic" }), (0, t.jsx)(eL.f, { value: "easeOutCirc", children: "easeOutCirc" }), (0, t.jsx)(eL.f, { value: "easeOutQuad", children: "easeOutQuad" }), (0, t.jsx)(eL.f, { value: "easeOutQuart", children: "easeOutQuart" }), (0, t.jsx)(eL.f, { value: "easeOutExpo", children: "easeOutExpo" }), (0, t.jsx)(eL.f, { value: "bezierCustom1", children: "bezierCustom1" }), (0, t.jsx)(eL.f, { value: "bezierCustom2", children: "bezierCustom2" })] })] })] }), (0, t.jsx)(r.f, { ref: a2, direction: "column", alignItems: "center", width: "85px", ml: 1, sx: { ".chakra-progress__indicator": { transition: "none !important", opacity: 1 } }, children: (0, t.jsx)(e_.f, { value: 40, color: "trueblue.500", children: (0, t.jsx)(eR, {}) }) })] }));
  eQ.displayName = "PeekDebugger";
  let eJ = l.default.forwardRef(({ direction: e10, enabled: n2, node: o2, offset: s2 }, a2) => {
    let [c2, u2] = (0, l.useState)(false), [d2, f2] = (0, l.useState)(o2);
    (0, l.useEffect)(() => {
      u2(true);
      let e11 = setTimeout(() => {
        u2(false), f2(o2);
      }, 550);
      return () => {
        clearTimeout(e11);
      };
    }, [o2]);
    let p2 = (0, l.useMemo)(() => d2 ? (0, eB.getCardTitle)(d2.toJSON()) : "", [d2]), h2 = !!d2;
    return (0, t.jsx)(r.f, { ref: a2, pointerEvents: "none", position: "absolute", justifyContent: "center", width: "100%", zIndex: "overlay", top: "up" === e10 ? `${s2}px` : "inherit", bottom: "down" === e10 ? `${s2}px` : "inherit", children: (0, t.jsxs)(r.f, { bg: "gray.50", borderRadius: "md", boxShadow: "md", h: "40px", maxWidth: "450px", justifyContent: "center", opacity: +!!n2, transition: "opacity 300ms ease-out", textAlign: "center", alignItems: "center", direction: "row", px: 2, sx: { ".chakra-progress__indicator": { transition: "none !important", opacity: 1 } }, children: [(0, t.jsx)(e_.f, { display: h2 ? "block" : "none", color: "trueblue.500", size: "20px", thickness: "16px", children: (0, t.jsx)(eR, { visibility: c2 ? "visible" : "hidden", children: (0, t.jsx)(es.f, { icon: ew.BV, fontSize: "14px", style: { color: "var(--chakra-colors-gray-50)", backgroundColor: "var(--chakra-colors-trueblue-500)", borderRadius: "10px" } }) }) }), h2 || "up" !== e10 ? h2 || "down" !== e10 ? null : (0, t.jsx)(es.f, { icon: ew.R2, size: "xs", color: "var(--chakra-colors-gray-600)" }) : (0, t.jsx)(es.f, { icon: ew.mm, size: "xs", color: "var(--chakra-colors-gray-600)" }), (0, t.jsx)(r.f, { width: 1 }), (0, t.jsx)(i.f, { noOfLines: 1, textOverflow: "ellipsis", overflowX: "hidden", fontSize: "md", color: h2 ? "gray.700" : "gray.600", px: 2, children: h2 ? p2 : "down" === e10 ? "End of presentation" : "Start of presentation" })] }) });
  });
  eJ.displayName = "PeekCardTab";
  var e0 = e.i(879075), e1 = e.i(609e3), e2 = e.i(723641), e4 = e.i(783197), e5 = e.i(581633), e3 = e.i(763498), e6 = e.i(597942);
  let e8 = (0, l.createContext)(null);
  function e7() {
    return (0, l.useContext)(e8);
  }
  e.s(["T", 0, function({ editor: e10, children: n2 }) {
    let [r2, i2] = (0, l.useState)(e10.state);
    return (0, l.useEffect)(() => {
      let t2 = () => {
        (0, l.startTransition)(() => {
          i2(e10.state.reconfigure({ plugins: e10.state.plugins.filter((e11) => !e11.spec.key || ![e5.f, e3.f, e6.t].includes(e11.spec.key)) }));
        });
      };
      return t2(), e10.on("update", t2), e10.on("selectionUpdate", t2), () => {
        e10.off("update", t2), e10.off("selectionUpdate", t2);
      };
    }, [e10]), (0, t.jsx)(e8.Provider, { value: r2, children: n2 });
  }, "b", 0, e7], 162306);
  var e9 = e.i(529232), te = e.i(208815), tt = e.i(431604), tn = e.i(86010), tr = e.i(828260);
  e.i(338812);
  var ti = e.i(431026), to = e.i(343857), ts = e.i(500446), ta = e.i(272690), tl = e.i(695026), tc = e.i(189938), tu = e.i(672887), td = e.i(315668), tf = e.i(85901);
  let tp = (0, l.createContext)(false), th = (0, l.createContext)({ onHoverStart: () => {
  }, onHoverEnd: () => {
  }, showPillId: null });
  function tm({ value: e10, children: n2 }) {
    return (0, t.jsx)(th.Provider, { value: e10, children: n2 });
  }
  function tg({ nodeProps: e10, children: n2, ...r2 }) {
    let i2 = e10.node.attrs.id, o2 = (0, l.useContext)(ty), s2 = (0, k.g)((e11) => e11.Cards.localCardTextMap[i2]?.hidden ?? false);
    return o2 ? (0, t.jsx)(e9.S, { nodeProps: e10, ...r2, children: n2 }) : s2 ? null : (0, t.jsx)(ty, { value: o2 + 1, children: (0, t.jsx)(tx, { cardId: i2, ...r2, children: (0, t.jsx)(e9.S, { nodeProps: e10, children: n2 }) }) });
  }
  let tv = (0, tl.l)(m.WM, tc.R, (e10, t2) => Object.keys(e10.tree).filter((e11) => !t2?.[e11]?.hidden));
  function tx({ children: e10, cardId: n2, ...i2 }) {
    let o2 = (0, k.g)(m.UK), { onHoverStart: s2, onHoverEnd: a2, showPillId: c2 } = (0, l.useContext)(th), d2 = (0, k.g)(m.US) ?? "", f2 = (0, k.g)(m.WM), p2 = (0, l.useMemo)(() => d2 ? f2.parents[d2] ?? [] : [], [f2.parents, d2]), h2 = (0, k.g)(tv), v2 = p2[0] ?? d2, x2 = h2.indexOf(v2), y2 = h2.indexOf(n2), b2 = (0, u.H)(m.Pz), { handlePresentNavigationEvent: j2 } = Z(), S2 = (0, l.useContext)(tp), C2 = (0, tu.f)(o2, false);
    return (0, t.jsx)(r.f, { flex: 1, minW: 0, borderRadius: "2px", h: S2 ? "16px" : "4px", transitionProperty: "all", transitionDuration: "normal", transitionTimingFunction: "ease-in-out", borderWidth: "1px", borderColor: c2 === n2 ? "var(--chakra-colors-blue-400)" : "transparent", onMouseEnter: () => {
      s2(n2);
    }, onMouseLeave: a2, onClick: () => {
      n2 && !b2 && j2({ eventType: "goToCard", method: "buttonClick", payload: { cardId: n2 } });
    }, cursor: "pointer", bg: y2 === x2 ? "var(--chakra-colors-blue-400)" : y2 < x2 ? "var(--chakra-colors-blue-300)" : "var(--chakra-colors-blue-100)", justifyContent: "center", alignItems: "flex-start", ...i2, children: c2 === n2 && (0, t.jsx)(g.f, { position: "absolute", transform: "translateY(calc(-100% - 6px))", w: "256px", h: "144px", boxSizing: "content-box", bg: "white", borderRadius: "md", shadow: "lg", border: "1px solid", borderColor: "gray.200", pointerEvents: "none", overflow: "hidden", zIndex: 11, children: (0, t.jsx)(r.f, { className: "progress-bar-card-preview", sx: td.f, css: { "--editor-width": "256px", "--editor-font-size": `calc(var(--editor-width) / ${tf.CONTENT_WIDTH_EM})`, "--thumbnail-min-height": "144px" }, justifyContent: "center", overflow: "hidden", bg: "gray.50", w: "100%", h: "100%", userSelect: "none", children: (0, t.jsx)(g.f, { sx: C2, w: "100%", h: "100%", minW: 0, minH: 0, overflow: "hidden", children: e10 }) }) }, n2) }, n2);
  }
  let ty = (0, l.createContext)(0);
  var tb = e.i(555145), tk = e.i(476116), tj = e.i(131254), tS = e.i(161385);
  class tC extends tS.f {
    throttled;
    constructor() {
      super(), this.throttled = (0, tj.default)((e10) => {
        this.emit("move", e10);
      }, 200, { leading: true });
    }
    setup() {
      document.addEventListener("mousemove", this.throttled);
    }
    teardown() {
      document.removeEventListener("mousemove", this.throttled);
    }
  }
  let tw = (0, tk.default)(() => new tC()), tE = (e10, t2 = false, n2) => {
    let r2 = tw(), [i2, o2] = (0, l.useState)(false), s2 = (0, l.useRef)(null), a2 = (0, l.useRef)(e10);
    return a2.current = e10, (0, l.useEffect)(() => {
      if (t2) return;
      let e11 = () => {
        null !== s2.current && (clearTimeout(s2.current), s2.current = null);
      }, i3 = () => {
        e11(), n2 && (s2.current = setTimeout(() => {
          o2(false), s2.current = null;
        }, n2));
      };
      i3();
      let l2 = r2.on("move", (e12) => {
        o2(a2.current(e12)), i3();
      });
      return () => {
        e11(), l2();
      };
    }, [r2, t2, n2]), i2;
  };
  function tO({ ref: e10, nodeProps: n2, children: r2, ...i2 }) {
    let o2 = (0, k.g)(m.US), [s2, a2] = (0, l.useState)(null), [c2, u2] = (0, l.useState)(false), d2 = (0, l.useRef)(null), f2 = (0, l.useMemo)(() => ({ onHoverStart: (e11) => {
      a2(e11), d2.current && clearTimeout(d2.current), d2.current = setTimeout(() => {
        u2(true);
      }, 200);
    }, onHoverEnd: () => {
      a2(null), u2(false), d2.current && (clearTimeout(d2.current), d2.current = null);
    }, showPillId: c2 ? s2 : null }), [s2, c2]), p2 = tE((e11) => window.innerHeight - e11.clientY < 50);
    return (0, t.jsx)(tm, { value: f2, children: (0, t.jsx)(tp.Provider, { value: p2, children: (0, t.jsx)(tb.f, { ref: e10, className: "doc-content-wrapper", "data-progress-bar": true, "data-print-hidden": true, position: "fixed", bottom: 0, insetStart: 0, w: "100vw", zIndex: 10, background: "blackAlpha.200", px: "6px", py: "2px", align: "end", spacing: "2px", opacity: +!!o2, transitionProperty: "opacity, height", transitionDuration: "normal", h: p2 ? "12px" : "6px", ...i2, children: r2 }) }) });
  }
  e.s(["f", 0, tE], 63884), e.s([], 726469);
  let tT = () => {
    let e10 = (0, l.useMemo)(() => ({ ...(0, e9.x)(), document: tO, card: tg, contributors: (0, e2.f)({ component: tr.h, extension: tn.f }), userMention: (0, e2.f)({ component: ts.z, extension: ts.j }), cardMention: (0, e2.f)({ component: ti.u, extension: ti.L }), docMention: (0, e2.f)({ component: ta.J, extension: to.f }), tableOfContents: (0, e2.f)({ component: tt.Y, extension: te.f }) }), []), n2 = (0, l.useMemo)(() => (0, e9.p)(), []), r2 = e7();
    return (0, t.jsx)(e4.s, { value: true, children: (0, t.jsx)(e0.f, { static: true, state: r2, nodeViewComponents: e10, markViewComponents: n2, editable: () => false, children: (0, t.jsx)(e1.g, {}) }) });
  }, tI = (0, a.default)("Esc");
  e.s(["f", 0, ({ showNavigationControls: e10 }) => {
    let [a2, g2] = (0, l.useState)(null), v2 = (0, u.H)(m.Pz), y2 = (0, u.H)(m.CM), b2 = (0, l.useRef)(v2), j2 = (0, u.p)(), S2 = (0, p.p)("edit"), C2 = (0, d.S)("presentModeCursor"), w2 = (0, u.H)(m.VA), E2 = eg({ enabled: !v2, setActiveKey: g2 });
    (() => {
      let e11 = (0, k.g)(m.tV), t2 = (0, k.g)(m.Kt), { handlePresentNavigationEvent: n2 } = Z(U.$.PRESENTER_VIEW_POPUP);
      (0, x.f)(() => {
        if (!e11) return;
        let r2 = ({ payload: e12 }) => {
          try {
            let { payload: r3 } = JSON.parse(e12), { action: i2, eventKey: o2, method: s2, toSessionId: a3, fromUserId: l2 } = r3;
            if (a3 !== t2?.sessionId || l2 !== t2?.id) return;
            switch (i2) {
              case "goToCard": {
                let { cardId: e13 } = r3;
                if (!e13) break;
                n2({ eventType: i2, eventKey: o2, method: s2, payload: { cardId: e13 } });
                break;
              }
              case "toggleSpotlight":
              case "arrowRight":
              case "arrowLeft":
              case "arrowDown":
              case "arrowUp":
              case "restart":
              case "toggleExpanded":
              case "cancelCurrentAction":
                n2({ eventType: i2, eventKey: o2, method: s2 });
                break;
              default:
                console.warn("[usePresenterViewMessages] Unknown message type", r3);
            }
          } catch (e13) {
            console.error("[usePresenterViewMessages] Error parsing message", e13);
          }
        };
        return e11.on("stateless", r2), () => {
          e11.off("stateless", r2);
        };
      }, [t2?.sessionId, t2?.id, n2, e11]);
    })();
    let { menuRef: O2, isPresentModeMenuOpen: T2, onPresentModeMenuClose: I2, menuRootStyles: A2, clearPositioning: D2 } = (({ enabled: e11 }) => {
      let t2 = (0, k.t)(), n2 = (0, l.useRef)(null), [r2, i2] = (0, l.useState)(false), [o2, s2] = (0, l.useState)([0, 0]), [a3, c2] = (0, l.useState)("bottom"), u2 = (0, k.g)(m.fc), d2 = (0, l.useCallback)(() => {
        i2(false), t2((0, m.oE)());
      }, [t2]), f2 = (0, l.useCallback)(() => {
        s2([0, 0]), c2("bottom");
      }, []), p2 = (0, l.useCallback)((e12) => {
        i2(true), s2(e12);
      }, []), h2 = (0, l.useCallback)((e12) => {
        e12.preventDefault(), p2([e12.clientX, e12.clientY]);
        let t3 = n2.current?.offsetHeight;
        if (null == t3) return;
        let r3 = window.innerHeight < e12.clientY + t3, i3 = e12.clientY < t3;
        r3 && !i3 ? c2("top") : r3 && i3 ? c2("center") : c2("bottom");
      }, [n2, p2]);
      (0, l.useEffect)(() => {
        u2 || i2(false);
      }, [u2]), (0, x.f)(() => {
        if (e11) return Q.T.on(Q.X.OPEN_PRESENT_MODE_CONTEXT_MENU, ({ e: e12, pos: n3, cardId: r3 }) => {
          h2(e12), t2((0, m.t$)({ pos: n3, cardId: r3 }));
        });
      }, [e11, h2, t2]);
      let g3 = (0, l.useMemo)(() => {
        let e12 = o2[1], t3 = n2.current?.offsetHeight, r3 = t3 ? window.innerHeight - (e12 + t3 + 8) : void 0, i3 = "center" === a3 && r3 ? `translateY(${r3}px)` : "top" === a3 ? "translateY(-100%)" : void 0;
        return { left: o2[0], top: o2[1], transform: i3, transformOrigin: "top" };
      }, [a3, o2]);
      return { menuRef: n2, isPresentModeMenuOpen: r2, onPresentModeMenuClose: d2, handleContextMenu: h2, menuRootStyles: g3, clearPositioning: f2 };
    })({ enabled: true });
    (0, l.useEffect)(() => (j2((0, m.Gw)({ isEditingInSlideView: false })), () => {
      j2((0, m.Gw)({ isEditingInSlideView: false }));
    }), [j2]), b2.current = v2, (0, l.useEffect)(() => f.f.on("keydown", "SLIDE_VIEW", (e11) => !!(b2.current && tI(e11)) && (j2((0, m.Gw)({ isEditingInSlideView: false })), e11.preventDefault(), true)), [j2]), (0, J.x)();
    let _2 = (0, h.f)("slide-view-portal");
    return (0, o.f)({ ref: O2, enabled: T2, handler(e11) {
      e11 instanceof MouseEvent && 2 !== e11.button && I2();
    } }), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(eD, { ref: O2, readOnly: !S2, isOpen: T2, onClose: I2, clearPositioning: D2, rootStyles: A2 }), _2 && (0, c.createPortal)((0, t.jsx)(eZ, {}), _2), (0, t.jsx)(tT, {}), (0, t.jsx)(r.f, { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", justify: "flex-end", children: (0, t.jsxs)(r.f, { bg: "gray.50", position: "fixed", bottom: 6, right: 6, p: 3, px: 6, justify: "flex-end", align: "center", opacity: +!!v2, pointerEvents: v2 ? "auto" : "none", transitionProperty: "opacity, transform", transitionDuration: "normal", transitionTimingFunction: "ease", transform: v2 ? "translate(0,0)" : "translate(0,100%)", borderRadius: "md", shadow: "md", zIndex: "overlay", children: [(0, t.jsx)(i.f, { size: "sm", marginEnd: 3, children: "slide" === y2 ? (0, t.jsx)(s.O, { id: "pTtJKd" }) : (0, t.jsx)(s.O, { id: "ITIiLD" }) }), (0, t.jsx)(n.f, { size: "sm", variant: "solid", onClick: () => j2((0, m.Gw)({ isEditingInSlideView: false })), children: (0, t.jsx)(s.O, { id: "DPfwMq" }) })] }) }), C2 && !v2 && (w2 ? (0, t.jsx)(eb, {}) : (0, t.jsx)(L, {})), e10 && (0, t.jsx)(ey, { activeKey: a2, spotlightingByBlock: E2 })] });
  }], 279776);
}, 783210, 816840, 305542, 393347, 810460, 901747, 742300, 757081, 321464, 188863, 69793, 930645, 372292, 922435, (e) => {
  "use strict";
  let t;
  var n = e.i(391398), r = e.i(969641), i = e.i(613616), o = e.i(147349), s = e.i(571838), a = e.i(524473), l = e.i(541075);
  e.i(828525);
  var c = e.i(876533), u = e.i(896620), d = e.i(358280), f = e.i(498817), p = e.i(198311), h = e.i(28561), m = e.i(191788), g = e.i(730943), v = e.i(248606), x = e.i(113953), y = e.i(325059), b = e.i(151345), k = e.i(418755), j = e.i(218945), S = e.i(49202), C = e.i(136484), w = e.i(64835), E = e.i(551880);
  e.i(910287);
  var O = e.i(88279), T = e.i(428683), I = e.i(892194), A = e.i(865080);
  e.i(197071);
  var D = e.i(879075), _ = e.i(609e3), R = e.i(144320);
  e.i(314572);
  var M = e.i(723641), P = e.i(717834), L = e.i(361183), F = e.i(422276), U = e.i(343829), N = e.i(817257), B = e.i(420241), z = e.i(869743), G = e.i(783197), X = e.i(710776);
  e.i(254884);
  var H = e.i(753801), W = e.i(671111), q = e.i(927835), V = e.i(162306), $ = e.i(529232), Y = e.i(85901), K = e.i(62446), Z = e.i(75524), Q = e.i(208815), J = e.i(431604), ee = e.i(86010), et = e.i(828260), en = e.i(49350);
  e.i(338812);
  var er = e.i(431026), ei = e.i(343857), eo = e.i(500446), es = e.i(272690), ea = e.i(579367), el = e.i(792565), ec = e.i(907839), eu = e.i(76688), ed = e.i(335799), ef = e.i(555145), ep = e.i(344233), eh = e.i(721455), em = e.i(148318), eg = e.i(285042), ev = e.i(704273), ex = e.i(918228), ey = e.i(887527), eb = e.i(408122);
  e.i(144786);
  var ek = e.i(849187), ej = e.i(47735);
  e.i(734710);
  var eS = e.i(78387), eC = e.i(468738), ew = e.i(909875), eE = e.i(516456), eO = e.i(261442), eT = e.i(382167), eI = e.i(620020), eA = e.i(814179), eD = e.i(950793), e_ = e.i(921679), eR = e.i(308822), eM = e.i(59554), eP = e.i(478795), eL = e.i(82050), eF = e.i(202593), eU = e.i(582276), eN = e.i(632560), eB = e.i(570203), ez = e.i(217268), eG = e.i(444577), eX = e.i(888919);
  e.i(566358);
  var eH = e.i(907648), eW = e.i(509510), eq = e.i(191261);
  let eV = (e10) => (0, X.D)((0, k.R)().getState()) ?? (0, Z.v)(e10.state.selection).id ?? (0, X.M)((0, k.R)().getState()), e$ = () => {
    let e10 = (0, k.g)(X.q), t10 = (0, k.g)(X.D), r2 = (0, k.g)(eL.o), i2 = (0, k.g)(eL.Q), o2 = (0, eP.n)(r2), s2 = (0, k.t)(), a2 = (0, k.Q)(), l2 = (0, eI.f)(), c2 = (0, eM.T)(), u2 = (0, k.g)(E.CM), f2 = (0, P.f)((t11, r3) => {
      let i3 = (0, Z.h)(t11, e10);
      if (!i3.length) return;
      let o3 = eR.y.from(i3);
      (0, eX.R)(o3, t11, r3, { closedSlice: true }) ? l2({ title: r3 ? "slide" === u2 ? (0, n.jsx)(d.O, { id: "_Oicsk", values: { 0: i3.length, 1: i3.length } }) : (0, n.jsx)(d.O, { id: "7hTdI_", values: { 0: i3.length, 1: i3.length } }) : "slide" === u2 ? (0, n.jsx)(d.O, { id: "qcA9Nt", values: { 0: i3.length, 1: i3.length } }) : (0, n.jsx)(d.O, { id: "DQH2o2", values: { 0: i3.length, 1: i3.length } }), status: "success", duration: 3e3, position: "top" }) : l2({ title: r3 ? "slide" === u2 ? (0, n.jsx)(d.O, { id: "1J4dKz" }) : (0, n.jsx)(d.O, { id: "rmpcvK" }) : "slide" === u2 ? (0, n.jsx)(d.O, { id: "05mJ2d" }) : (0, n.jsx)(d.O, { id: "l2WkoO" }), status: "error", duration: 3e3, position: "top" });
    }), p2 = (0, m.useCallback)(() => {
      f2(false);
    }, [f2]), h2 = (0, P.f)((t11) => {
      let n10 = (0, Z.h)(t11, e10);
      n10.length && c2(n10);
    }), g2 = (0, P.f)(function(t11, n10 = false) {
      if (!t11) return;
      let r3 = (0, X.p)((0, k.R)().getState());
      s2((0, X.H)()), t11.commands.deleteCardsById(e10, n10), (0, eN.S)(t11, r3);
    }), v2 = (0, P.f)((t11) => {
      if (0 === e10.length) return;
      let r3 = "";
      if (1 === e10.length) {
        let n10 = (0, Z.w)(t11, e10[0]);
        n10 && (r3 = (0, eD.getCardTitle)(n10.node.toJSON()) || "");
      }
      g2();
      let i3 = "slide" === u2 ? eb.X._({ id: "Q8iPQ1" }) : eb.X._({ id: "YTsmM8" }), o3 = r3 ? `"${r3}"` : i3, s3 = l2({ title: (0, n.jsxs)(ef.f, { children: [(0, n.jsx)(ey.f, { noOfLines: 1, children: "slide" === u2 ? (0, n.jsx)(d.O, { id: "4aw8uK", values: { 0: e10.length, displayTitle: o3, 1: e10.length } }) : (0, n.jsx)(d.O, { id: "BmhmB-", values: { 0: e10.length, displayTitle: o3, 1: e10.length } }) }), (0, n.jsx)(eT.f, { textDecoration: "underline", onClick: () => {
        (0, eA.j)(t11.state), l2.close(s3);
      }, children: (0, n.jsx)(d.O, { id: "9uI_rE" }) })] }), status: "info", duration: 3e3, position: "top" });
    }), x2 = (0, m.useCallback)(() => {
      0 !== e10.length && (f2(true), g2(true));
    }, [g2, f2, e10]), y2 = (0, P.f)((r3) => {
      if (0 === e10.length) return;
      let i3 = (0, Z.h)(r3, e10);
      if (i3.length) {
        let e11 = (0, Z.w)(r3, t10), o3 = e11 ? e11.pos + e11.node.nodeSize : r3.state.doc.content.size - 1, a3 = i3.map((e12) => {
          let t11 = (0, e_.default)(e12.toJSON()), n10 = (0, eH.B)(r3, t11);
          return (0, eG.j)(n10);
        }), c3 = (0, X.p)((0, k.R)().getState());
        r3.chain().insertContentAt(o3, a3, { updateSelection: false }).command(({ tr: e12 }) => {
          let t11 = (0, eW.V)(e12.doc.resolve(o3));
          return t11 && (e12 = e12.setSelection(t11)), true;
        }).run(), (0, eN.S)(r3, c3), s2((0, X.r)({ beforeCardId: e11?.node.attrs.id, cardCount: a3.length })), requestAnimationFrame(() => {
          r3.chain().selectInsideCardBody(o3).focus().scrollIntoView().run();
        }), l2({ title: "slide" === u2 ? (0, n.jsx)(d.O, { id: "46_CCw", values: { 0: i3.length, 1: i3.length } }) : (0, n.jsx)(d.O, { id: "DZjnD4", values: { 0: i3.length, 1: i3.length } }), status: "success", duration: 3e3, position: "top" });
      }
    }), b2 = (0, P.f)((e11) => {
      let t11 = eV(e11);
      t11 && (0, ez.G)(e11, { anchorCardId: t11, insertMethod: eS._.FILMSTRIP_CARD_MENU });
    }), j2 = (0, P.f)((e11, t11, n10 = eV(e11)) => (0, eU.f)(e11, t11, n10)), S2 = (0, P.f)(async (e11) => {
      let { cards: t11, sourceStylings: n10 } = await (0, eN.k)(e11);
      t11.length && (0, eN.b)({ editor: e11, cardContent: t11, sourceStylings: n10, insertPos: (0, eN.j)(e11), dispatch: s2, toast: l2 });
    }), C2 = (0, P.f)((t11, n10) => (0, eB.y)(t11, e10, n10));
    return { handleAddCard: j2, handleOpenCanvasAddCardModal: b2, handleCopy: p2, handleCopyCardsToDeck: h2, handleCut: x2, handleDelete: v2, handleDuplicate: y2, handleExport: (0, P.f)(() => {
      if (0 === e10.length) return;
      let t11 = (0, E.XR)(a2.getState()), n10 = e10.map((e11) => (t11.indexOf(e11) + 1).toString()).join(",");
      o2 && r2 && i2 ? s2((0, eF.W)({ file: r2, pageId: i2.id, panel: "sharing", subPanel: "export", source: "docMenuExport", context: { cardRangesInput: n10 } })) : eq.f.emit("openSharePanel", { view: "export", source: "docMenuExport", options: { cardRangesInput: n10 } });
    }), handleSetCardsBackground: C2, handlePaste: S2 };
  }, eY = (0, m.lazy)(() => e.A(632162).then((e10) => ({ default: e10.UnifiedBlockSearchPopover }))), eK = ({ onClose: e10, isDark: t10, viewPreference: o2, setViewPreference: s2, editor: c2, readOnly: f2, isBlockSearchOpen: p2, onBlockSearchOpenChange: h2, filmstripRef: g2 }) => {
    let v2 = "list" === o2, x2 = (0, k.g)(E.VA), y2 = (0, ek.S)("unifiedBlockSearch"), b2 = (0, k.g)(E.CM), { isEmbedded: S2 } = (0, j.L)(), { activeButtonColor: C2, inactiveButtonColor: w2, backgroundColor: O2, closeButtonColorScheme: T2 } = { backgroundColor: t10 ? "gray.600" : "gray.200", activeButtonColor: t10 ? "gray.50" : "trueblue.500", inactiveButtonColor: t10 ? "gray.50" : "gray.800", closeButtonColorScheme: t10 ? "gray" : "blackAlpha" }, A2 = (0, I.W)("deepocean.100", "elevation.6"), D2 = (0, eC.T)(), _2 = (0, m.useCallback)((e11) => () => {
      s2(e11), D2?.track(eS.o.FILMSTRIP_TOGGLE_VIEW, { view: e11 });
    }, [D2, s2]), { isOpen: R2, onClose: M2, onOpen: P2 } = (0, ej.f)({ id: "cardTemplatesModal" }), { recentlyUsedTemplates: L2, updateRecentlyUsedTemplateIds: F2 } = (0, eE.f)(), { handleAddCard: U2, handleOpenCanvasAddCardModal: N2 } = e$(), B2 = (0, m.useCallback)((e11) => {
      F2(e11), M2(), setTimeout(() => {
        U2(e11);
      }, 100);
    }, [U2, F2, M2]), z2 = (0, m.useCallback)(() => {
      h2(true), c2?.commands.blur(), D2?.track(eS.o.UNIFIED_BLOCK_SEARCH_OPENED, { source: "filmstrip" });
    }, [h2, c2, D2]);
    return (0, n.jsxs)(i.f, { flexDirection: "column", children: [(0, n.jsxs)(i.f, { p: "8px", pb: "2px", children: [(0, n.jsxs)(ef.f, { spacing: 0, bg: O2, p: 0.5, borderRadius: "3xl", borderWidth: "1px", borderColor: A2, children: [(0, n.jsx)(u.f, { label: (0, n.jsx)(d.O, { id: "Rv-zkJ" }), children: (0, n.jsx)(r.f, { size: "xs", variant: v2 ? "ghost" : "plain", color: v2 ? w2 : C2, onClick: _2("film"), "data-testid": "filmstrip-view-button", children: (0, n.jsx)(ef.f, { children: (0, n.jsx)(l.f, { icon: a.q9 }) }) }) }), (0, n.jsx)(u.f, { label: (0, n.jsx)(d.O, { id: "5NZpX8" }), children: (0, n.jsx)(r.f, { size: "xs", variant: v2 ? "plain" : "ghost", color: v2 ? C2 : w2, onClick: _2("list"), "data-testid": "list-view-button", children: (0, n.jsx)(ef.f, { children: (0, n.jsx)(l.f, { icon: a.JK }) }) }) })] }), (0, n.jsx)(u.f, { label: (0, n.jsx)(d.O, { id: "C8DFL7" }), shortcut: "Mod+\\", children: (0, n.jsx)(ep.f, { variant: "ghost", "aria-label": eb.X._({ id: "C8DFL7" }), "data-testid": "close-filmstrip-button", colorScheme: T2, isRound: true, size: "xs", icon: (0, n.jsx)(l.f, { icon: a.gP }), outlineOffset: "0px", marginInlineStart: "auto", onClick: (t11) => {
      t11.stopPropagation(), e10();
    }, onMouseDown: eO.E }) })] }), !f2 && (0, n.jsx)(ex.f, { px: 2, my: 2, spacing: 2, w: "0px", minW: "full", children: (0, n.jsxs)(i.f, { justify: "center", children: [(0, n.jsxs)(ed.f, { spacing: 0, isAttached: true, variant: "plain", size: "sm", flex: 1, minW: 0, children: [x2 ? (0, n.jsx)(u.f, { placement: "top", label: "slide" === b2 ? (0, n.jsx)(d.O, { id: "lNISTF" }) : (0, n.jsx)(d.O, { id: "RxFV0G" }), children: (0, n.jsx)(r.f, { flex: 1, minW: 0, leftIcon: (0, n.jsx)(l.f, { icon: a.$E }), onClick: N2, onMouseDown: eO.E, children: (0, n.jsx)(ey.f, { as: "span", isTruncated: true, children: (0, n.jsx)(d.O, { id: "rQOT2G" }) }) }) }) : y2 && c2 ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(r.f, { fontSize: "xs", px: 2, flex: 1, rightIcon: (0, n.jsx)(l.f, { icon: a.dH, size: "xs" }), onClick: z2, children: (0, n.jsx)(d.O, { id: "m16xKo" }) }), (0, n.jsx)(m.Suspense, { fallback: null, children: (0, n.jsx)(eY, { editor: c2, isOpen: p2, onOpenChange: h2, filmstripRef: g2, handleAddCard: U2 }) })] }) : (0, n.jsx)(u.f, { label: "slide" === b2 ? (0, n.jsx)(d.O, { id: "wEbM8-" }) : (0, n.jsx)(d.O, { id: "1q1-uV" }), children: (0, n.jsx)(r.f, { fontSize: "xs", px: 2, flex: 1, leftIcon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.$E }), onClick: () => U2({ source: "gammaLayout", templateId: "blankCard" }), children: (0, n.jsx)(d.O, { id: "isRobC" }) }) }), !x2 && (y2 ? (0, n.jsx)(u.f, { label: "slide" === b2 ? (0, n.jsx)(d.O, { id: "wEbM8-" }) : (0, n.jsx)(d.O, { id: "1q1-uV" }), children: (0, n.jsx)(ep.f, { "aria-label": "slide" === b2 ? eb.X._({ id: "wEbM8-" }) : eb.X._({ id: "1q1-uV" }), borderInlineStart: "none", icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.$E }), onClick: () => U2({ source: "gammaLayout", templateId: "blankCard" }), onMouseDown: eO.E }) }) : (0, n.jsxs)(eh.k, { children: [(0, n.jsx)(ep.f, { as: em.f, "aria-label": "slide" === b2 ? eb.X._({ id: "QkBflI" }) : eb.X._({ id: "JnVQWY" }), borderInlineStart: "none", width: "20px", icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.dH, size: "xs" }) }), (0, n.jsxs)(ev.f, { children: [!S2 && (0, n.jsx)(eg.f, { onClick: () => setTimeout(() => {
      U2({ source: "gammaLayout", templateId: "aiCardAfter" });
    }, 100), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.zz }), children: (0, n.jsx)(d.O, { id: "wTR0O5" }) }), (0, n.jsx)(eg.f, { onClick: P2, icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.cU }), children: (0, n.jsx)(d.O, { id: "VxveB1" }) })] })] }))] }), R2 && c2 && !x2 && (0, n.jsx)(ew.f, { editor: c2, onClose: M2, onTemplateSelect: B2, recentlyUsedTemplates: L2, insertionMode: "add", dataAttribute: { "data-filmstrip-modal": true } })] }) })] });
  };
  var eZ = e.i(826480), eQ = e.i(935020), eJ = e.i(847092), e0 = e.i(575084), e1 = e.i(98398), e2 = e.i(182535), e4 = e.i(189938), e5 = e.i(135594), e3 = e.i(256266), e6 = e.i(576897), e8 = e.i(406112), e7 = e.i(499210), e9 = e.i(549022), te = e.i(397068), tt = e.i(338538);
  let tn = ({ doc: e10, cardIds: t10, onSelect: r2, source: i2, onColorSelect: o2 }) => {
    let s2 = (0, k.g)(E.VA), a2 = (0, m.useMemo)(() => ((e11, t11) => {
      if (!e11 || !t11.length) return null;
      let n10 = t11.map((t12) => (0, Z.P)(e11, t12)?.node.attrs.container?.background), r3 = JSON.stringify(n10[0]);
      return n10.every((e12) => JSON.stringify(e12) === r3) ? n10[0] : null;
    })(e10, t10), [e10, t10]) ?? void 0, l2 = (0, te.L)(a2), c2 = a2?.token ?? null;
    return (0, n.jsx)(e9.f, { currentColor: l2?.type === "linear-gradient" ? null : (0, te.D)(a2) ?? null, onColorChange: (e11) => r2(e11 ? { type: tt.v.COLOR, color: { hex: e11 }, token: void 0 } : void 0), source: i2, onColorSelect: o2, includeGradients: true, onSelectGradient: (e11) => r2({ type: tt.v.GRADIENT, gradient: e11, token: void 0 }), currentThemeColor: l2, currentToken: s2 ? c2 : null, setToken: s2 ? (e11) => r2({ type: tt.v.COLOR, token: e11, color: void 0 }) : void 0, tokenContext: s2 ? "fill" : void 0 });
  };
  e.s(["f", 0, tn], 816840);
  let tr = ({ forceUpdate: e10, children: t10 }) => {
    let r2 = (0, m.useRef)(null);
    return (0, m.useEffect)(() => {
      let t11 = r2.current;
      if (!t11 || !e10) return;
      let n10 = new ResizeObserver(() => e10());
      return n10.observe(t11), () => n10.disconnect();
    }, [e10]), (0, n.jsx)(T.f, { ref: r2, children: t10 });
  }, ti = ({ doc: e10, onChange: t10, onDone: r2 }) => {
    let { isOpen: i2 } = (0, e7.h)(), { isOpen: o2, onOpen: s2, onClose: c2 } = (0, e8.f)(), u2 = () => {
      c2(), r2();
    }, f2 = (0, k.g)(X.q);
    return (0, n.jsx)(eh.k, { placement: "right-start", gutter: 4, isLazy: true, isOpen: o2 && i2, onOpen: s2, onClose: c2, children: ({ forceUpdate: r3 }) => (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(em.f, { as: eg.f, closeOnSelect: false, icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.nV }), "data-testid": "filmstrip-card-menu-item-background-color", children: (0, n.jsxs)(T.f, { display: "flex", alignItems: "center", justifyContent: "space-between", children: [(0, n.jsx)(d.O, { id: "MLZyiY" }), (0, n.jsx)(l.f, { icon: a.z1, size: "xs" })] }) }), (0, n.jsx)(eQ.f, { children: (0, n.jsx)(ev.f, { maxH: "calc(100vh - 16px)", overflowY: "auto", zIndex: "popover", "data-filmstrip-modal": true, children: (0, n.jsx)(tr, { forceUpdate: r3, children: (0, n.jsx)(tn, { doc: e10, cardIds: f2, onSelect: (e11) => {
      t10(e11), e11?.type === tt.v.GRADIENT && u2();
    }, onColorSelect: u2, source: "FilmstripCardColor" }) }) }) })] }) });
  }, to = ({ children: e10, icon: t10, onClick: r2, shouldHide: i2 = false, isDisabled: o2 = false, ...s2 }) => i2 ? null : (0, n.jsx)(eg.f, { icon: t10, onClick: r2, isDisabled: o2, ...s2, children: e10 }), ts = (0, m.memo)(({ isDark: e10 }) => (0, n.jsxs)(T.f, { as: "span", className: "fa-layers fa-fw", children: [(0, n.jsx)(l.f, { fixedWidth: true, icon: a.WQ }), (0, n.jsx)(l.f, { icon: e0.YH, transform: "shrink-4 right-6 down-4", color: "var(--menu-bg, white)" }), (0, n.jsx)(l.f, { icon: e0.YH, transform: "shrink-7 right-6 down-4" }), (0, n.jsx)(l.f, { icon: e0.$E, color: e10 ? "var(--chakra-colors-gray-700)" : "var(--chakra-colors-gray-50)", transform: "shrink-10 right-6 down-4" })] }));
  ts.displayName = "AddCardIcon";
  let ta = (0, m.forwardRef)(({ isOpen: e10, onClose: t10, readOnly: r2, clearPositioning: i2, rootStyles: o2, isDark: s2 }, c2) => {
    let u2 = (0, k.g)(eL.Q), f2 = (0, eI.f)(), p2 = (0, e5.J)(), h2 = (0, eM.r)(), { handleCopy: g2, handleDelete: v2, handleCut: x2, handleDuplicate: y2, handleAddCard: b2, handleExport: j2, handleCopyCardsToDeck: S2, handlePaste: w2, handleSetCardsBackground: O2 } = e$(), T2 = (0, k.g)(X.q), I2 = (0, k.g)(X.g), A2 = (0, k.g)(e4.a), D2 = (0, k.g)(E.CM), _2 = 1 === T2.length, R2 = (0, m.useMemo)(() => _2 ? (0, e6.H)({ cardId: T2[0], docId: u2?.id, isPresentMode: false }) : "", [u2?.id, _2, T2]), { onCopy: M2 } = (0, eJ.f)(R2), L2 = (0, m.useCallback)(() => {
      M2(), f2({ title: (0, n.jsx)(d.O, { id: "h5GS-N" }), status: "success", duration: 3e3, position: "top" });
    }, [M2, f2]), F2 = (0, V.b)(), U2 = (0, m.useMemo)(() => ((e11, t11, n10) => {
      if (0 === e11.length || !n10) return null;
      if (1 === e11.length) {
        let t12 = (0, Z.P)(n10, e11[0]);
        if (!t12) return null;
        {
          let e12 = (0, e2.getCardTitle)(t12.node.toJSON());
          return e12 || eb.X._({ id: "wja8aL" });
        }
      }
      return "slide" === t11 ? "Multiple slides selected" : "Multiple sections selected";
    })(T2, D2, F2.doc), [F2.doc, T2, D2]), N2 = (0, m.useMemo)(() => s2 ? { "--menu-bg": "var(--chakra-colors-gray-800)", "&:focus": { "--menu-bg": "var(--chakra-colors-gray-700)" } } : {}, [s2]), B2 = (0, C.p)("edit"), z2 = T2.every((e11) => A2?.[e11]), G2 = I2.every((e11) => A2?.[e11]), H2 = (0, P.f)((e11) => {
      let t11 = !z2;
      T2.forEach((n10) => {
        let r3 = (0, Z.w)(e11, n10);
        r3 && e11.commands.updateAttributesAtPos(r3.pos, { hidden: t11 });
      }), p2();
    });
    return (0, n.jsx)(eh.k, { isOpen: e10, onClose: t10, closeOnBlur: false, children: (0, n.jsx)(eQ.f, { appendToParentPortal: false, children: (0, n.jsxs)(ev.f, { className: "filmstrip-card-menu", onContextMenu: (e11) => {
      e11.preventDefault();
    }, zIndex: "popover", ref: c2, rootProps: { style: o2 }, w: "260px", overflowY: "auto", onTransitionEnd: () => {
      e10 || i2();
    }, children: [U2 && (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(ey.f, { ps: 3, color: s2 ? "gray.400" : "gray.600", noOfLines: 1, "data-testid": "filmstrip-card-menu-card-title", children: U2 }), (0, n.jsx)(eZ.f, {})] }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-cut", shouldHide: r2, command: (0, e1.e)("Mod+X"), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.Bq }), onClick: x2, children: (0, n.jsx)(d.O, { id: "cCd8Bs" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-copy", command: (0, e1.e)("Mod+C"), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.ci }), onClick: g2, children: (0, n.jsx)(d.O, { id: "he3ygx" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-paste", shouldHide: r2 || (0, e3.G)(), command: (0, e1.e)("Mod+V"), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.Ub }), onClick: w2, children: (0, n.jsx)(d.O, { id: "HzVv6g" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-duplicate", shouldHide: r2, command: (0, e1.e)("Mod+D"), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.vf }), onClick: y2, children: (0, n.jsx)(d.O, { id: "euc6Ns" }) }), h2 && (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-copy-to-deck", shouldHide: r2, icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.$P, flip: "horizontal" }), onClick: S2, children: (0, n.jsx)(d.O, { id: "IAsTWw" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-add-card", shouldHide: r2, icon: (0, n.jsx)(ts, { isDark: s2 }), onClick: () => {
      t10(), setTimeout(() => {
        b2({ source: "gammaLayout", templateId: "blankCard" });
      }, 150);
    }, sx: N2, children: (0, n.jsx)(d.O, { id: "L_4wuW" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-export-card", shouldHide: r2, icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.Hy }), onClick: j2, sx: N2, children: (() => {
      if (1 === T2.length) return "slide" === D2 ? eb.X._({ id: "rG-Jns" }) : eb.X._({ id: "RpQ78Q" });
      let e11 = T2.length;
      return "slide" === D2 ? eb.X._({ id: "-HVh2O", values: { selectedCount: e11 } }) : eb.X._({ id: "FJnOvt", values: { selectedCount: e11 } });
    })() }), (_2 || !r2) && (0, n.jsx)(eZ.f, {}), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-copy-link", shouldHide: !_2, icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.dl }), onClick: L2, children: "slide" === D2 ? (0, n.jsx)(d.O, { id: "0Juu05" }) : (0, n.jsx)(d.O, { id: "_jZsWI" }) }), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-hide-card", shouldHide: r2, isDisabled: !(B2 && (!G2 || z2 && G2)), icon: (0, n.jsx)(l.f, { fixedWidth: true, icon: z2 ? a.E2 : a.uu }), onClick: H2, children: z2 ? (0, n.jsx)(d.O, { id: "qO8Y6p" }) : (0, n.jsx)(d.O, { id: "vLyv1R" }) }), !r2 && (0, n.jsx)(ti, { doc: F2.doc, onChange: O2, onDone: t10 }), !r2 && (0, n.jsx)(eZ.f, {}), (0, n.jsx)(to, { "data-testid": "filmstrip-card-menu-item-delete", color: "red.500", icon: (0, n.jsx)(l.f, { icon: a.LT, fixedWidth: true }), onClick: v2, shouldHide: r2, children: (0, n.jsx)(d.O, { id: "cnGeoo" }) })] }) }) });
  });
  ta.displayName = "FilmstripCardMenuComponent";
  let tl = (0, m.memo)(ta);
  var tc = e.i(413829), tu = e.i(84723);
  let td = (0, m.memo)(({ onClose: e10, isDark: t10, isResizing: r2, setIsResizing: o2, side: s2 }) => {
    let { previewWidth: a2 } = (0, z.j)(), l2 = (0, m.useRef)(null), c2 = (0, m.useRef)(a2), u2 = (0, m.useRef)(null), d2 = (0, k.t)(), f2 = (0, m.useCallback)((t11) => {
      if (t11.preventDefault(), !l2.current || !c2.current || !u2.current) return;
      let { width: n10, x: r3 } = l2.current, i2 = (t11.clientX - r3) * ("left" === s2 ? 1 : -1);
      if (n10 + i2 <= 30) return void e10();
      let o3 = (0, tc.default)(n10 + i2, 90, 200);
      o3 !== c2.current && (c2.current = o3, u2.current.innerHTML = `
          .preview-card-wrapper,
          .filmstrip-text-nav-item {
            --editor-width: ${o3}px;
          }`);
    }, [e10, s2]), p2 = (0, tu.m)(f2, 30), h2 = (0, m.useCallback)((e11) => {
      e11.preventDefault(), l2.current = { x: e11.clientX, width: c2.current }, o2(true);
      let t11 = () => {
        l2.current = null, u2.current && (u2.current.innerHTML = ""), d2((0, X.E)({ width: c2.current })), document.removeEventListener("mousemove", p2), document.removeEventListener("mouseup", t11), requestAnimationFrame(() => {
          o2(false);
        });
      };
      document.addEventListener("mousemove", p2), document.addEventListener("mouseup", t11);
    }, [d2, o2, p2]);
    return (0, n.jsxs)(i.f, { className: "filmstrip-resizer", css: { "--resizer-width": "24px", "--resizer-offset": "4px", "--drag-handle-width": "4px" }, pos: "absolute", top: 0, bottom: 0, insetInlineEnd: "calc(var(--resizer-width) * -1 + var(--resizer-offset))", opacity: 0, w: "var(--resizer-width)", bg: t10 ? "whiteAlpha.200" : "blackAlpha.200", h: "100%", transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease", justify: "center", alignItems: "center", borderTopEndRadius: "md", borderBottomEndRadius: "md", boxShadow: "md", _hover: { cursor: "ew-resize" }, onMouseDown: h2, zIndex: x.i, children: [(0, n.jsx)("style", { ref: u2 }), (0, n.jsx)(T.f, { position: "relative", insetInlineStart: "calc(var(--resizer-offset) - (var(--drag-handle-width) / 2))", bg: "white", borderRadius: "full", w: "var(--drag-handle-width)", h: "40px", opacity: r2 ? 1 : 0.6, transitionProperty: "common", transitionDuration: "normal" })] });
  });
  td.displayName = "FilmstripResizer";
  var tf = e.i(227929);
  let tp = { x: -1, y: -1 };
  var th = e.i(781376), tm = e.i(15464), tg = e.i(853361);
  let tv = () => {
    let e10 = (0, tm.M)(), t10 = (0, k.g)((0, tg.W)("left")), { isEmbedded: n10 } = (0, j.L)(), r2 = !t10 && !n10;
    return { insetInlineStart: `calc(${e10}px + var(--chakra-space-2))`, transitionProperty: r2 ? "inset-inline-start" : void 0, transitionDuration: r2 ? `${th.X}ms` : void 0 };
  };
  var tx = e.i(835128), ty = e.i(979021), tb = e.i(647031);
  let tk = (0, ty.default)(tb.I, 200), tj = (0, m.createContext)({ cardRefs: /* @__PURE__ */ new Map(), cardInViewport: /* @__PURE__ */ new Map(), readOnly: false, isAnimating: false, onRearrange: () => {
  }, onDragStart: () => {
  }, onDragEnd: () => {
  }, onDrag: () => {
  }, onContextMenu: () => () => {
  }, firstFocusedCardId: null });
  function tS({ value: e10, children: t10 }) {
    return (0, n.jsx)(tj.Provider, { value: e10, children: t10 });
  }
  function tC() {
    return (0, m.useContext)(tj);
  }
  let tw = () => !!document.activeElement?.closest(x.R);
  e.s(["f", 0, tw], 305542);
  var tE = e.i(950094), tO = e.i(964872), tT = e.i(357126);
  class tI {
    constructor() {
      this.componentControls = /* @__PURE__ */ new Set();
    }
    subscribe(e10) {
      return this.componentControls.add(e10), () => this.componentControls.delete(e10);
    }
    start(e10, t10) {
      this.componentControls.forEach((n10) => {
        n10.start(e10.nativeEvent || e10, t10);
      });
    }
    cancel() {
      this.componentControls.forEach((e10) => {
        e10.cancel();
      });
    }
    stop() {
      this.componentControls.forEach((e10) => {
        e10.stop();
      });
    }
  }
  let tA = () => new tI();
  function tD() {
    return (0, tT.f)(tA);
  }
  e.s(["f", 0, tD], 393347);
  let t_ = (e10) => {
    try {
      return e10.panSession.history[0];
    } catch (e11) {
      console.error("[caught] getDraggingElementStartPoint", e11);
      return;
    }
  };
  var tR = e.i(470645), tM = e.i(548079);
  let tP = (0, m.createContext)(null);
  var tL = e.i(714517), tF = e.i(850710);
  let tU = (0, m.forwardRef)(function({ children: e10, as: t10 = "ul", axis: r2 = "y", onReorder: i2, values: o2, ...s2 }, a2) {
    let l2 = (0, tT.f)(() => p.f[t10]), c2 = [], u2 = (0, m.useRef)(false), d2 = (0, m.useRef)(null);
    (0, tM.k)(!!o2, "Reorder.Group must be provided a values prop", "reorder-values"), (0, m.useEffect)(() => {
      u2.current = false;
    });
    let f2 = { overflowAnchor: "none", ...s2.style };
    return (0, n.jsx)(l2, { ...s2, style: f2, ref: (e11) => {
      d2.current = e11, "function" == typeof a2 ? a2(e11) : a2 && (a2.current = e11);
    }, ignoreStrict: true, children: (0, n.jsx)(tP.Provider, { value: { axis: r2, groupRef: d2, registerItem: (e11, t11) => {
      let n10 = c2.findIndex((t12) => e11 === t12.value);
      -1 !== n10 ? c2[n10].layout = t11[r2] : c2.push({ value: e11, layout: t11[r2] }), c2.sort(tN);
    }, updateOrder: (e11, t11, n10) => {
      if (u2.current) return;
      let r3 = (function(e12, t12, n11, r4) {
        if (!r4) return e12;
        let i3 = e12.findIndex((e13) => e13.value === t12);
        if (-1 === i3) return e12;
        let o3 = r4 > 0 ? 1 : -1, s3 = e12[i3 + o3];
        if (!s3) return e12;
        let a3 = e12[i3], l3 = s3.layout, c3 = (0, tL.f)(l3.min, l3.max, 0.5);
        return 1 === o3 && a3.layout.max + n11 > c3 || -1 === o3 && a3.layout.min + n11 < c3 ? (0, tF.a)(e12, i3, i3 + o3) : e12;
      })(c2, e11, t11, n10);
      if (c2 !== r3) {
        u2.current = true;
        let e12 = [...o2];
        for (let t12 = 0; t12 < r3.length; t12++) if (c2[t12].value !== r3[t12].value) {
          let n11 = o2.indexOf(c2[t12].value), i3 = o2.indexOf(r3[t12].value);
          -1 !== n11 && -1 !== i3 && ([e12[n11], e12[i3]] = [e12[i3], e12[n11]]);
          break;
        }
        i2(e12);
      }
    } }, children: e10 }) });
  });
  function tN(e10, t10) {
    return e10.layout.min - t10.layout.min;
  }
  var tB = e.i(20086), tz = e.i(91956), tG = e.i(63120);
  let tX = /* @__PURE__ */ new Set(["auto", "scroll"]), tH = /* @__PURE__ */ new WeakMap(), tW = /* @__PURE__ */ new WeakMap(), tq = null;
  function tV(e10, t10) {
    let n10 = e10?.parentElement;
    for (; n10; ) {
      if ((function(e11, t11) {
        let n11 = getComputedStyle(e11), r2 = "x" === t11 ? n11.overflowX : n11.overflowY, i2 = e11 === document.body || e11 === document.documentElement;
        return tX.has(r2) || i2;
      })(n10, t10)) return n10;
      n10 = n10.parentElement;
    }
    return null;
  }
  function t$(e10, t10 = 0) {
    return (0, tB.f)(e10) ? e10 : (0, tz.f)(t10);
  }
  let tY = (0, m.forwardRef)(function({ children: e10, style: t10 = {}, value: r2, as: i2 = "li", onDrag: o2, onDragEnd: s2, layout: a2 = true, ...l2 }, c2) {
    let u2 = (0, tT.f)(() => p.f[i2]), d2 = (0, m.useContext)(tP), f2 = { x: t$(t10.x), y: t$(t10.y) }, h2 = (0, tG.f)([f2.x, f2.y], ([e11, t11]) => e11 || t11 ? 1 : "unset");
    (0, tM.k)(!!d2, "Reorder.Item must be a child of Reorder.Group", "reorder-item-child");
    let { axis: g2, registerItem: v2, updateOrder: x2, groupRef: y2 } = d2;
    return (0, n.jsx)(u2, { drag: g2, ...l2, dragSnapToOrigin: true, style: { ...t10, x: f2.x, y: f2.y, zIndex: h2 }, layout: a2, onDrag: (e11, t11) => {
      let { velocity: n10, point: i3 } = t11;
      x2(r2, f2[g2].get(), n10[g2]), (function(e12, t12, n11, r3) {
        if (!e12) return;
        tq = e12;
        let i4 = tV(e12, n11);
        if (!i4) return;
        let { amount: o3, edge: s3 } = (function(e13, t13, n12) {
          let r4 = t13.getBoundingClientRect(), i5 = "x" === n12 ? Math.max(0, r4.left) : Math.max(0, r4.top), o4 = "x" === n12 ? Math.min(window.innerWidth, r4.right) : Math.min(window.innerHeight, r4.bottom), s4 = e13 - i5, a4 = o4 - e13;
          if (s4 < 50) {
            let e14 = 1 - s4 / 50;
            return { amount: -25 * e14 * e14, edge: "start" };
          }
          if (a4 < 50) {
            let e14 = 1 - a4 / 50;
            return { amount: 25 * e14 * e14, edge: "end" };
          }
          return { amount: 0, edge: null };
        })(t12 - ("x" === n11 ? window.scrollX : window.scrollY), i4, n11);
        if (null === s3) {
          tW.delete(i4), tH.delete(i4);
          return;
        }
        let a3 = tW.get(i4), l3 = i4 === document.body || i4 === document.documentElement;
        if (a3 !== s3) {
          if (!("start" === s3 && r3 < 0 || "end" === s3 && r3 > 0)) return;
          tW.set(i4, s3);
          let e13 = "x" === n11 ? i4.scrollWidth - (l3 ? window.innerWidth : i4.clientWidth) : i4.scrollHeight - (l3 ? window.innerHeight : i4.clientHeight);
          tH.set(i4, e13);
        }
        if (o3 > 0) {
          let e13 = tH.get(i4);
          if (("x" === n11 ? l3 ? window.scrollX : i4.scrollLeft : l3 ? window.scrollY : i4.scrollTop) >= e13) return;
        }
        "x" === n11 ? l3 ? window.scrollBy({ left: o3 }) : i4.scrollLeft += o3 : l3 ? window.scrollBy({ top: o3 }) : i4.scrollTop += o3;
      })(y2.current, i3[g2], g2, n10[g2]), o2 && o2(e11, t11);
    }, onDragEnd: (e11, t11) => {
      if (tq) {
        let e12 = tV(tq, "y");
        e12 && (tW.delete(e12), tH.delete(e12));
        let t12 = tV(tq, "x");
        t12 && t12 !== e12 && (tW.delete(t12), tH.delete(t12)), tq = null;
      }
      s2 && s2(e11, t11);
    }, onLayoutMeasure: (e11) => {
      v2(r2, e11);
    }, ref: c2, ignoreStrict: true, children: e10 });
  });
  e.s(["Group", 0, tU, "Item", 0, tY], 741574);
  var tK = e.i(741574);
  e.s(["f", 0, tK], 810460);
  var tK = tK, tZ = e.i(966792), tQ = e.i(182895), tJ = e.i(259658);
  let t0 = ({ cardId: e10 }) => {
    let { _: t10 } = (0, d.z)(), r2 = (0, tO.r)((t11) => t11.offer?.cardIds[t11.offer.cardIds.length - 1] === e10 ? t11.offer.choice : null), i2 = (0, P.f)((e11, t11) => {
      (0, tO._)(e11, t11);
    });
    return r2 ? (0, n.jsx)(T.f, { position: "absolute", bottom: -2, insetInlineEnd: -2, zIndex: 2, onClick: (e11) => e11.stopPropagation(), onPointerDown: (e11) => e11.stopPropagation(), "data-testid": "filmstrip-paste-options", children: (0, n.jsxs)(eh.k, { isLazy: true, placement: "right-start", children: [(0, n.jsx)(u.f, { label: t10({ id: "AXGKFs" }), placement: "top", children: (0, n.jsx)(em.f, { as: ep.f, "aria-label": t10({ id: "AXGKFs" }), size: "xs", variant: "solid", borderWidth: "2px", borderColor: "white", boxShadow: "md", icon: (0, n.jsx)(l.f, { icon: a.Ub }) }) }), (0, n.jsx)(eQ.f, { children: (0, n.jsx)(ev.f, { children: (0, n.jsxs)(tJ.f, { type: "radio", value: r2, onChange: i2, children: [(0, n.jsxs)(tQ.f, { value: "destination", children: [(0, n.jsx)(l.f, { icon: a.Ub, fixedWidth: true }), " ", (0, n.jsx)(d.O, { id: "9Sr98b" })] }), (0, n.jsxs)(tQ.f, { value: "source", children: [(0, n.jsx)(l.f, { icon: a.IH, fixedWidth: true }), " ", (0, n.jsx)(d.O, { id: "Y1rOl9" })] })] }) }) })] }) }) : null;
  };
  var t1 = e.i(913689), t2 = e.i(842252), t4 = e.i(320012), t5 = e.i(707065);
  let t3 = "var(--chakra-colors-ultramarine-700)", t6 = (e10, t10, n10) => `color-mix(in srgb, ${e10} ${t10}%, ${n10})`, t8 = (t = t6("var(--chakra-colors-glacier-100)", 40, t3), t6(t, 30, "transparent")), t7 = `conic-gradient(${t8} 0%, var(--chakra-colors-blue-300) 15.8%, ${t3} 88%, ${t8} 100%)`, t9 = t5.q`
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
`, ne = ({ band: e10, delay: t10 }) => (0, n.jsx)(T.f, { position: "absolute", inset: 0, borderRadius: "inherit", overflow: "hidden", sx: { ...{ padding: `${e10}px`, WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", "@supports not ((mask-composite: exclude) or (-webkit-mask-composite: xor))": { display: "none" } }, containerType: "size" }, children: (0, n.jsx)(T.f, { position: "absolute", top: "50%", style: { left: "50%" }, w: "calc(100cqw + 100cqh)", aspectRatio: 1, transform: "translate(-50%, -50%)", sx: { background: t7, animation: `${t9} 7.5s linear infinite`, animationDelay: t10, "@media (prefers-reduced-motion: reduce)": { animation: "none" } } }) }), nt = (e10, t10, n10, r2) => t5.q`
  0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1.02); }
  50% { transform: translate(${e10}%, ${t10}%) rotate(${n10}deg) scale(${r2}); }
`, nn = [{ color: "var(--chakra-colors-blue-300)", shape: "ellipse 70% 28% at 15% 25%", s: 7.5, drift: nt(70, 34, 14, 1.5) }, { color: "var(--chakra-colors-blue-500)", shape: "ellipse 65% 26% at 85% 75%", s: 10.5, drift: nt(-66, -36, -18, 1.6) }, { color: "var(--chakra-colors-flamingo-100)", shape: "ellipse 55% 24% at 80% 15%", s: 8.8, drift: nt(-56, 44, 12, 1.45) }, { color: "var(--chakra-colors-seafoam-100)", shape: "ellipse 60% 24% at 20% 85%", s: 6.2, drift: nt(60, -42, -12, 1.55) }], nr = () => (0, n.jsx)(T.f, { position: "absolute", inset: 0, borderRadius: "inherit", overflow: "hidden", opacity: 0.68, children: nn.map((e10, t10) => {
    let r2;
    return (0, n.jsx)(T.f, { position: "absolute", inset: 0, sx: { background: `radial-gradient(${e10.shape}, ${r2 = t6(e10.color, 70, t3), t6(r2, 50, "transparent")} 0%, transparent 100%)`, filter: "blur(6px)", animation: `${e10.drift} ${e10.s}s ease-in-out infinite`, "@media (prefers-reduced-motion: reduce)": { animation: "none" } } }, t10);
  }) }), ni = ({ index: e10 }) => {
    let t10 = `-${0.1 * e10}s`;
    return (0, n.jsxs)(T.f, { "data-testid": "filmstrip-agent-editing-ring", "aria-hidden": true, position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", zIndex: 1, children: [(0, n.jsx)(nr, {}), (0, n.jsx)(T.f, { position: "absolute", inset: 0, borderRadius: "inherit", bg: "white", opacity: 0.4 }), (0, n.jsx)(T.f, { position: "absolute", inset: 0, borderRadius: "inherit", opacity: 0.5, filter: `blur(${2.2 * 0.75}px)`, children: (0, n.jsx)(ne, { band: 2.25, delay: t10 }) }), (0, n.jsx)(ne, { band: 0.75, delay: t10 })] });
  };
  e.s(["f", 0, ni], 901747);
  var no = e.i(457947), ns = e.i(275310), na = e.i(20189), nl = e.i(103104), nc = e.i(616267);
  let nu = p.f.create(T.f), nd = ({ status: e10, phase: t10 = null }) => {
    let r2 = (0, nc.f)(t10), i2 = (0, no.f)() ?? false, o2 = "editing" === e10, s2 = { duration: i2 ? 0 : ns.q, ease: "easeOut" }, a2 = (0, I.W)("blue.100", "blue.950"), c2 = (0, I.W)("white", "blue.950"), d2 = (0, I.W)("deepocean.100", "blue.950"), p2 = (0, I.W)("var(--chakra-colors-ultramarine-700)", "sky.200"), h2 = (0, I.W)("white", "deepocean.900"), m2 = (0, I.W)("blue.800", "blue.200"), g2 = eb.X._({ id: "E1LnCv", values: { AGENT_PROPER_NOUN: nl.Hq } });
    return (0, n.jsx)(u.f, { label: g2, placement: "top", isDisabled: o2, children: (0, n.jsx)(nu, { "data-testid": "filmstrip-agent-editing-status", initial: { opacity: 0, scale: ns.N }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, transition: { duration: i2 ? 0 : ns.e, ease: "easeOut" } }, transition: s2, "data-status": e10, position: "absolute", top: 1, insetEnd: 1, zIndex: 2, pointerEvents: o2 ? "none" : void 0, boxSize: "20px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "md", borderWidth: "1px", borderColor: o2 ? a2 : d2, bg: o2 ? a2 : c2, boxShadow: "md", overflow: "hidden", sx: { transition: `background-color ${ns.y}s ease, border-color ${ns.y}s ease`, "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, ...o2 ? { "aria-hidden": true } : { role: "img", "aria-label": g2 }, children: (0, n.jsx)(f.f, { mode: "wait", initial: false, children: (0, n.jsx)(nu, { display: "flex", alignItems: "center", justifyContent: "center", boxSize: o2 ? void 0 : "16px", bg: o2 ? void 0 : p2, borderRadius: "base", color: o2 ? m2 : h2, fontSize: o2 ? "10px" : "9px", initial: { opacity: 0, scale: ns.N }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: ns.N }, transition: s2, children: o2 && !r2 ? (0, n.jsx)(na.f, { size: 11 }) : (0, n.jsx)(l.f, { icon: o2 && r2 ? r2 : e0.zz }) }, o2 ? r2 ? `editing-${t10}` : "editing" : "done") }) }) });
  };
  e.s(["f", 0, nd], 742300);
  var nf = e.i(564246);
  let np = (e10) => {
    let { doc: t10 } = (0, nf.f)(), n10 = e10(), r2 = t10.content.firstChild;
    return (0, m.useMemo)(() => {
      let e11 = 1;
      for (let t11 = 0; t11 < r2.childCount; t11++) {
        if (e11 === n10) return t11 + 1;
        e11 += r2.child(t11).nodeSize;
      }
      return null;
    }, [r2, n10]);
  }, nh = p.f.create(T.f), nm = ({ shouldHide: e10, isDraggingCard: t10, isActive: r2, getPos: i2 }) => {
    let o2 = np(i2);
    return null === o2 ? null : (0, n.jsx)(f.f, { children: !e10 && !t10 && (0, n.jsx)(nh, { position: "absolute", exit: { opacity: 0 }, transition: { duration: 0.2 }, bottom: 1, insetStart: 1, boxSize: 5, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "base", boxShadow: "base", bg: r2 ? "var(--fs-item-active-card-number-background-color)" : "var(--fs-text-item-card-number-bg-color)", color: r2 ? "var(--fs-item-active-card-number-color)" : void 0, fontWeight: r2 ? 600 : void 0, children: (0, n.jsx)(ey.f, { fontSize: o2 >= 1e3 ? "0.5rem" : o2 >= 100 ? "0.6rem" : "xs", whiteSpace: "nowrap", children: o2 }) }, o2) });
  }, ng = ({ shouldHide: e10, cardId: t10, getPos: r2, hidden: o2, children: s2, firstFocusedCardId: a2 }) => {
    let l2 = (0, k.g)((e11) => (0, X.f)(e11, t10)), c2 = (0, k.g)((e11) => (0, E.mw)(e11)?.cardId === t10), u2 = a2 === t10, d2 = (0, t1.K)(t10), p2 = (0, k.g)((e11) => d2?.active ? (0, E.lE)(e11).get(t10) ?? 0 : 0), h2 = (0, t1.i)(t10, u2), g2 = (0, k.g)(eu.K), { isDragging: v2 } = (0, k.g)((e11) => (0, eu.J)(e11, t10)), x2 = (0, k.g)(E.rj).aspectRatio, y2 = x2 ? { aspectRatio: `${x2} / 1`, overflow: "hidden" } : void 0, b2 = (0, ek.S)("virtualizeFilmstrip"), { previewWidth: j2 } = (0, z.j)(), S2 = (0, m.useMemo)(() => ({ width: j2, height: x2 ? j2 / x2 : j2 * q.J }), [j2, x2]), { cardInViewport: C2 } = tC(), { inViewport: w2, ref: O2, dimensions: T2 } = (0, t4.f)({ dimensions: S2, initialInViewport: C2.get(t10) });
    (0, m.useEffect)(() => {
      void 0 !== w2 && C2.set(t10, w2);
    }, [C2, t10, w2]);
    let I2 = T2 && T2.height > 0 ? T2 : S2, A2 = b2 && !e10 && false === w2;
    return (0, n.jsxs)(i.f, { ref: O2, onClick: h2, boxShadow: l2 || c2 ? "var(--fs-nav-item-selected-box-shadow)" : u2 ? "var(--fs-nav-item-active-box-shadow)" : "var(--fs-item-box-shadow)", _hover: { boxShadow: l2 || c2 || u2 ? void 0 : "var(--fs-item-hover-box-shadow)" }, transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease-in-out", borderRadius: "sm", overflow: "hidden", position: "relative", display: e10 ? "none" : void 0, css: y2, children: [A2 ? (0, n.jsx)(t2.f, { dimensions: I2, disableSpinner: true, w: "var(--editor-width)" }) : (0, n.jsx)(q.o, { shouldFixHeight: !e10 && g2, hidden: o2, children: s2 }), d2?.active && (0, n.jsx)(ni, { index: p2 }), (0, n.jsx)(f.f, { children: (d2?.active || d2?.unseen) && (0, n.jsx)(nd, { status: d2.active ? "editing" : "done", phase: d2.phase }) }), (0, n.jsx)(nm, { shouldHide: e10, isDraggingCard: v2, isActive: u2, getPos: r2 })] });
  };
  var nv = e.i(703971);
  let nx = ({ cardId: e10, getPos: t10, readOnly: r2, hidden: o2 = false, firstFocusedCardId: s2 }) => {
    let c2 = np(t10), { title: u2 } = (0, nv.f)({ cardId: e10 }), f2 = (0, k.g)((t11) => (0, X.f)(t11, e10)), p2 = (0, k.g)((t11) => (0, E.mw)(t11)?.cardId === e10), h2 = s2 === e10;
    return (0, n.jsxs)(i.f, { className: "filmstrip-text-nav-item", w: "var(--editor-width)", justifyContent: "flex-start", fontSize: "xs", borderRadius: "base", overflow: "hidden", boxShadow: f2 || p2 ? "var(--fs-text-item-selected-box-shadow)" : h2 ? "var(--fs-text-item-active-box-shadow)" : "var(--fs-item-box-shadow)", transitionProperty: "common", transitionDuration: "normal", _hover: { ".filmstrip-text-item-number": { display: r2 ? void 0 : "none" }, ".filmstrip-text-drag-handle": { display: r2 ? void 0 : "block" }, ".filmstrip-text-item-number-container": { backgroundColor: h2 ? "var(--fs-item-active-card-number-hover-bg-color)" : "var(--fs-item-card-number-hover-bg-color)" }, ".filmstrip-text-item-title": { backgroundColor: h2 ? "var(--fs-text-item-active-hover-bg-color)" : "var(--fs-text-item-hover-bg-color)" } }, children: [(0, n.jsxs)(i.f, { className: "filmstrip-text-item-number-container", alignItems: "center", justifyContent: "center", w: 7, aspectRatio: 1, flexShrink: 0, bg: h2 ? "var(--fs-item-active-card-number-background-color)" : "var(--fs-text-item-card-number-bg-color)", color: h2 ? "var(--fs-item-active-card-number-color)" : void 0, transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease-in-out", children: [null !== c2 && (0, n.jsx)(T.f, { className: "filmstrip-text-item-number", w: 6, fontWeight: h2 ? 600 : void 0, fontSize: c2 >= 1e3 ? "0.6rem" : void 0, textAlign: "center", overflow: "hidden", whiteSpace: "nowrap", children: c2 }), (0, n.jsx)(T.f, { className: "filmstrip-text-drag-handle", display: "none", textAlign: "center", w: 6, fontSize: "md", _hover: { cursor: r2 ? "default" : "grab" }, children: (0, n.jsx)(l.f, { icon: a.SR }) })] }), (0, n.jsx)(i.f, { className: "filmstrip-text-item-title", "data-testid": "filmstrip-text-item-title", px: 2, py: 1, flex: 1, bg: h2 ? "var(--fs-text-item-active-bg-color)" : "var(--fs-text-item-bg-color)", alignItems: "center", overflow: "hidden", transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease-in-out", inert: true, opacity: o2 ? "0.4" : "1.0", children: (0, n.jsx)(ey.f, { noOfLines: 1, children: u2 || (0, n.jsx)(d.O, { id: "wja8aL" }) }) })] });
  }, ny = p.f.create(i.f), nb = (0, m.memo)(function({ cardId: e10, getPos: t10, children: r2 }) {
    let { onContextMenu: i2, firstFocusedCardId: o2, readOnly: s2 } = tC(), c2 = (0, k.g)((t11) => (0, X.f)(t11, e10)), [u2] = (0, el.j)(ec.f.filmstripViewPreference, "film"), d2 = "list" === u2, p2 = (0, k.t)(), h2 = (0, k.Q)(), { previewWidth: m2 } = (0, z.j)(), g2 = (0, y.i)() ? "50%" : "-50%", { displayBehavior: v2 } = (0, k.g)((t11) => (0, eu.J)(t11, e10)), x2 = (0, k.g)((t11) => (0, eu.f)(t11, e10)), b2 = "hidden" === v2, j2 = 1 === t10(), S2 = (0, P.f)((t11, n10) => {
      if (!e10) return;
      let r3 = n10.shiftKey, i3 = !r3 && (n10.metaKey || n10.ctrlKey);
      if (r3) p2((0, X.X)({ id: e10, currentFocusedCard: (0, Z.v)(t11.state.selection).id }));
      else if (i3) p2((0, X.o)({ id: e10 }));
      else {
        if ((0, eu.K)(h2.getState())) return;
        if (t11 && (0, E.DZ)(h2.getState())) {
          let n11 = (0, Z.P)(t11.state.doc, e10);
          (0, tb.I)({ cardId: e10, editor: t11, selectCard: false }), n11 && (0, tZ.D)(t11, n11.pos);
          return;
        }
        p2((0, X.e)({ id: e10 })), p2((0, E._r)({ attached: false })), t11 && (0, tb.I)({ cardId: e10, editor: t11, selectCard: true });
      }
    }), C2 = (0, k.g)(e4.a), w2 = C2?.[e10];
    return (0, n.jsxs)(T.f, { className: "filmstrip-item", "data-guider-highlight": "filmstrip-item", pos: "relative", pt: d2 ? void 0 : 1, mt: d2 ? j2 ? 1.5 : 3 : j2 ? void 0 : 2, onClick: S2, onContextMenu: i2(e10), cursor: "pointer", userSelect: "none", transitionProperty: "common", transitionDuration: "normal", display: b2 ? "none" : void 0, "data-filmstrip-selected": c2, "data-filmstrip-view": d2 ? "list" : "filmstrip", css: { "--editor-width": `${m2}px` }, children: [w2 && (0, n.jsx)(T.f, { pos: "absolute", top: "50%", insetInlineStart: d2 ? "calc(100% - 1rem)" : "50%", transform: `translate(${g2}, -50%)`, zIndex: "1", children: (0, n.jsx)(l.f, { opacity: 0.8, icon: a.uu }) }), (0, n.jsxs)(T.f, { children: [d2 && (0, n.jsx)(nx, { cardId: e10, getPos: t10, hidden: w2, readOnly: s2, firstFocusedCardId: o2 }), (0, n.jsx)(ng, { shouldHide: b2 || d2, cardId: e10, getPos: t10, hidden: w2, firstFocusedCardId: o2, children: r2 }), !s2 && !d2 && (0, n.jsx)(t0, { cardId: e10 }), (0, n.jsx)(f.f, { children: !!x2 && (0, n.jsx)(T.f, { position: "absolute", bottom: 0, insetInlineStart: 0, transform: `translate(${g2}, 50%)`, children: (0, n.jsx)(ny, { initial: { scale: 0.5, opacity: 0 }, exit: { scale: 0.5, opacity: 0 }, animate: { scale: 1, opacity: 1 }, h: 5, minW: 5, px: 1, borderRadius: "full", bg: "trueblue.300", color: "white", fontSize: "xs", fontWeight: 600, boxShadow: "sm", justify: "center", align: "center", children: (0, n.jsx)(ey.f, { children: x2 }) }, "badge-number") }) })] })] });
  });
  function nk({ nodeProps: e10, ref: t10, children: r2, ...i2 }) {
    let o2 = e10.node.attrs.id, s2 = e10.node.attrs.hidden, { cardRefs: a2 } = tC(), l2 = (0, m.useContext)(nj), c2 = (0, k.Q)(), u2 = (0, k.t)(), { readOnly: d2, onDrag: f2, onDragStart: p2, onDragEnd: h2, dragControls: g2 } = tC(), v2 = (0, P.f)((e11) => {
      p2();
      let t11 = (0, X.q)(c2.getState()), n10 = t11.includes(o2) ? t11 : [o2];
      u2((0, X.m)({ selectedCardIdsToDrag: n10 }));
      let r3 = e11.state.doc.content.firstChild.content.content.map((e12) => e12.attrs.id);
      u2((0, eu.C)({ cardIds: r3, leaderCardId: o2, selectedCardIds: n10 }));
    }), x2 = (0, C.p)("edit"), y2 = (0, k.g)(E.vN);
    return !s2 || y2 && x2 ? (0, n.jsx)(nj.Provider, { value: l2 + 1, children: 0 === l2 ? (0, n.jsx)(tK.Item, { ref: (e11) => {
      "function" == typeof t10 ? t10(e11) : t10 && (t10.current = e11), e11 ? a2.set(o2, e11) : a2.delete(o2);
    }, ...i2, className: (0, tR.f)("reorder-item", i2.className), drag: !d2 && "y", value: o2, transition: { duration: 0, ease: "linear" }, dragTransition: { bounceStiffness: 2e3, bounceDamping: 1e4 }, dragControls: g2, onDragStart: v2, onDragEnd: () => {
      setTimeout(() => {
        h2(), u2((0, eu.N)());
      });
    }, onDrag: f2, style: { ...i2.style, position: "relative", listStyle: "none" }, children: (0, n.jsx)(nb, { cardId: o2, getPos: e10.getPos, children: (0, n.jsx)($.S, { nodeProps: e10, children: r2 }) }) }) : (0, n.jsx)($.S, { nodeProps: e10, children: r2 }) }) : null;
  }
  let nj = (0, m.createContext)(0);
  var nS = tK;
  e.s(["f", 0, nS], 757081);
  var nS = tK, nC = e.i(672887);
  function nw({ ref: e10, nodeProps: t10, children: r2, ...i2 }) {
    let o2 = (0, k.g)(E.UK), s2 = (0, nC.f)(o2, false), a2 = (0, nf.f)(), l2 = (0, k.t)(), c2 = (0, m.useMemo)(() => a2.doc.firstChild?.content.content.map((e11) => e11.attrs.id) ?? [], [a2.doc.firstChild?.content.content]), { onRearrange: u2 } = tC(), d2 = (0, m.useCallback)((e11) => {
      l2((0, eu.n)({ reorderedCardIds: e11 })), u2();
    }, [l2, u2]);
    return (0, n.jsx)(T.f, { sx: s2, children: (0, n.jsx)(nS.Group, { ref: e10, ...i2, className: (0, tR.f)("doc-content-wrapper", i2.className), onReorder: d2, values: c2, axis: "y", children: r2 }) });
  }
  let nE = `data-${C.Z}`, nO = ({ onClose: e10, editor: t10, readOnly: r2, side: o2 }) => {
    let s2, a2, l2, c2, u2, d2, f2, p2, h2, g2, v2, j2, S2, C2 = (0, m.useMemo)(() => ({ ...(0, $.x)(), card: nk, document: nw, contributors: (0, M.f)({ component: et.h, extension: ee.f }), userMention: (0, M.f)({ component: eo.z, extension: eo.j }), cardMention: (0, M.f)({ component: er.u, extension: er.L }), docMention: (0, M.f)({ component: es.J, extension: ei.f }), tableOfContents: (0, M.f)({ component: J.Y, extension: Q.f }) }), []), w2 = (0, m.useMemo)(() => (0, $.p)(), []), O2 = (0, V.b)(), ed2 = (0, m.useRef)(O2);
    ed2.current = O2;
    let [ef2, ep2] = (0, m.useState)(false), [eh2, em2] = (0, m.useState)(O2), [eg2, ev2] = (0, m.useState)(false);
    eg2 && (0, F.o)(O2.doc.firstChild?.children.map((e11) => e11.attrs.id), eh2.doc.firstChild?.children.map((e11) => e11.attrs.id)) && (ev2(false), ep2(false));
    let ex2 = (0, W.g)(), [ey2, eb2] = (0, m.useState)(false), [ek2, ej2] = (0, el.j)(ec.f.filmstripViewPreference, "film"), eS2 = (0, m.useRef)(null);
    (0, m.useLayoutEffect)(() => {
      let e11 = eS2.current;
      return () => {
        let t11 = document.activeElement;
        t11 instanceof HTMLElement && e11?.contains(t11) && t11.blur();
      };
    }, []);
    let eC2 = (0, k.t)(), { menuRef: ew2, setMenuRef: eE2, isFilmstripCardMenuOpen: eO2, onFilmstripCardMenuClose: eT2, clearPositioning: eA2, handleContextMenu: eD2, menuRootStyles: e_2 } = (() => {
      let e11 = (0, y.i)(), t11 = (0, m.useRef)(null), [n10, r3] = (0, m.useState)(null), [i2, o3] = (0, m.useState)(false), [s3, a3] = (0, m.useState)(tp), l3 = (0, k.t)(), { position: c3, calculatePosition: u3 } = (0, tf.f)({ element: n10, position: s3, isRtl: e11 }), d3 = (0, m.useCallback)((e13) => {
        t11.current = e13, r3(e13), e13 && u3(e13);
      }, [u3]), f3 = (0, m.useCallback)(() => {
        o3(false);
      }, []), p3 = (0, m.useCallback)(() => {
        a3(tp);
      }, []);
      return { menuRef: t11, setMenuRef: d3, isFilmstripCardMenuOpen: i2, onFilmstripCardMenuClose: f3, handleContextMenu: (0, m.useCallback)((e13) => (t12) => {
        t12.preventDefault(), l3((0, X.n)({ id: e13 })), a3({ x: t12.clientX, y: t12.clientY }), o3(true);
      }, [l3]), menuRootStyles: (0, m.useMemo)(() => ({ position: "fixed", top: c3.y, left: c3.x }), [c3.x, c3.y]), clearPositioning: p3 };
    })(), { scrollerRef: eR2, onScroll: eM2, dragControls: eP2, onDrag: eL2, onDragStart: eF2, onDragEnd: eU2 } = (s2 = tD(), a2 = (0, m.useRef)(null), l2 = (0, m.useRef)(void 0), c2 = (0, m.useRef)(void 0), u2 = (0, m.useRef)(void 0), d2 = (0, m.useCallback)((e11) => {
      if (!u2.current) return;
      let t11 = t_(u2.current), n10 = e11.target;
      if (!t11 || !n10 || void 0 === l2.current || void 0 === c2.current) return;
      let r3 = n10.scrollTop - l2.current.top;
      t11.y = c2.current - r3;
    }, []), f2 = (0, m.useCallback)((e11, t11) => {
      let n10 = a2.current;
      if (!n10) return;
      let r3 = n10.getBoundingClientRect(), i2 = t11.point.y, o3 = e11.target;
      if (!(o3 instanceof Element)) return;
      let s3 = o3.closest("[draggable]"), c3 = s3?.parentElement;
      c3 && (i2 < r3.top + 25 && (s3 !== c3.firstElementChild || n10.scrollTop > 0) ? n10.scrollTop -= 5 : i2 > r3.bottom - 25 && n10.scrollTop + r3.height < (l2.current?.height ?? n10.scrollHeight) && (n10.scrollTop += 5));
    }, []), p2 = (0, m.useCallback)(() => {
      let e11 = a2.current, t11 = ((e13) => {
        try {
          return Array.from(e13.componentControls).find((e14) => e14.isDragging);
        } catch (e14) {
          console.error("[caught] findDraggingElementControls", e14);
          return;
        }
      })(s2);
      if (!e11 || !t11) return;
      let n10 = e11.getBoundingClientRect().height;
      e11.style.height = `${n10}px`, u2.current = t11, l2.current = { top: e11.scrollTop, height: e11.scrollHeight };
      let r3 = t_(t11);
      r3 && (c2.current = r3.y);
    }, [s2]), h2 = (0, m.useCallback)(() => {
      l2.current = void 0, c2.current = void 0, u2.current = void 0, a2.current && (a2.current.style.height = "");
    }, []), { scrollerRef: a2, onScroll: d2, dragControls: s2, onDrag: f2, onDragStart: p2, onDragEnd: h2 });
    g2 = (0, k.Q)(), v2 = (0, eI.f)(), j2 = (0, k.t)(), S2 = (0, k.g)(E.DZ), (0, tx.f)((e11) => {
      let t11 = (t12) => {
        let n10 = g2.getState();
        if (!e11 || !tw() || !(0, E.vN)(n10) || S2) return;
        let r3 = (0, tE.Y)(t12, e11);
        if (!r3) return;
        let i2 = (0, eN.y)(r3);
        i2.length && (t12.preventDefault(), (0, eN.b)({ editor: e11, cardContent: i2, insertPos: (0, eN.j)(e11), dispatch: j2, toast: v2, sourceStylings: (0, tO.g)(t12.clipboardData?.getData("text/html")) }));
      };
      return document.addEventListener("paste", t11), () => {
        document.removeEventListener("paste", t11);
      };
    }, [j2, S2, g2, v2]), (({ isFocused: e11, readOnly: t11 }) => {
      let { handleCopy: n10, handleDelete: r3, handleCut: i2, handleDuplicate: o3 } = e$(), s3 = (0, k.t)(), a3 = (0, k.Q)(), l3 = (0, k.g)(eu.K);
      (0, tx.f)((c3) => b.f.on("keydown", "FILMSTRIP", (u3) => {
        let { id: d3 } = (0, Z.v)(c3.state.selection);
        if (!e11 || c3.view.hasFocus() || document.activeElement instanceof Element && document.activeElement.closest('[role="menu"], [role="listbox"], [role="dialog"]')) return false;
        let f3 = (0, X.q)(a3.getState()).length > 0;
        switch (u3.key) {
          case "Escape":
            if (l3) return s3((0, eu.N)()), true;
            return false;
          case "Backspace":
          case "Delete":
            if (!t11 && f3) return r3(), true;
            return false;
          case "a":
          case "A":
            if (u3.ctrlKey || u3.metaKey) return u3.preventDefault(), s3((0, X.B)({ currentFocusedCard: d3 })), true;
            return false;
          case "c":
          case "C":
            if (u3.ctrlKey || u3.metaKey) return u3.preventDefault(), n10(), true;
            return false;
          case "d":
          case "D":
            if (!t11 && (u3.ctrlKey || u3.metaKey) && f3) return u3.preventDefault(), o3(), true;
            return false;
          case "x":
          case "X":
            if (!t11 && (u3.ctrlKey || u3.metaKey)) return u3.preventDefault(), i2(), true;
            return false;
          case "ArrowDown": {
            u3.preventDefault(), s3((0, X.K)({ direction: "down", withShift: u3.shiftKey, currentFocusedCard: d3 }));
            let e13 = (0, X.q)(a3.getState())[0];
            return !u3.shiftKey && c3 && e13 && ((0, tb.W)(c3, e13), tk({ cardId: e13, editor: c3, selectCard: true }), s3((0, E._r)({ attached: false }))), true;
          }
          case "ArrowUp": {
            u3.preventDefault(), s3((0, X.K)({ direction: "up", withShift: u3.shiftKey, currentFocusedCard: d3 }));
            let e13 = (0, X.q)(a3.getState())[0];
            return !u3.shiftKey && c3 && e13 && ((0, tb.W)(c3, e13), tk({ cardId: e13, editor: c3, selectCard: true }), s3((0, E._r)({ attached: false }))), true;
          }
          default:
            return false;
        }
      }), [s3, e11, l3, r3, n10, o3, i2, t11, a3]);
    })({ isFocused: ey2, readOnly: r2 }), (0, A.f)({ ref: eS2, handler(e11) {
      let t11 = e11.target;
      !(t11 instanceof Element) || ew2.current && ew2.current.contains(t11) || t11.closest?.("[data-filmstrip-modal]") || (eO2 && eT2(), eb2(false), eC2((0, X.F)()));
    } });
    let eB2 = (0, I.W)("gray.700", "gray.200"), { colorMode: ez2 } = (0, I.w)(), eG2 = "dark" === ez2, [eX2, eH2] = (0, m.useState)(false), [eW2, eq2] = (0, m.useState)(false), { width: eV2 } = (0, z.j)(), [eY2, eZ2] = (0, m.useState)(false), eQ2 = (0, H.a)("filmstrip");
    (0, m.useEffect)(() => {
      eQ2.setScrollSelector(x.e);
    }, [eQ2]);
    let eJ2 = (0, en.t)(), e02 = tv(), e12 = (0, U.f)(), e22 = !!eJ2.src && !e12, { id: e42 } = r2 ? { id: null } : (0, Z.v)(O2.selection), e52 = (0, m.useRef)(/* @__PURE__ */ new Map()).current, e32 = (0, m.useRef)(/* @__PURE__ */ new Map()).current, e62 = (0, k.g)(E.XR);
    (0, m.useEffect)(() => {
      let e11 = new Set(e62);
      e32.forEach((t11, n10) => {
        e11.has(n10) || e32.delete(n10);
      });
    }, [e32, e62]), (({ selection: e11, isAnimating: t11, cardRefs: n10 }) => {
      let r3 = (0, H.a)("filmstrip"), i2 = (0, k.g)(X.T), o3 = (0, m.useRef)(null);
      (0, tx.f)((s3) => {
        if (i2) return;
        let a3 = (0, Z.v)(e11).id;
        if (a3 && a3 !== o3.current && s3?.isFocused && !t11) {
          let e13 = n10.get(a3);
          if (!e13) return;
          o3.current = a3, r3.scrollElementIntoView({ element: e13, offsetFromTop: 120 });
        }
      }, [i2, r3, t11, e11, n10]), (0, tx.f)(() => {
        i2 && (0, Z.v)(e11).id === i2 && requestAnimationFrame(() => {
          let e13 = n10.get(i2);
          if (!e13 || !r3.scroller) return;
          let t12 = r3.scroller.getBoundingClientRect(), o4 = e13.getBoundingClientRect(), s3 = o4.top, a3 = o4.bottom, l3 = o4.height, c3 = 0, u3 = e13.closest(".reorder-item");
          if (u3 instanceof HTMLElement && (c3 = u3.offsetTop), a3 >= t12.bottom) {
            let e14 = Math.max(0, c3 + l3 - r3.scroller.clientHeight + 4);
            r3.scrollTo({ top: e14 });
          } else s3 <= t12.top && r3.scrollTo({ top: c3 });
        });
      }, [i2, e11, r3, n10]);
    })({ selection: O2.selection, isAnimating: eY2, cardRefs: e52 });
    let e82 = (0, k.Q)(), e72 = (0, m.useCallback)(() => {
      em2((e11) => {
        let t11, n10 = (0, eu.G)(e82.getState()), r3 = e11.doc.firstChild?.children ?? [], i2 = n10.map((e13) => r3.findIndex((t12) => t12.attrs.id === e13.cardId));
        return (0, R.x)(1, i2)(e11, (n11) => {
          t11 = e11.apply(n11);
        }), t11;
      });
    }, [e82]), e92 = (0, m.useCallback)(() => {
      em2(ed2.current), ep2(true), eF2();
    }, [eF2]), te2 = (0, P.f)((e11) => {
      let t11 = (0, eu.G)(e82.getState()), n10 = (0, eu.H)(e82.getState());
      e11?.commands.rearrangeCardsById(t11.map((e13) => e13.cardId), n10, { viewPreference: ek2 }), eU2(), ev2(true);
    }), tt2 = (0, m.useMemo)(() => ({ cardRefs: e52, cardInViewport: e32, readOnly: r2, isAnimating: eY2, onRearrange: e72, onDragStart: e92, onDragEnd: te2, onDrag: eL2, dragControls: eP2, onContextMenu: eD2, firstFocusedCardId: e42 }), [e52, e32, r2, eY2, e72, e92, te2, eL2, eP2, eD2, e42]), tn2 = (0, m.useMemo)(() => ({ editor: t10 ?? null }), [t10]);
    return (0, n.jsx)(G.s, { value: true, children: (0, n.jsxs)(tS, { value: tt2, children: [(0, n.jsx)(K.f, { scopeSelector: x.R }), (0, n.jsx)(D.f, { static: true, state: ef2 ? eh2 : O2, nodeViewComponents: C2, markViewComponents: w2, attributes: { style: `--editor-font-size: calc(var(--editor-width) / ${Y.CONTENT_WIDTH_EM}); --thumbnail-min-height: calc(var(--editor-width) * ${q.J});` }, editable: () => false, children: (0, n.jsx)(i.f, { pointerEvents: "none", position: "absolute", "data-guider-highlight": "filmstrip", "data-print-hidden": true, direction: "column", top: ex2 ? "calc(var(--editor-padding-top, 49px) + 7px)" : 14, bottom: e22 ? `${eJ2.height + 2 * eJ2.paddingY}px` : 2, justifyContent: "center", color: eB2, ...e02, children: (0, n.jsxs)(T.f, { pos: "relative", pointerEvents: "auto", _hover: { ".filmstrip-resizer": { opacity: +!eY2 } }, maxHeight: "100%", children: [(0, n.jsxs)(N.f, { ref: eS2, side: o2, width: eV2, "data-guider-highlight": "filmstrip", [nE]: true, onAnimationStart: () => {
      eZ2(true);
    }, onAnimationComplete: () => {
      eZ2(false);
    }, tabIndex: eW2 ? -1 : 0, _focus: { outline: "none" }, onMouseDown: (e11) => {
      2 !== e11.button && eO2 && eT2();
    }, onFocus: () => {
      eW2 || eb2(true);
    }, onBlur: (e11) => {
      eS2.current && eS2.current?.contains(e11.relatedTarget) || ew2.current?.contains(e11.relatedTarget) || eb2(false);
    }, alignSelf: "flex-start", children: [(0, n.jsx)(eK, { isDark: eG2, onClose: e10, viewPreference: ek2, setViewPreference: ej2, editor: t10, readOnly: r2, isBlockSearchOpen: eW2, onBlockSearchOpenChange: eq2, filmstripRef: eS2 }), (0, n.jsx)(B.f, { "data-guider-highlight": "filmstrip-scroller", ref: eR2, onScroll: eM2, children: (0, n.jsx)(T.f, { className: "editor-preview-root", "data-variation-preview": true, "data-testid": "editor-preview-root", position: "relative", sx: ea.f, children: (0, n.jsx)(L.A.Provider, { value: tn2, children: (0, n.jsx)(_.g, {}) }) }) })] }), !eW2 && (0, n.jsx)(td, { onClose: e10, isDark: eG2, isResizing: eX2, setIsResizing: eH2, side: o2 })] }) }) }), (0, n.jsx)(tl, { ref: eE2, readOnly: r2, isOpen: eO2, onClose: eT2, clearPositioning: eA2, rootStyles: e_2, isDark: eG2 })] }) });
  };
  var nT = e.i(885772), nI = e.i(695026);
  e.i(312434);
  var nA = e.i(428624), nD = e.i(188407), n_ = e.i(24316), nR = e.i(282279);
  let nM = { ifPanelHasRoomToOpen: function(e10, t10, n10) {
    return "left" === n10 ? { base: t10, xl: e10 } : { base: t10, "2xl": e10 };
  } }, nP = ({ children: e10, onClose: t10, dontCloseOnEscape: n10, panelName: r2 }) => ((0, m.useEffect)(() => b.f.on("keydown", r2, (e11) => "Escape" === e11.key && !n10 && (t10(), true)), [r2, t10, n10]), e10), nL = ({ position: e10, panelLifecycle: t10, editor: r2, canResize: o2 = true, paneLayout: s2, isHidden: a2 = false }) => {
    let l2 = "overlay" === s2, c2 = "docked" === s2, u2 = (0, k.Q)(), d2 = (0, y.i)() ? "left" === e10 ? "right" : "left" : e10, f2 = (0, m.useRef)(void 0), [p2, h2] = (0, m.useState)(false), g2 = (0, F.p)(), v2 = (0, k.g)((0, tg.g)(e10)), x2 = (0, k.g)((0, tg.b)(e10)), b2 = (0, k.g)((0, tg.W)(e10)), S2 = (0, k.g)(E.E4), C2 = (0, k.g)((0, tg.X)(e10)), w2 = (0, k.g)((0, tg.V)(e10)), O2 = a2 && !w2?.staysVisibleWhileTargeting, T2 = w2?.alwaysDocked ?? false, I2 = w2?.canCollapse ?? false, A2 = (0, m.useCallback)(() => {
      (!w2?.canClose || w2.canClose(u2)) && g2((0, tg.a)({ position: e10 }));
    }, [w2, u2, g2, e10]), D2 = (0, m.useCallback)(() => {
      g2((0, tg.H)({ component: w2 }));
    }, [w2, g2]), _2 = (0, m.useCallback)((n10) => {
      g2((0, tg.u)({ width: n10, position: e10 })), t10.emit("resize", {});
    }, [g2, t10, e10]), R2 = (0, k.g)((0, tg.Z)(e10)) && o2, M2 = { zIndex: nA.f.panel, position: l2 ? "absolute" : c2 || T2 ? "relative" : nM.ifPanelHasRoomToOpen("relative", "fixed", e10), top: l2 || c2 || T2 ? 0 : nM.ifPanelHasRoomToOpen(0, "var(--editor-padding-top)", e10), bottom: 0, [d2]: 0 }, P2 = (0, j.C)();
    b2 || p2 || c2 || (M2.transitionProperty = "width", M2.transitionDuration = `${th.X}ms`), (0, m.useLayoutEffect)(() => {
      c2 && t10.emit("resize", {});
    }, [c2, v2, t10]), (0, m.useEffect)(() => {
      let e11 = (e12) => {
        "width" === e12.propertyName && t10.emit("resize", {});
      }, n10 = f2.current;
      return n10.addEventListener("transitionend", e11), () => {
        n10.removeEventListener("transitionend", e11);
      };
    }, [t10, f2]);
    let L2 = (0, nD.Z)(nM.ifPanelHasRoomToOpen(true, false, e10)) || false, U2 = !l2 && (c2 || T2 || L2);
    return (0, m.useEffect)(() => {
      v2 && !U2 && I2 && !l2 && A2();
    }, [U2, v2, A2, I2, l2]), (0, m.useEffect)(() => {
      S2 && A2();
    }, [S2, A2]), (0, n.jsxs)(i.f, { ref: f2, ...M2, style: { width: v2 || I2 ? C2 : 0 }, boxShadow: U2 ? "none" : "2xl", borderColor: v2 ? P2 ? "gray.700" : "blackAlpha.100" : void 0, borderInlineStartWidth: v2 && "right" === e10 ? "1px" : 0, borderInlineEndWidth: v2 && "left" === e10 ? "1px" : 0, maxW: "100%", visibility: O2 ? "hidden" : void 0, "aria-hidden": O2 || void 0, "data-print-hidden": true, children: [v2 && "right" === e10 && R2 && (0, n.jsx)(nR.X, { isDragging: p2, setIsDragging: h2, position: d2, panelPosition: e10, width: C2, minWidth: w2?.minWidth, setWidth: _2, panelRef: f2, onClose: A2, initialWidth: th.p }), (0, n.jsx)(n_.Z.Provider, { value: t10, children: w2 && (v2 || I2) && (0, n.jsx)(nP, { onClose: A2, panelName: w2.panelName, dontCloseOnEscape: a2 || w2.dontCloseOnEscape, children: (0, n.jsx)(w2, { isDragging: p2, isOpen: v2, closePanel: A2, openPanel: D2, panelRef: f2, lifecycle: t10, hasRoomToOpen: U2, editor: r2, ...x2 }) }) }), v2 && "left" === e10 && R2 && (0, n.jsx)(nR.X, { isDragging: p2, setIsDragging: h2, position: d2, panelPosition: e10, width: C2, minWidth: w2?.minWidth, setWidth: _2, panelRef: f2, onClose: A2, initialWidth: th.R })] });
  }, nF = (0, m.memo)((e10) => (0, n.jsx)(nL, { position: "right", ...e10 }));
  nF.displayName = "RightPanelContainer";
  let nU = (0, m.memo)((e10) => (0, n.jsx)(nL, { position: "left", ...e10 }));
  nU.displayName = "LeftPanelContainer", e.s(["c", 0, nU, "G", 0, nM, "p", 0, nF], 321464);
  var nN = e.i(382136);
  let nB = /* @__PURE__ */ new Set(["pages", "template-settings"]), nz = (0, nI.l)(tg.x, ({ left: e10 }) => null !== e10 && nB.has(e10)), nG = () => {
    let e10 = (0, k.g)(nz), t10 = (0, nN.f)(), n10 = (0, nD.Z)(nM.ifPanelHasRoomToOpen(true, false, "left")) || false;
    return e10 && (t10 || n10);
  }, nX = ({ paneWidth: e10, leftPanelWidth: t10, rightPanelWidth: n10, filmstripWidth: r2, isPortraitDoc: i2 }) => e10 - t10 - n10 >= (i2 ? 918 : 1200) + Math.max(0, r2 - 190);
  e.s(["e", 0, 559, "N", 0, nX], 188863);
  let nH = p.f.create(r.f), nW = (0, m.memo)(() => {
    let e10 = (0, y.i)(), { editor: t10 } = (0, O.U)(), { isOpen: r2, isOpening: p2, onClose: T2, onOpen: I2 } = (() => {
      let e11 = (0, k.t)(), t11 = (0, k.g)(X.C), n10 = (0, tm.M)(), r3 = (0, tm.J)(), i2 = n10 > 0 || r3 > 0, o2 = (0, nD.Z)(i2 ? { base: false, xl: true } : { base: false, lg: true }) || false, s2 = (0, j.h)(), { width: a2 } = (0, z.j)(), l2 = (0, k.g)(E.ou), c2 = null !== s2 && nX({ paneWidth: s2, leftPanelWidth: n10, rightPanelWidth: r3, filmstripWidth: a2, isPortraitDoc: l2 === nT.EXPORT_CARD_ORIENTATION.portrait }), u2 = nG() || (null !== s2 ? c2 : o2), [d2, f2] = (0, m.useState)(false), [p3, h2] = (0, m.useState)(false), [g2, v2] = (0, m.useState)(false), x2 = (0, m.useRef)(null), y2 = (0, m.useCallback)(() => {
        null !== x2.current && (clearTimeout(x2.current), x2.current = null);
      }, []);
      (0, m.useEffect)(() => y2, [y2]), (0, m.useEffect)(() => {
        t11 && g2 && v2(false);
      }, [t11, g2]), (0, m.useEffect)(() => () => {
        e11((0, X.x)({ isOpen: false }));
      }, [e11]);
      let b2 = (0, m.useCallback)(() => {
        y2(), v2(false), e11((0, X.x)({ isOpen: false })), e11((0, X.F)()), h2(true);
      }, [e11, y2]), S2 = (0, m.useCallback)(() => {
        y2(), v2(true), u2 || f2(true), x2.current = setTimeout(() => {
          x2.current = null, e11((0, X.x)({ isOpen: true }));
        }, 0);
      }, [u2, e11, y2]), C2 = !u2 && d2;
      return (0, m.useEffect)(() => {
        let n11 = !u2 && !d2, r4 = u2 && !p3;
        n11 ? (y2(), v2(false), e11((0, X.x)({ isOpen: false }))) : !r4 || t11 || g2 || S2();
      }, [e11, u2, d2, p3, t11, g2, S2, y2]), { onClose: b2, onOpen: S2, isOpening: g2, isOpen: t11 && (u2 || C2) };
    })(), A2 = (0, C.p)("edit"), D2 = (0, k.g)(E.vN), _2 = (0, k.g)(E.DZ), R2 = (0, j.C)(), { isEmbedded: M2 } = (0, j.L)(), P2 = tv();
    (0, m.useEffect)(() => v.f.on("openFilmStrip", () => {
      I2();
    }), [I2]), (0, m.useEffect)(() => {
      let e11 = () => {
        r2 ? T2() : I2();
      }, t11 = b.f.on("keydown", "FILMSTRIP", (t12) => !!(0, h.default)("Mod+\\")(t12) && (e11(), true)), n10 = S.T.on(S.X.TOGGLE_FILMSTRIP, e11);
      return () => {
        t11(), n10();
      };
    }, [r2, T2, I2]);
    let L2 = (0, w.f)("filmstrip-portal");
    return L2 ? (0, g.createPortal)((0, n.jsx)(c.f, { isDark: R2, children: (0, n.jsx)(f.f, { children: r2 ? (0, n.jsx)(nO, { onClose: T2, editor: t10, readOnly: _2 || !A2 || !D2, side: e10 ? "right" : "left" }, "filmstrip") : (0, n.jsx)(u.f, { placement: "top-end", label: (0, n.jsx)(d.O, { id: "7ShgZt" }), isDisabled: p2, shortcut: "Mod+\\", children: (0, n.jsxs)(nH, { initial: { opacity: 0 }, animate: { opacity: 1, transition: x.v }, exit: { opacity: 0, transition: x.t }, zIndex: x.z, css: { "--trigger-height": "var(--chakra-sizes-14)" }, tabIndex: -1, position: M2 ? "absolute" : "fixed", ...P2, top: "calc(50% - (var(--trigger-height) / 2) + var(--chakra-sizes-5))", borderRadius: "xl", "data-guider-highlight": "filmstrip", h: "var(--trigger-height)", w: 8, onClick: I2, children: [(0, n.jsx)(s.F, { children: (0, n.jsx)(d.O, { id: "7ShgZt" }) }), p2 ? (0, n.jsx)(i.f, { children: (0, n.jsx)(o.f, { size: "sm" }) }) : (0, n.jsx)(l.f, { icon: a.q9 })] }, "filmstrip-opener") }) }) }), L2) : null;
  });
  nW.displayName = "Filmstrip", e.s(["f", 0, nW], 783210);
  var nq = e.i(26087), nV = e.i(392164), n$ = e.i(615393), nY = e.i(35585), nK = e.i(995938), nZ = e.i(802237);
  e.s(["f", 0, () => {
    let e10 = (0, nq.K)(), t10 = (0, nN.M)(), n10 = (0, k.g)(nY.v), r2 = (0, k.g)(nZ.Y), i2 = (0, C.p)("comment"), o2 = (0, k.g)(E.C9), s2 = (0, k.g)((0, tg.g)("left")), a2 = nG(), l2 = (0, k.g)(nV.E), c2 = r2 === nK.z.COLLABORATIVE || n10, u2 = i2 || n10 || (0, e6.P)();
    return e10 ? e10.surface.showsFilmstrip && o2 === n$.f.DOC_VIEW : !t10 && c2 && u2 && o2 === n$.f.DOC_VIEW && !(0, e3.r)() && (!s2 || a2) && !l2;
  }], 69793);
  var nQ = e.i(349904), nJ = e.i(370379), n0 = e.i(85583), n1 = e.i(275885), n2 = m, n4 = e.i(864216), n5 = e.i(586044), n3 = e.i(44850), n6 = e.i(971681), n8 = e.i(267617);
  class n7 extends n2.Component {
    constructor(e10) {
      super(e10), this.state = { hasError: false, errMessage: "" };
    }
    errorEventId = null;
    static getDerivedStateFromError(e10) {
      return { hasError: true, errMessage: e10.message };
    }
    componentDidCatch(e10, t10) {
      this.props.onError?.(e10), this.errorEventId = n1.y(e10, { extra: { info: t10?.componentStack } });
      let n10 = (0, k.R)(), r2 = (0, n3.z)(this.props.docId)(n10.getState());
      if (r2 && r2.id && "running" === r2.status) {
        let n11 = n5.f.load(r2.id);
        n11 && (n11.error(e10), n11.logger.error("EditorCoreErrorBoundary shown - this is a broken experience for the user", { errorInfo: { message: e10.message, stack: e10.stack, name: e10.name, componentStack: t10?.componentStack } }, e10));
      }
      n0.f.logger.error("[EditorCoreErrorBoundary]", { event: eS.m.EDITOR_CORE_ERROR, docId: this.props.docId, errorInfo: { message: e10.message, stack: e10.stack, name: e10.name, componentStack: t10?.componentStack } }, e10);
    }
    render() {
      return this.state.hasError ? (0, n.jsx)(re, { errMessage: this.state.errMessage, errorId: this.errorEventId, isInsideDrawer: this.props.isInsideDrawer }) : this.props.children;
    }
  }
  let n9 = ["collaborative-editor-wrapper", "public-non-collaborative-editor-wrapper-inner", "example-static-editor-wrapper-inner", "custom-theme-tabs", "custom-theme-tab-panels", "custom-theme-preview-editor"].map((e10) => `[data-testid="${e10}"]`).join(", "), re = ({ errMessage: e10, errorId: t10, isInsideDrawer: o2 = false }) => {
    let s2 = (0, ek.S)("intercom"), c2 = (0, n8.q)();
    return (0, n.jsxs)(i.f, { minH: "100%", direction: "column", "data-editor-error-component": true, align: "center", children: [(0, n.jsx)(t5.B, { styles: { [n9]: { height: "100%" }, html: { height: "100%" }, body: { height: "100%" } } }), (0, n.jsx)(nQ.V, { flex: 1, w: "100%", px: 6, children: (0, n.jsxs)(n4.f, { title: (0, n.jsx)(d.O, { id: "q54tkL" }), message: (0, n.jsx)(d.O, { id: "qeLWZE" }), stackProps: { maxWidth: "min(450px, 100%)" }, children: [e10 && (0, n.jsxs)(nJ.f, { display: "block", py: 1, px: { base: 4, md: 12 }, maxW: "100%", children: [e10, t10 && (0, n.jsx)(d.O, { id: "sS1P4_", values: { errorId: t10 }, components: { 0: (0, n.jsx)("br", {}) } })] }), !o2 && (0, n.jsxs)(ef.f, { wrap: "wrap", justifyContent: "center", pb: 4, spacing: 3, mt: 2, children: [(0, n.jsx)(r.f, { variant: "solid", onClick: () => {
      window.location.reload();
    }, leftIcon: (0, n.jsx)(l.f, { fixedWidth: true, icon: a.sY }), children: (0, n.jsx)(d.O, { id: "SnHWX8" }) }), (0, n.jsx)(r.f, { variant: "plain", onClick: s2 ? c2 : void 0, leftIcon: (0, n.jsx)(l.f, { fixedWidth: true, icon: s2 ? a.UA : a.m_ }), as: s2 ? eT.f : void 0, href: s2 ? void 0 : `mailto:${n6.c}`, children: (0, n.jsx)(d.O, { id: "mpby9d" }) })] })] }) })] });
  };
  e.s(["f", 0, n7], 930645);
  let rt = "rgba(44, 136, 247, 0.55)", rn = "rgba(44, 136, 247, 0.3)", rr = (e10, t10) => `inset 0 0 0 100vmax rgba(44, 136, 247, 0.08), 0 0 0 ${e10} ${t10}, 0 0 16px 4px ${rn}`, ri = (0, t5.q)({ "0%, 100%": { boxShadow: rr("3px", rn) }, "50%": { boxShadow: rr("8px", rt) } }), ro = { outline: "3px solid rgba(44, 136, 247, 1)", outlineOffset: "3px", animation: `${ri} 1.4s ease-in-out infinite`, "@media (prefers-reduced-motion: reduce)": { animation: "none", boxShadow: rr("6px", rt) } }, rs = { [`.${tZ.T}`]: { ...ro, borderRadius: "var(--chakra-radii-sm)" }, ".gml-card[data-agent-editing]": ro };
  e.s(["f", 0, rs], 372292);
  var ra = e.i(973047);
  let rl = ["beforeinput", "input", "compositionstart", "compositionupdate", "compositionend", "paste", "cut", "drop", "dragstart", "dragover", "dblclick", "contextmenu"], rc = (e10) => e10.target instanceof Element && null !== e10.target.closest(`[${ra.r}]`);
  e.s(["f", 0, ({ editor: e10, rootRef: t10, isTargeting: n10 }) => {
    (0, m.useEffect)(() => {
      let r2 = t10.current;
      if (!n10 || !r2) return;
      let i2 = false, o2 = false, s2 = (e11) => {
        rc(e11) || (e11.preventDefault(), e11.stopImmediatePropagation());
      }, a2 = (e11) => {
        0 !== e11.button || rc(e11) || (i2 = true, s2(e11));
      }, l2 = (e11) => {
        0 !== e11.button || rc(e11) || (o2 = true, s2(e11));
      }, c2 = (e11) => {
        (i2 || o2) && s2(e11);
      }, u2 = (e11) => {
        i2 && (i2 = false, s2(e11));
      }, d2 = (e11) => {
        o2 && (o2 = false, s2(e11));
      }, f2 = () => {
        i2 = false, o2 = false;
      }, p2 = (t11) => {
        if (0 !== t11.button || rc(t11)) return;
        s2(t11);
        let n11 = t11.target;
        n11 instanceof Element && n11.closest(ra.w) || (0, tZ.d)(e10, { left: t11.clientX, top: t11.clientY });
      }, h2 = (e11) => {
        if (!("Escape" === e11.key || rc(e11))) {
          if ("Tab" === e11.key) return void e11.stopImmediatePropagation();
          s2(e11);
        }
      };
      return r2.addEventListener("pointerdown", a2, true), r2.addEventListener("mousedown", l2, true), r2.addEventListener("pointermove", c2, true), r2.addEventListener("mousemove", c2, true), r2.addEventListener("pointerup", u2, true), r2.addEventListener("pointercancel", u2, true), r2.addEventListener("mouseup", d2, true), r2.addEventListener("click", p2, true), r2.addEventListener("keydown", h2, true), rl.forEach((e11) => r2.addEventListener(e11, s2, true)), window.addEventListener("pointerup", f2), window.addEventListener("mouseup", f2), window.addEventListener("blur", f2), () => {
        r2.removeEventListener("pointerdown", a2, true), r2.removeEventListener("mousedown", l2, true), r2.removeEventListener("pointermove", c2, true), r2.removeEventListener("mousemove", c2, true), r2.removeEventListener("pointerup", u2, true), r2.removeEventListener("pointercancel", u2, true), r2.removeEventListener("mouseup", d2, true), r2.removeEventListener("click", p2, true), r2.removeEventListener("keydown", h2, true), rl.forEach((e11) => r2.removeEventListener(e11, s2, true)), window.removeEventListener("pointerup", f2), window.removeEventListener("mouseup", f2), window.removeEventListener("blur", f2);
      };
    }, [e10, n10, t10]);
  }], 922435);
}, 191261, (e) => {
  "use strict";
  let t = new (e.i(161385)).f();
  e.s(["f", 0, t]);
}]);
