;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a28d0c98-51c7-37d3-ed4f-8e6c11732951");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 370379, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), a = e.i(216912), i = e.i(244180), o = e.i(358003);
  let s = (0, a.f)(function(e2, a2) {
    let s2 = (0, i.y)("Code", e2), { className: u, ...d } = (0, n.f)(e2);
    return (0, t.jsx)(o.f.code, { ref: a2, className: (0, r.f)("chakra-code", e2.className), ...d, __css: { display: "inline-block", ...s2 } });
  });
  s.displayName = "Code", e.s(["f", 0, s]);
}, 381043, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(751482), r = e.i(191788);
  let a = (0, r.createContext)({ getDocument: () => document, getWindow: () => window });
  function i(e2) {
    let { children: n2, environment: i2, disabled: o } = e2, s = (0, r.useRef)(null), u = (0, r.useMemo)(() => i2 || { getDocument: () => s.current?.ownerDocument ?? document, getWindow: () => s.current?.ownerDocument.defaultView ?? window }, [i2]), d = !o || !i2;
    return (0, t.jsxs)(a.Provider, { value: u, children: [n2, d && (0, t.jsx)("span", { id: "__chakra_env", hidden: true, ref: s })] });
  }
  a.displayName = "EnvironmentContext", i.displayName = "EnvironmentProvider", e.s(["B", 0, i, "S", 0, function({ defer: e2 } = {}) {
    let [, t2] = (0, r.useReducer)((e3) => e3 + 1, 0);
    return (0, n.f)(() => {
      e2 && t2();
    }, [e2]), (0, r.useContext)(a);
  }]);
}, 641295, 379557, (e) => {
  "use strict";
  var t = e.i(95201), n = e.i(724836), r = e.i(243521), a = e.i(16120);
  function i(e2) {
    let n2 = (0, t.C)(e2) ? e2 : { fallback: e2 ?? "base" }, i2 = (0, a.f)().__breakpoints.details.map(({ minMaxQuery: e3, breakpoint: t2 }) => ({ breakpoint: t2, query: e3.replace("@media screen and ", "") })), o = i2.map((e3) => e3.breakpoint === n2.fallback), s = (0, r.f)(i2.map((e3) => e3.query), { fallback: o, ssr: n2.ssr }).findIndex((e3) => true == e3);
    return i2[s]?.breakpoint ?? n2.fallback;
  }
  e.s(["f", 0, i], 379557), e.s(["f", 0, function(e2, r2) {
    let o = i((0, t.C)(r2) ? r2 : { fallback: r2 ?? "base" }), s = (0, a.f)();
    if (!o) return;
    let u = Array.from(s.__breakpoints?.keys || []);
    return (function(e3, t2, r3 = n.e) {
      let a2 = Object.keys(e3).indexOf(t2);
      if (-1 !== a2) return e3[t2];
      let i2 = r3.indexOf(t2);
      for (; i2 >= 0; ) {
        let t3 = r3[i2];
        if (e3.hasOwnProperty(t3)) {
          a2 = i2;
          break;
        }
        i2 -= 1;
      }
      if (-1 !== a2) return e3[r3[a2]];
    })(Array.isArray(e2) ? Object.fromEntries(Object.entries((0, n.T)(e2, u)).map(([e3, t2]) => [e3, t2])) : e2, o, u);
  }], 641295);
}, 243521, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(381043);
  e.s(["f", 0, function(e2, r = {}) {
    let { ssr: a = true, fallback: i } = r, { getWindow: o } = (0, n.S)(), s = Array.isArray(e2) ? e2 : [e2], u = Array.isArray(i) ? i : [i];
    u = u.filter((e3) => null != e3);
    let [d, l] = (0, t.useState)(() => s.map((e3, t2) => ({ media: e3, matches: a ? !!u[t2] : o().matchMedia(e3).matches })));
    return (0, t.useEffect)(() => {
      let e3 = o();
      l(s.map((t3) => ({ media: t3, matches: e3.matchMedia(t3).matches })));
      let t2 = s.map((t3) => e3.matchMedia(t3)), n2 = (e4) => {
        l((t3) => t3.slice().map((t4) => t4.media === e4.media ? { ...t4, matches: e4.matches } : t4));
      };
      return t2.forEach((e4) => {
        "function" == typeof e4.addListener ? e4.addListener(n2) : e4.addEventListener("change", n2);
      }), () => {
        t2.forEach((e4) => {
          "function" == typeof e4.removeListener ? e4.removeListener(n2) : e4.removeEventListener("change", n2);
        });
      };
    }, [o]), d.map((e3) => e3.matches);
  }]);
}, 792042, (e) => {
  "use strict";
  var t = e.i(550216), n = e.i(527861), r = e.i(347730), a = e.i(208781), i = e.i(655561), o = e.i(9356), s = e.i(635113);
  let u = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, d = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, l = /^'([^]*?)'?$/, c = /''/g, h = /[a-zA-Z]/;
  e.s(["f", 0, function(e2, m, f) {
    let g = (0, n.f)(), w = f?.locale ?? g.locale ?? t.f, p = f?.firstWeekContainsDate ?? f?.locale?.options?.firstWeekContainsDate ?? g.firstWeekContainsDate ?? g.locale?.options?.firstWeekContainsDate ?? 1, b = f?.weekStartsOn ?? f?.locale?.options?.weekStartsOn ?? g.weekStartsOn ?? g.locale?.options?.weekStartsOn ?? 0, E = (0, s.f)(e2, f?.in);
    if (!(0, o.f)(E)) throw RangeError("Invalid time value");
    let y = m.match(d).map((e3) => {
      let t2 = e3[0];
      return "p" === t2 || "P" === t2 ? (0, a.f[t2])(e3, w.formatLong) : e3;
    }).join("").match(u).map((e3) => {
      if ("''" === e3) return { isToken: false, value: "'" };
      let t2 = e3[0];
      if ("'" === t2) {
        var n2;
        let t3;
        return { isToken: false, value: (t3 = (n2 = e3).match(l)) ? t3[1].replace(c, "'") : n2 };
      }
      if (r.f[t2]) return { isToken: true, value: e3 };
      if (t2.match(h)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t2 + "`");
      return { isToken: false, value: e3 };
    });
    w.localize.preprocessor && (y = w.localize.preprocessor(E, y));
    let S = { firstWeekContainsDate: p, weekStartsOn: b, locale: w };
    return y.map((t2) => {
      if (!t2.isToken) return t2.value;
      let n2 = t2.value;
      return (!f?.useAdditionalWeekYearTokens && (0, i.W)(n2) || !f?.useAdditionalDayOfYearTokens && (0, i.u)(n2)) && (0, i.l)(n2, m, String(e2)), (0, r.f[n2[0]])(E, n2, w.localize, S);
    }).join("");
  }]);
}, 9356, (e) => {
  "use strict";
  var t = e.i(635113);
  e.s(["f", 0, function(e2) {
    return !(!(e2 instanceof Date || "object" == typeof e2 && "[object Date]" === Object.prototype.toString.call(e2)) && "number" != typeof e2 || isNaN(+(0, t.f)(e2)));
  }], 9356);
}, 550216, 741913, 527861, 502908, 614160, 347730, 208781, 655561, (e) => {
  "use strict";
  let t = { lessThanXSeconds: { one: "less than a second", other: "less than {{count}} seconds" }, xSeconds: { one: "1 second", other: "{{count}} seconds" }, halfAMinute: "half a minute", lessThanXMinutes: { one: "less than a minute", other: "less than {{count}} minutes" }, xMinutes: { one: "1 minute", other: "{{count}} minutes" }, aboutXHours: { one: "about 1 hour", other: "about {{count}} hours" }, xHours: { one: "1 hour", other: "{{count}} hours" }, xDays: { one: "1 day", other: "{{count}} days" }, aboutXWeeks: { one: "about 1 week", other: "about {{count}} weeks" }, xWeeks: { one: "1 week", other: "{{count}} weeks" }, aboutXMonths: { one: "about 1 month", other: "about {{count}} months" }, xMonths: { one: "1 month", other: "{{count}} months" }, aboutXYears: { one: "about 1 year", other: "about {{count}} years" }, xYears: { one: "1 year", other: "{{count}} years" }, overXYears: { one: "over 1 year", other: "over {{count}} years" }, almostXYears: { one: "almost 1 year", other: "almost {{count}} years" } };
  function n(e2) {
    return (t2 = {}) => {
      let n2 = t2.width ? String(t2.width) : e2.defaultWidth;
      return e2.formats[n2] || e2.formats[e2.defaultWidth];
    };
  }
  let r = { date: n({ formats: { full: "EEEE, MMMM do, y", long: "MMMM do, y", medium: "MMM d, y", short: "MM/dd/yyyy" }, defaultWidth: "full" }), time: n({ formats: { full: "h:mm:ss a zzzz", long: "h:mm:ss a z", medium: "h:mm:ss a", short: "h:mm a" }, defaultWidth: "full" }), dateTime: n({ formats: { full: "{{date}} 'at' {{time}}", long: "{{date}} 'at' {{time}}", medium: "{{date}}, {{time}}", short: "{{date}}, {{time}}" }, defaultWidth: "full" }) }, a = { lastWeek: "'last' eeee 'at' p", yesterday: "'yesterday at' p", today: "'today at' p", tomorrow: "'tomorrow at' p", nextWeek: "eeee 'at' p", other: "P" };
  function i(e2) {
    return (t2, n2) => {
      let r2;
      if ("formatting" === (n2?.context ? String(n2.context) : "standalone") && e2.formattingValues) {
        let t3 = e2.defaultFormattingWidth || e2.defaultWidth, a2 = n2?.width ? String(n2.width) : t3;
        r2 = e2.formattingValues[a2] || e2.formattingValues[t3];
      } else {
        let t3 = e2.defaultWidth, a2 = n2?.width ? String(n2.width) : e2.defaultWidth;
        r2 = e2.values[a2] || e2.values[t3];
      }
      return r2[e2.argumentCallback ? e2.argumentCallback(t2) : t2];
    };
  }
  function o(e2) {
    return (t2, n2 = {}) => {
      let r2, a2 = n2.width, i2 = a2 && e2.matchPatterns[a2] || e2.matchPatterns[e2.defaultMatchWidth], o2 = t2.match(i2);
      if (!o2) return null;
      let s2 = o2[0], u2 = a2 && e2.parsePatterns[a2] || e2.parsePatterns[e2.defaultParseWidth], d2 = Array.isArray(u2) ? (function(e3, t3) {
        for (let n3 = 0; n3 < e3.length; n3++) if (t3(e3[n3])) return n3;
      })(u2, (e3) => e3.test(s2)) : (function(e3, t3) {
        for (let n3 in e3) if (Object.prototype.hasOwnProperty.call(e3, n3) && t3(e3[n3])) return n3;
      })(u2, (e3) => e3.test(s2));
      return r2 = e2.valueCallback ? e2.valueCallback(d2) : d2, { value: r2 = n2.valueCallback ? n2.valueCallback(r2) : r2, rest: t2.slice(s2.length) };
    };
  }
  let s = { code: "en-US", formatDistance: (e2, n2, r2) => {
    let a2, i2 = t[e2];
    if (a2 = "string" == typeof i2 ? i2 : 1 === n2 ? i2.one : i2.other.replace("{{count}}", n2.toString()), r2?.addSuffix) if (r2.comparison && r2.comparison > 0) return "in " + a2;
    else return a2 + " ago";
    return a2;
  }, formatLong: r, formatRelative: (e2, t2, n2, r2) => a[e2], localize: { ordinalNumber: (e2, t2) => {
    let n2 = Number(e2), r2 = n2 % 100;
    if (r2 > 20 || r2 < 10) switch (r2 % 10) {
      case 1:
        return n2 + "st";
      case 2:
        return n2 + "nd";
      case 3:
        return n2 + "rd";
    }
    return n2 + "th";
  }, era: i({ values: { narrow: ["B", "A"], abbreviated: ["BC", "AD"], wide: ["Before Christ", "Anno Domini"] }, defaultWidth: "wide" }), quarter: i({ values: { narrow: ["1", "2", "3", "4"], abbreviated: ["Q1", "Q2", "Q3", "Q4"], wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"] }, defaultWidth: "wide", argumentCallback: (e2) => e2 - 1 }), month: i({ values: { narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] }, defaultWidth: "wide" }), day: i({ values: { narrow: ["S", "M", "T", "W", "T", "F", "S"], short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] }, defaultWidth: "wide" }), dayPeriod: i({ values: { narrow: { am: "a", pm: "p", midnight: "mi", noon: "n", morning: "morning", afternoon: "afternoon", evening: "evening", night: "night" }, abbreviated: { am: "AM", pm: "PM", midnight: "midnight", noon: "noon", morning: "morning", afternoon: "afternoon", evening: "evening", night: "night" }, wide: { am: "a.m.", pm: "p.m.", midnight: "midnight", noon: "noon", morning: "morning", afternoon: "afternoon", evening: "evening", night: "night" } }, defaultWidth: "wide", formattingValues: { narrow: { am: "a", pm: "p", midnight: "mi", noon: "n", morning: "in the morning", afternoon: "in the afternoon", evening: "in the evening", night: "at night" }, abbreviated: { am: "AM", pm: "PM", midnight: "midnight", noon: "noon", morning: "in the morning", afternoon: "in the afternoon", evening: "in the evening", night: "at night" }, wide: { am: "a.m.", pm: "p.m.", midnight: "midnight", noon: "noon", morning: "in the morning", afternoon: "in the afternoon", evening: "in the evening", night: "at night" } }, defaultFormattingWidth: "wide" }) }, match: { ordinalNumber: (l = { matchPattern: /^(\d+)(th|st|nd|rd)?/i, parsePattern: /\d+/i, valueCallback: (e2) => parseInt(e2, 10) }, (e2, t2 = {}) => {
    let n2 = e2.match(l.matchPattern);
    if (!n2) return null;
    let r2 = n2[0], a2 = e2.match(l.parsePattern);
    if (!a2) return null;
    let i2 = l.valueCallback ? l.valueCallback(a2[0]) : a2[0];
    return { value: i2 = t2.valueCallback ? t2.valueCallback(i2) : i2, rest: e2.slice(r2.length) };
  }), era: o({ matchPatterns: { narrow: /^(b|a)/i, abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i, wide: /^(before christ|before common era|anno domini|common era)/i }, defaultMatchWidth: "wide", parsePatterns: { any: [/^b/i, /^(a|c)/i] }, defaultParseWidth: "any" }), quarter: o({ matchPatterns: { narrow: /^[1234]/i, abbreviated: /^q[1234]/i, wide: /^[1234](th|st|nd|rd)? quarter/i }, defaultMatchWidth: "wide", parsePatterns: { any: [/1/i, /2/i, /3/i, /4/i] }, defaultParseWidth: "any", valueCallback: (e2) => e2 + 1 }), month: o({ matchPatterns: { narrow: /^[jfmasond]/i, abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i, wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i }, defaultMatchWidth: "wide", parsePatterns: { narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i], any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i] }, defaultParseWidth: "any" }), day: o({ matchPatterns: { narrow: /^[smtwf]/i, short: /^(su|mo|tu|we|th|fr|sa)/i, abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i, wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i }, defaultMatchWidth: "wide", parsePatterns: { narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i], any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i] }, defaultParseWidth: "any" }), dayPeriod: o({ matchPatterns: { narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i, any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i }, defaultMatchWidth: "any", parsePatterns: { any: { am: /^a/i, pm: /^p/i, midnight: /^mi/i, noon: /^no/i, morning: /morning/i, afternoon: /afternoon/i, evening: /evening/i, night: /night/i } }, defaultParseWidth: "any" }) }, options: { weekStartsOn: 0, firstWeekContainsDate: 1 } };
  e.s(["f", 0, s], 741913), e.s(["f", 0, s], 550216);
  let u = {};
  function d() {
    return u;
  }
  e.s(["f", 0, d], 527861);
  var l, c = e.i(782415), h = e.i(635113), m = e.i(402848);
  function f(e2, t2) {
    let n2 = d(), r2 = t2?.weekStartsOn ?? t2?.locale?.options?.weekStartsOn ?? n2.weekStartsOn ?? n2.locale?.options?.weekStartsOn ?? 0, a2 = (0, h.f)(e2, t2?.in), i2 = a2.getDay();
    return a2.setDate(a2.getDate() - (7 * (i2 < r2) + i2 - r2)), a2.setHours(0, 0, 0, 0), a2;
  }
  function g(e2, t2) {
    return f(e2, { ...t2, weekStartsOn: 1 });
  }
  e.s(["f", 0, f], 502908);
  var w = e.i(498170);
  function p(e2, t2) {
    let n2 = (0, h.f)(e2, t2?.in), r2 = n2.getFullYear(), a2 = (0, w.f)(n2, 0);
    a2.setFullYear(r2 + 1, 0, 4), a2.setHours(0, 0, 0, 0);
    let i2 = g(a2), o2 = (0, w.f)(n2, 0);
    o2.setFullYear(r2, 0, 4), o2.setHours(0, 0, 0, 0);
    let s2 = g(o2);
    return n2.getTime() >= i2.getTime() ? r2 + 1 : n2.getTime() >= s2.getTime() ? r2 : r2 - 1;
  }
  function b(e2, t2) {
    let n2 = (0, h.f)(e2, t2?.in), r2 = n2.getFullYear(), a2 = d(), i2 = t2?.firstWeekContainsDate ?? t2?.locale?.options?.firstWeekContainsDate ?? a2.firstWeekContainsDate ?? a2.locale?.options?.firstWeekContainsDate ?? 1, o2 = (0, w.f)(t2?.in || e2, 0);
    o2.setFullYear(r2 + 1, 0, i2), o2.setHours(0, 0, 0, 0);
    let s2 = f(o2, t2), u2 = (0, w.f)(t2?.in || e2, 0);
    u2.setFullYear(r2, 0, i2), u2.setHours(0, 0, 0, 0);
    let l2 = f(u2, t2);
    return +n2 >= +s2 ? r2 + 1 : +n2 >= +l2 ? r2 : r2 - 1;
  }
  function E(e2, t2) {
    let n2 = Math.abs(e2).toString().padStart(t2, "0");
    return (e2 < 0 ? "-" : "") + n2;
  }
  e.s(["f", 0, E], 614160);
  let y = { y(e2, t2) {
    let n2 = e2.getFullYear(), r2 = n2 > 0 ? n2 : 1 - n2;
    return E("yy" === t2 ? r2 % 100 : r2, t2.length);
  }, M(e2, t2) {
    let n2 = e2.getMonth();
    return "M" === t2 ? String(n2 + 1) : E(n2 + 1, 2);
  }, d: (e2, t2) => E(e2.getDate(), t2.length), a(e2, t2) {
    let n2 = e2.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t2) {
      case "a":
      case "aa":
        return n2.toUpperCase();
      case "aaa":
        return n2;
      case "aaaaa":
        return n2[0];
      default:
        return "am" === n2 ? "a.m." : "p.m.";
    }
  }, h: (e2, t2) => E(e2.getHours() % 12 || 12, t2.length), H: (e2, t2) => E(e2.getHours(), t2.length), m: (e2, t2) => E(e2.getMinutes(), t2.length), s: (e2, t2) => E(e2.getSeconds(), t2.length), S(e2, t2) {
    let n2 = t2.length;
    return E(Math.trunc(e2.getMilliseconds() * Math.pow(10, n2 - 3)), t2.length);
  } };
  function S(e2, t2 = "") {
    let n2 = e2 > 0 ? "-" : "+", r2 = Math.abs(e2), a2 = Math.trunc(r2 / 60), i2 = r2 % 60;
    return 0 === i2 ? n2 + String(a2) : n2 + String(a2) + t2 + E(i2, 2);
  }
  function A(e2, t2) {
    return e2 % 60 == 0 ? (e2 > 0 ? "-" : "+") + E(Math.abs(e2) / 60, 2) : _(e2, t2);
  }
  function _(e2, t2 = "") {
    let n2 = Math.abs(e2);
    return (e2 > 0 ? "-" : "+") + E(Math.trunc(n2 / 60), 2) + t2 + E(n2 % 60, 2);
  }
  e.s(["f", 0, { G: function(e2, t2, n2) {
    let r2 = +(e2.getFullYear() > 0);
    switch (t2) {
      case "G":
      case "GG":
      case "GGG":
        return n2.era(r2, { width: "abbreviated" });
      case "GGGGG":
        return n2.era(r2, { width: "narrow" });
      default:
        return n2.era(r2, { width: "wide" });
    }
  }, y: function(e2, t2, n2) {
    if ("yo" === t2) {
      let t3 = e2.getFullYear();
      return n2.ordinalNumber(t3 > 0 ? t3 : 1 - t3, { unit: "year" });
    }
    return y.y(e2, t2);
  }, Y: function(e2, t2, n2, r2) {
    let a2 = b(e2, r2), i2 = a2 > 0 ? a2 : 1 - a2;
    return "YY" === t2 ? E(i2 % 100, 2) : "Yo" === t2 ? n2.ordinalNumber(i2, { unit: "year" }) : E(i2, t2.length);
  }, R: function(e2, t2) {
    return E(p(e2), t2.length);
  }, u: function(e2, t2) {
    return E(e2.getFullYear(), t2.length);
  }, Q: function(e2, t2, n2) {
    let r2 = Math.ceil((e2.getMonth() + 1) / 3);
    switch (t2) {
      case "Q":
        return String(r2);
      case "QQ":
        return E(r2, 2);
      case "Qo":
        return n2.ordinalNumber(r2, { unit: "quarter" });
      case "QQQ":
        return n2.quarter(r2, { width: "abbreviated", context: "formatting" });
      case "QQQQQ":
        return n2.quarter(r2, { width: "narrow", context: "formatting" });
      default:
        return n2.quarter(r2, { width: "wide", context: "formatting" });
    }
  }, q: function(e2, t2, n2) {
    let r2 = Math.ceil((e2.getMonth() + 1) / 3);
    switch (t2) {
      case "q":
        return String(r2);
      case "qq":
        return E(r2, 2);
      case "qo":
        return n2.ordinalNumber(r2, { unit: "quarter" });
      case "qqq":
        return n2.quarter(r2, { width: "abbreviated", context: "standalone" });
      case "qqqqq":
        return n2.quarter(r2, { width: "narrow", context: "standalone" });
      default:
        return n2.quarter(r2, { width: "wide", context: "standalone" });
    }
  }, M: function(e2, t2, n2) {
    let r2 = e2.getMonth();
    switch (t2) {
      case "M":
      case "MM":
        return y.M(e2, t2);
      case "Mo":
        return n2.ordinalNumber(r2 + 1, { unit: "month" });
      case "MMM":
        return n2.month(r2, { width: "abbreviated", context: "formatting" });
      case "MMMMM":
        return n2.month(r2, { width: "narrow", context: "formatting" });
      default:
        return n2.month(r2, { width: "wide", context: "formatting" });
    }
  }, L: function(e2, t2, n2) {
    let r2 = e2.getMonth();
    switch (t2) {
      case "L":
        return String(r2 + 1);
      case "LL":
        return E(r2 + 1, 2);
      case "Lo":
        return n2.ordinalNumber(r2 + 1, { unit: "month" });
      case "LLL":
        return n2.month(r2, { width: "abbreviated", context: "standalone" });
      case "LLLLL":
        return n2.month(r2, { width: "narrow", context: "standalone" });
      default:
        return n2.month(r2, { width: "wide", context: "standalone" });
    }
  }, w: function(e2, t2, n2, r2) {
    let a2, i2, o2, s2, u2, l2 = Math.round((f(a2 = (0, h.f)(e2, r2?.in), r2) - (i2 = d(), o2 = r2?.firstWeekContainsDate ?? r2?.locale?.options?.firstWeekContainsDate ?? i2.firstWeekContainsDate ?? i2.locale?.options?.firstWeekContainsDate ?? 1, s2 = b(a2, r2), (u2 = (0, w.f)(r2?.in || a2, 0)).setFullYear(s2, 0, o2), u2.setHours(0, 0, 0, 0), f(u2, r2))) / m.A) + 1;
    return "wo" === t2 ? n2.ordinalNumber(l2, { unit: "week" }) : E(l2, t2.length);
  }, I: function(e2, t2, n2) {
    let r2, a2, i2, o2 = Math.round((g(r2 = (0, h.f)(e2, void 0)) - (a2 = p(r2, void 0), (i2 = (0, w.f)(r2, 0)).setFullYear(a2, 0, 4), i2.setHours(0, 0, 0, 0), g(i2))) / m.A) + 1;
    return "Io" === t2 ? n2.ordinalNumber(o2, { unit: "week" }) : E(o2, t2.length);
  }, d: function(e2, t2, n2) {
    return "do" === t2 ? n2.ordinalNumber(e2.getDate(), { unit: "date" }) : y.d(e2, t2);
  }, D: function(e2, t2, n2) {
    let r2, a2, i2 = (r2 = (0, h.f)(e2, void 0), (0, c.f)(r2, ((a2 = (0, h.f)(r2, void 0)).setFullYear(a2.getFullYear(), 0, 1), a2.setHours(0, 0, 0, 0), a2)) + 1);
    return "Do" === t2 ? n2.ordinalNumber(i2, { unit: "dayOfYear" }) : E(i2, t2.length);
  }, E: function(e2, t2, n2) {
    let r2 = e2.getDay();
    switch (t2) {
      case "E":
      case "EE":
      case "EEE":
        return n2.day(r2, { width: "abbreviated", context: "formatting" });
      case "EEEEE":
        return n2.day(r2, { width: "narrow", context: "formatting" });
      case "EEEEEE":
        return n2.day(r2, { width: "short", context: "formatting" });
      default:
        return n2.day(r2, { width: "wide", context: "formatting" });
    }
  }, e: function(e2, t2, n2, r2) {
    let a2 = e2.getDay(), i2 = (a2 - r2.weekStartsOn + 8) % 7 || 7;
    switch (t2) {
      case "e":
        return String(i2);
      case "ee":
        return E(i2, 2);
      case "eo":
        return n2.ordinalNumber(i2, { unit: "day" });
      case "eee":
        return n2.day(a2, { width: "abbreviated", context: "formatting" });
      case "eeeee":
        return n2.day(a2, { width: "narrow", context: "formatting" });
      case "eeeeee":
        return n2.day(a2, { width: "short", context: "formatting" });
      default:
        return n2.day(a2, { width: "wide", context: "formatting" });
    }
  }, c: function(e2, t2, n2, r2) {
    let a2 = e2.getDay(), i2 = (a2 - r2.weekStartsOn + 8) % 7 || 7;
    switch (t2) {
      case "c":
        return String(i2);
      case "cc":
        return E(i2, t2.length);
      case "co":
        return n2.ordinalNumber(i2, { unit: "day" });
      case "ccc":
        return n2.day(a2, { width: "abbreviated", context: "standalone" });
      case "ccccc":
        return n2.day(a2, { width: "narrow", context: "standalone" });
      case "cccccc":
        return n2.day(a2, { width: "short", context: "standalone" });
      default:
        return n2.day(a2, { width: "wide", context: "standalone" });
    }
  }, i: function(e2, t2, n2) {
    let r2 = e2.getDay(), a2 = 0 === r2 ? 7 : r2;
    switch (t2) {
      case "i":
        return String(a2);
      case "ii":
        return E(a2, t2.length);
      case "io":
        return n2.ordinalNumber(a2, { unit: "day" });
      case "iii":
        return n2.day(r2, { width: "abbreviated", context: "formatting" });
      case "iiiii":
        return n2.day(r2, { width: "narrow", context: "formatting" });
      case "iiiiii":
        return n2.day(r2, { width: "short", context: "formatting" });
      default:
        return n2.day(r2, { width: "wide", context: "formatting" });
    }
  }, a: function(e2, t2, n2) {
    let r2 = e2.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t2) {
      case "a":
      case "aa":
        return n2.dayPeriod(r2, { width: "abbreviated", context: "formatting" });
      case "aaa":
        return n2.dayPeriod(r2, { width: "abbreviated", context: "formatting" }).toLowerCase();
      case "aaaaa":
        return n2.dayPeriod(r2, { width: "narrow", context: "formatting" });
      default:
        return n2.dayPeriod(r2, { width: "wide", context: "formatting" });
    }
  }, b: function(e2, t2, n2) {
    let r2, a2 = e2.getHours();
    switch (r2 = 12 === a2 ? "noon" : 0 === a2 ? "midnight" : a2 / 12 >= 1 ? "pm" : "am", t2) {
      case "b":
      case "bb":
        return n2.dayPeriod(r2, { width: "abbreviated", context: "formatting" });
      case "bbb":
        return n2.dayPeriod(r2, { width: "abbreviated", context: "formatting" }).toLowerCase();
      case "bbbbb":
        return n2.dayPeriod(r2, { width: "narrow", context: "formatting" });
      default:
        return n2.dayPeriod(r2, { width: "wide", context: "formatting" });
    }
  }, B: function(e2, t2, n2) {
    let r2, a2 = e2.getHours();
    switch (r2 = a2 >= 17 ? "evening" : a2 >= 12 ? "afternoon" : a2 >= 4 ? "morning" : "night", t2) {
      case "B":
      case "BB":
      case "BBB":
        return n2.dayPeriod(r2, { width: "abbreviated", context: "formatting" });
      case "BBBBB":
        return n2.dayPeriod(r2, { width: "narrow", context: "formatting" });
      default:
        return n2.dayPeriod(r2, { width: "wide", context: "formatting" });
    }
  }, h: function(e2, t2, n2) {
    if ("ho" === t2) {
      let t3 = e2.getHours() % 12;
      return 0 === t3 && (t3 = 12), n2.ordinalNumber(t3, { unit: "hour" });
    }
    return y.h(e2, t2);
  }, H: function(e2, t2, n2) {
    return "Ho" === t2 ? n2.ordinalNumber(e2.getHours(), { unit: "hour" }) : y.H(e2, t2);
  }, K: function(e2, t2, n2) {
    let r2 = e2.getHours() % 12;
    return "Ko" === t2 ? n2.ordinalNumber(r2, { unit: "hour" }) : E(r2, t2.length);
  }, k: function(e2, t2, n2) {
    let r2 = e2.getHours();
    return (0 === r2 && (r2 = 24), "ko" === t2) ? n2.ordinalNumber(r2, { unit: "hour" }) : E(r2, t2.length);
  }, m: function(e2, t2, n2) {
    return "mo" === t2 ? n2.ordinalNumber(e2.getMinutes(), { unit: "minute" }) : y.m(e2, t2);
  }, s: function(e2, t2, n2) {
    return "so" === t2 ? n2.ordinalNumber(e2.getSeconds(), { unit: "second" }) : y.s(e2, t2);
  }, S: function(e2, t2) {
    return y.S(e2, t2);
  }, X: function(e2, t2, n2) {
    let r2 = e2.getTimezoneOffset();
    if (0 === r2) return "Z";
    switch (t2) {
      case "X":
        return A(r2);
      case "XXXX":
      case "XX":
        return _(r2);
      default:
        return _(r2, ":");
    }
  }, x: function(e2, t2, n2) {
    let r2 = e2.getTimezoneOffset();
    switch (t2) {
      case "x":
        return A(r2);
      case "xxxx":
      case "xx":
        return _(r2);
      default:
        return _(r2, ":");
    }
  }, O: function(e2, t2, n2) {
    let r2 = e2.getTimezoneOffset();
    switch (t2) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + S(r2, ":");
      default:
        return "GMT" + _(r2, ":");
    }
  }, z: function(e2, t2, n2) {
    let r2 = e2.getTimezoneOffset();
    switch (t2) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + S(r2, ":");
      default:
        return "GMT" + _(r2, ":");
    }
  }, t: function(e2, t2, n2) {
    return E(Math.trunc(e2 / 1e3), t2.length);
  }, T: function(e2, t2, n2) {
    return E(+e2, t2.length);
  } }], 347730);
  let v = (e2, t2) => {
    switch (e2) {
      case "P":
        return t2.date({ width: "short" });
      case "PP":
        return t2.date({ width: "medium" });
      case "PPP":
        return t2.date({ width: "long" });
      default:
        return t2.date({ width: "full" });
    }
  }, T = (e2, t2) => {
    switch (e2) {
      case "p":
        return t2.time({ width: "short" });
      case "pp":
        return t2.time({ width: "medium" });
      case "ppp":
        return t2.time({ width: "long" });
      default:
        return t2.time({ width: "full" });
    }
  };
  e.s(["f", 0, { p: T, P: (e2, t2) => {
    let n2, r2 = e2.match(/(P+)(p+)?/) || [], a2 = r2[1], i2 = r2[2];
    if (!i2) return v(e2, t2);
    switch (a2) {
      case "P":
        n2 = t2.dateTime({ width: "short" });
        break;
      case "PP":
        n2 = t2.dateTime({ width: "medium" });
        break;
      case "PPP":
        n2 = t2.dateTime({ width: "long" });
        break;
      default:
        n2 = t2.dateTime({ width: "full" });
    }
    return n2.replace("{{date}}", v(a2, t2)).replace("{{time}}", T(i2, t2));
  } }], 208781);
  let P = /^D+$/, C = /^Y+$/, M = ["D", "DD", "YY", "YYYY"];
  e.s(["u", 0, function(e2) {
    return P.test(e2);
  }, "W", 0, function(e2) {
    return C.test(e2);
  }, "l", 0, function(e2, t2, n2) {
    var r2, a2, i2;
    let o2, s2 = (r2 = e2, a2 = t2, i2 = n2, o2 = "Y" === r2[0] ? "years" : "days of the month", `Use \`${r2.toLowerCase()}\` instead of \`${r2}\` (in \`${a2}\`) for formatting ${o2} to the input \`${i2}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`);
    if (console.warn(s2), M.includes(e2)) throw RangeError(s2);
  }], 655561);
}, 926660, (e) => {
  "use strict";
  class t {
    value;
    next;
    constructor(e2) {
      this.value = e2;
    }
  }
  class n {
    #e;
    #t;
    #n;
    constructor() {
      this.clear();
    }
    enqueue(e2) {
      let n2 = new t(e2);
      this.#e ? this.#t.next = n2 : this.#e = n2, this.#t = n2, this.#n++;
    }
    dequeue() {
      let e2 = this.#e;
      if (e2) return this.#e = this.#e.next, this.#n--, this.#e || (this.#t = void 0), e2.value;
    }
    peek() {
      if (this.#e) return this.#e.value;
    }
    clear() {
      this.#e = void 0, this.#t = void 0, this.#n = 0;
    }
    get size() {
      return this.#n;
    }
    *[Symbol.iterator]() {
      let e2 = this.#e;
      for (; e2; ) yield e2.value, e2 = e2.next;
    }
    *drain() {
      for (; this.#e; ) yield this.dequeue();
    }
  }
  function r(e2) {
    if (!((Number.isInteger(e2) || 1 / 0 === e2) && e2 > 0)) throw TypeError("Expected `concurrency` to be a number from 1 and up");
  }
  e.s(["f", 0, function(e2) {
    let t2 = false;
    if ("object" == typeof e2 && ({ concurrency: e2, rejectOnClear: t2 = false } = e2), r(e2), "boolean" != typeof t2) throw TypeError("Expected `rejectOnClear` to be a boolean");
    let a = new n(), i = 0, o = () => {
      i < e2 && a.size > 0 && (i++, a.dequeue().run());
    }, s = async (e3, t3, n2) => {
      let r2 = (async () => e3(...n2))();
      t3(r2);
      try {
        await r2;
      } catch {
      }
      i--, o();
    }, u = (t3, ...n2) => new Promise((r2, u2) => {
      let d;
      d = { reject: u2 }, new Promise((e3) => {
        d.run = e3, a.enqueue(d);
      }).then(s.bind(void 0, t3, r2, n2)), i < e2 && o();
    });
    return Object.defineProperties(u, { activeCount: { get: () => i }, pendingCount: { get: () => a.size }, clearQueue: { value() {
      if (!t2) return void a.clear();
      let e3 = AbortSignal.abort().reason;
      for (; a.size > 0; ) a.dequeue().reject(e3);
    } }, concurrency: { get: () => e2, set(t3) {
      r(t3), e2 = t3, queueMicrotask(() => {
        for (; i < e2 && a.size > 0; ) o();
      });
    } }, map: { async value(e3, t3) {
      return Promise.all(Array.from(e3, (e4, n2) => this(t3, e4, n2)));
    } } }), u;
  }], 926660);
}, 164149, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(848923), n = e.i(978351), r = e.i(476255), a = e.i(424567), i = e.i(308822);
  let o = (e2, n2, r2) => {
    let a2 = document.implementation.createHTMLDocument(), o2 = (0, t.f)(e2.schema, r2, a2), s2 = i.y.from(n2);
    return o2.serializeFragment(s2, { document: a2 });
  }, s = (e2) => {
    let t2 = (e2.ownerDocument ?? document).createElement("div");
    return t2.appendChild(e2), (0, r.f)(t2), t2.innerHTML;
  }, u = (e2, t2, n2) => s(o(e2, t2, n2));
  e.s(["b", 0, o, "_", 0, u, "i", 0, s, "Y", 0, (e2, t2, r2) => {
    let i2 = u(e2, t2.content.content[0].content, r2), { templateInstructions: o2, css: s2 } = (0, n.f)(t2);
    if (!o2?.body && !s2) return i2;
    let d = (0, a.f)({ documentAttrs: { ...o2?.body ? { templateInstructions: o2 } : {}, ...s2 ? { css: s2 } : {} } });
    return `${d}
${i2}`;
  }]);
}, 918331, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(978351), n = e.i(424567), r = e.i(164149);
  let a = (e2) => {
    let { doc: t2 } = e2.state, n2 = t2.firstChild.content;
    return (0, r._)(e2, n2, { disableBookmarks: true });
  }, i = async (e2) => {
    try {
      let t2 = a(e2), n2 = new TextEncoder().encode(t2);
      if (n2.byteLength > 512e3) return;
      await new Promise((e3) => setTimeout(e3, 0));
      let r2 = new Blob([n2]).stream().pipeThrough(new CompressionStream("deflate")), i2 = new Uint8Array(await new Response(r2).arrayBuffer()), o = "";
      for (let e3 = 0; e3 < i2.length; e3++) o += String.fromCharCode(i2[e3]);
      return btoa(o);
    } catch {
      return;
    }
  };
  e.s(["m", 0, i, "t", 0, (e2, r2) => {
    var i2;
    let o, s = a(e2), u = r2?.theme, d = { documentAttrs: (0, t.f)(e2.state.doc) };
    u?.id && (d.theme = { id: u.id });
    let l = u?.id ? (i2 = (0, n.f)(d), o = JSON.stringify(u, null, 2), i2.replace(/<theme id="([^"]*)"\s*\/>/, (e3, t2) => `<theme id="${t2}"><![CDATA[
${o}
  ]]></theme>`)) : (0, n.f)(d);
    navigator.clipboard.writeText(`${l}
${s}`);
  }, "S", 0, (e2, t2, n2) => {
    let a2 = e2.state.doc.slice(t2, n2).content;
    return (0, r._)(e2, a2, { disableBookmarks: true });
  }]);
}, 929508, (e) => {
  "use strict";
  var t = e.i(688798), n = e.i(367792), r = e.i(842368);
  e.i(734710);
  var a = e.i(78387), i = e.i(430378);
  e.i(615835);
  var o = e.i(195305), s = e.i(256266);
  let u = (e2, a2) => {
    i.f.track(e2, { ...(0, t.redactSignedUrls)(a2), gitSHA: n.S.GIT_SHA, product: (0, r.v)((0, o.L)()), device: (0, s.R)() });
  };
  function d(e2) {
    return e2.reduce((e3, t2) => (e3[t2] = true, e3), {});
  }
  e.s(["G", 0, (e2) => {
    u(a.o.AI_IMAGE_FEEDBACK_SUBMITTED, e2);
  }, "B", 0, (e2) => {
    u(a.o.AI_IMAGE_RATED, e2);
  }, "u", 0, (e2) => {
    u(a.o.AI_IMAGE_SELECTED, e2);
  }, "r", 0, (e2) => {
    u(a.o.AI_IMPORT_SLIDE_FEEDBACK, e2);
  }, "K", 0, (e2) => {
    u(a.o.AI_IMPORT_SLIDE_RATED, e2);
  }, "C", 0, (e2) => {
    u(a.o.AI_REQUEST_ABORT, e2);
  }, "_", 0, (e2) => {
    u(a.o.AI_REQUEST_COMPLETE, e2);
  }, "J", 0, (e2) => {
    u(a.o.AI_REQUEST_ERROR, e2);
  }, "P", 0, (e2) => {
    u(a.o.AI_REQUEST_RESPONSE, e2);
  }, "T", 0, (e2) => {
    u(a.o.AI_REQUEST_SENT, e2);
  }, "t", 0, (e2) => {
    u(a.o.AI_REQUEST_STREAM_START, e2);
  }, "i", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_FEEDBACK, { ...e2, tags_map: d(e2.tags) });
  }, "k", 0, (e2) => {
    u(a.o.AI_AGENT_RESULT_RATED_IMPLICIT, e2);
  }, "b", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_RATED, e2);
  }, "W", 0, (e2) => {
    u(a.o.PROMPT_VERSION_PICKER, e2);
  }, "o", 0, (e2) => {
    u(a.o.AI_DOC_FEEDBACK_SUBMITTED, { ...e2, tags_map: d(e2.tags) });
  }, "N", 0, (e2) => {
    u(a.o.AI_DOC_RATED, e2);
  }, "F", 0, (e2) => {
    u(a.o.AI_DOC_RATINGS_CONCLUDED, e2);
  }, "s", 0, (e2) => {
    u(a.o.AI_DOC_RATINGS_SHOWN, e2);
  }, "I", 0, (e2) => {
    u(a.o.AI_CARD_FEEDBACK, e2);
  }, "X", 0, (e2) => {
    u(a.o.AI_CARD_RATING, e2);
  }, "U", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_FEEDBACK, { ...e2, tags_map: d(e2.tags) });
  }, "l", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_RATED, e2);
  }, "j", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_FEEDBACK, { ...e2, tags_map: d(e2.tags) });
  }, "Y", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_FEEDBACK_SENT_TO_AGENT, e2);
  }, "O", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_RATED, e2);
  }, "Q", 0, (e2) => {
    u(a.o.AI_AGENT_RESPONSE_RATINGS_SHOWN, e2);
  }, "V", 0, (e2) => {
    u(a.o.IMAGE_REPLACED, e2);
  }, "v", 0, (e2) => {
    u(a.o.AI_PLAYGROUND_GENERATION_FEEDBACK, { ...e2, tags_map: d(e2.tags) });
  }, "M", 0, (e2) => {
    u(a.o.AI_PLAYGROUND_GENERATION_RATED, { ...e2 });
  }, "p", 0, (e2) => {
    u(a.o.AI_SELECTIVE_ACCEPT_COLLAPSED, e2);
  }, "H", 0, (e2) => {
    u(a.o.AI_SELECTIVE_ACCEPT_EXPANDED, e2);
  }, "y", 0, (e2) => {
    u(a.o.AI_SELECTIVE_ACCEPT_SHOWN, e2);
  }, "Z", 0, u]);
}, 974994, (e) => {
  "use strict";
  var t = e.i(367792), n = e.i(275316);
  e.s(["f", 0, () => n.h.get("aiApiHostEnabledImportPptGraphql") ? { clientName: "gammaAIServiceGraphql" } : {}, "_", 0, () => n.h.get("aiApiHostEnabledMediaGraphql") ? { clientName: "gammaAIServiceGraphql" } : {}, "s", 0, (e2) => n.h.get("aiApiHostEnabled") || true === n.h.get("aiApiHostPrompts")[e2] ? t.S.AI_API_HOST : t.S.API_HOST, "R", 0, (e2) => "buddy-chat" === e2 || "generator-v3-chat" === e2 ? n.h.get("aiApiHostEnabledBuddyChat") ? t.S.AI_API_HOST : t.S.API_HOST : "import-ppt" === e2 && n.h.get("aiApiHostEnabledImportPpt") ? t.S.AI_API_HOST : t.S.API_HOST, "i", 0, () => n.h.get("aiApiHostEnabledDesign") ? t.S.AI_API_HOST : t.S.API_HOST, "v", 0, () => n.h.get("aiApiHostEnabledImageEdit") ? t.S.AI_API_HOST : t.S.API_HOST, "C", 0, () => n.h.get("aiApiHostEnabledImageGenerate") ? t.S.AI_API_HOST : t.S.API_HOST]);
}, 334199, 468911, 376067, 474536, (e) => {
  "use strict";
  var t = e.i(408122), n = e.i(389928);
  let r = { MIN_THRESHOLD: 500, MIN_CREDITS_PURCHASE: 1500, MAX_CREDITS_PURCHASE: 2e6, CREDIT_STEP: 500 };
  e.s(["P", 0, r, "f", 0, { plus: { oneTime: { amount: { options: [1500], start: 1500 } }, recharge: { amount: { options: [1500], start: 1500 }, threshold: { options: [500], start: 500 } } }, pro: { oneTime: { amount: { options: [1500, 3e3, 4500, 6e3], start: 1500 } }, recharge: { amount: { options: [1500, 3e3, 4500, 6e3], start: 3e3 }, threshold: { options: [500], start: 500 } } }, ultra: { oneTime: { amount: { min: 1500, step: 1500, start: 1500 } }, recharge: { amount: { min: 1500, step: 1500, start: 15e3 }, threshold: { min: 500, step: 500, start: 500 } } }, team: { oneTime: { amount: { min: 1500, step: 1500, start: 1500 } }, recharge: { amount: { min: 1500, step: 1500, start: 10500 }, threshold: { min: 500, step: 500, start: 500 } } }, business: { oneTime: { amount: { options: [1500], start: 1500 } }, recharge: { amount: { min: 1500, step: 1500, start: 15e3 }, threshold: { min: 500, step: 500, start: 500 } } }, enterprise: { oneTime: { amount: { options: [1500], start: 1500 } }, recharge: { amount: { min: 1500, step: 1500, start: 15e3 }, threshold: { min: 500, step: 500, start: 500 } } } }, "y", 0, (e2) => {
    let n2 = r.MIN_CREDITS_PURCHASE, a2 = r.MAX_CREDITS_PURCHASE, i2 = a2.toLocaleString(), o2 = r.CREDIT_STEP;
    return e2 < n2 ? t.X._({ id: "NtL3pU", values: { minCredits: n2 } }) : e2 > a2 ? t.X._({ id: "vC5maZ", values: { maxCreditsFormatted: i2 } }) : e2 % o2 != 0 ? t.X._({ id: "3K5Lnd", values: { creditStep: o2 } }) : null;
  }, "g", 0, (e2) => {
    let n2 = r.MIN_THRESHOLD, a2 = r.CREDIT_STEP;
    return e2 < n2 ? t.X._({ id: "sRMaOa", values: { minThreshold: n2 } }) : e2 % a2 != 0 ? t.X._({ id: "N9Qfpq", values: { creditStep: a2 } }) : null;
  }], 468911), e.i(144786);
  var a = e.i(849187), i = e.i(736386);
  let o = (e2) => {
    let { product: t2, subscription: n2 } = (0, i.l)(), o2 = (0, a.S)("plan-credits");
    if (!e2) return null;
    let s2 = (e2 === t2 ? n2?.creditsConfiguration?.user_plan : void 0) ?? o2[e2];
    return s2?.monthlyCredits ? { monthlyCredits: s2.monthlyCredits, maxCredits: Math.min(s2.maxCredits, r.MAX_CREDITS_PURCHASE) } : null;
  };
  e.s(["f", 0, o], 376067);
  let s = (e2) => {
    let { credits: r2, lowCreditStatus: a2 } = (0, n.k)(), i2 = o(e2), s2 = i2?.monthlyCredits, u2 = s2 ? t.X.number(s2) : null, d2 = i2?.maxCredits ?? 0, l2 = d2 - (r2 ?? 0) < 1500, c2 = "number" == typeof r2 ? t.X.number(r2) : null;
    return { credits: r2 ?? 0, lowCreditStatus: a2, formattedCredits: c2, creditsCap: d2, formattedMonthlyCredits: u2, isTooCloseToCreditCapForOneTimePurchase: l2 };
  };
  e.s(["f", 0, s], 334199);
  var u = e.i(391398), d = e.i(358280);
  e.i(185340);
  var l = e.i(976154), c = e.i(103104);
  e.i(832019);
  var h = e.i(180939), m = e.i(266221), f = e.i(168732);
  e.i(615835);
  var g = e.i(994633);
  e.i(188970);
  var w = e.i(905377), p = e.i(869557), b = e.i(965580);
  e.s(["f", 0, () => {
    let e2 = (0, f.f)(), { subscription: t2, product: n2 } = (0, i.l)(), r2 = (0, p.f)(), o2 = (0, h.m)("purchase_credits", r2) && false === (0, m.A)(t2), E = (0, h.m)("pooled_credits", r2), y = (0, g.X)(), { isTooCloseToCreditCapForOneTimePurchase: S } = s(n2), A = !(0, a.S)("billingCreditsUiRevamp") && S, { rechargeEnabled: _ } = (0, b.f)(t2?.workspaceId), v = (0, w.V)(t2), T = r2?.memberCount === 1, P = T || E, C = !_ && o2, M = !_ && o2 && P && y, O = true === (0, m.H)(t2), I = O ? t2?.billingProvider === l.mQ.AppStore ? (0, u.jsx)(d.O, { id: "DEQnyh", values: { APP_STORE_PROPER_NOUN: c.TJ } }) : (0, u.jsx)(d.O, { id: "PCHWbB", values: { GOOGLE_PLAY_PROPER_NOUN: c.hM } }) : null, D = I ?? (A ? (0, u.jsx)(d.O, { id: "RZyYsL" }) : null), k = I ?? (v ? (0, u.jsx)(d.O, { id: "UcqG0l" }) : y ? null : (0, u.jsx)(d.O, { id: "mRcTRS" }));
    return { buyCredits: { shouldShow: M, isDisabled: A || O, tooltipContent: D }, autoRecharge: { shouldShow: C, isDisabled: !y || v || O, tooltipContent: k }, canBuyOrAutoRecharge: (C || M) && !e2, showAutoRechargeControls: _ && !e2, isOnePersonWorkspace: T, canUsePooledCredits: E, canBuyOnce: P, cancellationRequested: v, externallyBilledReason: I, canPurchaseCredits: o2, canManageWorkspace: y, suppressPurchaseUI: e2 };
  }], 474536);
}, 607663, (e) => {
  "use strict";
  var t = e.i(358280), n = e.i(191788);
  e.s(["f", 0, function(e2, r = []) {
    let a = (0, t.z)();
    return (0, n.useMemo)(e2, [a, e2, ...r]);
  }]);
}, 498682, (e) => {
  "use strict";
  var t = e.i(820555);
  let n = {};
  e.s(["w", 0, function() {
    (0, t.Q)() && (window.__gammaMobile = new Proxy({}, { get: (e2, t2) => n[t2] ?? (() => {
    }) }));
  }, "M", 0, function(e2) {
    (0, t.Q)() && window.ReactNativeWebView?.postMessage(JSON.stringify(e2));
  }, "V", 0, function(e2) {
    Object.assign(n, e2);
  }]);
}, 984898, (e) => {
  "use strict";
  var t = e.i(191788);
  let n = false, r = /* @__PURE__ */ new Set(), a = (e2) => (r.add(e2), () => r.delete(e2)), i = () => n, o = () => false;
  e.s(["o", 0, (e2) => {
    n !== e2 && (n = e2, r.forEach((e3) => e3()));
  }, "C", 0, () => (0, t.useSyncExternalStore)(a, i, o)]);
}, 424567, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.g]);
}, 848923, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.l]);
}, 978351, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.s]);
}, 476255, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.u]);
}]);
