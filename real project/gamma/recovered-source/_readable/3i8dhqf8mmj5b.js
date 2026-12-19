;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "78874121-ad1a-b764-f440-3076792c4c18");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 841037, (e) => {
  "use strict";
  class t extends Error {
    constructor(e10, r10) {
      var a2 = "KaTeX parse error: " + e10, n2 = r10 && r10.loc;
      if (n2 && n2.start <= n2.end) {
        var i2, s2, o2 = n2.lexer.input;
        i2 = n2.start, s2 = n2.end, i2 === o2.length ? a2 += " at end of input: " : a2 += " at position " + (i2 + 1) + ": ";
        var l2 = o2.slice(i2, s2).replace(/[^]/g, "$&\u0332");
        a2 += (i2 > 15 ? "\u2026" + o2.slice(i2 - 15, i2) : o2.slice(0, i2)) + l2 + (s2 + 15 < o2.length ? o2.slice(s2, s2 + 15) + "\u2026" : o2.slice(s2));
      }
      super(a2), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, t.prototype), this.position = i2, null != i2 && null != s2 && (this.length = s2 - i2), this.rawMessage = e10;
    }
  }
  var r, a = /([A-Z])/g, n = (e10) => e10.replace(a, "-$1").toLowerCase(), i = { "&": "&amp;", ">": "&gt;", "<": "&lt;", '"': "&quot;", "'": "&#x27;" }, s = /[&><"']/g, o = (e10) => String(e10).replace(s, (e11) => i[e11]), l = (e10) => {
    if ("ordgroup" === e10.type || "color" === e10.type) if (1 === e10.body.length) return l(e10.body[0]);
    else return e10;
    return "font" === e10.type ? l(e10.body) : e10;
  }, h = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), m = (e10) => h.has(l(e10).type), c = { displayMode: { type: "boolean", description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.", cli: "-d, --display-mode" }, output: { type: { enum: ["htmlAndMathml", "html", "mathml"] }, description: "Determines the markup language of the output.", cli: "-F, --format <type>" }, leqno: { type: "boolean", description: "Render display math in leqno style (left-justified tags)." }, fleqn: { type: "boolean", description: "Render display math flush left." }, throwOnError: { type: "boolean", default: true, cli: "-t, --no-throw-on-error", cliDescription: "Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error." }, errorColor: { type: "string", default: "#cc0000", cli: "-c, --error-color <color>", cliDescription: "A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.", cliProcessor: (e10) => "#" + e10 }, macros: { type: "object", cli: "-m, --macro <def>", cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).", cliDefault: [], cliProcessor: (e10, t10) => (t10.push(e10), t10) }, minRuleThickness: { type: "number", description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.", processor: (e10) => Math.max(0, e10), cli: "--min-rule-thickness <size>", cliProcessor: parseFloat }, colorIsTextColor: { type: "boolean", description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.", cli: "-b, --color-is-text-color" }, strict: { type: [{ enum: ["warn", "ignore", "error"] }, "boolean", "function"], description: "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.", cli: "-S, --strict", cliDefault: false }, trust: { type: ["boolean", "function"], description: "Trust the input, enabling all HTML features such as \\url.", cli: "-T, --trust" }, maxSize: { type: "number", default: 1 / 0, description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large", processor: (e10) => Math.max(0, e10), cli: "-s, --max-size <n>", cliProcessor: parseInt }, maxExpand: { type: "number", default: 1e3, description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.", processor: (e10) => Math.max(0, e10), cli: "-e, --max-expand <n>", cliProcessor: (e10) => "Infinity" === e10 ? 1 / 0 : parseInt(e10) }, globalGroup: { type: "boolean", cli: false } };
  class u {
    constructor(e10) {
      for (var t10 of (void 0 === e10 && (e10 = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e10 = e10 || {}, Object.keys(c))) {
        var r10 = c[t10];
        r10 && (function(e11, t11, r11, a2) {
          var n2 = Object.prototype.hasOwnProperty.call(r11, t11) ? r11[t11] : void 0, i2 = Object.prototype.hasOwnProperty.call(a2, "processor") ? a2.processor : void 0;
          e11[t11] = void 0 !== n2 ? i2 ? i2(n2) : n2 : (function(e12) {
            if (Object.prototype.hasOwnProperty.call(e12, "default") && void 0 !== e12.default) return e12.default;
            var t12 = Array.isArray(e12.type) ? e12.type[0] : e12.type;
            if ("string" != typeof t12) return t12.enum[0];
            switch (t12) {
              case "boolean":
                return false;
              case "string":
                return "";
              case "number":
                return 0;
              case "object":
                return {};
              default:
                throw Error("Unexpected schema type; settings must declare an explicit default.");
            }
          })(a2);
        })(this, t10, e10, r10);
      }
    }
    isTrusted(e10) {
      if ("url" in e10 && e10.url && !e10.protocol) {
        var t10, r10, a2 = (t10 = e10.url, (r10 = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t10)) ? ":" === r10[2] && /^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(r10[1]) ? r10[1].toLowerCase() : null : "_relative");
        if (null == a2) return false;
        e10.protocol = a2;
      }
      return !!("function" == typeof this.trust ? this.trust(e10) : this.trust);
    }
  }
  class p {
    constructor(e10, t10, r10) {
      this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e10, this.size = t10, this.cramped = r10;
    }
    sup() {
      return d[g[this.id]];
    }
    sub() {
      return d[f[this.id]];
    }
    fracNum() {
      return d[v[this.id]];
    }
    fracDen() {
      return d[b[this.id]];
    }
    cramp() {
      return d[y[this.id]];
    }
    text() {
      return d[x[this.id]];
    }
    isTight() {
      return this.size >= 2;
    }
  }
  var d = [new p(0, 0, false), new p(1, 0, true), new p(2, 1, false), new p(3, 1, true), new p(4, 2, false), new p(5, 2, true), new p(6, 3, false), new p(7, 3, true)], g = [4, 5, 4, 5, 6, 7, 6, 7], f = [5, 5, 5, 5, 7, 7, 7, 7], v = [2, 3, 4, 5, 6, 7, 6, 7], b = [3, 3, 5, 5, 7, 7, 7, 7], y = [1, 1, 3, 3, 5, 5, 7, 7], x = [0, 1, 2, 3, 2, 3, 2, 3], w = { DISPLAY: d[0], TEXT: d[2], SCRIPT: d[4], SCRIPTSCRIPT: d[6] }, k = [{ name: "latin", blocks: [[256, 591], [768, 879]] }, { name: "cyrillic", blocks: [[1024, 1279]] }, { name: "armenian", blocks: [[1328, 1423]] }, { name: "brahmic", blocks: [[2304, 4255]] }, { name: "georgian", blocks: [[4256, 4351]] }, { name: "cjk", blocks: [[12288, 12543], [19968, 40879], [65280, 65376]] }, { name: "hangul", blocks: [[44032, 55215]] }], z = [];
  function S(e10) {
    for (var t10 = 0; t10 < z.length; t10 += 2) if (e10 >= z[t10] && e10 <= z[t10 + 1]) return true;
    return false;
  }
  k.forEach((e10) => e10.blocks.forEach((e11) => z.push(...e11)));
  var M = function(e10, t10, r10) {
    t10 *= 1e3;
    var a2, n2, i2, s2, o2, l2, h2 = "";
    switch (e10) {
      case "sqrtMain":
        h2 = "M95," + (622 + (a2 = t10) + 80) + "\nc-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14\nc0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54\nc44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10\ns173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429\nc69,-144,104.5,-217.7,106.5,-221\nl" + a2 / 2.075 + " -" + a2 + "\nc5.3,-9.3,12,-14,20,-14\nH400000v" + (40 + a2) + "H845.2724\ns-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7\nc-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z\nM" + (834 + a2) + " 80h400000v" + (40 + a2) + "h-400000z";
        break;
      case "sqrtSize1":
        h2 = "M263," + (601 + (n2 = t10) + 80) + "c0.7,0,18,39.7,52,119\nc34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120\nc340,-704.7,510.7,-1060.3,512,-1067\nl" + n2 / 2.084 + " -" + n2 + "\nc4.7,-7.3,11,-11,19,-11\nH40000v" + (40 + n2) + "H1012.3\ns-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232\nc-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1\ns-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26\nc-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z\nM" + (1001 + n2) + " 80h400000v" + (40 + n2) + "h-400000z";
        break;
      case "sqrtSize2":
        h2 = "M983 " + (10 + (i2 = t10) + 80) + "\nl" + i2 / 3.13 + " -" + i2 + "\nc4,-6.7,10,-10,18,-10 H400000v" + (40 + i2) + "\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM" + (1001 + i2) + " 80h400000v" + (40 + i2) + "h-400000z";
        break;
      case "sqrtSize3":
        h2 = "M424," + (2398 + (s2 = t10) + 80) + "\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl" + s2 / 4.223 + " -" + s2 + "c4,-6.7,10,-10,18,-10 H400000\nv" + (40 + s2) + "H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M" + (1001 + s2) + " 80\nh400000v" + (40 + s2) + "h-400000z";
        break;
      case "sqrtSize4":
        h2 = "M473," + (2713 + (o2 = t10) + 80) + "\nc339.3,-1799.3,509.3,-2700,510,-2702 l" + o2 / 5.298 + " -" + o2 + "\nc3.3,-7.3,9.3,-11,18,-11 H400000v" + (40 + o2) + "H1017.7\ns-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200\nc0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26\ns76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,\n606zM" + (1001 + o2) + " 80h400000v" + (40 + o2) + "H1017.7z";
        break;
      case "sqrtTall":
        h2 = "M702 " + ((l2 = t10) + 80) + "H400000" + (40 + l2) + "\nH742v" + (r10 - 54 - 80 - l2) + "l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1\nh-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170\nc-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667\n219 661 l218 661zM702 80H400000v" + (40 + l2) + "H742z";
    }
    return h2;
  }, A = function(e10, t10) {
    switch (e10) {
      case "\u239C":
        let r10;
        return (r10 = "M291 0 H417 V" + t10 + " H291z") + " " + r10;
      case "\u2223":
        let a2;
        return (a2 = "M145 0 H188 V" + t10 + " H145z") + " " + a2;
      case "\u2225":
        let n2, i2;
        return (n2 = "M145 0 H188 V" + t10 + " H145z") + " " + n2 + ((i2 = "M367 0 H410 V" + t10 + " H367z") + " ") + i2;
      case "\u239F":
        let s2;
        return (s2 = "M457 0 H583 V" + t10 + " H457z") + " " + s2;
      case "\u23A2":
        let o2;
        return (o2 = "M319 0 H403 V" + t10 + " H319z") + " " + o2;
      case "\u23A5":
        let l2;
        return (l2 = "M263 0 H347 V" + t10 + " H263z") + " " + l2;
      case "\u23AA":
        let h2;
        return (h2 = "M384 0 H504 V" + t10 + " H384z") + " " + h2;
      case "\u23D0":
        let m2;
        return (m2 = "M312 0 H355 V" + t10 + " H312z") + " " + m2;
      case "\u2016":
        let c2, u2;
        return (c2 = "M257 0 H300 V" + t10 + " H257z") + " " + c2 + ((u2 = "M478 0 H521 V" + t10 + " H478z") + " ") + u2;
      default:
        return "";
    }
  }, T = { doubleleftarrow: "M262 157\nl10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3\n 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28\n 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5\nc2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5\n 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87\n-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7\n-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z\nm8 0v40h399730v-40zm0 194v40h399730v-40z", doublerightarrow: "M399738 392l\n-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5\n 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88\n-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68\n-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18\n-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782\nc-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3\n-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z", leftarrow: "M400000 241H110l3-3c68.7-52.7 113.7-120\n 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8\n-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247\nc-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208\n 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3\n 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202\n l-3-3h399890zM100 241v40h399900v-40z", leftbrace: "M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117\n-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7\n 5-6 9-10 13-.7 1-7.3 1-20 1H6z", leftbraceunder: "M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13\n 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688\n 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7\n-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z", leftgroup: "M400000 80\nH435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0\n 435 0h399565z", leftgroupunder: "M400000 262\nH435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219\n 435 219h399565z", leftharpoon: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3\n-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5\n-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7\n-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z", leftharpoonplus: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5\n 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3\n-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7\n-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z\nm0 0v40h400000v-40z", leftharpoondown: "M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333\n 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5\n 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667\n-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z", leftharpoondownplus: "M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12\n 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7\n-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0\nv40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z", lefthook: "M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5\n-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3\n-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21\n 71.5 23h399859zM103 281v-40h399897v40z", leftlinesegment: "M40 281 V428 H0 V94 H40 V241 H400000 v40z M40 281 V428 H0 V94 H40 V241 H400000 v40z", leftbracketunder: "M0 0 h120 V290 H399995 v120 H0z M0 0 h120 V290 H399995 v120 H0z", leftbracketover: "M0 440 h120 V150 H399995 v-120 H0z M0 440 h120 V150 H399995 v-120 H0z", leftmapsto: "M40 281 V448H0V74H40V241H400000v40z M40 281 V448H0V74H40V241H400000v40z", leftToFrom: "M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23\n-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8\nc28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3\n 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z", longequal: "M0 50 h400000 v40H0z m0 194h40000v40H0z M0 50 h400000 v40H0z m0 194h40000v40H0z", midbrace: "M200428 334\nc-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14\n-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7\n 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11\n 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z", midbraceunder: "M199572 214\nc100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14\n 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3\n 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0\n-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z", oiintSize1: "M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6\n-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z\nm368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8\n60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z", oiintSize2: "M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8\n-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z\nm502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2\nc0 110 84 276 504 276s502.4-166 502.4-276z", oiiintSize1: "M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6\n-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z\nm525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0\n85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z", oiiintSize2: "M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8\n-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z\nm770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1\nc0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z", rightarrow: "M0 241v40h399891c-47.3 35.3-84 78-110 128\n-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20\n 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7\n 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85\n-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n 151.7 139 205zm0 0v40h399900v-40z", rightbrace: "M400000 542l\n-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5\ns-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1\nc124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z", rightbraceunder: "M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3\n 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237\n-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z", rightgroup: "M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0\n 3-1 3-3v-38c-76-158-257-219-435-219H0z", rightgroupunder: "M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18\n 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z", rightharpoon: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3\n-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2\n-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58\n 69.2 92 94.5zm0 0v40h399900v-40z", rightharpoonplus: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11\n-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7\n 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z\nm0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z", rightharpoondown: "M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8\n 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5\n-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95\n-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z", rightharpoondownplus: "M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8\n 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3\n 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3\n-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z\nm0-194v40h400000v-40zm0 0v40h400000v-40z", righthook: "M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3\n 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0\n-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21\n 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z", rightlinesegment: "M399960 241 V94 h40 V428 h-40 V281 H0 v-40z M399960 241 V94 h40 V428 h-40 V281 H0 v-40z", rightbracketunder: "M399995 0 h-120 V290 H0 v120 H400000z M399995 0 h-120 V290 H0 v120 H400000z", rightbracketover: "M399995 440 h-120 V150 H0 v-120 H399995z M399995 440 h-120 V150 H0 v-120 H399995z", rightToFrom: "M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23\n 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32\n-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142\n-167z M100 147v40h399900v-40zM0 341v40h399900v-40z", twoheadleftarrow: "M0 167c68 40\n 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69\n-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3\n-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19\n-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101\n 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z", twoheadrightarrow: "M400000 167\nc-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3\n 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42\n 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333\n-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70\n 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z", tilde1: "M200 55.538c-77 0-168 73.953-177 73.953-3 0-7\n-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0\n 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0\n 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128\n-68.267.847-113-73.952-191-73.952z", tilde2: "M344 55.266c-142 0-300.638 81.316-311.5 86.418\n-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9\n 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114\nc1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751\n 181.476 676 181.476c-149 0-189-126.21-332-126.21z", tilde3: "M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457\n-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0\n 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697\n 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696\n -338 0-409-156.573-744-156.573z", tilde4: "M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345\n-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409\n 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9\n 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409\n -175.236-744-175.236z", vec: "M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5\n3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11\n10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63\n-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1\n-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59\nH213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359\nc-16-25.333-24-45-24-59z", widehat1: "M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22\nc-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z", widehat2: "M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widehat3: "M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widehat4: "M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z", widecheck1: "M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,\n-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z", widecheck2: "M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", widecheck3: "M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", widecheck4: "M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z", baraboveleftarrow: "M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202\nc4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5\nc-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130\ns-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47\n121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6\ns2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11\nc0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z\nM100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z", rightarrowabovebar: "M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32\n-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0\n13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39\n-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5\n-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z", baraboveshortleftharpoon: "M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17\nc2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21\nc-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40\nc-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z\nM0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z", rightharpoonaboveshortbar: "M0,241 l0,40c399126,0,399993,0,399993,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z", shortbaraboveleftharpoon: "M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,\n1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,\n-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z\nM93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z", shortrightharpoonabovebar: "M53,241l0,40c398570,0,399437,0,399437,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z" }, C = function(e10, t10) {
    switch (e10) {
      case "lbrack":
        return "M403 1759 V84 H666 V0 H319 V1759 v" + t10 + " v1759 v84 h347 v-84\nH403z M403 1759 V0 H319 V1759 v" + t10 + " v1759 v84 h84z";
      case "rbrack":
        return "M347 1759 V0 H0 V84 H263 V1759 v" + t10 + " v1759 H0 v84 H347z\nM347 1759 V0 H263 V1759 v" + t10 + " v1759 h84z";
      case "vert":
        return "M145 15 v585 v" + t10 + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t10 + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + t10 + " v585 h43z";
      case "doublevert":
        return "M145 15 v585 v" + t10 + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t10 + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + t10 + " v585 h43z\nM367 15 v585 v" + t10 + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t10 + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M410 15 H367 v585 v" + t10 + " v585 h43z";
      case "lfloor":
        return "M319 602 V0 H403 V602 v" + t10 + " v1715 h263 v84 H319z\nMM319 602 V0 H403 V602 v" + t10 + " v1715 H319z";
      case "rfloor":
        return "M319 602 V0 H403 V602 v" + t10 + " v1799 H0 v-84 H319z\nMM319 602 V0 H403 V602 v" + t10 + " v1715 H319z";
      case "lceil":
        return "M403 1759 V84 H666 V0 H319 V1759 v" + t10 + " v602 h84z\nM403 1759 V0 H319 V1759 v" + t10 + " v602 h84z";
      case "rceil":
        return "M347 1759 V0 H0 V84 H263 V1759 v" + t10 + " v602 h84z\nM347 1759 V0 h-84 V1759 v" + t10 + " v602 h84z";
      case "lparen":
        return "M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1\nc-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,\n-36,557 l0," + (t10 + 84) + "c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,\n949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9\nc0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,\n-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189\nl0,-" + (t10 + 92) + "c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,\n-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z";
      case "rparen":
        return "M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,\n63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5\nc11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0," + (t10 + 9) + "\nc-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664\nc-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11\nc0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17\nc242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558\nl0,-" + (t10 + 144) + "c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,\n-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z";
      default:
        throw Error("Unknown stretchy delimiter.");
    }
  };
  class q {
    constructor(e10) {
      this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e10, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
    }
    hasClass(e10) {
      return this.classes.includes(e10);
    }
    toNode() {
      for (var e10 = document.createDocumentFragment(), t10 = 0; t10 < this.children.length; t10++) e10.appendChild(this.children[t10].toNode());
      return e10;
    }
    toMarkup() {
      for (var e10 = "", t10 = 0; t10 < this.children.length; t10++) e10 += this.children[t10].toMarkup();
      return e10;
    }
    toText() {
      return this.children.map((e10) => {
        if ("toText" in e10) return e10.toText();
        throw Error("Expected MathDomNode with toText, got " + e10.constructor.name);
      }).join("");
    }
  }
  var B = { pt: 1, mm: 7227 / 2540, cm: 7227 / 254, in: 72.27, bp: 1.00375, pc: 12, dd: 1238 / 1157, cc: 14856 / 1157, nd: 685 / 642, nc: 1370 / 107, sp: 1 / 65536, px: 1.00375 }, I = { ex: true, em: true, mu: true }, H = function(e10) {
    return "string" != typeof e10 && (e10 = e10.unit), e10 in B || e10 in I || "ex" === e10;
  }, R = function(e10, r10) {
    var a2, n2;
    if (e10.unit in B) a2 = B[e10.unit] / r10.fontMetrics().ptPerEm / r10.sizeMultiplier;
    else if ("mu" === e10.unit) a2 = r10.fontMetrics().cssEmPerMu;
    else {
      if (n2 = r10.style.isTight() ? r10.havingStyle(r10.style.text()) : r10, "ex" === e10.unit) a2 = n2.fontMetrics().xHeight;
      else if ("em" === e10.unit) a2 = n2.fontMetrics().quad;
      else throw new t("Invalid unit: '" + e10.unit + "'");
      n2 !== r10 && (a2 *= n2.sizeMultiplier / r10.sizeMultiplier);
    }
    return Math.min(e10.number * a2, r10.maxSize);
  }, O = function(e10) {
    return +e10.toFixed(4) + "em";
  }, E = function(e10) {
    return e10.filter((e11) => e11).join(" ");
  }, N = function(e10) {
    var t10 = "";
    for (var r10 of Object.keys(e10)) {
      var a2 = e10[r10];
      void 0 !== a2 && (t10 += n(r10) + ":" + a2 + ";");
    }
    return t10;
  }, D = function(e10, t10, r10) {
    if (this.classes = e10 || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = r10 || {}, t10) {
      t10.style.isTight() && this.classes.push("mtight");
      var a2 = t10.getColor();
      a2 && (this.style.color = a2);
    }
  }, F = function(e10) {
    var t10 = document.createElement(e10);
    for (var r10 of (t10.className = E(this.classes), Object.assign(t10.style, this.style), Object.keys(this.attributes))) t10.setAttribute(r10, this.attributes[r10]);
    for (var a2 = 0; a2 < this.children.length; a2++) t10.appendChild(this.children[a2].toNode());
    return t10;
  }, L = /[\s"'>/=\x00-\x1f]/, P = function(e10) {
    var r10 = "<" + e10;
    this.classes.length && (r10 += ' class="' + o(E(this.classes)) + '"');
    var a2 = N(this.style);
    for (var n2 of (a2 && (r10 += ' style="' + o(a2) + '"'), Object.keys(this.attributes))) {
      if (L.test(n2)) throw new t("Invalid attribute name '" + n2 + "'");
      r10 += " " + n2 + '="' + o(this.attributes[n2]) + '"';
    }
    r10 += ">";
    for (var i2 = 0; i2 < this.children.length; i2++) r10 += this.children[i2].toMarkup();
    return r10 + ("</" + e10 + ">");
  };
  class V {
    constructor(e10, t10, r10, a2) {
      this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, D.call(this, e10, r10, a2), this.children = t10 || [];
    }
    setAttribute(e10, t10) {
      this.attributes[e10] = t10;
    }
    hasClass(e10) {
      return this.classes.includes(e10);
    }
    toNode() {
      return F.call(this, "span");
    }
    toMarkup() {
      return P.call(this, "span");
    }
  }
  class G {
    constructor(e10, t10, r10, a2) {
      this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, D.call(this, t10, a2), this.children = r10 || [], this.setAttribute("href", e10);
    }
    setAttribute(e10, t10) {
      this.attributes[e10] = t10;
    }
    hasClass(e10) {
      return this.classes.includes(e10);
    }
    toNode() {
      return F.call(this, "a");
    }
    toMarkup() {
      return P.call(this, "a");
    }
  }
  class U {
    constructor(e10, t10, r10) {
      this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = t10, this.src = e10, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = r10;
    }
    hasClass(e10) {
      return this.classes.includes(e10);
    }
    toNode() {
      var e10 = document.createElement("img");
      return e10.src = this.src, e10.alt = this.alt, e10.className = "mord", Object.assign(e10.style, this.style), e10;
    }
    toMarkup() {
      var e10 = '<img src="' + o(this.src) + '" alt="' + o(this.alt) + '"', t10 = N(this.style);
      return t10 && (e10 += ' style="' + o(t10) + '"'), e10 += "'/>";
    }
  }
  var j = { \u00EE: "\u0131\u0302", \u00EF: "\u0131\u0308", \u00ED: "\u0131\u0301", \u00EC: "\u0131\u0300" };
  class Y {
    constructor(e10, t10, r10, a2, n2, i2, s2, o2) {
      this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e10, this.height = t10 || 0, this.depth = r10 || 0, this.italic = a2 || 0, this.skew = n2 || 0, this.width = i2 || 0, this.classes = s2 || [], this.style = o2 || {}, this.maxFontSize = 0;
      var l2 = (function(e11) {
        for (var t11 = 0; t11 < k.length; t11++) for (var r11 = k[t11], a3 = 0; a3 < r11.blocks.length; a3++) {
          var n3 = r11.blocks[a3];
          if (e11 >= n3[0] && e11 <= n3[1]) return r11.name;
        }
        return null;
      })(this.text.charCodeAt(0));
      l2 && this.classes.push(l2 + "_fallback"), /[îïíì]/.test(this.text) && (this.text = j[this.text]);
    }
    hasClass(e10) {
      return this.classes.includes(e10);
    }
    toNode() {
      var e10 = document.createTextNode(this.text), t10 = null;
      return (this.italic > 0 && ((t10 = document.createElement("span")).style.marginRight = O(this.italic)), this.classes.length > 0 && ((t10 = t10 || document.createElement("span")).className = E(this.classes)), Object.keys(this.style).length > 0 && Object.assign((t10 = t10 || document.createElement("span")).style, this.style), t10) ? (t10.appendChild(e10), t10) : e10;
    }
    toMarkup() {
      var e10 = false, t10 = "<span";
      this.classes.length && (e10 = true, t10 += ' class="', t10 += o(E(this.classes)), t10 += '"');
      var r10 = "";
      this.italic > 0 && (r10 += "margin-right:" + O(this.italic) + ";"), (r10 += N(this.style)) && (e10 = true, t10 += ' style="' + o(r10) + '"');
      var a2 = o(this.text);
      return e10 ? (t10 += ">", t10 += a2, t10 += "</span>") : a2;
    }
  }
  class X {
    constructor(e10, t10) {
      this.children = void 0, this.attributes = void 0, this.children = e10 || [], this.attributes = t10 || {};
    }
    toNode() {
      var e10 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      for (var t10 of Object.keys(this.attributes)) e10.setAttribute(t10, this.attributes[t10]);
      for (var r10 = 0; r10 < this.children.length; r10++) e10.appendChild(this.children[r10].toNode());
      return e10;
    }
    toMarkup() {
      var e10 = '<svg xmlns="http://www.w3.org/2000/svg"';
      for (var t10 of Object.keys(this.attributes)) e10 += " " + t10 + '="' + o(this.attributes[t10]) + '"';
      e10 += ">";
      for (var r10 = 0; r10 < this.children.length; r10++) e10 += this.children[r10].toMarkup();
      return e10 + "</svg>";
    }
  }
  class _ {
    constructor(e10, t10) {
      this.pathName = void 0, this.alternate = void 0, this.pathName = e10, this.alternate = t10;
    }
    toNode() {
      var e10 = document.createElementNS("http://www.w3.org/2000/svg", "path");
      return this.alternate ? e10.setAttribute("d", this.alternate) : e10.setAttribute("d", T[this.pathName]), e10;
    }
    toMarkup() {
      return this.alternate ? '<path d="' + o(this.alternate) + '"/>' : '<path d="' + o(T[this.pathName]) + '"/>';
    }
  }
  class W {
    constructor(e10) {
      this.attributes = void 0, this.attributes = e10 || {};
    }
    toNode() {
      var e10 = document.createElementNS("http://www.w3.org/2000/svg", "line");
      for (var t10 of Object.keys(this.attributes)) e10.setAttribute(t10, this.attributes[t10]);
      return e10;
    }
    toMarkup() {
      var e10 = "<line";
      for (var t10 of Object.keys(this.attributes)) e10 += " " + t10 + '="' + o(this.attributes[t10]) + '"';
      return e10 + "/>";
    }
  }
  var $ = { "AMS-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68889, 0, 0, 0.72222], 66: [0, 0.68889, 0, 0, 0.66667], 67: [0, 0.68889, 0, 0, 0.72222], 68: [0, 0.68889, 0, 0, 0.72222], 69: [0, 0.68889, 0, 0, 0.66667], 70: [0, 0.68889, 0, 0, 0.61111], 71: [0, 0.68889, 0, 0, 0.77778], 72: [0, 0.68889, 0, 0, 0.77778], 73: [0, 0.68889, 0, 0, 0.38889], 74: [0.16667, 0.68889, 0, 0, 0.5], 75: [0, 0.68889, 0, 0, 0.77778], 76: [0, 0.68889, 0, 0, 0.66667], 77: [0, 0.68889, 0, 0, 0.94445], 78: [0, 0.68889, 0, 0, 0.72222], 79: [0.16667, 0.68889, 0, 0, 0.77778], 80: [0, 0.68889, 0, 0, 0.61111], 81: [0.16667, 0.68889, 0, 0, 0.77778], 82: [0, 0.68889, 0, 0, 0.72222], 83: [0, 0.68889, 0, 0, 0.55556], 84: [0, 0.68889, 0, 0, 0.66667], 85: [0, 0.68889, 0, 0, 0.72222], 86: [0, 0.68889, 0, 0, 0.72222], 87: [0, 0.68889, 0, 0, 1], 88: [0, 0.68889, 0, 0, 0.72222], 89: [0, 0.68889, 0, 0, 0.72222], 90: [0, 0.68889, 0, 0, 0.66667], 107: [0, 0.68889, 0, 0, 0.55556], 160: [0, 0, 0, 0, 0.25], 165: [0, 0.675, 0.025, 0, 0.75], 174: [0.15559, 0.69224, 0, 0, 0.94666], 240: [0, 0.68889, 0, 0, 0.55556], 295: [0, 0.68889, 0, 0, 0.54028], 710: [0, 0.825, 0, 0, 2.33334], 732: [0, 0.9, 0, 0, 2.33334], 770: [0, 0.825, 0, 0, 2.33334], 771: [0, 0.9, 0, 0, 2.33334], 989: [0.08167, 0.58167, 0, 0, 0.77778], 1008: [0, 0.43056, 0.04028, 0, 0.66667], 8245: [0, 0.54986, 0, 0, 0.275], 8463: [0, 0.68889, 0, 0, 0.54028], 8487: [0, 0.68889, 0, 0, 0.72222], 8498: [0, 0.68889, 0, 0, 0.55556], 8502: [0, 0.68889, 0, 0, 0.66667], 8503: [0, 0.68889, 0, 0, 0.44445], 8504: [0, 0.68889, 0, 0, 0.66667], 8513: [0, 0.68889, 0, 0, 0.63889], 8592: [-0.03598, 0.46402, 0, 0, 0.5], 8594: [-0.03598, 0.46402, 0, 0, 0.5], 8602: [-0.13313, 0.36687, 0, 0, 1], 8603: [-0.13313, 0.36687, 0, 0, 1], 8606: [0.01354, 0.52239, 0, 0, 1], 8608: [0.01354, 0.52239, 0, 0, 1], 8610: [0.01354, 0.52239, 0, 0, 1.11111], 8611: [0.01354, 0.52239, 0, 0, 1.11111], 8619: [0, 0.54986, 0, 0, 1], 8620: [0, 0.54986, 0, 0, 1], 8621: [-0.13313, 0.37788, 0, 0, 1.38889], 8622: [-0.13313, 0.36687, 0, 0, 1], 8624: [0, 0.69224, 0, 0, 0.5], 8625: [0, 0.69224, 0, 0, 0.5], 8630: [0, 0.43056, 0, 0, 1], 8631: [0, 0.43056, 0, 0, 1], 8634: [0.08198, 0.58198, 0, 0, 0.77778], 8635: [0.08198, 0.58198, 0, 0, 0.77778], 8638: [0.19444, 0.69224, 0, 0, 0.41667], 8639: [0.19444, 0.69224, 0, 0, 0.41667], 8642: [0.19444, 0.69224, 0, 0, 0.41667], 8643: [0.19444, 0.69224, 0, 0, 0.41667], 8644: [0.1808, 0.675, 0, 0, 1], 8646: [0.1808, 0.675, 0, 0, 1], 8647: [0.1808, 0.675, 0, 0, 1], 8648: [0.19444, 0.69224, 0, 0, 0.83334], 8649: [0.1808, 0.675, 0, 0, 1], 8650: [0.19444, 0.69224, 0, 0, 0.83334], 8651: [0.01354, 0.52239, 0, 0, 1], 8652: [0.01354, 0.52239, 0, 0, 1], 8653: [-0.13313, 0.36687, 0, 0, 1], 8654: [-0.13313, 0.36687, 0, 0, 1], 8655: [-0.13313, 0.36687, 0, 0, 1], 8666: [0.13667, 0.63667, 0, 0, 1], 8667: [0.13667, 0.63667, 0, 0, 1], 8669: [-0.13313, 0.37788, 0, 0, 1], 8672: [-0.064, 0.437, 0, 0, 1.334], 8674: [-0.064, 0.437, 0, 0, 1.334], 8705: [0, 0.825, 0, 0, 0.5], 8708: [0, 0.68889, 0, 0, 0.55556], 8709: [0.08167, 0.58167, 0, 0, 0.77778], 8717: [0, 0.43056, 0, 0, 0.42917], 8722: [-0.03598, 0.46402, 0, 0, 0.5], 8724: [0.08198, 0.69224, 0, 0, 0.77778], 8726: [0.08167, 0.58167, 0, 0, 0.77778], 8733: [0, 0.69224, 0, 0, 0.77778], 8736: [0, 0.69224, 0, 0, 0.72222], 8737: [0, 0.69224, 0, 0, 0.72222], 8738: [0.03517, 0.52239, 0, 0, 0.72222], 8739: [0.08167, 0.58167, 0, 0, 0.22222], 8740: [0.25142, 0.74111, 0, 0, 0.27778], 8741: [0.08167, 0.58167, 0, 0, 0.38889], 8742: [0.25142, 0.74111, 0, 0, 0.5], 8756: [0, 0.69224, 0, 0, 0.66667], 8757: [0, 0.69224, 0, 0, 0.66667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8765: [-0.13313, 0.37788, 0, 0, 0.77778], 8769: [-0.13313, 0.36687, 0, 0, 0.77778], 8770: [-0.03625, 0.46375, 0, 0, 0.77778], 8774: [0.30274, 0.79383, 0, 0, 0.77778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8778: [0.08167, 0.58167, 0, 0, 0.77778], 8782: [0.06062, 0.54986, 0, 0, 0.77778], 8783: [0.06062, 0.54986, 0, 0, 0.77778], 8785: [0.08198, 0.58198, 0, 0, 0.77778], 8786: [0.08198, 0.58198, 0, 0, 0.77778], 8787: [0.08198, 0.58198, 0, 0, 0.77778], 8790: [0, 0.69224, 0, 0, 0.77778], 8791: [0.22958, 0.72958, 0, 0, 0.77778], 8796: [0.08198, 0.91667, 0, 0, 0.77778], 8806: [0.25583, 0.75583, 0, 0, 0.77778], 8807: [0.25583, 0.75583, 0, 0, 0.77778], 8808: [0.25142, 0.75726, 0, 0, 0.77778], 8809: [0.25142, 0.75726, 0, 0, 0.77778], 8812: [0.25583, 0.75583, 0, 0, 0.5], 8814: [0.20576, 0.70576, 0, 0, 0.77778], 8815: [0.20576, 0.70576, 0, 0, 0.77778], 8816: [0.30274, 0.79383, 0, 0, 0.77778], 8817: [0.30274, 0.79383, 0, 0, 0.77778], 8818: [0.22958, 0.72958, 0, 0, 0.77778], 8819: [0.22958, 0.72958, 0, 0, 0.77778], 8822: [0.1808, 0.675, 0, 0, 0.77778], 8823: [0.1808, 0.675, 0, 0, 0.77778], 8828: [0.13667, 0.63667, 0, 0, 0.77778], 8829: [0.13667, 0.63667, 0, 0, 0.77778], 8830: [0.22958, 0.72958, 0, 0, 0.77778], 8831: [0.22958, 0.72958, 0, 0, 0.77778], 8832: [0.20576, 0.70576, 0, 0, 0.77778], 8833: [0.20576, 0.70576, 0, 0, 0.77778], 8840: [0.30274, 0.79383, 0, 0, 0.77778], 8841: [0.30274, 0.79383, 0, 0, 0.77778], 8842: [0.13597, 0.63597, 0, 0, 0.77778], 8843: [0.13597, 0.63597, 0, 0, 0.77778], 8847: [0.03517, 0.54986, 0, 0, 0.77778], 8848: [0.03517, 0.54986, 0, 0, 0.77778], 8858: [0.08198, 0.58198, 0, 0, 0.77778], 8859: [0.08198, 0.58198, 0, 0, 0.77778], 8861: [0.08198, 0.58198, 0, 0, 0.77778], 8862: [0, 0.675, 0, 0, 0.77778], 8863: [0, 0.675, 0, 0, 0.77778], 8864: [0, 0.675, 0, 0, 0.77778], 8865: [0, 0.675, 0, 0, 0.77778], 8872: [0, 0.69224, 0, 0, 0.61111], 8873: [0, 0.69224, 0, 0, 0.72222], 8874: [0, 0.69224, 0, 0, 0.88889], 8876: [0, 0.68889, 0, 0, 0.61111], 8877: [0, 0.68889, 0, 0, 0.61111], 8878: [0, 0.68889, 0, 0, 0.72222], 8879: [0, 0.68889, 0, 0, 0.72222], 8882: [0.03517, 0.54986, 0, 0, 0.77778], 8883: [0.03517, 0.54986, 0, 0, 0.77778], 8884: [0.13667, 0.63667, 0, 0, 0.77778], 8885: [0.13667, 0.63667, 0, 0, 0.77778], 8888: [0, 0.54986, 0, 0, 1.11111], 8890: [0.19444, 0.43056, 0, 0, 0.55556], 8891: [0.19444, 0.69224, 0, 0, 0.61111], 8892: [0.19444, 0.69224, 0, 0, 0.61111], 8901: [0, 0.54986, 0, 0, 0.27778], 8903: [0.08167, 0.58167, 0, 0, 0.77778], 8905: [0.08167, 0.58167, 0, 0, 0.77778], 8906: [0.08167, 0.58167, 0, 0, 0.77778], 8907: [0, 0.69224, 0, 0, 0.77778], 8908: [0, 0.69224, 0, 0, 0.77778], 8909: [-0.03598, 0.46402, 0, 0, 0.77778], 8910: [0, 0.54986, 0, 0, 0.76042], 8911: [0, 0.54986, 0, 0, 0.76042], 8912: [0.03517, 0.54986, 0, 0, 0.77778], 8913: [0.03517, 0.54986, 0, 0, 0.77778], 8914: [0, 0.54986, 0, 0, 0.66667], 8915: [0, 0.54986, 0, 0, 0.66667], 8916: [0, 0.69224, 0, 0, 0.66667], 8918: [0.0391, 0.5391, 0, 0, 0.77778], 8919: [0.0391, 0.5391, 0, 0, 0.77778], 8920: [0.03517, 0.54986, 0, 0, 1.33334], 8921: [0.03517, 0.54986, 0, 0, 1.33334], 8922: [0.38569, 0.88569, 0, 0, 0.77778], 8923: [0.38569, 0.88569, 0, 0, 0.77778], 8926: [0.13667, 0.63667, 0, 0, 0.77778], 8927: [0.13667, 0.63667, 0, 0, 0.77778], 8928: [0.30274, 0.79383, 0, 0, 0.77778], 8929: [0.30274, 0.79383, 0, 0, 0.77778], 8934: [0.23222, 0.74111, 0, 0, 0.77778], 8935: [0.23222, 0.74111, 0, 0, 0.77778], 8936: [0.23222, 0.74111, 0, 0, 0.77778], 8937: [0.23222, 0.74111, 0, 0, 0.77778], 8938: [0.20576, 0.70576, 0, 0, 0.77778], 8939: [0.20576, 0.70576, 0, 0, 0.77778], 8940: [0.30274, 0.79383, 0, 0, 0.77778], 8941: [0.30274, 0.79383, 0, 0, 0.77778], 8994: [0.19444, 0.69224, 0, 0, 0.77778], 8995: [0.19444, 0.69224, 0, 0, 0.77778], 9416: [0.15559, 0.69224, 0, 0, 0.90222], 9484: [0, 0.69224, 0, 0, 0.5], 9488: [0, 0.69224, 0, 0, 0.5], 9492: [0, 0.37788, 0, 0, 0.5], 9496: [0, 0.37788, 0, 0, 0.5], 9585: [0.19444, 0.68889, 0, 0, 0.88889], 9586: [0.19444, 0.74111, 0, 0, 0.88889], 9632: [0, 0.675, 0, 0, 0.77778], 9633: [0, 0.675, 0, 0, 0.77778], 9650: [0, 0.54986, 0, 0, 0.72222], 9651: [0, 0.54986, 0, 0, 0.72222], 9654: [0.03517, 0.54986, 0, 0, 0.77778], 9660: [0, 0.54986, 0, 0, 0.72222], 9661: [0, 0.54986, 0, 0, 0.72222], 9664: [0.03517, 0.54986, 0, 0, 0.77778], 9674: [0.11111, 0.69224, 0, 0, 0.66667], 9733: [0.19444, 0.69224, 0, 0, 0.94445], 10003: [0, 0.69224, 0, 0, 0.83334], 10016: [0, 0.69224, 0, 0, 0.83334], 10731: [0.11111, 0.69224, 0, 0, 0.66667], 10846: [0.19444, 0.75583, 0, 0, 0.61111], 10877: [0.13667, 0.63667, 0, 0, 0.77778], 10878: [0.13667, 0.63667, 0, 0, 0.77778], 10885: [0.25583, 0.75583, 0, 0, 0.77778], 10886: [0.25583, 0.75583, 0, 0, 0.77778], 10887: [0.13597, 0.63597, 0, 0, 0.77778], 10888: [0.13597, 0.63597, 0, 0, 0.77778], 10889: [0.26167, 0.75726, 0, 0, 0.77778], 10890: [0.26167, 0.75726, 0, 0, 0.77778], 10891: [0.48256, 0.98256, 0, 0, 0.77778], 10892: [0.48256, 0.98256, 0, 0, 0.77778], 10901: [0.13667, 0.63667, 0, 0, 0.77778], 10902: [0.13667, 0.63667, 0, 0, 0.77778], 10933: [0.25142, 0.75726, 0, 0, 0.77778], 10934: [0.25142, 0.75726, 0, 0, 0.77778], 10935: [0.26167, 0.75726, 0, 0, 0.77778], 10936: [0.26167, 0.75726, 0, 0, 0.77778], 10937: [0.26167, 0.75726, 0, 0, 0.77778], 10938: [0.26167, 0.75726, 0, 0, 0.77778], 10949: [0.25583, 0.75583, 0, 0, 0.77778], 10950: [0.25583, 0.75583, 0, 0, 0.77778], 10955: [0.28481, 0.79383, 0, 0, 0.77778], 10956: [0.28481, 0.79383, 0, 0, 0.77778], 57350: [0.08167, 0.58167, 0, 0, 0.22222], 57351: [0.08167, 0.58167, 0, 0, 0.38889], 57352: [0.08167, 0.58167, 0, 0, 0.77778], 57353: [0, 0.43056, 0.04028, 0, 0.66667], 57356: [0.25142, 0.75726, 0, 0, 0.77778], 57357: [0.25142, 0.75726, 0, 0, 0.77778], 57358: [0.41951, 0.91951, 0, 0, 0.77778], 57359: [0.30274, 0.79383, 0, 0, 0.77778], 57360: [0.30274, 0.79383, 0, 0, 0.77778], 57361: [0.41951, 0.91951, 0, 0, 0.77778], 57366: [0.25142, 0.75726, 0, 0, 0.77778], 57367: [0.25142, 0.75726, 0, 0, 0.77778], 57368: [0.25142, 0.75726, 0, 0, 0.77778], 57369: [0.25142, 0.75726, 0, 0, 0.77778], 57370: [0.13597, 0.63597, 0, 0, 0.77778], 57371: [0.13597, 0.63597, 0, 0, 0.77778] }, "Caligraphic-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68333, 0, 0.19445, 0.79847], 66: [0, 0.68333, 0.03041, 0.13889, 0.65681], 67: [0, 0.68333, 0.05834, 0.13889, 0.52653], 68: [0, 0.68333, 0.02778, 0.08334, 0.77139], 69: [0, 0.68333, 0.08944, 0.11111, 0.52778], 70: [0, 0.68333, 0.09931, 0.11111, 0.71875], 71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 72: [0, 0.68333, 965e-5, 0.11111, 0.84452], 73: [0, 0.68333, 0.07382, 0, 0.54452], 74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 75: [0, 0.68333, 0.01445, 0.05556, 0.76195], 76: [0, 0.68333, 0, 0.13889, 0.68972], 77: [0, 0.68333, 0, 0.13889, 1.2009], 78: [0, 0.68333, 0.14736, 0.08334, 0.82049], 79: [0, 0.68333, 0.02778, 0.11111, 0.79611], 80: [0, 0.68333, 0.08222, 0.08334, 0.69556], 81: [0.09722, 0.68333, 0, 0.11111, 0.81667], 82: [0, 0.68333, 0, 0.08334, 0.8475], 83: [0, 0.68333, 0.075, 0.13889, 0.60556], 84: [0, 0.68333, 0.25417, 0, 0.54464], 85: [0, 0.68333, 0.09931, 0.08334, 0.62583], 86: [0, 0.68333, 0.08222, 0, 0.61278], 87: [0, 0.68333, 0.08222, 0.08334, 0.98778], 88: [0, 0.68333, 0.14643, 0.13889, 0.7133], 89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 90: [0, 0.68333, 0.07944, 0.13889, 0.72473], 160: [0, 0, 0, 0, 0.25] }, "Fraktur-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69141, 0, 0, 0.29574], 34: [0, 0.69141, 0, 0, 0.21471], 38: [0, 0.69141, 0, 0, 0.73786], 39: [0, 0.69141, 0, 0, 0.21201], 40: [0.24982, 0.74947, 0, 0, 0.38865], 41: [0.24982, 0.74947, 0, 0, 0.38865], 42: [0, 0.62119, 0, 0, 0.27764], 43: [0.08319, 0.58283, 0, 0, 0.75623], 44: [0, 0.10803, 0, 0, 0.27764], 45: [0.08319, 0.58283, 0, 0, 0.75623], 46: [0, 0.10803, 0, 0, 0.27764], 47: [0.24982, 0.74947, 0, 0, 0.50181], 48: [0, 0.47534, 0, 0, 0.50181], 49: [0, 0.47534, 0, 0, 0.50181], 50: [0, 0.47534, 0, 0, 0.50181], 51: [0.18906, 0.47534, 0, 0, 0.50181], 52: [0.18906, 0.47534, 0, 0, 0.50181], 53: [0.18906, 0.47534, 0, 0, 0.50181], 54: [0, 0.69141, 0, 0, 0.50181], 55: [0.18906, 0.47534, 0, 0, 0.50181], 56: [0, 0.69141, 0, 0, 0.50181], 57: [0.18906, 0.47534, 0, 0, 0.50181], 58: [0, 0.47534, 0, 0, 0.21606], 59: [0.12604, 0.47534, 0, 0, 0.21606], 61: [-0.13099, 0.36866, 0, 0, 0.75623], 63: [0, 0.69141, 0, 0, 0.36245], 65: [0, 0.69141, 0, 0, 0.7176], 66: [0, 0.69141, 0, 0, 0.88397], 67: [0, 0.69141, 0, 0, 0.61254], 68: [0, 0.69141, 0, 0, 0.83158], 69: [0, 0.69141, 0, 0, 0.66278], 70: [0.12604, 0.69141, 0, 0, 0.61119], 71: [0, 0.69141, 0, 0, 0.78539], 72: [0.06302, 0.69141, 0, 0, 0.7203], 73: [0, 0.69141, 0, 0, 0.55448], 74: [0.12604, 0.69141, 0, 0, 0.55231], 75: [0, 0.69141, 0, 0, 0.66845], 76: [0, 0.69141, 0, 0, 0.66602], 77: [0, 0.69141, 0, 0, 1.04953], 78: [0, 0.69141, 0, 0, 0.83212], 79: [0, 0.69141, 0, 0, 0.82699], 80: [0.18906, 0.69141, 0, 0, 0.82753], 81: [0.03781, 0.69141, 0, 0, 0.82699], 82: [0, 0.69141, 0, 0, 0.82807], 83: [0, 0.69141, 0, 0, 0.82861], 84: [0, 0.69141, 0, 0, 0.66899], 85: [0, 0.69141, 0, 0, 0.64576], 86: [0, 0.69141, 0, 0, 0.83131], 87: [0, 0.69141, 0, 0, 1.04602], 88: [0, 0.69141, 0, 0, 0.71922], 89: [0.18906, 0.69141, 0, 0, 0.83293], 90: [0.12604, 0.69141, 0, 0, 0.60201], 91: [0.24982, 0.74947, 0, 0, 0.27764], 93: [0.24982, 0.74947, 0, 0, 0.27764], 94: [0, 0.69141, 0, 0, 0.49965], 97: [0, 0.47534, 0, 0, 0.50046], 98: [0, 0.69141, 0, 0, 0.51315], 99: [0, 0.47534, 0, 0, 0.38946], 100: [0, 0.62119, 0, 0, 0.49857], 101: [0, 0.47534, 0, 0, 0.40053], 102: [0.18906, 0.69141, 0, 0, 0.32626], 103: [0.18906, 0.47534, 0, 0, 0.5037], 104: [0.18906, 0.69141, 0, 0, 0.52126], 105: [0, 0.69141, 0, 0, 0.27899], 106: [0, 0.69141, 0, 0, 0.28088], 107: [0, 0.69141, 0, 0, 0.38946], 108: [0, 0.69141, 0, 0, 0.27953], 109: [0, 0.47534, 0, 0, 0.76676], 110: [0, 0.47534, 0, 0, 0.52666], 111: [0, 0.47534, 0, 0, 0.48885], 112: [0.18906, 0.52396, 0, 0, 0.50046], 113: [0.18906, 0.47534, 0, 0, 0.48912], 114: [0, 0.47534, 0, 0, 0.38919], 115: [0, 0.47534, 0, 0, 0.44266], 116: [0, 0.62119, 0, 0, 0.33301], 117: [0, 0.47534, 0, 0, 0.5172], 118: [0, 0.52396, 0, 0, 0.5118], 119: [0, 0.52396, 0, 0, 0.77351], 120: [0.18906, 0.47534, 0, 0, 0.38865], 121: [0.18906, 0.47534, 0, 0, 0.49884], 122: [0.18906, 0.47534, 0, 0, 0.39054], 160: [0, 0, 0, 0, 0.25], 8216: [0, 0.69141, 0, 0, 0.21471], 8217: [0, 0.69141, 0, 0, 0.21471], 58112: [0, 0.62119, 0, 0, 0.49749], 58113: [0, 0.62119, 0, 0, 0.4983], 58114: [0.18906, 0.69141, 0, 0, 0.33328], 58115: [0.18906, 0.69141, 0, 0, 0.32923], 58116: [0.18906, 0.47534, 0, 0, 0.50343], 58117: [0, 0.69141, 0, 0, 0.33301], 58118: [0, 0.62119, 0, 0, 0.33409], 58119: [0, 0.47534, 0, 0, 0.50073] }, "Main-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.35], 34: [0, 0.69444, 0, 0, 0.60278], 35: [0.19444, 0.69444, 0, 0, 0.95833], 36: [0.05556, 0.75, 0, 0, 0.575], 37: [0.05556, 0.75, 0, 0, 0.95833], 38: [0, 0.69444, 0, 0, 0.89444], 39: [0, 0.69444, 0, 0, 0.31944], 40: [0.25, 0.75, 0, 0, 0.44722], 41: [0.25, 0.75, 0, 0, 0.44722], 42: [0, 0.75, 0, 0, 0.575], 43: [0.13333, 0.63333, 0, 0, 0.89444], 44: [0.19444, 0.15556, 0, 0, 0.31944], 45: [0, 0.44444, 0, 0, 0.38333], 46: [0, 0.15556, 0, 0, 0.31944], 47: [0.25, 0.75, 0, 0, 0.575], 48: [0, 0.64444, 0, 0, 0.575], 49: [0, 0.64444, 0, 0, 0.575], 50: [0, 0.64444, 0, 0, 0.575], 51: [0, 0.64444, 0, 0, 0.575], 52: [0, 0.64444, 0, 0, 0.575], 53: [0, 0.64444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0, 0.64444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0, 0.64444, 0, 0, 0.575], 58: [0, 0.44444, 0, 0, 0.31944], 59: [0.19444, 0.44444, 0, 0, 0.31944], 60: [0.08556, 0.58556, 0, 0, 0.89444], 61: [-0.10889, 0.39111, 0, 0, 0.89444], 62: [0.08556, 0.58556, 0, 0, 0.89444], 63: [0, 0.69444, 0, 0, 0.54305], 64: [0, 0.69444, 0, 0, 0.89444], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0, 0, 0.81805], 67: [0, 0.68611, 0, 0, 0.83055], 68: [0, 0.68611, 0, 0, 0.88194], 69: [0, 0.68611, 0, 0, 0.75555], 70: [0, 0.68611, 0, 0, 0.72361], 71: [0, 0.68611, 0, 0, 0.90416], 72: [0, 0.68611, 0, 0, 0.9], 73: [0, 0.68611, 0, 0, 0.43611], 74: [0, 0.68611, 0, 0, 0.59444], 75: [0, 0.68611, 0, 0, 0.90138], 76: [0, 0.68611, 0, 0, 0.69166], 77: [0, 0.68611, 0, 0, 1.09166], 78: [0, 0.68611, 0, 0, 0.9], 79: [0, 0.68611, 0, 0, 0.86388], 80: [0, 0.68611, 0, 0, 0.78611], 81: [0.19444, 0.68611, 0, 0, 0.86388], 82: [0, 0.68611, 0, 0, 0.8625], 83: [0, 0.68611, 0, 0, 0.63889], 84: [0, 0.68611, 0, 0, 0.8], 85: [0, 0.68611, 0, 0, 0.88472], 86: [0, 0.68611, 0.01597, 0, 0.86944], 87: [0, 0.68611, 0.01597, 0, 1.18888], 88: [0, 0.68611, 0, 0, 0.86944], 89: [0, 0.68611, 0.02875, 0, 0.86944], 90: [0, 0.68611, 0, 0, 0.70277], 91: [0.25, 0.75, 0, 0, 0.31944], 92: [0.25, 0.75, 0, 0, 0.575], 93: [0.25, 0.75, 0, 0, 0.31944], 94: [0, 0.69444, 0, 0, 0.575], 95: [0.31, 0.13444, 0.03194, 0, 0.575], 97: [0, 0.44444, 0, 0, 0.55902], 98: [0, 0.69444, 0, 0, 0.63889], 99: [0, 0.44444, 0, 0, 0.51111], 100: [0, 0.69444, 0, 0, 0.63889], 101: [0, 0.44444, 0, 0, 0.52708], 102: [0, 0.69444, 0.10903, 0, 0.35139], 103: [0.19444, 0.44444, 0.01597, 0, 0.575], 104: [0, 0.69444, 0, 0, 0.63889], 105: [0, 0.69444, 0, 0, 0.31944], 106: [0.19444, 0.69444, 0, 0, 0.35139], 107: [0, 0.69444, 0, 0, 0.60694], 108: [0, 0.69444, 0, 0, 0.31944], 109: [0, 0.44444, 0, 0, 0.95833], 110: [0, 0.44444, 0, 0, 0.63889], 111: [0, 0.44444, 0, 0, 0.575], 112: [0.19444, 0.44444, 0, 0, 0.63889], 113: [0.19444, 0.44444, 0, 0, 0.60694], 114: [0, 0.44444, 0, 0, 0.47361], 115: [0, 0.44444, 0, 0, 0.45361], 116: [0, 0.63492, 0, 0, 0.44722], 117: [0, 0.44444, 0, 0, 0.63889], 118: [0, 0.44444, 0.01597, 0, 0.60694], 119: [0, 0.44444, 0.01597, 0, 0.83055], 120: [0, 0.44444, 0, 0, 0.60694], 121: [0.19444, 0.44444, 0.01597, 0, 0.60694], 122: [0, 0.44444, 0, 0, 0.51111], 123: [0.25, 0.75, 0, 0, 0.575], 124: [0.25, 0.75, 0, 0, 0.31944], 125: [0.25, 0.75, 0, 0, 0.575], 126: [0.35, 0.34444, 0, 0, 0.575], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.86853], 168: [0, 0.69444, 0, 0, 0.575], 172: [0, 0.44444, 0, 0, 0.76666], 176: [0, 0.69444, 0, 0, 0.86944], 177: [0.13333, 0.63333, 0, 0, 0.89444], 184: [0.17014, 0, 0, 0, 0.51111], 198: [0, 0.68611, 0, 0, 1.04166], 215: [0.13333, 0.63333, 0, 0, 0.89444], 216: [0.04861, 0.73472, 0, 0, 0.89444], 223: [0, 0.69444, 0, 0, 0.59722], 230: [0, 0.44444, 0, 0, 0.83055], 247: [0.13333, 0.63333, 0, 0, 0.89444], 248: [0.09722, 0.54167, 0, 0, 0.575], 305: [0, 0.44444, 0, 0, 0.31944], 338: [0, 0.68611, 0, 0, 1.16944], 339: [0, 0.44444, 0, 0, 0.89444], 567: [0.19444, 0.44444, 0, 0, 0.35139], 710: [0, 0.69444, 0, 0, 0.575], 711: [0, 0.63194, 0, 0, 0.575], 713: [0, 0.59611, 0, 0, 0.575], 714: [0, 0.69444, 0, 0, 0.575], 715: [0, 0.69444, 0, 0, 0.575], 728: [0, 0.69444, 0, 0, 0.575], 729: [0, 0.69444, 0, 0, 0.31944], 730: [0, 0.69444, 0, 0, 0.86944], 732: [0, 0.69444, 0, 0, 0.575], 733: [0, 0.69444, 0, 0, 0.575], 915: [0, 0.68611, 0, 0, 0.69166], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0, 0, 0.89444], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0, 0, 0.76666], 928: [0, 0.68611, 0, 0, 0.9], 931: [0, 0.68611, 0, 0, 0.83055], 933: [0, 0.68611, 0, 0, 0.89444], 934: [0, 0.68611, 0, 0, 0.83055], 936: [0, 0.68611, 0, 0, 0.89444], 937: [0, 0.68611, 0, 0, 0.83055], 8211: [0, 0.44444, 0.03194, 0, 0.575], 8212: [0, 0.44444, 0.03194, 0, 1.14999], 8216: [0, 0.69444, 0, 0, 0.31944], 8217: [0, 0.69444, 0, 0, 0.31944], 8220: [0, 0.69444, 0, 0, 0.60278], 8221: [0, 0.69444, 0, 0, 0.60278], 8224: [0.19444, 0.69444, 0, 0, 0.51111], 8225: [0.19444, 0.69444, 0, 0, 0.51111], 8242: [0, 0.55556, 0, 0, 0.34444], 8407: [0, 0.72444, 0.15486, 0, 0.575], 8463: [0, 0.69444, 0, 0, 0.66759], 8465: [0, 0.69444, 0, 0, 0.83055], 8467: [0, 0.69444, 0, 0, 0.47361], 8472: [0.19444, 0.44444, 0, 0, 0.74027], 8476: [0, 0.69444, 0, 0, 0.83055], 8501: [0, 0.69444, 0, 0, 0.70277], 8592: [-0.10889, 0.39111, 0, 0, 1.14999], 8593: [0.19444, 0.69444, 0, 0, 0.575], 8594: [-0.10889, 0.39111, 0, 0, 1.14999], 8595: [0.19444, 0.69444, 0, 0, 0.575], 8596: [-0.10889, 0.39111, 0, 0, 1.14999], 8597: [0.25, 0.75, 0, 0, 0.575], 8598: [0.19444, 0.69444, 0, 0, 1.14999], 8599: [0.19444, 0.69444, 0, 0, 1.14999], 8600: [0.19444, 0.69444, 0, 0, 1.14999], 8601: [0.19444, 0.69444, 0, 0, 1.14999], 8636: [-0.10889, 0.39111, 0, 0, 1.14999], 8637: [-0.10889, 0.39111, 0, 0, 1.14999], 8640: [-0.10889, 0.39111, 0, 0, 1.14999], 8641: [-0.10889, 0.39111, 0, 0, 1.14999], 8656: [-0.10889, 0.39111, 0, 0, 1.14999], 8657: [0.19444, 0.69444, 0, 0, 0.70277], 8658: [-0.10889, 0.39111, 0, 0, 1.14999], 8659: [0.19444, 0.69444, 0, 0, 0.70277], 8660: [-0.10889, 0.39111, 0, 0, 1.14999], 8661: [0.25, 0.75, 0, 0, 0.70277], 8704: [0, 0.69444, 0, 0, 0.63889], 8706: [0, 0.69444, 0.06389, 0, 0.62847], 8707: [0, 0.69444, 0, 0, 0.63889], 8709: [0.05556, 0.75, 0, 0, 0.575], 8711: [0, 0.68611, 0, 0, 0.95833], 8712: [0.08556, 0.58556, 0, 0, 0.76666], 8715: [0.08556, 0.58556, 0, 0, 0.76666], 8722: [0.13333, 0.63333, 0, 0, 0.89444], 8723: [0.13333, 0.63333, 0, 0, 0.89444], 8725: [0.25, 0.75, 0, 0, 0.575], 8726: [0.25, 0.75, 0, 0, 0.575], 8727: [-0.02778, 0.47222, 0, 0, 0.575], 8728: [-0.02639, 0.47361, 0, 0, 0.575], 8729: [-0.02639, 0.47361, 0, 0, 0.575], 8730: [0.18, 0.82, 0, 0, 0.95833], 8733: [0, 0.44444, 0, 0, 0.89444], 8734: [0, 0.44444, 0, 0, 1.14999], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.31944], 8741: [0.25, 0.75, 0, 0, 0.575], 8743: [0, 0.55556, 0, 0, 0.76666], 8744: [0, 0.55556, 0, 0, 0.76666], 8745: [0, 0.55556, 0, 0, 0.76666], 8746: [0, 0.55556, 0, 0, 0.76666], 8747: [0.19444, 0.69444, 0.12778, 0, 0.56875], 8764: [-0.10889, 0.39111, 0, 0, 0.89444], 8768: [0.19444, 0.69444, 0, 0, 0.31944], 8771: [222e-5, 0.50222, 0, 0, 0.89444], 8773: [0.027, 0.638, 0, 0, 0.894], 8776: [0.02444, 0.52444, 0, 0, 0.89444], 8781: [222e-5, 0.50222, 0, 0, 0.89444], 8801: [222e-5, 0.50222, 0, 0, 0.89444], 8804: [0.19667, 0.69667, 0, 0, 0.89444], 8805: [0.19667, 0.69667, 0, 0, 0.89444], 8810: [0.08556, 0.58556, 0, 0, 1.14999], 8811: [0.08556, 0.58556, 0, 0, 1.14999], 8826: [0.08556, 0.58556, 0, 0, 0.89444], 8827: [0.08556, 0.58556, 0, 0, 0.89444], 8834: [0.08556, 0.58556, 0, 0, 0.89444], 8835: [0.08556, 0.58556, 0, 0, 0.89444], 8838: [0.19667, 0.69667, 0, 0, 0.89444], 8839: [0.19667, 0.69667, 0, 0, 0.89444], 8846: [0, 0.55556, 0, 0, 0.76666], 8849: [0.19667, 0.69667, 0, 0, 0.89444], 8850: [0.19667, 0.69667, 0, 0, 0.89444], 8851: [0, 0.55556, 0, 0, 0.76666], 8852: [0, 0.55556, 0, 0, 0.76666], 8853: [0.13333, 0.63333, 0, 0, 0.89444], 8854: [0.13333, 0.63333, 0, 0, 0.89444], 8855: [0.13333, 0.63333, 0, 0, 0.89444], 8856: [0.13333, 0.63333, 0, 0, 0.89444], 8857: [0.13333, 0.63333, 0, 0, 0.89444], 8866: [0, 0.69444, 0, 0, 0.70277], 8867: [0, 0.69444, 0, 0, 0.70277], 8868: [0, 0.69444, 0, 0, 0.89444], 8869: [0, 0.69444, 0, 0, 0.89444], 8900: [-0.02639, 0.47361, 0, 0, 0.575], 8901: [-0.02639, 0.47361, 0, 0, 0.31944], 8902: [-0.02778, 0.47222, 0, 0, 0.575], 8968: [0.25, 0.75, 0, 0, 0.51111], 8969: [0.25, 0.75, 0, 0, 0.51111], 8970: [0.25, 0.75, 0, 0, 0.51111], 8971: [0.25, 0.75, 0, 0, 0.51111], 8994: [-0.13889, 0.36111, 0, 0, 1.14999], 8995: [-0.13889, 0.36111, 0, 0, 1.14999], 9651: [0.19444, 0.69444, 0, 0, 1.02222], 9657: [-0.02778, 0.47222, 0, 0, 0.575], 9661: [0.19444, 0.69444, 0, 0, 1.02222], 9667: [-0.02778, 0.47222, 0, 0, 0.575], 9711: [0.19444, 0.69444, 0, 0, 1.14999], 9824: [0.12963, 0.69444, 0, 0, 0.89444], 9825: [0.12963, 0.69444, 0, 0, 0.89444], 9826: [0.12963, 0.69444, 0, 0, 0.89444], 9827: [0.12963, 0.69444, 0, 0, 0.89444], 9837: [0, 0.75, 0, 0, 0.44722], 9838: [0.19444, 0.69444, 0, 0, 0.44722], 9839: [0.19444, 0.69444, 0, 0, 0.44722], 10216: [0.25, 0.75, 0, 0, 0.44722], 10217: [0.25, 0.75, 0, 0, 0.44722], 10815: [0, 0.68611, 0, 0, 0.9], 10927: [0.19667, 0.69667, 0, 0, 0.89444], 10928: [0.19667, 0.69667, 0, 0, 0.89444], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Main-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.11417, 0, 0.38611], 34: [0, 0.69444, 0.07939, 0, 0.62055], 35: [0.19444, 0.69444, 0.06833, 0, 0.94444], 37: [0.05556, 0.75, 0.12861, 0, 0.94444], 38: [0, 0.69444, 0.08528, 0, 0.88555], 39: [0, 0.69444, 0.12945, 0, 0.35555], 40: [0.25, 0.75, 0.15806, 0, 0.47333], 41: [0.25, 0.75, 0.03306, 0, 0.47333], 42: [0, 0.75, 0.14333, 0, 0.59111], 43: [0.10333, 0.60333, 0.03306, 0, 0.88555], 44: [0.19444, 0.14722, 0, 0, 0.35555], 45: [0, 0.44444, 0.02611, 0, 0.41444], 46: [0, 0.14722, 0, 0, 0.35555], 47: [0.25, 0.75, 0.15806, 0, 0.59111], 48: [0, 0.64444, 0.13167, 0, 0.59111], 49: [0, 0.64444, 0.13167, 0, 0.59111], 50: [0, 0.64444, 0.13167, 0, 0.59111], 51: [0, 0.64444, 0.13167, 0, 0.59111], 52: [0.19444, 0.64444, 0.13167, 0, 0.59111], 53: [0, 0.64444, 0.13167, 0, 0.59111], 54: [0, 0.64444, 0.13167, 0, 0.59111], 55: [0.19444, 0.64444, 0.13167, 0, 0.59111], 56: [0, 0.64444, 0.13167, 0, 0.59111], 57: [0, 0.64444, 0.13167, 0, 0.59111], 58: [0, 0.44444, 0.06695, 0, 0.35555], 59: [0.19444, 0.44444, 0.06695, 0, 0.35555], 61: [-0.10889, 0.39111, 0.06833, 0, 0.88555], 63: [0, 0.69444, 0.11472, 0, 0.59111], 64: [0, 0.69444, 0.09208, 0, 0.88555], 65: [0, 0.68611, 0, 0, 0.86555], 66: [0, 0.68611, 0.0992, 0, 0.81666], 67: [0, 0.68611, 0.14208, 0, 0.82666], 68: [0, 0.68611, 0.09062, 0, 0.87555], 69: [0, 0.68611, 0.11431, 0, 0.75666], 70: [0, 0.68611, 0.12903, 0, 0.72722], 71: [0, 0.68611, 0.07347, 0, 0.89527], 72: [0, 0.68611, 0.17208, 0, 0.8961], 73: [0, 0.68611, 0.15681, 0, 0.47166], 74: [0, 0.68611, 0.145, 0, 0.61055], 75: [0, 0.68611, 0.14208, 0, 0.89499], 76: [0, 0.68611, 0, 0, 0.69777], 77: [0, 0.68611, 0.17208, 0, 1.07277], 78: [0, 0.68611, 0.17208, 0, 0.8961], 79: [0, 0.68611, 0.09062, 0, 0.85499], 80: [0, 0.68611, 0.0992, 0, 0.78721], 81: [0.19444, 0.68611, 0.09062, 0, 0.85499], 82: [0, 0.68611, 0.02559, 0, 0.85944], 83: [0, 0.68611, 0.11264, 0, 0.64999], 84: [0, 0.68611, 0.12903, 0, 0.7961], 85: [0, 0.68611, 0.17208, 0, 0.88083], 86: [0, 0.68611, 0.18625, 0, 0.86555], 87: [0, 0.68611, 0.18625, 0, 1.15999], 88: [0, 0.68611, 0.15681, 0, 0.86555], 89: [0, 0.68611, 0.19803, 0, 0.86555], 90: [0, 0.68611, 0.14208, 0, 0.70888], 91: [0.25, 0.75, 0.1875, 0, 0.35611], 93: [0.25, 0.75, 0.09972, 0, 0.35611], 94: [0, 0.69444, 0.06709, 0, 0.59111], 95: [0.31, 0.13444, 0.09811, 0, 0.59111], 97: [0, 0.44444, 0.09426, 0, 0.59111], 98: [0, 0.69444, 0.07861, 0, 0.53222], 99: [0, 0.44444, 0.05222, 0, 0.53222], 100: [0, 0.69444, 0.10861, 0, 0.59111], 101: [0, 0.44444, 0.085, 0, 0.53222], 102: [0.19444, 0.69444, 0.21778, 0, 0.4], 103: [0.19444, 0.44444, 0.105, 0, 0.53222], 104: [0, 0.69444, 0.09426, 0, 0.59111], 105: [0, 0.69326, 0.11387, 0, 0.35555], 106: [0.19444, 0.69326, 0.1672, 0, 0.35555], 107: [0, 0.69444, 0.11111, 0, 0.53222], 108: [0, 0.69444, 0.10861, 0, 0.29666], 109: [0, 0.44444, 0.09426, 0, 0.94444], 110: [0, 0.44444, 0.09426, 0, 0.64999], 111: [0, 0.44444, 0.07861, 0, 0.59111], 112: [0.19444, 0.44444, 0.07861, 0, 0.59111], 113: [0.19444, 0.44444, 0.105, 0, 0.53222], 114: [0, 0.44444, 0.11111, 0, 0.50167], 115: [0, 0.44444, 0.08167, 0, 0.48694], 116: [0, 0.63492, 0.09639, 0, 0.385], 117: [0, 0.44444, 0.09426, 0, 0.62055], 118: [0, 0.44444, 0.11111, 0, 0.53222], 119: [0, 0.44444, 0.11111, 0, 0.76777], 120: [0, 0.44444, 0.12583, 0, 0.56055], 121: [0.19444, 0.44444, 0.105, 0, 0.56166], 122: [0, 0.44444, 0.13889, 0, 0.49055], 126: [0.35, 0.34444, 0.11472, 0, 0.59111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0.11473, 0, 0.59111], 176: [0, 0.69444, 0, 0, 0.94888], 184: [0.17014, 0, 0, 0, 0.53222], 198: [0, 0.68611, 0.11431, 0, 1.02277], 216: [0.04861, 0.73472, 0.09062, 0, 0.88555], 223: [0.19444, 0.69444, 0.09736, 0, 0.665], 230: [0, 0.44444, 0.085, 0, 0.82666], 248: [0.09722, 0.54167, 0.09458, 0, 0.59111], 305: [0, 0.44444, 0.09426, 0, 0.35555], 338: [0, 0.68611, 0.11431, 0, 1.14054], 339: [0, 0.44444, 0.085, 0, 0.82666], 567: [0.19444, 0.44444, 0.04611, 0, 0.385], 710: [0, 0.69444, 0.06709, 0, 0.59111], 711: [0, 0.63194, 0.08271, 0, 0.59111], 713: [0, 0.59444, 0.10444, 0, 0.59111], 714: [0, 0.69444, 0.08528, 0, 0.59111], 715: [0, 0.69444, 0, 0, 0.59111], 728: [0, 0.69444, 0.10333, 0, 0.59111], 729: [0, 0.69444, 0.12945, 0, 0.35555], 730: [0, 0.69444, 0, 0, 0.94888], 732: [0, 0.69444, 0.11472, 0, 0.59111], 733: [0, 0.69444, 0.11472, 0, 0.59111], 915: [0, 0.68611, 0.12903, 0, 0.69777], 916: [0, 0.68611, 0, 0, 0.94444], 920: [0, 0.68611, 0.09062, 0, 0.88555], 923: [0, 0.68611, 0, 0, 0.80666], 926: [0, 0.68611, 0.15092, 0, 0.76777], 928: [0, 0.68611, 0.17208, 0, 0.8961], 931: [0, 0.68611, 0.11431, 0, 0.82666], 933: [0, 0.68611, 0.10778, 0, 0.88555], 934: [0, 0.68611, 0.05632, 0, 0.82666], 936: [0, 0.68611, 0.10778, 0, 0.88555], 937: [0, 0.68611, 0.0992, 0, 0.82666], 8211: [0, 0.44444, 0.09811, 0, 0.59111], 8212: [0, 0.44444, 0.09811, 0, 1.18221], 8216: [0, 0.69444, 0.12945, 0, 0.35555], 8217: [0, 0.69444, 0.12945, 0, 0.35555], 8220: [0, 0.69444, 0.16772, 0, 0.62055], 8221: [0, 0.69444, 0.07939, 0, 0.62055] }, "Main-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.12417, 0, 0.30667], 34: [0, 0.69444, 0.06961, 0, 0.51444], 35: [0.19444, 0.69444, 0.06616, 0, 0.81777], 37: [0.05556, 0.75, 0.13639, 0, 0.81777], 38: [0, 0.69444, 0.09694, 0, 0.76666], 39: [0, 0.69444, 0.12417, 0, 0.30667], 40: [0.25, 0.75, 0.16194, 0, 0.40889], 41: [0.25, 0.75, 0.03694, 0, 0.40889], 42: [0, 0.75, 0.14917, 0, 0.51111], 43: [0.05667, 0.56167, 0.03694, 0, 0.76666], 44: [0.19444, 0.10556, 0, 0, 0.30667], 45: [0, 0.43056, 0.02826, 0, 0.35778], 46: [0, 0.10556, 0, 0, 0.30667], 47: [0.25, 0.75, 0.16194, 0, 0.51111], 48: [0, 0.64444, 0.13556, 0, 0.51111], 49: [0, 0.64444, 0.13556, 0, 0.51111], 50: [0, 0.64444, 0.13556, 0, 0.51111], 51: [0, 0.64444, 0.13556, 0, 0.51111], 52: [0.19444, 0.64444, 0.13556, 0, 0.51111], 53: [0, 0.64444, 0.13556, 0, 0.51111], 54: [0, 0.64444, 0.13556, 0, 0.51111], 55: [0.19444, 0.64444, 0.13556, 0, 0.51111], 56: [0, 0.64444, 0.13556, 0, 0.51111], 57: [0, 0.64444, 0.13556, 0, 0.51111], 58: [0, 0.43056, 0.0582, 0, 0.30667], 59: [0.19444, 0.43056, 0.0582, 0, 0.30667], 61: [-0.13313, 0.36687, 0.06616, 0, 0.76666], 63: [0, 0.69444, 0.1225, 0, 0.51111], 64: [0, 0.69444, 0.09597, 0, 0.76666], 65: [0, 0.68333, 0, 0, 0.74333], 66: [0, 0.68333, 0.10257, 0, 0.70389], 67: [0, 0.68333, 0.14528, 0, 0.71555], 68: [0, 0.68333, 0.09403, 0, 0.755], 69: [0, 0.68333, 0.12028, 0, 0.67833], 70: [0, 0.68333, 0.13305, 0, 0.65277], 71: [0, 0.68333, 0.08722, 0, 0.77361], 72: [0, 0.68333, 0.16389, 0, 0.74333], 73: [0, 0.68333, 0.15806, 0, 0.38555], 74: [0, 0.68333, 0.14028, 0, 0.525], 75: [0, 0.68333, 0.14528, 0, 0.76888], 76: [0, 0.68333, 0, 0, 0.62722], 77: [0, 0.68333, 0.16389, 0, 0.89666], 78: [0, 0.68333, 0.16389, 0, 0.74333], 79: [0, 0.68333, 0.09403, 0, 0.76666], 80: [0, 0.68333, 0.10257, 0, 0.67833], 81: [0.19444, 0.68333, 0.09403, 0, 0.76666], 82: [0, 0.68333, 0.03868, 0, 0.72944], 83: [0, 0.68333, 0.11972, 0, 0.56222], 84: [0, 0.68333, 0.13305, 0, 0.71555], 85: [0, 0.68333, 0.16389, 0, 0.74333], 86: [0, 0.68333, 0.18361, 0, 0.74333], 87: [0, 0.68333, 0.18361, 0, 0.99888], 88: [0, 0.68333, 0.15806, 0, 0.74333], 89: [0, 0.68333, 0.19383, 0, 0.74333], 90: [0, 0.68333, 0.14528, 0, 0.61333], 91: [0.25, 0.75, 0.1875, 0, 0.30667], 93: [0.25, 0.75, 0.10528, 0, 0.30667], 94: [0, 0.69444, 0.06646, 0, 0.51111], 95: [0.31, 0.12056, 0.09208, 0, 0.51111], 97: [0, 0.43056, 0.07671, 0, 0.51111], 98: [0, 0.69444, 0.06312, 0, 0.46], 99: [0, 0.43056, 0.05653, 0, 0.46], 100: [0, 0.69444, 0.10333, 0, 0.51111], 101: [0, 0.43056, 0.07514, 0, 0.46], 102: [0.19444, 0.69444, 0.21194, 0, 0.30667], 103: [0.19444, 0.43056, 0.08847, 0, 0.46], 104: [0, 0.69444, 0.07671, 0, 0.51111], 105: [0, 0.65536, 0.1019, 0, 0.30667], 106: [0.19444, 0.65536, 0.14467, 0, 0.30667], 107: [0, 0.69444, 0.10764, 0, 0.46], 108: [0, 0.69444, 0.10333, 0, 0.25555], 109: [0, 0.43056, 0.07671, 0, 0.81777], 110: [0, 0.43056, 0.07671, 0, 0.56222], 111: [0, 0.43056, 0.06312, 0, 0.51111], 112: [0.19444, 0.43056, 0.06312, 0, 0.51111], 113: [0.19444, 0.43056, 0.08847, 0, 0.46], 114: [0, 0.43056, 0.10764, 0, 0.42166], 115: [0, 0.43056, 0.08208, 0, 0.40889], 116: [0, 0.61508, 0.09486, 0, 0.33222], 117: [0, 0.43056, 0.07671, 0, 0.53666], 118: [0, 0.43056, 0.10764, 0, 0.46], 119: [0, 0.43056, 0.10764, 0, 0.66444], 120: [0, 0.43056, 0.12042, 0, 0.46389], 121: [0.19444, 0.43056, 0.08847, 0, 0.48555], 122: [0, 0.43056, 0.12292, 0, 0.40889], 126: [0.35, 0.31786, 0.11585, 0, 0.51111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.66786, 0.10474, 0, 0.51111], 176: [0, 0.69444, 0, 0, 0.83129], 184: [0.17014, 0, 0, 0, 0.46], 198: [0, 0.68333, 0.12028, 0, 0.88277], 216: [0.04861, 0.73194, 0.09403, 0, 0.76666], 223: [0.19444, 0.69444, 0.10514, 0, 0.53666], 230: [0, 0.43056, 0.07514, 0, 0.71555], 248: [0.09722, 0.52778, 0.09194, 0, 0.51111], 338: [0, 0.68333, 0.12028, 0, 0.98499], 339: [0, 0.43056, 0.07514, 0, 0.71555], 710: [0, 0.69444, 0.06646, 0, 0.51111], 711: [0, 0.62847, 0.08295, 0, 0.51111], 713: [0, 0.56167, 0.10333, 0, 0.51111], 714: [0, 0.69444, 0.09694, 0, 0.51111], 715: [0, 0.69444, 0, 0, 0.51111], 728: [0, 0.69444, 0.10806, 0, 0.51111], 729: [0, 0.66786, 0.11752, 0, 0.30667], 730: [0, 0.69444, 0, 0, 0.83129], 732: [0, 0.66786, 0.11585, 0, 0.51111], 733: [0, 0.69444, 0.1225, 0, 0.51111], 915: [0, 0.68333, 0.13305, 0, 0.62722], 916: [0, 0.68333, 0, 0, 0.81777], 920: [0, 0.68333, 0.09403, 0, 0.76666], 923: [0, 0.68333, 0, 0, 0.69222], 926: [0, 0.68333, 0.15294, 0, 0.66444], 928: [0, 0.68333, 0.16389, 0, 0.74333], 931: [0, 0.68333, 0.12028, 0, 0.71555], 933: [0, 0.68333, 0.11111, 0, 0.76666], 934: [0, 0.68333, 0.05986, 0, 0.71555], 936: [0, 0.68333, 0.11111, 0, 0.76666], 937: [0, 0.68333, 0.10257, 0, 0.71555], 8211: [0, 0.43056, 0.09208, 0, 0.51111], 8212: [0, 0.43056, 0.09208, 0, 1.02222], 8216: [0, 0.69444, 0.12417, 0, 0.30667], 8217: [0, 0.69444, 0.12417, 0, 0.30667], 8220: [0, 0.69444, 0.1685, 0, 0.51444], 8221: [0, 0.69444, 0.06961, 0, 0.51444], 8463: [0, 0.68889, 0, 0, 0.54028] }, "Main-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.27778], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.77778], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.19444, 0.10556, 0, 0, 0.27778], 45: [0, 0.43056, 0, 0, 0.33333], 46: [0, 0.10556, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.64444, 0, 0, 0.5], 49: [0, 0.64444, 0, 0, 0.5], 50: [0, 0.64444, 0, 0, 0.5], 51: [0, 0.64444, 0, 0, 0.5], 52: [0, 0.64444, 0, 0, 0.5], 53: [0, 0.64444, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0, 0.64444, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0, 0.64444, 0, 0, 0.5], 58: [0, 0.43056, 0, 0, 0.27778], 59: [0.19444, 0.43056, 0, 0, 0.27778], 60: [0.0391, 0.5391, 0, 0, 0.77778], 61: [-0.13313, 0.36687, 0, 0, 0.77778], 62: [0.0391, 0.5391, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.77778], 65: [0, 0.68333, 0, 0, 0.75], 66: [0, 0.68333, 0, 0, 0.70834], 67: [0, 0.68333, 0, 0, 0.72222], 68: [0, 0.68333, 0, 0, 0.76389], 69: [0, 0.68333, 0, 0, 0.68056], 70: [0, 0.68333, 0, 0, 0.65278], 71: [0, 0.68333, 0, 0, 0.78472], 72: [0, 0.68333, 0, 0, 0.75], 73: [0, 0.68333, 0, 0, 0.36111], 74: [0, 0.68333, 0, 0, 0.51389], 75: [0, 0.68333, 0, 0, 0.77778], 76: [0, 0.68333, 0, 0, 0.625], 77: [0, 0.68333, 0, 0, 0.91667], 78: [0, 0.68333, 0, 0, 0.75], 79: [0, 0.68333, 0, 0, 0.77778], 80: [0, 0.68333, 0, 0, 0.68056], 81: [0.19444, 0.68333, 0, 0, 0.77778], 82: [0, 0.68333, 0, 0, 0.73611], 83: [0, 0.68333, 0, 0, 0.55556], 84: [0, 0.68333, 0, 0, 0.72222], 85: [0, 0.68333, 0, 0, 0.75], 86: [0, 0.68333, 0.01389, 0, 0.75], 87: [0, 0.68333, 0.01389, 0, 1.02778], 88: [0, 0.68333, 0, 0, 0.75], 89: [0, 0.68333, 0.025, 0, 0.75], 90: [0, 0.68333, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.27778], 92: [0.25, 0.75, 0, 0, 0.5], 93: [0.25, 0.75, 0, 0, 0.27778], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.31, 0.12056, 0.02778, 0, 0.5], 97: [0, 0.43056, 0, 0, 0.5], 98: [0, 0.69444, 0, 0, 0.55556], 99: [0, 0.43056, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.55556], 101: [0, 0.43056, 0, 0, 0.44445], 102: [0, 0.69444, 0.07778, 0, 0.30556], 103: [0.19444, 0.43056, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.55556], 105: [0, 0.66786, 0, 0, 0.27778], 106: [0.19444, 0.66786, 0, 0, 0.30556], 107: [0, 0.69444, 0, 0, 0.52778], 108: [0, 0.69444, 0, 0, 0.27778], 109: [0, 0.43056, 0, 0, 0.83334], 110: [0, 0.43056, 0, 0, 0.55556], 111: [0, 0.43056, 0, 0, 0.5], 112: [0.19444, 0.43056, 0, 0, 0.55556], 113: [0.19444, 0.43056, 0, 0, 0.52778], 114: [0, 0.43056, 0, 0, 0.39167], 115: [0, 0.43056, 0, 0, 0.39445], 116: [0, 0.61508, 0, 0, 0.38889], 117: [0, 0.43056, 0, 0, 0.55556], 118: [0, 0.43056, 0.01389, 0, 0.52778], 119: [0, 0.43056, 0.01389, 0, 0.72222], 120: [0, 0.43056, 0, 0, 0.52778], 121: [0.19444, 0.43056, 0.01389, 0, 0.52778], 122: [0, 0.43056, 0, 0, 0.44445], 123: [0.25, 0.75, 0, 0, 0.5], 124: [0.25, 0.75, 0, 0, 0.27778], 125: [0.25, 0.75, 0, 0, 0.5], 126: [0.35, 0.31786, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.76909], 167: [0.19444, 0.69444, 0, 0, 0.44445], 168: [0, 0.66786, 0, 0, 0.5], 172: [0, 0.43056, 0, 0, 0.66667], 176: [0, 0.69444, 0, 0, 0.75], 177: [0.08333, 0.58333, 0, 0, 0.77778], 182: [0.19444, 0.69444, 0, 0, 0.61111], 184: [0.17014, 0, 0, 0, 0.44445], 198: [0, 0.68333, 0, 0, 0.90278], 215: [0.08333, 0.58333, 0, 0, 0.77778], 216: [0.04861, 0.73194, 0, 0, 0.77778], 223: [0, 0.69444, 0, 0, 0.5], 230: [0, 0.43056, 0, 0, 0.72222], 247: [0.08333, 0.58333, 0, 0, 0.77778], 248: [0.09722, 0.52778, 0, 0, 0.5], 305: [0, 0.43056, 0, 0, 0.27778], 338: [0, 0.68333, 0, 0, 1.01389], 339: [0, 0.43056, 0, 0, 0.77778], 567: [0.19444, 0.43056, 0, 0, 0.30556], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.62847, 0, 0, 0.5], 713: [0, 0.56778, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.66786, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.75], 732: [0, 0.66786, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.68333, 0, 0, 0.625], 916: [0, 0.68333, 0, 0, 0.83334], 920: [0, 0.68333, 0, 0, 0.77778], 923: [0, 0.68333, 0, 0, 0.69445], 926: [0, 0.68333, 0, 0, 0.66667], 928: [0, 0.68333, 0, 0, 0.75], 931: [0, 0.68333, 0, 0, 0.72222], 933: [0, 0.68333, 0, 0, 0.77778], 934: [0, 0.68333, 0, 0, 0.72222], 936: [0, 0.68333, 0, 0, 0.77778], 937: [0, 0.68333, 0, 0, 0.72222], 8211: [0, 0.43056, 0.02778, 0, 0.5], 8212: [0, 0.43056, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5], 8224: [0.19444, 0.69444, 0, 0, 0.44445], 8225: [0.19444, 0.69444, 0, 0, 0.44445], 8230: [0, 0.123, 0, 0, 1.172], 8242: [0, 0.55556, 0, 0, 0.275], 8407: [0, 0.71444, 0.15382, 0, 0.5], 8463: [0, 0.68889, 0, 0, 0.54028], 8465: [0, 0.69444, 0, 0, 0.72222], 8467: [0, 0.69444, 0, 0.11111, 0.41667], 8472: [0.19444, 0.43056, 0, 0.11111, 0.63646], 8476: [0, 0.69444, 0, 0, 0.72222], 8501: [0, 0.69444, 0, 0, 0.61111], 8592: [-0.13313, 0.36687, 0, 0, 1], 8593: [0.19444, 0.69444, 0, 0, 0.5], 8594: [-0.13313, 0.36687, 0, 0, 1], 8595: [0.19444, 0.69444, 0, 0, 0.5], 8596: [-0.13313, 0.36687, 0, 0, 1], 8597: [0.25, 0.75, 0, 0, 0.5], 8598: [0.19444, 0.69444, 0, 0, 1], 8599: [0.19444, 0.69444, 0, 0, 1], 8600: [0.19444, 0.69444, 0, 0, 1], 8601: [0.19444, 0.69444, 0, 0, 1], 8614: [0.011, 0.511, 0, 0, 1], 8617: [0.011, 0.511, 0, 0, 1.126], 8618: [0.011, 0.511, 0, 0, 1.126], 8636: [-0.13313, 0.36687, 0, 0, 1], 8637: [-0.13313, 0.36687, 0, 0, 1], 8640: [-0.13313, 0.36687, 0, 0, 1], 8641: [-0.13313, 0.36687, 0, 0, 1], 8652: [0.011, 0.671, 0, 0, 1], 8656: [-0.13313, 0.36687, 0, 0, 1], 8657: [0.19444, 0.69444, 0, 0, 0.61111], 8658: [-0.13313, 0.36687, 0, 0, 1], 8659: [0.19444, 0.69444, 0, 0, 0.61111], 8660: [-0.13313, 0.36687, 0, 0, 1], 8661: [0.25, 0.75, 0, 0, 0.61111], 8704: [0, 0.69444, 0, 0, 0.55556], 8706: [0, 0.69444, 0.05556, 0.08334, 0.5309], 8707: [0, 0.69444, 0, 0, 0.55556], 8709: [0.05556, 0.75, 0, 0, 0.5], 8711: [0, 0.68333, 0, 0, 0.83334], 8712: [0.0391, 0.5391, 0, 0, 0.66667], 8715: [0.0391, 0.5391, 0, 0, 0.66667], 8722: [0.08333, 0.58333, 0, 0, 0.77778], 8723: [0.08333, 0.58333, 0, 0, 0.77778], 8725: [0.25, 0.75, 0, 0, 0.5], 8726: [0.25, 0.75, 0, 0, 0.5], 8727: [-0.03472, 0.46528, 0, 0, 0.5], 8728: [-0.05555, 0.44445, 0, 0, 0.5], 8729: [-0.05555, 0.44445, 0, 0, 0.5], 8730: [0.2, 0.8, 0, 0, 0.83334], 8733: [0, 0.43056, 0, 0, 0.77778], 8734: [0, 0.43056, 0, 0, 1], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.27778], 8741: [0.25, 0.75, 0, 0, 0.5], 8743: [0, 0.55556, 0, 0, 0.66667], 8744: [0, 0.55556, 0, 0, 0.66667], 8745: [0, 0.55556, 0, 0, 0.66667], 8746: [0, 0.55556, 0, 0, 0.66667], 8747: [0.19444, 0.69444, 0.11111, 0, 0.41667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8768: [0.19444, 0.69444, 0, 0, 0.27778], 8771: [-0.03625, 0.46375, 0, 0, 0.77778], 8773: [-0.022, 0.589, 0, 0, 0.778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8781: [-0.03625, 0.46375, 0, 0, 0.77778], 8784: [-0.133, 0.673, 0, 0, 0.778], 8801: [-0.03625, 0.46375, 0, 0, 0.77778], 8804: [0.13597, 0.63597, 0, 0, 0.77778], 8805: [0.13597, 0.63597, 0, 0, 0.77778], 8810: [0.0391, 0.5391, 0, 0, 1], 8811: [0.0391, 0.5391, 0, 0, 1], 8826: [0.0391, 0.5391, 0, 0, 0.77778], 8827: [0.0391, 0.5391, 0, 0, 0.77778], 8834: [0.0391, 0.5391, 0, 0, 0.77778], 8835: [0.0391, 0.5391, 0, 0, 0.77778], 8838: [0.13597, 0.63597, 0, 0, 0.77778], 8839: [0.13597, 0.63597, 0, 0, 0.77778], 8846: [0, 0.55556, 0, 0, 0.66667], 8849: [0.13597, 0.63597, 0, 0, 0.77778], 8850: [0.13597, 0.63597, 0, 0, 0.77778], 8851: [0, 0.55556, 0, 0, 0.66667], 8852: [0, 0.55556, 0, 0, 0.66667], 8853: [0.08333, 0.58333, 0, 0, 0.77778], 8854: [0.08333, 0.58333, 0, 0, 0.77778], 8855: [0.08333, 0.58333, 0, 0, 0.77778], 8856: [0.08333, 0.58333, 0, 0, 0.77778], 8857: [0.08333, 0.58333, 0, 0, 0.77778], 8866: [0, 0.69444, 0, 0, 0.61111], 8867: [0, 0.69444, 0, 0, 0.61111], 8868: [0, 0.69444, 0, 0, 0.77778], 8869: [0, 0.69444, 0, 0, 0.77778], 8872: [0.249, 0.75, 0, 0, 0.867], 8900: [-0.05555, 0.44445, 0, 0, 0.5], 8901: [-0.05555, 0.44445, 0, 0, 0.27778], 8902: [-0.03472, 0.46528, 0, 0, 0.5], 8904: [5e-3, 0.505, 0, 0, 0.9], 8942: [0.03, 0.903, 0, 0, 0.278], 8943: [-0.19, 0.313, 0, 0, 1.172], 8945: [-0.1, 0.823, 0, 0, 1.282], 8968: [0.25, 0.75, 0, 0, 0.44445], 8969: [0.25, 0.75, 0, 0, 0.44445], 8970: [0.25, 0.75, 0, 0, 0.44445], 8971: [0.25, 0.75, 0, 0, 0.44445], 8994: [-0.14236, 0.35764, 0, 0, 1], 8995: [-0.14236, 0.35764, 0, 0, 1], 9136: [0.244, 0.744, 0, 0, 0.412], 9137: [0.244, 0.745, 0, 0, 0.412], 9651: [0.19444, 0.69444, 0, 0, 0.88889], 9657: [-0.03472, 0.46528, 0, 0, 0.5], 9661: [0.19444, 0.69444, 0, 0, 0.88889], 9667: [-0.03472, 0.46528, 0, 0, 0.5], 9711: [0.19444, 0.69444, 0, 0, 1], 9824: [0.12963, 0.69444, 0, 0, 0.77778], 9825: [0.12963, 0.69444, 0, 0, 0.77778], 9826: [0.12963, 0.69444, 0, 0, 0.77778], 9827: [0.12963, 0.69444, 0, 0, 0.77778], 9837: [0, 0.75, 0, 0, 0.38889], 9838: [0.19444, 0.69444, 0, 0, 0.38889], 9839: [0.19444, 0.69444, 0, 0, 0.38889], 10216: [0.25, 0.75, 0, 0, 0.38889], 10217: [0.25, 0.75, 0, 0, 0.38889], 10222: [0.244, 0.744, 0, 0, 0.412], 10223: [0.244, 0.745, 0, 0, 0.412], 10229: [0.011, 0.511, 0, 0, 1.609], 10230: [0.011, 0.511, 0, 0, 1.638], 10231: [0.011, 0.511, 0, 0, 1.859], 10232: [0.024, 0.525, 0, 0, 1.609], 10233: [0.024, 0.525, 0, 0, 1.638], 10234: [0.024, 0.525, 0, 0, 1.858], 10236: [0.011, 0.511, 0, 0, 1.638], 10815: [0, 0.68333, 0, 0, 0.75], 10927: [0.13597, 0.63597, 0, 0, 0.77778], 10928: [0.13597, 0.63597, 0, 0, 0.77778], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Math-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.44444, 0, 0, 0.575], 49: [0, 0.44444, 0, 0, 0.575], 50: [0, 0.44444, 0, 0, 0.575], 51: [0.19444, 0.44444, 0, 0, 0.575], 52: [0.19444, 0.44444, 0, 0, 0.575], 53: [0.19444, 0.44444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0.19444, 0.44444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0.19444, 0.44444, 0, 0, 0.575], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0.04835, 0, 0.8664], 67: [0, 0.68611, 0.06979, 0, 0.81694], 68: [0, 0.68611, 0.03194, 0, 0.93812], 69: [0, 0.68611, 0.05451, 0, 0.81007], 70: [0, 0.68611, 0.15972, 0, 0.68889], 71: [0, 0.68611, 0, 0, 0.88673], 72: [0, 0.68611, 0.08229, 0, 0.98229], 73: [0, 0.68611, 0.07778, 0, 0.51111], 74: [0, 0.68611, 0.10069, 0, 0.63125], 75: [0, 0.68611, 0.06979, 0, 0.97118], 76: [0, 0.68611, 0, 0, 0.75555], 77: [0, 0.68611, 0.11424, 0, 1.14201], 78: [0, 0.68611, 0.11424, 0, 0.95034], 79: [0, 0.68611, 0.03194, 0, 0.83666], 80: [0, 0.68611, 0.15972, 0, 0.72309], 81: [0.19444, 0.68611, 0, 0, 0.86861], 82: [0, 0.68611, 421e-5, 0, 0.87235], 83: [0, 0.68611, 0.05382, 0, 0.69271], 84: [0, 0.68611, 0.15972, 0, 0.63663], 85: [0, 0.68611, 0.11424, 0, 0.80027], 86: [0, 0.68611, 0.25555, 0, 0.67778], 87: [0, 0.68611, 0.15972, 0, 1.09305], 88: [0, 0.68611, 0.07778, 0, 0.94722], 89: [0, 0.68611, 0.25555, 0, 0.67458], 90: [0, 0.68611, 0.06979, 0, 0.77257], 97: [0, 0.44444, 0, 0, 0.63287], 98: [0, 0.69444, 0, 0, 0.52083], 99: [0, 0.44444, 0, 0, 0.51342], 100: [0, 0.69444, 0, 0, 0.60972], 101: [0, 0.44444, 0, 0, 0.55361], 102: [0.19444, 0.69444, 0.11042, 0, 0.56806], 103: [0.19444, 0.44444, 0.03704, 0, 0.5449], 104: [0, 0.69444, 0, 0, 0.66759], 105: [0, 0.69326, 0, 0, 0.4048], 106: [0.19444, 0.69326, 0.0622, 0, 0.47083], 107: [0, 0.69444, 0.01852, 0, 0.6037], 108: [0, 0.69444, 88e-4, 0, 0.34815], 109: [0, 0.44444, 0, 0, 1.0324], 110: [0, 0.44444, 0, 0, 0.71296], 111: [0, 0.44444, 0, 0, 0.58472], 112: [0.19444, 0.44444, 0, 0, 0.60092], 113: [0.19444, 0.44444, 0.03704, 0, 0.54213], 114: [0, 0.44444, 0.03194, 0, 0.5287], 115: [0, 0.44444, 0, 0, 0.53125], 116: [0, 0.63492, 0, 0, 0.41528], 117: [0, 0.44444, 0, 0, 0.68102], 118: [0, 0.44444, 0.03704, 0, 0.56666], 119: [0, 0.44444, 0.02778, 0, 0.83148], 120: [0, 0.44444, 0, 0, 0.65903], 121: [0.19444, 0.44444, 0.03704, 0, 0.59028], 122: [0, 0.44444, 0.04213, 0, 0.55509], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68611, 0.15972, 0, 0.65694], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0.03194, 0, 0.86722], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0.07458, 0, 0.84125], 928: [0, 0.68611, 0.08229, 0, 0.98229], 931: [0, 0.68611, 0.05451, 0, 0.88507], 933: [0, 0.68611, 0.15972, 0, 0.67083], 934: [0, 0.68611, 0, 0, 0.76666], 936: [0, 0.68611, 0.11653, 0, 0.71402], 937: [0, 0.68611, 0.04835, 0, 0.8789], 945: [0, 0.44444, 0, 0, 0.76064], 946: [0.19444, 0.69444, 0.03403, 0, 0.65972], 947: [0.19444, 0.44444, 0.06389, 0, 0.59003], 948: [0, 0.69444, 0.03819, 0, 0.52222], 949: [0, 0.44444, 0, 0, 0.52882], 950: [0.19444, 0.69444, 0.06215, 0, 0.50833], 951: [0.19444, 0.44444, 0.03704, 0, 0.6], 952: [0, 0.69444, 0.03194, 0, 0.5618], 953: [0, 0.44444, 0, 0, 0.41204], 954: [0, 0.44444, 0, 0, 0.66759], 955: [0, 0.69444, 0, 0, 0.67083], 956: [0.19444, 0.44444, 0, 0, 0.70787], 957: [0, 0.44444, 0.06898, 0, 0.57685], 958: [0.19444, 0.69444, 0.03021, 0, 0.50833], 959: [0, 0.44444, 0, 0, 0.58472], 960: [0, 0.44444, 0.03704, 0, 0.68241], 961: [0.19444, 0.44444, 0, 0, 0.6118], 962: [0.09722, 0.44444, 0.07917, 0, 0.42361], 963: [0, 0.44444, 0.03704, 0, 0.68588], 964: [0, 0.44444, 0.13472, 0, 0.52083], 965: [0, 0.44444, 0.03704, 0, 0.63055], 966: [0.19444, 0.44444, 0, 0, 0.74722], 967: [0.19444, 0.44444, 0, 0, 0.71805], 968: [0.19444, 0.69444, 0.03704, 0, 0.75833], 969: [0, 0.44444, 0.03704, 0, 0.71782], 977: [0, 0.69444, 0, 0, 0.69155], 981: [0.19444, 0.69444, 0, 0, 0.7125], 982: [0, 0.44444, 0.03194, 0, 0.975], 1009: [0.19444, 0.44444, 0, 0, 0.6118], 1013: [0, 0.44444, 0, 0, 0.48333], 57649: [0, 0.44444, 0, 0, 0.39352], 57911: [0.19444, 0.44444, 0, 0, 0.43889] }, "Math-Italic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.43056, 0, 0, 0.5], 49: [0, 0.43056, 0, 0, 0.5], 50: [0, 0.43056, 0, 0, 0.5], 51: [0.19444, 0.43056, 0, 0, 0.5], 52: [0.19444, 0.43056, 0, 0, 0.5], 53: [0.19444, 0.43056, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0.19444, 0.43056, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0.19444, 0.43056, 0, 0, 0.5], 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: [0, 0.68333, 0.08125, 0.05556, 0.83125], 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: [0, 0.68333, 0.02778, 0.08334, 0.76278], 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: [0, 0.43056, 0, 0.05556, 0.48472], 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: [0, 0.68333, 0.02778, 0.08334, 0.76278], 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: [0, 0.68333, 0.08125, 0.05556, 0.83125], 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: [0, 0.43056, 0, 0.05556, 0.48472], 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: [0.19444, 0.43056, 0, 0.08334, 0.51702], 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: [0.19444, 0.43056, 0, 0.08334, 0.51702], 1013: [0, 0.43056, 0, 0.05556, 0.4059], 57649: [0, 0.43056, 0, 0.02778, 0.32246], 57911: [0.19444, 0.43056, 0, 0.08334, 0.38403] }, "SansSerif-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.36667], 34: [0, 0.69444, 0, 0, 0.55834], 35: [0.19444, 0.69444, 0, 0, 0.91667], 36: [0.05556, 0.75, 0, 0, 0.55], 37: [0.05556, 0.75, 0, 0, 1.02912], 38: [0, 0.69444, 0, 0, 0.83056], 39: [0, 0.69444, 0, 0, 0.30556], 40: [0.25, 0.75, 0, 0, 0.42778], 41: [0.25, 0.75, 0, 0, 0.42778], 42: [0, 0.75, 0, 0, 0.55], 43: [0.11667, 0.61667, 0, 0, 0.85556], 44: [0.10556, 0.13056, 0, 0, 0.30556], 45: [0, 0.45833, 0, 0, 0.36667], 46: [0, 0.13056, 0, 0, 0.30556], 47: [0.25, 0.75, 0, 0, 0.55], 48: [0, 0.69444, 0, 0, 0.55], 49: [0, 0.69444, 0, 0, 0.55], 50: [0, 0.69444, 0, 0, 0.55], 51: [0, 0.69444, 0, 0, 0.55], 52: [0, 0.69444, 0, 0, 0.55], 53: [0, 0.69444, 0, 0, 0.55], 54: [0, 0.69444, 0, 0, 0.55], 55: [0, 0.69444, 0, 0, 0.55], 56: [0, 0.69444, 0, 0, 0.55], 57: [0, 0.69444, 0, 0, 0.55], 58: [0, 0.45833, 0, 0, 0.30556], 59: [0.10556, 0.45833, 0, 0, 0.30556], 61: [-0.09375, 0.40625, 0, 0, 0.85556], 63: [0, 0.69444, 0, 0, 0.51945], 64: [0, 0.69444, 0, 0, 0.73334], 65: [0, 0.69444, 0, 0, 0.73334], 66: [0, 0.69444, 0, 0, 0.73334], 67: [0, 0.69444, 0, 0, 0.70278], 68: [0, 0.69444, 0, 0, 0.79445], 69: [0, 0.69444, 0, 0, 0.64167], 70: [0, 0.69444, 0, 0, 0.61111], 71: [0, 0.69444, 0, 0, 0.73334], 72: [0, 0.69444, 0, 0, 0.79445], 73: [0, 0.69444, 0, 0, 0.33056], 74: [0, 0.69444, 0, 0, 0.51945], 75: [0, 0.69444, 0, 0, 0.76389], 76: [0, 0.69444, 0, 0, 0.58056], 77: [0, 0.69444, 0, 0, 0.97778], 78: [0, 0.69444, 0, 0, 0.79445], 79: [0, 0.69444, 0, 0, 0.79445], 80: [0, 0.69444, 0, 0, 0.70278], 81: [0.10556, 0.69444, 0, 0, 0.79445], 82: [0, 0.69444, 0, 0, 0.70278], 83: [0, 0.69444, 0, 0, 0.61111], 84: [0, 0.69444, 0, 0, 0.73334], 85: [0, 0.69444, 0, 0, 0.76389], 86: [0, 0.69444, 0.01528, 0, 0.73334], 87: [0, 0.69444, 0.01528, 0, 1.03889], 88: [0, 0.69444, 0, 0, 0.73334], 89: [0, 0.69444, 0.0275, 0, 0.73334], 90: [0, 0.69444, 0, 0, 0.67223], 91: [0.25, 0.75, 0, 0, 0.34306], 93: [0.25, 0.75, 0, 0, 0.34306], 94: [0, 0.69444, 0, 0, 0.55], 95: [0.35, 0.10833, 0.03056, 0, 0.55], 97: [0, 0.45833, 0, 0, 0.525], 98: [0, 0.69444, 0, 0, 0.56111], 99: [0, 0.45833, 0, 0, 0.48889], 100: [0, 0.69444, 0, 0, 0.56111], 101: [0, 0.45833, 0, 0, 0.51111], 102: [0, 0.69444, 0.07639, 0, 0.33611], 103: [0.19444, 0.45833, 0.01528, 0, 0.55], 104: [0, 0.69444, 0, 0, 0.56111], 105: [0, 0.69444, 0, 0, 0.25556], 106: [0.19444, 0.69444, 0, 0, 0.28611], 107: [0, 0.69444, 0, 0, 0.53056], 108: [0, 0.69444, 0, 0, 0.25556], 109: [0, 0.45833, 0, 0, 0.86667], 110: [0, 0.45833, 0, 0, 0.56111], 111: [0, 0.45833, 0, 0, 0.55], 112: [0.19444, 0.45833, 0, 0, 0.56111], 113: [0.19444, 0.45833, 0, 0, 0.56111], 114: [0, 0.45833, 0.01528, 0, 0.37222], 115: [0, 0.45833, 0, 0, 0.42167], 116: [0, 0.58929, 0, 0, 0.40417], 117: [0, 0.45833, 0, 0, 0.56111], 118: [0, 0.45833, 0.01528, 0, 0.5], 119: [0, 0.45833, 0.01528, 0, 0.74445], 120: [0, 0.45833, 0, 0, 0.5], 121: [0.19444, 0.45833, 0.01528, 0, 0.5], 122: [0, 0.45833, 0, 0, 0.47639], 126: [0.35, 0.34444, 0, 0, 0.55], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0, 0, 0.55], 176: [0, 0.69444, 0, 0, 0.73334], 180: [0, 0.69444, 0, 0, 0.55], 184: [0.17014, 0, 0, 0, 0.48889], 305: [0, 0.45833, 0, 0, 0.25556], 567: [0.19444, 0.45833, 0, 0, 0.28611], 710: [0, 0.69444, 0, 0, 0.55], 711: [0, 0.63542, 0, 0, 0.55], 713: [0, 0.63778, 0, 0, 0.55], 728: [0, 0.69444, 0, 0, 0.55], 729: [0, 0.69444, 0, 0, 0.30556], 730: [0, 0.69444, 0, 0, 0.73334], 732: [0, 0.69444, 0, 0, 0.55], 733: [0, 0.69444, 0, 0, 0.55], 915: [0, 0.69444, 0, 0, 0.58056], 916: [0, 0.69444, 0, 0, 0.91667], 920: [0, 0.69444, 0, 0, 0.85556], 923: [0, 0.69444, 0, 0, 0.67223], 926: [0, 0.69444, 0, 0, 0.73334], 928: [0, 0.69444, 0, 0, 0.79445], 931: [0, 0.69444, 0, 0, 0.79445], 933: [0, 0.69444, 0, 0, 0.85556], 934: [0, 0.69444, 0, 0, 0.79445], 936: [0, 0.69444, 0, 0, 0.85556], 937: [0, 0.69444, 0, 0, 0.79445], 8211: [0, 0.45833, 0.03056, 0, 0.55], 8212: [0, 0.45833, 0.03056, 0, 1.10001], 8216: [0, 0.69444, 0, 0, 0.30556], 8217: [0, 0.69444, 0, 0, 0.30556], 8220: [0, 0.69444, 0, 0, 0.55834], 8221: [0, 0.69444, 0, 0, 0.55834] }, "SansSerif-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.05733, 0, 0.31945], 34: [0, 0.69444, 316e-5, 0, 0.5], 35: [0.19444, 0.69444, 0.05087, 0, 0.83334], 36: [0.05556, 0.75, 0.11156, 0, 0.5], 37: [0.05556, 0.75, 0.03126, 0, 0.83334], 38: [0, 0.69444, 0.03058, 0, 0.75834], 39: [0, 0.69444, 0.07816, 0, 0.27778], 40: [0.25, 0.75, 0.13164, 0, 0.38889], 41: [0.25, 0.75, 0.02536, 0, 0.38889], 42: [0, 0.75, 0.11775, 0, 0.5], 43: [0.08333, 0.58333, 0.02536, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0.01946, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0.13164, 0, 0.5], 48: [0, 0.65556, 0.11156, 0, 0.5], 49: [0, 0.65556, 0.11156, 0, 0.5], 50: [0, 0.65556, 0.11156, 0, 0.5], 51: [0, 0.65556, 0.11156, 0, 0.5], 52: [0, 0.65556, 0.11156, 0, 0.5], 53: [0, 0.65556, 0.11156, 0, 0.5], 54: [0, 0.65556, 0.11156, 0, 0.5], 55: [0, 0.65556, 0.11156, 0, 0.5], 56: [0, 0.65556, 0.11156, 0, 0.5], 57: [0, 0.65556, 0.11156, 0, 0.5], 58: [0, 0.44444, 0.02502, 0, 0.27778], 59: [0.125, 0.44444, 0.02502, 0, 0.27778], 61: [-0.13, 0.37, 0.05087, 0, 0.77778], 63: [0, 0.69444, 0.11809, 0, 0.47222], 64: [0, 0.69444, 0.07555, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0.08293, 0, 0.66667], 67: [0, 0.69444, 0.11983, 0, 0.63889], 68: [0, 0.69444, 0.07555, 0, 0.72223], 69: [0, 0.69444, 0.11983, 0, 0.59722], 70: [0, 0.69444, 0.13372, 0, 0.56945], 71: [0, 0.69444, 0.11983, 0, 0.66667], 72: [0, 0.69444, 0.08094, 0, 0.70834], 73: [0, 0.69444, 0.13372, 0, 0.27778], 74: [0, 0.69444, 0.08094, 0, 0.47222], 75: [0, 0.69444, 0.11983, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0.08094, 0, 0.875], 78: [0, 0.69444, 0.08094, 0, 0.70834], 79: [0, 0.69444, 0.07555, 0, 0.73611], 80: [0, 0.69444, 0.08293, 0, 0.63889], 81: [0.125, 0.69444, 0.07555, 0, 0.73611], 82: [0, 0.69444, 0.08293, 0, 0.64584], 83: [0, 0.69444, 0.09205, 0, 0.55556], 84: [0, 0.69444, 0.13372, 0, 0.68056], 85: [0, 0.69444, 0.08094, 0, 0.6875], 86: [0, 0.69444, 0.1615, 0, 0.66667], 87: [0, 0.69444, 0.1615, 0, 0.94445], 88: [0, 0.69444, 0.13372, 0, 0.66667], 89: [0, 0.69444, 0.17261, 0, 0.66667], 90: [0, 0.69444, 0.11983, 0, 0.61111], 91: [0.25, 0.75, 0.15942, 0, 0.28889], 93: [0.25, 0.75, 0.08719, 0, 0.28889], 94: [0, 0.69444, 0.0799, 0, 0.5], 95: [0.35, 0.09444, 0.08616, 0, 0.5], 97: [0, 0.44444, 981e-5, 0, 0.48056], 98: [0, 0.69444, 0.03057, 0, 0.51667], 99: [0, 0.44444, 0.08336, 0, 0.44445], 100: [0, 0.69444, 0.09483, 0, 0.51667], 101: [0, 0.44444, 0.06778, 0, 0.44445], 102: [0, 0.69444, 0.21705, 0, 0.30556], 103: [0.19444, 0.44444, 0.10836, 0, 0.5], 104: [0, 0.69444, 0.01778, 0, 0.51667], 105: [0, 0.67937, 0.09718, 0, 0.23889], 106: [0.19444, 0.67937, 0.09162, 0, 0.26667], 107: [0, 0.69444, 0.08336, 0, 0.48889], 108: [0, 0.69444, 0.09483, 0, 0.23889], 109: [0, 0.44444, 0.01778, 0, 0.79445], 110: [0, 0.44444, 0.01778, 0, 0.51667], 111: [0, 0.44444, 0.06613, 0, 0.5], 112: [0.19444, 0.44444, 0.0389, 0, 0.51667], 113: [0.19444, 0.44444, 0.04169, 0, 0.51667], 114: [0, 0.44444, 0.10836, 0, 0.34167], 115: [0, 0.44444, 0.0778, 0, 0.38333], 116: [0, 0.57143, 0.07225, 0, 0.36111], 117: [0, 0.44444, 0.04169, 0, 0.51667], 118: [0, 0.44444, 0.10836, 0, 0.46111], 119: [0, 0.44444, 0.10836, 0, 0.68334], 120: [0, 0.44444, 0.09169, 0, 0.46111], 121: [0.19444, 0.44444, 0.10836, 0, 0.46111], 122: [0, 0.44444, 0.08752, 0, 0.43472], 126: [0.35, 0.32659, 0.08826, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0.06385, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.73752], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0.04169, 0, 0.23889], 567: [0.19444, 0.44444, 0.04169, 0, 0.26667], 710: [0, 0.69444, 0.0799, 0, 0.5], 711: [0, 0.63194, 0.08432, 0, 0.5], 713: [0, 0.60889, 0.08776, 0, 0.5], 714: [0, 0.69444, 0.09205, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0.09483, 0, 0.5], 729: [0, 0.67937, 0.07774, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.73752], 732: [0, 0.67659, 0.08826, 0, 0.5], 733: [0, 0.69444, 0.09205, 0, 0.5], 915: [0, 0.69444, 0.13372, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0.07555, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0.12816, 0, 0.66667], 928: [0, 0.69444, 0.08094, 0, 0.70834], 931: [0, 0.69444, 0.11983, 0, 0.72222], 933: [0, 0.69444, 0.09031, 0, 0.77778], 934: [0, 0.69444, 0.04603, 0, 0.72222], 936: [0, 0.69444, 0.09031, 0, 0.77778], 937: [0, 0.69444, 0.08293, 0, 0.72222], 8211: [0, 0.44444, 0.08616, 0, 0.5], 8212: [0, 0.44444, 0.08616, 0, 1], 8216: [0, 0.69444, 0.07816, 0, 0.27778], 8217: [0, 0.69444, 0.07816, 0, 0.27778], 8220: [0, 0.69444, 0.14205, 0, 0.5], 8221: [0, 0.69444, 316e-5, 0, 0.5] }, "SansSerif-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.31945], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.75834], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.65556, 0, 0, 0.5], 49: [0, 0.65556, 0, 0, 0.5], 50: [0, 0.65556, 0, 0, 0.5], 51: [0, 0.65556, 0, 0, 0.5], 52: [0, 0.65556, 0, 0, 0.5], 53: [0, 0.65556, 0, 0, 0.5], 54: [0, 0.65556, 0, 0, 0.5], 55: [0, 0.65556, 0, 0, 0.5], 56: [0, 0.65556, 0, 0, 0.5], 57: [0, 0.65556, 0, 0, 0.5], 58: [0, 0.44444, 0, 0, 0.27778], 59: [0.125, 0.44444, 0, 0, 0.27778], 61: [-0.13, 0.37, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0, 0, 0.66667], 67: [0, 0.69444, 0, 0, 0.63889], 68: [0, 0.69444, 0, 0, 0.72223], 69: [0, 0.69444, 0, 0, 0.59722], 70: [0, 0.69444, 0, 0, 0.56945], 71: [0, 0.69444, 0, 0, 0.66667], 72: [0, 0.69444, 0, 0, 0.70834], 73: [0, 0.69444, 0, 0, 0.27778], 74: [0, 0.69444, 0, 0, 0.47222], 75: [0, 0.69444, 0, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0, 0, 0.875], 78: [0, 0.69444, 0, 0, 0.70834], 79: [0, 0.69444, 0, 0, 0.73611], 80: [0, 0.69444, 0, 0, 0.63889], 81: [0.125, 0.69444, 0, 0, 0.73611], 82: [0, 0.69444, 0, 0, 0.64584], 83: [0, 0.69444, 0, 0, 0.55556], 84: [0, 0.69444, 0, 0, 0.68056], 85: [0, 0.69444, 0, 0, 0.6875], 86: [0, 0.69444, 0.01389, 0, 0.66667], 87: [0, 0.69444, 0.01389, 0, 0.94445], 88: [0, 0.69444, 0, 0, 0.66667], 89: [0, 0.69444, 0.025, 0, 0.66667], 90: [0, 0.69444, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.28889], 93: [0.25, 0.75, 0, 0, 0.28889], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.35, 0.09444, 0.02778, 0, 0.5], 97: [0, 0.44444, 0, 0, 0.48056], 98: [0, 0.69444, 0, 0, 0.51667], 99: [0, 0.44444, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.51667], 101: [0, 0.44444, 0, 0, 0.44445], 102: [0, 0.69444, 0.06944, 0, 0.30556], 103: [0.19444, 0.44444, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.51667], 105: [0, 0.67937, 0, 0, 0.23889], 106: [0.19444, 0.67937, 0, 0, 0.26667], 107: [0, 0.69444, 0, 0, 0.48889], 108: [0, 0.69444, 0, 0, 0.23889], 109: [0, 0.44444, 0, 0, 0.79445], 110: [0, 0.44444, 0, 0, 0.51667], 111: [0, 0.44444, 0, 0, 0.5], 112: [0.19444, 0.44444, 0, 0, 0.51667], 113: [0.19444, 0.44444, 0, 0, 0.51667], 114: [0, 0.44444, 0.01389, 0, 0.34167], 115: [0, 0.44444, 0, 0, 0.38333], 116: [0, 0.57143, 0, 0, 0.36111], 117: [0, 0.44444, 0, 0, 0.51667], 118: [0, 0.44444, 0.01389, 0, 0.46111], 119: [0, 0.44444, 0.01389, 0, 0.68334], 120: [0, 0.44444, 0, 0, 0.46111], 121: [0.19444, 0.44444, 0.01389, 0, 0.46111], 122: [0, 0.44444, 0, 0, 0.43472], 126: [0.35, 0.32659, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.66667], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0, 0, 0.23889], 567: [0.19444, 0.44444, 0, 0, 0.26667], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.63194, 0, 0, 0.5], 713: [0, 0.60889, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.67937, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.66667], 732: [0, 0.67659, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.69444, 0, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0, 0, 0.66667], 928: [0, 0.69444, 0, 0, 0.70834], 931: [0, 0.69444, 0, 0, 0.72222], 933: [0, 0.69444, 0, 0, 0.77778], 934: [0, 0.69444, 0, 0, 0.72222], 936: [0, 0.69444, 0, 0, 0.77778], 937: [0, 0.69444, 0, 0, 0.72222], 8211: [0, 0.44444, 0.02778, 0, 0.5], 8212: [0, 0.44444, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5] }, "Script-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.7, 0.22925, 0, 0.80253], 66: [0, 0.7, 0.04087, 0, 0.90757], 67: [0, 0.7, 0.1689, 0, 0.66619], 68: [0, 0.7, 0.09371, 0, 0.77443], 69: [0, 0.7, 0.18583, 0, 0.56162], 70: [0, 0.7, 0.13634, 0, 0.89544], 71: [0, 0.7, 0.17322, 0, 0.60961], 72: [0, 0.7, 0.29694, 0, 0.96919], 73: [0, 0.7, 0.19189, 0, 0.80907], 74: [0.27778, 0.7, 0.19189, 0, 1.05159], 75: [0, 0.7, 0.31259, 0, 0.91364], 76: [0, 0.7, 0.19189, 0, 0.87373], 77: [0, 0.7, 0.15981, 0, 1.08031], 78: [0, 0.7, 0.3525, 0, 0.9015], 79: [0, 0.7, 0.08078, 0, 0.73787], 80: [0, 0.7, 0.08078, 0, 1.01262], 81: [0, 0.7, 0.03305, 0, 0.88282], 82: [0, 0.7, 0.06259, 0, 0.85], 83: [0, 0.7, 0.19189, 0, 0.86767], 84: [0, 0.7, 0.29087, 0, 0.74697], 85: [0, 0.7, 0.25815, 0, 0.79996], 86: [0, 0.7, 0.27523, 0, 0.62204], 87: [0, 0.7, 0.27523, 0, 0.80532], 88: [0, 0.7, 0.26006, 0, 0.94445], 89: [0, 0.7, 0.2939, 0, 0.70961], 90: [0, 0.7, 0.24037, 0, 0.8212], 160: [0, 0, 0, 0, 0.25] }, "Size1-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.35001, 0.85, 0, 0, 0.45834], 41: [0.35001, 0.85, 0, 0, 0.45834], 47: [0.35001, 0.85, 0, 0, 0.57778], 91: [0.35001, 0.85, 0, 0, 0.41667], 92: [0.35001, 0.85, 0, 0, 0.57778], 93: [0.35001, 0.85, 0, 0, 0.41667], 123: [0.35001, 0.85, 0, 0, 0.58334], 125: [0.35001, 0.85, 0, 0, 0.58334], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.72222, 0, 0, 0.55556], 732: [0, 0.72222, 0, 0, 0.55556], 770: [0, 0.72222, 0, 0, 0.55556], 771: [0, 0.72222, 0, 0, 0.55556], 8214: [-99e-5, 0.601, 0, 0, 0.77778], 8593: [1e-5, 0.6, 0, 0, 0.66667], 8595: [1e-5, 0.6, 0, 0, 0.66667], 8657: [1e-5, 0.6, 0, 0, 0.77778], 8659: [1e-5, 0.6, 0, 0, 0.77778], 8719: [0.25001, 0.75, 0, 0, 0.94445], 8720: [0.25001, 0.75, 0, 0, 0.94445], 8721: [0.25001, 0.75, 0, 0, 1.05556], 8730: [0.35001, 0.85, 0, 0, 1], 8739: [-599e-5, 0.606, 0, 0, 0.33333], 8741: [-599e-5, 0.606, 0, 0, 0.55556], 8747: [0.30612, 0.805, 0.19445, 0, 0.47222], 8748: [0.306, 0.805, 0.19445, 0, 0.47222], 8749: [0.306, 0.805, 0.19445, 0, 0.47222], 8750: [0.30612, 0.805, 0.19445, 0, 0.47222], 8896: [0.25001, 0.75, 0, 0, 0.83334], 8897: [0.25001, 0.75, 0, 0, 0.83334], 8898: [0.25001, 0.75, 0, 0, 0.83334], 8899: [0.25001, 0.75, 0, 0, 0.83334], 8968: [0.35001, 0.85, 0, 0, 0.47222], 8969: [0.35001, 0.85, 0, 0, 0.47222], 8970: [0.35001, 0.85, 0, 0, 0.47222], 8971: [0.35001, 0.85, 0, 0, 0.47222], 9168: [-99e-5, 0.601, 0, 0, 0.66667], 10216: [0.35001, 0.85, 0, 0, 0.47222], 10217: [0.35001, 0.85, 0, 0, 0.47222], 10752: [0.25001, 0.75, 0, 0, 1.11111], 10753: [0.25001, 0.75, 0, 0, 1.11111], 10754: [0.25001, 0.75, 0, 0, 1.11111], 10756: [0.25001, 0.75, 0, 0, 0.83334], 10758: [0.25001, 0.75, 0, 0, 0.83334] }, "Size2-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.65002, 1.15, 0, 0, 0.59722], 41: [0.65002, 1.15, 0, 0, 0.59722], 47: [0.65002, 1.15, 0, 0, 0.81111], 91: [0.65002, 1.15, 0, 0, 0.47222], 92: [0.65002, 1.15, 0, 0, 0.81111], 93: [0.65002, 1.15, 0, 0, 0.47222], 123: [0.65002, 1.15, 0, 0, 0.66667], 125: [0.65002, 1.15, 0, 0, 0.66667], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1], 732: [0, 0.75, 0, 0, 1], 770: [0, 0.75, 0, 0, 1], 771: [0, 0.75, 0, 0, 1], 8719: [0.55001, 1.05, 0, 0, 1.27778], 8720: [0.55001, 1.05, 0, 0, 1.27778], 8721: [0.55001, 1.05, 0, 0, 1.44445], 8730: [0.65002, 1.15, 0, 0, 1], 8747: [0.86225, 1.36, 0.44445, 0, 0.55556], 8748: [0.862, 1.36, 0.44445, 0, 0.55556], 8749: [0.862, 1.36, 0.44445, 0, 0.55556], 8750: [0.86225, 1.36, 0.44445, 0, 0.55556], 8896: [0.55001, 1.05, 0, 0, 1.11111], 8897: [0.55001, 1.05, 0, 0, 1.11111], 8898: [0.55001, 1.05, 0, 0, 1.11111], 8899: [0.55001, 1.05, 0, 0, 1.11111], 8968: [0.65002, 1.15, 0, 0, 0.52778], 8969: [0.65002, 1.15, 0, 0, 0.52778], 8970: [0.65002, 1.15, 0, 0, 0.52778], 8971: [0.65002, 1.15, 0, 0, 0.52778], 10216: [0.65002, 1.15, 0, 0, 0.61111], 10217: [0.65002, 1.15, 0, 0, 0.61111], 10752: [0.55001, 1.05, 0, 0, 1.51112], 10753: [0.55001, 1.05, 0, 0, 1.51112], 10754: [0.55001, 1.05, 0, 0, 1.51112], 10756: [0.55001, 1.05, 0, 0, 1.11111], 10758: [0.55001, 1.05, 0, 0, 1.11111] }, "Size3-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.95003, 1.45, 0, 0, 0.73611], 41: [0.95003, 1.45, 0, 0, 0.73611], 47: [0.95003, 1.45, 0, 0, 1.04445], 91: [0.95003, 1.45, 0, 0, 0.52778], 92: [0.95003, 1.45, 0, 0, 1.04445], 93: [0.95003, 1.45, 0, 0, 0.52778], 123: [0.95003, 1.45, 0, 0, 0.75], 125: [0.95003, 1.45, 0, 0, 0.75], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1.44445], 732: [0, 0.75, 0, 0, 1.44445], 770: [0, 0.75, 0, 0, 1.44445], 771: [0, 0.75, 0, 0, 1.44445], 8730: [0.95003, 1.45, 0, 0, 1], 8968: [0.95003, 1.45, 0, 0, 0.58334], 8969: [0.95003, 1.45, 0, 0, 0.58334], 8970: [0.95003, 1.45, 0, 0, 0.58334], 8971: [0.95003, 1.45, 0, 0, 0.58334], 10216: [0.95003, 1.45, 0, 0, 0.75], 10217: [0.95003, 1.45, 0, 0, 0.75] }, "Size4-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [1.25003, 1.75, 0, 0, 0.79167], 41: [1.25003, 1.75, 0, 0, 0.79167], 47: [1.25003, 1.75, 0, 0, 1.27778], 91: [1.25003, 1.75, 0, 0, 0.58334], 92: [1.25003, 1.75, 0, 0, 1.27778], 93: [1.25003, 1.75, 0, 0, 0.58334], 123: [1.25003, 1.75, 0, 0, 0.80556], 125: [1.25003, 1.75, 0, 0, 0.80556], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.825, 0, 0, 1.8889], 732: [0, 0.825, 0, 0, 1.8889], 770: [0, 0.825, 0, 0, 1.8889], 771: [0, 0.825, 0, 0, 1.8889], 8730: [1.25003, 1.75, 0, 0, 1], 8968: [1.25003, 1.75, 0, 0, 0.63889], 8969: [1.25003, 1.75, 0, 0, 0.63889], 8970: [1.25003, 1.75, 0, 0, 0.63889], 8971: [1.25003, 1.75, 0, 0, 0.63889], 9115: [0.64502, 1.155, 0, 0, 0.875], 9116: [1e-5, 0.6, 0, 0, 0.875], 9117: [0.64502, 1.155, 0, 0, 0.875], 9118: [0.64502, 1.155, 0, 0, 0.875], 9119: [1e-5, 0.6, 0, 0, 0.875], 9120: [0.64502, 1.155, 0, 0, 0.875], 9121: [0.64502, 1.155, 0, 0, 0.66667], 9122: [-99e-5, 0.601, 0, 0, 0.66667], 9123: [0.64502, 1.155, 0, 0, 0.66667], 9124: [0.64502, 1.155, 0, 0, 0.66667], 9125: [-99e-5, 0.601, 0, 0, 0.66667], 9126: [0.64502, 1.155, 0, 0, 0.66667], 9127: [1e-5, 0.9, 0, 0, 0.88889], 9128: [0.65002, 1.15, 0, 0, 0.88889], 9129: [0.90001, 0, 0, 0, 0.88889], 9130: [0, 0.3, 0, 0, 0.88889], 9131: [1e-5, 0.9, 0, 0, 0.88889], 9132: [0.65002, 1.15, 0, 0, 0.88889], 9133: [0.90001, 0, 0, 0, 0.88889], 9143: [0.88502, 0.915, 0, 0, 1.05556], 10216: [1.25003, 1.75, 0, 0, 0.80556], 10217: [1.25003, 1.75, 0, 0, 0.80556], 57344: [-499e-5, 0.605, 0, 0, 1.05556], 57345: [-499e-5, 0.605, 0, 0, 1.05556], 57680: [0, 0.12, 0, 0, 0.45], 57681: [0, 0.12, 0, 0, 0.45], 57682: [0, 0.12, 0, 0, 0.45], 57683: [0, 0.12, 0, 0, 0.45] }, "Typewriter-Regular": { 32: [0, 0, 0, 0, 0.525], 33: [0, 0.61111, 0, 0, 0.525], 34: [0, 0.61111, 0, 0, 0.525], 35: [0, 0.61111, 0, 0, 0.525], 36: [0.08333, 0.69444, 0, 0, 0.525], 37: [0.08333, 0.69444, 0, 0, 0.525], 38: [0, 0.61111, 0, 0, 0.525], 39: [0, 0.61111, 0, 0, 0.525], 40: [0.08333, 0.69444, 0, 0, 0.525], 41: [0.08333, 0.69444, 0, 0, 0.525], 42: [0, 0.52083, 0, 0, 0.525], 43: [-0.08056, 0.53055, 0, 0, 0.525], 44: [0.13889, 0.125, 0, 0, 0.525], 45: [-0.08056, 0.53055, 0, 0, 0.525], 46: [0, 0.125, 0, 0, 0.525], 47: [0.08333, 0.69444, 0, 0, 0.525], 48: [0, 0.61111, 0, 0, 0.525], 49: [0, 0.61111, 0, 0, 0.525], 50: [0, 0.61111, 0, 0, 0.525], 51: [0, 0.61111, 0, 0, 0.525], 52: [0, 0.61111, 0, 0, 0.525], 53: [0, 0.61111, 0, 0, 0.525], 54: [0, 0.61111, 0, 0, 0.525], 55: [0, 0.61111, 0, 0, 0.525], 56: [0, 0.61111, 0, 0, 0.525], 57: [0, 0.61111, 0, 0, 0.525], 58: [0, 0.43056, 0, 0, 0.525], 59: [0.13889, 0.43056, 0, 0, 0.525], 60: [-0.05556, 0.55556, 0, 0, 0.525], 61: [-0.19549, 0.41562, 0, 0, 0.525], 62: [-0.05556, 0.55556, 0, 0, 0.525], 63: [0, 0.61111, 0, 0, 0.525], 64: [0, 0.61111, 0, 0, 0.525], 65: [0, 0.61111, 0, 0, 0.525], 66: [0, 0.61111, 0, 0, 0.525], 67: [0, 0.61111, 0, 0, 0.525], 68: [0, 0.61111, 0, 0, 0.525], 69: [0, 0.61111, 0, 0, 0.525], 70: [0, 0.61111, 0, 0, 0.525], 71: [0, 0.61111, 0, 0, 0.525], 72: [0, 0.61111, 0, 0, 0.525], 73: [0, 0.61111, 0, 0, 0.525], 74: [0, 0.61111, 0, 0, 0.525], 75: [0, 0.61111, 0, 0, 0.525], 76: [0, 0.61111, 0, 0, 0.525], 77: [0, 0.61111, 0, 0, 0.525], 78: [0, 0.61111, 0, 0, 0.525], 79: [0, 0.61111, 0, 0, 0.525], 80: [0, 0.61111, 0, 0, 0.525], 81: [0.13889, 0.61111, 0, 0, 0.525], 82: [0, 0.61111, 0, 0, 0.525], 83: [0, 0.61111, 0, 0, 0.525], 84: [0, 0.61111, 0, 0, 0.525], 85: [0, 0.61111, 0, 0, 0.525], 86: [0, 0.61111, 0, 0, 0.525], 87: [0, 0.61111, 0, 0, 0.525], 88: [0, 0.61111, 0, 0, 0.525], 89: [0, 0.61111, 0, 0, 0.525], 90: [0, 0.61111, 0, 0, 0.525], 91: [0.08333, 0.69444, 0, 0, 0.525], 92: [0.08333, 0.69444, 0, 0, 0.525], 93: [0.08333, 0.69444, 0, 0, 0.525], 94: [0, 0.61111, 0, 0, 0.525], 95: [0.09514, 0, 0, 0, 0.525], 96: [0, 0.61111, 0, 0, 0.525], 97: [0, 0.43056, 0, 0, 0.525], 98: [0, 0.61111, 0, 0, 0.525], 99: [0, 0.43056, 0, 0, 0.525], 100: [0, 0.61111, 0, 0, 0.525], 101: [0, 0.43056, 0, 0, 0.525], 102: [0, 0.61111, 0, 0, 0.525], 103: [0.22222, 0.43056, 0, 0, 0.525], 104: [0, 0.61111, 0, 0, 0.525], 105: [0, 0.61111, 0, 0, 0.525], 106: [0.22222, 0.61111, 0, 0, 0.525], 107: [0, 0.61111, 0, 0, 0.525], 108: [0, 0.61111, 0, 0, 0.525], 109: [0, 0.43056, 0, 0, 0.525], 110: [0, 0.43056, 0, 0, 0.525], 111: [0, 0.43056, 0, 0, 0.525], 112: [0.22222, 0.43056, 0, 0, 0.525], 113: [0.22222, 0.43056, 0, 0, 0.525], 114: [0, 0.43056, 0, 0, 0.525], 115: [0, 0.43056, 0, 0, 0.525], 116: [0, 0.55358, 0, 0, 0.525], 117: [0, 0.43056, 0, 0, 0.525], 118: [0, 0.43056, 0, 0, 0.525], 119: [0, 0.43056, 0, 0, 0.525], 120: [0, 0.43056, 0, 0, 0.525], 121: [0.22222, 0.43056, 0, 0, 0.525], 122: [0, 0.43056, 0, 0, 0.525], 123: [0.08333, 0.69444, 0, 0, 0.525], 124: [0.08333, 0.69444, 0, 0, 0.525], 125: [0.08333, 0.69444, 0, 0, 0.525], 126: [0, 0.61111, 0, 0, 0.525], 127: [0, 0.61111, 0, 0, 0.525], 160: [0, 0, 0, 0, 0.525], 176: [0, 0.61111, 0, 0, 0.525], 184: [0.19445, 0, 0, 0, 0.525], 305: [0, 0.43056, 0, 0, 0.525], 567: [0.22222, 0.43056, 0, 0, 0.525], 711: [0, 0.56597, 0, 0, 0.525], 713: [0, 0.56555, 0, 0, 0.525], 714: [0, 0.61111, 0, 0, 0.525], 715: [0, 0.61111, 0, 0, 0.525], 728: [0, 0.61111, 0, 0, 0.525], 730: [0, 0.61111, 0, 0, 0.525], 770: [0, 0.61111, 0, 0, 0.525], 771: [0, 0.61111, 0, 0, 0.525], 776: [0, 0.61111, 0, 0, 0.525], 915: [0, 0.61111, 0, 0, 0.525], 916: [0, 0.61111, 0, 0, 0.525], 920: [0, 0.61111, 0, 0, 0.525], 923: [0, 0.61111, 0, 0, 0.525], 926: [0, 0.61111, 0, 0, 0.525], 928: [0, 0.61111, 0, 0, 0.525], 931: [0, 0.61111, 0, 0, 0.525], 933: [0, 0.61111, 0, 0, 0.525], 934: [0, 0.61111, 0, 0, 0.525], 936: [0, 0.61111, 0, 0, 0.525], 937: [0, 0.61111, 0, 0, 0.525], 8216: [0, 0.61111, 0, 0, 0.525], 8217: [0, 0.61111, 0, 0, 0.525], 8242: [0, 0.61111, 0, 0, 0.525], 9251: [0.11111, 0.21944, 0, 0, 0.525] } }, Z = { slant: [0.25, 0.25, 0.25], space: [0, 0, 0], stretch: [0, 0, 0], shrink: [0, 0, 0], xHeight: [0.431, 0.431, 0.431], quad: [1, 1.171, 1.472], extraSpace: [0, 0, 0], num1: [0.677, 0.732, 0.925], num2: [0.394, 0.384, 0.387], num3: [0.444, 0.471, 0.504], denom1: [0.686, 0.752, 1.025], denom2: [0.345, 0.344, 0.532], sup1: [0.413, 0.503, 0.504], sup2: [0.363, 0.431, 0.404], sup3: [0.289, 0.286, 0.294], sub1: [0.15, 0.143, 0.2], sub2: [0.247, 0.286, 0.4], supDrop: [0.386, 0.353, 0.494], subDrop: [0.05, 0.071, 0.1], delim1: [2.39, 1.7, 1.98], delim2: [1.01, 1.157, 1.42], axisHeight: [0.25, 0.25, 0.25], defaultRuleThickness: [0.04, 0.049, 0.049], bigOpSpacing1: [0.111, 0.111, 0.111], bigOpSpacing2: [0.166, 0.166, 0.166], bigOpSpacing3: [0.2, 0.2, 0.2], bigOpSpacing4: [0.6, 0.611, 0.611], bigOpSpacing5: [0.1, 0.143, 0.143], sqrtRuleThickness: [0.04, 0.04, 0.04], ptPerEm: [10, 10, 10], doubleRuleSep: [0.2, 0.2, 0.2], arrayRuleWidth: [0.04, 0.04, 0.04], fboxsep: [0.3, 0.3, 0.3], fboxrule: [0.04, 0.04, 0.04] }, K = { \u00C5: "A", \u00D0: "D", \u00DE: "o", \u00E5: "a", \u00F0: "d", \u00FE: "o", \u0410: "A", \u0411: "B", \u0412: "B", \u0413: "F", \u0414: "A", \u0415: "E", \u0416: "K", \u0417: "3", \u0418: "N", \u0419: "N", \u041A: "K", \u041B: "N", \u041C: "M", \u041D: "H", \u041E: "O", \u041F: "N", \u0420: "P", \u0421: "C", \u0422: "T", \u0423: "y", \u0424: "O", \u0425: "X", \u0426: "U", \u0427: "h", \u0428: "W", \u0429: "W", \u042A: "B", \u042B: "X", \u042C: "B", \u042D: "3", \u042E: "X", \u042F: "R", \u0430: "a", \u0431: "b", \u0432: "a", \u0433: "r", \u0434: "y", \u0435: "e", \u0436: "m", \u0437: "e", \u0438: "n", \u0439: "n", \u043A: "n", \u043B: "n", \u043C: "m", \u043D: "n", \u043E: "o", \u043F: "n", \u0440: "p", \u0441: "c", \u0442: "o", \u0443: "y", \u0444: "b", \u0445: "x", \u0446: "n", \u0447: "n", \u0448: "w", \u0449: "w", \u044A: "a", \u044B: "m", \u044C: "a", \u044D: "e", \u044E: "m", \u044F: "r" };
  function J(e10, t10) {
    $[e10] = t10;
  }
  function Q(e10, t10, r10) {
    if (!$[t10]) throw Error("Font metrics not found for font: " + t10 + ".");
    var a2 = e10.charCodeAt(0), n2 = $[t10][a2];
    if (!n2 && e10[0] in K && (a2 = K[e10[0]].charCodeAt(0), n2 = $[t10][a2]), !n2 && "text" === r10 && S(a2) && (n2 = $[t10][77]), n2) return { depth: n2[0], height: n2[1], italic: n2[2], skew: n2[3], width: n2[4] };
  }
  var ee = {}, et = { math: {}, text: {} };
  function er(e10, t10, r10, a2, n2, i2) {
    et[e10][n2] = { font: t10, group: r10, replace: a2 }, i2 && a2 && (et[e10][a2] = et[e10][n2]);
  }
  var ea = "math", en = "text", ei = "main", es = "accent-token", eo = "close", el = "inner", eh = "mathord", em = "op-token", ec = "open", eu = "punct", ep = "spacing", ed = "textord";
  er(ea, ei, "rel", "\u2261", "\\equiv", true), er(ea, ei, "rel", "\u227A", "\\prec", true), er(ea, ei, "rel", "\u227B", "\\succ", true), er(ea, ei, "rel", "\u223C", "\\sim", true), er(ea, ei, "rel", "\u22A5", "\\perp"), er(ea, ei, "rel", "\u2AAF", "\\preceq", true), er(ea, ei, "rel", "\u2AB0", "\\succeq", true), er(ea, ei, "rel", "\u2243", "\\simeq", true), er(ea, ei, "rel", "\u2223", "\\mid", true), er(ea, ei, "rel", "\u226A", "\\ll", true), er(ea, ei, "rel", "\u226B", "\\gg", true), er(ea, ei, "rel", "\u224D", "\\asymp", true), er(ea, ei, "rel", "\u2225", "\\parallel"), er(ea, ei, "rel", "\u22C8", "\\bowtie", true), er(ea, ei, "rel", "\u2323", "\\smile", true), er(ea, ei, "rel", "\u2291", "\\sqsubseteq", true), er(ea, ei, "rel", "\u2292", "\\sqsupseteq", true), er(ea, ei, "rel", "\u2250", "\\doteq", true), er(ea, ei, "rel", "\u2322", "\\frown", true), er(ea, ei, "rel", "\u220B", "\\ni", true), er(ea, ei, "rel", "\u221D", "\\propto", true), er(ea, ei, "rel", "\u22A2", "\\vdash", true), er(ea, ei, "rel", "\u22A3", "\\dashv", true), er(ea, ei, "rel", "\u220B", "\\owns"), er(ea, ei, eu, ".", "\\ldotp"), er(ea, ei, eu, "\u22C5", "\\cdotp"), er(ea, ei, eu, "\u22C5", "\xB7"), er(en, ei, ed, "\u22C5", "\xB7"), er(ea, ei, ed, "#", "\\#"), er(en, ei, ed, "#", "\\#"), er(ea, ei, ed, "&", "\\&"), er(en, ei, ed, "&", "\\&"), er(ea, ei, ed, "\u2135", "\\aleph", true), er(ea, ei, ed, "\u2200", "\\forall", true), er(ea, ei, ed, "\u210F", "\\hbar", true), er(ea, ei, ed, "\u2203", "\\exists", true), er(ea, ei, ed, "\u2207", "\\nabla", true), er(ea, ei, ed, "\u266D", "\\flat", true), er(ea, ei, ed, "\u2113", "\\ell", true), er(ea, ei, ed, "\u266E", "\\natural", true), er(ea, ei, ed, "\u2663", "\\clubsuit", true), er(ea, ei, ed, "\u2118", "\\wp", true), er(ea, ei, ed, "\u266F", "\\sharp", true), er(ea, ei, ed, "\u2662", "\\diamondsuit", true), er(ea, ei, ed, "\u211C", "\\Re", true), er(ea, ei, ed, "\u2661", "\\heartsuit", true), er(ea, ei, ed, "\u2111", "\\Im", true), er(ea, ei, ed, "\u2660", "\\spadesuit", true), er(ea, ei, ed, "\xA7", "\\S", true), er(en, ei, ed, "\xA7", "\\S"), er(ea, ei, ed, "\xB6", "\\P", true), er(en, ei, ed, "\xB6", "\\P"), er(ea, ei, ed, "\u2020", "\\dag"), er(en, ei, ed, "\u2020", "\\dag"), er(en, ei, ed, "\u2020", "\\textdagger"), er(ea, ei, ed, "\u2021", "\\ddag"), er(en, ei, ed, "\u2021", "\\ddag"), er(en, ei, ed, "\u2021", "\\textdaggerdbl"), er(ea, ei, eo, "\u23B1", "\\rmoustache", true), er(ea, ei, ec, "\u23B0", "\\lmoustache", true), er(ea, ei, eo, "\u27EF", "\\rgroup", true), er(ea, ei, ec, "\u27EE", "\\lgroup", true), er(ea, ei, "bin", "\u2213", "\\mp", true), er(ea, ei, "bin", "\u2296", "\\ominus", true), er(ea, ei, "bin", "\u228E", "\\uplus", true), er(ea, ei, "bin", "\u2293", "\\sqcap", true), er(ea, ei, "bin", "\u2217", "\\ast"), er(ea, ei, "bin", "\u2294", "\\sqcup", true), er(ea, ei, "bin", "\u25EF", "\\bigcirc", true), er(ea, ei, "bin", "\u2219", "\\bullet", true), er(ea, ei, "bin", "\u2021", "\\ddagger"), er(ea, ei, "bin", "\u2240", "\\wr", true), er(ea, ei, "bin", "\u2A3F", "\\amalg"), er(ea, ei, "bin", "&", "\\And"), er(ea, ei, "rel", "\u27F5", "\\longleftarrow", true), er(ea, ei, "rel", "\u21D0", "\\Leftarrow", true), er(ea, ei, "rel", "\u27F8", "\\Longleftarrow", true), er(ea, ei, "rel", "\u27F6", "\\longrightarrow", true), er(ea, ei, "rel", "\u21D2", "\\Rightarrow", true), er(ea, ei, "rel", "\u27F9", "\\Longrightarrow", true), er(ea, ei, "rel", "\u2194", "\\leftrightarrow", true), er(ea, ei, "rel", "\u27F7", "\\longleftrightarrow", true), er(ea, ei, "rel", "\u21D4", "\\Leftrightarrow", true), er(ea, ei, "rel", "\u27FA", "\\Longleftrightarrow", true), er(ea, ei, "rel", "\u21A6", "\\mapsto", true), er(ea, ei, "rel", "\u27FC", "\\longmapsto", true), er(ea, ei, "rel", "\u2197", "\\nearrow", true), er(ea, ei, "rel", "\u21A9", "\\hookleftarrow", true), er(ea, ei, "rel", "\u21AA", "\\hookrightarrow", true), er(ea, ei, "rel", "\u2198", "\\searrow", true), er(ea, ei, "rel", "\u21BC", "\\leftharpoonup", true), er(ea, ei, "rel", "\u21C0", "\\rightharpoonup", true), er(ea, ei, "rel", "\u2199", "\\swarrow", true), er(ea, ei, "rel", "\u21BD", "\\leftharpoondown", true), er(ea, ei, "rel", "\u21C1", "\\rightharpoondown", true), er(ea, ei, "rel", "\u2196", "\\nwarrow", true), er(ea, ei, "rel", "\u21CC", "\\rightleftharpoons", true), er(ea, "ams", "rel", "\u226E", "\\nless", true), er(ea, "ams", "rel", "\uE010", "\\@nleqslant"), er(ea, "ams", "rel", "\uE011", "\\@nleqq"), er(ea, "ams", "rel", "\u2A87", "\\lneq", true), er(ea, "ams", "rel", "\u2268", "\\lneqq", true), er(ea, "ams", "rel", "\uE00C", "\\@lvertneqq"), er(ea, "ams", "rel", "\u22E6", "\\lnsim", true), er(ea, "ams", "rel", "\u2A89", "\\lnapprox", true), er(ea, "ams", "rel", "\u2280", "\\nprec", true), er(ea, "ams", "rel", "\u22E0", "\\npreceq", true), er(ea, "ams", "rel", "\u22E8", "\\precnsim", true), er(ea, "ams", "rel", "\u2AB9", "\\precnapprox", true), er(ea, "ams", "rel", "\u2241", "\\nsim", true), er(ea, "ams", "rel", "\uE006", "\\@nshortmid"), er(ea, "ams", "rel", "\u2224", "\\nmid", true), er(ea, "ams", "rel", "\u22AC", "\\nvdash", true), er(ea, "ams", "rel", "\u22AD", "\\nvDash", true), er(ea, "ams", "rel", "\u22EA", "\\ntriangleleft"), er(ea, "ams", "rel", "\u22EC", "\\ntrianglelefteq", true), er(ea, "ams", "rel", "\u228A", "\\subsetneq", true), er(ea, "ams", "rel", "\uE01A", "\\@varsubsetneq"), er(ea, "ams", "rel", "\u2ACB", "\\subsetneqq", true), er(ea, "ams", "rel", "\uE017", "\\@varsubsetneqq"), er(ea, "ams", "rel", "\u226F", "\\ngtr", true), er(ea, "ams", "rel", "\uE00F", "\\@ngeqslant"), er(ea, "ams", "rel", "\uE00E", "\\@ngeqq"), er(ea, "ams", "rel", "\u2A88", "\\gneq", true), er(ea, "ams", "rel", "\u2269", "\\gneqq", true), er(ea, "ams", "rel", "\uE00D", "\\@gvertneqq"), er(ea, "ams", "rel", "\u22E7", "\\gnsim", true), er(ea, "ams", "rel", "\u2A8A", "\\gnapprox", true), er(ea, "ams", "rel", "\u2281", "\\nsucc", true), er(ea, "ams", "rel", "\u22E1", "\\nsucceq", true), er(ea, "ams", "rel", "\u22E9", "\\succnsim", true), er(ea, "ams", "rel", "\u2ABA", "\\succnapprox", true), er(ea, "ams", "rel", "\u2246", "\\ncong", true), er(ea, "ams", "rel", "\uE007", "\\@nshortparallel"), er(ea, "ams", "rel", "\u2226", "\\nparallel", true), er(ea, "ams", "rel", "\u22AF", "\\nVDash", true), er(ea, "ams", "rel", "\u22EB", "\\ntriangleright"), er(ea, "ams", "rel", "\u22ED", "\\ntrianglerighteq", true), er(ea, "ams", "rel", "\uE018", "\\@nsupseteqq"), er(ea, "ams", "rel", "\u228B", "\\supsetneq", true), er(ea, "ams", "rel", "\uE01B", "\\@varsupsetneq"), er(ea, "ams", "rel", "\u2ACC", "\\supsetneqq", true), er(ea, "ams", "rel", "\uE019", "\\@varsupsetneqq"), er(ea, "ams", "rel", "\u22AE", "\\nVdash", true), er(ea, "ams", "rel", "\u2AB5", "\\precneqq", true), er(ea, "ams", "rel", "\u2AB6", "\\succneqq", true), er(ea, "ams", "rel", "\uE016", "\\@nsubseteqq"), er(ea, "ams", "bin", "\u22B4", "\\unlhd"), er(ea, "ams", "bin", "\u22B5", "\\unrhd"), er(ea, "ams", "rel", "\u219A", "\\nleftarrow", true), er(ea, "ams", "rel", "\u219B", "\\nrightarrow", true), er(ea, "ams", "rel", "\u21CD", "\\nLeftarrow", true), er(ea, "ams", "rel", "\u21CF", "\\nRightarrow", true), er(ea, "ams", "rel", "\u21AE", "\\nleftrightarrow", true), er(ea, "ams", "rel", "\u21CE", "\\nLeftrightarrow", true), er(ea, "ams", "rel", "\u25B3", "\\vartriangle"), er(ea, "ams", ed, "\u210F", "\\hslash"), er(ea, "ams", ed, "\u25BD", "\\triangledown"), er(ea, "ams", ed, "\u25CA", "\\lozenge"), er(ea, "ams", ed, "\u24C8", "\\circledS"), er(ea, "ams", ed, "\xAE", "\\circledR"), er(en, "ams", ed, "\xAE", "\\circledR"), er(ea, "ams", ed, "\u2221", "\\measuredangle", true), er(ea, "ams", ed, "\u2204", "\\nexists"), er(ea, "ams", ed, "\u2127", "\\mho"), er(ea, "ams", ed, "\u2132", "\\Finv", true), er(ea, "ams", ed, "\u2141", "\\Game", true), er(ea, "ams", ed, "\u2035", "\\backprime"), er(ea, "ams", ed, "\u25B2", "\\blacktriangle"), er(ea, "ams", ed, "\u25BC", "\\blacktriangledown"), er(ea, "ams", ed, "\u25A0", "\\blacksquare"), er(ea, "ams", ed, "\u29EB", "\\blacklozenge"), er(ea, "ams", ed, "\u2605", "\\bigstar"), er(ea, "ams", ed, "\u2222", "\\sphericalangle", true), er(ea, "ams", ed, "\u2201", "\\complement", true), er(ea, "ams", ed, "\xF0", "\\eth", true), er(en, ei, ed, "\xF0", "\xF0"), er(ea, "ams", ed, "\u2571", "\\diagup"), er(ea, "ams", ed, "\u2572", "\\diagdown"), er(ea, "ams", ed, "\u25A1", "\\square"), er(ea, "ams", ed, "\u25A1", "\\Box"), er(ea, "ams", ed, "\u25CA", "\\Diamond"), er(ea, "ams", ed, "\xA5", "\\yen", true), er(en, "ams", ed, "\xA5", "\\yen", true), er(ea, "ams", ed, "\u2713", "\\checkmark", true), er(en, "ams", ed, "\u2713", "\\checkmark"), er(ea, "ams", ed, "\u2136", "\\beth", true), er(ea, "ams", ed, "\u2138", "\\daleth", true), er(ea, "ams", ed, "\u2137", "\\gimel", true), er(ea, "ams", ed, "\u03DD", "\\digamma", true), er(ea, "ams", ed, "\u03F0", "\\varkappa"), er(ea, "ams", ec, "\u250C", "\\@ulcorner", true), er(ea, "ams", eo, "\u2510", "\\@urcorner", true), er(ea, "ams", ec, "\u2514", "\\@llcorner", true), er(ea, "ams", eo, "\u2518", "\\@lrcorner", true), er(ea, "ams", "rel", "\u2266", "\\leqq", true), er(ea, "ams", "rel", "\u2A7D", "\\leqslant", true), er(ea, "ams", "rel", "\u2A95", "\\eqslantless", true), er(ea, "ams", "rel", "\u2272", "\\lesssim", true), er(ea, "ams", "rel", "\u2A85", "\\lessapprox", true), er(ea, "ams", "rel", "\u224A", "\\approxeq", true), er(ea, "ams", "bin", "\u22D6", "\\lessdot"), er(ea, "ams", "rel", "\u22D8", "\\lll", true), er(ea, "ams", "rel", "\u2276", "\\lessgtr", true), er(ea, "ams", "rel", "\u22DA", "\\lesseqgtr", true), er(ea, "ams", "rel", "\u2A8B", "\\lesseqqgtr", true), er(ea, "ams", "rel", "\u2251", "\\doteqdot"), er(ea, "ams", "rel", "\u2253", "\\risingdotseq", true), er(ea, "ams", "rel", "\u2252", "\\fallingdotseq", true), er(ea, "ams", "rel", "\u223D", "\\backsim", true), er(ea, "ams", "rel", "\u22CD", "\\backsimeq", true), er(ea, "ams", "rel", "\u2AC5", "\\subseteqq", true), er(ea, "ams", "rel", "\u22D0", "\\Subset", true), er(ea, "ams", "rel", "\u228F", "\\sqsubset", true), er(ea, "ams", "rel", "\u227C", "\\preccurlyeq", true), er(ea, "ams", "rel", "\u22DE", "\\curlyeqprec", true), er(ea, "ams", "rel", "\u227E", "\\precsim", true), er(ea, "ams", "rel", "\u2AB7", "\\precapprox", true), er(ea, "ams", "rel", "\u22B2", "\\vartriangleleft"), er(ea, "ams", "rel", "\u22B4", "\\trianglelefteq"), er(ea, "ams", "rel", "\u22A8", "\\vDash", true), er(ea, "ams", "rel", "\u22AA", "\\Vvdash", true), er(ea, "ams", "rel", "\u2323", "\\smallsmile"), er(ea, "ams", "rel", "\u2322", "\\smallfrown"), er(ea, "ams", "rel", "\u224F", "\\bumpeq", true), er(ea, "ams", "rel", "\u224E", "\\Bumpeq", true), er(ea, "ams", "rel", "\u2267", "\\geqq", true), er(ea, "ams", "rel", "\u2A7E", "\\geqslant", true), er(ea, "ams", "rel", "\u2A96", "\\eqslantgtr", true), er(ea, "ams", "rel", "\u2273", "\\gtrsim", true), er(ea, "ams", "rel", "\u2A86", "\\gtrapprox", true), er(ea, "ams", "bin", "\u22D7", "\\gtrdot"), er(ea, "ams", "rel", "\u22D9", "\\ggg", true), er(ea, "ams", "rel", "\u2277", "\\gtrless", true), er(ea, "ams", "rel", "\u22DB", "\\gtreqless", true), er(ea, "ams", "rel", "\u2A8C", "\\gtreqqless", true), er(ea, "ams", "rel", "\u2256", "\\eqcirc", true), er(ea, "ams", "rel", "\u2257", "\\circeq", true), er(ea, "ams", "rel", "\u225C", "\\triangleq", true), er(ea, "ams", "rel", "\u223C", "\\thicksim"), er(ea, "ams", "rel", "\u2248", "\\thickapprox"), er(ea, "ams", "rel", "\u2AC6", "\\supseteqq", true), er(ea, "ams", "rel", "\u22D1", "\\Supset", true), er(ea, "ams", "rel", "\u2290", "\\sqsupset", true), er(ea, "ams", "rel", "\u227D", "\\succcurlyeq", true), er(ea, "ams", "rel", "\u22DF", "\\curlyeqsucc", true), er(ea, "ams", "rel", "\u227F", "\\succsim", true), er(ea, "ams", "rel", "\u2AB8", "\\succapprox", true), er(ea, "ams", "rel", "\u22B3", "\\vartriangleright"), er(ea, "ams", "rel", "\u22B5", "\\trianglerighteq"), er(ea, "ams", "rel", "\u22A9", "\\Vdash", true), er(ea, "ams", "rel", "\u2223", "\\shortmid"), er(ea, "ams", "rel", "\u2225", "\\shortparallel"), er(ea, "ams", "rel", "\u226C", "\\between", true), er(ea, "ams", "rel", "\u22D4", "\\pitchfork", true), er(ea, "ams", "rel", "\u221D", "\\varpropto"), er(ea, "ams", "rel", "\u25C0", "\\blacktriangleleft"), er(ea, "ams", "rel", "\u2234", "\\therefore", true), er(ea, "ams", "rel", "\u220D", "\\backepsilon"), er(ea, "ams", "rel", "\u25B6", "\\blacktriangleright"), er(ea, "ams", "rel", "\u2235", "\\because", true), er(ea, "ams", "rel", "\u22D8", "\\llless"), er(ea, "ams", "rel", "\u22D9", "\\gggtr"), er(ea, "ams", "bin", "\u22B2", "\\lhd"), er(ea, "ams", "bin", "\u22B3", "\\rhd"), er(ea, "ams", "rel", "\u2242", "\\eqsim", true), er(ea, ei, "rel", "\u22C8", "\\Join"), er(ea, "ams", "rel", "\u2251", "\\Doteq", true), er(ea, "ams", "bin", "\u2214", "\\dotplus", true), er(ea, "ams", "bin", "\u2216", "\\smallsetminus"), er(ea, "ams", "bin", "\u22D2", "\\Cap", true), er(ea, "ams", "bin", "\u22D3", "\\Cup", true), er(ea, "ams", "bin", "\u2A5E", "\\doublebarwedge", true), er(ea, "ams", "bin", "\u229F", "\\boxminus", true), er(ea, "ams", "bin", "\u229E", "\\boxplus", true), er(ea, "ams", "bin", "\u22C7", "\\divideontimes", true), er(ea, "ams", "bin", "\u22C9", "\\ltimes", true), er(ea, "ams", "bin", "\u22CA", "\\rtimes", true), er(ea, "ams", "bin", "\u22CB", "\\leftthreetimes", true), er(ea, "ams", "bin", "\u22CC", "\\rightthreetimes", true), er(ea, "ams", "bin", "\u22CF", "\\curlywedge", true), er(ea, "ams", "bin", "\u22CE", "\\curlyvee", true), er(ea, "ams", "bin", "\u229D", "\\circleddash", true), er(ea, "ams", "bin", "\u229B", "\\circledast", true), er(ea, "ams", "bin", "\u22C5", "\\centerdot"), er(ea, "ams", "bin", "\u22BA", "\\intercal", true), er(ea, "ams", "bin", "\u22D2", "\\doublecap"), er(ea, "ams", "bin", "\u22D3", "\\doublecup"), er(ea, "ams", "bin", "\u22A0", "\\boxtimes", true), er(ea, "ams", "rel", "\u21E2", "\\dashrightarrow", true), er(ea, "ams", "rel", "\u21E0", "\\dashleftarrow", true), er(ea, "ams", "rel", "\u21C7", "\\leftleftarrows", true), er(ea, "ams", "rel", "\u21C6", "\\leftrightarrows", true), er(ea, "ams", "rel", "\u21DA", "\\Lleftarrow", true), er(ea, "ams", "rel", "\u219E", "\\twoheadleftarrow", true), er(ea, "ams", "rel", "\u21A2", "\\leftarrowtail", true), er(ea, "ams", "rel", "\u21AB", "\\looparrowleft", true), er(ea, "ams", "rel", "\u21CB", "\\leftrightharpoons", true), er(ea, "ams", "rel", "\u21B6", "\\curvearrowleft", true), er(ea, "ams", "rel", "\u21BA", "\\circlearrowleft", true), er(ea, "ams", "rel", "\u21B0", "\\Lsh", true), er(ea, "ams", "rel", "\u21C8", "\\upuparrows", true), er(ea, "ams", "rel", "\u21BF", "\\upharpoonleft", true), er(ea, "ams", "rel", "\u21C3", "\\downharpoonleft", true), er(ea, ei, "rel", "\u22B6", "\\origof", true), er(ea, ei, "rel", "\u22B7", "\\imageof", true), er(ea, "ams", "rel", "\u22B8", "\\multimap", true), er(ea, "ams", "rel", "\u21AD", "\\leftrightsquigarrow", true), er(ea, "ams", "rel", "\u21C9", "\\rightrightarrows", true), er(ea, "ams", "rel", "\u21C4", "\\rightleftarrows", true), er(ea, "ams", "rel", "\u21A0", "\\twoheadrightarrow", true), er(ea, "ams", "rel", "\u21A3", "\\rightarrowtail", true), er(ea, "ams", "rel", "\u21AC", "\\looparrowright", true), er(ea, "ams", "rel", "\u21B7", "\\curvearrowright", true), er(ea, "ams", "rel", "\u21BB", "\\circlearrowright", true), er(ea, "ams", "rel", "\u21B1", "\\Rsh", true), er(ea, "ams", "rel", "\u21CA", "\\downdownarrows", true), er(ea, "ams", "rel", "\u21BE", "\\upharpoonright", true), er(ea, "ams", "rel", "\u21C2", "\\downharpoonright", true), er(ea, "ams", "rel", "\u21DD", "\\rightsquigarrow", true), er(ea, "ams", "rel", "\u21DD", "\\leadsto"), er(ea, "ams", "rel", "\u21DB", "\\Rrightarrow", true), er(ea, "ams", "rel", "\u21BE", "\\restriction"), er(ea, ei, ed, "\u2018", "`"), er(ea, ei, ed, "$", "\\$"), er(en, ei, ed, "$", "\\$"), er(en, ei, ed, "$", "\\textdollar"), er(ea, ei, ed, "%", "\\%"), er(en, ei, ed, "%", "\\%"), er(ea, ei, ed, "_", "\\_"), er(en, ei, ed, "_", "\\_"), er(en, ei, ed, "_", "\\textunderscore"), er(ea, ei, ed, "\u2220", "\\angle", true), er(ea, ei, ed, "\u221E", "\\infty", true), er(ea, ei, ed, "\u2032", "\\prime"), er(ea, ei, ed, "\u25B3", "\\triangle"), er(ea, ei, ed, "\u0393", "\\Gamma", true), er(ea, ei, ed, "\u0394", "\\Delta", true), er(ea, ei, ed, "\u0398", "\\Theta", true), er(ea, ei, ed, "\u039B", "\\Lambda", true), er(ea, ei, ed, "\u039E", "\\Xi", true), er(ea, ei, ed, "\u03A0", "\\Pi", true), er(ea, ei, ed, "\u03A3", "\\Sigma", true), er(ea, ei, ed, "\u03A5", "\\Upsilon", true), er(ea, ei, ed, "\u03A6", "\\Phi", true), er(ea, ei, ed, "\u03A8", "\\Psi", true), er(ea, ei, ed, "\u03A9", "\\Omega", true), er(ea, ei, ed, "A", "\u0391"), er(ea, ei, ed, "B", "\u0392"), er(ea, ei, ed, "E", "\u0395"), er(ea, ei, ed, "Z", "\u0396"), er(ea, ei, ed, "H", "\u0397"), er(ea, ei, ed, "I", "\u0399"), er(ea, ei, ed, "K", "\u039A"), er(ea, ei, ed, "M", "\u039C"), er(ea, ei, ed, "N", "\u039D"), er(ea, ei, ed, "O", "\u039F"), er(ea, ei, ed, "P", "\u03A1"), er(ea, ei, ed, "T", "\u03A4"), er(ea, ei, ed, "X", "\u03A7"), er(ea, ei, ed, "\xAC", "\\neg", true), er(ea, ei, ed, "\xAC", "\\lnot"), er(ea, ei, ed, "\u22A4", "\\top"), er(ea, ei, ed, "\u22A5", "\\bot"), er(ea, ei, ed, "\u2205", "\\emptyset"), er(ea, "ams", ed, "\u2205", "\\varnothing"), er(ea, ei, eh, "\u03B1", "\\alpha", true), er(ea, ei, eh, "\u03B2", "\\beta", true), er(ea, ei, eh, "\u03B3", "\\gamma", true), er(ea, ei, eh, "\u03B4", "\\delta", true), er(ea, ei, eh, "\u03F5", "\\epsilon", true), er(ea, ei, eh, "\u03B6", "\\zeta", true), er(ea, ei, eh, "\u03B7", "\\eta", true), er(ea, ei, eh, "\u03B8", "\\theta", true), er(ea, ei, eh, "\u03B9", "\\iota", true), er(ea, ei, eh, "\u03BA", "\\kappa", true), er(ea, ei, eh, "\u03BB", "\\lambda", true), er(ea, ei, eh, "\u03BC", "\\mu", true), er(ea, ei, eh, "\u03BD", "\\nu", true), er(ea, ei, eh, "\u03BE", "\\xi", true), er(ea, ei, eh, "\u03BF", "\\omicron", true), er(ea, ei, eh, "\u03C0", "\\pi", true), er(ea, ei, eh, "\u03C1", "\\rho", true), er(ea, ei, eh, "\u03C3", "\\sigma", true), er(ea, ei, eh, "\u03C4", "\\tau", true), er(ea, ei, eh, "\u03C5", "\\upsilon", true), er(ea, ei, eh, "\u03D5", "\\phi", true), er(ea, ei, eh, "\u03C7", "\\chi", true), er(ea, ei, eh, "\u03C8", "\\psi", true), er(ea, ei, eh, "\u03C9", "\\omega", true), er(ea, ei, eh, "\u03B5", "\\varepsilon", true), er(ea, ei, eh, "\u03D1", "\\vartheta", true), er(ea, ei, eh, "\u03D6", "\\varpi", true), er(ea, ei, eh, "\u03F1", "\\varrho", true), er(ea, ei, eh, "\u03C2", "\\varsigma", true), er(ea, ei, eh, "\u03C6", "\\varphi", true), er(ea, ei, "bin", "\u2217", "*", true), er(ea, ei, "bin", "+", "+"), er(ea, ei, "bin", "\u2212", "-", true), er(ea, ei, "bin", "\u22C5", "\\cdot", true), er(ea, ei, "bin", "\u2218", "\\circ", true), er(ea, ei, "bin", "\xF7", "\\div", true), er(ea, ei, "bin", "\xB1", "\\pm", true), er(ea, ei, "bin", "\xD7", "\\times", true), er(ea, ei, "bin", "\u2229", "\\cap", true), er(ea, ei, "bin", "\u222A", "\\cup", true), er(ea, ei, "bin", "\u2216", "\\setminus", true), er(ea, ei, "bin", "\u2227", "\\land"), er(ea, ei, "bin", "\u2228", "\\lor"), er(ea, ei, "bin", "\u2227", "\\wedge", true), er(ea, ei, "bin", "\u2228", "\\vee", true), er(ea, ei, ed, "\u221A", "\\surd"), er(ea, ei, ec, "\u27E8", "\\langle", true), er(ea, ei, ec, "\u2223", "\\lvert"), er(ea, ei, ec, "\u2225", "\\lVert"), er(ea, ei, eo, "?", "?"), er(ea, ei, eo, "!", "!"), er(ea, ei, eo, "\u27E9", "\\rangle", true), er(ea, ei, eo, "\u2223", "\\rvert"), er(ea, ei, eo, "\u2225", "\\rVert"), er(ea, ei, "rel", "=", "="), er(ea, ei, "rel", ":", ":"), er(ea, ei, "rel", "\u2248", "\\approx", true), er(ea, ei, "rel", "\u2245", "\\cong", true), er(ea, ei, "rel", "\u2265", "\\ge"), er(ea, ei, "rel", "\u2265", "\\geq", true), er(ea, ei, "rel", "\u2190", "\\gets"), er(ea, ei, "rel", ">", "\\gt", true), er(ea, ei, "rel", "\u2208", "\\in", true), er(ea, ei, "rel", "\uE020", "\\@not"), er(ea, ei, "rel", "\u2282", "\\subset", true), er(ea, ei, "rel", "\u2283", "\\supset", true), er(ea, ei, "rel", "\u2286", "\\subseteq", true), er(ea, ei, "rel", "\u2287", "\\supseteq", true), er(ea, "ams", "rel", "\u2288", "\\nsubseteq", true), er(ea, "ams", "rel", "\u2289", "\\nsupseteq", true), er(ea, ei, "rel", "\u22A8", "\\models"), er(ea, ei, "rel", "\u2190", "\\leftarrow", true), er(ea, ei, "rel", "\u2264", "\\le"), er(ea, ei, "rel", "\u2264", "\\leq", true), er(ea, ei, "rel", "<", "\\lt", true), er(ea, ei, "rel", "\u2192", "\\rightarrow", true), er(ea, ei, "rel", "\u2192", "\\to"), er(ea, "ams", "rel", "\u2271", "\\ngeq", true), er(ea, "ams", "rel", "\u2270", "\\nleq", true), er(ea, ei, ep, "\xA0", "\\ "), er(ea, ei, ep, "\xA0", "\\space"), er(ea, ei, ep, "\xA0", "\\nobreakspace"), er(en, ei, ep, "\xA0", "\\ "), er(en, ei, ep, "\xA0", " "), er(en, ei, ep, "\xA0", "\\space"), er(en, ei, ep, "\xA0", "\\nobreakspace"), er(ea, ei, ep, "", "\\nobreak"), er(ea, ei, ep, "", "\\allowbreak"), er(ea, ei, eu, ",", ","), er(ea, ei, eu, ";", ";"), er(ea, "ams", "bin", "\u22BC", "\\barwedge", true), er(ea, "ams", "bin", "\u22BB", "\\veebar", true), er(ea, ei, "bin", "\u2299", "\\odot", true), er(ea, ei, "bin", "\u2295", "\\oplus", true), er(ea, ei, "bin", "\u2297", "\\otimes", true), er(ea, ei, ed, "\u2202", "\\partial", true), er(ea, ei, "bin", "\u2298", "\\oslash", true), er(ea, "ams", "bin", "\u229A", "\\circledcirc", true), er(ea, "ams", "bin", "\u22A1", "\\boxdot", true), er(ea, ei, "bin", "\u25B3", "\\bigtriangleup"), er(ea, ei, "bin", "\u25BD", "\\bigtriangledown"), er(ea, ei, "bin", "\u2020", "\\dagger"), er(ea, ei, "bin", "\u22C4", "\\diamond"), er(ea, ei, "bin", "\u22C6", "\\star"), er(ea, ei, "bin", "\u25C3", "\\triangleleft"), er(ea, ei, "bin", "\u25B9", "\\triangleright"), er(ea, ei, ec, "{", "\\{"), er(en, ei, ed, "{", "\\{"), er(en, ei, ed, "{", "\\textbraceleft"), er(ea, ei, eo, "}", "\\}"), er(en, ei, ed, "}", "\\}"), er(en, ei, ed, "}", "\\textbraceright"), er(ea, ei, ec, "{", "\\lbrace"), er(ea, ei, eo, "}", "\\rbrace"), er(ea, ei, ec, "[", "\\lbrack", true), er(en, ei, ed, "[", "\\lbrack", true), er(ea, ei, eo, "]", "\\rbrack", true), er(en, ei, ed, "]", "\\rbrack", true), er(ea, ei, ec, "(", "\\lparen", true), er(ea, ei, eo, ")", "\\rparen", true), er(en, ei, ed, "<", "\\textless", true), er(en, ei, ed, ">", "\\textgreater", true), er(ea, ei, ec, "\u230A", "\\lfloor", true), er(ea, ei, eo, "\u230B", "\\rfloor", true), er(ea, ei, ec, "\u2308", "\\lceil", true), er(ea, ei, eo, "\u2309", "\\rceil", true), er(ea, ei, ed, "\\", "\\backslash"), er(ea, ei, ed, "\u2223", "|"), er(ea, ei, ed, "\u2223", "\\vert"), er(en, ei, ed, "|", "\\textbar", true), er(ea, ei, ed, "\u2225", "\\|"), er(ea, ei, ed, "\u2225", "\\Vert"), er(en, ei, ed, "\u2225", "\\textbardbl"), er(en, ei, ed, "~", "\\textasciitilde"), er(en, ei, ed, "\\", "\\textbackslash"), er(en, ei, ed, "^", "\\textasciicircum"), er(ea, ei, "rel", "\u2191", "\\uparrow", true), er(ea, ei, "rel", "\u21D1", "\\Uparrow", true), er(ea, ei, "rel", "\u2193", "\\downarrow", true), er(ea, ei, "rel", "\u21D3", "\\Downarrow", true), er(ea, ei, "rel", "\u2195", "\\updownarrow", true), er(ea, ei, "rel", "\u21D5", "\\Updownarrow", true), er(ea, ei, em, "\u2210", "\\coprod"), er(ea, ei, em, "\u22C1", "\\bigvee"), er(ea, ei, em, "\u22C0", "\\bigwedge"), er(ea, ei, em, "\u2A04", "\\biguplus"), er(ea, ei, em, "\u22C2", "\\bigcap"), er(ea, ei, em, "\u22C3", "\\bigcup"), er(ea, ei, em, "\u222B", "\\int"), er(ea, ei, em, "\u222B", "\\intop"), er(ea, ei, em, "\u222C", "\\iint"), er(ea, ei, em, "\u222D", "\\iiint"), er(ea, ei, em, "\u220F", "\\prod"), er(ea, ei, em, "\u2211", "\\sum"), er(ea, ei, em, "\u2A02", "\\bigotimes"), er(ea, ei, em, "\u2A01", "\\bigoplus"), er(ea, ei, em, "\u2A00", "\\bigodot"), er(ea, ei, em, "\u222E", "\\oint"), er(ea, ei, em, "\u222F", "\\oiint"), er(ea, ei, em, "\u2230", "\\oiiint"), er(ea, ei, em, "\u2A06", "\\bigsqcup"), er(ea, ei, em, "\u222B", "\\smallint"), er(en, ei, el, "\u2026", "\\textellipsis"), er(ea, ei, el, "\u2026", "\\mathellipsis"), er(en, ei, el, "\u2026", "\\ldots", true), er(ea, ei, el, "\u2026", "\\ldots", true), er(ea, ei, el, "\u22EF", "\\@cdots", true), er(ea, ei, el, "\u22F1", "\\ddots", true), er(ea, ei, ed, "\u22EE", "\\varvdots"), er(en, ei, ed, "\u22EE", "\\varvdots"), er(ea, ei, es, "\u02CA", "\\acute"), er(ea, ei, es, "\u02CB", "\\grave"), er(ea, ei, es, "\xA8", "\\ddot"), er(ea, ei, es, "~", "\\tilde"), er(ea, ei, es, "\u02C9", "\\bar"), er(ea, ei, es, "\u02D8", "\\breve"), er(ea, ei, es, "\u02C7", "\\check"), er(ea, ei, es, "^", "\\hat"), er(ea, ei, es, "\u20D7", "\\vec"), er(ea, ei, es, "\u02D9", "\\dot"), er(ea, ei, es, "\u02DA", "\\mathring"), er(ea, ei, eh, "\uE131", "\\@imath"), er(ea, ei, eh, "\uE237", "\\@jmath"), er(ea, ei, ed, "\u0131", "\u0131"), er(ea, ei, ed, "\u0237", "\u0237"), er(en, ei, ed, "\u0131", "\\i", true), er(en, ei, ed, "\u0237", "\\j", true), er(en, ei, ed, "\xDF", "\\ss", true), er(en, ei, ed, "\xE6", "\\ae", true), er(en, ei, ed, "\u0153", "\\oe", true), er(en, ei, ed, "\xF8", "\\o", true), er(en, ei, ed, "\xC6", "\\AE", true), er(en, ei, ed, "\u0152", "\\OE", true), er(en, ei, ed, "\xD8", "\\O", true), er(en, ei, es, "\u02CA", "\\'"), er(en, ei, es, "\u02CB", "\\`"), er(en, ei, es, "\u02C6", "\\^"), er(en, ei, es, "\u02DC", "\\~"), er(en, ei, es, "\u02C9", "\\="), er(en, ei, es, "\u02D8", "\\u"), er(en, ei, es, "\u02D9", "\\."), er(en, ei, es, "\xB8", "\\c"), er(en, ei, es, "\u02DA", "\\r"), er(en, ei, es, "\u02C7", "\\v"), er(en, ei, es, "\xA8", '\\"'), er(en, ei, es, "\u02DD", "\\H"), er(en, ei, es, "\u25EF", "\\textcircled");
  var eg = { "--": true, "---": true, "``": true, "''": true };
  er(en, ei, ed, "\u2013", "--", true), er(en, ei, ed, "\u2013", "\\textendash"), er(en, ei, ed, "\u2014", "---", true), er(en, ei, ed, "\u2014", "\\textemdash"), er(en, ei, ed, "\u2018", "`", true), er(en, ei, ed, "\u2018", "\\textquoteleft"), er(en, ei, ed, "\u2019", "'", true), er(en, ei, ed, "\u2019", "\\textquoteright"), er(en, ei, ed, "\u201C", "``", true), er(en, ei, ed, "\u201C", "\\textquotedblleft"), er(en, ei, ed, "\u201D", "''", true), er(en, ei, ed, "\u201D", "\\textquotedblright"), er(ea, ei, ed, "\xB0", "\\degree", true), er(en, ei, ed, "\xB0", "\\degree"), er(en, ei, ed, "\xB0", "\\textdegree", true), er(ea, ei, ed, "\xA3", "\\pounds"), er(ea, ei, ed, "\xA3", "\\mathsterling", true), er(en, ei, ed, "\xA3", "\\pounds"), er(en, ei, ed, "\xA3", "\\textsterling", true), er(ea, "ams", ed, "\u2720", "\\maltese"), er(en, "ams", ed, "\u2720", "\\maltese");
  for (var ef = '0123456789/@."', ev = 0; ev < ef.length; ev++) {
    var eb = ef.charAt(ev);
    er(ea, ei, ed, eb, eb);
  }
  for (var ey = '0123456789!@*()-=+";:?/.,', ex = 0; ex < ey.length; ex++) {
    var ew = ey.charAt(ex);
    er(en, ei, ed, ew, ew);
  }
  for (var ek = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", ez = 0; ez < ek.length; ez++) {
    var eS = ek.charAt(ez);
    er(ea, ei, eh, eS, eS), er(en, ei, ed, eS, eS);
  }
  er(ea, "ams", ed, "C", "\u2102"), er(en, "ams", ed, "C", "\u2102"), er(ea, "ams", ed, "H", "\u210D"), er(en, "ams", ed, "H", "\u210D"), er(ea, "ams", ed, "N", "\u2115"), er(en, "ams", ed, "N", "\u2115"), er(ea, "ams", ed, "P", "\u2119"), er(en, "ams", ed, "P", "\u2119"), er(ea, "ams", ed, "Q", "\u211A"), er(en, "ams", ed, "Q", "\u211A"), er(ea, "ams", ed, "R", "\u211D"), er(en, "ams", ed, "R", "\u211D"), er(ea, "ams", ed, "Z", "\u2124"), er(en, "ams", ed, "Z", "\u2124"), er(ea, ei, eh, "h", "\u210E"), er(en, ei, eh, "h", "\u210E");
  for (var eM = 0; eM < ek.length; eM++) {
    var eA = ek.charAt(eM);
    er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56320 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56372 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56424 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56580 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56684 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56736 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56788 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56840 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56944 + eM)), er(en, ei, ed, eA, r), eM < 26 && (er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56632 + eM)), er(en, ei, ed, eA, r), er(ea, ei, eh, eA, r = String.fromCharCode(55349, 56476 + eM)), er(en, ei, ed, eA, r));
  }
  er(ea, ei, eh, "k", r = String.fromCharCode(55349, 56668)), er(en, ei, ed, "k", r);
  for (var eT = 0; eT < 10; eT++) {
    var eC = eT.toString();
    er(ea, ei, eh, eC, r = String.fromCharCode(55349, 57294 + eT)), er(en, ei, ed, eC, r), er(ea, ei, eh, eC, r = String.fromCharCode(55349, 57314 + eT)), er(en, ei, ed, eC, r), er(ea, ei, eh, eC, r = String.fromCharCode(55349, 57324 + eT)), er(en, ei, ed, eC, r), er(ea, ei, eh, eC, r = String.fromCharCode(55349, 57334 + eT)), er(en, ei, ed, eC, r);
  }
  for (var eq = "\xD0\xDE\xFE", eB = 0; eB < eq.length; eB++) {
    var eI = eq.charAt(eB);
    er(ea, ei, eh, eI, eI), er(en, ei, ed, eI, eI);
  }
  var eH = { mathClass: "mathbf", textClass: "textbf", font: "Main-Bold" }, eR = { mathClass: "mathnormal", textClass: "textit", font: "Math-Italic" }, eO = { mathClass: "boldsymbol", textClass: "boldsymbol", font: "Main-BoldItalic" }, eE = { mathClass: "", textClass: "", font: "" }, eN = { mathClass: "mathfrak", textClass: "textfrak", font: "Fraktur-Regular" }, eD = { mathClass: "mathbb", textClass: "textbb", font: "AMS-Regular" }, eF = { mathClass: "mathboldfrak", textClass: "textboldfrak", font: "Fraktur-Regular" }, eL = { mathClass: "mathsf", textClass: "textsf", font: "SansSerif-Regular" }, eP = { mathClass: "mathboldsf", textClass: "textboldsf", font: "SansSerif-Bold" }, eV = { mathClass: "mathitsf", textClass: "textitsf", font: "SansSerif-Italic" }, eG = { mathClass: "mathtt", textClass: "texttt", font: "Typewriter-Regular" }, eU = [eH, eH, eR, eR, eO, eO, { mathClass: "mathscr", textClass: "textscr", font: "Script-Regular" }, eE, eE, eE, eN, eN, eD, eD, eF, eF, eL, eL, eP, eP, eV, eV, eE, eE, eG, eG], ej = [eH, eE, eL, eP, eG];
  function eY(e10) {
    var r10 = e10.strict, a2 = e10.errorCode, n2 = e10.errorMsg, i2 = e10.token, s2 = e10.report, o2 = r10;
    if ("function" == typeof r10) if (s2) o2 = r10(a2, n2, i2);
    else try {
      o2 = r10(a2, n2, i2);
    } catch (e11) {
      o2 = "error";
    }
    switch (o2) {
      case true:
      case "error":
        if (!s2) return true;
        throw new t("LaTeX-incompatible input and strict mode is set to 'error': " + (n2 + " [") + a2 + "]", i2);
      case false:
      case "ignore":
        if (!s2) return false;
        break;
      default:
        if ("u" > typeof console && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (n2 + " [") + a2 + "]"), !s2) return false;
    }
  }
  var eX = function(e10, t10, r10) {
    if (et[r10][e10]) {
      var a2 = et[r10][e10].replace;
      a2 && (e10 = a2);
    }
    return { value: e10, metrics: Q(e10, t10, r10) };
  }, e_ = function(e10, t10, r10, a2, n2) {
    var i2, s2 = eX(e10, t10, r10), o2 = s2.metrics;
    if (e10 = s2.value, o2) {
      var l2 = o2.italic;
      ("text" === r10 || a2 && "mathit" === a2.font) && (l2 = 0), i2 = new Y(e10, o2.height, o2.depth, l2, o2.skew, o2.width, n2);
    } else eY({ strict: a2.strict, errorCode: "symbolNotInFont", errorMsg: "No character metrics for '" + e10 + "' in style '" + t10 + "' and mode '" + r10 + "'", report: true }), i2 = new Y(e10, 0, 0, 0, 0, 0, n2);
    i2.maxFontSize = a2.sizeMultiplier, a2.style.isTight() && i2.classes.push("mtight");
    var h2 = a2.getColor();
    return h2 && (i2.style.color = h2), i2;
  }, eW = function(e10, t10, r10, a2) {
    return (void 0 === a2 && (a2 = []), "boldsymbol" === r10.font && eX(e10, "Main-Bold", t10).metrics) ? e_(e10, "Main-Bold", t10, r10, a2.concat(["mathbf"])) : "\\" === e10 || "main" === et[t10][e10].font ? e_(e10, "Main-Regular", t10, r10, a2) : e_(e10, "AMS-Regular", t10, r10, a2.concat(["amsrm"]));
  }, e$ = function(e10, r10) {
    var a2 = "mathord" === e10.type ? "mathord" : "textord", n2 = e10.mode, i2 = e10.text, s2 = ["mord"], o2 = r10.font, l2 = r10.fontFamily, h2 = r10.fontWeight, m2 = r10.fontShape, c2 = "math" === n2 || "text" === n2 && !!o2, u2 = c2 ? o2 : l2, p2 = "", d2 = "";
    if (55349 === i2.charCodeAt(0)) {
      var g2 = ((e11) => {
        var r11 = (e11.charCodeAt(0) - 55296) * 1024 + (e11.charCodeAt(1) - 56320) + 65536;
        if (119808 <= r11 && r11 < 120484) return eU[Math.floor((r11 - 119808) / 26)];
        if (120782 <= r11 && r11 <= 120831) return ej[Math.floor((r11 - 120782) / 10)];
        if (120485 === r11 || 120486 === r11) return eU[0];
        if (120486 < r11 && r11 < 120782) return eE;
        throw new t("Unsupported character: " + e11);
      })(i2);
      p2 = g2.font, d2 = g2[n2 + "Class"];
    }
    if (p2) return e_(i2, p2, n2, r10, s2.concat(d2));
    if (u2) {
      if ("boldsymbol" === u2) {
        var f2, v2, b2 = "textord" !== a2 && eX(i2, "Math-BoldItalic", n2).metrics ? { fontName: "Math-BoldItalic", fontClass: "boldsymbol" } : { fontName: "Main-Bold", fontClass: "mathbf" };
        f2 = b2.fontName, v2 = [b2.fontClass];
      } else c2 ? (f2 = e9[o2].fontName, v2 = [o2]) : (f2 = e2(l2, h2, m2), v2 = [l2, h2, m2]);
      if (eX(i2, f2, n2).metrics) return e_(i2, f2, n2, r10, s2.concat(v2));
      if (Object.prototype.hasOwnProperty.call(eg, i2) && "Typewriter" === f2.slice(0, 10)) {
        for (var y2 = [], x2 = 0; x2 < i2.length; x2++) y2.push(e_(i2[x2], f2, n2, r10, s2.concat(v2)));
        return e5(y2);
      }
    }
    if ("mathord" === a2) return e_(i2, "Math-Italic", n2, r10, s2.concat(["mathnormal"]));
    if ("textord" === a2) {
      var w2 = et[n2][i2] && et[n2][i2].font;
      if ("ams" === w2) return e_(i2, e2("amsrm", h2, m2), n2, r10, s2.concat("amsrm", h2, m2));
      if ("main" === w2 || !w2) return e_(i2, e2("textrm", h2, m2), n2, r10, s2.concat(h2, m2));
      var k2 = e2(w2, h2, m2);
      return e_(i2, k2, n2, r10, s2.concat(k2, h2, m2));
    }
    throw Error("unexpected type: " + a2 + " in makeOrd");
  }, eZ = (e10, t10) => {
    if (E(e10.classes) !== E(t10.classes) || e10.skew !== t10.skew || e10.maxFontSize !== t10.maxFontSize || 0 !== e10.italic && e10.hasClass("mathnormal")) return false;
    if (1 === e10.classes.length) {
      var r10 = e10.classes[0];
      if ("mbin" === r10 || "mord" === r10) return false;
    }
    for (var a2 of Object.keys(e10.style)) if (e10.style[a2] !== t10.style[a2]) return false;
    for (var n2 of Object.keys(t10.style)) if (e10.style[n2] !== t10.style[n2]) return false;
    return true;
  }, eK = (e10) => {
    for (var t10 = 0; t10 < e10.length - 1; t10++) {
      var r10 = e10[t10], a2 = e10[t10 + 1];
      r10 instanceof Y && a2 instanceof Y && eZ(r10, a2) && (r10.text += a2.text, r10.height = Math.max(r10.height, a2.height), r10.depth = Math.max(r10.depth, a2.depth), r10.italic = a2.italic, e10.splice(t10 + 1, 1), t10--);
    }
    return e10;
  }, eJ = function(e10) {
    for (var t10 = 0, r10 = 0, a2 = 0, n2 = 0; n2 < e10.children.length; n2++) {
      var i2 = e10.children[n2];
      i2.height > t10 && (t10 = i2.height), i2.depth > r10 && (r10 = i2.depth), i2.maxFontSize > a2 && (a2 = i2.maxFontSize);
    }
    e10.height = t10, e10.depth = r10, e10.maxFontSize = a2;
  }, eQ = function(e10, t10, r10, a2) {
    var n2 = new V(e10, t10, r10, a2);
    return eJ(n2), n2;
  }, e0 = (e10, t10, r10, a2) => new V(e10, t10, r10, a2), e1 = function(e10, t10, r10) {
    var a2 = eQ([e10], [], t10);
    return a2.height = Math.max(r10 || t10.fontMetrics().defaultRuleThickness, t10.minRuleThickness), a2.style.borderBottomWidth = O(a2.height), a2.maxFontSize = 1, a2;
  }, e4 = function(e10, t10, r10, a2) {
    var n2 = new G(e10, t10, r10, a2);
    return eJ(n2), n2;
  }, e5 = function(e10) {
    var t10 = new q(e10);
    return eJ(t10), t10;
  }, e6 = function(e10, t10) {
    return e10 instanceof q ? eQ([], [e10], t10) : e10;
  }, e7 = function(e10) {
    if ("individualShift" === e10.positionType) {
      for (var t10, r10 = e10.children, a2 = [r10[0]], n2 = -r10[0].shift - r10[0].elem.depth, i2 = n2, s2 = 1; s2 < r10.length; s2++) {
        var o2 = -r10[s2].shift - i2 - r10[s2].elem.depth, l2 = o2 - (r10[s2 - 1].elem.height + r10[s2 - 1].elem.depth);
        i2 += o2, a2.push({ type: "kern", size: l2 }), a2.push(r10[s2]);
      }
      return { children: a2, depth: n2 };
    }
    if ("top" === e10.positionType) {
      for (var h2 = e10.positionData, m2 = 0; m2 < e10.children.length; m2++) {
        var c2 = e10.children[m2];
        h2 -= "kern" === c2.type ? c2.size : c2.elem.height + c2.elem.depth;
      }
      t10 = h2;
    } else if ("bottom" === e10.positionType) t10 = -e10.positionData;
    else {
      var u2 = e10.children[0];
      if ("elem" !== u2.type) throw Error('First child must have type "elem".');
      if ("shift" === e10.positionType) t10 = -u2.elem.depth - e10.positionData;
      else if ("firstBaseline" === e10.positionType) t10 = -u2.elem.depth;
      else throw Error("Invalid positionType " + e10.positionType + ".");
    }
    return { children: e10.children, depth: t10 };
  }, e3 = function(e10, t10) {
    for (var r10, a2 = e7(e10), n2 = a2.children, i2 = a2.depth, s2 = 0, o2 = 0; o2 < n2.length; o2++) {
      var l2 = n2[o2];
      if ("elem" === l2.type) {
        var h2 = l2.elem;
        s2 = Math.max(s2, h2.maxFontSize, h2.height);
      }
    }
    s2 += 2;
    var m2 = eQ(["pstrut"], []);
    m2.style.height = O(s2);
    for (var c2 = [], u2 = i2, p2 = i2, d2 = i2, g2 = 0; g2 < n2.length; g2++) {
      var f2 = n2[g2];
      if ("kern" === f2.type) d2 += f2.size;
      else {
        var v2 = f2.elem, b2 = eQ(f2.wrapperClasses || [], [m2, v2], void 0, f2.wrapperStyle || {});
        b2.style.top = O(-s2 - d2 - v2.depth), f2.marginLeft && (b2.style.marginLeft = f2.marginLeft), f2.marginRight && (b2.style.marginRight = f2.marginRight), c2.push(b2), d2 += v2.height + v2.depth;
      }
      u2 = Math.min(u2, d2), p2 = Math.max(p2, d2);
    }
    var y2 = eQ(["vlist"], c2);
    if (y2.style.height = O(p2), u2 < 0) {
      var x2 = eQ([], []), w2 = eQ(["vlist"], [x2]);
      w2.style.height = O(-u2);
      var k2 = eQ(["vlist-s"], [new Y("\u200B")]);
      r10 = [eQ(["vlist-r"], [y2, k2]), eQ(["vlist-r"], [w2])];
    } else r10 = [eQ(["vlist-r"], [y2])];
    var z2 = eQ(["vlist-t"], r10);
    return 2 === r10.length && z2.classes.push("vlist-t2"), z2.height = p2, z2.depth = -u2, z2;
  }, e8 = (e10, t10) => {
    var r10 = eQ(["mspace"], [], t10), a2 = R(e10, t10);
    return r10.style.marginRight = O(a2), r10;
  }, e2 = (e10, t10, r10) => {
    var a2;
    switch (e10) {
      case "amsrm":
        a2 = "AMS";
        break;
      case "textrm":
        a2 = "Main";
        break;
      case "textsf":
        a2 = "SansSerif";
        break;
      case "texttt":
        a2 = "Typewriter";
        break;
      default:
        a2 = e10;
    }
    return a2 + "-" + ("textbf" === t10 && "textit" === r10 ? "BoldItalic" : "textbf" === t10 ? "Bold" : "textit" === r10 ? "Italic" : "Regular");
  }, e9 = { mathbf: { variant: "bold", fontName: "Main-Bold" }, mathrm: { variant: "normal", fontName: "Main-Regular" }, textit: { variant: "italic", fontName: "Main-Italic" }, mathit: { variant: "italic", fontName: "Main-Italic" }, mathnormal: { variant: "italic", fontName: "Math-Italic" }, mathsfit: { variant: "sans-serif-italic", fontName: "SansSerif-Italic" }, mathbb: { variant: "double-struck", fontName: "AMS-Regular" }, mathcal: { variant: "script", fontName: "Caligraphic-Regular" }, mathfrak: { variant: "fraktur", fontName: "Fraktur-Regular" }, mathscr: { variant: "script", fontName: "Script-Regular" }, mathsf: { variant: "sans-serif", fontName: "SansSerif-Regular" }, mathtt: { variant: "monospace", fontName: "Typewriter-Regular" } }, te = { vec: ["vec", 0.471, 0.714], oiintSize1: ["oiintSize1", 0.957, 0.499], oiintSize2: ["oiintSize2", 1.472, 0.659], oiiintSize1: ["oiiintSize1", 1.304, 0.499], oiiintSize2: ["oiiintSize2", 1.98, 0.659] }, tt = function(e10, t10) {
    var r10 = te[e10], a2 = r10[0], n2 = r10[1], i2 = r10[2], s2 = e0(["katex-overlay"], [new X([new _(a2)], { width: O(n2), height: O(i2), style: "width:" + O(n2), viewBox: "0 0 " + 1e3 * n2 + " " + 1e3 * i2, preserveAspectRatio: "xMinYMin" })], t10);
    return s2.height = i2, s2.style.height = O(i2), s2.style.width = O(n2), s2;
  }, tr = { number: 3, unit: "mu" }, ta = { number: 4, unit: "mu" }, tn = { number: 5, unit: "mu" }, ti = { mord: { mop: tr, mbin: ta, mrel: tn, minner: tr }, mop: { mord: tr, mop: tr, mrel: tn, minner: tr }, mbin: { mord: ta, mop: ta, mopen: ta, minner: ta }, mrel: { mord: tn, mop: tn, mopen: tn, minner: tn }, mopen: {}, mclose: { mop: tr, mbin: ta, mrel: tn, minner: tr }, mpunct: { mord: tr, mop: tr, mrel: tn, mopen: tr, mclose: tr, mpunct: tr, minner: tr }, minner: { mord: tr, mop: tr, mbin: ta, mrel: tn, mopen: tr, mpunct: tr, minner: tr } }, ts = { mord: { mop: tr }, mop: { mord: tr, mop: tr }, mbin: {}, mrel: {}, mopen: {}, mclose: { mop: tr }, mpunct: {}, minner: { mop: tr } }, to = {}, tl = {}, th = {};
  function tm(e10) {
    for (var t10 = e10.type, r10 = e10.names, a2 = e10.htmlBuilder, n2 = e10.mathmlBuilder, i2 = 0; i2 < r10.length; ++i2) to[r10[i2]] = e10;
    t10 && (a2 && (tl[t10] = a2), n2 && (th[t10] = n2));
  }
  function tc(e10) {
    var t10 = e10.type, r10 = e10.htmlBuilder, a2 = e10.mathmlBuilder;
    r10 && (tl[t10] = r10), a2 && (th[t10] = a2);
  }
  var tu = function(e10) {
    return "ordgroup" === e10.type && 1 === e10.body.length ? e10.body[0] : e10;
  }, tp = function(e10) {
    return "ordgroup" === e10.type ? e10.body : [e10];
  }, td = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), tg = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), tf = { display: w.DISPLAY, text: w.TEXT, script: w.SCRIPT, scriptscript: w.SCRIPTSCRIPT }, tv = { mord: "mord", mop: "mop", mbin: "mbin", mrel: "mrel", mopen: "mopen", mclose: "mclose", mpunct: "mpunct", minner: "minner" }, tb = function(e10, t10, r10, a2) {
    void 0 === a2 && (a2 = [null, null]);
    for (var n2 = [], i2 = 0; i2 < e10.length; i2++) {
      var s2 = tS(e10[i2], t10);
      if (s2 instanceof q) {
        var o2 = s2.children;
        n2.push(...o2);
      } else n2.push(s2);
    }
    if (eK(n2), !r10) return n2;
    var l2 = t10;
    if (1 === e10.length) {
      var h2 = e10[0];
      "sizing" === h2.type ? l2 = t10.havingSize(h2.size) : "styling" === h2.type && (l2 = t10.havingStyle(tf[h2.style]));
    }
    var m2 = eQ([a2[0] || "leftmost"], [], t10), c2 = eQ([a2[1] || "rightmost"], [], t10), u2 = "root" === r10;
    return ty(n2, (e11, t11) => {
      var r11 = t11.classes[0], a3 = e11.classes[0];
      "mbin" === r11 && tg.has(a3) ? t11.classes[0] = "mord" : "mbin" === a3 && td.has(r11) && (e11.classes[0] = "mord");
    }, { node: m2 }, c2, u2), ty(n2, (e11, t11) => {
      var r11, a3, n3 = tk(t11), i3 = tk(e11), s3 = n3 && i3 ? e11.hasClass("mtight") ? null == (r11 = ts[n3]) ? void 0 : r11[i3] : null == (a3 = ti[n3]) ? void 0 : a3[i3] : null;
      if (s3) return e8(s3, l2);
    }, { node: m2 }, c2, u2), n2;
  }, ty = function(e10, t10, r10, a2, n2) {
    a2 && e10.push(a2);
    for (var i2 = 0; i2 < e10.length; i2++) {
      let a3;
      var s2 = e10[i2], o2 = tx(s2);
      if (o2) {
        ty(o2.children, t10, r10, null, n2);
        continue;
      }
      var l2 = !s2.hasClass("mspace");
      if (l2) {
        var h2 = t10(s2, r10.node);
        h2 && (r10.insertAfter ? r10.insertAfter(h2) : (e10.unshift(h2), i2++));
      }
      l2 ? r10.node = s2 : n2 && s2.hasClass("katex-newline") && (r10.node = eQ(["leftmost"])), a3 = i2, r10.insertAfter = (t11) => {
        e10.splice(a3 + 1, 0, t11), i2++;
      };
    }
    a2 && e10.pop();
  }, tx = function(e10) {
    return e10 instanceof q || e10 instanceof G || e10 instanceof V && e10.hasClass("enclosing") ? e10 : null;
  }, tw = function(e10, t10) {
    var r10 = tx(e10);
    if (r10) {
      var a2 = r10.children;
      if (a2.length) {
        if ("right" === t10) return tw(a2[a2.length - 1], "right");
        else if ("left" === t10) return tw(a2[0], "left");
      }
    }
    return e10;
  }, tk = function(e10, t10) {
    return e10 ? (t10 && (e10 = tw(e10, t10)), tv[e10.classes[0]] || null) : null;
  }, tz = function(e10, t10) {
    var r10 = ["nulldelimiter"].concat(e10.baseSizingClasses());
    return eQ(t10.concat(r10));
  }, tS = function(e10, r10, a2) {
    if (!e10) return eQ();
    if (tl[e10.type]) {
      var n2 = tl[e10.type](e10, r10);
      if (a2 && r10.size !== a2.size) {
        n2 = eQ(r10.sizingClasses(a2), [n2], r10);
        var i2 = r10.sizeMultiplier / a2.sizeMultiplier;
        n2.height *= i2, n2.depth *= i2;
      }
      return n2;
    }
    throw new t("Got group of unknown type: '" + e10.type + "'");
  };
  function tM(e10, t10) {
    var r10 = eQ(["katex-base"], e10, t10), a2 = eQ(["katex-strut"]);
    return a2.style.height = O(r10.height + r10.depth), r10.depth && (a2.style.verticalAlign = O(-r10.depth)), r10.children.unshift(a2), r10;
  }
  function tA(e10, t10) {
    var r10, a2, n2 = null;
    1 === e10.length && "tag" === e10[0].type && (n2 = e10[0].tag, e10 = e10[0].body);
    var i2 = tb(e10, t10, "root");
    2 === i2.length && i2[1].hasClass("katex-tag") && (r10 = i2.pop());
    for (var s2 = [], o2 = [], l2 = 0; l2 < i2.length; l2++) if (o2.push(i2[l2]), i2[l2].hasClass("mbin") || i2[l2].hasClass("mrel") || i2[l2].hasClass("allowbreak")) {
      for (var h2 = false; l2 < i2.length - 1 && i2[l2 + 1].hasClass("mspace") && !i2[l2 + 1].hasClass("katex-newline"); ) l2++, o2.push(i2[l2]), i2[l2].hasClass("nobreak") && (h2 = true);
      h2 || (s2.push(tM(o2, t10)), o2 = []);
    } else i2[l2].hasClass("katex-newline") && (o2.pop(), o2.length > 0 && (s2.push(tM(o2, t10)), o2 = []), s2.push(i2[l2]));
    o2.length > 0 && s2.push(tM(o2, t10)), n2 ? ((a2 = tM(tb(n2, t10, true), t10)).classes = ["katex-tag"], s2.push(a2)) : r10 && s2.push(r10);
    var m2 = eQ(["katex-html"], s2);
    if (m2.setAttribute("aria-hidden", "true"), a2) {
      var c2 = a2.children[0];
      c2.style.height = O(m2.height + m2.depth), m2.depth && (c2.style.verticalAlign = O(-m2.depth));
    }
    return m2;
  }
  class tT {
    constructor(e10, t10, r10) {
      this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e10, this.attributes = {}, this.children = t10 || [], this.classes = r10 || [];
    }
    setAttribute(e10, t10) {
      this.attributes[e10] = t10;
    }
    getAttribute(e10) {
      return this.attributes[e10];
    }
    toNode() {
      var e10 = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
      for (var t10 of Object.entries(this.attributes)) {
        var r10 = t10[0], a2 = t10[1];
        e10.setAttribute(r10, a2);
      }
      this.classes.length > 0 && (e10.className = E(this.classes));
      for (var n2 = 0; n2 < this.children.length; n2++) if (this.children[n2] instanceof tC && this.children[n2 + 1] instanceof tC) {
        for (var i2 = this.children[n2].toText() + this.children[++n2].toText(); this.children[n2 + 1] instanceof tC; ) i2 += this.children[++n2].toText();
        e10.appendChild(new tC(i2).toNode());
      } else e10.appendChild(this.children[n2].toNode());
      return e10;
    }
    toMarkup() {
      var e10 = "<" + this.type;
      for (var t10 of Object.entries(this.attributes)) {
        var r10 = t10[0], a2 = t10[1];
        e10 += " " + r10 + '="', e10 += o(a2), e10 += '"';
      }
      this.classes.length > 0 && (e10 += ' class ="' + o(E(this.classes)) + '"'), e10 += ">";
      for (var n2 = 0; n2 < this.children.length; n2++) e10 += this.children[n2].toMarkup();
      return e10 + ("</" + this.type + ">");
    }
    toText() {
      return this.children.map((e10) => e10.toText()).join("");
    }
  }
  class tC {
    constructor(e10) {
      this.text = void 0, this.text = e10;
    }
    toNode() {
      return document.createTextNode(this.text);
    }
    toMarkup() {
      return o(this.toText());
    }
    toText() {
      return this.text;
    }
  }
  class tq {
    constructor(e10) {
      this.width = void 0, this.character = void 0, this.width = e10, e10 >= 0.05555 && e10 <= 0.05556 ? this.character = "\u200A" : e10 >= 0.1666 && e10 <= 0.1667 ? this.character = "\u2009" : e10 >= 0.2222 && e10 <= 0.2223 ? this.character = "\u2005" : e10 >= 0.2777 && e10 <= 0.2778 ? this.character = "\u2005\u200A" : e10 >= -0.05556 && e10 <= -0.05555 ? this.character = "\u200A\u2063" : e10 >= -0.1667 && e10 <= -0.1666 ? this.character = "\u2009\u2063" : e10 >= -0.2223 && e10 <= -0.2222 ? this.character = "\u205F\u2063" : e10 >= -0.2778 && e10 <= -0.2777 ? this.character = "\u2005\u2063" : this.character = null;
    }
    toNode() {
      if (this.character) return document.createTextNode(this.character);
      var e10 = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
      return e10.setAttribute("width", O(this.width)), e10;
    }
    toMarkup() {
      return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + O(this.width) + '"/>';
    }
    toText() {
      return this.character ? this.character : " ";
    }
  }
  var tB = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), tI = /* @__PURE__ */ new Set(["mrow", "mtable"]), tH = function(e10, t10, r10) {
    var a2, n2;
    return et[t10][e10] && et[t10][e10].replace && 55349 !== e10.charCodeAt(0) && !(Object.prototype.hasOwnProperty.call(eg, e10) && ((null == r10 || null == (a2 = r10.fontFamily) ? void 0 : a2.slice(4, 6)) === "tt" || (null == r10 || null == (n2 = r10.font) ? void 0 : n2.slice(4, 6)) === "tt")) && (e10 = et[t10][e10].replace), new tC(e10);
  }, tR = function(e10) {
    return 1 === e10.length ? e10[0] : new tT("mrow", e10);
  }, tO = { mathit: "italic", boldsymbol: (e10) => "textord" === e10.type ? "bold" : "bold-italic", mathbf: "bold", mathbb: "double-struck", mathsfit: "sans-serif-italic", mathfrak: "fraktur", mathscr: "script", mathcal: "script", mathsf: "sans-serif", mathtt: "monospace" }, tE = (e10, t10) => {
    if ("text" === e10.mode) {
      if ("texttt" === t10.fontFamily) return "monospace";
      else if ("textsf" === t10.fontFamily) if ("textit" === t10.fontShape && "textbf" === t10.fontWeight) return "sans-serif-bold-italic";
      else if ("textit" === t10.fontShape) return "sans-serif-italic";
      else if ("textbf" === t10.fontWeight) return "bold-sans-serif";
      else return "sans-serif";
      else if ("textit" === t10.fontShape && "textbf" === t10.fontWeight) return "bold-italic";
      else if ("textit" === t10.fontShape) return "italic";
      else if ("textbf" === t10.fontWeight) return "bold";
    }
    var r10 = t10.font;
    if (!r10 || "mathnormal" === r10) return null;
    var a2 = e10.mode, n2 = tO[r10];
    if (n2) return "function" == typeof n2 ? n2(e10) : n2;
    var i2 = e10.text;
    if (tB.has(i2)) return null;
    if (et[a2][i2]) {
      var s2 = et[a2][i2].replace;
      s2 && (i2 = s2);
    }
    return Q(i2, e9[r10].fontName, a2) ? e9[r10].variant : null;
  };
  function tN(e10) {
    if (!e10) return false;
    if ("mi" === e10.type && 1 === e10.children.length) {
      var t10 = e10.children[0];
      return t10 instanceof tC && "." === t10.text;
    }
    if ("mo" !== e10.type || 1 !== e10.children.length || "true" !== e10.getAttribute("separator") || "0em" !== e10.getAttribute("lspace") || "0em" !== e10.getAttribute("rspace")) return false;
    var r10 = e10.children[0];
    return r10 instanceof tC && "," === r10.text;
  }
  var tD = function(e10, t10, r10) {
    if (1 === e10.length) {
      var a2, n2 = tL(e10[0], t10);
      return r10 && n2 instanceof tT && "mo" === n2.type && (n2.setAttribute("lspace", "0em"), n2.setAttribute("rspace", "0em")), [n2];
    }
    for (var i2 = [], s2 = 0; s2 < e10.length; s2++) {
      var o2 = tL(e10[s2], t10);
      if (o2 instanceof tT && a2 instanceof tT) {
        if ("mtext" === o2.type && "mtext" === a2.type && o2.getAttribute("mathvariant") === a2.getAttribute("mathvariant")) {
          a2.children.push(...o2.children);
          continue;
        } else if ("mn" === o2.type && "mn" === a2.type) {
          a2.children.push(...o2.children);
          continue;
        } else if (tN(o2) && "mn" === a2.type) {
          a2.children.push(...o2.children);
          continue;
        } else if ("mn" === o2.type && tN(a2)) o2.children = [...a2.children, ...o2.children], i2.pop();
        else if (("msup" === o2.type || "msub" === o2.type) && o2.children.length >= 1 && ("mn" === a2.type || tN(a2))) {
          var l2 = o2.children[0];
          l2 instanceof tT && "mn" === l2.type && (l2.children = [...a2.children, ...l2.children], i2.pop());
        } else if ("mi" === a2.type && 1 === a2.children.length) {
          var h2 = a2.children[0];
          if (h2 instanceof tC && "\u0338" === h2.text && ("mo" === o2.type || "mi" === o2.type || "mn" === o2.type)) {
            var m2 = o2.children[0];
            m2 instanceof tC && m2.text.length > 0 && (m2.text = m2.text.slice(0, 1) + "\u0338" + m2.text.slice(1), i2.pop());
          }
        }
      }
      i2.push(o2), a2 = o2;
    }
    return i2;
  }, tF = function(e10, t10, r10) {
    return tR(tD(e10, t10, r10));
  }, tL = function(e10, r10) {
    if (!e10) return new tT("mrow");
    if (th[e10.type]) return th[e10.type](e10, r10);
    throw new t("Got group of unknown type: '" + e10.type + "'");
  };
  function tP(e10, t10, r10, a2, n2) {
    var i2, s2 = tD(e10, r10);
    i2 = 1 === s2.length && s2[0] instanceof tT && tI.has(s2[0].type) ? s2[0] : new tT("mrow", s2);
    var o2 = new tT("annotation", [new tC(t10)]);
    o2.setAttribute("encoding", "application/x-tex");
    var l2 = new tT("semantics", [i2, o2]), h2 = new tT("math", [l2]);
    return h2.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), a2 && h2.setAttribute("display", "block"), eQ([n2 ? "katex" : "katex-mathml"], [h2]);
  }
  var tV = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], tG = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], tU = function(e10, t10) {
    return t10.size < 2 ? e10 : tV[e10 - 1][t10.size - 1];
  };
  class tj {
    constructor(e10) {
      this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.strict = void 0, this.style = e10.style, this.color = e10.color, this.size = e10.size || tj.BASESIZE, this.textSize = e10.textSize || this.size, this.phantom = !!e10.phantom, this.font = e10.font || "", this.fontFamily = e10.fontFamily || "", this.fontWeight = e10.fontWeight || "", this.fontShape = e10.fontShape || "", this.sizeMultiplier = tG[this.size - 1], this.maxSize = e10.maxSize, this.minRuleThickness = e10.minRuleThickness, this.strict = e10.strict, this._fontMetrics = void 0;
    }
    extend(e10) {
      var t10 = { style: this.style, size: this.size, textSize: this.textSize, color: this.color, phantom: this.phantom, font: this.font, fontFamily: this.fontFamily, fontWeight: this.fontWeight, fontShape: this.fontShape, maxSize: this.maxSize, minRuleThickness: this.minRuleThickness, strict: this.strict };
      return Object.assign(t10, e10), new tj(t10);
    }
    havingStyle(e10) {
      return this.style === e10 ? this : this.extend({ style: e10, size: tU(this.textSize, e10) });
    }
    havingCrampedStyle() {
      return this.havingStyle(this.style.cramp());
    }
    havingSize(e10) {
      return this.size === e10 && this.textSize === e10 ? this : this.extend({ style: this.style.text(), size: e10, textSize: e10, sizeMultiplier: tG[e10 - 1] });
    }
    havingBaseStyle(e10) {
      e10 = e10 || this.style.text();
      var t10 = tU(tj.BASESIZE, e10);
      return this.size === t10 && this.textSize === tj.BASESIZE && this.style === e10 ? this : this.extend({ style: e10, size: t10 });
    }
    havingBaseSizing() {
      var e10;
      switch (this.style.id) {
        case 4:
        case 5:
          e10 = 3;
          break;
        case 6:
        case 7:
          e10 = 1;
          break;
        default:
          e10 = 6;
      }
      return this.extend({ style: this.style.text(), size: e10 });
    }
    withColor(e10) {
      return this.extend({ color: e10 });
    }
    withPhantom() {
      return this.extend({ phantom: true });
    }
    withFont(e10) {
      return this.extend({ font: e10 });
    }
    withTextFontFamily(e10) {
      return this.extend({ fontFamily: e10, font: "" });
    }
    withTextFontWeight(e10) {
      return this.extend({ fontWeight: e10, font: "" });
    }
    withTextFontShape(e10) {
      return this.extend({ fontShape: e10, font: "" });
    }
    sizingClasses(e10) {
      return e10.size !== this.size ? ["katex-sizing", "reset-size" + e10.size, "size" + this.size] : [];
    }
    baseSizingClasses() {
      return this.size !== tj.BASESIZE ? ["katex-sizing", "reset-size" + this.size, "size" + tj.BASESIZE] : [];
    }
    fontMetrics() {
      return this._fontMetrics || (this._fontMetrics = (function(e10) {
        var t10;
        if (!ee[t10 = e10 >= 5 ? 0 : e10 >= 3 ? 1 : 2]) {
          var r10 = ee[t10] = { cssEmPerMu: Z.quad[t10] / 18 };
          for (var a2 of Object.keys(Z)) r10[a2] = Z[a2][t10];
        }
        return ee[t10];
      })(this.size)), this._fontMetrics;
    }
    getColor() {
      return this.phantom ? "transparent" : this.color;
    }
  }
  tj.BASESIZE = 6;
  var tY = (e10) => new tj({ style: e10.displayMode ? w.DISPLAY : w.TEXT, maxSize: e10.maxSize, minRuleThickness: e10.minRuleThickness, strict: e10.strict }), tX = function(e10, t10) {
    if (t10.displayMode) {
      var r10 = ["katex-display"];
      t10.leqno && r10.push("leqno"), t10.fleqn && r10.push("fleqn"), e10 = eQ(r10, [e10]);
    }
    return e10;
  }, t_ = function(e10, t10, r10) {
    var a2 = tY(r10);
    return "mathml" === r10.output ? tP(e10, t10, a2, r10.displayMode, true) : tX("html" === r10.output ? eQ(["katex"], [tA(e10, a2)]) : eQ(["katex"], [tP(e10, t10, a2, r10.displayMode, false), tA(e10, a2)]), r10);
  }, tW = { widehat: "^", widecheck: "\u02C7", widetilde: "~", utilde: "~", overleftarrow: "\u2190", underleftarrow: "\u2190", xleftarrow: "\u2190", overrightarrow: "\u2192", underrightarrow: "\u2192", xrightarrow: "\u2192", underbrace: "\u23DF", overbrace: "\u23DE", underbracket: "\u23B5", overbracket: "\u23B4", overgroup: "\u23E0", undergroup: "\u23E1", overleftrightarrow: "\u2194", underleftrightarrow: "\u2194", xleftrightarrow: "\u2194", Overrightarrow: "\u21D2", xRightarrow: "\u21D2", overleftharpoon: "\u21BC", xleftharpoonup: "\u21BC", overrightharpoon: "\u21C0", xrightharpoonup: "\u21C0", xLeftarrow: "\u21D0", xLeftrightarrow: "\u21D4", xhookleftarrow: "\u21A9", xhookrightarrow: "\u21AA", xmapsto: "\u21A6", xrightharpoondown: "\u21C1", xleftharpoondown: "\u21BD", xrightleftharpoons: "\u21CC", xleftrightharpoons: "\u21CB", xtwoheadleftarrow: "\u219E", xtwoheadrightarrow: "\u21A0", xlongequal: "=", xtofrom: "\u21C4", xrightleftarrows: "\u21C4", xrightequilibrium: "\u21CC", xleftequilibrium: "\u21CB", "\\cdrightarrow": "\u2192", "\\cdleftarrow": "\u2190", "\\cdlongequal": "=" }, t$ = function(e10) {
    var t10 = new tT("mo", [new tC(tW[e10.replace(/^\\/, "")])]);
    return t10.setAttribute("stretchy", "true"), t10;
  }, tZ = { overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"], xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"], Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"], xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"], xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"], overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"], overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"], xlongequal: [["longequal"], 0.888, 334, "xMinYMin"], "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"], xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"], xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"], overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548], underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548], underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560], xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522], xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522], overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440], underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410], overgroup: [["leftgroup", "rightgroup"], 0.888, 342], undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342], xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522], xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528], xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716] }, tK = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), tJ = function(e10, t10) {
    var r10 = (function() {
      var r11 = 4e5, a3 = e10.label.slice(1);
      if (tK.has(a3) && "base" in e10) {
        var n3, i3, s2, o2 = "ordgroup" === e10.base.type ? e10.base.body.length : 1;
        if (o2 > 5) "widehat" === a3 || "widecheck" === a3 ? (n3 = 420, r11 = 2364, s2 = 0.42, i3 = a3 + "4") : (n3 = 312, r11 = 2340, s2 = 0.34, i3 = "tilde4");
        else {
          var l2 = [1, 1, 2, 2, 3, 3][o2];
          "widehat" === a3 || "widecheck" === a3 ? (r11 = [0, 1062, 2364, 2364, 2364][l2], n3 = [0, 239, 300, 360, 420][l2], s2 = [0, 0.24, 0.3, 0.3, 0.36, 0.42][l2], i3 = a3 + l2) : (r11 = [0, 600, 1033, 2339, 2340][l2], n3 = [0, 260, 286, 306, 312][l2], s2 = [0, 0.26, 0.286, 0.3, 0.306, 0.34][l2], i3 = "tilde" + l2);
        }
        return { span: e0([], [new X([new _(i3)], { width: "100%", height: O(s2), viewBox: "0 0 " + r11 + " " + n3, preserveAspectRatio: "none" })], t10), minWidth: 0, height: s2 };
      }
      var h2, m2, c2 = [], u2 = tZ[a3];
      if (!u2) throw Error('No SVG data for "' + a3 + '".');
      var p2 = u2[0], d2 = u2[1], g2 = u2[2], f2 = g2 / 1e3, v2 = p2.length;
      if (1 === v2) {
        if (4 !== u2.length) throw Error('Expected 4-tuple for single-path SVG data "' + a3 + '".');
        h2 = ["hide-tail"], m2 = [u2[3]];
      } else if (2 === v2) h2 = ["halfarrow-left", "halfarrow-right"], m2 = ["xMinYMin", "xMaxYMin"];
      else if (3 === v2) h2 = ["brace-left", "brace-center", "brace-right"], m2 = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else throw Error("Correct katexImagesData or update code here to support\n                    " + v2 + " children.");
      for (var b2 = 0; b2 < v2; b2++) {
        var y2 = new X([new _(p2[b2])], { width: "400em", height: O(f2), viewBox: "0 0 " + r11 + " " + g2, preserveAspectRatio: m2[b2] + " slice" }), x2 = e0([h2[b2]], [y2], t10);
        if (1 === v2) return { span: x2, minWidth: d2, height: f2 };
        x2.style.height = O(f2), c2.push(x2);
      }
      return { span: eQ(["katex-stretchy"], c2, t10), minWidth: d2, height: f2 };
    })(), a2 = r10.span, n2 = r10.minWidth, i2 = r10.height;
    return a2.height = i2, a2.style.height = O(i2), n2 > 0 && (a2.style.minWidth = O(n2)), a2;
  }, tQ = function(e10, t10, r10, a2, n2) {
    var i2, s2 = e10.height + e10.depth + r10 + a2;
    if (/fbox|color|angl/.test(t10)) {
      if (i2 = eQ(["katex-stretchy", t10], [], n2), "fbox" === t10) {
        var o2 = n2.color && n2.getColor();
        o2 && (i2.style.borderColor = o2);
      }
    } else {
      var l2 = [];
      /^[bx]cancel$/.test(t10) && l2.push(new W({ x1: "0", y1: "0", x2: "100%", y2: "100%", "stroke-width": "0.046em" })), /^x?cancel$/.test(t10) && l2.push(new W({ x1: "0", y1: "100%", x2: "100%", y2: "0", "stroke-width": "0.046em" })), i2 = e0([], [new X(l2, { width: "100%", height: O(s2) })], n2);
    }
    return i2.height = s2, i2.style.height = O(s2), i2;
  }, t0 = /* @__PURE__ */ new Set(["bin", "close", "inner", "open", "punct", "rel"]), t1 = /* @__PURE__ */ new Set(["accent-token", "mathord", "op-token", "spacing", "textord"]);
  function t4(e10, t10) {
    if (!e10 || e10.type !== t10) throw Error("Expected node of type " + t10 + ", but got " + (e10 ? "node of type " + e10.type : String(e10)));
    return e10;
  }
  function t5(e10) {
    var t10 = t6(e10);
    if (!t10) throw Error("Expected node of symbol group type, but got " + (e10 ? "node of type " + e10.type : String(e10)));
    return t10;
  }
  function t6(e10) {
    return "atom" === e10.type || t1.has(e10.type) ? e10 : null;
  }
  function t7(e10, r10, a2) {
    var n2 = "";
    for (var i2 of e10.body) if ("textord" === i2.type) n2 += i2.text;
    else if (a2 && "spacing" === i2.type && " " === i2.text) n2 += " ";
    else throw new t(r10, e10);
    return n2;
  }
  var t3 = (e10) => e10 instanceof Y ? e10 : (e10 instanceof V || e10 instanceof G || e10 instanceof q) && 1 === e10.children.length ? t3(e10.children[0]) : void 0, t8 = (e10, t10) => {
    e10 && "supsub" === e10.type ? (o2 = (l2 = t4(e10.base, "accent")).base, e10.base = o2, h2 = (function(e11) {
      if (e11 instanceof V) return e11;
      throw Error("Expected span<HtmlDomNode> but got " + String(e11) + ".");
    })(tS(e10, t10)), e10.base = l2) : o2 = (l2 = t4(e10, "accent")).base;
    var r10 = tS(o2, t10.havingCrampedStyle()), a2 = l2.isShifty && m(o2), n2 = 0;
    a2 && (n2 = null != (c2 = null == (u2 = t3(r10)) ? void 0 : u2.skew) ? c2 : 0);
    var i2 = "\\c" === l2.label, s2 = i2 ? r10.height + r10.depth : Math.min(r10.height, t10.fontMetrics().xHeight);
    if (l2.isStretchy) g2 = e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: r10 }, { type: "elem", elem: g2 = tJ(l2, t10), wrapperClasses: ["svg-align"], wrapperStyle: n2 > 0 ? { width: "calc(100% - " + O(2 * n2) + ")", marginLeft: O(2 * n2) } : void 0 }] });
    else {
      "\\vec" === l2.label ? (p2 = tt("vec", t10), d2 = te.vec[1]) : ((p2 = (function(e11) {
        if (e11 instanceof Y) return e11;
        throw Error("Expected symbolNode but got " + String(e11) + ".");
      })(p2 = e$({ type: "textord", mode: l2.mode, text: l2.label }, t10))).italic = 0, d2 = p2.width, i2 && (s2 += p2.depth));
      var o2, l2, h2, c2, u2, p2, d2, g2 = eQ(["accent-body"], [p2]), f2 = "\\textcircled" === l2.label;
      f2 && (g2.classes.push("accent-full"), s2 = r10.height);
      var v2 = n2;
      f2 || (v2 -= d2 / 2), g2.style.left = O(v2), "\\textcircled" === l2.label && (g2.style.top = ".2em"), g2 = e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: r10 }, { type: "kern", size: -s2 }, { type: "elem", elem: g2 }] });
    }
    var b2 = eQ(["mord", "katex-accent"], [g2], t10);
    return h2 ? (h2.children[0] = b2, h2.height = Math.max(b2.height, h2.height), h2.classes[0] = "mord", h2) : b2;
  }, t2 = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((e10) => "\\" + e10).join("|"));
  tm({ type: "accent", names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"], numArgs: 1, handler: (e10, t10) => {
    var r10 = tu(t10[0]), a2 = !t2.test(e10.funcName), n2 = !a2 || "\\widehat" === e10.funcName || "\\widetilde" === e10.funcName || "\\widecheck" === e10.funcName;
    return { type: "accent", mode: e10.parser.mode, label: e10.funcName, isStretchy: a2, isShifty: n2, base: r10 };
  }, htmlBuilder: t8, mathmlBuilder: (e10, t10) => {
    var r10 = e10.isStretchy ? t$(e10.label) : new tT("mo", [tH(e10.label, e10.mode)]), a2 = new tT("mover", [tL(e10.base, t10), r10]);
    return a2.setAttribute("accent", "true"), a2;
  } }), tm({ type: "accent", names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"], numArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["primitive"], handler: (e10, t10) => {
    var r10 = t10[0], a2 = e10.parser.mode;
    return "math" === a2 && (eY({ strict: e10.parser.settings.strict, errorCode: "mathVsTextAccents", errorMsg: "LaTeX's accent " + e10.funcName + " works only in text mode", report: true }), a2 = "text"), { type: "accent", mode: a2, label: e10.funcName, isStretchy: false, isShifty: true, base: r10 };
  } }), tm({ type: "accentUnder", names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"], numArgs: 1, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "accentUnder", mode: r10.mode, label: a2, base: n2 };
  }, htmlBuilder: (e10, t10) => {
    var r10 = tS(e10.base, t10), a2 = tJ(e10, t10), n2 = 0.12 * ("\\utilde" === e10.label);
    return eQ(["mord", "accentunder"], [e3({ positionType: "top", positionData: r10.height, children: [{ type: "elem", elem: a2, wrapperClasses: ["svg-align"] }, { type: "kern", size: n2 }, { type: "elem", elem: r10 }] })], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = t$(e10.label), a2 = new tT("munder", [tL(e10.base, t10), r10]);
    return a2.setAttribute("accentunder", "true"), a2;
  } });
  var t9 = (e10) => {
    var t10 = new tT("mpadded", e10 ? [e10] : []);
    return t10.setAttribute("width", "+0.6em"), t10.setAttribute("lspace", "0.3em"), t10;
  };
  tm({ type: "xArrow", names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"], numArgs: 1, numOptionalArgs: 1, handler(e10, t10, r10) {
    var a2 = e10.parser, n2 = e10.funcName;
    return { type: "xArrow", mode: a2.mode, label: n2, body: t10[0], below: r10[0] };
  }, htmlBuilder(e10, t10) {
    var r10, a2, n2 = t10.style, i2 = t10.havingStyle(n2.sup()), s2 = e6(tS(e10.body, i2, t10), t10), o2 = "\\x" === e10.label.slice(0, 2) ? "x" : "cd";
    s2.classes.push(o2 + "-arrow-pad"), e10.below && (i2 = t10.havingStyle(n2.sub()), (r10 = e6(tS(e10.below, i2, t10), t10)).classes.push(o2 + "-arrow-pad"));
    var l2 = tJ(e10, t10), h2 = -t10.fontMetrics().axisHeight + 0.5 * l2.height, m2 = -t10.fontMetrics().axisHeight - 0.5 * l2.height - 0.111;
    if ((s2.depth > 0.25 || "\\xleftequilibrium" === e10.label) && (m2 -= s2.depth), r10) {
      var c2 = -t10.fontMetrics().axisHeight + r10.height + 0.5 * l2.height + 0.111;
      a2 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: s2, shift: m2 }, { type: "elem", elem: l2, shift: h2, wrapperClasses: ["svg-align"] }, { type: "elem", elem: r10, shift: c2 }] });
    } else a2 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: s2, shift: m2 }, { type: "elem", elem: l2, shift: h2, wrapperClasses: ["svg-align"] }] });
    return eQ(["mrel", "x-arrow"], [a2], t10);
  }, mathmlBuilder(e10, t10) {
    var r10, a2 = t$(e10.label);
    if (a2.setAttribute("minsize", "x" === e10.label.charAt(0) ? "1.75em" : "3.0em"), e10.body) {
      var n2 = t9(tL(e10.body, t10));
      r10 = e10.below ? new tT("munderover", [a2, t9(tL(e10.below, t10)), n2]) : new tT("mover", [a2, n2]);
    } else r10 = e10.below ? new tT("munder", [a2, t9(tL(e10.below, t10))]) : new tT("mover", [a2, r10 = t9()]);
    return r10;
  } }), tm({ type: "mclass", names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"], numArgs: 1, primitive: true, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "mclass", mode: r10.mode, mclass: "m" + a2.slice(5), body: tp(n2), isCharacterBox: m(n2) };
  }, htmlBuilder: function(e10, t10) {
    var r10 = tb(e10.body, t10, true);
    return eQ([e10.mclass], r10, t10);
  }, mathmlBuilder: function(e10, t10) {
    var r10, a2 = tD(e10.body, t10);
    return "minner" === e10.mclass ? r10 = new tT("mpadded", a2) : "mord" === e10.mclass ? e10.isCharacterBox ? (r10 = a2[0]).type = "mi" : r10 = new tT("mi", a2) : (e10.isCharacterBox ? (r10 = a2[0]).type = "mo" : r10 = new tT("mo", a2), "mbin" === e10.mclass ? (r10.attributes.lspace = "0.22em", r10.attributes.rspace = "0.22em") : "mpunct" === e10.mclass ? (r10.attributes.lspace = "0em", r10.attributes.rspace = "0.17em") : ("mopen" === e10.mclass || "mclose" === e10.mclass) && (r10.attributes.lspace = "0em", r10.attributes.rspace = "0em")), r10;
  } });
  var re = (e10) => {
    var t10 = "ordgroup" === e10.type && e10.body.length ? e10.body[0] : e10;
    return "atom" === t10.type && ("bin" === t10.family || "rel" === t10.family) ? "m" + t10.family : "mord";
  };
  tm({ type: "mclass", names: ["\\@binrel"], numArgs: 2, handler: (e10, t10) => ({ type: "mclass", mode: e10.parser.mode, mclass: re(t10[0]), body: tp(t10[1]), isCharacterBox: m(t10[1]) }) }), tm({ type: "mclass", names: ["\\stackrel", "\\overset", "\\underset"], numArgs: 2, handler(e10, t10) {
    var r10, a2 = e10.parser, n2 = e10.funcName, i2 = t10[1], s2 = t10[0];
    r10 = "\\stackrel" !== n2 ? re(i2) : "mrel";
    var o2 = { type: "op", mode: i2.mode, limits: true, alwaysHandleSupSub: true, parentIsSupSub: false, symbol: false, suppressBaseShift: "\\stackrel" !== n2, body: tp(i2) }, l2 = "\\underset" === n2 ? { type: "supsub", mode: s2.mode, base: o2, sub: s2 } : { type: "supsub", mode: s2.mode, base: o2, sup: s2 };
    return { type: "mclass", mode: a2.mode, mclass: r10, body: [l2], isCharacterBox: m(l2) };
  } }), tm({ type: "pmb", names: ["\\pmb"], numArgs: 1, allowedInText: true, handler: (e10, t10) => ({ type: "pmb", mode: e10.parser.mode, mclass: re(t10[0]), body: tp(t10[0]) }), htmlBuilder(e10, t10) {
    var r10 = tb(e10.body, t10, true), a2 = eQ([e10.mclass], r10, t10);
    return a2.style.textShadow = "0.02em 0.01em 0.04px", a2;
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mstyle", tD(e10.body, t10));
    return r10.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), r10;
  } });
  var rt = { ">": "\\\\cdrightarrow", "<": "\\\\cdleftarrow", "=": "\\\\cdlongequal", A: "\\uparrow", V: "\\downarrow", "|": "\\Vert", ".": "no arrow" }, rr = () => ({ type: "styling", body: [], mode: "math", style: "display", resetFont: true }), ra = (e10) => "textord" === e10.type && "@" === e10.text, rn = (e10, t10) => ("mathord" === e10.type || "atom" === e10.type) && e10.text === t10;
  tm({ type: "cdlabel", names: ["\\\\cdleft", "\\\\cdright"], numArgs: 1, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName;
    return { type: "cdlabel", mode: r10.mode, side: a2.slice(4), label: t10[0] };
  }, htmlBuilder(e10, t10) {
    var r10 = t10.havingStyle(t10.style.sup()), a2 = e6(tS(e10.label, r10, t10), t10);
    return a2.classes.push("cd-label-" + e10.side), a2.style.bottom = O(0.8 - a2.depth), a2.height = 0, a2.depth = 0, a2;
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mrow", [tL(e10.label, t10)]);
    return (r10 = new tT("mpadded", [r10])).setAttribute("width", "0"), "left" === e10.side && r10.setAttribute("lspace", "-1width"), r10.setAttribute("voffset", "0.7em"), (r10 = new tT("mstyle", [r10])).setAttribute("displaystyle", "false"), r10.setAttribute("scriptlevel", "1"), r10;
  } }), tm({ type: "cdlabelparent", names: ["\\\\cdparent"], numArgs: 1, handler: (e10, t10) => ({ type: "cdlabelparent", mode: e10.parser.mode, fragment: t10[0] }), htmlBuilder(e10, t10) {
    var r10 = e6(tS(e10.fragment, t10), t10);
    return r10.classes.push("cd-vert-arrow"), r10;
  }, mathmlBuilder: (e10, t10) => new tT("mrow", [tL(e10.fragment, t10)]) }), tm({ type: "textord", names: ["\\@char"], numArgs: 1, allowedInText: true, handler(e10, r10) {
    var a2, n2 = e10.parser, i2 = t7(t4(r10[0], "ordgroup"), "\\@char has non-numeric argument"), s2 = parseInt(i2);
    if (isNaN(s2)) throw new t("\\@char has non-numeric argument " + i2);
    if (s2 < 0 || s2 > 1114111) throw new t("\\@char with invalid code point " + i2);
    return s2 <= 65535 ? a2 = String.fromCharCode(s2) : (s2 -= 65536, a2 = String.fromCharCode((s2 >> 10) + 55296, (1023 & s2) + 56320)), { type: "textord", mode: n2.mode, text: a2 };
  } }), tm({ type: "color", names: ["\\textcolor"], numArgs: 2, allowedInText: true, argTypes: ["color", "original"], handler(e10, t10) {
    var r10 = e10.parser, a2 = t4(t10[0], "color-token").color, n2 = t10[1];
    return { type: "color", mode: r10.mode, color: a2, body: tp(n2) };
  }, htmlBuilder: (e10, t10) => e5(tb(e10.body, t10.withColor(e10.color), false)), mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mstyle", tD(e10.body, t10.withColor(e10.color)));
    return r10.setAttribute("mathcolor", e10.color), r10;
  } }), tm({ type: "color", names: ["\\color"], numArgs: 1, allowedInText: true, argTypes: ["color"], handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.breakOnTokenText, n2 = t4(t10[0], "color-token").color;
    r10.gullet.macros.set("\\current@color", n2);
    var i2 = r10.parseExpression(true, a2);
    return { type: "color", mode: r10.mode, color: n2, body: i2 };
  } }), tm({ type: "cr", names: ["\\\\"], numArgs: 0, numOptionalArgs: 0, allowedInText: true, handler(e10) {
    var t10 = e10.parser, r10 = "[" === t10.gullet.future().text ? t10.parseSizeGroup(true) : null, a2 = !t10.settings.displayMode || !eY({ strict: t10.settings.strict, errorCode: "newLineInDisplayMode", errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode", report: false });
    return { type: "cr", mode: t10.mode, newLine: a2, size: r10 && t4(r10, "size").value };
  }, htmlBuilder(e10, t10) {
    var r10 = eQ(["mspace"], [], t10);
    return e10.newLine && (r10.classes.push("katex-newline"), e10.size && (r10.style.marginTop = O(R(e10.size, t10)))), r10;
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mspace");
    return e10.newLine && (r10.setAttribute("linebreak", "newline"), e10.size && r10.setAttribute("height", O(R(e10.size, t10)))), r10;
  } });
  var ri = { "\\global": "\\global", "\\long": "\\\\globallong", "\\\\globallong": "\\\\globallong", "\\def": "\\gdef", "\\gdef": "\\gdef", "\\edef": "\\xdef", "\\xdef": "\\xdef", "\\let": "\\\\globallet", "\\futurelet": "\\\\globalfuture" }, rs = (e10) => {
    var r10 = e10.text;
    if (/^(?:[\\{}$&#^_]|EOF)$/.test(r10)) throw new t("Expected a control sequence", e10);
    return r10;
  }, ro = (e10, t10, r10, a2) => {
    var n2 = e10.gullet.macros.get(r10.text);
    null == n2 && (r10.noexpand = true, n2 = { tokens: [r10], numArgs: 0, unexpandable: !e10.gullet.isExpandable(r10.text) }), e10.gullet.macros.set(t10, n2, a2);
  };
  tm({ type: "internal", names: ["\\global", "\\long", "\\\\globallong"], numArgs: 0, allowedInText: true, handler(e10) {
    var r10 = e10.parser, a2 = e10.funcName;
    r10.consumeSpaces();
    var n2 = r10.fetch();
    if (ri[n2.text]) return ("\\global" === a2 || "\\\\globallong" === a2) && (n2.text = ri[n2.text]), t4(r10.parseFunction(), "internal");
    throw new t("Invalid token after macro prefix", n2);
  } }), tm({ type: "internal", names: ["\\def", "\\gdef", "\\edef", "\\xdef"], numArgs: 0, allowedInText: true, primitive: true, handler(e10) {
    var r10, a2 = e10.parser, n2 = e10.funcName, i2 = a2.gullet.popToken(), s2 = i2.text;
    if (/^(?:[\\{}$&#^_]|EOF)$/.test(s2)) throw new t("Expected a control sequence", i2);
    for (var o2 = 0, l2 = [[]]; "{" !== a2.gullet.future().text; ) if ("#" === (i2 = a2.gullet.popToken()).text) {
      if ("{" === a2.gullet.future().text) {
        r10 = a2.gullet.future(), l2[o2].push("{");
        break;
      }
      if (i2 = a2.gullet.popToken(), !/^[1-9]$/.test(i2.text)) throw new t('Invalid argument number "' + i2.text + '"');
      if (parseInt(i2.text) !== o2 + 1) throw new t('Argument number "' + i2.text + '" out of order');
      o2++, l2.push([]);
    } else if ("EOF" === i2.text) throw new t("Expected a macro definition");
    else l2[o2].push(i2.text);
    var h2 = a2.gullet.consumeArg().tokens;
    return r10 && h2.unshift(r10), ("\\edef" === n2 || "\\xdef" === n2) && (h2 = a2.gullet.expandTokens(h2)).reverse(), a2.gullet.macros.set(s2, { tokens: h2, numArgs: o2, delimiters: l2 }, n2 === ri[n2]), { type: "internal", mode: a2.mode };
  } }), tm({ type: "internal", names: ["\\let", "\\\\globallet"], numArgs: 0, allowedInText: true, primitive: true, handler(e10) {
    var t10, r10 = e10.parser, a2 = e10.funcName, n2 = rs(r10.gullet.popToken());
    r10.gullet.consumeSpaces();
    var i2 = ("=" === (t10 = r10.gullet.popToken()).text && " " === (t10 = r10.gullet.popToken()).text && (t10 = r10.gullet.popToken()), t10);
    return ro(r10, n2, i2, "\\\\globallet" === a2), { type: "internal", mode: r10.mode };
  } }), tm({ type: "internal", names: ["\\futurelet", "\\\\globalfuture"], numArgs: 0, allowedInText: true, primitive: true, handler(e10) {
    var t10 = e10.parser, r10 = e10.funcName, a2 = rs(t10.gullet.popToken()), n2 = t10.gullet.popToken(), i2 = t10.gullet.popToken();
    return ro(t10, a2, i2, "\\\\globalfuture" === r10), t10.gullet.pushToken(i2), t10.gullet.pushToken(n2), { type: "internal", mode: t10.mode };
  } });
  var rl = function(e10, t10, r10) {
    var a2 = Q(et.math[e10] && et.math[e10].replace || e10, t10, r10);
    if (!a2) throw Error("Unsupported symbol " + e10 + " and font size " + t10 + ".");
    return a2;
  }, rh = function(e10, t10, r10, a2) {
    var n2 = r10.havingBaseStyle(t10), i2 = eQ(a2.concat(n2.sizingClasses(r10)), [e10], r10), s2 = n2.sizeMultiplier / r10.sizeMultiplier;
    return i2.height *= s2, i2.depth *= s2, i2.maxFontSize = n2.sizeMultiplier, i2;
  }, rm = function(e10, t10, r10) {
    var a2 = t10.havingBaseStyle(r10), n2 = (1 - t10.sizeMultiplier / a2.sizeMultiplier) * t10.fontMetrics().axisHeight;
    e10.classes.push("delimcenter"), e10.style.top = O(n2), e10.height -= n2, e10.depth += n2;
  }, rc = function(e10, t10, r10, a2, n2, i2) {
    var s2 = rh(e_(e10, "Main-Regular", n2, a2), t10, a2, i2);
    return r10 && rm(s2, a2, t10), s2;
  }, ru = function(e10, t10, r10, a2, n2, i2) {
    var s2 = e_(e10, "Size" + t10 + "-Regular", n2, a2), o2 = rh(eQ(["delimsizing", "size" + t10], [s2], a2), w.TEXT, a2, i2);
    return r10 && rm(o2, a2, w.TEXT), o2;
  }, rp = function(e10, t10, r10, a2) {
    return { type: "elem", elem: eQ(["delimsizinginner", "Size1-Regular" === t10 ? "delim-size1" : "delim-size4"], [eQ([], [e_(e10, t10, r10, a2)])]) };
  }, rd = function(e10, t10, r10) {
    var a2 = $["Size4-Regular"][e10.charCodeAt(0)] ? $["Size4-Regular"][e10.charCodeAt(0)][4] : $["Size1-Regular"][e10.charCodeAt(0)][4], n2 = e0([], [new X([new _("inner", A(e10, Math.round(1e3 * t10)))], { width: O(a2), height: O(t10), style: "width:" + O(a2), viewBox: "0 0 " + 1e3 * a2 + " " + Math.round(1e3 * t10), preserveAspectRatio: "xMinYMin" })], r10);
    return n2.height = t10, n2.style.height = O(t10), n2.style.width = O(a2), { type: "elem", elem: n2 };
  }, rg = { type: "kern", size: -8e-3 }, rf = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), rv = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), rb = function(e10, t10, r10, a2, n2, i2) {
    var s2, o2, l2, h2, m2 = "", c2 = 0;
    s2 = l2 = h2 = e10, o2 = null;
    var u2 = "Size1-Regular";
    "\\uparrow" === e10 ? l2 = h2 = "\u23D0" : "\\Uparrow" === e10 ? l2 = h2 = "\u2016" : "\\downarrow" === e10 ? s2 = l2 = "\u23D0" : "\\Downarrow" === e10 ? s2 = l2 = "\u2016" : "\\updownarrow" === e10 ? (s2 = "\\uparrow", l2 = "\u23D0", h2 = "\\downarrow") : "\\Updownarrow" === e10 ? (s2 = "\\Uparrow", l2 = "\u2016", h2 = "\\Downarrow") : rf.has(e10) ? (l2 = "\u2223", m2 = "vert", c2 = 333) : rv.has(e10) ? (l2 = "\u2225", m2 = "doublevert", c2 = 556) : "[" === e10 || "\\lbrack" === e10 ? (s2 = "\u23A1", l2 = "\u23A2", h2 = "\u23A3", u2 = "Size4-Regular", m2 = "lbrack", c2 = 667) : "]" === e10 || "\\rbrack" === e10 ? (s2 = "\u23A4", l2 = "\u23A5", h2 = "\u23A6", u2 = "Size4-Regular", m2 = "rbrack", c2 = 667) : "\\lfloor" === e10 || "\u230A" === e10 ? (l2 = s2 = "\u23A2", h2 = "\u23A3", u2 = "Size4-Regular", m2 = "lfloor", c2 = 667) : "\\lceil" === e10 || "\u2308" === e10 ? (s2 = "\u23A1", l2 = h2 = "\u23A2", u2 = "Size4-Regular", m2 = "lceil", c2 = 667) : "\\rfloor" === e10 || "\u230B" === e10 ? (l2 = s2 = "\u23A5", h2 = "\u23A6", u2 = "Size4-Regular", m2 = "rfloor", c2 = 667) : "\\rceil" === e10 || "\u2309" === e10 ? (s2 = "\u23A4", l2 = h2 = "\u23A5", u2 = "Size4-Regular", m2 = "rceil", c2 = 667) : "(" === e10 || "\\lparen" === e10 ? (s2 = "\u239B", l2 = "\u239C", h2 = "\u239D", u2 = "Size4-Regular", m2 = "lparen", c2 = 875) : ")" === e10 || "\\rparen" === e10 ? (s2 = "\u239E", l2 = "\u239F", h2 = "\u23A0", u2 = "Size4-Regular", m2 = "rparen", c2 = 875) : "\\{" === e10 || "\\lbrace" === e10 ? (s2 = "\u23A7", o2 = "\u23A8", h2 = "\u23A9", l2 = "\u23AA", u2 = "Size4-Regular") : "\\}" === e10 || "\\rbrace" === e10 ? (s2 = "\u23AB", o2 = "\u23AC", h2 = "\u23AD", l2 = "\u23AA", u2 = "Size4-Regular") : "\\lgroup" === e10 || "\u27EE" === e10 ? (s2 = "\u23A7", h2 = "\u23A9", l2 = "\u23AA", u2 = "Size4-Regular") : "\\rgroup" === e10 || "\u27EF" === e10 ? (s2 = "\u23AB", h2 = "\u23AD", l2 = "\u23AA", u2 = "Size4-Regular") : "\\lmoustache" === e10 || "\u23B0" === e10 ? (s2 = "\u23A7", h2 = "\u23AD", l2 = "\u23AA", u2 = "Size4-Regular") : ("\\rmoustache" === e10 || "\u23B1" === e10) && (s2 = "\u23AB", h2 = "\u23A9", l2 = "\u23AA", u2 = "Size4-Regular");
    var p2 = rl(s2, u2, n2), d2 = p2.height + p2.depth, g2 = rl(l2, u2, n2), f2 = g2.height + g2.depth, v2 = rl(h2, u2, n2), b2 = v2.height + v2.depth, y2 = 0, x2 = 1;
    if (null !== o2) {
      var k2 = rl(o2, u2, n2);
      y2 = k2.height + k2.depth, x2 = 2;
    }
    var z2 = d2 + b2 + y2, S2 = Math.max(0, Math.ceil((t10 - z2) / (x2 * f2))), M2 = z2 + S2 * x2 * f2, A2 = a2.fontMetrics().axisHeight;
    r10 && (A2 *= a2.sizeMultiplier);
    var T2 = M2 / 2 - A2, q2 = [];
    if (m2.length > 0) {
      var B2 = Math.round(1e3 * M2), I2 = C(m2, Math.round(1e3 * (M2 - d2 - b2))), H2 = new _(m2, I2), R2 = O(c2 / 1e3), E2 = O(B2 / 1e3), N2 = e0([], [new X([H2], { width: R2, height: E2, viewBox: "0 0 " + c2 + " " + B2 })], a2);
      N2.height = B2 / 1e3, N2.style.width = R2, N2.style.height = E2, q2.push({ type: "elem", elem: N2 });
    } else {
      if (q2.push(rp(h2, u2, n2, a2)), q2.push(rg), null === o2) q2.push(rd(l2, M2 - d2 - b2 + 0.016, a2));
      else {
        var D2 = (M2 - d2 - b2 - y2) / 2 + 0.016;
        q2.push(rd(l2, D2, a2)), q2.push(rg), q2.push(rp(o2, u2, n2, a2)), q2.push(rg), q2.push(rd(l2, D2, a2));
      }
      q2.push(rg), q2.push(rp(s2, u2, n2, a2));
    }
    var F2 = a2.havingBaseStyle(w.TEXT);
    return rh(eQ(["delimsizing", "mult"], [e3({ positionType: "bottom", positionData: T2, children: q2 })], F2), w.TEXT, a2, i2);
  }, ry = function(e10, t10, r10, a2, n2) {
    var i2 = M(e10, a2, r10);
    return e0(["hide-tail"], [new X([new _(e10, i2)], { width: "400em", height: O(t10), viewBox: "0 0 400000 " + r10, preserveAspectRatio: "xMinYMin slice" })], n2);
  }, rx = function(e10, t10) {
    var r10, a2, n2, i2, s2, o2 = t10.havingBaseSizing(), l2 = rB("\\surd", e10 * o2.sizeMultiplier, rC, o2), h2 = o2.sizeMultiplier, m2 = Math.max(0, t10.minRuleThickness - t10.fontMetrics().sqrtRuleThickness);
    return "small" === l2.type ? (i2 = 1e3 + 1e3 * m2 + 80, e10 < 1 ? h2 = 1 : e10 < 1.4 && (h2 = 0.7), a2 = (1 + m2 + 0.08) / h2, n2 = (1 + m2) / h2, (r10 = ry("sqrtMain", a2, i2, m2, t10)).style.minWidth = "0.853em", s2 = 0.833 / h2) : "large" === l2.type ? (i2 = 1080 * rS[l2.size], n2 = (rS[l2.size] + m2) / h2, a2 = (rS[l2.size] + m2 + 0.08) / h2, (r10 = ry("sqrtSize" + l2.size, a2, i2, m2, t10)).style.minWidth = "1.02em", s2 = 1 / h2) : (a2 = e10 + m2 + 0.08, n2 = e10 + m2, (r10 = ry("sqrtTall", a2, i2 = Math.floor(1e3 * e10 + m2) + 80, m2, t10)).style.minWidth = "0.742em", s2 = 1.056), r10.height = n2, r10.style.height = O(a2), { span: r10, advanceWidth: s2, ruleWidth: (t10.fontMetrics().sqrtRuleThickness + m2) * h2 };
  }, rw = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), rk = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), rz = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), rS = [0, 1.2, 1.8, 2.4, 3], rM = function(e10, r10, a2, n2, i2) {
    if ("<" === e10 || "\\lt" === e10 || "\u27E8" === e10 ? e10 = "\\langle" : (">" === e10 || "\\gt" === e10 || "\u27E9" === e10) && (e10 = "\\rangle"), rw.has(e10) || rz.has(e10)) return ru(e10, r10, false, a2, n2, i2);
    if (rk.has(e10)) return rb(e10, rS[r10], false, a2, n2, i2);
    throw new t("Illegal delimiter: '" + e10 + "'");
  }, rA = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }], rT = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "stack" }], rC = [{ type: "small", style: w.SCRIPTSCRIPT }, { type: "small", style: w.SCRIPT }, { type: "small", style: w.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }, { type: "stack" }], rq = function(e10) {
    if ("small" === e10.type) return "Main-Regular";
    if ("large" === e10.type) return "Size" + e10.size + "-Regular";
    if ("stack" === e10.type) return "Size4-Regular";
    throw Error("Add support for delim type '" + e10.type + "' here.");
  }, rB = function(e10, t10, r10, a2) {
    for (var n2 = Math.min(2, 3 - a2.style.size), i2 = n2; i2 < r10.length; i2++) {
      var s2 = r10[i2];
      if ("stack" === s2.type) break;
      var o2 = rl(e10, rq(s2), "math"), l2 = o2.height + o2.depth;
      if ("small" === s2.type && (l2 *= a2.havingBaseStyle(s2.style).sizeMultiplier), l2 > t10) return s2;
    }
    return r10[r10.length - 1];
  }, rI = function(e10, t10, r10, a2, n2, i2) {
    "<" === e10 || "\\lt" === e10 || "\u27E8" === e10 ? e10 = "\\langle" : (">" === e10 || "\\gt" === e10 || "\u27E9" === e10) && (e10 = "\\rangle");
    var s2 = rz.has(e10) ? rA : rw.has(e10) ? rC : rT, o2 = rB(e10, t10, s2, a2);
    return "small" === o2.type ? rc(e10, o2.style, r10, a2, n2, i2) : "large" === o2.type ? ru(e10, o2.size, r10, a2, n2, i2) : rb(e10, t10, r10, a2, n2, i2);
  }, rH = function(e10, t10, r10, a2, n2, i2) {
    var s2 = a2.fontMetrics().axisHeight * a2.sizeMultiplier, o2 = 5 / a2.fontMetrics().ptPerEm, l2 = Math.max(t10 - s2, r10 + s2);
    return rI(e10, Math.max(l2 / 500 * 901, 2 * l2 - o2), true, a2, n2, i2);
  }, rR = { "\\bigl": { mclass: "mopen", size: 1 }, "\\Bigl": { mclass: "mopen", size: 2 }, "\\biggl": { mclass: "mopen", size: 3 }, "\\Biggl": { mclass: "mopen", size: 4 }, "\\bigr": { mclass: "mclose", size: 1 }, "\\Bigr": { mclass: "mclose", size: 2 }, "\\biggr": { mclass: "mclose", size: 3 }, "\\Biggr": { mclass: "mclose", size: 4 }, "\\bigm": { mclass: "mrel", size: 1 }, "\\Bigm": { mclass: "mrel", size: 2 }, "\\biggm": { mclass: "mrel", size: 3 }, "\\Biggm": { mclass: "mrel", size: 4 }, "\\big": { mclass: "mord", size: 1 }, "\\Big": { mclass: "mord", size: 2 }, "\\bigg": { mclass: "mord", size: 3 }, "\\Bigg": { mclass: "mord", size: 4 } }, rO = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
  function rE(e10) {
    return "isMiddle" in e10;
  }
  function rN(e10, r10) {
    var a2 = t6(e10);
    if (a2 && rO.has(a2.text)) return a2;
    if (a2) throw new t("Invalid delimiter '" + a2.text + "' after '" + r10.funcName + "'", e10);
    throw new t("Invalid delimiter type '" + e10.type + "'", e10);
  }
  function rD(e10) {
    if (!e10.body) throw Error("Bug: The leftright ParseNode wasn't fully parsed.");
  }
  tm({ type: "delimsizing", names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"], numArgs: 1, argTypes: ["primitive"], handler: (e10, t10) => {
    var r10 = rN(tu(t10[0]), e10);
    return { type: "delimsizing", mode: e10.parser.mode, size: rR[e10.funcName].size, mclass: rR[e10.funcName].mclass, delim: r10.text };
  }, htmlBuilder: (e10, t10) => "." === e10.delim ? eQ([e10.mclass]) : rM(e10.delim, e10.size, t10, e10.mode, [e10.mclass]), mathmlBuilder: (e10) => {
    var t10 = [];
    "." !== e10.delim && t10.push(tH(e10.delim, e10.mode));
    var r10 = new tT("mo", t10);
    "mopen" === e10.mclass || "mclose" === e10.mclass ? r10.setAttribute("fence", "true") : r10.setAttribute("fence", "false"), r10.setAttribute("stretchy", "true");
    var a2 = O(rS[e10.size]);
    return r10.setAttribute("minsize", a2), r10.setAttribute("maxsize", a2), r10;
  } }), tm({ type: "leftright-right", names: ["\\right"], numArgs: 1, primitive: true, handler: (e10, r10) => {
    var a2 = e10.parser.gullet.macros.get("\\current@color");
    if (a2 && "string" != typeof a2) throw new t("\\current@color set to non-string in \\right");
    return { type: "leftright-right", mode: e10.parser.mode, delim: rN(r10[0], e10).text, color: a2 };
  } }), tm({ type: "leftright", names: ["\\left"], numArgs: 1, primitive: true, handler: (e10, t10) => {
    var r10 = rN(t10[0], e10), a2 = e10.parser;
    ++a2.leftrightDepth;
    var n2 = a2.parseExpression(false);
    --a2.leftrightDepth, a2.expect("\\right", false);
    var i2 = t4(a2.parseFunction(), "leftright-right");
    return { type: "leftright", mode: a2.mode, body: n2, left: r10.text, right: i2.delim, rightColor: i2.color };
  }, htmlBuilder: (e10, t10) => {
    rD(e10);
    for (var r10, a2, n2 = tb(e10.body, t10, true, ["mopen", "mclose"]), i2 = 0, s2 = 0, o2 = false, l2 = 0; l2 < n2.length; l2++) rE(n2[l2]) ? o2 = true : (i2 = Math.max(n2[l2].height, i2), s2 = Math.max(n2[l2].depth, s2));
    if (i2 *= t10.sizeMultiplier, s2 *= t10.sizeMultiplier, r10 = "." === e10.left ? tz(t10, ["mopen"]) : rH(e10.left, i2, s2, t10, e10.mode, ["mopen"]), n2.unshift(r10), o2) for (var h2 = 1; h2 < n2.length; h2++) {
      var m2 = n2[h2];
      if (rE(m2)) {
        var c2 = m2.isMiddle;
        n2[h2] = rH(c2.delim, i2, s2, c2.options, e10.mode, []);
      }
    }
    if ("." === e10.right) a2 = tz(t10, ["mclose"]);
    else {
      var u2 = e10.rightColor ? t10.withColor(e10.rightColor) : t10;
      a2 = rH(e10.right, i2, s2, u2, e10.mode, ["mclose"]);
    }
    return n2.push(a2), eQ(["minner"], n2, t10);
  }, mathmlBuilder: (e10, t10) => {
    rD(e10);
    var r10 = tD(e10.body, t10);
    if ("." !== e10.left) {
      var a2 = new tT("mo", [tH(e10.left, e10.mode)]);
      a2.setAttribute("fence", "true"), r10.unshift(a2);
    }
    if ("." !== e10.right) {
      var n2 = new tT("mo", [tH(e10.right, e10.mode)]);
      n2.setAttribute("fence", "true"), e10.rightColor && n2.setAttribute("mathcolor", e10.rightColor), r10.push(n2);
    }
    return tR(r10);
  } }), tm({ type: "middle", names: ["\\middle"], numArgs: 1, primitive: true, handler: (e10, r10) => {
    var a2 = rN(r10[0], e10);
    if (!e10.parser.leftrightDepth) throw new t("\\middle without preceding \\left", a2);
    return { type: "middle", mode: e10.parser.mode, delim: a2.text };
  }, htmlBuilder: (e10, t10) => {
    var r10;
    return "." === e10.delim ? r10 = tz(t10, []) : (r10 = rM(e10.delim, 1, t10, e10.mode, [])).isMiddle = { delim: e10.delim, options: t10 }, r10;
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mo", ["\\vert" === e10.delim || "|" === e10.delim ? tH("|", "text") : tH(e10.delim, e10.mode)]);
    return r10.setAttribute("fence", "true"), r10.setAttribute("lspace", "0.05em"), r10.setAttribute("rspace", "0.05em"), r10;
  } }), tm({ type: "enclose", names: ["\\colorbox"], numArgs: 2, allowedInText: true, argTypes: ["color", "hbox"], handler(e10, t10, r10) {
    var a2 = e10.parser, n2 = e10.funcName, i2 = t4(t10[0], "color-token").color, s2 = t10[1];
    return { type: "enclose", mode: a2.mode, label: n2, backgroundColor: i2, body: s2 };
  }, htmlBuilder: (e10, t10) => {
    var r10, a2 = e6(tS(e10.body, t10), t10), n2 = e10.label.slice(1), i2 = t10.sizeMultiplier, s2 = m(e10.body);
    if ("sout" === n2) (u2 = eQ(["katex-stretchy", "katex-sout"])).height = t10.fontMetrics().defaultRuleThickness / i2, p2 = -0.5 * t10.fontMetrics().xHeight;
    else if ("phase" === n2) {
      var o2 = R({ number: 0.6, unit: "pt" }, t10), l2 = R({ number: 0.35, unit: "ex" }, t10);
      i2 /= t10.havingBaseSizing().sizeMultiplier;
      var h2 = a2.height + a2.depth + o2 + l2;
      a2.style.paddingLeft = O(h2 / 2 + o2);
      var c2 = Math.floor(1e3 * h2 * i2);
      (u2 = e0(["hide-tail"], [new X([new _("phase", "M400000 " + c2 + " H0 L" + c2 / 2 + " 0 l65 45 L145 " + (c2 - 80) + " H400000z")], { width: "400em", height: O(c2 / 1e3), viewBox: "0 0 400000 " + c2, preserveAspectRatio: "xMinYMin slice" })], t10)).style.height = O(h2), p2 = a2.depth + o2 + l2;
    } else {
      /cancel/.test(n2) ? s2 || a2.classes.push("cancel-pad") : "angl" === n2 ? a2.classes.push("anglpad") : a2.classes.push("boxpad");
      var u2, p2, d2, g2, f2 = 0;
      /box/.test(n2) ? (f2 = Math.max(t10.fontMetrics().fboxrule, t10.minRuleThickness), g2 = d2 = t10.fontMetrics().fboxsep + ("colorbox" === n2 ? 0 : f2)) : "angl" === n2 ? (d2 = 4 * (f2 = Math.max(t10.fontMetrics().defaultRuleThickness, t10.minRuleThickness)), g2 = Math.max(0, 0.25 - a2.depth)) : g2 = d2 = 0.2 * !!s2, u2 = tQ(a2, n2, d2, g2, t10), /fbox|boxed|fcolorbox/.test(n2) ? (u2.style.borderStyle = "solid", u2.style.borderWidth = O(f2)) : "angl" === n2 && 0.049 !== f2 && (u2.style.borderTopWidth = O(f2), u2.style.borderRightWidth = O(f2)), p2 = a2.depth + g2, e10.backgroundColor && (u2.style.backgroundColor = e10.backgroundColor, e10.borderColor && (u2.style.borderColor = e10.borderColor));
    }
    return (r10 = e10.backgroundColor ? e3({ positionType: "individualShift", children: [{ type: "elem", elem: u2, shift: p2 }, { type: "elem", elem: a2, shift: 0 }] }) : e3({ positionType: "individualShift", children: [{ type: "elem", elem: a2, shift: 0 }, { type: "elem", elem: u2, shift: p2, wrapperClasses: /cancel|phase/.test(n2) ? ["svg-align"] : [] }] }), /cancel/.test(n2) && (r10.height = a2.height, r10.depth = a2.depth), /cancel/.test(n2) && !s2) ? eQ(["mord", "cancel-lap"], [r10], t10) : eQ(["mord"], [r10], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10, a2 = new tT(e10.label.includes("colorbox") ? "mpadded" : "menclose", [tL(e10.body, t10)]);
    switch (e10.label) {
      case "\\cancel":
        a2.setAttribute("notation", "updiagonalstrike");
        break;
      case "\\bcancel":
        a2.setAttribute("notation", "downdiagonalstrike");
        break;
      case "\\phase":
        a2.setAttribute("notation", "phasorangle");
        break;
      case "\\sout":
        a2.setAttribute("notation", "horizontalstrike");
        break;
      case "\\fbox":
        a2.setAttribute("notation", "box");
        break;
      case "\\angl":
        a2.setAttribute("notation", "actuarial");
        break;
      case "\\fcolorbox":
      case "\\colorbox":
        if (r10 = t10.fontMetrics().fboxsep * t10.fontMetrics().ptPerEm, a2.setAttribute("width", "+" + 2 * r10 + "pt"), a2.setAttribute("height", "+" + 2 * r10 + "pt"), a2.setAttribute("lspace", r10 + "pt"), a2.setAttribute("voffset", r10 + "pt"), "\\fcolorbox" === e10.label) {
          var n2 = Math.max(t10.fontMetrics().fboxrule, t10.minRuleThickness);
          a2.setAttribute("style", "border: " + O(n2) + " solid " + e10.borderColor);
        }
        break;
      case "\\xcancel":
        a2.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
    }
    return e10.backgroundColor && a2.setAttribute("mathbackground", e10.backgroundColor), a2;
  } }), tm({ type: "enclose", names: ["\\fcolorbox"], numArgs: 3, allowedInText: true, argTypes: ["color", "color", "hbox"], handler(e10, t10, r10) {
    var a2 = e10.parser, n2 = e10.funcName, i2 = t4(t10[0], "color-token").color, s2 = t4(t10[1], "color-token").color, o2 = t10[2];
    return { type: "enclose", mode: a2.mode, label: n2, backgroundColor: s2, borderColor: i2, body: o2 };
  } }), tm({ type: "enclose", names: ["\\fbox"], numArgs: 1, argTypes: ["hbox"], allowedInText: true, handler: (e10, t10) => ({ type: "enclose", mode: e10.parser.mode, label: "\\fbox", body: t10[0] }) }), tm({ type: "enclose", names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"], numArgs: 1, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "enclose", mode: r10.mode, label: a2, body: n2 };
  } }), tm({ type: "enclose", names: ["\\sout"], numArgs: 1, allowedInText: true, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName;
    "math" === r10.mode && eY({ strict: r10.settings.strict, errorCode: "mathVsSout", errorMsg: "LaTeX's \\sout works only in text mode", report: true });
    var n2 = t10[0];
    return { type: "enclose", mode: r10.mode, label: a2, body: n2 };
  } }), tm({ type: "enclose", names: ["\\angl"], numArgs: 1, argTypes: ["hbox"], allowedInText: false, handler: (e10, t10) => ({ type: "enclose", mode: e10.parser.mode, label: "\\angl", body: t10[0] }) });
  var rF = {};
  function rL(e10) {
    for (var t10 = e10.type, r10 = e10.names, a2 = e10.props, n2 = e10.handler, i2 = e10.htmlBuilder, s2 = e10.mathmlBuilder, o2 = { type: t10, numArgs: a2.numArgs || 0, allowedInText: false, numOptionalArgs: 0, handler: n2 }, l2 = 0; l2 < r10.length; ++l2) rF[r10[l2]] = o2;
    i2 && (tl[t10] = i2), s2 && (th[t10] = s2);
  }
  var rP = {};
  function rV(e10, t10) {
    rP[e10] = t10;
  }
  class rG {
    constructor(e10, t10, r10) {
      this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e10, this.start = t10, this.end = r10;
    }
    static range(e10, t10) {
      return t10 ? e10 && e10.loc && t10.loc && e10.loc.lexer === t10.loc.lexer ? new rG(e10.loc.lexer, e10.loc.start, t10.loc.end) : null : e10 && e10.loc;
    }
  }
  class rU {
    constructor(e10, t10) {
      this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e10, this.loc = t10;
    }
    range(e10, t10) {
      return new rU(t10, rG.range(this, e10));
    }
  }
  function rj(e10) {
    var t10 = [];
    e10.consumeSpaces();
    var r10 = e10.fetch().text;
    for ("\\relax" === r10 && (e10.consume(), e10.consumeSpaces(), r10 = e10.fetch().text); "\\hline" === r10 || "\\hdashline" === r10; ) e10.consume(), t10.push("\\hdashline" === r10), e10.consumeSpaces(), r10 = e10.fetch().text;
    return t10;
  }
  var rY = (e10) => {
    if (!e10.parser.settings.displayMode) throw new t("{" + e10.envName + "} can be used only in display mode.");
  }, rX = /* @__PURE__ */ new Set(["gather", "gather*"]);
  function r_(e10) {
    if (!e10.includes("ed")) return !e10.includes("*");
  }
  function rW(e10, r10, a2) {
    var n2 = r10.hskipBeforeAndAfter, i2 = r10.addJot, s2 = r10.cols, o2 = r10.arraystretch, l2 = r10.colSeparationType, h2 = r10.autoTag, m2 = r10.singleRow, c2 = r10.emptySingleRow, u2 = r10.maxNumCols, p2 = r10.leqno;
    if (e10.gullet.beginGroup(), m2 || e10.gullet.macros.set("\\cr", "\\\\\\relax"), !o2) {
      var d2 = e10.gullet.expandMacroAsText("\\arraystretch");
      if (null == d2) o2 = 1;
      else if (!(o2 = parseFloat(d2)) || o2 < 0) throw new t("Invalid \\arraystretch: " + d2);
    }
    e10.gullet.beginGroup();
    var g2 = [], f2 = [g2], v2 = [], b2 = [], y2 = null != h2 ? [] : void 0;
    function x2() {
      h2 && e10.gullet.macros.set("\\@eqnsw", "1", true);
    }
    function w2() {
      y2 && (e10.gullet.macros.get("\\df@tag") ? (y2.push(e10.subparse([new rU("\\df@tag")])), e10.gullet.macros.set("\\df@tag", void 0, true)) : y2.push(!!h2 && "1" === e10.gullet.macros.get("\\@eqnsw")));
    }
    for (x2(), b2.push(rj(e10)); ; ) {
      var k2 = e10.parseExpression(false, m2 ? "\\end" : "\\\\");
      e10.gullet.endGroup(), e10.gullet.beginGroup();
      var z2 = { type: "ordgroup", mode: e10.mode, body: k2 };
      a2 && (z2 = { type: "styling", mode: e10.mode, style: a2, resetFont: true, body: [z2] }), g2.push(z2);
      var S2 = e10.fetch().text;
      if ("&" === S2) {
        if (u2 && g2.length === u2) if (m2 || l2) throw new t("Too many tab characters: &", e10.nextToken);
        else eY({ strict: e10.settings.strict, errorCode: "textEnv", errorMsg: "Too few columns specified in the {array} column argument.", report: true });
        e10.consume();
      } else if ("\\end" === S2) {
        w2(), 1 !== g2.length || "styling" !== z2.type || 1 !== z2.body.length || "ordgroup" !== z2.body[0].type || 0 !== z2.body[0].body.length || !(f2.length > 1) && c2 || Array.isArray(null == y2 ? void 0 : y2[y2.length - 1]) || h2 && (null == y2 ? void 0 : y2[y2.length - 1]) === true || f2.pop(), b2.length < f2.length + 1 && b2.push([]);
        break;
      } else if ("\\\\" === S2) {
        e10.consume();
        var M2 = void 0;
        " " !== e10.gullet.future().text && (M2 = e10.parseSizeGroup(true)), v2.push(M2 ? M2.value : null), w2(), b2.push(rj(e10)), g2 = [], f2.push(g2), x2();
      } else throw new t("Expected & or \\\\ or \\cr or \\end", e10.nextToken);
    }
    return e10.gullet.endGroup(), e10.gullet.endGroup(), { type: "array", mode: e10.mode, addJot: i2, arraystretch: o2, body: f2, cols: s2, rowGaps: v2, hskipBeforeAndAfter: n2, hLinesBeforeRow: b2, colSeparationType: l2, tags: y2, leqno: p2 };
  }
  function r$(e10) {
    return "d" === e10.slice(0, 1) ? "display" : "text";
  }
  var rZ = function(e10, r10) {
    var a2 = e10.body.length, n2 = e10.hLinesBeforeRow, i2 = 0, s2 = Array(a2), o2 = [], l2 = Math.max(r10.fontMetrics().arrayRuleWidth, r10.minRuleThickness), h2 = 1 / r10.fontMetrics().ptPerEm, m2 = 5 * h2;
    e10.colSeparationType && "small" === e10.colSeparationType && (m2 = 0.2778 * (r10.havingStyle(w.SCRIPT).sizeMultiplier / r10.sizeMultiplier));
    var c2 = "CD" === e10.colSeparationType ? R({ number: 3, unit: "ex" }, r10) : 12 * h2, u2 = 3 * h2, p2 = e10.arraystretch * c2, d2 = 0.7 * p2, g2 = 0.3 * p2, f2 = 0;
    function v2(e11) {
      for (var t10 = 0; t10 < e11.length; ++t10) t10 > 0 && (f2 += 0.25), o2.push({ pos: f2, isDashed: e11[t10] });
    }
    for (v2(n2[0]), N2 = 0; N2 < e10.body.length; ++N2) {
      var b2 = e10.body[N2], y2 = d2, x2 = g2;
      i2 < b2.length && (i2 = b2.length);
      var k2 = { cells: Array(b2.length), height: 0, depth: 0, pos: 0 };
      for (D2 = 0; D2 < b2.length; ++D2) {
        var z2 = tS(b2[D2], r10);
        x2 < z2.depth && (x2 = z2.depth), y2 < z2.height && (y2 = z2.height), k2.cells[D2] = z2;
      }
      var S2 = e10.rowGaps[N2], M2 = 0;
      S2 && (M2 = R(S2, r10)) > 0 && (x2 < (M2 += g2) && (x2 = M2), M2 = 0), e10.addJot && N2 < e10.body.length - 1 && (x2 += u2), k2.height = y2, k2.depth = x2, k2.pos = f2 += y2, f2 += x2 + M2, s2[N2] = k2, v2(n2[N2 + 1]);
    }
    var A2 = f2 / 2 + r10.fontMetrics().axisHeight, T2 = e10.cols || [], C2 = [], q2 = [];
    if (e10.tags && e10.tags.some((e11) => e11)) for (N2 = 0; N2 < a2; ++N2) {
      var B2 = s2[N2], I2 = B2.pos - A2, H2 = e10.tags[N2], E2 = void 0;
      (E2 = true === H2 ? eQ(["eqn-num"], [], r10) : false === H2 ? eQ([], [], r10) : eQ([], tb(H2, r10, true), r10)).depth = B2.depth, E2.height = B2.height, q2.push({ type: "elem", elem: E2, shift: I2 });
    }
    for (D2 = 0, L2 = 0; D2 < i2 || L2 < T2.length; ++D2, ++L2) {
      for (var N2, D2, F2, L2, P2, V2, G2, U2, j2, Y2, X2 = T2[L2], _2 = true; (null == (V2 = X2) ? void 0 : V2.type) === "separator"; ) {
        if (_2 || ((F2 = eQ(["arraycolsep"], [])).style.width = O(r10.fontMetrics().doubleRuleSep), C2.push(F2)), "|" === X2.separator || ":" === X2.separator) {
          var W2 = "|" === X2.separator ? "solid" : "dashed", $2 = eQ(["vertical-separator"], [], r10);
          $2.style.height = O(f2), $2.style.borderRightWidth = O(l2), $2.style.borderRightStyle = W2, $2.style.margin = "0 " + O(-l2 / 2);
          var Z2 = f2 - A2;
          Z2 && ($2.style.verticalAlign = O(-Z2)), C2.push($2);
        } else throw new t("Invalid separator type: " + X2.separator);
        X2 = T2[++L2], _2 = false;
      }
      if (!(D2 >= i2)) {
        var K2 = void 0;
        (D2 > 0 || e10.hskipBeforeAndAfter) && 0 !== (K2 = null != (G2 = null == (U2 = X2) ? void 0 : U2.pregap) ? G2 : m2) && ((F2 = eQ(["arraycolsep"], [])).style.width = O(K2), C2.push(F2));
        var J2 = [];
        for (N2 = 0; N2 < a2; ++N2) {
          var Q2 = s2[N2], ee2 = Q2.cells[D2];
          if (ee2) {
            var et2 = Q2.pos - A2;
            ee2.depth = Q2.depth, ee2.height = Q2.height, J2.push({ type: "elem", elem: ee2, shift: et2 });
          }
        }
        var er2 = e3({ positionType: "individualShift", children: J2 }), ea2 = eQ(["col-align-" + ((null == (P2 = X2) ? void 0 : P2.align) || "c")], [er2]);
        C2.push(ea2), (D2 < i2 - 1 || e10.hskipBeforeAndAfter) && 0 !== (K2 = null != (j2 = null == (Y2 = X2) ? void 0 : Y2.postgap) ? j2 : m2) && ((F2 = eQ(["arraycolsep"], [])).style.width = O(K2), C2.push(F2));
      }
    }
    var en2 = eQ(["mtable"], C2);
    if (o2.length > 0) {
      for (var ei2 = e1("katex-hline", r10, l2), es2 = e1("katex-hdashline", r10, l2), eo2 = [{ type: "elem", elem: en2, shift: 0 }]; o2.length > 0; ) {
        var el2 = o2.pop(), eh2 = el2.pos - A2;
        el2.isDashed ? eo2.push({ type: "elem", elem: es2, shift: eh2 }) : eo2.push({ type: "elem", elem: ei2, shift: eh2 });
      }
      en2 = e3({ positionType: "individualShift", children: eo2 });
    }
    return 0 === q2.length ? eQ(["mord"], [en2], r10) : e5([en2, eQ(["katex-tag"], [e3({ positionType: "individualShift", children: q2 })], r10)]);
  }, rK = { c: "center ", l: "left ", r: "right " }, rJ = function(e10, t10) {
    for (var r10 = [], a2 = new tT("mtd", [], ["mtr-glue"]), n2 = new tT("mtd", [], ["mml-eqn-num"]), i2 = 0; i2 < e10.body.length; i2++) {
      for (var s2 = e10.body[i2], o2 = [], l2 = 0; l2 < s2.length; l2++) o2.push(new tT("mtd", [tL(s2[l2], t10)]));
      e10.tags && e10.tags[i2] && (o2.unshift(a2), o2.push(a2), e10.leqno ? o2.unshift(n2) : o2.push(n2)), r10.push(new tT("mtr", o2));
    }
    var h2 = new tT("mtable", r10), m2 = 0.5 === e10.arraystretch ? 0.1 : 0.16 + e10.arraystretch - 1 + 0.09 * !!e10.addJot;
    h2.setAttribute("rowspacing", O(m2));
    var c2 = "", u2 = "";
    if (e10.cols && e10.cols.length > 0) {
      var p2 = e10.cols, d2 = "", g2 = false, f2 = 0, v2 = p2.length;
      "separator" === p2[0].type && (c2 += "top ", f2 = 1), "separator" === p2[p2.length - 1].type && (c2 += "bottom ", v2 -= 1);
      for (var b2 = f2; b2 < v2; b2++) {
        var y2 = p2[b2];
        "align" === y2.type ? (u2 += rK[y2.align], g2 && (d2 += "none "), g2 = true) : "separator" === y2.type && g2 && (d2 += "|" === y2.separator ? "solid " : "dashed ", g2 = false);
      }
      h2.setAttribute("columnalign", u2.trim()), /[sd]/.test(d2) && h2.setAttribute("columnlines", d2.trim());
    }
    if ("align" === e10.colSeparationType) {
      for (var x2 = e10.cols || [], w2 = "", k2 = 1; k2 < x2.length; k2++) w2 += k2 % 2 ? "0em " : "1em ";
      h2.setAttribute("columnspacing", w2.trim());
    } else "alignat" === e10.colSeparationType || "gather" === e10.colSeparationType ? h2.setAttribute("columnspacing", "0em") : "small" === e10.colSeparationType ? h2.setAttribute("columnspacing", "0.2778em") : "CD" === e10.colSeparationType ? h2.setAttribute("columnspacing", "0.5em") : h2.setAttribute("columnspacing", "1em");
    var z2 = "", S2 = e10.hLinesBeforeRow;
    c2 += (S2[0].length > 0 ? "left " : "") + (S2[S2.length - 1].length > 0 ? "right " : "");
    for (var M2 = 1; M2 < S2.length - 1; M2++) z2 += 0 === S2[M2].length ? "none " : S2[M2][0] ? "dashed " : "solid ";
    return /[sd]/.test(z2) && h2.setAttribute("rowlines", z2.trim()), "" !== c2 && (h2 = new tT("menclose", [h2])).setAttribute("notation", c2.trim()), e10.arraystretch && e10.arraystretch < 1 && (h2 = new tT("mstyle", [h2])).setAttribute("scriptlevel", "1"), h2;
  }, rQ = function(e10, r10) {
    e10.envName.includes("ed") || rY(e10);
    var a2 = [], n2 = "split" === e10.envName, i2 = rW(e10.parser, { cols: a2, addJot: true, autoTag: n2 ? void 0 : r_(e10.envName), emptySingleRow: true, colSeparationType: e10.envName.includes("at") ? "alignat" : "align", maxNumCols: n2 ? 2 : void 0, leqno: e10.parser.settings.leqno }, "display"), s2 = 0, o2 = 0, l2 = { type: "ordgroup", mode: e10.mode, body: [] };
    if (r10[0] && "ordgroup" === r10[0].type) {
      var h2 = "Number of columns should be a positive integer", m2 = t7(r10[0], h2);
      if (!/^[0-9]+$/.test(m2) || 1 > Number(m2)) throw new t(h2, r10[0]);
      o2 = 2 * (s2 = Number(m2));
    }
    var c2 = !o2;
    i2.body.forEach(function(e11) {
      for (var r11 = 1; r11 < e11.length; r11 += 2) {
        var a3 = t4(e11[r11], "styling");
        t4(a3.body[0], "ordgroup").body.unshift(l2);
      }
      if (c2) o2 < e11.length && (o2 = e11.length);
      else {
        var n3 = e11.length / 2;
        if (s2 < n3) throw new t("Too many math in a row: expected " + s2 + ", but got " + n3, e11[0]);
      }
    });
    for (var u2 = 0; u2 < o2; ++u2) {
      var p2 = "r", d2 = 0;
      u2 % 2 == 1 ? p2 = "l" : u2 > 0 && c2 && (d2 = 1), a2[u2] = { type: "align", align: p2, pregap: d2, postgap: 0 };
    }
    return i2.colSeparationType = c2 ? "align" : "alignat", i2;
  };
  rL({ type: "array", names: ["array", "darray"], props: { numArgs: 1 }, handler(e10, r10) {
    var a2 = (t6(r10[0]) ? [r10[0]] : t4(r10[0], "ordgroup").body).map(function(e11) {
      var r11 = t5(e11).text;
      if ("lcr".includes(r11)) return { type: "align", align: r11 };
      if ("|" === r11) return { type: "separator", separator: "|" };
      if (":" === r11) return { type: "separator", separator: ":" };
      throw new t("Unknown column alignment: " + r11, e11);
    }), n2 = { cols: a2, hskipBeforeAndAfter: true, maxNumCols: a2.length };
    return rW(e10.parser, n2, r$(e10.envName));
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"], props: { numArgs: 0 }, handler(e10) {
    var r10 = { matrix: null, pmatrix: ["(", ")"], bmatrix: ["[", "]"], Bmatrix: ["\\{", "\\}"], vmatrix: ["|", "|"], Vmatrix: ["\\Vert", "\\Vert"] }[e10.envName.replace("*", "")], a2 = "c", n2 = { hskipBeforeAndAfter: false, cols: [{ type: "align", align: a2 }] };
    if ("*" === e10.envName.charAt(e10.envName.length - 1)) {
      var i2 = e10.parser;
      if (i2.consumeSpaces(), "[" === i2.fetch().text) {
        if (i2.consume(), i2.consumeSpaces(), a2 = i2.fetch().text, !"lcr".includes(a2)) throw new t("Expected l or c or r", i2.nextToken);
        i2.consume(), i2.consumeSpaces(), i2.expect("]"), i2.consume(), n2.cols = [{ type: "align", align: a2 }];
      }
    }
    var s2 = rW(e10.parser, n2, r$(e10.envName)), o2 = Math.max(0, ...s2.body.map((e11) => e11.length));
    return s2.cols = Array(o2).fill({ type: "align", align: a2 }), r10 ? { type: "leftright", mode: e10.mode, body: [s2], left: r10[0], right: r10[1], rightColor: void 0 } : s2;
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["smallmatrix"], props: { numArgs: 0 }, handler(e10) {
    var t10 = rW(e10.parser, { arraystretch: 0.5 }, "script");
    return t10.colSeparationType = "small", t10;
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["subarray"], props: { numArgs: 1 }, handler(e10, r10) {
    var a2 = (t6(r10[0]) ? [r10[0]] : t4(r10[0], "ordgroup").body).map(function(e11) {
      var r11 = t5(e11).text;
      if ("lc".includes(r11)) return { type: "align", align: r11 };
      throw new t("Unknown column alignment: " + r11, e11);
    });
    if (a2.length > 1) throw new t("{subarray} can contain only one column");
    var n2 = rW(e10.parser, { cols: a2, hskipBeforeAndAfter: false, arraystretch: 0.5 }, "script");
    if (n2.body.length > 0 && n2.body[0].length > 1) throw new t("{subarray} can contain only one column");
    return n2;
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["cases", "dcases", "rcases", "drcases"], props: { numArgs: 0 }, handler(e10) {
    var t10 = rW(e10.parser, { arraystretch: 1.2, cols: [{ type: "align", align: "l", pregap: 0, postgap: 1 }, { type: "align", align: "l", pregap: 0, postgap: 0 }] }, r$(e10.envName));
    return { type: "leftright", mode: e10.mode, body: [t10], left: e10.envName.includes("r") ? "." : "\\{", right: e10.envName.includes("r") ? "\\}" : ".", rightColor: void 0 };
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["align", "align*", "aligned", "split"], props: { numArgs: 0 }, handler: rQ, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["gathered", "gather", "gather*"], props: { numArgs: 0 }, handler(e10) {
    rX.has(e10.envName) && rY(e10);
    var t10 = { cols: [{ type: "align", align: "c" }], addJot: true, colSeparationType: "gather", autoTag: r_(e10.envName), emptySingleRow: true, leqno: e10.parser.settings.leqno };
    return rW(e10.parser, t10, "display");
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["alignat", "alignat*", "alignedat"], props: { numArgs: 1 }, handler: rQ, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["equation", "equation*"], props: { numArgs: 0 }, handler(e10) {
    rY(e10);
    var t10 = { autoTag: r_(e10.envName), emptySingleRow: true, singleRow: true, maxNumCols: 1, leqno: e10.parser.settings.leqno };
    return rW(e10.parser, t10, "display");
  }, htmlBuilder: rZ, mathmlBuilder: rJ }), rL({ type: "array", names: ["CD"], props: { numArgs: 0 }, handler: (e10) => (rY(e10), (function(e11) {
    var r10 = [];
    for (e11.gullet.beginGroup(), e11.gullet.macros.set("\\cr", "\\\\\\relax"), e11.gullet.beginGroup(); ; ) {
      r10.push(e11.parseExpression(false, "\\\\")), e11.gullet.endGroup(), e11.gullet.beginGroup();
      var a2 = e11.fetch().text;
      if ("&" === a2 || "\\\\" === a2) e11.consume();
      else if ("\\end" === a2) {
        0 === r10[r10.length - 1].length && r10.pop();
        break;
      } else throw new t("Expected \\\\ or \\cr or \\end", e11.nextToken);
    }
    for (var n2 = [], i2 = [n2], s2 = 0; s2 < r10.length; s2++) {
      for (var o2 = r10[s2], l2 = rr(), h2 = 0; h2 < o2.length; h2++) if (ra(o2[h2])) {
        n2.push(l2);
        var m2 = t5(o2[h2 += 1]).text, c2 = [, ,];
        if (c2[0] = { type: "ordgroup", mode: "math", body: [] }, c2[1] = { type: "ordgroup", mode: "math", body: [] }, "=|.".includes(m2)) ;
        else if ("<>AV".includes(m2)) for (var u2 = 0; u2 < 2; u2++) {
          for (var p2 = true, d2 = h2 + 1; d2 < o2.length; d2++) {
            if (rn(o2[d2], m2)) {
              p2 = false, h2 = d2;
              break;
            }
            if (ra(o2[d2])) throw new t("Missing a " + m2 + " character to complete a CD arrow.", o2[d2]);
            c2[u2].body.push(o2[d2]);
          }
          if (p2) throw new t("Missing a " + m2 + " character to complete a CD arrow.", o2[h2]);
        }
        else throw new t('Expected one of "<>AV=|." after @', o2[h2]);
        var g2 = { type: "styling", body: [(function(e12, t10, r11) {
          var a3 = rt[e12];
          switch (a3) {
            case "\\\\cdrightarrow":
            case "\\\\cdleftarrow":
              return r11.callFunction(a3, [t10[0]], [t10[1]]);
            case "\\uparrow":
            case "\\downarrow":
              var n3 = r11.callFunction("\\\\cdleft", [t10[0]], []), i3 = r11.callFunction("\\Big", [{ type: "atom", text: a3, mode: "math", family: "rel" }], []), s3 = r11.callFunction("\\\\cdright", [t10[1]], []);
              return r11.callFunction("\\\\cdparent", [{ type: "ordgroup", mode: "math", body: [n3, i3, s3] }], []);
            case "\\\\cdlongequal":
              return r11.callFunction("\\\\cdlongequal", [], []);
            case "\\Vert":
              return r11.callFunction("\\Big", [{ type: "textord", text: "\\Vert", mode: "math" }], []);
            default:
              return { type: "textord", text: " ", mode: "math" };
          }
        })(m2, c2, e11)], mode: "math", style: "display", resetFont: true };
        n2.push(g2), l2 = rr();
      } else l2.body.push(o2[h2]);
      s2 % 2 == 0 ? n2.push(l2) : n2.shift(), n2 = [], i2.push(n2);
    }
    e11.gullet.endGroup(), e11.gullet.endGroup();
    var f2 = Array(i2[0].length).fill({ type: "align", align: "c", pregap: 0.25, postgap: 0.25 });
    return { type: "array", mode: "math", body: i2, arraystretch: 1, addJot: true, rowGaps: [null], cols: f2, colSeparationType: "CD", hLinesBeforeRow: Array(i2.length + 1).fill([]) };
  })(e10.parser)), htmlBuilder: rZ, mathmlBuilder: rJ }), rV("\\nonumber", "\\gdef\\@eqnsw{0}"), rV("\\notag", "\\nonumber"), tm({ type: "text", names: ["\\hline", "\\hdashline"], numArgs: 0, allowedInText: true, allowedInMath: true, handler(e10, r10) {
    throw new t(e10.funcName + " valid only within array environment");
  } }), tm({ type: "environment", names: ["\\begin", "\\end"], numArgs: 1, argTypes: ["text"], handler(e10, r10) {
    var a2 = e10.parser, n2 = e10.funcName, i2 = r10[0];
    if ("ordgroup" !== i2.type) throw new t("Invalid environment name", i2);
    var s2 = t7(i2, "Environment name should contain only text characters and spaces", true);
    if ("\\begin" === n2) {
      if (!Object.prototype.hasOwnProperty.call(rF, s2)) throw new t("No such environment: " + s2, i2);
      var o2 = rF[s2], l2 = a2.parseArguments("\\begin{" + s2 + "}", o2), h2 = l2.args, m2 = l2.optArgs, c2 = { mode: a2.mode, envName: s2, parser: a2 }, u2 = o2.handler(c2, h2, m2);
      a2.expect("\\end", false);
      var p2 = a2.nextToken, d2 = t4(a2.parseFunction(), "environment");
      if (d2.name !== s2) throw new t("Mismatch: \\begin{" + s2 + "} matched by \\end{" + d2.name + "}", p2);
      return u2;
    }
    return { type: "environment", mode: a2.mode, name: s2, nameGroup: i2 };
  } });
  var r0 = { "\\Bbb": "\\mathbb", "\\bold": "\\mathbf", "\\frak": "\\mathfrak" };
  tm({ type: "font", names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"], numArgs: 1, allowedInArgument: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName, n2 = tu(t10[0]), i2 = a2 in r0 ? r0[a2] : a2;
    return { type: "font", mode: r10.mode, font: i2.slice(1), body: n2 };
  }, htmlBuilder: (e10, t10) => {
    var r10 = e10.font, a2 = t10.withFont(r10);
    return tS(e10.body, a2);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = e10.font, a2 = t10.withFont(r10);
    return tL(e10.body, a2);
  } }), tm({ type: "mclass", names: ["\\boldsymbol", "\\bm"], numArgs: 1, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t10[0];
    return { type: "mclass", mode: r10.mode, mclass: re(a2), body: [{ type: "font", mode: r10.mode, font: "boldsymbol", body: a2 }], isCharacterBox: m(a2) };
  } }), tm({ type: "font", names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"], numArgs: 0, allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName, n2 = e10.breakOnTokenText, i2 = r10.mode, s2 = r10.parseExpression(true, n2);
    return { type: "font", mode: i2, font: "math" + a2.slice(1), body: { type: "ordgroup", mode: r10.mode, body: s2 } };
  } });
  var r1 = (e10, t10) => t10 ? { type: "styling", mode: e10.mode, style: t10, body: [e10] } : e10;
  tm({ type: "genfrac", names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"], numArgs: 2, allowedInArgument: true, handler: (e10, t10) => {
    var r10, a2 = e10.parser, n2 = e10.funcName, i2 = t10[0], s2 = t10[1], o2 = null, l2 = null;
    switch (n2) {
      case "\\cfrac":
      case "\\dfrac":
      case "\\frac":
      case "\\tfrac":
        r10 = true;
        break;
      case "\\\\atopfrac":
        r10 = false;
        break;
      case "\\dbinom":
      case "\\binom":
      case "\\tbinom":
        r10 = false, o2 = "(", l2 = ")";
        break;
      case "\\\\bracefrac":
        r10 = false, o2 = "\\{", l2 = "\\}";
        break;
      case "\\\\brackfrac":
        r10 = false, o2 = "[", l2 = "]";
        break;
      default:
        throw Error("Unrecognized genfrac command");
    }
    var h2 = "\\cfrac" === n2, m2 = null;
    return h2 || n2.startsWith("\\d") ? m2 = "display" : n2.startsWith("\\t") && (m2 = "text"), r1({ type: "genfrac", mode: a2.mode, numer: i2, denom: s2, continued: h2, hasBarLine: r10, leftDelim: o2, rightDelim: l2, barSize: null }, m2);
  }, htmlBuilder: (e10, t10) => {
    var r10, a2, n2, i2, s2, o2, l2, h2, m2, c2, u2, p2 = t10.style, d2 = p2.fracNum(), g2 = p2.fracDen();
    r10 = t10.havingStyle(d2);
    var f2 = tS(e10.numer, r10, t10);
    if (e10.continued) {
      var v2 = 8.5 / t10.fontMetrics().ptPerEm, b2 = 3.5 / t10.fontMetrics().ptPerEm;
      f2.height = f2.height < v2 ? v2 : f2.height, f2.depth = f2.depth < b2 ? b2 : f2.depth;
    }
    r10 = t10.havingStyle(g2);
    var y2 = tS(e10.denom, r10, t10);
    if (e10.hasBarLine ? (e10.barSize ? (n2 = R(e10.barSize, t10), a2 = e1("frac-line", t10, n2)) : a2 = e1("frac-line", t10), n2 = a2.height, i2 = a2.height) : (a2 = null, n2 = 0, i2 = t10.fontMetrics().defaultRuleThickness), p2.size === w.DISPLAY.size ? (s2 = t10.fontMetrics().num1, o2 = n2 > 0 ? 3 * i2 : 7 * i2, l2 = t10.fontMetrics().denom1) : (n2 > 0 ? (s2 = t10.fontMetrics().num2, o2 = i2) : (s2 = t10.fontMetrics().num3, o2 = 3 * i2), l2 = t10.fontMetrics().denom2), a2) {
      var x2 = t10.fontMetrics().axisHeight;
      s2 - f2.depth - (x2 + 0.5 * n2) < o2 && (s2 += o2 - (s2 - f2.depth - (x2 + 0.5 * n2))), x2 - 0.5 * n2 - (y2.height - l2) < o2 && (l2 += o2 - (x2 - 0.5 * n2 - (y2.height - l2))), h2 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: y2, shift: l2 }, { type: "elem", elem: a2, shift: -(x2 - 0.5 * n2) }, { type: "elem", elem: f2, shift: -s2 }] });
    } else {
      var k2 = s2 - f2.depth - (y2.height - l2);
      k2 < o2 && (s2 += 0.5 * (o2 - k2), l2 += 0.5 * (o2 - k2)), h2 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: y2, shift: l2 }, { type: "elem", elem: f2, shift: -s2 }] });
    }
    return r10 = t10.havingStyle(p2), h2.height *= r10.sizeMultiplier / t10.sizeMultiplier, h2.depth *= r10.sizeMultiplier / t10.sizeMultiplier, m2 = p2.size === w.DISPLAY.size ? t10.fontMetrics().delim1 : p2.size === w.SCRIPTSCRIPT.size ? t10.havingStyle(w.SCRIPT).fontMetrics().delim2 : t10.fontMetrics().delim2, c2 = null == e10.leftDelim ? tz(t10, ["mopen"]) : rI(e10.leftDelim, m2, true, t10.havingStyle(p2), e10.mode, ["mopen"]), u2 = e10.continued ? eQ([]) : null == e10.rightDelim ? tz(t10, ["mclose"]) : rI(e10.rightDelim, m2, true, t10.havingStyle(p2), e10.mode, ["mclose"]), eQ(["mord"].concat(r10.sizingClasses(t10)), [c2, eQ(["mfrac"], [h2]), u2], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mfrac", [tL(e10.numer, t10), tL(e10.denom, t10)]);
    if (e10.hasBarLine) {
      if (e10.barSize) {
        var a2 = R(e10.barSize, t10);
        r10.setAttribute("linethickness", O(a2));
      }
    } else r10.setAttribute("linethickness", "0px");
    if (null != e10.leftDelim || null != e10.rightDelim) {
      var n2 = [];
      if (null != e10.leftDelim) {
        var i2 = new tT("mo", [new tC(e10.leftDelim.replace("\\", ""))]);
        i2.setAttribute("fence", "true"), n2.push(i2);
      }
      if (n2.push(r10), null != e10.rightDelim) {
        var s2 = new tT("mo", [new tC(e10.rightDelim.replace("\\", ""))]);
        s2.setAttribute("fence", "true"), n2.push(s2);
      }
      return tR(n2);
    }
    return r10;
  } }), tm({ type: "infix", names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"], numArgs: 0, infix: true, handler(e10) {
    var t10, r10 = e10.parser, a2 = e10.funcName, n2 = e10.token;
    switch (a2) {
      case "\\over":
        t10 = "\\frac";
        break;
      case "\\choose":
        t10 = "\\binom";
        break;
      case "\\atop":
        t10 = "\\\\atopfrac";
        break;
      case "\\brace":
        t10 = "\\\\bracefrac";
        break;
      case "\\brack":
        t10 = "\\\\brackfrac";
        break;
      default:
        throw Error("Unrecognized infix genfrac command");
    }
    return { type: "infix", mode: r10.mode, replaceWith: t10, token: n2 };
  } });
  var r4 = ["display", "text", "script", "scriptscript"], r5 = function(e10) {
    var t10 = null;
    return e10.length > 0 && (t10 = "." === (t10 = e10) ? null : t10), t10;
  };
  tm({ type: "genfrac", names: ["\\genfrac"], numArgs: 6, allowedInArgument: true, argTypes: ["math", "math", "size", "text", "math", "math"], handler(e10, t10) {
    var r10, a2 = e10.parser, n2 = t10[4], i2 = t10[5], s2 = tu(t10[0]), o2 = "atom" === s2.type && "open" === s2.family ? r5(s2.text) : null, l2 = tu(t10[1]), h2 = "atom" === l2.type && "close" === l2.family ? r5(l2.text) : null, m2 = t4(t10[2], "size"), c2 = null;
    r10 = !!m2.isBlank || (c2 = m2.value).number > 0;
    var u2 = null, p2 = t10[3];
    return "ordgroup" === p2.type ? p2.body.length > 0 && (u2 = r4[Number(t4(p2.body[0], "textord").text)]) : u2 = r4[Number((p2 = t4(p2, "textord")).text)], r1({ type: "genfrac", mode: a2.mode, numer: n2, denom: i2, continued: false, hasBarLine: r10, barSize: c2, leftDelim: o2, rightDelim: h2 }, u2);
  } }), tm({ type: "infix", names: ["\\above"], numArgs: 1, argTypes: ["size"], infix: true, handler(e10, t10) {
    var r10 = e10.parser;
    e10.funcName;
    var a2 = e10.token;
    return { type: "infix", mode: r10.mode, replaceWith: "\\\\abovefrac", size: t4(t10[0], "size").value, token: a2 };
  } }), tm({ type: "genfrac", names: ["\\\\abovefrac"], numArgs: 3, argTypes: ["math", "size", "math"], handler: (e10, t10) => {
    var r10 = e10.parser;
    e10.funcName;
    var a2 = t10[0], n2 = t4(t10[1], "infix").size;
    if (!n2) throw Error("\\\\abovefrac expected size, but got " + String(n2));
    var i2 = t10[2], s2 = n2.number > 0;
    return { type: "genfrac", mode: r10.mode, numer: a2, denom: i2, continued: false, hasBarLine: s2, barSize: n2, leftDelim: null, rightDelim: null };
  } });
  var r6 = (e10, t10) => {
    var r10, a2, n2, i2 = t10.style;
    "supsub" === e10.type ? (r10 = e10.sup ? tS(e10.sup, t10.havingStyle(i2.sup()), t10) : tS(e10.sub, t10.havingStyle(i2.sub()), t10), a2 = t4(e10.base, "horizBrace")) : a2 = t4(e10, "horizBrace");
    var s2 = tS(a2.base, t10.havingBaseStyle(w.DISPLAY)), o2 = tJ(a2, t10);
    if (n2 = a2.isOver ? e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: s2 }, { type: "kern", size: 0.1 }, { type: "elem", elem: o2, wrapperClasses: ["svg-align"] }] }) : e3({ positionType: "bottom", positionData: s2.depth + 0.1 + o2.height, children: [{ type: "elem", elem: o2, wrapperClasses: ["svg-align"] }, { type: "kern", size: 0.1 }, { type: "elem", elem: s2 }] }), r10) {
      var l2 = eQ(["minner", a2.isOver ? "mover" : "munder"], [n2], t10);
      n2 = a2.isOver ? e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: l2 }, { type: "kern", size: 0.2 }, { type: "elem", elem: r10 }] }) : e3({ positionType: "bottom", positionData: l2.depth + 0.2 + r10.height + r10.depth, children: [{ type: "elem", elem: r10 }, { type: "kern", size: 0.2 }, { type: "elem", elem: l2 }] });
    }
    return eQ(["minner", a2.isOver ? "mover" : "munder"], [n2], t10);
  };
  tm({ type: "horizBrace", names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"], numArgs: 1, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName;
    return { type: "horizBrace", mode: r10.mode, label: a2, isOver: a2.includes("\\over"), base: t10[0] };
  }, htmlBuilder: r6, mathmlBuilder: (e10, t10) => {
    var r10 = t$(e10.label);
    return new tT(e10.isOver ? "mover" : "munder", [tL(e10.base, t10), r10]);
  } }), tm({ type: "href", names: ["\\href"], numArgs: 2, argTypes: ["url", "original"], allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t10[1], n2 = t4(t10[0], "url").url;
    return r10.settings.isTrusted({ command: "\\href", url: n2 }) ? { type: "href", mode: r10.mode, href: n2, body: tp(a2) } : r10.formatUnsupportedCmd("\\href");
  }, htmlBuilder: (e10, t10) => {
    var r10 = tb(e10.body, t10, false);
    return e4(e10.href, [], r10, t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = tF(e10.body, t10);
    return r10 instanceof tT || (r10 = new tT("mrow", [r10])), r10.setAttribute("href", e10.href), r10;
  } }), tm({ type: "href", names: ["\\url"], numArgs: 1, argTypes: ["url"], allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t4(t10[0], "url").url;
    if (!r10.settings.isTrusted({ command: "\\url", url: a2 })) return r10.formatUnsupportedCmd("\\url");
    for (var n2 = [], i2 = 0; i2 < a2.length; i2++) {
      var s2 = a2[i2];
      "~" === s2 && (s2 = "\\textasciitilde"), n2.push({ type: "textord", mode: "text", text: s2 });
    }
    var o2 = { type: "text", mode: r10.mode, font: "\\texttt", body: n2 };
    return { type: "href", mode: r10.mode, href: a2, body: tp(o2) };
  } }), tm({ type: "hbox", names: ["\\hbox"], numArgs: 1, argTypes: ["text"], allowedInText: true, primitive: true, handler: (e10, t10) => ({ type: "hbox", mode: e10.parser.mode, body: tp(t10[0]) }), htmlBuilder: (e10, t10) => e5(tb(e10.body, t10.withFont(""), false)), mathmlBuilder: (e10, t10) => new tT("mrow", tD(e10.body, t10.withFont(""))) }), tm({ type: "html", names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"], numArgs: 2, argTypes: ["raw", "original"], allowedInText: true, handler: (e10, r10) => {
    var a2, n2 = e10.parser, i2 = e10.funcName;
    e10.token;
    var s2 = t4(r10[0], "raw").string, o2 = r10[1];
    n2.settings.strict && eY({ strict: n2.settings.strict, errorCode: "htmlExtension", errorMsg: "HTML extension is disabled on strict mode", report: true });
    var l2 = {};
    switch (i2) {
      case "\\htmlClass":
        l2.class = s2, a2 = { command: "\\htmlClass", class: s2 };
        break;
      case "\\htmlId":
        l2.id = s2, a2 = { command: "\\htmlId", id: s2 };
        break;
      case "\\htmlStyle":
        l2.style = s2, a2 = { command: "\\htmlStyle", style: s2 };
        break;
      case "\\htmlData":
        for (var h2 = [], m2 = "", c2 = 0; c2 < s2.length; c2++) s2.startsWith("{,}", c2) ? (m2 += ",", c2 += 2) : "," === s2[c2] ? (h2.push(m2), m2 = "") : m2 += s2[c2];
        h2.push(m2);
        for (var u2 = 0; u2 < h2.length; u2++) {
          var p2 = h2[u2], d2 = p2.indexOf("=");
          if (d2 < 0) throw new t("\\htmlData key/value '" + p2 + "' missing equals sign");
          var g2 = p2.slice(0, d2), f2 = p2.slice(d2 + 1);
          l2["data-" + g2.trim()] = f2;
        }
        a2 = { command: "\\htmlData", attributes: l2 };
        break;
      default:
        throw Error("Unrecognized html command");
    }
    return n2.settings.isTrusted(a2) ? { type: "html", mode: n2.mode, attributes: l2, body: tp(o2) } : n2.formatUnsupportedCmd(i2);
  }, htmlBuilder: (e10, t10) => {
    var r10 = tb(e10.body, t10, false), a2 = ["enclosing"];
    e10.attributes.class && a2.push(...e10.attributes.class.trim().split(/\s+/));
    var n2 = eQ(a2, r10, t10);
    for (var i2 of Object.entries(e10.attributes)) {
      var s2 = i2[0], o2 = i2[1];
      "class" !== s2 && n2.setAttribute(s2, o2);
    }
    return n2;
  }, mathmlBuilder: (e10, t10) => tF(e10.body, t10) }), tm({ type: "htmlmathml", names: ["\\html@mathml"], numArgs: 2, allowedInArgument: true, allowedInText: true, handler: (e10, t10) => ({ type: "htmlmathml", mode: e10.parser.mode, html: tp(t10[0]), mathml: tp(t10[1]) }), htmlBuilder: (e10, t10) => e5(tb(e10.html, t10, false)), mathmlBuilder: (e10, t10) => tF(e10.mathml, t10) });
  var r7 = function(e10) {
    if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e10)) return { number: +e10, unit: "bp" };
    var r10 = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e10);
    if (!r10) throw new t("Invalid size: '" + e10 + "' in \\includegraphics");
    var a2 = { number: +(r10[1] + r10[2]), unit: r10[3] };
    if (!H(a2)) throw new t("Invalid unit: '" + a2.unit + "' in \\includegraphics.");
    return a2;
  };
  tm({ type: "includegraphics", names: ["\\includegraphics"], numArgs: 1, numOptionalArgs: 1, argTypes: ["raw", "url"], allowedInText: false, handler: (e10, r10, a2) => {
    var n2 = e10.parser, i2 = { number: 0, unit: "em" }, s2 = { number: 0.9, unit: "em" }, o2 = { number: 0, unit: "em" }, l2 = "";
    if (a2[0]) for (var h2 = t4(a2[0], "raw").string.split(","), m2 = 0; m2 < h2.length; m2++) {
      var c2 = h2[m2].split("=");
      if (2 === c2.length) {
        var u2 = c2[1].trim();
        switch (c2[0].trim()) {
          case "alt":
            l2 = u2;
            break;
          case "width":
            i2 = r7(u2);
            break;
          case "height":
            s2 = r7(u2);
            break;
          case "totalheight":
            o2 = r7(u2);
            break;
          default:
            throw new t("Invalid key: '" + c2[0] + "' in \\includegraphics.");
        }
      }
    }
    var p2 = t4(r10[0], "url").url;
    return ("" === l2 && (l2 = (l2 = (l2 = p2).replace(/^.*[\\/]/, "")).substring(0, l2.lastIndexOf("."))), n2.settings.isTrusted({ command: "\\includegraphics", url: p2 })) ? { type: "includegraphics", mode: n2.mode, alt: l2, width: i2, height: s2, totalheight: o2, src: p2 } : n2.formatUnsupportedCmd("\\includegraphics");
  }, htmlBuilder: (e10, t10) => {
    var r10 = R(e10.height, t10), a2 = 0;
    e10.totalheight.number > 0 && (a2 = R(e10.totalheight, t10) - r10);
    var n2 = 0;
    e10.width.number > 0 && (n2 = R(e10.width, t10));
    var i2 = { height: O(r10 + a2) };
    n2 > 0 && (i2.width = O(n2)), a2 > 0 && (i2.verticalAlign = O(-a2));
    var s2 = new U(e10.src, e10.alt, i2);
    return s2.height = r10, s2.depth = a2, s2;
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mglyph", []);
    r10.setAttribute("alt", e10.alt);
    var a2 = R(e10.height, t10), n2 = 0;
    if (e10.totalheight.number > 0 && (n2 = R(e10.totalheight, t10) - a2, r10.setAttribute("valign", O(-n2))), r10.setAttribute("height", O(a2 + n2)), e10.width.number > 0) {
      var i2 = R(e10.width, t10);
      r10.setAttribute("width", O(i2));
    }
    return r10.setAttribute("src", e10.src), r10;
  } }), tm({ type: "kern", names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"], numArgs: 1, argTypes: ["size"], primitive: true, allowedInText: true, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t4(t10[0], "size");
    if (r10.settings.strict) {
      var i2 = "m" === a2[1], s2 = "mu" === n2.value.unit;
      i2 ? (s2 || eY({ strict: r10.settings.strict, errorCode: "mathVsTextUnits", errorMsg: "LaTeX's " + a2 + " supports only mu units, not " + n2.value.unit + " units", report: true }), "math" !== r10.mode && eY({ strict: r10.settings.strict, errorCode: "mathVsTextUnits", errorMsg: "LaTeX's " + a2 + " works only in math mode", report: true })) : s2 && eY({ strict: r10.settings.strict, errorCode: "mathVsTextUnits", errorMsg: "LaTeX's " + a2 + " doesn't support mu units", report: true });
    }
    return { type: "kern", mode: r10.mode, dimension: n2.value };
  }, htmlBuilder: (e10, t10) => e8(e10.dimension, t10), mathmlBuilder: (e10, t10) => new tq(R(e10.dimension, t10)) }), tm({ type: "lap", names: ["\\mathllap", "\\mathrlap", "\\mathclap"], numArgs: 1, allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "lap", mode: r10.mode, alignment: a2.slice(5), body: n2 };
  }, htmlBuilder: (e10, t10) => {
    "clap" === e10.alignment ? (r10 = eQ([], [tS(e10.body, t10)]), r10 = eQ(["katex-inner"], [r10], t10)) : r10 = eQ(["katex-inner"], [tS(e10.body, t10)]);
    var r10, a2 = eQ(["katex-fix"], []), n2 = eQ([e10.alignment], [r10, a2], t10), i2 = eQ(["katex-strut"]);
    return i2.style.height = O(n2.height + n2.depth), n2.depth && (i2.style.verticalAlign = O(-n2.depth)), n2.children.unshift(i2), n2 = eQ(["katex-thinbox"], [n2], t10), eQ(["mord", "katex-vbox"], [n2], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mpadded", [tL(e10.body, t10)]);
    if ("rlap" !== e10.alignment) {
      var a2 = "llap" === e10.alignment ? "-1" : "-0.5";
      r10.setAttribute("lspace", a2 + "width");
    }
    return r10.setAttribute("width", "0px"), r10;
  } }), tm({ type: "styling", names: ["\\(", "$"], numArgs: 0, allowedInText: true, allowedInMath: false, handler(e10, t10) {
    var r10 = e10.funcName, a2 = e10.parser, n2 = a2.mode;
    a2.switchMode("math");
    var i2 = "\\(" === r10 ? "\\)" : "$", s2 = a2.parseExpression(false, i2);
    return a2.expect(i2), a2.switchMode(n2), { type: "styling", mode: a2.mode, style: "text", resetFont: true, body: s2 };
  } }), tm({ type: "text", names: ["\\)", "\\]"], numArgs: 0, allowedInText: true, allowedInMath: false, handler(e10, r10) {
    throw new t("Mismatched " + e10.funcName);
  } });
  var r3 = (e10, t10) => {
    switch (t10.style.size) {
      case w.DISPLAY.size:
        return e10.display;
      case w.TEXT.size:
        return e10.text;
      case w.SCRIPT.size:
        return e10.script;
      case w.SCRIPTSCRIPT.size:
        return e10.scriptscript;
      default:
        return e10.text;
    }
  };
  tm({ type: "mathchoice", names: ["\\mathchoice"], numArgs: 4, primitive: true, handler: (e10, t10) => ({ type: "mathchoice", mode: e10.parser.mode, display: tp(t10[0]), text: tp(t10[1]), script: tp(t10[2]), scriptscript: tp(t10[3]) }), htmlBuilder: (e10, t10) => e5(tb(r3(e10, t10), t10, false)), mathmlBuilder: (e10, t10) => tF(r3(e10, t10), t10) });
  var r8 = (e10, t10, r10, a2, n2, i2, s2) => {
    e10 = eQ([], [e10]);
    var o2, l2, h2, c2 = r10 && m(r10);
    if (t10) {
      var u2 = tS(t10, a2.havingStyle(n2.sup()), a2);
      l2 = { elem: u2, kern: Math.max(a2.fontMetrics().bigOpSpacing1, a2.fontMetrics().bigOpSpacing3 - u2.depth) };
    }
    if (r10) {
      var p2 = tS(r10, a2.havingStyle(n2.sub()), a2);
      o2 = { elem: p2, kern: Math.max(a2.fontMetrics().bigOpSpacing2, a2.fontMetrics().bigOpSpacing4 - p2.height) };
    }
    if (l2 && o2) h2 = e3({ positionType: "bottom", positionData: a2.fontMetrics().bigOpSpacing5 + o2.elem.height + o2.elem.depth + o2.kern + e10.depth + s2, children: [{ type: "kern", size: a2.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: o2.elem, marginLeft: O(-i2) }, { type: "kern", size: o2.kern }, { type: "elem", elem: e10 }, { type: "kern", size: l2.kern }, { type: "elem", elem: l2.elem, marginLeft: O(i2) }, { type: "kern", size: a2.fontMetrics().bigOpSpacing5 }] });
    else if (o2) h2 = e3({ positionType: "top", positionData: e10.height - s2, children: [{ type: "kern", size: a2.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: o2.elem, marginLeft: O(-i2) }, { type: "kern", size: o2.kern }, { type: "elem", elem: e10 }] });
    else {
      if (!l2) return e10;
      h2 = e3({ positionType: "bottom", positionData: e10.depth + s2, children: [{ type: "elem", elem: e10 }, { type: "kern", size: l2.kern }, { type: "elem", elem: l2.elem, marginLeft: O(i2) }, { type: "kern", size: a2.fontMetrics().bigOpSpacing5 }] });
    }
    var d2 = [h2];
    if (o2 && 0 !== i2 && !c2) {
      var g2 = eQ(["mspace"], [], a2);
      g2.style.marginRight = O(i2), d2.unshift(g2);
    }
    return eQ(["mop", "op-limits"], d2, a2);
  }, r2 = /* @__PURE__ */ new Set(["\\smallint"]), r9 = (e10, t10) => {
    var r10, a2, n2, i2, s2, o2, l2 = false;
    "supsub" === e10.type ? (r10 = e10.sup, a2 = e10.sub, n2 = t4(e10.base, "op"), l2 = true) : n2 = t4(e10, "op");
    var h2 = t10.style, m2 = false;
    if (h2.size === w.DISPLAY.size && n2.symbol && !r2.has(n2.name) && (m2 = true), n2.symbol) {
      var c2 = m2 ? "Size2-Regular" : "Size1-Regular", u2 = "";
      ("\\oiint" === n2.name || "\\oiiint" === n2.name) && (u2 = n2.name.slice(1), n2.name = "oiint" === u2 ? "\\iint" : "\\iiint"), s2 = (i2 = e_(n2.name, c2, "math", t10, ["mop", "op-symbol", m2 ? "large-op" : "small-op"])).italic, u2.length > 0 && (i2 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: i2, shift: 0 }, { type: "elem", elem: tt(u2 + "Size" + (m2 ? "2" : "1"), t10), shift: 0.08 * !!m2 }] }), n2.name = "\\" + u2, i2.classes.unshift("mop"), i2.italic = s2);
    } else if (n2.body) {
      var p2 = tb(n2.body, t10, true);
      1 === p2.length && p2[0] instanceof Y ? (i2 = p2[0]).classes[0] = "mop" : i2 = eQ(["mop"], p2, t10);
    } else {
      for (var d2 = [], g2 = 1; g2 < n2.name.length; g2++) d2.push(eW(n2.name[g2], n2.mode, t10));
      i2 = eQ(["mop"], d2, t10);
    }
    var f2 = 0, v2 = 0;
    return ((i2 instanceof Y || "\\oiint" === n2.name || "\\oiiint" === n2.name) && !n2.suppressBaseShift && (f2 = (i2.height - i2.depth) / 2 - t10.fontMetrics().axisHeight, v2 = null != (o2 = i2.italic) ? o2 : 0), l2) ? r8(i2, r10, a2, t10, h2, v2, f2) : (f2 && (i2.style.position = "relative", i2.style.top = O(f2)), i2);
  }, ae = { "\u220F": "\\prod", "\u2210": "\\coprod", "\u2211": "\\sum", "\u22C0": "\\bigwedge", "\u22C1": "\\bigvee", "\u22C2": "\\bigcap", "\u22C3": "\\bigcup", "\u2A00": "\\bigodot", "\u2A01": "\\bigoplus", "\u2A02": "\\bigotimes", "\u2A04": "\\biguplus", "\u2A06": "\\bigsqcup" };
  tm({ type: "op", names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"], numArgs: 0, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName;
    return 1 === a2.length && (a2 = ae[a2]), { type: "op", mode: r10.mode, limits: true, parentIsSupSub: false, symbol: true, name: a2 };
  }, htmlBuilder: r9, mathmlBuilder: (e10, t10) => {
    var r10;
    if (e10.symbol) r10 = new tT("mo", [tH(e10.name, e10.mode)]), r2.has(e10.name) && r10.setAttribute("largeop", "false");
    else if (e10.body) r10 = new tT("mo", tD(e10.body, t10));
    else {
      r10 = new tT("mi", [new tC(e10.name.slice(1))]);
      var a2 = new tT("mo", [tH("\u2061", "text")]);
      r10 = e10.parentIsSupSub ? new tT("mrow", [r10, a2]) : new q([r10, a2]);
    }
    return r10;
  } }), tm({ type: "op", names: ["\\mathop"], numArgs: 1, primitive: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t10[0];
    return { type: "op", mode: r10.mode, limits: false, parentIsSupSub: false, symbol: false, body: tp(a2) };
  } });
  var at = { "\u222B": "\\int", "\u222C": "\\iint", "\u222D": "\\iiint", "\u222E": "\\oint", "\u222F": "\\oiint", "\u2230": "\\oiiint" };
  tm({ type: "op", names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"], numArgs: 0, handler(e10) {
    var t10 = e10.parser, r10 = e10.funcName;
    return { type: "op", mode: t10.mode, limits: false, parentIsSupSub: false, symbol: false, name: r10 };
  } }), tm({ type: "op", names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"], numArgs: 0, handler(e10) {
    var t10 = e10.parser, r10 = e10.funcName;
    return { type: "op", mode: t10.mode, limits: true, parentIsSupSub: false, symbol: false, name: r10 };
  } }), tm({ type: "op", names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"], numArgs: 0, allowedInArgument: true, handler(e10) {
    var t10 = e10.parser, r10 = e10.funcName;
    return 1 === r10.length && (r10 = at[r10]), { type: "op", mode: t10.mode, limits: false, parentIsSupSub: false, symbol: true, name: r10 };
  } });
  var ar = (e10, t10) => {
    var r10, a2, n2, i2, s2 = false;
    if ("supsub" === e10.type ? (r10 = e10.sup, a2 = e10.sub, n2 = t4(e10.base, "operatorname"), s2 = true) : n2 = t4(e10, "operatorname"), n2.body.length > 0) {
      for (var o2 = tb(n2.body.map((e11) => {
        var t11 = "text" in e11 ? e11.text : void 0;
        return "string" == typeof t11 ? { type: "textord", mode: e11.mode, text: t11 } : e11;
      }), t10.withFont("mathrm"), true), l2 = 0; l2 < o2.length; l2++) {
        var h2 = o2[l2];
        h2 instanceof Y && (h2.text = h2.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
      }
      i2 = eQ(["mop"], o2, t10);
    } else i2 = eQ(["mop"], [], t10);
    return s2 ? r8(i2, r10, a2, t10, t10.style, 0, 0) : i2;
  };
  tm({ type: "operatorname", names: ["\\operatorname@", "\\operatornamewithlimits"], numArgs: 1, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "operatorname", mode: r10.mode, body: tp(n2), alwaysHandleSupSub: "\\operatornamewithlimits" === a2, limits: false, parentIsSupSub: false };
  }, htmlBuilder: ar, mathmlBuilder: (e10, t10) => {
    for (var r10 = tD(e10.body, t10.withFont("mathrm")), a2 = true, n2 = 0; n2 < r10.length; n2++) {
      var i2 = r10[n2];
      if (i2 instanceof tq) ;
      else if (i2 instanceof tT) switch (i2.type) {
        case "mi":
        case "mn":
        case "mspace":
        case "mtext":
          break;
        case "mo":
          var s2 = i2.children[0];
          1 === i2.children.length && s2 instanceof tC ? s2.text = s2.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : a2 = false;
          break;
        default:
          a2 = false;
      }
      else a2 = false;
    }
    a2 && (r10 = [new tC(r10.map((e11) => e11.toText()).join(""))]);
    var o2 = new tT("mi", r10);
    o2.setAttribute("mathvariant", "normal");
    var l2 = new tT("mo", [tH("\u2061", "text")]);
    return e10.parentIsSupSub ? new tT("mrow", [o2, l2]) : new q([o2, l2]);
  } }), rV("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), tc({ type: "ordgroup", htmlBuilder: (e10, t10) => e10.semisimple ? e5(tb(e10.body, t10, false)) : eQ(["mord"], tb(e10.body, t10, true), t10), mathmlBuilder: (e10, t10) => tF(e10.body, t10, true) }), tm({ type: "overline", names: ["\\overline"], numArgs: 1, handler(e10, t10) {
    var r10 = e10.parser, a2 = t10[0];
    return { type: "overline", mode: r10.mode, body: a2 };
  }, htmlBuilder(e10, t10) {
    var r10 = tS(e10.body, t10.havingCrampedStyle()), a2 = e1("overline-line", t10), n2 = t10.fontMetrics().defaultRuleThickness;
    return eQ(["mord", "katex-overline"], [e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: r10 }, { type: "kern", size: 3 * n2 }, { type: "elem", elem: a2 }, { type: "kern", size: n2 }] })], t10);
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mo", [new tC("\u203E")]);
    r10.setAttribute("stretchy", "true");
    var a2 = new tT("mover", [tL(e10.body, t10), r10]);
    return a2.setAttribute("accent", "true"), a2;
  } }), tm({ type: "phantom", names: ["\\phantom"], numArgs: 1, allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t10[0];
    return { type: "phantom", mode: r10.mode, body: tp(a2) };
  }, htmlBuilder: (e10, t10) => e5(tb(e10.body, t10.withPhantom(), false)), mathmlBuilder: (e10, t10) => new tT("mphantom", tD(e10.body, t10)) }), rV("\\hphantom", "\\smash{\\phantom{#1}}"), tm({ type: "vphantom", names: ["\\vphantom"], numArgs: 1, allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.parser, a2 = t10[0];
    return { type: "vphantom", mode: r10.mode, body: a2 };
  }, htmlBuilder: (e10, t10) => {
    var r10 = eQ(["katex-inner"], [tS(e10.body, t10.withPhantom())]), a2 = eQ(["katex-fix"], []);
    return eQ(["mord", "rlap"], [r10, a2], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mphantom", tD(tp(e10.body), t10)), a2 = new tT("mpadded", [r10]);
    return a2.setAttribute("width", "0px"), a2;
  } }), tm({ type: "raisebox", names: ["\\raisebox"], numArgs: 2, argTypes: ["size", "hbox"], allowedInText: true, handler(e10, t10) {
    var r10 = e10.parser, a2 = t4(t10[0], "size").value, n2 = t10[1];
    return { type: "raisebox", mode: r10.mode, dy: a2, body: n2 };
  }, htmlBuilder(e10, t10) {
    var r10 = tS(e10.body, t10);
    return e3({ positionType: "shift", positionData: -R(e10.dy, t10), children: [{ type: "elem", elem: r10 }] });
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mpadded", [tL(e10.body, t10)]), a2 = e10.dy.number + e10.dy.unit;
    return r10.setAttribute("voffset", a2), r10;
  } });
  var aa = (e10, t10) => ({ type: "reflectbox", mode: e10.parser.mode, body: t10[0] });
  function an(e10, t10, r10) {
    for (var a2 = tb(e10, t10, false), n2 = t10.sizeMultiplier / r10.sizeMultiplier, i2 = 0; i2 < a2.length; i2++) {
      var s2 = a2[i2].classes.indexOf("katex-sizing");
      s2 < 0 ? Array.prototype.push.apply(a2[i2].classes, t10.sizingClasses(r10)) : a2[i2].classes[s2 + 1] === "reset-size" + t10.size && (a2[i2].classes[s2 + 1] = "reset-size" + r10.size), a2[i2].height *= n2, a2[i2].depth *= n2;
    }
    return e5(a2);
  }
  tm({ type: "reflectbox", names: ["\\reflectbox"], numArgs: 1, argTypes: ["hbox"], allowedInText: true, handler: aa, htmlBuilder: (e10, t10) => eQ(["mord", "reflectbox"], [tS(e10.body, t10)], t10), mathmlBuilder: (e10, t10) => tL(e10.body, t10) }), tm({ type: "reflectbox", names: ["\\mathreflectbox"], numArgs: 1, argTypes: ["math"], handler: aa }), tm({ type: "internal", names: ["\\relax"], numArgs: 0, allowedInText: true, allowedInArgument: true, handler: (e10) => ({ type: "internal", mode: e10.parser.mode }) }), tm({ type: "rule", names: ["\\rule"], numArgs: 2, numOptionalArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["size", "size", "size"], handler(e10, t10, r10) {
    var a2 = e10.parser, n2 = r10[0], i2 = t4(t10[0], "size"), s2 = t4(t10[1], "size");
    return { type: "rule", mode: a2.mode, shift: n2 && t4(n2, "size").value, width: i2.value, height: s2.value };
  }, htmlBuilder(e10, t10) {
    var r10 = eQ(["mord", "katex-rule"], [], t10), a2 = R(e10.width, t10), n2 = R(e10.height, t10), i2 = e10.shift ? R(e10.shift, t10) : 0;
    return r10.style.borderRightWidth = O(a2), r10.style.borderTopWidth = O(n2), r10.style.bottom = O(i2), r10.width = a2, r10.height = n2 + i2, r10.depth = -i2, r10.maxFontSize = 1.125 * n2 * t10.sizeMultiplier, r10;
  }, mathmlBuilder(e10, t10) {
    var r10 = R(e10.width, t10), a2 = R(e10.height, t10), n2 = e10.shift ? R(e10.shift, t10) : 0, i2 = t10.color && t10.getColor() || "black", s2 = new tT("mspace");
    s2.setAttribute("mathbackground", i2), s2.setAttribute("width", O(r10)), s2.setAttribute("height", O(a2));
    var o2 = new tT("mpadded", [s2]);
    return n2 >= 0 ? o2.setAttribute("height", O(n2)) : (o2.setAttribute("height", O(n2)), o2.setAttribute("depth", O(-n2))), o2.setAttribute("voffset", O(n2)), o2;
  } });
  var ai = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"];
  tm({ type: "sizing", names: ai, numArgs: 0, allowedInText: true, handler: (e10, t10) => {
    var r10 = e10.breakOnTokenText, a2 = e10.funcName, n2 = e10.parser, i2 = n2.parseExpression(false, r10);
    return { type: "sizing", mode: n2.mode, size: ai.indexOf(a2) + 1, body: i2 };
  }, htmlBuilder: (e10, t10) => {
    var r10 = t10.havingSize(e10.size);
    return an(e10.body, r10, t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = t10.havingSize(e10.size), a2 = new tT("mstyle", tD(e10.body, r10));
    return a2.setAttribute("mathsize", O(r10.sizeMultiplier)), a2;
  } }), tm({ type: "smash", names: ["\\smash"], numArgs: 1, numOptionalArgs: 1, allowedInText: true, handler: (e10, t10, r10) => {
    var a2, n2 = e10.parser, i2 = false, s2 = false, o2 = r10[0] && t4(r10[0], "ordgroup");
    if (o2) for (var l2 = 0; l2 < o2.body.length; ++l2) if ("t" === (a2 = t5(o2.body[l2]).text)) i2 = true;
    else if ("b" === a2) s2 = true;
    else {
      i2 = false, s2 = false;
      break;
    }
    else i2 = true, s2 = true;
    var h2 = t10[0];
    return { type: "smash", mode: n2.mode, body: h2, smashHeight: i2, smashDepth: s2 };
  }, htmlBuilder: (e10, t10) => {
    var r10 = eQ([], [tS(e10.body, t10)]);
    if (!e10.smashHeight && !e10.smashDepth) return r10;
    if (e10.smashHeight && (r10.height = 0), e10.smashDepth && (r10.depth = 0), e10.smashHeight && e10.smashDepth) return eQ(["mord", "katex-smash"], [r10], t10);
    if (r10.children) for (var a2 = 0; a2 < r10.children.length; a2++) e10.smashHeight && (r10.children[a2].height = 0), e10.smashDepth && (r10.children[a2].depth = 0);
    return eQ(["mord"], [e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: r10 }] })], t10);
  }, mathmlBuilder: (e10, t10) => {
    var r10 = new tT("mpadded", [tL(e10.body, t10)]);
    return e10.smashHeight && r10.setAttribute("height", "0px"), e10.smashDepth && r10.setAttribute("depth", "0px"), r10;
  } }), tm({ type: "sqrt", names: ["\\sqrt"], numArgs: 1, numOptionalArgs: 1, handler(e10, t10, r10) {
    var a2 = e10.parser, n2 = r10[0], i2 = t10[0];
    return { type: "sqrt", mode: a2.mode, body: i2, index: n2 };
  }, htmlBuilder(e10, t10) {
    var r10 = tS(e10.body, t10.havingCrampedStyle());
    0 === r10.height && (r10.height = t10.fontMetrics().xHeight), r10 = e6(r10, t10);
    var a2 = t10.fontMetrics().defaultRuleThickness, n2 = a2;
    t10.style.id < w.TEXT.id && (n2 = t10.fontMetrics().xHeight);
    var i2 = a2 + n2 / 4, s2 = rx(r10.height + r10.depth + i2 + a2, t10), o2 = s2.span, l2 = s2.ruleWidth, h2 = s2.advanceWidth, m2 = o2.height - l2;
    m2 > r10.height + r10.depth + i2 && (i2 = (i2 + m2 - r10.height - r10.depth) / 2);
    var c2 = o2.height - r10.height - i2 - l2;
    r10.style.paddingLeft = O(h2);
    var u2 = e3({ positionType: "firstBaseline", children: [{ type: "elem", elem: r10, wrapperClasses: ["svg-align"] }, { type: "kern", size: -(r10.height + c2) }, { type: "elem", elem: o2 }, { type: "kern", size: l2 }] });
    if (!e10.index) return eQ(["mord", "sqrt"], [u2], t10);
    var p2 = t10.havingStyle(w.SCRIPTSCRIPT), d2 = tS(e10.index, p2, t10), g2 = eQ(["katex-root"], [e3({ positionType: "shift", positionData: -(0.6 * (u2.height - u2.depth)), children: [{ type: "elem", elem: d2 }] })]);
    return eQ(["mord", "sqrt"], [g2, u2], t10);
  }, mathmlBuilder(e10, t10) {
    var r10 = e10.body, a2 = e10.index;
    return a2 ? new tT("mroot", [tL(r10, t10), tL(a2, t10)]) : new tT("msqrt", [tL(r10, t10)]);
  } });
  var as = { display: w.DISPLAY, text: w.TEXT, script: w.SCRIPT, scriptscript: w.SCRIPTSCRIPT };
  tm({ type: "styling", names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"], numArgs: 0, allowedInText: true, primitive: true, handler(e10, t10) {
    var r10 = e10.breakOnTokenText, a2 = e10.funcName, n2 = e10.parser, i2 = n2.parseExpression(true, r10), s2 = a2.slice(1, a2.length - 5);
    if (!(s2 in as)) throw Error("Unknown style: " + s2);
    return { type: "styling", mode: n2.mode, style: s2, body: i2 };
  }, htmlBuilder(e10, t10) {
    var r10 = as[e10.style], a2 = t10.havingStyle(r10);
    return e10.resetFont && (a2 = a2.withFont("")), an(e10.body, a2, t10);
  }, mathmlBuilder(e10, t10) {
    var r10 = as[e10.style], a2 = t10.havingStyle(r10);
    e10.resetFont && (a2 = a2.withFont(""));
    var n2 = new tT("mstyle", tD(e10.body, a2)), i2 = { display: ["0", "true"], text: ["0", "false"], script: ["1", "false"], scriptscript: ["2", "false"] }[e10.style];
    return n2.setAttribute("scriptlevel", i2[0]), n2.setAttribute("displaystyle", i2[1]), n2;
  } });
  var ao = function(e10, t10) {
    var r10 = e10.base;
    if (!r10) return null;
    if ("op" === r10.type) return r10.limits && (t10.style.size === w.DISPLAY.size || r10.alwaysHandleSupSub) ? r9 : null;
    if ("operatorname" === r10.type) return r10.alwaysHandleSupSub && (t10.style.size === w.DISPLAY.size || r10.limits) ? ar : null;
    if ("accent" === r10.type) return m(r10.base) ? t8 : null;
    if ("horizBrace" === r10.type) return !e10.sub === r10.isOver ? r6 : null;
    else return null;
  };
  tc({ type: "supsub", htmlBuilder(e10, t10) {
    var r10, a2 = ao(e10, t10);
    if (a2) return a2(e10, t10);
    var n2 = e10.base, i2 = e10.sup, s2 = e10.sub, o2 = tS(n2, t10), l2 = t10.fontMetrics(), h2 = 0, c2 = 0, u2 = n2 && m(n2);
    if (i2) {
      var p2 = t10.havingStyle(t10.style.sup());
      b2 = tS(i2, p2, t10), u2 || (h2 = o2.height - p2.fontMetrics().supDrop * p2.sizeMultiplier / t10.sizeMultiplier);
    }
    if (s2) {
      var d2 = t10.havingStyle(t10.style.sub());
      y2 = tS(s2, d2, t10), u2 || (c2 = o2.depth + d2.fontMetrics().subDrop * d2.sizeMultiplier / t10.sizeMultiplier);
    }
    x2 = t10.style === w.DISPLAY ? l2.sup1 : t10.style.cramped ? l2.sup3 : l2.sup2;
    var g2 = t10.sizeMultiplier, f2 = O(0.5 / l2.ptPerEm / g2), v2 = null;
    if (y2) {
      var b2, y2, x2, k2, z2 = e10.base && "op" === e10.base.type && e10.base.name && ("\\oiint" === e10.base.name || "\\oiiint" === e10.base.name);
      (o2 instanceof Y || z2) && (v2 = O(-(null != (k2 = o2.italic) ? k2 : 0)));
    }
    if (b2 && y2) {
      h2 = Math.max(h2, x2, b2.depth + 0.25 * l2.xHeight), c2 = Math.max(c2, l2.sub2);
      var S2 = 4 * l2.defaultRuleThickness;
      if (h2 - b2.depth - (y2.height - c2) < S2) {
        c2 = S2 - (h2 - b2.depth) + y2.height;
        var M2 = 0.8 * l2.xHeight - (h2 - b2.depth);
        M2 > 0 && (h2 += M2, c2 -= M2);
      }
      r10 = e3({ positionType: "individualShift", children: [{ type: "elem", elem: y2, shift: c2, marginRight: f2, marginLeft: v2 }, { type: "elem", elem: b2, shift: -h2, marginRight: f2 }] });
    } else if (y2) r10 = e3({ positionType: "shift", positionData: c2 = Math.max(c2, l2.sub1, y2.height - 0.8 * l2.xHeight), children: [{ type: "elem", elem: y2, marginLeft: v2, marginRight: f2 }] });
    else if (b2) r10 = e3({ positionType: "shift", positionData: -(h2 = Math.max(h2, x2, b2.depth + 0.25 * l2.xHeight)), children: [{ type: "elem", elem: b2, marginRight: f2 }] });
    else throw Error("supsub must have either sup or sub.");
    return eQ([tk(o2, "right") || "mord"], [o2, eQ(["msupsub"], [r10])], t10);
  }, mathmlBuilder(e10, t10) {
    var r10, a2, n2 = false;
    e10.base && "horizBrace" === e10.base.type && !!e10.sup === e10.base.isOver && (n2 = true, r10 = e10.base.isOver), e10.base && ("op" === e10.base.type || "operatorname" === e10.base.type) && (e10.base.parentIsSupSub = true);
    var i2 = [tL(e10.base, t10)];
    if (e10.sub && i2.push(tL(e10.sub, t10)), e10.sup && i2.push(tL(e10.sup, t10)), n2) a2 = r10 ? "mover" : "munder";
    else if (e10.sub) if (e10.sup) {
      var s2 = e10.base;
      a2 = s2 && "op" === s2.type && s2.limits && t10.style === w.DISPLAY || s2 && "operatorname" === s2.type && s2.alwaysHandleSupSub && (t10.style === w.DISPLAY || s2.limits) ? "munderover" : "msubsup";
    } else {
      var o2 = e10.base;
      a2 = o2 && "op" === o2.type && o2.limits && (t10.style === w.DISPLAY || o2.alwaysHandleSupSub) || o2 && "operatorname" === o2.type && o2.alwaysHandleSupSub && (o2.limits || t10.style === w.DISPLAY) ? "munder" : "msub";
    }
    else {
      var l2 = e10.base;
      a2 = l2 && "op" === l2.type && l2.limits && (t10.style === w.DISPLAY || l2.alwaysHandleSupSub) || l2 && "operatorname" === l2.type && l2.alwaysHandleSupSub && (l2.limits || t10.style === w.DISPLAY) ? "mover" : "msup";
    }
    return new tT(a2, i2);
  } }), tc({ type: "atom", htmlBuilder: (e10, t10) => eW(e10.text, e10.mode, t10, ["m" + e10.family]), mathmlBuilder(e10, t10) {
    var r10 = new tT("mo", [tH(e10.text, e10.mode)]);
    if ("bin" === e10.family) {
      var a2 = tE(e10, t10);
      "bold-italic" === a2 && r10.setAttribute("mathvariant", a2);
    } else "punct" === e10.family ? r10.setAttribute("separator", "true") : ("open" === e10.family || "close" === e10.family) && r10.setAttribute("stretchy", "false");
    return r10;
  } });
  var al = { mi: "italic", mn: "normal", mtext: "normal" };
  tc({ type: "mathord", htmlBuilder: (e10, t10) => e$(e10, t10), mathmlBuilder(e10, t10) {
    var r10 = new tT("mi", [tH(e10.text, e10.mode, t10)]), a2 = tE(e10, t10) || "italic";
    return a2 !== al[r10.type] && r10.setAttribute("mathvariant", a2), r10;
  } }), tc({ type: "textord", htmlBuilder: (e10, t10) => e$(e10, t10), mathmlBuilder(e10, t10) {
    var r10, a2 = tH(e10.text, e10.mode, t10), n2 = tE(e10, t10) || "normal";
    return n2 !== al[(r10 = "text" === e10.mode ? new tT("mtext", [a2]) : /[0-9]/.test(e10.text) ? new tT("mn", [a2]) : "\\prime" === e10.text ? new tT("mo", [a2]) : new tT("mi", [a2])).type] && r10.setAttribute("mathvariant", n2), r10;
  } });
  var ah = /* @__PURE__ */ new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]), am = /* @__PURE__ */ new Map([[" ", {}], ["\\ ", {}], ["~", { className: "nobreak" }], ["\\space", {}], ["\\nobreakspace", { className: "nobreak" }]]);
  tc({ type: "spacing", htmlBuilder(e10, r10) {
    var a2 = am.get(e10.text), n2 = ah.get(e10.text);
    if (a2) {
      var i2 = a2.className || "";
      if ("text" !== e10.mode) return eQ(["mspace", i2], [eW(e10.text, e10.mode, r10)], r10);
      var s2 = e$(e10, r10);
      return s2.classes.push(i2), s2;
    }
    if (n2) return eQ(["mspace", n2], [], r10);
    throw new t('Unknown type of space "' + e10.text + '"');
  }, mathmlBuilder(e10, r10) {
    var a2;
    if (am.has(e10.text)) a2 = new tT("mtext", [new tC("\xA0")]);
    else if (ah.has(e10.text)) return new tT("mspace");
    else throw new t('Unknown type of space "' + e10.text + '"');
    return a2;
  } });
  var ac = () => {
    var e10 = new tT("mtd", []);
    return e10.setAttribute("width", "50%"), e10;
  };
  tc({ type: "tag", mathmlBuilder(e10, t10) {
    var r10 = new tT("mtable", [new tT("mtr", [ac(), new tT("mtd", [tF(e10.body, t10)]), ac(), new tT("mtd", [tF(e10.tag, t10)])])]);
    return r10.setAttribute("width", "100%"), r10;
  } });
  var au = { "\\text": void 0, "\\textrm": "textrm", "\\textsf": "textsf", "\\texttt": "texttt", "\\textnormal": "textrm" }, ap = { "\\textbf": "textbf", "\\textmd": "textmd" }, ad = { "\\textit": "textit", "\\textup": "textup" }, ag = (e10, t10) => {
    var r10 = e10.font;
    return r10 ? au[r10] ? t10.withTextFontFamily(au[r10]) : ap[r10] ? t10.withTextFontWeight(ap[r10]) : "\\emph" === r10 ? "textit" === t10.fontShape ? t10.withTextFontShape("textup") : t10.withTextFontShape("textit") : t10.withTextFontShape(ad[r10]) : t10;
  };
  tm({ type: "text", names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"], numArgs: 1, argTypes: ["text"], allowedInArgument: true, allowedInText: true, handler(e10, t10) {
    var r10 = e10.parser, a2 = e10.funcName, n2 = t10[0];
    return { type: "text", mode: r10.mode, body: tp(n2), font: a2 };
  }, htmlBuilder(e10, t10) {
    var r10 = ag(e10, t10);
    return eQ(["mord", "text"], tb(e10.body, r10, true), r10);
  }, mathmlBuilder(e10, t10) {
    var r10 = ag(e10, t10);
    return tF(e10.body, r10);
  } }), tm({ type: "underline", names: ["\\underline"], numArgs: 1, allowedInText: true, handler: (e10, t10) => ({ type: "underline", mode: e10.parser.mode, body: t10[0] }), htmlBuilder(e10, t10) {
    var r10 = tS(e10.body, t10), a2 = e1("underline-line", t10), n2 = t10.fontMetrics().defaultRuleThickness;
    return eQ(["mord", "katex-underline"], [e3({ positionType: "top", positionData: r10.height, children: [{ type: "kern", size: n2 }, { type: "elem", elem: a2 }, { type: "kern", size: 3 * n2 }, { type: "elem", elem: r10 }] })], t10);
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mo", [new tC("\u203E")]);
    r10.setAttribute("stretchy", "true");
    var a2 = new tT("munder", [tL(e10.body, t10), r10]);
    return a2.setAttribute("accentunder", "true"), a2;
  } }), tm({ type: "vcenter", names: ["\\vcenter"], numArgs: 1, argTypes: ["original"], allowedInText: false, handler: (e10, t10) => ({ type: "vcenter", mode: e10.parser.mode, body: t10[0] }), htmlBuilder(e10, t10) {
    var r10 = tS(e10.body, t10), a2 = t10.fontMetrics().axisHeight;
    return e3({ positionType: "shift", positionData: 0.5 * (r10.height - a2 - (r10.depth + a2)), children: [{ type: "elem", elem: r10 }] });
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mpadded", [tL(e10.body, t10)], ["vcenter"]);
    return new tT("mrow", [r10]);
  } }), tm({ type: "verb", names: ["\\verb"], numArgs: 0, allowedInText: true, handler(e10, r10, a2) {
    throw new t("\\verb ended by end of line instead of matching delimiter");
  }, htmlBuilder(e10, t10) {
    for (var r10 = af(e10), a2 = [], n2 = t10.havingStyle(t10.style.text()), i2 = 0; i2 < r10.length; i2++) {
      var s2 = r10[i2];
      "~" === s2 && (s2 = "\\textasciitilde"), a2.push(e_(s2, "Typewriter-Regular", e10.mode, n2, ["mord", "texttt"]));
    }
    return eQ(["mord", "text"].concat(n2.sizingClasses(t10)), eK(a2), n2);
  }, mathmlBuilder(e10, t10) {
    var r10 = new tT("mtext", [new tC(af(e10))]);
    return r10.setAttribute("mathvariant", "monospace"), r10;
  } });
  var af = (e10) => e10.body.replace(/ /g, e10.star ? "\u2423" : "\xA0"), av = "[ \r\n	]", ab = "[\u0300-\u036F]", ay = RegExp(ab + "+$"), ax = "(" + av + "+)|\\\\(\n|[ \r	]+\n?)[ \r	]*|([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + ab + "*|[\uD800-\uDBFF][\uDC00-\uDFFF]" + ab + "*|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5|(\\\\[a-zA-Z@]+)" + av + "*|\\\\[^\uD800-\uDFFF])";
  class aw {
    constructor(e10, t10) {
      this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e10, this.settings = t10, this.tokenRegex = RegExp(ax, "g"), this.catcodes = { "%": 14, "~": 13 };
    }
    setCatcode(e10, t10) {
      this.catcodes[e10] = t10;
    }
    lex() {
      var e10 = this.input, r10 = this.tokenRegex.lastIndex;
      if (r10 === e10.length) return new rU("EOF", new rG(this, r10, r10));
      var a2 = this.tokenRegex.exec(e10);
      if (null === a2 || a2.index !== r10) throw new t("Unexpected character: '" + e10[r10] + "'", new rU(e10[r10], new rG(this, r10, r10 + 1)));
      var n2 = a2[6] || a2[3] || (a2[2] ? "\\ " : " ");
      if (14 === this.catcodes[n2]) {
        var i2 = e10.indexOf("\n", this.tokenRegex.lastIndex);
        return -1 === i2 ? (this.tokenRegex.lastIndex = e10.length, eY({ strict: this.settings.strict, errorCode: "commentAtEnd", errorMsg: "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)", report: true })) : this.tokenRegex.lastIndex = i2 + 1, this.lex();
      }
      return new rU(n2, new rG(this, r10, this.tokenRegex.lastIndex));
    }
  }
  class ak {
    constructor(e10, t10) {
      void 0 === e10 && (e10 = {}), void 0 === t10 && (t10 = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = t10, this.builtins = e10, this.undefStack = [];
    }
    beginGroup() {
      this.undefStack.push({});
    }
    endGroup() {
      if (0 === this.undefStack.length) throw new t("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
      var e10 = this.undefStack.pop();
      for (var r10 of Object.keys(e10)) void 0 === e10[r10] ? delete this.current[r10] : this.current[r10] = e10[r10];
    }
    endGroups() {
      for (; this.undefStack.length > 0; ) this.endGroup();
    }
    has(e10) {
      return Object.prototype.hasOwnProperty.call(this.current, e10) || Object.prototype.hasOwnProperty.call(this.builtins, e10);
    }
    get(e10) {
      return Object.prototype.hasOwnProperty.call(this.current, e10) ? this.current[e10] : Object.prototype.hasOwnProperty.call(this.builtins, e10) ? this.builtins[e10] : void 0;
    }
    set(e10, t10, r10) {
      if (void 0 === r10 && (r10 = false), r10) {
        for (var a2 = 0; a2 < this.undefStack.length; a2++) delete this.undefStack[a2][e10];
        this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e10] = t10);
      } else {
        var n2 = this.undefStack[this.undefStack.length - 1];
        n2 && !Object.prototype.hasOwnProperty.call(n2, e10) && (n2[e10] = Object.prototype.hasOwnProperty.call(this.current, e10) ? this.current[e10] : void 0);
      }
      null == t10 ? delete this.current[e10] : this.current[e10] = t10;
    }
  }
  rV("\\noexpand", function(e10) {
    var t10 = e10.popToken();
    return e10.isExpandable(t10.text) && (t10.noexpand = true, t10.treatAsRelax = true), { tokens: [t10], numArgs: 0 };
  }), rV("\\expandafter", function(e10) {
    var t10 = e10.popToken();
    return e10.expandOnce(true), { tokens: [t10], numArgs: 0 };
  }), rV("\\@firstoftwo", function(e10) {
    return { tokens: e10.consumeArgs(2)[0], numArgs: 0 };
  }), rV("\\@secondoftwo", function(e10) {
    return { tokens: e10.consumeArgs(2)[1], numArgs: 0 };
  }), rV("\\@ifnextchar", function(e10) {
    var t10 = e10.consumeArgs(3);
    e10.consumeSpaces();
    var r10 = e10.future();
    return 1 === t10[0].length && t10[0][0].text === r10.text ? { tokens: t10[1], numArgs: 0 } : { tokens: t10[2], numArgs: 0 };
  }), rV("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), rV("\\TextOrMath", function(e10) {
    var t10 = e10.consumeArgs(2);
    return "text" === e10.mode ? { tokens: t10[0], numArgs: 0 } : { tokens: t10[1], numArgs: 0 };
  });
  var az = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, A: 10, b: 11, B: 11, c: 12, C: 12, d: 13, D: 13, e: 14, E: 14, f: 15, F: 15 };
  rV("\\char", function(e10) {
    var r10, a2, n2 = e10.popToken(), i2 = 0;
    if ("'" === n2.text) r10 = 8, n2 = e10.popToken();
    else if ('"' === n2.text) r10 = 16, n2 = e10.popToken();
    else if ("`" === n2.text) if ("\\" === (n2 = e10.popToken()).text[0]) i2 = n2.text.charCodeAt(1);
    else if ("EOF" === n2.text) throw new t("\\char` missing argument");
    else i2 = n2.text.charCodeAt(0);
    else r10 = 10;
    if (r10) {
      if (null == (i2 = az[n2.text]) || i2 >= r10) throw new t("Invalid base-" + r10 + " digit " + n2.text);
      for (; null != (a2 = az[e10.future().text]) && a2 < r10; ) i2 *= r10, i2 += a2, e10.popToken();
    }
    return "\\@char{" + i2 + "}";
  });
  var aS = (e10, r10, a2, n2) => {
    var i2 = e10.consumeArg().tokens;
    if (1 !== i2.length) throw new t("\\newcommand's first argument must be a macro name");
    var s2 = i2[0].text, o2 = e10.isDefined(s2);
    if (o2 && !r10) throw new t("\\newcommand{" + s2 + "} attempting to redefine " + s2 + "; use \\renewcommand");
    if (!o2 && !a2) throw new t("\\renewcommand{" + s2 + "} when command " + s2 + " does not yet exist; use \\newcommand");
    var l2 = 0;
    if (1 === (i2 = e10.consumeArg().tokens).length && "[" === i2[0].text) {
      for (var h2 = "", m2 = e10.expandNextToken(); "]" !== m2.text && "EOF" !== m2.text; ) h2 += m2.text, m2 = e10.expandNextToken();
      if (!h2.match(/^\s*[0-9]+\s*$/)) throw new t("Invalid number of arguments: " + h2);
      l2 = parseInt(h2), i2 = e10.consumeArg().tokens;
    }
    return o2 && n2 || e10.macros.set(s2, { tokens: i2, numArgs: l2 }), "";
  };
  rV("\\newcommand", (e10) => aS(e10, false, true, false)), rV("\\renewcommand", (e10) => aS(e10, true, false, false)), rV("\\providecommand", (e10) => aS(e10, true, true, true)), rV("\\message", (e10) => (console.log(e10.consumeArgs(1)[0].reverse().map((e11) => e11.text).join("")), "")), rV("\\errmessage", (e10) => (console.error(e10.consumeArgs(1)[0].reverse().map((e11) => e11.text).join("")), "")), rV("\\show", (e10) => {
    var t10 = e10.popToken(), r10 = t10.text;
    return console.log(t10, e10.macros.get(r10), to[r10], et.math[r10], et.text[r10]), "";
  }), rV("\\bgroup", "{"), rV("\\egroup", "}"), rV("~", "\\nobreakspace"), rV("\\lq", "`"), rV("\\rq", "'"), rV("\\aa", "\\r a"), rV("\\AA", "\\r A"), rV("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}"), rV("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), rV("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}"), rV("\u212C", "\\mathscr{B}"), rV("\u2130", "\\mathscr{E}"), rV("\u2131", "\\mathscr{F}"), rV("\u210B", "\\mathscr{H}"), rV("\u2110", "\\mathscr{I}"), rV("\u2112", "\\mathscr{L}"), rV("\u2133", "\\mathscr{M}"), rV("\u211B", "\\mathscr{R}"), rV("\u212D", "\\mathfrak{C}"), rV("\u210C", "\\mathfrak{H}"), rV("\u2128", "\\mathfrak{Z}"), rV("\\Bbbk", "\\Bbb{k}"), rV("\\llap", "\\mathllap{\\textrm{#1}}"), rV("\\rlap", "\\mathrlap{\\textrm{#1}}"), rV("\\clap", "\\mathclap{\\textrm{#1}}"), rV("\\mathstrut", "\\vphantom{(}"), rV("\\underbar", "\\underline{\\text{#1}}"), rV("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}'), rV("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}"), rV("\\ne", "\\neq"), rV("\u2260", "\\neq"), rV("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}"), rV("\u2209", "\\notin"), rV("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}"), rV("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}"), rV("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}"), rV("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}"), rV("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}"), rV("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}"), rV("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}"), rV("\u27C2", "\\perp"), rV("\u203C", "\\mathclose{!\\mkern-0.8mu!}"), rV("\u220C", "\\notni"), rV("\u231C", "\\ulcorner"), rV("\u231D", "\\urcorner"), rV("\u231E", "\\llcorner"), rV("\u231F", "\\lrcorner"), rV("\xA9", "\\copyright"), rV("\xAE", "\\textregistered"), rV("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}'), rV("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}'), rV("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}'), rV("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}'), rV("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), rV("\u22EE", "\\vdots"), rV("\\varGamma", "\\mathit{\\Gamma}"), rV("\\varDelta", "\\mathit{\\Delta}"), rV("\\varTheta", "\\mathit{\\Theta}"), rV("\\varLambda", "\\mathit{\\Lambda}"), rV("\\varXi", "\\mathit{\\Xi}"), rV("\\varPi", "\\mathit{\\Pi}"), rV("\\varSigma", "\\mathit{\\Sigma}"), rV("\\varUpsilon", "\\mathit{\\Upsilon}"), rV("\\varPhi", "\\mathit{\\Phi}"), rV("\\varPsi", "\\mathit{\\Psi}"), rV("\\varOmega", "\\mathit{\\Omega}"), rV("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), rV("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), rV("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), rV("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), rV("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), rV("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), rV("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), rV("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
  var aM = { ",": "\\dotsc", "\\not": "\\dotsb", "+": "\\dotsb", "=": "\\dotsb", "<": "\\dotsb", ">": "\\dotsb", "-": "\\dotsb", "*": "\\dotsb", ":": "\\dotsb", "\\DOTSB": "\\dotsb", "\\coprod": "\\dotsb", "\\bigvee": "\\dotsb", "\\bigwedge": "\\dotsb", "\\biguplus": "\\dotsb", "\\bigcap": "\\dotsb", "\\bigcup": "\\dotsb", "\\prod": "\\dotsb", "\\sum": "\\dotsb", "\\bigotimes": "\\dotsb", "\\bigoplus": "\\dotsb", "\\bigodot": "\\dotsb", "\\bigsqcup": "\\dotsb", "\\And": "\\dotsb", "\\longrightarrow": "\\dotsb", "\\Longrightarrow": "\\dotsb", "\\longleftarrow": "\\dotsb", "\\Longleftarrow": "\\dotsb", "\\longleftrightarrow": "\\dotsb", "\\Longleftrightarrow": "\\dotsb", "\\mapsto": "\\dotsb", "\\longmapsto": "\\dotsb", "\\hookrightarrow": "\\dotsb", "\\doteq": "\\dotsb", "\\mathbin": "\\dotsb", "\\mathrel": "\\dotsb", "\\relbar": "\\dotsb", "\\Relbar": "\\dotsb", "\\xrightarrow": "\\dotsb", "\\xleftarrow": "\\dotsb", "\\DOTSI": "\\dotsi", "\\int": "\\dotsi", "\\oint": "\\dotsi", "\\iint": "\\dotsi", "\\iiint": "\\dotsi", "\\iiiint": "\\dotsi", "\\idotsint": "\\dotsi", "\\DOTSX": "\\dotsx" }, aA = /* @__PURE__ */ new Set(["bin", "rel"]);
  rV("\\dots", function(e10) {
    var t10 = "\\dotso", r10 = e10.expandAfterFuture().text;
    return r10 in aM ? t10 = aM[r10] : "\\not" === r10.slice(0, 4) ? t10 = "\\dotsb" : r10 in et.math && aA.has(et.math[r10].group) && (t10 = "\\dotsb"), t10;
  });
  var aT = { ")": true, "]": true, "\\rbrack": true, "\\}": true, "\\rbrace": true, "\\rangle": true, "\\rceil": true, "\\rfloor": true, "\\rgroup": true, "\\rmoustache": true, "\\right": true, "\\bigr": true, "\\biggr": true, "\\Bigr": true, "\\Biggr": true, $: true, ";": true, ".": true, ",": true };
  rV("\\dotso", function(e10) {
    return e10.future().text in aT ? "\\ldots\\," : "\\ldots";
  }), rV("\\dotsc", function(e10) {
    var t10 = e10.future().text;
    return t10 in aT && "," !== t10 ? "\\ldots\\," : "\\ldots";
  }), rV("\\cdots", function(e10) {
    return e10.future().text in aT ? "\\@cdots\\," : "\\@cdots";
  }), rV("\\dotsb", "\\cdots"), rV("\\dotsm", "\\cdots"), rV("\\dotsi", "\\!\\cdots"), rV("\\dotsx", "\\ldots\\,"), rV("\\DOTSI", "\\relax"), rV("\\DOTSB", "\\relax"), rV("\\DOTSX", "\\relax"), rV("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), rV("\\,", "\\tmspace+{3mu}{.1667em}"), rV("\\thinspace", "\\,"), rV("\\>", "\\mskip{4mu}"), rV("\\:", "\\tmspace+{4mu}{.2222em}"), rV("\\medspace", "\\:"), rV("\\;", "\\tmspace+{5mu}{.2777em}"), rV("\\thickspace", "\\;"), rV("\\!", "\\tmspace-{3mu}{.1667em}"), rV("\\negthinspace", "\\!"), rV("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), rV("\\negthickspace", "\\tmspace-{5mu}{.277em}"), rV("\\enspace", "\\kern.5em "), rV("\\enskip", "\\hskip.5em\\relax"), rV("\\quad", "\\hskip1em\\relax"), rV("\\qquad", "\\hskip2em\\relax"), rV("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), rV("\\tag@paren", "\\tag@literal{({#1})}"), rV("\\tag@literal", (e10) => {
    if (e10.macros.get("\\df@tag")) throw new t("Multiple \\tag");
    return "\\gdef\\df@tag{\\text{#1}}";
  }), rV("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), rV("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), rV("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), rV("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), rV("\\newline", "\\\\\\relax"), rV("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
  var aC = O($["Main-Regular"][84][1] - 0.7 * $["Main-Regular"][65][1]);
  rV("\\LaTeX", "\\textrm{\\html@mathml{L\\kern-.36em\\raisebox{" + aC + "}{\\scriptstyle A}\\kern-.15em\\TeX}{LaTeX}}"), rV("\\KaTeX", "\\textrm{\\html@mathml{K\\kern-.17em\\raisebox{" + aC + "}{\\scriptstyle A}\\kern-.15em\\TeX}{KaTeX}}"), rV("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), rV("\\@hspace", "\\hskip #1\\relax"), rV("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), rV("\\ordinarycolon", ":"), rV("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), rV("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}'), rV("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}'), rV("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}'), rV("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}'), rV("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}'), rV("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}'), rV("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}'), rV("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}'), rV("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}'), rV("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}'), rV("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}'), rV("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}'), rV("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}'), rV("\u2237", "\\dblcolon"), rV("\u2239", "\\eqcolon"), rV("\u2254", "\\coloneqq"), rV("\u2255", "\\eqqcolon"), rV("\u2A74", "\\Coloneqq"), rV("\\ratio", "\\vcentcolon"), rV("\\coloncolon", "\\dblcolon"), rV("\\colonequals", "\\coloneqq"), rV("\\coloncolonequals", "\\Coloneqq"), rV("\\equalscolon", "\\eqqcolon"), rV("\\equalscoloncolon", "\\Eqqcolon"), rV("\\colonminus", "\\coloneq"), rV("\\coloncolonminus", "\\Coloneq"), rV("\\minuscolon", "\\eqcolon"), rV("\\minuscoloncolon", "\\Eqcolon"), rV("\\coloncolonapprox", "\\Colonapprox"), rV("\\coloncolonsim", "\\Colonsim"), rV("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), rV("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), rV("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), rV("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), rV("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}"), rV("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), rV("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), rV("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), rV("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), rV("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), rV("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), rV("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), rV("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), rV("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}"), rV("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}"), rV("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}"), rV("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}"), rV("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}"), rV("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}"), rV("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}"), rV("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}"), rV("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}"), rV("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}"), rV("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}"), rV("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}"), rV("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}"), rV("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}"), rV("\\imath", "\\html@mathml{\\@imath}{\u0131}"), rV("\\jmath", "\\html@mathml{\\@jmath}{\u0237}"), rV("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}"), rV("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}"), rV("\u27E6", "\\llbracket"), rV("\u27E7", "\\rrbracket"), rV("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}"), rV("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}"), rV("\u21A4", "\\mapsfrom"), rV("\\mapsfrom", "\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`\u21A4}}"), rV("\u2983", "\\lBrace"), rV("\u2984", "\\rBrace"), rV("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}"), rV("\u29B5", "\\minuso"), rV("\\darr", "\\downarrow"), rV("\\dArr", "\\Downarrow"), rV("\\Darr", "\\Downarrow"), rV("\\lang", "\\langle"), rV("\\rang", "\\rangle"), rV("\\uarr", "\\uparrow"), rV("\\uArr", "\\Uparrow"), rV("\\Uarr", "\\Uparrow"), rV("\\N", "\\mathbb{N}"), rV("\\R", "\\mathbb{R}"), rV("\\Z", "\\mathbb{Z}"), rV("\\alef", "\\aleph"), rV("\\alefsym", "\\aleph"), rV("\\Alpha", "\\mathrm{A}"), rV("\\Beta", "\\mathrm{B}"), rV("\\bull", "\\bullet"), rV("\\Chi", "\\mathrm{X}"), rV("\\clubs", "\\clubsuit"), rV("\\cnums", "\\mathbb{C}"), rV("\\Complex", "\\mathbb{C}"), rV("\\Dagger", "\\ddagger"), rV("\\diamonds", "\\diamondsuit"), rV("\\empty", "\\emptyset"), rV("\\Epsilon", "\\mathrm{E}"), rV("\\Eta", "\\mathrm{H}"), rV("\\exist", "\\exists"), rV("\\harr", "\\leftrightarrow"), rV("\\hArr", "\\Leftrightarrow"), rV("\\Harr", "\\Leftrightarrow"), rV("\\hearts", "\\heartsuit"), rV("\\image", "\\Im"), rV("\\infin", "\\infty"), rV("\\Iota", "\\mathrm{I}"), rV("\\isin", "\\in"), rV("\\Kappa", "\\mathrm{K}"), rV("\\larr", "\\leftarrow"), rV("\\lArr", "\\Leftarrow"), rV("\\Larr", "\\Leftarrow"), rV("\\lrarr", "\\leftrightarrow"), rV("\\lrArr", "\\Leftrightarrow"), rV("\\Lrarr", "\\Leftrightarrow"), rV("\\Mu", "\\mathrm{M}"), rV("\\natnums", "\\mathbb{N}"), rV("\\Nu", "\\mathrm{N}"), rV("\\Omicron", "\\mathrm{O}"), rV("\\plusmn", "\\pm"), rV("\\rarr", "\\rightarrow"), rV("\\rArr", "\\Rightarrow"), rV("\\Rarr", "\\Rightarrow"), rV("\\real", "\\Re"), rV("\\reals", "\\mathbb{R}"), rV("\\Reals", "\\mathbb{R}"), rV("\\Rho", "\\mathrm{P}"), rV("\\sdot", "\\cdot"), rV("\\sect", "\\S"), rV("\\spades", "\\spadesuit"), rV("\\sub", "\\subset"), rV("\\sube", "\\subseteq"), rV("\\supe", "\\supseteq"), rV("\\Tau", "\\mathrm{T}"), rV("\\thetasym", "\\vartheta"), rV("\\weierp", "\\wp"), rV("\\Zeta", "\\mathrm{Z}"), rV("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), rV("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), rV("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), rV("\\bra", "\\mathinner{\\langle{#1}|}"), rV("\\ket", "\\mathinner{|{#1}\\rangle}"), rV("\\braket", "\\mathinner{\\langle{#1}\\rangle}"), rV("\\Bra", "\\left\\langle#1\\right|"), rV("\\Ket", "\\left|#1\\right\\rangle");
  var aq = (e10) => (t10) => {
    var r10 = t10.consumeArg().tokens, a2 = t10.consumeArg().tokens, n2 = t10.consumeArg().tokens, i2 = t10.consumeArg().tokens, s2 = t10.macros.get("|"), o2 = t10.macros.get("\\|");
    t10.macros.beginGroup();
    var l2 = (t11) => (r11) => {
      e10 && (r11.macros.set("|", s2), n2.length && r11.macros.set("\\|", o2));
      var i3 = t11;
      return !t11 && n2.length && "|" === r11.future().text && (r11.popToken(), i3 = true), { tokens: i3 ? n2 : a2, numArgs: 0 };
    };
    t10.macros.set("|", l2(false)), n2.length && t10.macros.set("\\|", l2(true));
    var h2 = t10.consumeArg().tokens, m2 = t10.expandTokens([...i2, ...h2, ...r10]);
    return t10.macros.endGroup(), { tokens: m2.reverse(), numArgs: 0 };
  };
  rV("\\bra@ket", aq(false)), rV("\\bra@set", aq(true)), rV("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"), rV("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"), rV("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"), rV("\\angln", "{\\angl n}"), rV("\\blue", "\\textcolor{##6495ed}{#1}"), rV("\\orange", "\\textcolor{##ffa500}{#1}"), rV("\\pink", "\\textcolor{##ff00af}{#1}"), rV("\\red", "\\textcolor{##df0030}{#1}"), rV("\\green", "\\textcolor{##28ae7b}{#1}"), rV("\\gray", "\\textcolor{gray}{#1}"), rV("\\purple", "\\textcolor{##9d38bd}{#1}"), rV("\\blueA", "\\textcolor{##ccfaff}{#1}"), rV("\\blueB", "\\textcolor{##80f6ff}{#1}"), rV("\\blueC", "\\textcolor{##63d9ea}{#1}"), rV("\\blueD", "\\textcolor{##11accd}{#1}"), rV("\\blueE", "\\textcolor{##0c7f99}{#1}"), rV("\\tealA", "\\textcolor{##94fff5}{#1}"), rV("\\tealB", "\\textcolor{##26edd5}{#1}"), rV("\\tealC", "\\textcolor{##01d1c1}{#1}"), rV("\\tealD", "\\textcolor{##01a995}{#1}"), rV("\\tealE", "\\textcolor{##208170}{#1}"), rV("\\greenA", "\\textcolor{##b6ffb0}{#1}"), rV("\\greenB", "\\textcolor{##8af281}{#1}"), rV("\\greenC", "\\textcolor{##74cf70}{#1}"), rV("\\greenD", "\\textcolor{##1fab54}{#1}"), rV("\\greenE", "\\textcolor{##0d923f}{#1}"), rV("\\goldA", "\\textcolor{##ffd0a9}{#1}"), rV("\\goldB", "\\textcolor{##ffbb71}{#1}"), rV("\\goldC", "\\textcolor{##ff9c39}{#1}"), rV("\\goldD", "\\textcolor{##e07d10}{#1}"), rV("\\goldE", "\\textcolor{##a75a05}{#1}"), rV("\\redA", "\\textcolor{##fca9a9}{#1}"), rV("\\redB", "\\textcolor{##ff8482}{#1}"), rV("\\redC", "\\textcolor{##f9685d}{#1}"), rV("\\redD", "\\textcolor{##e84d39}{#1}"), rV("\\redE", "\\textcolor{##bc2612}{#1}"), rV("\\maroonA", "\\textcolor{##ffbde0}{#1}"), rV("\\maroonB", "\\textcolor{##ff92c6}{#1}"), rV("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), rV("\\maroonD", "\\textcolor{##ca337c}{#1}"), rV("\\maroonE", "\\textcolor{##9e034e}{#1}"), rV("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), rV("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), rV("\\purpleC", "\\textcolor{##aa87ff}{#1}"), rV("\\purpleD", "\\textcolor{##7854ab}{#1}"), rV("\\purpleE", "\\textcolor{##543b78}{#1}"), rV("\\mintA", "\\textcolor{##f5f9e8}{#1}"), rV("\\mintB", "\\textcolor{##edf2df}{#1}"), rV("\\mintC", "\\textcolor{##e0e5cc}{#1}"), rV("\\grayA", "\\textcolor{##f6f7f7}{#1}"), rV("\\grayB", "\\textcolor{##f0f1f2}{#1}"), rV("\\grayC", "\\textcolor{##e3e5e6}{#1}"), rV("\\grayD", "\\textcolor{##d6d8da}{#1}"), rV("\\grayE", "\\textcolor{##babec2}{#1}"), rV("\\grayF", "\\textcolor{##888d93}{#1}"), rV("\\grayG", "\\textcolor{##626569}{#1}"), rV("\\grayH", "\\textcolor{##3b3e40}{#1}"), rV("\\grayI", "\\textcolor{##21242c}{#1}"), rV("\\kaBlue", "\\textcolor{##314453}{#1}"), rV("\\kaGreen", "\\textcolor{##71B307}{#1}");
  var aB = { "^": true, _: true, "\\limits": true, "\\nolimits": true };
  class aI {
    constructor(e10, t10, r10) {
      this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = t10, this.expansionCount = 0, this.feed(e10), this.macros = new ak(rP, t10.macros), this.mode = r10, this.stack = [];
    }
    feed(e10) {
      this.lexer = new aw(e10, this.settings);
    }
    switchMode(e10) {
      this.mode = e10;
    }
    beginGroup() {
      this.macros.beginGroup();
    }
    endGroup() {
      this.macros.endGroup();
    }
    endGroups() {
      this.macros.endGroups();
    }
    future() {
      return 0 === this.stack.length && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
    }
    popToken() {
      return this.future(), this.stack.pop();
    }
    pushToken(e10) {
      this.stack.push(e10);
    }
    pushTokens(e10) {
      this.stack.push(...e10);
    }
    scanArgument(e10) {
      if (e10) {
        if (this.consumeSpaces(), "[" !== this.future().text) return null;
        var t10, r10, a2 = this.popToken(), n2 = this.consumeArg(["]"]);
        r10 = n2.tokens, t10 = n2.end;
      } else {
        var i2 = this.consumeArg();
        r10 = i2.tokens, a2 = i2.start, t10 = i2.end;
      }
      return this.pushToken(new rU("EOF", t10.loc)), this.pushTokens(r10), new rU("", rG.range(a2, t10));
    }
    consumeSpaces() {
      for (; ; ) if (" " === this.future().text) this.stack.pop();
      else break;
    }
    consumeArg(e10) {
      var r10, a2 = [], n2 = e10 && e10.length > 0;
      n2 || this.consumeSpaces();
      var i2 = this.future(), s2 = 0, o2 = 0;
      do {
        if (r10 = this.popToken(), a2.push(r10), "{" === r10.text) ++s2;
        else if ("}" === r10.text) {
          if (-1 == --s2) throw new t("Extra }", r10);
        } else if ("EOF" === r10.text) throw new t("Unexpected end of input in a macro argument, expected '" + (e10 && n2 ? e10[o2] : "}") + "'", r10);
        if (e10 && n2) if ((0 === s2 || 1 === s2 && "{" === e10[o2]) && r10.text === e10[o2]) {
          if (++o2 === e10.length) {
            a2.splice(-o2, o2);
            break;
          }
        } else o2 = 0;
      } while (0 !== s2 || n2);
      return "{" === i2.text && "}" === a2[a2.length - 1].text && (a2.pop(), a2.shift()), a2.reverse(), { tokens: a2, start: i2, end: r10 };
    }
    consumeArgs(e10, r10) {
      if (r10) {
        if (r10.length !== e10 + 1) throw new t("The length of delimiters doesn't match the number of args!");
        for (var a2 = r10[0], n2 = 0; n2 < a2.length; n2++) {
          var i2 = this.popToken();
          if (a2[n2] !== i2.text) throw new t("Use of the macro doesn't match its definition", i2);
        }
      }
      for (var s2 = [], o2 = 0; o2 < e10; o2++) s2.push(this.consumeArg(r10 && r10[o2 + 1]).tokens);
      return s2;
    }
    countExpansion(e10) {
      if (this.expansionCount += e10, this.expansionCount > this.settings.maxExpand) throw new t("Too many expansions: infinite loop or need to increase maxExpand setting");
    }
    expandOnce(e10) {
      var r10 = this.popToken(), a2 = r10.text, n2 = r10.noexpand ? null : this._getExpansion(a2);
      if (null == n2 || e10 && n2.unexpandable) {
        if (e10 && null == n2 && "\\" === a2[0] && !this.isDefined(a2)) throw new t("Undefined control sequence: " + a2);
        return this.pushToken(r10), false;
      }
      this.countExpansion(1);
      var i2 = n2.tokens, s2 = this.consumeArgs(n2.numArgs, n2.delimiters);
      if (n2.numArgs) {
        i2 = i2.slice();
        for (var o2 = i2.length - 1; o2 >= 0; --o2) {
          var l2 = i2[o2];
          if ("#" === l2.text) {
            if (0 === o2) throw new t("Incomplete placeholder at end of macro body", l2);
            if ("#" === (l2 = i2[--o2]).text) i2.splice(o2 + 1, 1);
            else if (/^[1-9]$/.test(l2.text)) i2.splice(o2, 2, ...s2[l2.text - 1]);
            else throw new t("Not a valid argument number", l2);
          }
        }
      }
      return this.pushTokens(i2), i2.length;
    }
    expandAfterFuture() {
      return this.expandOnce(), this.future();
    }
    expandNextToken() {
      for (; ; ) if (false === this.expandOnce()) {
        var e10 = this.stack.pop();
        return e10.treatAsRelax && (e10.text = "\\relax"), e10;
      }
    }
    expandMacro(e10) {
      return this.macros.has(e10) ? this.expandTokens([new rU(e10)]) : void 0;
    }
    expandTokens(e10) {
      var t10 = [], r10 = this.stack.length;
      for (this.pushTokens(e10); this.stack.length > r10; ) if (false === this.expandOnce(true)) {
        var a2 = this.stack.pop();
        a2.treatAsRelax && (a2.noexpand = false, a2.treatAsRelax = false), t10.push(a2);
      }
      return this.countExpansion(t10.length), t10;
    }
    expandMacroAsText(e10) {
      var t10 = this.expandMacro(e10);
      return t10 ? t10.map((e11) => e11.text).join("") : t10;
    }
    _getExpansion(e10) {
      var t10 = this.macros.get(e10);
      if (null == t10) return t10;
      if (1 === e10.length) {
        var r10 = this.lexer.catcodes[e10];
        if (null != r10 && 13 !== r10) return;
      }
      var a2 = "function" == typeof t10 ? t10(this) : t10;
      if ("string" == typeof a2) {
        var n2 = 0;
        if (a2.includes("#")) for (var i2 = a2.replace(/##/g, ""); i2.includes("#" + (n2 + 1)); ) ++n2;
        for (var s2 = new aw(a2, this.settings), o2 = [], l2 = s2.lex(); "EOF" !== l2.text; ) o2.push(l2), l2 = s2.lex();
        return o2.reverse(), { tokens: o2, numArgs: n2 };
      }
      return a2;
    }
    isDefined(e10) {
      return this.macros.has(e10) || Object.prototype.hasOwnProperty.call(to, e10) || Object.prototype.hasOwnProperty.call(et.math, e10) || Object.prototype.hasOwnProperty.call(et.text, e10) || Object.prototype.hasOwnProperty.call(aB, e10);
    }
    isExpandable(e10) {
      var t10 = this.macros.get(e10);
      return null != t10 ? "string" == typeof t10 || "function" == typeof t10 || !t10.unexpandable : Object.prototype.hasOwnProperty.call(to, e10) && !to[e10].primitive;
    }
  }
  var aH = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, aR = Object.freeze({ "\u208A": "+", "\u208B": "-", "\u208C": "=", "\u208D": "(", "\u208E": ")", "\u2080": "0", "\u2081": "1", "\u2082": "2", "\u2083": "3", "\u2084": "4", "\u2085": "5", "\u2086": "6", "\u2087": "7", "\u2088": "8", "\u2089": "9", "\u2090": "a", "\u2091": "e", "\u2095": "h", "\u1D62": "i", "\u2C7C": "j", "\u2096": "k", "\u2097": "l", "\u2098": "m", "\u2099": "n", "\u2092": "o", "\u209A": "p", "\u1D63": "r", "\u209B": "s", "\u209C": "t", "\u1D64": "u", "\u1D65": "v", "\u2093": "x", "\u1D66": "\u03B2", "\u1D67": "\u03B3", "\u1D68": "\u03C1", "\u1D69": "\u03D5", "\u1D6A": "\u03C7", "\u207A": "+", "\u207B": "-", "\u207C": "=", "\u207D": "(", "\u207E": ")", "\u2070": "0", "\xB9": "1", "\xB2": "2", "\xB3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u1D2C": "A", "\u1D2E": "B", "\u1D30": "D", "\u1D31": "E", "\u1D33": "G", "\u1D34": "H", "\u1D35": "I", "\u1D36": "J", "\u1D37": "K", "\u1D38": "L", "\u1D39": "M", "\u1D3A": "N", "\u1D3C": "O", "\u1D3E": "P", "\u1D3F": "R", "\u1D40": "T", "\u1D41": "U", "\u2C7D": "V", "\u1D42": "W", "\u1D43": "a", "\u1D47": "b", "\u1D9C": "c", "\u1D48": "d", "\u1D49": "e", "\u1DA0": "f", "\u1D4D": "g", \u02B0: "h", "\u2071": "i", \u02B2: "j", "\u1D4F": "k", \u02E1: "l", "\u1D50": "m", \u207F: "n", "\u1D52": "o", "\u1D56": "p", \u02B3: "r", \u02E2: "s", "\u1D57": "t", "\u1D58": "u", "\u1D5B": "v", \u02B7: "w", \u02E3: "x", \u02B8: "y", "\u1DBB": "z", "\u1D5D": "\u03B2", "\u1D5E": "\u03B3", "\u1D5F": "\u03B4", "\u1D60": "\u03D5", "\u1D61": "\u03C7", "\u1DBF": "\u03B8" }), aO = { "\u0301": { text: "\\'", math: "\\acute" }, "\u0300": { text: "\\`", math: "\\grave" }, "\u0308": { text: '\\"', math: "\\ddot" }, "\u0303": { text: "\\~", math: "\\tilde" }, "\u0304": { text: "\\=", math: "\\bar" }, "\u0306": { text: "\\u", math: "\\breve" }, "\u030C": { text: "\\v", math: "\\check" }, "\u0302": { text: "\\^", math: "\\hat" }, "\u0307": { text: "\\.", math: "\\dot" }, "\u030A": { text: "\\r", math: "\\mathring" }, "\u030B": { text: "\\H" }, "\u0327": { text: "\\c" } }, aE = { \u00E1: "a\u0301", \u00E0: "a\u0300", \u00E4: "a\u0308", \u01DF: "a\u0308\u0304", \u00E3: "a\u0303", \u0101: "a\u0304", \u0103: "a\u0306", \u1EAF: "a\u0306\u0301", \u1EB1: "a\u0306\u0300", \u1EB5: "a\u0306\u0303", \u01CE: "a\u030C", \u00E2: "a\u0302", \u1EA5: "a\u0302\u0301", \u1EA7: "a\u0302\u0300", \u1EAB: "a\u0302\u0303", \u0227: "a\u0307", \u01E1: "a\u0307\u0304", \u00E5: "a\u030A", \u01FB: "a\u030A\u0301", \u1E03: "b\u0307", \u0107: "c\u0301", \u1E09: "c\u0327\u0301", \u010D: "c\u030C", \u0109: "c\u0302", \u010B: "c\u0307", \u00E7: "c\u0327", \u010F: "d\u030C", \u1E0B: "d\u0307", \u1E11: "d\u0327", \u00E9: "e\u0301", \u00E8: "e\u0300", \u00EB: "e\u0308", \u1EBD: "e\u0303", \u0113: "e\u0304", \u1E17: "e\u0304\u0301", \u1E15: "e\u0304\u0300", \u0115: "e\u0306", \u1E1D: "e\u0327\u0306", \u011B: "e\u030C", \u00EA: "e\u0302", \u1EBF: "e\u0302\u0301", \u1EC1: "e\u0302\u0300", \u1EC5: "e\u0302\u0303", \u0117: "e\u0307", \u0229: "e\u0327", \u1E1F: "f\u0307", \u01F5: "g\u0301", \u1E21: "g\u0304", \u011F: "g\u0306", \u01E7: "g\u030C", \u011D: "g\u0302", \u0121: "g\u0307", \u0123: "g\u0327", \u1E27: "h\u0308", \u021F: "h\u030C", \u0125: "h\u0302", \u1E23: "h\u0307", \u1E29: "h\u0327", \u00ED: "i\u0301", \u00EC: "i\u0300", \u00EF: "i\u0308", \u1E2F: "i\u0308\u0301", \u0129: "i\u0303", \u012B: "i\u0304", \u012D: "i\u0306", \u01D0: "i\u030C", \u00EE: "i\u0302", \u01F0: "j\u030C", \u0135: "j\u0302", \u1E31: "k\u0301", \u01E9: "k\u030C", \u0137: "k\u0327", \u013A: "l\u0301", \u013E: "l\u030C", \u013C: "l\u0327", \u1E3F: "m\u0301", \u1E41: "m\u0307", \u0144: "n\u0301", \u01F9: "n\u0300", \u00F1: "n\u0303", \u0148: "n\u030C", \u1E45: "n\u0307", \u0146: "n\u0327", \u00F3: "o\u0301", \u00F2: "o\u0300", \u00F6: "o\u0308", \u022B: "o\u0308\u0304", \u00F5: "o\u0303", \u1E4D: "o\u0303\u0301", \u1E4F: "o\u0303\u0308", \u022D: "o\u0303\u0304", \u014D: "o\u0304", \u1E53: "o\u0304\u0301", \u1E51: "o\u0304\u0300", \u014F: "o\u0306", \u01D2: "o\u030C", \u00F4: "o\u0302", \u1ED1: "o\u0302\u0301", \u1ED3: "o\u0302\u0300", \u1ED7: "o\u0302\u0303", \u022F: "o\u0307", \u0231: "o\u0307\u0304", \u0151: "o\u030B", \u1E55: "p\u0301", \u1E57: "p\u0307", \u0155: "r\u0301", \u0159: "r\u030C", \u1E59: "r\u0307", \u0157: "r\u0327", \u015B: "s\u0301", \u1E65: "s\u0301\u0307", \u0161: "s\u030C", \u1E67: "s\u030C\u0307", \u015D: "s\u0302", \u1E61: "s\u0307", \u015F: "s\u0327", \u1E97: "t\u0308", \u0165: "t\u030C", \u1E6B: "t\u0307", \u0163: "t\u0327", \u00FA: "u\u0301", \u00F9: "u\u0300", \u00FC: "u\u0308", \u01D8: "u\u0308\u0301", \u01DC: "u\u0308\u0300", \u01D6: "u\u0308\u0304", \u01DA: "u\u0308\u030C", \u0169: "u\u0303", \u1E79: "u\u0303\u0301", \u016B: "u\u0304", \u1E7B: "u\u0304\u0308", \u016D: "u\u0306", \u01D4: "u\u030C", \u00FB: "u\u0302", \u016F: "u\u030A", \u0171: "u\u030B", \u1E7D: "v\u0303", \u1E83: "w\u0301", \u1E81: "w\u0300", \u1E85: "w\u0308", \u0175: "w\u0302", \u1E87: "w\u0307", \u1E98: "w\u030A", \u1E8D: "x\u0308", \u1E8B: "x\u0307", \u00FD: "y\u0301", \u1EF3: "y\u0300", \u00FF: "y\u0308", \u1EF9: "y\u0303", \u0233: "y\u0304", \u0177: "y\u0302", \u1E8F: "y\u0307", \u1E99: "y\u030A", \u017A: "z\u0301", \u017E: "z\u030C", \u1E91: "z\u0302", \u017C: "z\u0307", \u00C1: "A\u0301", \u00C0: "A\u0300", \u00C4: "A\u0308", \u01DE: "A\u0308\u0304", \u00C3: "A\u0303", \u0100: "A\u0304", \u0102: "A\u0306", \u1EAE: "A\u0306\u0301", \u1EB0: "A\u0306\u0300", \u1EB4: "A\u0306\u0303", \u01CD: "A\u030C", \u00C2: "A\u0302", \u1EA4: "A\u0302\u0301", \u1EA6: "A\u0302\u0300", \u1EAA: "A\u0302\u0303", \u0226: "A\u0307", \u01E0: "A\u0307\u0304", \u00C5: "A\u030A", \u01FA: "A\u030A\u0301", \u1E02: "B\u0307", \u0106: "C\u0301", \u1E08: "C\u0327\u0301", \u010C: "C\u030C", \u0108: "C\u0302", \u010A: "C\u0307", \u00C7: "C\u0327", \u010E: "D\u030C", \u1E0A: "D\u0307", \u1E10: "D\u0327", \u00C9: "E\u0301", \u00C8: "E\u0300", \u00CB: "E\u0308", \u1EBC: "E\u0303", \u0112: "E\u0304", \u1E16: "E\u0304\u0301", \u1E14: "E\u0304\u0300", \u0114: "E\u0306", \u1E1C: "E\u0327\u0306", \u011A: "E\u030C", \u00CA: "E\u0302", \u1EBE: "E\u0302\u0301", \u1EC0: "E\u0302\u0300", \u1EC4: "E\u0302\u0303", \u0116: "E\u0307", \u0228: "E\u0327", \u1E1E: "F\u0307", \u01F4: "G\u0301", \u1E20: "G\u0304", \u011E: "G\u0306", \u01E6: "G\u030C", \u011C: "G\u0302", \u0120: "G\u0307", \u0122: "G\u0327", \u1E26: "H\u0308", \u021E: "H\u030C", \u0124: "H\u0302", \u1E22: "H\u0307", \u1E28: "H\u0327", \u00CD: "I\u0301", \u00CC: "I\u0300", \u00CF: "I\u0308", \u1E2E: "I\u0308\u0301", \u0128: "I\u0303", \u012A: "I\u0304", \u012C: "I\u0306", \u01CF: "I\u030C", \u00CE: "I\u0302", \u0130: "I\u0307", \u0134: "J\u0302", \u1E30: "K\u0301", \u01E8: "K\u030C", \u0136: "K\u0327", \u0139: "L\u0301", \u013D: "L\u030C", \u013B: "L\u0327", \u1E3E: "M\u0301", \u1E40: "M\u0307", \u0143: "N\u0301", \u01F8: "N\u0300", \u00D1: "N\u0303", \u0147: "N\u030C", \u1E44: "N\u0307", \u0145: "N\u0327", \u00D3: "O\u0301", \u00D2: "O\u0300", \u00D6: "O\u0308", \u022A: "O\u0308\u0304", \u00D5: "O\u0303", \u1E4C: "O\u0303\u0301", \u1E4E: "O\u0303\u0308", \u022C: "O\u0303\u0304", \u014C: "O\u0304", \u1E52: "O\u0304\u0301", \u1E50: "O\u0304\u0300", \u014E: "O\u0306", \u01D1: "O\u030C", \u00D4: "O\u0302", \u1ED0: "O\u0302\u0301", \u1ED2: "O\u0302\u0300", \u1ED6: "O\u0302\u0303", \u022E: "O\u0307", \u0230: "O\u0307\u0304", \u0150: "O\u030B", \u1E54: "P\u0301", \u1E56: "P\u0307", \u0154: "R\u0301", \u0158: "R\u030C", \u1E58: "R\u0307", \u0156: "R\u0327", \u015A: "S\u0301", \u1E64: "S\u0301\u0307", \u0160: "S\u030C", \u1E66: "S\u030C\u0307", \u015C: "S\u0302", \u1E60: "S\u0307", \u015E: "S\u0327", \u0164: "T\u030C", \u1E6A: "T\u0307", \u0162: "T\u0327", \u00DA: "U\u0301", \u00D9: "U\u0300", \u00DC: "U\u0308", \u01D7: "U\u0308\u0301", \u01DB: "U\u0308\u0300", \u01D5: "U\u0308\u0304", \u01D9: "U\u0308\u030C", \u0168: "U\u0303", \u1E78: "U\u0303\u0301", \u016A: "U\u0304", \u1E7A: "U\u0304\u0308", \u016C: "U\u0306", \u01D3: "U\u030C", \u00DB: "U\u0302", \u016E: "U\u030A", \u0170: "U\u030B", \u1E7C: "V\u0303", \u1E82: "W\u0301", \u1E80: "W\u0300", \u1E84: "W\u0308", \u0174: "W\u0302", \u1E86: "W\u0307", \u1E8C: "X\u0308", \u1E8A: "X\u0307", \u00DD: "Y\u0301", \u1EF2: "Y\u0300", \u0178: "Y\u0308", \u1EF8: "Y\u0303", \u0232: "Y\u0304", \u0176: "Y\u0302", \u1E8E: "Y\u0307", \u0179: "Z\u0301", \u017D: "Z\u030C", \u1E90: "Z\u0302", \u017B: "Z\u0307", \u03AC: "\u03B1\u0301", \u1F70: "\u03B1\u0300", \u1FB1: "\u03B1\u0304", \u1FB0: "\u03B1\u0306", \u03AD: "\u03B5\u0301", \u1F72: "\u03B5\u0300", \u03AE: "\u03B7\u0301", \u1F74: "\u03B7\u0300", \u03AF: "\u03B9\u0301", \u1F76: "\u03B9\u0300", \u03CA: "\u03B9\u0308", \u0390: "\u03B9\u0308\u0301", \u1FD2: "\u03B9\u0308\u0300", \u1FD1: "\u03B9\u0304", \u1FD0: "\u03B9\u0306", \u03CC: "\u03BF\u0301", \u1F78: "\u03BF\u0300", \u03CD: "\u03C5\u0301", \u1F7A: "\u03C5\u0300", \u03CB: "\u03C5\u0308", \u03B0: "\u03C5\u0308\u0301", \u1FE2: "\u03C5\u0308\u0300", \u1FE1: "\u03C5\u0304", \u1FE0: "\u03C5\u0306", \u03CE: "\u03C9\u0301", \u1F7C: "\u03C9\u0300", \u038E: "\u03A5\u0301", \u1FEA: "\u03A5\u0300", \u03AB: "\u03A5\u0308", \u1FE9: "\u03A5\u0304", \u1FE8: "\u03A5\u0306", \u038F: "\u03A9\u0301", \u1FFA: "\u03A9\u0300" };
  class aN {
    constructor(e10, t10) {
      this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new aI(e10, t10, this.mode), this.settings = t10, this.leftrightDepth = 0, this.nextToken = null;
    }
    expect(e10, r10) {
      if (void 0 === r10 && (r10 = true), this.fetch().text !== e10) throw new t("Expected '" + e10 + "', got '" + this.fetch().text + "'", this.fetch());
      r10 && this.consume();
    }
    consume() {
      this.nextToken = null;
    }
    fetch() {
      return null == this.nextToken && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
    }
    switchMode(e10) {
      this.mode = e10, this.gullet.switchMode(e10);
    }
    parse() {
      this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
      try {
        var e10 = this.parseExpression(false);
        return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e10;
      } finally {
        this.gullet.endGroups();
      }
    }
    subparse(e10) {
      var t10 = this.nextToken;
      this.consume(), this.gullet.pushToken(new rU("}")), this.gullet.pushTokens(e10);
      var r10 = this.parseExpression(false);
      return this.expect("}"), this.nextToken = t10, r10;
    }
    parseExpression(e10, t10) {
      for (var r10 = []; ; ) {
        "math" === this.mode && this.consumeSpaces();
        var a2 = this.fetch();
        if (aN.endOfExpression.has(a2.text) || t10 && a2.text === t10 || e10 && to[a2.text] && to[a2.text].infix) break;
        var n2 = this.parseAtom(t10);
        if (n2) {
          if ("internal" === n2.type) continue;
        } else break;
        r10.push(n2);
      }
      return "text" === this.mode && this.formLigatures(r10), this.handleInfixNodes(r10);
    }
    handleInfixNodes(e10) {
      for (var r10 = -1, a2 = 0; a2 < e10.length; a2++) {
        var n2 = e10[a2];
        if ("infix" === n2.type) {
          if (-1 !== r10) throw new t("only one infix operator per group", n2.token);
          r10 = a2, i2 = n2.replaceWith;
        }
      }
      if (-1 === r10 || !i2) return e10;
      var i2, s2, o2, l2 = e10.slice(0, r10), h2 = e10.slice(r10 + 1);
      return s2 = 1 === l2.length && "ordgroup" === l2[0].type ? l2[0] : { type: "ordgroup", mode: this.mode, body: l2 }, o2 = 1 === h2.length && "ordgroup" === h2[0].type ? h2[0] : { type: "ordgroup", mode: this.mode, body: h2 }, ["\\\\abovefrac" === i2 ? this.callFunction(i2, [s2, e10[r10], o2], []) : this.callFunction(i2, [s2, o2], [])];
    }
    handleSupSubscript(e10) {
      var r10, a2 = this.fetch(), n2 = a2.text;
      this.consume(), this.consumeSpaces();
      do
        r10 = this.parseGroup(e10);
      while ((null == r10 ? void 0 : r10.type) === "internal");
      if (!r10) throw new t("Expected group after '" + n2 + "'", a2);
      return r10;
    }
    formatUnsupportedCmd(e10) {
      for (var t10 = [], r10 = 0; r10 < e10.length; r10++) t10.push({ type: "textord", mode: "text", text: e10[r10] });
      var a2 = { type: "text", mode: this.mode, body: t10 };
      return { type: "color", mode: this.mode, color: this.settings.errorColor, body: [a2] };
    }
    parseAtom(e10) {
      var r10, a2, n2 = this.parseGroup("atom", e10);
      if ((null == n2 ? void 0 : n2.type) === "internal" || "text" === this.mode) return n2;
      for (; ; ) {
        this.consumeSpaces();
        var i2 = this.fetch();
        if ("\\limits" === i2.text || "\\nolimits" === i2.text) {
          if (n2 && "op" === n2.type) n2.limits = "\\limits" === i2.text, n2.alwaysHandleSupSub = true;
          else if (n2 && "operatorname" === n2.type) n2.alwaysHandleSupSub && (n2.limits = "\\limits" === i2.text);
          else throw new t("Limit controls must follow a math operator", i2);
          this.consume();
        } else if ("^" === i2.text) {
          if (r10) throw new t("Double superscript", i2);
          r10 = this.handleSupSubscript("superscript");
        } else if ("_" === i2.text) {
          if (a2) throw new t("Double subscript", i2);
          a2 = this.handleSupSubscript("subscript");
        } else if ("'" === i2.text) {
          if (r10) throw new t("Double superscript", i2);
          var s2 = { type: "textord", mode: this.mode, text: "\\prime" }, o2 = [s2];
          for (this.consume(); "'" === this.fetch().text; ) o2.push(s2), this.consume();
          "^" === this.fetch().text && o2.push(this.handleSupSubscript("superscript")), r10 = { type: "ordgroup", mode: this.mode, body: o2 };
        } else if (aR[i2.text]) {
          var l2 = aH.test(i2.text), h2 = [];
          for (h2.push(new rU(aR[i2.text])), this.consume(); ; ) {
            var m2 = this.fetch().text;
            if (!aR[m2] || aH.test(m2) !== l2) break;
            h2.unshift(new rU(aR[m2])), this.consume();
          }
          var c2 = this.subparse(h2);
          l2 ? a2 = { type: "ordgroup", mode: "math", body: c2 } : r10 = { type: "ordgroup", mode: "math", body: c2 };
        } else break;
      }
      return r10 && a2 ? { type: "supsub", mode: this.mode, base: n2, sup: r10, sub: a2 } : r10 ? { type: "supsub", mode: this.mode, base: n2, sup: r10 } : a2 ? { type: "supsub", mode: this.mode, base: n2, sub: a2 } : n2;
    }
    parseFunction(e10, r10) {
      var a2 = this.fetch(), n2 = a2.text, i2 = to[n2];
      if (!i2) return null;
      if (this.consume(), r10 && "atom" !== r10 && !i2.allowedInArgument) throw new t("Got function '" + n2 + "' with no arguments" + (r10 ? " as " + r10 : ""), a2);
      if ("text" !== this.mode || i2.allowedInText) {
        if ("math" === this.mode && false === i2.allowedInMath) throw new t("Can't use function '" + n2 + "' in math mode", a2);
      } else throw new t("Can't use function '" + n2 + "' in text mode", a2);
      var s2 = this.parseArguments(n2, i2), o2 = s2.args, l2 = s2.optArgs;
      return this.callFunction(n2, o2, l2, a2, e10);
    }
    callFunction(e10, r10, a2, n2, i2) {
      var s2 = to[e10];
      if (s2 && s2.handler) return s2.handler({ funcName: e10, parser: this, token: n2, breakOnTokenText: i2 }, r10, a2);
      throw new t("No function handler for " + e10);
    }
    parseArguments(e10, r10) {
      var a2 = null != (l2 = r10.numOptionalArgs) ? l2 : 0, n2 = r10.numArgs + a2;
      if (0 === n2) return { args: [], optArgs: [] };
      for (var i2 = [], s2 = [], o2 = 0; o2 < n2; o2++) {
        var l2, h2, m2 = null == (h2 = r10.argTypes) ? void 0 : h2[o2], c2 = o2 < a2;
        ("primitive" in r10 && r10.primitive && null == m2 || "sqrt" === r10.type && 1 === o2 && null == s2[0]) && (m2 = "primitive");
        var u2 = this.parseGroupOfType("argument to '" + e10 + "'", m2, c2);
        if (c2) s2.push(u2);
        else if (null != u2) i2.push(u2);
        else throw new t("Null argument, please report this as a bug");
      }
      return { args: i2, optArgs: s2 };
    }
    parseGroupOfType(e10, r10, a2) {
      switch (r10) {
        case "color":
          return this.parseColorGroup(a2);
        case "size":
          return this.parseSizeGroup(a2);
        case "url":
          return this.parseUrlGroup(a2);
        case "math":
        case "text":
          return this.parseArgumentGroup(a2, r10);
        case "hbox":
          var n2 = this.parseArgumentGroup(a2, "text");
          return null != n2 ? { type: "styling", mode: n2.mode, body: [n2], style: "text", resetFont: true } : null;
        case "raw":
          var i2 = this.parseStringGroup(a2);
          return null != i2 ? { type: "raw", mode: "text", string: i2.text } : null;
        case "primitive":
          if (a2) throw new t("A primitive argument cannot be optional");
          var s2 = this.parseGroup(e10);
          if (null == s2) throw new t("Expected group as " + e10, this.fetch());
          return s2;
        case "original":
        case void 0:
          return this.parseArgumentGroup(a2);
        default:
          throw new t("Unknown group type as " + e10, this.fetch());
      }
    }
    consumeSpaces() {
      for (; " " === this.fetch().text; ) this.consume();
    }
    parseStringGroup(e10) {
      var t10, r10 = this.gullet.scanArgument(e10);
      if (null == r10) return null;
      for (var a2 = ""; "EOF" !== (t10 = this.fetch()).text; ) a2 += t10.text, this.consume();
      return this.consume(), r10.text = a2, r10;
    }
    parseRegexGroup(e10, r10) {
      for (var a2, n2 = this.fetch(), i2 = n2, s2 = ""; "EOF" !== (a2 = this.fetch()).text && e10.test(s2 + a2.text); ) s2 += (i2 = a2).text, this.consume();
      if ("" === s2) throw new t("Invalid " + r10 + ": '" + n2.text + "'", n2);
      return n2.range(i2, s2);
    }
    parseColorGroup(e10) {
      var r10 = this.parseStringGroup(e10);
      if (null == r10) return null;
      var a2 = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(r10.text);
      if (!a2) throw new t("Invalid color: '" + r10.text + "'", r10);
      var n2 = a2[0];
      return /^[0-9a-f]{6}$/i.test(n2) && (n2 = "#" + n2), { type: "color-token", mode: this.mode, color: n2 };
    }
    parseSizeGroup(e10) {
      var r10, a2 = false;
      if (this.gullet.consumeSpaces(), !(r10 = e10 || "{" === this.gullet.future().text ? this.parseStringGroup(e10) : this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size"))) return null;
      e10 || 0 !== r10.text.length || (r10.text = "0pt", a2 = true);
      var n2 = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r10.text);
      if (!n2) throw new t("Invalid size: '" + r10.text + "'", r10);
      var i2 = { number: +(n2[1] + n2[2]), unit: n2[3] };
      if (!H(i2)) throw new t("Invalid unit: '" + i2.unit + "'", r10);
      return { type: "size", mode: this.mode, value: i2, isBlank: a2 };
    }
    parseUrlGroup(e10) {
      this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
      var t10 = this.parseStringGroup(e10);
      if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), null == t10) return null;
      var r10 = t10.text.replace(/\\([#$%&~_^{}])/g, "$1");
      return { type: "url", mode: this.mode, url: r10 };
    }
    parseArgumentGroup(e10, t10) {
      var r10 = this.gullet.scanArgument(e10);
      if (null == r10) return null;
      var a2 = this.mode;
      t10 && this.switchMode(t10), this.gullet.beginGroup();
      var n2 = this.parseExpression(false, "EOF");
      this.expect("EOF"), this.gullet.endGroup();
      var i2 = { type: "ordgroup", mode: this.mode, loc: r10.loc, body: n2 };
      return t10 && this.switchMode(a2), i2;
    }
    parseGroup(e10, r10) {
      var a2, n2 = this.fetch(), i2 = n2.text;
      if ("{" === i2 || "\\begingroup" === i2) {
        this.consume();
        var s2 = "{" === i2 ? "}" : "\\endgroup";
        this.gullet.beginGroup();
        var o2 = this.parseExpression(false, s2), l2 = this.fetch();
        this.expect(s2), this.gullet.endGroup(), a2 = { type: "ordgroup", mode: this.mode, loc: rG.range(n2, l2), body: o2, semisimple: "\\begingroup" === i2 || void 0 };
      } else if (null == (a2 = this.parseFunction(r10, e10) || this.parseSymbol()) && "\\" === i2[0] && !Object.prototype.hasOwnProperty.call(aB, i2)) {
        if (this.settings.throwOnError) throw new t("Undefined control sequence: " + i2, n2);
        a2 = this.formatUnsupportedCmd(i2), this.consume();
      }
      return a2;
    }
    formLigatures(e10) {
      for (var t10 = e10.length - 1, r10 = 0; r10 < t10; ++r10) {
        var a2 = e10[r10];
        if ("textord" === a2.type) {
          var n2 = a2.text, i2 = e10[r10 + 1];
          if (i2 && "textord" === i2.type) {
            if ("-" === n2 && "-" === i2.text) {
              var s2 = e10[r10 + 2];
              r10 + 1 < t10 && s2 && "textord" === s2.type && "-" === s2.text ? (e10.splice(r10, 3, { type: "textord", mode: "text", loc: rG.range(a2, s2), text: "---" }), t10 -= 2) : (e10.splice(r10, 2, { type: "textord", mode: "text", loc: rG.range(a2, i2), text: "--" }), t10 -= 1);
            }
            ("'" === n2 || "`" === n2) && i2.text === n2 && (e10.splice(r10, 2, { type: "textord", mode: "text", loc: rG.range(a2, i2), text: n2 + n2 }), t10 -= 1);
          }
        }
      }
    }
    parseSymbol() {
      var e10 = this.fetch(), r10 = e10.text;
      if (/^\\verb[^a-zA-Z]/.test(r10)) {
        this.consume();
        var a2 = r10.slice(5), n2 = "*" === a2.charAt(0);
        if (n2 && (a2 = a2.slice(1)), a2.length < 2 || a2.charAt(0) !== a2.slice(-1)) throw new t("\\verb assertion failed --\n                    please report what input caused this bug");
        return { type: "verb", mode: "text", body: a2 = a2.slice(1, -1), star: n2 };
      }
      Object.prototype.hasOwnProperty.call(aE, r10[0]) && !et[this.mode][r10[0]] && (this.settings.strict && "math" === this.mode && eY({ strict: this.settings.strict, errorCode: "unicodeTextInMathMode", errorMsg: 'Accented Unicode text character "' + r10[0] + '" used in math mode', report: true, token: e10 }), r10 = aE[r10[0]] + r10.slice(1));
      var i2 = ay.exec(r10);
      if (i2 && ("i" === (r10 = r10.substring(0, i2.index)) ? r10 = "\u0131" : "j" === r10 && (r10 = "\u0237")), et[this.mode][r10]) {
        this.settings.strict && "math" === this.mode && eq.includes(r10) && eY({ strict: this.settings.strict, errorCode: "unicodeTextInMathMode", errorMsg: 'Latin-1/Unicode text character "' + r10[0] + '" used in math mode', report: true, token: e10 });
        var s2, o2, l2 = et[this.mode][r10].group, h2 = rG.range(e10);
        s2 = o2 = t0.has(l2) ? { type: "atom", mode: this.mode, family: l2, loc: h2, text: r10 } : { type: l2, mode: this.mode, loc: h2, text: r10 };
      } else {
        if (!(r10.charCodeAt(0) >= 128)) return null;
        this.settings.strict && (S(r10.charCodeAt(0)) ? "math" === this.mode && eY({ strict: this.settings.strict, errorCode: "unicodeTextInMathMode", errorMsg: 'Unicode text character "' + r10[0] + '" used in math mode', report: true, token: e10 }) : eY({ strict: this.settings.strict, errorCode: "unknownSymbol", errorMsg: 'Unrecognized Unicode character "' + r10[0] + '" (' + r10.charCodeAt(0) + ")", report: true, token: e10 })), s2 = { type: "textord", mode: "text", loc: rG.range(e10), text: r10 };
      }
      if (this.consume(), i2) for (var m2 = 0; m2 < i2[0].length; m2++) {
        var c2 = i2[0][m2];
        if (!aO[c2]) throw new t("Unknown accent ' " + c2 + "'", e10);
        var u2 = aO[c2][this.mode] || aO[c2].text;
        if (!u2) throw new t("Accent " + c2 + " unsupported in " + this.mode + " mode", e10);
        s2 = { type: "accent", mode: this.mode, loc: rG.range(e10), label: u2, isStretchy: false, isShifty: true, base: s2 };
      }
      return s2;
    }
  }
  aN.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
  var aD = function(e10, r10) {
    if (!("string" == typeof e10 || e10 instanceof String)) throw TypeError("KaTeX can only parse string typed expression");
    var a2 = new aN(e10, r10);
    delete a2.gullet.macros.current["\\df@tag"];
    var n2 = a2.parse();
    if (delete a2.gullet.macros.current["\\current@color"], delete a2.gullet.macros.current["\\color"], a2.gullet.macros.get("\\df@tag")) {
      if (!r10.displayMode) throw new t("\\tag works only in display equations");
      n2 = [{ type: "tag", mode: "text", body: n2, tag: a2.subparse([new rU("\\df@tag")]) }];
    }
    return n2;
  }, aF = function(e10, t10, r10) {
    t10.textContent = "";
    var a2 = aG(e10, r10).toNode();
    t10.appendChild(a2);
  };
  "u" > typeof document && "CSS1Compat" !== document.compatMode && ("u" > typeof console && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), aF = function() {
    throw new t("KaTeX doesn't work in quirks mode.");
  });
  var aL = function(e10, t10) {
    return aG(e10, t10).toMarkup();
  }, aP = function(e10, t10) {
    return aD(e10, new u(t10));
  }, aV = function(e10, r10, a2) {
    if (a2.throwOnError || !(e10 instanceof t)) throw e10;
    var n2 = eQ(["katex-error"], [new Y(r10)]);
    return n2.setAttribute("title", e10.toString()), n2.setAttribute("style", "color:" + a2.errorColor), n2;
  }, aG = function(e10, t10) {
    var r10 = new u(t10);
    try {
      var a2 = aD(e10, r10);
      return t_(a2, e10, r10);
    } catch (t11) {
      return aV(t11, e10, r10);
    }
  }, aU = function(e10, t10) {
    var r10, a2 = new u(t10);
    try {
      return r10 = aD(e10, a2), tX(eQ(["katex"], [tA(r10, tY(a2))]), a2);
    } catch (t11) {
      return aV(t11, e10, a2);
    }
  }, aj = "0.19.0", aY = { Span: V, Anchor: G, SymbolNode: Y, SvgNode: X, PathNode: _, LineNode: W }, aX = { version: aj, render: aF, renderToString: aL, ParseError: t, SETTINGS_SCHEMA: c, __parse: aP, __renderToDomTree: aG, __renderToHTMLTree: aU, __setFontMetrics: J, __defineSymbol: er, __defineFunction: tm, __defineMacro: rV, __domTree: aY };
  e.s(["ParseError", 0, t, "SETTINGS_SCHEMA", 0, c, "__defineFunction", 0, tm, "__defineMacro", 0, rV, "__defineSymbol", 0, er, "__domTree", 0, aY, "__parse", 0, aP, "__renderToDomTree", 0, aG, "__renderToHTMLTree", 0, aU, "__setFontMetrics", 0, J, "default", 0, aX, "render", 0, aF, "renderToString", 0, aL, "version", 0, aj]);
}]);
