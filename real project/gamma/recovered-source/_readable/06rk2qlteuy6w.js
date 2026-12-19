;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ec93232d-2a50-acac-8833-6828714ac60c");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 168710, (e) => {
  "use strict";
  function t(e3) {
    return e3 && e3.__esModule ? e3.default : e3;
  }
  function n(e3, t2, n2) {
    return t2 in e3 ? Object.defineProperty(e3, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e3[t2] = n2, e3;
  }
  var o, i, r, s, a, l, c = {}, d = [], h = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  function u(e3, t2) {
    for (var n2 in t2) e3[n2] = t2[n2];
    return e3;
  }
  function p(e3) {
    var t2 = e3.parentNode;
    t2 && t2.removeChild(e3);
  }
  function f(e3, t2, n2) {
    var i2, r2, s2, a2 = {};
    for (s2 in t2) "key" == s2 ? i2 = t2[s2] : "ref" == s2 ? r2 = t2[s2] : a2[s2] = t2[s2];
    if (arguments.length > 2 && (a2.children = arguments.length > 3 ? o.call(arguments, 2) : n2), "function" == typeof e3 && null != e3.defaultProps) for (s2 in e3.defaultProps) void 0 === a2[s2] && (a2[s2] = e3.defaultProps[s2]);
    return _(e3, a2, i2, r2, null);
  }
  function _(e3, t2, n2, o2, s2) {
    var a2 = { type: e3, props: t2, key: n2, ref: o2, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, __h: null, constructor: void 0, __v: null == s2 ? ++r : s2 };
    return null == s2 && null != i.vnode && i.vnode(a2), a2;
  }
  function g() {
    return { current: null };
  }
  function m(e3) {
    return e3.children;
  }
  function v(e3, t2) {
    this.props = e3, this.context = t2;
  }
  function b(e3, t2) {
    if (null == t2) return e3.__ ? b(e3.__, e3.__.__k.indexOf(e3) + 1) : null;
    for (var n2; t2 < e3.__k.length; t2++) if (null != (n2 = e3.__k[t2]) && null != n2.__e) return n2.__e;
    return "function" == typeof e3.type ? b(e3) : null;
  }
  function k(e3) {
    (!e3.__d && (e3.__d = true) && s.push(e3) && !w.__r++ || l !== i.debounceRendering) && ((l = i.debounceRendering) || a)(w);
  }
  function w() {
    for (var e3; w.__r = s.length; ) e3 = s.sort(function(e4, t2) {
      return e4.__v.__b - t2.__v.__b;
    }), s = [], e3.some(function(e4) {
      var t2, n2, o2, i2, r2;
      e4.__d && (i2 = (o2 = e4.__v).__e, (r2 = e4.__P) && (t2 = [], (n2 = u({}, o2)).__v = o2.__v + 1, L(r2, o2, n2, e4.__n, void 0 !== r2.ownerSVGElement, null != o2.__h ? [i2] : null, t2, null == i2 ? b(o2) : i2, o2.__h), E(t2, o2), o2.__e != i2 && (function e5(t3) {
        var n3, o3;
        if (null != (t3 = t3.__) && null != t3.__c) {
          for (t3.__e = t3.__c.base = null, n3 = 0; n3 < t3.__k.length; n3++) if (null != (o3 = t3.__k[n3]) && null != o3.__e) {
            t3.__e = t3.__c.base = o3.__e;
            break;
          }
          return e5(t3);
        }
      })(o2)));
    });
  }
  function y(e3, t2, n2, o2, r2, s2, a2, l2, h2, u2) {
    var f2, g2, v2, k2, w2, y2, C2, S2 = o2 && o2.__k || d, j2 = S2.length;
    for (n2.__k = [], f2 = 0; f2 < t2.length; f2++) if (null != (k2 = n2.__k[f2] = null == (k2 = t2[f2]) || "boolean" == typeof k2 ? null : "string" == typeof k2 || "number" == typeof k2 || "bigint" == typeof k2 ? _(null, k2, null, null, k2) : Array.isArray(k2) ? _(m, { children: k2 }, null, null, null) : k2.__b > 0 ? _(k2.type, k2.props, k2.key, null, k2.__v) : k2)) {
      if (k2.__ = n2, k2.__b = n2.__b + 1, null === (v2 = S2[f2]) || v2 && k2.key == v2.key && k2.type === v2.type) S2[f2] = void 0;
      else for (g2 = 0; g2 < j2; g2++) {
        if ((v2 = S2[g2]) && k2.key == v2.key && k2.type === v2.type) {
          S2[g2] = void 0;
          break;
        }
        v2 = null;
      }
      L(e3, k2, v2 = v2 || c, r2, s2, a2, l2, h2, u2), w2 = k2.__e, (g2 = k2.ref) && v2.ref != g2 && (C2 || (C2 = []), v2.ref && C2.push(v2.ref, null, k2), C2.push(g2, k2.__c || w2, k2)), null != w2 ? (null == y2 && (y2 = w2), "function" == typeof k2.type && k2.__k === v2.__k ? k2.__d = h2 = (function e4(t3, n3, o3) {
        for (var i2, r3 = t3.__k, s3 = 0; r3 && s3 < r3.length; s3++) (i2 = r3[s3]) && (i2.__ = t3, n3 = "function" == typeof i2.type ? e4(i2, n3, o3) : x(o3, i2, i2, r3, i2.__e, n3));
        return n3;
      })(k2, h2, e3) : h2 = x(e3, k2, v2, S2, w2, h2), "function" == typeof n2.type && (n2.__d = h2)) : h2 && v2.__e == h2 && h2.parentNode != e3 && (h2 = b(v2));
    }
    for (n2.__e = y2, f2 = j2; f2--; ) null != S2[f2] && ("function" == typeof n2.type && null != S2[f2].__e && S2[f2].__e == n2.__d && (n2.__d = b(o2, f2 + 1)), (function e4(t3, n3, o3) {
      var r3, s3;
      if (i.unmount && i.unmount(t3), (r3 = t3.ref) && (r3.current && r3.current !== t3.__e || B(r3, null, n3)), null != (r3 = t3.__c)) {
        if (r3.componentWillUnmount) try {
          r3.componentWillUnmount();
        } catch (e5) {
          i.__e(e5, n3);
        }
        r3.base = r3.__P = null;
      }
      if (r3 = t3.__k) for (s3 = 0; s3 < r3.length; s3++) r3[s3] && e4(r3[s3], n3, "function" != typeof t3.type);
      o3 || null == t3.__e || p(t3.__e), t3.__e = t3.__d = void 0;
    })(S2[f2], S2[f2]));
    if (C2) for (f2 = 0; f2 < C2.length; f2++) B(C2[f2], C2[++f2], C2[++f2]);
  }
  function C(e3, t2) {
    return t2 = t2 || [], null == e3 || "boolean" == typeof e3 || (Array.isArray(e3) ? e3.some(function(e4) {
      C(e4, t2);
    }) : t2.push(e3)), t2;
  }
  function x(e3, t2, n2, o2, i2, r2) {
    var s2, a2, l2;
    if (void 0 !== t2.__d) s2 = t2.__d, t2.__d = void 0;
    else if (null == n2 || i2 != r2 || null == i2.parentNode) e: if (null == r2 || r2.parentNode !== e3) e3.appendChild(i2), s2 = null;
    else {
      for (a2 = r2, l2 = 0; (a2 = a2.nextSibling) && l2 < o2.length; l2 += 2) if (a2 == i2) break e;
      e3.insertBefore(i2, r2), s2 = r2;
    }
    return void 0 !== s2 ? s2 : i2.nextSibling;
  }
  function S(e3, t2, n2) {
    "-" === t2[0] ? e3.setProperty(t2, n2) : e3[t2] = null == n2 ? "" : "number" != typeof n2 || h.test(t2) ? n2 : n2 + "px";
  }
  function j(e3, t2, n2, o2, i2) {
    var r2;
    e: if ("style" === t2) if ("string" == typeof n2) e3.style.cssText = n2;
    else {
      if ("string" == typeof o2 && (e3.style.cssText = o2 = ""), o2) for (t2 in o2) n2 && t2 in n2 || S(e3.style, t2, "");
      if (n2) for (t2 in n2) o2 && n2[t2] === o2[t2] || S(e3.style, t2, n2[t2]);
    }
    else if ("o" === t2[0] && "n" === t2[1]) r2 = t2 !== (t2 = t2.replace(/Capture$/, "")), t2 = t2.toLowerCase() in e3 ? t2.toLowerCase().slice(2) : t2.slice(2), e3.l || (e3.l = {}), e3.l[t2 + r2] = n2, n2 ? o2 || e3.addEventListener(t2, r2 ? M : z, r2) : e3.removeEventListener(t2, r2 ? M : z, r2);
    else if ("dangerouslySetInnerHTML" !== t2) {
      if (i2) t2 = t2.replace(/xlink[H:h]/, "h").replace(/sName$/, "s");
      else if ("href" !== t2 && "list" !== t2 && "form" !== t2 && "tabIndex" !== t2 && "download" !== t2 && t2 in e3) try {
        e3[t2] = null == n2 ? "" : n2;
        break e;
      } catch (e4) {
      }
      "function" == typeof n2 || (null != n2 && (false !== n2 || "a" === t2[0] && "r" === t2[1]) ? e3.setAttribute(t2, n2) : e3.removeAttribute(t2));
    }
  }
  function z(e3) {
    this.l[e3.type + false](i.event ? i.event(e3) : e3);
  }
  function M(e3) {
    this.l[e3.type + true](i.event ? i.event(e3) : e3);
  }
  function L(e3, t2, n2, r2, s2, a2, l2, d2, h2) {
    var f2, _2, g2, k2, w2, C2, x2, S2, z2, M2, L2, E2 = t2.type;
    if (void 0 !== t2.constructor) return null;
    null != n2.__h && (h2 = n2.__h, d2 = t2.__e = n2.__e, t2.__h = null, a2 = [d2]), (f2 = i.__b) && f2(t2);
    try {
      e: if ("function" == typeof E2) {
        if (S2 = t2.props, z2 = (f2 = E2.contextType) && r2[f2.__c], M2 = f2 ? z2 ? z2.props.value : f2.__ : r2, n2.__c ? x2 = (_2 = t2.__c = n2.__c).__ = _2.__E : ("prototype" in E2 && E2.prototype.render ? t2.__c = _2 = new E2(S2, M2) : (t2.__c = _2 = new v(S2, M2), _2.constructor = E2, _2.render = P), z2 && z2.sub(_2), _2.props = S2, _2.state || (_2.state = {}), _2.context = M2, _2.__n = r2, g2 = _2.__d = true, _2.__h = []), null == _2.__s && (_2.__s = _2.state), null != E2.getDerivedStateFromProps && (_2.__s == _2.state && (_2.__s = u({}, _2.__s)), u(_2.__s, E2.getDerivedStateFromProps(S2, _2.__s))), k2 = _2.props, w2 = _2.state, g2) null == E2.getDerivedStateFromProps && null != _2.componentWillMount && _2.componentWillMount(), null != _2.componentDidMount && _2.__h.push(_2.componentDidMount);
        else {
          if (null == E2.getDerivedStateFromProps && S2 !== k2 && null != _2.componentWillReceiveProps && _2.componentWillReceiveProps(S2, M2), !_2.__e && null != _2.shouldComponentUpdate && false === _2.shouldComponentUpdate(S2, _2.__s, M2) || t2.__v === n2.__v) {
            _2.props = S2, _2.state = _2.__s, t2.__v !== n2.__v && (_2.__d = false), _2.__v = t2, t2.__e = n2.__e, t2.__k = n2.__k, t2.__k.forEach(function(e4) {
              e4 && (e4.__ = t2);
            }), _2.__h.length && l2.push(_2);
            break e;
          }
          null != _2.componentWillUpdate && _2.componentWillUpdate(S2, _2.__s, M2), null != _2.componentDidUpdate && _2.__h.push(function() {
            _2.componentDidUpdate(k2, w2, C2);
          });
        }
        _2.context = M2, _2.props = S2, _2.state = _2.__s, (f2 = i.__r) && f2(t2), _2.__d = false, _2.__v = t2, _2.__P = e3, f2 = _2.render(_2.props, _2.state, _2.context), _2.state = _2.__s, null != _2.getChildContext && (r2 = u(u({}, r2), _2.getChildContext())), g2 || null == _2.getSnapshotBeforeUpdate || (C2 = _2.getSnapshotBeforeUpdate(k2, w2)), L2 = null != f2 && f2.type === m && null == f2.key ? f2.props.children : f2, y(e3, Array.isArray(L2) ? L2 : [L2], t2, n2, r2, s2, a2, l2, d2, h2), _2.base = t2.__e, t2.__h = null, _2.__h.length && l2.push(_2), x2 && (_2.__E = _2.__ = null), _2.__e = false;
      } else null == a2 && t2.__v === n2.__v ? (t2.__k = n2.__k, t2.__e = n2.__e) : t2.__e = (function(e4, t3, n3, i2, r3, s3, a3, l3) {
        var d3, h3, u2, f3 = n3.props, _3 = t3.props, g3 = t3.type, m2 = 0;
        if ("svg" === g3 && (r3 = true), null != s3) {
          for (; m2 < s3.length; m2++) if ((d3 = s3[m2]) && "setAttribute" in d3 == !!g3 && (g3 ? d3.localName === g3 : 3 === d3.nodeType)) {
            e4 = d3, s3[m2] = null;
            break;
          }
        }
        if (null == e4) {
          if (null === g3) return document.createTextNode(_3);
          e4 = r3 ? document.createElementNS("http://www.w3.org/2000/svg", g3) : document.createElement(g3, _3.is && _3), s3 = null, l3 = false;
        }
        if (null === g3) f3 === _3 || l3 && e4.data === _3 || (e4.data = _3);
        else {
          if (s3 = s3 && o.call(e4.childNodes), h3 = (f3 = n3.props || c).dangerouslySetInnerHTML, u2 = _3.dangerouslySetInnerHTML, !l3) {
            if (null != s3) for (f3 = {}, m2 = 0; m2 < e4.attributes.length; m2++) f3[e4.attributes[m2].name] = e4.attributes[m2].value;
            (u2 || h3) && (u2 && (h3 && u2.__html == h3.__html || u2.__html === e4.innerHTML) || (e4.innerHTML = u2 && u2.__html || ""));
          }
          if ((function(e5, t4, n4, o2, i3) {
            var r4;
            for (r4 in n4) "children" === r4 || "key" === r4 || r4 in t4 || j(e5, r4, null, n4[r4], o2);
            for (r4 in t4) i3 && "function" != typeof t4[r4] || "children" === r4 || "key" === r4 || "value" === r4 || "checked" === r4 || n4[r4] === t4[r4] || j(e5, r4, t4[r4], n4[r4], o2);
          })(e4, _3, f3, r3, l3), u2) t3.__k = [];
          else if (y(e4, Array.isArray(m2 = t3.props.children) ? m2 : [m2], t3, n3, i2, r3 && "foreignObject" !== g3, s3, a3, s3 ? s3[0] : n3.__k && b(n3, 0), l3), null != s3) for (m2 = s3.length; m2--; ) null != s3[m2] && p(s3[m2]);
          l3 || ("value" in _3 && void 0 !== (m2 = _3.value) && (m2 !== f3.value || m2 !== e4.value || "progress" === g3 && !m2) && j(e4, "value", m2, f3.value, false), "checked" in _3 && void 0 !== (m2 = _3.checked) && m2 !== e4.checked && j(e4, "checked", m2, f3.checked, false));
        }
        return e4;
      })(n2.__e, t2, n2, r2, s2, a2, l2, h2);
      (f2 = i.diffed) && f2(t2);
    } catch (e4) {
      t2.__v = null, (h2 || null != a2) && (t2.__e = d2, t2.__h = !!h2, a2[a2.indexOf(d2)] = null), i.__e(e4, t2, n2);
    }
  }
  function E(e3, t2) {
    i.__c && i.__c(t2, e3), e3.some(function(t3) {
      try {
        e3 = t3.__h, t3.__h = [], e3.some(function(e4) {
          e4.call(t3);
        });
      } catch (e4) {
        i.__e(e4, t3.__v);
      }
    });
  }
  function B(e3, t2, n2) {
    try {
      "function" == typeof e3 ? e3(t2) : e3.current = t2;
    } catch (e4) {
      i.__e(e4, n2);
    }
  }
  function P(e3, t2, n2) {
    return this.constructor(e3, n2);
  }
  function R(e3, t2, n2) {
    var r2, s2, a2;
    i.__ && i.__(e3, t2), s2 = (r2 = "function" == typeof n2) ? null : n2 && n2.__k || t2.__k, a2 = [], L(t2, e3 = (!r2 && n2 || t2).__k = f(m, null, [e3]), s2 || c, c, void 0 !== t2.ownerSVGElement, !r2 && n2 ? [n2] : s2 ? null : t2.firstChild ? o.call(t2.childNodes) : null, a2, !r2 && n2 ? n2 : s2 ? s2.__e : t2.firstChild, r2), E(a2, e3);
  }
  o = d.slice, i = { __e: function(e3, t2) {
    for (var n2, o2, i2; t2 = t2.__; ) if ((n2 = t2.__c) && !n2.__) try {
      if ((o2 = n2.constructor) && null != o2.getDerivedStateFromError && (n2.setState(o2.getDerivedStateFromError(e3)), i2 = n2.__d), null != n2.componentDidCatch && (n2.componentDidCatch(e3), i2 = n2.__d), i2) return n2.__E = n2;
    } catch (t3) {
      e3 = t3;
    }
    throw e3;
  } }, r = 0, v.prototype.setState = function(e3, t2) {
    var n2;
    n2 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = u({}, this.state), "function" == typeof e3 && (e3 = e3(u({}, n2), this.props)), e3 && u(n2, e3), null != e3 && this.__v && (t2 && this.__h.push(t2), k(this));
  }, v.prototype.forceUpdate = function(e3) {
    this.__v && (this.__e = true, e3 && this.__h.push(e3), k(this));
  }, v.prototype.render = m, s = [], a = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, w.__r = 0;
  var A = 0;
  function H(e3, t2, n2, o2, r2) {
    var s2, a2, l2 = {};
    for (a2 in t2) "ref" == a2 ? s2 = t2[a2] : l2[a2] = t2[a2];
    var c2 = { type: e3, props: l2, key: n2, ref: s2, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, __h: null, constructor: void 0, __v: --A, __source: o2, __self: r2 };
    if ("function" == typeof e3 && (s2 = e3.defaultProps)) for (a2 in s2) void 0 === l2[a2] && (l2[a2] = s2[a2]);
    return i.vnode && i.vnode(c2), c2;
  }
  var T = function(e3, t2) {
    try {
      window.localStorage[`emoji-mart.${e3}`] = JSON.stringify(t2);
    } catch (e4) {
    }
  }, I = function(e3) {
    try {
      let t2 = window.localStorage[`emoji-mart.${e3}`];
      if (t2) return JSON.parse(t2);
    } catch (e4) {
    }
  };
  let D = /* @__PURE__ */ new Map(), O = [{ v: 14, emoji: "\u{1FAE0}" }, { v: 13.1, emoji: "\u{1F636}\u200D\u{1F32B}\uFE0F" }, { v: 13, emoji: "\u{1F978}" }, { v: 12.1, emoji: "\u{1F9D1}\u200D\u{1F9B0}" }, { v: 12, emoji: "\u{1F971}" }, { v: 11, emoji: "\u{1F970}" }, { v: 5, emoji: "\u{1F929}" }, { v: 4, emoji: "\u{1F471}\u200D\u2640\uFE0F" }, { v: 3, emoji: "\u{1F923}" }, { v: 2, emoji: "\u{1F44B}\u{1F3FB}" }, { v: 1, emoji: "\u{1F643}" }];
  function $(e3) {
    if (D.has(e3)) return D.get(e3);
    let t2 = F(e3);
    return D.set(e3, t2), t2;
  }
  let F = (() => {
    let e3 = null;
    try {
      navigator.userAgent.includes("jsdom") || (e3 = document.createElement("canvas").getContext("2d"));
    } catch {
    }
    return e3 ? (e3.font = "12px Arial, Sans-Serif", e3.textBaseline = "top", e3.canvas.width = 40, e3.canvas.height = 25, (t2) => {
      e3.clearRect(0, 0, 40, 25), e3.fillStyle = "#FF0000", e3.fillText(t2, 0, 22), e3.fillStyle = "#0000FF", e3.fillText(t2, 20, 22);
      let n2 = e3.getImageData(0, 0, 20, 25).data, o2 = n2.length, i2 = 0;
      for (; i2 < o2 && !n2[i2 + 3]; i2 += 4) ;
      if (i2 >= o2) return false;
      let r2 = 20 + i2 / 4 % 20, s2 = Math.floor(i2 / 4 / 20), a2 = e3.getImageData(r2, s2, 1, 1).data;
      return n2[i2] === a2[0] && n2[i2 + 2] === a2[2] && !(e3.measureText(t2).width >= 20);
    }) : () => false;
  })();
  var V = function() {
    for (let { v: e3, emoji: t2 } of O) if ($(t2)) return e3;
  };
  let U = ["+1", "grinning", "kissing_heart", "heart_eyes", "laughing", "stuck_out_tongue_winking_eye", "sweat_smile", "joy", "scream", "disappointed", "unamused", "weary", "sob", "sunglasses", "heart"], N = null;
  var q = { add: function(e3) {
    N || (N = I("frequently") || {});
    let t2 = e3.id || e3;
    t2 && (N[t2] || (N[t2] = 0), N[t2] += 1, T("last", t2), T("frequently", N));
  }, get: function({ maxFrequentRows: e3, perLine: t2 }) {
    if (!e3) return [];
    N || (N = I("frequently"));
    let n2 = [];
    if (!N) {
      for (let e4 in N = {}, U.slice(0, t2)) {
        let o3 = U[e4];
        N[o3] = t2 - e4, n2.push(o3);
      }
      return n2;
    }
    let o2 = e3 * t2, i2 = I("last");
    for (let e4 in N) n2.push(e4);
    if (n2.sort((e4, t3) => {
      let n3 = N[t3], o3 = N[e4];
      return n3 == o3 ? e4.localeCompare(t3) : n3 - o3;
    }), n2.length > o2) {
      let e4 = n2.slice(o2);
      for (let t3 of (n2 = n2.slice(0, o2), e4)) t3 != i2 && delete N[t3];
      i2 && -1 == n2.indexOf(i2) && (delete N[n2[n2.length - 1]], n2.splice(-1, 1, i2)), T("frequently", N);
    }
    return n2;
  } }, W = {};
  W = JSON.parse('{"search":"Search","search_no_results_1":"Oh no!","search_no_results_2":"That emoji couldn\u2019t be found","pick":"Pick an emoji\u2026","add_custom":"Add custom emoji","categories":{"activity":"Activity","custom":"Custom","flags":"Flags","foods":"Food & Drink","frequent":"Frequently used","nature":"Animals & Nature","objects":"Objects","people":"Smileys & People","places":"Travel & Places","search":"Search Results","symbols":"Symbols"},"skins":{"1":"Default","2":"Light","3":"Medium-Light","4":"Medium","5":"Medium-Dark","6":"Dark","choose":"Choose default skin tone"}}');
  var K = { autoFocus: { value: false }, emojiButtonColors: { value: null }, emojiButtonRadius: { value: "100%" }, emojiButtonSize: { value: 36 }, emojiSize: { value: 24 }, emojiVersion: { value: 14, choices: [1, 2, 3, 4, 5, 11, 12, 12.1, 13, 13.1, 14] }, icons: { value: "auto", choices: ["auto", "outline", "solid"] }, locale: { value: "en", choices: ["en", "ar", "cs", "de", "es", "fa", "fi", "fr", "it", "ja", "nl", "pl", "pt", "ru", "uk", "zh"] }, maxFrequentRows: { value: 4 }, navPosition: { value: "top", choices: ["top", "bottom", "none"] }, noCountryFlags: { value: false }, noResultsEmoji: { value: null }, perLine: { value: 9 }, previewEmoji: { value: null }, previewPosition: { value: "bottom", choices: ["top", "bottom", "none"] }, searchPosition: { value: "sticky", choices: ["sticky", "static", "none"] }, set: { value: "native", choices: ["native", "apple", "facebook", "google", "twitter"] }, skin: { value: 1, choices: [1, 2, 3, 4, 5, 6] }, skinTonePosition: { value: "preview", choices: ["preview", "search", "none"] }, theme: { value: "auto", choices: ["auto", "light", "dark"] }, categories: null, categoryIcons: null, custom: null, data: null, i18n: null, getImageURL: null, getSpritesheetURL: null, onAddCustomEmoji: null, onClickOutside: null, onEmojiSelect: null, stickySearch: { deprecated: true, value: true } };
  let G = null, J = null, X = {};
  async function Y(e3) {
    if (X[e3]) return X[e3];
    let t2 = await fetch(e3), n2 = await t2.json();
    return X[e3] = n2, n2;
  }
  let Z = null, Q = null, ee = false;
  function et(e3, { caller: t2 } = {}) {
    return Z || (Z = new Promise((e4) => {
      Q = e4;
    })), e3 ? en(e3) : t2 && !ee && console.warn(`\`${t2}\` requires data to be initialized first. Promise will be pending until \`init\` is called.`), Z;
  }
  async function en(e3) {
    ee = true;
    let { emojiVersion: n2, set: o2, locale: i2 } = e3;
    if (n2 || (n2 = K.emojiVersion.value), o2 || (o2 = K.set.value), i2 || (i2 = K.locale.value), J) J.categories = J.categories.filter((e4) => !e4.name);
    else for (let t2 in (J = ("function" == typeof e3.data ? await e3.data() : e3.data) || await Y(`https://cdn.jsdelivr.net/npm/@emoji-mart/data@latest/sets/${n2}/${o2}.json`)).emoticons = {}, J.natives = {}, J.categories.unshift({ id: "frequent", emojis: [] }), J.aliases) {
      let e4 = J.aliases[t2], n3 = J.emojis[e4];
      n3 && (n3.aliases || (n3.aliases = []), n3.aliases.push(t2));
    }
    if (G = ("function" == typeof e3.i18n ? await e3.i18n() : e3.i18n) || ("en" == i2 ? t(W) : await Y(`https://cdn.jsdelivr.net/npm/@emoji-mart/data@latest/i18n/${i2}.json`)), e3.custom) for (let t2 in e3.custom) {
      t2 = parseInt(t2);
      let n3 = e3.custom[t2], o3 = e3.custom[t2 - 1];
      if (n3.emojis && n3.emojis.length) for (let e4 of (n3.id || (n3.id = `custom_${t2 + 1}`), n3.name || (n3.name = G.categories.custom), o3 && !n3.icon && (n3.target = o3.target || o3), J.categories.push(n3), n3.emojis)) J.emojis[e4.id] = e4;
    }
    e3.categories && (J.categories = J.categories.filter((t2) => -1 != e3.categories.indexOf(t2.id)).sort((t2, n3) => e3.categories.indexOf(t2.id) - e3.categories.indexOf(n3.id)));
    let r2 = null, s2 = null;
    "native" == o2 && (r2 = V(), s2 = e3.noCountryFlags || !$("\u{1F1E8}\u{1F1E6}"));
    let a2 = J.categories.length, l2 = false;
    for (; a2--; ) {
      let t2 = J.categories[a2];
      if ("frequent" == t2.id) {
        let { maxFrequentRows: n4, perLine: o4 } = e3;
        n4 || (n4 = K.maxFrequentRows.value), o4 || (o4 = K.perLine.value), t2.emojis = q.get({ maxFrequentRows: n4, perLine: o4 });
      }
      if (!t2.emojis || !t2.emojis.length) {
        J.categories.splice(a2, 1);
        continue;
      }
      let { categoryIcons: n3 } = e3;
      if (n3) {
        let e4 = n3[t2.id];
        e4 && !t2.icon && (t2.icon = e4);
      }
      let o3 = t2.emojis.length;
      for (; o3--; ) {
        let e4 = t2.emojis[o3], n4 = e4.id ? e4 : J.emojis[e4], i3 = () => {
          t2.emojis.splice(o3, 1);
        };
        if (!n4 || r2 && n4.version > r2 || s2 && "flags" == t2.id && !ea.includes(n4.id)) {
          i3();
          continue;
        }
        if (!n4.search) {
          if (l2 = true, n4.search = "," + [[n4.id, false], [n4.name, true], [n4.keywords, false], [n4.emoticons, false]].map(([e6, t3]) => {
            if (e6) return (Array.isArray(e6) ? e6 : [e6]).map((e7) => (t3 ? e7.split(/[-|_|\s]+/) : [e7]).map((e8) => e8.toLowerCase())).flat();
          }).flat().filter((e6) => e6 && e6.trim()).join(","), n4.emoticons) for (let e6 of n4.emoticons) J.emoticons[e6] || (J.emoticons[e6] = n4.id);
          let e5 = 0;
          for (let t3 of n4.skins) {
            if (!t3) continue;
            e5++;
            let { native: o4 } = t3;
            o4 && (J.natives[o4] = n4.id, n4.search += `,${o4}`);
            let i4 = 1 == e5 ? "" : `:skin-tone-${e5}:`;
            t3.shortcodes = `:${n4.id}:${i4}`;
          }
        }
      }
    }
    l2 && es.reset(), Q();
  }
  function eo(e3, t2, n2) {
    e3 || (e3 = {});
    let o2 = {};
    for (let i2 in t2) o2[i2] = ei(i2, e3, t2, n2);
    return o2;
  }
  function ei(e3, t2, n2, o2) {
    let i2 = n2[e3], r2 = o2 && o2.getAttribute(e3) || (null != t2[e3] && void 0 != t2[e3] ? t2[e3] : null);
    return i2 && (null != r2 && i2.value && typeof i2.value != typeof r2 && (r2 = "boolean" == typeof i2.value ? "false" != r2 : i2.value.constructor(r2)), i2.transform && r2 && (r2 = i2.transform(r2)), (null == r2 || i2.choices && -1 == i2.choices.indexOf(r2)) && (r2 = i2.value)), r2;
  }
  let er = null;
  var es = { search: async function(e3, { maxResults: t2, caller: n2 } = {}) {
    let o2, i2;
    if (!e3 || !e3.trim().length) return null;
    t2 || (t2 = 90), await et(null, { caller: n2 || "SearchIndex.search" });
    let r2 = e3.toLowerCase().replace(/(\w)-/, "$1 ").split(/[\s|,]+/).filter((e4, t3, n3) => e4.trim() && n3.indexOf(e4) == t3);
    if (!r2.length) return;
    let s2 = er || (er = Object.values(J.emojis));
    for (let e4 of r2) {
      if (!s2.length) break;
      for (let t3 of (o2 = [], i2 = {}, s2)) {
        if (!t3.search) continue;
        let n3 = t3.search.indexOf(`,${e4}`);
        -1 != n3 && (o2.push(t3), i2[t3.id] || (i2[t3.id] = 0), i2[t3.id] += t3.id == e4 ? 0 : n3 + 1);
      }
      s2 = o2;
    }
    return o2.length < 2 || (o2.sort((e4, t3) => {
      let n3 = i2[e4.id], o3 = i2[t3.id];
      return n3 == o3 ? e4.id.localeCompare(t3.id) : n3 - o3;
    }), o2.length > t2 && (o2 = o2.slice(0, t2))), o2;
  }, get: function(e3) {
    return e3.id ? e3 : J.emojis[e3] || J.emojis[J.aliases[e3]] || J.emojis[J.natives[e3]];
  }, reset: function() {
    er = null;
  }, SHORTCODES_REGEX: /^(?:\:([^\:]+)\:)(?:\:skin-tone-(\d)\:)?$/ };
  let ea = ["checkered_flag", "crossed_flags", "pirate_flag", "rainbow-flag", "transgender_flag", "triangular_flag_on_post", "waving_black_flag", "waving_white_flag"];
  async function el(e3 = 1) {
    for (let t2 in [...Array(e3).keys()]) await new Promise(requestAnimationFrame);
  }
  function ec(e3, { skinIndex: t2 } = {}) {
    let n2 = e3.skins[t2] || (t2 = 0, e3.skins[t2]), o2 = { id: e3.id, name: e3.name, native: n2.native, unified: n2.unified, keywords: e3.keywords, shortcodes: n2.shortcodes || e3.shortcodes };
    return e3.skins.length > 1 && (o2.skin = t2 + 1), n2.src && (o2.src = n2.src), e3.aliases && e3.aliases.length && (o2.aliases = e3.aliases), e3.emoticons && e3.emoticons.length && (o2.emoticons = e3.emoticons), o2;
  }
  async function ed(e3) {
    let t2 = await es.search(e3, { maxResults: 1, caller: "getEmojiDataFromNative" });
    if (!t2 || !t2.length) return null;
    let n2 = t2[0], o2 = 0;
    for (let t3 of n2.skins) {
      if (t3.native == e3) break;
      o2++;
    }
    return ec(n2, { skinIndex: o2 });
  }
  let eh = { activity: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: H("path", { d: "M12 0C5.373 0 0 5.372 0 12c0 6.627 5.373 12 12 12 6.628 0 12-5.373 12-12 0-6.628-5.372-12-12-12m9.949 11H17.05c.224-2.527 1.232-4.773 1.968-6.113A9.966 9.966 0 0 1 21.949 11M13 11V2.051a9.945 9.945 0 0 1 4.432 1.564c-.858 1.491-2.156 4.22-2.392 7.385H13zm-2 0H8.961c-.238-3.165-1.536-5.894-2.393-7.385A9.95 9.95 0 0 1 11 2.051V11zm0 2v8.949a9.937 9.937 0 0 1-4.432-1.564c.857-1.492 2.155-4.221 2.393-7.385H11zm4.04 0c.236 3.164 1.534 5.893 2.392 7.385A9.92 9.92 0 0 1 13 21.949V13h2.04zM4.982 4.887C5.718 6.227 6.726 8.473 6.951 11h-4.9a9.977 9.977 0 0 1 2.931-6.113M2.051 13h4.9c-.226 2.527-1.233 4.771-1.969 6.113A9.972 9.972 0 0 1 2.051 13m16.967 6.113c-.735-1.342-1.744-3.586-1.968-6.113h4.899a9.961 9.961 0 0 1-2.931 6.113" }) }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M16.17 337.5c0 44.98 7.565 83.54 13.98 107.9C35.22 464.3 50.46 496 174.9 496c9.566 0 19.59-.4707 29.84-1.271L17.33 307.3C16.53 317.6 16.17 327.7 16.17 337.5zM495.8 174.5c0-44.98-7.565-83.53-13.98-107.9c-4.688-17.54-18.34-31.23-36.04-35.95C435.5 27.91 392.9 16 337 16c-9.564 0-19.59 .4707-29.84 1.271l187.5 187.5C495.5 194.4 495.8 184.3 495.8 174.5zM26.77 248.8l236.3 236.3c142-36.1 203.9-150.4 222.2-221.1L248.9 26.87C106.9 62.96 45.07 177.2 26.77 248.8zM256 335.1c0 9.141-7.474 16-16 16c-4.094 0-8.188-1.564-11.31-4.689L164.7 283.3C161.6 280.2 160 276.1 160 271.1c0-8.529 6.865-16 16-16c4.095 0 8.189 1.562 11.31 4.688l64.01 64C254.4 327.8 256 331.9 256 335.1zM304 287.1c0 9.141-7.474 16-16 16c-4.094 0-8.188-1.564-11.31-4.689L212.7 235.3C209.6 232.2 208 228.1 208 223.1c0-9.141 7.473-16 16-16c4.094 0 8.188 1.562 11.31 4.688l64.01 64.01C302.5 279.8 304 283.9 304 287.1zM256 175.1c0-9.141 7.473-16 16-16c4.094 0 8.188 1.562 11.31 4.688l64.01 64.01c3.125 3.125 4.688 7.219 4.688 11.31c0 9.133-7.468 16-16 16c-4.094 0-8.189-1.562-11.31-4.688l-64.01-64.01C257.6 184.2 256 180.1 256 175.1z" }) }) }, custom: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 448 512", children: H("path", { d: "M417.1 368c-5.937 10.27-16.69 16-27.75 16c-5.422 0-10.92-1.375-15.97-4.281L256 311.4V448c0 17.67-14.33 32-31.1 32S192 465.7 192 448V311.4l-118.3 68.29C68.67 382.6 63.17 384 57.75 384c-11.06 0-21.81-5.734-27.75-16c-8.828-15.31-3.594-34.88 11.72-43.72L159.1 256L41.72 187.7C26.41 178.9 21.17 159.3 29.1 144C36.63 132.5 49.26 126.7 61.65 128.2C65.78 128.7 69.88 130.1 73.72 132.3L192 200.6V64c0-17.67 14.33-32 32-32S256 46.33 256 64v136.6l118.3-68.29c3.838-2.213 7.939-3.539 12.07-4.051C398.7 126.7 411.4 132.5 417.1 144c8.828 15.31 3.594 34.88-11.72 43.72L288 256l118.3 68.28C421.6 333.1 426.8 352.7 417.1 368z" }) }), flags: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: H("path", { d: "M0 0l6.084 24H8L1.916 0zM21 5h-4l-1-4H4l3 12h3l1 4h13L21 5zM6.563 3h7.875l2 8H8.563l-2-8zm8.832 10l-2.856 1.904L12.063 13h3.332zM19 13l-1.5-6h1.938l2 8H16l3-2z" }) }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M64 496C64 504.8 56.75 512 48 512h-32C7.25 512 0 504.8 0 496V32c0-17.75 14.25-32 32-32s32 14.25 32 32V496zM476.3 0c-6.365 0-13.01 1.35-19.34 4.233c-45.69 20.86-79.56 27.94-107.8 27.94c-59.96 0-94.81-31.86-163.9-31.87C160.9 .3055 131.6 4.867 96 15.75v350.5c32-9.984 59.87-14.1 84.85-14.1c73.63 0 124.9 31.78 198.6 31.78c31.91 0 68.02-5.971 111.1-23.09C504.1 355.9 512 344.4 512 332.1V30.73C512 11.1 495.3 0 476.3 0z" }) }) }, foods: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: H("path", { d: "M17 4.978c-1.838 0-2.876.396-3.68.934.513-1.172 1.768-2.934 4.68-2.934a1 1 0 0 0 0-2c-2.921 0-4.629 1.365-5.547 2.512-.064.078-.119.162-.18.244C11.73 1.838 10.798.023 9.207.023 8.579.022 7.85.306 7 .978 5.027 2.54 5.329 3.902 6.492 4.999 3.609 5.222 0 7.352 0 12.969c0 4.582 4.961 11.009 9 11.009 1.975 0 2.371-.486 3-1 .629.514 1.025 1 3 1 4.039 0 9-6.418 9-11 0-5.953-4.055-8-7-8M8.242 2.546c.641-.508.943-.523.965-.523.426.169.975 1.405 1.357 3.055-1.527-.629-2.741-1.352-2.98-1.846.059-.112.241-.356.658-.686M15 21.978c-1.08 0-1.21-.109-1.559-.402l-.176-.146c-.367-.302-.816-.452-1.266-.452s-.898.15-1.266.452l-.176.146c-.347.292-.477.402-1.557.402-2.813 0-7-5.389-7-9.009 0-5.823 4.488-5.991 5-5.991 1.939 0 2.484.471 3.387 1.251l.323.276a1.995 1.995 0 0 0 2.58 0l.323-.276c.902-.78 1.447-1.251 3.387-1.251.512 0 5 .168 5 6 0 3.617-4.187 9-7 9" }) }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M481.9 270.1C490.9 279.1 496 291.3 496 304C496 316.7 490.9 328.9 481.9 337.9C472.9 346.9 460.7 352 448 352H64C51.27 352 39.06 346.9 30.06 337.9C21.06 328.9 16 316.7 16 304C16 291.3 21.06 279.1 30.06 270.1C39.06 261.1 51.27 256 64 256H448C460.7 256 472.9 261.1 481.9 270.1zM475.3 388.7C478.3 391.7 480 395.8 480 400V416C480 432.1 473.3 449.3 461.3 461.3C449.3 473.3 432.1 480 416 480H96C79.03 480 62.75 473.3 50.75 461.3C38.74 449.3 32 432.1 32 416V400C32 395.8 33.69 391.7 36.69 388.7C39.69 385.7 43.76 384 48 384H464C468.2 384 472.3 385.7 475.3 388.7zM50.39 220.8C45.93 218.6 42.03 215.5 38.97 211.6C35.91 207.7 33.79 203.2 32.75 198.4C31.71 193.5 31.8 188.5 32.99 183.7C54.98 97.02 146.5 32 256 32C365.5 32 457 97.02 479 183.7C480.2 188.5 480.3 193.5 479.2 198.4C478.2 203.2 476.1 207.7 473 211.6C469.1 215.5 466.1 218.6 461.6 220.8C457.2 222.9 452.3 224 447.3 224H64.67C59.73 224 54.84 222.9 50.39 220.8zM372.7 116.7C369.7 119.7 368 123.8 368 128C368 131.2 368.9 134.3 370.7 136.9C372.5 139.5 374.1 141.6 377.9 142.8C380.8 143.1 384 144.3 387.1 143.7C390.2 143.1 393.1 141.6 395.3 139.3C397.6 137.1 399.1 134.2 399.7 131.1C400.3 128 399.1 124.8 398.8 121.9C397.6 118.1 395.5 116.5 392.9 114.7C390.3 112.9 387.2 111.1 384 111.1C379.8 111.1 375.7 113.7 372.7 116.7V116.7zM244.7 84.69C241.7 87.69 240 91.76 240 96C240 99.16 240.9 102.3 242.7 104.9C244.5 107.5 246.1 109.6 249.9 110.8C252.8 111.1 256 112.3 259.1 111.7C262.2 111.1 265.1 109.6 267.3 107.3C269.6 105.1 271.1 102.2 271.7 99.12C272.3 96.02 271.1 92.8 270.8 89.88C269.6 86.95 267.5 84.45 264.9 82.7C262.3 80.94 259.2 79.1 256 79.1C251.8 79.1 247.7 81.69 244.7 84.69V84.69zM116.7 116.7C113.7 119.7 112 123.8 112 128C112 131.2 112.9 134.3 114.7 136.9C116.5 139.5 118.1 141.6 121.9 142.8C124.8 143.1 128 144.3 131.1 143.7C134.2 143.1 137.1 141.6 139.3 139.3C141.6 137.1 143.1 134.2 143.7 131.1C144.3 128 143.1 124.8 142.8 121.9C141.6 118.1 139.5 116.5 136.9 114.7C134.3 112.9 131.2 111.1 128 111.1C123.8 111.1 119.7 113.7 116.7 116.7L116.7 116.7z" }) }) }, frequent: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: [H("path", { d: "M13 4h-2l-.001 7H9v2h2v2h2v-2h4v-2h-4z" }), H("path", { d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10" })] }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512zM232 256C232 264 236 271.5 242.7 275.1L338.7 339.1C349.7 347.3 364.6 344.3 371.1 333.3C379.3 322.3 376.3 307.4 365.3 300L280 243.2V120C280 106.7 269.3 96 255.1 96C242.7 96 231.1 106.7 231.1 120L232 256z" }) }) }, nature: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: [H("path", { d: "M15.5 8a1.5 1.5 0 1 0 .001 3.001A1.5 1.5 0 0 0 15.5 8M8.5 8a1.5 1.5 0 1 0 .001 3.001A1.5 1.5 0 0 0 8.5 8" }), H("path", { d: "M18.933 0h-.027c-.97 0-2.138.787-3.018 1.497-1.274-.374-2.612-.51-3.887-.51-1.285 0-2.616.133-3.874.517C7.245.79 6.069 0 5.093 0h-.027C3.352 0 .07 2.67.002 7.026c-.039 2.479.276 4.238 1.04 5.013.254.258.882.677 1.295.882.191 3.177.922 5.238 2.536 6.38.897.637 2.187.949 3.2 1.102C8.04 20.6 8 20.795 8 21c0 1.773 2.35 3 4 3 1.648 0 4-1.227 4-3 0-.201-.038-.393-.072-.586 2.573-.385 5.435-1.877 5.925-7.587.396-.22.887-.568 1.104-.788.763-.774 1.079-2.534 1.04-5.013C23.929 2.67 20.646 0 18.933 0M3.223 9.135c-.237.281-.837 1.155-.884 1.238-.15-.41-.368-1.349-.337-3.291.051-3.281 2.478-4.972 3.091-5.031.256.015.731.27 1.265.646-1.11 1.171-2.275 2.915-2.352 5.125-.133.546-.398.858-.783 1.313M12 22c-.901 0-1.954-.693-2-1 0-.654.475-1.236 1-1.602V20a1 1 0 1 0 2 0v-.602c.524.365 1 .947 1 1.602-.046.307-1.099 1-2 1m3-3.48v.02a4.752 4.752 0 0 0-1.262-1.02c1.092-.516 2.239-1.334 2.239-2.217 0-1.842-1.781-2.195-3.977-2.195-2.196 0-3.978.354-3.978 2.195 0 .883 1.148 1.701 2.238 2.217A4.8 4.8 0 0 0 9 18.539v-.025c-1-.076-2.182-.281-2.973-.842-1.301-.92-1.838-3.045-1.853-6.478l.023-.041c.496-.826 1.49-1.45 1.804-3.102 0-2.047 1.357-3.631 2.362-4.522C9.37 3.178 10.555 3 11.948 3c1.447 0 2.685.192 3.733.57 1 .9 2.316 2.465 2.316 4.48.313 1.651 1.307 2.275 1.803 3.102.035.058.068.117.102.178-.059 5.967-1.949 7.01-4.902 7.19m6.628-8.202c-.037-.065-.074-.13-.113-.195a7.587 7.587 0 0 0-.739-.987c-.385-.455-.648-.768-.782-1.313-.076-2.209-1.241-3.954-2.353-5.124.531-.376 1.004-.63 1.261-.647.636.071 3.044 1.764 3.096 5.031.027 1.81-.347 3.218-.37 3.235" })] }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 576 512", children: H("path", { d: "M332.7 19.85C334.6 8.395 344.5 0 356.1 0C363.6 0 370.6 3.52 375.1 9.502L392 32H444.1C456.8 32 469.1 37.06 478.1 46.06L496 64H552C565.3 64 576 74.75 576 88V112C576 156.2 540.2 192 496 192H426.7L421.6 222.5L309.6 158.5L332.7 19.85zM448 64C439.2 64 432 71.16 432 80C432 88.84 439.2 96 448 96C456.8 96 464 88.84 464 80C464 71.16 456.8 64 448 64zM416 256.1V480C416 497.7 401.7 512 384 512H352C334.3 512 320 497.7 320 480V364.8C295.1 377.1 268.8 384 240 384C211.2 384 184 377.1 160 364.8V480C160 497.7 145.7 512 128 512H96C78.33 512 64 497.7 64 480V249.8C35.23 238.9 12.64 214.5 4.836 183.3L.9558 167.8C-3.331 150.6 7.094 133.2 24.24 128.1C41.38 124.7 58.76 135.1 63.05 152.2L66.93 167.8C70.49 182 83.29 191.1 97.97 191.1H303.8L416 256.1z" }) }) }, objects: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: [H("path", { d: "M12 0a9 9 0 0 0-5 16.482V21s2.035 3 5 3 5-3 5-3v-4.518A9 9 0 0 0 12 0zm0 2c3.86 0 7 3.141 7 7s-3.14 7-7 7-7-3.141-7-7 3.14-7 7-7zM9 17.477c.94.332 1.946.523 3 .523s2.06-.19 3-.523v.834c-.91.436-1.925.689-3 .689a6.924 6.924 0 0 1-3-.69v-.833zm.236 3.07A8.854 8.854 0 0 0 12 21c.965 0 1.888-.167 2.758-.451C14.155 21.173 13.153 22 12 22c-1.102 0-2.117-.789-2.764-1.453z" }), H("path", { d: "M14.745 12.449h-.004c-.852-.024-1.188-.858-1.577-1.824-.421-1.061-.703-1.561-1.182-1.566h-.009c-.481 0-.783.497-1.235 1.537-.436.982-.801 1.811-1.636 1.791l-.276-.043c-.565-.171-.853-.691-1.284-1.794-.125-.313-.202-.632-.27-.913-.051-.213-.127-.53-.195-.634C7.067 9.004 7.039 9 6.99 9A1 1 0 0 1 7 7h.01c1.662.017 2.015 1.373 2.198 2.134.486-.981 1.304-2.058 2.797-2.075 1.531.018 2.28 1.153 2.731 2.141l.002-.008C14.944 8.424 15.327 7 16.979 7h.032A1 1 0 1 1 17 9h-.011c-.149.076-.256.474-.319.709a6.484 6.484 0 0 1-.311.951c-.429.973-.79 1.789-1.614 1.789" })] }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 384 512", children: H("path", { d: "M112.1 454.3c0 6.297 1.816 12.44 5.284 17.69l17.14 25.69c5.25 7.875 17.17 14.28 26.64 14.28h61.67c9.438 0 21.36-6.401 26.61-14.28l17.08-25.68c2.938-4.438 5.348-12.37 5.348-17.7L272 415.1h-160L112.1 454.3zM191.4 .0132C89.44 .3257 16 82.97 16 175.1c0 44.38 16.44 84.84 43.56 115.8c16.53 18.84 42.34 58.23 52.22 91.45c.0313 .25 .0938 .5166 .125 .7823h160.2c.0313-.2656 .0938-.5166 .125-.7823c9.875-33.22 35.69-72.61 52.22-91.45C351.6 260.8 368 220.4 368 175.1C368 78.61 288.9-.2837 191.4 .0132zM192 96.01c-44.13 0-80 35.89-80 79.1C112 184.8 104.8 192 96 192S80 184.8 80 176c0-61.76 50.25-111.1 112-111.1c8.844 0 16 7.159 16 16S200.8 96.01 192 96.01z" }) }) }, people: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: [H("path", { d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10" }), H("path", { d: "M8 7a2 2 0 1 0-.001 3.999A2 2 0 0 0 8 7M16 7a2 2 0 1 0-.001 3.999A2 2 0 0 0 16 7M15.232 15c-.693 1.195-1.87 2-3.349 2-1.477 0-2.655-.805-3.347-2H15m3-2H6a6 6 0 1 0 12 0" })] }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256zM256 432C332.1 432 396.2 382 415.2 314.1C419.1 300.4 407.8 288 393.6 288H118.4C104.2 288 92.92 300.4 96.76 314.1C115.8 382 179.9 432 256 432V432zM176.4 160C158.7 160 144.4 174.3 144.4 192C144.4 209.7 158.7 224 176.4 224C194 224 208.4 209.7 208.4 192C208.4 174.3 194 160 176.4 160zM336.4 224C354 224 368.4 209.7 368.4 192C368.4 174.3 354 160 336.4 160C318.7 160 304.4 174.3 304.4 192C304.4 209.7 318.7 224 336.4 224z" }) }) }, places: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: [H("path", { d: "M6.5 12C5.122 12 4 13.121 4 14.5S5.122 17 6.5 17 9 15.879 9 14.5 7.878 12 6.5 12m0 3c-.275 0-.5-.225-.5-.5s.225-.5.5-.5.5.225.5.5-.225.5-.5.5M17.5 12c-1.378 0-2.5 1.121-2.5 2.5s1.122 2.5 2.5 2.5 2.5-1.121 2.5-2.5-1.122-2.5-2.5-2.5m0 3c-.275 0-.5-.225-.5-.5s.225-.5.5-.5.5.225.5.5-.225.5-.5.5" }), H("path", { d: "M22.482 9.494l-1.039-.346L21.4 9h.6c.552 0 1-.439 1-.992 0-.006-.003-.008-.003-.008H23c0-1-.889-2-1.984-2h-.642l-.731-1.717C19.262 3.012 18.091 2 16.764 2H7.236C5.909 2 4.738 3.012 4.357 4.283L3.626 6h-.642C1.889 6 1 7 1 8h.003S1 8.002 1 8.008C1 8.561 1.448 9 2 9h.6l-.043.148-1.039.346a2.001 2.001 0 0 0-1.359 2.097l.751 7.508a1 1 0 0 0 .994.901H3v1c0 1.103.896 2 2 2h2c1.104 0 2-.897 2-2v-1h6v1c0 1.103.896 2 2 2h2c1.104 0 2-.897 2-2v-1h1.096a.999.999 0 0 0 .994-.901l.751-7.508a2.001 2.001 0 0 0-1.359-2.097M6.273 4.857C6.402 4.43 6.788 4 7.236 4h9.527c.448 0 .834.43.963.857L19.313 9H4.688l1.585-4.143zM7 21H5v-1h2v1zm12 0h-2v-1h2v1zm2.189-3H2.811l-.662-6.607L3 11h18l.852.393L21.189 18z" })] }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M39.61 196.8L74.8 96.29C88.27 57.78 124.6 32 165.4 32H346.6C387.4 32 423.7 57.78 437.2 96.29L472.4 196.8C495.6 206.4 512 229.3 512 256V448C512 465.7 497.7 480 480 480H448C430.3 480 416 465.7 416 448V400H96V448C96 465.7 81.67 480 64 480H32C14.33 480 0 465.7 0 448V256C0 229.3 16.36 206.4 39.61 196.8V196.8zM109.1 192H402.9L376.8 117.4C372.3 104.6 360.2 96 346.6 96H165.4C151.8 96 139.7 104.6 135.2 117.4L109.1 192zM96 256C78.33 256 64 270.3 64 288C64 305.7 78.33 320 96 320C113.7 320 128 305.7 128 288C128 270.3 113.7 256 96 256zM416 320C433.7 320 448 305.7 448 288C448 270.3 433.7 256 416 256C398.3 256 384 270.3 384 288C384 305.7 398.3 320 416 320z" }) }) }, symbols: { outline: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: H("path", { d: "M0 0h11v2H0zM4 11h3V6h4V4H0v2h4zM15.5 17c1.381 0 2.5-1.116 2.5-2.493s-1.119-2.493-2.5-2.493S13 13.13 13 14.507 14.119 17 15.5 17m0-2.986c.276 0 .5.222.5.493 0 .272-.224.493-.5.493s-.5-.221-.5-.493.224-.493.5-.493M21.5 19.014c-1.381 0-2.5 1.116-2.5 2.493S20.119 24 21.5 24s2.5-1.116 2.5-2.493-1.119-2.493-2.5-2.493m0 2.986a.497.497 0 0 1-.5-.493c0-.271.224-.493.5-.493s.5.222.5.493a.497.497 0 0 1-.5.493M22 13l-9 9 1.513 1.5 8.99-9.009zM17 11c2.209 0 4-1.119 4-2.5V2s.985-.161 1.498.949C23.01 4.055 23 6 23 6s1-1.119 1-3.135C24-.02 21 0 21 0h-2v6.347A5.853 5.853 0 0 0 17 6c-2.209 0-4 1.119-4 2.5s1.791 2.5 4 2.5M10.297 20.482l-1.475-1.585a47.54 47.54 0 0 1-1.442 1.129c-.307-.288-.989-1.016-2.045-2.183.902-.836 1.479-1.466 1.729-1.892s.376-.871.376-1.336c0-.592-.273-1.178-.818-1.759-.546-.581-1.329-.871-2.349-.871-1.008 0-1.79.293-2.344.879-.556.587-.832 1.181-.832 1.784 0 .813.419 1.748 1.256 2.805-.847.614-1.444 1.208-1.794 1.784a3.465 3.465 0 0 0-.523 1.833c0 .857.308 1.56.924 2.107.616.549 1.423.823 2.42.823 1.173 0 2.444-.379 3.813-1.137L8.235 24h2.819l-2.09-2.383 1.333-1.135zm-6.736-6.389a1.02 1.02 0 0 1 .73-.286c.31 0 .559.085.747.254a.849.849 0 0 1 .283.659c0 .518-.419 1.112-1.257 1.784-.536-.651-.805-1.231-.805-1.742a.901.901 0 0 1 .302-.669M3.74 22c-.427 0-.778-.116-1.057-.349-.279-.232-.418-.487-.418-.766 0-.594.509-1.288 1.527-2.083.968 1.134 1.717 1.946 2.248 2.438-.921.507-1.686.76-2.3.76" }) }), solid: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", children: H("path", { d: "M500.3 7.251C507.7 13.33 512 22.41 512 31.1V175.1C512 202.5 483.3 223.1 447.1 223.1C412.7 223.1 383.1 202.5 383.1 175.1C383.1 149.5 412.7 127.1 447.1 127.1V71.03L351.1 90.23V207.1C351.1 234.5 323.3 255.1 287.1 255.1C252.7 255.1 223.1 234.5 223.1 207.1C223.1 181.5 252.7 159.1 287.1 159.1V63.1C287.1 48.74 298.8 35.61 313.7 32.62L473.7 .6198C483.1-1.261 492.9 1.173 500.3 7.251H500.3zM74.66 303.1L86.5 286.2C92.43 277.3 102.4 271.1 113.1 271.1H174.9C185.6 271.1 195.6 277.3 201.5 286.2L213.3 303.1H239.1C266.5 303.1 287.1 325.5 287.1 351.1V463.1C287.1 490.5 266.5 511.1 239.1 511.1H47.1C21.49 511.1-.0019 490.5-.0019 463.1V351.1C-.0019 325.5 21.49 303.1 47.1 303.1H74.66zM143.1 359.1C117.5 359.1 95.1 381.5 95.1 407.1C95.1 434.5 117.5 455.1 143.1 455.1C170.5 455.1 191.1 434.5 191.1 407.1C191.1 381.5 170.5 359.1 143.1 359.1zM440.3 367.1H496C502.7 367.1 508.6 372.1 510.1 378.4C513.3 384.6 511.6 391.7 506.5 396L378.5 508C372.9 512.1 364.6 513.3 358.6 508.9C352.6 504.6 350.3 496.6 353.3 489.7L391.7 399.1H336C329.3 399.1 323.4 395.9 321 389.6C318.7 383.4 320.4 376.3 325.5 371.1L453.5 259.1C459.1 255 467.4 254.7 473.4 259.1C479.4 263.4 481.6 271.4 478.7 278.3L440.3 367.1zM116.7 219.1L19.85 119.2C-8.112 90.26-6.614 42.31 24.85 15.34C51.82-8.137 93.26-3.642 118.2 21.83L128.2 32.32L137.7 21.83C162.7-3.642 203.6-8.137 231.6 15.34C262.6 42.31 264.1 90.26 236.1 119.2L139.7 219.1C133.2 225.6 122.7 225.6 116.7 219.1H116.7z" }) }) } }, eu = { loupe: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", children: H("path", { d: "M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z" }) }), delete: H("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", children: H("path", { d: "M10 8.586L2.929 1.515 1.515 2.929 8.586 10l-7.071 7.071 1.414 1.414L10 11.414l7.071 7.071 1.414-1.414L11.414 10l7.071-7.071-1.414-1.414L10 8.586z" }) }) };
  function ep(e3) {
    let { id: t2, skin: n2, emoji: o2 } = e3;
    if (e3.shortcodes) {
      let o3 = e3.shortcodes.match(es.SHORTCODES_REGEX);
      o3 && (t2 = o3[1], o3[2] && (n2 = o3[2]));
    }
    if (o2 || (o2 = es.get(t2 || e3.native)), !o2) return e3.fallback;
    let i2 = o2.skins[n2 - 1] || o2.skins[0], r2 = i2.src || ("native" == e3.set || e3.spritesheet ? void 0 : "function" == typeof e3.getImageURL ? e3.getImageURL(e3.set, i2.unified) : `https://cdn.jsdelivr.net/npm/emoji-datasource-${e3.set}@14.0.0/img/${e3.set}/64/${i2.unified}.png`), s2 = "function" == typeof e3.getSpritesheetURL ? e3.getSpritesheetURL(e3.set) : `https://cdn.jsdelivr.net/npm/emoji-datasource-${e3.set}@14.0.0/img/${e3.set}/sheets-256/64.png`;
    return H("span", { class: "emoji-mart-emoji", "data-emoji-set": e3.set, children: r2 ? H("img", { style: { height: e3.size || "1em", width: "auto", display: "inline-block", position: "relative", top: ".1em" }, alt: i2.native || i2.shortcodes, src: r2 }) : "native" == e3.set ? H("span", { style: { fontSize: e3.size, fontFamily: '"EmojiMart", "Segoe UI Emoji", "Segoe UI Symbol", "Segoe UI", "Apple Color Emoji", "Twemoji Mozilla", "Noto Color Emoji", "Android Emoji"' }, children: i2.native }) : H("span", { style: { display: "block", width: e3.size, height: e3.size, backgroundImage: `url(${s2})`, backgroundSize: `${100 * J.sheet.cols}% ${100 * J.sheet.rows}%`, backgroundPosition: `${100 / (J.sheet.cols - 1) * i2.x}% ${100 / (J.sheet.rows - 1) * i2.y}%` } }) });
  }
  let ef = "u" > typeof window ? window.HTMLElement : Object;
  class e_ extends ef {
    static get observedAttributes() {
      return Object.keys(this.Props);
    }
    update(e3 = {}) {
      for (let t2 in e3) this.attributeChangedCallback(t2, null, e3[t2]);
    }
    attributeChangedCallback(e3, t2, n2) {
      if (!this.component) return;
      let o2 = ei(e3, { [e3]: n2 }, this.constructor.Props, this);
      this.component.componentWillReceiveProps ? this.component.componentWillReceiveProps({ [e3]: o2 }) : (this.component.props[e3] = o2, this.component.forceUpdate());
    }
    constructor(e3 = {}) {
      if (super(), this.props = e3, e3.parent || e3.ref) {
        let t2 = null, n2 = e3.parent || (t2 = e3.ref && e3.ref.current);
        t2 && (t2.innerHTML = ""), n2 && n2.appendChild(this);
      }
    }
  }
  class eg extends e_ {
    setShadow() {
      this.attachShadow({ mode: "open" });
    }
    injectStyles(e3) {
      if (!e3) return;
      let t2 = document.createElement("style");
      t2.textContent = e3, this.shadowRoot.insertBefore(t2, this.shadowRoot.firstChild);
    }
    constructor(e3, { styles: t2 } = {}) {
      super(e3), this.setShadow(), this.injectStyles(t2);
    }
  }
  var em = { fallback: "", id: "", native: "", shortcodes: "", size: { value: "", transform: (e3) => /\D/.test(e3) ? e3 : `${e3}px` }, set: K.set, skin: K.skin };
  class ev extends e_ {
    async connectedCallback() {
      let e3 = eo(this.props, em, this);
      e3.element = this, e3.ref = (e4) => {
        this.component = e4;
      }, await et(), R(H(ep, { ...e3 }), this);
    }
    constructor(e3) {
      super(e3);
    }
  }
  n(ev, "Props", em), "u" > typeof customElements && !customElements.get("em-emoji") && customElements.define("em-emoji", ev);
  var eb, ek, ew = [], ey = i.__b, eC = i.__r, ex = i.diffed, eS = i.__c, ej = i.unmount;
  function ez() {
    var e3;
    for (ew.sort(function(e4, t2) {
      return e4.__v.__b - t2.__v.__b;
    }); e3 = ew.pop(); ) if (e3.__P) try {
      e3.__H.__h.forEach(eL), e3.__H.__h.forEach(eE), e3.__H.__h = [];
    } catch (t2) {
      e3.__H.__h = [], i.__e(t2, e3.__v);
    }
  }
  i.__b = function(e3) {
    eb = null, ey && ey(e3);
  }, i.__r = function(e3) {
    eC && eC(e3);
    var t2 = (eb = e3.__c).__H;
    t2 && (t2.__h.forEach(eL), t2.__h.forEach(eE), t2.__h = []);
  }, i.diffed = function(e3) {
    ex && ex(e3);
    var t2 = e3.__c;
    t2 && t2.__H && t2.__H.__h.length && (1 !== ew.push(t2) && ek === i.requestAnimationFrame || ((ek = i.requestAnimationFrame) || function(e4) {
      var t3, n2 = function() {
        clearTimeout(o2), eM && cancelAnimationFrame(t3), setTimeout(e4);
      }, o2 = setTimeout(n2, 100);
      eM && (t3 = requestAnimationFrame(n2));
    })(ez)), eb = null;
  }, i.__c = function(e3, t2) {
    t2.some(function(e4) {
      try {
        e4.__h.forEach(eL), e4.__h = e4.__h.filter(function(e5) {
          return !e5.__ || eE(e5);
        });
      } catch (n2) {
        t2.some(function(e5) {
          e5.__h && (e5.__h = []);
        }), t2 = [], i.__e(n2, e4.__v);
      }
    }), eS && eS(e3, t2);
  }, i.unmount = function(e3) {
    ej && ej(e3);
    var t2, n2 = e3.__c;
    n2 && n2.__H && (n2.__H.__.forEach(function(e4) {
      try {
        eL(e4);
      } catch (e5) {
        t2 = e5;
      }
    }), t2 && i.__e(t2, n2.__v));
  };
  var eM = "function" == typeof requestAnimationFrame;
  function eL(e3) {
    var t2 = eb, n2 = e3.__c;
    "function" == typeof n2 && (e3.__c = void 0, n2()), eb = t2;
  }
  function eE(e3) {
    var t2 = eb;
    e3.__c = e3.__(), eb = t2;
  }
  function eB(e3, t2) {
    for (var n2 in e3) if ("__source" !== n2 && !(n2 in t2)) return true;
    for (var o2 in t2) if ("__source" !== o2 && e3[o2] !== t2[o2]) return true;
    return false;
  }
  function eP(e3) {
    this.props = e3;
  }
  (eP.prototype = new v()).isPureReactComponent = true, eP.prototype.shouldComponentUpdate = function(e3, t2) {
    return eB(this.props, e3) || eB(this.state, t2);
  };
  var eR = i.__b;
  i.__b = function(e3) {
    e3.type && e3.type.__f && e3.ref && (e3.props.ref = e3.ref, e3.ref = null), eR && eR(e3);
  }, "u" > typeof Symbol && Symbol.for && /* @__PURE__ */ Symbol.for("react.forward_ref");
  var eA = i.__e;
  i.__e = function(e3, t2, n2) {
    if (e3.then) {
      for (var o2, i2 = t2; i2 = i2.__; ) if ((o2 = i2.__c) && o2.__c) return null == t2.__e && (t2.__e = n2.__e, t2.__k = n2.__k), o2.__c(e3, t2);
    }
    eA(e3, t2, n2);
  };
  var eH = i.unmount;
  function eT() {
    this.__u = 0, this.t = null, this.__b = null;
  }
  function eI(e3) {
    var t2 = e3.__.__c;
    return t2 && t2.__e && t2.__e(e3);
  }
  function eD() {
    this.u = null, this.o = null;
  }
  i.unmount = function(e3) {
    var t2 = e3.__c;
    t2 && t2.__R && t2.__R(), t2 && true === e3.__h && (e3.type = null), eH && eH(e3);
  }, (eT.prototype = new v()).__c = function(e3, t2) {
    var n2 = t2.__c, o2 = this;
    null == o2.t && (o2.t = []), o2.t.push(n2);
    var i2 = eI(o2.__v), r2 = false, s2 = function() {
      r2 || (r2 = true, n2.__R = null, i2 ? i2(a2) : a2());
    };
    n2.__R = s2;
    var a2 = function() {
      if (!--o2.__u) {
        if (o2.state.__e) {
          var e4, t3 = o2.state.__e;
          o2.__v.__k[0] = (function e5(t4, n3, o3) {
            return t4 && (t4.__v = null, t4.__k = t4.__k && t4.__k.map(function(t5) {
              return e5(t5, n3, o3);
            }), t4.__c && t4.__c.__P === n3 && (t4.__e && o3.insertBefore(t4.__e, t4.__d), t4.__c.__e = true, t4.__c.__P = o3)), t4;
          })(t3, t3.__c.__P, t3.__c.__O);
        }
        for (o2.setState({ __e: o2.__b = null }); e4 = o2.t.pop(); ) e4.forceUpdate();
      }
    }, l2 = true === t2.__h;
    o2.__u++ || l2 || o2.setState({ __e: o2.__b = o2.__v.__k[0] }), e3.then(s2, s2);
  }, eT.prototype.componentWillUnmount = function() {
    this.t = [];
  }, eT.prototype.render = function(e3, t2) {
    if (this.__b) {
      if (this.__v.__k) {
        var n2 = document.createElement("div"), o2 = this.__v.__k[0].__c;
        this.__v.__k[0] = (function e4(t3, n3, o3) {
          return t3 && (t3.__c && t3.__c.__H && (t3.__c.__H.__.forEach(function(e5) {
            "function" == typeof e5.__c && e5.__c();
          }), t3.__c.__H = null), null != (t3 = (function(e5, t4) {
            for (var n4 in t4) e5[n4] = t4[n4];
            return e5;
          })({}, t3)).__c && (t3.__c.__P === o3 && (t3.__c.__P = n3), t3.__c = null), t3.__k = t3.__k && t3.__k.map(function(t4) {
            return e4(t4, n3, o3);
          })), t3;
        })(this.__b, n2, o2.__O = o2.__P);
      }
      this.__b = null;
    }
    var i2 = t2.__e && f(m, null, e3.fallback);
    return i2 && (i2.__h = null), [f(m, null, t2.__e ? null : e3.children), i2];
  };
  var eO = function(e3, t2, n2) {
    if (++n2[1] === n2[0] && e3.o.delete(t2), e3.props.revealOrder && ("t" !== e3.props.revealOrder[0] || !e3.o.size)) for (n2 = e3.u; n2; ) {
      for (; n2.length > 3; ) n2.pop()();
      if (n2[1] < n2[0]) break;
      e3.u = n2 = n2[2];
    }
  };
  (eD.prototype = new v()).__e = function(e3) {
    var t2 = this, n2 = eI(t2.__v), o2 = t2.o.get(e3);
    return o2[0]++, function(i2) {
      var r2 = function() {
        t2.props.revealOrder ? (o2.push(i2), eO(t2, e3, o2)) : i2();
      };
      n2 ? n2(r2) : r2();
    };
  }, eD.prototype.render = function(e3) {
    this.u = null, this.o = /* @__PURE__ */ new Map();
    var t2 = C(e3.children);
    e3.revealOrder && "b" === e3.revealOrder[0] && t2.reverse();
    for (var n2 = t2.length; n2--; ) this.o.set(t2[n2], this.u = [1, 0, this.u]);
    return e3.children;
  }, eD.prototype.componentDidUpdate = eD.prototype.componentDidMount = function() {
    var e3 = this;
    this.o.forEach(function(t2, n2) {
      eO(e3, n2, t2);
    });
  };
  var e$ = "u" > typeof Symbol && Symbol.for && /* @__PURE__ */ Symbol.for("react.element") || 60103, eF = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|marker(?!H|W|U)|overline|paint|stop|strikethrough|stroke|text(?!L)|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, eV = "u" > typeof document;
  v.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e3) {
    Object.defineProperty(v.prototype, e3, { configurable: true, get: function() {
      return this["UNSAFE_" + e3];
    }, set: function(t2) {
      Object.defineProperty(this, e3, { configurable: true, writable: true, value: t2 });
    } });
  });
  var eU = i.event;
  function eN() {
  }
  function eq() {
    return this.cancelBubble;
  }
  function eW() {
    return this.defaultPrevented;
  }
  i.event = function(e3) {
    return eU && (e3 = eU(e3)), e3.persist = eN, e3.isPropagationStopped = eq, e3.isDefaultPrevented = eW, e3.nativeEvent = e3;
  };
  var eK = { configurable: true, get: function() {
    return this.class;
  } }, eG = i.vnode;
  i.vnode = function(e3) {
    var t2 = e3.type, n2 = e3.props, o2 = n2;
    if ("string" == typeof t2) {
      var i2 = -1 === t2.indexOf("-");
      for (var r2 in o2 = {}, n2) {
        var s2, a2 = n2[r2];
        eV && "children" === r2 && "noscript" === t2 || "value" === r2 && "defaultValue" in n2 && null == a2 || ("defaultValue" === r2 && "value" in n2 && null == n2.value ? r2 = "value" : "download" === r2 && true === a2 ? a2 = "" : /ondoubleclick/i.test(r2) ? r2 = "ondblclick" : /^onchange(textarea|input)/i.test(r2 + t2) && (s2 = n2.type, !("u" > typeof Symbol && "symbol" == typeof /* @__PURE__ */ Symbol() ? /fil|che|rad/i : /fil|che|ra/i).test(s2)) ? r2 = "oninput" : /^onfocus$/i.test(r2) ? r2 = "onfocusin" : /^onblur$/i.test(r2) ? r2 = "onfocusout" : /^on(Ani|Tra|Tou|BeforeInp)/.test(r2) ? r2 = r2.toLowerCase() : i2 && eF.test(r2) ? r2 = r2.replace(/[A-Z0-9]/, "-$&").toLowerCase() : null === a2 && (a2 = void 0), o2[r2] = a2);
      }
      "select" == t2 && o2.multiple && Array.isArray(o2.value) && (o2.value = C(n2.children).forEach(function(e4) {
        e4.props.selected = -1 != o2.value.indexOf(e4.props.value);
      })), "select" == t2 && null != o2.defaultValue && (o2.value = C(n2.children).forEach(function(e4) {
        e4.props.selected = o2.multiple ? -1 != o2.defaultValue.indexOf(e4.props.value) : o2.defaultValue == e4.props.value;
      })), e3.props = o2, n2.class != n2.className && (eK.enumerable = "className" in n2, null != n2.className && (o2.class = n2.className), Object.defineProperty(o2, "className", eK));
    }
    e3.$$typeof = e$, eG && eG(e3);
  };
  var eJ = i.__r;
  i.__r = function(e3) {
    eJ && eJ(e3), e3.__c;
  };
  let eX = { light: "outline", dark: "solid" };
  class eY extends eP {
    renderIcon(e3) {
      let { icon: t2 } = e3;
      if (t2) {
        if (t2.svg) return H("span", { class: "flex", dangerouslySetInnerHTML: { __html: t2.svg } });
        if (t2.src) return H("img", { src: t2.src });
      }
      let n2 = eh[e3.id] || eh.custom;
      return n2["auto" == this.props.icons ? eX[this.props.theme] : this.props.icons] || n2;
    }
    render() {
      let e3 = null;
      return H("nav", { id: "nav", class: "padding", "data-position": this.props.position, children: H("div", { class: "flex relative", children: [this.categories.map((t2, n2) => {
        let o2 = t2.name || G.categories[t2.id], i2 = !this.props.unfocused && t2.id == this.state.categoryId;
        return i2 && (e3 = n2), H("button", { "aria-label": o2, "aria-selected": i2 || void 0, title: o2, type: "button", class: "flex flex-grow flex-center", onMouseDown: (e4) => e4.preventDefault(), onClick: () => {
          this.props.onClick({ category: t2, i: n2 });
        }, children: this.renderIcon(t2) });
      }), H("div", { class: "bar", style: { width: `${100 / this.categories.length}%`, opacity: +(null != e3), transform: `translateX(${100 * e3}%)` } })] }) });
    }
    constructor() {
      super(), this.categories = J.categories.filter((e3) => !e3.target), this.state = { categoryId: this.categories[0].id };
    }
  }
  class eZ extends eP {
    shouldComponentUpdate(e3) {
      for (let t2 in e3) if ("children" != t2 && e3[t2] != this.props[t2]) return true;
      return false;
    }
    render() {
      return this.props.children;
    }
  }
  class eQ extends v {
    getInitialState(e3 = this.props) {
      return { skin: I("skin") || e3.skin, theme: this.initTheme(e3.theme) };
    }
    componentWillMount() {
      this.observers = [], this.dir = G.rtl ? "rtl" : "ltr", this.refs = { menu: g(), navigation: g(), scroll: g(), search: g(), searchInput: g(), skinToneButton: g(), skinToneRadio: g() }, this.initGrid(), false == this.props.stickySearch && "sticky" == this.props.searchPosition && (console.warn("[EmojiMart] Deprecation warning: `stickySearch` has been renamed `searchPosition`."), this.props.searchPosition = "static");
    }
    componentDidMount() {
      if (this.register(), this.shadowRoot = this.base.parentNode, this.props.autoFocus) {
        let { searchInput: e3 } = this.refs;
        e3.current && e3.current.focus();
      }
    }
    componentWillReceiveProps(e3) {
      for (let t2 in this.nextState || (this.nextState = {}), e3) this.nextState[t2] = e3[t2];
      clearTimeout(this.nextStateTimer), this.nextStateTimer = setTimeout(() => {
        let e4 = false;
        for (let t3 in this.nextState) this.props[t3] = this.nextState[t3], ("custom" === t3 || "categories" === t3) && (e4 = true);
        delete this.nextState;
        let t2 = this.getInitialState();
        if (e4) return this.reset(t2);
        this.setState(t2);
      });
    }
    componentWillUnmount() {
      this.unregister();
    }
    async reset(e3 = {}) {
      await et(this.props), this.initGrid(), this.unobserve(), this.setState(e3, () => {
        this.observeCategories(), this.observeRows();
      });
    }
    register() {
      document.addEventListener("click", this.handleClickOutside), this.observe();
    }
    unregister() {
      document.removeEventListener("click", this.handleClickOutside), this.unobserve();
    }
    observe() {
      this.observeCategories(), this.observeRows();
    }
    unobserve() {
      for (let e3 of this.observers) e3.disconnect();
    }
    initGrid() {
      let { categories: e3 } = J;
      this.refs.categories = /* @__PURE__ */ new Map();
      let t2 = J.categories.map((e4) => e4.id).join(",");
      this.navKey && this.navKey != t2 && this.refs.scroll.current && (this.refs.scroll.current.scrollTop = 0), this.navKey = t2, this.grid = [], this.grid.setsize = 0;
      let n2 = (e4, t3) => {
        let n3 = [];
        n3.__categoryId = t3.id, n3.__index = e4.length, this.grid.push(n3);
        let o2 = this.grid.length - 1, i2 = o2 % 10 ? {} : g();
        return i2.index = o2, i2.posinset = this.grid.setsize + 1, e4.push(i2), n3;
      };
      for (let t3 of e3) {
        let e4 = [], o2 = n2(e4, t3);
        for (let i2 of t3.emojis) o2.length == this.props.perLine && (o2 = n2(e4, t3)), this.grid.setsize += 1, o2.push(i2);
        this.refs.categories.set(t3.id, { root: g(), rows: e4 });
      }
    }
    initTheme(e3) {
      if ("auto" != e3) return e3;
      if (!this.darkMedia) {
        if (this.darkMedia = matchMedia("(prefers-color-scheme: dark)"), this.darkMedia.media.match(/^not/)) return "light";
        this.darkMedia.addListener(() => {
          "auto" == this.props.theme && this.setState({ theme: this.darkMedia.matches ? "dark" : "light" });
        });
      }
      return this.darkMedia.matches ? "dark" : "light";
    }
    getEmojiByPos([e3, t2]) {
      let n2 = this.state.searchResults || this.grid, o2 = n2[e3] && n2[e3][t2];
      if (o2) return es.get(o2);
    }
    observeCategories() {
      let e3 = this.refs.navigation.current;
      if (!e3) return;
      let t2 = /* @__PURE__ */ new Map(), n2 = (t3) => {
        t3 != e3.state.categoryId && e3.setState({ categoryId: t3 });
      }, o2 = new IntersectionObserver((e4) => {
        for (let n3 of e4) {
          let e5 = n3.target.dataset.id;
          t2.set(e5, n3.intersectionRatio);
        }
        let o3 = [...t2], i2 = o3[o3.length - 1];
        if (1 == i2[1]) return n2(i2[0]);
        for (let [e5, t3] of o3) if (t3) {
          n2(e5);
          break;
        }
      }, { root: this.refs.scroll.current, threshold: [0, 1] });
      for (let { root: e4 } of this.refs.categories.values()) o2.observe(e4.current);
      this.observers.push(o2);
    }
    observeRows() {
      let e3 = { ...this.state.visibleRows }, t2 = new IntersectionObserver((t3) => {
        for (let n2 of t3) {
          let t4 = parseInt(n2.target.dataset.index);
          n2.isIntersecting ? e3[t4] = true : delete e3[t4];
        }
        this.setState({ visibleRows: e3 });
      }, { root: this.refs.scroll.current, rootMargin: `${15 * this.props.emojiButtonSize}px 0px ${10 * this.props.emojiButtonSize}px` });
      for (let { rows: e4 } of this.refs.categories.values()) for (let n2 of e4) n2.current && t2.observe(n2.current);
      this.observers.push(t2);
    }
    preventDefault(e3) {
      e3.preventDefault();
    }
    unfocusSearch() {
      let e3 = this.refs.searchInput.current;
      e3 && e3.blur();
    }
    navigate({ e: e3, input: t2, left: n2, right: o2, up: i2, down: r2 }) {
      let s2 = this.state.searchResults || this.grid;
      if (!s2.length) return;
      let [a2, l2] = this.state.pos, c2 = (() => {
        if (0 == a2 && 0 == l2 && !e3.repeat && (n2 || i2)) return null;
        if (-1 == a2) return !e3.repeat && (o2 || r2) && t2.selectionStart == t2.value.length ? [0, 0] : null;
        if (n2 || o2) {
          let e4 = s2[a2], t3 = n2 ? -1 : 1;
          if (!e4[l2 += t3]) {
            if (a2 += t3, !(e4 = s2[a2])) return a2 = n2 ? 0 : s2.length - 1, l2 = n2 ? 0 : s2[a2].length - 1, [a2, l2];
            l2 = n2 ? e4.length - 1 : 0;
          }
          return [a2, l2];
        }
        if (i2 || r2) {
          let e4 = s2[a2 += i2 ? -1 : 1];
          return e4 ? e4[l2] || (l2 = e4.length - 1) : (a2 = i2 ? 0 : s2.length - 1, l2 = i2 ? 0 : s2[a2].length - 1), [a2, l2];
        }
      })();
      if (c2) e3.preventDefault();
      else {
        this.state.pos[0] > -1 && this.setState({ pos: [-1, -1] });
        return;
      }
      this.setState({ pos: c2, keyboard: true }, () => {
        this.scrollTo({ row: c2[0] });
      });
    }
    scrollTo({ categoryId: e3, row: t2 }) {
      let n2 = this.state.searchResults || this.grid;
      if (!n2.length) return;
      let o2 = this.refs.scroll.current, i2 = o2.getBoundingClientRect(), r2 = 0;
      if (t2 >= 0 && (e3 = n2[t2].__categoryId), e3 && (r2 = (this.refs[e3] || this.refs.categories.get(e3).root).current.getBoundingClientRect().top - (i2.top - o2.scrollTop) + 1), t2 >= 0) if (t2) {
        let e4 = r2 + n2[t2].__index * this.props.emojiButtonSize, s2 = e4 + this.props.emojiButtonSize + 0.88 * this.props.emojiButtonSize;
        if (e4 < o2.scrollTop) r2 = e4;
        else {
          if (!(s2 > o2.scrollTop + i2.height)) return;
          r2 = s2 - i2.height;
        }
      } else r2 = 0;
      this.ignoreMouse(), o2.scrollTop = r2;
    }
    ignoreMouse() {
      this.mouseIsIgnored = true, clearTimeout(this.ignoreMouseTimer), this.ignoreMouseTimer = setTimeout(() => {
        delete this.mouseIsIgnored;
      }, 100);
    }
    handleEmojiOver(e3) {
      this.mouseIsIgnored || this.state.showSkins || this.setState({ pos: e3 || [-1, -1], keyboard: false });
    }
    handleEmojiClick({ emoji: e3, pos: t2 }) {
      if (this.props.onEmojiSelect && (!e3 && t2 && (e3 = this.getEmojiByPos(t2)), e3)) {
        let t3 = ec(e3, { skinIndex: this.state.skin - 1 });
        this.props.maxFrequentRows && q.add(t3, this.props), this.props.onEmojiSelect(t3);
      }
    }
    closeSkins() {
      this.state.showSkins && (this.setState({ showSkins: null, tempSkin: null }), this.base.removeEventListener("click", this.handleBaseClick), this.base.removeEventListener("keydown", this.handleBaseKeydown));
    }
    handleSkinMouseOver(e3) {
      this.setState({ tempSkin: e3 });
    }
    handleSkinClick(e3) {
      this.ignoreMouse(), this.closeSkins(), this.setState({ skin: e3, tempSkin: null }), T("skin", e3);
    }
    renderNav() {
      return H(eY, { ref: this.refs.navigation, icons: this.props.icons, theme: this.state.theme, unfocused: !!this.state.searchResults, position: this.props.navPosition, onClick: this.handleCategoryClick }, this.navKey);
    }
    renderPreview() {
      let e3 = this.getEmojiByPos(this.state.pos), t2 = this.state.searchResults && !this.state.searchResults.length;
      return H("div", { id: "preview", class: "flex flex-middle", dir: this.dir, "data-position": this.props.previewPosition, children: [H("div", { class: "flex flex-middle flex-grow", children: [H("div", { class: "flex flex-auto flex-middle flex-center", style: { height: this.props.emojiButtonSize, fontSize: this.props.emojiButtonSize }, children: H(ep, { emoji: e3, id: t2 ? this.props.noResultsEmoji || "cry" : this.props.previewEmoji || ("top" == this.props.previewPosition ? "point_down" : "point_up"), set: this.props.set, size: this.props.emojiButtonSize, skin: this.state.tempSkin || this.state.skin, spritesheet: true, getSpritesheetURL: this.props.getSpritesheetURL }) }), H("div", { class: `margin-${this.dir[0]}`, children: e3 ? H("div", { class: `padding-${this.dir[2]} align-${this.dir[0]}`, children: [H("div", { class: "ellipsis", style: { fontSize: "1.1em" }, children: e3.name }), H("div", { class: "ellipsis color-c", style: { fontSize: ".9em" }, children: e3.skins[0].shortcodes })] }) : t2 ? H("div", { class: `padding-${this.dir[2]} align-${this.dir[0]}`, children: [H("div", { class: "ellipsis", style: { fontSize: "1.1em" }, children: G.search_no_results_1 }), H("div", { class: "ellipsis color-c", style: { fontSize: ".9em" }, children: G.search_no_results_2 })] }) : H("div", { class: "color-c", style: { fontSize: 21 }, children: G.pick }) })] }), !e3 && "preview" == this.props.skinTonePosition && this.renderSkinToneButton()] });
    }
    renderEmojiButton(e3, { pos: t2, posinset: n2, grid: o2 }) {
      var i2;
      let r2 = this.props.emojiButtonSize, s2 = this.state.tempSkin || this.state.skin, a2 = (e3.skins[s2 - 1] || e3.skins[0]).native, l2 = (i2 = this.state.pos, Array.isArray(i2) && Array.isArray(t2) && i2.length === t2.length && i2.every((e4, n3) => e4 == t2[n3])), c2 = t2.concat(e3.id).join("");
      return H(eZ, { selected: l2, skin: s2, size: r2, children: H("button", { "aria-label": a2, "aria-selected": l2 || void 0, "aria-posinset": n2, "aria-setsize": o2.setsize, "data-keyboard": this.state.keyboard, title: "none" == this.props.previewPosition ? e3.name : void 0, type: "button", class: "flex flex-center flex-middle", tabindex: "-1", onClick: () => this.handleEmojiClick({ emoji: e3 }), onMouseEnter: () => this.handleEmojiOver(t2), onMouseLeave: () => this.handleEmojiOver(), style: { width: this.props.emojiButtonSize, height: this.props.emojiButtonSize, fontSize: this.props.emojiSize, lineHeight: 0 }, children: [H("div", { "aria-hidden": "true", class: "background", style: { borderRadius: this.props.emojiButtonRadius, backgroundColor: this.props.emojiButtonColors ? this.props.emojiButtonColors[(n2 - 1) % this.props.emojiButtonColors.length] : void 0 } }), H(ep, { emoji: e3, set: this.props.set, size: this.props.emojiSize, skin: s2, spritesheet: true, getSpritesheetURL: this.props.getSpritesheetURL })] }) }, c2);
    }
    renderSearch() {
      let e3 = "none" == this.props.previewPosition || "search" == this.props.skinTonePosition;
      return H("div", { children: [H("div", { class: "spacer" }), H("div", { class: "flex flex-middle", children: [e3 && "rtl" == this.dir && this.renderSkinToneButton(), H("div", { class: "search relative flex-grow", children: [H("input", { type: "search", ref: this.refs.searchInput, placeholder: G.search, onClick: this.handleSearchClick, onInput: this.handleSearchInput, onKeyDown: this.handleSearchKeyDown, autoComplete: "off" }), H("span", { class: "icon loupe flex", children: eu.loupe }), this.state.searchResults && H("button", { title: "Clear", "aria-label": "Clear", type: "button", class: "icon delete flex", onClick: this.clearSearch, onMouseDown: this.preventDefault, children: eu.delete })] }), e3 && "ltr" == this.dir && this.renderSkinToneButton()] })] });
    }
    renderSearchResults() {
      let { searchResults: e3 } = this.state;
      return e3 ? H("div", { class: "category", ref: this.refs.search, children: [H("div", { class: `sticky padding-small align-${this.dir[0]}`, children: G.categories.search }), H("div", { children: e3.length ? e3.map((t2, n2) => H("div", { class: "flex", children: t2.map((t3, o2) => this.renderEmojiButton(t3, { pos: [n2, o2], posinset: n2 * this.props.perLine + o2 + 1, grid: e3 })) })) : H("div", { class: `padding-small align-${this.dir[0]}`, children: this.props.onAddCustomEmoji && H("a", { onClick: this.props.onAddCustomEmoji, children: G.add_custom }) }) })] }) : null;
    }
    renderCategories() {
      let { categories: e3 } = J, t2 = !!this.state.searchResults;
      return H("div", { style: { visibility: t2 ? "hidden" : void 0, display: t2 ? "none" : void 0 }, children: e3.map((e4) => {
        let { root: t3, rows: n2 } = this.refs.categories.get(e4.id);
        return H("div", { "data-id": e4.target ? e4.target.id : e4.id, class: "category", ref: t3, children: [H("div", { class: `sticky padding-small align-${this.dir[0]}`, children: e4.name || G.categories[e4.id] }), H("div", { class: "relative", style: { height: n2.length * this.props.emojiButtonSize }, children: n2.map((t4, n3) => {
          let o2 = t4.index - t4.index % 10, i2 = this.state.visibleRows[o2], r2 = "current" in t4 ? t4 : void 0;
          if (!i2 && !r2) return null;
          let s2 = n3 * this.props.perLine, a2 = s2 + this.props.perLine, l2 = e4.emojis.slice(s2, a2);
          return H("div", { "data-index": t4.index, ref: r2, class: "flex row", style: { top: n3 * this.props.emojiButtonSize }, children: i2 && l2.map((e5, n4) => {
            let o3 = es.get(e5);
            return this.renderEmojiButton(o3, { pos: [t4.index, n4], posinset: t4.posinset + n4, grid: this.grid });
          }) }, t4.index);
        }) })] });
      }) });
    }
    renderSkinToneButton() {
      return "none" == this.props.skinTonePosition ? null : H("div", { class: "flex flex-auto flex-center flex-middle", style: { position: "relative", width: this.props.emojiButtonSize, height: this.props.emojiButtonSize }, children: H("button", { type: "button", ref: this.refs.skinToneButton, class: "skin-tone-button flex flex-auto flex-center flex-middle", "aria-selected": this.state.showSkins ? "" : void 0, "aria-label": G.skins.choose, title: G.skins.choose, onClick: this.openSkins, style: { width: this.props.emojiSize, height: this.props.emojiSize }, children: H("span", { class: `skin-tone skin-tone-${this.state.skin}` }) }) });
    }
    renderLiveRegion() {
      let e3 = this.getEmojiByPos(this.state.pos);
      return H("div", { "aria-live": "polite", class: "sr-only", children: e3 ? e3.name : "" });
    }
    renderSkins() {
      let e3 = this.refs.skinToneButton.current.getBoundingClientRect(), t2 = this.base.getBoundingClientRect(), n2 = {};
      return "ltr" == this.dir ? n2.right = t2.right - e3.right - 3 : n2.left = e3.left - t2.left - 3, "bottom" == this.props.previewPosition && "preview" == this.props.skinTonePosition ? n2.bottom = t2.bottom - e3.top + 6 : (n2.top = e3.bottom - t2.top + 3, n2.bottom = "auto"), H("div", { ref: this.refs.menu, role: "radiogroup", dir: this.dir, "aria-label": G.skins.choose, class: "menu hidden", "data-position": n2.top ? "top" : "bottom", style: n2, children: [...Array(6).keys()].map((e4) => {
        let t3 = e4 + 1, n3 = this.state.skin == t3;
        return H("div", { children: [H("input", { type: "radio", name: "skin-tone", value: t3, "aria-label": G.skins[t3], ref: n3 ? this.refs.skinToneRadio : null, defaultChecked: n3, onChange: () => this.handleSkinMouseOver(t3), onKeyDown: (e5) => {
          ("Enter" == e5.code || "Space" == e5.code || "Tab" == e5.code) && (e5.preventDefault(), this.handleSkinClick(t3));
        } }), H("button", { "aria-hidden": "true", tabindex: "-1", onClick: () => this.handleSkinClick(t3), onMouseEnter: () => this.handleSkinMouseOver(t3), onMouseLeave: () => this.handleSkinMouseOver(), class: "option flex flex-grow flex-middle", children: [H("span", { class: `skin-tone skin-tone-${t3}` }), H("span", { class: "margin-small-lr", children: G.skins[t3] })] })] });
      }) });
    }
    render() {
      return H("section", { id: "root", class: "flex flex-column", style: { width: this.props.perLine * this.props.emojiButtonSize + 28 }, "data-emoji-set": this.props.set, "data-theme": this.state.theme, "data-menu": this.state.showSkins ? "" : void 0, children: ["top" == this.props.previewPosition && this.renderPreview(), "top" == this.props.navPosition && this.renderNav(), "sticky" == this.props.searchPosition && H("div", { class: "padding-lr", children: this.renderSearch() }), H("div", { ref: this.refs.scroll, class: "scroll flex-grow padding-lr", children: H("div", { style: { width: this.props.perLine * this.props.emojiButtonSize }, children: ["static" == this.props.searchPosition && this.renderSearch(), this.renderSearchResults(), this.renderCategories(), H("div", { class: "spacer" })] }) }), "bottom" == this.props.navPosition && this.renderNav(), "bottom" == this.props.previewPosition && this.renderPreview(), this.state.showSkins && this.renderSkins(), this.renderLiveRegion()] });
    }
    constructor(e3) {
      super(), n(this, "handleClickOutside", (e4) => {
        let { element: t2 } = this.props;
        e4.target != t2 && (this.state.showSkins && this.closeSkins(), this.props.onClickOutside && this.props.onClickOutside());
      }), n(this, "handleBaseClick", (e4) => {
        this.state.showSkins && (e4.target.closest(".menu") || (e4.preventDefault(), e4.stopImmediatePropagation(), this.closeSkins()));
      }), n(this, "handleBaseKeydown", (e4) => {
        this.state.showSkins && "Escape" == e4.key && (e4.preventDefault(), e4.stopImmediatePropagation(), this.closeSkins());
      }), n(this, "handleSearchClick", () => {
        this.getEmojiByPos(this.state.pos) && this.setState({ pos: [-1, -1] });
      }), n(this, "handleSearchInput", async () => {
        let e4 = this.refs.searchInput.current;
        if (!e4) return;
        let { value: t2 } = e4, n2 = await es.search(t2), o2 = () => {
          this.refs.scroll.current && (this.refs.scroll.current.scrollTop = 0);
        };
        if (!n2) return this.setState({ searchResults: n2, pos: [-1, -1] }, o2);
        let i2 = e4.selectionStart == e4.value.length ? [0, 0] : [-1, -1], r2 = [];
        r2.setsize = n2.length;
        let s2 = null;
        for (let e5 of n2) r2.length && s2.length != this.props.perLine || ((s2 = []).__categoryId = "search", s2.__index = r2.length, r2.push(s2)), s2.push(e5);
        this.ignoreMouse(), this.setState({ searchResults: r2, pos: i2 }, o2);
      }), n(this, "handleSearchKeyDown", (e4) => {
        let t2 = e4.currentTarget;
        switch (e4.stopImmediatePropagation(), e4.key) {
          case "ArrowLeft":
            this.navigate({ e: e4, input: t2, left: true });
            break;
          case "ArrowRight":
            this.navigate({ e: e4, input: t2, right: true });
            break;
          case "ArrowUp":
            this.navigate({ e: e4, input: t2, up: true });
            break;
          case "ArrowDown":
            this.navigate({ e: e4, input: t2, down: true });
            break;
          case "Enter":
            e4.preventDefault(), this.handleEmojiClick({ pos: this.state.pos });
            break;
          case "Escape":
            e4.preventDefault(), this.state.searchResults ? this.clearSearch() : this.unfocusSearch();
        }
      }), n(this, "clearSearch", () => {
        let e4 = this.refs.searchInput.current;
        e4 && (e4.value = "", e4.focus(), this.handleSearchInput());
      }), n(this, "handleCategoryClick", ({ category: e4, i: t2 }) => {
        this.scrollTo(0 == t2 ? { row: -1 } : { categoryId: e4.id });
      }), n(this, "openSkins", (e4) => {
        let { currentTarget: t2 } = e4, n2 = t2.getBoundingClientRect();
        this.setState({ showSkins: n2 }, async () => {
          await el(2);
          let e5 = this.refs.menu.current;
          e5 && (e5.classList.remove("hidden"), this.refs.skinToneRadio.current.focus(), this.base.addEventListener("click", this.handleBaseClick, true), this.base.addEventListener("keydown", this.handleBaseKeydown, true));
        });
      }), this.state = { pos: [-1, -1], visibleRows: { 0: true }, ...this.getInitialState(e3) };
    }
  }
  class e1 extends eg {
    async connectedCallback() {
      let e3 = eo(this.props, K, this);
      e3.element = this, e3.ref = (e4) => {
        this.component = e4;
      }, await et(e3), R(H(eQ, { ...e3 }), this.shadowRoot);
    }
    disconnectedCallback() {
      this.component && this.component.unregister();
    }
    constructor(e3) {
      super(e3, { styles: t(e2) });
    }
  }
  n(e1, "Props", K), "u" > typeof customElements && !customElements.get("em-emoji-picker") && customElements.define("em-emoji-picker", e1);
  var e2 = {};
  e2 = ':host {\n  display: flex;\n  width: -webkit-min-content;\n  width: -moz-min-content;\n  width: min-content;\n  height: 435px;\n  min-height: 230px;\n  border-radius: var(--border-radius);\n  box-shadow: var(--shadow);\n  --border-radius: 10px;\n  --category-icon-size: 18px;\n  --font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;\n  --font-size: 15px;\n  --shadow-color: 0deg 0% 0%;\n  --shadow:\n    0.3px 0.5px 2.7px hsl(var(--shadow-color) / 0.14),\n    0.4px 0.8px 1px -3.2px hsl(var(--shadow-color) / 0.14),\n    1px 2px 2.5px -4.5px hsl(var(--shadow-color) / 0.14);\n}\n\n[data-theme=light] {\n  --em-rgb-color: var(--rgb-color, 34, 36, 39);\n  --em-rgb-accent: var(--rgb-accent, 34, 102, 237);\n  --em-rgb-background: var(--rgb-background, 255, 255, 255);\n  --em-rgb-input: var(--rgb-input, 255, 255, 255);\n  --em-color-border: var(--color-border, rgba(0, 0, 0, .05));\n  --em-color-border-over: var(--color-border-over, rgba(0, 0, 0, .1));\n}\n\n[data-theme=dark] {\n  --em-rgb-color: var(--rgb-color, 222, 222, 221);\n  --em-rgb-accent: var(--rgb-accent, 58, 130, 247);\n  --em-rgb-background: var(--rgb-background, 21, 22, 23);\n  --em-rgb-input: var(--rgb-input, 0, 0, 0);\n  --em-color-border: var(--color-border, rgba(255, 255, 255, .1));\n  --em-color-border-over: var(--color-border-over, rgba(255, 255, 255, .2));\n}\n\n#root {\n  --color-a: rgb(var(--em-rgb-color));\n  --color-b: rgba(var(--em-rgb-color), .65);\n  --color-c: rgba(var(--em-rgb-color), .45);\n  --padding: 12px;\n  --padding-small: calc(var(--padding) / 2);\n  --sidebar-width: 16px;\n  --duration: 225ms;\n  --duration-fast: 125ms;\n  --duration-instant: 50ms;\n  --easing: cubic-bezier(.4, .0, .2, 1);\n  position: relative;\n  width: 100%;\n  text-align: left;\n  border-radius: var(--border-radius);\n  background-color: rgb(var(--em-rgb-background));\n}\n\n@media (prefers-reduced-motion) {\n  #root {\n    --duration: 0;\n    --duration-fast: 0;\n    --duration-instant: 0;\n  }\n}\n\n#root[data-menu] button {\n  cursor: auto;\n}\n\n#root[data-menu] .menu button {\n  cursor: pointer;\n}\n\n:host, #root, input, button {\n  color: rgb(var(--em-rgb-color));\n  font-family: var(--font-family);\n  font-size: var(--font-size);\n  line-height: normal;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n*, *:before, *:after {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n  min-width: 0;\n}\n\n.relative {\n  position: relative;\n}\n\n.flex {\n  display: flex;\n}\n\n.flex-auto {\n  flex: 0 0 auto;\n}\n\n.flex-center {\n  justify-content: center;\n}\n\n.flex-column {\n  flex-direction: column;\n}\n\n.flex-grow {\n  flex: 1 1 auto;\n}\n\n.flex-middle {\n  align-items: center;\n}\n\n.flex-wrap {\n  flex-wrap: wrap;\n}\n\n.padding {\n  padding: var(--padding);\n}\n\n.padding-t {\n  padding-top: var(--padding);\n}\n\n.padding-lr {\n  padding-left: var(--padding);\n  padding-right: var(--padding);\n}\n\n.padding-r {\n  padding-right: var(--padding);\n}\n\n.padding-small {\n  padding: var(--padding-small);\n}\n\n.padding-small-b {\n  padding-bottom: var(--padding-small);\n}\n\n.padding-small-lr {\n  padding-left: var(--padding-small);\n  padding-right: var(--padding-small);\n}\n\n.margin {\n  margin: var(--padding);\n}\n\n.margin-r {\n  margin-right: var(--padding);\n}\n\n.margin-l {\n  margin-left: var(--padding);\n}\n\n.margin-small-l {\n  margin-left: var(--padding-small);\n}\n\n.margin-small-lr {\n  margin-left: var(--padding-small);\n  margin-right: var(--padding-small);\n}\n\n.align-l {\n  text-align: left;\n}\n\n.align-r {\n  text-align: right;\n}\n\n.color-a {\n  color: var(--color-a);\n}\n\n.color-b {\n  color: var(--color-b);\n}\n\n.color-c {\n  color: var(--color-c);\n}\n\n.ellipsis {\n  white-space: nowrap;\n  max-width: 100%;\n  width: auto;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.sr-only {\n  position: absolute;\n  left: -10000px;\n  top: auto;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n}\n\na {\n  cursor: pointer;\n  color: rgb(var(--em-rgb-accent));\n}\n\na:hover {\n  text-decoration: underline;\n}\n\n.spacer {\n  height: 10px;\n}\n\n.scroll {\n  overflow: auto;\n  overflow-x: hidden;\n  padding-right: 0;\n}\n\n.scroll::-webkit-scrollbar {\n  width: var(--sidebar-width);\n  height: var(--sidebar-width);\n}\n\n.scroll::-webkit-scrollbar-track {\n  border: 0;\n}\n\n.scroll::-webkit-scrollbar-button {\n  width: 0;\n  height: 0;\n  display: none;\n}\n\n.scroll::-webkit-scrollbar-corner {\n  background-color: transparent;\n}\n\n.scroll::-webkit-scrollbar-thumb {\n  min-height: 20%;\n  min-height: 65px;\n  border: 4px solid rgb(var(--em-rgb-background));\n  border-radius: 8px;\n}\n\n.scroll::-webkit-scrollbar-thumb:hover {\n  background-color: var(--em-color-border-over) !important;\n}\n\n.scroll:hover::-webkit-scrollbar-thumb {\n  background-color: var(--em-color-border);\n}\n\n.sticky {\n  position: -webkit-sticky;\n  position: sticky;\n  z-index: 1;\n  top: -1px;\n  font-weight: 500;\n  background-color: rgba(var(--em-rgb-background), 0.9);\n  -webkit-backdrop-filter: blur(4px);\n          backdrop-filter: blur(4px);\n}\n\n.search {\n  z-index: 2;\n  position: relative;\n}\n\n.search input, .search button {\n  font-size: calc(var(--font-size) - 1px);\n}\n\n.search input[type=search] {\n  display: block;\n  border: 0;\n  outline: 0;\n  width: 100%;\n  padding: 10px 2em 10px 2.2em;\n  border-radius: 10px;\n  background-color: var(--em-color-border);\n  transition-duration: var(--duration);\n  transition-property: background-color, box-shadow;\n  transition-timing-function: var(--easing);\n}\n\n.search input[type=search]::-moz-placeholder {\n  color: inherit;\n  opacity: 0.6;\n}\n\n.search input[type=search]:-ms-input-placeholder {\n  color: inherit;\n  opacity: 0.6;\n}\n\n.search input[type=search]::placeholder {\n  color: inherit;\n  opacity: 0.6;\n}\n\n.search input[type=search], .search input[type=search]::-webkit-search-decoration, .search input[type=search]::-webkit-search-cancel-button, .search input[type=search]::-webkit-search-results-button, .search input[type=search]::-webkit-search-results-decoration {\n  -webkit-appearance: none;\n          appearance: none;\n}\n\n.search input[type=search]:focus {\n  background-color: rgb(var(--em-rgb-input));\n  box-shadow: inset 0 0 0 1px rgb(var(--em-rgb-accent)), 0 1px 3px rgba(65, 69, 73, 0.2);\n}\n\n.search .icon {\n  z-index: 1;\n  position: absolute;\n  top: 50%;\n  color: rgba(var(--em-rgb-color), 0.7);\n  transform: translateY(-50%);\n}\n\n.search .loupe {\n  left: 0.7em;\n  pointer-events: none;\n}\n\n.search .delete {\n  right: 0.7em;\n}\n\nsvg {\n  fill: currentColor;\n  width: 1em;\n  height: 1em;\n}\n\nbutton {\n  -webkit-appearance: none;\n     -moz-appearance: none;\n          appearance: none;\n  cursor: pointer;\n  color: currentColor;\n  border: 0;\n  background-color: transparent;\n}\n\n#nav {\n  z-index: 2;\n  position: relative;\n  padding-top: 12px;\n  padding-bottom: 12px;\n  padding-right: var(--sidebar-width);\n}\n\n#nav button {\n  color: var(--color-b);\n  transition: color var(--duration) var(--easing);\n}\n\n#nav button:hover {\n  color: var(--color-a);\n}\n\n#nav svg, #nav img {\n  width: var(--category-icon-size);\n  height: var(--category-icon-size);\n}\n\n#nav .bar {\n  position: absolute;\n  bottom: -12px;\n  left: 0;\n  width: 100%;\n  height: 3px;\n  background-color: rgb(var(--em-rgb-accent));\n  border-radius: 3px 3px 0 0;\n  transition: transform var(--duration) var(--easing);\n}\n\n#nav button[aria-selected] {\n  color: rgb(var(--em-rgb-accent));\n}\n\n#preview {\n  z-index: 2;\n  position: relative;\n  padding: calc(var(--padding) + 4px) var(--padding);\n  padding-right: var(--sidebar-width);\n}\n\n#nav:before, #preview:before {\n  content: "";\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 2px;\n}\n\n#nav[data-position=top]:before, #preview[data-position=top]:before {\n  top: 100%;\n  background: linear-gradient(to bottom, var(--em-color-border), transparent);\n}\n\n#nav[data-position=bottom]:before, #preview[data-position=bottom]:before {\n  bottom: 100%;\n  background: linear-gradient(to top, var(--em-color-border), transparent);\n}\n\n.category button {\n  position: relative;\n  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;\n}\n\n.category button > * {\n  position: relative;\n}\n\n.category button .background {\n  position: absolute;\n  inset: 0;\n  opacity: 0;\n  background-color: var(--em-color-border);\n  transition: opacity var(--duration-fast) var(--easing) var(--duration-instant);\n}\n\n.category button:hover .background {\n  transition-duration: var(--duration-instant);\n  transition-delay: 0ms;\n}\n\n.category button[aria-selected] .background {\n  opacity: 1;\n}\n\n.category button[data-keyboard] .background {\n  transition: none;\n}\n\n.row {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n}\n\n.skin-tone-button {\n  border-radius: 100%;\n  border: 1px solid transparent;\n}\n\n.skin-tone-button:hover {\n  border-color: var(--em-color-border);\n}\n\n.skin-tone-button:active .skin-tone {\n  transform: scale(0.85) !important;\n}\n\n.skin-tone-button .skin-tone {\n  transition: transform var(--duration) var(--easing);\n}\n\n.skin-tone-button[aria-selected] {\n  border-left-width: 0;\n  border-right-width: 0;\n  border-top-color: rgba(0, 0, 0, 0.05);\n  border-bottom-color: transparent;\n  background-color: var(--em-color-border);\n}\n\n.skin-tone-button[aria-selected] .skin-tone {\n  transform: scale(0.9);\n}\n\n.menu {\n  z-index: 2;\n  position: absolute;\n  white-space: nowrap;\n  padding: 4px;\n  border: 1px solid var(--em-color-border);\n  background-color: rgba(var(--em-rgb-background), 0.9);\n  -webkit-backdrop-filter: blur(4px);\n          backdrop-filter: blur(4px);\n  border-radius: 10px;\n  box-shadow: 1px 1px 5px rgba(0, 0, 0, 0.05);\n  transition-property: opacity, transform;\n  transition-duration: var(--duration);\n  transition-timing-function: var(--easing);\n}\n\n.menu.hidden {\n  opacity: 0;\n}\n\n.menu[data-position=bottom] {\n  transform-origin: bottom right;\n}\n\n.menu[data-position=bottom].hidden {\n  transform: scale(0.9) rotate(-3deg) translateY(5%);\n}\n\n.menu[data-position=top] {\n  transform-origin: top right;\n}\n\n.menu[data-position=top].hidden {\n  transform: scale(0.9) rotate(3deg) translateY(-5%);\n}\n\n.menu input[type=radio] {\n  position: absolute;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: 0;\n  border: 0;\n}\n\n.menu input[type=radio]:checked + .option {\n  box-shadow: 0 0 0 2px rgb(var(--em-rgb-accent));\n}\n\n.option {\n  width: 100%;\n  padding: 4px 6px;\n  border-radius: 6px;\n}\n\n.option:hover {\n  color: #fff;\n  background-color: rgb(var(--em-rgb-accent));\n}\n\n.skin-tone {\n  position: relative;\n  display: inline-block;\n  width: 16px;\n  height: 16px;\n  border-radius: 100%;\n  overflow: hidden;\n}\n\n.skin-tone:after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border-radius: 100%;\n  border: 1px solid rgba(0, 0, 0, 0.8);\n  mix-blend-mode: overlay;\n  box-shadow: inset 0 -2px 3px #000, inset 0 1px 2px #fff;\n  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.2), transparent);\n}\n\n.skin-tone-1 {\n  background-color: #ffc93a;\n}\n\n.skin-tone-2 {\n  background-color: #ffdab7;\n}\n\n.skin-tone-3 {\n  background-color: #e7b98f;\n}\n\n.skin-tone-4 {\n  background-color: #c88c61;\n}\n\n.skin-tone-5 {\n  background-color: #a46134;\n}\n\n.skin-tone-6 {\n  background-color: #5d4437;\n}\n\n[data-emoji-set=twitter] .skin-tone:after {\n  border-color: rgba(0, 0, 0, 0.5);\n  box-shadow: none;\n}\n\n[data-emoji-set=twitter] .skin-tone-1 {\n  background-color: #FADE72;\n}\n\n[data-emoji-set=twitter] .skin-tone-2 {\n  background-color: #F3DFD0;\n}\n\n[data-emoji-set=twitter] .skin-tone-3 {\n  background-color: #EED3A8;\n}\n\n[data-emoji-set=twitter] .skin-tone-4 {\n  background-color: #CFAD8D;\n}\n\n[data-emoji-set=twitter] .skin-tone-5 {\n  background-color: #A8805D;\n}\n\n[data-emoji-set=twitter] .skin-tone-6 {\n  background-color: #765542;\n}\n\n[data-emoji-set=google] .skin-tone:after {\n  box-shadow: inset 0 0 2px 2px rgba(0, 0, 0, 0.4);\n}\n\n[data-emoji-set=google] .skin-tone-1 {\n  background-color: #F5C748;\n}\n\n[data-emoji-set=google] .skin-tone-2 {\n  background-color: #F1D5AA;\n}\n\n[data-emoji-set=google] .skin-tone-3 {\n  background-color: #D4B48D;\n}\n\n[data-emoji-set=google] .skin-tone-4 {\n  background-color: #AA876B;\n}\n\n[data-emoji-set=google] .skin-tone-5 {\n  background-color: #916544;\n}\n\n[data-emoji-set=google] .skin-tone-6 {\n  background-color: #61493F;\n}\n\n[data-emoji-set=facebook] .skin-tone:after {\n  border-color: rgba(0, 0, 0, 0.4);\n  box-shadow: inset 0 -2px 3px #000, inset 0 1px 4px #fff;\n}\n\n[data-emoji-set=facebook] .skin-tone-1 {\n  background-color: #F5C748;\n}\n\n[data-emoji-set=facebook] .skin-tone-2 {\n  background-color: #F1D5AA;\n}\n\n[data-emoji-set=facebook] .skin-tone-3 {\n  background-color: #D4B48D;\n}\n\n[data-emoji-set=facebook] .skin-tone-4 {\n  background-color: #AA876B;\n}\n\n[data-emoji-set=facebook] .skin-tone-5 {\n  background-color: #916544;\n}\n\n[data-emoji-set=facebook] .skin-tone-6 {\n  background-color: #61493F;\n}\n', e.s(["Data", () => J, "Emoji", 0, ev, "FrequentlyUsed", 0, q, "I18n", () => G, "Picker", 0, e1, "SearchIndex", 0, es, "getEmojiDataFromNative", 0, ed, "init", 0, et]);
}]);
