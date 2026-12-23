!(function() {
  "use strict";
  var t, e, n, a, i, r, o, u, c, l, s, d, f, h, p, g, v, m, y, w, b, k, S, E, T, M, N, _, O, x, I, C, D, A, P, R, L, j, Y, X, W, H, q, U, z, F, V, B, G, J, K, Z, Q, $, tt, et, nt, at, it, rt, ot, ut, ct, lt, st, dt, ft, ht, pt, gt, vt, mt, yt, wt, bt, kt, St, Et, Tt, Mt, Nt, _t, Ot, xt, It, Ct, Dt, At, Pt, Rt, Lt, jt, Yt, Xt, Wt, Ht, qt, Ut, zt, Ft, Vt, Bt, Gt, Jt, Kt, Zt, Qt, $t, te, ee, ne, ae, ie, re, oe, ue, ce, le, se, de, fe, he, pe, ge, ve, me, ye, we, be, ke, Se, Ee, Te, Me, Ne, _e, Oe, xe, Ie, Ce, De, Ae, Pe, Re, Le, je, Ye, Xe, We, He, qe, Ue, ze, Fe, Ve, Be, Ge, Je, Ke, Ze, Qe, $e, tn, en, nn, an, rn, on, un, cn, ln, sn, dn, fn, hn, pn, gn, vn, mn, yn, wn, bn, kn, Sn, En, Tn, Mn, Nn, _n, On, xn = { projectId: null, delay: 1e3, lean: false, lite: false, track: true, content: true, drop: [], mask: [], unmask: [], regions: [], cookies: [], fraud: true, checksum: [], report: null, upload: null, fallback: null, upgrade: null, action: null, dob: null, delayDom: false, throttleDom: true, conversions: false, includeSubdomains: true, modules: [], diagnostics: false, restart: 250 };
  function In(t2) {
    return window.Zone && "__symbol__" in window.Zone ? window.Zone.__symbol__(t2) : t2;
  }
  function Cn() {
    return performance.now() + performance.timeOrigin;
  }
  function Dn(e2) {
    var n2, a2, i2;
    return void 0 === e2 && (e2 = null), n2 = 0 === t ? Cn() : t, a2 = e2 && e2.timeStamp > 0 ? e2.timeStamp : performance.now(), i2 = e2 && e2.view ? e2.view.performance.timeOrigin : performance.timeOrigin, Math.max(Math.round(a2 + i2 - n2), 0);
  }
  function An(t2, e2) {
    var n2, a2, i2, r2;
    for (void 0 === e2 && (e2 = null), i2 = a2 = 5381, r2 = 0; r2 < t2.length; r2 += 2) a2 = (a2 << 5) + a2 ^ t2.charCodeAt(r2), r2 + 1 < t2.length && (i2 = (i2 << 5) + i2 ^ t2.charCodeAt(r2 + 1));
    return n2 = Math.abs(a2 + 11579 * i2), (e2 ? n2 % Math.pow(2, e2) : n2).toString(36);
  }
  function Pn(t2, e2) {
    return "*T" === t2 && !(0 === e2 || 1 === e2);
  }
  function Rn(t2, e2, n2, a2, r2) {
    if (void 0 === a2 && (a2 = false), t2) {
      if ("input" == e2 && ("checkbox" === r2 || "radio" === r2)) return t2;
      switch (n2) {
        case 0:
          return t2;
        case 1:
          switch (e2) {
            case "*T":
            case "value":
            case "placeholder":
            case "click":
              return (function(t3) {
                var e3, n3, a3, r3 = -1, o2 = 0, c2 = false, l2 = false, s2 = false, d2 = null;
                for (Hn(), e3 = 0; e3 < t3.length; e3++) n3 = t3.charCodeAt(e3), c2 = c2 || n3 >= 48 && n3 <= 57, l2 = l2 || 64 === n3, s2 = 9 === n3 || 10 === n3 || 13 === n3 || 32 === n3, (0 === e3 || e3 === t3.length - 1 || s2) && ((c2 || l2) && (null === d2 && (d2 = t3.split("")), a3 = t3.substring(r3 + 1, s2 ? e3 : e3 + 1), a3 = i && null !== u ? a3.match(u) ? a3 : Xn(a3, "\u25AA", "\u25AB") : Yn(a3), d2.splice(r3 + 1 - o2, a3.length, a3), o2 += a3.length - 1), s2 && (c2 = false, l2 = false, r3 = e3));
                return d2 ? d2.join("") : t3;
              })(t2);
            case "input":
            case "change":
              return Wn(t2);
          }
          return t2;
        case 2:
        case 3:
          switch (e2) {
            case "*T":
            case "data-":
              return a2 ? jn(t2) : Yn(t2);
            case "src":
            case "srcset":
            case "title":
            case "alt":
            case "href":
            case "xlink:href":
              return 3 === n2 ? (null == t2 ? void 0 : t2.startsWith("blob:")) ? "blob:" : "" : t2;
            case "value":
            case "click":
            case "input":
            case "change":
              return Wn(t2);
            case "placeholder":
              return Yn(t2);
          }
          break;
        case 4:
          switch (e2) {
            case "*T":
            case "data-":
              return a2 ? jn(t2) : Yn(t2);
            case "value":
            case "input":
            case "click":
            case "change":
              return Array(5).join("\u2022");
            case "checksum":
              return "";
          }
          break;
        case 5:
          switch (e2) {
            case "*T":
            case "data-":
              return Xn(t2, "\u25AA", "\u25AB");
            case "value":
            case "input":
            case "click":
            case "change":
              return Array(5).join("\u2022");
            case "checksum":
            case "src":
            case "srcset":
            case "alt":
            case "title":
              return "";
          }
      }
    }
    return t2;
  }
  function Ln(t2, e2, n2) {
    var i2, r2, o2;
    return void 0 === e2 && (e2 = false), void 0 === n2 && (n2 = false), i2 = t2, e2 ? i2 = "https://Electron" : (r2 = xn.drop) && r2.length > 0 && t2 && t2.indexOf("?") > 0 && (i2 = (o2 = t2.split("?"))[0] + "?" + o2[1].split("&").map((function(t3) {
      return r2.some((function(e3) {
        return 0 === t3.indexOf(e3 + "=");
      })) ? t3.split("=")[0] + "=*na*" : t3;
    })).join("&")), n2 && (i2 = i2.substring(0, a)), i2;
  }
  function jn(t2) {
    var e2, n2, a2, i2, r2 = t2.trim();
    return r2.length > 0 ? (e2 = r2[0], n2 = t2.indexOf(e2), a2 = t2.substr(0, n2), i2 = t2.substr(n2 + r2.length), a2 + r2.length.toString(36) + i2) : t2;
  }
  function Yn(t2) {
    return t2.replace(n, "\u2022");
  }
  function Xn(t2, e2, n2) {
    return Hn(), t2 ? t2.replace(o, e2).replace(r, n2) : t2;
  }
  function Wn(t2) {
    var e2, n2 = 5 * (Math.floor(t2.length / 5) + 1), a2 = "";
    for (e2 = 0; e2 < n2; e2++) a2 += e2 > 0 && e2 % 5 == 0 ? " " : "\u2022";
    return a2;
  }
  function Hn() {
    if (i && null === r) try {
      r = new RegExp("\\p{N}", "gu"), o = new RegExp("\\p{L}", "gu"), u = new RegExp("\\p{Sc}", "gu");
    } catch (t2) {
      i = false;
    }
  }
  function qn() {
    s && (c = { time: Dn(), event: 4, data: Object.assign({}, l) }), l = l || { visible: 1, docWidth: 0, docHeight: 0, screenWidth: 0, screenHeight: 0, scrollX: 0, scrollY: 0, pointerX: 0, pointerY: 0, activityTime: 0, scrollTime: 0, pointerTime: void 0, moveX: void 0, moveY: void 0, moveTime: void 0, downX: void 0, downY: void 0, downTime: void 0, upX: void 0, upY: void 0, upTime: void 0, pointerPrevX: void 0, pointerPrevY: void 0, pointerPrevTime: void 0, modules: null };
  }
  function Un(t2, e2, n2, a2) {
    switch (t2) {
      case 8:
        l.docWidth = e2, l.docHeight = n2;
        break;
      case 11:
        l.screenWidth = e2, l.screenHeight = n2;
        break;
      case 10:
        l.scrollX = e2, l.scrollY = n2, l.scrollTime = a2;
        break;
      case 12:
        l.moveX = e2, l.moveY = n2, l.moveTime = a2, zn(e2, n2, a2);
        break;
      case 13:
        l.downX = e2, l.downY = n2, l.downTime = a2, zn(e2, n2, a2);
        break;
      case 14:
        l.upX = e2, l.upY = n2, l.upTime = a2, zn(e2, n2, a2);
        break;
      default:
        zn(e2, n2, a2);
    }
    s = true;
  }
  function zn(t2, e2, n2) {
    l.pointerPrevX = l.pointerX, l.pointerPrevY = l.pointerY, l.pointerPrevTime = l.pointerTime, l.pointerX = t2, l.pointerY = e2, l.pointerTime = n2;
  }
  function Fn(t2) {
    l.activityTime = t2;
  }
  function Vn(t2, e2) {
    bo() && t2 && "string" == typeof t2 && t2.length < 255 && (d = e2 && "string" == typeof e2 && e2.length < 255 ? { key: t2, value: e2 } : { value: t2 }, Hr(24));
  }
  function Bn(t2) {
    t2 in f || (f[t2] = 0), t2 in h || (h[t2] = 0);
  }
  function Gn(t2) {
    Bn(t2), f[t2]++, h[t2]++;
  }
  function Jn(t2, e2) {
    null !== e2 && (Bn(t2), f[t2] += e2, h[t2] += e2);
  }
  function Kn(t2, e2) {
    null !== e2 && false === isNaN(e2) && (t2 in f || (f[t2] = 0), (e2 > f[t2] || 0 === f[t2]) && (h[t2] = e2, f[t2] = e2));
  }
  function Zn(t2, e2, n2) {
    return window.setTimeout(lo(t2), e2, n2);
  }
  function Qn(t2) {
    return window.clearTimeout(t2);
  }
  function $n() {
    var t2 = Dn();
    p = { gap: t2 - g }, Hr(25), p.gap < 3e5 ? m = Zn($n, v) : cn && (Vn("clarity", "suspend"), Oo(), ["mousemove", "touchstart"].forEach((function(t3) {
      return so(document, t3, ko);
    })), ["resize", "scroll", "pageshow"].forEach((function(t3) {
      return so(window, t3, ko);
    })));
  }
  function ta(t2, e2, n2, a2) {
    return new (n2 || (n2 = Promise))((function(i2, r2) {
      function o2(t3) {
        try {
          c2(a2.next(t3));
        } catch (t4) {
          r2(t4);
        }
      }
      function u2(t3) {
        try {
          c2(a2.throw(t3));
        } catch (t4) {
          r2(t4);
        }
      }
      function c2(t3) {
        var e3;
        t3.done ? i2(t3.value) : (e3 = t3.value, e3 instanceof n2 ? e3 : new n2((function(t4) {
          t4(e3);
        }))).then(o2, u2);
      }
      c2((a2 = a2.apply(t2, e2 || [])).next());
    }));
  }
  function ea(t2, e2) {
    var n2, a2, i2, r2, o2 = { label: 0, sent: function() {
      if (1 & i2[0]) throw i2[1];
      return i2[1];
    }, trys: [], ops: [] };
    return r2 = { next: u2(0), throw: u2(1), return: u2(2) }, "function" == typeof Symbol && (r2[Symbol.iterator] = function() {
      return this;
    }), r2;
    function u2(u3) {
      return function(c2) {
        return (function(u4) {
          if (n2) throw new TypeError("Generator is already executing.");
          for (; r2 && (r2 = 0, u4[0] && (o2 = 0)), o2; ) try {
            if (n2 = 1, a2 && (i2 = 2 & u4[0] ? a2.return : u4[0] ? a2.throw || ((i2 = a2.return) && i2.call(a2), 0) : a2.next) && !(i2 = i2.call(a2, u4[1])).done) return i2;
            switch (a2 = 0, i2 && (u4 = [2 & u4[0], i2.value]), u4[0]) {
              case 0:
              case 1:
                i2 = u4;
                break;
              case 4:
                return o2.label++, { value: u4[1], done: false };
              case 5:
                o2.label++, a2 = u4[1], u4 = [0];
                continue;
              case 7:
                u4 = o2.ops.pop(), o2.trys.pop();
                continue;
              default:
                if (!((i2 = (i2 = o2.trys).length > 0 && i2[i2.length - 1]) || 6 !== u4[0] && 2 !== u4[0])) {
                  o2 = 0;
                  continue;
                }
                if (3 === u4[0] && (!i2 || u4[1] > i2[0] && u4[1] < i2[3])) {
                  o2.label = u4[1];
                  break;
                }
                if (6 === u4[0] && o2.label < i2[1]) {
                  o2.label = i2[1], i2 = u4;
                  break;
                }
                if (i2 && o2.label < i2[2]) {
                  o2.label = i2[2], o2.ops.push(u4);
                  break;
                }
                i2[2] && o2.ops.pop(), o2.trys.pop();
                continue;
            }
            u4 = e2.call(t2, o2);
          } catch (t3) {
            u4 = [6, t3], a2 = 0;
          } finally {
            n2 = i2 = 0;
          }
          if (5 & u4[0]) throw u4[1];
          return { value: u4[0] ? u4[1] : void 0, done: true };
        })([u3, c2]);
      };
    }
  }
  function na(t2) {
    return ta(this, void 0, void 0, (function() {
      var e2, n2;
      return ea(this, (function(a2) {
        switch (a2.label) {
          case 0:
            return a2.trys.push([0, 3, , 4]), w ? (e2 = new ReadableStream({ start: function(e3) {
              return ta(this, void 0, void 0, (function() {
                return ea(this, (function(n3) {
                  return e3.enqueue(t2), e3.close(), [2];
                }));
              }));
            } }).pipeThrough(new TextEncoderStream()).pipeThrough(new window.CompressionStream("gzip")), n2 = Uint8Array.bind, [4, new Response(e2).arrayBuffer()]) : [3, 2];
          case 1:
            return [2, new (n2.apply(Uint8Array, [void 0, a2.sent()]))()];
          case 2:
            return [3, 4];
          case 3:
            return a2.sent(), [3, 4];
          case 4:
            return [2, null];
        }
      }));
    }));
  }
  function aa(t2, e2) {
    ia(t2, "string" == typeof e2 ? [e2] : e2);
  }
  function ia(t2, e2) {
    var n2, a2;
    if (bo() && t2 && e2 && "string" == typeof t2 && t2.length < 255) {
      n2 = t2 in b ? b[t2] : [];
      for (a2 = 0; a2 < e2.length; a2++) "string" == typeof e2[a2] && e2[a2].length < 255 && n2.push(e2[a2]);
      b[t2] = n2;
    }
  }
  function ra() {
    b = {};
  }
  function oa(t2) {
    return ta(this, void 0, void 0, (function() {
      var e2;
      return ea(this, (function(n2) {
        switch (n2.label) {
          case 0:
            return n2.trys.push([0, 4, , 5]), crypto && t2 ? [4, crypto.subtle.digest("SHA-256", new TextEncoder().encode(t2))] : [3, 2];
          case 1:
            return e2 = n2.sent(), [2, Array.prototype.map.call(new Uint8Array(e2), (function(t3) {
              return ("00" + t3.toString(16)).slice(-2);
            })).join("")];
          case 2:
            return [2, ""];
          case 3:
            return [3, 5];
          case 4:
            return n2.sent(), [2, ""];
          case 5:
            return [2];
        }
      }));
    }));
  }
  function ua(t2) {
    return t2 && t2.indexOf("@") > 0 ? "email" : "string";
  }
  function ca(t2) {
    var e2, n2, a2, i2, r2, o2, u2, c2, l2, s2, d2;
    try {
      for (o2 in n2 = (e2 = t2 && t2.length > 0 ? t2.split(/ (.*)/) : [""])[0].split(/\|(.*)/), a2 = parseInt(n2[0]), i2 = n2.length > 1 ? n2[1] : "", r2 = e2.length > 1 ? JSON.parse(e2[1]) : {}, E[a2] = {}, T[a2] = {}, M[a2] = {}, N[a2] = i2, r2) switch (u2 = parseInt(o2), c2 = r2[o2], l2 = 2, c2.startsWith("~") ? l2 = 0 : c2.startsWith("!") && (l2 = 4), l2) {
        case 0:
          s2 = c2.slice(1), E[a2][u2] = fa(s2);
          break;
        case 2:
          T[a2][u2] = c2;
          break;
        case 4:
          d2 = c2.slice(1), M[a2][u2] = d2;
      }
    } catch (t3) {
      Or(8, 1, t3 ? t3.name : null);
    }
  }
  function la(t2) {
    return JSON.parse(JSON.stringify(t2));
  }
  function sa() {
    S.clear();
  }
  function da(t2, e2, n2) {
    var a2, i2 = false;
    t2 in k || (k[t2] = {}, i2 = true), a2 = M[t2], 0 == Object.keys(a2).length || e2 in k[t2] && k[t2][e2] == n2 || (i2 = true), k[t2][e2] = n2, i2 && S.add(t2);
  }
  function fa(t2) {
    for (var e2, n2, a2, i2, r2 = [], o2 = t2.split("."); o2.length > 0; ) n2 = (e2 = o2.shift()).indexOf("["), a2 = e2.indexOf("{"), i2 = e2.indexOf("}"), r2.push({ name: n2 > 0 ? e2.slice(0, n2) : a2 > 0 ? e2.slice(0, a2) : e2, type: n2 > 0 ? 1 : a2 > 0 ? 2 : 3, condition: a2 > 0 ? e2.slice(a2 + 1, i2) : null });
    return r2;
  }
  function ha(t2, e2) {
    var n2, a2, i2, r2, o2, u2, c2, l2;
    if (void 0 === e2 && (e2 = window), 0 == t2.length) return e2;
    if (n2 = t2.shift(), e2 && e2[n2.name]) {
      if (i2 = e2[n2.name], 1 !== n2.type && pa(i2, n2.condition)) a2 = ha(t2, i2);
      else if (Array.isArray(i2)) {
        for (r2 = [], o2 = 0, u2 = i2; o2 < u2.length; o2++) pa(c2 = u2[o2], n2.condition) && (l2 = ha(t2, c2)) && r2.push(l2);
        a2 = r2;
      }
      return a2;
    }
    return null;
  }
  function pa(t2, e2) {
    if (e2) {
      var n2 = e2.split(":");
      return n2.length > 1 ? t2[n2[0]] == n2[1] : t2[n2[0]];
    }
    return true;
  }
  function ga(t2, e2) {
    try {
      return !!t2[e2];
    } catch (t3) {
      return false;
    }
  }
  function va(t2) {
    try {
      var e2 = decodeURIComponent(t2);
      return [e2 != t2, e2];
    } catch (t3) {
    }
    return [false, t2];
  }
  function ma(t2, e2) {
    var n2, a2, i2, r2, o2, u2, c2;
    if (void 0 === e2 && (e2 = false), ga(document, "cookie") && (a2 = document.cookie.split(";"))) {
      for (i2 = 0; i2 < a2.length; i2++) if ((r2 = a2[i2].split("=")).length > 1 && r2[0] && r2[0].trim() === t2) {
        for (u2 = (o2 = va(r2[1]))[0], c2 = o2[1]; u2; ) u2 = (n2 = va(c2))[0], c2 = n2[1];
        return e2 ? c2.endsWith("~1") ? c2.substring(0, c2.length - 2) : null : c2;
      }
    }
    return null;
  }
  function ya(t2, e2, n2) {
    var a2, i2, r2, o2, u2;
    if ((xn.track || "" == e2) && (navigator && navigator.cookieEnabled || ga(document, "cookie"))) {
      a2 = (function(t3) {
        return encodeURIComponent(t3);
      })(e2), (i2 = /* @__PURE__ */ new Date()).setDate(i2.getDate() + n2), r2 = t2 + "=" + a2 + ";" + (i2 ? "expires=" + i2.toUTCString() : "") + ";path=/";
      try {
        if (null === _) {
          for (u2 = (o2 = location.hostname ? location.hostname.split(".") : []).length - 1; u2 >= 0; u2--) if (_ = "." + o2[u2] + (_ || ""), u2 < o2.length - 1 && (document.cookie = r2 + ";domain=" + _, ma(t2) === e2)) return;
          _ = "";
        }
      } catch (t3) {
        _ = "";
      }
      document.cookie = _ ? r2 + ";domain=" + _ : r2;
    }
  }
  function wa(t2) {
    try {
      x && JSON.parse(t2).forEach((function(t3) {
        return x(t3);
      }));
    } catch (t3) {
    }
  }
  function ba(t2, e2, n2) {
    xn.fraud && null !== t2 && n2 && n2.length >= 5 && (D = { id: t2, target: e2, checksum: An(n2, 28) }, C.includes(D.checksum) || (C.push(D.checksum), _r(41)));
  }
  function ka(t2) {
    var e2, n2, a2 = pr(t2);
    a2 && (n2 = (e2 = a2.value) && e2.length >= 5 && xn.fraud && !R.includes(a2.type) ? An(e2, 28) : "", Y.push({ time: Dn(t2), event: 42, data: { target: pr(t2), type: a2.type, value: e2, checksum: n2 } }), Ir(vr.bind(this, 42)));
  }
  function Sa() {
    Y = [];
  }
  function Ea(t2) {
    var e2, n2, a2 = { x: 0, y: 0 };
    if (t2 && t2.offsetParent) do {
      n2 = null === (e2 = t2.offsetParent) ? Ki(t2.ownerDocument) : null, a2.x += t2.offsetLeft, a2.y += t2.offsetTop, t2 = n2 || e2;
    } while (t2);
    return a2;
  }
  function Ta(t2, e2, n2) {
    var a2, i2, r2, o2, u2, c2, l2, s2, d2, f2, h2 = Ki(e2), p2 = h2 && h2.contentDocument ? h2.contentDocument.documentElement : document.documentElement, g2 = "pageX" in n2 ? Math.round(n2.pageX) : "clientX" in n2 ? Math.round(n2.clientX + p2.scrollLeft) : null, v2 = "pageY" in n2 ? Math.round(n2.pageY) : "clientY" in n2 ? Math.round(n2.clientY + p2.scrollTop) : null;
    h2 && (a2 = Ea(h2), g2 = g2 ? g2 + Math.round(a2.x) : g2, v2 = v2 ? v2 + Math.round(a2.y) : v2), r2 = (function(t3) {
      for (; t3 && t3 !== document; ) {
        if (t3.nodeType === Node.ELEMENT_NODE) {
          var e3 = t3;
          if ("A" === e3.tagName) return e3;
        }
        t3 = t3.parentNode;
      }
      return null;
    })(i2 = pr(n2)), o2 = Na(i2), 0 === n2.detail && o2 && (g2 = Math.round(o2.x + o2.w / 2), v2 = Math.round(o2.y + o2.h / 2)), u2 = (function(t3, e3, n3, a3) {
      if (!a3) return { eX: 0, eY: 0 };
      for (var i3 = a3, r3 = t3, o3 = Math.max(Math.floor((e3 - i3.x) / i3.w * 32767), 0), u3 = Math.max(Math.floor((n3 - i3.y) / i3.h * 32767), 0), c3 = 0; (o3 > 32767 || u3 > 32767) && r3.parentElement && c3 < 10; ) c3++, (i3 = Na(r3 = r3.parentElement)) && (o3 = Math.max(Math.floor((e3 - i3.x) / i3.w * 32767), 0), u3 = Math.max(Math.floor((n3 - i3.y) / i3.h * 32767), 0));
      return { eX: o3, eY: u3 };
    })(i2, g2, v2, o2), c2 = u2.eX, l2 = u2.eY, null !== g2 && null !== v2 && (s2 = (function(t3) {
      var e3, n3, a3 = null, i3 = false;
      return t3 && (e3 = t3.textContent || String(t3.value || "") || t3.alt) && (i3 = (a3 = (n3 = e3.replace(/\s+/g, " ").trim()).substring(0, 25)).length === n3.length), { text: a3, isFullText: i3 ? 1 : 0 };
    })(i2), H.push({ time: Dn(n2), event: t2, data: { target: i2, x: g2, y: v2, eX: c2, eY: l2, button: n2.button, reaction: (d2 = i2, f2 = Ma(d2, "tagName"), X.includes(f2) ? 0 : 1), context: _a(r2), text: s2.text, link: r2 ? r2.href : null, hash: null, trust: n2.isTrusted ? 1 : 0, isFullText: s2.isFullText, w: o2 ? o2.w : 0, h: o2 ? o2.h : 0, tag: Ma(i2, "tagName").substring(0, 10), class: Ma(i2, "className").substring(0, 50), id: Ma(i2, "id").substring(0, 25), source: xn.diagnostics && !n2.isTrusted ? Oa() : 0, detail: n2.detail } }), Ir(vr.bind(this, t2)));
  }
  function Ma(t2, e2) {
    var n2;
    return t2.nodeType === Node.ELEMENT_NODE && "string" == typeof (n2 = null == t2 ? void 0 : t2[e2]) ? null == n2 ? void 0 : n2.toLowerCase() : "";
  }
  function Na(t2) {
    var e2, n2, a2, i2, r2, o2 = null, u2 = t2.ownerDocument || document, c2 = u2.documentElement, l2 = u2.defaultView || window;
    return "function" == typeof t2.getBoundingClientRect && (e2 = t2.getBoundingClientRect()) && e2.width > 0 && e2.height > 0 && (n2 = "pageXOffset" in l2 ? l2.pageXOffset : c2.scrollLeft, a2 = "pageYOffset" in l2 ? l2.pageYOffset : c2.scrollTop, o2 = { x: Math.floor(e2.left + n2), y: Math.floor(e2.top + a2), w: Math.floor(e2.width), h: Math.floor(e2.height) }, (i2 = Ki(u2)) && (r2 = Ea(i2), o2.x += Math.round(r2.x), o2.y += Math.round(r2.y))), o2;
  }
  function _a(t2) {
    if (t2 && t2.hasAttribute("target")) switch (t2.getAttribute("target")) {
      case "_blank":
        return 1;
      case "_parent":
        return 2;
      case "_top":
        return 3;
    }
    return 0;
  }
  function Oa() {
    var t2, e2, n2, a2, i2, r2;
    Oa.dn = 1;
    try {
      for (t2 = new Error().stack || "", e2 = location.origin, n2 = 4, a2 = 0, i2 = t2.split("\n"); a2 < i2.length; a2++) (r2 = i2[a2]).includes("://") ? n2 = !r2.includes("extension") && r2.includes(e2) ? 1 : 2 : (r2.includes("eval") || r2.includes("Function") || r2.includes("<a") || W.test(r2)) && (n2 = 3);
      return n2;
    } catch (t3) {
      return 4;
    }
  }
  function xa() {
    H = [];
  }
  function Ia(t2, e2) {
    q.push({ time: Dn(e2), event: 38, data: { target: pr(e2), action: t2 } }), Ir(vr.bind(this, 38));
  }
  function Ca() {
    q = [];
  }
  function Da(t2) {
    var e2, n2, a2, i2 = pr(t2), r2 = er(i2);
    if (i2 && i2.type && r2) {
      switch (e2 = i2.value, n2 = i2.type, i2.type) {
        case "radio":
        case "checkbox":
          e2 = i2.checked ? "true" : "false";
      }
      a2 = { target: i2, value: e2, type: n2, trust: t2.isTrusted ? 1 : 0 }, z.length > 0 && z[z.length - 1].data.target === a2.target && z.pop(), z.push({ time: Dn(t2), event: 27, data: a2 }), Qn(U), U = Zn(Pa, 750, 27);
    }
  }
  function Aa(t2) {
    "Enter" === t2.key && !t2.repeat && z.length > 0 && (Qn(U), Pa(27));
  }
  function Pa(t2) {
    Ir(vr.bind(this, t2));
  }
  function Ra() {
    z = [];
  }
  function La(t2) {
    so(t2, "mousedown", Ya.bind(this, 13, t2), true), so(t2, "mouseup", Ya.bind(this, 14, t2), true), so(t2, "mousemove", Ya.bind(this, 12, t2), true), so(t2, "wheel", Ya.bind(this, 15, t2), true), so(t2, "dblclick", Ya.bind(this, 16, t2), true), xn.diagnostics && so(t2, "pointerdown", ja.bind(this, t2), true), so(t2, "touchstart", Wa.bind(this, 17, t2), true), so(t2, "touchend", Wa.bind(this, 18, t2), true), so(t2, "touchmove", Wa.bind(this, 19, t2), true), so(t2, "touchcancel", Wa.bind(this, 20, t2), true);
  }
  function ja(t2, e2) {
    var n2 = (function(t3) {
      switch (t3) {
        case "mouse":
          return 1;
        case "touch":
          return 2;
        case "pen":
          return 3;
        default:
          return 0;
      }
    })(e2.pointerType), a2 = Xa(t2, e2), i2 = a2[0], r2 = a2[1];
    null !== i2 && null !== r2 && Ha({ time: Dn(e2), event: 53, data: { target: pr(e2), x: i2, y: r2, id: e2.pointerId, isPrimary: e2.isPrimary, type: n2, pressure: e2.pressure, width: e2.width, height: e2.height } });
  }
  function Ya(t2, e2, n2) {
    var a2, i2 = Xa(e2, n2), r2 = i2[0], o2 = i2[1];
    null !== r2 && null !== o2 && (a2 = { target: pr(n2), x: r2, y: o2 }, Ha({ time: Dn(n2), event: t2, data: a2 }));
  }
  function Xa(t2, e2) {
    var n2, a2 = Ki(t2), i2 = a2 && a2.contentDocument ? a2.contentDocument.documentElement : document.documentElement, r2 = "pageX" in e2 ? Math.round(e2.pageX) : "clientX" in e2 ? Math.round(e2.clientX + i2.scrollLeft) : null, o2 = "pageY" in e2 ? Math.round(e2.pageY) : "clientY" in e2 ? Math.round(e2.clientY + i2.scrollTop) : null;
    return a2 && (n2 = Ea(a2), r2 = null !== r2 ? r2 + Math.round(n2.x) : r2, o2 = null !== o2 ? o2 + Math.round(n2.y) : o2), [r2, o2];
  }
  function Wa(t2, e2, n2) {
    var a2, i2, r2, o2, u2, c2, l2 = Ki(e2), s2 = l2 && l2.contentDocument ? l2.contentDocument.documentElement : document.documentElement, d2 = n2.changedTouches, f2 = Dn(n2);
    if (d2) for (a2 = 0; a2 < d2.length; a2++) {
      switch (r2 = "clientX" in (i2 = d2[a2]) ? Math.round(i2.clientX + s2.scrollLeft) : null, o2 = "clientY" in i2 ? Math.round(i2.clientY + s2.scrollTop) : null, r2 = r2 && l2 ? r2 + Math.round(l2.offsetLeft) : r2, o2 = o2 && l2 ? o2 + Math.round(l2.offsetTop) : o2, u2 = "identifier" in i2 ? i2.identifier : void 0, t2) {
        case 17:
          0 === J.size && (B = true, G = u2), J.add(u2);
          break;
        case 18:
        case 20:
          J.delete(u2);
      }
      c2 = B && G === u2, null !== r2 && null !== o2 && Ha({ time: f2, event: t2, data: { target: pr(n2), x: r2, y: o2, id: u2, isPrimary: c2 } }), 20 !== t2 && 18 !== t2 || G === u2 && (B = false);
    }
  }
  function Ha(t2) {
    var e2, n2;
    switch (t2.event) {
      case 12:
      case 15:
      case 19:
        (n2 = (e2 = F.length) > 1 ? F[e2 - 2] : null) && (function(t3, e3) {
          var n3 = t3.data.x - e3.data.x, a2 = t3.data.y - e3.data.y, i2 = Math.sqrt(n3 * n3 + a2 * a2), r2 = e3.time - t3.time, o2 = e3.data.target === t3.data.target, u2 = void 0 === e3.data.id || e3.data.id === t3.data.id;
          return e3.event === t3.event && o2 && i2 < 20 && r2 < 25 && u2;
        })(n2, t2) && F.pop(), F.push(t2), Qn(V), V = Zn(qa, 500, t2.event);
        break;
      default:
        F.push(t2), qa(t2.event);
    }
  }
  function qa(t2) {
    Ir(vr.bind(this, t2));
  }
  function Ua() {
    F = [];
  }
  function za(t2, e2) {
    var n2 = 0, a2 = null, i2 = null;
    function r2() {
      var r3, o2, u2, c2 = this, l2 = [];
      for (r3 = 0; r3 < arguments.length; r3++) l2[r3] = arguments[r3];
      if (u2 = (o2 = performance.now()) - n2, 0 !== n2 && u2 < e2) {
        if (i2 = l2, a2) return;
        a2 = setTimeout((function() {
          n2 = performance.now(), t2.apply(c2, i2), i2 = null, a2 = null;
        }), e2 - u2);
      } else n2 = o2, t2.apply(this, l2);
    }
    return r2.cleanup = function() {
      a2 && (clearTimeout(a2), a2 = null, i2 = null);
    }, r2;
  }
  function Fa() {
    var t2 = document.documentElement;
    K = { width: t2 && "clientWidth" in t2 ? Math.min(t2.clientWidth, window.innerWidth) : window.innerWidth, height: t2 && "clientHeight" in t2 ? Math.min(t2.clientHeight, window.innerHeight) : window.innerHeight }, Q ? (Qn(Z), Z = Zn(Va, 500, 11)) : (vr(11), Q = true);
  }
  function Va(t2) {
    Ir(vr.bind(this, t2));
  }
  function Ba() {
    K = null, Qn(Z), $.cleanup();
  }
  function Ga(t2) {
    var e2, n2, a2, i2, r2, o2, u2, c2, l2, s2, d2, f2, h2, p2, g2, v2, m2;
    if (void 0 === t2 && (t2 = null), e2 = window, n2 = document.documentElement, a2 = t2 ? pr(t2) : n2) {
      if (a2 && a2.nodeType === Node.DOCUMENT_NODE && (e2 = (i2 = Ki(a2)) ? i2.contentWindow : e2, a2 = n2 = a2.documentElement), r2 = a2 === n2 && "pageXOffset" in e2 ? Math.round(e2.pageXOffset) : Math.round(a2.scrollLeft), o2 = a2 === n2 && "pageYOffset" in e2 ? Math.round(e2.pageYOffset) : Math.round(a2.scrollTop), u2 = window.innerWidth, d2 = (c2 = window.innerHeight) - (s2 = u2 > c2 ? 0.15 * c2 : 0.2 * c2), f2 = Ja(l2 = u2 / 3, s2), h2 = Ja(l2, d2), p2 = t2 && t2.isTrusted ? 1 : 0, g2 = { time: Dn(t2), event: 10, data: { target: a2, x: r2, y: o2, top: f2, bottom: h2, trust: p2 } }, null === t2 && 0 === r2 && 0 === o2 || null === r2 || null === o2) return et = f2, void (nt = h2);
      (m2 = (v2 = tt.length) > 1 ? tt[v2 - 2] : null) && (function(t3, e3) {
        var n3 = t3.data.x - e3.data.x, a3 = t3.data.y - e3.data.y;
        return n3 * n3 + a3 * a3 < 400 && e3.time - t3.time < 50;
      })(m2, g2) && tt.pop(), tt.push(g2), Qn(at), at = Zn(Ka, 500, 10);
    }
  }
  function Ja(t2, e2) {
    var n2, a2, i2;
    return "caretPositionFromPoint" in document ? i2 = null === (n2 = document.caretPositionFromPoint(t2, e2)) || void 0 === n2 ? void 0 : n2.offsetNode : "caretRangeFromPoint" in document && (i2 = null === (a2 = document.caretRangeFromPoint(t2, e2)) || void 0 === a2 ? void 0 : a2.startContainer), i2 || (i2 = document.elementFromPoint(t2, e2)), i2 && i2.nodeType === Node.TEXT_NODE && (i2 = i2.parentNode), i2;
  }
  function Ka(t2) {
    Ir(vr.bind(this, t2));
  }
  function Za() {
    var t2, e2, n2, a2;
    et && Ur(31, null === (t2 = null == (n2 = gr(et, null)) ? void 0 : n2.hash) || void 0 === t2 ? void 0 : t2.join(".")), nt && Ur(32, null === (e2 = null == (a2 = gr(nt, null)) ? void 0 : a2.hash) || void 0 === e2 ? void 0 : e2.join("."));
  }
  function Qa(t2) {
    var e2, n2 = (t2.nodeType === Node.DOCUMENT_NODE ? t2 : document).getSelection();
    null !== n2 && (null === n2.anchorNode && null === n2.focusNode || n2.anchorNode === n2.focusNode && n2.anchorOffset === n2.focusOffset || (e2 = rt.start ? rt.start : null, null !== ot && null !== rt.start && e2 !== n2.anchorNode && (Qn(ut), $a(21)), rt = { start: n2.anchorNode, startOffset: n2.anchorOffset, end: n2.focusNode, endOffset: n2.focusOffset }, ot = n2, Qn(ut), ut = Zn($a, 500, 21)));
  }
  function $a(t2) {
    Ir(vr.bind(this, t2));
  }
  function ti() {
    ot = null, rt = { start: 0, startOffset: 0, end: 0, endOffset: 0 };
  }
  function ei(t2) {
    ct.push({ time: Dn(t2), event: 39, data: { target: pr(t2) } }), Ir(vr.bind(this, 39));
  }
  function ni() {
    ct = [];
  }
  function ai(t2) {
    lt = { name: t2.type, persisted: t2.persisted ? 1 : 0 }, vr(26, Dn(t2)), Oo();
  }
  function ii() {
    lt = null;
  }
  function ri(t2) {
    if (void 0 === t2 && (t2 = null), "visibilityState" in document) {
      var e2 = "visible" === document.visibilityState ? 1 : 0;
      st = { visible: e2 }, vr(28, Dn(t2));
    }
  }
  function oi() {
    st = null;
  }
  function ui() {
    dt = null;
  }
  function ci(t2) {
    dt = { focused: t2 }, vr(50);
  }
  function li(t2) {
    t2 && t2.persisted && (_o(), Or(11, 0));
  }
  function si(t2) {
    xn.lean && xn.lite || null == t2 || (t2.__clr = t2.__clr || {}, t2.CSSStyleSheet && t2.CSSStyleSheet.prototype && (di(t2, "replace", 1), di(t2, "replaceSync", 2)));
  }
  function di(t2, e2, n2) {
    void 0 === t2.__clr[e2] && (t2.__clr[e2] = t2.CSSStyleSheet.prototype[e2], t2.CSSStyleSheet.prototype[e2] = function() {
      return bo() && wt.includes(this[gt]) && gi(Dn(), this[gt], n2, arguments[0]), t2.__clr[e2].apply(this, arguments);
    });
  }
  function fi() {
    si(window);
  }
  function hi(t2, e2) {
    var n2, a2, i2, r2, o2, u2, c2;
    if ((!xn.lean || !xn.lite) && (yt.includes(t2) || (yt.push(t2), t2.defaultView && si(t2.defaultView)), e2 = e2 || Dn(), null == t2 ? void 0 : t2.adoptedStyleSheets)) {
      for (n2 = [], a2 = 0, i2 = t2.adoptedStyleSheets; a2 < i2.length; a2++) (r2 = i2[a2])[gt] && wt.includes(r2[gt]) || (r2[gt] = io(), wt.push(r2[gt]), gi(e2, r2[gt], 0), gi(e2, r2[gt], 2, Ui(r2))), n2.push(r2[gt]);
      o2 = Bi(t2, true), vt[o2] || (vt[o2] = []), u2 = n2, c2 = vt[o2], u2.length === c2.length && u2.every((function(t3, e3) {
        return t3 === c2[e3];
      })) || ((function(t3, e3, n3, a3) {
        pt.push({ time: t3, event: 45, data: { id: e3, operation: 3, newIds: a3 } }), Si(45);
      })(e2, t2 == document ? -1 : Bi(t2), 0, n2), vt[o2] = n2, mt[o2] = e2);
    }
  }
  function pi() {
    pt = [], ht = [];
  }
  function gi(t2, e2, n2, a2) {
    ht.push({ time: t2, event: 46, data: { id: e2, operation: n2, cssRules: a2 } }), Si(46);
  }
  function vi() {
    bt = [];
  }
  function mi(t2, e2, n2, a2, i2, r2, o2) {
    bt.push({ time: t2, event: 44, data: { id: e2, operation: n2, keyFrames: a2, timing: i2, targetId: r2, timeline: o2 } }), Si(44);
  }
  function yi(t2) {
    var e2 = Animation.prototype[t2];
    "function" == typeof e2 && (Animation.prototype[t2] = function() {
      return wi(this, t2), e2.apply(this, arguments);
    });
  }
  function wi(t2, e2) {
    var n2, a2, i2, r2, o2;
    if (bo() && (a2 = (null == (n2 = t2.effect) ? void 0 : n2.target) ? Bi(n2.target) : null, n2 && null !== a2 && !n2.pseudoElement && n2.getKeyframes && n2.getTiming && (t2[Et] || (t2[Et] = io(), t2[Tt] = 0, i2 = n2.getKeyframes(), r2 = n2.getTiming(), mi(Dn(), t2[Et], 0, JSON.stringify(i2), JSON.stringify(r2), a2)), t2[Tt]++ < Mt))) {
      switch (o2 = null, e2) {
        case "play":
          o2 = 1;
          break;
        case "pause":
          o2 = 2;
          break;
        case "cancel":
          o2 = 3;
          break;
        case "finish":
          o2 = 4;
          break;
        case "commitStyles":
          o2 = 5;
      }
      o2 && mi(Dn(), t2[Et], o2);
    }
  }
  function bi(t2) {
    _t.has(t2) || (_t.add(t2), Nt.push(t2), Ir(Si.bind(this, 51)));
  }
  function ki() {
    Nt.length = 0;
  }
  function Si(t2, e2, n2) {
    return void 0 === e2 && (e2 = null), void 0 === n2 && (n2 = null), ta(this, void 0, void 0, (function() {
      var a2, i2, r2, o2, u2, c2, l2, s2, d2, f2, h2, p2, g2, v2, m2, y2, w2, b2, k2, S2, E2, T2, M2, N2, _2, O2, x2, I2, C2, D2, A2, P2;
      return ea(this, (function(R2) {
        switch (R2.label) {
          case 0:
            switch (a2 = n2 || Dn(), i2 = [a2, t2], t2) {
              case 8:
                return [3, 1];
              case 7:
                return [3, 2];
              case 45:
              case 46:
                return [3, 3];
              case 44:
                return [3, 4];
              case 5:
              case 6:
                return [3, 5];
              case 51:
                return [3, 12];
            }
            return [3, 13];
          case 1:
            return r2 = Ot, i2.push(r2.width, r2.height), Un(t2, r2.width, r2.height), kr(i2), [3, 13];
          case 2:
            for (o2 = 0, u2 = re; o2 < u2.length; o2++) c2 = u2[o2], (i2 = [c2.time, 7]).push(c2.data.id, c2.data.interaction, c2.data.visibility, c2.data.name), kr(i2, false);
            return hr(), [3, 13];
          case 3:
            for (l2 = 0, s2 = pt; l2 < s2.length; l2++) g2 = s2[l2], (i2 = [g2.time, g2.event]).push(g2.data.id, g2.data.operation, g2.data.newIds), kr(i2);
            for (d2 = 0, f2 = ht; d2 < f2.length; d2++) g2 = f2[d2], (i2 = [g2.time, g2.event]).push(g2.data.id, g2.data.operation, g2.data.cssRules), kr(i2, false);
            return pi(), [3, 13];
          case 4:
            for (h2 = 0, p2 = bt; h2 < p2.length; h2++) g2 = p2[h2], (i2 = [g2.time, g2.event]).push(g2.data.id, g2.data.operation, g2.data.keyFrames, g2.data.timing, g2.data.timeline, g2.data.targetId), kr(i2);
            return vi(), [3, 13];
          case 5:
            if (2 === Dr(e2)) return [3, 13];
            if (!((v2 = ar()).length > 0)) return [3, 11];
            m2 = 0, y2 = v2, R2.label = 6;
          case 6:
            return m2 < y2.length ? (w2 = y2[m2], 0 !== (b2 = Dr(e2)) ? [3, 8] : [4, Rr(e2)]) : [3, 10];
          case 7:
            b2 = R2.sent(), R2.label = 8;
          case 8:
            if (2 === b2) return [3, 10];
            for (k2 = w2.data, S2 = w2.metadata.active, E2 = w2.metadata.suspend, T2 = w2.metadata.privacy, M2 = Pn(k2.tag, T2), N2 = 0, _2 = S2 ? ["tag", "attributes", "value"] : ["tag"]; N2 < _2.length; N2++) if (k2[O2 = _2[N2]] || "" === k2[O2]) switch (O2) {
              case "tag":
                x2 = Ei(w2), I2 = M2 ? -1 : 1, i2.push(w2.id * I2), w2.parent && S2 && (i2.push(w2.parent), w2.previous && i2.push(w2.previous)), i2.push(E2 ? "*M" : k2[O2]), x2 && 2 === x2.length && i2.push("#" + x2[0].toString(36) + "." + x2[1].toString(36));
                break;
              case "attributes":
                for (C2 in k2[O2]) void 0 !== k2[O2][C2] && i2.push(Ti(C2, k2[O2][C2], T2, k2.tag));
                break;
              case "value":
                ba(w2.metadata.fraud, w2.id, k2[O2]), i2.push(Rn(k2[O2], k2.tag, T2, M2));
            }
            R2.label = 9;
          case 9:
            return m2++, [3, 6];
          case 10:
            6 === t2 && Fn(a2), kr((function(t3) {
              var e3, n3, a3, i3 = [], r3 = {}, o3 = 0, u3 = null;
              for (e3 = 0; e3 < t3.length; e3++) "string" == typeof t3[e3] ? (a3 = r3[n3 = t3[e3]] || -1) >= 0 ? u3 ? u3.push(a3) : (u3 = [a3], i3.push(u3), o3++) : (u3 = null, i3.push(n3), r3[n3] = o3++) : (u3 = null, i3.push(t3[e3]), o3++);
              return i3;
            })(i2), !xn.lean), R2.label = 11;
          case 11:
            return [3, 13];
          case 12:
            for (D2 = 0, A2 = Nt; D2 < A2.length; D2++) P2 = A2[D2], kr([a2, 51, P2]);
            return ki(), [3, 13];
          case 13:
            return [2];
        }
      }));
    }));
  }
  function Ei(t2) {
    if (null !== t2.metadata.size && 0 === t2.metadata.size.length) {
      var e2 = tr(t2.id);
      if (e2) return [Math.floor(100 * e2.offsetWidth), Math.floor(100 * e2.offsetHeight)];
    }
    return t2.metadata.size;
  }
  function Ti(t2, e2, n2, a2) {
    return "href" === t2 && "LINK" === a2 ? t2 + "=" + e2 : t2 + "=" + Rn(e2, 0 === t2.indexOf("data-") ? "data-" : t2, n2);
  }
  function Mi() {
    Ot = null;
  }
  function Ni() {
    var t2 = document.body, e2 = document.documentElement, n2 = t2 ? t2.clientWidth : null, a2 = t2 ? t2.scrollWidth : null, i2 = t2 ? t2.offsetWidth : null, r2 = e2 ? e2.clientWidth : null, o2 = e2 ? e2.scrollWidth : null, u2 = e2 ? e2.offsetWidth : null, c2 = Math.max(n2, a2, i2, r2, o2, u2), l2 = t2 ? t2.clientHeight : null, s2 = t2 ? t2.scrollHeight : null, d2 = t2 ? t2.offsetHeight : null, f2 = e2 ? e2.clientHeight : null, h2 = e2 ? e2.scrollHeight : null, p2 = e2 ? e2.offsetHeight : null, g2 = Math.max(l2, s2, d2, f2, h2, p2);
    null !== Ot && c2 === Ot.width && g2 === Ot.height || null === c2 || null === g2 || (Ot = { width: c2, height: g2 }, Si(8));
  }
  function _i(t2, e2, n2, a2) {
    return ta(this, void 0, void 0, (function() {
      var i2, r2, o2, u2, c2;
      return ea(this, (function(l2) {
        switch (l2.label) {
          case 0:
            i2 = [t2], l2.label = 1;
          case 1:
            if (!(i2.length > 0)) return [3, 4];
            for (r2 = i2.shift(), o2 = r2.firstChild; o2; ) i2.push(o2), o2 = o2.nextSibling;
            return 0 !== (u2 = Dr(e2)) ? [3, 3] : [4, Rr(e2)];
          case 2:
            u2 = l2.sent(), l2.label = 3;
          case 3:
            return 2 === u2 ? [3, 4] : ((c2 = Wi(r2, n2, a2)) && i2.push(c2), [3, 1]);
          case 4:
            return [2];
        }
      }));
    }));
  }
  function Oi() {
    xt = /* @__PURE__ */ new Set(), Dt = [], At = null, Rt = 0, Lt = {}, jt = /* @__PURE__ */ new WeakMap(), Li(window);
  }
  function xi(t2) {
    var e2 = Dn();
    !(function(t3, e3) {
      var n2, a2;
      6 in y ? e3 - (a2 = (n2 = y[6])[n2.length - 1])[0] > 100 ? y[6].push([e3, 0]) : a2[1] = e3 - a2[0] : y[6] = [[e3, 0]];
    })(0, e2), It.push({ time: e2, mutations: t2 }), Ir(Ci, 1).then((function() {
      Zn(Ni), lo(lr)();
    }));
  }
  function Ii(t2, e2, n2, a2) {
    return ta(this, void 0, void 0, (function() {
      var i2, r2, o2;
      return ea(this, (function(u2) {
        switch (u2.label) {
          case 0:
            return 0 !== (i2 = Dr(t2)) ? [3, 2] : [4, Rr(t2)];
          case 1:
            i2 = u2.sent(), u2.label = 2;
          case 2:
            if (2 === i2) return [2];
            switch (r2 = e2.target, o2 = xn.throttleDom ? (function(t3, e3, n3, a3) {
              var i3, r3, o3, u3, c2, l2 = t3.target ? er(t3.target.parentNode) : null;
              return l2 && "HTML" !== l2.data.tag && (i3 = a3 > Rt, o3 = (r3 = er(t3.target)) && r3.selector ? r3.selector.join() : t3.target.nodeName, u3 = [l2.selector ? l2.selector.join() : "", o3, t3.attributeName, Di(t3.addedNodes), Di(t3.removedNodes)].join(), Lt[u3] = u3 in Lt ? Lt[u3] : [0, n3], c2 = Lt[u3], false === i3 && c2[0] >= 10 && Ai(c2[2], 2, e3, a3), c2[0] = i3 ? c2[1] === n3 ? c2[0] : c2[0] + 1 : 1, c2[1] = n3, c2[0] >= 10) ? (c2[2] = t3.removedNodes, n3 > a3 + 3e3 ? t3.type : (Ct[u3] = { mutation: t3, timestamp: a3 }, "throttle")) : t3.type;
            })(e2, t2, n2, a2) : e2.type, o2 && r2 && r2.ownerDocument && Vi(r2.ownerDocument), o2 && r2 && r2.nodeType == Node.DOCUMENT_FRAGMENT_NODE && r2.host && Vi(r2), o2) {
              case "attributes":
                Yt.includes(e2.attributeName) || Wi(r2, 3, a2);
                break;
              case "characterData":
                Wi(r2, 4, a2);
                break;
              case "childList":
                Ai(e2.addedNodes, 1, t2, a2), Ai(e2.removedNodes, 2, t2, a2);
            }
            return [2];
        }
      }));
    }));
  }
  function Ci() {
    return ta(this, void 0, void 0, (function() {
      var t2, e2, n2, a2, i2, r2, o2, u2, c2, l2, s2;
      return ea(this, (function(d2) {
        switch (d2.label) {
          case 0:
            Ar(t2 = { id: Jr(), cost: 3 }), d2.label = 1;
          case 1:
            if (!(It.length > 0)) return [3, 7];
            e2 = It.shift(), n2 = Dn(), a2 = 0, i2 = e2.mutations, d2.label = 2;
          case 2:
            return a2 < i2.length ? (r2 = i2[a2], [4, Ii(t2, r2, n2, e2.time)]) : [3, 5];
          case 3:
            d2.sent(), d2.label = 4;
          case 4:
            return a2++, [3, 2];
          case 5:
            return [4, Si(6, t2, e2.time)];
          case 6:
            return d2.sent(), [3, 1];
          case 7:
            o2 = false, u2 = 0, c2 = Object.keys(Ct), d2.label = 8;
          case 8:
            return u2 < c2.length ? (l2 = c2[u2], s2 = Ct[l2], delete Ct[l2], [4, Ii(t2, s2.mutation, Dn(), s2.timestamp)]) : [3, 11];
          case 9:
            d2.sent(), o2 = true, d2.label = 10;
          case 10:
            return u2++, [3, 8];
          case 11:
            return Object.keys(Ct).length > 0 && (Pt && Qn(Pt), Pt = Zn((function() {
              Ir(Ci, 1);
            }), 33)), 0 === Object.keys(Ct).length && o2 ? [4, Si(6, t2, Dn())] : [3, 13];
          case 12:
            d2.sent(), d2.label = 13;
          case 13:
            return (function() {
              var t3, e3, n3, a3 = Dn();
              for (Object.keys(Lt).length > 1e4 && (Lt = {}, Gn(38)), t3 = 0, e3 = Object.keys(Lt); t3 < e3.length; t3++) n3 = e3[t3], a3 > Lt[n3][1] + 3e4 && delete Lt[n3];
            })(), Pr(t2), [2];
        }
      }));
    }));
  }
  function Di(t2) {
    var e2, n2 = [];
    for (e2 = 0; t2 && e2 < t2.length; e2++) n2.push(t2[e2].nodeName);
    return n2.join();
  }
  function Ai(t2, e2, n2, a2) {
    return ta(this, void 0, void 0, (function() {
      var i2, r2, o2, u2;
      return ea(this, (function(c2) {
        switch (c2.label) {
          case 0:
            i2 = t2 ? t2.length : 0, r2 = 0, c2.label = 1;
          case 1:
            return r2 < i2 ? (o2 = t2[r2], 1 !== e2 ? [3, 2] : (_i(o2, n2, e2, a2), [3, 5])) : [3, 6];
          case 2:
            return 0 !== (u2 = Dr(n2)) ? [3, 4] : [4, Rr(n2)];
          case 3:
            u2 = c2.sent(), c2.label = 4;
          case 4:
            if (2 === u2) return [3, 6];
            Wi(o2, e2, a2), c2.label = 5;
          case 5:
            return r2++, [3, 1];
          case 6:
            return [2];
        }
      }));
    }));
  }
  function Pi(t2) {
    return Dt.includes(t2) || Dt.push(t2), At && Qn(At), At = Zn((function() {
      !(function() {
        var t3, e2, n2, a2;
        for (t3 = 0, e2 = Dt; t3 < e2.length; t3++) if (n2 = e2[t3]) {
          if ((a2 = n2.nodeType === Node.DOCUMENT_FRAGMENT_NODE) && nr(n2)) continue;
          Ri(n2, a2 ? "childList" : "characterData");
        }
        Dt = [];
      })();
    }), 33), t2;
  }
  function Ri(t2, e2) {
    lo(xi)([{ addedNodes: [t2], attributeName: null, attributeNamespace: null, nextSibling: null, oldValue: null, previousSibling: null, removedNodes: [], target: t2, type: e2 }]);
  }
  function Li(t2) {
    if (null != t2 && (t2.__clr = t2.__clr || {}, ji(t2, "CSSStyleSheet", "InsertRule", "insertRule", (function() {
      return this.ownerNode;
    })), ji(t2, "CSSStyleSheet", "DeleteRule", "deleteRule", (function() {
      return this.ownerNode;
    })), ji(t2, "CSSMediaRule", "MediaInsertRule", "insertRule", (function() {
      return this.parentStyleSheet.ownerNode;
    })), ji(t2, "CSSMediaRule", "MediaDeleteRule", "deleteRule", (function() {
      return this.parentStyleSheet.ownerNode;
    })), "Element" in t2 && t2.Element && t2.Element.prototype && void 0 === t2.__clr.AttachShadow)) {
      t2.__clr.AttachShadow = t2.Element.prototype.attachShadow;
      try {
        t2.Element.prototype.attachShadow = function() {
          return bo() ? Pi(t2.__clr.AttachShadow.apply(this, arguments)) : t2.__clr.AttachShadow.apply(this, arguments);
        };
      } catch (e2) {
        t2.__clr.AttachShadow = null;
      }
    }
  }
  function ji(t2, e2, n2, a2, i2) {
    e2 in t2 && t2[e2] && t2[e2].prototype && void 0 === t2.__clr[n2] && (t2.__clr[n2] = t2[e2].prototype[a2], t2[e2].prototype[a2] = function() {
      return bo() && Pi(i2.call(this)), t2.__clr[n2].apply(this, arguments);
    });
  }
  function Yi(t2) {
    var e2, n2, a2, i2;
    for (e2 = 0, n2 = Object.keys(t2); e2 < n2.length; e2++) {
      if (i2 = t2[a2 = n2[e2]], "@type" === a2 && "string" == typeof i2) switch (i2 = (i2 = i2.toLowerCase()).includes("article") || i2.includes("posting") ? "article" : i2) {
        case "article":
        case "recipe":
          Ur(5, t2[a2]), Ur(8, t2.creator), Ur(18, t2.headline);
          break;
        case "product":
          Ur(5, t2[a2]), Ur(10, t2.name), Ur(12, t2.sku), t2.brand && Ur(6, t2.brand.name);
          break;
        case "aggregaterating":
          t2.ratingValue && (Kn(11, Xi(t2.ratingValue, 100)), Kn(18, Xi(t2.bestRating)), Kn(19, Xi(t2.worstRating))), Kn(12, Xi(t2.ratingCount)), Kn(17, Xi(t2.reviewCount));
          break;
        case "offer":
          Ur(7, t2.availability), Ur(14, t2.itemCondition), Ur(13, t2.priceCurrency), Ur(12, t2.sku), Kn(13, Xi(t2.price));
          break;
        case "brand":
          Ur(6, t2.name);
      }
      null !== i2 && "object" == typeof i2 && Yi(i2);
    }
  }
  function Xi(t2, e2) {
    if (void 0 === e2 && (e2 = 1), null !== t2) switch (typeof t2) {
      case "number":
        return Math.round(t2 * e2);
      case "string":
        return Math.round(parseFloat(t2.replace(Xt, "")) * e2);
    }
    return null;
  }
  function Wi(t2, e2, n2) {
    var a2, i2, r2, o2, u2, c2, l2, s2, d2, f2, h2, p2, g2, v2, m2, y2, w2, b2, k2, S2, E2, T2, M2, N2, _2 = null;
    if (2 === e2 && false === nr(t2)) return _2;
    switch (0 !== e2 && t2.nodeType === Node.TEXT_NODE && t2.parentElement && "STYLE" === t2.parentElement.tagName && (t2 = t2.parentNode), i2 = nr(t2) ? Ji : Gi, r2 = t2.parentElement ? t2.parentElement : null, o2 = t2.ownerDocument !== document, t2.nodeType) {
      case Node.DOCUMENT_TYPE_NODE:
        i2(t2, r2 = o2 && t2.parentNode ? Ki(t2.parentNode) : r2, { tag: (o2 ? "iframe:" : "") + "*D", attributes: { name: (u2 = t2).name ? u2.name : "HTML", publicId: u2.publicId, systemId: u2.systemId } }, e2);
        break;
      case Node.DOCUMENT_NODE:
        t2 === document && Vi(document), hi(t2, n2), Hi(t2);
        break;
      case Node.DOCUMENT_FRAGMENT_NODE:
        (c2 = t2).host && (Vi(c2), "function" == typeof c2.constructor && c2.constructor.toString().includes("[native code]") ? (Hi(c2), l2 = { tag: "*S", attributes: { style: "" } }, i2(t2, c2.host, l2, e2)) : i2(t2, c2.host, { tag: "*P", attributes: {} }, e2), hi(t2, n2));
        break;
      case Node.TEXT_NODE:
        r2 = r2 || t2.parentNode, (i2 === Ji || r2 && nr(r2) && "STYLE" !== r2.tagName && "NOSCRIPT" !== r2.tagName) && i2(t2, r2, { tag: "*T", value: t2.nodeValue }, e2);
        break;
      case Node.ELEMENT_NODE:
        switch (d2 = (s2 = t2).tagName, f2 = (function(t3) {
          var e3, n3, a3 = {}, i3 = t3.attributes;
          if (i3 && i3.length > 0) for (e3 = 0; e3 < i3.length; e3++) n3 = i3[e3].name, Wt.includes(n3.toLowerCase()) || (a3[n3] = i3[e3].value);
          return "INPUT" === t3.tagName && !("value" in a3) && t3.value && (a3.value = t3.value), a3;
        })(s2), r2 = t2.parentElement ? t2.parentElement : t2.parentNode ? t2.parentNode : null, "http://www.w3.org/2000/svg" === s2.namespaceURI && (d2 = "svg:" + d2), d2) {
          case "HTML":
            i2(t2, r2 = o2 && r2 ? Ki(r2) : r2, { tag: (o2 ? "iframe:" : "") + d2, attributes: f2 }, e2);
            break;
          case "SCRIPT":
            if ("type" in f2 && "application/ld+json" === f2.type) try {
              Yi(JSON.parse(s2.text.replace(Ht, "")));
            } catch (t3) {
            }
            break;
          case "NOSCRIPT":
            i2(t2, r2, { tag: d2, attributes: {}, value: "" }, e2);
            break;
          case "META":
            if ((h2 = "property" in f2 ? "property" : "name" in f2 ? "name" : null) && "content" in f2) switch (p2 = f2.content, f2[h2]) {
              case "og:title":
                Ur(20, p2);
                break;
              case "og:type":
                Ur(19, p2);
                break;
              case "generator":
                Ur(21, p2);
            }
            break;
          case "HEAD":
            g2 = { tag: d2, attributes: f2 }, v2 = o2 && (null === (a2 = t2.ownerDocument) || void 0 === a2 ? void 0 : a2.location) ? t2.ownerDocument.location : location, g2.attributes["*B"] = v2.protocol + "//" + v2.host + v2.pathname, i2(t2, r2, g2, e2);
            break;
          case "BASE":
            (m2 = er(t2.parentElement)) && ((y2 = document.createElement("a")).href = f2.href, m2.data.attributes["*B"] = y2.protocol + "//" + y2.host + y2.pathname);
            break;
          case "STYLE":
            i2(t2, r2, { tag: d2, attributes: f2, value: (T2 = s2, M2 = T2.textContent ? T2.textContent.trim() : "", N2 = T2.dataset ? Object.keys(T2.dataset).length : 0, (0 === M2.length || N2 > 0 || T2.id.length > 0) && (M2 = Ui(T2.sheet)), M2) }, e2);
            break;
          case "IFRAME":
            b2 = { tag: d2, attributes: f2 }, (function(t3) {
              var e3, n3 = false;
              if (t3.nodeType === Node.ELEMENT_NODE && "IFRAME" === t3.tagName) {
                e3 = t3;
                try {
                  e3.contentDocument && (ee.set(e3.contentDocument, e3), ne.set(e3, { doc: e3.contentDocument, win: e3.contentWindow }), n3 = true);
                } catch (t4) {
                }
              }
              return n3;
            })(w2 = t2) && ((function(t3) {
              false === nr(t3) && so(t3, "load", Ri.bind(this, t3, "childList"), true);
            })(w2), b2.attributes["*O"] = "true", w2.contentDocument && w2.contentWindow && "loading" !== w2.contentDocument.readyState && (_2 = w2.contentDocument)), 2 === e2 && qi(w2), i2(t2, r2, b2, e2);
            break;
          case "LINK":
            if (Ke && "stylesheet" === f2.rel) {
              for (k2 in Object.keys(document.styleSheets)) if ((S2 = document.styleSheets[k2]).ownerNode == s2) {
                i2(t2, r2, { tag: "STYLE", attributes: f2, value: Ui(S2) }, e2);
                break;
              }
              break;
            }
            i2(t2, r2, { tag: d2, attributes: f2 }, e2);
            break;
          case "VIDEO":
          case "AUDIO":
          case "SOURCE":
            "src" in f2 && f2.src.startsWith("data:") && (f2.src = ""), i2(t2, r2, { tag: d2, attributes: f2 }, e2);
            break;
          default:
            !(function(t3) {
              var e3;
              (null === (e3 = window.customElements) || void 0 === e3 ? void 0 : e3.get) && window.customElements.get(t3) && bi(t3);
            })(s2.localName), E2 = { tag: d2, attributes: f2 }, s2.shadowRoot && (_2 = s2.shadowRoot), i2(t2, r2, E2, e2);
        }
    }
    return _2;
  }
  function Hi(t2) {
    nr(t2) || po(t2) || ((function(t3) {
      var e2, n2;
      try {
        (n2 = (e2 = In("MutationObserver")) in window ? new window[e2](lo(xi)) : null) && (n2.observe(t3, { attributes: true, childList: true, characterData: true, subtree: true }), jt.set(t3, n2), xt.add(n2)), t3.defaultView && Li(t3.defaultView);
      } catch (t4) {
        Or(2, 0, t4 ? t4.name : null);
      }
    })(t2), (function(t3) {
      !(function(t4) {
        var e2 = Ki(t4);
        so(e2 ? e2.contentWindow : t4 === document ? window : t4, "scroll", it, true);
      })(t3), t3.nodeType === Node.DOCUMENT_NODE && ((function(t4) {
        so(t4, "click", Ta.bind(this, 9, t4), true), so(t4, "contextmenu", Ta.bind(this, 48, t4), true);
      })(t3), (function(t4) {
        so(t4, "cut", Ia.bind(this, 0), true), so(t4, "copy", Ia.bind(this, 1), true), so(t4, "paste", Ia.bind(this, 2), true);
      })(t3), La(t3), (function(t4) {
        so(t4, "input", Da, true), so(t4, "keydown", Aa, true);
      })(t3), (function(t4) {
        so(t4, "selectstart", Qa.bind(this, t4), true), so(t4, "selectionchange", Qa.bind(this, t4), true);
      })(t3), (function(t4) {
        so(t4, "change", ka, true);
      })(t3), (function(t4) {
        so(t4, "submit", ei, true);
      })(t3));
    })(t2));
  }
  function qi(t2) {
    ho(t2);
    var e2, n2, a2, i2 = (a2 = t2, (ne.has(a2) ? ne.get(a2) : null) || {}), r2 = i2.doc, o2 = void 0 === r2 ? null : r2, u2 = i2.win, c2 = void 0 === u2 ? null : u2;
    c2 && ho(c2), o2 && (ho(o2), e2 = o2, (n2 = jt.get(e2)) && (n2.disconnect(), xt.delete(n2), jt.delete(e2)), (function(t3, e3) {
      ne.delete(t3), ee.delete(e3);
    })(t2, o2));
  }
  function Ui(t2) {
    var e2, n2 = "", a2 = null;
    try {
      a2 = t2 ? t2.cssRules : [];
    } catch (t3) {
      if (Or(1, 1, t3 ? t3.name : null), t3 && "SecurityError" !== t3.name) throw t3;
    }
    if (null !== a2) for (e2 = 0; e2 < a2.length; e2++) n2 += a2[e2].cssText;
    return n2;
  }
  function zi(t2) {
    var e2, n2;
    if (!t2) return false;
    if (qt.some((function(e3) {
      return t2.toLowerCase().includes(e3);
    }))) return false;
    for (e2 = 0; e2 < t2.length; e2++) if ((n2 = t2.charCodeAt(e2)) >= 48 && n2 <= 57) return false;
    return true;
  }
  function Fi() {
    Ut = 1, Ft = [], Vt = [], Bt = {}, Gt = [], Jt = [], Kt = A, Zt = R, Qt = P, $t = L, zt = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new WeakMap(), ee = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakMap(), ae = /* @__PURE__ */ new WeakMap(), ie = /* @__PURE__ */ new WeakMap();
  }
  function Vi(t2, e2) {
    void 0 === e2 && (e2 = false);
    try {
      e2 && xn.unmask.forEach((function(t3) {
        return t3.includes("!") ? Gt.push(t3.substr(1)) : Jt.push(t3);
      })), "querySelectorAll" in t2 && (xn.regions.forEach((function(e3) {
        return t2.querySelectorAll(e3[1]).forEach((function(t3) {
          return ur(t3, "" + e3[0]);
        }));
      })), xn.mask.forEach((function(e3) {
        return t2.querySelectorAll(e3).forEach((function(t3) {
          return ae.set(t3, 3);
        }));
      })), xn.checksum.forEach((function(e3) {
        return t2.querySelectorAll(e3[1]).forEach((function(t3) {
          return ie.set(t3, e3[0]);
        }));
      })), Jt.forEach((function(e3) {
        return t2.querySelectorAll(e3).forEach((function(t3) {
          return ae.set(t3, 0);
        }));
      })));
    } catch (t3) {
      Or(5, 1, t3 ? t3.name : null);
    }
  }
  function Bi(t2, e2) {
    if (void 0 === e2 && (e2 = false), null === t2) return null;
    var n2 = te.get(t2);
    return !n2 && e2 && (n2 = Ut++, te.set(t2, n2)), n2 || null;
  }
  function Gi(t2, e2, n2, a2) {
    var i2, r2, o2, u2, c2, l2, s2 = e2 ? Bi(e2) : null;
    (e2 && s2 || null != t2.host || t2.nodeType === Node.DOCUMENT_TYPE_NODE) && (i2 = Bi(t2, true), r2 = rr(t2), o2 = null, u2 = cr(t2) ? i2 : null, c2 = ie.has(t2) ? ie.get(t2) : null, l2 = xn.content ? 1 : 3, s2 >= 0 && Ft[s2] && ((o2 = Ft[s2]).children.push(i2), u2 = null === u2 ? o2.region : u2, c2 = null === c2 ? o2.metadata.fraud : c2, l2 = o2.metadata.privacy), n2.attributes && "data-clarity-region" in n2.attributes && (ur(t2, n2.attributes["data-clarity-region"]), u2 = i2), zt.set(i2, t2), Ft[i2] = { id: i2, parent: s2, previous: r2, children: [], data: n2, selector: null, hash: null, region: u2, metadata: { active: true, suspend: false, privacy: l2, position: null, fraud: c2, size: null } }, (function(t3, e3, n3) {
      var a3, i3, r3, o3, u3, c3, l3, s3, d2 = e3.data, f2 = e3.metadata, h2 = f2.privacy, p2 = d2.attributes || {}, g2 = d2.tag.toUpperCase();
      switch (true) {
        case $t.includes(g2):
          i3 = p2.type, r3 = "", o3 = ["class", "style"], Object.keys(p2).filter((function(t4) {
            return !o3.includes(t4);
          })).forEach((function(t4) {
            return r3 += p2[t4].toLowerCase();
          })), u3 = Zt.some((function(t4) {
            return r3.includes(t4);
          })), f2.privacy = "INPUT" === g2 && Qt.includes(i3) ? h2 : u3 ? 4 : 2;
          break;
        case "data-clarity-mask" in p2:
          f2.privacy = 3;
          break;
        case "data-clarity-unmask" in p2:
          f2.privacy = 0;
          break;
        case ae.has(t3):
          f2.privacy = ae.get(t3);
          break;
        case ie.has(t3):
          f2.privacy = 2;
          break;
        case "*T" === g2:
          c3 = n3 && n3.data ? n3.data.tag : "", l3 = n3 && n3.selector ? n3.selector[1] : "", s3 = ["STYLE", "TITLE", "svg:style"], f2.privacy = s3.includes(c3) || Gt.some((function(t4) {
            return l3.includes(t4);
          })) ? 0 : h2;
          break;
        case 1 === h2:
          f2.privacy = (function(t4, e4, n4) {
            return t4 && e4.some((function(e5) {
              return t4.includes(e5);
            })) ? 2 : n4.privacy;
          })(p2.class, Kt, f2);
          break;
        case "IMG" === g2:
          (null === (a3 = p2.src) || void 0 === a3 ? void 0 : a3.startsWith("blob:")) && (f2.privacy = 3);
      }
    })(t2, Ft[i2], o2), Qi(Ft[i2]), (function(t3) {
      if ("IMG" === t3.data.tag && 3 === t3.metadata.privacy) {
        var e3 = tr(t3.id);
        !e3 || e3.complete && 0 !== e3.naturalWidth || so(e3, "load", (function() {
          e3.setAttribute("data-clarity-loaded", "" + io());
        })), t3.metadata.size = [];
      }
    })(Ft[i2]), or(i2, a2));
  }
  function Ji(t2, e2, n2, a2) {
    var i2, r2, o2, u2, c2, l2 = Bi(t2), s2 = e2 ? Bi(e2) : null, d2 = rr(t2), f2 = false, h2 = false;
    if (l2 in Ft) {
      for (c2 in (i2 = Ft[l2]).metadata.active = true, i2.previous !== d2 && (f2 = true, i2.previous = d2), i2.parent !== s2 && (f2 = true, r2 = i2.parent, i2.parent = s2, null !== s2 && s2 >= 0 ? (o2 = null === d2 ? 0 : Ft[s2].children.indexOf(d2) + 1, Ft[s2].children.splice(o2, 0, l2), i2.region = cr(t2) ? l2 : Ft[s2].region) : (function(t3, e3) {
        if (t3 in Ft) {
          var n3 = Ft[t3];
          n3.metadata.active = false, n3.parent = null, or(t3, e3), ir(t3);
        }
      })(l2, a2), null !== r2 && r2 >= 0 && (u2 = Ft[r2].children.indexOf(l2)) >= 0 && Ft[r2].children.splice(u2, 1), h2 = true), n2) Zi(i2.data, n2, c2) && (f2 = true, i2.data[c2] = n2[c2]);
      Qi(i2), or(l2, a2, f2, h2);
    }
  }
  function Ki(t2) {
    var e2 = t2.nodeType === Node.DOCUMENT_NODE ? t2 : null;
    return e2 && ee.has(e2) ? ee.get(e2) : null;
  }
  function Zi(t2, e2, n2) {
    var a2;
    if ("object" == typeof t2[n2] && "object" == typeof e2[n2]) {
      for (a2 in t2[n2]) if (t2[n2][a2] !== e2[n2][a2]) return true;
      for (a2 in e2[n2]) if (e2[n2][a2] !== t2[n2][a2]) return true;
      return false;
    }
    return t2[n2] !== e2[n2];
  }
  function Qi(t2) {
    var e2 = t2.parent && t2.parent in Ft ? Ft[t2.parent] : null, n2 = e2 ? e2.selector : null, a2 = t2.data, i2 = (function(t3, e3) {
      var n3, a3;
      for (e3.metadata.position = 1, n3 = t3 ? t3.children.indexOf(e3.id) : -1; n3-- > 0; ) if (a3 = Ft[t3.children[n3]], e3.data.tag === a3.data.tag) {
        e3.metadata.position = a3.metadata.position + 1;
        break;
      }
      return e3.metadata.position;
    })(e2, t2), r2 = (function(t3) {
      var e3, n3, a3, i3 = t3.attributes, r3 = t3.prefix ? t3.prefix[1] : null, o3 = ":nth-of-type(" + t3.position + ")";
      switch (t3.tag) {
        case "STYLE":
        case "TITLE":
        case "LINK":
        case "META":
        case "*T":
        case "*D":
          return "";
        case "HTML":
          return "HTML";
        default:
          return null === r3 ? "" : (r3 += ">", t3.tag = 0 === t3.tag.indexOf("svg:") ? t3.tag.substr("svg:".length) : t3.tag, e3 = r3 + t3.tag + o3, n3 = "id" in i3 && i3.id.length > 0 ? i3.id : null, a3 = "BODY" !== t3.tag && "class" in i3 && i3.class.length > 0 ? i3.class.trim().split(/\s+/).filter((function(t4) {
            return zi(t4);
          })).join(".") : null, a3 && a3.length > 0 && (e3 = r3 + t3.tag + "." + a3 + o3), e3 = n3 && zi(n3) ? (function(t4) {
            var e4 = t4.lastIndexOf("*S"), n4 = t4.lastIndexOf("iframe:HTML"), a4 = Math.max(e4, n4);
            return a4 < 0 ? "" : t4.substring(0, t4.indexOf(">", a4) + 1);
          })(r3) + "#" + n3 : e3, e3);
      }
    })({ id: t2.id, tag: a2.tag, prefix: n2, position: i2, attributes: a2.attributes }), o2 = r2 ? An(r2) : null;
    t2.selector = [null, r2], t2.hash = [null, o2], o2 && (Bt[o2] = t2.id);
  }
  function $i(t2) {
    var e2 = (function(t3) {
      return t3 in Bt ? Bt[t3] : null;
    })(t2), n2 = tr(e2);
    return null !== n2 && null !== n2.textContent ? n2.textContent.substr(0, 25) : "";
  }
  function tr(t2) {
    return zt.has(t2) ? zt.get(t2) : null;
  }
  function er(t2) {
    var e2 = Bi(t2);
    return e2 in Ft ? Ft[e2] : null;
  }
  function nr(t2) {
    return zt.has(Bi(t2));
  }
  function ar() {
    var t2, e2, n2, a2 = [];
    for (t2 = 0, e2 = Vt; t2 < e2.length; t2++) (n2 = e2[t2]) in Ft && a2.push(Ft[n2]);
    return Vt = [], a2;
  }
  function ir(t2) {
    var e2, n2, a2, i2 = zt.get(t2);
    if ((null == i2 ? void 0 : i2.nodeType) !== Node.DOCUMENT_FRAGMENT_NODE && (i2 && (null == i2 ? void 0 : i2.nodeType) === Node.ELEMENT_NODE && "IFRAME" === i2.tagName && qi(i2), zt.delete(t2), (e2 = t2 in Ft ? Ft[t2] : null) && e2.children)) for (n2 = 0, a2 = e2.children; n2 < a2.length; n2++) ir(a2[n2]);
  }
  function rr(t2) {
    for (var e2 = null; null === e2 && t2.previousSibling; ) e2 = Bi(t2.previousSibling), t2 = t2.previousSibling;
    return e2;
  }
  function or(t2, e2, n2, a2) {
    if (void 0 === n2 && (n2 = true), void 0 === a2 && (a2 = false), !xn.lean || !xn.lite) {
      var i2 = Vt.indexOf(t2);
      i2 >= 0 && 1 === e2 && a2 ? (Vt.splice(i2, 1), Vt.push(t2)) : -1 === i2 && n2 && Vt.push(t2);
    }
  }
  function ur(t2, e2) {
    false === oe.has(t2) && (oe.set(t2, e2), (se = null === se && le ? new IntersectionObserver(sr, { threshold: [0, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }) : se) && t2 && t2.nodeType === Node.ELEMENT_NODE && se.observe(t2));
  }
  function cr(t2) {
    return oe && oe.has(t2);
  }
  function lr() {
    var t2, e2, n2, a2, i2 = [];
    for (t2 = 0, e2 = ce; t2 < e2.length; t2++) (a2 = Bi((n2 = e2[t2]).node)) ? (n2.state.data.id = a2, ue[a2] = n2.state.data, re.push(n2.state)) : i2.push(n2);
    ce = i2, re.length > 0 && Si(7);
  }
  function sr(t2) {
    var e2, n2, a2, i2, r2, o2, u2, c2, l2, s2, d2;
    for (e2 = 0, n2 = t2; e2 < n2.length; e2++) i2 = (a2 = n2[e2]).target, r2 = a2.boundingClientRect, o2 = a2.intersectionRect, u2 = a2.rootBounds, oe.has(i2) && r2.width + r2.height > 0 && u2 && u2.width > 0 && u2.height > 0 && (l2 = (c2 = i2 ? Bi(i2) : null) in ue ? ue[c2] : { id: c2, name: oe.get(i2), interaction: 16, visibility: 0 }, d2 = ((s2 = (o2 ? o2.width * o2.height * 1 / (u2.width * u2.height) : 0) > 0.05 || a2.intersectionRatio > 0.8) || 10 == l2.visibility) && Math.abs(r2.top) + u2.height > r2.height, dr(i2, l2, l2.interaction, d2 ? 13 : s2 ? 10 : 0), l2.visibility >= 13 && se && se.unobserve(i2));
    re.length > 0 && Si(7);
  }
  function dr(t2, e2, n2, a2) {
    var i2 = n2 > e2.interaction || a2 > e2.visibility;
    e2.interaction = n2 > e2.interaction ? n2 : e2.interaction, e2.visibility = a2 > e2.visibility ? a2 : e2.visibility, e2.id ? (e2.id in ue && i2 || !(e2.id in ue)) && (ue[e2.id] = e2, re.push(fr(e2))) : ce.push({ node: t2, state: fr(e2) });
  }
  function fr(t2) {
    return { time: Dn(), data: { id: t2.id, interaction: t2.interaction, visibility: t2.visibility, name: t2.name } };
  }
  function hr() {
    re = [];
  }
  function pr(t2) {
    var e2 = t2.composed && t2.composedPath ? t2.composedPath() : null, n2 = e2 && e2.length > 0 ? e2[0] : t2.target;
    return Rt = Dn() + 3e3, n2 && n2.nodeType === Node.DOCUMENT_NODE ? n2.documentElement : n2;
  }
  function gr(t2, e2, n2) {
    var a2, i2, r2;
    return void 0 === n2 && (n2 = null), a2 = { id: 0, hash: null, privacy: 2, region: "" }, t2 && null !== (i2 = er(t2)) && (r2 = i2.metadata, a2.id = i2.id, a2.hash = i2.hash, a2.privacy = r2.privacy, a2.region = i2.region ? (function(t3) {
      var e3 = tr(t3);
      return (e3 && oe ? oe.get(e3) : "") || "";
    })(i2.region) : "", i2.region && (function(t3, e3) {
      var n3 = tr(t3), a3 = t3 in ue ? ue[t3] : { id: t3, visibility: 0, interaction: 16, name: oe.get(n3) }, i3 = 16;
      switch (e3) {
        case 9:
          i3 = 20;
          break;
        case 27:
          i3 = 30;
      }
      dr(n3, a3, i3, a3.visibility);
    })(i2.region, e2), r2.fraud && ba(r2.fraud, i2.id, n2 || i2.data.value)), a2;
  }
  function vr(t2, e2) {
    return void 0 === e2 && (e2 = null), ta(this, void 0, void 0, (function() {
      var n2, a2, i2, r2, o2, u2, c2, d2, f2, h2, p2, g2, v2, m2, y2, w2, b2, k2, S2, E2, T2, M2, N2, _2, O2, x2, I2, C2, D2, A2, P2, R2, L2, j2, X2, W2;
      return ea(this, (function(U2) {
        switch (n2 = e2 || Dn(), a2 = [n2, t2], t2) {
          case 53:
          case 13:
          case 14:
          case 12:
          case 15:
          case 16:
          case 17:
          case 18:
          case 19:
          case 20:
            for (i2 = 0, r2 = F; i2 < r2.length; i2++) j2 = r2[i2], (o2 = gr(j2.data.target, j2.event)).id > 0 && ((a2 = [j2.time, j2.event]).push(o2.id), a2.push(j2.data.x), a2.push(j2.data.y), a2.push(void 0 !== j2.data.id ? j2.data.id : ""), a2.push(void 0 === j2.data.isPrimary ? "true" : "" + j2.data.isPrimary), 53 === j2.event && (a2.push(j2.data.type), a2.push(j2.data.pressure), a2.push(j2.data.width), a2.push(j2.data.height)), kr(a2), 53 === j2.event || void 0 !== j2.data.isPrimary && !j2.data.isPrimary || Un(j2.event, j2.data.x, j2.data.y, j2.time));
            Ua();
            break;
          case 9:
          case 48:
            for (u2 = 0, c2 = H; u2 < c2.length; u2++) j2 = c2[u2], d2 = gr(j2.data.target, j2.event, j2.data.text), a2 = [j2.time, j2.event], f2 = d2.hash ? d2.hash.join(".") : "", a2.push(d2.id, j2.data.x, j2.data.y, j2.data.eX, j2.data.eY, j2.data.button, j2.data.reaction, j2.data.context, Rn(j2.data.text, "click", d2.privacy), Ln(j2.data.link), f2, j2.data.trust, j2.data.isFullText, j2.data.w, j2.data.h, j2.data.tag, j2.data.class, j2.data.id, j2.data.source, j2.data.detail), kr(a2), yr(j2.time, j2.event, f2, j2.data.x, j2.data.y, j2.data.reaction, j2.data.context);
            xa();
            break;
          case 38:
            for (h2 = 0, p2 = q; h2 < p2.length; h2++) j2 = p2[h2], a2 = [j2.time, j2.event], (P2 = gr(j2.data.target, j2.event)).id > 0 && (a2.push(P2.id), a2.push(j2.data.action), kr(a2));
            Ca();
            break;
          case 11:
            g2 = K, a2.push(g2.width, g2.height), Un(t2, g2.width, g2.height), Ba(), kr(a2);
            break;
          case 26:
            v2 = lt, a2.push(v2.name, v2.persisted), ii(), kr(a2);
            break;
          case 27:
            for (m2 = 0, y2 = z; m2 < y2.length; m2++) j2 = y2[m2], w2 = gr(j2.data.target, j2.event, j2.data.value), (a2 = [j2.time, j2.event]).push(w2.id), a2.push(Rn(j2.data.value, "input", w2.privacy, false, j2.data.type)), a2.push(j2.data.trust), kr(a2);
            Ra();
            break;
          case 21:
            (b2 = rt) && (k2 = gr(b2.start, t2), S2 = gr(b2.end, t2), a2.push(k2.id, b2.startOffset, S2.id, b2.endOffset), ti(), kr(a2));
            break;
          case 10:
            for (E2 = 0, T2 = tt; E2 < T2.length; E2++) j2 = T2[E2], M2 = gr(j2.data.target, j2.event), N2 = gr(j2.data.top, j2.event), _2 = gr(j2.data.bottom, j2.event), O2 = (null == N2 ? void 0 : N2.hash) ? N2.hash.join(".") : "", x2 = (null == _2 ? void 0 : _2.hash) ? _2.hash.join(".") : "", M2.id > 0 && ((a2 = [j2.time, j2.event]).push(M2.id, j2.data.x, j2.data.y, O2, x2, j2.data.trust), kr(a2), Un(j2.event, j2.data.x, j2.data.y, j2.time));
            tt = [], et = null, nt = null;
            break;
          case 42:
            for (I2 = 0, C2 = Y; I2 < C2.length; I2++) j2 = C2[I2], a2 = [j2.time, j2.event], (P2 = gr(j2.data.target, j2.event)).id > 0 && ((a2 = [j2.time, j2.event]).push(P2.id), a2.push(j2.data.type), a2.push(Rn(j2.data.value, "change", P2.privacy)), a2.push(Rn(j2.data.checksum, "checksum", P2.privacy)), kr(a2));
            Sa();
            break;
          case 39:
            for (D2 = 0, A2 = ct; D2 < A2.length; D2++) j2 = A2[D2], a2 = [j2.time, j2.event], (P2 = gr(j2.data.target, j2.event)).id > 0 && (a2.push(P2.id), kr(a2));
            ni();
            break;
          case 22:
            for (R2 = 0, L2 = fe; R2 < L2.length; R2++) j2 = L2[R2], (a2 = [j2.time, j2.event]).push(j2.data.type, j2.data.hash, j2.data.x, j2.data.y, j2.data.reaction, j2.data.context), kr(a2, false);
            mr();
            break;
          case 28:
            X2 = st, a2.push(X2.visible), kr(a2), (function(t3, e3) {
              l.visible = e3, l.visible || Fn(t3), s = true;
            })(n2, X2.visible), oi();
            break;
          case 50:
            W2 = dt, a2.push(W2.focused), kr(a2, false), ui();
        }
        return [2];
      }));
    }));
  }
  function mr() {
    fe = [];
  }
  function yr(t2, e2, n2, a2, i2, r2, o2) {
    void 0 === r2 && (r2 = 1), void 0 === o2 && (o2 = 0), de.push({ time: t2, event: 22, data: { type: e2, hash: n2, x: a2, y: i2, reaction: r2, context: o2 } }), Un(e2, a2, i2, t2);
  }
  function wr() {
    var t2, e2, n2, a2, i2, r2 = [], o2 = document.querySelectorAll("h1,h2,h3");
    for (t2 = 0; t2 < o2.length && t2 < he; t2++) (e2 = er(o2[t2])) && e2.metadata.active && r2.push("".concat(e2.data.tag, ":").concat((n2 = e2.id, a2 = void 0, i2 = void 0, a2 = "", i2 = 0, (function t3(e3) {
      var n3, r3, o3, u2, c2, l2, s2;
      if (i2++, n3 = (function(t4) {
        return t4 in Ft ? Ft[t4] : null;
      })(e3), (r3 = n3 && n3.metadata.active) && "*T" === n3.data.tag && (l2 = n3.data.value.substring(0, ve), o3 = Pn("*T", s2 = n3.metadata.privacy) ? l2.trim() ? "\u2022" : "" : Rn(l2, "*T", s2), a2 = (a2 + o3).substring(0, pe)), i2 >= ge || a2.length >= pe) return true;
      if (r3) {
        for (u2 = 0, c2 = n3.children; u2 < c2.length; u2++) if (t3(c2[u2])) return true;
      }
      return false;
    })(n2), a2)));
    Ur(40, r2.join("~~"));
  }
  function br(t2) {
    var e2, n2;
    ye && ((n2 = (e2 = t2 ? t2.split(" ") : [""]).length > 1 ? parseInt(e2[1], 10) : null) && we.has(n2) || (function(t3, e3) {
      try {
        var n3 = document.createElement("script");
        n3.src = t3, n3.async = true, n3.onload = function() {
          e3 && (we.add(e3), (function(t4) {
            l.modules = Array.from(t4), s = true;
          })(we));
        }, n3.onerror = function() {
          co(new Error("MODULE: " + t3));
        }, document.head.appendChild(n3);
      } catch (t4) {
      }
    })(e2[0], n2));
  }
  function kr(t2, e2) {
    var n2, a2, i2, r2;
    if (void 0 === e2 && (e2 = true), Ne) {
      switch (n2 = Dn(), a2 = t2.length > 1 ? t2[1] : null, i2 = JSON.stringify(t2), xn.lean ? !Oe && ke + i2.length > 10485760 && (Or(10, 0), Oe = true) : Oe = false, a2) {
        case 5:
          if (Oe) break;
          be += i2.length;
        case 37:
        case 6:
        case 43:
        case 45:
        case 46:
        case 44:
        case 51:
          if (Oe) break;
          ke += i2.length, Se.push(i2);
          break;
        default:
          Ee.push(i2);
      }
      Gn(25), r2 = (function() {
        var t3 = false === xn.lean && be > 0 ? 100 : tn.sequence * xn.delay;
        return "string" == typeof xn.upload ? Math.max(Math.min(t3, 3e4), 100) : xn.delay;
      })(), n2 - _e > 2 * r2 && (Qn(Te), Te = null), e2 && null === Te && (25 !== a2 && (m && Qn(m), m = Zn($n, v), g = Dn()), Te = Zn(Sr, r2), _e = n2, (function(t3) {
        if (0 === qe.check) {
          var e3 = qe.check;
          e3 = tn.sequence >= 128 ? 1 : e3, e3 = tn.pageNum >= 128 ? 7 : e3, e3 = Dn() > 72e5 ? 2 : e3, (e3 = t3 > 10485760 ? 2 : e3) !== qe.check && qr(e3);
        }
      })(ke));
    }
  }
  function Sr(t2) {
    return void 0 === t2 && (t2 = false), ta(this, void 0, void 0, (function() {
      var e2, n2, a2, i2, r2, o2, u2, c2, l2, d2;
      return ea(this, (function(f2) {
        switch (f2.label) {
          case 0:
            return Ne ? (Te = null, (e2 = false === xn.lean && ke > 0 && (ke < 1048576 || tn.sequence > 0)) && Kn(1, 1), lr(), (function() {
              var t3, e3, n3, a3, i3, r3;
              if (tn) {
                for (t3 = [], fe = [], e3 = (tn.start || 0) + (tn.duration || 0), n3 = Math.max(e3 - 2e3, 0), a3 = 0, i3 = de; a3 < i3.length; a3++) (r3 = i3[a3]).time >= n3 && (r3.time <= e3 && fe.push(r3), t3.push(r3));
                de = t3, vr(22);
              }
            })(), (function() {
              var t3, e3;
              Hr(34), s && Hr(4), Hr(1), Hr(0), Hr(36), 0 !== qe.check && Hr(35), (function() {
                var t4, e4, n3, a3, i3, r3, o3, u3, c3, l3, s2, d3, f3, h3, p2, g2, v2;
                try {
                  for (t4 in E) if (e4 = parseInt(t4), "" == N[e4] || document.querySelector(N[e4])) {
                    for (a3 in n3 = E[e4]) (r3 = (v2 = ha(la(n3[i3 = parseInt(a3)]))) ? JSON.stringify(v2).slice(0, 1e4) : v2) && da(e4, i3, r3);
                    for (u3 in o3 = T[e4]) c3 = false, (s2 = o3[l3 = parseInt(u3)]).startsWith("@") && (c3 = true, s2 = s2.slice(1)), (d3 = document.querySelectorAll(s2)) && (f3 = Array.from(d3).map((function(t5) {
                      if ("IMG" === t5.tagName) {
                        var e5 = t5;
                        return e5.src || e5.currentSrc || "";
                      }
                      return t5.textContent;
                    })).join("<SEP>"), da(e4, l3, (c3 ? An(f3).trim() : f3).slice(0, 1e4)));
                    for (p2 in h3 = M[e4]) da(e4, g2 = parseInt(p2), $i(h3[g2]).trim().slice(0, 1e4));
                  }
                  S.size > 0 && Hr(40);
                } catch (t5) {
                  Or(5, 1, t5 ? t5.name : null);
                }
              })(), Be && (Hr(47), Be = false, xn.track || (null == (e3 = null === (t3 = window.google_tag_data) || void 0 === t3 ? void 0 : t3.ics) ? void 0 : e3.usedUpdate) && zr());
            })(), (function() {
              var t3, e3, n3, a3;
              for (t3 = 0, e3 = yt; t3 < e3.length; t3++) hi(n3 = e3[t3], (a3 = n3 == document ? -1 : Bi(n3)) in mt ? mt[a3] : null);
            })(), n2 = true === t2, tn ? (a2 = JSON.stringify((function(t3) {
              return tn.start = tn.start + tn.duration, tn.duration = Dn() - tn.start, tn.sequence++, tn.upload = t3 && "sendBeacon" in navigator ? 1 : 0, tn.end = t3 ? 1 : 0, tn.applicationPlatform = 0, tn.url = Ln(location.href, false, true), [tn.version, tn.sequence, tn.start, tn.duration, tn.projectId, tn.userId, tn.sessionId, tn.pageNum, tn.upload, tn.end, tn.applicationPlatform, tn.url];
            })(n2)), i2 = Ee, Ee = [], e2 && (r2 = Se, Se = [], ke = 0, be = 0, Oe = false), o2 = "[" + i2.join() + "]", u2 = e2 ? "[" + r2.join() + "]" : "", n2 && u2.length > 0 && a2.length + o2.length + u2.length > 65536 && (u2 = ""), c2 = (h2 = { e: a2, a: o2, p: u2 }).p.length > 0 ? '{"e":' + h2.e + ',"a":' + h2.a + ',"p":' + h2.p + "}" : '{"e":' + h2.e + ',"a":' + h2.a + "}", n2 ? (d2 = null, [3, 3]) : [3, 1]) : [2]) : [2];
          case 1:
            return [4, na(c2)];
          case 2:
            d2 = f2.sent(), f2.label = 3;
          case 3:
            return Jn(2, (l2 = d2) ? l2.length : c2.length), Er(c2, l2, tn.sequence, n2), [2];
        }
        var h2;
      }));
    }));
  }
  function Er(t2, e2, n2, a2) {
    var i2, r2, o2;
    if (void 0 === a2 && (a2 = false), "string" == typeof xn.upload) {
      if (i2 = xn.upload, r2 = false, a2 && navigator && navigator.sendBeacon) try {
        (r2 = navigator.sendBeacon.bind(navigator)(i2, t2)) && Mr(n2);
      } catch (t3) {
      }
      false === r2 && (n2 in Me ? Me[n2].attempts++ : Me[n2] = { data: t2, attempts: 1 }, (o2 = new XMLHttpRequest()).open("POST", i2, true), o2.timeout = 15e3, o2.ontimeout = function() {
        co(new Error("Timeout : " + i2));
      }, null !== n2 && (o2.onreadystatechange = function() {
        lo(Tr)(o2, n2);
      }), o2.withCredentials = true, e2 ? (o2.setRequestHeader("Accept", "application/x-clarity-gzip"), o2.send(e2)) : o2.send(t2));
    } else xn.upload && ((0, xn.upload)(t2), Mr(n2));
  }
  function Tr(t2, e2) {
    var n2 = Me[e2];
    t2 && 4 === t2.readyState && n2 && ((t2.status < 200 || t2.status > 208) && n2.attempts <= 1 ? t2.status >= 400 && t2.status < 500 ? qr(6) : (0 === t2.status && (xn.upload = xn.fallback ? xn.fallback : xn.upload), xe = { sequence: e2, attempts: n2.attempts, status: t2.status }, Hr(2), Er(n2.data, null, e2)) : (xe = { sequence: e2, attempts: n2.attempts, status: t2.status }, n2.attempts > 1 && Hr(2), 200 === t2.status && t2.responseText && (function(t3) {
      var e3, n3, a2, i2;
      for (e3 = 0, n3 = t3 && t3.length > 0 ? t3.split("\n") : []; e3 < n3.length; e3++) switch ((i2 = (a2 = n3[e3]) && a2.length > 0 ? a2.split(/ (.*)/) : [""])[0]) {
        case "END":
          qr(6);
          break;
        case "UPGRADE":
          Wr("Auto");
          break;
        case "ACTION":
          xn.action && i2.length > 1 && xn.action(i2[1]);
          break;
        case "EXTRACT":
          i2.length > 1 && ca(i2[1]);
          break;
        case "SIGNAL":
          i2.length > 1 && wa(i2[1]);
          break;
        case "MODULE":
          i2.length > 1 && br(i2[1]);
          break;
        case "SNAPSHOT":
          xn.lean = false;
          break;
        case "HEADINGS":
          xn.lean || wr();
      }
    })(t2.responseText), 0 === t2.status && (Er(n2.data, null, e2, true), qr(3)), t2.status >= 200 && t2.status <= 208 && Mr(e2), delete Me[e2]));
  }
  function Mr(t2) {
    1 === t2 && (no(), eo());
  }
  function Nr(t2) {
    var e2 = t2.error || t2;
    return e2.message in Ie || (Ie[e2.message] = 0), Ie[e2.message]++ >= 5 || e2 && e2.message && (Ce = { message: e2.message, line: t2.lineno, column: t2.colno, stack: e2.stack, source: t2.filename }, _r(31)), true;
  }
  function _r(t2) {
    return ta(this, void 0, void 0, (function() {
      var e2;
      return ea(this, (function(n2) {
        switch (e2 = [Dn(), t2], t2) {
          case 31:
            e2.push(Ce.message, Ce.line, Ce.column, Ce.stack, Ln(Ce.source)), kr(e2);
            break;
          case 33:
            Ae && (e2.push(Ae.code, Ae.name, Ae.message, Ae.stack, Ae.severity), kr(e2, false));
            break;
          case 41:
            D && (e2.push(D.id, D.target, D.checksum), kr(e2, false));
        }
        return [2];
      }));
    }));
  }
  function Or(t2, e2, n2, a2, i2) {
    void 0 === n2 && (n2 = null), void 0 === a2 && (a2 = null), void 0 === i2 && (i2 = null);
    var r2 = n2 ? n2 + "|" + a2 : "";
    t2 in De && De[t2].includes(r2) || (Ae = { code: t2, name: n2, message: a2, stack: i2, severity: e2 }, t2 in De ? De[t2].push(r2) : De[t2] = [r2], _r(33));
  }
  function xr() {
    Re = {}, Le = [], je = null, Ye = null;
  }
  function Ir(t2, e2) {
    return void 0 === e2 && (e2 = 0), ta(this, void 0, void 0, (function() {
      var n2, a2, i2;
      return ea(this, (function(r2) {
        for (n2 = 0, a2 = Le; n2 < a2.length; n2++) if (a2[n2].task === t2) return [2];
        return i2 = new Promise((function(n3) {
          Le[1 === e2 ? "unshift" : "push"]({ task: t2, resolve: n3, id: Jr() });
        })), null === je && null === Ye && Cr(), [2, i2];
      }));
    }));
  }
  function Cr() {
    var t2 = Le.shift();
    t2 && (je = t2, t2.task().then((function() {
      t2.id !== Jr() || t2.resolve(), je = null, Cr();
    })).catch((function(e2) {
      !(t2.id !== Jr()) && e2 && Or(0, 1, e2.name, e2.message, e2.stack), je = null, Cr();
    })));
  }
  function Dr(t2) {
    var e2 = Lr(t2);
    return e2 in Re ? performance.now() - Re[e2].start > Re[e2].yield ? 0 : 1 : 2;
  }
  function Ar(t2) {
    Re[Lr(t2)] = { start: performance.now(), calls: 0, yield: 30 };
  }
  function Pr(t2) {
    var e2 = performance.now(), n2 = Lr(t2), a2 = e2 - Re[n2].start;
    Jn(t2.cost, a2), Gn(5), Re[n2].calls > 0 && Jn(4, a2);
  }
  function Rr(t2) {
    var e2;
    return ta(this, void 0, void 0, (function() {
      var n2, a2;
      return ea(this, (function(i2) {
        switch (i2.label) {
          case 0:
            return (n2 = Lr(t2)) in Re ? (Pr(t2), a2 = Re[n2], [4, jr()]) : [3, 2];
          case 1:
            a2.yield = (null === (e2 = i2.sent()) || void 0 === e2 ? void 0 : e2.timeRemaining()) || 30, (function(t3) {
              var e3, n3, a3 = Lr(t3);
              Re && Re[a3] && (e3 = Re[a3].calls, n3 = Re[a3].yield, Ar(t3), Re[a3].calls = e3 + 1, Re[a3].yield = n3);
            })(t2), i2.label = 2;
          case 2:
            return [2, n2 in Re ? 1 : 2];
        }
      }));
    }));
  }
  function Lr(t2) {
    return t2.id + "." + t2.cost;
  }
  function jr() {
    return ta(this, void 0, void 0, (function() {
      return ea(this, (function(t2) {
        switch (t2.label) {
          case 0:
            return Ye ? [4, Ye] : [3, 2];
          case 1:
            t2.sent(), t2.label = 2;
          case 2:
            return [2, new Promise((function(t3) {
              We(t3, { timeout: Pe });
            }))];
        }
      }));
    }));
  }
  function Yr() {
    Ir(Xr, 1).then((function() {
      lo(Ni)(), lo(lr)(), lo(Za)();
    }));
  }
  function Xr() {
    return ta(this, void 0, void 0, (function() {
      var t2, e2;
      return ea(this, (function(n2) {
        switch (n2.label) {
          case 0:
            return t2 = Dn(), Ar(e2 = { id: Jr(), cost: 3 }), [4, _i(document, e2, 0, t2)];
          case 1:
            return n2.sent(), hi(document, t2), [4, Si(5, e2, t2)];
          case 2:
            return n2.sent(), Pr(e2), [2];
        }
      }));
    }));
  }
  function Wr(t2) {
    bo() && xn.lean && (xn.lean = false, He = { key: t2 }, eo(), no(), xn.upgrade && xn.upgrade(t2), Hr(3), xn.lite && (Yr(), fi()));
  }
  function Hr(t2) {
    var e2, n2, a2, i2, r2, o2, u2, l2, s2, f2, g2, v2, m2, w2, E2, T2, M2, N2, _2 = [Dn(), t2];
    switch (t2) {
      case 4:
        (e2 = c) && e2.data && (n2 = e2.data, (_2 = [e2.time, e2.event]).push(n2.visible, n2.docWidth, n2.docHeight, n2.screenWidth, n2.screenHeight, n2.scrollX, n2.scrollY, n2.pointerX, n2.pointerY, n2.activityTime, n2.scrollTime, n2.pointerTime, n2.moveX, n2.moveY, n2.moveTime, n2.downX, n2.downY, n2.downTime, n2.upX, n2.upY, n2.upTime, n2.pointerPrevX, n2.pointerPrevY, n2.pointerPrevTime, n2.modules), kr(_2, false)), qn();
        break;
      case 25:
        _2.push(p.gap), kr(_2);
        break;
      case 35:
        _2.push(qe.check), kr(_2, false);
        break;
      case 3:
        _2.push(He.key), kr(_2);
        break;
      case 2:
        _2.push(xe.sequence, xe.attempts, xe.status), kr(_2, false);
        break;
      case 24:
        d.key && _2.push(d.key), _2.push(d.value), kr(_2);
        break;
      case 34:
        if ((a2 = Object.keys(b)).length > 0) {
          for (i2 = 0, r2 = a2; i2 < r2.length; i2++) o2 = r2[i2], _2.push(o2), _2.push(b[o2]);
          ra(), kr(_2, false);
        }
        break;
      case 0:
        if ((u2 = Object.keys(h)).length > 0) {
          for (l2 = 0, s2 = u2; l2 < s2.length; l2++) f2 = s2[l2], g2 = parseInt(f2, 10), _2.push(g2), _2.push(Math.round(h[f2]));
          h = {}, kr(_2, false);
        }
        break;
      case 1:
        if ((v2 = Object.keys(ze)).length > 0) {
          for (m2 = 0, w2 = v2; m2 < w2.length; m2++) n2 = w2[m2], g2 = parseInt(n2, 10), _2.push(g2), _2.push(ze[n2]);
          ze = {}, Fe = false, kr(_2, false);
        }
        break;
      case 36:
        if ((E2 = Object.keys(y)).length > 0) {
          for (T2 = 0, M2 = E2; T2 < M2.length; T2++) N2 = M2[T2], g2 = parseInt(N2, 10), _2.push(g2), _2.push([].concat.apply([], y[N2]));
          y = {}, kr(_2, false);
        }
        break;
      case 40:
        S.forEach((function(t3) {
          var e3, n3, a3;
          for (n3 in _2.push(t3), e3 = [], k[t3]) a3 = parseInt(n3, 10), e3.push(a3), e3.push(k[t3][n3]);
          _2.push(e3);
        })), sa(), kr(_2, false);
        break;
      case 47:
        _2.push(Ve.source, Ve.ad_Storage, Ve.analytics_Storage), kr(_2, false);
    }
  }
  function qr(t2) {
    qe.check = t2, 5 !== t2 && ($r(), Oo());
  }
  function Ur(t2, e2) {
    if (e2 && (e2 = "" + e2, t2 in Ue || (Ue[t2] = []), !Ue[t2].includes(e2))) {
      if (Ue[t2].length > 128) return void (Fe || (Fe = true, qr(5)));
      Ue[t2].push(e2), t2 in ze || (ze[t2] = []), ze[t2].push(e2);
    }
  }
  function zr() {
    var t2, e2, n2, a2 = null === (t2 = window.google_tag_data) || void 0 === t2 ? void 0 : t2.ics;
    if (null == a2 ? void 0 : a2.getConsentState) try {
      e2 = a2.getConsentState("analytics_storage"), Kr({ source: 2, ad_Storage: 1 === (n2 = { ad_Storage: a2.getConsentState("ad_storage"), analytics_Storage: e2 }).ad_Storage ? "granted" : "denied", analytics_Storage: 1 === n2.analytics_Storage ? "granted" : "denied" });
    } catch (t3) {
      return;
    }
  }
  function Fr() {
    Vr(2);
  }
  function Vr(t2) {
    Ur(36, "" + t2);
  }
  function Br(t2) {
    Ve = t2, Hr(47);
  }
  function Gr() {
    var t2, e2, n2, a2;
    if (!Qe && "granted" === (null == Ze ? void 0 : Ze.analytics_Storage) && "granted" === (null == Ze ? void 0 : Ze.ad_Storage)) {
      for (t2 = 0, e2 = xn.cookies; t2 < e2.length; t2++) (a2 = ma(n2 = e2[t2])) && aa(n2, a2);
      Qe = true;
    }
  }
  function Jr() {
    return Ge ? [Ge.userId, Ge.sessionId, Ge.pageNum].join(".") : "";
  }
  function Kr(t2, e2) {
    var n2, a2, i2;
    if (void 0 === t2 && (t2 = $e), void 0 === e2 && (e2 = 5), bo()) {
      if (a2 = { source: null !== (n2 = t2.source) && void 0 !== n2 ? n2 : e2, ad_Storage: Qr(t2.ad_Storage, null == Ze ? void 0 : Ze.ad_Storage), analytics_Storage: Qr(t2.analytics_Storage, null == Ze ? void 0 : Ze.analytics_Storage) }, Ze && a2.ad_Storage === Ze.ad_Storage && a2.analytics_Storage === Ze.analytics_Storage) return Ze.source = a2.source, Br(Zr(Ze)), void Fr();
      if (Ze = a2, eo(true), !(i2 = Zr(Ze)).analytics_Storage && xn.track) return xn.track = false, $r(true), Oo(), void window.setTimeout(_o, 250);
      bo() && i2.analytics_Storage && (xn.track = true, ao(oo(), 1), Ur(15, to()), no()), Gr(), Br(i2), Fr();
    }
  }
  function Zr(t2) {
    var e2;
    return { source: null !== (e2 = t2.source) && void 0 !== e2 ? e2 : 255, ad_Storage: "granted" === t2.ad_Storage ? 1 : 0, analytics_Storage: "granted" === t2.analytics_Storage ? 1 : 0 };
  }
  function Qr(t2, e2) {
    return void 0 === e2 && (e2 = "denied"), "string" == typeof t2 ? t2.toLowerCase() : e2;
  }
  function $r(t2) {
    void 0 === t2 && (t2 = false), ya("_clsk", "", 0), t2 && ya("_clck", "", 0);
  }
  function to() {
    var t2 = io();
    return xn.track && ga(window, "sessionStorage") && (t2 = sessionStorage.getItem("_cltk") || t2, sessionStorage.setItem("_cltk", t2)), t2;
  }
  function eo(t2) {
    void 0 === t2 && (t2 = false), (function(t3, e2) {
      var n2, a2;
      if (void 0 === e2 && (e2 = false), Je.length > 0) for (n2 = 0; n2 < Je.length; n2++) (a2 = Je[n2]).callback && (!a2.called && !e2 || a2.consentInfo && e2) && (!a2.wait || t3) && (a2.callback(Ge, !xn.lean, a2.consentInfo ? Ze : void 0), a2.called = true, a2.recall || (Je.splice(n2, 1), n2--));
    })(xn.lean ? 0 : 1, t2);
  }
  function no() {
    var t2, e2, n2;
    Ge && xn.track && (t2 = Math.round(Date.now()), e2 = xn.upload && "string" == typeof xn.upload ? xn.upload.replace("https://", "") : "", n2 = xn.lean ? 0 : 1, ya("_clsk", [Ge.sessionId, t2, Ge.pageNum, n2, e2].join(O), 1));
  }
  function ao(t2, e2) {
    var n2, a2;
    void 0 === e2 && (e2 = null), e2 = null === e2 ? t2.consent : e2, n2 = Math.ceil((Date.now() + 31536e6) / 864e5), a2 = 0 === t2.dob ? null === xn.dob ? 0 : xn.dob : t2.dob, (null === t2.expiry || Math.abs(n2 - t2.expiry) >= 1 || t2.consent !== e2 || t2.dob !== a2) && ya("_clck", [Ge.userId, 2, n2.toString(36), e2, a2].join(O), 365);
  }
  function io() {
    var t2 = Math.floor(Math.random() * Math.pow(2, 32));
    return window && window.crypto && window.crypto.getRandomValues && Uint32Array && (t2 = window.crypto.getRandomValues(new Uint32Array(1))[0]), t2.toString(36);
  }
  function ro(t2, e2) {
    return void 0 === e2 && (e2 = 10), parseInt(t2, e2);
  }
  function oo() {
    var t2, e2 = { id: io(), version: 0, expiry: null, consent: 0, dob: 0 }, n2 = ma("_clck", !xn.includeSubdomains);
    return n2 && n2.length > 0 && ((t2 = n2.includes("^") ? n2.split("^") : n2.split("|")).length > 1 && (e2.version = ro(t2[1])), t2.length > 2 && (e2.expiry = ro(t2[2], 36)), t2.length > 3 && 1 === ro(t2[3]) && (e2.consent = 1), t2.length > 4 && ro(t2[1]) > 1 && (e2.dob = ro(t2[4])), xn.track = xn.track || 1 === e2.consent, e2.id = xn.track ? t2[0] : e2.id), e2;
  }
  function uo() {
    en = [];
  }
  function co(t2) {
    var e2, n2, a2;
    return en && !en.includes(t2.message) && (e2 = xn.report) && e2.length > 0 && tn && (n2 = { v: tn.version, p: tn.projectId, u: tn.userId, s: tn.sessionId, n: tn.pageNum }, t2.message && (n2.m = t2.message), t2.stack && (n2.e = t2.stack), (a2 = new XMLHttpRequest()).open("POST", e2, true), a2.send(JSON.stringify(n2)), en.push(t2.message)), t2;
  }
  function lo(t2) {
    return function() {
      var e2, n2 = performance.now();
      try {
        t2.apply(this, arguments);
      } catch (t3) {
        throw co(t3);
      }
      Jn(4, e2 = performance.now() - n2), e2 > 30 && (Gn(7), Kn(6, e2), t2.dn && Or(9, 0, t2.dn + "-" + e2));
    };
  }
  function so(t2, e2, n2, a2, i2) {
    void 0 === a2 && (a2 = false), void 0 === i2 && (i2 = true), n2 = lo(n2);
    try {
      t2[In("addEventListener")](e2, n2, { capture: a2, passive: i2 }), po(t2) || nn.set(t2, []), nn.get(t2).push({ event: e2, listener: n2, options: { capture: a2, passive: i2 } });
    } catch (t3) {
    }
  }
  function fo() {
    nn.forEach((function(t2, e2) {
      go(t2, e2);
    })), nn = /* @__PURE__ */ new Map();
  }
  function ho(t2) {
    po(t2) && go(nn.get(t2), t2);
  }
  function po(t2) {
    return nn.has(t2);
  }
  function go(t2, e2) {
    t2.forEach((function(t3) {
      try {
        e2[In("removeEventListener")](t3.event, t3.listener, { capture: t3.options.capture, passive: t3.options.passive });
      } catch (t4) {
      }
    })), nn.delete(e2);
  }
  function vo(t2, e2) {
    if (null === t2) try {
      t2 = history[e2], history[e2] = function() {
        if (un >= 20) Or(4, 0);
        else {
          un++;
          try {
            t2.apply(this, arguments);
          } finally {
            un--;
          }
          bo() && mo();
        }
      };
    } catch (e3) {
      t2 = null;
    }
    return t2;
  }
  function mo() {
    var t2;
    on !== wo() && (Oo(), window.setTimeout(yo, null !== (t2 = xn.restart) && void 0 !== t2 ? t2 : 250));
  }
  function yo() {
    _o(), Kn(29, 1);
  }
  function wo() {
    return location.href ? location.href.replace(location.hash, "") : location.href;
  }
  function bo() {
    return cn;
  }
  function ko() {
    _o(), Vn("clarity", "restart");
  }
  function So() {
    ln = null;
  }
  function Eo(t2) {
    ln = { fetchStart: Math.round(t2.fetchStart), connectStart: Math.round(t2.connectStart), connectEnd: Math.round(t2.connectEnd), requestStart: Math.round(t2.requestStart), responseStart: Math.round(t2.responseStart), responseEnd: Math.round(t2.responseEnd), domInteractive: Math.round(t2.domInteractive), domComplete: Math.round(t2.domComplete), loadEventStart: Math.round(t2.loadEventStart), loadEventEnd: Math.round(t2.loadEventEnd), redirectCount: Math.round(t2.redirectCount), size: t2.transferSize ? t2.transferSize : 0, type: t2.type, protocol: t2.nextHopProtocol, encodedSize: t2.encodedBodySize ? t2.encodedBodySize : 0, decodedSize: t2.decodedBodySize ? t2.decodedBodySize : 0 }, (function(t3) {
      ta(this, void 0, void 0, (function() {
        var t4, e2;
        return ea(this, (function(n2) {
          return t4 = Dn(), (e2 = [t4, 29]).push(ln.fetchStart, ln.connectStart, ln.connectEnd, ln.requestStart, ln.responseStart, ln.responseEnd, ln.domInteractive, ln.domComplete, ln.loadEventStart, ln.loadEventEnd, ln.redirectCount, ln.size, ln.type, ln.protocol, ln.encodedSize, ln.decodedSize), So(), kr(e2), [2];
        }));
      }));
    })();
  }
  function To() {
    var t2, e2, n2;
    try {
      for (Sn && Sn.disconnect(), Sn = new PerformanceObserver(lo(Mo)), t2 = 0, e2 = En; t2 < e2.length; t2++) n2 = e2[t2], PerformanceObserver.supportedEntryTypes.includes(n2) && ("layout-shift" === n2 && Jn(9, 0), Sn.observe({ type: n2, buffered: true }));
    } catch (t3) {
      Or(3, 1);
    }
  }
  function Mo(t2) {
    !(function(t3) {
      var e2, n2, a2, i2;
      for (e2 = !("visibilityState" in document) || "visible" === document.visibilityState, n2 = 0; n2 < t3.length; n2++) switch ((a2 = t3[n2]).entryType) {
        case "navigation":
          Eo(a2);
          break;
        case "resource":
          Ur(4, No(i2 = a2.name)), i2 !== xn.upload && i2 !== xn.fallback || Kn(28, a2.duration);
          break;
        case "longtask":
          Gn(7);
          break;
        case "first-input":
          e2 && Kn(10, a2.processingStart - a2.startTime);
          break;
        case "event":
          e2 && "PerformanceEventTiming" in window && "interactionId" in PerformanceEventTiming.prototype && (kn(a2), Ur(37, "" + wn()));
          break;
        case "layout-shift":
          e2 && !a2.hadRecentInput && Jn(9, 1e3 * a2.value);
          break;
        case "largest-contentful-paint":
          e2 && Kn(8, a2.startTime);
      }
    })(t2.getEntries());
  }
  function No(t2) {
    return Tn || (Tn = document.createElement("a")), Tn.href = t2, Tn.host;
  }
  function _o(e2) {
    void 0 === e2 && (e2 = null), (function(t2) {
      void 0 === t2 && (t2 = null);
      try {
        var e3 = navigator && "globalPrivacyControl" in navigator && 1 == navigator.globalPrivacyControl;
        return false === cn && "undefined" != typeof Promise && window.MutationObserver && document.createTreeWalker && "now" in Date && "now" in performance && "undefined" != typeof WeakMap && (!e3 || t2 && t2.diagnostics);
      } catch (t3) {
        return false;
      }
    })(e2) && ((function(t2) {
      if (null === t2 || cn) return false;
      for (var e3 in t2) e3 in xn && (xn[e3] = t2[e3]);
    })(e2), cn = true, t = Cn(), xr(), fo(), uo(), on = wo(), un = 0, so(window, "popstate", mo), an = vo(an, "pushState"), rn = vo(rn, "replaceState"), f = {}, h = {}, Gn(5), I.forEach((function(t2) {
      return lo(t2.start)();
    })), Mn.forEach((function(t2) {
      return lo(t2.start)();
    })), null === e2 && xo());
  }
  function Oo() {
    bo() && (Mn.slice().reverse().forEach((function(t2) {
      return lo(t2.stop)();
    })), I.slice().reverse().forEach((function(t2) {
      return lo(t2.stop)();
    })), f = {}, h = {}, on = null, un = 0, uo(), fo(), xr(), t = 0, cn = false, void 0 !== _n && (_n[On] = function() {
      (_n[On].q = _n[On].q || []).push(arguments), "start" === arguments[0] && _n[On].q.unshift(_n[On].q.pop()) && xo();
    }));
  }
  function xo() {
    if (void 0 !== _n) {
      if (_n[On] && _n[On].v) return console.warn("Error CL001: Multiple Clarity tags detected.");
      var t2 = _n[On] && _n[On].q || [];
      for (_n[On] = function(t3) {
        var e2, n2 = [];
        for (e2 = 1; e2 < arguments.length; e2++) n2[e2 - 1] = arguments[e2];
        return Nn[t3].apply(Nn, n2);
      }, _n[On].v = e; t2.length > 0; ) _n[On].apply(_n, t2.shift());
    }
  }
  t = 0, e = "0.8.78", n = /\S/gi, a = 2048, i = true, r = null, o = null, u = null, c = null, l = null, s = false, d = null, f = null, h = null, g = 0, v = 0, m = null, y = null, w = "CompressionStream" in window, b = null, k = {}, S = /* @__PURE__ */ new Set(), E = {}, T = {}, M = {}, N = {}, _ = null, O = "^", x = null, I = [{ start: function() {
    s = false, qn();
  }, stop: function() {
    qn();
  } }, { start: function() {
    Ue = {}, ze = {}, Fe = false;
  }, stop: function() {
    Ue = {}, ze = {}, Fe = false;
  } }, { start: function() {
    ra();
  }, stop: function() {
    ra();
  } }, { start: function() {
    qe = { check: 0 };
  }, stop: function() {
    qe = null;
  } }, { start: function() {
    y = {};
  }, stop: function() {
    y = {};
  } }, { start: function() {
    _ = null;
  }, stop: function() {
    _ = null;
  } }, { start: function() {
    var t2, e2 = null === (t2 = window.google_tag_data) || void 0 === t2 ? void 0 : t2.ics;
    Be = true, (null == e2 ? void 0 : e2.addListener) && e2.addListener(["ad_storage", "analytics_storage"], zr);
  }, stop: function() {
    Be = true;
  } }, { start: function() {
    var t2, e2, n2, a2, i2, r2, o2, u2, c2, l2, s2, d2, f2, h2 = navigator && "userAgent" in navigator ? navigator.userAgent : "", p2 = null !== (n2 = "undefined" != typeof Intl && (null === (e2 = null === (t2 = null === Intl || void 0 === Intl ? void 0 : Intl.DateTimeFormat()) || void 0 === t2 ? void 0 : t2.resolvedOptions()) || void 0 === e2 ? void 0 : e2.timeZone)) && void 0 !== n2 ? n2 : "", g2 = "" + (/* @__PURE__ */ new Date()).getTimezoneOffset(), v2 = window.location.ancestorOrigins ? Array.from(window.location.ancestorOrigins).toString() : "", m2 = document && document.title ? document.title : "";
    Ke = h2.indexOf("Electron") > 0 ? 1 : 0, s2 = { session: io(), ts: Math.round(Date.now()), count: 1, upgrade: null, upload: "" }, (d2 = ma("_clsk", !xn.includeSubdomains)) && (l2 = d2.includes("^") ? d2.split("^") : d2.split("|")).length >= 5 && s2.ts - ro(l2[1]) < 18e5 && (s2.session = l2[0], s2.count = ro(l2[2]) + 1, s2.upgrade = ro(l2[3]), s2.upload = l2.length >= 6 ? "https://" + l2[5] + "/" + l2[4] : "/" === l2[4][0] ? l2[4] : "https://" + l2[4]), i2 = s2, r2 = oo(), o2 = xn.projectId || An(location.host), Ge = { projectId: o2, userId: r2.id, sessionId: i2.session, pageNum: i2.count }, xn.lean = xn.track && null !== i2.upgrade ? 0 === i2.upgrade : xn.lean, xn.upload = xn.track && "string" == typeof xn.upload && i2.upload && i2.upload.length > "https://".length ? i2.upload : xn.upload, Ur(0, h2), Ur(3, m2), Ur(1, Ln(location.href, !!Ke)), Ur(2, document.referrer), Ur(15, to()), Ur(16, document.documentElement.lang), Ur(17, document.dir), Ur(26, "" + window.devicePixelRatio), Ur(28, "" + r2.dob), Ur(29, "" + r2.version), Ur(33, v2), Ur(34, p2), Ur(35, g2), Ur(38, "" + !(!navigator || !navigator.globalPrivacyControl)), Kn(0, i2.ts), Kn(1, 0), Kn(35, Ke), Kn(40, (function() {
      try {
        var t3 = document.modelContext;
        return !!t3 && "object" == typeof t3;
      } catch (t4) {
        return false;
      }
    })() ? 1 : null), (u2 = null === window || void 0 === window ? void 0 : window.Zone) && "__symbol__" in u2 && Kn(39, 1), navigator && (Ur(9, navigator.language), null === (a2 = navigator.languages) || void 0 === a2 || a2.slice(0, 3).forEach((function(t3) {
      return Ur(41, t3);
    })), Kn(33, navigator.hardwareConcurrency), Kn(32, navigator.maxTouchPoints), Kn(34, Math.round(navigator.deviceMemory)), (c2 = navigator.userAgentData) && c2.getHighEntropyValues ? c2.getHighEntropyValues(["model", "platformVersion", "architecture"]).then((function(t3) {
      var e3, n3;
      Ur(22, t3.platform), Ur(23, t3.platformVersion), null === (e3 = t3.brands) || void 0 === e3 || e3.forEach((function(t4) {
        Ur(24, t4.brand + "~" + t4.version);
      })), Ur(25, t3.model), Kn(27, t3.mobile ? 1 : 0), ["arm", "arm64"].includes(null === (n3 = t3.architecture) || void 0 === n3 ? void 0 : n3.toLowerCase()) && Kn(41, 1);
    })) : Ur(22, navigator.platform)), screen && (Kn(14, Math.round(screen.width)), Kn(15, Math.round(screen.height)), Kn(16, Math.round(screen.colorDepth))), null === Ze && (Ze = { source: r2.consent ? 6 : 0, ad_Storage: xn.track ? "granted" : "denied", analytics_Storage: xn.track ? "granted" : "denied" }), Gr(), Vr((f2 = Zr(Ze)).analytics_Storage ? 1 : 0), Ve = f2, ao(r2);
  }, stop: function() {
    Ge = null, Qe = false, Je.forEach((function(t2) {
      t2.called = false;
    }));
  } }, { start: function() {
    var t2 = Ge;
    tn = { version: e, sequence: 0, start: 0, duration: 0, projectId: t2.projectId, userId: t2.userId, sessionId: t2.sessionId, pageNum: t2.pageNum, upload: 0, end: 0, applicationPlatform: 0, url: "" };
  }, stop: function() {
    tn = null;
  } }, { start: function() {
    Ne = true, be = 0, ke = 0, Oe = false, _e = 0, Se = [], Ee = [], Me = {}, xe = null;
  }, stop: function() {
    Qn(Te), Sr(true), be = 0, ke = 0, Oe = false, _e = 0, Se = [], Ee = [], Me = {}, xe = null, Ne = false;
  } }, { start: function() {
    v = 6e4, g = 0;
  }, stop: function() {
    Qn(m), g = 0, v = 0;
  } }, { start: function() {
    !xn.lean && xn.upgrade && xn.upgrade("Config"), He = null;
  }, stop: function() {
    He = null;
  } }, { start: function() {
    sa();
  }, stop: function() {
    sa();
  } }], C = [], A = ["address", "password", "contact"], P = ["radio", "checkbox", "range", "button", "reset", "submit"], R = ["password", "secret", "pass", "social", "ssn", "code", "hidden"], L = ["INPUT", "SELECT", "TEXTAREA"], j = ["load", "active", "fixed", "visible", "focus", "show", "collaps", "animat"], Y = [], X = ["input", "textarea", "radio", "button", "canvas", "select"], W = /VM\d/, H = [], q = [], U = null, z = [], F = [], V = null, B = false, G = 0, J = /* @__PURE__ */ new Set(), Z = null, Q = false, $ = za(Fa, 500), tt = [], et = null, nt = null, at = null, it = za(Ga, 25), rt = null, ot = null, ut = null, ct = [], ft = false, ht = [], pt = [], gt = "__clrSId", vt = {}, mt = {}, yt = [], wt = [], bt = [], kt = null, St = false, Et = "__clrAId", Tt = "__clrOCnt", Mt = 20, Nt = [], _t = /* @__PURE__ */ new Set(), xt = /* @__PURE__ */ new Set(), It = [], Ct = {}, Dt = [], At = null, Pt = null, Rt = null, Lt = {}, jt = /* @__PURE__ */ new WeakMap(), Yt = ["data-google-query-id", "data-load-complete", "data-google-container-id"], Xt = /[^0-9\.]/g, Wt = ["title", "alt", "onload", "onfocus", "onerror", "data-drupal-form-submit-last", "aria-label", "integrity", "crossorigin"], Ht = /[\r\n]+/g, qt = j, Ut = 1, zt = null, Ft = [], Vt = [], Bt = {}, Gt = [], Jt = [], Kt = [], Zt = [], Qt = [], $t = [], te = null, ee = null, ne = null, ae = null, ie = null, re = [], oe = null, ue = {}, ce = [], le = false, se = null, de = [], fe = [], he = 3, pe = 60, ge = 10, ve = 1e3, me = [], ye = false, we = null, be = 0, ke = 0, Te = null, _e = 0, Oe = false, Ie = {}, De = {}, Pe = 5e3, Re = {}, Le = [], je = null, Ye = null, Xe = null, We = window.requestIdleCallback || function(t2, e2) {
    var n2 = performance.now(), a2 = new MessageChannel(), i2 = a2.port1, r2 = a2.port2;
    i2.onmessage = function(a3) {
      var i3, o2 = performance.now(), u2 = o2 - n2, c2 = o2 - a3.data;
      c2 > 30 && u2 < e2.timeout ? requestAnimationFrame((function() {
        r2.postMessage(o2);
      })) : (i3 = u2 > e2.timeout, t2({ didTimeout: i3, timeRemaining: function() {
        return i3 ? 30 : Math.max(0, 30 - c2);
      } }));
    }, requestAnimationFrame((function() {
      r2.postMessage(performance.now());
    }));
  }, He = null, Ue = null, ze = null, Fe = false, Ve = null, Be = true, Ge = null, Je = [], Ke = 0, Ze = null, Qe = false, $e = { source: 7, ad_Storage: "denied", analytics_Storage: "denied" }, tn = null, nn = /* @__PURE__ */ new Map(), an = null, rn = null, on = null, un = 0, cn = false, ln = null, sn = 0, dn = 1 / 0, fn = 0, hn = 0, pn = [], gn = /* @__PURE__ */ new Map(), vn = function(t2) {
    "interactionCount" in performance ? sn = performance.interactionCount : t2.interactionId && (dn = Math.min(dn, t2.interactionId), fn = Math.max(fn, t2.interactionId), sn = fn ? (fn - dn) / 7 + 1 : 0);
  }, mn = function() {
    return sn || 0;
  }, yn = function() {
    return mn() - hn;
  }, wn = function() {
    if (!pn.length) return -1;
    var t2 = Math.min(pn.length - 1, Math.floor(yn() / 50));
    return pn[t2].latency;
  }, bn = function() {
    hn = mn(), pn.length = 0, gn.clear();
  }, kn = function(t2) {
    var e2, n2, a2;
    !t2.interactionId || t2.duration < 40 || (vn(t2), e2 = pn[pn.length - 1], ((n2 = gn.get(t2.interactionId)) || pn.length < 10 || t2.duration > (null == e2 ? void 0 : e2.latency)) && (n2 ? t2.duration > n2.latency && (n2.latency = t2.duration) : (a2 = { id: t2.interactionId, latency: t2.duration }, gn.set(a2.id, a2), pn.push(a2)), pn.sort((function(t3, e3) {
      return e3.latency - t3.latency;
    })), pn.length > 10 && pn.splice(10).forEach((function(t3) {
      return gn.delete(t3.id);
    }))));
  }, En = ["navigation", "resource", "longtask", "first-input", "layout-shift", "largest-contentful-paint", "event"], Tn = null, Mn = [{ start: function() {
    !(function() {
      C = [], Kn(26, navigator.webdriver ? 1 : 0);
      try {
        Kn(31, window.top == window.self || window.top == window ? 1 : 2);
      } catch (t2) {
        Kn(31, 0);
      }
    })(), so(window, "error", Nr), Ie = {}, De = {};
  }, stop: function() {
    De = {};
  } }, { start: function() {
    Mi(), Ni(), hr(), se = null, oe = /* @__PURE__ */ new WeakMap(), ue = {}, ce = [], le = !!window.IntersectionObserver, Fi(), Vi(document, true), xn.delayDom ? so(window, "load", (function() {
      Oi();
    })) : Oi(), (function() {
      var t2;
      try {
        window.__clr = window.__clr || {}, (null === (t2 = window.customElements) || void 0 === t2 ? void 0 : t2.define) && !window.__clr.define && (window.__clr.define = window.customElements.define, window.customElements.define = function() {
          return bo() && bi(arguments[0]), window.__clr.define.apply(this, arguments);
        });
      } catch (t3) {
      }
    })(), Yr(), fi(), (function() {
      var t2, e2, n2;
      if (window.Animation && window.Animation.prototype && window.KeyframeEffect && window.KeyframeEffect.prototype && window.KeyframeEffect.prototype.getKeyframes && window.KeyframeEffect.prototype.getTiming && (vi(), St || (St = true, ["play", "pause", "commitStyles", "cancel", "finish"].forEach(yi)), null === kt && (kt = Element.prototype.animate, Element.prototype.animate = function() {
        var t3 = kt.apply(this, arguments);
        return wi(t3, "play"), t3;
      }), document.getAnimations)) for (t2 = 0, e2 = document.getAnimations(); t2 < e2.length; t2++) "finished" === (n2 = e2[t2]).playState ? wi(n2, "finish") : "paused" === n2.playState || "idle" === n2.playState ? wi(n2, "pause") : "running" === n2.playState && wi(n2, "play");
    })();
  }, stop: function() {
    hr(), oe = null, ue = {}, ce = [], se && (se.disconnect(), se = null), le = false, Fi(), (function() {
      var t2, e2, n2;
      for (t2 = 0, e2 = Array.from(xt); t2 < e2.length; t2++) (n2 = e2[t2]) && n2.disconnect();
      xt = /* @__PURE__ */ new Set(), Lt = {}, It = [], Ct = {}, Dt = [], Rt = 0, At = null, jt = /* @__PURE__ */ new WeakMap();
    })(), Mi(), vt = {}, mt = {}, yt = [], wt = [], pi(), vi(), ki(), _t.clear();
  } }, { start: function() {
    de = [], mr(), xa(), Ca(), Ua(), Ra(), Q = false, so(window, "resize", $), Fa(), so(document, "visibilitychange", ri), ri(), so(window, "focus", (function() {
      return ci(1);
    })), so(window, "blur", (function() {
      return ci(0);
    })), (function() {
      if (!ft) try {
        window[In("addEventListener")]("pageshow", lo(li), { capture: false, passive: true }), ft = true;
      } catch (t2) {
      }
    })(), tt = [], Ga(), ti(), Sa(), ni(), so(window, "pagehide", ai);
  }, stop: function() {
    de = [], mr(), xa(), Ca(), Qn(V), F.length > 0 && qa(F[F.length - 1].event), Qn(U), Ra(), Ba(), oi(), ui(), Qn(at), it.cleanup(), tt = [], et = null, nt = null, ti(), Qn(ut), Sa(), ni(), ii();
  } }, { start: function() {
    So(), (function() {
      navigator && navigator.connection && Ur(27, navigator.connection.effectiveType), window.PerformanceObserver && PerformanceObserver.supportedEntryTypes ? "complete" !== document.readyState ? so(window, "load", Zn.bind(this, To, 0)) : To() : Or(3, 0);
    })();
  }, stop: function() {
    Sn && Sn.disconnect(), Sn = null, bn(), Tn = null, So();
  } }, { start: function() {
    ye = true, we = /* @__PURE__ */ new Set(), xn.modules && xn.modules.length > 0 && xn.modules.forEach((function(t2) {
      br(t2);
    }));
  }, stop: function() {
    me.reverse().forEach((function(t2) {
      try {
        t2();
      } catch (t3) {
      }
    })), me = [], ye = false;
  } }], Nn = { __proto__: null, consent: function(t2) {
    void 0 === t2 && (t2 = true), Kr(t2 ? { source: 4, ad_Storage: "granted", analytics_Storage: "granted" } : { source: 4, ad_Storage: "denied", analytics_Storage: "denied" });
  }, consentv2: Kr, dlog: Ur, event: Vn, hashText: $i, identify: function(t2, e2, n2, a2) {
    return void 0 === e2 && (e2 = null), void 0 === n2 && (n2 = null), void 0 === a2 && (a2 = null), ta(this, void 0, void 0, (function() {
      var i2, r2;
      return ea(this, (function(o2) {
        switch (o2.label) {
          case 0:
            return r2 = {}, [4, oa(t2)];
          case 1:
            return r2.userId = o2.sent(), r2.userHint = a2 || ((u2 = t2) && u2.length >= 5 ? u2.substring(0, 2) + Xn(u2.substring(2), "*", "*") : Xn(u2, "*", "*")), ia("userId", [(i2 = r2).userId]), ia("userHint", [i2.userHint]), ia("userType", [ua(t2)]), e2 && (ia("sessionId", [e2]), i2.sessionId = e2), n2 && (ia("pageId", [n2]), i2.pageId = n2), [2, i2];
        }
        var u2;
      }));
    }));
  }, maxMetric: Kn, measure: lo, metadata: function(t2, e2, n2, a2) {
    var i2, r2;
    void 0 === e2 && (e2 = true), void 0 === n2 && (n2 = false), void 0 === a2 && (a2 = false), i2 = xn.lean ? 0 : 1, r2 = false, Ge && (i2 || false === e2) && (t2(Ge, !xn.lean, a2 ? Ze : void 0), r2 = true), !n2 && r2 || Je.push({ callback: t2, wait: e2, recall: n2, called: r2, consentInfo: a2 });
  }, pause: function() {
    bo() && (Vn("clarity", "pause"), null === Ye && (Ye = new Promise((function(t2) {
      Xe = t2;
    }))));
  }, queue: kr, register: function(t2) {
    ye && "function" == typeof t2 && me.push(t2);
  }, resume: function() {
    bo() && (Ye && (Xe(), Ye = null, null === je && Cr()), Vn("clarity", "resume"));
  }, schedule: Ir, set: aa, signal: function(t2) {
    x = t2;
  }, start: _o, stop: Oo, time: Dn, upgrade: Wr, version: e }, _n = window, On = "clarity", xo();
})();
