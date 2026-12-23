"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[59210], { 544: (e, t, n) => {
  n.d(t, { C1: () => E, bL: () => k });
  var r = n(315), i = n(53239), o = n(621), s = n(75397), a = n(91968), l = n(99773), u = n(44113), c = n(25449), d = n(67885), h = n(97771);
  let p = "Checkbox", [f, m] = (0, s.A)(p), [g, v] = f(p), y = (0, i.forwardRef)((e2, t2) => {
    let { __scopeCheckbox: n2, name: s2, checked: u2, defaultChecked: c2, required: d2, disabled: p2, value: f2 = "on", onCheckedChange: m2, ...v2 } = e2, [y2, D2] = (0, i.useState)(null), k2 = (0, o.s)(t2, (e3) => D2(e3)), E2 = (0, i.useRef)(false), S = !y2 || !!y2.closest("form"), [C = false, F] = (0, l.i)({ prop: u2, defaultProp: c2, onChange: m2 }), A = (0, i.useRef)(C);
    return (0, i.useEffect)(() => {
      let e3 = null == y2 ? void 0 : y2.form;
      if (e3) {
        let t3 = () => F(A.current);
        return e3.addEventListener("reset", t3), () => e3.removeEventListener("reset", t3);
      }
    }, [y2, F]), (0, i.createElement)(g, { scope: n2, state: C, disabled: p2 }, (0, i.createElement)(h.sG.button, (0, r.A)({ type: "button", role: "checkbox", "aria-checked": w(C) ? "mixed" : C, "aria-required": d2, "data-state": x(C), "data-disabled": p2 ? "" : void 0, disabled: p2, value: f2 }, v2, { ref: k2, onKeyDown: (0, a.m)(e2.onKeyDown, (e3) => {
      "Enter" === e3.key && e3.preventDefault();
    }), onClick: (0, a.m)(e2.onClick, (e3) => {
      F((e4) => !!w(e4) || !e4), S && (E2.current = e3.isPropagationStopped(), E2.current || e3.stopPropagation());
    }) })), S && (0, i.createElement)(b, { control: y2, bubbles: !E2.current, name: s2, value: f2, checked: C, required: d2, disabled: p2, style: { transform: "translateX(-100%)" } }));
  }), D = (0, i.forwardRef)((e2, t2) => {
    let { __scopeCheckbox: n2, forceMount: o2, ...s2 } = e2, a2 = v("CheckboxIndicator", n2);
    return (0, i.createElement)(d.C, { present: o2 || w(a2.state) || true === a2.state }, (0, i.createElement)(h.sG.span, (0, r.A)({ "data-state": x(a2.state), "data-disabled": a2.disabled ? "" : void 0 }, s2, { ref: t2, style: { pointerEvents: "none", ...e2.style } })));
  }), b = (e2) => {
    let { control: t2, checked: n2, bubbles: o2 = true, ...s2 } = e2, a2 = (0, i.useRef)(null), l2 = (0, u.Z)(n2), d2 = (0, c.X)(t2);
    return (0, i.useEffect)(() => {
      let e3 = a2.current, t3 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
      if (l2 !== n2 && t3) {
        let r2 = new Event("click", { bubbles: o2 });
        e3.indeterminate = w(n2), t3.call(e3, !w(n2) && n2), e3.dispatchEvent(r2);
      }
    }, [l2, n2, o2]), (0, i.createElement)("input", (0, r.A)({ type: "checkbox", "aria-hidden": true, defaultChecked: !w(n2) && n2 }, s2, { tabIndex: -1, ref: a2, style: { ...e2.style, ...d2, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0 } }));
  };
  function w(e2) {
    return "indeterminate" === e2;
  }
  function x(e2) {
    return w(e2) ? "indeterminate" : e2 ? "checked" : "unchecked";
  }
  let k = y, E = D;
}, 717: (e, t, n) => {
  var r = n(73430), i = Object.defineProperty;
  e.exports = function(e2, t2) {
    try {
      i(r, e2, { value: t2, configurable: true, writable: true });
    } catch (n2) {
      r[e2] = t2;
    }
    return t2;
  };
}, 1604: (e, t, n) => {
  var r = n(46251), i = n(83602), o = n(7090), s = n(12607), a = n(25153), l = i([].concat);
  e.exports = r("Reflect", "ownKeys") || function(e2) {
    var t2 = o.f(a(e2)), n2 = s.f;
    return n2 ? l(t2, n2(e2)) : t2;
  };
}, 1704: (e, t, n) => {
  n.d(t, { f4: () => s });
  var r = n(68102), i = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/, o = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g, s = r.CU.create({ name: "highlight", addOptions: () => ({ multicolor: false, HTMLAttributes: {} }), addAttributes() {
    return this.options.multicolor ? { color: { default: null, parseHTML: (e2) => e2.getAttribute("data-color") || e2.style.backgroundColor, renderHTML: (e2) => e2.color ? { "data-color": e2.color, style: `background-color: ${e2.color}; color: inherit` } : {} } } : {};
  }, parseHTML: () => [{ tag: "mark" }], renderHTML({ HTMLAttributes: e2 }) {
    return ["mark", (0, r.KV)(this.options.HTMLAttributes, e2), 0];
  }, renderMarkdown: (e2, t2) => `==${t2.renderChildren(e2)}==`, parseMarkdown: (e2, t2) => t2.applyMark("highlight", t2.parseInline(e2.tokens || [])), markdownTokenizer: { name: "highlight", level: "inline", start: (e2) => e2.indexOf("=="), tokenize(e2, t2, n2) {
    let r2 = /^(==)([^=]+)(==)/.exec(e2);
    if (r2) {
      let e3 = r2[2].trim(), t3 = n2.inlineTokens(e3);
      return { type: "highlight", raw: r2[0], text: e3, tokens: t3 };
    }
  } }, addCommands() {
    return { setHighlight: (e2) => ({ commands: t2 }) => t2.setMark(this.name, e2), toggleHighlight: (e2) => ({ commands: t2 }) => t2.toggleMark(this.name, e2), unsetHighlight: () => ({ commands: e2 }) => e2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-h": () => this.editor.commands.toggleHighlight() };
  }, addInputRules() {
    return [(0, r.OX)({ find: i, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: o, type: this.type })];
  } });
}, 1732: (e, t, n) => {
  var r = n(24734), i = n(83602);
  e.exports = function(e2) {
    if ("Function" === r(e2)) return i(e2);
  };
}, 2028: (e, t, n) => {
  n.d(t, { Ay: () => eS, XN: () => eE });
  var r = n(68102), i = n(13238), o = n(39231), s = n(31763), a = n(25374), l = n(76358), u = n(30131);
  let c = new u.hs("y-sync");
  new u.hs("y-undo"), new u.hs("yjs-cursor");
  let d = (e2, t2) => void 0 === t2 ? !e2.deleted : t2.sv.has(e2.id.client) && t2.sv.get(e2.id.client) > e2.id.clock && !Y.isDeleted(t2.ds, e2.id), h = (e2, t2, n2, r2, i2, o2) => {
    let s2 = n2.get(e2);
    if (void 0 === s2) if (e2 instanceof Y.XmlElement) return p(e2, t2, n2, r2, i2, o2);
    else throw error.methodUnimplemented();
    return s2;
  }, p = (e2, t2, n2, r2, i2, o2) => {
    let s2 = [], a2 = (e3) => {
      if (e3.constructor === Y.XmlElement) {
        let a3 = h(e3, t2, n2, r2, i2, o2);
        null !== a3 && s2.push(a3);
      } else {
        let a3 = e3._item.right?.content.type;
        a3 instanceof Y.Text && !a3._item.deleted && a3._item.id.client === a3.doc.clientID && (e3.applyDelta([{ retain: e3.length }, ...a3.toDelta()]), a3.doc.transact((e4) => {
          a3._item.delete(e4);
        }));
        let l2 = f(e3, t2, n2, r2, i2, o2);
        null !== l2 && l2.forEach((e4) => {
          null !== e4 && s2.push(e4);
        });
      }
    };
    void 0 === r2 || void 0 === i2 ? e2.toArray().forEach(a2) : Y.typeListToArraySnapshot(e2, new Y.Snapshot(i2.ds, r2.sv)).forEach(a2);
    try {
      let a3 = e2.getAttributes(r2);
      void 0 !== r2 && (d(e2._item, r2) ? d(e2._item, i2) || (a3.ychange = o2 ? o2("added", e2._item.id) : { type: "added" }) : a3.ychange = o2 ? o2("removed", e2._item.id) : { type: "removed" });
      let l2 = t2.node(e2.nodeName, a3, s2);
      return n2.set(e2, l2), l2;
    } catch (t3) {
      return e2.doc.transact((t4) => {
        e2._item.delete(t4);
      }, ySyncPluginKey), n2.delete(e2), null;
    }
  }, f = (e2, t2, n2, r2, i2, o2) => {
    let s2 = [], a2 = e2.toDelta(r2, i2, o2);
    try {
      for (let e3 = 0; e3 < a2.length; e3++) {
        let n3 = a2[e3], r3 = [];
        for (let e4 in n3.attributes) r3.push(t2.mark(e4, n3.attributes[e4]));
        s2.push(t2.text(n3.insert, r3));
      }
    } catch (t3) {
      return e2.doc.transact((t4) => {
        e2._item.delete(t4);
      }, ySyncPluginKey), null;
    }
    return s2;
  }, m = (e2, t2) => {
    let n2 = new o.ZQ(), r2 = e2.map((e3) => ({ insert: e3.text, attributes: F(e3.marks) }));
    return n2.applyDelta(r2), t2.set(n2, e2), n2;
  }, g = (e2, t2) => {
    let n2 = new o.WF(e2.type.name);
    for (let t3 in e2.attrs) {
      let r2 = e2.attrs[t3];
      null !== r2 && "ychange" !== t3 && n2.setAttribute(t3, r2);
    }
    return n2.insert(0, b(e2).map((e3) => v(e3, t2))), t2.set(n2, e2), n2;
  }, v = (e2, t2) => e2 instanceof Array ? m(e2, t2) : g(e2, t2), y = (e2) => "object" == typeof e2 && null !== e2, D = (e2, t2) => {
    let n2 = Object.keys(e2).filter((t3) => null !== e2[t3]), r2 = n2.length === Object.keys(t2).filter((e3) => null !== t2[e3]).length;
    for (let i2 = 0; i2 < n2.length && r2; i2++) {
      let o2 = n2[i2], s2 = e2[o2], a2 = t2[o2];
      r2 = "ychange" === o2 || s2 === a2 || y(s2) && y(a2) && D(s2, a2);
    }
    return r2;
  }, b = (e2) => {
    let t2 = e2.content.content, n2 = [];
    for (let e3 = 0; e3 < t2.length; e3++) {
      let r2 = t2[e3];
      if (r2.isText) {
        let r3 = [];
        for (let n3 = t2[e3]; e3 < t2.length && n3.isText; n3 = t2[++e3]) r3.push(n3);
        e3--, n2.push(r3);
      } else n2.push(r2);
    }
    return n2;
  }, w = (e2, t2) => {
    let n2 = e2.toDelta();
    return n2.length === t2.length && n2.every((e3, n3) => e3.insert === t2[n3].text && a.HP(e3.attributes || {}).length === t2[n3].marks.length && t2[n3].marks.every((t3) => D(e3.attributes[t3.type.name] || {}, t3.attrs)));
  }, x = (e2, t2) => {
    if (e2 instanceof o.WF && !(t2 instanceof Array) && T(e2, t2)) {
      let n2 = b(t2);
      return e2._length === n2.length && D(e2.getAttributes(), t2.attrs) && e2.toArray().every((e3, t3) => x(e3, n2[t3]));
    }
    return e2 instanceof o.ZQ && t2 instanceof Array && w(e2, t2);
  }, k = (e2, t2) => e2 === t2 || e2 instanceof Array && t2 instanceof Array && e2.length === t2.length && e2.every((e3, n2) => t2[n2] === e3), E = (e2, t2, n2) => {
    let r2 = e2.toArray(), i2 = b(t2), o2 = i2.length, a2 = r2.length, l2 = s.jk(a2, o2), u2 = 0, c2 = 0, d2 = false;
    for (; u2 < l2; u2++) {
      let e3 = r2[u2], t3 = i2[u2];
      if (k(n2.get(e3), t3)) d2 = true;
      else if (!x(e3, t3)) break;
    }
    for (; u2 + c2 < l2; c2++) {
      let e3 = r2[a2 - c2 - 1], t3 = i2[o2 - c2 - 1];
      if (k(n2.get(e3), t3)) d2 = true;
      else if (!x(e3, t3)) break;
    }
    return { equalityFactor: u2 + c2, foundMappedChild: d2 };
  }, S = (e2) => {
    let t2 = "", n2 = e2._start, r2 = {};
    for (; null !== n2; ) !n2.deleted && (n2.countable && n2.content instanceof o.DU ? t2 += n2.content.str : n2.content instanceof o.v1 && (r2[n2.content.key] = null)), n2 = n2.right;
    return { str: t2, nAttrs: r2 };
  }, C = (e2, t2, n2) => {
    n2.set(e2, t2);
    let { nAttrs: r2, str: i2 } = S(e2), o2 = t2.map((e3) => ({ insert: e3.text, attributes: Object.assign({}, r2, F(e3.marks)) })), { insert: s2, remove: a2, index: u2 } = (0, l.Sq)(i2, o2.map((e3) => e3.insert).join(""));
    e2.delete(u2, a2), e2.insert(u2, s2), e2.applyDelta(o2.map((e3) => ({ retain: e3.insert.length, attributes: e3.attributes })));
  }, F = (e2) => {
    let t2 = {};
    return e2.forEach((e3) => {
      "ychange" !== e3.type.name && (t2[e3.type.name] = e3.attrs);
    }), t2;
  }, A = (e2, t2, n2, r2) => {
    if (t2 instanceof o.WF && t2.nodeName !== n2.type.name) throw Error("node name mismatch!");
    if (r2.set(t2, n2), t2 instanceof o.WF) {
      let e3 = t2.getAttributes(), r3 = n2.attrs;
      for (let n3 in r3) null !== r3[n3] ? e3[n3] !== r3[n3] && "ychange" !== n3 && t2.setAttribute(n3, r3[n3]) : t2.removeAttribute(n3);
      for (let n3 in e3) void 0 === r3[n3] && t2.removeAttribute(n3);
    }
    let i2 = b(n2), a2 = i2.length, l2 = t2.toArray(), u2 = l2.length, d2 = s.jk(a2, u2), h2 = 0, p2 = 0;
    for (; h2 < d2; h2++) {
      let e3 = l2[h2], t3 = i2[h2];
      if (!k(r2.get(e3), t3)) if (x(e3, t3)) r2.set(e3, t3);
      else break;
    }
    for (; p2 + h2 + 1 < d2; p2++) {
      let e3 = l2[u2 - p2 - 1], t3 = i2[a2 - p2 - 1];
      if (!k(r2.get(e3), t3)) if (x(e3, t3)) r2.set(e3, t3);
      else break;
    }
    e2.transact(() => {
      for (; u2 - h2 - p2 > 0 && a2 - h2 - p2 > 0; ) {
        let n4 = l2[h2], s2 = i2[h2], c2 = l2[u2 - p2 - 1], d3 = i2[a2 - p2 - 1];
        if (n4 instanceof o.ZQ && s2 instanceof Array) w(n4, s2) || C(n4, s2, r2), h2 += 1;
        else {
          let i3 = n4 instanceof o.WF && T(n4, s2), a3 = c2 instanceof o.WF && T(c2, d3);
          if (i3 && a3) {
            let e3 = E(n4, s2, r2), t3 = E(c2, d3, r2);
            e3.foundMappedChild && !t3.foundMappedChild ? a3 = false : !e3.foundMappedChild && t3.foundMappedChild || e3.equalityFactor < t3.equalityFactor ? i3 = false : a3 = false;
          }
          i3 ? (A(e2, n4, s2, r2), h2 += 1) : a3 ? (A(e2, c2, d3, r2), p2 += 1) : (r2.delete(t2.get(h2)), t2.delete(h2, 1), t2.insert(h2, [v(s2, r2)]), h2 += 1);
        }
      }
      let n3 = u2 - h2 - p2;
      if (1 === u2 && 0 === a2 && l2[0] instanceof o.ZQ ? (r2.delete(l2[0]), l2[0].delete(0, l2[0].length)) : n3 > 0 && (t2.slice(h2, h2 + n3).forEach((e3) => r2.delete(e3)), t2.delete(h2, n3)), h2 + p2 < a2) {
        let e3 = [];
        for (let t3 = h2; t3 < a2 - p2; t3++) e3.push(v(i2[t3], r2));
        t2.insert(h2, e3);
      }
    }, c);
  }, T = (e2, t2) => !(t2 instanceof Array) && e2.nodeName === t2.type.name;
  var O = n(76629);
  function M(e2, t2, n2 = "prosemirror") {
    return (function(e3, t3 = "prosemirror") {
      let n3 = new o.JA(), r2 = n3.get(t3, o.Sr);
      return r2.doc ? ((function(e4, t4) {
        let n4 = t4 || new o.Sr();
        A(n4.doc ? n4.doc : { transact: (e5) => e5(void 0) }, n4, e4, /* @__PURE__ */ new Map());
      })(e3, r2), r2.doc) : n3;
    })(O.bP.fromJSON(e2, t2), n2);
  }
  function R(e2, t2 = "prosemirror") {
    return (function(e3) {
      return { type: "doc", content: e3.toArray().map(function e4(t3) {
        let n2;
        if (t3.nodeName) {
          n2 = { type: t3.nodeName };
          let r2 = t3.getAttributes();
          Object.keys(r2).length && (n2.attrs = r2);
          let i2 = t3.toArray();
          i2.length && (n2.content = i2.map(e4).flat());
        } else n2 = t3.toDelta().map((e5) => {
          let t4 = { type: "text", text: e5.insert };
          return e5.attributes && (t4.marks = Object.keys(e5.attributes).map((t5) => {
            let n3 = e5.attributes[t5], r2 = { type: t5 };
            return Object.keys(n3) && (r2.attrs = n3), r2;
          })), t4;
        });
        return n2;
      }) };
    })(e2.getXmlFragment(t2));
  }
  var I = n(43359);
  function B(e2) {
    this.content = e2;
  }
  B.prototype = { constructor: B, find: function(e2) {
    for (var t2 = 0; t2 < this.content.length; t2 += 2) if (this.content[t2] === e2) return t2;
    return -1;
  }, get: function(e2) {
    var t2 = this.find(e2);
    return -1 == t2 ? void 0 : this.content[t2 + 1];
  }, update: function(e2, t2, n2) {
    var r2 = n2 && n2 != e2 ? this.remove(n2) : this, i2 = r2.find(e2), o2 = r2.content.slice();
    return -1 == i2 ? o2.push(n2 || e2, t2) : (o2[i2 + 1] = t2, n2 && (o2[i2] = n2)), new B(o2);
  }, remove: function(e2) {
    var t2 = this.find(e2);
    if (-1 == t2) return this;
    var n2 = this.content.slice();
    return n2.splice(t2, 2), new B(n2);
  }, addToStart: function(e2, t2) {
    return new B([e2, t2].concat(this.remove(e2).content));
  }, addToEnd: function(e2, t2) {
    var n2 = this.remove(e2).content.slice();
    return n2.push(e2, t2), new B(n2);
  }, addBefore: function(e2, t2, n2) {
    var r2 = this.remove(t2), i2 = r2.content.slice(), o2 = r2.find(e2);
    return i2.splice(-1 == o2 ? i2.length : o2, 0, t2, n2), new B(i2);
  }, forEach: function(e2) {
    for (var t2 = 0; t2 < this.content.length; t2 += 2) e2(this.content[t2], this.content[t2 + 1]);
  }, prepend: function(e2) {
    return (e2 = B.from(e2)).size ? new B(e2.content.concat(this.subtract(e2).content)) : this;
  }, append: function(e2) {
    return (e2 = B.from(e2)).size ? new B(this.subtract(e2).content.concat(e2.content)) : this;
  }, subtract: function(e2) {
    var t2 = this;
    e2 = B.from(e2);
    for (var n2 = 0; n2 < e2.content.length; n2 += 2) t2 = t2.remove(e2.content[n2]);
    return t2;
  }, toObject: function() {
    var e2 = {};
    return this.forEach(function(t2, n2) {
      e2[t2] = n2;
    }), e2;
  }, get size() {
    return this.content.length >> 1;
  } }, B.from = function(e2) {
    if (e2 instanceof B) return e2;
    var t2 = [];
    if (e2) for (var n2 in e2) t2.push(n2, e2[n2]);
    return new B(t2);
  };
  class P {
    constructor(e2, t2) {
      if (this.content = e2, this.size = t2 || 0, null == t2) for (let t3 = 0; t3 < e2.length; t3++) this.size += e2[t3].nodeSize;
    }
    nodesBetween(e2, t2, n2, r2 = 0, i2) {
      for (let o2 = 0, s2 = 0; s2 < t2; o2++) {
        let a2 = this.content[o2], l2 = s2 + a2.nodeSize;
        if (l2 > e2 && false !== n2(a2, r2 + s2, i2 || null, o2) && a2.content.size) {
          let i3 = s2 + 1;
          a2.nodesBetween(Math.max(0, e2 - i3), Math.min(a2.content.size, t2 - i3), n2, r2 + i3);
        }
        s2 = l2;
      }
    }
    descendants(e2) {
      this.nodesBetween(0, this.size, e2);
    }
    textBetween(e2, t2, n2, r2) {
      let i2 = "", o2 = true;
      return this.nodesBetween(e2, t2, (s2, a2) => {
        let l2 = s2.isText ? s2.text.slice(Math.max(e2, a2) - a2, t2 - a2) : s2.isLeaf ? r2 ? "function" == typeof r2 ? r2(s2) : r2 : s2.type.spec.leafText ? s2.type.spec.leafText(s2) : "" : "";
        s2.isBlock && (s2.isLeaf && l2 || s2.isTextblock) && n2 && (o2 ? o2 = false : i2 += n2), i2 += l2;
      }, 0), i2;
    }
    append(e2) {
      if (!e2.size) return this;
      if (!this.size) return e2;
      let t2 = this.lastChild, n2 = e2.firstChild, r2 = this.content.slice(), i2 = 0;
      for (t2.isText && t2.sameMarkup(n2) && (r2[r2.length - 1] = t2.withText(t2.text + n2.text), i2 = 1); i2 < e2.content.length; i2++) r2.push(e2.content[i2]);
      return new P(r2, this.size + e2.size);
    }
    cut(e2, t2 = this.size) {
      if (0 == e2 && t2 == this.size) return this;
      let n2 = [], r2 = 0;
      if (t2 > e2) for (let i2 = 0, o2 = 0; o2 < t2; i2++) {
        let s2 = this.content[i2], a2 = o2 + s2.nodeSize;
        a2 > e2 && ((o2 < e2 || a2 > t2) && (s2 = s2.isText ? s2.cut(Math.max(0, e2 - o2), Math.min(s2.text.length, t2 - o2)) : s2.cut(Math.max(0, e2 - o2 - 1), Math.min(s2.content.size, t2 - o2 - 1))), n2.push(s2), r2 += s2.nodeSize), o2 = a2;
      }
      return new P(n2, r2);
    }
    cutByIndex(e2, t2) {
      return e2 == t2 ? P.empty : 0 == e2 && t2 == this.content.length ? this : new P(this.content.slice(e2, t2));
    }
    replaceChild(e2, t2) {
      let n2 = this.content[e2];
      if (n2 == t2) return this;
      let r2 = this.content.slice(), i2 = this.size + t2.nodeSize - n2.nodeSize;
      return r2[e2] = t2, new P(r2, i2);
    }
    addToStart(e2) {
      return new P([e2].concat(this.content), this.size + e2.nodeSize);
    }
    addToEnd(e2) {
      return new P(this.content.concat(e2), this.size + e2.nodeSize);
    }
    eq(e2) {
      if (this.content.length != e2.content.length) return false;
      for (let t2 = 0; t2 < this.content.length; t2++) if (!this.content[t2].eq(e2.content[t2])) return false;
      return true;
    }
    get firstChild() {
      return this.content.length ? this.content[0] : null;
    }
    get lastChild() {
      return this.content.length ? this.content[this.content.length - 1] : null;
    }
    get childCount() {
      return this.content.length;
    }
    child(e2) {
      let t2 = this.content[e2];
      if (!t2) throw RangeError("Index " + e2 + " out of range for " + this);
      return t2;
    }
    maybeChild(e2) {
      return this.content[e2] || null;
    }
    forEach(e2) {
      for (let t2 = 0, n2 = 0; t2 < this.content.length; t2++) {
        let r2 = this.content[t2];
        e2(r2, n2, t2), n2 += r2.nodeSize;
      }
    }
    findDiffStart(e2, t2 = 0) {
      return (function e3(t3, n2, r2) {
        for (let i2 = 0; ; i2++) {
          if (i2 == t3.childCount || i2 == n2.childCount) return t3.childCount == n2.childCount ? null : r2;
          let o2 = t3.child(i2), s2 = n2.child(i2);
          if (o2 == s2) {
            r2 += o2.nodeSize;
            continue;
          }
          if (!o2.sameMarkup(s2)) return r2;
          if (o2.isText && o2.text != s2.text) {
            for (let e4 = 0; o2.text[e4] == s2.text[e4]; e4++) r2++;
            return r2;
          }
          if (o2.content.size || s2.content.size) {
            let t4 = e3(o2.content, s2.content, r2 + 1);
            if (null != t4) return t4;
          }
          r2 += o2.nodeSize;
        }
      })(this, e2, t2);
    }
    findDiffEnd(e2, t2 = this.size, n2 = e2.size) {
      return (function e3(t3, n3, r2, i2) {
        for (let o2 = t3.childCount, s2 = n3.childCount; ; ) {
          if (0 == o2 || 0 == s2) return o2 == s2 ? null : { a: r2, b: i2 };
          let a2 = t3.child(--o2), l2 = n3.child(--s2), u2 = a2.nodeSize;
          if (a2 == l2) {
            r2 -= u2, i2 -= u2;
            continue;
          }
          if (!a2.sameMarkup(l2)) return { a: r2, b: i2 };
          if (a2.isText && a2.text != l2.text) {
            let e4 = 0, t4 = Math.min(a2.text.length, l2.text.length);
            for (; e4 < t4 && a2.text[a2.text.length - e4 - 1] == l2.text[l2.text.length - e4 - 1]; ) e4++, r2--, i2--;
            return { a: r2, b: i2 };
          }
          if (a2.content.size || l2.content.size) {
            let t4 = e3(a2.content, l2.content, r2 - 1, i2 - 1);
            if (t4) return t4;
          }
          r2 -= u2, i2 -= u2;
        }
      })(this, e2, t2, n2);
    }
    findIndex(e2, t2 = -1) {
      if (0 == e2) return N(0, e2);
      if (e2 == this.size) return N(this.content.length, e2);
      if (e2 > this.size || e2 < 0) throw RangeError(`Position ${e2} outside of fragment (${this})`);
      for (let n2 = 0, r2 = 0; ; n2++) {
        let i2 = r2 + this.child(n2).nodeSize;
        if (i2 >= e2) {
          if (i2 == e2 || t2 > 0) return N(n2 + 1, i2);
          return N(n2, r2);
        }
        r2 = i2;
      }
    }
    toString() {
      return "<" + this.toStringInner() + ">";
    }
    toStringInner() {
      return this.content.join(", ");
    }
    toJSON() {
      return this.content.length ? this.content.map((e2) => e2.toJSON()) : null;
    }
    static fromJSON(e2, t2) {
      if (!t2) return P.empty;
      if (!Array.isArray(t2)) throw RangeError("Invalid input for Fragment.fromJSON");
      return new P(t2.map(e2.nodeFromJSON));
    }
    static fromArray(e2) {
      if (!e2.length) return P.empty;
      let t2, n2 = 0;
      for (let r2 = 0; r2 < e2.length; r2++) {
        let i2 = e2[r2];
        n2 += i2.nodeSize, r2 && i2.isText && e2[r2 - 1].sameMarkup(i2) ? (t2 || (t2 = e2.slice(0, r2)), t2[t2.length - 1] = i2.withText(t2[t2.length - 1].text + i2.text)) : t2 && t2.push(i2);
      }
      return new P(t2 || e2, n2);
    }
    static from(e2) {
      if (!e2) return P.empty;
      if (e2 instanceof P) return e2;
      if (Array.isArray(e2)) return this.fromArray(e2);
      if (e2.attrs) return new P([e2], e2.nodeSize);
      throw RangeError("Can not convert " + e2 + " to a Fragment" + (e2.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
    }
  }
  P.empty = new P([], 0);
  let _ = { index: 0, offset: 0 };
  function N(e2, t2) {
    return _.index = e2, _.offset = t2, _;
  }
  function $(e2, t2) {
    if (e2 === t2) return true;
    if (!(e2 && "object" == typeof e2) || !(t2 && "object" == typeof t2)) return false;
    let n2 = Array.isArray(e2);
    if (Array.isArray(t2) != n2) return false;
    if (n2) {
      if (e2.length != t2.length) return false;
      for (let n3 = 0; n3 < e2.length; n3++) if (!$(e2[n3], t2[n3])) return false;
    } else {
      for (let n3 in e2) if (!(n3 in t2) || !$(e2[n3], t2[n3])) return false;
      for (let n3 in t2) if (!(n3 in e2)) return false;
    }
    return true;
  }
  class L {
    constructor(e2, t2) {
      this.type = e2, this.attrs = t2;
    }
    addToSet(e2) {
      let t2, n2 = false;
      for (let r2 = 0; r2 < e2.length; r2++) {
        let i2 = e2[r2];
        if (this.eq(i2)) return e2;
        if (this.type.excludes(i2.type)) t2 || (t2 = e2.slice(0, r2));
        else {
          if (i2.type.excludes(this.type)) return e2;
          !n2 && i2.type.rank > this.type.rank && (t2 || (t2 = e2.slice(0, r2)), t2.push(this), n2 = true), t2 && t2.push(i2);
        }
      }
      return t2 || (t2 = e2.slice()), n2 || t2.push(this), t2;
    }
    removeFromSet(e2) {
      for (let t2 = 0; t2 < e2.length; t2++) if (this.eq(e2[t2])) return e2.slice(0, t2).concat(e2.slice(t2 + 1));
      return e2;
    }
    isInSet(e2) {
      for (let t2 = 0; t2 < e2.length; t2++) if (this.eq(e2[t2])) return true;
      return false;
    }
    eq(e2) {
      return this == e2 || this.type == e2.type && $(this.attrs, e2.attrs);
    }
    toJSON() {
      let e2 = { type: this.type.name };
      for (let t2 in this.attrs) {
        e2.attrs = this.attrs;
        break;
      }
      return e2;
    }
    static fromJSON(e2, t2) {
      if (!t2) throw RangeError("Invalid input for Mark.fromJSON");
      let n2 = e2.marks[t2.type];
      if (!n2) throw RangeError(`There is no mark type ${t2.type} in this schema`);
      let r2 = n2.create(t2.attrs);
      return n2.checkAttrs(r2.attrs), r2;
    }
    static sameSet(e2, t2) {
      if (e2 == t2) return true;
      if (e2.length != t2.length) return false;
      for (let n2 = 0; n2 < e2.length; n2++) if (!e2[n2].eq(t2[n2])) return false;
      return true;
    }
    static setFrom(e2) {
      if (!e2 || Array.isArray(e2) && 0 == e2.length) return L.none;
      if (e2 instanceof L) return [e2];
      let t2 = e2.slice();
      return t2.sort((e3, t3) => e3.type.rank - t3.type.rank), t2;
    }
  }
  L.none = [];
  class j extends Error {
  }
  class z {
    constructor(e2, t2, n2) {
      this.content = e2, this.openStart = t2, this.openEnd = n2;
    }
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    insertAt(e2, t2) {
      let n2 = (function e3(t3, n3, r2, i2) {
        let { index: o2, offset: s2 } = t3.findIndex(n3), a2 = t3.maybeChild(o2);
        if (s2 == n3 || a2.isText) return t3.cut(0, n3).append(r2).append(t3.cut(n3));
        let l2 = e3(a2.content, n3 - s2 - 1, r2);
        return l2 && t3.replaceChild(o2, a2.copy(l2));
      })(this.content, e2 + this.openStart, t2);
      return n2 && new z(n2, this.openStart, this.openEnd);
    }
    removeBetween(e2, t2) {
      return new z((function e3(t3, n2, r2) {
        let { index: i2, offset: o2 } = t3.findIndex(n2), s2 = t3.maybeChild(i2), { index: a2, offset: l2 } = t3.findIndex(r2);
        if (o2 == n2 || s2.isText) {
          if (l2 != r2 && !t3.child(a2).isText) throw RangeError("Removing non-flat range");
          return t3.cut(0, n2).append(t3.cut(r2));
        }
        if (i2 != a2) throw RangeError("Removing non-flat range");
        return t3.replaceChild(i2, s2.copy(e3(s2.content, n2 - o2 - 1, r2 - o2 - 1)));
      })(this.content, e2 + this.openStart, t2 + this.openStart), this.openStart, this.openEnd);
    }
    eq(e2) {
      return this.content.eq(e2.content) && this.openStart == e2.openStart && this.openEnd == e2.openEnd;
    }
    toString() {
      return this.content + "(" + this.openStart + "," + this.openEnd + ")";
    }
    toJSON() {
      if (!this.content.size) return null;
      let e2 = { content: this.content.toJSON() };
      return this.openStart > 0 && (e2.openStart = this.openStart), this.openEnd > 0 && (e2.openEnd = this.openEnd), e2;
    }
    static fromJSON(e2, t2) {
      if (!t2) return z.empty;
      let n2 = t2.openStart || 0, r2 = t2.openEnd || 0;
      if ("number" != typeof n2 || "number" != typeof r2) throw RangeError("Invalid input for Slice.fromJSON");
      return new z(P.fromJSON(e2, t2.content), n2, r2);
    }
    static maxOpen(e2, t2 = true) {
      let n2 = 0, r2 = 0;
      for (let r3 = e2.firstChild; r3 && !r3.isLeaf && (t2 || !r3.type.spec.isolating); r3 = r3.firstChild) n2++;
      for (let n3 = e2.lastChild; n3 && !n3.isLeaf && (t2 || !n3.type.spec.isolating); n3 = n3.lastChild) r2++;
      return new z(e2, n2, r2);
    }
  }
  function U(e2, t2) {
    if (!t2.type.compatibleContent(e2.type)) throw new j("Cannot join " + t2.type.name + " onto " + e2.type.name);
  }
  function V(e2, t2, n2) {
    let r2 = e2.node(n2);
    return U(r2, t2.node(n2)), r2;
  }
  function H(e2, t2) {
    let n2 = t2.length - 1;
    n2 >= 0 && e2.isText && e2.sameMarkup(t2[n2]) ? t2[n2] = e2.withText(t2[n2].text + e2.text) : t2.push(e2);
  }
  function q(e2, t2, n2, r2) {
    let i2 = (t2 || e2).node(n2), o2 = 0, s2 = t2 ? t2.index(n2) : i2.childCount;
    e2 && (o2 = e2.index(n2), e2.depth > n2 ? o2++ : e2.textOffset && (H(e2.nodeAfter, r2), o2++));
    for (let e3 = o2; e3 < s2; e3++) H(i2.child(e3), r2);
    t2 && t2.depth == n2 && t2.textOffset && H(t2.nodeBefore, r2);
  }
  function W(e2, t2) {
    return e2.type.checkContent(t2), e2.copy(t2);
  }
  function J(e2, t2, n2) {
    let r2 = [];
    return q(null, e2, n2, r2), e2.depth > n2 && H(W(V(e2, t2, n2 + 1), J(e2, t2, n2 + 1)), r2), q(t2, null, n2, r2), new P(r2);
  }
  z.empty = new z(P.empty, 0, 0);
  class K {
    constructor(e2, t2, n2) {
      this.pos = e2, this.path = t2, this.parentOffset = n2, this.depth = t2.length / 3 - 1;
    }
    resolveDepth(e2) {
      return null == e2 ? this.depth : e2 < 0 ? this.depth + e2 : e2;
    }
    get parent() {
      return this.node(this.depth);
    }
    get doc() {
      return this.node(0);
    }
    node(e2) {
      return this.path[3 * this.resolveDepth(e2)];
    }
    index(e2) {
      return this.path[3 * this.resolveDepth(e2) + 1];
    }
    indexAfter(e2) {
      return e2 = this.resolveDepth(e2), this.index(e2) + (e2 != this.depth || this.textOffset ? 1 : 0);
    }
    start(e2) {
      return 0 == (e2 = this.resolveDepth(e2)) ? 0 : this.path[3 * e2 - 1] + 1;
    }
    end(e2) {
      return e2 = this.resolveDepth(e2), this.start(e2) + this.node(e2).content.size;
    }
    before(e2) {
      if (!(e2 = this.resolveDepth(e2))) throw RangeError("There is no position before the top-level node");
      return e2 == this.depth + 1 ? this.pos : this.path[3 * e2 - 1];
    }
    after(e2) {
      if (!(e2 = this.resolveDepth(e2))) throw RangeError("There is no position after the top-level node");
      return e2 == this.depth + 1 ? this.pos : this.path[3 * e2 - 1] + this.path[3 * e2].nodeSize;
    }
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    get nodeAfter() {
      let e2 = this.parent, t2 = this.index(this.depth);
      if (t2 == e2.childCount) return null;
      let n2 = this.pos - this.path[this.path.length - 1], r2 = e2.child(t2);
      return n2 ? e2.child(t2).cut(n2) : r2;
    }
    get nodeBefore() {
      let e2 = this.index(this.depth), t2 = this.pos - this.path[this.path.length - 1];
      return t2 ? this.parent.child(e2).cut(0, t2) : 0 == e2 ? null : this.parent.child(e2 - 1);
    }
    posAtIndex(e2, t2) {
      t2 = this.resolveDepth(t2);
      let n2 = this.path[3 * t2], r2 = 0 == t2 ? 0 : this.path[3 * t2 - 1] + 1;
      for (let t3 = 0; t3 < e2; t3++) r2 += n2.child(t3).nodeSize;
      return r2;
    }
    marks() {
      let e2 = this.parent, t2 = this.index();
      if (0 == e2.content.size) return L.none;
      if (this.textOffset) return e2.child(t2).marks;
      let n2 = e2.maybeChild(t2 - 1), r2 = e2.maybeChild(t2);
      if (!n2) {
        let e3 = n2;
        n2 = r2, r2 = e3;
      }
      let i2 = n2.marks;
      for (var o2 = 0; o2 < i2.length; o2++) false !== i2[o2].type.spec.inclusive || r2 && i2[o2].isInSet(r2.marks) || (i2 = i2[o2--].removeFromSet(i2));
      return i2;
    }
    marksAcross(e2) {
      let t2 = this.parent.maybeChild(this.index());
      if (!t2 || !t2.isInline) return null;
      let n2 = t2.marks, r2 = e2.parent.maybeChild(e2.index());
      for (var i2 = 0; i2 < n2.length; i2++) false !== n2[i2].type.spec.inclusive || r2 && n2[i2].isInSet(r2.marks) || (n2 = n2[i2--].removeFromSet(n2));
      return n2;
    }
    sharedDepth(e2) {
      for (let t2 = this.depth; t2 > 0; t2--) if (this.start(t2) <= e2 && this.end(t2) >= e2) return t2;
      return 0;
    }
    blockRange(e2 = this, t2) {
      if (e2.pos < this.pos) return e2.blockRange(this);
      for (let n2 = this.depth - (this.parent.inlineContent || this.pos == e2.pos ? 1 : 0); n2 >= 0; n2--) if (e2.pos <= this.end(n2) && (!t2 || t2(this.node(n2)))) return new X(this, e2, n2);
      return null;
    }
    sameParent(e2) {
      return this.pos - this.parentOffset == e2.pos - e2.parentOffset;
    }
    max(e2) {
      return e2.pos > this.pos ? e2 : this;
    }
    min(e2) {
      return e2.pos < this.pos ? e2 : this;
    }
    toString() {
      let e2 = "";
      for (let t2 = 1; t2 <= this.depth; t2++) e2 += (e2 ? "/" : "") + this.node(t2).type.name + "_" + this.index(t2 - 1);
      return e2 + ":" + this.parentOffset;
    }
    static resolve(e2, t2) {
      if (!(t2 >= 0 && t2 <= e2.content.size)) throw RangeError("Position " + t2 + " out of range");
      let n2 = [], r2 = 0, i2 = t2;
      for (let t3 = e2; ; ) {
        let { index: e3, offset: o2 } = t3.content.findIndex(i2), s2 = i2 - o2;
        if (n2.push(t3, e3, r2 + o2), !s2 || (t3 = t3.child(e3)).isText) break;
        i2 = s2 - 1, r2 += o2 + 1;
      }
      return new K(t2, n2, i2);
    }
    static resolveCached(e2, t2) {
      let n2 = G.get(e2);
      if (n2) for (let e3 = 0; e3 < n2.elts.length; e3++) {
        let r3 = n2.elts[e3];
        if (r3.pos == t2) return r3;
      }
      else G.set(e2, n2 = new Q());
      let r2 = n2.elts[n2.i] = K.resolve(e2, t2);
      return n2.i = (n2.i + 1) % Z, r2;
    }
  }
  class Q {
    constructor() {
      this.elts = [], this.i = 0;
    }
  }
  let Z = 12, G = /* @__PURE__ */ new WeakMap();
  class X {
    constructor(e2, t2, n2) {
      this.$from = e2, this.$to = t2, this.depth = n2;
    }
    get start() {
      return this.$from.before(this.depth + 1);
    }
    get end() {
      return this.$to.after(this.depth + 1);
    }
    get parent() {
      return this.$from.node(this.depth);
    }
    get startIndex() {
      return this.$from.index(this.depth);
    }
    get endIndex() {
      return this.$to.indexAfter(this.depth);
    }
  }
  let ee = /* @__PURE__ */ Object.create(null);
  class et {
    constructor(e2, t2, n2, r2 = L.none) {
      this.type = e2, this.attrs = t2, this.marks = r2, this.content = n2 || P.empty;
    }
    get children() {
      return this.content.content;
    }
    get nodeSize() {
      return this.isLeaf ? 1 : 2 + this.content.size;
    }
    get childCount() {
      return this.content.childCount;
    }
    child(e2) {
      return this.content.child(e2);
    }
    maybeChild(e2) {
      return this.content.maybeChild(e2);
    }
    forEach(e2) {
      this.content.forEach(e2);
    }
    nodesBetween(e2, t2, n2, r2 = 0) {
      this.content.nodesBetween(e2, t2, n2, r2, this);
    }
    descendants(e2) {
      this.nodesBetween(0, this.content.size, e2);
    }
    get textContent() {
      return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
    }
    textBetween(e2, t2, n2, r2) {
      return this.content.textBetween(e2, t2, n2, r2);
    }
    get firstChild() {
      return this.content.firstChild;
    }
    get lastChild() {
      return this.content.lastChild;
    }
    eq(e2) {
      return this == e2 || this.sameMarkup(e2) && this.content.eq(e2.content);
    }
    sameMarkup(e2) {
      return this.hasMarkup(e2.type, e2.attrs, e2.marks);
    }
    hasMarkup(e2, t2, n2) {
      return this.type == e2 && $(this.attrs, t2 || e2.defaultAttrs || ee) && L.sameSet(this.marks, n2 || L.none);
    }
    copy(e2 = null) {
      return e2 == this.content ? this : new et(this.type, this.attrs, e2, this.marks);
    }
    mark(e2) {
      return e2 == this.marks ? this : new et(this.type, this.attrs, this.content, e2);
    }
    cut(e2, t2 = this.content.size) {
      return 0 == e2 && t2 == this.content.size ? this : this.copy(this.content.cut(e2, t2));
    }
    slice(e2, t2 = this.content.size, n2 = false) {
      if (e2 == t2) return z.empty;
      let r2 = this.resolve(e2), i2 = this.resolve(t2), o2 = n2 ? 0 : r2.sharedDepth(t2), s2 = r2.start(o2);
      return new z(r2.node(o2).content.cut(r2.pos - s2, i2.pos - s2), r2.depth - o2, i2.depth - o2);
    }
    replace(e2, t2, n2) {
      var r2 = this.resolve(e2), i2 = this.resolve(t2);
      if (n2.openStart > r2.depth) throw new j("Inserted content deeper than insertion position");
      if (r2.depth - n2.openStart != i2.depth - n2.openEnd) throw new j("Inconsistent open depths");
      return (function e3(t3, n3, r3, i3) {
        let o2 = t3.index(i3), s2 = t3.node(i3);
        if (o2 == n3.index(i3) && i3 < t3.depth - r3.openStart) {
          let a2 = e3(t3, n3, r3, i3 + 1);
          return s2.copy(s2.content.replaceChild(o2, a2));
        }
        if (!r3.content.size) return W(s2, J(t3, n3, i3));
        if (r3.openStart || r3.openEnd || t3.depth != i3 || n3.depth != i3) {
          let { start: e4, end: o3 } = (function(e5, t4) {
            let n4 = t4.depth - e5.openStart, r4 = t4.node(n4).copy(e5.content);
            for (let e6 = n4 - 1; e6 >= 0; e6--) r4 = t4.node(e6).copy(P.from(r4));
            return { start: r4.resolveNoCache(e5.openStart + n4), end: r4.resolveNoCache(r4.content.size - e5.openEnd - n4) };
          })(r3, t3);
          return W(s2, (function e5(t4, n4, r4, i4, o4) {
            let s3 = t4.depth > o4 && V(t4, n4, o4 + 1), a2 = i4.depth > o4 && V(r4, i4, o4 + 1), l2 = [];
            return q(null, t4, o4, l2), s3 && a2 && n4.index(o4) == r4.index(o4) ? (U(s3, a2), H(W(s3, e5(t4, n4, r4, i4, o4 + 1)), l2)) : (s3 && H(W(s3, J(t4, n4, o4 + 1)), l2), q(n4, r4, o4, l2), a2 && H(W(a2, J(r4, i4, o4 + 1)), l2)), q(i4, null, o4, l2), new P(l2);
          })(t3, e4, o3, n3, i3));
        }
        {
          let e4 = t3.parent, i4 = e4.content;
          return W(e4, i4.cut(0, t3.parentOffset).append(r3.content).append(i4.cut(n3.parentOffset)));
        }
      })(r2, i2, n2, 0);
    }
    nodeAt(e2) {
      for (let t2 = this; ; ) {
        let { index: n2, offset: r2 } = t2.content.findIndex(e2);
        if (!(t2 = t2.maybeChild(n2))) return null;
        if (r2 == e2 || t2.isText) return t2;
        e2 -= r2 + 1;
      }
    }
    childAfter(e2) {
      let { index: t2, offset: n2 } = this.content.findIndex(e2);
      return { node: this.content.maybeChild(t2), index: t2, offset: n2 };
    }
    childBefore(e2) {
      if (0 == e2) return { node: null, index: 0, offset: 0 };
      let { index: t2, offset: n2 } = this.content.findIndex(e2);
      if (n2 < e2) return { node: this.content.child(t2), index: t2, offset: n2 };
      let r2 = this.content.child(t2 - 1);
      return { node: r2, index: t2 - 1, offset: n2 - r2.nodeSize };
    }
    resolve(e2) {
      return K.resolveCached(this, e2);
    }
    resolveNoCache(e2) {
      return K.resolve(this, e2);
    }
    rangeHasMark(e2, t2, n2) {
      let r2 = false;
      return t2 > e2 && this.nodesBetween(e2, t2, (e3) => (n2.isInSet(e3.marks) && (r2 = true), !r2)), r2;
    }
    get isBlock() {
      return this.type.isBlock;
    }
    get isTextblock() {
      return this.type.isTextblock;
    }
    get inlineContent() {
      return this.type.inlineContent;
    }
    get isInline() {
      return this.type.isInline;
    }
    get isText() {
      return this.type.isText;
    }
    get isLeaf() {
      return this.type.isLeaf;
    }
    get isAtom() {
      return this.type.isAtom;
    }
    toString() {
      if (this.type.spec.toDebugString) return this.type.spec.toDebugString(this);
      let e2 = this.type.name;
      return this.content.size && (e2 += "(" + this.content.toStringInner() + ")"), er(this.marks, e2);
    }
    contentMatchAt(e2) {
      let t2 = this.type.contentMatch.matchFragment(this.content, 0, e2);
      if (!t2) throw Error("Called contentMatchAt on a node with invalid content");
      return t2;
    }
    canReplace(e2, t2, n2 = P.empty, r2 = 0, i2 = n2.childCount) {
      let o2 = this.contentMatchAt(e2).matchFragment(n2, r2, i2), s2 = o2 && o2.matchFragment(this.content, t2);
      if (!s2 || !s2.validEnd) return false;
      for (let e3 = r2; e3 < i2; e3++) if (!this.type.allowsMarks(n2.child(e3).marks)) return false;
      return true;
    }
    canReplaceWith(e2, t2, n2, r2) {
      if (r2 && !this.type.allowsMarks(r2)) return false;
      let i2 = this.contentMatchAt(e2).matchType(n2), o2 = i2 && i2.matchFragment(this.content, t2);
      return !!o2 && o2.validEnd;
    }
    canAppend(e2) {
      return e2.content.size ? this.canReplace(this.childCount, this.childCount, e2.content) : this.type.compatibleContent(e2.type);
    }
    check() {
      this.type.checkContent(this.content), this.type.checkAttrs(this.attrs);
      let e2 = L.none;
      for (let t2 = 0; t2 < this.marks.length; t2++) {
        let n2 = this.marks[t2];
        n2.type.checkAttrs(n2.attrs), e2 = n2.addToSet(e2);
      }
      if (!L.sameSet(e2, this.marks)) throw RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((e3) => e3.type.name)}`);
      this.content.forEach((e3) => e3.check());
    }
    toJSON() {
      let e2 = { type: this.type.name };
      for (let t2 in this.attrs) {
        e2.attrs = this.attrs;
        break;
      }
      return this.content.size && (e2.content = this.content.toJSON()), this.marks.length && (e2.marks = this.marks.map((e3) => e3.toJSON())), e2;
    }
    static fromJSON(e2, t2) {
      let n2;
      if (!t2) throw RangeError("Invalid input for Node.fromJSON");
      if (t2.marks) {
        if (!Array.isArray(t2.marks)) throw RangeError("Invalid mark data for Node.fromJSON");
        n2 = t2.marks.map(e2.markFromJSON);
      }
      if ("text" == t2.type) {
        if ("string" != typeof t2.text) throw RangeError("Invalid text node in JSON");
        return e2.text(t2.text, n2);
      }
      let r2 = P.fromJSON(e2, t2.content), i2 = e2.nodeType(t2.type).create(t2.attrs, r2, n2);
      return i2.type.checkAttrs(i2.attrs), i2;
    }
  }
  et.prototype.text = void 0;
  class en extends et {
    constructor(e2, t2, n2, r2) {
      if (super(e2, t2, null, r2), !n2) throw RangeError("Empty text nodes are not allowed");
      this.text = n2;
    }
    toString() {
      return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : er(this.marks, JSON.stringify(this.text));
    }
    get textContent() {
      return this.text;
    }
    textBetween(e2, t2) {
      return this.text.slice(e2, t2);
    }
    get nodeSize() {
      return this.text.length;
    }
    mark(e2) {
      return e2 == this.marks ? this : new en(this.type, this.attrs, this.text, e2);
    }
    withText(e2) {
      return e2 == this.text ? this : new en(this.type, this.attrs, e2, this.marks);
    }
    cut(e2 = 0, t2 = this.text.length) {
      return 0 == e2 && t2 == this.text.length ? this : this.withText(this.text.slice(e2, t2));
    }
    eq(e2) {
      return this.sameMarkup(e2) && this.text == e2.text;
    }
    toJSON() {
      let e2 = super.toJSON();
      return e2.text = this.text, e2;
    }
  }
  function er(e2, t2) {
    for (let n2 = e2.length - 1; n2 >= 0; n2--) t2 = e2[n2].type.name + "(" + t2 + ")";
    return t2;
  }
  class ei {
    constructor(e2) {
      this.validEnd = e2, this.next = [], this.wrapCache = [];
    }
    static parse(e2, t2) {
      var n2;
      let r2, i2 = new eo(e2, t2);
      if (null == i2.next) return ei.empty;
      let o2 = (function e3(t3) {
        let n3 = [];
        do
          n3.push((function(t4) {
            let n4 = [];
            do
              n4.push((function(t5) {
                let n5 = (function(t6) {
                  if (t6.eat("(")) {
                    let n6 = e3(t6);
                    return t6.eat(")") || t6.err("Missing closing paren"), n6;
                  }
                  if (/\W/.test(t6.next)) t6.err("Unexpected token '" + t6.next + "'");
                  else {
                    let e4 = (function(e5, t7) {
                      let n6 = e5.nodeTypes, r3 = n6[t7];
                      if (r3) return [r3];
                      let i3 = [];
                      for (let e6 in n6) {
                        let r4 = n6[e6];
                        r4.isInGroup(t7) && i3.push(r4);
                      }
                      return 0 == i3.length && e5.err("No node type or group '" + t7 + "' found"), i3;
                    })(t6, t6.next).map((e5) => (null == t6.inline ? t6.inline = e5.isInline : t6.inline != e5.isInline && t6.err("Mixing inline and block content"), { type: "name", value: e5 }));
                    return t6.pos++, 1 == e4.length ? e4[0] : { type: "choice", exprs: e4 };
                  }
                })(t5);
                for (; ; ) if (t5.eat("+")) n5 = { type: "plus", expr: n5 };
                else if (t5.eat("*")) n5 = { type: "star", expr: n5 };
                else if (t5.eat("?")) n5 = { type: "opt", expr: n5 };
                else if (t5.eat("{")) n5 = (function(e4, t6) {
                  let n6 = es(e4), r3 = n6;
                  return e4.eat(",") && (r3 = "}" != e4.next ? es(e4) : -1), e4.eat("}") || e4.err("Unclosed braced range"), { type: "range", min: n6, max: r3, expr: t6 };
                })(t5, n5);
                else break;
                return n5;
              })(t4));
            while (t4.next && ")" != t4.next && "|" != t4.next);
            return 1 == n4.length ? n4[0] : { type: "seq", exprs: n4 };
          })(t3));
        while (t3.eat("|"));
        return 1 == n3.length ? n3[0] : { type: "choice", exprs: n3 };
      })(i2);
      i2.next && i2.err("Unexpected trailing text");
      let s2 = (n2 = (function(e3) {
        let t3 = [[]];
        return i3((function e4(t4, o3) {
          if ("choice" == t4.type) return t4.exprs.reduce((t5, n4) => t5.concat(e4(n4, o3)), []);
          if ("seq" == t4.type) for (let r4 = 0; ; r4++) {
            let s3 = e4(t4.exprs[r4], o3);
            if (r4 == t4.exprs.length - 1) return s3;
            i3(s3, o3 = n3());
          }
          else if ("star" == t4.type) {
            let s3 = n3();
            return r3(o3, s3), i3(e4(t4.expr, s3), s3), [r3(s3)];
          } else if ("plus" == t4.type) {
            let s3 = n3();
            return i3(e4(t4.expr, o3), s3), i3(e4(t4.expr, s3), s3), [r3(s3)];
          } else if ("opt" == t4.type) return [r3(o3)].concat(e4(t4.expr, o3));
          else if ("range" == t4.type) {
            let s3 = o3;
            for (let r4 = 0; r4 < t4.min; r4++) {
              let r5 = n3();
              i3(e4(t4.expr, s3), r5), s3 = r5;
            }
            if (-1 == t4.max) i3(e4(t4.expr, s3), s3);
            else for (let o4 = t4.min; o4 < t4.max; o4++) {
              let o5 = n3();
              r3(s3, o5), i3(e4(t4.expr, s3), o5), s3 = o5;
            }
            return [r3(s3)];
          } else if ("name" == t4.type) return [r3(o3, void 0, t4.value)];
          else throw Error("Unknown expr type");
        })(e3, 0), n3()), t3;
        function n3() {
          return t3.push([]) - 1;
        }
        function r3(e4, n4, r4) {
          let i4 = { term: r4, to: n4 };
          return t3[e4].push(i4), i4;
        }
        function i3(e4, t4) {
          e4.forEach((e5) => e5.to = t4);
        }
      })(o2), r2 = /* @__PURE__ */ Object.create(null), (function e3(t3) {
        let i3 = [];
        t3.forEach((e4) => {
          n2[e4].forEach(({ term: e5, to: t4 }) => {
            let r3;
            if (e5) {
              for (let t5 = 0; t5 < i3.length; t5++) i3[t5][0] == e5 && (r3 = i3[t5][1]);
              el(n2, t4).forEach((t5) => {
                r3 || i3.push([e5, r3 = []]), -1 == r3.indexOf(t5) && r3.push(t5);
              });
            }
          });
        });
        let o3 = r2[t3.join(",")] = new ei(t3.indexOf(n2.length - 1) > -1);
        for (let t4 = 0; t4 < i3.length; t4++) {
          let n3 = i3[t4][1].sort(ea);
          o3.next.push({ type: i3[t4][0], next: r2[n3.join(",")] || e3(n3) });
        }
        return o3;
      })(el(n2, 0)));
      return (function(e3, t3) {
        for (let n3 = 0, r3 = [e3]; n3 < r3.length; n3++) {
          let e4 = r3[n3], i3 = !e4.validEnd, o3 = [];
          for (let t4 = 0; t4 < e4.next.length; t4++) {
            let { type: n4, next: s3 } = e4.next[t4];
            o3.push(n4.name), i3 && !(n4.isText || n4.hasRequiredAttrs()) && (i3 = false), -1 == r3.indexOf(s3) && r3.push(s3);
          }
          i3 && t3.err("Only non-generatable nodes (" + o3.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
        }
      })(s2, i2), s2;
    }
    matchType(e2) {
      for (let t2 = 0; t2 < this.next.length; t2++) if (this.next[t2].type == e2) return this.next[t2].next;
      return null;
    }
    matchFragment(e2, t2 = 0, n2 = e2.childCount) {
      let r2 = this;
      for (let i2 = t2; r2 && i2 < n2; i2++) r2 = r2.matchType(e2.child(i2).type);
      return r2;
    }
    get inlineContent() {
      return 0 != this.next.length && this.next[0].type.isInline;
    }
    get defaultType() {
      for (let e2 = 0; e2 < this.next.length; e2++) {
        let { type: t2 } = this.next[e2];
        if (!(t2.isText || t2.hasRequiredAttrs())) return t2;
      }
      return null;
    }
    compatible(e2) {
      for (let t2 = 0; t2 < this.next.length; t2++) for (let n2 = 0; n2 < e2.next.length; n2++) if (this.next[t2].type == e2.next[n2].type) return true;
      return false;
    }
    fillBefore(e2, t2 = false, n2 = 0) {
      let r2 = [this];
      return (function i2(o2, s2) {
        let a2 = o2.matchFragment(e2, n2);
        if (a2 && (!t2 || a2.validEnd)) return P.from(s2.map((e3) => e3.createAndFill()));
        for (let e3 = 0; e3 < o2.next.length; e3++) {
          let { type: t3, next: n3 } = o2.next[e3];
          if (!(t3.isText || t3.hasRequiredAttrs()) && -1 == r2.indexOf(n3)) {
            r2.push(n3);
            let e4 = i2(n3, s2.concat(t3));
            if (e4) return e4;
          }
        }
        return null;
      })(this, []);
    }
    findWrapping(e2) {
      for (let t3 = 0; t3 < this.wrapCache.length; t3 += 2) if (this.wrapCache[t3] == e2) return this.wrapCache[t3 + 1];
      let t2 = this.computeWrapping(e2);
      return this.wrapCache.push(e2, t2), t2;
    }
    computeWrapping(e2) {
      let t2 = /* @__PURE__ */ Object.create(null), n2 = [{ match: this, type: null, via: null }];
      for (; n2.length; ) {
        let r2 = n2.shift(), i2 = r2.match;
        if (i2.matchType(e2)) {
          let e3 = [];
          for (let t3 = r2; t3.type; t3 = t3.via) e3.push(t3.type);
          return e3.reverse();
        }
        for (let e3 = 0; e3 < i2.next.length; e3++) {
          let { type: o2, next: s2 } = i2.next[e3];
          o2.isLeaf || o2.hasRequiredAttrs() || o2.name in t2 || r2.type && !s2.validEnd || (n2.push({ match: o2.contentMatch, type: o2, via: r2 }), t2[o2.name] = true);
        }
      }
      return null;
    }
    get edgeCount() {
      return this.next.length;
    }
    edge(e2) {
      if (e2 >= this.next.length) throw RangeError(`There's no ${e2}th edge in this content match`);
      return this.next[e2];
    }
    toString() {
      let e2 = [];
      return !(function t2(n2) {
        e2.push(n2);
        for (let r2 = 0; r2 < n2.next.length; r2++) -1 == e2.indexOf(n2.next[r2].next) && t2(n2.next[r2].next);
      })(this), e2.map((t2, n2) => {
        let r2 = n2 + (t2.validEnd ? "*" : " ") + " ";
        for (let n3 = 0; n3 < t2.next.length; n3++) r2 += (n3 ? ", " : "") + t2.next[n3].type.name + "->" + e2.indexOf(t2.next[n3].next);
        return r2;
      }).join("\n");
    }
  }
  ei.empty = new ei(true);
  class eo {
    constructor(e2, t2) {
      this.string = e2, this.nodeTypes = t2, this.inline = null, this.pos = 0, this.tokens = e2.split(/\s*(?=\b|\W|$)/), "" == this.tokens[this.tokens.length - 1] && this.tokens.pop(), "" == this.tokens[0] && this.tokens.shift();
    }
    get next() {
      return this.tokens[this.pos];
    }
    eat(e2) {
      return this.next == e2 && (this.pos++ || true);
    }
    err(e2) {
      throw SyntaxError(e2 + " (in content expression '" + this.string + "')");
    }
  }
  function es(e2) {
    /\D/.test(e2.next) && e2.err("Expected number, got '" + e2.next + "'");
    let t2 = Number(e2.next);
    return e2.pos++, t2;
  }
  function ea(e2, t2) {
    return t2 - e2;
  }
  function el(e2, t2) {
    let n2 = [];
    return (function t3(r2) {
      let i2 = e2[r2];
      if (1 == i2.length && !i2[0].term) return t3(i2[0].to);
      n2.push(r2);
      for (let e3 = 0; e3 < i2.length; e3++) {
        let { term: r3, to: o2 } = i2[e3];
        r3 || -1 != n2.indexOf(o2) || t3(o2);
      }
    })(t2), n2.sort(ea);
  }
  function eu(e2) {
    let t2 = /* @__PURE__ */ Object.create(null);
    for (let n2 in e2) {
      let r2 = e2[n2];
      if (!r2.hasDefault) return null;
      t2[n2] = r2.default;
    }
    return t2;
  }
  function ec(e2, t2) {
    let n2 = /* @__PURE__ */ Object.create(null);
    for (let r2 in e2) {
      let i2 = t2 && t2[r2];
      if (void 0 === i2) {
        let t3 = e2[r2];
        if (t3.hasDefault) i2 = t3.default;
        else throw RangeError("No value supplied for attribute " + r2);
      }
      n2[r2] = i2;
    }
    return n2;
  }
  function ed(e2, t2, n2, r2) {
    for (let r3 in t2) if (!(r3 in e2)) throw RangeError(`Unsupported attribute ${r3} for ${n2} of type ${r3}`);
    for (let n3 in e2) {
      let r3 = e2[n3];
      r3.validate && r3.validate(t2[n3]);
    }
  }
  function eh(e2, t2) {
    let n2 = /* @__PURE__ */ Object.create(null);
    if (t2) for (let r2 in t2) n2[r2] = new ef(e2, r2, t2[r2]);
    return n2;
  }
  class ep {
    constructor(e2, t2, n2) {
      this.name = e2, this.schema = t2, this.spec = n2, this.markSet = null, this.groups = n2.group ? n2.group.split(" ") : [], this.attrs = eh(e2, n2.attrs), this.defaultAttrs = eu(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(n2.inline || "text" == e2), this.isText = "text" == e2;
    }
    get isInline() {
      return !this.isBlock;
    }
    get isTextblock() {
      return this.isBlock && this.inlineContent;
    }
    get isLeaf() {
      return this.contentMatch == ei.empty;
    }
    get isAtom() {
      return this.isLeaf || !!this.spec.atom;
    }
    isInGroup(e2) {
      return this.groups.indexOf(e2) > -1;
    }
    get whitespace() {
      return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
    }
    hasRequiredAttrs() {
      for (let e2 in this.attrs) if (this.attrs[e2].isRequired) return true;
      return false;
    }
    compatibleContent(e2) {
      return this == e2 || this.contentMatch.compatible(e2.contentMatch);
    }
    computeAttrs(e2) {
      return !e2 && this.defaultAttrs ? this.defaultAttrs : ec(this.attrs, e2);
    }
    create(e2 = null, t2, n2) {
      if (this.isText) throw Error("NodeType.create can't construct text nodes");
      return new et(this, this.computeAttrs(e2), P.from(t2), L.setFrom(n2));
    }
    createChecked(e2 = null, t2, n2) {
      return t2 = P.from(t2), this.checkContent(t2), new et(this, this.computeAttrs(e2), t2, L.setFrom(n2));
    }
    createAndFill(e2 = null, t2, n2) {
      if (e2 = this.computeAttrs(e2), (t2 = P.from(t2)).size) {
        let e3 = this.contentMatch.fillBefore(t2);
        if (!e3) return null;
        t2 = e3.append(t2);
      }
      let r2 = this.contentMatch.matchFragment(t2), i2 = r2 && r2.fillBefore(P.empty, true);
      return i2 ? new et(this, e2, t2.append(i2), L.setFrom(n2)) : null;
    }
    validContent(e2) {
      let t2 = this.contentMatch.matchFragment(e2);
      if (!t2 || !t2.validEnd) return false;
      for (let t3 = 0; t3 < e2.childCount; t3++) if (!this.allowsMarks(e2.child(t3).marks)) return false;
      return true;
    }
    checkContent(e2) {
      if (!this.validContent(e2)) throw RangeError(`Invalid content for node ${this.name}: ${e2.toString().slice(0, 50)}`);
    }
    checkAttrs(e2) {
      ed(this.attrs, e2, "node", this.name);
    }
    allowsMarkType(e2) {
      return null == this.markSet || this.markSet.indexOf(e2) > -1;
    }
    allowsMarks(e2) {
      if (null == this.markSet) return true;
      for (let t2 = 0; t2 < e2.length; t2++) if (!this.allowsMarkType(e2[t2].type)) return false;
      return true;
    }
    allowedMarks(e2) {
      let t2;
      if (null == this.markSet) return e2;
      for (let n2 = 0; n2 < e2.length; n2++) this.allowsMarkType(e2[n2].type) ? t2 && t2.push(e2[n2]) : t2 || (t2 = e2.slice(0, n2));
      return t2 ? t2.length ? t2 : L.none : e2;
    }
    static compile(e2, t2) {
      let n2 = /* @__PURE__ */ Object.create(null);
      e2.forEach((e3, r3) => n2[e3] = new ep(e3, t2, r3));
      let r2 = t2.spec.topNode || "doc";
      if (!n2[r2]) throw RangeError("Schema is missing its top node type ('" + r2 + "')");
      if (!n2.text) throw RangeError("Every schema needs a 'text' type");
      for (let e3 in n2.text.attrs) throw RangeError("The text node type should not have attributes");
      return n2;
    }
  }
  class ef {
    constructor(e2, t2, n2) {
      this.hasDefault = Object.prototype.hasOwnProperty.call(n2, "default"), this.default = n2.default, this.validate = "string" == typeof n2.validate ? (function(e3, t3, n3) {
        let r2 = n3.split("|");
        return (n4) => {
          let i2 = null === n4 ? "null" : typeof n4;
          if (0 > r2.indexOf(i2)) throw RangeError(`Expected value of type ${r2} for attribute ${t3} on type ${e3}, got ${i2}`);
        };
      })(e2, t2, n2.validate) : n2.validate;
    }
    get isRequired() {
      return !this.hasDefault;
    }
  }
  class em {
    constructor(e2, t2, n2, r2) {
      this.name = e2, this.rank = t2, this.schema = n2, this.spec = r2, this.attrs = eh(e2, r2.attrs), this.excluded = null;
      let i2 = eu(this.attrs);
      this.instance = i2 ? new L(this, i2) : null;
    }
    create(e2 = null) {
      return !e2 && this.instance ? this.instance : new L(this, ec(this.attrs, e2));
    }
    static compile(e2, t2) {
      let n2 = /* @__PURE__ */ Object.create(null), r2 = 0;
      return e2.forEach((e3, i2) => n2[e3] = new em(e3, r2++, t2, i2)), n2;
    }
    removeFromSet(e2) {
      for (var t2 = 0; t2 < e2.length; t2++) e2[t2].type == this && (e2 = e2.slice(0, t2).concat(e2.slice(t2 + 1)), t2--);
      return e2;
    }
    isInSet(e2) {
      for (let t2 = 0; t2 < e2.length; t2++) if (e2[t2].type == this) return e2[t2];
    }
    checkAttrs(e2) {
      ed(this.attrs, e2, "mark", this.name);
    }
    excludes(e2) {
      return this.excluded.indexOf(e2) > -1;
    }
  }
  class eg {
    constructor(e2) {
      this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
      let t2 = this.spec = {};
      for (let n3 in e2) t2[n3] = e2[n3];
      t2.nodes = B.from(e2.nodes), t2.marks = B.from(e2.marks || {}), this.nodes = ep.compile(this.spec.nodes, this), this.marks = em.compile(this.spec.marks, this);
      let n2 = /* @__PURE__ */ Object.create(null);
      for (let e3 in this.nodes) {
        if (e3 in this.marks) throw RangeError(e3 + " can not be both a node and a mark");
        let t3 = this.nodes[e3], r2 = t3.spec.content || "", i2 = t3.spec.marks;
        if (t3.contentMatch = n2[r2] || (n2[r2] = ei.parse(r2, this.nodes)), t3.inlineContent = t3.contentMatch.inlineContent, t3.spec.linebreakReplacement) {
          if (this.linebreakReplacement) throw RangeError("Multiple linebreak nodes defined");
          if (!t3.isInline || !t3.isLeaf) throw RangeError("Linebreak replacement nodes must be inline leaf nodes");
          this.linebreakReplacement = t3;
        }
        t3.markSet = "_" == i2 ? null : i2 ? ev(this, i2.split(" ")) : "" != i2 && t3.inlineContent ? null : [];
      }
      for (let e3 in this.marks) {
        let t3 = this.marks[e3], n3 = t3.spec.excludes;
        t3.excluded = null == n3 ? [t3] : "" == n3 ? [] : ev(this, n3.split(" "));
      }
      this.nodeFromJSON = this.nodeFromJSON.bind(this), this.markFromJSON = this.markFromJSON.bind(this), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
    }
    node(e2, t2 = null, n2, r2) {
      if ("string" == typeof e2) e2 = this.nodeType(e2);
      else if (e2 instanceof ep) {
        if (e2.schema != this) throw RangeError("Node type from different schema used (" + e2.name + ")");
      } else throw RangeError("Invalid node type: " + e2);
      return e2.createChecked(t2, n2, r2);
    }
    text(e2, t2) {
      let n2 = this.nodes.text;
      return new en(n2, n2.defaultAttrs, e2, L.setFrom(t2));
    }
    mark(e2, t2) {
      return "string" == typeof e2 && (e2 = this.marks[e2]), e2.create(t2);
    }
    nodeFromJSON(e2) {
      return et.fromJSON(this, e2);
    }
    markFromJSON(e2) {
      return L.fromJSON(this, e2);
    }
    nodeType(e2) {
      let t2 = this.nodes[e2];
      if (!t2) throw RangeError("Unknown node type: " + e2);
      return t2;
    }
  }
  function ev(e2, t2) {
    let n2 = [];
    for (let r2 = 0; r2 < t2.length; r2++) {
      let i2 = t2[r2], o2 = e2.marks[i2], s2 = o2;
      if (o2) n2.push(o2);
      else for (let t3 in e2.marks) {
        let r3 = e2.marks[t3];
        ("_" == i2 || r3.spec.group && r3.spec.group.split(" ").indexOf(i2) > -1) && n2.push(s2 = r3);
      }
      if (!s2) throw SyntaxError("Unknown mark type: '" + t2[r2] + "'");
    }
    return n2;
  }
  class ey {
    constructor() {
      this.defaultSchema = new eg({ nodes: { text: {}, doc: { content: "text*" } } });
    }
    schema(e2) {
      return this.defaultSchema = e2, this;
    }
    fromYdoc(e2, t2) {
      let n2 = {};
      return "string" == typeof t2 ? R(e2, t2) : ((void 0 === t2 || 0 === t2.length) && (t2 = Array.from(e2.share.keys())), t2.forEach((t3) => {
        n2[t3] = R(e2, t3);
      }), n2);
    }
    toYdoc(e2, t2 = "prosemirror", n2) {
      if (!e2) throw Error(`You\u2019ve passed an empty or invalid document to the Transformer. Make sure to pass ProseMirror-compatible JSON. Actually passed JSON: ${e2}`);
      if ("string" == typeof t2) return M(n2 || this.defaultSchema, e2, t2);
      let r2 = new o.JA();
      return t2.forEach((t3) => {
        let i2 = (0, o.PR)(M(n2 || this.defaultSchema, e2, t3));
        (0, o.QE)(r2, i2);
      }), r2;
    }
  }
  let eD = new ey();
  class eb {
    constructor() {
      this.defaultExtensions = [I.W];
    }
    extensions(e2) {
      return this.defaultExtensions = e2, this;
    }
    fromYdoc(e2, t2) {
      return eD.fromYdoc(e2, t2);
    }
    toYdoc(e2, t2 = "default", n2) {
      return eD.toYdoc(e2, t2, (0, r._w)(n2 || this.defaultExtensions));
    }
  }
  let ew = new eb();
  var ex = r.YY.create({ name: "snapshot", priority: 1e3, addOptions: () => ({ provider: null, onUpdate: void 0 }), addStorage: () => ({ provider: null, status: i.UK.Disconnected, synced: false, latestVersion: 0, currentVersion: 0, lastSaved: null, versions: [], versioningEnabled: false }), onCreate() {
    var e2, t2, n2, r2, o2, s2;
    let a2 = (null == (e2 = this.options) ? void 0 : e2.provider) instanceof i.d3 || (null == (n2 = null == (t2 = this.options) ? void 0 : t2.provider) ? void 0 : n2.tiptapCollabConfigurationPrefix);
    if (!this.options.provider || !a2) return void console.warn(`Notice: The Snapshot Extension is a paid feature of Tiptap Collaboration and is not supported with the Hocuspocus provider as part of our open-source offerings. To access and utilize the Snapshot Extension, please ensure you have an active Team, Growth, or Enterprise subscription and you are using it in conjunction with the Collaboration Cloud or On Premises images. For more information on our subscription plans and how to upgrade, please visit our Subscription Page: https://tiptap.dev/pricing
Thank you for understanding and supporting our efforts to provide high - quality, sustainable software.`);
    this.storage.versions = (null == (r2 = this.options.provider) ? void 0 : r2.document.getArray("__tiptapcollab__versions").toArray()) || [], this.storage.versioningEnabled = !!(null != (o2 = this.options.provider) && o2.document.getMap("__tiptapcollab__config").get("autoVersioning")), this.storage.currentVersion = (null == (s2 = this.options.provider) ? void 0 : s2.document.getMap("__tiptapcollab__config").get("currentVersion")) || 0, this.storage.latestVersion = Math.max(0, this.storage.versions.length - 1), this.options.onUpdate && this.options.onUpdate({ versions: this.storage.versions, version: this.storage.latestVersion, currentVersion: this.storage.currentVersion, versioningEnabled: this.storage.versioningEnabled }), this.options.provider.on("stateless", (e3) => {
      let t3 = JSON.parse(e3.payload);
      switch (t3.event) {
        case "saved":
          this.storage.lastSaved = /* @__PURE__ */ new Date();
          break;
        case "version.created":
          this.storage.latestVersion = t3.version, this.storage.currentVersion = t3.version;
          break;
        case "document.reverted":
          this.storage.currentVersion = t3.version;
      }
      this.options.onUpdate && this.options.onUpdate({ versions: this.storage.versions, version: this.storage.latestVersion, currentVersion: this.storage.currentVersion, versioningEnabled: this.storage.versioningEnabled });
    }), this.options.provider.on("synced", () => {
      var e3, t3;
      this.storage.versions = (null == (e3 = this.options.provider) ? void 0 : e3.document.getArray("__tiptapcollab__versions").toArray()) || [], this.storage.versioningEnabled = !!(null != (t3 = this.options.provider) && t3.document.getMap("__tiptapcollab__config").get("autoVersioning")), this.storage.latestVersion = Math.max(0, this.storage.versions.length - 1), this.options.onUpdate && this.options.onUpdate({ versions: this.storage.versions, version: this.storage.latestVersion, currentVersion: this.storage.currentVersion, versioningEnabled: this.storage.versioningEnabled });
    }), this.options.provider.document.getArray("__tiptapcollab__versions").observe(() => {
      var e3;
      this.storage.versions = (null == (e3 = this.options.provider) ? void 0 : e3.document.getArray("__tiptapcollab__versions").toArray()) || [], this.options.onUpdate && this.options.onUpdate({ versions: this.storage.versions, version: this.storage.latestVersion, currentVersion: this.storage.currentVersion, versioningEnabled: this.storage.versioningEnabled });
    }), this.options.provider.document.getMap("__tiptapcollab__config").observe(() => {
      var e3, t3;
      this.storage.versioningEnabled = !!(null != (e3 = this.options.provider) && e3.document.getMap("__tiptapcollab__config").get("autoVersioning")), this.storage.currentVersion = (null == (t3 = this.options.provider) ? void 0 : t3.document.getMap("__tiptapcollab__config").get("currentVersion")) || 0, this.options.onUpdate && this.options.onUpdate({ versions: this.storage.versions, version: this.storage.latestVersion, currentVersion: this.storage.currentVersion, versioningEnabled: this.storage.versioningEnabled });
    });
  }, addCommands() {
    return { revertToVersion: (e2, t2, n2) => () => !!this.options.provider && (this.options.provider.sendStateless(JSON.stringify({ action: "document.revert", version: e2, currentVersionName: n2 || `Before revert to version ${e2}`, newVersionName: t2 || `Revert to version ${e2}` })), true), toggleVersioning: () => () => !!this.options.provider && (this.options.provider.document.getMap("__tiptapcollab__config").set("autoVersioning", +!this.storage.versioningEnabled), true), saveVersion: (e2, t2 = false) => () => !!this.options.provider && (this.options.provider.createVersion(e2, t2), true) };
  } }), ek = (e2, t2 = "default") => {
    let n2 = JSON.parse(e2);
    if ("version.preview" !== n2.event) return;
    let r2 = new o.JA(), i2 = Uint8Array.from(atob(n2.ydoc), (e3) => e3.charCodeAt(0));
    return o.QE(r2, i2), (function e3(t3) {
      if (!t3) return t3;
      if (Array.isArray(t3)) return t3.map((t4) => e3(t4));
      if ("object" != typeof t3) return t3;
      let n3 = { ...t3 };
      return n3.marks && Array.isArray(n3.marks) && (n3.marks = n3.marks.map((e4) => {
        if (!e4 || !e4.type) return e4;
        if (e4.type.includes("--")) {
          let t4 = e4.type.split("--")[0];
          return { ...e4, type: t4 };
        }
        return e4;
      })), n3.content && Array.isArray(n3.content) && (n3.content = e3(n3.content)), n3;
    })(ew.fromYdoc(r2, t2));
  }, eE = (e2, t2, n2 = "default") => {
    let r2 = (e3) => {
      if (!e3) return;
      let r3 = ek(e3.payload, n2);
      r3 && t2(r3);
    };
    return e2.on("stateless", r2), () => e2.off("stateless", r2);
  }, eS = ex;
}, 2482: (e, t, n) => {
  n.d(t, { o: () => s });
  var r = n(3757), i = n(32617), o = n(12059);
  function s(e2, t2, n2) {
    return (0, o.w5)(t2, [n2.popover]), (0, i.Tz)(e2, n2, "placement"), (0, r.N)(e2, t2, n2);
  }
}, 2619: (e, t, n) => {
  n.d(t, { k: () => y });
  var r = n(50258), i = n(42637), o = n(67861), s = n(12059), a = n(94270), l = n(53239), u = (0, o.ab)(function({ store: e2, shouldRegisterItem: t2 = true, getItem: n2 = a.D_, element: r2, ...o2 }) {
    let u2 = (0, i.$I)();
    e2 = e2 || u2;
    let c2 = (0, s.Bi)(o2.id), d2 = (0, l.useRef)(r2);
    return (0, l.useEffect)(() => {
      let r3 = d2.current;
      if (!c2 || !r3 || !t2) return;
      let i2 = n2({ id: c2, element: r3 });
      return null == e2 ? void 0 : e2.renderItem(i2);
    }, [c2, t2, n2, e2]), o2 = { ...o2, ref: (0, s.SV)(d2, o2.ref) }, (0, a.HR)(o2);
  });
  (0, o.Rf)(function(e2) {
    let t2 = u(e2);
    return (0, o.n)("div", t2);
  });
  var c = n(73503), d = n(34381), h = n(32617), p = n(12071), f = n(65690), m = n(62104), g = n(80263);
  function v(e2, t2, n2, i2 = false) {
    var o2;
    let s2, a2;
    if (!t2 || !n2) return;
    let { renderedItems: l2 } = t2.getState(), u2 = (0, p.qj)(e2);
    if (!u2) return;
    let c2 = (function(e3, t3 = false) {
      let n3 = e3.clientHeight, { top: r2 } = e3.getBoundingClientRect(), i3 = 1.5 * Math.max(0.875 * n3, n3 - 40), o3 = t3 ? n3 - i3 + r2 : i3 + r2;
      return "HTML" === e3.tagName ? o3 + e3.scrollTop : o3;
    })(u2, i2);
    for (let e3 = 0; e3 < l2.length; e3 += 1) {
      let l3 = s2;
      if (!(s2 = n2(e3))) break;
      if (s2 === l3) continue;
      let u3 = null == (o2 = (0, r.hZ)(t2, s2)) ? void 0 : o2.element;
      if (!u3) continue;
      let d2 = (function(e4, t3 = false) {
        let { top: n3 } = e4.getBoundingClientRect();
        return t3 ? n3 + e4.clientHeight : n3;
      })(u3, i2) - c2, h2 = Math.abs(d2);
      if (i2 && d2 <= 0 || !i2 && d2 >= 0) {
        void 0 !== a2 && a2 < h2 && (s2 = l3);
        break;
      }
      a2 = h2;
    }
    return s2;
  }
  var y = (0, o.ab)(function({ store: e2, rowId: t2, preventScrollOnKeyDown: n2 = false, moveOnKeyPress: i2 = true, tabbable: o2 = false, getItem: y2, "aria-setsize": D, "aria-posinset": b, ...w }) {
    let x = (0, c.k)();
    e2 = e2 || x;
    let k = (0, s.Bi)(w.id), E = (0, l.useRef)(null), S = (0, l.useContext)(c.$o), C = (0, a.$f)(w) && !w.accessibleWhenDisabled, { rowId: F, baseElement: A, isActiveItem: T, ariaSetSize: O, ariaPosInSet: M, isTabbable: R } = (0, h.PX)(e2, { rowId: (e3) => t2 || (e3 && (null == S ? void 0 : S.baseElement) && S.baseElement === e3.baseElement ? S.id : void 0), baseElement: (e3) => (null == e3 ? void 0 : e3.baseElement) || void 0, isActiveItem: (e3) => !!e3 && e3.activeId === k, ariaSetSize: (e3) => null != D ? D : e3 && (null == S ? void 0 : S.ariaSetSize) && S.baseElement === e3.baseElement ? S.ariaSetSize : void 0, ariaPosInSet(e3) {
      if (null != b) return b;
      if (!e3 || !(null == S ? void 0 : S.ariaPosInSet) || S.baseElement !== e3.baseElement) return;
      let t3 = e3.renderedItems.filter((e4) => e4.rowId === F);
      return S.ariaPosInSet + t3.findIndex((e4) => e4.id === k);
    }, isTabbable(t3) {
      if (!(null == t3 ? void 0 : t3.renderedItems.length)) return true;
      if (t3.virtualFocus) return false;
      if (o2) return true;
      if (null === t3.activeId) return false;
      let n3 = null == e2 ? void 0 : e2.item(t3.activeId);
      return null != n3 && !!n3.disabled || null == n3 || !n3.element || t3.activeId === k;
    } }), I = (0, l.useCallback)((e3) => {
      var t3;
      let n3 = { ...e3, id: k || e3.id, rowId: F, disabled: !!C, children: null == (t3 = e3.element) ? void 0 : t3.textContent };
      return y2 ? y2(n3) : n3;
    }, [k, F, C, y2]), B = w.onFocus, P = (0, l.useRef)(false), _ = (0, s._q)((t3) => {
      var n3, i3;
      if (null == B || B(t3), t3.defaultPrevented || (0, f.ho)(t3) || !k || !e2 || (n3 = e2, !(0, f.uh)(t3) && (0, r.WZ)(n3, t3.target))) return;
      let { virtualFocus: o3, baseElement: s2 } = e2.getState();
      if (e2.setActiveId(k), (0, p.Bj)(t3.currentTarget) && (0, r.iT)(t3.currentTarget), o3 && (0, f.uh)(t3)) i3 = t3.currentTarget, !(0, p.Bj)(i3) && ("INPUT" !== i3.tagName || (0, p.Bm)(i3)) && (null == s2 ? void 0 : s2.isConnected) && ((0, m.nr)() && t3.currentTarget.hasAttribute("data-autofocus") && t3.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" }), P.current = true, t3.relatedTarget === s2 || (0, r.WZ)(e2, t3.relatedTarget) ? (0, r.hk)(s2) : s2.focus());
    }), N = w.onBlurCapture, $ = (0, s._q)((t3) => {
      if (null == N || N(t3), t3.defaultPrevented) return;
      let n3 = null == e2 ? void 0 : e2.getState();
      (null == n3 ? void 0 : n3.virtualFocus) && P.current && (P.current = false, t3.preventDefault(), t3.stopPropagation());
    }), L = w.onKeyDown, j = (0, s.O4)(n2), z = (0, s.O4)(i2), U = (0, s._q)((t3) => {
      if (null == L || L(t3), t3.defaultPrevented || !(0, f.uh)(t3) || !e2) return;
      let { currentTarget: n3 } = t3, r2 = e2.getState(), i3 = e2.item(k), o3 = !!(null == i3 ? void 0 : i3.rowId), s2 = "horizontal" !== r2.orientation, a2 = "vertical" !== r2.orientation, l2 = () => !(!o3 && !a2 && r2.baseElement && (0, p.mB)(r2.baseElement)), u2 = { ArrowUp: (o3 || s2) && e2.up, ArrowRight: (o3 || a2) && e2.next, ArrowDown: (o3 || s2) && e2.down, ArrowLeft: (o3 || a2) && e2.previous, Home: () => {
        if (l2()) return !o3 || t3.ctrlKey ? null == e2 ? void 0 : e2.first() : null == e2 ? void 0 : e2.previous(-1);
      }, End: () => {
        if (l2()) return !o3 || t3.ctrlKey ? null == e2 ? void 0 : e2.last() : null == e2 ? void 0 : e2.next(-1);
      }, PageUp: () => v(n3, e2, null == e2 ? void 0 : e2.up, true), PageDown: () => v(n3, e2, null == e2 ? void 0 : e2.down) }[t3.key];
      if (u2) {
        if ((0, p.Bj)(n3)) {
          let e3 = (0, p.Zy)(n3), r4 = a2 && "ArrowLeft" === t3.key, i4 = a2 && "ArrowRight" === t3.key, o4 = s2 && "ArrowUp" === t3.key, l3 = s2 && "ArrowDown" === t3.key;
          if (i4 || l3) {
            let { length: t4 } = (0, p.Mk)(n3);
            if (e3.end !== t4) return;
          } else if ((r4 || o4) && 0 !== e3.start) return;
        }
        let r3 = u2();
        if (j(t3) || void 0 !== r3) {
          if (!z(t3)) return;
          t3.preventDefault(), e2.move(r3);
        }
      }
    }), V = (0, l.useMemo)(() => ({ id: k, baseElement: A }), [k, A]);
    return w = { id: k, "data-active-item": T || void 0, ...w = (0, s.w7)(w, (e3) => (0, g.jsx)(c.U0.Provider, { value: V, children: e3 }), [V]), ref: (0, s.SV)(E, w.ref), tabIndex: R ? w.tabIndex : -1, onFocus: _, onBlurCapture: $, onKeyDown: U }, w = (0, d.D)(w), w = u({ store: e2, ...w, getItem: I, shouldRegisterItem: !!k && w.shouldRegisterItem }), (0, a.HR)({ ...w, "aria-setsize": O, "aria-posinset": M });
  });
  (0, o.ph)((0, o.Rf)(function(e2) {
    let t2 = y(e2);
    return (0, o.n)("button", t2);
  }));
}, 2867: (e, t, n) => {
  var r, i, o = n(73430), s = n(26575), a = o.process, l = o.Deno, u = a && a.versions || l && l.version, c = u && u.v8;
  c && (i = (r = c.split("."))[0] > 0 && r[0] < 4 ? 1 : +(r[0] + r[1])), !i && s && (!(r = s.match(/Edge\/(\d+)/)) || r[1] >= 74) && (r = s.match(/Chrome\/(\d+)/)) && (i = +r[1]), e.exports = i;
}, 3159: (e, t, n) => {
  n.r(t), n.d(t, { oneOf: () => u, rand: () => s, uint32: () => a, uint53: () => l, uuidv4: () => c });
  var r = n(22632), i = n(45575);
  crypto.subtle;
  let o = crypto.getRandomValues.bind(crypto), s = Math.random, a = () => o(new Uint32Array(1))[0], l = () => {
    let e2 = o(new Uint32Array(8));
    return (e2[0] & i.BITS21) * (i.BITS32 + 1) + (e2[1] >>> 0);
  }, u = (e2) => e2[r.floor(s() * e2.length)], c = () => "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e2) => (e2 ^ a() & 15 >> e2 / 4).toString(16));
}, 3757: (e, t, n) => {
  n.d(t, { N: () => s, j: () => a });
  var r = n(65109), i = n(32617), o = n(11980);
  function s(e2, t2, n2) {
    return (0, r.W)(e2, t2, n2);
  }
  function a(e2 = {}) {
    let [t2, n2] = (0, i.Pj)(o.Y, e2);
    return s(t2, n2, e2);
  }
}, 4606: (e, t, n) => {
  var r = n(81556);
  e.exports = function(e2) {
    return r(e2.length);
  };
}, 5252: (e, t, n) => {
  var r = n(48031), i = Math.max, o = Math.min;
  e.exports = function(e2, t2) {
    var n2 = r(e2);
    return n2 < 0 ? i(n2 + t2, 0) : o(n2, t2);
  };
}, 5685: (e, t, n) => {
  n.d(t, { B: () => s });
  var r = n(76176), i = n(46947), o = n(80263);
  function s(e2 = {}) {
    let t2 = (0, r.c)(e2);
    return (0, o.jsx)(i.Su, { value: t2, children: e2.children });
  }
}, 6350: (e, t, n) => {
  e.exports = !n(64013)(function() {
    return 7 !== Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1];
  });
}, 6531: (e, t, n) => {
  var r = n(82733), i = n(48799);
  e.exports = function(e2) {
    var t2 = r(e2, "string");
    return i(t2) ? t2 : t2 + "";
  };
}, 6932: (e, t, n) => {
  var r = n(6350), i = n(30930), o = Function.prototype, s = r && Object.getOwnPropertyDescriptor, a = i(o, "name"), l = a && (!r || r && s(o, "name").configurable);
  e.exports = { EXISTS: a, PROPER: a && "something" === (function() {
  }).name, CONFIGURABLE: l };
}, 7090: (e, t, n) => {
  var r = n(42688), i = n(55657).concat("length", "prototype");
  t.f = Object.getOwnPropertyNames || function(e2) {
    return r(e2, i);
  };
}, 7423: (e, t, n) => {
  n.d(t, { f: () => f });
  var r = n(52364), i = n(16999), o = n(67861), s = n(12059), a = n(94270), l = n(62329), u = n(53239), c = n(80263);
  function d(e2 = 0, t2 = 0, n2 = 0, r2 = 0) {
    if ("function" == typeof DOMRect) return new DOMRect(e2, t2, n2, r2);
    let i2 = { x: e2, y: t2, width: n2, height: r2, top: t2, right: e2 + n2, bottom: t2 + r2, left: e2 };
    return { ...i2, toJSON: () => i2 };
  }
  function h(e2) {
    return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e2);
  }
  function p(e2) {
    let t2 = window.devicePixelRatio || 1;
    return Math.round(e2 * t2) / t2;
  }
  var f = (0, o.ab)(function({ store: e2, modal: t2 = false, portal: n2 = !!t2, preserveTabOrder: o2 = true, autoFocusOnShow: f2 = true, wrapperProps: m, fixed: g = false, flip: v = true, shift: y = 0, slide: D = true, overlap: b = false, sameWidth: w = false, fitViewport: x = false, gutter: k, arrowPadding: E = 4, overflowPadding: S = 8, getAnchorRect: C, updatePosition: F, ...A }) {
    let T = (0, i.zG)();
    e2 = e2 || T, (0, a.V1)(e2, false);
    let O = e2.useState("arrowElement"), M = e2.useState("anchorElement"), R = e2.useState("disclosureElement"), I = e2.useState("popoverElement"), B = e2.useState("contentElement"), P = e2.useState("placement"), _ = e2.useState("mounted"), N = e2.useState("rendered"), $ = (0, u.useRef)(null), [L, j] = (0, u.useState)(false), { portalRef: z, domReady: U } = (0, s.TE)(n2, A.portalRef), V = (0, s._q)(C), H = (0, s._q)(F), q = !!F;
    (0, s.UQ)(() => {
      if (!(null == I ? void 0 : I.isConnected)) return;
      I.style.setProperty("--popover-overflow-padding", `${S}px`);
      let t3 = { contextElement: M || void 0, getBoundingClientRect: () => {
        let e3 = null == V ? void 0 : V(M);
        if (e3 || !M) {
          if (!e3) return d();
          let { x: t4, y: n4, width: r3, height: i3 } = e3;
          return d(t4, n4, r3, i3);
        }
        return M.getBoundingClientRect();
      } }, n3 = async () => {
        var n4, r3;
        if (!_) return;
        O || ($.current = $.current || document.createElement("div"));
        let i3 = O || $.current, o3 = [(n4 = { gutter: k, shift: y }, (0, l.cY)(({ placement: e3 }) => {
          var t4;
          let r4 = ((null == i3 ? void 0 : i3.clientHeight) || 0) / 2, o4 = "number" == typeof n4.gutter ? n4.gutter + r4 : null != (t4 = n4.gutter) ? t4 : r4;
          return { crossAxis: e3.split("-")[1] ? void 0 : n4.shift, mainAxis: o4, alignmentAxis: n4.shift };
        })), (function(e3) {
          if (false === e3.flip) return;
          let t4 = "string" == typeof e3.flip ? e3.flip.split(" ") : void 0;
          return (0, a.V1)(!t4 || t4.every(h), false), (0, l.UU)({ padding: e3.overflowPadding, fallbackPlacements: t4 });
        })({ flip: v, overflowPadding: S }), (function(e3) {
          if (e3.slide || e3.overlap) return (0, l.BN)({ mainAxis: e3.slide, crossAxis: e3.overlap, padding: e3.overflowPadding, limiter: (0, l.ER)() });
        })({ slide: D, shift: y, overlap: b, overflowPadding: S }), (function(e3, t4) {
          if (e3) return (0, l.UE)({ element: e3, padding: t4.arrowPadding });
        })(i3, { arrowPadding: E }), (r3 = { sameWidth: w, fitViewport: x, overflowPadding: S }, (0, l.Ej)({ padding: r3.overflowPadding, apply({ elements: e3, availableWidth: t4, availableHeight: n5, rects: i4 }) {
          let o4 = e3.floating, s3 = Math.round(i4.reference.width);
          t4 = Math.floor(t4), n5 = Math.floor(n5), o4.style.setProperty("--popover-anchor-width", `${s3}px`), o4.style.setProperty("--popover-available-width", `${t4}px`), o4.style.setProperty("--popover-available-height", `${n5}px`), r3.sameWidth && (o4.style.width = `${s3}px`), r3.fitViewport && (o4.style.maxWidth = `${t4}px`, o4.style.maxHeight = `${n5}px`);
        } }))], s2 = await (0, l.rD)(t3, I, { placement: P, strategy: g ? "fixed" : "absolute", middleware: o3 });
        null == e2 || e2.setState("currentPlacement", s2.placement), j(true);
        let u2 = p(s2.x), c2 = p(s2.y);
        if (Object.assign(I.style, { top: "0", left: "0", transform: `translate3d(${u2}px,${c2}px,0)` }), i3 && s2.middlewareData.arrow) {
          let { x: e3, y: t4 } = s2.middlewareData.arrow, n5 = s2.placement.split("-")[0], r4 = i3.clientWidth / 2, o4 = i3.clientHeight / 2, a2 = null != e3 ? e3 + r4 : -r4, l2 = null != t4 ? t4 + o4 : -o4;
          I.style.setProperty("--popover-transform-origin", { top: `${a2}px calc(100% + ${o4}px)`, bottom: `${a2}px ${-o4}px`, left: `calc(100% + ${r4}px) ${l2}px`, right: `${-r4}px ${l2}px` }[n5]), Object.assign(i3.style, { left: null != e3 ? `${e3}px` : "", top: null != t4 ? `${t4}px` : "", [n5]: "100%" });
        }
      }, r2 = async () => {
        q ? (await H({ updatePosition: n3 }), j(true)) : await n3();
      }, i2 = (0, l.ll)(t3, I, r2, { elementResize: "function" == typeof ResizeObserver });
      return () => {
        j(false), i2();
      };
    }, [e2, N, I, O, M, I, P, _, U, g, v, y, D, b, w, x, k, E, S, V, q, H]), (0, s.UQ)(() => {
      if (!_ || !U || !(null == I ? void 0 : I.isConnected) || !(null == B ? void 0 : B.isConnected)) return;
      let e3 = () => {
        I.style.zIndex = getComputedStyle(B).zIndex;
      };
      e3();
      let t3 = requestAnimationFrame(() => {
        t3 = requestAnimationFrame(e3);
      });
      return () => cancelAnimationFrame(t3);
    }, [_, U, I, B]);
    let W = g ? "fixed" : "absolute";
    return A = (0, s.w7)(A, (t3) => (0, c.jsx)("div", { ...m, style: { position: W, top: 0, left: 0, width: "max-content", ...null == m ? void 0 : m.style }, ref: null == e2 ? void 0 : e2.setPopoverElement, children: t3 }), [e2, W, m]), A = { "data-placing": !L || void 0, ...A = (0, s.w7)(A, (t3) => (0, c.jsx)(i.s1, { value: e2, children: t3 }), [e2]), style: { position: "relative", ...A.style } }, A = (0, r.sp)({ store: e2, modal: t2, portal: n2, preserveTabOrder: o2, preserveTabOrderAnchor: R || M, autoFocusOnShow: L && f2, ...A, portalRef: z });
  });
  (0, r.AV)((0, o.Rf)(function(e2) {
    let t2 = f(e2);
    return (0, o.n)("div", t2);
  }), i.zG);
}, 7544: (e, t, n) => {
  n.d(t, { Ay: () => w, Ew: () => m, Pu: () => v, XV: () => g, xg: () => b });
  var r = n(68102), i = n(76629), o = n(30131), s = n(75373), a = n(12029), l = r.bP.create({ name: "blockThread", group: "block", content() {
    return this.options.useLegacyWrapping ? "block+" : "block";
  }, addOptions: () => ({ provider: null, useLegacyWrapping: false }), addAttributes: () => ({ "data-thread-id": { default: "" } }), parseHTML: () => [{ tag: "div[data-block-thread]" }], renderHTML: ({ HTMLAttributes: e2 }) => ["div", { ...e2, "data-block-thread": "" }, 0] });
  function u(e2, t2) {
    let n2 = [];
    e2.hasAttribute("data-thread-id") && n2.push(e2.getAttribute("data-thread-id"));
    let r2 = e2.parentElement;
    for (; r2 !== t2 && r2; ) null != r2 && r2.hasAttribute("data-thread-id") && n2.push(r2.getAttribute("data-thread-id")), r2 = r2.parentElement;
    return n2;
  }
  var c = (e2, t2, n2) => {
    function r2(e3, t3) {
      return t3 ? "selected" : e3 ? "hovered" : "default";
    }
    function i2(e3, t3, r3, i3) {
      let o2 = [n2.classes.thread];
      return i3 && o2.push(i3), e3 ? o2.push(n2.classes.resolved) : o2.push(n2.classes.unresolved), t3 && o2.push(n2.classes.hover), r3 && o2.push(n2.classes.selected), o2.join(" ");
    }
    function s2(e3, t3, o2) {
      var s3;
      let l2 = [], u2 = null == (s3 = n2.provider) ? void 0 : s3.getThreads();
      return e3.descendants((e4, s4) => {
        let c2 = e4.type.name === n2.blockThreadTypeName, d2 = e4.marks.some((e5) => e5.type.name === n2.inlineThreadTypeName);
        if (!c2 && !d2) return;
        if ("blockThread" === e4.type.name) {
          let c3 = e4.attrs["data-thread-id"], d3 = !!(null != u2 && u2.some((e5) => e5.id === c3 && e5.resolvedAt)), h3 = !!(null != u2 && u2.every((e5) => e5.id === c3 && e5.resolvedAt)), p3 = t3.includes(c3), f3 = o2 === c3, m3 = i2(d3, p3, f3, n2.classes.block), g3 = { "data-status": d3 ? "closed" : "open", "data-status-all": h3 ? "closed" : "open", "data-state": r2(p3, f3), "data-type": "block", class: m3 }, v3 = a.NZ.node(s4, s4 + e4.nodeSize, g3);
          l2.push(v3);
          return;
        }
        let h2 = e4.marks.filter((e5) => e5.type.name === n2.inlineThreadTypeName).map((e5) => e5.attrs["data-thread-id"]);
        if (0 === h2.length) return;
        let p2 = h2.some((e5) => {
          var t4;
          return !!(null != (t4 = null == u2 ? void 0 : u2.find((t5) => t5.id === e5)) && t4.resolvedAt);
        }), f2 = h2.every((e5) => {
          var t4;
          return !!(null != (t4 = null == u2 ? void 0 : u2.find((t5) => t5.id === e5)) && t4.resolvedAt);
        }), m2 = h2.some((e5) => t3.includes(e5)), g2 = h2.some((e5) => o2 === e5), v2 = i2(p2, m2, g2, n2.classes.inline), y2 = { "data-status": p2 ? "closed" : "open", "data-status-all": f2 ? "closed" : "open", "data-state": r2(m2, g2), "data-type": "inline", class: v2 }, D2 = a.NZ.inline(s4, s4 + e4.nodeSize, y2);
        l2.push(D2);
      }), a.zF.create(e3, [...l2]);
    }
    return new o.k_({ key: new o.hs(`${t2}__classes`), state: { init: (e3, { doc: t3 }) => ({ decorations: s2(t3, [], void 0), hovered: [], selectedThreadId: void 0 }), apply(e3, t3) {
      let n3 = e3.docChanged || e3.getMeta("threadUpdate");
      if (void 0 !== e3.getMeta("threadMouseOver") && (e3.getMeta("threadMouseOver").forEach((e4) => {
        t3.hovered.includes(e4) || t3.hovered.push(e4);
      }), n3 = true), void 0 !== e3.getMeta("threadMouseOut")) {
        let r3 = e3.getMeta("threadMouseOut");
        null === r3 ? t3.hovered = [] : t3.hovered = t3.hovered.filter((e4) => !r3.includes(e4)), n3 = true;
      }
      if (void 0 !== e3.getMeta("threadSelect")) {
        let r3 = false !== e3.getMeta("threadSelect") ? e3.getMeta("threadSelect") || t3.selectedThreadId : void 0;
        t3.selectedThreadId = r3, n3 = true;
      }
      return n3 ? { decorations: s2(e3.doc, t3.hovered, t3.selectedThreadId), hovered: t3.hovered, selectedThreadId: t3.selectedThreadId } : t3;
    } }, props: { decorations(e3) {
      var t3;
      return null == (t3 = this.getState(e3)) ? void 0 : t3.decorations;
    }, handleDOMEvents: { mouseover(t3, n3) {
      let { target: r3 } = n3;
      if (!r3) return;
      let i3 = r3.closest("[data-thread-id]");
      if (!i3) return;
      let o2 = u(i3, e2.view.dom);
      o2.length > 0 && t3.dispatch(t3.state.tr.setMeta("threadMouseOver", o2));
    }, mouseout(t3, n3) {
      let { target: r3 } = n3;
      if (!r3) return;
      let i3 = r3.closest("[data-thread-id]");
      if (!i3) return;
      let o2 = u(i3, e2.view.dom);
      o2.length > 0 && t3.dispatch(t3.state.tr.setMeta("threadMouseOut", o2));
    } }, handleClick(t3, r3) {
      if (r3 > t3.state.doc.content.size || r3 < 0) return;
      let i3 = Math.max(0, r3 - 1), o2 = Math.min(t3.state.doc.content.size - 1, r3 + 1), s3 = t3.state.doc.nodeAt(r3) || t3.state.doc.nodeAt(i3) || t3.state.doc.nodeAt(o2), a2 = (function(e3, t4, n3) {
        let r4 = e3.state.doc.resolve(t4), i4 = null, o3 = r4.depth;
        for (; o3 > 0; ) {
          let e4 = r4.node(o3);
          if (e4.type.name === n3) {
            i4 = e4;
            break;
          }
          o3 -= 1;
        }
        return i4;
      })(e2, r3, n2.blockThreadTypeName);
      if (!s3) return void t3.dispatch(t3.state.tr.setMeta("threadSelect", void 0));
      let l2 = s3.marks.some((e3) => e3.type.name === n2.inlineThreadTypeName), u2 = t3.state.doc.resolve(r3), c2 = s3.type.name === n2.blockThreadTypeName || u2.parent.type.name === n2.blockThreadTypeName;
      if (!l2 && !c2 && !a2) {
        n2.onClickThread && n2.onClickThread(null);
        return;
      }
      let d2 = a2 || u2.parent, h2 = (l2 ? s3.marks.filter((e3) => e3.type.name === n2.inlineThreadTypeName).map((e3) => e3.attrs["data-thread-id"]) : [s3.attrs["data-thread-id"] || d2.attrs["data-thread-id"]]).at(-1);
      n2.onClickThread && h2 && n2.onClickThread(h2);
    } } });
  }, d = (e2, t2, n2) => new o.k_({ key: new o.hs(`${t2}__paste`), appendTransaction(e3, t3, r2) {
    if (!e3.some((e4) => "paste" === e4.getMeta("uiEvent") || "drop" === e4.getMeta("uiEvent"))) return null;
    let i2 = [], o2 = [];
    if (t3.doc.descendants((e4) => (e4.marks.forEach((e5) => {
      e5.type.name === n2.inlineThreadTypeName && i2.push(e5);
    }), e4.type.name === n2.blockThreadTypeName && o2.push(e4), true)), !i2.length && !o2.length) return null;
    let s2 = r2.tr, a2 = [], l2 = [];
    return r2.doc.descendants((e4) => (e4.marks.forEach((e5) => {
      e5.type.name === n2.inlineThreadTypeName && a2.push(e5);
    }), e4.type.name === n2.blockThreadTypeName && l2.push(e4), true)), a2.length || l2.length ? (r2.doc.descendants((e4, t4) => {
      e4.marks.forEach((r3) => {
        var o3;
        if (r3.type.name !== n2.inlineThreadTypeName) return;
        let l3 = null == (o3 = n2.provider) ? void 0 : o3.getThreads().some((e5) => e5.id === r3.attrs["data-thread-id"]), u2 = !!i2.find((e5) => {
          var t5, n3;
          return (null == (t5 = e5.attrs["data-thread-id"]) ? void 0 : t5.toString()) === (null == (n3 = r3.attrs["data-thread-id"]) ? void 0 : n3.toString());
        }), c2 = a2.filter((e5) => {
          var t5, n3;
          return (null == (t5 = e5.attrs["data-thread-id"]) ? void 0 : t5.toString()) === (null == (n3 = r3.attrs["data-thread-id"]) ? void 0 : n3.toString());
        }).length > 1;
        (u2 && c2 && !i2.find((e5) => e5 === r3) || !l3) && (s2 = s2.removeMark(t4, t4 + e4.nodeSize, r3.type));
      });
    }), s2) : null;
  } }), h = (e2) => {
    let { blockThreads: t2, editor: n2, inlineThreads: r2, threads: i2 } = e2, o2 = false, { tr: s2 } = n2.state;
    t2.forEach(({ pos: e3, node: t3 }) => {
      let n3 = t3.attrs["data-thread-id"];
      if (i2.find((e4) => e4.id === n3)) return;
      o2 = true;
      let r3 = (s2 = s2.setMeta("addToHistory", false)).doc.resolve(s2.mapping.map(e3 + 1)), a2 = s2.doc.resolve(s2.mapping.map(e3) + t3.nodeSize - 1), l2 = r3.blockRange(a2);
      l2 && (s2 = s2.lift(l2, a2.depth - 1));
    }), r2.forEach(({ pos: e3, node: t3, mark: n3 }) => {
      let r3 = n3.attrs["data-thread-id"];
      i2.find((e4) => e4.id === r3) || (o2 = true, s2 = (s2 = s2.setMeta("addToHistory", false)).removeMark(e3, e3 + t3.nodeSize, n3.type));
    }), o2 && n2.view.dispatch(s2);
  }, p = (e2) => {
    let { blockThreads: t2, inlineThreads: n2, provider: r2, threads: i2, deletedThreads: o2 } = e2, s2 = [];
    t2.forEach(({ id: e3 }) => {
      s2.push(e3);
    }), n2.forEach(({ id: e3 }) => {
      s2.push(e3);
    });
    let a2 = o2.filter((e3) => s2.includes(e3.id)), l2 = i2.filter((e3) => {
      let t3 = s2.includes(e3.id), n3 = a2.includes(e3);
      return !t3 && !n3;
    });
    a2.forEach((e3) => {
      r2.restoreThread(e3.id);
    }), l2.forEach((e3) => {
      r2.deleteThread(e3.id);
    });
  }, f = (e2, { blockTypeName: t2 = "blockThread", markTypeName: n2 = "inlineThread" }) => {
    let r2 = [];
    return e2.state.doc.descendants((e3, i2) => {
      let o2 = e3.marks.some((e4) => e4.type.name === n2);
      if (!(e3.type.name !== t2 && !o2)) {
        if (e3.attrs["data-thread-id"]) {
          let t3 = e3.attrs["data-thread-id"];
          r2.push({ pos: i2, thread: t3, node: e3 });
          return;
        }
        o2 && e3.marks.forEach((t3) => {
          if (t3.type.name === n2) {
            let n3 = t3.attrs["data-thread-id"];
            r2.push({ pos: i2, thread: n3, node: e3, mark: t3 });
          }
        });
      }
    }), r2;
  }, m = (e2, t2) => {
    e2.commands.setMeta("threadMouseOut", null != t2 ? t2 : null);
  }, g = (e2, t2) => {
    e2.commands.setMeta("threadMouseOver", t2);
  }, v = (e2) => {
    let { provider: t2, callback: n2, getThreadsOptions: r2 } = e2, i2 = () => {
      n2(t2.getThreads(r2));
    };
    return i2(), t2.on("synced", i2), t2.watchThreads(i2), () => {
      t2.off("synced", i2), t2.unwatchThreads(i2);
    };
  }, y = r.YY.create({ name: "comments", onTransaction() {
    this.options.provider && this.options.provider.isSynced && this.options.provider.synced && (this.storage.debounceTimer && clearTimeout(this.storage.debounceTimer), this.storage.debounceTimer = window.setTimeout(() => {
      var e2, t2;
      let n2 = this.editor;
      if (!this.options.provider) return;
      let r2 = f(n2, { blockTypeName: this.options.blockThreadTypeName, markTypeName: this.options.inlineThreadTypeName }), i2 = r2.filter((e3) => !e3.mark).map((e3) => ({ pos: e3.pos, node: e3.node, id: e3.thread })), o2 = r2.filter((e3) => void 0 !== e3.mark).map((e3) => ({ pos: e3.pos, node: e3.node, mark: e3.mark, id: e3.thread })), s2 = (null == (e2 = this.options.provider) ? void 0 : e2.getThreads({ types: ["unarchived"] })) || [], a2 = (null == (t2 = this.options.provider) ? void 0 : t2.getThreads({ types: ["archived"] })) || [];
      this.options.deleteUnreferencedThreads && p({ provider: this.options.provider, blockThreads: i2, inlineThreads: o2, threads: s2, deletedThreads: a2 }), h({ blockThreads: i2, inlineThreads: o2, blockThreadTypeName: this.options.blockThreadTypeName, editor: n2, threads: [...s2, ...a2] });
    }, 350));
  }, addOptions: () => ({ provider: null, blockThreadTypeName: "blockThread", inlineThreadTypeName: "inlineThread", onClickThread: void 0, deleteUnreferencedThreads: true, classes: { block: "tiptap-thread--block", hover: "tiptap-thread--hovered", inline: "tiptap-thread--inline", resolved: "tiptap-thread--resolved", selected: "tiptap-thread--selected", thread: "tiptap-thread", unresolved: "tiptap-thread--unresolved" } }), addStorage: () => ({ focusedThreads: [], debounceTimer: void 0 }), addCommands() {
    return { setThread: ({ content: e2, data: t2, commentData: n2 }) => ({ chain: r2, state: i2 }) => {
      if (null === this.options.provider) return false;
      let { selection: s2 } = i2, a2 = s2 instanceof o.nh, l2 = this.options.provider.createThread({ data: t2 });
      if (!l2) return false;
      if (this.options.provider.addComment(l2.id, { content: e2, data: n2 }), a2) return r2().setNodeSelection(s2.from).wrapIn(this.options.blockThreadTypeName, { "data-thread-id": l2.id }).run(), true;
      if (this.options.useLegacyWrapping) {
        console.warn("useLegacyWrapping is deprecated and will be removed in the future. Please update your code.");
        let e3 = 0;
        i2.doc.nodesBetween(s2.from, s2.to, (t4, n4) => {
          let r3 = i2.doc.resolve(n4 + 1);
          t4.isText || t4.isInline || !(r3.depth >= s2.$from.depth) || (e3 += 1);
        });
        let t3 = s2.$from.start(), n3 = s2.$to.end(), o2 = this.editor.can().chain().setTextSelection({ from: t3, to: n3 }).wrapIn(this.options.blockThreadTypeName, { "data-thread-id": l2.id }).setTextSelection(n3).run();
        if (e3 > 1 && o2) return r2().setTextSelection({ from: t3, to: n3 }).wrapIn(this.options.blockThreadTypeName, { "data-thread-id": l2.id }).setTextSelection(n3).run(), true;
      } else i2.doc.nodesBetween(s2.from, s2.to, (e3, t3) => {
        e3.type.isBlock && !e3.isTextblock && 0 === e3.childCount && r2().command((n3) => {
          let { state: r3, dispatch: o2 } = n3, s3 = r3.schema.nodes[this.options.blockThreadTypeName];
          if (!s3) return false;
          let a3 = s3.create({ "data-thread-id": l2.id }, e3);
          return i2.tr.replaceWith(t3, t3 + 1, a3), o2 && o2(i2.tr), true;
        });
      });
      return r2().focus().setMark(this.options.inlineThreadTypeName, { "data-thread-id": l2.id }).run(), true;
    }, removeThread: (e2 = {}) => ({ tr: t2, state: n2 }) => {
      var r2;
      let { selection: o2 } = n2, { id: a2 } = e2, l2 = a2;
      if (!l2) {
        let e3 = o2.$from.marksAcross(o2.$to);
        null == e3 || e3.forEach((e4) => {
          e4.type.name !== this.options.inlineThreadTypeName || l2 || (l2 = e4.attrs["data-thread-id"]);
        }), l2 || n2.doc.nodesBetween(o2.from, o2.to, (e4) => (e4.type.name !== this.options.blockThreadTypeName || l2 || (l2 = e4.attrs["data-thread-id"]), true));
      }
      if (!l2) return false;
      let u2 = [], c2 = [];
      return n2.doc.descendants((e3, t3) => {
        e3.type.name === this.options.blockThreadTypeName && e3.attrs["data-thread-id"] === l2 && c2.push({ node: e3, from: t3, to: t3 + e3.nodeSize }), e3.marks.forEach((n3) => {
          n3.type.name === this.options.inlineThreadTypeName && n3.attrs["data-thread-id"] === l2 && u2.push({ node: e3, mark: n3, from: t3, to: t3 + e3.nodeSize });
        });
      }), u2.forEach((e3) => {
        let r3 = t2.mapping.map(e3.from), i2 = t2.mapping.map(e3.to), o3 = e3.mark.removeFromSet(e3.node.marks);
        t2.removeMark(r3, i2, n2.schema.marks[this.options.inlineThreadTypeName]), o3.forEach((e4) => {
          t2.addMark(r3, i2, e4);
        });
      }), c2.forEach((e3) => {
        let n3 = t2.mapping.map(e3.from), r3 = t2.mapping.map(e3.to);
        t2.doc.nodesBetween(n3, r3, (e4, n4) => {
          if (e4.type.name === this.options.blockThreadTypeName && e4.attrs["data-thread-id"] === l2) {
            let r4 = t2.doc.resolve(t2.mapping.map(n4 + 1)), o3 = t2.doc.resolve(t2.mapping.map(n4 + e4.nodeSize - 1)), a3 = new i.u$(r4, o3, r4.depth), l3 = (0, s.jP)(a3);
            if (null === l3 || r4.node().type.name !== this.options.blockThreadTypeName) return false;
            t2.lift(a3, l3);
          }
        });
      }), e2.deleteThread && (null == (r2 = this.options.provider) || r2.deleteThread(l2)), true;
    }, selectThread: ({ id: e2 = null, selectAround: t2 = false, focus: n2 = true, scrollIntoView: r2 = false, updateSelection: i2 = true }) => ({ chain: o2, state: s2 }) => {
      let a2 = { node: null, from: 0, to: 0 }, l2 = { node: null, from: 0, to: 0 }, u2 = o2();
      return e2 && u2.setMeta("threadSelect", e2), i2 ? (s2.doc.descendants((t3, n3) => {
        l2.node || (t3.type.name === this.options.blockThreadTypeName && t3.attrs["data-thread-id"] === e2 && (l2 = { node: t3, from: n3, to: n3 + t3.nodeSize }), !a2.node && t3.marks.some((t4) => t4.type.name === this.options.inlineThreadTypeName && t4.attrs["data-thread-id"] === e2) && (a2 = { node: t3, from: n3, to: n3 + t3.nodeSize }));
      }), l2.node ? (t2 ? (u2.setTextSelection({ from: l2.from, to: l2.to }), r2 && !n2 && u2.scrollIntoView(), n2 && u2.focus(void 0, { scrollIntoView: r2 })) : (r2 && !n2 && u2.setTextSelection(l2.from).scrollIntoView(), n2 && u2.focus(l2.from, { scrollIntoView: r2 })), u2.run()) : !!a2.node && (t2 ? (u2.setTextSelection(a2.from), r2 && !n2 && u2.scrollIntoView(), n2 && u2.focus(void 0, { scrollIntoView: r2 })) : (r2 && !n2 && u2.setTextSelection(a2.from).scrollIntoView(), n2 && u2.focus(a2.from, { scrollIntoView: r2 })), u2.run())) : u2.run();
    }, unselectThread: () => ({ tr: e2 }) => (e2.setMeta("threadSelect", false), true), updateThread: (e2) => () => {
      let { id: t2, data: n2 } = e2;
      return !!this.options.provider && !!t2 && !!n2 && (this.options.provider.updateThread(t2, { data: n2 }), true);
    }, createComment: (e2) => () => {
      let { threadId: t2, content: n2, data: r2 } = e2;
      return !!this.options.provider && !!t2 && !!n2 && (this.options.provider.addComment(t2, { content: n2, data: r2 }), true);
    }, updateComment: (e2) => () => {
      let { id: t2, threadId: n2, content: r2, data: i2 } = e2;
      return !!this.options.provider && !!n2 && !!t2 && (!!r2 || !!i2) && (this.options.provider.updateComment(n2, t2, { content: r2, data: i2 }), true);
    }, removeComment: (e2) => () => {
      let { threadId: t2, id: n2 } = e2;
      return !!this.options.provider && !!t2 && !!n2 && (this.options.provider.deleteComment(t2, n2, { deleteContent: e2.deleteContent, deleteThread: e2.deleteThread }), true);
    }, resolveThread: (e2) => ({ tr: t2 }) => {
      let { id: n2 } = e2;
      if (!this.options.provider || !n2) return false;
      let r2 = (/* @__PURE__ */ new Date()).toISOString();
      return this.options.provider.updateThread(n2, { resolvedAt: r2 }), t2.setMeta("threadUpdate", n2), true;
    }, unresolveThread: (e2) => ({ tr: t2 }) => {
      let { id: n2 } = e2;
      return !!this.options.provider && !!n2 && (this.options.provider.updateThread(n2, { resolvedAt: null }), t2.setMeta("threadUpdate", n2), true);
    } };
  }, onSelectionUpdate() {
    let { from: e2 } = this.editor.state.selection, t2 = /* @__PURE__ */ new Set();
    this.editor.state.doc.nodesBetween(e2, Math.min(e2 + 1, this.editor.state.doc.nodeSize - 2), (e3) => (e3.type.name === this.options.blockThreadTypeName && t2.add(e3.attrs["data-thread-id"]), e3.marks.forEach((e4) => {
      e4.type.name === this.options.inlineThreadTypeName && t2.add(e4.attrs["data-thread-id"]);
    }), true)), this.storage.focusedThreads = Array.from(t2);
  }, addProseMirrorPlugins() {
    return [d(this.editor, this.name, this.options), c(this.editor, this.name, this.options)];
  } }), D = r.CU.create({ name: "inlineThread", excludes: "", inclusive: false, keepOnSplit: true, addAttributes: () => ({ "data-thread-id": { default: "" } }), parseHTML: () => [{ tag: "span[data-inline-thread]" }], renderHTML: ({ HTMLAttributes: e2 }) => ["span", { ...e2, "data-inline-thread": "" }, 0] }), b = r.YY.create({ name: "threadsKit", addExtensions() {
    let e2 = [y.configure(this.options)];
    return e2.push(this.options.blockThreadTypeName ? l.extend({ name: this.options.blockThreadTypeName }).configure({ provider: this.options.provider, useLegacyWrapping: this.options.useLegacyWrapping }) : l.configure({ provider: this.options.provider, useLegacyWrapping: this.options.useLegacyWrapping })), e2.push(this.options.inlineThreadTypeName ? D.extend({ name: this.options.inlineThreadTypeName }).configure({ provider: this.options.provider }) : D.configure({ provider: this.options.provider })), e2;
  } }), w = b;
}, 7832: (e, t, n) => {
  n.r(t), n.d(t, { create: () => r, methodUnimplemented: () => i, unexpectedCase: () => o });
  let r = (e2) => Error(e2), i = () => {
    throw r("Method unimplemented");
  }, o = () => {
    throw r("Unexpected case");
  };
}, 7849: (e, t, n) => {
  e.exports = n(46251)("document", "documentElement");
}, 8681: (e, t, n) => {
  var r = n(6350), i = n(64013), o = n(24513);
  e.exports = !r && !i(function() {
    return 7 !== Object.defineProperty(o("div"), "a", { get: function() {
      return 7;
    } }).a;
  });
}, 8912: (e, t, n) => {
  n.d(t, { Ay: () => u, CE: () => h, Hf: () => a, Hh: () => m, Ky: () => p, L7: () => f, PV: () => d, UW: () => c });
  var r = n(16999), i = n(73503), o = n(67861), s = n(53239), a = (0, s.createContext)(void 0), l = (0, o.B0)([r.wf, i.ws], [r.s1, i.aN]), u = l.useContext, c = l.useScopedContext, d = l.useProviderContext, h = l.ContextProvider, p = l.ScopedContextProvider, f = (0, s.createContext)(void 0), m = (0, s.createContext)(false);
}, 9873: (e) => {
  e.exports = function(e2) {
    return null == e2;
  };
}, 10975: (e, t, n) => {
  var r = n(6350), i = n(18461), o = n(22500);
  e.exports = r ? function(e2, t2, n2) {
    return i.f(e2, t2, o(1, n2));
  } : function(e2, t2, n2) {
    return e2[t2] = n2, e2;
  };
}, 11980: (e, t, n) => {
  n.d(t, { Y: () => i });
  var r = n(88406);
  function i(e2 = {}) {
    return (0, r.h)(e2);
  }
}, 12022: (e, t, n) => {
  n.d(t, { z: () => h });
  var r = n(90623), i = n(12071), o = n(52012), s = n(94270), a = { id: null };
  function l(e2, t2) {
    return e2.find((e3) => t2 ? !e3.disabled && e3.id !== t2 : !e3.disabled);
  }
  function u(e2, t2) {
    return e2.filter((e3) => e3.rowId === t2);
  }
  function c(e2) {
    let t2 = [];
    for (let n2 of e2) {
      let e3 = t2.find((e4) => {
        var t3;
        return (null == (t3 = e4[0]) ? void 0 : t3.rowId) === n2.rowId;
      });
      e3 ? e3.push(n2) : t2.push([n2]);
    }
    return t2;
  }
  function d(e2) {
    let t2 = 0;
    for (let { length: n2 } of e2) n2 > t2 && (t2 = n2);
    return t2;
  }
  function h(e2 = {}) {
    var t2;
    let n2 = null == (t2 = e2.store) ? void 0 : t2.getState(), p = (function(e3 = {}) {
      var t3, n3;
      (0, o.UE)(e3, e3.store);
      let r2 = null == (t3 = e3.store) ? void 0 : t3.getState(), a2 = (0, s.Jh)(e3.items, null == r2 ? void 0 : r2.items, e3.defaultItems, []), l2 = new Map(a2.map((e4) => [e4.id, e4])), u2 = { items: a2, renderedItems: (0, s.Jh)(null == r2 ? void 0 : r2.renderedItems, []) }, c2 = null == (n3 = e3.store) ? void 0 : n3.__unstablePrivateStore, d2 = (0, o.y$)({ items: a2, renderedItems: u2.renderedItems }, c2), h2 = (0, o.y$)(u2, e3.store), p2 = (e4) => {
        let t4 = (0, i.gH)(e4, (e5) => e5.element);
        d2.setState("renderedItems", t4), h2.setState("renderedItems", t4);
      };
      (0, o.mj)(h2, () => (0, o.Ts)(d2)), (0, o.mj)(d2, () => (0, o.vA)(d2, ["items"], (e4) => {
        h2.setState("items", e4.items);
      })), (0, o.mj)(d2, () => (0, o.vA)(d2, ["renderedItems"], (e4) => {
        let t4 = true, n4 = requestAnimationFrame(() => {
          let { renderedItems: t5 } = h2.getState();
          e4.renderedItems !== t5 && p2(e4.renderedItems);
        });
        if ("function" != typeof IntersectionObserver) return () => cancelAnimationFrame(n4);
        let r3 = new IntersectionObserver(() => {
          if (t4) {
            t4 = false;
            return;
          }
          cancelAnimationFrame(n4), n4 = requestAnimationFrame(() => p2(e4.renderedItems));
        }, { root: (function(e5) {
          var t5;
          let n5 = e5.find((e6) => !!e6.element), r4 = [...e5].reverse().find((e6) => !!e6.element), o2 = null == (t5 = null == n5 ? void 0 : n5.element) ? void 0 : t5.parentElement;
          for (; o2 && (null == r4 ? void 0 : r4.element); ) {
            let e6 = o2;
            if (r4 && e6.contains(r4.element)) return o2;
            o2 = o2.parentElement;
          }
          return (0, i.YE)(o2).body;
        })(e4.renderedItems) });
        for (let t5 of e4.renderedItems) t5.element && r3.observe(t5.element);
        return () => {
          cancelAnimationFrame(n4), r3.disconnect();
        };
      }));
      let f2 = (e4, t4, n4 = false) => {
        let r3;
        return t4((t5) => {
          let n5 = t5.findIndex(({ id: t6 }) => t6 === e4.id), i2 = t5.slice();
          if (-1 !== n5) {
            let o2 = { ...r3 = t5[n5], ...e4 };
            i2[n5] = o2, l2.set(e4.id, o2);
          } else i2.push(e4), l2.set(e4.id, e4);
          return i2;
        }), () => {
          t4((t5) => {
            if (!r3) return n4 && l2.delete(e4.id), t5.filter(({ id: t6 }) => t6 !== e4.id);
            let i2 = t5.findIndex(({ id: t6 }) => t6 === e4.id);
            if (-1 === i2) return t5;
            let o2 = t5.slice();
            return o2[i2] = r3, l2.set(e4.id, r3), o2;
          });
        };
      }, m2 = (e4) => f2(e4, (e5) => d2.setState("items", e5), true);
      return { ...h2, registerItem: m2, renderItem: (e4) => (0, s.cy)(m2(e4), f2(e4, (e5) => d2.setState("renderedItems", e5))), item: (e4) => {
        if (!e4) return null;
        let t4 = l2.get(e4);
        if (!t4) {
          let { items: n4 } = d2.getState();
          (t4 = n4.find((t5) => t5.id === e4)) && l2.set(e4, t4);
        }
        return t4 || null;
      }, __unstablePrivateStore: d2 };
    })(e2), f = (0, s.Jh)(e2.activeId, null == n2 ? void 0 : n2.activeId, e2.defaultActiveId), m = { ...p.getState(), id: (0, s.Jh)(e2.id, null == n2 ? void 0 : n2.id, `id-${Math.random().toString(36).slice(2, 8)}`), activeId: f, baseElement: (0, s.Jh)(null == n2 ? void 0 : n2.baseElement, null), includesBaseElement: (0, s.Jh)(e2.includesBaseElement, null == n2 ? void 0 : n2.includesBaseElement, null === f), moves: (0, s.Jh)(null == n2 ? void 0 : n2.moves, 0), orientation: (0, s.Jh)(e2.orientation, null == n2 ? void 0 : n2.orientation, "both"), rtl: (0, s.Jh)(e2.rtl, null == n2 ? void 0 : n2.rtl, false), virtualFocus: (0, s.Jh)(e2.virtualFocus, null == n2 ? void 0 : n2.virtualFocus, false), focusLoop: (0, s.Jh)(e2.focusLoop, null == n2 ? void 0 : n2.focusLoop, false), focusWrap: (0, s.Jh)(e2.focusWrap, null == n2 ? void 0 : n2.focusWrap, false), focusShift: (0, s.Jh)(e2.focusShift, null == n2 ? void 0 : n2.focusShift, false) }, g = (0, o.y$)(m, p, e2.store);
    (0, o.mj)(g, () => (0, o.OH)(g, ["renderedItems", "activeId"], (e3) => {
      g.setState("activeId", (t3) => {
        var n3;
        return void 0 !== t3 ? t3 : null == (n3 = l(e3.renderedItems)) ? void 0 : n3.id;
      });
    }));
    let v = (e3 = "next", t3 = {}) => {
      var n3, i2;
      let o2 = g.getState(), { skip: s2 = 0, activeId: h2 = o2.activeId, focusShift: p2 = o2.focusShift, focusLoop: f2 = o2.focusLoop, focusWrap: m2 = o2.focusWrap, includesBaseElement: v2 = o2.includesBaseElement, renderedItems: y = o2.renderedItems, rtl: D = o2.rtl } = t3, b = "up" === e3 || "down" === e3, w = "next" === e3 || "down" === e3, x = b ? (0, r.M9)((function(e4, t4, n4) {
        let r2 = d(e4);
        for (let i3 of e4) for (let e5 = 0; e5 < r2; e5 += 1) {
          let r3 = i3[e5];
          if (!r3 || n4 && r3.disabled) {
            let r4 = 0 === e5 && n4 ? l(i3) : i3[e5 - 1];
            i3[e5] = r4 && t4 !== r4.id && n4 ? r4 : { id: "__EMPTY_ITEM__", disabled: true, rowId: null == r4 ? void 0 : r4.rowId };
          }
        }
        return e4;
      })(c(y), h2, p2 && !s2)) : y;
      if (x = (w ? D && !b : !D || b) ? (0, r.q7)(x) : x, x = b ? (function(e4) {
        let t4 = c(e4), n4 = d(t4), r2 = [];
        for (let e5 = 0; e5 < n4; e5 += 1) for (let n5 of t4) {
          let t5 = n5[e5];
          t5 && r2.push({ ...t5, rowId: t5.rowId ? `${e5}` : void 0 });
        }
        return r2;
      })(x) : x, null == h2) return null == (n3 = l(x)) ? void 0 : n3.id;
      let k = x.find((e4) => e4.id === h2);
      if (!k) return null == (i2 = l(x)) ? void 0 : i2.id;
      let E = x.some((e4) => e4.rowId), S = x.indexOf(k), C = x.slice(S + 1), F = u(C, k.rowId);
      if (s2) {
        let e4 = F.filter((e5) => h2 ? !e5.disabled && e5.id !== h2 : !e5.disabled), t4 = e4.slice(s2)[0] || e4[e4.length - 1];
        return null == t4 ? void 0 : t4.id;
      }
      let A = f2 && (b ? "horizontal" !== f2 : "vertical" !== f2), T = E && m2 && (b ? "horizontal" !== m2 : "vertical" !== m2), O = w ? (!E || b) && A && v2 : !!b && v2;
      if (A) {
        let e4 = l((function(e5, t4, n4 = false) {
          let r2 = e5.findIndex((e6) => e6.id === t4);
          return [...e5.slice(r2 + 1), ...n4 ? [a] : [], ...e5.slice(0, r2)];
        })(T && !O ? x : u(x, k.rowId), h2, O), h2);
        return null == e4 ? void 0 : e4.id;
      }
      if (T) {
        let e4 = l(O ? F : C, h2);
        return O ? (null == e4 ? void 0 : e4.id) || null : null == e4 ? void 0 : e4.id;
      }
      let M = l(F, h2);
      return !M && O ? null : null == M ? void 0 : M.id;
    };
    return { ...p, ...g, setBaseElement: (e3) => g.setState("baseElement", e3), setActiveId: (e3) => g.setState("activeId", e3), move: (e3) => {
      void 0 !== e3 && (g.setState("activeId", e3), g.setState("moves", (e4) => e4 + 1));
    }, first: () => {
      var e3;
      return null == (e3 = l(g.getState().renderedItems)) ? void 0 : e3.id;
    }, last: () => {
      var e3;
      return null == (e3 = l((0, r.q7)(g.getState().renderedItems))) ? void 0 : e3.id;
    }, next: (e3) => (void 0 !== e3 && "number" == typeof e3 && (e3 = { skip: e3 }), v("next", e3)), previous: (e3) => (void 0 !== e3 && "number" == typeof e3 && (e3 = { skip: e3 }), v("previous", e3)), down: (e3) => (void 0 !== e3 && "number" == typeof e3 && (e3 = { skip: e3 }), v("down", e3)), up: (e3) => (void 0 !== e3 && "number" == typeof e3 && (e3 = { skip: e3 }), v("up", e3)) };
  }
}, 12039: (e, t, n) => {
  n.r(t), n.d(t, { Encoder: () => l, IncUintOptRleEncoder: () => Q, IntDiffEncoder: () => q, IntDiffOptRleEncoder: () => G, RleEncoder: () => H, RleIntDiffEncoder: () => W, StringEncoder: () => X, UintOptRleEncoder: () => K, _writeVarStringNative: () => A, _writeVarStringPolyfill: () => T, createEncoder: () => u, encode: () => c, hasContent: () => h, length: () => d, set: () => g, setUint16: () => b, setUint32: () => k, setUint8: () => y, toUint8Array: () => p, verifyLen: () => f, write: () => m, writeAny: () => V, writeBigInt64: () => L, writeBigUint64: () => j, writeBinaryEncoder: () => I, writeFloat32: () => N, writeFloat64: () => $, writeOnDataView: () => _, writeTerminatedString: () => M, writeTerminatedUint8Array: () => R, writeUint16: () => D, writeUint32: () => w, writeUint32BigEndian: () => x, writeUint8: () => v, writeUint8Array: () => B, writeVarInt: () => S, writeVarString: () => O, writeVarUint: () => E, writeVarUint8Array: () => P });
  var r = n(22632), i = n(41307), o = n(45575), s = n(13995), a = n(39039);
  class l {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let u = () => new l(), c = (e2) => {
    let t2 = u();
    return e2(t2), p(t2);
  }, d = (e2) => {
    let t2 = e2.cpos;
    for (let n2 = 0; n2 < e2.bufs.length; n2++) t2 += e2.bufs[n2].length;
    return t2;
  }, h = (e2) => e2.cpos > 0 || e2.bufs.length > 0, p = (e2) => {
    let t2 = new Uint8Array(d(e2)), n2 = 0;
    for (let r2 = 0; r2 < e2.bufs.length; r2++) {
      let i2 = e2.bufs[r2];
      t2.set(i2, n2), n2 += i2.length;
    }
    return t2.set(new Uint8Array(e2.cbuf.buffer, 0, e2.cpos), n2), t2;
  }, f = (e2, t2) => {
    let n2 = e2.cbuf.length;
    n2 - e2.cpos < t2 && (e2.bufs.push(new Uint8Array(e2.cbuf.buffer, 0, e2.cpos)), e2.cbuf = new Uint8Array(2 * r.max(n2, t2)), e2.cpos = 0);
  }, m = (e2, t2) => {
    let n2 = e2.cbuf.length;
    e2.cpos === n2 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(2 * n2), e2.cpos = 0), e2.cbuf[e2.cpos++] = t2;
  }, g = (e2, t2, n2) => {
    let r2 = null;
    for (let n3 = 0; n3 < e2.bufs.length && null === r2; n3++) {
      let i2 = e2.bufs[n3];
      t2 < i2.length ? r2 = i2 : t2 -= i2.length;
    }
    null === r2 && (r2 = e2.cbuf), r2[t2] = n2;
  }, v = m, y = g, D = (e2, t2) => {
    m(e2, t2 & o.BITS8), m(e2, t2 >>> 8 & o.BITS8);
  }, b = (e2, t2, n2) => {
    g(e2, t2, n2 & o.BITS8), g(e2, t2 + 1, n2 >>> 8 & o.BITS8);
  }, w = (e2, t2) => {
    for (let n2 = 0; n2 < 4; n2++) m(e2, t2 & o.BITS8), t2 >>>= 8;
  }, x = (e2, t2) => {
    for (let n2 = 3; n2 >= 0; n2--) m(e2, t2 >>> 8 * n2 & o.BITS8);
  }, k = (e2, t2, n2) => {
    for (let r2 = 0; r2 < 4; r2++) g(e2, t2 + r2, n2 & o.BITS8), n2 >>>= 8;
  }, E = (e2, t2) => {
    for (; t2 > o.BITS7; ) m(e2, o.BIT8 | o.BITS7 & t2), t2 = r.floor(t2 / 128);
    m(e2, o.BITS7 & t2);
  }, S = (e2, t2) => {
    let n2 = r.isNegativeZero(t2);
    for (n2 && (t2 = -t2), m(e2, (t2 > o.BITS6 ? o.BIT8 : 0) | (n2 ? o.BIT7 : 0) | o.BITS6 & t2), t2 = r.floor(t2 / 64); t2 > 0; ) m(e2, (t2 > o.BITS7 ? o.BIT8 : 0) | o.BITS7 & t2), t2 = r.floor(t2 / 128);
  }, C = new Uint8Array(3e4), F = C.length / 3, A = (e2, t2) => {
    if (t2.length < F) {
      let n2 = s.utf8TextEncoder.encodeInto(t2, C).written || 0;
      E(e2, n2);
      for (let t3 = 0; t3 < n2; t3++) m(e2, C[t3]);
    } else P(e2, s.encodeUtf8(t2));
  }, T = (e2, t2) => {
    let n2 = unescape(encodeURIComponent(t2)), r2 = n2.length;
    E(e2, r2);
    for (let t3 = 0; t3 < r2; t3++) m(e2, n2.codePointAt(t3));
  }, O = s.utf8TextEncoder && s.utf8TextEncoder.encodeInto ? A : T, M = (e2, t2) => R(e2, s.encodeUtf8(t2)), R = (e2, t2) => {
    for (let n2 = 0; n2 < t2.length; n2++) {
      let r2 = t2[n2];
      (0 === r2 || 1 === r2) && m(e2, 1), m(e2, t2[n2]);
    }
    m(e2, 0);
  }, I = (e2, t2) => B(e2, p(t2)), B = (e2, t2) => {
    let n2 = e2.cbuf.length, i2 = e2.cpos, o2 = r.min(n2 - i2, t2.length), s2 = t2.length - o2;
    e2.cbuf.set(t2.subarray(0, o2), i2), e2.cpos += o2, s2 > 0 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(r.max(2 * n2, s2)), e2.cbuf.set(t2.subarray(o2)), e2.cpos = s2);
  }, P = (e2, t2) => {
    E(e2, t2.byteLength), B(e2, t2);
  }, _ = (e2, t2) => {
    f(e2, t2);
    let n2 = new DataView(e2.cbuf.buffer, e2.cpos, t2);
    return e2.cpos += t2, n2;
  }, N = (e2, t2) => _(e2, 4).setFloat32(0, t2, false), $ = (e2, t2) => _(e2, 8).setFloat64(0, t2, false), L = (e2, t2) => _(e2, 8).setBigInt64(0, t2, false), j = (e2, t2) => _(e2, 8).setBigUint64(0, t2, false), z = new DataView(new ArrayBuffer(4)), U = (e2) => (z.setFloat32(0, e2), z.getFloat32(0) === e2), V = (e2, t2) => {
    switch (typeof t2) {
      case "string":
        m(e2, 119), O(e2, t2);
        break;
      case "number":
        i.Fq(t2) && r.abs(t2) <= o.BITS31 ? (m(e2, 125), S(e2, t2)) : U(t2) ? (m(e2, 124), N(e2, t2)) : (m(e2, 123), $(e2, t2));
        break;
      case "bigint":
        m(e2, 122), L(e2, t2);
        break;
      case "object":
        if (null === t2) m(e2, 126);
        else if (a.isArray(t2)) {
          m(e2, 117), E(e2, t2.length);
          for (let n2 = 0; n2 < t2.length; n2++) V(e2, t2[n2]);
        } else if (t2 instanceof Uint8Array) m(e2, 116), P(e2, t2);
        else {
          m(e2, 118);
          let n2 = Object.keys(t2);
          E(e2, n2.length);
          for (let r2 = 0; r2 < n2.length; r2++) {
            let i2 = n2[r2];
            O(e2, i2), V(e2, t2[i2]);
          }
        }
        break;
      case "boolean":
        m(e2, t2 ? 120 : 121);
        break;
      default:
        m(e2, 127);
    }
  };
  class H extends l {
    constructor(e2) {
      super(), this.w = e2, this.s = null, this.count = 0;
    }
    write(e2) {
      this.s === e2 ? this.count++ : (this.count > 0 && E(this, this.count - 1), this.count = 1, this.w(this, e2), this.s = e2);
    }
  }
  class q extends l {
    constructor(e2) {
      super(), this.s = e2;
    }
    write(e2) {
      S(this, e2 - this.s), this.s = e2;
    }
  }
  class W extends l {
    constructor(e2) {
      super(), this.s = e2, this.count = 0;
    }
    write(e2) {
      this.s === e2 && this.count > 0 ? this.count++ : (this.count > 0 && E(this, this.count - 1), this.count = 1, S(this, e2 - this.s), this.s = e2);
    }
  }
  let J = (e2) => {
    e2.count > 0 && (S(e2.encoder, 1 === e2.count ? e2.s : -e2.s), e2.count > 1 && E(e2.encoder, e2.count - 2));
  };
  class K {
    constructor() {
      this.encoder = new l(), this.s = 0, this.count = 0;
    }
    write(e2) {
      this.s === e2 ? this.count++ : (J(this), this.count = 1, this.s = e2);
    }
    toUint8Array() {
      return J(this), p(this.encoder);
    }
  }
  class Q {
    constructor() {
      this.encoder = new l(), this.s = 0, this.count = 0;
    }
    write(e2) {
      this.s + this.count === e2 ? this.count++ : (J(this), this.count = 1, this.s = e2);
    }
    toUint8Array() {
      return J(this), p(this.encoder);
    }
  }
  let Z = (e2) => {
    if (e2.count > 0) {
      let t2 = 2 * e2.diff + +(1 !== e2.count);
      S(e2.encoder, t2), e2.count > 1 && E(e2.encoder, e2.count - 2);
    }
  };
  class G {
    constructor() {
      this.encoder = new l(), this.s = 0, this.count = 0, this.diff = 0;
    }
    write(e2) {
      this.diff === e2 - this.s ? (this.s = e2, this.count++) : (Z(this), this.count = 1, this.diff = e2 - this.s, this.s = e2);
    }
    toUint8Array() {
      return Z(this), p(this.encoder);
    }
  }
  class X {
    constructor() {
      this.sarr = [], this.s = "", this.lensE = new K();
    }
    write(e2) {
      this.s += e2, this.s.length > 19 && (this.sarr.push(this.s), this.s = ""), this.lensE.write(e2.length);
    }
    toUint8Array() {
      let e2 = new l();
      return this.sarr.push(this.s), this.s = "", O(e2, this.sarr.join("")), B(e2, this.lensE.toUint8Array()), p(e2);
    }
  }
}, 12059: (e, t, n) => {
  n.d(t, { Bi: () => v, CH: () => x, Cy: () => D, Kp: () => w, O4: () => k, P$: () => A, P1: () => C, SV: () => g, TE: () => S, UQ: () => d, XB: () => m, _q: () => f, hX: () => p, nf: () => h, vO: () => y, w5: () => b, w7: () => E });
  var r, i = n(72028), o = n(12071), s = n(65690), a = n(53239), l = { ...r || (r = n.t(a, 2)) }, u = l.useId, c = (l.useDeferredValue, l.useInsertionEffect), d = o.Sw ? a.useLayoutEffect : a.useEffect;
  function h(e2) {
    let [t2] = (0, a.useState)(e2);
    return t2;
  }
  function p(e2) {
    let t2 = (0, a.useRef)(e2);
    return d(() => {
      t2.current = e2;
    }), t2;
  }
  function f(e2) {
    let t2 = (0, a.useRef)(() => {
      throw Error("Cannot call an event handler while rendering.");
    });
    return c ? c(() => {
      t2.current = e2;
    }) : t2.current = e2, (0, a.useCallback)((...e3) => {
      var n2;
      return null == (n2 = t2.current) ? void 0 : n2.call(t2, ...e3);
    }, []);
  }
  function m(e2) {
    let [t2, n2] = (0, a.useState)(null);
    return d(() => {
      if (null == t2 || !e2) return;
      let n3 = null;
      return e2((e3) => (n3 = e3, t2)), () => {
        e2(n3);
      };
    }, [t2, e2]), [t2, n2];
  }
  function g(...e2) {
    return (0, a.useMemo)(() => {
      if (e2.some(Boolean)) return (t2) => {
        for (let n2 of e2) (0, i.cZ)(n2, t2);
      };
    }, e2);
  }
  function v(e2) {
    if (u) {
      let t3 = u();
      return e2 || t3;
    }
    let [t2, n2] = (0, a.useState)(e2);
    return d(() => {
      if (e2 || t2) return;
      let r2 = Math.random().toString(36).slice(2, 8);
      n2(`id-${r2}`);
    }, [e2, t2]), e2 || t2;
  }
  function y(e2, t2) {
    let n2 = (e3) => {
      if ("string" == typeof e3) return e3;
    }, [r2, i2] = (0, a.useState)(() => n2(t2));
    return d(() => {
      let r3 = e2 && "current" in e2 ? e2.current : e2;
      i2((null == r3 ? void 0 : r3.tagName.toLowerCase()) || n2(t2));
    }, [e2, t2]), r2;
  }
  function D(e2, t2, n2) {
    let r2 = h(n2), [i2, o2] = (0, a.useState)(r2);
    return (0, a.useEffect)(() => {
      let n3 = e2 && "current" in e2 ? e2.current : e2;
      if (!n3) return;
      let i3 = () => {
        let e3 = n3.getAttribute(t2);
        o2(null == e3 ? r2 : e3);
      }, s2 = new MutationObserver(i3);
      return s2.observe(n3, { attributeFilter: [t2] }), i3(), () => s2.disconnect();
    }, [e2, t2, r2]), i2;
  }
  function b(e2, t2) {
    let n2 = (0, a.useRef)(false);
    (0, a.useEffect)(() => {
      if (n2.current) return e2();
      n2.current = true;
    }, t2), (0, a.useEffect)(() => () => {
      n2.current = false;
    }, []);
  }
  function w(e2, t2) {
    let n2 = (0, a.useRef)(false);
    d(() => {
      if (n2.current) return e2();
      n2.current = true;
    }, t2), d(() => () => {
      n2.current = false;
    }, []);
  }
  function x() {
    return (0, a.useReducer)(() => [], []);
  }
  function k(e2) {
    return f("function" == typeof e2 ? e2 : () => e2);
  }
  function E(e2, t2, n2 = []) {
    let r2 = (0, a.useCallback)((n3) => (e2.wrapElement && (n3 = e2.wrapElement(n3)), t2(n3)), [...n2, e2.wrapElement]);
    return { ...e2, wrapElement: r2 };
  }
  function S(e2 = false, t2) {
    let [n2, r2] = (0, a.useState)(null);
    return { portalRef: g(r2, t2), portalNode: n2, domReady: !e2 || n2 };
  }
  function C(e2, t2, n2) {
    let r2 = e2.onLoadedMetadataCapture, i2 = (0, a.useMemo)(() => Object.assign(() => {
    }, { ...r2, [t2]: n2 }), [r2, t2, n2]);
    return [null == r2 ? void 0 : r2[t2], { onLoadedMetadataCapture: i2 }];
  }
  var F = false;
  function A() {
    return (0, a.useEffect)(() => {
      F || ((0, s.dg)("mousemove", R, true), (0, s.dg)("mousedown", I, true), (0, s.dg)("mouseup", I, true), (0, s.dg)("keydown", I, true), (0, s.dg)("scroll", I, true), F = true);
    }, []), f(() => T);
  }
  var T = false, O = 0, M = 0;
  function R(e2) {
    (function(e3) {
      let t2 = e3.movementX || e3.screenX - O, n2 = e3.movementY || e3.screenY - M;
      return O = e3.screenX, M = e3.screenY, t2 || n2 || false;
    })(e2) && (T = true);
  }
  function I() {
    T = false;
  }
}, 12071: (e, t, n) => {
  n.d(t, { Bj: () => h, Bm: () => l, Mk: () => p, Sw: () => r, Tc: () => m, YE: () => i, Zy: () => f, bq: () => function e2(t2, n2 = false) {
    var r2;
    let { activeElement: o2 } = i(t2);
    if (!(null == o2 ? void 0 : o2.nodeName)) return null;
    if (a(o2) && (null == (r2 = o2.contentDocument) ? void 0 : r2.body)) return e2(o2.contentDocument.body, n2);
    if (n2) {
      let e3 = o2.getAttribute("aria-activedescendant");
      if (e3) {
        let t3 = i(o2).getElementById(e3);
        if (t3) return t3;
      }
    }
    return o2;
  }, cn: () => g, eG: () => v, gH: () => y, gR: () => s, mB: () => d, qj: () => function e2(t2) {
    if (!t2) return null;
    let n2 = (e3) => "auto" === e3 || "scroll" === e3;
    if (t2.clientHeight && t2.scrollHeight > t2.clientHeight) {
      let { overflowY: e3 } = getComputedStyle(t2);
      if (n2(e3)) return t2;
    } else if (t2.clientWidth && t2.scrollWidth > t2.clientWidth) {
      let { overflowX: e3 } = getComputedStyle(t2);
      if (n2(e3)) return t2;
    }
    return e2(t2.parentElement) || document.scrollingElement || document.body;
  }, qt: () => a, zN: () => c, zk: () => o });
  var r = (function() {
    var e2;
    return "undefined" != typeof window && !!(null == (e2 = window.document) ? void 0 : e2.createElement);
  })();
  function i(e2) {
    return e2 ? "self" in e2 ? e2.document : e2.ownerDocument || document : document;
  }
  function o(e2) {
    return e2 ? "self" in e2 ? e2.self : i(e2).defaultView || window : self;
  }
  function s(e2, t2) {
    return e2 === t2 || e2.contains(t2);
  }
  function a(e2) {
    return "IFRAME" === e2.tagName;
  }
  function l(e2) {
    let t2 = e2.tagName.toLowerCase();
    return "button" === t2 || "input" === t2 && !!e2.type && -1 !== u.indexOf(e2.type);
  }
  var u = ["button", "color", "file", "image", "reset", "submit"];
  function c(e2) {
    return "function" == typeof e2.checkVisibility ? e2.checkVisibility() : e2.offsetWidth > 0 || e2.offsetHeight > 0 || e2.getClientRects().length > 0;
  }
  function d(e2) {
    try {
      let t2 = e2 instanceof HTMLInputElement && null !== e2.selectionStart, n2 = "TEXTAREA" === e2.tagName;
      return t2 || n2 || false;
    } catch (e3) {
      return false;
    }
  }
  function h(e2) {
    return e2.isContentEditable || d(e2);
  }
  function p(e2) {
    if (d(e2)) return e2.value;
    if (e2.isContentEditable) {
      let t2 = i(e2).createRange();
      return t2.selectNodeContents(e2), t2.toString();
    }
    return "";
  }
  function f(e2) {
    let t2 = 0, n2 = 0;
    if (d(e2)) t2 = e2.selectionStart || 0, n2 = e2.selectionEnd || 0;
    else if (e2.isContentEditable) {
      let r2 = i(e2).getSelection();
      if ((null == r2 ? void 0 : r2.rangeCount) && r2.anchorNode && s(e2, r2.anchorNode) && r2.focusNode && s(e2, r2.focusNode)) {
        let i2 = r2.getRangeAt(0), o2 = i2.cloneRange();
        o2.selectNodeContents(e2), o2.setEnd(i2.startContainer, i2.startOffset), t2 = o2.toString().length, o2.setEnd(i2.endContainer, i2.endOffset), n2 = o2.toString().length;
      }
    }
    return { start: t2, end: n2 };
  }
  function m(e2, t2) {
    let n2 = null == e2 ? void 0 : e2.getAttribute("role");
    return n2 && -1 !== ["dialog", "menu", "listbox", "tree", "grid"].indexOf(n2) ? n2 : t2;
  }
  function g(e2, t2) {
    var n2;
    let r2 = m(e2);
    return r2 && null != (n2 = { menu: "menuitem", listbox: "option", tree: "treeitem" }[r2]) ? n2 : t2;
  }
  function v(e2, ...t2) {
    /text|search|password|tel|url/i.test(e2.type) && e2.setSelectionRange(...t2);
  }
  function y(e2, t2) {
    let n2 = e2.map((e3, t3) => [t3, e3]), r2 = false;
    return (n2.sort(([e3, n3], [i2, o2]) => {
      var s2;
      let a2 = t2(n3), l2 = t2(o2);
      return a2 !== l2 && a2 && l2 ? (s2 = a2, l2.compareDocumentPosition(s2) & Node.DOCUMENT_POSITION_PRECEDING) ? (e3 > i2 && (r2 = true), -1) : (e3 < i2 && (r2 = true), 1) : 0;
    }), r2) ? n2.map(([e3, t3]) => t3) : e2;
  }
}, 12324: (e, t, n) => {
  n.r(t), n.d(t, { createIterator: () => i, iteratorFilter: () => o, iteratorMap: () => s, mapIterator: () => r });
  let r = (e2, t2) => ({ [Symbol.iterator]() {
    return this;
  }, next() {
    let n2 = e2.next();
    return { value: n2.done ? void 0 : t2(n2.value), done: n2.done };
  } }), i = (e2) => ({ [Symbol.iterator]() {
    return this;
  }, next: e2 }), o = (e2, t2) => i(() => {
    let n2;
    do
      n2 = e2.next();
    while (!n2.done && !t2(n2.value));
    return n2;
  }), s = (e2, t2) => i(() => {
    let { done: n2, value: r2 } = e2.next();
    return { done: n2, value: n2 ? void 0 : t2(r2) };
  });
}, 12607: (e, t) => {
  t.f = Object.getOwnPropertySymbols;
}, 12690: (e, t, n) => {
  n.d(t, { D: () => c, e: () => d });
  var r = n(27281), i = n(8912), o = n(67861), s = n(12059), a = n(94270), l = n(53239), u = n(80263), c = (0, o.ab)(function({ store: e2, alwaysVisible: t2, ...n2 }) {
    let o2 = (0, i.UW)(true), c2 = (0, i.Ay)(), d2 = !!(e2 = e2 || c2) && e2 === o2;
    (0, a.V1)(e2, false);
    let h = (0, l.useRef)(null), p = (0, s.Bi)(n2.id), f = e2.useState("mounted"), m = (0, r.dK)(f, n2.hidden, t2), g = m ? { ...n2.style, display: "none" } : n2.style, v = e2.useState((e3) => Array.isArray(e3.selectedValue)), y = (0, s.Cy)(h, "role", n2.role), D = "listbox" === y || "tree" === y || "grid" === y, [b, w] = (0, l.useState)(false), x = e2.useState("contentElement");
    (0, s.UQ)(() => {
      if (!f) return;
      let e3 = h.current;
      if (!e3 || x !== e3) return;
      let t3 = () => {
        w(!!e3.querySelector("[role='listbox']"));
      }, n3 = new MutationObserver(t3);
      return n3.observe(e3, { subtree: true, childList: true, attributeFilter: ["role"] }), t3(), () => n3.disconnect();
    }, [f, x]), b || (n2 = { role: "listbox", "aria-multiselectable": D && v || void 0, ...n2 }), n2 = (0, s.w7)(n2, (t3) => (0, u.jsx)(i.Ky, { value: e2, children: (0, u.jsx)(i.Hf.Provider, { value: y, children: t3 }) }), [e2, y]);
    let k = !p || o2 && d2 ? null : e2.setContentElement;
    return n2 = { id: p, hidden: m, ...n2, ref: (0, s.SV)(k, h, n2.ref), style: g }, (0, a.HR)(n2);
  }), d = (0, o.Rf)(function(e2) {
    let t2 = c(e2);
    return (0, o.n)("div", t2);
  });
}, 12858: (e, t, n) => {
  n.d(t, { ds: () => h });
  var r = n(68102), i = (e2, t2 = 0) => {
    let n2 = [];
    return !e2.children.length || t2 > 20 || Array.from(e2.children).forEach((e3) => {
      "SPAN" === e3.tagName ? n2.push(e3) : e3.children.length && n2.push(...i(e3, t2 + 1));
    }), n2;
  }, o = (e2) => {
    if (!e2.children.length) return;
    let t2 = i(e2);
    t2 && t2.forEach((e3) => {
      var t3, n2;
      let r2 = e3.getAttribute("style"), i2 = null == (n2 = null == (t3 = e3.parentElement) ? void 0 : t3.closest("span")) ? void 0 : n2.getAttribute("style");
      e3.setAttribute("style", `${i2};${r2}`);
    });
  }, s = r.CU.create({ name: "textStyle", priority: 101, addOptions: () => ({ HTMLAttributes: {}, mergeNestedSpanStyles: true }), parseHTML() {
    return [{ tag: "span", consuming: false, getAttrs: (e2) => !!e2.hasAttribute("style") && (this.options.mergeNestedSpanStyles && o(e2), {}) }];
  }, renderHTML({ HTMLAttributes: e2 }) {
    return ["span", (0, r.KV)(this.options.HTMLAttributes, e2), 0];
  }, addCommands() {
    return { toggleTextStyle: (e2) => ({ commands: t2 }) => t2.toggleMark(this.name, e2), removeEmptyTextStyle: () => ({ tr: e2 }) => {
      let { selection: t2 } = e2;
      return e2.doc.nodesBetween(t2.from, t2.to, (t3, n2) => {
        if (t3.isTextblock) return true;
        t3.marks.filter((e3) => e3.type === this.type).some((e3) => Object.values(e3.attrs).some((e4) => !!e4)) || e2.removeMark(n2, n2 + t3.nodeSize, this.type);
      }), true;
    } };
  } }), a = r.YY.create({ name: "backgroundColor", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { backgroundColor: { default: null, parseHTML: (e2) => {
      var t2;
      let n2 = e2.getAttribute("style");
      if (n2) {
        let e3 = n2.split(";").map((e4) => e4.trim()).filter(Boolean);
        for (let t3 = e3.length - 1; t3 >= 0; t3 -= 1) {
          let n3 = e3[t3].split(":");
          if (n3.length >= 2) {
            let e4 = n3[0].trim().toLowerCase(), t4 = n3.slice(1).join(":").trim();
            if ("background-color" === e4) return t4.replace(/['"]+/g, "");
          }
        }
      }
      return null == (t2 = e2.style.backgroundColor) ? void 0 : t2.replace(/['"]+/g, "");
    }, renderHTML: (e2) => e2.backgroundColor ? { style: `background-color: ${e2.backgroundColor}` } : {} } } }];
  }, addCommands: () => ({ setBackgroundColor: (e2) => ({ chain: t2 }) => t2().setMark("textStyle", { backgroundColor: e2 }).run(), unsetBackgroundColor: () => ({ chain: e2 }) => e2().setMark("textStyle", { backgroundColor: null }).removeEmptyTextStyle().run() }) }), l = r.YY.create({ name: "color", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { color: { default: null, parseHTML: (e2) => {
      var t2;
      let n2 = e2.getAttribute("style");
      if (n2) {
        let e3 = n2.split(";").map((e4) => e4.trim()).filter(Boolean);
        for (let t3 = e3.length - 1; t3 >= 0; t3 -= 1) {
          let n3 = e3[t3].split(":");
          if (n3.length >= 2) {
            let e4 = n3[0].trim().toLowerCase(), t4 = n3.slice(1).join(":").trim();
            if ("color" === e4) return t4.replace(/['"]+/g, "");
          }
        }
      }
      return null == (t2 = e2.style.color) ? void 0 : t2.replace(/['"]+/g, "");
    }, renderHTML: (e2) => e2.color ? { style: `color: ${e2.color}` } : {} } } }];
  }, addCommands: () => ({ setColor: (e2) => ({ chain: t2 }) => t2().setMark("textStyle", { color: e2 }).run(), unsetColor: () => ({ chain: e2 }) => e2().setMark("textStyle", { color: null }).removeEmptyTextStyle().run() }) }), u = r.YY.create({ name: "fontFamily", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { fontFamily: { default: null, parseHTML: (e2) => e2.style.fontFamily, renderHTML: (e2) => e2.fontFamily ? { style: `font-family: ${e2.fontFamily}` } : {} } } }];
  }, addCommands: () => ({ setFontFamily: (e2) => ({ chain: t2 }) => t2().setMark("textStyle", { fontFamily: e2 }).run(), unsetFontFamily: () => ({ chain: e2 }) => e2().setMark("textStyle", { fontFamily: null }).removeEmptyTextStyle().run() }) }), c = r.YY.create({ name: "fontSize", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { fontSize: { default: null, parseHTML: (e2) => e2.style.fontSize, renderHTML: (e2) => e2.fontSize ? { style: `font-size: ${e2.fontSize}` } : {} } } }];
  }, addCommands: () => ({ setFontSize: (e2) => ({ chain: t2 }) => t2().setMark("textStyle", { fontSize: e2 }).run(), unsetFontSize: () => ({ chain: e2 }) => e2().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run() }) }), d = r.YY.create({ name: "lineHeight", addOptions: () => ({ types: ["textStyle"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { lineHeight: { default: null, parseHTML: (e2) => e2.style.lineHeight, renderHTML: (e2) => e2.lineHeight ? { style: `line-height: ${e2.lineHeight}` } : {} } } }];
  }, addCommands: () => ({ setLineHeight: (e2) => ({ chain: t2 }) => t2().setMark("textStyle", { lineHeight: e2 }).run(), unsetLineHeight: () => ({ chain: e2 }) => e2().setMark("textStyle", { lineHeight: null }).removeEmptyTextStyle().run() }) }), h = r.YY.create({ name: "textStyleKit", addExtensions() {
    let e2 = [];
    return false !== this.options.backgroundColor && e2.push(a.configure(this.options.backgroundColor)), false !== this.options.color && e2.push(l.configure(this.options.color)), false !== this.options.fontFamily && e2.push(u.configure(this.options.fontFamily)), false !== this.options.fontSize && e2.push(c.configure(this.options.fontSize)), false !== this.options.lineHeight && e2.push(d.configure(this.options.lineHeight)), false !== this.options.textStyle && e2.push(s.configure(this.options.textStyle)), e2;
  } });
}, 13211: (e, t, n) => {
  t.h = void 0;
  let r = n(80263), i = n(53239), o = "undefined" == typeof window, s = !o && (() => {
    try {
      return "ontouchstart" in window || navigator.maxTouchPoints;
    } catch (e2) {
      return false;
    }
  })(), a = !o && (() => {
    try {
      return window.CSS.supports("overflow-anchor: auto");
    } catch (e2) {
      return false;
    }
  })(), l = s && !a, u = { top: "top", bottom: "bottom", clientHeight: "clientHeight", scrollHeight: "scrollHeight", scrollTop: "scrollTop", overflowY: "overflowY", height: "height", minHeight: "minHeight", maxHeight: "maxHeight", marginTop: "marginTop" }, c = { top: "left", bottom: "right", scrollHeight: "scrollWidth", clientHeight: "clientWidth", scrollTop: "scrollLeft", overflowY: "overflowX", minHeight: "minWidth", height: "width", maxHeight: "maxWidth", marginTop: "marginLeft" }, d = (e2, t2, n2 = 1 / 0) => Math.max(Math.min(t2, n2), e2), h = (e2, t2, n2) => Math.ceil(Math.abs(e2 - t2) / n2), p = o ? i.useEffect : i.useLayoutEffect, f = (e2, t2, n2) => {
    let r2 = [];
    for (let i2 = e2; i2 < t2; i2++) r2.push(n2(i2));
    return r2;
  }, m = ({ fromElement: e2, toElement: t2, fromIndex: n2, asc: r2 = true, compare: i2 }) => {
    let o2 = n2, s2 = e2;
    for (; s2 && s2 !== t2; ) {
      if (i2(s2, o2)) return [s2, o2];
      r2 ? (o2++, s2 = s2.nextSibling) : (o2--, s2 = s2.previousSibling);
    }
    return [null, -1];
  }, g = /auto|scroll/gi, v = (e2, t2) => {
    if (!t2 || t2 === document.body || t2 === document.documentElement) return document.documentElement;
    let n2 = window.getComputedStyle(t2);
    return g.test(n2[e2.overflowY]) || g.test(n2.overflow) ? t2 : v(e2, t2.parentNode);
  }, y = (e2, t2, n2 = 0) => ({ padding: 0, margin: 0, border: "none", visibility: "hidden", overflowAnchor: "none", [e2.minHeight]: t2, [e2.height]: t2, [e2.maxHeight]: t2, [e2.marginTop]: n2 });
  t.h = (0, i.forwardRef)(({ items: e2 = [], count: t2, children: n2, viewportRef: o2, itemSize: g2 = 0, itemMargin: D = -1, overscan: b = 1, axis: w = "y", initialIndex: x = -1, initialAlignToTop: k = true, initialOffset: E = 0, initialDelay: S = -1, initialPrerender: C = 0, onViewportIndexesChange: F, overflowAnchor: A = "auto", withCache: T = true, scrollThreshold: O = 0, renderSpacer: M = ({ ref: e3, style: t3 }) => (0, r.jsx)("div", { ref: e3, style: t3 }), indexesShift: R = 0, getItemBoundingClientRect: I = (e3) => e3.getBoundingClientRect() }, B) => {
    let P, _ = "y" === w ? u : c, N = "number" == typeof t2, $ = (N ? t2 : e2.length) - 1, [[L, j], z] = (0, i.useState)(() => [d(0, g2), d(-1, D)]), U = d(0, L + j), V = d(0, Math.ceil(b * U)), [H, q] = (0, i.useState)([x - C, x + C]), W = (0, i.useRef)(null), J = (0, i.useRef)(-1), K = (0, i.useRef)(null), Q = (0, i.useRef)(null), Z = (0, i.useRef)(false), G = (0, i.useRef)(R), X = (0, i.useRef)([]), ee = (0, i.useRef)(x >= 0 ? { index: x, alignToTop: k, offset: E, delay: S, prerender: C } : null), et = (0, i.useRef)(null), en = (0, i.useRef)(0), er = (0, i.useRef)([-1, -1]), ei = (0, i.useRef)(null), [eo, es] = (0, i.useMemo)(() => {
      H[0] = d(0, H[0], $), H[1] = d(H[0], H[1], $);
      let e3 = R - G.current;
      G.current = R;
      let t3 = K.current;
      return t3 && e3 && (H[0] = d(0, H[0] + e3, $), H[1] = d(H[0], H[1] + e3, $), W.current = t3.nextSibling, J.current = H[0], Z.current = true), H;
    }, [R, H, $]), ea = (0, i.useMemo)(() => y(_, (T ? X.current : []).slice(0, eo).reduce((e3, t3) => e3 + (t3 - L), eo * U), en.current), [_, T, eo, U, L]), el = (0, i.useMemo)(() => y(_, (T ? X.current : []).slice(es + 1, $ + 1).reduce((e3, t3) => e3 + (t3 - L), U * ($ - es))), [_, T, es, $, U, L]), eu = (0, i.useMemo)(() => {
      let e3 = null;
      return () => {
        if (o2) return o2.current === document.body ? document.documentElement : o2.current;
        if (e3 && e3.isConnected) return e3;
        let t3 = K.current;
        return t3 ? e3 = v(_, t3.parentNode) : null;
      };
    }, [_, o2]), ec = (0, i.useRef)(() => {
    }), ed = (0, i.useRef)(() => ({ index: -1, offset: 0 }));
    return p(() => {
      ec.current = () => {
        let e3 = eu(), t3 = K.current, n3 = Q.current;
        if (!e3 || !t3 || !n3) return;
        let r2 = t3.nextSibling, i2 = n3.previousSibling, o3 = e3.getBoundingClientRect(), s2 = t3.getBoundingClientRect(), a2 = n3.getBoundingClientRect(), u2 = { [_.top]: e3 === document.documentElement ? 0 : o3[_.top], [_.bottom]: e3 === document.documentElement ? document.documentElement[_.clientHeight] : o3[_.bottom] }, c2 = { [_.top]: u2[_.top] - V, [_.bottom]: u2[_.bottom] + V };
        if (en.current < 0 && s2[_.top] - en.current >= c2[_.top] || en.current > 0 && s2[_.top] >= c2[_.top] || en.current && ee.current) {
          t3.style[_.marginTop] = "0px", e3.style[_.overflowY] = "hidden", e3[_.scrollTop] += -en.current, e3.style[_.overflowY] = "", en.current = 0;
          return;
        }
        if (0 === L || -1 === j) {
          let e4 = 0;
          if (m({ fromElement: r2, toElement: n3, fromIndex: eo, compare: (t5) => (e4 += I(t5)[_.height], false) }), !e4) return;
          let t4 = es - eo + 1;
          z([0 === L ? Math.ceil(e4 / t4) : L, -1 === j ? Math.ceil((a2[_.top] - s2[_.bottom] - e4) / t4) : j]);
          return;
        }
        if (et.current) return;
        if (ee.current) {
          let t4 = d(0, ee.current.index, $);
          if (t4 < eo || t4 > es) return void q([t4 - ee.current.prerender, t4 + ee.current.prerender]);
          let [i3] = m({ fromElement: r2, toElement: n3, fromIndex: eo, compare: (e4, n4) => n4 === t4 });
          if (!i3) return;
          let { alignToTop: o4, offset: s3, delay: a3 } = ee.current;
          ee.current = null;
          let c3 = () => {
            let t5 = I(i3), n4 = o4 ? t5[_.top] - u2[_.top] + s3 : t5[_.bottom] - u2[_.top] - e3[_.clientHeight] + s3;
            e3[_.scrollTop] += n4, et.current = null;
          }, h2 = a3 < 0 && l ? 30 : a3;
          if (h2 > 0) {
            et.current = setTimeout(c3, h2);
            return;
          }
          return void c3();
        }
        if (null === ei.current) ei.current = e3.scrollTop;
        else if (ei.current !== e3.scrollTop) {
          let t4 = Math.abs(e3.scrollTop - ei.current);
          if (ei.current = e3.scrollTop, O > 0 && t4 > O) return;
        }
        let p2 = r2 === n3 ? n3 : r2.nextSibling, f2 = i2 === t3 ? t3 : i2.previousSibling, g3 = Math.ceil((a2[_.top] - s2[_.bottom]) / (es + 1 - eo)), v2 = s2[_.bottom] > c2[_.bottom], y2 = a2[_.top] < c2[_.top], D2 = !v2 && !y2 && s2[_.bottom] > c2[_.top], b2 = !v2 && !y2 && a2[_.top] < c2[_.bottom], w2 = !v2 && !y2 && (f2 === t3 ? s2 : I(f2))[_.bottom] > c2[_.bottom], x2 = !v2 && !y2 && (p2 === n3 ? a2 : I(p2))[_.top] < c2[_.top], k2 = eo, E2 = es;
        if (v2 && (k2 -= h(s2[_.bottom], c2[_.top], g3), E2 -= h(a2[_.top], c2[_.bottom], g3)), y2 && (E2 += h(a2[_.top], c2[_.bottom], g3), k2 += h(s2[_.bottom], c2[_.top], g3)), D2 && (k2 -= h(s2[_.bottom], c2[_.top], g3)), b2 && (E2 += h(a2[_.top], c2[_.bottom], g3)), w2) {
          let [, e4] = m({ fromElement: i2, toElement: t3, fromIndex: es, asc: false, compare: (e5) => I(e5)[_.bottom] <= c2[_.bottom] });
          -1 !== e4 && (E2 = e4 + 1);
        }
        if (x2) {
          let [, e4] = m({ fromElement: r2, toElement: n3, fromIndex: eo, compare: (e5) => I(e5)[_.top] >= c2[_.top] });
          -1 !== e4 && (k2 = e4 - 1);
        }
        if (F) {
          let [, e4] = m({ fromElement: r2, toElement: n3, fromIndex: eo, compare: (e5) => I(e5)[_.bottom] > u2[_.top] });
          -1 === e4 && (e4 = eo);
          let [, o4] = m({ fromElement: i2, toElement: t3, fromIndex: es, asc: false, compare: (e5) => I(e5)[_.top] < u2[_.bottom] });
          -1 === o4 && (o4 = es), (e4 !== er.current[0] || o4 !== er.current[1]) && (er.current = [e4, o4], F(er.current));
        }
        if (k2 = d(0, k2, $), E2 = d(k2, E2, $), k2 !== eo || E2 !== es) {
          if (k2 !== eo) if (eo >= k2) W.current = r2, J.current = eo;
          else {
            let [e4, t4] = m({ fromElement: r2, toElement: n3, fromIndex: eo, compare: (e5, t5) => {
              if (t5 === k2) return true;
              let n4 = I(e5);
              return n4[_.height] !== L && (X.current[t5] = n4[_.height]), false;
            } });
            e4 ? (W.current = e4, J.current = t4) : (W.current = i2, J.current = es);
          }
          q([k2, E2]);
        }
      }, ed.current = () => {
        let e3 = eu(), t3 = K.current, n3 = Q.current, r2 = -1, i2 = 0;
        if (!e3 || !t3 || !n3) return { index: r2, offset: i2 };
        let o3 = t3.nextSibling, s2 = e3.getBoundingClientRect(), a2 = { [_.top]: e3 === document.documentElement ? 0 : s2[_.top], [_.bottom]: e3 === document.documentElement ? document.documentElement[_.clientHeight] : s2[_.bottom] };
        return m({ fromElement: o3, toElement: n3, fromIndex: eo, compare: (e4, t4) => {
          let n4 = I(e4);
          return r2 = t4, i2 = a2[_.top] - n4[_.top], n4[_.bottom] > a2[_.top];
        } }), { index: r2, offset: i2 };
      };
    }), W.current && eu() && K.current && (P = I(W.current)[_.top] - (eu() === document.documentElement ? 0 : eu().getBoundingClientRect()[_.top])), p(() => {
      W.current = null;
      let e3 = J.current, t3 = Z.current;
      J.current = -1, Z.current = false;
      let n3 = eu(), r2 = K.current, i2 = Q.current;
      if (-1 === e3 || !n3 || !r2 || !i2 || void 0 === P || a && "none" !== A && !t3) return;
      let o3 = null;
      if (e3 >= eo && e3 <= es) {
        let [t4] = m({ fromElement: r2.nextSibling, toElement: i2, fromIndex: eo, compare: (t5, n4) => n4 === e3 });
        t4 && (o3 = I(t4)[_.top]);
      } else e3 < eo ? o3 = r2.getBoundingClientRect()[_.top] + (T ? X.current : []).slice(0, e3).reduce((e4, t4) => e4 + (t4 - L), e3 * U) : e3 <= $ && (o3 = i2.getBoundingClientRect()[_.top] + (T ? X.current : []).slice(es + 1, e3).reduce((e4, t4) => e4 + (t4 - L), U * (e3 - 1 - es)));
      if (null === o3) return;
      let l2 = o3 - (n3 === document.documentElement ? 0 : n3.getBoundingClientRect()[_.top]) - P;
      if (l2) {
        if (s) {
          en.current -= l2, r2.style[_.marginTop] = `${en.current}px`;
          return;
        }
        n3[_.scrollTop] += l2;
      }
    }, [eo]), p(() => {
      let e3, t3 = () => {
        e3 = requestAnimationFrame(t3), ec.current();
      };
      return t3(), () => {
        cancelAnimationFrame(e3), et.current && clearTimeout(et.current);
      };
    }, []), (0, i.useImperativeHandle)(B, () => ({ scrollToIndex: ({ index: e3 = -1, alignToTop: t3 = true, offset: n3 = 0, delay: r2 = -1, prerender: i2 = 0 }) => {
      ee.current = { index: e3, alignToTop: t3, offset: n3, delay: r2, prerender: i2 }, ec.current();
    }, getScrollPosition: () => ed.current() }), []), (0, r.jsxs)(i.Fragment, { children: [M({ ref: K, style: ea, type: "top" }), (!!t2 || !!e2.length) && f(eo, es + 1, N ? n2 : (t3) => n2(e2[t3], t3, e2)), M({ ref: Q, style: el, type: "bottom" })] });
  });
}, 13238: (e, t, n) => {
  n.d(t, { d3: () => eX, UK: () => M });
  let r = Math.floor, i = (e2, t2) => e2 < t2 ? e2 : t2, o = (e2, t2) => e2 > t2 ? e2 : t2, s = Number.MAX_SAFE_INTEGER, a = "undefined" != typeof TextEncoder ? new TextEncoder() : null, l = a ? (e2) => a.encode(e2) : (e2) => {
    let t2 = unescape(encodeURIComponent(e2)), n2 = t2.length, r2 = new Uint8Array(n2);
    for (let e3 = 0; e3 < n2; e3++) r2[e3] = t2.codePointAt(e3);
    return r2;
  }, u = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  u && 1 === u.decode(new Uint8Array()).length && (u = null);
  let c = (e2, t2) => {
    let n2 = e2.cbuf.length;
    e2.cpos === n2 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(2 * n2), e2.cpos = 0), e2.cbuf[e2.cpos++] = t2;
  }, d = (e2, t2) => {
    for (; t2 > 127; ) c(e2, 128 | 127 & t2), t2 = r(t2 / 128);
    c(e2, 127 & t2);
  }, h = new Uint8Array(3e4), p = h.length / 3, f = a && a.encodeInto ? (e2, t2) => {
    if (t2.length < p) {
      let n2 = a.encodeInto(t2, h).written || 0;
      d(e2, n2);
      for (let t3 = 0; t3 < n2; t3++) c(e2, h[t3]);
    } else g(e2, l(t2));
  } : (e2, t2) => {
    let n2 = unescape(encodeURIComponent(t2)), r2 = n2.length;
    d(e2, r2);
    for (let t3 = 0; t3 < r2; t3++) c(e2, n2.codePointAt(t3));
  }, m = (e2, t2) => {
    let n2 = e2.cbuf.length, r2 = e2.cpos, s2 = i(n2 - r2, t2.length), a2 = t2.length - s2;
    e2.cbuf.set(t2.subarray(0, s2), r2), e2.cpos += s2, a2 > 0 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(o(2 * n2, a2)), e2.cbuf.set(t2.subarray(s2)), e2.cpos = a2);
  }, g = (e2, t2) => {
    d(e2, t2.byteLength), m(e2, t2);
  }, v = (e2) => Error(e2), y = v("Unexpected end of array"), D = v("Integer out of Range"), b = (e2, t2) => {
    let n2 = new Uint8Array(e2.arr.buffer, e2.pos + e2.arr.byteOffset, t2);
    return e2.pos += t2, n2;
  }, w = (e2) => b(e2, k(e2)), x = (e2) => e2.arr[e2.pos++], k = (e2) => {
    let t2 = 0, n2 = 1, r2 = e2.arr.length;
    for (; e2.pos < r2; ) {
      let r3 = e2.arr[e2.pos++];
      if (t2 += (127 & r3) * n2, n2 *= 128, r3 < 128) return t2;
      if (t2 > s) throw D;
    }
    throw y;
  }, E = u ? (e2) => u.decode(w(e2)) : (e2) => {
    let t2 = k(e2);
    if (0 === t2) return "";
    {
      let n2 = String.fromCodePoint(x(e2));
      if (--t2 < 100) for (; t2--; ) n2 += String.fromCodePoint(x(e2));
      else for (; t2 > 0; ) {
        let r2 = t2 < 1e4 ? t2 : 1e4, i2 = e2.arr.subarray(e2.pos, e2.pos + r2);
        e2.pos += r2, n2 += String.fromCodePoint.apply(null, i2), t2 -= r2;
      }
      return decodeURIComponent(escape(n2));
    }
  };
  !(function(e2) {
    e2[e2.Token = 0] = "Token", e2[e2.PermissionDenied = 1] = "PermissionDenied", e2[e2.Authenticated = 2] = "Authenticated";
  })(A || (A = {}));
  let S = (e2, t2) => {
    d(e2, A.Token), f(e2, t2);
  }, C = (e2, t2, n2, r2) => {
    switch (k(e2)) {
      case A.Token:
        t2();
        break;
      case A.PermissionDenied:
        n2(E(e2));
        break;
      case A.Authenticated:
        r2(E(e2));
    }
  }, F = (e2) => Array.from(e2.entries()).map(([e3, t2]) => ({ clientId: e3, ...t2 }));
  !(function(e2) {
    e2[e2.Connecting = 0] = "Connecting", e2[e2.Open = 1] = "Open", e2[e2.Closing = 2] = "Closing", e2[e2.Closed = 3] = "Closed";
  })(T || (T = {}));
  var A, T, O, M, R = n(39231);
  async function I(e2) {
    return new Promise((t2) => setTimeout(t2, e2));
  }
  function B(e2, t2) {
    let n2 = t2.delay;
    if (0 === n2) return 0;
    if (t2.factor && (n2 *= Math.pow(t2.factor, e2.attemptNum - 1), 0 !== t2.maxDelay && (n2 = Math.min(n2, t2.maxDelay))), t2.jitter) {
      let e3 = Math.ceil(t2.minDelay);
      n2 = Math.floor(Math.random() * (Math.floor(n2) - e3 + 1)) + e3;
    }
    return Math.round(n2);
  }
  async function P(e2, t2) {
    var n2;
    let r2 = ((n2 = t2) || (n2 = {}), { delay: void 0 === n2.delay ? 200 : n2.delay, initialDelay: void 0 === n2.initialDelay ? 0 : n2.initialDelay, minDelay: void 0 === n2.minDelay ? 0 : n2.minDelay, maxDelay: void 0 === n2.maxDelay ? 0 : n2.maxDelay, factor: void 0 === n2.factor ? 0 : n2.factor, maxAttempts: void 0 === n2.maxAttempts ? 3 : n2.maxAttempts, timeout: void 0 === n2.timeout ? 0 : n2.timeout, jitter: true === n2.jitter, initialJitter: true === n2.initialJitter, handleError: void 0 === n2.handleError ? null : n2.handleError, handleTimeout: void 0 === n2.handleTimeout ? null : n2.handleTimeout, beforeAttempt: void 0 === n2.beforeAttempt ? null : n2.beforeAttempt, calculateDelay: void 0 === n2.calculateDelay ? null : n2.calculateDelay });
    for (let e3 of ["delay", "initialDelay", "minDelay", "maxDelay", "maxAttempts", "timeout"]) {
      let t3 = r2[e3];
      if (!Number.isInteger(t3) || t3 < 0) throw Error(`Value for ${e3} must be an integer greater than or equal to 0`);
    }
    if (r2.factor.constructor !== Number || r2.factor < 0) throw Error("Value for factor must be a number greater than or equal to 0");
    if (r2.delay < r2.minDelay) throw Error(`delay cannot be less than minDelay (delay: ${r2.delay}, minDelay: ${r2.minDelay}`);
    let i2 = { attemptNum: 0, attemptsRemaining: r2.maxAttempts ? r2.maxAttempts : -1, aborted: false, abort() {
      i2.aborted = true;
    } }, o2 = r2.calculateDelay || B;
    async function s2() {
      if (r2.beforeAttempt && r2.beforeAttempt(i2, r2), i2.aborted) {
        let e3 = Error("Attempt aborted");
        throw e3.code = "ATTEMPT_ABORTED", e3;
      }
      let t3 = async (e3) => {
        if (r2.handleError && await r2.handleError(e3, i2, r2), i2.aborted || 0 === i2.attemptsRemaining) throw e3;
        i2.attemptNum++;
        let t4 = o2(i2, r2);
        return t4 && await I(t4), s2();
      };
      return (i2.attemptsRemaining > 0 && i2.attemptsRemaining--, r2.timeout) ? new Promise((n3, o3) => {
        let s3 = setTimeout(() => {
          if (r2.handleTimeout) try {
            n3(r2.handleTimeout(i2, r2));
          } catch (e3) {
            o3(e3);
          }
          else {
            let e3 = Error(`Retry timeout (attemptNum: ${i2.attemptNum}, timeout: ${r2.timeout})`);
            e3.code = "ATTEMPT_TIMEOUT", o3(e3);
          }
        }, r2.timeout);
        e2(i2, r2).then((e3) => {
          clearTimeout(s3), n3(e3);
        }).catch((e3) => {
          clearTimeout(s3), t3(e3).then(n3).catch(o3);
        });
      }) : e2(i2, r2).catch(t3);
    }
    let a2 = r2.calculateDelay ? r2.calculateDelay(i2, r2) : r2.initialDelay;
    if (a2 && await I(a2), i2.attemptNum < 1 && r2.initialJitter) {
      let e3 = o2(i2, r2);
      e3 && await I(e3);
    }
    return s2();
  }
  let _ = Math.floor, N = (e2, t2) => e2 < t2 ? e2 : t2, $ = (e2, t2) => e2 > t2 ? e2 : t2, L = Number.MAX_SAFE_INTEGER, j = () => /* @__PURE__ */ new Set(), z = Array.from, U = "undefined" != typeof TextEncoder ? new TextEncoder() : null, V = U ? (e2) => U.encode(e2) : (e2) => {
    let t2 = unescape(encodeURIComponent(e2)), n2 = t2.length, r2 = new Uint8Array(n2);
    for (let e3 = 0; e3 < n2; e3++) r2[e3] = t2.codePointAt(e3);
    return r2;
  }, H = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  H && 1 === H.decode(new Uint8Array()).length && (H = null);
  class q {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let W = () => new q(), J = (e2) => {
    let t2 = e2.cpos;
    for (let n2 = 0; n2 < e2.bufs.length; n2++) t2 += e2.bufs[n2].length;
    return t2;
  }, K = (e2) => {
    let t2 = new Uint8Array(J(e2)), n2 = 0;
    for (let r2 = 0; r2 < e2.bufs.length; r2++) {
      let i2 = e2.bufs[r2];
      t2.set(i2, n2), n2 += i2.length;
    }
    return t2.set(new Uint8Array(e2.cbuf.buffer, 0, e2.cpos), n2), t2;
  }, Q = (e2, t2) => {
    let n2 = e2.cbuf.length;
    e2.cpos === n2 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(2 * n2), e2.cpos = 0), e2.cbuf[e2.cpos++] = t2;
  }, Z = (e2, t2) => {
    for (; t2 > 127; ) Q(e2, 128 | 127 & t2), t2 = _(t2 / 128);
    Q(e2, 127 & t2);
  }, G = new Uint8Array(3e4), X = G.length / 3, ee = U && U.encodeInto ? (e2, t2) => {
    if (t2.length < X) {
      let n2 = U.encodeInto(t2, G).written || 0;
      Z(e2, n2);
      for (let t3 = 0; t3 < n2; t3++) Q(e2, G[t3]);
    } else en(e2, V(t2));
  } : (e2, t2) => {
    let n2 = unescape(encodeURIComponent(t2)), r2 = n2.length;
    Z(e2, r2);
    for (let t3 = 0; t3 < r2; t3++) Q(e2, n2.codePointAt(t3));
  }, et = (e2, t2) => {
    let n2 = e2.cbuf.length, r2 = e2.cpos, i2 = N(n2 - r2, t2.length), o2 = t2.length - i2;
    e2.cbuf.set(t2.subarray(0, i2), r2), e2.cpos += i2, o2 > 0 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array($(2 * n2, o2)), e2.cbuf.set(t2.subarray(i2)), e2.cpos = o2);
  }, en = (e2, t2) => {
    Z(e2, t2.byteLength), et(e2, t2);
  }, er = (e2) => Error(e2), ei = er("Unexpected end of array"), eo = er("Integer out of Range");
  class es {
    constructor(e2) {
      this.arr = e2, this.pos = 0;
    }
  }
  let ea = (e2) => new es(e2), el = (e2, t2) => {
    let n2 = new Uint8Array(e2.arr.buffer, e2.pos + e2.arr.byteOffset, t2);
    return e2.pos += t2, n2;
  }, eu = (e2) => el(e2, ed(e2)), ec = (e2) => e2.arr[e2.pos++], ed = (e2) => {
    let t2 = 0, n2 = 1, r2 = e2.arr.length;
    for (; e2.pos < r2; ) {
      let r3 = e2.arr[e2.pos++];
      if (t2 += (127 & r3) * n2, n2 *= 128, r3 < 128) return t2;
      if (t2 > L) throw eo;
    }
    throw ei;
  }, eh = (e2) => {
    let t2 = e2.arr[e2.pos++], n2 = 63 & t2, r2 = 64, i2 = (64 & t2) > 0 ? -1 : 1;
    if ((128 & t2) == 0) return i2 * n2;
    let o2 = e2.arr.length;
    for (; e2.pos < o2; ) {
      if (n2 += (127 & (t2 = e2.arr[e2.pos++])) * r2, r2 *= 128, t2 < 128) return i2 * n2;
      if (n2 > L) throw eo;
    }
    throw ei;
  }, ep = H ? (e2) => H.decode(eu(e2)) : (e2) => {
    let t2 = ed(e2);
    if (0 === t2) return "";
    {
      let n2 = String.fromCodePoint(ec(e2));
      if (--t2 < 100) for (; t2--; ) n2 += String.fromCodePoint(ec(e2));
      else for (; t2 > 0; ) {
        let r2 = t2 < 1e4 ? t2 : 1e4, i2 = e2.arr.subarray(e2.pos, e2.pos + r2);
        e2.pos += r2, n2 += String.fromCodePoint.apply(null, i2), t2 -= r2;
      }
      return decodeURIComponent(escape(n2));
    }
  }, ef = (e2) => {
    let t2 = e2.pos, n2 = ep(e2);
    return e2.pos = t2, n2;
  }, em = Date.now, eg = () => /* @__PURE__ */ new Map(), ev = (e2, t2, n2) => {
    let r2 = e2.get(t2);
    return void 0 === r2 && e2.set(t2, r2 = n2()), r2;
  };
  class ey {
    constructor() {
      this._observers = eg();
    }
    on(e2, t2) {
      ev(this._observers, e2, j).add(t2);
    }
    once(e2, t2) {
      let n2 = (...r2) => {
        this.off(e2, n2), t2(...r2);
      };
      this.on(e2, n2);
    }
    off(e2, t2) {
      let n2 = this._observers.get(e2);
      void 0 !== n2 && (n2.delete(t2), 0 === n2.size && this._observers.delete(e2));
    }
    emit(e2, t2) {
      return z((this._observers.get(e2) || eg()).values()).forEach((e3) => e3(...t2));
    }
    destroy() {
      this._observers = eg();
    }
  }
  let eD = Object.keys, eb = (e2) => eD(e2).length, ew = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2), ex = (e2, t2) => e2 === t2, ek = (e2, t2) => {
    if (null == e2 || null == t2) return ex(e2, t2);
    if (e2.constructor !== t2.constructor) return false;
    if (e2 === t2) return true;
    switch (e2.constructor) {
      case ArrayBuffer:
        e2 = new Uint8Array(e2), t2 = new Uint8Array(t2);
      case Uint8Array:
        if (e2.byteLength !== t2.byteLength) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (e2[n2] !== t2[n2]) return false;
        break;
      case Set:
        if (e2.size !== t2.size) return false;
        for (let n2 of e2) if (!t2.has(n2)) return false;
        break;
      case Map:
        if (e2.size !== t2.size) return false;
        for (let n2 of e2.keys()) if (!t2.has(n2) || !ek(e2.get(n2), t2.get(n2))) return false;
        break;
      case Object:
        if (eb(e2) !== eb(t2)) return false;
        for (let n2 in e2) if (!ew(e2, n2) || !ek(e2[n2], t2[n2])) return false;
        break;
      case Array:
        if (e2.length !== t2.length) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (!ek(e2[n2], t2[n2])) return false;
        break;
      default:
        return false;
    }
    return true;
  };
  class eE extends ey {
    constructor(e2) {
      super(), this.doc = e2, this.clientID = e2.clientID, this.states = /* @__PURE__ */ new Map(), this.meta = /* @__PURE__ */ new Map(), this._checkInterval = setInterval(() => {
        let e3 = em();
        null !== this.getLocalState() && 15e3 <= e3 - this.meta.get(this.clientID).lastUpdated && this.setLocalState(this.getLocalState());
        let t2 = [];
        this.meta.forEach((n2, r2) => {
          r2 !== this.clientID && 3e4 <= e3 - n2.lastUpdated && this.states.has(r2) && t2.push(r2);
        }), t2.length > 0 && eS(this, t2, "timeout");
      }, _(3e3)), e2.on("destroy", () => {
        this.destroy();
      }), this.setLocalState({});
    }
    destroy() {
      this.emit("destroy", [this]), this.setLocalState(null), super.destroy(), clearInterval(this._checkInterval);
    }
    getLocalState() {
      return this.states.get(this.clientID) || null;
    }
    setLocalState(e2) {
      let t2 = this.clientID, n2 = this.meta.get(t2), r2 = void 0 === n2 ? 0 : n2.clock + 1, i2 = this.states.get(t2);
      null === e2 ? this.states.delete(t2) : this.states.set(t2, e2), this.meta.set(t2, { clock: r2, lastUpdated: em() });
      let o2 = [], s2 = [], a2 = [], l2 = [];
      null === e2 ? l2.push(t2) : null == i2 ? null != e2 && o2.push(t2) : (s2.push(t2), ek(i2, e2) || a2.push(t2)), (o2.length > 0 || a2.length > 0 || l2.length > 0) && this.emit("change", [{ added: o2, updated: a2, removed: l2 }, "local"]), this.emit("update", [{ added: o2, updated: s2, removed: l2 }, "local"]);
    }
    setLocalStateField(e2, t2) {
      let n2 = this.getLocalState();
      null !== n2 && this.setLocalState({ ...n2, [e2]: t2 });
    }
    getStates() {
      return this.states;
    }
  }
  let eS = (e2, t2, n2) => {
    let r2 = [];
    for (let n3 = 0; n3 < t2.length; n3++) {
      let i2 = t2[n3];
      if (e2.states.has(i2)) {
        if (e2.states.delete(i2), i2 === e2.clientID) {
          let t3 = e2.meta.get(i2);
          e2.meta.set(i2, { clock: t3.clock + 1, lastUpdated: em() });
        }
        r2.push(i2);
      }
    }
    r2.length > 0 && (e2.emit("change", [{ added: [], updated: [], removed: r2 }, n2]), e2.emit("update", [{ added: [], updated: [], removed: r2 }, n2]));
  }, eC = (e2, t2, n2 = e2.states) => {
    let r2 = t2.length, i2 = W();
    Z(i2, r2);
    for (let o2 = 0; o2 < r2; o2++) {
      let r3 = t2[o2], s2 = n2.get(r3) || null, a2 = e2.meta.get(r3).clock;
      Z(i2, r3), Z(i2, a2), ee(i2, JSON.stringify(s2));
    }
    return K(i2);
  }, eF = (e2, t2, n2) => {
    let r2 = ea(t2), i2 = em(), o2 = [], s2 = [], a2 = [], l2 = [], u2 = ed(r2);
    for (let t3 = 0; t3 < u2; t3++) {
      let t4 = ed(r2), n3 = ed(r2), u3 = JSON.parse(ep(r2)), c2 = e2.meta.get(t4), d2 = e2.states.get(t4), h2 = void 0 === c2 ? 0 : c2.clock;
      (h2 < n3 || h2 === n3 && null === u3 && e2.states.has(t4)) && (null === u3 ? t4 === e2.clientID && null != e2.getLocalState() ? n3++ : e2.states.delete(t4) : e2.states.set(t4, u3), e2.meta.set(t4, { clock: n3, lastUpdated: i2 }), void 0 === c2 && null !== u3 ? o2.push(t4) : void 0 !== c2 && null === u3 ? l2.push(t4) : null !== u3 && (ek(u3, d2) || a2.push(t4), s2.push(t4)));
    }
    (o2.length > 0 || a2.length > 0 || l2.length > 0) && e2.emit("change", [{ added: o2, updated: a2, removed: l2 }, n2]), (o2.length > 0 || s2.length > 0 || l2.length > 0) && e2.emit("update", [{ added: o2, updated: s2, removed: l2 }, n2]);
  };
  class eA {
    constructor() {
      this.callbacks = {};
    }
    on(e2, t2) {
      return this.callbacks[e2] || (this.callbacks[e2] = []), this.callbacks[e2].push(t2), this;
    }
    emit(e2, ...t2) {
      let n2 = this.callbacks[e2];
      return n2 && n2.forEach((e3) => e3.apply(this, t2)), this;
    }
    off(e2, t2) {
      let n2 = this.callbacks[e2];
      return n2 && (t2 ? this.callbacks[e2] = n2.filter((e3) => e3 !== t2) : delete this.callbacks[e2]), this;
    }
    removeAllListeners() {
      this.callbacks = {};
    }
  }
  class eT {
    constructor(e2) {
      this.data = e2, this.encoder = W(), this.decoder = ea(new Uint8Array(this.data));
    }
    peekVarString() {
      return ef(this.decoder);
    }
    readVarUint() {
      return ed(this.decoder);
    }
    readVarString() {
      return ep(this.decoder);
    }
    readVarUint8Array() {
      return eu(this.decoder);
    }
    writeVarUint(e2) {
      return Z(this.encoder, e2);
    }
    writeVarString(e2) {
      return ee(this.encoder, e2);
    }
    writeVarUint8Array(e2) {
      return en(this.encoder, e2);
    }
    length() {
      return J(this.encoder);
    }
  }
  !(function(e2) {
    e2[e2.Sync = 0] = "Sync", e2[e2.Awareness = 1] = "Awareness", e2[e2.Auth = 2] = "Auth", e2[e2.QueryAwareness = 3] = "QueryAwareness", e2[e2.Stateless = 5] = "Stateless", e2[e2.CLOSE = 7] = "CLOSE", e2[e2.SyncStatus = 8] = "SyncStatus";
  })(O || (O = {})), (function(e2) {
    e2.Connecting = "connecting", e2.Connected = "connected", e2.Disconnected = "disconnected";
  })(M || (M = {}));
  class eO {
    constructor() {
      this.encoder = W();
    }
    get(e2) {
      return e2.encoder;
    }
    toUint8Array() {
      return K(this.encoder);
    }
  }
  class eM extends eO {
    constructor() {
      super(...arguments), this.type = O.CLOSE, this.description = "Ask the server to close the connection";
    }
    get(e2) {
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), this.encoder;
    }
  }
  class eR extends eA {
    constructor(e2) {
      super(), this.messageQueue = [], this.configuration = { url: "", autoConnect: true, preserveTrailingSlash: false, document: void 0, WebSocketPolyfill: void 0, messageReconnectTimeout: 3e4, delay: 1e3, initialDelay: 0, factor: 2, maxAttempts: 0, minDelay: 1e3, maxDelay: 3e4, jitter: true, timeout: 0, onOpen: () => null, onConnect: () => null, onMessage: () => null, onOutgoingMessage: () => null, onStatus: () => null, onDisconnect: () => null, onClose: () => null, onDestroy: () => null, onAwarenessUpdate: () => null, onAwarenessChange: () => null, handleTimeout: null, providerMap: /* @__PURE__ */ new Map() }, this.webSocket = null, this.webSocketHandlers = {}, this.shouldConnect = true, this.status = M.Disconnected, this.lastMessageReceived = 0, this.identifier = 0, this.intervals = { connectionChecker: null }, this.connectionAttempt = null, this.receivedOnOpenPayload = void 0, this.closeTries = 0, this.setConfiguration(e2), this.configuration.WebSocketPolyfill = e2.WebSocketPolyfill ? e2.WebSocketPolyfill : WebSocket, this.on("open", this.configuration.onOpen), this.on("open", this.onOpen.bind(this)), this.on("connect", this.configuration.onConnect), this.on("message", this.configuration.onMessage), this.on("outgoingMessage", this.configuration.onOutgoingMessage), this.on("status", this.configuration.onStatus), this.on("disconnect", this.configuration.onDisconnect), this.on("close", this.configuration.onClose), this.on("destroy", this.configuration.onDestroy), this.on("awarenessUpdate", this.configuration.onAwarenessUpdate), this.on("awarenessChange", this.configuration.onAwarenessChange), this.on("close", this.onClose.bind(this)), this.on("message", this.onMessage.bind(this)), this.intervals.connectionChecker = setInterval(this.checkConnection.bind(this), this.configuration.messageReconnectTimeout / 10), this.shouldConnect && this.connect();
    }
    async onOpen(e2) {
      this.status = M.Connected, this.emit("status", { status: M.Connected }), this.cancelWebsocketRetry = void 0, this.receivedOnOpenPayload = e2;
    }
    attach(e2) {
      this.configuration.providerMap.set(e2.configuration.name, e2), this.status === M.Disconnected && this.shouldConnect && this.connect(), this.receivedOnOpenPayload && this.status === M.Connected && e2.onOpen(this.receivedOnOpenPayload);
    }
    detach(e2) {
      this.configuration.providerMap.has(e2.configuration.name) && (e2.send(eM, { documentName: e2.configuration.name }), this.configuration.providerMap.delete(e2.configuration.name));
    }
    setConfiguration(e2 = {}) {
      this.configuration = { ...this.configuration, ...e2 }, this.configuration.autoConnect || (this.shouldConnect = false);
    }
    async connect() {
      let e2;
      if (this.status === M.Connected) return;
      this.cancelWebsocketRetry && (this.cancelWebsocketRetry(), this.cancelWebsocketRetry = void 0), this.receivedOnOpenPayload = void 0, this.shouldConnect = true;
      let { retryPromise: t2, cancelFunc: n2 } = (e2 = false, { retryPromise: P(this.createWebSocketConnection.bind(this), { delay: this.configuration.delay, initialDelay: this.configuration.initialDelay, factor: this.configuration.factor, maxAttempts: this.configuration.maxAttempts, minDelay: this.configuration.minDelay, maxDelay: this.configuration.maxDelay, jitter: this.configuration.jitter, timeout: this.configuration.timeout, handleTimeout: this.configuration.handleTimeout, beforeAttempt: (t3) => {
        (!this.shouldConnect || e2) && t3.abort();
      } }).catch((e3) => {
        if (e3 && "ATTEMPT_ABORTED" !== e3.code) throw e3;
      }), cancelFunc: () => {
        e2 = true;
      } });
      return this.cancelWebsocketRetry = n2, t2;
    }
    attachWebSocketListeners(e2, t2) {
      let { identifier: n2 } = e2;
      this.webSocketHandlers[n2] = { message: (e3) => this.emit("message", e3), close: (e3) => this.emit("close", { event: e3 }), open: (e3) => this.emit("open", e3), error: (e3) => {
        t2(e3);
      } };
      let r2 = this.webSocketHandlers[e2.identifier];
      Object.keys(r2).forEach((t3) => {
        e2.addEventListener(t3, r2[t3]);
      });
    }
    cleanupWebSocket() {
      if (!this.webSocket) return;
      let { identifier: e2 } = this.webSocket, t2 = this.webSocketHandlers[e2];
      Object.keys(t2).forEach((n2) => {
        var r2;
        null == (r2 = this.webSocket) || r2.removeEventListener(n2, t2[n2]), delete this.webSocketHandlers[e2];
      }), this.webSocket.close(), this.webSocket = null;
    }
    createWebSocketConnection() {
      return new Promise((e2, t2) => {
        this.webSocket && (this.messageQueue = [], this.cleanupWebSocket()), this.lastMessageReceived = 0, this.identifier += 1;
        let n2 = new this.configuration.WebSocketPolyfill(this.url);
        n2.binaryType = "arraybuffer", n2.identifier = this.identifier, this.attachWebSocketListeners(n2, t2), this.webSocket = n2, this.status = M.Connecting, this.emit("status", { status: M.Connecting }), this.connectionAttempt = { resolve: e2, reject: t2 };
      });
    }
    onMessage(e2) {
      var t2;
      this.resolveConnectionAttempt(), this.lastMessageReceived = em();
      let n2 = new eT(e2.data).peekVarString();
      null == (t2 = this.configuration.providerMap.get(n2)) || t2.onMessage(e2);
    }
    resolveConnectionAttempt() {
      this.connectionAttempt && (this.connectionAttempt.resolve(), this.connectionAttempt = null, this.status = M.Connected, this.emit("status", { status: M.Connected }), this.emit("connect"), this.messageQueue.forEach((e2) => this.send(e2)), this.messageQueue = []);
    }
    stopConnectionAttempt() {
      this.connectionAttempt = null;
    }
    rejectConnectionAttempt() {
      var e2;
      null == (e2 = this.connectionAttempt) || e2.reject(), this.connectionAttempt = null;
    }
    checkConnection() {
      var e2;
      this.status === M.Connected && this.lastMessageReceived && (this.configuration.messageReconnectTimeout >= em() - this.lastMessageReceived || (this.closeTries += 1, this.closeTries > 2 ? (this.onClose({ event: { code: 4408, reason: "forced" } }), this.closeTries = 0) : (null == (e2 = this.webSocket) || e2.close(), this.messageQueue = [])));
    }
    get serverUrl() {
      if (this.configuration.preserveTrailingSlash) return this.configuration.url;
      let e2 = this.configuration.url;
      for (; "/" === e2[e2.length - 1]; ) e2 = e2.slice(0, e2.length - 1);
      return e2;
    }
    get url() {
      return this.serverUrl;
    }
    disconnect() {
      if (this.shouldConnect = false, null !== this.webSocket) try {
        this.webSocket.close(), this.messageQueue = [];
      } catch (e2) {
        console.error(e2);
      }
    }
    send(e2) {
      var t2;
      (null == (t2 = this.webSocket) ? void 0 : t2.readyState) === T.Open ? this.webSocket.send(e2) : this.messageQueue.push(e2);
    }
    onClose({ event: e2 }) {
      this.closeTries = 0, this.cleanupWebSocket(), this.connectionAttempt && this.rejectConnectionAttempt(), this.status = M.Disconnected, this.emit("status", { status: M.Disconnected }), this.emit("disconnect", { event: e2 }), !this.cancelWebsocketRetry && this.shouldConnect && setTimeout(() => {
        this.connect();
      }, this.configuration.delay);
    }
    destroy() {
      this.emit("destroy"), clearInterval(this.intervals.connectionChecker), this.stopConnectionAttempt(), this.disconnect(), this.removeAllListeners(), this.cleanupWebSocket();
    }
  }
  let eI = (e2, t2) => {
    Z(e2, 0), en(e2, R.FX(t2));
  }, eB = (e2, t2, n2) => {
    Z(e2, 1), en(e2, R.PR(t2, n2));
  }, eP = (e2, t2, n2) => eB(t2, n2, eu(e2)), e_ = (e2, t2, n2) => {
    try {
      R.QE(t2, eu(e2), n2);
    } catch (e3) {
      console.error("Caught error while handling a Yjs update", e3);
    }
  }, eN = (e2, t2) => {
    Z(e2, 2), en(e2, t2);
  }, e$ = (e2, t2, n2, r2) => {
    let i2 = ed(e2);
    switch (i2) {
      case 0:
        eP(e2, t2, n2);
        break;
      case 1:
      case 2:
        e_(e2, n2, r2);
        break;
      default:
        throw Error("Unknown message type");
    }
    return i2;
  };
  class eL {
    constructor(e2) {
      this.message = e2;
    }
    apply(e2, t2) {
      let { message: n2 } = this, r2 = n2.readVarUint(), i2 = n2.length();
      switch (r2) {
        case O.Sync:
          this.applySyncMessage(e2, t2);
          break;
        case O.Awareness:
          this.applyAwarenessMessage(e2);
          break;
        case O.Auth:
          this.applyAuthMessage(e2);
          break;
        case O.QueryAwareness:
          this.applyQueryAwarenessMessage(e2);
          break;
        case O.Stateless:
          e2.receiveStateless(ep(n2.decoder));
          break;
        case O.SyncStatus:
          this.applySyncStatusMessage(e2, 1 === eh(n2.decoder));
          break;
        case O.CLOSE:
          let o2 = { code: 1e3, reason: ep(n2.decoder), target: e2.configuration.websocketProvider.webSocket, type: "close" };
          e2.onClose(), e2.configuration.onClose({ event: o2 }), e2.forwardClose({ event: o2 });
          break;
        default:
          throw Error(`Can\u2019t apply message of unknown type: ${r2}`);
      }
      n2.length() > i2 + 1 && e2.send(eO, { encoder: n2.encoder });
    }
    applySyncMessage(e2, t2) {
      let { message: n2 } = this;
      n2.writeVarUint(O.Sync);
      let r2 = e$(n2.decoder, n2.encoder, e2.document, e2);
      t2 && 1 === r2 && (e2.synced = true);
    }
    applySyncStatusMessage(e2, t2) {
      t2 && e2.decrementUnsyncedChanges();
    }
    applyAwarenessMessage(e2) {
      if (!e2.awareness) return;
      let { message: t2 } = this;
      eF(e2.awareness, t2.readVarUint8Array(), e2);
    }
    applyAuthMessage(e2) {
      let { message: t2 } = this;
      C(t2.decoder, e2.sendToken.bind(e2), e2.permissionDeniedHandler.bind(e2), e2.authenticatedHandler.bind(e2));
    }
    applyQueryAwarenessMessage(e2) {
      if (!e2.awareness) return;
      let { message: t2 } = this;
      t2.writeVarUint(O.Awareness), t2.writeVarUint8Array(eC(e2.awareness, Array.from(e2.awareness.getStates().keys())));
    }
  }
  class ej {
    constructor(e2, t2 = {}) {
      this.message = new e2(), this.encoder = this.message.get(t2);
    }
    create() {
      return K(this.encoder);
    }
    send(e2) {
      null == e2 || e2.send(this.create());
    }
  }
  class ez extends eO {
    constructor() {
      super(...arguments), this.type = O.Auth, this.description = "Authentication";
    }
    get(e2) {
      if (void 0 === e2.token) throw Error("The authentication message requires `token` as an argument.");
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), S(this.encoder, e2.token), this.encoder;
    }
  }
  class eU extends eO {
    constructor() {
      super(...arguments), this.type = O.Awareness, this.description = "Awareness states update";
    }
    get(e2) {
      let t2;
      if (void 0 === e2.awareness) throw Error("The awareness message requires awareness as an argument");
      if (void 0 === e2.clients) throw Error("The awareness message requires clients as an argument");
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), t2 = void 0 === e2.states ? eC(e2.awareness, e2.clients) : eC(e2.awareness, e2.clients, e2.states), en(this.encoder, t2), this.encoder;
    }
  }
  class eV extends eO {
    constructor() {
      super(...arguments), this.type = O.Stateless, this.description = "A stateless message";
    }
    get(e2) {
      var t2;
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), ee(this.encoder, null != (t2 = e2.payload) ? t2 : ""), this.encoder;
    }
  }
  class eH extends eO {
    constructor() {
      super(...arguments), this.type = O.Sync, this.description = "First sync step";
    }
    get(e2) {
      if (void 0 === e2.document) throw Error("The sync step one message requires document as an argument");
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), eI(this.encoder, e2.document), this.encoder;
    }
  }
  class eq extends eO {
    constructor() {
      super(...arguments), this.type = O.Sync, this.description = "A document update";
    }
    get(e2) {
      return ee(this.encoder, e2.documentName), Z(this.encoder, this.type), eN(this.encoder, e2.update), this.encoder;
    }
  }
  class eW extends Error {
    constructor() {
      super(...arguments), this.code = 1001;
    }
  }
  class eJ extends eA {
    constructor(e2) {
      var t2, n2, r2;
      super(), this.configuration = { name: "", document: void 0, awareness: void 0, token: null, forceSyncInterval: false, onAuthenticated: () => null, onAuthenticationFailed: () => null, onOpen: () => null, onConnect: () => null, onMessage: () => null, onOutgoingMessage: () => null, onSynced: () => null, onStatus: () => null, onDisconnect: () => null, onClose: () => null, onDestroy: () => null, onAwarenessUpdate: () => null, onAwarenessChange: () => null, onStateless: () => null, onUnsyncedChanges: () => null }, this.isSynced = false, this.unsyncedChanges = 0, this.isAuthenticated = false, this.authorizedScope = void 0, this.manageSocket = false, this._isAttached = false, this.intervals = { forceSync: null }, this.boundDocumentUpdateHandler = this.documentUpdateHandler.bind(this), this.boundAwarenessUpdateHandler = this.awarenessUpdateHandler.bind(this), this.boundPageHide = this.pageHide.bind(this), this.boundOnOpen = this.onOpen.bind(this), this.boundOnClose = this.onClose.bind(this), this.forwardConnect = () => this.emit("connect"), this.forwardStatus = (e3) => this.emit("status", e3), this.forwardClose = (e3) => this.emit("close", e3), this.forwardDisconnect = (e3) => this.emit("disconnect", e3), this.forwardDestroy = () => this.emit("destroy"), this.setConfiguration(e2), this.configuration.document = e2.document ? e2.document : new R.JA(), this.configuration.awareness = void 0 !== e2.awareness ? e2.awareness : new eE(this.document), this.on("open", this.configuration.onOpen), this.on("message", this.configuration.onMessage), this.on("outgoingMessage", this.configuration.onOutgoingMessage), this.on("synced", this.configuration.onSynced), this.on("destroy", this.configuration.onDestroy), this.on("awarenessUpdate", this.configuration.onAwarenessUpdate), this.on("awarenessChange", this.configuration.onAwarenessChange), this.on("stateless", this.configuration.onStateless), this.on("unsyncedChanges", this.configuration.onUnsyncedChanges), this.on("authenticated", this.configuration.onAuthenticated), this.on("authenticationFailed", this.configuration.onAuthenticationFailed), null == (t2 = this.awareness) || t2.on("update", () => {
        this.emit("awarenessUpdate", { states: F(this.awareness.getStates()) });
      }), null == (n2 = this.awareness) || n2.on("change", () => {
        this.emit("awarenessChange", { states: F(this.awareness.getStates()) });
      }), this.document.on("update", this.boundDocumentUpdateHandler), null == (r2 = this.awareness) || r2.on("update", this.boundAwarenessUpdateHandler), this.registerEventListeners(), this.configuration.forceSyncInterval && "number" == typeof this.configuration.forceSyncInterval && (this.intervals.forceSync = setInterval(this.forceSync.bind(this), this.configuration.forceSyncInterval)), this.manageSocket && this.attach();
    }
    setConfiguration(e2 = {}) {
      e2.websocketProvider || (this.manageSocket = true, this.configuration.websocketProvider = new eR(e2)), this.configuration = { ...this.configuration, ...e2 };
    }
    get document() {
      return this.configuration.document;
    }
    get isAttached() {
      return this._isAttached;
    }
    get awareness() {
      return this.configuration.awareness;
    }
    get hasUnsyncedChanges() {
      return this.unsyncedChanges > 0;
    }
    resetUnsyncedChanges() {
      this.unsyncedChanges = 1, this.emit("unsyncedChanges", { number: this.unsyncedChanges });
    }
    incrementUnsyncedChanges() {
      this.unsyncedChanges += 1, this.emit("unsyncedChanges", { number: this.unsyncedChanges });
    }
    decrementUnsyncedChanges() {
      this.unsyncedChanges > 0 && (this.unsyncedChanges -= 1), 0 === this.unsyncedChanges && (this.synced = true), this.emit("unsyncedChanges", { number: this.unsyncedChanges });
    }
    forceSync() {
      this.resetUnsyncedChanges(), this.send(eH, { document: this.document, documentName: this.configuration.name });
    }
    pageHide() {
      this.awareness && eS(this.awareness, [this.document.clientID], "page hide");
    }
    registerEventListeners() {
      "undefined" != typeof window && "addEventListener" in window && window.addEventListener("pagehide", this.boundPageHide);
    }
    sendStateless(e2) {
      this.send(eV, { documentName: this.configuration.name, payload: e2 });
    }
    async sendToken() {
      let e2;
      try {
        e2 = await this.getToken();
      } catch (e3) {
        this.permissionDeniedHandler(`Failed to get token during sendToken(): ${e3}`);
        return;
      }
      this.send(ez, { token: null != e2 ? e2 : "", documentName: this.configuration.name });
    }
    documentUpdateHandler(e2, t2) {
      t2 !== this && (this.incrementUnsyncedChanges(), this.send(eq, { update: e2, documentName: this.configuration.name }));
    }
    awarenessUpdateHandler({ added: e2, updated: t2, removed: n2 }, r2) {
      let i2 = e2.concat(t2).concat(n2);
      this.send(eU, { awareness: this.awareness, clients: i2, documentName: this.configuration.name });
    }
    get synced() {
      return this.isSynced;
    }
    set synced(e2) {
      this.isSynced !== e2 && (this.isSynced = e2, e2 && this.emit("synced", { state: e2 }));
    }
    receiveStateless(e2) {
      this.emit("stateless", { payload: e2 });
    }
    async connect() {
      if (this.manageSocket) return this.configuration.websocketProvider.connect();
      console.warn("HocuspocusProvider::connect() is deprecated and does not do anything. Please connect/disconnect on the websocketProvider, or attach/deattach providers.");
    }
    disconnect() {
      if (this.manageSocket) return this.configuration.websocketProvider.disconnect();
      console.warn("HocuspocusProvider::disconnect() is deprecated and does not do anything. Please connect/disconnect on the websocketProvider, or attach/deattach providers.");
    }
    async onOpen(e2) {
      this.isAuthenticated = false, this.emit("open", { event: e2 }), await this.sendToken(), this.startSync();
    }
    async getToken() {
      return "function" == typeof this.configuration.token ? await this.configuration.token() : this.configuration.token;
    }
    startSync() {
      this.resetUnsyncedChanges(), this.send(eH, { document: this.document, documentName: this.configuration.name }), this.awareness && null !== this.awareness.getLocalState() && this.send(eU, { awareness: this.awareness, clients: [this.document.clientID], documentName: this.configuration.name });
    }
    send(e2, t2) {
      if (!this._isAttached) return;
      let n2 = new ej(e2, t2);
      this.emit("outgoingMessage", { message: n2.message }), n2.send(this.configuration.websocketProvider);
    }
    onMessage(e2) {
      let t2 = new eT(e2.data), n2 = t2.readVarString();
      t2.writeVarString(n2), this.emit("message", { event: e2, message: new eT(e2.data) }), new eL(t2).apply(this, true);
    }
    onClose() {
      this.isAuthenticated = false, this.synced = false, this.awareness && eS(this.awareness, Array.from(this.awareness.getStates().keys()).filter((e2) => e2 !== this.document.clientID), this);
    }
    destroy() {
      this.emit("destroy"), this.intervals.forceSync && clearInterval(this.intervals.forceSync), this.awareness && (eS(this.awareness, [this.document.clientID], "provider destroy"), this.awareness.off("update", this.boundAwarenessUpdateHandler), this.awareness.destroy()), this.document.off("update", this.boundDocumentUpdateHandler), this.removeAllListeners(), this.detach(), this.manageSocket && this.configuration.websocketProvider.destroy(), "undefined" != typeof window && "removeEventListener" in window && window.removeEventListener("pagehide", this.boundPageHide);
    }
    detach() {
      this.configuration.websocketProvider.off("connect", this.configuration.onConnect), this.configuration.websocketProvider.off("connect", this.forwardConnect), this.configuration.websocketProvider.off("status", this.forwardStatus), this.configuration.websocketProvider.off("status", this.configuration.onStatus), this.configuration.websocketProvider.off("open", this.boundOnOpen), this.configuration.websocketProvider.off("close", this.boundOnClose), this.configuration.websocketProvider.off("close", this.configuration.onClose), this.configuration.websocketProvider.off("close", this.forwardClose), this.configuration.websocketProvider.off("disconnect", this.configuration.onDisconnect), this.configuration.websocketProvider.off("disconnect", this.forwardDisconnect), this.configuration.websocketProvider.off("destroy", this.configuration.onDestroy), this.configuration.websocketProvider.off("destroy", this.forwardDestroy), this.configuration.websocketProvider.detach(this), this._isAttached = false;
    }
    attach() {
      this._isAttached || (this.configuration.websocketProvider.on("connect", this.configuration.onConnect), this.configuration.websocketProvider.on("connect", this.forwardConnect), this.configuration.websocketProvider.on("status", this.configuration.onStatus), this.configuration.websocketProvider.on("status", this.forwardStatus), this.configuration.websocketProvider.on("open", this.boundOnOpen), this.configuration.websocketProvider.on("close", this.boundOnClose), this.configuration.websocketProvider.on("close", this.configuration.onClose), this.configuration.websocketProvider.on("close", this.forwardClose), this.configuration.websocketProvider.on("disconnect", this.configuration.onDisconnect), this.configuration.websocketProvider.on("disconnect", this.forwardDisconnect), this.configuration.websocketProvider.on("destroy", this.configuration.onDestroy), this.configuration.websocketProvider.on("destroy", this.forwardDestroy), this.configuration.websocketProvider.attach(this), this._isAttached = true);
    }
    permissionDeniedHandler(e2) {
      this.emit("authenticationFailed", { reason: e2 }), this.isAuthenticated = false;
    }
    authenticatedHandler(e2) {
      this.isAuthenticated = true, this.authorizedScope = e2, this.emit("authenticated", { scope: e2 });
    }
    setAwarenessField(e2, t2) {
      if (!this.awareness) throw new eW(`Cannot set awareness field "${e2}" to ${JSON.stringify(t2)}. You have disabled Awareness for this provider by explicitly passing awareness: null in the provider configuration.`);
      this.awareness.setLocalStateField(e2, t2);
    }
  }
  var eY = n(88890), eK = class e2 extends eR {
    constructor(e3) {
      var t2;
      if (Array.isArray(e3.baseUrl)) throw Error("TiptapCollabProviderWebsocket does not support multiple baseUrls");
      let n2 = null != (t2 = e3.baseUrl) ? t2 : `wss://${e3.appId}.collab.tiptap.cloud`;
      e3.shardKey && (n2 += n2.includes("?") ? "&" : "?", n2 += `shard=${e3.shardKey}`), n2 += n2.includes("?") ? "&" : "?", super({ ...e3, url: n2 += "__version=3.4.1" });
    }
    static async createCluster(t2, n2) {
      var r2;
      if (!Array.isArray(n2.baseUrl)) throw Error("Cluster requires baseUrl to be an array of nodes");
      let i2 = "", o2 = [], s2 = 0;
      for (; "" === i2 && s2 < n2.baseUrl.length; ) {
        if (!n2.baseUrl[s2]) {
          s2 += 1;
          continue;
        }
        try {
          let e3 = await fetch(`${n2.baseUrl[s2].replace("ws://", "http://").replace("wss://", "https://")}/publicapi/cluster/node/${t2}`);
          if (e3.ok) {
            let t3 = await e3.json();
            i2 = t3.primaryNode, o2 = t3.alternativeNodes;
          } else console.error(e3.status), console.error(await e3.text());
        } catch {
        }
        s2 += 1;
      }
      "" === i2 && (i2 = n2.baseUrl[0]);
      let a2 = [], l2, u2 = new e2({ ...n2, baseUrl: i2, onDestroy() {
        l2 && clearInterval(l2);
      } });
      return l2 = setInterval(() => {
        if ("connected" !== u2.status) {
          u2.disconnect(), a2.push(u2.configuration.url);
          let e3 = o2.find((e4) => !a2.includes(e4));
          if (!e3) {
            console.error("all nodes appear dead, retrying all."), a2.splice(0, a2.length);
            return;
          }
          console.log(`Primary node went down, switching to ${e3}`), u2.configuration.url = e3, u2.shouldConnect = true, u2.connect();
        } else a2.splice(0, a2.length);
      }, (null != (r2 = n2.failOverIfNoConnectionAfterSeconds) ? r2 : 5) * 1e3), u2;
    }
  }, eQ = { deleteContent: false, deleteThread: false }, eZ = { types: ["unarchived"] }, eG = { deleteComments: false, force: false }, eX = class extends eJ {
    constructor(e2) {
      let t2 = !e2.websocketProvider;
      e2.websocketProvider || (e2.websocketProvider = new eK({ appId: e2.appId, baseUrl: e2.baseUrl })), e2.token || (e2.token = "notoken"), super(e2), this.tiptapCollabConfigurationPrefix = "__tiptapcollab__", this.boundLastSavedHandler = this.lastSavedHandler.bind(this), this.on("stateless", this.boundLastSavedHandler), t2 && (this.manageSocket = true, this.attach()), e2.user && (this.userData = new R.i1(this.document, this.document.getMap("__tiptapcollab__users")), this.userData.setUserMapping(this.document, this.document.clientID, e2.user));
    }
    lastSavedHandler(e2) {
      try {
        let t2 = JSON.parse(e2.payload);
        "document.saved" === t2.event && (this.lastSaved = new Date(t2.date), this.emit("saved", this.lastSaved));
      } catch {
      }
    }
    createVersion(e2, t2 = false) {
      return this.sendStateless(JSON.stringify({ action: "version.create", name: e2, force: t2 }));
    }
    revertToVersion(e2, t2 = ["default"]) {
      return this.sendStateless(JSON.stringify({ action: "document.revert", version: e2, fields: t2 }));
    }
    previewVersion(e2) {
      return this.sendStateless(JSON.stringify({ action: "version.preview", version: e2 }));
    }
    getVersions() {
      return this.configuration.document.getArray(`${this.tiptapCollabConfigurationPrefix}versions`).toArray();
    }
    watchVersions(e2) {
      return this.configuration.document.getArray("__tiptapcollab__versions").observe(e2);
    }
    unwatchVersions(e2) {
      return this.configuration.document.getArray("__tiptapcollab__versions").unobserve(e2);
    }
    isAutoVersioning() {
      return !!this.isSynced && !!this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).get("autoVersioning");
    }
    getAutoVersioningInterval() {
      if (this.isSynced) return this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).get("intervalSeconds");
    }
    setAutoVersioningInterval(e2) {
      return this.getAutoVersioningInterval() === e2 ? e2 : this.isSynced ? this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).set("intervalSeconds", e2) : (this.once("synced", () => this.setAutoVersioningInterval(e2)), e2);
    }
    enableAutoVersioning() {
      if (this.isSynced) {
        if (!this.isAutoVersioning()) return this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).set("autoVersioning", 1);
      } else this.once("synced", this.enableAutoVersioning);
      return 1;
    }
    disableAutoVersioning() {
      if (this.isSynced) {
        if (this.isAutoVersioning()) return this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).set("autoVersioning", 0);
      } else this.once("synced", this.disableAutoVersioning);
      return 0;
    }
    getLastSaved() {
      if (this.lastSaved) return this.lastSaved;
      if (!this.isSynced) return null;
      let e2 = this.configuration.document.getMap(`${this.tiptapCollabConfigurationPrefix}config`).get("lastSaved");
      return e2 ? new Date(e2) : null;
    }
    getYThreads() {
      return this.configuration.document.getArray(`${this.tiptapCollabConfigurationPrefix}threads`);
    }
    getThreads(e2) {
      let { types: t2 } = { ...eZ, ...e2 }, n2 = this.getYThreads().toJSON();
      return null != t2 && t2.includes("archived") && null != t2 && t2.includes("unarchived") ? n2 : n2.filter((e3) => !!(null != t2 && t2.includes("archived") && e3.deletedAt || null != t2 && t2.includes("unarchived") && !e3.deletedAt));
    }
    getThreadIndex(e2) {
      let t2 = null, n2 = 0;
      for (let r2 of this.getThreads({ types: ["archived", "unarchived"] })) {
        if (r2.id === e2) {
          t2 = n2;
          break;
        }
        n2 += 1;
      }
      return t2;
    }
    getThread(e2) {
      let t2 = this.getThreadIndex(e2);
      return null === t2 ? null : this.getYThreads().get(t2).toJSON();
    }
    getYThread(e2) {
      let t2 = this.getThreadIndex(e2);
      return null === t2 ? null : this.getYThreads().get(t2);
    }
    createThread(e2) {
      let t2 = {};
      return this.document.transact(() => {
        let n2 = new R.T5();
        n2.set("id", (0, eY.gZ)()), n2.set("createdAt", (/* @__PURE__ */ new Date()).toISOString()), n2.set("comments", new R.O3()), n2.set("deletedComments", new R.O3()), n2.set("deletedAt", null), this.getYThreads().push([n2]), t2 = this.updateThread(String(n2.get("id")), e2);
      }), t2;
    }
    updateThread(e2, t2) {
      let n2 = {};
      return this.document.transact(() => {
        let r2 = this.getYThread(e2);
        if (null === r2) return null;
        r2.set("updatedAt", (/* @__PURE__ */ new Date()).toISOString()), t2.data && r2.set("data", t2.data), (t2.resolvedAt || null === t2.resolvedAt) && r2.set("resolvedAt", t2.resolvedAt), n2 = r2.toJSON();
      }), n2;
    }
    deleteThread(e2, t2) {
      let { deleteComments: n2, force: r2 } = { ...eG, ...t2 }, i2 = this.getThreadIndex(e2);
      if (null === i2) return null;
      if (r2) return void this.getYThreads().delete(i2, 1);
      let o2 = this.getYThreads().get(i2);
      return o2.set("deletedAt", (/* @__PURE__ */ new Date()).toISOString()), n2 && (o2.set("comments", new R.O3()), o2.set("deletedComments", new R.O3())), o2.toJSON();
    }
    restoreThread(e2) {
      let t2 = this.getThreadIndex(e2);
      if (null === t2) return null;
      let n2 = this.getYThreads().get(t2);
      return n2.set("deletedAt", null), n2.toJSON();
    }
    getThreadComments(e2, t2) {
      var n2, r2, i2;
      if (null === this.getThreadIndex(e2)) return null;
      let o2 = t2 ? [...(null == (r2 = this.getThread(e2)) ? void 0 : r2.comments) || [], ...(null == (i2 = this.getThread(e2)) ? void 0 : i2.deletedComments) || []].sort((e3, t3) => e3.createdAt.localeCompare(t3.createdAt)) : null == (n2 = this.getThread(e2)) ? void 0 : n2.comments;
      return null != o2 ? o2 : [];
    }
    getThreadComment(e2, t2, n2) {
      var r2;
      if (null === this.getThreadIndex(e2)) return null;
      let i2 = this.getThreadComments(e2, n2);
      return null != (r2 = null == i2 ? void 0 : i2.find((e3) => e3.id === t2)) ? r2 : null;
    }
    addComment(e2, t2) {
      let n2 = {};
      return this.document.transact(() => {
        let r2 = this.getYThread(e2);
        if (null === r2) return null;
        let i2 = new R.T5();
        i2.set("id", (0, eY.gZ)()), i2.set("createdAt", (/* @__PURE__ */ new Date()).toISOString()), r2.get("comments").push([i2]), this.updateComment(e2, String(i2.get("id")), t2), n2 = r2.toJSON();
      }), n2;
    }
    updateComment(e2, t2, n2) {
      let r2 = {};
      return this.document.transact(() => {
        let i2 = this.getYThread(e2);
        if (null === i2) return null;
        let o2 = null;
        for (let e3 of i2.get("comments")) if (e3.get("id") === t2) {
          o2 = e3;
          break;
        }
        if (null === o2) return null;
        o2.set("updatedAt", (/* @__PURE__ */ new Date()).toISOString()), n2.data && o2.set("data", n2.data), n2.content && o2.set("content", n2.content), r2 = i2.toJSON();
      }), r2;
    }
    deleteComment(e2, t2, n2) {
      let { deleteContent: r2, deleteThread: i2 } = { ...eQ, ...n2 }, o2 = this.getYThread(e2);
      if (null === o2) return null;
      let s2 = 0;
      for (let e3 of o2.get("comments")) {
        if (e3.get("id") === t2) break;
        s2 += 1;
      }
      if (0 === s2 && (i2 || this.configuration.deleteThreadOnFirstCommentDelete)) return void this.deleteThread(e2);
      let a2 = o2.get("comments").get(s2), l2 = new R.T5();
      return l2.set("id", a2.get("id")), l2.set("createdAt", a2.get("createdAt")), l2.set("updatedAt", (/* @__PURE__ */ new Date()).toISOString()), l2.set("deletedAt", (/* @__PURE__ */ new Date()).toISOString()), l2.set("data", a2.get("data")), l2.set("content", r2 ? null : a2.get("content")), o2.get("deletedComments").push([l2]), o2.get("comments").delete(s2), o2.toJSON();
    }
    watchThreads(e2) {
      this.getYThreads().observeDeep(e2);
    }
    unwatchThreads(e2) {
      this.getYThreads().unobserveDeep(e2);
    }
    async acquireLock(e2, t2) {
      return new Promise((n2) => {
        let r2 = (e3) => {
          var t3, i2;
          let o2 = JSON.parse(e3.payload), s2 = null != (i2 = null == (t3 = o2.event) ? void 0 : t3.split(".")) ? i2 : [];
          s2.length && "mutex" === s2[0] && (this.off("stateless", r2), n2("mutex.granted" === o2.event));
        };
        this.on("stateless", r2), this.sendStateless(JSON.stringify({ action: "mutex.request", key: e2, timeout: t2 }));
      });
    }
    async releaseLock(e2) {
      this.sendStateless(JSON.stringify({ action: "mutex.release", key: e2 }));
    }
    once(e2, t2) {
      let n2 = (...r2) => {
        this.off(e2, n2), t2.bind(this)(...r2);
      };
      return this.on(e2, n2), () => this.off(e2, n2);
    }
    destroy() {
      this.off("stateless", this.boundLastSavedHandler), super.destroy();
    }
    setFieldType(e2, t2) {
      if (this.isSynced) {
        let n2 = this.document.getMap(`${this.tiptapCollabConfigurationPrefix}typemap`);
        n2.get(e2) !== t2 && n2.set(e2, t2);
      } else this.once("synced", () => {
        this.setFieldType(e2, t2);
      });
    }
  };
}, 13995: (e, t, n) => {
  n.r(t), n.d(t, { MAX_UTF16_CHARACTER: () => s, _decodeUtf8Native: () => D, _decodeUtf8Polyfill: () => v, _encodeUtf8Native: () => m, _encodeUtf8Polyfill: () => p, decodeUtf8: () => b, encodeUtf8: () => g, fromCamelCase: () => d, fromCharCode: () => i, fromCodePoint: () => o, repeat: () => x, splice: () => w, trimLeft: () => u, utf8ByteLength: () => h, utf8TextDecoder: () => y, utf8TextEncoder: () => f });
  var r = n(39039);
  let i = String.fromCharCode, o = String.fromCodePoint, s = i(65535), a = (e2) => e2.toLowerCase(), l = /^\s*/g, u = (e2) => e2.replace(l, ""), c = /([A-Z])/g, d = (e2, t2) => u(e2.replace(c, (e3) => `${t2}${a(e3)}`)), h = (e2) => unescape(encodeURIComponent(e2)).length, p = (e2) => {
    let t2 = unescape(encodeURIComponent(e2)), n2 = t2.length, r2 = new Uint8Array(n2);
    for (let e3 = 0; e3 < n2; e3++) r2[e3] = t2.codePointAt(e3);
    return r2;
  }, f = "undefined" != typeof TextEncoder ? new TextEncoder() : null, m = (e2) => f.encode(e2), g = f ? m : p, v = (e2) => {
    let t2 = e2.length, n2 = "", r2 = 0;
    for (; t2 > 0; ) {
      let i2 = t2 < 1e4 ? t2 : 1e4, o2 = e2.subarray(r2, r2 + i2);
      r2 += i2, n2 += String.fromCodePoint.apply(null, o2), t2 -= i2;
    }
    return decodeURIComponent(escape(n2));
  }, y = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  y && 1 === y.decode(new Uint8Array()).length && (y = null);
  let D = (e2) => y.decode(e2), b = y ? D : v, w = (e2, t2, n2, r2 = "") => e2.slice(0, t2) + r2 + e2.slice(t2 + n2), x = (e2, t2) => r.unfold(t2, () => e2).join("");
}, 14302: (e, t, n) => {
  n(17079), e.exports = n(46603);
}, 15762: (e, t, n) => {
  var r = n(42688), i = n(55657);
  e.exports = Object.keys || function(e2) {
    return r(e2, i);
  };
}, 15933: (e, t, n) => {
  var r = n(30073), i = n(80274), o = n(18461).f, s = r("unscopables"), a = Array.prototype;
  void 0 === a[s] && o(a, s, { configurable: true, value: i(null) }), e.exports = function(e2) {
    a[s][e2] = true;
  };
}, 16999: (e, t, n) => {
  n.d(t, { C_: () => o, s1: () => l, wf: () => a, zG: () => s });
  var r = n(48501), i = (0, n(67861).B0)([r.Zg], [r.XP]), o = i.useContext;
  i.useScopedContext;
  var s = i.useProviderContext, a = i.ContextProvider, l = i.ScopedContextProvider;
}, 17079: (e, t, n) => {
  n(68042);
}, 17551: (e, t, n) => {
  n.d(t, { g: () => p });
  var r = n(50258), i = n(73503), o = n(67861), s = n(12059), a = n(12071), l = n(65690), u = n(94270), c = n(53239), d = "";
  function h(e2, t2) {
    var n2;
    let r2 = (null == (n2 = e2.element) ? void 0 : n2.textContent) || e2.children || "value" in e2 && e2.value;
    return !!r2 && (0, u.J2)(r2).trim().toLowerCase().startsWith(t2.toLowerCase());
  }
  var p = (0, o.ab)(function({ store: e2, typeahead: t2 = true, ...n2 }) {
    let o2 = (0, i.k)();
    e2 = e2 || o2, (0, u.V1)(e2, false);
    let p2 = n2.onKeyDownCapture, f = (0, c.useRef)(0), m = (0, s._q)((n3) => {
      if (null == p2 || p2(n3), n3.defaultPrevented || !t2 || !e2) return;
      if (!(function(e3) {
        let t3 = e3.target;
        return !(t3 && (0, a.mB)(t3)) && (" " === e3.key && !!d.length || 1 === e3.key.length && !e3.ctrlKey && !e3.altKey && !e3.metaKey && /^[\p{Letter}\p{Number}]$/u.test(e3.key));
      })(n3)) return void (d = "");
      let { renderedItems: i2, items: o3, activeId: s2, id: u2 } = e2.getState(), c2 = (o3.length > i2.length ? o3 : i2).filter((e3) => !e3.disabled), m2 = (0, a.YE)(n3.currentTarget), g = `[data-offscreen-id="${u2}"]`, v = m2.querySelectorAll(g);
      for (let e3 of v) {
        let t3 = "true" === e3.ariaDisabled || "disabled" in e3 && !!e3.disabled;
        c2.push({ id: e3.id, element: e3, disabled: t3 });
      }
      if (v.length && (c2 = (0, a.gH)(c2, (e3) => e3.element)), !(function(e3, t3) {
        if ((0, l.uh)(e3)) return true;
        let n4 = e3.target;
        return !!n4 && t3.some((e4) => e4.element === n4);
      })(n3, c2)) return void (d = "");
      n3.preventDefault(), window.clearTimeout(f.current), f.current = window.setTimeout(() => {
        d = "";
      }, 500);
      let y = n3.key.toLowerCase();
      d += y;
      let D = (c2 = (function(e3, t3, n4) {
        if (!n4) return e3;
        let i3 = e3.find((e4) => e4.id === n4);
        return !i3 || !h(i3, t3) || d !== t3 && h(i3, d) ? e3 : (d = t3, (0, r._d)(e3.filter((e4) => h(e4, d)), n4).filter((e4) => e4.id !== n4));
      })(c2, y, s2)).find((e3) => h(e3, d));
      D ? e2.move(D.id) : d = "";
    });
    return n2 = { ...n2, onKeyDownCapture: m }, (0, u.HR)(n2);
  });
  (0, o.Rf)(function(e2) {
    let t2 = p(e2);
    return (0, o.n)("div", t2);
  });
}, 17648: (e, t, n) => {
  n.d(t, { x: () => g });
  var r = n(60749), i = n(2619), o = n(8912), s = n(32617), a = n(67861), l = n(12059), u = n(12071), c = n(65690), d = n(73857), h = n(94270), p = n(53239), f = n(80263), m = (0, a.ab)(function({ store: e2, value: t2, hideOnClick: n2, setValueOnClick: a2, selectValueOnClick: m2 = true, resetValueOnSelect: g2, focusOnHover: v = false, moveOnKeyPress: y = true, getItem: D, ...b }) {
    var w, x, k;
    let E = (0, o.UW)();
    e2 = e2 || E, (0, h.V1)(e2, false);
    let { resetValueOnSelectState: S, multiSelectable: C, selected: F } = (0, s.PX)(e2, { resetValueOnSelectState: "resetValueOnSelect", multiSelectable: (e3) => Array.isArray(e3.selectedValue), selected: (e3) => (function(e4, t3) {
      if (null != t3) return null != e4 && (Array.isArray(e4) ? e4.includes(t3) : e4 === t3);
    })(e3.selectedValue, t2) }), A = (0, p.useCallback)((e3) => {
      let n3 = { ...e3, value: t2 };
      return D ? D(n3) : n3;
    }, [t2, D]);
    a2 = null != a2 ? a2 : !C, n2 = null != n2 ? n2 : null != t2 && !C;
    let T = b.onClick, O = (0, l.O4)(a2), M = (0, l.O4)(m2), R = (0, l.O4)(null != (w = null != g2 ? g2 : S) ? w : C), I = (0, l.O4)(n2), B = (0, l._q)((n3) => {
      null == T || T(n3), n3.defaultPrevented || (0, c.RN)(n3) || !(0, c.$b)(n3) && (null != t2 && (M(n3) && (R(n3) && (null == e2 || e2.resetValue()), null == e2 || e2.setSelectedValue((e3) => Array.isArray(e3) ? e3.includes(t2) ? e3.filter((e4) => e4 !== t2) : [...e3, t2] : t2)), O(n3) && (null == e2 || e2.setValue(t2))), I(n3) && (null == e2 || e2.hide()));
    }), P = b.onKeyDown, _ = (0, l._q)((t3) => {
      if (null == P || P(t3), t3.defaultPrevented) return;
      let n3 = null == e2 ? void 0 : e2.getState().baseElement;
      !(!n3 || (0, d.AJ)(n3)) && (1 === t3.key.length || "Backspace" === t3.key || "Delete" === t3.key) && (queueMicrotask(() => n3.focus()), (0, u.mB)(n3) && (null == e2 || e2.setValue(n3.value)));
    });
    C && null != F && (b = { "aria-selected": F, ...b }), b = (0, l.w7)(b, (e3) => (0, f.jsx)(o.L7.Provider, { value: t2, children: (0, f.jsx)(o.Hh.Provider, { value: null != F && F, children: e3 }) }), [t2, F]), b = { role: null != (k = { menu: "menuitem", listbox: "option", tree: "treeitem" }[(0, p.useContext)(o.Hf)]) ? k : "option", children: t2, ...b, onClick: B, onKeyDown: _ };
    let N = (0, l.O4)(y);
    return b = (0, i.k)({ store: e2, ...b, getItem: A, moveOnKeyPress: (t3) => {
      if (!N(t3)) return false;
      let n3 = new Event("combobox-item-move"), r2 = null == e2 ? void 0 : e2.getState().baseElement;
      return null == r2 || r2.dispatchEvent(n3), true;
    } }), b = (0, r.T)({ store: e2, focusOnHover: v, ...b });
  }), g = (0, a.ph)((0, a.Rf)(function(e2) {
    let t2 = m(e2);
    return (0, a.n)("div", t2);
  }));
}, 17915: (e, t, n) => {
  var r = n(25959), i = n(35998);
  e.exports = function(e2) {
    return r(i(e2));
  };
}, 18222: (e, t, n) => {
  e.exports = n(59533);
}, 18461: (e, t, n) => {
  var r = n(6350), i = n(8681), o = n(29875), s = n(25153), a = n(6531), l = TypeError, u = Object.defineProperty, c = Object.getOwnPropertyDescriptor, d = "enumerable", h = "configurable", p = "writable";
  t.f = r ? o ? function(e2, t2, n2) {
    if (s(e2), t2 = a(t2), s(n2), "function" == typeof e2 && "prototype" === t2 && "value" in n2 && p in n2 && !n2[p]) {
      var r2 = c(e2, t2);
      r2 && r2[p] && (e2[t2] = n2.value, n2 = { configurable: h in n2 ? n2[h] : r2[h], enumerable: d in n2 ? n2[d] : r2[d], writable: false });
    }
    return u(e2, t2, n2);
  } : u : function(e2, t2, n2) {
    if (s(e2), t2 = a(t2), s(n2), i) try {
      return u(e2, t2, n2);
    } catch (e3) {
    }
    if ("get" in n2 || "set" in n2) throw new l("Accessors not supported");
    return "value" in n2 && (e2[t2] = n2.value), e2;
  };
}, 20684: (e, t, n) => {
  n.d(t, { X: () => i });
  var r = n(67861);
  (0, r.ab)(function(e2) {
    return e2;
  });
  var i = (0, r.Rf)(function(e2) {
    return (0, r.n)("div", e2);
  });
  Object.assign(i, ["a", "button", "details", "dialog", "div", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "img", "input", "label", "li", "nav", "ol", "p", "section", "select", "span", "summary", "textarea", "ul", "svg"].reduce((e2, t2) => (e2[t2] = (0, r.Rf)(function(e3) {
    return (0, r.n)(t2, e3);
  }), e2), {}));
}, 22500: (e) => {
  e.exports = function(e2, t) {
    return { enumerable: !(1 & e2), configurable: !(2 & e2), writable: !(4 & e2), value: t };
  };
}, 22632: (e, t, n) => {
  n.r(t), n.d(t, { abs: () => o, add: () => h, ceil: () => i, exp10: () => v, floor: () => r, imul: () => s, isNaN: () => m, isNegativeZero: () => D, log: () => c, log10: () => l, log2: () => u, max: () => f, min: () => p, pow: () => g, round: () => a, sign: () => y, sqrt: () => d });
  let r = Math.floor, i = Math.ceil, o = Math.abs, s = Math.imul, a = Math.round, l = Math.log10, u = Math.log2, c = Math.log, d = Math.sqrt, h = (e2, t2) => e2 + t2, p = (e2, t2) => e2 < t2 ? e2 : t2, f = (e2, t2) => e2 > t2 ? e2 : t2, m = Number.isNaN, g = Math.pow, v = (e2) => Math.pow(10, e2), y = Math.sign, D = (e2) => 0 !== e2 ? e2 < 0 : 1 / e2 < 0;
}, 23961: (e, t, n) => {
  n.d(t, { GP: () => s, OO: () => o });
  var r = n(68102), i = n(6164), o = r.bP.create({ name: "blockMath", group: "block", atom: true, addOptions: () => ({ onClick: void 0, katexOptions: void 0 }), addAttributes: () => ({ latex: { default: "", parseHTML: (e2) => e2.getAttribute("data-latex"), renderHTML: (e2) => ({ "data-latex": e2.latex }) } }), addCommands() {
    return { insertBlockMath: (e2) => ({ commands: t2, editor: n2 }) => {
      let { latex: r2, pos: i2 } = e2;
      return !!r2 && t2.insertContentAt(null != i2 ? i2 : n2.state.selection.from, { type: this.name, attrs: { latex: r2 } });
    }, deleteBlockMath: (e2) => ({ editor: t2, tr: n2 }) => {
      var r2;
      let i2 = null != (r2 = null == e2 ? void 0 : e2.pos) ? r2 : t2.state.selection.$from.pos, o2 = t2.state.doc.nodeAt(i2);
      return !!o2 && o2.type.name === this.name && (n2.delete(i2, i2 + o2.nodeSize), true);
    }, updateBlockMath: (e2) => ({ editor: t2, tr: n2 }) => {
      let r2 = null == e2 ? void 0 : e2.latex, i2 = null == e2 ? void 0 : e2.pos;
      void 0 === i2 && (i2 = t2.state.selection.$from.pos);
      let o2 = t2.state.doc.nodeAt(i2);
      return !!o2 && o2.type.name === this.name && (n2.setNodeMarkup(i2, this.type, { ...o2.attrs, latex: r2 || o2.attrs.latex }), true);
    } };
  }, parseHTML: () => [{ tag: 'div[data-type="block-math"]' }], renderHTML: ({ HTMLAttributes: e2 }) => ["div", (0, r.KV)(e2, { "data-type": "block-math" })], parseMarkdown: (e2) => ({ type: "blockMath", attrs: { latex: e2.latex } }), renderMarkdown: (e2) => {
    var t2;
    return ["$$", (null == (t2 = e2.attrs) ? void 0 : t2.latex) || "", "$$"].join("\n");
  }, markdownTokenizer: { name: "blockMath", level: "block", start: (e2) => e2.indexOf("$$"), tokenize: (e2) => {
    let t2 = e2.match(/^\$\$([^$]+)\$\$/);
    if (!t2) return;
    let [n2, r2] = t2;
    return { type: "blockMath", raw: n2, latex: r2.trim() };
  } }, addInputRules() {
    return [new r.fV({ find: /^\$\$\$([^$]+)\$\$\$$/, handler: ({ state: e2, range: t2, match: n2 }) => {
      let [, r2] = n2, { tr: i2 } = e2, o2 = t2.from, s2 = t2.to;
      i2.replaceWith(o2, s2, this.type.create({ latex: r2 }));
    } })];
  }, addNodeView() {
    let { katexOptions: e2 } = this.options;
    return ({ node: t2, getPos: n2 }) => {
      let r2 = document.createElement("div"), o2 = document.createElement("div");
      r2.className = "tiptap-mathematics-render", this.editor.isEditable && r2.classList.add("tiptap-mathematics-render--editable"), o2.className = "block-math-inner", r2.dataset.type = "block-math", r2.setAttribute("data-latex", t2.attrs.latex), r2.appendChild(o2);
      let s2 = (e3) => {
        e3.preventDefault(), e3.stopPropagation();
        let r3 = n2();
        null != r3 && this.options.onClick && this.options.onClick(t2, r3);
      };
      this.options.onClick && r2.addEventListener("click", s2);
      try {
        i.default.render(t2.attrs.latex, o2, e2), r2.classList.remove("block-math-error");
      } catch {
        r2.textContent = t2.attrs.latex, r2.classList.add("block-math-error");
      }
      return { dom: r2, destroy() {
        r2.removeEventListener("click", s2);
      } };
    };
  } }), s = r.bP.create({ name: "inlineMath", group: "inline", inline: true, atom: true, addOptions: () => ({ onClick: void 0, katexOptions: void 0 }), addAttributes: () => ({ latex: { default: "", parseHTML: (e2) => e2.getAttribute("data-latex"), renderHTML: (e2) => ({ "data-latex": e2.latex }) } }), addCommands() {
    return { insertInlineMath: (e2) => ({ editor: t2, tr: n2 }) => {
      var r2;
      let i2 = e2.latex, o2 = null != (r2 = null == e2 ? void 0 : e2.pos) ? r2 : t2.state.selection.from;
      return !!i2 && (n2.replaceWith(o2, o2, this.type.create({ latex: i2 })), true);
    }, deleteInlineMath: (e2) => ({ editor: t2, tr: n2 }) => {
      var r2;
      let i2 = null != (r2 = null == e2 ? void 0 : e2.pos) ? r2 : t2.state.selection.$from.pos, o2 = t2.state.doc.nodeAt(i2);
      return !!o2 && o2.type.name === this.name && (n2.delete(i2, i2 + o2.nodeSize), true);
    }, updateInlineMath: (e2) => ({ editor: t2, tr: n2 }) => {
      let r2 = null == e2 ? void 0 : e2.latex, i2 = null == e2 ? void 0 : e2.pos;
      void 0 === i2 && (i2 = t2.state.selection.$from.pos);
      let o2 = t2.state.doc.nodeAt(i2);
      return !!o2 && o2.type.name === this.name && (n2.setNodeMarkup(i2, this.type, { ...o2.attrs, latex: r2 }), true);
    } };
  }, parseHTML: () => [{ tag: 'span[data-type="inline-math"]' }], renderHTML: ({ HTMLAttributes: e2 }) => ["span", (0, r.KV)(e2, { "data-type": "inline-math" })], parseMarkdown: (e2) => ({ type: "inlineMath", attrs: { latex: e2.latex } }), renderMarkdown: (e2) => {
    var t2;
    let n2 = (null == (t2 = e2.attrs) ? void 0 : t2.latex) || "";
    return `$${n2}$`;
  }, markdownTokenizer: { name: "inlineMath", level: "inline", start: (e2) => e2.indexOf("$"), tokenize: (e2) => {
    let t2 = e2.match(/^\$([^$]+)\$(?!\$)/);
    if (!t2) return;
    let [n2, r2] = t2;
    return { type: "inlineMath", raw: n2, latex: r2.trim() };
  } }, addInputRules() {
    return [new r.fV({ find: /(^|[^$])(\$\$([^$\n]+?)\$\$)(?!\$)/, handler: ({ state: e2, range: t2, match: n2 }) => {
      let r2 = n2[3], { tr: i2 } = e2, o2 = t2.from, s2 = t2.to;
      i2.replaceWith(o2, s2, this.type.create({ latex: r2 }));
    } })];
  }, addNodeView() {
    let { katexOptions: e2 } = this.options;
    return ({ node: t2, getPos: n2 }) => {
      let r2 = document.createElement("span");
      r2.className = "tiptap-mathematics-render", this.editor.isEditable && r2.classList.add("tiptap-mathematics-render--editable"), r2.dataset.type = "inline-math", r2.setAttribute("data-latex", t2.attrs.latex);
      let o2 = (e3) => {
        e3.preventDefault(), e3.stopPropagation();
        let r3 = n2();
        null != r3 && this.options.onClick && this.options.onClick(t2, r3);
      };
      this.options.onClick && r2.addEventListener("click", o2);
      try {
        i.default.render(t2.attrs.latex, r2, e2), r2.classList.remove("inline-math-error");
      } catch {
        r2.textContent = t2.attrs.latex, r2.classList.add("inline-math-error");
      }
      return { dom: r2, destroy() {
        r2.removeEventListener("click", o2);
      } };
    };
  } });
  r.YY.create({ name: "Mathematics", addOptions: () => ({ inlineOptions: void 0, blockOptions: void 0, katexOptions: void 0 }), addExtensions() {
    return [o.configure({ ...this.options.blockOptions, katexOptions: this.options.katexOptions }), s.configure({ ...this.options.inlineOptions, katexOptions: this.options.katexOptions })];
  } });
}, 24513: (e, t, n) => {
  var r = n(73430), i = n(33192), o = r.document, s = i(o) && i(o.createElement);
  e.exports = function(e2) {
    return s ? o.createElement(e2) : {};
  };
}, 24734: (e, t, n) => {
  var r = n(83602), i = r({}.toString), o = r("".slice);
  e.exports = function(e2) {
    return o(i(e2), 8, -1);
  };
}, 25153: (e, t, n) => {
  var r = n(33192), i = String, o = TypeError;
  e.exports = function(e2) {
    if (r(e2)) return e2;
    throw new o(i(e2) + " is not an object");
  };
}, 25374: (e, t, n) => {
  n.d(t, { Ej: () => o, Gv: () => r, HP: () => i, Si: () => s, i5: () => a });
  let r = (e2) => "object" == typeof e2;
  Object.assign;
  let i = Object.keys;
  Object.values;
  let o = (e2) => i(e2).length, s = (e2, t2) => {
    for (let n2 in e2) if (!t2(e2[n2], n2)) return false;
    return true;
  }, a = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2);
  Object.freeze;
}, 25959: (e, t, n) => {
  var r = n(83602), i = n(64013), o = n(24734), s = Object, a = r("".split);
  e.exports = i(function() {
    return !s("z").propertyIsEnumerable(0);
  }) ? function(e2) {
    return "String" === o(e2) ? a(e2, "") : s(e2);
  } : s;
}, 26268: (e, t, n) => {
  n.d(t, { E: () => s });
  var r = n(16999), i = n(67861), o = n(12059), s = (0, i.ab)(function({ store: e2, ...t2 }) {
    let n2 = (0, r.zG)();
    return e2 = e2 || n2, t2 = { ...t2, ref: (0, o.SV)(null == e2 ? void 0 : e2.setAnchorElement, t2.ref) };
  });
  (0, i.Rf)(function(e2) {
    let t2 = s(e2);
    return (0, i.n)("div", t2);
  });
}, 26575: (e, t, n) => {
  var r = n(73430).navigator, i = r && r.userAgent;
  e.exports = i ? String(i) : "";
}, 26827: (e, t, n) => {
  var r = n(6350), i = n(58759), o = n(53371), s = n(22500), a = n(17915), l = n(6531), u = n(30930), c = n(8681), d = Object.getOwnPropertyDescriptor;
  t.f = r ? d : function(e2, t2) {
    if (e2 = a(e2), t2 = l(t2), c) try {
      return d(e2, t2);
    } catch (e3) {
    }
    if (u(e2, t2)) return s(!i(o.f, e2, t2), e2[t2]);
  };
}, 27281: (e, t, n) => {
  n.d(t, { aT: () => m, dK: () => f });
  var r = n(48501), i = n(77647), o = n(32617), s = n(67861), a = n(12059), l = n(94270), u = n(53239), c = n(37034), d = n(80263);
  function h(e2, t2) {
    let n2 = setTimeout(t2, e2);
    return () => clearTimeout(n2);
  }
  function p(...e2) {
    return e2.join(", ").split(", ").reduce((e3, t2) => {
      let n2 = t2.endsWith("ms") ? 1 : 1e3, r2 = Number.parseFloat(t2 || "0s") * n2;
      return r2 > e3 ? r2 : e3;
    }, 0);
  }
  function f(e2, t2, n2) {
    return !n2 && false !== t2 && (!e2 || !!t2);
  }
  var m = (0, s.ab)(function({ store: e2, alwaysVisible: t2, ...n2 }) {
    let s2 = (0, i.vO)();
    e2 = e2 || s2, (0, l.V1)(e2, false);
    let m2 = (0, u.useRef)(null), g2 = (0, a.Bi)(n2.id), [v, y] = (0, u.useState)(null), D = e2.useState("open"), b = e2.useState("mounted"), w = e2.useState("animated"), x = e2.useState("contentElement"), k = (0, o.O$)(e2.disclosure, "contentElement");
    (0, a.UQ)(() => {
      m2.current && (null == e2 || e2.setContentElement(m2.current));
    }, [e2]), (0, a.UQ)(() => {
      let t3;
      return null == e2 || e2.setState("animated", (e3) => (t3 = e3, true)), () => {
        void 0 !== t3 && (null == e2 || e2.setState("animated", t3));
      };
    }, [e2]), (0, a.UQ)(() => {
      if (w) {
        var e3;
        let t3;
        return (null == x ? void 0 : x.isConnected) ? (e3 = () => {
          y(D ? "enter" : b ? "leave" : null);
        }, t3 = requestAnimationFrame(() => {
          t3 = requestAnimationFrame(e3);
        }), () => cancelAnimationFrame(t3)) : void y(null);
      }
    }, [w, x, D, b]), (0, a.UQ)(() => {
      if (!e2 || !w || !v || !x) return;
      let t3 = () => null == e2 ? void 0 : e2.setState("animating", false), n3 = () => (0, c.flushSync)(t3);
      if ("leave" === v && D || "enter" === v && !D) return;
      if ("number" == typeof w) return h(w, n3);
      let { transitionDuration: r2, animationDuration: i2, transitionDelay: o2, animationDelay: s3 } = getComputedStyle(x), { transitionDuration: a2 = "0", animationDuration: l2 = "0", transitionDelay: u2 = "0", animationDelay: d2 = "0" } = k ? getComputedStyle(k) : {}, f2 = p(o2, s3, u2, d2) + p(r2, i2, a2, l2);
      if (!f2) {
        "enter" === v && e2.setState("animated", false), t3();
        return;
      }
      return h(Math.max(f2 - 1e3 / 60, 0), n3);
    }, [e2, w, x, k, D, v]);
    let E = f(b, (n2 = (0, a.w7)(n2, (t3) => (0, d.jsx)(r.XP, { value: e2, children: t3 }), [e2])).hidden, t2), S = n2.style, C = (0, u.useMemo)(() => E ? { ...S, display: "none" } : S, [E, S]);
    return n2 = { id: g2, "data-open": D || void 0, "data-enter": "enter" === v || void 0, "data-leave": "leave" === v || void 0, hidden: E, ...n2, ref: (0, a.SV)(g2 ? e2.setContentElement : null, m2, n2.ref), style: C }, (0, l.HR)(n2);
  }), g = (0, s.Rf)(function(e2) {
    let t2 = m(e2);
    return (0, s.n)("div", t2);
  });
  (0, s.Rf)(function({ unmountOnHide: e2, ...t2 }) {
    let n2 = (0, i.vO)(), r2 = t2.store || n2;
    return false === (0, o.O$)(r2, (t3) => !e2 || (null == t3 ? void 0 : t3.mounted)) ? null : (0, d.jsx)(g, { ...t2 });
  });
}, 28083: (e, t, n) => {
  n(80222), e.exports = n(78514);
}, 28430: (e, t, n) => {
  var r = n(73430), i = n(77191), o = r.WeakMap;
  e.exports = i(o) && /native code/.test(String(o));
}, 29875: (e, t, n) => {
  var r = n(6350), i = n(64013);
  e.exports = r && i(function() {
    return 42 !== Object.defineProperty(function() {
    }, "prototype", { value: 42, writable: false }).prototype;
  });
}, 30073: (e, t, n) => {
  var r = n(73430), i = n(62841), o = n(30930), s = n(86178), a = n(68219), l = n(79182), u = r.Symbol, c = i("wks"), d = l ? u.for || u : u && u.withoutSetter || s;
  e.exports = function(e2) {
    return o(c, e2) || (c[e2] = a && o(u, e2) ? u[e2] : d("Symbol." + e2)), c[e2];
  };
}, 30294: (e, t, n) => {
  n.r(t), n.d(t, { getDate: () => a, getUnixTime: () => l, humanizeDuration: () => u });
  var r = n(22632);
  let i = ["", "k", "M", "G", "T", "P", "E", "Z", "Y"], o = ["", "m", "\u03BC", "n", "p", "f", "a", "z", "y"], s = (e2, t2 = 0) => {
    let n2 = 0 === e2 ? 0 : r.log10(e2), s2 = 0;
    for (; n2 < 3 * s2 && t2 > -8; ) t2--, s2--;
    for (; n2 >= 3 + 3 * s2 && t2 < 8; ) t2++, s2++;
    let a2 = t2 < 0 ? o[-t2] : i[t2];
    return { n: r.round((s2 > 0 ? e2 / r.exp10(3 * s2) : e2 * r.exp10(-3 * s2)) * 1e12) / 1e12, prefix: a2 };
  }, a = () => /* @__PURE__ */ new Date(), l = Date.now, u = (e2) => {
    if (e2 < 6e4) {
      let t3 = s(e2, -1);
      return r.round(100 * t3.n) / 100 + t3.prefix + "s";
    }
    let t2 = (e2 = r.floor(e2 / 1e3)) % 60, n2 = r.floor(e2 / 60) % 60, i2 = r.floor(e2 / 3600) % 24, o2 = r.floor(e2 / 86400);
    return o2 > 0 ? o2 + "d" + (i2 > 0 || n2 > 30 ? " " + (n2 > 30 ? i2 + 1 : i2) + "h" : "") : i2 > 0 ? i2 + "h" + (n2 > 0 || t2 > 30 ? " " + (t2 > 30 ? n2 + 1 : n2) + "min" : "") : n2 + "min" + (t2 > 0 ? " " + t2 + "s" : "");
  };
}, 30930: (e, t, n) => {
  var r = n(83602), i = n(83191), o = r({}.hasOwnProperty);
  e.exports = Object.hasOwn || function(e2, t2) {
    return o(i(e2), t2);
  };
}, 31038: (e, t, n) => {
  let r;
  n.d(t, { dn: () => v, Bd: () => p, WI: () => D });
  var i = n(78240), o = n(13995);
  let s = (e2) => void 0 === e2 ? null : e2;
  class a {
    constructor() {
      this.map = /* @__PURE__ */ new Map();
    }
    setItem(e2, t2) {
      this.map.set(e2, t2);
    }
    getItem(e2) {
      return this.map.get(e2);
    }
  }
  let l = new a();
  try {
    "undefined" != typeof localStorage && localStorage && (l = localStorage);
  } catch (e2) {
  }
  let u = l;
  var c = n(60122), d = n(23727);
  let h = void 0 !== d && d.release && /node|io\.js/.test(d.release.name) && "[object process]" === Object.prototype.toString.call(void 0 !== d ? d : 0), p = "undefined" != typeof window && "undefined" != typeof document && !h;
  "undefined" != typeof navigator && /Mac/.test(navigator.platform);
  let f = [], m = () => {
    if (void 0 === r) if (h) {
      r = i.create();
      let e2 = d.argv, t2 = null;
      for (let n2 = 0; n2 < e2.length; n2++) {
        let i2 = e2[n2];
        "-" === i2[0] ? (null !== t2 && r.set(t2, ""), t2 = i2) : null !== t2 ? (r.set(t2, i2), t2 = null) : f.push(i2);
      }
      null !== t2 && r.set(t2, "");
    } else "object" == typeof location ? (r = i.create(), (location.search || "?").slice(1).split("&").forEach((e2) => {
      if (0 !== e2.length) {
        let [t2, n2] = e2.split("=");
        r.set(`--${o.fromCamelCase(t2, "-")}`, n2), r.set(`-${o.fromCamelCase(t2, "-")}`, n2);
      }
    })) : r = i.create();
    return r;
  }, g = (e2) => m().has(e2), v = (e2) => h ? s(d.env[e2.toUpperCase().replaceAll("-", "_")]) : s(u.getItem(e2)), y = (e2) => g("--" + e2) || null !== v(e2);
  y("production");
  let D = h && c.isOneOf(d.env.FORCE_COLOR, ["true", "1", "2"]) || !g("--no-colors") && !y("no-color") && (!h || d.stdout.isTTY) && (!h || g("--color") || null !== v("COLORTERM") || (v("TERM") || "").includes("color"));
}, 31127: (e) => {
  e.exports = {};
}, 31763: (e, t, n) => {
  n.d(t, { RI: () => r, T9: () => s, jk: () => o, sj: () => a, tn: () => i });
  let r = Math.floor, i = Math.abs, o = (e2, t2) => e2 < t2 ? e2 : t2, s = (e2, t2) => e2 > t2 ? e2 : t2, a = (e2) => 0 !== e2 ? e2 < 0 : 1 / e2 < 0;
}, 32192: (e, t, n) => {
  n.d(t, { D: () => h });
  var r = n(16999), i = n(67861), o = n(94270), s = n(53239), a = n(80263), l = { top: "4,10 8,6 12,10", right: "6,4 10,8 6,12", bottom: "4,6 8,10 12,6", left: "10,4 6,8 10,12" }, u = (0, i.ab)(function({ store: e2, placement: t2, ...n2 }) {
    let i2 = (0, r.C_)();
    e2 = e2 || i2, (0, o.V1)(e2, false);
    let u2 = l[e2.useState((e3) => t2 || e3.placement).split("-")[0]];
    return n2 = { children: (0, s.useMemo)(() => (0, a.jsx)("svg", { display: "block", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5, viewBox: "0 0 16 16", height: "1em", width: "1em", children: (0, a.jsx)("polyline", { points: u2 }) }), [u2]), "aria-hidden": true, ...n2, style: { width: "1em", height: "1em", pointerEvents: "none", ...n2.style } }, (0, o.HR)(n2);
  });
  (0, i.Rf)(function(e2) {
    let t2 = u(e2);
    return (0, i.n)("span", t2);
  });
  var c = n(46947), d = (0, i.ab)(function({ store: e2, ...t2 }) {
    let n2 = (0, c.KZ)();
    return t2 = u({ store: e2 = e2 || n2, ...t2 });
  }), h = (0, i.Rf)(function(e2) {
    let t2 = d(e2);
    return (0, i.n)("span", t2);
  });
}, 32617: (e, t, n) => {
  n.d(t, { O$: () => u, PX: () => c, Pj: () => h, Tz: () => d });
  var r = n(12059), i = n(94270), o = n(52012), s = n(53239), { useSyncExternalStore: a } = n(19840), l = () => () => {
  };
  function u(e2, t2 = i.D_) {
    let n2 = s.useCallback((t3) => e2 ? (0, o.B1)(e2, null, t3) : l(), [e2]), r2 = () => {
      let n3 = "string" == typeof t2 ? t2 : null, r3 = "function" == typeof t2 ? t2 : null, o2 = null == e2 ? void 0 : e2.getState();
      return r3 ? r3(o2) : o2 && n3 && (0, i.mQ)(o2, n3) ? o2[n3] : void 0;
    };
    return a(n2, r2, r2);
  }
  function c(e2, t2) {
    let n2 = s.useRef({}), r2 = s.useCallback((t3) => e2 ? (0, o.B1)(e2, null, t3) : l(), [e2]), u2 = () => {
      let r3 = null == e2 ? void 0 : e2.getState(), o2 = false, s2 = n2.current;
      for (let e3 in t2) {
        let n3 = t2[e3];
        if ("function" == typeof n3) {
          let t3 = n3(r3);
          t3 !== s2[e3] && (s2[e3] = t3, o2 = true);
        }
        if ("string" == typeof n3) {
          if (!r3 || !(0, i.mQ)(r3, n3)) continue;
          let t3 = r3[n3];
          t3 !== s2[e3] && (s2[e3] = t3, o2 = true);
        }
      }
      return o2 && (n2.current = { ...s2 }), n2.current;
    };
    return a(r2, u2, u2);
  }
  function d(e2, t2, n2, s2) {
    let a2 = (0, i.mQ)(t2, n2) ? t2[n2] : void 0, l2 = s2 ? t2[s2] : void 0, u2 = (0, r.hX)({ value: a2, setValue: l2 });
    (0, r.UQ)(() => (0, o.OH)(e2, [n2], (e3, t3) => {
      let { value: r2, setValue: i2 } = u2.current;
      i2 && e3[n2] !== t3[n2] && e3[n2] !== r2 && i2(e3[n2]);
    }), [e2, n2]), (0, r.UQ)(() => {
      if (void 0 !== a2) return e2.setState(n2, a2), (0, o.vA)(e2, [n2], () => {
        void 0 !== a2 && e2.setState(n2, a2);
      });
    });
  }
  function h(e2, t2) {
    let [n2, i2] = s.useState(() => e2(t2));
    (0, r.UQ)(() => (0, o.Ts)(n2), [n2]);
    let a2 = s.useCallback((e3) => u(n2, e3), [n2]);
    return [s.useMemo(() => ({ ...n2, useState: a2 }), [n2, a2]), (0, r._q)(() => {
      i2((n3) => e2({ ...t2, ...n3.getState() }));
    })];
  }
}, 33192: (e, t, n) => {
  var r = n(77191);
  e.exports = function(e2) {
    return "object" == typeof e2 ? null !== e2 : r(e2);
  };
}, 34201: (e, t, n) => {
  n.d(t, { G: () => v });
  var r = n(93390), i = n(26268), o = n(8912), s = n(67861), a = n(12059), l = n(12071), u = n(65690), c = n(73857), d = n(94270), h = n(52012), p = n(53239);
  function f(e2, t2, n2) {
    if (!n2) return false;
    let r2 = e2.find((e3) => !e3.disabled && e3.value);
    return (null == r2 ? void 0 : r2.value) === t2;
  }
  function m(e2, t2) {
    return !!t2 && null != e2 && (e2 = (0, d.J2)(e2), t2.length > e2.length && 0 === t2.toLowerCase().indexOf(e2.toLowerCase()));
  }
  var g = (0, s.ab)(function({ store: e2, focusable: t2 = true, autoSelect: n2 = false, getAutoSelectId: s2, setValueOnChange: g2, showMinLength: v2 = 0, showOnChange: y, showOnMouseDown: D, showOnClick: b = D, showOnKeyDown: w, showOnKeyPress: x = w, blurActiveItemOnClick: k, setValueOnClick: E = true, moveOnKeyPress: S = true, autoComplete: C = "list", ...F }) {
    let A = (0, o.PV)();
    e2 = e2 || A, (0, d.V1)(e2, false);
    let T = (0, p.useRef)(null), [O, M] = (0, a.CH)(), R = (0, p.useRef)(false), I = (0, p.useRef)(false), B = e2.useState((e3) => e3.virtualFocus && n2), P = "inline" === C || "both" === C, [_, N] = (0, p.useState)(P);
    (0, a.Kp)(() => {
      P && N(true);
    }, [P]);
    let $ = e2.useState("value"), L = (0, p.useRef)(void 0);
    (0, p.useEffect)(() => (0, h.OH)(e2, ["selectedValue", "activeId"], (e3, t3) => {
      L.current = t3.selectedValue;
    }), []);
    let j = e2.useState((e3) => {
      var t3;
      if (P && _) {
        if (e3.activeValue && Array.isArray(e3.selectedValue) && (e3.selectedValue.includes(e3.activeValue) || (null == (t3 = L.current) ? void 0 : t3.includes(e3.activeValue)))) return;
        return e3.activeValue;
      }
    }), z = e2.useState("renderedItems"), U = e2.useState("open"), V = e2.useState("contentElement"), H = (0, p.useMemo)(() => {
      if (!P || !_) return $;
      if (f(z, j, B)) {
        if (m($, j)) {
          let e3 = (null == j ? void 0 : j.slice($.length)) || "";
          return $ + e3;
        }
        return $;
      }
      return j || $;
    }, [P, _, z, j, B, $]);
    (0, p.useEffect)(() => {
      let e3 = T.current;
      if (!e3) return;
      let t3 = () => N(true);
      return e3.addEventListener("combobox-item-move", t3), () => {
        e3.removeEventListener("combobox-item-move", t3);
      };
    }, []), (0, p.useEffect)(() => {
      if (!P || !_ || !j || !f(z, j, B) || !m($, j)) return;
      let e3 = d.lQ;
      return queueMicrotask(() => {
        let t3 = T.current;
        if (!t3) return;
        let { start: n3, end: r2 } = (0, l.Zy)(t3), i2 = $.length, o2 = j.length;
        (0, l.eG)(t3, i2, o2), e3 = () => {
          if (!(0, c.AJ)(t3)) return;
          let { start: e4, end: s3 } = (0, l.Zy)(t3);
          e4 === i2 && s3 === o2 && (0, l.eG)(t3, n3, r2);
        };
      }), () => e3();
    }, [O, P, _, j, z, B, $]);
    let q = (0, p.useRef)(null), W = (0, a._q)(s2), J = (0, p.useRef)(null);
    (0, p.useEffect)(() => {
      if (!U || !V) return;
      let t3 = (0, l.qj)(V);
      if (!t3) return;
      q.current = t3;
      let n3 = () => {
        R.current = false;
      }, r2 = () => {
        if (!e2 || !R.current) return;
        let { activeId: t4 } = e2.getState();
        null !== t4 && t4 !== J.current && (R.current = false);
      }, i2 = { passive: true, capture: true };
      return t3.addEventListener("wheel", n3, i2), t3.addEventListener("touchmove", n3, i2), t3.addEventListener("scroll", r2, i2), () => {
        t3.removeEventListener("wheel", n3, true), t3.removeEventListener("touchmove", n3, true), t3.removeEventListener("scroll", r2, true);
      };
    }, [U, V, e2]), (0, a.UQ)(() => {
      $ && (I.current || (R.current = true));
    }, [$]), (0, a.UQ)(() => {
      "always" !== B && U || (R.current = U);
    }, [B, U]);
    let K = e2.useState("resetValueOnSelect");
    (0, a.w5)(() => {
      var t3, n3;
      let r2 = R.current;
      if (!e2 || !U || !r2 && !K) return;
      let { baseElement: i2, contentElement: o2, activeId: s3 } = e2.getState();
      if (!i2 || (0, c.AJ)(i2)) {
        if (null == o2 ? void 0 : o2.hasAttribute("data-placing")) {
          let e3 = new MutationObserver(M);
          return e3.observe(o2, { attributeFilter: ["data-placing"] }), () => e3.disconnect();
        }
        if (B && r2) {
          let n4 = W(z), r3 = void 0 !== n4 ? n4 : null != (t3 = (function(e3) {
            let t4 = e3.find((e4) => {
              var t5;
              return !e4.disabled && (null == (t5 = e4.element) ? void 0 : t5.getAttribute("role")) !== "tab";
            });
            return null == t4 ? void 0 : t4.id;
          })(z)) ? t3 : e2.first();
          J.current = r3, e2.move(null != r3 ? r3 : null);
        } else {
          let t4 = null == (n3 = e2.item(s3 || e2.first())) ? void 0 : n3.element;
          t4 && "scrollIntoView" in t4 && t4.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }
    }, [e2, U, O, $, B, K, W, z]), (0, p.useEffect)(() => {
      if (!P) return;
      let t3 = T.current;
      if (!t3) return;
      let n3 = [t3, V].filter((e3) => !!e3), r2 = (t4) => {
        n3.every((e3) => (0, u.aG)(t4, e3)) && (null == e2 || e2.setValue(H));
      };
      for (let e3 of n3) e3.addEventListener("focusout", r2);
      return () => {
        for (let e3 of n3) e3.removeEventListener("focusout", r2);
      };
    }, [P, V, e2, H]);
    let Q = (e3) => e3.currentTarget.value.length >= v2, Z = F.onChange, G = (0, a.O4)(null != y ? y : Q), X = (0, a.O4)(null != g2 ? g2 : !e2.tag), ee = (0, a._q)((t3) => {
      if (null == Z || Z(t3), t3.defaultPrevented || !e2) return;
      let n3 = t3.currentTarget, { value: r2, selectionStart: i2, selectionEnd: o2 } = n3, s3 = t3.nativeEvent;
      if (R.current = true, "input" === s3.type && (s3.isComposing && (R.current = false, I.current = true), P)) {
        let e3 = "insertText" === s3.inputType || "insertCompositionText" === s3.inputType, t4 = i2 === r2.length;
        N(e3 && t4);
      }
      if (X(t3)) {
        let t4 = r2 === e2.getState().value;
        e2.setValue(r2), queueMicrotask(() => {
          (0, l.eG)(n3, i2, o2);
        }), P && B && t4 && M();
      }
      G(t3) && e2.show(), B && R.current || e2.setActiveId(null);
    }), et = F.onCompositionEnd, en = (0, a._q)((e3) => {
      R.current = true, I.current = false, null == et || et(e3), !e3.defaultPrevented && B && M();
    }), er = F.onMouseDown, ei = (0, a.O4)(null != k ? k : () => !!(null == e2 ? void 0 : e2.getState().includesBaseElement)), eo = (0, a.O4)(E), es = (0, a.O4)(null != b ? b : Q), ea = (0, a._q)((t3) => {
      null == er || er(t3), t3.defaultPrevented || t3.button || t3.ctrlKey || e2 && (ei(t3) && e2.setActiveId(null), eo(t3) && e2.setValue(H), es(t3) && (0, u.nz)(t3.currentTarget, "mouseup", e2.show));
    }), el = F.onKeyDown, eu = (0, a.O4)(null != x ? x : Q), ec = (0, a._q)((t3) => {
      if (null == el || el(t3), t3.repeat || (R.current = false), t3.defaultPrevented || t3.ctrlKey || t3.altKey || t3.shiftKey || t3.metaKey || !e2) return;
      let { open: n3 } = e2.getState();
      !n3 && ("ArrowUp" === t3.key || "ArrowDown" === t3.key) && eu(t3) && (t3.preventDefault(), e2.show());
    }), ed = F.onBlur, eh = (0, a._q)((e3) => {
      if (R.current = false, null == ed || ed(e3), e3.defaultPrevented) return;
    }), ep = (0, a.Bi)(F.id), ef = e2.useState((e3) => null === e3.activeId);
    return F = { id: ep, role: "combobox", "aria-autocomplete": "inline" === C || "list" === C || "both" === C || "none" === C ? C : void 0, "aria-haspopup": (0, l.Tc)(V, "listbox"), "aria-expanded": U, "aria-controls": null == V ? void 0 : V.id, "data-active-item": ef || void 0, value: H, ...F, ref: (0, a.SV)(T, F.ref), onChange: ee, onCompositionEnd: en, onMouseDown: ea, onKeyDown: ec, onBlur: eh }, F = (0, r.T)({ store: e2, focusable: t2, ...F, moveOnKeyPress: (e3) => !(0, d.zO)(S, e3) && (P && N(true), true) }), { autoComplete: "off", ...F = (0, i.E)({ store: e2, ...F }) };
  }), v = (0, s.Rf)(function(e2) {
    let t2 = g(e2);
    return (0, s.n)("input", t2);
  });
}, 34381: (e, t, n) => {
  n.d(t, { D: () => p });
  var r = n(80334), i = n(67861), o = n(12059), s = n(12071), a = n(65690), l = n(94270), u = n(62104), c = n(53239);
  function d(e2) {
    if (!e2.isTrusted) return false;
    let t2 = e2.currentTarget;
    return "Enter" === e2.key ? (0, s.Bm)(t2) || "SUMMARY" === t2.tagName || "A" === t2.tagName : " " === e2.key && ((0, s.Bm)(t2) || "SUMMARY" === t2.tagName || "INPUT" === t2.tagName || "SELECT" === t2.tagName);
  }
  var h = /* @__PURE__ */ Symbol("command"), p = (0, i.ab)(function({ clickOnEnter: e2 = true, clickOnSpace: t2 = true, ...n2 }) {
    let i2 = (0, c.useRef)(null), [p2, f] = (0, c.useState)(false);
    (0, c.useEffect)(() => {
      i2.current && f((0, s.Bm)(i2.current));
    }, []);
    let [m, g] = (0, c.useState)(false), v = (0, c.useRef)(false), y = (0, l.$f)(n2), [D, b] = (0, o.P1)(n2, h, true), w = n2.onKeyDown, x = (0, o._q)((n3) => {
      null == w || w(n3);
      let r2 = n3.currentTarget;
      if (n3.defaultPrevented || D || y || !(0, a.uh)(n3) || (0, s.mB)(r2) || r2.isContentEditable) return;
      let i3 = e2 && "Enter" === n3.key, o2 = t2 && " " === n3.key, l2 = "Enter" === n3.key && !e2, c2 = " " === n3.key && !t2;
      if (l2 || c2) return void n3.preventDefault();
      if (i3 || o2) {
        let e3 = d(n3);
        if (i3) {
          if (!e3) {
            n3.preventDefault();
            let { view: e4, ...t3 } = n3, i4 = () => (0, a.hY)(r2, t3);
            (0, u.gm)() ? (0, a.nz)(r2, "keyup", i4) : queueMicrotask(i4);
          }
        } else o2 && (v.current = true, e3 || (n3.preventDefault(), g(true)));
      }
    }), k = n2.onKeyUp, E = (0, o._q)((e3) => {
      if (null == k || k(e3), e3.defaultPrevented || D || y || e3.metaKey) return;
      let n3 = t2 && " " === e3.key;
      if (v.current && n3 && (v.current = false, !d(e3))) {
        e3.preventDefault(), g(false);
        let t3 = e3.currentTarget, { view: n4, ...r2 } = e3;
        queueMicrotask(() => (0, a.hY)(t3, r2));
      }
    });
    return n2 = { "data-active": m || void 0, type: p2 ? "button" : void 0, ...b, ...n2, ref: (0, o.SV)(i2, n2.ref), onKeyDown: x, onKeyUp: E }, n2 = (0, r.Wc)(n2);
  });
  (0, i.Rf)(function(e2) {
    let t2 = p(e2);
    return (0, i.n)("button", t2);
  });
}, 34461: (e, t, n) => {
  n(74719), e.exports = n(78507)("Array", "findLastIndex");
}, 34556: (e, t, n) => {
  n.d(t, { vC: () => k });
  var r = n(53239);
  n(80263);
  let i = ["shift", "alt", "meta", "mod", "ctrl", "control"], o = { esc: "escape", return: "enter", left: "arrowleft", right: "arrowright", up: "arrowup", down: "arrowdown", ShiftLeft: "shift", ShiftRight: "shift", AltLeft: "alt", AltRight: "alt", MetaLeft: "meta", MetaRight: "meta", OSLeft: "meta", OSRight: "meta", ControlLeft: "ctrl", ControlRight: "ctrl" };
  function s(e2) {
    return (o[e2.trim()] || e2.trim()).toLowerCase().replace(/key|digit|numpad/, "");
  }
  function a(e2) {
    return i.includes(e2);
  }
  function l(e2, t2 = ",") {
    return e2.toLowerCase().split(t2);
  }
  function u(e2, t2 = "+", n2 = ">", r2 = false, o2) {
    let a2 = [], l2 = false;
    (e2 = e2.trim()).includes(n2) ? (l2 = true, a2 = e2.toLocaleLowerCase().split(n2).map((e3) => s(e3))) : a2 = e2.toLocaleLowerCase().split(t2).map((e3) => s(e3));
    let c2 = { alt: a2.includes("alt"), ctrl: a2.includes("ctrl") || a2.includes("control"), shift: a2.includes("shift"), meta: a2.includes("meta"), mod: a2.includes("mod"), useKey: r2 }, d2 = a2.filter((e3) => !i.includes(e3));
    return { ...c2, keys: d2, description: o2, isSequence: l2, hotkey: e2 };
  }
  "u" > typeof document && (document.addEventListener("keydown", (e2) => {
    void 0 !== e2.code && h([s(e2.code)]);
  }), document.addEventListener("keyup", (e2) => {
    void 0 !== e2.code && p([s(e2.code)]);
  })), "u" > typeof window && (window.addEventListener("blur", () => {
    c.clear();
  }), window.addEventListener("contextmenu", () => {
    setTimeout(() => {
      c.clear();
    }, 0);
  }));
  let c = /* @__PURE__ */ new Set();
  function d(e2) {
    return Array.isArray(e2);
  }
  function h(e2) {
    let t2 = Array.isArray(e2) ? e2 : [e2];
    c.has("meta") && c.forEach((e3) => !a(e3) && c.delete(e3.toLowerCase())), t2.forEach((e3) => c.add(e3.toLowerCase()));
  }
  function p(e2) {
    let t2 = Array.isArray(e2) ? e2 : [e2];
    "meta" === e2 ? c.clear() : t2.forEach((e3) => c.delete(e3.toLowerCase()));
  }
  let f = ["input", "textarea", "select", "searchbox", "slider", "spinbutton", "menuitem", "menuitemcheckbox", "menuitemradio", "option", "radio", "textbox"];
  function m(e2, t2 = false) {
    var n2;
    let r2, i2, { target: o2, composed: s2 } = e2;
    return (n2 = o2).tagName && !n2.tagName.startsWith("-") && n2.tagName.includes("-") && s2 ? (r2 = e2.composedPath()[0] && e2.composedPath()[0].tagName, i2 = e2.composedPath()[0] && e2.composedPath()[0].role) : (r2 = o2 && o2.tagName, i2 = o2 && o2.role), d(t2) ? !!(r2 && t2 && t2.some((e3) => e3.toLowerCase() === r2.toLowerCase() || e3 === i2)) : !!(r2 && t2 && t2);
  }
  let g = (e2, t2, n2 = false) => {
    let { alt: r2, meta: i2, mod: o2, shift: a2, ctrl: l2, keys: u2, useKey: h2 } = t2, { code: p2, key: f2, ctrlKey: m2, metaKey: g2, shiftKey: v2, altKey: y2 } = e2, D2 = s(p2);
    if (h2 && u2?.length === 1 && u2.includes(f2)) return true;
    if (!u2?.includes(D2) && !["ctrl", "control", "unknown", "meta", "alt", "shift", "os"].includes(D2)) return false;
    if (!n2) {
      if (r2 !== y2 && "alt" !== D2 || a2 !== v2 && "shift" !== D2) return false;
      if (o2) {
        if (!g2 && !m2) return false;
      } else if (i2 !== g2 && "meta" !== D2 && "os" !== D2 || l2 !== m2 && "ctrl" !== D2 && "control" !== D2) return false;
    }
    return !!(u2 && 1 === u2.length && u2.includes(D2)) || (u2 ? (function(e3, t3 = ",") {
      return (d(e3) ? e3 : e3.split(t3)).every((e4) => c.has(e4.trim().toLowerCase()));
    })(u2) : !u2);
  }, v = (0, r.createContext)(void 0), y = () => (0, r.useContext)(v), D = (0, r.createContext)({ hotkeys: [], activeScopes: [], toggleScope: () => {
  }, enableScope: () => {
  }, disableScope: () => {
  } }), b = () => (0, r.useContext)(D), w = (e2) => {
    e2.stopPropagation(), e2.preventDefault(), e2.stopImmediatePropagation();
  }, x = "u" > typeof window ? r.useLayoutEffect : r.useEffect;
  function k(e2, t2, n2, i2) {
    let o2 = (0, r.useRef)(null), c2 = (0, r.useRef)(false), v2 = Array.isArray(n2) ? Array.isArray(i2) ? void 0 : i2 : n2, D2 = d(e2) ? e2.join(v2?.delimiter) : e2, k2 = Array.isArray(n2) ? n2 : Array.isArray(i2) ? i2 : void 0, E = (0, r.useCallback)(t2, k2 ?? []), S = (0, r.useRef)(E);
    k2 ? S.current = E : S.current = t2;
    let C = (function(e3) {
      let t3 = (0, r.useRef)(void 0);
      return (function e4(t4, n3) {
        return t4 && n3 && "object" == typeof t4 && "object" == typeof n3 ? Object.keys(t4).length === Object.keys(n3).length && Object.keys(t4).reduce((r2, i3) => r2 && e4(t4[i3], n3[i3]), true) : t4 === n3;
      })(t3.current, e3) || (t3.current = e3), t3.current;
    })(v2), { activeScopes: F } = b(), A = y();
    return x(() => {
      var e3;
      if (C?.enabled === false || (e3 = C?.scopes, 0 === F.length && e3 ? (console.warn('A hotkey has the "scopes" option set, however no active scopes were found. If you want to use the global scopes feature, you need to wrap your app in a <HotkeysProvider>'), false) : !(!e3 || F.some((t4) => e3.includes(t4)) || F.includes("*")))) return;
      let t3 = [], n3, r2 = (e4, r3 = false) => {
        if (!(m(e4, f) && !m(e4, C?.enableOnFormTags))) {
          if (null !== o2.current) {
            let t4 = o2.current.getRootNode();
            if ((t4 instanceof Document || t4 instanceof ShadowRoot) && t4.activeElement !== o2.current && !o2.current.contains(t4.activeElement)) return void w(e4);
          }
          e4.target?.isContentEditable && !C?.enableOnContentEditable || l(D2, C?.delimiter).forEach((i4) => {
            if (i4.includes(C?.splitKey ?? "+") && i4.includes(C?.sequenceSplitKey ?? ">")) return void console.warn(`Hotkey ${i4} contains both ${C?.splitKey ?? "+"} and ${C?.sequenceSplitKey ?? ">"} which is not supported.`);
            let o3 = u(i4, C?.splitKey, C?.sequenceSplitKey, C?.useKey, C?.description);
            if (o3.isSequence) {
              n3 = setTimeout(() => {
                t3 = [];
              }, C?.sequenceTimeoutMs ?? 1e3);
              let r4 = o3.useKey ? e4.key : s(e4.code);
              if (a(r4.toLowerCase())) return;
              if (t3.push(r4), r4 !== o3.keys?.[t3.length - 1]) {
                t3 = [], n3 && clearTimeout(n3);
                return;
              }
              t3.length === o3.keys?.length && (S.current(e4, o3), n3 && clearTimeout(n3), t3 = []);
            } else if (g(e4, o3, C?.ignoreModifiers) || o3.keys?.includes("*")) {
              var l2, d3;
              if (C?.ignoreEventWhen?.(e4) || r3 && c2.current) return;
              if (("function" == typeof (l2 = C?.preventDefault) && l2(e4, o3) || true === l2) && e4.preventDefault(), "function" == typeof (d3 = C?.enabled) ? !d3(e4, o3) : true !== d3 && void 0 !== d3) return void w(e4);
              S.current(e4, o3), r3 || (c2.current = true);
            }
          });
        }
      }, i3 = (e4) => {
        void 0 !== e4.code && (h(s(e4.code)), (C?.keydown === void 0 && C?.keyup !== true || C?.keydown) && r2(e4));
      }, d2 = (e4) => {
        void 0 !== e4.code && (p(s(e4.code)), c2.current = false, C?.keyup && r2(e4, true));
      }, y2 = o2.current || v2?.document || document;
      return y2.addEventListener("keyup", d2, v2?.eventListenerOptions), y2.addEventListener("keydown", i3, v2?.eventListenerOptions), A && l(D2, C?.delimiter).forEach((e4) => A.addHotkey(u(e4, C?.splitKey, C?.sequenceSplitKey, C?.useKey, C?.description))), () => {
        y2.removeEventListener("keyup", d2, v2?.eventListenerOptions), y2.removeEventListener("keydown", i3, v2?.eventListenerOptions), A && l(D2, C?.delimiter).forEach((e4) => A.removeHotkey(u(e4, C?.splitKey, C?.sequenceSplitKey, C?.useKey, C?.description))), t3 = [], n3 && clearTimeout(n3);
      };
    }, [D2, C, F]), o2;
  }
}, 34669: (e, t, n) => {
  n.d(t, { A: () => r });
  var r = n(7150).ck;
}, 34865: (e, t, n) => {
  n.d(t, { N: () => p });
  var r = n(7423), i = n(52364), o = n(12690), s = n(8912), a = n(32617), l = n(67861), u = n(12071), c = n(94270), d = n(53239), h = (0, l.ab)(function({ store: e2, modal: t2, tabIndex: n2, alwaysVisible: i2, autoFocusOnHide: l2 = true, hideOnInteractOutside: h2 = true, ...p2 }) {
    let f = (0, s.PV)();
    e2 = e2 || f, (0, c.V1)(e2, false);
    let m = e2.useState("baseElement"), g = (0, d.useRef)(false), v = (0, a.O$)(e2.tag, (e3) => null == e3 ? void 0 : e3.renderedItems.length);
    return p2 = (0, o.D)({ store: e2, alwaysVisible: i2, ...p2 }), p2 = (0, r.f)({ store: e2, modal: t2, alwaysVisible: i2, backdrop: false, autoFocusOnShow: false, finalFocus: m, preserveTabOrderAnchor: null, unstable_treeSnapshotKey: v, ...p2, getPersistentElements() {
      var n3;
      let r2 = (null == (n3 = p2.getPersistentElements) ? void 0 : n3.call(p2)) || [];
      if (!t2 || !e2) return r2;
      let { contentElement: i3, baseElement: o2 } = e2.getState();
      if (!o2) return r2;
      let s2 = (0, u.YE)(o2), a2 = [];
      if ((null == i3 ? void 0 : i3.id) && a2.push(`[aria-controls~="${i3.id}"]`), (null == o2 ? void 0 : o2.id) && a2.push(`[aria-controls~="${o2.id}"]`), !a2.length) return [...r2, o2];
      let l3 = a2.join(",");
      return [...r2, ...s2.querySelectorAll(l3)];
    }, autoFocusOnHide: (e3) => !(0, c.zO)(l2, e3) && (!g.current || (g.current = false, false)), hideOnInteractOutside(t3) {
      var n3, r2;
      let i3 = null == e2 ? void 0 : e2.getState(), o2 = null == (n3 = null == i3 ? void 0 : i3.contentElement) ? void 0 : n3.id, s2 = null == (r2 = null == i3 ? void 0 : i3.baseElement) ? void 0 : r2.id;
      if ((function(e3, ...t4) {
        if (!e3) return false;
        if ("id" in e3) {
          let n4 = t4.filter(Boolean).map((e4) => `[aria-controls~="${e4}"]`).join(", ");
          return !!n4 && e3.matches(n4);
        }
        return false;
      })(t3.target, o2, s2)) return false;
      let a2 = "function" == typeof h2 ? h2(t3) : h2;
      return a2 && (g.current = "click" === t3.type), a2;
    } });
  }), p = (0, i.AV)((0, l.Rf)(function(e2) {
    let t2 = h(e2);
    return (0, l.n)("div", t2);
  }), s.PV);
}, 35094: (e, t, n) => {
  var r = n(77191), i = n(85033), o = TypeError;
  e.exports = function(e2) {
    if (r(e2)) return e2;
    throw new o(i(e2) + " is not a function");
  };
}, 35172: (e, t, n) => {
  n.r(t), n.d(t, { copyUint8Array: () => D, createUint8ArrayFromArrayBuffer: () => h, createUint8ArrayFromLen: () => c, createUint8ArrayViewFromArrayBuffer: () => d, decodeAny: () => w, encodeAny: () => b, fromBase64: () => f, fromBase64UrlEncoded: () => g, fromHexString: () => y, shiftNBitsLeft: () => x, toBase64: () => p, toBase64UrlEncoded: () => m, toHexString: () => v });
  var r = n(13995), i = n(31038), o = n(39039), s = n(22632), a = n(12039), l = n(98015), u = n(15599).hp;
  let c = (e2) => new Uint8Array(e2), d = (e2, t2, n2) => new Uint8Array(e2, t2, n2), h = (e2) => new Uint8Array(e2), p = i.Bd ? (e2) => {
    let t2 = "";
    for (let n2 = 0; n2 < e2.byteLength; n2++) t2 += r.fromCharCode(e2[n2]);
    return btoa(t2);
  } : (e2) => u.from(e2.buffer, e2.byteOffset, e2.byteLength).toString("base64"), f = i.Bd ? (e2) => {
    let t2 = atob(e2), n2 = c(t2.length);
    for (let e3 = 0; e3 < t2.length; e3++) n2[e3] = t2.charCodeAt(e3);
    return n2;
  } : (e2) => {
    let t2 = u.from(e2, "base64");
    return d(t2.buffer, t2.byteOffset, t2.byteLength);
  }, m = (e2) => p(e2).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", ""), g = (e2) => f(e2.replaceAll("-", "+").replaceAll("_", "/")), v = (e2) => o.map(e2, (e3) => e3.toString(16).padStart(2, "0")).join(""), y = (e2) => {
    let t2 = e2.length, n2 = new Uint8Array(s.ceil(t2 / 2));
    for (let r2 = 0; r2 < t2; r2 += 2) n2[n2.length - r2 / 2 - 1] = Number.parseInt(e2.slice(t2 - r2 - 2, t2 - r2), 16);
    return n2;
  }, D = (e2) => {
    let t2 = c(e2.byteLength);
    return t2.set(e2), t2;
  }, b = (e2) => a.encode((t2) => a.writeAny(t2, e2)), w = (e2) => l.readAny(l.createDecoder(e2)), x = (e2, t2) => {
    if (0 === t2) return e2;
    e2 = new Uint8Array(e2), e2[0] <<= t2;
    for (let n2 = 1; n2 < e2.length; n2++) e2[n2 - 1] |= e2[n2] >>> 8 - t2, e2[n2] <<= t2;
    return e2;
  };
}, 35441: (e, t, n) => {
  e.exports = n(83602)({}.isPrototypeOf);
}, 35624: (e, t, n) => {
  e.exports = n(97329);
}, 35655: (e, t, n) => {
  n.d(t, { Z: () => a });
  var r = n(68102), i = n(96590), o = (e2) => Array.from(e2.entries()).map(([e3, t2]) => ({ clientId: e3, ...t2.user })), s = () => null, a = r.YY.create({ name: "collaborationCaret", priority: 999, addOptions: () => ({ provider: null, user: { name: null, color: null }, render: (e2) => {
    let t2 = document.createElement("span");
    t2.classList.add("collaboration-carets__caret"), t2.setAttribute("style", `border-color: ${e2.color}`);
    let n2 = document.createElement("div");
    return n2.classList.add("collaboration-carets__label"), n2.setAttribute("style", `background-color: ${e2.color}`), n2.insertBefore(document.createTextNode(e2.name), null), t2.insertBefore(n2, null), t2;
  }, selectionRender: i.v0, onUpdate: s }), onCreate() {
    if (this.options.onUpdate !== s && console.warn('[tiptap warn]: DEPRECATED: The "onUpdate" option is deprecated. Please use `editor.storage.collaborationCaret.users` instead. Read more: https://tiptap.dev/api/extensions/collaboration-caret'), !this.options.provider) throw Error('The "provider" option is required for the CollaborationCaret extension');
  }, addStorage: () => ({ users: [] }), addCommands() {
    return { updateUser: (e2) => () => (this.options.provider.awareness.setLocalStateField("user", e2), true), user: (e2) => ({ editor: t2 }) => (console.warn('[tiptap warn]: DEPRECATED: The "user" command is deprecated. Please use "updateUser" instead. Read more: https://tiptap.dev/api/extensions/collaboration-caret'), t2.commands.updateUser(e2)) };
  }, addProseMirrorPlugins() {
    return [(0, i.Tr)((this.options.provider.awareness.setLocalStateField("user", this.options.user), this.storage.users = o(this.options.provider.awareness.states), this.options.provider.awareness.on("update", () => {
      this.storage.users = o(this.options.provider.awareness.states);
    }), this.options.provider.awareness), { cursorBuilder: this.options.render, selectionBuilder: this.options.selectionRender })];
  } });
}, 35998: (e, t, n) => {
  var r = n(9873), i = TypeError;
  e.exports = function(e2) {
    if (r(e2)) throw new i("Can't call method on " + e2);
    return e2;
  };
}, 39039: (e, t, n) => {
  n.r(t), n.d(t, { appendTo: () => a, copy: () => s, create: () => o, equalFlat: () => d, every: () => u, flatten: () => h, fold: () => f, from: () => l, isArray: () => m, last: () => i, map: () => y, some: () => c, unfold: () => p, unique: () => g, uniqueBy: () => v });
  var r = n(84474);
  let i = (e2) => e2[e2.length - 1], o = () => [], s = (e2) => e2.slice(), a = (e2, t2) => {
    for (let n2 = 0; n2 < t2.length; n2++) e2.push(t2[n2]);
  }, l = Array.from, u = (e2, t2) => {
    for (let n2 = 0; n2 < e2.length; n2++) if (!t2(e2[n2], n2, e2)) return false;
    return true;
  }, c = (e2, t2) => {
    for (let n2 = 0; n2 < e2.length; n2++) if (t2(e2[n2], n2, e2)) return true;
    return false;
  }, d = (e2, t2) => e2.length === t2.length && u(e2, (e3, n2) => e3 === t2[n2]), h = (e2) => f(e2, [], (e3, t2) => e3.concat(t2)), p = (e2, t2) => {
    let n2 = Array(e2);
    for (let r2 = 0; r2 < e2; r2++) n2[r2] = t2(r2, n2);
    return n2;
  }, f = (e2, t2, n2) => e2.reduce(n2, t2), m = Array.isArray, g = (e2) => l(r.from(e2)), v = (e2, t2) => {
    let n2 = r.create(), i2 = [];
    for (let r2 = 0; r2 < e2.length; r2++) {
      let o2 = e2[r2], s2 = t2(o2);
      n2.has(s2) || (n2.add(s2), i2.push(o2));
    }
    return i2;
  }, y = (e2, t2) => {
    let n2 = Array(e2.length);
    for (let r2 = 0; r2 < e2.length; r2++) n2[r2] = t2(e2[r2], r2, e2);
    return n2;
  };
}, 40403: (e, t, n) => {
  n.d(t, { nS: () => T });
  var r = n(39231), i = n(70755), o = n(7832);
  let s = (e2) => i.create((t2, n2) => {
    e2.onerror = (e3) => n2(Error(e3.target.error)), e2.onsuccess = (e3) => t2(e3.target.result);
  }), a = (e2, t2) => i.create((n2, r2) => {
    let i2 = indexedDB.open(e2);
    i2.onupgradeneeded = (e3) => t2(e3.target.result), i2.onerror = (e3) => r2(o.create(e3.target.error)), i2.onsuccess = (e3) => {
      let t3 = e3.target.result;
      t3.onversionchange = () => {
        t3.close();
      }, n2(t3);
    };
  }), l = (e2) => s(indexedDB.deleteDatabase(e2)), u = (e2, t2) => t2.forEach((t3) => e2.createObjectStore.apply(e2, t3)), c = (e2, t2, n2 = "readwrite") => {
    let r2 = e2.transaction(t2, n2);
    return t2.map((e3) => w(r2, e3));
  }, d = (e2, t2) => s(e2.count(t2)), h = (e2, t2) => s(e2.get(t2)), p = (e2, t2) => s(e2.delete(t2)), f = (e2, t2, n2) => s(e2.put(t2, n2)), m = (e2, t2) => s(e2.add(t2)), g = (e2, t2, n2) => s(e2.getAll(t2, n2)), v = (e2, t2, n2) => {
    let r2 = null;
    return b(e2, t2, (e3) => (r2 = e3, false), n2).then(() => r2);
  }, y = (e2, t2 = null) => v(e2, t2, "prev"), D = (e2, t2) => i.create((n2, r2) => {
    e2.onerror = r2, e2.onsuccess = async (e3) => {
      let r3 = e3.target.result;
      if (null === r3 || await t2(r3) === false) return n2();
      r3.continue();
    };
  }), b = (e2, t2, n2, r2 = "next") => D(e2.openKeyCursor(t2, r2), (e3) => n2(e3.key)), w = (e2, t2) => e2.objectStore(t2), x = (e2, t2) => IDBKeyRange.upperBound(e2, t2), k = (e2, t2) => IDBKeyRange.lowerBound(e2, t2);
  var E = n(91027);
  let S = "custom", C = "updates", F = (e2, t2 = () => {
  }, n2 = () => {
  }) => {
    let [i2] = c(e2.db, [C]);
    return g(i2, k(e2._dbref, false)).then((o2) => {
      e2._destroyed || (t2(i2), r.hL(e2.doc, () => {
        o2.forEach((t3) => r.QE(e2.doc, t3));
      }, e2, false), n2(i2));
    }).then(() => y(i2).then((t3) => {
      e2._dbref = t3 + 1;
    })).then(() => d(i2).then((t3) => {
      e2._dbsize = t3;
    })).then(() => i2);
  }, A = (e2, t2 = true) => F(e2).then((n2) => {
    (t2 || e2._dbsize >= 500) && m(n2, r.PR(e2.doc)).then(() => p(n2, x(e2._dbref, true))).then(() => d(n2).then((t3) => {
      e2._dbsize = t3;
    }));
  });
  class T extends E.Observable {
    constructor(e2, t2) {
      super(), this.doc = t2, this.name = e2, this._dbref = 0, this._dbsize = 0, this._destroyed = false, this.db = null, this.synced = false, this._db = a(e2, (e3) => u(e3, [["updates", { autoIncrement: true }], ["custom"]])), this.whenSynced = i.create((e3) => this.on("synced", () => e3(this))), this._db.then((e3) => {
        this.db = e3, F(this, (e4) => m(e4, r.PR(t2)), () => {
          if (this._destroyed) return this;
          this.synced = true, this.emit("synced", [this]);
        });
      }), this._storeTimeout = 1e3, this._storeTimeoutId = null, this._storeUpdate = (e3, t3) => {
        if (this.db && t3 !== this) {
          let [t4] = c(this.db, [C]);
          m(t4, e3), ++this._dbsize >= 500 && (null !== this._storeTimeoutId && clearTimeout(this._storeTimeoutId), this._storeTimeoutId = setTimeout(() => {
            A(this, false), this._storeTimeoutId = null;
          }, this._storeTimeout));
        }
      }, t2.on("update", this._storeUpdate), this.destroy = this.destroy.bind(this), t2.on("destroy", this.destroy);
    }
    destroy() {
      return this._storeTimeoutId && clearTimeout(this._storeTimeoutId), this.doc.off("update", this._storeUpdate), this.doc.off("destroy", this.destroy), this._destroyed = true, this._db.then((e2) => {
        e2.close();
      });
    }
    clearData() {
      return this.destroy().then(() => {
        l(this.name);
      });
    }
    get(e2) {
      return this._db.then((t2) => {
        let [n2] = c(t2, [S], "readonly");
        return h(n2, e2);
      });
    }
    set(e2, t2) {
      return this._db.then((n2) => {
        let [r2] = c(n2, [S]);
        return f(r2, t2, e2);
      });
    }
    del(e2) {
      return this._db.then((t2) => {
        let [n2] = c(t2, [S]);
        return p(n2, e2);
      });
    }
  }
}, 41307: (e, t, n) => {
  n.d(t, { Fq: () => s, Is: () => o });
  var r = n(22632), i = n(45575);
  let o = Number.MAX_SAFE_INTEGER;
  Number.MIN_SAFE_INTEGER, i.BITS31, i.BITS32;
  let s = Number.isInteger || ((e2) => "number" == typeof e2 && isFinite(e2) && r.floor(e2) === e2);
  Number.parseInt;
}, 41353: (e) => {
  var t = Math.ceil, n = Math.floor;
  e.exports = Math.trunc || function(e2) {
    var r = +e2;
    return (r > 0 ? n : t)(r);
  };
}, 41829: (e, t, n) => {
  n.d(t, { N: () => s });
  var r = n(11980), i = n(52012), o = n(94270);
  function s({ popover: e2, ...t2 } = {}) {
    let n2 = (0, i.od)(t2.store, (0, i.cJ)(e2, ["arrowElement", "anchorElement", "contentElement", "popoverElement", "disclosureElement"]));
    (0, i.UE)(t2, n2);
    let a = null == n2 ? void 0 : n2.getState(), l = (0, r.Y)({ ...t2, store: n2 }), u = (0, o.Jh)(t2.placement, null == a ? void 0 : a.placement, "bottom"), c = { ...l.getState(), placement: u, currentPlacement: u, anchorElement: (0, o.Jh)(null == a ? void 0 : a.anchorElement, null), popoverElement: (0, o.Jh)(null == a ? void 0 : a.popoverElement, null), arrowElement: (0, o.Jh)(null == a ? void 0 : a.arrowElement, null), rendered: /* @__PURE__ */ Symbol("rendered") }, d = (0, i.y$)(c, l, n2);
    return { ...l, ...d, setAnchorElement: (e3) => d.setState("anchorElement", e3), setPopoverElement: (e3) => d.setState("popoverElement", e3), setArrowElement: (e3) => d.setState("arrowElement", e3), render: () => d.setState("rendered", /* @__PURE__ */ Symbol("rendered")) };
  }
}, 42637: (e, t, n) => {
  n.d(t, { $I: () => i, LN: () => o, zX: () => s });
  var r = (0, n(67861).B0)(), i = r.useContext;
  r.useScopedContext, r.useProviderContext;
  var o = r.ContextProvider, s = r.ScopedContextProvider;
}, 42688: (e, t, n) => {
  var r = n(83602), i = n(30930), o = n(17915), s = n(57133).indexOf, a = n(31127), l = r([].push);
  e.exports = function(e2, t2) {
    var n2, r2 = o(e2), u = 0, c = [];
    for (n2 in r2) !i(a, n2) && i(r2, n2) && l(c, n2);
    for (; t2.length > u; ) i(r2, n2 = t2[u++]) && (~s(c, n2) || l(c, n2));
    return c;
  };
}, 43299: (e, t, n) => {
  n.d(t, { I: () => O });
  var r = n(46947), i = n(65900), o = n(80334), s = n(67861), a = n(12059), l = n(65690), u = n(94270), c = n(53239), d = (0, s.ab)(function({ store: e2, showOnHover: t2 = true, ...n2 }) {
    let r2 = (0, i.Kw)();
    e2 = e2 || r2, (0, u.V1)(e2, false);
    let s2 = (0, u.$f)(n2), d2 = (0, c.useRef)(0);
    (0, c.useEffect)(() => () => window.clearTimeout(d2.current), []), (0, c.useEffect)(() => (0, l.dg)("mouseleave", (t3) => {
      if (!e2) return;
      let { anchorElement: n3 } = e2.getState();
      n3 && t3.target === n3 && (window.clearTimeout(d2.current), d2.current = 0);
    }, true), [e2]);
    let h2 = n2.onMouseMove, p2 = (0, a.O4)(t2), f2 = (0, a.P$)(), m2 = (0, a._q)((t3) => {
      if (null == h2 || h2(t3), s2 || !e2 || t3.defaultPrevented || d2.current || !f2() || !p2(t3)) return;
      let n3 = t3.currentTarget;
      e2.setAnchorElement(n3), e2.setDisclosureElement(n3);
      let { showTimeout: r3, timeout: i2 } = e2.getState(), o2 = () => {
        d2.current = 0, f2() && (null == e2 || e2.setAnchorElement(n3), null == e2 || e2.show(), queueMicrotask(() => {
          null == e2 || e2.setDisclosureElement(n3);
        }));
      }, a2 = null != r3 ? r3 : i2;
      0 === a2 ? o2() : d2.current = window.setTimeout(o2, a2);
    }), g2 = n2.onClick, v2 = (0, a._q)((t3) => {
      null == g2 || g2(t3), e2 && (window.clearTimeout(d2.current), d2.current = 0);
    }), y2 = (0, c.useCallback)((t3) => {
      if (!e2) return;
      let { anchorElement: n3 } = e2.getState();
      null != n3 && n3.isConnected || e2.setAnchorElement(t3);
    }, [e2]);
    return n2 = { ...n2, ref: (0, a.SV)(y2, n2.ref), onMouseMove: m2, onClick: v2 }, n2 = (0, o.Wc)(n2);
  });
  (0, s.Rf)(function(e2) {
    let t2 = d(e2);
    return (0, s.n)("a", t2);
  });
  var h = n(17551), p = n(26268), f = n(77647), m = n(34381), g = n(12071), v = "button", y = (0, s.ab)(function(e2) {
    let t2 = (0, c.useRef)(null), n2 = (0, a.vO)(t2, v), [r2, i2] = (0, c.useState)(() => !!n2 && (0, g.Bm)({ tagName: n2, type: e2.type }));
    return (0, c.useEffect)(() => {
      t2.current && i2((0, g.Bm)(t2.current));
    }, []), e2 = { role: r2 || "a" === n2 ? void 0 : "button", ...e2, ref: (0, a.SV)(t2, e2.ref) }, e2 = (0, m.D)(e2);
  });
  (0, s.Rf)(function(e2) {
    let t2 = y(e2);
    return (0, s.n)(v, t2);
  });
  var D = /* @__PURE__ */ Symbol("disclosure"), b = (0, s.ab)(function({ store: e2, toggleOnClick: t2 = true, ...n2 }) {
    let r2 = (0, f.vO)();
    e2 = e2 || r2, (0, u.V1)(e2, false);
    let i2 = (0, c.useRef)(null), [o2, s2] = (0, c.useState)(false), l2 = e2.useState("disclosureElement"), d2 = e2.useState("open");
    (0, c.useEffect)(() => {
      let t3 = l2 === i2.current;
      (null == l2 ? void 0 : l2.isConnected) || (null == e2 || e2.setDisclosureElement(i2.current), t3 = true), s2(d2 && t3);
    }, [l2, e2, d2]);
    let h2 = n2.onClick, p2 = (0, a.O4)(t2), [m2, g2] = (0, a.P1)(n2, D, true), v2 = (0, a._q)((t3) => {
      null == h2 || h2(t3), t3.defaultPrevented || m2 || p2(t3) && (null == e2 || e2.setDisclosureElement(t3.currentTarget), null == e2 || e2.toggle());
    }), b2 = e2.useState("contentElement");
    return n2 = y(n2 = { "aria-expanded": o2, "aria-controls": null == b2 ? void 0 : b2.id, ...g2, ...n2, ref: (0, a.SV)(i2, n2.ref), onClick: v2 });
  });
  (0, s.Rf)(function(e2) {
    let t2 = b(e2);
    return (0, s.n)("button", t2);
  });
  var w = n(48501), x = (0, s.ab)(function({ store: e2, ...t2 }) {
    let n2 = (0, w.cH)();
    e2 = e2 || n2, (0, u.V1)(e2, false);
    let r2 = e2.useState("contentElement");
    return t2 = b({ store: e2, ...t2 = { "aria-haspopup": (0, g.Tc)(r2, "dialog"), ...t2 } });
  });
  (0, s.Rf)(function(e2) {
    let t2 = x(e2);
    return (0, s.n)("button", t2);
  });
  var k = n(16999), E = n(80263), S = (0, s.ab)(function({ store: e2, ...t2 }) {
    let n2 = (0, k.zG)();
    e2 = e2 || n2, (0, u.V1)(e2, false);
    let r2 = t2.onClick, i2 = (0, a._q)((t3) => {
      null == e2 || e2.setAnchorElement(t3.currentTarget), null == r2 || r2(t3);
    });
    return t2 = { ...t2 = (0, a.w7)(t2, (t3) => (0, E.jsx)(k.s1, { value: e2, children: t3 }), [e2]), onClick: i2 }, t2 = (0, p.E)({ store: e2, ...t2 }), t2 = x({ store: e2, ...t2 });
  });
  (0, s.Rf)(function(e2) {
    let t2 = S(e2);
    return (0, s.n)("button", t2);
  });
  var C = n(20684), F = n(32617);
  function A(e2, t2) {
    return !!(null == e2 ? void 0 : e2.some((e3) => !!e3.element && e3.element !== t2 && "true" === e3.element.getAttribute("aria-expanded")));
  }
  var T = (0, s.ab)(function({ store: e2, focusable: t2, accessibleWhenDisabled: n2, showOnHover: i2, ...o2 }) {
    let s2 = (0, r.jj)();
    e2 = e2 || s2, (0, u.V1)(e2, false);
    let l2 = (0, c.useRef)(null), p2 = e2.parent, f2 = e2.menubar, m2 = !!p2, v2 = !!f2 && !m2, y2 = (0, u.$f)(o2), D2 = () => {
      let t3 = l2.current;
      t3 && (null == e2 || e2.setDisclosureElement(t3), null == e2 || e2.setAnchorElement(t3), null == e2 || e2.show());
    }, b2 = o2.onFocus, w2 = (0, a._q)((t3) => {
      if (null == b2 || b2(t3), y2 || t3.defaultPrevented || (null == e2 || e2.setAutoFocusOnShow(false), null == e2 || e2.setActiveId(null), !f2 || !v2)) return;
      let { items: n3 } = f2.getState();
      A(n3, t3.currentTarget) && D2();
    }), x2 = (0, F.O$)(e2, (e3) => e3.placement.split("-")[0]), k2 = o2.onKeyDown, T2 = (0, a._q)((t3) => {
      if (null == k2 || k2(t3), y2 || t3.defaultPrevented) return;
      let n3 = { ArrowDown: ("bottom" === x2 || "top" === x2) && "first", ArrowUp: ("bottom" === x2 || "top" === x2) && "last", ArrowRight: "right" === x2 && "first", ArrowLeft: "left" === x2 && "first" }[t3.key];
      n3 && (t3.preventDefault(), D2(), null == e2 || e2.setAutoFocusOnShow(true), null == e2 || e2.setInitialFocus(n3));
    }), O2 = o2.onClick, M = (0, a._q)((t3) => {
      if (null == O2 || O2(t3), t3.defaultPrevented || !e2) return;
      let n3 = !t3.detail, { open: r2 } = e2.getState();
      (!r2 || n3) && ((!m2 || n3) && e2.setAutoFocusOnShow(true), e2.setInitialFocus(n3 ? "first" : "container")), m2 && D2();
    });
    o2 = (0, a.w7)(o2, (t3) => (0, E.jsx)(r.Su, { value: e2, children: t3 }), [e2]), m2 && (o2 = { ...o2, render: (0, E.jsx)(C.X.div, { render: o2.render }) });
    let R = (0, a.Bi)(o2.id), I = (0, F.O$)((null == p2 ? void 0 : p2.combobox) || p2, "contentElement"), B = m2 || v2 ? (0, g.cn)(I, "menuitem") : void 0, P = e2.useState("contentElement");
    return o2 = { id: R, role: B, "aria-haspopup": (0, g.Tc)(P, "menu"), ...o2, ref: (0, a.SV)(l2, o2.ref), onFocus: w2, onKeyDown: T2, onClick: M }, o2 = d({ store: e2, focusable: t2, accessibleWhenDisabled: n2, ...o2, showOnHover: (e3) => {
      if (!(() => {
        if ("function" == typeof i2) return i2(e3);
        if (null != i2) return i2;
        if (m2) return true;
        if (!f2) return false;
        let { items: t4 } = f2.getState();
        return v2 && A(t4);
      })()) return false;
      let t3 = v2 ? f2 : p2;
      return !t3 || (t3.setActiveId(e3.currentTarget.id), true);
    } }), o2 = S({ store: e2, toggleOnClick: !m2, focusable: t2, accessibleWhenDisabled: n2, ...o2 }), o2 = (0, h.g)({ store: e2, typeahead: v2, ...o2 });
  }), O = (0, s.Rf)(function(e2) {
    let t2 = T(e2);
    return (0, s.n)("button", t2);
  });
}, 44193: (e, t, n) => {
  var r = n(83602), i = n(64013), o = n(77191), s = n(30930), a = n(6350), l = n(6932).CONFIGURABLE, u = n(57598), c = n(44213), d = c.enforce, h = c.get, p = String, f = Object.defineProperty, m = r("".slice), g = r("".replace), v = r([].join), y = a && !i(function() {
    return 8 !== f(function() {
    }, "length", { value: 8 }).length;
  }), D = String(String).split("String"), b = e.exports = function(e2, t2, n2) {
    "Symbol(" === m(p(t2), 0, 7) && (t2 = "[" + g(p(t2), /^Symbol\(([^)]*)\).*$/, "$1") + "]"), n2 && n2.getter && (t2 = "get " + t2), n2 && n2.setter && (t2 = "set " + t2), (!s(e2, "name") || l && e2.name !== t2) && (a ? f(e2, "name", { value: t2, configurable: true }) : e2.name = t2), y && n2 && s(n2, "arity") && e2.length !== n2.arity && f(e2, "length", { value: n2.arity });
    try {
      n2 && s(n2, "constructor") && n2.constructor ? a && f(e2, "prototype", { writable: false }) : e2.prototype && (e2.prototype = void 0);
    } catch (e3) {
    }
    var r2 = d(e2);
    return s(r2, "source") || (r2.source = v(D, "string" == typeof t2 ? t2 : "")), e2;
  };
  Function.prototype.toString = b(function() {
    return o(this) && h(this).source || u(this);
  }, "toString");
}, 44213: (e, t, n) => {
  var r, i, o, s = n(28430), a = n(73430), l = n(33192), u = n(10975), c = n(30930), d = n(64081), h = n(93991), p = n(31127), f = "Object already initialized", m = a.TypeError, g = a.WeakMap;
  if (s || d.state) {
    var v = d.state || (d.state = new g());
    v.get = v.get, v.has = v.has, v.set = v.set, r = function(e2, t2) {
      if (v.has(e2)) throw new m(f);
      return t2.facade = e2, v.set(e2, t2), t2;
    }, i = function(e2) {
      return v.get(e2) || {};
    }, o = function(e2) {
      return v.has(e2);
    };
  } else {
    var y = h("state");
    p[y] = true, r = function(e2, t2) {
      if (c(e2, y)) throw new m(f);
      return t2.facade = e2, u(e2, y, t2), t2;
    }, i = function(e2) {
      return c(e2, y) ? e2[y] : {};
    }, o = function(e2) {
      return c(e2, y);
    };
  }
  e.exports = { set: r, get: i, has: o, enforce: function(e2) {
    return o(e2) ? i(e2) : r(e2, {});
  }, getterFor: function(e2) {
    return function(t2) {
      var n2;
      if (!l(t2) || (n2 = i(t2)).type !== e2) throw new m("Incompatible receiver, " + e2 + " required");
      return n2;
    };
  } };
}, 45575: (e, t, n) => {
  n.r(t), n.d(t, { BIT1: () => r, BIT10: () => h, BIT11: () => p, BIT12: () => f, BIT13: () => m, BIT14: () => g, BIT15: () => v, BIT16: () => y, BIT17: () => D, BIT18: () => b, BIT19: () => w, BIT2: () => i, BIT20: () => x, BIT21: () => k, BIT22: () => E, BIT23: () => S, BIT24: () => C, BIT25: () => F, BIT26: () => A, BIT27: () => T, BIT28: () => O, BIT29: () => M, BIT3: () => o, BIT30: () => R, BIT31: () => I, BIT32: () => B, BIT4: () => s, BIT5: () => a, BIT6: () => l, BIT7: () => u, BIT8: () => c, BIT9: () => d, BITS0: () => P, BITS1: () => _, BITS10: () => q, BITS11: () => W, BITS12: () => J, BITS13: () => K, BITS14: () => Q, BITS15: () => Z, BITS16: () => G, BITS17: () => X, BITS18: () => ee, BITS19: () => et, BITS2: () => N, BITS20: () => en, BITS21: () => er, BITS22: () => ei, BITS23: () => eo, BITS24: () => es, BITS25: () => ea, BITS26: () => el, BITS27: () => eu, BITS28: () => ec, BITS29: () => ed, BITS3: () => $, BITS30: () => eh, BITS31: () => ep, BITS32: () => ef, BITS4: () => L, BITS5: () => j, BITS6: () => z, BITS7: () => U, BITS8: () => V, BITS9: () => H });
  let r = 1, i = 2, o = 4, s = 8, a = 16, l = 32, u = 64, c = 128, d = 256, h = 512, p = 1024, f = 2048, m = 4096, g = 8192, v = 16384, y = 32768, D = 65536, b = 131072, w = 262144, x = 524288, k = 1048576, E = 2097152, S = 4194304, C = 8388608, F = 16777216, A = 33554432, T = 67108864, O = 134217728, M = 268435456, R = 536870912, I = 1073741824, B = -2147483648, P = 0, _ = 1, N = 3, $ = 7, L = 15, j = 31, z = 63, U = 127, V = 255, H = 511, q = 1023, W = 2047, J = 4095, K = 8191, Q = 16383, Z = 32767, G = 65535, X = 131071, ee = 262143, et = 524287, en = 1048575, er = 2097151, ei = 4194303, eo = 8388607, es = 16777215, ea = 33554431, el = 67108863, eu = 134217727, ec = 268435455, ed = 536870911, eh = 1073741824 - 1, ep = 2147483647, ef = 4294967295;
}, 46251: (e, t, n) => {
  var r = n(73430), i = n(77191);
  e.exports = function(e2, t2) {
    var n2;
    return arguments.length < 2 ? i(n2 = r[e2]) ? n2 : void 0 : r[e2] && r[e2][t2];
  };
}, 46515: (e, t, n) => {
  n.d(t, { OV: () => u, f: () => s });
  var r = n(68102), i = n(30131), o = n(96590);
  function s(e2) {
    return !!e2.getMeta(o.pJ);
  }
  function a(e2, t2) {
    let n2 = o.pJ.getState(e2);
    return (0, o.Bw)(t2, n2.type, n2.binding.mapping);
  }
  var l = class e2 extends r.e4 {
    constructor(e3, t2) {
      super(e3), this.yRelativePosition = t2;
    }
    static fromJSON(t2) {
      return new e2(t2.position, t2.yRelativePosition);
    }
    toJSON() {
      return { position: this.position, yRelativePosition: this.yRelativePosition };
    }
  }, u = r.YY.create({ name: "collaboration", priority: 1e3, addOptions: () => ({ document: null, field: "default", fragment: null, provider: null }), addStorage: () => ({ isDisabled: false }), onCreate() {
    this.editor.extensionManager.extensions.find((e2) => "undoRedo" === e2.name) && console.warn('[tiptap warn]: "@tiptap/extension-collaboration" comes with its own history support and is not compatible with "@tiptap/extension-undo-redo".');
  }, onBeforeCreate() {
    this.editor.utils.getUpdatedPosition = (e2, t2) => (function(e3, t3, n2) {
      let i2 = e3 instanceof l ? e3.yRelativePosition : null;
      if (s(t3) && i2) return { position: new l((function(e4, t4) {
        let n3 = o.pJ.getState(e4);
        return (0, o.bL)(n3.doc, n3.type, t4, n3.binding.mapping) || 0;
      })(n2, i2), i2), mapResult: null };
      let u2 = (0, r.tW)(e3, t3), c = u2.position.position;
      return { position: new l(c, null != i2 ? i2 : a(n2, c)), mapResult: u2.mapResult };
    })(e2, t2, this.editor.state), this.editor.utils.createMappablePosition = (e2) => (function(e3, t2) {
      let n2 = a(t2, e3);
      return new l(e3, n2);
    })(e2, this.editor.state);
  }, addCommands: () => ({ undo: () => ({ tr: e2, state: t2, dispatch: n2 }) => (e2.setMeta("preventDispatch", true), 0 !== o.Mj.getState(t2).undoManager.undoStack.length && (!n2 || (0, o.tN)(t2))), redo: () => ({ tr: e2, state: t2, dispatch: n2 }) => (e2.setMeta("preventDispatch", true), 0 !== o.Mj.getState(t2).undoManager.redoStack.length && (!n2 || (0, o.ZS)(t2))) }), addKeyboardShortcuts() {
    return { "Mod-z": () => this.editor.commands.undo(), "Mod-y": () => this.editor.commands.redo(), "Shift-Mod-z": () => this.editor.commands.redo() };
  }, addProseMirrorPlugins() {
    var e2;
    let t2 = this.options.fragment ? this.options.fragment : this.options.document.getXmlFragment(this.options.field), n2 = (0, o.$J)(this.options.yUndoOptions), r2 = n2.spec.view;
    n2.spec.view = (e3) => {
      let { undoManager: t3 } = o.Mj.getState(e3.state);
      t3.restore && (t3.restore(), t3.restore = () => {
      });
      let n3 = r2 ? r2(e3) : void 0;
      return { destroy: () => {
        let e4 = t3.trackedOrigins.has(t3), r3 = t3._observers;
        t3.restore = () => {
          e4 && t3.trackedOrigins.add(t3), t3.doc.on("afterTransaction", t3.afterTransactionHandler), t3._observers = r3;
        }, (null == n3 ? void 0 : n3.destroy) && n3.destroy();
      } };
    };
    let s2 = { ...this.options.ySyncOptions, onFirstRender: this.options.onFirstRender }, a2 = (0, o.YZ)(t2, s2);
    return this.editor.options.enableContentCheck && (null == (e2 = t2.doc) || e2.on("beforeTransaction", () => {
      try {
        let e3 = (0, o.Mu)(t2);
        if (0 === e3.content.length) return;
        this.editor.schema.nodeFromJSON(e3).check();
      } catch (e3) {
        return this.editor.emit("contentError", { error: e3, editor: this.editor, disableCollaboration: () => {
          var e4;
          null == (e4 = t2.doc) || e4.destroy(), this.storage.isDisabled = true;
        } }), false;
      }
    })), [a2, n2, this.editor.options.enableContentCheck && new i.k_({ key: new i.hs("filterInvalidContent"), filterTransaction: () => {
      var e3;
      return false !== this.storage.isDisabled && (null == (e3 = t2.doc) || e3.destroy()), true;
    } })].filter(Boolean);
  } });
}, 46603: (e, t, n) => {
  e.exports = n(87580);
}, 46947: (e, t, n) => {
  n.d(t, { Gq: () => h, KZ: () => l, Su: () => d, jj: () => c, lY: () => p, wI: () => u });
  var r = n(65900), i = n(73503), o = n(67861), s = n(53239), a = (0, o.B0)([i.ws, r.pR], [i.aN, r.n0]), l = a.useContext, u = a.useScopedContext, c = a.useProviderContext, d = a.ContextProvider, h = a.ScopedContextProvider, p = (0, s.createContext)(void 0);
}, 46998: (e, t, n) => {
  var r = n(77191), i = n(18461), o = n(44193), s = n(717);
  e.exports = function(e2, t2, n2, a) {
    a || (a = {});
    var l = a.enumerable, u = void 0 !== a.name ? a.name : t2;
    if (r(n2) && o(n2, u, a), a.global) l ? e2[t2] = n2 : s(t2, n2);
    else {
      try {
        a.unsafe ? e2[t2] && (l = true) : delete e2[t2];
      } catch (e3) {
      }
      l ? e2[t2] = n2 : i.f(e2, t2, { value: n2, enumerable: false, configurable: !a.nonConfigurable, writable: !a.nonWritable });
    }
    return e2;
  };
}, 47944: (e, t, n) => {
  n.d(t, { _V: () => o });
  var r = n(68102), i = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, o = r.bP.create({ name: "image", addOptions: () => ({ inline: false, allowBase64: false, HTMLAttributes: {}, resize: false }), inline() {
    return this.options.inline;
  }, group() {
    return this.options.inline ? "inline" : "block";
  }, draggable: true, addAttributes: () => ({ src: { default: null }, alt: { default: null }, title: { default: null }, width: { default: null }, height: { default: null } }), parseHTML() {
    return [{ tag: this.options.allowBase64 ? "img[src]" : 'img[src]:not([src^="data:"])' }];
  }, renderHTML({ HTMLAttributes: e2 }) {
    return ["img", (0, r.KV)(this.options.HTMLAttributes, e2)];
  }, parseMarkdown: (e2, t2) => t2.createNode("image", { src: e2.href, title: e2.title, alt: e2.text }), renderMarkdown: (e2) => {
    var t2, n2, r2, i2, o2, s;
    let a = null != (n2 = null == (t2 = e2.attrs) ? void 0 : t2.src) ? n2 : "", l = null != (i2 = null == (r2 = e2.attrs) ? void 0 : r2.alt) ? i2 : "", u = null != (s = null == (o2 = e2.attrs) ? void 0 : o2.title) ? s : "";
    return u ? `![${l}](${a} "${u}")` : `![${l}](${a})`;
  }, addNodeView() {
    if (!this.options.resize || !this.options.resize.enabled || "undefined" == typeof document) return null;
    let { directions: e2, minWidth: t2, minHeight: n2, alwaysPreserveAspectRatio: i2 } = this.options.resize;
    return ({ node: o2, getPos: s, HTMLAttributes: a, editor: l }) => {
      let u = document.createElement("img");
      Object.entries(a).forEach(([e3, t3]) => {
        if (null != t3) switch (e3) {
          case "width":
          case "height":
            break;
          default:
            u.setAttribute(e3, t3);
        }
      }), u.src = a.src;
      let c = new r.Nz({ element: u, editor: l, node: o2, getPos: s, onResize: (e3, t3) => {
        u.style.width = `${e3}px`, u.style.height = `${t3}px`;
      }, onCommit: (e3, t3) => {
        let n3 = s();
        void 0 !== n3 && this.editor.chain().setNodeSelection(n3).updateAttributes(this.name, { width: e3, height: t3 }).run();
      }, onUpdate: (e3, t3, n3) => e3.type === o2.type, options: { directions: e2, min: { width: t2, height: n2 }, preserveAspectRatio: true === i2 } }), d = c.dom;
      return d.style.visibility = "hidden", d.style.pointerEvents = "none", u.onload = () => {
        d.style.visibility = "", d.style.pointerEvents = "";
      }, c;
    };
  }, addCommands() {
    return { setImage: (e2) => ({ commands: t2 }) => t2.insertContent({ type: this.name, attrs: e2 }) };
  }, addInputRules() {
    return [(0, r.jT)({ find: i, type: this.type, getAttributes: (e2) => {
      let [, , t2, n2, r2] = e2;
      return { src: n2, alt: t2, title: r2 };
    } })];
  } });
}, 48031: (e, t, n) => {
  var r = n(41353);
  e.exports = function(e2) {
    var t2 = +e2;
    return t2 != t2 || 0 === t2 ? 0 : r(t2);
  };
}, 48501: (e, t, n) => {
  n.d(t, { XP: () => u, YH: () => c, Zg: () => l, cH: () => a, oL: () => d });
  var r = n(77647), i = n(67861), o = n(53239), s = (0, i.B0)([r.sI], [r.WT]);
  s.useContext, s.useScopedContext;
  var a = s.useProviderContext, l = s.ContextProvider, u = s.ScopedContextProvider, c = (0, o.createContext)(void 0), d = (0, o.createContext)(void 0);
}, 48799: (e, t, n) => {
  var r = n(46251), i = n(77191), o = n(35441), s = n(79182), a = Object;
  e.exports = s ? function(e2) {
    return "symbol" == typeof e2;
  } : function(e2) {
    var t2 = r("Symbol");
    return i(t2) && o(t2.prototype, a(e2));
  };
}, 50258: (e, t, n) => {
  n.d(t, { Qh: () => h, WZ: () => p, _d: () => o, es: () => l, hZ: () => a, hk: () => d, iT: () => u, oi: () => s });
  var r = n(12071), i = { id: null };
  function o(e2, t2, n2 = false) {
    let r2 = e2.findIndex((e3) => e3.id === t2);
    return [...e2.slice(r2 + 1), ...n2 ? [i] : [], ...e2.slice(0, r2)];
  }
  function s(e2, t2) {
    return e2.find((e3) => t2 ? !e3.disabled && e3.id !== t2 : !e3.disabled);
  }
  function a(e2, t2) {
    return t2 && e2.item(t2) || null;
  }
  function l(e2) {
    let t2 = [];
    for (let n2 of e2) {
      let e3 = t2.find((e4) => {
        var t3;
        return (null == (t3 = e4[0]) ? void 0 : t3.rowId) === n2.rowId;
      });
      e3 ? e3.push(n2) : t2.push([n2]);
    }
    return t2;
  }
  function u(e2, t2 = false) {
    if ((0, r.mB)(e2)) e2.setSelectionRange(t2 ? e2.value.length : 0, e2.value.length);
    else if (e2.isContentEditable) {
      let n2 = (0, r.YE)(e2).getSelection();
      null == n2 || n2.selectAllChildren(e2), t2 && (null == n2 || n2.collapseToEnd());
    }
  }
  var c = /* @__PURE__ */ Symbol("FOCUS_SILENTLY");
  function d(e2) {
    e2[c] = true, e2.focus({ preventScroll: true });
  }
  function h(e2) {
    let t2 = e2[c];
    return delete e2[c], t2;
  }
  function p(e2, t2, n2) {
    if (!t2 || t2 === n2) return false;
    let r2 = e2.item(t2.id);
    return !!r2 && (!n2 || r2.element !== n2);
  }
}, 52012: (e, t, n) => {
  n.d(t, { B1: () => l, OH: () => u, Ts: () => a, UE: () => f, Up: () => h, cJ: () => d, mj: () => s, od: () => p, vA: () => c, y$: () => o });
  var r = n(94270);
  function i(e2, t2) {
    let n2 = e2.__unstableInternals;
    return (0, r.V1)(n2, "Invalid store"), n2[t2];
  }
  function o(e2, ...t2) {
    let n2 = e2, i2 = n2, s2 = /* @__PURE__ */ Symbol(), l2 = r.lQ, c2 = /* @__PURE__ */ new Set(), d2 = /* @__PURE__ */ new Set(), h2 = /* @__PURE__ */ new Set(), p2 = /* @__PURE__ */ new Set(), f2 = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new WeakMap(), v = (e3, t3, n3 = p2) => (n3.add(t3), g.set(t3, e3), () => {
      var e4;
      null == (e4 = m.get(t3)) || e4(), m.delete(t3), g.delete(t3), n3.delete(t3);
    }), y = (e3, o2, a2 = false) => {
      var l3;
      if (!(0, r.mQ)(n2, e3)) return;
      let u2 = (0, r.Qh)(o2, n2[e3]);
      if (u2 === n2[e3]) return;
      if (!a2) for (let n3 of t2) null == (l3 = null == n3 ? void 0 : n3.setState) || l3.call(n3, e3, u2);
      let c3 = n2;
      n2 = { ...n2, [e3]: u2 };
      let h3 = /* @__PURE__ */ Symbol();
      s2 = h3, d2.add(e3);
      let v2 = (t3, r2, i3) => {
        var o3;
        let s3 = g.get(t3);
        (!s3 || s3.some((t4) => i3 ? i3.has(t4) : t4 === e3)) && (null == (o3 = m.get(t3)) || o3(), m.set(t3, t3(n2, r2)));
      };
      for (let e4 of p2) v2(e4, c3);
      queueMicrotask(() => {
        if (s2 !== h3) return;
        let e4 = n2;
        for (let e5 of f2) v2(e5, i2, d2);
        i2 = e4, d2.clear();
      });
    }, D = { getState: () => n2, setState: y, __unstableInternals: { setup: (e3) => (h2.add(e3), () => h2.delete(e3)), init: () => {
      let e3 = c2.size, i3 = /* @__PURE__ */ Symbol();
      c2.add(i3);
      let o2 = () => {
        c2.delete(i3), c2.size || l2();
      };
      if (e3) return o2;
      let s3 = (0, r.xD)(n2).map((e4) => (0, r.cy)(...t2.map((t3) => {
        var n3;
        let i4 = null == (n3 = null == t3 ? void 0 : t3.getState) ? void 0 : n3.call(t3);
        if (i4 && (0, r.mQ)(i4, e4)) return u(t3, [e4], (t4) => {
          y(e4, t4[e4], true);
        });
      }))), d3 = [];
      for (let e4 of h2) d3.push(e4());
      let p3 = t2.map(a);
      return l2 = (0, r.cy)(...s3, ...d3, ...p3), o2;
    }, subscribe: (e3, t3) => v(e3, t3), sync: (e3, t3) => (m.set(t3, t3(n2, n2)), v(e3, t3)), batch: (e3, t3) => (m.set(t3, t3(n2, i2)), v(e3, t3, f2)), pick: (e3) => o((0, r.Up)(n2, e3), D), omit: (e3) => o((0, r.cJ)(n2, e3), D) } };
    return D;
  }
  function s(e2, ...t2) {
    if (e2) return i(e2, "setup")(...t2);
  }
  function a(e2, ...t2) {
    if (e2) return i(e2, "init")(...t2);
  }
  function l(e2, ...t2) {
    if (e2) return i(e2, "subscribe")(...t2);
  }
  function u(e2, ...t2) {
    if (e2) return i(e2, "sync")(...t2);
  }
  function c(e2, ...t2) {
    if (e2) return i(e2, "batch")(...t2);
  }
  function d(e2, ...t2) {
    if (e2) return i(e2, "omit")(...t2);
  }
  function h(e2, ...t2) {
    if (e2) return i(e2, "pick")(...t2);
  }
  function p(...e2) {
    var t2;
    let n2 = {};
    for (let r3 of e2) {
      let e3 = null == (t2 = null == r3 ? void 0 : r3.getState) ? void 0 : t2.call(r3);
      e3 && Object.assign(n2, e3);
    }
    let r2 = o(n2, ...e2);
    return Object.assign({}, ...e2, r2);
  }
  function f(e2, t2) {
  }
}, 52364: (e, t, n) => {
  n.d(t, { AV: () => et, sp: () => ee });
  var r = n(53239), i = (0, r.createContext)(null), o = n(67861), s = (0, o.ab)(function(e2) {
    return e2 = { ...e2, style: { border: 0, clip: "rect(0 0 0 0)", height: "1px", margin: "-1px", overflow: "hidden", padding: 0, position: "absolute", whiteSpace: "nowrap", width: "1px", ...e2.style } };
  });
  (0, o.Rf)(function(e2) {
    let t2 = s(e2);
    return (0, o.n)("span", t2);
  });
  var a = (0, o.ab)(function(e2) {
    return e2 = s(e2 = { "data-focus-trap": "", tabIndex: 0, "aria-hidden": true, ...e2, style: { position: "fixed", top: 0, left: 0, ...e2.style } });
  }), l = (0, o.Rf)(function(e2) {
    let t2 = a(e2);
    return (0, o.n)("span", t2);
  }), u = n(12059), c = n(72028), d = n(12071), h = n(65690), p = n(73857), f = n(37034), m = n(80263);
  function g(e2) {
    queueMicrotask(() => {
      null == e2 || e2.focus();
    });
  }
  var v = (0, o.ab)(function({ preserveTabOrder: e2, preserveTabOrderAnchor: t2, portalElement: n2, portalRef: o2, portal: s2 = true, ...a2 }) {
    let v2 = (0, r.useRef)(null), y2 = (0, u.SV)(v2, a2.ref), D2 = (0, r.useContext)(i), [b2, w2] = (0, r.useState)(null), [x2, k2] = (0, r.useState)(null), E2 = (0, r.useRef)(null), S2 = (0, r.useRef)(null), C2 = (0, r.useRef)(null), F2 = (0, r.useRef)(null);
    return (0, u.UQ)(() => {
      let e3 = v2.current;
      if (!e3 || !s2) return void w2(null);
      let t3 = n2 ? "function" == typeof n2 ? n2(e3) : n2 : (0, d.YE)(e3).createElement("div");
      if (!t3) return void w2(null);
      let r2 = t3.isConnected;
      if (r2 || (D2 || (0, d.YE)(e3).body).appendChild(t3), t3.id || (t3.id = e3.id ? `portal/${e3.id}` : (function(e4 = "id") {
        return `${e4 ? `${e4}-` : ""}${Math.random().toString(36).slice(2, 8)}`;
      })()), w2(t3), (0, c.cZ)(o2, t3), !r2) return () => {
        t3.remove(), (0, c.cZ)(o2, null);
      };
    }, [s2, n2, D2, o2]), (0, u.UQ)(() => {
      if (!s2 || !e2 || !t2) return;
      let n3 = (0, d.YE)(t2).createElement("span");
      return n3.style.position = "fixed", t2.insertAdjacentElement("afterend", n3), k2(n3), () => {
        n3.remove(), k2(null);
      };
    }, [s2, e2, t2]), (0, r.useEffect)(() => {
      if (!b2 || !e2) return;
      let t3 = 0, n3 = (e3) => {
        if (!(0, h.aG)(e3)) return;
        let n4 = "focusin" === e3.type;
        if (cancelAnimationFrame(t3), n4) return (0, p.QZ)(b2);
        t3 = requestAnimationFrame(() => {
          (0, p.gw)(b2, true);
        });
      };
      return b2.addEventListener("focusin", n3, true), b2.addEventListener("focusout", n3, true), () => {
        cancelAnimationFrame(t3), b2.removeEventListener("focusin", n3, true), b2.removeEventListener("focusout", n3, true);
      };
    }, [b2, e2]), a2 = { ...a2 = (0, u.w7)(a2, (t3) => {
      if (t3 = (0, m.jsx)(i.Provider, { value: b2 || D2, children: t3 }), !s2) return t3;
      if (!b2) return (0, m.jsx)("span", { ref: y2, id: a2.id, style: { position: "fixed" }, hidden: true });
      t3 = (0, m.jsxs)(m.Fragment, { children: [e2 && b2 && (0, m.jsx)(l, { ref: S2, "data-focus-trap": a2.id, className: "__focus-trap-inner-before", onFocus: (e3) => {
        (0, h.aG)(e3, b2) ? g((0, p.vF)()) : g(E2.current);
      } }), t3, e2 && b2 && (0, m.jsx)(l, { ref: C2, "data-focus-trap": a2.id, className: "__focus-trap-inner-after", onFocus: (e3) => {
        (0, h.aG)(e3, b2) ? g((0, p.XJ)()) : g(F2.current);
      } })] }), b2 && (t3 = (0, f.createPortal)(t3, b2));
      let n3 = (0, m.jsxs)(m.Fragment, { children: [e2 && b2 && (0, m.jsx)(l, { ref: E2, "data-focus-trap": a2.id, className: "__focus-trap-outer-before", onFocus: (e3) => {
        e3.relatedTarget !== F2.current && (0, h.aG)(e3, b2) ? g(S2.current) : g((0, p.XJ)());
      } }), e2 && (0, m.jsx)("span", { "aria-owns": null == b2 ? void 0 : b2.id, style: { position: "fixed" } }), e2 && b2 && (0, m.jsx)(l, { ref: F2, "data-focus-trap": a2.id, className: "__focus-trap-outer-after", onFocus: (e3) => {
        if ((0, h.aG)(e3, b2)) g(C2.current);
        else {
          let e4 = (0, p.vF)();
          if (e4 === S2.current) return void requestAnimationFrame(() => {
            var e5;
            return null == (e5 = (0, p.vF)()) ? void 0 : e5.focus();
          });
          g(e4);
        }
      } })] });
      return x2 && e2 && (n3 = (0, f.createPortal)(n3, x2)), (0, m.jsxs)(m.Fragment, { children: [n3, t3] });
    }, [b2, D2, s2, a2.id, e2, x2]), ref: y2 };
  });
  (0, o.Rf)(function(e2) {
    let t2 = v(e2);
    return (0, o.n)("div", t2);
  });
  var y = (0, r.createContext)(0);
  function D({ level: e2, children: t2 }) {
    let n2 = (0, r.useContext)(y), i2 = Math.max(Math.min(e2 || n2 + 1, 6), 1);
    return (0, m.jsx)(y.Provider, { value: i2, children: t2 });
  }
  var b = n(97243), w = (0, o.ab)(function({ autoFocusOnShow: e2 = true, ...t2 }) {
    return t2 = (0, u.w7)(t2, (t3) => (0, m.jsx)(b.g.Provider, { value: e2, children: t3 }), [e2]);
  });
  (0, o.Rf)(function(e2) {
    let t2 = w(e2);
    return (0, o.n)("div", t2);
  });
  var x = /* @__PURE__ */ new WeakMap();
  function k(e2, t2, n2) {
    x.has(e2) || x.set(e2, /* @__PURE__ */ new Map());
    let r2 = x.get(e2), i2 = r2.get(t2);
    if (!i2) return r2.set(t2, n2()), () => {
      var e3;
      null == (e3 = r2.get(t2)) || e3(), r2.delete(t2);
    };
    let o2 = n2(), s2 = () => {
      o2(), i2(), r2.delete(t2);
    };
    return r2.set(t2, s2), () => {
      r2.get(t2) === s2 && (o2(), r2.set(t2, i2));
    };
  }
  function E(e2, t2, n2) {
    return k(e2, t2, () => {
      let r2 = e2.getAttribute(t2);
      return e2.setAttribute(t2, n2), () => {
        null == r2 ? e2.removeAttribute(t2) : e2.setAttribute(t2, r2);
      };
    });
  }
  function S(e2, t2, n2) {
    return k(e2, t2, () => {
      let r2 = t2 in e2, i2 = e2[t2];
      return e2[t2] = n2, () => {
        r2 ? e2[t2] = i2 : delete e2[t2];
      };
    });
  }
  function C(e2, t2) {
    return e2 ? k(e2, "style", () => {
      let n2 = e2.style.cssText;
      return Object.assign(e2.style, t2), () => {
        e2.style.cssText = n2;
      };
    }) : () => {
    };
  }
  var F = n(94270), A = ["SCRIPT", "STYLE"];
  function T(e2) {
    return `__ariakit-dialog-snapshot-${e2}`;
  }
  function O(e2, t2, n2, r2) {
    for (let i2 of t2) {
      if (!(null == i2 ? void 0 : i2.isConnected)) continue;
      let o2 = t2.some((e3) => !!e3 && e3 !== i2 && e3.contains(i2)), s2 = (0, d.YE)(i2), a2 = i2;
      for (; i2.parentElement && i2 !== s2.body; ) {
        if (null == r2 || r2(i2.parentElement, a2), !o2) for (let r3 of i2.parentElement.children) (function(e3, t3, n3) {
          return !A.includes(t3.tagName) && !!(function(e4, t4) {
            let n4 = (0, d.YE)(t4), r4 = T(e4);
            if (!n4.body[r4]) return true;
            for (; ; ) {
              if (t4 === n4.body) return false;
              if (t4[r4]) return true;
              if (!t4.parentElement) return false;
              t4 = t4.parentElement;
            }
          })(e3, t3) && !n3.some((e4) => e4 && (0, d.gR)(t3, e4));
        })(e2, r3, t2) && n2(r3, a2);
        i2 = i2.parentElement;
      }
    }
  }
  function M(e2, ...t2) {
    if (!e2) return false;
    let n2 = e2.getAttribute("data-backdrop");
    return null != n2 && ("" === n2 || "true" === n2 || !t2.length || t2.some((e3) => n2 === e3));
  }
  function R(e2 = "", t2 = false) {
    return `__ariakit-dialog-${t2 ? "ancestor" : "outside"}${e2 ? `-${e2}` : ""}`;
  }
  function I(e2, t2 = "") {
    return (0, F.cy)(S(e2, R("", true), true), S(e2, R(t2, true), true));
  }
  function B(e2, t2) {
    if (e2[R(t2, true)]) return true;
    let n2 = R(t2);
    for (; ; ) {
      if (e2[n2]) return true;
      if (!e2.parentElement) return false;
      e2 = e2.parentElement;
    }
  }
  function P(e2, t2) {
    let n2 = [], r2 = t2.map((e3) => null == e3 ? void 0 : e3.id);
    return O(e2, t2, (t3) => {
      M(t3, ...r2) || n2.unshift((function(e3, t4 = "") {
        return (0, F.cy)(S(e3, R(), true), S(e3, R(t4), true));
      })(t3, e2));
    }, (t3, r3) => {
      r3.hasAttribute("data-dialog") && r3.id !== e2 || n2.unshift(I(t3, e2));
    }), () => {
      for (let e3 of n2) e3();
    };
  }
  var _ = n(80334), N = n(32617);
  function $({ store: e2, type: t2, listener: n2, capture: i2, domReady: o2 }) {
    let s2 = (0, u._q)(n2), a2 = (0, N.O$)(e2, "open"), l2 = (0, r.useRef)(false);
    (0, u.UQ)(() => {
      if (!a2 || !o2) return;
      let { contentElement: t3 } = e2.getState();
      if (!t3) return;
      let n3 = () => {
        l2.current = true;
      };
      return t3.addEventListener("focusin", n3, true), () => t3.removeEventListener("focusin", n3, true);
    }, [e2, a2, o2]), (0, r.useEffect)(() => {
      if (a2) return (0, h.dg)(t2, (t3) => {
        let { contentElement: n3, disclosureElement: r2 } = e2.getState(), i3 = t3.target;
        if (n3 && i3) !(!("HTML" === i3.tagName || (0, d.gR)((0, d.YE)(i3).body, i3)) || (0, d.gR)(n3, i3) || (function(e3, t4) {
          if (!e3) return false;
          if ((0, d.gR)(e3, t4)) return true;
          let n4 = t4.getAttribute("aria-activedescendant");
          if (n4) {
            let t5 = (0, d.YE)(e3).getElementById(n4);
            if (t5) return (0, d.gR)(e3, t5);
          }
          return false;
        })(r2, i3) || i3.hasAttribute("data-focus-trap") || (function(e3, t4) {
          if (!("clientY" in e3)) return false;
          let n4 = t4.getBoundingClientRect();
          return 0 !== n4.width && 0 !== n4.height && n4.top <= e3.clientY && e3.clientY <= n4.top + n4.height && n4.left <= e3.clientX && e3.clientX <= n4.left + n4.width;
        })(t3, n3)) && (!l2.current || B(i3, n3.id)) && ((0, _.Am)(i3) || s2(t3));
      }, i2);
    }, [a2, i2]);
  }
  function L(e2, t2) {
    return "function" == typeof e2 ? e2(t2) : !!e2;
  }
  var j = n(52012), z = (0, r.createContext)({}), U = n(62104);
  function V() {
    return "inert" in HTMLElement.prototype;
  }
  function H(e2, t2) {
    if (!("style" in e2)) return F.lQ;
    if (V()) return S(e2, "inert", true);
    let n2 = (0, p.a9)(e2, true).map((e3) => {
      if (null == t2 ? void 0 : t2.some((t3) => t3 && (0, d.gR)(t3, e3))) return F.lQ;
      let n3 = k(e3, "focus", () => (e3.focus = F.lQ, () => {
        delete e3.focus;
      }));
      return (0, F.cy)(E(e3, "tabindex", "-1"), n3);
    });
    return (0, F.cy)(...n2, E(e2, "aria-hidden", "true"), C(e2, { pointerEvents: "none", userSelect: "none", cursor: "default" }));
  }
  var q = n(27281), W = n(65109), J = n(20684);
  function K({ store: e2, backdrop: t2, alwaysVisible: n2, hidden: i2 }) {
    let o2 = (0, r.useRef)(null), s2 = (0, W.E)({ disclosure: e2 }), a2 = (0, N.O$)(e2, "contentElement");
    (0, r.useEffect)(() => {
      let e3 = o2.current;
      e3 && a2 && (e3.style.zIndex = getComputedStyle(a2).zIndex);
    }, [a2]), (0, u.UQ)(() => {
      let e3 = null == a2 ? void 0 : a2.id;
      if (!e3) return;
      let t3 = o2.current;
      if (t3) return I(t3, e3);
    }, [a2]);
    let l2 = (0, q.aT)({ ref: o2, store: s2, role: "presentation", "data-backdrop": (null == a2 ? void 0 : a2.id) || "", alwaysVisible: n2, hidden: null != i2 ? i2 : void 0, style: { position: "fixed", top: 0, right: 0, bottom: 0, left: 0 } });
    if (!t2) return null;
    if ((0, r.isValidElement)(t2)) return (0, m.jsx)(J.X, { ...l2, render: t2 });
    let c2 = "boolean" != typeof t2 ? t2 : "div";
    return (0, m.jsx)(J.X, { ...l2, render: (0, m.jsx)(c2, {}) });
  }
  var Q = n(3757), Z = n(48501), G = (0, U.nr)();
  function X(e2, t2 = false) {
    if (!e2) return null;
    let n2 = "current" in e2 ? e2.current : e2;
    return n2 ? t2 ? (0, p.tp)(n2) ? n2 : null : n2 : null;
  }
  var ee = (0, o.ab)(function({ store: e2, open: t2, onClose: n2, focusable: i2 = true, modal: o2 = true, portal: s2 = !!o2, backdrop: a2 = !!o2, hideOnEscape: l2 = true, hideOnInteractOutside: c2 = true, getPersistentElements: g2, preventBodyScroll: y2 = !!o2, autoFocusOnShow: b2 = true, autoFocusOnHide: x2 = true, initialFocus: A2, finalFocus: R2, unmountOnHide: I2, unstable_treeSnapshotKey: W2, ...J2 }) {
    let ee2 = (0, Z.cH)(), et2 = (0, r.useRef)(null), en = (0, Q.j)({ store: e2 || ee2, open: t2, setOpen(e3) {
      if (e3) return;
      let t3 = et2.current;
      if (!t3) return;
      let r2 = new Event("close", { bubbles: false, cancelable: true });
      n2 && t3.addEventListener("close", n2, { once: true }), t3.dispatchEvent(r2), r2.defaultPrevented && en.setOpen(true);
    } }), { portalRef: er, domReady: ei } = (0, u.TE)(s2, J2.portalRef), eo = J2.preserveTabOrder, es = (0, N.O$)(en, (e3) => eo && !o2 && e3.mounted), ea = (0, u.Bi)(J2.id), el = (0, N.O$)(en, "open"), eu = (0, N.O$)(en, "mounted"), ec = (0, N.O$)(en, "contentElement"), ed = (0, q.dK)(eu, J2.hidden, J2.alwaysVisible), eh = (function({ attribute: e3, contentId: t3, contentElement: n3, enabled: i3 }) {
      let [o3, s3] = (0, u.CH)(), a3 = (0, r.useCallback)(() => {
        if (!i3 || !n3) return false;
        let { body: r2 } = (0, d.YE)(n3), o4 = r2.getAttribute(e3);
        return !o4 || o4 === t3;
      }, [o3, i3, n3, e3, t3]);
      return (0, r.useEffect)(() => {
        if (!i3 || !t3 || !n3) return;
        let { body: r2 } = (0, d.YE)(n3);
        if (a3()) return r2.setAttribute(e3, t3), () => r2.removeAttribute(e3);
        let o4 = new MutationObserver(() => (0, f.flushSync)(s3));
        return o4.observe(r2, { attributeFilter: [e3] }), () => o4.disconnect();
      }, [o3, i3, t3, n3, a3, e3]), a3;
    })({ attribute: "data-dialog-prevent-body-scroll", contentElement: ec, contentId: ea, enabled: y2 && !ed });
    (0, r.useEffect)(() => {
      var e3, t3;
      if (!eh() || !ec) return;
      let n3 = (0, d.YE)(ec), r2 = (0, d.zk)(ec), { documentElement: i3, body: o3 } = n3, s3 = i3.style.getPropertyValue("--scrollbar-width"), a3 = s3 ? Number.parseInt(s3, 10) : r2.innerWidth - i3.clientWidth, l3 = Math.round(i3.getBoundingClientRect().left) + i3.scrollLeft ? "paddingLeft" : "paddingRight", u2 = (0, U.f8)() && !(0, U.cX)();
      return (0, F.cy)((e3 = "--scrollbar-width", t3 = `${a3}px`, i3 ? k(i3, e3, () => {
        let n4 = i3.style.getPropertyValue(e3);
        return i3.style.setProperty(e3, t3), () => {
          n4 ? i3.style.setProperty(e3, n4) : i3.style.removeProperty(e3);
        };
      }) : () => {
      }), u2 ? (() => {
        var e4, t4;
        let { scrollX: n4, scrollY: i4, visualViewport: s4 } = r2, u3 = null != (e4 = null == s4 ? void 0 : s4.offsetLeft) ? e4 : 0, c3 = null != (t4 = null == s4 ? void 0 : s4.offsetTop) ? t4 : 0, d2 = C(o3, { position: "fixed", overflow: "hidden", top: `${-(i4 - Math.floor(c3))}px`, left: `${-(n4 - Math.floor(u3))}px`, right: "0", [l3]: `${a3}px` });
        return () => {
          d2(), r2.scrollTo({ left: n4, top: i4, behavior: "instant" });
        };
      })() : C(o3, { overflow: "hidden", [l3]: `${a3}px` }));
    }, [eh, ec]);
    let ep = (function(e3) {
      let t3 = (0, r.useRef)(null);
      return (0, r.useEffect)(() => {
        if (!e3) {
          t3.current = null;
          return;
        }
        return (0, h.dg)("mousedown", (e4) => {
          t3.current = e4.target;
        }, true);
      }, [e3]), t3;
    })((0, N.O$)(en, "open")), ef = { store: en, domReady: ei, capture: true };
    $({ ...ef, type: "click", listener: (e3) => {
      let { contentElement: t3 } = en.getState(), n3 = ep.current;
      n3 && (0, d.zN)(n3) && B(n3, null == t3 ? void 0 : t3.id) && L(c2, e3) && en.hide();
    } }), $({ ...ef, type: "focusin", listener: (e3) => {
      let { contentElement: t3 } = en.getState();
      t3 && e3.target !== (0, d.YE)(t3) && L(c2, e3) && en.hide();
    } }), $({ ...ef, type: "contextmenu", listener: (e3) => {
      L(c2, e3) && en.hide();
    } });
    let { wrapElement: em, nestedDialogs: eg } = (function(e3) {
      let t3 = (0, r.useContext)(z), [n3, i3] = (0, r.useState)([]), o3 = (0, r.useCallback)((e4) => {
        var n4;
        return i3((t4) => [...t4, e4]), (0, F.cy)(null == (n4 = t3.add) ? void 0 : n4.call(t3, e4), () => {
          i3((t4) => t4.filter((t5) => t5 !== e4));
        });
      }, [t3]);
      (0, u.UQ)(() => (0, j.OH)(e3, ["open", "contentElement"], (n4) => {
        var r2;
        if (n4.open && n4.contentElement) return null == (r2 = t3.add) ? void 0 : r2.call(t3, e3);
      }), [e3, t3]);
      let s3 = (0, r.useMemo)(() => ({ store: e3, add: o3 }), [e3, o3]);
      return { wrapElement: (0, r.useCallback)((e4) => (0, m.jsx)(z.Provider, { value: s3, children: e4 }), [s3]), nestedDialogs: n3 };
    })(en);
    J2 = (0, u.w7)(J2, em, [em]), (0, u.UQ)(() => {
      if (!el) return;
      let e3 = et2.current, t3 = (0, d.bq)(e3, true);
      t3 && "BODY" !== t3.tagName && (e3 && (0, d.gR)(e3, t3) || en.setDisclosureElement(t3));
    }, [en, el]), G && (0, r.useEffect)(() => {
      if (!eu) return;
      let { disclosureElement: e3 } = en.getState();
      if (!e3 || !(0, d.Bm)(e3)) return;
      let t3 = () => {
        let t4 = false, n3 = () => {
          t4 = true;
        };
        e3.addEventListener("focusin", n3, { capture: true, once: true }), (0, h.nz)(e3, "mouseup", () => {
          e3.removeEventListener("focusin", n3, true), t4 || (0, p.do)(e3);
        });
      };
      return e3.addEventListener("mousedown", t3), () => {
        e3.removeEventListener("mousedown", t3);
      };
    }, [en, eu]), (0, r.useEffect)(() => {
      if (!eu || !ei) return;
      let e3 = et2.current;
      if (!e3) return;
      let t3 = (0, d.zk)(e3), n3 = t3.visualViewport || t3, r2 = () => {
        var n4, r3;
        let i3 = null != (r3 = null == (n4 = t3.visualViewport) ? void 0 : n4.height) ? r3 : t3.innerHeight;
        e3.style.setProperty("--dialog-viewport-height", `${i3}px`);
      };
      return r2(), n3.addEventListener("resize", r2), () => {
        n3.removeEventListener("resize", r2);
      };
    }, [eu, ei]), (0, r.useEffect)(() => {
      if (!o2 || !eu || !ei) return;
      let e3 = et2.current;
      if (e3 && !e3.querySelector("[data-dialog-dismiss]")) {
        var t3 = en.hide;
        let n3 = (0, d.YE)(e3).createElement("button");
        return n3.type = "button", n3.tabIndex = -1, n3.textContent = "Dismiss popup", Object.assign(n3.style, { border: "0px", clip: "rect(0 0 0 0)", height: "1px", margin: "-1px", overflow: "hidden", padding: "0px", position: "absolute", whiteSpace: "nowrap", width: "1px" }), n3.addEventListener("click", t3), e3.prepend(n3), () => {
          n3.removeEventListener("click", t3), n3.remove();
        };
      }
    }, [en, o2, eu, ei]), (0, u.UQ)(() => {
      if (!V() || el || !eu || !ei) return;
      let e3 = et2.current;
      if (e3) return H(e3);
    }, [el, eu, ei]);
    let ev = el && ei;
    (0, u.UQ)(() => {
      if (!ea || !ev) return;
      var e3 = [et2.current];
      let { body: t3 } = (0, d.YE)(e3[0]), n3 = [];
      return O(ea, e3, (e4) => {
        n3.push(S(e4, T(ea), true));
      }), (0, F.cy)(S(t3, T(ea), true), () => {
        for (let e4 of n3) e4();
      });
    }, [ea, ev, W2]);
    let ey = (0, u._q)(g2);
    (0, u.UQ)(() => {
      if (!ea || !ev) return;
      let { disclosureElement: e3 } = en.getState(), t3 = [et2.current, ...ey() || [], ...eg.map((e4) => e4.getState().contentElement)];
      return o2 ? (0, F.cy)(P(ea, t3), (function(e4, t4) {
        let n3 = [], r2 = t4.map((e5) => null == e5 ? void 0 : e5.id);
        return O(e4, t4, (e5) => {
          M(e5, ...r2) || !(function(e6, ...t5) {
            if (!e6) return false;
            let n4 = e6.getAttribute("data-focus-trap");
            return null != n4 && (!t5.length || "" !== n4 && t5.some((e7) => n4 === e7));
          })(e5, ...r2) && n3.unshift(H(e5, t4));
        }, (e5) => {
          e5.hasAttribute("role") && (t4.some((t5) => t5 && (0, d.gR)(t5, e5)) || n3.unshift(E(e5, "role", "none")));
        }), () => {
          for (let e5 of n3) e5();
        };
      })(ea, t3)) : P(ea, [e3, ...t3]);
    }, [ea, en, ev, ey, eg, o2, W2]);
    let eD = !!b2, eb = (0, u.O4)(b2), [ew, ex] = (0, r.useState)(false);
    (0, r.useEffect)(() => {
      if (!el || !eD || !ei || !(null == ec ? void 0 : ec.isConnected)) return;
      let e3 = X(A2, true) || ec.querySelector("[data-autofocus=true],[autofocus]") || (0, p.LC)(ec, true, s2 && es) || ec, t3 = (0, p.tp)(e3);
      eb(t3 ? e3 : null) && (ex(true), queueMicrotask(() => {
        e3.focus(), G && t3 && e3.scrollIntoView({ block: "nearest", inline: "nearest" });
      }));
    }, [el, eD, ei, ec, A2, s2, es, eb]);
    let ek = !!x2, eE = (0, u.O4)(x2), [eS, eC] = (0, r.useState)(false);
    (0, r.useEffect)(() => {
      if (el) return eC(true), () => eC(false);
    }, [el]);
    let eF = (0, r.useCallback)((e3, t3 = true) => {
      let { disclosureElement: n3 } = en.getState();
      if ((function(e4) {
        let t4 = (0, d.bq)();
        return !(!t4 || e4 && (0, d.gR)(e4, t4)) && !!(0, p.tp)(t4);
      })(e3)) return;
      let r2 = X(R2) || n3;
      if (null == r2 ? void 0 : r2.id) {
        let e4 = (0, d.YE)(r2), t4 = `[aria-activedescendant="${r2.id}"]`, n4 = e4.querySelector(t4);
        n4 && (r2 = n4);
      }
      if (r2 && !(0, p.tp)(r2)) {
        let e4 = r2.closest("[data-dialog]");
        if (null == e4 ? void 0 : e4.id) {
          let t4 = (0, d.YE)(e4), n4 = `[aria-controls~="${e4.id}"]`, i4 = t4.querySelector(n4);
          i4 && (r2 = i4);
        }
      }
      let i3 = r2 && (0, p.tp)(r2);
      if (!i3 && t3) return void requestAnimationFrame(() => eF(e3, false));
      eE(i3 ? r2 : null) && i3 && (null == r2 || r2.focus({ preventScroll: true }));
    }, [en, R2, eE]), eA = (0, r.useRef)(false);
    (0, u.UQ)(() => {
      if (el || !eS || !ek) return;
      let e3 = et2.current;
      eA.current = true, eF(e3);
    }, [el, eS, ei, ek, eF]), (0, r.useEffect)(() => {
      if (!eS || !ek) return;
      let e3 = et2.current;
      return () => {
        if (eA.current) {
          eA.current = false;
          return;
        }
        eF(e3);
      };
    }, [eS, ek, eF]);
    let eT = (0, u.O4)(l2);
    (0, r.useEffect)(() => {
      if (ei && eu) return (0, h.dg)("keydown", (e3) => {
        if ("Escape" !== e3.key || e3.defaultPrevented) return;
        let t3 = et2.current;
        if (!t3 || B(t3)) return;
        let n3 = e3.target;
        if (!n3) return;
        let { disclosureElement: r2 } = en.getState();
        ("BODY" === n3.tagName || (0, d.gR)(t3, n3) || !r2 || (0, d.gR)(r2, n3)) && eT(e3) && en.hide();
      }, true);
    }, [en, ei, eu, eT]);
    let eO = (J2 = (0, u.w7)(J2, (e3) => (0, m.jsx)(D, { level: o2 ? 1 : void 0, children: e3 }), [o2])).hidden, eM = J2.alwaysVisible;
    J2 = (0, u.w7)(J2, (e3) => a2 ? (0, m.jsxs)(m.Fragment, { children: [(0, m.jsx)(K, { store: en, backdrop: a2, hidden: eO, alwaysVisible: eM }), e3] }) : e3, [en, a2, eO, eM]);
    let [eR, eI] = (0, r.useState)(), [eB, eP] = (0, r.useState)();
    return J2 = w({ ...J2 = { id: ea, "data-dialog": "", role: "dialog", tabIndex: i2 ? -1 : void 0, "aria-labelledby": eR, "aria-describedby": eB, ...J2 = (0, u.w7)(J2, (e3) => (0, m.jsx)(Z.XP, { value: en, children: (0, m.jsx)(Z.YH.Provider, { value: eI, children: (0, m.jsx)(Z.oL.Provider, { value: eP, children: e3 }) }) }), [en]), ref: (0, u.SV)(et2, J2.ref) }, autoFocusOnShow: ew }), J2 = (0, q.aT)({ store: en, ...J2 }), J2 = v({ portal: s2, ...J2 = (0, _.Wc)({ ...J2, focusable: i2 }), portalRef: er, preserveTabOrder: es });
  });
  function et(e2, t2 = Z.cH) {
    return (0, o.Rf)(function(n2) {
      let r2 = t2(), i2 = n2.store || r2;
      return (0, N.O$)(i2, (e3) => !n2.unmountOnHide || (null == e3 ? void 0 : e3.mounted) || !!n2.open) ? (0, m.jsx)(e2, { ...n2 }) : null;
    });
  }
  et((0, o.Rf)(function(e2) {
    let t2 = ee(e2);
    return (0, o.n)("div", t2);
  }), Z.cH);
}, 53296: (e, t, n) => {
  n.d(t, { D: () => m, O: () => f });
  var r = n(46947), i = n(60510), o = n(60749), s = n(2619), a = n(32617), l = n(67861), u = n(12059), c = n(12071), d = n(65690), h = n(73857), p = n(94270), f = (0, l.ab)(function({ store: e2, hideOnClick: t2 = true, preventScrollOnKeyDown: n2 = true, focusOnHover: l2, blurOnHoverEnd: f2, ...m2 }) {
    let g = (0, r.wI)(true), v = (0, i.L8)();
    e2 = e2 || g || v, (0, p.V1)(e2, false);
    let y = m2.onClick, D = (0, u.O4)(t2), b = "hideAll" in e2 ? e2.hideAll : void 0, w = !!b, x = (0, u._q)((e3) => {
      null == y || y(e3), !(e3.defaultPrevented || (0, d.RN)(e3) || (0, d.$b)(e3)) && b && "menu" !== e3.currentTarget.getAttribute("aria-haspopup") && D(e3) && b();
    }), k = (0, a.O$)(e2, (e3) => "contentElement" in e3 ? e3.contentElement : null);
    return m2 = { role: (0, c.cn)(k, "menuitem"), ...m2, onClick: x }, m2 = (0, s.k)({ store: e2, preventScrollOnKeyDown: n2, ...m2 }), m2 = (0, o.T)({ store: e2, ...m2, focusOnHover(t3) {
      if (!e2 || !("function" == typeof l2 ? l2(t3) : null == l2 || l2)) return false;
      let { baseElement: n3, items: r2 } = e2.getState();
      return w ? (t3.currentTarget.hasAttribute("aria-expanded") && t3.currentTarget.focus(), true) : !!(function(e3, t4, n4) {
        var r3;
        if (!e3) return false;
        if ((0, h.oW)(e3)) return true;
        let i2 = null == t4 ? void 0 : t4.find((e4) => {
          var t5;
          return e4.element !== n4 && (null == (t5 = e4.element) ? void 0 : t5.getAttribute("aria-expanded")) === "true";
        }), o2 = null == (r3 = null == i2 ? void 0 : i2.element) ? void 0 : r3.getAttribute("aria-controls");
        if (!o2) return false;
        let s2 = (0, c.YE)(e3).getElementById(o2);
        return !!s2 && (!!(0, h.oW)(s2) || !!s2.querySelector("[role=menuitem][aria-expanded=true]"));
      })(n3, r2, t3.currentTarget) && (t3.currentTarget.focus(), true);
    }, blurOnHoverEnd: (e3) => "function" == typeof f2 ? f2(e3) : null != f2 ? f2 : w });
  }), m = (0, l.ph)((0, l.Rf)(function(e2) {
    let t2 = f(e2);
    return (0, l.n)("div", t2);
  }));
}, 53371: (e, t) => {
  var n = {}.propertyIsEnumerable, r = Object.getOwnPropertyDescriptor;
  t.f = r && !n.call({ 1: 2 }, 1) ? function(e2) {
    var t2 = r(this, e2);
    return !!t2 && t2.enumerable;
  } : n;
}, 54183: (e, t, n) => {
  n.d(t, { p: () => h });
  var r = n(46947), i = n(53239), o = (0, i.createContext)(false), s = n(67861), a = n(94270), l = n(80263), u = (0, l.jsx)("svg", { display: "block", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5, viewBox: "0 0 16 16", height: "1em", width: "1em", children: (0, l.jsx)("polyline", { points: "4,8 7,12 12,4" }) }), c = (0, s.ab)(function({ store: e2, checked: t2, ...n2 }) {
    var r2;
    let s2 = (0, i.useContext)(o), l2 = (r2 = { checked: t2 = null != t2 ? t2 : s2, children: n2.children }).checked ? r2.children || u : "function" == typeof r2.children ? r2.children : null;
    return n2 = { "aria-hidden": true, ...n2, children: l2, style: { width: "1em", height: "1em", pointerEvents: "none", ...n2.style } }, (0, a.HR)(n2);
  });
  (0, s.Rf)(function(e2) {
    let t2 = c(e2);
    return (0, s.n)("span", t2);
  });
  var d = (0, s.ab)(function({ store: e2, checked: t2, ...n2 }) {
    let o2 = (0, i.useContext)(r.lY);
    return t2 = null != t2 ? t2 : o2, n2 = c({ ...n2, checked: t2 });
  }), h = (0, s.Rf)(function(e2) {
    let t2 = d(e2);
    return (0, s.n)("span", t2);
  });
}, 54328: (e, t, n) => {
  n.d(t, { A: () => r });
  let r = () => /[#*0-9]\uFE0F?\u20E3|[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23ED-\u23EF\u23F1\u23F2\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692\u2694-\u2697\u2699\u269B\u269C\u26A0\u26A7\u26AA\u26B0\u26B1\u26BD\u26BE\u26C4\u26C8\u26CF\u26D1\u26E9\u26F0-\u26F5\u26F7\u26F8\u26FA\u2702\u2708\u2709\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B55\u3030\u303D\u3297\u3299]\uFE0F?|[\u261D\u270C\u270D](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?|[\u270A\u270B](?:\uD83C[\uDFFB-\uDFFF])?|[\u23E9-\u23EC\u23F0\u23F3\u25FD\u2693\u26A1\u26AB\u26C5\u26CE\u26D4\u26EA\u26FD\u2705\u2728\u274C\u274E\u2753-\u2755\u2795-\u2797\u27B0\u27BF\u2B50]|\u26D3\uFE0F?(?:\u200D\uD83D\uDCA5)?|\u26F9(?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|\u2764\uFE0F?(?:\u200D(?:\uD83D\uDD25|\uD83E\uDE79))?|\uD83C(?:[\uDC04\uDD70\uDD71\uDD7E\uDD7F\uDE02\uDE37\uDF21\uDF24-\uDF2C\uDF36\uDF7D\uDF96\uDF97\uDF99-\uDF9B\uDF9E\uDF9F\uDFCD\uDFCE\uDFD4-\uDFDF\uDFF5\uDFF7]\uFE0F?|[\uDF85\uDFC2\uDFC7](?:\uD83C[\uDFFB-\uDFFF])?|[\uDFC4\uDFCA](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDFCB\uDFCC](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDCCF\uDD8E\uDD91-\uDD9A\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF43\uDF45-\uDF4A\uDF4C-\uDF7C\uDF7E-\uDF84\uDF86-\uDF93\uDFA0-\uDFC1\uDFC5\uDFC6\uDFC8\uDFC9\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF8-\uDFFF]|\uDDE6\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF]|\uDDE7\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF]|\uDDE8\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF7\uDDFA-\uDDFF]|\uDDE9\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF]|\uDDEA\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA]|\uDDEB\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7]|\uDDEC\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE]|\uDDED\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA]|\uDDEE\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9]|\uDDEF\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5]|\uDDF0\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF]|\uDDF1\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE]|\uDDF2\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF]|\uDDF3\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF]|\uDDF4\uD83C\uDDF2|\uDDF5\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE]|\uDDF6\uD83C\uDDE6|\uDDF7\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC]|\uDDF8\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF]|\uDDF9\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF]|\uDDFA\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF]|\uDDFB\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA]|\uDDFC\uD83C[\uDDEB\uDDF8]|\uDDFD\uD83C\uDDF0|\uDDFE\uD83C[\uDDEA\uDDF9]|\uDDFF\uD83C[\uDDE6\uDDF2\uDDFC]|\uDF44(?:\u200D\uD83D\uDFEB)?|\uDF4B(?:\u200D\uD83D\uDFE9)?|\uDFC3(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?|\uDFF3\uFE0F?(?:\u200D(?:\u26A7\uFE0F?|\uD83C\uDF08))?|\uDFF4(?:\u200D\u2620\uFE0F?|\uDB40\uDC67\uDB40\uDC62\uDB40(?:\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDC73\uDB40\uDC63\uDB40\uDC74|\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F)?)|\uD83D(?:[\uDC3F\uDCFD\uDD49\uDD4A\uDD6F\uDD70\uDD73\uDD76-\uDD79\uDD87\uDD8A-\uDD8D\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA\uDECB\uDECD-\uDECF\uDEE0-\uDEE5\uDEE9\uDEF0\uDEF3]\uFE0F?|[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDC8F\uDC91\uDCAA\uDD7A\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC](?:\uD83C[\uDFFB-\uDFFF])?|[\uDC6E\uDC70\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4\uDEB5](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD74\uDD90](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?|[\uDC00-\uDC07\uDC09-\uDC14\uDC16-\uDC25\uDC27-\uDC3A\uDC3C-\uDC3E\uDC40\uDC44\uDC45\uDC51-\uDC65\uDC6A\uDC79-\uDC7B\uDC7D-\uDC80\uDC84\uDC88-\uDC8E\uDC90\uDC92-\uDCA9\uDCAB-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDDA4\uDDFB-\uDE2D\uDE2F-\uDE34\uDE37-\uDE41\uDE43\uDE44\uDE48-\uDE4A\uDE80-\uDEA2\uDEA4-\uDEB3\uDEB7-\uDEBF\uDEC1-\uDEC5\uDED0-\uDED2\uDED5-\uDED7\uDEDC-\uDEDF\uDEEB\uDEEC\uDEF4-\uDEFC\uDFE0-\uDFEB\uDFF0]|\uDC08(?:\u200D\u2B1B)?|\uDC15(?:\u200D\uD83E\uDDBA)?|\uDC26(?:\u200D(?:\u2B1B|\uD83D\uDD25))?|\uDC3B(?:\u200D\u2744\uFE0F?)?|\uDC41\uFE0F?(?:\u200D\uD83D\uDDE8\uFE0F?)?|\uDC68(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDC68\uDC69]\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFE])))?))?|\uDC69(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?[\uDC68\uDC69]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?|\uDC69\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?))|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFE])))?))?|\uDC6F(?:\u200D[\u2640\u2642]\uFE0F?)?|\uDD75(?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|\uDE2E(?:\u200D\uD83D\uDCA8)?|\uDE35(?:\u200D\uD83D\uDCAB)?|\uDE36(?:\u200D\uD83C\uDF2B\uFE0F?)?|\uDE42(?:\u200D[\u2194\u2195]\uFE0F?)?|\uDEB6(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?)|\uD83E(?:[\uDD0C\uDD0F\uDD18-\uDD1F\uDD30-\uDD34\uDD36\uDD77\uDDB5\uDDB6\uDDBB\uDDD2\uDDD3\uDDD5\uDEC3-\uDEC5\uDEF0\uDEF2-\uDEF8](?:\uD83C[\uDFFB-\uDFFF])?|[\uDD26\uDD35\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD\uDDCF\uDDD4\uDDD6-\uDDDD](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDDDE\uDDDF](?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD0D\uDD0E\uDD10-\uDD17\uDD20-\uDD25\uDD27-\uDD2F\uDD3A\uDD3F-\uDD45\uDD47-\uDD76\uDD78-\uDDB4\uDDB7\uDDBA\uDDBC-\uDDCC\uDDD0\uDDE0-\uDDFF\uDE70-\uDE7C\uDE80-\uDE89\uDE8F-\uDEC2\uDEC6\uDECE-\uDEDC\uDEDF-\uDEE9]|\uDD3C(?:\u200D[\u2640\u2642]\uFE0F?|\uD83C[\uDFFB-\uDFFF])?|\uDDCE(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?|\uDDD1(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1|\uDDD1\u200D\uD83E\uDDD2(?:\u200D\uD83E\uDDD2)?|\uDDD2(?:\u200D\uD83E\uDDD2)?))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFC-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFD-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFD\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFE]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF])))?))?|\uDEF1(?:\uD83C(?:\uDFFB(?:\u200D\uD83E\uDEF2\uD83C[\uDFFC-\uDFFF])?|\uDFFC(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFD-\uDFFF])?|\uDFFD(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])?|\uDFFE(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFD\uDFFF])?|\uDFFF(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFE])?))?)/g;
}, 55367: (e, t, n) => {
  n.d(t, { IB: () => I, Jt: () => b, cS: () => M });
  var r = n(76629), i = n(75373), o = n(96590), s = n(39231), a = n(12029), l = n(68102), u = n(30131), c = class e2 extends i.Ln {
    constructor(e3, t2, n2, r2) {
      super(e3, t2, n2), this.attribution = r2;
    }
    merge(t2) {
      if (t2 instanceof e2) {
        if (!this.attribution.userId || !t2.attribution.userId || this.attribution.userId !== t2.attribution.userId) return null;
        if (this.from + this.slice.size === t2.from && !this.slice.openEnd && !t2.slice.openStart) {
          let n3 = this.slice.size + t2.slice.size === 0 ? r.Ji.empty : new r.Ji(this.slice.content.append(t2.slice.content), this.slice.openStart, t2.slice.openEnd);
          return new e2(this.from, this.to + (t2.to - t2.from), n3, this.attribution);
        }
        if (t2.to === this.from && !this.slice.openStart && !t2.slice.openEnd) {
          let n3 = this.slice.size + t2.slice.size === 0 ? r.Ji.empty : new r.Ji(t2.slice.content.append(this.slice.content), t2.slice.openStart, this.slice.openEnd);
          return new e2(t2.from, this.to, n3, this.attribution);
        }
      }
      let n2 = super.merge(t2);
      return n2 ? e2.fromReplaceStep(n2, this.attribution) : null;
    }
    invert(t2) {
      return e2.fromReplaceStep(super.invert(t2), this.attribution);
    }
    map(t2) {
      let n2 = super.map(t2);
      return n2 ? e2.fromReplaceStep(n2, this.attribution) : null;
    }
    toJSON() {
      return { ...super.toJSON(), attribution: JSON.parse(JSON.stringify(this.attribution)), stepType: "changeTrack" };
    }
    static toReplaceStep(e3) {
      return new i.Ln(e3.from, e3.to, e3.slice);
    }
    static fromReplaceStep(t2, n2) {
      return new e2(t2.from, t2.to, t2.slice, n2);
    }
    static isChangeTrackingStep(t2) {
      return t2 instanceof e2;
    }
    static fromJSON(t2, n2) {
      if ("number" != typeof n2.from || "number" != typeof n2.to || "object" != typeof n2.attribution) throw RangeError("Invalid input for ReplaceStep.fromJSON");
      return new e2(n2.from, n2.to, r.Ji.fromJSON(t2, n2.slice), n2.attribution);
    }
  };
  c.jsonID("changeTrack", c);
  var d = false;
  function h(e2, t2) {
    if (!e2) return e2;
    if (Array.isArray(e2)) return e2.map((e3) => h(e3, t2));
    if ("object" != typeof e2) return e2;
    let n2 = { ...e2 };
    return n2.marks && Array.isArray(n2.marks) && (n2.marks = n2.marks.map((e3) => {
      if (!e3 || !e3.type) return e3;
      let n3 = e3.type;
      for (; n3.includes("--") && !t2.marks[n3]; ) {
        let e4 = n3.split("--");
        if (e4.length <= 1) break;
        e4.pop(), n3 = e4.join("--");
      }
      return t2.marks[n3] ? { ...e3, type: n3 } : null;
    }).filter(Boolean)), n2.content && Array.isArray(n2.content) && (n2.content = h(n2.content, t2)), n2;
  }
  var p = { log: (...e2) => {
    d && window.console.log(...e2);
  }, group: (...e2) => {
    d && window.console.group(...e2);
  }, groupCollapsed: (...e2) => {
    d && window.console.groupCollapsed(...e2);
  }, groupEnd: () => {
    d && window.console.groupEnd();
  } }, f = (e2, t2) => {
    var n2;
    return null !== e2 && (void 0 === t2 ? !e2.deleted : t2.sv.has(e2.id.client) && (null != (n2 = t2.sv.get(e2.id.client)) ? n2 : 0) > e2.id.clock && !s.X(t2.ds, e2.id));
  }, m = (e2, t2, n2, r2, i2, o2, a2, l2, u2, c2) => {
    if (e2 instanceof s.WF) return y(e2, t2, n2, r2, i2, o2, a2, l2, u2, c2);
    throw Error("Unexpected type");
  }, g = (e2, t2, n2, r2, i2, o2, a2, l2, u2, c2) => {
    let d2 = (e3, d3) => (p.log("make child", { curOffset: e3, initialOffset: a2 }), d3.constructor === s.WF ? m(d3, t2, n2, r2, i2, o2, e3, l2, u2, c2) : d3.constructor === s.BK ? e3 : D(d3, t2, n2, r2, i2, o2, e3, l2, u2));
    return void 0 === r2 || void 0 === i2 ? e2.toArray().reduce(d2, a2) : s.br(e2, new s.Fm(i2.ds, r2.sv)).reduce(d2, a2);
  }, v = (e2, t2, n2, r2, i2, s2, a2, l2) => {
    var u2;
    let { content: c2 } = (0, o.Mu)(e2), d2 = h(c2.flat(1), t2), p2 = t2.nodeFromJSON({ type: e2.nodeName, attrs: e2.getAttributes(r2), content: d2 });
    return s2.insertWithAttribution(a2, p2, l2("added", null == (u2 = e2._item) ? void 0 : u2.id)), a2 + p2.nodeSize;
  }, y = (e2, t2, n2, r2, i2, o2, s2, a2, l2, u2) => {
    var c2, d2, h2, m2, y2, D2;
    let b2 = `createNode "${e2.nodeName}" starting at ${s2}`, w2 = u2.some((t3) => e2.nodeName.startsWith(t3));
    p.group(b2), p.log({ initialOffset: s2, doc: o2.doc.toString(), prevNode: null == (c2 = o2.doc.nodeAt(Math.max(s2 - 1, 0))) ? void 0 : c2.toString(), currentNode: null == (d2 = o2.doc.nodeAt(s2)) ? void 0 : d2.toString(), nextNode: null == (h2 = o2.doc.nodeAt(Math.min(s2 + 1, o2.doc.nodeSize - 2))) ? void 0 : h2.toString(), isIgnoredNode: w2 });
    let x2 = o2.doc.nodeAt(s2), k2 = (null == (m2 = null == x2 ? void 0 : x2.type) ? void 0 : m2.name) === e2.nodeName, E2 = f(e2._item, r2), S2 = f(e2._item, i2);
    if (S2 && E2) if (p.log("visible in both snapshots", x2, e2.nodeName), k2) {
      let c3 = e2.getAttributes(r2), d3 = x2.attrs;
      Object.keys(c3).filter((e3) => d3[e3] !== c3[e3]).forEach((t3) => {
        var n3;
        let r3 = null == (n3 = e2._map.get(t3)) ? void 0 : n3.id;
        o2.setNodeAttributeWithAttribution(s2, t3, c3[t3], a2("added", r3));
      }), Object.keys(d3).forEach((t3) => {
        var n3;
        if (void 0 === c3[t3]) {
          let r3 = null == (n3 = e2._map.get(t3)) ? void 0 : n3.id;
          o2.setNodeAttributeWithAttribution(s2, t3, void 0, a2("removed", r3));
        }
      }), s2 += 1, s2 = g(e2, t2, n2, r2, i2, o2, s2, a2, l2, u2) + (x2.isAtom && !x2.isText ? 0 : 1);
    } else s2 = v(e2, t2, n2, r2, i2, o2, s2, a2);
    else if (S2 && !E2) p.log("visible in prev, not in current", x2, e2.nodeName), k2 && (w2 || o2.deleteWithAttribution(s2, s2 + x2.nodeSize, a2("removed", null == (y2 = e2._item) ? void 0 : y2.id)));
    else if (!S2 && E2) p.log("not visible in prev, visible in current", x2, e2.nodeName), w2 || (s2 = v(e2, t2, n2, r2, i2, o2, s2, a2));
    else throw p.log("not visible in either snapshot"), Error(`Unexpected case: node "${e2.nodeName}" not visible in either snapshot`);
    return p.log("done with children, offset is now", s2, o2.doc.toString(), null == (D2 = o2.doc.nodeAt(s2)) ? void 0 : D2.toString()), p.groupEnd(), s2;
  }, D = (e2, t2, n2, i2, o2, a2, l2, u2, c2) => {
    var d2, h2, m2, g2, v2, y2;
    p.groupCollapsed(`textNodes for "${e2.toString()}"`), p.log({ initialOffset: l2, state: a2.doc.toString() });
    let D2 = e2.toDelta(i2, o2, u2), b2 = (e3) => {
      do {
        if (!e3) return null;
        (e3 = e3.right) && p.log("intermediate", e3, e3.content.getContent().join(""), { isContentString: e3.content.constructor === s.DU, isVisible: f(e3, i2) });
      } while (e3 && e3.content.constructor !== s.DU);
      return e3;
    };
    p.log(JSON.stringify(D2));
    try {
      let n3 = (null == (d2 = e2._start) ? void 0 : d2.content.constructor) !== s.DU ? b2(e2._start) : e2._start, i3 = 0;
      for (let e3 = 0; e3 < D2.length; e3 += 1) {
        let o3 = D2[e3];
        p.log({ delta: o3, currentYItem: n3, offset: l2, cur: a2.doc.toString() });
        let s2 = [];
        if (o3.attributes && Object.keys(o3.attributes).forEach((e4) => {
          if ("ychange" === e4) return;
          let n4 = e4;
          for (; n4.includes("--") && !t2.marks[n4]; ) {
            let e5 = n4.split("--");
            if (e5.length <= 1 && "" === e5[0]) break;
            e5.pop(), n4 = e5.join("--");
          }
          t2.marks[n4] && (c2.some((e5) => n4.startsWith(e5)) || s2.push(t2.mark(n4, o3.attributes[e4])));
        }), null != (h2 = o3.attributes) && h2.ychange) switch (p.log(o3.attributes.ychange), o3.attributes.ychange.type) {
          case "removed":
            p.log("removing", l2, o3.insert);
            try {
              p.log("before", a2.doc.toJSON()), a2.deleteWithAttribution(l2, l2 + o3.insert.length, o3.attributes.ychange), l2 -= o3.insert.length, p.log("at", l2, a2.doc.toJSON());
            } catch (e4) {
              throw p.log("oops", e4), p.groupEnd(), e4;
            }
            break;
          case "added":
            p.log("adding", l2, o3.insert);
            try {
              p.log("before", a2.doc.toJSON()), a2.replaceWithAttribution(l2, l2, t2.text(o3.insert, s2), o3.attributes.ychange), p.log("at", l2, a2.doc.toJSON());
            } catch (e4) {
              throw p.log("oops", e4), p.groupEnd(), e4;
            }
            break;
          default:
            throw Error("Unexpected ychange type:", o3.attributes.ychange.type);
        }
        else {
          let e4 = a2.doc.slice(l2, l2 + o3.insert.length).content, d3 = r.FK.from(t2.text(o3.insert, s2));
          if (!(function e5(t3, n4, r2) {
            if (t3.childCount !== n4.childCount) return false;
            for (let i4 = 0; i4 < t3.childCount; i4 += 1) {
              let o4 = t3.child(i4), s3 = n4.child(i4);
              if (o4.type !== s3.type || o4.text !== s3.text) return false;
              let a3 = o4.marks.filter((e6) => !r2.some((t4) => e6.type.name.startsWith(t4))), l3 = s3.marks.filter((e6) => !r2.some((t4) => e6.type.name.startsWith(t4)));
              if (a3.length !== l3.length) return false;
              for (let e6 = 0; e6 < a3.length; e6 += 1) if (!a3[e6].eq(l3[e6])) return false;
              if (!e5(o4.content, s3.content, r2)) return false;
            }
            return true;
          })(e4, d3, c2)) {
            p.log("replacing", l2, o3.insert, n3);
            do {
              let e5 = o3.insert.slice(0, null == n3 ? void 0 : n3.length), r2 = false;
              (null == n3 ? void 0 : n3.content.getContent().join("")) === e5 && null != n3 && n3.left && (p.log("no change in content", n3), n3 = n3.left, r2 = true, p.log("moved to", n3));
              let c3 = u2("added", null == n3 ? void 0 : n3.id);
              r2 && (n3 = null != (m2 = null == n3 ? void 0 : n3.right) ? m2 : null), a2.replaceWithAttribution(l2, l2 + e5.length, t2.text(e5, s2), c3), p.log("at", l2, a2.doc.toString()), o3.insert = o3.insert.slice(e5.length), l2 += e5.length, n3 = b2(n3), i3 = 0;
            } while (n3 && o3.insert.length >= n3.length);
            continue;
          }
        }
        i3 += o3.insert.length, n3 && i3 >= n3.length && (p.log("moving to next YItem from", n3, null == n3 ? void 0 : n3.content.getContent().join("")), i3 = n3.length - i3, n3 = b2(n3.right), p.log("moved to next YItem", n3, null == n3 ? void 0 : n3.content.getContent().join(""))), l2 += o3.insert.length;
      }
      return p.groupEnd(), p.log("offset is now", l2, { cur: null == (g2 = a2.doc.nodeAt(l2)) ? void 0 : g2.toString(), prev: null == (v2 = a2.doc.nodeAt(l2 - 1)) ? void 0 : v2.toString(), next: null == (y2 = a2.doc.nodeAt(l2 + 1)) ? void 0 : y2.toString() }), l2;
    } catch (e3) {
      throw p.log(e3), p.groupEnd(), e3;
    }
  };
  function b({ snapshot: e2, prevSnapshot: t2, permanentUserDataMapField: n2 = "__tiptapcollab__users", field: i2 = "default", hydrateUserData: a2, schema: l2, enableDebugging: u2 = false, ignoredMarks: c2 = ["inlineThread"], ignoredNodes: m2 = ["blockThread"] }) {
    var g2, v2;
    let D2, b2, w2, k2, E2, S2, C2;
    if (d = u2, !(e2 instanceof Uint8Array) || !(t2 instanceof Uint8Array)) throw Error("Expected both snapshots to be v2 updates");
    return D2 = new s.JA({ gc: false }), s.Qs(D2, t2), k2 = s.P9(D2), b2 = r.bP.fromJSON(l2, h((0, o.vK)(D2, i2), l2)), s.Qs(D2, e2), w2 = s.P9(D2), p.log({ initialPrevSnapshot: t2, initialSnapshot: e2, prevSnapshot: k2, snapshot: w2, historyDoc: D2 }), d && "undefined" != typeof window && (g2 = s.PR(D2), v2 = "historyDoc", E2 = new Blob([g2], { type: "application/octet-stream" }), S2 = URL.createObjectURL(E2), (C2 = document.createElement("a")).href = S2, C2.download = v2, C2.style.display = "none", document.body.appendChild(C2), document.body.removeChild(C2), URL.revokeObjectURL(S2)), new Promise((e3, t3) => {
      let u3 = new x(b2), d2 = new s.i1(D2, D2.getMap(n2));
      D2.transact((n3) => {
        try {
          d2 && d2.dss.forEach((e4) => {
            s.O_(n3, e4, () => {
            });
          });
          let t4 = (e4, t5) => {
            let n4;
            p.log("computing ychange", { id: t5, type: e4 }), t5 && d2 && ("removed" === e4 && (n4 = null == d2 ? void 0 : d2.getUserByDeletedId(t5)), "added" !== e4 && n4 || (n4 = null == d2 ? void 0 : d2.getUserByClientId(t5.client)));
            let r2 = { id: t5, userId: n4, type: e4 };
            return p.log("ychange found", r2), { ...r2, ...null == a2 ? void 0 : a2(r2) };
          };
          s.br(D2.get(i2), new s.Fm(k2.ds, w2.sv)).reduce((e4, n4) => !n4._item.deleted || f(n4._item, w2) || f(n4._item, k2) ? y(n4, l2, b2, w2, k2, u3, e4, t4, c2, m2) : e4, 0), u3 = u3.simplify(), p.log("EXPECTED", r.bP.fromJSON(l2, h((0, o.vK)(D2, i2), l2)).toString()), p.log("OUTPUTTED", u3.doc.toString()), p.log("===================================================="), e3(u3);
        } catch (e4) {
          p.log("error", e4), t3(e4);
        }
      });
    });
  }
  var w = { log: () => {
  } }, x = class e2 extends i.dL {
    replaceWithAttribution(e3, t2, n2, o2) {
      w.log("replaceWithAttribution", e3, t2, n2.toString(), o2), w.log("doc-before", this.doc.toString());
      let s2 = new r.Ji(r.FK.from(n2), 0, 0), a2 = (0, i.$L)(this.doc, e3, t2, s2);
      return a2 && (this.step(c.fromReplaceStep(a2, o2)), w.log("doc-after", this.doc.toString())), this;
    }
    deleteWithAttribution(e3, t2, n2) {
      return this.replaceWithAttribution(e3, t2, [], n2);
    }
    insertWithAttribution(e3, t2, n2) {
      return this.replaceWithAttribution(e3, e3, t2, n2);
    }
    setNodeAttributeWithAttribution(e3, t2, n2, r2) {
      let i2 = this.doc.nodeAt(e3);
      if (!i2) throw Error("Node not found");
      return this.replaceWithAttribution(e3, e3 + i2.nodeSize, i2.type.create({ ...i2.attrs, [t2]: n2 }, i2.content), r2);
    }
    toTransform() {
      let e3 = new i.dL(this.doc);
      return this.steps.forEach((t2) => {
        t2 instanceof c ? e3.step(c.toReplaceStep(t2)) : e3.step(t2);
      }), e3;
    }
    simplify() {
      if (!this.docChanged) return this;
      w.log("pre-simplify", this);
      let t2 = new e2(this.docs[0]), n2 = this.steps.slice();
      for (; n2.length; ) {
        let e3 = n2.shift();
        if (e3) {
          for (; n2.length && e3.merge(n2[0]); ) {
            let t3 = n2.shift();
            t3 && (e3 = e3.merge(t3));
          }
          t2.step(e3);
        }
      }
      return w.log("simplified", t2, `merged ${this.steps.length - t2.steps.length} steps`), t2;
    }
    toJSON() {
      return { type: "changeTrackingTransform", steps: this.steps.map((e3) => e3.toJSON()), doc: this.doc.toJSON(), docs: this.docs.map((e3) => e3.toJSON()) };
    }
    toDiff(e3) {
      return (function(e4, t2) {
        let n2 = [];
        for (let t3 = 0; t3 < e4.steps.length; t3 += 1) {
          let i2 = e4.steps[t3];
          i2 instanceof c && (n2 = n2.concat((function e5(t4, n3, i3) {
            var o2, s2, a2;
            if (t4.from === t4.to) {
              let e6 = t4.slice.content;
              return S(e6) ? [{ attribution: t4.attribution, type: "inline-insert", from: t4.from, to: t4.from + e6.size, content: e6, diffContentType: "content" }] : [{ attribution: t4.attribution, type: "block-insert", from: t4.from, to: t4.from + e6.size, content: e6, diffContentType: "content" }];
            }
            if (0 === t4.slice.size) {
              let e6 = n3.slice(t4.from, t4.to).content;
              return S(e6) ? [{ attribution: t4.attribution, type: "inline-delete", from: t4.from, to: t4.to, content: e6, diffContentType: "content" }] : [{ attribution: t4.attribution, type: "block-delete", from: t4.from, to: t4.to, content: e6, diffContentType: "content" }];
            }
            let l2 = n3.nodeAt(t4.from);
            if (l2 && (function e6(t5, n4, i4 = k) {
              let o3 = r.FK.from(t5), s3 = r.FK.from(n4);
              if (o3.childCount !== s3.childCount) return false;
              let a3 = o3.childCount;
              for (let t6 = 0; t6 < a3; t6 += 1) if (!(function(t7, n5, r2 = k) {
                let { marks: i5, attrs: o4, content: s4, type: a4, text: l3 } = { ...k, ...r2 };
                if (a4 && t7.type !== n5.type || l3 && t7.text !== n5.text || o4 && !E(t7.attrs, n5.attrs)) return false;
                if (i5) {
                  if (t7.marks.length !== n5.marks.length) return false;
                  for (let e7 = 0; e7 < t7.marks.length; e7 += 1) if (t7.marks[e7].type !== n5.marks[e7].type || !E(t7.marks[e7].attrs, n5.marks[e7].attrs)) return false;
                }
                return !(s4 && !e6(t7.content, n5.content));
              })(o3.child(t6), s3.child(t6), i4)) return false;
              return true;
            })(t4.slice.content, l2, { attrs: false })) return [{ attribution: t4.attribution, type: S(t4.slice.content) ? "inline-update" : "block-update", from: t4.from, to: t4.to, content: t4.slice.content, previousContent: r.FK.from(l2), previousAttributes: l2.attrs, attributes: (null == (o2 = t4.slice.content.firstChild) ? void 0 : o2.attrs) || {}, diffContentType: "attribute-only" }];
            let u2 = (s2 = n3.slice(t4.from, t4.to).content, a2 = t4.slice.content, s2 && a2 && s2.textBetween(0, s2.size) === a2.textBetween(0, a2.size) ? "mark-only" : "content");
            return e5(new c(t4.from, t4.to, r.Ji.empty, t4.attribution), n3, i3).concat(e5(new c(t4.from, t4.from, t4.slice, t4.attribution), n3, i3)).map((e6) => ({ ...e6, diffContentType: u2 }));
          })(i2, e4.docs[t3], e4)));
        }
        return n2 = (function(e5) {
          var t3, n3;
          for (let i2 = 0; i2 < e5.length; i2 += 1) {
            let o2 = e5[i2];
            if ("inline-delete" !== o2.type && "block-delete" !== o2.type) continue;
            let s2 = o2.content, a2 = o2.from;
            for (let l2 = i2 + 1; l2 < e5.length; l2 += 1) {
              let i3 = e5[l2];
              if (i3.from > a2 + 1) break;
              if (a2 = i3.to, ("block-insert" === i3.type || "inline-insert" === i3.type) && i3.attribution.userId === o2.attribution.userId) {
                let e6 = null, a3 = 0, l3 = 0, u2 = null, c2 = 0, d2 = 0;
                for (let o3 = 0; o3 < i3.content.childCount; o3 += 1) {
                  let h2 = i3.content.child(o3), p2 = h2.content;
                  h2.isText && (p2 = r.FK.from(h2));
                  let f2 = null != (t3 = p2.findDiffStart(s2)) ? t3 : p2.size;
                  f2 > a3 && (e6 = p2, a3 = f2, l3 = o3);
                  let m2 = null != (n3 = p2.findDiffEnd(s2)) ? n3 : p2.size, g2 = 0;
                  m2 && (g2 = "number" == typeof m2 ? m2 : p2.size - m2.a), g2 > c2 && (u2 = p2, c2 = g2, d2 = o3);
                }
                if (a3 >= c2 && e6) {
                  i3.trimLeft = a3, i3.trimLeftIndex = l3, i3.content.forEach((e7, t4, n4) => {
                    n4 === l3 && (o2.from = i3.from + t4 + a3 + 1);
                  }), o2.content = s2.cut(a3);
                  break;
                }
                if (u2) {
                  i3.trimRight = c2, i3.trimRightIndex = d2, o2.content = s2.cut(0, s2.size - c2);
                  break;
                }
              } else break;
            }
          }
          return e5;
        })(n2), null != t2 && t2.transformDiffs && (n2 = t2.transformDiffs(n2)), n2;
      })(this, e3);
    }
  }, k = { marks: true, attrs: true, content: true, type: true, text: true };
  function E(e2, t2) {
    let n2 = Object.keys(e2).sort(), r2 = Object.keys(t2).sort();
    if (n2.length !== r2.length) return false;
    for (let i2 = 0; i2 < n2.length; i2 += 1) if (n2[i2] !== r2[i2] || e2[n2[i2]] !== t2[n2[i2]]) return false;
    return true;
  }
  function S(e2) {
    var t2;
    return 1 === e2.childCount && !!(null != (t2 = e2.firstChild) && t2.isInline);
  }
  var C = { "inline-insert": "insert", "block-insert": "insert", "inline-delete": "delete", "block-delete": "delete", "inline-update": "update", "block-update": "update" }, F = { "inline-insert": "span", "block-insert": "div", "inline-delete": "span", "block-delete": "div", "inline-update": "span", "block-update": "div" };
  function A(e2, t2) {
    let n2 = "";
    if ("object" != typeof e2) return "string" == typeof e2 && e2.startsWith("#") ? `background-color: ${e2};` : n2;
    if (e2.backgroundColor && (n2 += `background-color: ${e2.backgroundColor};`), e2.color && (n2 += `color: ${e2.color};`), t2 in e2 && e2[t2]) return A(e2[t2], t2);
    if (t2 in C && C[t2] in e2) {
      let n3 = e2[C[t2]];
      if (n3) return A(n3, t2);
    }
    return n2;
  }
  function T({ tag: e2, className: t2, diff: n2, getAsHTML: r2, editor: i2, color: o2, attributes: s2, isEmpty: a2 }) {
    let l2 = document.createElement(e2);
    return o2 && l2.setAttribute("style", A(o2, n2.type)), l2.setAttribute("class", t2), Object.keys(s2).forEach((e3) => {
      l2.setAttribute(e3, s2[e3]);
    }), l2.dataset.diffType = n2.type, n2.attribution.userId && (l2.dataset.diffUserId = n2.attribution.userId), a2 || l2.appendChild(r2({ diff: n2, editor: i2 })), l2;
  }
  function O({ diff: e2, editor: t2, getAsHTML: n2 = () => (function e3({ node: t3, editor: n3, pos: i3 = 0 }) {
    let o3 = n3.extensionManager.nodeViews, s2 = new DocumentFragment(), l2 = i3;
    return r.FK.from(t3).forEach((t4) => {
      if (!(t4.type.name in o3)) {
        s2.appendChild(r.ZF.fromSchema(n3.schema).serializeNode(t4)), l2 += t4.nodeSize;
        return;
      }
      let i4 = o3[t4.type.name](t4, n3.view, () => l2, [], a.zF.empty);
      i4.contentDOM && i4.contentDOM.appendChild(e3({ node: t4.content, editor: n3, pos: l2 })), s2.appendChild(i4.dom), l2 += t4.nodeSize;
    }), s2;
  })({ node: e2.content, editor: t2, pos: e2.from }), tr: i2, attributes: o2 = {} }) {
    let s2 = `diff ${C[e2.type]} ${e2.type}`, l2 = { class: s2, style: e2.attribution.color ? A(e2.attribution.color, e2.type) : void 0, nodeName: F[e2.type], "data-diff-type": e2.type, "data-diff-user-id": e2.attribution.userId, ...o2 }, u2 = { diff: e2 };
    switch (e2.type) {
      case "inline-delete":
      case "block-delete":
        return a.NZ.widget(e2.from, T({ tag: F[e2.type], className: s2, diff: e2, getAsHTML: n2, editor: t2, color: e2.attribution.color, attributes: o2 }), u2);
      case "inline-update":
      case "block-update": {
        let t3 = i2.doc.nodeAt(e2.from);
        return t3 ? a.NZ.node(e2.from, e2.from + t3.nodeSize, l2, u2) : null;
      }
      case "inline-insert":
      case "block-insert": {
        let r2 = [];
        return e2.content.forEach((s3, c2, d2) => {
          let h2 = (function({ node: e3, diff: t3, offset: n3, tr: r3, getAsHTML: i3, editor: o3, attributes: s4, spec: l3, createDomElement: u3 }) {
            let c3 = [];
            if (!e3.isBlock && "block-insert" !== t3.type) return c3;
            let d3 = t3.from + n3 - 1;
            for (; d3 > 0 && !r3.doc.resolve(d3).parent.inlineContent; ) d3 -= 1;
            if (d3 <= 0) return c3;
            let h3 = r3.doc.resolve(d3);
            if (d3 !== h3.end()) return c3;
            let p3 = h3.parent, f3 = "paragraph" === p3.type.name && !p3.content.size;
            return c3.push(a.NZ.widget(d3, u3({ tag: "span", className: `diff line-break ${f3 ? "line-break--empty-paragraph" : ""}`, diff: t3, getAsHTML: i3, editor: o3, color: t3.attribution.color, attributes: s4, isEmpty: true }), l3)), c3;
          })({ node: s3, diff: e2, offset: c2, tr: i2, getAsHTML: n2, editor: t2, attributes: o2, spec: u2, createDomElement: T });
          r2.push(...h2);
          let p2 = e2.trimLeft && d2 === e2.trimLeftIndex ? e2.trimLeft + 1 : 0, f2 = e2.trimRight && d2 === e2.trimRightIndex ? e2.trimRight : 0, m2 = e2.from + c2 + p2, g2 = e2.from + c2 + s3.nodeSize - f2;
          if (!(m2 >= g2)) {
            if (s3.isBlock && !(e2.trimLeft && d2 === e2.trimLeftIndex) && !(e2.trimRight && d2 === e2.trimRightIndex)) {
              (s3.content.size || "paragraph" !== s3.type.name) && r2.push(a.NZ.node(m2, g2, l2, u2));
              return;
            }
            r2.push(a.NZ.inline(m2, g2, l2, u2));
          }
        }), r2;
      }
      default:
        throw Error(`Unknown diff type: ${null == e2 ? void 0 : e2.type}`);
    }
  }
  function M({ provider: e2, fromVersion: t2, toVersion: n2 }) {
    let r2 = e2.getVersions(), i2 = Math.min(t2, n2 = null != n2 ? n2 : r2.length - 1), o2 = Math.max(t2, n2), a2 = r2.find((e3) => e3.version === i2), l2 = r2.find((e3) => e3.version === o2);
    return a2 !== l2 && a2 && l2 ? (e2.sendStateless(JSON.stringify({ action: "version.preview", version: l2.version })), e2.sendStateless(JSON.stringify({ action: "version.preview", version: a2.version })), new Promise((t3, n3) => {
      let r3 = null, i3 = null, o3 = setTimeout(() => n3(Error("operation timed out")), 1e4);
      e2.on("stateless", function n4(u2) {
        let c2 = JSON.parse(u2.payload);
        if ("version.preview" === c2.event && (c2.version === l2.version || c2.version === a2.version)) {
          let a3 = atob(c2.ydoc), u3 = a3.length, d2 = new Uint8Array(u3);
          for (let e3 = 0; e3 < u3; e3 += 1) d2[e3] = a3.charCodeAt(e3);
          c2.version === l2.version ? r3 = d2 : i3 = d2, r3 && i3 && (e2.off("stateless", n4), clearTimeout(o3), t3({ snapshot: s.ME(r3), prevSnapshot: s.ME(i3) }));
        }
      });
    })) : Promise.reject(Error("Versions are the same!"));
  }
  var R = new u.hs("snapshotCompare"), I = l.YY.create({ name: "snapshotCompare", addOptions: () => ({ mapDiffToDecorations: void 0, provider: null, transformDiffs: void 0 }), addStorage: () => ({ previousContent: null, isPreviewing: false, diffs: [], tr: null }), addCommands() {
    return { showDiff: (e2, { diffs: t2 } = {}) => ({ chain: n2, dispatch: r2, state: i2 }) => 0 === e2.steps.length ? (r2 && n2().hideDiff().run(), false) : (r2 && (this.storage.isPreviewing = true, this.storage.previousContent || Object.assign(this.storage, { previousContent: i2.doc.toJSON() }), Object.assign(this.storage, { diffs: null != t2 ? t2 : e2.toDiff({ transformDiffs: this.options.transformDiffs }), tr: e2 }), n2().setMeta("addToHistory", false).setMeta(R, true).setContent(e2.doc.toJSON()).run()), true), hideDiff: () => ({ chain: e2, dispatch: t2 }) => !!this.storage.previousContent && (t2 && (e2().setMeta("addToHistory", false).setMeta(R, false).setContent(this.storage.previousContent).run(), Object.assign(this.storage, { previousContent: null, isPreviewing: false, diffs: [] })), true), compareVersions: ({ onCompare: e2, hydrateUserData: t2, enableDebugging: n2 = false, field: r2 = "default", permanentUserDataMapField: i2 = "__tiptapcollab__users", ignoredMarks: o2 = ["inlineThread"], ignoredNodes: s2 = ["blockThread"], ...a2 }) => ({ dispatch: l2 }) => {
      let u2 = this.options.provider;
      if (!u2) throw Error("No provider passed!");
      if (!("getVersions" in u2)) return console.error("This provider does not support version history!"), false;
      let c2 = this.options;
      return l2 && (async () => {
        try {
          let l3;
          l3 = "fromVersion" in a2 ? await M({ provider: u2, fromVersion: a2.fromVersion, toVersion: a2.toVersion }) : { prevSnapshot: a2.prevSnapshot, snapshot: a2.snapshot };
          let d2 = await b({ snapshot: l3.snapshot, prevSnapshot: l3.prevSnapshot, schema: this.editor.schema, hydrateUserData: t2, permanentUserDataMapField: i2, field: r2, enableDebugging: n2, ignoredMarks: o2, ignoredNodes: s2 });
          if (!e2) return void this.editor.commands.showDiff(d2);
          e2({ editor: this.editor, tr: d2, get diffSet() {
            return d2.toDiff({ transformDiffs: c2.transformDiffs });
          } });
        } catch (t3) {
          if (!e2) return void this.editor.commands.hideDiff();
          e2({ error: t3 });
        }
      })(), true;
    } };
  }, addProseMirrorPlugins() {
    let e2 = this.editor, t2 = this.storage;
    return [new u.k_({ key: R, state: { init: () => ({ decorations: a.zF.empty }), apply: (n2, r2) => {
      let i2 = n2.getMeta(R);
      if (true === i2) {
        if (!t2.diffs || !t2.tr) return r2;
        let i3 = t2.diffs.flatMap((n3) => (this.options.mapDiffToDecorations || O)({ diff: n3, editor: e2, defaultMapDiffToDecorations: O, tr: t2.tr })).filter(Boolean);
        return { decorations: a.zF.create(n2.doc, i3) };
      }
      return false === i2 ? { decorations: a.zF.empty } : r2;
    } }, props: { decorations(e3) {
      var t3;
      return null == (t3 = this.getState(e3)) ? void 0 : t3.decorations;
    } } })];
  } });
}, 55657: (e) => {
  e.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
}, 56091: (e, t, n) => {
  n.r(t), n.d(t, { BLUE: () => M, BOLD: () => T, GREEN: () => I, GREY: () => R, ORANGE: () => _, PURPLE: () => P, RED: () => B, UNBOLD: () => O, UNCOLOR: () => N, VConsole: () => ei, createModuleLogger: () => es, createVConsole: () => eo, group: () => Q, groupCollapsed: () => Z, groupEnd: () => G, print: () => H, printCanvas: () => ee, printDom: () => X, printError: () => W, printImg: () => J, printImgBase64: () => K, vconsoles: () => et, warn: () => q });
  var r = n(31038), i = n(84474);
  class o {
    constructor(e2, t2) {
      this.left = e2, this.right = t2;
    }
  }
  let s = (e2, t2) => new o(e2, t2), a = (e2, t2) => e2.forEach((e3) => t2(e3.left, e3.right));
  var l = n(78240);
  let u = "undefined" != typeof document ? document : {}, c = (e2) => u.createElement(e2), d = () => u.createDocumentFragment();
  "undefined" != typeof DOMParser && new DOMParser();
  let h = (e2, t2) => (a(t2, (t3, n2) => {
    false === n2 ? e2.removeAttribute(t3) : true === n2 ? e2.setAttribute(t3, "") : e2.setAttribute(t3, n2);
  }), e2), p = (e2) => {
    let t2 = d();
    for (let n2 = 0; n2 < e2.length; n2++) D(t2, e2[n2]);
    return t2;
  }, f = (e2, t2) => (D(e2, p(t2)), e2), m = (e2, t2, n2) => e2.addEventListener(t2, n2), g = (e2, t2 = [], n2 = []) => f(h(c(e2), t2), n2), v = (e2) => u.createTextNode(e2), y = (e2) => l.map(e2, (e3, t2) => `${t2}:${e3};`).join(""), D = (e2, t2) => e2.appendChild(t2);
  u.ELEMENT_NODE, u.TEXT_NODE, u.CDATA_SECTION_NODE, u.COMMENT_NODE, u.DOCUMENT_NODE, u.DOCUMENT_TYPE_NODE, u.DOCUMENT_FRAGMENT_NODE;
  let b = JSON.stringify;
  JSON.parse;
  let w = [], x = () => {
    for (let e2 = 0; e2 < w.length; e2++) w[e2]();
    w = [];
  }, k = (e2) => {
    w.push(e2), 1 === w.length && setTimeout(x, 0);
  }, E = (e2) => class {
    constructor(e3) {
      this._ = e3;
    }
    destroy() {
      e2(this._);
    }
  };
  E(clearTimeout), E(clearInterval), E((e2) => "undefined" != typeof requestAnimationFrame && cancelAnimationFrame(e2)), E((e2) => "undefined" != typeof cancelIdleCallback && cancelIdleCallback(e2));
  var S = n(22632);
  let C = Symbol;
  var F = n(30294), A = n(60122);
  let T = C(), O = C(), M = C(), R = C(), I = C(), B = C(), P = C(), _ = C(), N = C(), $ = [I, P, _, M], L = 0, j = F.getUnixTime(), z = (e2, t2) => {
    let n2 = $[L], i2 = r.dn("log"), o2 = null !== i2 && ("*" === i2 || "true" === i2 || RegExp(i2, "gi").test(t2));
    return L = (L + 1) % $.length, t2 += ": ", o2 ? (...r2) => {
      1 === r2.length && r2[0]?.constructor === Function && (r2 = r2[0]());
      let i3 = F.getUnixTime(), o3 = i3 - j;
      j = i3, e2(n2, t2, N, ...r2.map((e3) => {
        switch (null != e3 && e3.constructor === Uint8Array && (e3 = Array.from(e3)), typeof e3) {
          case "string":
          case "symbol":
            return e3;
          default:
            return b(e3);
        }
      }), n2, " +" + o3 + "ms");
    } : A.nop;
  }, U = { [T]: s("font-weight", "bold"), [O]: s("font-weight", "normal"), [M]: s("color", "blue"), [I]: s("color", "green"), [R]: s("color", "grey"), [B]: s("color", "red"), [P]: s("color", "purple"), [_]: s("color", "orange"), [N]: s("color", "black") }, V = r.WI ? (e2) => {
    1 === e2.length && e2[0]?.constructor === Function && (e2 = e2[0]());
    let t2 = [], n2 = [], r2 = l.create(), i2 = [], o2 = 0;
    for (; o2 < e2.length; o2++) {
      let i3 = e2[o2], s2 = U[i3];
      if (void 0 !== s2) r2.set(s2.left, s2.right);
      else {
        if (void 0 === i3) break;
        if (i3.constructor === String || i3.constructor === Number) {
          let e3 = y(r2);
          o2 > 0 || e3.length > 0 ? (t2.push("%c" + i3), n2.push(e3)) : t2.push(i3);
        } else break;
      }
    }
    for (o2 > 0 && (i2 = n2).unshift(t2.join("")); o2 < e2.length; o2++) {
      let t3 = e2[o2];
      t3 instanceof Symbol || i2.push(t3);
    }
    return i2;
  } : (e2) => {
    1 === e2.length && e2[0]?.constructor === Function && (e2 = e2[0]());
    let t2 = [], n2 = [], r2 = 0;
    for (; r2 < e2.length; r2++) {
      let n3 = e2[r2];
      if (void 0 === n3) break;
      if (n3.constructor === String || n3.constructor === Number) t2.push(n3);
      else if (n3.constructor === Object) break;
    }
    for (r2 > 0 && n2.push(t2.join("")); r2 < e2.length; r2++) {
      let t3 = e2[r2];
      t3 instanceof Symbol || n2.push(t3);
    }
    return n2;
  }, H = (...e2) => {
    console.log(...V(e2)), et.forEach((t2) => t2.print(e2));
  }, q = (...e2) => {
    console.warn(...V(e2)), e2.unshift(_), et.forEach((t2) => t2.print(e2));
  }, W = (e2) => {
    console.error(e2), et.forEach((t2) => t2.printError(e2));
  }, J = (e2, t2) => {
    r.Bd && console.log("%c                      ", `font-size: ${t2}px; background-size: contain; background-repeat: no-repeat; background-image: url(${e2})`), et.forEach((n2) => n2.printImg(e2, t2));
  }, K = (e2, t2) => J(`data:image/gif;base64,${e2}`, t2), Q = (...e2) => {
    console.group(...V(e2)), et.forEach((t2) => t2.group(e2));
  }, Z = (...e2) => {
    console.groupCollapsed(...V(e2)), et.forEach((t2) => t2.groupCollapsed(e2));
  }, G = () => {
    console.groupEnd(), et.forEach((e2) => e2.groupEnd());
  }, X = (e2) => et.forEach((t2) => t2.printDom(e2())), ee = (e2, t2) => J(e2.toDataURL(), t2), et = i.create(), en = (e2) => {
    let t2 = [], n2 = /* @__PURE__ */ new Map(), r2 = 0;
    for (; r2 < e2.length; r2++) {
      let i2 = e2[r2], o2 = U[i2];
      if (void 0 !== o2) n2.set(o2.left, o2.right);
      else if (void 0 === i2 && (i2 = "undefined "), i2.constructor === String || i2.constructor === Number) {
        let e3 = g("span", [s("style", y(n2))], [v(i2.toString())]);
        "" === e3.innerHTML && (e3.innerHTML = "&nbsp;"), t2.push(e3);
      } else break;
    }
    for (; r2 < e2.length; r2++) {
      let n3 = e2[r2];
      n3 instanceof Symbol || (n3.constructor !== String && n3.constructor !== Number && (n3 = " " + b(n3) + " "), t2.push(g("span", [], [v(n3)])));
    }
    return t2;
  }, er = "font-family:monospace;border-bottom:1px solid #e2e2e2;padding:2px;";
  class ei {
    constructor(e2) {
      this.dom = e2, this.ccontainer = this.dom, this.depth = 0, et.add(this);
    }
    group(e2, t2 = false) {
      k(() => {
        let n2 = g("span", [s("hidden", t2), s("style", "color:grey;font-size:120%;")], [v("\u25BC")]), r2 = g("span", [s("hidden", !t2), s("style", "color:grey;font-size:125%;")], [v("\u25B6")]), i2 = g("div", [s("style", `${er};padding-left:${10 * this.depth}px`)], [n2, r2, v(" ")].concat(en(e2))), o2 = g("div", [s("hidden", t2)]), a2 = g("div", [], [i2, o2]);
        f(this.ccontainer, [a2]), this.ccontainer = o2, this.depth++, m(i2, "click", (e3) => {
          o2.toggleAttribute("hidden"), n2.toggleAttribute("hidden"), r2.toggleAttribute("hidden");
        });
      });
    }
    groupCollapsed(e2) {
      this.group(e2, true);
    }
    groupEnd() {
      k(() => {
        this.depth > 0 && (this.depth--, this.ccontainer = this.ccontainer.parentElement.parentElement);
      });
    }
    print(e2) {
      k(() => {
        f(this.ccontainer, [g("div", [s("style", `${er};padding-left:${10 * this.depth}px`)], en(e2))]);
      });
    }
    printError(e2) {
      this.print([B, T, e2.toString()]);
    }
    printImg(e2, t2) {
      k(() => {
        f(this.ccontainer, [g("img", [s("src", e2), s("height", `${S.round(1.5 * t2)}px`)])]);
      });
    }
    printDom(e2) {
      k(() => {
        f(this.ccontainer, [e2]);
      });
    }
    destroy() {
      k(() => {
        et.delete(this);
      });
    }
  }
  let eo = (e2) => new ei(e2), es = (e2) => z(H, e2);
}, 57133: (e, t, n) => {
  var r = n(17915), i = n(5252), o = n(4606), s = function(e2) {
    return function(t2, n2, s2) {
      var a, l = r(t2), u = o(l);
      if (0 === u) return !e2 && -1;
      var c = i(s2, u);
      if (e2 && n2 != n2) {
        for (; u > c; ) if ((a = l[c++]) != a) return true;
      } else for (; u > c; c++) if ((e2 || c in l) && l[c] === n2) return e2 || c || 0;
      return !e2 && -1;
    };
  };
  e.exports = { includes: s(true), indexOf: s(false) };
}, 57598: (e, t, n) => {
  var r = n(83602), i = n(77191), o = n(64081), s = r(Function.toString);
  i(o.inspectSource) || (o.inspectSource = function(e2) {
    return s(e2);
  }), e.exports = o.inspectSource;
}, 58759: (e, t, n) => {
  var r = n(98876), i = Function.prototype.call;
  e.exports = r ? i.bind(i) : function() {
    return i.apply(i, arguments);
  };
}, 59533: (e, t, n) => {
  var r = n(53239), i = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, o = r.useState, s = r.useEffect, a = r.useLayoutEffect, l = r.useDebugValue;
  function u(e2) {
    var t2 = e2.getSnapshot;
    e2 = e2.value;
    try {
      var n2 = t2();
      return !i(e2, n2);
    } catch (e3) {
      return true;
    }
  }
  var c = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(e2, t2) {
    return t2();
  } : function(e2, t2) {
    var n2 = t2(), r2 = o({ inst: { value: n2, getSnapshot: t2 } }), i2 = r2[0].inst, c2 = r2[1];
    return a(function() {
      i2.value = n2, i2.getSnapshot = t2, u(i2) && c2({ inst: i2 });
    }, [e2, n2, t2]), s(function() {
      return u(i2) && c2({ inst: i2 }), e2(function() {
        u(i2) && c2({ inst: i2 });
      });
    }, [e2]), l(n2), n2;
  };
  t.useSyncExternalStore = void 0 !== r.useSyncExternalStore ? r.useSyncExternalStore : c;
}, 60122: (e, t, n) => {
  n.r(t), n.d(t, { apply: () => a, callAll: () => o, equalityDeep: () => d, equalityFlat: () => c, equalityStrict: () => u, id: () => l, is: () => g, isArray: () => p, isNumber: () => m, isOneOf: () => h, isString: () => f, isTemplate: () => v, nop: () => s });
  var r = n(39039), i = n(88409);
  let o = (e2, t2, n2 = 0) => {
    try {
      for (; n2 < e2.length; n2++) e2[n2](...t2);
    } finally {
      n2 < e2.length && o(e2, t2, n2 + 1);
    }
  }, s = () => {
  }, a = (e2) => e2(), l = (e2) => e2, u = (e2, t2) => e2 === t2, c = (e2, t2) => e2 === t2 || null != e2 && null != t2 && e2.constructor === t2.constructor && (r.isArray(e2) && r.equalFlat(e2, t2) || "object" == typeof e2 && i.equalFlat(e2, t2)), d = (e2, t2) => {
    if (null == e2 || null == t2) return u(e2, t2);
    if (e2.constructor !== t2.constructor) return false;
    if (e2 === t2) return true;
    switch (e2.constructor) {
      case ArrayBuffer:
        e2 = new Uint8Array(e2), t2 = new Uint8Array(t2);
      case Uint8Array:
        if (e2.byteLength !== t2.byteLength) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (e2[n2] !== t2[n2]) return false;
        break;
      case Set:
        if (e2.size !== t2.size) return false;
        for (let n2 of e2) if (!t2.has(n2)) return false;
        break;
      case Map:
        if (e2.size !== t2.size) return false;
        for (let n2 of e2.keys()) if (!t2.has(n2) || !d(e2.get(n2), t2.get(n2))) return false;
        break;
      case Object:
        if (i.length(e2) !== i.length(t2)) return false;
        for (let n2 in e2) if (!i.hasProperty(e2, n2) || !d(e2[n2], t2[n2])) return false;
        break;
      case Array:
        if (e2.length !== t2.length) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (!d(e2[n2], t2[n2])) return false;
        break;
      default:
        return false;
    }
    return true;
  }, h = (e2, t2) => t2.includes(e2), p = r.isArray, f = (e2) => e2 && e2.constructor === String, m = (e2) => null != e2 && e2.constructor === Number, g = (e2, t2) => e2 && e2.constructor === t2, v = (e2) => (t2) => t2 && t2.constructor === e2;
}, 60510: (e, t, n) => {
  n.d(t, { L8: () => l, tt: () => a });
  var r = n(73503), i = n(67861), o = n(53239), s = (0, i.B0)([r.ws], [r.aN]), a = s.useContext, l = s.useScopedContext;
  s.useProviderContext, s.ContextProvider, s.ScopedContextProvider, (0, o.createContext)(void 0);
}, 60749: (e, t, n) => {
  n.d(t, { T: () => h });
  var r = n(73503), i = n(67861), o = n(12059), s = n(12071), a = n(73857), l = n(94270), u = n(53239);
  function c(e2) {
    let t2 = e2.relatedTarget;
    return (null == t2 ? void 0 : t2.nodeType) === Node.ELEMENT_NODE ? t2 : null;
  }
  var d = /* @__PURE__ */ Symbol("composite-hover"), h = (0, i.ab)(function({ store: e2, focusOnHover: t2 = true, blurOnHoverEnd: n2 = !!t2, ...i2 }) {
    let h2 = (0, r.k)();
    e2 = e2 || h2, (0, l.V1)(e2, false);
    let p = (0, o.P$)(), f = i2.onMouseMove, m = (0, o.O4)(t2), g = (0, o._q)((t3) => {
      if ((null == f || f(t3), !t3.defaultPrevented && p()) && m(t3)) {
        if (!(0, a.oW)(t3.currentTarget)) {
          let t4 = null == e2 ? void 0 : e2.getState().baseElement;
          t4 && !(0, a.AJ)(t4) && t4.focus();
        }
        null == e2 || e2.setActiveId(t3.currentTarget.id);
      }
    }), v = i2.onMouseLeave, y = (0, o.O4)(n2), D = (0, o._q)((t3) => {
      var n3;
      null == v || v(t3), !(t3.defaultPrevented || !p() || (function(e3) {
        let t4 = c(e3);
        return !!t4 && (0, s.gR)(e3.currentTarget, t4);
      })(t3) || (function(e3) {
        let t4 = c(e3);
        if (!t4) return false;
        do {
          if ((0, l.mQ)(t4, d) && t4[d]) return true;
          t4 = t4.parentElement;
        } while (t4);
        return false;
      })(t3)) && m(t3) && y(t3) && (null == e2 || e2.setActiveId(null), null == (n3 = null == e2 ? void 0 : e2.getState().baseElement) || n3.focus());
    }), b = (0, u.useCallback)((e3) => {
      e3 && (e3[d] = true);
    }, []);
    return i2 = { ...i2, ref: (0, o.SV)(b, i2.ref), onMouseMove: g, onMouseLeave: D }, (0, l.HR)(i2);
  });
  (0, i.ph)((0, i.Rf)(function(e2) {
    let t2 = h(e2);
    return (0, i.n)("div", t2);
  }));
}, 61355: (e, t, n) => {
  n.d(t, { Ai: () => L });
  var r = n(68102), i = n(30131), o = n(12029), s = n(76629), a = n(75373), l = new i.hs("aiDecoration"), u = r.YY.create({ name: "aiDecoration", addOptions: () => ({ HTMLAttributes: { class: "tiptap-ai-insertion" } }), addCommands: () => ({ setAiGenerationDecoration: (e2) => ({ tr: t2, dispatch: n2 }) => (n2 && t2.setMeta(l, e2), true) }), addProseMirrorPlugins() {
    let { HTMLAttributes: e2 } = this.options;
    return [new i.k_({ key: l, state: { init: () => ({ decorations: o.zF.empty, isVisible: false }), apply(t2, n2, r2, i2) {
      let s2 = t2.getMeta(l), a2 = n2.isVisible, u2 = n2.decorations.map(t2.mapping, t2.doc);
      if ((null == s2 ? void 0 : s2.range) !== void 0) if (null === s2.range) u2 = o.zF.empty;
      else {
        let t3 = o.NZ.inline(s2.range.from, s2.range.to, e2);
        u2 = o.zF.create(i2.doc, [t3]);
      }
      return (null == s2 ? void 0 : s2.isVisible) !== void 0 && (a2 = s2.isVisible), { decorations: u2, isVisible: a2 };
    } }, props: { decorations(e3) {
      let t2 = this.getState(e3);
      return null != t2 && t2.isVisible ? t2.decorations : o.zF.empty;
    } } })];
  } });
  function c(e2) {
    var t2;
    let n2 = l.getState(e2.state), r2 = null == (t2 = null == n2 ? void 0 : n2.decorations) ? void 0 : t2.find()[0];
    return r2 ? { from: r2.from, to: r2.to } : null;
  }
  var d = class e2 {
    constructor() {
      this.content = "", this.lastPartial = "", this.endedWithLessThan = false;
    }
    static create() {
      return new e2();
    }
    append(e3) {
      this.endedWithLessThan && (this.content += "<"), this.endedWithLessThan = e3.endsWith("<"), this.lastPartial = this.endedWithLessThan ? e3.slice(0, -1) : e3, this.content += this.lastPartial;
    }
    finalize() {
      this.endedWithLessThan && (this.content += "<"), this.endedWithLessThan = false;
    }
  }, h = (e2) => {
    let { $from: t2, $to: n2, empty: r2 } = e2;
    return !r2 && t2.parent === n2.parent;
  };
  function p(e2, t2, n2) {
    let { state: i2 } = e2, o2 = i2.doc.cut(t2, n2), s2 = (0, r.su)(o2.content, e2.schema);
    return h(e2.state.selection) ? s2.slice(s2.indexOf(">") + 1, s2.lastIndexOf("<")) : s2;
  }
  var f, m = (e2) => {
    try {
      JSON.parse(e2);
    } catch {
      return false;
    }
    return true;
  }, g = async ({ action: e2, text: t2, textOptions: n2, extensionOptions: r2, aborter: i2 }) => {
    var o2, s2;
    let { appId: a2, token: l2, baseUrl: u2 } = r2, c2 = null != u2 ? u2 : N, d2 = { method: "POST", headers: { accept: "application/json", "content-type": "application/json", "X-App-Id": a2, Authorization: `Bearer ${l2}` }, body: JSON.stringify({ html: (null == n2 ? void 0 : n2.format) === "rich-text" || void 0, ...n2, text: t2, stream: true }) };
    i2 && i2 instanceof AbortController && (d2 = { ...d2, signal: i2.signal });
    let h2 = await fetch(`${c2}/text/${e2}?stream=1`, d2);
    if (!h2.ok) {
      let e3 = await h2.json();
      throw (null == e3 ? void 0 : e3.error) instanceof Object ? Error(`${null == (o2 = null == e3 ? void 0 : e3.error) ? void 0 : o2.status} ${null == (s2 = null == e3 ? void 0 : e3.error) ? void 0 : s2.message}`) : Error(`${null == e3 ? void 0 : e3.error} ${null == e3 ? void 0 : e3.message}`);
    }
    return null == h2 ? void 0 : h2.body;
  }, v = ({ props: e2, action: t2, textOptions: n2, extensionOptions: r2, fetchDataFn: i2 }) => async () => {
    var o2;
    let { editor: s2 } = e2, { state: a2 } = s2, l2 = s2.storage.ai || s2.storage.aiAdvanced, u2 = { collapseToEnd: true, format: "rich-text", ...n2 }, { from: h2, to: f2 } = "number" == typeof u2.insertAt ? { from: u2.insertAt, to: u2.insertAt } : u2.insertAt || a2.selection, v2 = (null == n2 ? void 0 : n2.insert) !== false, y2 = u2.append && void 0 === u2.insertAt, D2 = (null == n2 ? void 0 : n2.text) || (u2.plainText && "plain-text" !== u2.format ? a2.doc.textBetween(h2, f2, " ") : p(s2, h2, f2));
    if (!D2) return false;
    Object.assign(l2, { state: "loading", response: "", error: void 0, generatedWith: { options: n2, action: t2, range: void 0 } }), s2.chain().setMeta("aiResponse", l2).run(), null == (o2 = r2.onLoading) || o2.call(r2, { editor: s2, action: t2, isStreaming: true });
    let b2 = new TextDecoder("utf-8"), w2 = d.create();
    return h2 !== f2 || "plain-text" !== u2.format || s2.$pos(f2).parent || (s2.chain().setTextSelection(f2).createParagraphNear().run(), h2 += 1, f2 += 1), s2.commands.streamContent(y2 ? f2 : { from: h2, to: f2 }, async ({ write: e3 }) => {
      var o3, a3, d2, h3;
      try {
        let h4 = await i2({ editor: s2, action: t2, text: D2, textOptions: u2, extensionOptions: r2, defaultResolver: g }), p2 = await (null == h4 ? void 0 : h4.getReader());
        if (!p2) throw Error("[tiptap-ai] fetchDataFn doesn\u2019t return stream.");
        for (; ; ) {
          let { done: i3, value: u3 } = await p2.read();
          if (i3) break;
          let c2 = b2.decode(u3, { stream: true });
          if (m(c2)) {
            let e4 = JSON.parse(c2);
            if (Object.hasOwn(e4, "error")) {
              let t3 = e4.error;
              throw Error(`${null != (o3 = t3.status) ? o3 : 500} - ${t3.message} (${t3.code})`);
            }
          }
          if (w2.append(c2), "idle" === l2.state) return false;
          Object.assign(l2, { state: "loading", response: w2.content, error: void 0, generatedWith: { options: n2, action: t2, range: void 0 } }), null == (a3 = r2.onChunk) || a3.call(r2, { editor: s2, action: t2, isStreaming: true, chunk: w2.lastPartial, response: w2.content });
          try {
            v2 ? e3({ partial: c2, appendToChain: (e4, { newRange: t3 }) => e4.command(({ commands: e5 }) => e5.setAiGenerationDecoration({ range: t3, isVisible: r2.showDecorations })).setMeta("aiResponse", l2) }) : s2.chain().setMeta("aiResponse", l2).run();
          } catch (e4) {
            if (e4 instanceof Error && e4.message.startsWith("Invalid content for node")) continue;
            throw e4;
          }
        }
        w2.finalize();
        let f3 = c(s2);
        Object.assign(l2, { state: "idle", response: w2.content, error: void 0, generatedWith: { options: n2, action: t2, range: null != f3 ? f3 : void 0 } }), l2.pastResponses.push(w2.content), null == (d2 = r2.onSuccess) || d2.call(r2, { editor: s2, action: t2, isStreaming: true, response: w2.content });
        let y3 = s2.chain().setMeta("aiResponse", l2);
        if (v2) {
          let e4 = !(!r2.collapseToEnd && !u2.collapseToEnd);
          y3 = y3.focus().setAiGenerationDecoration({ isVisible: !r2.hideDecorationsOnStreamEnd }), f3 && (y3 = y3.setTextSelection(e4 ? f3.to : f3));
        }
        return y3.run(), true;
      } catch (e4) {
        return Object.assign(l2, { state: "error", response: void 0, error: e4, generatedWith: { options: n2, action: t2, range: void 0 } }), s2.chain().setMeta("aiResponse", l2).run(), null == (h3 = r2.onError) || h3.call(r2, e4, { editor: s2, action: t2, isStreaming: true }), false;
      }
    }), true;
  }, y = (e2, t2) => {
    let n2 = t2.type.attrs["data-suggestion"];
    e2.chain().focus().insertContentAt(t2.to - 1, n2, { updateSelection: true, errorOnInvalidContent: false }).focus().run();
  }, D = (e2) => {
    var t2;
    return null == (t2 = (0, r.KP)((e3) => "tableCell" === e3.type.name)(e2.state.selection)) ? void 0 : t2.node;
  }, b = (e2, t2, n2, r2) => e2.flatMap((e3) => [o.NZ.inline(e3.pos, e3.pos + e3.node.nodeSize, { class: "tiptap-ai-prompt" }), o.NZ.node(e3.pos, e3.pos + e3.node.nodeSize, { class: "tiptap-ai-suggestion", "data-prompt": `${n2}`, "data-suggestion": r2 })]), w = () => {
    null == f || f.abort();
  }, x = async (e2, t2, n2) => {
    f = new AbortController();
    let r2 = e2.extensionManager.extensions.find((e3) => "ai" === e3.name || "aiAdvanced" === e3.name);
    if (!r2) throw Error("AI extension not found.");
    let { aiStreamResolver: i2 } = r2.options, o2 = (t2.length > 3 ? t2.slice(t2.length - 3) : t2).filter((e3) => e3.node.textContent).map((e3) => e3.node.textContent).join(" ").trimStart() || "", { inputLength: s2, modelName: a2 } = n2, l2 = o2.slice(o2.length - s2, o2.length).trimStart(), u2 = e2.view.state.doc;
    l2.length && (async ({ text: n3, aborter: o3 }) => {
      var s3, l3, c2, d2, h2, p2;
      let f2 = "";
      try {
        null == (l3 = (s3 = r2.options).onLoading) || l3.call(s3, { action: "autocomplete", isStreaming: true, editor: e2 });
        let h3 = await i2({ editor: e2, action: "autocomplete", text: n3, textOptions: { modelName: a2 }, extensionOptions: r2.options, aborter: o3, defaultResolver: g });
        if (!h3) return;
        let p3 = h3.getReader(), m2 = new TextDecoder(), v2 = false;
        for (; !v2; ) {
          let { value: n4, done: r3 } = await p3.read(), i3 = m2.decode(n4, { stream: true });
          v2 = r3, f2 += i3;
          let o4 = b([t2[t2.length - 1]], u2.nodeSize, t2[t2.length - 1].node.textContent, `${f2 || ""}`), s4 = e2.view.state.tr.setMeta("asyncDecorations", o4);
          e2.view.dispatch(s4);
        }
        v2 = true, null == (d2 = (c2 = r2.options).onSuccess) || d2.call(c2, { action: "autocomplete", isStreaming: true, editor: e2, response: f2 });
      } catch (t3) {
        null == (p2 = (h2 = r2.options).onError) || p2.call(h2, t3, { action: "autocomplete", isStreaming: true, editor: e2 });
      }
    })({ text: l2, aborter: f });
  }, k = ({ editor: e2, options: t2, pluginKey: n2 = "AiAutocompletionPlugin" }) => {
    let s2 = (n3) => {
      var i2, o2;
      let s3 = (null == (i2 = D(e2)) ? void 0 : i2.type.name) === "tableCell";
      if ("Tab" === t2.trigger && s3) return false;
      let a3 = e2.state.selection.to, l2 = (0, r.Nx)(n3.state.doc, { from: 0, to: a3 }, (e3) => e3.isTextblock), u2 = l2[l2.length - 1];
      a3 === u2.pos + u2.node.nodeSize - 1 && (u2.node.type.isText || u2.node.type.isTextblock && 0 !== u2.node.childCount && null != (o2 = u2.node.lastChild) && o2.type.isText) && x(e2, l2, t2);
    }, a2 = null;
    return new i.k_({ key: new i.hs(n2), state: { init: () => o.zF.empty, apply(e3, t3, n3, r2) {
      let { doc: i2, docChanged: s3 } = e3, a3 = e3.getMeta("asyncDecorations");
      return void 0 === a3 && !s3 && n3.selection.eq(r2.selection) ? t3 : (n3.selection.eq(r2.selection) || w(), t3 = t3.map(e3.mapping, e3.doc), o.zF.create(i2, a3 || []));
    } }, props: { decorations(e3) {
      return this.getState(e3);
    }, handleKeyDown(n3, r2) {
      var i2;
      let o2 = this.getState(n3.state), [l2, u2] = n3.state.tr.getMeta("asyncDecorations") || (null == o2 ? void 0 : o2.find()) || [], c2 = () => {
        let e3 = n3.state.tr.setMeta("asyncDecorations", []);
        null == o2 || o2.remove([l2]), null == o2 || o2.remove([u2]), n3.dispatch(e3);
      }, d2 = !!l2;
      if ((null != (i2 = t2.checkTrigger) ? i2 : (e3, n4) => {
        let r3 = n4.key === t2.trigger;
        return r3 && " " !== n4.key && (n4.preventDefault(), n4.stopPropagation()), r3;
      })(n3, r2)) return r2.key === t2.accept && d2 ? (r2.preventDefault(), r2.stopPropagation(), y(e2, u2), w(), true) : (a2 && clearTimeout(a2), a2 = setTimeout(() => {
        s2(n3);
      }, t2.debounce), false);
      switch (r2.key) {
        case "Escape":
          d2 && (w(), c2());
          break;
        case t2.accept:
          if (d2) return r2.preventDefault(), r2.stopPropagation(), y(e2, u2), w(), true;
          break;
        default:
          w(), c2(), a2 && clearTimeout(a2);
      }
      return false;
    } } });
  }, E = `
.tiptap-ai-suggestion {
  cursor: pointer;
  pointer-events: none;
}

.tiptap-ai-suggestion::after {
  color: #6B7280;
  content: attr(data-suggestion);
  pointer-events: none;
}

.tiptap-ai-suggestion br:first-child,
.tiptap-ai-suggestion br:last-child {
  content: ' ';
  display: inline;
}
`;
  function S(e2, t2) {
    return "number" == typeof e2 ? { from: e2, to: e2 } : e2 || t2;
  }
  var C = async ({ action: e2, text: t2, textOptions: n2, extensionOptions: r2 }) => {
    var i2, o2;
    let { appId: s2, token: a2, baseUrl: l2 } = r2, u2 = null != l2 ? l2 : N, c2 = await fetch(`${u2}/text/${e2}`, { method: "POST", headers: { accept: "application/json", "content-type": "application/json", "X-App-Id": s2, Authorization: `Bearer ${a2}` }, body: JSON.stringify({ html: (null == n2 ? void 0 : n2.format) === "rich-text" || void 0, ...n2, text: t2 }) }), d2 = await c2.json();
    if (!c2.ok) throw (null == d2 ? void 0 : d2.error) instanceof Object ? Error(`${null == (i2 = null == d2 ? void 0 : d2.error) ? void 0 : i2.status} ${null == (o2 = null == d2 ? void 0 : d2.error) ? void 0 : o2.message}`) : Error(`${null == d2 ? void 0 : d2.error} ${null == d2 ? void 0 : d2.message}`);
    return null == d2 ? void 0 : d2.response;
  }, F = ({ props: e2, action: t2, textOptions: n2, extensionOptions: r2, fetchDataFn: i2 }) => async () => {
    var o2;
    let { editor: s2 } = e2, { state: a2, state: { selection: l2 } } = s2, u2 = s2.storage.ai || s2.storage.aiAdvanced, d2 = { collapseToEnd: true, format: "plain-text", ...n2 }, { from: f2, to: m2 } = S(d2.insertAt, a2.selection), g2 = (null == n2 ? void 0 : n2.text) || (d2.plainText && "plain-text" !== d2.format ? a2.doc.textBetween(f2, m2, " ") : p(s2, f2, m2)), v2 = (null == n2 ? void 0 : n2.insert) !== false, y2 = d2.append && void 0 === d2.insertAt;
    return !!g2 && (void 0 === n2.startsInline && (n2.startsInline = h(l2)), Object.assign(u2, { state: "loading", response: "", error: void 0, generatedWith: { options: n2, action: t2, range: void 0 } }), s2.chain().setMeta("aiResponse", u2).run(), null == (o2 = r2.onLoading) || o2.call(r2, { editor: s2, action: t2, isStreaming: false }), s2.commands.streamContent(y2 ? m2 : { from: f2, to: m2 }, async ({ write: e3 }) => {
      var o3, a3;
      try {
        let a4 = await i2({ editor: s2, action: t2, text: g2, textOptions: n2, extensionOptions: r2, defaultResolver: C });
        if (!a4) return false;
        Object.assign(u2, { state: "idle", message: a4, error: void 0, generatedWith: { options: n2, action: t2 } }), u2.pastResponses.push(a4), v2 ? e3({ partial: a4, appendToChain: (e4, { newRange: t3 }) => e4.setMeta("aiResponse", u2).command(({ commands: e5 }) => {
          let n3 = !(!r2.collapseToEnd && !d2.collapseToEnd);
          return e5.setTextSelection(n3 ? t3.to : t3);
        }).setAiGenerationDecoration({ range: t3, isVisible: r2.showDecorations && !r2.hideDecorationsOnStreamEnd }) }) : s2.commands.setMeta("aiResponse", u2);
        let l3 = v2 ? c(s2) : void 0;
        return Object.assign(u2, { state: "idle", response: a4, error: void 0, generatedWith: { options: n2, action: t2, range: l3 } }), u2.pastResponses.push(a4), null == (o3 = r2.onSuccess) || o3.call(r2, { editor: s2, action: t2, isStreaming: false, response: a4 }), s2.chain().setMeta("aiResponse", u2).run(), true;
      } catch (e4) {
        return Object.assign(u2, { state: "error", response: void 0, error: e4, generatedWith: { options: n2, action: t2, range: void 0 } }), s2.chain().setMeta("aiResponse", u2).run(), null == (a3 = r2.onError) || a3.call(r2, e4, { editor: s2, action: t2, isStreaming: false }), false;
      }
    }), true);
  }, A = async ({ text: e2, imageOptions: t2, extensionOptions: n2 }) => {
    var r2, i2;
    let { appId: o2, token: s2, baseUrl: a2 } = n2, l2 = null != a2 ? a2 : N, u2 = await fetch(`${l2}/image/prompt`, { method: "POST", headers: { accept: "application/json", "content-type": "application/json", "X-App-Id": o2, Authorization: `Bearer ${s2}` }, body: JSON.stringify({ ...t2, text: e2 }) });
    if (!u2.ok) {
      let e3 = await u2.json();
      throw (null == e3 ? void 0 : e3.error) instanceof Object ? Error(`${null == (r2 = null == e3 ? void 0 : e3.error) ? void 0 : r2.status} ${null == (i2 = null == e3 ? void 0 : e3.error) ? void 0 : i2.message}`) : Error(`${null == e3 ? void 0 : e3.error} ${null == e3 ? void 0 : e3.message}`);
    }
    let c2 = await u2.json();
    return null == c2 ? void 0 : c2.response;
  }, T = ({ props: e2, imageOptions: t2, extensionOptions: n2, fetchDataFn: r2 }) => async () => {
    var i2, o2, s2, a2;
    let { editor: l2 } = e2, { state: u2 } = l2, { selection: { from: c2, to: d2 } } = u2, h2 = null != (i2 = null == t2 ? void 0 : t2.text) ? i2 : u2.doc.textBetween(c2, d2, " ");
    null == (o2 = n2.onLoading) || o2.call(n2, { action: "image", isStreaming: false, editor: l2 });
    try {
      let e3 = await r2({ editor: l2, text: h2, imageOptions: t2, extensionOptions: n2 });
      return l2.chain().focus().setImage({ src: e3, alt: h2, title: h2 }).run(), null == (s2 = n2.onSuccess) || s2.call(n2, { action: "image", isStreaming: false, editor: l2 }), true;
    } catch (e3) {
      return null == (a2 = n2.onError) || a2.call(n2, e3, { action: "image", isStreaming: false, editor: l2 }), false;
    }
  }, O = (e2, t2) => {
    var n2, r2;
    let { editor: i2, state: o2 } = e2, s2 = i2.extensionManager.extensions.find((e3) => "ai" === e3.name || "aiAdvanced" === e3.name), { selection: { from: a2, to: l2 } } = o2, u2 = null != (n2 = null == t2 ? void 0 : t2.text) ? n2 : o2.doc.textBetween(a2, l2, " "), c2 = i2.extensionManager.extensions.find((e3) => "image" === e3.name);
    if (!u2 || !s2) return false;
    if (!c2) throw Error("[tiptap-ai] Image extension is not loaded.");
    return T({ props: e2, text: u2, imageOptions: t2, extensionOptions: s2.options, fetchDataFn: null != (r2 = s2.options.aiImageResolver) ? r2 : A })(), true;
  }, M = () => {
    if (!window) return true;
    let { location: e2 } = window, { hostname: t2 } = e2;
    return !["localhost", "tiptap.dev", "embed-pro.tiptap.dev", "ai-demo.tiptap.dev", "demos.tiptap.dev", "demo-pitch.tiptap.dev"].includes(t2);
  }, R = (e2, t2, n2) => {
    var r2, i2;
    let { editor: o2 } = e2, { stream: s2 = false } = n2, a2 = o2.extensionManager.extensions.find((e3) => "ai" === e3.name || "aiAdvanced" === e3.name), l2 = o2.storage.ai || o2.storage.aiAdvanced;
    if (!a2 || "loading" === l2.state) return false;
    let { baseUrl: u2 } = a2.options;
    if (M() && u2 === $ && console.warn(`[tiptap-ai] You\u2019re using our demo AI endpoint. This is highly discouraged in your own projects and may break things.

Please register an account at https://tiptap.dev`), e2.commands.setAiGenerationDecoration({ range: null, isVisible: false }), !n2.regenerate) {
      let { from: t3, to: r3 } = S(n2.insertAt, e2.state.selection);
      l2.initialContent = o2.state.doc.slice(t3, r3);
    }
    return s2 ? v({ props: e2, action: t2, textOptions: n2, extensionOptions: a2.options, fetchDataFn: null != (r2 = a2.options.aiStreamResolver) ? r2 : g, defaultResolver: g })() : F({ props: e2, action: t2, textOptions: n2, extensionOptions: a2.options, fetchDataFn: null != (i2 = a2.options.aiCompletionResolver) ? i2 : C, defaultResolver: C })(), true;
  }, I = (e2, t2) => {
    let { from: n2, to: r2 } = t2;
    return !(n2 < 0 || r2 > e2.content.size || n2 > r2);
  };
  function B(e2, t2, n2) {
    let r2 = 0;
    for (; r2 < t2.depth; ) {
      let i2 = n2 ? e2.firstChild : e2.lastChild;
      if (!i2 || i2.type.name !== t2.node(r2 + 1).type.name) break;
      e2 = i2.content, r2 += 1;
    }
    return r2;
  }
  var P = new i.hs("streamContent"), _ = r.YY.create({ name: "streamContent", addStorage: () => ({ listeners: /* @__PURE__ */ new Set() }), onTransaction(e2) {
    for (let t2 of this.storage.listeners) t2(e2);
  }, addCommands() {
    return { streamContent: (e2, t2, n2) => ({ editor: i2 }) => {
      let o2 = Date.now(), l2 = S(e2, i2.state.selection);
      if (!I(i2.state.doc, l2)) return false;
      let u2 = d.create(), c2 = { mapping: new a.X9(), range: l2 };
      function h2(e3) {
        for (let t3 of [e3.transaction, ...e3.appendedTransactions]) (void 0 === t3.getMeta(P) || t3.getMeta(P).startTime !== o2) && c2.mapping.appendMapping(t3.mapping);
      }
      let p2 = this.storage;
      p2.listeners.add(h2);
      let f2 = (e3) => {
        let t3 = s.FK.from((0, r.Iw)(e3.buffer, e3.editor.state.schema, { parseOptions: (null == n2 ? void 0 : n2.parseOptions) || { preserveWhitespace: false } }));
        return s.FK.from(t3.content.filter((e4, t4, n3) => {
          var r2;
          return !e4.type.isText || 0 === t4 || !n3[t4 - 1].type.isBlock || !!(null != (r2 = e4.text) && r2.trim());
        }));
      };
      return (async () => {
        let e3 = { cleanup() {
          p2.listeners.has(h2) && (p2.listeners.delete(h2), u2.finalize(), i2.chain().setMeta(P, { startTime: o2, partial: u2.lastPartial, buffer: u2.content, done: true }).run());
        }, write({ partial: e4, transform: t3 = f2, appendToChain: r2 = (e5) => e5 }) {
          var l3, d2;
          let h3 = i2.chain();
          u2.append(e4), h3 = h3.setMeta(P, { startTime: o2, partial: u2.lastPartial, buffer: u2.content, done: true }).setMeta("preventClearDocument", true);
          let p3 = s.FK.from(t3({ partial: u2.lastPartial, buffer: u2.content, editor: i2, defaultTransform: (t4) => f2({ buffer: t4 || u2.content, partial: e4, editor: i2 }) })), m2 = false;
          try {
            p3.forEach((e5) => {
              e5.check();
            });
          } catch {
            m2 = true;
          }
          let g2 = (l3 = c2.range, { from: (d2 = c2.mapping).map(l3.from), to: d2.map(l3.to) });
          if (m2) return h3.run(), { buffer: u2.content, from: g2.from, to: g2.to };
          let v2 = 0;
          h3 = h3.command(({ tr: e5 }) => ((function(e6) {
            let { tr: t4, range: n3, fragment: r3, respondInline: i3 = true } = e6;
            t4.replaceRange(n3.from, n3.to, new s.Ji(r3, i3 ? B(r3, t4.doc.resolve(n3.from), true) : 0, i3 ? B(r3, t4.doc.resolve(n3.to), false) : 0));
          })({ tr: e5, range: g2, fragment: p3, respondInline: null == n2 ? void 0 : n2.respondInline }), v2 = e5.doc.nodeSize - i2.state.doc.nodeSize, true));
          let y2 = { from: g2.from, to: g2.to + v2 };
          return c2.mapping = new a.X9(), c2.range = y2, (h3 = r2(h3 = h3.setTextSelection(y2.to), { newRange: y2 })).run(), { buffer: u2.content, ...y2 };
        } };
        try {
          await t2({ write: e3.write, getWritableStream() {
            let t3 = new TextDecoder("utf-8");
            return new WritableStream({ write: (n3) => new Promise((r2) => {
              let i3 = t3.decode(n3, { stream: true });
              e3.write({ partial: i3 }), r2();
            }), close() {
              e3.cleanup();
            } });
          } });
        } finally {
          e3.cleanup();
        }
      })(), true;
    } };
  } }), N = "https://api.tiptap.dev/v1/ai", $ = "https://api-demo.tiptap.dev/v1/ai", L = r.YY.create({ name: "ai", addStorage: () => ({ pastResponses: [], state: "idle", response: void 0, error: void 0, generatedWith: void 0, initialContent: null }), addOptions: () => ({ appId: "YOUR_APP_ID", token: "YOUR_TOKEN_HERE", baseUrl: N, autocompletion: false, autocompletionOptions: { inputLength: 4e3, trigger: "Tab" }, append: false, collapseToEnd: true, showDecorations: true, hideDecorationsOnStreamEnd: true, aiStreamResolver: g, aiCompletionResolver: C, aiImageResolver: A, onLoading: () => null, onSuccess: () => null, onError: () => null }), addExtensions: () => [u, _], addProseMirrorPlugins() {
    var e2, t2, n2, i2, o2, s2, a2, l2, u2, c2;
    let d2 = [];
    return this.editor.options.injectCSS && (0, r.Ye)(E, this.editor.options.injectNonce, "ai"), this.options.autocompletion && d2.push(k({ editor: this.editor, options: { appId: this.options.appId, token: this.options.token, baseUrl: this.options.baseUrl || N, inputLength: (null == (e2 = this.options.autocompletionOptions) ? void 0 : e2.inputLength) || 4e3, modelName: null == (t2 = this.options.autocompletionOptions) ? void 0 : t2.modelName, trigger: (null == (n2 = this.options.autocompletionOptions) ? void 0 : n2.trigger) || "Tab", checkTrigger: null == (i2 = this.options.autocompletionOptions) ? void 0 : i2.checkTrigger, accept: null != (l2 = null != (a2 = null == (o2 = this.options.autocompletionOptions) ? void 0 : o2.accept) ? a2 : null == (s2 = this.options.autocompletionOptions) ? void 0 : s2.trigger) ? l2 : "Tab", debounce: null != (c2 = null == (u2 = this.options.autocompletionOptions) ? void 0 : u2.debounce) ? c2 : 0 } })), d2;
  }, addCommands: () => ({ aiAdjustTone: (e2, t2 = {}) => (n2) => R(n2, "adjust-tone", { ...t2, tone: e2 }), aiBloggify: (e2 = {}) => (t2) => R(t2, "bloggify", e2), aiComplete: (e2 = { append: true }) => (t2) => R(t2, "complete", e2), aiDeEmojify: (e2 = {}) => (t2) => R(t2, "de-emojify", e2), aiExtend: (e2 = {}) => (t2) => R(t2, "extend", e2), aiEmojify: (e2 = {}) => (t2) => R(t2, "emojify", e2), aiFixSpellingAndGrammar: (e2 = {}) => (t2) => R(t2, "fix-spelling-and-grammar", e2), aiRephrase: (e2 = {}) => (t2) => R(t2, "rephrase", e2), aiShorten: (e2 = {}) => (t2) => R(t2, "shorten", e2), aiSimplify: (e2 = {}) => (t2) => R(t2, "simplify", e2), aiSummarize: (e2 = {}) => (t2) => R(t2, "summarize", e2), aiKeypoints: (e2 = {}) => (t2) => R(t2, "keypoints", e2), aiTextPrompt: (e2 = {}) => (t2) => R(t2, "prompt", e2), aiTldr: (e2 = {}) => (t2) => R(t2, "tldr", e2), aiTranslate: (e2, t2 = {}) => (n2) => R(n2, "translate", { ...t2, language: e2 }), aiRestructure: (e2 = {}) => (t2) => R(t2, "restructure", e2), aiImagePrompt: (e2 = {}) => (t2) => O(t2, e2), aiAccept: ({ insertAt: e2, append: t2 } = {}) => ({ dispatch: n2, editor: r2, chain: i2, commands: o2 }) => {
    var s2, a2;
    let l2 = r2.storage.ai || r2.storage.aiAdvanced, { from: u2, to: c2 } = S(e2, r2.state.selection), d2 = null != t2 ? t2 : "number" == typeof e2 || (null == (a2 = null == (s2 = null == l2 ? void 0 : l2.generatedWith) ? void 0 : s2.options) ? void 0 : a2.append);
    return "loading" !== l2.state && "error" !== l2.state && void 0 !== l2.response && (n2 && (o2.setAiGenerationDecoration({ range: null, isVisible: false }), false === l2.generatedWith.options.insert && i2().setMeta("aiResponse", l2).focus().insertContentAt(d2 ? c2 : { from: u2, to: c2 }, l2.response, { parseOptions: { preserveWhitespace: false }, errorOnInvalidContent: false }).run(), Object.assign(l2, { state: "idle", response: void 0, error: void 0, generatedWith: void 0 }), l2.pastResponses = []), true);
  }, aiReject: ({ type: e2 = "reset" } = {}) => ({ dispatch: t2, editor: n2, chain: r2, tr: i2, commands: o2 }) => {
    let s2 = n2.storage.ai || n2.storage.aiAdvanced;
    if ("error" === s2.state || void 0 === s2.response) return false;
    if (t2) {
      if ("reset" === e2) {
        o2.setAiGenerationDecoration({ range: null, isVisible: false });
        let e3 = c(n2);
        s2.initialContent && e3 && false !== s2.generatedWith.options.insert && (i2.replace(e3.from, e3.to, s2.initialContent), t2(i2)), Object.assign(s2, { state: "idle", response: void 0, error: void 0, generatedWith: void 0 }), s2.pastResponses = [];
      } else "pause" === e2 && Object.assign(s2, { state: "idle" });
      r2().setMeta("aiResponse", s2).run();
    }
    return true;
  }, aiRegenerate: ({ insert: e2, insertAt: t2 } = {}) => (n2) => {
    var r2;
    let { dispatch: i2, editor: o2 } = n2, s2 = o2.storage.ai || o2.storage.aiAdvanced, a2 = c(o2);
    if (0 === s2.pastResponses.length || !s2.generatedWith || e2 && (!a2 || void 0 === t2)) return false;
    if (i2) {
      let i3 = s2.generatedWith.options;
      return (e2 || void 0 === e2 && a2) && (i3 = { ...i3, insert: void 0 === e2 ? s2.generatedWith.options.insert : e2, insertAt: null != (r2 = null != t2 ? t2 : a2) ? r2 : void 0 }), R(n2, s2.generatedWith.action, { ...i3, regenerate: true });
    }
    return true;
  } }) });
}, 62104: (e, t, n) => {
  n.d(t, { CN: () => i, cX: () => l, f8: () => o, gm: () => a, nr: () => s });
  var r = n(12071);
  function i() {
    return r.Sw && !!navigator.maxTouchPoints;
  }
  function o() {
    return !!r.Sw && /mac|iphone|ipad|ipod/i.test(navigator.platform);
  }
  function s() {
    return r.Sw && o() && /apple/i.test(navigator.vendor);
  }
  function a() {
    return r.Sw && /firefox\//i.test(navigator.userAgent);
  }
  function l() {
    return r.Sw && navigator.platform.startsWith("Mac") && !i();
  }
}, 62329: (e, t, n) => {
  n.d(t, { UE: () => $, ll: () => I, rD: () => j, UU: () => _, ER: () => L, cY: () => B, BN: () => P, Ej: () => N });
  var r = n(54411);
  function i(e2, t2, n2) {
    let i2, { reference: o2, floating: s2 } = e2, a2 = (0, r.TV)(t2), l2 = (0, r.Dz)(t2), u2 = (0, r.sq)(l2), c2 = (0, r.C0)(t2), d2 = "y" === a2, h2 = o2.x + o2.width / 2 - s2.width / 2, p2 = o2.y + o2.height / 2 - s2.height / 2, f2 = o2[u2] / 2 - s2[u2] / 2;
    switch (c2) {
      case "top":
        i2 = { x: h2, y: o2.y - s2.height };
        break;
      case "bottom":
        i2 = { x: h2, y: o2.y + o2.height };
        break;
      case "right":
        i2 = { x: o2.x + o2.width, y: p2 };
        break;
      case "left":
        i2 = { x: o2.x - s2.width, y: p2 };
        break;
      default:
        i2 = { x: o2.x, y: o2.y };
    }
    switch ((0, r.Sg)(t2)) {
      case "start":
        i2[l2] -= f2 * (n2 && d2 ? -1 : 1);
        break;
      case "end":
        i2[l2] += f2 * (n2 && d2 ? -1 : 1);
    }
    return i2;
  }
  let o = async (e2, t2, n2) => {
    let { placement: r2 = "bottom", strategy: o2 = "absolute", middleware: s2 = [], platform: a2 } = n2, l2 = s2.filter(Boolean), u2 = await (null == a2.isRTL ? void 0 : a2.isRTL(t2)), c2 = await a2.getElementRects({ reference: e2, floating: t2, strategy: o2 }), { x: d2, y: h2 } = i(c2, r2, u2), p2 = r2, f2 = {}, m2 = 0;
    for (let n3 = 0; n3 < l2.length; n3++) {
      let { name: s3, fn: g2 } = l2[n3], { x: v2, y: y2, data: D2, reset: b2 } = await g2({ x: d2, y: h2, initialPlacement: r2, placement: p2, strategy: o2, middlewareData: f2, rects: c2, platform: a2, elements: { reference: e2, floating: t2 } });
      d2 = null != v2 ? v2 : d2, h2 = null != y2 ? y2 : h2, f2 = { ...f2, [s3]: { ...f2[s3], ...D2 } }, b2 && m2 <= 50 && (m2++, "object" == typeof b2 && (b2.placement && (p2 = b2.placement), b2.rects && (c2 = true === b2.rects ? await a2.getElementRects({ reference: e2, floating: t2, strategy: o2 }) : b2.rects), { x: d2, y: h2 } = i(c2, p2, u2)), n3 = -1);
    }
    return { x: d2, y: h2, placement: p2, strategy: o2, middlewareData: f2 };
  };
  async function s(e2, t2) {
    var n2;
    void 0 === t2 && (t2 = {});
    let { x: i2, y: o2, platform: s2, rects: a2, elements: l2, strategy: u2 } = e2, { boundary: c2 = "clippingAncestors", rootBoundary: d2 = "viewport", elementContext: h2 = "floating", altBoundary: p2 = false, padding: f2 = 0 } = (0, r._3)(t2, e2), m2 = (0, r.nI)(f2), g2 = l2[p2 ? "floating" === h2 ? "reference" : "floating" : h2], v2 = (0, r.B1)(await s2.getClippingRect({ element: null == (n2 = await (null == s2.isElement ? void 0 : s2.isElement(g2))) || n2 ? g2 : g2.contextElement || await (null == s2.getDocumentElement ? void 0 : s2.getDocumentElement(l2.floating)), boundary: c2, rootBoundary: d2, strategy: u2 })), y2 = "floating" === h2 ? { x: i2, y: o2, width: a2.floating.width, height: a2.floating.height } : a2.reference, D2 = await (null == s2.getOffsetParent ? void 0 : s2.getOffsetParent(l2.floating)), b2 = await (null == s2.isElement ? void 0 : s2.isElement(D2)) && await (null == s2.getScale ? void 0 : s2.getScale(D2)) || { x: 1, y: 1 }, w2 = (0, r.B1)(s2.convertOffsetParentRelativeRectToViewportRelativeRect ? await s2.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: l2, rect: y2, offsetParent: D2, strategy: u2 }) : y2);
    return { top: (v2.top - w2.top + m2.top) / b2.y, bottom: (w2.bottom - v2.bottom + m2.bottom) / b2.y, left: (v2.left - w2.left + m2.left) / b2.x, right: (w2.right - v2.right + m2.right) / b2.x };
  }
  let a = /* @__PURE__ */ new Set(["left", "top"]);
  async function l(e2, t2) {
    let { placement: n2, platform: i2, elements: o2 } = e2, s2 = await (null == i2.isRTL ? void 0 : i2.isRTL(o2.floating)), l2 = (0, r.C0)(n2), u2 = (0, r.Sg)(n2), c2 = "y" === (0, r.TV)(n2), d2 = a.has(l2) ? -1 : 1, h2 = s2 && c2 ? -1 : 1, p2 = (0, r._3)(t2, e2), { mainAxis: f2, crossAxis: m2, alignmentAxis: g2 } = "number" == typeof p2 ? { mainAxis: p2, crossAxis: 0, alignmentAxis: null } : { mainAxis: p2.mainAxis || 0, crossAxis: p2.crossAxis || 0, alignmentAxis: p2.alignmentAxis };
    return u2 && "number" == typeof g2 && (m2 = "end" === u2 ? -1 * g2 : g2), c2 ? { x: m2 * h2, y: f2 * d2 } : { x: f2 * d2, y: m2 * h2 };
  }
  let u = Math.min, c = Math.max, d = Math.round, h = Math.floor, p = (e2) => ({ x: e2, y: e2 }), f = { left: "right", right: "left", bottom: "top", top: "bottom" }, m = { start: "end", end: "start" };
  var g = n(48995);
  function v(e2) {
    let t2 = (0, g.L9)(e2), n2 = parseFloat(t2.width) || 0, r2 = parseFloat(t2.height) || 0, i2 = (0, g.sb)(e2), o2 = i2 ? e2.offsetWidth : n2, s2 = i2 ? e2.offsetHeight : r2, a2 = d(n2) !== o2 || d(r2) !== s2;
    return a2 && (n2 = o2, r2 = s2), { width: n2, height: r2, $: a2 };
  }
  function y(e2) {
    return (0, g.vq)(e2) ? e2 : e2.contextElement;
  }
  function D(e2) {
    let t2 = y(e2);
    if (!(0, g.sb)(t2)) return p(1);
    let n2 = t2.getBoundingClientRect(), { width: r2, height: i2, $: o2 } = v(t2), s2 = (o2 ? d(n2.width) : n2.width) / r2, a2 = (o2 ? d(n2.height) : n2.height) / i2;
    return s2 && Number.isFinite(s2) || (s2 = 1), a2 && Number.isFinite(a2) || (a2 = 1), { x: s2, y: a2 };
  }
  let b = p(0);
  function w(e2) {
    let t2 = (0, g.zk)(e2);
    return (0, g.Tc)() && t2.visualViewport ? { x: t2.visualViewport.offsetLeft, y: t2.visualViewport.offsetTop } : b;
  }
  function x(e2, t2, n2, i2) {
    var o2;
    void 0 === t2 && (t2 = false), void 0 === n2 && (n2 = false);
    let s2 = e2.getBoundingClientRect(), a2 = y(e2), l2 = p(1);
    t2 && (i2 ? (0, g.vq)(i2) && (l2 = D(i2)) : l2 = D(e2));
    let u2 = (void 0 === (o2 = n2) && (o2 = false), i2 && (!o2 || i2 === (0, g.zk)(a2)) && o2) ? w(a2) : p(0), c2 = (s2.left + u2.x) / l2.x, d2 = (s2.top + u2.y) / l2.y, h2 = s2.width / l2.x, f2 = s2.height / l2.y;
    if (a2) {
      let e3 = (0, g.zk)(a2), t3 = i2 && (0, g.vq)(i2) ? (0, g.zk)(i2) : i2, n3 = e3, r2 = (0, g._m)(n3);
      for (; r2 && i2 && t3 !== n3; ) {
        let e4 = D(r2), t4 = r2.getBoundingClientRect(), i3 = (0, g.L9)(r2), o3 = t4.left + (r2.clientLeft + parseFloat(i3.paddingLeft)) * e4.x, s3 = t4.top + (r2.clientTop + parseFloat(i3.paddingTop)) * e4.y;
        c2 *= e4.x, d2 *= e4.y, h2 *= e4.x, f2 *= e4.y, c2 += o3, d2 += s3, n3 = (0, g.zk)(r2), r2 = (0, g._m)(n3);
      }
    }
    return (0, r.B1)({ width: h2, height: f2, x: c2, y: d2 });
  }
  function k(e2, t2) {
    let n2 = (0, g.CP)(e2).scrollLeft;
    return t2 ? t2.left + n2 : x((0, g.ep)(e2)).left + n2;
  }
  function E(e2, t2, n2) {
    void 0 === n2 && (n2 = false);
    let r2 = e2.getBoundingClientRect();
    return { x: r2.left + t2.scrollLeft - (n2 ? 0 : k(e2, r2)), y: r2.top + t2.scrollTop };
  }
  let S = /* @__PURE__ */ new Set(["absolute", "fixed"]);
  function C(e2, t2, n2) {
    let i2;
    if ("viewport" === t2) i2 = (function(e3, t3) {
      let n3 = (0, g.zk)(e3), r2 = (0, g.ep)(e3), i3 = n3.visualViewport, o2 = r2.clientWidth, s2 = r2.clientHeight, a2 = 0, l2 = 0;
      if (i3) {
        o2 = i3.width, s2 = i3.height;
        let e4 = (0, g.Tc)();
        (!e4 || e4 && "fixed" === t3) && (a2 = i3.offsetLeft, l2 = i3.offsetTop);
      }
      return { width: o2, height: s2, x: a2, y: l2 };
    })(e2, n2);
    else if ("document" === t2) i2 = (function(e3) {
      let t3 = (0, g.ep)(e3), n3 = (0, g.CP)(e3), r2 = e3.ownerDocument.body, i3 = c(t3.scrollWidth, t3.clientWidth, r2.scrollWidth, r2.clientWidth), o2 = c(t3.scrollHeight, t3.clientHeight, r2.scrollHeight, r2.clientHeight), s2 = -n3.scrollLeft + k(e3), a2 = -n3.scrollTop;
      return "rtl" === (0, g.L9)(r2).direction && (s2 += c(t3.clientWidth, r2.clientWidth) - i3), { width: i3, height: o2, x: s2, y: a2 };
    })((0, g.ep)(e2));
    else if ((0, g.vq)(t2)) i2 = (function(e3, t3) {
      let n3 = x(e3, true, "fixed" === t3), r2 = n3.top + e3.clientTop, i3 = n3.left + e3.clientLeft, o2 = (0, g.sb)(e3) ? D(e3) : p(1), s2 = e3.clientWidth * o2.x, a2 = e3.clientHeight * o2.y;
      return { width: s2, height: a2, x: i3 * o2.x, y: r2 * o2.y };
    })(t2, n2);
    else {
      let n3 = w(e2);
      i2 = { x: t2.x - n3.x, y: t2.y - n3.y, width: t2.width, height: t2.height };
    }
    return (0, r.B1)(i2);
  }
  function F(e2) {
    return "static" === (0, g.L9)(e2).position;
  }
  function A(e2, t2) {
    if (!(0, g.sb)(e2) || "fixed" === (0, g.L9)(e2).position) return null;
    if (t2) return t2(e2);
    let n2 = e2.offsetParent;
    return (0, g.ep)(e2) === n2 && (n2 = n2.ownerDocument.body), n2;
  }
  function T(e2, t2) {
    let n2 = (0, g.zk)(e2);
    if ((0, g.Tf)(e2)) return n2;
    if (!(0, g.sb)(e2)) {
      let t3 = (0, g.$4)(e2);
      for (; t3 && !(0, g.eu)(t3); ) {
        if ((0, g.vq)(t3) && !F(t3)) return t3;
        t3 = (0, g.$4)(t3);
      }
      return n2;
    }
    let r2 = A(e2, t2);
    for (; r2 && (0, g.Lv)(r2) && F(r2); ) r2 = A(r2, t2);
    return r2 && (0, g.eu)(r2) && F(r2) && !(0, g.sQ)(r2) ? n2 : r2 || (0, g.gJ)(e2) || n2;
  }
  let O = async function(e2) {
    let t2 = this.getOffsetParent || T, n2 = this.getDimensions, r2 = await n2(e2.floating);
    return { reference: (function(e3, t3, n3) {
      let r3 = (0, g.sb)(t3), i2 = (0, g.ep)(t3), o2 = "fixed" === n3, s2 = x(e3, true, o2, t3), a2 = { scrollLeft: 0, scrollTop: 0 }, l2 = p(0);
      if (r3 || !r3 && !o2) if (("body" !== (0, g.mq)(t3) || (0, g.ZU)(i2)) && (a2 = (0, g.CP)(t3)), r3) {
        let e4 = x(t3, true, o2, t3);
        l2.x = e4.x + t3.clientLeft, l2.y = e4.y + t3.clientTop;
      } else i2 && (l2.x = k(i2));
      o2 && !r3 && i2 && (l2.x = k(i2));
      let u2 = !i2 || r3 || o2 ? p(0) : E(i2, a2);
      return { x: s2.left + a2.scrollLeft - l2.x - u2.x, y: s2.top + a2.scrollTop - l2.y - u2.y, width: s2.width, height: s2.height };
    })(e2.reference, await t2(e2.floating), e2.strategy), floating: { x: 0, y: 0, width: r2.width, height: r2.height } };
  }, M = { convertOffsetParentRelativeRectToViewportRelativeRect: function(e2) {
    let { elements: t2, rect: n2, offsetParent: r2, strategy: i2 } = e2, o2 = "fixed" === i2, s2 = (0, g.ep)(r2), a2 = !!t2 && (0, g.Tf)(t2.floating);
    if (r2 === s2 || a2 && o2) return n2;
    let l2 = { scrollLeft: 0, scrollTop: 0 }, u2 = p(1), c2 = p(0), d2 = (0, g.sb)(r2);
    if ((d2 || !d2 && !o2) && (("body" !== (0, g.mq)(r2) || (0, g.ZU)(s2)) && (l2 = (0, g.CP)(r2)), (0, g.sb)(r2))) {
      let e3 = x(r2);
      u2 = D(r2), c2.x = e3.x + r2.clientLeft, c2.y = e3.y + r2.clientTop;
    }
    let h2 = !s2 || d2 || o2 ? p(0) : E(s2, l2, true);
    return { width: n2.width * u2.x, height: n2.height * u2.y, x: n2.x * u2.x - l2.scrollLeft * u2.x + c2.x + h2.x, y: n2.y * u2.y - l2.scrollTop * u2.y + c2.y + h2.y };
  }, getDocumentElement: g.ep, getClippingRect: function(e2) {
    let { element: t2, boundary: n2, rootBoundary: r2, strategy: i2 } = e2, o2 = [..."clippingAncestors" === n2 ? (0, g.Tf)(t2) ? [] : (function(e3, t3) {
      let n3 = t3.get(e3);
      if (n3) return n3;
      let r3 = (0, g.v9)(e3, [], false).filter((e4) => (0, g.vq)(e4) && "body" !== (0, g.mq)(e4)), i3 = null, o3 = "fixed" === (0, g.L9)(e3).position, s3 = o3 ? (0, g.$4)(e3) : e3;
      for (; (0, g.vq)(s3) && !(0, g.eu)(s3); ) {
        let t4 = (0, g.L9)(s3), n4 = (0, g.sQ)(s3);
        n4 || "fixed" !== t4.position || (i3 = null), (o3 ? !n4 && !i3 : !n4 && "static" === t4.position && !!i3 && S.has(i3.position) || (0, g.ZU)(s3) && !n4 && (function e4(t5, n5) {
          let r4 = (0, g.$4)(t5);
          return !(r4 === n5 || !(0, g.vq)(r4) || (0, g.eu)(r4)) && ("fixed" === (0, g.L9)(r4).position || e4(r4, n5));
        })(e3, s3)) ? r3 = r3.filter((e4) => e4 !== s3) : i3 = t4, s3 = (0, g.$4)(s3);
      }
      return t3.set(e3, r3), r3;
    })(t2, this._c) : [].concat(n2), r2], s2 = o2[0], a2 = o2.reduce((e3, n3) => {
      let r3 = C(t2, n3, i2);
      return e3.top = c(r3.top, e3.top), e3.right = u(r3.right, e3.right), e3.bottom = u(r3.bottom, e3.bottom), e3.left = c(r3.left, e3.left), e3;
    }, C(t2, s2, i2));
    return { width: a2.right - a2.left, height: a2.bottom - a2.top, x: a2.left, y: a2.top };
  }, getOffsetParent: T, getElementRects: O, getClientRects: function(e2) {
    return Array.from(e2.getClientRects());
  }, getDimensions: function(e2) {
    let { width: t2, height: n2 } = v(e2);
    return { width: t2, height: n2 };
  }, getScale: D, isElement: g.vq, isRTL: function(e2) {
    return "rtl" === (0, g.L9)(e2).direction;
  } };
  function R(e2, t2) {
    return e2.x === t2.x && e2.y === t2.y && e2.width === t2.width && e2.height === t2.height;
  }
  function I(e2, t2, n2, r2) {
    let i2;
    void 0 === r2 && (r2 = {});
    let { ancestorScroll: o2 = true, ancestorResize: s2 = true, elementResize: a2 = "function" == typeof ResizeObserver, layoutShift: l2 = "function" == typeof IntersectionObserver, animationFrame: d2 = false } = r2, p2 = y(e2), f2 = o2 || s2 ? [...p2 ? (0, g.v9)(p2) : [], ...(0, g.v9)(t2)] : [];
    f2.forEach((e3) => {
      o2 && e3.addEventListener("scroll", n2, { passive: true }), s2 && e3.addEventListener("resize", n2);
    });
    let m2 = p2 && l2 ? (function(e3, t3) {
      let n3, r3 = null, i3 = (0, g.ep)(e3);
      function o3() {
        var e4;
        clearTimeout(n3), null == (e4 = r3) || e4.disconnect(), r3 = null;
      }
      return !(function s3(a3, l3) {
        void 0 === a3 && (a3 = false), void 0 === l3 && (l3 = 1), o3();
        let d3 = e3.getBoundingClientRect(), { left: p3, top: f3, width: m3, height: g2 } = d3;
        if (a3 || t3(), !m3 || !g2) return;
        let v3 = h(f3), y2 = h(i3.clientWidth - (p3 + m3)), D3 = { rootMargin: -v3 + "px " + -y2 + "px " + -h(i3.clientHeight - (f3 + g2)) + "px " + -h(p3) + "px", threshold: c(0, u(1, l3)) || 1 }, b3 = true;
        function w2(t4) {
          let r4 = t4[0].intersectionRatio;
          if (r4 !== l3) {
            if (!b3) return s3();
            r4 ? s3(false, r4) : n3 = setTimeout(() => {
              s3(false, 1e-7);
            }, 1e3);
          }
          1 !== r4 || R(d3, e3.getBoundingClientRect()) || s3(), b3 = false;
        }
        try {
          r3 = new IntersectionObserver(w2, { ...D3, root: i3.ownerDocument });
        } catch (e4) {
          r3 = new IntersectionObserver(w2, D3);
        }
        r3.observe(e3);
      })(true), o3;
    })(p2, n2) : null, v2 = -1, D2 = null;
    a2 && (D2 = new ResizeObserver((e3) => {
      let [r3] = e3;
      r3 && r3.target === p2 && D2 && (D2.unobserve(t2), cancelAnimationFrame(v2), v2 = requestAnimationFrame(() => {
        var e4;
        null == (e4 = D2) || e4.observe(t2);
      })), n2();
    }), p2 && !d2 && D2.observe(p2), D2.observe(t2));
    let b2 = d2 ? x(e2) : null;
    return d2 && (function t3() {
      let r3 = x(e2);
      b2 && !R(b2, r3) && n2(), b2 = r3, i2 = requestAnimationFrame(t3);
    })(), n2(), () => {
      var e3;
      f2.forEach((e4) => {
        o2 && e4.removeEventListener("scroll", n2), s2 && e4.removeEventListener("resize", n2);
      }), null == m2 || m2(), null == (e3 = D2) || e3.disconnect(), D2 = null, d2 && cancelAnimationFrame(i2);
    };
  }
  let B = function(e2) {
    return void 0 === e2 && (e2 = 0), { name: "offset", options: e2, async fn(t2) {
      var n2, r2;
      let { x: i2, y: o2, placement: s2, middlewareData: a2 } = t2, u2 = await l(t2, e2);
      return s2 === (null == (n2 = a2.offset) ? void 0 : n2.placement) && null != (r2 = a2.arrow) && r2.alignmentOffset ? {} : { x: i2 + u2.x, y: o2 + u2.y, data: { ...u2, placement: s2 } };
    } };
  }, P = function(e2) {
    return void 0 === e2 && (e2 = {}), { name: "shift", options: e2, async fn(t2) {
      let { x: n2, y: i2, placement: o2 } = t2, { mainAxis: a2 = true, crossAxis: l2 = false, limiter: u2 = { fn: (e3) => {
        let { x: t3, y: n3 } = e3;
        return { x: t3, y: n3 };
      } }, ...c2 } = (0, r._3)(e2, t2), d2 = { x: n2, y: i2 }, h2 = await s(t2, c2), p2 = (0, r.TV)((0, r.C0)(o2)), f2 = (0, r.PG)(p2), m2 = d2[f2], g2 = d2[p2];
      if (a2) {
        let e3 = "y" === f2 ? "top" : "left", t3 = "y" === f2 ? "bottom" : "right", n3 = m2 + h2[e3], i3 = m2 - h2[t3];
        m2 = (0, r.qE)(n3, m2, i3);
      }
      if (l2) {
        let e3 = "y" === p2 ? "top" : "left", t3 = "y" === p2 ? "bottom" : "right", n3 = g2 + h2[e3], i3 = g2 - h2[t3];
        g2 = (0, r.qE)(n3, g2, i3);
      }
      let v2 = u2.fn({ ...t2, [f2]: m2, [p2]: g2 });
      return { ...v2, data: { x: v2.x - n2, y: v2.y - i2, enabled: { [f2]: a2, [p2]: l2 } } };
    } };
  }, _ = function(e2) {
    return void 0 === e2 && (e2 = {}), { name: "flip", options: e2, async fn(t2) {
      var n2, i2, o2, a2, l2;
      let { placement: u2, middlewareData: c2, rects: d2, initialPlacement: h2, platform: p2, elements: f2 } = t2, { mainAxis: m2 = true, crossAxis: g2 = true, fallbackPlacements: v2, fallbackStrategy: y2 = "bestFit", fallbackAxisSideDirection: D2 = "none", flipAlignment: b2 = true, ...w2 } = (0, r._3)(e2, t2);
      if (null != (n2 = c2.arrow) && n2.alignmentOffset) return {};
      let x2 = (0, r.C0)(u2), k2 = (0, r.TV)(h2), E2 = (0, r.C0)(h2) === h2, S2 = await (null == p2.isRTL ? void 0 : p2.isRTL(f2.floating)), C2 = v2 || (E2 || !b2 ? [(0, r.bV)(h2)] : (0, r.WJ)(h2)), F2 = "none" !== D2;
      !v2 && F2 && C2.push(...(0, r.lP)(h2, b2, D2, S2));
      let A2 = [h2, ...C2], T2 = await s(t2, w2), O2 = [], M2 = (null == (i2 = c2.flip) ? void 0 : i2.overflows) || [];
      if (m2 && O2.push(T2[x2]), g2) {
        let e3 = (0, r.w7)(u2, d2, S2);
        O2.push(T2[e3[0]], T2[e3[1]]);
      }
      if (M2 = [...M2, { placement: u2, overflows: O2 }], !O2.every((e3) => e3 <= 0)) {
        let e3 = ((null == (o2 = c2.flip) ? void 0 : o2.index) || 0) + 1, t3 = A2[e3];
        if (t3 && ("alignment" !== g2 || k2 === (0, r.TV)(t3) || M2.every((e4) => (0, r.TV)(e4.placement) !== k2 || e4.overflows[0] > 0))) return { data: { index: e3, overflows: M2 }, reset: { placement: t3 } };
        let n3 = null == (a2 = M2.filter((e4) => e4.overflows[0] <= 0).sort((e4, t4) => e4.overflows[1] - t4.overflows[1])[0]) ? void 0 : a2.placement;
        if (!n3) switch (y2) {
          case "bestFit": {
            let e4 = null == (l2 = M2.filter((e5) => {
              if (F2) {
                let t4 = (0, r.TV)(e5.placement);
                return t4 === k2 || "y" === t4;
              }
              return true;
            }).map((e5) => [e5.placement, e5.overflows.filter((e6) => e6 > 0).reduce((e6, t4) => e6 + t4, 0)]).sort((e5, t4) => e5[1] - t4[1])[0]) ? void 0 : l2[0];
            e4 && (n3 = e4);
            break;
          }
          case "initialPlacement":
            n3 = h2;
        }
        if (u2 !== n3) return { reset: { placement: n3 } };
      }
      return {};
    } };
  }, N = function(e2) {
    return void 0 === e2 && (e2 = {}), { name: "size", options: e2, async fn(t2) {
      var n2, i2;
      let o2, a2, { placement: l2, rects: u2, platform: c2, elements: d2 } = t2, { apply: h2 = () => {
      }, ...p2 } = (0, r._3)(e2, t2), f2 = await s(t2, p2), m2 = (0, r.C0)(l2), g2 = (0, r.Sg)(l2), v2 = "y" === (0, r.TV)(l2), { width: y2, height: D2 } = u2.floating;
      "top" === m2 || "bottom" === m2 ? (o2 = m2, a2 = g2 === (await (null == c2.isRTL ? void 0 : c2.isRTL(d2.floating)) ? "start" : "end") ? "left" : "right") : (a2 = m2, o2 = "end" === g2 ? "top" : "bottom");
      let b2 = D2 - f2.top - f2.bottom, w2 = y2 - f2.left - f2.right, x2 = (0, r.jk)(D2 - f2[o2], b2), k2 = (0, r.jk)(y2 - f2[a2], w2), E2 = !t2.middlewareData.shift, S2 = x2, C2 = k2;
      if (null != (n2 = t2.middlewareData.shift) && n2.enabled.x && (C2 = w2), null != (i2 = t2.middlewareData.shift) && i2.enabled.y && (S2 = b2), E2 && !g2) {
        let e3 = (0, r.T9)(f2.left, 0), t3 = (0, r.T9)(f2.right, 0), n3 = (0, r.T9)(f2.top, 0), i3 = (0, r.T9)(f2.bottom, 0);
        v2 ? C2 = y2 - 2 * (0 !== e3 || 0 !== t3 ? e3 + t3 : (0, r.T9)(f2.left, f2.right)) : S2 = D2 - 2 * (0 !== n3 || 0 !== i3 ? n3 + i3 : (0, r.T9)(f2.top, f2.bottom));
      }
      await h2({ ...t2, availableWidth: C2, availableHeight: S2 });
      let F2 = await c2.getDimensions(d2.floating);
      return y2 !== F2.width || D2 !== F2.height ? { reset: { rects: true } } : {};
    } };
  }, $ = (e2) => ({ name: "arrow", options: e2, async fn(t2) {
    let { x: n2, y: i2, placement: o2, rects: s2, platform: a2, elements: l2, middlewareData: u2 } = t2, { element: c2, padding: d2 = 0 } = (0, r._3)(e2, t2) || {};
    if (null == c2) return {};
    let h2 = (0, r.nI)(d2), p2 = { x: n2, y: i2 }, f2 = (0, r.Dz)(o2), m2 = (0, r.sq)(f2), g2 = await a2.getDimensions(c2), v2 = "y" === f2, y2 = v2 ? "clientHeight" : "clientWidth", D2 = s2.reference[m2] + s2.reference[f2] - p2[f2] - s2.floating[m2], b2 = p2[f2] - s2.reference[f2], w2 = await (null == a2.getOffsetParent ? void 0 : a2.getOffsetParent(c2)), x2 = w2 ? w2[y2] : 0;
    x2 && await (null == a2.isElement ? void 0 : a2.isElement(w2)) || (x2 = l2.floating[y2] || s2.floating[m2]);
    let k2 = x2 / 2 - g2[m2] / 2 - 1, E2 = (0, r.jk)(h2[v2 ? "top" : "left"], k2), S2 = (0, r.jk)(h2[v2 ? "bottom" : "right"], k2), C2 = x2 - g2[m2] - S2, F2 = x2 / 2 - g2[m2] / 2 + (D2 / 2 - b2 / 2), A2 = (0, r.qE)(E2, F2, C2), T2 = !u2.arrow && null != (0, r.Sg)(o2) && F2 !== A2 && s2.reference[m2] / 2 - (F2 < E2 ? E2 : S2) - g2[m2] / 2 < 0, O2 = T2 ? F2 < E2 ? F2 - E2 : F2 - C2 : 0;
    return { [f2]: p2[f2] + O2, data: { [f2]: A2, centerOffset: F2 - A2 - O2, ...T2 && { alignmentOffset: O2 } }, reset: T2 };
  } }), L = function(e2) {
    return void 0 === e2 && (e2 = {}), { options: e2, fn(t2) {
      let { x: n2, y: i2, placement: o2, rects: s2, middlewareData: l2 } = t2, { offset: u2 = 0, mainAxis: c2 = true, crossAxis: d2 = true } = (0, r._3)(e2, t2), h2 = { x: n2, y: i2 }, p2 = (0, r.TV)(o2), f2 = (0, r.PG)(p2), m2 = h2[f2], g2 = h2[p2], v2 = (0, r._3)(u2, t2), y2 = "number" == typeof v2 ? { mainAxis: v2, crossAxis: 0 } : { mainAxis: 0, crossAxis: 0, ...v2 };
      if (c2) {
        let e3 = "y" === f2 ? "height" : "width", t3 = s2.reference[f2] - s2.floating[e3] + y2.mainAxis, n3 = s2.reference[f2] + s2.reference[e3] - y2.mainAxis;
        m2 < t3 ? m2 = t3 : m2 > n3 && (m2 = n3);
      }
      if (d2) {
        var D2, b2;
        let e3 = "y" === f2 ? "width" : "height", t3 = a.has((0, r.C0)(o2)), n3 = s2.reference[p2] - s2.floating[e3] + (t3 && (null == (D2 = l2.offset) ? void 0 : D2[p2]) || 0) + (t3 ? 0 : y2.crossAxis), i3 = s2.reference[p2] + s2.reference[e3] + (t3 ? 0 : (null == (b2 = l2.offset) ? void 0 : b2[p2]) || 0) - (t3 ? y2.crossAxis : 0);
        g2 < n3 ? g2 = n3 : g2 > i3 && (g2 = i3);
      }
      return { [f2]: m2, [p2]: g2 };
    } };
  }, j = (e2, t2, n2) => {
    let r2 = /* @__PURE__ */ new Map(), i2 = { platform: M, ...n2 }, s2 = { ...i2.platform, _c: r2 };
    return o(e2, t2, { ...i2, platform: s2 });
  };
}, 62841: (e, t, n) => {
  var r = n(64081), i = Object.create || Object;
  e.exports = function(e2, t2) {
    return r[e2] || (r[e2] = t2 || i(null));
  };
}, 64013: (e) => {
  e.exports = function(e2) {
    try {
      return !!e2();
    } catch (e3) {
      return true;
    }
  };
}, 64081: (e, t, n) => {
  var r = n(83553), i = n(73430), o = n(717), s = "__core-js_shared__", a = e.exports = i[s] || o(s, {});
  (a.versions || (a.versions = [])).push({ version: "3.51.0", mode: r ? "pure" : "global", copyright: "\xA9 2013\u20132025 Denis Pushkarev (zloirock.ru), 2025\u20132026 CoreJS Company (core-js.io). All rights reserved.", license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE", source: "https://github.com/zloirock/core-js" });
}, 64155: (e, t, n) => {
  n.d(t, { YC: () => o, YO: () => s });
  var r = n(32617), i = n(12059);
  function o(e2) {
    return { id: (0, i.Bi)(e2.id), ...e2 };
  }
  function s(e2, t2, n2) {
    var o2, s2, a;
    return o2 = e2, s2 = t2, a = n2, (0, i.w5)(s2, [a.store]), (0, r.Tz)(o2, a, "items", "setItems"), e2 = o2, (0, r.Tz)(e2, n2, "activeId", "setActiveId"), (0, r.Tz)(e2, n2, "includesBaseElement"), (0, r.Tz)(e2, n2, "virtualFocus"), (0, r.Tz)(e2, n2, "orientation"), (0, r.Tz)(e2, n2, "rtl"), (0, r.Tz)(e2, n2, "focusLoop"), (0, r.Tz)(e2, n2, "focusWrap"), (0, r.Tz)(e2, n2, "focusShift"), e2;
  }
}, 64573: (e, t, n) => {
  n.d(t, { r: () => h });
  var r = n(53239), i = (0, r.createContext)(void 0), o = n(67861), s = n(12059), a = n(94270), l = n(80263), u = (0, o.ab)(function(e2) {
    let [t2, n2] = (0, r.useState)();
    return e2 = { role: "group", "aria-labelledby": t2, ...e2 = (0, s.w7)(e2, (e3) => (0, l.jsx)(i.Provider, { value: n2, children: e3 }), []) }, (0, a.HR)(e2);
  });
  (0, o.Rf)(function(e2) {
    let t2 = u(e2);
    return (0, o.n)("div", t2);
  });
  var c = (0, o.ab)(function({ store: e2, ...t2 }) {
    return t2 = u(t2);
  });
  (0, o.Rf)(function(e2) {
    let t2 = c(e2);
    return (0, o.n)("div", t2);
  });
  var d = (0, o.ab)(function(e2) {
    return e2 = c(e2);
  }), h = (0, o.Rf)(function(e2) {
    let t2 = d(e2);
    return (0, o.n)("div", t2);
  });
}, 65109: (e, t, n) => {
  n.d(t, { E: () => a, W: () => s });
  var r = n(32617), i = n(12059), o = n(88406);
  function s(e2, t2, n2) {
    return (0, i.w5)(t2, [n2.store, n2.disclosure]), (0, r.Tz)(e2, n2, "open", "setOpen"), (0, r.Tz)(e2, n2, "mounted", "setMounted"), (0, r.Tz)(e2, n2, "animated"), Object.assign(e2, { disclosure: n2.disclosure });
  }
  function a(e2 = {}) {
    let [t2, n2] = (0, r.Pj)(o.h, e2);
    return s(t2, n2, e2);
  }
}, 65510: (e, t, n) => {
  var r = n(64013), i = n(77191), o = /#|\.prototype\./, s = function(e2, t2) {
    var n2 = l[a(e2)];
    return n2 === c || n2 !== u && (i(t2) ? r(t2) : !!t2);
  }, a = s.normalize = function(e2) {
    return String(e2).replace(o, ".").toLowerCase();
  }, l = s.data = {}, u = s.NATIVE = "N", c = s.POLYFILL = "P";
  e.exports = s;
}, 65690: (e, t, n) => {
  n.d(t, { $b: () => a, RN: () => l, aG: () => p, c$: () => c, dg: () => function e2(t2, n2, r2, i2 = window) {
    let o2 = [];
    try {
      for (let s2 of (i2.document.addEventListener(t2, n2, r2), Array.from(i2.frames))) o2.push(e2(t2, n2, r2, s2));
    } catch (e3) {
    }
    return () => {
      try {
        i2.document.removeEventListener(t2, n2, r2);
      } catch (e3) {
      }
      for (let e3 of o2) e3();
    };
  }, hY: () => h, ho: () => o, nz: () => f, rC: () => u, sz: () => d, uh: () => s });
  var r = n(62104), i = n(12071);
  function o(e2) {
    return !!(e2.currentTarget && !(0, i.gR)(e2.currentTarget, e2.target));
  }
  function s(e2) {
    return e2.target === e2.currentTarget;
  }
  function a(e2) {
    let t2 = e2.currentTarget;
    if (!t2) return false;
    let n2 = (0, r.f8)();
    if (n2 && !e2.metaKey || !n2 && !e2.ctrlKey) return false;
    let i2 = t2.tagName.toLowerCase();
    return "a" === i2 || "button" === i2 && "submit" === t2.type || "input" === i2 && "submit" === t2.type;
  }
  function l(e2) {
    let t2 = e2.currentTarget;
    if (!t2) return false;
    let n2 = t2.tagName.toLowerCase();
    return !!e2.altKey && ("a" === n2 || "button" === n2 && "submit" === t2.type || "input" === n2 && "submit" === t2.type);
  }
  function u(e2, t2, n2) {
    let r2 = new Event(t2, n2);
    return e2.dispatchEvent(r2);
  }
  function c(e2, t2) {
    let n2 = new FocusEvent("blur", t2), r2 = e2.dispatchEvent(n2), i2 = { ...t2, bubbles: true };
    return e2.dispatchEvent(new FocusEvent("focusout", i2)), r2;
  }
  function d(e2, t2, n2) {
    let r2 = new KeyboardEvent(t2, n2);
    return e2.dispatchEvent(r2);
  }
  function h(e2, t2) {
    let n2 = new MouseEvent("click", t2);
    return e2.dispatchEvent(n2);
  }
  function p(e2, t2) {
    let n2 = t2 || e2.currentTarget, r2 = e2.relatedTarget;
    return !r2 || !(0, i.gR)(n2, r2);
  }
  function f(e2, t2, n2, r2) {
    let i2 = ((e3) => {
      if (r2) {
        let t4 = setTimeout(e3, r2);
        return () => clearTimeout(t4);
      }
      let t3 = requestAnimationFrame(e3);
      return () => cancelAnimationFrame(t3);
    })(() => {
      e2.removeEventListener(t2, o2, true), n2();
    }), o2 = () => {
      i2(), n2();
    };
    return e2.addEventListener(t2, o2, { once: true, capture: true }), i2;
  }
}, 65900: (e, t, n) => {
  n.d(t, { Kw: () => o, n0: () => a, pR: () => s });
  var r = n(16999), i = (0, n(67861).B0)([r.wf], [r.s1]);
  i.useContext, i.useScopedContext;
  var o = i.useProviderContext, s = i.ContextProvider, a = i.ScopedContextProvider;
}, 66626: (e, t, n) => {
  n.d(t, { Ay: () => C });
  var r = n(68102), i = (e2) => (0, r.Yp)({ find: /--$/, replace: null != e2 ? e2 : "\u2014" }), o = (e2) => (0, r.Yp)({ find: /\.\.\.$/, replace: null != e2 ? e2 : "\u2026" }), s = (e2) => (0, r.Yp)({ find: /(?:^|[\s{[(<'"\u2018\u201C])(")$/, replace: null != e2 ? e2 : "\u201C" }), a = (e2) => (0, r.Yp)({ find: /"$/, replace: null != e2 ? e2 : "\u201D" }), l = (e2) => (0, r.Yp)({ find: /(?:^|[\s{[(<'"\u2018\u201C])(')$/, replace: null != e2 ? e2 : "\u2018" }), u = (e2) => (0, r.Yp)({ find: /'$/, replace: null != e2 ? e2 : "\u2019" }), c = (e2) => (0, r.Yp)({ find: /<-$/, replace: null != e2 ? e2 : "\u2190" }), d = (e2) => (0, r.Yp)({ find: /->$/, replace: null != e2 ? e2 : "\u2192" }), h = (e2) => (0, r.Yp)({ find: /\(c\)$/, replace: null != e2 ? e2 : "\xA9" }), p = (e2) => (0, r.Yp)({ find: /\(tm\)$/, replace: null != e2 ? e2 : "\u2122" }), f = (e2) => (0, r.Yp)({ find: /\(sm\)$/, replace: null != e2 ? e2 : "\u2120" }), m = (e2) => (0, r.Yp)({ find: /\(r\)$/, replace: null != e2 ? e2 : "\xAE" }), g = (e2) => (0, r.Yp)({ find: /(?:^|\s)(1\/2)\s$/, replace: null != e2 ? e2 : "\xBD" }), v = (e2) => (0, r.Yp)({ find: /\+\/-$/, replace: null != e2 ? e2 : "\xB1" }), y = (e2) => (0, r.Yp)({ find: /!=$/, replace: null != e2 ? e2 : "\u2260" }), D = (e2) => (0, r.Yp)({ find: /<<$/, replace: null != e2 ? e2 : "\xAB" }), b = (e2) => (0, r.Yp)({ find: />>$/, replace: null != e2 ? e2 : "\xBB" }), w = (e2) => (0, r.Yp)({ find: /\d+\s?([*x])\s?\d+$/, replace: null != e2 ? e2 : "\xD7" }), x = (e2) => (0, r.Yp)({ find: /\^2$/, replace: null != e2 ? e2 : "\xB2" }), k = (e2) => (0, r.Yp)({ find: /\^3$/, replace: null != e2 ? e2 : "\xB3" }), E = (e2) => (0, r.Yp)({ find: /(?:^|\s)(1\/4)\s$/, replace: null != e2 ? e2 : "\xBC" }), S = (e2) => (0, r.Yp)({ find: /(?:^|\s)(3\/4)\s$/, replace: null != e2 ? e2 : "\xBE" }), C = r.YY.create({ name: "typography", addOptions: () => ({ closeDoubleQuote: "\u201D", closeSingleQuote: "\u2019", copyright: "\xA9", ellipsis: "\u2026", emDash: "\u2014", laquo: "\xAB", leftArrow: "\u2190", multiplication: "\xD7", notEqual: "\u2260", oneHalf: "\xBD", oneQuarter: "\xBC", openDoubleQuote: "\u201C", openSingleQuote: "\u2018", plusMinus: "\xB1", raquo: "\xBB", registeredTrademark: "\xAE", rightArrow: "\u2192", servicemark: "\u2120", superscriptThree: "\xB3", superscriptTwo: "\xB2", threeQuarters: "\xBE", trademark: "\u2122" }), addInputRules() {
    let e2 = [];
    return false !== this.options.emDash && e2.push(i(this.options.emDash)), false !== this.options.ellipsis && e2.push(o(this.options.ellipsis)), false !== this.options.openDoubleQuote && e2.push(s(this.options.openDoubleQuote)), false !== this.options.closeDoubleQuote && e2.push(a(this.options.closeDoubleQuote)), false !== this.options.openSingleQuote && e2.push(l(this.options.openSingleQuote)), false !== this.options.closeSingleQuote && e2.push(u(this.options.closeSingleQuote)), false !== this.options.leftArrow && e2.push(c(this.options.leftArrow)), false !== this.options.rightArrow && e2.push(d(this.options.rightArrow)), false !== this.options.copyright && e2.push(h(this.options.copyright)), false !== this.options.trademark && e2.push(p(this.options.trademark)), false !== this.options.servicemark && e2.push(f(this.options.servicemark)), false !== this.options.registeredTrademark && e2.push(m(this.options.registeredTrademark)), false !== this.options.oneHalf && e2.push(g(this.options.oneHalf)), false !== this.options.plusMinus && e2.push(v(this.options.plusMinus)), false !== this.options.notEqual && e2.push(y(this.options.notEqual)), false !== this.options.laquo && e2.push(D(this.options.laquo)), false !== this.options.raquo && e2.push(b(this.options.raquo)), false !== this.options.multiplication && e2.push(w(this.options.multiplication)), false !== this.options.superscriptTwo && e2.push(x(this.options.superscriptTwo)), false !== this.options.superscriptThree && e2.push(k(this.options.superscriptThree)), false !== this.options.oneQuarter && e2.push(E(this.options.oneQuarter)), false !== this.options.threeQuarters && e2.push(S(this.options.threeQuarters)), e2;
  } });
}, 67861: (e, t, n) => {
  n.d(t, { B0: () => d, Rf: () => a, ab: () => c, n: () => u, ph: () => l });
  var r = n(12059), i = n(72028), o = n(53239), s = n(80263);
  function a(e2) {
    let t2 = o.forwardRef((t3, n2) => e2({ ...t3, ref: n2 }));
    return t2.displayName = e2.displayName || e2.name, t2;
  }
  function l(e2, t2) {
    return o.memo(e2, t2);
  }
  function u(e2, t2) {
    let n2, { wrapElement: a2, render: l2, ...u2 } = t2, c2 = (0, r.SV)(t2.ref, (0, i.v1)(l2));
    if (o.isValidElement(l2)) {
      let e3 = { ...l2.props, ref: c2 };
      n2 = o.cloneElement(l2, (0, i.v6)(u2, e3));
    } else n2 = l2 ? l2(u2) : (0, s.jsx)(e2, { ...u2 });
    return a2 ? a2(n2) : n2;
  }
  function c(e2) {
    let t2 = (t3 = {}) => e2(t3);
    return t2.displayName = e2.name, t2;
  }
  function d(e2 = [], t2 = []) {
    let n2 = o.createContext(void 0), r2 = o.createContext(void 0), i2 = () => o.useContext(n2), a2 = (t3) => e2.reduceRight((e3, n3) => (0, s.jsx)(n3, { ...t3, children: e3 }), (0, s.jsx)(n2.Provider, { ...t3 }));
    return { context: n2, scopedContext: r2, useContext: i2, useScopedContext: (e3 = false) => {
      let t3 = o.useContext(r2), n3 = i2();
      return e3 ? t3 : t3 || n3;
    }, useProviderContext: () => {
      let e3 = o.useContext(r2), t3 = i2();
      if (!e3 || e3 !== t3) return t3;
    }, ContextProvider: a2, ScopedContextProvider: (e3) => (0, s.jsx)(a2, { ...e3, children: t2.reduceRight((t3, n3) => (0, s.jsx)(n3, { ...e3, children: t3 }), (0, s.jsx)(r2.Provider, { ...e3 })) }) };
  }
}, 67978: (e, t, n) => {
  n.d(t, { P: () => i });
  var r = /* @__PURE__ */ new Map();
  function i(e2) {
    if (r.has(e2)) return r.get(e2);
    var t2 = o(e2);
    return r.set(e2, t2), t2;
  }
  var o = (function() {
    var e2 = null;
    try {
      e2 = document.createElement("canvas").getContext("2d");
    } catch (e3) {
    }
    if (!e2) return function() {
      return false;
    };
    var t2 = Math.floor(12.5);
    return e2.font = t2 + "px Arial, Sans-Serif", e2.textBaseline = "top", e2.canvas.width = 40, e2.canvas.height = 25, function(t3) {
      e2.clearRect(0, 0, 40, 25), e2.fillStyle = "#FF0000", e2.fillText(t3, 0, 22), e2.fillStyle = "#0000FF", e2.fillText(t3, 20, 22);
      for (var n2 = e2.getImageData(0, 0, 20, 25).data, r2 = n2.length, i2 = 0; i2 < r2 && !n2[i2 + 3]; i2 += 4) ;
      if (i2 >= r2) return false;
      var o2 = 20 + i2 / 4 % 20, s = Math.floor(i2 / 4 / 20), a = e2.getImageData(o2, s, 1, 1).data;
      return n2[i2] === a[0] && n2[i2 + 2] === a[2] && !(e2.measureText(t3).width >= 20);
    };
  })();
}, 68042: (e, t, n) => {
  var r = n(88194), i = n(93034).findLast, o = n(15933);
  r({ target: "Array", proto: true }, { findLast: function(e2) {
    return i(this, e2, arguments.length > 1 ? arguments[1] : void 0);
  } }), o("findLast");
}, 68219: (e, t, n) => {
  var r = n(2867), i = n(64013), o = n(73430).String;
  e.exports = !!Object.getOwnPropertySymbols && !i(function() {
    var e2 = /* @__PURE__ */ Symbol("symbol detection");
    return !o(e2) || !(Object(e2) instanceof Symbol) || !Symbol.sham && r && r < 41;
  });
}, 70755: (e, t, n) => {
  n.r(t), n.d(t, { all: () => s, create: () => i, createEmpty: () => o, isPromise: () => p, reject: () => a, resolve: () => l, resolveWith: () => u, until: () => c, untilAsync: () => d, wait: () => h });
  var r = n(30294);
  let i = (e2) => new Promise(e2), o = (e2) => new Promise(e2), s = Promise.all.bind(Promise), a = (e2) => Promise.reject(e2), l = (e2) => Promise.resolve(e2), u = (e2) => Promise.resolve(e2), c = (e2, t2, n2 = 10) => i((i2, o2) => {
    let s2 = r.getUnixTime(), a2 = e2 > 0, l2 = setInterval(() => {
      t2() ? (clearInterval(l2), i2()) : a2 && r.getUnixTime() - s2 > e2 && (clearInterval(l2), o2(Error("Timeout")));
    }, n2);
  }), d = async (e2, t2 = 0, n2 = 10) => {
    let i2 = r.getUnixTime(), o2 = t2 <= 0;
    for (; o2 || r.getUnixTime() - i2 <= t2; ) {
      if (await e2()) return;
      await h(n2);
    }
    throw Error("Timeout");
  }, h = (e2) => i((t2, n2) => setTimeout(t2, e2)), p = (e2) => e2 instanceof Promise || e2 && e2.then && e2.catch && e2.finally;
}, 72028: (e, t, n) => {
  n.d(t, { cZ: () => o, v1: () => s, v6: () => a });
  var r = n(94270), i = n(53239);
  function o(e2, t2) {
    "function" == typeof e2 ? e2(t2) : e2 && (e2.current = t2);
  }
  function s(e2) {
    return e2 && (0, i.isValidElement)(e2) && ("ref" in e2.props || "ref" in e2) ? { ...e2.props }.ref || e2.ref : null;
  }
  function a(e2, t2) {
    let n2 = { ...e2 };
    for (let i2 in t2) {
      if (!(0, r.mQ)(t2, i2)) continue;
      if ("className" === i2) {
        let r2 = "className";
        n2[r2] = e2[r2] ? `${e2[r2]} ${t2[r2]}` : t2[r2];
        continue;
      }
      if ("style" === i2) {
        let r2 = "style";
        n2[r2] = e2[r2] ? { ...e2[r2], ...t2[r2] } : t2[r2];
        continue;
      }
      let o2 = t2[i2];
      if ("function" == typeof o2 && i2.startsWith("on")) {
        let t3 = e2[i2];
        if ("function" == typeof t3) {
          n2[i2] = (...e3) => {
            o2(...e3), t3(...e3);
          };
          continue;
        }
      }
      n2[i2] = o2;
    }
    return n2;
  }
}, 73166: (e, t, n) => {
  n.d(t, { A: () => r });
  var r = n(68102).YY.create({ name: "textAlign", addOptions: () => ({ types: [], alignments: ["left", "center", "right", "justify"], defaultAlignment: null }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { textAlign: { default: this.options.defaultAlignment, parseHTML: (e2) => {
      let t2 = e2.style.textAlign;
      return this.options.alignments.includes(t2) ? t2 : this.options.defaultAlignment;
    }, renderHTML: (e2) => e2.textAlign ? { style: `text-align: ${e2.textAlign}` } : {} } } }];
  }, addCommands() {
    return { setTextAlign: (e2) => ({ commands: t2 }) => !!this.options.alignments.includes(e2) && this.options.types.map((n2) => t2.updateAttributes(n2, { textAlign: e2 })).some((e3) => e3), unsetTextAlign: () => ({ commands: e2 }) => this.options.types.map((t2) => e2.resetAttributes(t2, "textAlign")).some((e3) => e3), toggleTextAlign: (e2) => ({ editor: t2, commands: n2 }) => !!this.options.alignments.includes(e2) && (t2.isActive({ textAlign: e2 }) ? n2.unsetTextAlign() : n2.setTextAlign(e2)) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-l": () => this.editor.commands.setTextAlign("left"), "Mod-Shift-e": () => this.editor.commands.setTextAlign("center"), "Mod-Shift-r": () => this.editor.commands.setTextAlign("right"), "Mod-Shift-j": () => this.editor.commands.setTextAlign("justify") };
  } });
}, 73430: function(e, t, n) {
  var r = function(e2) {
    return e2 && e2.Math === Math && e2;
  };
  e.exports = r("object" == typeof globalThis && globalThis) || r("object" == typeof window && window) || r("object" == typeof self && self) || r("object" == typeof n.g && n.g) || r("object" == typeof this && this) || /* @__PURE__ */ (function() {
    return this;
  })() || Function("return this")();
}, 73503: (e, t, n) => {
  n.d(t, { $o: () => h, Lf: () => l, U0: () => d, aN: () => c, k: () => a, ws: () => u });
  var r = n(42637), i = n(67861), o = n(53239), s = (0, i.B0)([r.LN], [r.zX]), a = s.useContext;
  s.useScopedContext;
  var l = s.useProviderContext, u = s.ContextProvider, c = s.ScopedContextProvider, d = (0, o.createContext)(void 0), h = (0, o.createContext)(void 0);
}, 73857: (e, t, n) => {
  n.d(t, { AJ: () => p, LC: () => u, QZ: () => v, UK: () => h, WA: () => y, XJ: () => d, a9: () => l, do: () => m, gw: () => g, oW: () => f, tp: () => o, vF: () => c });
  var r = n(12071), i = "input:not([type='hidden']):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], button:not([disabled]), [tabindex], summary, iframe, object, embed, area[href], audio[controls], video[controls], [contenteditable]:not([contenteditable='false'])";
  function o(e2) {
    return !(!e2.matches(i) || !(0, r.zN)(e2) || e2.closest("[inert]"));
  }
  function s(e2) {
    if (!o(e2) || 0 > Number.parseInt(e2.getAttribute("tabindex") || "0", 10)) return false;
    if (!("form" in e2) || !e2.form || e2.checked || "radio" !== e2.type) return true;
    let t2 = e2.form.elements.namedItem(e2.name);
    if (!t2 || !("length" in t2)) return true;
    let n2 = (0, r.bq)(e2);
    return !n2 || n2 === e2 || !("form" in n2) || n2.form !== e2.form || n2.name !== e2.name;
  }
  function a(e2, t2) {
    let n2 = Array.from(e2.querySelectorAll(i));
    t2 && n2.unshift(e2);
    let s2 = n2.filter(o);
    return s2.forEach((e3, t3) => {
      var n3;
      if (!(0, r.qt)(e3)) return;
      let i2 = null == (n3 = e3.contentDocument) ? void 0 : n3.body;
      i2 && s2.splice(t3, 1, ...a(i2));
    }), s2;
  }
  function l(e2, t2, n2) {
    let o2 = Array.from(e2.querySelectorAll(i)), a2 = o2.filter(s);
    return (t2 && s(e2) && a2.unshift(e2), a2.forEach((e3, t3) => {
      var i2;
      if (!(0, r.qt)(e3)) return;
      let o3 = null == (i2 = e3.contentDocument) ? void 0 : i2.body;
      if (!o3) return;
      let s2 = l(o3, false, n2);
      a2.splice(t3, 1, ...s2);
    }), !a2.length && n2) ? o2 : a2;
  }
  function u(e2, t2, n2) {
    let [r2] = l(e2, t2, n2);
    return r2 || null;
  }
  function c(e2, t2) {
    return (function(e3, t3, n2, i2) {
      let o2 = (0, r.bq)(e3), l2 = a(e3, t3), u2 = l2.indexOf(o2), c2 = l2.slice(u2 + 1);
      return c2.find(s) || (n2 ? l2.find(s) : null) || (i2 ? c2[0] : null) || null;
    })(document.body, false, e2, t2);
  }
  function d(e2, t2) {
    return (function(e3, t3, n2, i2) {
      let o2 = (0, r.bq)(e3), l2 = a(e3, t3).reverse(), u2 = l2.indexOf(o2), c2 = l2.slice(u2 + 1);
      return c2.find(s) || (n2 ? l2.find(s) : null) || (i2 ? c2[0] : null) || null;
    })(document.body, false, e2, t2);
  }
  function h(e2) {
    for (; e2 && !o(e2); ) e2 = e2.closest(i);
    return e2 || null;
  }
  function p(e2) {
    let t2 = (0, r.bq)(e2);
    if (!t2) return false;
    if (t2 === e2) return true;
    let n2 = t2.getAttribute("aria-activedescendant");
    return !!n2 && n2 === e2.id;
  }
  function f(e2) {
    let t2 = (0, r.bq)(e2);
    if (!t2) return false;
    if ((0, r.gR)(e2, t2)) return true;
    let n2 = t2.getAttribute("aria-activedescendant");
    return !!n2 && "id" in e2 && (n2 === e2.id || !!e2.querySelector(`#${CSS.escape(n2)}`));
  }
  function m(e2) {
    !f(e2) && o(e2) && e2.focus();
  }
  function g(e2, t2) {
    for (let n2 of l(e2, t2)) !(function(e3) {
      var t3;
      let n3 = null != (t3 = e3.getAttribute("tabindex")) ? t3 : "";
      e3.setAttribute("data-tabindex", n3), e3.setAttribute("tabindex", "-1");
    })(n2);
  }
  function v(e2) {
    let t2 = e2.querySelectorAll("[data-tabindex]"), n2 = (e3) => {
      let t3 = e3.getAttribute("data-tabindex");
      e3.removeAttribute("data-tabindex"), t3 ? e3.setAttribute("tabindex", t3) : e3.removeAttribute("tabindex");
    };
    for (let r2 of (e2.hasAttribute("data-tabindex") && n2(e2), t2)) n2(r2);
  }
  function y(e2, t2) {
    "scrollIntoView" in e2 ? (e2.focus({ preventScroll: true }), e2.scrollIntoView({ block: "nearest", inline: "nearest", ...t2 })) : e2.focus();
  }
}, 74719: (e, t, n) => {
  var r = n(88194), i = n(93034).findLastIndex, o = n(15933);
  r({ target: "Array", proto: true }, { findLastIndex: function(e2) {
    return i(this, e2, arguments.length > 1 ? arguments[1] : void 0);
  } }), o("findLastIndex");
}, 76176: (e, t, n) => {
  n.d(t, { c: () => m });
  var r = n(46947), i = n(60510), o = n(2482), s = n(32617), a = n(64155), l = n(8912), u = n(12059), c = n(41829), d = n(52012), h = n(94270), p = n(12022);
  function f({ combobox: e2, parent: t2, menubar: n2, ...r2 } = {}) {
    let i2 = !!n2 && !t2, o2 = (0, d.od)(r2.store, (0, d.Up)(t2, ["values"]), (0, d.cJ)(e2, ["arrowElement", "anchorElement", "contentElement", "popoverElement", "disclosureElement"]));
    (0, d.UE)(r2, o2);
    let s2 = o2.getState(), a2 = (0, p.z)({ ...r2, store: o2, orientation: (0, h.Jh)(r2.orientation, s2.orientation, "vertical") }), l2 = (function(e3 = {}) {
      var t3;
      let n3 = null == (t3 = e3.store) ? void 0 : t3.getState(), r3 = (0, c.N)({ ...e3, placement: (0, h.Jh)(e3.placement, null == n3 ? void 0 : n3.placement, "bottom") }), i3 = (0, h.Jh)(e3.timeout, null == n3 ? void 0 : n3.timeout, 500), o3 = { ...r3.getState(), timeout: i3, showTimeout: (0, h.Jh)(e3.showTimeout, null == n3 ? void 0 : n3.showTimeout), hideTimeout: (0, h.Jh)(e3.hideTimeout, null == n3 ? void 0 : n3.hideTimeout), autoFocusOnShow: (0, h.Jh)(null == n3 ? void 0 : n3.autoFocusOnShow, false) }, s3 = (0, d.y$)(o3, r3, e3.store);
      return { ...r3, ...s3, setAutoFocusOnShow: (e4) => s3.setState("autoFocusOnShow", e4) };
    })({ ...r2, store: o2, placement: (0, h.Jh)(r2.placement, s2.placement, "bottom-start"), timeout: (0, h.Jh)(r2.timeout, s2.timeout, 150 * !i2), hideTimeout: (0, h.Jh)(r2.hideTimeout, s2.hideTimeout, 0) }), u2 = { ...a2.getState(), ...l2.getState(), initialFocus: (0, h.Jh)(s2.initialFocus, "container"), values: (0, h.Jh)(r2.values, s2.values, r2.defaultValues, {}) }, m2 = (0, d.y$)(u2, a2, l2, o2);
    return (0, d.mj)(m2, () => (0, d.OH)(m2, ["mounted"], (e3) => {
      e3.mounted || m2.setState("activeId", null);
    })), (0, d.mj)(m2, () => (0, d.OH)(t2, ["orientation"], (e3) => {
      m2.setState("placement", "vertical" === e3.orientation ? "right-start" : "bottom-start");
    })), { ...a2, ...l2, ...m2, combobox: e2, parent: t2, menubar: n2, hideAll: () => {
      l2.hide(), null == t2 || t2.hideAll();
    }, setInitialFocus: (e3) => m2.setState("initialFocus", e3), setValues: (e3) => m2.setState("values", e3), setValue: (e3, t3) => {
      "__proto__" !== e3 && "constructor" !== e3 && (Array.isArray(e3) || m2.setState("values", (n3) => {
        let r3 = n3[e3], i3 = (0, h.Qh)(t3, r3);
        return i3 === r3 ? n3 : { ...n3, [e3]: void 0 !== i3 && i3 };
      }));
    } };
  }
  function m(e2 = {}) {
    var t2, n2, c2, d2;
    let h2 = (0, r.KZ)(), p2 = (0, i.tt)(), g = (0, l.PV)();
    e2 = { ...e2, parent: void 0 !== e2.parent ? e2.parent : h2, menubar: void 0 !== e2.menubar ? e2.menubar : p2, combobox: void 0 !== e2.combobox ? e2.combobox : g };
    let [v, y] = (0, s.Pj)(f, e2);
    return t2 = e2, (0, u.w5)(y, [t2.combobox, t2.parent, t2.menubar]), (0, s.Tz)(v, t2, "values", "setValues"), Object.assign((n2 = (0, a.YO)(v, y, t2), c2 = y, d2 = t2, (0, s.Tz)(n2, d2, "timeout"), (0, s.Tz)(n2, d2, "showTimeout"), (0, s.Tz)(n2, d2, "hideTimeout"), (0, o.o)(n2, c2, d2)), { combobox: t2.combobox, parent: t2.parent, menubar: t2.menubar });
  }
}, 76358: (e, t, n) => {
  n.d(t, { Sq: () => o });
  let r = /[\uD800-\uDBFF]/, i = /[\uDC00-\uDFFF]/, o = (e2, t2) => {
    let n2 = 0, o2 = 0;
    for (; n2 < e2.length && n2 < t2.length && e2[n2] === t2[n2]; ) n2++;
    for (n2 > 0 && r.test(e2[n2 - 1]) && n2--; o2 + n2 < e2.length && o2 + n2 < t2.length && e2[e2.length - o2 - 1] === t2[t2.length - o2 - 1]; ) o2++;
    return o2 > 0 && i.test(e2[e2.length - o2]) && o2--, { index: n2, remove: e2.length - n2 - o2, insert: t2.slice(n2, t2.length - o2) };
  };
}, 76861: (e, t, n) => {
  n.d(t, { A: () => u });
  var r = n(68102), i = n(76629), o = n(78538), s = n(30131);
  function a(e2) {
    return (e2.options.suggestions.length ? e2.options.suggestions : [e2.options.suggestion]).map((t2) => (function({ editor: e3, overrideSuggestionOptions: t3, extensionName: n2, char: r2 = "@" }) {
      return { editor: e3, char: r2, pluginKey: new s.hs(), command: ({ editor: e4, range: t4, props: i2 }) => {
        var o2, s2, a2;
        let l2 = e4.view.state.selection.$to.nodeAfter;
        (null == (o2 = null == l2 ? void 0 : l2.text) ? void 0 : o2.startsWith(" ")) && (t4.to += 1), e4.chain().focus().insertContentAt(t4, [{ type: n2, attrs: { ...i2, mentionSuggestionChar: r2 } }, { type: "text", text: " " }]).run(), null == (a2 = null == (s2 = e4.view.dom.ownerDocument.defaultView) ? void 0 : s2.getSelection()) || a2.collapseToEnd();
      }, allow: ({ state: e4, range: t4 }) => {
        let r3 = e4.doc.resolve(t4.from), i2 = e4.schema.nodes[n2];
        return !!r3.parent.type.contentMatch.matchType(i2);
      }, ...t3 };
    })({ editor: e2.editor, overrideSuggestionOptions: t2, extensionName: e2.name, char: t2.char }));
  }
  function l(e2, t2) {
    let n2 = a(e2), r2 = n2.find((e3) => e3.char === t2);
    return r2 || (n2.length ? n2[0] : null);
  }
  var u = r.bP.create({ name: "mention", priority: 101, addOptions: () => ({ HTMLAttributes: {}, renderText({ node: e2, suggestion: t2 }) {
    var n2, r2;
    return `${null != (n2 = null == t2 ? void 0 : t2.char) ? n2 : "@"}${null != (r2 = e2.attrs.label) ? r2 : e2.attrs.id}`;
  }, deleteTriggerWithBackspace: false, renderHTML({ options: e2, node: t2, suggestion: n2 }) {
    var i2, o2;
    return ["span", (0, r.KV)(this.HTMLAttributes, e2.HTMLAttributes), `${null != (i2 = null == n2 ? void 0 : n2.char) ? i2 : "@"}${null != (o2 = t2.attrs.label) ? o2 : t2.attrs.id}`];
  }, suggestions: [], suggestion: {} }), group: "inline", inline: true, selectable: false, atom: true, addAttributes: () => ({ id: { default: null, parseHTML: (e2) => e2.getAttribute("data-id"), renderHTML: (e2) => e2.id ? { "data-id": e2.id } : {} }, label: { default: null, parseHTML: (e2) => e2.getAttribute("data-label"), renderHTML: (e2) => e2.label ? { "data-label": e2.label } : {} }, mentionSuggestionChar: { default: "@", parseHTML: (e2) => e2.getAttribute("data-mention-suggestion-char"), renderHTML: (e2) => ({ "data-mention-suggestion-char": e2.mentionSuggestionChar }) } }), parseHTML() {
    return [{ tag: `span[data-type="${this.name}"]` }];
  }, renderHTML({ node: e2, HTMLAttributes: t2 }) {
    let n2 = l(this, e2.attrs.mentionSuggestionChar);
    if (void 0 !== this.options.renderLabel) return console.warn("renderLabel is deprecated use renderText and renderHTML instead"), ["span", (0, r.KV)({ "data-type": this.name }, this.options.HTMLAttributes, t2), this.options.renderLabel({ options: this.options, node: e2, suggestion: n2 })];
    let i2 = { ...this.options };
    i2.HTMLAttributes = (0, r.KV)({ "data-type": this.name }, this.options.HTMLAttributes, t2);
    let o2 = this.options.renderHTML({ options: i2, node: e2, suggestion: n2 });
    return "string" == typeof o2 ? ["span", (0, r.KV)({ "data-type": this.name }, this.options.HTMLAttributes, t2), o2] : o2;
  }, ...(0, r.ur)({ nodeName: "mention", name: "@", selfClosing: true, allowedAttributes: ["id", "label", { name: "mentionSuggestionChar", skipIfDefault: "@" }], parseAttributes: (e2) => {
    let t2 = {}, n2 = /(\w+)=(?:"([^"]*)"|'([^']*)')/g, r2 = n2.exec(e2);
    for (; null !== r2; ) {
      let [, i2, o2, s2] = r2, a2 = null != o2 ? o2 : s2;
      t2["char" === i2 ? "mentionSuggestionChar" : i2] = a2, r2 = n2.exec(e2);
    }
    return t2;
  }, serializeAttributes: (e2) => Object.entries(e2).filter(([, e3]) => null != e3).map(([e3, t2]) => `${"mentionSuggestionChar" === e3 ? "char" : e3}="${t2}"`).join(" ") }), renderText({ node: e2 }) {
    let t2 = { options: this.options, node: e2, suggestion: l(this, e2.attrs.mentionSuggestionChar) };
    return void 0 !== this.options.renderLabel ? (console.warn("renderLabel is deprecated use renderText and renderHTML instead"), this.options.renderLabel(t2)) : this.options.renderText(t2);
  }, addKeyboardShortcuts() {
    return { Backspace: () => this.editor.commands.command(({ tr: e2, state: t2 }) => {
      let n2 = false, { selection: r2 } = t2, { empty: o2, anchor: s2 } = r2;
      if (!o2) return false;
      let a2 = new i.bP(), l2 = 0;
      return t2.doc.nodesBetween(s2 - 1, s2, (e3, t3) => {
        if (e3.type.name === this.name) return n2 = true, a2 = e3, l2 = t3, false;
      }), n2 && e2.insertText(this.options.deleteTriggerWithBackspace ? "" : a2.attrs.mentionSuggestionChar, l2, l2 + a2.nodeSize), n2;
    }) };
  }, addProseMirrorPlugins() {
    return a(this).map(o.V0);
  } });
}, 76897: (e, t, n) => {
  n.d(t, { oz: () => ek });
  var r = n(68102);
  function i() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  var o = i(), s = { exec: () => null };
  function a(e2, t2 = "") {
    let n2 = "string" == typeof e2 ? e2 : e2.source, r2 = { replace: (e3, t3) => {
      let i2 = "string" == typeof t3 ? t3 : t3.source;
      return i2 = i2.replace(u.caret, "$1"), n2 = n2.replace(e3, i2), r2;
    }, getRegex: () => new RegExp(n2, t2) };
    return r2;
  }
  var l = (() => {
    try {
      return !!RegExp("(?<=1)(?<!1)");
    } catch {
      return false;
    }
  })(), u = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceTabs: /^\t+/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] +\S/, listReplaceTask: /^\[[ xX]\] +/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (e2) => RegExp(`^( {0,3}${e2})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}#`), htmlBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}<(?:[a-z].*>|!--)`, "i") }, c = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, d = /(?:[*+-]|\d{1,9}[.)])/, h = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, p = a(h).replace(/bull/g, d).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), f = a(h).replace(/bull/g, d).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), m = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, g = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, v = a(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", g).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), y = a(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, d).getRegex(), D = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", b = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, w = a("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", b).replace("tag", D).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), x = a(m).replace("hr", c).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", D).getRegex(), k = { blockquote: a(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", x).getRegex(), code: /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, def: v, fences: /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, heading: /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, hr: c, html: w, lheading: p, list: y, newline: /^(?:[ \t]*(?:\n|$))+/, paragraph: x, table: s, text: /^[^\n]+/ }, E = a("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", c).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", D).getRegex(), S = { ...k, lheading: f, table: E, paragraph: a(m).replace("hr", c).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", E).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", D).getRegex() }, C = { ...k, html: a(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", b).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: s, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: a(m).replace("hr", c).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", p).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() }, F = /^( {2,}|\\)\n(?!\s*$)/, A = /[\p{P}\p{S}]/u, T = /[\s\p{P}\p{S}]/u, O = /[^\s\p{P}\p{S}]/u, M = a(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, T).getRegex(), R = /(?!~)[\p{P}\p{S}]/u, I = a(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", l ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), B = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, P = a(B, "u").replace(/punct/g, A).getRegex(), _ = a(B, "u").replace(/punct/g, R).getRegex(), N = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", $ = a(N, "gu").replace(/notPunctSpace/g, O).replace(/punctSpace/g, T).replace(/punct/g, A).getRegex(), L = a(N, "gu").replace(/notPunctSpace/g, /(?:[^\s\p{P}\p{S}]|~)/u).replace(/punctSpace/g, /(?!~)[\s\p{P}\p{S}]/u).replace(/punct/g, R).getRegex(), j = a("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, O).replace(/punctSpace/g, T).replace(/punct/g, A).getRegex(), z = a(/\\(punct)/, "gu").replace(/punct/g, A).getRegex(), U = a(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), V = a(b).replace("(?:-->|$)", "-->").getRegex(), H = a("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", V).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), q = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, W = a(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", q).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), J = a(/^!?\[(label)\]\[(ref)\]/).replace("label", q).replace("ref", g).getRegex(), K = a(/^!?\[(ref)\](?:\[\])?/).replace("ref", g).getRegex(), Q = a("reflink|nolink(?!\\()", "g").replace("reflink", J).replace("nolink", K).getRegex(), Z = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, G = { _backpedal: s, anyPunctuation: z, autolink: U, blockSkip: I, br: F, code: /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, del: s, emStrongLDelim: P, emStrongRDelimAst: $, emStrongRDelimUnd: j, escape: /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, link: W, nolink: K, punctuation: M, reflink: J, reflinkSearch: Q, tag: H, text: /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, url: s }, X = { ...G, link: a(/^!?\[(label)\]\((.*?)\)/).replace("label", q).getRegex(), reflink: a(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", q).getRegex() }, ee = { ...G, emStrongRDelimAst: L, emStrongLDelim: _, url: a(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", Z).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: a(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", Z).getRegex() }, et = { ...ee, br: a(F).replace("{2,}", "*").getRegex(), text: a(ee.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, en = { normal: k, gfm: S, pedantic: C }, er = { normal: G, gfm: ee, breaks: et, pedantic: X }, ei = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, eo = (e2) => ei[e2];
  function es(e2, t2) {
    if (t2) {
      if (u.escapeTest.test(e2)) return e2.replace(u.escapeReplace, eo);
    } else if (u.escapeTestNoEncode.test(e2)) return e2.replace(u.escapeReplaceNoEncode, eo);
    return e2;
  }
  function ea(e2) {
    try {
      e2 = encodeURI(e2).replace(u.percentDecode, "%");
    } catch {
      return null;
    }
    return e2;
  }
  function el(e2, t2) {
    let n2 = e2.replace(u.findPipe, (e3, t3, n3) => {
      let r3 = false, i2 = t3;
      for (; --i2 >= 0 && "\\" === n3[i2]; ) r3 = !r3;
      return r3 ? "|" : " |";
    }).split(u.splitPipe), r2 = 0;
    if (n2[0].trim() || n2.shift(), n2.length > 0 && !n2.at(-1)?.trim() && n2.pop(), t2) if (n2.length > t2) n2.splice(t2);
    else for (; n2.length < t2; ) n2.push("");
    for (; r2 < n2.length; r2++) n2[r2] = n2[r2].trim().replace(u.slashPipe, "|");
    return n2;
  }
  function eu(e2, t2, n2) {
    let r2 = e2.length;
    if (0 === r2) return "";
    let i2 = 0;
    for (; i2 < r2; ) {
      let o2 = e2.charAt(r2 - i2 - 1);
      if (o2 !== t2 || n2) if (o2 !== t2 && n2) i2++;
      else break;
      else i2++;
    }
    return e2.slice(0, r2 - i2);
  }
  function ec(e2, t2, n2, r2, i2) {
    let o2 = t2.href, s2 = t2.title || null, a2 = e2[1].replace(i2.other.outputLinkReplace, "$1");
    r2.state.inLink = true;
    let l2 = { type: "!" === e2[0].charAt(0) ? "image" : "link", raw: n2, href: o2, title: s2, text: a2, tokens: r2.inlineTokens(a2) };
    return r2.state.inLink = false, l2;
  }
  var ed = class {
    options;
    rules;
    lexer;
    constructor(e2) {
      this.options = e2 || o;
    }
    space(e2) {
      let t2 = this.rules.block.newline.exec(e2);
      if (t2 && t2[0].length > 0) return { type: "space", raw: t2[0] };
    }
    code(e2) {
      let t2 = this.rules.block.code.exec(e2);
      if (t2) {
        let e3 = t2[0].replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: t2[0], codeBlockStyle: "indented", text: this.options.pedantic ? e3 : eu(e3, `
`) };
      }
    }
    fences(e2) {
      let t2 = this.rules.block.fences.exec(e2);
      if (t2) {
        let e3 = t2[0], n2 = (function(e4, t3, n3) {
          let r2 = e4.match(n3.other.indentCodeCompensation);
          if (null === r2) return t3;
          let i2 = r2[1];
          return t3.split(`
`).map((e5) => {
            let t4 = e5.match(n3.other.beginningSpace);
            if (null === t4) return e5;
            let [r3] = t4;
            return r3.length >= i2.length ? e5.slice(i2.length) : e5;
          }).join(`
`);
        })(e3, t2[3] || "", this.rules);
        return { type: "code", raw: e3, lang: t2[2] ? t2[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t2[2], text: n2 };
      }
    }
    heading(e2) {
      let t2 = this.rules.block.heading.exec(e2);
      if (t2) {
        let e3 = t2[2].trim();
        if (this.rules.other.endingHash.test(e3)) {
          let t3 = eu(e3, "#");
          (this.options.pedantic || !t3 || this.rules.other.endingSpaceChar.test(t3)) && (e3 = t3.trim());
        }
        return { type: "heading", raw: t2[0], depth: t2[1].length, text: e3, tokens: this.lexer.inline(e3) };
      }
    }
    hr(e2) {
      let t2 = this.rules.block.hr.exec(e2);
      if (t2) return { type: "hr", raw: eu(t2[0], `
`) };
    }
    blockquote(e2) {
      let t2 = this.rules.block.blockquote.exec(e2);
      if (t2) {
        let e3 = eu(t2[0], `
`).split(`
`), n2 = "", r2 = "", i2 = [];
        for (; e3.length > 0; ) {
          let t3 = false, o2 = [], s2;
          for (s2 = 0; s2 < e3.length; s2++) if (this.rules.other.blockquoteStart.test(e3[s2])) o2.push(e3[s2]), t3 = true;
          else if (t3) break;
          else o2.push(e3[s2]);
          e3 = e3.slice(s2);
          let a2 = o2.join(`
`), l2 = a2.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
          n2 = n2 ? `${n2}
${a2}` : a2, r2 = r2 ? `${r2}
${l2}` : l2;
          let u2 = this.lexer.state.top;
          if (this.lexer.state.top = true, this.lexer.blockTokens(l2, i2, true), this.lexer.state.top = u2, 0 === e3.length) break;
          let c2 = i2.at(-1);
          if (c2?.type === "code") break;
          if (c2?.type === "blockquote") {
            let t4 = c2.raw + `
` + e3.join(`
`), o3 = this.blockquote(t4);
            i2[i2.length - 1] = o3, n2 = n2.substring(0, n2.length - c2.raw.length) + o3.raw, r2 = r2.substring(0, r2.length - c2.text.length) + o3.text;
            break;
          }
          if (c2?.type === "list") {
            let t4 = c2.raw + `
` + e3.join(`
`), o3 = this.list(t4);
            i2[i2.length - 1] = o3, n2 = n2.substring(0, n2.length - c2.raw.length) + o3.raw, r2 = r2.substring(0, r2.length - c2.raw.length) + o3.raw, e3 = t4.substring(i2.at(-1).raw.length).split(`
`);
            continue;
          }
        }
        return { type: "blockquote", raw: n2, tokens: i2, text: r2 };
      }
    }
    list(e2) {
      let t2 = this.rules.block.list.exec(e2);
      if (t2) {
        let n2 = t2[1].trim(), r2 = n2.length > 1, i2 = { type: "list", raw: "", ordered: r2, start: r2 ? +n2.slice(0, -1) : "", loose: false, items: [] };
        n2 = r2 ? `\\d{1,9}\\${n2.slice(-1)}` : `\\${n2}`, this.options.pedantic && (n2 = r2 ? n2 : "[*+-]");
        let o2 = this.rules.other.listItemRegex(n2), s2 = false;
        for (; e2; ) {
          let n3 = false, r3 = "", a3 = "";
          if (!(t2 = o2.exec(e2)) || this.rules.block.hr.test(e2)) break;
          r3 = t2[0], e2 = e2.substring(r3.length);
          let l2 = t2[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (e3) => " ".repeat(3 * e3.length)), u2 = e2.split(`
`, 1)[0], c2 = !l2.trim(), d2 = 0;
          if (this.options.pedantic ? (d2 = 2, a3 = l2.trimStart()) : c2 ? d2 = t2[1].length + 1 : (d2 = (d2 = t2[2].search(this.rules.other.nonSpaceChar)) > 4 ? 1 : d2, a3 = l2.slice(d2), d2 += t2[1].length), c2 && this.rules.other.blankLine.test(u2) && (r3 += u2 + `
`, e2 = e2.substring(u2.length + 1), n3 = true), !n3) {
            let t3 = this.rules.other.nextBulletRegex(d2), n4 = this.rules.other.hrRegex(d2), i3 = this.rules.other.fencesBeginRegex(d2), o3 = this.rules.other.headingBeginRegex(d2), s3 = this.rules.other.htmlBeginRegex(d2);
            for (; e2; ) {
              let h2 = e2.split(`
`, 1)[0], p2;
              if (u2 = h2, p2 = this.options.pedantic ? u2 = u2.replace(this.rules.other.listReplaceNesting, "  ") : u2.replace(this.rules.other.tabCharGlobal, "    "), i3.test(u2) || o3.test(u2) || s3.test(u2) || t3.test(u2) || n4.test(u2)) break;
              if (p2.search(this.rules.other.nonSpaceChar) >= d2 || !u2.trim()) a3 += `
` + p2.slice(d2);
              else {
                if (c2 || l2.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i3.test(l2) || o3.test(l2) || n4.test(l2)) break;
                a3 += `
` + u2;
              }
              c2 || u2.trim() || (c2 = true), r3 += h2 + `
`, e2 = e2.substring(h2.length + 1), l2 = p2.slice(d2);
            }
          }
          i2.loose || (s2 ? i2.loose = true : this.rules.other.doubleBlankLine.test(r3) && (s2 = true)), i2.items.push({ type: "list_item", raw: r3, task: !!this.options.gfm && this.rules.other.listIsTask.test(a3), loose: false, text: a3, tokens: [] }), i2.raw += r3;
        }
        let a2 = i2.items.at(-1);
        if (!a2) return;
        for (let e3 of (a2.raw = a2.raw.trimEnd(), a2.text = a2.text.trimEnd(), i2.raw = i2.raw.trimEnd(), i2.items)) {
          if (this.lexer.state.top = false, e3.tokens = this.lexer.blockTokens(e3.text, []), e3.task) {
            if (e3.text = e3.text.replace(this.rules.other.listReplaceTask, ""), e3.tokens[0]?.type === "text" || e3.tokens[0]?.type === "paragraph") {
              e3.tokens[0].raw = e3.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), e3.tokens[0].text = e3.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
              for (let e4 = this.lexer.inlineQueue.length - 1; e4 >= 0; e4--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[e4].src)) {
                this.lexer.inlineQueue[e4].src = this.lexer.inlineQueue[e4].src.replace(this.rules.other.listReplaceTask, "");
                break;
              }
            }
            let t3 = this.rules.other.listTaskCheckbox.exec(e3.raw);
            if (t3) {
              let n3 = { type: "checkbox", raw: t3[0] + " ", checked: "[ ]" !== t3[0] };
              e3.checked = n3.checked, i2.loose ? e3.tokens[0] && ["paragraph", "text"].includes(e3.tokens[0].type) && "tokens" in e3.tokens[0] && e3.tokens[0].tokens ? (e3.tokens[0].raw = n3.raw + e3.tokens[0].raw, e3.tokens[0].text = n3.raw + e3.tokens[0].text, e3.tokens[0].tokens.unshift(n3)) : e3.tokens.unshift({ type: "paragraph", raw: n3.raw, text: n3.raw, tokens: [n3] }) : e3.tokens.unshift(n3);
            }
          }
          if (!i2.loose) {
            let t3 = e3.tokens.filter((e4) => "space" === e4.type);
            i2.loose = t3.length > 0 && t3.some((e4) => this.rules.other.anyLine.test(e4.raw));
          }
        }
        if (i2.loose) for (let e3 of i2.items) for (let t3 of (e3.loose = true, e3.tokens)) "text" === t3.type && (t3.type = "paragraph");
        return i2;
      }
    }
    html(e2) {
      let t2 = this.rules.block.html.exec(e2);
      if (t2) return { type: "html", block: true, raw: t2[0], pre: "pre" === t2[1] || "script" === t2[1] || "style" === t2[1], text: t2[0] };
    }
    def(e2) {
      let t2 = this.rules.block.def.exec(e2);
      if (t2) {
        let e3 = t2[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n2 = t2[2] ? t2[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r2 = t2[3] ? t2[3].substring(1, t2[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t2[3];
        return { type: "def", tag: e3, raw: t2[0], href: n2, title: r2 };
      }
    }
    table(e2) {
      let t2 = this.rules.block.table.exec(e2);
      if (!t2 || !this.rules.other.tableDelimiter.test(t2[2])) return;
      let n2 = el(t2[1]), r2 = t2[2].replace(this.rules.other.tableAlignChars, "").split("|"), i2 = t2[3]?.trim() ? t2[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], o2 = { type: "table", raw: t2[0], header: [], align: [], rows: [] };
      if (n2.length === r2.length) {
        for (let e3 of r2) this.rules.other.tableAlignRight.test(e3) ? o2.align.push("right") : this.rules.other.tableAlignCenter.test(e3) ? o2.align.push("center") : this.rules.other.tableAlignLeft.test(e3) ? o2.align.push("left") : o2.align.push(null);
        for (let e3 = 0; e3 < n2.length; e3++) o2.header.push({ text: n2[e3], tokens: this.lexer.inline(n2[e3]), header: true, align: o2.align[e3] });
        for (let e3 of i2) o2.rows.push(el(e3, o2.header.length).map((e4, t3) => ({ text: e4, tokens: this.lexer.inline(e4), header: false, align: o2.align[t3] })));
        return o2;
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
          let t3 = eu(e3.slice(0, -1), "\\");
          if ((e3.length - t3.length) % 2 == 0) return;
        } else {
          let e4 = (function(e5, t3) {
            if (-1 === e5.indexOf(")")) return -1;
            let n3 = 0;
            for (let r3 = 0; r3 < e5.length; r3++) if ("\\" === e5[r3]) r3++;
            else if ("(" === e5[r3]) n3++;
            else if (e5[r3] === t3[1] && --n3 < 0) return r3;
            return n3 > 0 ? -2 : -1;
          })(t2[2], "()");
          if (-2 === e4) return;
          if (e4 > -1) {
            let n3 = (0 === t2[0].indexOf("!") ? 5 : 4) + t2[1].length + e4;
            t2[2] = t2[2].substring(0, e4), t2[0] = t2[0].substring(0, n3).trim(), t2[3] = "";
          }
        }
        let n2 = t2[2], r2 = "";
        if (this.options.pedantic) {
          let e4 = this.rules.other.pedanticHrefTitle.exec(n2);
          e4 && (n2 = e4[1], r2 = e4[3]);
        } else r2 = t2[3] ? t2[3].slice(1, -1) : "";
        return n2 = n2.trim(), this.rules.other.startAngleBracket.test(n2) && (n2 = this.options.pedantic && !this.rules.other.endAngleBracket.test(e3) ? n2.slice(1) : n2.slice(1, -1)), ec(t2, { href: n2 && n2.replace(this.rules.inline.anyPunctuation, "$1"), title: r2 && r2.replace(this.rules.inline.anyPunctuation, "$1") }, t2[0], this.lexer, this.rules);
      }
    }
    reflink(e2, t2) {
      let n2;
      if ((n2 = this.rules.inline.reflink.exec(e2)) || (n2 = this.rules.inline.nolink.exec(e2))) {
        let e3 = t2[(n2[2] || n2[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
        if (!e3) {
          let e4 = n2[0].charAt(0);
          return { type: "text", raw: e4, text: e4 };
        }
        return ec(n2, e3, n2[0], this.lexer, this.rules);
      }
    }
    emStrong(e2, t2, n2 = "") {
      let r2 = this.rules.inline.emStrongLDelim.exec(e2);
      if (!(!r2 || r2[3] && n2.match(this.rules.other.unicodeAlphaNumeric)) && (!(r2[1] || r2[2]) || !n2 || this.rules.inline.punctuation.exec(n2))) {
        let n3 = [...r2[0]].length - 1, i2, o2, s2 = n3, a2 = 0, l2 = "*" === r2[0][0] ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (l2.lastIndex = 0, t2 = t2.slice(-1 * e2.length + n3); null != (r2 = l2.exec(t2)); ) {
          if (!(i2 = r2[1] || r2[2] || r2[3] || r2[4] || r2[5] || r2[6])) continue;
          if (o2 = [...i2].length, r2[3] || r2[4]) {
            s2 += o2;
            continue;
          }
          if ((r2[5] || r2[6]) && n3 % 3 && !((n3 + o2) % 3)) {
            a2 += o2;
            continue;
          }
          if ((s2 -= o2) > 0) continue;
          o2 = Math.min(o2, o2 + s2 + a2);
          let t3 = [...r2[0]][0].length, l3 = e2.slice(0, n3 + r2.index + t3 + o2);
          if (Math.min(n3, o2) % 2) {
            let e3 = l3.slice(1, -1);
            return { type: "em", raw: l3, text: e3, tokens: this.lexer.inlineTokens(e3) };
          }
          let u2 = l3.slice(2, -2);
          return { type: "strong", raw: l3, text: u2, tokens: this.lexer.inlineTokens(u2) };
        }
      }
    }
    codespan(e2) {
      let t2 = this.rules.inline.code.exec(e2);
      if (t2) {
        let e3 = t2[2].replace(this.rules.other.newLineCharGlobal, " "), n2 = this.rules.other.nonSpaceChar.test(e3), r2 = this.rules.other.startingSpaceChar.test(e3) && this.rules.other.endingSpaceChar.test(e3);
        return n2 && r2 && (e3 = e3.substring(1, e3.length - 1)), { type: "codespan", raw: t2[0], text: e3 };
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
        let e3, n2;
        return n2 = "@" === t2[2] ? "mailto:" + (e3 = t2[1]) : e3 = t2[1], { type: "link", raw: t2[0], text: e3, href: n2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    url(e2) {
      let t2;
      if (t2 = this.rules.inline.url.exec(e2)) {
        let e3, n2;
        if ("@" === t2[2]) n2 = "mailto:" + (e3 = t2[0]);
        else {
          let r2;
          do
            r2 = t2[0], t2[0] = this.rules.inline._backpedal.exec(t2[0])?.[0] ?? "";
          while (r2 !== t2[0]);
          e3 = t2[0], n2 = "www." === t2[1] ? "http://" + t2[0] : t2[0];
        }
        return { type: "link", raw: t2[0], text: e3, href: n2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    inlineText(e2) {
      let t2 = this.rules.inline.text.exec(e2);
      if (t2) {
        let e3 = this.lexer.state.inRawBlock;
        return { type: "text", raw: t2[0], text: t2[0], escaped: e3 };
      }
    }
  }, eh = class e2 {
    tokens;
    options;
    state;
    inlineQueue;
    tokenizer;
    constructor(e3) {
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e3 || o, this.options.tokenizer = this.options.tokenizer || new ed(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, top: true };
      let t2 = { other: u, block: en.normal, inline: er.normal };
      this.options.pedantic ? (t2.block = en.pedantic, t2.inline = er.pedantic) : this.options.gfm && (t2.block = en.gfm, this.options.breaks ? t2.inline = er.breaks : t2.inline = er.gfm), this.tokenizer.rules = t2;
    }
    static get rules() {
      return { block: en, inline: er };
    }
    static lex(t2, n2) {
      return new e2(n2).lex(t2);
    }
    static lexInline(t2, n2) {
      return new e2(n2).inlineTokens(t2);
    }
    lex(e3) {
      e3 = e3.replace(u.carriageReturn, `
`), this.blockTokens(e3, this.tokens);
      for (let e4 = 0; e4 < this.inlineQueue.length; e4++) {
        let t2 = this.inlineQueue[e4];
        this.inlineTokens(t2.src, t2.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e3, t2 = [], n2 = false) {
      for (this.options.pedantic && (e3 = e3.replace(u.tabCharGlobal, "    ").replace(u.spaceLine, "")); e3; ) {
        let r2;
        if (this.options.extensions?.block?.some((n3) => !!(r2 = n3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(r2.raw.length), t2.push(r2), true))) continue;
        if (r2 = this.tokenizer.space(e3)) {
          e3 = e3.substring(r2.raw.length);
          let n3 = t2.at(-1);
          1 === r2.raw.length && void 0 !== n3 ? n3.raw += `
` : t2.push(r2);
          continue;
        }
        if (r2 = this.tokenizer.code(e3)) {
          e3 = e3.substring(r2.raw.length);
          let n3 = t2.at(-1);
          n3?.type === "paragraph" || n3?.type === "text" ? (n3.raw += (n3.raw.endsWith(`
`) ? "" : `
`) + r2.raw, n3.text += `
` + r2.text, this.inlineQueue.at(-1).src = n3.text) : t2.push(r2);
          continue;
        }
        if ((r2 = this.tokenizer.fences(e3)) || (r2 = this.tokenizer.heading(e3)) || (r2 = this.tokenizer.hr(e3)) || (r2 = this.tokenizer.blockquote(e3)) || (r2 = this.tokenizer.list(e3)) || (r2 = this.tokenizer.html(e3))) {
          e3 = e3.substring(r2.raw.length), t2.push(r2);
          continue;
        }
        if (r2 = this.tokenizer.def(e3)) {
          e3 = e3.substring(r2.raw.length);
          let n3 = t2.at(-1);
          n3?.type === "paragraph" || n3?.type === "text" ? (n3.raw += (n3.raw.endsWith(`
`) ? "" : `
`) + r2.raw, n3.text += `
` + r2.raw, this.inlineQueue.at(-1).src = n3.text) : this.tokens.links[r2.tag] || (this.tokens.links[r2.tag] = { href: r2.href, title: r2.title }, t2.push(r2));
          continue;
        }
        if ((r2 = this.tokenizer.table(e3)) || (r2 = this.tokenizer.lheading(e3))) {
          e3 = e3.substring(r2.raw.length), t2.push(r2);
          continue;
        }
        let i2 = e3;
        if (this.options.extensions?.startBlock) {
          let t3 = 1 / 0, n3 = e3.slice(1), r3;
          this.options.extensions.startBlock.forEach((e4) => {
            "number" == typeof (r3 = e4.call({ lexer: this }, n3)) && r3 >= 0 && (t3 = Math.min(t3, r3));
          }), t3 < 1 / 0 && t3 >= 0 && (i2 = e3.substring(0, t3 + 1));
        }
        if (this.state.top && (r2 = this.tokenizer.paragraph(i2))) {
          let o2 = t2.at(-1);
          n2 && o2?.type === "paragraph" ? (o2.raw += (o2.raw.endsWith(`
`) ? "" : `
`) + r2.raw, o2.text += `
` + r2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o2.text) : t2.push(r2), n2 = i2.length !== e3.length, e3 = e3.substring(r2.raw.length);
          continue;
        }
        if (r2 = this.tokenizer.text(e3)) {
          e3 = e3.substring(r2.raw.length);
          let n3 = t2.at(-1);
          n3?.type === "text" ? (n3.raw += (n3.raw.endsWith(`
`) ? "" : `
`) + r2.raw, n3.text += `
` + r2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n3.text) : t2.push(r2);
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
      let n2, r2 = e3, i2 = null;
      if (this.tokens.links) {
        let e4 = Object.keys(this.tokens.links);
        if (e4.length > 0) for (; null != (i2 = this.tokenizer.rules.inline.reflinkSearch.exec(r2)); ) e4.includes(i2[0].slice(i2[0].lastIndexOf("[") + 1, -1)) && (r2 = r2.slice(0, i2.index) + "[" + "a".repeat(i2[0].length - 2) + "]" + r2.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; null != (i2 = this.tokenizer.rules.inline.anyPunctuation.exec(r2)); ) r2 = r2.slice(0, i2.index) + "++" + r2.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; null != (i2 = this.tokenizer.rules.inline.blockSkip.exec(r2)); ) n2 = i2[2] ? i2[2].length : 0, r2 = r2.slice(0, i2.index + n2) + "[" + "a".repeat(i2[0].length - n2 - 2) + "]" + r2.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      r2 = this.options.hooks?.emStrongMask?.call({ lexer: this }, r2) ?? r2;
      let o2 = false, s2 = "";
      for (; e3; ) {
        let n3;
        if (o2 || (s2 = ""), o2 = false, this.options.extensions?.inline?.some((r3) => !!(n3 = r3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(n3.raw.length), t2.push(n3), true))) continue;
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
        if ((n3 = this.tokenizer.emStrong(e3, r2, s2)) || (n3 = this.tokenizer.codespan(e3)) || (n3 = this.tokenizer.br(e3)) || (n3 = this.tokenizer.del(e3)) || (n3 = this.tokenizer.autolink(e3)) || !this.state.inLink && (n3 = this.tokenizer.url(e3))) {
          e3 = e3.substring(n3.raw.length), t2.push(n3);
          continue;
        }
        let i3 = e3;
        if (this.options.extensions?.startInline) {
          let t3 = 1 / 0, n4 = e3.slice(1), r3;
          this.options.extensions.startInline.forEach((e4) => {
            "number" == typeof (r3 = e4.call({ lexer: this }, n4)) && r3 >= 0 && (t3 = Math.min(t3, r3));
          }), t3 < 1 / 0 && t3 >= 0 && (i3 = e3.substring(0, t3 + 1));
        }
        if (n3 = this.tokenizer.inlineText(i3)) {
          e3 = e3.substring(n3.raw.length), "_" !== n3.raw.slice(-1) && (s2 = n3.raw.slice(-1)), o2 = true;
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
  }, ep = class {
    options;
    parser;
    constructor(e2) {
      this.options = e2 || o;
    }
    space(e2) {
      return "";
    }
    code({ text: e2, lang: t2, escaped: n2 }) {
      let r2 = (t2 || "").match(u.notSpaceStart)?.[0], i2 = e2.replace(u.endingNewline, "") + `
`;
      return r2 ? '<pre><code class="language-' + es(r2) + '">' + (n2 ? i2 : es(i2, true)) + `</code></pre>
` : "<pre><code>" + (n2 ? i2 : es(i2, true)) + `</code></pre>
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
      let t2 = e2.ordered, n2 = e2.start, r2 = "";
      for (let t3 = 0; t3 < e2.items.length; t3++) {
        let n3 = e2.items[t3];
        r2 += this.listitem(n3);
      }
      let i2 = t2 ? "ol" : "ul";
      return "<" + i2 + (t2 && 1 !== n2 ? ' start="' + n2 + '"' : "") + `>
` + r2 + "</" + i2 + `>
`;
    }
    listitem(e2) {
      return `<li>${this.parser.parse(e2.tokens)}</li>
`;
    }
    checkbox({ checked: e2 }) {
      return "<input " + (e2 ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
    }
    paragraph({ tokens: e2 }) {
      return `<p>${this.parser.parseInline(e2)}</p>
`;
    }
    table(e2) {
      let t2 = "", n2 = "";
      for (let t3 = 0; t3 < e2.header.length; t3++) n2 += this.tablecell(e2.header[t3]);
      t2 += this.tablerow({ text: n2 });
      let r2 = "";
      for (let t3 = 0; t3 < e2.rows.length; t3++) {
        let i2 = e2.rows[t3];
        n2 = "";
        for (let e3 = 0; e3 < i2.length; e3++) n2 += this.tablecell(i2[e3]);
        r2 += this.tablerow({ text: n2 });
      }
      return r2 && (r2 = `<tbody>${r2}</tbody>`), `<table>
<thead>
` + t2 + `</thead>
` + r2 + `</table>
`;
    }
    tablerow({ text: e2 }) {
      return `<tr>
${e2}</tr>
`;
    }
    tablecell(e2) {
      let t2 = this.parser.parseInline(e2.tokens), n2 = e2.header ? "th" : "td";
      return (e2.align ? `<${n2} align="${e2.align}">` : `<${n2}>`) + t2 + `</${n2}>
`;
    }
    strong({ tokens: e2 }) {
      return `<strong>${this.parser.parseInline(e2)}</strong>`;
    }
    em({ tokens: e2 }) {
      return `<em>${this.parser.parseInline(e2)}</em>`;
    }
    codespan({ text: e2 }) {
      return `<code>${es(e2, true)}</code>`;
    }
    br(e2) {
      return "<br>";
    }
    del({ tokens: e2 }) {
      return `<del>${this.parser.parseInline(e2)}</del>`;
    }
    link({ href: e2, title: t2, tokens: n2 }) {
      let r2 = this.parser.parseInline(n2), i2 = ea(e2);
      if (null === i2) return r2;
      let o2 = '<a href="' + (e2 = i2) + '"';
      return t2 && (o2 += ' title="' + es(t2) + '"'), o2 += ">" + r2 + "</a>";
    }
    image({ href: e2, title: t2, text: n2, tokens: r2 }) {
      r2 && (n2 = this.parser.parseInline(r2, this.parser.textRenderer));
      let i2 = ea(e2);
      if (null === i2) return es(n2);
      e2 = i2;
      let o2 = `<img src="${e2}" alt="${n2}"`;
      return t2 && (o2 += ` title="${es(t2)}"`), o2 += ">";
    }
    text(e2) {
      return "tokens" in e2 && e2.tokens ? this.parser.parseInline(e2.tokens) : "escaped" in e2 && e2.escaped ? e2.text : es(e2.text);
    }
  }, ef = class {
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
    checkbox({ raw: e2 }) {
      return e2;
    }
  }, em = class e2 {
    options;
    renderer;
    textRenderer;
    constructor(e3) {
      this.options = e3 || o, this.options.renderer = this.options.renderer || new ep(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new ef();
    }
    static parse(t2, n2) {
      return new e2(n2).parse(t2);
    }
    static parseInline(t2, n2) {
      return new e2(n2).parseInline(t2);
    }
    parse(e3) {
      let t2 = "";
      for (let n2 = 0; n2 < e3.length; n2++) {
        let r2 = e3[n2];
        if (this.options.extensions?.renderers?.[r2.type]) {
          let e4 = this.options.extensions.renderers[r2.type].call({ parser: this }, r2);
          if (false !== e4 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(r2.type)) {
            t2 += e4 || "";
            continue;
          }
        }
        switch (r2.type) {
          case "space":
            t2 += this.renderer.space(r2);
            break;
          case "hr":
            t2 += this.renderer.hr(r2);
            break;
          case "heading":
            t2 += this.renderer.heading(r2);
            break;
          case "code":
            t2 += this.renderer.code(r2);
            break;
          case "table":
            t2 += this.renderer.table(r2);
            break;
          case "blockquote":
            t2 += this.renderer.blockquote(r2);
            break;
          case "list":
            t2 += this.renderer.list(r2);
            break;
          case "checkbox":
            t2 += this.renderer.checkbox(r2);
            break;
          case "html":
            t2 += this.renderer.html(r2);
            break;
          case "def":
            t2 += this.renderer.def(r2);
            break;
          case "paragraph":
            t2 += this.renderer.paragraph(r2);
            break;
          case "text":
            t2 += this.renderer.text(r2);
            break;
          default: {
            let e4 = 'Token with "' + r2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return t2;
    }
    parseInline(e3, t2 = this.renderer) {
      let n2 = "";
      for (let r2 = 0; r2 < e3.length; r2++) {
        let i2 = e3[r2];
        if (this.options.extensions?.renderers?.[i2.type]) {
          let e4 = this.options.extensions.renderers[i2.type].call({ parser: this }, i2);
          if (false !== e4 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(i2.type)) {
            n2 += e4 || "";
            continue;
          }
        }
        switch (i2.type) {
          case "escape":
          case "text":
            n2 += t2.text(i2);
            break;
          case "html":
            n2 += t2.html(i2);
            break;
          case "link":
            n2 += t2.link(i2);
            break;
          case "image":
            n2 += t2.image(i2);
            break;
          case "checkbox":
            n2 += t2.checkbox(i2);
            break;
          case "strong":
            n2 += t2.strong(i2);
            break;
          case "em":
            n2 += t2.em(i2);
            break;
          case "codespan":
            n2 += t2.codespan(i2);
            break;
          case "br":
            n2 += t2.br(i2);
            break;
          case "del":
            n2 += t2.del(i2);
            break;
          default: {
            let e4 = 'Token with "' + i2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return n2;
    }
  }, eg = class {
    options;
    block;
    constructor(e2) {
      this.options = e2 || o;
    }
    static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
    static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e2) {
      return e2;
    }
    postprocess(e2) {
      return e2;
    }
    processAllTokens(e2) {
      return e2;
    }
    emStrongMask(e2) {
      return e2;
    }
    provideLexer() {
      return this.block ? eh.lex : eh.lexInline;
    }
    provideParser() {
      return this.block ? em.parse : em.parseInline;
    }
  }, ev = new class {
    defaults = i();
    options = this.setOptions;
    parse = this.parseMarkdown(true);
    parseInline = this.parseMarkdown(false);
    Parser = em;
    Renderer = ep;
    TextRenderer = ef;
    Lexer = eh;
    Tokenizer = ed;
    Hooks = eg;
    constructor(...e2) {
      this.use(...e2);
    }
    walkTokens(e2, t2) {
      let n2 = [];
      for (let r2 of e2) switch (n2 = n2.concat(t2.call(this, r2)), r2.type) {
        case "table":
          for (let e3 of r2.header) n2 = n2.concat(this.walkTokens(e3.tokens, t2));
          for (let e3 of r2.rows) for (let r3 of e3) n2 = n2.concat(this.walkTokens(r3.tokens, t2));
          break;
        case "list":
          n2 = n2.concat(this.walkTokens(r2.items, t2));
          break;
        default: {
          let e3 = r2;
          this.defaults.extensions?.childTokens?.[e3.type] ? this.defaults.extensions.childTokens[e3.type].forEach((r3) => {
            let i2 = e3[r3].flat(1 / 0);
            n2 = n2.concat(this.walkTokens(i2, t2));
          }) : e3.tokens && (n2 = n2.concat(this.walkTokens(e3.tokens, t2)));
        }
      }
      return n2;
    }
    use(...e2) {
      let t2 = this.defaults.extensions || { renderers: {}, childTokens: {} };
      return e2.forEach((e3) => {
        let n2 = { ...e3 };
        if (n2.async = this.defaults.async || n2.async || false, e3.extensions && (e3.extensions.forEach((e4) => {
          if (!e4.name) throw Error("extension name required");
          if ("renderer" in e4) {
            let n3 = t2.renderers[e4.name];
            n3 ? t2.renderers[e4.name] = function(...t3) {
              let r2 = e4.renderer.apply(this, t3);
              return false === r2 && (r2 = n3.apply(this, t3)), r2;
            } : t2.renderers[e4.name] = e4.renderer;
          }
          if ("tokenizer" in e4) {
            if (!e4.level || "block" !== e4.level && "inline" !== e4.level) throw Error("extension level must be 'block' or 'inline'");
            let n3 = t2[e4.level];
            n3 ? n3.unshift(e4.tokenizer) : t2[e4.level] = [e4.tokenizer], e4.start && ("block" === e4.level ? t2.startBlock ? t2.startBlock.push(e4.start) : t2.startBlock = [e4.start] : "inline" === e4.level && (t2.startInline ? t2.startInline.push(e4.start) : t2.startInline = [e4.start]));
          }
          "childTokens" in e4 && e4.childTokens && (t2.childTokens[e4.name] = e4.childTokens);
        }), n2.extensions = t2), e3.renderer) {
          let t3 = this.defaults.renderer || new ep(this.defaults);
          for (let n3 in e3.renderer) {
            if (!(n3 in t3)) throw Error(`renderer '${n3}' does not exist`);
            if (["options", "parser"].includes(n3)) continue;
            let r2 = e3.renderer[n3], i2 = t3[n3];
            t3[n3] = (...e4) => {
              let n4 = r2.apply(t3, e4);
              return false === n4 && (n4 = i2.apply(t3, e4)), n4 || "";
            };
          }
          n2.renderer = t3;
        }
        if (e3.tokenizer) {
          let t3 = this.defaults.tokenizer || new ed(this.defaults);
          for (let n3 in e3.tokenizer) {
            if (!(n3 in t3)) throw Error(`tokenizer '${n3}' does not exist`);
            if (["options", "rules", "lexer"].includes(n3)) continue;
            let r2 = e3.tokenizer[n3], i2 = t3[n3];
            t3[n3] = (...e4) => {
              let n4 = r2.apply(t3, e4);
              return false === n4 && (n4 = i2.apply(t3, e4)), n4;
            };
          }
          n2.tokenizer = t3;
        }
        if (e3.hooks) {
          let t3 = this.defaults.hooks || new eg();
          for (let n3 in e3.hooks) {
            if (!(n3 in t3)) throw Error(`hook '${n3}' does not exist`);
            if (["options", "block"].includes(n3)) continue;
            let r2 = e3.hooks[n3], i2 = t3[n3];
            eg.passThroughHooks.has(n3) ? t3[n3] = (e4) => {
              if (this.defaults.async && eg.passThroughHooksRespectAsync.has(n3)) return (async () => {
                let n4 = await r2.call(t3, e4);
                return i2.call(t3, n4);
              })();
              let o2 = r2.call(t3, e4);
              return i2.call(t3, o2);
            } : t3[n3] = (...e4) => {
              if (this.defaults.async) return (async () => {
                let n5 = await r2.apply(t3, e4);
                return false === n5 && (n5 = await i2.apply(t3, e4)), n5;
              })();
              let n4 = r2.apply(t3, e4);
              return false === n4 && (n4 = i2.apply(t3, e4)), n4;
            };
          }
          n2.hooks = t3;
        }
        if (e3.walkTokens) {
          let t3 = this.defaults.walkTokens, r2 = e3.walkTokens;
          n2.walkTokens = function(e4) {
            let n3 = [];
            return n3.push(r2.call(this, e4)), t3 && (n3 = n3.concat(t3.call(this, e4))), n3;
          };
        }
        this.defaults = { ...this.defaults, ...n2 };
      }), this;
    }
    setOptions(e2) {
      return this.defaults = { ...this.defaults, ...e2 }, this;
    }
    lexer(e2, t2) {
      return eh.lex(e2, t2 ?? this.defaults);
    }
    parser(e2, t2) {
      return em.parse(e2, t2 ?? this.defaults);
    }
    parseMarkdown(e2) {
      return (t2, n2) => {
        let r2 = { ...n2 }, i2 = { ...this.defaults, ...r2 }, o2 = this.onError(!!i2.silent, !!i2.async);
        if (true === this.defaults.async && false === r2.async) return o2(Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof t2 > "u" || null === t2) return o2(Error("marked(): input parameter is undefined or null"));
        if ("string" != typeof t2) return o2(Error("marked(): input parameter is of type " + Object.prototype.toString.call(t2) + ", string expected"));
        if (i2.hooks && (i2.hooks.options = i2, i2.hooks.block = e2), i2.async) return (async () => {
          let n3 = i2.hooks ? await i2.hooks.preprocess(t2) : t2, r3 = await (i2.hooks ? await i2.hooks.provideLexer() : e2 ? eh.lex : eh.lexInline)(n3, i2), o3 = i2.hooks ? await i2.hooks.processAllTokens(r3) : r3;
          i2.walkTokens && await Promise.all(this.walkTokens(o3, i2.walkTokens));
          let s2 = await (i2.hooks ? await i2.hooks.provideParser() : e2 ? em.parse : em.parseInline)(o3, i2);
          return i2.hooks ? await i2.hooks.postprocess(s2) : s2;
        })().catch(o2);
        try {
          i2.hooks && (t2 = i2.hooks.preprocess(t2));
          let n3 = (i2.hooks ? i2.hooks.provideLexer() : e2 ? eh.lex : eh.lexInline)(t2, i2);
          i2.hooks && (n3 = i2.hooks.processAllTokens(n3)), i2.walkTokens && this.walkTokens(n3, i2.walkTokens);
          let r3 = (i2.hooks ? i2.hooks.provideParser() : e2 ? em.parse : em.parseInline)(n3, i2);
          return i2.hooks && (r3 = i2.hooks.postprocess(r3)), r3;
        } catch (e3) {
          return o2(e3);
        }
      };
    }
    onError(e2, t2) {
      return (n2) => {
        if (n2.message += `
Please report this to https://github.com/markedjs/marked.`, e2) {
          let e3 = "<p>An error occurred:</p><pre>" + es(n2.message + "", true) + "</pre>";
          return t2 ? Promise.resolve(e3) : e3;
        }
        if (t2) return Promise.reject(n2);
        throw n2;
      };
    }
  }();
  function ey(e2, t2) {
    return ev.parse(e2, t2);
  }
  function eD(e2, t2) {
    let n2 = t2.split("\n").flatMap((e3) => [e3, ""]).map((t3) => `${e2}${t3}`).join("\n");
    return n2.slice(0, n2.length - 1);
  }
  function eb(e2) {
    let t2 = (e2.raw || e2.text || "").match(/^(\s*)[-+*]\s+\[([ xX])\]\s+/);
    return t2 ? { isTask: true, checked: "x" === t2[2].toLowerCase(), indentLevel: t2[1].length } : { isTask: false, indentLevel: 0 };
  }
  function ew(e2, t2) {
    return "string" != typeof e2 ? "json" : t2;
  }
  ey.options = ey.setOptions = function(e2) {
    return ev.setOptions(e2), ey.defaults = ev.defaults, o = ey.defaults, ey;
  }, ey.getDefaults = i, ey.defaults = o, ey.use = function(...e2) {
    return ev.use(...e2), ey.defaults = ev.defaults, o = ey.defaults, ey;
  }, ey.walkTokens = function(e2, t2) {
    return ev.walkTokens(e2, t2);
  }, ey.parseInline = ev.parseInline, ey.Parser = em, ey.parser = em.parse, ey.Renderer = ep, ey.TextRenderer = ef, ey.Lexer = eh, ey.lexer = eh.lex, ey.Tokenizer = ed, ey.Hooks = eg, ey.parse = ey, ey.options, ey.setOptions, ey.use, ey.walkTokens, ey.parseInline, em.parse, eh.lex;
  var ex = class {
    constructor(e2) {
      var t2, n2, i2, o2, s2;
      this.baseExtensions = [], this.extensions = [], this.lastParseResult = null, this.markedInstance = null != (t2 = null == e2 ? void 0 : e2.marked) ? t2 : ey, this.lexer = new this.markedInstance.Lexer(), this.indentStyle = null != (i2 = null == (n2 = null == e2 ? void 0 : e2.indentation) ? void 0 : n2.style) ? i2 : "space", this.indentSize = null != (s2 = null == (o2 = null == e2 ? void 0 : e2.indentation) ? void 0 : o2.size) ? s2 : 2, this.baseExtensions = (null == e2 ? void 0 : e2.extensions) || [], (null == e2 ? void 0 : e2.markedOptions) && "function" == typeof this.markedInstance.setOptions && this.markedInstance.setOptions(e2.markedOptions), this.registry = /* @__PURE__ */ new Map(), this.nodeTypeRegistry = /* @__PURE__ */ new Map(), (null == e2 ? void 0 : e2.extensions) && (this.baseExtensions = e2.extensions, (0, r.tp)(e2.extensions).forEach((e3) => this.registerExtension(e3, false))), this.lexer = new this.markedInstance.Lexer();
    }
    get instance() {
      return this.markedInstance;
    }
    get indentCharacter() {
      return "space" === this.indentStyle ? " " : "	";
    }
    get indentString() {
      return this.indentCharacter.repeat(this.indentSize);
    }
    hasMarked() {
      return !!this.markedInstance;
    }
    registerExtension(e2, t2 = true) {
      var n2, i2;
      this.extensions.push(e2);
      let o2 = e2.name, s2 = (0, r.iI)(e2, "markdownTokenName") || o2, a2 = (0, r.iI)(e2, "parseMarkdown"), l2 = (0, r.iI)(e2, "renderMarkdown"), u2 = (0, r.iI)(e2, "markdownTokenizer"), c2 = null != (n2 = (0, r.iI)(e2, "markdownOptions")) ? n2 : null, d2 = { tokenName: s2, nodeName: o2, parseMarkdown: a2, renderMarkdown: l2, isIndenting: null != (i2 = null == c2 ? void 0 : c2.indentsContent) && i2, tokenizer: u2 };
      if (s2 && a2) {
        let e3 = this.registry.get(s2) || [];
        e3.push(d2), this.registry.set(s2, e3);
      }
      if (l2) {
        let e3 = this.nodeTypeRegistry.get(o2) || [];
        e3.push(d2), this.nodeTypeRegistry.set(o2, e3);
      }
      u2 && this.hasMarked() && (this.registerTokenizer(u2), t2 && (this.lexer = new this.markedInstance.Lexer()));
    }
    registerTokenizer(e2) {
      let t2;
      if (!this.hasMarked()) return;
      let { name: n2, start: r2, level: i2 = "inline", tokenize: o2 } = e2, s2 = { inlineTokens: (e3) => this.lexer.inlineTokens(e3), blockTokens: (e3) => this.lexer.blockTokens(e3) };
      this.markedInstance.use({ extensions: [{ name: n2, level: i2, start: r2 ? "function" == typeof r2 ? r2 : (e3) => e3.indexOf(r2) : (e3) => {
        let t3 = o2(e3, [], s2);
        return t3 && t3.raw ? e3.indexOf(t3.raw) : -1;
      }, tokenizer: (e3, t3) => {
        let r3 = o2(e3, t3, s2);
        if (r3 && r3.type) return { ...r3, type: r3.type || n2, raw: r3.raw || "", tokens: r3.tokens || [] };
      }, childTokens: [] }] });
    }
    getHandlersForToken(e2) {
      try {
        return this.registry.get(e2) || [];
      } catch {
        return [];
      }
    }
    getHandlerForToken(e2) {
      let t2 = this.getHandlersForToken(e2);
      if (t2.length > 0) return t2[0];
      let n2 = this.getHandlersForNodeType(e2);
      return n2.length > 0 ? n2[0] : void 0;
    }
    getHandlersForNodeType(e2) {
      try {
        return this.nodeTypeRegistry.get(e2) || [];
      } catch {
        return [];
      }
    }
    serialize(e2) {
      return e2 ? (Array.isArray(e2), this.renderNodes(e2, e2)) : "";
    }
    parse(e2) {
      if (!this.hasMarked()) throw Error("No marked instance available for parsing");
      let t2 = this.markedInstance.lexer(e2);
      return { type: "doc", content: this.parseTokens(t2) };
    }
    parseTokens(e2) {
      return e2.map((e3) => this.parseToken(e3)).filter((e3) => null !== e3).flatMap((e3) => Array.isArray(e3) ? e3 : [e3]);
    }
    parseToken(e2) {
      if (!e2.type) return null;
      if ("list" === e2.type) return this.parseListToken(e2);
      let t2 = this.getHandlersForToken(e2.type), n2 = this.createParseHelpers();
      if (t2.find((t3) => {
        if (!t3.parseMarkdown) return false;
        let r2 = t3.parseMarkdown(e2, n2), i2 = this.normalizeParseResult(r2);
        return !(!i2 || Array.isArray(i2) && !(i2.length > 0)) && (this.lastParseResult = i2, true);
      }) && this.lastParseResult) {
        let e3 = this.lastParseResult;
        return this.lastParseResult = null, e3;
      }
      return this.parseFallbackToken(e2);
    }
    parseListToken(e2) {
      if (!e2.items || 0 === e2.items.length) return this.parseTokenWithHandlers(e2);
      let t2 = e2.items.some((e3) => eb(e3).isTask), n2 = e2.items.some((e3) => !eb(e3).isTask);
      if (!t2 || !n2 || 0 === this.getHandlersForToken("taskList").length) return this.parseTokenWithHandlers(e2);
      let r2 = [], i2 = [], o2 = null;
      for (let t3 = 0; t3 < e2.items.length; t3 += 1) {
        let n3 = e2.items[t3], { isTask: s3, checked: a2, indentLevel: l2 } = eb(n3), u2 = n3;
        if (s3) {
          let e3 = (n3.raw || n3.text || "").split("\n"), t4 = e3[0].match(/^\s*[-+*]\s+\[([ xX])\]\s+(.*)$/), r3 = t4 ? t4[2] : "", i3 = [];
          if (e3.length > 1 && e3.slice(1).join("\n").trim()) {
            let t5 = e3.slice(1), n4 = t5.filter((e4) => e4.trim());
            if (n4.length > 0) {
              let e4 = Math.min(...n4.map((e5) => e5.length - e5.trimStart().length)), r4 = t5.map((t6) => t6.trim() ? t6.slice(e4) : "").join("\n").trim();
              r4 && (i3 = this.markedInstance.lexer(`${r4}
`));
            }
          }
          u2 = { type: "taskItem", raw: "", mainContent: r3, indentLevel: l2, checked: null != a2 && a2, text: r3, tokens: this.lexer.inlineTokens(r3), nestedTokens: i3 };
        }
        let c2 = s3 ? "taskList" : "list";
        o2 !== c2 ? (i2.length > 0 && r2.push({ type: o2, items: i2 }), i2 = [u2], o2 = c2) : i2.push(u2);
      }
      i2.length > 0 && r2.push({ type: o2, items: i2 });
      let s2 = [];
      for (let t3 = 0; t3 < r2.length; t3 += 1) {
        let n3 = r2[t3], i3 = { ...e2, type: n3.type, items: n3.items }, o3 = this.parseToken(i3);
        o3 && (Array.isArray(o3) ? s2.push(...o3) : s2.push(o3));
      }
      return s2.length > 0 ? s2 : null;
    }
    parseTokenWithHandlers(e2) {
      if (!e2.type) return null;
      let t2 = this.getHandlersForToken(e2.type), n2 = this.createParseHelpers();
      if (t2.find((t3) => {
        if (!t3.parseMarkdown) return false;
        let r2 = t3.parseMarkdown(e2, n2), i2 = this.normalizeParseResult(r2);
        return !(!i2 || Array.isArray(i2) && !(i2.length > 0)) && (this.lastParseResult = i2, true);
      }) && this.lastParseResult) {
        let e3 = this.lastParseResult;
        return this.lastParseResult = null, e3;
      }
      return this.parseFallbackToken(e2);
    }
    createParseHelpers() {
      return { parseInline: (e2) => this.parseInlineTokens(e2), parseChildren: (e2) => this.parseTokens(e2), createTextNode: (e2, t2) => ({ type: "text", text: e2, marks: t2 || void 0 }), createNode: (e2, t2, n2) => {
        let r2 = { type: e2, attrs: t2 || void 0, content: n2 || void 0 };
        return t2 && 0 !== Object.keys(t2).length || delete r2.attrs, r2;
      }, applyMark: (e2, t2, n2) => ({ mark: e2, content: t2, attrs: n2 && Object.keys(n2).length > 0 ? n2 : void 0 }) };
    }
    escapeRegex(e2) {
      return e2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    parseInlineTokens(e2) {
      var t2, n2, r2, i2;
      let o2 = [];
      for (let s2 = 0; s2 < e2.length; s2 += 1) {
        let a2 = e2[s2];
        if ("text" === a2.type) o2.push({ type: "text", text: a2.text || "" });
        else if ("html" === a2.type) {
          let l2 = (null != (n2 = null != (t2 = a2.raw) ? t2 : a2.text) ? n2 : "").toString(), u2 = /^<\/[\s]*[\w-]+/i.test(l2), c2 = l2.match(/^<[\s]*([\w-]+)(\s|>|\/|$)/i);
          if (!u2 && c2 && !/\/>$/.test(l2)) {
            let t3 = c2[1], n3 = this.escapeRegex(t3), a3 = RegExp(`^<\\/\\s*${n3}\\b`, "i"), u3 = -1, d3 = [l2];
            for (let t4 = s2 + 1; t4 < e2.length; t4 += 1) {
              let n4 = e2[t4], o3 = (null != (i2 = null != (r2 = n4.raw) ? r2 : n4.text) ? i2 : "").toString();
              if (d3.push(o3), "html" === n4.type && a3.test(o3)) {
                u3 = t4;
                break;
              }
            }
            if (-1 !== u3) {
              let e3 = d3.join(""), t4 = { type: "html", raw: e3, text: e3, block: false }, n4 = this.parseHTMLToken(t4);
              if (n4) {
                let e4 = this.normalizeParseResult(n4);
                Array.isArray(e4) ? o2.push(...e4) : e4 && o2.push(e4);
              }
              s2 = u3;
              continue;
            }
          }
          let d2 = this.parseHTMLToken(a2);
          if (d2) {
            let e3 = this.normalizeParseResult(d2);
            Array.isArray(e3) ? o2.push(...e3) : e3 && o2.push(e3);
          }
        } else if (a2.type) {
          let e3 = this.getHandlerForToken(a2.type);
          if (e3 && e3.parseMarkdown) {
            let t3 = this.createParseHelpers(), n3 = e3.parseMarkdown(a2, t3);
            if (this.isMarkResult(n3)) {
              let e4 = this.applyMarkToContent(n3.mark, n3.content, n3.attrs);
              o2.push(...e4);
            } else {
              let e4 = this.normalizeParseResult(n3);
              Array.isArray(e4) ? o2.push(...e4) : e4 && o2.push(e4);
            }
          } else a2.tokens && o2.push(...this.parseInlineTokens(a2.tokens));
        }
      }
      return o2;
    }
    applyMarkToContent(e2, t2, n2) {
      return t2.map((t3) => {
        if ("text" === t3.type) {
          let r2 = t3.marks || [], i2 = n2 ? { type: e2, attrs: n2 } : { type: e2 };
          return { ...t3, marks: [...r2, i2] };
        }
        return { ...t3, content: t3.content ? this.applyMarkToContent(e2, t3.content, n2) : void 0 };
      });
    }
    isMarkResult(e2) {
      return e2 && "object" == typeof e2 && "mark" in e2;
    }
    normalizeParseResult(e2) {
      return e2 ? this.isMarkResult(e2) ? e2.content : e2 : null;
    }
    parseFallbackToken(e2) {
      switch (e2.type) {
        case "paragraph":
          return { type: "paragraph", content: e2.tokens ? this.parseInlineTokens(e2.tokens) : [] };
        case "heading":
          return { type: "heading", attrs: { level: e2.depth || 1 }, content: e2.tokens ? this.parseInlineTokens(e2.tokens) : [] };
        case "text":
          return { type: "text", text: e2.text || "" };
        case "html":
          return this.parseHTMLToken(e2);
        case "space":
          return null;
        default:
          if (e2.tokens) return this.parseTokens(e2.tokens);
          return null;
      }
    }
    parseHTMLToken(e2) {
      let t2 = e2.text || e2.raw || "";
      if (!t2.trim()) return null;
      if ("undefined" == typeof window) return e2.block ? { type: "paragraph", content: [{ type: "text", text: t2 }] } : { type: "text", text: t2 };
      try {
        let n2 = (0, r.yQ)(t2, this.baseExtensions);
        if ("doc" === n2.type && n2.content) {
          if (e2.block) return n2.content;
          if (1 === n2.content.length && "paragraph" === n2.content[0].type && n2.content[0].content) return n2.content[0].content;
          return n2.content;
        }
        return n2;
      } catch (e3) {
        throw Error(`Failed to parse HTML in markdown: ${e3}`);
      }
    }
    renderNodeToMarkdown(e2, t2, n2 = 0, r2 = 0) {
      var i2;
      if ("text" === e2.type) return e2.text || "";
      if (!e2.type) return "";
      let o2 = this.getHandlerForToken(e2.type);
      if (!o2) return "";
      let s2 = { index: n2, level: r2, parentType: null == t2 ? void 0 : t2.type, meta: { parentAttrs: null == t2 ? void 0 : t2.attrs } };
      return (null == (i2 = o2.renderMarkdown) ? void 0 : i2.call(o2, e2, { renderChildren: (t3, i3) => {
        let s3 = o2.isIndenting ? r2 + 1 : r2;
        return !Array.isArray(t3) && t3.content ? this.renderNodes(t3.content, e2, i3 || "", n2, s3) : this.renderNodes(t3, e2, i3 || "", n2, s3);
      }, indent: (e3) => this.indentString + e3, wrapInBlock: eD }, s2)) || "";
    }
    renderNodes(e2, t2, n2 = "", r2 = 0, i2 = 0) {
      return Array.isArray(e2) ? this.renderNodesWithMarkBoundaries(e2, t2, n2, i2) : e2.type ? this.renderNodeToMarkdown(e2, t2, r2, i2) : "";
    }
    renderNodesWithMarkBoundaries(e2, t2, n2 = "", r2 = 0) {
      let i2 = [], o2 = /* @__PURE__ */ new Map();
      return e2.forEach((n3, s2) => {
        let a2 = s2 < e2.length - 1 ? e2[s2 + 1] : null;
        if (n3.type) if ("text" === n3.type) {
          let e3 = n3.text || "", t3 = new Map((n3.marks || []).map((e4) => [e4.type, e4])), r3 = (function(e4, t4) {
            let n4 = [];
            return Array.from(t4.entries()).forEach(([t5, r4]) => {
              e4.has(t5) || n4.push({ type: t5, mark: r4 });
            }), n4;
          })(o2, t3), s3 = (function(e4, t4) {
            let n4 = [];
            return Array.from(e4.keys()).forEach((e5) => {
              t4 && t4.marks && t4.marks.map((e6) => e6.type).includes(e5) || n4.push(e5);
            }), n4;
          })(t3, a2), l3 = "";
          if (s3.length > 0) {
            let t4 = e3.match(/(\s+)$/);
            t4 && (l3 = t4[1], e3 = e3.slice(0, -l3.length));
          }
          s3.forEach((n4) => {
            let r4 = t3.get(n4), i3 = this.getMarkClosing(n4, r4);
            i3 && (e3 += i3), o2.has(n4) && o2.delete(n4);
          });
          let u3 = "";
          if (r3.length > 0) {
            let t4 = e3.match(/^(\s+)/);
            t4 && (u3 = t4[1], e3 = e3.slice(u3.length));
          }
          r3.forEach(({ type: t4, mark: n4 }) => {
            let r4 = this.getMarkOpening(t4, n4);
            r4 && (e3 = r4 + e3), s3.includes(t4) || o2.set(t4, n4);
          }), e3 = u3 + e3;
          let c2 = (function(e4, t4, n4, r4) {
            let i3 = !n4, o3 = n4 && "text" === n4.type && (!n4.marks || 0 === n4.marks.length), s4 = n4 && "text" === n4.type && n4.marks && !r4(t4, new Map(n4.marks.map((e5) => [e5.type, e5]))), a3 = [];
            if (i3 || o3 || s4) if (n4 && "text" === n4.type && n4.marks) {
              let t5 = new Map(n4.marks.map((e5) => [e5.type, e5]));
              Array.from(e4.keys()).forEach((e5) => {
                t5.has(e5) || a3.push(e5);
              });
            } else (i3 || o3) && a3.push(...Array.from(e4.keys()));
            return a3;
          })(o2, t3, a2, this.markSetsEqual.bind(this)), d2 = "";
          if (c2.length > 0) {
            let t4 = e3.match(/(\s+)$/);
            t4 && (d2 = t4[1], e3 = e3.slice(0, -d2.length));
          }
          c2.forEach((t4) => {
            let n4 = o2.get(t4), r4 = this.getMarkClosing(t4, n4);
            r4 && (e3 += r4), o2.delete(t4);
          }), e3 += d2, e3 += l3, i2.push(e3);
        } else {
          var l2, u2;
          let e3, a3, c2 = new Map(o2), d2 = (l2 = this.getMarkClosing.bind(this), e3 = "", Array.from(o2.keys()).reverse().forEach((t3) => {
            let n4 = o2.get(t3), r3 = l2(t3, n4);
            r3 && (e3 = r3 + e3);
          }), o2.clear(), e3), h2 = this.renderNodeToMarkdown(n3, t2, s2, r2), p2 = "hardBreak" === n3.type ? "" : (u2 = this.getMarkOpening.bind(this), a3 = "", Array.from(c2.entries()).forEach(([e4, t3]) => {
            let n4 = u2(e4, t3);
            n4 && (a3 += n4), o2.set(e4, t3);
          }), a3);
          i2.push(d2 + h2 + p2);
        }
      }), i2.join(n2);
    }
    getMarkOpening(e2, t2) {
      let n2 = this.getHandlersForNodeType(e2), r2 = n2.length > 0 ? n2[0] : void 0;
      if (!r2 || !r2.renderMarkdown) return "";
      let i2 = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001", o2 = { type: e2, attrs: t2.attrs || {}, content: [{ type: "text", text: i2 }] };
      try {
        let e3 = r2.renderMarkdown(o2, { renderChildren: () => i2, indent: (e4) => e4, wrapInBlock: (e4, t4) => e4 + t4 }, { index: 0, level: 0, parentType: "text", meta: {} }), t3 = e3.indexOf(i2);
        return t3 >= 0 ? e3.substring(0, t3) : "";
      } catch (t3) {
        throw Error(`Failed to get mark opening for ${e2}: ${t3}`);
      }
    }
    getMarkClosing(e2, t2) {
      let n2 = this.getHandlersForNodeType(e2), r2 = n2.length > 0 ? n2[0] : void 0;
      if (!r2 || !r2.renderMarkdown) return "";
      let i2 = "\uE000__TIPTAP_MARKDOWN_PLACEHOLDER__\uE001", o2 = { type: e2, attrs: t2.attrs || {}, content: [{ type: "text", text: i2 }] };
      try {
        let e3 = r2.renderMarkdown(o2, { renderChildren: () => i2, indent: (e4) => e4, wrapInBlock: (e4, t4) => e4 + t4 }, { index: 0, level: 0, parentType: "text", meta: {} }), t3 = e3.indexOf(i2), n3 = t3 + i2.length;
        return t3 >= 0 ? e3.substring(n3) : "";
      } catch (t3) {
        throw Error(`Failed to get mark closing for ${e2}: ${t3}`);
      }
    }
    markSetsEqual(e2, t2) {
      return e2.size === t2.size && Array.from(e2.keys()).every((e3) => t2.has(e3));
    }
  }, ek = r.YY.create({ name: "markdown", addOptions: () => ({ indentation: { style: "space", size: 2 }, marked: void 0, markedOptions: {} }), addCommands() {
    return { setContent: (e2, t2) => {
      if (!(null == t2 ? void 0 : t2.contentType) || "markdown" !== ew(e2, null == t2 ? void 0 : t2.contentType) || !this.editor.markdown) return r.Pi.setContent(e2, t2);
      let n2 = this.editor.markdown.parse(e2);
      return r.Pi.setContent(n2, t2);
    }, insertContent: (e2, t2) => {
      if (!(null == t2 ? void 0 : t2.contentType) || "markdown" !== ew(e2, null == t2 ? void 0 : t2.contentType) || !this.editor.markdown) return r.Pi.insertContent(e2, t2);
      let n2 = this.editor.markdown.parse(e2);
      return r.Pi.insertContent(n2, t2);
    }, insertContentAt: (e2, t2, n2) => {
      if (!(null == n2 ? void 0 : n2.contentType) || "markdown" !== ew(t2, null == n2 ? void 0 : n2.contentType) || !this.editor.markdown) return r.Pi.insertContentAt(e2, t2, n2);
      let i2 = this.editor.markdown.parse(t2);
      return r.Pi.insertContentAt(e2, i2, n2);
    } };
  }, addStorage() {
    return { manager: new ex({ indentation: this.options.indentation, marked: this.options.marked, markedOptions: this.options.markedOptions, extensions: [] }) };
  }, onBeforeCreate() {
    if (this.editor.markdown) return void console.error("[tiptap][markdown]: There is already a `markdown` property on the editor instance. This might lead to unexpected behavior.");
    if (this.storage.manager = new ex({ indentation: this.options.indentation, marked: this.options.marked, markedOptions: this.options.markedOptions, extensions: this.editor.extensionManager.baseExtensions }), this.editor.markdown = this.storage.manager, this.editor.getMarkdown = () => this.storage.manager.serialize(this.editor.getJSON()), !this.editor.options.contentType || "markdown" !== ew(this.editor.options.content, this.editor.options.contentType)) return;
    if (!this.editor.markdown) throw Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the Markdown extension is not added to the editor. Please add the Markdown extension to use this feature.');
    if (void 0 === this.editor.options.content || "string" != typeof this.editor.options.content) throw Error('[tiptap][markdown]: The `contentType` option is set to "markdown", but the initial content is not a string. Please provide the initial content as a markdown string.');
    let e2 = this.editor.markdown.parse(this.editor.options.content);
    this.editor.options.content = e2;
  } });
}, 77191: (e) => {
  var t = "object" == typeof document && document.all;
  e.exports = void 0 === t && void 0 !== t ? function(e2) {
    return "function" == typeof e2 || e2 === t;
  } : function(e2) {
    return "function" == typeof e2;
  };
}, 77647: (e, t, n) => {
  n.d(t, { WT: () => s, sI: () => o, vO: () => i });
  var r = (0, n(67861).B0)();
  r.useContext, r.useScopedContext;
  var i = r.useProviderContext, o = r.ContextProvider, s = r.ScopedContextProvider;
}, 78240: (e, t, n) => {
  n.r(t), n.d(t, { all: () => l, any: () => a, copy: () => i, create: () => r, map: () => s, setIfUndefined: () => o });
  let r = () => /* @__PURE__ */ new Map(), i = (e2) => {
    let t2 = r();
    return e2.forEach((e3, n2) => {
      t2.set(n2, e3);
    }), t2;
  }, o = (e2, t2, n2) => {
    let r2 = e2.get(t2);
    return void 0 === r2 && e2.set(t2, r2 = n2()), r2;
  }, s = (e2, t2) => {
    let n2 = [];
    for (let [r2, i2] of e2) n2.push(t2(i2, r2));
    return n2;
  }, a = (e2, t2) => {
    for (let [n2, r2] of e2) if (t2(r2, n2)) return true;
    return false;
  }, l = (e2, t2) => {
    for (let [n2, r2] of e2) if (!t2(r2, n2)) return false;
    return true;
  };
}, 78507: (e, t, n) => {
  var r = n(73430), i = n(83602);
  e.exports = function(e2, t2) {
    return i(r[e2].prototype[t2]);
  };
}, 78514: (e, t, n) => {
  e.exports = n(34461);
}, 78538: (e, t, n) => {
  n.d(t, { Ay: () => u, V0: () => l, X3: () => a });
  var r = n(30131), i = n(12029), o = n(68102);
  function s(e2) {
    var t2;
    let { char: n2, allowSpaces: r2, allowToIncludeChar: i2, allowedPrefixes: s2, startOfLine: a2, $position: l2 } = e2, u2 = r2 && !i2, c = (0, o.GG)(n2), d = RegExp(`\\s${c}$`), h = a2 ? "^" : "", p = i2 ? "" : c, f = u2 ? RegExp(`${h}${c}.*?(?=\\s${p}|$)`, "gm") : RegExp(`${h}(?:^)?${c}[^\\s${p}]*`, "gm"), m = (null == (t2 = l2.nodeBefore) ? void 0 : t2.isText) && l2.nodeBefore.text;
    if (!m) return null;
    let g = l2.pos - m.length, v = Array.from(m.matchAll(f)).pop();
    if (!v || void 0 === v.input || void 0 === v.index) return null;
    let y = v.input.slice(Math.max(0, v.index - 1), v.index), D = RegExp(`^[${null == s2 ? void 0 : s2.join("")}\0]?$`).test(y);
    if (null !== s2 && !D) return null;
    let b = g + v.index, w = b + v[0].length;
    return (u2 && d.test(m.slice(w - 1, w + 1)) && (v[0] += " ", w += 1), b < l2.pos && w >= l2.pos) ? { range: { from: b, to: w }, query: v[0].slice(n2.length), text: v[0] } : null;
  }
  var a = new r.hs("suggestion");
  function l({ pluginKey: e2 = a, editor: t2, char: n2 = "@", allowSpaces: o2 = false, allowToIncludeChar: l2 = false, allowedPrefixes: u2 = [" "], startOfLine: c = false, decorationTag: d = "span", decorationClass: h = "suggestion", decorationContent: p = "", decorationEmptyClass: f = "is-empty", command: m = () => null, items: g = () => [], render: v = () => ({}), allow: y = () => true, findSuggestionMatch: D = s, shouldShow: b }) {
    let w, x = null == v ? void 0 : v(), k = () => {
      let e3 = t2.state.selection.$anchor.pos, { top: n3, right: r2, bottom: i2, left: o3 } = t2.view.coordsAtPos(e3);
      try {
        return new DOMRect(o3, n3, r2 - o3, i2 - n3);
      } catch {
        return null;
      }
    }, E = (n3, r2) => r2 ? () => {
      let r3 = e2.getState(t2.state), i2 = null == r3 ? void 0 : r3.decorationId, o3 = n3.dom.querySelector(`[data-decoration-id="${i2}"]`);
      return (null == o3 ? void 0 : o3.getBoundingClientRect()) || null;
    } : k, S = new r.k_({ key: e2, view() {
      return { update: async (e3, n3) => {
        var r2, i2, o3, s2, a2, l3, u3;
        let c2 = null == (r2 = this.key) ? void 0 : r2.getState(n3), d2 = null == (i2 = this.key) ? void 0 : i2.getState(e3.state), h2 = c2.active && d2.active && c2.range.from !== d2.range.from, p2 = !c2.active && d2.active, f2 = c2.active && !d2.active, v2 = !p2 && !f2 && c2.query !== d2.query, y2 = p2 || h2 && v2, D2 = v2 || h2, b2 = f2 || h2 && v2;
        if (!y2 && !D2 && !b2) return;
        let k2 = b2 && !y2 ? c2 : d2, S2 = e3.dom.querySelector(`[data-decoration-id="${k2.decorationId}"]`);
        w = { editor: t2, range: k2.range, query: k2.query, text: k2.text, items: [], command: (e4) => m({ editor: t2, range: k2.range, props: e4 }), decorationNode: S2, clientRect: E(e3, S2) }, y2 && (null == (o3 = null == x ? void 0 : x.onBeforeStart) || o3.call(x, w)), D2 && (null == (s2 = null == x ? void 0 : x.onBeforeUpdate) || s2.call(x, w)), (D2 || y2) && (w.items = await g({ editor: t2, query: k2.query })), b2 && (null == (a2 = null == x ? void 0 : x.onExit) || a2.call(x, w)), D2 && (null == (l3 = null == x ? void 0 : x.onUpdate) || l3.call(x, w)), y2 && (null == (u3 = null == x ? void 0 : x.onStart) || u3.call(x, w));
      }, destroy: () => {
        var e3;
        w && (null == (e3 = null == x ? void 0 : x.onExit) || e3.call(x, w));
      } };
    }, state: { init: () => ({ active: false, range: { from: 0, to: 0 }, query: null, text: null, composing: false }), apply(r2, i2, s2, a2) {
      let { isEditable: d2 } = t2, { composing: h2 } = t2.view, { selection: p2 } = r2, { empty: f2, from: m2 } = p2, g2 = { ...i2 }, v2 = r2.getMeta(e2);
      if (v2 && v2.exit) return g2.active = false, g2.decorationId = null, g2.range = { from: 0, to: 0 }, g2.query = null, g2.text = null, g2;
      if (g2.composing = h2, d2 && (f2 || t2.view.composing)) {
        (m2 < i2.range.from || m2 > i2.range.to) && !h2 && !i2.composing && (g2.active = false);
        let e3 = D({ char: n2, allowSpaces: o2, allowToIncludeChar: l2, allowedPrefixes: u2, startOfLine: c, $position: p2.$from }), s3 = `id_${Math.floor(4294967295 * Math.random())}`;
        e3 && y({ editor: t2, state: a2, range: e3.range, isActive: i2.active }) && (!b || b({ editor: t2, range: e3.range, query: e3.query, text: e3.text, transaction: r2 })) ? (g2.active = true, g2.decorationId = i2.decorationId ? i2.decorationId : s3, g2.range = e3.range, g2.query = e3.query, g2.text = e3.text) : g2.active = false;
      } else g2.active = false;
      return g2.active || (g2.decorationId = null, g2.range = { from: 0, to: 0 }, g2.query = null, g2.text = null), g2;
    } }, props: { handleKeyDown(n3, r2) {
      var i2, o3, s2, a2;
      let { active: l3, range: u3 } = S.getState(n3.state);
      if (!l3) return false;
      if ("Escape" === r2.key || "Esc" === r2.key) {
        let a3 = S.getState(n3.state), l4 = null != (i2 = null == w ? void 0 : w.decorationNode) ? i2 : null, u4 = null != l4 ? l4 : (null == a3 ? void 0 : a3.decorationId) ? n3.dom.querySelector(`[data-decoration-id="${a3.decorationId}"]`) : null;
        if (null == (o3 = null == x ? void 0 : x.onKeyDown) ? void 0 : o3.call(x, { view: n3, event: r2, range: a3.range })) return true;
        let c2 = { editor: t2, range: a3.range, query: a3.query, text: a3.text, items: [], command: (e3) => m({ editor: t2, range: a3.range, props: e3 }), decorationNode: u4, clientRect: u4 ? () => u4.getBoundingClientRect() || null : null };
        return null == (s2 = null == x ? void 0 : x.onExit) || s2.call(x, c2), !(function(n4, r3) {
          var i3;
          try {
            let r4 = e2.getState(n4.state), o5 = (null == r4 ? void 0 : r4.decorationId) ? n4.dom.querySelector(`[data-decoration-id="${r4.decorationId}"]`) : null, s3 = { editor: t2, range: (null == r4 ? void 0 : r4.range) || { from: 0, to: 0 }, query: (null == r4 ? void 0 : r4.query) || null, text: (null == r4 ? void 0 : r4.text) || null, items: [], command: (e3) => m({ editor: t2, range: (null == r4 ? void 0 : r4.range) || { from: 0, to: 0 }, props: e3 }), decorationNode: o5, clientRect: E(n4, o5) };
            null == (i3 = null == x ? void 0 : x.onExit) || i3.call(x, s3);
          } catch {
          }
          let o4 = n4.state.tr.setMeta(r3, { exit: true });
          n4.dispatch(o4);
        })(n3, e2), true;
      }
      return (null == (a2 = null == x ? void 0 : x.onKeyDown) ? void 0 : a2.call(x, { view: n3, event: r2, range: u3 })) || false;
    }, decorations(e3) {
      let { active: t3, range: n3, decorationId: r2, query: o3 } = S.getState(e3);
      if (!t3) return null;
      let s2 = !(null == o3 ? void 0 : o3.length), a2 = [h];
      return s2 && a2.push(f), i.zF.create(e3.doc, [i.NZ.inline(n3.from, n3.to, { nodeName: d, class: a2.join(" "), "data-decoration-id": r2, "data-decoration-content": p })]);
    } } });
    return S;
  }
  var u = l;
}, 78885: (e, t, n) => {
  n.d(t, { bL: () => w, zi: () => x });
  var r = n(64446), i = n(53239), o = n(91968), s = n(621), a = n(75397), l = n(99773), u = n(44113), c = n(25449), d = n(97771);
  let h = "Switch", [p, f] = (0, a.A)(h), [m, g] = p(h), v = (0, i.forwardRef)((e2, t2) => {
    let { __scopeSwitch: n2, name: a2, checked: u2, defaultChecked: c2, required: h2, disabled: p2, value: f2 = "on", onCheckedChange: g2, ...v2 } = e2, [y2, w2] = (0, i.useState)(null), x2 = (0, s.s)(t2, (e3) => w2(e3)), k = (0, i.useRef)(false), E = !y2 || !!y2.closest("form"), [S = false, C] = (0, l.i)({ prop: u2, defaultProp: c2, onChange: g2 });
    return (0, i.createElement)(m, { scope: n2, checked: S, disabled: p2 }, (0, i.createElement)(d.sG.button, (0, r.A)({ type: "button", role: "switch", "aria-checked": S, "aria-required": h2, "data-state": b(S), "data-disabled": p2 ? "" : void 0, disabled: p2, value: f2 }, v2, { ref: x2, onClick: (0, o.m)(e2.onClick, (e3) => {
      C((e4) => !e4), E && (k.current = e3.isPropagationStopped(), k.current || e3.stopPropagation());
    }) })), E && (0, i.createElement)(D, { control: y2, bubbles: !k.current, name: a2, value: f2, checked: S, required: h2, disabled: p2, style: { transform: "translateX(-100%)" } }));
  }), y = (0, i.forwardRef)((e2, t2) => {
    let { __scopeSwitch: n2, ...o2 } = e2, s2 = g("SwitchThumb", n2);
    return (0, i.createElement)(d.sG.span, (0, r.A)({ "data-state": b(s2.checked), "data-disabled": s2.disabled ? "" : void 0 }, o2, { ref: t2 }));
  }), D = (e2) => {
    let { control: t2, checked: n2, bubbles: o2 = true, ...s2 } = e2, a2 = (0, i.useRef)(null), l2 = (0, u.Z)(n2), d2 = (0, c.X)(t2);
    return (0, i.useEffect)(() => {
      let e3 = a2.current, t3 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
      if (l2 !== n2 && t3) {
        let r2 = new Event("click", { bubbles: o2 });
        t3.call(e3, n2), e3.dispatchEvent(r2);
      }
    }, [l2, n2, o2]), (0, i.createElement)("input", (0, r.A)({ type: "checkbox", "aria-hidden": true, defaultChecked: n2 }, s2, { tabIndex: -1, ref: a2, style: { ...e2.style, ...d2, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0 } }));
  };
  function b(e2) {
    return e2 ? "checked" : "unchecked";
  }
  let w = v, x = y;
}, 79002: (e, t, n) => {
  n.d(t, { $Z: () => U, pl: () => Z, $p: () => et, VR: () => en, gu: () => el, aA: () => G, hG: () => Q, er: () => q });
  var r = n(53239), i = n(37034), o = n(18222), s = n(80263), a = n(68102);
  let { getOwnPropertyNames: l, getOwnPropertySymbols: u } = Object, { hasOwnProperty: c } = Object.prototype;
  function d(e2, t2) {
    return function(n2, r2, i2) {
      return e2(n2, r2, i2) && t2(n2, r2, i2);
    };
  }
  function h(e2) {
    return function(t2, n2, r2) {
      if (!t2 || !n2 || "object" != typeof t2 || "object" != typeof n2) return e2(t2, n2, r2);
      let { cache: i2 } = r2, o2 = i2.get(t2), s2 = i2.get(n2);
      if (o2 && s2) return o2 === n2 && s2 === t2;
      i2.set(t2, n2), i2.set(n2, t2);
      let a2 = e2(t2, n2, r2);
      return i2.delete(t2), i2.delete(n2), a2;
    };
  }
  function p(e2) {
    return l(e2).concat(u(e2));
  }
  let f = Object.hasOwn || ((e2, t2) => c.call(e2, t2));
  function m(e2, t2) {
    return e2 === t2 || !e2 && !t2 && e2 != e2 && t2 != t2;
  }
  let { getOwnPropertyDescriptor: g, keys: v } = Object;
  function y(e2, t2) {
    return e2.byteLength === t2.byteLength && O(new Uint8Array(e2), new Uint8Array(t2));
  }
  function D(e2, t2, n2) {
    let r2 = e2.length;
    if (t2.length !== r2) return false;
    for (; r2-- > 0; ) if (!n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2)) return false;
    return true;
  }
  function b(e2, t2) {
    return e2.byteLength === t2.byteLength && O(new Uint8Array(e2.buffer, e2.byteOffset, e2.byteLength), new Uint8Array(t2.buffer, t2.byteOffset, t2.byteLength));
  }
  function w(e2, t2) {
    return m(e2.getTime(), t2.getTime());
  }
  function x(e2, t2) {
    return e2.name === t2.name && e2.message === t2.message && e2.cause === t2.cause && e2.stack === t2.stack;
  }
  function k(e2, t2) {
    return e2 === t2;
  }
  function E(e2, t2, n2) {
    let r2, i2, o2 = e2.size;
    if (o2 !== t2.size) return false;
    if (!o2) return true;
    let s2 = Array(o2), a2 = e2.entries(), l2 = 0;
    for (; (r2 = a2.next()) && !r2.done; ) {
      let o3 = t2.entries(), a3 = false, u2 = 0;
      for (; (i2 = o3.next()) && !i2.done; ) {
        if (s2[u2]) {
          u2++;
          continue;
        }
        let o4 = r2.value, c2 = i2.value;
        if (n2.equals(o4[0], c2[0], l2, u2, e2, t2, n2) && n2.equals(o4[1], c2[1], o4[0], c2[0], e2, t2, n2)) {
          a3 = s2[u2] = true;
          break;
        }
        u2++;
      }
      if (!a3) return false;
      l2++;
    }
    return true;
  }
  function S(e2, t2, n2) {
    let r2 = v(e2), i2 = r2.length;
    if (v(t2).length !== i2) return false;
    for (; i2-- > 0; ) if (!R(e2, t2, n2, r2[i2])) return false;
    return true;
  }
  function C(e2, t2, n2) {
    let r2, i2, o2, s2 = p(e2), a2 = s2.length;
    if (p(t2).length !== a2) return false;
    for (; a2-- > 0; ) if (!R(e2, t2, n2, r2 = s2[a2]) || (i2 = g(e2, r2), o2 = g(t2, r2), (i2 || o2) && (!i2 || !o2 || i2.configurable !== o2.configurable || i2.enumerable !== o2.enumerable || i2.writable !== o2.writable))) return false;
    return true;
  }
  function F(e2, t2) {
    return m(e2.valueOf(), t2.valueOf());
  }
  function A(e2, t2) {
    return e2.source === t2.source && e2.flags === t2.flags;
  }
  function T(e2, t2, n2) {
    let r2, i2, o2 = e2.size;
    if (o2 !== t2.size) return false;
    if (!o2) return true;
    let s2 = Array(o2), a2 = e2.values();
    for (; (r2 = a2.next()) && !r2.done; ) {
      let o3 = t2.values(), a3 = false, l2 = 0;
      for (; (i2 = o3.next()) && !i2.done; ) {
        if (!s2[l2] && n2.equals(r2.value, i2.value, r2.value, i2.value, e2, t2, n2)) {
          a3 = s2[l2] = true;
          break;
        }
        l2++;
      }
      if (!a3) return false;
    }
    return true;
  }
  function O(e2, t2) {
    let n2 = e2.byteLength;
    if (t2.byteLength !== n2 || e2.byteOffset !== t2.byteOffset) return false;
    for (; n2-- > 0; ) if (e2[n2] !== t2[n2]) return false;
    return true;
  }
  function M(e2, t2) {
    return e2.hostname === t2.hostname && e2.pathname === t2.pathname && e2.protocol === t2.protocol && e2.port === t2.port && e2.hash === t2.hash && e2.username === t2.username && e2.password === t2.password;
  }
  function R(e2, t2, n2, r2) {
    return ("_owner" === r2 || "__o" === r2 || "__v" === r2) && (!!e2.$$typeof || !!t2.$$typeof) || f(t2, r2) && n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2);
  }
  let I = { "[object Int8Array]": true, "[object Uint8Array]": true, "[object Uint8ClampedArray]": true, "[object Int16Array]": true, "[object Uint16Array]": true, "[object Int32Array]": true, "[object Uint32Array]": true, "[object Float16Array]": true, "[object Float32Array]": true, "[object Float64Array]": true, "[object BigInt64Array]": true, "[object BigUint64Array]": true }, B = Object.prototype.toString, P = _();
  function _(e2 = {}) {
    let { circular: t2 = false, createInternalComparator: n2, createState: r2, strict: i2 = false } = e2, o2 = (function({ areArrayBuffersEqual: e3, areArraysEqual: t3, areDataViewsEqual: n3, areDatesEqual: r3, areErrorsEqual: i3, areFunctionsEqual: o3, areMapsEqual: s3, areNumbersEqual: a2, areObjectsEqual: l2, arePrimitiveWrappersEqual: u2, areRegExpsEqual: c2, areSetsEqual: d2, areTypedArraysEqual: h2, areUrlsEqual: p2, unknownTagComparators: f2 }) {
      return function(m2, g2, v2) {
        if (m2 === g2) return true;
        if (null == m2 || null == g2) return false;
        let y2 = typeof m2;
        if (y2 !== typeof g2) return false;
        if ("object" !== y2) return "number" === y2 ? a2(m2, g2, v2) : "function" === y2 && o3(m2, g2, v2);
        let D2 = m2.constructor;
        if (D2 !== g2.constructor) return false;
        if (D2 === Object) return l2(m2, g2, v2);
        if (Array.isArray(m2)) return t3(m2, g2, v2);
        if (D2 === Date) return r3(m2, g2, v2);
        if (D2 === RegExp) return c2(m2, g2, v2);
        if (D2 === Map) return s3(m2, g2, v2);
        if (D2 === Set) return d2(m2, g2, v2);
        let b2 = B.call(m2);
        if ("[object Date]" === b2) return r3(m2, g2, v2);
        if ("[object RegExp]" === b2) return c2(m2, g2, v2);
        if ("[object Map]" === b2) return s3(m2, g2, v2);
        if ("[object Set]" === b2) return d2(m2, g2, v2);
        if ("[object Object]" === b2) return "function" != typeof m2.then && "function" != typeof g2.then && l2(m2, g2, v2);
        if ("[object URL]" === b2) return p2(m2, g2, v2);
        if ("[object Error]" === b2) return i3(m2, g2, v2);
        if ("[object Arguments]" === b2) return l2(m2, g2, v2);
        if (I[b2]) return h2(m2, g2, v2);
        if ("[object ArrayBuffer]" === b2) return e3(m2, g2, v2);
        if ("[object DataView]" === b2) return n3(m2, g2, v2);
        if ("[object Boolean]" === b2 || "[object Number]" === b2 || "[object String]" === b2) return u2(m2, g2, v2);
        if (f2) {
          let e4 = f2[b2];
          if (!e4) {
            let t4 = null != m2 ? m2[Symbol.toStringTag] : void 0;
            t4 && (e4 = f2[t4]);
          }
          if (e4) return e4(m2, g2, v2);
        }
        return false;
      };
    })((function({ circular: e3, createCustomConfig: t3, strict: n3 }) {
      let r3 = { areArrayBuffersEqual: y, areArraysEqual: n3 ? C : D, areDataViewsEqual: b, areDatesEqual: w, areErrorsEqual: x, areFunctionsEqual: k, areMapsEqual: n3 ? d(E, C) : E, areNumbersEqual: m, areObjectsEqual: n3 ? C : S, arePrimitiveWrappersEqual: F, areRegExpsEqual: A, areSetsEqual: n3 ? d(T, C) : T, areTypedArraysEqual: n3 ? d(O, C) : O, areUrlsEqual: M, unknownTagComparators: void 0 };
      if (t3 && (r3 = Object.assign({}, r3, t3(r3))), e3) {
        let e4 = h(r3.areArraysEqual), t4 = h(r3.areMapsEqual), n4 = h(r3.areObjectsEqual), i3 = h(r3.areSetsEqual);
        r3 = Object.assign({}, r3, { areArraysEqual: e4, areMapsEqual: t4, areObjectsEqual: n4, areSetsEqual: i3 });
      }
      return r3;
    })(e2)), s2 = n2 ? n2(o2) : function(e3, t3, n3, r3, i3, s3, a2) {
      return o2(e3, t3, a2);
    };
    return (function({ circular: e3, comparator: t3, createState: n3, equals: r3, strict: i3 }) {
      if (n3) return function(o4, s3) {
        let { cache: a2 = e3 ? /* @__PURE__ */ new WeakMap() : void 0, meta: l2 } = n3();
        return t3(o4, s3, { cache: a2, equals: r3, meta: l2, strict: i3 });
      };
      if (e3) return function(e4, n4) {
        return t3(e4, n4, { cache: /* @__PURE__ */ new WeakMap(), equals: r3, meta: void 0, strict: i3 });
      };
      let o3 = { cache: void 0, equals: r3, meta: void 0, strict: i3 };
      return function(e4, n4) {
        return t3(e4, n4, o3);
      };
    })({ circular: t2, comparator: o2, createState: r2, equals: s2, strict: i2 });
  }
  _({ strict: true }), _({ circular: true }), _({ circular: true, strict: true }), _({ createInternalComparator: () => m }), _({ strict: true, createInternalComparator: () => m }), _({ circular: true, createInternalComparator: () => m }), _({ circular: true, createInternalComparator: () => m, strict: true });
  var N = n(35624), $ = (...e2) => (t2) => {
    e2.forEach((e3) => {
      "function" == typeof e3 ? e3(t2) : e3 && (e3.current = t2);
    });
  }, L = ({ contentComponent: e2 }) => {
    let t2 = (0, o.useSyncExternalStore)(e2.subscribe, e2.getSnapshot, e2.getServerSnapshot);
    return (0, s.jsx)(s.Fragment, { children: Object.values(t2) });
  }, j = class extends r.Component {
    constructor(e2) {
      var t2;
      super(e2), this.editorContentRef = r.createRef(), this.initialized = false, this.state = { hasContentComponentInitialized: !!(null == (t2 = e2.editor) ? void 0 : t2.contentComponent) };
    }
    componentDidMount() {
      this.init();
    }
    componentDidUpdate() {
      this.init();
    }
    init() {
      var e2;
      let t2 = this.props.editor;
      if (t2 && !t2.isDestroyed && (null == (e2 = t2.view.dom) ? void 0 : e2.parentNode)) {
        if (t2.contentComponent) return;
        let e3 = this.editorContentRef.current;
        e3.append(...t2.view.dom.parentNode.childNodes), t2.setOptions({ element: e3 }), t2.contentComponent = /* @__PURE__ */ (function() {
          let e4 = /* @__PURE__ */ new Set(), t3 = {};
          return { subscribe: (t4) => (e4.add(t4), () => {
            e4.delete(t4);
          }), getSnapshot: () => t3, getServerSnapshot: () => t3, setRenderer(n2, r2) {
            t3 = { ...t3, [n2]: i.createPortal(r2.reactElement, r2.element, n2) }, e4.forEach((e5) => e5());
          }, removeRenderer(n2) {
            let r2 = { ...t3 };
            delete r2[n2], t3 = r2, e4.forEach((e5) => e5());
          } };
        })(), this.state.hasContentComponentInitialized || (this.unsubscribeToContentComponent = t2.contentComponent.subscribe(() => {
          this.setState((e4) => e4.hasContentComponentInitialized ? e4 : { hasContentComponentInitialized: true }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent();
        })), t2.createNodeViews(), this.initialized = true;
      }
    }
    componentWillUnmount() {
      var e2;
      let t2 = this.props.editor;
      if (t2) {
        this.initialized = false, t2.isDestroyed || t2.view.setProps({ nodeViews: {} }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent(), t2.contentComponent = null;
        try {
          if (!(null == (e2 = t2.view.dom) ? void 0 : e2.parentNode)) return;
          let n2 = document.createElement("div");
          n2.append(...t2.view.dom.parentNode.childNodes), t2.setOptions({ element: n2 });
        } catch {
        }
      }
    }
    render() {
      let { editor: e2, innerRef: t2, ...n2 } = this.props;
      return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)("div", { ref: $(t2, this.editorContentRef), ...n2 }), (null == e2 ? void 0 : e2.contentComponent) && (0, s.jsx)(L, { contentComponent: e2.contentComponent })] });
    }
  }, z = (0, r.forwardRef)((e2, t2) => {
    let n2 = r.useMemo(() => Math.floor(4294967295 * Math.random()).toString(), [e2.editor]);
    return r.createElement(j, { key: n2, innerRef: t2, ...e2 });
  }), U = r.memo(z), V = "undefined" != typeof window ? r.useLayoutEffect : r.useEffect, H = class {
    constructor(e2) {
      this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = /* @__PURE__ */ new Set(), this.editor = e2, this.lastSnapshot = { editor: e2, transactionNumber: 0 }, this.getSnapshot = this.getSnapshot.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.watch = this.watch.bind(this), this.subscribe = this.subscribe.bind(this);
    }
    getSnapshot() {
      return this.transactionNumber === this.lastTransactionNumber || (this.lastTransactionNumber = this.transactionNumber, this.lastSnapshot = { editor: this.editor, transactionNumber: this.transactionNumber }), this.lastSnapshot;
    }
    getServerSnapshot() {
      return { editor: null, transactionNumber: 0 };
    }
    subscribe(e2) {
      return this.subscribers.add(e2), () => {
        this.subscribers.delete(e2);
      };
    }
    watch(e2) {
      if (this.editor = e2, this.editor) {
        let e3 = () => {
          this.transactionNumber += 1, this.subscribers.forEach((e4) => e4());
        }, t2 = this.editor;
        return t2.on("transaction", e3), () => {
          t2.off("transaction", e3);
        };
      }
    }
  };
  function q(e2) {
    var t2;
    let [n2] = (0, r.useState)(() => new H(e2.editor)), i2 = (0, N.useSyncExternalStoreWithSelector)(n2.subscribe, n2.getSnapshot, n2.getServerSnapshot, e2.selector, null != (t2 = e2.equalityFn) ? t2 : P);
    return V(() => n2.watch(e2.editor), [e2.editor, n2]), (0, r.useDebugValue)(i2), i2;
  }
  var W = "undefined" == typeof window, J = W || !!("undefined" != typeof window && window.next), K = class e2 {
    constructor(e3) {
      this.editor = null, this.subscriptions = /* @__PURE__ */ new Set(), this.isComponentMounted = false, this.previousDeps = null, this.instanceId = "", this.options = e3, this.subscriptions = /* @__PURE__ */ new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
    }
    setEditor(e3) {
      this.editor = e3, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach((e4) => e4());
    }
    getInitialEditor() {
      if (void 0 === this.options.current.immediatelyRender) return W || J ? null : this.createEditor();
      return this.options.current.immediatelyRender, this.options.current.immediatelyRender ? this.createEditor() : null;
    }
    createEditor() {
      let e3 = { ...this.options.current, onBeforeCreate: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onBeforeCreate) ? void 0 : n2.call(t2, ...e4);
      }, onBlur: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onBlur) ? void 0 : n2.call(t2, ...e4);
      }, onCreate: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onCreate) ? void 0 : n2.call(t2, ...e4);
      }, onDestroy: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onDestroy) ? void 0 : n2.call(t2, ...e4);
      }, onFocus: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onFocus) ? void 0 : n2.call(t2, ...e4);
      }, onSelectionUpdate: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onSelectionUpdate) ? void 0 : n2.call(t2, ...e4);
      }, onTransaction: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onTransaction) ? void 0 : n2.call(t2, ...e4);
      }, onUpdate: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onUpdate) ? void 0 : n2.call(t2, ...e4);
      }, onContentError: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onContentError) ? void 0 : n2.call(t2, ...e4);
      }, onDrop: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onDrop) ? void 0 : n2.call(t2, ...e4);
      }, onPaste: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onPaste) ? void 0 : n2.call(t2, ...e4);
      }, onDelete: (...e4) => {
        var t2, n2;
        return null == (n2 = (t2 = this.options.current).onDelete) ? void 0 : n2.call(t2, ...e4);
      } };
      return new a.KE(e3);
    }
    getEditor() {
      return this.editor;
    }
    getServerSnapshot() {
      return null;
    }
    subscribe(e3) {
      return this.subscriptions.add(e3), () => {
        this.subscriptions.delete(e3);
      };
    }
    static compareOptions(e3, t2) {
      return Object.keys(e3).every((n2) => !!["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(n2) || ("extensions" === n2 && e3.extensions && t2.extensions ? e3.extensions.length === t2.extensions.length && e3.extensions.every((e4, n3) => {
        var r2;
        return e4 === (null == (r2 = t2.extensions) ? void 0 : r2[n3]);
      }) : e3[n2] === t2[n2]));
    }
    onRender(t2) {
      return () => (this.isComponentMounted = true, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && 0 === t2.length ? e2.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({ ...this.options.current, editable: this.editor.isEditable }) : this.refreshEditorInstance(t2), () => {
        this.isComponentMounted = false, this.scheduleDestroy();
      });
    }
    refreshEditorInstance(e3) {
      if (this.editor && !this.editor.isDestroyed) {
        if (null === this.previousDeps) {
          this.previousDeps = e3;
          return;
        }
        if (this.previousDeps.length === e3.length && this.previousDeps.every((t2, n2) => t2 === e3[n2])) return;
      }
      this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = e3;
    }
    scheduleDestroy() {
      let e3 = this.instanceId, t2 = this.editor;
      this.scheduledDestructionTimeout = setTimeout(() => {
        if (this.isComponentMounted && this.instanceId === e3) {
          t2 && t2.setOptions(this.options.current);
          return;
        }
        t2 && !t2.isDestroyed && (t2.destroy(), this.instanceId === e3 && this.setEditor(null));
      }, 1);
    }
  };
  function Q(e2 = {}, t2 = []) {
    let n2 = (0, r.useRef)(e2);
    n2.current = e2;
    let [i2] = (0, r.useState)(() => new K(n2)), s2 = (0, o.useSyncExternalStore)(i2.subscribe, i2.getEditor, i2.getServerSnapshot);
    return (0, r.useDebugValue)(s2), (0, r.useEffect)(i2.onRender(t2)), q({ editor: s2, selector: ({ transactionNumber: t3 }) => false === e2.shouldRerenderOnTransaction || void 0 === e2.shouldRerenderOnTransaction ? null : e2.immediatelyRender && 0 === t3 ? 0 : t3 + 1 }), s2;
  }
  var Z = (0, r.createContext)({ editor: null }), G = (Z.Consumer, () => (0, r.useContext)(Z)), X = (0, r.createContext)({ onDragStart: () => {
  }, nodeViewContentChildren: void 0, nodeViewContentRef: () => {
  } }), ee = () => (0, r.useContext)(X);
  function et({ as: e2 = "div", ...t2 }) {
    let { nodeViewContentRef: n2, nodeViewContentChildren: r2 } = ee();
    return (0, s.jsx)(e2, { ...t2, ref: n2, "data-node-view-content": "", style: { whiteSpace: "pre-wrap", ...t2.style }, children: r2 });
  }
  var en = r.forwardRef((e2, t2) => {
    let { onDragStart: n2 } = ee(), r2 = e2.as || "div";
    return (0, s.jsx)(r2, { ...e2, ref: t2, "data-node-view-wrapper": "", onDragStart: n2, style: { whiteSpace: "normal", ...e2.style } });
  });
  function er(e2) {
    return !!("function" == typeof e2 && e2.prototype && e2.prototype.isReactComponent);
  }
  function ei(e2) {
    return !!("object" == typeof e2 && e2.$$typeof && ("Symbol(react.forward_ref)" === e2.$$typeof.toString() || "react.forward_ref" === e2.$$typeof.description));
  }
  var eo = class {
    constructor(e2, { editor: t2, props: n2 = {}, as: r2 = "div", className: o2 = "" }) {
      this.ref = null, this.destroyed = false, this.id = Math.floor(4294967295 * Math.random()).toString(), this.component = e2, this.editor = t2, this.props = n2, this.element = document.createElement(r2), this.element.classList.add("react-renderer"), o2 && this.element.classList.add(...o2.split(" ")), this.editor.isInitialized ? (0, i.flushSync)(() => {
        this.render();
      }) : queueMicrotask(() => {
        this.destroyed || this.render();
      });
    }
    render() {
      var e2;
      if (this.destroyed) return;
      let t2 = this.component, n2 = this.props, i2 = this.editor, o2 = (function() {
        try {
          if (r.version) return parseInt(r.version.split(".")[0], 10) >= 19;
        } catch {
        }
        return false;
      })(), a2 = (function(e3) {
        if (er(e3) || ei(e3)) return true;
        if ("object" == typeof e3 && e3.$$typeof && ("Symbol(react.memo)" === e3.$$typeof.toString() || "react.memo" === e3.$$typeof.description)) {
          let t3 = e3.type;
          if (t3) return er(t3) || ei(t3);
        }
        return false;
      })(t2), l2 = { ...n2 };
      l2.ref && !(o2 || a2) && delete l2.ref, !l2.ref && (o2 || a2) && (l2.ref = (e3) => {
        this.ref = e3;
      }), this.reactElement = (0, s.jsx)(t2, { ...l2 }), null == (e2 = null == i2 ? void 0 : i2.contentComponent) || e2.setRenderer(this.id, this);
    }
    updateProps(e2 = {}) {
      this.destroyed || (this.props = { ...this.props, ...e2 }, this.render());
    }
    destroy() {
      var e2;
      this.destroyed = true;
      let t2 = this.editor;
      null == (e2 = null == t2 ? void 0 : t2.contentComponent) || e2.removeRenderer(this.id);
      try {
        this.element && this.element.parentNode && this.element.parentNode.removeChild(this.element);
      } catch {
      }
    }
    updateAttributes(e2) {
      Object.keys(e2).forEach((t2) => {
        this.element.setAttribute(t2, e2[t2]);
      });
    }
  }, es = r.createContext({ markViewContentRef: () => {
  } }), ea = (a.Db, class extends a.Yv {
    constructor(e2, t2, n2) {
      if (super(e2, t2, n2), this.selectionRafId = null, this.cachedExtensionWithSyncedStorage = null, !this.node.isLeaf) {
        this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.dataset.nodeViewWrapper = "", this.contentDOMElement.style.whiteSpace = "inherit";
        let e3 = this.dom.querySelector("[data-node-view-content]");
        if (!e3) return;
        e3.appendChild(this.contentDOMElement);
      }
    }
    get extensionWithSyncedStorage() {
      if (!this.cachedExtensionWithSyncedStorage) {
        let e2 = this.editor, t2 = this.extension;
        this.cachedExtensionWithSyncedStorage = new Proxy(t2, { get(n2, r2, i2) {
          var o2;
          return "storage" === r2 ? null != (o2 = e2.storage[t2.name]) ? o2 : {} : Reflect.get(n2, r2, i2);
        } });
      }
      return this.cachedExtensionWithSyncedStorage;
    }
    mount() {
      let e2 = { editor: this.editor, node: this.node, decorations: this.decorations, innerDecorations: this.innerDecorations, view: this.view, selected: false, extension: this.extensionWithSyncedStorage, HTMLAttributes: this.HTMLAttributes, getPos: () => this.getPos(), updateAttributes: (e3 = {}) => this.updateAttributes(e3), deleteNode: () => this.deleteNode(), ref: (0, r.createRef)() };
      if (!this.component.displayName) {
        let e3;
        this.component.displayName = (e3 = this.extension.name).charAt(0).toUpperCase() + e3.substring(1);
      }
      let t2 = { onDragStart: this.onDragStart.bind(this), nodeViewContentRef: (e3) => {
        e3 && this.contentDOMElement && e3.firstChild !== this.contentDOMElement && (e3.hasAttribute("data-node-view-wrapper") && e3.removeAttribute("data-node-view-wrapper"), e3.appendChild(this.contentDOMElement));
      } }, n2 = this.component, i2 = (0, r.memo)((e3) => (0, s.jsx)(X.Provider, { value: t2, children: (0, r.createElement)(n2, e3) }));
      i2.displayName = "ReactNodeView";
      let o2 = this.node.isInline ? "span" : "div";
      this.options.as && (o2 = this.options.as);
      let { className: a2 = "" } = this.options;
      this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.renderer = new eo(i2, { editor: this.editor, props: e2, as: o2, className: `node-${this.node.type.name} ${a2}`.trim() }), this.editor.on("selectionUpdate", this.handleSelectionUpdate), this.updateElementAttributes();
    }
    get dom() {
      var e2;
      if (this.renderer.element.firstElementChild && !(null == (e2 = this.renderer.element.firstElementChild) ? void 0 : e2.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
      return this.renderer.element;
    }
    get contentDOM() {
      return this.node.isLeaf ? null : this.contentDOMElement;
    }
    handleSelectionUpdate() {
      this.selectionRafId && (cancelAnimationFrame(this.selectionRafId), this.selectionRafId = null), this.selectionRafId = requestAnimationFrame(() => {
        this.selectionRafId = null;
        let { from: e2, to: t2 } = this.editor.state.selection, n2 = this.getPos();
        if ("number" == typeof n2) if (e2 <= n2 && t2 >= n2 + this.node.nodeSize) {
          if (this.renderer.props.selected) return;
          this.selectNode();
        } else {
          if (!this.renderer.props.selected) return;
          this.deselectNode();
        }
      });
    }
    update(e2, t2, n2) {
      let r2 = (e3) => {
        this.renderer.updateProps(e3), "function" == typeof this.options.attrs && this.updateElementAttributes();
      };
      if (e2.type !== this.node.type) return false;
      if ("function" == typeof this.options.update) {
        let i2 = this.node, o2 = this.decorations, s2 = this.innerDecorations;
        return this.node = e2, this.decorations = t2, this.innerDecorations = n2, this.options.update({ oldNode: i2, oldDecorations: o2, newNode: e2, newDecorations: t2, oldInnerDecorations: s2, innerDecorations: n2, updateProps: () => r2({ node: e2, decorations: t2, innerDecorations: n2, extension: this.extensionWithSyncedStorage }) });
      }
      return e2 === this.node && this.decorations === t2 && this.innerDecorations === n2 || (this.node = e2, this.decorations = t2, this.innerDecorations = n2, r2({ node: e2, decorations: t2, innerDecorations: n2, extension: this.extensionWithSyncedStorage }), true);
    }
    selectNode() {
      this.renderer.updateProps({ selected: true }), this.renderer.element.classList.add("ProseMirror-selectednode");
    }
    deselectNode() {
      this.renderer.updateProps({ selected: false }), this.renderer.element.classList.remove("ProseMirror-selectednode");
    }
    destroy() {
      this.renderer.destroy(), this.editor.off("selectionUpdate", this.handleSelectionUpdate), this.contentDOMElement = null, this.selectionRafId && (cancelAnimationFrame(this.selectionRafId), this.selectionRafId = null);
    }
    updateElementAttributes() {
      if (this.options.attrs) {
        let e2 = {};
        if ("function" == typeof this.options.attrs) {
          let t2 = this.editor.extensionManager.attributes, n2 = (0, a.zU)(this.node, t2);
          e2 = this.options.attrs({ node: this.node, HTMLAttributes: n2 });
        } else e2 = this.options.attrs;
        this.renderer.updateAttributes(e2);
      }
    }
  });
  function el(e2, t2) {
    return (n2) => n2.editor.contentComponent ? new ea(e2, n2, t2) : {};
  }
  var eu = (0, r.createContext)({ get editor() {
    throw Error("useTiptap must be used within a <Tiptap> provider");
  } });
  eu.displayName = "TiptapContext";
  var ec = () => (0, r.useContext)(eu);
  function ed({ editor: e2, instance: t2, children: n2 }) {
    let i2 = null != e2 ? e2 : t2;
    if (!i2) throw Error("Tiptap: An editor instance is required. Pass a non-null `editor` prop.");
    let o2 = (0, r.useMemo)(() => ({ editor: i2 }), [i2]), a2 = (0, r.useMemo)(() => ({ editor: i2 }), [i2]);
    return (0, s.jsx)(Z.Provider, { value: a2, children: (0, s.jsx)(eu.Provider, { value: o2, children: n2 }) });
  }
  function eh({ ...e2 }) {
    let { editor: t2 } = ec();
    return (0, s.jsx)(U, { editor: t2, ...e2 });
  }
  ed.displayName = "Tiptap", eh.displayName = "Tiptap.Content", Object.assign(ed, { Content: eh });
}, 79182: (e, t, n) => {
  e.exports = n(68219) && !Symbol.sham && "symbol" == typeof Symbol.iterator;
}, 80222: (e, t, n) => {
  n(74719);
}, 80274: (e, t, n) => {
  var r, i = n(25153), o = n(98213), s = n(55657), a = n(31127), l = n(7849), u = n(24513), c = n(93991), d = "prototype", h = "script", p = c("IE_PROTO"), f = function() {
  }, m = function(e2) {
    return "<" + h + ">" + e2 + "</" + h + ">";
  }, g = function(e2) {
    e2.write(m("")), e2.close();
    var t2 = e2.parentWindow.Object;
    return e2 = null, t2;
  }, v = function() {
    var e2, t2 = u("iframe");
    return t2.style.display = "none", l.appendChild(t2), t2.src = String("java" + h + ":"), (e2 = t2.contentWindow.document).open(), e2.write(m("document.F=Object")), e2.close(), e2.F;
  }, y = function() {
    try {
      r = new ActiveXObject("htmlfile");
    } catch (e3) {
    }
    y = "undefined" != typeof document ? document.domain && r ? g(r) : v() : g(r);
    for (var e2 = s.length; e2--; ) delete y[d][s[e2]];
    return y();
  };
  a[p] = true, e.exports = Object.create || function(e2, t2) {
    var n2;
    return null !== e2 ? (f[d] = i(e2), n2 = new f(), f[d] = null, n2[p] = e2) : n2 = y(), void 0 === t2 ? n2 : o.f(n2, t2);
  };
}, 80319: (e, t, n) => {
  n.d(t, { t: () => R });
  var r = n(68102), i = n(62329), o = n(46515), s = n(30131), a = n(96590), l = n(12029), u = n(76629);
  function c(e2) {
    if (!e2.length) return l.zF.empty;
    let t2 = [], n2 = e2[0].$from.node(0);
    return e2.forEach((e3) => {
      let n3 = e3.$from.pos, r2 = e3.$from.nodeAfter;
      r2 && t2.push(l.NZ.node(n3, n3 + r2.nodeSize, { class: "ProseMirror-selectednoderange" }));
    }), l.zF.create(n2, t2);
  }
  function d(e2, t2, n2) {
    let r2 = [], i2 = e2.node(0);
    "number" == typeof n2 && n2 >= 0 || (n2 = e2.sameParent(t2) ? Math.max(0, e2.sharedDepth(t2.pos) - 1) : e2.sharedDepth(t2.pos));
    let o2 = new u.u$(e2, t2, n2), a2 = 0 === o2.depth ? 0 : i2.resolve(o2.start).posAtIndex(0);
    return o2.parent.forEach((e3, t3) => {
      let n3 = a2 + t3, l2 = n3 + e3.nodeSize;
      if (n3 < o2.start || n3 >= o2.end) return;
      let u2 = new s.yn(i2.resolve(n3), i2.resolve(l2));
      r2.push(u2);
    }), r2;
  }
  var h = class e2 {
    constructor(e3, t2) {
      this.anchor = e3, this.head = t2;
    }
    map(t2) {
      return new e2(t2.map(this.anchor), t2.map(this.head));
    }
    resolve(e3) {
      return new p(e3.resolve(this.anchor), e3.resolve(this.head));
    }
  }, p = class e2 extends s.LN {
    constructor(e3, t2, n2, r2 = 1) {
      let { doc: i2 } = e3, o2 = e3 === t2, s2 = e3.pos === i2.content.size && t2.pos === i2.content.size, a2 = o2 && !s2 ? i2.resolve(t2.pos + (r2 > 0 ? 1 : -1)) : t2, l2 = o2 && s2 ? i2.resolve(e3.pos - (r2 > 0 ? 1 : -1)) : e3, u2 = d(l2.min(a2), l2.max(a2), n2);
      super(a2.pos >= e3.pos ? u2[0].$from : u2[u2.length - 1].$to, a2.pos >= e3.pos ? u2[u2.length - 1].$to : u2[0].$from, u2), this.depth = n2;
    }
    get $to() {
      return this.ranges[this.ranges.length - 1].$to;
    }
    eq(t2) {
      return t2 instanceof e2 && t2.$from.pos === this.$from.pos && t2.$to.pos === this.$to.pos;
    }
    map(t2, n2) {
      return new e2(t2.resolve(n2.map(this.anchor)), t2.resolve(n2.map(this.head)));
    }
    toJSON() {
      return { type: "nodeRange", anchor: this.anchor, head: this.head };
    }
    get isForwards() {
      return this.head >= this.anchor;
    }
    get isBackwards() {
      return !this.isForwards;
    }
    extendBackwards() {
      let { doc: t2 } = this.$from;
      if (this.isForwards && this.ranges.length > 1) {
        let t3 = this.ranges.slice(0, -1);
        return new e2(t3[0].$from, t3[t3.length - 1].$to, this.depth);
      }
      let n2 = this.ranges[0], r2 = t2.resolve(Math.max(0, n2.$from.pos - 1));
      return new e2(this.$anchor, r2, this.depth);
    }
    extendForwards() {
      let { doc: t2 } = this.$from;
      if (this.isBackwards && this.ranges.length > 1) {
        let t3 = this.ranges.slice(1), n3 = t3[0].$from;
        return new e2(t3[t3.length - 1].$to, n3, this.depth);
      }
      let n2 = this.ranges[this.ranges.length - 1], r2 = t2.resolve(Math.min(t2.content.size, n2.$to.pos + 1));
      return new e2(this.$anchor, r2, this.depth);
    }
    static fromJSON(t2, n2) {
      return new e2(t2.resolve(n2.anchor), t2.resolve(n2.head));
    }
    static create(e3, t2, n2, r2, i2 = 1) {
      return new this(e3.resolve(t2), e3.resolve(n2), r2, i2);
    }
    getBookmark() {
      return new h(this.anchor, this.head);
    }
  };
  function f(e2) {
    return e2 instanceof p;
  }
  p.prototype.visible = false, r.YY.create({ name: "nodeRange", addOptions: () => ({ depth: void 0, key: "Mod" }), addKeyboardShortcuts() {
    return { "Shift-ArrowUp": ({ editor: e2 }) => {
      let { depth: t2 } = this.options, { view: n2, state: r2 } = e2, { doc: i2, selection: o2, tr: s2 } = r2, { anchor: a2, head: l2 } = o2;
      if (!f(o2)) {
        let e3 = p.create(i2, a2, l2, t2, -1);
        return s2.setSelection(e3), n2.dispatch(s2), true;
      }
      let u2 = o2.extendBackwards();
      return s2.setSelection(u2), n2.dispatch(s2), true;
    }, "Shift-ArrowDown": ({ editor: e2 }) => {
      let { depth: t2 } = this.options, { view: n2, state: r2 } = e2, { doc: i2, selection: o2, tr: s2 } = r2, { anchor: a2, head: l2 } = o2;
      if (!f(o2)) {
        let e3 = p.create(i2, a2, l2, t2);
        return s2.setSelection(e3), n2.dispatch(s2), true;
      }
      let u2 = o2.extendForwards();
      return s2.setSelection(u2), n2.dispatch(s2), true;
    }, "Mod-a": ({ editor: e2 }) => {
      let { depth: t2 } = this.options, { view: n2, state: r2 } = e2, { doc: i2, tr: o2 } = r2, s2 = p.create(i2, 0, i2.content.size, t2);
      return o2.setSelection(s2), n2.dispatch(o2), true;
    } };
  }, onSelectionUpdate() {
    let { selection: e2 } = this.editor.state;
    f(e2) && this.editor.view.dom.classList.add("ProseMirror-noderangeselection");
  }, addProseMirrorPlugins() {
    let e2 = false, t2 = false;
    return [new s.k_({ key: new s.hs("nodeRange"), props: { attributes: () => e2 ? { class: "ProseMirror-noderangeselection" } : { class: "" }, handleDOMEvents: { mousedown: (e3, n2) => {
      let { key: r2 } = this.options, i2 = /Mac/.test(navigator.platform), o2 = !!n2.shiftKey, s2 = !!n2.ctrlKey, a2 = !!n2.altKey, l2 = !!n2.metaKey;
      return (null == r2 || "Shift" === r2 && o2 || "Control" === r2 && s2 || "Alt" === r2 && a2 || "Meta" === r2 && l2 || "Mod" === r2 && (i2 ? l2 : s2)) && (t2 = true), t2 && document.addEventListener("mouseup", () => {
        t2 = false;
        let { state: n3 } = e3, { doc: r3, selection: i3, tr: o3 } = n3, { $anchor: s3, $head: a3 } = i3;
        if (s3.sameParent(a3)) return;
        let l3 = p.create(r3, s3.pos, a3.pos, this.options.depth);
        o3.setSelection(l3), e3.dispatch(o3);
      }, { once: true }), false;
    } }, decorations: (n2) => {
      let { selection: r2 } = n2, i2 = f(r2);
      if (e2 = false, !t2) return i2 ? (e2 = true, c(r2.ranges)) : null;
      let { $from: o2, $to: s2 } = r2;
      if (!i2 && o2.sameParent(s2)) return null;
      let a2 = d(o2, s2, this.options.depth);
      return a2.length ? (e2 = true, c(a2)) : null;
    } } })];
  } });
  var m = [{ id: "listItemFirstChild", evaluate: ({ parent: e2, isFirst: t2 }) => t2 && e2 && ["listItem", "taskItem"].includes(e2.type.name) ? 1e3 : 0 }, { id: "listWrapperDeprioritize", evaluate: ({ node: e2 }) => {
    let t2 = e2.firstChild;
    return t2 && ["listItem", "taskItem"].includes(t2.type.name) ? 1e3 : 0;
  } }, { id: "inlineContent", evaluate: ({ node: e2 }) => e2.isInline || e2.isText ? 1e3 : 0 }], g = { edges: ["left", "top"], threshold: 12, strength: 500 };
  function v(e2) {
    return void 0 === e2 || "left" === e2 ? { ...g } : "right" === e2 ? { edges: ["right", "top"], threshold: 12, strength: 500 } : "both" === e2 ? { edges: ["left", "right", "top"], threshold: 12, strength: 500 } : "none" === e2 ? { edges: [], threshold: 0, strength: 0 } : { ...g, ...e2 };
  }
  function y(e2) {
    return Number.isFinite(e2.top) && Number.isFinite(e2.bottom) && Number.isFinite(e2.left) && Number.isFinite(e2.right) && e2.width > 0 && e2.height > 0;
  }
  var D = (e2) => {
    let t2, n2, { x: r2, y: i2, editor: o2, nestedOptions: s2 } = e2, { view: a2, state: l2 } = o2, u2 = (function(e3, t3, n3, r3 = 5) {
      if (!Number.isFinite(t3) || !Number.isFinite(n3)) return null;
      let i3 = e3.dom, o3 = i3.firstElementChild, s3 = i3.lastElementChild;
      if (!o3 || !s3) return null;
      let a3 = o3.getBoundingClientRect(), l3 = s3.getBoundingClientRect();
      if (!y(a3) || !y(l3)) return null;
      let u3 = Math.min(Math.max(a3.top + r3, n3), l3.bottom - r3), c3 = 0.5 > Math.abs(a3.left - l3.left), d3 = 0.5 > Math.abs(a3.right - l3.right), h3 = a3;
      c3 && d3 && (h3 = a3);
      let p3 = Math.min(Math.max(h3.left + r3, t3), h3.right - r3);
      return Number.isFinite(p3) && Number.isFinite(u3) ? { x: p3, y: u3 } : null;
    })(a2, r2, i2, 5);
    if (!u2) return { resultElement: null, resultNode: null, pos: null };
    let { x: c2, y: d2 } = u2;
    if (null == s2 ? void 0 : s2.enabled) {
      let e3 = (function(e4, t3, n3) {
        if (!Number.isFinite(t3.x) || !Number.isFinite(t3.y)) return null;
        let r3 = e4.posAtCoords({ left: t3.x, top: t3.y });
        if (!r3) return null;
        let { doc: i3 } = e4.state, o3 = i3.resolve(r3.pos), s3 = [];
        n3.defaultRules && s3.push(...m), s3.push(...n3.rules);
        let a3 = Array.from({ length: o3.depth }, (e5, t4) => o3.depth - t4).map((r4) => {
          let i4 = o3.node(r4), a4 = o3.before(r4);
          if (n3.allowedContainers && r4 > 0) {
            var l4;
            if (l4 = n3.allowedContainers, !Array.from({ length: r4 }, (e5, t4) => r4 - 1 - t4).some((e5) => l4.includes(o3.node(e5).type.name))) return null;
          }
          let u3 = r4 > 0 ? o3.node(r4 - 1) : null, c3 = r4 > 0 ? o3.index(r4 - 1) : 0, d3 = u3 ? u3.childCount : 1, h3 = (function(e5, t4, n4, r5) {
            var i5;
            let o4 = 1e3, s4 = false;
            if (t4.every((t5) => {
              let n5 = t5.evaluate(e5);
              return !((o4 -= n5) <= 0) || (s4 = true, false);
            }), s4) return -1;
            let a5 = e5.view.nodeDOM(e5.pos);
            return (o4 -= (i5 = e5.depth, a5 && 0 !== n4.edges.length ? !(function(e6, t5, n5) {
              if (0 === n5.edges.length) return false;
              let r6 = t5.getBoundingClientRect(), { threshold: i6, edges: o5 } = n5;
              return o5.some((t6) => "left" === t6 ? e6.x - r6.left < i6 : "right" === t6 ? r6.right - e6.x < i6 : "top" === t6 ? e6.y - r6.top < i6 : "bottom" === t6 && r6.bottom - e6.y < i6);
            })(r5, a5, n4) ? 0 : n4.strength * i5 : 0)) <= 0 ? -1 : o4;
          })({ node: i4, pos: a4, depth: r4, parent: u3, index: c3, isFirst: 0 === c3, isLast: c3 === d3 - 1, $pos: o3, view: e4 }, s3, n3.edgeDetection, t3);
          if (h3 < 0) return null;
          let p3 = e4.nodeDOM(a4);
          return { node: i4, pos: a4, depth: r4, score: h3, dom: p3 };
        }).filter((e5) => null !== e5);
        if (0 === a3.length) return null;
        a3.sort((e5, t4) => t4.score !== e5.score ? t4.score - e5.score : t4.depth - e5.depth);
        let l3 = a3[0];
        return l3.dom ? { node: l3.node, pos: l3.pos, dom: l3.dom } : null;
      })(a2, { x: c2, y: d2 }, s2);
      return e3 ? { resultElement: e3.dom, resultNode: e3.node, pos: e3.pos } : { resultElement: null, resultNode: null, pos: null };
    }
    let h2 = a2.root.elementsFromPoint(c2, d2);
    if (Array.prototype.some.call(h2, (e3) => {
      if (!a2.dom.contains(e3)) return false;
      let n3 = (function(e4, t3) {
        let n4 = e4;
        for (; (null == n4 ? void 0 : n4.parentElement) && n4.parentElement !== t3.dom; ) n4 = n4.parentElement;
        return (null == n4 ? void 0 : n4.parentElement) === t3.dom ? n4 : void 0;
      })(e3, a2);
      return !!n3 && (t2 = n3, true);
    }), !t2) return { resultElement: null, resultNode: null, pos: null };
    try {
      n2 = a2.posAtDOM(t2, 0);
    } catch {
      return { resultElement: null, resultNode: null, pos: null };
    }
    let p2 = l2.doc.nodeAt(n2);
    if (!p2) {
      let e3 = l2.doc.resolve(n2), r3 = e3.parent;
      return { resultElement: t2, resultNode: r3, pos: e3.start() };
    }
    return { resultElement: t2, resultNode: p2, pos: n2 };
  };
  function b(e2) {
    var t2;
    null == (t2 = e2.parentNode) || t2.removeChild(e2);
  }
  var w = (e2, t2) => {
    let n2 = e2.resolve(t2), { depth: r2 } = n2;
    return 0 === r2 ? t2 : n2.pos - n2.parentOffset - 1;
  }, x = (e2, t2) => {
    let n2 = e2.nodeAt(t2), r2 = e2.resolve(t2), { depth: i2 } = r2, o2 = n2;
    for (; i2 > 0; ) {
      let e3 = r2.node(i2);
      0 == (i2 -= 1) && (o2 = e3);
    }
    return o2;
  }, k = (e2, t2) => {
    let n2 = a.pJ.getState(e2);
    return n2 ? (0, a.Bw)(t2, n2.type, n2.binding.mapping) : null;
  }, E = (e2, t2) => {
    let n2 = a.pJ.getState(e2);
    return n2 ? (0, a.bL)(n2.doc, n2.type, t2, n2.binding.mapping) || 0 : -1;
  }, S = (e2, t2) => {
    let n2 = t2;
    for (; (null == n2 ? void 0 : n2.parentNode) && n2.parentNode !== e2.dom; ) n2 = n2.parentNode;
    return n2;
  }, C = new s.hs("dragHandle"), F = ({ pluginKey: e2 = C, element: t2, editor: n2, computePositionConfig: a2, getReferencedVirtualElement: l2, onNodeChange: u2, onElementDragStart: c2, onElementDragEnd: h2, nestedOptions: f2 }) => {
    let m2, g2 = document.createElement("div"), v2 = false, y2 = null, F2 = -1, A2 = null, T2 = null;
    function O2() {
      t2 && (t2.style.visibility = "hidden", t2.style.pointerEvents = "none");
    }
    function M2(e3) {
      let n3 = (null == l2 ? void 0 : l2()) || { getBoundingClientRect: () => e3.getBoundingClientRect() };
      (0, i.rD)(n3, t2, a2).then((e4) => {
        Object.assign(t2.style, { position: e4.strategy, left: `${e4.x}px`, top: `${e4.y}px` });
      });
    }
    function R2(e3) {
      null == c2 || c2(e3), (function(e4, t3, n3, r2) {
        let i2, o2, { view: a3 } = t3;
        if (!e4.dataTransfer) return;
        let { empty: l3, $from: u3, $to: c3 } = a3.state.selection, h3 = (function(e5, t4, n4, r3) {
          let { doc: i3 } = t4.view.state;
          if ((null == n4 ? void 0 : n4.enabled) && (null == r3 ? void 0 : r3.node) && r3.pos >= 0) {
            let e6 = r3.pos, t5 = r3.pos + r3.node.nodeSize;
            return [{ $from: i3.resolve(e6), $to: i3.resolve(t5) }];
          }
          let o3 = D({ editor: t4, x: e5.clientX, y: e5.clientY, direction: "right", nestedOptions: n4 });
          return o3.resultNode && null !== o3.pos ? d(i3.resolve(o3.pos), i3.resolve(o3.pos + o3.resultNode.nodeSize), 0) : [];
        })(e4, t3, n3, r2), f3 = d(u3, c3, 0), m3 = f3.some((e5) => h3.find((t4) => t4.$from === e5.$from && t4.$to === e5.$to)), g3 = l3 || !m3 ? h3 : f3;
        if (!g3.length) return;
        let { tr: v3 } = a3.state, y3 = document.createElement("div"), w2 = g3[0].$from.pos, x2 = g3[g3.length - 1].$to.pos;
        (null == n3 ? void 0 : n3.enabled) && (null == r2 ? void 0 : r2.node) ? (i2 = a3.state.doc.slice(w2, x2), o2 = s.nh.create(a3.state.doc, w2)) : i2 = (o2 = p.create(a3.state.doc, w2, x2)).content(), g3.forEach((e5) => {
          let t4 = (function(e6) {
            let t5 = e6.cloneNode(true), n4 = [e6, ...Array.from(e6.getElementsByTagName("*"))], r3 = [t5, ...Array.from(t5.getElementsByTagName("*"))];
            return n4.forEach((e7, t6) => {
              r3[t6].style.cssText = (function(e8) {
                let t7 = "", n5 = getComputedStyle(e8);
                for (let e9 = 0; e9 < n5.length; e9 += 1) t7 += `${n5[e9]}:${n5.getPropertyValue(n5[e9])};`;
                return t7;
              })(e7);
            }), t5;
          })(a3.nodeDOM(e5.$from.pos));
          y3.append(t4);
        }), y3.style.position = "absolute", y3.style.top = "-10000px", document.body.append(y3), e4.dataTransfer.clearData(), e4.dataTransfer.setDragImage(y3, 0, 0), a3.dragging = { slice: i2, move: true }, v3.setSelection(o2), a3.dispatch(v3), document.addEventListener("drop", () => b(y3), { once: true });
      })(e3, n2, f2, { node: y2, pos: F2 }), t2 && (t2.dataset.dragging = "true"), setTimeout(() => {
        t2 && (t2.style.pointerEvents = "none");
      }, 0);
    }
    function I(e3) {
      null == h2 || h2(e3), O2(), t2 && (t2.style.pointerEvents = "auto", t2.dataset.dragging = "false");
    }
    function B() {
      if ((0, r.gm)()) {
        let e3 = n2.view.dom;
        requestAnimationFrame(() => {
          e3.isContentEditable && (e3.contentEditable = "false", e3.contentEditable = "true");
        });
      }
    }
    return t2.addEventListener("dragstart", R2), t2.addEventListener("dragend", I), document.addEventListener("drop", B), g2.appendChild(t2), { unbind() {
      t2.removeEventListener("dragstart", R2), t2.removeEventListener("dragend", I), document.removeEventListener("drop", B), A2 && (cancelAnimationFrame(A2), A2 = null, T2 = null);
    }, plugin: new s.k_({ key: "string" == typeof e2 ? new s.hs(e2) : e2, state: { init: () => ({ locked: false }), apply(e3, r2, i2, s2) {
      let a3 = e3.getMeta("lockDragHandle"), l3 = e3.getMeta("hideDragHandle");
      if (void 0 !== a3 && (v2 = a3), l3) return O2(), v2 = false, y2 = null, F2 = -1, null == u2 || u2({ editor: n2, node: null, pos: -1 }), r2;
      if (e3.docChanged && -1 !== F2 && t2) if ((0, o.f)(e3)) {
        let e4 = E(s2, m2);
        e4 !== F2 && (F2 = e4);
      } else {
        let t3 = e3.mapping.map(F2);
        t3 !== F2 && (m2 = k(s2, F2 = t3));
      }
      return r2;
    } }, view: (e3) => {
      var r2;
      return t2.draggable = true, t2.style.pointerEvents = "auto", t2.dataset.dragging = "false", null == (r2 = n2.view.dom.parentElement) || r2.appendChild(g2), g2.style.pointerEvents = "none", g2.style.position = "absolute", g2.style.top = "0", g2.style.left = "0", { update(r3, i2) {
        if (!t2) return;
        if (!n2.isEditable) return void O2();
        if (v2 ? t2.draggable = false : t2.draggable = true, e3.state.doc.eq(i2.doc) || -1 === F2) return;
        let o2 = e3.nodeDOM(F2);
        if ((o2 = S(e3, o2)) === e3.dom || (null == o2 ? void 0 : o2.nodeType) !== 1) return;
        let s2 = e3.posAtDOM(o2, 0), a3 = x(n2.state.doc, s2), l3 = w(n2.state.doc, s2);
        y2 = a3, F2 = l3, m2 = k(e3.state, F2), null == u2 || u2({ editor: n2, node: y2, pos: F2 }), M2(o2);
      }, destroy() {
        t2.removeEventListener("dragstart", R2), t2.removeEventListener("dragend", I), document.removeEventListener("drop", B), A2 && (cancelAnimationFrame(A2), A2 = null, T2 = null), t2 && b(g2);
      } };
    }, props: { handleDOMEvents: { keydown: (e3) => !!t2 && !v2 && (e3.hasFocus() && (O2(), y2 = null, F2 = -1, null == u2 || u2({ editor: n2, node: null, pos: -1 })), false), mouseleave: (e3, t3) => !v2 && (t3.target && !g2.contains(t3.relatedTarget) && (O2(), y2 = null, F2 = -1, null == u2 || u2({ editor: n2, node: null, pos: -1 })), false), mousemove: (e3, r2) => !!t2 && !v2 && (T2 = { x: r2.clientX, y: r2.clientY }, !A2 && (A2 = requestAnimationFrame(() => {
      if (A2 = null, !T2) return;
      let { x: r3, y: i2 } = T2;
      T2 = null;
      let o2 = D({ x: r3, y: i2, direction: "right", editor: n2, nestedOptions: f2 });
      if (!o2.resultElement) return;
      let s2 = o2.resultElement, a3 = o2.resultNode, l3 = o2.pos;
      if (!(null == f2 ? void 0 : f2.enabled)) {
        if ((s2 = S(e3, s2)) === e3.dom || (null == s2 ? void 0 : s2.nodeType) !== 1) return;
        let t3 = e3.posAtDOM(s2, 0);
        a3 = x(n2.state.doc, t3), l3 = w(n2.state.doc, t3);
      }
      a3 !== y2 && (y2 = a3, F2 = null != l3 ? l3 : -1, m2 = k(e3.state, F2), null == u2 || u2({ editor: n2, node: y2, pos: F2 }), M2(s2), (function() {
        if (t2) {
          if (!n2.isEditable) return O2();
          t2.style.visibility = "", t2.style.pointerEvents = "auto";
        }
      })());
    }), false)) } } }) };
  };
  function A(e2) {
    var t2, n2;
    return false === e2 || void 0 === e2 ? { enabled: false, rules: [], defaultRules: true, allowedContainers: void 0, edgeDetection: v("none") } : true === e2 ? { enabled: true, rules: [], defaultRules: true, allowedContainers: void 0, edgeDetection: v("left") } : { enabled: true, rules: null != (t2 = e2.rules) ? t2 : [], defaultRules: null == (n2 = e2.defaultRules) || n2, allowedContainers: e2.allowedContainers, edgeDetection: v(e2.edgeDetection) };
  }
  var T = { placement: "left-start", strategy: "absolute" };
  r.YY.create({ name: "dragHandle", addOptions: () => ({ render() {
    let e2 = document.createElement("div");
    return e2.classList.add("drag-handle"), e2;
  }, computePositionConfig: {}, locked: false, onNodeChange: () => null, onElementDragStart: void 0, onElementDragEnd: void 0, nested: false }), addCommands() {
    return { lockDragHandle: () => ({ editor: e2 }) => (this.options.locked = true, e2.commands.setMeta("lockDragHandle", this.options.locked)), unlockDragHandle: () => ({ editor: e2 }) => (this.options.locked = false, e2.commands.setMeta("lockDragHandle", this.options.locked)), toggleDragHandle: () => ({ editor: e2 }) => (this.options.locked = !this.options.locked, e2.commands.setMeta("lockDragHandle", this.options.locked)) };
  }, addProseMirrorPlugins() {
    let e2 = this.options.render(), t2 = A(this.options.nested);
    return [F({ computePositionConfig: { ...T, ...this.options.computePositionConfig }, getReferencedVirtualElement: this.options.getReferencedVirtualElement, element: e2, editor: this.editor, onNodeChange: this.options.onNodeChange, onElementDragStart: this.options.onElementDragStart, onElementDragEnd: this.options.onElementDragEnd, nestedOptions: t2 }).plugin];
  } });
  var O = n(53239), M = n(80263), R = (e2) => {
    let { className: t2 = "drag-handle", children: n2, editor: r2, pluginKey: i2 = C, onNodeChange: o2, onElementDragStart: s2, onElementDragEnd: a2, computePositionConfig: l2 = T, nested: u2 = false } = e2, [c2, d2] = (0, O.useState)(null), h2 = (0, O.useRef)(null), p2 = (0, O.useMemo)(() => A(u2), [JSON.stringify(u2)]);
    return (0, O.useEffect)(() => {
      let e3 = null;
      return !c2 || r2.isDestroyed ? () => {
        h2.current = null;
      } : (h2.current || (h2.current = (e3 = F({ editor: r2, element: c2, pluginKey: i2, computePositionConfig: { ...T, ...l2 }, onElementDragStart: s2, onElementDragEnd: a2, onNodeChange: o2, nestedOptions: p2 })).plugin, r2.registerPlugin(h2.current)), () => {
        r2.unregisterPlugin(i2), h2.current = null, e3 && (e3.unbind(), e3 = null);
      });
    }, [c2, r2, o2, i2, l2, s2, a2, p2]), (0, M.jsx)("div", { className: t2, style: { visibility: "hidden", position: "absolute" }, "data-dragging": "false", ref: d2, children: n2 });
  };
}, 80334: (e, t, n) => {
  n.d(t, { Am: () => m, Wc: () => x });
  var r = n(97243), i = n(67861), o = n(12059), s = n(12071), a = n(65690), l = n(73857), u = n(94270), c = n(62104), d = n(53239), h = (0, c.nr)(), p = ["text", "search", "url", "tel", "email", "password", "number", "date", "month", "week", "time", "datetime", "datetime-local"], f = /* @__PURE__ */ Symbol("safariFocusAncestor");
  function m(e2) {
    return !!e2 && !!e2[f];
  }
  function g(e2) {
    return "input" === e2.tagName.toLowerCase() && !!e2.type && ("radio" === e2.type || "checkbox" === e2.type);
  }
  function v(e2, t2) {
    return (0, o._q)((n2) => {
      null == e2 || e2(n2), !n2.defaultPrevented && t2 && (n2.stopPropagation(), n2.preventDefault());
    });
  }
  var y = false, D = true;
  function b(e2) {
    let t2 = e2.target;
    t2 && "hasAttribute" in t2 && !t2.hasAttribute("data-focus-visible") && (D = false);
  }
  function w(e2) {
    e2.metaKey || e2.ctrlKey || e2.altKey || (D = true);
  }
  var x = (0, i.ab)(function({ focusable: e2 = true, accessibleWhenDisabled: t2, autoFocus: n2, onFocusVisible: i2, ...c2 }) {
    var m2, x2, k, E, S;
    let C = (0, d.useRef)(null);
    (0, d.useEffect)(() => {
      e2 && (y || ((0, a.dg)("mousedown", b, true), (0, a.dg)("keydown", w, true), y = true));
    }, [e2]), h && (0, d.useEffect)(() => {
      if (!e2) return;
      let t3 = C.current;
      if (!t3 || !g(t3)) return;
      let n3 = "labels" in t3 ? t3.labels : null;
      if (!n3) return;
      let r2 = () => queueMicrotask(() => t3.focus());
      for (let e3 of n3) e3.addEventListener("mouseup", r2);
      return () => {
        for (let e3 of n3) e3.removeEventListener("mouseup", r2);
      };
    }, [e2]);
    let F = e2 && (0, u.$f)(c2), A = !!F && !t2, [T, O] = (0, d.useState)(false);
    (0, d.useEffect)(() => {
      e2 && A && T && O(false);
    }, [e2, A, T]), (0, d.useEffect)(() => {
      if (!e2 || !T) return;
      let t3 = C.current;
      if (!t3 || "undefined" == typeof IntersectionObserver) return;
      let n3 = new IntersectionObserver(() => {
        (0, l.tp)(t3) || O(false);
      });
      return n3.observe(t3), () => n3.disconnect();
    }, [e2, T]);
    let M = v(c2.onKeyPressCapture, F), R = v(c2.onMouseDownCapture, F), I = v(c2.onClickCapture, F), B = c2.onMouseDown, P = (0, o._q)((t3) => {
      if (null == B || B(t3), t3.defaultPrevented || !e2) return;
      let n3 = t3.currentTarget;
      if (!h || (0, a.ho)(t3) || !(0, s.Bm)(n3) && !g(n3)) return;
      let r2 = false, i3 = () => {
        r2 = true;
      };
      n3.addEventListener("focusin", i3, { capture: true, once: true });
      let o2 = (0, l.UK)(n3.parentElement);
      o2 && (o2[f] = true), (0, a.nz)(n3, "mouseup", () => {
        n3.removeEventListener("focusin", i3, true), o2 && (o2[f] = false), r2 || (0, l.do)(n3);
      });
    }), _ = (t3, n3) => {
      if (n3 && (t3.currentTarget = n3), !e2) return;
      let r2 = t3.currentTarget;
      r2 && (0, l.AJ)(r2) && (null == i2 || i2(t3), t3.defaultPrevented || (r2.dataset.focusVisible = "true", O(true)));
    }, N = c2.onKeyDownCapture, $ = (0, o._q)((t3) => {
      if (null == N || N(t3), t3.defaultPrevented || !e2 || T || t3.metaKey || t3.altKey || t3.ctrlKey || !(0, a.uh)(t3)) return;
      let n3 = t3.currentTarget;
      (0, a.nz)(n3, "focusout", () => _(t3, n3));
    }), L = c2.onFocusCapture, j = (0, o._q)((t3) => {
      if (null == L || L(t3), t3.defaultPrevented || !e2) return;
      if (!(0, a.uh)(t3)) return void O(false);
      let n3 = t3.currentTarget;
      D || (function(e3) {
        let { tagName: t4, readOnly: n4, type: r2 } = e3;
        return "TEXTAREA" === t4 && !n4 || "SELECT" === t4 && !n4 || ("INPUT" !== t4 || n4 ? !!e3.isContentEditable || "combobox" === e3.getAttribute("role") && !!e3.dataset.name : p.includes(r2));
      })(t3.target) ? (0, a.nz)(t3.target, "focusout", () => _(t3, n3)) : O(false);
    }), z = c2.onBlur, U = (0, o._q)((t3) => {
      null == z || z(t3), e2 && (0, a.aG)(t3) && (t3.currentTarget.removeAttribute("data-focus-visible"), O(false));
    }), V = (0, d.useContext)(r.g), H = (0, o._q)((t3) => {
      e2 && n2 && t3 && V && queueMicrotask(() => {
        !(0, l.AJ)(t3) && (0, l.tp)(t3) && t3.focus();
      });
    }), q = (0, o.vO)(C), W = e2 && (!q || "button" === q || "summary" === q || "input" === q || "select" === q || "textarea" === q || "a" === q), J = e2 && (!q || "button" === q || "input" === q || "select" === q || "textarea" === q), K = c2.style, Q = (0, d.useMemo)(() => A ? { pointerEvents: "none", ...K } : K, [A, K]);
    return c2 = { "data-focus-visible": e2 && T || void 0, "data-autofocus": n2 || void 0, "aria-disabled": F || void 0, ...c2, ref: (0, o.SV)(C, H, c2.ref), style: Q, tabIndex: (m2 = e2, x2 = A, k = W, E = J, S = c2.tabIndex, m2 ? x2 ? k && !E ? -1 : void 0 : k ? S : S || 0 : S), disabled: !!J && !!A || void 0, contentEditable: F ? void 0 : c2.contentEditable, onKeyPressCapture: M, onClickCapture: I, onMouseDownCapture: R, onMouseDown: P, onKeyDownCapture: $, onFocusCapture: j, onBlur: U }, (0, u.HR)(c2);
  });
  (0, i.Rf)(function(e2) {
    let t2 = x(e2);
    return (0, i.n)("div", t2);
  });
}, 81556: (e, t, n) => {
  var r = n(48031), i = Math.min;
  e.exports = function(e2) {
    var t2 = r(e2);
    return t2 > 0 ? i(t2, 9007199254740991) : 0;
  };
}, 82402: (e, t, n) => {
  n.d(t, { Ay: () => s });
  var r = n(68102), i = n(30131), o = ({ key: e2, editor: t2, onPaste: n2, onDrop: r2, allowedMimeTypes: o2 }) => new i.k_({ key: e2 || new i.hs("fileHandler"), props: { handleDrop(e3, n3) {
    var i2;
    if (!r2 || !(null == (i2 = n3.dataTransfer) ? void 0 : i2.files.length)) return false;
    let s2 = e3.posAtCoords({ left: n3.clientX, top: n3.clientY }), a = Array.from(n3.dataTransfer.files);
    return o2 && (a = a.filter((e4) => o2.includes(e4.type))), 0 !== a.length && (n3.preventDefault(), n3.stopPropagation(), r2(t2, a, (null == s2 ? void 0 : s2.pos) || 0), true);
  }, handlePaste(e3, r3) {
    var i2;
    if (!n2 || !(null == (i2 = r3.clipboardData) ? void 0 : i2.files.length)) return false;
    let s2 = Array.from(r3.clipboardData.files), a = r3.clipboardData.getData("text/html");
    return o2 && (s2 = s2.filter((e4) => o2.includes(e4.type))), 0 !== s2.length && (r3.preventDefault(), r3.stopPropagation(), n2(t2, s2, a), !(a.length > 0));
  } } }), s = r.YY.create({ name: "fileHandler", addOptions: () => ({ onPaste: void 0, onDrop: void 0, allowedMimeTypes: void 0 }), addProseMirrorPlugins() {
    return [o({ key: new i.hs(this.name), editor: this.editor, allowedMimeTypes: this.options.allowedMimeTypes, onDrop: this.options.onDrop, onPaste: this.options.onPaste })];
  } });
}, 82514: (e, t, n) => {
  var r = n(30930), i = n(1604), o = n(26827), s = n(18461);
  e.exports = function(e2, t2, n2) {
    for (var a = i(t2), l = s.f, u = o.f, c = 0; c < a.length; c++) {
      var d = a[c];
      r(e2, d) || n2 && r(n2, d) || l(e2, d, u(t2, d));
    }
  };
}, 82733: (e, t, n) => {
  var r = n(58759), i = n(33192), o = n(48799), s = n(94574), a = n(85128), l = n(30073), u = TypeError, c = l("toPrimitive");
  e.exports = function(e2, t2) {
    if (!i(e2) || o(e2)) return e2;
    var n2, l2 = s(e2, c);
    if (l2) {
      if (void 0 === t2 && (t2 = "default"), !i(n2 = r(l2, e2, t2)) || o(n2)) return n2;
      throw new u("Can't convert object to primitive value");
    }
    return void 0 === t2 && (t2 = "number"), a(e2, t2);
  };
}, 83191: (e, t, n) => {
  var r = n(35998), i = Object;
  e.exports = function(e2) {
    return i(r(e2));
  };
}, 83553: (e) => {
  e.exports = false;
}, 83602: (e, t, n) => {
  var r = n(98876), i = Function.prototype, o = i.call, s = r && i.bind.bind(o, o);
  e.exports = r ? s : function(e2) {
    return function() {
      return o.apply(e2, arguments);
    };
  };
}, 84474: (e, t, n) => {
  n.r(t), n.d(t, { create: () => r, first: () => o, from: () => s, toArray: () => i });
  let r = () => /* @__PURE__ */ new Set(), i = (e2) => Array.from(e2), o = (e2) => e2.values().next().value ?? void 0, s = (e2) => new Set(e2);
}, 84660: (e, t, n) => {
  n.d(t, { v: () => w });
  var r = n(73503), i = n(67861), o = n(53239);
  (0, o.createContext)(null), (0, o.createContext)(null);
  var s = (0, i.B0)([r.ws], [r.aN]), a = s.useContext;
  s.useScopedContext, s.useProviderContext, s.ContextProvider, s.ScopedContextProvider;
  var l = n(2482), u = n(64155), c = n(32617), d = n(12059), h = n(62104), p = n(41829), f = n(12022), m = n(52012), g = n(94270), v = (0, h.nr)() && (0, h.CN)();
  function y({ tag: e2, ...t2 } = {}) {
    let n2 = (0, m.od)(t2.store, (0, m.Up)(e2, ["value", "rtl"]));
    (0, m.UE)(t2, n2);
    let r2 = null == e2 ? void 0 : e2.getState(), i2 = null == n2 ? void 0 : n2.getState(), o2 = (0, g.Jh)(t2.activeId, null == i2 ? void 0 : i2.activeId, t2.defaultActiveId, null), s2 = (0, f.z)({ ...t2, activeId: o2, includesBaseElement: (0, g.Jh)(t2.includesBaseElement, null == i2 ? void 0 : i2.includesBaseElement, true), orientation: (0, g.Jh)(t2.orientation, null == i2 ? void 0 : i2.orientation, "vertical"), focusLoop: (0, g.Jh)(t2.focusLoop, null == i2 ? void 0 : i2.focusLoop, true), focusWrap: (0, g.Jh)(t2.focusWrap, null == i2 ? void 0 : i2.focusWrap, true), virtualFocus: (0, g.Jh)(t2.virtualFocus, null == i2 ? void 0 : i2.virtualFocus, true) }), a2 = (0, p.N)({ ...t2, placement: (0, g.Jh)(t2.placement, null == i2 ? void 0 : i2.placement, "bottom-start") }), l2 = (0, g.Jh)(t2.value, null == i2 ? void 0 : i2.value, t2.defaultValue, ""), u2 = (0, g.Jh)(t2.selectedValue, null == i2 ? void 0 : i2.selectedValue, null == r2 ? void 0 : r2.values, t2.defaultSelectedValue, ""), c2 = Array.isArray(u2), d2 = { ...s2.getState(), ...a2.getState(), value: l2, selectedValue: u2, resetValueOnSelect: (0, g.Jh)(t2.resetValueOnSelect, null == i2 ? void 0 : i2.resetValueOnSelect, c2), resetValueOnHide: (0, g.Jh)(t2.resetValueOnHide, null == i2 ? void 0 : i2.resetValueOnHide, c2 && !e2), activeValue: null == i2 ? void 0 : i2.activeValue }, h2 = (0, m.y$)(d2, s2, a2, n2);
    return v && (0, m.mj)(h2, () => (0, m.OH)(h2, ["virtualFocus"], () => {
      h2.setState("virtualFocus", false);
    })), (0, m.mj)(h2, () => {
      if (e2) return (0, g.cy)((0, m.OH)(h2, ["selectedValue"], (t3) => {
        Array.isArray(t3.selectedValue) && e2.setValues(t3.selectedValue);
      }), (0, m.OH)(e2, ["values"], (e3) => {
        h2.setState("selectedValue", e3.values);
      }));
    }), (0, m.mj)(h2, () => (0, m.OH)(h2, ["resetValueOnHide", "mounted"], (e3) => {
      e3.resetValueOnHide && (e3.mounted || h2.setState("value", l2));
    })), (0, m.mj)(h2, () => (0, m.OH)(h2, ["open"], (e3) => {
      e3.open || (h2.setState("activeId", o2), h2.setState("moves", 0));
    })), (0, m.mj)(h2, () => (0, m.OH)(h2, ["moves", "activeId"], (e3, t3) => {
      e3.moves === t3.moves && h2.setState("activeValue", void 0);
    })), (0, m.mj)(h2, () => (0, m.vA)(h2, ["moves", "renderedItems"], (e3, t3) => {
      if (e3.moves === t3.moves) return;
      let { activeId: n3 } = h2.getState(), r3 = s2.item(n3);
      h2.setState("activeValue", null == r3 ? void 0 : r3.value);
    })), { ...a2, ...s2, ...h2, tag: e2, setValue: (e3) => h2.setState("value", e3), resetValue: () => h2.setState("value", d2.value), setSelectedValue: (e3) => h2.setState("selectedValue", e3) };
  }
  var D = n(8912), b = n(80263);
  function w(e2 = {}) {
    let t2 = (function(e3 = {}) {
      var t3;
      e3 = (function(e4) {
        let t4 = a();
        return e4 = { ...e4, tag: void 0 !== e4.tag ? e4.tag : t4 }, (0, u.YC)(e4);
      })(e3);
      let [n2, r2] = (0, c.Pj)(y, e3);
      return t3 = e3, (0, d.w5)(r2, [t3.tag]), (0, c.Tz)(n2, t3, "value", "setValue"), (0, c.Tz)(n2, t3, "selectedValue", "setSelectedValue"), (0, c.Tz)(n2, t3, "resetValueOnHide"), (0, c.Tz)(n2, t3, "resetValueOnSelect"), Object.assign((0, u.YO)((0, l.o)(n2, r2, t3), r2, t3), { tag: t3.tag });
    })(e2);
    return (0, b.jsx)(D.CE, { value: t2, children: e2.children });
  }
}, 85033: (e) => {
  var t = String;
  e.exports = function(e2) {
    try {
      return t(e2);
    } catch (e3) {
      return "Object";
    }
  };
}, 85128: (e, t, n) => {
  var r = n(58759), i = n(77191), o = n(33192), s = TypeError;
  e.exports = function(e2, t2) {
    var n2, a;
    if ("string" === t2 && i(n2 = e2.toString) && !o(a = r(n2, e2)) || i(n2 = e2.valueOf) && !o(a = r(n2, e2)) || "string" !== t2 && i(n2 = e2.toString) && !o(a = r(n2, e2))) return a;
    throw new s("Can't convert object to primitive value");
  };
}, 86178: (e, t, n) => {
  var r = n(83602), i = 0, o = Math.random(), s = r(1.1.toString);
  e.exports = function(e2) {
    return "Symbol(" + (void 0 === e2 ? "" : e2) + ")_" + s(++i + o, 36);
  };
}, 86379: (e, t, n) => {
  n.d(t, { A: () => x });
  var r = n(16880), i = n(53239), o = n(29773), s = function(e2) {
    var t2 = i.useRef(e2);
    return (0, o.A)(function() {
      t2.current = e2;
    }), t2;
  }, a = function(e2, t2) {
    if ("function" == typeof e2) return void e2(t2);
    e2.current = t2;
  }, l = function(e2, t2) {
    var n2 = i.useRef();
    return i.useCallback(function(r2) {
      e2.current = r2, n2.current && a(n2.current, null), n2.current = t2, t2 && a(t2, r2);
    }, [t2]);
  }, u = { "min-height": "0", "max-height": "none", height: "0", visibility: "hidden", overflow: "hidden", position: "absolute", "z-index": "-1000", top: "0", right: "0", display: "block" }, c = function(e2) {
    Object.keys(u).forEach(function(t2) {
      e2.style.setProperty(t2, u[t2], "important");
    });
  }, d = null, h = function(e2, t2) {
    var n2 = e2.scrollHeight;
    return "border-box" === t2.sizingStyle.boxSizing ? n2 + t2.borderSize : n2 - t2.paddingSize;
  }, p = function() {
  }, f = ["borderBottomWidth", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "boxSizing", "fontFamily", "fontSize", "fontStyle", "fontWeight", "letterSpacing", "lineHeight", "paddingBottom", "paddingLeft", "paddingRight", "paddingTop", "tabSize", "textIndent", "textRendering", "textTransform", "width", "wordBreak", "wordSpacing", "scrollbarGutter"], m = !!document.documentElement.currentStyle, g = function(e2) {
    var t2 = window.getComputedStyle(e2);
    if (null === t2) return null;
    var n2 = f.reduce(function(e3, n3) {
      return e3[n3] = t2[n3], e3;
    }, {}), r2 = n2.boxSizing;
    if ("" === r2) return null;
    m && "border-box" === r2 && (n2.width = parseFloat(n2.width) + parseFloat(n2.borderRightWidth) + parseFloat(n2.borderLeftWidth) + parseFloat(n2.paddingRight) + parseFloat(n2.paddingLeft) + "px");
    var i2 = parseFloat(n2.paddingBottom) + parseFloat(n2.paddingTop), o2 = parseFloat(n2.borderBottomWidth) + parseFloat(n2.borderTopWidth);
    return { sizingStyle: n2, paddingSize: i2, borderSize: o2 };
  };
  function v(e2, t2, n2) {
    var r2 = s(n2);
    i.useLayoutEffect(function() {
      var n3 = function(e3) {
        return r2.current(e3);
      };
      if (e2) return e2.addEventListener(t2, n3), function() {
        return e2.removeEventListener(t2, n3);
      };
    }, []);
  }
  var y = function(e2, t2) {
    v(document.body, "reset", function(n2) {
      e2.current.form === n2.target && t2(n2);
    });
  }, D = function(e2) {
    v(window, "resize", e2);
  }, b = function(e2) {
    v(document.fonts, "loadingdone", e2);
  }, w = ["cacheMeasurements", "maxRows", "minRows", "onChange", "onHeightChange"], x = i.forwardRef(function(e2, t2) {
    var n2 = e2.cacheMeasurements, o2 = e2.maxRows, s2 = e2.minRows, a2 = e2.onChange, u2 = void 0 === a2 ? p : a2, f2 = e2.onHeightChange, m2 = void 0 === f2 ? p : f2, v2 = (function(e3, t3) {
      if (null == e3) return {};
      var n3 = {};
      for (var r2 in e3) if ({}.hasOwnProperty.call(e3, r2)) {
        if (-1 !== t3.indexOf(r2)) continue;
        n3[r2] = e3[r2];
      }
      return n3;
    })(e2, w), x2 = void 0 !== v2.value, k = i.useRef(null), E = l(k, t2), S = i.useRef(0), C = i.useRef(), F = function() {
      var e3 = k.current, t3 = n2 && C.current ? C.current : g(e3);
      if (t3) {
        C.current = t3;
        var r2, i2, a3, l2, u3, p2, f3, v3, y2, D2, b2, w2 = (r2 = e3.value || e3.placeholder || "x", void 0 === (i2 = s2) && (i2 = 1), void 0 === (a3 = o2) && (a3 = 1 / 0), d || ((d = document.createElement("textarea")).setAttribute("tabindex", "-1"), d.setAttribute("aria-hidden", "true"), c(d)), null === d.parentNode && document.body.appendChild(d), l2 = t3.paddingSize, u3 = t3.borderSize, f3 = (p2 = t3.sizingStyle).boxSizing, Object.keys(p2).forEach(function(e4) {
          d.style[e4] = p2[e4];
        }), c(d), d.value = r2, v3 = h(d, t3), d.value = r2, v3 = h(d, t3), d.value = "x", D2 = (y2 = d.scrollHeight - l2) * i2, "border-box" === f3 && (D2 = D2 + l2 + u3), v3 = Math.max(D2, v3), b2 = y2 * a3, "border-box" === f3 && (b2 = b2 + l2 + u3), [v3 = Math.min(b2, v3), y2]), x3 = w2[0], E2 = w2[1];
        S.current !== x3 && (S.current = x3, e3.style.setProperty("height", x3 + "px", "important"), m2(x3, { rowHeight: E2 }));
      }
    };
    return i.useLayoutEffect(F), y(k, function() {
      if (!x2) {
        var e3 = k.current.value;
        requestAnimationFrame(function() {
          var t3 = k.current;
          t3 && e3 !== t3.value && F();
        });
      }
    }), D(F), b(F), i.createElement("textarea", (0, r.A)({}, v2, { onChange: function(e3) {
      x2 || F(), u2(e3);
    }, ref: E }));
  });
}, 87437: (e, t, n) => {
  n.d(t, { XI: () => h });
  var r = n(68102), i = n(30131), o = n(72904);
  function s(e2, t2) {
    return t2 ? ["width", `${Math.max(t2, e2)}px`] : ["min-width", `${e2}px`];
  }
  function a(e2, t2, n2, r2, i2, o2) {
    var a2;
    let l2 = 0, u2 = true, c2 = t2.firstChild, d2 = e2.firstChild;
    if (null !== d2) for (let e3 = 0, n3 = 0; e3 < d2.childCount; e3 += 1) {
      let { colspan: a3, colwidth: h3 } = d2.child(e3).attrs;
      for (let e4 = 0; e4 < a3; e4 += 1, n3 += 1) {
        let a4 = i2 === n3 ? o2 : h3 && h3[e4], d3 = a4 ? `${a4}px` : "";
        if (l2 += a4 || r2, a4 || (u2 = false), c2) {
          if (c2.style.width !== d3) {
            let [e5, t3] = s(r2, a4);
            c2.style.setProperty(e5, t3);
          }
          c2 = c2.nextSibling;
        } else {
          let e5 = document.createElement("col"), [n4, i3] = s(r2, a4);
          e5.style.setProperty(n4, i3), t2.appendChild(e5);
        }
      }
    }
    for (; c2; ) {
      let e3 = c2.nextSibling;
      null == (a2 = c2.parentNode) || a2.removeChild(c2), c2 = e3;
    }
    let h2 = e2.attrs.style && "string" == typeof e2.attrs.style && /\bwidth\s*:/i.test(e2.attrs.style);
    u2 && !h2 ? (n2.style.width = `${l2}px`, n2.style.minWidth = "") : (n2.style.width = "", n2.style.minWidth = `${l2}px`);
  }
  var l = class {
    constructor(e2, t2) {
      this.node = e2, this.cellMinWidth = t2, this.dom = document.createElement("div"), this.dom.className = "tableWrapper", this.table = this.dom.appendChild(document.createElement("table")), e2.attrs.style && (this.table.style.cssText = e2.attrs.style), this.colgroup = this.table.appendChild(document.createElement("colgroup")), a(e2, this.colgroup, this.table, t2), this.contentDOM = this.table.appendChild(document.createElement("tbody"));
    }
    update(e2) {
      return e2.type === this.node.type && (this.node = e2, a(e2, this.colgroup, this.table, this.cellMinWidth), true);
    }
    ignoreMutation(e2) {
      let t2 = e2.target, n2 = this.dom.contains(t2), r2 = this.contentDOM.contains(t2);
      return !!n2 && !r2 && ("attributes" === e2.type || "childList" === e2.type || "characterData" === e2.type);
    }
  };
  function u(e2, t2) {
    return t2 ? e2.createChecked(null, t2) : e2.createAndFill();
  }
  var c = ({ editor: e2 }) => {
    let { selection: t2 } = e2.state;
    if (!(t2 instanceof o.rn)) return false;
    let n2 = 0, i2 = (0, r.eL)(t2.ranges[0].$from, (e3) => "table" === e3.type.name);
    return null == i2 || i2.node.descendants((e3) => {
      if ("table" === e3.type.name) return false;
      ["tableCell", "tableHeader"].includes(e3.type.name) && (n2 += 1);
    }), n2 === t2.ranges.length && (e2.commands.deleteTable(), true);
  }, d = function(e2, t2, n2 = {}) {
    var r2;
    let i2 = null != (r2 = n2.cellLineSeparator) ? r2 : "";
    if (!e2 || !e2.content || 0 === e2.content.length) return "";
    let o2 = [];
    e2.content.forEach((e3) => {
      let n3 = [];
      e3.content && e3.content.forEach((e4) => {
        let r3 = "", o3 = ((e4.content && Array.isArray(e4.content) && e4.content.length > 1 ? e4.content.map((e5) => t2.renderChildren(e5)).join(i2) : e4.content ? t2.renderChildren(e4.content) : "") || "").replace(/\s+/g, " ").trim(), s3 = "tableHeader" === e4.type;
        n3.push({ text: o3, isHeader: s3 });
      }), o2.push(n3);
    });
    let s2 = o2.reduce((e3, t3) => Math.max(e3, t3.length), 0);
    if (0 === s2) return "";
    let a2 = Array(s2).fill(0);
    o2.forEach((e3) => {
      var t3;
      for (let n3 = 0; n3 < s2; n3 += 1) {
        let r3 = ((null == (t3 = e3[n3]) ? void 0 : t3.text) || "").length;
        r3 > a2[n3] && (a2[n3] = r3), a2[n3] < 3 && (a2[n3] = 3);
      }
    });
    let l2 = (e3, t3) => e3 + " ".repeat(Math.max(0, t3 - e3.length)), u2 = o2[0], c2 = u2.some((e3) => e3.isHeader), d2 = "\n", h2 = Array(s2).fill(0).map((e3, t3) => c2 && u2[t3] && u2[t3].text || "");
    return d2 += `| ${h2.map((e3, t3) => l2(e3, a2[t3])).join(" | ")} |
| ${a2.map((e3) => "-".repeat(Math.max(3, e3))).join(" | ")} |
`, (c2 ? o2.slice(1) : o2).forEach((e3) => {
      d2 += `| ${Array(s2).fill(0).map((t3, n3) => l2(e3[n3] && e3[n3].text || "", a2[n3])).join(" | ")} |
`;
    }), d2;
  }, h = r.bP.create({ name: "table", addOptions: () => ({ HTMLAttributes: {}, resizable: false, renderWrapper: false, handleWidth: 5, cellMinWidth: 25, View: l, lastColumnResizable: true, allowTableNodeSelection: false }), content: "tableRow+", tableRole: "table", isolating: true, group: "block", parseHTML: () => [{ tag: "table" }], renderHTML({ node: e2, HTMLAttributes: t2 }) {
    let { colgroup: n2, tableWidth: i2, tableMinWidth: o2 } = (function(e3, t3, n3, r2) {
      let i3 = 0, o3 = true, a3 = [], l3 = e3.firstChild;
      if (!l3) return {};
      for (let e4 = 0, n4 = 0; e4 < l3.childCount; e4 += 1) {
        let { colspan: r3, colwidth: u2 } = l3.child(e4).attrs;
        for (let e5 = 0; e5 < r3; e5 += 1, n4 += 1) {
          let r4 = void 0 === n4 ? void 0 : u2 && u2[e5];
          i3 += r4 || t3, r4 || (o3 = false);
          let [l4, c2] = s(t3, r4);
          a3.push(["col", { style: `${l4}: ${c2}` }]);
        }
      }
      return { colgroup: ["colgroup", {}, ...a3], tableWidth: o3 ? `${i3}px` : "", tableMinWidth: o3 ? "" : `${i3}px` };
    })(e2, this.options.cellMinWidth), a2 = t2.style, l2 = ["table", (0, r.KV)(this.options.HTMLAttributes, t2, { style: a2 || (i2 ? `width: ${i2}` : `min-width: ${o2}`) }), n2, ["tbody", 0]];
    return this.options.renderWrapper ? ["div", { class: "tableWrapper" }, l2] : l2;
  }, parseMarkdown: (e2, t2) => {
    let n2 = [];
    if (e2.header) {
      let r2 = [];
      e2.header.forEach((e3) => {
        r2.push(t2.createNode("tableHeader", {}, [{ type: "paragraph", content: t2.parseInline(e3.tokens) }]));
      }), n2.push(t2.createNode("tableRow", {}, r2));
    }
    return e2.rows && e2.rows.forEach((e3) => {
      let r2 = [];
      e3.forEach((e4) => {
        r2.push(t2.createNode("tableCell", {}, [{ type: "paragraph", content: t2.parseInline(e4.tokens) }]));
      }), n2.push(t2.createNode("tableRow", {}, r2));
    }), t2.createNode("table", void 0, n2);
  }, renderMarkdown: (e2, t2) => d(e2, t2), addCommands: () => ({ insertTable: ({ rows: e2 = 3, cols: t2 = 3, withHeaderRow: n2 = true } = {}) => ({ tr: r2, dispatch: o2, editor: s2 }) => {
    let a2 = (function(e3, t3, n3, r3, i2) {
      let o3 = (function(e4) {
        if (e4.cached.tableNodeTypes) return e4.cached.tableNodeTypes;
        let t4 = {};
        return Object.keys(e4.nodes).forEach((n4) => {
          let r4 = e4.nodes[n4];
          r4.spec.tableRole && (t4[r4.spec.tableRole] = r4);
        }), e4.cached.tableNodeTypes = t4, t4;
      })(e3), s3 = [], a3 = [];
      for (let e4 = 0; e4 < n3; e4 += 1) {
        let e5 = u(o3.cell, void 0);
        if (e5 && a3.push(e5), r3) {
          let e6 = u(o3.header_cell, void 0);
          e6 && s3.push(e6);
        }
      }
      let l2 = [];
      for (let e4 = 0; e4 < t3; e4 += 1) l2.push(o3.row.createChecked(null, r3 && 0 === e4 ? s3 : a3));
      return o3.table.createChecked(null, l2);
    })(s2.schema, e2, t2, n2);
    if (o2) {
      let e3 = r2.selection.from + 1;
      r2.replaceSelectionWith(a2).scrollIntoView().setSelection(i.U3.near(r2.doc.resolve(e3)));
    }
    return true;
  }, addColumnBefore: () => ({ state: e2, dispatch: t2 }) => (0, o.RC)(e2, t2), addColumnAfter: () => ({ state: e2, dispatch: t2 }) => (0, o.GU)(e2, t2), deleteColumn: () => ({ state: e2, dispatch: t2 }) => (0, o.gR)(e2, t2), addRowBefore: () => ({ state: e2, dispatch: t2 }) => (0, o.JD)(e2, t2), addRowAfter: () => ({ state: e2, dispatch: t2 }) => (0, o.gC)(e2, t2), deleteRow: () => ({ state: e2, dispatch: t2 }) => (0, o.aR)(e2, t2), deleteTable: () => ({ state: e2, dispatch: t2 }) => (0, o.kG)(e2, t2), mergeCells: () => ({ state: e2, dispatch: t2 }) => (0, o.w7)(e2, t2), splitCell: () => ({ state: e2, dispatch: t2 }) => (0, o.L0)(e2, t2), toggleHeaderColumn: () => ({ state: e2, dispatch: t2 }) => (0, o.iS)("column")(e2, t2), toggleHeaderRow: () => ({ state: e2, dispatch: t2 }) => (0, o.iS)("row")(e2, t2), toggleHeaderCell: () => ({ state: e2, dispatch: t2 }) => (0, o._G)(e2, t2), mergeOrSplit: () => ({ state: e2, dispatch: t2 }) => !!(0, o.w7)(e2, t2) || (0, o.L0)(e2, t2), setCellAttribute: (e2, t2) => ({ state: n2, dispatch: r2 }) => (0, o.i4)(e2, t2)(n2, r2), goToNextCell: () => ({ state: e2, dispatch: t2 }) => (0, o.D8)(1)(e2, t2), goToPreviousCell: () => ({ state: e2, dispatch: t2 }) => (0, o.D8)(-1)(e2, t2), fixTables: () => ({ state: e2, dispatch: t2 }) => (t2 && (0, o.rP)(e2), true), setCellSelection: (e2) => ({ tr: t2, dispatch: n2 }) => {
    if (n2) {
      let n3 = o.rn.create(t2.doc, e2.anchorCell, e2.headCell);
      t2.setSelection(n3);
    }
    return true;
  } }), addKeyboardShortcuts() {
    return { Tab: () => !!this.editor.commands.goToNextCell() || !!this.editor.can().addRowAfter() && this.editor.chain().addRowAfter().goToNextCell().run(), "Shift-Tab": () => this.editor.commands.goToPreviousCell(), Backspace: c, "Mod-Backspace": c, Delete: c, "Mod-Delete": c };
  }, addProseMirrorPlugins() {
    return [...this.options.resizable && this.editor.isEditable ? [(0, o.AL)({ handleWidth: this.options.handleWidth, cellMinWidth: this.options.cellMinWidth, defaultCellMinWidth: this.options.cellMinWidth, View: this.options.View, lastColumnResizable: this.options.lastColumnResizable })] : [], (0, o.LF)({ allowTableNodeSelection: this.options.allowTableNodeSelection })];
  }, extendNodeSchema(e2) {
    let t2 = { name: e2.name, options: e2.options, storage: e2.storage };
    return { tableRole: (0, r.gk)((0, r.iI)(e2, "tableRole", t2)) };
  } });
}, 87580: (e, t, n) => {
  n(68042), e.exports = n(78507)("Array", "findLast");
}, 88010: (e, t, n) => {
  n.d(t, { A: () => i });
  var r = n(68102), i = r.CU.create({ name: "superscript", addOptions: () => ({ HTMLAttributes: {} }), parseHTML: () => [{ tag: "sup" }, { style: "vertical-align", getAttrs: (e2) => "super" === e2 && null }], renderHTML({ HTMLAttributes: e2 }) {
    return ["sup", (0, r.KV)(this.options.HTMLAttributes, e2), 0];
  }, addCommands() {
    return { setSuperscript: () => ({ commands: e2 }) => e2.setMark(this.name), toggleSuperscript: () => ({ commands: e2 }) => e2.toggleMark(this.name), unsetSuperscript: () => ({ commands: e2 }) => e2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-.": () => this.editor.commands.toggleSuperscript() };
  } });
}, 88194: (e, t, n) => {
  var r = n(73430), i = n(26827).f, o = n(10975), s = n(46998), a = n(717), l = n(82514), u = n(65510);
  e.exports = function(e2, t2) {
    var n2, c, d, h, p, f = e2.target, m = e2.global, g = e2.stat;
    if (n2 = m ? r : g ? r[f] || a(f, {}) : r[f] && r[f].prototype) for (c in t2) {
      if (h = t2[c], d = e2.dontCallGetSet ? (p = i(n2, c)) && p.value : n2[c], !u(m ? c : f + (g ? "." : "#") + c, e2.forced) && void 0 !== d) {
        if (typeof h == typeof d) continue;
        l(h, d);
      }
      (e2.sham || d && d.sham) && o(h, "sham", true), s(n2, c, h, e2);
    }
  };
}, 88406: (e, t, n) => {
  n.d(t, { h: () => o });
  var r = n(52012), i = n(94270);
  function o(e2 = {}) {
    let t2 = (0, r.od)(e2.store, (0, r.cJ)(e2.disclosure, ["contentElement", "disclosureElement"]));
    (0, r.UE)(e2, t2);
    let n2 = null == t2 ? void 0 : t2.getState(), s = (0, i.Jh)(e2.open, null == n2 ? void 0 : n2.open, e2.defaultOpen, false), a = (0, i.Jh)(e2.animated, null == n2 ? void 0 : n2.animated, false), l = { open: s, animated: a, animating: !!a && s, mounted: s, contentElement: (0, i.Jh)(null == n2 ? void 0 : n2.contentElement, null), disclosureElement: (0, i.Jh)(null == n2 ? void 0 : n2.disclosureElement, null) }, u = (0, r.y$)(l, t2);
    return (0, r.mj)(u, () => (0, r.OH)(u, ["animated", "animating"], (e3) => {
      e3.animated || u.setState("animating", false);
    })), (0, r.mj)(u, () => (0, r.B1)(u, ["open"], () => {
      u.getState().animated && u.setState("animating", true);
    })), (0, r.mj)(u, () => (0, r.OH)(u, ["open", "animating"], (e3) => {
      u.setState("mounted", e3.open || e3.animating);
    })), { ...u, disclosure: e2.disclosure, setOpen: (e3) => u.setState("open", e3), show: () => u.setState("open", true), hide: () => u.setState("open", false), toggle: () => u.setState("open", (e3) => !e3), stopAnimation: () => u.setState("animating", false), setContentElement: (e3) => u.setState("contentElement", e3), setDisclosureElement: (e3) => u.setState("disclosureElement", e3) };
  }
}, 88409: (e, t, n) => {
  n.r(t), n.d(t, { assign: () => i, create: () => r, deepFreeze: () => g, equalFlat: () => f, every: () => h, forEach: () => s, freeze: () => m, hasProperty: () => p, isEmpty: () => d, keys: () => o, length: () => l, map: () => a, size: () => u, some: () => c });
  let r = () => /* @__PURE__ */ Object.create(null), i = Object.assign, o = Object.keys, s = (e2, t2) => {
    for (let n2 in e2) t2(e2[n2], n2);
  }, a = (e2, t2) => {
    let n2 = [];
    for (let r2 in e2) n2.push(t2(e2[r2], r2));
    return n2;
  }, l = (e2) => o(e2).length, u = (e2) => o(e2).length, c = (e2, t2) => {
    for (let n2 in e2) if (t2(e2[n2], n2)) return true;
    return false;
  }, d = (e2) => {
    for (let t2 in e2) return false;
    return true;
  }, h = (e2, t2) => {
    for (let n2 in e2) if (!t2(e2[n2], n2)) return false;
    return true;
  }, p = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2), f = (e2, t2) => e2 === t2 || u(e2) === u(t2) && h(e2, (e3, n2) => (void 0 !== e3 || p(t2, n2)) && t2[n2] === e3), m = Object.freeze, g = (e2) => {
    for (let t2 in e2) {
      let n2 = e2[t2];
      ("object" == typeof n2 || "function" == typeof n2) && g(e2[t2]);
    }
    return m(e2);
  };
}, 88890: (e, t, n) => {
  n.d(t, { yL: () => a, gZ: () => l });
  var r = n(31763);
  crypto.subtle;
  let i = crypto.getRandomValues.bind(crypto), o = Math.random, s = () => i(new Uint32Array(1))[0], a = (e2) => e2[r.RI(o() * e2.length)], l = () => "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e2) => (e2 ^ s() & 15 >> e2 / 4).toString(16));
}, 90623: (e, t, n) => {
  function r(e2) {
    let t2 = [];
    for (let n2 of e2) t2.push(...n2);
    return t2;
  }
  function i(e2) {
    return e2.slice().reverse();
  }
  n.d(t, { M9: () => r, q7: () => i });
}, 91027: (e, t, n) => {
  n.r(t), n.d(t, { Observable: () => a, ObservableV2: () => s });
  var r = n(78240), i = n(84474), o = n(39039);
  class s {
    constructor() {
      this._observers = r.create();
    }
    on(e2, t2) {
      return r.setIfUndefined(this._observers, e2, i.create).add(t2), t2;
    }
    once(e2, t2) {
      let n2 = (...r2) => {
        this.off(e2, n2), t2(...r2);
      };
      this.on(e2, n2);
    }
    off(e2, t2) {
      let n2 = this._observers.get(e2);
      void 0 !== n2 && (n2.delete(t2), 0 === n2.size && this._observers.delete(e2));
    }
    emit(e2, t2) {
      return o.from((this._observers.get(e2) || r.create()).values()).forEach((e3) => e3(...t2));
    }
    destroy() {
      this._observers = r.create();
    }
  }
  class a {
    constructor() {
      this._observers = r.create();
    }
    on(e2, t2) {
      r.setIfUndefined(this._observers, e2, i.create).add(t2);
    }
    once(e2, t2) {
      let n2 = (...r2) => {
        this.off(e2, n2), t2(...r2);
      };
      this.on(e2, n2);
    }
    off(e2, t2) {
      let n2 = this._observers.get(e2);
      void 0 !== n2 && (n2.delete(t2), 0 === n2.size && this._observers.delete(e2));
    }
    emit(e2, t2) {
      return o.from((this._observers.get(e2) || r.create()).values()).forEach((e3) => e3(...t2));
    }
    destroy() {
      this._observers = r.create();
    }
  }
}, 93034: (e, t, n) => {
  var r = n(99190), i = n(25959), o = n(83191), s = n(4606), a = function(e2) {
    var t2 = 1 === e2;
    return function(n2, a2, l) {
      for (var u, c = o(n2), d = i(c), h = s(d), p = r(a2, l); h-- > 0; ) if (p(u = d[h], h, c)) switch (e2) {
        case 0:
          return u;
        case 1:
          return h;
      }
      return t2 ? -1 : void 0;
    };
  };
  e.exports = { findLast: a(0), findLastIndex: a(1) };
}, 93066: (e, t, n) => {
  n.d(t, { W: () => F });
  var r = n(46947), i = n(17551), o = n(27281), s = n(93390), a = n(32617), l = n(67861), u = n(12059), c = n(94270), d = n(53239), h = n(80263), p = (0, l.ab)(function({ store: e2, alwaysVisible: t2, composite: n2, ...l2 }) {
    let p2 = (0, r.jj)();
    e2 = e2 || p2, (0, c.V1)(e2, false);
    let f2 = e2.parent, m2 = e2.menubar, g2 = !!f2, v2 = (0, u.Bi)(l2.id), y2 = l2.onKeyDown, D2 = e2.useState((e3) => e3.placement.split("-")[0]), b2 = e2.useState((e3) => "both" === e3.orientation ? void 0 : e3.orientation), w2 = "vertical" !== b2, x2 = (0, a.O$)(m2, (e3) => !!e3 && "vertical" !== e3.orientation), k2 = (0, u._q)((t3) => {
      if (null == y2 || y2(t3), !t3.defaultPrevented) {
        if (g2 || m2 && !w2) {
          let n3 = { ArrowRight: () => "left" === D2 && !w2, ArrowLeft: () => "right" === D2 && !w2, ArrowUp: () => "bottom" === D2 && w2, ArrowDown: () => "top" === D2 && w2 }[t3.key];
          if (null == n3 ? void 0 : n3()) return t3.stopPropagation(), t3.preventDefault(), null == e2 ? void 0 : e2.hide();
        }
        if (m2) {
          let e3 = { ArrowRight: () => {
            if (x2) return m2.next();
          }, ArrowLeft: () => {
            if (x2) return m2.previous();
          }, ArrowDown: () => {
            if (!x2) return m2.next();
          }, ArrowUp: () => {
            if (!x2) return m2.previous();
          } }[t3.key], n3 = null == e3 ? void 0 : e3();
          void 0 !== n3 && (t3.stopPropagation(), t3.preventDefault(), m2.move(n3));
        }
      }
    });
    l2 = (0, u.w7)(l2, (t3) => (0, h.jsx)(r.Gq, { value: e2, children: t3 }), [e2]);
    let E2 = (function({ store: e3, ...t3 }) {
      let [n3, r2] = (0, d.useState)(void 0), i2 = t3["aria-label"], o2 = (0, a.O$)(e3, "disclosureElement"), s2 = (0, a.O$)(e3, "contentElement");
      return (0, d.useEffect)(() => {
        if (o2) s2 && (i2 || s2.hasAttribute("aria-label") ? r2(void 0) : o2.id && r2(o2.id));
      }, [i2, o2, s2]), n3;
    })({ store: e2, ...l2 }), S2 = e2.useState("mounted"), C2 = (0, o.dK)(S2, l2.hidden, t2), F2 = C2 ? { ...l2.style, display: "none" } : l2.style;
    l2 = { id: v2, "aria-labelledby": E2, hidden: C2, ...l2, ref: (0, u.SV)(v2 ? e2.setContentElement : null, l2.ref), style: F2, onKeyDown: k2 };
    let A = !!e2.combobox;
    return (n2 = null != n2 ? n2 : !A) && (l2 = { role: "menu", "aria-orientation": b2, ...l2 }), l2 = (0, s.T)({ store: e2, composite: n2, ...l2 }), l2 = (0, i.g)({ store: e2, typeahead: !A, ...l2 });
  });
  function f(e2) {
    return [e2.clientX, e2.clientY];
  }
  function m(e2, t2) {
    let [n2, r2] = e2, i2 = false, o2 = t2.length;
    for (let e3 = 0, s2 = o2 - 1; e3 < o2; s2 = e3++) {
      let [a2, l2] = t2[e3], [u2, c2] = t2[s2], [, d2] = t2[0 === s2 ? o2 - 1 : s2 - 1] || [0, 0], h2 = (l2 - c2) * (n2 - a2) - (a2 - u2) * (r2 - l2);
      if (c2 < l2) {
        if (r2 >= c2 && r2 < l2) {
          if (0 === h2) return true;
          h2 > 0 && (r2 === c2 ? r2 > d2 && (i2 = !i2) : i2 = !i2);
        }
      } else if (l2 < c2) {
        if (r2 > l2 && r2 <= c2) {
          if (0 === h2) return true;
          h2 < 0 && (r2 === c2 ? r2 < d2 && (i2 = !i2) : i2 = !i2);
        }
      } else if (r2 === l2 && (n2 >= u2 && n2 <= a2 || n2 >= a2 && n2 <= u2)) return true;
    }
    return i2;
  }
  function g(e2, t2) {
    let n2 = e2.getBoundingClientRect(), { top: r2, right: i2, bottom: o2, left: s2 } = n2, [a2, l2] = (function(e3, t3) {
      let { top: n3, right: r3, bottom: i3, left: o3 } = t3, [s3, a3] = e3;
      return [s3 < o3 ? "left" : s3 > r3 ? "right" : null, a3 < n3 ? "top" : a3 > i3 ? "bottom" : null];
    })(t2, n2), u2 = [t2];
    return a2 ? ("top" !== l2 && u2.push(["left" === a2 ? s2 : i2, r2]), u2.push(["left" === a2 ? i2 : s2, r2]), u2.push(["left" === a2 ? i2 : s2, o2]), "bottom" !== l2 && u2.push(["left" === a2 ? s2 : i2, o2])) : "top" === l2 ? (u2.push([s2, r2]), u2.push([s2, o2]), u2.push([i2, o2]), u2.push([i2, r2])) : (u2.push([s2, o2]), u2.push([s2, r2]), u2.push([i2, r2]), u2.push([i2, o2])), u2;
  }
  (0, l.Rf)(function(e2) {
    let t2 = p(e2);
    return (0, l.n)("div", t2);
  });
  var v = n(65900), y = n(7423), D = n(52364), b = n(12071), w = n(65690), x = n(73857), k = n(52012), E = (0, d.createContext)(null), S = (0, l.ab)(function({ store: e2, modal: t2 = false, portal: n2 = !!t2, hideOnEscape: r2 = true, hideOnHoverOutside: i2 = true, disablePointerEventsOnApproach: o2 = !!i2, ...s2 }) {
    let a2 = (0, v.Kw)();
    e2 = e2 || a2, (0, c.V1)(e2, false);
    let l2 = (0, d.useRef)(null), [p2, D2] = (0, d.useState)([]), S2 = (0, d.useRef)(0), C2 = (0, d.useRef)(null), { portalRef: F2, domReady: A } = (0, u.TE)(n2, s2.portalRef), T = (0, u.P$)(), O = !!i2, M = (0, u.O4)(i2), R = !!o2, I = (0, u.O4)(o2), B = e2.useState("open"), P = e2.useState("mounted");
    (0, d.useEffect)(() => {
      if (!A || !P || !O && !R) return;
      let t3 = l2.current;
      if (t3) return (0, c.cy)((0, w.dg)("mousemove", (n3) => {
        if (!e2 || !T()) return;
        let { anchorElement: r3, hideTimeout: i3, timeout: o3 } = e2.getState(), s3 = C2.current, [a3] = n3.composedPath();
        if ((function e3(t4, n4, r4, i4) {
          return !!(0, x.oW)(n4) || !!t4 && !!((0, b.gR)(n4, t4) || r4 && (0, b.gR)(r4, t4) || (null == i4 ? void 0 : i4.some((n5) => e3(t4, n5, r4))));
        })(a3, t3, r3, p2)) {
          C2.current = a3 && r3 && (0, b.gR)(r3, a3) ? f(n3) : null, window.clearTimeout(S2.current), S2.current = 0;
          return;
        }
        if (!S2.current) {
          if (s3) {
            let e3 = f(n3);
            if (m(e3, g(t3, s3))) {
              if (C2.current = e3, !I(n3)) return;
              n3.preventDefault(), n3.stopPropagation();
              return;
            }
          }
          M(n3) && (S2.current = window.setTimeout(() => {
            S2.current = 0, null == e2 || e2.hide();
          }, null != i3 ? i3 : o3));
        }
      }, true), () => clearTimeout(S2.current));
    }, [e2, T, A, P, O, R, p2, I, M]), (0, d.useEffect)(() => {
      if (!A || !P || !R) return;
      let e3 = (e4) => {
        let t3 = l2.current;
        if (!t3) return;
        let n3 = C2.current;
        if (!n3) return;
        let r3 = g(t3, n3);
        if (m(f(e4), r3)) {
          if (!I(e4)) return;
          e4.preventDefault(), e4.stopPropagation();
        }
      };
      return (0, c.cy)((0, w.dg)("mouseenter", e3, true), (0, w.dg)("mouseover", e3, true), (0, w.dg)("mouseout", e3, true), (0, w.dg)("mouseleave", e3, true));
    }, [A, P, R, I]), (0, d.useEffect)(() => {
      A && (B || null == e2 || e2.setAutoFocusOnShow(false));
    }, [e2, A, B]);
    let _ = (0, u.hX)(B);
    (0, d.useEffect)(() => {
      if (A) return () => {
        _.current || null == e2 || e2.setAutoFocusOnShow(false);
      };
    }, [e2, A]);
    let N = (0, d.useContext)(E);
    (0, u.UQ)(() => {
      if (t2 || !n2 || !P || !A) return;
      let e3 = l2.current;
      if (e3) return null == N ? void 0 : N(e3);
    }, [t2, n2, P, A]);
    let $ = (0, d.useCallback)((e3) => {
      D2((t4) => [...t4, e3]);
      let t3 = null == N ? void 0 : N(e3);
      return () => {
        D2((t4) => t4.filter((t5) => t5 !== e3)), null == t3 || t3();
      };
    }, [N]);
    s2 = { ...s2 = (0, u.w7)(s2, (t3) => (0, h.jsx)(v.n0, { value: e2, children: (0, h.jsx)(E.Provider, { value: $, children: t3 }) }), [e2, $]), ref: (0, u.SV)(l2, s2.ref) }, s2 = (function({ store: e3, ...t3 }) {
      let [n3, r3] = (0, d.useState)(false), i3 = e3.useState("mounted");
      (0, d.useEffect)(() => {
        i3 || r3(false);
      }, [i3]);
      let o3 = t3.onFocus, s3 = (0, u._q)((e4) => {
        null == o3 || o3(e4), e4.defaultPrevented || r3(true);
      }), a3 = (0, d.useRef)(null);
      return (0, d.useEffect)(() => (0, k.OH)(e3, ["anchorElement"], (e4) => {
        a3.current = e4.anchorElement;
      }), []), t3 = { autoFocusOnHide: n3, finalFocus: a3, ...t3, onFocus: s3 };
    })({ store: e2, ...s2 });
    let L = e2.useState((e3) => t2 || e3.autoFocusOnShow);
    return s2 = (0, y.f)({ store: e2, modal: t2, portal: n2, autoFocusOnShow: L, ...s2, portalRef: F2, hideOnEscape: (t3) => !(0, c.zO)(r2, t3) && (requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        null == e2 || e2.hide();
      });
    }), true) });
  });
  (0, D.AV)((0, l.Rf)(function(e2) {
    let t2 = S(e2);
    return (0, l.n)("div", t2);
  }), v.Kw);
  var C = (0, l.ab)(function({ store: e2, modal: t2 = false, portal: n2 = !!t2, hideOnEscape: i2 = true, autoFocusOnShow: o2 = true, hideOnHoverOutside: s2, alwaysVisible: l2, ...h2 }) {
    let f2 = (0, r.jj)();
    e2 = e2 || f2, (0, c.V1)(e2, false);
    let m2 = (0, d.useRef)(null), g2 = e2.parent, v2 = e2.menubar, y2 = !!g2, D2 = !!v2 && !y2;
    h2 = { ...h2, ref: (0, u.SV)(m2, h2.ref) };
    let { "aria-labelledby": b2, ...k2 } = p({ store: e2, alwaysVisible: l2, ...h2 });
    h2 = k2;
    let [E2, C2] = (0, d.useState)(), F2 = e2.useState("autoFocusOnShow"), A = e2.useState("initialFocus"), T = e2.useState("baseElement"), O = e2.useState("renderedItems");
    (0, d.useEffect)(() => {
      let e3 = false;
      return C2((t3) => {
        var n3, r2, i3;
        if (e3 || !F2) return;
        if (null == (n3 = null == t3 ? void 0 : t3.current) ? void 0 : n3.isConnected) return t3;
        let o3 = (0, d.createRef)();
        switch (A) {
          case "first":
            o3.current = (null == (r2 = O.find((e4) => !e4.disabled && e4.element)) ? void 0 : r2.element) || null;
            break;
          case "last":
            o3.current = (null == (i3 = [...O].reverse().find((e4) => !e4.disabled && e4.element)) ? void 0 : i3.element) || null;
            break;
          default:
            o3.current = T;
        }
        return o3;
      }), () => {
        e3 = true;
      };
    }, [e2, F2, A, O, T]);
    let M = !y2 && t2, R = !!o2, I = !!E2 || !!h2.initialFocus || !!M, B = (0, a.O$)(e2.combobox || e2, "contentElement"), P = (0, a.O$)((null == g2 ? void 0 : g2.combobox) || g2, "contentElement"), _ = (0, d.useMemo)(() => {
      if (!P || !B) return;
      let e3 = B.getAttribute("role"), t3 = P.getAttribute("role");
      if ("menu" !== t3 && "menubar" !== t3 || "menu" !== e3) return P;
    }, [B, P]);
    return void 0 !== _ && (h2 = { preserveTabOrderAnchor: _, ...h2 }), h2 = S({ store: e2, alwaysVisible: l2, initialFocus: E2, autoFocusOnShow: R ? I && o2 : F2 || !!M, ...h2, hideOnEscape: (t3) => !(0, c.zO)(i2, t3) && (null == e2 || e2.hideAll(), true), hideOnHoverOutside(t3) {
      let n3 = null == e2 ? void 0 : e2.getState().disclosureElement;
      return !!("function" == typeof s2 ? s2(t3) : null != s2 ? s2 : !!y2 || !!D2 && (!n3 || !(0, x.oW)(n3))) && (!!t3.defaultPrevented || !y2 || !n3 || ((0, w.rC)(n3, "mouseout", t3), !(0, x.oW)(n3) || (requestAnimationFrame(() => {
        (0, x.oW)(n3) || null == e2 || e2.hide();
      }), false)));
    }, modal: M, portal: n2, backdrop: !y2 && h2.backdrop }), h2 = { "aria-labelledby": b2, ...h2 };
  }), F = (0, D.AV)((0, l.Rf)(function(e2) {
    let t2 = C(e2);
    return (0, l.n)("div", t2);
  }), r.jj);
}, 93390: (e, t, n) => {
  n.d(t, { T: () => g });
  var r = n(50258), i = n(73503), o = n(80334), s = n(67861), a = n(12059), l = n(90623), u = n(12071), c = n(65690), d = n(73857), h = n(94270), p = n(53239), f = n(80263);
  function m(e2, t2, n2) {
    return (0, a._q)((i2) => {
      var o2;
      if (null == t2 || t2(i2), i2.defaultPrevented || i2.isPropagationStopped() || !(0, c.uh)(i2) || "Shift" === i2.key || "Control" === i2.key || "Alt" === i2.key || "Meta" === i2.key || (function(e3) {
        let t3 = e3.target;
        return (!t3 || !!(0, u.mB)(t3)) && 1 === e3.key.length && !e3.ctrlKey && !e3.metaKey;
      })(i2)) return;
      let s2 = e2.getState(), a2 = null == (o2 = (0, r.hZ)(e2, s2.activeId)) ? void 0 : o2.element;
      if (!a2) return;
      let { view: l2, ...d2 } = i2;
      a2 !== (null == n2 ? void 0 : n2.current) && a2.focus(), (0, c.sz)(a2, i2.type, d2) || i2.preventDefault(), i2.currentTarget.contains(a2) && i2.stopPropagation();
    });
  }
  var g = (0, s.ab)(function({ store: e2, composite: t2 = true, focusOnMove: n2 = t2, moveOnKeyPress: s2 = true, ...g2 }) {
    let v = (0, i.Lf)();
    e2 = e2 || v, (0, h.V1)(e2, false);
    let y = (0, p.useRef)(null), D = (0, p.useRef)(null), b = (function(e3) {
      let [t3, n3] = (0, p.useState)(false), i2 = (0, p.useCallback)(() => n3(true), []), o2 = e3.useState((t4) => (0, r.hZ)(e3, t4.activeId));
      return (0, p.useEffect)(() => {
        let e4 = null == o2 ? void 0 : o2.element;
        t3 && e4 && (n3(false), e4.focus({ preventScroll: true }));
      }, [o2, t3]), i2;
    })(e2), w = e2.useState("moves"), [, x] = (0, a.XB)(t2 ? e2.setBaseElement : null);
    (0, p.useEffect)(() => {
      var i2;
      if (!e2 || !w || !t2 || !n2) return;
      let { activeId: o2 } = e2.getState(), s3 = null == (i2 = (0, r.hZ)(e2, o2)) ? void 0 : i2.element;
      s3 && (0, d.WA)(s3);
    }, [e2, w, t2, n2]), (0, a.UQ)(() => {
      if (!e2 || !w || !t2) return;
      let { baseElement: n3, activeId: r2 } = e2.getState();
      if (null !== r2 || !n3) return;
      let i2 = D.current;
      D.current = null, i2 && (0, c.c$)(i2, { relatedTarget: n3 }), (0, d.AJ)(n3) || n3.focus();
    }, [e2, w, t2]);
    let k = e2.useState("activeId"), E = e2.useState("virtualFocus");
    (0, a.UQ)(() => {
      var n3;
      if (!e2 || !t2 || !E) return;
      let i2 = D.current;
      if (D.current = null, !i2) return;
      let o2 = (null == (n3 = (0, r.hZ)(e2, k)) ? void 0 : n3.element) || (0, u.bq)(i2);
      o2 !== i2 && (0, c.c$)(i2, { relatedTarget: o2 });
    }, [e2, k, E, t2]);
    let S = m(e2, g2.onKeyDownCapture, D), C = m(e2, g2.onKeyUpCapture, D), F = g2.onFocusCapture, A = (0, a._q)((t3) => {
      if (null == F || F(t3), t3.defaultPrevented || !e2) return;
      let { virtualFocus: n3 } = e2.getState();
      if (!n3) return;
      let i2 = t3.relatedTarget, o2 = (0, r.Qh)(t3.currentTarget);
      (0, c.uh)(t3) && o2 && (t3.stopPropagation(), D.current = i2);
    }), T = g2.onFocus, O = (0, a._q)((n3) => {
      if (null == T || T(n3), n3.defaultPrevented || !t2 || !e2) return;
      let { relatedTarget: i2 } = n3, { virtualFocus: o2 } = e2.getState();
      o2 ? (0, c.uh)(n3) && !(0, r.WZ)(e2, i2) && queueMicrotask(b) : (0, c.uh)(n3) && e2.setActiveId(null);
    }), M = g2.onBlurCapture, R = (0, a._q)((t3) => {
      var n3;
      if (null == M || M(t3), t3.defaultPrevented || !e2) return;
      let { virtualFocus: i2, activeId: o2 } = e2.getState();
      if (!i2) return;
      let s3 = null == (n3 = (0, r.hZ)(e2, o2)) ? void 0 : n3.element, a2 = t3.relatedTarget, l2 = (0, r.WZ)(e2, a2), u2 = D.current;
      D.current = null, (0, c.uh)(t3) && l2 ? (a2 === s3 ? u2 && u2 !== a2 && (0, c.c$)(u2, t3) : s3 ? (0, c.c$)(s3, t3) : u2 && (0, c.c$)(u2, t3), t3.stopPropagation()) : !(0, r.WZ)(e2, t3.target) && s3 && (0, c.c$)(s3, t3);
    }), I = g2.onKeyDown, B = (0, a.O4)(s2), P = (0, a._q)((t3) => {
      var n3;
      if (null == I || I(t3), t3.nativeEvent.isComposing || t3.defaultPrevented || !e2 || !(0, c.uh)(t3)) return;
      let { orientation: i2, renderedItems: o2, activeId: s3 } = e2.getState(), a2 = (0, r.hZ)(e2, s3);
      if (null == (n3 = null == a2 ? void 0 : a2.element) ? void 0 : n3.isConnected) return;
      let d2 = "horizontal" !== i2, h2 = "vertical" !== i2, p2 = o2.some((e3) => !!e3.rowId);
      if (("ArrowLeft" === t3.key || "ArrowRight" === t3.key || "Home" === t3.key || "End" === t3.key) && (0, u.mB)(t3.currentTarget)) return;
      let f2 = { ArrowUp: (p2 || d2) && (() => {
        if (p2) {
          let e3 = (0, r.oi)((0, l.M9)((0, l.q7)((0, r.es)(o2))));
          return null == e3 ? void 0 : e3.id;
        }
        return null == e2 ? void 0 : e2.last();
      }), ArrowRight: (p2 || h2) && e2.first, ArrowDown: (p2 || d2) && e2.first, ArrowLeft: (p2 || h2) && e2.last, Home: e2.first, End: e2.last, PageUp: e2.first, PageDown: e2.last }[t3.key];
      if (f2) {
        let n4 = f2();
        if (void 0 !== n4) {
          if (!B(t3)) return;
          t3.preventDefault(), e2.move(n4);
        }
      }
    });
    g2 = (0, a.w7)(g2, (t3) => (0, f.jsx)(i.ws, { value: e2, children: t3 }), [e2]), g2 = { "aria-activedescendant": e2.useState((n3) => {
      var i2;
      if (e2 && t2 && n3.virtualFocus) return null == (i2 = (0, r.hZ)(e2, n3.activeId)) ? void 0 : i2.id;
    }), ...g2, ref: (0, a.SV)(y, x, g2.ref), onKeyDownCapture: S, onKeyUpCapture: C, onFocusCapture: A, onFocus: O, onBlurCapture: R, onKeyDown: P };
    let _ = e2.useState((e3) => t2 && (e3.virtualFocus || null === e3.activeId));
    return g2 = (0, o.Wc)({ focusable: _, ...g2 });
  });
  (0, s.Rf)(function(e2) {
    let t2 = g(e2);
    return (0, s.n)("div", t2);
  });
}, 93991: (e, t, n) => {
  var r = n(62841), i = n(86178), o = r("keys");
  e.exports = function(e2) {
    return o[e2] || (o[e2] = i(e2));
  };
}, 94270: (e, t, n) => {
  function r(...e2) {
  }
  function i(e2, t2) {
    return "function" == typeof e2 ? e2("function" == typeof t2 ? t2() : t2) : e2;
  }
  function o(e2, t2) {
    return "function" == typeof Object.hasOwn ? Object.hasOwn(e2, t2) : Object.prototype.hasOwnProperty.call(e2, t2);
  }
  function s(...e2) {
    return (...t2) => {
      for (let n2 of e2) "function" == typeof n2 && n2(...t2);
    };
  }
  function a(e2) {
    return e2.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function l(e2, t2) {
    let n2 = { ...e2 };
    for (let e3 of t2) o(n2, e3) && delete n2[e3];
    return n2;
  }
  function u(e2, t2) {
    let n2 = {};
    for (let r2 of t2) o(e2, r2) && (n2[r2] = e2[r2]);
    return n2;
  }
  function c(e2) {
    return e2;
  }
  function d(e2, t2) {
    if (!e2) {
      if ("string" != typeof t2) throw Error("Invariant failed");
      throw Error(t2);
    }
  }
  function h(e2) {
    return Object.keys(e2);
  }
  function p(e2, ...t2) {
    let n2 = "function" == typeof e2 ? e2(...t2) : e2;
    return null != n2 && !n2;
  }
  function f(e2) {
    return e2.disabled || true === e2["aria-disabled"] || "true" === e2["aria-disabled"];
  }
  function m(e2) {
    let t2 = {};
    for (let n2 in e2) void 0 !== e2[n2] && (t2[n2] = e2[n2]);
    return t2;
  }
  function g(...e2) {
    for (let t2 of e2) if (void 0 !== t2) return t2;
  }
  n.d(t, { $f: () => f, D_: () => c, HR: () => m, J2: () => a, Jh: () => g, Qh: () => i, Up: () => u, V1: () => d, cJ: () => l, cy: () => s, lQ: () => r, mQ: () => o, xD: () => h, zO: () => p });
}, 94574: (e, t, n) => {
  var r = n(35094), i = n(9873);
  e.exports = function(e2, t2) {
    var n2 = e2[t2];
    return i(n2) ? void 0 : r(n2);
  };
}, 95064: (e, t, n) => {
  n.d(t, { s: () => D });
  var r = n(53296), i = n(46947), o = n(73503), s = n(67861), a = (0, s.B0)([o.ws], [o.aN]), l = a.useContext;
  a.useScopedContext, a.useProviderContext, a.ContextProvider, a.ScopedContextProvider;
  var u = n(2619), c = n(32617), d = n(12059), h = n(94270), p = n(53239), f = "input", m = (0, s.ab)(function({ store: e2, name: t2, value: n2, checked: r2, ...i2 }) {
    var o2, s2;
    let a2 = l();
    e2 = e2 || a2;
    let m2 = (0, d.Bi)(i2.id), g2 = (0, p.useRef)(null), v2 = (0, c.O$)(e2, (e3) => null != r2 ? r2 : (function(e4, t3) {
      if (void 0 !== t3) return null != e4 && null != t3 ? t3 === e4 : !!t3;
    })(n2, null == e3 ? void 0 : e3.value));
    (0, p.useEffect)(() => {
      m2 && v2 && (null == e2 ? void 0 : e2.getState().activeId) !== m2 && (null == e2 || e2.setActiveId(m2));
    }, [e2, v2, m2]);
    let y2 = i2.onChange, D2 = (o2 = (0, d.vO)(g2, f), s2 = i2.type, "input" === o2 && (!s2 || "radio" === s2)), b = (0, h.$f)(i2), [w, x] = (0, d.CH)();
    (0, p.useEffect)(() => {
      let e3 = g2.current;
      e3 && (D2 || (void 0 !== v2 && (e3.checked = v2), void 0 !== t2 && (e3.name = t2), void 0 !== n2 && (e3.value = `${n2}`)));
    }, [w, D2, v2, t2, n2]);
    let k = (0, d._q)((t3) => {
      if (b) {
        t3.preventDefault(), t3.stopPropagation();
        return;
      }
      (null == e2 ? void 0 : e2.getState().value) !== n2 && (D2 || (t3.currentTarget.checked = true, x()), null == y2 || y2(t3), t3.defaultPrevented || null == e2 || e2.setValue(n2));
    }), E = i2.onClick, S = (0, d._q)((e3) => {
      null == E || E(e3), !e3.defaultPrevented && (D2 || k(e3));
    }), C = i2.onFocus, F = (0, d._q)((t3) => {
      if (null == C || C(t3), t3.defaultPrevented || !D2 || !e2) return;
      let { moves: n3, activeId: r3 } = e2.getState();
      n3 && (m2 && r3 !== m2 || k(t3));
    });
    return i2 = { id: m2, role: D2 ? void 0 : "radio", type: D2 ? "radio" : void 0, "aria-checked": v2, ...i2, ref: (0, d.SV)(g2, i2.ref), onChange: k, onClick: S, onFocus: F }, i2 = (0, u.k)({ store: e2, clickOnEnter: !D2, ...i2 }), (0, h.HR)({ name: D2 ? t2 : void 0, value: D2 ? n2 : void 0, checked: v2, ...i2 });
  });
  (0, s.ph)((0, s.Rf)(function(e2) {
    let t2 = m(e2);
    return (0, s.n)(f, t2);
  }));
  var g = n(80263);
  function v(e2, t2, n2) {
    return void 0 === n2 ? e2 : n2 ? t2 : e2;
  }
  var y = (0, s.ab)(function({ store: e2, name: t2, value: n2, checked: o2, onChange: s2, hideOnClick: a2 = false, ...l2 }) {
    let u2 = (0, i.wI)();
    e2 = e2 || u2, (0, h.V1)(e2, false);
    let c2 = (0, d.nf)(l2.defaultChecked);
    (0, p.useEffect)(() => {
      null == e2 || e2.setValue(t2, (e3 = false) => v(e3, n2, c2));
    }, [e2, t2, n2, c2]), (0, p.useEffect)(() => {
      void 0 !== o2 && (null == e2 || e2.setValue(t2, (e3) => v(e3, n2, o2)));
    }, [e2, t2, n2, o2]);
    let f2 = e2.useState((e3) => e3.values[t2] === n2);
    return l2 = { role: "menuitemradio", ...l2 = (0, d.w7)(l2, (e3) => (0, g.jsx)(i.lY.Provider, { value: !!f2, children: e3 }), [f2]) }, l2 = m({ name: t2, value: n2, checked: f2, onChange(r2) {
      if (null == s2 || s2(r2), r2.defaultPrevented) return;
      let i2 = r2.currentTarget;
      null == e2 || e2.setValue(t2, (e3) => v(e3, n2, null != o2 ? o2 : i2.checked));
    }, ...l2 }), l2 = (0, r.O)({ store: e2, hideOnClick: a2, ...l2 });
  }), D = (0, s.ph)((0, s.Rf)(function(e2) {
    let t2 = y(e2);
    return (0, s.n)("div", t2);
  }));
}, 96079: (e, t, n) => {
  n.d(t, { Ay: () => h });
  var r, i = n(68102), o = n(76629), s = n(30131);
  let a = { randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
  for (var l = new Uint8Array(16), u = [], c = 0; c < 256; ++c) u.push((c + 256).toString(16).slice(1));
  let d = function(e2, t2, n2) {
    if (a.randomUUID && !t2 && !e2) return a.randomUUID();
    var i2 = (e2 = e2 || {}).random || (e2.rng || function() {
      if (!r && !(r = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto))) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return r(l);
    })();
    if (i2[6] = 15 & i2[6] | 64, i2[8] = 63 & i2[8] | 128, t2) {
      n2 = n2 || 0;
      for (var o2 = 0; o2 < 16; ++o2) t2[n2 + o2] = i2[o2];
      return t2;
    }
    return (function(e3, t3 = 0) {
      return (u[e3[t3 + 0]] + u[e3[t3 + 1]] + u[e3[t3 + 2]] + u[e3[t3 + 3]] + "-" + u[e3[t3 + 4]] + u[e3[t3 + 5]] + "-" + u[e3[t3 + 6]] + u[e3[t3 + 7]] + "-" + u[e3[t3 + 8]] + u[e3[t3 + 9]] + "-" + u[e3[t3 + 10]] + u[e3[t3 + 11]] + u[e3[t3 + 12]] + u[e3[t3 + 13]] + u[e3[t3 + 14]] + u[e3[t3 + 15]]).toLowerCase();
    })(i2);
  };
  var h = i.YY.create({ name: "uniqueID", priority: 1e4, addOptions: () => ({ attributeName: "id", types: [], generateID: () => d(), filterTransaction: null, updateDocument: true }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { [this.options.attributeName]: { default: null, parseHTML: (e2) => e2.getAttribute(`data-${this.options.attributeName}`), renderHTML: (e2) => e2[this.options.attributeName] ? { [`data-${this.options.attributeName}`]: e2[this.options.attributeName] } : {} } } }];
  }, onCreate() {
    var e2;
    if (!this.options.updateDocument) return;
    let t2 = [this.editor.extensionManager.extensions.find((e3) => "collaboration" === e3.name), this.editor.extensionManager.extensions.find((e3) => "collaborationCaret" === e3.name)].filter(Boolean).find((e3) => {
      var t3;
      return null == (t3 = null == e3 ? void 0 : e3.options) ? void 0 : t3.provider;
    }), n2 = null == (e2 = null == t2 ? void 0 : t2.options) ? void 0 : e2.provider, r2 = () => {
      let { view: e3, state: t3 } = this.editor, { tr: o2, doc: s2 } = t3, { types: a2, attributeName: l2, generateID: u2 } = this.options;
      (0, i.xe)(s2, (e4) => a2.includes(e4.type.name) && null === e4.attrs[l2]).forEach(({ node: e4, pos: t4 }) => {
        o2.setNodeMarkup(t4, void 0, { ...e4.attrs, [l2]: u2({ node: e4, pos: t4 }) });
      }), o2.setMeta("addToHistory", false), e3.dispatch(o2), n2 && n2.off("synced", r2);
    };
    if (!t2 || !n2) return r2();
    n2.on("synced", r2);
  }, addProseMirrorPlugins() {
    if (!this.options.updateDocument) return [];
    let e2 = null, t2 = false;
    return [new s.k_({ key: new s.hs("uniqueID"), appendTransaction: (e3, t3, n2) => {
      let r2 = e3.some((e4) => e4.docChanged) && !t3.doc.eq(n2.doc), o2 = this.options.filterTransaction && e3.some((e4) => {
        var t4, n3;
        return !(null == (n3 = (t4 = this.options).filterTransaction) ? void 0 : n3.call(t4, e4));
      });
      if (e3.find((e4) => e4.getMeta("y-sync$")) || !r2 || o2) return;
      let { tr: s2 } = n2, { types: a2, attributeName: l2, generateID: u2 } = this.options, c2 = (0, i.T7)(t3.doc, e3), { mapping: d2 } = c2;
      if ((0, i.FF)(c2).forEach(({ newRange: e4 }) => {
        let t4 = (0, i.Nx)(n2.doc, e4, (e5) => a2.includes(e5.type.name)), r3 = t4.map(({ node: e5 }) => e5.attrs[l2]).filter((e5) => null !== e5);
        t4.forEach(({ node: e5, pos: n3 }, i2) => {
          var o3;
          let a3 = null == (o3 = s2.doc.nodeAt(n3)) ? void 0 : o3.attrs[l2];
          if (null === a3) return void s2.setNodeMarkup(n3, void 0, { ...e5.attrs, [l2]: u2({ node: e5, pos: n3 }) });
          let c3 = t4[i2 + 1];
          if (c3 && 0 === e5.content.size) {
            let t5 = s2.doc.nodeAt(c3.pos);
            if ((null == t5 ? void 0 : t5.attrs[l2]) && t5.attrs[l2] !== a3) return;
            s2.setNodeMarkup(c3.pos, void 0, { ...c3.node.attrs, [l2]: a3 }), r3[i2 + 1] = a3;
            let o4 = u2({ node: e5, pos: n3 });
            return s2.setNodeMarkup(n3, void 0, { ...e5.attrs, [l2]: o4 }), r3[i2] = o4, s2;
          }
          let h2 = (function(e6) {
            let t5 = /* @__PURE__ */ new Set(), n4 = /* @__PURE__ */ new Set();
            return e6.forEach((e7) => {
              t5.has(e7) ? n4.add(e7) : t5.add(e7);
            }), Array.from(n4);
          })(r3), { deleted: p } = d2.invert().mapResult(n3);
          p && h2.includes(a3) && s2.setNodeMarkup(n3, void 0, { ...e5.attrs, [l2]: u2({ node: e5, pos: n3 }) });
        });
      }), s2.steps.length) return s2.setStoredMarks(n2.tr.storedMarks), s2.setMeta("__uniqueIDTransaction", true), s2;
    }, view(t3) {
      let n2 = (n3) => {
        var r2;
        e2 = (null == (r2 = t3.dom.parentElement) ? void 0 : r2.contains(n3.target)) ? t3.dom.parentElement : null;
      };
      return window.addEventListener("dragstart", n2), { destroy() {
        window.removeEventListener("dragstart", n2);
      } };
    }, props: { handleDOMEvents: { drop: (n2, r2) => {
      var i2, o2;
      return (e2 !== n2.dom.parentElement || (null == (i2 = r2.dataTransfer) ? void 0 : i2.effectAllowed) === "copyMove" || (null == (o2 = r2.dataTransfer) ? void 0 : o2.effectAllowed) === "copy") && (e2 = null, t2 = true), false;
    }, paste: () => (t2 = true, false) }, transformPasted: (e3) => {
      if (!t2) return e3;
      let { types: n2, attributeName: r2 } = this.options, i2 = (e4) => {
        let t3 = [];
        return e4.forEach((e5) => {
          if (e5.isText) return void t3.push(e5);
          if (!n2.includes(e5.type.name)) return void t3.push(e5.copy(i2(e5.content)));
          let o2 = e5.type.create({ ...e5.attrs, [r2]: null }, i2(e5.content), e5.marks);
          t3.push(o2);
        }), o.FK.from(t3);
      };
      return t2 = false, new o.Ji(i2(e3.content), e3.openStart, e3.openEnd);
    } } })];
  } });
}, 96590: (e, t, n) => {
  let r;
  n.d(t, { Bw: () => nv, v0: () => nE, ZS: () => nT, bL: () => nD, tN: () => nA, Tr: () => nF, vK: () => nb, YZ: () => tG, pJ: () => tH, $J: () => nR, Mj: () => tq, Mu: () => nw });
  var i = n(39231), o = n(12029), s = n(30131), a = n(31763);
  let l = () => /* @__PURE__ */ new Map(), u = (e10, t10, n2) => {
    let r2 = e10.get(t10);
    return void 0 === r2 && e10.set(t10, r2 = n2()), r2;
  }, c = () => /* @__PURE__ */ new Set();
  Array.from;
  let d = (e10, t10) => {
    for (let n2 = 0; n2 < e10.length; n2++) if (!t10(e10[n2], n2, e10)) return false;
    return true;
  }, h = (e10, t10) => {
    for (let n2 = 0; n2 < e10.length; n2++) if (t10(e10[n2], n2, e10)) return true;
    return false;
  }, p = (e10, t10) => {
    let n2 = Array(e10);
    for (let r2 = 0; r2 < e10; r2++) n2[r2] = t10(r2, n2);
    return n2;
  }, f = Array.isArray;
  var m = n(25374);
  let g = /* @__PURE__ */ Symbol("Equality"), v = (e10, t10) => e10 === t10 || !!e10?.[g]?.(t10), y = (e10, t10) => {
    if (e10 === t10) return true;
    if (null == e10 || null == t10 || e10.constructor !== t10.constructor && (e10.constructor || Object) !== (t10.constructor || Object)) return false;
    if (null != e10[g]) return e10[g](t10);
    switch (e10.constructor) {
      case ArrayBuffer:
        e10 = new Uint8Array(e10), t10 = new Uint8Array(t10);
      case Uint8Array:
        if (e10.byteLength !== t10.byteLength) return false;
        for (let n2 = 0; n2 < e10.length; n2++) if (e10[n2] !== t10[n2]) return false;
        break;
      case Set:
        if (e10.size !== t10.size) return false;
        for (let n2 of e10) if (!t10.has(n2)) return false;
        break;
      case Map:
        if (e10.size !== t10.size) return false;
        for (let n2 of e10.keys()) if (!t10.has(n2) || !y(e10.get(n2), t10.get(n2))) return false;
        break;
      case void 0:
      case Object:
        if (m.Ej(e10) !== m.Ej(t10)) return false;
        for (let n2 in e10) if (!m.i5(e10, n2) || !y(e10[n2], t10[n2])) return false;
        break;
      case Array:
        if (e10.length !== t10.length) return false;
        for (let n2 = 0; n2 < e10.length; n2++) if (!y(e10[n2], t10[n2])) return false;
        break;
      default:
        return false;
    }
    return true;
  }, D = () => {
    let e10 = true;
    return (t10, n2) => {
      if (e10) {
        e10 = false;
        try {
          t10();
        } finally {
          e10 = true;
        }
      } else void 0 !== n2 && n2();
    };
  };
  var b = n(76629), w = n(76358);
  let x = (e10) => Error(e10), k = () => {
    throw x("Method unimplemented");
  }, E = () => {
    throw x("Unexpected case");
  };
  var S = n(88890);
  let C = String.fromCharCode;
  String.fromCodePoint, C(65535);
  let F = (e10) => e10.toLowerCase(), A = /^\s*/g, T = (e10) => e10.replace(A, ""), O = /([A-Z])/g, M = (e10, t10) => T(e10.replace(O, (e11) => `${t10}${F(e11)}`)), R = "undefined" != typeof TextEncoder ? new TextEncoder() : null, I = R ? (e10) => R.encode(e10) : (e10) => {
    let t10 = unescape(encodeURIComponent(e10)), n2 = t10.length, r2 = new Uint8Array(n2);
    for (let e11 = 0; e11 < n2; e11++) r2[e11] = t10.codePointAt(e11);
    return r2;
  }, B = "undefined" == typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  B && 1 === B.decode(new Uint8Array()).length && (B = null);
  let P = (e10, t10) => p(t10, () => e10).join(""), _ = (e10) => void 0 === e10 ? null : e10;
  class N {
    constructor() {
      this.map = /* @__PURE__ */ new Map();
    }
    setItem(e10, t10) {
      this.map.set(e10, t10);
    }
    getItem(e10) {
      return this.map.get(e10);
    }
  }
  let $ = new N();
  try {
    "undefined" != typeof localStorage && localStorage && ($ = localStorage);
  } catch (e10) {
  }
  let L = $;
  var j = n(23727);
  let z = void 0 !== j && j.release && /node|io\.js/.test(j.release.name) && "[object process]" === Object.prototype.toString.call(void 0 !== j ? j : 0), U = "undefined" != typeof window && "undefined" != typeof document && !z;
  "undefined" != typeof navigator && /Mac/.test(navigator.platform);
  let V = [], H = () => {
    if (void 0 === r) if (z) {
      r = l();
      let e10 = j.argv, t10 = null;
      for (let n2 = 0; n2 < e10.length; n2++) {
        let i2 = e10[n2];
        "-" === i2[0] ? (null !== t10 && r.set(t10, ""), t10 = i2) : null !== t10 ? (r.set(t10, i2), t10 = null) : V.push(i2);
      }
      null !== t10 && r.set(t10, "");
    } else "object" == typeof location ? (r = l(), (location.search || "?").slice(1).split("&").forEach((e10) => {
      if (0 !== e10.length) {
        let [t10, n2] = e10.split("=");
        r.set(`--${M(t10, "-")}`, n2), r.set(`-${M(t10, "-")}`, n2);
      }
    })) : r = l();
    return r;
  }, q = (e10) => H().has(e10), W = (e10) => z ? _(j.env[e10.toUpperCase().replaceAll("-", "_")]) : _(L.getItem(e10)), J = (e10) => q("--" + e10) || null !== W(e10), K = J("production");
  z && ["true", "1", "2"].includes(j.env.FORCE_COLOR) || !q("--no-colors") && !J("no-color") && (!z || j.stdout.isTTY) && (!z || q("--color") || null !== W("COLORTERM") || (W("TERM") || "").includes("color"));
  let Q = (e10) => e10.next() >= 0.5, Z = (e10, t10, n2) => a.RI(e10.next() * (n2 + 1 - t10) + t10), G = (e10, t10, n2) => a.RI(e10.next() * (n2 + 1 - t10) + t10), X = (e10, t10, n2) => G(e10, t10, n2), ee = (e10) => C(X(e10, 97, 122)), et = (e10, t10 = 0, n2 = 20) => {
    let r2 = X(e10, t10, n2), i2 = "";
    for (let t11 = 0; t11 < r2; t11++) i2 += ee(e10);
    return i2;
  }, en = (e10, t10) => t10[X(e10, 0, t10.length - 1)], er = Number.MAX_SAFE_INTEGER, ei = Number.MIN_SAFE_INTEGER, eo = Number.isInteger || ((e10) => "number" == typeof e10 && isFinite(e10) && a.RI(e10) === e10);
  Number.parseInt;
  let es = /* @__PURE__ */ Symbol("0schema");
  class ea {
    constructor() {
      this._rerrs = [];
    }
    extend(e10, t10, n2, r2 = null) {
      this._rerrs.push({ path: e10, expected: t10, has: n2, message: r2 });
    }
    toString() {
      let e10 = [];
      for (let t10 = this._rerrs.length - 1; t10 > 0; t10--) {
        let n2 = this._rerrs[t10];
        e10.push(P(" ", (this._rerrs.length - t10) * 2) + `${null != n2.path ? `[${n2.path}] ` : ""}${n2.has} doesn't match ${n2.expected}. ${n2.message}`);
      }
      return e10.join("\n");
    }
  }
  let el = (e10, t10) => e10 === t10 || null != e10 && null != t10 && e10.constructor === t10.constructor && (e10[g] ? v(e10, t10) : f(e10) ? d(e10, (e11) => h(t10, (t11) => el(e11, t11))) : !!m.Gv(e10) && m.Si(e10, (e11, n2) => el(e11, t10[n2])));
  class eu {
    static _dilutes = false;
    extends(e10) {
      let [t10, n2] = [this.shape, e10.shape];
      return this.constructor._dilutes && ([n2, t10] = [t10, n2]), el(t10, n2);
    }
    equals(e10) {
      return this.constructor === e10.constructor && y(this.shape, e10.shape);
    }
    [es]() {
      return true;
    }
    [g](e10) {
      return this.equals(e10);
    }
    validate(e10) {
      return this.check(e10);
    }
    check(e10, t10) {
      k();
    }
    get nullable() {
      return eH(this, e6);
    }
    get optional() {
      return new ew(this);
    }
    cast(e10) {
      return e5(e10, this), e10;
    }
    expect(e10) {
      return e5(e10, this), e10;
    }
  }
  class ec extends eu {
    constructor(e10, t10) {
      super(), this.shape = e10, this._c = t10;
    }
    check(e10, t10) {
      let n2 = e10?.constructor === this.shape && (null == this._c || this._c(e10));
      return n2 || t10?.extend(null, this.shape.name, e10?.constructor.name, e10?.constructor !== this.shape ? "Constructor match failed" : "Check failed"), n2;
    }
  }
  let ed = (e10, t10 = null) => new ec(e10, t10);
  ed(ec);
  class eh extends eu {
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      let n2 = this.shape(e10);
      return n2 || t10?.extend(null, "custom prop", e10?.constructor.name, "failed to check custom prop"), n2;
    }
  }
  let ep = (e10) => new eh(e10);
  ed(eh);
  class ef extends eu {
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      let n2 = this.shape.some((t11) => t11 === e10);
      return n2 || t10?.extend(null, this.shape.join(" | "), e10.toString()), n2;
    }
  }
  let em = (...e10) => new ef(e10), eg = ed(ef), ev = RegExp.escape || ((e10) => e10.replace(/[().|&,$^[\]]/g, (e11) => "\\" + e11)), ey = (e10) => e0.check(e10) ? [ev(e10)] : eg.check(e10) ? e10.shape.map((e11) => e11 + "") : eX.check(e10) ? ["[+-]?\\d+.?\\d*"] : e1.check(e10) ? [".*"] : eq.check(e10) ? e10.shape.map(ey).flat(1) : void E();
  class eD extends eu {
    constructor(e10) {
      super(), this.shape = e10, this._r = RegExp("^" + e10.map(ey).map((e11) => `(${e11.join("|")})`).join("") + "$");
    }
    check(e10, t10) {
      let n2 = null != this._r.exec(e10);
      return n2 || t10?.extend(null, this._r.toString(), e10.toString(), "String doesn't match string template."), n2;
    }
  }
  ed(eD);
  let eb = /* @__PURE__ */ Symbol("optional");
  class ew extends eu {
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      let n2 = void 0 === e10 || this.shape.check(e10);
      return n2 || t10?.extend(null, "undefined (optional)", "()"), n2;
    }
    get [eb]() {
      return true;
    }
  }
  let ex = ed(ew);
  class ek extends eu {
    check(e10, t10) {
      return t10?.extend(null, "never", typeof e10), false;
    }
  }
  new ek(), ed(ek);
  class eE extends eu {
    constructor(e10, t10 = false) {
      super(), this.shape = e10, this._isPartial = t10;
    }
    static _dilutes = true;
    get partial() {
      return new eE(this.shape, true);
    }
    check(e10, t10) {
      return null == e10 ? (t10?.extend(null, "object", "null"), false) : m.Si(this.shape, (n2, r2) => {
        let i2 = this._isPartial && !m.i5(e10, r2) || n2.check(e10[r2], t10);
        return i2 || t10?.extend(r2.toString(), n2.toString(), typeof e10[r2], "Object property does not match"), i2;
      });
    }
  }
  let eS = (e10) => new eE(e10), eC = ed(eE), eF = ep((e10) => null != e10 && (e10.constructor === Object || null == e10.constructor));
  class eA extends eu {
    constructor(e10, t10) {
      super(), this.shape = { keys: e10, values: t10 };
    }
    check(e10, t10) {
      return null != e10 && m.Si(e10, (n2, r2) => {
        let i2 = this.shape.keys.check(r2, t10);
        return i2 || t10?.extend(r2 + "", "Record", typeof e10, i2 ? "Key doesn't match schema" : "Value doesn't match value"), i2 && this.shape.values.check(n2, t10);
      });
    }
  }
  let eT = (e10, t10) => new eA(e10, t10), eO = ed(eA);
  class eM extends eu {
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      return null != e10 && m.Si(this.shape, (n2, r2) => {
        let i2 = n2.check(e10[r2], t10);
        return i2 || t10?.extend(r2.toString(), "Tuple", typeof n2), i2;
      });
    }
  }
  let eR = (...e10) => new eM(e10);
  ed(eM);
  class eI extends eu {
    constructor(e10) {
      super(), this.shape = 1 === e10.length ? e10[0] : new eV(e10);
    }
    check(e10, t10) {
      let n2 = f(e10) && d(e10, (e11) => this.shape.check(e11));
      return n2 || t10?.extend(null, "Array", ""), n2;
    }
  }
  let eB = (...e10) => new eI(e10), eP = ed(eI), e_ = ep((e10) => f(e10));
  class eN extends eu {
    constructor(e10, t10) {
      super(), this.shape = e10, this._c = t10;
    }
    check(e10, t10) {
      let n2 = e10 instanceof this.shape && (null == this._c || this._c(e10));
      return n2 || t10?.extend(null, this.shape.name, e10?.constructor.name), n2;
    }
  }
  ed(eN);
  let e$ = ((e10, t10 = null) => new eN(e10, t10))(eu);
  class eL extends eu {
    constructor(e10) {
      super(), this.len = e10.length - 1, this.args = eR(...e10.slice(-1)), this.res = e10[this.len];
    }
    check(e10, t10) {
      let n2 = e10.constructor === Function && e10.length <= this.len;
      return n2 || t10?.extend(null, "function", typeof e10), n2;
    }
  }
  let ej = ed(eL), ez = ep((e10) => "function" == typeof e10);
  class eU extends eu {
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      let n2 = d(this.shape, (n3) => n3.check(e10, t10));
      return n2 || t10?.extend(null, "Intersectinon", typeof e10), n2;
    }
  }
  ed(eU, (e10) => e10.shape.length > 0);
  class eV extends eu {
    static _dilutes = true;
    constructor(e10) {
      super(), this.shape = e10;
    }
    check(e10, t10) {
      let n2 = h(this.shape, (n3) => n3.check(e10, t10));
      return t10?.extend(null, "Union", typeof e10), n2;
    }
  }
  let eH = (...e10) => e10.findIndex((e11) => eq.check(e11)) >= 0 ? eH(...e10.map((e11) => e4(e11)).map((e11) => eq.check(e11) ? e11.shape : [e11]).flat(1)) : 1 === e10.length ? e10[0] : new eV(e10), eq = ed(eV), eW = () => true, eJ = ep(eW), eY = ed(eh, (e10) => e10.shape === eW), eK = ep((e10) => "bigint" == typeof e10), eQ = ep((e10) => e10 === eK), eZ = ep((e10) => "symbol" == typeof e10);
  ep((e10) => e10 === eZ);
  let eG = ep((e10) => "number" == typeof e10), eX = ep((e10) => e10 === eG), e0 = ep((e10) => "string" == typeof e10), e1 = ep((e10) => e10 === e0), e2 = ep((e10) => "boolean" == typeof e10), e3 = ep((e10) => e10 === e2), e8 = em(void 0);
  ed(ef, (e10) => 1 === e10.shape.length && void 0 === e10.shape[0]), em(void 0);
  let e6 = em(null), e7 = ed(ef, (e10) => 1 === e10.shape.length && null === e10.shape[0]);
  ed(Uint8Array), ed(ec, (e10) => e10.shape === Uint8Array);
  let e9 = eH(eG, e0, e6, e8, eK, e2, eZ);
  (() => {
    let e10 = eB(eJ), t10 = eT(e0, eJ), n2 = eH(eG, e0, e6, e2, e10, t10);
    e10.shape = n2, t10.shape.values = n2;
  })();
  let e4 = (e10) => {
    if (e$.check(e10)) return e10;
    if (eF.check(e10)) {
      let t10 = {};
      for (let n2 in e10) t10[n2] = e4(e10[n2]);
      return eS(t10);
    }
    if (e_.check(e10)) return eH(...e10.map(e4));
    if (e9.check(e10)) return em(e10);
    if (ez.check(e10)) return ed(e10);
    E();
  }, e5 = K ? () => {
  } : (e10, t10) => {
    let n2 = new ea();
    if (!t10.check(e10, n2)) throw x(`Expected value to be of type ${t10.constructor.name}.
${n2.toString()}`);
  };
  class te {
    constructor(e10) {
      this.patterns = [], this.$state = e10;
    }
    if(e10, t10) {
      return this.patterns.push({ if: e4(e10), h: t10 }), this;
    }
    else(e10) {
      return this.if(eJ, e10);
    }
    done() {
      return (e10, t10) => {
        for (let n2 = 0; n2 < this.patterns.length; n2++) {
          let r2 = this.patterns[n2];
          if (r2.if.check(e10)) return r2.h(e10, t10);
        }
        throw x("Unhandled pattern");
      };
    }
  }
  let tt = new te(eJ).if(eX, (e10, t10) => Z(t10, ei, er)).if(e1, (e10, t10) => et(t10)).if(e3, (e10, t10) => Q(t10)).if(eQ, (e10, t10) => BigInt(Z(t10, ei, er))).if(eq, (e10, t10) => tn(t10, en(t10, e10.shape))).if(eC, (e10, t10) => {
    let n2 = {};
    for (let r2 in e10.shape) {
      let i2 = e10.shape[r2];
      if (ex.check(i2)) {
        if (Q(t10)) continue;
        i2 = i2.shape;
      }
      n2[r2] = tt(i2, t10);
    }
    return n2;
  }).if(eP, (e10, t10) => {
    let n2 = [], r2 = G(t10, 0, 42);
    for (let i2 = 0; i2 < r2; i2++) n2.push(tn(t10, e10.shape));
    return n2;
  }).if(eg, (e10, t10) => en(t10, e10.shape)).if(e7, (e10, t10) => null).if(ej, (e10, t10) => {
    let n2 = tn(t10, e10.res);
    return () => n2;
  }).if(eY, (e10, t10) => tn(t10, en(t10, [eG, e0, e6, e8, eK, e2, eB(eG), eT(eH("a", "b", "c"), eG)]))).if(eO, (e10, t10) => {
    let n2 = {}, r2 = Z(t10, 0, 3);
    for (let i2 = 0; i2 < r2; i2++) {
      let r3 = tn(t10, e10.shape.keys), i3 = tn(t10, e10.shape.values);
      n2[r3] = i3;
    }
    return n2;
  }).done(), tn = (e10, t10) => tt(e4(t10), e10), tr = "undefined" != typeof document ? document : {};
  ep((e10) => e10.nodeType === ta), "undefined" != typeof DOMParser && new DOMParser(), ep((e10) => e10.nodeType === ti), ep((e10) => e10.nodeType === to);
  let ti = tr.ELEMENT_NODE, to = tr.TEXT_NODE;
  tr.CDATA_SECTION_NODE, tr.COMMENT_NODE;
  let ts = tr.DOCUMENT_NODE;
  tr.DOCUMENT_TYPE_NODE;
  let ta = tr.DOCUMENT_FRAGMENT_NODE;
  ep((e10) => e10.nodeType === ts);
  let tl = (e10) => class {
    constructor(e11) {
      this._ = e11;
    }
    destroy() {
      e10(this._);
    }
  }, tu = tl(clearTimeout), tc = (e10, t10) => new tu(setTimeout(t10, e10));
  tl(clearInterval), tl((e10) => "undefined" != typeof requestAnimationFrame && cancelAnimationFrame(e10)), tl((e10) => "undefined" != typeof cancelIdleCallback && cancelIdleCallback(e10));
  let td = (e10, t10) => e10 >>> t10 | e10 << 32 - t10, th = (e10) => td(e10, 2) ^ td(e10, 13) ^ td(e10, 22), tp = (e10) => td(e10, 6) ^ td(e10, 11) ^ td(e10, 25), tf = (e10) => td(e10, 7) ^ td(e10, 18) ^ e10 >>> 3, tm = (e10) => td(e10, 17) ^ td(e10, 19) ^ e10 >>> 10, tg = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]), tv = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  class ty {
    constructor() {
      let e10 = new ArrayBuffer(320);
      this._H = new Uint32Array(e10, 0, 8), this._H.set(tv), this._W = new Uint32Array(e10, 64, 64);
    }
    _updateHash() {
      let e10 = this._H, t10 = this._W;
      for (let e11 = 16; e11 < 64; e11++) t10[e11] = tm(t10[e11 - 2]) + t10[e11 - 7] + tf(t10[e11 - 15]) + t10[e11 - 16];
      let n2 = e10[0], r2 = e10[1], i2 = e10[2], o2 = e10[3], s2 = e10[4], a2 = e10[5], l2 = e10[6], u2 = e10[7];
      for (let e11 = 0, c2, d2; e11 < 64; e11++) c2 = u2 + tp(s2) + (s2 & a2 ^ ~s2 & l2) + tg[e11] + t10[e11] >>> 0, d2 = th(n2) + (n2 & r2 ^ n2 & i2 ^ r2 & i2) >>> 0, u2 = l2, l2 = a2, a2 = s2, s2 = o2 + c2 >>> 0, o2 = i2, i2 = r2, r2 = n2, n2 = c2 + d2 >>> 0;
      e10[0] += n2, e10[1] += r2, e10[2] += i2, e10[3] += o2, e10[4] += s2, e10[5] += a2, e10[6] += l2, e10[7] += u2;
    }
    digest(e10) {
      let t10 = 0;
      for (; t10 + 56 <= e10.length; ) {
        let n3 = 0;
        for (; n3 < 16 && t10 + 3 < e10.length; n3++) this._W[n3] = e10[t10++] << 24 | e10[t10++] << 16 | e10[t10++] << 8 | e10[t10++];
        if (t10 % 64 != 0) {
          for (this._W.fill(0, n3, 16); t10 < e10.length; ) this._W[n3] |= e10[t10] << (3 - t10 % 4) * 8, t10++;
          this._W[n3] |= 128 << (3 - t10 % 4) * 8;
        }
        this._updateHash();
      }
      let n2 = t10 % 64 != 0;
      this._W.fill(0, 0, 16);
      let r2 = 0;
      for (; t10 < e10.length; r2++) for (let n3 = 3; n3 >= 0 && t10 < e10.length; n3--) this._W[r2] |= e10[t10++] << 8 * n3;
      n2 || (this._W[r2 - (t10 % 4 != 0)] |= 128 << (3 - t10 % 4) * 8), this._W[14] = e10.byteLength / 536870912, this._W[15] = 8 * e10.byteLength, this._updateHash();
      let i2 = new Uint8Array(32);
      for (let e11 = 0; e11 < this._H.length; e11++) for (let t11 = 0; t11 < 4; t11++) i2[4 * e11 + t11] = this._H[e11] >>> (3 - t11) * 8;
      return i2;
    }
  }
  let tD = (e10) => new ty().digest(e10);
  class tb {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let tw = () => new tb(), tx = (e10) => {
    let t10 = tw();
    return e10(t10), tE(t10);
  }, tk = (e10) => {
    let t10 = e10.cpos;
    for (let n2 = 0; n2 < e10.bufs.length; n2++) t10 += e10.bufs[n2].length;
    return t10;
  }, tE = (e10) => {
    let t10 = new Uint8Array(tk(e10)), n2 = 0;
    for (let r2 = 0; r2 < e10.bufs.length; r2++) {
      let i2 = e10.bufs[r2];
      t10.set(i2, n2), n2 += i2.length;
    }
    return t10.set(new Uint8Array(e10.cbuf.buffer, 0, e10.cpos), n2), t10;
  }, tS = (e10, t10) => {
    let n2 = e10.cbuf.length;
    n2 - e10.cpos < t10 && (e10.bufs.push(new Uint8Array(e10.cbuf.buffer, 0, e10.cpos)), e10.cbuf = new Uint8Array(2 * a.T9(n2, t10)), e10.cpos = 0);
  }, tC = (e10, t10) => {
    let n2 = e10.cbuf.length;
    e10.cpos === n2 && (e10.bufs.push(e10.cbuf), e10.cbuf = new Uint8Array(2 * n2), e10.cpos = 0), e10.cbuf[e10.cpos++] = t10;
  }, tF = (e10, t10) => {
    for (; t10 > 127; ) tC(e10, 128 | 127 & t10), t10 = a.RI(t10 / 128);
    tC(e10, 127 & t10);
  }, tA = (e10, t10) => {
    let n2 = a.sj(t10);
    for (n2 && (t10 = -t10), tC(e10, 128 * (t10 > 63) | 64 * !!n2 | 63 & t10), t10 = a.RI(t10 / 64); t10 > 0; ) tC(e10, 128 * (t10 > 127) | 127 & t10), t10 = a.RI(t10 / 128);
  }, tT = new Uint8Array(3e4), tO = tT.length / 3, tM = R && R.encodeInto ? (e10, t10) => {
    if (t10.length < tO) {
      let n2 = R.encodeInto(t10, tT).written || 0;
      tF(e10, n2);
      for (let t11 = 0; t11 < n2; t11++) tC(e10, tT[t11]);
    } else tI(e10, I(t10));
  } : (e10, t10) => {
    let n2 = unescape(encodeURIComponent(t10)), r2 = n2.length;
    tF(e10, r2);
    for (let t11 = 0; t11 < r2; t11++) tC(e10, n2.codePointAt(t11));
  }, tR = (e10, t10) => {
    let n2 = e10.cbuf.length, r2 = e10.cpos, i2 = a.jk(n2 - r2, t10.length), o2 = t10.length - i2;
    e10.cbuf.set(t10.subarray(0, i2), r2), e10.cpos += i2, o2 > 0 && (e10.bufs.push(e10.cbuf), e10.cbuf = new Uint8Array(a.T9(2 * n2, o2)), e10.cbuf.set(t10.subarray(i2)), e10.cpos = o2);
  }, tI = (e10, t10) => {
    tF(e10, t10.byteLength), tR(e10, t10);
  }, tB = (e10, t10) => {
    tS(e10, t10);
    let n2 = new DataView(e10.cbuf.buffer, e10.cpos, t10);
    return e10.cpos += t10, n2;
  }, tP = (e10, t10) => tB(e10, 4).setFloat32(0, t10, false), t_ = (e10, t10) => tB(e10, 8).setFloat64(0, t10, false), tN = (e10, t10) => tB(e10, 8).setBigInt64(0, t10, false), t$ = new DataView(new ArrayBuffer(4)), tL = (e10) => (t$.setFloat32(0, e10), t$.getFloat32(0) === e10), tj = (e10, t10) => {
    switch (typeof t10) {
      case "string":
        tC(e10, 119), tM(e10, t10);
        break;
      case "number":
        eo(t10) && 2147483647 >= a.tn(t10) ? (tC(e10, 125), tA(e10, t10)) : tL(t10) ? (tC(e10, 124), tP(e10, t10)) : (tC(e10, 123), t_(e10, t10));
        break;
      case "bigint":
        tC(e10, 122), tN(e10, t10);
        break;
      case "object":
        if (null === t10) tC(e10, 126);
        else if (f(t10)) {
          tC(e10, 117), tF(e10, t10.length);
          for (let n2 = 0; n2 < t10.length; n2++) tj(e10, t10[n2]);
        } else if (t10 instanceof Uint8Array) tC(e10, 116), tI(e10, t10);
        else {
          tC(e10, 118);
          let n2 = Object.keys(t10);
          tF(e10, n2.length);
          for (let r2 = 0; r2 < n2.length; r2++) {
            let i2 = n2[r2];
            tM(e10, i2), tj(e10, t10[i2]);
          }
        }
        break;
      case "boolean":
        tC(e10, t10 ? 120 : 121);
        break;
      default:
        tC(e10, 127);
    }
  };
  var tz = n(15599).hp;
  let tU = U ? (e10) => {
    let t10 = "";
    for (let n2 = 0; n2 < e10.byteLength; n2++) t10 += C(e10[n2]);
    return btoa(t10);
  } : (e10) => tz.from(e10.buffer, e10.byteOffset, e10.byteLength).toString("base64"), tV = (e10) => tx((t10) => tj(t10, e10)), tH = new s.hs("y-sync"), tq = new s.hs("y-undo"), tW = new s.hs("yjs-cursor"), tJ = (e10) => {
    for (let t10 = 6; t10 < e10.length; t10++) e10[t10 % 6] = e10[t10 % 6] ^ e10[t10];
    return e10.slice(0, 6);
  }, tY = (e10) => tU(tJ(tD(tV(e10)))), tK = (e10, t10) => void 0 === t10 ? !e10.deleted : t10.sv.has(e10.id.client) && t10.sv.get(e10.id.client) > e10.id.clock && !i.X(t10.ds, e10.id), tQ = [{ light: "#ecd44433", dark: "#ecd444" }], tZ = (e10, t10, n2) => {
    if (!e10.has(n2)) {
      if (e10.size < t10.length) {
        let n3 = c();
        e10.forEach((e11) => n3.add(e11)), t10 = t10.filter((e11) => !n3.has(e11));
      }
      e10.set(n2, S.yL(t10));
    }
    return e10.get(n2);
  }, tG = (e10, { colors: t10 = tQ, colorMapping: n2 = /* @__PURE__ */ new Map(), permanentUserData: r2 = null, onFirstRender: i2 = () => {
  }, mapping: o2 } = {}) => {
    let a2 = false, l2 = new t2(e10, o2), u2 = new s.k_({ props: { editable: (e11) => {
      let t11 = tH.getState(e11);
      return null == t11.snapshot && null == t11.prevSnapshot;
    } }, key: tH, state: { init: (i3, o3) => ({ type: e10, doc: e10.doc, binding: l2, snapshot: null, prevSnapshot: null, isChangeOrigin: false, isUndoRedoOperation: false, addToHistory: true, colors: t10, colorMapping: n2, permanentUserData: r2 }), apply: (e11, t11) => {
      let n3 = e11.getMeta(tH);
      if (void 0 !== n3) for (let e12 in t11 = Object.assign({}, t11), n3) t11[e12] = n3[e12];
      return t11.addToHistory = false !== e11.getMeta("addToHistory"), t11.isChangeOrigin = void 0 !== n3 && !!n3.isChangeOrigin, t11.isUndoRedoOperation = void 0 !== n3 && !!n3.isChangeOrigin && !!n3.isUndoRedoOperation, null !== l2.prosemirrorView && void 0 !== n3 && (null != n3.snapshot || null != n3.prevSnapshot) && tc(0, () => {
        null != l2.prosemirrorView && (null == n3.restore ? l2._renderSnapshot(n3.snapshot, n3.prevSnapshot, t11) : (l2._renderSnapshot(n3.snapshot, n3.snapshot, t11), delete t11.restore, delete t11.snapshot, delete t11.prevSnapshot, l2.mux(() => {
          l2._prosemirrorChanged(l2.prosemirrorView.state.doc);
        })));
      }), t11;
    } }, view: (e11) => (l2.initView(e11), null == o2 && l2._forceRerender(), i2(), { update: () => {
      let t11 = u2.getState(e11.state);
      if (null == t11.snapshot && null == t11.prevSnapshot && (a2 || null !== e11.state.doc.content.findDiffStart(e11.state.doc.type.createAndFill().content))) {
        if (a2 = true, false === t11.addToHistory && !t11.isChangeOrigin) {
          let t12 = tq.getState(e11.state), n3 = t12 && t12.undoManager;
          n3 && n3.stopCapturing();
        }
        l2.mux(() => {
          t11.doc.transact((n3) => {
            n3.meta.set("addToHistory", t11.addToHistory), l2._prosemirrorChanged(e11.state.doc);
          }, tH);
        });
      }
    }, destroy: () => {
      l2.destroy();
    } }) });
    return u2;
  }, tX = (e10, t10, n2) => {
    if (null !== t10 && null !== t10.anchor && null !== t10.head) if ("all" === t10.type) e10.setSelection(new s.i5(e10.doc));
    else if ("node" === t10.type) {
      let r2 = nD(n2.doc, n2.type, t10.anchor, n2.mapping);
      e10.setSelection(t0(e10, r2));
    } else {
      let r2 = nD(n2.doc, n2.type, t10.anchor, n2.mapping), i2 = nD(n2.doc, n2.type, t10.head, n2.mapping);
      null !== r2 && null !== i2 && e10.setSelection(s.U3.between(e10.doc.resolve(r2), e10.doc.resolve(i2)));
    }
  }, t0 = (e10, t10) => {
    let n2 = e10.doc.resolve(t10);
    return n2.nodeAfter ? s.nh.create(e10.doc, t10) : s.U3.near(n2);
  }, t1 = (e10, t10) => ({ type: t10.selection.jsonID, anchor: nv(t10.selection.anchor, e10.type, e10.mapping), head: nv(t10.selection.head, e10.type, e10.mapping) });
  class t2 {
    constructor(e10, t10 = /* @__PURE__ */ new Map()) {
      this.type = e10, this.prosemirrorView = null, this.mux = D(), this.mapping = t10, this.isOMark = /* @__PURE__ */ new Map(), this._observeFunction = this._typeChanged.bind(this), this.doc = e10.doc, this.beforeTransactionSelection = null, this.beforeAllTransactions = () => {
        null === this.beforeTransactionSelection && null != this.prosemirrorView && (this.beforeTransactionSelection = t1(this, this.prosemirrorView.state));
      }, this.afterAllTransactions = () => {
        this.beforeTransactionSelection = null;
      }, this._domSelectionInView = null;
    }
    get _tr() {
      return this.prosemirrorView.state.tr.setMeta("addToHistory", false);
    }
    _isLocalCursorInView() {
      return !!this.prosemirrorView.hasFocus() && (U && null === this._domSelectionInView && (tc(0, () => {
        this._domSelectionInView = null;
      }), this._domSelectionInView = this._isDomSelectionInView()), this._domSelectionInView);
    }
    _isDomSelectionInView() {
      let e10 = this.prosemirrorView._root.getSelection();
      if (null == e10 || null == e10.anchorNode) return false;
      let t10 = this.prosemirrorView._root.createRange();
      t10.setStart(e10.anchorNode, e10.anchorOffset), t10.setEnd(e10.focusNode, e10.focusOffset), 0 === t10.getClientRects().length && t10.startContainer && t10.collapsed && t10.selectNodeContents(t10.startContainer);
      let n2 = t10.getBoundingClientRect(), r2 = tr.documentElement;
      return n2.bottom >= 0 && n2.right >= 0 && n2.left <= (window.innerWidth || r2.clientWidth || 0) && n2.top <= (window.innerHeight || r2.clientHeight || 0);
    }
    renderSnapshot(e10, t10) {
      t10 || (t10 = i.$p(i.cU(), /* @__PURE__ */ new Map())), this.prosemirrorView.dispatch(this._tr.setMeta(tH, { snapshot: e10, prevSnapshot: t10 }));
    }
    unrenderSnapshot() {
      this.mapping.clear(), this.mux(() => {
        let e10 = this.type.toArray().map((e11) => t8(e11, this.prosemirrorView.state.schema, this)).filter((e11) => null !== e11), t10 = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new b.Ji(b.FK.from(e10), 0, 0));
        t10.setMeta(tH, { snapshot: null, prevSnapshot: null }), this.prosemirrorView.dispatch(t10);
      });
    }
    _forceRerender() {
      this.mapping.clear(), this.mux(() => {
        let e10 = null !== this.beforeTransactionSelection ? null : this.prosemirrorView.state.selection, t10 = this.type.toArray().map((e11) => t8(e11, this.prosemirrorView.state.schema, this)).filter((e11) => null !== e11), n2 = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new b.Ji(b.FK.from(t10), 0, 0));
        if (e10) {
          let t11 = a.jk(a.T9(e10.anchor, 0), n2.doc.content.size), r2 = a.jk(a.T9(e10.head, 0), n2.doc.content.size);
          n2.setSelection(s.U3.create(n2.doc, t11, r2));
        }
        this.prosemirrorView.dispatch(n2.setMeta(tH, { isChangeOrigin: true, binding: this }));
      });
    }
    _renderSnapshot(e10, t10, n2) {
      let r2 = this.doc, o2 = this.type;
      if (e10 || (e10 = i.P9(this.doc)), e10 instanceof Uint8Array || t10 instanceof Uint8Array) if (e10 instanceof Uint8Array && t10 instanceof Uint8Array || E(), r2 = new i.JA({ gc: false }), i.Qs(r2, t10), t10 = i.P9(r2), i.Qs(r2, e10), e10 = i.P9(r2), null === o2._item) {
        let e11 = Array.from(this.doc.share.keys()).find((e12) => this.doc.share.get(e12) === this.type);
        o2 = r2.getXmlFragment(e11);
      } else {
        let e11 = r2.store.clients.get(o2._item.id.client) ?? [], t11 = i.A$(e11, o2._item.id.clock);
        o2 = e11[t11].content.type;
      }
      this.mapping.clear(), this.mux(() => {
        r2.transact((r3) => {
          let s2 = n2.permanentUserData;
          s2 && s2.dss.forEach((e11) => {
            i.O_(r3, e11, (e12) => {
            });
          });
          let a2 = (e11, t11) => {
            let r4 = "added" === e11 ? s2.getUserByClientId(t11.client) : s2.getUserByDeletedId(t11);
            return { user: r4, type: e11, color: tZ(n2.colorMapping, n2.colors, r4) };
          }, l2 = i.br(o2, new i.Fm(t10.ds, e10.sv)).map((n3) => !n3._item.deleted || tK(n3._item, e10) || tK(n3._item, t10) ? t8(n3, this.prosemirrorView.state.schema, { mapping: /* @__PURE__ */ new Map(), isOMark: /* @__PURE__ */ new Map() }, e10, t10, a2) : null).filter((e11) => null !== e11), u2 = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new b.Ji(b.FK.from(l2), 0, 0));
          this.prosemirrorView.dispatch(u2.setMeta(tH, { isChangeOrigin: true }));
        }, tH);
      });
    }
    _typeChanged(e10, t10) {
      if (null == this.prosemirrorView) return;
      let n2 = tH.getState(this.prosemirrorView.state);
      if (0 === e10.length || null != n2.snapshot || null != n2.prevSnapshot) return void this.renderSnapshot(n2.snapshot, n2.prevSnapshot);
      this.mux(() => {
        let e11 = (e12, t11) => this.mapping.delete(t11);
        i.O_(t10, t10.deleteSet, (e12) => {
          if (e12.constructor === i.q7) {
            let t11 = e12.content.type;
            t11 && this.mapping.delete(t11);
          }
        }), t10.changed.forEach(e11), t10.changedParentTypes.forEach(e11);
        let n3 = this.type.toArray().map((e12) => t3(e12, this.prosemirrorView.state.schema, this)).filter((e12) => null !== e12), r2 = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new b.Ji(b.FK.from(n3), 0, 0));
        tX(r2, this.beforeTransactionSelection, this), r2 = r2.setMeta(tH, { isChangeOrigin: true, isUndoRedoOperation: t10.origin instanceof i.ad }), null !== this.beforeTransactionSelection && this._isLocalCursorInView() && r2.scrollIntoView(), this.prosemirrorView.dispatch(r2);
      });
    }
    _prosemirrorChanged(e10) {
      this.doc.transact(() => {
        nh(this.doc, this.type, e10, this), this.beforeTransactionSelection = t1(this, this.prosemirrorView.state);
      }, tH);
    }
    initView(e10) {
      null != this.prosemirrorView && this.destroy(), this.prosemirrorView = e10, this.doc.on("beforeAllTransactions", this.beforeAllTransactions), this.doc.on("afterAllTransactions", this.afterAllTransactions), this.type.observeDeep(this._observeFunction);
    }
    destroy() {
      null != this.prosemirrorView && (this.prosemirrorView = null, this.type.unobserveDeep(this._observeFunction), this.doc.off("beforeAllTransactions", this.beforeAllTransactions), this.doc.off("afterAllTransactions", this.afterAllTransactions));
    }
  }
  let t3 = (e10, t10, n2, r2, o2, s2) => {
    let a2 = n2.mapping.get(e10);
    if (void 0 === a2) if (e10 instanceof i.WF) return t8(e10, t10, n2, r2, o2, s2);
    else throw k();
    return a2;
  }, t8 = (e10, t10, n2, r2, o2, s2) => {
    let a2 = [], l2 = (e11) => {
      if (e11 instanceof i.WF) {
        let i2 = t3(e11, t10, n2, r2, o2, s2);
        null !== i2 && a2.push(i2);
      } else {
        let l3 = e11._item.right?.content?.type;
        l3 instanceof i.EY && !l3._item.deleted && l3._item.id.client === l3.doc.clientID && (e11.applyDelta([{ retain: e11.length }, ...l3.toDelta()]), l3.doc.transact((e12) => {
          l3._item.delete(e12);
        }));
        let u2 = t6(e11, t10, n2, r2, o2, s2);
        null !== u2 && u2.forEach((e12) => {
          null !== e12 && a2.push(e12);
        });
      }
    };
    void 0 === r2 || void 0 === o2 ? e10.toArray().forEach(l2) : i.br(e10, new i.Fm(o2.ds, r2.sv)).forEach(l2);
    try {
      let i2 = e10.getAttributes(r2);
      void 0 !== r2 && (tK(e10._item, r2) ? tK(e10._item, o2) || (i2.ychange = s2 ? s2("added", e10._item.id) : { type: "added" }) : i2.ychange = s2 ? s2("removed", e10._item.id) : { type: "removed" });
      let l3 = t10.node(e10.nodeName, i2, a2);
      return n2.mapping.set(e10, l3), l3;
    } catch (t11) {
      return e10.doc.transact((t12) => {
        e10._item.delete(t12);
      }, tH), n2.mapping.delete(e10), null;
    }
  }, t6 = (e10, t10, n2, r2, i2, o2) => {
    let s2 = [], a2 = e10.toDelta(r2, i2, o2);
    try {
      for (let e11 = 0; e11 < a2.length; e11++) {
        let n3 = a2[e11];
        s2.push(t10.text(n3.insert, nc(n3.attributes, t10)));
      }
    } catch (t11) {
      return e10.doc.transact((t12) => {
        e10._item.delete(t12);
      }, tH), null;
    }
    return s2;
  }, t7 = (e10, t10) => {
    let n2 = new i.ZQ(), r2 = e10.map((e11) => ({ insert: e11.text, attributes: nd(e11.marks, t10) }));
    return n2.applyDelta(r2), t10.mapping.set(n2, e10), n2;
  }, t9 = (e10, t10) => {
    let n2 = new i.WF(e10.type.name);
    for (let t11 in e10.attrs) {
      let r2 = e10.attrs[t11];
      null !== r2 && "ychange" !== t11 && n2.setAttribute(t11, r2);
    }
    return n2.insert(0, nt(e10).map((e11) => t4(e11, t10))), t10.mapping.set(n2, e10), n2;
  }, t4 = (e10, t10) => e10 instanceof Array ? t7(e10, t10) : t9(e10, t10), t5 = (e10) => "object" == typeof e10 && null !== e10, ne = (e10, t10) => {
    let n2 = Object.keys(e10).filter((t11) => null !== e10[t11]), r2 = n2.length === Object.keys(t10).filter((e11) => null !== t10[e11]).length;
    for (let i2 = 0; i2 < n2.length && r2; i2++) {
      let o2 = n2[i2], s2 = e10[o2], a2 = t10[o2];
      r2 = "ychange" === o2 || s2 === a2 || t5(s2) && t5(a2) && ne(s2, a2);
    }
    return r2;
  }, nt = (e10) => {
    let t10 = e10.content.content, n2 = [];
    for (let e11 = 0; e11 < t10.length; e11++) {
      let r2 = t10[e11];
      if (r2.isText) {
        let r3 = [];
        for (let n3 = t10[e11]; e11 < t10.length && n3.isText; n3 = t10[++e11]) r3.push(n3);
        e11--, n2.push(r3);
      } else n2.push(r2);
    }
    return n2;
  }, nn = (e10, t10) => {
    let n2 = e10.toDelta();
    return n2.length === t10.length && n2.every((e11, n3) => e11.insert === t10[n3].text && m.HP(e11.attributes || {}).length === t10[n3].marks.length && m.Si(e11.attributes, (e12, r2) => {
      let i2 = nu(r2), o2 = t10[n3].marks;
      return !!o2.find((e13) => e13.type.name === i2) && ne(e12, o2.find((e13) => e13.type.name === i2)?.attrs);
    }));
  }, nr = (e10, t10) => {
    if (e10 instanceof i.WF && !(t10 instanceof Array) && np(e10, t10)) {
      let n2 = nt(t10);
      return e10._length === n2.length && ne(e10.getAttributes(), t10.attrs) && e10.toArray().every((e11, t11) => nr(e11, n2[t11]));
    }
    return e10 instanceof i.ZQ && t10 instanceof Array && nn(e10, t10);
  }, ni = (e10, t10) => e10 === t10 || e10 instanceof Array && t10 instanceof Array && e10.length === t10.length && e10.every((e11, n2) => t10[n2] === e11), no = (e10, t10, n2) => {
    let r2 = e10.toArray(), i2 = nt(t10), o2 = i2.length, s2 = r2.length, l2 = a.jk(s2, o2), u2 = 0, c2 = 0, d2 = false;
    for (; u2 < l2; u2++) {
      let e11 = r2[u2], t11 = i2[u2];
      if (ni(n2.mapping.get(e11), t11)) d2 = true;
      else if (!nr(e11, t11)) break;
    }
    for (; u2 + c2 < l2; c2++) {
      let e11 = r2[s2 - c2 - 1], t11 = i2[o2 - c2 - 1];
      if (ni(n2.mapping.get(e11), t11)) d2 = true;
      else if (!nr(e11, t11)) break;
    }
    return { equalityFactor: u2 + c2, foundMappedChild: d2 };
  }, ns = (e10) => {
    let t10 = "", n2 = e10._start, r2 = {};
    for (; null !== n2; ) !n2.deleted && (n2.countable && n2.content instanceof i.DU ? t10 += n2.content.str : n2.content instanceof i.v1 && (r2[n2.content.key] = null)), n2 = n2.right;
    return { str: t10, nAttrs: r2 };
  }, na = (e10, t10, n2) => {
    n2.mapping.set(e10, t10);
    let { nAttrs: r2, str: i2 } = ns(e10), o2 = t10.map((e11) => ({ insert: e11.text, attributes: Object.assign({}, r2, nd(e11.marks, n2)) })), { insert: s2, remove: a2, index: l2 } = (0, w.Sq)(i2, o2.map((e11) => e11.insert).join(""));
    e10.delete(l2, a2), e10.insert(l2, s2), e10.applyDelta(o2.map((e11) => ({ retain: e11.insert.length, attributes: e11.attributes })));
  }, nl = /(.*)(--[a-zA-Z0-9+/=]{8})$/, nu = (e10) => nl.exec(e10)?.[1] ?? e10, nc = (e10, t10) => {
    let n2 = [];
    for (let r2 in e10) n2.push(t10.mark(nu(r2), e10[r2]));
    return n2;
  }, nd = (e10, t10) => {
    let n2 = {};
    return e10.forEach((e11) => {
      "ychange" !== e11.type.name && (n2[u(t10.isOMark, e11.type, () => !e11.type.excludes(e11.type)) ? `${e11.type.name}--${tY(e11.toJSON())}` : e11.type.name] = e11.attrs);
    }), n2;
  }, nh = (e10, t10, n2, r2) => {
    if (t10 instanceof i.WF && t10.nodeName !== n2.type.name) throw Error("node name mismatch!");
    if (r2.mapping.set(t10, n2), t10 instanceof i.WF) {
      let e11 = t10.getAttributes(), r3 = n2.attrs;
      for (let n3 in r3) null !== r3[n3] ? e11[n3] !== r3[n3] && "ychange" !== n3 && t10.setAttribute(n3, r3[n3]) : t10.removeAttribute(n3);
      for (let n3 in e11) void 0 === r3[n3] && t10.removeAttribute(n3);
    }
    let o2 = nt(n2), s2 = o2.length, l2 = t10.toArray(), u2 = l2.length, c2 = a.jk(s2, u2), d2 = 0, h2 = 0;
    for (; d2 < c2; d2++) {
      let e11 = l2[d2], t11 = o2[d2];
      if (!ni(r2.mapping.get(e11), t11)) if (nr(e11, t11)) r2.mapping.set(e11, t11);
      else break;
    }
    for (; h2 + d2 + 1 < c2; h2++) {
      let e11 = l2[u2 - h2 - 1], t11 = o2[s2 - h2 - 1];
      if (!ni(r2.mapping.get(e11), t11)) if (nr(e11, t11)) r2.mapping.set(e11, t11);
      else break;
    }
    e10.transact(() => {
      for (; u2 - d2 - h2 > 0 && s2 - d2 - h2 > 0; ) {
        let n4 = l2[d2], a2 = o2[d2], c3 = l2[u2 - h2 - 1], p2 = o2[s2 - h2 - 1];
        if (n4 instanceof i.ZQ && a2 instanceof Array) nn(n4, a2) || na(n4, a2, r2), d2 += 1;
        else {
          let o3 = n4 instanceof i.WF && np(n4, a2), s3 = c3 instanceof i.WF && np(c3, p2);
          if (o3 && s3) {
            let e11 = no(n4, a2, r2), t11 = no(c3, p2, r2);
            e11.foundMappedChild && !t11.foundMappedChild ? s3 = false : !e11.foundMappedChild && t11.foundMappedChild || e11.equalityFactor < t11.equalityFactor ? o3 = false : s3 = false;
          }
          o3 ? (nh(e10, n4, a2, r2), d2 += 1) : s3 ? (nh(e10, c3, p2, r2), h2 += 1) : (r2.mapping.delete(t10.get(d2)), t10.delete(d2, 1), t10.insert(d2, [t4(a2, r2)]), d2 += 1);
        }
      }
      let n3 = u2 - d2 - h2;
      if (1 === u2 && 0 === s2 && l2[0] instanceof i.ZQ ? (r2.mapping.delete(l2[0]), l2[0].delete(0, l2[0].length)) : n3 > 0 && (t10.slice(d2, d2 + n3).forEach((e11) => r2.mapping.delete(e11)), t10.delete(d2, n3)), d2 + h2 < s2) {
        let e11 = [];
        for (let t11 = d2; t11 < s2 - h2; t11++) e11.push(t4(o2[t11], r2));
        t10.insert(d2, e11);
      }
    }, tH);
  }, np = (e10, t10) => !(t10 instanceof Array) && e10.nodeName === t10.type.name, nf = null, nm = () => {
    let e10 = nf;
    nf = null, e10.forEach((e11, t10) => {
      let n2 = t10.state.tr, r2 = tH.getState(t10.state);
      r2 && r2.binding && !r2.binding.isDestroyed && (e11.forEach((e12, t11) => {
        n2.setMeta(t11, e12);
      }), t10.dispatch(n2));
    });
  }, ng = (e10, t10, n2) => {
    nf || (nf = /* @__PURE__ */ new Map(), tc(0, nm)), u(nf, e10, l).set(t10, n2);
  }, nv = (e10, t10, n2) => {
    if (0 === e10) return i.SF(t10, 0, -1);
    let r2 = null === t10._first ? null : t10._first.content.type;
    for (; null !== r2 && t10 !== r2; ) {
      if (r2 instanceof i.ZQ) {
        if (r2._length >= e10) return i.SF(r2, e10, -1);
        if (e10 -= r2._length, null !== r2._item && null !== r2._item.next) r2 = r2._item.next.content.type;
        else {
          do
            r2 = null === r2._item ? null : r2._item.parent, e10--;
          while (r2 !== t10 && null !== r2 && null !== r2._item && null === r2._item.next);
          null !== r2 && r2 !== t10 && (r2 = null === r2._item ? null : r2._item.next.content.type);
        }
      } else {
        let o2 = (n2.get(r2) || { nodeSize: 0 }).nodeSize;
        if (null !== r2._first && e10 < o2) r2 = r2._first.content.type, e10--;
        else {
          if (1 === e10 && 0 === r2._length && o2 > 1) return new i.QQ(null === r2._item ? null : r2._item.id, null === r2._item ? i.xC(r2) : null, null);
          if (e10 -= o2, null !== r2._item && null !== r2._item.next) r2 = r2._item.next.content.type;
          else {
            if (0 === e10) return r2 = null === r2._item ? r2 : r2._item.parent, new i.QQ(null === r2._item ? null : r2._item.id, null === r2._item ? i.xC(r2) : null, null);
            do
              r2 = r2._item.parent, e10--;
            while (r2 !== t10 && null === r2._item.next);
            r2 !== t10 && (r2 = r2._item.next.content.type);
          }
        }
      }
      if (null === r2) throw E();
      if (0 === e10 && r2.constructor !== i.ZQ && r2 !== t10) return ny(r2._item.parent, r2._item);
    }
    return i.SF(t10, t10._length, -1);
  }, ny = (e10, t10) => {
    let n2 = null, r2 = null;
    return null === e10._item ? r2 = i.xC(e10) : n2 = i.eg(e10._item.id.client, e10._item.id.clock), new i.QQ(n2, r2, t10.id);
  }, nD = (e10, t10, n2, r2) => {
    let o2 = i.IT(n2, e10);
    if (null === o2 || o2.type !== t10 && !i.Mp(t10, o2.type._item)) return null;
    let s2 = o2.type, a2 = 0;
    if (s2.constructor === i.ZQ) a2 = o2.index;
    else if (null === s2._item || !s2._item.deleted) {
      let e11 = s2._first, t11 = 0;
      for (; t11 < s2._length && t11 < o2.index && null !== e11; ) {
        if (!e11.deleted) {
          let n3 = e11.content.type;
          t11++, n3 instanceof i.ZQ ? a2 += n3._length : a2 += r2.get(n3).nodeSize;
        }
        e11 = e11.right;
      }
      a2 += 1;
    }
    for (; s2 !== t10 && null !== s2._item; ) {
      let e11 = s2._item.parent;
      if (null === e11._item || !e11._item.deleted) {
        a2 += 1;
        let t11 = e11._first;
        for (; null !== t11; ) {
          let e12 = t11.content.type;
          if (e12 === s2) break;
          t11.deleted || (e12 instanceof i.ZQ ? a2 += e12._length : a2 += r2.get(e12).nodeSize), t11 = t11.right;
        }
      }
      s2 = e11;
    }
    return a2 - 1;
  };
  function nb(e10, t10 = "prosemirror") {
    return nw(e10.getXmlFragment(t10));
  }
  function nw(e10) {
    let t10 = e10.toArray(), n2 = (e11) => {
      let t11;
      if (e11 instanceof i.ZQ) t11 = e11.toDelta().map((e12) => {
        let t12 = { type: "text", text: e12.insert };
        return e12.attributes && (t12.marks = Object.keys(e12.attributes).map((t13) => {
          let n3 = e12.attributes[t13], r2 = { type: nu(t13) };
          return Object.keys(n3) && (r2.attrs = n3), r2;
        })), t12;
      });
      else if (e11 instanceof i.WF) {
        t11 = { type: e11.nodeName };
        let r2 = e11.getAttributes();
        Object.keys(r2).length && (t11.attrs = r2);
        let i2 = e11.toArray();
        i2.length && (t11.content = i2.map(n2).flat());
      } else E();
      return t11;
    };
    return { type: "doc", content: t10.map(n2) };
  }
  let nx = (e10, t10, n2) => e10 !== t10, nk = (e10) => {
    let t10 = document.createElement("span");
    t10.classList.add("ProseMirror-yjs-cursor"), t10.setAttribute("style", `border-color: ${e10.color}`);
    let n2 = document.createElement("div");
    n2.setAttribute("style", `background-color: ${e10.color}`), n2.insertBefore(document.createTextNode(e10.name), null);
    let r2 = document.createTextNode("\u2060"), i2 = document.createTextNode("\u2060");
    return t10.insertBefore(r2, null), t10.insertBefore(n2, null), t10.insertBefore(i2, null), t10;
  }, nE = (e10) => ({ style: `background-color: ${e10.color}70`, class: "ProseMirror-yjs-selection" }), nS = /^#[0-9a-fA-F]{6}$/, nC = (e10, t10, n2, r2, s2) => {
    let l2 = tH.getState(e10);
    if (null == l2 || null == l2.doc || null == l2.binding) return o.zF.create(e10.doc, []);
    let u2 = l2.doc, c2 = [];
    return null != l2.snapshot || null != l2.prevSnapshot || 0 === l2.binding.mapping.size ? o.zF.create(e10.doc, []) : (t10.getStates().forEach((t11, d2) => {
      if (n2(u2.clientID, d2, t11) && null != t11.cursor) {
        let n3 = t11.user || {};
        null == n3.color ? n3.color = "#ffa500" : nS.test(n3.color) || console.warn("A user uses an unsupported color format", n3), null == n3.name && (n3.name = `User: ${d2}`);
        let h2 = nD(u2, l2.type, i.sH(t11.cursor.anchor), l2.binding.mapping), p2 = nD(u2, l2.type, i.sH(t11.cursor.head), l2.binding.mapping);
        if (null !== h2 && null !== p2) {
          let t12 = a.T9(e10.doc.content.size - 1, 0);
          h2 = a.jk(h2, t12), p2 = a.jk(p2, t12), c2.push(o.NZ.widget(p2, () => r2(n3, d2), { key: d2 + "", side: 10 }));
          let i2 = a.jk(h2, p2), l3 = a.T9(h2, p2);
          c2.push(o.NZ.inline(i2, l3, s2(n3, d2), { inclusiveEnd: true, inclusiveStart: false }));
        }
      }
    }), o.zF.create(e10.doc, c2));
  }, nF = (e10, { awarenessStateFilter: t10 = nx, cursorBuilder: n2 = nk, selectionBuilder: r2 = nE, getSelection: o2 = (e11) => e11.selection } = {}, a2 = "cursor") => new s.k_({ key: tW, state: { init: (i2, o3) => nC(o3, e10, t10, n2, r2), apply(i2, o3, s2, a3) {
    let l2 = tH.getState(a3), u2 = i2.getMeta(tW);
    return l2 && l2.isChangeOrigin || u2 && u2.awarenessUpdated ? nC(a3, e10, t10, n2, r2) : o3.map(i2.mapping, i2.doc);
  } }, props: { decorations: (e11) => tW.getState(e11) }, view: (t11) => {
    let n3 = () => {
      t11.docView && ng(t11, tW, { awarenessUpdated: true });
    }, r3 = () => {
      let n4 = tH.getState(t11.state), r4 = e10.getLocalState() || {};
      if (t11.hasFocus()) {
        let s2 = o2(t11.state), l2 = nv(s2.anchor, n4.type, n4.binding.mapping), u2 = nv(s2.head, n4.type, n4.binding.mapping);
        null != r4.cursor && i.uG(i.sH(r4.cursor.anchor), l2) && i.uG(i.sH(r4.cursor.head), u2) || e10.setLocalStateField(a2, { anchor: l2, head: u2 });
      } else null != r4.cursor && null !== nD(n4.doc, n4.type, i.sH(r4.cursor.anchor), n4.binding.mapping) && e10.setLocalStateField(a2, null);
    };
    return e10.on("change", n3), t11.dom.addEventListener("focusin", r3), t11.dom.addEventListener("focusout", r3), { update: r3, destroy: () => {
      t11.dom.removeEventListener("focusin", r3), t11.dom.removeEventListener("focusout", r3), e10.off("change", n3), e10.setLocalStateField(a2, null);
    } };
  } }), nA = (e10) => {
    let t10 = tq.getState(e10).undoManager;
    if (null != t10) return t10.undo(), true;
  }, nT = (e10) => {
    let t10 = tq.getState(e10).undoManager;
    if (null != t10) return t10.redo(), true;
  }, nO = /* @__PURE__ */ new Set(["paragraph"]), nM = (e10, t10) => !(e10 instanceof i.q7) || !(e10.content instanceof i.cM) || !(e10.content.type instanceof i.EY || e10.content.type instanceof i.WF && t10.has(e10.content.type.nodeName)) || 0 === e10.content.type._length, nR = ({ protectedNodes: e10 = nO, trackedOrigins: t10 = [], undoManager: n2 = null } = {}) => new s.k_({ key: tq, state: { init: (r2, o2) => {
    let s2 = tH.getState(o2), a2 = n2 || new i.ad(s2.type, { trackedOrigins: new Set([tH].concat(t10)), deleteFilter: (t11) => nM(t11, e10), captureTransaction: (e11) => false !== e11.meta.get("addToHistory") });
    return { undoManager: a2, prevSel: null, hasUndoOps: a2.undoStack.length > 0, hasRedoOps: a2.redoStack.length > 0 };
  }, apply: (e11, t11, n3, r2) => {
    let i2 = tH.getState(r2).binding, o2 = t11.undoManager, s2 = o2.undoStack.length > 0, a2 = o2.redoStack.length > 0;
    return i2 ? { undoManager: o2, prevSel: t1(i2, n3), hasUndoOps: s2, hasRedoOps: a2 } : s2 !== t11.hasUndoOps || a2 !== t11.hasRedoOps ? Object.assign({}, t11, { hasUndoOps: o2.undoStack.length > 0, hasRedoOps: o2.redoStack.length > 0 }) : t11;
  } }, view: (e11) => {
    let t11 = tH.getState(e11.state), n3 = tq.getState(e11.state).undoManager;
    return n3.on("stack-item-added", ({ stackItem: n4 }) => {
      let r2 = t11.binding;
      r2 && n4.meta.set(r2, tq.getState(e11.state).prevSel);
    }), n3.on("stack-item-popped", ({ stackItem: e12 }) => {
      let n4 = t11.binding;
      n4 && (n4.beforeTransactionSelection = e12.meta.get(n4) || n4.beforeTransactionSelection);
    }), { destroy: () => {
      n3.destroy();
    } };
  } });
}, 97243: (e, t, n) => {
  n.d(t, { g: () => r });
  var r = (0, n(53239).createContext)(true);
}, 97329: (e, t, n) => {
  var r = n(53239), i = n(18222), o = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, s = i.useSyncExternalStore, a = r.useRef, l = r.useEffect, u = r.useMemo, c = r.useDebugValue;
  t.useSyncExternalStoreWithSelector = function(e2, t2, n2, r2, i2) {
    var d = a(null);
    if (null === d.current) {
      var h = { hasValue: false, value: null };
      d.current = h;
    } else h = d.current;
    var p = s(e2, (d = u(function() {
      function e3(e4) {
        if (!l2) {
          if (l2 = true, s2 = e4, e4 = r2(e4), void 0 !== i2 && h.hasValue) {
            var t3 = h.value;
            if (i2(t3, e4)) return a2 = t3;
          }
          return a2 = e4;
        }
        if (t3 = a2, o(s2, e4)) return t3;
        var n3 = r2(e4);
        return void 0 !== i2 && i2(t3, n3) ? (s2 = e4, t3) : (s2 = e4, a2 = n3);
      }
      var s2, a2, l2 = false, u2 = void 0 === n2 ? null : n2;
      return [function() {
        return e3(t2());
      }, null === u2 ? void 0 : function() {
        return e3(u2());
      }];
    }, [t2, n2, r2, i2]))[0], d[1]);
    return l(function() {
      h.hasValue = true, h.value = p;
    }, [p]), c(p), p;
  };
}, 98015: (e, t, n) => {
  n.r(t), n.d(t, { Decoder: () => d, IncUintOptRleDecoder: () => J, IntDiffDecoder: () => H, IntDiffOptRleDecoder: () => K, RleDecoder: () => V, RleIntDiffDecoder: () => q, StringDecoder: () => Q, UintOptRleDecoder: () => W, _readVarStringNative: () => M, _readVarStringPolyfill: () => O, clone: () => f, createDecoder: () => h, hasContent: () => p, peekUint16: () => E, peekUint32: () => S, peekUint8: () => k, peekVarInt: () => T, peekVarString: () => P, peekVarUint: () => A, readAny: () => U, readBigInt64: () => L, readBigUint64: () => j, readFloat32: () => N, readFloat64: () => $, readFromDataView: () => _, readTailAsUint8Array: () => v, readTerminatedString: () => B, readTerminatedUint8Array: () => I, readUint16: () => b, readUint32: () => w, readUint32BigEndian: () => x, readUint8: () => D, readUint8Array: () => m, readVarInt: () => F, readVarString: () => R, readVarUint: () => C, readVarUint8Array: () => g, skip8: () => y });
  var r = n(45575), i = n(22632), o = n(41307), s = n(13995), a = n(7832), l = n(12039);
  let u = a.create("Unexpected end of array"), c = a.create("Integer out of Range");
  class d {
    constructor(e2) {
      this.arr = e2, this.pos = 0;
    }
  }
  let h = (e2) => new d(e2), p = (e2) => e2.pos !== e2.arr.length, f = (e2, t2 = e2.pos) => {
    let n2 = h(e2.arr);
    return n2.pos = t2, n2;
  }, m = (e2, t2) => {
    let n2 = new Uint8Array(e2.arr.buffer, e2.pos + e2.arr.byteOffset, t2);
    return e2.pos += t2, n2;
  }, g = (e2) => m(e2, C(e2)), v = (e2) => m(e2, e2.arr.length - e2.pos), y = (e2) => e2.pos++, D = (e2) => e2.arr[e2.pos++], b = (e2) => {
    let t2 = e2.arr[e2.pos] + (e2.arr[e2.pos + 1] << 8);
    return e2.pos += 2, t2;
  }, w = (e2) => {
    let t2 = e2.arr[e2.pos] + (e2.arr[e2.pos + 1] << 8) + (e2.arr[e2.pos + 2] << 16) + (e2.arr[e2.pos + 3] << 24) >>> 0;
    return e2.pos += 4, t2;
  }, x = (e2) => {
    let t2 = e2.arr[e2.pos + 3] + (e2.arr[e2.pos + 2] << 8) + (e2.arr[e2.pos + 1] << 16) + (e2.arr[e2.pos] << 24) >>> 0;
    return e2.pos += 4, t2;
  }, k = (e2) => e2.arr[e2.pos], E = (e2) => e2.arr[e2.pos] + (e2.arr[e2.pos + 1] << 8), S = (e2) => e2.arr[e2.pos] + (e2.arr[e2.pos + 1] << 8) + (e2.arr[e2.pos + 2] << 16) + (e2.arr[e2.pos + 3] << 24) >>> 0, C = (e2) => {
    let t2 = 0, n2 = 1, i2 = e2.arr.length;
    for (; e2.pos < i2; ) {
      let i3 = e2.arr[e2.pos++];
      if (t2 += (i3 & r.BITS7) * n2, n2 *= 128, i3 < r.BIT8) return t2;
      if (t2 > o.Is) throw c;
    }
    throw u;
  }, F = (e2) => {
    let t2 = e2.arr[e2.pos++], n2 = t2 & r.BITS6, i2 = 64, s2 = (t2 & r.BIT7) > 0 ? -1 : 1;
    if ((t2 & r.BIT8) == 0) return s2 * n2;
    let a2 = e2.arr.length;
    for (; e2.pos < a2; ) {
      if (n2 += ((t2 = e2.arr[e2.pos++]) & r.BITS7) * i2, i2 *= 128, t2 < r.BIT8) return s2 * n2;
      if (n2 > o.Is) throw c;
    }
    throw u;
  }, A = (e2) => {
    let t2 = e2.pos, n2 = C(e2);
    return e2.pos = t2, n2;
  }, T = (e2) => {
    let t2 = e2.pos, n2 = F(e2);
    return e2.pos = t2, n2;
  }, O = (e2) => {
    let t2 = C(e2);
    if (0 === t2) return "";
    {
      let n2 = String.fromCodePoint(D(e2));
      if (--t2 < 100) for (; t2--; ) n2 += String.fromCodePoint(D(e2));
      else for (; t2 > 0; ) {
        let r2 = t2 < 1e4 ? t2 : 1e4, i2 = e2.arr.subarray(e2.pos, e2.pos + r2);
        e2.pos += r2, n2 += String.fromCodePoint.apply(null, i2), t2 -= r2;
      }
      return decodeURIComponent(escape(n2));
    }
  }, M = (e2) => s.utf8TextDecoder.decode(g(e2)), R = s.utf8TextDecoder ? M : O, I = (e2) => {
    let t2, n2 = l.createEncoder();
    for (; ; ) {
      if (0 === (t2 = D(e2))) return l.toUint8Array(n2);
      1 === t2 && (t2 = D(e2)), l.write(n2, t2);
    }
  }, B = (e2) => s.decodeUtf8(I(e2)), P = (e2) => {
    let t2 = e2.pos, n2 = R(e2);
    return e2.pos = t2, n2;
  }, _ = (e2, t2) => {
    let n2 = new DataView(e2.arr.buffer, e2.arr.byteOffset + e2.pos, t2);
    return e2.pos += t2, n2;
  }, N = (e2) => _(e2, 4).getFloat32(0, false), $ = (e2) => _(e2, 8).getFloat64(0, false), L = (e2) => _(e2, 8).getBigInt64(0, false), j = (e2) => _(e2, 8).getBigUint64(0, false), z = [(e2) => void 0, (e2) => null, F, N, $, L, (e2) => false, (e2) => true, R, (e2) => {
    let t2 = C(e2), n2 = {};
    for (let r2 = 0; r2 < t2; r2++) n2[R(e2)] = U(e2);
    return n2;
  }, (e2) => {
    let t2 = C(e2), n2 = [];
    for (let r2 = 0; r2 < t2; r2++) n2.push(U(e2));
    return n2;
  }, g], U = (e2) => z[127 - D(e2)](e2);
  class V extends d {
    constructor(e2, t2) {
      super(e2), this.reader = t2, this.s = null, this.count = 0;
    }
    read() {
      return 0 === this.count && (this.s = this.reader(this), p(this) ? this.count = C(this) + 1 : this.count = -1), this.count--, this.s;
    }
  }
  class H extends d {
    constructor(e2, t2) {
      super(e2), this.s = t2;
    }
    read() {
      return this.s += F(this), this.s;
    }
  }
  class q extends d {
    constructor(e2, t2) {
      super(e2), this.s = t2, this.count = 0;
    }
    read() {
      return 0 === this.count && (this.s += F(this), p(this) ? this.count = C(this) + 1 : this.count = -1), this.count--, this.s;
    }
  }
  class W extends d {
    constructor(e2) {
      super(e2), this.s = 0, this.count = 0;
    }
    read() {
      if (0 === this.count) {
        this.s = F(this);
        let e2 = i.isNegativeZero(this.s);
        this.count = 1, e2 && (this.s = -this.s, this.count = C(this) + 2);
      }
      return this.count--, this.s;
    }
  }
  class J extends d {
    constructor(e2) {
      super(e2), this.s = 0, this.count = 0;
    }
    read() {
      if (0 === this.count) {
        this.s = F(this);
        let e2 = i.isNegativeZero(this.s);
        this.count = 1, e2 && (this.s = -this.s, this.count = C(this) + 2);
      }
      return this.count--, this.s++;
    }
  }
  class K extends d {
    constructor(e2) {
      super(e2), this.s = 0, this.count = 0, this.diff = 0;
    }
    read() {
      if (0 === this.count) {
        let e2 = F(this);
        this.diff = i.floor(e2 / 2), this.count = 1, 1 & e2 && (this.count = C(this) + 2);
      }
      return this.s += this.diff, this.count--, this.s;
    }
  }
  class Q {
    constructor(e2) {
      this.decoder = new W(e2), this.str = R(this.decoder), this.spos = 0;
    }
    read() {
      let e2 = this.spos + this.decoder.read(), t2 = this.str.slice(this.spos, e2);
      return this.spos = e2, t2;
    }
  }
}, 98158: (e, t, n) => {
  n.d(t, { A: () => i });
  var r = n(68102), i = r.CU.create({ name: "subscript", addOptions: () => ({ HTMLAttributes: {} }), parseHTML: () => [{ tag: "sub" }, { style: "vertical-align", getAttrs: (e2) => "sub" === e2 && null }], renderHTML({ HTMLAttributes: e2 }) {
    return ["sub", (0, r.KV)(this.options.HTMLAttributes, e2), 0];
  }, addCommands() {
    return { setSubscript: () => ({ commands: e2 }) => e2.setMark(this.name), toggleSubscript: () => ({ commands: e2 }) => e2.toggleMark(this.name), unsetSubscript: () => ({ commands: e2 }) => e2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-,": () => this.editor.commands.toggleSubscript() };
  } });
}, 98213: (e, t, n) => {
  var r = n(6350), i = n(29875), o = n(18461), s = n(25153), a = n(17915), l = n(15762);
  t.f = r && !i ? Object.defineProperties : function(e2, t2) {
    s(e2);
    for (var n2, r2 = a(t2), i2 = l(t2), u = i2.length, c = 0; u > c; ) o.f(e2, n2 = i2[c++], r2[n2]);
    return e2;
  };
}, 98876: (e, t, n) => {
  e.exports = !n(64013)(function() {
    var e2 = (function() {
    }).bind();
    return "function" != typeof e2 || e2.hasOwnProperty("prototype");
  });
}, 99190: (e, t, n) => {
  var r = n(1732), i = n(35094), o = n(98876), s = r(r.bind);
  e.exports = function(e2, t2) {
    return i(e2), void 0 === t2 ? e2 : o ? s(e2, t2) : function() {
      return e2.apply(t2, arguments);
    };
  };
} }]);
