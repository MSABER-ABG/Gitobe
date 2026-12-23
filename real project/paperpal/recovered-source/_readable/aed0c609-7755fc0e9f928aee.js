"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[66171], { 53110: (e, t, n) => {
  n.d(t, { BQ: () => eg, CU: () => I, JJ: () => e$, KE: () => eA, KV: () => y, OX: () => eN, Op: () => ef, YY: () => F, Yv: () => eB, Zc: () => eL, bP: () => eD, gk: () => k, iI: () => h, jT: () => ej, tG: () => eI, zU: () => v });
  var r = n(30131), o = n(12029), i = n(77333), s = n(76629), a = n(75373), l = n(78236), d = n(48247);
  function c(e2) {
    let { state: t2, transaction: n2 } = e2, { selection: r2 } = n2, { doc: o2 } = n2, { storedMarks: i2 } = n2;
    return { ...t2, apply: t2.apply.bind(t2), applyTransaction: t2.applyTransaction.bind(t2), plugins: t2.plugins, schema: t2.schema, reconfigure: t2.reconfigure.bind(t2), toJSON: t2.toJSON.bind(t2), get storedMarks() {
      return i2;
    }, get selection() {
      return r2;
    }, get doc() {
      return o2;
    }, get tr() {
      return r2 = n2.selection, o2 = n2.doc, i2 = n2.storedMarks, n2;
    } };
  }
  class p {
    constructor(e2) {
      this.editor = e2.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e2.state;
    }
    get hasCustomState() {
      return !!this.customState;
    }
    get state() {
      return this.customState || this.editor.state;
    }
    get commands() {
      let { rawCommands: e2, editor: t2, state: n2 } = this, { view: r2 } = t2, { tr: o2 } = n2, i2 = this.buildProps(o2);
      return Object.fromEntries(Object.entries(e2).map(([e3, t3]) => [e3, (...e4) => {
        let n3 = t3(...e4)(i2);
        return o2.getMeta("preventDispatch") || this.hasCustomState || r2.dispatch(o2), n3;
      }]));
    }
    get chain() {
      return () => this.createChain();
    }
    get can() {
      return () => this.createCan();
    }
    createChain(e2, t2 = true) {
      let { rawCommands: n2, editor: r2, state: o2 } = this, { view: i2 } = r2, s2 = [], a2 = !!e2, l2 = e2 || o2.tr, d2 = { ...Object.fromEntries(Object.entries(n2).map(([e3, n3]) => [e3, (...e4) => {
        let r3 = this.buildProps(l2, t2), o3 = n3(...e4)(r3);
        return s2.push(o3), d2;
      }])), run: () => (a2 || !t2 || l2.getMeta("preventDispatch") || this.hasCustomState || i2.dispatch(l2), s2.every((e3) => true === e3)) };
      return d2;
    }
    createCan(e2) {
      let { rawCommands: t2, state: n2 } = this, r2 = e2 || n2.tr, o2 = this.buildProps(r2, false);
      return { ...Object.fromEntries(Object.entries(t2).map(([e3, t3]) => [e3, (...e4) => t3(...e4)({ ...o2, dispatch: void 0 })])), chain: () => this.createChain(r2, false) };
    }
    buildProps(e2, t2 = true) {
      let { rawCommands: n2, editor: r2, state: o2 } = this, { view: i2 } = r2, s2 = { tr: e2, editor: r2, view: i2, state: c({ state: o2, transaction: e2 }), dispatch: t2 ? () => void 0 : void 0, chain: () => this.createChain(e2, t2), can: () => this.createCan(e2), get commands() {
        return Object.fromEntries(Object.entries(n2).map(([e3, t3]) => [e3, (...e4) => t3(...e4)(s2)]));
      } };
      return s2;
    }
  }
  class u {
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
    once(e2, t2) {
      let n2 = (...r2) => {
        this.off(e2, n2), t2.apply(this, r2);
      };
      return this.on(e2, n2);
    }
    removeAllListeners() {
      this.callbacks = {};
    }
  }
  function h(e2, t2, n2) {
    return void 0 === e2.config[t2] && e2.parent ? h(e2.parent, t2, n2) : "function" == typeof e2.config[t2] ? e2.config[t2].bind({ ...n2, parent: e2.parent ? h(e2.parent, t2, n2) : null }) : e2.config[t2];
  }
  function m(e2) {
    let t2 = e2.filter((e3) => "extension" === e3.type);
    return { baseExtensions: t2, nodeExtensions: e2.filter((e3) => "node" === e3.type), markExtensions: e2.filter((e3) => "mark" === e3.type) };
  }
  function f(e2) {
    let t2 = [], { nodeExtensions: n2, markExtensions: r2 } = m(e2), o2 = [...n2, ...r2], i2 = { default: null, rendered: true, renderHTML: null, parseHTML: null, keepOnSplit: true, isRequired: false };
    return e2.forEach((e3) => {
      let n3 = { name: e3.name, options: e3.options, storage: e3.storage, extensions: o2 }, r3 = h(e3, "addGlobalAttributes", n3);
      r3 && r3().forEach((e4) => {
        e4.types.forEach((n4) => {
          Object.entries(e4.attributes).forEach(([e5, r4]) => {
            t2.push({ type: n4, name: e5, attribute: { ...i2, ...r4 } });
          });
        });
      });
    }), o2.forEach((e3) => {
      let n3 = { name: e3.name, options: e3.options, storage: e3.storage }, r3 = h(e3, "addAttributes", n3);
      r3 && Object.entries(r3()).forEach(([n4, r4]) => {
        let o3 = { ...i2, ...r4 };
        "function" == typeof (null == o3 ? void 0 : o3.default) && (o3.default = o3.default()), (null == o3 ? void 0 : o3.isRequired) && (null == o3 ? void 0 : o3.default) === void 0 && delete o3.default, t2.push({ type: e3.name, name: n4, attribute: o3 });
      });
    }), t2;
  }
  function g(e2, t2) {
    if ("string" == typeof e2) {
      if (!t2.nodes[e2]) throw Error(`There is no node type named '${e2}'. Maybe you forgot to add the extension?`);
      return t2.nodes[e2];
    }
    return e2;
  }
  function y(...e2) {
    return e2.filter((e3) => !!e3).reduce((e3, t2) => {
      let n2 = { ...e3 };
      return Object.entries(t2).forEach(([e4, t3]) => {
        if (!n2[e4]) {
          n2[e4] = t3;
          return;
        }
        if ("class" === e4) {
          let r2 = t3 ? String(t3).split(" ") : [], o2 = n2[e4] ? n2[e4].split(" ") : [], i2 = r2.filter((e5) => !o2.includes(e5));
          n2[e4] = [...o2, ...i2].join(" ");
        } else if ("style" === e4) {
          let r2 = t3 ? t3.split(";").map((e5) => e5.trim()).filter(Boolean) : [], o2 = n2[e4] ? n2[e4].split(";").map((e5) => e5.trim()).filter(Boolean) : [], i2 = /* @__PURE__ */ new Map();
          o2.forEach((e5) => {
            let [t4, n3] = e5.split(":").map((e6) => e6.trim());
            i2.set(t4, n3);
          }), r2.forEach((e5) => {
            let [t4, n3] = e5.split(":").map((e6) => e6.trim());
            i2.set(t4, n3);
          }), n2[e4] = Array.from(i2.entries()).map(([e5, t4]) => `${e5}: ${t4}`).join("; ");
        } else n2[e4] = t3;
      }), n2;
    }, {});
  }
  function v(e2, t2) {
    return t2.filter((t3) => t3.type === e2.type.name).filter((e3) => e3.attribute.rendered).map((t3) => t3.attribute.renderHTML ? t3.attribute.renderHTML(e2.attrs) || {} : { [t3.name]: e2.attrs[t3.name] }).reduce((e3, t3) => y(e3, t3), {});
  }
  function b(e2) {
    return "function" == typeof e2;
  }
  function k(e2, t2, ...n2) {
    return b(e2) ? t2 ? e2.bind(t2)(...n2) : e2(...n2) : e2;
  }
  function w(e2, t2) {
    return "style" in e2 ? e2 : { ...e2, getAttrs: (n2) => {
      let r2 = e2.getAttrs ? e2.getAttrs(n2) : e2.attrs;
      if (false === r2) return false;
      let o2 = t2.reduce((e3, t3) => {
        var r3;
        let o3 = t3.attribute.parseHTML ? t3.attribute.parseHTML(n2) : "string" != typeof (r3 = n2.getAttribute(t3.name)) ? r3 : r3.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(r3) : "true" === r3 || "false" !== r3 && r3;
        return null == o3 ? e3 : { ...e3, [t3.name]: o3 };
      }, {});
      return { ...r2, ...o2 };
    } };
  }
  function M(e2) {
    return Object.fromEntries(Object.entries(e2).filter(([e3, t2]) => !("attrs" === e3 && (function(e4 = {}) {
      return 0 === Object.keys(e4).length && e4.constructor === Object;
    })(t2)) && null != t2));
  }
  function x(e2, t2) {
    var n2;
    let r2 = f(e2), { nodeExtensions: o2, markExtensions: i2 } = m(e2), a2 = null == (n2 = o2.find((e3) => h(e3, "topNode"))) ? void 0 : n2.name, l2 = Object.fromEntries(o2.map((n3) => {
      let o3 = r2.filter((e3) => e3.type === n3.name), i3 = { name: n3.name, options: n3.options, storage: n3.storage, editor: t2 }, s2 = M({ ...e2.reduce((e3, t3) => {
        let r3 = h(t3, "extendNodeSchema", i3);
        return { ...e3, ...r3 ? r3(n3) : {} };
      }, {}), content: k(h(n3, "content", i3)), marks: k(h(n3, "marks", i3)), group: k(h(n3, "group", i3)), inline: k(h(n3, "inline", i3)), atom: k(h(n3, "atom", i3)), selectable: k(h(n3, "selectable", i3)), draggable: k(h(n3, "draggable", i3)), code: k(h(n3, "code", i3)), whitespace: k(h(n3, "whitespace", i3)), linebreakReplacement: k(h(n3, "linebreakReplacement", i3)), defining: k(h(n3, "defining", i3)), isolating: k(h(n3, "isolating", i3)), attrs: Object.fromEntries(o3.map((e3) => {
        var t3;
        return [e3.name, { default: null == (t3 = null == e3 ? void 0 : e3.attribute) ? void 0 : t3.default }];
      })) }), a3 = k(h(n3, "parseHTML", i3));
      a3 && (s2.parseDOM = a3.map((e3) => w(e3, o3)));
      let l3 = h(n3, "renderHTML", i3);
      l3 && (s2.toDOM = (e3) => l3({ node: e3, HTMLAttributes: v(e3, o3) }));
      let d3 = h(n3, "renderText", i3);
      return d3 && (s2.toText = d3), [n3.name, s2];
    })), d2 = Object.fromEntries(i2.map((n3) => {
      let o3 = r2.filter((e3) => e3.type === n3.name), i3 = { name: n3.name, options: n3.options, storage: n3.storage, editor: t2 }, s2 = M({ ...e2.reduce((e3, t3) => {
        let r3 = h(t3, "extendMarkSchema", i3);
        return { ...e3, ...r3 ? r3(n3) : {} };
      }, {}), inclusive: k(h(n3, "inclusive", i3)), excludes: k(h(n3, "excludes", i3)), group: k(h(n3, "group", i3)), spanning: k(h(n3, "spanning", i3)), code: k(h(n3, "code", i3)), attrs: Object.fromEntries(o3.map((e3) => {
        var t3;
        return [e3.name, { default: null == (t3 = null == e3 ? void 0 : e3.attribute) ? void 0 : t3.default }];
      })) }), a3 = k(h(n3, "parseHTML", i3));
      a3 && (s2.parseDOM = a3.map((e3) => w(e3, o3)));
      let l3 = h(n3, "renderHTML", i3);
      return l3 && (s2.toDOM = (e3) => l3({ mark: e3, HTMLAttributes: v(e3, o3) })), [n3.name, s2];
    }));
    return new s.Sj({ topNode: a2, nodes: l2, marks: d2 });
  }
  function O(e2, t2) {
    return t2.nodes[e2] || t2.marks[e2] || null;
  }
  function E(e2, t2) {
    return Array.isArray(t2) ? t2.some((t3) => ("string" == typeof t3 ? t3 : t3.name) === e2.name) : t2;
  }
  function S(e2, t2) {
    let n2 = s.ZF.fromSchema(t2).serializeFragment(e2), r2 = document.implementation.createHTMLDocument().createElement("div");
    return r2.appendChild(n2), r2.innerHTML;
  }
  let C = (e2, t2 = 500) => {
    let n2 = "", r2 = e2.parentOffset;
    return e2.parent.nodesBetween(Math.max(0, r2 - t2), r2, (e3, t3, o2, i2) => {
      var s2, a2;
      let l2 = (null == (a2 = (s2 = e3.type.spec).toText) ? void 0 : a2.call(s2, { node: e3, pos: t3, parent: o2, index: i2 })) || e3.textContent || "%leaf%";
      n2 += e3.isAtom && !e3.isText ? l2 : l2.slice(0, Math.max(0, r2 - t3));
    }), n2;
  };
  function T(e2) {
    return "[object RegExp]" === Object.prototype.toString.call(e2);
  }
  class P {
    constructor(e2) {
      this.find = e2.find, this.handler = e2.handler;
    }
  }
  let A = (e2, t2) => {
    if (T(t2)) return t2.exec(e2);
    let n2 = t2(e2);
    if (!n2) return null;
    let r2 = [n2.text];
    return r2.index = n2.index, r2.input = e2, r2.data = n2.data, n2.replaceWith && (n2.text.includes(n2.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r2.push(n2.replaceWith)), r2;
  };
  function N(e2) {
    var t2;
    let { editor: n2, from: r2, to: o2, text: i2, rules: s2, plugin: a2 } = e2, { view: l2 } = n2;
    if (l2.composing) return false;
    let d2 = l2.state.doc.resolve(r2);
    if (d2.parent.type.spec.code || (null == (t2 = d2.nodeBefore || d2.nodeAfter) ? void 0 : t2.marks.find((e3) => e3.type.spec.code))) return false;
    let u2 = false, h2 = C(d2) + i2;
    return s2.forEach((e3) => {
      if (u2) return;
      let t3 = A(h2, e3.find);
      if (!t3) return;
      let s3 = l2.state.tr, d3 = c({ state: l2.state, transaction: s3 }), m2 = { from: r2 - (t3[0].length - i2.length), to: o2 }, { commands: f2, chain: g2, can: y2 } = new p({ editor: n2, state: d3 });
      null !== e3.handler({ state: d3, range: m2, match: t3, commands: f2, chain: g2, can: y2 }) && s3.steps.length && (s3.setMeta(a2, { transform: s3, from: r2, to: o2, text: i2 }), l2.dispatch(s3), u2 = true);
    }), u2;
  }
  function j(e2) {
    return "Object" === Object.prototype.toString.call(e2).slice(8, -1) && e2.constructor === Object && Object.getPrototypeOf(e2) === Object.prototype;
  }
  function $(e2, t2) {
    let n2 = { ...e2 };
    return j(e2) && j(t2) && Object.keys(t2).forEach((r2) => {
      j(t2[r2]) && j(e2[r2]) ? n2[r2] = $(e2[r2], t2[r2]) : n2[r2] = t2[r2];
    }), n2;
  }
  class I {
    constructor(e2 = {}) {
      this.type = "mark", this.name = "mark", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e2 }, this.name = this.config.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = k(h(this, "addOptions", { name: this.name }))), this.storage = k(h(this, "addStorage", { name: this.name, options: this.options })) || {};
    }
    static create(e2 = {}) {
      return new I(e2);
    }
    configure(e2 = {}) {
      let t2 = this.extend({ ...this.config, addOptions: () => $(this.options, e2) });
      return t2.name = this.name, t2.parent = this.parent, t2;
    }
    extend(e2 = {}) {
      let t2 = new I(e2);
      return t2.parent = this, this.child = t2, t2.name = e2.name ? e2.name : t2.parent.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t2.name}".`), t2.options = k(h(t2, "addOptions", { name: t2.name })), t2.storage = k(h(t2, "addStorage", { name: t2.name, options: t2.options })), t2;
    }
    static handleExit({ editor: e2, mark: t2 }) {
      let { tr: n2 } = e2.state, r2 = e2.state.selection.$from;
      if (r2.pos === r2.end()) {
        let o2 = r2.marks();
        if (!o2.find((e3) => (null == e3 ? void 0 : e3.type.name) === t2.name)) return false;
        let i2 = o2.find((e3) => (null == e3 ? void 0 : e3.type.name) === t2.name);
        return i2 && n2.removeStoredMark(i2), n2.insertText(" ", r2.pos), e2.view.dispatch(n2), true;
      }
      return false;
    }
  }
  class D {
    constructor(e2) {
      this.find = e2.find, this.handler = e2.handler;
    }
  }
  let B = (e2, t2, n2) => {
    if (T(t2)) return [...e2.matchAll(t2)];
    let r2 = t2(e2, n2);
    return r2 ? r2.map((t3) => {
      let n3 = [t3.text];
      return n3.index = t3.index, n3.input = e2, n3.data = t3.data, t3.replaceWith && (t3.text.includes(t3.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), n3.push(t3.replaceWith)), n3;
    }) : [];
  }, L = null, R = (e2) => {
    var t2;
    let n2 = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
    return null == (t2 = n2.clipboardData) || t2.setData("text/html", e2), n2;
  };
  class z {
    constructor(e2, t2) {
      this.splittableMarks = [], this.editor = t2, this.extensions = z.resolve(e2), this.schema = x(this.extensions, t2), this.setupExtensions();
    }
    static resolve(e2) {
      var t2;
      let n2 = z.sort(z.flatten(e2)), r2 = Array.from(new Set((t2 = n2.map((e3) => e3.name)).filter((e3, n3) => t2.indexOf(e3) !== n3)));
      return r2.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${r2.map((e3) => `'${e3}'`).join(", ")}]. This can lead to issues.`), n2;
    }
    static flatten(e2) {
      return e2.map((e3) => {
        let t2 = { name: e3.name, options: e3.options, storage: e3.storage }, n2 = h(e3, "addExtensions", t2);
        return n2 ? [e3, ...this.flatten(n2())] : e3;
      }).flat(10);
    }
    static sort(e2) {
      return e2.sort((e3, t2) => {
        let n2 = h(e3, "priority") || 100, r2 = h(t2, "priority") || 100;
        return n2 > r2 ? -1 : +(n2 < r2);
      });
    }
    get commands() {
      return this.extensions.reduce((e2, t2) => {
        let n2 = { name: t2.name, options: t2.options, storage: t2.storage, editor: this.editor, type: O(t2.name, this.schema) }, r2 = h(t2, "addCommands", n2);
        return r2 ? { ...e2, ...r2() } : e2;
      }, {});
    }
    get plugins() {
      let { editor: e2 } = this, t2 = z.sort([...this.extensions].reverse()), n2 = [], o2 = [], a2 = t2.map((t3) => {
        let r2 = { name: t3.name, options: t3.options, storage: t3.storage, editor: e2, type: O(t3.name, this.schema) }, s2 = [], a3 = h(t3, "addKeyboardShortcuts", r2), l2 = {};
        if ("mark" === t3.type && h(t3, "exitable", r2) && (l2.ArrowRight = () => I.handleExit({ editor: e2, mark: t3 })), a3) {
          let t4 = Object.fromEntries(Object.entries(a3()).map(([t5, n3]) => [t5, () => n3({ editor: e2 })]));
          l2 = { ...l2, ...t4 };
        }
        let d2 = (0, i.w)(l2);
        s2.push(d2);
        let c2 = h(t3, "addInputRules", r2);
        E(t3, e2.options.enableInputRules) && c2 && n2.push(...c2());
        let p2 = h(t3, "addPasteRules", r2);
        E(t3, e2.options.enablePasteRules) && p2 && o2.push(...p2());
        let u2 = h(t3, "addProseMirrorPlugins", r2);
        if (u2) {
          let e3 = u2();
          s2.push(...e3);
        }
        return s2;
      }).flat();
      return [(function(e3) {
        let { editor: t3, rules: n3 } = e3, o3 = new r.k_({ state: { init: () => null, apply(e4, r2, i2) {
          let a3 = e4.getMeta(o3);
          if (a3) return a3;
          let l2 = e4.getMeta("applyInputRules");
          return l2 && setTimeout(() => {
            let { text: e5 } = l2;
            "string" == typeof e5 || (e5 = S(s.FK.from(e5), i2.schema));
            let { from: r3 } = l2, a4 = r3 + e5.length;
            N({ editor: t3, from: r3, to: a4, text: e5, rules: n3, plugin: o3 });
          }), e4.selectionSet || e4.docChanged ? null : r2;
        } }, props: { handleTextInput: (e4, r2, i2, s2) => N({ editor: t3, from: r2, to: i2, text: s2, rules: n3, plugin: o3 }), handleDOMEvents: { compositionend: (e4) => (setTimeout(() => {
          let { $cursor: r2 } = e4.state.selection;
          r2 && N({ editor: t3, from: r2.pos, to: r2.pos, text: "", rules: n3, plugin: o3 });
        }), false) }, handleKeyDown(e4, r2) {
          if ("Enter" !== r2.key) return false;
          let { $cursor: i2 } = e4.state.selection;
          return !!i2 && N({ editor: t3, from: i2.pos, to: i2.pos, text: "\n", rules: n3, plugin: o3 });
        } }, isInputRules: true });
        return o3;
      })({ editor: e2, rules: n2 }), ...(function(e3) {
        let t3, { editor: n3, rules: o3 } = e3, i2 = null, a3 = false, l2 = false, d2 = "undefined" != typeof ClipboardEvent ? new ClipboardEvent("paste") : null;
        try {
          t3 = "undefined" != typeof DragEvent ? new DragEvent("drop") : null;
        } catch {
          t3 = null;
        }
        let u2 = ({ state: e4, from: r2, to: o4, rule: i3, pasteEvt: s2 }) => {
          let a4 = e4.tr;
          if ((function(e5) {
            let { editor: t4, state: n4, from: r3, to: o5, rule: i4, pasteEvent: s3, dropEvent: a5 } = e5, { commands: l3, chain: d3, can: c2 } = new p({ editor: t4, state: n4 }), u3 = [];
            return n4.doc.nodesBetween(r3, o5, (e6, t5) => {
              if (!e6.isTextblock || e6.type.spec.code) return;
              let p2 = Math.max(r3, t5), h2 = Math.min(o5, t5 + e6.content.size);
              B(e6.textBetween(p2 - t5, h2 - t5, void 0, "\uFFFC"), i4.find, s3).forEach((e7) => {
                if (void 0 === e7.index) return;
                let t6 = p2 + e7.index + 1, r4 = t6 + e7[0].length, o6 = { from: n4.tr.mapping.map(t6), to: n4.tr.mapping.map(r4) }, h3 = i4.handler({ state: n4, range: o6, match: e7, commands: l3, chain: d3, can: c2, pasteEvent: s3, dropEvent: a5 });
                u3.push(h3);
              });
            }), u3.every((e6) => null !== e6);
          })({ editor: n3, state: c({ state: e4, transaction: a4 }), from: Math.max(r2 - 1, 0), to: o4.b - 1, rule: i3, pasteEvent: s2, dropEvent: t3 }) && a4.steps.length) {
            try {
              t3 = "undefined" != typeof DragEvent ? new DragEvent("drop") : null;
            } catch {
              t3 = null;
            }
            return d2 = "undefined" != typeof ClipboardEvent ? new ClipboardEvent("paste") : null, a4;
          }
        };
        return o3.map((e4) => new r.k_({ view(e5) {
          let t4 = (t5) => {
            var r3;
            (i2 = (null == (r3 = e5.dom.parentElement) ? void 0 : r3.contains(t5.target)) ? e5.dom.parentElement : null) && (L = n3);
          }, r2 = () => {
            L && (L = null);
          };
          return window.addEventListener("dragstart", t4), window.addEventListener("dragend", r2), { destroy() {
            window.removeEventListener("dragstart", t4), window.removeEventListener("dragend", r2);
          } };
        }, props: { handleDOMEvents: { drop: (e5, n4) => {
          if (l2 = i2 === e5.dom.parentElement, t3 = n4, !l2) {
            let e6 = L;
            e6 && setTimeout(() => {
              let t4 = e6.state.selection;
              t4 && e6.commands.deleteRange({ from: t4.from, to: t4.to });
            }, 10);
          }
          return false;
        }, paste: (e5, t4) => {
          var n4;
          let r2 = null == (n4 = t4.clipboardData) ? void 0 : n4.getData("text/html");
          return d2 = t4, a3 = !!(null == r2 ? void 0 : r2.includes("data-pm-slice")), false;
        } } }, appendTransaction: (t4, n4, r2) => {
          let o4 = t4[0], i3 = "paste" === o4.getMeta("uiEvent") && !a3, c2 = "drop" === o4.getMeta("uiEvent") && !l2, p2 = o4.getMeta("applyPasteRules"), h2 = !!p2;
          if (!i3 && !c2 && !h2) return;
          if (h2) {
            let { text: t5 } = p2;
            "string" == typeof t5 || (t5 = S(s.FK.from(t5), r2.schema));
            let { from: n5 } = p2, o5 = n5 + t5.length;
            return u2({ rule: e4, state: r2, from: n5, to: { b: o5 }, pasteEvt: R(t5) });
          }
          let m2 = n4.doc.content.findDiffStart(r2.doc.content), f2 = n4.doc.content.findDiffEnd(r2.doc.content);
          if ("number" == typeof m2 && f2 && m2 !== f2.b) return u2({ rule: e4, state: r2, from: m2, to: f2, pasteEvt: d2 });
        } }));
      })({ editor: e2, rules: o2 }), ...a2];
    }
    get attributes() {
      return f(this.extensions);
    }
    get nodeViews() {
      let { editor: e2 } = this, { nodeExtensions: t2 } = m(this.extensions);
      return Object.fromEntries(t2.filter((e3) => !!h(e3, "addNodeView")).map((t3) => {
        let n2 = this.attributes.filter((e3) => e3.type === t3.name), r2 = { name: t3.name, options: t3.options, storage: t3.storage, editor: e2, type: g(t3.name, this.schema) }, o2 = h(t3, "addNodeView", r2);
        return o2 ? [t3.name, (r3, i2, s2, a2, l2) => {
          let d2 = v(r3, n2);
          return o2()({ node: r3, view: i2, getPos: s2, decorations: a2, innerDecorations: l2, editor: e2, extension: t3, HTMLAttributes: d2 });
        }] : [];
      }));
    }
    setupExtensions() {
      this.extensions.forEach((e2) => {
        var t2;
        this.editor.extensionStorage[e2.name] = e2.storage;
        let n2 = { name: e2.name, options: e2.options, storage: e2.storage, editor: this.editor, type: O(e2.name, this.schema) };
        "mark" === e2.type && (null == (t2 = k(h(e2, "keepOnSplit", n2))) || t2) && this.splittableMarks.push(e2.name);
        let r2 = h(e2, "onBeforeCreate", n2), o2 = h(e2, "onCreate", n2), i2 = h(e2, "onUpdate", n2), s2 = h(e2, "onSelectionUpdate", n2), a2 = h(e2, "onTransaction", n2), l2 = h(e2, "onFocus", n2), d2 = h(e2, "onBlur", n2), c2 = h(e2, "onDestroy", n2);
        r2 && this.editor.on("beforeCreate", r2), o2 && this.editor.on("create", o2), i2 && this.editor.on("update", i2), s2 && this.editor.on("selectionUpdate", s2), a2 && this.editor.on("transaction", a2), l2 && this.editor.on("focus", l2), d2 && this.editor.on("blur", d2), c2 && this.editor.on("destroy", c2);
      });
    }
  }
  class F {
    constructor(e2 = {}) {
      this.type = "extension", this.name = "extension", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e2 }, this.name = this.config.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = k(h(this, "addOptions", { name: this.name }))), this.storage = k(h(this, "addStorage", { name: this.name, options: this.options })) || {};
    }
    static create(e2 = {}) {
      return new F(e2);
    }
    configure(e2 = {}) {
      let t2 = this.extend({ ...this.config, addOptions: () => $(this.options, e2) });
      return t2.name = this.name, t2.parent = this.parent, t2;
    }
    extend(e2 = {}) {
      let t2 = new F({ ...this.config, ...e2 });
      return t2.parent = this, this.child = t2, t2.name = e2.name ? e2.name : t2.parent.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t2.name}".`), t2.options = k(h(t2, "addOptions", { name: t2.name })), t2.storage = k(h(t2, "addStorage", { name: t2.name, options: t2.options })), t2;
    }
  }
  function _(e2, t2, n2) {
    let { from: r2, to: o2 } = t2, { blockSeparator: i2 = "\n\n", textSerializers: s2 = {} } = n2 || {}, a2 = "";
    return e2.nodesBetween(r2, o2, (e3, n3, l2, d2) => {
      var c2;
      e3.isBlock && n3 > r2 && (a2 += i2);
      let p2 = null == s2 ? void 0 : s2[e3.type.name];
      if (p2) return l2 && (a2 += p2({ node: e3, pos: n3, parent: l2, index: d2, range: t2 })), false;
      e3.isText && (a2 += null == (c2 = null == e3 ? void 0 : e3.text) ? void 0 : c2.slice(Math.max(r2, n3) - n3, o2 - n3));
    }), a2;
  }
  function H(e2) {
    return Object.fromEntries(Object.entries(e2.nodes).filter(([, e3]) => e3.spec.toText).map(([e3, t2]) => [e3, t2.spec.toText]));
  }
  let U = F.create({ name: "clipboardTextSerializer", addOptions: () => ({ blockSeparator: void 0 }), addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("clipboardTextSerializer"), props: { clipboardTextSerializer: () => {
      let { editor: e2 } = this, { state: t2, schema: n2 } = e2, { doc: r2, selection: o2 } = t2, { ranges: i2 } = o2, s2 = Math.min(...i2.map((e3) => e3.$from.pos)), a2 = Math.max(...i2.map((e3) => e3.$to.pos)), l2 = H(n2);
      return _(r2, { from: s2, to: a2 }, { ...void 0 !== this.options.blockSeparator ? { blockSeparator: this.options.blockSeparator } : {}, textSerializers: l2 });
    } } })];
  } });
  function K(e2, t2, n2 = { strict: true }) {
    let r2 = Object.keys(t2);
    return !r2.length || r2.every((r3) => n2.strict ? t2[r3] === e2[r3] : T(t2[r3]) ? t2[r3].test(e2[r3]) : t2[r3] === e2[r3]);
  }
  function V(e2, t2, n2 = {}) {
    return e2.find((e3) => e3.type === t2 && K(Object.fromEntries(Object.keys(n2).map((t3) => [t3, e3.attrs[t3]])), n2));
  }
  function W(e2, t2, n2 = {}) {
    return !!V(e2, t2, n2);
  }
  function G(e2, t2, n2) {
    var r2;
    if (!e2 || !t2) return;
    let o2 = e2.parent.childAfter(e2.parentOffset);
    if (o2.node && o2.node.marks.some((e3) => e3.type === t2) || (o2 = e2.parent.childBefore(e2.parentOffset)), !o2.node || !o2.node.marks.some((e3) => e3.type === t2) || (n2 = n2 || (null == (r2 = o2.node.marks[0]) ? void 0 : r2.attrs), !V([...o2.node.marks], t2, n2))) return;
    let i2 = o2.index, s2 = e2.start() + o2.offset, a2 = i2 + 1, l2 = s2 + o2.node.nodeSize;
    for (; i2 > 0 && W([...e2.parent.child(i2 - 1).marks], t2, n2); ) i2 -= 1, s2 -= e2.parent.child(i2).nodeSize;
    for (; a2 < e2.parent.childCount && W([...e2.parent.child(a2).marks], t2, n2); ) l2 += e2.parent.child(a2).nodeSize, a2 += 1;
    return { from: s2, to: l2 };
  }
  function q(e2, t2) {
    if ("string" == typeof e2) {
      if (!t2.marks[e2]) throw Error(`There is no mark type named '${e2}'. Maybe you forgot to add the extension?`);
      return t2.marks[e2];
    }
    return e2;
  }
  function J(e2) {
    return e2 instanceof r.U3;
  }
  function Y(e2 = 0, t2 = 0, n2 = 0) {
    return Math.min(Math.max(e2, t2), n2);
  }
  function X(e2, t2 = null) {
    if (!t2) return null;
    let n2 = r.LN.atStart(e2), o2 = r.LN.atEnd(e2);
    if ("start" === t2 || true === t2) return n2;
    if ("end" === t2) return o2;
    let i2 = n2.from, s2 = o2.to;
    return "all" === t2 ? r.U3.create(e2, Y(0, i2, s2), Y(e2.content.size, i2, s2)) : r.U3.create(e2, Y(t2, i2, s2), Y(t2, i2, s2));
  }
  function Z() {
    return "Android" === navigator.platform || /android/i.test(navigator.userAgent);
  }
  function Q() {
    return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
  }
  let ee = (e2) => {
    let t2 = e2.childNodes;
    for (let n2 = t2.length - 1; n2 >= 0; n2 -= 1) {
      let r2 = t2[n2];
      3 === r2.nodeType && r2.nodeValue && /^(\n\s\s|\n)$/.test(r2.nodeValue) ? e2.removeChild(r2) : 1 === r2.nodeType && ee(r2);
    }
    return e2;
  };
  function et(e2) {
    let t2 = `<body>${e2}</body>`;
    return ee(new window.DOMParser().parseFromString(t2, "text/html").body);
  }
  function en(e2, t2, n2) {
    if (e2 instanceof s.bP || e2 instanceof s.FK) return e2;
    n2 = { slice: true, parseOptions: {}, ...n2 };
    let r2 = "object" == typeof e2 && null !== e2, o2 = "string" == typeof e2;
    if (r2) try {
      if (Array.isArray(e2) && e2.length > 0) return s.FK.fromArray(e2.map((e3) => t2.nodeFromJSON(e3)));
      let r3 = t2.nodeFromJSON(e2);
      return n2.errorOnInvalidContent && r3.check(), r3;
    } catch (r3) {
      if (n2.errorOnInvalidContent) throw Error("[tiptap error]: Invalid JSON content", { cause: r3 });
      return console.warn("[tiptap warn]: Invalid content.", "Passed value:", e2, "Error:", r3), en("", t2, n2);
    }
    if (o2) {
      if (n2.errorOnInvalidContent) {
        let r4 = false, o3 = "", i2 = new s.Sj({ topNode: t2.spec.topNode, marks: t2.spec.marks, nodes: t2.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: (e3) => (r4 = true, o3 = "string" == typeof e3 ? e3 : e3.outerHTML, null) }] } }) });
        if (n2.slice ? s.S4.fromSchema(i2).parseSlice(et(e2), n2.parseOptions) : s.S4.fromSchema(i2).parse(et(e2), n2.parseOptions), n2.errorOnInvalidContent && r4) throw Error("[tiptap error]: Invalid HTML content", { cause: Error(`Invalid element found: ${o3}`) });
      }
      let r3 = s.S4.fromSchema(t2);
      return n2.slice ? r3.parseSlice(et(e2), n2.parseOptions).content : r3.parse(et(e2), n2.parseOptions);
    }
    return en("", t2, n2);
  }
  let er = (e2) => !("type" in e2);
  function eo() {
    return "undefined" != typeof navigator && /Mac/.test(navigator.platform);
  }
  function ei(e2, t2, n2 = {}) {
    let { from: r2, to: o2, empty: i2 } = e2.selection, s2 = t2 ? g(t2, e2.schema) : null, a2 = [];
    e2.doc.nodesBetween(r2, o2, (e3, t3) => {
      if (e3.isText) return;
      let n3 = Math.max(r2, t3), i3 = Math.min(o2, t3 + e3.nodeSize);
      a2.push({ node: e3, from: n3, to: i3 });
    });
    let l2 = o2 - r2, d2 = a2.filter((e3) => !s2 || s2.name === e3.node.type.name).filter((e3) => K(e3.node.attrs, n2, { strict: false }));
    return i2 ? !!d2.length : d2.reduce((e3, t3) => e3 + t3.to - t3.from, 0) >= l2;
  }
  function es(e2, t2) {
    return t2.nodes[e2] ? "node" : t2.marks[e2] ? "mark" : null;
  }
  function ea(e2, t2) {
    let n2 = "string" == typeof t2 ? [t2] : t2;
    return Object.keys(e2).reduce((t3, r2) => (n2.includes(r2) || (t3[r2] = e2[r2]), t3), {});
  }
  function el(e2, t2, n2 = {}, r2 = {}) {
    return en(e2, t2, { slice: false, parseOptions: n2, errorOnInvalidContent: r2.errorOnInvalidContent });
  }
  function ed(e2, t2) {
    let n2 = q(t2, e2.schema), { from: r2, to: o2, empty: i2 } = e2.selection, s2 = [];
    i2 ? (e2.storedMarks && s2.push(...e2.storedMarks), s2.push(...e2.selection.$head.marks())) : e2.doc.nodesBetween(r2, o2, (e3) => {
      s2.push(...e3.marks);
    });
    let a2 = s2.find((e3) => e3.type.name === n2.name);
    return a2 ? { ...a2.attrs } : {};
  }
  function ec(e2) {
    return (t2) => (function(e3, t3) {
      for (let n2 = e3.depth; n2 > 0; n2 -= 1) {
        let r2 = e3.node(n2);
        if (t3(r2)) return { pos: n2 > 0 ? e3.before(n2) : 0, start: e3.start(n2), depth: n2, node: r2 };
      }
    })(t2.$from, e2);
  }
  function ep(e2, t2, n2) {
    let r2 = [];
    return e2 === t2 ? n2.resolve(e2).marks().forEach((t3) => {
      let o2 = G(n2.resolve(e2), t3.type);
      o2 && r2.push({ mark: t3, ...o2 });
    }) : n2.nodesBetween(e2, t2, (e3, t3) => {
      e3 && (null == e3 ? void 0 : e3.nodeSize) !== void 0 && r2.push(...e3.marks.map((n3) => ({ from: t3, to: t3 + e3.nodeSize, mark: n3 })));
    }), r2;
  }
  function eu(e2, t2, n2) {
    return Object.fromEntries(Object.entries(n2).filter(([n3]) => {
      let r2 = e2.find((e3) => e3.type === t2 && e3.name === n3);
      return !!r2 && r2.attribute.keepOnSplit;
    }));
  }
  function eh(e2, t2, n2 = {}) {
    let { empty: r2, ranges: o2 } = e2.selection, i2 = t2 ? q(t2, e2.schema) : null;
    if (r2) return !!(e2.storedMarks || e2.selection.$from.marks()).filter((e3) => !i2 || i2.name === e3.type.name).find((e3) => K(e3.attrs, n2, { strict: false }));
    let s2 = 0, a2 = [];
    if (o2.forEach(({ $from: t3, $to: n3 }) => {
      let r3 = t3.pos, o3 = n3.pos;
      e2.doc.nodesBetween(r3, o3, (e3, t4) => {
        if (!e3.isText && !e3.marks.length) return;
        let n4 = Math.max(r3, t4), i3 = Math.min(o3, t4 + e3.nodeSize);
        s2 += i3 - n4, a2.push(...e3.marks.map((e4) => ({ mark: e4, from: n4, to: i3 })));
      });
    }), 0 === s2) return false;
    let l2 = a2.filter((e3) => !i2 || i2.name === e3.mark.type.name).filter((e3) => K(e3.mark.attrs, n2, { strict: false })).reduce((e3, t3) => e3 + t3.to - t3.from, 0), d2 = a2.filter((e3) => !i2 || e3.mark.type !== i2 && e3.mark.type.excludes(i2)).reduce((e3, t3) => e3 + t3.to - t3.from, 0);
    return (l2 > 0 ? l2 + d2 : l2) >= s2;
  }
  function em(e2, t2) {
    let { nodeExtensions: n2 } = m(t2), r2 = n2.find((t3) => t3.name === e2);
    if (!r2) return false;
    let o2 = { name: r2.name, options: r2.options, storage: r2.storage }, i2 = k(h(r2, "group", o2));
    return "string" == typeof i2 && i2.split(" ").includes("list");
  }
  function ef(e2, { checkChildren: t2 = true, ignoreWhitespace: n2 = false } = {}) {
    var r2;
    if (n2) {
      if ("hardBreak" === e2.type.name) return true;
      if (e2.isText) return /^\s*$/m.test(null != (r2 = e2.text) ? r2 : "");
    }
    if (e2.isText) return !e2.text;
    if (e2.isAtom || e2.isLeaf) return false;
    if (0 === e2.content.childCount) return true;
    if (t2) {
      let r3 = true;
      return e2.content.forEach((e3) => {
        false !== r3 && (ef(e3, { ignoreWhitespace: n2, checkChildren: t2 }) || (r3 = false));
      }), r3;
    }
    return false;
  }
  function eg(e2) {
    return e2 instanceof r.nh;
  }
  function ey(e2, t2) {
    let n2 = e2.storedMarks || e2.selection.$to.parentOffset && e2.selection.$from.marks();
    if (n2) {
      let r2 = n2.filter((e3) => null == t2 ? void 0 : t2.includes(e3.type.name));
      e2.tr.ensureMarks(r2);
    }
  }
  let ev = (e2, t2) => {
    let n2 = ec((e3) => e3.type === t2)(e2.selection);
    if (!n2) return true;
    let r2 = e2.doc.resolve(Math.max(0, n2.pos - 1)).before(n2.depth);
    if (void 0 === r2) return true;
    let o2 = e2.doc.nodeAt(r2);
    return !(n2.node.type === (null == o2 ? void 0 : o2.type) && (0, a.n9)(e2.doc, n2.pos)) || (e2.join(n2.pos), true);
  }, eb = (e2, t2) => {
    let n2 = ec((e3) => e3.type === t2)(e2.selection);
    if (!n2) return true;
    let r2 = e2.doc.resolve(n2.start).after(n2.depth);
    if (void 0 === r2) return true;
    let o2 = e2.doc.nodeAt(r2);
    return !(n2.node.type === (null == o2 ? void 0 : o2.type) && (0, a.n9)(e2.doc, r2)) || (e2.join(r2), true);
  };
  var ek = Object.freeze({ __proto__: null, blur: () => ({ editor: e2, view: t2 }) => (requestAnimationFrame(() => {
    var n2;
    e2.isDestroyed || (t2.dom.blur(), null == (n2 = null == window ? void 0 : window.getSelection()) || n2.removeAllRanges());
  }), true), clearContent: (e2 = false) => ({ commands: t2 }) => t2.setContent("", e2), clearNodes: () => ({ state: e2, tr: t2, dispatch: n2 }) => {
    let { selection: r2 } = t2, { ranges: o2 } = r2;
    return !n2 || (o2.forEach(({ $from: n3, $to: r3 }) => {
      e2.doc.nodesBetween(n3.pos, r3.pos, (e3, n4) => {
        if (e3.type.isText) return;
        let { doc: r4, mapping: o3 } = t2, i2 = r4.resolve(o3.map(n4)), s2 = r4.resolve(o3.map(n4 + e3.nodeSize)), l2 = i2.blockRange(s2);
        if (!l2) return;
        let d2 = (0, a.jP)(l2);
        if (e3.type.isTextblock) {
          let { defaultType: e4 } = i2.parent.contentMatchAt(i2.index());
          t2.setNodeMarkup(l2.start, e4);
        }
        (d2 || 0 === d2) && t2.lift(l2, d2);
      });
    }), true);
  }, command: (e2) => (t2) => e2(t2), createParagraphNear: () => ({ state: e2, dispatch: t2 }) => (0, l.Z1)(e2, t2), cut: (e2, t2) => ({ editor: n2, tr: o2 }) => {
    let { state: i2 } = n2, s2 = i2.doc.slice(e2.from, e2.to);
    o2.deleteRange(e2.from, e2.to);
    let a2 = o2.mapping.map(t2);
    return o2.insert(a2, s2.content), o2.setSelection(new r.U3(o2.doc.resolve(a2 - 1))), true;
  }, deleteCurrentNode: () => ({ tr: e2, dispatch: t2 }) => {
    let { selection: n2 } = e2, r2 = n2.$anchor.node();
    if (r2.content.size > 0) return false;
    let o2 = e2.selection.$anchor;
    for (let n3 = o2.depth; n3 > 0; n3 -= 1) if (o2.node(n3).type === r2.type) {
      if (t2) {
        let t3 = o2.before(n3), r3 = o2.after(n3);
        e2.delete(t3, r3).scrollIntoView();
      }
      return true;
    }
    return false;
  }, deleteNode: (e2) => ({ tr: t2, state: n2, dispatch: r2 }) => {
    let o2 = g(e2, n2.schema), i2 = t2.selection.$anchor;
    for (let e3 = i2.depth; e3 > 0; e3 -= 1) if (i2.node(e3).type === o2) {
      if (r2) {
        let n3 = i2.before(e3), r3 = i2.after(e3);
        t2.delete(n3, r3).scrollIntoView();
      }
      return true;
    }
    return false;
  }, deleteRange: (e2) => ({ tr: t2, dispatch: n2 }) => {
    let { from: r2, to: o2 } = e2;
    return n2 && t2.delete(r2, o2), true;
  }, deleteSelection: () => ({ state: e2, dispatch: t2 }) => (0, l.ic)(e2, t2), enter: () => ({ commands: e2 }) => e2.keyboardShortcut("Enter"), exitCode: () => ({ state: e2, dispatch: t2 }) => (0, l.I$)(e2, t2), extendMarkRange: (e2, t2 = {}) => ({ tr: n2, state: o2, dispatch: i2 }) => {
    let s2 = q(e2, o2.schema), { doc: a2, selection: l2 } = n2, { $from: d2, from: c2, to: p2 } = l2;
    if (i2) {
      let e3 = G(d2, s2, t2);
      if (e3 && e3.from <= c2 && e3.to >= p2) {
        let t3 = r.U3.create(a2, e3.from, e3.to);
        n2.setSelection(t3);
      }
    }
    return true;
  }, first: (e2) => (t2) => {
    let n2 = "function" == typeof e2 ? e2(t2) : e2;
    for (let e3 = 0; e3 < n2.length; e3 += 1) if (n2[e3](t2)) return true;
    return false;
  }, focus: (e2 = null, t2 = {}) => ({ editor: n2, view: r2, tr: o2, dispatch: i2 }) => {
    t2 = { scrollIntoView: true, ...t2 };
    let s2 = () => {
      (Q() || Z()) && r2.dom.focus(), requestAnimationFrame(() => {
        !n2.isDestroyed && (r2.focus(), (null == t2 ? void 0 : t2.scrollIntoView) && n2.commands.scrollIntoView());
      });
    };
    if (r2.hasFocus() && null === e2 || false === e2) return true;
    if (i2 && null === e2 && !J(n2.state.selection)) return s2(), true;
    let a2 = X(o2.doc, e2) || n2.state.selection, l2 = n2.state.selection.eq(a2);
    return i2 && (l2 || o2.setSelection(a2), l2 && o2.storedMarks && o2.setStoredMarks(o2.storedMarks), s2()), true;
  }, forEach: (e2, t2) => (n2) => e2.every((e3, r2) => t2(e3, { ...n2, index: r2 })), insertContent: (e2, t2) => ({ tr: n2, commands: r2 }) => r2.insertContentAt({ from: n2.selection.from, to: n2.selection.to }, e2, t2), insertContentAt: (e2, t2, n2) => ({ tr: o2, dispatch: i2, editor: l2 }) => {
    var d2;
    if (i2) {
      let i3, c2;
      n2 = { parseOptions: l2.options.parseOptions, updateSelection: true, applyInputRules: false, applyPasteRules: false, ...n2 };
      try {
        i3 = en(t2, l2.schema, { parseOptions: { preserveWhitespace: "full", ...n2.parseOptions }, errorOnInvalidContent: null != (d2 = n2.errorOnInvalidContent) ? d2 : l2.options.enableContentCheck });
      } catch (e3) {
        return l2.emit("contentError", { editor: l2, error: e3, disableCollaboration: () => {
          l2.storage.collaboration && (l2.storage.collaboration.isDisabled = true);
        } }), false;
      }
      let { from: p2, to: u2 } = "number" == typeof e2 ? { from: e2, to: e2 } : { from: e2.from, to: e2.to }, h2 = true, m2 = true;
      if ((er(i3) ? i3 : [i3]).forEach((e3) => {
        e3.check(), h2 = !!h2 && e3.isText && 0 === e3.marks.length, m2 = !!m2 && e3.isBlock;
      }), p2 === u2 && m2) {
        let { parent: e3 } = o2.doc.resolve(p2);
        !e3.isTextblock || e3.type.spec.code || e3.childCount || (p2 -= 1, u2 += 1);
      }
      if (h2) {
        if (Array.isArray(t2)) c2 = t2.map((e3) => e3.text || "").join("");
        else if (t2 instanceof s.FK) {
          let e3 = "";
          t2.forEach((t3) => {
            t3.text && (e3 += t3.text);
          }), c2 = e3;
        } else c2 = "object" == typeof t2 && t2 && t2.text ? t2.text : t2;
        o2.insertText(c2, p2, u2);
      } else c2 = i3, o2.replaceWith(p2, u2, c2);
      n2.updateSelection && (function(e3, t3, n3) {
        let o3 = e3.steps.length - 1;
        if (o3 < t3) return;
        let i4 = e3.steps[o3];
        if (!(i4 instanceof a.Ln || i4 instanceof a.Wg)) return;
        let s2 = e3.mapping.maps[o3], l3 = 0;
        s2.forEach((e4, t4, n4, r2) => {
          0 === l3 && (l3 = r2);
        }), e3.setSelection(r.LN.near(e3.doc.resolve(l3), -1));
      })(o2, o2.steps.length - 1, 0), n2.applyInputRules && o2.setMeta("applyInputRules", { from: p2, text: c2 }), n2.applyPasteRules && o2.setMeta("applyPasteRules", { from: p2, text: c2 });
    }
    return true;
  }, joinBackward: () => ({ state: e2, dispatch: t2 }) => (0, l.Qv)(e2, t2), joinDown: () => ({ state: e2, dispatch: t2 }) => (0, l.bh)(e2, t2), joinForward: () => ({ state: e2, dispatch: t2 }) => (0, l.eT)(e2, t2), joinItemBackward: () => ({ state: e2, dispatch: t2, tr: n2 }) => {
    try {
      let r2 = (0, a.N0)(e2.doc, e2.selection.$from.pos, -1);
      if (null == r2) return false;
      return n2.join(r2, 2), t2 && t2(n2), true;
    } catch {
      return false;
    }
  }, joinItemForward: () => ({ state: e2, dispatch: t2, tr: n2 }) => {
    try {
      let r2 = (0, a.N0)(e2.doc, e2.selection.$from.pos, 1);
      if (null == r2) return false;
      return n2.join(r2, 2), t2 && t2(n2), true;
    } catch {
      return false;
    }
  }, joinTextblockBackward: () => ({ state: e2, dispatch: t2 }) => (0, l.eB)(e2, t2), joinTextblockForward: () => ({ state: e2, dispatch: t2 }) => (0, l._G)(e2, t2), joinUp: () => ({ state: e2, dispatch: t2 }) => (0, l.G2)(e2, t2), keyboardShortcut: (e2) => ({ editor: t2, view: n2, tr: r2, dispatch: o2 }) => {
    let i2 = (function(e3) {
      let t3, n3, r3, o3, i3 = e3.split(/-(?!$)/), s3 = i3[i3.length - 1];
      "Space" === s3 && (s3 = " ");
      for (let e4 = 0; e4 < i3.length - 1; e4 += 1) {
        let s4 = i3[e4];
        if (/^(cmd|meta|m)$/i.test(s4)) o3 = true;
        else if (/^a(lt)?$/i.test(s4)) t3 = true;
        else if (/^(c|ctrl|control)$/i.test(s4)) n3 = true;
        else if (/^s(hift)?$/i.test(s4)) r3 = true;
        else if (/^mod$/i.test(s4)) Q() || eo() ? o3 = true : n3 = true;
        else throw Error(`Unrecognized modifier name: ${s4}`);
      }
      return t3 && (s3 = `Alt-${s3}`), n3 && (s3 = `Ctrl-${s3}`), o3 && (s3 = `Meta-${s3}`), r3 && (s3 = `Shift-${s3}`), s3;
    })(e2).split(/-(?!$)/), s2 = i2.find((e3) => !["Alt", "Ctrl", "Meta", "Shift"].includes(e3)), a2 = new KeyboardEvent("keydown", { key: "Space" === s2 ? " " : s2, altKey: i2.includes("Alt"), ctrlKey: i2.includes("Ctrl"), metaKey: i2.includes("Meta"), shiftKey: i2.includes("Shift"), bubbles: true, cancelable: true }), l2 = t2.captureTransaction(() => {
      n2.someProp("handleKeyDown", (e3) => e3(n2, a2));
    });
    return null == l2 || l2.steps.forEach((e3) => {
      let t3 = e3.map(r2.mapping);
      t3 && o2 && r2.maybeStep(t3);
    }), true;
  }, lift: (e2, t2 = {}) => ({ state: n2, dispatch: r2 }) => {
    let o2 = g(e2, n2.schema);
    return !!ei(n2, o2, t2) && (0, l.yY)(n2, r2);
  }, liftEmptyBlock: () => ({ state: e2, dispatch: t2 }) => (0, l.iz)(e2, t2), liftListItem: (e2) => ({ state: t2, dispatch: n2 }) => {
    let r2 = g(e2, t2.schema);
    return (0, d.T2)(r2)(t2, n2);
  }, newlineInCode: () => ({ state: e2, dispatch: t2 }) => (0, l.pC)(e2, t2), resetAttributes: (e2, t2) => ({ tr: n2, state: r2, dispatch: o2 }) => {
    let i2 = null, s2 = null, a2 = es("string" == typeof e2 ? e2 : e2.name, r2.schema);
    return !!a2 && ("node" === a2 && (i2 = g(e2, r2.schema)), "mark" === a2 && (s2 = q(e2, r2.schema)), o2 && n2.selection.ranges.forEach((e3) => {
      r2.doc.nodesBetween(e3.$from.pos, e3.$to.pos, (e4, r3) => {
        i2 && i2 === e4.type && n2.setNodeMarkup(r3, void 0, ea(e4.attrs, t2)), s2 && e4.marks.length && e4.marks.forEach((o3) => {
          s2 === o3.type && n2.addMark(r3, r3 + e4.nodeSize, s2.create(ea(o3.attrs, t2)));
        });
      });
    }), true);
  }, scrollIntoView: () => ({ tr: e2, dispatch: t2 }) => (t2 && e2.scrollIntoView(), true), selectAll: () => ({ tr: e2, dispatch: t2 }) => {
    if (t2) {
      let t3 = new r.i5(e2.doc);
      e2.setSelection(t3);
    }
    return true;
  }, selectNodeBackward: () => ({ state: e2, dispatch: t2 }) => (0, l._e)(e2, t2), selectNodeForward: () => ({ state: e2, dispatch: t2 }) => (0, l.Sd)(e2, t2), selectParentNode: () => ({ state: e2, dispatch: t2 }) => (0, l.hy)(e2, t2), selectTextblockEnd: () => ({ state: e2, dispatch: t2 }) => (0, l.ec)(e2, t2), selectTextblockStart: () => ({ state: e2, dispatch: t2 }) => (0, l.$f)(e2, t2), setContent: (e2, t2 = false, n2 = {}, r2 = {}) => ({ editor: o2, tr: i2, dispatch: s2, commands: a2 }) => {
    var l2, d2;
    let { doc: c2 } = i2;
    if ("full" !== n2.preserveWhitespace) {
      let a3 = el(e2, o2.schema, n2, { errorOnInvalidContent: null != (l2 = r2.errorOnInvalidContent) ? l2 : o2.options.enableContentCheck });
      return s2 && i2.replaceWith(0, c2.content.size, a3).setMeta("preventUpdate", !t2), true;
    }
    return s2 && i2.setMeta("preventUpdate", !t2), a2.insertContentAt({ from: 0, to: c2.content.size }, e2, { parseOptions: n2, errorOnInvalidContent: null != (d2 = r2.errorOnInvalidContent) ? d2 : o2.options.enableContentCheck });
  }, setMark: (e2, t2 = {}) => ({ tr: n2, state: r2, dispatch: o2 }) => {
    let { selection: i2 } = n2, { empty: s2, ranges: a2 } = i2, l2 = q(e2, r2.schema);
    if (o2) if (s2) {
      let e3 = ed(r2, l2);
      n2.addStoredMark(l2.create({ ...e3, ...t2 }));
    } else a2.forEach((e3) => {
      let o3 = e3.$from.pos, i3 = e3.$to.pos;
      r2.doc.nodesBetween(o3, i3, (e4, r3) => {
        let s3 = Math.max(r3, o3), a3 = Math.min(r3 + e4.nodeSize, i3);
        e4.marks.find((e5) => e5.type === l2) ? e4.marks.forEach((e5) => {
          l2 === e5.type && n2.addMark(s3, a3, l2.create({ ...e5.attrs, ...t2 }));
        }) : n2.addMark(s3, a3, l2.create(t2));
      });
    });
    return (function(e3, t3, n3) {
      var r3;
      let { selection: o3 } = t3, i3 = null;
      if (J(o3) && (i3 = o3.$cursor), i3) {
        let t4 = null != (r3 = e3.storedMarks) ? r3 : i3.marks();
        return !!n3.isInSet(t4) || !t4.some((e4) => e4.type.excludes(n3));
      }
      let { ranges: s3 } = o3;
      return s3.some(({ $from: t4, $to: r4 }) => {
        let o4 = 0 === t4.depth && e3.doc.inlineContent && e3.doc.type.allowsMarkType(n3);
        return e3.doc.nodesBetween(t4.pos, r4.pos, (e4, t5, r5) => {
          if (o4) return false;
          if (e4.isInline) {
            let t6 = !r5 || r5.type.allowsMarkType(n3), i4 = !!n3.isInSet(e4.marks) || !e4.marks.some((e5) => e5.type.excludes(n3));
            o4 = t6 && i4;
          }
          return !o4;
        }), o4;
      });
    })(r2, n2, l2);
  }, setMeta: (e2, t2) => ({ tr: n2 }) => (n2.setMeta(e2, t2), true), setNode: (e2, t2 = {}) => ({ state: n2, dispatch: r2, chain: o2 }) => {
    let i2, s2 = g(e2, n2.schema);
    return (n2.selection.$anchor.sameParent(n2.selection.$head) && (i2 = n2.selection.$anchor.parent.attrs), s2.isTextblock) ? o2().command(({ commands: e3 }) => !!(0, l.y_)(s2, { ...i2, ...t2 })(n2) || e3.clearNodes()).command(({ state: e3 }) => (0, l.y_)(s2, { ...i2, ...t2 })(e3, r2)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), false);
  }, setNodeSelection: (e2) => ({ tr: t2, dispatch: n2 }) => {
    if (n2) {
      let { doc: n3 } = t2, o2 = Y(e2, 0, n3.content.size), i2 = r.nh.create(n3, o2);
      t2.setSelection(i2);
    }
    return true;
  }, setTextSelection: (e2) => ({ tr: t2, dispatch: n2 }) => {
    if (n2) {
      let { doc: n3 } = t2, { from: o2, to: i2 } = "number" == typeof e2 ? { from: e2, to: e2 } : e2, s2 = r.U3.atStart(n3).from, a2 = r.U3.atEnd(n3).to, l2 = Y(o2, s2, a2), d2 = Y(i2, s2, a2), c2 = r.U3.create(n3, l2, d2);
      t2.setSelection(c2);
    }
    return true;
  }, sinkListItem: (e2) => ({ state: t2, dispatch: n2 }) => {
    let r2 = g(e2, t2.schema);
    return (0, d.$B)(r2)(t2, n2);
  }, splitBlock: ({ keepMarks: e2 = true } = {}) => ({ tr: t2, state: n2, dispatch: o2, editor: i2 }) => {
    let { selection: s2, doc: l2 } = t2, { $from: d2, $to: c2 } = s2, p2 = eu(i2.extensionManager.attributes, d2.node().type.name, d2.node().attrs);
    if (s2 instanceof r.nh && s2.node.isBlock) return !!d2.parentOffset && !!(0, a.zy)(l2, d2.pos) && (o2 && (e2 && ey(n2, i2.extensionManager.splittableMarks), t2.split(d2.pos).scrollIntoView()), true);
    if (!d2.parent.isBlock) return false;
    let u2 = c2.parentOffset === c2.parent.content.size, h2 = 0 === d2.depth ? void 0 : (function(e3) {
      for (let t3 = 0; t3 < e3.edgeCount; t3 += 1) {
        let { type: n3 } = e3.edge(t3);
        if (n3.isTextblock && !n3.hasRequiredAttrs()) return n3;
      }
      return null;
    })(d2.node(-1).contentMatchAt(d2.indexAfter(-1))), m2 = u2 && h2 ? [{ type: h2, attrs: p2 }] : void 0, f2 = (0, a.zy)(t2.doc, t2.mapping.map(d2.pos), 1, m2);
    if (!m2 && !f2 && (0, a.zy)(t2.doc, t2.mapping.map(d2.pos), 1, h2 ? [{ type: h2 }] : void 0) && (f2 = true, m2 = h2 ? [{ type: h2, attrs: p2 }] : void 0), o2) {
      if (f2 && (s2 instanceof r.U3 && t2.deleteSelection(), t2.split(t2.mapping.map(d2.pos), 1, m2), h2 && !u2 && !d2.parentOffset && d2.parent.type !== h2)) {
        let e3 = t2.mapping.map(d2.before()), n3 = t2.doc.resolve(e3);
        d2.node(-1).canReplaceWith(n3.index(), n3.index() + 1, h2) && t2.setNodeMarkup(t2.mapping.map(d2.before()), h2);
      }
      e2 && ey(n2, i2.extensionManager.splittableMarks), t2.scrollIntoView();
    }
    return f2;
  }, splitListItem: (e2, t2 = {}) => ({ tr: n2, state: o2, dispatch: i2, editor: l2 }) => {
    var d2;
    let c2 = g(e2, o2.schema), { $from: p2, $to: u2 } = o2.selection, h2 = o2.selection.node;
    if (h2 && h2.isBlock || p2.depth < 2 || !p2.sameParent(u2)) return false;
    let m2 = p2.node(-1);
    if (m2.type !== c2) return false;
    let f2 = l2.extensionManager.attributes;
    if (0 === p2.parent.content.size && p2.node(-1).childCount === p2.indexAfter(-1)) {
      if (2 === p2.depth || p2.node(-3).type !== c2 || p2.index(-2) !== p2.node(-2).childCount - 1) return false;
      if (i2) {
        let e3 = s.FK.empty, o3 = p2.index(-1) ? 1 : p2.index(-2) ? 2 : 3;
        for (let t3 = p2.depth - o3; t3 >= p2.depth - 3; t3 -= 1) e3 = s.FK.from(p2.node(t3).copy(e3));
        let i3 = p2.indexAfter(-1) < p2.node(-2).childCount ? 1 : p2.indexAfter(-2) < p2.node(-3).childCount ? 2 : 3, a2 = { ...eu(f2, p2.node().type.name, p2.node().attrs), ...t2 }, l3 = (null == (d2 = c2.contentMatch.defaultType) ? void 0 : d2.createAndFill(a2)) || void 0;
        e3 = e3.append(s.FK.from(c2.createAndFill(null, l3) || void 0));
        let u3 = p2.before(p2.depth - (o3 - 1));
        n2.replace(u3, p2.after(-i3), new s.Ji(e3, 4 - o3, 0));
        let h3 = -1;
        n2.doc.nodesBetween(u3, n2.doc.content.size, (e4, t3) => {
          if (h3 > -1) return false;
          e4.isTextblock && 0 === e4.content.size && (h3 = t3 + 1);
        }), h3 > -1 && n2.setSelection(r.U3.near(n2.doc.resolve(h3))), n2.scrollIntoView();
      }
      return true;
    }
    let y2 = u2.pos === p2.end() ? m2.contentMatchAt(0).defaultType : null, v2 = { ...eu(f2, m2.type.name, m2.attrs), ...t2 }, b2 = { ...eu(f2, p2.node().type.name, p2.node().attrs), ...t2 };
    n2.delete(p2.pos, u2.pos);
    let k2 = y2 ? [{ type: c2, attrs: v2 }, { type: y2, attrs: b2 }] : [{ type: c2, attrs: v2 }];
    if (!(0, a.zy)(n2.doc, p2.pos, 2)) return false;
    if (i2) {
      let { selection: e3, storedMarks: t3 } = o2, { splittableMarks: r2 } = l2.extensionManager, s2 = t3 || e3.$to.parentOffset && e3.$from.marks();
      if (n2.split(p2.pos, 2, k2).scrollIntoView(), !s2 || !i2) return true;
      let a2 = s2.filter((e4) => r2.includes(e4.type.name));
      n2.ensureMarks(a2);
    }
    return true;
  }, toggleList: (e2, t2, n2, r2 = {}) => ({ editor: o2, tr: i2, state: s2, dispatch: a2, chain: l2, commands: d2, can: c2 }) => {
    let { extensions: p2, splittableMarks: u2 } = o2.extensionManager, h2 = g(e2, s2.schema), m2 = g(t2, s2.schema), { selection: f2, storedMarks: y2 } = s2, { $from: v2, $to: b2 } = f2, k2 = v2.blockRange(b2), w2 = y2 || f2.$to.parentOffset && f2.$from.marks();
    if (!k2) return false;
    let M2 = ec((e3) => em(e3.type.name, p2))(f2);
    if (k2.depth >= 1 && M2 && k2.depth - M2.depth <= 1) {
      if (M2.node.type === h2) return d2.liftListItem(m2);
      if (em(M2.node.type.name, p2) && h2.validContent(M2.node.content) && a2) return l2().command(() => (i2.setNodeMarkup(M2.pos, h2), true)).command(() => ev(i2, h2)).command(() => eb(i2, h2)).run();
    }
    return n2 && w2 && a2 ? l2().command(() => {
      let e3 = c2().wrapInList(h2, r2), t3 = w2.filter((e4) => u2.includes(e4.type.name));
      return i2.ensureMarks(t3), !!e3 || d2.clearNodes();
    }).wrapInList(h2, r2).command(() => ev(i2, h2)).command(() => eb(i2, h2)).run() : l2().command(() => !!c2().wrapInList(h2, r2) || d2.clearNodes()).wrapInList(h2, r2).command(() => ev(i2, h2)).command(() => eb(i2, h2)).run();
  }, toggleMark: (e2, t2 = {}, n2 = {}) => ({ state: r2, commands: o2 }) => {
    let { extendEmptyMarkRange: i2 = false } = n2, s2 = q(e2, r2.schema);
    return eh(r2, s2, t2) ? o2.unsetMark(s2, { extendEmptyMarkRange: i2 }) : o2.setMark(s2, t2);
  }, toggleNode: (e2, t2, n2 = {}) => ({ state: r2, commands: o2 }) => {
    let i2, s2 = g(e2, r2.schema), a2 = g(t2, r2.schema), l2 = ei(r2, s2, n2);
    return (r2.selection.$anchor.sameParent(r2.selection.$head) && (i2 = r2.selection.$anchor.parent.attrs), l2) ? o2.setNode(a2, i2) : o2.setNode(s2, { ...i2, ...n2 });
  }, toggleWrap: (e2, t2 = {}) => ({ state: n2, commands: r2 }) => {
    let o2 = g(e2, n2.schema);
    return ei(n2, o2, t2) ? r2.lift(o2) : r2.wrapIn(o2, t2);
  }, undoInputRule: () => ({ state: e2, dispatch: t2 }) => {
    let n2 = e2.plugins;
    for (let r2 = 0; r2 < n2.length; r2 += 1) {
      let o2, i2 = n2[r2];
      if (i2.spec.isInputRules && (o2 = i2.getState(e2))) {
        if (t2) {
          let t3 = e2.tr, n3 = o2.transform;
          for (let e3 = n3.steps.length - 1; e3 >= 0; e3 -= 1) t3.step(n3.steps[e3].invert(n3.docs[e3]));
          if (o2.text) {
            let n4 = t3.doc.resolve(o2.from).marks();
            t3.replaceWith(o2.from, o2.to, e2.schema.text(o2.text, n4));
          } else t3.delete(o2.from, o2.to);
        }
        return true;
      }
    }
    return false;
  }, unsetAllMarks: () => ({ tr: e2, dispatch: t2 }) => {
    let { selection: n2 } = e2, { empty: r2, ranges: o2 } = n2;
    return !!r2 || (t2 && o2.forEach((t3) => {
      e2.removeMark(t3.$from.pos, t3.$to.pos);
    }), true);
  }, unsetMark: (e2, t2 = {}) => ({ tr: n2, state: r2, dispatch: o2 }) => {
    var i2;
    let { extendEmptyMarkRange: s2 = false } = t2, { selection: a2 } = n2, l2 = q(e2, r2.schema), { $from: d2, empty: c2, ranges: p2 } = a2;
    if (!o2) return true;
    if (c2 && s2) {
      let { from: e3, to: t3 } = a2, r3 = null == (i2 = d2.marks().find((e4) => e4.type === l2)) ? void 0 : i2.attrs, o3 = G(d2, l2, r3);
      o3 && (e3 = o3.from, t3 = o3.to), n2.removeMark(e3, t3, l2);
    } else p2.forEach((e3) => {
      n2.removeMark(e3.$from.pos, e3.$to.pos, l2);
    });
    return n2.removeStoredMark(l2), true;
  }, updateAttributes: (e2, t2 = {}) => ({ tr: n2, state: r2, dispatch: o2 }) => {
    let i2 = null, s2 = null, a2 = es("string" == typeof e2 ? e2 : e2.name, r2.schema);
    return !!a2 && ("node" === a2 && (i2 = g(e2, r2.schema)), "mark" === a2 && (s2 = q(e2, r2.schema)), o2 && n2.selection.ranges.forEach((e3) => {
      let o3, a3, l2, d2, c2 = e3.$from.pos, p2 = e3.$to.pos;
      n2.selection.empty ? r2.doc.nodesBetween(c2, p2, (e4, t3) => {
        i2 && i2 === e4.type && (l2 = Math.max(t3, c2), d2 = Math.min(t3 + e4.nodeSize, p2), o3 = t3, a3 = e4);
      }) : r2.doc.nodesBetween(c2, p2, (e4, r3) => {
        r3 < c2 && i2 && i2 === e4.type && (l2 = Math.max(r3, c2), d2 = Math.min(r3 + e4.nodeSize, p2), o3 = r3, a3 = e4), r3 >= c2 && r3 <= p2 && (i2 && i2 === e4.type && n2.setNodeMarkup(r3, void 0, { ...e4.attrs, ...t2 }), s2 && e4.marks.length && e4.marks.forEach((o4) => {
          if (s2 === o4.type) {
            let i3 = Math.max(r3, c2), a4 = Math.min(r3 + e4.nodeSize, p2);
            n2.addMark(i3, a4, s2.create({ ...o4.attrs, ...t2 }));
          }
        }));
      }), a3 && (void 0 !== o3 && n2.setNodeMarkup(o3, void 0, { ...a3.attrs, ...t2 }), s2 && a3.marks.length && a3.marks.forEach((e4) => {
        s2 === e4.type && n2.addMark(l2, d2, s2.create({ ...e4.attrs, ...t2 }));
      }));
    }), true);
  }, wrapIn: (e2, t2 = {}) => ({ state: n2, dispatch: r2 }) => {
    let o2 = g(e2, n2.schema);
    return (0, l.Im)(o2, t2)(n2, r2);
  }, wrapInList: (e2, t2 = {}) => ({ state: n2, dispatch: r2 }) => {
    let o2 = g(e2, n2.schema);
    return (0, d.Sd)(o2, t2)(n2, r2);
  } });
  let ew = F.create({ name: "commands", addCommands: () => ({ ...ek }) }), eM = F.create({ name: "drop", addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("tiptapDrop"), props: { handleDrop: (e2, t2, n2, r2) => {
      this.editor.emit("drop", { editor: this.editor, event: t2, slice: n2, moved: r2 });
    } } })];
  } }), ex = F.create({ name: "editable", addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("editable"), props: { editable: () => this.editor.options.editable } })];
  } }), eO = F.create({ name: "focusEvents", addProseMirrorPlugins() {
    let { editor: e2 } = this;
    return [new r.k_({ key: new r.hs("focusEvents"), props: { handleDOMEvents: { focus: (t2, n2) => {
      e2.isFocused = true;
      let r2 = e2.state.tr.setMeta("focus", { event: n2 }).setMeta("addToHistory", false);
      return t2.dispatch(r2), false;
    }, blur: (t2, n2) => {
      e2.isFocused = false;
      let r2 = e2.state.tr.setMeta("blur", { event: n2 }).setMeta("addToHistory", false);
      return t2.dispatch(r2), false;
    } } } })];
  } }), eE = F.create({ name: "keymap", addKeyboardShortcuts() {
    let e2 = () => this.editor.commands.first(({ commands: e3 }) => [() => e3.undoInputRule(), () => e3.command(({ tr: t3 }) => {
      let { selection: n3, doc: o3 } = t3, { empty: i3, $anchor: s2 } = n3, { pos: a2, parent: l2 } = s2, d2 = s2.parent.isTextblock && a2 > 0 ? t3.doc.resolve(a2 - 1) : s2, c2 = d2.parent.type.spec.isolating, p2 = s2.pos - s2.parentOffset, u2 = c2 && 1 === d2.parent.childCount ? p2 === s2.pos : r.LN.atStart(o3).from === a2;
      return !!i3 && !!l2.type.isTextblock && !l2.textContent.length && !!u2 && (!u2 || "paragraph" !== s2.parent.type.name) && e3.clearNodes();
    }), () => e3.deleteSelection(), () => e3.joinBackward(), () => e3.selectNodeBackward()]), t2 = () => this.editor.commands.first(({ commands: e3 }) => [() => e3.deleteSelection(), () => e3.deleteCurrentNode(), () => e3.joinForward(), () => e3.selectNodeForward()]), n2 = { Enter: () => this.editor.commands.first(({ commands: e3 }) => [() => e3.newlineInCode(), () => e3.createParagraphNear(), () => e3.liftEmptyBlock(), () => e3.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: e2, "Mod-Backspace": e2, "Shift-Backspace": e2, Delete: t2, "Mod-Delete": t2, "Mod-a": () => this.editor.commands.selectAll() }, o2 = { ...n2 }, i2 = { ...n2, "Ctrl-h": e2, "Alt-Backspace": e2, "Ctrl-d": t2, "Ctrl-Alt-Backspace": t2, "Alt-Delete": t2, "Alt-d": t2, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() };
    return Q() || eo() ? i2 : o2;
  }, addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("clearDocument"), appendTransaction: (e2, t2, n2) => {
      if (e2.some((e3) => e3.getMeta("composition"))) return;
      let o2 = e2.some((e3) => e3.docChanged) && !t2.doc.eq(n2.doc), i2 = e2.some((e3) => e3.getMeta("preventClearDocument"));
      if (!o2 || i2) return;
      let { empty: s2, from: a2, to: l2 } = t2.selection, d2 = r.LN.atStart(t2.doc).from, u2 = r.LN.atEnd(t2.doc).to;
      if (s2 || a2 !== d2 || l2 !== u2 || !ef(n2.doc)) return;
      let h2 = n2.tr, m2 = c({ state: n2, transaction: h2 }), { commands: f2 } = new p({ editor: this.editor, state: m2 });
      if (f2.clearNodes(), h2.steps.length) return h2;
    } })];
  } }), eS = F.create({ name: "paste", addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("tiptapPaste"), props: { handlePaste: (e2, t2, n2) => {
      this.editor.emit("paste", { editor: this.editor, event: t2, slice: n2 });
    } } })];
  } }), eC = F.create({ name: "tabindex", addProseMirrorPlugins() {
    return [new r.k_({ key: new r.hs("tabindex"), props: { attributes: () => this.editor.isEditable ? { tabindex: "0" } : {} } })];
  } });
  class eT {
    get name() {
      return this.node.type.name;
    }
    constructor(e2, t2, n2 = false, r2 = null) {
      this.currentNode = null, this.actualDepth = null, this.isBlock = n2, this.resolvedPos = e2, this.editor = t2, this.currentNode = r2;
    }
    get node() {
      return this.currentNode || this.resolvedPos.node();
    }
    get element() {
      return this.editor.view.domAtPos(this.pos).node;
    }
    get depth() {
      var e2;
      return null != (e2 = this.actualDepth) ? e2 : this.resolvedPos.depth;
    }
    get pos() {
      return this.resolvedPos.pos;
    }
    get content() {
      return this.node.content;
    }
    set content(e2) {
      let t2 = this.from, n2 = this.to;
      if (this.isBlock) {
        if (0 === this.content.size) return void console.error(`You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        t2 = this.from + 1, n2 = this.to - 1;
      }
      this.editor.commands.insertContentAt({ from: t2, to: n2 }, e2);
    }
    get attributes() {
      return this.node.attrs;
    }
    get textContent() {
      return this.node.textContent;
    }
    get size() {
      return this.node.nodeSize;
    }
    get from() {
      return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
    }
    get range() {
      return { from: this.from, to: this.to };
    }
    get to() {
      return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + +!this.node.isText;
    }
    get parent() {
      if (0 === this.depth) return null;
      let e2 = this.resolvedPos.start(this.resolvedPos.depth - 1);
      return new eT(this.resolvedPos.doc.resolve(e2), this.editor);
    }
    get before() {
      let e2 = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
      return e2.depth !== this.depth && (e2 = this.resolvedPos.doc.resolve(this.from - 3)), new eT(e2, this.editor);
    }
    get after() {
      let e2 = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
      return e2.depth !== this.depth && (e2 = this.resolvedPos.doc.resolve(this.to + 3)), new eT(e2, this.editor);
    }
    get children() {
      let e2 = [];
      return this.node.content.forEach((t2, n2) => {
        let r2 = t2.isBlock && !t2.isTextblock, o2 = t2.isAtom && !t2.isText, i2 = this.pos + n2 + +!o2, s2 = this.resolvedPos.doc.resolve(i2);
        if (!r2 && s2.depth <= this.depth) return;
        let a2 = new eT(s2, this.editor, r2, r2 ? t2 : null);
        r2 && (a2.actualDepth = this.depth + 1), e2.push(new eT(s2, this.editor, r2, r2 ? t2 : null));
      }), e2;
    }
    get firstChild() {
      return this.children[0] || null;
    }
    get lastChild() {
      let e2 = this.children;
      return e2[e2.length - 1] || null;
    }
    closest(e2, t2 = {}) {
      let n2 = null, r2 = this.parent;
      for (; r2 && !n2; ) {
        if (r2.node.type.name === e2) if (Object.keys(t2).length > 0) {
          let e3 = r2.node.attrs, n3 = Object.keys(t2);
          for (let r3 = 0; r3 < n3.length; r3 += 1) {
            let o2 = n3[r3];
            if (e3[o2] !== t2[o2]) break;
          }
        } else n2 = r2;
        r2 = r2.parent;
      }
      return n2;
    }
    querySelector(e2, t2 = {}) {
      return this.querySelectorAll(e2, t2, true)[0] || null;
    }
    querySelectorAll(e2, t2 = {}, n2 = false) {
      let r2 = [];
      if (!this.children || 0 === this.children.length) return r2;
      let o2 = Object.keys(t2);
      return this.children.forEach((i2) => {
        (!n2 || !(r2.length > 0)) && (i2.node.type.name === e2 && o2.every((e3) => t2[e3] === i2.node.attrs[e3]) && r2.push(i2), n2 && r2.length > 0 || (r2 = r2.concat(i2.querySelectorAll(e2, t2, n2))));
      }), r2;
    }
    setAttribute(e2) {
      let { tr: t2 } = this.editor.state;
      t2.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e2 }), this.editor.view.dispatch(t2);
    }
  }
  let eP = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}

.tippy-box[data-animation=fade][data-state=hidden] {
  opacity: 0
}`;
  class eA extends u {
    constructor(e2 = {}) {
      super(), this.isFocused = false, this.isInitialized = false, this.extensionStorage = {}, this.options = { element: document.createElement("div"), content: "", injectCSS: true, injectNonce: void 0, extensions: [], autofocus: false, editable: true, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: true, enablePasteRules: true, enableCoreExtensions: true, enableContentCheck: false, onBeforeCreate: () => null, onCreate: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: e3 }) => {
        throw e3;
      }, onPaste: () => null, onDrop: () => null }, this.isCapturingTransaction = false, this.capturedTransaction = null, this.setOptions(e2), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("contentError", this.options.onContentError), this.createView(), this.injectCSS(), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: e3, slice: t2, moved: n2 }) => this.options.onDrop(e3, t2, n2)), this.on("paste", ({ event: e3, slice: t2 }) => this.options.onPaste(e3, t2)), window.setTimeout(() => {
        this.isDestroyed || (this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = true);
      }, 0);
    }
    get storage() {
      return this.extensionStorage;
    }
    get commands() {
      return this.commandManager.commands;
    }
    chain() {
      return this.commandManager.chain();
    }
    can() {
      return this.commandManager.can();
    }
    injectCSS() {
      this.options.injectCSS && document && (this.css = (function(e2, t2, n2) {
        let r2 = document.querySelector("style[data-tiptap-style]");
        if (null !== r2) return r2;
        let o2 = document.createElement("style");
        return t2 && o2.setAttribute("nonce", t2), o2.setAttribute("data-tiptap-style", ""), o2.innerHTML = e2, document.getElementsByTagName("head")[0].appendChild(o2), o2;
      })(eP, this.options.injectNonce));
    }
    setOptions(e2 = {}) {
      this.options = { ...this.options, ...e2 }, this.view && this.state && !this.isDestroyed && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
    }
    setEditable(e2, t2 = true) {
      this.setOptions({ editable: e2 }), t2 && this.emit("update", { editor: this, transaction: this.state.tr });
    }
    get isEditable() {
      return this.options.editable && this.view && this.view.editable;
    }
    get state() {
      return this.view.state;
    }
    registerPlugin(e2, t2) {
      let n2 = b(t2) ? t2(e2, [...this.state.plugins]) : [...this.state.plugins, e2], r2 = this.state.reconfigure({ plugins: n2 });
      return this.view.updateState(r2), r2;
    }
    unregisterPlugin(e2) {
      if (this.isDestroyed) return;
      let t2 = this.state.plugins, n2 = t2;
      if ([].concat(e2).forEach((e3) => {
        let r3 = "string" == typeof e3 ? `${e3}$` : e3.key;
        n2 = t2.filter((e4) => !e4.key.startsWith(r3));
      }), t2.length === n2.length) return;
      let r2 = this.state.reconfigure({ plugins: n2 });
      return this.view.updateState(r2), r2;
    }
    createExtensionManager() {
      var e2, t2;
      let n2 = [...this.options.enableCoreExtensions ? [ex, U.configure({ blockSeparator: null == (t2 = null == (e2 = this.options.coreExtensionOptions) ? void 0 : e2.clipboardTextSerializer) ? void 0 : t2.blockSeparator }), ew, eO, eE, eC, eM, eS].filter((e3) => "object" != typeof this.options.enableCoreExtensions || false !== this.options.enableCoreExtensions[e3.name]) : [], ...this.options.extensions].filter((e3) => ["extension", "node", "mark"].includes(null == e3 ? void 0 : e3.type));
      this.extensionManager = new z(n2, this);
    }
    createCommandManager() {
      this.commandManager = new p({ editor: this });
    }
    createSchema() {
      this.schema = this.extensionManager.schema;
    }
    createView() {
      var e2;
      let t2;
      try {
        t2 = el(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
      } catch (e3) {
        if (!(e3 instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(e3.message)) throw e3;
        this.emit("contentError", { editor: this, error: e3, disableCollaboration: () => {
          this.storage.collaboration && (this.storage.collaboration.isDisabled = true), this.options.extensions = this.options.extensions.filter((e4) => "collaboration" !== e4.name), this.createExtensionManager();
        } }), t2 = el(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: false });
      }
      let n2 = X(t2, this.options.autofocus);
      this.view = new o.Lz(this.options.element, { ...this.options.editorProps, attributes: { role: "textbox", ...null == (e2 = this.options.editorProps) ? void 0 : e2.attributes }, dispatchTransaction: this.dispatchTransaction.bind(this), state: r.$t.create({ doc: t2, selection: n2 || void 0 }) });
      let i2 = this.state.reconfigure({ plugins: this.extensionManager.plugins });
      this.view.updateState(i2), this.createNodeViews(), this.prependClass(), this.view.dom.editor = this;
    }
    createNodeViews() {
      this.view.isDestroyed || this.view.setProps({ nodeViews: this.extensionManager.nodeViews });
    }
    prependClass() {
      this.view.dom.className = `tiptap ${this.view.dom.className}`;
    }
    captureTransaction(e2) {
      this.isCapturingTransaction = true, e2(), this.isCapturingTransaction = false;
      let t2 = this.capturedTransaction;
      return this.capturedTransaction = null, t2;
    }
    dispatchTransaction(e2) {
      if (this.view.isDestroyed) return;
      if (this.isCapturingTransaction) {
        if (!this.capturedTransaction) {
          this.capturedTransaction = e2;
          return;
        }
        e2.steps.forEach((e3) => {
          var t3;
          return null == (t3 = this.capturedTransaction) ? void 0 : t3.step(e3);
        });
        return;
      }
      let t2 = this.state.apply(e2), n2 = !this.state.selection.eq(t2.selection);
      this.emit("beforeTransaction", { editor: this, transaction: e2, nextState: t2 }), this.view.updateState(t2), this.emit("transaction", { editor: this, transaction: e2 }), n2 && this.emit("selectionUpdate", { editor: this, transaction: e2 });
      let r2 = e2.getMeta("focus"), o2 = e2.getMeta("blur");
      r2 && this.emit("focus", { editor: this, event: r2.event, transaction: e2 }), o2 && this.emit("blur", { editor: this, event: o2.event, transaction: e2 }), !e2.docChanged || e2.getMeta("preventUpdate") || this.emit("update", { editor: this, transaction: e2 });
    }
    getAttributes(e2) {
      return (function(e3, t2) {
        let n2 = es("string" == typeof t2 ? t2 : t2.name, e3.schema);
        if ("node" === n2) {
          let n3 = g(t2, e3.schema), { from: r2, to: o2 } = e3.selection, i2 = [];
          e3.doc.nodesBetween(r2, o2, (e4) => {
            i2.push(e4);
          });
          let s2 = i2.reverse().find((e4) => e4.type.name === n3.name);
          return s2 ? { ...s2.attrs } : {};
        }
        return "mark" === n2 ? ed(e3, t2) : {};
      })(this.state, e2);
    }
    isActive(e2, t2) {
      let n2 = "string" == typeof e2 ? e2 : null, r2 = "string" == typeof e2 ? t2 : e2;
      return (function(e3, t3, n3 = {}) {
        if (!t3) return ei(e3, null, n3) || eh(e3, null, n3);
        let r3 = es(t3, e3.schema);
        return "node" === r3 ? ei(e3, t3, n3) : "mark" === r3 && eh(e3, t3, n3);
      })(this.state, n2, r2);
    }
    getJSON() {
      return this.state.doc.toJSON();
    }
    getHTML() {
      return S(this.state.doc.content, this.schema);
    }
    getText(e2) {
      let { blockSeparator: t2 = "\n\n", textSerializers: n2 = {} } = e2 || {};
      return (function(e3, t3) {
        let n3 = { from: 0, to: e3.content.size };
        return _(e3, n3, t3);
      })(this.state.doc, { blockSeparator: t2, textSerializers: { ...H(this.schema), ...n2 } });
    }
    get isEmpty() {
      return ef(this.state.doc);
    }
    getCharacterCount() {
      return console.warn('[tiptap warn]: "editor.getCharacterCount()" is deprecated. Please use "editor.storage.characterCount.characters()" instead.'), this.state.doc.content.size - 2;
    }
    destroy() {
      if (this.emit("destroy"), this.view) {
        let e2 = this.view.dom;
        e2 && e2.editor && delete e2.editor, this.view.destroy();
      }
      this.removeAllListeners();
    }
    get isDestroyed() {
      var e2;
      return !(null == (e2 = this.view) ? void 0 : e2.docView);
    }
    $node(e2, t2) {
      var n2;
      return (null == (n2 = this.$doc) ? void 0 : n2.querySelector(e2, t2)) || null;
    }
    $nodes(e2, t2) {
      var n2;
      return (null == (n2 = this.$doc) ? void 0 : n2.querySelectorAll(e2, t2)) || null;
    }
    $pos(e2) {
      return new eT(this.state.doc.resolve(e2), this);
    }
    get $doc() {
      return this.$pos(0);
    }
  }
  function eN(e2) {
    return new P({ find: e2.find, handler: ({ state: t2, range: n2, match: r2 }) => {
      let o2 = k(e2.getAttributes, void 0, r2);
      if (false === o2 || null === o2) return null;
      let { tr: i2 } = t2, s2 = r2[r2.length - 1], a2 = r2[0];
      if (s2) {
        let r3 = a2.search(/\S/), l2 = n2.from + a2.indexOf(s2), d2 = l2 + s2.length;
        if (ep(n2.from, n2.to, t2.doc).filter((t3) => t3.mark.type.excluded.find((n3) => n3 === e2.type && n3 !== t3.mark.type)).filter((e3) => e3.to > l2).length) return null;
        d2 < n2.to && i2.delete(d2, n2.to), l2 > n2.from && i2.delete(n2.from + r3, l2);
        let c2 = n2.from + r3 + s2.length;
        i2.addMark(n2.from + r3, c2, e2.type.create(o2 || {})), i2.removeStoredMark(e2.type);
      }
    } });
  }
  function ej(e2) {
    return new P({ find: e2.find, handler: ({ state: t2, range: n2, match: r2 }) => {
      let o2 = k(e2.getAttributes, void 0, r2) || {}, { tr: i2 } = t2, s2 = n2.from, a2 = n2.to, l2 = e2.type.create(o2);
      if (r2[1]) {
        let e3 = s2 + r2[0].lastIndexOf(r2[1]);
        e3 > a2 ? e3 = a2 : a2 = e3 + r2[1].length;
        let t3 = r2[0][r2[0].length - 1];
        i2.insertText(t3, s2 + r2[0].length - 1), i2.replaceWith(e3, a2, l2);
      } else if (r2[0]) {
        let t3 = e2.type.isInline ? s2 : s2 - 1;
        i2.insert(t3, e2.type.create(o2)).delete(i2.mapping.map(s2), i2.mapping.map(a2));
      }
      i2.scrollIntoView();
    } });
  }
  function e$(e2) {
    return new P({ find: e2.find, handler: ({ state: t2, range: n2, match: r2 }) => {
      let o2 = t2.doc.resolve(n2.from), i2 = k(e2.getAttributes, void 0, r2) || {};
      if (!o2.node(-1).canReplaceWith(o2.index(-1), o2.indexAfter(-1), e2.type)) return null;
      t2.tr.delete(n2.from, n2.to).setBlockType(n2.from, n2.from, e2.type, i2);
    } });
  }
  function eI(e2) {
    return new P({ find: e2.find, handler: ({ state: t2, range: n2, match: r2, chain: o2 }) => {
      let i2 = k(e2.getAttributes, void 0, r2) || {}, s2 = t2.tr.delete(n2.from, n2.to), l2 = s2.doc.resolve(n2.from).blockRange(), d2 = l2 && (0, a.oM)(l2, e2.type, i2);
      if (!d2) return null;
      if (s2.wrap(l2, d2), e2.keepMarks && e2.editor) {
        let { selection: n3, storedMarks: r3 } = t2, { splittableMarks: o3 } = e2.editor.extensionManager, i3 = r3 || n3.$to.parentOffset && n3.$from.marks();
        if (i3) {
          let e3 = i3.filter((e4) => o3.includes(e4.type.name));
          s2.ensureMarks(e3);
        }
      }
      if (e2.keepAttributes) {
        let t3 = "bulletList" === e2.type.name || "orderedList" === e2.type.name ? "listItem" : "taskList";
        o2().updateAttributes(t3, i2).run();
      }
      let c2 = s2.doc.resolve(n2.from - 1).nodeBefore;
      c2 && c2.type === e2.type && (0, a.n9)(s2.doc, n2.from - 1) && (!e2.joinPredicate || e2.joinPredicate(r2, c2)) && s2.join(n2.from - 1);
    } });
  }
  class eD {
    constructor(e2 = {}) {
      this.type = "node", this.name = "node", this.parent = null, this.child = null, this.config = { name: this.name, defaultOptions: {} }, this.config = { ...this.config, ...e2 }, this.name = this.config.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${this.name}".`), this.options = this.config.defaultOptions, this.config.addOptions && (this.options = k(h(this, "addOptions", { name: this.name }))), this.storage = k(h(this, "addStorage", { name: this.name, options: this.options })) || {};
    }
    static create(e2 = {}) {
      return new eD(e2);
    }
    configure(e2 = {}) {
      let t2 = this.extend({ ...this.config, addOptions: () => $(this.options, e2) });
      return t2.name = this.name, t2.parent = this.parent, t2;
    }
    extend(e2 = {}) {
      let t2 = new eD(e2);
      return t2.parent = this, this.child = t2, t2.name = e2.name ? e2.name : t2.parent.name, e2.defaultOptions && Object.keys(e2.defaultOptions).length > 0 && console.warn(`[tiptap warn]: BREAKING CHANGE: "defaultOptions" is deprecated. Please use "addOptions" instead. Found in extension: "${t2.name}".`), t2.options = k(h(t2, "addOptions", { name: t2.name })), t2.storage = k(h(t2, "addStorage", { name: t2.name, options: t2.options })), t2;
    }
  }
  class eB {
    constructor(e2, t2, n2) {
      this.isDragging = false, this.component = e2, this.editor = t2.editor, this.options = { stopEvent: null, ignoreMutation: null, ...n2 }, this.extension = t2.extension, this.node = t2.node, this.decorations = t2.decorations, this.innerDecorations = t2.innerDecorations, this.view = t2.view, this.HTMLAttributes = t2.HTMLAttributes, this.getPos = t2.getPos, this.mount();
    }
    mount() {
    }
    get dom() {
      return this.editor.view.dom;
    }
    get contentDOM() {
      return null;
    }
    onDragStart(e2) {
      var t2, n2, o2, i2, s2, a2, l2;
      let { view: d2 } = this.editor, c2 = e2.target, p2 = 3 === c2.nodeType ? null == (t2 = c2.parentElement) ? void 0 : t2.closest("[data-drag-handle]") : c2.closest("[data-drag-handle]");
      if (!this.dom || (null == (n2 = this.contentDOM) ? void 0 : n2.contains(c2)) || !p2) return;
      let u2 = 0, h2 = 0;
      if (this.dom !== p2) {
        let t3 = this.dom.getBoundingClientRect(), n3 = p2.getBoundingClientRect(), r2 = null != (o2 = e2.offsetX) ? o2 : null == (i2 = e2.nativeEvent) ? void 0 : i2.offsetX, l3 = null != (s2 = e2.offsetY) ? s2 : null == (a2 = e2.nativeEvent) ? void 0 : a2.offsetY;
        u2 = n3.x - t3.x + r2, h2 = n3.y - t3.y + l3;
      }
      null == (l2 = e2.dataTransfer) || l2.setDragImage(this.dom, u2, h2);
      let m2 = this.getPos();
      if ("number" != typeof m2) return;
      let f2 = r.nh.create(d2.state.doc, m2), g2 = d2.state.tr.setSelection(f2);
      d2.dispatch(g2);
    }
    stopEvent(e2) {
      var t2;
      if (!this.dom) return false;
      if ("function" == typeof this.options.stopEvent) return this.options.stopEvent({ event: e2 });
      let n2 = e2.target;
      if (!(this.dom.contains(n2) && !(null == (t2 = this.contentDOM) ? void 0 : t2.contains(n2)))) return false;
      let o2 = e2.type.startsWith("drag"), i2 = "drop" === e2.type;
      if ((["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(n2.tagName) || n2.isContentEditable) && !i2 && !o2) return true;
      let { isEditable: s2 } = this.editor, { isDragging: a2 } = this, l2 = !!this.node.type.spec.draggable, d2 = r.nh.isSelectable(this.node), c2 = "copy" === e2.type, p2 = "paste" === e2.type, u2 = "cut" === e2.type, h2 = "mousedown" === e2.type;
      if (!l2 && d2 && o2 && e2.target === this.dom && e2.preventDefault(), l2 && o2 && !a2 && e2.target === this.dom) return e2.preventDefault(), false;
      if (l2 && s2 && !a2 && h2) {
        let e3 = n2.closest("[data-drag-handle]");
        e3 && (this.dom === e3 || this.dom.contains(e3)) && (this.isDragging = true, document.addEventListener("dragend", () => {
          this.isDragging = false;
        }, { once: true }), document.addEventListener("drop", () => {
          this.isDragging = false;
        }, { once: true }), document.addEventListener("mouseup", () => {
          this.isDragging = false;
        }, { once: true }));
      }
      return !a2 && !i2 && !c2 && !p2 && !u2 && (!h2 || !d2);
    }
    ignoreMutation(e2) {
      return !this.dom || !this.contentDOM || ("function" == typeof this.options.ignoreMutation ? this.options.ignoreMutation({ mutation: e2 }) : !!this.node.isLeaf || !!this.node.isAtom || !("selection" === e2.type || this.dom.contains(e2.target) && "childList" === e2.type && (Q() || Z()) && this.editor.isFocused && [...Array.from(e2.addedNodes), ...Array.from(e2.removedNodes)].every((e3) => e3.isContentEditable)) && (this.contentDOM === e2.target && "attributes" === e2.type || !this.contentDOM.contains(e2.target)));
    }
    updateAttributes(e2) {
      this.editor.commands.command(({ tr: t2 }) => {
        let n2 = this.getPos();
        return "number" == typeof n2 && (t2.setNodeMarkup(n2, void 0, { ...this.node.attrs, ...e2 }), true);
      });
    }
    deleteNode() {
      let e2 = this.getPos();
      if ("number" != typeof e2) return;
      let t2 = e2 + this.node.nodeSize;
      this.editor.commands.deleteRange({ from: e2, to: t2 });
    }
  }
  function eL(e2) {
    return new D({ find: e2.find, handler: ({ state: t2, range: n2, match: r2, pasteEvent: o2 }) => {
      let i2 = k(e2.getAttributes, void 0, r2, o2);
      if (false === i2 || null === i2) return null;
      let { tr: s2 } = t2, a2 = r2[r2.length - 1], l2 = r2[0], d2 = n2.to;
      if (a2) {
        let r3 = l2.search(/\S/), o3 = n2.from + l2.indexOf(a2), c2 = o3 + a2.length;
        if (ep(n2.from, n2.to, t2.doc).filter((t3) => t3.mark.type.excluded.find((n3) => n3 === e2.type && n3 !== t3.mark.type)).filter((e3) => e3.to > o3).length) return null;
        c2 < n2.to && s2.delete(c2, n2.to), o3 > n2.from && s2.delete(n2.from + r3, o3), d2 = n2.from + r3 + a2.length, s2.addMark(n2.from + r3, d2, e2.type.create(i2 || {})), s2.removeStoredMark(e2.type);
      }
    } });
  }
} }]);
