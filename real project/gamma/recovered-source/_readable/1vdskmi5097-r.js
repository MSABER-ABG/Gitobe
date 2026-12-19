;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "371b4e26-9300-d967-e808-22fa25e31364");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 428683, (e) => {
  "use strict";
  let t = (0, e.i(358003).f)("div");
  t.displayName = "Box", e.s(["f", 0, t]);
}, 613616, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(216912), n = e.i(358003);
  let a = (0, r.f)(function(e2, r2) {
    let { direction: a2, align: i, justify: s, wrap: o, basis: l, grow: c, shrink: f, ...u } = e2;
    return (0, t.jsx)(n.f.div, { ref: r2, __css: { display: "flex", flexDirection: a2, alignItems: i, justifyContent: s, flexWrap: o, flexBasis: l, flexGrow: c, flexShrink: f }, ...u });
  });
  a.displayName = "Flex", e.s(["f", 0, a]);
}, 408122, (e) => {
  "use strict";
  let t = /* @__PURE__ */ new Map();
  function r(e2) {
    return [...Array.isArray(e2) ? e2 : [e2], "en"];
  }
  function n(e2, t2, n2) {
    let a2, i2 = r(e2);
    if (n2 || (n2 = "default"), "string" == typeof n2) switch (a2 = { day: "numeric", month: "short", year: "numeric" }, n2) {
      case "full":
        a2.weekday = "long";
      case "long":
        a2.month = "long";
        break;
      case "short":
        a2.month = "numeric";
    }
    else a2 = n2;
    return s(() => o("date", i2, n2), () => new Intl.DateTimeFormat(i2, a2)).format("string" == typeof t2 ? new Date(t2) : t2);
  }
  function a(e2, t2, n2) {
    let a2 = r(e2);
    return s(() => o("number", a2, n2), () => new Intl.NumberFormat(a2, n2)).format(t2);
  }
  function i(e2, t2, n2, { offset: a2 = 0, ...l2 }) {
    let c2 = r(e2), f2 = t2 ? s(() => o("plural-ordinal", c2), () => new Intl.PluralRules(c2, { type: "ordinal" })) : s(() => o("plural-cardinal", c2), () => new Intl.PluralRules(c2, { type: "cardinal" }));
    return l2[n2] ?? l2[f2.select(n2 - a2)] ?? l2.other;
  }
  function s(e2, r2) {
    let n2 = e2(), a2 = t.get(n2);
    return a2 || (a2 = r2(), t.set(n2, a2)), a2;
  }
  function o(e2, t2, r2) {
    let n2 = t2.join("-");
    return `${e2}-${n2}-${JSON.stringify(r2)}`;
  }
  let l = /\\u[a-fA-F0-9]{4}|\\x[a-fA-F0-9]{2}/, c = (e2) => e2.replace(/\\u([a-fA-F0-9]{4})|\\x([a-fA-F0-9]{2})/g, (e3, t2, r2) => t2 ? String.fromCharCode(parseInt(t2, 16)) : String.fromCharCode(parseInt(r2, 16))), f = "%__lingui_octothorpe__%", u = (e2, t2) => t2[e2] ?? t2.other;
  class h {
    _events = {};
    on(e2, t2) {
      return this._events[e2] ??= /* @__PURE__ */ new Set(), this._events[e2].add(t2), () => this.removeListener(e2, t2);
    }
    removeListener(e2, t2) {
      let r2 = this._events[e2];
      r2?.delete(t2), r2?.size === 0 && delete this._events[e2];
    }
    emit(e2, ...t2) {
      let r2 = this._events[e2];
      if (r2) for (let e3 of [...r2]) e3.apply(this, t2);
    }
  }
  class g extends h {
    _locale = "";
    _locales;
    _messages = {};
    _missing;
    _messageCompiler;
    constructor(e2) {
      super(), null != e2.missing && (this._missing = e2.missing), null != e2.messages && this.load(e2.messages), ("string" == typeof e2.locale || e2.locales) && this.activate(e2.locale ?? "en", e2.locales);
    }
    get locale() {
      return this._locale;
    }
    get locales() {
      return this._locales;
    }
    get messages() {
      return this._messages[this._locale] ?? {};
    }
    setMessagesCompiler(e2) {
      return this._messageCompiler = e2, this;
    }
    _load(e2, t2) {
      let r2 = this._messages[e2];
      r2 ? Object.assign(r2, t2) : this._messages[e2] = t2;
    }
    load(e2, t2) {
      "string" == typeof e2 && "object" == typeof t2 ? this._load(e2, t2) : Object.entries(e2).forEach(([e3, t3]) => this._load(e3, t3)), this.emit("change");
    }
    loadAndActivate({ locale: e2, locales: t2, messages: r2 }) {
      this._locale = e2, this._locales = t2 || void 0, this._messages[this._locale] = r2, this.emit("change");
    }
    activate(e2, t2) {
      this._locale = e2, this._locales = t2, this.emit("change");
    }
    _(e2, t2, r2) {
      var s2, o2, h2;
      if (!this.locale) throw Error("Lingui: Attempted to call a translation function without setting a locale.\nMake sure to call `i18n.activate(locale)` before using Lingui functions.\nThis issue may also occur due to a race condition in your initialization logic.");
      let g2 = r2?.message;
      e2 || (e2 = ""), "string" != typeof e2 && (t2 = e2.values || t2, g2 = e2.message, e2 = e2.id);
      let d2 = this.messages[e2], p2 = void 0 === d2, m = this._missing;
      if (m && p2) return "function" == typeof m ? m(this._locale, e2) : m;
      p2 && this.emit("missing", { id: e2, locale: this._locale });
      let b = d2 || g2 || e2;
      return ("string" == typeof b && (this._messageCompiler ? b = this._messageCompiler(b) : console.warn(`Uncompiled message detected! Message:

> ${b}

That means you use raw catalog or your catalog doesn't have a translation for the message and fallback was used.
ICU features such as interpolation and plurals will not work properly for that message.

Please compile your catalog first.
`)), "string" == typeof b && l.test(b)) ? c(b) : "string" == typeof b ? b : (s2 = b, o2 = this._locale, h2 = this._locales, (e3 = {}, t3) => {
        let r3 = /* @__PURE__ */ ((e4, t4, r4 = {}) => {
          let s3 = t4 || e4, o3 = (e5) => "object" == typeof e5 ? e5 : r4[e5], l2 = (e5, t5) => {
            let n2 = a(s3, e5, Object.keys(r4).length ? o3("number") : void 0);
            return t5.replace(RegExp(f, "g"), n2);
          };
          return { plural: (e5, t5) => {
            let { offset: r5 = 0 } = t5, n2 = i(s3, false, e5, t5);
            return l2(e5 - r5, n2);
          }, selectordinal: (e5, t5) => {
            let { offset: r5 = 0 } = t5, n2 = i(s3, true, e5, t5);
            return l2(e5 - r5, n2);
          }, select: u, number: (e5, t5) => a(s3, e5, o3(t5) || { style: t5 }), date: (e5, t5) => n(s3, e5, o3(t5) || t5), time: (e5, t5) => (function(e6, t6, r5) {
            let a2;
            if (r5 || (r5 = "default"), "string" == typeof r5) switch (a2 = { second: "numeric", minute: "numeric", hour: "numeric" }, r5) {
              case "full":
              case "long":
                a2.timeZoneName = "short";
                break;
              case "short":
                delete a2.second;
            }
            else a2 = r5;
            return n(e6, t6, a2);
          })(s3, e5, o3(t5) || t5) };
        })(o2, h2, t3), g3 = (t4, n2 = false) => Array.isArray(t4) ? t4.reduce((t5, a2) => {
          let i2;
          if ("#" === a2 && n2) return t5 + f;
          if ("string" == typeof a2) return t5 + a2;
          let [s3, o3, l2] = a2, c2 = {};
          return ("plural" === o3 || "selectordinal" === o3 || "select" === o3 ? Object.entries(l2).forEach(([e4, t6]) => {
            c2[e4] = g3(t6, "plural" === o3 || "selectordinal" === o3);
          }) : c2 = l2, null == (i2 = o3 ? (0, r3[o3])(e3[s3], c2) : e3[s3])) ? t5 : t5 + i2;
        }, "") : t4, d3 = g3(s2);
        return "string" == typeof d3 && l.test(d3) ? c(d3) : "string" == typeof d3 ? d3 : d3 ? String(d3) : "";
      })(t2, r2?.formats);
    }
    t = this._.bind(this);
    date(e2, t2) {
      return n(this._locales || this._locale, e2, t2);
    }
    number(e2, t2) {
      return a(this._locales || this._locale, e2, t2);
    }
  }
  function d(e2 = {}) {
    return new g(e2);
  }
  let p = d();
  e.s(["X", 0, p, "M", 0, d]);
}, 358280, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(191788), n = e.i(890979);
  let a = /<([a-zA-Z0-9]+)>([\s\S]*?)<\/\1>|<([a-zA-Z0-9]+)\/>/, i = { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true, menuitem: true };
  function s(e2) {
    let { render: n2, component: s2, id: c2, message: f2, formats: u2, lingui: { i18n: h, defaultComponent: g } } = e2, { values: d, components: p } = l(e2), m = h && "function" == typeof h._ ? h._(c2, d, { message: f2, formats: u2 }) : c2, b = m ? (function e3(n3, s3 = {}) {
      let o2 = n3.split(a);
      if (1 === o2.length) return n3;
      let l2 = /* @__PURE__ */ ((e4 = 0, t2 = "") => () => `${t2}_${e4++}`)(0, "$lingui$"), c3 = [], f3 = o2.shift();
      for (let [n4, a2, u3] of (f3 && c3.push(f3), (function e4(t2) {
        if (!t2.length) return [];
        let [r2, n5, a3, i2] = t2.slice(0, 4);
        return [[r2 || a3, n5 || "", i2]].concat(e4(t2.slice(4, t2.length)));
      })(o2))) {
        let o3 = void 0 !== n4 ? s3[n4] : void 0;
        (!o3 || i[o3.type] && a2) && (o3 ? console.error(`${o3.type} is a void element tag therefore it must have no children`) : console.error(`Can't use element at index '${n4}' as it is not declared in the original translation`), o3 = (0, t.jsx)(t.Fragment, {})), Array.isArray(o3) && (o3 = (0, t.jsx)(t.Fragment, { children: o3 })), c3.push((0, r.cloneElement)(o3, { key: l2() }, a2 ? e3(a2, s3) : o3.props.children)), u3 && c3.push(u3);
      }
      return 1 === c3.length ? c3[0] : c3;
    })(m, p) : null;
    if (null === n2 || null === s2) return b;
    let _ = g || o, y = { id: c2, message: f2, translation: b, children: b };
    if (n2 && s2) console.error("You can't use both `component` and `render` prop at the same time. `component` is ignored.");
    else if (n2 && "function" != typeof n2) console.error(`Invalid value supplied to prop \`render\`. It must be a function, provided ${n2}`);
    else if (s2 && "function" != typeof s2) return console.error(`Invalid value supplied to prop \`component\`. It must be a React component, provided ${s2}`), (0, t.jsx)(_, { ...y, children: b });
    if ("function" == typeof n2) return n2(y);
    let v = s2 || _;
    return (0, t.jsx)(v, { ...y, children: b });
  }
  let o = ({ children: e2 }) => e2, l = (e2) => {
    if (!e2.values) return { values: void 0, components: e2.components };
    let r2 = { ...e2.values }, n2 = { ...e2.components };
    return Object.entries(e2.values).forEach(([e3, a2]) => {
      if ("string" == typeof a2 || "number" == typeof a2) return;
      let i2 = Object.keys(n2).length;
      n2[i2] = (0, t.jsx)(t.Fragment, { children: a2 }), r2[e3] = `<${i2}/>`;
    }), { values: r2, components: n2 };
  }, c = (0, r.createContext)(null), f = (e2) => (0, r.useContext)(c), u = (e2, t2) => ({ i18n: new Proxy(e2, {}), defaultComponent: t2, _: e2.t.bind(e2) });
  e.s(["T", 0, ({ i18n: e2, defaultComponent: a2, children: i2 }) => {
    let s2 = (0, r.useMemo)(() => {
      let t2, r2, n2;
      return t2 = e2.locale, r2 = u(e2, a2), n2 = () => {
        t2 = e2.locale, r2 = u(e2, a2);
      }, { getSnapshot: () => (t2 !== e2.locale && n2(), r2), subscribe: (t3) => e2.on("change", () => {
        n2(), t3();
      }) };
    }, [e2, a2]), o2 = (0, n.useSyncExternalStore)(s2.subscribe, s2.getSnapshot, s2.getSnapshot);
    return o2.i18n.locale ? (0, t.jsx)(c.Provider, { value: o2, children: i2 }) : null;
  }, "O", 0, function(e2) {
    let r2 = f(void 0);
    return (0, t.jsx)(s, { ...e2, lingui: r2 });
  }, "z", 0, function() {
    return f();
  }], 358280);
}, 480783, (e, t, r) => {
  t.exports = e.r(247663).Symbol;
}, 912904, (e, t, r) => {
  var n = e.r(480783), a = e.r(740167), i = e.r(243451), s = n ? n.toStringTag : void 0;
  t.exports = function(e2) {
    return null == e2 ? void 0 === e2 ? "[object Undefined]" : "[object Null]" : s && s in Object(e2) ? a(e2) : i(e2);
  };
}, 329380, (e, t, r) => {
  t.exports = e.g && e.g.Object === Object && e.g;
}, 740167, (e, t, r) => {
  var n = e.r(480783), a = Object.prototype, i = a.hasOwnProperty, s = a.toString, o = n ? n.toStringTag : void 0;
  t.exports = function(e2) {
    var t2 = i.call(e2, o), r2 = e2[o];
    try {
      e2[o] = void 0;
      var n2 = true;
    } catch (e3) {
    }
    var a2 = s.call(e2);
    return n2 && (t2 ? e2[o] = r2 : delete e2[o]), a2;
  };
}, 243451, (e, t, r) => {
  var n = Object.prototype.toString;
  t.exports = function(e2) {
    return n.call(e2);
  };
}, 247663, (e, t, r) => {
  var n = e.r(329380), a = "object" == typeof self && self && self.Object === Object && self;
  t.exports = n || a || Function("return this")();
}, 903275, (e, t, r) => {
  t.exports = function(e2) {
    var t2 = typeof e2;
    return null != e2 && ("object" == t2 || "function" == t2);
  };
}, 432836, (e, t, r) => {
  t.exports = function(e2) {
    return null != e2 && "object" == typeof e2;
  };
}, 849057, (e, t, r) => {
  var n = e.r(912904), a = e.r(432836);
  t.exports = function(e2) {
    return "symbol" == typeof e2 || a(e2) && "[object Symbol]" == n(e2);
  };
}, 910432, (e, t, r) => {
  "use strict";
  var n = e.r(317176);
  function a() {
  }
  function i() {
  }
  i.resetWarningCache = a, t.exports = function() {
    function e2(e3, t3, r3, a2, i2, s) {
      if (s !== n) {
        var o = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
        throw o.name = "Invariant Violation", o;
      }
    }
    function t2() {
      return e2;
    }
    e2.isRequired = e2;
    var r2 = { array: e2, bigint: e2, bool: e2, func: e2, number: e2, object: e2, string: e2, symbol: e2, any: e2, arrayOf: t2, element: e2, elementType: e2, instanceOf: t2, node: e2, objectOf: t2, oneOf: t2, oneOfType: t2, shape: t2, exact: t2, checkPropTypes: i, resetWarningCache: a };
    return r2.PropTypes = r2, r2;
  };
}, 691567, (e, t, r) => {
  t.exports = e.r(910432)();
}, 317176, (e, t, r) => {
  "use strict";
  t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
}, 304521, (e, t, r) => {
  !(function(r2) {
    var n, a, i, s = /^\s+/, o = /\s+$/, l = 0, c = r2.round, f = r2.min, u = r2.max, h = r2.random;
    function g(e2, t2) {
      if (t2 = t2 || {}, (e2 = e2 || "") instanceof g) return e2;
      if (!(this instanceof g)) return new g(e2, t2);
      var n2, a2, i2, h2, d2, p2, m2, b2, _2, y2, v2, x2, A2, k2, S2, w2, F2, O2, R2, j2, C2 = (a2 = { r: 0, g: 0, b: 0 }, i2 = 1, h2 = null, d2 = null, p2 = null, m2 = false, b2 = false, "string" == typeof (n2 = e2) && (n2 = (function(e3) {
        e3 = e3.replace(s, "").replace(o, "").toLowerCase();
        var t3, r3 = false;
        if (T[e3]) e3 = T[e3], r3 = true;
        else if ("transparent" == e3) return { r: 0, g: 0, b: 0, a: 0, format: "name" };
        return (t3 = N.rgb.exec(e3)) ? { r: t3[1], g: t3[2], b: t3[3] } : (t3 = N.rgba.exec(e3)) ? { r: t3[1], g: t3[2], b: t3[3], a: t3[4] } : (t3 = N.hsl.exec(e3)) ? { h: t3[1], s: t3[2], l: t3[3] } : (t3 = N.hsla.exec(e3)) ? { h: t3[1], s: t3[2], l: t3[3], a: t3[4] } : (t3 = N.hsv.exec(e3)) ? { h: t3[1], s: t3[2], v: t3[3] } : (t3 = N.hsva.exec(e3)) ? { h: t3[1], s: t3[2], v: t3[3], a: t3[4] } : (t3 = N.hex8.exec(e3)) ? { r: L(t3[1]), g: L(t3[2]), b: L(t3[3]), a: L(t3[4]) / 255, format: r3 ? "name" : "hex8" } : (t3 = N.hex6.exec(e3)) ? { r: L(t3[1]), g: L(t3[2]), b: L(t3[3]), format: r3 ? "name" : "hex" } : (t3 = N.hex4.exec(e3)) ? { r: L(t3[1] + "" + t3[1]), g: L(t3[2] + "" + t3[2]), b: L(t3[3] + "" + t3[3]), a: L(t3[4] + "" + t3[4]) / 255, format: r3 ? "name" : "hex8" } : !!(t3 = N.hex3.exec(e3)) && { r: L(t3[1] + "" + t3[1]), g: L(t3[2] + "" + t3[2]), b: L(t3[3] + "" + t3[3]), format: r3 ? "name" : "hex" };
      })(n2)), "object" == typeof n2 && (U(n2.r) && U(n2.g) && U(n2.b) ? (_2 = n2.r, y2 = n2.g, v2 = n2.b, a2 = { r: 255 * P(_2, 255), g: 255 * P(y2, 255), b: 255 * P(v2, 255) }, m2 = true, b2 = "%" === String(n2.r).substr(-1) ? "prgb" : "rgb") : U(n2.h) && U(n2.s) && U(n2.v) ? (h2 = $(n2.s), d2 = $(n2.v), x2 = n2.h, A2 = h2, k2 = d2, x2 = 6 * P(x2, 360), A2 = P(A2, 100), k2 = P(k2, 100), S2 = r2.floor(x2), w2 = x2 - S2, F2 = k2 * (1 - A2), O2 = k2 * (1 - w2 * A2), R2 = k2 * (1 - (1 - w2) * A2), a2 = { r: 255 * [k2, O2, F2, F2, R2, k2][j2 = S2 % 6], g: 255 * [R2, k2, k2, O2, F2, F2][j2], b: 255 * [F2, F2, R2, k2, k2, O2][j2] }, m2 = true, b2 = "hsv") : U(n2.h) && U(n2.s) && U(n2.l) && (h2 = $(n2.s), p2 = $(n2.l), a2 = (function(e3, t3, r3) {
        var n3, a3, i3;
        function s2(e4, t4, r4) {
          return (r4 < 0 && (r4 += 1), r4 > 1 && (r4 -= 1), r4 < 1 / 6) ? e4 + (t4 - e4) * 6 * r4 : r4 < 0.5 ? t4 : r4 < 2 / 3 ? e4 + (t4 - e4) * (2 / 3 - r4) * 6 : e4;
        }
        if (e3 = P(e3, 360), t3 = P(t3, 100), r3 = P(r3, 100), 0 === t3) n3 = a3 = i3 = r3;
        else {
          var o2 = r3 < 0.5 ? r3 * (1 + t3) : r3 + t3 - r3 * t3, l2 = 2 * r3 - o2;
          n3 = s2(l2, o2, e3 + 1 / 3), a3 = s2(l2, o2, e3), i3 = s2(l2, o2, e3 - 1 / 3);
        }
        return { r: 255 * n3, g: 255 * a3, b: 255 * i3 };
      })(n2.h, h2, p2), m2 = true, b2 = "hsl"), n2.hasOwnProperty("a") && (i2 = n2.a)), i2 = H(i2), { ok: m2, format: n2.format || b2, r: f(255, u(a2.r, 0)), g: f(255, u(a2.g, 0)), b: f(255, u(a2.b, 0)), a: i2 });
      this._originalInput = e2, this._r = C2.r, this._g = C2.g, this._b = C2.b, this._a = C2.a, this._roundA = c(100 * this._a) / 100, this._format = t2.format || C2.format, this._gradientType = t2.gradientType, this._r < 1 && (this._r = c(this._r)), this._g < 1 && (this._g = c(this._g)), this._b < 1 && (this._b = c(this._b)), this._ok = C2.ok, this._tc_id = l++;
    }
    function d(e2, t2, r3) {
      e2 = P(e2, 255);
      var n2, a2, i2 = u(e2, t2 = P(t2, 255), r3 = P(r3, 255)), s2 = f(e2, t2, r3), o2 = (i2 + s2) / 2;
      if (i2 == s2) n2 = a2 = 0;
      else {
        var l2 = i2 - s2;
        switch (a2 = o2 > 0.5 ? l2 / (2 - i2 - s2) : l2 / (i2 + s2), i2) {
          case e2:
            n2 = (t2 - r3) / l2 + 6 * (t2 < r3);
            break;
          case t2:
            n2 = (r3 - e2) / l2 + 2;
            break;
          case r3:
            n2 = (e2 - t2) / l2 + 4;
        }
        n2 /= 6;
      }
      return { h: n2, s: a2, l: o2 };
    }
    function p(e2, t2, r3) {
      e2 = P(e2, 255);
      var n2, a2 = u(e2, t2 = P(t2, 255), r3 = P(r3, 255)), i2 = f(e2, t2, r3), s2 = a2 - i2;
      if (a2 == i2) n2 = 0;
      else {
        switch (a2) {
          case e2:
            n2 = (t2 - r3) / s2 + 6 * (t2 < r3);
            break;
          case t2:
            n2 = (r3 - e2) / s2 + 2;
            break;
          case r3:
            n2 = (e2 - t2) / s2 + 4;
        }
        n2 /= 6;
      }
      return { h: n2, s: 0 === a2 ? 0 : s2 / a2, v: a2 };
    }
    function m(e2, t2, r3, n2) {
      var a2 = [M(c(e2).toString(16)), M(c(t2).toString(16)), M(c(r3).toString(16))];
      return n2 && a2[0].charAt(0) == a2[0].charAt(1) && a2[1].charAt(0) == a2[1].charAt(1) && a2[2].charAt(0) == a2[2].charAt(1) ? a2[0].charAt(0) + a2[1].charAt(0) + a2[2].charAt(0) : a2.join("");
    }
    function b(e2, t2, r3, n2) {
      return [M(G(n2)), M(c(e2).toString(16)), M(c(t2).toString(16)), M(c(r3).toString(16))].join("");
    }
    function _(e2, t2) {
      t2 = 0 === t2 ? 0 : t2 || 10;
      var r3 = g(e2).toHsl();
      return r3.s -= t2 / 100, r3.s = E(r3.s), g(r3);
    }
    function y(e2, t2) {
      t2 = 0 === t2 ? 0 : t2 || 10;
      var r3 = g(e2).toHsl();
      return r3.s += t2 / 100, r3.s = E(r3.s), g(r3);
    }
    function v(e2) {
      return g(e2).desaturate(100);
    }
    function x(e2, t2) {
      t2 = 0 === t2 ? 0 : t2 || 10;
      var r3 = g(e2).toHsl();
      return r3.l += t2 / 100, r3.l = E(r3.l), g(r3);
    }
    function A(e2, t2) {
      t2 = 0 === t2 ? 0 : t2 || 10;
      var r3 = g(e2).toRgb();
      return r3.r = u(0, f(255, r3.r - c(-(t2 / 100 * 255)))), r3.g = u(0, f(255, r3.g - c(-(t2 / 100 * 255)))), r3.b = u(0, f(255, r3.b - c(-(t2 / 100 * 255)))), g(r3);
    }
    function k(e2, t2) {
      t2 = 0 === t2 ? 0 : t2 || 10;
      var r3 = g(e2).toHsl();
      return r3.l -= t2 / 100, r3.l = E(r3.l), g(r3);
    }
    function S(e2, t2) {
      var r3 = g(e2).toHsl(), n2 = (r3.h + t2) % 360;
      return r3.h = n2 < 0 ? 360 + n2 : n2, g(r3);
    }
    function w(e2) {
      var t2 = g(e2).toHsl();
      return t2.h = (t2.h + 180) % 360, g(t2);
    }
    function F(e2) {
      var t2 = g(e2).toHsl(), r3 = t2.h;
      return [g(e2), g({ h: (r3 + 120) % 360, s: t2.s, l: t2.l }), g({ h: (r3 + 240) % 360, s: t2.s, l: t2.l })];
    }
    function O(e2) {
      var t2 = g(e2).toHsl(), r3 = t2.h;
      return [g(e2), g({ h: (r3 + 90) % 360, s: t2.s, l: t2.l }), g({ h: (r3 + 180) % 360, s: t2.s, l: t2.l }), g({ h: (r3 + 270) % 360, s: t2.s, l: t2.l })];
    }
    function R(e2) {
      var t2 = g(e2).toHsl(), r3 = t2.h;
      return [g(e2), g({ h: (r3 + 72) % 360, s: t2.s, l: t2.l }), g({ h: (r3 + 216) % 360, s: t2.s, l: t2.l })];
    }
    function j(e2, t2, r3) {
      t2 = t2 || 6, r3 = r3 || 30;
      var n2 = g(e2).toHsl(), a2 = 360 / r3, i2 = [g(e2)];
      for (n2.h = (n2.h - (a2 * t2 >> 1) + 720) % 360; --t2; ) n2.h = (n2.h + a2) % 360, i2.push(g(n2));
      return i2;
    }
    function C(e2, t2) {
      t2 = t2 || 6;
      for (var r3 = g(e2).toHsv(), n2 = r3.h, a2 = r3.s, i2 = r3.v, s2 = [], o2 = 1 / t2; t2--; ) s2.push(g({ h: n2, s: a2, v: i2 })), i2 = (i2 + o2) % 1;
      return s2;
    }
    g.prototype = { isDark: function() {
      return 128 > this.getBrightness();
    }, isLight: function() {
      return !this.isDark();
    }, isValid: function() {
      return this._ok;
    }, getOriginalInput: function() {
      return this._originalInput;
    }, getFormat: function() {
      return this._format;
    }, getAlpha: function() {
      return this._a;
    }, getBrightness: function() {
      var e2 = this.toRgb();
      return (299 * e2.r + 587 * e2.g + 114 * e2.b) / 1e3;
    }, getLuminance: function() {
      var e2, t2, n2, a2, i2 = this.toRgb();
      return e2 = i2.r / 255, t2 = i2.g / 255, n2 = i2.b / 255, a2 = e2 <= 0.03928 ? e2 / 12.92 : r2.pow((e2 + 0.055) / 1.055, 2.4), 0.2126 * a2 + 0.7152 * (t2 <= 0.03928 ? t2 / 12.92 : r2.pow((t2 + 0.055) / 1.055, 2.4)) + 0.0722 * (n2 <= 0.03928 ? n2 / 12.92 : r2.pow((n2 + 0.055) / 1.055, 2.4));
    }, setAlpha: function(e2) {
      return this._a = H(e2), this._roundA = c(100 * this._a) / 100, this;
    }, toHsv: function() {
      var e2 = p(this._r, this._g, this._b);
      return { h: 360 * e2.h, s: e2.s, v: e2.v, a: this._a };
    }, toHsvString: function() {
      var e2 = p(this._r, this._g, this._b), t2 = c(360 * e2.h), r3 = c(100 * e2.s), n2 = c(100 * e2.v);
      return 1 == this._a ? "hsv(" + t2 + ", " + r3 + "%, " + n2 + "%)" : "hsva(" + t2 + ", " + r3 + "%, " + n2 + "%, " + this._roundA + ")";
    }, toHsl: function() {
      var e2 = d(this._r, this._g, this._b);
      return { h: 360 * e2.h, s: e2.s, l: e2.l, a: this._a };
    }, toHslString: function() {
      var e2 = d(this._r, this._g, this._b), t2 = c(360 * e2.h), r3 = c(100 * e2.s), n2 = c(100 * e2.l);
      return 1 == this._a ? "hsl(" + t2 + ", " + r3 + "%, " + n2 + "%)" : "hsla(" + t2 + ", " + r3 + "%, " + n2 + "%, " + this._roundA + ")";
    }, toHex: function(e2) {
      return m(this._r, this._g, this._b, e2);
    }, toHexString: function(e2) {
      return "#" + this.toHex(e2);
    }, toHex8: function(e2) {
      var t2, r3, n2, a2, i2, s2;
      return t2 = this._r, r3 = this._g, n2 = this._b, a2 = this._a, i2 = e2, s2 = [M(c(t2).toString(16)), M(c(r3).toString(16)), M(c(n2).toString(16)), M(G(a2))], i2 && s2[0].charAt(0) == s2[0].charAt(1) && s2[1].charAt(0) == s2[1].charAt(1) && s2[2].charAt(0) == s2[2].charAt(1) && s2[3].charAt(0) == s2[3].charAt(1) ? s2[0].charAt(0) + s2[1].charAt(0) + s2[2].charAt(0) + s2[3].charAt(0) : s2.join("");
    }, toHex8String: function(e2) {
      return "#" + this.toHex8(e2);
    }, toRgb: function() {
      return { r: c(this._r), g: c(this._g), b: c(this._b), a: this._a };
    }, toRgbString: function() {
      return 1 == this._a ? "rgb(" + c(this._r) + ", " + c(this._g) + ", " + c(this._b) + ")" : "rgba(" + c(this._r) + ", " + c(this._g) + ", " + c(this._b) + ", " + this._roundA + ")";
    }, toPercentageRgb: function() {
      return { r: c(100 * P(this._r, 255)) + "%", g: c(100 * P(this._g, 255)) + "%", b: c(100 * P(this._b, 255)) + "%", a: this._a };
    }, toPercentageRgbString: function() {
      return 1 == this._a ? "rgb(" + c(100 * P(this._r, 255)) + "%, " + c(100 * P(this._g, 255)) + "%, " + c(100 * P(this._b, 255)) + "%)" : "rgba(" + c(100 * P(this._r, 255)) + "%, " + c(100 * P(this._g, 255)) + "%, " + c(100 * P(this._b, 255)) + "%, " + this._roundA + ")";
    }, toName: function() {
      return 0 === this._a ? "transparent" : !(this._a < 1) && (I[m(this._r, this._g, this._b, true)] || false);
    }, toFilter: function(e2) {
      var t2 = "#" + b(this._r, this._g, this._b, this._a), r3 = t2, n2 = this._gradientType ? "GradientType = 1, " : "";
      if (e2) {
        var a2 = g(e2);
        r3 = "#" + b(a2._r, a2._g, a2._b, a2._a);
      }
      return "progid:DXImageTransform.Microsoft.gradient(" + n2 + "startColorstr=" + t2 + ",endColorstr=" + r3 + ")";
    }, toString: function(e2) {
      var t2 = !!e2;
      e2 = e2 || this._format;
      var r3 = false, n2 = this._a < 1 && this._a >= 0;
      return !t2 && n2 && ("hex" === e2 || "hex6" === e2 || "hex3" === e2 || "hex4" === e2 || "hex8" === e2 || "name" === e2) ? "name" === e2 && 0 === this._a ? this.toName() : this.toRgbString() : ("rgb" === e2 && (r3 = this.toRgbString()), "prgb" === e2 && (r3 = this.toPercentageRgbString()), ("hex" === e2 || "hex6" === e2) && (r3 = this.toHexString()), "hex3" === e2 && (r3 = this.toHexString(true)), "hex4" === e2 && (r3 = this.toHex8String(true)), "hex8" === e2 && (r3 = this.toHex8String()), "name" === e2 && (r3 = this.toName()), "hsl" === e2 && (r3 = this.toHslString()), "hsv" === e2 && (r3 = this.toHsvString()), r3 || this.toHexString());
    }, clone: function() {
      return g(this.toString());
    }, _applyModification: function(e2, t2) {
      var r3 = e2.apply(null, [this].concat([].slice.call(t2)));
      return this._r = r3._r, this._g = r3._g, this._b = r3._b, this.setAlpha(r3._a), this;
    }, lighten: function() {
      return this._applyModification(x, arguments);
    }, brighten: function() {
      return this._applyModification(A, arguments);
    }, darken: function() {
      return this._applyModification(k, arguments);
    }, desaturate: function() {
      return this._applyModification(_, arguments);
    }, saturate: function() {
      return this._applyModification(y, arguments);
    }, greyscale: function() {
      return this._applyModification(v, arguments);
    }, spin: function() {
      return this._applyModification(S, arguments);
    }, _applyCombination: function(e2, t2) {
      return e2.apply(null, [this].concat([].slice.call(t2)));
    }, analogous: function() {
      return this._applyCombination(j, arguments);
    }, complement: function() {
      return this._applyCombination(w, arguments);
    }, monochromatic: function() {
      return this._applyCombination(C, arguments);
    }, splitcomplement: function() {
      return this._applyCombination(R, arguments);
    }, triad: function() {
      return this._applyCombination(F, arguments);
    }, tetrad: function() {
      return this._applyCombination(O, arguments);
    } }, g.fromRatio = function(e2, t2) {
      if ("object" == typeof e2) {
        var r3 = {};
        for (var n2 in e2) e2.hasOwnProperty(n2) && ("a" === n2 ? r3[n2] = e2[n2] : r3[n2] = $(e2[n2]));
        e2 = r3;
      }
      return g(e2, t2);
    }, g.equals = function(e2, t2) {
      return !!e2 && !!t2 && g(e2).toRgbString() == g(t2).toRgbString();
    }, g.random = function() {
      return g.fromRatio({ r: h(), g: h(), b: h() });
    }, g.mix = function(e2, t2, r3) {
      r3 = 0 === r3 ? 0 : r3 || 50;
      var n2 = g(e2).toRgb(), a2 = g(t2).toRgb(), i2 = r3 / 100;
      return g({ r: (a2.r - n2.r) * i2 + n2.r, g: (a2.g - n2.g) * i2 + n2.g, b: (a2.b - n2.b) * i2 + n2.b, a: (a2.a - n2.a) * i2 + n2.a });
    }, g.readability = function(e2, t2) {
      var n2 = g(e2), a2 = g(t2);
      return (r2.max(n2.getLuminance(), a2.getLuminance()) + 0.05) / (r2.min(n2.getLuminance(), a2.getLuminance()) + 0.05);
    }, g.isReadable = function(e2, t2, r3) {
      var n2, a2, i2, s2, o2, l2 = g.readability(e2, t2);
      switch (o2 = false, (a2 = ((n2 = (n2 = r3) || { level: "AA", size: "small" }).level || "AA").toUpperCase(), i2 = (n2.size || "small").toLowerCase(), "AA" !== a2 && "AAA" !== a2 && (a2 = "AA"), "small" !== i2 && "large" !== i2 && (i2 = "small"), s2 = { level: a2, size: i2 }).level + s2.size) {
        case "AAsmall":
        case "AAAlarge":
          o2 = l2 >= 4.5;
          break;
        case "AAlarge":
          o2 = l2 >= 3;
          break;
        case "AAAsmall":
          o2 = l2 >= 7;
      }
      return o2;
    }, g.mostReadable = function(e2, t2, r3) {
      var n2, a2, i2, s2, o2 = null, l2 = 0;
      a2 = (r3 = r3 || {}).includeFallbackColors, i2 = r3.level, s2 = r3.size;
      for (var c2 = 0; c2 < t2.length; c2++) (n2 = g.readability(e2, t2[c2])) > l2 && (l2 = n2, o2 = g(t2[c2]));
      return g.isReadable(e2, o2, { level: i2, size: s2 }) || !a2 ? o2 : (r3.includeFallbackColors = false, g.mostReadable(e2, ["#fff", "#000"], r3));
    };
    var T = g.names = { aliceblue: "f0f8ff", antiquewhite: "faebd7", aqua: "0ff", aquamarine: "7fffd4", azure: "f0ffff", beige: "f5f5dc", bisque: "ffe4c4", black: "000", blanchedalmond: "ffebcd", blue: "00f", blueviolet: "8a2be2", brown: "a52a2a", burlywood: "deb887", burntsienna: "ea7e5d", cadetblue: "5f9ea0", chartreuse: "7fff00", chocolate: "d2691e", coral: "ff7f50", cornflowerblue: "6495ed", cornsilk: "fff8dc", crimson: "dc143c", cyan: "0ff", darkblue: "00008b", darkcyan: "008b8b", darkgoldenrod: "b8860b", darkgray: "a9a9a9", darkgreen: "006400", darkgrey: "a9a9a9", darkkhaki: "bdb76b", darkmagenta: "8b008b", darkolivegreen: "556b2f", darkorange: "ff8c00", darkorchid: "9932cc", darkred: "8b0000", darksalmon: "e9967a", darkseagreen: "8fbc8f", darkslateblue: "483d8b", darkslategray: "2f4f4f", darkslategrey: "2f4f4f", darkturquoise: "00ced1", darkviolet: "9400d3", deeppink: "ff1493", deepskyblue: "00bfff", dimgray: "696969", dimgrey: "696969", dodgerblue: "1e90ff", firebrick: "b22222", floralwhite: "fffaf0", forestgreen: "228b22", fuchsia: "f0f", gainsboro: "dcdcdc", ghostwhite: "f8f8ff", gold: "ffd700", goldenrod: "daa520", gray: "808080", green: "008000", greenyellow: "adff2f", grey: "808080", honeydew: "f0fff0", hotpink: "ff69b4", indianred: "cd5c5c", indigo: "4b0082", ivory: "fffff0", khaki: "f0e68c", lavender: "e6e6fa", lavenderblush: "fff0f5", lawngreen: "7cfc00", lemonchiffon: "fffacd", lightblue: "add8e6", lightcoral: "f08080", lightcyan: "e0ffff", lightgoldenrodyellow: "fafad2", lightgray: "d3d3d3", lightgreen: "90ee90", lightgrey: "d3d3d3", lightpink: "ffb6c1", lightsalmon: "ffa07a", lightseagreen: "20b2aa", lightskyblue: "87cefa", lightslategray: "789", lightslategrey: "789", lightsteelblue: "b0c4de", lightyellow: "ffffe0", lime: "0f0", limegreen: "32cd32", linen: "faf0e6", magenta: "f0f", maroon: "800000", mediumaquamarine: "66cdaa", mediumblue: "0000cd", mediumorchid: "ba55d3", mediumpurple: "9370db", mediumseagreen: "3cb371", mediumslateblue: "7b68ee", mediumspringgreen: "00fa9a", mediumturquoise: "48d1cc", mediumvioletred: "c71585", midnightblue: "191970", mintcream: "f5fffa", mistyrose: "ffe4e1", moccasin: "ffe4b5", navajowhite: "ffdead", navy: "000080", oldlace: "fdf5e6", olive: "808000", olivedrab: "6b8e23", orange: "ffa500", orangered: "ff4500", orchid: "da70d6", palegoldenrod: "eee8aa", palegreen: "98fb98", paleturquoise: "afeeee", palevioletred: "db7093", papayawhip: "ffefd5", peachpuff: "ffdab9", peru: "cd853f", pink: "ffc0cb", plum: "dda0dd", powderblue: "b0e0e6", purple: "800080", rebeccapurple: "663399", red: "f00", rosybrown: "bc8f8f", royalblue: "4169e1", saddlebrown: "8b4513", salmon: "fa8072", sandybrown: "f4a460", seagreen: "2e8b57", seashell: "fff5ee", sienna: "a0522d", silver: "c0c0c0", skyblue: "87ceeb", slateblue: "6a5acd", slategray: "708090", slategrey: "708090", snow: "fffafa", springgreen: "00ff7f", steelblue: "4682b4", tan: "d2b48c", teal: "008080", thistle: "d8bfd8", tomato: "ff6347", turquoise: "40e0d0", violet: "ee82ee", wheat: "f5deb3", white: "fff", whitesmoke: "f5f5f5", yellow: "ff0", yellowgreen: "9acd32" }, I = g.hexNames = (function(e2) {
      var t2 = {};
      for (var r3 in e2) e2.hasOwnProperty(r3) && (t2[e2[r3]] = r3);
      return t2;
    })(T);
    function H(e2) {
      return (isNaN(e2 = parseFloat(e2)) || e2 < 0 || e2 > 1) && (e2 = 1), e2;
    }
    function P(e2, t2) {
      "string" == typeof (n2 = e2) && -1 != n2.indexOf(".") && 1 === parseFloat(n2) && (e2 = "100%");
      var n2, a2, i2 = "string" == typeof (a2 = e2) && -1 != a2.indexOf("%");
      return (e2 = f(t2, u(0, parseFloat(e2))), i2 && (e2 = parseInt(e2 * t2, 10) / 100), 1e-6 > r2.abs(e2 - t2)) ? 1 : e2 % t2 / parseFloat(t2);
    }
    function E(e2) {
      return f(1, u(0, e2));
    }
    function L(e2) {
      return parseInt(e2, 16);
    }
    function M(e2) {
      return 1 == e2.length ? "0" + e2 : "" + e2;
    }
    function $(e2) {
      return e2 <= 1 && (e2 = 100 * e2 + "%"), e2;
    }
    function G(e2) {
      return r2.round(255 * parseFloat(e2)).toString(16);
    }
    var N = (a = "[\\s|\\(]+(" + (n = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")\\s*\\)?", i = "[\\s|\\(]+(" + n + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")[,|\\s]+(" + n + ")\\s*\\)?", { CSS_UNIT: new RegExp(n), rgb: RegExp("rgb" + a), rgba: RegExp("rgba" + i), hsl: RegExp("hsl" + a), hsla: RegExp("hsla" + i), hsv: RegExp("hsv" + a), hsva: RegExp("hsva" + i), hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/, hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/, hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/ });
    function U(e2) {
      return !!N.CSS_UNIT.exec(e2);
    }
    if (t.exports) t.exports = g;
    else if ("function" == typeof define && define.amd) e.r, void 0 !== g && e.v(g);
    else window.tinycolor = g;
  })(Math);
}, 103104, (e) => {
  "use strict";
  e.s(["Hq", 0, "Agent", "Up", 0, "Airtable", "$D", 0, "Amplitude", "TJ", 0, "App Store", "LE", 0, "Asana", "aR", 0, "Atlassian", "eP", 0, "AWS", "Rj", 0, "Blinkfire", "D6", 0, "Box", "V0", 0, "Business", "MC", 0, "ChatGPT", "Ld", 0, "Claude", "dh", 0, "Clay", "$F", 0, "ClickUp", "LC", 0, "Dropbox", "lE", 0, "Egnyte", "Us", 0, "Enterprise", "_", 0, "Excel", "A7", 0, "Fathom", "fP", 0, "Figma", "Y7", 0, "Fireflies", "hf", 0, "FLORA", "rN", 0, "Flux", "ks", 0, "folderId", "$b", 0, "Free", "DG", 0, "Frontify", "xa", 0, "Gamma 5", "To", 0, "Gamma Agent", "rS", 0, "gamma", "H0", 0, "gammas", "Tu", 0, "Gamma Business", "Lg", 0, "Gamma Enterprise", "UF", 0, "Gamma Plus", "Wk", 0, "Gamma", "F7", 0, "Gamma Pro", "sr", 0, "success@gamma.app", "yW", 0, "support@gamma.app", "fj", 0, "Gamma Team", "hK", 0, "Gamma Ultra", "Mv", 0, "Gong", "XR", 0, "Google Drive", "hM", 0, "Google Play", "XS", 0, "Google", "PI", 0, "Google Slides", "oC", 0, "Granola", "oV", 0, "Hex", "YB", 0, "Highspot", "SW", 0, "HubSpot", "PE", 0, "Ideogram", "Oo", 0, "Imagine", "vI", 0, "Intercom", "J5", 0, "Keynote", "cU", 0, "Lab", "g$", 0, "Linear", "z9", 0, "LinkedIn", "x_", 0, "Make", "Aa", 0, "Microsoft 365", "OB", 0, "Microsoft Fabric", "Xo", 0, "Microsoft", "eJ", 0, "Monday.com", "cG", 0, "Notion", "f9", 0, "Office 365", "rt", 0, "Okta", "DT", 0, "OneDrive", "cY", 0, "OneNote", "WU", 0, "OpenAI", "p3", 0, "Orange Logic", "cb", 0, "Plus", "Nm", 0, "PowerPoint", "xP", 0, "ProductNow", "l", 0, "Pro", "S1", 0, "Quotient", "kS", 0, "Read AI", "Ki", 0, "Responsive", "Lb", 0, "Salesforce Headless 360", "LW", 0, "Salesforce", "Tx", 0, "Sentry", "jL", 0, "SharePoint", "WK", 0, "Slack", "o", 0, "StackOne", "me", 0, "Stripe", "b4", 0, "Team", "e4", 0, "gammaId", "sO", 0, "themeId", "Fp", 0, "Townie", "JQ", 0, "Town", "I0", 0, "Ultra", "zF", 0, "UserEvidence", "zG", 0, "Word", "Av", 0, "Zapier"]);
}]);
