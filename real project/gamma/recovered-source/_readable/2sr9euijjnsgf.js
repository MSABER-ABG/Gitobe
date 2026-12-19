;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9846e55c-0fc2-013d-534b-96bf9081278f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 54182, (e) => {
  "use strict";
  var t = e.i(270225), n = e.i(175863), r = e.i(308822), o = e.i(615505);
  class l extends n.e {
    constructor(e2) {
      super(e2, e2);
    }
    map(e2, t2) {
      let r2 = e2.resolve(t2.map(this.head));
      return l.valid(r2) ? new l(r2) : n.e.near(r2);
    }
    content() {
      return r.k.empty;
    }
    eq(e2) {
      return e2 instanceof l && e2.head == this.head;
    }
    toJSON() {
      return { type: "gapcursor", pos: this.head };
    }
    static fromJSON(e2, t2) {
      if ("number" != typeof t2.pos) throw RangeError("Invalid input for GapCursor.fromJSON");
      return new l(e2.resolve(t2.pos));
    }
    getBookmark() {
      return new i(this.anchor);
    }
    static valid(e2) {
      let t2 = e2.parent;
      if (t2.inlineContent || !(function(e3) {
        for (let t3 = e3.depth; t3 >= 0; t3--) {
          let n3 = e3.index(t3), r3 = e3.node(t3);
          if (0 == n3) {
            if (r3.type.spec.isolating) return true;
            continue;
          }
          for (let e4 = r3.child(n3 - 1); ; e4 = e4.lastChild) {
            if (0 == e4.childCount && !e4.inlineContent || s(e4.type)) return true;
            if (e4.inlineContent) return false;
          }
        }
        return true;
      })(e2) || !(function(e3) {
        for (let t3 = e3.depth; t3 >= 0; t3--) {
          let n3 = e3.indexAfter(t3), r3 = e3.node(t3);
          if (n3 == r3.childCount) {
            if (r3.type.spec.isolating) return true;
            continue;
          }
          for (let e4 = r3.child(n3); ; e4 = e4.firstChild) {
            if (0 == e4.childCount && !e4.inlineContent || s(e4.type)) return true;
            if (e4.inlineContent) return false;
          }
        }
        return true;
      })(e2)) return false;
      let n2 = t2.type.spec.allowGapCursor;
      if (null != n2) return n2;
      let r2 = t2.contentMatchAt(e2.index()).defaultType;
      return r2 && r2.isTextblock;
    }
    static findGapCursorFrom(e2, t2, r2 = false) {
      e: for (; ; ) {
        if (!r2 && l.valid(e2)) return e2;
        let o2 = e2.pos, i2 = null;
        for (let n2 = e2.depth; ; n2--) {
          let r3 = e2.node(n2);
          if (t2 > 0 ? e2.indexAfter(n2) < r3.childCount : e2.index(n2) > 0) {
            i2 = r3.child(t2 > 0 ? e2.indexAfter(n2) : e2.index(n2) - 1);
            break;
          }
          if (0 == n2) return null;
          o2 += t2;
          let s2 = e2.doc.resolve(o2);
          if (l.valid(s2)) return s2;
        }
        for (; ; ) {
          let s2 = t2 > 0 ? i2.firstChild : i2.lastChild;
          if (!s2) {
            if (i2.isAtom && !i2.isText && !n.C.isSelectable(i2)) {
              e2 = e2.doc.resolve(o2 + i2.nodeSize * t2), r2 = false;
              continue e;
            }
            break;
          }
          i2 = s2, o2 += t2;
          let a2 = e2.doc.resolve(o2);
          if (l.valid(a2)) return a2;
        }
        return null;
      }
    }
  }
  l.prototype.visible = false, l.findFrom = l.findGapCursorFrom, n.e.jsonID("gapcursor", l);
  class i {
    constructor(e2) {
      this.pos = e2;
    }
    map(e2) {
      return new i(e2.map(this.pos));
    }
    resolve(e2) {
      let t2 = e2.resolve(this.pos);
      return l.valid(t2) ? new l(t2) : n.e.near(t2);
    }
  }
  function s(e2) {
    return e2.isAtom || e2.spec.isolating || e2.spec.createGapCursor;
  }
  let a = (0, t.v)({ ArrowLeft: c("horiz", -1), ArrowRight: c("horiz", 1), ArrowUp: c("vert", -1), ArrowDown: c("vert", 1) });
  function c(e2, t2) {
    let r2 = "vert" == e2 ? t2 > 0 ? "down" : "up" : t2 > 0 ? "right" : "left";
    return function(e3, o2, i2) {
      let s2 = e3.selection, a2 = t2 > 0 ? s2.$to : s2.$from, c2 = s2.empty;
      if (s2 instanceof n.k) {
        if (!i2.endOfTextblock(r2) || 0 == a2.depth) return false;
        c2 = false, a2 = e3.doc.resolve(t2 > 0 ? a2.after() : a2.before());
      }
      let d2 = l.findGapCursorFrom(a2, t2, c2);
      return !!d2 && (o2 && o2(e3.tr.setSelection(new l(d2))), true);
    };
  }
  function d(e2, t2, r2) {
    if (!e2 || !e2.editable) return false;
    let o2 = e2.state.doc.resolve(t2);
    if (!l.valid(o2)) return false;
    let i2 = e2.posAtCoords({ left: r2.clientX, top: r2.clientY });
    return !(i2 && i2.inside > -1 && n.C.isSelectable(e2.state.doc.nodeAt(i2.inside))) && (e2.dispatch(e2.state.tr.setSelection(new l(o2))), true);
  }
  function u(e2, t2) {
    if ("insertCompositionText" != t2.inputType || !(e2.state.selection instanceof l)) return false;
    let { $from: o2 } = e2.state.selection, i2 = o2.parent.contentMatchAt(o2.index()).findWrapping(e2.state.schema.nodes.text);
    if (!i2) return false;
    let s2 = r.y.empty;
    for (let e3 = i2.length - 1; e3 >= 0; e3--) s2 = r.y.from(i2[e3].createAndFill(null, s2));
    let a2 = e2.state.tr.replace(o2.pos, o2.pos, new r.k(s2, 0, 0));
    return a2.setSelection(n.k.near(a2.doc.resolve(o2.pos + 1))), e2.dispatch(a2), false;
  }
  function p(e2) {
    if (!(e2.selection instanceof l)) return null;
    let t2 = document.createElement("div");
    return t2.className = "ProseMirror-gapcursor", o.q.create(e2.doc, [o.G.widget(e2.selection.head, t2, { key: "gapcursor" })]);
  }
  e.s(["O", 0, l, "g", 0, function() {
    return new n.x({ props: { decorations: p, createSelectionBetween: (e2, t2, n2) => t2.pos == n2.pos && l.valid(n2) ? new l(n2) : null, handleClick: d, handleKeyDown: a, handleDOMEvents: { beforeinput: u } } });
  }]);
}, 638193, (e) => {
  "use strict";
  for (var t = { 8: "Backspace", 9: "Tab", 10: "Enter", 12: "NumLock", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 44: "PrintScreen", 45: "Insert", 46: "Delete", 59: ";", 61: "=", 91: "Meta", 92: "Meta", 106: "*", 107: "+", 108: ",", 109: "-", 110: ".", 111: "/", 144: "NumLock", 145: "ScrollLock", 160: "Shift", 161: "Shift", 162: "Control", 163: "Control", 164: "Alt", 165: "Alt", 173: "-", 186: ";", 187: "=", 188: ",", 189: "-", 190: ".", 191: "/", 192: "`", 219: "[", 220: "\\", 221: "]", 222: "'", 229: "q" }, n = { 48: ")", 49: "!", 50: "@", 51: "#", 52: "$", 53: "%", 54: "^", 55: "&", 56: "*", 57: "(", 59: ":", 61: "+", 173: "_", 186: ":", 187: "+", 188: "<", 189: "_", 190: ">", 191: "?", 192: "~", 219: "{", 220: "|", 221: "}", 222: '"', 229: "Q" }, r = "u" > typeof navigator && /Chrome\/(\d+)/.exec(navigator.userAgent), o = "u" > typeof navigator && /Apple Computer/.test(navigator.vendor), l = "u" > typeof navigator && /Gecko\/\d+/.test(navigator.userAgent), i = "u" > typeof navigator && /Mac/.test(navigator.platform), s = "u" > typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), a = r && (i || 57 > +r[1]) || l && i, c = 0; c < 10; c++) t[48 + c] = t[96 + c] = String(c);
  for (var c = 1; c <= 24; c++) t[c + 111] = "F" + c;
  for (var c = 65; c <= 90; c++) t[c] = String.fromCharCode(c + 32), n[c] = String.fromCharCode(c);
  for (var d in t) n.hasOwnProperty(d) || (n[d] = t[d]);
  e.s(["j", 0, t, "R", 0, function(e2) {
    var r2 = !(a && (e2.ctrlKey || e2.altKey || e2.metaKey) || (o || s) && e2.shiftKey && e2.key && 1 == e2.key.length) && e2.key || (e2.shiftKey ? n : t)[e2.keyCode] || e2.key || "Unidentified";
    return "Esc" == r2 && (r2 = "Escape"), "Del" == r2 && (r2 = "Delete"), "Left" == r2 && (r2 = "ArrowLeft"), "Up" == r2 && (r2 = "ArrowUp"), "Right" == r2 && (r2 = "ArrowRight"), "Down" == r2 && (r2 = "ArrowDown"), r2;
  }, "e", 0, n]);
}, 254884, 753801, (e) => {
  "use strict";
  let t;
  var n = e.i(453216), r = e.i(256266), o = e.i(379457), l = e.i(461383);
  let i = 100, s = window.Cypress ? 10 : 400, a = new n.f();
  e.A(495713).then((e2) => {
    t = e2.default, a.resolve(t);
  });
  let c = /* @__PURE__ */ new Map(), d = (e2) => (c.get(e2) || c.set(e2, new p(e2)), c.get(e2)), u = (e2, t2 = 1) => {
    if (!e2 || !e2.offsetWidth && !e2.offsetHeight) return;
    let n2 = e2.getBoundingClientRect(), r2 = (0, o.G)(), l2 = n2.top >= -5 && n2.top <= r2, i2 = n2.bottom >= -5 && n2.bottom - 5 <= r2, s2 = n2.top <= 0 && n2.bottom >= r2, a2 = l2 && i2 || s2 ? { px: n2.height, portion: "full" } : i2 ? { px: n2.bottom, portion: "abovePartial" } : l2 ? { px: r2 - n2.top, portion: "belowPartial" } : n2.bottom < 0 ? { px: n2.bottom, portion: "above" } : { px: r2 - n2.top, portion: "below" }, c2 = a2.px >= Math.min(t2, n2.height), d2 = n2.left >= 0 && n2.right <= (window.innerWidth || document.documentElement.clientWidth);
    return { ...a2, rect: n2, bottomInView: i2, topInView: l2, yAxisInView: c2, xAxisInView: d2, inView: c2 && d2 };
  };
  class p {
    inProgress = false;
    _scrollSelector = void 0;
    sweetScroll = void 0;
    type;
    constructor(e2) {
      this.type = e2, a.then(() => {
        this.sweetScroll = this.getSweetScroll();
      });
    }
    getSweetScroll() {
      return new t({ before: () => {
        this.inProgress = true;
      }, complete: () => {
        this.inProgress = false;
      } }, this.scroller || document.body);
    }
    async setScrollSelector(e2) {
      this._scrollSelector = e2, t || await a.promise, this.sweetScroll = this.getSweetScroll();
    }
    get scrollSelector() {
      return this._scrollSelector ?? this.scroller?.nodeName ?? "body";
    }
    get scroller() {
      return this._scrollSelector ? document.querySelector(this._scrollSelector) : document.scrollingElement ?? document.body;
    }
    get scrollerForEvents() {
      return this.scrollerIsTopLevel() ? window : this.scroller;
    }
    get scrollerForMeasurement() {
      return this.scrollerIsTopLevel() ? document.documentElement : this.scroller;
    }
    scrollerIsTopLevel() {
      return ["HTML", "BODY", void 0].includes(this.scroller?.nodeName);
    }
    isAtTop(e2 = 0) {
      return this.scrollerForMeasurement.scrollTop <= e2;
    }
    isAtBottom(e2 = 1) {
      let t2 = this.scrollerForMeasurement;
      return !!t2 && t2.scrollHeight - t2.scrollTop - t2.offsetHeight < e2;
    }
    async scrollTo({ top: e2 = 0, behavior: t2 = (0, r.r)() ? "auto" : "smooth", sync: n2 = false }) {
      return new Promise((r2) => {
        let o2 = () => {
          this.scroller && ("smooth" === t2 && this.sweetScroll ? this.sweetScroll.toTop(e2, { duration: s }) : this.scrollerIsTopLevel() ? window.scroll({ top: e2 }) : this.scroller.scroll({ top: e2 }));
        };
        n2 ? o2() : setTimeout(o2), setTimeout(r2);
      });
    }
    async scrollToBottom({ behavior: e2 = (0, r.r)() ? "auto" : "smooth", sync: t2 = false }) {
      return this.scrollTo({ top: this.scrollerForMeasurement?.scrollHeight ?? 0, behavior: e2, sync: t2 });
    }
    scrollElementIntoView = async ({ element: e2, delay: t2 = 0, attempts: n2 = 3, offsetFromTop: r2 = i, behavior: s2, sync: a2, isCurrent: c2 }) => {
      if (!e2) return false;
      let d2 = async (t3) => {
        let n3 = e2.closest(this.scrollSelector);
        if (!n3) return;
        let l2 = (0, o.d)(e2, this.scrollSelector);
        if (t3 = t3 || u(e2), null !== r2 || !t3) return this.scrollTo({ top: l2 - (r2 ?? i), behavior: s2, sync: a2 });
        let c3 = Math.min(250, 0.2 * (0, o.G)()), d3 = "full" === t3.portion && t3.rect.top < c3, p3 = "full" === t3.portion && t3.rect.bottom > (0, o.G)() - c3;
        if (d3 || "abovePartial" === t3.portion || "above" === t3.portion) return console.debug("[scrollElementIntoView] Nudge DOWN from above - nudge:", c3), this.scrollTo({ top: l2 - c3, behavior: s2, sync: a2 });
        if (p3 || "belowPartial" === t3.portion || "below" === t3.portion) {
          let r3 = e2.getBoundingClientRect().height - t3.px, o2 = n3.scrollTop + r3 + c3;
          return console.debug("[scrollElementIntoView] Nudge UP from below - nudge:", c3), this.scrollTo({ top: Math.min(o2, l2 - c3), behavior: s2, sync: a2 });
        }
      }, p2 = () => !!u(e2), h = u(e2);
      if (h) return console.debug("[scrollElementIntoView] Element already in view. Scrolling to center it.", e2), d2(h), true;
      t2 && await new Promise((e3) => setTimeout(e3, t2));
      let f = +/* @__PURE__ */ new Date(), m = () => {
        let e3 = d2() || Promise.resolve();
        return (0, l.b)(32, 25)(p2).then(() => true, () => e3.then(() => false));
      }, g = n2, w = false;
      for (; g > 0 && (c2?.() ?? true); ) if (g--, w = await m()) {
        let e3 = /* @__PURE__ */ new Date() - f;
        console.debug(`[scrollElementIntoView] Element in view after ${n2 - g} attempts - ${e3}ms`);
        break;
      }
      if (!w) {
        let t3 = /* @__PURE__ */ new Date() - f;
        console.debug(`[scrollElementIntoView] Element did not appear after ${n2} attempts - ${t3}ms`, e2);
      }
      return w;
    };
  }
  e.s(["b", 0, d, "t", 0, u, "a", 0, (e2) => d(e2)], 753801), e.s([], 254884);
}, 75524, 600508, 977581, 287737, (e) => {
  "use strict";
  var t = e.i(755453), n = e.i(325059), r = e.i(521689), o = e.i(524617), l = e.i(615505);
  e.i(254884);
  var i = e.i(753801), s = e.i(379457), a = e.i(242349), c = e.i(576897), d = e.i(576826), u = e.i(676876), p = e.i(714521), h = e.i(357128), f = e.i(308822), m = e.i(175863), g = e.i(963576), w = e.i(555999);
  let y = new m.p("legacyTableCellContent"), b = (e2) => e2.isInGroup("block") || e2.isInGroup("tableBlock"), v = (e2) => {
    for (let t2 = e2.depth; t2 >= 0; t2--) if ("tableCell" === e2.node(t2).type.name) return true;
    return false;
  }, S = (e2, t2) => {
    let n2 = 0, r2 = /* @__PURE__ */ new Set();
    return t2.forEach((t3) => {
      let o2 = Math.max(0, Math.min(t3.from, e2.content.size)), l2 = Math.max(o2, Math.min(t3.to, e2.content.size));
      e2.nodesBetween(o2, l2, (e3) => "tableCell" !== e3.type.name || (r2.has(e3) || (r2.add(e3), e3.forEach((e4) => {
        !b(e4.type) && n2++;
      })), false));
    }), n2;
  }, C = (e2, t2) => {
    b(e2.type) ? t2.push(e2) : e2.forEach((e3) => C(e3, t2));
  }, x = (e2) => {
    let t2 = e2.type.spec.tableRole;
    if ("cell" === t2 || "header_cell" === t2) {
      let t3 = [];
      return e2.forEach((e3) => C(e3, t3)), e2.type.createAndFill(e2.attrs, t3, e2.marks) ?? e2.type.createAndFill(e2.attrs, null, e2.marks);
    }
    let n2 = [];
    return e2.forEach((e3) => n2.push(x(e3))), e2.copy(f.y.from(n2));
  }, A = new m.x({ key: y, props: { transformPasted: (e2, t2) => (0, d.T)(t2.state.doc) || !v(t2.state.selection.$from) ? e2 : ((e3) => {
    let t3 = [], n2 = false, r2 = e3.content.content.every((e4) => e4.type.spec.tableRole);
    if (e3.content.forEach((e4) => {
      if (r2) {
        let r3 = x(e4);
        r3.eq(e4) || (n2 = true), t3.push(r3);
        return;
      }
      b(e4.type) || (n2 = true), C(e4, t3);
    }), !n2) return e3;
    if (0 === t3.length) return f.k.empty;
    let o2 = f.y.from(t3), l2 = f.k.maxOpen(o2, true);
    return new f.k(o2, Math.min(e3.openStart, l2.openStart), Math.min(e3.openEnd, l2.openEnd));
  })(e2) }, filterTransaction(e2, t2) {
    if (!e2.docChanged || !(0, w.B)(e2) || (0, w.o)(e2) || (0, d.T)(e2.doc)) return true;
    if ((0, d.T)(t2.doc)) return 0 === S(e2.doc, [{ from: 0, to: e2.doc.content.size }]);
    let n2 = (0, g.f)(e2), r2 = S(e2.doc, n2.map(({ newStart: e3, newEnd: t3 }) => ({ from: e3, to: t3 })));
    return 0 === r2 || r2 <= S(t2.doc, n2.map(({ oldStart: e3, oldEnd: t3 }) => ({ from: e3, to: t3 })));
  } });
  e.s(["N", 0, v, "E", 0, b, "f", 0, A], 600508);
  let k = (e2) => {
    let t2 = e2.type.isBlock && 0 === e2.childCount && !e2.isAtom, n2 = e2.isTextblock && 0 === e2.content.size;
    return t2 || n2;
  }, T = (e2) => k(e2) || 1 == e2.childCount && T(e2.child(0)), E = (e2) => {
    if (k(e2)) return true;
    if (e2.isText && e2.text && e2.text.length > 0) return false;
    if (e2.childCount > 0) {
      for (let t2 = 0; t2 < e2.childCount; t2++) if (!E(e2.child(t2))) return false;
      return true;
    }
    return !e2.isAtom;
  }, z = (e2, t2) => {
    if (e2 === t2 || k(e2)) return true;
    if (e2.isText && e2.text && e2.text.length > 0) return false;
    if (e2.childCount > 0) {
      for (let n2 = 0; n2 < e2.childCount; n2++) if (!z(e2.child(n2), t2)) return false;
      return true;
    }
    return !e2.isAtom;
  }, M = (e2, t2) => {
    if (!t2) return null;
    let n2 = e2.view.nodeDOM(t2.inside);
    if (n2) return { node: n2, pos: t2.inside };
    let r2 = e2.view.domAtPos(t2.pos).node;
    return r2 ? { node: r2, pos: t2.pos } : null;
  }, R = (e2, t2, n2 = 0, r2 = 0) => {
    let o2, i2, s2, a2 = document.querySelector(t2);
    if (!a2) return {};
    let c2 = a2.getBoundingClientRect();
    for (let t3 of [2, 2.5, 3, 3.5, 4, 5, 6, 7, 8]) {
      let a3 = r2 + (c2.width - r2) / t3, d2 = c2.top + n2;
      if (!(o2 = e2.view instanceof l.j ? e2.view.posAtCoords({ left: a3, top: d2 }) : null)) continue;
      let u2 = M(e2, o2);
      if (i2 = u2?.node, s2 = u2?.pos, i2) break;
    }
    return { node: i2, pos: o2, posForNode: s2 };
  }, $ = (e2, t2) => {
    let n2 = [];
    for (let r2 = e2.depth; r2 > 0; r2--) {
      let o2 = e2.node(r2), l2 = e2.posAtIndex(0, r2 - 1);
      t2(o2, e2.doc.resolve(l2).parent, e2.before(r2), r2) && n2.push({ pos: r2 > 0 ? e2.before(r2) : 0, start: e2.start(r2), depth: r2, node: o2 });
    }
    return n2;
  }, N = (e2) => {
    if (!e2.length || !(0, a.s)(e2)) return null;
    try {
      let t2 = new URL(e2).hash;
      return t2?.split(c.J)?.[1] || null;
    } catch {
      return null;
    }
  }, I = (e2, n2, r2 = e2.selection) => {
    let { doc: o2 } = e2, { from: l2, to: i2 } = r2;
    return (0, t.findChildrenInRange)(o2, { from: l2, to: i2 }, n2).length > 0;
  }, _ = (e2, t2) => {
    let n2 = [];
    return e2.forEach((e3, r2) => {
      t2(e3) && n2.push({ node: e3, pos: r2 });
    }), n2;
  }, O = (e2, t2) => {
    e2.forEach((e3) => {
      t2(e3);
    }), e2.forEach((e3) => {
      e3.content && O(e3.content, t2);
    });
  };
  e.s(["S", 0, (e2, t2, n2 = e2.selection) => {
    let { schema: r2 } = e2, { $from: o2 } = n2, l2 = o2.blockRange(n2.$to), i2 = r2.nodes[t2];
    return !!l2 && l2.parent.canReplaceWith(l2.startIndex, l2.endIndex, i2);
  }, "_", 0, (e2, t2, { insertsAfterSelection: n2 = false } = {}) => {
    let { selection: r2, schema: o2 } = e2, { $from: l2 } = r2, i2 = l2.blockRange(r2.$to), s2 = o2.nodes[t2];
    if (!i2 || !(0, d.T)(e2.doc) && v(l2) && !b(s2)) return false;
    let a2 = l2.parent.canReplaceWith(l2.index(), l2.index(), s2);
    if (i2.parent.canReplaceWith(i2.endIndex, i2.endIndex, s2) || a2) return true;
    if (!n2 || !(0, d.T)(e2.doc)) return false;
    let c2 = e2.doc.resolve((0, h.d)(r2, s2)), u2 = c2.index();
    return c2.parent.canReplaceWith(u2, u2, s2);
  }, "T", 0, (e2, t2) => {
    let { selection: n2, schema: r2 } = e2, { $from: l2 } = n2, i2 = l2.blockRange(n2.$to), s2 = r2.nodes[t2];
    return !!i2 && !!(0, o.H)(i2, s2);
  }, "W", 0, (e2) => ({ parseHTML: (t2) => {
    let n2 = t2.getAttribute(`data-${e2}`) || t2.getAttribute(e2);
    if (n2) try {
      return JSON.parse(n2);
    } catch (t3) {
      console.error(`[caught] Error parsing ${e2} attribute. Error: ${t3}. Value: ${n2}`);
      return;
    }
  }, renderHTML: (t2) => {
    let n2 = t2[e2];
    return n2 ? { [`data-${e2}`]: JSON.stringify(n2) } : {};
  } }), "P", 0, (e2, t2) => {
    let n2 = N(e2);
    return !!n2 && t2.includes(n2);
  }, "y", 0, (e2) => {
    if (e2.view instanceof l.j && e2.view.hasFocus()) return true;
    let t2 = document.activeElement?.closest("[data-in-editor-focus]");
    if (!t2) return false;
    let n2 = t2.getAttribute("data-in-editor-focus");
    return "" === n2 || "true" === n2 || ("navigation" === n2 ? !!e2.isSiteNavbarEditor : "editor" !== n2 || !e2.isSiteNavbarEditor);
  }, "K", 0, _, "j", 0, (e2, t2) => {
    let n2 = e2.nodeAfter, r2 = e2.parent;
    return (n2 && t2(n2, r2, e2.pos) ? [{ node: n2, pos: e2.pos }] : []).concat($(e2, t2));
  }, "$", 0, (e2, t2) => {
    for (let n2 = e2.depth; n2 > 0; n2--) {
      let r2 = e2.node(n2);
      if (t2(r2, n2)) return { pos: n2 > 0 ? e2.before(n2) : 0, start: e2.start(n2), depth: n2, node: r2 };
    }
  }, "i", 0, $, "e", 0, (e2) => (0, r.default)(e2.childCount).map((t2) => e2.child(t2)), "R", 0, N, "Q", 0, (e2, t2) => {
    if (e2.isDestroyed) return;
    let n2 = e2.view.state.doc.nodeAt(t2), r2 = e2.view.nodeDOM(t2), o2 = e2.view.domAtPos(t2);
    if (!r2 && !o2) return;
    let l2 = n2?.type.name === "card" && r2, i2 = n2 && n2.nodeSize > 1 && o2 ? o2.node : r2, s2 = l2 || i2 || o2?.node || r2;
    return s2 instanceof Element ? s2 : s2.parentElement;
  }, "v", 0, (e2, t2) => {
    let n2 = e2.view.nodeDOM(t2);
    return (n2?.nodeType === window.Node.TEXT_NODE ? n2.parentElement : n2) || void 0;
  }, "x", 0, R, "F", 0, (e2, t2 = 0, n2 = 0) => {
    let r2, o2, l2 = (0, i.b)("editor");
    for (let i2 = t2; i2 > t2 / 2; i2 -= 10) {
      let t3 = R(e2, l2.scrollSelector, i2, n2);
      t3.posForNode && (!r2 || t3.posForNode > r2) && (r2 = t3.posForNode, o2 = t3.node);
    }
    if (!r2) return void console.warn("[getTopCenterPosPct] No result for getTopCenterIshNode");
    let a2 = (0, s.h)(o2);
    if (!a2 || !r2) return;
    (0, s.w)({ element: a2, color: "#32ff61", requiredCookie: "spotlightScrollDebug=true" });
    let c2 = a2.getBoundingClientRect(), d2 = parseFloat(((t2 - c2.y) / c2.height).toFixed(2));
    return console.debug("[getTopCenterPosPct].", JSON.stringify({ pct: d2, pos: r2 }), o2), { pos: r2, pct: d2 };
  }, "l", 0, ({ editor: e2, side: t2 = "top", margin: n2 = 100 }) => {
    let r2, o2, l2 = (0, i.b)("editor");
    for (let i2 = 1; i2 < n2; i2 += 20) {
      let n3, a2 = "top" === t2 ? i2 : (0, s.G)() - i2, c2 = R(e2, l2.scrollSelector, a2);
      c2.pos?.pos && (e2.state.doc.nodeAt(c2.pos.pos) ? n3 = c2.pos.pos : e2.state.doc.nodeAt(c2.pos.inside) && (n3 = c2.pos.inside), n3 && (!r2 || n3 > r2) && (o2 = c2.node, r2 = n3));
    }
    return { pos: r2, node: o2 };
  }, "A", 0, (e2) => !!e2 && (0, t.findChildren)(e2, (e3) => "image" === e3.type.name && !e3.attrs.src).length > 0, "V", 0, (e2, t2, n2 = e2.selection) => {
    let { schema: r2 } = e2, { $from: o2 } = n2, l2 = (0, p.x)(t2), i2 = o2.blockRange(n2.$to);
    return !!i2 && i2.parent.canReplaceWith(i2.startIndex, i2.endIndex, r2.nodes["body" === l2 ? "paragraph" : l2]) || (0, u.Z)(o2.parent).includes(t2);
  }, "z", 0, k, "X", 0, function(e2) {
    let t2 = e2.before.content?.size ?? 0, n2 = e2.mapping;
    for (let r2 = 0; r2 < e2.steps.length; r2++) {
      let l2 = e2.steps[r2], i2 = n2.slice(0, r2);
      if (l2 instanceof o.z && 0 === l2.from && i2.map(l2.to) === i2.map(t2) && 1 === l2.slice.content.childCount && "document" === l2.slice.content.child(0).type.name) return true;
    }
    return false;
  }, "p", 0, function(e2) {
    return e2 instanceof o.z || e2 instanceof o.w;
  }, "Y", 0, T, "a", 0, E, "U", 0, z, "B", 0, (e2, t2, n2, r2) => {
    let o2 = false;
    return n2 >= t2 && e2.nodesBetween(t2, n2, (e3) => (r2.isInSet(e3.marks) && (o2 = true), !o2)), o2;
  }, "N", 0, function(e2, t2, n2) {
    let r2 = e2.flatMap((t3, n3) => (0, g.f)(t3).map((t4) => ((t5, n4) => {
      let r3 = { ...t5 };
      for (let t6 = n4; t6 < e2.length; t6++) {
        let n5 = e2[t6];
        !n5.getMeta("processTransactions") && n5.docChanged && Object.keys(r3).forEach((e3) => {
          r3[e3] = n5.mapping.map(r3[e3]);
        });
      }
      return r3;
    })(t4, n3 + 1)));
    if (!r2.length) return null;
    let { doc: o2, tr: l2, schema: i2 } = t2, s2 = /* @__PURE__ */ new Set();
    return (r2.forEach((e3) => {
      let t3 = o2.slice(e3.newStart, e3.newEnd);
      t3.content.descendants((r3, o3, a2) => {
        let c2 = o3 + e3.newStart - t3.openStart;
        s2.has(c2) || (n2({ node: r3, pos: c2, tr: l2, schema: i2, parent: a2 }), s2.add(c2));
      });
    }), l2.setMeta("processTransactions", true), l2.docChanged) ? l2 : null;
  }, "f", 0, (e2, t2) => {
    let n2 = t2.nodeDOM(e2);
    return n2?.getBoundingClientRect();
  }, "b", 0, (e2, t2) => I(e2, (e3) => !!e3.type.spec.attrs?.[t2]), "Z", 0, (e2, t2, n2 = e2.selection) => I(e2, (n3) => n3.type.allowsMarkType(e2.schema.marks[t2]), n2), "s", 0, I, "c", 0, (e2, t2, n2, r2, o2, l2) => {
    let i2 = "", s2 = true;
    return e2.nodesBetween(t2, n2, (e3, a2) => {
      if (!r2(e3)) return false;
      let c2 = e3.isLeaf ? "function" == typeof l2 ? l2(e3) : l2 : void 0;
      e3.isText && e3.text ? (i2 += e3.text.slice(Math.max(t2, a2) - a2, n2 - a2), s2 = !o2) : c2 ? (i2 += c2, s2 = !o2) : !s2 && e3.isBlock && (i2 += o2, s2 = true);
    }, 0), i2;
  }, "L", 0, O], 977581);
  let F = (e2) => E(e2);
  e.s(["v", 0, (e2, { canvasMode: t2 = false } = {}) => {
    let n2 = e2.attrs.generatorInput;
    return n2 && "done" !== n2.status && ("ready" === n2.status && (!t2 || true === n2.reopened) || F(e2)) ? n2 : null;
  }, "A", 0, F, "C", 0, (e2) => {
    let t2 = e2.attrs.generatorInput;
    return t2 && "done" !== t2.status ? "ready" === t2.status && t2.reopened ? t2 : F(e2) ? "ready" === t2.status ? t2 : { ...t2, status: "ready" } : null : null;
  }], 287737);
  var P = e.i(353865);
  let B = (e2) => "cardLayoutItem" === e2.type.name || "cardAccentLayoutItem" === e2.type.name, D = (e2) => {
    let t2 = e2.firstChild;
    if (!t2) return "responsive";
    if ("cardImageItem" === t2.type.name) return "image";
    if ("cardCodeItem" === t2.type.name) return "code";
    let n2 = 0, r2 = 0;
    return (e2.forEach((e3) => {
      "grid" === e3.type.name ? n2++ : "cardNotes" !== e3.type.name && !("image" === e3.type.name && e3.attrs.background) && !e3.type.spec.group?.split(" ").includes("positionedBox") && r2++;
    }), 1 === n2 && 0 === r2) ? "grid" : "responsive";
  }, L = /* @__PURE__ */ new Set(["cardNotes", "cardFreeformItem", "cardImageItem", "cardCodeItem"]), W = ["positionedBox", "cardLayoutItemGroup"], U = (e2) => {
    if (L.has(e2.type.name) || "image" === e2.type.name && true === e2.attrs.background) return false;
    let t2 = e2.type.spec.group?.split(" ") ?? [];
    return !W.some((e3) => t2.includes(e3));
  }, j = (e2) => {
    let t2 = e2.firstChild;
    return t2 ? _(t2, (e3) => (0, P.U)(e3)).map((e3) => ({ ...e3, pos: e3.pos + 1 })) : null;
  };
  e.s(["d", 0, (e2) => {
    let t2 = false;
    return e2.descendants((e3) => !t2 && ("grid" !== e3.type.name || (t2 = true, false))), t2;
  }, "s", 0, (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      U(e3) && (t2 = true);
    }), t2;
  }, "w", 0, (e2, n2) => {
    if (!n2) return null;
    let r2 = (0, t.findChildren)(e2.state.doc, (e3) => (0, P.U)(e3) && e3.attrs.id === n2);
    return r2.length ? r2[0] : null;
  }, "P", 0, (e2, n2) => {
    if (!n2) return null;
    let r2 = (0, t.findChildren)(e2, (e3) => (0, P.U)(e3) && e3.attrs.id === n2);
    return r2.length ? r2[0] : null;
  }, "u", 0, (e2, n2) => {
    let r2 = e2.state.doc.nodeAt(n2), o2 = e2.state.doc.resolve(n2);
    return r2 && (0, P.U)(r2) ? { node: r2, pos: n2, start: o2.start, depth: o2.depth } : (0, t.findParentNodeClosestToPos)(e2.state.doc.resolve(n2), P.U);
  }, "h", 0, (e2, t2) => {
    if (!t2.length) return [];
    let n2 = [];
    return e2.state.doc.descendants((e3) => {
      (0, P.U)(e3) && t2.includes(e3.attrs.id) && n2.push(e3);
    }), n2;
  }, "t", 0, j, "A", 0, (e2, t2) => {
    let n2 = e2.resolve(t2);
    for (let e3 = n2.depth; e3 > 0; e3--) {
      let t3 = n2.node(e3);
      if ((0, P.U)(t3)) return t3.attrs.dir;
    }
    return null;
  }, "l", 0, D, "J", 0, (e2) => _(e2, B).map((e3) => e3.node), "L", 0, (e2) => {
    if ("grid" !== D(e2)) return null;
    let t2 = null;
    return e2.forEach((e3, n2) => {
      t2 || "grid" !== e3.type.name || (t2 = { node: e3, offset: n2 });
    }), t2;
  }, "G", 0, (e2, t2) => e2.find((e3) => void 0 !== e3.attrs.container[t2])?.attrs.container[t2], "v", 0, (e2) => {
    if (!e2) return { id: null, pos: null };
    let { $from: t2, from: n2, to: r2 } = e2, o2 = null, l2 = null;
    return t2.doc.nodesBetween(n2, r2, (e3, n3) => {
      let r3 = t2.doc.resolve(n3).depth;
      return !(!o2 && (0, P.U)(e3)) || 1 !== r3 || (o2 = e3.attrs.id, l2 = n3, false);
    }), { id: o2, pos: l2 };
  }, "S", 0, (e2) => e2 ? e2.querySelector("[data-card-id] > div") : null, "x", 0, (e2) => j(e2)?.at(-1)?.node.attrs.id ?? null, "W", 0, (e2) => {
    let n2 = window.innerHeight || document.documentElement.clientHeight, r2 = window.innerWidth || document.documentElement.clientWidth, o2 = (0, t.findChildren)(e2.state.doc, P.U).map((t2) => ({ pos: t2.pos, element: e2.view.nodeDOM(t2.pos) })).filter((e3) => e3.element instanceof HTMLElement), l2 = null, i2 = 0, s2 = [];
    return o2.forEach(({ element: e3, pos: t2 }, o3) => {
      let a2 = e3.getBoundingClientRect();
      if (!(a2.left >= 0 && a2.right <= r2)) return;
      let c2 = Math.max(0, a2.top), d2 = Math.max(0, Math.min(n2, a2.bottom) - c2) / a2.height, u2 = { element: e3, index: o3, pos: t2, coordinates: { clientX: a2.left + a2.width / 2, clientY: a2.top + a2.height / 2, top: a2.top, left: a2.left, bottom: a2.bottom, right: a2.right } };
      d2 > 0 && s2.push(u2), d2 > i2 && (i2 = d2, l2 = u2);
    }), { mostVisible: l2, visibleCards: s2 };
  }, "H", 0, U, "_", 0, (e2) => "cardImageItem" === e2.type.name, "e", 0, B, "k", 0, (e2) => {
    if (!(0, P.U)(e2) || null == e2.attrs.generatorInput) return false;
    let { status: t2 } = e2.attrs.generatorInput;
    return "done" !== t2 && ("generating" !== t2 || F(e2));
  }, "n", 0, (e2, t2, r2) => e2 ?? t2 ?? r2 ?? (0, n.a)()], 75524);
}, 676876, 223539, 509510, 285598, 119099, 84918, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(675741), n = e.i(755453), r = e.i(175863), o = e.i(596523), l = e.i(335694), i = e.i(761657), s = e.i(615505), a = e.i(714521);
  let c = () => new r.x({ key: new r.p("fontSize"), props: { decorations(e2) {
    let t2 = [];
    if (e2.doc.descendants((e3, n2) => {
      if (!["calloutBox", "smartLayoutCell", "gridItem"].includes(e3.type.name) || !e3.firstChild) return;
      let r2 = (0, a.F)(e3.firstChild);
      t2.push(s.G.node(n2, n2 + e3.nodeSize, {}, { isFirstChildFontSizeDecoration: true, firstChildSize: r2 }));
    }), 0 != t2.length) return s.q.create(e2.doc, t2);
  } } });
  e.s(["U", 0, c, "C", 0, (e2) => e2.find((e3) => e3.spec.isFirstChildFontSizeDecoration)?.spec || {}], 223539);
  let d = { fontId: null, fontFamily: null, fontWeight: null }, u = n.Extension.create({ name: "fontSize", addProseMirrorPlugins: () => [c()], addInputRules: () => Object.entries((0, i.F)()).map(([e2, { inputRegex: t2, type: n2 }]) => t2 ? (0, o.t)({ find: t2, getAttributes: (t3) => ("heading" !== n2 || h(t3).includes("heading")) && ("title" !== n2 || h(t3).includes("title")) ? { fontSize: e2, ...d } : null }) : null).filter((e2) => !!e2), addKeyboardShortcuts() {
    return Object.entries((0, i.F)()).reduce((e2, [t2, { level: n2, type: r2 }]) => "heading" === r2 && n2 ? { ...e2, [`Mod-Alt-${n2}`]: () => this.editor.commands.setFontSize(t2) } : e2, {});
  }, addCommands: () => ({ setFontSize: (e2) => ({ tr: t2, dispatch: n2, state: r2 }) => !n2 || (t2.selection.ranges.forEach((n3) => {
    let o2 = n3.$from.pos, l2 = n3.$to.pos, { nodes: i2 } = r2.schema;
    r2.doc.nodesBetween(o2, l2, (n4, r3) => {
      if ("footnote" === n4.type.name) return false;
      if (!n4.isTextblock) return;
      let o3 = f({ name: n4.type.name, allowedSizes: h(n4), supportsFontSize: !!n4.type.spec.attrs?.fontSize }, e2);
      if ("none" !== o3.kind) {
        if (o3.nodeType) t2.setNodeMarkup(r3, i2[o3.nodeType], { ...n4.attrs, ...o3.attrs });
        else for (let [e3, n5] of Object.entries(o3.attrs)) t2.setNodeAttribute(r3, e3, n5);
        t2.setMeta("annotationEvent", { type: "update-node-attrs", pos: r3 }), (0, a.p)(t2, n4, r3);
      }
    });
  }), true) }), extendNodeSchema: (e2) => ({ allowFontSizes: (0, n.callOrReturn)((0, n.getExtensionField)(e2, "allowFontSizes", e2)) ?? "" }) }), p = (e2) => e2.attrs.role || (0, a.F)(e2) || "default", h = (e2) => e2.type.spec.allowFontSizes?.split(" ") ?? [], f = (e2, n2) => {
    let r2;
    if ((0, t.f)(n2)) return e2.supportsFontSize ? { kind: "apply", attrs: { fontSize: n2 } } : { kind: "none" };
    let { type: o2, level: l2, role: i2 } = (0, a.A)(n2);
    if (i2) return "heading" === o2 ? "heading" === e2.name ? { kind: "apply", attrs: { role: i2, fontSize: null, ...d } } : { kind: "apply", nodeType: "heading", attrs: { level: 3, role: i2, fontSize: null, ...d } } : "paragraph" === e2.name ? { kind: "apply", attrs: { role: i2, fontSize: null, ...d } } : { kind: "apply", nodeType: "paragraph", attrs: { role: i2, fontSize: null, ...d } };
    if ("heading" === o2 && null != l2) return e2.allowedSizes.includes("heading") ? { kind: "apply", attrs: { fontSize: n2, role: null, ...d } } : { kind: "apply", nodeType: "heading", attrs: { level: l2, fontSize: null, role: null, ...d } };
    if ("title" === o2 && null != l2) return e2.allowedSizes.includes("title") ? { kind: "apply", attrs: { fontSize: n2, role: null, ...d } } : { kind: "apply", nodeType: "title", attrs: { level: l2, fontSize: null, role: null, ...d } };
    let s2 = "default" === n2 ? null : n2;
    return "heading" === (r2 = e2.name) || "title" === r2 ? { kind: "apply", nodeType: "paragraph", attrs: { fontSize: s2, role: null, ...d } } : e2.supportsFontSize ? { kind: "apply", attrs: { fontSize: s2, role: null, ...d } } : { kind: "none" };
  };
  e.s(["j", 0, u, "Z", 0, h, "w", 0, p, "O", 0, (e2, t2 = e2.selection) => {
    let { from: r2, to: o2 } = t2;
    return [...new Set((0, n.findChildrenInRange)(e2.doc, { from: r2, to: o2 }, (e3) => e3.isTextblock).reverse().map(({ node: e3 }) => e3.attrs.fontSize).filter((e3) => void 0 !== e3))];
  }, "Q", 0, (e2, t2 = e2.selection) => {
    if (t2.empty) {
      let e3 = t2.$from.parent;
      return e3.isTextblock ? p(e3) : "default";
    }
    let n2 = /* @__PURE__ */ new Set();
    return ((0, l.f)(e2, (e3) => {
      if (e3.isTextblock) return n2.add(p(e3)), false;
    }, t2), 0 === n2.size) ? "default" : 1 === n2.size ? n2.values().next().value ?? "default" : null;
  }, "b", 0, (e2, t2 = e2.selection) => {
    let n2 = e2.schema.marks.textStyle;
    if (!n2) return null;
    if (t2.empty) {
      let r3 = n2.isInSet(e2.storedMarks || t2.$head.marks());
      return r3 ? (0, a.H)(r3.attrs.fontSize) : null;
    }
    let r2 = /* @__PURE__ */ new Set();
    if ((0, l.f)(e2, (e3) => {
      if (!e3.isText) return;
      let t3 = n2.isInSet(e3.marks);
      r2.add(t3 ? t3.attrs.fontSize : null);
    }, t2), 1 !== r2.size) return null;
    let [o2] = r2;
    return "string" == typeof o2 ? (0, a.H)(o2) : null;
  }, "H", 0, (e2, t2, n2 = e2.selection) => {
    let r2 = e2.schema.marks.textStyle;
    if (!r2 || n2.empty) return null;
    let o2 = /* @__PURE__ */ new Set();
    if ((0, l.f)(e2, (e3, n3, l2, i3) => {
      if (!e3.isTextblock) return;
      let s2 = n3 + 1, c2 = t2(e3);
      e3.forEach((e4, t3) => {
        if (!e4.isText || Math.max(s2 + t3, l2) >= Math.min(s2 + t3 + e4.nodeSize, i3)) return;
        let n4 = r2.isInSet(e4.marks), d2 = n4 ? (0, a.H)(n4.attrs.fontSize) : null;
        o2.add(null != d2 ? d2 : c2);
      });
    }, n2), 1 !== o2.size) return null;
    let [i2] = o2;
    return i2;
  }, "R", 0, (e2, t2 = e2.selection) => {
    if (t2.empty) return true;
    if (!(t2 instanceof r.k)) return false;
    let { $from: n2, $to: o2 } = t2;
    return !!n2.parent.isTextblock && !!o2.parent.isTextblock && (0 !== n2.parentOffset || o2.parentOffset !== o2.parent.content.size);
  }], 676876);
  var m = e.i(524617);
  e.s(["V", 0, function e2(t2, o2 = 1, l2 = false) {
    let { doc: i2 } = t2, s2 = o2 < 0;
    if (!t2.nodeAfter) return null;
    if (t2.nodeAfter.inlineContent) return r.e.near(i2.resolve(t2.pos + (s2 ? t2.nodeAfter.content.size + 1 : 0)), o2);
    let a2 = (0, n.findChildren)(t2.nodeAfter, (e3) => e3.inlineContent || !l2 && r.C.isSelectable(e3));
    if (!a2 || 0 === a2.length) return r.C.create(i2, t2.pos);
    let c2 = t2.start(t2.depth + 1) + (s2 ? a2[a2.length - 1].pos : a2[0].pos);
    return e2(i2.resolve(c2), o2);
  }, "d", 0, (e2, t2) => {
    let n2, r2 = e2.doc, o2 = e2.steps.length - 1, l2 = e2.steps[o2];
    if (!l2 || !(l2 instanceof m.z || l2 instanceof m.w) || 0 === l2.slice.content.size) return null;
    let i2 = t2 || l2.slice.content.child(l2.slice.openStart)?.type.name;
    if (e2.mapping.maps[o2].forEach((e3, t3, r3) => {
      null == n2 && (n2 = r3);
    }), null == n2) return null;
    let s2 = r2.nodeAt(n2);
    if (s2 && s2.type.name === i2) return r2.resolve(n2);
    if (!i2) return console.warn("[getInsertedNodePos] Error selecting node, type not found in slice.lastChild", n2), null;
    for (let t3 = l2.from; t3 < e2.mapping.map(l2.to); t3++) {
      let n3 = e2.doc.nodeAt(t3);
      if (n3 && n3.type.name === i2) return r2.resolve(t3);
    }
    return null;
  }], 509510);
  var g = e.i(54182);
  let w = (e2, t2, n2) => t2 && r.C.isSelectable(t2) ? r.C.create(e2, n2) : null, y = (e2, t2, n2) => t2 && t2.inlineContent ? r.k.create(e2, n2) : null;
  function b(e2, t2, n2) {
    return e2 && n2 ? n2 : e2 && t2 ? t2 : !e2 && t2 ? t2 : !e2 && n2 ? n2 : null;
  }
  function v(e2, t2) {
    let { doc: n2, pos: o2, parent: l2, nodeAfter: i2, nodeBefore: s2 } = e2;
    if (l2.inlineContent) return r.k.create(n2, o2);
    let a2 = t2 > 0, c2 = b(a2, y(n2, s2, o2 - 1), y(n2, i2, o2 + 1));
    if (c2) return c2;
    if (g.O.valid(e2)) return new g.O(e2);
    if (l2.type.spec.isolating) {
      let t3 = b(a2, w(n2, s2, o2 - (s2?.nodeSize || 0)), w(n2, i2, o2));
      if (t3) return t3;
      if (0 === l2.childCount && r.C.isSelectable(l2)) return r.C.create(n2, e2.before());
    }
    return null;
  }
  function S(e2, t2 = 1) {
    let n2 = v(e2, t2);
    if (n2) return n2;
    for (let n3 = e2.depth - 1; n3 >= 0 && !e2.node(n3 + 1).type.spec.isolating; n3--) {
      let r2 = t2 < 0 ? e2.before(n3 + 1) : e2.after(n3 + 1), o2 = v(e2.doc.resolve(r2), t2);
      if (o2) return o2;
    }
    return null;
  }
  e.s(["R", 0, (e2, t2) => {
    let n2, r2 = e2.steps.length - 1, o2 = e2.steps[r2];
    return o2 instanceof m.z || o2 instanceof m.w ? (e2.mapping.maps[r2].forEach((e3, t3, r3, o3) => {
      null == n2 && (n2 = o3);
    }), null == n2) ? null : S(e2.doc.resolve(n2), t2) : null;
  }, "s", 0, S], 285598);
  var C = e.i(308822), x = r;
  class A extends x.e {
    positions;
    constructor(e2, t2) {
      if (0 === t2.length) throw RangeError("CanvasSelection requires at least one position");
      let n2 = [...t2].sort((e3, t3) => e3 - t3), r2 = n2.map((t3) => {
        let n3 = e2.resolve(t3), r3 = n3.nodeAfter;
        if (!r3) throw RangeError(`No node at position ${t3}`);
        let o2 = e2.resolve(t3 + r3.nodeSize);
        return new x.D(n3, o2);
      });
      super(r2[0].$from, r2[0].$to, r2), this.positions = n2;
    }
    map(e2, t2) {
      let n2 = [];
      for (let r3 of this.positions) {
        let o2 = t2.map(r3);
        if (n2.includes(o2)) continue;
        let l2 = e2.resolve(o2).nodeAfter;
        l2 && k(l2) && n2.push(o2);
      }
      if (n2.length > 0) return new A(e2, n2);
      let r2 = e2.resolve(t2.map(this.positions[0]));
      return x.e.near(r2);
    }
    content() {
      let e2 = this.$from.node(0), t2 = [];
      for (let n2 of this.positions) {
        let r2 = e2.nodeAt(n2);
        r2 && t2.push(r2);
      }
      return new C.k(C.y.from(t2), 0, 0);
    }
    getBookmark() {
      return new T(this.positions);
    }
    eq(e2) {
      return e2 instanceof A && e2.positions.length === this.positions.length && this.positions.every((t2, n2) => t2 === e2.positions[n2]);
    }
    toJSON() {
      return { type: "canvas", positions: this.positions };
    }
    static fromJSON(e2, t2) {
      if (!Array.isArray(t2.positions) || 0 === t2.positions.length) throw RangeError("Invalid input for CanvasSelection.fromJSON");
      return new A(e2, t2.positions);
    }
    static create(e2, t2) {
      return new A(e2, t2);
    }
    static single(e2, t2) {
      return new A(e2, [t2]);
    }
    static isSelectable(e2) {
      return k(e2);
    }
    get count() {
      return this.positions.length;
    }
    get isMulti() {
      return this.positions.length > 1;
    }
    togglePosition(e2, t2) {
      let n2 = this.positions.indexOf(t2);
      if (!(n2 >= 0)) return new A(e2, [...this.positions, t2]);
      {
        let t3 = this.positions.filter((e3, t4) => t4 !== n2);
        return 0 === t3.length ? this : new A(e2, t3);
      }
    }
    addPosition(e2, t2) {
      return this.positions.includes(t2) ? this : new A(e2, [...this.positions, t2]);
    }
    hasPosition(e2) {
      return this.positions.includes(e2);
    }
  }
  function k(e2) {
    return e2.type.spec.group?.includes("positionedBox") ?? false;
  }
  class T {
    positions;
    constructor(e2) {
      this.positions = e2;
    }
    map(e2) {
      let t2 = [];
      for (let n2 of this.positions) {
        let r2 = e2.mapResult(n2);
        r2.deleted || t2.push(r2.pos);
      }
      return new T(t2.length > 0 ? t2 : this.positions.map((t3) => e2.map(t3)));
    }
    resolve(e2) {
      let t2 = this.positions.filter((t3) => {
        try {
          let n3 = e2.resolve(t3).nodeAfter;
          return null != n3 && k(n3);
        } catch {
          return false;
        }
      });
      if (t2.length > 0) return new A(e2, t2);
      let n2 = Math.max(0, Math.min(this.positions[0] ?? 0, e2.content.size));
      return x.e.near(e2.resolve(n2));
    }
  }
  if (A.prototype.visible = false, !A.prototype.jsonID) try {
    x.e.jsonID("canvas", A);
  } catch (e2) {
  }
  e.s(["f", 0, A], 119099);
  var E = e.i(949125), z = e.i(78387);
  let M = "editorActionTelemetry", R = (e2, t2) => {
    if (t2 < 0 || t2 > e2.content.size) return {};
    let n2 = e2.nodeAt(t2), r2 = e2.resolve(t2), o2 = { node_type: n2?.type.name, node_id: n2?.attrs.id }, l2 = 0;
    for (let e3 = r2.depth; e3 > 0; e3--) {
      let t3 = r2.node(e3);
      "grid" === t3.type.name && l2++, "document" === t3.type.name && (o2.doc_id = t3.attrs.docId), "card" !== t3.type.name || o2.card_id || (o2.card_id = t3.attrs.id), "grid" === t3.type.name && 1 === l2 && (o2.grid_id = t3.attrs.id, o2.grid_direction = t3.attrs.options?.gridDirection ?? "horizontal");
    }
    return n2?.type.name === "grid" && (l2++, o2.grid_id = n2.attrs.id, o2.grid_direction = n2.attrs.options?.gridDirection ?? "horizontal"), l2 && (o2.grid_depth = l2), o2;
  }, $ = (e2, t2, n2, r2, o2 = e2.before) => {
    let l2 = e2.getMeta(M) ?? [];
    e2.setMeta(M, [...l2, { eventName: t2, properties: { ...R(o2, n2), ...r2 } }]);
  }, N = (e2, t2, n2, r2 = "command", o2 = {}) => $(e2, z.o.GRID_EDIT, t2, { action: n2, source: r2, ...o2 });
  e.s(["i", 0, M, "T", 0, R, "U", 0, $, "H", 0, (e2, t2, n2) => {
    if (!n2 || !["grid", "gridItem"].includes(n2.type.name)) return;
    let r2 = e2.doc.nodeAt(t2);
    if (!r2) return;
    let o2 = [.../* @__PURE__ */ new Set([...Object.keys(n2.attrs.options ?? {}), ...Object.keys(r2.attrs.options ?? {})])].filter((e3) => !(0, E.default)(n2.attrs.options?.[e3], r2.attrs.options?.[e3])), l2 = ["backgroundColor", "style", "class"].filter((e3) => !(0, E.default)(n2.attrs[e3], r2.attrs[e3]));
    (o2.length || l2.length) && N(e2, t2, l2.includes("backgroundColor") || o2.some((e3) => ["fillStyle", "fillOpacity", "backgroundImage", "backgroundOverlay"].includes(e3)) ? "cellBackground" : "gridItem" === n2.type.name ? "cellOptions" : "gridOptions", "command", { option_keys: [...o2, ...l2].sort() });
  }, "C", 0, N], 84918);
}, 714521, 446601, 761657, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(429623);
  e.s(["f", () => t._], 446601);
  var t = t, n = e.i(408122), r = e.i(148908);
  let o = { sm: { ...t._.sm, flagged: true, shortcut: "/sm" }, default: { ...t._.default, shortcut: "/md" }, lg: { ...t._.lg, flagged: true, shortcut: "/lg" }, eyebrow: { ...t._.eyebrow, tierOnly: true, role: "eyebrow" }, caption: { ...t._.caption, tierOnly: true, role: "caption" }, h4: { ...t._.h4, mobileSize: 1.1, inputRegex: /^####\s$/, shortcut: "####" }, h3: { ...t._.h3, mobileSize: 1.25, inputRegex: /^###\s$/, shortcut: "###" }, h2: { ...t._.h2, mobileSize: 1.5, inputRegex: /^##\s$/, shortcut: "##" }, h1: { ...t._.h1, mobileSize: 2, inputRegex: /^#\s$/, shortcut: "#" }, subheading: { ...t._.subheading, tierOnly: true, role: "subheading" }, title: { ...t._.title, mobileSize: 2.25, inputRegex: /^!\s$/, shortcut: "!" }, titleLg: { ...t._.titleLg, mobileSize: 2.5, inputRegex: /^!!\s$/, shortcut: "!!" }, titleXl: { ...t._.titleXl, mobileSize: 2.75, inputRegex: /^!!!\s$/, shortcut: "!!!" } }, l = () => o, i = () => {
    let e2 = l();
    return { sm: { ...e2.sm, label: n.X._({ id: "LBkaLa" }) }, default: { ...e2.default, label: n.X._({ id: "5NwZ8t" }) }, lg: { ...e2.lg, label: n.X._({ id: "0Sz17G" }) }, eyebrow: { ...e2.eyebrow, label: n.X._({ id: "R_FXVt" }) }, caption: { ...e2.caption, label: n.X._({ id: "t7Nn0R" }) }, h4: { ...e2.h4, label: n.X._({ id: "nJeKmw" }) }, h3: { ...e2.h3, label: n.X._({ id: "SFN6dN" }) }, h2: { ...e2.h2, label: n.X._({ id: "El7NbA" }) }, h1: { ...e2.h1, label: n.X._({ id: "lXKZGw" }) }, subheading: { ...e2.subheading, label: n.X._({ id: "bhoK9T" }) }, title: { ...e2.title, label: n.X._({ id: "MHrjPM" }) }, titleLg: { ...e2.titleLg, label: n.X._({ id: "Xm_s-u" }) }, titleXl: { ...e2.titleXl, label: n.X._({ id: "bSLwU6" }) } };
  };
  e.s(["q", 0, () => (0, r.default)(Object.entries(i()).filter(([e2, { type: t2 }]) => "body" === t2), [([e2, { tierOnly: t2 }]) => +!!t2, ([e2, { size: t2 }]) => t2]), "F", 0, l, "u", 0, i, "k", 0, () => (0, r.default)(Object.entries(i()).filter(([e2, { type: t2 }]) => "heading" === t2), ([e2, { level: t2 }]) => t2), "I", 0, () => (0, r.default)(Object.entries(l()).filter(([e2, { type: t2 }]) => "title" === t2), ([e2, { level: t2 }]) => t2), "v", 0, () => (0, r.default)(Object.entries(i()).filter(([e2, { type: t2 }]) => "title" === t2), ([e2, { level: t2 }]) => t2)], 761657);
  let s = (e2) => null == e2 || void 0 == e2 ? i().default : i()[e2] || i().default, a = (e2) => Object.entries(i()).find(([t2, n2]) => "heading" === n2.type && n2.level == e2)?.[0], c = (e2) => Object.entries(i()).find(([t2, n2]) => "title" === n2.type && n2.level == e2)?.[0];
  e.s(["E", 0, (e2, t2) => !!t2 && (e2 || !t2.startsWith("/")), "p", 0, (e2, t2, n2) => {
    let r2 = e2.doc.type.schema.marks.textStyle;
    if (!r2) return;
    let o2 = n2 + 1;
    t2.forEach((t3, n3) => {
      let l2 = r2.isInSet(t3.marks);
      if (!l2 || null == l2.attrs.fontSize) return;
      let i2 = o2 + n3, s2 = i2 + t3.nodeSize;
      e2.removeMark(i2, s2, r2);
      let a2 = { ...l2.attrs, fontSize: null };
      Object.values(a2).some((e3) => null != e3) && e2.addMark(i2, s2, r2.create(a2));
    });
  }, "B", 0, a, "F", 0, (e2) => "heading" === e2.type.name ? a(e2.attrs.level) : "title" === e2.type.name ? c(e2.attrs.level) : e2.attrs.fontSize, "q", 0, c, "A", 0, s, "x", 0, (e2) => {
    let { type: t2 } = s(e2);
    return t2;
  }, "k", 0, (e2) => {
    let { type: t2 } = s(e2);
    return "heading" === t2 || "title" === t2;
  }, "S", 0, (e2) => "subheading" === e2 || "heading-3" === e2 || "heading-4" === e2, "H", 0, (e2) => {
    if ("string" != typeof e2) return null;
    let t2 = e2.match(/^(\d+(?:\.\d+)?)pt$/);
    return t2 ? Number(t2[1]) : null;
  }], 714521);
}, 304961, 289192, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(429623);
  e.s(["f", () => t.p], 289192);
  var t = t;
  let n = "cardFreeformItem";
  function r(e2, t2) {
    let r2 = null;
    return e2.forEach((e3, o2) => {
      r2 || e3.type.name !== n || (r2 = { node: e3, pos: t2 + 1 + o2, isFreeformOnly: true });
    }), r2 ?? { node: e2, pos: t2, isFreeformOnly: false };
  }
  let o = (e2) => e2 / t.p, l = (e2) => {
    let t2 = parseFloat(e2.style.width), n2 = parseFloat(e2.style.height) || parseFloat(e2.style.minHeight);
    return !Number.isFinite(t2) || t2 <= 0 ? null : { widthPx: t2, heightPx: Number.isFinite(n2) ? n2 : 0, widthPt: o(t2), heightPt: Number.isFinite(n2) ? o(n2) : 0 };
  };
  e.s(["U", 0, n, "x", 0, 24, "M", 0, l, "V", 0, (e2, t2) => {
    let n2 = document.elementFromPoint(t2.clientX, t2.clientY), r2 = n2?.closest(".gml-card__canvas");
    if (!r2 || !e2.dom.contains(r2)) return null;
    let o2 = l(r2);
    return o2 ? { canvasEl: r2, dims: o2 } : null;
  }, "B", 0, (e2, t2) => {
    let n2;
    try {
      n2 = e2.posAtDOM(t2, 0);
    } catch {
      return null;
    }
    if (n2 < 0) return null;
    let o2 = e2.state.doc.resolve(n2), l2 = (e3, t3) => r(e3, t3).pos + 1;
    if (o2.nodeAfter?.type.name === "card") return l2(o2.nodeAfter, n2);
    for (let e3 = o2.depth; e3 >= 0; e3--) if ("card" === o2.node(e3).type.name) return l2(o2.node(e3), o2.before(e3));
    return null;
  }, "D", 0, (e2, t2, n2) => {
    let r2 = Math.min(24, t2);
    return Math.max(r2 - t2, Math.min(n2 - r2, e2));
  }, "j", 0, r, "f", 0, (e2, t2) => e2.getBoundingClientRect().width / t2, "S", 0, (e2) => e2 * t.p, "L", 0, o, "F", 0, (e2) => {
    let t2 = parseFloat(getComputedStyle(e2).fontSize);
    return Number.isFinite(t2) && t2 > 0 ? Math.round(100 * o(t2)) / 100 : null;
  }, "I", 0, (e2, t2) => e2 / t2, "O", 0, (e2, t2) => o(e2 / t2), "k", 0, (e2, t2, n2, r2) => {
    let l2 = n2.getBoundingClientRect(), i = l2.width / r2.widthPx;
    return { xPt: o((e2 - l2.left) / i), yPt: o((t2 - l2.top) / i) };
  }], 304961);
}, 357128, 896678, 362952, 682006, 435253, 832300, 958859, 190946, 714273, (e) => {
  "use strict";
  let t, n;
  e.s(["n", () => eA, "S", () => eT, "m", () => eE], 714273), e.s(["L", () => et, "H", () => ei, "K", () => el, "m", () => eS, "a", () => er, "_", () => es, "D", () => ev, "A", () => ey, "l", () => eb, "$", () => ew, "x", () => ec, "J", () => eC, "X", () => ex, "e", () => Q, "v", () => eu, "N", () => ed, "k", () => eg, "W", () => em, "i", () => ef], 190946), e.s(["z", () => L, "$", () => Y, "c", () => W, "R", () => U, "W", () => Z, "G", () => V, "Z", () => j, "H", () => X, "L", () => q, "K", () => G, "g", () => K, "_", () => H, "S", () => J], 958859);
  var r = e.i(755453), o = e.i(308822), l = e.i(175863), i = e.i(615505), s = e.i(78387), a = e.i(509510), c = e.i(285598), d = e.i(119099), u = e.i(84918), p = e.i(524617), h = e.i(304961), f = e.i(576826), m = e.i(372764);
  let g = (e2) => "positionedTextbox" === e2.type.name || "positionedContentBox" === e2.type.name || "positionedImageBox" === e2.type.name || "positionedGroup" === e2.type.name || "shape" === e2.type.name, w = (e2, t2) => {
    let n2 = t2 + e2.nodeSize - 1, r2 = e2.lastChild;
    return r2?.type.name === "cardNotes" ? n2 - r2.nodeSize : n2;
  };
  e.s(["e", 0, w, "V", 0, (e2) => "card" === e2.type.name || "cardFreeformItem" === e2.type.name, "B", 0, (e2) => {
    for (let t2 = e2.depth; t2 > 0; t2--) if (g(e2.node(t2))) return true;
    return false;
  }, "J", 0, g, "C", 0, (e2) => "positionedTextbox" === e2.type.name || "positionedContentBox" === e2.type.name || "positionedGroup" === e2.type.name, "S", 0, () => `ff-${Math.random().toString(36).slice(2, 10)}`], 896678);
  let y = "card", b = "cardNotes", v = (e2, t2) => e2.ranges.length > 0 && e2.ranges.every(({ $from: e3, $to: n2 }) => {
    let r2 = e3.nodeAfter;
    return !!r2 && g(r2) && n2.pos === e3.pos + r2.nodeSize && e3.before(e3.depth) === t2;
  }), S = (e2) => (0, f.T)(e2.doc) ? (0, m.D)(e2.doc) : null, C = (e2, t2, n2, r2 = true) => {
    let o2 = e2.doc.resolve(t2), l2 = o2.parent;
    if (r2 && !((e3) => {
      if (e3.type.name === h.U) return true;
      let t3 = e3.childCount > 0;
      return e3.forEach((e4) => {
        e4.type.name !== b && (g(e4) || (t3 = false));
      }), t3;
    })(l2)) return null;
    let i2 = e2.schema.nodes.positionedContentBox;
    return i2 && l2.type.contentMatch.matchType(i2) ? { container: l2, insertAt: w(l2, o2.before(o2.depth)), boxType: i2, canvas: n2 } : null;
  }, x = (e2, t2) => {
    if (0 === e2.childCount) return false;
    let n2 = false;
    return e2.forEach((e3) => {
      e3.type.name === y && (n2 = true);
    }), !n2 && t2.boxType.validContent(e2);
  }, A = (e2, t2, n2, r2) => {
    let { insertAt: o2 } = t2, l2 = e2.steps.length;
    if (e2.insert(o2, t2.boxType.create(((e3, { at: t3, anchor: n3 }) => {
      let { canvas: r3, container: o3 } = e3, l3 = Math.round(0.5 * r3.widthPt), i3 = Math.round(0.33 * r3.heightPt), s2 = "center" === n3, a2 = Math.round(t3 ? t3.x - (s2 ? l3 / 2 : 0) : (r3.widthPt - l3) / 2), c2 = Math.round(t3 ? t3.y - (s2 ? i3 / 2 : 0) : (r3.heightPt - i3) / 2), d2 = (e4, t4) => {
        let n4 = false;
        return o3.forEach((r4) => {
          r4.attrs.x === e4 && r4.attrs.y === t4 && (n4 = true);
        }), n4;
      };
      for (; d2(a2, c2); ) a2 += h.x, c2 += h.x;
      return { x: Math.round((0, h.D)(a2, l3, r3.widthPt)), y: Math.round((0, h.D)(c2, i3, r3.heightPt)), w: l3, h: i3 };
    })(t2, r2), n2)), e2.steps.length === l2) return false;
    let i2 = r2.selectBox ? d.f.single(e2.doc, o2) : (0, a.V)(e2.doc.resolve(o2));
    return i2 && e2.setSelection(i2), (0, u.U)(e2, s.o.FREEFORM_INSERT, o2, { source: r2.source, content_type: n2.firstChild?.type.name }, e2.doc), true;
  }, k = (e2, t2, n2) => {
    let l2, i2, s2 = S(e2);
    if (!s2) return false;
    let { selection: a2, schema: c2 } = e2;
    if ((0, r.findParentNode)(g)(a2)) return false;
    let d2 = (0, r.findParentNode)((e3) => e3.type.name === y)(a2);
    if (!d2) return false;
    let u2 = (0, h.j)(d2.node, d2.pos), p2 = C(e2, u2.pos + 1, s2, !v(a2, u2.pos));
    if (!p2) return false;
    let f2 = x(i2 = (l2 = (0, r.createNodeFromContent)(n2, c2)) instanceof o.y ? l2 : o.y.from(l2), p2) ? i2 : null;
    return !!f2 && A(t2, p2, f2, { at: null, anchor: "center", source: "toolbar" });
  }, T = (e2, t2, n2) => {
    if (0 === e2.childCount) return null;
    if (e2.firstChild?.isInline) {
      let t3 = n2.nodes.paragraph.createAndFill(null, e2);
      return t3 ? o.y.from(t3) : null;
    }
    let { contentMatch: r2 } = t2.boxType, l2 = [];
    for (let t3 = 0; t3 < e2.childCount; ) {
      let n3 = e2.child(t3);
      if (r2.matchType(n3.type)) {
        l2.push(n3), t3++;
        continue;
      }
      let i3 = r2.findWrapping(n3.type);
      if (!i3) return null;
      let s2 = [];
      for (; t3 < e2.childCount && e2.child(t3).type === n3.type; t3++) s2.push(e2.child(t3));
      l2.push(i3.reduceRight((e3, t4) => o.y.from(t4.create(null, e3)), o.y.from(s2)).firstChild);
    }
    let i2 = o.y.from(l2);
    return x(i2, t2) && l2.every(E) ? i2 : null;
  }, E = (e2) => {
    try {
      return e2.check(), true;
    } catch {
      return false;
    }
  }, z = (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      (e3.type.name === y || g(e3)) && (t2 = true);
    }), t2;
  };
  e.s(["d", 0, (e2, t2) => {
    let n2 = e2.dragging;
    if (!n2) return false;
    let { state: r2 } = e2, o2 = S(r2);
    if (!o2) return false;
    let l2 = (0, h.V)(e2, t2);
    if (!l2) return false;
    let i2 = (0, h.B)(e2, l2.canvasEl);
    if (null === i2) return false;
    let s2 = C(r2, i2, o2);
    if (!s2) return false;
    let a2 = n2.slice.content;
    if (!x(a2, s2)) return false;
    let c2 = (0, h.k)(t2.clientX, t2.clientY, l2.canvasEl, l2.dims), { tr: d2 } = r2;
    return !!A(d2, s2, a2, { at: { x: c2.xPt, y: c2.yPt }, anchor: "center", source: "drag" }) && (t2.preventDefault(), e2.dragging = null, e2.dispatch(d2), e2.focus(), true);
  }, "z", 0, k, "S", 0, (e2, t2, n2, l2) => {
    let i2 = S(e2);
    if (!i2 || z(n2.content)) return null;
    let { selection: s2, schema: a2 } = e2;
    if ((0, r.findParentNode)((e3) => g(e3) || e3.type.name === b)(s2)) return null;
    let c2 = (0, r.findParentNode)((e3) => e3.type.name === y)(s2);
    if (!c2) return null;
    let d2 = (0, h.j)(c2.node, c2.pos), u2 = C(e2, d2.pos + 1, i2, !v(s2, d2.pos));
    if (!u2) return null;
    let f2 = ((e3, t3, n3) => {
      let { content: r2, openStart: l3, openEnd: i3 } = e3;
      for (; l3 > 0 && i3 > 0 && 1 === r2.childCount; ) {
        let e4 = r2.firstChild;
        if ((e4.isTextblock || e4.childCount > 1 && t3.boxType.contentMatch.matchType(e4.type)) && T(r2, t3, n3)) break;
        r2 = e4.content, l3--, i3--;
      }
      return new o.k(r2, l3, i3);
    })(n2, u2, a2);
    if (z(f2.content)) return null;
    let m2 = T(f2.content, u2, a2) ?? ((e3, t3) => {
      if (0 === e3.openStart && 0 === e3.openEnd) return null;
      let n3 = t3.boxType.createAndFill();
      if (!n3) return null;
      try {
        let { doc: r2 } = new p.h(n3).replaceRange(0, n3.content.size, e3);
        return !r2.eq(n3) && x(r2.content, t3) ? r2.content : null;
      } catch {
        return null;
      }
    })(f2, u2);
    return m2 && A(t2, u2, m2, { at: l2?.containerChildPos === d2.pos + 1 ? { x: l2.x, y: l2.y } : null, anchor: "topLeft", source: "keyboard", selectBox: true }) ? "placed" : "blocked";
  }, "s", 0, (e2) => {
    if (!S(e2)) return false;
    let { selection: t2 } = e2;
    if ((0, r.findParentNode)(g)(t2)) return false;
    let n2 = (0, r.findParentNode)((e3) => e3.type.name === y)(t2);
    return !!n2 && v(t2, (0, h.j)(n2.node, n2.pos).pos);
  }], 362952);
  var M = l;
  let R = (e2) => Array.isArray(e2.cellOutlines) ? e2.cellOutlines : [], $ = (e2, t2, n2, r2, o2) => {
    let l2 = e2.doc.nodeAt(t2);
    if (!l2) return;
    let i2 = R(l2.attrs);
    if (0 === i2.length) return;
    let [s2, a2] = "row" === n2 ? ["top", "bottom"] : ["left", "right"], c2 = (e3, t3) => 1 === o2 ? e3 > r2 || !t3 && e3 === r2 ? e3 + 1 : e3 : e3 > r2 ? e3 - 1 : e3, d2 = i2.map((e3) => ({ ...e3, [s2]: c2(e3[s2], false), [a2]: c2(e3[a2], true) })).filter((e3) => e3[a2] > e3[s2]);
    e2.setNodeMarkup(t2, void 0, { ...l2.attrs, cellOutlines: d2 });
  }, N = (e2, t2, n2) => {
    let r2 = n2 > t2 ? n2 - 1 : n2;
    if (e2 === t2) return r2;
    let o2 = e2 > t2 ? e2 - 1 : e2;
    return o2 >= r2 ? o2 + 1 : o2;
  }, I = (e2, t2, n2, r2) => {
    let [o2, l2] = "row" === t2 ? ["top", "bottom"] : ["left", "right"];
    return e2.flatMap((e3) => {
      let t3, i2 = N(n2, n2, r2), s2 = [];
      for (let t4 = e3[o2]; t4 < e3[l2]; t4++) s2.push(N(t4, n2, r2));
      return (Math.max(...t3 = s2) - Math.min(...t3) + 1 !== t3.length && (s2 = s2.filter((e4) => e4 !== i2)), 0 === s2.length) ? [] : [{ ...e3, [o2]: Math.min(...s2), [l2]: Math.max(...s2) + 1 }];
    });
  }, _ = (e2, t2, n2) => {
    let r2 = e2.doc.nodeAt(t2);
    r2 && e2.setNodeMarkup(t2, void 0, { ...r2.attrs, cellOutlines: n2 });
  };
  e.s(["U", 0, I, "j", 0, _, "F", 0, $, "Q", 0, R], 682006);
  var O = e.i(777226);
  function F(e2) {
    let t2 = e2.cached.tableNodeTypes;
    if (!t2) for (let n2 in t2 = e2.cached.tableNodeTypes = {}, e2.nodes) {
      let r2 = e2.nodes[n2], o2 = r2.spec.tableRole;
      o2 && (t2[o2] = r2);
    }
    return t2;
  }
  if (e.s(["f", 0, F], 435253), "u" > typeof WeakMap) {
    let e2 = /* @__PURE__ */ new WeakMap();
    t = (t2) => e2.get(t2), n = (t2, n2) => (e2.set(t2, n2), n2);
  } else {
    let e2 = [], r2 = 0;
    t = (t2) => {
      for (let n2 = 0; n2 < e2.length; n2 += 2) if (e2[n2] == t2) return e2[n2 + 1];
    }, n = (t2, n2) => (10 == r2 && (r2 = 0), e2[r2++] = t2, e2[r2++] = n2);
  }
  class P {
    left;
    top;
    right;
    bottom;
    constructor(e2, t2, n2, r2) {
      this.left = e2, this.top = t2, this.right = n2, this.bottom = r2;
    }
  }
  class B {
    width;
    height;
    map;
    problems;
    constructor(e2, t2, n2, r2) {
      this.width = e2, this.height = t2, this.map = n2, this.problems = r2;
    }
    findCell(e2) {
      for (let t2 = 0; t2 < this.map.length; t2++) {
        let n2 = this.map[t2];
        if (n2 != e2) continue;
        let r2 = t2 % this.width, o2 = t2 / this.width | 0, l2 = r2 + 1, i2 = o2 + 1;
        for (let e3 = 1; l2 < this.width && this.map[t2 + e3] == n2; e3++) l2++;
        for (let e3 = 1; i2 < this.height && this.map[t2 + this.width * e3] == n2; e3++) i2++;
        return new P(r2, o2, l2, i2);
      }
      throw RangeError("No cell with offset " + e2 + " found");
    }
    firstRowCells() {
      return this.map.slice(0, this.width);
    }
    firstColCells() {
      return this.map.filter((e2, t2) => t2 % this.width == 0);
    }
    colCount(e2) {
      for (let t2 = 0; t2 < this.map.length; t2++) if (this.map[t2] == e2) return t2 % this.width;
      throw RangeError("No cell with offset " + e2 + " found");
    }
    nextCell(e2, t2, n2) {
      let { left: r2, right: o2, top: l2, bottom: i2 } = this.findCell(e2);
      return "horiz" == t2 ? (n2 < 0 ? 0 == r2 : o2 == this.width) ? null : this.map[l2 * this.width + (n2 < 0 ? r2 - 1 : o2)] : (n2 < 0 ? 0 == l2 : i2 == this.height) ? null : this.map[r2 + this.width * (n2 < 0 ? l2 - 1 : i2)];
    }
    rectBetween(e2, t2) {
      let { left: n2, right: r2, top: o2, bottom: l2 } = this.findCell(e2), { left: i2, right: s2, top: a2, bottom: c2 } = this.findCell(t2);
      return new P(Math.min(n2, i2), Math.min(o2, a2), Math.max(r2, s2), Math.max(l2, c2));
    }
    cellsInRect(e2) {
      let t2 = [], n2 = {};
      for (let r2 = e2.top; r2 < e2.bottom; r2++) for (let o2 = e2.left; o2 < e2.right; o2++) {
        let l2 = r2 * this.width + o2, i2 = this.map[l2];
        !n2[i2] && (n2[i2] = true, o2 == e2.left && o2 && this.map[l2 - 1] == i2 || r2 == e2.top && r2 && this.map[l2 - this.width] == i2 || t2.push(i2));
      }
      return t2;
    }
    positionAt(e2, t2, n2) {
      for (let r2 = 0, o2 = 0; ; r2++) {
        let l2 = o2 + n2.child(r2).nodeSize;
        if (r2 == e2) {
          let n3 = t2 + e2 * this.width, r3 = (e2 + 1) * this.width;
          for (; n3 < r3 && this.map[n3] < o2; ) n3++;
          return n3 == r3 ? l2 - 1 : this.map[n3];
        }
        o2 = l2;
      }
    }
    static get(e2) {
      return t(e2) || n(e2, (function(e3) {
        if ("table" != e3.type.spec.tableRole) throw RangeError("Not a table node: " + e3.type.name);
        let t2 = (function(e4) {
          let t3 = -1, n3 = false;
          for (let r3 = 0; r3 < e4.childCount; r3++) {
            let o3 = e4.child(r3), l3 = 0;
            if (n3) for (let t4 = 0; t4 < r3; t4++) {
              let n4 = e4.child(t4);
              for (let e5 = 0; e5 < n4.childCount; e5++) {
                let o4 = n4.child(e5);
                t4 + D(o4.attrs.rowspan) > r3 && (l3 += D(o4.attrs.colspan));
              }
            }
            for (let e5 = 0; e5 < o3.childCount; e5++) {
              let t4 = o3.child(e5);
              l3 += D(t4.attrs.colspan), D(t4.attrs.rowspan) > 1 && (n3 = true);
            }
            -1 == t3 ? t3 = l3 : t3 != l3 && (t3 = Math.max(t3, l3));
          }
          return t3;
        })(e3), n2 = e3.childCount, r2 = [], o2 = 0, l2 = null, i2 = [];
        for (let e4 = 0, o3 = t2 * n2; e4 < o3; e4++) r2[e4] = 0;
        for (let s3 = 0, a3 = 0; s3 < n2; s3++) {
          let c2 = e3.child(s3);
          a3++;
          for (let e4 = 0; ; e4++) {
            for (; o2 < r2.length && 0 != r2[o2]; ) o2++;
            if (e4 == c2.childCount) break;
            let d3 = c2.child(e4), { colwidth: u3 } = d3.attrs, p2 = D(d3.attrs.colspan), h2 = D(d3.attrs.rowspan);
            for (let e5 = 0; e5 < h2; e5++) {
              if (e5 + s3 >= n2) {
                (l2 || (l2 = [])).push({ type: "overlong_rowspan", pos: a3, n: h2 - e5 });
                break;
              }
              let c3 = o2 + e5 * t2;
              for (let e6 = 0; e6 < p2; e6++) {
                0 == r2[c3 + e6] ? r2[c3 + e6] = a3 : (l2 || (l2 = [])).push({ type: "collision", row: s3, pos: a3, n: p2 - e6 });
                let n3 = u3 && u3[e6];
                if (n3) {
                  let r3 = (c3 + e6) % t2 * 2, o3 = i2[r3];
                  null == o3 || o3 != n3 && 1 == i2[r3 + 1] ? (i2[r3] = n3, i2[r3 + 1] = 1) : o3 == n3 && i2[r3 + 1]++;
                }
              }
            }
            o2 += p2, a3 += d3.nodeSize;
          }
          let d2 = (s3 + 1) * t2, u2 = 0;
          for (; o2 < d2; ) 0 == r2[o2++] && u2++;
          u2 && (l2 || (l2 = [])).push({ type: "missing", row: s3, n: u2 }), a3++;
        }
        let s2 = new B(t2, n2, r2, l2), a2 = false;
        for (let e4 = 0; !a2 && e4 < i2.length; e4 += 2) null != i2[e4] && i2[e4 + 1] < n2 && (a2 = true);
        return a2 && (function(e4, t3, n3) {
          e4.problems || (e4.problems = []);
          for (let r3 = 0, o3 = {}; r3 < e4.map.length; r3++) {
            let l3 = e4.map[r3];
            if (o3[l3]) continue;
            o3[l3] = true;
            let i3 = n3.nodeAt(l3), s3 = null;
            for (let n4 = 0; n4 < i3.attrs.colspan; n4++) {
              let o4 = t3[2 * ((r3 + n4) % e4.width)];
              null == o4 || i3.attrs.colwidth && i3.attrs.colwidth[n4] == o4 || ((s3 || (s3 = (function(e5) {
                if (e5.colwidth) return e5.colwidth.slice();
                let t4 = [];
                for (let n5 = 0; n5 < e5.colspan; n5++) t4.push(0);
                return t4;
              })(i3.attrs)))[n4] = o4);
            }
            s3 && e4.problems.unshift({ type: "colwidth mismatch", pos: l3, colwidth: s3 });
          }
        })(s2, i2, e3), s2;
      })(e2));
    }
  }
  function D(e2) {
    let t2 = Number(e2);
    return Number.isInteger(t2) && t2 > 0 ? t2 : 1;
  }
  e.s(["c", 0, P, "f", 0, B, "p", 0, D], 832300);
  let L = new l.p("selectingCells");
  function W(e2) {
    if (!e2) return null;
    for (let t2 = e2.depth - 1; t2 > 0; t2--) if ("row" == e2.node(t2).type.spec.tableRole) return e2.node(0).resolve(e2.before(t2 + 1));
    return null;
  }
  function U(e2) {
    if (!e2) return null;
    for (let t2 = e2.depth; t2 > 0; t2--) {
      let n2 = e2.node(t2).type.spec.tableRole;
      if ("cell" === n2 || "header_cell" === n2) return e2.node(t2);
    }
    return null;
  }
  function j(e2) {
    let t2 = e2.$head;
    for (let e3 = t2.depth; e3 > 0; e3--) if ("row" == t2.node(e3).type.spec.tableRole) return true;
    return false;
  }
  function H(e2) {
    return e2 instanceof eA ? e2.$anchorCell.pos > e2.$headCell.pos ? e2.$anchorCell : e2.$headCell : e2 instanceof l.C && "cell" == e2.node.type.spec.tableRole ? e2.$anchor : W(e2.$head) || (function(e3) {
      if (!e3) return null;
      for (let t2 = e3.nodeAfter, n2 = e3.pos; t2; t2 = t2.firstChild, n2++) {
        let r2 = t2.type.spec.tableRole;
        if ("cell" == r2 || "header_cell" == r2) return e3.doc.resolve(n2);
      }
      for (let t2 = e3.nodeBefore, n2 = e3.pos; t2; t2 = t2.lastChild, n2--) {
        let r2 = t2.type.spec.tableRole;
        if ("cell" == r2 || "header_cell" == r2) return e3.doc.resolve(n2 - t2.nodeSize);
      }
      return null;
    })(e2.$head);
  }
  function G(e2) {
    return "row" == e2.parent.type.spec.tableRole && e2.nodeAfter;
  }
  function X(e2) {
    return e2.node(0).resolve(e2.pos + e2.nodeAfter.nodeSize);
  }
  function V(e2, t2) {
    return e2.depth == t2.depth && e2.pos >= t2.start(-1) && e2.pos <= t2.end(-1);
  }
  function q(e2, t2, n2) {
    let r2 = e2.start(-1), o2 = B.get(e2.node(-1)).nextCell(e2.pos - r2, t2, n2);
    return null == o2 ? null : e2.node(0).resolve(r2 + o2);
  }
  function J(e2, t2, n2) {
    let r2 = {};
    for (let t3 in e2) r2[t3] = e2[t3];
    return r2[t2] = n2, r2;
  }
  function K(e2, t2, n2 = 1) {
    let r2 = J(e2, "colspan", e2.colspan - n2);
    return r2.colwidth && (r2.colwidth = r2.colwidth.slice(), r2.colwidth.splice(t2, n2), r2.colwidth.some((e3) => e3 > 0) || (r2.colwidth = null)), r2;
  }
  function Y(e2, t2, n2 = 1) {
    let r2 = J(e2, "colspan", D(e2.colspan) + n2);
    if (r2.colwidth) {
      r2.colwidth = r2.colwidth.slice();
      for (let e3 = 0; e3 < n2; e3++) r2.colwidth.splice(t2, 0, 0);
    }
    return r2;
  }
  function Z(e2, t2, n2) {
    let r2 = F(t2.type.schema).header_cell;
    for (let o2 = 0; o2 < e2.height; o2++) if (t2.nodeAt(e2.map[n2 + o2 * e2.width]).type != r2) return false;
    return true;
  }
  function Q(e2) {
    let t2 = H(e2);
    if (!t2) return null;
    let n2 = t2.node(-1), r2 = t2.start(-1), o2 = B.get(n2);
    return { ...e2 instanceof eA ? o2.rectBetween(e2.$anchorCell.pos - r2, e2.$headCell.pos - r2) : o2.findCell(t2.pos - r2), map: o2, table: n2, tableStart: r2 };
  }
  let ee = ({ backgroundColor: e2, verticalAlign: t2, class: n2, style: r2 }) => ({ backgroundColor: e2, verticalAlign: t2, class: n2, style: r2 });
  function et(e2, { tableStart: t2, col: n2, table: r2, colMinPercent: o2, newColSize: l2 = 20 }) {
    let i2 = B.get(r2), s2 = n2 > 0 ? -1 : 0;
    Z(i2, r2, n2 + s2) && (s2 = 0 == n2 || n2 == i2.width ? null : 0);
    for (let o3 = 0; o3 < i2.height; o3++) {
      let l3 = o3 * i2.width + n2;
      if (n2 > 0 && n2 < i2.width && i2.map[l3 - 1] == i2.map[l3]) {
        let s3 = i2.map[l3], a3 = r2.nodeAt(s3);
        e2.setNodeMarkup(e2.mapping.map(t2 + s3), void 0, Y(a3.attrs, n2 - i2.colCount(s3))), o3 += D(a3.attrs.rowspan) - 1;
      } else {
        let a3 = null == s2 ? null : r2.nodeAt(i2.map[l3 + s2]), c3 = a3?.type ?? F(r2.type.schema).cell, d3 = i2.positionAt(o3, n2, r2);
        e2.insert(e2.mapping.map(t2 + d3), c3.createAndFill(a3 && ee(a3.attrs)));
      }
    }
    let a2 = (0, O.s)(r2.attrs.colWidths, i2.width), c2 = (0, O.Z)(a2, n2, l2, o2);
    if (a2.length === c2.length) return e2.setMeta("preventDispatch", true), false;
    let d2 = e2.doc.nodeAt(t2 - 1);
    return e2.setNodeMarkup(t2 - 1, void 0, { ...d2?.attrs, colWidths: [...c2] }), $(e2, t2 - 1, "col", n2, 1), true;
  }
  function en(e2, t2, n2) {
    let { map: r2, tableStart: o2, table: l2 } = t2, i2 = e2.mapping.maps.length;
    for (let t3 = 0; t3 < r2.height; ) {
      let s2 = t3 * r2.width + n2, a2 = r2.map[s2], c2 = l2.nodeAt(a2);
      if (n2 > 0 && r2.map[s2 - 1] == a2 || n2 < r2.width - 1 && r2.map[s2 + 1] == a2) e2.setNodeMarkup(e2.mapping.slice(i2).map(o2 + a2), void 0, K(c2.attrs, n2 - r2.colCount(a2)));
      else {
        let t4 = e2.mapping.slice(i2).map(o2 + a2);
        e2.delete(t4, t4 + c2.nodeSize);
      }
      t3 += D(c2.attrs.rowspan);
    }
    $(e2, o2 - 1, "col", n2, -1);
  }
  function er(e2, t2, n2) {
    if (!j(e2)) return false;
    let r2 = Q(e2);
    if (!r2 || 0 == r2.left && r2.right == r2.map.width) return false;
    let o2 = [];
    for (let e3 = r2.right - 1; en(t2, r2, e3), o2.push(e3), e3 != r2.left; e3--) r2.table = r2.tableStart ? t2.doc.nodeAt(r2.tableStart - 1) : t2.doc, r2.map = B.get(r2.table);
    let i2 = (0, O.U)((0, O.w)(r2.table.attrs.colWidths).filter((e3, t3) => !o2.includes(t3))), s2 = t2.doc.nodeAt(r2.tableStart - 1);
    if (t2.setNodeMarkup(r2.tableStart - 1, void 0, { ...s2?.attrs, colWidths: i2 }), r2.right === r2.map.width) {
      let e3 = r2.tableStart + r2.map.positionAt(0, r2.left - 1, r2.table), n3 = t2.doc.resolve(e3), o3 = l.e.near(n3);
      t2.setSelection(o3);
    }
    return n2 && n2(t2), true;
  }
  function eo(e2, { map: t2, tableStart: n2, table: r2 }, o2) {
    let l2 = n2;
    for (let e3 = 0; e3 < o2; e3++) l2 += r2.child(e3).nodeSize;
    let i2 = [], s2 = o2 > 0 ? -1 : 0;
    (function(e3, t3, n3) {
      let r3 = F(t3.type.schema).header_cell;
      for (let o3 = 0; o3 < e3.width; o3++) if (t3.nodeAt(e3.map[o3 + n3 * e3.width]).type != r3) return false;
      return true;
    })(t2, r2, o2 + s2) && (s2 = 0 == o2 || o2 == t2.height ? null : 0);
    for (let l3 = 0, a2 = t2.width * o2; l3 < t2.width; l3++, a2++) if (o2 > 0 && o2 < t2.height && t2.map[a2] == t2.map[a2 - t2.width]) {
      let o3 = t2.map[a2], i3 = r2.nodeAt(o3).attrs;
      e2.setNodeMarkup(n2 + o3, void 0, J(i3, "rowspan", i3.rowspan + 1)), l3 += i3.colspan - 1;
    } else {
      let e3 = null == s2 ? F(r2.type.schema).cell : r2.nodeAt(t2.map[a2 + s2 * t2.width]).type;
      i2.push(e3.createAndFill());
    }
    return e2.insert(l2, F(r2.type.schema).row.create(null, i2)), $(e2, n2 - 1, "row", o2, 1), e2;
  }
  function el(e2, t2) {
    if (!j(e2.selection)) return false;
    if (t2) {
      let n2 = Q(e2.selection);
      if (!n2) return false;
      t2(eo(e2.tr, n2, n2.top));
    }
    return true;
  }
  function ei(e2, t2) {
    if (!j(e2.selection)) return false;
    if (t2) {
      let n2 = Q(e2.selection);
      if (!n2) return false;
      t2(eo(e2.tr, n2, n2.bottom));
    }
    return true;
  }
  function es(e2, t2, n2) {
    if (!j(e2)) return false;
    let r2 = Q(e2);
    if (!r2 || 0 == r2.top && r2.bottom == r2.map.height) return false;
    for (let e3 = r2.bottom - 1; !(function(e4, { map: t3, table: n3, tableStart: r3 }, o2) {
      let l2 = 0;
      for (let e5 = 0; e5 < o2; e5++) l2 += n3.child(e5).nodeSize;
      let i2 = l2 + n3.child(o2).nodeSize, s2 = e4.mapping.maps.length;
      e4.delete(l2 + r3, i2 + r3);
      for (let l3 = 0, i3 = o2 * t3.width; l3 < t3.width; l3++, i3++) {
        let a2 = t3.map[i3];
        if (o2 > 0 && a2 == t3.map[i3 - t3.width]) {
          let t4 = n3.nodeAt(a2).attrs;
          e4.setNodeMarkup(e4.mapping.slice(s2).map(a2 + r3), void 0, J(t4, "rowspan", t4.rowspan - 1)), l3 += t4.colspan - 1;
        } else if (o2 < t3.width && a2 == t3.map[i3 + t3.width]) {
          let i4 = n3.nodeAt(a2), c2 = i4.type.create(J(i4.attrs, "rowspan", i4.attrs.rowspan - 1), i4.content), d2 = t3.positionAt(o2 + 1, l3, n3);
          e4.insert(e4.mapping.slice(s2).map(r3 + d2), c2), l3 += i4.attrs.colspan - 1;
        }
      }
      $(e4, r3 - 1, "row", o2, -1);
    })(t2, r2, e3), e3 != r2.top; e3--) r2.table = r2.tableStart ? t2.doc.nodeAt(r2.tableStart - 1) : t2.doc, r2.map = B.get(r2.table);
    if (r2.bottom === r2.map.height) {
      let e3 = r2.tableStart + r2.map.positionAt(r2.top - 1, 0, r2.table), n3 = t2.doc.resolve(e3), o2 = l.e.near(n3);
      t2.setSelection(o2);
    }
    return n2 && n2(t2), true;
  }
  function ea(e2) {
    let t2 = e2.content;
    return 1 == t2.childCount && t2.firstChild.isTextblock && 0 == t2.firstChild.childCount;
  }
  function ec(e2, t2) {
    let n2 = e2.selection;
    if (!(n2 instanceof eA) || n2.$anchorCell.pos == n2.$headCell.pos) return false;
    let r2 = Q(e2.selection);
    if (!r2) return false;
    let { map: l2 } = r2;
    if ((function({ width: e3, height: t3, map: n3 }, r3) {
      let o2 = r3.top * e3 + r3.left, l3 = o2, i2 = (r3.bottom - 1) * e3 + r3.left, s2 = o2 + (r3.right - r3.left - 1);
      for (let t4 = r3.top; t4 < r3.bottom; t4++) {
        if (r3.left > 0 && n3[l3] == n3[l3 - 1] || r3.right < e3 && n3[s2] == n3[s2 + 1]) return true;
        l3 += e3, s2 += e3;
      }
      for (let l4 = r3.left; l4 < r3.right; l4++) {
        if (r3.top > 0 && n3[o2] == n3[o2 - e3] || r3.bottom < t3 && n3[i2] == n3[i2 + e3]) return true;
        o2++, i2++;
      }
      return false;
    })(l2, r2)) return false;
    if (t2) {
      let n3 = e2.tr, i2 = {}, s2 = o.y.empty, a2, c2, d2 = (function(e3, t3) {
        let n4 = /* @__PURE__ */ new Set();
        for (let r3 = t3.top + 1; r3 < t3.bottom; r3++) {
          let o2 = false;
          for (let n5 = 0; n5 < e3.width && !o2; n5++) n5 >= t3.left && n5 < t3.right || (o2 = e3.findCell(e3.map[r3 * e3.width + n5]).top === r3);
          o2 || n4.add(r3);
        }
        return n4;
      })(l2, r2);
      for (let e3 = r2.top; e3 < r2.bottom; e3++) for (let t3 = r2.left; t3 < r2.right; t3++) {
        let o2 = l2.map[e3 * l2.width + t3], u3 = r2.table.nodeAt(o2);
        if (!i2[o2]) if (i2[o2] = true, null == a2) a2 = o2, c2 = u3;
        else {
          if (ea(u3) || (s2 = s2.append(u3.content)), d2.has(e3)) continue;
          let t4 = n3.mapping.map(o2 + r2.tableStart);
          n3.delete(t4, t4 + u3.nodeSize);
        }
      }
      if (d2.size) {
        let e3 = {};
        for (let t4 of d2) {
          let n4 = /* @__PURE__ */ new Set();
          for (let e4 = 0; e4 < l2.width; e4++) e4 >= r2.left && e4 < r2.right || n4.add(l2.map[t4 * l2.width + e4]);
          for (let t5 of n4) e3[t5] = (e3[t5] ?? 0) + 1;
        }
        for (let t4 of Object.keys(e3)) {
          let o2 = Number(t4), l3 = r2.table.nodeAt(o2);
          n3.setNodeMarkup(n3.mapping.map(o2 + r2.tableStart), void 0, J(l3.attrs, "rowspan", D(l3.attrs.rowspan) - e3[t4]));
        }
        let t3 = 0;
        for (let e4 = 0; e4 < r2.bottom; e4++) {
          let o2 = r2.table.child(e4);
          if (d2.has(e4)) {
            let e5 = n3.mapping.map(t3 + r2.tableStart);
            n3.delete(e5, e5 + o2.nodeSize);
          }
          t3 += o2.nodeSize;
        }
      }
      let u2 = D(c2.attrs.colspan);
      if (n3.setNodeMarkup(a2 + r2.tableStart, void 0, J(Y(c2.attrs, u2, r2.right - r2.left - u2), "rowspan", r2.bottom - r2.top - d2.size)), s2.size) {
        let e3 = a2 + 1 + c2.content.size, t3 = ea(c2) ? a2 + 1 : e3;
        n3.replaceWith(t3 + r2.tableStart, e3 + r2.tableStart, s2);
      }
      n3.setSelection(new eA(n3.doc.resolve(a2 + r2.tableStart))), t2(n3);
    }
    return true;
  }
  function ed(e2, t2) {
    var n2;
    let r2 = F(e2.schema);
    return (n2 = ({ node: e3 }) => r2[e3.type.spec.tableRole], (e3, t3) => {
      let r3, o2, l2 = e3.selection;
      if (l2 instanceof eA) {
        if (l2.$anchorCell.pos != l2.$headCell.pos) return false;
        r3 = l2.$anchorCell.nodeAfter, o2 = l2.$anchorCell.pos;
      } else {
        if (!(r3 = U(l2.$from))) return false;
        o2 = W(l2.$from).pos;
      }
      if (1 == r3.attrs.colspan && 1 == r3.attrs.rowspan) return false;
      if (t3) {
        let i2, s2 = r3.attrs, a2 = [], c2 = s2.colwidth;
        s2.rowspan > 1 && (s2 = J(s2, "rowspan", 1)), s2.colspan > 1 && (s2 = J(s2, "colspan", 1));
        let d2 = Q(e3.selection);
        if (!d2) return false;
        let u2 = e3.tr;
        for (let e4 = 0; e4 < d2.right - d2.left; e4++) a2.push(c2 ? J(s2, "colwidth", c2 && c2[e4] ? [c2[e4]] : null) : s2);
        for (let e4 = d2.top; e4 < d2.bottom; e4++) {
          let t4 = d2.map.positionAt(e4, d2.left, d2.table);
          e4 == d2.top && (t4 += r3.nodeSize);
          for (let o3 = d2.left, l3 = 0; o3 < d2.right; o3++, l3++) (o3 != d2.left || e4 != d2.top) && u2.insert(i2 = u2.mapping.map(t4 + d2.tableStart, 1), n2({ node: r3, row: e4, col: o3 }).createAndFill(a2[l3]));
        }
        u2.setNodeMarkup(o2, n2({ node: r3, row: d2.top, col: d2.left }), a2[0]), l2 instanceof eA && u2.setSelection(new eA(u2.doc.resolve(l2.$anchorCell.pos), i2 && u2.doc.resolve(i2))), t3(u2);
      }
      return true;
    })(e2, t2);
  }
  function eu(e2, t2) {
    return function(n2, r2) {
      if (!j(n2.selection)) return false;
      let o2 = H(n2.selection);
      if (o2.nodeAfter?.attrs[e2] === t2) return false;
      if (r2) {
        let l2 = n2.tr;
        n2.selection instanceof eA ? n2.selection.forEachCell((n3, r3) => {
          n3.attrs[e2] !== t2 && l2.setNodeMarkup(r3, void 0, J(n3.attrs, e2, t2));
        }) : l2.setNodeMarkup(o2.pos, void 0, J(o2.nodeAfter.attrs, e2, t2)), r2(l2);
      }
      return true;
    };
  }
  function ep(e2, t2, n2) {
    let r2 = t2.map.cellsInRect({ left: 0, top: 0, right: "row" == e2 ? t2.map.width : 1, bottom: "column" == e2 ? t2.map.height : 1 });
    for (let e3 = 0; e3 < r2.length; e3++) {
      let o2 = t2.table.nodeAt(r2[e3]);
      if (o2 && o2.type !== n2.header_cell) return false;
    }
    return true;
  }
  function eh(e2, t2) {
    if ((t2 = t2 || { useDeprecatedLogic: false }).useDeprecatedLogic) return function(t3, n2) {
      if (!j(t3.selection)) return false;
      if (n2) {
        let r2 = F(t3.schema), o2 = Q(t3.selection);
        if (!o2) return false;
        let l2 = t3.tr, i2 = o2.map.cellsInRect("column" == e2 ? new P(o2.left, 0, o2.right, o2.map.height) : "row" == e2 ? new P(0, o2.top, o2.map.width, o2.bottom) : o2), s2 = i2.map((e3) => o2.table.nodeAt(e3));
        for (let e3 = 0; e3 < i2.length; e3++) s2[e3].type == r2.header_cell && l2.setNodeMarkup(o2.tableStart + i2[e3], r2.cell, s2[e3].attrs);
        if (0 == l2.steps.length) for (let e3 = 0; e3 < i2.length; e3++) l2.setNodeMarkup(o2.tableStart + i2[e3], r2.header_cell, s2[e3].attrs);
        n2(l2);
      }
      return true;
    };
    return function(t3, n2) {
      if (!j(t3.selection)) return false;
      if (n2) {
        let r2 = F(t3.schema), o2 = Q(t3.selection);
        if (!o2) return false;
        let l2 = t3.tr, i2 = ep("row", o2, r2), s2 = ep("column", o2, r2), a2 = +!!("column" === e2 ? i2 : "row" === e2 && s2), c2 = "column" == e2 ? new P(0, a2, 1, o2.map.height) : "row" == e2 ? new P(a2, 0, o2.map.width, 1) : o2, d2 = "column" == e2 ? s2 ? r2.cell : r2.header_cell : "row" == e2 ? i2 ? r2.cell : r2.header_cell : r2.cell;
        o2.map.cellsInRect(c2).forEach((e3) => {
          let t4 = e3 + o2.tableStart, n3 = l2.doc.nodeAt(t4);
          n3 && l2.setNodeMarkup(t4, d2, n3.attrs);
        }), n2(l2);
      }
      return true;
    };
  }
  let ef = eh("row", { useDeprecatedLogic: true }), em = eh("column", { useDeprecatedLogic: true }), eg = eh("cell", { useDeprecatedLogic: true });
  function ew(e2) {
    return function(t2, n2) {
      if (!j(t2.selection)) return false;
      let r2 = (function(e3, t3) {
        if (t3 < 0) {
          let t4 = e3.nodeBefore;
          if (t4) return e3.pos - t4.nodeSize;
          for (let t5 = e3.index(-1) - 1, n3 = e3.before(); t5 >= 0; t5--) {
            let r3 = e3.node(-1).child(t5);
            if (r3.childCount) return n3 - 1 - r3.lastChild.nodeSize;
            n3 -= r3.nodeSize;
          }
        } else {
          if (e3.index() < e3.parent.childCount - 1) return e3.pos + e3.nodeAfter.nodeSize;
          let t4 = e3.node(-1);
          for (let n3 = e3.indexAfter(-1), r3 = e3.after(); n3 < t4.childCount; n3++) {
            let e4 = t4.child(n3);
            if (e4.childCount) return r3 + 1;
            r3 += e4.nodeSize;
          }
        }
      })(H(t2.selection), e2);
      if (null == r2) return false;
      if (n2) {
        let e3 = t2.doc.resolve(r2);
        n2(t2.tr.setSelection(l.k.between(e3, X(e3))).scrollIntoView());
      }
      return true;
    };
  }
  function ey(e2, t2, n2) {
    let r2 = e2.$anchor;
    for (let e3 = r2.depth; e3 > 0; e3--) if ("table" == r2.node(e3).type.spec.tableRole) {
      t2.delete(r2.before(e3), r2.after(e3)).scrollIntoView();
      let o2 = (0, c.R)(t2);
      return o2 && t2.setSelection(o2), n2 && n2(t2), true;
    }
    return false;
  }
  let eb = (e2, t2, n2) => e2 instanceof eA && !!(e2.isSelectingAllCells() && e2.everyCell(ea)) && ey(e2, t2, n2), ev = (e2, t2, n2) => e2 instanceof eA && !!e2.isRowSelection() && !!e2.everyCell(ea) && es(e2, t2, n2), eS = (e2, t2, n2) => e2 instanceof eA && !!e2.isColSelection() && !!e2.everyCell(ea) && er(e2, t2, n2), eC = (e2, t2, n2, r2, o2, l2) => {
    if (!j(n2)) return false;
    let i2 = Q(n2);
    if (!i2) return false;
    let s2 = (function(e3, { tableStart: t3, fromCol: n3, toCol: r3, table: o3, colMinPercent: l3 = 10, newColSize: i3 = 20 }) {
      if (n3 === r3) return false;
      let s3 = B.get(o3);
      if (n3 < 0 || n3 >= s3.width || r3 < 0 || r3 > s3.width) return console.warn("Invalid column indices:", { fromCol: n3, toCol: r3, mapWidth: s3.width }), false;
      let a2 = R(o3.attrs);
      if (!et(e3, { tableStart: t3, col: r3, table: o3, colMinPercent: l3, newColSize: i3 })) return console.warn("Failed to add column at position:", r3), false;
      let c2 = e3.doc.nodeAt(t3 - 1), d2 = B.get(c2), u2 = r3 <= n3 ? n3 + 1 : n3;
      for (let n4 = 0; n4 < d2.height; n4++) {
        let o4 = d2.positionAt(n4, u2, c2), l4 = d2.positionAt(n4, r3, c2), i4 = c2.nodeAt(o4);
        if (i4) {
          let n5 = t3 + l4, r4 = c2.nodeAt(l4);
          if (r4) {
            let o5 = i4.copy(i4.content);
            e3.replaceWith(n5, n5 + r4.nodeSize, o5), c2 = e3.doc.nodeAt(t3 - 1), d2 = B.get(c2);
          }
        }
      }
      let p2 = e3.doc.nodeAt(t3 - 1), h2 = B.get(p2);
      en(e3, { left: u2, right: u2 + 1, top: 0, bottom: h2.height, tableStart: t3, map: h2, table: p2 }, u2);
      let f2 = e3.doc.nodeAt(t3 - 1), { colWidths: m2 } = f2.attrs;
      if (m2 && m2.length > 0) {
        let n4 = (0, O.G)(m2, [u2]);
        e3.setNodeMarkup(t3 - 1, void 0, { ...f2.attrs, colWidths: n4 });
      }
      return a2.length > 0 && _(e3, t3 - 1, I(a2, "col", n3, r3)), true;
    })(r2, { tableStart: i2.tableStart, fromCol: e2, toCol: t2, table: i2.table, colMinPercent: l2?.colMinPercent || 10, newColSize: l2?.newColSize || 20 });
    return s2 && o2 && o2(r2), s2;
  }, ex = (e2, t2, n2, r2, o2) => {
    if (!j(n2)) return false;
    let l2 = Q(n2);
    if (!l2) return false;
    let i2 = (function(e3, { tableStart: t3, fromRow: n3, toRow: r3, table: o3 }) {
      let l3 = B.get(o3);
      if (n3 < 0 || n3 >= l3.height || r3 < 0 || r3 > l3.height || r3 === n3 || r3 === n3 + 1) return false;
      let i3 = o3.child(n3), s2 = t3;
      for (let e4 = 0; e4 < n3; e4++) s2 += o3.child(e4).nodeSize;
      let a2 = s2 + i3.nodeSize;
      e3.delete(s2, a2);
      let c2 = e3.doc.nodeAt(t3 - 1);
      if (!c2) return false;
      let d2 = r3 > n3 ? r3 - 1 : r3, u2 = t3;
      for (let e4 = 0; e4 < d2; e4++) u2 += c2.child(e4).nodeSize;
      e3.insert(u2, i3.copy(i3.content));
      let p2 = R(o3.attrs);
      return p2.length > 0 && _(e3, t3 - 1, I(p2, "row", n3, r3)), true;
    })(r2, { tableStart: l2.tableStart, fromRow: e2, toRow: t2, table: l2.table });
    return i2 && o2 && o2(r2), i2;
  };
  class eA extends M.e {
    $anchorCell;
    $headCell;
    visible;
    constructor(e2, t2 = e2) {
      let n2 = e2.node(-1), r2 = B.get(n2), o2 = e2.start(-1), l2 = r2.rectBetween(e2.pos - o2, t2.pos - o2), i2 = e2.node(0), s2 = r2.cellsInRect(l2).filter((e3) => e3 != t2.pos - o2);
      s2.unshift(t2.pos - o2);
      let a2 = s2.map((e3) => {
        let t3 = n2.nodeAt(e3), r3 = e3 + o2 + 1;
        return new M.D(i2.resolve(r3), i2.resolve(r3 + t3.content.size));
      });
      super(a2[0].$from, a2[0].$to, a2), this.$anchorCell = e2, this.$headCell = t2, this.visible = false, this.$anchorCell = e2, this.$headCell = t2;
    }
    map(e2, t2) {
      let n2 = e2.resolve(t2.map(this.$anchorCell.pos)), r2 = e2.resolve(t2.map(this.$headCell.pos));
      if (G(n2) && G(r2) && V(n2, r2)) {
        let e3 = this.$anchorCell.node(-1) != n2.node(-1);
        return e3 && this.isRowSelection() ? eA.rowSelection(n2, r2) : e3 && this.isColSelection() ? eA.colSelection(n2, r2) : new eA(n2, r2);
      }
      return M.k.between(n2, r2);
    }
    content() {
      let e2 = this.$anchorCell.node(-1), t2 = B.get(e2), n2 = this.$anchorCell.start(-1), r2 = t2.rectBetween(this.$anchorCell.pos - n2, this.$headCell.pos - n2), l2 = {}, i2 = [];
      for (let n3 = r2.top; n3 < r2.bottom; n3++) {
        let s3 = [];
        for (let o2 = n3 * t2.width + r2.left, i3 = r2.left; i3 < r2.right; i3++, o2++) {
          let n4 = t2.map[o2];
          if (!l2[n4]) {
            l2[n4] = true;
            let o3 = t2.findCell(n4), i4 = e2.nodeAt(n4), a2 = r2.left - o3.left, c2 = o3.right - r2.right;
            if (a2 > 0 || c2 > 0) {
              let e3 = i4.attrs;
              a2 > 0 && (e3 = K(e3, 0, a2)), c2 > 0 && (e3 = K(e3, e3.colspan - c2, c2)), i4 = o3.left < r2.left ? i4.type.createAndFill(e3) : i4.type.create(e3, i4.content);
            }
            if (o3.top < r2.top || o3.bottom > r2.bottom) {
              let e3 = J(i4.attrs, "rowspan", Math.min(o3.bottom, r2.bottom) - Math.max(o3.top, r2.top));
              i4 = o3.top < r2.top ? i4.type.createAndFill(e3) : i4.type.create(e3, i4.content);
            }
            s3.push(i4);
          }
        }
        i2.push(e2.child(n3).copy(o.y.from(s3)));
      }
      let s2 = this.isColSelection() && this.isRowSelection() ? e2 : i2;
      return new o.k(o.y.from(s2), 1, 1);
    }
    replace(e2, t2 = o.k.empty) {
      let n2 = e2.steps.length, r2 = this.ranges;
      if (0 === t2.size) {
        if (this.isSelectingAllCells()) return void ey(this, e2);
        if (this.isRowSelection()) return void es(this, e2);
        if (this.isColSelection()) return void er(this, e2);
      }
      for (let l3 = 0; l3 < r2.length; l3++) {
        let { $from: i2, $to: s2 } = r2[l3], a2 = e2.mapping.slice(n2);
        e2.replace(a2.map(i2.pos), a2.map(s2.pos), l3 ? o.k.empty : t2);
      }
      let l2 = M.e.findFrom(e2.doc.resolve(e2.mapping.slice(n2).map(this.to)), -1);
      l2 && e2.setSelection(l2);
    }
    replaceWith(e2, t2) {
      this.replace(e2, new o.k(o.y.from(t2), 0, 0));
    }
    getTableNode() {
      return this.$anchorCell.node(-1);
    }
    isSelectingAllCells() {
      return B.get(this.$anchorCell.node(-1)).map.length === this.ranges.length;
    }
    everyCell(e2) {
      let t2 = true;
      return this.forEachCell((n2, r2) => {
        e2(n2, r2) || (t2 = false);
      }), t2;
    }
    forEachCell(e2) {
      let t2 = this.$anchorCell.node(-1), n2 = B.get(t2), r2 = this.$anchorCell.start(-1), o2 = n2.cellsInRect(n2.rectBetween(this.$anchorCell.pos - r2, this.$headCell.pos - r2));
      for (let n3 = 0; n3 < o2.length; n3++) e2(t2.nodeAt(o2[n3]), r2 + o2[n3]);
    }
    isColSelection() {
      let e2 = this.$anchorCell.index(-1), t2 = this.$headCell.index(-1);
      return !(Math.min(e2, t2) > 0) && Math.max(e2 + this.$anchorCell.nodeAfter.attrs.rowspan, t2 + this.$headCell.nodeAfter.attrs.rowspan) == this.$headCell.node(-1).childCount;
    }
    static colSelection(e2, t2 = e2) {
      let n2 = B.get(e2.node(-1)), r2 = e2.start(-1), o2 = n2.findCell(e2.pos - r2), l2 = n2.findCell(t2.pos - r2), i2 = e2.node(0);
      return o2.top <= l2.top ? (o2.top > 0 && (e2 = i2.resolve(r2 + n2.map[o2.left])), l2.bottom < n2.height && (t2 = i2.resolve(r2 + n2.map[n2.width * (n2.height - 1) + l2.right - 1]))) : (l2.top > 0 && (t2 = i2.resolve(r2 + n2.map[l2.left])), o2.bottom < n2.height && (e2 = i2.resolve(r2 + n2.map[n2.width * (n2.height - 1) + o2.right - 1]))), new eA(e2, t2);
    }
    isRowSelection() {
      let e2 = B.get(this.$anchorCell.node(-1)), t2 = this.$anchorCell.start(-1), n2 = e2.colCount(this.$anchorCell.pos - t2), r2 = e2.colCount(this.$headCell.pos - t2);
      return !(Math.min(n2, r2) > 0) && Math.max(n2 + this.$anchorCell.nodeAfter.attrs.colspan, r2 + this.$headCell.nodeAfter.attrs.colspan) == e2.width;
    }
    eq(e2) {
      return e2 instanceof eA && e2.$anchorCell.pos == this.$anchorCell.pos && e2.$headCell.pos == this.$headCell.pos;
    }
    static rowSelection(e2, t2 = e2) {
      let n2 = B.get(e2.node(-1)), r2 = e2.start(-1), o2 = n2.findCell(e2.pos - r2), l2 = n2.findCell(t2.pos - r2), i2 = e2.node(0);
      return o2.left <= l2.left ? (o2.left > 0 && (e2 = i2.resolve(r2 + n2.map[o2.top * n2.width])), l2.right < n2.width && (t2 = i2.resolve(r2 + n2.map[n2.width * (l2.top + 1) - 1]))) : (l2.left > 0 && (t2 = i2.resolve(r2 + n2.map[l2.top * n2.width])), o2.right < n2.width && (e2 = i2.resolve(r2 + n2.map[n2.width * (o2.top + 1) - 1]))), new eA(e2, t2);
    }
    toJSON() {
      return { type: "CellSelection2", anchor: this.$anchorCell.pos, head: this.$headCell.pos };
    }
    static fromJSON(e2, t2) {
      return new eA(e2.resolve(t2.anchor), e2.resolve(t2.head));
    }
    static create(e2, t2, n2 = t2) {
      return new eA(e2.resolve(t2), e2.resolve(n2));
    }
    getBookmark() {
      return new ek(this.$anchorCell.pos, this.$headCell.pos);
    }
  }
  if (!eA.prototype.jsonID) try {
    M.e.jsonID("CellSelection2", eA);
  } catch (e2) {
  }
  class ek {
    anchor;
    head;
    constructor(e2, t2) {
      this.anchor = e2, this.head = t2, this.anchor = e2, this.head = t2;
    }
    map(e2) {
      return new ek(e2.map(this.anchor), e2.map(this.head));
    }
    resolve(e2) {
      let t2 = e2.resolve(this.anchor), n2 = e2.resolve(this.head);
      return "row" == t2.parent.type.spec.tableRole && "row" == n2.parent.type.spec.tableRole && t2.index() < t2.parent.childCount && n2.index() < n2.parent.childCount && V(t2, n2) ? new eA(t2, n2) : M.e.near(n2, 1);
    }
  }
  function eT(e2) {
    if (!(e2.selection instanceof eA)) return null;
    let t2 = [];
    return e2.selection.forEachCell((e3, n2) => {
      t2.push(i.G.node(n2, n2 + e3.nodeSize, { class: "selectedCell" }));
    }), i.q.create(e2.doc, t2);
  }
  function eE(e2, t2, n2) {
    let r2, o2, l2 = (t2 || e2).selection, i2 = (t2 || e2).doc;
    if (l2 instanceof M.C && (o2 = l2.node.type.spec.tableRole)) {
      if ("cell" == o2 || "header_cell" == o2) r2 = eA.create(i2, l2.from);
      else if ("row" == o2) {
        let e3 = i2.resolve(l2.from + 1);
        r2 = eA.rowSelection(e3, e3);
      } else if (!n2) {
        let e3 = B.get(l2.node), t3 = l2.from + 1, n3 = t3 + e3.map[e3.width * e3.height - 1];
        r2 = eA.create(i2, t3 + 1, n3);
      }
    } else l2 instanceof M.k && (function({ $from: e3, $to: t3 }) {
      if (e3.pos == t3.pos || e3.pos < e3.pos - 6) return false;
      let n3 = e3.pos, r3 = t3.pos, o3 = e3.depth;
      for (; o3 >= 0 && !(e3.after(o3 + 1) < e3.end(o3)); o3--, n3++) ;
      for (let e4 = t3.depth; e4 >= 0 && !(t3.before(e4 + 1) > t3.start(e4)); e4--, r3--) ;
      return n3 == r3 && /row|table/.test(e3.node(o3).type.spec.tableRole);
    })(l2) ? r2 = M.k.create(i2, l2.from) : l2 instanceof M.k && (function({ $from: e3, $to: t3 }) {
      let n3, r3;
      for (let t4 = e3.depth; t4 > 0; t4--) {
        let r4 = e3.node(t4);
        if ("cell" === r4.type.spec.tableRole || "header_cell" === r4.type.spec.tableRole) {
          n3 = r4;
          break;
        }
      }
      for (let e4 = t3.depth; e4 > 0; e4--) {
        let n4 = t3.node(e4);
        if ("cell" === n4.type.spec.tableRole || "header_cell" === n4.type.spec.tableRole) {
          r3 = n4;
          break;
        }
      }
      return n3 !== r3 && 0 === t3.parentOffset;
    })(l2) && (r2 = M.k.create(i2, l2.$from.start(), l2.$from.end()));
    return r2 && (t2 || (t2 = e2.tr)).setSelection(r2), t2;
  }
  let ez = (e2) => {
    let { $to: t2, empty: n2 } = e2;
    return n2 && t2.parent.isTextblock && 0 === t2.parent.content.size;
  }, eM = (e2, t2) => {
    for (let n2 = e2.depth; n2 > 0; n2--) {
      let r2 = e2.index(n2 - 1) + 1;
      if (e2.node(n2 - 1).canReplaceWith(r2, r2, t2)) return e2.after(n2);
    }
    return e2.pos;
  }, eR = (e2, t2) => {
    let n2 = e2.index();
    return e2.parent.canReplaceWith(n2, n2, t2) ? e2.pos : eM(e2, t2);
  }, e$ = (e2, t2) => {
    let n2;
    if (e2 instanceof d.f) {
      let n3, { ranges: r3 } = e2, { $to: o2 } = r3[r3.length - 1];
      return eR(o2, (n3 = o2.parent.type.schema, t2 ?? n3.nodes.paragraph));
    }
    if (e2 instanceof l.C) {
      let n3, { $to: r3 } = e2;
      return eR(r3, (n3 = r3.parent.type.schema, t2 ?? n3.nodes.paragraph));
    }
    if (e2 instanceof eA && e2.ranges.length > 1) return e2.$anchorCell.after(-1);
    let { $to: r2 } = e2;
    return r2.parent.isTextblock ? eM(r2, (n2 = r2.parent.type.schema, t2 ?? n2.nodes.paragraph)) : r2.pos;
  }, eN = r.Extension.create({ name: "focusHelpers", addCommands: () => ({ focusDelayed: () => ({ editor: e2 }) => (requestAnimationFrame(() => e2.view instanceof i.j && e2.commands.focus()), true), insertContentAndSelect: (e2, t2 = {}) => ({ chain: n2, state: l2, tr: i2, view: a2, dispatch: c2 }) => {
    var d2;
    let p2, { bias: h2 = 1, placeAsFreeformBox: f2 = false, insertAfterSelection: m2 = false, becomesType: g2 } = t2;
    if (f2 && k(l2, i2, e2)) return c2 && a2.focus(), true;
    let w2 = i2.doc, y2 = i2.selection.from, b2 = (0, u.T)(w2, y2), v2 = (d2 = l2.schema, (p2 = (0, r.createNodeFromContent)(e2, d2)) instanceof o.y ? p2.firstChild : p2), S2 = !!v2?.isInline && l2.selection.empty;
    return (!m2 || S2 || ez(l2.selection) ? n2().insertContent(e2, { updateSelection: false }) : n2().insertContentAt(e$(l2.selection, g2 ?? v2?.type), e2, { updateSelection: false })).selectInsertedNode(h2).command(({ tr: e3 }) => (b2.grid_depth && (0, u.U)(e3, s.o.GRID_EDIT, y2, { action: "addContent", source: "command", content_type: v2?.type.name }, w2), true)).run();
  }, focusMapped: (e2, t2 = 0, n2 = -1) => ({ tr: r2, view: o2 }) => {
    let l2 = r2.mapping.map(e2, n2) + t2;
    try {
      let e3 = (0, a.V)(r2.doc.resolve(l2));
      e3 && r2.setSelection(e3), o2.focus();
    } catch (e3) {
      console.error("[focusMapped] error selecting pos", l2, e3);
    }
    return true;
  }, selectInsertedNode: (e2 = 1) => ({ tr: t2, view: n2 }) => {
    let r2 = (0, a.d)(t2);
    if (!r2) return false;
    let o2 = (0, a.V)(r2, e2);
    return !!o2 && (t2.setSelection(o2), n2.focus(), true);
  }, selectNodeAtPos: (e2, t2 = false) => ({ state: n2, tr: r2, view: o2 }) => {
    try {
      r2.setSelection(l.C.create(n2.doc, e2)), t2 && r2.scrollIntoView(), o2.focus();
    } catch (t3) {
      console.warn("[selectNodeAtPos] Error selecting node", e2, t3);
    }
    return true;
  }, selectInsideNodeAtPos: (e2, t2) => ({ tr: n2, state: r2 }) => {
    let o2 = r2.doc.resolve(e2), l2 = (0, a.V)(o2, t2);
    return !!l2 && (n2.setSelection(l2), true);
  }, deleteSelectionAndSelectNear: (e2 = 1) => ({ tr: t2, state: n2 }) => {
    let { selection: r2 } = n2;
    if (r2.empty) return false;
    if (t2.deleteSelection(), r2 instanceof d.f) {
      let e3 = (0, a.V)(t2.doc.resolve(t2.mapping.map(r2.$from.before())), -1);
      return e3 && t2.setSelection(e3), true;
    }
    t2.scrollIntoView();
    let o2 = (0, c.s)(t2.doc.resolve(r2.from), e2);
    return o2 && t2.setSelection(o2), true;
  } }) });
  e.s(["o", 0, eN, "Q", 0, ez, "d", 0, e$], 357128);
}, 963576, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    let t, { mapping: n, steps: r } = e2, o = [];
    return n.maps.forEach((e3, t2) => {
      if (e3.ranges.length) e3.forEach((e4, r2) => {
        let l = n.slice(t2).map(e4, -1), i = n.slice(t2).map(r2), s = n.invert().map(l, -1), a = n.invert().map(i);
        o.push({ oldStart: s, oldEnd: a, newStart: l, newEnd: i });
      });
      else {
        let e4 = r[t2];
        if ("pos" in e4) {
          let r2 = n.slice(t2 + 1).map(e4.pos), l = n.invert().map(r2);
          o.push({ oldStart: l, oldEnd: l, newStart: r2, newEnd: r2 });
        }
        if ("from" in e4) {
          let r2 = n.slice(t2 + 1).map(e4.from, -1), l = n.slice(t2 + 1).map(e4.to);
          o.push({ oldStart: n.invert().map(r2, -1), oldEnd: n.invert().map(l), newStart: r2, newEnd: l });
        }
      }
    }), 1 === (t = (function(e3, t2 = JSON.stringify) {
      let n2 = {};
      return e3.filter((e4) => {
        let r2 = t2(e4);
        return !Object.prototype.hasOwnProperty.call(n2, r2) && (n2[r2] = true);
      });
    })(o)).length ? t : t.filter((e3, n2) => !t.filter((e4, t2) => t2 !== n2).some((t2) => e3.oldStart >= t2.oldStart && e3.oldEnd <= t2.oldEnd && e3.newStart >= t2.newStart && e3.newEnd <= t2.newEnd));
  }], 963576);
}, 596523, 903986, 335694, (e) => {
  "use strict";
  var t = e.i(755453), n = e.i(175863);
  e.i(734710);
  var r = e.i(430378), o = e.i(78387);
  let l = (e2) => (n2) => (0, t.findParentNode)((t2) => i(e2, t2))(n2), i = (e2, t2) => Array.isArray(e2) && e2.indexOf(t2.type) > -1 || t2.type === e2;
  function s(e2) {
    return new t.InputRule({ find: e2.find, handler: ({ state: n2, range: r2, match: o2 }) => {
      let l2 = n2.doc.resolve(r2.from), i2 = (0, t.callOrReturn)(e2.getAttributes, void 0, o2) || {}, s2 = { ...l2.parent.attrs, ...i2 };
      if (!l2.node(-1).canReplaceWith(l2.index(-1), l2.indexAfter(-1), e2.type)) return;
      let { tr: a } = n2;
      a.delete(r2.from, r2.to).setBlockType(r2.from, r2.from, e2.type, s2);
    } });
  }
  e.s(["e", 0, (e2, n2) => (0, t.findChildren)(e2, (e3) => !!n2.isInSet(e3.marks)), "U", 0, l, "a", 0, (e2, t2 = 1) => (r2) => {
    let o2 = n.e.findFrom(r2.doc.resolve(e2), t2, true);
    return o2 ? r2.setSelection(o2) : r2;
  }], 903986), e.s(["t", 0, function(e2) {
    return new t.InputRule({ find: e2.find, handler: ({ state: n2, range: r2 }) => {
      let o2 = n2.doc.resolve(r2.from), l2 = (0, t.callOrReturn)(e2.getAttributes, void 0, o2.parent);
      if (!l2) return;
      let i2 = n2.tr.delete(r2.from, r2.to);
      Object.entries(l2).forEach(([e3, t2]) => {
        i2.setNodeAttribute(r2.from - 1, e3, t2);
      });
    } });
  }, "m", 0, function(e2) {
    return new t.InputRule({ find: e2.find, handler: ({ state: n2, range: r2, match: o2 }) => {
      let l2 = (0, t.callOrReturn)(e2.getAttributes, void 0, o2) || {}, { tr: i2 } = n2, s2 = r2.from, a = r2.to, c = n2.doc.resolve(s2).before();
      i2.replaceWith(c, a, e2.type.create(l2));
    } });
  }, "L", 0, (e2, i2) => {
    let a = s(e2);
    return new t.InputRule({ find: e2.find, handler: (t2) => {
      let { state: s2, range: c } = t2, d = new n.k(s2.doc.resolve(c.from), s2.doc.resolve(c.to));
      if (l(i2)(d)) return null;
      let u = a.handler(t2);
      return null !== u && r.f.track(o.o.NODE_INSERTED, { method: o._.INPUT_RULE, node_name: e2.type.name }), u;
    } });
  }, "V", 0, s], 596523), e.s(["f", 0, (e2, t2, n2 = e2.selection) => {
    for (let r2 of n2.ranges) {
      let n3 = r2.$from.pos, o2 = r2.$to.pos;
      e2.doc.nodesBetween(n3, o2, (e3, r3) => "footnote" !== e3.type.name && t2(e3, r3, n3, o2));
    }
  }], 335694);
}, 353865, (e) => {
  "use strict";
  var t = e.i(85547);
  e.s(["J", 0, (e2, t2) => {
    let n = [];
    try {
      n = e2.view.docView.descAt(t2)?.outerDeco || [];
    } catch (e3) {
      console.error(`[getDecorationsForNode] unable to find decorations at pos ${t2}`, e3.message);
    }
    return n;
  }, "e", 0, (e2) => {
    let t2 = e2.type.spec.group?.split(" ") || [];
    return t2.includes("block") || t2.includes("cardBlock");
  }, "U", 0, (e2) => e2.type.name === t.R]);
}, 555999, (e) => {
  "use strict";
  var t = e.i(755147);
  let n = (e2) => {
    let n2 = e2.getMeta(t.d);
    return n2?.isChangeOrigin === true;
  }, r = (e2) => n(e2) && !o(e2), o = (e2) => e2.getMeta(t.d)?.isUndoRedoOperation;
  e.s(["B", 0, (e2) => !r(e2), "N", 0, r, "o", 0, o, "c", 0, n]);
}, 379457, 471594, (e) => {
  "use strict";
  let t, n;
  var r = e.i(131254), o = e.i(256266);
  class l extends Map {
    accessTimes;
    throttledEvict;
    scheduledEvictionTimer = null;
    opts;
    constructor(e2, { evictionInterval: t2 = 500, staleTime: n2 = 1e4, safeCount: o2 = 0, maxCount: l2 = 1 / 0, calculateSize: i2, onEvict: s2 } = {}) {
      super(), this.opts = { evictionInterval: t2, staleTime: n2, safeCount: o2, maxCount: l2, calculateSize: i2, onEvict: s2 }, this.accessTimes = /* @__PURE__ */ new Map(), this.throttledEvict = (0, r.default)(this.evict.bind(this), t2, { leading: false, trailing: true }), e2 && e2.forEach(([e3, t3]) => {
        this.set(e3, t3);
      });
    }
    set(e2, t2) {
      return this.touch(e2), super.set(e2, t2), this;
    }
    get(e2) {
      return this.touch(e2), super.get(e2);
    }
    delete(e2) {
      return this.accessTimes.delete(e2), this.throttledEvict(), super.delete(e2);
    }
    clear() {
      return this.accessTimes.clear(), this.throttledEvict.cancel(), super.clear();
    }
    serialize() {
      return { _m: [...this.accessTimes.entries()], _v: [...this.entries()] };
    }
    static hydrate(e2, t2) {
      let n2 = new l(e2._v, t2);
      return n2.accessTimes = new Map(e2._m), n2;
    }
    touch(e2) {
      this.accessTimes.delete(e2), this.accessTimes.set(e2, performance.now()), this.throttledEvict();
    }
    clearScheduledEviction() {
      this.scheduledEvictionTimer && (clearTimeout(this.scheduledEvictionTimer), this.scheduledEvictionTimer = null);
    }
    scheduleEvict() {
      if (this.clearScheduledEviction(), this.calculateSize() <= this.opts.safeCount) return;
      let e2 = this.accessTimes.values().next();
      if (e2.done) return;
      let t2 = e2.value + this.opts.staleTime;
      this.scheduledEvictionTimer = setTimeout(this.evict.bind(this), t2 - performance.now());
    }
    evict() {
      this.clearScheduledEviction(), this.calculateSize() <= this.opts.safeCount || (this.evictStale(), this.evictLRU(), this.scheduleEvict());
    }
    evictStale() {
      let e2 = performance.now() - this.opts.staleTime;
      for (let [t2, n2] of this.accessTimes) {
        if (n2 >= e2) break;
        let r2 = super.get(t2);
        super.delete(t2), this.accessTimes.delete(t2), this.opts.onEvict?.(t2, r2, this);
      }
    }
    evictLRU() {
      for (let [e2] of this.accessTimes) {
        if (this.calculateSize() <= this.opts.maxCount) break;
        super.delete(e2), this.accessTimes.delete(e2);
      }
    }
    calculateSize() {
      return this.opts.calculateSize ? this.opts.calculateSize(this.entries()) : this.size;
    }
  }
  e.s(["f", 0, l], 471594);
  let i = (e2, t2) => e2 && document.body.contains(e2) ? e2.closest(t2) && e2.offsetParent ? i(e2.offsetParent, t2) + e2.offsetTop : e2.offsetTop : 0, s = ["input", "textarea"], a = (e2) => {
    if (!e2) return [0, 0];
    {
      let [t2, n2] = a(e2.parentNode);
      return [(e2.scrollTop || 0) + t2, (e2.scrollLeft || 0) + n2];
    }
  }, c = (e2, t2, n2) => {
    let r2 = e2.parentElement;
    for (; r2 && r2 !== t2 && r2.parentElement; ) {
      if (n2(r2)) return r2;
      r2 = r2.parentElement;
    }
    return null;
  }, d = (t = new l(void 0, { staleTime: 12e5, safeCount: 1500, maxCount: 5e4, calculateSize: (e2) => [...e2].reduce((e3, [t2, n2]) => e3 + n2.size, 0), onEvict: (e2, t2) => {
    t2.clear();
  } }), n = (e2, r2, o2 = 0) => {
    let i2 = false === r2 ? /* @__PURE__ */ new Map() : (t.has(r2) || t.set(r2, new l(void 0, { staleTime: void 0 === r2 ? 9e5 : 6e4, safeCount: 1e3 * (void 0 === r2), maxCount: 1e4 })), t.get(r2));
    if (!i2) return console.error("[findScrollableParent] Group evicted during find"), null;
    if (i2.has(e2)) return i2.get(e2);
    if (o2 > 500) return console.error("[findScrollableParent] Recursion limit reached", { el: e2 }), null;
    let s2 = e2.parentNode;
    if (!s2) return;
    if ("HTML" === s2.nodeName || "BODY" === s2.nodeName) return null;
    let { overflowY: a2 } = getComputedStyle(s2);
    if ("auto" === a2 || "scroll" === a2) return s2;
    let c2 = n(s2, r2, o2 + 1);
    return void 0 !== c2 && i2.set(e2, c2), c2;
  }, (e2, t2) => n(e2, t2) ?? null);
  e.s(["w", 0, ({ element: e2, color: t2 = "#ff49c9", duration: n2 = 1500, requiredCookie: r2 }) => {
    (!r2 || document.cookie.includes(r2)) && (e2.style.outline = `dotted 4px ${t2}`, setTimeout(() => {
      e2.style.outline = "";
    }, n2));
  }, "x", 0, ({ topOffset: e2 = 100, color: t2 = "aqua", requiredCookie: n2 }) => {
    if (n2 && !document.cookie.includes(n2)) return () => {
    };
    let r2 = document.createElement("div");
    return r2.classList.add("debuggingTripline"), r2.style.width = "100vw", r2.style.position = "absolute", r2.style.top = `${e2}px`, r2.style.zIndex = "9999999", r2.style.height = "1px !important", r2.style.border = `1px solid ${t2}`, r2.style.pointerEvents = "none", document.body.prepend(r2), () => {
      document.body.removeChild(r2);
    };
  }, "s", 0, a, "F", 0, function(e2, t2 = 5e3) {
    let n2;
    return Promise.race([new Promise((e3, r2) => {
      setTimeout(() => {
        n2?.disconnect(), r2();
      }, t2);
    }), new Promise((t3) => {
      let r2 = document.querySelector(e2);
      r2 ? t3(r2) : (n2 = new MutationObserver(() => {
        let r3 = document.querySelector(e2);
        r3 && (t3(r3), n2?.disconnect());
      })).observe(document.documentElement, { childList: true, subtree: true });
    })]);
  }, "r", 0, c, "Y", 0, (e2, t2, n2) => {
    let r2 = e2.hasAttribute(n2) && e2;
    if (r2) return r2;
    let o2 = e2.querySelector(`[${n2}]`);
    return o2 || c(e2, t2, (e3) => e3.hasAttribute(n2));
  }, "M", 0, d, "h", 0, (e2) => {
    let t2 = e2;
    for (; t2 && 0 === t2.getBoundingClientRect().height && t2.parentElement; ) t2 = t2.parentElement;
    return t2;
  }, "d", 0, i, "G", 0, () => window.innerHeight || document.documentElement.clientHeight, "e", 0, () => {
    let e2 = (0, r.default)((e3) => {
      let t2 = document.documentElement, n2 = e3 || `${window.innerHeight}px`;
      t2.style.setProperty("--100vh", n2);
    }, 500);
    (0, o.B)() ? (e2(), window.addEventListener("resize", () => e2())) : e2("100vh");
  }, "c", 0, (e2) => s.includes(e2.tagName.toLowerCase()) || e2.isContentEditable, "y", 0, (e2) => e2 instanceof SVGElement || !!(e2.offsetParent || e2.offsetWidth || e2.offsetHeight), "E", 0, (e2) => e2.nodeType !== Node.TEXT_NODE, "g", 0, function({ container: e2, child: t2, behavior: n2 = "smooth", inline: r2 = "nearest", block: o2 = "nearest" }) {
    let l2 = e2.getBoundingClientRect(), i2 = t2.getBoundingClientRect(), s2 = i2.left - l2.left + e2.scrollLeft, a2 = i2.right - l2.left + e2.scrollLeft, c2 = i2.top - l2.top + e2.scrollTop, d2 = i2.bottom - l2.top + e2.scrollTop, u = e2.scrollLeft, p = e2.scrollTop;
    if ("start" === r2) u = s2;
    else if ("center" === r2) u = (s2 + a2) / 2 - e2.clientWidth / 2;
    else if ("end" === r2) u = a2 - e2.clientWidth;
    else {
      let t3 = e2.scrollLeft, n3 = e2.scrollLeft + e2.clientWidth;
      u = s2 < t3 ? s2 : a2 > n3 ? a2 - e2.clientWidth : e2.scrollLeft;
    }
    if ("start" === o2) p = c2;
    else if ("center" === o2) p = (c2 + d2) / 2 - e2.clientHeight / 2;
    else if ("end" === o2) p = d2 - e2.clientHeight;
    else {
      let t3 = e2.scrollTop, n3 = e2.scrollTop + e2.clientHeight;
      p = c2 < t3 ? c2 : d2 > n3 ? d2 - e2.clientHeight : e2.scrollTop;
    }
    u = Math.max(0, Math.min(u, e2.scrollWidth - e2.clientWidth)), p = Math.max(0, Math.min(p, e2.scrollHeight - e2.clientHeight)), e2.scrollTo({ left: u, top: p, behavior: n2 });
  }], 379457);
}, 755147, (e) => {
  "use strict";
  var t = e.i(175863);
  let n = new t.p("y-sync"), r = new t.p("y-undo"), o = new t.p("yjs-cursor");
  e.s(["I", 0, o, "d", 0, n, "R", 0, r]);
}]);
