;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "703cc93b-f253-062c-02cb-31fd99721db2");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 835937, (e) => {
  "use strict";
  let t = e.i(633022).default;
  e.s(["f", 0, t]);
}, 633022, (e, t, n) => {
  class i {
    constructor(e2) {
      void 0 === e2.data && (e2.data = {}), this.data = e2.data, this.isMatchIgnored = false;
    }
    ignoreMatch() {
      this.isMatchIgnored = true;
    }
  }
  function r(e2) {
    return e2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
  }
  function o(e2, ...t2) {
    let n2 = /* @__PURE__ */ Object.create(null);
    for (let t3 in e2) n2[t3] = e2[t3];
    return t2.forEach(function(e3) {
      for (let t3 in e3) n2[t3] = e3[t3];
    }), n2;
  }
  class s {
    constructor(e2, t2) {
      this.buffer = "", this.classPrefix = t2.classPrefix, e2.walk(this);
    }
    addText(e2) {
      this.buffer += r(e2);
    }
    openNode(e2) {
      if (!e2.scope) return;
      let t2 = ((e3, { prefix: t3 }) => {
        if (e3.startsWith("language:")) return e3.replace("language:", "language-");
        if (e3.includes(".")) {
          let n2 = e3.split(".");
          return [`${t3}${n2.shift()}`, ...n2.map((e4, t4) => `${e4}${"_".repeat(t4 + 1)}`)].join(" ");
        }
        return `${t3}${e3}`;
      })(e2.scope, { prefix: this.classPrefix });
      this.span(t2);
    }
    closeNode(e2) {
      e2.scope && (this.buffer += "</span>");
    }
    value() {
      return this.buffer;
    }
    span(e2) {
      this.buffer += `<span class="${e2}">`;
    }
  }
  let a = (e2 = {}) => {
    let t2 = { children: [] };
    return Object.assign(t2, e2), t2;
  };
  class l {
    constructor() {
      this.rootNode = a(), this.stack = [this.rootNode];
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    add(e2) {
      this.top.children.push(e2);
    }
    openNode(e2) {
      let t2 = a({ scope: e2 });
      this.add(t2), this.stack.push(t2);
    }
    closeNode() {
      if (this.stack.length > 1) return this.stack.pop();
    }
    closeAllNodes() {
      for (; this.closeNode(); ) ;
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    walk(e2) {
      return this.constructor._walk(e2, this.rootNode);
    }
    static _walk(e2, t2) {
      return "string" == typeof t2 ? e2.addText(t2) : t2.children && (e2.openNode(t2), t2.children.forEach((t3) => this._walk(e2, t3)), e2.closeNode(t2)), e2;
    }
    static _collapse(e2) {
      "string" == typeof e2 || e2.children && (e2.children.every((e3) => "string" == typeof e3) ? e2.children = [e2.children.join("")] : e2.children.forEach((e3) => {
        l._collapse(e3);
      }));
    }
  }
  class c extends l {
    constructor(e2) {
      super(), this.options = e2;
    }
    addText(e2) {
      "" !== e2 && this.add(e2);
    }
    startScope(e2) {
      this.openNode(e2);
    }
    endScope() {
      this.closeNode();
    }
    __addSublanguage(e2, t2) {
      let n2 = e2.root;
      t2 && (n2.scope = `language:${t2}`), this.add(n2);
    }
    toHTML() {
      return new s(this, this.options).value();
    }
    finalize() {
      return this.closeAllNodes(), true;
    }
  }
  function g(e2) {
    return e2 ? "string" == typeof e2 ? e2 : e2.source : null;
  }
  function u(e2) {
    return f("(?=", e2, ")");
  }
  function d(e2) {
    return f("(?:", e2, ")*");
  }
  function h(e2) {
    return f("(?:", e2, ")?");
  }
  function f(...e2) {
    return e2.map((e3) => g(e3)).join("");
  }
  function p(...e2) {
    let t2;
    return "(" + (("object" == typeof (t2 = e2[e2.length - 1]) && t2.constructor === Object ? (e2.splice(e2.length - 1, 1), t2) : {}).capture ? "" : "?:") + e2.map((e3) => g(e3)).join("|") + ")";
  }
  function b(e2) {
    return RegExp(e2.toString() + "|").exec("").length - 1;
  }
  let m = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
  function E(e2, { joinWith: t2 }) {
    let n2 = 0;
    return e2.map((e3) => {
      let t3 = n2 += 1, i2 = g(e3), r2 = "";
      for (; i2.length > 0; ) {
        let e4 = m.exec(i2);
        if (!e4) {
          r2 += i2;
          break;
        }
        r2 += i2.substring(0, e4.index), i2 = i2.substring(e4.index + e4[0].length), "\\" === e4[0][0] && e4[1] ? r2 += "\\" + String(Number(e4[1]) + t3) : (r2 += e4[0], "(" === e4[0] && n2++);
      }
      return r2;
    }).map((e3) => `(${e3})`).join(t2);
  }
  let x = "[a-zA-Z]\\w*", _ = "[a-zA-Z_]\\w*", y = "\\b\\d+(\\.\\d+)?", w = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)", O = "\\b(0b[01]+)", S = { begin: "\\\\[\\s\\S]", relevance: 0 }, v = function(e2, t2, n2 = {}) {
    let i2 = o({ scope: "comment", begin: e2, end: t2, contains: [] }, n2);
    i2.contains.push({ scope: "doctag", begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)", end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/, excludeBegin: true, relevance: 0 });
    let r2 = p("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
    return i2.contains.push({ begin: f(/[ ]+/, "(", r2, /[.]?[:]?([.][ ]|[ ])/, "){3}") }), i2;
  }, k = v("//", "$"), M = v("/\\*", "\\*/"), N = v("#", "$");
  var R = Object.freeze({ __proto__: null, APOS_STRING_MODE: { scope: "string", begin: "'", end: "'", illegal: "\\n", contains: [S] }, BACKSLASH_ESCAPE: S, BINARY_NUMBER_MODE: { scope: "number", begin: O, relevance: 0 }, BINARY_NUMBER_RE: O, COMMENT: v, C_BLOCK_COMMENT_MODE: M, C_LINE_COMMENT_MODE: k, C_NUMBER_MODE: { scope: "number", begin: w, relevance: 0 }, C_NUMBER_RE: w, END_SAME_AS_BEGIN: function(e2) {
    return Object.assign(e2, { "on:begin": (e3, t2) => {
      t2.data._beginMatch = e3[1];
    }, "on:end": (e3, t2) => {
      t2.data._beginMatch !== e3[1] && t2.ignoreMatch();
    } });
  }, HASH_COMMENT_MODE: N, IDENT_RE: x, MATCH_NOTHING_RE: /\b\B/, METHOD_GUARD: { begin: "\\.\\s*" + _, relevance: 0 }, NUMBER_MODE: { scope: "number", begin: y, relevance: 0 }, NUMBER_RE: y, PHRASAL_WORDS_MODE: { begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/ }, QUOTE_STRING_MODE: { scope: "string", begin: '"', end: '"', illegal: "\\n", contains: [S] }, REGEXP_MODE: { scope: "regexp", begin: /\/(?=[^/\n]*\/)/, end: /\/[gimuy]*/, contains: [S, { begin: /\[/, end: /\]/, relevance: 0, contains: [S] }] }, RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~", SHEBANG: (e2 = {}) => {
    let t2 = /^#![ ]*\//;
    return e2.binary && (e2.begin = f(t2, /.*\b/, e2.binary, /\b.*/)), o({ scope: "meta", begin: t2, end: /$/, relevance: 0, "on:begin": (e3, t3) => {
      0 !== e3.index && t3.ignoreMatch();
    } }, e2);
  }, TITLE_MODE: { scope: "title", begin: x, relevance: 0 }, UNDERSCORE_IDENT_RE: _, UNDERSCORE_TITLE_MODE: { scope: "title", begin: _, relevance: 0 } });
  function j(e2, t2) {
    "." === e2.input[e2.index - 1] && t2.ignoreMatch();
  }
  function A(e2, t2) {
    void 0 !== e2.className && (e2.scope = e2.className, delete e2.className);
  }
  function T(e2, t2) {
    !t2 || e2.beginKeywords && (e2.begin = "\\b(" + e2.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", e2.__beforeBegin = j, e2.keywords = e2.keywords || e2.beginKeywords, delete e2.beginKeywords, void 0 === e2.relevance && (e2.relevance = 0));
  }
  function I(e2, t2) {
    Array.isArray(e2.illegal) && (e2.illegal = p(...e2.illegal));
  }
  function B(e2, t2) {
    if (e2.match) {
      if (e2.begin || e2.end) throw Error("begin & end are not supported with match");
      e2.begin = e2.match, delete e2.match;
    }
  }
  function L(e2, t2) {
    void 0 === e2.relevance && (e2.relevance = 1);
  }
  let P = (e2, t2) => {
    if (!e2.beforeMatch) return;
    if (e2.starts) throw Error("beforeMatch cannot be used with starts");
    let n2 = Object.assign({}, e2);
    Object.keys(e2).forEach((t3) => {
      delete e2[t3];
    }), e2.keywords = n2.keywords, e2.begin = f(n2.beforeMatch, u(n2.begin)), e2.starts = { relevance: 0, contains: [Object.assign(n2, { endsParent: true })] }, e2.relevance = 0, delete n2.beforeMatch;
  }, H = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"], C = {}, D = (e2) => {
    console.error(e2);
  }, $ = (e2, ...t2) => {
    console.log(`WARN: ${e2}`, ...t2);
  }, U = (e2, t2) => {
    C[`${e2}/${t2}`] || (console.log(`Deprecated as of ${e2}. ${t2}`), C[`${e2}/${t2}`] = true);
  }, z = Error();
  function W(e2, t2, { key: n2 }) {
    let i2 = 0, r2 = e2[n2], o2 = {}, s2 = {};
    for (let e3 = 1; e3 <= t2.length; e3++) s2[e3 + i2] = r2[e3], o2[e3 + i2] = true, i2 += b(t2[e3 - 1]);
    e2[n2] = s2, e2[n2]._emit = o2, e2[n2]._multi = true;
  }
  function K(e2) {
    if (e2.scope && "object" == typeof e2.scope && null !== e2.scope && (e2.beginScope = e2.scope, delete e2.scope), "string" == typeof e2.beginScope && (e2.beginScope = { _wrap: e2.beginScope }), "string" == typeof e2.endScope && (e2.endScope = { _wrap: e2.endScope }), Array.isArray(e2.begin)) {
      if (e2.skip || e2.excludeBegin || e2.returnBegin) throw D("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), z;
      if ("object" != typeof e2.beginScope || null === e2.beginScope) throw D("beginScope must be object"), z;
      W(e2, e2.begin, { key: "beginScope" }), e2.begin = E(e2.begin, { joinWith: "" });
    }
    if (Array.isArray(e2.end)) {
      if (e2.skip || e2.excludeEnd || e2.returnEnd) throw D("skip, excludeEnd, returnEnd not compatible with endScope: {}"), z;
      if ("object" != typeof e2.endScope || null === e2.endScope) throw D("endScope must be object"), z;
      W(e2, e2.end, { key: "endScope" }), e2.end = E(e2.end, { joinWith: "" });
    }
  }
  class X extends Error {
    constructor(e2, t2) {
      super(e2), this.name = "HTMLInjectionError", this.html = t2;
    }
  }
  let G = /* @__PURE__ */ Symbol("nomatch"), F = function(e2) {
    let t2 = /* @__PURE__ */ Object.create(null), n2 = /* @__PURE__ */ Object.create(null), s2 = [], a2 = true, l2 = "Could not find the language '{}', did you forget to load/include a language module?", m2 = { disableAutodetect: true, name: "Plain text", contains: [] }, x2 = { ignoreUnescapedHTML: false, throwUnescapedHTML: false, noHighlightRe: /^(no-?highlight)$/i, languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i, classPrefix: "hljs-", cssSelector: "pre code", languages: null, __emitter: c };
    function _2(e3) {
      return x2.noHighlightRe.test(e3);
    }
    function y2(e3, t3, n3) {
      let i2 = "", r2 = "";
      "object" == typeof t3 ? (i2 = e3, n3 = t3.ignoreIllegals, r2 = t3.language) : (U("10.7.0", "highlight(lang, code, ...args) has been deprecated."), U("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), r2 = e3, i2 = t3), void 0 === n3 && (n3 = true);
      let o2 = { code: i2, language: r2 };
      C2("before:highlight", o2);
      let s3 = o2.result ? o2.result : w2(o2.language, o2.code, n3);
      return s3.code = o2.code, C2("after:highlight", s3), s3;
    }
    function w2(e3, n3, s3, c2) {
      let u2 = /* @__PURE__ */ Object.create(null);
      function d2() {
        if (!N3.keywords) return void j3.addText($2);
        let e4 = 0;
        N3.keywordPatternRe.lastIndex = 0;
        let t3 = N3.keywordPatternRe.exec($2), n4 = "";
        for (; t3; ) {
          n4 += $2.substring(e4, t3.index);
          let i2 = S3.case_insensitive ? t3[0].toLowerCase() : t3[0], r2 = N3.keywords[i2];
          if (r2) {
            let [e5, o2] = r2;
            if (j3.addText(n4), n4 = "", u2[i2] = (u2[i2] || 0) + 1, u2[i2] <= 7 && (U2 += o2), e5.startsWith("_")) n4 += t3[0];
            else {
              let n5 = S3.classNameAliases[e5] || e5;
              f2(t3[0], n5);
            }
          } else n4 += t3[0];
          e4 = N3.keywordPatternRe.lastIndex, t3 = N3.keywordPatternRe.exec($2);
        }
        n4 += $2.substring(e4), j3.addText(n4);
      }
      function h2() {
        null != N3.subLanguage ? (function() {
          if ("" === $2) return;
          let e4 = null;
          if ("string" == typeof N3.subLanguage) {
            if (!t2[N3.subLanguage]) return j3.addText($2);
            e4 = w2(N3.subLanguage, $2, true, R2[N3.subLanguage]), R2[N3.subLanguage] = e4._top;
          } else e4 = O2($2, N3.subLanguage.length ? N3.subLanguage : null);
          N3.relevance > 0 && (U2 += e4.relevance), j3.__addSublanguage(e4._emitter, e4.language);
        })() : d2(), $2 = "";
      }
      function f2(e4, t3) {
        "" !== e4 && (j3.startScope(t3), j3.addText(e4), j3.endScope());
      }
      function p2(e4, t3) {
        let n4 = 1, i2 = t3.length - 1;
        for (; n4 <= i2; ) {
          if (!e4._emit[n4]) {
            n4++;
            continue;
          }
          let i3 = S3.classNameAliases[e4[n4]] || e4[n4], r2 = t3[n4];
          i3 ? f2(r2, i3) : ($2 = r2, d2(), $2 = ""), n4++;
        }
      }
      function m3(e4, t3) {
        return e4.scope && "string" == typeof e4.scope && j3.openNode(S3.classNameAliases[e4.scope] || e4.scope), e4.beginScope && (e4.beginScope._wrap ? (f2($2, S3.classNameAliases[e4.beginScope._wrap] || e4.beginScope._wrap), $2 = "") : e4.beginScope._multi && (p2(e4.beginScope, t3), $2 = "")), N3 = Object.create(e4, { parent: { value: N3 } });
      }
      let _3 = {};
      function y3(t3, r2) {
        let o2 = r2 && r2[0];
        if ($2 += t3, null == o2) return h2(), 0;
        if ("begin" === _3.type && "end" === r2.type && _3.index === r2.index && "" === o2) {
          if ($2 += n3.slice(r2.index, r2.index + 1), !a2) {
            let t4 = Error(`0 width match regex (${e3})`);
            throw t4.languageName = e3, t4.badRule = _3.rule, t4;
          }
          return 1;
        }
        if (_3 = r2, "begin" === r2.type) {
          let e4 = r2[0], t4 = r2.rule, n4 = new i(t4);
          for (let i2 of [t4.__beforeBegin, t4["on:begin"]]) if (i2 && (i2(r2, n4), n4.isMatchIgnored)) return 0 === N3.matcher.regexIndex ? ($2 += e4[0], 1) : (X2 = true, 0);
          return t4.skip ? $2 += e4 : (t4.excludeBegin && ($2 += e4), h2(), t4.returnBegin || t4.excludeBegin || ($2 = e4)), m3(t4, r2), t4.returnBegin ? 0 : e4.length;
        }
        if ("illegal" !== r2.type || s3) {
          if ("end" === r2.type) {
            let e4 = (function(e5) {
              let t4 = e5[0], r3 = n3.substring(e5.index), o3 = (function e6(t5, n4, r4) {
                var o4;
                let s5, a3 = (o4 = t5.endRe, (s5 = o4 && o4.exec(r4)) && 0 === s5.index);
                if (a3) {
                  if (t5["on:end"]) {
                    let e7 = new i(t5);
                    t5["on:end"](n4, e7), e7.isMatchIgnored && (a3 = false);
                  }
                  if (a3) {
                    for (; t5.endsParent && t5.parent; ) t5 = t5.parent;
                    return t5;
                  }
                }
                if (t5.endsWithParent) return e6(t5.parent, n4, r4);
              })(N3, e5, r3);
              if (!o3) return G;
              let s4 = N3;
              N3.endScope && N3.endScope._wrap ? (h2(), f2(t4, N3.endScope._wrap)) : N3.endScope && N3.endScope._multi ? (h2(), p2(N3.endScope, e5)) : s4.skip ? $2 += t4 : (s4.returnEnd || s4.excludeEnd || ($2 += t4), h2(), s4.excludeEnd && ($2 = t4));
              do
                N3.scope && j3.closeNode(), N3.skip || N3.subLanguage || (U2 += N3.relevance), N3 = N3.parent;
              while (N3 !== o3.parent);
              return o3.starts && m3(o3.starts, e5), s4.returnEnd ? 0 : t4.length;
            })(r2);
            if (e4 !== G) return e4;
          }
        } else {
          let e4 = Error('Illegal lexeme "' + o2 + '" for mode "' + (N3.scope || "<unnamed>") + '"');
          throw e4.mode = N3, e4;
        }
        if ("illegal" === r2.type && "" === o2) return $2 += "\n", 1;
        if (W2 > 1e5 && W2 > 3 * r2.index) throw Error("potential infinite loop, way more iterations than matches");
        return $2 += o2, o2.length;
      }
      let S3 = M2(e3);
      if (!S3) throw D(l2.replace("{}", e3)), Error('Unknown language: "' + e3 + '"');
      let v3 = (function(e4) {
        function t3(t4, n5) {
          return RegExp(g(t4), "m" + (e4.case_insensitive ? "i" : "") + (e4.unicodeRegex ? "u" : "") + (n5 ? "g" : ""));
        }
        class n4 {
          constructor() {
            this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0;
          }
          addRule(e5, t4) {
            t4.position = this.position++, this.matchIndexes[this.matchAt] = t4, this.regexes.push([t4, e5]), this.matchAt += b(e5) + 1;
          }
          compile() {
            0 === this.regexes.length && (this.exec = () => null);
            let e5 = this.regexes.map((e6) => e6[1]);
            this.matcherRe = t3(E(e5, { joinWith: "|" }), true), this.lastIndex = 0;
          }
          exec(e5) {
            this.matcherRe.lastIndex = this.lastIndex;
            let t4 = this.matcherRe.exec(e5);
            if (!t4) return null;
            let n5 = t4.findIndex((e6, t5) => t5 > 0 && void 0 !== e6), i3 = this.matchIndexes[n5];
            return t4.splice(0, n5), Object.assign(t4, i3);
          }
        }
        class i2 {
          constructor() {
            this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0;
          }
          getMatcher(e5) {
            if (this.multiRegexes[e5]) return this.multiRegexes[e5];
            let t4 = new n4();
            return this.rules.slice(e5).forEach(([e6, n5]) => t4.addRule(e6, n5)), t4.compile(), this.multiRegexes[e5] = t4, t4;
          }
          resumingScanAtSamePosition() {
            return 0 !== this.regexIndex;
          }
          considerAll() {
            this.regexIndex = 0;
          }
          addRule(e5, t4) {
            this.rules.push([e5, t4]), "begin" === t4.type && this.count++;
          }
          exec(e5) {
            let t4 = this.getMatcher(this.regexIndex);
            t4.lastIndex = this.lastIndex;
            let n5 = t4.exec(e5);
            if (this.resumingScanAtSamePosition()) if (n5 && n5.index === this.lastIndex) ;
            else {
              let t5 = this.getMatcher(0);
              t5.lastIndex = this.lastIndex + 1, n5 = t5.exec(e5);
            }
            return n5 && (this.regexIndex += n5.position + 1, this.regexIndex === this.count && this.considerAll()), n5;
          }
        }
        if (e4.compilerExtensions || (e4.compilerExtensions = []), e4.contains && e4.contains.includes("self")) throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
        return e4.classNameAliases = o(e4.classNameAliases || {}), (function n5(r2, s4) {
          let a3;
          if (r2.isCompiled) return r2;
          [A, B, K, P].forEach((e5) => e5(r2, s4)), e4.compilerExtensions.forEach((e5) => e5(r2, s4)), r2.__beforeBegin = null, [T, I, L].forEach((e5) => e5(r2, s4)), r2.isCompiled = true;
          let l3 = null;
          return "object" == typeof r2.keywords && r2.keywords.$pattern && (r2.keywords = Object.assign({}, r2.keywords), l3 = r2.keywords.$pattern, delete r2.keywords.$pattern), l3 = l3 || /\w+/, r2.keywords && (r2.keywords = (function e5(t4, n6, i3 = "keyword") {
            let r3 = /* @__PURE__ */ Object.create(null);
            return "string" == typeof t4 ? o2(i3, t4.split(" ")) : Array.isArray(t4) ? o2(i3, t4) : Object.keys(t4).forEach(function(i4) {
              Object.assign(r3, e5(t4[i4], n6, i4));
            }), r3;
            function o2(e6, t5) {
              n6 && (t5 = t5.map((e7) => e7.toLowerCase())), t5.forEach(function(t6) {
                var n7, i4, o3;
                let s5 = t6.split("|");
                r3[s5[0]] = [e6, (n7 = s5[0], (i4 = s5[1]) ? Number(i4) : +(o3 = n7, !H.includes(o3.toLowerCase())))];
              });
            }
          })(r2.keywords, e4.case_insensitive)), r2.keywordPatternRe = t3(l3, true), s4 && (r2.begin || (r2.begin = /\B|\b/), r2.beginRe = t3(r2.begin), r2.end || r2.endsWithParent || (r2.end = /\B|\b/), r2.end && (r2.endRe = t3(r2.end)), r2.terminatorEnd = g(r2.end) || "", r2.endsWithParent && s4.terminatorEnd && (r2.terminatorEnd += (r2.end ? "|" : "") + s4.terminatorEnd)), r2.illegal && (r2.illegalRe = t3(r2.illegal)), r2.contains || (r2.contains = []), r2.contains = [].concat(...r2.contains.map(function(e5) {
            var t4;
            return ((t4 = "self" === e5 ? r2 : e5).variants && !t4.cachedVariants && (t4.cachedVariants = t4.variants.map(function(e6) {
              return o(t4, { variants: null }, e6);
            })), t4.cachedVariants) ? t4.cachedVariants : !(function e6(t5) {
              return !!t5 && (t5.endsWithParent || e6(t5.starts));
            })(t4) ? Object.isFrozen(t4) ? o(t4) : t4 : o(t4, { starts: t4.starts ? o(t4.starts) : null });
          })), r2.contains.forEach(function(e5) {
            n5(e5, r2);
          }), r2.starts && n5(r2.starts, s4), a3 = new i2(), r2.contains.forEach((e5) => a3.addRule(e5.begin, { rule: e5, type: "begin" })), r2.terminatorEnd && a3.addRule(r2.terminatorEnd, { type: "end" }), r2.illegal && a3.addRule(r2.illegal, { type: "illegal" }), r2.matcher = a3, r2;
        })(e4);
      })(S3), k3 = "", N3 = c2 || v3, R2 = {}, j3 = new x2.__emitter(x2), C3 = [];
      for (let e4 = N3; e4 !== S3; e4 = e4.parent) e4.scope && C3.unshift(e4.scope);
      C3.forEach((e4) => j3.openNode(e4));
      let $2 = "", U2 = 0, z2 = 0, W2 = 0, X2 = false;
      try {
        if (S3.__emitTokens) S3.__emitTokens(n3, j3);
        else {
          for (N3.matcher.considerAll(); ; ) {
            W2++, X2 ? X2 = false : N3.matcher.considerAll(), N3.matcher.lastIndex = z2;
            let e4 = N3.matcher.exec(n3);
            if (!e4) break;
            let t3 = n3.substring(z2, e4.index), i2 = y3(t3, e4);
            z2 = e4.index + i2;
          }
          y3(n3.substring(z2));
        }
        return j3.finalize(), k3 = j3.toHTML(), { language: e3, value: k3, relevance: U2, illegal: false, _emitter: j3, _top: N3 };
      } catch (t3) {
        if (t3.message && t3.message.includes("Illegal")) return { language: e3, value: r(n3), illegal: true, relevance: 0, _illegalBy: { message: t3.message, index: z2, context: n3.slice(z2 - 100, z2 + 100), mode: t3.mode, resultSoFar: k3 }, _emitter: j3 };
        if (a2) return { language: e3, value: r(n3), illegal: false, relevance: 0, errorRaised: t3, _emitter: j3, _top: N3 };
        throw t3;
      }
    }
    function O2(e3, n3) {
      let i2;
      n3 = n3 || x2.languages || Object.keys(t2);
      let o2 = ((i2 = { value: r(e3), illegal: false, relevance: 0, _top: m2, _emitter: new x2.__emitter(x2) })._emitter.addText(e3), i2), s3 = n3.filter(M2).filter(j2).map((t3) => w2(t3, e3, false));
      s3.unshift(o2);
      let [a3, l3] = s3.sort((e4, t3) => {
        if (e4.relevance !== t3.relevance) return t3.relevance - e4.relevance;
        if (e4.language && t3.language) {
          if (M2(e4.language).supersetOf === t3.language) return 1;
          else if (M2(t3.language).supersetOf === e4.language) return -1;
        }
        return 0;
      });
      return a3.secondBest = l3, a3;
    }
    function S2(e3) {
      var t3;
      let i2, r2 = (function(e4) {
        let t4 = e4.className + " ";
        t4 += e4.parentNode ? e4.parentNode.className : "";
        let n3 = x2.languageDetectRe.exec(t4);
        if (n3) {
          let t5 = M2(n3[1]);
          return t5 || ($(l2.replace("{}", n3[1])), $("Falling back to no-highlight mode for this block.", e4)), t5 ? n3[1] : "no-highlight";
        }
        return t4.split(/\s+/).find((e5) => _2(e5) || M2(e5));
      })(e3);
      if (_2(r2)) return;
      if (C2("before:highlightElement", { el: e3, language: r2 }), e3.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", e3);
      if (e3.children.length > 0 && (x2.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(e3)), x2.throwUnescapedHTML)) throw new X("One of your code blocks includes unescaped HTML.", e3.innerHTML);
      let o2 = e3.textContent, s3 = r2 ? y2(o2, { language: r2, ignoreIllegals: true }) : O2(o2);
      e3.innerHTML = s3.value, e3.dataset.highlighted = "yes", t3 = s3.language, i2 = r2 && n2[r2] || t3, e3.classList.add("hljs"), e3.classList.add(`language-${i2}`), e3.result = { language: s3.language, re: s3.relevance, relevance: s3.relevance }, s3.secondBest && (e3.secondBest = { language: s3.secondBest.language, relevance: s3.secondBest.relevance }), C2("after:highlightElement", { el: e3, result: s3, text: o2 });
    }
    let v2 = false;
    function k2() {
      if ("loading" === document.readyState) {
        v2 || window.addEventListener("DOMContentLoaded", function() {
          k2();
        }, false), v2 = true;
        return;
      }
      document.querySelectorAll(x2.cssSelector).forEach(S2);
    }
    function M2(e3) {
      return t2[e3 = (e3 || "").toLowerCase()] || t2[n2[e3]];
    }
    function N2(e3, { languageName: t3 }) {
      "string" == typeof e3 && (e3 = [e3]), e3.forEach((e4) => {
        n2[e4.toLowerCase()] = t3;
      });
    }
    function j2(e3) {
      let t3 = M2(e3);
      return t3 && !t3.disableAutodetect;
    }
    function C2(e3, t3) {
      s2.forEach(function(n3) {
        n3[e3] && n3[e3](t3);
      });
    }
    for (let i2 in Object.assign(e2, { highlight: y2, highlightAuto: O2, highlightAll: k2, highlightElement: S2, highlightBlock: function(e3) {
      return U("10.7.0", "highlightBlock will be removed entirely in v12.0"), U("10.7.0", "Please use highlightElement now."), S2(e3);
    }, configure: function(e3) {
      x2 = o(x2, e3);
    }, initHighlighting: () => {
      k2(), U("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
    }, initHighlightingOnLoad: function() {
      k2(), U("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
    }, registerLanguage: function(n3, i3) {
      let r2 = null;
      try {
        r2 = i3(e2);
      } catch (e3) {
        if (D("Language definition for '{}' could not be registered.".replace("{}", n3)), a2) D(e3);
        else throw e3;
        r2 = m2;
      }
      r2.name || (r2.name = n3), t2[n3] = r2, r2.rawDefinition = i3.bind(null, e2), r2.aliases && N2(r2.aliases, { languageName: n3 });
    }, unregisterLanguage: function(e3) {
      for (let i3 of (delete t2[e3], Object.keys(n2))) n2[i3] === e3 && delete n2[i3];
    }, listLanguages: function() {
      return Object.keys(t2);
    }, getLanguage: M2, registerAliases: N2, autoDetection: j2, inherit: o, addPlugin: function(e3) {
      var t3;
      (t3 = e3)["before:highlightBlock"] && !t3["before:highlightElement"] && (t3["before:highlightElement"] = (e4) => {
        t3["before:highlightBlock"](Object.assign({ block: e4.el }, e4));
      }), t3["after:highlightBlock"] && !t3["after:highlightElement"] && (t3["after:highlightElement"] = (e4) => {
        t3["after:highlightBlock"](Object.assign({ block: e4.el }, e4));
      }), s2.push(e3);
    }, removePlugin: function(e3) {
      let t3 = s2.indexOf(e3);
      -1 !== t3 && s2.splice(t3, 1);
    } }), e2.debugMode = function() {
      a2 = false;
    }, e2.safeMode = function() {
      a2 = true;
    }, e2.versionString = "11.11.1", e2.regex = { concat: f, lookahead: u, either: p, optional: h, anyNumberOfTimes: d }, R) "object" == typeof R[i2] && (function e3(t3) {
      return t3 instanceof Map ? t3.clear = t3.delete = t3.set = function() {
        throw Error("map is read-only");
      } : t3 instanceof Set && (t3.add = t3.clear = t3.delete = function() {
        throw Error("set is read-only");
      }), Object.freeze(t3), Object.getOwnPropertyNames(t3).forEach((n3) => {
        let i3 = t3[n3], r2 = typeof i3;
        "object" !== r2 && "function" !== r2 || Object.isFrozen(i3) || e3(i3);
      }), t3;
    })(R[i2]);
    return Object.assign(e2, R), e2;
  }, Z = F({});
  Z.newInstance = () => F({}), t.exports = Z, Z.HighlightJS = Z, Z.default = Z;
}]);
