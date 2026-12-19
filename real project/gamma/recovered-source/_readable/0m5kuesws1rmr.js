;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "1435b751-ba00-a241-7744-68f29fbf3509");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 625106, (e, r, t) => {
  r.exports = e.r(689346)(e.r(247663), "DataView");
}, 218832, (e, r, t) => {
  var a = e.r(73931), n = e.r(632358), o = e.r(4400), i = e.r(488170), c = e.r(75942);
  function l(e2) {
    var r2 = -1, t2 = null == e2 ? 0 : e2.length;
    for (this.clear(); ++r2 < t2; ) {
      var a2 = e2[r2];
      this.set(a2[0], a2[1]);
    }
  }
  l.prototype.clear = a, l.prototype.delete = n, l.prototype.get = o, l.prototype.has = i, l.prototype.set = c, r.exports = l;
}, 569644, (e, r, t) => {
  var a = e.r(627279), n = e.r(79104), o = e.r(695185), i = e.r(733127), c = e.r(282058);
  function l(e2) {
    var r2 = -1, t2 = null == e2 ? 0 : e2.length;
    for (this.clear(); ++r2 < t2; ) {
      var a2 = e2[r2];
      this.set(a2[0], a2[1]);
    }
  }
  l.prototype.clear = a, l.prototype.delete = n, l.prototype.get = o, l.prototype.has = i, l.prototype.set = c, r.exports = l;
}, 696138, (e, r, t) => {
  r.exports = e.r(689346)(e.r(247663), "Map");
}, 933571, (e, r, t) => {
  var a = e.r(79419), n = e.r(223788), o = e.r(970364), i = e.r(340138), c = e.r(932058);
  function l(e2) {
    var r2 = -1, t2 = null == e2 ? 0 : e2.length;
    for (this.clear(); ++r2 < t2; ) {
      var a2 = e2[r2];
      this.set(a2[0], a2[1]);
    }
  }
  l.prototype.clear = a, l.prototype.delete = n, l.prototype.get = o, l.prototype.has = i, l.prototype.set = c, r.exports = l;
}, 441298, (e, r, t) => {
  r.exports = e.r(689346)(e.r(247663), "Promise");
}, 340682, (e, r, t) => {
  r.exports = e.r(689346)(e.r(247663), "Set");
}, 650119, (e, r, t) => {
  var a = e.r(933571), n = e.r(729549), o = e.r(630357);
  function i(e2) {
    var r2 = -1, t2 = null == e2 ? 0 : e2.length;
    for (this.__data__ = new a(); ++r2 < t2; ) this.add(e2[r2]);
  }
  i.prototype.add = i.prototype.push = n, i.prototype.has = o, r.exports = i;
}, 698620, (e, r, t) => {
  var a = e.r(569644), n = e.r(928163), o = e.r(147546), i = e.r(492815), c = e.r(285050), l = e.r(714745);
  function s(e2) {
    var r2 = this.__data__ = new a(e2);
    this.size = r2.size;
  }
  s.prototype.clear = n, s.prototype.delete = o, s.prototype.get = i, s.prototype.has = c, s.prototype.set = l, r.exports = s;
}, 84742, (e, r, t) => {
  r.exports = e.r(247663).Uint8Array;
}, 278166, (e, r, t) => {
  r.exports = e.r(689346)(e.r(247663), "WeakMap");
}, 817823, (e, r, t) => {
  r.exports = function(e2, r2, t2) {
    switch (t2.length) {
      case 0:
        return e2.call(r2);
      case 1:
        return e2.call(r2, t2[0]);
      case 2:
        return e2.call(r2, t2[0], t2[1]);
      case 3:
        return e2.call(r2, t2[0], t2[1], t2[2]);
    }
    return e2.apply(r2, t2);
  };
}, 856408, (e, r, t) => {
  r.exports = function(e2, r2) {
    for (var t2 = -1, a = null == e2 ? 0 : e2.length, n = 0, o = []; ++t2 < a; ) {
      var i = e2[t2];
      r2(i, t2, e2) && (o[n++] = i);
    }
    return o;
  };
}, 679617, (e, r, t) => {
  var a = e.r(291037);
  r.exports = function(e2, r2) {
    return !!(null == e2 ? 0 : e2.length) && a(e2, r2, 0) > -1;
  };
}, 734403, (e, r, t) => {
  r.exports = function(e2, r2, t2) {
    for (var a = -1, n = null == e2 ? 0 : e2.length; ++a < n; ) if (t2(r2, e2[a])) return true;
    return false;
  };
}, 419188, (e, r, t) => {
  var a = e.r(666726), n = e.r(713266), o = e.r(448684), i = e.r(613272), c = e.r(805251), l = e.r(75299), s = Object.prototype.hasOwnProperty;
  r.exports = function(e2, r2) {
    var t2 = o(e2), u = !t2 && n(e2), f = !t2 && !u && i(e2), p = !t2 && !u && !f && l(e2), d = t2 || u || f || p, g = d ? a(e2.length, String) : [], m = g.length;
    for (var h in e2) (r2 || s.call(e2, h)) && !(d && ("length" == h || f && ("offset" == h || "parent" == h) || p && ("buffer" == h || "byteLength" == h || "byteOffset" == h) || c(h, m))) && g.push(h);
    return g;
  };
}, 648346, (e, r, t) => {
  r.exports = function(e2, r2) {
    for (var t2 = -1, a = null == e2 ? 0 : e2.length, n = Array(a); ++t2 < a; ) n[t2] = r2(e2[t2], t2, e2);
    return n;
  };
}, 576723, (e, r, t) => {
  r.exports = function(e2, r2) {
    for (var t2 = -1, a = r2.length, n = e2.length; ++t2 < a; ) e2[n + t2] = r2[t2];
    return e2;
  };
}, 297560, (e, r, t) => {
  r.exports = function(e2, r2) {
    for (var t2 = -1, a = null == e2 ? 0 : e2.length; ++t2 < a; ) if (r2(e2[t2], t2, e2)) return true;
    return false;
  };
}, 698053, (e, r, t) => {
  var a = e.r(198373);
  r.exports = function(e2, r2) {
    for (var t2 = e2.length; t2--; ) if (a(e2[t2][0], r2)) return t2;
    return -1;
  };
}, 885049, (e, r, t) => {
  var a = e.r(733991);
  r.exports = e.r(8331)(a);
}, 518219, (e, r, t) => {
  r.exports = function(e2, r2, t2, a) {
    for (var n = e2.length, o = t2 + (a ? 1 : -1); a ? o-- : ++o < n; ) if (r2(e2[o], o, e2)) return o;
    return -1;
  };
}, 966762, (e, r, t) => {
  var a = e.r(576723), n = e.r(55300);
  r.exports = function e2(r2, t2, o, i, c) {
    var l = -1, s = r2.length;
    for (o || (o = n), c || (c = []); ++l < s; ) {
      var u = r2[l];
      t2 > 0 && o(u) ? t2 > 1 ? e2(u, t2 - 1, o, i, c) : a(c, u) : i || (c[c.length] = u);
    }
    return c;
  };
}, 864353, (e, r, t) => {
  r.exports = e.r(115470)();
}, 733991, (e, r, t) => {
  var a = e.r(864353), n = e.r(622335);
  r.exports = function(e2, r2) {
    return e2 && a(e2, r2, n);
  };
}, 928267, (e, r, t) => {
  var a = e.r(478969), n = e.r(598921);
  r.exports = function(e2, r2) {
    r2 = a(r2, e2);
    for (var t2 = 0, o = r2.length; null != e2 && t2 < o; ) e2 = e2[n(r2[t2++])];
    return t2 && t2 == o ? e2 : void 0;
  };
}, 913469, (e, r, t) => {
  var a = e.r(576723), n = e.r(448684);
  r.exports = function(e2, r2, t2) {
    var o = r2(e2);
    return n(e2) ? o : a(o, t2(e2));
  };
}, 980171, (e, r, t) => {
  r.exports = function(e2, r2) {
    return null != e2 && r2 in Object(e2);
  };
}, 291037, (e, r, t) => {
  var a = e.r(518219), n = e.r(285208), o = e.r(739960);
  r.exports = function(e2, r2, t2) {
    return r2 == r2 ? o(e2, r2, t2) : a(e2, n, t2);
  };
}, 266855, (e, r, t) => {
  var a = e.r(912904), n = e.r(432836);
  r.exports = function(e2) {
    return n(e2) && "[object Arguments]" == a(e2);
  };
}, 190835, (e, r, t) => {
  var a = e.r(858056), n = e.r(432836);
  r.exports = function e2(r2, t2, o, i, c) {
    return r2 === t2 || (null != r2 && null != t2 && (n(r2) || n(t2)) ? a(r2, t2, o, i, e2, c) : r2 != r2 && t2 != t2);
  };
}, 858056, (e, r, t) => {
  var a = e.r(698620), n = e.r(536712), o = e.r(317744), i = e.r(804191), c = e.r(268829), l = e.r(448684), s = e.r(613272), u = e.r(75299), f = "[object Arguments]", p = "[object Array]", d = "[object Object]", g = Object.prototype.hasOwnProperty;
  r.exports = function(e2, r2, t2, m, h, v) {
    var x = l(e2), b = l(r2), y = x ? p : c(e2), _ = b ? p : c(r2);
    y = y == f ? d : y, _ = _ == f ? d : _;
    var w = y == d, S = _ == d, j = y == _;
    if (j && s(e2)) {
      if (!s(r2)) return false;
      x = true, w = false;
    }
    if (j && !w) return v || (v = new a()), x || u(e2) ? n(e2, r2, t2, m, h, v) : o(e2, r2, y, t2, m, h, v);
    if (!(1 & t2)) {
      var k = w && g.call(e2, "__wrapped__"), C = S && g.call(r2, "__wrapped__");
      if (k || C) {
        var A = k ? e2.value() : e2, O = C ? r2.value() : r2;
        return v || (v = new a()), h(A, O, t2, m, v);
      }
    }
    return !!j && (v || (v = new a()), i(e2, r2, t2, m, h, v));
  };
}, 481954, (e, r, t) => {
  var a = e.r(698620), n = e.r(190835);
  r.exports = function(e2, r2, t2, o) {
    var i = t2.length, c = i, l = !o;
    if (null == e2) return !c;
    for (e2 = Object(e2); i--; ) {
      var s = t2[i];
      if (l && s[2] ? s[1] !== e2[s[0]] : !(s[0] in e2)) return false;
    }
    for (; ++i < c; ) {
      var u = (s = t2[i])[0], f = e2[u], p = s[1];
      if (l && s[2]) {
        if (void 0 === f && !(u in e2)) return false;
      } else {
        var d = new a();
        if (o) var g = o(f, p, u, e2, r2, d);
        if (!(void 0 === g ? n(p, f, 3, o, d) : g)) return false;
      }
    }
    return true;
  };
}, 285208, (e, r, t) => {
  r.exports = function(e2) {
    return e2 != e2;
  };
}, 284539, (e, r, t) => {
  var a = e.r(438299), n = e.r(352230), o = e.r(903275), i = e.r(742186), c = /^\[object .+?Constructor\]$/, l = Object.prototype, s = Function.prototype.toString, u = l.hasOwnProperty, f = RegExp("^" + s.call(u).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
  r.exports = function(e2) {
    return !(!o(e2) || n(e2)) && (a(e2) ? f : c).test(i(e2));
  };
}, 619745, (e, r, t) => {
  var a = e.r(912904), n = e.r(457279), o = e.r(432836), i = {};
  i["[object Float32Array]"] = i["[object Float64Array]"] = i["[object Int8Array]"] = i["[object Int16Array]"] = i["[object Int32Array]"] = i["[object Uint8Array]"] = i["[object Uint8ClampedArray]"] = i["[object Uint16Array]"] = i["[object Uint32Array]"] = true, i["[object Arguments]"] = i["[object Array]"] = i["[object ArrayBuffer]"] = i["[object Boolean]"] = i["[object DataView]"] = i["[object Date]"] = i["[object Error]"] = i["[object Function]"] = i["[object Map]"] = i["[object Number]"] = i["[object Object]"] = i["[object RegExp]"] = i["[object Set]"] = i["[object String]"] = i["[object WeakMap]"] = false, r.exports = function(e2) {
    return o(e2) && n(e2.length) && !!i[a(e2)];
  };
}, 305792, (e, r, t) => {
  var a = e.r(708554), n = e.r(792384), o = e.r(625975), i = e.r(448684), c = e.r(122025);
  r.exports = function(e2) {
    return "function" == typeof e2 ? e2 : null == e2 ? o : "object" == typeof e2 ? i(e2) ? n(e2[0], e2[1]) : a(e2) : c(e2);
  };
}, 758629, (e, r, t) => {
  var a = e.r(734274), n = e.r(517059), o = Object.prototype.hasOwnProperty;
  r.exports = function(e2) {
    if (!a(e2)) return n(e2);
    var r2 = [];
    for (var t2 in Object(e2)) o.call(e2, t2) && "constructor" != t2 && r2.push(t2);
    return r2;
  };
}, 171239, (e, r, t) => {
  var a = e.r(885049), n = e.r(379858);
  r.exports = function(e2, r2) {
    var t2 = -1, o = n(e2) ? Array(e2.length) : [];
    return a(e2, function(e3, a2, n2) {
      o[++t2] = r2(e3, a2, n2);
    }), o;
  };
}, 708554, (e, r, t) => {
  var a = e.r(481954), n = e.r(461994), o = e.r(19939);
  r.exports = function(e2) {
    var r2 = n(e2);
    return 1 == r2.length && r2[0][2] ? o(r2[0][0], r2[0][1]) : function(t2) {
      return t2 === e2 || a(t2, e2, r2);
    };
  };
}, 792384, (e, r, t) => {
  var a = e.r(190835), n = e.r(758568), o = e.r(517217), i = e.r(970923), c = e.r(81673), l = e.r(19939), s = e.r(598921);
  r.exports = function(e2, r2) {
    return i(e2) && c(r2) ? l(s(e2), r2) : function(t2) {
      var i2 = n(t2, e2);
      return void 0 === i2 && i2 === r2 ? o(t2, e2) : a(r2, i2, 3);
    };
  };
}, 931952, (e, r, t) => {
  var a = e.r(648346), n = e.r(928267), o = e.r(305792), i = e.r(171239), c = e.r(828081), l = e.r(963115), s = e.r(519004), u = e.r(625975), f = e.r(448684);
  r.exports = function(e2, r2, t2) {
    r2 = r2.length ? a(r2, function(e3) {
      return f(e3) ? function(r3) {
        return n(r3, 1 === e3.length ? e3[0] : e3);
      } : e3;
    }) : [u];
    var p = -1;
    return r2 = a(r2, l(o)), c(i(e2, function(e3, t3, n2) {
      return { criteria: a(r2, function(r3) {
        return r3(e3);
      }), index: ++p, value: e3 };
    }), function(e3, r3) {
      return s(e3, r3, t2);
    });
  };
}, 343054, (e, r, t) => {
  r.exports = function(e2) {
    return function(r2) {
      return null == r2 ? void 0 : r2[e2];
    };
  };
}, 502503, (e, r, t) => {
  var a = e.r(928267);
  r.exports = function(e2) {
    return function(r2) {
      return a(r2, e2);
    };
  };
}, 623428, (e, r, t) => {
  var a = e.r(625975), n = e.r(199491), o = e.r(535886);
  r.exports = function(e2, r2) {
    return o(n(e2, r2, a), e2 + "");
  };
}, 551365, (e, r, t) => {
  var a = e.r(165359), n = e.r(610015), o = e.r(625975);
  r.exports = n ? function(e2, r2) {
    return n(e2, "toString", { configurable: true, enumerable: false, value: a(r2), writable: true });
  } : o;
}, 828081, (e, r, t) => {
  r.exports = function(e2, r2) {
    var t2 = e2.length;
    for (e2.sort(r2); t2--; ) e2[t2] = e2[t2].value;
    return e2;
  };
}, 666726, (e, r, t) => {
  r.exports = function(e2, r2) {
    for (var t2 = -1, a = Array(e2); ++t2 < e2; ) a[t2] = r2(t2);
    return a;
  };
}, 925055, (e, r, t) => {
  var a = e.r(480783), n = e.r(648346), o = e.r(448684), i = e.r(849057), c = a ? a.prototype : void 0, l = c ? c.toString : void 0;
  r.exports = function e2(r2) {
    if ("string" == typeof r2) return r2;
    if (o(r2)) return n(r2, e2) + "";
    if (i(r2)) return l ? l.call(r2) : "";
    var t2 = r2 + "";
    return "0" == t2 && 1 / r2 == -1 / 0 ? "-0" : t2;
  };
}, 963115, (e, r, t) => {
  r.exports = function(e2) {
    return function(r2) {
      return e2(r2);
    };
  };
}, 681708, (e, r, t) => {
  var a = e.r(650119), n = e.r(679617), o = e.r(734403), i = e.r(33483), c = e.r(464163), l = e.r(231853);
  r.exports = function(e2, r2, t2) {
    var s = -1, u = n, f = e2.length, p = true, d = [], g = d;
    if (t2) p = false, u = o;
    else if (f >= 200) {
      var m = r2 ? null : c(e2);
      if (m) return l(m);
      p = false, u = i, g = new a();
    } else g = r2 ? [] : d;
    e: for (; ++s < f; ) {
      var h = e2[s], v = r2 ? r2(h) : h;
      if (h = t2 || 0 !== h ? h : 0, p && v == v) {
        for (var x = g.length; x--; ) if (g[x] === v) continue e;
        r2 && g.push(v), d.push(h);
      } else u(g, v, t2) || (g !== d && g.push(v), d.push(h));
    }
    return d;
  };
}, 33483, (e, r, t) => {
  r.exports = function(e2, r2) {
    return e2.has(r2);
  };
}, 478969, (e, r, t) => {
  var a = e.r(448684), n = e.r(970923), o = e.r(542774), i = e.r(782346);
  r.exports = function(e2, r2) {
    return a(e2) ? e2 : n(e2, r2) ? [e2] : o(i(e2));
  };
}, 943906, (e, r, t) => {
  var a = e.r(849057);
  r.exports = function(e2, r2) {
    if (e2 !== r2) {
      var t2 = void 0 !== e2, n = null === e2, o = e2 == e2, i = a(e2), c = void 0 !== r2, l = null === r2, s = r2 == r2, u = a(r2);
      if (!l && !u && !i && e2 > r2 || i && c && s && !l && !u || n && c && s || !t2 && s || !o) return 1;
      if (!n && !i && !u && e2 < r2 || u && t2 && o && !n && !i || l && t2 && o || !c && o || !s) return -1;
    }
    return 0;
  };
}, 519004, (e, r, t) => {
  var a = e.r(943906);
  r.exports = function(e2, r2, t2) {
    for (var n = -1, o = e2.criteria, i = r2.criteria, c = o.length, l = t2.length; ++n < c; ) {
      var s = a(o[n], i[n]);
      if (s) {
        if (n >= l) return s;
        return s * ("desc" == t2[n] ? -1 : 1);
      }
    }
    return e2.index - r2.index;
  };
}, 115986, (e, r, t) => {
  r.exports = e.r(247663)["__core-js_shared__"];
}, 8331, (e, r, t) => {
  var a = e.r(379858);
  r.exports = function(e2, r2) {
    return function(t2, n) {
      if (null == t2) return t2;
      if (!a(t2)) return e2(t2, n);
      for (var o = t2.length, i = r2 ? o : -1, c = Object(t2); (r2 ? i-- : ++i < o) && false !== n(c[i], i, c); ) ;
      return t2;
    };
  };
}, 115470, (e, r, t) => {
  r.exports = function(e2) {
    return function(r2, t2, a) {
      for (var n = -1, o = Object(r2), i = a(r2), c = i.length; c--; ) {
        var l = i[e2 ? c : ++n];
        if (false === t2(o[l], l, o)) break;
      }
      return r2;
    };
  };
}, 464163, (e, r, t) => {
  var a = e.r(340682), n = e.r(687378), o = e.r(231853);
  r.exports = a && 1 / o(new a([, -0]))[1] == 1 / 0 ? function(e2) {
    return new a(e2);
  } : n;
}, 610015, (e, r, t) => {
  var a = e.r(689346);
  r.exports = (function() {
    try {
      var e2 = a(Object, "defineProperty");
      return e2({}, "", {}), e2;
    } catch (e3) {
    }
  })();
}, 536712, (e, r, t) => {
  var a = e.r(650119), n = e.r(297560), o = e.r(33483);
  r.exports = function(e2, r2, t2, i, c, l) {
    var s = 1 & t2, u = e2.length, f = r2.length;
    if (u != f && !(s && f > u)) return false;
    var p = l.get(e2), d = l.get(r2);
    if (p && d) return p == r2 && d == e2;
    var g = -1, m = true, h = 2 & t2 ? new a() : void 0;
    for (l.set(e2, r2), l.set(r2, e2); ++g < u; ) {
      var v = e2[g], x = r2[g];
      if (i) var b = s ? i(x, v, g, r2, e2, l) : i(v, x, g, e2, r2, l);
      if (void 0 !== b) {
        if (b) continue;
        m = false;
        break;
      }
      if (h) {
        if (!n(r2, function(e3, r3) {
          if (!o(h, r3) && (v === e3 || c(v, e3, t2, i, l))) return h.push(r3);
        })) {
          m = false;
          break;
        }
      } else if (!(v === x || c(v, x, t2, i, l))) {
        m = false;
        break;
      }
    }
    return l.delete(e2), l.delete(r2), m;
  };
}, 317744, (e, r, t) => {
  var a = e.r(480783), n = e.r(84742), o = e.r(198373), i = e.r(536712), c = e.r(692152), l = e.r(231853), s = a ? a.prototype : void 0, u = s ? s.valueOf : void 0;
  r.exports = function(e2, r2, t2, a2, s2, f, p) {
    switch (t2) {
      case "[object DataView]":
        if (e2.byteLength != r2.byteLength || e2.byteOffset != r2.byteOffset) break;
        e2 = e2.buffer, r2 = r2.buffer;
      case "[object ArrayBuffer]":
        if (e2.byteLength != r2.byteLength || !f(new n(e2), new n(r2))) break;
        return true;
      case "[object Boolean]":
      case "[object Date]":
      case "[object Number]":
        return o(+e2, +r2);
      case "[object Error]":
        return e2.name == r2.name && e2.message == r2.message;
      case "[object RegExp]":
      case "[object String]":
        return e2 == r2 + "";
      case "[object Map]":
        var d = c;
      case "[object Set]":
        var g = 1 & a2;
        if (d || (d = l), e2.size != r2.size && !g) break;
        var m = p.get(e2);
        if (m) return m == r2;
        a2 |= 2, p.set(e2, r2);
        var h = i(d(e2), d(r2), a2, s2, f, p);
        return p.delete(e2), h;
      case "[object Symbol]":
        if (u) return u.call(e2) == u.call(r2);
    }
    return false;
  };
}, 804191, (e, r, t) => {
  var a = e.r(577256), n = Object.prototype.hasOwnProperty;
  r.exports = function(e2, r2, t2, o, i, c) {
    var l = 1 & t2, s = a(e2), u = s.length;
    if (u != a(r2).length && !l) return false;
    for (var f = u; f--; ) {
      var p = s[f];
      if (!(l ? p in r2 : n.call(r2, p))) return false;
    }
    var d = c.get(e2), g = c.get(r2);
    if (d && g) return d == r2 && g == e2;
    var m = true;
    c.set(e2, r2), c.set(r2, e2);
    for (var h = l; ++f < u; ) {
      var v = e2[p = s[f]], x = r2[p];
      if (o) var b = l ? o(x, v, p, r2, e2, c) : o(v, x, p, e2, r2, c);
      if (!(void 0 === b ? v === x || i(v, x, t2, o, c) : b)) {
        m = false;
        break;
      }
      h || (h = "constructor" == p);
    }
    if (m && !h) {
      var y = e2.constructor, _ = r2.constructor;
      y != _ && "constructor" in e2 && "constructor" in r2 && !("function" == typeof y && y instanceof y && "function" == typeof _ && _ instanceof _) && (m = false);
    }
    return c.delete(e2), c.delete(r2), m;
  };
}, 577256, (e, r, t) => {
  var a = e.r(913469), n = e.r(40811), o = e.r(622335);
  r.exports = function(e2) {
    return a(e2, o, n);
  };
}, 3156, (e, r, t) => {
  var a = e.r(595330);
  r.exports = function(e2, r2) {
    var t2 = e2.__data__;
    return a(r2) ? t2["string" == typeof r2 ? "string" : "hash"] : t2.map;
  };
}, 461994, (e, r, t) => {
  var a = e.r(81673), n = e.r(622335);
  r.exports = function(e2) {
    for (var r2 = n(e2), t2 = r2.length; t2--; ) {
      var o = r2[t2], i = e2[o];
      r2[t2] = [o, i, a(i)];
    }
    return r2;
  };
}, 689346, (e, r, t) => {
  var a = e.r(284539), n = e.r(406394);
  r.exports = function(e2, r2) {
    var t2 = n(e2, r2);
    return a(t2) ? t2 : void 0;
  };
}, 40811, (e, r, t) => {
  var a = e.r(856408), n = e.r(1107), o = Object.prototype.propertyIsEnumerable, i = Object.getOwnPropertySymbols;
  r.exports = i ? function(e2) {
    return null == e2 ? [] : a(i(e2 = Object(e2)), function(r2) {
      return o.call(e2, r2);
    });
  } : n;
}, 268829, (e, r, t) => {
  var a = e.r(625106), n = e.r(696138), o = e.r(441298), i = e.r(340682), c = e.r(278166), l = e.r(912904), s = e.r(742186), u = "[object Map]", f = "[object Promise]", p = "[object Set]", d = "[object WeakMap]", g = "[object DataView]", m = s(a), h = s(n), v = s(o), x = s(i), b = s(c), y = l;
  (a && y(new a(new ArrayBuffer(1))) != g || n && y(new n()) != u || o && y(o.resolve()) != f || i && y(new i()) != p || c && y(new c()) != d) && (y = function(e2) {
    var r2 = l(e2), t2 = "[object Object]" == r2 ? e2.constructor : void 0, a2 = t2 ? s(t2) : "";
    if (a2) switch (a2) {
      case m:
        return g;
      case h:
        return u;
      case v:
        return f;
      case x:
        return p;
      case b:
        return d;
    }
    return r2;
  }), r.exports = y;
}, 406394, (e, r, t) => {
  r.exports = function(e2, r2) {
    return null == e2 ? void 0 : e2[r2];
  };
}, 877697, (e, r, t) => {
  var a = e.r(478969), n = e.r(713266), o = e.r(448684), i = e.r(805251), c = e.r(457279), l = e.r(598921);
  r.exports = function(e2, r2, t2) {
    r2 = a(r2, e2);
    for (var s = -1, u = r2.length, f = false; ++s < u; ) {
      var p = l(r2[s]);
      if (!(f = null != e2 && t2(e2, p))) break;
      e2 = e2[p];
    }
    return f || ++s != u ? f : !!(u = null == e2 ? 0 : e2.length) && c(u) && i(p, u) && (o(e2) || n(e2));
  };
}, 73931, (e, r, t) => {
  var a = e.r(698749);
  r.exports = function() {
    this.__data__ = a ? a(null) : {}, this.size = 0;
  };
}, 632358, (e, r, t) => {
  r.exports = function(e2) {
    var r2 = this.has(e2) && delete this.__data__[e2];
    return this.size -= !!r2, r2;
  };
}, 4400, (e, r, t) => {
  var a = e.r(698749), n = Object.prototype.hasOwnProperty;
  r.exports = function(e2) {
    var r2 = this.__data__;
    if (a) {
      var t2 = r2[e2];
      return "__lodash_hash_undefined__" === t2 ? void 0 : t2;
    }
    return n.call(r2, e2) ? r2[e2] : void 0;
  };
}, 488170, (e, r, t) => {
  var a = e.r(698749), n = Object.prototype.hasOwnProperty;
  r.exports = function(e2) {
    var r2 = this.__data__;
    return a ? void 0 !== r2[e2] : n.call(r2, e2);
  };
}, 75942, (e, r, t) => {
  var a = e.r(698749);
  r.exports = function(e2, r2) {
    var t2 = this.__data__;
    return this.size += +!this.has(e2), t2[e2] = a && void 0 === r2 ? "__lodash_hash_undefined__" : r2, this;
  };
}, 55300, (e, r, t) => {
  var a = e.r(480783), n = e.r(713266), o = e.r(448684), i = a ? a.isConcatSpreadable : void 0;
  r.exports = function(e2) {
    return o(e2) || n(e2) || !!(i && e2 && e2[i]);
  };
}, 805251, (e, r, t) => {
  var a = /^(?:0|[1-9]\d*)$/;
  r.exports = function(e2, r2) {
    var t2 = typeof e2;
    return !!(r2 = null == r2 ? 9007199254740991 : r2) && ("number" == t2 || "symbol" != t2 && a.test(e2)) && e2 > -1 && e2 % 1 == 0 && e2 < r2;
  };
}, 622986, (e, r, t) => {
  var a = e.r(198373), n = e.r(379858), o = e.r(805251), i = e.r(903275);
  r.exports = function(e2, r2, t2) {
    if (!i(t2)) return false;
    var c = typeof r2;
    return ("number" == c ? !!(n(t2) && o(r2, t2.length)) : "string" == c && r2 in t2) && a(t2[r2], e2);
  };
}, 970923, (e, r, t) => {
  var a = e.r(448684), n = e.r(849057), o = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, i = /^\w*$/;
  r.exports = function(e2, r2) {
    if (a(e2)) return false;
    var t2 = typeof e2;
    return !!("number" == t2 || "symbol" == t2 || "boolean" == t2 || null == e2 || n(e2)) || i.test(e2) || !o.test(e2) || null != r2 && e2 in Object(r2);
  };
}, 595330, (e, r, t) => {
  r.exports = function(e2) {
    var r2 = typeof e2;
    return "string" == r2 || "number" == r2 || "symbol" == r2 || "boolean" == r2 ? "__proto__" !== e2 : null === e2;
  };
}, 352230, (e, r, t) => {
  var a, n = e.r(115986), o = (a = /[^.]+$/.exec(n && n.keys && n.keys.IE_PROTO || "")) ? "Symbol(src)_1." + a : "";
  r.exports = function(e2) {
    return !!o && o in e2;
  };
}, 734274, (e, r, t) => {
  var a = Object.prototype;
  r.exports = function(e2) {
    var r2 = e2 && e2.constructor;
    return e2 === ("function" == typeof r2 && r2.prototype || a);
  };
}, 81673, (e, r, t) => {
  var a = e.r(903275);
  r.exports = function(e2) {
    return e2 == e2 && !a(e2);
  };
}, 627279, (e, r, t) => {
  r.exports = function() {
    this.__data__ = [], this.size = 0;
  };
}, 79104, (e, r, t) => {
  var a = e.r(698053), n = Array.prototype.splice;
  r.exports = function(e2) {
    var r2 = this.__data__, t2 = a(r2, e2);
    return !(t2 < 0) && (t2 == r2.length - 1 ? r2.pop() : n.call(r2, t2, 1), --this.size, true);
  };
}, 695185, (e, r, t) => {
  var a = e.r(698053);
  r.exports = function(e2) {
    var r2 = this.__data__, t2 = a(r2, e2);
    return t2 < 0 ? void 0 : r2[t2][1];
  };
}, 733127, (e, r, t) => {
  var a = e.r(698053);
  r.exports = function(e2) {
    return a(this.__data__, e2) > -1;
  };
}, 282058, (e, r, t) => {
  var a = e.r(698053);
  r.exports = function(e2, r2) {
    var t2 = this.__data__, n = a(t2, e2);
    return n < 0 ? (++this.size, t2.push([e2, r2])) : t2[n][1] = r2, this;
  };
}, 79419, (e, r, t) => {
  var a = e.r(218832), n = e.r(569644), o = e.r(696138);
  r.exports = function() {
    this.size = 0, this.__data__ = { hash: new a(), map: new (o || n)(), string: new a() };
  };
}, 223788, (e, r, t) => {
  var a = e.r(3156);
  r.exports = function(e2) {
    var r2 = a(this, e2).delete(e2);
    return this.size -= !!r2, r2;
  };
}, 970364, (e, r, t) => {
  var a = e.r(3156);
  r.exports = function(e2) {
    return a(this, e2).get(e2);
  };
}, 340138, (e, r, t) => {
  var a = e.r(3156);
  r.exports = function(e2) {
    return a(this, e2).has(e2);
  };
}, 932058, (e, r, t) => {
  var a = e.r(3156);
  r.exports = function(e2, r2) {
    var t2 = a(this, e2), n = t2.size;
    return t2.set(e2, r2), this.size += +(t2.size != n), this;
  };
}, 692152, (e, r, t) => {
  r.exports = function(e2) {
    var r2 = -1, t2 = Array(e2.size);
    return e2.forEach(function(e3, a) {
      t2[++r2] = [a, e3];
    }), t2;
  };
}, 19939, (e, r, t) => {
  r.exports = function(e2, r2) {
    return function(t2) {
      return null != t2 && t2[e2] === r2 && (void 0 !== r2 || e2 in Object(t2));
    };
  };
}, 759762, (e, r, t) => {
  var a = e.r(476116);
  r.exports = function(e2) {
    var r2 = a(e2, function(e3) {
      return 500 === t2.size && t2.clear(), e3;
    }), t2 = r2.cache;
    return r2;
  };
}, 698749, (e, r, t) => {
  r.exports = e.r(689346)(Object, "create");
}, 517059, (e, r, t) => {
  r.exports = e.r(358705)(Object.keys, Object);
}, 795047, (e, r, t) => {
  var a = e.r(329380), n = t && !t.nodeType && t, o = n && r && !r.nodeType && r, i = o && o.exports === n && a.process;
  r.exports = (function() {
    try {
      var e2 = o && o.require && o.require("util").types;
      if (e2) return e2;
      return i && i.binding && i.binding("util");
    } catch (e3) {
    }
  })();
}, 358705, (e, r, t) => {
  r.exports = function(e2, r2) {
    return function(t2) {
      return e2(r2(t2));
    };
  };
}, 199491, (e, r, t) => {
  var a = e.r(817823), n = Math.max;
  r.exports = function(e2, r2, t2) {
    return r2 = n(void 0 === r2 ? e2.length - 1 : r2, 0), function() {
      for (var o = arguments, i = -1, c = n(o.length - r2, 0), l = Array(c); ++i < c; ) l[i] = o[r2 + i];
      i = -1;
      for (var s = Array(r2 + 1); ++i < r2; ) s[i] = o[i];
      return s[r2] = t2(l), a(e2, this, s);
    };
  };
}, 729549, (e, r, t) => {
  r.exports = function(e2) {
    return this.__data__.set(e2, "__lodash_hash_undefined__"), this;
  };
}, 630357, (e, r, t) => {
  r.exports = function(e2) {
    return this.__data__.has(e2);
  };
}, 231853, (e, r, t) => {
  r.exports = function(e2) {
    var r2 = -1, t2 = Array(e2.size);
    return e2.forEach(function(e3) {
      t2[++r2] = e3;
    }), t2;
  };
}, 535886, (e, r, t) => {
  var a = e.r(551365);
  r.exports = e.r(17035)(a);
}, 17035, (e, r, t) => {
  var a = Date.now;
  r.exports = function(e2) {
    var r2 = 0, t2 = 0;
    return function() {
      var n = a(), o = 16 - (n - t2);
      if (t2 = n, o > 0) {
        if (++r2 >= 800) return arguments[0];
      } else r2 = 0;
      return e2.apply(void 0, arguments);
    };
  };
}, 928163, (e, r, t) => {
  var a = e.r(569644);
  r.exports = function() {
    this.__data__ = new a(), this.size = 0;
  };
}, 147546, (e, r, t) => {
  r.exports = function(e2) {
    var r2 = this.__data__, t2 = r2.delete(e2);
    return this.size = r2.size, t2;
  };
}, 492815, (e, r, t) => {
  r.exports = function(e2) {
    return this.__data__.get(e2);
  };
}, 285050, (e, r, t) => {
  r.exports = function(e2) {
    return this.__data__.has(e2);
  };
}, 714745, (e, r, t) => {
  var a = e.r(569644), n = e.r(696138), o = e.r(933571);
  r.exports = function(e2, r2) {
    var t2 = this.__data__;
    if (t2 instanceof a) {
      var i = t2.__data__;
      if (!n || i.length < 199) return i.push([e2, r2]), this.size = ++t2.size, this;
      t2 = this.__data__ = new o(i);
    }
    return t2.set(e2, r2), this.size = t2.size, this;
  };
}, 739960, (e, r, t) => {
  r.exports = function(e2, r2, t2) {
    for (var a = t2 - 1, n = e2.length; ++a < n; ) if (e2[a] === r2) return a;
    return -1;
  };
}, 542774, (e, r, t) => {
  var a = e.r(759762), n = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, o = /\\(\\)?/g;
  r.exports = a(function(e2) {
    var r2 = [];
    return 46 === e2.charCodeAt(0) && r2.push(""), e2.replace(n, function(e3, t2, a2, n2) {
      r2.push(a2 ? n2.replace(o, "$1") : t2 || e3);
    }), r2;
  });
}, 598921, (e, r, t) => {
  var a = e.r(849057);
  r.exports = function(e2) {
    if ("string" == typeof e2 || a(e2)) return e2;
    var r2 = e2 + "";
    return "0" == r2 && 1 / e2 == -1 / 0 ? "-0" : r2;
  };
}, 742186, (e, r, t) => {
  var a = Function.prototype.toString;
  r.exports = function(e2) {
    if (null != e2) {
      try {
        return a.call(e2);
      } catch (e3) {
      }
      try {
        return e2 + "";
      } catch (e3) {
      }
    }
    return "";
  };
}, 165359, (e, r, t) => {
  r.exports = function(e2) {
    return function() {
      return e2;
    };
  };
}, 198373, (e, r, t) => {
  r.exports = function(e2, r2) {
    return e2 === r2 || e2 != e2 && r2 != r2;
  };
}, 758568, (e, r, t) => {
  var a = e.r(928267);
  r.exports = function(e2, r2, t2) {
    var n = null == e2 ? void 0 : a(e2, r2);
    return void 0 === n ? t2 : n;
  };
}, 517217, (e, r, t) => {
  var a = e.r(980171), n = e.r(877697);
  r.exports = function(e2, r2) {
    return null != e2 && n(e2, r2, a);
  };
}, 625975, (e, r, t) => {
  r.exports = function(e2) {
    return e2;
  };
}, 713266, (e, r, t) => {
  var a = e.r(266855), n = e.r(432836), o = Object.prototype, i = o.hasOwnProperty, c = o.propertyIsEnumerable;
  r.exports = a(/* @__PURE__ */ (function() {
    return arguments;
  })()) ? a : function(e2) {
    return n(e2) && i.call(e2, "callee") && !c.call(e2, "callee");
  };
}, 448684, (e, r, t) => {
  r.exports = Array.isArray;
}, 379858, (e, r, t) => {
  var a = e.r(438299), n = e.r(457279);
  r.exports = function(e2) {
    return null != e2 && n(e2.length) && !a(e2);
  };
}, 613272, (e, r, t) => {
  var a = e.r(247663), n = e.r(504974), o = t && !t.nodeType && t, i = o && r && !r.nodeType && r, c = i && i.exports === o ? a.Buffer : void 0;
  r.exports = (c ? c.isBuffer : void 0) || n;
}, 438299, (e, r, t) => {
  var a = e.r(912904), n = e.r(903275);
  r.exports = function(e2) {
    if (!n(e2)) return false;
    var r2 = a(e2);
    return "[object Function]" == r2 || "[object GeneratorFunction]" == r2 || "[object AsyncFunction]" == r2 || "[object Proxy]" == r2;
  };
}, 457279, (e, r, t) => {
  r.exports = function(e2) {
    return "number" == typeof e2 && e2 > -1 && e2 % 1 == 0 && e2 <= 9007199254740991;
  };
}, 75299, (e, r, t) => {
  var a = e.r(619745), n = e.r(963115), o = e.r(795047), i = o && o.isTypedArray;
  r.exports = i ? n(i) : a;
}, 622335, (e, r, t) => {
  var a = e.r(419188), n = e.r(758629), o = e.r(379858);
  r.exports = function(e2) {
    return o(e2) ? a(e2) : n(e2);
  };
}, 476116, (e, r, t) => {
  var a = e.r(933571);
  function n(e2, r2) {
    if ("function" != typeof e2 || null != r2 && "function" != typeof r2) throw TypeError("Expected a function");
    var t2 = function() {
      var a2 = arguments, n2 = r2 ? r2.apply(this, a2) : a2[0], o = t2.cache;
      if (o.has(n2)) return o.get(n2);
      var i = e2.apply(this, a2);
      return t2.cache = o.set(n2, i) || o, i;
    };
    return t2.cache = new (n.Cache || a)(), t2;
  }
  n.Cache = a, r.exports = n;
}, 687378, (e, r, t) => {
  r.exports = function() {
  };
}, 122025, (e, r, t) => {
  var a = e.r(343054), n = e.r(502503), o = e.r(970923), i = e.r(598921);
  r.exports = function(e2) {
    return o(e2) ? a(i(e2)) : n(e2);
  };
}, 148908, (e, r, t) => {
  var a = e.r(966762), n = e.r(931952), o = e.r(623428), i = e.r(622986);
  r.exports = o(function(e2, r2) {
    if (null == e2) return [];
    var t2 = r2.length;
    return t2 > 1 && i(e2, r2[0], r2[1]) ? r2 = [] : t2 > 2 && i(r2[0], r2[1], r2[2]) && (r2 = [r2[0]]), n(e2, a(r2, 1), []);
  });
}, 1107, (e, r, t) => {
  r.exports = function() {
    return [];
  };
}, 504974, (e, r, t) => {
  r.exports = function() {
    return false;
  };
}, 782346, (e, r, t) => {
  var a = e.r(925055);
  r.exports = function(e2) {
    return null == e2 ? "" : a(e2);
  };
}, 437994, (e, r, t) => {
  var a = e.r(305792), n = e.r(681708);
  r.exports = function(e2, r2) {
    return e2 && e2.length ? n(e2, a(r2, 2)) : [];
  };
}, 825165, 249920, 890920, 135602, (e) => {
  "use strict";
  e.i(158417);
  var r = e.i(429623);
  e.s(["f", () => r.X], 249920);
  var r = r;
  e.i(795399);
  var t = e.i(583833);
  e.s(["f", () => t.Et], 890920);
  var t = t;
  let a = "--gamma-chart-[a-z0-9-]*filter", n = RegExp(`${a}\\s*:`), o = RegExp(`${a}\\s*:\\s*(?:"[^"]*"|'[^']*'|[^;{}"'])*;?\\s*`, "g"), i = (e2, r2, t2, a2) => {
    let n2 = Array.from({ length: a2 }, (e3, a3) => `<feOffset in='dark' dx='${r2 * (a3 + 1)}' dy='${t2 * (a3 + 1)}' result='o${a3}'/>`).join(""), o2 = Array.from({ length: a2 }, (e3, r3) => `<feMergeNode in='o${a2 - 1 - r3}'/>`).join("");
    return `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='${e2}' x='-30%25' y='-30%25' width='160%25' height='160%25'><feColorMatrix in='SourceGraphic' type='matrix' values='0.55 0 0 0 0 0 0.55 0 0 0 0 0 0.55 0 0 0 0 0 1 0' result='dark'/>` + n2 + `<feMerge>${o2}<feMergeNode in='SourceGraphic'/></feMerge></filter></svg>#${e2}")`;
  }, c = i("exup", 2, -2, 5), l = i("exdn", 0, 2, 7), s = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='glow' x='-50%25' y='-50%25' width='200%25' height='200%25'><feColorMatrix in='SourceGraphic' type='matrix' values='1.7 0 0 0 0.15 0 1.7 0 0 0.15 0 0 1.7 0 0.15 0 0 0 1 0' result='bright'/><feGaussianBlur in='bright' stdDeviation='3' result='inner'/><feGaussianBlur in='bright' stdDeviation='10' result='outer'/><feComponentTransfer in='outer' result='outerSoft'><feFuncA type='linear' slope='0.8'/></feComponentTransfer><feMerge><feMergeNode in='outerSoft'/><feMergeNode in='inner'/><feMergeNode in='SourceGraphic'/></feMerge></filter></svg>#glow")`, u = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='bevel' x='-20%25' y='-20%25' width='140%25' height='140%25'><feGaussianBlur in='SourceAlpha' stdDeviation='2.5' result='blur'/><feSpecularLighting in='blur' surfaceScale='4' specularConstant='0.9' specularExponent='14' lighting-color='white' result='spec'><feDistantLight azimuth='235' elevation='45'/></feSpecularLighting><feComposite in='spec' in2='SourceAlpha' operator='in' result='specIn'/><feSpecularLighting in='blur' surfaceScale='4' specularConstant='0.7' specularExponent='10' lighting-color='%23103050' result='shade'><feDistantLight azimuth='55' elevation='35'/></feSpecularLighting><feComposite in='shade' in2='SourceAlpha' operator='in' result='shadeIn'/><feComponentTransfer in='shadeIn' result='shadeSoft'><feFuncA type='linear' slope='0.55'/></feComponentTransfer><feMerge><feMergeNode in='SourceGraphic'/><feMergeNode in='shadeSoft'/><feMergeNode in='specIn'/></feMerge></filter></svg>#bevel")`, f = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='wob'><feTurbulence type='fractalNoise' baseFrequency='0.035' numOctaves='4' seed='7' result='n'/><feDisplacementMap in='SourceGraphic' in2='n' scale='5' xChannelSelector='R' yChannelSelector='G'/></filter></svg>#wob")`, p = ({ freq: e2, octaves: r2 = 4, seed: t2 = 1, displace: a2 = 0, surfaceScale: n2 = 2.5, elevation: o2 = 55 }) => `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='tex'><feTurbulence type='fractalNoise' baseFrequency='${e2}' numOctaves='${r2}' seed='${t2}' result='n'/>` + (a2 > 0 ? `<feDisplacementMap in='SourceGraphic' in2='n' scale='${a2}' xChannelSelector='R' yChannelSelector='G' result='shape'/>` : "<feMerge result='shape'><feMergeNode in='SourceGraphic'/></feMerge>") + `<feDiffuseLighting in='n' lighting-color='white' surfaceScale='${n2}' diffuseConstant='1.1' result='light'><feDistantLight azimuth='235' elevation='${o2}'/></feDiffuseLighting><feComposite in='light' in2='shape' operator='in' result='lightIn'/><feBlend in='lightIn' in2='shape' mode='multiply'/></filter></svg>#tex")`, d = { felt: p({ freq: "0.6", octaves: 2, seed: 17, displace: 3, surfaceScale: 1.2 }), brushed: p({ freq: "0.008 0.5", octaves: 4, seed: 8, surfaceScale: 1.6, elevation: 65 }), marble: p({ freq: "0.012 0.045", octaves: 4, seed: 14, surfaceScale: 5, elevation: 65 }), wood: p({ freq: "0.25 0.015", octaves: 4, seed: 5, surfaceScale: 2, elevation: 60 }), moss: p({ freq: "0.35", octaves: 3, seed: 9, displace: 9, surfaceScale: 3.5, elevation: 60 }), leather: p({ freq: "0.12", octaves: 3, seed: 21, surfaceScale: 3, elevation: 50 }) }, g = "drop-shadow(0 2px 3px rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 12px rgba(0, 0, 0, 0.12))", m = "drop-shadow(5px 5px 0 rgba(0, 0, 0, 0.8))", h = { "--gamma-chart-bar-filter": "none", "--gamma-chart-bars-filter": "none", "--gamma-chart-line-filter": "none", "--gamma-chart-pie-filter": "none", "--gamma-chart-pie-group-filter": "none", "--gamma-chart-point-filter": "none", "--gamma-chart-bar-stroke": "none", "--gamma-chart-bar-stroke-width": "0", "--gamma-chart-bar-linejoin": "miter", "--gamma-chart-pie-stroke": "none", "--gamma-chart-pie-stroke-width": "0", "--gamma-chart-pie-linejoin": "miter" }, v = (e2) => {
    let r2 = { ...h };
    if ("shadow" === e2) return r2["--gamma-chart-bars-filter"] = g, r2["--gamma-chart-line-filter"] = g, r2["--gamma-chart-pie-group-filter"] = g, r2["--gamma-chart-point-filter"] = g, r2;
    if ("hardShadow" === e2) return r2["--gamma-chart-bars-filter"] = m, r2["--gamma-chart-pie-group-filter"] = m, r2;
    if ("extruded" === e2) return r2["--gamma-chart-bars-filter"] = c, r2["--gamma-chart-line-filter"] = "drop-shadow(0 5px 4px rgba(0, 0, 0, 0.3))", r2["--gamma-chart-pie-group-filter"] = l, r2["--gamma-chart-point-filter"] = l, r2;
    if ("beveled" === e2) return r2["--gamma-chart-bar-filter"] = u, r2["--gamma-chart-line-filter"] = u, r2["--gamma-chart-pie-filter"] = u, r2["--gamma-chart-point-filter"] = u, r2;
    let t2 = d[e2];
    return t2 ? (r2["--gamma-chart-bar-filter"] = t2, r2["--gamma-chart-line-filter"] = t2, r2["--gamma-chart-pie-filter"] = t2, r2["--gamma-chart-point-filter"] = t2) : "glow" === e2 ? (r2["--gamma-chart-bars-filter"] = s, r2["--gamma-chart-line-filter"] = s, r2["--gamma-chart-pie-group-filter"] = s, r2["--gamma-chart-point-filter"] = s) : (r2["--gamma-chart-bars-filter"] = f, r2["--gamma-chart-line-filter"] = f, r2["--gamma-chart-pie-group-filter"] = f, r2["--gamma-chart-point-filter"] = f, r2["--gamma-chart-bar-stroke"] = "var(--body-color)", r2["--gamma-chart-bar-stroke-width"] = "2px", r2["--gamma-chart-bar-linejoin"] = "round", r2["--gamma-chart-pie-stroke"] = "var(--body-color)", r2["--gamma-chart-pie-stroke-width"] = "2px", r2["--gamma-chart-pie-linejoin"] = "round"), r2;
  };
  e.s(["Z", 0, h, "u", 0, (e2) => null != e2 && n.test(e2), "p", 0, v, "k", 0, (e2) => e2.replace(o, "").trim()], 135602);
  let x = (e2) => "string" == typeof e2 ? e2 : e2?.color, b = { sm: { barRadiusPx: 0, hbarRadiusPx: 0, figureRadiusEm: 0, plotRadiusPx: 0, legendRadiusEm: 0 }, md: { barRadiusPx: 4, hbarRadiusPx: 3, figureRadiusEm: 0.35, plotRadiusPx: 8, legendRadiusEm: 0.35 }, lg: { barRadiusPx: 8, hbarRadiusPx: 6, figureRadiusEm: 0.75, plotRadiusPx: 12, legendRadiusEm: 0.75 }, xl: { barRadiusPx: 16, hbarRadiusPx: 10, figureRadiusEm: 1.25, plotRadiusPx: 16, legendRadiusEm: 1.4 } }, y = { sm: "1px", md: "2px", lg: "4px" }, _ = { sm: "1px", md: "2px", lg: "3px" }, w = { sm: "1px", md: "2px", lg: "3px" }, S = { sm: "9pt", md: "10.5pt", lg: "12pt", xl: "14pt", "2xl": "18pt" }, j = (e2) => {
    let r2 = {};
    if (e2.font && (r2["--gamma-chart-font-family"] = "heading" === e2.font ? "var(--heading-font)" : "var(--body-font)"), e2.backgroundColor && (0, t.Et)(e2.backgroundColor) && (r2["--gamma-chart-figure-background"] = e2.backgroundColor), e2.roundness) {
      let { barRadiusPx: t2, hbarRadiusPx: a3, figureRadiusEm: n2, plotRadiusPx: o2, legendRadiusEm: i2 } = b[e2.roundness] ?? b.sm;
      r2["--gamma-chart-bar-rx"] = `${t2}px`, r2["--gamma-chart-bar-ry"] = `${t2}px`, r2["--gamma-chart-hbar-rx"] = `${a3}px`, r2["--gamma-chart-hbar-ry"] = `${a3}px`, r2["--gamma-chart-figure-border-radius"] = `${n2}em`, r2["--gamma-chart-plot-rx"] = `${o2}px`, r2["--gamma-chart-legend-border-radius"] = `${i2}em`, r2["--gamma-chart-grid-line-cap"] = 0 === t2 ? "butt" : "round";
    }
    let a2 = e2.gridlineColor && (0, t.Et)(e2.gridlineColor) ? e2.gridlineColor : void 0;
    if ("none" === e2.gridlineStyle ? r2["--gamma-chart-grid-color"] = "transparent" : (a2 && (r2["--gamma-chart-grid-color"] = a2), e2.gridlineStyle && (r2["--gamma-chart-grid-dasharray"] = "solid" === e2.gridlineStyle ? "none" : "3 5"), e2.gridlineWidth && (r2["--gamma-chart-grid-line-width"] = _[e2.gridlineWidth])), "none" === e2.borderStyle ? r2["--gamma-chart-figure-border"] = "none" : e2.borderStyle && (r2["--gamma-chart-figure-border"] = `1px ${e2.borderStyle} ${a2 ?? "var(--neutral-border-color)"}`), e2.borderStyle && "none" !== e2.borderStyle || e2.backgroundColor ? r2["--gamma-chart-figure-padding"] = "1em 1em 1.5em" : "none" === e2.borderStyle && (r2["--gamma-chart-figure-padding"] = "0"), e2.lineWeight && (r2["--gamma-chart-line-width"] = y[e2.lineWeight]), e2.textSize) {
      let t2 = S[e2.textSize];
      r2["--gamma-chart-font-size"] = t2, r2["--gamma-chart-legend-font-size"] = t2;
    }
    if ("none" === e2.effect ? Object.assign(r2, h) : e2.effect && Object.assign(r2, v(e2.effect)), "none" === e2.markStroke) r2["--gamma-chart-bar-stroke"] = "none", r2["--gamma-chart-bar-stroke-width"] = "0", r2["--gamma-chart-pie-stroke"] = "none", r2["--gamma-chart-pie-stroke-width"] = "0";
    else if (e2.markStroke) {
      let a3 = e2.markStrokeColor && (0, t.Et)(e2.markStrokeColor) ? e2.markStrokeColor : "var(--body-color)", n2 = w[e2.markStroke];
      r2["--gamma-chart-bar-stroke"] = a3, r2["--gamma-chart-bar-stroke-width"] = n2, r2["--gamma-chart-pie-stroke"] = a3, r2["--gamma-chart-pie-stroke-width"] = n2;
    }
    return r2;
  };
  e.s(["J", 0, "sm", "C", 0, j, "Q", 0, (e2) => {
    let t2 = (0, r.X)(e2), a2 = e2.config.charts ?? {};
    return { "--gamma-chart-text-color": "var(--body-color)", "--gamma-chart-secondary-text-color": "var(--body-color-muted)", "--gamma-chart-legend-text-color": "var(--body-color)", "--gamma-chart-axis-line-color": "var(--neutral-border-color)", "--gamma-chart-origin-line-color": "var(--neutral-border-color)", ...j({ font: a2.font ?? "body", backgroundColor: x(a2.backgroundColor), roundness: a2.roundness ?? t2.roundness, gridlineStyle: a2.gridlineStyle, borderStyle: a2.borderStyle, gridlineColor: x(a2.gridlineColor) ?? "var(--neutral-border-color)", gridlineWidth: a2.gridlineWidth ?? "sm", lineWeight: a2.lineWeight ?? "md", effect: a2.effect, markStroke: a2.markStroke, markStrokeColor: x(a2.markStrokeColor), textSize: a2.textSize ?? "sm" }) };
  }, "n", 0, (e2) => {
    let r2 = e2.config.charts;
    return r2 ? j({ font: r2.font, backgroundColor: x(r2.backgroundColor), roundness: r2.roundness, gridlineStyle: r2.gridlineStyle, borderStyle: r2.borderStyle, gridlineColor: x(r2.gridlineColor), gridlineWidth: r2.gridlineWidth, lineWeight: r2.lineWeight, effect: r2.effect, markStroke: r2.markStroke, markStrokeColor: x(r2.markStrokeColor), textSize: r2.textSize }) : {};
  }, "V", 0, x], 825165);
}, 841711, 448906, (e) => {
  "use strict";
  e.i(158417);
  var r = e.i(744814), t = e.i(309002), a = e.i(996206), n = e.i(997533), o = e.i(311030), i = e.i(626903), c = e.i(157888), l = e.i(148908), s = e.i(437994), u = e.i(304521), f = e.i(51913), p = e.i(338538);
  let d = (0, c.default)((e2, c2, l2) => {
    let u2 = [...(0, r.f)(e2), (0, t.f)(e2), (0, n.f)(e2), (0, a.f)(e2), e2.config.linkColor, e2.config.buttonColor, ..."custom" === e2.config.shapeColorScheme && e2.config.shapeColors ? e2.config.shapeColors : []].filter(c2 ? i.f : o.f);
    return l2 ? u2 : (0, s.default)(u2, g);
  }), g = (0, c.default)((e2) => "solid" === e2.type ? (0, u.default)(e2.color).toHexString() : JSON.stringify(e2)), m = (0, c.default)((e2) => {
    let { background: r2 } = e2.config;
    return r2 ? r2?.type === "color" && r2.color ? { type: "solid", color: r2.color.hex } : r2?.type === "image" && r2.image && r2.image.meta?.average_color ? { type: "solid", color: r2.image.meta.average_color } : { type: "solid", color: f.S.color.hex } : { type: "solid", color: f.S.color.hex };
  }), h = (0, c.default)((e2) => "linear-gradient" === e2.type ? (0, l.default)(e2.stops, "position").map((e3) => `${(0, u.default)(e3.color).toHexString().toUpperCase()} ${e3.position}%`).join(", ") : (0, u.default)(e2.color).toHexString().toUpperCase());
  e.s(["y", 0, "#2B0AFF", "q", 0, "#272525", "r", 0, "#E5E0DF", "z", 0, 4.5, "t", 0, "#000000", "h", 0, "#FFFFFF", "M", 0, "#FFFFFF", "B", 0, 7, "P", 0, (e2, r2) => g(e2) === g(r2), "s", 0, function(e2) {
    if (e2 && "solid" === e2.type) return { type: p.v.COLOR, color: { hex: e2.color } };
  }, "_", 0, h, "u", 0, m, "E", 0, d, "p", 0, g], 841711);
  var v = e.i(429623);
  e.s(["f", () => v.N], 448906);
}, 456160, 856901, 662072, (e) => {
  "use strict";
  e.i(158417), e.s(["f", 0, (e2, r2) => {
    if (!e2) return { logoImage: null, logoSrc: null };
    let { mode: t2, fallbackToDefault: a2 = true } = r2 || {}, n2 = null;
    if (t2 && !(n2 = "dark" === t2 ? e2.config.logoImageDark || null : e2.config.logoImageLight || null) && !a2) return { logoImage: null, logoSrc: null };
    n2 = n2 || e2.config.logoImage || null;
    let o2 = n2?.src || e2.logoUrl || null;
    return { logoImage: n2, logoSrc: o2 };
  }], 456160);
  var r = e.i(391398), t = e.i(428683), a = e.i(524473), n = e.i(575084), o = e.i(541075), i = e.i(481669), i = i, c = i, l = i, s = i, u = i, f = i, p = e.i(358280), d = e.i(408122);
  let g = () => (0, r.jsxs)("svg", { width: "100%", height: "100%", preserveAspectRatio: "xMinYMin meet", viewBox: "0 0 40 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, r.jsx)("g", { clipPath: "url(#clip0_36_81)", children: (0, r.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M-2.66663 -2.65503H42.6554V42.667H-2.66663V-2.65503ZM12.8136 8.66224C11.261 9.9089 10.0936 11.4729 9.35698 13.3089C8.62031 15.1449 8.39364 17.0716 8.71098 19.0549C9.02831 21.0269 9.82164 22.8062 11.1023 24.3249C12.3716 25.8436 13.9583 26.9656 15.8283 27.6796C17.6983 28.3936 19.6816 28.5749 21.733 28.2576L30.029 26.9429L27.9096 13.5696L18.2763 15.0882L19.013 19.7349L23.5463 19.0209L24.147 22.7949L21.0983 23.2822C20.0103 23.4522 18.9676 23.3389 17.9703 22.9422C16.973 22.5456 16.123 21.9222 15.4543 21.0949C14.7743 20.2676 14.3436 19.2929 14.1736 18.2162C14.0036 17.1282 14.117 16.0742 14.5023 15.0769C14.8876 14.0796 15.4996 13.2296 16.327 12.5382C17.1543 11.8582 18.1176 11.4162 19.1943 11.2462L27.3316 9.95424L26.5496 4.99023L18.2536 6.3049C16.2023 6.63357 14.3663 7.4269 12.8136 8.67357V8.66224ZM27.0032 33.1651C26.4819 32.7458 25.8359 32.5191 25.2012 32.3378C23.6599 31.9071 22.0619 31.7485 20.4752 31.7371C18.8772 31.7371 17.2792 31.9071 15.7492 32.3378C15.1146 32.5191 14.4686 32.7458 13.9472 33.1651C12.9952 34.0151 14.1739 34.7518 14.9446 35.0238C16.7126 35.6698 18.6052 35.8851 20.4752 35.8965C22.3452 35.8965 24.2492 35.6698 26.0059 35.0238C26.7766 34.7518 27.9552 34.0151 27.0032 33.1651Z", fill: "currentColor" }) }), (0, r.jsx)("defs", { children: (0, r.jsx)("clipPath", { id: "clip0_36_81", children: (0, r.jsx)("rect", { width: "40", height: "40", rx: "4.19048" }) }) })] });
  e.s(["f", 0, g], 856901);
  var m = e.i(103104);
  let h = { sm: { name: () => d.X._({ id: "1DA6ap" }), previewSx: { borderRadius: "4" }, ...i.q.sm }, md: { name: () => d.X._({ id: "ovBPCi" }), previewSx: { borderRadius: "8" }, ...i.q.md }, lg: { name: () => d.X._({ id: "LeIKtN" }), previewSx: { borderRadius: "12" }, ...i.q.lg }, xl: { name: () => d.X._({ id: "79MurW" }), previewSx: { borderRadius: "20" }, ...i.q.xl } }, v = { none: { name: () => d.X._({ id: "EdQY6l" }), previewSx: { boxShadow: "none" }, ...s.R.none }, default: { name: () => d.X._({ id: "ovBPCi" }), previewSx: { boxShadow: "lg" }, ...s.R.default }, hard: { name: () => d.X._({ id: "g5Fk5U" }), previewSx: { boxShadow: "4px 4px 0 0 rgba(0, 0, 0, 0.4)" }, ...s.R.hard }, soft3d: { name: () => d.X._({ id: "9Ti2G9" }), previewSx: { boxShadow: "-0.375em -0.375em 0.75em rgba(0, 0, 0, 0.25), 0.375em 0.375em 0.75em rgba(255, 255, 255, 0.25)" }, deprecated: true, ...s.R.soft3d } }, x = { none: { name: () => d.X._({ id: "EdQY6l" }), icon: (0, r.jsx)(o.f, { icon: a.UB }), previewSx: { borderWidth: "0px" }, ...c.G.none }, sm: { name: () => d.X._({ id: "RGjFMI" }), icon: (0, r.jsx)(t.f, { w: 6, h: 0.5, bg: "gray.800", borderRadius: "md" }), previewSx: { borderWidth: "1px", borderStyle: "solid" }, ...c.G.sm }, md: { name: () => d.X._({ id: "agPptk" }), icon: (0, r.jsx)(t.f, { w: 6, h: 1, bg: "gray.800", borderRadius: "md" }), previewSx: { borderWidth: "2px", borderStyle: "solid" }, ...c.G.md }, lg: { name: () => d.X._({ id: "JwqAmu" }), icon: (0, r.jsx)(t.f, { w: 6, h: 2, bg: "gray.800", borderRadius: "md" }), previewSx: { borderWidth: "4px", borderStyle: "solid" }, ...c.G.lg } }, b = { sm: { name: () => d.X._({ id: "1DA6ap" }), previewSx: { borderRadius: "1.5" }, ...l.K.sm }, md: { name: () => d.X._({ id: "ovBPCi" }), previewSx: { borderRadius: "4" }, ...l.K.md }, lg: { name: () => d.X._({ id: "LeIKtN" }), previewSx: { borderRadius: "8" }, ...l.K.lg }, xl: { name: () => d.X._({ id: "Q4Of8O" }), previewSx: { borderRadius: "full" }, ...l.K.xl } }, y = { solid: { name: () => d.X._({ id: "5bi1la" }), icon: (0, r.jsx)(o.f, { icon: n.YH }), previewSx: { backgroundColor: "gray.200" }, ...u.H.solid }, semi: { name: () => d.X._({ id: "EmiaJC" }), icon: (0, r.jsx)(o.f, { icon: a.Gc }), previewSx: { backgroundColor: "gray.50" }, ...u.H.semi }, none: { name: () => d.X._({ id: "EdQY6l" }), icon: (0, r.jsx)(o.f, { icon: a.YH }), previewSx: { backgroundColor: "transparent" }, ...u.H.none } }, _ = { none: { name: () => d.X._({ id: "EdQY6l" }), previewSx: { boxShadow: "none" }, ...f.U.none }, soft: { name: () => d.X._({ id: "bgjaGb" }), previewSx: { boxShadow: "var(--chakra-shadows-md)" }, ...f.U.soft }, hard: { name: () => d.X._({ id: "g5Fk5U" }), previewSx: { boxShadow: "3px 3px 0 0 rgba(0, 0, 0, 0.4)" }, ...f.U.hard }, soft3d: { name: () => d.X._({ id: "9Ti2G9" }), previewSx: { boxShadow: "inset -0.125em -0.125em 0.25em rgba(255, 255, 255, 0.25), inset 0.125em 0.125em 0.25em rgba(0, 0, 0, 0.25)" }, deprecated: true, ...f.U.soft3d } };
  e.s(["$", 0, /\sarchived-[0-9a-z]{15}$/, "L", 0, x, "i", 0, b, "l", 0, { sm: "4px", md: "8px", lg: "16px", xl: "9999px" }, "W", 0, v, "A", 0, { default: { name: () => d.X._({ id: "ovBPCi" }), previewSx: { boxShadow: "none" } }, frosted: { name: () => d.X._({ id: "MjB4VB" }), previewSx: { boxShadow: "lg", bg: "rgba(255,255,255,0.7)", backdropFilter: "blur(3px)" } }, faded: { name: () => d.X._({ id: "xg0y9o" }), previewSx: { boxShadow: "lg", bg: "rgba(255,255,255,0.75)" } } }, "w", 0, { bodyFont: "Inter", headingFont: "Inter", fontSize: 1 }, "B", 0, { heading: 700, body: 400 }, "O", 0, "default-light", "H", 0, 8, "M", 0, ["custom", "standard", "archived"], "p", 0, { base: "0.5rem", md: "0.625rem", xl: "0.75rem", "3xl": "1rem" }, "r", 0, h, "T", 0, { sm: "4px", md: "8px", lg: "12px", xl: "20px" }, "v", 0, { default: { name: () => d.X._({ id: "xjeLYy" }), tooltip: () => d.X._({ id: "oUe6uD" }) }, accent: { name: () => d.X._({ id: "Udsgl4" }), tooltip: () => d.X._({ id: "Awsjjf" }) }, custom: { name: () => d.X._({ id: "8Tg_JR" }) } }, "e", 0, y, "U", 0, _, "G", 0, "/#themes", "V", 0, ["pearl", "vortex", "chisel", "stardust", "seafoam", "nebulae", "creme", "lux", "consultant", "marine", "prism", "nightsky", "commons", "bonan-hale", "gamma", "gamma-dark", "dialogue", "founder", "lavender", "urqsghgfv9ay2j0", "howlite", "onyx", "atmosphere", "blueberry", "kraft", "mystique", "petrol", "blues", "peach", "incandescent", "oatmeal", "sanguine", "sage", "verdigris", "ash", "coal", "ag4mc9ggtxi8iyi", "canaveral", "6igdxf9bbdbuozo", "fluo", "finesse", "electric", "soft-cloud", "soft-coal", "chimney-smoke", "chimney-dust", "icebreaker", "blue-steel", "daydream", "orbit", "dune", "i7l36r5v07hyz20", "serene", "cornflower", "vanilla", "alien", "aurora", "velvet-tides", "tranquil", "borealis", "terracotta", "bubble-gum", "snowball", "pistachio", "piano", "atacama", "wireframe", "aurum", "bee-happy", "daktilo", "dawn", "flax", "iris", "plant-shop", "slate", "wine", "default-light", "default-dark"], "J", 0, () => ({ standard: { label: (0, r.jsx)(p.O, { id: "TJBHlP" }), ariaLabel: d.X._({ id: "VjG5AF" }), description: (0, r.jsx)(p.O, { id: "UY-YqS", values: { GAMMA_PROPER_NOUN: m.Wk } }), icon: (0, r.jsx)(t.f, { boxSize: "4", children: (0, r.jsx)(g, {}) }) }, custom: { label: (0, r.jsx)(p.O, { id: "8Tg_JR" }), ariaLabel: d.X._({ id: "B-0JwP" }), description: (0, r.jsx)(p.O, { id: "V8L7Rw" }), icon: (0, r.jsx)(o.f, { icon: a.$D, fixedWidth: true }) }, archived: { label: (0, r.jsx)(p.O, { id: "TdfEV7" }), ariaLabel: d.X._({ id: "c0FWFX" }), icon: (0, r.jsx)(o.f, { icon: a._q, fixedWidth: true }) } })], 662072);
}, 51913, (e) => {
  "use strict";
  var r = e.i(878410), t = e.i(338538);
  let a = ".gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper", n = "0.35em", o = { type: t.v.NONE, source: void 0 }, i = { type: t.v.COLOR, color: { hex: "#FAFAFA" } }, c = { type: t.v.IMAGE, source: "image.custom" };
  e.s(["l", 0, (e2) => e2 ? "0.75em" : "1.125em", "t", 0, "1em", "u", 0, "0.85em", "N", 0, c, "C", 0, o, "S", 0, i, "_", 0, (e2) => ({ default: { mt: (0, r.V)(e2 ? "1em" : "1.5em"), mb: (0, r.V)(e2 ? "1em" : "1.5em") }, compact: { mt: (0, r.V)(e2 ? "0.8em" : "1em"), mb: (0, r.V)(e2 ? "0.8em" : "1em") }, relaxed: { mt: (0, r.V)(e2 ? "1.6em" : "2em"), mb: (0, r.V)(e2 ? "1.6em" : "2em") }, tight: { mt: (0, r.V)("0.6em"), mb: (0, r.V)("0.6em") }, superTight: { mt: (0, r.V)("0.3em"), mb: (0, r.V)("0.4em") } }), "e", 0, ".block-bullet, .block-numbered", "z", 0, "0.9em", "i", 0, n, "K", 0, (e2) => ({ compact: { my: (0, r.V)(e2 ? "0.8em" : "0.9em"), [`:is(${a})`]: { my: (0, r.V)(n) } }, tight: { my: (0, r.V)("0.6em"), [`:is(${a})`]: { my: (0, r.V)("0.3em") } } })]);
}, 878410, (e) => {
  "use strict";
  e.s(["y", 0, (e2) => `calc(${e2} * (var(--card-font-scale, 1) * var(--zoom-level, 1) + 1) / 2)`, "V", 0, (e2) => `calc(${e2} * var(--card-font-scale, 1) * var(--zoom-level, 1))`]);
}, 395478, (e) => {
  "use strict";
  var r = e.i(338538);
  let t = { accentColor: "#4950bc", archived: false, config: { accentBackgrounds: [{ accentId: "b11faf30", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-1_b11faf30.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-1_b11faf30.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "bd6251c2", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-2_bd6251c2.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-2_bd6251c2.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "fc5293f8", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-3_fc5293f8.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-3_fc5293f8.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "a9cd724c", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-4_a9cd724c.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-4_a9cd724c.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "a0c27514", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-6_a0c27514.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-6_a0c27514.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "b5d93885", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-8_b5d93885.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-8_b5d93885.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "2b633020", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-10_2b633020.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-10_2b633020.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "622798c1", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-11_622798c1.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-11_622798c1.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "99644b26", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-12_99644b26.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-12_99644b26.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "ff65bca8", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-13_ff65bca8.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-13_ff65bca8.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "9cbf8fa2", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-16_9cbf8fa2.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-16_9cbf8fa2.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "50147d7c", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-17_50147d7c.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-17_50147d7c.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }, { accentId: "3f7406eb", image: { meta: { height: 4096, width: 4096 }, name: "defaultlight-18_3f7406eb.jpg", source: "image.custom", src: "https://cdn.gamma.app/theme_images/default-light/defaultlight-18_3f7406eb.jpg" }, originalSource: "image.custom", source: "accent.theme", type: r.v.IMAGE }], background: { color: { hex: "#f6f4f4" }, type: r.v.COLOR }, container: { effect: r.w.SOLID, isDark: false }, letterSpacingBody: -0.02, letterSpacingHeading: -0.03 }, createdTime: "2022-01-01T23:49:27.389Z", id: "default-light", name: "Default (light)", priority: 1e3, updatedTime: "2022-06-09T10:38:15.943Z" };
  e.s(["f", 0, t]);
}, 338538, (e) => {
  "use strict";
  var r, t, a = ((r = {}).SOLID = "solid", r.FROSTED = "frosted", r.FADED = "faded", r.CLEAR = "clear", r.COLLAPSED = "collapsed", r), n = ((t = {}).ANIMATION = "animation", t.IMAGE = "image", t.COLOR = "color", t.GRADIENT = "gradient", t.NONE = "none", t);
  e.s(["v", () => n, "w", () => a]);
}, 871968, 803433, (e) => {
  "use strict";
  var r = e.i(157888), t = e.i(304521);
  function a(e2, r2, t2) {
    return e2 * (1 - t2) + r2 * t2;
  }
  e.s(["G", 0, function(e2) {
    return Math.sqrt(1 - Math.pow(e2 - 1, 2));
  }, "z", 0, function(e2) {
    return 1 - Math.pow(1 - e2, 3);
  }, "N", 0, function(e2) {
    return 1 === e2 ? 1 : 1 - Math.pow(2, -10 * e2);
  }, "b", 0, function(e2) {
    return e2;
  }, "Z", 0, function(e2) {
    return 1 - (1 - e2) * (1 - e2);
  }, "F", 0, function(e2) {
    return 1 - Math.pow(1 - e2, 4);
  }, "$", 0, function(e2) {
    return Math.sin(e2 * Math.PI / 2);
  }, "h", 0, a], 803433), e.i(158417);
  let n = 4.5, o = (0, r.default)((e2, r2, a2 = n, i2, c = 0) => {
    let l = 3 * c, s = e2.clone();
    if (l > 90) return { amount: l, direction: i2 };
    switch (i2) {
      case "darken":
      case "lighten":
        s[i2](l);
        break;
      default: {
        let a3 = s.lighten(3);
        i2 = t.default.readability(a3, r2) > t.default.readability(e2, r2) ? "lighten" : "darken";
      }
    }
    return t.default.readability(s, r2) >= a2 ? { amount: l, direction: i2 } : o(e2, r2, a2, i2, c + 1);
  }), i = (0, r.default)((e2) => {
    let r2 = new Option().style;
    return r2.color = e2, "" === r2.color ? null : (0, t.default)(r2.color).toHexString();
  });
  e.s(["U", 0, i, "d", 0, (e2) => {
    let r2 = e2.replaceAll("#", "").replaceAll(/[^A-Fa-f0-9]/g, "").slice(0, 6).toLowerCase();
    if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/.test(r2)) return "";
    let t2 = 3 === r2.length ? r2.split("").map((e3) => e3 + e3).join("") : r2;
    return `#${t2.toUpperCase()}`;
  }, "S", 0, function(e2) {
    return `var(--chakra-colors-${e2.replace(".", "-")})`;
  }, "Q", 0, (e2) => /^#[0-9A-Fa-f]{6}$/.test(e2.trim()), "C", 0, (e2, r2, n2) => {
    let o2 = (0, t.default)(e2).toRgb(), i2 = (0, t.default)(r2).toRgb(), c = a(o2.r, i2.r, n2), l = a(o2.g, i2.g, n2), s = a(o2.b, i2.b, n2);
    return `rgb(${c}, ${l}, ${s})`;
  }, "X", 0, function(e2, r2) {
    let t2 = e2.getBrightness() / 2.55;
    e2.brighten(r2 / 2.55 - t2);
  }, "y", 0, function(e2, r2, t2, a2) {
    let n2 = o(e2, r2, t2, a2);
    n2.direction && n2.amount && e2[n2.direction](n2.amount);
  }], 871968);
}, 55158, (e) => {
  "use strict";
  var r = e.i(429623);
  e.s(["f", () => r.L]);
}, 744814, 309002, 996206, 997533, 311030, 626903, (e) => {
  "use strict";
  var r = e.i(429623);
  e.s(["f", () => r.T], 744814), e.s(["f", () => r.E], 309002), e.s(["f", () => r.A], 996206), e.s(["f", () => r.F], 997533), e.s(["f", () => r.U], 311030), e.s(["f", () => r.K], 626903);
}]);
