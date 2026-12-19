;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "47857a15-1ea4-ceac-9f2a-d6aca74864bf");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 314572, 717834, 723641, 636339, 133350, 835128, 296446, 955312, (e) => {
  "use strict";
  var t = e.i(755453), r = e.i(361183), i = e.i(313923), n = e.i(191788), o = e.i(30736), s = e.i(774929), a = e.i(234907), l = e.i(653689), c = e.i(664872), d = e.i(300700), u = t;
  class h extends u.NodeView {
    _dom;
    _contentDOM;
    constructor(e2, t2, r2, i2, n2) {
      super(e2, t2, n2), this._dom = r2, this._contentDOM = i2;
    }
    get dom() {
      return this._dom;
    }
    get contentDOM() {
      return this._contentDOM;
    }
  }
  var m = e.i(533109);
  function f(e2) {
    let t2 = (0, n.useRef)(e2), { editor: i2 } = (0, r.P)();
    return (0, m.f)(() => {
      t2.current = e2;
    }, [e2]), (0, n.useCallback)(function() {
      for (var e3 = arguments.length, r2 = Array(e3), n2 = 0; n2 < e3; n2++) r2[n2] = arguments[n2];
      if (!i2) throw new DOMException("Tiptap Editor is not initialized", "InvalidStateError");
      return t2.current(i2, ...r2);
    }, [i2]);
  }
  e.s(["f", 0, f], 717834), e.s(["f", 0, function(e2) {
    let { component: u2, extension: m2, as: p2, className: g2 = "", attrs: b2, contentDOMElementTag: E2 = "div", stopEvent: _2, ignoreMutation: v2 } = e2, y2 = (0, n.memo)((0, n.forwardRef)(function(e3, y3) {
      let { children: x2, nodeProps: T2, ...O2 } = e3, { node: w2, getPos: C2, decorations: R2, innerDecorations: I2, contentDOMRef: D2 } = T2, A2 = p2 ?? (w2.type.isInline ? "span" : "div"), { editor: k2 } = (0, r.P)(), S2 = k2?.extensionManager ?? null, j = S2?.extensions ?? null, M = (0, a.f)(), N = (0, n.useRef)(false), L = (0, n.useMemo)(() => {
        if (!j) return {};
        let e4 = (0, t.getAttributesFromExtensions)(j).filter((e5) => e5.type === m2.name);
        return (0, t.getRenderedAttributes)(w2, e4);
      }, [j, w2]);
      (0, l.f)(function(e4, t2) {
        if (!k2 || !(this.dom instanceof HTMLElement)) return false;
        let r2 = new h(u2, { extension: m2, decorations: R2, editor: k2, getPos: C2, HTMLAttributes: L, innerDecorations: I2, node: w2, view: k2.view }, this.dom, this.contentDOM ?? null);
        if (r2.isDragging = N.current, _2) {
          let e5 = _2.call({ name: m2.name, editor: k2, type: w2.type }, { event: t2, defaultStopEvent: r2.stopEvent.bind(r2) });
          return N.current = r2.isDragging, e5;
        }
        let i2 = r2.stopEvent(t2) ?? false;
        return N.current = r2.isDragging, i2;
      }), (0, s.f)(function(e4, t2) {
        if (!k2 || !(this.dom instanceof HTMLElement)) return false;
        let r2 = new h(u2, { extension: m2, decorations: R2, editor: k2, getPos: C2, HTMLAttributes: L, innerDecorations: I2, node: w2, view: k2.view }, this.dom, this.contentDOM ?? null);
        return v2 ? v2.call({ name: m2.name, editor: k2, type: w2.type }, { mutation: t2, defaultIgnoreMutation: r2.ignoreMutation.bind(r2) }) : r2.ignoreMutation(t2) ?? false;
      });
      let { extraClassName: P, htmlProps: G } = (0, n.useMemo)(() => {
        if (!b2) return {};
        let e4 = "function" == typeof b2 ? b2({ node: w2, HTMLAttributes: L }) : b2, { className: t2, ...r2 } = (0, c.j)(e4);
        return { extraClassName: t2, htmlProps: r2 };
      }, [L, w2]), B = (0, i.default)("react-renderer", `node-${w2.type.name}`, O2.className, g2, P, { "ProseMirror-selectednode": M }), H = (0, o.f)((e4, t2) => {
        k2 && k2.commands.command((e5) => {
          let { tr: r2 } = e5, i2 = C2();
          return Object.keys(t2).forEach((e6) => {
            r2.setNodeAttribute(i2, e6, t2[e6]);
          }), true;
        });
      }), U = (0, o.f)(() => {
        if (!k2) return;
        let e4 = C2(), t2 = e4 + w2.nodeSize;
        k2.commands.deleteRange({ from: e4, to: t2 });
      }), F = (0, n.useMemo)(() => n.default.createElement(E2, { ref: D2, "data-node-view-content-inner": w2.type.name, style: { whitespace: "inherit" } }, x2), [x2, D2, w2.type.name]), z = (0, n.useRef)(null), V = (0, d.f)(y3, z), X = f((e4, t2) => {
        let r2 = z.current;
        if (!r2) return;
        let i2 = r2.pmViewDesc;
        if (i2) return new h(u2, { extension: m2, decorations: R2, editor: e4, getPos: C2, HTMLAttributes: L, innerDecorations: I2, node: w2, view: e4.view }, i2.dom, i2.contentDOM).onDragStart(t2);
      }), K = (0, n.useMemo)(() => ({ nodeViewContentChildren: F, onDragStart: X }), [F, X]);
      return k2 ? n.default.createElement(r.a.Provider, { value: K }, n.default.createElement(A2, { ref: V, ...O2, ...G, className: B }, n.default.createElement(u2, { node: w2, getPos: C2, view: k2.view, editor: k2, decorations: R2, innerDecorations: I2, extension: m2, HTMLAttributes: L, selected: M, updateAttributes: H, deleteNode: U }))) : null;
    }));
    return y2.displayName = `TiptapNodeView(${u2.displayName ?? "Anonymous"})`, y2;
  }], 723641);
  var p = e.i(879075), g = e.i(186805);
  let b = (0, n.createContext)(null);
  e.s(["f", 0, function(e2) {
    let { editor: t2, nodeViewComponents: o2, markViewComponents: s2, children: a2, static: l2 = false } = e2, [c2, d2] = (0, n.useState)(t2.isInitialized), u2 = t2.options.editorProps?.attributes, [h2, m2] = (0, n.useState)("function" == typeof u2 ? u2(t2.state) : u2), f2 = (0, g.f)(), E2 = (0, n.useCallback)((e3) => {
      t2.dispatchTransaction(e3), "function" == typeof u2 && m2(u2(t2.state)), f2();
    }, [u2, t2, f2]), _2 = { ...t2.options.editorProps, attributes: { role: "textbox", ...h2, class: (0, i.default)(h2?.class, "tiptap") } }, { nodeViews: v2, markViews: y2 } = t2.isDestroyed ? { nodeViews: void 0, markViews: void 0 } : t2.view.props, x2 = (0, n.useMemo)(() => ({ editor: t2 }), [t2]), T2 = (0, n.useCallback)(() => {
      d2(true);
    }, []), O2 = (0, n.useCallback)(() => {
      d2(false);
    }, []), w2 = (0, n.useMemo)(() => ({ isEditorInitialized: c2, onEditorInitialize: T2, onEditorDeinitialize: O2 }), [c2, O2, T2]);
    return n.default.createElement(p.f, { static: l2, ..._2, markViewComponents: s2, markViews: y2, nodeViewComponents: o2, nodeViews: v2, state: t2.state, dispatchTransaction: E2 }, n.default.createElement(r.A.Provider, { value: x2 }, n.default.createElement(b.Provider, { value: w2 }, a2)));
  }], 636339);
  var E = e.i(730943), _ = e.i(609e3);
  let v = (e2) => {
    let { contentComponent: t2 } = e2, r2 = (0, n.useSyncExternalStore)(t2.subscribe, t2.getSnapshot, t2.getServerSnapshot);
    return n.default.createElement(n.default.Fragment, null, Object.values(r2));
  };
  e.s(["f", 0, function(e2) {
    let { editor: t2, ...r2 } = e2, { onEditorInitialize: i2, onEditorDeinitialize: o2 } = (0, n.useContext)(b);
    return (0, m.f)((e3) => {
      let r3, n2;
      if (t2.view !== e3) return t2.editorView = e3, r3 = /* @__PURE__ */ new Set(), n2 = {}, t2.contentComponent = { subscribe: (e4) => (r3.add(e4), () => {
        r3.delete(e4);
      }), getSnapshot: () => n2, getServerSnapshot: () => n2, setRenderer(e4, t3) {
        n2 = { ...n2, [e4]: (0, E.createPortal)(t3.reactElement, t3.element, e4) }, r3.forEach((e5) => e5());
      }, removeRenderer(e4) {
        let t3 = { ...n2 };
        delete t3[e4], n2 = t3, r3.forEach((e5) => e5());
      } }, t2.injectCSS(), e3.dom.editor = t2, setTimeout(() => {
        t2.isDestroyed || (t2.commands.focus(t2.options.autofocus), t2.emit("create", { editor: t2 }), t2.isInitialized = true, i2());
      }), () => {
        t2.isInitialized = false, t2.contentComponent = null, t2.destroy(), o2();
      };
    }, [t2, o2, i2]), n.default.createElement(n.default.Fragment, null, n.default.createElement(_.g, r2), t2?.contentComponent && n.default.createElement(v, { contentComponent: t2.contentComponent }));
  }], 133350);
  var y = e.i(322509), x = e.i(53500);
  e.s(["f", 0, function(e2, t2) {
    let { view: i2 } = (0, n.useContext)(x.f), { editor: o2 } = (0, r.P)(), { isEditorInitialized: s2 } = (0, n.useContext)(b);
    (0, m.f)(() => {
      if (o2?.view instanceof y.f && i2 instanceof y.f && s2) return e2(o2);
    }, t2 && [o2, i2, s2, ...t2]);
  }], 835128), e.s(["f", 0, function() {
    return null !== (0, n.useContext)(x.f);
  }], 296446);
  var T = e.i(144320), O = e.i(772777);
  let w = t.Extension.create({ name: "@handlewithcare/react-prosemirror/reactKeys", addProseMirrorPlugins: () => [(0, O.z)()], addCommands: () => ({ reorderSiblings: (e2, t2) => function(r2) {
    let { tr: i2, state: n2, dispatch: o2 } = r2;
    return (0, T.P)(e2, t2, i2, n2, o2);
  } }) }), C = function(e2) {
    let r2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return (i2) => {
      let { tr: n2, state: o2, dispatch: s2 } = i2, a2 = null, l2 = null, c2 = (0, t.getSchemaTypeNameByName)("string" == typeof e2 ? e2 : e2.name, o2.schema);
      if (!c2) return false;
      "node" === c2 && (a2 = (0, t.getNodeType)(e2, o2.schema)), "mark" === c2 && (l2 = (0, t.getMarkType)(e2, o2.schema));
      let d2 = false;
      return n2.selection.ranges.forEach((e3) => {
        let t2, i3, c3, u2, h2 = e3.$from.pos, m2 = e3.$to.pos;
        n2.selection.empty ? o2.doc.nodesBetween(h2, m2, (e4, r3) => {
          a2 && a2 === e4.type && (d2 = true, c3 = Math.max(r3, h2), u2 = Math.min(r3 + e4.nodeSize, m2), t2 = r3, i3 = e4);
        }) : o2.doc.nodesBetween(h2, m2, (e4, o3) => {
          o3 < h2 && a2 && a2 === e4.type && (d2 = true, c3 = Math.max(o3, h2), u2 = Math.min(o3 + e4.nodeSize, m2), t2 = o3, i3 = e4), o3 >= h2 && o3 <= m2 && (a2 && a2 === e4.type && (d2 = true, s2 && Object.entries(r2).forEach((e5) => {
            let [t3, r3] = e5;
            n2.setNodeAttribute(o3, t3, r3);
          })), l2 && e4.marks.length && e4.marks.forEach((t3) => {
            if (l2 === t3.type && (d2 = true, s2)) {
              let i4 = Math.max(o3, h2), s3 = Math.min(o3 + e4.nodeSize, m2);
              n2.addMark(i4, s3, l2.create({ ...t3.attrs, ...r2 }));
            }
          }));
        }), i3 && (s2 && Object.entries(r2).forEach((e4) => {
          let [r3, i4] = e4;
          void 0 !== t2 && n2.setNodeAttribute(t2, r3, i4);
        }), l2 && i3.marks.length && i3.marks.forEach((e4) => {
          l2 === e4.type && s2 && n2.addMark(c3, u2, l2.create({ ...e4.attrs, ...r2 }));
        }));
      }), d2;
    };
  }, R = t.Extension.create({ name: "reactProseMirrorCommands", addCommands: () => ({ ...t.commands, updateAttributes: C }) });
  var I = t, D = e.i(890979), A = e.i(417404);
  let k = class extends I.Editor {
    constructor(e2) {
      super(e2), this.editorView = new A.f({ state: this.editorState.reconfigure({ plugins: this.extensionManager.plugins }), ...this.options.editorProps, attributes: { role: "textbox", ...this.options.editorProps.attributes } });
    }
  }, S = class e2 {
    editor = null;
    options;
    subscriptions = /* @__PURE__ */ new Set();
    scheduledDestructionTimeout;
    isComponentMounted = false;
    previousDeps = null;
    instanceId = "";
    constructor(e3) {
      this.options = e3, this.subscriptions = /* @__PURE__ */ new Set(), this.setEditor(this.createEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
    }
    setEditor(e3) {
      this.editor = e3, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach((e4) => e4());
    }
    createEditor() {
      var e3 = this;
      return new k({ ...this.options.current, onBeforeCreate: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onBeforeCreate?.(...r2);
      }, onBlur: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onBlur?.(...r2);
      }, onCreate: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onCreate?.(...r2);
      }, onDestroy: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onDestroy?.(...r2);
      }, onFocus: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onFocus?.(...r2);
      }, onSelectionUpdate: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onSelectionUpdate?.(...r2);
      }, onTransaction: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onTransaction?.(...r2);
      }, onUpdate: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onUpdate?.(...r2);
      }, onContentError: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onContentError?.(...r2);
      }, onDrop: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onDrop?.(...r2);
      }, onPaste: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onPaste?.(...r2);
      }, onDelete: function() {
        for (var t2 = arguments.length, r2 = Array(t2), i2 = 0; i2 < t2; i2++) r2[i2] = arguments[i2];
        return e3.options.current.onDelete?.(...r2);
      } });
    }
    getEditor() {
      return this.editor;
    }
    getServerSnapshot() {
      return this.editor;
    }
    subscribe(e3) {
      return this.subscriptions.add(e3), () => {
        this.subscriptions.delete(e3);
      };
    }
    static compareOptions(e3, t2) {
      return Object.keys(e3).every((r2) => !!["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(r2) || ("extensions" === r2 && e3.extensions && t2.extensions ? e3.extensions.length === t2.extensions.length && e3.extensions.every((e4, r3) => e4 === t2.extensions?.[r3]) : e3[r2] === t2[r2]));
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
        if (this.previousDeps.length === e3.length && this.previousDeps.every((t2, r2) => t2 === e3[r2])) return;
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
  e.s(["f", 0, function(e2, t2) {
    let r2 = [w, ...e2.extensions ?? []];
    return false === e2.enableCoreExtensions || "object" == typeof e2.enableCoreExtensions && e2?.enableCoreExtensions?.commands === false || (e2.enableCoreExtensions = { ..."object" == typeof e2.enableCoreExtensions ? e2.enableCoreExtensions : {}, commands: false }, r2.push(R)), (function() {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], r3 = (0, n.useRef)(e3);
      r3.current = e3;
      let [i2] = (0, n.useState)(() => new S(r3)), o2 = (0, D.useSyncExternalStore)(i2.subscribe, i2.getEditor, i2.getServerSnapshot);
      return (0, n.useDebugValue)(o2), (0, n.useEffect)(i2.onRender(t3)), o2;
    })({ ...e2, extensions: r2, element: null }, t2);
  }], 955312), e.s([], 314572);
}, 235704, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(40317), i = e.i(531768), n = e.i(969641), o = e.i(676828), s = e.i(555145), a = e.i(344233), l = e.i(865639), c = e.i(965837), d = e.i(774314), u = e.i(654656), h = e.i(524473), m = e.i(541075), f = e.i(358280), p = e.i(408122), g = e.i(191788), b = e.i(82050), E = e.i(418755), _ = e.i(160396), v = e.i(242349);
  let y = { thumbnail: void 0, embed: void 0, meta: void 0, sourceUrl: void 0 }, x = async (e2, { cacheBust: t2 = false } = {}) => {
    let r2 = await fetch(`https://cdn.iframe.ly/api/iframely/?url=${encodeURIComponent(e2)}&key=a68bac8b6624d46b6d0ba46e5b3f8971&iframe=1&omit_script=1${t2 ? `&_retry=${Date.now()}` : ""}`);
    return await r2.json();
  }, T = async (e2) => {
    let t2 = await x(e2).then((t3) => t3.error && (404 === t3.status || (t3.status ?? 0) >= 500) ? x(e2, { cacheBust: true }).catch(() => t3) : t3, () => x(e2, { cacheBust: true }));
    if (console.debug("[Iframely]", t2), t2.error) return Promise.reject(t2);
    let { html: r2, links: i2, meta: n2 } = t2, { player: o2, reader: s2, app: a2, thumbnail: l2 } = i2, c2 = o2 || s2 || a2, d2 = c2 ? c2.filter((e3) => "text/html" === e3.type && e3.href)[0] || c2[0] : null, u2 = n2 && !n2.xframe && (!n2.csp || !n2.csp.includes("frame-ancestors"));
    return { sourceUrl: n2?.canonical || e2, embed: d2 ? { url: d2.href, html: r2, height: d2.media?.height, width: d2.media?.width || d2.media?.["max-width"], aspectRatio: d2.media?.["aspect-ratio"] } : u2 ? { url: e2 } : void 0, meta: ((e3) => {
      let { links: { icon: t3 }, meta: { title: r3, description: i3, duration: n3, site: o3, medium: s3 } = {} } = e3;
      return { ...Object.entries({ title: r3?.slice(0, 200), description: i3?.slice(0, 500), duration: n3, site: o3, medium: s3 }).reduce((e4, [t4, r4]) => r4 ? { ...e4, [t4]: r4 } : e4, {}), icon: t3 && t3[0] ? t3[0].href : void 0 };
    })(t2), thumbnail: l2 && l2[0] ? { src: l2[0].href, height: l2[0].media?.height, width: l2[0].media?.width } : void 0 };
  };
  var O = e.i(305524), w = e.i(987541), C = e.i(879891), R = e.i(547119);
  let I = /^https?:\/\/(?:www\.)?youtu\.be\/([A-Za-z0-9_-]+)/, D = (e2) => {
    try {
      let t2 = new DOMParser().parseFromString(e2, "text/html");
      return t2.querySelector("iframe")?.src || t2.querySelector("blockquote")?.cite || false;
    } catch (e3) {
      return false;
    }
  }, A = async (e2) => {
    let t2, r2, i2 = ((e3) => {
      let t3 = e3.match(I);
      if (!t3) return e3;
      let r3 = new URL("https://www.youtube.com/watch");
      return r3.searchParams.set("v", t3[1]), new URL(e3).searchParams.forEach((e4, t4) => {
        "si" !== t4 && r3.searchParams.set(t4, e4);
      }), r3.toString();
    })(e2);
    try {
      let e3, r3;
      if (e3 = i2.match(/^https?:\/\/www\.tiktok\.com/), r3 = i2.match(/^https?:\/\/(www\.|staging\.)?gamma.app/), e3 || r3) {
        let e4 = i2.split("?")[0];
        t2 = await T(e4);
      } else t2 = await T(i2);
    } catch (e3) {
      if (403 === e3.status || 404 === e3.status || 415 === e3.status) {
        for (let { key: e4, urlRegex: t3, canEmbedPrivate: r3, defaultDisplayStyle: n2 } of C.C) if (t3 && i2.match(t3) && r3) return { ...y, source: e4, proxy: false, url: i2, meta: { title: p.X._({ id: "SuoEIZ" }) }, sourceUrl: i2, displayStyle: n2 || "inline" };
      }
      throw Error(`Code: ${e3.status}. Message: ${e3.error}`);
    }
    if (!t2) throw Error("No link metadata found");
    for (let { key: e3, urlRegex: i3 } of C.C) if (i3 && t2.sourceUrl?.match(i3)) {
      r2 = e3;
      break;
    }
    if (r2) {
      let e3 = C.X[r2];
      return { ...y, ...t2, source: r2, proxy: false, url: t2.embed?.url || t2.sourceUrl, displayStyle: e3.defaultDisplayStyle };
    }
    return t2.meta?.medium == "audio" || t2.meta?.medium === "video" ? { ...y, ...t2, source: w.J.key } : t2.embed?.url ? { ...y, ...t2, source: R.f.key, proxy: false, url: t2.embed.url } : { ...y, ...t2, source: R.f.key, proxy: true, url: i2 };
  }, k = async (e2, t2) => await A(e2).then((e3) => (t2(e3), e3)).then((e3) => S(e3, t2)), S = async (e2, t2) => {
    let r2 = (0, E.R)().getState(), i2 = (0, b.n)(r2);
    if (!i2) return void console.error("[uploadIframelyThumbnail] No orgId specified, bailing");
    let n2 = { ...e2.thumbnail }, o2 = n2.src;
    if (o2 && void 0 !== n2) try {
      await (0, O.uploadFileFromUrl)(o2, i2, { onUploadComplete: (e3) => (n2.src = e3.src, n2.width = e3.meta.width, n2.height = e3.meta.height, t2({ thumbnail: n2 }), Promise.resolve()), onOriginalFileUpload: (e3) => (n2.src = e3.src, n2.width = e3.meta.width, n2.height = e3.meta.height, t2({ thumbnail: n2 }), Promise.resolve()), onUploadFailed: (e3) => (console.error("[iframely] Thumbnail upload error: ", e3), Promise.reject()) }, "iframelyThumbnail");
    } catch (e3) {
      console.error("[iframely] Thumbnail upload error: ", e3);
    }
  };
  e.s(["v", 0, ({ currentUrl: e2 = "", updateAttributes: b2, handleSubmit: E2, handleDataSubmit: y2, placeholder: x2, noHeader: T2, inlineSubmit: O2 }) => {
    let [w2, C2] = (0, g.useState)(e2 || ""), [R2, I2] = (0, g.useState)(), A2 = w2 !== e2;
    (0, g.useEffect)(() => {
      e2 && C2(e2);
    }, [e2]), (0, g.useEffect)(() => {
      I2(void 0);
    }, [w2]);
    let S2 = (0, g.useCallback)((e3) => {
      if (0 === e3.indexOf("data:")) {
        if (y2) {
          try {
            (0, _.o)(e3);
          } catch (e4) {
            I2(p.X._({ id: "YqH0TR" }));
            return;
          }
          return y2(e3);
        }
        return void I2(p.X._({ id: "YqH0TR" }));
      }
      let t2 = D(e3);
      return (t2 && (e3 = t2), (0, v.s)(e3) || (e3 = "https://" + e3, (0, v.g)(e3))) ? E2 ? E2(e3) : b2 ? k(e3, b2).catch((e4) => {
        console.error("Error fetching URL", e4), I2(p.X._({ id: "dZyJFB" }));
      }) : void console.error("No submit handler provided") : void I2(p.X._({ id: "YqH0TR" }));
    }, [y2, E2, b2]), j = (0, g.useCallback)(() => {
      S2(w2.trim());
    }, [S2, w2]), M = (0, g.useCallback)((t2) => {
      e2 || S2(t2.clipboardData.getData("text/plain").trim());
    }, [e2, S2]), N = (0, t.jsx)(l.f, { placeholder: x2, onKeyDown: (e3) => {
      "Enter" === e3.key && j();
    }, onPaste: M, value: w2, onChange: (e3) => C2(e3.target.value), flex: 1, "data-testid": "url-input" });
    return (0, t.jsxs)(u.f, { align: "flex-start", spacing: 4, w: "100%", children: [!T2 && (0, t.jsx)(o.f, { size: "md", children: (0, t.jsx)(f.O, { id: "D89ve-" }) }), O2 ? (0, t.jsxs)(c.H, { children: [N, (0, t.jsx)(d.w, { children: (0, t.jsx)(a.f, { icon: (0, t.jsx)(m.f, { icon: h.t6 }), "aria-label": p.X._({ id: "MI6hZc" }), size: "sm", isRound: true, onClick: j, isDisabled: !A2 }) })] }) : (0, t.jsxs)(s.f, { align: "flex-start", spacing: 2, w: "100%", children: [N, (0, t.jsx)(n.f, { onClick: j, isDisabled: !A2, children: (0, t.jsx)(f.O, { id: "4pSxwB" }) })] }), R2 && (0, t.jsxs)(r.f, { status: "error", children: [(0, t.jsx)(i.f, {}), R2] })] });
  }, "K", 0, k, "V", 0, A, "O", 0, D], 235704);
}, 403225, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(969641), i = e.i(676828), n = e.i(555145), o = e.i(818315), s = e.i(865639), a = e.i(887527), l = e.i(963912), c = e.i(620020), d = e.i(654656), u = e.i(358280), h = e.i(408122), m = e.i(82050), f = e.i(146626), p = e.i(297194), g = e.i(418755), b = e.i(697240), E = e.i(160396), _ = e.i(235704);
  e.s(["f", 0, ({ updateAttributes: e2, currentAttributes: v }) => {
    let { sourceUrl: y, meta: x, thumbnail: T } = v, O = (0, g.g)(m.n), w = (0, c.f)(), C = async () => {
      y && await (0, _.K)(y, e2).catch((e3) => {
        console.error("[EMBED METADATA] Error restoring preview defaults", e3), w({ title: h.X._({ id: "cgB-pO", values: { 0: e3.error } }), status: "error", isClosable: true, position: "top" });
      });
    };
    return (0, t.jsxs)(d.f, { pt: 4, align: "stretch", spacing: 4, children: [(0, t.jsxs)(d.f, { align: "stretch", children: [(0, t.jsx)(i.f, { size: "md", children: (0, t.jsx)(u.O, { id: "qbzc6p" }) }), (0, t.jsx)(a.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(u.O, { id: "D9R1mI" }) })] }), (0, t.jsxs)(d.f, { align: "stretch", p: 4, borderRadius: "lg", border: "1px solid var(--chakra-colors-blue-500)", bg: "gray.50", spacing: 4, children: [T?.showPlaceholder ? (0, t.jsx)(b.a, { hasUploadError: T?.uploadStatus === p.f.Error, isUploading: T?.uploadStatus === p.f.Uploading, height: "200px", borderRadius: "md" }) : T ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(o.f, { src: T.src || T.tempUrl || "", alt: x?.title || "", ignoreFallback: true, borderRadius: "md" }), (0, t.jsx)(r.f, { isDisabled: T.uploadStatus === p.f.Uploading, onClick: () => {
      e2({ thumbnail: void 0 });
    }, children: (0, t.jsx)(u.O, { id: "YFcW0s" }) })] }) : O && (0, t.jsx)(f.UploadBox, { onUploadStart: ({ file: t2, tempUrl: r2 }) => {
      t2.type && (0, E.N)(t2.type) ? e2({ thumbnail: { uploadStatus: p.f.Uploading, showPlaceholder: true, tempUrl: null } }) : e2({ thumbnail: { tempUrl: r2, uploadStatus: p.f.Uploading, showPlaceholder: false } });
    }, onUploadSuccess: ({ src: t2 }) => {
      e2({ thumbnail: { src: t2 } });
    }, onUploadFailed: (t2) => {
      console.error("[EMBED METADATA] Error uploading thumbnail image", t2), e2({ thumbnail: { uploadStatus: p.f.Error, showPlaceholder: true, tempUrl: null } });
    }, orgId: O || "", uploadType: "image", editType: "icon", dropHereText: h.X._({ id: "yxTfZB", values: { 0: "%{browse}" } }), customHeight: "200px", customFontSize: "sm" }), (0, t.jsxs)(d.f, { mt: 2, align: "stretch", children: [(0, t.jsx)(a.f, { children: (0, t.jsx)(u.O, { id: "MHrjPM" }) }), (0, t.jsx)(s.f, { bg: "white", value: x?.title || "", placeholder: h.X._({ id: "bTzMt5" }), onChange: (t2) => {
      e2({ meta: { ...x, title: t2.target.value } });
    }, "data-testid": "title-input" })] }), (0, t.jsxs)(d.f, { align: "stretch", children: [(0, t.jsx)(a.f, { children: (0, t.jsx)(u.O, { id: "Nu4oKW" }) }), (0, t.jsx)(l.f, { bg: "white", rows: 4, value: x?.description || "", placeholder: h.X._({ id: "2VBqT4" }), onChange: (t2) => {
      e2({ meta: { ...x, description: t2.target.value } });
    } })] }), (0, t.jsxs)(d.f, { align: "stretch", children: [(0, t.jsx)(a.f, { children: (0, t.jsx)(u.O, { id: "On0aF2" }) }), (0, t.jsxs)(n.f, { children: [x?.icon && (0, t.jsx)(o.f, { src: x.icon, h: "1.5em", borderRadius: "sm" }), (0, t.jsx)(s.f, { bg: "white", value: x?.site || "", placeholder: h.X._({ id: "SmWcKR" }), onChange: (t2) => {
      e2({ meta: { ...v.meta, site: t2.target.value } });
    } })] })] })] }), (0, t.jsx)(r.f, { onClick: C, children: (0, t.jsx)(u.O, { id: "Z00hdC" }) })] });
  }]);
}, 297194, (e) => {
  "use strict";
  var t, r = ((t = {})[t.Done = 0] = "Done", t[t.Uploading = 1] = "Uploading", t[t.Error = 2] = "Error", t[t.Queued = 3] = "Queued", t);
  e.s(["f", () => r]);
}, 283591, 294988, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(29215), i = e.i(428683), n = e.i(382167), o = e.i(620020), s = e.i(272191), a = e.i(358280), l = e.i(408122), c = e.i(191788), d = e.i(367792);
  e.i(185340);
  var u = e.i(976154), h = e.i(727961);
  e.i(144786);
  var m = e.i(849187), f = e.i(159859), p = e.i(418755);
  e.i(734710);
  var g = e.i(468738), b = e.i(662072);
  e.i(841711);
  var E = e.i(64730), _ = e.i(687777), v = e.i(551880);
  e.i(195305);
  var y = e.i(994633), x = e.i(25747), T = e.i(549158), O = e.i(80192), w = e.i(295651), C = e.i(78387);
  let R = (e2, t2) => {
    e2?.track(C.o.THEME_SHARED_LINK_OPENED, t2);
  };
  e.s(["k", 0, (e2, t2) => {
    e2?.track(C.o.THEME_CREATED, t2);
  }, "m", 0, (e2, t2) => {
    e2?.track(C.o.THEME_DUPLICATED, t2);
  }, "q", 0, R], 294988);
  var I = e.i(995324);
  let D = "https://static.gamma.app/fonts/all-font-data.0767288a.json", A = null, k = ({ skip: e2 = false }) => {
    let [t2, r2] = (0, c.useState)({ fonts: [], isLoading: !e2, error: null });
    (0, c.useEffect)(() => {
      let t3 = true;
      return (async () => {
        try {
          if (!t3 || e2) return;
          let i3 = await (A ??= fetch(D).then((e3) => e3.json()).then((e3) => (e3.default || e3).fonts || []).catch((e3) => {
            throw A = null, e3;
          }));
          t3 && r2({ fonts: i3, isLoading: false, error: null });
        } catch (e3) {
          t3 && r2({ fonts: [], isLoading: false, error: e3 instanceof Error ? e3 : Error("Failed to load fonts") });
        }
      })(), () => {
        t3 = false;
      };
    }, [e2]);
    let { defaultFonts: i2, fontsMap: n2 } = (0, c.useMemo)(() => ({ defaultFonts: t2.fonts.filter((e3) => e3.isDefault), fontsMap: t2.fonts.reduce((e3, t3) => (e3[t3.id] = t3, e3), {}) }), [t2.fonts]);
    return { globalFontsMap: n2, globalFonts: t2.fonts, defaultFonts: i2, isLoading: t2.isLoading, error: t2.error };
  }, S = ({ theme: e2 }) => {
    let t2 = (0, o.f)(), [r2] = (0, h.tf)(), i2 = e2.name.replace(b.$, "");
    return (0, c.useCallback)(() => {
      e2 && e2.id && (t2.close("archive-theme-toast"), r2({ variables: { id: e2.id }, update: (t3, { data: r3 }) => {
        r3?.unarchiveTheme && t3.writeQuery({ query: h.RM, variables: { workspaceId: e2.workspaceId, archived: false }, data: { themes: [r3.unarchiveTheme] } });
      }, optimisticResponse: { unarchiveTheme: (0, _.f)({ ...e2, archived: false, updatedTime: (/* @__PURE__ */ new Date()).toISOString() }) }, refetchQueries: ["GetThemes"] }).then(() => {
        t2({ id: "unarchive-theme-toast", title: l.X._({ id: "QFw1At", values: { displayName: i2 } }), status: "success", duration: 3e3, position: "top", isClosable: true });
      }).catch((e3) => {
        console.error(`Couldn't restore theme ${i2} error: ${e3}`);
      }));
    }, [r2, e2, t2, i2]);
  }, j = ({ showLinkToDashboard: e2, unarchiveTheme: o2 }) => e2 ? (0, t.jsx)(i.f, { children: (0, t.jsx)(a.O, { id: "1jSYVL", components: { 0: (0, t.jsx)(n.f, { textDecoration: "underline", isExternal: true, href: b.G }), 1: (0, t.jsx)(r.f, { mx: "2px" }), 2: (0, t.jsx)(n.f, { textDecoration: "underline", as: n.f, variant: "link", onClick: o2 }) } }) }) : (0, t.jsx)(i.f, { children: (0, t.jsx)(a.O, { id: "HFliJ0", components: { 0: (0, t.jsx)(n.f, { textDecoration: "underline", as: n.f, variant: "link", onClick: o2 }) } }) }), M = (e2) => {
    let t2 = (0, p.g)(w.TT);
    return e2 && (0, T.l)(t2) ? `${e2}/${t2}` : e2;
  }, N = () => {
    let { currentWorkspace: e2 } = (0, x.G)();
    return (0, y.r)("theme_and_font_management", e2);
  };
  e.s(["k", 0, D, "D", 0, ({ theme: e2, showLinkToDashboard: r2 = false }) => {
    let i2 = (0, o.f)(), [n2] = (0, h.Eq)(), s2 = S({ theme: e2 }), a2 = e2.name.replace(b.$, "");
    return (0, c.useCallback)(() => {
      e2 && e2.id && n2({ variables: { id: e2.id }, update: (t2, { data: r3 }) => {
        r3?.archiveTheme && t2.writeQuery({ query: h.RM, variables: { workspaceId: e2.workspaceId, archived: false }, data: { themes: [r3.archiveTheme] } });
      }, optimisticResponse: { archiveTheme: (0, _.f)({ ...e2, archived: true, updatedTime: (/* @__PURE__ */ new Date()).toISOString() }) }, refetchQueries: ["GetThemes"] }).then(() => {
        let n3 = e2.name;
        i2({ id: "archive-theme-toast", title: l.X._({ id: "TEDDwv", values: { themeName: n3 } }), description: (0, t.jsx)(j, { showLinkToDashboard: r2, unarchiveTheme: s2 }), status: "success", duration: 3e3, position: "top", isClosable: true });
      }).catch((e3) => {
        console.error(`Couldn't archive theme ${a2} error: ${e3}`);
      });
    }, [e2, n2, i2, r2, s2, a2]);
  }, "j", 0, N, "v", 0, (e2) => {
    let { isGammaOrgUser: t2 } = (0, x.G)(), r2 = (0, m.S)("gammaStandardThemeAdmin"), i2 = null !== e2.workspaceId && t2 && r2 && "production" !== d.S.APPLICATION_ENVIRONMENT && !e2.archived, [n2] = (0, h.GD)(), o2 = (0, c.useCallback)(() => {
      if (!i2) return;
      let t3 = prompt("Enter new theme ID", (0, s.slugifyLowercase)(e2.name));
      t3 && n2({ variables: { id: e2.id, newId: t3 }, refetchQueries: ["GetThemes"] });
    }, [e2, n2, i2]);
    return { canMakeStandard: i2, convertToStandard: o2 };
  }, "V", 0, M, "l", 0, (e2) => {
    let { currentWorkspace: t2, userStatus: r2 } = (0, x.G)(), { globalFonts: i2, globalFontsMap: n2, defaultFonts: o2, isLoading: s2, error: a2 } = k({ skip: !e2?.fetchAllGoogleFonts }), { data: l2, loading: d2 } = (0, h.Pw)({ variables: { isDefault: true }, skip: "loggedIn" !== r2 || e2?.fetchAllGoogleFonts && !(a2 && 0 === i2.length) }), { data: m2, loading: f2 } = (0, h.zk)({ variables: { workspaceId: t2?.id, sortBy: { field: u.JZ.Name, direction: u.p1.Asc } }, skip: !t2?.id }), [p2, g2, b2, E2] = (0, c.useMemo)(() => {
      let e3 = l2?.fonts || i2 || [], t3 = m2?.fonts || [], r3 = [...e3, ...t3];
      return [e3, t3, r3.reduce((e4, t4) => (e4[t4.id] = t4, e4), {}), r3.reduce((e4, t4) => (e4[t4.id] = { id: t4.id, name: t4.name, url: t4.cssUrl }, e4), {})];
    }, [l2?.fonts, i2, m2?.fonts]);
    return { globalFonts: i2.length > 0 ? i2 : p2, workspaceFonts: g2, themeFontsMap: E2, fontsMap: i2.length > 0 ? n2 : b2, defaultFonts: o2.length > 0 ? o2 : p2, fontsLoading: s2, globalFontsLoading: d2, workspaceFontsLoading: f2 };
  }, "e", 0, k, "$", 0, (e2) => {
    let { data: t2 } = (0, h.Ik)({ variables: { id: e2 }, skip: !e2, fetchPolicy: "cache-first" });
    return t2?.theme || (0, I.e)();
  }, "N", 0, () => {
    let e2 = (0, p.g)(v.UK);
    return !!e2 && (0, E.f)(e2);
  }, "O", 0, (e2, t2) => {
    let [r2] = (0, h.GQ)(), { isGammaOrgUser: i2, currentWorkspace: n2 } = (0, x.G)(), o2 = (0, g.T)(), s2 = N(), a2 = (0, c.useRef)(s2);
    a2.current = s2;
    let l2 = (0, c.useRef)(o2);
    l2.current = o2;
    let d2 = (0, c.useRef)(n2);
    d2.current = n2, (0, c.useEffect)(() => {
      e2 && (async () => {
        let { data: n3 } = await r2({ variables: { id: e2 } });
        if ((0, f.p)({ queryKeys: ["themeId", "editOriginal"] }), n3?.theme) {
          if (R(l2.current, { source_theme_id: n3.theme.id, source_workspace_id: n3.theme.workspaceId, source_theme_type: n3.theme.workspaceId ? "custom" : "standard", workspace_id: d2.current?.id ?? "", is_cross_workspace: !!n3.theme.workspaceId && n3.theme.workspaceId !== d2.current?.id }), !a2.current) return (0, O.X)({ theme: n3.theme });
          if (t2 && i2) return (0, O.z)({ theme: n3.theme });
          (0, O.H)({ theme: n3.theme, sourceThemeInfo: { themeId: n3.theme.id, workspaceId: n3.theme.workspaceId, source: "shared_link" } });
        }
      })();
    }, [t2, r2, i2, e2]);
  }, "F", 0, (e2, t2) => {
    let { isGammaOrgUser: r2 } = (0, x.G)(), i2 = M(e2), n2 = (0, m.S)("uploadThemeImagesToProd");
    return r2 && n2 && "themeBackground" === t2 ? { orgId: "theme_images/standard", templateId: d.S.TRANSLOADIT_THEME_IMAGE_TEMPLATE_ID, useStandardThemeBucket: true } : { orgId: i2, templateId: void 0, useStandardThemeBucket: false };
  }, "_", 0, S], 283591);
}, 549158, 401789, 733502, 80192, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(185340);
  var r = e.i(727961);
  e.i(144786);
  var i = e.i(849187), n = e.i(82050), o = e.i(418755);
  e.i(841711);
  var s = e.i(55158);
  let a = ({ config: e2, accentColor: t2, logoUrl: r2 }) => {
    let i2 = { ...e2 ?? {} };
    return i2.primaryColor || (i2.primaryColor = (0, s.f)({ config: i2, accentColor: t2 })), !i2.logoImage?.src && r2 && (i2.logoImage = { ...i2.logoImage, src: r2 }), i2;
  };
  e.s(["f", 0, a], 401789);
  let l = (e2) => !!e2 && e2.startsWith("g_"), c = () => {
    let e2 = (0, i.S)("fileThemes"), t2 = (0, o.g)(n.o);
    return e2 || l(t2?.theme?.id);
  };
  e.s(["l", 0, l, "B", 0, () => {
    let e2 = (0, o.g)(n.o), i2 = e2?.id, s2 = c(), { data: d2 } = (0, r.kC)({ variables: i2 ? { fileId: i2 } : void 0, skip: !i2 || !s2 }), u2 = d2?.file?.fileTheme ?? null, h2 = l(d2?.file?.theme?.id), [m2] = (0, r.j3)(), f2 = (0, t.useCallback)(async (e3, t2 = i2) => {
      if (!t2 || !e3) return;
      let { config: r2, accentColor: n2, logoUrl: o2, headingFont: s3, headingFontWeight: l2, bodyFont: c2, bodyFontWeight: d3 } = e3, u3 = a({ config: r2, accentColor: n2, logoUrl: o2 });
      await m2({ variables: { input: { fileId: t2, config: u3, headingFont: s3, headingFontWeight: l2, bodyFont: c2, bodyFontWeight: d3 } } });
    }, [i2, m2]), p = (0, t.useCallback)(async () => {
      u2 && await f2(u2);
    }, [u2, f2]);
    return { fileTheme: u2, isFileThemeEnabled: h2, saveFileTheme: f2, activateFileTheme: p };
  }, "z", 0, c], 549158);
  var d = e.i(275316);
  let u = new (e.i(161385)).f();
  e.s(["f", 0, u], 733502);
  var h = e.i(49202);
  let m = ({ theme: e2 }) => {
    u.emit("openThemeConfiguration", { baseTheme: e2, view: "editor" });
  }, f = ({ theme: e2, sourceThemeInfo: t2 }) => {
    u.emit("openThemeConfiguration", { baseTheme: e2, view: "editor", isNewFork: true, sourceThemeInfo: t2 });
  };
  e.s(["w", 0, ({ theme: e2, themeEditAction: t2, source: r2 }) => {
    (!(d.h.get("fileThemes") || l(e2?.id)) || (h.T.emit(h.X.OPEN_THEME_DRAWER, {}), 0)) && ("edit" === t2 ? m({ theme: e2 }) : "fork" === t2 && f({ theme: e2, sourceThemeInfo: { themeId: e2.id, workspaceId: e2.workspaceId, source: r2 } }));
  }, "X", 0, ({ theme: e2 }) => {
    u.emit("openThemeConfiguration", { baseTheme: e2, view: "editor", readOnly: true });
  }, "z", 0, m, "H", 0, f, "E", 0, () => {
    u.emit("openThemeConfiguration", { view: "import" });
  }, "Z", 0, () => {
    u.emit("openThemeConfiguration", { view: "splash" });
  }], 80192);
}, 687777, (e) => {
  "use strict";
  e.s(["f", 0, (e2) => Object.fromEntries(Object.entries({ __typename: "Theme", workspaceId: null, name: "", headingFont: null, headingFontWeight: null, bodyFont: null, bodyFontWeight: null, accentColor: null, logoUrl: null, config: {}, priority: 0, previewUrl: null, archived: false, createdTime: null, updatedTime: null, docCount: null, siteCount: null, createdBy: null, ...e2, fonts: e2.fonts?.map((e3) => ({ ...e3, __typename: "ThemeFont", url: e3.url ?? null })) ?? null }).map(([e3, t]) => [e3, void 0 === t ? null : t]))]);
}, 786928, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(418755), i = e.i(551880), n = e.i(331696);
  e.s(["X", 0, (e2 = true) => {
    let t2 = (0, r.R)();
    t2 ? (e2 && t2.dispatch((0, n.G)()), t2.dispatch((0, i.fd)({ isEditingMedia: true }))) : console.error(`[MediaDrawer].openMediaDrawer: can't open because getStore() returned ${t2}`);
  }, "Y", 0, () => {
    let e2 = (0, r.Q)();
    return (0, t.useCallback)(({ isOpen: t2, shouldResetSourceKey: r2 = true }) => {
      r2 && e2.dispatch((0, n.G)()), e2.dispatch((0, i.fd)({ isEditingMedia: t2 }));
    }, [e2]);
  }]);
}, 49202, (e) => {
  "use strict";
  var t, r = e.i(161385), i = ((t = {}).CREATE_COMMENT_FROM_SELECTION = "createCommentFromSelection", t.OPEN_POPUP_COMMENT = "openPopupComment", t.POPUP_COMMENT_TOGGLED = "popupCommentToggled", t.OPEN_THEME_DRAWER = "openThemeDrawer", t.OPEN_PAGE_SETUP = "openPageSetup", t.OPEN_SHARE_PANEL = "openSharePanel", t.TOGGLE_FILMSTRIP = "toggleFilmstrip", t.OPEN_PRESENT_MODE_CONTEXT_MENU = "openPresentModeContextMenu", t.OPEN_GRID_CELL_COLOR_POPOVER = "openGridCellColorPopover", t.FORCE_RENDER_CARD = "forceRenderCard", t.CARD_VIRTUALIZED_MOUNT = "cardVirtualizedMount", t.Y_DOC_IS_TOO_LARGE = "yDocIsTooLarge", t.COLLABORATION_AUTH_FAILED = "collaborationAuthFailed", t.COLLABORATION_SYNCED = "collaborationSynced", t.GENERATION_STREAM_START = "generationStreamStart", t.GENERATION_CARD_COMPLETE = "generationCardComplete", t.GENERATION_STREAM_DONE = "generationStreamDone", t.GENERATION_STREAM_ERROR = "generationStreamError", t);
  class n extends r.f {
  }
  let o = new n();
  e.s(["X", () => i, "T", 0, o]);
}, 680129, 337130, 728591, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(349904), i = e.i(147349), n = e.i(887527), o = e.i(707065), s = e.i(524473), a = e.i(541075), l = e.i(844290);
  e.s(["f", 0, ({ provider: e2, color: c2 = "gray" }) => {
    let d = o.q`
      from {transform: rotate(-5deg) scale(1)}
        to {transform: rotate(5deg) scale(1.2)}
  `, u = `${d} infinite alternate 700ms ease-out`, h = e2 && (0, l.U)(e2) ? s.XZ : s.CL;
    return (0, t.jsxs)(r.V, { className: "image-loading-spinner", children: [(0, t.jsx)(i.f, { color: `${c2}.300`, thickness: "3px", size: "xl", position: "absolute", speed: "0.7s", emptyColor: "transparent" }), (0, t.jsx)(n.f, { color: `${c2}.400`, position: "absolute", lineHeight: "2", fontSize: "lg", animation: u, children: (0, t.jsx)(a.f, { icon: h, fixedWidth: true }) })] });
  }], 680129), e.s(["f", 0, { LIGHT_BG: "gray.200", LIGHT_COLOR: "gray.300", LIGHT_ICON_COLOR: "gray.400", LIGHT_BTN_HOVER_BG: "gray.50", LIGHT_BTN_HOVER_COLOR: "gray.500", LIGHT_AI_BTN_HOVER_BG: "trueblue.100", LIGHT_AI_BTN_HOVER_COLOR: "trueblue.300", DARK_BG: "gray.700", DARK_COLOR: "gray.600", DARK_ICON_COLOR: "gray.600", DARK_BTN_HOVER_BG: "gray.600", DARK_BTN_HOVER_COLOR: "gray.400", DARK_AI_BTN_HOVER_BG: "trueblue.800", DARK_AI_BTN_HOVER_COLOR: "trueblue.300", LIGHT_GALLERY_BG: "gray.50", DARK_GALLERY_BG: "gray.800" }], 337130);
  let c = ["image.custom", "image.web", "image.ai-generated", "accent.theme"];
  e.s(["f", 0, (e2) => c.includes(e2)], 728591);
}, 697240, 267971, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(613616), n = e.i(555145), o = e.i(775274), s = e.i(147349), a = e.i(156518), l = e.i(887527), c = e.i(654656), d = e.i(500425), u = e.i(524473), h = e.i(541075), m = e.i(358280), f = e.i(191788), p = e.i(418755), g = e.i(283591), b = e.i(680129), E = e.i(551880), _ = e.i(803433), v = e.i(337130), y = e.i(728591), x = e.i(344233), T = e.i(575084);
  e.i(828525);
  var O = e.i(896620), w = e.i(408122);
  e.i(261991);
  var C = e.i(469305), R = e.i(383540), I = e.i(68779), D = e.i(786928), A = e.i(261442);
  e.i(314572);
  var k = e.i(717834), S = e.i(331696), j = e.i(267904);
  let M = () => {
    let e2 = (0, p.t)(), t2 = (0, p.g)(S.T), r2 = (0, p.g)(S.Q), i2 = (0, p.g)(j.q);
    return { currentMediaDrawerSourceKey: t2, isQuickAction: r2, setMediaDrawerSourceKeyAction: (0, f.useCallback)((t3, r3 = false) => {
      e2((0, S.E)({ sourceKey: t3, overrideDefault: r3 }));
    }, [e2]), currentEditBackgroundDrawerSourceKey: i2, setBackgroundDrawerSourceKeyAction: (0, f.useCallback)((t3) => {
      e2((0, j.f)({ sourceKey: t3 }));
    }, [e2]) };
  };
  e.s(["x", 0, M, "C", 0, (e2) => {
    let t2 = (0, p.g)(E.vN);
    return (0, k.f)((r2) => {
      if (!t2) return;
      let i2 = e2();
      "number" == typeof i2 && (r2.chain().focus().selectNodeAtPos(i2, false).run(), setTimeout(() => {
        r2.view.focus();
      }));
    });
  }], 267971);
  let N = ({ onSelectImage: e2, isAccentImageDrawer: n2 = false, openEditBackgroundDrawer: o2, ...s2 }) => {
    let { setMediaDrawerSourceKeyAction: a2, setBackgroundDrawerSourceKeyAction: l2 } = M(), c2 = [{ id: "image.custom", label: (0, t.jsx)(m.O, { id: "6MxxvO" }), ariaLabel: w.X._({ id: "6MxxvO" }), icon: T.Iw, onClick: () => {
      e2?.(), a2(R.r.key, true), setTimeout(() => (0, D.X)(false), 0);
    } }, { id: "image.web", label: (0, t.jsx)(m.O, { id: "Of4gkp" }), ariaLabel: w.X._({ id: "Of4gkp" }), icon: T.CL, onClick: () => {
      e2?.(), a2(I.f.key, true), setTimeout(() => (0, D.X)(false), 0);
    } }, { id: "image.ai-generated", label: (0, t.jsx)(m.O, { id: "UQ4o1_" }), ariaLabel: w.X._({ id: "UQ4o1_" }), icon: T.XZ, onClick: () => {
      e2?.(), a2(C.z.key, true), setTimeout(() => (0, D.X)(false), 0);
    } }], d2 = [{ id: "image.custom", label: (0, t.jsx)(m.O, { id: "pDdFxL" }), ariaLabel: w.X._({ id: "6MxxvO" }), icon: T.Iw, onClick: () => {
      e2?.(), l2(R.r.key), setTimeout(() => o2?.(false), 0);
    } }, { id: "image.web", label: (0, t.jsx)(m.O, { id: "eFaih9" }), ariaLabel: w.X._({ id: "Of4gkp" }), icon: T.CL, onClick: () => {
      e2?.(), l2(I.f.key), setTimeout(() => o2?.(false), 0);
    } }, { id: "image.ai-generated", label: (0, t.jsx)(m.O, { id: "UQ4o1_" }), ariaLabel: w.X._({ id: "UQ4o1_" }), icon: T.XZ, onClick: () => {
      e2?.(), l2(C.z.key), setTimeout(() => o2?.(false), 0);
    } }];
    return (0, t.jsx)(r.f, { pos: "relative", zIndex: 100, ...s2, children: (0, t.jsx)(i.f, { marginBottom: "-8px", onClick: A.z, children: (n2 ? d2 : c2).map((e3, r2) => (0, t.jsx)(L, { ...e3 }, r2)) }) });
  }, L = (0, f.memo)(({ label: e2, ariaLabel: r2, icon: i2, id: n2, onClick: o2 }) => {
    let s2 = (0, g.N)();
    return (0, t.jsx)(O.f, { label: e2, placement: "top", closeOnClick: true, children: (0, t.jsx)(x.f, { icon: (0, t.jsx)(h.f, { icon: i2, size: "1x" }), "aria-label": r2, "data-testid": "quick-action", "data-test-media-source": n2, variant: "ghost", rounded: "md", onMouseDown: o2, width: "32px", height: "32px", color: s2 ? v.f.DARK_ICON_COLOR : v.f.LIGHT_ICON_COLOR, display: "flex", alignItems: "center", justifyContent: "center", p: 1, cursor: "pointer", _hover: "image.ai-generated" === n2 ? s2 ? { color: v.f.DARK_AI_BTN_HOVER_COLOR, bg: v.f.DARK_AI_BTN_HOVER_BG } : { color: v.f.LIGHT_AI_BTN_HOVER_COLOR, bg: v.f.LIGHT_AI_BTN_HOVER_BG } : s2 ? { color: v.f.DARK_BTN_HOVER_COLOR, bg: v.f.DARK_BTN_HOVER_BG } : { color: v.f.LIGHT_BTN_HOVER_COLOR, bg: v.f.LIGHT_BTN_HOVER_BG }, animation: "fadeIn", transition: "color 0.2s, background-color 0.2s" }) });
  });
  L.displayName = "QuickActionButton";
  let P = () => (0, t.jsx)(a.E, { size: "sm", variant: "subtle", colorScheme: "gray", pos: "absolute", top: 4, insetStart: 4, p: 1, children: (0, t.jsx)(s.f, { color: "gray.600", size: "xs" }) }), G = () => (0, t.jsx)(a.E, { size: "sm", variant: "subtle", colorScheme: "red", pos: "absolute", top: 4, insetStart: 4, children: (0, t.jsxs)(a.w, { children: [(0, t.jsx)(h.f, { icon: u.dk }), " ", (0, t.jsx)(m.O, { id: "rmh_nq" })] }) }), B = (0, f.memo)(({ children: e2, icon: s2 = d.t$, isLoading: a2 = false, isUploading: u2 = false, hasUploadError: m2 = false, isAccentImageDrawer: x2 = false, loadingProvider: T2, openEditBackgroundDrawer: O2, onSelectAndFocus: w2, defaultSource: C2, hasQuickActions: R2 = false, handleDoubleClick: I2, promptPreview: D2, estimatedTimeSeconds: A2, colorMode: k2 = "auto", ...S2 }) => {
    let [j2, M2] = (0, f.useState)(false), [L2, B2] = (0, f.useState)(0), H = (0, p.g)(E.vN), U = (0, g.N)(), F = "auto" === k2 ? U : "dark" === k2;
    return (0, f.useEffect)(() => {
      let e3;
      if (!A2) return;
      let t2 = Date.now(), r2 = 1e3 * A2, i2 = () => {
        let n2 = Math.min((Date.now() - t2) / r2, 1);
        B2(100 * (0, _.Z)(n2)), n2 < 1 && (e3 = requestAnimationFrame(i2));
      };
      return i2(), () => {
        cancelAnimationFrame(e3);
      };
    }, [A2]), (0, f.useEffect)(() => {
      C2 && false === (0, y.f)(C2) ? M2(false) : R2 && H ? M2(true) : M2(false);
    }, [C2, R2, H]), (0, t.jsxs)(i.f, { "data-testid": "media-placeholder", "data-test-media-source": C2, color: F ? v.f.DARK_COLOR : v.f.LIGHT_COLOR, align: "center", justify: "center", p: 3, bg: F ? v.f.DARK_BG : v.f.LIGHT_BG, className: "placeholder", "data-drag-handle": true, "data-export-as-image": true, position: "relative", cursor: "default", sx: { containerType: "size", "@container (width < 150px) or (height < 140px)": { ".quick-actions": { display: "none" }, ".ai-image-loading-spinner": { transform: "scale(0.5)" } } }, onDoubleClick: I2, transition: "background-color 0.2s", ...S2, children: [!a2 && (0, t.jsxs)(c.f, { pointerEvents: "none", children: [(0, t.jsx)(r.f, { color: F ? v.f.DARK_ICON_COLOR : v.f.LIGHT_ICON_COLOR, sx: { "@container (0px <= width <= 32px) or (height < 100px)": { fontSize: "sm" }, "@container (32px < width <= 80px)": { fontSize: "2xl" }, fontSize: "4xl" }, children: (0, t.jsx)(h.f, { icon: s2, fixedWidth: true }) }), j2 && (0, t.jsx)(n.f, { pointerEvents: "auto", className: "quick-actions", children: (0, t.jsx)(N, { onSelectImage: w2, isAccentImageDrawer: x2, openEditBackgroundDrawer: O2 }) })] }), a2 && (0, t.jsxs)(c.f, { w: "100%", spacing: "3em", children: [!A2 && (0, t.jsx)(b.f, { provider: T2 }), D2 && (0, t.jsx)(l.f, { fontSize: "1em", children: D2 }), A2 && (0, t.jsx)(r.f, { w: "100%", px: "2em", children: (0, t.jsx)(o.f, { value: L2, size: "sm", colorScheme: "blue", bg: F ? "gray.700" : "gray.200", borderRadius: "md" }) })] }), u2 && (0, t.jsx)(P, {}), m2 && (0, t.jsx)(G, {}), e2] });
  });
  B.displayName = "MediaPlaceholderImage", e.s(["l", 0, G, "a", 0, B, "A", 0, P, "D", 0, { minW: 16, minH: 16, bg: "gray.200" }], 697240);
}, 329860, (e) => {
  "use strict";
  var t = e.i(158417), r = e.i(357790), i = e.i(612099), n = e.i(386064), o = e.i(917067), s = e.i(160396), a = e.i(550963);
  let l = ["image", "graphic", "video", "embed", "mediaPlaceholder"], c = (e2) => l.includes(e2.name), d = (e2) => e2.href || e2.url || e2.sourceUrl || e2.embedUrl || void 0, u = (e2) => e2?.source === o.f.key, h = "unfetched", m = "complete";
  e.s(["W", 0, m, "u", 0, h, "C", 0, (e2, t2) => e2.clickBehavior ?? (t2 ? "newTab" : "expand"), "y", 0, () => n.f.key, "Z", 0, (e2) => e2 ?? "expand", "Q", 0, (e2) => e2.embed?.url ? e2.embed.url : "embedUrl" in e2 && e2.embedUrl ? e2.embedUrl : d(e2), "E", 0, d, "q", 0, (e2) => {
    let t2 = e2.attrs;
    return [t2.meta?.title, t2.meta?.site].filter(Boolean).join(" - ");
  }, "G", 0, (e2, t2) => {
    if (!e2 || e2.startsWith("data:")) return e2;
    try {
      let r2 = new URL(e2);
      return r2.searchParams.set("ctx", t2 || "inline-svg"), r2.toString();
    } catch (t3) {
      return console.error("[getSrcUrlForInlineSvg] Error with src url for inline SVG", t3), e2;
    }
  }, "d", 0, (e2) => e2?.source === i.f.key || u(e2) || e2?.source === n.f.key, "s", 0, (e2) => "video" === e2.type.name || "embed" === e2.type.name, "r", 0, (e2) => c(e2.type), "j", 0, c, "n", 0, u, "v", 0, (e2) => (0, s.X)(e2?.src || e2?.tempUrl) && ((0, a.W)(e2.source) || (0, t.G8)(e2) || (0, t.bQ)(e2)), "z", 0, (e2) => ((0, t.bQ)(e2) || (0, t.a8)(e2) || (0, t.Hj)(e2)) && !(0, s.w)(e2.src, e2.meta), "t", 0, (e2) => {
    let { width: t2, height: i2, resize: n2 } = e2.meta || {}, o2 = (0, r.calculateResizeToFitViewport)({ width: t2, height: i2, viewportHeight: window.innerHeight, currentResize: n2 });
    return o2 ? { ...e2, resize: o2 } : e2;
  }, "X", 0, (e2) => {
    switch (e2) {
      case h:
      case m:
        return e2;
      default:
        return m;
    }
  }]);
}, 550963, (e) => {
  "use strict";
  let t = { IMAGE_ICON: "image.icon", IMAGE_ICON_LIBRARY: "image.icon.library", IMAGE_PICTOGRAPHIC_ICON: "image.pictographic.icon" }, r = (e2) => !!e2 && (e2 === t.IMAGE_ICON || e2 === t.IMAGE_ICON_LIBRARY || e2 === t.IMAGE_PICTOGRAPHIC_ICON);
  e.s(["E", 0, t, "d", 0, r, "W", 0, (e2) => r(e2) && e2 !== t.IMAGE_ICON_LIBRARY]);
}]);
