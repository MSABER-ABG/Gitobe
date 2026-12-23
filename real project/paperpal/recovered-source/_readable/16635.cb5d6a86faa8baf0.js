"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[16635], { 16635: (e, t, r) => {
  function n() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  r.d(t, { JG: () => ea, xI: () => eg });
  var s = n(), l = { exec: () => null };
  function i(e2, t2 = "") {
    let r2 = "string" == typeof e2 ? e2 : e2.source, n2 = { replace: (e3, t3) => {
      let s2 = "string" == typeof t3 ? t3 : t3.source;
      return s2 = s2.replace(a.caret, "$1"), r2 = r2.replace(e3, s2), n2;
    }, getRegex: () => new RegExp(r2, t2) };
    return n2;
  }
  var a = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceTabs: /^\t+/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] /, listReplaceTask: /^\[[ xX]\] +/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (e2) => RegExp(`^( {0,3}${e2})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}#`), htmlBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}<(?:[a-z].*>|!--)`, "i") }, o = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, c = /(?:[*+-]|\d{1,9}[.)])/, h = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, p = i(h).replace(/bull/g, c).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), u = i(h).replace(/bull/g, c).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), g = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, k = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, d = i(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", k).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), f = i(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, c).getRegex(), x = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", b = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, m = i("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", b).replace("tag", x).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), w = i(g).replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", x).getRegex(), y = { blockquote: i(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", w).getRegex(), code: /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, def: d, fences: /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, heading: /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, hr: o, html: m, lheading: p, list: f, newline: /^(?:[ \t]*(?:\n|$))+/, paragraph: w, table: l, text: /^[^\n]+/ }, $ = i("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", x).getRegex(), S = { ...y, lheading: u, table: $, paragraph: i(g).replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", $).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", x).getRegex() }, R = { ...y, html: i(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", b).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: l, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: i(g).replace("hr", o).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", p).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() }, z = /^( {2,}|\\)\n(?!\s*$)/, T = /[\p{P}\p{S}]/u, A = /[\s\p{P}\p{S}]/u, _ = /[^\s\p{P}\p{S}]/u, P = i(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, A).getRegex(), I = /(?!~)[\p{P}\p{S}]/u, C = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, L = i(C, "u").replace(/punct/g, T).getRegex(), E = i(C, "u").replace(/punct/g, I).getRegex(), B = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", q = i(B, "gu").replace(/notPunctSpace/g, _).replace(/punctSpace/g, A).replace(/punct/g, T).getRegex(), v = i(B, "gu").replace(/notPunctSpace/g, /(?:[^\s\p{P}\p{S}]|~)/u).replace(/punctSpace/g, /(?!~)[\s\p{P}\p{S}]/u).replace(/punct/g, I).getRegex(), Z = i("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, _).replace(/punctSpace/g, A).replace(/punct/g, T).getRegex(), D = i(/\\(punct)/, "gu").replace(/punct/g, T).getRegex(), N = i(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), M = i(b).replace("(?:-->|$)", "-->").getRegex(), Q = i("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", M).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), O = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`[^`]*`|[^\[\]\\`])*?/, j = i(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", O).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), G = i(/^!?\[(label)\]\[(ref)\]/).replace("label", O).replace("ref", k).getRegex(), H = i(/^!?\[(ref)\](?:\[\])?/).replace("ref", k).getRegex(), W = i("reflink|nolink(?!\\()", "g").replace("reflink", G).replace("nolink", H).getRegex(), X = { _backpedal: l, anyPunctuation: D, autolink: N, blockSkip: /\[[^\[\]]*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)|`[^`]*?`|<(?! )[^<>]*?>/g, br: z, code: /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, del: l, emStrongLDelim: L, emStrongRDelimAst: q, emStrongRDelimUnd: Z, escape: /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, link: j, nolink: H, punctuation: P, reflink: G, reflinkSearch: W, tag: Q, text: /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, url: l }, F = { ...X, link: i(/^!?\[(label)\]\((.*?)\)/).replace("label", O).getRegex(), reflink: i(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", O).getRegex() }, U = { ...X, emStrongRDelimAst: v, emStrongLDelim: E, url: i(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/ }, J = { ...U, br: i(z).replace("{2,}", "*").getRegex(), text: i(U.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, K = { normal: y, gfm: S, pedantic: R }, V = { normal: X, gfm: U, breaks: J, pedantic: F }, Y = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, ee = (e2) => Y[e2];
  function et(e2, t2) {
    if (t2) {
      if (a.escapeTest.test(e2)) return e2.replace(a.escapeReplace, ee);
    } else if (a.escapeTestNoEncode.test(e2)) return e2.replace(a.escapeReplaceNoEncode, ee);
    return e2;
  }
  function er(e2) {
    try {
      e2 = encodeURI(e2).replace(a.percentDecode, "%");
    } catch {
      return null;
    }
    return e2;
  }
  function en(e2, t2) {
    let r2 = e2.replace(a.findPipe, (e3, t3, r3) => {
      let n3 = false, s2 = t3;
      for (; --s2 >= 0 && "\\" === r3[s2]; ) n3 = !n3;
      return n3 ? "|" : " |";
    }).split(a.splitPipe), n2 = 0;
    if (r2[0].trim() || r2.shift(), r2.length > 0 && !r2.at(-1)?.trim() && r2.pop(), t2) if (r2.length > t2) r2.splice(t2);
    else for (; r2.length < t2; ) r2.push("");
    for (; n2 < r2.length; n2++) r2[n2] = r2[n2].trim().replace(a.slashPipe, "|");
    return r2;
  }
  function es(e2, t2, r2) {
    let n2 = e2.length;
    if (0 === n2) return "";
    let s2 = 0;
    for (; s2 < n2; ) {
      let l2 = e2.charAt(n2 - s2 - 1);
      if (l2 !== t2 || r2) if (l2 !== t2 && r2) s2++;
      else break;
      else s2++;
    }
    return e2.slice(0, n2 - s2);
  }
  function el(e2, t2, r2, n2, s2) {
    let l2 = t2.href, i2 = t2.title || null, a2 = e2[1].replace(s2.other.outputLinkReplace, "$1");
    n2.state.inLink = true;
    let o2 = { type: "!" === e2[0].charAt(0) ? "image" : "link", raw: r2, href: l2, title: i2, text: a2, tokens: n2.inlineTokens(a2) };
    return n2.state.inLink = false, o2;
  }
  var ei = class {
    options;
    rules;
    lexer;
    constructor(e2) {
      this.options = e2 || s;
    }
    space(e2) {
      let t2 = this.rules.block.newline.exec(e2);
      if (t2 && t2[0].length > 0) return { type: "space", raw: t2[0] };
    }
    code(e2) {
      let t2 = this.rules.block.code.exec(e2);
      if (t2) {
        let e3 = t2[0].replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: t2[0], codeBlockStyle: "indented", text: this.options.pedantic ? e3 : es(e3, `
`) };
      }
    }
    fences(e2) {
      let t2 = this.rules.block.fences.exec(e2);
      if (t2) {
        let e3 = t2[0], r2 = (function(e4, t3, r3) {
          let n2 = e4.match(r3.other.indentCodeCompensation);
          if (null === n2) return t3;
          let s2 = n2[1];
          return t3.split(`
`).map((e5) => {
            let t4 = e5.match(r3.other.beginningSpace);
            if (null === t4) return e5;
            let [n3] = t4;
            return n3.length >= s2.length ? e5.slice(s2.length) : e5;
          }).join(`
`);
        })(e3, t2[3] || "", this.rules);
        return { type: "code", raw: e3, lang: t2[2] ? t2[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t2[2], text: r2 };
      }
    }
    heading(e2) {
      let t2 = this.rules.block.heading.exec(e2);
      if (t2) {
        let e3 = t2[2].trim();
        if (this.rules.other.endingHash.test(e3)) {
          let t3 = es(e3, "#");
          (this.options.pedantic || !t3 || this.rules.other.endingSpaceChar.test(t3)) && (e3 = t3.trim());
        }
        return { type: "heading", raw: t2[0], depth: t2[1].length, text: e3, tokens: this.lexer.inline(e3) };
      }
    }
    hr(e2) {
      let t2 = this.rules.block.hr.exec(e2);
      if (t2) return { type: "hr", raw: es(t2[0], `
`) };
    }
    blockquote(e2) {
      let t2 = this.rules.block.blockquote.exec(e2);
      if (t2) {
        let e3 = es(t2[0], `
`).split(`
`), r2 = "", n2 = "", s2 = [];
        for (; e3.length > 0; ) {
          let t3 = false, l2 = [], i2;
          for (i2 = 0; i2 < e3.length; i2++) if (this.rules.other.blockquoteStart.test(e3[i2])) l2.push(e3[i2]), t3 = true;
          else if (t3) break;
          else l2.push(e3[i2]);
          e3 = e3.slice(i2);
          let a2 = l2.join(`
`), o2 = a2.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
          r2 = r2 ? `${r2}
${a2}` : a2, n2 = n2 ? `${n2}
${o2}` : o2;
          let c2 = this.lexer.state.top;
          if (this.lexer.state.top = true, this.lexer.blockTokens(o2, s2, true), this.lexer.state.top = c2, 0 === e3.length) break;
          let h2 = s2.at(-1);
          if (h2?.type === "code") break;
          if (h2?.type === "blockquote") {
            let t4 = h2.raw + `
` + e3.join(`
`), l3 = this.blockquote(t4);
            s2[s2.length - 1] = l3, r2 = r2.substring(0, r2.length - h2.raw.length) + l3.raw, n2 = n2.substring(0, n2.length - h2.text.length) + l3.text;
            break;
          }
          if (h2?.type === "list") {
            let t4 = h2.raw + `
` + e3.join(`
`), l3 = this.list(t4);
            s2[s2.length - 1] = l3, r2 = r2.substring(0, r2.length - h2.raw.length) + l3.raw, n2 = n2.substring(0, n2.length - h2.raw.length) + l3.raw, e3 = t4.substring(s2.at(-1).raw.length).split(`
`);
            continue;
          }
        }
        return { type: "blockquote", raw: r2, tokens: s2, text: n2 };
      }
    }
    list(e2) {
      let t2 = this.rules.block.list.exec(e2);
      if (t2) {
        let r2 = t2[1].trim(), n2 = r2.length > 1, s2 = { type: "list", raw: "", ordered: n2, start: n2 ? +r2.slice(0, -1) : "", loose: false, items: [] };
        r2 = n2 ? `\\d{1,9}\\${r2.slice(-1)}` : `\\${r2}`, this.options.pedantic && (r2 = n2 ? r2 : "[*+-]");
        let l2 = this.rules.other.listItemRegex(r2), i2 = false;
        for (; e2; ) {
          let r3 = false, n3 = "", a3 = "";
          if (!(t2 = l2.exec(e2)) || this.rules.block.hr.test(e2)) break;
          n3 = t2[0], e2 = e2.substring(n3.length);
          let o2 = t2[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (e3) => " ".repeat(3 * e3.length)), c2 = e2.split(`
`, 1)[0], h2 = !o2.trim(), p2 = 0;
          if (this.options.pedantic ? (p2 = 2, a3 = o2.trimStart()) : h2 ? p2 = t2[1].length + 1 : (p2 = (p2 = t2[2].search(this.rules.other.nonSpaceChar)) > 4 ? 1 : p2, a3 = o2.slice(p2), p2 += t2[1].length), h2 && this.rules.other.blankLine.test(c2) && (n3 += c2 + `
`, e2 = e2.substring(c2.length + 1), r3 = true), !r3) {
            let t3 = this.rules.other.nextBulletRegex(p2), r4 = this.rules.other.hrRegex(p2), s3 = this.rules.other.fencesBeginRegex(p2), l3 = this.rules.other.headingBeginRegex(p2), i3 = this.rules.other.htmlBeginRegex(p2);
            for (; e2; ) {
              let u3 = e2.split(`
`, 1)[0], g3;
              if (c2 = u3, g3 = this.options.pedantic ? c2 = c2.replace(this.rules.other.listReplaceNesting, "  ") : c2.replace(this.rules.other.tabCharGlobal, "    "), s3.test(c2) || l3.test(c2) || i3.test(c2) || t3.test(c2) || r4.test(c2)) break;
              if (g3.search(this.rules.other.nonSpaceChar) >= p2 || !c2.trim()) a3 += `
` + g3.slice(p2);
              else {
                if (h2 || o2.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || s3.test(o2) || l3.test(o2) || r4.test(o2)) break;
                a3 += `
` + c2;
              }
              h2 || c2.trim() || (h2 = true), n3 += u3 + `
`, e2 = e2.substring(u3.length + 1), o2 = g3.slice(p2);
            }
          }
          s2.loose || (i2 ? s2.loose = true : this.rules.other.doubleBlankLine.test(n3) && (i2 = true));
          let u2 = null, g2;
          this.options.gfm && (u2 = this.rules.other.listIsTask.exec(a3)) && (g2 = "[ ] " !== u2[0], a3 = a3.replace(this.rules.other.listReplaceTask, "")), s2.items.push({ type: "list_item", raw: n3, task: !!u2, checked: g2, loose: false, text: a3, tokens: [] }), s2.raw += n3;
        }
        let a2 = s2.items.at(-1);
        if (!a2) return;
        a2.raw = a2.raw.trimEnd(), a2.text = a2.text.trimEnd(), s2.raw = s2.raw.trimEnd();
        for (let e3 = 0; e3 < s2.items.length; e3++) if (this.lexer.state.top = false, s2.items[e3].tokens = this.lexer.blockTokens(s2.items[e3].text, []), !s2.loose) {
          let t3 = s2.items[e3].tokens.filter((e4) => "space" === e4.type);
          s2.loose = t3.length > 0 && t3.some((e4) => this.rules.other.anyLine.test(e4.raw));
        }
        if (s2.loose) for (let e3 = 0; e3 < s2.items.length; e3++) s2.items[e3].loose = true;
        return s2;
      }
    }
    html(e2) {
      let t2 = this.rules.block.html.exec(e2);
      if (t2) return { type: "html", block: true, raw: t2[0], pre: "pre" === t2[1] || "script" === t2[1] || "style" === t2[1], text: t2[0] };
    }
    def(e2) {
      let t2 = this.rules.block.def.exec(e2);
      if (t2) {
        let e3 = t2[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r2 = t2[2] ? t2[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", n2 = t2[3] ? t2[3].substring(1, t2[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t2[3];
        return { type: "def", tag: e3, raw: t2[0], href: r2, title: n2 };
      }
    }
    table(e2) {
      let t2 = this.rules.block.table.exec(e2);
      if (!t2 || !this.rules.other.tableDelimiter.test(t2[2])) return;
      let r2 = en(t2[1]), n2 = t2[2].replace(this.rules.other.tableAlignChars, "").split("|"), s2 = t2[3]?.trim() ? t2[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], l2 = { type: "table", raw: t2[0], header: [], align: [], rows: [] };
      if (r2.length === n2.length) {
        for (let e3 of n2) this.rules.other.tableAlignRight.test(e3) ? l2.align.push("right") : this.rules.other.tableAlignCenter.test(e3) ? l2.align.push("center") : this.rules.other.tableAlignLeft.test(e3) ? l2.align.push("left") : l2.align.push(null);
        for (let e3 = 0; e3 < r2.length; e3++) l2.header.push({ text: r2[e3], tokens: this.lexer.inline(r2[e3]), header: true, align: l2.align[e3] });
        for (let e3 of s2) l2.rows.push(en(e3, l2.header.length).map((e4, t3) => ({ text: e4, tokens: this.lexer.inline(e4), header: false, align: l2.align[t3] })));
        return l2;
      }
    }
    lheading(e2) {
      let t2 = this.rules.block.lheading.exec(e2);
      if (t2) return { type: "heading", raw: t2[0], depth: "=" === t2[2].charAt(0) ? 1 : 2, text: t2[1], tokens: this.lexer.inline(t2[1]) };
    }
    paragraph(e2) {
      let t2 = this.rules.block.paragraph.exec(e2);
      if (t2) {
        let e3 = t2[1].charAt(t2[1].length - 1) === `
` ? t2[1].slice(0, -1) : t2[1];
        return { type: "paragraph", raw: t2[0], text: e3, tokens: this.lexer.inline(e3) };
      }
    }
    text(e2) {
      let t2 = this.rules.block.text.exec(e2);
      if (t2) return { type: "text", raw: t2[0], text: t2[0], tokens: this.lexer.inline(t2[0]) };
    }
    escape(e2) {
      let t2 = this.rules.inline.escape.exec(e2);
      if (t2) return { type: "escape", raw: t2[0], text: t2[1] };
    }
    tag(e2) {
      let t2 = this.rules.inline.tag.exec(e2);
      if (t2) return !this.lexer.state.inLink && this.rules.other.startATag.test(t2[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t2[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t2[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t2[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t2[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t2[0] };
    }
    link(e2) {
      let t2 = this.rules.inline.link.exec(e2);
      if (t2) {
        let e3 = t2[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e3)) {
          if (!this.rules.other.endAngleBracket.test(e3)) return;
          let t3 = es(e3.slice(0, -1), "\\");
          if ((e3.length - t3.length) % 2 == 0) return;
        } else {
          let e4 = (function(e5, t3) {
            if (-1 === e5.indexOf(")")) return -1;
            let r3 = 0;
            for (let n3 = 0; n3 < e5.length; n3++) if ("\\" === e5[n3]) n3++;
            else if ("(" === e5[n3]) r3++;
            else if (e5[n3] === t3[1] && --r3 < 0) return n3;
            return r3 > 0 ? -2 : -1;
          })(t2[2], "()");
          if (-2 === e4) return;
          if (e4 > -1) {
            let r3 = (0 === t2[0].indexOf("!") ? 5 : 4) + t2[1].length + e4;
            t2[2] = t2[2].substring(0, e4), t2[0] = t2[0].substring(0, r3).trim(), t2[3] = "";
          }
        }
        let r2 = t2[2], n2 = "";
        if (this.options.pedantic) {
          let e4 = this.rules.other.pedanticHrefTitle.exec(r2);
          e4 && (r2 = e4[1], n2 = e4[3]);
        } else n2 = t2[3] ? t2[3].slice(1, -1) : "";
        return r2 = r2.trim(), this.rules.other.startAngleBracket.test(r2) && (r2 = this.options.pedantic && !this.rules.other.endAngleBracket.test(e3) ? r2.slice(1) : r2.slice(1, -1)), el(t2, { href: r2 && r2.replace(this.rules.inline.anyPunctuation, "$1"), title: n2 && n2.replace(this.rules.inline.anyPunctuation, "$1") }, t2[0], this.lexer, this.rules);
      }
    }
    reflink(e2, t2) {
      let r2;
      if ((r2 = this.rules.inline.reflink.exec(e2)) || (r2 = this.rules.inline.nolink.exec(e2))) {
        let e3 = t2[(r2[2] || r2[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
        if (!e3) {
          let e4 = r2[0].charAt(0);
          return { type: "text", raw: e4, text: e4 };
        }
        return el(r2, e3, r2[0], this.lexer, this.rules);
      }
    }
    emStrong(e2, t2, r2 = "") {
      let n2 = this.rules.inline.emStrongLDelim.exec(e2);
      if (!(!n2 || n2[3] && r2.match(this.rules.other.unicodeAlphaNumeric)) && (!(n2[1] || n2[2]) || !r2 || this.rules.inline.punctuation.exec(r2))) {
        let r3 = [...n2[0]].length - 1, s2, l2, i2 = r3, a2 = 0, o2 = "*" === n2[0][0] ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (o2.lastIndex = 0, t2 = t2.slice(-1 * e2.length + r3); null != (n2 = o2.exec(t2)); ) {
          if (!(s2 = n2[1] || n2[2] || n2[3] || n2[4] || n2[5] || n2[6])) continue;
          if (l2 = [...s2].length, n2[3] || n2[4]) {
            i2 += l2;
            continue;
          }
          if ((n2[5] || n2[6]) && r3 % 3 && !((r3 + l2) % 3)) {
            a2 += l2;
            continue;
          }
          if ((i2 -= l2) > 0) continue;
          l2 = Math.min(l2, l2 + i2 + a2);
          let t3 = [...n2[0]][0].length, o3 = e2.slice(0, r3 + n2.index + t3 + l2);
          if (Math.min(r3, l2) % 2) {
            let e3 = o3.slice(1, -1);
            return { type: "em", raw: o3, text: e3, tokens: this.lexer.inlineTokens(e3) };
          }
          let c2 = o3.slice(2, -2);
          return { type: "strong", raw: o3, text: c2, tokens: this.lexer.inlineTokens(c2) };
        }
      }
    }
    codespan(e2) {
      let t2 = this.rules.inline.code.exec(e2);
      if (t2) {
        let e3 = t2[2].replace(this.rules.other.newLineCharGlobal, " "), r2 = this.rules.other.nonSpaceChar.test(e3), n2 = this.rules.other.startingSpaceChar.test(e3) && this.rules.other.endingSpaceChar.test(e3);
        return r2 && n2 && (e3 = e3.substring(1, e3.length - 1)), { type: "codespan", raw: t2[0], text: e3 };
      }
    }
    br(e2) {
      let t2 = this.rules.inline.br.exec(e2);
      if (t2) return { type: "br", raw: t2[0] };
    }
    del(e2) {
      let t2 = this.rules.inline.del.exec(e2);
      if (t2) return { type: "del", raw: t2[0], text: t2[2], tokens: this.lexer.inlineTokens(t2[2]) };
    }
    autolink(e2) {
      let t2 = this.rules.inline.autolink.exec(e2);
      if (t2) {
        let e3, r2;
        return r2 = "@" === t2[2] ? "mailto:" + (e3 = t2[1]) : e3 = t2[1], { type: "link", raw: t2[0], text: e3, href: r2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    url(e2) {
      let t2;
      if (t2 = this.rules.inline.url.exec(e2)) {
        let e3, r2;
        if ("@" === t2[2]) r2 = "mailto:" + (e3 = t2[0]);
        else {
          let n2;
          do
            n2 = t2[0], t2[0] = this.rules.inline._backpedal.exec(t2[0])?.[0] ?? "";
          while (n2 !== t2[0]);
          e3 = t2[0], r2 = "www." === t2[1] ? "http://" + t2[0] : t2[0];
        }
        return { type: "link", raw: t2[0], text: e3, href: r2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    inlineText(e2) {
      let t2 = this.rules.inline.text.exec(e2);
      if (t2) {
        let e3 = this.lexer.state.inRawBlock;
        return { type: "text", raw: t2[0], text: t2[0], escaped: e3 };
      }
    }
  }, ea = class e2 {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(e3) {
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e3 || s, this.options.tokenizer = this.options.tokenizer || new ei(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, top: true };
      let t2 = { other: a, block: K.normal, inline: V.normal };
      this.options.pedantic ? (t2.block = K.pedantic, t2.inline = V.pedantic) : this.options.gfm && (t2.block = K.gfm, this.options.breaks ? t2.inline = V.breaks : t2.inline = V.gfm), this.tokenizer.rules = t2;
    }
    static get rules() {
      return { block: K, inline: V };
    }
    static lex(t2, r2) {
      return new e2(r2).lex(t2);
    }
    static lexInline(t2, r2) {
      return new e2(r2).inlineTokens(t2);
    }
    lex(e3) {
      e3 = e3.replace(a.carriageReturn, `
`), this.blockTokens(e3, this.tokens);
      for (let e4 = 0; e4 < this.inlineQueue.length; e4++) {
        let t2 = this.inlineQueue[e4];
        this.inlineTokens(t2.src, t2.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e3, t2 = [], r2 = false) {
      for (this.options.pedantic && (e3 = e3.replace(a.tabCharGlobal, "    ").replace(a.spaceLine, "")); e3; ) {
        let n2;
        if (this.options.extensions?.block?.some((r3) => !!(n2 = r3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(n2.raw.length), t2.push(n2), true))) continue;
        if (n2 = this.tokenizer.space(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          1 === n2.raw.length && void 0 !== r3 ? r3.raw += `
` : t2.push(n2);
          continue;
        }
        if (n2 = this.tokenizer.code(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "paragraph" || r3?.type === "text" ? (r3.raw += (r3.raw.endsWith(`
`) ? "" : `
`) + n2.raw, r3.text += `
` + n2.text, this.inlineQueue.at(-1).src = r3.text) : t2.push(n2);
          continue;
        }
        if ((n2 = this.tokenizer.fences(e3)) || (n2 = this.tokenizer.heading(e3)) || (n2 = this.tokenizer.hr(e3)) || (n2 = this.tokenizer.blockquote(e3)) || (n2 = this.tokenizer.list(e3)) || (n2 = this.tokenizer.html(e3))) {
          e3 = e3.substring(n2.raw.length), t2.push(n2);
          continue;
        }
        if (n2 = this.tokenizer.def(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "paragraph" || r3?.type === "text" ? (r3.raw += (r3.raw.endsWith(`
`) ? "" : `
`) + n2.raw, r3.text += `
` + n2.raw, this.inlineQueue.at(-1).src = r3.text) : this.tokens.links[n2.tag] || (this.tokens.links[n2.tag] = { href: n2.href, title: n2.title }, t2.push(n2));
          continue;
        }
        if ((n2 = this.tokenizer.table(e3)) || (n2 = this.tokenizer.lheading(e3))) {
          e3 = e3.substring(n2.raw.length), t2.push(n2);
          continue;
        }
        let s2 = e3;
        if (this.options.extensions?.startBlock) {
          let t3 = 1 / 0, r3 = e3.slice(1), n3;
          this.options.extensions.startBlock.forEach((e4) => {
            "number" == typeof (n3 = e4.call({ lexer: this }, r3)) && n3 >= 0 && (t3 = Math.min(t3, n3));
          }), t3 < 1 / 0 && t3 >= 0 && (s2 = e3.substring(0, t3 + 1));
        }
        if (this.state.top && (n2 = this.tokenizer.paragraph(s2))) {
          let l2 = t2.at(-1);
          r2 && l2?.type === "paragraph" ? (l2.raw += (l2.raw.endsWith(`
`) ? "" : `
`) + n2.raw, l2.text += `
` + n2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = l2.text) : t2.push(n2), r2 = s2.length !== e3.length, e3 = e3.substring(n2.raw.length);
          continue;
        }
        if (n2 = this.tokenizer.text(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "text" ? (r3.raw += (r3.raw.endsWith(`
`) ? "" : `
`) + n2.raw, r3.text += `
` + n2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = r3.text) : t2.push(n2);
          continue;
        }
        if (e3) {
          let t3 = "Infinite loop on byte: " + e3.charCodeAt(0);
          if (this.options.silent) {
            console.error(t3);
            break;
          }
          throw Error(t3);
        }
      }
      return this.state.top = true, t2;
    }
    inline(e3, t2 = []) {
      return this.inlineQueue.push({ src: e3, tokens: t2 }), t2;
    }
    inlineTokens(e3, t2 = []) {
      let r2 = e3, n2 = null;
      if (this.tokens.links) {
        let e4 = Object.keys(this.tokens.links);
        if (e4.length > 0) for (; null != (n2 = this.tokenizer.rules.inline.reflinkSearch.exec(r2)); ) e4.includes(n2[0].slice(n2[0].lastIndexOf("[") + 1, -1)) && (r2 = r2.slice(0, n2.index) + "[" + "a".repeat(n2[0].length - 2) + "]" + r2.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; null != (n2 = this.tokenizer.rules.inline.anyPunctuation.exec(r2)); ) r2 = r2.slice(0, n2.index) + "++" + r2.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; null != (n2 = this.tokenizer.rules.inline.blockSkip.exec(r2)); ) r2 = r2.slice(0, n2.index) + "[" + "a".repeat(n2[0].length - 2) + "]" + r2.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      let s2 = false, l2 = "";
      for (; e3; ) {
        let n3;
        if (s2 || (l2 = ""), s2 = false, this.options.extensions?.inline?.some((r3) => !!(n3 = r3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(n3.raw.length), t2.push(n3), true))) continue;
        if ((n3 = this.tokenizer.escape(e3)) || (n3 = this.tokenizer.tag(e3)) || (n3 = this.tokenizer.link(e3))) {
          e3 = e3.substring(n3.raw.length), t2.push(n3);
          continue;
        }
        if (n3 = this.tokenizer.reflink(e3, this.tokens.links)) {
          e3 = e3.substring(n3.raw.length);
          let r3 = t2.at(-1);
          "text" === n3.type && r3?.type === "text" ? (r3.raw += n3.raw, r3.text += n3.text) : t2.push(n3);
          continue;
        }
        if ((n3 = this.tokenizer.emStrong(e3, r2, l2)) || (n3 = this.tokenizer.codespan(e3)) || (n3 = this.tokenizer.br(e3)) || (n3 = this.tokenizer.del(e3)) || (n3 = this.tokenizer.autolink(e3)) || !this.state.inLink && (n3 = this.tokenizer.url(e3))) {
          e3 = e3.substring(n3.raw.length), t2.push(n3);
          continue;
        }
        let i2 = e3;
        if (this.options.extensions?.startInline) {
          let t3 = 1 / 0, r3 = e3.slice(1), n4;
          this.options.extensions.startInline.forEach((e4) => {
            "number" == typeof (n4 = e4.call({ lexer: this }, r3)) && n4 >= 0 && (t3 = Math.min(t3, n4));
          }), t3 < 1 / 0 && t3 >= 0 && (i2 = e3.substring(0, t3 + 1));
        }
        if (n3 = this.tokenizer.inlineText(i2)) {
          e3 = e3.substring(n3.raw.length), "_" !== n3.raw.slice(-1) && (l2 = n3.raw.slice(-1)), s2 = true;
          let r3 = t2.at(-1);
          r3?.type === "text" ? (r3.raw += n3.raw, r3.text += n3.text) : t2.push(n3);
          continue;
        }
        if (e3) {
          let t3 = "Infinite loop on byte: " + e3.charCodeAt(0);
          if (this.options.silent) {
            console.error(t3);
            break;
          }
          throw Error(t3);
        }
      }
      return t2;
    }
  }, eo = class {
    options;
    parser;
    constructor(e2) {
      this.options = e2 || s;
    }
    space(e2) {
      return "";
    }
    code({ text: e2, lang: t2, escaped: r2 }) {
      let n2 = (t2 || "").match(a.notSpaceStart)?.[0], s2 = e2.replace(a.endingNewline, "") + `
`;
      return n2 ? '<pre><code class="language-' + et(n2) + '">' + (r2 ? s2 : et(s2, true)) + `</code></pre>
` : "<pre><code>" + (r2 ? s2 : et(s2, true)) + `</code></pre>
`;
    }
    blockquote({ tokens: e2 }) {
      return `<blockquote>
${this.parser.parse(e2)}</blockquote>
`;
    }
    html({ text: e2 }) {
      return e2;
    }
    def(e2) {
      return "";
    }
    heading({ tokens: e2, depth: t2 }) {
      return `<h${t2}>${this.parser.parseInline(e2)}</h${t2}>
`;
    }
    hr(e2) {
      return `<hr>
`;
    }
    list(e2) {
      let t2 = e2.ordered, r2 = e2.start, n2 = "";
      for (let t3 = 0; t3 < e2.items.length; t3++) {
        let r3 = e2.items[t3];
        n2 += this.listitem(r3);
      }
      let s2 = t2 ? "ol" : "ul";
      return "<" + s2 + (t2 && 1 !== r2 ? ' start="' + r2 + '"' : "") + `>
` + n2 + "</" + s2 + `>
`;
    }
    listitem(e2) {
      let t2 = "";
      if (e2.task) {
        let r2 = this.checkbox({ checked: !!e2.checked });
        e2.loose ? e2.tokens[0]?.type === "paragraph" ? (e2.tokens[0].text = r2 + " " + e2.tokens[0].text, e2.tokens[0].tokens && e2.tokens[0].tokens.length > 0 && "text" === e2.tokens[0].tokens[0].type && (e2.tokens[0].tokens[0].text = r2 + " " + et(e2.tokens[0].tokens[0].text), e2.tokens[0].tokens[0].escaped = true)) : e2.tokens.unshift({ type: "text", raw: r2 + " ", text: r2 + " ", escaped: true }) : t2 += r2 + " ";
      }
      return t2 += this.parser.parse(e2.tokens, !!e2.loose), `<li>${t2}</li>
`;
    }
    checkbox({ checked: e2 }) {
      return "<input " + (e2 ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
    }
    paragraph({ tokens: e2 }) {
      return `<p>${this.parser.parseInline(e2)}</p>
`;
    }
    table(e2) {
      let t2 = "", r2 = "";
      for (let t3 = 0; t3 < e2.header.length; t3++) r2 += this.tablecell(e2.header[t3]);
      t2 += this.tablerow({ text: r2 });
      let n2 = "";
      for (let t3 = 0; t3 < e2.rows.length; t3++) {
        let s2 = e2.rows[t3];
        r2 = "";
        for (let e3 = 0; e3 < s2.length; e3++) r2 += this.tablecell(s2[e3]);
        n2 += this.tablerow({ text: r2 });
      }
      return n2 && (n2 = `<tbody>${n2}</tbody>`), `<table>
<thead>
` + t2 + `</thead>
` + n2 + `</table>
`;
    }
    tablerow({ text: e2 }) {
      return `<tr>
${e2}</tr>
`;
    }
    tablecell(e2) {
      let t2 = this.parser.parseInline(e2.tokens), r2 = e2.header ? "th" : "td";
      return (e2.align ? `<${r2} align="${e2.align}">` : `<${r2}>`) + t2 + `</${r2}>
`;
    }
    strong({ tokens: e2 }) {
      return `<strong>${this.parser.parseInline(e2)}</strong>`;
    }
    em({ tokens: e2 }) {
      return `<em>${this.parser.parseInline(e2)}</em>`;
    }
    codespan({ text: e2 }) {
      return `<code>${et(e2, true)}</code>`;
    }
    br(e2) {
      return "<br>";
    }
    del({ tokens: e2 }) {
      return `<del>${this.parser.parseInline(e2)}</del>`;
    }
    link({ href: e2, title: t2, tokens: r2 }) {
      let n2 = this.parser.parseInline(r2), s2 = er(e2);
      if (null === s2) return n2;
      let l2 = '<a href="' + (e2 = s2) + '"';
      return t2 && (l2 += ' title="' + et(t2) + '"'), l2 += ">" + n2 + "</a>";
    }
    image({ href: e2, title: t2, text: r2, tokens: n2 }) {
      n2 && (r2 = this.parser.parseInline(n2, this.parser.textRenderer));
      let s2 = er(e2);
      if (null === s2) return et(r2);
      e2 = s2;
      let l2 = `<img src="${e2}" alt="${r2}"`;
      return t2 && (l2 += ` title="${et(t2)}"`), l2 += ">";
    }
    text(e2) {
      return "tokens" in e2 && e2.tokens ? this.parser.parseInline(e2.tokens) : "escaped" in e2 && e2.escaped ? e2.text : et(e2.text);
    }
  }, ec = class {
    strong({ text: e2 }) {
      return e2;
    }
    em({ text: e2 }) {
      return e2;
    }
    codespan({ text: e2 }) {
      return e2;
    }
    del({ text: e2 }) {
      return e2;
    }
    html({ text: e2 }) {
      return e2;
    }
    text({ text: e2 }) {
      return e2;
    }
    link({ text: e2 }) {
      return "" + e2;
    }
    image({ text: e2 }) {
      return "" + e2;
    }
    br() {
      return "";
    }
  }, eh = class e2 {
    options;
    renderer;
    textRenderer;
    constructor(e3) {
      this.options = e3 || s, this.options.renderer = this.options.renderer || new eo(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new ec();
    }
    static parse(t2, r2) {
      return new e2(r2).parse(t2);
    }
    static parseInline(t2, r2) {
      return new e2(r2).parseInline(t2);
    }
    parse(e3, t2 = true) {
      let r2 = "";
      for (let n2 = 0; n2 < e3.length; n2++) {
        let s2 = e3[n2];
        if (this.options.extensions?.renderers?.[s2.type]) {
          let e4 = this.options.extensions.renderers[s2.type].call({ parser: this }, s2);
          if (false !== e4 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(s2.type)) {
            r2 += e4 || "";
            continue;
          }
        }
        switch (s2.type) {
          case "space":
            r2 += this.renderer.space(s2);
            continue;
          case "hr":
            r2 += this.renderer.hr(s2);
            continue;
          case "heading":
            r2 += this.renderer.heading(s2);
            continue;
          case "code":
            r2 += this.renderer.code(s2);
            continue;
          case "table":
            r2 += this.renderer.table(s2);
            continue;
          case "blockquote":
            r2 += this.renderer.blockquote(s2);
            continue;
          case "list":
            r2 += this.renderer.list(s2);
            continue;
          case "html":
            r2 += this.renderer.html(s2);
            continue;
          case "def":
            r2 += this.renderer.def(s2);
            continue;
          case "paragraph":
            r2 += this.renderer.paragraph(s2);
            continue;
          case "text": {
            let l2 = s2, i2 = this.renderer.text(l2);
            for (; n2 + 1 < e3.length && "text" === e3[n2 + 1].type; ) l2 = e3[++n2], i2 += `
` + this.renderer.text(l2);
            t2 ? r2 += this.renderer.paragraph({ type: "paragraph", raw: i2, text: i2, tokens: [{ type: "text", raw: i2, text: i2, escaped: true }] }) : r2 += i2;
            continue;
          }
          default: {
            let e4 = 'Token with "' + s2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return r2;
    }
    parseInline(e3, t2 = this.renderer) {
      let r2 = "";
      for (let n2 = 0; n2 < e3.length; n2++) {
        let s2 = e3[n2];
        if (this.options.extensions?.renderers?.[s2.type]) {
          let e4 = this.options.extensions.renderers[s2.type].call({ parser: this }, s2);
          if (false !== e4 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s2.type)) {
            r2 += e4 || "";
            continue;
          }
        }
        switch (s2.type) {
          case "escape":
          case "text":
            r2 += t2.text(s2);
            break;
          case "html":
            r2 += t2.html(s2);
            break;
          case "link":
            r2 += t2.link(s2);
            break;
          case "image":
            r2 += t2.image(s2);
            break;
          case "strong":
            r2 += t2.strong(s2);
            break;
          case "em":
            r2 += t2.em(s2);
            break;
          case "codespan":
            r2 += t2.codespan(s2);
            break;
          case "br":
            r2 += t2.br(s2);
            break;
          case "del":
            r2 += t2.del(s2);
            break;
          default: {
            let e4 = 'Token with "' + s2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return r2;
    }
  }, ep = class {
    options;
    block;
    constructor(e2) {
      this.options = e2 || s;
    }
    static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e2) {
      return e2;
    }
    postprocess(e2) {
      return e2;
    }
    processAllTokens(e2) {
      return e2;
    }
    provideLexer() {
      return this.block ? ea.lex : ea.lexInline;
    }
    provideParser() {
      return this.block ? eh.parse : eh.parseInline;
    }
  }, eu = new class {
    defaults = n();
    options = this.setOptions;
    parse = this.parseMarkdown(true);
    parseInline = this.parseMarkdown(false);
    Parser = eh;
    Renderer = eo;
    TextRenderer = ec;
    Lexer = ea;
    Tokenizer = ei;
    Hooks = ep;
    constructor(...e2) {
      this.use(...e2);
    }
    walkTokens(e2, t2) {
      let r2 = [];
      for (let n2 of e2) switch (r2 = r2.concat(t2.call(this, n2)), n2.type) {
        case "table":
          for (let e3 of n2.header) r2 = r2.concat(this.walkTokens(e3.tokens, t2));
          for (let e3 of n2.rows) for (let n3 of e3) r2 = r2.concat(this.walkTokens(n3.tokens, t2));
          break;
        case "list":
          r2 = r2.concat(this.walkTokens(n2.items, t2));
          break;
        default: {
          let e3 = n2;
          this.defaults.extensions?.childTokens?.[e3.type] ? this.defaults.extensions.childTokens[e3.type].forEach((n3) => {
            let s2 = e3[n3].flat(1 / 0);
            r2 = r2.concat(this.walkTokens(s2, t2));
          }) : e3.tokens && (r2 = r2.concat(this.walkTokens(e3.tokens, t2)));
        }
      }
      return r2;
    }
    use(...e2) {
      let t2 = this.defaults.extensions || { renderers: {}, childTokens: {} };
      return e2.forEach((e3) => {
        let r2 = { ...e3 };
        if (r2.async = this.defaults.async || r2.async || false, e3.extensions && (e3.extensions.forEach((e4) => {
          if (!e4.name) throw Error("extension name required");
          if ("renderer" in e4) {
            let r3 = t2.renderers[e4.name];
            r3 ? t2.renderers[e4.name] = function(...t3) {
              let n2 = e4.renderer.apply(this, t3);
              return false === n2 && (n2 = r3.apply(this, t3)), n2;
            } : t2.renderers[e4.name] = e4.renderer;
          }
          if ("tokenizer" in e4) {
            if (!e4.level || "block" !== e4.level && "inline" !== e4.level) throw Error("extension level must be 'block' or 'inline'");
            let r3 = t2[e4.level];
            r3 ? r3.unshift(e4.tokenizer) : t2[e4.level] = [e4.tokenizer], e4.start && ("block" === e4.level ? t2.startBlock ? t2.startBlock.push(e4.start) : t2.startBlock = [e4.start] : "inline" === e4.level && (t2.startInline ? t2.startInline.push(e4.start) : t2.startInline = [e4.start]));
          }
          "childTokens" in e4 && e4.childTokens && (t2.childTokens[e4.name] = e4.childTokens);
        }), r2.extensions = t2), e3.renderer) {
          let t3 = this.defaults.renderer || new eo(this.defaults);
          for (let r3 in e3.renderer) {
            if (!(r3 in t3)) throw Error(`renderer '${r3}' does not exist`);
            if (["options", "parser"].includes(r3)) continue;
            let n2 = e3.renderer[r3], s2 = t3[r3];
            t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4 || "";
            };
          }
          r2.renderer = t3;
        }
        if (e3.tokenizer) {
          let t3 = this.defaults.tokenizer || new ei(this.defaults);
          for (let r3 in e3.tokenizer) {
            if (!(r3 in t3)) throw Error(`tokenizer '${r3}' does not exist`);
            if (["options", "rules", "lexer"].includes(r3)) continue;
            let n2 = e3.tokenizer[r3], s2 = t3[r3];
            t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4;
            };
          }
          r2.tokenizer = t3;
        }
        if (e3.hooks) {
          let t3 = this.defaults.hooks || new ep();
          for (let r3 in e3.hooks) {
            if (!(r3 in t3)) throw Error(`hook '${r3}' does not exist`);
            if (["options", "block"].includes(r3)) continue;
            let n2 = e3.hooks[r3], s2 = t3[r3];
            ep.passThroughHooks.has(r3) ? t3[r3] = (e4) => {
              if (this.defaults.async) return Promise.resolve(n2.call(t3, e4)).then((e5) => s2.call(t3, e5));
              let r4 = n2.call(t3, e4);
              return s2.call(t3, r4);
            } : t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4;
            };
          }
          r2.hooks = t3;
        }
        if (e3.walkTokens) {
          let t3 = this.defaults.walkTokens, n2 = e3.walkTokens;
          r2.walkTokens = function(e4) {
            let r3 = [];
            return r3.push(n2.call(this, e4)), t3 && (r3 = r3.concat(t3.call(this, e4))), r3;
          };
        }
        this.defaults = { ...this.defaults, ...r2 };
      }), this;
    }
    setOptions(e2) {
      return this.defaults = { ...this.defaults, ...e2 }, this;
    }
    lexer(e2, t2) {
      return ea.lex(e2, t2 ?? this.defaults);
    }
    parser(e2, t2) {
      return eh.parse(e2, t2 ?? this.defaults);
    }
    parseMarkdown(e2) {
      return (t2, r2) => {
        let n2 = { ...r2 }, s2 = { ...this.defaults, ...n2 }, l2 = this.onError(!!s2.silent, !!s2.async);
        if (true === this.defaults.async && false === n2.async) return l2(Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof t2 > "u" || null === t2) return l2(Error("marked(): input parameter is undefined or null"));
        if ("string" != typeof t2) return l2(Error("marked(): input parameter is of type " + Object.prototype.toString.call(t2) + ", string expected"));
        s2.hooks && (s2.hooks.options = s2, s2.hooks.block = e2);
        let i2 = s2.hooks ? s2.hooks.provideLexer() : e2 ? ea.lex : ea.lexInline, a2 = s2.hooks ? s2.hooks.provideParser() : e2 ? eh.parse : eh.parseInline;
        if (s2.async) return Promise.resolve(s2.hooks ? s2.hooks.preprocess(t2) : t2).then((e3) => i2(e3, s2)).then((e3) => s2.hooks ? s2.hooks.processAllTokens(e3) : e3).then((e3) => s2.walkTokens ? Promise.all(this.walkTokens(e3, s2.walkTokens)).then(() => e3) : e3).then((e3) => a2(e3, s2)).then((e3) => s2.hooks ? s2.hooks.postprocess(e3) : e3).catch(l2);
        try {
          s2.hooks && (t2 = s2.hooks.preprocess(t2));
          let e3 = i2(t2, s2);
          s2.hooks && (e3 = s2.hooks.processAllTokens(e3)), s2.walkTokens && this.walkTokens(e3, s2.walkTokens);
          let r3 = a2(e3, s2);
          return s2.hooks && (r3 = s2.hooks.postprocess(r3)), r3;
        } catch (e3) {
          return l2(e3);
        }
      };
    }
    onError(e2, t2) {
      return (r2) => {
        if (r2.message += `
Please report this to https://github.com/markedjs/marked.`, e2) {
          let e3 = "<p>An error occurred:</p><pre>" + et(r2.message + "", true) + "</pre>";
          return t2 ? Promise.resolve(e3) : e3;
        }
        if (t2) return Promise.reject(r2);
        throw r2;
      };
    }
  }();
  function eg(e2, t2) {
    return eu.parse(e2, t2);
  }
  eg.options = eg.setOptions = function(e2) {
    return eu.setOptions(e2), eg.defaults = eu.defaults, s = eg.defaults, eg;
  }, eg.getDefaults = n, eg.defaults = s, eg.use = function(...e2) {
    return eu.use(...e2), eg.defaults = eu.defaults, s = eg.defaults, eg;
  }, eg.walkTokens = function(e2, t2) {
    return eu.walkTokens(e2, t2);
  }, eg.parseInline = eu.parseInline, eg.Parser = eh, eg.parser = eh.parse, eg.Renderer = eo, eg.TextRenderer = ec, eg.Lexer = ea, eg.lexer = ea.lex, eg.Tokenizer = ei, eg.Hooks = ep, eg.parse = eg, eg.options, eg.setOptions, eg.use, eg.walkTokens, eg.parseInline, eh.parse, ea.lex;
} }]);
