;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f31c26d3-9c51-214c-9d47-7822fd80ebfa");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 500470, (e, t, r) => {
  t.exports = { nanoid: (e2 = 21) => {
    let t2 = "", r2 = 0 | e2;
    for (; r2-- > 0; ) t2 += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
    return t2;
  }, customAlphabet: (e2, t2 = 21) => (r2 = t2) => {
    let s = "", i = 0 | r2;
    for (; i-- > 0; ) s += e2[Math.random() * e2.length | 0];
    return s;
  } };
}, 232980, (e, t, r) => {
  var s = String, i = function() {
    return { isColorSupported: false, reset: s, bold: s, dim: s, italic: s, underline: s, inverse: s, hidden: s, strikethrough: s, black: s, red: s, green: s, yellow: s, blue: s, magenta: s, cyan: s, white: s, gray: s, bgBlack: s, bgRed: s, bgGreen: s, bgYellow: s, bgBlue: s, bgMagenta: s, bgCyan: s, bgWhite: s, blackBright: s, redBright: s, greenBright: s, yellowBright: s, blueBright: s, magentaBright: s, cyanBright: s, whiteBright: s, bgBlackBright: s, bgRedBright: s, bgGreenBright: s, bgYellowBright: s, bgBlueBright: s, bgMagentaBright: s, bgCyanBright: s, bgWhiteBright: s };
  };
  t.exports = i(), t.exports.createColors = i;
}, 607189, (e, t, r) => {
  var s = e.r(688383), i = e.r(365322), n = e.r(861775);
  function o(e2) {
    return this instanceof o ? (this.nodes = s(e2), this) : new o(e2);
  }
  o.prototype.toString = function() {
    return Array.isArray(this.nodes) ? n(this.nodes) : "";
  }, o.prototype.walk = function(e2, t2) {
    return i(this.nodes, e2, t2), this;
  }, o.unit = e.r(733423), o.walk = i, o.stringify = n, t.exports = o;
}, 688383, (e, t, r) => {
  var s = /^[a-f0-9?-]+$/i;
  t.exports = function(e2) {
    for (var t2, r2, i, n, o, l, a, h, u, c = [], p = e2, f = 0, d = p.charCodeAt(f), m = p.length, g = [{ nodes: c }], y = 0, w = "", x = "", v = ""; f < m; ) if (d <= 32) {
      t2 = f;
      do
        t2 += 1, d = p.charCodeAt(t2);
      while (d <= 32);
      n = p.slice(f, t2), i = c[c.length - 1], 41 === d && y ? v = n : i && "div" === i.type ? (i.after = n, i.sourceEndIndex += n.length) : 44 === d || 58 === d || 47 === d && 42 !== p.charCodeAt(t2 + 1) && (!u || u && "function" === u.type && "calc" !== u.value) ? x = n : c.push({ type: "space", sourceIndex: f, sourceEndIndex: t2, value: n }), f = t2;
    } else if (39 === d || 34 === d) {
      t2 = f, n = { type: "string", sourceIndex: f, quote: r2 = 39 === d ? "'" : '"' };
      do
        if (o = false, ~(t2 = p.indexOf(r2, t2 + 1))) for (l = t2; 92 === p.charCodeAt(l - 1); ) l -= 1, o = !o;
        else p += r2, t2 = p.length - 1, n.unclosed = true;
      while (o);
      n.value = p.slice(f + 1, t2), n.sourceEndIndex = n.unclosed ? t2 : t2 + 1, c.push(n), f = t2 + 1, d = p.charCodeAt(f);
    } else if (47 === d && 42 === p.charCodeAt(f + 1)) t2 = p.indexOf("*/", f), n = { type: "comment", sourceIndex: f, sourceEndIndex: t2 + 2 }, -1 === t2 && (n.unclosed = true, t2 = p.length, n.sourceEndIndex = t2), n.value = p.slice(f + 2, t2), c.push(n), f = t2 + 2, d = p.charCodeAt(f);
    else if ((47 === d || 42 === d) && u && "function" === u.type && "calc" === u.value) n = p[f], c.push({ type: "word", sourceIndex: f - x.length, sourceEndIndex: f + n.length, value: n }), f += 1, d = p.charCodeAt(f);
    else if (47 === d || 44 === d || 58 === d) n = p[f], c.push({ type: "div", sourceIndex: f - x.length, sourceEndIndex: f + n.length, value: n, before: x, after: "" }), x = "", f += 1, d = p.charCodeAt(f);
    else if (40 === d) {
      t2 = f;
      do
        t2 += 1, d = p.charCodeAt(t2);
      while (d <= 32);
      if (h = f, n = { type: "function", sourceIndex: f - w.length, value: w, before: p.slice(h + 1, t2) }, f = t2, "url" === w && 39 !== d && 34 !== d) {
        t2 -= 1;
        do
          if (o = false, ~(t2 = p.indexOf(")", t2 + 1))) for (l = t2; 92 === p.charCodeAt(l - 1); ) l -= 1, o = !o;
          else p += ")", t2 = p.length - 1, n.unclosed = true;
        while (o);
        a = t2;
        do
          a -= 1, d = p.charCodeAt(a);
        while (d <= 32);
        h < a ? (f !== a + 1 ? n.nodes = [{ type: "word", sourceIndex: f, sourceEndIndex: a + 1, value: p.slice(f, a + 1) }] : n.nodes = [], n.unclosed && a + 1 !== t2 ? (n.after = "", n.nodes.push({ type: "space", sourceIndex: a + 1, sourceEndIndex: t2, value: p.slice(a + 1, t2) })) : (n.after = p.slice(a + 1, t2), n.sourceEndIndex = t2)) : (n.after = "", n.nodes = []), f = t2 + 1, n.sourceEndIndex = n.unclosed ? t2 : f, d = p.charCodeAt(f), c.push(n);
      } else y += 1, n.after = "", n.sourceEndIndex = f + 1, c.push(n), g.push(n), c = n.nodes = [], u = n;
      w = "";
    } else if (41 === d && y) f += 1, d = p.charCodeAt(f), u.after = v, u.sourceEndIndex += v.length, v = "", y -= 1, g[g.length - 1].sourceEndIndex = f, g.pop(), c = (u = g[y]).nodes;
    else {
      t2 = f;
      do
        92 === d && (t2 += 1), t2 += 1, d = p.charCodeAt(t2);
      while (t2 < m && !(d <= 32 || 39 === d || 34 === d || 44 === d || 58 === d || 47 === d || 40 === d || 42 === d && u && "function" === u.type && "calc" === u.value || 47 === d && "function" === u.type && "calc" === u.value || 41 === d && y));
      n = p.slice(f, t2), 40 === d ? w = n : (117 === n.charCodeAt(0) || 85 === n.charCodeAt(0)) && 43 === n.charCodeAt(1) && s.test(n.slice(2)) ? c.push({ type: "unicode-range", sourceIndex: f, sourceEndIndex: t2, value: n }) : c.push({ type: "word", sourceIndex: f, sourceEndIndex: t2, value: n }), f = t2;
    }
    for (f = g.length - 1; f; f -= 1) g[f].unclosed = true, g[f].sourceEndIndex = p.length;
    return g[0].nodes;
  };
}, 861775, (e, t, r) => {
  function s(e2, t2) {
    var r2, s2, n = e2.type, o = e2.value;
    if (t2 && void 0 !== (s2 = t2(e2))) return s2;
    if ("word" === n || "space" === n) ;
    else if ("string" === n) return (r2 = e2.quote || "") + o + (e2.unclosed ? "" : r2);
    else if ("comment" === n) return "/*" + o + (e2.unclosed ? "" : "*/");
    else if ("div" === n) return (e2.before || "") + o + (e2.after || "");
    else if (Array.isArray(e2.nodes)) return (r2 = i(e2.nodes, t2), "function" !== n) ? r2 : o + "(" + (e2.before || "") + r2 + (e2.after || "") + (e2.unclosed ? "" : ")");
    return o;
  }
  function i(e2, t2) {
    var r2, i2;
    if (Array.isArray(e2)) {
      for (r2 = "", i2 = e2.length - 1; ~i2; i2 -= 1) r2 = s(e2[i2], t2) + r2;
      return r2;
    }
    return s(e2, t2);
  }
  t.exports = i;
}, 733423, (e, t, r) => {
  t.exports = function(e2) {
    var t2, r2, s, i = 0, n = e2.length;
    if (0 === n || !(function(e3) {
      var t3, r3 = e3.charCodeAt(0);
      if (43 === r3 || 45 === r3) {
        if ((t3 = e3.charCodeAt(1)) >= 48 && t3 <= 57) return true;
        var s2 = e3.charCodeAt(2);
        return 46 === t3 && !!(s2 >= 48) && !!(s2 <= 57);
      }
      return 46 === r3 ? !!((t3 = e3.charCodeAt(1)) >= 48) && !!(t3 <= 57) : !!(r3 >= 48) && !!(r3 <= 57);
    })(e2)) return false;
    for ((43 === (t2 = e2.charCodeAt(i)) || 45 === t2) && i++; i < n && !((t2 = e2.charCodeAt(i)) < 48) && !(t2 > 57); ) i += 1;
    if (t2 = e2.charCodeAt(i), r2 = e2.charCodeAt(i + 1), 46 === t2 && r2 >= 48 && r2 <= 57) for (i += 2; i < n && !((t2 = e2.charCodeAt(i)) < 48) && !(t2 > 57); ) i += 1;
    if (t2 = e2.charCodeAt(i), r2 = e2.charCodeAt(i + 1), s = e2.charCodeAt(i + 2), (101 === t2 || 69 === t2) && (r2 >= 48 && r2 <= 57 || (43 === r2 || 45 === r2) && s >= 48 && s <= 57)) for (i += 43 === r2 || 45 === r2 ? 3 : 2; i < n && !((t2 = e2.charCodeAt(i)) < 48) && !(t2 > 57); ) i += 1;
    return { number: e2.slice(0, i), unit: e2.slice(i) };
  };
}, 365322, (e, t, r) => {
  t.exports = function e2(t2, r2, s) {
    var i, n, o, l;
    for (i = 0, n = t2.length; i < n; i += 1) o = t2[i], s || (l = r2(o, i, t2)), false !== l && "function" === o.type && Array.isArray(o.nodes) && e2(o.nodes, r2, s), s && r2(o, i, t2);
  };
}, 399800, (e, t, r) => {
  "use strict";
  let s = e.r(786848);
  class i extends s {
    constructor(e2) {
      super(e2), this.type = "atrule";
    }
    append(...e2) {
      return this.proxyOf.nodes || (this.nodes = []), super.append(...e2);
    }
    prepend(...e2) {
      return this.proxyOf.nodes || (this.nodes = []), super.prepend(...e2);
    }
  }
  t.exports = i, i.default = i, s.registerAtRule(i);
}, 473215, (e, t, r) => {
  "use strict";
  let s = e.r(765244);
  class i extends s {
    constructor(e2) {
      super(e2), this.type = "comment";
    }
  }
  t.exports = i, i.default = i;
}, 786848, (e, t, r) => {
  "use strict";
  let s, i, n, o, l = e.r(473215), a = e.r(533545), h = e.r(765244), { isClean: u, my: c } = e.r(64860);
  class p extends h {
    get first() {
      if (this.proxyOf.nodes) return this.proxyOf.nodes[0];
    }
    get last() {
      if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1];
    }
    append(...e2) {
      for (let t2 of e2) for (let e3 of this.normalize(t2, this.last)) this.proxyOf.nodes.push(e3);
      return this.markDirty(), this;
    }
    cleanRaws(e2) {
      let t2 = [this];
      for (; t2.length > 0; ) {
        let r2 = t2.pop();
        if (r2 !== this && r2.cleanRaws !== p.prototype.cleanRaws) {
          r2.cleanRaws(e2);
          continue;
        }
        if (h.prototype.cleanRaws.call(r2, e2), r2.nodes) for (let e3 of r2.nodes) t2.push(e3);
      }
    }
    each(e2) {
      let t2, r2;
      if (!this.proxyOf.nodes) return;
      let s2 = this.getIterator();
      for (; this.indexes[s2] < this.proxyOf.nodes.length && (t2 = this.indexes[s2], false !== (r2 = e2(this.proxyOf.nodes[t2], t2))); ) this.indexes[s2] += 1;
      return delete this.indexes[s2], r2;
    }
    every(e2) {
      return this.nodes.every(e2);
    }
    getIterator() {
      this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
      let e2 = this.lastEach;
      return this.indexes[e2] = 0, e2;
    }
    getProxyProcessor() {
      return { get(e2, t2) {
        if ("proxyOf" === t2) return e2;
        if (!e2[t2]) return e2[t2];
        if ("each" === t2 || "string" == typeof t2 && t2.startsWith("walk")) return (...r2) => e2[t2](...r2.map((e3) => "function" == typeof e3 ? (t3, r3) => e3(t3.toProxy(), r3) : e3));
        if ("every" === t2 || "some" === t2) return (r2) => e2[t2]((e3, ...t3) => r2(e3.toProxy(), ...t3));
        if ("root" === t2) return () => e2.root().toProxy();
        else if ("nodes" === t2) return e2.nodes.map((e3) => e3.toProxy());
        else if ("first" === t2 || "last" === t2) return e2[t2].toProxy();
        else return e2[t2];
      }, set: (e2, t2, r2) => e2[t2] === r2 || (e2[t2] = r2, ("name" === t2 || "params" === t2 || "selector" === t2) && e2.markDirty(), true) };
    }
    index(e2) {
      return "number" == typeof e2 ? e2 : (e2.proxyOf && (e2 = e2.proxyOf), this.proxyOf.nodes.indexOf(e2));
    }
    insertAfter(e2, t2) {
      let r2, s2 = this.index(e2), i2 = this.normalize(t2, this.proxyOf.nodes[s2]).reverse();
      for (let t3 of (s2 = this.index(e2), i2)) this.proxyOf.nodes.splice(s2 + 1, 0, t3);
      for (let e3 in this.indexes) s2 < (r2 = this.indexes[e3]) && (this.indexes[e3] = r2 + i2.length);
      return this.markDirty(), this;
    }
    insertBefore(e2, t2) {
      let r2, s2 = this.index(e2), i2 = 0 === s2 && "prepend", n2 = this.normalize(t2, this.proxyOf.nodes[s2], i2).reverse();
      for (let t3 of (s2 = this.index(e2), n2)) this.proxyOf.nodes.splice(s2, 0, t3);
      for (let e3 in this.indexes) s2 <= (r2 = this.indexes[e3]) && (this.indexes[e3] = r2 + n2.length);
      return this.markDirty(), this;
    }
    normalize(e2, t2) {
      if ("string" == typeof e2) e2 = (function(e3) {
        let t3 = e3.slice();
        for (; t3.length > 0; ) {
          let e4 = t3.pop();
          if (delete e4.source, e4.nodes) for (let r2 of (e4.nodes = e4.nodes.slice(), e4.nodes)) t3.push(r2);
        }
        return e3.slice();
      })(i(e2).nodes);
      else if (void 0 === e2) e2 = [];
      else if (Array.isArray(e2)) for (let t3 of e2 = e2.slice(0)) t3.parent && t3.parent.removeChild(t3, "ignore");
      else if ("root" === e2.type && "document" !== this.type) for (let t3 of e2 = e2.nodes.slice(0)) t3.parent && t3.parent.removeChild(t3, "ignore");
      else if (e2.type) e2 = [e2];
      else if (e2.prop) {
        if (void 0 === e2.value) throw Error("Value field is missed in node creation");
        "string" != typeof e2.value && (e2.value = String(e2.value)), e2 = [new a(e2)];
      } else if (e2.selector || e2.selectors) e2 = [new o(e2)];
      else if (e2.name) e2 = [new s(e2)];
      else if (e2.text) e2 = [new l(e2)];
      else throw Error("Unknown node type in node creation");
      return e2.map((e3) => (e3[c] || p.rebuild(e3), (e3 = e3.proxyOf).parent && e3.parent.removeChild(e3), e3[u] && (function(e4) {
        let t3 = [e4];
        for (; t3.length > 0; ) {
          let e5 = t3.pop();
          if (e5[u] = false, e5.proxyOf.nodes) for (let r2 of e5.proxyOf.nodes) t3.push(r2);
        }
      })(e3), e3.raws || (e3.raws = {}), void 0 === e3.raws.before && t2 && void 0 !== t2.raws.before && (e3.raws.before = t2.raws.before.replace(/\S/g, "")), e3.parent = this.proxyOf, e3));
    }
    prepend(...e2) {
      for (let t2 of e2 = e2.reverse()) {
        let e3 = this.normalize(t2, this.first, "prepend").reverse();
        for (let t3 of e3) this.proxyOf.nodes.unshift(t3);
        for (let t3 in this.indexes) this.indexes[t3] = this.indexes[t3] + e3.length;
      }
      return this.markDirty(), this;
    }
    push(e2) {
      return e2.parent = this, this.proxyOf.nodes.push(e2), this;
    }
    removeAll() {
      for (let e2 of this.proxyOf.nodes) e2.parent = void 0;
      return this.proxyOf.nodes = [], this.markDirty(), this;
    }
    removeChild(e2) {
      let t2;
      for (let r2 in e2 = this.index(e2), this.proxyOf.nodes[e2].parent = void 0, this.proxyOf.nodes.splice(e2, 1), this.indexes) (t2 = this.indexes[r2]) >= e2 && (this.indexes[r2] = t2 - 1);
      return this.markDirty(), this;
    }
    replaceValues(e2, t2, r2) {
      return r2 || (r2 = t2, t2 = {}), this.walkDecls((s2) => {
        t2.props && !t2.props.includes(s2.prop) || (!t2.fast || s2.value.includes(t2.fast)) && (s2.value = s2.value.replace(e2, r2));
      }), this.markDirty(), this;
    }
    some(e2) {
      return this.nodes.some(e2);
    }
    walk(e2) {
      if (!this.proxyOf.nodes) return;
      let t2 = [{ iterator: this.getIterator(), node: this.proxyOf }];
      for (; t2.length > 0; ) {
        let r2, { iterator: s2, node: i2 } = t2[t2.length - 1], n2 = i2.indexes[s2];
        if (n2 >= i2.proxyOf.nodes.length) {
          delete i2.indexes[s2], t2.pop();
          let e3 = t2[t2.length - 1];
          e3 && (e3.node.indexes[e3.iterator] += 1);
          continue;
        }
        let o2 = i2.proxyOf.nodes[n2];
        try {
          r2 = e2(o2, n2);
        } catch (e3) {
          throw o2.addToError(e3);
        }
        if (false === r2) {
          for (let e3 of t2) delete e3.node.indexes[e3.iterator];
          return false;
        }
        o2.walk && o2.proxyOf.nodes ? t2.push({ iterator: o2.getIterator(), node: o2 }) : i2.indexes[s2] += 1;
      }
    }
    walkAtRules(e2, t2) {
      return t2 ? e2 instanceof RegExp ? this.walk((r2, s2) => {
        if ("atrule" === r2.type && e2.test(r2.name)) return t2(r2, s2);
      }) : this.walk((r2, s2) => {
        if ("atrule" === r2.type && r2.name === e2) return t2(r2, s2);
      }) : (t2 = e2, this.walk((e3, r2) => {
        if ("atrule" === e3.type) return t2(e3, r2);
      }));
    }
    walkComments(e2) {
      return this.walk((t2, r2) => {
        if ("comment" === t2.type) return e2(t2, r2);
      });
    }
    walkDecls(e2, t2) {
      return t2 ? e2 instanceof RegExp ? this.walk((r2, s2) => {
        if ("decl" === r2.type && e2.test(r2.prop)) return t2(r2, s2);
      }) : this.walk((r2, s2) => {
        if ("decl" === r2.type && r2.prop === e2) return t2(r2, s2);
      }) : (t2 = e2, this.walk((e3, r2) => {
        if ("decl" === e3.type) return t2(e3, r2);
      }));
    }
    walkRules(e2, t2) {
      return t2 ? e2 instanceof RegExp ? this.walk((r2, s2) => {
        if ("rule" === r2.type && e2.test(r2.selector)) return t2(r2, s2);
      }) : this.walk((r2, s2) => {
        if ("rule" === r2.type && r2.selector === e2) return t2(r2, s2);
      }) : (t2 = e2, this.walk((e3, r2) => {
        if ("rule" === e3.type) return t2(e3, r2);
      }));
    }
  }
  p.registerParse = (e2) => {
    i = e2;
  }, p.registerRule = (e2) => {
    o = e2;
  }, p.registerAtRule = (e2) => {
    s = e2;
  }, p.registerRoot = (e2) => {
    n = e2;
  }, t.exports = p, p.default = p, p.rebuild = (e2) => {
    let t2 = [e2];
    for (; t2.length > 0; ) {
      let e3 = t2.pop();
      if ("atrule" === e3.type ? Object.setPrototypeOf(e3, s.prototype) : "rule" === e3.type ? Object.setPrototypeOf(e3, o.prototype) : "decl" === e3.type ? Object.setPrototypeOf(e3, a.prototype) : "comment" === e3.type ? Object.setPrototypeOf(e3, l.prototype) : "root" === e3.type && Object.setPrototypeOf(e3, n.prototype), e3[c] = true, e3.nodes) for (let r2 of e3.nodes) t2.push(r2);
    }
  };
}, 76522, (e, t, r) => {
  "use strict";
  let s = e.r(232980), i = {};
  class n extends Error {
    constructor(e2, t2, r2, s2, i2, o) {
      super(e2), this.name = "CssSyntaxError", this.reason = e2, i2 && (this.file = i2), s2 && (this.source = s2), o && (this.plugin = o), void 0 !== t2 && void 0 !== r2 && ("number" == typeof t2 ? (this.line = t2, this.column = r2) : (this.line = t2.line, this.column = t2.column, this.endLine = r2.line, this.endColumn = r2.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, n);
    }
    setMessage() {
      this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", void 0 !== this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason;
    }
    showSourceCode(e2) {
      if (!this.source) return "";
      let t2 = this.source;
      null == e2 && (e2 = s.isColorSupported);
      let r2 = (e3) => e3, n2 = (e3) => e3, o = (e3) => e3;
      if (e2) {
        let { bold: e3, gray: t3, red: l2 } = s.createColors(true);
        n2 = (t4) => e3(l2(t4)), r2 = (e4) => t3(e4), i && (o = (e4) => i(e4));
      }
      let l = t2.split(/\r?\n/), a = Math.max(this.line - 3, 0), h = Math.min(this.line + 2, l.length), u = String(h).length;
      return l.slice(a, h).map((e3, t3) => {
        let s2 = a + 1 + t3, i2 = " " + (" " + s2).slice(-u) + " | ";
        if (s2 === this.line) {
          if (e3.length > 160) {
            let t5 = Math.max(0, this.column - 20), s3 = Math.max(this.column + 20, this.endColumn + 20), l2 = e3.slice(t5, s3), a2 = r2(i2.replace(/\d/g, " ")) + e3.slice(0, Math.min(this.column - 1, 19)).replace(/[^\t]/g, " ");
            return n2(">") + r2(i2) + o(l2) + "\n " + a2 + n2("^");
          }
          let t4 = r2(i2.replace(/\d/g, " ")) + e3.slice(0, this.column - 1).replace(/[^\t]/g, " ");
          return n2(">") + r2(i2) + o(e3) + "\n " + t4 + n2("^");
        }
        return " " + r2(i2) + o(e3);
      }).join("\n");
    }
    toString() {
      let e2 = this.showSourceCode();
      return e2 && (e2 = "\n\n" + e2 + "\n"), this.name + ": " + this.message + e2;
    }
  }
  t.exports = n, n.default = n;
}, 533545, (e, t, r) => {
  "use strict";
  let s = e.r(765244);
  class i extends s {
    get variable() {
      return this.prop.startsWith("--") || "$" === this.prop[0];
    }
    constructor(e2) {
      e2 && void 0 !== e2.value && "string" != typeof e2.value && (e2 = { ...e2, value: String(e2.value) }), super(e2), this.type = "decl";
    }
  }
  t.exports = i, i.default = i;
}, 297738, (e, t, r) => {
  "use strict";
  let s, i, n = e.r(786848);
  class o extends n {
    constructor(e2) {
      super({ type: "document", ...e2 }), this.nodes || (this.nodes = []);
    }
    toResult(e2 = {}) {
      return new s(new i(), this, e2).stringify();
    }
  }
  o.registerLazyResult = (e2) => {
    s = e2;
  }, o.registerProcessor = (e2) => {
    i = e2;
  }, t.exports = o, o.default = o;
}, 233203, (e, t, r) => {
  "use strict";
  let s = e.r(399800), i = e.r(473215), n = e.r(533545), o = e.r(557742), l = e.r(203600), a = e.r(220463), h = e.r(561782);
  function u(e2, t2) {
    return e2.inputs ? e2.inputs.map((e3) => {
      let t3 = { ...e3, __proto__: o.prototype };
      return t3.map && (t3.map = { ...t3.map, __proto__: l.prototype }), t3;
    }) : t2;
  }
  function c(e2, t2) {
    let r2;
    if (Array.isArray(e2)) return e2.map((e3) => c(e3));
    let o2 = [{ childIndex: 0, children: [], inputs: u(e2, t2), json: e2 }];
    for (; o2.length > 0; ) {
      let e3 = o2[o2.length - 1], t3 = e3.json.nodes;
      if (t3 && e3.childIndex < t3.length) {
        let r3 = t3[e3.childIndex];
        e3.childIndex += 1, o2.push({ childIndex: 0, children: [], inputs: u(r3, e3.inputs), json: r3 });
        continue;
      }
      o2.pop();
      let l2 = (function(e4, t4, r3) {
        let o3, l3 = { ...e4 };
        if (delete l3.inputs, delete l3.nodes, l3.source) {
          let { inputId: e5, ...r4 } = l3.source;
          l3.source = r4, null != e5 && (l3.source.input = t4[e5]);
        }
        if ("root" === l3.type) o3 = new a(l3);
        else if ("decl" === l3.type) o3 = new n(l3);
        else if ("rule" === l3.type) o3 = new h(l3);
        else if ("comment" === l3.type) o3 = new i(l3);
        else if ("atrule" === l3.type) o3 = new s(l3);
        else throw Error("Unknown node type: " + e4.type);
        if (r3) for (let e5 of (o3.nodes = r3, r3)) e5.parent = o3;
        return o3;
      })(e3.json, e3.inputs, t3 ? e3.children : void 0);
      o2.length > 0 ? o2[o2.length - 1].children.push(l2) : r2 = l2;
    }
    return r2;
  }
  t.exports = c, c.default = c;
}, 557742, (e, t, r) => {
  "use strict";
  let { nanoid: s } = e.r(500470), { isAbsolute: i, resolve: n } = {}, { SourceMapConsumer: o, SourceMapGenerator: l } = {}, { fileURLToPath: a, pathToFileURL: h } = e.r(561466), u = e.r(76522), c = e.r(203600), p = {}, f = /* @__PURE__ */ Symbol("lineToIndexCache"), d = !!(o && l), m = !!(n && i);
  function g(e2) {
    if (e2[f]) return e2[f];
    let t2 = e2.css.split("\n"), r2 = Array(t2.length), s2 = 0;
    for (let e3 = 0, i2 = t2.length; e3 < i2; e3++) r2[e3] = s2, s2 += t2[e3].length + 1;
    return e2[f] = r2, r2;
  }
  class y {
    get from() {
      return this.file || this.id;
    }
    constructor(e2, t2 = {}) {
      if (null == e2 || "object" == typeof e2 && !e2.toString) throw Error(`PostCSS received ${e2} instead of CSS string`);
      if (this.css = e2.toString(), "\uFEFF" === this.css[0] || "\uFFFE" === this.css[0] ? (this.hasBOM = true, this.css = this.css.slice(1)) : this.hasBOM = false, this.document = this.css, t2.document && (this.document = t2.document.toString()), t2.from && (!m || /^\w+:\/\//.test(t2.from) || i(t2.from) ? this.file = t2.from : this.file = n(t2.from)), m && d) {
        let e3 = new c(this.css, t2);
        if (e3.text) {
          this.map = e3;
          let t3 = e3.consumer().file;
          !this.file && t3 && (this.file = this.mapResolve(t3));
        }
      }
      this.file || (this.id = "<input css " + s(6) + ">"), this.map && (this.map.file = this.from);
    }
    error(e2, t2, r2, s2 = {}) {
      let i2, n2, o2, l2, a2;
      if (t2 && "object" == typeof t2) {
        let e3 = t2, s3 = r2;
        if ("number" == typeof e3.offset) {
          l2 = e3.offset;
          let s4 = this.fromOffset(l2);
          t2 = s4.line, r2 = s4.col;
        } else t2 = e3.line, r2 = e3.column, l2 = this.fromLineAndColumn(t2, r2);
        if ("number" == typeof s3.offset) {
          o2 = s3.offset;
          let e4 = this.fromOffset(o2);
          n2 = e4.line, i2 = e4.col;
        } else n2 = s3.line, i2 = s3.column, o2 = this.fromLineAndColumn(s3.line, s3.column);
      } else if (r2) l2 = this.fromLineAndColumn(t2, r2);
      else {
        l2 = t2;
        let e3 = this.fromOffset(l2);
        t2 = e3.line, r2 = e3.col;
      }
      let c2 = this.origin(t2, r2, n2, i2);
      return (a2 = c2 ? new u(e2, void 0 === c2.endLine ? c2.line : { column: c2.column, line: c2.line }, void 0 === c2.endLine ? c2.column : { column: c2.endColumn, line: c2.endLine }, c2.source, c2.file, s2.plugin) : new u(e2, void 0 === n2 ? t2 : { column: r2, line: t2 }, void 0 === n2 ? r2 : { column: i2, line: n2 }, this.css, this.file, s2.plugin)).input = { column: r2, endColumn: i2, endLine: n2, endOffset: o2, line: t2, offset: l2, source: this.css }, this.file && (h && (a2.input.url = h(this.file).toString()), a2.input.file = this.file), a2;
    }
    fromLineAndColumn(e2, t2) {
      return g(this)[e2 - 1] + t2 - 1;
    }
    fromOffset(e2) {
      let t2 = g(this), r2 = t2[t2.length - 1], s2 = 0;
      if (e2 >= r2) s2 = t2.length - 1;
      else {
        let r3, i2 = t2.length - 2;
        for (; s2 < i2; ) if (e2 < t2[r3 = s2 + (i2 - s2 >> 1)]) i2 = r3 - 1;
        else if (e2 >= t2[r3 + 1]) s2 = r3 + 1;
        else {
          s2 = r3;
          break;
        }
      }
      return { col: e2 - t2[s2] + 1, line: s2 + 1 };
    }
    mapResolve(e2) {
      return /^\w+:\/\//.test(e2) ? e2 : n(this.map.consumer().sourceRoot || this.map.root || ".", e2);
    }
    origin(e2, t2, r2, s2) {
      let n2, o2;
      if (!this.map) return false;
      let l2 = this.map.consumer(), u2 = l2.originalPositionFor({ column: t2 - 1, line: e2 });
      if (!u2.source) return false;
      if ("number" == typeof r2) {
        let e3 = l2.originalPositionFor({ column: s2 - 1, line: r2 });
        e3.source && (n2 = e3);
      }
      o2 = i(u2.source) ? h(u2.source) : new URL(u2.source, this.map.consumer().sourceRoot || h(this.map.mapFile));
      let c2 = { column: u2.column + 1, endColumn: n2 && n2.column + 1, endLine: n2 && n2.line, line: u2.line, url: o2.toString() };
      if ("file:" === o2.protocol) if (a) c2.file = a(o2);
      else throw Error("file: protocol is not available in this PostCSS build");
      let p2 = l2.sourceContentFor(u2.source);
      return p2 && (c2.source = p2), c2;
    }
    toJSON() {
      let e2 = {};
      for (let t2 of ["hasBOM", "css", "file", "id"]) null != this[t2] && (e2[t2] = this[t2]);
      return this.map && (e2.map = { ...this.map }, e2.map.consumerCache && (e2.map.consumerCache = void 0)), e2;
    }
  }
  t.exports = y, y.default = y, p && p.registerInput && p.registerInput(y);
}, 156977, (e, t, r) => {
  "use strict";
  let s = e.r(786848), i = e.r(297738), n = e.r(586734), o = e.r(581394), l = e.r(931477), a = e.r(220463), h = e.r(365997), { isClean: u, my: c } = e.r(64860);
  e.r(273266);
  let p = { atrule: "AtRule", comment: "Comment", decl: "Declaration", document: "Document", root: "Root", rule: "Rule" }, f = { AtRule: true, AtRuleExit: true, Comment: true, CommentExit: true, Declaration: true, DeclarationExit: true, Document: true, DocumentExit: true, Once: true, OnceExit: true, postcssPlugin: true, prepare: true, Root: true, RootExit: true, Rule: true, RuleExit: true }, d = { Once: true, postcssPlugin: true, prepare: true };
  function m(e2) {
    return "object" == typeof e2 && "function" == typeof e2.then;
  }
  function g(e2) {
    let t2 = false, r2 = p[e2.type];
    return ("decl" === e2.type ? t2 = e2.prop.toLowerCase() : "atrule" === e2.type && (t2 = e2.name.toLowerCase()), t2 && e2.append) ? [r2, r2 + "-" + t2, 0, r2 + "Exit", r2 + "Exit-" + t2] : t2 ? [r2, r2 + "-" + t2, r2 + "Exit", r2 + "Exit-" + t2] : e2.append ? [r2, 0, r2 + "Exit"] : [r2, r2 + "Exit"];
  }
  function y(e2) {
    return { eventIndex: 0, events: "document" === e2.type ? ["Document", 0, "DocumentExit"] : "root" === e2.type ? ["Root", 0, "RootExit"] : g(e2), iterator: 0, node: e2, visitorIndex: 0, visitors: [] };
  }
  function w(e2) {
    let t2 = [e2];
    for (; t2.length > 0; ) {
      let e3 = t2.pop();
      if (e3[u] = false, e3.nodes) for (let r2 of e3.nodes) t2.push(r2);
    }
    return e2;
  }
  let x = {};
  class v {
    get content() {
      return this.stringify().content;
    }
    get css() {
      return this.stringify().css;
    }
    get map() {
      return this.stringify().map;
    }
    get messages() {
      return this.sync().messages;
    }
    get opts() {
      return this.result.opts;
    }
    get processor() {
      return this.result.processor;
    }
    get root() {
      return this.sync().root;
    }
    get [Symbol.toStringTag]() {
      return "LazyResult";
    }
    constructor(e2, t2, r2) {
      let i2;
      if (this.stringified = false, this.processed = false, "object" == typeof t2 && null !== t2 && ("root" === t2.type || "document" === t2.type)) i2 = w(t2);
      else if (t2 instanceof v || t2 instanceof l) i2 = w(t2.root), t2.map && (void 0 === r2.map && (r2.map = {}), r2.map.inline || (r2.map.inline = false), r2.map.prev = t2.map);
      else {
        let e3 = o;
        r2.syntax && (e3 = r2.syntax.parse), r2.parser && (e3 = r2.parser), e3.parse && (e3 = e3.parse);
        try {
          i2 = e3(t2, r2);
        } catch (e4) {
          this.processed = true, this.error = e4;
        }
        i2 && !i2[c] && s.rebuild(i2);
      }
      this.result = new l(e2, i2, r2), this.helpers = { ...x, postcss: x, result: this.result }, this.plugins = this.processor.plugins.map((e3) => "object" == typeof e3 && e3.prepare ? { ...e3, ...e3.prepare(this.result) } : e3);
    }
    async() {
      return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing);
    }
    catch(e2) {
      return this.async().catch(e2);
    }
    finally(e2) {
      return this.async().then(e2, e2);
    }
    getAsyncError() {
      throw Error("Use process(css).then(cb) to work with async plugins");
    }
    handleError(e2, t2) {
      let r2 = this.result.lastPlugin;
      try {
        t2 && t2.addToError(e2), this.error = e2, "CssSyntaxError" !== e2.name || e2.plugin ? r2.postcssVersion : (e2.plugin = r2.postcssPlugin, e2.setMessage());
      } catch (e3) {
        console && console.error && console.error(e3);
      }
      return e2;
    }
    prepareVisitors() {
      this.listeners = {};
      let e2 = (e3, t2, r2) => {
        this.listeners[t2] || (this.listeners[t2] = []), this.listeners[t2].push([e3, r2]);
      };
      for (let t2 of this.plugins) if ("object" == typeof t2) for (let r2 in t2) {
        if (!f[r2] && /^[A-Z]/.test(r2)) throw Error(`Unknown event ${r2} in ${t2.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
        if (!d[r2]) if ("object" == typeof t2[r2]) for (let s2 in t2[r2]) e2(t2, "*" === s2 ? r2 : r2 + "-" + s2.toLowerCase(), t2[r2][s2]);
        else "function" == typeof t2[r2] && e2(t2, r2, t2[r2]);
      }
      this.hasListener = Object.keys(this.listeners).length > 0;
    }
    async runAsync() {
      this.plugin = 0;
      for (let e2 = 0; e2 < this.plugins.length; e2++) {
        let t2 = this.plugins[e2], r2 = this.runOnRoot(t2);
        if (m(r2)) try {
          await r2;
        } catch (e3) {
          throw this.handleError(e3);
        }
      }
      if (this.prepareVisitors(), this.hasListener) {
        let e2 = this.result.root;
        for (; !e2[u]; ) {
          e2[u] = true;
          let t2 = [y(e2)];
          for (; t2.length > 0; ) {
            let e3 = this.visitTick(t2);
            if (m(e3)) try {
              await e3;
            } catch (r2) {
              let e4 = t2[t2.length - 1].node;
              throw this.handleError(r2, e4);
            }
          }
        }
        if (this.listeners.OnceExit) for (let [t2, r2] of this.listeners.OnceExit) {
          this.result.lastPlugin = t2;
          try {
            if ("document" === e2.type) {
              let t3 = e2.nodes.map((e3) => r2(e3, this.helpers));
              await Promise.all(t3);
            } else await r2(e2, this.helpers);
          } catch (e3) {
            throw this.handleError(e3);
          }
        }
      }
      return this.processed = true, this.stringify();
    }
    runOnRoot(e2) {
      this.result.lastPlugin = e2;
      try {
        if ("object" == typeof e2 && e2.Once) {
          if ("document" === this.result.root.type) {
            let t2 = this.result.root.nodes.map((t3) => e2.Once(t3, this.helpers));
            if (m(t2[0])) return Promise.all(t2);
            return t2;
          }
          return e2.Once(this.result.root, this.helpers);
        }
        if ("function" == typeof e2) return e2(this.result.root, this.result);
      } catch (e3) {
        throw this.handleError(e3);
      }
    }
    stringify() {
      if (this.error) throw this.error;
      if (this.stringified) return this.result;
      this.stringified = true, this.sync();
      let e2 = this.result.opts, t2 = h;
      e2.syntax && (t2 = e2.syntax.stringify), e2.stringifier && (t2 = e2.stringifier), t2.stringify && (t2 = t2.stringify);
      let r2 = this.result.root.source;
      if (void 0 === e2.map && !(r2 && r2.input && r2.input.map)) {
        let e3 = "";
        return t2(this.result.root, (t3) => {
          e3 += t3;
        }), this.result.css = e3, this.result;
      }
      let s2 = new n(t2, this.result.root, this.result.opts).generate();
      return this.result.css = s2[0], this.result.map = s2[1], this.result;
    }
    sync() {
      if (this.error) throw this.error;
      if (this.processed) return this.result;
      if (this.processed = true, this.processing) throw this.getAsyncError();
      for (let e2 of this.plugins) if (m(this.runOnRoot(e2))) throw this.getAsyncError();
      if (this.prepareVisitors(), this.hasListener) {
        let e2 = this.result.root;
        for (; !e2[u]; ) e2[u] = true, this.walkSync(e2);
        if (this.listeners.OnceExit) if ("document" === e2.type) for (let t2 of e2.nodes) this.visitSync(this.listeners.OnceExit, t2);
        else this.visitSync(this.listeners.OnceExit, e2);
      }
      return this.result;
    }
    then(e2, t2) {
      return this.async().then(e2, t2);
    }
    toString() {
      return this.css;
    }
    visitSync(e2, t2) {
      for (let [r2, s2] of e2) {
        let e3;
        this.result.lastPlugin = r2;
        try {
          e3 = s2(t2, this.helpers);
        } catch (e4) {
          throw this.handleError(e4, t2.proxyOf);
        }
        if ("root" !== t2.type && "document" !== t2.type && !t2.parent) return true;
        if (m(e3)) throw this.getAsyncError();
      }
    }
    visitTick(e2) {
      let t2 = e2[e2.length - 1], { node: r2, visitors: s2 } = t2;
      if ("root" !== r2.type && "document" !== r2.type && !r2.parent) return void e2.pop();
      if (s2.length > 0 && t2.visitorIndex < s2.length) {
        let [e3, i3] = s2[t2.visitorIndex];
        t2.visitorIndex += 1, t2.visitorIndex === s2.length && (t2.visitors = [], t2.visitorIndex = 0), this.result.lastPlugin = e3;
        try {
          return i3(r2.toProxy(), this.helpers);
        } catch (e4) {
          throw this.handleError(e4, r2);
        }
      }
      if (0 !== t2.iterator) {
        let s3, i3 = t2.iterator;
        for (t2.descending && (t2.descending = false, r2.indexes[i3] += 1); s3 = r2.nodes[r2.indexes[i3]]; ) {
          if (!s3[u]) {
            s3[u] = true, t2.descending = true, e2.push(y(s3));
            return;
          }
          r2.indexes[i3] += 1;
        }
        t2.iterator = 0, delete r2.indexes[i3];
      }
      let i2 = t2.events;
      for (; t2.eventIndex < i2.length; ) {
        let e3 = i2[t2.eventIndex];
        if (t2.eventIndex += 1, 0 === e3) {
          r2.nodes && r2.nodes.length && (r2[u] = true, t2.iterator = r2.getIterator());
          return;
        }
        if (this.listeners[e3]) {
          t2.visitors = this.listeners[e3];
          return;
        }
      }
      e2.pop();
    }
    walkSync(e2) {
      e2[u] = true;
      let t2 = [{ eventIndex: 0, events: g(e2), iterator: 0, node: e2 }];
      for (; t2.length > 0; ) {
        let e3 = t2[t2.length - 1], r2 = e3.node;
        if (0 !== e3.iterator) {
          let s2, i2 = e3.iterator;
          e3.descending && (e3.descending = false, r2.indexes[i2] += 1);
          let n2 = false;
          for (; s2 = r2.nodes[r2.indexes[i2]]; ) {
            if (!s2[u]) {
              s2[u] = true, e3.descending = true, t2.push({ eventIndex: 0, events: g(s2), iterator: 0, node: s2 }), n2 = true;
              break;
            }
            r2.indexes[i2] += 1;
          }
          if (n2) continue;
          e3.iterator = 0, delete r2.indexes[i2];
        }
        if (e3.eventIndex < e3.events.length) {
          let s2 = e3.events[e3.eventIndex];
          if (e3.eventIndex += 1, 0 === s2) r2.nodes && r2.nodes.length && (e3.iterator = r2.getIterator());
          else {
            let e4 = this.listeners[s2];
            e4 && this.visitSync(e4, r2.toProxy()) && t2.pop();
          }
          continue;
        }
        t2.pop();
      }
    }
    warnings() {
      return this.sync().warnings();
    }
  }
  v.registerPostcss = (e2) => {
    x = e2;
  }, t.exports = v, v.default = v, a.registerLazyResult(v), i.registerLazyResult(v);
}, 1331, (e, t, r) => {
  "use strict";
  let s = { comma: (e2) => s.split(e2, [","], true), space: (e2) => s.split(e2, [" ", "\n", "	"]), split(e2, t2, r2) {
    if ("string" != typeof e2) return [];
    let s2 = [], i = "", n = false, o = 0, l = false, a = "", h = false, u = false;
    for (let c2 = 0; c2 < e2.length; c2++) {
      let p = e2[c2];
      if (u) {
        i += p, "*" === p && "/" === e2[c2 + 1] && (i += "/", c2 += 1, u = false);
        continue;
      }
      if (h) h = false;
      else if ("\\" === p) h = true;
      else if (l) p === a && (l = false);
      else if ('"' === p || "'" === p) l = true, a = p;
      else if ("/" === p && "*" === e2[c2 + 1]) {
        i += "/*", c2 += 1, u = true;
        continue;
      } else "(" === p ? o += 1 : ")" === p ? o > 0 && (o -= 1) : 0 === o && t2.includes(p) && (n = true);
      if (n) {
        let e3 = i.trim();
        (r2 || "" !== e3) && s2.push(e3), i = "", n = false;
      } else i += p;
    }
    let c = i.trim();
    return (r2 || "" !== c) && s2.push(c), s2;
  } };
  t.exports = s, s.default = s;
}, 586734, (e, t, r) => {
  "use strict";
  var s = e.i(221168);
  let { dirname: i, relative: n, resolve: o, sep: l } = {}, { SourceMapConsumer: a, SourceMapGenerator: h } = {}, { pathToFileURL: u } = e.r(561466), c = e.r(557742), p = !!(a && h), f = !!(i && o && n && l);
  t.exports = class {
    constructor(e2, t2, r2, s2) {
      this.stringify = e2, this.mapOpts = r2.map || {}, this.root = t2, this.opts = r2, this.css = s2, this.originalCSS = s2, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = /* @__PURE__ */ new Map(), this.memoizedPaths = /* @__PURE__ */ new Map(), this.memoizedURLs = /* @__PURE__ */ new Map();
    }
    addAnnotation() {
      let e2;
      e2 = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" == typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" == typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
      let t2 = "\n";
      this.css.includes("\r\n") && (t2 = "\r\n"), this.css += t2 + "/*# sourceMappingURL=" + e2 + " */";
    }
    applyPrevMaps() {
      for (let e2 of this.previous()) {
        let t2, r2 = this.toUrl(this.path(e2.file)), s2 = e2.root || i(e2.file);
        false === this.mapOpts.sourcesContent ? (t2 = new a(e2.text)).sourcesContent && (t2.sourcesContent = null) : t2 = e2.consumer(), this.map.applySourceMap(t2, r2, this.toUrl(this.path(s2)));
      }
    }
    clearAnnotation() {
      if (false !== this.mapOpts.annotation) {
        if (this.root) {
          let e2;
          for (let t2 = this.root.nodes.length - 1; t2 >= 0; t2--) "comment" === (e2 = this.root.nodes[t2]).type && e2.text.startsWith("# sourceMappingURL=") && this.root.removeChild(t2);
        } else if (this.css) {
          let e2, t2 = "/*# sourceMappingURL=", r2 = "", s2 = 0;
          for (; -1 !== (e2 = this.css.indexOf(t2, s2)); ) {
            let i2 = this.css.indexOf("*/", e2 + t2.length);
            if (-1 === i2) break;
            for (; e2 > s2 && "\n" === this.css[e2 - 1]; ) e2--;
            r2 += this.css.slice(s2, e2), s2 = i2 + 2;
          }
          s2 > 0 && (this.css = r2 + this.css.slice(s2));
        }
      }
    }
    generate() {
      if (this.clearAnnotation(), f && p && this.isMap()) return this.generateMap();
      {
        let e2 = "";
        return this.stringify(this.root, (t2) => {
          e2 += t2;
        }), [e2];
      }
    }
    generateMap() {
      if (this.root) this.generateString();
      else if (1 === this.previous().length) {
        let e2 = this.previous()[0].consumer();
        e2.file = this.outputFile(), this.map = h.fromSourceMap(e2, { ignoreInvalidMapping: true });
      } else this.map = new h({ file: this.outputFile(), ignoreInvalidMapping: true }), this.map.addMapping({ generated: { column: 0, line: 1 }, original: { column: 0, line: 1 }, source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>" });
      return (this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline()) ? [this.css] : [this.css, this.map];
    }
    generateString() {
      let e2, t2;
      this.css = "", this.map = new h({ file: this.outputFile(), ignoreInvalidMapping: true });
      let r2 = 1, s2 = 1, i2 = "<no source>", n2 = { generated: { column: 0, line: 0 }, original: { column: 0, line: 0 }, source: "" };
      this.stringify(this.root, (o2, l2, a2) => {
        if (this.css += o2, l2 && "end" !== a2 && (n2.generated.line = r2, n2.generated.column = s2 - 1, l2.source && l2.source.start ? (n2.source = this.sourcePath(l2), n2.original.line = l2.source.start.line, n2.original.column = l2.source.start.column - 1) : (n2.source = i2, n2.original.line = 1, n2.original.column = 0), this.map.addMapping(n2)), (t2 = o2.match(/\n/g)) ? (r2 += t2.length, e2 = o2.lastIndexOf("\n"), s2 = o2.length - e2) : s2 += o2.length, l2 && "start" !== a2) {
          let e3 = l2.parent || { raws: {} };
          (!("decl" === l2.type || "atrule" === l2.type && !l2.nodes) || l2 !== e3.last || e3.raws.semicolon) && (l2.source && l2.source.end ? (n2.source = this.sourcePath(l2), n2.original.line = l2.source.end.line, n2.original.column = l2.source.end.column - 1, n2.generated.line = r2, n2.generated.column = s2 - 2) : (n2.source = i2, n2.original.line = 1, n2.original.column = 0, n2.generated.line = r2, n2.generated.column = s2 - 1), this.map.addMapping(n2));
        }
      });
    }
    isAnnotation() {
      return !!this.isInline() || (void 0 !== this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((e2) => e2.annotation));
    }
    isInline() {
      if (void 0 !== this.mapOpts.inline) return this.mapOpts.inline;
      let e2 = this.mapOpts.annotation;
      return (void 0 === e2 || true === e2) && (!this.previous().length || this.previous().some((e3) => e3.inline));
    }
    isMap() {
      return void 0 !== this.opts.map ? !!this.opts.map : this.previous().length > 0;
    }
    isSourcesContent() {
      return void 0 !== this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((e2) => e2.withContent());
    }
    outputFile() {
      return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css";
    }
    path(e2) {
      if (this.mapOpts.absolute || 60 === e2.charCodeAt(0) || /^\w+:\/\//.test(e2)) return e2;
      let t2 = this.memoizedPaths.get(e2);
      if (t2) return t2;
      let r2 = this.opts.to ? i(this.opts.to) : ".";
      "string" == typeof this.mapOpts.annotation && (r2 = i(o(r2, this.mapOpts.annotation)));
      let s2 = n(r2, e2);
      return this.memoizedPaths.set(e2, s2), s2;
    }
    previous() {
      if (!this.previousMaps) if (this.previousMaps = [], this.root) this.root.walk((e2) => {
        if (e2.source && e2.source.input.map) {
          let t2 = e2.source.input.map;
          this.previousMaps.includes(t2) || this.previousMaps.push(t2);
        }
      });
      else {
        let e2 = new c(this.originalCSS, this.opts);
        e2.map && this.previousMaps.push(e2.map);
      }
      return this.previousMaps;
    }
    setSourcesContent() {
      let e2 = {};
      if (this.root) this.root.walk((t2) => {
        if (t2.source) {
          let r2 = t2.source.input.from;
          if (r2 && !e2[r2]) {
            e2[r2] = true;
            let s2 = this.usesFileUrls ? this.toFileUrl(r2) : this.toUrl(this.path(r2));
            this.map.setSourceContent(s2, t2.source.input.css);
          }
        }
      });
      else if (this.css) {
        let e3 = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
        this.map.setSourceContent(e3, this.css);
      }
    }
    sourcePath(e2) {
      return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(e2.source.input.from) : this.toUrl(this.path(e2.source.input.from));
    }
    toBase64(e2) {
      return s.Buffer.from(e2).toString("base64");
    }
    toFileUrl(e2) {
      let t2 = this.memoizedFileURLs.get(e2);
      if (t2) return t2;
      if (u) {
        let t3 = u(e2).toString();
        return this.memoizedFileURLs.set(e2, t3), t3;
      }
      throw Error("`map.absolute` option is not available in this PostCSS build");
    }
    toUrl(e2) {
      let t2 = this.memoizedURLs.get(e2);
      if (t2) return t2;
      "\\" === l && (e2 = e2.replace(/\\/g, "/"));
      let r2 = encodeURI(e2).replace(/[#?]/g, encodeURIComponent);
      return this.memoizedURLs.set(e2, r2), r2;
    }
  };
}, 464398, (e, t, r) => {
  "use strict";
  let s = e.r(586734), i = e.r(581394), n = e.r(931477), o = e.r(365997);
  e.r(273266);
  class l {
    get content() {
      return this.result.css;
    }
    get css() {
      return this.result.css;
    }
    get map() {
      return this.result.map;
    }
    get messages() {
      return [];
    }
    get opts() {
      return this.result.opts;
    }
    get processor() {
      return this.result.processor;
    }
    get root() {
      let e2;
      if (this._root) return this._root;
      try {
        e2 = i(this._css, this._opts);
      } catch (e3) {
        this.error = e3;
      }
      if (!this.error) return this._root = e2, e2;
      throw this.error;
    }
    get [Symbol.toStringTag]() {
      return "NoWorkResult";
    }
    constructor(e2, t2, r2) {
      t2 = t2.toString(), this.stringified = false, this._processor = e2, this._css = t2, this._opts = r2, this._map = void 0, this.result = new n(this._processor, void 0, this._opts), this.result.css = t2;
      let i2 = this;
      Object.defineProperty(this.result, "root", { get: () => i2.root });
      let l2 = new s(o, void 0, this._opts, t2);
      if (l2.isMap()) {
        let [e3, t3] = l2.generate();
        e3 && (this.result.css = e3), t3 && (this.result.map = t3);
      } else l2.clearAnnotation(), this.result.css = l2.css;
    }
    async() {
      return this.error ? Promise.reject(this.error) : Promise.resolve(this.result);
    }
    catch(e2) {
      return this.async().catch(e2);
    }
    finally(e2) {
      return this.async().then(e2, e2);
    }
    sync() {
      if (this.error) throw this.error;
      return this.result;
    }
    then(e2, t2) {
      return this.async().then(e2, t2);
    }
    toString() {
      return this._css;
    }
    warnings() {
      return [];
    }
  }
  t.exports = l, l.default = l;
}, 765244, (e, t, r) => {
  "use strict";
  let s = e.r(76522), i = e.r(542929), n = e.r(365997), { isClean: o, my: l } = e.r(64860);
  function a(e2, t2) {
    if (t2 && void 0 !== t2.offset) return t2.offset;
    let r2 = 1, s2 = 1, i2 = 0;
    for (let n2 = 0; n2 < e2.length; n2++) {
      if (s2 === t2.line && r2 === t2.column) {
        i2 = n2;
        break;
      }
      "\n" === e2[n2] ? (r2 = 1, s2 += 1) : r2 += 1;
    }
    return i2;
  }
  class h {
    get proxyOf() {
      return this;
    }
    constructor(e2 = {}) {
      for (let t2 of (this.raws = {}, this[o] = false, this[l] = true, Object.keys(e2))) if ("__proto__" !== t2) if ("nodes" === t2) for (let r2 of (this.nodes = [], e2[t2])) "function" == typeof r2.clone && r2.parent ? this.append(r2.clone()) : this.append(r2);
      else this[t2] = e2[t2];
    }
    addToError(e2) {
      if (e2.postcssNode = this, e2.stack && this.source && /\n\s{4}at /.test(e2.stack)) {
        let t2 = this.source;
        e2.stack = e2.stack.replace(/\n\s{4}at /, `$&${t2.input.from}:${t2.start.line}:${t2.start.column}$&`);
      }
      return e2;
    }
    after(e2) {
      return this.parent.insertAfter(this, e2), this;
    }
    assign(e2 = {}) {
      for (let t2 in e2) this[t2] = e2[t2];
      return this;
    }
    before(e2) {
      return this.parent.insertBefore(this, e2), this;
    }
    cleanRaws(e2) {
      delete this.raws.before, delete this.raws.after, e2 || delete this.raws.between;
    }
    clone(e2 = {}) {
      let t2 = (function(e3) {
        let t3 = new e3.constructor(), r2 = [[e3, t3, void 0]];
        for (; r2.length > 0; ) {
          let [e4, t4, s2] = r2.pop();
          for (let i2 in e4) {
            if (!Object.prototype.hasOwnProperty.call(e4, i2) || "proxyCache" === i2) continue;
            let n2 = e4[i2], o2 = typeof n2;
            if ("parent" === i2 && "object" === o2) s2 && (t4[i2] = s2);
            else if ("source" === i2) t4[i2] = n2;
            else if (Array.isArray(n2)) {
              let e5 = [];
              for (let s3 of (t4[i2] = e5, n2)) {
                let i3 = new s3.constructor();
                e5.push(i3), r2.push([s3, i3, t4]);
              }
            } else {
              if ("object" === o2 && null !== n2) {
                let e5 = new n2.constructor();
                r2.push([n2, e5, void 0]), n2 = e5;
              }
              t4[i2] = n2;
            }
          }
        }
        return t3;
      })(this);
      for (let r2 in e2) t2[r2] = e2[r2];
      return t2;
    }
    cloneAfter(e2 = {}) {
      let t2 = this.clone(e2);
      return this.parent.insertAfter(this, t2), t2;
    }
    cloneBefore(e2 = {}) {
      let t2 = this.clone(e2);
      return this.parent.insertBefore(this, t2), t2;
    }
    error(e2, t2 = {}) {
      if (this.source) {
        let { end: r2, start: s2 } = this.rangeBy(t2);
        return this.source.input.error(e2, { column: s2.column, line: s2.line }, { column: r2.column, line: r2.line }, t2);
      }
      return new s(e2);
    }
    getProxyProcessor() {
      return { get: (e2, t2) => "proxyOf" === t2 ? e2 : "root" === t2 ? () => e2.root().toProxy() : e2[t2], set: (e2, t2, r2) => e2[t2] === r2 || (e2[t2] = r2, ("prop" === t2 || "value" === t2 || "name" === t2 || "params" === t2 || "important" === t2 || "text" === t2) && e2.markDirty(), true) };
    }
    markClean() {
      this[o] = true;
    }
    markDirty() {
      if (this[o]) {
        this[o] = false;
        let e2 = this;
        for (; e2 = e2.parent; ) e2[o] = false;
      }
    }
    next() {
      if (!this.parent) return;
      let e2 = this.parent.index(this);
      return this.parent.nodes[e2 + 1];
    }
    positionBy(e2 = {}) {
      let t2 = "document" in this.source.input ? this.source.input.document : this.source.input.css, r2 = { column: this.source.start.column, line: this.source.start.line, offset: a(t2, this.source.start) };
      if (e2.index) r2 = this.positionInside(e2.index);
      else if (e2.word) {
        let s2 = t2.slice(a(t2, this.source.start), a(t2, this.source.end)).indexOf(e2.word);
        -1 !== s2 && (r2 = this.positionInside(s2));
      }
      return r2;
    }
    positionInside(e2) {
      let t2 = this.source.start.column, r2 = this.source.start.line, s2 = "document" in this.source.input ? this.source.input.document : this.source.input.css, i2 = a(s2, this.source.start), n2 = i2 + e2;
      for (let e3 = i2; e3 < n2; e3++) "\n" === s2[e3] ? (t2 = 1, r2 += 1) : t2 += 1;
      return { column: t2, line: r2, offset: n2 };
    }
    prev() {
      if (!this.parent) return;
      let e2 = this.parent.index(this);
      return this.parent.nodes[e2 - 1];
    }
    rangeBy(e2 = {}) {
      let t2 = "document" in this.source.input ? this.source.input.document : this.source.input.css, r2 = { column: this.source.start.column, line: this.source.start.line, offset: a(t2, this.source.start) }, s2 = this.source.end ? { column: this.source.end.column + 1, line: this.source.end.line, offset: "number" == typeof this.source.end.offset ? this.source.end.offset : a(t2, this.source.end) + 1 } : { column: r2.column + 1, line: r2.line, offset: r2.offset + 1 };
      if (e2.word) {
        let i2 = t2.slice(a(t2, this.source.start), a(t2, this.source.end)).indexOf(e2.word);
        -1 !== i2 && (r2 = this.positionInside(i2), s2 = this.positionInside(i2 + e2.word.length));
      } else e2.start ? r2 = { column: e2.start.column, line: e2.start.line, offset: a(t2, e2.start) } : "number" == typeof e2.index && (r2 = this.positionInside(e2.index)), e2.end ? s2 = { column: e2.end.column, line: e2.end.line, offset: a(t2, e2.end) } : "number" == typeof e2.endIndex ? s2 = this.positionInside(e2.endIndex) : "number" == typeof e2.index && (s2 = this.positionInside(e2.index + 1));
      return (s2.line < r2.line || s2.line === r2.line && s2.column <= r2.column) && (s2 = { column: r2.column + 1, line: r2.line, offset: r2.offset + 1 }), { end: s2, start: r2 };
    }
    raw(e2, t2) {
      return new i().raw(this, e2, t2);
    }
    remove() {
      return this.parent && this.parent.removeChild(this), this.parent = void 0, this;
    }
    replaceWith(...e2) {
      if (this.parent) {
        let t2 = this, r2 = false;
        for (let s2 of e2) s2 === this ? r2 = true : r2 ? (this.parent.insertAfter(t2, s2), t2 = s2) : this.parent.insertBefore(t2, s2);
        r2 || this.remove();
      }
      return this;
    }
    root() {
      let e2 = this;
      for (; e2.parent && "document" !== e2.parent.type; ) e2 = e2.parent;
      return e2;
    }
    toJSON(e2, t2) {
      let r2 = null == t2;
      t2 = t2 || /* @__PURE__ */ new Map();
      let s2 = [], i2 = [[this, s2, 0]];
      for (let e3 = 0; e3 < i2.length; e3++) {
        let [r3, s3, n3] = i2[e3], o2 = {};
        for (let e4 in s3[n3] = o2, r3) {
          if (!Object.prototype.hasOwnProperty.call(r3, e4) || "parent" === e4 || "proxyCache" === e4) continue;
          let s4 = r3[e4];
          if (Array.isArray(s4)) {
            let r4 = [];
            o2[e4] = r4;
            for (let e5 = 0; e5 < s4.length; e5++) {
              let n4 = s4[e5];
              "object" == typeof n4 && n4.toJSON ? n4.toJSON === h.prototype.toJSON ? i2.push([n4, r4, e5]) : r4[e5] = n4.toJSON(null, t2) : r4[e5] = n4;
            }
          } else if ("object" == typeof s4 && s4.toJSON) s4.toJSON === h.prototype.toJSON ? i2.push([s4, o2, e4]) : o2[e4] = s4.toJSON(null, t2);
          else if ("source" === e4) {
            if (null == s4) continue;
            let r4 = t2.get(s4.input);
            null == r4 && (r4 = t2.size, t2.set(s4.input, r4)), o2[e4] = { end: s4.end, inputId: r4, start: s4.start };
          } else o2[e4] = s4;
        }
      }
      let n2 = s2[0];
      return r2 && (n2.inputs = [...t2.keys()].map((e3) => e3.toJSON())), n2;
    }
    toProxy() {
      return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache;
    }
    toString(e2 = n) {
      e2.stringify && (e2 = e2.stringify);
      let t2 = "";
      return e2(this, (e3) => {
        t2 += e3;
      }), t2;
    }
    warn(e2, t2, r2 = {}) {
      let s2 = { node: this };
      for (let e3 in r2) s2[e3] = r2[e3];
      return e2.warn(t2, s2);
    }
  }
  t.exports = h, h.default = h;
}, 581394, (e, t, r) => {
  "use strict";
  let s = e.r(786848), i = e.r(557742), n = e.r(457886);
  function o(e2, t2) {
    let r2 = new n(new i(e2, t2));
    try {
      r2.parse();
    } catch (e3) {
      throw e3;
    }
    return r2.root;
  }
  t.exports = o, o.default = o, s.registerParse(o);
}, 457886, (e, t, r) => {
  "use strict";
  let s = e.r(399800), i = e.r(473215), n = e.r(533545), o = e.r(220463), l = e.r(561782), a = e.r(86219), h = { empty: true, space: true };
  function u(e2, t2, r2) {
    let s2 = "";
    for (let i2 = t2; i2 < r2; i2++) s2 += e2[i2][1];
    return s2;
  }
  t.exports = class {
    constructor(e2) {
      this.input = e2, this.root = new o(), this.current = this.root, this.spaces = "", this.semicolon = false, this.createTokenizer(), this.root.source = { input: e2, start: { column: 1, line: 1, offset: 0 } };
    }
    atrule(e2) {
      let t2, r2, i2, n2 = new s();
      n2.name = e2[1].slice(1), "" === n2.name && this.unnamedAtrule(n2, e2), this.init(n2, e2[2]);
      let o2 = false, l2 = false, a2 = [], h2 = [];
      for (; !this.tokenizer.endOfFile(); ) {
        if ("(" === (t2 = (e2 = this.tokenizer.nextToken())[0]) || "[" === t2 ? h2.push("(" === t2 ? ")" : "]") : "{" === t2 && h2.length > 0 ? h2.push("}") : t2 === h2[h2.length - 1] && h2.pop(), 0 === h2.length) if (";" === t2) {
          n2.source.end = this.getPosition(e2[2]), n2.source.end.offset++, this.semicolon = true;
          break;
        } else if ("{" === t2) {
          l2 = true;
          break;
        } else if ("}" === t2) {
          if (a2.length > 0) {
            for (i2 = a2.length - 1, r2 = a2[i2]; r2 && "space" === r2[0]; ) r2 = a2[--i2];
            r2 && (n2.source.end = this.getPosition(r2[3] || r2[2]), n2.source.end.offset++);
          }
          this.end(e2);
          break;
        } else a2.push(e2);
        else a2.push(e2);
        if (this.tokenizer.endOfFile()) {
          o2 = true;
          break;
        }
      }
      n2.raws.between = this.spacesAndCommentsFromEnd(a2), a2.length ? (n2.raws.afterName = this.spacesAndCommentsFromStart(a2), this.raw(n2, "params", a2), o2 && (e2 = a2[a2.length - 1], n2.source.end = this.getPosition(e2[3] || e2[2]), n2.source.end.offset++, this.spaces = n2.raws.between, n2.raws.between = "")) : (n2.raws.afterName = "", n2.params = ""), l2 && (n2.nodes = [], this.current = n2);
    }
    checkMissedSemicolon(e2) {
      let t2, r2 = this.colon(e2);
      if (false === r2) return;
      let s2 = 0;
      for (let i2 = r2 - 1; i2 >= 0 && ("space" === (t2 = e2[i2])[0] || 2 !== (s2 += 1)); i2--) ;
      throw this.input.error("Missed semicolon", "word" === t2[0] ? t2[3] + 1 : t2[2]);
    }
    colon(e2) {
      let t2, r2, s2 = 0;
      for (let [i2, n2] of e2.entries()) {
        if ("(" === (r2 = n2[0]) && (s2 += 1), ")" === r2 && (s2 -= 1), 0 === s2 && ":" === r2) if (t2) if ("word" === t2[0] && "progid" === t2[1]) continue;
        else return i2;
        else this.doubleColon(n2);
        t2 = n2;
      }
      return false;
    }
    comment(e2) {
      let t2 = new i();
      this.init(t2, e2[2]), t2.source.end = this.getPosition(e2[3] || e2[2]), t2.source.end.offset++;
      let r2 = e2[1].slice(2, -2);
      if (r2.trim()) {
        let e3 = r2.match(/^(\s*)([^]*\S)(\s*)$/);
        t2.text = e3[2], t2.raws.left = e3[1], t2.raws.right = e3[3];
      } else t2.text = "", t2.raws.left = r2, t2.raws.right = "";
    }
    createTokenizer() {
      this.tokenizer = a(this.input);
    }
    decl(e2, t2) {
      let r2, s2 = new n();
      this.init(s2, e2[0][2]);
      let i2 = e2[e2.length - 1];
      ";" === i2[0] && (this.semicolon = true, e2.pop()), s2.source.end = this.getPosition(i2[3] || i2[2] || (function(e3) {
        for (let t3 = e3.length - 1; t3 >= 0; t3--) {
          let r3 = e3[t3], s3 = r3[3] || r3[2];
          if (s3) return s3;
        }
      })(e2)), s2.source.end.offset++;
      let o2 = 0;
      for (; "word" !== e2[o2][0]; ) o2 === e2.length - 1 && this.unknownWord([e2[o2]]), o2++;
      s2.raws.before += u(e2, 0, o2), s2.source.start = this.getPosition(e2[o2][2]);
      let l2 = o2;
      for (; o2 < e2.length; ) {
        let t3 = e2[o2][0];
        if (":" === t3 || "space" === t3 || "comment" === t3) break;
        o2++;
      }
      s2.prop = u(e2, l2, o2);
      let a2 = o2;
      for (; o2 < e2.length && (r2 = e2[o2], o2++, ":" !== r2[0]); ) "word" === r2[0] && /\w/.test(r2[1]) && this.unknownWord([r2]);
      s2.raws.between = u(e2, a2, o2), ("_" === s2.prop[0] || "*" === s2.prop[0]) && (s2.raws.before += s2.prop[0], s2.prop = s2.prop.slice(1));
      let h2 = o2;
      for (; o2 < e2.length; ) {
        let t3 = e2[o2][0];
        if ("space" !== t3 && "comment" !== t3) break;
        o2++;
      }
      let c = e2.slice(h2, o2);
      e2 = e2.slice(o2), this.precheckMissedSemicolon(e2);
      for (let t3 = e2.length - 1; t3 >= 0; t3--) {
        if ("!important" === (r2 = e2[t3])[1].toLowerCase()) {
          s2.important = true;
          let r3 = this.stringFrom(e2, t3);
          " !important" !== (r3 = this.spacesFromEnd(e2) + r3) && (s2.raws.important = r3);
          break;
        }
        if ("important" === r2[1].toLowerCase()) {
          let r3 = e2.slice(0), i3 = "";
          for (let e3 = t3; e3 > 0; e3--) {
            let t4 = r3[e3][0];
            if (i3.trim().startsWith("!") && "space" !== t4) break;
            i3 = r3.pop()[1] + i3;
          }
          i3.trim().startsWith("!") && (s2.important = true, s2.raws.important = i3, e2 = r3);
        }
        if ("space" !== r2[0] && "comment" !== r2[0]) break;
      }
      e2.some((e3) => "space" !== e3[0] && "comment" !== e3[0]) && (s2.raws.between += c.map((e3) => e3[1]).join(""), c = []), this.raw(s2, "value", c.concat(e2), t2), s2.value.includes(":") && !t2 && this.checkMissedSemicolon(e2);
    }
    doubleColon(e2) {
      throw this.input.error("Double colon", { offset: e2[2] }, { offset: e2[2] + e2[1].length });
    }
    emptyRule(e2) {
      let t2 = new l();
      this.init(t2, e2[2]), t2.selector = "", t2.raws.between = "", this.current = t2;
    }
    end(e2) {
      this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = false, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.getPosition(e2[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(e2);
    }
    endFile() {
      this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.getPosition(this.tokenizer.position());
    }
    freeSemicolon(e2) {
      if (this.spaces += e2[1], this.current.nodes) {
        let t2 = this.current.nodes[this.current.nodes.length - 1];
        t2 && "rule" === t2.type && !t2.raws.ownSemicolon && (t2.raws.ownSemicolon = this.spaces, this.spaces = "", t2.source.end = this.getPosition(e2[2]), t2.source.end.offset++);
      }
    }
    getPosition(e2) {
      let t2 = this.input.fromOffset(e2);
      return { column: t2.col, line: t2.line, offset: e2 };
    }
    init(e2, t2) {
      this.current.push(e2), e2.source = { input: this.input, start: this.getPosition(t2) }, e2.raws.before = this.spaces, this.spaces = "", "comment" !== e2.type && (this.semicolon = false);
    }
    other(e2) {
      let t2 = false, r2 = null, s2 = false, i2 = null, n2 = [], o2 = e2[1].startsWith("--"), l2 = [], a2 = e2;
      for (; a2; ) {
        if (r2 = a2[0], l2.push(a2), "(" === r2 || "[" === r2) i2 || (i2 = a2), n2.push("(" === r2 ? ")" : "]");
        else if (o2 && s2 && "{" === r2) i2 || (i2 = a2), n2.push("}");
        else if (0 === n2.length) if (";" === r2) if (s2) return void this.decl(l2, o2);
        else break;
        else if ("{" === r2) return void this.rule(l2);
        else if ("}" === r2) {
          this.tokenizer.back(l2.pop()), t2 = true;
          break;
        } else ":" === r2 && (s2 = true);
        else r2 === n2[n2.length - 1] && (n2.pop(), 0 === n2.length && (i2 = null));
        a2 = this.tokenizer.nextToken();
      }
      if (this.tokenizer.endOfFile() && (t2 = true), n2.length > 0 && this.unclosedBracket(i2), t2 && s2) {
        if (!o2) for (; l2.length && ("space" === (a2 = l2[l2.length - 1][0]) || "comment" === a2); ) this.tokenizer.back(l2.pop());
        this.decl(l2, o2);
      } else this.unknownWord(l2);
    }
    parse() {
      let e2;
      for (; !this.tokenizer.endOfFile(); ) switch ((e2 = this.tokenizer.nextToken())[0]) {
        case "space":
          this.spaces += e2[1];
          break;
        case ";":
          this.freeSemicolon(e2);
          break;
        case "}":
          this.end(e2);
          break;
        case "comment":
          this.comment(e2);
          break;
        case "at-word":
          this.atrule(e2);
          break;
        case "{":
          this.emptyRule(e2);
          break;
        default:
          this.other(e2);
      }
      this.endFile();
    }
    precheckMissedSemicolon() {
    }
    raw(e2, t2, r2, s2) {
      let i2, n2, o2, l2, a2 = r2.length, u2 = "", c = "", p = true;
      for (let e3 = 0; e3 < a2; e3 += 1) "space" !== (n2 = (i2 = r2[e3])[0]) || e3 !== a2 - 1 || s2 ? "comment" === n2 ? (l2 = r2[e3 - 1] ? r2[e3 - 1][0] : "empty", o2 = r2[e3 + 1] ? r2[e3 + 1][0] : "empty", h[l2] || h[o2] || "," === c ? p = false : (u2 += i2[1], c = i2[1].slice(-1))) : (u2 += i2[1], c = i2[1].slice(-1)) : p = false;
      if (!p) {
        let s3 = r2.reduce((e3, t3) => e3 + t3[1], "");
        e2.raws[t2] = { raw: s3, value: u2 };
      }
      e2[t2] = u2;
    }
    rule(e2) {
      e2.pop();
      let t2 = new l();
      this.init(t2, e2[0][2]), t2.raws.between = this.spacesAndCommentsFromEnd(e2), this.raw(t2, "selector", e2), this.current = t2;
    }
    spacesAndCommentsFromEnd(e2) {
      let t2, r2 = "";
      for (; e2.length && ("space" === (t2 = e2[e2.length - 1][0]) || "comment" === t2); ) r2 = e2.pop()[1] + r2;
      return r2;
    }
    spacesAndCommentsFromStart(e2) {
      let t2, r2 = "";
      for (; e2.length && ("space" === (t2 = e2[0][0]) || "comment" === t2); ) r2 += e2.shift()[1];
      return r2;
    }
    spacesFromEnd(e2) {
      let t2 = "";
      for (; e2.length && "space" === e2[e2.length - 1][0]; ) t2 = e2.pop()[1] + t2;
      return t2;
    }
    stringFrom(e2, t2) {
      let r2 = "";
      for (let s2 = t2; s2 < e2.length; s2++) r2 += e2[s2][1];
      return e2.splice(t2, e2.length - t2), r2;
    }
    unclosedBlock() {
      let e2 = this.current.source.start;
      throw this.input.error("Unclosed block", e2.line, e2.column);
    }
    unclosedBracket(e2) {
      throw this.input.error("Unclosed bracket", { offset: e2[2] }, { offset: e2[2] + 1 });
    }
    unexpectedClose(e2) {
      throw this.input.error("Unexpected }", { offset: e2[2] }, { offset: e2[2] + 1 });
    }
    unknownWord(e2) {
      throw this.input.error("Unknown word " + e2[0][1], { offset: e2[0][2] }, { offset: e2[0][2] + e2[0][1].length });
    }
    unnamedAtrule(e2, t2) {
      throw this.input.error("At-rule without name", { offset: t2[2] }, { offset: t2[2] + t2[1].length });
    }
  };
}, 532926, (e, t, r) => {
  "use strict";
  var s = e.i(350461);
  let i = e.r(399800), n = e.r(473215), o = e.r(786848), l = e.r(76522), a = e.r(533545), h = e.r(297738), u = e.r(233203), c = e.r(557742), p = e.r(156977), f = e.r(1331), d = e.r(765244), m = e.r(581394), g = e.r(48379), y = e.r(931477), w = e.r(220463), x = e.r(561782), v = e.r(365997), b = e.r(839536);
  function k(...e2) {
    return 1 === e2.length && Array.isArray(e2[0]) && (e2 = e2[0]), new g(e2);
  }
  k.plugin = function(e2, t2) {
    let r2, i2 = false;
    function n2(...r3) {
      console && console.warn && !i2 && (i2 = true, console.warn(e2 + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), s.default.env.LANG && s.default.env.LANG.startsWith("zh") && console.warn(e2 + ": \u91CC\u9762 postcss.plugin \u88AB\u5F03\u7528. \u8FC1\u79FB\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
      let o2 = t2(...r3);
      return o2.postcssPlugin = e2, o2.postcssVersion = new g().version, o2;
    }
    return Object.defineProperty(n2, "postcss", { get: () => (r2 || (r2 = n2()), r2) }), n2.process = function(e3, t3, r3) {
      return k([n2(r3)]).process(e3, t3);
    }, n2;
  }, k.stringify = v, k.parse = m, k.fromJSON = u, k.list = f, k.comment = (e2) => new n(e2), k.atRule = (e2) => new i(e2), k.decl = (e2) => new a(e2), k.rule = (e2) => new x(e2), k.root = (e2) => new w(e2), k.document = (e2) => new h(e2), k.CssSyntaxError = l, k.Declaration = a, k.Container = o, k.Processor = g, k.Document = h, k.Comment = n, k.Warning = b, k.AtRule = i, k.Result = y, k.Input = c, k.Rule = x, k.Root = w, k.Node = d, p.registerPostcss(k), t.exports = k, k.default = k;
}, 203600, (e, t, r) => {
  "use strict";
  var s = e.i(221168);
  let { existsSync: i, readFileSync: n, realpathSync: o } = {}, { dirname: l, isAbsolute: a, join: h, relative: u, sep: c } = {}, { SourceMapConsumer: p, SourceMapGenerator: f } = {};
  function d(e2) {
    try {
      return o(e2);
    } catch {
      return e2;
    }
  }
  class m {
    constructor(e2, t2) {
      if (false === t2.map) return;
      t2.unsafeMap && (this.unsafeMap = true), this.loadAnnotation(e2), this.inline = this.startWith(this.annotation, "data:");
      let r2 = t2.map ? t2.map.prev : void 0, s2 = this.loadMap(t2.from, r2);
      !this.mapFile && t2.from && (this.mapFile = t2.from), this.mapFile && (this.root = l(this.mapFile)), s2 && (this.text = s2);
    }
    consumer() {
      return this.consumerCache || (this.consumerCache = new p(this.json || this.text)), this.consumerCache;
    }
    decodeInline(e2) {
      let t2 = e2.match(/^data:application\/json;charset=utf-?8,/) || e2.match(/^data:application\/json,/);
      if (t2) return decodeURIComponent(e2.substr(t2[0].length));
      let r2 = e2.match(/^data:application\/json;charset=utf-?8;base64,/) || e2.match(/^data:application\/json;base64,/);
      if (r2) {
        var i2;
        return i2 = e2.substr(r2[0].length), s.Buffer.from(i2, "base64").toString();
      }
      let n2 = e2.slice(22);
      throw Error("Unsupported source map encoding " + (n2 = n2.slice(0, n2.indexOf(","))));
    }
    getAnnotationURL(e2) {
      return e2.replace(/^\/\*\s*# sourceMappingURL=/, "").trim();
    }
    isMap(e2) {
      return "object" == typeof e2 && ("string" == typeof e2.mappings || "string" == typeof e2._mappings || Array.isArray(e2.sections));
    }
    loadAnnotation(e2) {
      let t2 = e2.match(/\/\*\s*# sourceMappingURL=/g);
      if (!t2) return;
      let r2 = e2.lastIndexOf(t2.pop()), s2 = e2.indexOf("*/", r2);
      r2 > -1 && s2 > -1 && (this.annotation = this.getAnnotationURL(e2.substring(r2, s2)));
    }
    loadFile(e2, t2, r2) {
      if (!r2 && !this.unsafeMap) {
        if (!/\.map$/i.test(e2) || !t2) return;
        let r3 = u(d(l(t2)), d(e2));
        if (".." === r3 || r3.startsWith(".." + c) || a(r3)) return;
      }
      if (this.root = l(e2), i(e2)) return this.mapFile = e2, n(e2, "utf-8").toString().trim();
    }
    loadMap(e2, t2) {
      if (false === t2) return false;
      if (t2) if ("string" == typeof t2) return t2;
      else if ("function" == typeof t2) {
        let r2 = t2(e2);
        if (r2) {
          let t3 = this.loadFile(r2, e2, true);
          if (!t3) throw Error("Unable to load previous source map: " + r2.toString());
          return t3;
        }
      } else if (t2 instanceof p) return f.fromSourceMap(t2).toString();
      else if (t2 instanceof f) return t2.toString();
      else if (this.isMap(t2)) return JSON.stringify(t2);
      else throw Error("Unsupported previous source map format: " + t2.toString());
      else if (this.inline) return this.decodeInline(this.annotation);
      else if (this.annotation) {
        let t3 = this.annotation;
        e2 && (t3 = h(l(e2), t3));
        let r2 = this.loadFile(t3, e2, false);
        if (r2) try {
          this.json = JSON.parse(r2.replace(/^\)]}'[^\n]*\n/, ""));
        } catch {
          return;
        }
        return r2;
      }
    }
    startWith(e2, t2) {
      return !!e2 && e2.substr(0, t2.length) === t2;
    }
    withContent() {
      return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0);
    }
  }
  t.exports = m, m.default = m;
}, 48379, (e, t, r) => {
  "use strict";
  let s = e.r(297738), i = e.r(156977), n = e.r(464398), o = e.r(220463);
  class l {
    constructor(e2 = []) {
      this.version = "8.5.31", this.plugins = this.normalize(e2);
    }
    normalize(e2) {
      let t2 = [];
      for (let r2 of e2) if (true === r2.postcss ? r2 = r2() : r2.postcss && (r2 = r2.postcss), "object" == typeof r2 && Array.isArray(r2.plugins)) t2 = t2.concat(r2.plugins);
      else if ("object" == typeof r2 && r2.postcssPlugin) t2.push(r2);
      else if ("function" == typeof r2) t2.push(r2);
      else if ("object" == typeof r2 && (r2.parse || r2.stringify)) ;
      else throw Error(r2 + " is not a PostCSS plugin");
      return t2;
    }
    process(e2, t2 = {}) {
      return this.plugins.length || t2.parser || t2.stringifier || t2.syntax ? new i(this, e2, t2) : new n(this, e2, t2);
    }
    use(e2) {
      return this.plugins = this.plugins.concat(this.normalize([e2])), this;
    }
  }
  t.exports = l, l.default = l, o.registerProcessor(l), s.registerProcessor(l);
}, 931477, (e, t, r) => {
  "use strict";
  let s = e.r(839536);
  class i {
    get content() {
      return this.css;
    }
    constructor(e2, t2, r2) {
      this.processor = e2, this.messages = [], this.root = t2, this.opts = r2, this.css = "", this.map = void 0;
    }
    toString() {
      return this.css;
    }
    warn(e2, t2 = {}) {
      !t2.plugin && this.lastPlugin && this.lastPlugin.postcssPlugin && (t2.plugin = this.lastPlugin.postcssPlugin);
      let r2 = new s(e2, t2);
      return this.messages.push(r2), r2;
    }
    warnings() {
      return this.messages.filter((e2) => "warning" === e2.type);
    }
  }
  t.exports = i, i.default = i;
}, 220463, (e, t, r) => {
  "use strict";
  let s, i, n = e.r(786848);
  class o extends n {
    constructor(e2) {
      super(e2), this.type = "root", this.nodes || (this.nodes = []);
    }
    normalize(e2, t2, r2) {
      let s2 = /* @__PURE__ */ new Set();
      for (let t3 of Array.isArray(e2) ? e2 : [e2]) t3 && "object" == typeof t3 && !t3.parent && t3.raws && void 0 !== t3.raws.before && s2.add(t3.raws);
      let i2 = super.normalize(e2);
      if (t2) {
        if ("prepend" === r2) this.nodes.length > 1 ? t2.raws.before = this.nodes[1].raws.before : delete t2.raws.before;
        else if (this.first !== t2) for (let e3 of i2) s2.has(e3.raws) || (e3.raws.before = t2.raws.before);
      }
      return i2;
    }
    removeChild(e2, t2) {
      let r2 = this.index(e2);
      return !t2 && 0 === r2 && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[r2].raws.before), super.removeChild(e2);
    }
    toResult(e2 = {}) {
      return new s(new i(), this, e2).stringify();
    }
  }
  o.registerLazyResult = (e2) => {
    s = e2;
  }, o.registerProcessor = (e2) => {
    i = e2;
  }, t.exports = o, o.default = o, n.registerRoot(o);
}, 561782, (e, t, r) => {
  "use strict";
  let s = e.r(786848), i = e.r(1331);
  class n extends s {
    get selectors() {
      return i.comma(this.selector);
    }
    set selectors(e2) {
      let t2 = this.selector ? this.selector.match(/,\s*/) : null, r2 = t2 ? t2[0] : "," + this.raw("between", "beforeOpen");
      this.selector = e2.join(r2);
    }
    constructor(e2) {
      super(e2), this.type = "rule", this.nodes || (this.nodes = []);
    }
  }
  t.exports = n, n.default = n, s.registerRule(n);
}, 542929, (e, t, r) => {
  "use strict";
  let s = /[\t\n\f\r "#'()/;[\\\]{}]/, i = { after: "\n", beforeClose: "\n", beforeComment: "\n", beforeDecl: "\n", beforeOpen: " ", beforeRule: "\n", colon: ": ", commentLeft: " ", commentRight: " ", emptyBody: "", indent: "    ", semicolon: false };
  function n(e2, t2) {
    let r2 = "@" + t2.name, i2 = t2.params ? e2.rawValue(t2, "params") : "", n2 = t2.raws.afterName;
    return void 0 === n2 ? n2 = i2 ? " " : "" : "" === n2 && i2 && !s.test(i2[0]) && (n2 = " "), r2 + n2 + i2;
  }
  function o(e2, t2, r2) {
    let s2 = r2.nodes, i2 = s2.length - 1;
    for (; i2 > 0 && "comment" === s2[i2].type; ) i2 -= 1;
    let n2 = e2.raw(r2, "semicolon"), o2 = "document" === r2.type;
    for (let e3 = s2.length - 1; e3 >= 0; e3--) {
      let r3 = s2[e3], l2 = i2 !== e3 || n2;
      !l2 && e3 < s2.length - 1 && ("atrule" === r3.type && !r3.nodes || "decl" === r3.type && (function(e4) {
        if (!e4.prop.startsWith("--")) return false;
        let t3 = e4.raws.before;
        return void 0 === t3 || !/[^\s;]$/.test(t3);
      })(r3)) && (l2 = true), t2.push({ document: o2, node: r3, semicolon: l2 });
    }
  }
  function l(e2, t2, r2, s2) {
    let i2 = e2.raw(r2, "between", "beforeOpen");
    e2.builder(s2 + i2 + "{", r2, "start");
    let n2 = r2.nodes && r2.nodes.length, l2 = () => {
      let t3 = n2 ? e2.raw(r2, "after") : e2.raw(r2, "after", "emptyBody");
      t3 && e2.builder(t3), e2.builder("}", r2, "end"), "rule" === r2.type && r2.raws.ownSemicolon && e2.builder(r2.raws.ownSemicolon, r2, "end");
    };
    n2 ? (t2.push(l2), o(e2, t2, r2)) : l2();
  }
  class a {
    constructor(e2) {
      this.builder = e2;
    }
    atrule(e2, t2) {
      let r2 = n(this, e2);
      if (e2.nodes) this.block(e2, r2);
      else {
        let s2 = (e2.raws.between || "") + (t2 ? ";" : "");
        this.builder(r2 + s2, e2);
      }
    }
    beforeAfter(e2, t2) {
      let r2;
      r2 = "decl" === e2.type ? this.raw(e2, null, "beforeDecl") : "comment" === e2.type ? this.raw(e2, null, "beforeComment") : "before" === t2 ? this.raw(e2, null, "beforeRule") : this.raw(e2, null, "beforeClose");
      let s2 = e2.parent, i2 = 0;
      for (; s2 && "root" !== s2.type; ) i2 += 1, s2 = s2.parent;
      if (r2.includes("\n")) {
        let t3 = this.raw(e2, null, "indent");
        if (t3.length) for (let e3 = 0; e3 < i2; e3++) r2 += t3;
      }
      return r2;
    }
    block(e2, t2) {
      let r2, s2 = this.raw(e2, "between", "beforeOpen");
      this.builder(t2 + s2 + "{", e2, "start"), e2.nodes && e2.nodes.length ? (this.body(e2), r2 = this.raw(e2, "after")) : r2 = this.raw(e2, "after", "emptyBody"), r2 && this.builder(r2), this.builder("}", e2, "end");
    }
    body(e2) {
      let t2 = a.prototype, r2 = ["atrule", "block", "body", "rule", "stringify"].every((e3) => this[e3] === t2[e3]), s2 = [];
      for (o(this, s2, e2); s2.length > 0; ) {
        let e3 = s2.pop();
        if ("function" == typeof e3) {
          e3();
          continue;
        }
        let t3 = e3.node, i2 = this.raw(t3, "before");
        i2 && this.builder(i2), r2 && "rule" === t3.type ? l(this, s2, t3, this.rawValue(t3, "selector")) : r2 && "atrule" === t3.type && t3.nodes ? l(this, s2, t3, n(this, t3)) : this.stringify(t3, e3.semicolon);
      }
    }
    comment(e2) {
      let t2 = this.raw(e2, "left", "commentLeft"), r2 = this.raw(e2, "right", "commentRight");
      this.builder("/*" + t2 + e2.text + r2 + "*/", e2);
    }
    decl(e2, t2) {
      let r2 = e2.raws, s2 = this.raw(e2, "between", "colon"), i2 = e2.prop + s2 + this.rawValue(e2, "value");
      e2.important && (i2 += r2.important || " !important"), t2 && (i2 += ";"), this.builder(i2, e2);
    }
    document(e2) {
      this.body(e2);
    }
    raw(e2, t2, r2) {
      let s2;
      if (r2 || (r2 = t2), t2 && void 0 !== (s2 = e2.raws[t2])) return s2;
      let n2 = e2.parent;
      if ("before" === r2 && (!n2 || "root" === n2.type && n2.first === e2 || n2 && "document" === n2.type)) return "";
      if (!n2) return i[r2];
      let o2 = e2.root(), l2 = o2.rawCache || (o2.rawCache = {});
      if (void 0 !== l2[r2]) return l2[r2];
      if ("before" === r2 || "after" === r2) return this.beforeAfter(e2, r2);
      {
        var a2;
        let i2 = "raw" + ((a2 = r2)[0].toUpperCase() + a2.slice(1));
        this[i2] ? s2 = this[i2](o2, e2) : o2.walk((e3) => {
          if (void 0 !== (s2 = e3.raws[t2])) return false;
        });
      }
      return void 0 === s2 && (s2 = i[r2]), l2[r2] = s2, s2;
    }
    rawBeforeClose(e2) {
      let t2;
      return e2.walk((e3) => {
        if (e3.nodes && e3.nodes.length > 0 && void 0 !== e3.raws.after) return (t2 = e3.raws.after).includes("\n") && (t2 = t2.replace(/[^\n]+$/, "")), false;
      }), t2 && (t2 = t2.replace(/\S/g, "")), t2;
    }
    rawBeforeComment(e2, t2) {
      let r2;
      return e2.walkComments((e3) => {
        if (void 0 !== e3.raws.before) return (r2 = e3.raws.before).includes("\n") && (r2 = r2.replace(/[^\n]+$/, "")), false;
      }), void 0 === r2 ? r2 = this.raw(t2, null, "beforeDecl") : r2 && (r2 = r2.replace(/\S/g, "")), r2;
    }
    rawBeforeDecl(e2, t2) {
      let r2;
      return e2.walkDecls((e3) => {
        if (void 0 !== e3.raws.before) return (r2 = e3.raws.before).includes("\n") && (r2 = r2.replace(/[^\n]+$/, "")), false;
      }), void 0 === r2 ? r2 = this.raw(t2, null, "beforeRule") : r2 && (r2 = r2.replace(/\S/g, "")), r2;
    }
    rawBeforeOpen(e2) {
      let t2;
      return e2.walk((e3) => {
        if ("decl" !== e3.type && void 0 !== (t2 = e3.raws.between)) return false;
      }), t2;
    }
    rawBeforeRule(e2) {
      let t2;
      return e2.walk((r2) => {
        if (r2.nodes && (r2.parent !== e2 || e2.first !== r2) && void 0 !== r2.raws.before) return (t2 = r2.raws.before).includes("\n") && (t2 = t2.replace(/[^\n]+$/, "")), false;
      }), t2 && (t2 = t2.replace(/\S/g, "")), t2;
    }
    rawColon(e2) {
      let t2;
      return e2.walkDecls((e3) => {
        if (void 0 !== e3.raws.between) return t2 = e3.raws.between.replace(/[^\s:]/g, ""), false;
      }), t2;
    }
    rawEmptyBody(e2) {
      let t2;
      return e2.walk((e3) => {
        if (e3.nodes && 0 === e3.nodes.length && void 0 !== (t2 = e3.raws.after)) return false;
      }), t2;
    }
    rawIndent(e2) {
      let t2;
      return e2.raws.indent ? e2.raws.indent : (e2.walk((r2) => {
        let s2 = r2.parent;
        if (s2 && s2 !== e2 && s2.parent && s2.parent === e2 && void 0 !== r2.raws.before) {
          let e3 = r2.raws.before.split("\n");
          return t2 = (t2 = e3[e3.length - 1]).replace(/\S/g, ""), false;
        }
      }), t2);
    }
    rawSemicolon(e2) {
      let t2;
      return e2.walk((e3) => {
        if (e3.nodes && e3.nodes.length && "decl" === e3.last.type && void 0 !== (t2 = e3.raws.semicolon)) return false;
      }), t2;
    }
    rawValue(e2, t2) {
      let r2 = e2[t2], s2 = e2.raws[t2];
      return s2 && s2.value === r2 ? s2.raw : r2;
    }
    root(e2) {
      !(e2.parent && "document" === e2.parent.type) && e2.source && e2.source.input.hasBOM && this.builder("\uFEFF", e2, "start"), this.body(e2), e2.raws.after && this.builder(e2.raws.after);
    }
    rule(e2) {
      this.block(e2, this.rawValue(e2, "selector")), e2.raws.ownSemicolon && this.builder(e2.raws.ownSemicolon, e2, "end");
    }
    stringify(e2, t2) {
      if (!this[e2.type]) throw Error("Unknown AST node type " + e2.type + ". Maybe you need to change PostCSS stringifier.");
      this[e2.type](e2, t2);
    }
  }
  t.exports = a, a.default = a;
}, 365997, (e, t, r) => {
  "use strict";
  let s = e.r(542929), i = /(<)(\/?style\b)/gi, n = /(<)(!--)/g;
  class o extends s {
    escapeHTML(e2) {
      var t2;
      let r2, s2, o2 = this.builder;
      if (this.builder = (e3, t3, i2) => {
        r2 ? (s2 += e3, r2.push(e3, t3, i2)) : e3.includes("<") ? (s2 = e3, r2 = [e3, t3, i2]) : o2(e3, t3, i2);
      }, e2(), this.builder = o2, !r2) return;
      let l2 = (t2 = s2).includes("<") ? t2.replace(i, "\\3c $2").replace(n, "\\3c $2") : t2;
      if (l2 === s2) for (let e3 = 0; e3 < r2.length; e3 += 3) o2(r2[e3], r2[e3 + 1], r2[e3 + 2]);
      else {
        let e3 = (function(e4, t3, r3) {
          let s3 = [], i2 = 0, n2 = 0;
          for (let o3 = 0; o3 < e4.length; o3 += 3) {
            let l3 = n2, a = i2 + e4[o3].length;
            for (; i2 < a; ) t3[i2] === r3[n2] ? (i2 += 1, n2 += 1) : (i2 += 1, n2 += 4);
            s3.push(r3.slice(l3, n2));
          }
          return s3;
        })(r2, s2, l2);
        for (let t3 = 0; t3 < r2.length; t3 += 3) o2(e3[t3 / 3], r2[t3 + 1], r2[t3 + 2]);
      }
    }
    root(e2) {
      e2.parent && "document" === e2.parent.type ? (this.escapeHTML(() => this.body(e2)), e2.raws.after && this.builder(e2.raws.after)) : this.escapeHTML(() => super.root(e2));
    }
  }
  function l(e2, t2) {
    let r2 = new o(t2);
    "root" === e2.type || "document" === e2.type ? r2.stringify(e2) : r2.escapeHTML(() => r2.stringify(e2));
  }
  t.exports = l, l.default = l;
}, 64860, (e, t, r) => {
  "use strict";
  t.exports.isClean = /* @__PURE__ */ Symbol("isClean"), t.exports.my = /* @__PURE__ */ Symbol("my");
}, 86219, (e, t, r) => {
  "use strict";
  let s = /[\t\n\f\r "#'()/;[\\\]{}]/g, i = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g, n = /.[\r\n"'(/\\]/, o = /[\da-f]/i;
  t.exports = function(e2, t2 = {}) {
    let r2, l, a, h, u, c, p, f, d, m, g = e2.css.valueOf(), y = t2.ignoreErrors, w = g.length, x = 0, v = [], b = [], k = -1;
    function C(t3) {
      throw e2.error("Unclosed " + t3, x);
    }
    return { back: function(e3) {
      b.push(e3);
    }, endOfFile: function() {
      return 0 === b.length && x >= w;
    }, nextToken: function(e3) {
      if (b.length) return b.pop();
      if (x >= w) return;
      let t3 = !!e3 && e3.ignoreUnclosed;
      switch (r2 = g.charCodeAt(x)) {
        case 10:
        case 32:
        case 9:
        case 13:
        case 12:
          h = x;
          do
            h += 1, r2 = g.charCodeAt(h);
          while (32 === r2 || 10 === r2 || 9 === r2 || 13 === r2 || 12 === r2);
          c = ["space", g.slice(x, h)], x = h - 1;
          break;
        case 91:
        case 93:
        case 123:
        case 125:
        case 58:
        case 59:
        case 41: {
          let e4 = String.fromCharCode(r2);
          c = [e4, e4, x];
          break;
        }
        case 40:
          if (m = v.length ? v.pop()[1] : "", d = g.charCodeAt(x + 1), "url" === m && 39 !== d && 34 !== d && 32 !== d && 10 !== d && 9 !== d && 12 !== d && 13 !== d) {
            h = x;
            do {
              if (p = false, -1 === (h = g.indexOf(")", h + 1))) if (y || t3) {
                h = x;
                break;
              } else C("bracket");
              for (f = h; 92 === g.charCodeAt(f - 1); ) f -= 1, p = !p;
            } while (p);
            c = ["brackets", g.slice(x, h + 1), x, h], x = h;
          } else x <= k ? c = ["(", "(", x] : (h = g.indexOf(")", x + 1), l = g.slice(x, h + 1), -1 === h || n.test(l) ? (k = -1 === h ? w : h, c = ["(", "(", x]) : (c = ["brackets", l, x, h], x = h));
          break;
        case 39:
        case 34:
          u = 39 === r2 ? "'" : '"', h = x;
          do {
            if (p = false, -1 === (h = g.indexOf(u, h + 1))) if (y || t3) {
              h = x + 1;
              break;
            } else C("string");
            for (f = h; 92 === g.charCodeAt(f - 1); ) f -= 1, p = !p;
          } while (p);
          c = ["string", g.slice(x, h + 1), x, h], x = h;
          break;
        case 64:
          s.lastIndex = x + 1, s.test(g), h = 0 === s.lastIndex ? g.length - 1 : s.lastIndex - 2, c = ["at-word", g.slice(x, h + 1), x, h], x = h;
          break;
        case 92:
          for (h = x, a = true; 92 === g.charCodeAt(h + 1); ) h += 1, a = !a;
          if (r2 = g.charCodeAt(h + 1), a && 47 !== r2 && 32 !== r2 && 10 !== r2 && 9 !== r2 && 13 !== r2 && 12 !== r2 && (h += 1, o.test(g.charAt(h)))) {
            for (; o.test(g.charAt(h + 1)); ) h += 1;
            32 === g.charCodeAt(h + 1) && (h += 1);
          }
          c = ["word", g.slice(x, h + 1), x, h], x = h;
          break;
        default:
          47 === r2 && 42 === g.charCodeAt(x + 1) ? (0 === (h = g.indexOf("*/", x + 2) + 1) && (y || t3 ? h = g.length : C("comment")), c = ["comment", g.slice(x, h + 1), x, h]) : (i.lastIndex = x + 1, i.test(g), h = 0 === i.lastIndex ? g.length - 1 : i.lastIndex - 2, c = ["word", g.slice(x, h + 1), x, h], v.push(c)), x = h;
      }
      return x++, c;
    }, position: function() {
      return x;
    } };
  };
}, 273266, (e, t, r) => {
  "use strict";
  let s = {};
  t.exports = function(e2) {
    !s[e2] && (s[e2] = true, "u" > typeof console && console.warn && console.warn(e2));
  };
}, 839536, (e, t, r) => {
  "use strict";
  let s = e.r(786848), { my: i } = e.r(64860);
  class n {
    constructor(e2, t2 = {}) {
      if (this.type = "warning", this.text = e2, t2.node && t2.node.source) {
        t2.node[i] || s.rebuild(t2.node);
        let e3 = t2.node.rangeBy(t2);
        this.line = e3.start.line, this.column = e3.start.column, this.endLine = e3.end.line, this.endColumn = e3.end.column;
      }
      for (let e3 in t2) this[e3] = t2[e3];
    }
    toString() {
      return this.node ? this.node.error(this.text, { index: this.index, plugin: this.plugin, word: this.word }).message : this.plugin ? this.plugin + ": " + this.text : this.text;
    }
  }
  t.exports = n, n.default = n;
}, 195885, 759237, 922234, (e) => {
  "use strict";
  var t = e.i(532926);
  let r = t.default;
  t.default.stringify, t.default.fromJSON, t.default.plugin, t.default.parse, t.default.list, t.default.document, t.default.comment, t.default.atRule, t.default.rule, t.default.decl, t.default.root, t.default.CssSyntaxError, t.default.Declaration, t.default.Container, t.default.Processor, t.default.Document, t.default.Comment, t.default.Warning, t.default.AtRule, t.default.Result, t.default.Input, t.default.Rule, t.default.Root, t.default.Node, e.s(["f", 0, r], 759237);
  var s = e.i(607189);
  let i = /* @__PURE__ */ new Set(["none", "initial", "inherit", "unset", "revert", "revert-layer"]), n = /* @__PURE__ */ new Set([...i, "auto", "ease", "ease-in", "ease-out", "ease-in-out", "linear", "step-start", "step-end", "infinite", "normal", "reverse", "alternate", "alternate-reverse", "forwards", "backwards", "both", "running", "paused"]), o = /* @__PURE__ */ new Set(["animation-name", "-webkit-animation-name"]), l = /* @__PURE__ */ new Set(["animation", "-webkit-animation"]), a = (e2) => e2?.type === "atrule" && /keyframes$/i.test(e2.name), h = (e2, t2, r2) => {
    let a2 = o.has(e2) ? i : l.has(e2) ? n : null;
    if (!a2) return t2;
    let h2 = (0, s.default)(t2), u2 = false;
    for (let e3 of h2.nodes) {
      if (!("string" === e3.type || "word" === e3.type && !a2.has(e3.value.toLowerCase()) && !s.default.unit(e3.value))) continue;
      let t3 = r2(e3.value);
      t3 !== e3.value && (e3.value = t3, u2 = true);
    }
    return u2 ? h2.toString() : t2;
  }, u = (e2) => {
    let t2 = /^["']/.test(e2) ? e2[0] : "";
    return { name: t2 ? e2.slice(1, -1) : e2, quote: t2 };
  };
  e.s(["n", 0, a, "K", 0, h, "N", 0, u], 922234);
  let c = /* @__PURE__ */ new Set(["media", "supports", "container", "keyframes", "property"]), p = "gml-author-", f = /^(?:"[^"\\]*"|'[^'\\]*'|(?:[\w-]|[\u0080-\uffff])+)$/, d = /^--[\w-]+$/;
  class m {
    prefix;
    keyframes = /* @__PURE__ */ new Map();
    properties = /* @__PURE__ */ new Map();
    constructor(e2) {
      this.prefix = `${p}${((e3) => {
        let t2 = 5381;
        for (let r2 = 0; r2 < e3.length; r2++) t2 = 33 * t2 ^ e3.charCodeAt(r2);
        return (t2 >>> 0).toString(36);
      })(e2)}-`;
    }
    defineKeyframes(e2) {
      let { name: t2, quote: r2 } = u(e2), s2 = t2.startsWith(p) ? t2 : this.prefix + t2;
      return this.keyframes.set(t2, s2), r2 + s2 + r2;
    }
    defineProperty(e2) {
      let t2 = e2.slice(2), r2 = t2.startsWith(p) ? e2 : `--${this.prefix}${t2}`;
      return this.properties.set(e2, r2), r2;
    }
    keyframesName = (e2) => this.keyframes.get(e2) ?? e2;
    renameRegisteredProperties(e2) {
      if (0 === this.properties.size || !e2.includes("--")) return e2;
      let t2 = (0, s.default)(e2), r2 = false;
      return t2.walk((e3) => {
        let t3 = "word" === e3.type && this.properties.get(e3.value);
        t3 && t3 !== e3.value && (e3.value = t3, r2 = true);
      }), r2 ? t2.toString() : e2;
    }
  }
  let g = /* @__PURE__ */ new Set(["behavior", "-moz-binding", "overflow", "overflow-x", "overflow-y", "overflow-block", "overflow-inline"]), y = /* @__PURE__ */ new Set(["fixed", "sticky"]), w = (e2) => e2.replace(/\\([0-9a-fA-F]{1,6})\s?|\\(.)/g, (e3, t2, r2) => t2 ? String.fromCodePoint(parseInt(t2, 16)) : r2), x = (e2) => {
    let t2 = w(e2).trim();
    if ("" === t2 || t2.startsWith("#") || /^data:/i.test(t2)) return true;
    let r2 = /^[a-z][a-z0-9+.-]*:/i.test(t2), s2 = t2.startsWith("//");
    if (!r2 && !s2) return true;
    try {
      let e3, { protocol: r3, hostname: s3 } = new URL(t2, "https://gamma.app");
      if ("data:" === r3) return true;
      if ("https:" !== r3 && "http:" !== r3) return false;
      return e3 = s3.toLowerCase(), "gamma.app" === e3 || e3.endsWith(".gamma.app");
    } catch {
      return false;
    }
  }, v = (e2) => e2.replace(/<\/(style)/gi, "<\\/$1"), b = [["animation-duration", "0s"], ["animation-delay", "0s"], ["animation-iteration-count", "1"], ["animation-play-state", "running"], ["animation-timeline", "auto"]], k = /* @__PURE__ */ new Set(["none", "forwards", "backwards", "both"]), C = "(prefers-reduced-motion: reduce)", O = (e2) => "decl" === e2.type && /^(-webkit-)?animation(-|$)/.test(w(e2.prop).toLowerCase()), S = (e2) => {
    let t2 = [[]];
    for (let r2 of (0, s.default)(e2).nodes) "div" === r2.type && "," === r2.value ? t2.push([]) : "word" === r2.type && t2[t2.length - 1].push(r2.value.toLowerCase());
    return t2;
  }, A = (e2) => {
    let t2 = 1, r2 = [], s2 = [];
    for (let i3 of e2) {
      let e3 = w(i3.prop).toLowerCase().replace(/^-webkit-/, ""), n3 = S(i3.value);
      "animation" === e3 ? (t2 = n3.length, r2 = n3.map((e4) => e4.includes("infinite")), s2 = n3.map((e4) => e4.find((e5) => k.has(e5)) ?? "none")) : "animation-name" === e3 ? t2 = n3.length : "animation-iteration-count" === e3 ? r2 = n3.map((e4) => e4.includes("infinite")) : "animation-fill-mode" === e3 && (s2 = n3.map((e4) => e4[0] ?? "none"));
    }
    let i2 = (e3, t3) => e3.length ? e3[t3 % e3.length] : void 0, n2 = Array.from({ length: Math.max(t2, r2.length) }, (e3, t3) => t3);
    return n2.some((e3) => i2(r2, e3)) ? n2.map((e3) => i2(r2, e3) ? "none" : i2(s2, e3) ?? "none").join(", ") : null;
  }, P = (e2) => b.every(([t2, r2], s2) => {
    let i2 = e2[s2];
    return i2?.type === "decl" && i2.prop === t2 && i2.value === r2;
  }), I = (e2) => e2?.type === "atrule" && e2.params === C && P(e2.nodes ?? []), R = /* @__PURE__ */ new Map();
  e.s(["C", 0, v, "b", 0, (e2, { animate: t2 = false } = {}) => {
    if (!e2 || e2.length > 5e4) return "";
    let i2 = `${t2 ? "animate" : "still"}:${e2}`, n2 = R.get(i2);
    if (void 0 !== n2) return n2;
    let o2 = "";
    try {
      let i3 = r.parse(e2), n3 = new m(e2);
      i3.walkAtRules((e3) => {
        let t3 = w(e3.name).toLowerCase();
        if (!c.has(t3)) return void e3.remove();
        let r2 = e3.params.trim();
        "keyframes" === t3 ? f.test(r2) ? (e3.name = t3, e3.params = n3.defineKeyframes(r2)) : e3.remove() : "property" === t3 && (d.test(r2) ? (e3.name = t3, e3.params = n3.defineProperty(r2)) : e3.remove());
      }), i3.walkDecls((e3) => {
        var t3;
        let r2;
        if (e3.important) e3.important = false;
        else if (/!\s*important\s*$/i.test(w(e3.value))) return void e3.remove();
        let i4 = w(e3.prop).toLowerCase();
        if (g.has(i4) || (t3 = e3.value, r2 = false, (0, s.default)(t3).walk((e4) => {
          if ("function" !== e4.type) return;
          let t4 = e4.value.toLowerCase();
          if ("url" === t4) x(e4.nodes[0]?.value ?? "") || (r2 = true);
          else if ("image-set" === t4 || "-webkit-image-set" === t4) for (let t5 of e4.nodes) "string" !== t5.type || x(t5.value) || (r2 = true);
        }), r2)) return void e3.remove();
        let o3 = w(e3.value).trim().toLowerCase();
        if ("position" === i4 && y.has(o3)) return void e3.remove();
        if ("z-index" === i4) {
          let t4 = parseInt(o3, 10);
          Number.isFinite(t4) && t4 > 100 && (e3.value = String(100));
        }
        e3.value = h(i4, e3.value, n3.keyframesName), e3.value = n3.renameRegisteredProperties(e3.value);
        let l3 = n3.properties.get(e3.prop);
        l3 && l3 !== e3.prop && (a(e3.parent?.parent) ? e3.prop = l3 : e3.cloneAfter({ prop: l3 }));
      }), i3.walkAtRules("container", (e3) => {
        e3.params = n3.renameRegisteredProperties(e3.params);
      });
      let l2 = [];
      for (let e3 of (i3.walk((e4) => {
        if ("rule" !== e4.type && "atrule" !== e4.type || a(e4) || a(e4.parent) || "atrule" === e4.type && !((e5) => {
          for (let t3 = e5.parent; t3; t3 = t3.parent) if ("rule" === t3.type) return true;
          return false;
        })(e4) || I(e4)) return;
        let r2 = (e4.nodes ?? []).filter(O);
        r2.some((e5) => !/^\s*none\s*$/i.test(e5.value)) && !((e5, t3) => {
          for (let r3 = 0; r3 < e5.length; r3++) {
            let s2 = e5[r3];
            if (t3) {
              if (I(s2.next())) return true;
            } else if (P(e5.slice(r3, r3 + b.length))) return true;
          }
          return false;
        })(r2, t2) && l2.push(r2);
      }), l2)) {
        let s2 = A(e3), i4 = [...b, ...s2 ? [["animation-fill-mode", s2]] : []].map(([e4, t3]) => r.decl({ prop: e4, value: t3 })), n4 = e3[e3.length - 1];
        t2 ? n4.after(r.atRule({ name: "media", params: C, nodes: i4 })) : n4.after(i4);
      }
      o2 = v(i3.toString());
    } catch {
      o2 = "";
    }
    return R.size > 500 && R.clear(), R.set(i2, o2), o2;
  }], 195885);
}]);
