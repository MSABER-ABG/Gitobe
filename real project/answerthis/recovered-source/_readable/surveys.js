!(function() {
  "use strict";
  function e() {
    return e = Object.assign ? Object.assign.bind() : function(e2) {
      for (var r2 = 1; arguments.length > r2; r2++) {
        var t2 = arguments[r2];
        for (var n2 in t2) ({}).hasOwnProperty.call(t2, n2) && (e2[n2] = t2[n2]);
      }
      return e2;
    }, e.apply(null, arguments);
  }
  var r, t, n, i, o, a, l, s, u, c, d, v, p, h, f, y = {}, g = [], b = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, m = Array.isArray;
  function x(e2, r2) {
    for (var t2 in r2) e2[t2] = r2[t2];
    return e2;
  }
  function w(e2) {
    e2 && e2.parentNode && e2.parentNode.removeChild(e2);
  }
  function k(e2, t2, n2) {
    var i2, o2, a2, l2 = {};
    for (a2 in t2) "key" == a2 ? i2 = t2[a2] : "ref" == a2 ? o2 = t2[a2] : l2[a2] = t2[a2];
    if (arguments.length > 2 && (l2.children = arguments.length > 3 ? r.call(arguments, 2) : n2), "function" == typeof e2 && null != e2.defaultProps) for (a2 in e2.defaultProps) void 0 === l2[a2] && (l2[a2] = e2.defaultProps[a2]);
    return S(e2, l2, i2, o2, null);
  }
  function S(e2, r2, i2, o2, a2) {
    var l2 = { type: e2, props: r2, key: i2, ref: o2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == a2 ? ++n : a2, __i: -1, __u: 0 };
    return null == a2 && null != t.vnode && t.vnode(l2), l2;
  }
  function C(e2) {
    return e2.children;
  }
  function _(e2, r2) {
    this.props = e2, this.context = r2;
  }
  function $(e2, r2) {
    if (null == r2) return e2.__ ? $(e2.__, e2.__i + 1) : null;
    for (var t2; e2.__k.length > r2; r2++) if (null != (t2 = e2.__k[r2]) && null != t2.__e) return t2.__e;
    return "function" == typeof e2.type ? $(e2) : null;
  }
  function q(e2) {
    if (e2.__P && e2.__d) {
      var r2 = e2.__v, n2 = r2.__e, i2 = [], o2 = [], a2 = x({}, r2);
      a2.__v = r2.__v + 1, t.vnode && t.vnode(a2), Z(e2.__P, a2, r2, e2.__n, e2.__P.namespaceURI, 32 & r2.__u ? [n2] : null, i2, null == n2 ? $(r2) : n2, !!(32 & r2.__u), o2), a2.__v = r2.__v, a2.__.__k[a2.__i] = a2, F(i2, a2, o2), r2.__e = r2.__ = null, a2.__e != n2 && T(a2);
    }
  }
  function T(e2) {
    if (null != (e2 = e2.__) && null != e2.__c) return e2.__e = e2.__c.base = null, e2.__k.some((function(r2) {
      if (null != r2 && null != r2.__e) return e2.__e = e2.__c.base = r2.__e;
    })), T(e2);
  }
  function M(e2) {
    (!e2.__d && (e2.__d = true) && i.push(e2) && !I.__r++ || o != t.debounceRendering) && ((o = t.debounceRendering) || a)(I);
  }
  function I() {
    try {
      for (var e2, r2 = 1; i.length; ) i.length > r2 && i.sort(l), e2 = i.shift(), r2 = i.length, q(e2);
    } finally {
      i.length = I.__r = 0;
    }
  }
  function L(e2, r2, t2, n2, i2, o2, a2, l2, s2, u2, c2) {
    var d2, v2, p2, h2, f2, b2, m2, x2 = n2 && n2.__k || g, w2 = r2.length;
    for (s2 = N(t2, r2, x2, s2, w2), d2 = 0; w2 > d2; d2++) null != (p2 = t2.__k[d2]) && (v2 = -1 != p2.__i && x2[p2.__i] || y, p2.__i = d2, b2 = Z(e2, p2, v2, i2, o2, a2, l2, s2, u2, c2), h2 = p2.__e, p2.ref && v2.ref != p2.ref && (v2.ref && j(v2.ref, null, p2), c2.push(p2.ref, p2.__c || h2, p2)), null == f2 && null != h2 && (f2 = h2), (m2 = !!(4 & p2.__u)) || v2.__k === p2.__k ? (s2 = P(p2, s2, e2, m2), m2 && v2.__e && (v2.__e = null)) : "function" == typeof p2.type && void 0 !== b2 ? s2 = b2 : h2 && (s2 = h2.nextSibling), p2.__u &= -7);
    return t2.__e = f2, s2;
  }
  function N(e2, r2, t2, n2, i2) {
    var o2, a2, l2, s2, u2, c2 = t2.length, d2 = c2, v2 = 0;
    for (e2.__k = new Array(i2), o2 = 0; i2 > o2; o2++) null != (a2 = r2[o2]) && "boolean" != typeof a2 && "function" != typeof a2 ? ("string" == typeof a2 || "number" == typeof a2 || "bigint" == typeof a2 || a2.constructor == String ? a2 = e2.__k[o2] = S(null, a2, null, null, null) : m(a2) ? a2 = e2.__k[o2] = S(C, { children: a2 }, null, null, null) : void 0 === a2.constructor && a2.__b > 0 ? a2 = e2.__k[o2] = S(a2.type, a2.props, a2.key, a2.ref ? a2.ref : null, a2.__v) : e2.__k[o2] = a2, s2 = o2 + v2, a2.__ = e2, a2.__b = e2.__b + 1, l2 = null, -1 != (u2 = a2.__i = E(a2, t2, s2, d2)) && (d2--, (l2 = t2[u2]) && (l2.__u |= 2)), null == l2 || null == l2.__v ? (-1 == u2 && (i2 > c2 ? v2-- : c2 > i2 && v2++), "function" != typeof a2.type && (a2.__u |= 4)) : u2 != s2 && (u2 == s2 - 1 ? v2-- : u2 == s2 + 1 ? v2++ : (u2 > s2 ? v2-- : v2++, a2.__u |= 4))) : e2.__k[o2] = null;
    if (d2) for (o2 = 0; c2 > o2; o2++) null != (l2 = t2[o2]) && 0 == (2 & l2.__u) && (l2.__e == n2 && (n2 = $(l2)), U(l2, l2));
    return n2;
  }
  function P(e2, r2, t2, n2) {
    var i2, o2;
    if ("function" == typeof e2.type) {
      for (i2 = e2.__k, o2 = 0; i2 && i2.length > o2; o2++) i2[o2] && (i2[o2].__ = e2, r2 = P(i2[o2], r2, t2, n2));
      return r2;
    }
    e2.__e != r2 && (n2 && (r2 && e2.type && !r2.parentNode && (r2 = $(e2)), t2.insertBefore(e2.__e, r2 || null)), r2 = e2.__e);
    do {
      r2 = r2 && r2.nextSibling;
    } while (null != r2 && 8 == r2.nodeType);
    return r2;
  }
  function E(e2, r2, t2, n2) {
    var i2, o2, a2, l2 = e2.key, s2 = e2.type, u2 = r2[t2], c2 = null != u2 && 0 == (2 & u2.__u);
    if (null === u2 && null == l2 || c2 && l2 == u2.key && s2 == u2.type) return t2;
    if (n2 > (c2 ? 1 : 0)) {
      for (i2 = t2 - 1, o2 = t2 + 1; i2 >= 0 || r2.length > o2; ) if (null != (u2 = r2[a2 = 0 > i2 ? o2++ : i2--]) && 0 == (2 & u2.__u) && l2 == u2.key && s2 == u2.type) return a2;
    }
    return -1;
  }
  function H(e2, r2, t2) {
    "-" == r2[0] ? e2.setProperty(r2, null == t2 ? "" : t2) : e2[r2] = null == t2 ? "" : "number" != typeof t2 || b.test(r2) ? t2 : t2 + "px";
  }
  function V(e2, r2, t2, n2, i2) {
    var o2, a2;
    e: if ("style" == r2) if ("string" == typeof t2) e2.style.cssText = t2;
    else {
      if ("string" == typeof n2 && (e2.style.cssText = n2 = ""), n2) for (r2 in n2) t2 && r2 in t2 || H(e2.style, r2, "");
      if (t2) for (r2 in t2) n2 && t2[r2] == n2[r2] || H(e2.style, r2, t2[r2]);
    }
    else if ("o" == r2[0] && "n" == r2[1]) o2 = r2 != (r2 = r2.replace(d, "$1")), a2 = r2.toLowerCase(), r2 = a2 in e2 || "onFocusOut" == r2 || "onFocusIn" == r2 ? a2.slice(2) : r2.slice(2), e2.l || (e2.l = {}), e2.l[r2 + o2] = t2, t2 ? n2 ? t2[c] = n2[c] : (t2[c] = v, e2.addEventListener(r2, o2 ? h : p, o2)) : e2.removeEventListener(r2, o2 ? h : p, o2);
    else {
      if ("http://www.w3.org/2000/svg" == i2) r2 = r2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != r2 && "height" != r2 && "href" != r2 && "list" != r2 && "form" != r2 && "tabIndex" != r2 && "download" != r2 && "rowSpan" != r2 && "colSpan" != r2 && "role" != r2 && "popover" != r2 && r2 in e2) try {
        e2[r2] = null == t2 ? "" : t2;
        break e;
      } catch (e3) {
      }
      "function" == typeof t2 || (null == t2 || false === t2 && "-" != r2[4] ? e2.removeAttribute(r2) : e2.setAttribute(r2, "popover" == r2 && 1 == t2 ? "" : t2));
    }
  }
  function A(e2) {
    return function(r2) {
      if (this.l) {
        var n2 = this.l[r2.type + e2];
        if (null == r2[u]) r2[u] = v++;
        else if (n2[c] > r2[u]) return;
        return n2(t.event ? t.event(r2) : r2);
      }
    };
  }
  function Z(e2, r2, n2, i2, o2, a2, l2, s2, u2, c2) {
    var d2, v2, p2, h2, f2, y2, b2, k2, S2, q2, $2, T2, M2, I2, N2, P2, E2 = r2.type;
    if (void 0 !== r2.constructor) return null;
    128 & n2.__u && (u2 = !!(32 & n2.__u), a2 = [s2 = r2.__e = n2.__e]), (d2 = t.__b) && d2(r2);
    e: if ("function" == typeof E2) {
      v2 = l2.length;
      try {
        if (S2 = r2.props, q2 = E2.prototype && E2.prototype.render, $2 = (d2 = E2.contextType) && i2[d2.__c], T2 = d2 ? $2 ? $2.props.value : d2.__ : i2, n2.__c ? k2 = (p2 = r2.__c = n2.__c).__ = p2.__E : (q2 ? r2.__c = p2 = new E2(S2, T2) : (r2.__c = p2 = new _(S2, T2), p2.constructor = E2, p2.render = Q), $2 && $2.sub(p2), p2.state || (p2.state = {}), p2.__n = i2, h2 = p2.__d = true, p2.__h = [], p2._sb = []), q2 && null == p2.__s && (p2.__s = p2.state), q2 && null != E2.getDerivedStateFromProps && (p2.__s == p2.state && (p2.__s = x({}, p2.__s)), x(p2.__s, E2.getDerivedStateFromProps(S2, p2.__s))), f2 = p2.props, y2 = p2.state, p2.__v = r2, h2) q2 && null == E2.getDerivedStateFromProps && null != p2.componentWillMount && p2.componentWillMount(), q2 && null != p2.componentDidMount && p2.__h.push(p2.componentDidMount);
        else {
          if (q2 && null == E2.getDerivedStateFromProps && S2 !== f2 && null != p2.componentWillReceiveProps && p2.componentWillReceiveProps(S2, T2), r2.__v == n2.__v || !p2.__e && null != p2.shouldComponentUpdate && false === p2.shouldComponentUpdate(S2, p2.__s, T2)) {
            r2.__v != n2.__v && (p2.props = S2, p2.state = p2.__s, p2.__d = false), r2.__e = n2.__e, r2.__k = n2.__k, r2.__k.some((function(e3) {
              e3 && (e3.__ = r2);
            })), g.push.apply(p2.__h, p2._sb), p2._sb = [], p2.__h.length && l2.push(p2);
            break e;
          }
          null != p2.componentWillUpdate && p2.componentWillUpdate(S2, p2.__s, T2), q2 && null != p2.componentDidUpdate && p2.__h.push((function() {
            p2.componentDidUpdate(f2, y2, b2);
          }));
        }
        if (p2.context = T2, p2.props = S2, p2.__P = e2, p2.__e = false, M2 = t.__r, I2 = 0, q2) p2.state = p2.__s, p2.__d = false, M2 && M2(r2), d2 = p2.render(p2.props, p2.state, p2.context), g.push.apply(p2.__h, p2._sb), p2._sb = [];
        else do {
          p2.__d = false, M2 && M2(r2), d2 = p2.render(p2.props, p2.state, p2.context), p2.state = p2.__s;
        } while (p2.__d && 25 > ++I2);
        p2.state = p2.__s, null != p2.getChildContext && (i2 = x(x({}, i2), p2.getChildContext())), q2 && !h2 && null != p2.getSnapshotBeforeUpdate && (b2 = p2.getSnapshotBeforeUpdate(f2, y2)), N2 = null != d2 && d2.type === C && null == d2.key ? R(d2.props.children) : d2, s2 = L(e2, m(N2) ? N2 : [N2], r2, n2, i2, o2, a2, l2, s2, u2, c2), p2.base = r2.__e, r2.__u &= -161, p2.__h.length && l2.push(p2), k2 && (p2.__E = p2.__ = null);
      } catch (e3) {
        if (l2.length = v2, r2.__v = null, u2 || null != a2) if (e3.then) {
          for (r2.__u |= u2 ? 160 : 128; s2 && 8 == s2.nodeType && s2.nextSibling; ) s2 = s2.nextSibling;
          null != a2 && (a2[a2.indexOf(s2)] = null), r2.__e = s2;
        } else {
          if (null != a2) for (P2 = a2.length; P2--; ) w(a2[P2]);
          D(r2);
        }
        else r2.__e = n2.__e, !r2.__k && n2.__k && (r2.__k = n2.__k), e3.then || D(r2);
        t.__e(e3, r2, n2);
      }
    } else null == a2 && r2.__v == n2.__v ? (r2.__k = n2.__k, r2.__e = n2.__e) : s2 = r2.__e = B(n2.__e, r2, n2, i2, o2, a2, l2, u2, c2);
    return (d2 = t.diffed) && d2(r2), 128 & r2.__u ? void 0 : s2;
  }
  function D(e2) {
    e2 && (e2.__c && (e2.__c.__e = true), e2.__k && e2.__k.some(D));
  }
  function F(e2, r2, n2) {
    for (var i2 = 0; n2.length > i2; i2++) j(n2[i2], n2[++i2], n2[++i2]);
    t.__c && t.__c(r2, e2), e2.some((function(r3) {
      try {
        e2 = r3.__h, r3.__h = [], e2.some((function(e3) {
          e3.call(r3);
        }));
      } catch (e3) {
        t.__e(e3, r3.__v);
      }
    }));
  }
  function R(e2) {
    return "object" != typeof e2 || null == e2 || e2.__b > 0 ? e2 : m(e2) ? e2.map(R) : void 0 !== e2.constructor ? null : x({}, e2);
  }
  function B(e2, n2, i2, o2, a2, l2, s2, u2, c2) {
    var d2, v2, p2, h2, f2, g2, b2, x2 = i2.props || y, k2 = n2.props, S2 = n2.type;
    if ("svg" == S2 ? a2 = "http://www.w3.org/2000/svg" : "math" == S2 ? a2 = "http://www.w3.org/1998/Math/MathML" : a2 || (a2 = "http://www.w3.org/1999/xhtml"), null != l2) {
      for (d2 = 0; l2.length > d2; d2++) if ((f2 = l2[d2]) && "setAttribute" in f2 == !!S2 && (S2 ? f2.localName == S2 : 3 == f2.nodeType)) {
        e2 = f2, l2[d2] = null;
        break;
      }
    }
    if (null == e2) {
      if (null == S2) return document.createTextNode(k2);
      e2 = document.createElementNS(a2, S2, k2.is && k2), u2 && (t.__m && t.__m(n2, l2), u2 = false), l2 = null;
    }
    if (null == S2) x2 === k2 || u2 && e2.data == k2 || (e2.data = k2);
    else {
      if (l2 = "textarea" == S2 && null != k2.defaultValue ? null : l2 && r.call(e2.childNodes), !u2 && null != l2) for (x2 = {}, d2 = 0; e2.attributes.length > d2; d2++) x2[(f2 = e2.attributes[d2]).name] = f2.value;
      for (d2 in x2) f2 = x2[d2], "dangerouslySetInnerHTML" == d2 ? p2 = f2 : "children" == d2 || d2 in k2 || "value" == d2 && "defaultValue" in k2 || "checked" == d2 && "defaultChecked" in k2 || V(e2, d2, null, f2, a2);
      for (d2 in k2) f2 = k2[d2], "children" == d2 ? h2 = f2 : "dangerouslySetInnerHTML" == d2 ? v2 = f2 : "value" == d2 ? g2 = f2 : "checked" == d2 ? b2 = f2 : u2 && "function" != typeof f2 || x2[d2] === f2 || V(e2, d2, f2, x2[d2], a2);
      if (v2) u2 || p2 && (v2.__html == p2.__html || v2.__html == e2.innerHTML) || (e2.innerHTML = v2.__html), n2.__k = [];
      else if (p2 && (e2.innerHTML = ""), L("template" == n2.type ? e2.content : e2, m(h2) ? h2 : [h2], n2, i2, o2, "foreignObject" == S2 ? "http://www.w3.org/1999/xhtml" : a2, l2, s2, l2 ? l2[0] : i2.__k && $(i2, 0), u2, c2), null != l2) for (d2 = l2.length; d2--; ) w(l2[d2]);
      u2 && "textarea" != S2 || (d2 = "value", "progress" == S2 && null == g2 ? e2.removeAttribute("value") : null != g2 && (g2 !== e2[d2] || "progress" == S2 && !g2 || "option" == S2 && g2 != x2[d2]) && V(e2, d2, g2, x2[d2], a2), d2 = "checked", null != b2 && b2 != e2[d2] && V(e2, d2, b2, x2[d2], a2));
    }
    return e2;
  }
  function j(e2, r2, n2) {
    try {
      if ("function" == typeof e2) {
        var i2 = "function" == typeof e2.__u;
        i2 && e2.__u(), i2 && null == r2 || (e2.__u = e2(r2));
      } else e2.current = r2;
    } catch (e3) {
      t.__e(e3, n2);
    }
  }
  function U(e2, r2, n2) {
    var i2, o2;
    if (t.unmount && t.unmount(e2), (i2 = e2.ref) && (i2.current && i2.current != e2.__e || j(i2, null, r2)), null != (i2 = e2.__c)) {
      if (i2.componentWillUnmount) try {
        i2.componentWillUnmount();
      } catch (e3) {
        t.__e(e3, r2);
      }
      i2.base = i2.__P = i2.__n = null;
    }
    if (i2 = e2.__k) for (o2 = 0; i2.length > o2; o2++) i2[o2] && U(i2[o2], r2, n2 || "function" != typeof e2.type);
    n2 || w(e2.__e), e2.__c = e2.__ = e2.__e = void 0;
  }
  function Q(e2, r2, t2) {
    return this.constructor(e2, t2);
  }
  function O(e2, n2, i2) {
    var o2, a2, l2;
    n2 == document && (n2 = document.documentElement), t.__ && t.__(e2, n2), o2 = n2.__k, a2 = [], l2 = [], Z(n2, e2 = n2.__k = k(C, null, [e2]), o2 || y, y, n2.namespaceURI, o2 ? null : n2.firstChild ? r.call(n2.childNodes) : null, a2, o2 ? o2.__e : n2.firstChild, false, l2), F(a2, e2, l2), e2.props.children = null;
  }
  r = g.slice, t = { __e(e2, r2, t2, n2) {
    for (var i2, o2, a2; r2 = r2.__; ) if ((i2 = r2.__c) && !i2.__) try {
      if ((o2 = i2.constructor) && null != o2.getDerivedStateFromError && (i2.setState(o2.getDerivedStateFromError(e2)), a2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(e2, n2 || {}), a2 = i2.__d), a2) return i2.__E = i2;
    } catch (r3) {
      e2 = r3;
    }
    throw e2;
  } }, n = 0, _.prototype.setState = function(e2, r2) {
    var t2;
    t2 = null != this.__s && this.__s != this.state ? this.__s : this.__s = x({}, this.state), "function" == typeof e2 && (e2 = e2(x({}, t2), this.props)), e2 && x(t2, e2), null != e2 && this.__v && (r2 && this._sb.push(r2), M(this));
  }, _.prototype.forceUpdate = function(e2) {
    this.__v && (this.__e = true, e2 && this.__h.push(e2), M(this));
  }, _.prototype.render = C, i = [], a = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, l = function(e2, r2) {
    return e2.__v.__b - r2.__v.__b;
  }, I.__r = 0, s = Math.random().toString(8), u = "__d" + s, c = "__a" + s, d = /(PointerCapture)$|Capture$/i, v = 0, p = A(false), h = A(true), f = 0;
  var z, Y, W, G, K = 0, J = [], X = t, ee = X.__b, re = X.__r, te = X.diffed, ne = X.__c, ie = X.unmount, oe = X.__;
  function ae(e2, r2) {
    X.__h && X.__h(Y, e2, K || r2), K = 0;
    var t2 = Y.__H || (Y.__H = { __: [], __h: [] });
    return e2 >= t2.__.length && t2.__.push({}), t2.__[e2];
  }
  function le(e2) {
    return K = 1, (function(e3, r2, t2) {
      var n2 = ae(z++, 2);
      if (n2.t = e3, !n2.__c && (n2.__ = [be(void 0, r2), function(e4) {
        var r3 = n2.__N ? n2.__N[0] : n2.__[0], t3 = n2.t(r3, e4);
        r3 !== t3 && (n2.__N = [t3, n2.__[1]], n2.__c.setState({}));
      }], n2.__c = Y, !Y.__f)) {
        var i2 = function(e4, r3, t3) {
          if (!n2.__c.__H) return true;
          var i3 = false, a3 = n2.__c.props !== e4;
          if (n2.__c.__H.__.some((function(e5) {
            if (e5.__N) {
              i3 = true;
              var r4 = e5.__[0];
              e5.__ = e5.__N, e5.__N = void 0, r4 !== e5.__[0] && (a3 = true);
            }
          })), o2) {
            var l2 = o2.call(this, e4, r3, t3);
            return i3 ? l2 || a3 : l2;
          }
          return !i3 || a3;
        };
        Y.__f = true;
        var o2 = Y.shouldComponentUpdate, a2 = Y.componentWillUpdate;
        Y.componentWillUpdate = function(e4, r3, t3) {
          if (this.__e) {
            var n3 = o2;
            o2 = void 0, i2(e4, r3, t3), o2 = n3;
          }
          a2 && a2.call(this, e4, r3, t3);
        }, Y.shouldComponentUpdate = i2;
      }
      return n2.__N || n2.__;
    })(be, e2);
  }
  function se(e2, r2) {
    var t2 = ae(z++, 3);
    !X.__s && ge(t2.__H, r2) && (t2.__ = e2, t2.u = r2, Y.__H.__h.push(t2));
  }
  function ue(e2) {
    return K = 5, ce((function() {
      return { current: e2 };
    }), []);
  }
  function ce(e2, r2) {
    var t2 = ae(z++, 7);
    return ge(t2.__H, r2) && (t2.__ = e2(), t2.__H = r2, t2.__h = e2), t2.__;
  }
  function de(e2) {
    var r2 = Y.context[e2.__c], t2 = ae(z++, 9);
    return t2.c = e2, r2 ? (null == t2.__ && (t2.__ = true, r2.sub(Y)), r2.props.value) : e2.__;
  }
  function ve() {
    for (var e2; e2 = J.shift(); ) {
      var r2 = e2.__H;
      if (e2.__P && r2) try {
        r2.__h.some(fe), r2.__h.some(ye), r2.__h = [];
      } catch (t2) {
        r2.__h = [], X.__e(t2, e2.__v);
      }
    }
  }
  X.__b = function(e2) {
    Y = null, ee && ee(e2);
  }, X.__ = function(e2, r2) {
    e2 && r2.__k && r2.__k.__m && (e2.__m = r2.__k.__m), oe && oe(e2, r2);
  }, X.__r = function(e2) {
    re && re(e2), z = 0;
    var r2 = (Y = e2.__c).__H;
    r2 && (W === Y ? (r2.__h = [], Y.__h = [], r2.__.some((function(e3) {
      e3.__N && (e3.__ = e3.__N), e3.u = e3.__N = void 0;
    }))) : (r2.__h.length && ve(), z = 0)), W = Y;
  }, X.diffed = function(e2) {
    te && te(e2);
    var r2 = e2.__c;
    r2 && r2.__H && (r2.__H.__h.length && (1 !== J.push(r2) && G === X.requestAnimationFrame || ((G = X.requestAnimationFrame) || he)(ve)), r2.__H.__.some((function(e3) {
      e3.u && (e3.__H = e3.u, e3.u = void 0);
    }))), W = Y = null;
  }, X.__c = function(e2, r2) {
    r2.some((function(e3) {
      try {
        e3.__h.some(fe), e3.__h = e3.__h.filter((function(e4) {
          return !e4.__ || ye(e4);
        }));
      } catch (t2) {
        r2.some((function(e4) {
          e4.__h && (e4.__h = []);
        })), r2 = [], X.__e(t2, e3.__v);
      }
    })), ne && ne(e2, r2);
  }, X.unmount = function(e2) {
    ie && ie(e2);
    var r2, t2 = e2.__c;
    t2 && t2.__H && (t2.__H.__.some((function(e3) {
      try {
        fe(e3);
      } catch (e4) {
        r2 = e4;
      }
    })), t2.__H = void 0, r2 && X.__e(r2, t2.__v));
  };
  var pe = "function" == typeof requestAnimationFrame;
  function he(e2) {
    var r2, t2 = function() {
      clearTimeout(n2), pe && cancelAnimationFrame(r2), setTimeout(e2);
    }, n2 = setTimeout(t2, 35);
    pe && (r2 = requestAnimationFrame(t2));
  }
  function fe(e2) {
    var r2 = Y, t2 = e2.__c;
    "function" == typeof t2 && (e2.__c = void 0, t2()), Y = r2;
  }
  function ye(e2) {
    var r2 = Y;
    e2.__c = e2.__(), Y = r2;
  }
  function ge(e2, r2) {
    return !e2 || e2.length !== r2.length || r2.some((function(r3, t2) {
      return r3 !== e2[t2];
    }));
  }
  function be(e2, r2) {
    return "function" == typeof r2 ? r2(e2) : r2;
  }
  var me = "min_length", xe = "max_length", we = {}.toString, ke = Array.isArray || function(e2) {
    return "[object Array]" === we.call(e2);
  }, Se = (e2) => "function" == typeof e2, Ce = (e2) => void 0 === e2, _e = (e2) => "[object String]" == we.call(e2), qe = (e2) => null === e2, Te = (e2) => Ce(e2) || qe(e2), Me = (e2) => "[object Number]" == we.call(e2) && e2 == e2, Ie = "Mobile", Le = "Android", Ne = "Tablet", Pe = Le + " " + Ne, Ee = "iPad", He = "Apple Watch", Ve = "BlackBerry", Ae = "Nintendo", Ze = "PlayStation", De = "Xbox", Fe = "Windows Phone", Re = "Nokia", Be = "Ouya", je = "Generic", Ue = je + " " + Ie.toLowerCase(), Qe = je + " " + Ne.toLowerCase(), Oe = new RegExp(De, "i"), ze = new RegExp(Ze + " \\w+", "i"), $e = new RegExp(Ae + " \\w+", "i"), Ye = new RegExp(Ve + "|PlayBook|BB10", "i");
  function We(e2, r2) {
    if (e2) {
      var t2 = e2.find(((e3) => e3.type === r2));
      return null == t2 ? void 0 : t2.value;
    }
  }
  var Ge = { Tab: "tab", Selector: "selector" }, Ke = { TopLeft: "top_left", TopRight: "top_right", TopCenter: "top_center", MiddleLeft: "middle_left", MiddleRight: "middle_right", MiddleCenter: "middle_center", Left: "left", Center: "center", Right: "right", NextToTrigger: "next_to_trigger" }, Je = { Top: "top", Left: "left", Right: "right", Bottom: "bottom" }, Xe = { Popover: "popover", API: "api", Widget: "widget", ExternalSurvey: "external_survey" }, er = { Open: "open", MultipleChoice: "multiple_choice", SingleChoice: "single_choice", Rating: "rating", Link: "link" }, rr = { End: "end", ResponseBased: "response_based", SpecificQuestion: "specific_question" }, tr = "always", nr = { SHOWN: "survey shown", DISMISSED: "survey dismissed", SENT: "survey sent", ABANDONED: "survey abandoned" }, ir = { SURVEY_ID: "$survey_id", SURVEY_NAME: "$survey_name", SURVEY_ITERATION: "$survey_iteration", SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date", SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed", SURVEY_SUBMISSION_ID: "$survey_submission_id", SURVEY_COMPLETED: "$survey_completed", SURVEY_LANGUAGE: "$survey_language" }, or = "undefined" != typeof window ? window : void 0, ar = "undefined" != typeof globalThis ? globalThis : or, lr = null == ar ? void 0 : ar.navigator, sr = null == ar ? void 0 : ar.document;
  null != ar && ar.XMLHttpRequest && new ar.XMLHttpRequest();
  var ur = null == lr ? void 0 : lr.userAgent, cr = function(e2, r2) {
    var t2 = (void 0 === r2 ? {} : r2).debugEnabled, n2 = { q(r3) {
      if (or && (or.POSTHOG_DEBUG || t2) && !Ce(or.console) && or.console) {
        for (var n3 = ("__rrweb_original__" in or.console[r3]) ? or.console[r3].__rrweb_original__ : or.console[r3], i2 = arguments.length, o2 = new Array(i2 > 1 ? i2 - 1 : 0), a2 = 1; i2 > a2; a2++) o2[a2 - 1] = arguments[a2];
        n3(e2, ...o2);
      }
    }, debug() {
      for (var e3 = arguments.length, r3 = new Array(e3), t3 = 0; e3 > t3; t3++) r3[t3] = arguments[t3];
      n2.q("debug", ...r3);
    }, info() {
      for (var e3 = arguments.length, r3 = new Array(e3), t3 = 0; e3 > t3; t3++) r3[t3] = arguments[t3];
      n2.q("log", ...r3);
    }, warn() {
      for (var e3 = arguments.length, r3 = new Array(e3), t3 = 0; e3 > t3; t3++) r3[t3] = arguments[t3];
      n2.q("warn", ...r3);
    }, error() {
      for (var e3 = arguments.length, r3 = new Array(e3), t3 = 0; e3 > t3; t3++) r3[t3] = arguments[t3];
      n2.q("error", ...r3);
    }, critical() {
      for (var r3 = arguments.length, t3 = new Array(r3), n3 = 0; r3 > n3; n3++) t3[n3] = arguments[n3];
      console.error(e2, ...t3);
    }, uninitializedWarning(e3) {
      n2.error("You must initialize PostHog before calling " + e3);
    }, createLogger: (r3, t3) => cr(e2 + " " + r3, t3) };
    return n2;
  }, dr = cr("[PostHog.js]"), vr = dr.createLogger;
  function pr(e2, r2, t2, n2) {
    var i2 = {}, o2 = i2.capture, a2 = i2.passive;
    null == e2 || e2.addEventListener(r2, t2, { capture: void 0 !== o2 && o2, passive: void 0 === a2 || a2 });
  }
  function hr(e2) {
    return "$survey_response_" + e2;
  }
  function fr(e2, r2) {
    if (!r2) return null;
    var t2 = e2[hr(r2)];
    return ke(t2) ? [...t2] : t2;
  }
  function yr(r2, t2, n2) {
    void 0 === r2 && (r2 = {});
    var i2 = {};
    return t2.questions.forEach(((e2) => {
      if (!Ce(e2.originalQuestionIndex)) {
        var t3, n3 = 0 === (t3 = e2.originalQuestionIndex) ? "$survey_response" : "$survey_response_" + t3, o2 = fr(r2, e2.id);
        Ce(o2) || (i2[n3] = o2);
      }
    })), e({ $survey_questions: t2.questions.map(((e2) => {
      var t3, i3;
      return { id: e2.id, question: null !== (t3 = null == n2 ? void 0 : n2[null !== (i3 = e2.id) && void 0 !== i3 ? i3 : ""]) && void 0 !== t3 ? t3 : e2.question, response: fr(r2, e2.id) };
    })) }, r2, i2);
  }
  function gr(e2, r2) {
    var t2 = "$survey_" + r2 + "/" + e2.id;
    return e2.current_iteration && e2.current_iteration > 0 && (t2 = "$survey_" + r2 + "/" + e2.id + "/" + e2.current_iteration), t2;
  }
  function br(e2) {
    return "string" == typeof e2 && e2.trim() ? e2.trim() : null;
  }
  function mr(e2) {
    return e2.toLowerCase();
  }
  function xr(e2, r2, t2) {
    if (!e2 || !r2) return null;
    var n2 = mr(r2), i2 = Object.keys(e2).find(((e3) => mr(e3) === n2));
    if (i2) return null == t2 || t2.debug("Found exact translation match: " + i2), i2;
    if (n2.includes("-")) {
      var o2 = n2.split("-")[0], a2 = Object.keys(e2).find(((e3) => mr(e3) === o2));
      if (a2) return null == t2 || t2.debug("Found base language translation match: " + a2 + " (from " + r2 + ")"), a2;
    }
    return null;
  }
  var wr = ["thankYouMessageHeader", "thankYouMessageDescription", "thankYouMessageCloseButtonText", "introScreenHeader", "introScreenDescription", "introScreenButtonText", "submitButtonText", "backButtonText"];
  function kr(r2, t2, n2) {
    var i2, o2 = xr(r2.translations, t2, n2), a2 = e({}, r2), l2 = false;
    if (o2) {
      var s2, u2 = null == (s2 = r2.translations) ? void 0 : s2[o2];
      if (u2) if (null == n2 || n2.info("Applying survey-level translation for language: " + o2), Ce(u2.name) || (a2.name = u2.name, l2 = true), a2.appearance) {
        var c2 = e({}, a2.appearance);
        for (var d2 of wr) {
          var v2 = u2[d2];
          Ce(v2) || (c2[d2] = v2, l2 = true);
        }
        a2.appearance = c2;
      } else (function(e2) {
        return wr.some(((r3) => !Ce(e2[r3])));
      })(u2) && (l2 = true);
    }
    var p2 = r2.questions.map(((r3) => (function(r4, t3, n3) {
      var i3, o3 = xr(r4.translations, t3, n3);
      if (!o3) return { question: r4, matchedKey: null, hasChanges: false };
      var a3 = null == (i3 = r4.translations) ? void 0 : i3[o3];
      if (!a3) return { question: r4, matchedKey: null, hasChanges: false };
      var l3 = e({}, r4), s3 = false;
      return Ce(a3.question) || (l3.question = a3.question, s3 = true), Ce(a3.description) || (l3.description = a3.description, s3 = true), Ce(a3.buttonText) || (l3.buttonText = a3.buttonText, s3 = true), "link" in l3 && !Ce(a3.link) && (l3.link = a3.link, s3 = true), "lowerBoundLabel" in l3 && !Ce(a3.lowerBoundLabel) && (l3.lowerBoundLabel = a3.lowerBoundLabel, s3 = true), "upperBoundLabel" in l3 && !Ce(a3.upperBoundLabel) && (l3.upperBoundLabel = a3.upperBoundLabel, s3 = true), "choices" in l3 && (function(e2) {
        return ke(e2.choices);
      })(a3) && (l3.choices = a3.choices, s3 = true), { question: s3 ? l3 : r4, matchedKey: s3 ? o3 : null, hasChanges: s3 };
    })(r3, t2, n2))), h2 = p2.map(((e2) => e2.question)), f2 = p2.some(((e2) => e2.hasChanges)), y2 = null;
    return o2 || (y2 = (null == (i2 = p2.find(((e2) => e2.matchedKey))) ? void 0 : i2.matchedKey) || null), f2 && (a2.questions = h2, l2 = true, null == n2 || n2.info("Applied question-level translations for language: " + t2)), { survey: a2, matchedKey: l2 ? o2 || y2 : null };
  }
  function Sr(e2) {
    var r2;
    return !(null == (r2 = e2.conditions) || null == (r2 = r2.events) || null == (r2 = r2.values) || !r2.length);
  }
  var Cr = (e2, r2) => {
    if (!((e3) => {
      try {
        new RegExp(e3);
      } catch (e4) {
        return false;
      }
      return true;
    })(r2)) return false;
    try {
      return new RegExp(r2).test(e2);
    } catch (e3) {
      return false;
    }
  }, _r = (e2) => e2.toLowerCase(), qr = { exact: (e2, r2) => r2.some(((r3) => e2.some(((e3) => r3 === e3)))), is_not: (e2, r2) => r2.every(((r3) => e2.every(((e3) => r3 !== e3)))), regex: (e2, r2) => r2.some(((r3) => e2.some(((e3) => Cr(r3, e3))))), not_regex: (e2, r2) => r2.every(((r3) => e2.every(((e3) => !Cr(r3, e3))))), icontains: (e2, r2) => r2.map(_r).some(((r3) => e2.map(_r).some(((e3) => r3.includes(e3))))), not_icontains: (e2, r2) => r2.map(_r).every(((r3) => e2.map(_r).every(((e3) => !r3.includes(e3))))), gt: (e2, r2) => r2.some(((r3) => {
    var t2 = parseFloat(r3);
    return !isNaN(t2) && e2.some(((e3) => t2 > parseFloat(e3)));
  })), lt: (e2, r2) => r2.some(((r3) => {
    var t2 = parseFloat(r3);
    return !isNaN(t2) && e2.some(((e3) => t2 < parseFloat(e3)));
  })) }, Tr = vr("[Surveys]"), Mr = (e2, r2) => "" + e2 + (function(e3) {
    return e3.current_iteration && e3.current_iteration > 0 ? e3.id + "_" + e3.current_iteration : e3.id;
  })(r2), Ir = (e2) => Mr("seenSurvey_", e2), Lr = (e2) => {
    try {
      var r2 = Ir(e2);
      if (localStorage.getItem(r2)) return;
      localStorage.setItem(r2, "true");
    } catch (e3) {
      Tr.error("Failed to persist survey seen state", e3);
    }
  }, Nr = [Xe.Popover, Xe.Widget, Xe.API], Pr = "$surveys";
  Math.trunc || (Math.trunc = function(e2) {
    return 0 > e2 ? Math.ceil(e2) : Math.floor(e2);
  }), Number.isInteger || (Number.isInteger = function(e2) {
    return Me(e2) && isFinite(e2) && Math.floor(e2) === e2;
  });
  class Er {
    constructor(e2) {
      if (this.bytes = e2, 16 !== e2.length) throw new TypeError("not 128-bit length");
    }
    static fromFieldsV7(e2, r2, t2, n2) {
      if (!Number.isInteger(e2) || !Number.isInteger(r2) || !Number.isInteger(t2) || !Number.isInteger(n2) || 0 > e2 || 0 > r2 || 0 > t2 || 0 > n2 || e2 > 281474976710655 || r2 > 4095 || t2 > 1073741823 || n2 > 4294967295) throw new RangeError("invalid field value");
      var i2 = new Uint8Array(16);
      return i2[0] = e2 / Math.pow(2, 40), i2[1] = e2 / Math.pow(2, 32), i2[2] = e2 / Math.pow(2, 24), i2[3] = e2 / Math.pow(2, 16), i2[4] = e2 / 256, i2[5] = e2, i2[6] = 112 | r2 >>> 8, i2[7] = r2, i2[8] = 128 | t2 >>> 24, i2[9] = t2 >>> 16, i2[10] = t2 >>> 8, i2[11] = t2, i2[12] = n2 >>> 24, i2[13] = n2 >>> 16, i2[14] = n2 >>> 8, i2[15] = n2, new Er(i2);
    }
    toString() {
      for (var e2 = "", r2 = 0; this.bytes.length > r2; r2++) e2 = e2 + (this.bytes[r2] >>> 4).toString(16) + (15 & this.bytes[r2]).toString(16), 3 !== r2 && 5 !== r2 && 7 !== r2 && 9 !== r2 || (e2 += "-");
      if (36 !== e2.length) throw new Error("Invalid UUIDv7 was generated");
      return e2;
    }
    clone() {
      return new Er(this.bytes.slice(0));
    }
    equals(e2) {
      return 0 === this.compareTo(e2);
    }
    compareTo(e2) {
      for (var r2 = 0; 16 > r2; r2++) {
        var t2 = this.bytes[r2] - e2.bytes[r2];
        if (0 !== t2) return Math.sign(t2);
      }
      return 0;
    }
  }
  class Hr {
    generate() {
      var e2 = this.generateOrAbort();
      if (!Ce(e2)) return e2;
      this.Yr = 0;
      var r2 = this.generateOrAbort();
      if (Ce(r2)) throw new Error("Could not generate UUID after timestamp reset");
      return r2;
    }
    generateOrAbort() {
      var e2 = Date.now();
      if (e2 > this.Yr) this.Yr = e2, this.Kr();
      else {
        if (this.Yr >= e2 + 1e4) return;
        this.Xr++, this.Xr > 4398046511103 && (this.Yr++, this.Kr());
      }
      return Er.fromFieldsV7(this.Yr, Math.trunc(this.Xr / Math.pow(2, 30)), this.Xr & Math.pow(2, 30) - 1, this.ei.nextUint32());
    }
    Kr() {
      this.Xr = 1024 * this.ei.nextUint32() + (1023 & this.ei.nextUint32());
    }
    constructor() {
      this.Yr = 0, this.Xr = 0, this.ei = new Zr();
    }
  }
  var Vr, Ar = (e2) => {
    if ("undefined" != typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
    for (var r2 = 0; e2.length > r2; r2++) e2[r2] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
    return e2;
  };
  or && !Ce(or.crypto) && crypto.getRandomValues && (Ar = (e2) => crypto.getRandomValues(e2));
  class Zr {
    nextUint32() {
      return this.Dt.length > this.ti || (Ar(this.Dt), this.ti = 0), this.Dt[this.ti++];
    }
    constructor() {
      this.Dt = new Uint32Array(8), this.ti = 1 / 0;
    }
  }
  var Dr = () => Fr().toString(), Fr = () => (Vr || (Vr = new Hr())).generate();
  var Rr = null, Br = { ri() {
    if (!qe(Rr)) return Rr;
    var e2 = true;
    if (Ce(or)) e2 = false;
    else try {
      var r2 = "__mplssupport__";
      Br.ii(r2, "xyz"), '"xyz"' !== Br.ni(r2) && (e2 = false), Br.ai(r2);
    } catch (r3) {
      e2 = false;
    }
    return e2 || dr.error("localStorage unsupported; falling back to cookie store"), Rr = e2, e2;
  }, oi(e2) {
    dr.error("localStorage error: " + e2);
  }, ni(e2) {
    try {
      return null == or ? void 0 : or.localStorage.getItem(e2);
    } catch (e3) {
      Br.oi(e3);
    }
    return null;
  }, si(e2) {
    try {
      return JSON.parse(Br.ni(e2)) || {};
    } catch (e3) {
    }
    return null;
  }, ii(e2, r2) {
    try {
      return null == or || or.localStorage.setItem(e2, JSON.stringify(r2)), true;
    } catch (e3) {
      Br.oi(e3);
    }
    return false;
  }, ai(e2) {
    try {
      null == or || or.localStorage.removeItem(e2);
    } catch (e3) {
      Br.oi(e3);
    }
  } }, jr = vr("[Stylesheet Loader]"), Ur = or, Qr = sr, Or = "#020617", zr = { fontFamily: "inherit", backgroundColor: "#eeeded", submitButtonColor: "black", submitButtonTextColor: "white", ratingButtonColor: "white", ratingButtonActiveColor: "black", borderColor: "#c9c6c6", placeholder: "Start typing...", whiteLabel: false, displayThankYouMessage: true, thankYouMessageHeader: "Thank you for your feedback!", position: Ke.Right, widgetType: Ge.Tab, widgetLabel: "Feedback", widgetColor: "black", zIndex: String(2147483645), disabledButtonOpacity: "0.6", maxWidth: "300px", textSubtleColor: "#939393", boxPadding: "20px 24px", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", borderRadius: "10px", shuffleQuestions: false, surveyPopupDelaySeconds: void 0, outlineColor: "rgba(59, 130, 246, 0.8)", inputBackground: "white", inputTextColor: Or, scrollbarThumbColor: "var(--ph-survey-border-color)", scrollbarTrackColor: "var(--ph-survey-background-color)" }, $r = [Ke.Center, Ke.Left, Ke.Right];
  function Yr(e2) {
    if (e2.startsWith("#")) {
      var r2 = e2.replace(/^#/, "");
      return /^[0-9A-Fa-f]{3}$/.test(r2) && (r2 = r2[0] + r2[0] + r2[1] + r2[1] + r2[2] + r2[2]), /^[0-9A-Fa-f]{6}$/.test(r2) ? "rgb(" + parseInt(r2.slice(0, 2), 16) + "," + parseInt(r2.slice(2, 4), 16) + "," + parseInt(r2.slice(4, 6), 16) + ")" : "rgb(255, 255, 255)";
    }
    return "rgb(255, 255, 255)";
  }
  function Wr(e2) {
    var r2;
    void 0 === e2 && (e2 = zr.backgroundColor), "#" === e2[0] && (r2 = Yr(e2)), e2.startsWith("rgb") && (r2 = e2);
    var t2 = { aliceblue: "#f0f8ff", antiquewhite: "#faebd7", aqua: "#00ffff", aquamarine: "#7fffd4", azure: "#f0ffff", beige: "#f5f5dc", bisque: "#ffe4c4", black: "#000000", blanchedalmond: "#ffebcd", blue: "#0000ff", blueviolet: "#8a2be2", brown: "#a52a2a", burlywood: "#deb887", cadetblue: "#5f9ea0", chartreuse: "#7fff00", chocolate: "#d2691e", coral: "#ff7f50", cornflowerblue: "#6495ed", cornsilk: "#fff8dc", crimson: "#dc143c", cyan: "#00ffff", darkblue: "#00008b", darkcyan: "#008b8b", darkgoldenrod: "#b8860b", darkgray: "#a9a9a9", darkgreen: "#006400", darkkhaki: "#bdb76b", darkmagenta: "#8b008b", darkolivegreen: "#556b2f", darkorange: "#ff8c00", darkorchid: "#9932cc", darkred: "#8b0000", darksalmon: "#e9967a", darkseagreen: "#8fbc8f", darkslateblue: "#483d8b", darkslategray: "#2f4f4f", darkturquoise: "#00ced1", darkviolet: "#9400d3", deeppink: "#ff1493", deepskyblue: "#00bfff", dimgray: "#696969", dodgerblue: "#1e90ff", firebrick: "#b22222", floralwhite: "#fffaf0", forestgreen: "#228b22", fuchsia: "#ff00ff", gainsboro: "#dcdcdc", ghostwhite: "#f8f8ff", gold: "#ffd700", goldenrod: "#daa520", gray: "#808080", green: "#008000", greenyellow: "#adff2f", honeydew: "#f0fff0", hotpink: "#ff69b4", "indianred ": "#cd5c5c", indigo: "#4b0082", ivory: "#fffff0", khaki: "#f0e68c", lavender: "#e6e6fa", lavenderblush: "#fff0f5", lawngreen: "#7cfc00", lemonchiffon: "#fffacd", lightblue: "#add8e6", lightcoral: "#f08080", lightcyan: "#e0ffff", lightgoldenrodyellow: "#fafad2", lightgrey: "#d3d3d3", lightgreen: "#90ee90", lightpink: "#ffb6c1", lightsalmon: "#ffa07a", lightseagreen: "#20b2aa", lightskyblue: "#87cefa", lightslategray: "#778899", lightsteelblue: "#b0c4de", lightyellow: "#ffffe0", lime: "#00ff00", limegreen: "#32cd32", linen: "#faf0e6", magenta: "#ff00ff", maroon: "#800000", mediumaquamarine: "#66cdaa", mediumblue: "#0000cd", mediumorchid: "#ba55d3", mediumpurple: "#9370d8", mediumseagreen: "#3cb371", mediumslateblue: "#7b68ee", mediumspringgreen: "#00fa9a", mediumturquoise: "#48d1cc", mediumvioletred: "#c71585", midnightblue: "#191970", mintcream: "#f5fffa", mistyrose: "#ffe4e1", moccasin: "#ffe4b5", navajowhite: "#ffdead", navy: "#000080", oldlace: "#fdf5e6", olive: "#808000", olivedrab: "#6b8e23", orange: "#ffa500", orangered: "#ff4500", orchid: "#da70d6", palegoldenrod: "#eee8aa", palegreen: "#98fb98", paleturquoise: "#afeeee", palevioletred: "#d87093", papayawhip: "#ffefd5", peachpuff: "#ffdab9", peru: "#cd853f", pink: "#ffc0cb", plum: "#dda0dd", powderblue: "#b0e0e6", purple: "#800080", red: "#ff0000", rosybrown: "#bc8f8f", royalblue: "#4169e1", saddlebrown: "#8b4513", salmon: "#fa8072", sandybrown: "#f4a460", seagreen: "#2e8b57", seashell: "#fff5ee", sienna: "#a0522d", silver: "#c0c0c0", skyblue: "#87ceeb", slateblue: "#6a5acd", slategray: "#708090", snow: "#fffafa", springgreen: "#00ff7f", steelblue: "#4682b4", tan: "#d2b48c", teal: "#008080", thistle: "#d8bfd8", tomato: "#ff6347", turquoise: "#40e0d0", violet: "#ee82ee", wheat: "#f5deb3", white: "#ffffff", whitesmoke: "#f5f5f5", yellow: "#ffff00", yellowgreen: "#9acd32" }[e2.toLowerCase()];
    if (t2 && (r2 = Yr(t2)), !r2) return Or;
    var n2 = r2.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);
    if (n2) {
      var i2 = parseInt(n2[1]), o2 = parseInt(n2[2]), a2 = parseInt(n2[3]);
      return Math.sqrt(i2 * i2 * 0.299 + o2 * o2 * 0.587 + a2 * a2 * 0.114) > 127.5 ? Or : "white";
    }
    return Or;
  }
  var Gr = (r2, t2, n2) => {
    var i2 = yt(r2), o2 = Qr.querySelector("." + i2);
    if (o2 && o2.shadowRoot) return { shadow: o2.shadowRoot, isNewlyCreated: false };
    var a2 = Qr.createElement("div");
    ((r3, t3, n3) => {
      var i3 = e({}, zr, n3), o3 = r3.style, a3 = !$r.includes(i3.position) || t3 === Xe.Widget && (null == n3 ? void 0 : n3.widgetType) === Ge.Tab;
      o3.setProperty("--ph-survey-font-family", (function(e2) {
        if ("inherit" === e2) return "inherit";
        var r4 = 'BlinkMacSystemFont, "Inter", "Segoe UI", "Roboto", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';
        return e2 ? e2 + ", " + r4 : "-apple-system, " + r4;
      })(i3.fontFamily)), o3.setProperty("--ph-survey-box-padding", i3.boxPadding), o3.setProperty("--ph-survey-max-width", i3.maxWidth), o3.setProperty("--ph-survey-z-index", i3.zIndex), o3.setProperty("--ph-survey-border-color", i3.borderColor), a3 ? (o3.setProperty("--ph-survey-border-radius", i3.borderRadius), o3.setProperty("--ph-survey-border-bottom", "1.5px solid var(--ph-survey-border-color)")) : (o3.setProperty("--ph-survey-border-bottom", "none"), o3.setProperty("--ph-survey-border-radius", i3.borderRadius + " " + i3.borderRadius + " 0 0")), o3.setProperty("--ph-survey-background-color", i3.backgroundColor), o3.setProperty("--ph-survey-box-shadow", i3.boxShadow), o3.setProperty("--ph-survey-disabled-button-opacity", i3.disabledButtonOpacity), o3.setProperty("--ph-survey-submit-button-color", i3.submitButtonColor), o3.setProperty("--ph-survey-submit-button-text-color", (null == n3 ? void 0 : n3.submitButtonTextColor) || Wr(i3.submitButtonColor)), o3.setProperty("--ph-survey-rating-bg-color", i3.ratingButtonColor), o3.setProperty("--ph-survey-rating-active-bg-color", i3.ratingButtonActiveColor), o3.setProperty("--ph-survey-rating-active-text-color", Wr(i3.ratingButtonActiveColor)), o3.setProperty("--ph-survey-text-primary-color", (null == n3 ? void 0 : n3.textColor) || Wr(i3.backgroundColor)), o3.setProperty("--ph-survey-text-subtle-color", i3.textSubtleColor), o3.setProperty("--ph-widget-color", i3.widgetColor), o3.setProperty("--ph-widget-text-color", Wr(i3.widgetColor)), o3.setProperty("--ph-widget-z-index", i3.zIndex);
      var l3 = (null == n3 ? void 0 : n3.inputBackground) || (null == n3 ? void 0 : n3.inputBackgroundColor), s3 = l3 || i3.inputBackground;
      l3 || "white" !== i3.backgroundColor || (s3 = "#f8f8f8"), o3.setProperty("--ph-survey-input-background", s3);
      var u3 = (null == n3 ? void 0 : n3.inputTextColor) || Wr(s3);
      o3.setProperty("--ph-survey-input-text-color", u3), o3.setProperty("--ph-survey-rating-text-color", u3), o3.setProperty("--ph-survey-scrollbar-thumb-color", i3.scrollbarThumbColor), o3.setProperty("--ph-survey-scrollbar-track-color", i3.scrollbarTrackColor), o3.setProperty("--ph-survey-outline-color", i3.outlineColor);
    })(a2, r2.type, r2.appearance), a2.className = i2;
    var l2 = a2.attachShadow({ mode: "open" }), s2 = (function(e2) {
      var r3 = ((e3, r4, t3) => {
        var n3 = e3.createElement("style");
        n3.innerText = r4;
        var i3 = ((e4) => {
          var r5;
          return Se(e4) ? e4 : null == e4 || null == (r5 = e4.config) ? void 0 : r5.prepare_external_dependency_stylesheet;
        })(t3);
        return i3 && (n3 = i3(n3)), n3 || (jr.error("prepare_external_dependency_stylesheet returned null"), null);
      })(Qr, ':host{--ph-survey-font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI","Roboto",Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol";--ph-survey-box-padding:20px 24px;--ph-survey-max-width:300px;--ph-survey-z-index:2147483645;--ph-survey-border-color:#dcdcdc;--ph-survey-border-bottom:1.5px solid var(--ph-survey-border-color);--ph-survey-border-radius:10px;--ph-survey-background-color:#eeeded;--ph-survey-box-shadow:0 4px 12px rgba(0,0,0,.15);--ph-survey-submit-button-color:#000;--ph-survey-submit-button-text-color:#fff;--ph-survey-rating-bg-color:#fff;--ph-survey-rating-text-color:#020617;--ph-survey-rating-active-bg-color:#000;--ph-survey-rating-active-text-color:#fff;--ph-survey-text-primary-color:#020617;--ph-survey-text-subtle-color:#939393;--ph-widget-color:#e0a045;--ph-widget-text-color:#fff;--ph-survey-scrollbar-thumb-color:var(--ph-survey-border-color);--ph-survey-scrollbar-track-color:var(--ph-survey-background-color);--ph-survey-outline-color:rgba(59,130,246,.8);--ph-survey-input-background:#fff;--ph-survey-input-text-color:#020617;--ph-survey-disabled-button-opacity:0.6}.ph-survey{bottom:0;height:fit-content;margin:0;max-width:85%;min-width:300px;position:fixed;width:var(--ph-survey-max-width);z-index:var(--ph-survey-z-index)}.ph-survey h3,.ph-survey p{margin:0}.ph-survey *{box-sizing:border-box;color:var(--ph-survey-text-primary-color);font-family:var(--ph-survey-font-family)}.ph-survey .multiple-choice-options label,.ph-survey input[type=text],.ph-survey textarea{background:var(--ph-survey-input-background);border:1.5px solid var(--ph-survey-border-color);border-radius:4px;color:var(--ph-survey-input-text-color);padding:10px;transition:border-color .2s ease-out,box-shadow .2s ease-out,transform .15s ease-out}.ph-survey input[type=text],.ph-survey textarea{transition:border-color .2s ease-out,box-shadow .2s ease-out,transform .15s ease-out}.ph-survey input{margin:0}.ph-survey .form-submit:focus,.ph-survey .form-submit:focus-visible,.ph-survey input[type=checkbox]:focus,.ph-survey input[type=checkbox]:focus-visible,.ph-survey input[type=radio]:focus,.ph-survey input[type=radio]:focus-visible,.ph-survey input[type=text]:focus,.ph-survey input[type=text]:focus-visible,.ph-survey textarea:focus,.ph-survey textarea:focus-visible{border-color:var(--ph-survey-rating-active-bg-color);outline:1.5px solid var(--ph-survey-outline-color);outline-offset:2px}.ph-survey button:focus:not(:focus-visible),.ph-survey input[type=checkbox]:focus:not(:focus-visible),.ph-survey input[type=radio]:focus:not(:focus-visible),.ph-survey input[type=text]:focus:not(:focus-visible),.ph-survey textarea:focus:not(:focus-visible){outline:none}.ph-survey input[type=text]:hover:not(:focus),.ph-survey textarea:hover:not(:focus){border-color:var(--ph-survey-rating-active-bg-color)}@media (max-width:768px){.ph-survey input[type=text],.ph-survey textarea{font-size:1rem}}.ph-survey .form-cancel,.ph-survey .multiple-choice-options label,.ph-survey .rating-options-number,.ph-survey input[type=checkbox],.ph-survey input[type=radio]{border:1.5px solid var(--ph-survey-border-color)}.ph-survey .footer-branding,.ph-survey .form-cancel,.ph-survey .form-submit,.ph-survey .ratings-emoji,.ph-survey .ratings-number,.ph-survey input[type=checkbox],.ph-survey input[type=radio],.ph-survey label{transition:all .2s ease-out}@media (prefers-reduced-motion:no-preference){.ph-survey button:active,.ph-survey input[type=checkbox]:active,.ph-survey input[type=radio]:active,.ph-survey label:active{transition-duration:.1s}}.ph-survey-widget-tab{background:var(--ph-widget-color);border:none;border-radius:3px 3px 0 0;color:var(--ph-widget-text-color);cursor:pointer;padding:10px 12px;position:fixed;text-align:center;transition:padding .2s ease-out;z-index:var(--ph-survey-z-index)}.ph-survey-widget-tab:hover:not(.widget-tab-top){padding-bottom:16px}.ph-survey-widget-tab.widget-tab-top{border-radius:0 0 3px 3px}.ph-survey-widget-tab.widget-tab-top:hover{padding-top:16px}@keyframes ph-survey-fade-in{0%{opacity:0}to{opacity:1}}.survey-box{gap:16px}.bottom-section,.survey-box{display:flex;flex-direction:column}.bottom-section{gap:8px}.intro-screen-header~.bottom-section,.thank-you-message-header~.bottom-section{padding-top:16px}.intro-screen,.question-container,.thank-you-message{display:flex;flex-direction:column;gap:8px}.survey-question{font-size:14px;font-weight:500}.survey-question-description{font-size:13px;opacity:.8;padding-top:4px}.intro-screen-body,.survey-question-description,.thank-you-message-body{word-wrap:break-word;overflow-wrap:break-word}:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) embed,:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) iframe,:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) img,:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) object,:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) video{height:auto;max-width:100%}:is(.survey-question-description,.thank-you-message-body,.intro-screen-body) svg{height:auto;max-width:100%}.question-textarea-wrapper{display:flex;flex-direction:column}.survey-form{animation:ph-survey-fade-in .3s ease-out forwards}.intro-screen,.survey-form,.thank-you-message{background:var(--ph-survey-background-color);border:1.5px solid var(--ph-survey-border-color);border-bottom:var(--ph-survey-border-bottom);border-radius:var(--ph-survey-border-radius);box-shadow:var(--ph-survey-box-shadow);margin:0;padding:var(--ph-survey-box-padding);position:relative;text-align:left;width:100%;z-index:var(--ph-survey-z-index)}.survey-form input[type=text],.survey-form textarea{min-width:100%}:is(.survey-form textarea):focus,:is(.survey-form textarea):focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.08)}:is(.survey-form textarea):focus:not(:focus-visible){box-shadow:none}:is(.survey-box .question-header--empty)~.multiple-choice-options,:is(.survey-box .question-header--empty)~textarea{margin-top:0}.multiple-choice-options{border:none;display:flex;flex-direction:column;font-size:14px;gap:8px;margin:0;padding:1px 0}.multiple-choice-options .response-choice,.multiple-choice-options label{align-items:center;color:inherit;display:flex;gap:8px}.multiple-choice-options label{cursor:pointer;font-size:13px}:is(.multiple-choice-options label):hover:not(:has(input:checked)){border-color:var(--ph-survey-text-subtle-color);box-shadow:0 2px 8px rgba(0,0,0,.08)}:is(.multiple-choice-options label):has(input:checked){border-color:var(--ph-survey-rating-active-bg-color);box-shadow:0 1px 4px rgba(0,0,0,.05)}.choice-option-open:is(.multiple-choice-options label){flex-wrap:wrap}:is(.multiple-choice-options label) span{color:inherit}.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]{appearance:none;-webkit-appearance:none;-moz-appearance:none;background:var(--ph-survey-input-background);border-radius:3px;cursor:pointer;flex-shrink:0;height:1rem;position:relative;transition:all .2s cubic-bezier(.4,0,.2,1),transform .15s ease-out;width:1rem;z-index:1}:is(.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]):focus{transform:scale(1.05)}:is(.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]):hover{border-color:var(--ph-survey-rating-active-bg-color);transform:scale(1.05)}:is(.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]):active{transform:scale(.95)}:is(.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]):checked{background:var(--ph-survey-rating-active-bg-color);border-color:var(--ph-survey-rating-active-bg-color);transform:scale(1)}:is(.multiple-choice-options input[type=checkbox],.multiple-choice-options input[type=radio]):checked:hover{transform:scale(1.05)}.multiple-choice-options input[type=checkbox]:checked:after{animation:ph-survey-checkmark-reveal .2s ease-out .1s forwards;border:solid var(--ph-survey-rating-active-text-color);border-width:0 2px 2px 0;height:8px;left:4px;transform:rotate(45deg) scale(0);width:4px}.multiple-choice-options input[type=radio]:checked:after{animation:ph-survey-radio-reveal .15s ease-out .05s forwards;background:var(--ph-survey-rating-active-text-color);border-radius:50%;height:6px;left:5px;top:5px;transform:scale(0);width:6px}.multiple-choice-options input[type=checkbox]:checked:after,.multiple-choice-options input[type=radio]:checked:after{box-sizing:content-box;content:"";position:absolute}.multiple-choice-options input[type=radio]{border-radius:50%}.multiple-choice-options input[type=radio]:checked{border:none}:is(.multiple-choice-options input[type=checkbox]:checked,.multiple-choice-options input[type=radio]:checked)~*{font-weight:700}:is(:is(.multiple-choice-options .choice-option-open) input[type=text])::placeholder{color:var(--ph-survey-text-subtle-color);font-weight:400}.rating-options-emoji{display:flex;justify-content:space-between}.rating-options-emoji-2{justify-content:space-around}.ratings-emoji{background-color:transparent;border:none;font-size:16px;opacity:.5;padding:0}.ratings-emoji:hover{cursor:pointer;opacity:1;transform:scale(1.15)}.ratings-emoji.rating-active{opacity:1}.ratings-emoji svg{fill:var(--ph-survey-text-primary-color);transition:fill .2s ease-out}.rating-options-number{border-radius:6px;display:grid;grid-auto-columns:1fr;grid-auto-flow:column;overflow:hidden}.rating-options-number .ratings-number{border:none;border-right:1px solid var(--ph-survey-border-color);color:var(--ph-survey-rating-text-color);cursor:pointer;font-weight:700;text-align:center}:is(.rating-options-number .ratings-number):last-of-type{border-right:0}.rating-active:is(.rating-options-number .ratings-number){background:var(--ph-survey-rating-active-bg-color);color:var(--ph-survey-rating-active-text-color)}.ratings-number{background-color:var(--ph-survey-rating-bg-color);border:none;padding:8px 0}.ratings-number .rating-active{background-color:var(--ph-survey-rating-active-bg-color)}.ratings-number{cursor:pointer}@media (hover:hover) and (pointer:fine){.ratings-number:hover:not(.rating-active){background-color:color-mix(in srgb,var(--ph-survey-rating-active-bg-color) 14%,var(--ph-survey-rating-bg-color))}}.rating-text{font-size:11px;justify-content:space-between;opacity:.7}.form-buttons,.rating-text{display:flex;flex-direction:row}.form-buttons{gap:8px;width:100%}.form-buttons-with-back>.form-submit{flex:1 1 auto;min-width:0}.form-submit{background:var(--ph-survey-submit-button-color);border:none;border-radius:6px;box-shadow:0 2px 0 rgba(0,0,0,.045);color:var(--ph-survey-submit-button-text-color);cursor:pointer;font-weight:700;min-width:100%;padding:12px;text-align:center;user-select:none}.form-submit:not([disabled]):hover{box-shadow:0 4px 8px rgba(0,0,0,.1);transform:scale(1.02)}.form-submit:not([disabled]):active{box-shadow:0 1px 2px rgba(0,0,0,.05);transform:scale(.98)}.form-submit[disabled]{cursor:not-allowed;opacity:var(--ph-survey-disabled-button-opacity)}.form-back{background:transparent;border:1.5px solid var(--ph-survey-border-color);border-radius:6px;color:var(--ph-survey-text-primary-color);cursor:pointer;flex:0 0 auto;font-weight:600;padding:12px 16px;text-align:center;user-select:none}.form-back:hover{transform:scale(1.02)}.form-back:active{transform:scale(.98)}.validation-hint{font-size:12px;margin-top:4px;opacity:.7}.form-cancel{background:#fff;border-radius:100%;cursor:pointer;line-height:0;padding:12px;position:absolute;right:0;top:0;transform:translate(50%,-50%)}.form-cancel:hover{opacity:.7;transform:translate(50%,-50%) scale(1.1)}.footer-branding{align-items:center;display:flex;font-size:11px;font-weight:500;gap:4px;justify-content:center;opacity:.6;text-decoration:none}.footer-branding:hover{opacity:1}.footer-branding a{text-decoration:none}.thank-you-message{text-align:center}.thank-you-message-header{margin:10px 0 0}.thank-you-message-body{font-size:14px;opacity:.8}.intro-screen{animation:ph-survey-fade-in .3s ease-out forwards;text-align:center}.intro-screen-header{margin:10px 0 0}.intro-screen-body{font-size:14px;opacity:.8}.limit-height{max-height:256px;overflow-x:hidden;overflow-y:auto;scrollbar-color:var(--ph-survey-scrollbar-thumb-color) var(--ph-survey-scrollbar-track-color);scrollbar-width:thin}.limit-height::-webkit-scrollbar{width:8px}.limit-height::-webkit-scrollbar-track{background:var(--ph-survey-scrollbar-track-color);border-radius:4px}.limit-height::-webkit-scrollbar-thumb{background-color:var(--ph-survey-scrollbar-thumb-color);border:2px solid var(--ph-survey-scrollbar-track-color);border-radius:4px}:is(.limit-height::-webkit-scrollbar-thumb):hover{background-color:var(--ph-survey-text-subtle-color)}.sr-only{clip:rect(0,0,0,0);border:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}@media (prefers-reduced-motion:reduce){.ph-survey *{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}@keyframes ph-survey-checkmark-reveal{0%{opacity:0;transform:rotate(45deg) scale(0)}50%{opacity:1;transform:rotate(45deg) scale(1.2)}to{opacity:1;transform:rotate(45deg) scale(1)}}@keyframes ph-survey-radio-reveal{0%{opacity:0;transform:scale(0)}50%{opacity:1;transform:scale(1.3)}to{opacity:1;transform:scale(1)}}', e2);
      return null == r3 || r3.setAttribute("data-ph-survey-style", "true"), r3;
    })(t2);
    if (s2) {
      var u2 = l2.querySelector("style");
      u2 && l2.removeChild(u2), l2.appendChild(s2);
    }
    return Qr.body.appendChild(a2), { shadow: l2, isNewlyCreated: true };
  }, Kr = (r2) => {
    var t2 = r2.responses, n2 = r2.survey, i2 = r2.surveySubmissionId, o2 = r2.posthog, a2 = r2.isSurveyCompleted, l2 = r2.properties, s2 = r2.surveyLanguage, u2 = r2.questionSnapshots;
    o2 ? (Lr(n2), o2.capture(nr.SENT, e({ [ir.SURVEY_NAME]: n2.name, [ir.SURVEY_ID]: n2.id, [ir.SURVEY_ITERATION]: n2.current_iteration, [ir.SURVEY_ITERATION_START_DATE]: n2.current_iteration_start_date, [ir.SURVEY_SUBMISSION_ID]: i2, [ir.SURVEY_COMPLETED]: a2 }, s2 && { [ir.SURVEY_LANGUAGE]: s2 }, { sessionRecordingUrl: null == o2.get_session_replay_url ? void 0 : o2.get_session_replay_url() }, yr(t2, n2, u2), l2, { $set: { [gr(n2, "responded")]: true } })), a2 && (Ur.dispatchEvent(new CustomEvent("PHSurveySent", { detail: { surveyId: n2.id } })), ft(n2), o2.reloadFeatureFlags())) : Tr.error("[survey sent] event not captured, PostHog instance not found.");
  }, Jr = (r2, t2, n2) => {
    return e({ [ir.SURVEY_NAME]: r2.name, [ir.SURVEY_ID]: r2.id, [ir.SURVEY_ITERATION]: r2.current_iteration, [ir.SURVEY_ITERATION_START_DATE]: r2.current_iteration_start_date, [ir.SURVEY_PARTIALLY_COMPLETED]: (i2 = null == t2 ? void 0 : t2.responses, void 0 === i2 && (i2 = {}), Object.values(i2).some(((e2) => !Te(e2)))) }, (null == t2 ? void 0 : t2.surveyLanguage) && { [ir.SURVEY_LANGUAGE]: t2.surveyLanguage }, { sessionRecordingUrl: null == n2.get_session_replay_url ? void 0 : n2.get_session_replay_url(), [ir.SURVEY_SUBMISSION_ID]: null == t2 ? void 0 : t2.surveySubmissionId }, yr(null == t2 ? void 0 : t2.responses, r2, null == t2 ? void 0 : t2.questionSnapshots));
    var i2;
  }, Xr = (r2, t2, n2, i2) => {
    if (t2) {
      if (!n2) {
        var o2 = pt(r2), a2 = o2 ? o2.surveyLanguage : i2;
        t2.capture(nr.DISMISSED, e({}, Jr(r2, o2, t2), a2 && { [ir.SURVEY_LANGUAGE]: a2 }, { $set: { [gr(r2, "dismissed")]: true } })), ft(r2), Lr(r2), Ur.dispatchEvent(new CustomEvent("PHSurveyClosed", { detail: { surveyId: r2.id } }));
      }
    } else Tr.error("[survey dismissed] event not captured, PostHog instance not found.");
  }, et = (e2, r2) => {
    if (r2) {
      var t2 = ((e3) => Mr("abandonedSurvey_", e3))(e2);
      try {
        if ("true" === localStorage.getItem(t2)) return;
      } catch (e3) {
        return;
      }
      var n2 = pt(e2);
      if (n2) {
        try {
          localStorage.setItem(t2, "true");
        } catch (e3) {
        }
        r2.capture(nr.ABANDONED, Jr(e2, n2, r2), { transport: "sendBeacon" });
      }
    } else Tr.error("[survey abandoned] event not captured, PostHog instance not found.");
  }, rt = (e2) => e2.map(((e3) => ({ sort: Math.floor(10 * Math.random()), value: e3 }))).sort(((e3, r2) => e3.sort - r2.sort)).map(((e3) => e3.value)), tt = (e2, r2) => e2.length === r2.length && e2.every(((e3, t2) => e3 === r2[t2])) ? r2.reverse() : r2, nt = (e2) => {
    var r2 = e2.map(((e3) => e3.id));
    return r2.every(((e3) => !!e3)) ? r2 : void 0;
  }, it = (e2, r2) => {
    return ((e3) => e3.questions.some(((e4) => {
      var r3;
      return !(null == (r3 = e4.branching) || !r3.type);
    })))(e2) ? e2.questions : r2 ? null !== (t2 = ((e3, r3) => {
      if (!r3 || r3.length !== e3.questions.length) return null;
      var t3 = new Map(e3.questions.map(((e4) => [e4.id, e4]))), n2 = [];
      for (var i2 of r3) {
        var o2 = t3.get(i2);
        if (!o2) return null;
        n2.push(o2);
      }
      return n2;
    })(e2, r2.questionOrder)) && void 0 !== t2 ? t2 : e2.questions : e2.appearance && e2.appearance.shuffleQuestions && !e2.enable_partial_responses ? tt(e2.questions, rt(e2.questions)) : e2.questions;
    var t2;
  }, ot = (e2) => (function(e3) {
    var r2;
    return Sr(e3) && !(null == (r2 = e3.conditions) || null == (r2 = r2.events) || !r2.repeatedActivation) || "always" === e3.schedule;
  })(e2) || ht(e2), at = (function(e2) {
    function r2(e3) {
      var t2, n2;
      return this.getChildContext || (t2 = /* @__PURE__ */ new Set(), (n2 = {})[r2.__c] = this, this.getChildContext = function() {
        return n2;
      }, this.componentWillUnmount = function() {
        t2 = null;
      }, this.shouldComponentUpdate = function(e4) {
        this.props.value != e4.value && t2.forEach((function(e5) {
          e5.__e = true, M(e5);
        }));
      }, this.sub = function(e4) {
        t2.add(e4);
        var r3 = e4.componentWillUnmount;
        e4.componentWillUnmount = function() {
          t2 && t2.delete(e4), r3 && r3.call(e4);
        };
      }), e3.children;
    }
    return r2.__c = "__cC" + f++, r2.__ = e2, r2.Provider = r2.__l = (r2.Consumer = function(e3, r3) {
      return e3.children(r3);
    }).contextType = r2, r2;
  })({ isPreviewMode: false, previewPageIndex: 0, onPopupSurveyDismissed() {
  }, isPopup: true, onPreviewSubmit() {
  }, onPreviewBack() {
  }, surveySubmissionId: "", properties: void 0, surveyLanguage: null }), lt = () => de(at), st = (e2) => {
    var t2 = e2.children, n2 = e2.style;
    return (function(e3, t3, n3) {
      var i2, o2, a2, l2, s2 = x({}, e3.props);
      for (a2 in e3.type && e3.type.defaultProps && (l2 = e3.type.defaultProps), t3) "key" == a2 ? i2 = t3[a2] : "ref" == a2 ? o2 = t3[a2] : s2[a2] = void 0 === t3[a2] && null != l2 ? l2[a2] : t3[a2];
      return arguments.length > 2 && (s2.children = arguments.length > 3 ? r.call(arguments, 2) : n3), S(e3.type, s2, i2 || e3.key, o2 || e3.ref, null);
    })(e2.component, e2.renderAsHtml ? { dangerouslySetInnerHTML: { __html: t2 }, style: n2 } : { children: t2, style: n2 });
  };
  function ut(e2, r2) {
    var t2, n2;
    if (null == (t2 = e2.conditions) || !t2.url) return true;
    var i2, o2, a2, l2 = (i2 = r2, a2 = null == or || null == (o2 = or.location) ? void 0 : o2.href, Ce(a2) ? void 0 : (function(e3, r3) {
      var t3, n3 = null == e3 || null == (t3 = e3.config) ? void 0 : t3.get_current_url;
      if (!Se(n3)) return r3;
      try {
        var i3 = n3(r3);
        return _e(i3) && i3 ? i3 : r3;
      } catch (e4) {
        return dr.error("Error in get_current_url, falling back to window.location.href", e4), r3;
      }
    })(i2, a2));
    if (!l2) return false;
    var s2 = [e2.conditions.url], u2 = (function(e3) {
      return null != e3 ? e3 : "icontains";
    })(null == (n2 = e2.conditions) ? void 0 : n2.urlMatchType);
    return qr[u2](s2, [l2]);
  }
  function ct(e2) {
    var r2, t2;
    return (function(e3, r3) {
      var t3, n2, i2;
      if (!e3 || 0 === e3.length) return true;
      if (!ur) return false;
      var o2, a2, l2, s2, u2, c2, d2 = (o2 = { userAgentDataPlatform: null == lr || null == (t3 = lr.userAgentData) ? void 0 : t3.platform, maxTouchPoints: null == lr ? void 0 : lr.maxTouchPoints, screenWidth: null == or || null == (n2 = or.screen) ? void 0 : n2.width, screenHeight: null == or || null == (i2 = or.screen) ? void 0 : i2.height, devicePixelRatio: null == or ? void 0 : or.devicePixelRatio }, (c2 = (function(e4) {
        return $e.test(e4) ? Ae : ze.test(e4) ? Ze : Oe.test(e4) ? De : new RegExp(Be, "i").test(e4) ? Be : new RegExp("(" + Fe + "|WPDesktop)", "i").test(e4) ? Fe : /iPad/.test(e4) ? Ee : /iPod/.test(e4) ? "iPod Touch" : /iPhone/.test(e4) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e4) ? He : Ye.test(e4) ? Ve : /(kobo)\s(ereader|touch)/i.test(e4) ? "Kobo" : new RegExp(Re, "i").test(e4) ? Re : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e4) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e4) ? "Kindle Fire" : /(Android|ZTE)/i.test(e4) ? new RegExp(Ie).test(e4) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e4) || /pixel[\daxl ]{1,6}/i.test(e4) && !/pixel c/i.test(e4) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e4) || /lmy47v/i.test(e4) && !/QTAQZ3/i.test(e4) ? Le : Pe : new RegExp("(pda|" + Ie + ")", "i").test(e4) ? Ue : new RegExp(Ne, "i").test(e4) && !new RegExp(Ne + " pc", "i").test(e4) ? Qe : "";
      })(ur)) === Ee || c2 === Pe || "Kobo" === c2 || "Kindle Fire" === c2 || c2 === Qe ? Ne : c2 === Ae || c2 === De || c2 === Ze || c2 === Be ? "Console" : c2 === He ? "Wearable" : c2 ? Ie : "Android" === (null == o2 ? void 0 : o2.userAgentDataPlatform) && (null !== (a2 = null == o2 ? void 0 : o2.maxTouchPoints) && void 0 !== a2 ? a2 : 0) > 0 ? 600 > Math.min(null !== (l2 = null == o2 ? void 0 : o2.screenWidth) && void 0 !== l2 ? l2 : 0, null !== (s2 = null == o2 ? void 0 : o2.screenHeight) && void 0 !== s2 ? s2 : 0) / (null !== (u2 = null == o2 ? void 0 : o2.devicePixelRatio) && void 0 !== u2 ? u2 : 1) ? Ie : Ne : "Desktop");
      return qr[null != r3 ? r3 : "icontains"](e3, [d2]);
    })(null == (r2 = e2.conditions) ? void 0 : r2.deviceTypes, null == (t2 = e2.conditions) ? void 0 : t2.deviceTypesMatchType);
  }
  var dt = (e2) => Mr("inProgressSurvey_", e2), vt = (e2, r2) => {
    try {
      localStorage.setItem(dt(e2), JSON.stringify(r2));
    } catch (e3) {
      Tr.error("Error setting in-progress survey state in localStorage", e3);
    }
  }, pt = (e2) => {
    try {
      var r2 = localStorage.getItem(dt(e2));
      if (r2) return JSON.parse(r2);
    } catch (e3) {
      Tr.error("Error getting in-progress survey state from localStorage", e3);
    }
    return null;
  }, ht = (e2) => {
    var r2 = pt(e2);
    return !Te(null == r2 ? void 0 : r2.surveySubmissionId);
  }, ft = (e2) => {
    try {
      localStorage.removeItem(dt(e2));
    } catch (e3) {
      Tr.error("Error clearing in-progress survey state from localStorage", e3);
    }
  };
  function yt(e2, r2) {
    void 0 === r2 && (r2 = false);
    var t2 = "PostHogSurvey-" + e2.id;
    return r2 ? "." + t2 : t2;
  }
  function gt(e2, r2, t2) {
    if (void 0 === r2 && (r2 = Ke.Right), e2 === Xe.ExternalSurvey) return {};
    switch (r2) {
      case Ke.TopLeft:
        return { top: "0", left: "0", transform: "translate(30px, 30px)" };
      case Ke.TopRight:
        return { top: "0", right: "0", transform: "translate(-30px, 30px)" };
      case Ke.TopCenter:
        return { top: "0", left: "50%", transform: "translate(-50%, 30px)" };
      case Ke.MiddleLeft:
        return { top: "50%", left: "0", transform: "translate(30px, -50%)" };
      case Ke.MiddleRight:
        return { top: "50%", right: "0", transform: "translate(-30px, -50%)" };
      case Ke.MiddleCenter:
        return { top: "50%", left: "50%", transform: "translate(-50%, -50%)" };
      case Ke.Left:
        return { left: "30px" };
      case Ke.Center:
        return { left: "50%", transform: "translateX(-50%)" };
      default:
        return { right: e2 === Xe.Widget && t2 === Ge.Tab ? "60px" : "30px" };
    }
  }
  var bt = 0;
  function mt(e2, r2, n2, i2, o2, a2) {
    r2 || (r2 = {});
    var l2, s2, u2 = r2;
    if ("ref" in u2) for (s2 in u2 = {}, r2) "ref" == s2 ? l2 = r2[s2] : u2[s2] = r2[s2];
    var c2 = { type: e2, props: u2, key: n2, ref: l2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --bt, __i: -1, __u: 0, __source: o2, __self: a2 };
    if ("function" == typeof e2 && (l2 = e2.defaultProps)) for (s2 in l2) void 0 === u2[s2] && (u2[s2] = l2[s2]);
    return t.vnode && t.vnode(c2), c2;
  }
  var xt = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 -960 960 960", width: "48", children: mt("path", { d: "M626-533q22.5 0 38.25-15.75T680-587q0-22.5-15.75-38.25T626-641q-22.5 0-38.25 15.75T572-587q0 22.5 15.75 38.25T626-533Zm-292 0q22.5 0 38.25-15.75T388-587q0-22.5-15.75-38.25T334-641q-22.5 0-38.25 15.75T280-587q0 22.5 15.75 38.25T334-533Zm146 272q66 0 121.5-35.5T682-393h-52q-23 40-63 61.5T480.5-310q-46.5 0-87-21T331-393h-53q26 61 81 96.5T480-261Zm0 181q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 340q142.375 0 241.188-98.812Q820-337.625 820-480t-98.812-241.188Q622.375-820 480-820t-241.188 98.812Q140-622.375 140-480t98.812 241.188Q337.625-140 480-140Z" }) }), wt = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 -960 960 960", width: "48", children: mt("path", { d: "M626-533q22.5 0 38.25-15.75T680-587q0-22.5-15.75-38.25T626-641q-22.5 0-38.25 15.75T572-587q0 22.5 15.75 38.25T626-533Zm-292 0q22.5 0 38.25-15.75T388-587q0-22.5-15.75-38.25T334-641q-22.5 0-38.25 15.75T280-587q0 22.5 15.75 38.25T334-533Zm20 194h253v-49H354v49ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 340q142.375 0 241.188-98.812Q820-337.625 820-480t-98.812-241.188Q622.375-820 480-820t-241.188 98.812Q140-622.375 140-480t98.812 241.188Q337.625-140 480-140Z" }) }), kt = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 -960 960 960", width: "48", children: mt("path", { d: "M626-533q22.5 0 38.25-15.75T680-587q0-22.5-15.75-38.25T626-641q-22.5 0-38.25 15.75T572-587q0 22.5 15.75 38.25T626-533Zm-292 0q22.5 0 38.25-15.75T388-587q0-22.5-15.75-38.25T334-641q-22.5 0-38.25 15.75T280-587q0 22.5 15.75 38.25T334-533Zm146.174 116Q413-417 358.5-379.5T278-280h53q22-42 62.173-65t87.5-23Q528-368 567.5-344.5T630-280h52q-25-63-79.826-100-54.826-37-122-37ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 340q142.375 0 241.188-98.812Q820-337.625 820-480t-98.812-241.188Q622.375-820 480-820t-241.188 98.812Q140-622.375 140-480t98.812 241.188Q337.625-140 480-140Z" }) }), St = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 -960 960 960", width: "48", children: mt("path", { d: "M480-417q-67 0-121.5 37.5T278-280h404q-25-63-80-100t-122-37Zm-183-72 50-45 45 45 31-36-45-45 45-45-31-36-45 45-50-45-31 36 45 45-45 45 31 36Zm272 0 44-45 51 45 31-36-45-45 45-45-31-36-51 45-44-45-31 36 44 45-44 45 31 36ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 340q142 0 241-99t99-241q0-142-99-241t-241-99q-142 0-241 99t-99 241q0 142 99 241t241 99Z" }) }), Ct = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 -960 960 960", width: "48", children: mt("path", { d: "M479.504-261Q537-261 585.5-287q48.5-26 78.5-72.4 6-11.6-.75-22.6-6.75-11-20.25-11H316.918Q303-393 296.5-382t-.5 22.6q30 46.4 78.5 72.4 48.5 26 105.004 26ZM347-578l27 27q7.636 8 17.818 8Q402-543 410-551q8-8 8-18t-8-18l-42-42q-8.8-9-20.9-9-12.1 0-21.1 9l-42 42q-8 7.636-8 17.818Q276-559 284-551q8 8 18 8t18-8l27-27Zm267 0 27 27q7.714 8 18 8t18-8q8-7.636 8-17.818Q685-579 677-587l-42-42q-8.8-9-20.9-9-12.1 0-21.1 9l-42 42q-8 7.714-8 18t8 18q7.636 8 17.818 8Q579-543 587-551l27-27ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 340q142.375 0 241.188-98.812Q820-337.625 820-480t-98.812-241.188Q622.375-820 480-820t-241.188 98.812Q140-622.375 140-480t98.812 241.188Q337.625-140 480-140Z" }) }), _t = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 0 24 24", width: "48", children: mt("path", { d: "M2 20h2c.55 0 1-.45 1-1v-9c0-.55-.45-1-1-1H2v11zm19.83-7.12c.11-.25.17-.52.17-.8V11c0-1.1-.9-2-2-2h-5.5l.92-4.65c.05-.22.02-.46-.08-.66-.23-.45-.52-.86-.88-1.22L14 2 7.59 8.41C7.21 8.79 7 9.3 7 9.83v7.84C7 18.95 8.05 20 9.34 20h8.11c.7 0 1.36-.37 1.72-.97l2.66-6.15z" }) }), qt = mt("svg", { className: "emoji-svg", xmlns: "http://www.w3.org/2000/svg", height: "48", viewBox: "0 0 24 24", width: "48", children: mt("path", { d: "M22 4h-2c-.55 0-1 .45-1 1v9c0 .55.45 1 1 1h2V4zM2.17 11.12c-.11.25-.17.52-.17.8V13c0 1.1.9 2 2 2h5.5l-.92 4.65c-.05.22-.02.46.08.66.23.45.52.86.88 1.22L10 22l6.41-6.41c.38-.38.59-.89.59-1.42V6.34C17 5.05 15.95 4 14.66 4H6.55c-.7 0-1.36.37-1.72.97l-2.66 6.15z" }) }), Tt = function(e2) {
    var r2 = (void 0 === e2 ? {} : e2).fill, t2 = void 0 === r2 ? "currentColor" : r2;
    return mt("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: t2, xmlns: "http://www.w3.org/2000/svg", "aria-labelledby": "close-survey-title-adam", children: [mt("title", { id: "close-survey-title", className: "adam-testing", children: "Close survey" }), mt("path", { "fill-rule": "evenodd", "clip-rule": "evenodd", d: "M0.164752 0.164752C0.384422 -0.0549175 0.740578 -0.0549175 0.960248 0.164752L6 5.20451L11.0398 0.164752C11.2594 -0.0549175 11.6156 -0.0549175 11.8352 0.164752C12.0549 0.384422 12.0549 0.740578 11.8352 0.960248L6.79549 6L11.8352 11.0398C12.0549 11.2594 12.0549 11.6156 11.8352 11.8352C11.6156 12.0549 11.2594 12.0549 11.0398 11.8352L6 6.79549L0.960248 11.8352C0.740578 12.0549 0.384422 12.0549 0.164752 11.8352C-0.0549175 11.6156 -0.0549175 11.2594 0.164752 11.0398L5.20451 6L0.164752 0.960248C-0.0549175 0.740578 -0.0549175 0.384422 0.164752 0.164752Z", fill: t2 })] });
  }, Mt = mt("svg", { width: "77", height: "14", viewBox: "0 0 77 14", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [mt("g", { "clip-path": "url(#clip0_2415_6911)", children: [mt("mask", { id: "mask0_2415_6911", style: { maskType: "luminance" }, maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "77", height: "14", children: mt("path", { d: "M0.5 0H76.5V14H0.5V0Z", fill: "white" }) }), mt("g", { mask: "url(#mask0_2415_6911)", children: [mt("path", { d: "M5.77226 8.02931C5.59388 8.37329 5.08474 8.37329 4.90634 8.02931L4.4797 7.20672C4.41155 7.07535 4.41155 6.9207 4.4797 6.78933L4.90634 5.96669C5.08474 5.62276 5.59388 5.62276 5.77226 5.96669L6.19893 6.78933C6.26709 6.9207 6.26709 7.07535 6.19893 7.20672L5.77226 8.02931ZM5.77226 12.6946C5.59388 13.0386 5.08474 13.0386 4.90634 12.6946L4.4797 11.872C4.41155 11.7406 4.41155 11.586 4.4797 11.4546L4.90634 10.632C5.08474 10.288 5.59388 10.288 5.77226 10.632L6.19893 11.4546C6.26709 11.586 6.26709 11.7406 6.19893 11.872L5.77226 12.6946Z", fill: "#1D4AFF" }), mt("path", { d: "M0.5 10.9238C0.5 10.508 1.02142 10.2998 1.32637 10.5938L3.54508 12.7327C3.85003 13.0267 3.63405 13.5294 3.20279 13.5294H0.984076C0.716728 13.5294 0.5 13.3205 0.5 13.0627V10.9238ZM0.5 8.67083C0.5 8.79459 0.551001 8.91331 0.641783 9.00081L5.19753 13.3927C5.28831 13.4802 5.41144 13.5294 5.53982 13.5294H8.0421C8.47337 13.5294 8.68936 13.0267 8.3844 12.7327L1.32637 5.92856C1.02142 5.63456 0.5 5.84278 0.5 6.25854V8.67083ZM0.5 4.00556C0.5 4.12932 0.551001 4.24802 0.641783 4.33554L10.0368 13.3927C10.1276 13.4802 10.2508 13.5294 10.3791 13.5294H12.8814C13.3127 13.5294 13.5287 13.0267 13.2237 12.7327L1.32637 1.26329C1.02142 0.969312 0.5 1.17752 0.5 1.59327V4.00556ZM5.33931 4.00556C5.33931 4.12932 5.39033 4.24802 5.4811 4.33554L14.1916 12.7327C14.4965 13.0267 15.0179 12.8185 15.0179 12.4028V9.99047C15.0179 9.86671 14.9669 9.74799 14.8762 9.66049L6.16568 1.26329C5.86071 0.969307 5.33931 1.17752 5.33931 1.59327V4.00556ZM11.005 1.26329C10.7 0.969307 10.1786 1.17752 10.1786 1.59327V4.00556C10.1786 4.12932 10.2296 4.24802 10.3204 4.33554L14.1916 8.06748C14.4965 8.36148 15.0179 8.15325 15.0179 7.7375V5.3252C15.0179 5.20144 14.9669 5.08272 14.8762 4.99522L11.005 1.26329Z", fill: "#F9BD2B" }), mt("path", { d: "M21.0852 10.981L16.5288 6.58843C16.2238 6.29443 15.7024 6.50266 15.7024 6.91841V13.0627C15.7024 13.3205 15.9191 13.5294 16.1865 13.5294H23.2446C23.5119 13.5294 23.7287 13.3205 23.7287 13.0627V12.5032C23.7287 12.2455 23.511 12.0396 23.2459 12.0063C22.4323 11.9042 21.6713 11.546 21.0852 10.981ZM18.0252 12.0365C17.5978 12.0365 17.251 11.7021 17.251 11.2901C17.251 10.878 17.5978 10.5436 18.0252 10.5436C18.4527 10.5436 18.7996 10.878 18.7996 11.2901C18.7996 11.7021 18.4527 12.0365 18.0252 12.0365Z", fill: "currentColor" }), mt("path", { d: "M0.5 13.0627C0.5 13.3205 0.716728 13.5294 0.984076 13.5294H3.20279C3.63405 13.5294 3.85003 13.0267 3.54508 12.7327L1.32637 10.5938C1.02142 10.2998 0.5 10.508 0.5 10.9238V13.0627ZM5.33931 5.13191L1.32637 1.26329C1.02142 0.969306 0.5 1.17752 0.5 1.59327V4.00556C0.5 4.12932 0.551001 4.24802 0.641783 4.33554L5.33931 8.86412V5.13191ZM1.32637 5.92855C1.02142 5.63455 0.5 5.84278 0.5 6.25853V8.67083C0.5 8.79459 0.551001 8.91331 0.641783 9.00081L5.33931 13.5294V9.79717L1.32637 5.92855Z", fill: "#1D4AFF" }), mt("path", { d: "M10.1787 5.3252C10.1787 5.20144 10.1277 5.08272 10.0369 4.99522L6.16572 1.26329C5.8608 0.969306 5.33936 1.17752 5.33936 1.59327V4.00556C5.33936 4.12932 5.39037 4.24802 5.48114 4.33554L10.1787 8.86412V5.3252ZM5.33936 13.5294H8.04214C8.47341 13.5294 8.6894 13.0267 8.38443 12.7327L5.33936 9.79717V13.5294ZM5.33936 5.13191V8.67083C5.33936 8.79459 5.39037 8.91331 5.48114 9.00081L10.1787 13.5294V9.99047C10.1787 9.86671 10.1277 9.74803 10.0369 9.66049L5.33936 5.13191Z", fill: "#F54E00" }), mt("path", { d: "M29.375 11.6667H31.3636V8.48772H33.0249C34.8499 8.48772 36.0204 7.4443 36.0204 5.83052C36.0204 4.21681 34.8499 3.17334 33.0249 3.17334H29.375V11.6667ZM31.3636 6.84972V4.81136H32.8236C33.5787 4.81136 34.0318 5.19958 34.0318 5.83052C34.0318 6.4615 33.5787 6.84972 32.8236 6.84972H31.3636ZM39.618 11.7637C41.5563 11.7637 42.9659 10.429 42.9659 8.60905C42.9659 6.78905 41.5563 5.45438 39.618 5.45438C37.6546 5.45438 36.2701 6.78905 36.2701 8.60905C36.2701 10.429 37.6546 11.7637 39.618 11.7637ZM38.1077 8.60905C38.1077 7.63838 38.7118 6.97105 39.618 6.97105C40.5116 6.97105 41.1157 7.63838 41.1157 8.60905C41.1157 9.57972 40.5116 10.2471 39.618 10.2471C38.7118 10.2471 38.1077 9.57972 38.1077 8.60905ZM46.1482 11.7637C47.6333 11.7637 48.6402 10.8658 48.6402 9.81025C48.6402 7.33505 45.2294 8.13585 45.2294 7.16518C45.2294 6.8983 45.5189 6.72843 45.9342 6.72843C46.3622 6.72843 46.8782 6.98318 47.0418 7.54132L48.527 6.94678C48.2375 6.06105 47.1677 5.45438 45.8713 5.45438C44.4743 5.45438 43.6058 6.25518 43.6058 7.21372C43.6058 9.53118 46.9663 8.88812 46.9663 9.84665C46.9663 10.1864 46.6391 10.417 46.1482 10.417C45.4434 10.417 44.9525 9.94376 44.8015 9.3735L43.3164 9.93158C43.6436 10.8537 44.6001 11.7637 46.1482 11.7637ZM53.4241 11.606L53.2982 10.0651C53.0843 10.1743 52.8074 10.2106 52.5808 10.2106C52.1278 10.2106 51.8257 9.89523 51.8257 9.34918V7.03172H53.3612V5.55145H51.8257V3.78001H49.9755V5.55145H48.9687V7.03172H49.9755V9.57972C49.9755 11.06 51.0202 11.7637 52.3921 11.7637C52.7696 11.7637 53.122 11.7031 53.4241 11.606ZM59.8749 3.17334V6.47358H56.376V3.17334H54.3874V11.6667H56.376V8.11158H59.8749V11.6667H61.8761V3.17334H59.8749ZM66.2899 11.7637C68.2281 11.7637 69.6378 10.429 69.6378 8.60905C69.6378 6.78905 68.2281 5.45438 66.2899 5.45438C64.3265 5.45438 62.942 6.78905 62.942 8.60905C62.942 10.429 64.3265 11.7637 66.2899 11.7637ZM64.7796 8.60905C64.7796 7.63838 65.3837 6.97105 66.2899 6.97105C67.1835 6.97105 67.7876 7.63838 67.7876 8.60905C67.7876 9.57972 67.1835 10.2471 66.2899 10.2471C65.3837 10.2471 64.7796 9.57972 64.7796 8.60905ZM73.2088 11.4725C73.901 11.4725 74.5177 11.242 74.845 10.8416V11.424C74.845 12.1034 74.2786 12.5767 73.4102 12.5767C72.7935 12.5767 72.2523 12.2854 72.1642 11.788L70.4776 12.0428C70.7042 13.1955 71.925 13.972 73.4102 13.972C75.361 13.972 76.6574 12.8679 76.6574 11.2298V5.55145H74.8324V6.07318C74.4926 5.69705 73.9136 5.45438 73.171 5.45438C71.409 5.45438 70.3014 6.61918 70.3014 8.46345C70.3014 10.3077 71.409 11.4725 73.2088 11.4725ZM72.1012 8.46345C72.1012 7.55345 72.655 6.97105 73.5109 6.97105C74.3793 6.97105 74.9331 7.55345 74.9331 8.46345C74.9331 9.37345 74.3793 9.95585 73.5109 9.95585C72.655 9.95585 72.1012 9.37345 72.1012 8.46345Z", fill: "currentColor" })] })] }), mt("defs", { children: mt("clipPath", { id: "clip0_2415_6911", children: mt("rect", { width: "76", height: "14", fill: "white", transform: "translate(0.5)" }) }) })] });
  function It(e2) {
    var r2 = e2.urlParams, t2 = r2 ? Object.entries(r2).map(((e3) => {
      var r3 = e3[1];
      return encodeURIComponent(e3[0]) + "=" + encodeURIComponent(r3);
    })).join("&") : "";
    return mt("a", { href: "https://posthog.com/surveys" + (t2 ? "?" + t2 : ""), target: "_blank", rel: "noopener", className: "footer-branding", children: ["Survey by ", Mt] });
  }
  function Lt(e2) {
    var r2 = e2.text, t2 = e2.submitDisabled, n2 = e2.appearance, i2 = e2.onSubmit, o2 = e2.link, a2 = e2.onPreviewSubmit, l2 = e2.skipSubmitButton, s2 = e2.canGoBack, u2 = e2.onBack, c2 = de(at).isPreviewMode, d2 = !!s2 && !!u2, v2 = !l2 && mt("button", { className: "form-submit", disabled: t2, "aria-label": "Submit survey", type: "button", onClick() {
      o2 && (null == or || or.open(o2)), c2 ? null == a2 || a2() : i2();
    }, children: r2 });
    return mt("div", { className: "bottom-section", children: [d2 ? mt("div", { className: "form-buttons form-buttons-with-back", children: [mt("button", { className: "form-back", type: "button", "aria-label": "Go to previous question", onClick: u2, children: n2.backButtonText || "Back" }), v2] }) : v2, !n2.whiteLabel && mt(It, { urlParams: { utm_source: "survey-footer" } })] });
  }
  function Nt(e2) {
    var r2 = e2.question, t2 = e2.forceDisableHtml;
    return mt("div", { class: r2.question || r2.description ? "question-header" : "question-header question-header--empty", children: [mt(r2.type === er.Open ? "label" : "h3", { className: "survey-question", htmlFor: e2.htmlFor, children: r2.question }), r2.description && st({ component: k("p", { className: "survey-question-description" }), children: r2.description, renderAsHtml: !t2 && "text" !== r2.descriptionContentType })] });
  }
  function Pt(e2) {
    return mt("button", { className: "form-cancel", onClick: e2.onClick, disabled: de(at).isPreviewMode, "aria-label": "Close survey", type: "button", children: Tt({ fill: "black" }) });
  }
  mt("svg", { width: "16", height: "12", viewBox: "0 0 16 12", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: mt("path", { d: "M5.30769 10.6923L4.77736 11.2226C4.91801 11.3633 5.10878 11.4423 5.30769 11.4423C5.5066 11.4423 5.69737 11.3633 5.83802 11.2226L5.30769 10.6923ZM15.5303 1.53033C15.8232 1.23744 15.8232 0.762563 15.5303 0.46967C15.2374 0.176777 14.7626 0.176777 14.4697 0.46967L15.5303 1.53033ZM1.53033 5.85429C1.23744 5.56139 0.762563 5.56139 0.46967 5.85429C0.176777 6.14718 0.176777 6.62205 0.46967 6.91495L1.53033 5.85429ZM5.83802 11.2226L15.5303 1.53033L14.4697 0.46967L4.77736 10.162L5.83802 11.2226ZM0.46967 6.91495L4.77736 11.2226L5.83802 10.162L1.53033 5.85429L0.46967 6.91495Z", fill: "currentColor" }) });
  var Et = or;
  function Ht(e2) {
    var r2 = e2.header, t2 = e2.description, n2 = e2.contentType, i2 = e2.forceDisableHtml, o2 = e2.appearance, a2 = e2.onClose, l2 = de(at).isPopup;
    return se((() => {
      var e3 = (e4) => {
        "Enter" !== e4.key && "Escape" !== e4.key || (e4.preventDefault(), a2());
      };
      return pr(Et, "keydown", e3), () => {
        Et.removeEventListener("keydown", e3);
      };
    }), [a2]), mt("div", { className: "thank-you-message", role: "status", tabIndex: 0, "aria-atomic": "true", children: [l2 && true !== o2.hideCancelButton && mt(Pt, { onClick: () => a2() }), mt("h3", { className: "thank-you-message-header", children: r2 }), t2 && st({ component: k("p", { className: "thank-you-message-body" }), children: t2, renderAsHtml: !i2 && "text" !== n2 }), l2 && mt(Lt, { text: o2.thankYouMessageCloseButtonText || "Close", submitDisabled: false, appearance: o2, onSubmit: () => a2() })] });
  }
  function Vt(e2) {
    var r2 = e2.header, t2 = e2.description, n2 = e2.contentType, i2 = e2.forceDisableHtml, o2 = e2.appearance, a2 = e2.onStart, l2 = de(at), s2 = l2.onPreviewSubmit, u2 = l2.onPopupSurveyDismissed;
    return mt("div", { className: "intro-screen", role: "status", tabIndex: 0, "aria-atomic": "true", children: [l2.isPopup && true !== o2.hideCancelButton && mt(Pt, { onClick: () => u2() }), r2 && mt("h3", { className: "intro-screen-header", children: r2 }), t2 && st({ component: k("p", { className: "intro-screen-body" }), children: t2, renderAsHtml: !i2 && "text" !== n2 }), mt(Lt, { text: o2.introScreenButtonText || "Get started", submitDisabled: false, appearance: o2, onSubmit: a2, onPreviewSubmit: () => s2(null) })] });
  }
  var At = (e2) => ke(e2) && e2.every(((e3) => _e(e3)));
  function Zt(e2) {
    var r2 = e2.question, t2 = e2.forceDisableHtml, n2 = e2.appearance, i2 = e2.onSubmit, o2 = e2.onPreviewSubmit, a2 = e2.displayQuestionIndex, l2 = e2.initialValue, s2 = e2.canGoBack, u2 = e2.onBack, c2 = lt().isPreviewMode, d2 = ue(null), v2 = le((() => _e(l2) ? l2 : "")), p2 = v2[0], h2 = v2[1], f2 = null == n2 ? void 0 : n2.disableAutofocus;
    se((() => {
      f2 || setTimeout((() => {
        var e3;
        c2 || null == (e3 = d2.current) || e3.focus();
      }), 100);
    }), [c2, f2]);
    var y2 = "surveyQuestion" + a2, g2 = ce((() => (function(e3, r3, t3) {
      var n3, i3, o3 = e3.trim();
      if (!t3 && "" === o3) return "This field is required";
      if ("" === o3) return false;
      if (r3 && r3.length > 0) for (var a3 of r3) switch (a3.type) {
        case me:
          if (void 0 !== a3.value && a3.value > o3.length) return null !== (n3 = a3.errorMessage) && void 0 !== n3 ? n3 : "Please enter at least " + a3.value + " characters";
          break;
        case xe:
          if (void 0 !== a3.value && o3.length > a3.value) return null !== (i3 = a3.errorMessage) && void 0 !== i3 ? i3 : "Please enter no more than " + a3.value + " characters";
      }
      return false;
    })(p2, r2.validation, r2.optional)), [p2, r2.validation, r2.optional]), b2 = We(r2.validation, me), m2 = We(r2.validation, xe), x2 = ce((() => (function(e3, r3) {
      var t3 = 1 === e3 ? void 0 : e3;
      return t3 && r3 ? "Enter " + t3 + "-" + r3 + " characters" : t3 ? "Enter at least " + t3 + " " + (1 === t3 ? "character" : "characters") : r3 ? "Maximum " + r3 + " " + (1 === r3 ? "character" : "characters") : void 0;
    })(b2, m2)), [b2, m2]), w2 = () => {
      g2 || i2(p2.trim());
    }, k2 = () => {
      g2 || o2(p2.trim());
    };
    return mt(C, { children: [mt("div", { className: "question-container", children: [mt(Nt, { question: r2, forceDisableHtml: t2, htmlFor: y2 }), mt("textarea", { ref: d2, id: y2, rows: 4, placeholder: null == n2 ? void 0 : n2.placeholder, minLength: b2, maxLength: m2, onInput(e3) {
      h2(e3.currentTarget.value), e3.stopPropagation();
    }, onKeyDown(e3) {
      e3.stopPropagation(), "Enter" !== e3.key || !e3.metaKey && !e3.ctrlKey || g2 || (e3.preventDefault(), c2 ? k2() : w2());
    }, value: p2 }), x2 && mt("div", { className: "validation-hint", children: x2 })] }), mt(Lt, { text: r2.buttonText || "Submit", submitDisabled: !!g2, appearance: n2, onSubmit: w2, onPreviewSubmit: k2, canGoBack: s2, onBack: u2 })] });
  }
  function Dt(e2) {
    var r2 = e2.question, t2 = e2.appearance, n2 = e2.onSubmit, i2 = e2.onPreviewSubmit, o2 = e2.canGoBack, a2 = e2.onBack;
    return mt(C, { children: [mt("div", { className: "question-container", children: mt(Nt, { question: r2, forceDisableHtml: e2.forceDisableHtml }) }), mt(Lt, { text: r2.buttonText || "Submit", submitDisabled: false, link: r2.link, appearance: t2, onSubmit: () => n2("link clicked"), onPreviewSubmit: () => i2("link clicked"), canGoBack: o2, onBack: a2 })] });
  }
  function Ft(e2) {
    var r2, t2 = e2.question, n2 = e2.forceDisableHtml, i2 = e2.displayQuestionIndex, o2 = e2.appearance, a2 = e2.onSubmit, l2 = e2.onPreviewSubmit, s2 = e2.initialValue, u2 = e2.canGoBack, c2 = e2.onBack, d2 = t2.scale, v2 = 10 === t2.scale ? 0 : 1, p2 = le((() => Me(s2) ? s2 : ke(s2) && s2.length > 0 && Me(parseInt(s2[0])) ? parseInt(s2[0]) : _e(s2) && Me(parseInt(s2)) ? parseInt(s2) : null)), h2 = p2[0], f2 = p2[1], y2 = "emoji" === t2.display && 2 === t2.scale, g2 = lt().isPreviewMode, b2 = (e3) => g2 ? l2(e3) : a2(e3);
    return mt(C, { children: [mt("div", { className: "question-container", children: [mt(Nt, { question: t2, forceDisableHtml: n2 }), mt("div", { className: "rating-section", children: [mt("div", { className: "rating-options", children: ["emoji" === t2.display && mt("div", { className: "rating-options-emoji" + (y2 ? " rating-options-emoji-2" : ""), children: null == (r2 = Ot[t2.scale]) ? void 0 : r2.map(((e3, r3) => mt("button", { "aria-label": "Rate " + (r3 + 1), className: "ratings-emoji question-" + i2 + "-rating-" + r3 + " " + (r3 + 1 === h2 ? "rating-active" : ""), value: r3 + 1, type: "button", onClick() {
      var e4 = r3 + 1;
      f2(e4), t2.skipSubmitButton && b2(e4);
    }, children: e3 }, r3))) }), "number" === t2.display && mt("div", { className: "rating-options-number", style: { gridTemplateColumns: "repeat(" + (d2 - v2 + 1) + ", minmax(0, 1fr))" }, children: zt(t2.scale).map(((e3, r3) => mt(Rt, { displayQuestionIndex: i2, active: h2 === e3, appearance: o2, num: e3, setActiveNumber(e4) {
      f2(e4), t2.skipSubmitButton && b2(e4);
    } }, r3))) })] }), !y2 && mt("div", { className: "rating-text", children: [mt("div", { children: t2.lowerBoundLabel }), mt("div", { children: t2.upperBoundLabel })] })] })] }), mt(Lt, { text: t2.buttonText || (null == o2 ? void 0 : o2.submitButtonText) || "Submit", submitDisabled: qe(h2) && !t2.optional, appearance: o2, onSubmit: () => a2(h2), onPreviewSubmit: () => l2(h2), skipSubmitButton: t2.skipSubmitButton, canGoBack: u2, onBack: c2 })] });
  }
  function Rt(e2) {
    var r2 = e2.num, t2 = e2.setActiveNumber;
    return mt("button", { "aria-label": "Rate " + r2, className: "ratings-number question-" + e2.displayQuestionIndex + "-rating-" + r2 + " " + (e2.active ? "rating-active" : ""), type: "button", onClick() {
      t2(r2);
    }, children: r2 });
  }
  function Bt(r2) {
    var t2 = r2.question, n2 = r2.forceDisableHtml, i2 = r2.displayQuestionIndex, o2 = r2.appearance, a2 = r2.onSubmit, l2 = r2.onPreviewSubmit, s2 = r2.initialValue, u2 = r2.canGoBack, c2 = r2.onBack, d2 = ue(null), v2 = ce((() => ((e2) => {
      if (!e2.shuffleOptions) return e2.choices;
      var r3 = e2.choices, t3 = "";
      e2.hasOpenChoice && (t3 = r3.pop());
      var n3 = tt(r3, rt(r3));
      return e2.hasOpenChoice && (e2.choices.push(t3), n3.push(t3)), n3;
    })(t2)), [t2]), p2 = le((() => ((e2, r3) => _e(e2) || At(e2) ? e2 : r3 === er.SingleChoice ? null : [])(s2, t2.type))), h2 = p2[0], f2 = p2[1], y2 = le((() => ((e2, r3) => {
      if (_e(e2) && !r3.includes(e2)) return { isSelected: true, inputValue: e2 };
      if (At(e2)) {
        var t3 = e2.find(((e3) => !r3.includes(e3)));
        if (t3) return { isSelected: true, inputValue: t3 };
      }
      return { isSelected: false, inputValue: "" };
    })(s2, v2))), g2 = y2[0], b2 = y2[1], m2 = lt().isPreviewMode, x2 = t2.type === er.SingleChoice, w2 = t2.type === er.MultipleChoice, k2 = t2.skipSubmitButton && x2 && !t2.hasOpenChoice, S2 = (r3, t3) => {
      if (t3) {
        var n3 = !g2.isSelected;
        return b2(((r4) => e({}, r4, { isSelected: n3, inputValue: n3 ? r4.inputValue : "" }))), x2 && f2(""), void (n3 && setTimeout((() => {
          var e2;
          return null == (e2 = d2.current) ? void 0 : e2.focus();
        }), 75));
      }
      if (x2) return f2(r3), b2(((r4) => e({}, r4, { isSelected: false, inputValue: "" }))), void (k2 && (a2(r3), m2 && l2(r3)));
      w2 && ke(h2) && (h2.includes(r3) ? f2(h2.filter(((e2) => e2 !== r3))) : f2([...h2, r3]));
    }, _2 = (r3) => {
      r3.stopPropagation();
      var t3 = r3.currentTarget.value;
      b2(((r4) => e({}, r4, { inputValue: t3 }))), x2 && f2(t3);
    }, q2 = (r3) => {
      r3.stopPropagation(), "Enter" !== r3.key || T2() || (r3.preventDefault(), M2()), "Escape" === r3.key && (r3.preventDefault(), b2(((r4) => e({}, r4, { isSelected: false, inputValue: "" }))), x2 && f2(null));
    }, T2 = () => !(t2.optional || !qe(h2) && (!ke(h2) || g2.isSelected || 0 !== h2.length) && (!g2.isSelected || "" !== g2.inputValue.trim())), M2 = () => {
      g2.isSelected && w2 ? ke(h2) && (m2 ? l2([...h2, g2.inputValue]) : a2([...h2, g2.inputValue])) : m2 ? l2(h2) : a2(h2);
    };
    return mt(C, { children: [mt("div", { className: "question-container", children: [mt(Nt, { question: t2, forceDisableHtml: n2 }), mt("fieldset", { className: "multiple-choice-options limit-height", children: [mt("legend", { className: "sr-only", children: w2 ? " Select all that apply" : " Select one" }), v2.map(((e2, r3) => {
      var n3 = !!t2.hasOpenChoice && r3 === t2.choices.length - 1, o3 = "surveyQuestion" + i2 + "Choice" + r3, a3 = o3 + "Open", l3 = n3 ? g2.isSelected : x2 ? h2 === e2 : ke(h2) && h2.includes(e2);
      return mt("label", { className: n3 ? "choice-option-open" : "", children: [mt("div", { className: "response-choice", children: [mt("input", { type: x2 ? "radio" : "checkbox", name: o3, checked: l3, onChange: () => S2(e2, n3), id: o3, "aria-controls": a3 }), mt("span", { children: n3 ? e2 + ":" : e2 })] }), n3 && mt("input", { type: "text", ref: d2, id: a3, name: "question" + i2 + "Open", value: g2.inputValue, onKeyDown: q2, onInput: _2, onClick(r4) {
        g2.isSelected || S2(e2, true), r4.stopPropagation();
      }, "aria-label": e2 + " - please specify" })] }, r3);
    }))] })] }), mt(Lt, { text: t2.buttonText || "Submit", submitDisabled: T2(), appearance: o2, onSubmit: M2, onPreviewSubmit: M2, skipSubmitButton: k2, canGoBack: u2, onBack: c2 })] });
  }
  var jt = [1, 2, 3, 4, 5], Ut = [1, 2, 3, 4, 5, 6, 7], Qt = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], Ot = { 2: [_t, qt], 3: [kt, wt, xt], 5: [St, kt, wt, xt, Ct] };
  function zt(e2) {
    switch (e2) {
      case 5:
      default:
        return jt;
      case 7:
        return Ut;
      case 10:
        return Qt;
    }
  }
  var $t = vr("[Surveys]");
  function Yt(e2, r2, t2) {
    var n2, i2 = e2.questions[r2], o2 = r2 + 1;
    if (null == (n2 = i2.branching) || !n2.type) return r2 === e2.questions.length - 1 ? rr.End : o2;
    if (i2.branching.type === rr.End) return rr.End;
    if (i2.branching.type === rr.SpecificQuestion) {
      if (Number.isInteger(i2.branching.index)) return i2.branching.index;
    } else if (i2.branching.type === rr.ResponseBased) {
      if (i2.type === er.SingleChoice) {
        var a2, l2 = i2.choices.indexOf("" + t2);
        if (-1 === l2 && i2.hasOpenChoice && (l2 = i2.choices.length - 1), null != (a2 = i2.branching) && null != (a2 = a2.responseValues) && a2.hasOwnProperty(l2)) {
          var s2 = i2.branching.responseValues[l2];
          return Number.isInteger(s2) ? s2 : s2 === rr.End ? rr.End : o2;
        }
      } else if (i2.type === er.Rating) {
        var u2;
        if ("number" != typeof t2 || !Number.isInteger(t2)) throw new Error("The response type must be an integer");
        var c2 = (function(e3, r3) {
          if (2 === r3) {
            if (1 > e3 || e3 > 2) throw new Error("The response must be in range 1-2");
            return 1 === e3 ? "positive" : "negative";
          }
          if (3 === r3) {
            if (1 > e3 || e3 > 3) throw new Error("The response must be in range 1-3");
            return 1 === e3 ? "negative" : 2 === e3 ? "neutral" : "positive";
          }
          if (5 === r3) {
            if (1 > e3 || e3 > 5) throw new Error("The response must be in range 1-5");
            return e3 > 2 ? 3 === e3 ? "neutral" : "positive" : "negative";
          }
          if (7 === r3) {
            if (1 > e3 || e3 > 7) throw new Error("The response must be in range 1-7");
            return e3 > 3 ? 4 === e3 ? "neutral" : "positive" : "negative";
          }
          if (10 === r3) {
            if (0 > e3 || e3 > 10) throw new Error("The response must be in range 0-10");
            return e3 > 6 ? e3 > 8 ? "promoters" : "passives" : "detractors";
          }
          throw new Error("The scale must be one of: 2, 3, 5, 7, 10");
        })(t2, i2.scale);
        if (null != (u2 = i2.branching) && null != (u2 = u2.responseValues) && u2.hasOwnProperty(c2)) {
          var d2 = i2.branching.responseValues[c2];
          return Number.isInteger(d2) ? d2 : d2 === rr.End ? rr.End : o2;
        }
      }
      return o2;
    }
    return $t.warn("Falling back to next question index due to unexpected branching type"), o2;
  }
  var Wt = vr("[SurveyTranslations]");
  function Gt(e2, r2) {
    var t2 = (function(e3) {
      return (function(e4, r3) {
        var t3 = e4.storedPersonProperties, n3 = e4.locale, i2 = br(e4.overrideLanguage);
        if (i2) return null == r3 || r3.info("Using override display language: " + i2), i2;
        var o2 = (function(e5) {
          return e5 && "object" == typeof e5 && "language" in e5 ? br(e5.language) : null;
        })(t3);
        if (o2) return null == r3 || r3.info("Using person property language: " + o2), o2;
        var a2 = br(n3);
        return a2 ? (null == r3 || r3.info("Using detected locale: " + a2), a2) : (null == r3 || r3.info("No user language detected"), null);
      })({ overrideLanguage: e3.config.override_display_language, storedPersonProperties: Se(e3.get_property) ? e3.get_property("$stored_person_properties") : void 0, locale: navigator.language || navigator.userLanguage }, Wt);
    })(r2);
    if (!t2) return Wt.info("No user language detected"), { survey: e2, language: null };
    var n2 = kr(e2, t2, Wt);
    return { survey: n2.survey, language: n2.matchedKey };
  }
  var Kt = -1, Jt = or, Xt = sr, en = "ph:show_survey_widget", rn = "PHWidgetSurveyClickListener";
  function tn(e2, r2) {
    try {
      var t2 = e2.getBoundingClientRect(), n2 = Jt.innerHeight, i2 = Jt.innerWidth, o2 = t2.left + t2.width / 2 - r2 / 2;
      o2 + r2 > i2 - 20 && (o2 = i2 - r2 - 20), 20 > o2 && (o2 = 20);
      var a2 = n2 - t2.bottom, l2 = 250 > a2 && t2.top > a2;
      return { position: "fixed", top: l2 ? "auto" : t2.bottom + 12 + "px", left: o2 + "px", right: "auto", bottom: l2 ? n2 - t2.top + 12 + "px" : "auto", zIndex: zr.zIndex };
    } catch (e3) {
      return Tr.warn("Failed to calculate trigger position:", e3), null;
    }
  }
  class nn {
    constructor(r2) {
      var t2 = this;
      this.ui = /* @__PURE__ */ new Map(), this.li = /* @__PURE__ */ new Map(), this.hi = /* @__PURE__ */ new Map(), this.ci = /* @__PURE__ */ new Set(), this.di = null, this.vi = false, this.fi = null, this.pi = null, this.gi = null, this.handlePageUnload = () => {
        var e2 = this._posthog.get_property(Pr);
        if (e2) for (var r3 of e2) ht(r3) && et(r3, this._posthog);
      }, this.handlePopoverSurvey = function(r3, n2, i2) {
        var o2, a2, l2, s2, u2, c2 = (void 0 === i2 ? {} : i2).resumeDelayFromActivation, d2 = void 0 !== c2 && c2, v2 = t2.mi(r3), p2 = v2.survey, h2 = v2.language;
        t2.di = h2, t2.gi = null, t2.yi = n2;
        var f2 = t2.bi(p2, n2);
        t2.wi(f2.id);
        var y2 = null != n2 ? n2 : {}, g2 = y2.properties, b2 = y2.initialResponses, m2 = !(!b2 || 0 >= Object.keys(b2).length) && t2.ki(f2, b2, g2, h2);
        if (!m2 || null != (o2 = f2.appearance) && o2.displayThankYouMessage) {
          t2.Si(f2);
          var x2 = {};
          if ((null == (a2 = f2.appearance) ? void 0 : a2.position) === Ke.NextToTrigger && null != (l2 = f2.appearance) && l2.widgetSelector) {
            var w2, k2 = Xt.querySelector(f2.appearance.widgetSelector);
            k2 && (x2 = tn(k2, parseInt((null == (w2 = f2.appearance) ? void 0 : w2.maxWidth) || zr.maxWidth)) || {});
          }
          var S2 = (null == (s2 = f2.appearance) ? void 0 : s2.surveyPopupDelaySeconds) || 0, C2 = Gr(f2, t2._posthog).shadow;
          t2.hi.set(C2, C2.host);
          var _2 = { posthog: t2._posthog, survey: f2, removeSurveyFromFocus: t2.xi, properties: g2, style: x2, isSurveyCompleted: m2, skipShownEvent: null == n2 ? void 0 : n2.skipShownEvent, surveyLanguage: h2 };
          if (t2.gi = _2, 0 >= S2) return t2.vi = true, O(mt(un, e({}, _2)), C2);
          var q2 = () => {
            if (!t2.Ci(f2)) return Tr.info("Survey " + f2.id + " no longer eligible when its display delay elapsed; not displaying"), t2.xi(f2);
            (() => {
              t2.vi = true;
              var i3 = t2.mi(r3), o3 = i3.survey, a3 = i3.language;
              t2.di = a3;
              var l3 = t2.bi(o3, n2), s3 = e({}, _2, { survey: l3, surveyLanguage: a3 });
              t2.gi = s3, O(mt(un, e({}, s3, { survey: e({}, l3, { appearance: e({}, l3.appearance, { surveyPopupDelaySeconds: 0 }) }) })), C2);
            })();
          }, T2 = d2 ? null == (u2 = t2._posthog.surveys) || null == (u2 = u2._surveyEventReceiver) || null == u2.getActivationTimestamp ? void 0 : u2.getActivationTimestamp(f2.id) : void 0, M2 = Me(T2) ? Math.max(0, Date.now() - T2) : 0, I2 = Math.max(0, 1e3 * S2 - M2);
          if (0 >= I2) return q2();
          var L2 = Jt.setTimeout((() => {
            t2.ui.delete(f2.id), q2();
          }), I2);
          t2.ui.set(f2.id, L2);
        }
      }, this.Mi = (e2) => {
        var r3 = this.mi(e2), t3 = r3.survey, n2 = r3.language, i2 = Gr(t3, this._posthog), o2 = i2.shadow, a2 = i2.isNewlyCreated;
        this.hi.set(o2, o2.host), a2 && O(mt(dn, { posthog: this._posthog, survey: t3, surveyLanguage: n2 }, e2.id), o2);
      }, this.Ti = (e2) => {
        var r3 = this.li.get(e2);
        r3 && (r3.element.removeEventListener("click", r3.listener), r3.element.removeAttribute(rn), this.li.delete(e2), Tr.info("Removed click listener for survey " + e2));
      }, this.Ii = (e2) => {
        this.Ri(e2) || (this.Ai(e2), this.Ti(e2.id));
      }, this.Ri = (e2) => {
        try {
          var r3, t3 = Xt.querySelector(yt(e2, true));
          return !(null == t3 || null == (r3 = t3.shadowRoot) || !r3.querySelector(".ph-survey"));
        } catch (e3) {
          return false;
        }
      }, this.Ei = (e2, r3) => {
        var t3 = Xt.querySelector(r3), n2 = this.li.get(e2.id);
        if (t3) {
          if (this.Mi(e2), n2) {
            if (t3 === n2.element) return;
            Tr.info("Selector element changed for survey " + e2.id + ". Re-attaching listener."), this.Ti(e2.id);
          }
          if (!t3.hasAttribute(rn)) {
            var i2 = (r4) => {
              var t4, n3;
              r4.stopPropagation();
              var i3 = (null == (t4 = e2.appearance) ? void 0 : t4.position) === Ke.NextToTrigger ? tn(r4.currentTarget, parseInt((null == (n3 = e2.appearance) ? void 0 : n3.maxWidth) || zr.maxWidth)) : {};
              Jt.dispatchEvent(new CustomEvent(en, { detail: { surveyId: e2.id, position: i3 } }));
            };
            pr(t3, "click", i2), t3.setAttribute(rn, "true"), this.li.set(e2.id, { element: t3, listener: i2, survey: e2 }), Tr.info("Attached click listener for feedback button survey " + e2.id);
          }
        } else n2 && this.Ii(e2);
      }, this.renderPopover = (e2) => {
        var r3 = this.mi(e2), t3 = r3.survey, n2 = r3.language, i2 = Gr(t3, this._posthog).shadow;
        this.hi.set(i2, i2.host), O(mt(un, { posthog: this._posthog, survey: t3, removeSurveyFromFocus: this.xi, surveyLanguage: n2 }), i2);
      }, this.renderSurvey = (e2, r3, t3) => {
        var n2, i2 = this.mi(e2), o2 = i2.survey, a2 = i2.language, l2 = false;
        null != (n2 = this._posthog.config) && null != (n2 = n2.surveys) && n2.prefillFromUrl && (l2 = this.Li(o2, a2, t3)), O(mt(un, { posthog: this._posthog, survey: o2, removeSurveyFromFocus: this.xi, isPopup: false, properties: t3, isSurveyCompleted: l2, surveyLanguage: a2 }), r3);
      }, this.getActiveMatchingSurveys = function(e2, r3) {
        var n2;
        void 0 === r3 && (r3 = false), null == (n2 = t2._posthog) || null == (n2 = n2.surveys) || n2.getSurveys(((r4) => {
          var n3 = r4.filter(((e3) => t2.Ci(e3)));
          e2(n3);
        }), r3);
      }, this.callSurveysAndEvaluateDisplayLogic = function(e2) {
        void 0 === e2 && (e2 = false), t2.getActiveMatchingSurveys(((e3) => {
          var r3 = e3.filter(((e4) => e4.type === Xe.Popover || e4.type === Xe.Widget)), n2 = new Set(r3.map(((e4) => e4.id)));
          for (var i2 of Array.from(t2.ui.keys())) n2.has(i2) || t2.cancelSurvey(i2);
          var o2 = t2.Oi(r3), a2 = /* @__PURE__ */ new Set();
          o2.forEach(((e4) => {
            if (e4.type === Xe.Widget) {
              var r4, n3, i3, o3;
              if ((null == (r4 = e4.appearance) ? void 0 : r4.widgetType) === Ge.Tab) return void t2.Mi(e4);
              (null == (n3 = e4.appearance) ? void 0 : n3.widgetType) === Ge.Selector && null != (i3 = e4.appearance) && i3.widgetSelector && (a2.add(e4.id), t2.Ei(e4, null == (o3 = e4.appearance) ? void 0 : o3.widgetSelector));
            }
            qe(t2.Di) && e4.type === Xe.Popover && t2.handlePopoverSurvey(e4, void 0, { resumeDelayFromActivation: true });
          })), t2.li.forEach(((e4) => {
            var r4 = e4.survey;
            a2.has(r4.id) || t2.Ii(r4);
          }));
        }), e2);
      }, this.Si = (e2) => {
        qe(this.Di) || Tr.error("Survey " + this.Di + " already in focus. Cannot add survey " + e2.id + "."), this.Di = e2.id;
      }, this.xi = (e2) => {
        this.Di !== e2.id && Tr.error("Survey " + e2.id + " is not in focus. Cannot remove survey " + e2.id + "."), this.wi(e2.id), this.Di = null, this.di = null, this.vi = false, this.gi = null, this.yi = void 0, this.Ai(e2);
      }, this._posthog = r2, this.Di = null, this.fi = () => this.Pi(), pr(Jt, "languagechange", this.fi), this.pi = r2.onFeatureFlags((() => this.Pi()));
    }
    Pi() {
      if (!qe(this.Di)) {
        var r2 = this._posthog.get_property(Pr), t2 = null == r2 ? void 0 : r2.find(((e2) => e2.id === this.Di));
        if (t2) {
          var n2 = this.mi(t2), i2 = n2.survey, o2 = n2.language;
          if (o2 !== this.di && (this.di = o2, this.vi)) {
            var a2 = this.bi(i2, this.yi), l2 = Gr(a2, this._posthog).shadow;
            O(mt(un, e({}, this.gi, { posthog: this._posthog, survey: a2, removeSurveyFromFocus: this.xi, surveyLanguage: o2 })), l2);
          }
        }
      }
    }
    get Ni() {
      var e2, r2, t2;
      return null !== (e2 = null == (r2 = (t2 = this._posthog).getExtension) ? void 0 : r2.call(t2, "featureFlags")) && void 0 !== e2 ? e2 : this._posthog.featureFlags;
    }
    bi(r2, t2) {
      return null != t2 && t2.position || null != t2 && t2.selector ? e({}, r2, { appearance: e({}, r2.appearance, t2.position && { position: t2.position }, t2.selector && { widgetSelector: t2.selector }) }) : r2;
    }
    wi(e2) {
      var r2 = this.ui.get(e2);
      r2 && (clearTimeout(r2), this.ui.delete(e2));
    }
    cancelSurvey(e2) {
      this.ui.has(e2) && (Tr.info("Cancelled pending survey " + e2), this.wi(e2), this.Di === e2 && (this.Di = null, this.di = null, this.vi = false, this.gi = null, this.yi = void 0));
    }
    setAutomaticDisplayDispose(e2) {
      this.Fi = e2;
    }
    dispose() {
      var e2;
      null == (e2 = this.Fi) || e2.call(this), this.Fi = void 0, this.fi && (Jt.removeEventListener("languagechange", this.fi), this.fi = null), this.pi && (this.pi(), this.pi = null), this.ui.forEach(((e3, r2) => this.wi(r2))), this.li.forEach(((e3, r2) => this.Ti(r2))), this.hi.forEach(((e3, r2) => {
        O(null, r2), null == e3 || e3.remove();
      })), this.hi.clear(), this.Di = null;
    }
    Oi(e2) {
      return e2.sort(((e3, r2) => {
        var t2, n2, i2 = ht(e3), o2 = ht(r2);
        if (i2 && !o2) return -1;
        if (!i2 && o2) return 1;
        var a2 = e3.schedule === tr, l2 = r2.schedule === tr;
        return a2 && !l2 ? 1 : !a2 && l2 ? -1 : ((null == (t2 = e3.appearance) ? void 0 : t2.surveyPopupDelaySeconds) || 0) - ((null == (n2 = r2.appearance) ? void 0 : n2.surveyPopupDelaySeconds) || 0);
      }));
    }
    mi(e2) {
      return Gt(e2, this._posthog);
    }
    Li(e2, r2, t2) {
      if (this.ci.has(e2.id)) return false;
      var n2 = (function(e3) {
        var r3 = {}, t3 = false, n3 = e3.replace(/^\?/, "");
        if (!n3) return { params: r3, autoSubmit: t3 };
        var i3 = n3.split("&");
        for (var o3 of i3) {
          var a2 = o3.split("="), l2 = a2[0], s2 = a2[1];
          if (l2 && !Ce(s2)) {
            var u2 = decodeURIComponent(l2), c2 = decodeURIComponent(s2);
            if ("auto_submit" !== u2 || "true" !== c2) {
              var d2 = u2.match(/^q(\d+)$/);
              if (d2) {
                var v2 = parseInt(d2[1], 10);
                r3[v2] || (r3[v2] = []), r3[v2].push(c2);
              }
            } else t3 = true;
          }
        }
        return { params: r3, autoSubmit: t3 };
      })(Jt.location.search), i2 = n2.params;
      if (0 === Object.keys(i2).length) return false;
      Tr.info("[Survey Prefill] Detected URL prefill parameters");
      var o2 = this.qi(e2, i2, r2);
      return !!o2 && (this.ji(e2, o2, t2, r2), this.ci.add(e2.id), o2.isSurveyCompleted);
    }
    ji(e2, r2, t2, n2) {
      var i2 = r2.responses, o2 = r2.submissionId, a2 = r2.isSurveyCompleted, l2 = r2.skippedResponses;
      (Object.keys(l2).length > 0 && e2.enable_partial_responses || a2) && Kr({ responses: a2 ? i2 : l2, survey: e2, surveySubmissionId: o2, posthog: this._posthog, isSurveyCompleted: a2, properties: t2, surveyLanguage: n2 });
    }
    ki(e2, r2, t2, n2) {
      var i2 = {};
      for (var o2 of Object.entries(r2)) {
        var a2 = o2[1];
        i2[parseInt(o2[0])] = ke(a2) ? a2.map(String) : [String(a2)];
      }
      Tr.info("[Survey] Processing initial responses");
      var l2 = this.qi(e2, i2, n2);
      return !!l2 && (this.ji(e2, l2, t2, n2), l2.isSurveyCompleted);
    }
    qi(e2, r2, t2) {
      try {
        var n2 = (function(e3, r3) {
          var t3 = {};
          return e3.questions.forEach(((e4, n3) => {
            if (r3[n3] && e4.id) {
              var i3 = r3[n3], o3 = hr(e4.id);
              try {
                switch (e4.type) {
                  case er.SingleChoice:
                    if (!e4.choices || 0 === e4.choices.length) return void dr.warn("[Survey Prefill] Question " + n3 + " has no choices");
                    var a3 = parseInt(i3[0], 10);
                    if (isNaN(a3) || 0 > a3 || a3 >= e4.choices.length) return void dr.warn("[Survey Prefill] Invalid choice index for q" + n3 + ": " + i3[0]);
                    t3[o3] = e4.choices[a3];
                    break;
                  case er.MultipleChoice:
                    if (!e4.choices || 0 === e4.choices.length) return void dr.warn("[Survey Prefill] Question " + n3 + " has no choices");
                    var l3 = i3.map(((e5) => parseInt(e5, 10))).filter(((r4) => !isNaN(r4) && r4 >= 0 && e4.choices.length > r4));
                    if (0 === l3.length) return void dr.warn("[Survey Prefill] No valid choices for q" + n3);
                    var s3 = [...new Set(l3.map(((r4) => e4.choices[r4])))];
                    l3.length > s3.length && dr.warn("[Survey Prefill] Removed duplicate choices for q" + n3), t3[o3] = s3;
                    break;
                  case er.Rating:
                    var u3 = parseInt(i3[0], 10), c3 = e4.scale || 10;
                    if (isNaN(u3) || 0 > u3 || u3 > c3) return void dr.warn("[Survey Prefill] Invalid rating for q" + n3 + ": " + i3[0] + " (scale: 0-" + c3 + ")");
                    t3[o3] = u3;
                    break;
                  default:
                    dr.info("[Survey Prefill] Question type " + e4.type + " does not support prefill");
                }
              } catch (e5) {
                dr.error("[Survey Prefill] Error converting q" + n3 + ":", e5);
              }
            }
          })), t3;
        })(e2, r2);
        if (0 === Object.keys(n2).length) return Tr.warn("[Survey Prefill] No valid responses after conversion"), null;
        var i2 = Dr(), o2 = Object.keys(r2).map(((e3) => parseInt(e3, 10))), a2 = (function(e3, r3, t3) {
          for (var n3 = 0, i3 = {}, o3 = [], a3 = e3.questions.length + 1, l3 = 0; e3.questions.length > n3 && a3 > l3 && (l3++, r3.includes(n3)); ) {
            var s3 = e3.questions[n3];
            if (!s3 || !("skipSubmitButton" in s3) || !s3.skipSubmitButton) break;
            if (s3.id) {
              var u3 = hr(s3.id);
              Ce(t3[u3]) || (i3[u3] = t3[u3]);
            }
            o3.push(n3);
            var c3 = Yt(e3, n3, s3.id ? t3[hr(s3.id)] : null);
            if (c3 === rr.End) return { startQuestionIndex: e3.questions.length, skippedResponses: i3, skippedIndices: o3 };
            n3 = c3;
          }
          return { startQuestionIndex: n3, skippedResponses: i3, skippedIndices: o3 };
        })(e2, o2, n2), l2 = a2.startQuestionIndex, s2 = a2.skippedResponses, u2 = a2.skippedIndices, c2 = l2 >= e2.questions.length;
        return vt(e2, { surveySubmissionId: i2, responses: n2, lastQuestionIndex: l2, questionOrder: nt(e2.questions), visitedIndices: u2, surveyLanguage: t2 }), Tr.info("[Survey Prefill] Stored prefilled responses in localStorage"), { responses: n2, submissionId: i2, startQuestionIndex: l2, isSurveyCompleted: c2, skippedResponses: s2 };
      } catch (e3) {
        return Tr.error("[Survey Prefill] Error handling prefill:", e3), null;
      }
    }
    Bi(e2, r2) {
      if (void 0 === r2 && (r2 = void 0), !e2) return true;
      var t2 = this.Ni, n2 = !(null == t2 || !t2.isFeatureEnabled(e2, { send_event: !e2.startsWith("survey-targeting-") })), i2 = true;
      return r2 && (i2 = (null == t2 ? void 0 : t2.getFeatureFlag(e2, { send_event: false })) === r2 || "any" === r2), n2 && i2;
    }
    Hi(e2) {
      return !e2.conditions || ut(e2, this._posthog) && ct(e2) && (function(e3) {
        var r2;
        return null == (r2 = e3.conditions) || !r2.selector || !(null == Qr || !Qr.querySelector(e3.conditions.selector));
      })(e2);
    }
    $i(e2) {
      var r2;
      return ot(e2) ? { satisfied: true } : !e2.internal_targeting_flag_key || !(function(e3) {
        var r3;
        return "recurring" === e3.schedule || (null !== (r3 = e3.current_iteration) && void 0 !== r3 ? r3 : 0) > 0;
      })(e2) || null != (r2 = this.Ni) && r2.hasLoadedFlags ? { satisfied: this.Bi(e2.internal_targeting_flag_key) } : { satisfied: false, reason: "Feature flags have not loaded yet; deferring internal targeting flag check" };
    }
    checkSurveyEligibility(e2) {
      var r2, t2, n2 = { eligible: true, reason: void 0 };
      if (!(function(e3) {
        return !(!e3.start_date || e3.end_date);
      })(e2)) return n2.eligible = false, n2.reason = "Survey is not running. It was completed on " + e2.end_date, n2;
      if (!Nr.includes(e2.type)) return n2.eligible = false, n2.reason = "Surveys of type " + e2.type + " are never eligible to be shown in the app", n2;
      var i2 = null == (r2 = e2.conditions) ? void 0 : r2.linkedFlagVariant;
      if (!this.Bi(e2.linked_flag_key, i2)) return n2.eligible = false, n2.reason = i2 ? "Survey linked feature flag is not enabled for variant " + i2 : "Survey linked feature flag is not enabled", n2;
      if (!this.Bi(e2.targeting_flag_key)) return n2.eligible = false, n2.reason = "Survey targeting feature flag is not enabled", n2;
      var o2, a2 = this.$i(e2);
      return a2.satisfied ? (function(e3, r3) {
        if (!e3 || !r3) return true;
        var t3 = "string" == typeof r3 ? new Date(r3) : r3, n3 = /* @__PURE__ */ new Date(), i3 = Math.abs(n3.getTime() - t3.getTime());
        return Math.ceil(i3 / 864e5) > e3;
      })(null == (t2 = e2.conditions) ? void 0 : t2.seenSurveyWaitPeriodInDays, Br.ni("lastSeenSurveyDate")) ? ((e3) => !!Br.ni(Ir(e3)) && !ot(e3))(e2) ? (n2.eligible = false, n2.reason = "Survey has already been seen and it can't be activated again", n2) : n2 : (n2.eligible = false, n2.reason = "Survey wait period has not passed", n2) : (n2.eligible = false, n2.reason = null !== (o2 = a2.reason) && void 0 !== o2 ? o2 : "Survey internal targeting flag is not enabled and survey cannot activate repeatedly and survey is not in progress", n2);
    }
    checkSurveyRenderability(e2) {
      var r2 = this.checkSurveyEligibility(e2);
      return r2.eligible && !this.Ui(e2) ? { eligible: false, reason: "Survey event/action trigger has not been fired yet" } : r2;
    }
    Ui(e2) {
      var r2;
      if (!Sr(e2) && !(function(e3) {
        var r3;
        return !(null == (r3 = e3.conditions) || null == (r3 = r3.actions) || null == (r3 = r3.values) || !r3.length);
      })(e2)) return true;
      var t2 = null == (r2 = this._posthog.surveys) || null == (r2 = r2._surveyEventReceiver) ? void 0 : r2.getSurveys();
      return !(null == t2 || !t2.includes(e2.id));
    }
    zi(e2) {
      var r2;
      return null == (r2 = e2.feature_flag_keys) || !r2.length || e2.feature_flag_keys.every(((e3) => {
        var r3 = e3.value;
        return !e3.key || !r3 || this.Bi(r3);
      }));
    }
    Ci(e2) {
      return this.checkSurveyEligibility(e2).eligible && this.Hi(e2) && this.Ui(e2) && this.zi(e2);
    }
    Ai(e2) {
      try {
        var r2 = Xt.querySelector(yt(e2, true));
        null != r2 && r2.shadowRoot && (O(null, r2.shadowRoot), this.hi.delete(r2.shadowRoot)), null == r2 || r2.remove();
      } catch (r3) {
        Tr.warn("Failed to remove survey " + e2.id + " from DOM:", r3);
      }
    }
    getTestAPI() {
      return { addSurveyToFocus: this.Si, removeSurveyFromFocus: this.xi, surveyInFocus: this.Di, surveyTimeouts: this.ui, handleWidget: this.Mi, handlePopoverSurvey: this.handlePopoverSurvey, manageWidgetSelectorListener: this.Ei, sortSurveysByAppearanceDelay: this.Oi, checkFlags: this.zi.bind(this), isSurveyFeatureFlagEnabled: this.Bi.bind(this), onLanguageChange: this.Pi.bind(this), currentLanguage: this.di, surveyIsRendered: this.vi };
    }
  }
  function on(e2, r2) {
    if (Xt && Jt) {
      var t2, n2 = new nn(e2);
      if (e2.config.disable_surveys_automatic_display) return Tr.info("Surveys automatic display is disabled. Skipping call surveys and evaluate display logic."), n2;
      if (false === r2) return Tr.info("There are no surveys to load or Surveys is disabled in the project settings."), n2;
      n2.callSurveysAndEvaluateDisplayLogic(true);
      var i2 = () => {
        Ce(t2) && (t2 = setInterval((() => {
          n2.callSurveysAndEvaluateDisplayLogic(false);
        }), 1e3));
      }, o2 = () => {
        Ce(t2) || (clearInterval(t2), t2 = void 0);
      };
      i2();
      var a2 = () => {
        Xt.hidden ? o2() : (n2.callSurveysAndEvaluateDisplayLogic(false), i2());
      };
      return pr(Xt, "visibilitychange", a2), n2.setAutomaticDisplayDispose((() => {
        o2(), Xt.removeEventListener("visibilitychange", a2);
      })), n2;
    }
  }
  function an(e2) {
    var r2 = e2.survey, t2 = e2.removeSurveyFromFocus, n2 = void 0 === t2 ? () => {
    } : t2, i2 = e2.setSurveyVisible, o2 = e2.isPreviewMode, a2 = void 0 !== o2 && o2, l2 = e2.posthog;
    se((() => {
      var e3;
      if (!a2 && null != (e3 = r2.conditions) && e3.url) {
        var t3 = () => {
          var e4, t4 = r2.type === Xe.Widget, o4 = ut(r2, l2), a3 = (null == (e4 = r2.appearance) ? void 0 : e4.widgetType) === Ge.Tab && t4;
          if (!o4) return Tr.info("Hiding survey " + r2.id + " because URL does not match"), i2(false), n2(r2);
          a3 && (Tr.info("Showing survey " + r2.id + " because it is a feedback button tab and URL matches"), i2(true));
        };
        pr(Jt, "popstate", t3), pr(Jt, "hashchange", t3);
        var o3 = Jt.history.pushState, s2 = Jt.history.replaceState;
        return Jt.history.pushState = function() {
          for (var e4 = arguments.length, r3 = new Array(e4), n3 = 0; e4 > n3; n3++) r3[n3] = arguments[n3];
          o3.apply(this, r3), t3();
        }, Jt.history.replaceState = function() {
          for (var e4 = arguments.length, r3 = new Array(e4), n3 = 0; e4 > n3; n3++) r3[n3] = arguments[n3];
          s2.apply(this, r3), t3();
        }, () => {
          Jt.removeEventListener("popstate", t3), Jt.removeEventListener("hashchange", t3), Jt.history.pushState = o3, Jt.history.replaceState = s2;
        };
      }
    }), [a2, r2, n2, i2, l2]);
  }
  var ln = 200;
  function sn(e2) {
    switch (void 0 === e2 && (e2 = Je.Right), e2) {
      case Je.Top:
        return { top: "0", left: "50%", transform: "translateX(-50%)" };
      case Je.Left:
        return { top: "50%", left: "0", transform: "rotate(90deg) translateY(-100%)", transformOrigin: "left top" };
      case Je.Bottom:
        return { bottom: "0", left: "50%", transform: "translateX(-50%)" };
      default:
        return { top: "50%", right: "0", transform: "rotate(-90deg) translateY(-100%)", transformOrigin: "right top" };
    }
  }
  function un(r2) {
    var t2, n2, i2, o2, a2, l2, s2, u2, c2, d2, v2, p2, h2 = r2.survey, f2 = r2.forceDisableHtml, y2 = r2.posthog, g2 = r2.style, b2 = void 0 === g2 ? {} : g2, m2 = r2.previewPageIndex, x2 = r2.removeSurveyFromFocus, w2 = void 0 === x2 ? () => {
    } : x2, k2 = r2.isPopup, S2 = void 0 === k2 || k2, C2 = r2.onPreviewSubmit, _2 = void 0 === C2 ? () => {
    } : C2, q2 = r2.onPreviewBack, T2 = void 0 === q2 ? () => {
    } : q2, M2 = r2.onPopupSurveyDismissed, I2 = void 0 === M2 ? () => {
    } : M2, L2 = r2.onCloseConfirmationMessage, N2 = void 0 === L2 ? () => {
    } : L2, P2 = r2.properties, E2 = r2.isSurveyCompleted, H2 = r2.skipShownEvent, V2 = r2.surveyLanguage, A2 = ue(null), Z2 = Number.isInteger(m2), D2 = null != (t2 = h2.appearance) && t2.surveyPopupDelaySeconds ? 1e3 * h2.appearance.surveyPopupDelaySeconds : 0, F2 = (function(r3, t3, n3, i3, o3, a3, l3, s3, u3) {
      var c3 = le(i3 || 0 === n3 || r3.type === Xe.ExternalSurvey), d3 = c3[0], v3 = c3[1], p3 = le(false), h3 = p3[0], f3 = p3[1], y3 = ue(false), g3 = () => {
        var e2 = () => {
          a3 && o3(r3), v3(false);
        };
        if (!y3.current) {
          var t4 = null == l3 ? void 0 : l3.current;
          t4 ? (y3.current = true, t4.style.transition = "opacity " + ln + "ms ease-out", t4.style.opacity = "0", setTimeout((() => {
            y3.current = false, e2();
          }), ln + 50)) : e2();
        }
      }, b3 = (e2) => {
        e2.detail.surveyId === r3.id && g3();
      };
      return se((() => {
        if (t3) {
          if (!i3) {
            var o4, a4 = (e2) => {
              var t4, n4;
              if (e2.detail.surveyId === r3.id) {
                if (null == (t4 = r3.appearance) || !t4.displayThankYouMessage) return g3();
                f3(true), null != (n4 = r3.appearance) && n4.autoDisappear && (o4 && clearTimeout(o4), o4 = setTimeout(g3, 5e3));
              }
            }, l4 = () => {
              if (ut(r3, t3)) {
                v3(true), Jt.dispatchEvent(new Event("PHSurveyShown")), s3 || t3.capture(nr.SHOWN, e({ [ir.SURVEY_NAME]: r3.name, [ir.SURVEY_ID]: r3.id, [ir.SURVEY_ITERATION]: r3.current_iteration, [ir.SURVEY_ITERATION_START_DATE]: r3.current_iteration_start_date }, u3 && { [ir.SURVEY_LANGUAGE]: u3 }, { sessionRecordingUrl: null == t3.get_session_replay_url ? void 0 : t3.get_session_replay_url() }));
                try {
                  localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
                } catch (e2) {
                }
              }
            };
            pr(Jt, "PHSurveyClosed", b3), pr(Jt, "PHSurveySent", a4);
            var c4 = n3 > 0 ? setTimeout(l4, n3) : void 0;
            return Ce(c4) && l4(), () => {
              Ce(c4) || clearTimeout(c4), Ce(o4) || clearTimeout(o4), Jt.removeEventListener("PHSurveyClosed", b3), Jt.removeEventListener("PHSurveySent", a4);
            };
          }
        } else Tr.error("usePopupVisibility hook called without a PostHog instance.");
      }), []), an({ survey: r3, removeSurveyFromFocus: o3, setSurveyVisible: v3, isPreviewMode: i3, posthog: t3 }), { isPopupVisible: d3, isSurveySent: h3, setIsPopupVisible: v3, hidePopupWithAnimation: g3 };
    })(h2, y2, D2, Z2, w2, S2, A2, H2, V2), R2 = F2.isPopupVisible, B2 = F2.hidePopupWithAnimation, j2 = F2.isSurveySent || m2 === h2.questions.length || true === E2, U2 = le(false), Q2 = U2[0], O2 = U2[1], z2 = ce((() => !!pt(h2)), [h2]), Y2 = !!(null != (n2 = h2.appearance) && n2.introScreenHeader || null != (i2 = h2.appearance) && i2.introScreenDescription), W2 = Z2 ? m2 === Kt : !(null == (o2 = h2.appearance) || !o2.displayIntroScreen) && Y2 && !Q2 && !z2, G2 = ce((() => {
      var e2 = pt(h2), r3 = (null == e2 ? void 0 : e2.surveySubmissionId) || Dr();
      return { isPreviewMode: Z2, previewPageIndex: m2, onPopupSurveyDismissed() {
        V2 ? Xr(h2, y2, Z2, V2) : Xr(h2, y2, Z2), I2();
      }, isPopup: S2 || false, surveySubmissionId: r3, onPreviewSubmit: _2, onPreviewBack: T2, posthog: y2, properties: P2, surveyLanguage: V2 };
    }), [Z2, m2, S2, y2, h2, I2, _2, T2, P2, V2]);
    return R2 ? mt(at.Provider, { value: G2, children: mt("div", { className: "ph-survey", style: e({}, gt(h2.type, null == (a2 = h2.appearance) ? void 0 : a2.position, null == (l2 = h2.appearance) ? void 0 : l2.widgetType), b2), ref: A2, children: j2 ? mt(Ht, { header: (null == (s2 = h2.appearance) ? void 0 : s2.thankYouMessageHeader) || "Thank you!", description: (null == (u2 = h2.appearance) ? void 0 : u2.thankYouMessageDescription) || "", forceDisableHtml: !!f2, contentType: null == (c2 = h2.appearance) ? void 0 : c2.thankYouMessageDescriptionContentType, appearance: h2.appearance || zr, onClose() {
      B2(), N2();
    } }) : W2 ? mt(Vt, { header: (null == (d2 = h2.appearance) ? void 0 : d2.introScreenHeader) || "", description: (null == (v2 = h2.appearance) ? void 0 : v2.introScreenDescription) || "", forceDisableHtml: !!f2, contentType: null == (p2 = h2.appearance) ? void 0 : p2.introScreenDescriptionContentType, appearance: h2.appearance || zr, onStart: () => O2(true) }) : mt(cn, { survey: h2, forceDisableHtml: !!f2, posthog: y2 }) }) }) : null;
  }
  function cn(r2) {
    var t2, n2, i2 = r2.survey, o2 = r2.forceDisableHtml, a2 = r2.posthog, l2 = ce((() => {
      var e2 = pt(i2);
      if (!e2) return null;
      var r3 = Me(e2.lastQuestionIndex);
      return !r3 || r3 && e2.lastQuestionIndex >= 0 && i2.questions.length > e2.lastQuestionIndex ? e2 : (ft(i2), null);
    }), [i2]), s2 = le((() => (null != l2 && l2.responses && Tr.info("Survey is already in progress, filling in initial responses"), (null == l2 ? void 0 : l2.responses) || {}))), u2 = s2[0], c2 = s2[1], d2 = de(at), v2 = d2.previewPageIndex, p2 = d2.onPopupSurveyDismissed, h2 = d2.isPopup, f2 = d2.onPreviewSubmit, y2 = d2.onPreviewBack, g2 = d2.surveySubmissionId, b2 = d2.isPreviewMode, m2 = d2.properties, x2 = d2.surveyLanguage, w2 = le((() => {
      var e2 = null == l2 ? void 0 : l2.lastQuestionIndex, r3 = Me(e2) && e2 >= 0 && i2.questions.length > e2 ? e2 : 0;
      return Me(v2) && v2 >= 0 ? v2 : r3;
    })), k2 = w2[0], S2 = w2[1], C2 = le((() => {
      var e2;
      return (null !== (e2 = null == l2 ? void 0 : l2.visitedIndices) && void 0 !== e2 ? e2 : []).filter(((e3) => e3 >= 0 && i2.questions.length > e3));
    })), _2 = C2[0], q2 = C2[1], T2 = le((() => {
      var e2, r3 = pt(i2);
      return null !== (e2 = null == r3 ? void 0 : r3.questionSnapshots) && void 0 !== e2 ? e2 : {};
    })), M2 = T2[0], I2 = T2[1], L2 = ce((() => nt(it(i2, l2))), [i2.id, l2]), N2 = ce((() => {
      if (!L2 || new Set(L2).size !== L2.length) return it(i2, l2);
      var e2 = new Map(i2.questions.map(((e3) => [e3.id, e3]))), r3 = L2.map(((r4) => e2.get(r4))).filter(((e3) => !!e3));
      return r3.length === L2.length ? r3 : i2.questions;
    }), [L2, i2.questions, i2, l2]);
    se((() => {
      !b2 || Ce(v2) || 0 > v2 || S2(v2);
    }), [v2, b2]);
    var P2 = !(null == (t2 = i2.appearance) || !t2.allowGoBack) && (b2 ? (null != v2 ? v2 : 0) > 0 : _2.length > 0), E2 = N2.at(k2);
    return E2 ? mt("form", { className: "survey-form", name: "surveyForm", children: [h2 && true !== (null == (n2 = i2.appearance) ? void 0 : n2.hideCancelButton) && mt(Pt, { onClick() {
      p2();
    } }), mt("div", { className: "survey-box", "data-question-index": k2, children: vn({ question: E2, forceDisableHtml: o2, displayQuestionIndex: k2, appearance: i2.appearance || zr, onSubmit: (r3) => ((r4) => {
      var t3 = r4.res, n3 = r4.displayQuestionIndex, o3 = r4.questionId;
      if (a2) if (o3) {
        var l3 = hr(o3), s3 = e({}, u2, { [l3]: t3 });
        c2(s3);
        var d3 = N2[n3], v3 = null != d3 && d3.id ? e({}, M2, { [d3.id]: d3.question }) : M2;
        I2(v3);
        var p3 = Yt(i2, n3, t3), h3 = p3 === rr.End, f3 = [..._2, n3];
        if (h3 || (q2(f3), S2(p3), vt(i2, { surveySubmissionId: g2, responses: s3, lastQuestionIndex: p3, questionOrder: nt(N2), visitedIndices: f3, surveyLanguage: x2, questionSnapshots: v3 })), i2.enable_partial_responses || h3) {
          var y3 = new Set(f3.map(((e2) => {
            var r5;
            return null == (r5 = N2[e2]) ? void 0 : r5.id;
          })).filter(((e2) => !!e2)).map(((e2) => hr(e2)))), b3 = Object.fromEntries(Object.entries(s3).filter(((e2) => y3.has(e2[0]))));
          Kr({ responses: b3, survey: i2, surveySubmissionId: g2, isSurveyCompleted: h3, posthog: a2, properties: m2, surveyLanguage: x2, questionSnapshots: v3 });
        }
      } else Tr.error("onNextButtonClick called without a questionId.");
      else Tr.error("onNextButtonClick called without a PostHog instance.");
    })({ res: r3, displayQuestionIndex: k2, questionId: E2.id }), onPreviewSubmit: f2, initialValue: E2.id ? u2[hr(E2.id)] : void 0, canGoBack: P2, onBack() {
      if (b2) y2();
      else if (0 !== _2.length) {
        var e2 = _2[_2.length - 1], r3 = _2.slice(0, -1);
        q2(r3), S2(e2), vt(i2, { surveySubmissionId: g2, responses: u2, lastQuestionIndex: e2, questionOrder: nt(N2), visitedIndices: r3, surveyLanguage: x2, questionSnapshots: M2 });
      }
    } }) })] }) : null;
  }
  function dn(e2) {
    var r2, t2, n2, i2, o2, a2, l2, s2 = e2.survey, u2 = e2.forceDisableHtml, c2 = e2.posthog, d2 = e2.readOnly, v2 = e2.surveyLanguage, p2 = le(true), h2 = p2[0], f2 = p2[1], y2 = le(false), g2 = y2[0], b2 = y2[1], m2 = le({}), x2 = m2[0], w2 = m2[1], k2 = ue(void 0), S2 = () => {
      b2(!g2);
    };
    if (se((() => {
      var e3;
      if (c2) {
        if (!d2) {
          "tab" === (null == (e3 = s2.appearance) ? void 0 : e3.widgetType) && w2({ top: "50%", bottom: "auto" });
          var r3 = (e4) => {
            var r4, t3 = e4;
            (null == (r4 = t3.detail) ? void 0 : r4.surveyId) === s2.id && (Tr.info("Received show event for feedback button survey " + s2.id), w2(t3.detail.position || {}), S2());
          };
          return pr(Jt, en, r3), () => {
            Ce(k2.current) || (clearTimeout(k2.current), k2.current = void 0), Jt.removeEventListener(en, r3);
          };
        }
      } else Tr.error("FeedbackWidget called without a PostHog instance.");
    }), [c2, d2, s2.id, null == (r2 = s2.appearance) ? void 0 : r2.widgetType, null == (t2 = s2.appearance) ? void 0 : t2.widgetSelector, null == (n2 = s2.appearance) ? void 0 : n2.borderColor]), an({ survey: s2, setSurveyVisible: f2, posthog: c2 }), !h2) return null;
    var _2 = () => {
      s2.schedule !== tr && f2(false), Ce(k2.current) || clearTimeout(k2.current), k2.current = setTimeout((() => {
        k2.current = void 0, b2(false);
      }), 200);
    };
    return mt(C, { children: ["tab" === (null == (i2 = s2.appearance) ? void 0 : i2.widgetType) && mt("button", { className: "ph-survey-widget-tab " + ((null == (o2 = s2.appearance) ? void 0 : o2.tabPosition) === Je.Top ? "widget-tab-top" : ""), onClick: S2, disabled: d2, style: sn(null == (a2 = s2.appearance) ? void 0 : a2.tabPosition), children: (null == (l2 = s2.appearance) ? void 0 : l2.widgetLabel) || "" }), g2 && mt(un, { posthog: c2, survey: s2, forceDisableHtml: u2, style: x2, onPopupSurveyDismissed: _2, onCloseConfirmationMessage: _2, surveyLanguage: v2 })] });
  }
  var vn = (r2) => {
    var t2 = r2.question, n2 = r2.onSubmit, i2 = r2.onPreviewSubmit, o2 = { forceDisableHtml: r2.forceDisableHtml, appearance: r2.appearance, onPreviewSubmit(e2) {
      i2(e2);
    }, onSubmit(e2) {
      n2(e2);
    }, initialValue: r2.initialValue, displayQuestionIndex: r2.displayQuestionIndex, canGoBack: r2.canGoBack, onBack: r2.onBack };
    switch (t2.type) {
      case er.Open:
        return k(Zt, e({}, o2, { question: t2, key: t2.id }));
      case er.Link:
        return k(Dt, e({}, o2, { question: t2, key: t2.id }));
      case er.Rating:
        return k(Ft, e({}, o2, { question: t2, key: t2.id }));
      case er.SingleChoice:
      case er.MultipleChoice:
        return k(Bt, e({}, o2, { question: t2, key: t2.id }));
      default:
        return Tr.error("Unsupported question type: " + t2.type), null;
    }
  }, pn = "undefined" != typeof globalThis ? globalThis : or;
  pn && "undefined" == typeof self && (pn.self = pn), pn && "undefined" == typeof File && (pn.File = function() {
  });
  var hn = null != or ? or : {};
  hn.__PosthogExtensions__ = hn.__PosthogExtensions__ || {}, hn.__PosthogExtensions__.generateSurveys = on, hn.extendPostHogWithSurveys = on;
})();
