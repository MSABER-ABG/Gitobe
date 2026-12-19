;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8574ca8f-e8e7-d88f-f340-0d4caa72acd2");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 538742, (u, D, t) => {
  D.exports = function(u2, D2) {
    for (var t2 = -1, e = null == u2 ? 0 : u2.length; ++t2 < e && false !== D2(u2[t2], t2, u2); ) ;
    return u2;
  };
}, 504537, (u, D, t) => {
  var e = u.r(863626), r = u.r(622335);
  D.exports = function(u2, D2) {
    return u2 && e(D2, r(D2), u2);
  };
}, 741933, (u, D, t) => {
  var e = u.r(863626), r = u.r(473140);
  D.exports = function(u2, D2) {
    return u2 && e(D2, r(D2), u2);
  };
}, 259093, (u, D, t) => {
  var e = u.r(698620), r = u.r(538742), n = u.r(793035), a = u.r(504537), i = u.r(741933), o = u.r(113278), F = u.r(338402), c = u.r(468389), l = u.r(838432), s = u.r(577256), d = u.r(410845), C = u.r(268829), E = u.r(613634), f = u.r(544043), p = u.r(831785), m = u.r(448684), h = u.r(613272), g = u.r(705964), B = u.r(903275), v = u.r(810171), A = u.r(622335), b = u.r(473140), y = "[object Arguments]", x = "[object Function]", w = "[object Object]", S = {};
  S[y] = S["[object Array]"] = S["[object ArrayBuffer]"] = S["[object DataView]"] = S["[object Boolean]"] = S["[object Date]"] = S["[object Float32Array]"] = S["[object Float64Array]"] = S["[object Int8Array]"] = S["[object Int16Array]"] = S["[object Int32Array]"] = S["[object Map]"] = S["[object Number]"] = S[w] = S["[object RegExp]"] = S["[object Set]"] = S["[object String]"] = S["[object Symbol]"] = S["[object Uint8Array]"] = S["[object Uint8ClampedArray]"] = S["[object Uint16Array]"] = S["[object Uint32Array]"] = true, S["[object Error]"] = S[x] = S["[object WeakMap]"] = false, D.exports = function u2(D2, t2, k, j, L, O) {
    var M, T = 1 & t2, $ = 2 & t2, N = 4 & t2;
    if (k && (M = L ? k(D2, j, L, O) : k(D2)), void 0 !== M) return M;
    if (!B(D2)) return D2;
    var R = m(D2);
    if (R) {
      if (M = E(D2), !T) return F(D2, M);
    } else {
      var I = C(D2), P = I == x || "[object GeneratorFunction]" == I;
      if (h(D2)) return o(D2, T);
      if (I == w || I == y || P && !L) {
        if (M = $ || P ? {} : p(D2), !T) return $ ? l(D2, i(M, D2)) : c(D2, a(M, D2));
      } else {
        if (!S[I]) return L ? D2 : {};
        M = f(D2, I, T);
      }
    }
    O || (O = new e());
    var H = O.get(D2);
    if (H) return H;
    O.set(D2, M), v(D2) ? D2.forEach(function(e2) {
      M.add(u2(e2, t2, k, e2, D2, O));
    }) : g(D2) && D2.forEach(function(e2, r2) {
      M.set(r2, u2(e2, t2, k, r2, D2, O));
    });
    var W = N ? $ ? d : s : $ ? b : A, z = R ? void 0 : W(D2);
    return r(z || D2, function(e2, r2) {
      z && (e2 = D2[r2 = e2]), n(M, r2, u2(e2, t2, k, r2, D2, O));
    }), M;
  };
}, 805701, (u, D, t) => {
  var e = u.r(268829), r = u.r(432836);
  D.exports = function(u2) {
    return r(u2) && "[object Map]" == e(u2);
  };
}, 111106, (u, D, t) => {
  var e = u.r(268829), r = u.r(432836);
  D.exports = function(u2) {
    return r(u2) && "[object Set]" == e(u2);
  };
}, 699486, (u, D, t) => {
  var e = u.r(96921);
  D.exports = function(u2, D2) {
    var t2 = D2 ? e(u2.buffer) : u2.buffer;
    return new u2.constructor(t2, u2.byteOffset, u2.byteLength);
  };
}, 368919, (u, D, t) => {
  var e = /\w*$/;
  D.exports = function(u2) {
    var D2 = new u2.constructor(u2.source, e.exec(u2));
    return D2.lastIndex = u2.lastIndex, D2;
  };
}, 905815, (u, D, t) => {
  var e = u.r(480783), r = e ? e.prototype : void 0, n = r ? r.valueOf : void 0;
  D.exports = function(u2) {
    return n ? Object(n.call(u2)) : {};
  };
}, 468389, (u, D, t) => {
  var e = u.r(863626), r = u.r(40811);
  D.exports = function(u2, D2) {
    return e(u2, r(u2), D2);
  };
}, 838432, (u, D, t) => {
  var e = u.r(863626), r = u.r(302491);
  D.exports = function(u2, D2) {
    return e(u2, r(u2), D2);
  };
}, 410845, (u, D, t) => {
  var e = u.r(913469), r = u.r(302491), n = u.r(473140);
  D.exports = function(u2) {
    return e(u2, n, r);
  };
}, 302491, (u, D, t) => {
  var e = u.r(576723), r = u.r(461978), n = u.r(40811), a = u.r(1107);
  D.exports = Object.getOwnPropertySymbols ? function(u2) {
    for (var D2 = []; u2; ) e(D2, n(u2)), u2 = r(u2);
    return D2;
  } : a;
}, 613634, (u, D, t) => {
  var e = Object.prototype.hasOwnProperty;
  D.exports = function(u2) {
    var D2 = u2.length, t2 = new u2.constructor(D2);
    return D2 && "string" == typeof u2[0] && e.call(u2, "index") && (t2.index = u2.index, t2.input = u2.input), t2;
  };
}, 544043, (u, D, t) => {
  var e = u.r(96921), r = u.r(699486), n = u.r(368919), a = u.r(905815), i = u.r(974935);
  D.exports = function(u2, D2, t2) {
    var o = u2.constructor;
    switch (D2) {
      case "[object ArrayBuffer]":
        return e(u2);
      case "[object Boolean]":
      case "[object Date]":
        return new o(+u2);
      case "[object DataView]":
        return r(u2, t2);
      case "[object Float32Array]":
      case "[object Float64Array]":
      case "[object Int8Array]":
      case "[object Int16Array]":
      case "[object Int32Array]":
      case "[object Uint8Array]":
      case "[object Uint8ClampedArray]":
      case "[object Uint16Array]":
      case "[object Uint32Array]":
        return i(u2, t2);
      case "[object Map]":
      case "[object Set]":
        return new o();
      case "[object Number]":
      case "[object String]":
        return new o(u2);
      case "[object RegExp]":
        return n(u2);
      case "[object Symbol]":
        return a(u2);
    }
  };
}, 921679, (u, D, t) => {
  var e = u.r(259093);
  D.exports = function(u2) {
    return e(u2, 5);
  };
}, 951660, (u, D, t) => {
  var e = u.r(966762);
  D.exports = function(u2) {
    return (null == u2 ? 0 : u2.length) ? e(u2, 1) : [];
  };
}, 705964, (u, D, t) => {
  var e = u.r(805701), r = u.r(963115), n = u.r(795047), a = n && n.isMap;
  D.exports = a ? r(a) : e;
}, 810171, (u, D, t) => {
  var e = u.r(111106), r = u.r(963115), n = u.r(795047), a = n && n.isSet;
  D.exports = a ? r(a) : e;
}, 664134, (u, D, t) => {
  D.exports = () => /(?:[#*0-9]\uFE0F?\u20E3|[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23ED-\u23EF\u23F1\u23F2\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692\u2694-\u2697\u2699\u269B\u269C\u26A0\u26A7\u26AA\u26B0\u26B1\u26BD\u26BE\u26C4\u26C8\u26CF\u26D1\u26D3\u26E9\u26F0-\u26F5\u26F7\u26F8\u26FA\u2702\u2708\u2709\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B55\u3030\u303D\u3297\u3299]\uFE0F?|[\u261D\u270C\u270D](?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?|[\u270A\u270B](?:\uD83C[\uDFFB-\uDFFF])?|[\u23E9-\u23EC\u23F0\u23F3\u25FD\u2693\u26A1\u26AB\u26C5\u26CE\u26D4\u26EA\u26FD\u2705\u2728\u274C\u274E\u2753-\u2755\u2795-\u2797\u27B0\u27BF\u2B50]|\u26F9(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|\u2764\uFE0F?(?:\u200D(?:\uD83D\uDD25|\uD83E\uDE79))?|\uD83C(?:[\uDC04\uDD70\uDD71\uDD7E\uDD7F\uDE02\uDE37\uDF21\uDF24-\uDF2C\uDF36\uDF7D\uDF96\uDF97\uDF99-\uDF9B\uDF9E\uDF9F\uDFCD\uDFCE\uDFD4-\uDFDF\uDFF5\uDFF7]\uFE0F?|[\uDF85\uDFC2\uDFC7](?:\uD83C[\uDFFB-\uDFFF])?|[\uDFC3\uDFC4\uDFCA](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDFCB\uDFCC](?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDCCF\uDD8E\uDD91-\uDD9A\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF84\uDF86-\uDF93\uDFA0-\uDFC1\uDFC5\uDFC6\uDFC8\uDFC9\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF8-\uDFFF]|\uDDE6\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF]|\uDDE7\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF]|\uDDE8\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF]|\uDDE9\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF]|\uDDEA\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA]|\uDDEB\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7]|\uDDEC\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE]|\uDDED\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA]|\uDDEE\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9]|\uDDEF\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5]|\uDDF0\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF]|\uDDF1\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE]|\uDDF2\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF]|\uDDF3\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF]|\uDDF4\uD83C\uDDF2|\uDDF5\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE]|\uDDF6\uD83C\uDDE6|\uDDF7\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC]|\uDDF8\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF]|\uDDF9\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF]|\uDDFA\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF]|\uDDFB\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA]|\uDDFC\uD83C[\uDDEB\uDDF8]|\uDDFD\uD83C\uDDF0|\uDDFE\uD83C[\uDDEA\uDDF9]|\uDDFF\uD83C[\uDDE6\uDDF2\uDDFC]|\uDFF3\uFE0F?(?:\u200D(?:\u26A7\uFE0F?|\uD83C\uDF08))?|\uDFF4(?:\u200D\u2620\uFE0F?|\uDB40\uDC67\uDB40\uDC62\uDB40(?:\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDC73\uDB40\uDC63\uDB40\uDC74|\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F)?)|\uD83D(?:[\uDC3F\uDCFD\uDD49\uDD4A\uDD6F\uDD70\uDD73\uDD76-\uDD79\uDD87\uDD8A-\uDD8D\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA\uDECB\uDECD-\uDECF\uDEE0-\uDEE5\uDEE9\uDEF0\uDEF3]\uFE0F?|[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDC8F\uDC91\uDCAA\uDD7A\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC](?:\uD83C[\uDFFB-\uDFFF])?|[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD74\uDD90](?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?|[\uDC00-\uDC07\uDC09-\uDC14\uDC16-\uDC3A\uDC3C-\uDC3E\uDC40\uDC44\uDC45\uDC51-\uDC65\uDC6A\uDC79-\uDC7B\uDC7D-\uDC80\uDC84\uDC88-\uDC8E\uDC90\uDC92-\uDCA9\uDCAB-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDDA4\uDDFB-\uDE2D\uDE2F-\uDE34\uDE37-\uDE44\uDE48-\uDE4A\uDE80-\uDEA2\uDEA4-\uDEB3\uDEB7-\uDEBF\uDEC1-\uDEC5\uDED0-\uDED2\uDED5-\uDED7\uDEDD-\uDEDF\uDEEB\uDEEC\uDEF4-\uDEFC\uDFE0-\uDFEB\uDFF0]|\uDC08(?:\u200D\u2B1B)?|\uDC15(?:\u200D\uD83E\uDDBA)?|\uDC3B(?:\u200D\u2744\uFE0F?)?|\uDC41\uFE0F?(?:\u200D\uD83D\uDDE8\uFE0F?)?|\uDC68(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDC68\uDC69]\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFE])))?))?|\uDC69(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?[\uDC68\uDC69]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?|\uDC69\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?))|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFE])))?))?|\uDC6F(?:\u200D[\u2640\u2642]\uFE0F?)?|\uDD75(?:\uFE0F|\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|\uDE2E(?:\u200D\uD83D\uDCA8)?|\uDE35(?:\u200D\uD83D\uDCAB)?|\uDE36(?:\u200D\uD83C\uDF2B\uFE0F?)?)|\uD83E(?:[\uDD0C\uDD0F\uDD18-\uDD1F\uDD30-\uDD34\uDD36\uDD77\uDDB5\uDDB6\uDDBB\uDDD2\uDDD3\uDDD5\uDEC3-\uDEC5\uDEF0\uDEF2-\uDEF6](?:\uD83C[\uDFFB-\uDFFF])?|[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD4\uDDD6-\uDDDD](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDDDE\uDDDF](?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD0D\uDD0E\uDD10-\uDD17\uDD20-\uDD25\uDD27-\uDD2F\uDD3A\uDD3F-\uDD45\uDD47-\uDD76\uDD78-\uDDB4\uDDB7\uDDBA\uDDBC-\uDDCC\uDDD0\uDDE0-\uDDFF\uDE70-\uDE74\uDE78-\uDE7C\uDE80-\uDE86\uDE90-\uDEAC\uDEB0-\uDEBA\uDEC0-\uDEC2\uDED0-\uDED9\uDEE0-\uDEE7]|\uDD3C(?:\u200D[\u2640\u2642]\uFE0F?|\uD83C[\uDFFB-\uDFFF])?|\uDDD1(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFC-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFD-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFD\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFE]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF-\uDDB3\uDDBC\uDDBD]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?))?|\uDEF1(?:\uD83C(?:\uDFFB(?:\u200D\uD83E\uDEF2\uD83C[\uDFFC-\uDFFF])?|\uDFFC(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFD-\uDFFF])?|\uDFFD(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])?|\uDFFE(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFD\uDFFF])?|\uDFFF(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFE])?))?))/g;
}, 783197, (u) => {
  "use strict";
  var D = u.i(391398), t = u.i(191788);
  let e = (0, t.createContext)(false);
  u.s(["s", 0, function({ value: u2, children: t2 }) {
    return (0, D.jsx)(e.Provider, { value: u2, children: t2 });
  }, "r", 0, function() {
    return (0, t.useContext)(e);
  }]);
}, 632560, 914911, 431777, 964872, 421112, (u) => {
  "use strict";
  var D = u.i(391398), t = u.i(755147), e = u.i(358280), r = u.i(921679), n = u.i(308822), a = u.i(710776), i = u.i(418755), o = u.i(75524), F = u.i(950094), c = u.i(124896), l = u.i(572383), s = u.i(102282), d = u.i(551880), C = u.i(949125), E = u.i(195885), f = u.i(708378);
  u.i(841711);
  var p = u.i(996206), m = u.i(448906), h = u.i(338538);
  u.i(871968);
  var g = u.i(393642), B = u.i(807384), v = u.i(397068);
  let A = { isDark: void 0, effect: h.w.FROSTED }, b = "var(--chakra-shadows-md)", y = (u2, D2) => (0, f.default)({}, A, u2.config.container, D2), x = (u2, D2) => {
    let t2 = y(u2, D2), e2 = (0, p.f)(u2);
    return (0, v.L)(t2.background) ?? e2;
  };
  u.s(["d", 0, x, "h", 0, y, "N", 0, (u2, D2, t2) => {
    if (!u2) return {};
    let e2 = t2 ? "var(--chakra-radii-md)" : "var(--chakra-radii-xl)", r2 = (0, m.f)(x(D2, u2)), { isDark: n2 } = y(D2, u2);
    switch (u2.effect) {
      case h.w.COLLAPSED:
        return { backgroundColor: (0, g.f)(n2 ? (0, B.f)(r2, 30) : r2, 0.6), "@media print": { boxShadow: "none" } };
      case h.w.SOLID:
        return { boxShadow: b, "--neutral-border-color": n2 ? "var(--chakra-colors-gray-600)" : "var(--chakra-colors-gray-200)", "--box-border-radius": e2, backgroundColor: r2, "@media print": { boxShadow: "none" } };
      case h.w.FADED:
        return { boxShadow: b, "--neutral-border-color": n2 ? "var(--chakra-colors-gray-whiteAlpha-300)" : "var(--chakra-colors-whiteAlpha-500)", "--box-border-radius": e2, backgroundColor: (0, g.f)(r2, 0.75), "@media print": { boxShadow: "none" } };
      case h.w.FROSTED:
        return { backdropFilter: "blur(20px) saturate(170%)", boxShadow: b, "--neutral-border-color": n2 ? "var(--chakra-colors-gray-whiteAlpha-300)" : "var(--chakra-colors-whiteAlpha-500)", "--box-border-radius": e2, backgroundColor: (0, g.f)(r2, 0.75), "@media print": { boxShadow: "none", backgroundColor: (0, g.f)(r2, 0.95) } };
      case h.w.CLEAR:
        return { boxShadow: void 0 };
    }
    return {};
  }], 914911);
  var w = u.i(576826);
  let S = "data-gamma-source-styling", k = /(^|-)(size|padding|gap|width|height|radius|margin|block-spacing|scale)(-|$)/, j = (u2, D2) => [u2.config?.customCss, D2].filter((u3) => u3 && (0, E.b)(u3)).join("\n") || null, L = (u2, D2, t2) => {
    if (!u2?.id) return null;
    let e2 = x(u2, D2.attrs.container), r2 = Object.entries((0, l.h)(u2, e2, true)).filter(([u3, D3]) => u3.startsWith("--") && !k.test(u3) && void 0 !== D3 && "" !== D3 && !String(D3).includes(";")).map(([u3, D3]) => `${u3}: ${D3}`).join("; "), n2 = D2.attrs.container?.background ? null : e2?.type === "solid" ? { type: h.v.COLOR, color: { hex: e2.color } } : e2?.type === "linear-gradient" ? { type: h.v.GRADIENT, gradient: e2 } : null, a2 = [u2.headingFont, u2.bodyFont, ...Object.values(u2.config?.roleStyles ?? {}).map((u3) => u3?.font)];
    return { themeId: u2.id, style: [r2, D2.attrs.style].filter(Boolean).join("; "), fonts: (u2.fonts ?? []).filter((u3) => a2.includes(u3.id)), css: t2, cardFill: n2 };
  }, O = (u2) => {
    let D2;
    return Array.from(u2.querySelectorAll(`[${S}]`)).flatMap((u3) => {
      try {
        let t2 = JSON.parse(u3.getAttribute(S) || "");
        return t2?.themeId && t2.style && "string" == typeof t2.style ? [{ ...t2, css: D2 ??= t2.css ?? null }] : [];
      } catch {
        return [];
      }
    });
  }, M = (u2, D2) => (D2.forEach(({ pos: D3, styling: t2 }) => {
    let e2, r2 = u2.doc.nodeAt(D3);
    if (!r2 || "card" !== r2.type.name) return;
    let n2 = r2.attrs.container?.background ? r2.attrs.container : t2.cardFill ? { ...r2.attrs.container, background: t2.cardFill } : r2.attrs.container;
    u2.setNodeMarkup(D3, void 0, { ...r2.attrs, container: n2, style: (e2 = r2.attrs.style, [t2.style, e2].filter(Boolean).join("; ")), css: R(t2.css, r2.attrs.css) });
  }), u2), T = (u2, D2) => !!D2 && "string" == typeof u2.attrs.style && u2.attrs.style.startsWith(D2.style), $ = (u2, D2) => u2.slice(D2.length).replace(/^[;\n]\s*/, "") || null, N = (u2, D2) => (D2.forEach(({ pos: D3, styling: t2 }) => {
    let e2 = u2.doc.nodeAt(D3);
    if (!e2 || !T(e2, t2)) return;
    let { container: r2, css: n2, style: a2 } = e2.attrs, { background: i2, ...o2 } = r2 ?? {};
    u2.setNodeMarkup(D3, void 0, { ...e2.attrs, container: t2.cardFill && (0, C.default)(i2, t2.cardFill) ? o2 : r2, style: $(a2, t2.style), css: t2.css && "string" == typeof n2 && n2.startsWith(t2.css) ? $(n2, t2.css) : n2 });
  }), u2), R = (u2, D2) => {
    let t2 = "string" == typeof D2 && D2 ? D2 : null, e2 = [u2, t2].filter(Boolean).join("\n") || null;
    return !e2 || (0, E.b)(e2) || !t2 ? e2 : t2;
  }, I = (u2, D2, t2 = []) => {
    if (!D2.length || !(0, w.T)(u2.state.doc)) return false;
    let e2 = (0, i.R)().getState(), r2 = (0, d.UK)(e2);
    if (!r2?.id) return true;
    let n2 = j(r2, (0, d.Fk)(e2)?.css);
    return D2.some((u3, D3) => {
      let e3 = L(r2, t2[D3] ?? { attrs: {} }, n2);
      return u3.themeId !== r2.id || u3.css !== e3?.css || !u3.style.startsWith(e3?.style ?? "");
    });
  };
  u.s(["C", 0, M, "e", 0, I, "y", 0, (u2, D2) => {
    let t2 = [];
    u2.mapping.maps.forEach((D3, e3) => {
      D3.forEach((D4, r2, n2, a2) => {
        let i2 = u2.mapping.slice(e3 + 1);
        t2.push({ from: i2.map(n2, -1), to: i2.map(a2, 1) });
      });
    });
    let e2 = [];
    return u2.doc.descendants((u3, r2) => "card" !== u3.type.name || (t2.some((D3) => r2 >= D3.from && r2 + u3.nodeSize <= D3.to) && e2.length < D2 && e2.push(r2), false)), e2;
  }, "N", 0, T, "_", 0, O, "Y", 0, N, "A", 0, (u2, D2) => {
    if (!D2.length) return;
    let t2 = (0, i.R)().getState(), e2 = (0, d.UK)(t2);
    if (!e2) return;
    let r2 = j(e2, (0, d.Fk)(t2)?.css);
    Array.from(u2.querySelectorAll(".gamma-card")).filter((u3) => !u3.parentElement?.closest(".gamma-card")).forEach((u3, t3) => {
      let n2 = D2[t3];
      if (!n2) return;
      let a2 = L(e2, n2, r2);
      a2 && u3.setAttribute(S, JSON.stringify(t3 ? { ...a2, css: void 0 } : a2));
    });
  }], 431777);
  let P = (0, c.$)(() => ({ offer: null })), H = () => {
    P.getState().offer && P.setState({ offer: null });
  }, W = (u2) => u2?.includes("data-gamma-source-styling") ? O(new DOMParser().parseFromString(u2, "text/html")) : [], z = (u2, D2, t2) => {
    let e2 = [];
    (U(u2, D2, (u3) => {
      e2[D2.indexOf(u3.attrs.id)] = u3;
    }), D2.length && D2.length === t2.length && I(u2, t2, e2)) ? P.setState({ offer: { cardIds: D2, stylings: t2, applied: [], choice: "destination" } }) : H();
  }, U = (u2, D2, t2) => {
    u2.state.doc.descendants((u3, e2) => "card" !== u3.type.name || (D2.includes(u3.attrs.id) && t2(u3, e2), false));
  }, G = /^--[a-z]+-font$/;
  u.s(["_", 0, (u2, D2) => {
    let { offer: t2 } = P.getState();
    if (!t2 || u2.isDestroyed) return;
    let { tr: e2 } = u2.state, r2 = [...t2.applied];
    U(u2, t2.cardIds, (u3, n2) => {
      let a2 = t2.cardIds.indexOf(u3.attrs.id), o2 = r2[a2], F2 = T(u3, o2);
      if ("destination" === D2 && o2 && F2) N(e2, [{ pos: n2, styling: o2 }]);
      else if ("source" === D2 && !F2) {
        var c2;
        let u4, D3, o3 = t2.stylings[a2];
        r2[a2] = { ...o3, style: [(c2 = o3.style, D3 = (u4 = (0, d.UK)((0, i.R)().getState())) ? (0, l.h)(u4) : {}, c2.split(";").map((u5) => {
          let [t3, ...e3] = u5.split(":"), r3 = t3.trim(), n3 = e3.join(":").trim();
          if (!G.test(r3) || n3.startsWith("var(")) return u5;
          let a3 = D3[r3] ?? D3["--heading-font"];
          return `${t3}:${[n3, a3, "sans-serif"].filter(Boolean).join(", ")}`;
        }).join(";")), o3.fonts?.length && `${s.m}: ${o3.fonts.map((u5) => u5.id).join(", ")}`].filter(Boolean).join("; ") }, M(e2, [{ pos: n2, styling: r2[a2] }]);
      }
    }), e2.docChanged && u2.view.dispatch(e2), P.setState({ offer: { ...t2, applied: r2, choice: D2 } });
  }, "F", 0, H, "P", 0, z, "g", 0, W, "r", 0, P], 964872);
  var _ = u.i(353865), K = u.i(509510);
  let J = (u2) => {
    if (u2.isLeaf) return u2;
    let D2 = [];
    u2.forEach((u3) => D2.push(J(u3)));
    let t2 = n.y.from(D2), e2 = u2.type.contentMatch.matchFragment(t2)?.fillBefore(n.y.empty, true);
    return u2.copy(e2 ? t2.append(e2) : t2);
  }, V = (u2) => u2.filter((u3) => (0, _.U)(u3)).map((u3) => (0, r.default)(J(u3).toJSON())), Y = (u2) => V(u2.content.content || []), q = async (u2) => {
    try {
      let D2 = await navigator.clipboard.read(), t2 = null;
      for (let u3 of D2) if (u3.types.includes("text/html")) {
        let D3 = await u3.getType("text/html");
        t2 = await D3.text();
        break;
      }
      if (!t2) return { cards: [], sourceStylings: [] };
      let { slice: e2 } = (0, F.b)(t2, u2.schema);
      u2.view.someProp("handleDOMEvents", (D3) => {
        D3.paste?.(u2.view, new ClipboardEvent("paste"));
      });
      let r2 = e2;
      return u2.view.someProp("transformPasted", (D3) => {
        r2 = D3(r2, u2.view, false);
      }), { cards: Y(r2), sourceStylings: W(t2) };
    } catch {
      return { cards: [], sourceStylings: [] };
    }
  }, Z = (u2, D2) => {
    let e2 = t.R.getState(u2.state).undoManager, r2 = e2.undoStack[e2.undoStack.length - 1];
    r2 && r2.meta.set("filmstripState", D2);
  };
  u.s(["S", 0, Z, "w", 0, V, "y", 0, Y, "j", 0, (u2) => {
    let D2 = (0, o.w)(u2, (0, a.D)((0, i.R)().getState()));
    return D2 ? D2.pos + D2.node.nodeSize : u2.state.doc.content.size - 1;
  }, "b", 0, ({ editor: u2, cardContent: t2, insertPos: r2, dispatch: n2, toast: o2, sourceStylings: F2 = [] }) => {
    let c2 = (0, i.R)().getState(), l2 = u2.state.doc.resolve(r2).nodeBefore?.attrs.id ?? null, s2 = (0, a.p)(c2);
    u2.chain().insertContentAt(r2, t2, { updateSelection: false }).command(({ tr: u3 }) => {
      u3.setMeta("annotationEvent", { type: "filmstrip-paste", insertPos: r2 });
      let D2 = (0, K.V)(u3.doc.resolve(r2));
      return D2 && (u3 = u3.setSelection(D2)), true;
    }).scrollIntoView().run(), Z(u2, s2), z(u2, t2.map((u3) => u3.attrs?.id), F2), n2((0, a.r)({ beforeCardId: l2, cardCount: t2.length })), o2({ title: "slide" === (0, d.CM)(c2) ? (0, D.jsx)(e.O, { id: "LYRiLr", values: { 0: t2.length, 1: t2.length } }) : (0, D.jsx)(e.O, { id: "pUGLto", values: { 0: t2.length, 1: t2.length } }), status: "success", duration: 3e3, position: "top" });
  }, "k", 0, q], 632560);
  let X = (u2) => (u2.ctrlKey || u2.metaKey) && "z" === u2.key.toLowerCase();
  u.s(["u", 0, X, "d", 0, (u2) => {
    X(u2) && u2.preventDefault();
  }], 421112);
}, 422583, (u) => {
  "use strict";
  var D = u.i(391398), t = u.i(191788);
  let e = t.default.createContext({ inPreviewContext: false }), r = { inPreviewContext: true };
  u.s(["B", 0, ({ children: u2 }) => (0, D.jsx)(e.Provider, { value: r, children: u2 }), "a", 0, () => (0, t.useContext)(e)]);
}, 218945, (u) => {
  "use strict";
  var D = u.i(191788), t = u.i(283591);
  let e = (0, D.createContext)({ isEmbedded: false, hasFilmstrip: false, hasToolbarActions: true, hasCommentModeToggle: false, hasImagineImageEditing: true, hasCopyCardsToDeck: true, hasImageModelPicker: true, paneWidth: null, hasFormattingBar: false, forceLightChrome: false, documentActionsPlacement: "toolbar", condensedDocumentActions: false }), r = () => (0, D.useContext)(e);
  u.s(["B", 0, e, "C", 0, () => {
    let u2 = (0, t.N)(), { forceLightChrome: D2 } = r();
    return u2 && !D2;
  }, "h", 0, () => r().paneWidth, "L", 0, r]);
}, 367369, 557972, 907066, (u) => {
  "use strict";
  var D = u.i(85901), t = u.i(157888), e = u.i(650292), r = u.i(85547);
  u.s(["L", 0, 8, "C", 0, 3.5, "j", 0, 2.75, "k", 0, 1.5, "f", 0, 1.5, "P", 0, 2, "F", 0, 0.5, "S", 0, 2, "K", 0, 1, "p", 0, 2.25], 557972);
  let n = { sm: 0.5, md: 0.75, lg: 1 }, a = (u2) => n[u2 ?? "lg"], i = ({ isMobileDevice: u2, numericFontSize: D2, preserveDesktopPadding: t2, cardPaddingSize: e2 }) => (u2 && !t2 ? 1.5 : 3.5) * a(e2) / D2, o = (u2) => "sm" === u2 ? 0.875 : "lg" === u2 ? 1.25 : 1, F = (u2 = 0) => u2 * r.K, c = (0, t.default)((u2, D2) => u2 && !D2 ? { "--top-accent-height-sm": "4.125em", "--top-accent-height-md": "8em", "--top-accent-height-lg": "12.375em", "--top-accent-height": "var(--top-accent-height-md)", "--behind-accent-height": "12em" } : { "--top-accent-height-sm": "6.25em", "--top-accent-height-md": "12.5em", "--top-accent-height-lg": "18.75em", "--top-accent-height": "var(--top-accent-height-md)", "--behind-accent-height": "24em" }), l = (0, t.default)(({ isPresentMode: u2, isNested: D2, isFullBleed: t2, displayFullBleed: e2, isThumbnail: r2, isMobileDevice: n2, attrs: a2 }) => {
    let i2 = "none" !== a2.background.type && !D2, o2 = r2 ? "em" : u2 ? "rem" : "em", F2 = e2 || D2 ? "0px" : n2 ? `0.5${o2}` : `2${o2}`, c2 = `calc(var(--card-outer-padding-x) + ${t2 || D2 ? "0px" : "var(--doc-padding-left, 0px)"} + ${u2 ? "var(--present-padding-left, 0px)" : "0px"})`, l2 = `calc(var(--card-outer-padding-x) + ${t2 || D2 ? "0px" : "var(--doc-padding-right, 0px)"} + ${u2 ? "var(--present-padding-right, 0px)" : "0px"})`;
    return { outerPaddingX: F2, outerPaddingY: e2 || D2 ? "0px" : n2 ? `0.5${o2}` : !i2 || u2 || r2 ? `2${o2}` : `8${o2}`, outerPaddingLeft: c2, outerPaddingRight: l2 };
  });
  u.s(["r", 0, c, "b", 0, a, "g", 0, i, "F", 0, F, "t", 0, o, "K", 0, l], 907066);
  let s = ({ theme: u2, fontSize: t2, isMobileDevice: e2, contentWidth: r2, nestedDepth: n2 = 0, preserveDesktopPadding: a2 }) => {
    let c2 = o(t2 || "md"), l2 = "lg" === r2 ? D.WIDE_CONTENT_WIDTH_CHARS : "sm" === r2 ? D.NARROW_CONTENT_WIDTH_CHARS : D.NORMAL_CONTENT_WIDTH_CHARS, s2 = u2.config.fontSize ?? 1, d2 = s2 * c2, C2 = l2 * (D.CHAR_WIDTH / s2) / c2, E2 = F(n2);
    return { baseFontSize: d2, contentWidthEms: C2, themeFontSize: s2, cardWidthEms: C2 + 2 * i({ isMobileDevice: e2, numericFontSize: c2, preserveDesktopPadding: a2 }) + 2 * E2 };
  }, d = (0, t.default)(({ isPresentMode: u2, isNested: D2, nestedDepth: t2, isFullBleed: r2, isThumbnail: n2, theme: a2, cardDimensions: i2, defaultContentWidth: o2, contentWidth: F2, showPresentBackdrop: c2, isMobileDevice: l2, docZoomLevel: d2, fontSize: C2, cardFontScale: g = 1, preserveFixedSizeOnMobile: B }) => {
    let { baseFontSize: v, contentWidthEms: A, cardWidthEms: b } = s({ theme: a2, fontSize: C2, isMobileDevice: l2, contentWidth: F2 ?? o2, nestedDepth: t2, preserveDesktopPadding: B });
    return { ...(u2 || n2 ? i2.aspectRatio && !e.L ? h : m : l2 ? B && i2.aspectRatio ? f : p : E)({ baseFontSize: v, contentWidthEms: A, cardWidthEms: b, cardAspectRatio: i2.aspectRatio, showPresentBackdrop: c2, isNested: D2, isFullBleed: r2, isThumbnail: n2, docZoomLevel: d2, nestedDepth: t2, cardFontScale: g }) };
  }), C = (u2) => `calc(var(--card-width) - 2 * var(--card-inner-padding-x) - ${2 * u2}em / var(--card-font-scale, 1))`, E = ({ cardWidthEms: u2, cardAspectRatio: D2, isNested: t2, baseFontSize: e2, docZoomLevel: r2, cardFontScale: n2, nestedDepth: a2 }) => ({ "--font-size": `calc(${e2} * var(--card-font-scale, 1) * var(--editor-font-size, 1rem) * ${r2} * var(--viewport-scale-factor, 1.125))`, "--card-font-scale": `${n2 || 1}`, "--card-width": `calc(${u2}em / var(--card-font-scale, 1))`, "--card-min-height": D2 && !t2 ? `calc(min(var(--card-width), var(--editor-width)) / ${D2})` : "0px", "--max-content-width": C(F(a2)), "--card-max-width": "var(--editor-width)", "--media-scale": "min(1, var(--card-font-scale, 1))" }), f = ({ cardWidthEms: u2, isNested: D2, cardAspectRatio: t2, cardFontScale: e2, nestedDepth: r2 }) => {
    let n2 = F(r2), a2 = e2 || 1, i2 = "calc(var(--editor-width) - 2 * var(--card-outer-padding-x))";
    return { "--font-size": `calc(${i2} / ${u2 / a2})`, "--card-font-scale": `${a2}`, "--card-width": `calc(${u2}em / var(--card-font-scale, 1))`, "--card-min-height": t2 && !D2 ? `calc(min(var(--card-width), var(--editor-width)) / ${t2})` : "0px", "--max-content-width": C(n2), "--card-max-width": i2, "--media-scale": "min(1, var(--card-font-scale, 1))" };
  }, p = ({ cardWidthEms: u2, baseFontSize: D2, isNested: t2, cardAspectRatio: e2 }) => ({ "--font-size": `${D2}rem`, "--card-width": `${u2}em`, "--card-min-height": e2 && !t2 ? `calc(min(var(--card-width), var(--editor-width)) / ${e2})` : "0px", "--card-max-width": "var(--editor-width)", "--media-scale": "1" }), m = ({ cardWidthEms: u2, contentWidthEms: D2, showPresentBackdrop: t2, isFullBleed: r2, baseFontSize: n2, isNested: a2, isThumbnail: i2 }) => {
    let o2 = e.o || e.m ? `calc(var(--zoom-level, 1) * ${n2}rem * var(--viewport-scale-factor, 1.125))` : `calc(var(--zoom-level) * clamp(${i2 ? "0rem" : "1rem"}, var(--card-max-width) / ${u2}, 3vh))`, F2 = !t2 || r2;
    return { "--font-size": o2, "--card-width": F2 ? "var(--editor-width)" : `${u2}em`, "--card-max-width": "calc(var(--editor-width) - 2 * var(--card-outer-padding-x))", "--card-min-height": i2 && !a2 ? "var(--thumbnail-min-height, 0px)" : F2 && !a2 ? "100vh" : "0vh", "--max-content-width": `calc(${1.2 * D2}em / var(--zoom-level, 1))`, "--media-scale": "1" };
  }, h = ({ cardAspectRatio: u2, cardWidthEms: D2, isNested: t2, cardFontScale: r2 }) => {
    let n2 = e.o || e.m ? `min(calc(var(--card-max-width) / ${u2}), calc(100vh - 2 * var(--card-outer-padding-y)))` : "calc(100vh - 2 * var(--card-outer-padding-y))", a2 = `min(var(--card-max-width), calc(var(--card-max-height) * ${u2}))`, i2 = t2 ? "0px" : `calc(${a2} / ${u2})`, o2 = `calc(var(--zoom-level) * var(--card-font-scale, 1) * ${a2} / ${D2})`;
    return { "--card-width": a2, "--card-font-scale": `${r2 || 1}`, "--font-size": o2, "--card-max-width": "calc(var(--editor-width) - 2 * var(--card-outer-padding-x))", "--card-max-height": n2, "--card-min-height": i2, "--media-scale": "min(1, var(--card-font-scale, 1))" };
  };
  u.s(["Q", 0, d, "t", 0, s], 367369);
}, 950094, 572943, (u) => {
  "use strict";
  var D = u.i(308822), t = u.i(120203);
  u.i(795399);
  var e = u.i(270468), r = u.i(5916), n = u.i(291839), a = u.i(770054), i = u.i(858895), o = u.i(160396), F = u.i(586725), c = u.i(873852), l = u.i(127969);
  let s = (u2) => {
    let D2, t2 = u2, e2 = 0, r2 = "false";
    u2.innerHTML.startsWith("[ ]") ? (D2 = l.S.Todo, r2 = "false", u2.innerHTML.startsWith("[ ]  ") ? u2.innerHTML = u2.innerHTML.slice(4) : u2.innerHTML = u2.innerHTML.slice(3)) : u2.innerHTML.startsWith("[x]") && (D2 = l.S.Todo, r2 = "true", u2.innerHTML.startsWith("[x]  ") ? u2.innerHTML = u2.innerHTML.slice(4) : u2.innerHTML = u2.innerHTML.slice(3)), "checkbox" === u2.getAttribute("role") && (D2 = l.S.Todo, r2 = u2.getAttribute("aria-checked") || "false"), ("todo" === u2.getAttribute("variant") || u2.getAttribute("checked")) && (D2 = l.S.Todo, r2 = u2.getAttribute("checked") || "false"), (0, n.f)(u2);
    let a2 = u2.parentElement, i2 = a2?.tagName === "OL" && Array.from(a2.children).find((u3) => "LI" === u3.tagName) === u2, o2 = (0, c.f)(i2 && a2.hasAttribute("start") ? a2.getAttribute("start") : u2.getAttribute("start"));
    for (null != o2 ? u2.setAttribute("start", String(o2)) : u2.removeAttribute("start"); t2 = u2.parentElement?.closest("li, ul, ol"); ) {
      if (t2.matches("ul, ol")) {
        e2++;
        let u3 = t2.className.match(/lst-kix_\w+-(\d+)/);
        u3 && (e2 = parseInt(u3[1]) + 1);
        let r3 = t2.getAttribute("indent");
        r3 && (e2 = parseInt(r3, 10) + 1), D2 || "OL" != t2.tagName ? D2 || "UL" != t2.tagName || (D2 = l.S.Bullet) : D2 = l.S.Numbered;
      }
      t2.after(u2);
    }
    u2.setAttribute("indent", Math.max(e2 - 1, 0).toString()), u2.setAttribute("variant", D2 || l.S.Bullet), D2 == l.S.Todo && u2.setAttribute("checked", r2), 1 === u2.children.length && u2.firstElementChild?.tagName === "P" && (u2.innerHTML = u2.firstElementChild.innerHTML), u2.querySelectorAll('span[class^="ListLabel_"]').forEach((u3) => {
      u3.remove();
    });
  }, d = (u2) => {
    try {
      let D2 = new DOMParser().parseFromString(u2, "text/html"), t2 = f(D2);
      return C(D2), (0, r.f)(D2, "img").forEach(m), (0, r.f)(D2, "script, style").forEach((u3) => u3.remove()), (0, F.f)(D2), (0, F.V)(D2), u2?.includes("data-pm-slice") || u2?.includes("data-gamma-copy") || (0, r.f)(D2, "p").forEach(p), t2(), D2.body.innerHTML;
    } catch (D2) {
      return console.error("Error transforming pasted HTML", D2), u2;
    }
  }, C = (u2) => {
    (0, r.f)(u2, a.f).forEach(n.f), (0, r.f)(u2, "li", true).forEach(s), (0, r.f)(u2, "img").forEach(e.f);
  }, E = "div[data-gml-html-block]", f = (u2) => {
    let D2 = "data-gamma-paste-payload", t2 = /* @__PURE__ */ new Map();
    return (0, r.f)(u2, E).filter((u3) => !u3.parentElement?.closest(E)).forEach((u3, e2) => {
      let r2 = String(e2);
      t2.set(r2, { html: u3.innerHTML, originalAttribute: u3.getAttribute(D2) }), u3.setAttribute(D2, r2), u3.textContent = "htmlBlock";
    }), () => {
      (0, r.f)(u2, `${E}[${D2}]`).forEach((u3) => {
        let e2 = t2.get(u3.getAttribute(D2));
        e2 && (u3.innerHTML = e2.html, null === e2.originalAttribute ? u3.removeAttribute(D2) : u3.setAttribute(D2, e2.originalAttribute));
      });
    };
  }, p = (u2) => {
    (0, i.J)(u2) && u2.parentElement?.childElementCount !== 1 && u2.remove();
  }, m = (u2) => {
    if (u2.src) if (u2.src.startsWith("data:")) {
      let D2 = (0, o.o)(u2.src);
      if (!D2) return;
      u2.src = URL.createObjectURL(D2);
    } else u2.src.startsWith("blob:") || u2.src.startsWith("http") || u2.remove();
  };
  u.s(["f", 0, d], 572943);
  let h = (u2, e2, r2, n2) => {
    let a2 = d(u2), i2 = new DOMParser().parseFromString(a2, "text/html"), o2 = D.p.fromSchema(e2).parseSlice(i2, n2), F2 = (0, t.f)(o2, e2, r2);
    return { content: F2.content, dom: i2.body, slice: F2 };
  };
  u.s(["b", 0, h, "Y", 0, (u2, D2) => {
    let t2 = u2.clipboardData?.getData("text/html");
    if (!t2) return null;
    let { slice: e2 } = h(t2, D2.schema);
    D2.view.someProp("handleDOMEvents", (t3) => {
      t3.paste?.(D2.view, u2);
    });
    let r2 = e2;
    return D2.view.someProp("transformPasted", (u3) => {
      r2 = u3(r2, D2.view, false);
    }), r2;
  }], 950094);
}, 120203, 221809, 53574, 270468, 291839, 770054, 858895, 586725, 873852, (u) => {
  "use strict";
  var D = u.i(308822);
  u.i(791060);
  var t = u.i(57606);
  u.i(795399);
  var e = u.i(844549);
  let r = (0, u.i(664134).default)();
  u.s(["f", 0, r], 221809);
  let n = (u2, D2) => {
    let n2 = [], a2 = u2.matchAll(r), i2 = 0;
    for (let r2 of a2) {
      let a3 = r2.index;
      if (void 0 === a3) continue;
      let o3 = a3 + r2[0].length, F2 = r2[0];
      if ((0, e.f)(F2)) continue;
      let c2 = (0, t.R)(F2);
      if (!c2) continue;
      let l2 = (0, t.J)(c2), s2 = u2.slice(i2, a3);
      s2.length > 0 && n2.push({ type: "text", text: s2, marks: D2 });
      let d2 = { type: "emoji", attrs: { native: F2, id: l2?.id }, marks: D2 };
      i2 = o3, n2.push(d2), console.debug("[migratePlugin] Replacing bad emoji", { start: a3, end: o3, native: F2, newNode: d2, textBefore: s2, match: r2 });
    }
    let o2 = u2.slice(i2);
    return 0 === i2 ? { replaced: false, nodes: n2 } : (o2 && n2.push({ type: "text", text: o2, marks: D2 }), { replaced: true, nodes: n2 });
  };
  u.s(["f", 0, n], 53574);
  let a = (u2, D2, t2) => {
    if ("text" === u2.type) {
      if (!u2.text) return;
      let { replaced: e2, nodes: r2 } = n(u2.text, u2.marks);
      e2 && D2.splice(t2, 1, ...r2);
      return;
    }
    if (u2.content && u2.content.length > 0) for (let D3 = 0; D3 < u2.content.length; D3++) a(u2.content[D3], u2.content, D3);
  };
  var i = u.i(413829), o = u.i(951660);
  let F = (u2) => u2.content?.every((u3) => "card" === u3.type) ? (0, o.default)(u2.content.map(F)) : [u2];
  u.s(["f", 0, (u2, e2, r2) => {
    let n2 = u2.toJSON()?.content;
    if (!n2 || 0 === n2.length) return u2;
    var c2, l2, s2, d2 = n2;
    if ((0, t.e)() && d2 && 0 !== d2.length) for (let u3 = 0; u3 < d2.length; u3++) a(d2[u3], d2, u3);
    if (1 === n2.length && ("document" === n2[0].type || "card" === n2[0].type) || n2.every((u3) => e2.nodes[u3.type].isInline)) return D.k.fromJSON(e2, { ...u2, content: n2 });
    try {
      let t2, a2;
      return c2 = n2, l2 = e2, t2 = [], c2.forEach((u3) => {
        if (u3.type) if (l2.nodes[u3.type]?.isBlock) t2.push(u3);
        else {
          let D2 = t2[t2.length - 1];
          if (!D2 || !D2.content || !l2.nodes[D2.type].isTextblock || "text" === u3.type && u3.text?.trim() === "") return;
          D2.content.push(u3);
        }
      }), a2 = [...s2 = n2 = t2], s2.forEach((u3, D2) => {
        if (D2 < 1) return;
        let t3 = s2[D2 - 1];
        if (t3.type !== u3.type || !t3.content) return;
        let e3 = u3.content?.[0];
        e3 && "footnote" === e3.type && (t3.content = t3.content.concat(u3.content), a2[D2] = null);
      }), n2 = a2.filter((u3) => null !== u3), r2 && (n2 = ((u3, D2) => {
        let t3 = { type: "document", content: [] }, e3 = (u4, D3) => {
          let e4 = t3;
          for (let u5 = 0; u5 < D3; u5++) {
            e4.content ||= [];
            let u6 = e4.content[e4.content.length - 1];
            u6 && "card" === u6.type || (u6 = { type: "card", content: [] }, e4.content.push(u6)), e4 = u6;
          }
          e4.content?.push(u4);
        }, r3 = 1, n3 = null;
        for (let t4 = 0; t4 < u3.length; t4++) {
          let a4 = u3[t4];
          if (D2.splitOnHeadings && "heading" === a4.type && a4.content?.length) {
            let { level: u4 } = a4.attrs || {};
            if (null == n3 ? n3 = u4 : u4 > n3 ? (r3 += 1, n3 = u4) : u4 < n3 && (r3 = u4, n3 = u4), r3 > 1 && !D2.nested) {
              n3 = 1, e3(a4, r3 = 1);
              continue;
            }
            e3({ type: "card", content: [] }, (r3 = (0, i.default)(r3, 1, 3)) - 1);
          } else if (D2.splitOnDividers && "divider" === a4.type) {
            e3({ type: "card", content: [] }, r3 - 1);
            continue;
          }
          e3(a4, r3);
        }
        let a3 = (0, o.default)(F(t3));
        return console.debug("splitCards", t3, a3), a3;
      })(n2, r2)), D.k.fromJSON(e2, { ...u2, content: n2 });
    } catch (D2) {
      return console.error("Error transforming slice", D2), u2;
    }
  }], 120203);
  var c = u.i(583833);
  u.s(["f", () => c.Lt], 270468), u.s(["f", () => c.zt], 291839), u.s(["f", () => c.It], 770054);
  let l = (u2, t2, e2) => {
    let r2 = (e2 ??= D.h.fromSchema(t2)).serializeFragment(u2), n2 = document.createElement("div");
    n2.appendChild(r2), (0, c.f)(n2);
    let a2 = document.createDocumentFragment();
    for (; n2.firstChild; ) a2.appendChild(n2.firstChild);
    return a2;
  }, s = ["img"], d = (u2) => !u2.hasChildNodes() || !(u2.textContent?.trim() != "" || s.includes(u2.nodeName)) && [...u2.childNodes].every((u3) => d(u3)), C = "data-gamma-copy";
  u.s(["x", 0, C, "J", 0, d, "Z", 0, l, "H", 0, (u2, D2, t2, e2, r2 = false) => {
    let n2 = l(u2, D2, t2);
    e2?.(n2);
    let a2 = document.createElement("div");
    return a2.setAttribute(C, ""), r2 && a2.setAttribute("data-pm-slice", "0 0 []"), a2.appendChild(n2), a2.outerHTML;
  }, "R", 0, (u2, D2, t2) => {
    let e2 = l(u2, D2, t2), r2 = document.createElement("div");
    return r2.appendChild(e2), r2.innerHTML;
  }], 858895), u.i(772435);
  var E = u.i(5916);
  let f = (u2) => {
    if ("always" == u2.style.pageBreakBefore) {
      let D2 = document.createElement("hr");
      D2.style.pageBreakBefore = "always", D2.classList.add("divider"), u2.before(D2);
    }
  }, p = (u2) => {
    u2.textContent?.trim() === "\u2022" && u2.remove();
  }, m = (u2) => {
    (u2.previousElementSibling?.tagName == "P" || u2.classList.contains("Apple-interchange-newline")) && u2.remove();
  }, h = (u2) => {
    let D2 = document.createElement("h1");
    D2.className = "title", D2.innerHTML = u2.innerHTML, u2.replaceWith(D2);
  }, g = /^https:\/\/docs\.google\.com\/document\/d\/[^/]+\/edit#heading=(h\.[^/]+)/, B = (u2) => {
    let D2 = u2.getAttribute("href");
    if (D2 && (D2.startsWith("#h.") || g.test(D2))) {
      let D3 = u2.closest("p");
      D3 && D3.textContent == u2.textContent ? D3.remove() : u2.removeAttribute("href");
    }
  }, v = (u2) => {
    if (u2.getAttribute("id")?.startsWith("cmnt_ref")) {
      let D2 = u2.closest("sup");
      D2?.remove();
    } else if (u2.getAttribute("id")?.startsWith("cmnt")) {
      let D2 = u2.closest("div");
      D2?.remove();
    }
  }, A = (u2) => {
    u2.innerHTML = u2.innerHTML.replace(/(&nbsp;){2,}/g, "").replace(/&nbsp;/g, " ");
  }, b = /ftnt_ref(\d+)/;
  u.s(["V", 0, (u2) => {
    (0, E.f)(u2, "p.title").forEach(h), (0, E.f)(u2, "br").forEach(m), (0, E.f)(u2, "a[href]").forEach(B), (0, E.f)(u2, "a[href][id]").forEach(v), (0, E.f)(u2, "span").forEach(A), (0, E.f)(u2, "a[href][id]").forEach((D2) => ((u3, D3) => {
      let t2 = u3.getAttribute("id");
      if (t2 && t2.startsWith("ftnt_ref")) {
        let e2 = parseInt(t2.match(b)?.[1] || ""), r2 = u3.closest("sup"), n2 = D3.querySelector(`#ftnt${e2}`), a2 = n2?.closest("div");
        if (!e2 || !r2 || !a2) return;
        n2?.remove();
        let i2 = document.createElement("div");
        i2.className = "imported-footnote", i2.appendChild(a2), r2.replaceWith(i2);
      }
    })(D2, u2));
  }, "f", 0, (u2) => {
    (0, E.f)(u2, "h1").forEach(f), (0, E.f)(u2, "li > span").forEach(p);
  }], 586725), u.s(["f", () => c.J], 873852);
}, 102282, (u) => {
  "use strict";
  var D = u.i(158417);
  u.i(795399);
  var t = u.i(392240), e = u.i(69146), r = u.i(994768), n = u.i(175863), a = u.i(524617);
  let i = new n.p("textStyleFonts"), o = (u2, D2) => {
    if (!u2) return;
    let t2 = String(u2).trim();
    t2 && D2(t2);
  }, F = (u2, D2) => {
    for (let t2 of u2) "textStyle" === t2.type.name && o(t2.attrs.fontId, D2);
  }, c = "--source-font-ids", l = ["fontFamily", "--heading-font", "--body-font", c], s = (u2, n2, a2) => {
    if ("string" != typeof n2 || !n2) return;
    let i2 = u2 in r.f ? r.f[u2] : null, F2 = (0, D.PM)(n2, i2?.reservedCssProps, i2?.extraAllowedCssProps);
    if (F2) for (let u3 of l) for (let D2 of F2[u3]?.split(",") ?? []) {
      let u4 = D2.trim().replace(/^['"]|['"]$/g, "");
      (0, t.f)(u4) && (0, e.f)(u4) && o(u4, a2);
    }
  }, d = (u2, D2) => {
    u2.descendants((u3) => (F(u3.marks, D2), o(u3.attrs?.fontId, D2), s(u3.type.name, u3.attrs?.style, D2), true));
  };
  u.s(["m", 0, c, "K", 0, () => new n.x({ key: i, state: { init: (u2, D2) => {
    let t2 = /* @__PURE__ */ new Set();
    return d(D2.doc.content, (u3) => t2.add(u3)), t2;
  }, apply: (u2, D2) => {
    if (!u2.docChanged) return D2;
    let t2 = null, e2 = (u3) => {
      D2.has(u3) || t2?.has(u3) || (t2 = t2 ?? new Set(D2)).add(u3);
    };
    return u2.steps.forEach((D3, t3) => {
      if (D3 instanceof a.x) F([D3.mark], e2);
      else if (D3 instanceof a.Y) {
        if ("fontId" === D3.attr && o(D3.value, e2), "style" === D3.attr) {
          let r2 = u2.docs[t3].nodeAt(D3.pos);
          r2 && s(r2.type.name, D3.value, e2);
        }
      } else (D3 instanceof a.z || D3 instanceof a.w) && d(D3.slice.content, e2);
    }), t2 ?? D2;
  } } }), "S", 0, i]);
}, 127969, (u) => {
  "use strict";
  var D, t = ((D = {}).Todo = "todo", D.Bullet = "bullet", D.Numbered = "numbered", D);
  let e = (u2) => ["todo", "bullet", "numbered"].includes(u2.type.name);
  u.s(["S", () => t, "u", 0, (u2) => e(u2) || "paragraph" === u2.type.name, "M", 0, e]);
}, 136484, 485527, (u) => {
  "use strict";
  u.i(314572);
  var D = u.i(835128), t = u.i(54182), e = u.i(175863), r = u.i(615505), n = u.i(191788);
  u.i(144786);
  var a = u.i(275316), i = u.i(849187), o = u.i(82050), F = u.i(632560);
  u.i(312434);
  var c = u.i(421112), l = u.i(422583);
  let s = { desktop: "xl", tablet: "md", mobile: "sm" };
  var d = u.i(392164), C = u.i(418755);
  u.i(615835);
  var E = u.i(994633), f = u.i(188407), p = u.i(256266), m = u.i(379457), h = u.i(119099), g = u.i(85547), B = u.i(950094), v = u.i(964872);
  let A = (u2) => (0, n.useCallback)((D2) => !!u2 && !!(0, c.u)(D2) && (((0, c.d)(D2), D2.shiftKey) ? u2.commands.redo() : u2.commands.undo()), [u2]);
  u.s(["f", 0, A], 485527);
  var b = u.i(551880), y = u.i(977581);
  function x() {
    let { inPreviewContext: u2 } = (0, l.a)(), D2 = (0, C.g)(d.G);
    return u2 ? D2 : (0, p.r)();
  }
  function w() {
    let u2 = x(), D2 = (0, i.S)("fixedCardSizeOnMobile"), t2 = (0, C.g)(b.rj);
    return u2 && D2 && null !== t2.aspectRatio;
  }
  let S = "tiptap-ignore-paste";
  u.s(["x", 0, function() {
    let u2 = (0, C.R)().getState(), D2 = (0, d.G)(u2), t2 = null !== (0, b.rj)(u2).aspectRatio;
    return D2 && a.h.get("fixedCardSizeOnMobile") && t2;
  }, "Z", 0, S, "p", 0, (u2) => {
    let D2 = (0, E.d)();
    return (0, C.g)((t2) => {
      let e2 = (0, o.o)(t2);
      return !!e2 && D2.can(u2, e2);
    });
  }, "N", 0, function(u2) {
    let { inPreviewContext: D2 } = (0, l.a)(), t2 = (0, C.g)(d.L);
    return (0, f.Z)(u2, D2 && t2 ? s[t2] : void 0);
  }, "T", 0, () => {
    let [u2, t2] = (0, n.useState)(false);
    return (0, D.f)((u3) => {
      if (!u3) return;
      t2((0, y.y)(u3));
      let D2 = () => {
        requestAnimationFrame(() => {
          t2((0, y.y)(u3));
        });
      };
      return u3.on("blur", D2).on("focus", D2), () => {
        u3.off("blur", D2).off("focus", D2);
      };
    }, []), u2;
  }, "M", 0, (u2 = false) => {
    let [t2, e2] = (0, n.useState)(0);
    return (0, D.f)((D2) => {
      let t3 = () => {
        e2((t4) => u2 || !D2.state.selection.empty || D2.isActive("link") || D2.isActive("button") || D2.isActive("label") ? t4 + 1 : 0);
      };
      return D2.on("update", t3), D2.on("selectionUpdate", t3), () => {
        D2.off("update", t3), D2.off("selectionUpdate", t3);
      };
    }, [u2]), t2;
  }, "L", 0, (u2, D2 = false) => {
    let [t2, e2] = (0, n.useState)(0);
    return (0, n.useEffect)(() => {
      if (!u2) return;
      let t3 = () => {
        e2((t4) => D2 || !u2.state.selection.empty || u2.isActive("link") || u2.isActive("button") || u2.isActive("label") ? t4 + 1 : 0);
      };
      return u2.on("update", t3), u2.on("selectionUpdate", t3), () => {
        u2.off("update", t3), u2.off("selectionUpdate", t3);
      };
    }, [u2, D2]), t2;
  }, "$", 0, (u2) => {
    let D2 = u2?.view;
    (0, n.useEffect)(() => {
      if (!(D2 instanceof r.j)) return;
      let u3 = (u4) => {
        let e2 = u4.target;
        if (!e2.closest(`.${g.B}`) || e2.closest("button") || e2.closest(".drag-handle") || e2.closest("[data-controls-toggle-button]")) return;
        let r2 = D2.posAtDOM(u4.target, 0);
        if (D2.state.selection.from === r2) return;
        let n2 = D2.posAtCoords({ left: u4.clientX, top: u4.clientY });
        if (!n2) return;
        let a2 = D2.state.doc.nodeAt(n2.inside);
        if (!a2 || !a2.type.spec.isolating || false === a2.type.spec.allowGapCursor) return;
        let { node: i2, offset: o2 } = D2.domAtPos(n2.inside), F2 = i2.childNodes[o2];
        if (F2 && F2.classList.contains("react-renderer") && !(0, m.r)(u4.target, F2, (u5) => u5.hasAttribute("data-node-view-content-inner"))) try {
          let e3 = D2.state.doc.resolve(n2.pos);
          if (!t.O.valid(e3)) return false;
          let r3 = new t.O(e3);
          D2.dispatch(D2.state.tr.setSelection(r3)), u4.stopPropagation(), u4.preventDefault();
        } catch (u5) {
          console.error("[useFixReactNodeViewGapCursors] Error creating GapCursor", u5);
        }
      };
      return D2.dom.addEventListener("click", u3), () => D2.dom.removeEventListener("click", u3);
    }, [u2, D2]);
  }, "E", 0, (u2, D2) => {
    let t2 = A(u2);
    (0, n.useEffect)(() => {
      if (!u2 || !D2) return;
      let e2 = (u3) => {
        u3.defaultPrevented || t2(u3);
      };
      return window.addEventListener("keydown", e2), () => window.removeEventListener("keydown", e2);
    }, [u2, t2, D2]);
  }, "a", 0, (u2) => {
    (0, n.useEffect)(() => {
      if (!u2) return;
      let D2 = (D3) => {
        let { selection: t2 } = u2.state;
        D3.defaultPrevented || !u2.isEditable || !u2.isFocused || !(t2 instanceof e.C || t2 instanceof h.f) || !D3.target || u2.view.dom.contains(D3.target) || u2.view.dispatchEvent(D3);
      };
      return document.addEventListener("copy", D2), document.addEventListener("cut", D2), document.addEventListener("paste", D2), () => {
        document.removeEventListener("copy", D2), document.removeEventListener("cut", D2), document.removeEventListener("paste", D2);
      };
    }, [u2]);
  }, "g", 0, (u2) => {
    (0, n.useEffect)(() => {
      if (!u2) return;
      let D2 = (D3) => {
        let t2 = !!document.activeElement?.closest(`[data-${S}]`);
        if (D3.defaultPrevented || u2.isFocused || !u2.isEditable || !D3.target || t2 || u2.view.dom.contains(D3.target)) return;
        let e2 = (0, B.Y)(D3, u2);
        if (!e2) return;
        let r2 = e2.content, n2 = r2.firstChild?.type.name === "document" ? r2.firstChild?.content.content : r2.content, a2 = (0, F.w)(n2 || []);
        if (a2.length) {
          let t3 = u2.state.doc.content.size - 1;
          u2.chain().insertContentAt(t3, a2).selectInsertedNode().scrollIntoView().setMeta("uiEvent", "paste").run(), (0, v.P)(u2, a2.map((u3) => u3.attrs?.id), (0, v.g)(D3.clipboardData?.getData("text/html"))), D3.preventDefault();
        }
      };
      return document.addEventListener("paste", D2), () => {
        document.removeEventListener("paste", D2);
      };
    }, [u2]);
  }, "X", 0, x, "G", 0, w, "U", 0, function() {
    let u2 = w(), D2 = (0, C.g)(b.VA);
    return u2 || D2;
  }, "h", 0, function() {
    return x();
  }], 136484);
}, 967233, (u) => {
  "use strict";
  var D = u.i(136484);
  u.s(["f", 0, () => {
    let u2 = (0, D.h)(), t = (0, D.G)();
    return u2 && !t ? 1 : 1.125;
  }]);
}, 397068, 976472, (u) => {
  "use strict";
  var D = u.i(304521), t = u.i(631742);
  u.i(477893);
  var e = u.i(249920);
  u.i(841711);
  var r = u.i(996206);
  u.i(619444);
  var n = u.i(691149), a = u.i(429623);
  u.s(["f", () => a.tt], 976472);
  var a = a, i = u.i(51913), o = u.i(338538);
  u.i(871968);
  var F = u.i(747820), c = u.i(357424), l = u.i(650292), s = u.i(160396);
  let d = (u2) => {
    if (!u2) return "center";
    let { backgroundPos: D2 } = u2;
    return D2 ? `${D2.x}% ${D2.y}%` : "center";
  };
  u.s(["L", 0, (u2) => {
    if (u2) {
      if (u2.type === o.v.COLOR && u2.color) return { type: "solid", color: u2.color.hex };
      if (u2.type === o.v.GRADIENT && u2.gradient) {
        let D2 = u2.gradient;
        if ("type" in D2 && "linear-gradient" === D2.type) return D2;
      }
    }
  }, "D", 0, (u2) => u2 && u2.type === o.v.COLOR && u2.color ? u2.color.hex : void 0, "M", 0, d, "u", 0, (u2, D2, e2 = { width: 2400 }, r2) => {
    if (u2.type === o.v.GRADIENT && u2.gradient) {
      let e3 = "type" in u2.gradient && "linear-gradient" === u2.gradient.type;
      if (l.G && !(0, t.D)()) return { backgroundColor: e3 ? (0, a.tt)(u2.gradient) : u2.gradient.primaryColor };
      if (e3) return { backgroundColor: l.G ? (0, a.tt)(u2.gradient) : D2 ? "black" : "white", backgroundImage: (0, n.f)(u2.gradient), backgroundPosition: "center", backgroundSize: "cover" };
      let r3 = u2.gradient.css || u2.css;
      return { backgroundColor: l.G ? u2.gradient.primaryColor : D2 ? "black" : "white", ...r3, backgroundPosition: "center", backgroundSize: "cover" };
    }
    if (u2.type === o.v.IMAGE && u2.image) {
      let { tempUrl: D3, meta: t2 } = u2.image, n2 = u2.image.src ? (0, s.U)(u2.image.src, r2) : void 0, a2 = (0, s.P)(n2) || (0, s.J)({ src: n2, source: u2.image.source ?? u2.source });
      if (n2 && a2 && !e2.format) return l.K ? { backgroundImage: (0, s.l)((0, s.b)(n2, { format: "jpg" })), backgroundSize: "cover", backgroundRepeat: "no-repeat" } : { as: "video", src: u2.image.src, poster: u2.image.meta?.poster, loop: true, autoPlay: true, playsInline: true, muted: true, objectFit: "cover", height: "100%", width: "100%" };
      let i2 = n2 ? (0, s.b)(n2, e2, t2) : void 0;
      return { backgroundImage: (0, s.l)(i2, i2 ? void 0 : D3), backgroundPosition: d(u2.image), backgroundSize: "cover", backgroundRepeat: "no-repeat" };
    }
    return u2.type === o.v.COLOR && u2.color ? { backgroundColor: "string" == typeof u2.color ? u2.color : u2.color.hex } : {};
  }, "N", 0, (u2, D2) => D2 && D2.type !== o.v.NONE ? D2 : u2.config.background && u2.config.background.type !== o.v.NONE ? u2.config.background : i.S, "r", 0, (u2) => u2.type !== o.v.NONE && (u2.type === o.v.COLOR && u2.color ? u2.color?.isDark ?? (0, F.f)(u2.color.hex) : u2.type === o.v.GRADIENT && u2.gradient ? "primaryColor" in u2.gradient ? (0, F.f)(u2.gradient.primaryColor) : "linear-gradient" === u2.gradient.type ? (0, F.f)(u2.gradient.stops[0].color) : null : u2.type === o.v.IMAGE && u2.image && u2.image.meta?.average_color ? (0, F.f)(u2.image.meta?.average_color) : null), "G", 0, (u2, t2) => {
    if (t2.type !== o.v.COLOR || !t2.color) return t2;
    let { cardBorder: n2, cardShadow: a2 } = (0, e.f)(u2);
    if ("none" !== n2 || "none" !== a2) return t2;
    let i2 = (0, r.f)(u2);
    if ("solid" !== i2.type) return t2;
    let l2 = "string" == typeof t2.color ? t2.color : t2.color.hex;
    if ((0, c.f)(i2.color, l2, 1.1)) return t2;
    let s2 = (0, D.default)(i2.color).brighten((0, F.f)(i2.color) ? 10 : -6).toHexString();
    return { type: o.v.COLOR, color: { hex: s2 } };
  }], 397068);
}, 988849, (u) => {
  "use strict";
  var D = u.i(963576);
  u.s(["f", 0, (u2, t) => u2.docChanged ? (0, D.f)(u2).flatMap((D2) => {
    let e = { from: D2.newStart, to: D2.newEnd };
    var r = u2.doc, n = e, a = t;
    let i = [];
    if (n.from === n.to) {
      let u3 = r.nodeAt(n.from);
      u3 && i.push({ node: u3, pos: n.from });
    }
    return r.nodesBetween(n.from, n.to, (u3, D3) => {
      a(u3) && i.push({ node: u3, pos: D3 });
    }), i;
  }) : []]);
}, 69146, (u) => {
  "use strict";
  var D = u.i(583833);
  u.s(["f", () => D.Z]);
}, 844549, (u) => {
  "use strict";
  var D = u.i(583833);
  u.s(["f", () => D.st]);
}]);
