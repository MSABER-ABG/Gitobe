"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[61721], { 1961: (t, e, n) => {
  n.d(e, { W: () => o });
  var r = "uppy-file-input", i = n(53239), s = n(9628);
  function o(t2) {
    var e2 = (0, s.v1)();
    return (0, i.useMemo)(function() {
      return (function(t3) {
        var e3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = function() {
          var t4 = document.getElementById(r);
          null == t4 || t4.click();
        }, i2 = function(e4) {
          var n3 = e4.target, r2 = Array.from(n3.files || []);
          r2.length && (t3.uppy.addFiles(r2.map(function(t4) {
            return { name: t4.name, type: t4.type, data: t4 };
          })), n3.value = "");
        };
        return { getInputProps: function() {
          var t4;
          return { id: r, type: "file", multiple: null == (t4 = e3.multiple) || t4, accept: e3.accept, onChange: i2 };
        }, getButtonProps: function() {
          return { type: "button", onClick: n2 };
        } };
      })(e2, t2);
    }, [e2, null == t2 ? void 0 : t2.accept, null == t2 ? void 0 : t2.multiple, t2]);
  }
}, 14866: (t, e, n) => {
  n.r(e), n.d(e, { Content: () => w, List: () => A, Root: () => E, Tabs: () => v, TabsContent: () => C, TabsList: () => M, TabsTrigger: () => S, Trigger: () => L, createTabsScope: () => f });
  var r = n(315), i = n(53239), s = n(91968), o = n(75397), a = n(27446), d = n(67885), l = n(97771), u = n(72449), h = n(99773), c = n(22413);
  let p = "Tabs", [m, f] = (0, o.A)(p, [a.RG]), g = (0, a.RG)(), [b, y] = m(p), v = (0, i.forwardRef)((t2, e2) => {
    let { __scopeTabs: n2, value: s2, onValueChange: o2, defaultValue: a2, orientation: d2 = "horizontal", dir: p2, activationMode: m2 = "automatic", ...f2 } = t2, g2 = (0, u.jH)(p2), [y2, v2] = (0, h.i)({ prop: s2, onChange: o2, defaultProp: a2 });
    return (0, i.createElement)(b, { scope: n2, baseId: (0, c.B)(), value: y2, onValueChange: v2, orientation: d2, dir: g2, activationMode: m2 }, (0, i.createElement)(l.sG.div, (0, r.A)({ dir: g2, "data-orientation": d2 }, f2, { ref: e2 })));
  }), M = (0, i.forwardRef)((t2, e2) => {
    let { __scopeTabs: n2, loop: s2 = true, ...o2 } = t2, d2 = y("TabsList", n2), u2 = g(n2);
    return (0, i.createElement)(a.bL, (0, r.A)({ asChild: true }, u2, { orientation: d2.orientation, dir: d2.dir, loop: s2 }), (0, i.createElement)(l.sG.div, (0, r.A)({ role: "tablist", "aria-orientation": d2.orientation }, o2, { ref: e2 })));
  }), S = (0, i.forwardRef)((t2, e2) => {
    let { __scopeTabs: n2, value: o2, disabled: d2 = false, ...u2 } = t2, h2 = y("TabsTrigger", n2), c2 = g(n2), p2 = k(h2.baseId, o2), m2 = T(h2.baseId, o2), f2 = o2 === h2.value;
    return (0, i.createElement)(a.q7, (0, r.A)({ asChild: true }, c2, { focusable: !d2, active: f2 }), (0, i.createElement)(l.sG.button, (0, r.A)({ type: "button", role: "tab", "aria-selected": f2, "aria-controls": m2, "data-state": f2 ? "active" : "inactive", "data-disabled": d2 ? "" : void 0, disabled: d2, id: p2 }, u2, { ref: e2, onMouseDown: (0, s.m)(t2.onMouseDown, (t3) => {
      d2 || 0 !== t3.button || false !== t3.ctrlKey ? t3.preventDefault() : h2.onValueChange(o2);
    }), onKeyDown: (0, s.m)(t2.onKeyDown, (t3) => {
      [" ", "Enter"].includes(t3.key) && h2.onValueChange(o2);
    }), onFocus: (0, s.m)(t2.onFocus, () => {
      let t3 = "manual" !== h2.activationMode;
      f2 || d2 || !t3 || h2.onValueChange(o2);
    }) })));
  }), C = (0, i.forwardRef)((t2, e2) => {
    let { __scopeTabs: n2, value: s2, forceMount: o2, children: a2, ...u2 } = t2, h2 = y("TabsContent", n2), c2 = k(h2.baseId, s2), p2 = T(h2.baseId, s2), m2 = s2 === h2.value, f2 = (0, i.useRef)(m2);
    return (0, i.useEffect)(() => {
      let t3 = requestAnimationFrame(() => f2.current = false);
      return () => cancelAnimationFrame(t3);
    }, []), (0, i.createElement)(d.C, { present: o2 || m2 }, ({ present: n3 }) => (0, i.createElement)(l.sG.div, (0, r.A)({ "data-state": m2 ? "active" : "inactive", "data-orientation": h2.orientation, role: "tabpanel", "aria-labelledby": c2, hidden: !n3, id: p2, tabIndex: 0 }, u2, { ref: e2, style: { ...t2.style, animationDuration: f2.current ? "0s" : void 0 } }), n3 && a2));
  });
  function k(t2, e2) {
    return `${t2}-trigger-${e2}`;
  }
  function T(t2, e2) {
    return `${t2}-content-${e2}`;
  }
  let E = v, A = M, L = S, w = C;
}, 23428: (t, e, n) => {
  n.d(e, { Ay: () => o });
  var r = n(53110);
  let i = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))$/, s = /(?:^|\s)(==(?!\s+==)((?:[^=]+))==(?!\s+==))/g, o = r.CU.create({ name: "highlight", addOptions: () => ({ multicolor: false, HTMLAttributes: {} }), addAttributes() {
    return this.options.multicolor ? { color: { default: null, parseHTML: (t2) => t2.getAttribute("data-color") || t2.style.backgroundColor, renderHTML: (t2) => t2.color ? { "data-color": t2.color, style: `background-color: ${t2.color}; color: inherit` } : {} } } : {};
  }, parseHTML: () => [{ tag: "mark" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["mark", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setHighlight: (t2) => ({ commands: e2 }) => e2.setMark(this.name, t2), toggleHighlight: (t2) => ({ commands: e2 }) => e2.toggleMark(this.name, t2), unsetHighlight: () => ({ commands: t2 }) => t2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-h": () => this.editor.commands.toggleHighlight() };
  }, addInputRules() {
    return [(0, r.OX)({ find: i, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: s, type: this.type })];
  } });
}, 29591: (t, e, n) => {
  n.d(e, { $Z: () => f, $p: () => w, VR: () => O, gu: () => x, hG: () => E });
  var r, i, s = n(53239), o = n(37034), a = n(53110), d = { exports: {} }, l = {};
  d.exports = (function() {
    if (r) return l;
    r = 1;
    var t2 = "function" == typeof Object.is ? Object.is : function(t3, e3) {
      return t3 === e3 && (0 !== t3 || 1 / t3 == 1 / e3) || t3 != t3 && e3 != e3;
    }, e2 = s.useState, n2 = s.useEffect, i2 = s.useLayoutEffect, o2 = s.useDebugValue;
    function a2(e3) {
      var n3 = e3.getSnapshot;
      e3 = e3.value;
      try {
        var r2 = n3();
        return !t2(e3, r2);
      } catch (t3) {
        return true;
      }
    }
    var d2 = "undefined" == typeof window || void 0 === window.document || void 0 === window.document.createElement ? function(t3, e3) {
      return e3();
    } : function(t3, r2) {
      var s2 = r2(), d3 = e2({ inst: { value: s2, getSnapshot: r2 } }), l2 = d3[0].inst, u2 = d3[1];
      return i2(function() {
        l2.value = s2, l2.getSnapshot = r2, a2(l2) && u2({ inst: l2 });
      }, [t3, s2, r2]), n2(function() {
        return a2(l2) && u2({ inst: l2 }), t3(function() {
          a2(l2) && u2({ inst: l2 });
        });
      }, [t3]), o2(s2), s2;
    };
    return l.useSyncExternalStore = void 0 !== s.useSyncExternalStore ? s.useSyncExternalStore : d2, l;
  })();
  var u = d.exports;
  let h = (...t2) => (e2) => {
    t2.forEach((t3) => {
      "function" == typeof t3 ? t3(e2) : t3 && (t3.current = e2);
    });
  }, c = ({ contentComponent: t2 }) => {
    let e2 = u.useSyncExternalStore(t2.subscribe, t2.getSnapshot, t2.getServerSnapshot);
    return s.createElement(s.Fragment, null, Object.values(e2));
  };
  class p extends s.Component {
    constructor(t2) {
      var e2;
      super(t2), this.editorContentRef = s.createRef(), this.initialized = false, this.state = { hasContentComponentInitialized: !!(null == (e2 = t2.editor) ? void 0 : e2.contentComponent) };
    }
    componentDidMount() {
      this.init();
    }
    componentDidUpdate() {
      this.init();
    }
    init() {
      let t2 = this.props.editor;
      if (t2 && !t2.isDestroyed && t2.options.element) {
        if (t2.contentComponent) return;
        let e2 = this.editorContentRef.current;
        e2.append(...t2.options.element.childNodes), t2.setOptions({ element: e2 }), t2.contentComponent = /* @__PURE__ */ (function() {
          let t3 = /* @__PURE__ */ new Set(), e3 = {};
          return { subscribe: (e4) => (t3.add(e4), () => {
            t3.delete(e4);
          }), getSnapshot: () => e3, getServerSnapshot: () => e3, setRenderer(n2, r2) {
            e3 = { ...e3, [n2]: o.createPortal(r2.reactElement, r2.element, n2) }, t3.forEach((t4) => t4());
          }, removeRenderer(n2) {
            let r2 = { ...e3 };
            delete r2[n2], e3 = r2, t3.forEach((t4) => t4());
          } };
        })(), this.state.hasContentComponentInitialized || (this.unsubscribeToContentComponent = t2.contentComponent.subscribe(() => {
          this.setState((t3) => t3.hasContentComponentInitialized ? t3 : { hasContentComponentInitialized: true }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent();
        })), t2.createNodeViews(), this.initialized = true;
      }
    }
    componentWillUnmount() {
      let t2 = this.props.editor;
      if (!t2 || (this.initialized = false, t2.isDestroyed || t2.view.setProps({ nodeViews: {} }), this.unsubscribeToContentComponent && this.unsubscribeToContentComponent(), t2.contentComponent = null, !t2.options.element.firstChild)) return;
      let e2 = document.createElement("div");
      e2.append(...t2.options.element.childNodes), t2.setOptions({ element: e2 });
    }
    render() {
      let { editor: t2, innerRef: e2, ...n2 } = this.props;
      return s.createElement(s.Fragment, null, s.createElement("div", { ref: h(e2, this.editorContentRef), ...n2 }), (null == t2 ? void 0 : t2.contentComponent) && s.createElement(c, { contentComponent: t2.contentComponent }));
    }
  }
  let m = (0, s.forwardRef)((t2, e2) => {
    let n2 = s.useMemo(() => Math.floor(4294967295 * Math.random()).toString(), [t2.editor]);
    return s.createElement(p, { key: n2, innerRef: e2, ...t2 });
  }), f = s.memo(m);
  var g = (function(t2) {
    return t2 && t2.__esModule && Object.prototype.hasOwnProperty.call(t2, "default") ? t2.default : t2;
  })(function t2(e2, n2) {
    if (e2 === n2) return true;
    if (e2 && n2 && "object" == typeof e2 && "object" == typeof n2) {
      if (e2.constructor !== n2.constructor) return false;
      if (Array.isArray(e2)) {
        if ((r2 = e2.length) != n2.length) return false;
        for (i2 = r2; 0 != i2--; ) if (!t2(e2[i2], n2[i2])) return false;
        return true;
      }
      if (e2 instanceof Map && n2 instanceof Map) {
        if (e2.size !== n2.size) return false;
        for (i2 of e2.entries()) if (!n2.has(i2[0])) return false;
        for (i2 of e2.entries()) if (!t2(i2[1], n2.get(i2[0]))) return false;
        return true;
      }
      if (e2 instanceof Set && n2 instanceof Set) {
        if (e2.size !== n2.size) return false;
        for (i2 of e2.entries()) if (!n2.has(i2[0])) return false;
        return true;
      }
      if (ArrayBuffer.isView(e2) && ArrayBuffer.isView(n2)) {
        if ((r2 = e2.length) != n2.length) return false;
        for (i2 = r2; 0 != i2--; ) if (e2[i2] !== n2[i2]) return false;
        return true;
      }
      if (e2.constructor === RegExp) return e2.source === n2.source && e2.flags === n2.flags;
      if (e2.valueOf !== Object.prototype.valueOf) return e2.valueOf() === n2.valueOf();
      if (e2.toString !== Object.prototype.toString) return e2.toString() === n2.toString();
      if ((r2 = (s2 = Object.keys(e2)).length) !== Object.keys(n2).length) return false;
      for (i2 = r2; 0 != i2--; ) if (!Object.prototype.hasOwnProperty.call(n2, s2[i2])) return false;
      for (i2 = r2; 0 != i2--; ) {
        var r2, i2, s2, o2 = s2[i2];
        if (("_owner" !== o2 || !e2.$$typeof) && !t2(e2[o2], n2[o2])) return false;
      }
      return true;
    }
    return e2 != e2 && n2 != n2;
  }), b = { exports: {} }, y = {};
  b.exports = (function() {
    if (i) return y;
    i = 1;
    var t2 = "function" == typeof Object.is ? Object.is : function(t3, e3) {
      return t3 === e3 && (0 !== t3 || 1 / t3 == 1 / e3) || t3 != t3 && e3 != e3;
    }, e2 = u.useSyncExternalStore, n2 = s.useRef, r2 = s.useEffect, o2 = s.useMemo, a2 = s.useDebugValue;
    return y.useSyncExternalStoreWithSelector = function(i2, s2, d2, l2, u2) {
      var h2 = n2(null);
      if (null === h2.current) {
        var c2 = { hasValue: false, value: null };
        h2.current = c2;
      } else c2 = h2.current;
      var p2 = e2(i2, (h2 = o2(function() {
        function e3(e4) {
          if (!i3) {
            if (i3 = true, n3 = e4, e4 = l2(e4), void 0 !== u2 && c2.hasValue) {
              var s3 = c2.value;
              if (u2(s3, e4)) return r3 = s3;
            }
            return r3 = e4;
          }
          if (s3 = r3, t2(n3, e4)) return s3;
          var o4 = l2(e4);
          return void 0 !== u2 && u2(s3, o4) ? s3 : (n3 = e4, r3 = o4);
        }
        var n3, r3, i3 = false, o3 = void 0 === d2 ? null : d2;
        return [function() {
          return e3(s2());
        }, null === o3 ? void 0 : function() {
          return e3(o3());
        }];
      }, [s2, d2, l2, u2]))[0], h2[1]);
      return r2(function() {
        c2.hasValue = true, c2.value = p2;
      }, [p2]), a2(p2), p2;
    }, y;
  })();
  var v = b.exports;
  let M = "undefined" != typeof window ? s.useLayoutEffect : s.useEffect;
  class S {
    constructor(t2) {
      this.transactionNumber = 0, this.lastTransactionNumber = 0, this.subscribers = /* @__PURE__ */ new Set(), this.editor = t2, this.lastSnapshot = { editor: t2, transactionNumber: 0 }, this.getSnapshot = this.getSnapshot.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.watch = this.watch.bind(this), this.subscribe = this.subscribe.bind(this);
    }
    getSnapshot() {
      return this.transactionNumber === this.lastTransactionNumber || (this.lastTransactionNumber = this.transactionNumber, this.lastSnapshot = { editor: this.editor, transactionNumber: this.transactionNumber }), this.lastSnapshot;
    }
    getServerSnapshot() {
      return { editor: null, transactionNumber: 0 };
    }
    subscribe(t2) {
      return this.subscribers.add(t2), () => {
        this.subscribers.delete(t2);
      };
    }
    watch(t2) {
      if (this.editor = t2, this.editor) {
        let t3 = () => {
          this.transactionNumber += 1, this.subscribers.forEach((t4) => t4());
        }, e2 = this.editor;
        return e2.on("transaction", t3), () => {
          e2.off("transaction", t3);
        };
      }
    }
  }
  let C = "undefined" == typeof window, k = C || !!("undefined" != typeof window && window.next);
  class T {
    constructor(t2) {
      this.editor = null, this.subscriptions = /* @__PURE__ */ new Set(), this.isComponentMounted = false, this.previousDeps = null, this.instanceId = "", this.options = t2, this.subscriptions = /* @__PURE__ */ new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
    }
    setEditor(t2) {
      this.editor = t2, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach((t3) => t3());
    }
    getInitialEditor() {
      return void 0 === this.options.current.immediatelyRender ? C || k ? null : this.createEditor() : (this.options.current.immediatelyRender, this.options.current.immediatelyRender ? this.createEditor() : null);
    }
    createEditor() {
      let t2 = { ...this.options.current, onBeforeCreate: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onBeforeCreate) ? void 0 : n2.call(e2, ...t3);
      }, onBlur: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onBlur) ? void 0 : n2.call(e2, ...t3);
      }, onCreate: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onCreate) ? void 0 : n2.call(e2, ...t3);
      }, onDestroy: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onDestroy) ? void 0 : n2.call(e2, ...t3);
      }, onFocus: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onFocus) ? void 0 : n2.call(e2, ...t3);
      }, onSelectionUpdate: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onSelectionUpdate) ? void 0 : n2.call(e2, ...t3);
      }, onTransaction: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onTransaction) ? void 0 : n2.call(e2, ...t3);
      }, onUpdate: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onUpdate) ? void 0 : n2.call(e2, ...t3);
      }, onContentError: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onContentError) ? void 0 : n2.call(e2, ...t3);
      }, onDrop: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onDrop) ? void 0 : n2.call(e2, ...t3);
      }, onPaste: (...t3) => {
        var e2, n2;
        return null == (n2 = (e2 = this.options.current).onPaste) ? void 0 : n2.call(e2, ...t3);
      } };
      return new a.KE(t2);
    }
    getEditor() {
      return this.editor;
    }
    getServerSnapshot() {
      return null;
    }
    subscribe(t2) {
      return this.subscriptions.add(t2), () => {
        this.subscriptions.delete(t2);
      };
    }
    static compareOptions(t2, e2) {
      return Object.keys(t2).every((n2) => !!["onCreate", "onBeforeCreate", "onDestroy", "onUpdate", "onTransaction", "onFocus", "onBlur", "onSelectionUpdate", "onContentError", "onDrop", "onPaste"].includes(n2) || ("extensions" === n2 && t2.extensions && e2.extensions ? t2.extensions.length === e2.extensions.length && t2.extensions.every((t3, n3) => {
        var r2;
        return t3 === (null == (r2 = e2.extensions) ? void 0 : r2[n3]);
      }) : t2[n2] === e2[n2]));
    }
    onRender(t2) {
      return () => (this.isComponentMounted = true, clearTimeout(this.scheduledDestructionTimeout), this.editor && !this.editor.isDestroyed && 0 === t2.length ? T.compareOptions(this.options.current, this.editor.options) || this.editor.setOptions({ ...this.options.current, editable: this.editor.isEditable }) : this.refreshEditorInstance(t2), () => {
        this.isComponentMounted = false, this.scheduleDestroy();
      });
    }
    refreshEditorInstance(t2) {
      if (this.editor && !this.editor.isDestroyed) {
        if (null === this.previousDeps) {
          this.previousDeps = t2;
          return;
        }
        if (this.previousDeps.length === t2.length && this.previousDeps.every((e2, n2) => e2 === t2[n2])) return;
      }
      this.editor && !this.editor.isDestroyed && this.editor.destroy(), this.setEditor(this.createEditor()), this.previousDeps = t2;
    }
    scheduleDestroy() {
      let t2 = this.instanceId, e2 = this.editor;
      this.scheduledDestructionTimeout = setTimeout(() => {
        if (this.isComponentMounted && this.instanceId === t2) {
          e2 && e2.setOptions(this.options.current);
          return;
        }
        e2 && !e2.isDestroyed && (e2.destroy(), this.instanceId === t2 && this.setEditor(null));
      }, 1);
    }
  }
  function E(t2 = {}, e2 = []) {
    let n2 = (0, s.useRef)(t2);
    n2.current = t2;
    let [r2] = (0, s.useState)(() => new T(n2)), i2 = u.useSyncExternalStore(r2.subscribe, r2.getEditor, r2.getServerSnapshot);
    return (0, s.useDebugValue)(i2), (0, s.useEffect)(r2.onRender(e2)), !(function(t3) {
      var e3;
      let [n3] = (0, s.useState)(() => new S(t3.editor)), r3 = v.useSyncExternalStoreWithSelector(n3.subscribe, n3.getSnapshot, n3.getServerSnapshot, t3.selector, null != (e3 = t3.equalityFn) ? e3 : g);
      M(() => n3.watch(t3.editor), [t3.editor, n3]), (0, s.useDebugValue)(r3);
    })({ editor: i2, selector: ({ transactionNumber: e3 }) => false === t2.shouldRerenderOnTransaction ? null : t2.immediatelyRender && 0 === e3 ? 0 : e3 + 1 }), i2;
  }
  let A = ((0, s.createContext)({ editor: null }).Consumer, (0, s.createContext)({ onDragStart: void 0 })), L = () => (0, s.useContext)(A), w = (t2) => {
    let e2 = t2.as || "div", { nodeViewContentRef: n2 } = L();
    return s.createElement(e2, { ...t2, ref: n2, "data-node-view-content": "", style: { whiteSpace: "pre-wrap", ...t2.style } });
  }, O = s.forwardRef((t2, e2) => {
    let { onDragStart: n2 } = L(), r2 = t2.as || "div";
    return s.createElement(r2, { ...t2, ref: e2, "data-node-view-wrapper": "", onDragStart: n2, style: { whiteSpace: "normal", ...t2.style } });
  });
  class H {
    constructor(t2, { editor: e2, props: n2 = {}, as: r2 = "div", className: i2 = "" }) {
      this.ref = null, this.id = Math.floor(4294967295 * Math.random()).toString(), this.component = t2, this.editor = e2, this.props = n2, this.element = document.createElement(r2), this.element.classList.add("react-renderer"), i2 && this.element.classList.add(...i2.split(" ")), this.editor.isInitialized ? (0, o.flushSync)(() => {
        this.render();
      }) : this.render();
    }
    render() {
      var t2, e2;
      let n2 = this.component, r2 = this.props, i2 = this.editor;
      ("function" == typeof n2 && n2.prototype && n2.prototype.isReactComponent || "object" == typeof n2 && (null == (e2 = n2.$$typeof) ? void 0 : e2.toString()) === "Symbol(react.forward_ref)") && (r2.ref = (t3) => {
        this.ref = t3;
      }), this.reactElement = s.createElement(n2, { ...r2 }), null == (t2 = null == i2 ? void 0 : i2.contentComponent) || t2.setRenderer(this.id, this);
    }
    updateProps(t2 = {}) {
      this.props = { ...this.props, ...t2 }, this.render();
    }
    destroy() {
      var t2;
      let e2 = this.editor;
      null == (t2 = null == e2 ? void 0 : e2.contentComponent) || t2.removeRenderer(this.id);
    }
    updateAttributes(t2) {
      Object.keys(t2).forEach((e2) => {
        this.element.setAttribute(e2, t2[e2]);
      });
    }
  }
  class D extends a.Yv {
    mount() {
      let t2 = { editor: this.editor, node: this.node, decorations: this.decorations, innerDecorations: this.innerDecorations, view: this.view, selected: false, extension: this.extension, HTMLAttributes: this.HTMLAttributes, getPos: () => this.getPos(), updateAttributes: (t3 = {}) => this.updateAttributes(t3), deleteNode: () => this.deleteNode() };
      if (!this.component.displayName) {
        let t3;
        this.component.displayName = (t3 = this.extension.name).charAt(0).toUpperCase() + t3.substring(1);
      }
      let e2 = { onDragStart: this.onDragStart.bind(this), nodeViewContentRef: (t3) => {
        t3 && this.contentDOMElement && t3.firstChild !== this.contentDOMElement && t3.appendChild(this.contentDOMElement);
      } }, n2 = this.component, r2 = s.memo((t3) => s.createElement(A.Provider, { value: e2 }, s.createElement(n2, t3)));
      r2.displayName = "ReactNodeView", this.node.isLeaf ? this.contentDOMElement = null : this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement && (this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.style.whiteSpace = "inherit");
      let i2 = this.node.isInline ? "span" : "div";
      this.options.as && (i2 = this.options.as);
      let { className: o2 = "" } = this.options;
      this.handleSelectionUpdate = this.handleSelectionUpdate.bind(this), this.renderer = new H(r2, { editor: this.editor, props: t2, as: i2, className: `node-${this.node.type.name} ${o2}`.trim() }), this.editor.on("selectionUpdate", this.handleSelectionUpdate), this.updateElementAttributes();
    }
    get dom() {
      var t2;
      if (this.renderer.element.firstElementChild && !(null == (t2 = this.renderer.element.firstElementChild) ? void 0 : t2.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
      return this.renderer.element;
    }
    get contentDOM() {
      return this.node.isLeaf ? null : this.contentDOMElement;
    }
    handleSelectionUpdate() {
      let { from: t2, to: e2 } = this.editor.state.selection, n2 = this.getPos();
      if ("number" == typeof n2) if (t2 <= n2 && e2 >= n2 + this.node.nodeSize) {
        if (this.renderer.props.selected) return;
        this.selectNode();
      } else {
        if (!this.renderer.props.selected) return;
        this.deselectNode();
      }
    }
    update(t2, e2, n2) {
      let r2 = (t3) => {
        this.renderer.updateProps(t3), "function" == typeof this.options.attrs && this.updateElementAttributes();
      };
      if (t2.type !== this.node.type) return false;
      if ("function" == typeof this.options.update) {
        let i2 = this.node, s2 = this.decorations, o2 = this.innerDecorations;
        return this.node = t2, this.decorations = e2, this.innerDecorations = n2, this.options.update({ oldNode: i2, oldDecorations: s2, newNode: t2, newDecorations: e2, oldInnerDecorations: o2, innerDecorations: n2, updateProps: () => r2({ node: t2, decorations: e2, innerDecorations: n2 }) });
      }
      return t2 === this.node && this.decorations === e2 && this.innerDecorations === n2 || (this.node = t2, this.decorations = e2, this.innerDecorations = n2, r2({ node: t2, decorations: e2, innerDecorations: n2 }), true);
    }
    selectNode() {
      this.renderer.updateProps({ selected: true }), this.renderer.element.classList.add("ProseMirror-selectednode");
    }
    deselectNode() {
      this.renderer.updateProps({ selected: false }), this.renderer.element.classList.remove("ProseMirror-selectednode");
    }
    destroy() {
      this.renderer.destroy(), this.editor.off("selectionUpdate", this.handleSelectionUpdate), this.contentDOMElement = null;
    }
    updateElementAttributes() {
      if (this.options.attrs) {
        let t2 = {};
        if ("function" == typeof this.options.attrs) {
          let e2 = this.editor.extensionManager.attributes, n2 = (0, a.zU)(this.node, e2);
          t2 = this.options.attrs({ node: this.node, HTMLAttributes: n2 });
        } else t2 = this.options.attrs;
        this.renderer.updateAttributes(t2);
      }
    }
  }
  function x(t2, e2) {
    return (n2) => n2.editor.contentComponent ? new D(t2, n2, e2) : {};
  }
}, 30918: (t, e, n) => {
  n.d(e, { A: () => s });
  var r = n(53239), i = n(76890);
  function s(t2, e2) {
    var n2 = (0, r.useMemo)(function() {
      return t2.store.subscribe.bind(t2.store);
    }, [t2.store]), s2 = (0, r.useCallback)(function() {
      return t2.store.getState();
    }, [t2.store]);
    return (0, i.useSyncExternalStoreWithSelector)(n2, s2, s2, e2);
  }
}, 55562: (t, e, n) => {
  var r = n(53239), i = "function" == typeof Object.is ? Object.is : function(t2, e2) {
    return t2 === e2 && (0 !== t2 || 1 / t2 == 1 / e2) || t2 != t2 && e2 != e2;
  }, s = r.useSyncExternalStore, o = r.useRef, a = r.useEffect, d = r.useMemo, l = r.useDebugValue;
  e.useSyncExternalStoreWithSelector = function(t2, e2, n2, r2, u) {
    var h = o(null);
    if (null === h.current) {
      var c = { hasValue: false, value: null };
      h.current = c;
    } else c = h.current;
    var p = s(t2, (h = d(function() {
      function t3(t4) {
        if (!a2) {
          if (a2 = true, s2 = t4, t4 = r2(t4), void 0 !== u && c.hasValue) {
            var e3 = c.value;
            if (u(e3, t4)) return o2 = e3;
          }
          return o2 = t4;
        }
        if (e3 = o2, i(s2, t4)) return e3;
        var n3 = r2(t4);
        return void 0 !== u && u(e3, n3) ? (s2 = t4, e3) : (s2 = t4, o2 = n3);
      }
      var s2, o2, a2 = false, d2 = void 0 === n2 ? null : n2;
      return [function() {
        return t3(e2());
      }, null === d2 ? void 0 : function() {
        return t3(d2());
      }];
    }, [e2, n2, r2, u]))[0], h[1]);
    return a(function() {
      c.hasValue = true, c.value = p;
    }, [p]), l(p), p;
  };
}, 76890: (t, e, n) => {
  t.exports = n(55562);
}, 87355: (t, e, n) => {
  n.d(e, { A: () => W });
  var r = n(53110);
  let i = /^\s*>\s$/, s = r.bP.create({ name: "blockquote", addOptions: () => ({ HTMLAttributes: {} }), content: "block+", group: "block", defining: true, parseHTML: () => [{ tag: "blockquote" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["blockquote", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setBlockquote: () => ({ commands: t2 }) => t2.wrapIn(this.name), toggleBlockquote: () => ({ commands: t2 }) => t2.toggleWrap(this.name), unsetBlockquote: () => ({ commands: t2 }) => t2.lift(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-b": () => this.editor.commands.toggleBlockquote() };
  }, addInputRules() {
    return [(0, r.tG)({ find: i, type: this.type })];
  } }), o = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, a = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, d = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, l = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, u = r.CU.create({ name: "bold", addOptions: () => ({ HTMLAttributes: {} }), parseHTML() {
    return [{ tag: "strong" }, { tag: "b", getAttrs: (t2) => "normal" !== t2.style.fontWeight && null }, { style: "font-weight=400", clearMark: (t2) => t2.type.name === this.name }, { style: "font-weight", getAttrs: (t2) => /^(bold(er)?|[5-9]\d{2,})$/.test(t2) && null }];
  }, renderHTML({ HTMLAttributes: t2 }) {
    return ["strong", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setBold: () => ({ commands: t2 }) => t2.setMark(this.name), toggleBold: () => ({ commands: t2 }) => t2.toggleMark(this.name), unsetBold: () => ({ commands: t2 }) => t2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-b": () => this.editor.commands.toggleBold(), "Mod-B": () => this.editor.commands.toggleBold() };
  }, addInputRules() {
    return [(0, r.OX)({ find: o, type: this.type }), (0, r.OX)({ find: d, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: a, type: this.type }), (0, r.Zc)({ find: l, type: this.type })];
  } }), h = "textStyle", c = /^\s*([-+*])\s$/, p = r.bP.create({ name: "bulletList", addOptions: () => ({ itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: false, keepAttributes: false }), group: "block list", content() {
    return `${this.options.itemTypeName}+`;
  }, parseHTML: () => [{ tag: "ul" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["ul", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { toggleBulletList: () => ({ commands: t2, chain: e2 }) => this.options.keepAttributes ? e2().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes("listItem", this.editor.getAttributes(h)).run() : t2.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
  }, addInputRules() {
    let t2 = (0, r.tG)({ find: c, type: this.type });
    return (this.options.keepMarks || this.options.keepAttributes) && (t2 = (0, r.tG)({ find: c, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: () => this.editor.getAttributes(h), editor: this.editor })), [t2];
  } }), m = /(^|[^`])`([^`]+)`(?!`)/, f = /(^|[^`])`([^`]+)`(?!`)/g, g = r.CU.create({ name: "code", addOptions: () => ({ HTMLAttributes: {} }), excludes: "_", code: true, exitable: true, parseHTML: () => [{ tag: "code" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["code", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setCode: () => ({ commands: t2 }) => t2.setMark(this.name), toggleCode: () => ({ commands: t2 }) => t2.toggleMark(this.name), unsetCode: () => ({ commands: t2 }) => t2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-e": () => this.editor.commands.toggleCode() };
  }, addInputRules() {
    return [(0, r.OX)({ find: m, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: f, type: this.type })];
  } });
  var b = n(30131);
  let y = /^```([a-z]+)?[\s\n]$/, v = /^~~~([a-z]+)?[\s\n]$/, M = r.bP.create({ name: "codeBlock", addOptions: () => ({ languageClassPrefix: "language-", exitOnTripleEnter: true, exitOnArrowDown: true, defaultLanguage: null, HTMLAttributes: {} }), content: "text*", marks: "", group: "block", code: true, defining: true, addAttributes() {
    return { language: { default: this.options.defaultLanguage, parseHTML: (t2) => {
      var e2;
      let { languageClassPrefix: n2 } = this.options, r2 = [...(null == (e2 = t2.firstElementChild) ? void 0 : e2.classList) || []].filter((t3) => t3.startsWith(n2)).map((t3) => t3.replace(n2, ""))[0];
      return r2 || null;
    }, rendered: false } };
  }, parseHTML: () => [{ tag: "pre", preserveWhitespace: "full" }], renderHTML({ node: t2, HTMLAttributes: e2 }) {
    return ["pre", (0, r.KV)(this.options.HTMLAttributes, e2), ["code", { class: t2.attrs.language ? this.options.languageClassPrefix + t2.attrs.language : null }, 0]];
  }, addCommands() {
    return { setCodeBlock: (t2) => ({ commands: e2 }) => e2.setNode(this.name, t2), toggleCodeBlock: (t2) => ({ commands: e2 }) => e2.toggleNode(this.name, "paragraph", t2) };
  }, addKeyboardShortcuts() {
    return { "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(), Backspace: () => {
      let { empty: t2, $anchor: e2 } = this.editor.state.selection, n2 = 1 === e2.pos;
      return !!t2 && e2.parent.type.name === this.name && (!!n2 || !e2.parent.textContent.length) && this.editor.commands.clearNodes();
    }, Enter: ({ editor: t2 }) => {
      if (!this.options.exitOnTripleEnter) return false;
      let { state: e2 } = t2, { selection: n2 } = e2, { $from: r2, empty: i2 } = n2;
      if (!i2 || r2.parent.type !== this.type) return false;
      let s2 = r2.parentOffset === r2.parent.nodeSize - 2, o2 = r2.parent.textContent.endsWith("\n\n");
      return !!s2 && !!o2 && t2.chain().command(({ tr: t3 }) => (t3.delete(r2.pos - 2, r2.pos), true)).exitCode().run();
    }, ArrowDown: ({ editor: t2 }) => {
      if (!this.options.exitOnArrowDown) return false;
      let { state: e2 } = t2, { selection: n2, doc: r2 } = e2, { $from: i2, empty: s2 } = n2;
      if (!s2 || i2.parent.type !== this.type || i2.parentOffset !== i2.parent.nodeSize - 2) return false;
      let o2 = i2.after();
      return void 0 !== o2 && (r2.nodeAt(o2) ? t2.commands.command(({ tr: t3 }) => (t3.setSelection(b.LN.near(r2.resolve(o2))), true)) : t2.commands.exitCode());
    } };
  }, addInputRules() {
    return [(0, r.JJ)({ find: y, type: this.type, getAttributes: (t2) => ({ language: t2[1] }) }), (0, r.JJ)({ find: v, type: this.type, getAttributes: (t2) => ({ language: t2[1] }) })];
  }, addProseMirrorPlugins() {
    return [new b.k_({ key: new b.hs("codeBlockVSCodeHandler"), props: { handlePaste: (t2, e2) => {
      if (!e2.clipboardData || this.editor.isActive(this.type.name)) return false;
      let n2 = e2.clipboardData.getData("text/plain"), r2 = e2.clipboardData.getData("vscode-editor-data"), i2 = r2 ? JSON.parse(r2) : void 0, s2 = null == i2 ? void 0 : i2.mode;
      if (!n2 || !s2) return false;
      let { tr: o2, schema: a2 } = t2.state, d2 = a2.text(n2.replace(/\r\n?/g, "\n"));
      return o2.replaceSelectionWith(this.type.create({ language: s2 }, d2)), o2.selection.$from.parent.type !== this.type && o2.setSelection(b.U3.near(o2.doc.resolve(Math.max(0, o2.selection.from - 2)))), o2.setMeta("paste", true), t2.dispatch(o2), true;
    } } })];
  } }), S = r.bP.create({ name: "doc", topNode: true, content: "block+" });
  var C = n(63165);
  let k = r.YY.create({ name: "dropCursor", addOptions: () => ({ color: "currentColor", width: 1, class: void 0 }), addProseMirrorPlugins() {
    return [(0, C.A)(this.options)];
  } });
  var T = n(27);
  let E = r.YY.create({ name: "gapCursor", addProseMirrorPlugins: () => [(0, T.z)()], extendNodeSchema(t2) {
    var e2;
    let n2 = { name: t2.name, options: t2.options, storage: t2.storage };
    return { allowGapCursor: null != (e2 = (0, r.gk)((0, r.iI)(t2, "allowGapCursor", n2))) ? e2 : null };
  } }), A = r.bP.create({ name: "hardBreak", addOptions: () => ({ keepMarks: true, HTMLAttributes: {} }), inline: true, group: "inline", selectable: false, linebreakReplacement: true, parseHTML: () => [{ tag: "br" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["br", (0, r.KV)(this.options.HTMLAttributes, t2)];
  }, renderText: () => "\n", addCommands() {
    return { setHardBreak: () => ({ commands: t2, chain: e2, state: n2, editor: r2 }) => t2.first([() => t2.exitCode(), () => t2.command(() => {
      let { selection: t3, storedMarks: i2 } = n2;
      if (t3.$from.parent.type.spec.isolating) return false;
      let { keepMarks: s2 } = this.options, { splittableMarks: o2 } = r2.extensionManager, a2 = i2 || t3.$to.parentOffset && t3.$from.marks();
      return e2().insertContent({ type: this.name }).command(({ tr: t4, dispatch: e3 }) => {
        if (e3 && a2 && s2) {
          let e4 = a2.filter((t5) => o2.includes(t5.type.name));
          t4.ensureMarks(e4);
        }
        return true;
      }).run();
    })]) };
  }, addKeyboardShortcuts() {
    return { "Mod-Enter": () => this.editor.commands.setHardBreak(), "Shift-Enter": () => this.editor.commands.setHardBreak() };
  } }), L = r.bP.create({ name: "heading", addOptions: () => ({ levels: [1, 2, 3, 4, 5, 6], HTMLAttributes: {} }), content: "inline*", group: "block", defining: true, addAttributes: () => ({ level: { default: 1, rendered: false } }), parseHTML() {
    return this.options.levels.map((t2) => ({ tag: `h${t2}`, attrs: { level: t2 } }));
  }, renderHTML({ node: t2, HTMLAttributes: e2 }) {
    let n2 = this.options.levels.includes(t2.attrs.level) ? t2.attrs.level : this.options.levels[0];
    return [`h${n2}`, (0, r.KV)(this.options.HTMLAttributes, e2), 0];
  }, addCommands() {
    return { setHeading: (t2) => ({ commands: e2 }) => !!this.options.levels.includes(t2.level) && e2.setNode(this.name, t2), toggleHeading: (t2) => ({ commands: e2 }) => !!this.options.levels.includes(t2.level) && e2.toggleNode(this.name, "paragraph", t2) };
  }, addKeyboardShortcuts() {
    return this.options.levels.reduce((t2, e2) => ({ ...t2, ...{ [`Mod-Alt-${e2}`]: () => this.editor.commands.toggleHeading({ level: e2 }) } }), {});
  }, addInputRules() {
    return this.options.levels.map((t2) => (0, r.JJ)({ find: RegExp(`^(#{${Math.min(...this.options.levels)},${t2}})\\s$`), type: this.type, getAttributes: { level: t2 } }));
  } });
  var w = n(58032);
  let O = r.YY.create({ name: "history", addOptions: () => ({ depth: 100, newGroupDelay: 500 }), addCommands: () => ({ undo: () => ({ state: t2, dispatch: e2 }) => (0, w.tN)(t2, e2), redo: () => ({ state: t2, dispatch: e2 }) => (0, w.ZS)(t2, e2) }), addProseMirrorPlugins() {
    return [(0, w.b6)(this.options)];
  }, addKeyboardShortcuts() {
    return { "Mod-z": () => this.editor.commands.undo(), "Shift-Mod-z": () => this.editor.commands.redo(), "Mod-y": () => this.editor.commands.redo(), "Mod-\u044F": () => this.editor.commands.undo(), "Shift-Mod-\u044F": () => this.editor.commands.redo() };
  } }), H = r.bP.create({ name: "horizontalRule", addOptions: () => ({ HTMLAttributes: {} }), group: "block", parseHTML: () => [{ tag: "hr" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["hr", (0, r.KV)(this.options.HTMLAttributes, t2)];
  }, addCommands() {
    return { setHorizontalRule: () => ({ chain: t2, state: e2 }) => {
      let { selection: n2 } = e2, { $from: i2, $to: s2 } = n2, o2 = t2();
      return 0 === i2.parentOffset ? o2.insertContentAt({ from: Math.max(i2.pos - 1, 0), to: s2.pos }, { type: this.name }) : (0, r.BQ)(n2) ? o2.insertContentAt(s2.pos, { type: this.name }) : o2.insertContent({ type: this.name }), o2.command(({ tr: t3, dispatch: e3 }) => {
        var n3;
        if (e3) {
          let { $to: e4 } = t3.selection, r2 = e4.end();
          if (e4.nodeAfter) e4.nodeAfter.isTextblock ? t3.setSelection(b.U3.create(t3.doc, e4.pos + 1)) : e4.nodeAfter.isBlock ? t3.setSelection(b.nh.create(t3.doc, e4.pos)) : t3.setSelection(b.U3.create(t3.doc, e4.pos));
          else {
            let i3 = null == (n3 = e4.parent.type.contentMatch.defaultType) ? void 0 : n3.create();
            i3 && (t3.insert(r2, i3), t3.setSelection(b.U3.create(t3.doc, r2 + 1)));
          }
          t3.scrollIntoView();
        }
        return true;
      }).run();
    } };
  }, addInputRules() {
    return [(0, r.jT)({ find: /^(?:---|—-|___\s|\*\*\*\s)$/, type: this.type })];
  } }), D = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, x = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, R = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, I = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, P = r.CU.create({ name: "italic", addOptions: () => ({ HTMLAttributes: {} }), parseHTML() {
    return [{ tag: "em" }, { tag: "i", getAttrs: (t2) => "normal" !== t2.style.fontStyle && null }, { style: "font-style=normal", clearMark: (t2) => t2.type.name === this.name }, { style: "font-style=italic" }];
  }, renderHTML({ HTMLAttributes: t2 }) {
    return ["em", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setItalic: () => ({ commands: t2 }) => t2.setMark(this.name), toggleItalic: () => ({ commands: t2 }) => t2.toggleMark(this.name), unsetItalic: () => ({ commands: t2 }) => t2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-i": () => this.editor.commands.toggleItalic(), "Mod-I": () => this.editor.commands.toggleItalic() };
  }, addInputRules() {
    return [(0, r.OX)({ find: D, type: this.type }), (0, r.OX)({ find: R, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: x, type: this.type }), (0, r.Zc)({ find: I, type: this.type })];
  } }), N = r.bP.create({ name: "listItem", addOptions: () => ({ HTMLAttributes: {}, bulletListTypeName: "bulletList", orderedListTypeName: "orderedList" }), content: "paragraph block*", defining: true, parseHTML: () => [{ tag: "li" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["li", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addKeyboardShortcuts() {
    return { Enter: () => this.editor.commands.splitListItem(this.name), Tab: () => this.editor.commands.sinkListItem(this.name), "Shift-Tab": () => this.editor.commands.liftListItem(this.name) };
  } }), _ = "textStyle", V = /^(\d+)\.\s$/, $ = r.bP.create({ name: "orderedList", addOptions: () => ({ itemTypeName: "listItem", HTMLAttributes: {}, keepMarks: false, keepAttributes: false }), group: "block list", content() {
    return `${this.options.itemTypeName}+`;
  }, addAttributes: () => ({ start: { default: 1, parseHTML: (t2) => t2.hasAttribute("start") ? parseInt(t2.getAttribute("start") || "", 10) : 1 }, type: { default: void 0, parseHTML: (t2) => t2.getAttribute("type") } }), parseHTML: () => [{ tag: "ol" }], renderHTML({ HTMLAttributes: t2 }) {
    let { start: e2, ...n2 } = t2;
    return 1 === e2 ? ["ol", (0, r.KV)(this.options.HTMLAttributes, n2), 0] : ["ol", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { toggleOrderedList: () => ({ commands: t2, chain: e2 }) => this.options.keepAttributes ? e2().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes("listItem", this.editor.getAttributes(_)).run() : t2.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
  }, addInputRules() {
    let t2 = (0, r.tG)({ find: V, type: this.type, getAttributes: (t3) => ({ start: +t3[1] }), joinPredicate: (t3, e2) => e2.childCount + e2.attrs.start === +t3[1] });
    return (this.options.keepMarks || this.options.keepAttributes) && (t2 = (0, r.tG)({ find: V, type: this.type, keepMarks: this.options.keepMarks, keepAttributes: this.options.keepAttributes, getAttributes: (t3) => ({ start: +t3[1], ...this.editor.getAttributes(_) }), joinPredicate: (t3, e2) => e2.childCount + e2.attrs.start === +t3[1], editor: this.editor })), [t2];
  } }), B = r.bP.create({ name: "paragraph", priority: 1e3, addOptions: () => ({ HTMLAttributes: {} }), group: "block", content: "inline*", parseHTML: () => [{ tag: "p" }], renderHTML({ HTMLAttributes: t2 }) {
    return ["p", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setParagraph: () => ({ commands: t2 }) => t2.setNode(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
  } }), K = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, z = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, U = r.CU.create({ name: "strike", addOptions: () => ({ HTMLAttributes: {} }), parseHTML: () => [{ tag: "s" }, { tag: "del" }, { tag: "strike" }, { style: "text-decoration", consuming: false, getAttrs: (t2) => !!t2.includes("line-through") && {} }], renderHTML({ HTMLAttributes: t2 }) {
    return ["s", (0, r.KV)(this.options.HTMLAttributes, t2), 0];
  }, addCommands() {
    return { setStrike: () => ({ commands: t2 }) => t2.setMark(this.name), toggleStrike: () => ({ commands: t2 }) => t2.toggleMark(this.name), unsetStrike: () => ({ commands: t2 }) => t2.unsetMark(this.name) };
  }, addKeyboardShortcuts() {
    return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
  }, addInputRules() {
    return [(0, r.OX)({ find: K, type: this.type })];
  }, addPasteRules() {
    return [(0, r.Zc)({ find: z, type: this.type })];
  } }), j = r.bP.create({ name: "text", group: "inline" }), W = r.YY.create({ name: "starterKit", addExtensions() {
    var t2, e2, n2, r2, i2, o2, a2, d2, l2, h2, c2, m2, f2, b2, y2, v2, C2, T2;
    let w2 = [];
    return false !== this.options.bold && w2.push(u.configure(null == (t2 = this.options) ? void 0 : t2.bold)), false !== this.options.blockquote && w2.push(s.configure(null == (e2 = this.options) ? void 0 : e2.blockquote)), false !== this.options.bulletList && w2.push(p.configure(null == (n2 = this.options) ? void 0 : n2.bulletList)), false !== this.options.code && w2.push(g.configure(null == (r2 = this.options) ? void 0 : r2.code)), false !== this.options.codeBlock && w2.push(M.configure(null == (i2 = this.options) ? void 0 : i2.codeBlock)), false !== this.options.document && w2.push(S.configure(null == (o2 = this.options) ? void 0 : o2.document)), false !== this.options.dropcursor && w2.push(k.configure(null == (a2 = this.options) ? void 0 : a2.dropcursor)), false !== this.options.gapcursor && w2.push(E.configure(null == (d2 = this.options) ? void 0 : d2.gapcursor)), false !== this.options.hardBreak && w2.push(A.configure(null == (l2 = this.options) ? void 0 : l2.hardBreak)), false !== this.options.heading && w2.push(L.configure(null == (h2 = this.options) ? void 0 : h2.heading)), false !== this.options.history && w2.push(O.configure(null == (c2 = this.options) ? void 0 : c2.history)), false !== this.options.horizontalRule && w2.push(H.configure(null == (m2 = this.options) ? void 0 : m2.horizontalRule)), false !== this.options.italic && w2.push(P.configure(null == (f2 = this.options) ? void 0 : f2.italic)), false !== this.options.listItem && w2.push(N.configure(null == (b2 = this.options) ? void 0 : b2.listItem)), false !== this.options.orderedList && w2.push($.configure(null == (y2 = this.options) ? void 0 : y2.orderedList)), false !== this.options.paragraph && w2.push(B.configure(null == (v2 = this.options) ? void 0 : v2.paragraph)), false !== this.options.strike && w2.push(U.configure(null == (C2 = this.options) ? void 0 : C2.strike)), false !== this.options.text && w2.push(j.configure(null == (T2 = this.options) ? void 0 : T2.text)), w2;
  } });
}, 88844: (t, e, n) => {
  n.d(e, { A: () => o });
  var r = n(53110), i = n(30131), s = n(12029);
  let o = r.YY.create({ name: "placeholder", addOptions: () => ({ emptyEditorClass: "is-editor-empty", emptyNodeClass: "is-empty", placeholder: "Write something \u2026", showOnlyWhenEditable: true, showOnlyCurrent: true, includeChildren: false }), addProseMirrorPlugins() {
    return [new i.k_({ key: new i.hs("placeholder"), props: { decorations: ({ doc: t2, selection: e2 }) => {
      let n2 = this.editor.isEditable || !this.options.showOnlyWhenEditable, { anchor: i2 } = e2, o2 = [];
      if (!n2) return null;
      let a = this.editor.isEmpty;
      return t2.descendants((t3, e3) => {
        let n3 = i2 >= e3 && i2 <= e3 + t3.nodeSize, d = !t3.isLeaf && (0, r.Op)(t3);
        if ((n3 || !this.options.showOnlyCurrent) && d) {
          let r2 = [this.options.emptyNodeClass];
          a && r2.push(this.options.emptyEditorClass);
          let i3 = s.NZ.node(e3, e3 + t3.nodeSize, { class: r2.join(" "), "data-placeholder": "function" == typeof this.options.placeholder ? this.options.placeholder({ editor: this.editor, node: t3, pos: e3, hasAnchor: n3 }) : this.options.placeholder });
          o2.push(i3);
        }
        return this.options.includeChildren;
      }), s.zF.create(t2, o2);
    } } })];
  } });
} }]);
