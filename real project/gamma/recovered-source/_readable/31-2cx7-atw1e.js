;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "df7a5e33-917e-282f-bc0c-9d65db9997b6");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 389136, (t, e, n) => {
  e.exports = { prettyPrint: function(t2, e2) {
    var n2, r, i, o, s, l;
    for (r = (e2 = e2 || {}).indent_size || 4, i = e2.indent_char || " ", s = e2.brace_style || "collapse", o = 0 == e2.max_char ? 1 / 0 : e2.max_char || 70, l = e2.unformatted || ["a", "span", "bdo", "em", "strong", "dfn", "code", "samp", "kbd", "var", "cite", "abbr", "acronym", "q", "sub", "sup", "tt", "i", "b", "big", "small", "u", "s", "strike", "font", "ins", "del", "pre", "address", "dt", "h1", "h2", "h3", "h4", "h5", "h6"], (n2 = new function() {
      return this.pos = 0, this.token = "", this.current_mode = "CONTENT", this.tags = { parent: "parent1", parentcount: 1, parent1: "" }, this.tag_type = "", this.token_text = this.last_token = this.last_text = this.token_type = "", this.Utils = { whitespace: "\n\r	 ".split(""), single_token: "br,input,link,meta,!doctype,basefont,base,area,hr,wbr,param,img,isindex,?xml,embed,?php,?,?=".split(","), extra_liners: "head,body,/html".split(","), in_array: function(t3, e3) {
        for (var n3 = 0; n3 < e3.length; n3++) if (t3 === e3[n3]) return true;
        return false;
      } }, this.get_content = function() {
        for (var t3 = "", e3 = [], n3 = false; "<" !== this.input.charAt(this.pos); ) {
          if (this.pos >= this.input.length) return e3.length ? e3.join("") : ["", "TK_EOF"];
          if (t3 = this.input.charAt(this.pos), this.pos++, this.line_char_count++, this.Utils.in_array(t3, this.Utils.whitespace)) {
            e3.length && (n3 = true), this.line_char_count--;
            continue;
          }
          if (n3) {
            if (this.line_char_count >= this.max_char) {
              e3.push("\n");
              for (var r2 = 0; r2 < this.indent_level; r2++) e3.push(this.indent_string);
              this.line_char_count = 0;
            } else e3.push(" "), this.line_char_count++;
            n3 = false;
          }
          e3.push(t3);
        }
        return e3.length ? e3.join("") : "";
      }, this.get_contents_to = function(t3) {
        if (this.pos == this.input.length) return ["", "TK_EOF"];
        var e3 = "", n3 = RegExp("</" + t3 + "\\s*>", "igm");
        n3.lastIndex = this.pos;
        var r2 = n3.exec(this.input), i2 = r2 ? r2.index : this.input.length;
        return this.pos < i2 && (e3 = this.input.substring(this.pos, i2), this.pos = i2), e3;
      }, this.record_tag = function(t3) {
        this.tags[t3 + "count"] ? this.tags[t3 + "count"]++ : this.tags[t3 + "count"] = 1, this.tags[t3 + this.tags[t3 + "count"]] = this.indent_level, this.tags[t3 + this.tags[t3 + "count"] + "parent"] = this.tags.parent, this.tags.parent = t3 + this.tags[t3 + "count"];
      }, this.retrieve_tag = function(t3) {
        if (this.tags[t3 + "count"]) {
          for (var e3 = this.tags.parent; e3 && t3 + this.tags[t3 + "count"] !== e3; ) e3 = this.tags[e3 + "parent"];
          e3 && (this.indent_level = this.tags[t3 + this.tags[t3 + "count"]], this.tags.parent = this.tags[e3 + "parent"]), delete this.tags[t3 + this.tags[t3 + "count"] + "parent"], delete this.tags[t3 + this.tags[t3 + "count"]], 1 == this.tags[t3 + "count"] ? delete this.tags[t3 + "count"] : this.tags[t3 + "count"]--;
        }
      }, this.get_tag = function() {
        var t3, e3, n3, r2 = "", i2 = [], o2 = false;
        do {
          if (this.pos >= this.input.length) return i2.length ? i2.join("") : ["", "TK_EOF"];
          if (r2 = this.input.charAt(this.pos), this.pos++, this.line_char_count++, this.Utils.in_array(r2, this.Utils.whitespace)) {
            o2 = true, this.line_char_count--;
            continue;
          }
          "'" !== r2 && '"' !== r2 || i2[1] && "!" === i2[1] || (r2 += this.get_unformatted(r2), o2 = true), "=" === r2 && (o2 = false), i2.length && "=" !== i2[i2.length - 1] && ">" !== r2 && o2 && (this.line_char_count >= this.max_char ? (this.print_newline(false, i2), this.line_char_count = 0) : (i2.push(" "), this.line_char_count++), o2 = false), "<" === r2 && (e3 = this.pos - 1), i2.push(r2);
        } while (">" !== r2);
        var s2 = i2.join("");
        t3 = -1 != s2.indexOf(" ") ? s2.indexOf(" ") : s2.indexOf(">");
        var a2 = s2.substring(1, t3).toLowerCase();
        if ("/" === s2.charAt(s2.length - 2) || this.Utils.in_array(a2, this.Utils.single_token)) this.tag_type = "SINGLE";
        else if ("script" === a2) this.record_tag(a2), this.tag_type = "SCRIPT";
        else if ("style" === a2) this.record_tag(a2), this.tag_type = "STYLE";
        else if (this.Utils.in_array(a2, l)) {
          var c2 = this.get_unformatted("</" + a2 + ">", s2);
          i2.push(c2), e3 > 0 && this.Utils.in_array(this.input.charAt(e3 - 1), this.Utils.whitespace) && i2.splice(0, 0, this.input.charAt(e3 - 1)), n3 = this.pos - 1, this.Utils.in_array(this.input.charAt(n3 + 1), this.Utils.whitespace) && i2.push(this.input.charAt(n3 + 1)), this.tag_type = "SINGLE";
        } else if ("!" === a2.charAt(0)) if (-1 != a2.indexOf("[if")) {
          if (-1 != s2.indexOf("!IE")) {
            var c2 = this.get_unformatted("-->", s2);
            i2.push(c2);
          }
          this.tag_type = "START";
        } else if (-1 != a2.indexOf("[endif")) this.tag_type = "END", this.unindent();
        else if (-1 != a2.indexOf("[cdata[")) {
          var c2 = this.get_unformatted("]]>", s2);
          i2.push(c2), this.tag_type = "SINGLE";
        } else {
          var c2 = this.get_unformatted("-->", s2);
          i2.push(c2), this.tag_type = "SINGLE";
        }
        else "/" === a2.charAt(0) ? (this.retrieve_tag(a2.substring(1)), this.tag_type = "END") : (this.record_tag(a2), this.tag_type = "START"), this.Utils.in_array(a2, this.Utils.extra_liners) && this.print_newline(true, this.output);
        return i2.join("");
      }, this.get_unformatted = function(t3, e3) {
        if (e3 && -1 != e3.toLowerCase().indexOf(t3)) return "";
        var n3 = "", r2 = "";
        do {
          if (this.pos >= this.input.length) break;
          if (n3 = this.input.charAt(this.pos), this.pos++, this.Utils.in_array(n3, this.Utils.whitespace) && ("\n" === n3 || "\r" === n3)) {
            r2 += "\n", this.line_char_count = 0;
            continue;
          }
          r2 += n3, this.line_char_count++;
        } while (-1 == r2.toLowerCase().indexOf(t3));
        return r2;
      }, this.get_token = function() {
        var t3;
        if ("TK_TAG_SCRIPT" === this.last_token || "TK_TAG_STYLE" === this.last_token) {
          var e3 = this.last_token.substr(7);
          return "string" != typeof (t3 = this.get_contents_to(e3)) ? t3 : [t3, "TK_" + e3];
        }
        return "CONTENT" === this.current_mode ? "string" != typeof (t3 = this.get_content()) ? t3 : [t3, "TK_CONTENT"] : "TAG" === this.current_mode ? "string" != typeof (t3 = this.get_tag()) ? t3 : [t3, "TK_TAG_" + this.tag_type] : void 0;
      }, this.get_full_indent = function(t3) {
        return (t3 = this.indent_level + t3 || 0) < 1 ? "" : Array(t3 + 1).join(this.indent_string);
      }, this.printer = function(t3, e3, n3, r2, i2) {
        this.input = t3 || "", this.output = [], this.indent_character = e3, this.indent_string = "", this.indent_size = n3, this.brace_style = i2, this.indent_level = 0, this.max_char = r2, this.line_char_count = 0;
        for (var o2 = 0; o2 < this.indent_size; o2++) this.indent_string += this.indent_character;
        this.print_newline = function(t4, e4) {
          if (this.line_char_count = 0, e4 && e4.length) {
            if (!t4) for (; this.Utils.in_array(e4[e4.length - 1], this.Utils.whitespace); ) e4.pop();
            e4.push("\n");
            for (var n4 = 0; n4 < this.indent_level; n4++) e4.push(this.indent_string);
          }
        }, this.print_token = function(t4) {
          this.output.push(t4);
        }, this.indent = function() {
          this.indent_level++;
        }, this.unindent = function() {
          this.indent_level > 0 && this.indent_level--;
        };
      }, this;
    }()).printer(t2, i, r, o, s); ; ) {
      var a = n2.get_token();
      if (n2.token_text = a[0], n2.token_type = a[1], "TK_EOF" === n2.token_type) break;
      switch (n2.token_type) {
        case "TK_TAG_START":
          n2.print_newline(false, n2.output), n2.print_token(n2.token_text), n2.indent(), n2.current_mode = "CONTENT";
          break;
        case "TK_TAG_STYLE":
        case "TK_TAG_SCRIPT":
          n2.print_newline(false, n2.output), n2.print_token(n2.token_text), n2.current_mode = "CONTENT";
          break;
        case "TK_TAG_END":
          if ("TK_CONTENT" === n2.last_token && "" === n2.last_text) {
            var c = n2.token_text.match(/\w+/)[0], u = n2.output[n2.output.length - 1].match(/<\s*(\w+)/);
            (null === u || u[1] !== c) && n2.print_newline(true, n2.output);
          }
          n2.print_token(n2.token_text), n2.current_mode = "CONTENT";
          break;
        case "TK_TAG_SINGLE":
          var f = n2.token_text.match(/^\s*<([a-z]+)/i);
          f && n2.Utils.in_array(f[1], l) || n2.print_newline(false, n2.output), n2.print_token(n2.token_text), n2.current_mode = "CONTENT";
          break;
        case "TK_CONTENT":
          "" !== n2.token_text && n2.print_token(n2.token_text), n2.current_mode = "TAG";
          break;
        case "TK_STYLE":
        case "TK_SCRIPT":
          if ("" !== n2.token_text) {
            n2.output.push("\n");
            var d = n2.token_text;
            if ("TK_SCRIPT" == n2.token_type) var p = "function" == typeof js_beautify && js_beautify;
            else if ("TK_STYLE" == n2.token_type) var p = "function" == typeof css_beautify && css_beautify;
            if ("keep" == e2.indent_scripts) var h = 0;
            else if ("separate" == e2.indent_scripts) var h = -n2.indent_level;
            else var h = 1;
            var g = n2.get_full_indent(h);
            if (p) d = p(d.replace(/^\s*/, g), e2);
            else {
              var v = d.match(/^\s*/)[0].match(/[^\n\r]*$/)[0].split(n2.indent_string).length - 1, m = n2.get_full_indent(h - v);
              d = d.replace(/^\s*/, g).replace(/\r\n|\r|\n/g, "\n" + m).replace(/\s*$/, "");
            }
            d && (n2.print_token(d), n2.print_newline(true, n2.output));
          }
          n2.current_mode = "TAG";
      }
      n2.last_token = n2.token_type, n2.last_text = n2.token_text;
    }
    return n2.output.join("");
  } };
}, 992649, (t) => {
  "use strict";
  let e, n, r;
  var i, o, s = t.i(308822), l = t.i(389136);
  function a() {
  }
  function c(t10, e10) {
    for (let n10 in e10) t10[n10] = e10[n10];
    return t10;
  }
  function u(t10) {
    return t10();
  }
  function f() {
    return /* @__PURE__ */ Object.create(null);
  }
  function d(t10) {
    t10.forEach(u);
  }
  function p(t10) {
    return "function" == typeof t10;
  }
  function h(t10, e10) {
    return t10 != t10 ? e10 == e10 : t10 !== e10 || t10 && "object" == typeof t10 || "function" == typeof t10;
  }
  function g(t10) {
    for (var e10 = arguments.length, n10 = Array(e10 > 1 ? e10 - 1 : 0), r10 = 1; r10 < e10; r10++) n10[r10 - 1] = arguments[r10];
    if (null == t10) {
      for (let t11 of n10) t11(void 0);
      return a;
    }
    let i2 = t10.subscribe(...n10);
    return i2.unsubscribe ? () => i2.unsubscribe() : i2;
  }
  function v(t10) {
    let e10;
    return g(t10, (t11) => e10 = t11)(), e10;
  }
  function m(t10, e10, n10) {
    t10.$$.on_destroy.push(g(e10, n10));
  }
  function y(t10, e10, n10, r10) {
    if (t10) {
      let i2 = b(t10, e10, n10, r10);
      return t10[0](i2);
    }
  }
  function b(t10, e10, n10, r10) {
    return t10[1] && r10 ? c(n10.ctx.slice(), t10[1](r10(e10))) : n10.ctx;
  }
  function x(t10, e10, n10, r10) {
    if (t10[2] && r10) {
      let i2 = t10[2](r10(n10));
      if (void 0 === e10.dirty) return i2;
      if ("object" == typeof i2) {
        let t11 = [], n11 = Math.max(e10.dirty.length, i2.length);
        for (let r11 = 0; r11 < n11; r11 += 1) t11[r11] = e10.dirty[r11] | i2[r11];
        return t11;
      }
      return e10.dirty | i2;
    }
    return e10.dirty;
  }
  function $(t10, e10, n10, r10, i2, o2) {
    if (i2) {
      let s2 = b(e10, n10, r10, o2);
      t10.p(s2, i2);
    }
  }
  function w(t10) {
    if (t10.ctx.length > 32) {
      let e10 = [], n10 = t10.ctx.length / 32;
      for (let t11 = 0; t11 < n10; t11++) e10[t11] = -1;
      return e10;
    }
    return -1;
  }
  function _(t10) {
    let e10 = {};
    for (let n10 in t10) "$" !== n10[0] && (e10[n10] = t10[n10]);
    return e10;
  }
  function k(t10) {
    return null == t10 ? "" : t10;
  }
  function j(t10, e10) {
    t10.appendChild(e10);
  }
  function C(t10, e10, n10) {
    let r10 = (function(t11) {
      if (!t11) return document;
      let e11 = t11.getRootNode ? t11.getRootNode() : t11.ownerDocument;
      return e11 && e11.host ? e11 : t11.ownerDocument;
    })(t10);
    if (!r10.getElementById(e10)) {
      var i2, o2;
      let t11 = S("style");
      t11.id = e10, t11.textContent = n10, i2 = r10, o2 = t11, j(i2.head || i2, o2), o2.sheet;
    }
  }
  function O(t10, e10, n10) {
    t10.insertBefore(e10, n10 || null);
  }
  function E(t10) {
    t10.parentNode && t10.parentNode.removeChild(t10);
  }
  function T(t10, e10) {
    for (let n10 = 0; n10 < t10.length; n10 += 1) t10[n10] && t10[n10].d(e10);
  }
  function S(t10) {
    return document.createElement(t10);
  }
  function q(t10) {
    return document.createElementNS("http://www.w3.org/2000/svg", t10);
  }
  function D(t10) {
    return document.createTextNode(t10);
  }
  function N() {
    return D(" ");
  }
  function A() {
    return D("");
  }
  function M(t10, e10, n10, r10) {
    return t10.addEventListener(e10, n10, r10), () => t10.removeEventListener(e10, n10, r10);
  }
  function R(t10, e10, n10) {
    null == n10 ? t10.removeAttribute(e10) : t10.getAttribute(e10) !== n10 && t10.setAttribute(e10, n10);
  }
  function P(t10, e10, n10) {
    t10.setAttributeNS("http://www.w3.org/1999/xlink", e10, n10);
  }
  function I(t10, e10) {
    e10 = "" + e10, t10.data !== e10 && (t10.data = e10);
  }
  function z(t10, e10) {
    t10.value = null == e10 ? "" : e10;
  }
  function L(t10, e10, n10) {
    t10.classList.toggle(e10, !!n10);
  }
  "function" == typeof SuppressedError && SuppressedError;
  function B() {
    if (!e) throw Error("Function called outside component initialization");
    return e;
  }
  function F(t10) {
    B().$$.on_mount.push(t10);
  }
  function U() {
    let t10 = B();
    return function(e10, n10) {
      let { cancelable: r10 = false } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, i2 = t10.$$.callbacks[e10];
      if (i2) {
        let o2 = (function(t11, e11) {
          let { bubbles: n11 = false, cancelable: r11 = false } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          return new CustomEvent(t11, { detail: e11, bubbles: n11, cancelable: r11 });
        })(e10, n10, { cancelable: r10 });
        return i2.slice().forEach((e11) => {
          e11.call(t10, o2);
        }), !o2.defaultPrevented;
      }
      return true;
    };
  }
  function H(t10, e10) {
    return B().$$.context.set(t10, e10), e10;
  }
  function V(t10) {
    return B().$$.context.get(t10);
  }
  function K(t10, e10) {
    let n10 = t10.$$.callbacks[e10.type];
    n10 && n10.slice().forEach((t11) => t11.call(this, e10));
  }
  let G = [], J = [], Y = [], W = [], Q = Promise.resolve(), Z = false;
  function X(t10) {
    Y.push(t10);
  }
  let tt = /* @__PURE__ */ new Set(), te = 0;
  function tn() {
    if (0 !== te) return;
    let t10 = e;
    do {
      try {
        for (; te < G.length; ) {
          let t11 = G[te];
          te++, e = t11, (function(t12) {
            if (null !== t12.fragment) {
              t12.update(), d(t12.before_update);
              let e10 = t12.dirty;
              t12.dirty = [-1], t12.fragment && t12.fragment.p(t12.ctx, e10), t12.after_update.forEach(X);
            }
          })(t11.$$);
        }
      } catch (t11) {
        throw G.length = 0, te = 0, t11;
      }
      for (e = null, G.length = 0, te = 0; J.length; ) J.pop()();
      for (let t11 = 0; t11 < Y.length; t11 += 1) {
        let e10 = Y[t11];
        tt.has(e10) || (tt.add(e10), e10());
      }
      Y.length = 0;
    } while (G.length);
    for (; W.length; ) W.pop()();
    Z = false, tt.clear(), e = t10;
  }
  let tr = /* @__PURE__ */ new Set();
  function ti() {
    n = { r: 0, c: [], p: n };
  }
  function to() {
    n.r || d(n.c), n = n.p;
  }
  function ts(t10, e10) {
    t10 && t10.i && (tr.delete(t10), t10.i(e10));
  }
  function tl(t10, e10, r10, i2) {
    t10 && t10.o ? tr.has(t10) || (tr.add(t10), n.c.push(() => {
      tr.delete(t10), i2 && (r10 && t10.d(1), i2());
    }), t10.o(e10)) : i2 && i2();
  }
  function ta(t10) {
    return (null == t10 ? void 0 : t10.length) !== void 0 ? t10 : Array.from(t10);
  }
  function tc(t10, e10) {
    t10.d(1), e10.delete(t10.key);
  }
  function tu(t10, e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2) {
    let p2 = t10.length, h2 = o2.length, g2 = p2, v2 = {};
    for (; g2--; ) v2[t10[g2].key] = g2;
    let m2 = [], y2 = /* @__PURE__ */ new Map(), b2 = /* @__PURE__ */ new Map(), x2 = [];
    for (g2 = h2; g2--; ) {
      let t11 = f2(i2, o2, g2), r11 = n10(t11), l3 = s2.get(r11);
      l3 ? x2.push(() => l3.p(t11, e10)) : (l3 = c2(r11, t11)).c(), y2.set(r11, m2[g2] = l3), r11 in v2 && b2.set(r11, Math.abs(g2 - v2[r11]));
    }
    let $2 = /* @__PURE__ */ new Set(), w2 = /* @__PURE__ */ new Set();
    function _2(t11) {
      ts(t11, 1), t11.m(l2, u2), s2.set(t11.key, t11), u2 = t11.first, h2--;
    }
    for (; p2 && h2; ) {
      let e11 = m2[h2 - 1], n11 = t10[p2 - 1], r11 = e11.key, i3 = n11.key;
      e11 === n11 ? (u2 = e11.first, p2--, h2--) : y2.has(i3) ? !s2.has(r11) || $2.has(r11) ? _2(e11) : w2.has(i3) ? p2-- : b2.get(r11) > b2.get(i3) ? (w2.add(r11), _2(e11)) : ($2.add(i3), p2--) : (a2(n11, s2), p2--);
    }
    for (; p2--; ) {
      let e11 = t10[p2];
      y2.has(e11.key) || a2(e11, s2);
    }
    for (; h2; ) _2(m2[h2 - 1]);
    return d(x2), m2;
  }
  function tf(t10) {
    t10 && t10.c();
  }
  function td(t10, e10, n10) {
    let { fragment: r10, after_update: i2 } = t10.$$;
    r10 && r10.m(e10, n10), X(() => {
      let e11 = t10.$$.on_mount.map(u).filter(p);
      t10.$$.on_destroy ? t10.$$.on_destroy.push(...e11) : d(e11), t10.$$.on_mount = [];
    }), i2.forEach(X);
  }
  function tp(t10, e10) {
    let n10 = t10.$$;
    if (null !== n10.fragment) {
      var r10;
      let t11, i2;
      r10 = n10.after_update, t11 = [], i2 = [], Y.forEach((e11) => -1 === r10.indexOf(e11) ? t11.push(e11) : i2.push(e11)), i2.forEach((t12) => t12()), Y = t11, d(n10.on_destroy), n10.fragment && n10.fragment.d(e10), n10.on_destroy = n10.fragment = null, n10.ctx = [];
    }
  }
  function th(t10, n10, r10, i2, o2, s2) {
    let l2 = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, c2 = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : [-1], u2 = e;
    e = t10;
    let p2 = t10.$$ = { fragment: null, ctx: [], props: s2, update: a, not_equal: o2, bound: f(), on_mount: [], on_destroy: [], on_disconnect: [], before_update: [], after_update: [], context: new Map(n10.context || (u2 ? u2.$$.context : [])), callbacks: f(), dirty: c2, skip_bound: false, root: n10.target || u2.$$.root };
    l2 && l2(p2.root);
    let h2 = false;
    if (p2.ctx = r10 ? r10(t10, n10.props || {}, function(e10, n11) {
      let r11 = (arguments.length <= 2 ? 0 : arguments.length - 2) ? arguments.length <= 2 ? void 0 : arguments[2] : n11;
      p2.ctx && o2(p2.ctx[e10], p2.ctx[e10] = r11) && (!p2.skip_bound && p2.bound[e10] && p2.bound[e10](r11), h2 && (-1 === t10.$$.dirty[0] && (G.push(t10), Z || (Z = true, Q.then(tn)), t10.$$.dirty.fill(0)), t10.$$.dirty[e10 / 31 | 0] |= 1 << e10 % 31));
      return n11;
    }) : [], p2.update(), h2 = true, d(p2.before_update), p2.fragment = !!i2 && i2(p2.ctx), n10.target) {
      if (n10.hydrate) {
        let t11 = Array.from(n10.target.childNodes);
        p2.fragment && p2.fragment.l(t11), t11.forEach(E);
      } else p2.fragment && p2.fragment.c();
      n10.intro && ts(t10.$$.fragment), td(t10, n10.target, n10.anchor), tn();
    }
    e = u2;
  }
  class tg {
    constructor() {
      this.$$ = void 0, this.$$set = void 0;
    }
    $destroy() {
      tp(this, 1), this.$destroy = a;
    }
    $on(t10, e10) {
      if (!p(e10)) return a;
      let n10 = this.$$.callbacks[t10] || (this.$$.callbacks[t10] = []);
      return n10.push(e10), () => {
        let t11 = n10.indexOf(e10);
        -1 !== t11 && n10.splice(t11, 1);
      };
    }
    $set(t10) {
      this.$$set && 0 !== Object.keys(t10).length && (this.$$.skip_bound = true, this.$$set(t10), this.$$.skip_bound = false);
    }
  }
  function tv(t10) {
    C(t10, "svelte-1lt2k10", ".floating-btn.svelte-1lt2k10.svelte-1lt2k10{background:#363755;border:0;border-radius:50%;box-shadow:0 0 30px rgba(34, 34, 34, 0.3);cursor:pointer;position:fixed;padding:6px;transition:opacity 0.3s;-webkit-transition:opacity 0.3s;z-index:99999}.floating-btn.bottom-right.svelte-1lt2k10.svelte-1lt2k10{bottom:16px;right:16px}.floating-btn.bottom-left.svelte-1lt2k10.svelte-1lt2k10{bottom:16px;left:16px}.floating-btn.top-right.svelte-1lt2k10.svelte-1lt2k10{top:16px;right:16px}.floating-btn.top-left.svelte-1lt2k10.svelte-1lt2k10{top:16px;left:16px}.floating-btn.svelte-1lt2k10.svelte-1lt2k10:hover{opacity:0.7}.floating-btn.svelte-1lt2k10>svg.svelte-1lt2k10{display:block;width:34px;height:34px;position:relative}");
  }
  function tm(t10) {
    let e10, n10, r10, i2, o2, s2, l2, c2, u2, f2, d2, p2, h2, g2, v2, m2, y2, b2, x2, $2, w2, _2, C2, T2;
    return { c() {
      e10 = S("button"), n10 = q("svg"), r10 = q("title"), i2 = D("prosemirror"), o2 = q("desc"), s2 = D("Created using Figma"), l2 = q("use"), c2 = q("use"), u2 = q("use"), f2 = q("use"), d2 = q("use"), p2 = q("use"), h2 = q("use"), g2 = q("defs"), v2 = q("path"), m2 = q("path"), y2 = q("path"), b2 = q("path"), x2 = q("path"), $2 = q("path"), w2 = q("path"), P(l2, "xlink:href", "#a"), R(l2, "transform", "matrix(2 0 0 2 118 116)"), R(l2, "fill", "#FFF"), P(c2, "xlink:href", "#b"), R(c2, "transform", "rotate(16 59.054 420.192) scale(2)"), R(c2, "fill", "#FFF"), P(u2, "xlink:href", "#c"), R(u2, "transform", "matrix(2 0 0 2 154.024 141.58)"), R(u2, "fill", "#363755"), P(f2, "xlink:href", "#d"), R(f2, "transform", "matrix(2 0 0 2 220 334.8)"), R(f2, "fill", "#FFF"), P(d2, "xlink:href", "#e"), R(d2, "transform", "matrix(2 0 0 2 218.826 262.052)"), R(d2, "fill", "#363755"), P(p2, "xlink:href", "#f"), R(p2, "transform", "matrix(2 0 0 2 197.108 184.998)"), R(p2, "fill", "#FFF"), P(h2, "xlink:href", "#g"), R(h2, "transform", "matrix(2 0 0 2 221.8 216)"), R(h2, "fill", "#363755"), R(v2, "id", "a"), R(v2, "d", "M73.5 0C32.859 0 0 32.859 0 73.5S32.859 147 73.5 147 147 114.141 147 73.5 114.069 0 73.5\n        0z"), R(m2, "id", "b"), R(m2, "d", "M193.601 107.116c0-13.376 8.238-23.91\n        20.619-31.153-2.244-7.447-5.19-14.6-8.824-21.32-13.886\n        3.633-25.12-1.799-34.568-11.26-9.449-9.437-12.344-20.672-8.709-34.571A111.362 111.362 0 0 0\n        140.799 0c-7.243 12.37-20.339 20.594-33.689 20.594-13.363\n        0-26.446-8.225-33.701-20.594A110.888 110.888 0 0 0 52.1 8.812c3.634 13.9.753 25.134-8.721\n        34.57-9.436 9.462-20.67 14.894-34.569 11.26A112.178 112.178 0 0 0 0 75.963c12.369 7.243\n        20.593 17.777 20.593 31.153 0 13.352-8.224 26.448-20.593 33.704a113.338 113.338 0 0 0 8.811\n        21.321c13.899-3.634 25.133-.752 34.569 8.697 9.448 9.462 12.355 20.696 8.721 34.57a112.653\n        112.653 0 0 0 21.32 8.837c7.243-12.407 20.338-20.619 33.702-20.619 13.35 0 26.446 8.225\n        33.701 20.619a114.22 114.22 0 0 0 21.32-8.837c-3.634-13.874-.752-25.108 8.709-34.57\n        9.449-9.437 20.683-14.869 34.569-11.26a112.343 112.343 0 0 0\n        8.823-21.321c-12.406-7.256-20.644-17.789-20.644-31.141zm-86.491 46.57c-25.732\n        0-46.58-20.849-46.58-46.57 0-25.733 20.86-46.595 46.58-46.595 25.732 0 46.567 20.875 46.567\n        46.595 0 25.734-20.835 46.57-46.567 46.57z"), R(y2, "id", "c"), R(y2, "d", "M98.088 49.91c-6.9 83.9 10.8 103.401 10.8 103.401s-55.1\n        5.499-82.7-13.401c-30.5-20.9-26-67.5-25.9-94.6.1-28.4 25.6-45.8 49.9-45.3 29.1.5 50.2 21.6\n        47.9 49.9z"), R(b2, "id", "d"), R(b2, "d", "M.1.1c12.2 33.3 22.5 42.7 40 55.2 25.3 18 36.6 17.5 76.3 41C78.1 60.3 30.8 45.7 0 0l.1.1z"), R(x2, "id", "e"), R(x2, "d", "M.687 36.474c3 13.3 17.9 29.9 30.4 41.6 24.8 23.2 42 22.4 86\n        54.7-18.2-51.8-18.8-62-43.5-106.1-24.7-44-67.6-20.3-67.6-20.3s-8.4 16.6-5.3 29.9v.2z"), R($2, "id", "f"), R($2, "d", "M38.346 11.5s-4-11.6-18-11.5c-30 .2-28.8 52.1 16.9 52 39.6-.1 39.2-49.4\n        16.1-49.6-10.2-.2-15 9.1-15 9.1z"), R(w2, "id", "g"), R(w2, "d", "M26.5 15c10.8 0 2 14.9-.6 20.9-1.8-8.4-10.2-20.9.6-20.9zM10.2.1C4.6.1 0 4.6 0 10.3c0 5.6\n        4.5 10.2 10.2 10.2 5.6 0 10.2-4.5 10.2-10.2C20.4 4.7 15.9.1 10.2.1zM40.7 0c-4.8 0-8.8\n        4.5-8.8 10.2 0 5.6 3.9 10.2 8.8 10.2 4.8 0 8.8-4.5 8.8-10.2C49.5 4.6 45.6 0 40.7 0z"), R(n10, "width", "530"), R(n10, "height", "530"), R(n10, "viewBox", "0 0 530 530"), R(n10, "xmlns", "http://www.w3.org/2000/svg"), R(n10, "xmlns:xlink", "http://www.w3.org/1999/xlink"), R(n10, "class", "svelte-1lt2k10"), R(e10, "class", _2 = k("floating-btn ".concat(t10[0])) + " svelte-1lt2k10");
    }, m(a2, _3) {
      O(a2, e10, _3), j(e10, n10), j(n10, r10), j(r10, i2), j(n10, o2), j(o2, s2), j(n10, l2), j(n10, c2), j(n10, u2), j(n10, f2), j(n10, d2), j(n10, p2), j(n10, h2), j(n10, g2), j(g2, v2), j(g2, m2), j(g2, y2), j(g2, b2), j(g2, x2), j(g2, $2), j(g2, w2), C2 || (T2 = M(e10, "click", t10[1]), C2 = true);
    }, p(t11, n11) {
      let [r11] = n11;
      1 & r11 && _2 !== (_2 = k("floating-btn ".concat(t11[0])) + " svelte-1lt2k10") && R(e10, "class", _2);
    }, i: a, o: a, d(t11) {
      t11 && E(e10), C2 = false, T2();
    } };
  }
  function ty(t10, e10, n10) {
    let { buttonPosition: r10 } = e10;
    return t10.$$set = (t11) => {
      "buttonPosition" in t11 && n10(0, r10 = t11.buttonPosition);
    }, [r10, function(e11) {
      K.call(this, t10, e11);
    }];
  }
  "u" > typeof window && (window.__svelte || (window.__svelte = { v: /* @__PURE__ */ new Set() })).v.add("4");
  class tb extends tg {
    constructor(t10) {
      super(), th(this, t10, ty, tm, h, { buttonPosition: 0 }, tv);
    }
  }
  let tx = [];
  function t$(t10) {
    let e10, n10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a, r10 = /* @__PURE__ */ new Set();
    function i2(n11) {
      if (h(t10, n11) && (t10 = n11, e10)) {
        let e11 = !tx.length;
        for (let e12 of r10) e12[1](), tx.push(e12, t10);
        if (e11) {
          for (let t11 = 0; t11 < tx.length; t11 += 2) tx[t11][0](tx[t11 + 1]);
          tx.length = 0;
        }
      }
    }
    function o2(e11) {
      i2(e11(t10));
    }
    return { set: i2, update: o2, subscribe: function(s2) {
      let l2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a, c2 = [s2, l2];
      return r10.add(c2), 1 === r10.size && (e10 = n10(i2, o2) || a), s2(t10), () => {
        r10.delete(c2), 0 === r10.size && e10 && (e10(), e10 = null);
      };
    } };
  }
  let tw = "__prosemirror-dev-toolkit__snapshots", t_ = t$([]), tk = t$(), tj = t$(), tC = true, tO = null;
  try {
    tO = localStorage.getItem(tw);
  } catch (t10) {
    tC = false;
  }
  if (tO && tO.length > 0) try {
    let t10 = JSON.parse(tO);
    t_.set(t10);
  } catch (t10) {
    console.error("Corrupted snapshots values in localStorage", t10);
  }
  function tE(t10, e10) {
    let n10 = t10.state.schema.nodeFromJSON(e10), r10 = t10.state.tr;
    r10.replaceWith(0, t10.state.doc.nodeSize - 2, n10.content), t10.dispatch(r10);
  }
  function tT(t10, e10) {
    let n10 = { name: t10, timestamp: Date.now(), doc: e10 };
    return t_.update((t11) => [n10, ...t11]), n10;
  }
  function tS(t10) {
    t_.update((e10) => e10.map((e11) => e11.timestamp === t10.timestamp ? t10 : e11));
  }
  function tq(t10, e10) {
    tE(t10, e10.doc), tj.set(void 0), tk.set(void 0);
  }
  function tD(t10) {
    let e10 = document.createElement("a"), n10 = new Blob([JSON.stringify(t10.doc)], { type: "application/json" });
    e10.href = URL.createObjectURL(n10), e10.download = `${t10.name}.json`, e10.click();
  }
  function tN(t10) {
    t_.update((e11) => e11.filter((e12) => e12.timestamp !== t10.timestamp));
    let e10 = v(tk);
    (null == e10 ? void 0 : e10.timestamp) === t10.timestamp && tk.set(void 0);
  }
  function tA(t10, e10) {
    let n10 = (n11) => {
      !t10 || n11.composedPath().includes(t10) || n11.defaultPrevented || e10();
    };
    return document.addEventListener("click", n10, true), { destroy() {
      document.removeEventListener("click", n10, true);
    } };
  }
  function tM(t10) {
    C(t10, "svelte-19h7j7n", ".paste-modal.svelte-19h7j7n.svelte-19h7j7n{font-size:15px;height:100%;left:0;position:fixed;top:0;width:100%;z-index:1000}.paste-modal.svelte-19h7j7n>form.svelte-19h7j7n{display:flex;height:100%;justify-content:center;padding:64px}.modal-bg.svelte-19h7j7n.svelte-19h7j7n{background:#000;height:100%;left:0;opacity:0.8;position:absolute;top:0;width:100%;z-index:-1}fieldset.svelte-19h7j7n.svelte-19h7j7n{border-color:transparent;width:100%;max-width:800px}.submit-container.svelte-19h7j7n.svelte-19h7j7n{position:relative;width:100%}button.svelte-19h7j7n.svelte-19h7j7n{cursor:pointer;padding:4px 8px;position:absolute;right:-6px;top:-32px}legend.svelte-19h7j7n.svelte-19h7j7n{color:white}textarea.svelte-19h7j7n.svelte-19h7j7n{background:#fefcfc;height:calc(100vh - 128px);width:100%}");
  }
  function tR(t10) {
    let e10, n10, r10, i2, o2, s2, l2, c2, u2, f2, h2, g2;
    return { c() {
      e10 = S("div"), n10 = S("div"), r10 = N(), i2 = S("form"), o2 = S("fieldset"), (s2 = S("div")).innerHTML = '<button class="svelte-19h7j7n">Submit</button>', l2 = N(), (c2 = S("legend")).textContent = "Doc", u2 = N(), f2 = S("textarea"), R(n10, "class", "modal-bg svelte-19h7j7n"), R(s2, "class", "submit-container svelte-19h7j7n"), R(c2, "class", "svelte-19h7j7n"), R(f2, "class", "svelte-19h7j7n"), R(o2, "class", "svelte-19h7j7n"), R(i2, "class", "paste-content svelte-19h7j7n"), R(e10, "class", "paste-modal svelte-19h7j7n"), L(e10, "hidden", !t10[0]);
    }, m(d2, v2) {
      if (O(d2, e10, v2), j(e10, n10), j(e10, r10), j(e10, i2), j(i2, o2), j(o2, s2), j(o2, l2), j(o2, c2), j(o2, u2), j(o2, f2), z(f2, t10[1]), !h2) {
        var m2, y2;
        g2 = [M(f2, "input", t10[4]), (m2 = tA.call(null, o2, t10[2])) && p(m2.destroy) ? m2.destroy : a, M(i2, "submit", (y2 = t10[3], function(t11) {
          return t11.preventDefault(), y2.call(this, t11);
        }))], h2 = true;
      }
    }, p(t11, n11) {
      let [r11] = n11;
      2 & r11 && z(f2, t11[1]), 1 & r11 && L(e10, "hidden", !t11[0]);
    }, i: a, o: a, d(t11) {
      t11 && E(e10), h2 = false, d(g2);
    } };
  }
  function tP(t10, e10, n10) {
    let r10, { isOpen: i2 } = e10, o2 = U();
    return t10.$$set = (t11) => {
      "isOpen" in t11 && n10(0, i2 = t11.isOpen);
    }, [i2, r10, function() {
      o2("close");
    }, function() {
      try {
        o2("submit", { doc: JSON.parse(r10) });
      } catch (t11) {
      }
    }, function() {
      n10(1, r10 = this.value);
    }];
  }
  t_.subscribe((t10) => {
    tC && localStorage.setItem(tw, JSON.stringify(t10));
  });
  class tI extends tg {
    constructor(t10) {
      super(), th(this, t10, tP, tR, h, { isOpen: 0 }, tM);
    }
  }
  function tz(t10) {
    C(t10, "svelte-10notzq", "ul.svelte-10notzq{display:flex;list-style:none;margin:0;overflow-x:scroll;padding:0}button.svelte-10notzq{background:transparent;border:0;border-bottom:2px solid transparent;color:#fff;cursor:pointer;height:100%;font-size:var(--font-medium);font-weight:400;padding:1em}button.svelte-10notzq:hover{background:rgba(255, 255, 255, 0.05)}button.active.svelte-10notzq{border-bottom:2px solid rgb(255, 162, 177)}");
  }
  function tL(t10) {
    let e10, n10, r10, i2, o2, s2, l2, c2, u2, f2, p2, h2, g2, v2, m2, y2, b2, x2, $2, w2;
    return { c() {
      e10 = S("ul"), n10 = S("li"), (r10 = S("button")).textContent = "STATE", i2 = N(), o2 = S("li"), (s2 = S("button")).textContent = "HISTORY", l2 = N(), c2 = S("li"), (u2 = S("button")).textContent = "PLUGINS", f2 = N(), p2 = S("li"), (h2 = S("button")).textContent = "SCHEMA", g2 = N(), v2 = S("li"), (m2 = S("button")).textContent = "STRUCTURE", y2 = N(), b2 = S("li"), (x2 = S("button")).textContent = "SNAPSHOTS", R(r10, "class", "svelte-10notzq"), L(r10, "active", "state" === t10[0]), R(s2, "class", "svelte-10notzq"), L(s2, "active", "history" === t10[0]), R(u2, "class", "svelte-10notzq"), L(u2, "active", "plugins" === t10[0]), R(h2, "class", "svelte-10notzq"), L(h2, "active", "schema" === t10[0]), R(m2, "class", "svelte-10notzq"), L(m2, "active", "structure" === t10[0]), R(x2, "class", "svelte-10notzq"), L(x2, "active", "snapshots" === t10[0]), R(e10, "class", "tabs-menu svelte-10notzq");
    }, m(a2, d2) {
      O(a2, e10, d2), j(e10, n10), j(n10, r10), j(e10, i2), j(e10, o2), j(o2, s2), j(e10, l2), j(e10, c2), j(c2, u2), j(e10, f2), j(e10, p2), j(p2, h2), j(e10, g2), j(e10, v2), j(v2, m2), j(e10, y2), j(e10, b2), j(b2, x2), $2 || (w2 = [M(r10, "click", t10[2]), M(s2, "click", t10[3]), M(u2, "click", t10[4]), M(h2, "click", t10[5]), M(m2, "click", t10[6]), M(x2, "click", t10[7])], $2 = true);
    }, p(t11, e11) {
      let [n11] = e11;
      1 & n11 && L(r10, "active", "state" === t11[0]), 1 & n11 && L(s2, "active", "history" === t11[0]), 1 & n11 && L(u2, "active", "plugins" === t11[0]), 1 & n11 && L(h2, "active", "schema" === t11[0]), 1 & n11 && L(m2, "active", "structure" === t11[0]), 1 & n11 && L(x2, "active", "snapshots" === t11[0]);
    }, i: a, o: a, d(t11) {
      t11 && E(e10), $2 = false, d(w2);
    } };
  }
  function tB(t10, e10, n10) {
    let { active: r10, onClickTab: i2 } = e10;
    return t10.$$set = (t11) => {
      "active" in t11 && n10(0, r10 = t11.active), "onClickTab" in t11 && n10(1, i2 = t11.onClickTab);
    }, [r10, i2, () => i2("state"), () => i2("history"), () => i2("plugins"), () => i2("schema"), () => i2("structure"), () => i2("snapshots")];
  }
  class tF extends tg {
    constructor(t10) {
      super(), th(this, t10, tB, tL, h, { active: 0, onClickTab: 1 }, tz);
    }
  }
  var tU = { exports: {} };
  (i = function() {
    this.Diff_Timeout = 1, this.Diff_EditCost = 4, this.Match_Threshold = 0.5, this.Match_Distance = 1e3, this.Patch_DeleteThreshold = 0.5, this.Patch_Margin = 4, this.Match_MaxBits = 32;
  }).Diff = function(t10, e10) {
    return [t10, e10];
  }, i.prototype.diff_main = function(t10, e10, n10, r10) {
    void 0 === r10 && (r10 = this.Diff_Timeout <= 0 ? Number.MAX_VALUE : (/* @__PURE__ */ new Date()).getTime() + 1e3 * this.Diff_Timeout);
    var o2 = r10;
    if (null == t10 || null == e10) throw Error("Null input. (diff_main)");
    if (t10 == e10) return t10 ? [new i.Diff(0, t10)] : [];
    void 0 === n10 && (n10 = true);
    var s2 = n10, l2 = this.diff_commonPrefix(t10, e10), a2 = t10.substring(0, l2);
    t10 = t10.substring(l2), e10 = e10.substring(l2), l2 = this.diff_commonSuffix(t10, e10);
    var c2 = t10.substring(t10.length - l2);
    t10 = t10.substring(0, t10.length - l2), e10 = e10.substring(0, e10.length - l2);
    var u2 = this.diff_compute_(t10, e10, s2, o2);
    return a2 && u2.unshift(new i.Diff(0, a2)), c2 && u2.push(new i.Diff(0, c2)), this.diff_cleanupMerge(u2), u2;
  }, i.prototype.diff_compute_ = function(t10, e10, n10, r10) {
    if (!t10) return [new i.Diff(1, e10)];
    if (!e10) return [new i.Diff(-1, t10)];
    var o2, s2 = t10.length > e10.length ? t10 : e10, l2 = t10.length > e10.length ? e10 : t10, a2 = s2.indexOf(l2);
    if (-1 != a2) return o2 = [new i.Diff(1, s2.substring(0, a2)), new i.Diff(0, l2), new i.Diff(1, s2.substring(a2 + l2.length))], t10.length > e10.length && (o2[0][0] = o2[2][0] = -1), o2;
    if (1 == l2.length) return [new i.Diff(-1, t10), new i.Diff(1, e10)];
    var c2 = this.diff_halfMatch_(t10, e10);
    if (c2) {
      var u2 = c2[0], f2 = c2[1], d2 = c2[2], p2 = c2[3], h2 = c2[4], g2 = this.diff_main(u2, d2, n10, r10), v2 = this.diff_main(f2, p2, n10, r10);
      return g2.concat([new i.Diff(0, h2)], v2);
    }
    return n10 && t10.length > 100 && e10.length > 100 ? this.diff_lineMode_(t10, e10, r10) : this.diff_bisect_(t10, e10, r10);
  }, i.prototype.diff_lineMode_ = function(t10, e10, n10) {
    var r10 = this.diff_linesToChars_(t10, e10);
    t10 = r10.chars1, e10 = r10.chars2;
    var o2 = r10.lineArray, s2 = this.diff_main(t10, e10, false, n10);
    this.diff_charsToLines_(s2, o2), this.diff_cleanupSemantic(s2), s2.push(new i.Diff(0, ""));
    for (var l2 = 0, a2 = 0, c2 = 0, u2 = "", f2 = ""; l2 < s2.length; ) {
      switch (s2[l2][0]) {
        case 1:
          c2++, f2 += s2[l2][1];
          break;
        case -1:
          a2++, u2 += s2[l2][1];
          break;
        case 0:
          if (a2 >= 1 && c2 >= 1) {
            s2.splice(l2 - a2 - c2, a2 + c2), l2 = l2 - a2 - c2;
            for (var d2 = this.diff_main(u2, f2, false, n10), p2 = d2.length - 1; p2 >= 0; p2--) s2.splice(l2, 0, d2[p2]);
            l2 += d2.length;
          }
          c2 = 0, a2 = 0, u2 = "", f2 = "";
      }
      l2++;
    }
    return s2.pop(), s2;
  }, i.prototype.diff_bisect_ = function(t10, e10, n10) {
    for (var r10 = t10.length, o2 = e10.length, s2 = Math.ceil((r10 + o2) / 2), l2 = 2 * s2, a2 = Array(l2), c2 = Array(l2), u2 = 0; u2 < l2; u2++) a2[u2] = -1, c2[u2] = -1;
    a2[s2 + 1] = 0, c2[s2 + 1] = 0;
    for (var f2 = r10 - o2, d2 = f2 % 2 != 0, p2 = 0, h2 = 0, g2 = 0, v2 = 0, m2 = 0; m2 < s2 && !((/* @__PURE__ */ new Date()).getTime() > n10); m2++) {
      for (var y2 = -m2 + p2; y2 <= m2 - h2; y2 += 2) {
        for (var b2, x2 = s2 + y2, $2 = (b2 = y2 == -m2 || y2 != m2 && a2[x2 - 1] < a2[x2 + 1] ? a2[x2 + 1] : a2[x2 - 1] + 1) - y2; b2 < r10 && $2 < o2 && t10.charAt(b2) == e10.charAt($2); ) b2++, $2++;
        if (a2[x2] = b2, b2 > r10) h2 += 2;
        else if ($2 > o2) p2 += 2;
        else if (d2) {
          var w2 = s2 + f2 - y2;
          if (w2 >= 0 && w2 < l2 && -1 != c2[w2]) {
            var _2 = r10 - c2[w2];
            if (b2 >= _2) return this.diff_bisectSplit_(t10, e10, b2, $2, n10);
          }
        }
      }
      for (var k2 = -m2 + g2; k2 <= m2 - v2; k2 += 2) {
        for (var _2, w2 = s2 + k2, j2 = (_2 = k2 == -m2 || k2 != m2 && c2[w2 - 1] < c2[w2 + 1] ? c2[w2 + 1] : c2[w2 - 1] + 1) - k2; _2 < r10 && j2 < o2 && t10.charAt(r10 - _2 - 1) == e10.charAt(o2 - j2 - 1); ) _2++, j2++;
        if (c2[w2] = _2, _2 > r10) v2 += 2;
        else if (j2 > o2) g2 += 2;
        else if (!d2) {
          var x2 = s2 + f2 - k2;
          if (x2 >= 0 && x2 < l2 && -1 != a2[x2]) {
            var b2 = a2[x2], $2 = s2 + b2 - x2;
            if (b2 >= (_2 = r10 - _2)) return this.diff_bisectSplit_(t10, e10, b2, $2, n10);
          }
        }
      }
    }
    return [new i.Diff(-1, t10), new i.Diff(1, e10)];
  }, i.prototype.diff_bisectSplit_ = function(t10, e10, n10, r10, i2) {
    var o2 = t10.substring(0, n10), s2 = e10.substring(0, r10), l2 = t10.substring(n10), a2 = e10.substring(r10), c2 = this.diff_main(o2, s2, false, i2), u2 = this.diff_main(l2, a2, false, i2);
    return c2.concat(u2);
  }, i.prototype.diff_linesToChars_ = function(t10, e10) {
    var n10 = [], r10 = {};
    function i2(t11) {
      for (var e11 = "", i3 = 0, s3 = -1, l2 = n10.length; s3 < t11.length - 1; ) {
        -1 == (s3 = t11.indexOf("\n", i3)) && (s3 = t11.length - 1);
        var a2 = t11.substring(i3, s3 + 1);
        (r10.hasOwnProperty ? r10.hasOwnProperty(a2) : void 0 !== r10[a2]) ? e11 += String.fromCharCode(r10[a2]) : (l2 == o2 && (a2 = t11.substring(i3), s3 = t11.length), e11 += String.fromCharCode(l2), r10[a2] = l2, n10[l2++] = a2), i3 = s3 + 1;
      }
      return e11;
    }
    n10[0] = "";
    var o2 = 4e4, s2 = i2(t10);
    return o2 = 65535, { chars1: s2, chars2: i2(e10), lineArray: n10 };
  }, i.prototype.diff_charsToLines_ = function(t10, e10) {
    for (var n10 = 0; n10 < t10.length; n10++) {
      for (var r10 = t10[n10][1], i2 = [], o2 = 0; o2 < r10.length; o2++) i2[o2] = e10[r10.charCodeAt(o2)];
      t10[n10][1] = i2.join("");
    }
  }, i.prototype.diff_commonPrefix = function(t10, e10) {
    if (!t10 || !e10 || t10.charAt(0) != e10.charAt(0)) return 0;
    for (var n10 = 0, r10 = Math.min(t10.length, e10.length), i2 = r10, o2 = 0; n10 < i2; ) t10.substring(o2, i2) == e10.substring(o2, i2) ? o2 = n10 = i2 : r10 = i2, i2 = Math.floor((r10 - n10) / 2 + n10);
    return i2;
  }, i.prototype.diff_commonSuffix = function(t10, e10) {
    if (!t10 || !e10 || t10.charAt(t10.length - 1) != e10.charAt(e10.length - 1)) return 0;
    for (var n10 = 0, r10 = Math.min(t10.length, e10.length), i2 = r10, o2 = 0; n10 < i2; ) t10.substring(t10.length - i2, t10.length - o2) == e10.substring(e10.length - i2, e10.length - o2) ? o2 = n10 = i2 : r10 = i2, i2 = Math.floor((r10 - n10) / 2 + n10);
    return i2;
  }, i.prototype.diff_commonOverlap_ = function(t10, e10) {
    var n10 = t10.length, r10 = e10.length;
    if (0 == n10 || 0 == r10) return 0;
    n10 > r10 ? t10 = t10.substring(n10 - r10) : n10 < r10 && (e10 = e10.substring(0, n10));
    var i2 = Math.min(n10, r10);
    if (t10 == e10) return i2;
    for (var o2 = 0, s2 = 1; ; ) {
      var l2 = t10.substring(i2 - s2), a2 = e10.indexOf(l2);
      if (-1 == a2) return o2;
      s2 += a2, (0 == a2 || t10.substring(i2 - s2) == e10.substring(0, s2)) && (o2 = s2, s2++);
    }
  }, i.prototype.diff_halfMatch_ = function(t10, e10) {
    if (this.Diff_Timeout <= 0) return null;
    var n10, r10, i2, o2, s2, l2 = t10.length > e10.length ? t10 : e10, a2 = t10.length > e10.length ? e10 : t10;
    if (l2.length < 4 || 2 * a2.length < l2.length) return null;
    var c2 = this;
    function u2(t11, e11, n11) {
      for (var r11, i3, o3, s3, l3 = t11.substring(n11, n11 + Math.floor(t11.length / 4)), a3 = -1, u3 = ""; -1 != (a3 = e11.indexOf(l3, a3 + 1)); ) {
        var f3 = c2.diff_commonPrefix(t11.substring(n11), e11.substring(a3)), d3 = c2.diff_commonSuffix(t11.substring(0, n11), e11.substring(0, a3));
        u3.length < d3 + f3 && (u3 = e11.substring(a3 - d3, a3) + e11.substring(a3, a3 + f3), r11 = t11.substring(0, n11 - d3), i3 = t11.substring(n11 + f3), o3 = e11.substring(0, a3 - d3), s3 = e11.substring(a3 + f3));
      }
      return 2 * u3.length >= t11.length ? [r11, i3, o3, s3, u3] : null;
    }
    var f2 = u2(l2, a2, Math.ceil(l2.length / 4)), d2 = u2(l2, a2, Math.ceil(l2.length / 2));
    return f2 || d2 ? (n10 = d2 ? f2 && f2[4].length > d2[4].length ? f2 : d2 : f2, t10.length > e10.length ? (r10 = n10[0], i2 = n10[1], o2 = n10[2], s2 = n10[3]) : (o2 = n10[0], s2 = n10[1], r10 = n10[2], i2 = n10[3]), [r10, i2, o2, s2, n10[4]]) : null;
  }, i.prototype.diff_cleanupSemantic = function(t10) {
    for (var e10 = false, n10 = [], r10 = 0, o2 = null, s2 = 0, l2 = 0, a2 = 0, c2 = 0, u2 = 0; s2 < t10.length; ) 0 == t10[s2][0] ? (n10[r10++] = s2, l2 = c2, a2 = u2, c2 = 0, u2 = 0, o2 = t10[s2][1]) : (1 == t10[s2][0] ? c2 += t10[s2][1].length : u2 += t10[s2][1].length, o2 && o2.length <= Math.max(l2, a2) && o2.length <= Math.max(c2, u2) && (t10.splice(n10[r10 - 1], 0, new i.Diff(-1, o2)), t10[n10[r10 - 1] + 1][0] = 1, r10--, s2 = --r10 > 0 ? n10[r10 - 1] : -1, l2 = 0, a2 = 0, c2 = 0, u2 = 0, o2 = null, e10 = true)), s2++;
    for (e10 && this.diff_cleanupMerge(t10), this.diff_cleanupSemanticLossless(t10), s2 = 1; s2 < t10.length; ) {
      if (-1 == t10[s2 - 1][0] && 1 == t10[s2][0]) {
        var f2 = t10[s2 - 1][1], d2 = t10[s2][1], p2 = this.diff_commonOverlap_(f2, d2), h2 = this.diff_commonOverlap_(d2, f2);
        p2 >= h2 ? (p2 >= f2.length / 2 || p2 >= d2.length / 2) && (t10.splice(s2, 0, new i.Diff(0, d2.substring(0, p2))), t10[s2 - 1][1] = f2.substring(0, f2.length - p2), t10[s2 + 1][1] = d2.substring(p2), s2++) : (h2 >= f2.length / 2 || h2 >= d2.length / 2) && (t10.splice(s2, 0, new i.Diff(0, f2.substring(0, h2))), t10[s2 - 1][0] = 1, t10[s2 - 1][1] = d2.substring(0, d2.length - h2), t10[s2 + 1][0] = -1, t10[s2 + 1][1] = f2.substring(h2), s2++), s2++;
      }
      s2++;
    }
  }, i.prototype.diff_cleanupSemanticLossless = function(t10) {
    function e10(t11, e11) {
      if (!t11 || !e11) return 6;
      var n11 = t11.charAt(t11.length - 1), r11 = e11.charAt(0), o3 = n11.match(i.nonAlphaNumericRegex_), s3 = r11.match(i.nonAlphaNumericRegex_), l3 = o3 && n11.match(i.whitespaceRegex_), a3 = s3 && r11.match(i.whitespaceRegex_), c3 = l3 && n11.match(i.linebreakRegex_), u3 = a3 && r11.match(i.linebreakRegex_), f3 = c3 && t11.match(i.blanklineEndRegex_), d3 = u3 && e11.match(i.blanklineStartRegex_);
      if (f3 || d3) return 5;
      if (c3 || u3) return 4;
      if (o3 && !l3 && a3) return 3;
      if (l3 || a3) return 2;
      if (o3 || s3) return 1;
      return 0;
    }
    for (var n10 = 1; n10 < t10.length - 1; ) {
      if (0 == t10[n10 - 1][0] && 0 == t10[n10 + 1][0]) {
        var r10 = t10[n10 - 1][1], o2 = t10[n10][1], s2 = t10[n10 + 1][1], l2 = this.diff_commonSuffix(r10, o2);
        if (l2) {
          var a2 = o2.substring(o2.length - l2);
          r10 = r10.substring(0, r10.length - l2), o2 = a2 + o2.substring(0, o2.length - l2), s2 = a2 + s2;
        }
        for (var c2 = r10, u2 = o2, f2 = s2, d2 = e10(r10, o2) + e10(o2, s2); o2.charAt(0) === s2.charAt(0); ) {
          r10 += o2.charAt(0), o2 = o2.substring(1) + s2.charAt(0), s2 = s2.substring(1);
          var p2 = e10(r10, o2) + e10(o2, s2);
          p2 >= d2 && (d2 = p2, c2 = r10, u2 = o2, f2 = s2);
        }
        t10[n10 - 1][1] != c2 && (c2 ? t10[n10 - 1][1] = c2 : (t10.splice(n10 - 1, 1), n10--), t10[n10][1] = u2, f2 ? t10[n10 + 1][1] = f2 : (t10.splice(n10 + 1, 1), n10--));
      }
      n10++;
    }
  }, i.nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/, i.whitespaceRegex_ = /\s/, i.linebreakRegex_ = /[\r\n]/, i.blanklineEndRegex_ = /\n\r?\n$/, i.blanklineStartRegex_ = /^\r?\n\r?\n/, i.prototype.diff_cleanupEfficiency = function(t10) {
    for (var e10 = false, n10 = [], r10 = 0, o2 = null, s2 = 0, l2 = false, a2 = false, c2 = false, u2 = false; s2 < t10.length; ) 0 == t10[s2][0] ? (t10[s2][1].length < this.Diff_EditCost && (c2 || u2) ? (n10[r10++] = s2, l2 = c2, a2 = u2, o2 = t10[s2][1]) : (r10 = 0, o2 = null), c2 = u2 = false) : (-1 == t10[s2][0] ? u2 = true : c2 = true, o2 && (l2 && a2 && c2 && u2 || o2.length < this.Diff_EditCost / 2 && l2 + a2 + c2 + u2 == 3) && (t10.splice(n10[r10 - 1], 0, new i.Diff(-1, o2)), t10[n10[r10 - 1] + 1][0] = 1, r10--, o2 = null, l2 && a2 ? (c2 = u2 = true, r10 = 0) : (s2 = --r10 > 0 ? n10[r10 - 1] : -1, c2 = u2 = false), e10 = true)), s2++;
    e10 && this.diff_cleanupMerge(t10);
  }, i.prototype.diff_cleanupMerge = function(t10) {
    t10.push(new i.Diff(0, ""));
    for (var e10, n10 = 0, r10 = 0, o2 = 0, s2 = "", l2 = ""; n10 < t10.length; ) switch (t10[n10][0]) {
      case 1:
        o2++, l2 += t10[n10][1], n10++;
        break;
      case -1:
        r10++, s2 += t10[n10][1], n10++;
        break;
      case 0:
        r10 + o2 > 1 ? (0 !== r10 && 0 !== o2 && (0 !== (e10 = this.diff_commonPrefix(l2, s2)) && (n10 - r10 - o2 > 0 && 0 == t10[n10 - r10 - o2 - 1][0] ? t10[n10 - r10 - o2 - 1][1] += l2.substring(0, e10) : (t10.splice(0, 0, new i.Diff(0, l2.substring(0, e10))), n10++), l2 = l2.substring(e10), s2 = s2.substring(e10)), 0 !== (e10 = this.diff_commonSuffix(l2, s2)) && (t10[n10][1] = l2.substring(l2.length - e10) + t10[n10][1], l2 = l2.substring(0, l2.length - e10), s2 = s2.substring(0, s2.length - e10))), n10 -= r10 + o2, t10.splice(n10, r10 + o2), s2.length && (t10.splice(n10, 0, new i.Diff(-1, s2)), n10++), l2.length && (t10.splice(n10, 0, new i.Diff(1, l2)), n10++), n10++) : 0 !== n10 && 0 == t10[n10 - 1][0] ? (t10[n10 - 1][1] += t10[n10][1], t10.splice(n10, 1)) : n10++, o2 = 0, r10 = 0, s2 = "", l2 = "";
    }
    "" === t10[t10.length - 1][1] && t10.pop();
    var a2 = false;
    for (n10 = 1; n10 < t10.length - 1; ) 0 == t10[n10 - 1][0] && 0 == t10[n10 + 1][0] && (t10[n10][1].substring(t10[n10][1].length - t10[n10 - 1][1].length) == t10[n10 - 1][1] ? (t10[n10][1] = t10[n10 - 1][1] + t10[n10][1].substring(0, t10[n10][1].length - t10[n10 - 1][1].length), t10[n10 + 1][1] = t10[n10 - 1][1] + t10[n10 + 1][1], t10.splice(n10 - 1, 1), a2 = true) : t10[n10][1].substring(0, t10[n10 + 1][1].length) == t10[n10 + 1][1] && (t10[n10 - 1][1] += t10[n10 + 1][1], t10[n10][1] = t10[n10][1].substring(t10[n10 + 1][1].length) + t10[n10 + 1][1], t10.splice(n10 + 1, 1), a2 = true)), n10++;
    a2 && this.diff_cleanupMerge(t10);
  }, i.prototype.diff_xIndex = function(t10, e10) {
    var n10, r10 = 0, i2 = 0, o2 = 0, s2 = 0;
    for (n10 = 0; n10 < t10.length && (1 !== t10[n10][0] && (r10 += t10[n10][1].length), -1 !== t10[n10][0] && (i2 += t10[n10][1].length), !(r10 > e10)); n10++) o2 = r10, s2 = i2;
    return t10.length != n10 && -1 === t10[n10][0] ? s2 : s2 + (e10 - o2);
  }, i.prototype.diff_prettyHtml = function(t10) {
    for (var e10 = [], n10 = /&/g, r10 = /</g, i2 = />/g, o2 = /\n/g, s2 = 0; s2 < t10.length; s2++) {
      var l2 = t10[s2][0], a2 = t10[s2][1].replace(n10, "&amp;").replace(r10, "&lt;").replace(i2, "&gt;").replace(o2, "&para;<br>");
      switch (l2) {
        case 1:
          e10[s2] = '<ins style="background:#e6ffe6;">' + a2 + "</ins>";
          break;
        case -1:
          e10[s2] = '<del style="background:#ffe6e6;">' + a2 + "</del>";
          break;
        case 0:
          e10[s2] = "<span>" + a2 + "</span>";
      }
    }
    return e10.join("");
  }, i.prototype.diff_text1 = function(t10) {
    for (var e10 = [], n10 = 0; n10 < t10.length; n10++) 1 !== t10[n10][0] && (e10[n10] = t10[n10][1]);
    return e10.join("");
  }, i.prototype.diff_text2 = function(t10) {
    for (var e10 = [], n10 = 0; n10 < t10.length; n10++) -1 !== t10[n10][0] && (e10[n10] = t10[n10][1]);
    return e10.join("");
  }, i.prototype.diff_levenshtein = function(t10) {
    for (var e10 = 0, n10 = 0, r10 = 0, i2 = 0; i2 < t10.length; i2++) {
      var o2 = t10[i2][0], s2 = t10[i2][1];
      switch (o2) {
        case 1:
          n10 += s2.length;
          break;
        case -1:
          r10 += s2.length;
          break;
        case 0:
          e10 += Math.max(n10, r10), n10 = 0, r10 = 0;
      }
    }
    return e10 + Math.max(n10, r10);
  }, i.prototype.diff_toDelta = function(t10) {
    for (var e10 = [], n10 = 0; n10 < t10.length; n10++) switch (t10[n10][0]) {
      case 1:
        e10[n10] = "+" + encodeURI(t10[n10][1]);
        break;
      case -1:
        e10[n10] = "-" + t10[n10][1].length;
        break;
      case 0:
        e10[n10] = "=" + t10[n10][1].length;
    }
    return e10.join("	").replace(/%20/g, " ");
  }, i.prototype.diff_fromDelta = function(t10, e10) {
    for (var n10 = [], r10 = 0, o2 = 0, s2 = e10.split(/\t/g), l2 = 0; l2 < s2.length; l2++) {
      var a2 = s2[l2].substring(1);
      switch (s2[l2].charAt(0)) {
        case "+":
          try {
            n10[r10++] = new i.Diff(1, decodeURI(a2));
          } catch (t11) {
            throw Error("Illegal escape in diff_fromDelta: " + a2);
          }
          break;
        case "-":
        case "=":
          var c2 = parseInt(a2, 10);
          if (isNaN(c2) || c2 < 0) throw Error("Invalid number in diff_fromDelta: " + a2);
          var u2 = t10.substring(o2, o2 += c2);
          "=" == s2[l2].charAt(0) ? n10[r10++] = new i.Diff(0, u2) : n10[r10++] = new i.Diff(-1, u2);
          break;
        default:
          if (s2[l2]) throw Error("Invalid diff operation in diff_fromDelta: " + s2[l2]);
      }
    }
    if (o2 != t10.length) throw Error("Delta length (" + o2 + ") does not equal source text length (" + t10.length + ").");
    return n10;
  }, i.prototype.match_main = function(t10, e10, n10) {
    if (null == t10 || null == e10 || null == n10) throw Error("Null input. (match_main)");
    return (n10 = Math.max(0, Math.min(n10, t10.length)), t10 == e10) ? 0 : t10.length ? t10.substring(n10, n10 + e10.length) == e10 ? n10 : this.match_bitap_(t10, e10, n10) : -1;
  }, i.prototype.match_bitap_ = function(t10, e10, n10) {
    if (e10.length > this.Match_MaxBits) throw Error("Pattern too long for this browser.");
    var r10, i2, o2, s2 = this.match_alphabet_(e10), l2 = this;
    function a2(t11, r11) {
      var i3 = t11 / e10.length, o3 = Math.abs(n10 - r11);
      return l2.Match_Distance ? i3 + o3 / l2.Match_Distance : o3 ? 1 : i3;
    }
    var c2 = this.Match_Threshold, u2 = t10.indexOf(e10, n10);
    -1 != u2 && (c2 = Math.min(a2(0, u2), c2), -1 != (u2 = t10.lastIndexOf(e10, n10 + e10.length)) && (c2 = Math.min(a2(0, u2), c2)));
    var f2 = 1 << e10.length - 1;
    u2 = -1;
    for (var d2 = e10.length + t10.length, p2 = 0; p2 < e10.length; p2++) {
      for (r10 = 0, i2 = d2; r10 < i2; ) a2(p2, n10 + i2) <= c2 ? r10 = i2 : d2 = i2, i2 = Math.floor((d2 - r10) / 2 + r10);
      d2 = i2;
      var h2 = Math.max(1, n10 - i2 + 1), g2 = Math.min(n10 + i2, t10.length) + e10.length, v2 = Array(g2 + 2);
      v2[g2 + 1] = (1 << p2) - 1;
      for (var m2 = g2; m2 >= h2; m2--) {
        var y2 = s2[t10.charAt(m2 - 1)];
        if (0 === p2 ? v2[m2] = (v2[m2 + 1] << 1 | 1) & y2 : v2[m2] = (v2[m2 + 1] << 1 | 1) & y2 | ((o2[m2 + 1] | o2[m2]) << 1 | 1) | o2[m2 + 1], v2[m2] & f2) {
          var b2 = a2(p2, m2 - 1);
          if (b2 <= c2) if (c2 = b2, (u2 = m2 - 1) > n10) h2 = Math.max(1, 2 * n10 - u2);
          else break;
        }
      }
      if (a2(p2 + 1, n10) > c2) break;
      o2 = v2;
    }
    return u2;
  }, i.prototype.match_alphabet_ = function(t10) {
    for (var e10 = {}, n10 = 0; n10 < t10.length; n10++) e10[t10.charAt(n10)] = 0;
    for (var n10 = 0; n10 < t10.length; n10++) e10[t10.charAt(n10)] |= 1 << t10.length - n10 - 1;
    return e10;
  }, i.prototype.patch_addContext_ = function(t10, e10) {
    if (0 != e10.length) {
      if (null === t10.start2) throw Error("patch not initialized");
      for (var n10 = e10.substring(t10.start2, t10.start2 + t10.length1), r10 = 0; e10.indexOf(n10) != e10.lastIndexOf(n10) && n10.length < this.Match_MaxBits - this.Patch_Margin - this.Patch_Margin; ) r10 += this.Patch_Margin, n10 = e10.substring(t10.start2 - r10, t10.start2 + t10.length1 + r10);
      r10 += this.Patch_Margin;
      var o2 = e10.substring(t10.start2 - r10, t10.start2);
      o2 && t10.diffs.unshift(new i.Diff(0, o2));
      var s2 = e10.substring(t10.start2 + t10.length1, t10.start2 + t10.length1 + r10);
      s2 && t10.diffs.push(new i.Diff(0, s2)), t10.start1 -= o2.length, t10.start2 -= o2.length, t10.length1 += o2.length + s2.length, t10.length2 += o2.length + s2.length;
    }
  }, i.prototype.patch_make = function(t10, e10, n10) {
    if ("string" == typeof t10 && "string" == typeof e10 && void 0 === n10) r10 = t10, (o2 = this.diff_main(r10, e10, true)).length > 2 && (this.diff_cleanupSemantic(o2), this.diff_cleanupEfficiency(o2));
    else if (t10 && "object" == typeof t10 && void 0 === e10 && void 0 === n10) o2 = t10, r10 = this.diff_text1(o2);
    else if ("string" == typeof t10 && e10 && "object" == typeof e10 && void 0 === n10) r10 = t10, o2 = e10;
    else if ("string" == typeof t10 && "string" == typeof e10 && n10 && "object" == typeof n10) r10 = t10, o2 = n10;
    else throw Error("Unknown call format to patch_make.");
    if (0 === o2.length) return [];
    for (var r10, o2, s2 = [], l2 = new i.patch_obj(), a2 = 0, c2 = 0, u2 = 0, f2 = r10, d2 = r10, p2 = 0; p2 < o2.length; p2++) {
      var h2 = o2[p2][0], g2 = o2[p2][1];
      switch (!a2 && 0 !== h2 && (l2.start1 = c2, l2.start2 = u2), h2) {
        case 1:
          l2.diffs[a2++] = o2[p2], l2.length2 += g2.length, d2 = d2.substring(0, u2) + g2 + d2.substring(u2);
          break;
        case -1:
          l2.length1 += g2.length, l2.diffs[a2++] = o2[p2], d2 = d2.substring(0, u2) + d2.substring(u2 + g2.length);
          break;
        case 0:
          g2.length <= 2 * this.Patch_Margin && a2 && o2.length != p2 + 1 ? (l2.diffs[a2++] = o2[p2], l2.length1 += g2.length, l2.length2 += g2.length) : g2.length >= 2 * this.Patch_Margin && a2 && (this.patch_addContext_(l2, f2), s2.push(l2), l2 = new i.patch_obj(), a2 = 0, f2 = d2, c2 = u2);
      }
      1 !== h2 && (c2 += g2.length), -1 !== h2 && (u2 += g2.length);
    }
    return a2 && (this.patch_addContext_(l2, f2), s2.push(l2)), s2;
  }, i.prototype.patch_deepCopy = function(t10) {
    for (var e10 = [], n10 = 0; n10 < t10.length; n10++) {
      var r10 = t10[n10], o2 = new i.patch_obj();
      o2.diffs = [];
      for (var s2 = 0; s2 < r10.diffs.length; s2++) o2.diffs[s2] = new i.Diff(r10.diffs[s2][0], r10.diffs[s2][1]);
      o2.start1 = r10.start1, o2.start2 = r10.start2, o2.length1 = r10.length1, o2.length2 = r10.length2, e10[n10] = o2;
    }
    return e10;
  }, i.prototype.patch_apply = function(t10, e10) {
    if (0 == t10.length) return [e10, []];
    t10 = this.patch_deepCopy(t10);
    var n10 = this.patch_addPadding(t10);
    e10 = n10 + e10 + n10, this.patch_splitMax(t10);
    for (var r10 = 0, i2 = [], o2 = 0; o2 < t10.length; o2++) {
      var s2 = t10[o2].start2 + r10, l2 = this.diff_text1(t10[o2].diffs), a2 = -1;
      if (l2.length > this.Match_MaxBits ? -1 != (u2 = this.match_main(e10, l2.substring(0, this.Match_MaxBits), s2)) && (-1 == (a2 = this.match_main(e10, l2.substring(l2.length - this.Match_MaxBits), s2 + l2.length - this.Match_MaxBits)) || u2 >= a2) && (u2 = -1) : u2 = this.match_main(e10, l2, s2), -1 == u2) i2[o2] = false, r10 -= t10[o2].length2 - t10[o2].length1;
      else if (i2[o2] = true, r10 = u2 - s2, f2 = -1 == a2 ? e10.substring(u2, u2 + l2.length) : e10.substring(u2, a2 + this.Match_MaxBits), l2 == f2) e10 = e10.substring(0, u2) + this.diff_text2(t10[o2].diffs) + e10.substring(u2 + l2.length);
      else {
        var c2 = this.diff_main(l2, f2, false);
        if (l2.length > this.Match_MaxBits && this.diff_levenshtein(c2) / l2.length > this.Patch_DeleteThreshold) i2[o2] = false;
        else {
          this.diff_cleanupSemanticLossless(c2);
          for (var u2, f2, d2, p2 = 0, h2 = 0; h2 < t10[o2].diffs.length; h2++) {
            var g2 = t10[o2].diffs[h2];
            0 !== g2[0] && (d2 = this.diff_xIndex(c2, p2)), 1 === g2[0] ? e10 = e10.substring(0, u2 + d2) + g2[1] + e10.substring(u2 + d2) : -1 === g2[0] && (e10 = e10.substring(0, u2 + d2) + e10.substring(u2 + this.diff_xIndex(c2, p2 + g2[1].length))), -1 !== g2[0] && (p2 += g2[1].length);
          }
        }
      }
    }
    return [e10 = e10.substring(n10.length, e10.length - n10.length), i2];
  }, i.prototype.patch_addPadding = function(t10) {
    for (var e10 = this.Patch_Margin, n10 = "", r10 = 1; r10 <= e10; r10++) n10 += String.fromCharCode(r10);
    for (var r10 = 0; r10 < t10.length; r10++) t10[r10].start1 += e10, t10[r10].start2 += e10;
    var o2 = t10[0], s2 = o2.diffs;
    if (0 == s2.length || 0 != s2[0][0]) s2.unshift(new i.Diff(0, n10)), o2.start1 -= e10, o2.start2 -= e10, o2.length1 += e10, o2.length2 += e10;
    else if (e10 > s2[0][1].length) {
      var l2 = e10 - s2[0][1].length;
      s2[0][1] = n10.substring(s2[0][1].length) + s2[0][1], o2.start1 -= l2, o2.start2 -= l2, o2.length1 += l2, o2.length2 += l2;
    }
    if (0 == (s2 = (o2 = t10[t10.length - 1]).diffs).length || 0 != s2[s2.length - 1][0]) s2.push(new i.Diff(0, n10)), o2.length1 += e10, o2.length2 += e10;
    else if (e10 > s2[s2.length - 1][1].length) {
      var l2 = e10 - s2[s2.length - 1][1].length;
      s2[s2.length - 1][1] += n10.substring(0, l2), o2.length1 += l2, o2.length2 += l2;
    }
    return n10;
  }, i.prototype.patch_splitMax = function(t10) {
    for (var e10 = this.Match_MaxBits, n10 = 0; n10 < t10.length; n10++) if (!(t10[n10].length1 <= e10)) {
      var r10 = t10[n10];
      t10.splice(n10--, 1);
      for (var o2 = r10.start1, s2 = r10.start2, l2 = ""; 0 !== r10.diffs.length; ) {
        var a2 = new i.patch_obj(), c2 = true;
        for (a2.start1 = o2 - l2.length, a2.start2 = s2 - l2.length, "" !== l2 && (a2.length1 = a2.length2 = l2.length, a2.diffs.push(new i.Diff(0, l2))); 0 !== r10.diffs.length && a2.length1 < e10 - this.Patch_Margin; ) {
          var u2 = r10.diffs[0][0], f2 = r10.diffs[0][1];
          1 === u2 ? (a2.length2 += f2.length, s2 += f2.length, a2.diffs.push(r10.diffs.shift()), c2 = false) : -1 === u2 && 1 == a2.diffs.length && 0 == a2.diffs[0][0] && f2.length > 2 * e10 ? (a2.length1 += f2.length, o2 += f2.length, c2 = false, a2.diffs.push(new i.Diff(u2, f2)), r10.diffs.shift()) : (f2 = f2.substring(0, e10 - a2.length1 - this.Patch_Margin), a2.length1 += f2.length, o2 += f2.length, 0 === u2 ? (a2.length2 += f2.length, s2 += f2.length) : c2 = false, a2.diffs.push(new i.Diff(u2, f2)), f2 == r10.diffs[0][1] ? r10.diffs.shift() : r10.diffs[0][1] = r10.diffs[0][1].substring(f2.length));
        }
        l2 = (l2 = this.diff_text2(a2.diffs)).substring(l2.length - this.Patch_Margin);
        var d2 = this.diff_text1(r10.diffs).substring(0, this.Patch_Margin);
        "" !== d2 && (a2.length1 += d2.length, a2.length2 += d2.length, 0 !== a2.diffs.length && 0 === a2.diffs[a2.diffs.length - 1][0] ? a2.diffs[a2.diffs.length - 1][1] += d2 : a2.diffs.push(new i.Diff(0, d2))), c2 || t10.splice(++n10, 0, a2);
      }
    }
  }, i.prototype.patch_toText = function(t10) {
    for (var e10 = [], n10 = 0; n10 < t10.length; n10++) e10[n10] = t10[n10];
    return e10.join("");
  }, i.prototype.patch_fromText = function(t10) {
    var e10 = [];
    if (!t10) return e10;
    for (var n10 = t10.split("\n"), r10 = 0, o2 = /^@@ -(\d+),?(\d*) \+(\d+),?(\d*) @@$/; r10 < n10.length; ) {
      var s2 = n10[r10].match(o2);
      if (!s2) throw Error("Invalid patch string: " + n10[r10]);
      var l2 = new i.patch_obj();
      for (e10.push(l2), l2.start1 = parseInt(s2[1], 10), "" === s2[2] ? (l2.start1--, l2.length1 = 1) : "0" == s2[2] ? l2.length1 = 0 : (l2.start1--, l2.length1 = parseInt(s2[2], 10)), l2.start2 = parseInt(s2[3], 10), "" === s2[4] ? (l2.start2--, l2.length2 = 1) : "0" == s2[4] ? l2.length2 = 0 : (l2.start2--, l2.length2 = parseInt(s2[4], 10)), r10++; r10 < n10.length; ) {
        var a2 = n10[r10].charAt(0);
        try {
          var c2 = decodeURI(n10[r10].substring(1));
        } catch (t11) {
          throw Error("Illegal escape in patch_fromText: " + c2);
        }
        if ("-" == a2) l2.diffs.push(new i.Diff(-1, c2));
        else if ("+" == a2) l2.diffs.push(new i.Diff(1, c2));
        else if (" " == a2) l2.diffs.push(new i.Diff(0, c2));
        else if ("@" == a2) break;
        else if ("" === a2) ;
        else throw Error('Invalid patch mode "' + a2 + '" in: ' + c2);
        r10++;
      }
    }
    return e10;
  }, i.patch_obj = function() {
    this.diffs = [], this.start1 = null, this.start2 = null, this.length1 = 0, this.length2 = 0;
  }, i.patch_obj.prototype.toString = function() {
    t10 = 0 === this.length1 ? this.start1 + ",0" : 1 == this.length1 ? this.start1 + 1 : this.start1 + 1 + "," + this.length1;
    for (var t10, e10, n10 = 0 === this.length2 ? this.start2 + ",0" : 1 == this.length2 ? this.start2 + 1 : this.start2 + 1 + "," + this.length2, r10 = ["@@ -" + t10 + " +" + n10 + " @@\n"], i2 = 0; i2 < this.diffs.length; i2++) {
      switch (this.diffs[i2][0]) {
        case 1:
          e10 = "+";
          break;
        case -1:
          e10 = "-";
          break;
        case 0:
          e10 = " ";
      }
      r10[i2 + 1] = e10 + encodeURI(this.diffs[i2][1]) + "\n";
    }
    return r10.join("").replace(/%20/g, " ");
  }, tU.exports = i, tU.exports.diff_match_patch = i, tU.exports.DIFF_DELETE = -1, tU.exports.DIFF_INSERT = 1, tU.exports.DIFF_EQUAL = 0;
  var tH = (o = tU.exports) && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o, tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t10) {
    return typeof t10;
  } : function(t10) {
    return t10 && "function" == typeof Symbol && t10.constructor === Symbol && t10 !== Symbol.prototype ? "symbol" : typeof t10;
  }, tK = function(t10, e10) {
    if (!(t10 instanceof e10)) throw TypeError("Cannot call a class as a function");
  }, tG = /* @__PURE__ */ (function() {
    function t10(t11, e10) {
      for (var n10 = 0; n10 < e10.length; n10++) {
        var r10 = e10[n10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(t11, r10.key, r10);
      }
    }
    return function(e10, n10, r10) {
      return n10 && t10(e10.prototype, n10), r10 && t10(e10, r10), e10;
    };
  })(), tJ = function t10(e10, n10, r10) {
    null === e10 && (e10 = Function.prototype);
    var i2 = Object.getOwnPropertyDescriptor(e10, n10);
    if (void 0 === i2) {
      var o2 = Object.getPrototypeOf(e10);
      if (null === o2) return;
      return t10(o2, n10, r10);
    }
    if ("value" in i2) return i2.value;
    var s2 = i2.get;
    if (void 0 !== s2) return s2.call(r10);
  }, tY = function(t10, e10) {
    if ("function" != typeof e10 && null !== e10) throw TypeError("Super expression must either be null or a function, not " + typeof e10);
    t10.prototype = Object.create(e10 && e10.prototype, { constructor: { value: t10, enumerable: false, writable: true, configurable: true } }), e10 && (Object.setPrototypeOf ? Object.setPrototypeOf(t10, e10) : t10.__proto__ = e10);
  }, tW = function(t10, e10) {
    if (!t10) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e10 && ("object" == typeof e10 || "function" == typeof e10) ? e10 : t10;
  }, tQ = (function() {
    function t10(e10) {
      tK(this, t10), this.selfOptions = e10 || {}, this.pipes = {};
    }
    return tG(t10, [{ key: "options", value: function(t11) {
      return t11 && (this.selfOptions = t11), this.selfOptions;
    } }, { key: "pipe", value: function(t11, e10) {
      var n10 = e10;
      if ("string" == typeof t11) if (void 0 === n10) return this.pipes[t11];
      else this.pipes[t11] = n10;
      if (t11 && t11.name) {
        if ((n10 = t11).processor === this) return n10;
        this.pipes[n10.name] = n10;
      }
      return n10.processor = this, n10;
    } }, { key: "process", value: function(t11, e10) {
      var n10 = t11;
      n10.options = this.options();
      for (var r10 = e10 || t11.pipe || "default", i2 = void 0, o2 = void 0; r10; ) void 0 !== n10.nextAfterChildren && (n10.next = n10.nextAfterChildren, n10.nextAfterChildren = null), "string" == typeof r10 && (r10 = this.pipe(r10)), r10.process(n10), o2 = n10, i2 = r10, r10 = null, n10 && n10.next && (n10 = n10.next, r10 = o2.nextPipe || n10.pipe || i2);
      return n10.hasResult ? n10.result : void 0;
    } }]), t10;
  })(), tZ = (function() {
    function t10(e10) {
      tK(this, t10), this.name = e10, this.filters = [];
    }
    return tG(t10, [{ key: "process", value: function(t11) {
      if (!this.processor) throw Error("add this pipe to a processor before using it");
      for (var e10 = this.debug, n10 = this.filters.length, r10 = 0; r10 < n10; r10++) {
        var i2 = this.filters[r10];
        if (e10 && this.log("filter: " + i2.filterName), i2(t11), (void 0 === t11 ? "undefined" : tV(t11)) === "object" && t11.exiting) {
          t11.exiting = false;
          break;
        }
      }
      !t11.next && this.resultCheck && this.resultCheck(t11);
    } }, { key: "log", value: function(t11) {
      console.log("[jsondiffpatch] " + this.name + " pipe, " + t11);
    } }, { key: "append", value: function() {
      var t11;
      return (t11 = this.filters).push.apply(t11, arguments), this;
    } }, { key: "prepend", value: function() {
      var t11;
      return (t11 = this.filters).unshift.apply(t11, arguments), this;
    } }, { key: "indexOf", value: function(t11) {
      if (!t11) throw Error("a filter name is required");
      for (var e10 = 0; e10 < this.filters.length; e10++) if (this.filters[e10].filterName === t11) return e10;
      throw Error("filter not found: " + t11);
    } }, { key: "list", value: function() {
      return this.filters.map(function(t11) {
        return t11.filterName;
      });
    } }, { key: "after", value: function(t11) {
      var e10 = this.indexOf(t11), n10 = Array.prototype.slice.call(arguments, 1);
      if (!n10.length) throw Error("a filter is required");
      return n10.unshift(e10 + 1, 0), Array.prototype.splice.apply(this.filters, n10), this;
    } }, { key: "before", value: function(t11) {
      var e10 = this.indexOf(t11), n10 = Array.prototype.slice.call(arguments, 1);
      if (!n10.length) throw Error("a filter is required");
      return n10.unshift(e10, 0), Array.prototype.splice.apply(this.filters, n10), this;
    } }, { key: "replace", value: function(t11) {
      var e10 = this.indexOf(t11), n10 = Array.prototype.slice.call(arguments, 1);
      if (!n10.length) throw Error("a filter is required");
      return n10.unshift(e10, 1), Array.prototype.splice.apply(this.filters, n10), this;
    } }, { key: "remove", value: function(t11) {
      var e10 = this.indexOf(t11);
      return this.filters.splice(e10, 1), this;
    } }, { key: "clear", value: function() {
      return this.filters.length = 0, this;
    } }, { key: "shouldHaveResult", value: function(t11) {
      if (false === t11) {
        this.resultCheck = null;
        return;
      }
      if (!this.resultCheck) {
        var e10 = this;
        return this.resultCheck = function(t12) {
          if (!t12.hasResult) {
            console.log(t12);
            var n10 = Error(e10.name + " failed");
            throw n10.noResult = true, n10;
          }
        }, this;
      }
    } }]), t10;
  })(), tX = (function() {
    function t10() {
      tK(this, t10);
    }
    return tG(t10, [{ key: "setResult", value: function(t11) {
      return this.result = t11, this.hasResult = true, this;
    } }, { key: "exit", value: function() {
      return this.exiting = true, this;
    } }, { key: "switchTo", value: function(t11, e10) {
      return "string" == typeof t11 || t11 instanceof tZ ? this.nextPipe = t11 : (this.next = t11, e10 && (this.nextPipe = e10)), this;
    } }, { key: "push", value: function(t11, e10) {
      return t11.parent = this, void 0 !== e10 && (t11.childName = e10), t11.root = this.root || this, t11.options = t11.options || this.options, this.children ? (this.children[this.children.length - 1].next = t11, this.children.push(t11)) : (this.children = [t11], this.nextAfterChildren = this.next || null, this.next = t11), t11.next = this, this;
    } }]), t10;
  })(), t1 = "function" == typeof Array.isArray ? Array.isArray : function(t10) {
    return t10 instanceof Array;
  };
  function t0(t10) {
    if ((void 0 === t10 ? "undefined" : tV(t10)) !== "object") return t10;
    if (null === t10) return null;
    if (t1(t10)) return t10.map(t0);
    if (t10 instanceof Date) return new Date(t10.getTime());
    if (t10 instanceof RegExp) {
      var e10;
      return new RegExp((e10 = /^\/(.*)\/([gimyu]*)$/.exec(t10.toString()))[1], e10[2]);
    }
    var n10 = {};
    for (var r10 in t10) Object.prototype.hasOwnProperty.call(t10, r10) && (n10[r10] = t0(t10[r10]));
    return n10;
  }
  var t2 = (function(t10) {
    function e10(t11, n10) {
      tK(this, e10);
      var r10 = tW(this, (e10.__proto__ || Object.getPrototypeOf(e10)).call(this));
      return r10.left = t11, r10.right = n10, r10.pipe = "diff", r10;
    }
    return tY(e10, t10), tG(e10, [{ key: "setResult", value: function(t11) {
      if (this.options.cloneDiffValues && (void 0 === t11 ? "undefined" : tV(t11)) === "object") {
        var e11 = "function" == typeof this.options.cloneDiffValues ? this.options.cloneDiffValues : t0;
        "object" === tV(t11[0]) && (t11[0] = e11(t11[0])), "object" === tV(t11[1]) && (t11[1] = e11(t11[1]));
      }
      return tX.prototype.setResult.apply(this, arguments);
    } }]), e10;
  })(tX), t3 = (function(t10) {
    function e10(t11, n10) {
      tK(this, e10);
      var r10 = tW(this, (e10.__proto__ || Object.getPrototypeOf(e10)).call(this));
      return r10.left = t11, r10.delta = n10, r10.pipe = "patch", r10;
    }
    return tY(e10, t10), e10;
  })(tX), t5 = (function(t10) {
    function e10(t11) {
      tK(this, e10);
      var n10 = tW(this, (e10.__proto__ || Object.getPrototypeOf(e10)).call(this));
      return n10.delta = t11, n10.pipe = "reverse", n10;
    }
    return tY(e10, t10), e10;
  })(tX), t6 = "function" == typeof Array.isArray ? Array.isArray : function(t10) {
    return t10 instanceof Array;
  }, t9 = function(t10) {
    if (t10.left === t10.right) return void t10.setResult(void 0).exit();
    if (void 0 === t10.left) {
      if ("function" == typeof t10.right) throw Error("functions are not supported");
      t10.setResult([t10.right]).exit();
      return;
    }
    if (void 0 === t10.right) return void t10.setResult([t10.left, 0, 0]).exit();
    if ("function" == typeof t10.left || "function" == typeof t10.right) throw Error("functions are not supported");
    (t10.leftType = null === t10.left ? "null" : tV(t10.left), t10.rightType = null === t10.right ? "null" : tV(t10.right), t10.leftType !== t10.rightType || "boolean" === t10.leftType || "number" === t10.leftType || ("object" === t10.leftType && (t10.leftIsArray = t6(t10.left)), "object" === t10.rightType && (t10.rightIsArray = t6(t10.right)), t10.leftIsArray !== t10.rightIsArray)) ? t10.setResult([t10.left, t10.right]).exit() : t10.left instanceof RegExp && (t10.right instanceof RegExp ? t10.setResult([t10.left.toString(), t10.right.toString()]).exit() : t10.setResult([t10.left, t10.right]).exit());
  };
  t9.filterName = "trivial";
  var t4 = function(t10) {
    if (void 0 === t10.delta) return void t10.setResult(t10.left).exit();
    if (t10.nested = !t6(t10.delta), !t10.nested) {
      if (1 === t10.delta.length) return void t10.setResult(t10.delta[0]).exit();
      if (2 === t10.delta.length) {
        if (t10.left instanceof RegExp) {
          var e10 = /^\/(.*)\/([gimyu]+)$/.exec(t10.delta[1]);
          if (e10) return void t10.setResult(new RegExp(e10[1], e10[2])).exit();
        }
        t10.setResult(t10.delta[1]).exit();
        return;
      }
      3 === t10.delta.length && 0 === t10.delta[2] && t10.setResult(void 0).exit();
    }
  };
  t4.filterName = "trivial";
  var t7 = function(t10) {
    if (void 0 === t10.delta) return void t10.setResult(t10.delta).exit();
    if (t10.nested = !t6(t10.delta), !t10.nested) {
      if (1 === t10.delta.length) return void t10.setResult([t10.delta[0], 0, 0]).exit();
      if (2 === t10.delta.length) return void t10.setResult([t10.delta[1], t10.delta[0]]).exit();
      3 === t10.delta.length && 0 === t10.delta[2] && t10.setResult([t10.delta[0]]).exit();
    }
  };
  function t8(t10) {
    if (t10 && t10.children) {
      for (var e10 = t10.children.length, n10 = void 0, r10 = t10.result, i2 = 0; i2 < e10; i2++) void 0 !== (n10 = t10.children[i2]).result && ((r10 = r10 || {})[n10.childName] = n10.result);
      r10 && t10.leftIsArray && (r10._t = "a"), t10.setResult(r10).exit();
    }
  }
  function et(t10) {
    if (!t10.leftIsArray && "object" === t10.leftType) {
      var e10 = void 0, n10 = void 0, r10 = t10.options.propertyFilter;
      for (e10 in t10.left) Object.prototype.hasOwnProperty.call(t10.left, e10) && (!r10 || r10(e10, t10)) && (n10 = new t2(t10.left[e10], t10.right[e10]), t10.push(n10, e10));
      for (e10 in t10.right) Object.prototype.hasOwnProperty.call(t10.right, e10) && (!r10 || r10(e10, t10)) && void 0 === t10.left[e10] && (n10 = new t2(void 0, t10.right[e10]), t10.push(n10, e10));
      if (!t10.children || 0 === t10.children.length) return void t10.setResult(void 0).exit();
      t10.exit();
    }
  }
  t7.filterName = "trivial", t8.filterName = "collectChildren", et.filterName = "objects";
  var ee = function(t10) {
    if (t10.nested && !t10.delta._t) {
      var e10 = void 0, n10 = void 0;
      for (e10 in t10.delta) n10 = new t3(t10.left[e10], t10.delta[e10]), t10.push(n10, e10);
      t10.exit();
    }
  };
  ee.filterName = "objects";
  var en = function(t10) {
    if (t10 && t10.children && !t10.delta._t) {
      for (var e10 = t10.children.length, n10 = void 0, r10 = 0; r10 < e10; r10++) n10 = t10.children[r10], Object.prototype.hasOwnProperty.call(t10.left, n10.childName) && void 0 === n10.result ? delete t10.left[n10.childName] : t10.left[n10.childName] !== n10.result && (t10.left[n10.childName] = n10.result);
      t10.setResult(t10.left).exit();
    }
  };
  en.filterName = "collectChildren";
  var er = function(t10) {
    if (t10.nested && !t10.delta._t) {
      var e10 = void 0, n10 = void 0;
      for (e10 in t10.delta) n10 = new t5(t10.delta[e10]), t10.push(n10, e10);
      t10.exit();
    }
  };
  function ei(t10) {
    if (t10 && t10.children && !t10.delta._t) {
      for (var e10 = t10.children.length, n10 = void 0, r10 = {}, i2 = 0; i2 < e10; i2++) r10[(n10 = t10.children[i2]).childName] !== n10.result && (r10[n10.childName] = n10.result);
      t10.setResult(r10).exit();
    }
  }
  er.filterName = "objects", ei.filterName = "collectChildren";
  var eo = function(t10, e10, n10, r10) {
    return t10[n10] === e10[r10];
  }, es = function(t10, e10, n10, r10) {
    var i2 = t10.length, o2 = e10.length, s2 = void 0, l2 = void 0, a2 = [i2 + 1];
    for (s2 = 0; s2 < i2 + 1; s2++) for (a2[s2] = [o2 + 1], l2 = 0; l2 < o2 + 1; l2++) a2[s2][l2] = 0;
    for (a2.match = n10, s2 = 1; s2 < i2 + 1; s2++) for (l2 = 1; l2 < o2 + 1; l2++) n10(t10, e10, s2 - 1, l2 - 1, r10) ? a2[s2][l2] = a2[s2 - 1][l2 - 1] + 1 : a2[s2][l2] = Math.max(a2[s2 - 1][l2], a2[s2][l2 - 1]);
    return a2;
  }, el = function(t10, e10, n10, r10) {
    for (var i2 = e10.length, o2 = n10.length, s2 = { sequence: [], indices1: [], indices2: [] }; 0 !== i2 && 0 !== o2; ) t10.match(e10, n10, i2 - 1, o2 - 1, r10) ? (s2.sequence.unshift(e10[i2 - 1]), s2.indices1.unshift(i2 - 1), s2.indices2.unshift(o2 - 1), --i2, --o2) : t10[i2][o2 - 1] > t10[i2 - 1][o2] ? --o2 : --i2;
    return s2;
  }, ea = function(t10, e10, n10, r10) {
    var i2 = r10 || {}, o2 = el(es(t10, e10, n10 || eo, i2), t10, e10, i2);
    return "string" == typeof t10 && "string" == typeof e10 && (o2.sequence = o2.sequence.join("")), o2;
  }, ec = "function" == typeof Array.isArray ? Array.isArray : function(t10) {
    return t10 instanceof Array;
  }, eu = "function" == typeof Array.prototype.indexOf ? function(t10, e10) {
    return t10.indexOf(e10);
  } : function(t10, e10) {
    for (var n10 = t10.length, r10 = 0; r10 < n10; r10++) if (t10[r10] === e10) return r10;
    return -1;
  };
  function ef(t10, e10, n10, r10, i2) {
    var o2 = t10[n10], s2 = e10[r10];
    if (o2 === s2) return true;
    if ((void 0 === o2 ? "undefined" : tV(o2)) !== "object" || (void 0 === s2 ? "undefined" : tV(s2)) !== "object") return false;
    var l2 = i2.objectHash;
    if (!l2) return i2.matchByPosition && n10 === r10;
    var a2 = void 0, c2 = void 0;
    return "number" == typeof n10 ? (i2.hashCache1 = i2.hashCache1 || [], void 0 === (a2 = i2.hashCache1[n10]) && (i2.hashCache1[n10] = a2 = l2(o2, n10))) : a2 = l2(o2), void 0 !== a2 && ("number" == typeof r10 ? (i2.hashCache2 = i2.hashCache2 || [], void 0 === (c2 = i2.hashCache2[r10]) && (i2.hashCache2[r10] = c2 = l2(s2, r10))) : c2 = l2(s2), void 0 !== c2 && a2 === c2);
  }
  var ed = function(t10) {
    if (t10.leftIsArray) {
      var e10 = { objectHash: t10.options && t10.options.objectHash, matchByPosition: t10.options && t10.options.matchByPosition }, n10 = 0, r10 = 0, i2 = void 0, o2 = void 0, s2 = void 0, l2 = t10.left, a2 = t10.right, c2 = l2.length, u2 = a2.length, f2 = void 0;
      for (c2 > 0 && u2 > 0 && !e10.objectHash && "boolean" != typeof e10.matchByPosition && (e10.matchByPosition = !(function(t11, e11, n11, r11) {
        for (var i3 = 0; i3 < n11; i3++) for (var o3 = t11[i3], s3 = 0; s3 < r11; s3++) {
          var l3 = e11[s3];
          if (i3 !== s3 && o3 === l3) return true;
        }
      })(l2, a2, c2, u2)); n10 < c2 && n10 < u2 && ef(l2, a2, n10, n10, e10); ) i2 = n10, f2 = new t2(t10.left[i2], t10.right[i2]), t10.push(f2, i2), n10++;
      for (; r10 + n10 < c2 && r10 + n10 < u2 && ef(l2, a2, c2 - 1 - r10, u2 - 1 - r10, e10); ) o2 = c2 - 1 - r10, s2 = u2 - 1 - r10, f2 = new t2(t10.left[o2], t10.right[s2]), t10.push(f2, s2), r10++;
      var d2 = void 0;
      if (n10 + r10 === c2) {
        if (c2 === u2) return void t10.setResult(void 0).exit();
        for (d2 = d2 || { _t: "a" }, i2 = n10; i2 < u2 - r10; i2++) d2[i2] = [a2[i2]];
        return void t10.setResult(d2).exit();
      }
      if (n10 + r10 === u2) {
        for (d2 = d2 || { _t: "a" }, i2 = n10; i2 < c2 - r10; i2++) d2["_" + i2] = [l2[i2], 0, 0];
        t10.setResult(d2).exit();
        return;
      }
      delete e10.hashCache1, delete e10.hashCache2;
      var p2 = l2.slice(n10, c2 - r10), h2 = a2.slice(n10, u2 - r10), g2 = ea(p2, h2, ef, e10), v2 = [];
      for (d2 = d2 || { _t: "a" }, i2 = n10; i2 < c2 - r10; i2++) 0 > eu(g2.indices1, i2 - n10) && (d2["_" + i2] = [l2[i2], 0, 0], v2.push(i2));
      var m2 = true;
      t10.options && t10.options.arrays && false === t10.options.arrays.detectMove && (m2 = false);
      var y2 = false;
      t10.options && t10.options.arrays && t10.options.arrays.includeValueOnMove && (y2 = true);
      var b2 = v2.length;
      for (i2 = n10; i2 < u2 - r10; i2++) {
        var x2 = eu(g2.indices2, i2 - n10);
        if (x2 < 0) {
          var $2 = false;
          if (m2 && b2 > 0) {
            for (var w2 = 0; w2 < b2; w2++) if (ef(p2, h2, (o2 = v2[w2]) - n10, i2 - n10, e10)) {
              d2["_" + o2].splice(1, 2, i2, 3), y2 || (d2["_" + o2][0] = ""), s2 = i2, f2 = new t2(t10.left[o2], t10.right[s2]), t10.push(f2, s2), v2.splice(w2, 1), $2 = true;
              break;
            }
          }
          $2 || (d2[i2] = [a2[i2]]);
        } else o2 = g2.indices1[x2] + n10, s2 = g2.indices2[x2] + n10, f2 = new t2(t10.left[o2], t10.right[s2]), t10.push(f2, s2);
      }
      t10.setResult(d2).exit();
    }
  };
  ed.filterName = "arrays";
  var ep = function(t10, e10) {
    return t10 - e10;
  }, eh = function(t10) {
    if (t10.nested && "a" === t10.delta._t) {
      var e10, n10 = void 0, r10 = void 0, i2 = t10.delta, o2 = t10.left, s2 = [], l2 = [], a2 = [];
      for (n10 in i2) if ("_t" !== n10) if ("_" === n10[0]) if (0 === i2[n10][2] || 3 === i2[n10][2]) s2.push(parseInt(n10.slice(1), 10));
      else throw Error("only removal or move can be applied at original array indices, invalid diff type: " + i2[n10][2]);
      else 1 === i2[n10].length ? l2.push({ index: parseInt(n10, 10), value: i2[n10][0] }) : a2.push({ index: parseInt(n10, 10), delta: i2[n10] });
      for (n10 = (s2 = s2.sort(ep)).length - 1; n10 >= 0; n10--) {
        var c2 = i2["_" + (r10 = s2[n10])], u2 = o2.splice(r10, 1)[0];
        3 === c2[2] && l2.push({ index: c2[1], value: u2 });
      }
      var f2 = (l2 = l2.sort((e10 = "index", function(t11, n11) {
        return t11[e10] - n11[e10];
      }))).length;
      for (n10 = 0; n10 < f2; n10++) {
        var d2 = l2[n10];
        o2.splice(d2.index, 0, d2.value);
      }
      var p2 = a2.length, h2 = void 0;
      if (p2 > 0) for (n10 = 0; n10 < p2; n10++) {
        var g2 = a2[n10];
        h2 = new t3(t10.left[g2.index], g2.delta), t10.push(h2, g2.index);
      }
      if (!t10.children) return void t10.setResult(t10.left).exit();
      t10.exit();
    }
  };
  eh.filterName = "arrays";
  var eg = function(t10) {
    if (t10 && t10.children && "a" === t10.delta._t) {
      for (var e10 = t10.children.length, n10 = void 0, r10 = 0; r10 < e10; r10++) n10 = t10.children[r10], t10.left[n10.childName] = n10.result;
      t10.setResult(t10.left).exit();
    }
  };
  eg.filterName = "arraysCollectChildren";
  var ev = function(t10) {
    if (!t10.nested) {
      3 === t10.delta[2] && (t10.newName = "_" + t10.delta[1], t10.setResult([t10.delta[0], parseInt(t10.childName.substr(1), 10), 3]).exit());
      return;
    }
    if ("a" === t10.delta._t) {
      var e10 = void 0, n10 = void 0;
      for (e10 in t10.delta) "_t" !== e10 && (n10 = new t5(t10.delta[e10]), t10.push(n10, e10));
      t10.exit();
    }
  };
  ev.filterName = "arrays";
  var em = function(t10, e10, n10) {
    if ("string" == typeof e10 && "_" === e10[0]) return parseInt(e10.substr(1), 10);
    if (ec(n10) && 0 === n10[2]) return "_" + e10;
    var r10 = +e10;
    for (var i2 in t10) {
      var o2 = t10[i2];
      if (ec(o2)) if (3 === o2[2]) {
        var s2 = parseInt(i2.substr(1), 10), l2 = o2[1];
        if (l2 === +e10) return s2;
        s2 <= r10 && l2 > r10 ? r10++ : s2 >= r10 && l2 < r10 && r10--;
      } else 0 === o2[2] ? parseInt(i2.substr(1), 10) <= r10 && r10++ : 1 === o2.length && i2 <= r10 && r10--;
    }
    return r10;
  };
  function ey(t10) {
    if (t10 && t10.children && "a" === t10.delta._t) {
      for (var e10 = t10.children.length, n10 = void 0, r10 = { _t: "a" }, i2 = 0; i2 < e10; i2++) {
        var o2 = (n10 = t10.children[i2]).newName;
        void 0 === o2 && (o2 = em(t10.delta, n10.childName, n10.result)), r10[o2] !== n10.result && (r10[o2] = n10.result);
      }
      t10.setResult(r10).exit();
    }
  }
  ey.filterName = "arraysCollectChildren";
  var eb = function(t10) {
    t10.left instanceof Date ? (t10.right instanceof Date ? t10.left.getTime() !== t10.right.getTime() ? t10.setResult([t10.left, t10.right]) : t10.setResult(void 0) : t10.setResult([t10.left, t10.right]), t10.exit()) : t10.right instanceof Date && t10.setResult([t10.left, t10.right]).exit();
  };
  eb.filterName = "dates";
  var ex = null, e$ = function(t10) {
    if (!ex) {
      var e10 = void 0;
      if ("u" > typeof diff_match_patch) e10 = "function" == typeof diff_match_patch ? new diff_match_patch() : new diff_match_patch.diff_match_patch();
      else if (tH) try {
        e10 = tH && new tH();
      } catch (t11) {
        e10 = null;
      }
      if (!e10) {
        if (!t10) return null;
        var n10 = Error("text diff_match_patch library not found");
        throw n10.diff_match_patch_not_found = true, n10;
      }
      ex = { diff: function(t11, n11) {
        return e10.patch_toText(e10.patch_make(t11, n11));
      }, patch: function(t11, n11) {
        for (var r10 = e10.patch_apply(e10.patch_fromText(n11), t11), i2 = 0; i2 < r10[1].length; i2++) r10[1][i2] || (Error("text patch failed").textPatchFailed = true);
        return r10[0];
      } };
    }
    return ex;
  }, ew = function(t10) {
    if ("string" === t10.leftType) {
      var e10 = t10.options && t10.options.textDiff && t10.options.textDiff.minLength || 60;
      if (t10.left.length < e10 || t10.right.length < e10) return void t10.setResult([t10.left, t10.right]).exit();
      var n10 = e$();
      if (!n10) return void t10.setResult([t10.left, t10.right]).exit();
      var r10 = n10.diff;
      t10.setResult([r10(t10.left, t10.right), 0, 2]).exit();
    }
  };
  ew.filterName = "texts";
  var e_ = function(t10) {
    if (!t10.nested && 2 === t10.delta[2]) {
      var e10 = e$(true).patch;
      t10.setResult(e10(t10.left, t10.delta[0])).exit();
    }
  };
  e_.filterName = "texts";
  var ek = function(t10) {
    var e10 = void 0, n10 = void 0, r10 = void 0, i2 = void 0, o2 = void 0, s2 = null, l2 = /^@@ +-(\d+),(\d+) +\+(\d+),(\d+) +@@$/;
    for (e10 = 0, n10 = (r10 = t10.split("\n")).length; e10 < n10; e10++) {
      var a2 = (i2 = r10[e10]).slice(0, 1);
      "@" === a2 ? (s2 = l2.exec(i2), r10[e10] = "@@ -" + s2[3] + "," + s2[4] + " +" + s2[1] + "," + s2[2] + " @@") : "+" === a2 ? (r10[e10] = "-" + r10[e10].slice(1), "+" === r10[e10 - 1].slice(0, 1) && (o2 = r10[e10], r10[e10] = r10[e10 - 1], r10[e10 - 1] = o2)) : "-" === a2 && (r10[e10] = "+" + r10[e10].slice(1));
    }
    return r10.join("\n");
  }, ej = function(t10) {
    t10.nested || 2 === t10.delta[2] && t10.setResult([ek(t10.delta[0]), 0, 2]).exit();
  };
  ej.filterName = "texts";
  var eC = (function() {
    function t10(e10) {
      tK(this, t10), this.processor = new tQ(e10), this.processor.pipe(new tZ("diff").append(t8, t9, eb, ew, et, ed).shouldHaveResult()), this.processor.pipe(new tZ("patch").append(en, eg, t4, e_, ee, eh).shouldHaveResult()), this.processor.pipe(new tZ("reverse").append(ei, ey, t7, ej, er, ev).shouldHaveResult());
    }
    return tG(t10, [{ key: "options", value: function() {
      var t11;
      return (t11 = this.processor).options.apply(t11, arguments);
    } }, { key: "diff", value: function(t11, e10) {
      return this.processor.process(new t2(t11, e10));
    } }, { key: "patch", value: function(t11, e10) {
      return this.processor.process(new t3(t11, e10));
    } }, { key: "reverse", value: function(t11) {
      return this.processor.process(new t5(t11));
    } }, { key: "unpatch", value: function(t11, e10) {
      return this.patch(t11, this.reverse(e10));
    } }, { key: "clone", value: function(t11) {
      return t0(t11);
    } }]), t10;
  })(), eO = "function" == typeof Array.isArray ? Array.isArray : function(t10) {
    return t10 instanceof Array;
  }, eE = "function" == typeof Object.keys ? function(t10) {
    return Object.keys(t10);
  } : function(t10) {
    var e10 = [];
    for (var n10 in t10) Object.prototype.hasOwnProperty.call(t10, n10) && e10.push(n10);
    return e10;
  }, eT = function(t10) {
    return "_t" === t10 ? -1 : "_" === t10.substr(0, 1) ? parseInt(t10.slice(1), 10) : parseInt(t10, 10) + 0.1;
  }, eS = function(t10, e10) {
    return eT(t10) - eT(e10);
  }, eq = (function() {
    function t10() {
      tK(this, t10);
    }
    return tG(t10, [{ key: "format", value: function(t11, e10) {
      var n10 = {};
      return this.prepareContext(n10), this.recurse(n10, t11, e10), this.finalize(n10);
    } }, { key: "prepareContext", value: function(t11) {
      t11.buffer = [], t11.out = function() {
        var t12;
        (t12 = this.buffer).push.apply(t12, arguments);
      };
    } }, { key: "typeFormattterNotFound", value: function(t11, e10) {
      throw Error("cannot format delta type: " + e10);
    } }, { key: "typeFormattterErrorFormatter", value: function(t11, e10) {
      return e10.toString();
    } }, { key: "finalize", value: function(t11) {
      var e10 = t11.buffer;
      if (eO(e10)) return e10.join("");
    } }, { key: "recurse", value: function(t11, e10, n10, r10, i2, o2, s2) {
      var l2 = e10 && o2 ? o2.value : n10;
      if (void 0 !== e10 || void 0 !== r10) {
        var a2 = this.getDeltaType(e10, o2), c2 = "node" === a2 ? "a" === e10._t ? "array" : "object" : "";
        void 0 !== r10 ? this.nodeBegin(t11, r10, i2, a2, c2, s2) : this.rootBegin(t11, a2, c2);
        try {
          (this["format_" + a2] || this.typeFormattterNotFound(t11, a2)).call(this, t11, e10, l2, r10, i2, o2);
        } catch (n11) {
          this.typeFormattterErrorFormatter(t11, n11, e10, l2, r10, i2, o2), "u" > typeof console && console.error && console.error(n11.stack);
        }
        void 0 !== r10 ? this.nodeEnd(t11, r10, i2, a2, c2, s2) : this.rootEnd(t11, a2, c2);
      }
    } }, { key: "formatDeltaChildren", value: function(t11, e10, n10) {
      var r10 = this;
      this.forEachDeltaKey(e10, n10, function(i2, o2, s2, l2) {
        r10.recurse(t11, e10[i2], n10 ? n10[o2] : void 0, i2, o2, s2, l2);
      });
    } }, { key: "forEachDeltaKey", value: function(t11, e10, n10) {
      var r10 = eE(t11), i2 = "a" === t11._t, o2 = {}, s2 = void 0;
      if (void 0 !== e10) for (s2 in e10) Object.prototype.hasOwnProperty.call(e10, s2) && void 0 === t11[s2] && (!i2 || void 0 === t11["_" + s2]) && r10.push(s2);
      for (s2 in t11) if (Object.prototype.hasOwnProperty.call(t11, s2)) {
        var l2 = t11[s2];
        eO(l2) && 3 === l2[2] && (o2[l2[1].toString()] = { key: s2, value: e10 && e10[parseInt(s2.substr(1))] }, false !== this.includeMoveDestinations && void 0 === e10 && void 0 === t11[l2[1]] && r10.push(l2[1].toString()));
      }
      i2 ? r10.sort(eS) : r10.sort();
      for (var a2 = 0, c2 = r10.length; a2 < c2; a2++) {
        var u2 = r10[a2];
        if (!i2 || "_t" !== u2) {
          var f2 = i2 ? "number" == typeof u2 ? u2 : parseInt("_" === u2.substr(0, 1) ? u2.slice(1) : u2, 10) : u2, d2 = a2 === c2 - 1;
          n10(u2, f2, o2[f2], d2);
        }
      }
    } }, { key: "getDeltaType", value: function(t11, e10) {
      if (void 0 === t11) return void 0 !== e10 ? "movedestination" : "unchanged";
      if (eO(t11)) {
        if (1 === t11.length) return "added";
        if (2 === t11.length) return "modified";
        if (3 === t11.length && 0 === t11[2]) return "deleted";
        if (3 === t11.length && 2 === t11[2]) return "textdiff";
        if (3 === t11.length && 3 === t11[2]) return "moved";
      } else if ((void 0 === t11 ? "undefined" : tV(t11)) === "object") return "node";
      return "unknown";
    } }, { key: "parseTextDiff", value: function(t11) {
      for (var e10 = [], n10 = t11.split("\n@@ "), r10 = 0, i2 = n10.length; r10 < i2; r10++) {
        var o2 = n10[r10], s2 = { pieces: [] }, l2 = /^(?:@@ )?[-+]?(\d+),(\d+)/.exec(o2).slice(1);
        s2.location = { line: l2[0], chr: l2[1] };
        for (var a2 = o2.split("\n").slice(1), c2 = 0, u2 = a2.length; c2 < u2; c2++) {
          var f2 = a2[c2];
          if (f2.length) {
            var d2 = { type: "context" };
            "+" === f2.substr(0, 1) ? d2.type = "added" : "-" === f2.substr(0, 1) && (d2.type = "deleted"), d2.text = f2.slice(1), s2.pieces.push(d2);
          }
        }
        e10.push(s2);
      }
      return e10;
    } }]), t10;
  })();
  function eD() {
    return tK(this, eD), tW(this, (eD.__proto__ || Object.getPrototypeOf(eD)).apply(this, arguments));
  }
  function eN(t10) {
    for (var e10 = t10, n10 = [[/&/g, "&amp;"], [/</g, "&lt;"], [/>/g, "&gt;"], [/'/g, "&apos;"], [/"/g, "&quot;"]], r10 = 0; r10 < n10.length; r10++) e10 = e10.replace(n10[r10][0], n10[r10][1]);
    return e10;
  }
  tY(eD, eq), tG(eD, [{ key: "typeFormattterErrorFormatter", value: function(t10, e10) {
    t10.out('<pre class="jsondiffpatch-error">' + e10 + "</pre>");
  } }, { key: "formatValue", value: function(t10, e10) {
    t10.out("<pre>" + eN(JSON.stringify(e10, null, 2)) + "</pre>");
  } }, { key: "formatTextDiffString", value: function(t10, e10) {
    var n10 = this.parseTextDiff(e10);
    t10.out('<ul class="jsondiffpatch-textdiff">');
    for (var r10 = 0, i2 = n10.length; r10 < i2; r10++) {
      var o2 = n10[r10];
      t10.out('<li><div class="jsondiffpatch-textdiff-location">' + ('<span class="jsondiffpatch-textdiff-line-number">' + o2.location.line + '</span><span class="jsondiffpatch-textdiff-char">') + o2.location.chr + '</span></div><div class="jsondiffpatch-textdiff-line">');
      for (var s2 = o2.pieces, l2 = 0, a2 = s2.length; l2 < a2; l2++) {
        var c2 = s2[l2];
        t10.out('<span class="jsondiffpatch-textdiff-' + c2.type + '">' + eN(decodeURI(c2.text)) + "</span>");
      }
      t10.out("</div></li>");
    }
    t10.out("</ul>");
  } }, { key: "rootBegin", value: function(t10, e10, n10) {
    t10.out('<div class="jsondiffpatch-delta jsondiffpatch-' + e10 + (n10 ? " jsondiffpatch-child-node-type-" + n10 : "") + '">');
  } }, { key: "rootEnd", value: function(t10) {
    t10.out("</div>" + (t10.hasArrows ? '<script type="text/javascript">setTimeout(' + eA.toString() + ",10);<\/script>" : ""));
  } }, { key: "nodeBegin", value: function(t10, e10, n10, r10, i2) {
    t10.out('<li class="jsondiffpatch-' + r10 + (i2 ? " jsondiffpatch-child-node-type-" + i2 : "") + '" data-key="' + n10 + '"><div class="jsondiffpatch-property-name">' + n10 + "</div>");
  } }, { key: "nodeEnd", value: function(t10) {
    t10.out("</li>");
  } }, { key: "format_unchanged", value: function(t10, e10, n10) {
    void 0 !== n10 && (t10.out('<div class="jsondiffpatch-value">'), this.formatValue(t10, n10), t10.out("</div>"));
  } }, { key: "format_movedestination", value: function(t10, e10, n10) {
    void 0 !== n10 && (t10.out('<div class="jsondiffpatch-value">'), this.formatValue(t10, n10), t10.out("</div>"));
  } }, { key: "format_node", value: function(t10, e10, n10) {
    var r10 = "a" === e10._t ? "array" : "object";
    t10.out('<ul class="jsondiffpatch-node jsondiffpatch-node-type-' + r10 + '">'), this.formatDeltaChildren(t10, e10, n10), t10.out("</ul>");
  } }, { key: "format_added", value: function(t10, e10) {
    t10.out('<div class="jsondiffpatch-value">'), this.formatValue(t10, e10[0]), t10.out("</div>");
  } }, { key: "format_modified", value: function(t10, e10) {
    t10.out('<div class="jsondiffpatch-value jsondiffpatch-left-value">'), this.formatValue(t10, e10[0]), t10.out('</div><div class="jsondiffpatch-value jsondiffpatch-right-value">'), this.formatValue(t10, e10[1]), t10.out("</div>");
  } }, { key: "format_deleted", value: function(t10, e10) {
    t10.out('<div class="jsondiffpatch-value">'), this.formatValue(t10, e10[0]), t10.out("</div>");
  } }, { key: "format_moved", value: function(t10, e10) {
    t10.out('<div class="jsondiffpatch-value">'), this.formatValue(t10, e10[0]), t10.out('</div><div class="jsondiffpatch-moved-destination">' + e10[1] + "</div>"), t10.out('<div class="jsondiffpatch-arrow" style="position: relative; left: -34px;">\n          <svg width="30" height="60" style="position: absolute; display: none;">\n          <defs>\n              <marker id="markerArrow" markerWidth="8" markerHeight="8"\n                 refx="2" refy="4"\n                     orient="auto" markerUnits="userSpaceOnUse">\n                  <path d="M1,1 L1,7 L7,4 L1,1" style="fill: #339;" />\n              </marker>\n          </defs>\n          <path d="M30,0 Q-10,25 26,50"\n            style="stroke: #88f; stroke-width: 2px; fill: none; stroke-opacity: 0.5; marker-end: url(#markerArrow);"\n          ></path>\n          </svg>\n      </div>'), t10.hasArrows = true;
  } }, { key: "format_textdiff", value: function(t10, e10) {
    t10.out('<div class="jsondiffpatch-value">'), this.formatTextDiffString(t10, e10[0]), t10.out("</div>");
  } }]);
  var eA = function(t10) {
    var e10 = function(t11) {
      var e11 = t11.textContent, n11 = t11.innerText;
      return e11 || n11;
    }, n10 = function(t11, e11) {
      for (var n11 = t11.children, r10 = 0, i2 = n11.length; r10 < i2; r10++) e11(n11[r10], r10);
    };
    !(function(t11, e11, n11) {
      for (var r10 = t11.querySelectorAll(e11), i2 = 0, o2 = r10.length; i2 < o2; i2++) n11(r10[i2]);
    })(t10 || document, ".jsondiffpatch-arrow", function(t11) {
      var r10 = t11.parentNode, i2 = t11.children, o2 = t11.style, s2 = i2[0], l2 = s2.children[1];
      s2.style.display = "none";
      var a2 = e10(r10.querySelector(".jsondiffpatch-moved-destination")), c2 = r10.parentNode, u2 = void 0;
      if (n10(c2, function(t12) {
        t12.getAttribute("data-key") === a2 && (u2 = t12);
      }), u2) try {
        var f2 = u2.offsetTop - r10.offsetTop;
        s2.setAttribute("height", Math.abs(f2) + 6), o2.top = -8 + (f2 > 0 ? 0 : f2) + "px";
        var d2 = f2 > 0 ? "M30,0 Q-10," + Math.round(f2 / 2) + " 26," + (f2 - 4) : "M30," + -f2 + " Q-10," + Math.round(-f2 / 2) + " 26,4";
        l2.setAttribute("d", d2), s2.style.display = "";
      } catch (t12) {
      }
    });
  }, eM = (function(t10) {
    function e10() {
      tK(this, e10);
      var t11 = tW(this, (e10.__proto__ || Object.getPrototypeOf(e10)).call(this));
      return t11.includeMoveDestinations = false, t11;
    }
    return tY(e10, t10), tG(e10, [{ key: "prepareContext", value: function(t11) {
      tJ(e10.prototype.__proto__ || Object.getPrototypeOf(e10.prototype), "prepareContext", this).call(this, t11), t11.indent = function(t12) {
        this.indentLevel = (this.indentLevel || 0) + (void 0 === t12 ? 1 : t12), this.indentPad = Array(this.indentLevel + 1).join("&nbsp;&nbsp;");
      }, t11.row = function(e11, n10) {
        t11.out('<tr><td style="white-space: nowrap;"><pre class="jsondiffpatch-annotated-indent" style="display: inline-block">'), t11.out(t11.indentPad), t11.out('</pre><pre style="display: inline-block">'), t11.out(e11), t11.out('</pre></td><td class="jsondiffpatch-delta-note"><div>'), t11.out(n10), t11.out("</div></td></tr>");
      };
    } }, { key: "typeFormattterErrorFormatter", value: function(t11, e11) {
      t11.row("", '<pre class="jsondiffpatch-error">' + e11 + "</pre>");
    } }, { key: "formatTextDiffString", value: function(t11, e11) {
      var n10 = this.parseTextDiff(e11);
      t11.out('<ul class="jsondiffpatch-textdiff">');
      for (var r10 = 0, i2 = n10.length; r10 < i2; r10++) {
        var o2 = n10[r10];
        t11.out('<li><div class="jsondiffpatch-textdiff-location">' + ('<span class="jsondiffpatch-textdiff-line-number">' + o2.location.line + '</span><span class="jsondiffpatch-textdiff-char">') + o2.location.chr + '</span></div><div class="jsondiffpatch-textdiff-line">');
        for (var s2 = o2.pieces, l2 = 0, a2 = s2.length; l2 < a2; l2++) {
          var c2 = s2[l2];
          t11.out('<span class="jsondiffpatch-textdiff-' + c2.type + '">' + c2.text + "</span>");
        }
        t11.out("</div></li>");
      }
      t11.out("</ul>");
    } }, { key: "rootBegin", value: function(t11, e11, n10) {
      t11.out('<table class="jsondiffpatch-annotated-delta">'), "node" === e11 && (t11.row("{"), t11.indent()), "array" === n10 && t11.row('"_t": "a",', "Array delta (member names indicate array indices)");
    } }, { key: "rootEnd", value: function(t11, e11) {
      "node" === e11 && (t11.indent(-1), t11.row("}")), t11.out("</table>");
    } }, { key: "nodeBegin", value: function(t11, e11, n10, r10, i2) {
      t11.row("&quot;" + e11 + "&quot;: {"), "node" === r10 && t11.indent(), "array" === i2 && t11.row('"_t": "a",', "Array delta (member names indicate array indices)");
    } }, { key: "nodeEnd", value: function(t11, e11, n10, r10, i2, o2) {
      "node" === r10 && t11.indent(-1), t11.row("}" + (o2 ? "" : ","));
    } }, { key: "format_unchanged", value: function() {
    } }, { key: "format_movedestination", value: function() {
    } }, { key: "format_node", value: function(t11, e11, n10) {
      this.formatDeltaChildren(t11, e11, n10);
    } }]), e10;
  })(eq), eR = function(t10) {
    return '<pre style="display:inline-block">&quot;' + t10 + "&quot;</pre>";
  }, eP = { added: function(t10, e10, n10, r10) {
    var i2 = " <pre>([newValue])</pre>";
    return void 0 === r10 ? "new value" + i2 : "number" == typeof r10 ? "insert at index " + r10 + i2 : "add property " + eR(r10) + i2;
  }, modified: function(t10, e10, n10, r10) {
    var i2 = " <pre>([previousValue, newValue])</pre>";
    return void 0 === r10 ? "modify value" + i2 : "number" == typeof r10 ? "modify at index " + r10 + i2 : "modify property " + eR(r10) + i2;
  }, deleted: function(t10, e10, n10, r10) {
    var i2 = " <pre>([previousValue, 0, 0])</pre>";
    return void 0 === r10 ? "delete value" + i2 : "number" == typeof r10 ? "remove index " + r10 + i2 : "delete property " + eR(r10) + i2;
  }, moved: function(t10, e10, n10, r10) {
    return 'move from <span title="(position to remove at original state)">index ' + r10 + '</span> to <span title="(position to insert at final state)">index ' + t10[1] + "</span>";
  }, textdiff: function(t10, e10, n10, r10) {
    return "text diff" + (void 0 === r10 ? "" : "number" == typeof r10 ? " at index " + r10 : " at property " + eR(r10)) + ', format is <a href="https://code.google.com/p/google-diff-match-patch/wiki/Unidiff">a variation of Unidiff</a>';
  } }, eI = function(t10, e10) {
    var n10 = this.getDeltaType(e10), r10 = eP[n10], i2 = r10 && r10.apply(r10, Array.prototype.slice.call(arguments, 1)), o2 = JSON.stringify(e10, null, 2);
    "textdiff" === n10 && (o2 = o2.split("\\n").join('\\n"+\n   "')), t10.indent(), t10.row(o2, i2), t10.indent(-1);
  };
  eM.prototype.format_added = eI, eM.prototype.format_modified = eI, eM.prototype.format_deleted = eI, eM.prototype.format_moved = eI, eM.prototype.format_textdiff = eI;
  function ez() {
    tK(this, ez);
    var t10 = tW(this, (ez.__proto__ || Object.getPrototypeOf(ez)).call(this));
    return t10.includeMoveDestinations = true, t10;
  }
  function eL(t10) {
    return function() {
      for (var t11 = arguments.length, e10 = Array(t11), n10 = 0; n10 < t11; n10++) e10[n10] = arguments[n10];
      return e10;
    };
  }
  tY(ez, eq), tG(ez, [{ key: "prepareContext", value: function(t10) {
    tJ(ez.prototype.__proto__ || Object.getPrototypeOf(ez.prototype), "prepareContext", this).call(this, t10), t10.result = [], t10.path = [], t10.pushCurrentOp = function(t11) {
      var e10 = t11.op, n10 = t11.value, r10 = { op: e10, path: this.currentPath() };
      void 0 !== n10 && (r10.value = n10), this.result.push(r10);
    }, t10.pushMoveOp = function(t11) {
      var e10 = this.currentPath();
      this.result.push({ op: "move", from: e10, path: this.toPath(t11) });
    }, t10.currentPath = function() {
      return "/" + this.path.join("/");
    }, t10.toPath = function(t11) {
      var e10 = this.path.slice();
      return e10[e10.length - 1] = t11, "/" + e10.join("/");
    };
  } }, { key: "typeFormattterErrorFormatter", value: function(t10, e10) {
    t10.out("[ERROR] " + e10);
  } }, { key: "rootBegin", value: function() {
  } }, { key: "rootEnd", value: function() {
  } }, { key: "nodeBegin", value: function(t10, e10, n10) {
    t10.path.push(n10);
  } }, { key: "nodeEnd", value: function(t10) {
    t10.path.pop();
  } }, { key: "format_unchanged", value: function() {
  } }, { key: "format_movedestination", value: function() {
  } }, { key: "format_node", value: function(t10, e10, n10) {
    this.formatDeltaChildren(t10, e10, n10);
  } }, { key: "format_added", value: function(t10, e10) {
    t10.pushCurrentOp({ op: "add", value: e10[0] });
  } }, { key: "format_modified", value: function(t10, e10) {
    t10.pushCurrentOp({ op: "replace", value: e10[1] });
  } }, { key: "format_deleted", value: function(t10) {
    t10.pushCurrentOp({ op: "remove" });
  } }, { key: "format_moved", value: function(t10, e10) {
    var n10 = e10[1];
    t10.pushMoveOp(n10);
  } }, { key: "format_textdiff", value: function() {
    throw Error("Not implemented");
  } }, { key: "format", value: function(t10, e10) {
    var n10 = {};
    return this.prepareContext(n10), this.recurse(n10, t10, e10), n10.result;
  } }]);
  var eB = { added: eL("green"), deleted: eL("red"), movedestination: eL("gray"), moved: eL("yellow"), unchanged: eL("gray"), error: eL("white.bgRed"), textDiffLine: eL("gray") };
  function eF() {
    tK(this, eF);
    var t10 = tW(this, (eF.__proto__ || Object.getPrototypeOf(eF)).call(this));
    return t10.includeMoveDestinations = false, t10;
  }
  tY(eF, eq), tG(eF, [{ key: "prepareContext", value: function(t10) {
    tJ(eF.prototype.__proto__ || Object.getPrototypeOf(eF.prototype), "prepareContext", this).call(this, t10), t10.indent = function(t11) {
      this.indentLevel = (this.indentLevel || 0) + (void 0 === t11 ? 1 : t11), this.indentPad = Array(this.indentLevel + 1).join("  "), this.outLine();
    }, t10.outLine = function() {
      this.buffer.push("\n" + (this.indentPad || ""));
    }, t10.out = function() {
      for (var t11 = arguments.length, e10 = Array(t11), n10 = 0; n10 < t11; n10++) e10[n10] = arguments[n10];
      for (var r10 = 0, i2 = e10.length; r10 < i2; r10++) {
        var o2 = e10[r10].split("\n").join("\n" + (this.indentPad || ""));
        this.color && this.color[0] && (o2 = this.color[0](o2)), this.buffer.push(o2);
      }
    }, t10.pushColor = function(t11) {
      this.color = this.color || [], this.color.unshift(t11);
    }, t10.popColor = function() {
      this.color = this.color || [], this.color.shift();
    };
  } }, { key: "typeFormattterErrorFormatter", value: function(t10, e10) {
    t10.pushColor(eB.error), t10.out("[ERROR]" + e10), t10.popColor();
  } }, { key: "formatValue", value: function(t10, e10) {
    t10.out(JSON.stringify(e10, null, 2));
  } }, { key: "formatTextDiffString", value: function(t10, e10) {
    var n10 = this.parseTextDiff(e10);
    t10.indent();
    for (var r10 = 0, i2 = n10.length; r10 < i2; r10++) {
      var o2 = n10[r10];
      t10.pushColor(eB.textDiffLine), t10.out(o2.location.line + "," + o2.location.chr + " "), t10.popColor();
      for (var s2 = o2.pieces, l2 = 0, a2 = s2.length; l2 < a2; l2++) {
        var c2 = s2[l2];
        t10.pushColor(eB[c2.type]), t10.out(c2.text), t10.popColor();
      }
      r10 < i2 - 1 && t10.outLine();
    }
    t10.indent(-1);
  } }, { key: "rootBegin", value: function(t10, e10, n10) {
    t10.pushColor(eB[e10]), "node" === e10 && (t10.out("array" === n10 ? "[" : "{"), t10.indent());
  } }, { key: "rootEnd", value: function(t10, e10, n10) {
    "node" === e10 && (t10.indent(-1), t10.out("array" === n10 ? "]" : "}")), t10.popColor();
  } }, { key: "nodeBegin", value: function(t10, e10, n10, r10, i2) {
    t10.pushColor(eB[r10]), t10.out(n10 + ": "), "node" === r10 && (t10.out("array" === i2 ? "[" : "{"), t10.indent());
  } }, { key: "nodeEnd", value: function(t10, e10, n10, r10, i2, o2) {
    "node" === r10 && (t10.indent(-1), t10.out("array" === i2 ? "]" : "}" + (o2 ? "" : ","))), o2 || t10.outLine(), t10.popColor();
  } }, { key: "format_unchanged", value: function(t10, e10, n10) {
    void 0 !== n10 && this.formatValue(t10, n10);
  } }, { key: "format_movedestination", value: function(t10, e10, n10) {
    void 0 !== n10 && this.formatValue(t10, n10);
  } }, { key: "format_node", value: function(t10, e10, n10) {
    this.formatDeltaChildren(t10, e10, n10);
  } }, { key: "format_added", value: function(t10, e10) {
    this.formatValue(t10, e10[0]);
  } }, { key: "format_modified", value: function(t10, e10) {
    t10.pushColor(eB.deleted), this.formatValue(t10, e10[0]), t10.popColor(), t10.out(" => "), t10.pushColor(eB.added), this.formatValue(t10, e10[1]), t10.popColor();
  } }, { key: "format_deleted", value: function(t10, e10) {
    this.formatValue(t10, e10[0]);
  } }, { key: "format_moved", value: function(t10, e10) {
    t10.out("==> " + e10[1]);
  } }, { key: "format_textdiff", value: function(t10, e10) {
    this.formatTextDiffString(t10, e10[0]);
  } }]);
  let eU = new eC({ arrays: { detectMove: false, includeValueOnMove: false }, textDiff: { minLength: 1 } }), eH = ["docChanged", "isGeneric", "scrolledIntoView", "selectionSet", "storedMarksSet"];
  function eV(t10) {
    return { type: t10.type, empty: t10.empty, anchor: t10.anchor, head: t10.head, from: t10.from, to: t10.to };
  }
  function eK(t10) {
    return ("00" + t10).slice(-2);
  }
  let eG = /(&lt;\/?[\w\d\s="']+&gt;)/gim, eJ = t$(/* @__PURE__ */ new Map()), eY = t$([]), eW = t$(void 0), eQ = t$(0);
  function eZ(t10, e10, n10) {
    let r10 = v(eJ), i2 = v(eY)[0], o2 = (function(t11, e11, n11, r11) {
      var i3, o3, a3, c2;
      let u2, f2 = s.h.fromSchema(e11.schema), d2 = e11.selection, p2 = f2.serializeFragment(d2.content().content), h2 = [];
      if (p2) {
        let t12 = p2.firstChild;
        for (; t12; ) h2.push(t12.outerHTML), t12 = t12.nextSibling;
      }
      let g2 = r11 ? r11.state : n11, v2 = (i3 = g2.doc.toJSON(), o3 = e11.doc.toJSON(), eU.diff(i3, o3)), m2 = (a3 = eV(g2.selection), c2 = eV(e11.selection), eU.diff(a3, c2));
      return { id: Math.random().toString() + Math.random().toString(), state: e11, trs: t11.map((t12) => Object.keys(t12).concat(eH).reduce((e12, n12) => (e12[n12] = t12[n12], e12), {})), timestamp: t11[0].time, timeStr: [eK((u2 = new Date(t11[0].time)).getHours()), eK(u2.getMinutes()), eK(u2.getSeconds()), ("000" + u2.getMilliseconds()).slice(-3)].join(":"), contentDiff: v2, selectionDiff: m2, selectionHtml: (0, l.prettyPrint)(h2.join("\n"), { max_char: 60, indent_size: 2 }).replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(eG, "<span style='color: cadetblue;'>$&</span>") };
    })(t10, e10, n10, r10.get((null == i2 ? void 0 : i2.topEntryId) || ""));
    eJ.update((t11) => new Map(t11.set(o2.id, o2))), eW.set(o2);
    let a2 = !o2.contentDiff;
    if ((null == i2 ? void 0 : i2.isGroup) && a2) {
      let t11 = { id: i2.id, isGroup: a2, entryIds: [o2.id, ...i2.entryIds], topEntryId: o2.id, expanded: i2.expanded };
      eY.update((e11) => [t11, ...e11.slice(1)]);
    } else {
      let t11 = v(eQ) + 1, e11 = { id: t11, isGroup: a2, entryIds: [o2.id], topEntryId: o2.id, expanded: false };
      eY.update((t12) => [e11, ...t12]), eQ.set(t11);
    }
  }
  function eX() {
    eJ.set(/* @__PURE__ */ new Map()), eY.set([]), eW.set(void 0);
  }
  let e1 = ["jsonID", "empty", "anchor", "from", "head", "to"], e0 = ["$anchor", "$head", "$cursor", "$to", "$from"], e2 = ["nodeAfter", "nodeBefore", "textOffset"];
  function e3(t10) {
    return e1.reduce((e10, n10) => (e10[n10] = t10[n10], e10), {});
  }
  function e5(t10) {
    return e1.concat(e0).reduce((e10, n10) => {
      let r10 = t10[n10];
      if (r10 && e0.includes(n10)) {
        let t11 = {};
        e2.forEach((e11) => {
          t11[e11] = r10[e11];
        }), r10 = Object.assign(Object.assign({}, r10), t11);
      }
      return e10[n10] = r10, e10;
    }, {});
  }
  function e6(t10, e10, n10, r10, i2) {
    let o2 = i2 ? [...i2.path, t10] : [];
    return { id: "[".concat(o2.join(","), "]"), index: t10, key: e10, value: n10, depth: r10, collapsed: true, type: e9(n10), path: o2, parentId: i2 ? i2.id : null, circularOfId: null, children: [] };
  }
  function e9(t10) {
    if (Array.isArray(t10)) return "array";
    if (t10 instanceof Map) return "map";
    if (t10 instanceof Set) return "set";
    if (t10 instanceof Date) return "date";
    if (null === t10) return "null";
    else return typeof t10;
  }
  function e4(t10, e10, n10, r10, i2, o2, s2, l2, a2, c2, u2) {
    var f2;
    if ((null == (f2 = u2.omitKeys) ? void 0 : f2.includes(e10)) || u2.maxDepth && r10 > u2.maxDepth) return null;
    let d2 = e6(t10, e10, n10, r10, o2), p2 = l2.get(d2.id);
    if (i2 ? d2.collapsed = false : p2 && !c2 ? d2.collapsed = p2.collapsed : u2.shouldExpandNode && (d2.collapsed = !u2.shouldExpandNode(d2)), s2.set(d2.id, d2), (function(t11, e11, n11, r11) {
      if (e11) {
        if (t11.collapsed && (null == e11 ? void 0 : e11.collapsed)) return false;
        else if (r11.stopCircularRecursion) {
          if (r11.isCircularNode) return r11.isCircularNode(t11, n11);
          else if ("object" === t11.type || "array" === t11.type) {
            let e12 = n11.get(t11.value);
            if (e12 && t11.id !== e12.id) return t11.circularOfId = e12.id, false;
            n11.set(t11.value, t11);
          }
        }
      }
      return true;
    })(d2, o2, a2, u2)) {
      let t11 = u2.mapChildren && u2.mapChildren(n10, e9(n10), d2);
      d2.children = (null != t11 ? t11 : (function(t12, e11) {
        switch (e11) {
          case "array":
            return t12.map((t13, e12) => [e12.toString(), t13]);
          case "map":
            return Array.from(t12.entries()).map((t13, e12) => {
              let [n11, r11] = t13;
              return ["[map entry ".concat(e12, "]"), { "[key]": n11, "[value]": r11 }];
            });
          case "set":
            return Array.from(t12.values()).map((t13, e12) => ["[set entry ".concat(e12, "]"), t13]);
          case "object":
            return Object.entries(t12);
          default:
            return [];
        }
      })(n10, e9(n10))).map((t12, e11) => {
        let [n11, i3] = t12;
        return e4(e11, n11, i3, r10 + 1, false, d2, s2, l2, a2, c2, u2);
      }).filter((t12) => null !== t12);
    }
    return d2;
  }
  function e7(t10) {
    C(t10, "svelte-ngcjq5", "ul.svelte-ngcjq5.svelte-ngcjq5{display:flex;flex-direction:column;height:max-content;list-style:none;padding:0;padding-left:var(--tree-view-left-indent);margin:0;width:100%}li.svelte-ngcjq5.svelte-ngcjq5{align-items:baseline;display:flex;height:max-content;line-height:var(--tree-view-line-height);list-style:none;width:100%}li.svelte-ngcjq5+li.svelte-ngcjq5{margin-top:0.25em}.empty-block.svelte-ngcjq5.svelte-ngcjq5{visibility:hidden}.node-key.svelte-ngcjq5.svelte-ngcjq5{color:var(--tree-view-base0D);margin-right:var(--tree-view-key-margin-right)}.node-key.has-children.svelte-ngcjq5.svelte-ngcjq5{cursor:pointer}.node-key.p-left.svelte-ngcjq5.svelte-ngcjq5{padding-left:1.1em}.node-value.svelte-ngcjq5.svelte-ngcjq5{color:var(--tree-view-base0B);margin-right:0.5em;word-break:break-all}.node-value[data-type=number].svelte-ngcjq5.svelte-ngcjq5,.node-value[data-type=boolean].svelte-ngcjq5.svelte-ngcjq5{color:var(--tree-view-base09)}.node-value[data-type=null].svelte-ngcjq5.svelte-ngcjq5,.node-value[data-type=undefined].svelte-ngcjq5.svelte-ngcjq5{color:var(--tree-view-base08)}.node-value.expanded.svelte-ngcjq5.svelte-ngcjq5{color:var(--tree-view-base03)}.node-value.has-children.svelte-ngcjq5.svelte-ngcjq5{cursor:pointer}.arrow-btn.svelte-ngcjq5.svelte-ngcjq5{background:transparent;border:0;color:var(--tree-view-base0D);cursor:pointer;margin-right:0.7em;padding:0;transition:all 150ms ease 0s;transform:rotateZ(90deg);transform-origin:47% 43%;position:relative;line-height:1.1em;font-size:0.75em}.arrow-btn.collapsed.svelte-ngcjq5.svelte-ngcjq5{transform:rotateZ(0deg)}.buttons.svelte-ngcjq5.svelte-ngcjq5{display:flex;flex-wrap:wrap}.log-copy-button.svelte-ngcjq5.svelte-ngcjq5{background:transparent;border:0;color:var(--tree-view-base0D);cursor:pointer;margin:0;padding:0 0.5em}.log-copy-button.svelte-ngcjq5.svelte-ngcjq5:hover{background:rgba(255, 162, 177, 0.4);border-radius:2px;color:var(--tree-view-base07)}");
  }
  function e8(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[14] = e10[n10], r10;
  }
  function nt(t10) {
    let e10, n10, r10, i2, o2;
    return { c() {
      e10 = S("button"), n10 = D("\u25B6"), R(e10, "class", r10 = k("arrow-btn ".concat(t10[0].collapsed ? "collapsed" : "")) + " svelte-ngcjq5");
    }, m(r11, s2) {
      O(r11, e10, s2), j(e10, n10), i2 || (o2 = M(e10, "click", t10[9]), i2 = true);
    }, p(t11, n11) {
      1 & n11 && r10 !== (r10 = k("arrow-btn ".concat(t11[0].collapsed ? "collapsed" : "")) + " svelte-ngcjq5") && R(e10, "class", r10);
    }, d(t11) {
      t11 && E(e10), i2 = false, o2();
    } };
  }
  function ne(t10) {
    let e10, n10 = t10[5].formatValue(t10[0].value, t10[0]) + "";
    return { c() {
      e10 = D(n10);
    }, m(t11, n11) {
      O(t11, e10, n11);
    }, p(t11, r10) {
      1 & r10 && n10 !== (n10 = t11[5].formatValue(t11[0].value, t11[0]) + "") && I(e10, n10);
    }, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function nn(t10) {
    let e10, n10, r10;
    var i2 = t10[3];
    function o2(t11, e11) {
      return { props: { value: t11[0].value, node: t11[0], defaultFormatter: t11[10] } };
    }
    return i2 && (e10 = new i2(o2(t10))), { c() {
      e10 && tf(e10.$$.fragment), n10 = A();
    }, m(t11, i3) {
      e10 && td(e10, t11, i3), O(t11, n10, i3), r10 = true;
    }, p(t11, r11) {
      if (8 & r11 && i2 !== (i2 = t11[3])) {
        if (e10) {
          ti();
          let t12 = e10;
          tl(t12.$$.fragment, 1, 0, () => {
            tp(t12, 1);
          }), to();
        }
        i2 ? (tf((e10 = new i2(o2(t11))).$$.fragment), ts(e10.$$.fragment, 1), td(e10, n10.parentNode, n10)) : e10 = null;
      } else if (i2) {
        let n11 = {};
        1 & r11 && (n11.value = t11[0].value), 1 & r11 && (n11.node = t11[0]), e10.$set(n11);
      }
    }, i(t11) {
      r10 || (e10 && ts(e10.$$.fragment, t11), r10 = true);
    }, o(t11) {
      e10 && tl(e10.$$.fragment, t11), r10 = false;
    }, d(t11) {
      t11 && E(n10), e10 && tp(e10, t11);
    } };
  }
  function nr(t10) {
    let e10, n10, r10;
    return { c() {
      (e10 = S("button")).textContent = "log", R(e10, "class", "log-copy-button svelte-ngcjq5");
    }, m(i2, o2) {
      O(i2, e10, o2), n10 || (r10 = M(e10, "click", t10[7]), n10 = true);
    }, p: a, d(t11) {
      t11 && E(e10), n10 = false, r10();
    } };
  }
  function ni(t10) {
    let e10, n10, r10;
    return { c() {
      (e10 = S("button")).textContent = "copy", R(e10, "class", "log-copy-button svelte-ngcjq5");
    }, m(i2, o2) {
      O(i2, e10, o2), n10 || (r10 = M(e10, "click", t10[8]), n10 = true);
    }, p: a, d(t11) {
      t11 && E(e10), n10 = false, r10();
    } };
  }
  function no(t10) {
    let e10, n10, r10, i2 = ta(t10[0].children), o2 = [];
    for (let e11 = 0; e11 < i2.length; e11 += 1) o2[e11] = ns(e8(t10, i2, e11));
    let s2 = (t11) => tl(o2[t11], 1, 1, () => {
      o2[t11] = null;
    });
    return { c() {
      e10 = S("li"), n10 = S("ul");
      for (let t11 = 0; t11 < o2.length; t11 += 1) o2[t11].c();
      R(n10, "class", "svelte-ngcjq5"), R(e10, "class", "row svelte-ngcjq5");
    }, m(t11, i3) {
      O(t11, e10, i3), j(e10, n10);
      for (let t12 = 0; t12 < o2.length; t12 += 1) o2[t12] && o2[t12].m(n10, null);
      r10 = true;
    }, p(t11, e11) {
      if (1 & e11) {
        let r11;
        for (i2 = ta(t11[0].children), r11 = 0; r11 < i2.length; r11 += 1) {
          let s3 = e8(t11, i2, r11);
          o2[r11] ? (o2[r11].p(s3, e11), ts(o2[r11], 1)) : (o2[r11] = ns(s3), o2[r11].c(), ts(o2[r11], 1), o2[r11].m(n10, null));
        }
        for (ti(), r11 = i2.length; r11 < o2.length; r11 += 1) s2(r11);
        to();
      }
    }, i(t11) {
      if (!r10) {
        for (let t12 = 0; t12 < i2.length; t12 += 1) ts(o2[t12]);
        r10 = true;
      }
    }, o(t11) {
      o2 = o2.filter(Boolean);
      for (let t12 = 0; t12 < o2.length; t12 += 1) tl(o2[t12]);
      r10 = false;
    }, d(t11) {
      t11 && E(e10), T(o2, t11);
    } };
  }
  function ns(t10) {
    let e10, n10;
    return e10 = new nc({ props: { id: t10[14].id } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      1 & n11 && (r10.id = t11[14].id), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function nl(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, p2, h2, g2, v2, m2, y2, b2, x2, $2 = t10[0].key + "", w2 = t10[2] && nt(t10), _2 = [nn, ne], k2 = [];
    c2 = k2[a2 = +!t10[3]] = _2[a2](t10);
    let C2 = t10[1].showLogButton && nr(t10), T2 = t10[1].showCopyButton && ni(t10), q2 = !t10[0].collapsed && t10[2] && no(t10);
    return { c() {
      e10 = S("li"), w2 && w2.c(), n10 = N(), r10 = S("div"), i2 = D($2), o2 = D(":"), s2 = N(), l2 = S("div"), c2.c(), f2 = N(), p2 = S("div"), C2 && C2.c(), h2 = N(), T2 && T2.c(), v2 = N(), q2 && q2.c(), m2 = A(), R(r10, "class", "node-key svelte-ngcjq5"), R(r10, "role", "presentation"), L(r10, "has-children", t10[2]), L(r10, "p-left", !t10[2]), R(l2, "class", "node-value svelte-ngcjq5"), R(l2, "data-type", u2 = t10[0].type), R(l2, "role", "presentation"), L(l2, "expanded", !t10[0].collapsed && t10[2]), L(l2, "has-children", t10[2]), R(p2, "class", "buttons svelte-ngcjq5"), R(e10, "class", "row svelte-ngcjq5"), R(e10, "data-tree-id", g2 = t10[0].id), L(e10, "collapsed", t10[0].collapsed && t10[2]);
    }, m(c3, u3) {
      O(c3, e10, u3), w2 && w2.m(e10, null), j(e10, n10), j(e10, r10), j(r10, i2), j(r10, o2), j(e10, s2), j(e10, l2), k2[a2].m(l2, null), j(e10, f2), j(e10, p2), C2 && C2.m(p2, null), j(p2, h2), T2 && T2.m(p2, null), O(c3, v2, u3), q2 && q2.m(c3, u3), O(c3, m2, u3), y2 = true, b2 || (x2 = [M(r10, "click", t10[9]), M(l2, "click", t10[9])], b2 = true);
    }, p(t11, o3) {
      let [s3] = o3;
      t11[2] ? w2 ? w2.p(t11, s3) : ((w2 = nt(t11)).c(), w2.m(e10, n10)) : w2 && (w2.d(1), w2 = null), (!y2 || 1 & s3) && $2 !== ($2 = t11[0].key + "") && I(i2, $2), (!y2 || 4 & s3) && L(r10, "has-children", t11[2]), (!y2 || 4 & s3) && L(r10, "p-left", !t11[2]);
      let f3 = a2;
      (a2 = +!t11[3]) === f3 ? k2[a2].p(t11, s3) : (ti(), tl(k2[f3], 1, 1, () => {
        k2[f3] = null;
      }), to(), (c2 = k2[a2]) ? c2.p(t11, s3) : (c2 = k2[a2] = _2[a2](t11)).c(), ts(c2, 1), c2.m(l2, null)), (!y2 || 1 & s3 && u2 !== (u2 = t11[0].type)) && R(l2, "data-type", u2), (!y2 || 5 & s3) && L(l2, "expanded", !t11[0].collapsed && t11[2]), (!y2 || 4 & s3) && L(l2, "has-children", t11[2]), t11[1].showLogButton ? C2 ? C2.p(t11, s3) : ((C2 = nr(t11)).c(), C2.m(p2, h2)) : C2 && (C2.d(1), C2 = null), t11[1].showCopyButton ? T2 ? T2.p(t11, s3) : ((T2 = ni(t11)).c(), T2.m(p2, null)) : T2 && (T2.d(1), T2 = null), (!y2 || 1 & s3 && g2 !== (g2 = t11[0].id)) && R(e10, "data-tree-id", g2), (!y2 || 5 & s3) && L(e10, "collapsed", t11[0].collapsed && t11[2]), !t11[0].collapsed && t11[2] ? q2 ? (q2.p(t11, s3), 5 & s3 && ts(q2, 1)) : ((q2 = no(t11)).c(), ts(q2, 1), q2.m(m2.parentNode, m2)) : q2 && (ti(), tl(q2, 1, 1, () => {
        q2 = null;
      }), to());
    }, i(t11) {
      y2 || (ts(c2), ts(q2), y2 = true);
    }, o(t11) {
      tl(c2), tl(q2), y2 = false;
    }, d(t11) {
      t11 && (E(e10), E(v2), E(m2)), w2 && w2.d(), k2[a2].d(), C2 && C2.d(), T2 && T2.d(), q2 && q2.d(t11), b2 = false, d(x2);
    } };
  }
  function na(t10, e10, n10) {
    let r10, i2, o2, s2, l2, c2, u2 = a;
    t10.$$.on_destroy.push(() => u2());
    let { id: f2 } = e10, { treeStore: d2, propsStore: p2, rootElementStore: h2 } = V("svelte-tree-view");
    return m(t10, h2, (t11) => n10(12, s2 = t11)), d2.treeMap.subscribe((t11) => {
      let e11 = t11.get(f2);
      e11 && l2 !== e11 && n10(0, l2 = e11);
    }), t10.$$set = (t11) => {
      "id" in t11 && n10(11, f2 = t11.id);
    }, t10.$$.update = () => {
      if (2048 & t10.$$.dirty) {
        let t11 = d2.getNode(f2);
        if (!t11) throw Error("[svelte-tree-view] TreeViewNode.svelte received undefined node from treeMapStore whereas it should be already unmounted!");
        n10(0, l2 = t11);
      }
      1 & t10.$$.dirty && n10(2, r10 = l2 && l2.children.length > 0), 2 & t10.$$.dirty && n10(3, o2 = c2.valueComponent);
    }, n10(4, i2 = p2.props), u2(), u2 = g(i2, (t11) => n10(1, c2 = t11)), [l2, c2, r10, o2, i2, p2, h2, function() {
      console.info("%c [svelte-tree-view]: Property added to window._node", "color: #b8e248"), console.log(l2.value);
      try {
        "u" > typeof window && (window._node = l2.value);
      } catch (t11) {
        console.error("Failed to set _node, window was undefined");
      }
    }, function() {
      try {
        navigator.clipboard.writeText(JSON.stringify(l2.value));
      } catch (t11) {
        console.error("Copying node to clipboard failed: ", t11);
      }
    }, function() {
      var t11;
      r10 ? d2.toggleCollapse(l2.id) : l2.circularOfId && (d2.expandAllNodesToNode(l2.circularOfId), null == (t11 = null == s2 ? void 0 : s2.querySelector('li[data-tree-id="'.concat(l2.circularOfId, '"]'))) || t11.scrollIntoView());
    }, function(t11) {
      return p2.formatValue(t11, l2);
    }, f2];
  }
  class nc extends tg {
    constructor(t10) {
      super(), th(this, t10, na, nl, h, { id: 11 }, e7);
    }
  }
  function nu(t10) {
    C(t10, "svelte-167awo5", ":root{--tree-view-font-family:'Helvetica Neue', 'Calibri Light', Roboto, sans-serif;--tree-view-font-size:13px;--tree-view-left-indent:0.875em;--tree-view-line-height:1.1;--tree-view-key-margin-right:0.5em}ul.svelte-167awo5{background:var(--tree-view-base00);font-family:var(--tree-view-font-family);font-size:var(--tree-view-font-size);height:max-content;list-style:none;margin:0;padding:0;width:max-content}");
  }
  function nf(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[18] = e10[n10], r10;
  }
  function nd(t10) {
    let e10, n10;
    return e10 = new nc({ props: { id: t10[18].id } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      4 & n11 && (r10.id = t11[18].id), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function np(t10) {
    let e10, n10, r10, i2 = ta(t10[2].children), o2 = [];
    for (let e11 = 0; e11 < i2.length; e11 += 1) o2[e11] = nd(nf(t10, i2, e11));
    let s2 = (t11) => tl(o2[t11], 1, 1, () => {
      o2[t11] = null;
    });
    return { c() {
      e10 = S("ul");
      for (let t11 = 0; t11 < o2.length; t11 += 1) o2[t11].c();
      R(e10, "class", n10 = k("".concat(t10[3].class || "", " svelte-tree-view")) + " svelte-167awo5");
    }, m(n11, i3) {
      O(n11, e10, i3);
      for (let t11 = 0; t11 < o2.length; t11 += 1) o2[t11] && o2[t11].m(e10, null);
      t10[13](e10), r10 = true;
    }, p(t11, l2) {
      let [a2] = l2;
      if (4 & a2) {
        let n11;
        for (i2 = ta(t11[2].children), n11 = 0; n11 < i2.length; n11 += 1) {
          let r11 = nf(t11, i2, n11);
          o2[n11] ? (o2[n11].p(r11, a2), ts(o2[n11], 1)) : (o2[n11] = nd(r11), o2[n11].c(), ts(o2[n11], 1), o2[n11].m(e10, null));
        }
        for (ti(), n11 = i2.length; n11 < o2.length; n11 += 1) s2(n11);
        to();
      }
      (!r10 || 8 & a2 && n10 !== (n10 = k("".concat(t11[3].class || "", " svelte-tree-view")) + " svelte-167awo5")) && R(e10, "class", n10);
    }, i(t11) {
      if (!r10) {
        for (let t12 = 0; t12 < i2.length; t12 += 1) ts(o2[t12]);
        r10 = true;
      }
    }, o(t11) {
      o2 = o2.filter(Boolean);
      for (let t12 = 0; t12 < o2.length; t12 += 1) tl(o2[t12]);
      r10 = false;
    }, d(n11) {
      n11 && E(e10), T(o2, n11), t10[13](null);
    } };
  }
  function nh(t10, e10, n10) {
    var r10;
    let i2, o2, s2, l2, u2, f2, h2, m2, y2, b2 = a;
    t10.$$.on_destroy.push(() => b2());
    let { data: x2, theme: $2, showLogButton: w2 = false, showCopyButton: k2 = false, valueComponent: j2, recursionOpts: C2 = {}, valueFormatter: O2 } = e10, E2 = null, T2 = { maxDepth: 16, omitKeys: [], stopCircularRecursion: false, shouldExpandNode: () => false }, S2 = { showLogButton: w2, showCopyButton: k2, valueComponent: j2, recursionOpts: { ...T2, ...C2 }, valueFormatter: O2 }, q2 = (o2 = (function(t11, e11) {
      let n11 = !Array.isArray(t11), r11 = n11 ? [t11] : t11;
      if (!r11.every(Boolean)) throw Error("derived() expects stores as input, got a falsy value");
      let i3 = e11.length < 2;
      return { subscribe: t$(void 0, (t12, o3) => {
        let s3 = false, l3 = [], c2 = 0, u3 = a, f3 = () => {
          if (c2) return;
          u3();
          let r12 = e11(n11 ? l3[0] : l3, t12, o3);
          i3 ? t12(r12) : u3 = p(r12) ? r12 : a;
        }, h3 = r11.map((t13, e12) => g(t13, (t14) => {
          l3[e12] = t14, c2 &= ~(1 << e12), s3 && f3();
        }, () => {
          c2 |= 1 << e12;
        }));
        return s3 = true, f3(), function() {
          d(h3), u3(), s3 = false;
        };
      }).subscribe };
    })(i2 = t$(S2), (t11) => t11.recursionOpts), { props: i2, recursionOpts: o2, setProps(t11) {
      i2.set(t11);
    }, formatValue(t11, e11) {
      let { valueFormatter: n11 } = v(i2), r11 = n11 ? n11(t11, e11) : void 0;
      if (r11) return r11;
      switch (e11.type) {
        case "array":
          return "".concat(e11.circularOfId ? "circular" : "", " [] ").concat(t11.length, " items");
        case "object":
          return "".concat(e11.circularOfId ? "circular" : "", " {} ").concat(Object.keys(t11).length, " keys");
        case "map":
        case "set":
          return "".concat(e11.circularOfId ? "circular" : "", " () ").concat(t11.size, " entries");
        case "date":
          return "".concat(t11.toISOString());
        case "string":
          return '"'.concat(t11, '"');
        case "boolean":
          return t11 ? "true" : "false";
        case "symbol":
          return String(t11);
        default:
          return t11;
      }
    } }), D2 = { set: (s2 = t$(null)).set, subscribe: s2.subscribe }, N2 = (u2 = t$(l2 = e6(0, "root", [], 0, null)), f2 = t$(/* @__PURE__ */ new Map()), h2 = t$(/* @__PURE__ */ new Map()), { tree: u2, treeMap: f2, defaultRootNode: l2, init(t11, e11, n11) {
      t11 ? u2.set(t11) : u2.set(l2), f2.set(e11), h2.set(n11);
    }, getNode: (t11) => v(f2).get(t11), toggleCollapse(t11) {
      let e11 = v(f2).get(t11);
      if (!e11) return void console.warn("Attempted to collapse non-existent node: ".concat(t11));
      let n11 = Object.assign(Object.assign({}, e11), { collapsed: !e11.collapsed });
      f2.update((t12) => new Map(t12.set(e11.id, n11)));
      let r11 = v(q2.recursionOpts);
      r11 && this.expandNodeChildren(n11, r11);
    }, expandNodeChildren(t11, e11) {
      let n11 = this.getNode((null == t11 ? void 0 : t11.parentId) || "") || null;
      if (!n11) throw Error("No parent in expandNodeChildren for node: " + t11);
      let r11 = new Map(v(f2)), i3 = v(f2), o3 = v(h2), s3 = e4(t11.index, t11.key, t11.value, t11.depth, !t11.collapsed, n11, r11, i3, o3, false, e11);
      s3 && (n11.children = n11.children.map((t12) => t12.id === s3.id ? s3 : t12), r11.set(s3.id, s3), r11.set(n11.id, n11), f2.set(r11), h2.set(o3));
    }, expandAllNodesToNode(t11) {
      let e11 = new Map(v(f2));
      !(function t12(e12, n11) {
        n11 && (e12.set(n11.id, Object.assign(Object.assign({}, n11), { collapsed: false })), n11.parentId && t12(e12, e12.get(n11.parentId)));
      })(e11, e11.get(t11)), f2.set(e11);
    } });
    return H("svelte-tree-view", { propsStore: q2, rootElementStore: D2, treeStore: N2 }), F(() => {
      D2.set(E2);
    }), t10.$$set = (t11) => {
      n10(3, e10 = c(c({}, e10), _(t11))), "data" in t11 && n10(4, x2 = t11.data), "theme" in t11 && n10(5, $2 = t11.theme), "showLogButton" in t11 && n10(6, w2 = t11.showLogButton), "showCopyButton" in t11 && n10(7, k2 = t11.showCopyButton), "valueComponent" in t11 && n10(8, j2 = t11.valueComponent), "recursionOpts" in t11 && n10(9, C2 = t11.recursionOpts), "valueFormatter" in t11 && n10(10, O2 = t11.valueFormatter);
    }, t10.$$.update = () => {
      if (5568 & t10.$$.dirty && n10(12, S2 = { showLogButton: w2, showCopyButton: k2, valueComponent: j2, valueFormatter: O2, recursionOpts: S2.recursionOpts }), 6672 & t10.$$.dirty) {
        var e11;
        let t11, i3, o3, s3 = { ...T2, ...C2 }, l3 = (null === n10(11, r10 = null == S2 ? void 0 : S2.recursionOpts) || void 0 === r10 ? void 0 : r10.shouldExpandNode) !== s3.shouldExpandNode, a2 = v(N2.treeMap), { treeMap: c2, tree: u3, iteratedValues: f3 } = (e11 = x2, t11 = /* @__PURE__ */ new Map(), o3 = e4(-1, "root", e11, 0, true, null, t11, a2, i3 = /* @__PURE__ */ new Map(), l3, s3), { treeMap: t11, tree: o3, iteratedValues: i3 });
        N2.init(u3, c2, f3), n10(12, S2.recursionOpts = s3, S2), q2.setProps(S2);
      }
      if (33 & t10.$$.dirty && $2 && E2) {
        let t11;
        for (t11 in $2) {
          let e12 = $2[t11];
          E2 && t11.includes("base") && e12 && E2.style.setProperty("--tree-view-".concat(t11), e12);
        }
      }
    }, n10(1, m2 = N2.tree), b2(), b2 = g(m2, (t11) => n10(2, y2 = t11)), e10 = _(e10), [E2, m2, y2, e10, x2, $2, w2, k2, j2, C2, O2, r10, S2, function(t11) {
      J[t11 ? "unshift" : "push"](() => {
        n10(0, E2 = t11);
      });
    }];
  }
  class ng extends tg {
    constructor(t10) {
      super(), th(this, t10, nh, np, h, { data: 4, theme: 5, showLogButton: 6, showCopyButton: 7, valueComponent: 8, recursionOpts: 9, valueFormatter: 10 }, nu);
    }
  }
  function nv(t10) {
    C(t10, "svelte-fdudio", ".split-view.svelte-fdudio{border-top:1px solid rgba(255, 162, 177, 0.2);color:#fff;display:flex;height:calc(100% - var(--height-tabs-menu));width:100%}.split-view h2{color:rgb(187, 145, 163);font-family:var(--font-sans);font-size:var(--font-medium);font-weight:400;letter-spacing:1px;margin:0;text-transform:uppercase}.split-view > .left-panel{display:flex;flex-direction:column;flex-grow:1;overflow:scroll;padding:1em}.split-view > .right-panel{border-left:1px solid rgba(255, 162, 177, 0.2);display:flex;flex-direction:column;flex-grow:1;overflow:scroll;padding:1em}.split-view .hidden{visibility:hidden}");
  }
  let nm = (t10) => ({}), ny = (t10) => ({ class: "right-panel" }), nb = (t10) => ({}), nx = (t10) => ({ class: "left-panel" });
  function n$(t10) {
    let e10, n10, r10, i2 = t10[1].left, o2 = y(i2, t10, t10[0], nx), s2 = t10[1].right, l2 = y(s2, t10, t10[0], ny);
    return { c() {
      e10 = S("section"), o2 && o2.c(), n10 = N(), l2 && l2.c(), R(e10, "class", "split-view svelte-fdudio");
    }, m(t11, i3) {
      O(t11, e10, i3), o2 && o2.m(e10, null), j(e10, n10), l2 && l2.m(e10, null), r10 = true;
    }, p(t11, e11) {
      let [n11] = e11;
      o2 && o2.p && (!r10 || 1 & n11) && $(o2, i2, t11, t11[0], r10 ? x(i2, t11[0], n11, nb) : w(t11[0]), nx), l2 && l2.p && (!r10 || 1 & n11) && $(l2, s2, t11, t11[0], r10 ? x(s2, t11[0], n11, nm) : w(t11[0]), ny);
    }, i(t11) {
      r10 || (ts(o2, t11), ts(l2, t11), r10 = true);
    }, o(t11) {
      tl(o2, t11), tl(l2, t11), r10 = false;
    }, d(t11) {
      t11 && E(e10), o2 && o2.d(t11), l2 && l2.d(t11);
    } };
  }
  function nw(t10, e10, n10) {
    let { $$slots: r10 = {}, $$scope: i2 } = e10;
    return t10.$$set = (t11) => {
      "$$scope" in t11 && n10(0, i2 = t11.$$scope);
    }, [i2, r10];
  }
  class n_ extends tg {
    constructor(t10) {
      super(), th(this, t10, nw, n$, h, {}, nv);
    }
  }
  function nk(t10) {
    C(t10, "svelte-it3v6s", "button.svelte-it3v6s{background:transparent;border:0;border-radius:2px;color:#d3d3d9;cursor:pointer;font-family:var(--font-family);font-size:var(--font-small);font-weight:400;padding:6px 10px;text-transform:uppercase}button.svelte-it3v6s:hover{background:rgba(255, 162, 177, 0.4);color:#fff}button.selected.svelte-it3v6s{background:rgba(255, 162, 177, 0.4)}");
  }
  function nj(t10) {
    let e10, n10, r10, i2, o2, s2 = t10[3].default, l2 = y(s2, t10, t10[2], null);
    return { c() {
      e10 = S("button"), l2 && l2.c(), R(e10, "class", n10 = k("".concat(t10[1].class || "")) + " svelte-it3v6s"), L(e10, "selected", t10[0]);
    }, m(n11, s3) {
      O(n11, e10, s3), l2 && l2.m(e10, null), r10 = true, i2 || (o2 = [M(e10, "click", t10[4]), M(e10, "mouseover", t10[5]), M(e10, "mouseenter", t10[6]), M(e10, "mouseleave", t10[7]), M(e10, "focus", t10[8])], i2 = true);
    }, p(t11, i3) {
      let [o3] = i3;
      l2 && l2.p && (!r10 || 4 & o3) && $(l2, s2, t11, t11[2], r10 ? x(s2, t11[2], o3, null) : w(t11[2]), null), (!r10 || 2 & o3 && n10 !== (n10 = k("".concat(t11[1].class || "")) + " svelte-it3v6s")) && R(e10, "class", n10), (!r10 || 3 & o3) && L(e10, "selected", t11[0]);
    }, i(t11) {
      r10 || (ts(l2, t11), r10 = true);
    }, o(t11) {
      tl(l2, t11), r10 = false;
    }, d(t11) {
      t11 && E(e10), l2 && l2.d(t11), i2 = false, d(o2);
    } };
  }
  function nC(t10, e10, n10) {
    let { $$slots: r10 = {}, $$scope: i2 } = e10, { selected: o2 = false } = e10;
    return t10.$$set = (t11) => {
      n10(1, e10 = c(c({}, e10), _(t11))), "selected" in t11 && n10(0, o2 = t11.selected), "$$scope" in t11 && n10(2, i2 = t11.$$scope);
    }, e10 = _(e10), [o2, e10, i2, r10, function(e11) {
      K.call(this, t10, e11);
    }, function(e11) {
      K.call(this, t10, e11);
    }, function(e11) {
      K.call(this, t10, e11);
    }, function(e11) {
      K.call(this, t10, e11);
    }, function(e11) {
      K.call(this, t10, e11);
    }];
  }
  class nO extends tg {
    constructor(t10) {
      super(), th(this, t10, nC, nj, h, { selected: 0 }, nk);
    }
  }
  function nE(t10) {
    C(t10, "svelte-8c7oqn", '@charset "UTF-8";.top-row.svelte-8c7oqn{align-items:center;display:flex;justify-content:space-between}.left-panel[slot=left].svelte-8c7oqn{overflow:scroll}.right-panel[slot=right].svelte-8c7oqn{border-left:1px solid rgba(255, 162, 177, 0.2);flex-grow:0;min-width:200px;width:200px}.split-view .selection-btn{height:24px;width:35px}.caret-icon.svelte-8c7oqn::before{content:"\u25B6"}.caret-icon.expanded.svelte-8c7oqn::before{content:"\u25BC"}.no-marks.svelte-8c7oqn{color:#85d9ef;margin:0.5em 0 1.25em 1em}.split-view .tree-view{margin:0.5em 0 1.25em 0}');
  }
  function nT(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function nS(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return (o2 = new nO({ props: { $$slots: { default: [nT] }, $$scope: { ctx: t10 } } })).$on("click", t10[6]), l2 = new ng({ props: { class: "tree-view", data: t10[0], showLogButton: true, showCopyButton: true, valueFormatter: nR } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Current doc", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "top-row svelte-8c7oqn"), R(e10, "slot", "left"), R(e10, "class", "left-panel svelte-8c7oqn");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      1024 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      1 & e11 && (r11.data = t11[0]), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function nq(t10) {
    let e10;
    return { c() {
      R(e10 = S("span"), "class", "caret-icon svelte-8c7oqn"), L(e10, "expanded", t10[5]);
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p(t11, n10) {
      32 & n10 && L(e10, "expanded", t11[5]);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function nD(t10) {
    let e10, n10;
    return e10 = new ng({ props: { class: "tree-view", data: t10[2] } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      4 & n11 && (r10.data = t11[2]), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function nN(t10) {
    let e10;
    return { c() {
      (e10 = S("div")).textContent = "No active marks", R(e10, "class", "no-marks svelte-8c7oqn");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p: a, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function nA(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, d2, p2, h2, g2, v2, m2, y2, b2;
    (o2 = new nO({ props: { class: "selection-btn", $$slots: { default: [nq] }, $$scope: { ctx: t10 } } })).$on("click", t10[7]), l2 = new ng({ props: { class: "tree-view", data: t10[1] } });
    let x2 = [nN, nD], $2 = [];
    function w2(t11, e11) {
      return +(0 !== t11[2].length);
    }
    return p2 = $2[d2 = w2(t10)] = x2[d2](t10), y2 = new ng({ props: { class: "tree-view", data: { nodeSize: t10[3], childCount: t10[4] } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Selection", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), a2 = N(), c2 = S("div"), (u2 = S("h2")).textContent = "Active marks", f2 = N(), p2.c(), h2 = N(), g2 = S("div"), (v2 = S("h2")).textContent = "Document stats", m2 = N(), tf(y2.$$.fragment), R(n10, "class", "top-row svelte-8c7oqn"), R(e10, "slot", "right"), R(e10, "class", "right-panel svelte-8c7oqn");
    }, m(t11, p3) {
      O(t11, e10, p3), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), j(e10, a2), j(e10, c2), j(c2, u2), j(c2, f2), $2[d2].m(c2, null), j(e10, h2), j(e10, g2), j(g2, v2), j(g2, m2), td(y2, g2, null), b2 = true;
    }, p(t11, e11) {
      let n11 = {};
      1056 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      2 & e11 && (r11.data = t11[1]), l2.$set(r11);
      let i3 = d2;
      (d2 = w2(t11)) === i3 ? $2[d2].p(t11, e11) : (ti(), tl($2[i3], 1, 1, () => {
        $2[i3] = null;
      }), to(), (p2 = $2[d2]) ? p2.p(t11, e11) : (p2 = $2[d2] = x2[d2](t11)).c(), ts(p2, 1), p2.m(c2, null));
      let s3 = {};
      24 & e11 && (s3.data = { nodeSize: t11[3], childCount: t11[4] }), y2.$set(s3);
    }, i(t11) {
      b2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), ts(p2), ts(y2.$$.fragment, t11), b2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), tl(p2), tl(y2.$$.fragment, t11), b2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2), $2[d2].d(), tp(y2);
    } };
  }
  function nM(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [nA], left: [nS] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      1087 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function nR(t10, e10) {
    if ("object" === e10.type && t10.type) return "{} ".concat(t10.type);
  }
  function nP(t10, e10, n10) {
    let { view: r10 } = V("editor-view"), i2 = r10.state.doc.toJSON(), o2 = e3(r10.state.selection), s2 = r10.state, l2 = [], a2 = r10.state.doc.nodeSize, c2 = r10.state.doc.childCount, u2 = false;
    return eW.subscribe((t11) => {
      if (!t11) return;
      let { state: e11 } = t11;
      s2 = e11, n10(0, i2 = e11.doc.toJSON()), n10(1, o2 = u2 ? e5(e11.selection) : e3(e11.selection)), n10(2, l2 = (function(t12) {
        if (t12.selection.empty) {
          let e12 = t12.selection.$from, n11 = t12.storedMarks;
          return n11 ? n11.map((t13) => t13.type.name) : e12.marks().map((t13) => t13.type.name);
        }
        {
          let e12 = t12.selection.$head, n11 = t12.selection.$anchor, r11 = /* @__PURE__ */ new Set();
          return e12.marks().forEach((t13) => r11.add(t13.type.name)), n11.marks().forEach((t13) => r11.add(t13.type.name)), Array.from(r11);
        }
      })(e11)), n10(3, a2 = e11.doc.nodeSize), n10(4, c2 = e11.doc.childCount);
    }), [i2, o2, l2, a2, c2, u2, function() {
      console.log(i2), window._doc = i2;
    }, function() {
      n10(5, u2 = !u2), u2 ? n10(1, o2 = e5(s2.selection)) : n10(1, o2 = e3(s2.selection));
    }];
  }
  class nI extends tg {
    constructor(t10) {
      super(), th(this, t10, nP, nM, h, {}, nE);
    }
  }
  function nz(t10, e10, n10) {
    if ("array" === e10) return [];
  }
  function nL(t10, e10) {
    if ("array" === e10 && 0 === t10[1] && 0 === t10[2] || "array" === e10 && "string" == typeof t10[0] && 0 === t10[1] && 2 === t10[2] || "array" === e10 && 1 === t10.length && "object" == typeof t10[0]) return [];
    if ("object" !== e10 || "a" !== t10._t) return;
    let n10 = [];
    for (let e11 in t10) "_t" !== e11 && ("_" === e11.charAt(0) ? n10.push([e11.substr(1), t10[e11]]) : n10.push([e11, t10[e11]]));
    return n10;
  }
  function nB(t10) {
    C(t10, "svelte-vbjxb8", '@charset "UTF-8";ul.svelte-vbjxb8.svelte-vbjxb8{color:#fff;list-style:none;margin:0;padding:0;height:100%;width:100%}li.svelte-vbjxb8.svelte-vbjxb8{transition:background 0.7s ease}li.svelte-vbjxb8.svelte-vbjxb8:hover{background:rgba(255, 162, 177, 0.4);color:#fff}li.selected.svelte-vbjxb8.svelte-vbjxb8{background:rgba(255, 162, 177, 0.4)}li.svelte-vbjxb8+li.svelte-vbjxb8{border-top:1px solid rgb(96, 76, 104)}button.svelte-vbjxb8.svelte-vbjxb8{background:transparent;border:0;color:#d3d3d9;cursor:pointer;display:flex;font-family:monospace;font-size:var(--font-medium);justify-content:space-between;padding:6px 18px;text-transform:uppercase;width:100%}button.p-left.svelte-vbjxb8.svelte-vbjxb8{margin-left:1em}.caret-icon.svelte-vbjxb8.svelte-vbjxb8::before{content:"\u25B6"}.caret-icon.expanded.svelte-vbjxb8.svelte-vbjxb8::before{content:"\u25BC"}');
  }
  function nF(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[6] = e10[n10], r10[8] = n10, r10;
  }
  function nU(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[9] = e10[n10], r10;
  }
  function nH(t10) {
    let e10, n10, r10, i2 = t10[6].entries.length + "";
    return { c() {
      e10 = D("["), n10 = D(i2), r10 = D("]");
    }, m(t11, i3) {
      O(t11, e10, i3), O(t11, n10, i3), O(t11, r10, i3);
    }, p(t11, e11) {
      1 & e11 && i2 !== (i2 = t11[6].entries.length + "") && I(n10, i2);
    }, d(t11) {
      t11 && (E(e10), E(n10), E(r10));
    } };
  }
  function nV(t10) {
    let e10, n10, r10 = t10[6].topEntry.trs.length - 1 + "";
    return { c() {
      e10 = D("+"), n10 = D(r10);
    }, m(t11, r11) {
      O(t11, e10, r11), O(t11, n10, r11);
    }, p(t11, e11) {
      1 & e11 && r10 !== (r10 = t11[6].topEntry.trs.length - 1 + "") && I(n10, r10);
    }, d(t11) {
      t11 && (E(e10), E(n10));
    } };
  }
  function nK(t10) {
    let e10;
    return { c() {
      R(e10 = S("span"), "class", "caret-icon svelte-vbjxb8"), L(e10, "expanded", t10[6].expanded);
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p(t11, n10) {
      1 & n10 && L(e10, "expanded", t11[6].expanded);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function nG(t10) {
    let e10, n10 = [], r10 = /* @__PURE__ */ new Map(), i2 = ta(t10[6].entries), o2 = (t11) => {
      var e11;
      return null == (e11 = t11[9]) ? void 0 : e11.id;
    };
    for (let e11 = 0; e11 < i2.length; e11 += 1) {
      let s2 = nU(t10, i2, e11), l2 = o2(s2);
      r10.set(l2, n10[e11] = nJ(l2, s2));
    }
    return { c() {
      for (let t11 = 0; t11 < n10.length; t11 += 1) n10[t11].c();
      e10 = A();
    }, m(t11, r11) {
      for (let e11 = 0; e11 < n10.length; e11 += 1) n10[e11] && n10[e11].m(t11, r11);
      O(t11, e10, r11);
    }, p(t11, s2) {
      7 & s2 && (i2 = ta(t11[6].entries), n10 = tu(n10, s2, o2, 1, t11, i2, r10, e10.parentNode, tc, nJ, e10, nU));
    }, d(t11) {
      t11 && E(e10);
      for (let e11 = 0; e11 < n10.length; e11 += 1) n10[e11].d(t11);
    } };
  }
  function nJ(t10, e10) {
    var n10;
    let r10, i2, o2, s2, l2, a2, c2 = (null == (n10 = e10[9]) ? void 0 : n10.timeStr) + "";
    function u2() {
      return e10[5](e10[9], e10[8]);
    }
    return { key: t10, first: null, c() {
      var t11;
      r10 = S("li"), i2 = S("button"), o2 = D(c2), s2 = N(), R(i2, "class", "p-left svelte-vbjxb8"), R(r10, "class", "svelte-vbjxb8"), L(r10, "selected", e10[1] === (null == (t11 = e10[9]) ? void 0 : t11.id)), this.first = r10;
    }, m(t11, e11) {
      O(t11, r10, e11), j(r10, i2), j(i2, o2), j(r10, s2), l2 || (a2 = M(i2, "click", u2), l2 = true);
    }, p(t11, n11) {
      var i3, s3;
      e10 = t11, 1 & n11 && c2 !== (c2 = (null == (i3 = e10[9]) ? void 0 : i3.timeStr) + "") && I(o2, c2), 3 & n11 && L(r10, "selected", e10[1] === (null == (s3 = e10[9]) ? void 0 : s3.id));
    }, d(t11) {
      t11 && E(r10), l2 = false, a2();
    } };
  }
  function nY(t10, e10) {
    var n10;
    let r10, i2, o2, s2, l2, a2, c2, u2, f2, p2, h2, g2 = (null == (n10 = e10[6]) || null == (n10 = n10.topEntry) ? void 0 : n10.timeStr) + "", v2 = e10[6].isGroup && nH(e10), m2 = e10[6].topEntry && e10[6].topEntry.trs.length > 1 && nV(e10), y2 = e10[6].isGroup && e10[6].entries.length > 1 && nK(e10);
    function b2() {
      return e10[3](e10[6], e10[8]);
    }
    function x2() {
      return e10[4](e10[6]);
    }
    let $2 = e10[6].isGroup && e10[6].expanded && nG(e10);
    return { key: t10, first: null, c() {
      var t11;
      r10 = S("li"), i2 = S("button"), o2 = S("span"), s2 = D(g2), l2 = N(), v2 && v2.c(), a2 = N(), m2 && m2.c(), c2 = N(), y2 && y2.c(), u2 = N(), $2 && $2.c(), f2 = A(), R(i2, "class", "svelte-vbjxb8"), L(i2, "is-group", e10[6].isGroup), R(r10, "class", "svelte-vbjxb8"), L(r10, "selected", !e10[6].expanded && e10[1] === (null == (t11 = e10[6]) || null == (t11 = t11.topEntry) ? void 0 : t11.id)), this.first = r10;
    }, m(t11, e11) {
      O(t11, r10, e11), j(r10, i2), j(i2, o2), j(o2, s2), j(o2, l2), v2 && v2.m(o2, null), j(o2, a2), m2 && m2.m(o2, null), j(i2, c2), y2 && y2.m(i2, null), O(t11, u2, e11), $2 && $2.m(t11, e11), O(t11, f2, e11), p2 || (h2 = [M(i2, "click", b2), M(i2, "dblclick", x2)], p2 = true);
    }, p(t11, n11) {
      var l3, c3;
      e10 = t11, 1 & n11 && g2 !== (g2 = (null == (l3 = e10[6]) || null == (l3 = l3.topEntry) ? void 0 : l3.timeStr) + "") && I(s2, g2), e10[6].isGroup ? v2 ? v2.p(e10, n11) : ((v2 = nH(e10)).c(), v2.m(o2, a2)) : v2 && (v2.d(1), v2 = null), e10[6].topEntry && e10[6].topEntry.trs.length > 1 ? m2 ? m2.p(e10, n11) : ((m2 = nV(e10)).c(), m2.m(o2, null)) : m2 && (m2.d(1), m2 = null), e10[6].isGroup && e10[6].entries.length > 1 ? y2 ? y2.p(e10, n11) : ((y2 = nK(e10)).c(), y2.m(i2, null)) : y2 && (y2.d(1), y2 = null), 1 & n11 && L(i2, "is-group", e10[6].isGroup), 3 & n11 && L(r10, "selected", !e10[6].expanded && e10[1] === (null == (c3 = e10[6]) || null == (c3 = c3.topEntry) ? void 0 : c3.id)), e10[6].isGroup && e10[6].expanded ? $2 ? $2.p(e10, n11) : (($2 = nG(e10)).c(), $2.m(f2.parentNode, f2)) : $2 && ($2.d(1), $2 = null);
    }, d(t11) {
      t11 && (E(r10), E(u2), E(f2)), v2 && v2.d(), m2 && m2.d(), y2 && y2.d(), $2 && $2.d(t11), p2 = false, d(h2);
    } };
  }
  function nW(t10) {
    let e10, n10 = [], r10 = /* @__PURE__ */ new Map(), i2 = ta(t10[0]), o2 = (t11) => t11[6].id;
    for (let e11 = 0; e11 < i2.length; e11 += 1) {
      let s2 = nF(t10, i2, e11), l2 = o2(s2);
      r10.set(l2, n10[e11] = nY(l2, s2));
    }
    return { c() {
      e10 = S("ul");
      for (let t11 = 0; t11 < n10.length; t11 += 1) n10[t11].c();
      R(e10, "class", "svelte-vbjxb8");
    }, m(t11, r11) {
      O(t11, e10, r11);
      for (let t12 = 0; t12 < n10.length; t12 += 1) n10[t12] && n10[t12].m(e10, null);
    }, p(t11, s2) {
      let [l2] = s2;
      7 & l2 && (i2 = ta(t11[0]), n10 = tu(n10, l2, o2, 1, t11, i2, r10, e10, tc, nY, null, nF));
    }, i: a, o: a, d(t11) {
      t11 && E(e10);
      for (let t12 = 0; t12 < n10.length; t12 += 1) n10[t12].d();
    } };
  }
  function nQ(t10, e10, n10) {
    let { listItems: r10 = [], selectedId: i2 } = e10, o2 = U();
    return t10.$$set = (t11) => {
      "listItems" in t11 && n10(0, r10 = t11.listItems), "selectedId" in t11 && n10(1, i2 = t11.selectedId);
    }, [r10, i2, o2, (t11, e11) => {
      var n11;
      return o2("click-item", { id: null == t11 || null == (n11 = t11.topEntry) ? void 0 : n11.id, groupIdx: e11, wasTopNode: true });
    }, (t11) => {
      var e11;
      return o2("dblclick-item", { id: null == t11 || null == (e11 = t11.topEntry) ? void 0 : e11.id });
    }, (t11, e11) => o2("click-item", { id: null == t11 ? void 0 : t11.id, groupIdx: e11, wasTopNode: false })];
  }
  class nZ extends tg {
    constructor(t10) {
      super(), th(this, t10, nQ, nW, h, { listItems: 0, selectedId: 1 }, nB);
    }
  }
  function nX(t10) {
    C(t10, "svelte-1a1oqej", ".added.svelte-1a1oqej.svelte-1a1oqej{display:inline-block;background:#87cc86;border-radius:1px;color:green;padding:1px 2px;text-indent:0;min-height:1ex}.deleted.svelte-1a1oqej.svelte-1a1oqej{display:inline-block;background:#d66363;border-radius:1px;color:#222;padding:1px 2px;text-decoration:line-through;text-indent:0;min-height:1ex}.updated.svelte-1a1oqej.svelte-1a1oqej{word-break:break-all}.updated.svelte-1a1oqej .added.svelte-1a1oqej{background:#eaea37}.arrow.svelte-1a1oqej.svelte-1a1oqej{color:#87cc86}");
  }
  function n1(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[3] = e10[n10], r10;
  }
  function n0(t10) {
    let e10, n10 = t10[0](t10[1]) + "";
    return { c() {
      e10 = D(n10);
    }, m(t11, n11) {
      O(t11, e10, n11);
    }, p(t11, r10) {
      3 & r10 && n10 !== (n10 = t11[0](t11[1]) + "") && I(e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n2(t10) {
    let e10;
    function n10(t11, e11) {
      return 1 === t11[1].length ? n9 : 2 === t11[1].length ? n6 : 3 === t11[1].length && 0 === t11[1][1] && 0 === t11[1][2] ? n5 : 3 === t11[1].length && 2 === t11[1][2] ? n3 : void 0;
    }
    let r10 = n10(t10), i2 = r10 && r10(t10);
    return { c() {
      i2 && i2.c(), e10 = A();
    }, m(t11, n11) {
      i2 && i2.m(t11, n11), O(t11, e10, n11);
    }, p(t11, o2) {
      r10 === (r10 = n10(t11)) && i2 ? i2.p(t11, o2) : (i2 && i2.d(1), (i2 = r10 && r10(t11)) && (i2.c(), i2.m(e10.parentNode, e10)));
    }, d(t11) {
      t11 && E(e10), i2 && i2.d(t11);
    } };
  }
  function n3(t10) {
    let e10, n10 = ta(rn(t10[1][0])), r10 = [];
    for (let e11 = 0; e11 < n10.length; e11 += 1) r10[e11] = rt(n1(t10, n10, e11));
    return { c() {
      e10 = S("span");
      for (let t11 = 0; t11 < r10.length; t11 += 1) r10[t11].c();
      R(e10, "class", "updated svelte-1a1oqej");
    }, m(t11, n11) {
      O(t11, e10, n11);
      for (let t12 = 0; t12 < r10.length; t12 += 1) r10[t12] && r10[t12].m(e10, null);
    }, p(t11, i2) {
      if (2 & i2) {
        let o2;
        for (n10 = ta(rn(t11[1][0])), o2 = 0; o2 < n10.length; o2 += 1) {
          let s2 = n1(t11, n10, o2);
          r10[o2] ? r10[o2].p(s2, i2) : (r10[o2] = rt(s2), r10[o2].c(), r10[o2].m(e10, null));
        }
        for (; o2 < r10.length; o2 += 1) r10[o2].d(1);
        r10.length = n10.length;
      }
    }, d(t11) {
      t11 && E(e10), T(r10, t11);
    } };
  }
  function n5(t10) {
    let e10, n10, r10 = rr(t10[1][0]) + "";
    return { c() {
      e10 = S("span"), n10 = D(r10), R(e10, "class", "deleted svelte-1a1oqej");
    }, m(t11, r11) {
      O(t11, e10, r11), j(e10, n10);
    }, p(t11, e11) {
      2 & e11 && r10 !== (r10 = rr(t11[1][0]) + "") && I(n10, r10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n6(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2 = rr(t10[1][0]) + "", u2 = rr(t10[1][1]) + "";
    return { c() {
      e10 = S("span"), n10 = S("span"), r10 = D(c2), i2 = N(), (o2 = S("span")).textContent = "=>", s2 = N(), l2 = S("span"), a2 = D(u2), R(n10, "class", "deleted svelte-1a1oqej"), R(o2, "class", "arrow svelte-1a1oqej"), R(l2, "class", "added svelte-1a1oqej"), R(e10, "class", "updated svelte-1a1oqej");
    }, m(t11, c3) {
      O(t11, e10, c3), j(e10, n10), j(n10, r10), j(e10, i2), j(e10, o2), j(e10, s2), j(e10, l2), j(l2, a2);
    }, p(t11, e11) {
      2 & e11 && c2 !== (c2 = rr(t11[1][0]) + "") && I(r10, c2), 2 & e11 && u2 !== (u2 = rr(t11[1][1]) + "") && I(a2, u2);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n9(t10) {
    let e10, n10, r10 = rr(t10[1][0]) + "";
    return { c() {
      e10 = S("span"), n10 = D(r10), R(e10, "class", "added svelte-1a1oqej");
    }, m(t11, r11) {
      O(t11, e10, r11), j(e10, n10);
    }, p(t11, e11) {
      2 & e11 && r10 !== (r10 = rr(t11[1][0]) + "") && I(n10, r10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n4(t10) {
    let e10, n10, r10 = t10[3].raw + "";
    return { c() {
      e10 = S("span"), n10 = D(r10);
    }, m(t11, r11) {
      O(t11, e10, r11), j(e10, n10);
    }, p(t11, e11) {
      2 & e11 && r10 !== (r10 = t11[3].raw + "") && I(n10, r10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n7(t10) {
    let e10, n10, r10 = t10[3].add + "";
    return { c() {
      e10 = S("span"), n10 = D(r10), R(e10, "class", "added svelte-1a1oqej");
    }, m(t11, r11) {
      O(t11, e10, r11), j(e10, n10);
    }, p(t11, e11) {
      2 & e11 && r10 !== (r10 = t11[3].add + "") && I(n10, r10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function n8(t10) {
    let e10, n10, r10 = t10[3].delete + "";
    return { c() {
      e10 = S("span"), n10 = D(r10), R(e10, "class", "deleted svelte-1a1oqej");
    }, m(t11, r11) {
      O(t11, e10, r11), j(e10, n10);
    }, p(t11, e11) {
      2 & e11 && r10 !== (r10 = t11[3].delete + "") && I(n10, r10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rt(t10) {
    let e10;
    function n10(t11, e11) {
      return t11[3].delete ? n8 : t11[3].add ? n7 : n4;
    }
    let r10 = n10(t10), i2 = r10(t10);
    return { c() {
      i2.c(), e10 = A();
    }, m(t11, n11) {
      i2.m(t11, n11), O(t11, e10, n11);
    }, p(t11, o2) {
      r10 === (r10 = n10(t11)) && i2 ? i2.p(t11, o2) : (i2.d(1), (i2 = r10(t11)).c(), i2.m(e10.parentNode, e10));
    }, d(t11) {
      t11 && E(e10), i2.d(t11);
    } };
  }
  function re(t10) {
    let e10, n10;
    function r10(t11, n11) {
      return (2 & n11 && (e10 = null), null == e10 && (e10 = !!Array.isArray(t11[1])), e10) ? n2 : n0;
    }
    let i2 = r10(t10, -1), o2 = i2(t10);
    return { c() {
      o2.c(), n10 = A();
    }, m(t11, e11) {
      o2.m(t11, e11), O(t11, n10, e11);
    }, p(t11, e11) {
      let [s2] = e11;
      i2 === (i2 = r10(t11, s2)) && o2 ? o2.p(t11, s2) : (o2.d(1), (o2 = i2(t11)).c(), o2.m(n10.parentNode, n10));
    }, i: a, o: a, d(t11) {
      t11 && E(n10), o2.d(t11);
    } };
  }
  function rn(t10) {
    return t10.split(/\n/gm).slice(1).map((t11) => ({ [t11.startsWith("-") ? "delete" : t11.startsWith("+") ? "add" : "raw"]: t11.slice(1).replace(/\s/gm, "\xA0") }));
  }
  function rr(t10) {
    if ("string" == typeof t10) return t10;
    if (null === t10) return "null";
    let e10 = JSON.stringify(t10);
    return void 0 === e10 ? "undefined" : e10.length > 22 ? "".concat(e10.slice(0, 15), "\u2026").concat(e10.slice(-5)) : e10;
  }
  function ri(t10, e10, n10) {
    let r10, { node: i2, defaultFormatter: o2 } = e10;
    return t10.$$set = (t11) => {
      "node" in t11 && n10(2, i2 = t11.node), "defaultFormatter" in t11 && n10(0, o2 = t11.defaultFormatter);
    }, t10.$$.update = () => {
      4 & t10.$$.dirty && n10(1, r10 = i2.value);
    }, [o2, r10, i2];
  }
  class ro extends tg {
    constructor(t10) {
      super(), th(this, t10, ri, re, h, { node: 2, defaultFormatter: 0 }, nX);
    }
  }
  function rs(t10) {
    C(t10, "svelte-r7zw98", ".left-panel.svelte-r7zw98.svelte-r7zw98{flex-grow:0;padding:0;min-width:190px;width:190px}.title-container.svelte-r7zw98.svelte-r7zw98{align-items:center;display:flex}.transaction-buttons.svelte-r7zw98.svelte-r7zw98{margin-left:2rem}.entry-row.svelte-r7zw98+.entry-row.svelte-r7zw98{margin-top:1em}.selection-html.svelte-r7zw98.svelte-r7zw98{font-weight:100;margin:0.5em 0 0 0;padding:0}.equal-diff.svelte-r7zw98.svelte-r7zw98{align-items:center;color:rgb(255, 162, 177);display:flex;font-size:14px;height:100%;justify-content:center;width:100%}");
  }
  function rl(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[13] = e10[n10], r10;
  }
  function ra(t10) {
    var e10;
    let n10, r10, i2;
    return (r10 = new nZ({ props: { listItems: t10[4], selectedId: (null == (e10 = t10[0]) ? void 0 : e10.id) || "" } })).$on("click-item", t10[7]), r10.$on("dblclick-item", t10[8]), { c() {
      n10 = S("div"), tf(r10.$$.fragment), R(n10, "slot", "left"), R(n10, "class", "left-panel svelte-r7zw98");
    }, m(t11, e11) {
      O(t11, n10, e11), td(r10, n10, null), i2 = true;
    }, p(t11, e11) {
      var n11;
      let i3 = {};
      16 & e11 && (i3.listItems = t11[4]), 1 & e11 && (i3.selectedId = (null == (n11 = t11[0]) ? void 0 : n11.id) || ""), r10.$set(i3);
    }, i(t11) {
      i2 || (ts(r10.$$.fragment, t11), i2 = true);
    }, o(t11) {
      tl(r10.$$.fragment, t11), i2 = false;
    }, d(t11) {
      t11 && E(n10), tp(r10);
    } };
  }
  function rc(t10) {
    let e10;
    return { c() {
      (e10 = S("div")).textContent = "Docs are equal.", R(e10, "class", "equal-diff svelte-r7zw98");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p: a, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function ru(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, d2, p2, h2 = t10[0].contentDiff && rf(t10), g2 = t10[0].selectionDiff && rp(t10), v2 = t10[0].selectionHtml.length > 0 && rg(t10), m2 = t10[1] && rm(t10);
    (f2 = new nO({ props: { $$slots: { default: [rx] }, $$scope: { ctx: t10 } } })).$on("click", t10[5]);
    let y2 = t10[1] && r$(t10);
    return { c() {
      e10 = S("div"), h2 && h2.c(), n10 = N(), g2 && g2.c(), r10 = N(), v2 && v2.c(), i2 = N(), o2 = S("div"), s2 = S("div"), (l2 = S("h2")).textContent = "Transactions", a2 = N(), c2 = S("div"), m2 && m2.c(), u2 = N(), tf(f2.$$.fragment), d2 = N(), y2 && y2.c(), R(c2, "class", "transaction-buttons svelte-r7zw98"), R(s2, "class", "title-container svelte-r7zw98"), R(o2, "class", "entry-row svelte-r7zw98");
    }, m(t11, b2) {
      O(t11, e10, b2), h2 && h2.m(e10, null), j(e10, n10), g2 && g2.m(e10, null), j(e10, r10), v2 && v2.m(e10, null), j(e10, i2), j(e10, o2), j(o2, s2), j(s2, l2), j(s2, a2), j(s2, c2), m2 && m2.m(c2, null), j(c2, u2), td(f2, c2, null), j(o2, d2), y2 && y2.m(o2, null), p2 = true;
    }, p(t11, s3) {
      t11[0].contentDiff ? h2 ? (h2.p(t11, s3), 1 & s3 && ts(h2, 1)) : ((h2 = rf(t11)).c(), ts(h2, 1), h2.m(e10, n10)) : h2 && (ti(), tl(h2, 1, 1, () => {
        h2 = null;
      }), to()), t11[0].selectionDiff ? g2 ? (g2.p(t11, s3), 1 & s3 && ts(g2, 1)) : ((g2 = rp(t11)).c(), ts(g2, 1), g2.m(e10, r10)) : g2 && (ti(), tl(g2, 1, 1, () => {
        g2 = null;
      }), to()), t11[0].selectionHtml.length > 0 ? v2 ? (v2.p(t11, s3), 1 & s3 && ts(v2, 1)) : ((v2 = rg(t11)).c(), ts(v2, 1), v2.m(e10, i2)) : v2 && (ti(), tl(v2, 1, 1, () => {
        v2 = null;
      }), to()), t11[1] ? m2 ? (m2.p(t11, s3), 2 & s3 && ts(m2, 1)) : ((m2 = rm(t11)).c(), ts(m2, 1), m2.m(c2, u2)) : m2 && (ti(), tl(m2, 1, 1, () => {
        m2 = null;
      }), to());
      let l3 = {};
      65538 & s3 && (l3.$$scope = { dirty: s3, ctx: t11 }), f2.$set(l3), t11[1] ? y2 ? (y2.p(t11, s3), 2 & s3 && ts(y2, 1)) : ((y2 = r$(t11)).c(), ts(y2, 1), y2.m(o2, null)) : y2 && (ti(), tl(y2, 1, 1, () => {
        y2 = null;
      }), to());
    }, i(t11) {
      p2 || (ts(h2), ts(g2), ts(v2), ts(m2), ts(f2.$$.fragment, t11), ts(y2), p2 = true);
    }, o(t11) {
      tl(h2), tl(g2), tl(v2), tl(m2), tl(f2.$$.fragment, t11), tl(y2), p2 = false;
    }, d(t11) {
      t11 && E(e10), h2 && h2.d(), g2 && g2.d(), v2 && v2.d(), m2 && m2.d(), tp(f2), y2 && y2.d();
    } };
  }
  function rf(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [rd] }, $$scope: { ctx: t10 } } }), l2 = new ng({ props: { class: "tree-view", data: t10[0].contentDiff, showLogButton: true, showCopyButton: true, valueComponent: ro, recursionOpts: { maxDepth: 12, mapChildren: nL, shouldExpandNode: rj } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Doc diff", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "title-container svelte-r7zw98"), R(e10, "class", "entry-row svelte-r7zw98");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      65536 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      1 & e11 && (r11.data = t11[0].contentDiff), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function rd(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rp(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [rh] }, $$scope: { ctx: t10 } } }), l2 = new ng({ props: { class: "tree-view", data: t10[0].selectionDiff, valueComponent: ro, recursionOpts: { mapChildren: nz, shouldExpandNode: rC } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Selection diff", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "title-container svelte-r7zw98"), R(e10, "class", "entry-row svelte-r7zw98");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      65536 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      1 & e11 && (r11.data = t11[0].selectionDiff), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function rh(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rg(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2 = t10[0].selectionHtml + "";
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [rv] }, $$scope: { ctx: t10 } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Selection content", i2 = N(), tf(o2.$$.fragment), s2 = N(), l2 = S("pre"), a2 = S("code"), R(n10, "class", "title-container svelte-r7zw98"), R(l2, "class", "selection-html svelte-r7zw98"), R(e10, "class", "entry-row svelte-r7zw98");
    }, m(t11, f2) {
      O(t11, e10, f2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), j(e10, l2), j(l2, a2), a2.innerHTML = u2, c2 = true;
    }, p(t11, e11) {
      let n11 = {};
      65536 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11), (!c2 || 1 & e11) && u2 !== (u2 = t11[0].selectionHtml + "") && (a2.innerHTML = u2);
    }, i(t11) {
      c2 || (ts(o2.$$.fragment, t11), c2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), c2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2);
    } };
  }
  function rv(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rm(t10) {
    let e10, n10, r10, i2;
    return (e10 = new nO({ props: { $$slots: { default: [ry] }, $$scope: { ctx: t10 } } })).$on("click", t10[9]), (r10 = new nO({ props: { $$slots: { default: [rb] }, $$scope: { ctx: t10 } } })).$on("click", t10[6]), { c() {
      tf(e10.$$.fragment), n10 = N(), tf(r10.$$.fragment);
    }, m(t11, o2) {
      td(e10, t11, o2), O(t11, n10, o2), td(r10, t11, o2), i2 = true;
    }, p(t11, n11) {
      let i3 = {};
      65540 & n11 && (i3.$$scope = { dirty: n11, ctx: t11 }), e10.$set(i3);
      let o2 = {};
      65536 & n11 && (o2.$$scope = { dirty: n11, ctx: t11 }), r10.$set(o2);
    }, i(t11) {
      i2 || (ts(e10.$$.fragment, t11), ts(r10.$$.fragment, t11), i2 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), tl(r10.$$.fragment, t11), i2 = false;
    }, d(t11) {
      t11 && E(n10), tp(e10, t11), tp(r10, t11);
    } };
  }
  function ry(t10) {
    let e10, n10 = t10[2] ? "collapse" : "expand";
    return { c() {
      e10 = D(n10);
    }, m(t11, n11) {
      O(t11, e10, n11);
    }, p(t11, r10) {
      4 & r10 && n10 !== (n10 = t11[2] ? "collapse" : "expand") && I(e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rb(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rx(t10) {
    let e10, n10 = t10[1] ? "hide" : "show";
    return { c() {
      e10 = D(n10);
    }, m(t11, n11) {
      O(t11, e10, n11);
    }, p(t11, r10) {
      2 & r10 && n10 !== (n10 = t11[1] ? "hide" : "show") && I(e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function r$(t10) {
    let e10, n10, r10 = ta(t10[0].trs), i2 = [];
    for (let e11 = 0; e11 < r10.length; e11 += 1) i2[e11] = rw(rl(t10, r10, e11));
    let o2 = (t11) => tl(i2[t11], 1, 1, () => {
      i2[t11] = null;
    });
    return { c() {
      for (let t11 = 0; t11 < i2.length; t11 += 1) i2[t11].c();
      e10 = A();
    }, m(t11, r11) {
      for (let e11 = 0; e11 < i2.length; e11 += 1) i2[e11] && i2[e11].m(t11, r11);
      O(t11, e10, r11), n10 = true;
    }, p(t11, n11) {
      if (9 & n11) {
        let s2;
        for (r10 = ta(t11[0].trs), s2 = 0; s2 < r10.length; s2 += 1) {
          let o3 = rl(t11, r10, s2);
          i2[s2] ? (i2[s2].p(o3, n11), ts(i2[s2], 1)) : (i2[s2] = rw(o3), i2[s2].c(), ts(i2[s2], 1), i2[s2].m(e10.parentNode, e10));
        }
        for (ti(), s2 = r10.length; s2 < i2.length; s2 += 1) o2(s2);
        to();
      }
    }, i(t11) {
      if (!n10) {
        for (let t12 = 0; t12 < r10.length; t12 += 1) ts(i2[t12]);
        n10 = true;
      }
    }, o(t11) {
      i2 = i2.filter(Boolean);
      for (let t12 = 0; t12 < i2.length; t12 += 1) tl(i2[t12]);
      n10 = false;
    }, d(t11) {
      t11 && E(e10), T(i2, t11);
    } };
  }
  function rw(t10) {
    let e10, n10;
    return e10 = new ng({ props: { class: "tree-view", data: t10[13], showLogButton: true, showCopyButton: true, recursionOpts: t10[3] } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      1 & n11 && (r10.data = t11[13]), 8 & n11 && (r10.recursionOpts = t11[3]), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function r_(t10) {
    let e10, n10, r10, i2, o2 = [ru, rc], s2 = [];
    return r10 = s2[n10 = +!t10[0]] = o2[n10](t10), { c() {
      e10 = S("div"), r10.c(), R(e10, "slot", "right"), R(e10, "class", "right-panel");
    }, m(t11, r11) {
      O(t11, e10, r11), s2[n10].m(e10, null), i2 = true;
    }, p(t11, i3) {
      let l2 = n10;
      (n10 = +!t11[0]) === l2 ? s2[n10].p(t11, i3) : (ti(), tl(s2[l2], 1, 1, () => {
        s2[l2] = null;
      }), to(), (r10 = s2[n10]) ? r10.p(t11, i3) : (r10 = s2[n10] = o2[n10](t11)).c(), ts(r10, 1), r10.m(e10, null));
    }, i(t11) {
      i2 || (ts(r10), i2 = true);
    }, o(t11) {
      tl(r10), i2 = false;
    }, d(t11) {
      t11 && E(e10), s2[n10].d();
    } };
  }
  function rk(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [r_], left: [ra] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      65567 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  let rj = () => true, rC = () => true;
  function rO(t10, e10, n10) {
    let r10, i2, o2;
    m(t10, eJ, (t11) => n10(10, i2 = t11)), m(t10, eY, (t11) => n10(11, o2 = t11));
    let s2, l2 = false, { replaceEditorContent: a2 } = V("editor-view"), c2 = false, u2 = { maxDepth: 24, stopCircularRecursion: true, omitKeys: ["schema"], shouldExpandNode: () => c2 };
    return eW.subscribe((t11) => {
      t11 && n10(0, s2 = t11);
    }), t10.$$.update = () => {
      3072 & t10.$$.dirty && n10(4, r10 = o2.map((t11) => ({ id: t11.id, isGroup: t11.isGroup, topEntry: i2.get(t11.topEntryId), entries: t11.entryIds.map((t12) => i2.get(t12)), expanded: t11.expanded })));
    }, [s2, l2, c2, u2, r10, function() {
      n10(1, l2 = !l2);
    }, function() {
      console.info("%c [prosemirror-dev-toolkit]: Property added to window._trs", "color: #b8e248"), console.log(null == s2 ? void 0 : s2.trs), window._trs = null == s2 ? void 0 : s2.trs;
    }, function(t11) {
      let { id: e11 = "", groupIdx: o3, wasTopNode: l3 } = t11.detail;
      if (n10(0, s2 = i2.get(e11)), !s2) return;
      let a3 = r10[o3];
      a3.isGroup && a3.entries.length > 1 && l3 && eY.update((t12) => t12.map((t13, e12) => e12 !== o3 ? t13 : Object.assign(Object.assign({}, t13), { expanded: !t13.expanded })));
    }, function(t11) {
      n10(0, s2 = i2.get(t11.detail.id || "")), s2 && a2(s2.state);
    }, function() {
      n10(2, c2 = !c2), n10(3, u2 = Object.assign(Object.assign({}, u2), { shouldExpandNode: () => c2 }));
    }, i2, o2];
  }
  class rE extends tg {
    constructor(t10) {
      super(), th(this, t10, rO, rk, h, {}, rs);
    }
  }
  function rT(t10) {
    C(t10, "svelte-1fq2hhi", "ul.svelte-1fq2hhi.svelte-1fq2hhi{color:#fff;list-style:none;margin:0;padding:0;height:100%;width:100%}li.svelte-1fq2hhi+li.svelte-1fq2hhi{border-top:1px solid rgb(96, 76, 104)}button.svelte-1fq2hhi.svelte-1fq2hhi{background:transparent;border:0;color:#d3d3d9;cursor:pointer;display:flex;font-family:monospace;font-size:var(--font-medium);font-weight:100;padding:6px 18px;text-transform:uppercase;width:100%}button.svelte-1fq2hhi.svelte-1fq2hhi:hover{background:rgba(255, 162, 177, 0.4);color:#fff}button:hover.empty.svelte-1fq2hhi.svelte-1fq2hhi{background:rgb(80, 68, 93)}button.selected.svelte-1fq2hhi.svelte-1fq2hhi{background:rgba(255, 162, 177, 0.4)}button.selected.empty.svelte-1fq2hhi.svelte-1fq2hhi{background:rgb(80, 68, 93)}button.empty.svelte-1fq2hhi.svelte-1fq2hhi{color:#727288}");
  }
  function rS(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[4] = e10[n10], r10;
  }
  function rq(t10) {
    let e10, n10, r10, i2, o2, s2, l2 = t10[4].value + "";
    function a2() {
      return t10[3](t10[4]);
    }
    return { c() {
      e10 = S("li"), n10 = S("button"), r10 = D(l2), i2 = N(), R(n10, "class", "svelte-1fq2hhi"), L(n10, "selected", t10[1] === t10[4].key), L(n10, "empty", t10[4].empty), R(e10, "class", "svelte-1fq2hhi");
    }, m(t11, l3) {
      O(t11, e10, l3), j(e10, n10), j(n10, r10), j(e10, i2), o2 || (s2 = M(n10, "click", a2), o2 = true);
    }, p(e11, i3) {
      t10 = e11, 1 & i3 && l2 !== (l2 = t10[4].value + "") && I(r10, l2), 3 & i3 && L(n10, "selected", t10[1] === t10[4].key), 1 & i3 && L(n10, "empty", t10[4].empty);
    }, d(t11) {
      t11 && E(e10), o2 = false, s2();
    } };
  }
  function rD(t10) {
    let e10, n10 = ta(t10[0]), r10 = [];
    for (let e11 = 0; e11 < n10.length; e11 += 1) r10[e11] = rq(rS(t10, n10, e11));
    return { c() {
      e10 = S("ul");
      for (let t11 = 0; t11 < r10.length; t11 += 1) r10[t11].c();
      R(e10, "class", "svelte-1fq2hhi");
    }, m(t11, n11) {
      O(t11, e10, n11);
      for (let t12 = 0; t12 < r10.length; t12 += 1) r10[t12] && r10[t12].m(e10, null);
    }, p(t11, i2) {
      let [o2] = i2;
      if (7 & o2) {
        let i3;
        for (n10 = ta(t11[0]), i3 = 0; i3 < n10.length; i3 += 1) {
          let s2 = rS(t11, n10, i3);
          r10[i3] ? r10[i3].p(s2, o2) : (r10[i3] = rq(s2), r10[i3].c(), r10[i3].m(e10, null));
        }
        for (; i3 < r10.length; i3 += 1) r10[i3].d(1);
        r10.length = n10.length;
      }
    }, i: a, o: a, d(t11) {
      t11 && E(e10), T(r10, t11);
    } };
  }
  function rN(t10, e10, n10) {
    let { listItems: r10 = [], selectedKey: i2, onSelect: o2 } = e10;
    return t10.$$set = (t11) => {
      "listItems" in t11 && n10(0, r10 = t11.listItems), "selectedKey" in t11 && n10(1, i2 = t11.selectedKey), "onSelect" in t11 && n10(2, o2 = t11.onSelect);
    }, [r10, i2, o2, (t11) => o2(t11)];
  }
  class rA extends tg {
    constructor(t10) {
      super(), th(this, t10, rN, rD, h, { listItems: 0, selectedKey: 1, onSelect: 2 }, rT);
    }
  }
  function rM(t10) {
    C(t10, "svelte-9l897d", ".top-row.svelte-9l897d{align-items:center;display:flex;justify-content:space-between;margin-bottom:0.5em}.left-panel[slot=left].svelte-9l897d{flex-grow:0;overflow:scroll;padding:0;min-width:190px;width:190px}.right-panel[slot=right].svelte-9l897d{border-left:1px solid rgba(255, 162, 177, 0.2)}.empty-state.svelte-9l897d{align-items:center;color:rgb(255, 162, 177);display:flex;font-size:14px;height:100%;justify-content:center;width:100%}");
  }
  function rR(t10) {
    var e10;
    let n10, r10, i2;
    return r10 = new rA({ props: { listItems: t10[4], selectedKey: null == (e10 = t10[0]) ? void 0 : e10.key, onSelect: t10[5] } }), { c() {
      n10 = S("div"), tf(r10.$$.fragment), R(n10, "slot", "left"), R(n10, "class", "left-panel svelte-9l897d");
    }, m(t11, e11) {
      O(t11, n10, e11), td(r10, n10, null), i2 = true;
    }, p(t11, e11) {
      var n11;
      let i3 = {};
      16 & e11 && (i3.listItems = t11[4]), 1 & e11 && (i3.selectedKey = null == (n11 = t11[0]) ? void 0 : n11.key), r10.$set(i3);
    }, i(t11) {
      i2 || (ts(r10.$$.fragment, t11), i2 = true);
    }, o(t11) {
      tl(r10.$$.fragment, t11), i2 = false;
    }, d(t11) {
      t11 && E(n10), tp(r10);
    } };
  }
  function rP(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return (o2 = new nO({ props: { $$slots: { default: [rI] }, $$scope: { ctx: t10 } } })).$on("click", t10[6]), (l2 = new nO({ props: { $$slots: { default: [rz] }, $$scope: { ctx: t10 } } })).$on("click", t10[7]), { c() {
      e10 = S("div"), (n10 = S("h2")).textContent = "Plugin state", r10 = N(), i2 = S("div"), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(e10, "class", "top-row svelte-9l897d");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(e10, r10), j(e10, i2), td(o2, i2, null), j(i2, s2), td(l2, i2, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      2050 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      2048 & e11 && (r11.$$scope = { dirty: e11, ctx: t11 }), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function rI(t10) {
    let e10, n10 = t10[1] ? "collapse" : "expand";
    return { c() {
      e10 = D(n10);
    }, m(t11, n11) {
      O(t11, e10, n11);
    }, p(t11, r10) {
      2 & r10 && n10 !== (n10 = t11[1] ? "collapse" : "expand") && I(e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rz(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rL(t10) {
    let e10;
    return { c() {
      (e10 = S("div")).textContent = "Plugin has no state", R(e10, "class", "empty-state svelte-9l897d");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p: a, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function rB(t10) {
    let e10, n10;
    return e10 = new ng({ props: { data: t10[3], showLogButton: true, showCopyButton: true, recursionOpts: t10[2] } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      8 & n11 && (r10.data = t11[3]), 4 & n11 && (r10.recursionOpts = t11[2]), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function rF(t10) {
    let e10, n10, r10, i2, o2, s2 = t10[3] && rP(t10), l2 = [rB, rL], a2 = [];
    return i2 = a2[r10 = +!t10[3]] = l2[r10](t10), { c() {
      e10 = S("div"), s2 && s2.c(), n10 = N(), i2.c(), R(e10, "slot", "right"), R(e10, "class", "right-panel svelte-9l897d");
    }, m(t11, i3) {
      O(t11, e10, i3), s2 && s2.m(e10, null), j(e10, n10), a2[r10].m(e10, null), o2 = true;
    }, p(t11, o3) {
      t11[3] ? s2 ? (s2.p(t11, o3), 8 & o3 && ts(s2, 1)) : ((s2 = rP(t11)).c(), ts(s2, 1), s2.m(e10, n10)) : s2 && (ti(), tl(s2, 1, 1, () => {
        s2 = null;
      }), to());
      let c2 = r10;
      (r10 = +!t11[3]) === c2 ? a2[r10].p(t11, o3) : (ti(), tl(a2[c2], 1, 1, () => {
        a2[c2] = null;
      }), to(), (i2 = a2[r10]) ? i2.p(t11, o3) : (i2 = a2[r10] = l2[r10](t11)).c(), ts(i2, 1), i2.m(e10, null));
    }, i(t11) {
      o2 || (ts(s2), ts(i2), o2 = true);
    }, o(t11) {
      tl(s2), tl(i2), o2 = false;
    }, d(t11) {
      t11 && E(e10), s2 && s2.d(), a2[r10].d();
    } };
  }
  function rU(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [rF], left: [rR] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      2079 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function rH(t10, e10, n10) {
    let r10, i2, { view: o2 } = V("editor-view"), s2 = false, l2 = { maxDepth: 10, stopCircularRecursion: true, shouldExpandNode: () => s2 }, a2 = o2.state, c2 = a2.plugins, u2 = c2[0];
    return eW.subscribe((t11) => {
      t11 && (n10(8, a2 = t11.state), n10(9, c2 = a2.plugins), n10(0, u2 = c2.find((t12) => t12.key === (null == u2 ? void 0 : u2.key))));
    }), t10.$$.update = () => {
      257 & t10.$$.dirty && n10(3, r10 = (null == u2 ? void 0 : u2.getState) ? u2.getState(a2) : void 0), 768 & t10.$$.dirty && n10(4, i2 = c2.map((t11) => ({ key: t11.key, value: t11.key.toUpperCase(), empty: !(t11.getState && t11.getState(a2)) })));
    }, [u2, s2, l2, r10, i2, function(t11) {
      n10(0, u2 = c2.find((e11) => e11.key === t11.key));
    }, function() {
      n10(1, s2 = !s2), n10(2, l2 = Object.assign(Object.assign({}, l2), { shouldExpandNode: () => s2 }));
    }, function() {
      window._plugin = [u2, r10], console.info("%c [prosemirror-dev-toolkit]: Property added to window._plugin", "color: #b8e248"), console.log(u2), console.log(r10);
    }, a2, c2];
  }
  class rV extends tg {
    constructor(t10) {
      super(), th(this, t10, rH, rU, h, {}, rM);
    }
  }
  function rK(t10) {
    C(t10, "svelte-1u2reu1", ".top-row.svelte-1u2reu1{align-items:center;display:flex;justify-content:space-between}.left-panel[slot=left].svelte-1u2reu1{overflow:scroll;padding:1em}.right-panel[slot=right].svelte-1u2reu1{border-left:1px solid rgba(255, 162, 177, 0.2);overflow:scroll;padding:1em}");
  }
  function rG(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rJ(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [rG] }, $$scope: { ctx: t10 } } }), l2 = new ng({ props: { class: "tree-view", data: t10[0], showLogButton: true, showCopyButton: true, recursionOpts: { stopCircularRecursion: true } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Nodes", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "top-row svelte-1u2reu1"), R(e10, "slot", "left"), R(e10, "class", "left-panel svelte-1u2reu1");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      8 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function rY(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function rW(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [rY] }, $$scope: { ctx: t10 } } }), l2 = new ng({ props: { class: "tree-view", data: t10[1], showLogButton: true, showCopyButton: true, recursionOpts: { stopCircularRecursion: true } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Marks", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "top-row svelte-1u2reu1"), R(e10, "slot", "right"), R(e10, "class", "right-panel svelte-1u2reu1");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      8 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function rQ(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [rW], left: [rJ] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      8 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function rZ(t10) {
    let { view: e10 } = V("editor-view");
    return [e10.state.schema.nodes, e10.state.schema.marks];
  }
  class rX extends tg {
    constructor(t10) {
      super(), th(this, t10, rZ, rQ, h, {}, rK);
    }
  }
  function r1(t10) {
    C(t10, "svelte-1un819s", ".doc-node.svelte-1un819s{border-left:1px solid #363755;border-right:1px solid #363755;display:flex;flex-direction:column;padding:0 12px}.doc-node.root.svelte-1un819s{border:0;padding:0}.doc-node-body.svelte-1un819s{background:#363755;color:#222;display:flex;font-size:13px;margin-top:3px}.number-box.svelte-1un819s{padding:3px 6px;background:rgba(255, 255, 255, 0.3)}.node-name.svelte-1un819s{width:100%}button.svelte-1un819s{align-items:center;background:transparent;border:0;color:#222;cursor:pointer;display:flex;height:100%;white-space:pre;width:100%}button.svelte-1un819s:hover{background:rgba(255, 162, 177, 0.4);color:#fff}button.selected.svelte-1un819s{background:rgba(255, 162, 177, 0.4)}ul.svelte-1un819s{list-style:none;margin:0;padding:0}ul.show-borders.svelte-1un819s{border-left:1px solid rgb(96, 76, 104);border-right:1px solid rgb(96, 76, 104)}.inline-children.svelte-1un819s{border-left:1px solid rgb(96, 76, 104);border-right:1px solid rgb(96, 76, 104);display:flex;flex-wrap:wrap;padding:0 12px}.inline-children.svelte-1un819s>.doc-node{flex-grow:1;padding:0}");
  }
  function r0(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[15] = e10[n10], r10[17] = n10, r10;
  }
  function r2(t10) {
    let e10, n10;
    return e10 = new r6({ props: { node: t10[15], startPos: t10[5][t10[17]], depth: t10[1] + 1 } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      4 & n11 && (r10.node = t11[15]), 32 & n11 && (r10.startPos = t11[5][t11[17]]), 2 & n11 && (r10.depth = t11[1] + 1), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function r3(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, p2, h2, g2, v2, m2, y2, b2, x2 = ta(t10[2].content), $2 = [];
    for (let e11 = 0; e11 < x2.length; e11 += 1) $2[e11] = r2(r0(t10, x2, e11));
    let w2 = (t11) => tl($2[t11], 1, 1, () => {
      $2[t11] = null;
    });
    return { c() {
      e10 = S("li"), n10 = S("div"), r10 = S("div"), i2 = D(t10[0]), o2 = N(), s2 = S("div"), l2 = S("button"), a2 = D(t10[6]), c2 = N(), u2 = S("div"), f2 = D(t10[4]), h2 = N(), g2 = S("ul");
      for (let t11 = 0; t11 < $2.length; t11 += 1) $2[t11].c();
      R(r10, "class", "number-box svelte-1un819s"), R(l2, "aria-label", "Show node info button"), R(l2, "class", "svelte-1un819s"), L(l2, "selected", false), R(s2, "class", "node-name svelte-1un819s"), R(u2, "class", "number-box svelte-1un819s"), R(n10, "class", "doc-node-body svelte-1un819s"), R(n10, "style", p2 = "background: ".concat(t10[7])), R(g2, "class", "svelte-1un819s"), L(g2, "inline-children", t10[3]), L(g2, "show-borders", t10[1] >= 1), R(e10, "class", v2 = k("".concat(t10[11].class || "", " doc-node")) + " svelte-1un819s"), L(e10, "root", t10[8]);
    }, m(d2, p3) {
      O(d2, e10, p3), j(e10, n10), j(n10, r10), j(r10, i2), j(n10, o2), j(n10, s2), j(s2, l2), j(l2, a2), j(n10, c2), j(n10, u2), j(u2, f2), j(e10, h2), j(e10, g2);
      for (let t11 = 0; t11 < $2.length; t11 += 1) $2[t11] && $2[t11].m(g2, null);
      m2 = true, y2 || (b2 = [M(l2, "click", t10[9]), M(l2, "dblclick", t10[10])], y2 = true);
    }, p(t11, r11) {
      let [o3] = r11;
      if ((!m2 || 1 & o3) && I(i2, t11[0]), (!m2 || 64 & o3) && I(a2, t11[6]), (!m2 || 16 & o3) && I(f2, t11[4]), (!m2 || 128 & o3 && p2 !== (p2 = "background: ".concat(t11[7]))) && R(n10, "style", p2), 38 & o3) {
        let e11;
        for (x2 = ta(t11[2].content), e11 = 0; e11 < x2.length; e11 += 1) {
          let n11 = r0(t11, x2, e11);
          $2[e11] ? ($2[e11].p(n11, o3), ts($2[e11], 1)) : ($2[e11] = r2(n11), $2[e11].c(), ts($2[e11], 1), $2[e11].m(g2, null));
        }
        for (ti(), e11 = x2.length; e11 < $2.length; e11 += 1) w2(e11);
        to();
      }
      (!m2 || 8 & o3) && L(g2, "inline-children", t11[3]), (!m2 || 2 & o3) && L(g2, "show-borders", t11[1] >= 1), (!m2 || 2048 & o3 && v2 !== (v2 = k("".concat(t11[11].class || "", " doc-node")) + " svelte-1un819s")) && R(e10, "class", v2), (!m2 || 2304 & o3) && L(e10, "root", t11[8]);
    }, i(t11) {
      if (!m2) {
        for (let t12 = 0; t12 < x2.length; t12 += 1) ts($2[t12]);
        m2 = true;
      }
    }, o(t11) {
      $2 = $2.filter(Boolean);
      for (let t12 = 0; t12 < $2.length; t12 += 1) tl($2[t12]);
      m2 = false;
    }, d(t11) {
      t11 && E(e10), T($2, t11), y2 = false, d(b2);
    } };
  }
  function r5(t10, e10, n10) {
    let r10, i2, o2, s2, l2, a2, { colors: u2, handleNodeClick: f2 } = V("doc-view"), { node: d2, startPos: p2, depth: h2 } = e10, g2 = 0 === h2;
    return t10.$$set = (t11) => {
      n10(11, e10 = c(c({}, e10), _(t11))), "node" in t11 && n10(12, d2 = t11.node), "startPos" in t11 && n10(0, p2 = t11.startPos), "depth" in t11 && n10(1, h2 = t11.depth);
    }, t10.$$.update = () => {
      4096 & t10.$$.dirty && n10(2, r10 = d2.content), 4096 & t10.$$.dirty && n10(7, i2 = u2[d2.type.name]), 4096 & t10.$$.dirty && n10(6, o2 = d2.isText && d2.marks.length > 0 ? "".concat(d2.type.name, " - [").concat(d2.marks.map((t11) => t11.type.name).join(", "), "]") : d2.type.name), 4097 & t10.$$.dirty && n10(5, s2 = Array(d2.childCount).fill(void 0).reduce((t11, e11, n11) => {
        if (0 === n11) return [g2 ? 0 : p2 + 1];
        let r11 = t11[n11 - 1];
        return [...t11, r11 + d2.child(n11 - 1).nodeSize];
      }, [])), 4097 & t10.$$.dirty && n10(4, l2 = p2 + d2.nodeSize), 4 & t10.$$.dirty && n10(3, a2 = r10.content.every((t11) => t11.isInline));
    }, e10 = _(e10), [p2, h2, r10, a2, l2, s2, o2, i2, g2, function() {
      f2(d2, p2);
    }, function() {
      f2(d2, p2, true);
    }, e10, d2];
  }
  class r6 extends tg {
    constructor(t10) {
      super(), th(this, t10, r5, r3, h, { node: 12, startPos: 0, depth: 1 }, r1);
    }
  }
  let r9 = ["#EA7C7F", "#67B0C6", "#94BB7F", "#CA9EDB", "#DCDC5D", "#B9CC7C", "#DD97D8", "#FFB761", "#4D8FD1", "#F36E98", "#E45F44", "#A6A4AE", "#FCC047", "#FFC129", "#D3929C", "#4CBCD4", "#8D7BC0"];
  function r4(t10) {
    C(t10, "svelte-is7zuw", "ul.svelte-is7zuw{list-style:none;margin:0;padding:0}");
  }
  function r7(t10) {
    let e10, n10, r10;
    return n10 = new r6({ props: { class: t10[1].class, node: t10[0], startPos: 0, depth: 0 } }), { c() {
      e10 = S("ul"), tf(n10.$$.fragment), R(e10, "class", "svelte-is7zuw");
    }, m(t11, i2) {
      O(t11, e10, i2), td(n10, e10, null), r10 = true;
    }, p(t11, e11) {
      let [r11] = e11, i2 = {};
      2 & r11 && (i2.class = t11[1].class), 1 & r11 && (i2.node = t11[0]), n10.$set(i2);
    }, i(t11) {
      r10 || (ts(n10.$$.fragment, t11), r10 = true);
    }, o(t11) {
      tl(n10.$$.fragment, t11), r10 = false;
    }, d(t11) {
      t11 && E(e10), tp(n10);
    } };
  }
  function r8(t10, e10, n10) {
    let { doc: r10, schema: i2, selected: o2 = { type: "", start: 0, end: 0 }, handleNodeSelect: s2 } = e10;
    return H("doc-view", { selected: o2, colors: Object.keys(i2.nodes).reduce((t11, e11, n11) => {
      var r11;
      let i3, o3 = n11 >= r9.length ? (i3 = n11 / (r11 = r9.length), Math.round(r11 * (i3 - Math.floor(i3)))) : n11;
      return t11[e11] = r9[o3], t11;
    }, {}), handleNodeClick: s2 }), t10.$$set = (t11) => {
      n10(1, e10 = c(c({}, e10), _(t11))), "doc" in t11 && n10(0, r10 = t11.doc), "schema" in t11 && n10(2, i2 = t11.schema), "selected" in t11 && n10(3, o2 = t11.selected), "handleNodeSelect" in t11 && n10(4, s2 = t11.handleNodeSelect);
    }, e10 = _(e10), [r10, e10, i2, o2, s2];
  }
  class it extends tg {
    constructor(t10) {
      super(), th(this, t10, r8, r7, h, { doc: 0, schema: 2, selected: 3, handleNodeSelect: 4 }, r4);
    }
  }
  function ie(t10) {
    C(t10, "svelte-15i66m0", ".top-row.svelte-15i66m0{align-items:center;display:flex;justify-content:space-between}.right-panel[slot=right].svelte-15i66m0{border-left:1px solid rgba(255, 162, 177, 0.2);flex-grow:0;min-width:220px;width:220px}.split-view .m-top{margin-top:0.75em}");
  }
  function ir(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function ii(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return o2 = new nO({ props: { class: "hidden", $$slots: { default: [ir] }, $$scope: { ctx: t10 } } }), l2 = new it({ props: { class: "m-top", doc: t10[0], schema: t10[2], handleNodeSelect: t10[3] } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Current doc", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "top-row svelte-15i66m0"), R(e10, "slot", "left"), R(e10, "class", "left-panel");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      256 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      1 & e11 && (r11.doc = t11[0]), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function io(t10) {
    let e10;
    return { c() {
      e10 = D("log");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function is(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2;
    return (o2 = new nO({ props: { $$slots: { default: [io] }, $$scope: { ctx: t10 } } })).$on("click", t10[4]), l2 = new ng({ props: { class: "m-top", data: t10[1], recursionOpts: { shouldExpandNode: ia } } }), { c() {
      e10 = S("div"), n10 = S("div"), (r10 = S("h2")).textContent = "Node info", i2 = N(), tf(o2.$$.fragment), s2 = N(), tf(l2.$$.fragment), R(n10, "class", "top-row svelte-15i66m0"), R(e10, "slot", "right"), R(e10, "class", "right-panel svelte-15i66m0");
    }, m(t11, c2) {
      O(t11, e10, c2), j(e10, n10), j(n10, r10), j(n10, i2), td(o2, n10, null), j(e10, s2), td(l2, e10, null), a2 = true;
    }, p(t11, e11) {
      let n11 = {};
      256 & e11 && (n11.$$scope = { dirty: e11, ctx: t11 }), o2.$set(n11);
      let r11 = {};
      2 & e11 && (r11.data = t11[1]), l2.$set(r11);
    }, i(t11) {
      a2 || (ts(o2.$$.fragment, t11), ts(l2.$$.fragment, t11), a2 = true);
    }, o(t11) {
      tl(o2.$$.fragment, t11), tl(l2.$$.fragment, t11), a2 = false;
    }, d(t11) {
      t11 && E(e10), tp(o2), tp(l2);
    } };
  }
  function il(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [is], left: [ii] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      259 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  let ia = (t10) => "array" !== t10.type || t10.value.length <= 50;
  function ic(t10, e10, n10) {
    let r10, i2, { view: o2 } = V("editor-view"), s2 = o2.state.doc, l2 = { node: o2.state.doc, pos: 0 }, a2 = o2.state.schema;
    return eW.subscribe((t11) => {
      t11 && (t11.trs.forEach((t12) => {
        n10(5, l2.pos = t12.mapping.map(l2.pos), l2);
      }), clearTimeout(i2), i2 = setTimeout(() => {
        n10(0, s2 = t11.state.doc);
        let e11 = l2.pos;
        try {
          let t12 = s2.nodeAt(e11);
          n10(5, l2 = { node: t12 || s2, pos: t12 ? e11 : 0 });
        } catch (t12) {
        }
      }, 100));
    }), t10.$$.update = () => {
      32 & t10.$$.dirty && n10(1, r10 = l2.node.toJSON());
    }, [s2, r10, a2, function(t11, e11) {
      var r11;
      let i3 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (n10(5, l2 = { node: t11, pos: e11 }), !i3) return;
      let s3 = o2.nodeDOM(e11);
      for (; s3 && !(s3 instanceof HTMLElement); ) s3 = s3.parentElement;
      if (!s3 || "none" === getComputedStyle(s3).display) return;
      let a3 = (function t12(e12) {
        return e12 && e12 !== document.body ? e12.scrollHeight !== e12.clientHeight ? e12 : t12(e12.parentElement) : void 0;
      })(o2.dom);
      if (a3) {
        let t12 = a3.scrollTop, e12 = a3.offsetTop - window.scrollY, n11 = a3.getBoundingClientRect().top - e12, r12 = s3.getBoundingClientRect().top - e12, i4 = a3.clientHeight / 2;
        a3.scroll(0, t12 + n11 + r12 - i4);
      }
      let c2 = o2.coordsAtPos(e11).top, u2 = (null == (r11 = document.querySelector(".floating-dock")) ? void 0 : r11.clientHeight) || 0;
      window.scroll(0, c2 - u2 + s3.clientHeight + window.scrollY);
    }, function() {
      console.log(l2), window._node = l2, console.info("%c [prosemirror-dev-toolkit]: Property added to window._node", "color: #b8e248");
    }, l2];
  }
  class iu extends tg {
    constructor(t10) {
      super(), th(this, t10, ic, il, h, {}, ie);
    }
  }
  function id(t10) {
    C(t10, "svelte-969ox4", "ul.svelte-969ox4.svelte-969ox4{color:#fff;list-style:none;margin:0;padding:0;height:100%;width:100%}li.svelte-969ox4+li.svelte-969ox4{border-top:1px solid rgb(96, 76, 104)}li.svelte-969ox4.svelte-969ox4{align-items:center;display:flex;font-family:monospace;padding:6px 18px}input.svelte-969ox4.svelte-969ox4{background:transparent;border:0;color:#fff;height:100%;margin:0;padding:2px;width:100%}.unstyled-btn.svelte-969ox4.svelte-969ox4{background:transparent;border:0;color:#fff;cursor:pointer;display:block;font-family:monospace;margin:0;padding:0;text-align:start;width:100%}.snapshot-btn.svelte-969ox4.svelte-969ox4{background:transparent;border:0;border-radius:3px;color:#d3d3d9;cursor:pointer;display:flex;font-size:11px;padding:6px 18px;text-transform:uppercase}.snapshot-btn.svelte-969ox4.svelte-969ox4:hover{background:rgba(255, 162, 177, 0.4);color:#fff}.ml-2.svelte-969ox4.svelte-969ox4{margin-left:1rem}");
  }
  function ip(t10, e10, n10) {
    let r10 = t10.slice();
    return r10[23] = e10[n10], r10;
  }
  function ih(t10) {
    let e10, n10, r10, i2, o2 = t10[23].name + "";
    function s2() {
      return t10[16](t10[23]);
    }
    return { c() {
      e10 = S("button"), n10 = D(o2), R(e10, "class", "unstyled-btn svelte-969ox4"), R(e10, "aria-label", "Edit snapshot name button");
    }, m(t11, o3) {
      O(t11, e10, o3), j(e10, n10), r10 || (i2 = M(e10, "dblclick", s2), r10 = true);
    }, p(e11, r11) {
      t10 = e11, 1 & r11 && o2 !== (o2 = t10[23].name + "") && I(n10, o2);
    }, d(t11) {
      t11 && E(e10), r10 = false, i2();
    } };
  }
  function ig(t10) {
    let e10, n10, r10, i2;
    return { c() {
      (e10 = S("input")).value = n10 = t10[2].name, R(e10, "class", "svelte-969ox4");
    }, m(n11, o2) {
      O(n11, e10, o2), r10 || (i2 = [M(e10, "input", t10[5]), M(e10, "keypress", t10[6])], r10 = true);
    }, p(t11, r11) {
      4 & r11 && n10 !== (n10 = t11[2].name) && e10.value !== n10 && (e10.value = n10);
    }, d(t11) {
      t11 && E(e10), r10 = false, d(i2);
    } };
  }
  function iv(t10) {
    let e10;
    return { c() {
      e10 = D("Show");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function im(t10) {
    let e10;
    return { c() {
      e10 = D("Hide");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function iy(t10) {
    let e10;
    return { c() {
      e10 = D("Delete");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function ib(t10) {
    let e10;
    return { c() {
      e10 = D("Confirm Delete");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, d(t11) {
      t11 && E(e10);
    } };
  }
  function ix(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, p2;
    function h2(t11, e11) {
      return t11[2] && t11[2].timestamp === t11[23].timestamp ? ig : ih;
    }
    let g2 = h2(t10), v2 = g2(t10);
    function m2(t11, e11) {
      var n11;
      return (null == (n11 = t11[1]) ? void 0 : n11.timestamp) === t11[23].timestamp ? im : iv;
    }
    let y2 = m2(t10), b2 = y2(t10);
    function x2() {
      return t10[17](t10[23]);
    }
    function $2() {
      return t10[18](t10[23]);
    }
    function w2() {
      return t10[19](t10[23]);
    }
    function _2(t11, e11) {
      var n11;
      return (null == (n11 = t11[3]) ? void 0 : n11.timestamp) === t11[23].timestamp ? ib : iy;
    }
    let k2 = _2(t10), C2 = k2(t10);
    function T2() {
      return t10[20](t10[23]);
    }
    return { c() {
      e10 = S("li"), v2.c(), n10 = N(), r10 = S("button"), b2.c(), i2 = N(), (o2 = S("button")).textContent = "Restore", s2 = N(), (l2 = S("button")).textContent = "Export", a2 = N(), c2 = S("button"), C2.c(), u2 = N(), R(r10, "class", "snapshot-btn ml-2 svelte-969ox4"), R(o2, "class", "snapshot-btn svelte-969ox4"), R(l2, "class", "snapshot-btn svelte-969ox4"), R(c2, "class", "snapshot-btn svelte-969ox4"), R(e10, "class", "svelte-969ox4");
    }, m(t11, d2) {
      O(t11, e10, d2), v2.m(e10, null), j(e10, n10), j(e10, r10), b2.m(r10, null), j(e10, i2), j(e10, o2), j(e10, s2), j(e10, l2), j(e10, a2), j(e10, c2), C2.m(c2, null), j(e10, u2), f2 || (p2 = [M(r10, "click", x2), M(o2, "click", $2), M(l2, "click", w2), M(c2, "click", T2)], f2 = true);
    }, p(i3, o3) {
      g2 === (g2 = h2(t10 = i3)) && v2 ? v2.p(t10, o3) : (v2.d(1), (v2 = g2(t10)).c(), v2.m(e10, n10)), y2 !== (y2 = m2(t10)) && (b2.d(1), (b2 = y2(t10)).c(), b2.m(r10, null)), k2 !== (k2 = _2(t10)) && (C2.d(1), (C2 = k2(t10)).c(), C2.m(c2, null));
    }, d(t11) {
      t11 && E(e10), v2.d(), b2.d(), C2.d(), f2 = false, d(p2);
    } };
  }
  function i$(t10) {
    let e10, n10 = ta(t10[0]), r10 = [];
    for (let e11 = 0; e11 < n10.length; e11 += 1) r10[e11] = ix(ip(t10, n10, e11));
    return { c() {
      e10 = S("ul");
      for (let t11 = 0; t11 < r10.length; t11 += 1) r10[t11].c();
      R(e10, "class", "svelte-969ox4");
    }, m(t11, n11) {
      O(t11, e10, n11);
      for (let t12 = 0; t12 < r10.length; t12 += 1) r10[t12] && r10[t12].m(e10, null);
    }, p(t11, i2) {
      let [o2] = i2;
      if (2047 & o2) {
        let i3;
        for (n10 = ta(t11[0]), i3 = 0; i3 < n10.length; i3 += 1) {
          let s2 = ip(t11, n10, i3);
          r10[i3] ? r10[i3].p(s2, o2) : (r10[i3] = ix(s2), r10[i3].c(), r10[i3].m(e10, null));
        }
        for (; i3 < r10.length; i3 += 1) r10[i3].d(1);
        r10.length = n10.length;
      }
    }, i: a, o: a, d(t11) {
      t11 && E(e10), T(r10, t11);
    } };
  }
  function iw(t10, e10, n10) {
    let r10, i2, o2, { snapshots: s2 = [], selectedSnapshot: l2, onUpdate: a2, onView: c2, onRestore: u2, onExport: f2, onDelete: d2 } = e10;
    function p2(t11) {
      n10(2, r10 = t11), n10(3, i2 = void 0);
    }
    function h2(t11) {
      (null == l2 ? void 0 : l2.timestamp) === t11.timestamp ? c2() : c2(t11), n10(3, i2 = void 0);
    }
    function g2(t11) {
      u2(t11), n10(3, i2 = void 0);
    }
    function v2(t11) {
      f2(t11), n10(3, i2 = void 0);
    }
    function m2(t11) {
      i2 && i2.timestamp === t11.timestamp ? (d2(t11), n10(3, i2 = void 0)) : n10(3, i2 = t11);
    }
    return t10.$$set = (t11) => {
      "snapshots" in t11 && n10(0, s2 = t11.snapshots), "selectedSnapshot" in t11 && n10(1, l2 = t11.selectedSnapshot), "onUpdate" in t11 && n10(11, a2 = t11.onUpdate), "onView" in t11 && n10(12, c2 = t11.onView), "onRestore" in t11 && n10(13, u2 = t11.onRestore), "onExport" in t11 && n10(14, f2 = t11.onExport), "onDelete" in t11 && n10(15, d2 = t11.onDelete);
    }, [s2, l2, r10, i2, p2, function(t11) {
      r10 && (n10(2, r10.name = t11.currentTarget.value, r10), clearTimeout(o2), o2 = setTimeout(() => {
        a2(r10);
      }, 150));
    }, function(t11) {
      "Enter" === t11.key && r10 && (a2(r10), clearTimeout(o2), n10(2, r10 = void 0), n10(3, i2 = void 0));
    }, h2, g2, v2, m2, a2, c2, u2, f2, d2, (t11) => p2(t11), (t11) => h2(t11), (t11) => g2(t11), (t11) => v2(t11), (t11) => m2(t11)];
  }
  class i_ extends tg {
    constructor(t10) {
      super(), th(this, t10, iw, i$, h, { snapshots: 0, selectedSnapshot: 1, onUpdate: 11, onView: 12, onRestore: 13, onExport: 14, onDelete: 15 }, id);
    }
  }
  function ik(t10) {
    C(t10, "svelte-3jdj5c", ".right-panel[slot=right].svelte-3jdj5c{padding:0}.no-snapshots.svelte-3jdj5c{align-items:center;color:rgb(255, 162, 177);display:flex;font-size:14px;height:100%;justify-content:center;width:100%}");
  }
  function ij(t10) {
    let e10, n10;
    return e10 = new i_({ props: { snapshots: t10[0], selectedSnapshot: t10[1], onUpdate: tS, onView: t10[4], onRestore: t10[3], onExport: tD, onDelete: tN } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      1 & n11 && (r10.snapshots = t11[0]), 2 & n11 && (r10.selectedSnapshot = t11[1]), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iC(t10) {
    let e10;
    return { c() {
      (e10 = S("div")).textContent = 'Save snapshots by clicking "Save" button.', R(e10, "class", "no-snapshots svelte-3jdj5c");
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, p: a, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function iO(t10) {
    let e10, n10, r10, i2, o2 = [iC, ij], s2 = [];
    function l2(t11, e11) {
      return +(0 !== t11[0].length);
    }
    return r10 = s2[n10 = l2(t10)] = o2[n10](t10), { c() {
      e10 = S("div"), r10.c(), R(e10, "slot", "right"), R(e10, "class", "right-panel svelte-3jdj5c");
    }, m(t11, r11) {
      O(t11, e10, r11), s2[n10].m(e10, null), i2 = true;
    }, p(t11, i3) {
      let a2 = n10;
      (n10 = l2(t11)) === a2 ? s2[n10].p(t11, i3) : (ti(), tl(s2[a2], 1, 1, () => {
        s2[a2] = null;
      }), to(), (r10 = s2[n10]) ? r10.p(t11, i3) : (r10 = s2[n10] = o2[n10](t11)).c(), ts(r10, 1), r10.m(e10, null));
    }, i(t11) {
      i2 || (ts(r10), i2 = true);
    }, o(t11) {
      tl(r10), i2 = false;
    }, d(t11) {
      t11 && E(e10), s2[n10].d();
    } };
  }
  function iE(t10) {
    let e10, n10;
    return e10 = new n_({ props: { $$slots: { right: [iO] }, $$scope: { ctx: t10 } } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let [r10] = n11, i2 = {};
      35 & r10 && (i2.$$scope = { dirty: r10, ctx: t11 }), e10.$set(i2);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iT(t10, e10, n10) {
    let r10, i2;
    m(t10, t_, (t11) => n10(0, r10 = t11)), m(t10, tk, (t11) => n10(1, i2 = t11));
    let { view: o2 } = V("editor-view");
    return [r10, i2, o2, function(t11) {
      tq(o2, t11), eX();
    }, (t11) => (function(t12, e11) {
      if (e11) v(tj) || tj.set(t12.state), tE(t12, e11.doc);
      else {
        let e12 = v(tj);
        e12 ? t12.updateState(e12) : console.error("No previous state to restore!"), tj.set(void 0);
      }
      tk.set(e11);
    })(o2, t11)];
  }
  class iS extends tg {
    constructor(t10) {
      super(), th(this, t10, iT, iE, h, {}, ik);
    }
  }
  function iq(t10) {
    C(t10, "svelte-1quf800", ".floating-dock-wrapper.svelte-1quf800{position:fixed;width:0px;height:0px;top:0px;left:0px;z-index:99999999}.floating-dock.svelte-1quf800{background-color:#363755;position:fixed;z-index:1;box-shadow:rgba(34, 34, 34, 0.3) 0px 0px 4px 0px;left:0px;top:50%;width:100%;height:50%}.resizing-div.svelte-1quf800{position:absolute;z-index:2;opacity:0;top:-5px;height:10px;left:0px;width:100%;cursor:row-resize}.floating-dock-body.svelte-1quf800{height:100%}button.svelte-1quf800{background:rgba(255, 162, 177, 0.6);border:0;border-radius:3px;color:#fff;cursor:pointer;font-size:12px;height:24px;line-height:25px;padding:0 6px;position:absolute}button.svelte-1quf800:hover{background:rgba(255, 162, 177, 0.8)}.copy-btn.svelte-1quf800{right:173px;top:-28px}.save-btn.svelte-1quf800{right:129px;top:-28px}.import-btn.svelte-1quf800{right:79px;top:-28px}.paste-btn.svelte-1quf800{right:32px;top:-28px}.close-btn.svelte-1quf800{font-size:var(--font-medium);right:4px;top:-28px;width:24px}");
  }
  function iD(t10) {
    let e10;
    return { c() {
      (e10 = S("p")).textContent = "nuting here";
    }, m(t11, n10) {
      O(t11, e10, n10);
    }, i: a, o: a, d(t11) {
      t11 && E(e10);
    } };
  }
  function iN(t10) {
    let e10, n10;
    return e10 = new iS({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iA(t10) {
    let e10, n10;
    return e10 = new iu({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iM(t10) {
    let e10, n10;
    return e10 = new rX({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iR(t10) {
    let e10, n10;
    return e10 = new rV({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iP(t10) {
    let e10, n10;
    return e10 = new rE({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iI(t10) {
    let e10, n10;
    return e10 = new nI({}), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iz(t10) {
    let e10, n10, r10, i2, o2, s2, l2, a2, c2, u2, f2, h2, g2, v2, m2, y2, b2, x2, $2, w2, _2, k2, C2, T2, q2, D2, A2, P2;
    (n10 = new tI({ props: { isOpen: t10[5] } })).$on("submit", t10[12]), n10.$on("close", t10[11]), _2 = new tF({ props: { onClickTab: t10[14], active: t10[1] } });
    let I2 = [iI, iP, iR, iM, iA, iN, iD], z2 = [];
    function L2(t11, e11) {
      return "state" === t11[1] ? 0 : "history" === t11[1] ? 1 : "plugins" === t11[1] ? 2 : "schema" === t11[1] ? 3 : "structure" === t11[1] ? 4 : "snapshots" === t11[1] ? 5 : 6;
    }
    return T2 = z2[C2 = L2(t10)] = I2[C2](t10), { c() {
      e10 = S("div"), tf(n10.$$.fragment), r10 = N(), i2 = S("div"), o2 = S("div"), s2 = N(), l2 = S("div"), a2 = S("div"), (c2 = S("button")).textContent = "Copy", u2 = N(), (f2 = S("button")).textContent = "Save", h2 = N(), (g2 = S("button")).textContent = "Import", v2 = N(), (m2 = S("button")).textContent = "Paste", y2 = N(), (b2 = S("button")).textContent = "X", x2 = N(), $2 = S("input"), w2 = N(), tf(_2.$$.fragment), k2 = N(), T2.c(), R(o2, "class", "resizing-div svelte-1quf800"), R(o2, "role", "button"), R(o2, "tabindex", "-1"), R(c2, "class", "copy-btn svelte-1quf800"), R(f2, "class", "save-btn svelte-1quf800"), R(g2, "class", "import-btn svelte-1quf800"), R(m2, "class", "paste-btn svelte-1quf800"), R(b2, "class", "close-btn svelte-1quf800"), R(b2, "aria-label", "Close dev-toolkit"), $2.style.setProperty("display", "none", ""), R($2, "type", "file"), R($2, "accept", ".json"), $2.multiple = true, R(l2, "class", "floating-dock-body svelte-1quf800"), R(i2, "class", "floating-dock svelte-1quf800"), R(i2, "style", q2 = "top: ".concat(t10[2], "%; height: ").concat(t10[3], "%;")), R(e10, "class", "floating-dock-wrapper svelte-1quf800");
    }, m(d2, E2) {
      O(d2, e10, E2), td(n10, e10, null), j(e10, r10), j(e10, i2), j(i2, o2), j(i2, s2), j(i2, l2), j(l2, a2), j(a2, c2), j(a2, u2), j(a2, f2), j(a2, h2), j(a2, g2), j(a2, v2), j(a2, m2), j(a2, y2), j(a2, b2), j(l2, x2), j(l2, $2), t10[15]($2), j(l2, w2), td(_2, l2, null), j(l2, k2), z2[C2].m(l2, null), D2 = true, A2 || (P2 = [M(o2, "mousedown", t10[6]), M(c2, "click", t10[7]), M(f2, "click", t10[8]), M(g2, "click", t10[9]), M(m2, "click", t10[10]), M(b2, "click", function() {
        p(t10[0]) && t10[0].apply(this, arguments);
      }), M($2, "change", t10[13])], A2 = true);
    }, p(e11, r11) {
      let [o3] = r11;
      t10 = e11;
      let s3 = {};
      32 & o3 && (s3.isOpen = t10[5]), n10.$set(s3);
      let a3 = {};
      2 & o3 && (a3.active = t10[1]), _2.$set(a3);
      let c3 = C2;
      (C2 = L2(t10)) !== c3 && (ti(), tl(z2[c3], 1, 1, () => {
        z2[c3] = null;
      }), to(), (T2 = z2[C2]) || (T2 = z2[C2] = I2[C2](t10)).c(), ts(T2, 1), T2.m(l2, null)), (!D2 || 12 & o3 && q2 !== (q2 = "top: ".concat(t10[2], "%; height: ").concat(t10[3], "%;"))) && R(i2, "style", q2);
    }, i(t11) {
      D2 || (ts(n10.$$.fragment, t11), ts(_2.$$.fragment, t11), ts(T2), D2 = true);
    }, o(t11) {
      tl(n10.$$.fragment, t11), tl(_2.$$.fragment, t11), tl(T2), D2 = false;
    }, d(r11) {
      r11 && E(e10), tp(n10), t10[15](null), tp(_2), z2[C2].d(), A2 = false, d(P2);
    } };
  }
  function iL(t10, e10, n10) {
    let { onClose: r10 } = e10, { view: i2 } = V("editor-view"), o2 = "state", s2 = 50, l2 = 50, a2, c2 = false;
    function u2(t11) {
      t11.preventDefault(), n10(2, s2 = 100 * t11.clientY / window.innerHeight), n10(3, l2 = 100 * (1 - t11.clientY / window.innerHeight));
    }
    function f2(t11) {
      t11.preventDefault(), document.removeEventListener("mousemove", u2), document.removeEventListener("mouseup", f2);
    }
    return B().$$.on_destroy.push(() => {
      document.removeEventListener("mousemove", u2), document.removeEventListener("mouseup", f2);
    }), t10.$$set = (t11) => {
      "onClose" in t11 && n10(0, r10 = t11.onClose);
    }, [r10, o2, s2, l2, a2, c2, function() {
      document.addEventListener("mousemove", u2), document.addEventListener("mouseup", f2);
    }, function() {
      navigator.clipboard.writeText(JSON.stringify(i2.state.doc.toJSON()));
    }, function() {
      let t11 = prompt("Enter snapshot name", (/* @__PURE__ */ new Date()).toLocaleString("sv"));
      t11 && tT(t11, i2.state.doc.toJSON());
    }, function() {
      a2.click();
    }, function() {
      n10(5, c2 = !c2);
    }, function() {
      n10(5, c2 = false);
    }, function(t11) {
      tq(i2, tT((/* @__PURE__ */ new Date()).toLocaleString("sv"), t11.detail.doc)), n10(5, c2 = false);
    }, function(t11) {
      Array.from(t11.currentTarget.files || []).forEach((t12) => {
        let e11 = new FileReader();
        e11.readAsText(t12), e11.onload = (e12) => {
          var n11, r11, o3;
          let s3 = "string" == typeof (null == (n11 = e12.target) ? void 0 : n11.result) ? null == (r11 = e12.target) ? void 0 : r11.result : "";
          try {
            let e13, n12, r12 = JSON.parse(s3);
            if (!r12 || "object" != typeof r12) throw Error("Imported snapshot was not a JSON object" + r12);
            o3 = t12.name.slice(0, t12.name.lastIndexOf(".")), e13 = i2.state.schema.nodeFromJSON(r12), n12 = { name: o3, timestamp: Date.now(), doc: e13.toJSON() }, t_.update((t13) => [n12, ...t13]);
          } catch (t13) {
            console.error("Failed to import snapshot: " + t13);
          }
        };
      });
    }, function(t11) {
      n10(1, o2 = t11);
    }, function(t11) {
      J[t11 ? "unshift" : "push"](() => {
        n10(4, a2 = t11);
      });
    }];
  }
  class iB extends tg {
    constructor(t10) {
      super(), th(this, t10, iL, iz, h, { onClose: 0 }, iq);
    }
  }
  function iF(t10) {
    C(t10, "svelte-pr6kw9", '.dev-tools.svelte-pr6kw9{font-family:var(--font-sans);font-size:var(--font-medium);font-weight:400;--font-sans:Helvetica Neue, Calibri Light, Roboto, sans-serif;--font-small:11px;--font-medium:13px;--font-large:16px;--height-tabs-menu:48px;--tree-view-font-family:"Helvetica Neue", "Calibri Light", Roboto, sans-serif;--tree-view-font-size:13px;--tree-view-left-indent:0.875em;--tree-view-line-height:1.1;--tree-view-key-margin-right:0.5em;--tree-view-base00:#363755;--tree-view-base01:#604d49;--tree-view-base02:#6d5a55;--tree-view-base03:#d1929b;--tree-view-base04:#b79f8d;--tree-view-base05:#f9f8f2;--tree-view-base06:#f7f4f1;--tree-view-base07:#faf8f5;--tree-view-base08:#fa3e7e;--tree-view-base09:#fd993c;--tree-view-base0A:#f6bf81;--tree-view-base0B:#b8e248;--tree-view-base0C:#b4efe4;--tree-view-base0D:#85d9ef;--tree-view-base0E:#be87ff;--tree-view-base0F:#d6724c}.dev-tools.svelte-pr6kw9 .svelte-tree-view *{box-sizing:border-box}.dev-tools.svelte-pr6kw9 .hidden{opacity:0;visibility:hidden}');
  }
  function iU(t10) {
    let e10, n10;
    return (e10 = new tb({ props: { buttonPosition: t10[1] } })).$on("click", t10[2]), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p(t11, n11) {
      let r10 = {};
      2 & n11 && (r10.buttonPosition = t11[1]), e10.$set(r10);
    }, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iH(t10) {
    let e10, n10;
    return e10 = new iB({ props: { onClose: t10[3] } }), { c() {
      tf(e10.$$.fragment);
    }, m(t11, r10) {
      td(e10, t11, r10), n10 = true;
    }, p: a, i(t11) {
      n10 || (ts(e10.$$.fragment, t11), n10 = true);
    }, o(t11) {
      tl(e10.$$.fragment, t11), n10 = false;
    }, d(t11) {
      tp(e10, t11);
    } };
  }
  function iV(t10) {
    let e10, n10, r10, i2, o2 = [iH, iU], s2 = [];
    return r10 = s2[n10 = +!t10[0]] = o2[n10](t10), { c() {
      e10 = S("section"), r10.c(), R(e10, "class", "dev-tools svelte-pr6kw9");
    }, m(t11, r11) {
      O(t11, e10, r11), s2[n10].m(e10, null), i2 = true;
    }, p(t11, i3) {
      let [l2] = i3, a2 = n10;
      (n10 = +!t11[0]) === a2 ? s2[n10].p(t11, l2) : (ti(), tl(s2[a2], 1, 1, () => {
        s2[a2] = null;
      }), to(), (r10 = s2[n10]) ? r10.p(t11, l2) : (r10 = s2[n10] = o2[n10](t11)).c(), ts(r10, 1), r10.m(e10, null));
    }, i(t11) {
      i2 || (ts(r10), i2 = true);
    }, o(t11) {
      tl(r10), i2 = false;
    }, d(t11) {
      t11 && E(e10), s2[n10].d();
    } };
  }
  function iK(t10, e10, n10) {
    let { view: r10, devToolsExpanded: i2 = false, buttonPosition: o2 = "bottom-right" } = e10;
    return H("editor-view", { view: r10, execCmd(t11) {
      t11(r10.state, r10.dispatch);
    }, replaceEditorContent(t11) {
      let e11 = r10.state.tr;
      e11.replaceWith(0, r10.state.doc.nodeSize - 2, t11.doc.content), r10.dispatch(e11);
    } }), F(() => {
      let t11 = document && document.querySelector("html");
      i2 && t11 && (t11.style.paddingBottom = "341px");
    }), t10.$$set = (t11) => {
      "view" in t11 && n10(4, r10 = t11.view), "devToolsExpanded" in t11 && n10(0, i2 = t11.devToolsExpanded), "buttonPosition" in t11 && n10(1, o2 = t11.buttonPosition);
    }, [i2, o2, function() {
      n10(0, i2 = true);
      let t11 = document && document.querySelector("html");
      t11 && (t11.style.paddingBottom = "341px");
    }, function() {
      n10(0, i2 = false);
      let t11 = document && document.querySelector("html");
      t11 && (t11.style.paddingBottom = "");
    }, r10];
  }
  class iG extends tg {
    constructor(t10) {
      super(), th(this, t10, iK, iV, h, { view: 4, devToolsExpanded: 0, buttonPosition: 1 }, iF);
    }
  }
  let iJ = false, iY, iW = "__prosemirror-dev-toolkit__";
  class iQ extends HTMLElement {
    constructor() {
      super();
      let t10 = this.attachShadow({ mode: "open" });
      this.addEventListener("init-dev-toolkit", (e10) => {
        let { detail: { view: n10, opts: r10 } } = e10;
        this.component = new iG({ target: t10, props: Object.assign({ view: n10 }, r10) });
      });
    }
    disconnectedCallback() {
      var t10;
      null == (t10 = this.component) || t10.$destroy();
    }
  }
  function iZ(t10, e10 = {}) {
    var n10;
    let i2, o2, s2, l2 = ((o2 = document.querySelector(`.${iW}`)) || ((o2 = document.createElement("div")).className = iW, document.body.appendChild(o2)), o2);
    if (iX(), t10.isDestroyed) return;
    let { disableWebComponent: a2 } = e10, c2 = (function(t11, e11) {
      var n11 = {};
      for (var r10 in t11) Object.prototype.hasOwnProperty.call(t11, r10) && 0 > e11.indexOf(r10) && (n11[r10] = t11[r10]);
      if (null != t11 && "function" == typeof Object.getOwnPropertySymbols) for (var i3 = 0, r10 = Object.getOwnPropertySymbols(t11); i3 < r10.length; i3++) 0 > e11.indexOf(r10[i3]) && Object.prototype.propertyIsEnumerable.call(t11, r10[i3]) && (n11[r10[i3]] = t11[r10[i3]]);
      return n11;
    })(e10, ["disableWebComponent"]);
    if (a2) i2 = new iG({ target: l2, props: Object.assign({ view: t10 }, c2) });
    else {
      let e11 = document.createElement("prosemirror-dev-toolkit");
      e11.dispatchEvent(new CustomEvent("init-dev-toolkit", { detail: { view: t10, opts: c2 } })), l2.appendChild(e11);
    }
    "u" > typeof window && (window.editorView = t10, window.pmCmd = (e11) => e11(t10.state, t10.dispatch, t10));
    let u2 = t10.destroy.bind(t10);
    t10.destroy = () => {
      iX(), u2();
    }, iJ = true, s2 = null == (n10 = (t10.props || t10._props).dispatchTransaction) ? void 0 : n10.bind(t10), t10.setProps({ dispatchTransaction: (e11) => {
      let n11 = t10.state, r10 = t10.state.applyTransaction(e11);
      if (s2) {
        let n12 = t10.state.applyTransaction.bind(t10.state);
        t10.state.applyTransaction = function(i3) {
          return i3 !== e11 ? (t10.state.applyTransaction = n12, Reflect.apply(n12, t10.state, arguments)) : r10;
        }, s2(e11);
      } else t10.updateState(r10.state);
      iJ && r10.transactions.length > 0 && eZ(r10.transactions, t10.state, n11);
    } }), iY = () => t10.setProps({ dispatchTransaction: s2 }), r = () => {
      eX(), iJ = false, iY && iY(), iY = void 0, null == i2 || i2.$destroy();
      let t11 = l2.firstChild;
      t11 && l2.removeChild(t11);
    };
  }
  function iX() {
    r && r(), r = void 0;
  }
  customElements.get("prosemirror-dev-toolkit") || customElements.define("prosemirror-dev-toolkit", iQ), "u" > typeof window && (window.applyDevTools = iZ), t.s(["appendNewHistoryEntry", 0, eZ, "applyDevTools", 0, iZ, "removeDevTools", 0, iX], 992649);
}]);
