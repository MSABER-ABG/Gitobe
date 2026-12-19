;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "65aac3ad-1394-7dfa-fc76-66183fc3e90b");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 361183, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(730943), r = e.i(890979), i = e.i(391398), o = e.i(755453);
  let { getOwnPropertyNames: s, getOwnPropertySymbols: a } = Object, { hasOwnProperty: u } = Object.prototype;
  function l(e2, t2) {
    return function(n2, r2, i2) {
      return e2(n2, r2, i2) && t2(n2, r2, i2);
    };
  }
  function c(e2) {
    return function(t2, n2, r2) {
      if (!t2 || !n2 || "object" != typeof t2 || "object" != typeof n2) return e2(t2, n2, r2);
      let { cache: i2 } = r2, o2 = i2.get(t2), s2 = i2.get(n2);
      if (o2 && s2) return o2 === n2 && s2 === t2;
      i2.set(t2, n2), i2.set(n2, t2);
      let a2 = e2(t2, n2, r2);
      return i2.delete(t2), i2.delete(n2), a2;
    };
  }
  function d(e2) {
    return s(e2).concat(a(e2));
  }
  let h = Object.hasOwn || ((e2, t2) => u.call(e2, t2));
  function p(e2, t2) {
    return e2 === t2 || !e2 && !t2 && e2 != e2 && t2 != t2;
  }
  let { getOwnPropertyDescriptor: f, keys: m } = Object, { propertyIsEnumerable: b } = Object.prototype, y = f(Object.getPrototypeOf(Int8Array.prototype), Symbol.toStringTag).get;
  function v(e2, t2) {
    return e2.byteLength === t2.byteLength && N(new Uint8Array(e2), new Uint8Array(t2));
  }
  function g(e2, t2, n2) {
    let r2 = e2.length;
    if (t2.length !== r2) return false;
    for (; r2-- > 0; ) if (!n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2)) return false;
    return true;
  }
  function S(e2, t2) {
    return e2.byteLength === t2.byteLength && N(new Uint8Array(e2.buffer, e2.byteOffset, e2.byteLength), new Uint8Array(t2.buffer, t2.byteOffset, t2.byteLength));
  }
  function w(e2, t2) {
    return p(e2.getTime(), t2.getTime());
  }
  function E(e2, t2, n2) {
    let r2;
    if (e2.name !== t2.name || e2.message !== t2.message || e2.stack !== t2.stack) return false;
    let i2 = e2.cause, o2 = t2.cause;
    if (i2 !== o2 && !n2.equals(i2, o2, "cause", "cause", e2, t2, n2)) return false;
    let s2 = e2.errors, a2 = t2.errors;
    if (s2 !== a2 && !n2.equals(s2, a2, "errors", "errors", e2, t2, n2)) return false;
    let u2 = m(e2), l2 = m(t2), c2 = u2.length;
    if (!c2 && !l2.length) return true;
    let d2 = 0;
    for (; c2-- > 0; ) if ("cause" !== (r2 = u2[c2]) && "errors" !== r2) {
      if (r2 !== l2[c2] && !b.call(t2, r2) || !n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2)) return false;
      ++d2;
    }
    let h2 = l2.length - d2;
    return !h2 || h2 === +!!b.call(t2, "cause") + +!!b.call(t2, "errors");
  }
  function C(e2, t2) {
    return e2 === t2;
  }
  function x(e2, t2, n2) {
    return e2.name === t2.name && e2.message === t2.message && e2.stack === t2.stack && O(e2, t2, n2);
  }
  function D(e2, t2, n2) {
    let r2, i2, o2 = e2.size;
    if (o2 !== t2.size) return false;
    if (!o2) return true;
    let s2 = Array(o2), a2 = e2.entries(), u2 = 0;
    for (; (r2 = a2.next()) && !r2.done; ) {
      let o3 = t2.entries(), a3 = false, l2 = 0;
      for (; (i2 = o3.next()) && !i2.done; ) {
        if (s2[l2]) {
          l2++;
          continue;
        }
        let o4 = r2.value, c2 = i2.value;
        if (n2.equals(o4[0], c2[0], u2, l2, e2, t2, n2) && n2.equals(o4[1], c2[1], o4[0], c2[0], e2, t2, n2)) {
          a3 = s2[l2] = true;
          break;
        }
        l2++;
      }
      if (!a3) return false;
      u2++;
    }
    return true;
  }
  function j(e2, t2, n2) {
    let r2, i2 = m(e2), o2 = m(t2), s2 = i2.length;
    if (o2.length !== s2) return false;
    let a2 = s2 <= 64;
    for (; s2-- > 0; ) if (!I(e2, t2, r2 = i2[s2]) && (r2 !== o2[s2] && !(a2 ? o2.includes(r2) : b.call(t2, r2)) || !n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2))) return false;
    return true;
  }
  function O(e2, t2, n2) {
    let r2, i2, o2, s2 = d(e2), a2 = s2.length;
    if (d(t2).length !== a2) return false;
    for (; a2-- > 0; ) if (!I(e2, t2, r2 = s2[a2]) && (!h(t2, r2) || !n2.equals(e2[r2], t2[r2], r2, r2, e2, t2, n2)) || (i2 = f(e2, r2), o2 = f(t2, r2), (i2 || o2) && (!i2 || !o2 || i2.configurable !== o2.configurable || i2.enumerable !== o2.enumerable || i2.writable !== o2.writable))) return false;
    return true;
  }
  function M(e2, t2) {
    return p(e2.valueOf(), t2.valueOf());
  }
  function A(e2, t2) {
    return e2.source === t2.source && e2.flags === t2.flags;
  }
  function P(e2, t2, n2) {
    let r2, i2, o2 = e2.size;
    if (o2 !== t2.size) return false;
    if (!o2) return true;
    let s2 = Array(o2), a2 = e2.values();
    for (; (r2 = a2.next()) && !r2.done; ) {
      let o3 = t2.values(), a3 = false, u2 = 0;
      for (; (i2 = o3.next()) && !i2.done; ) {
        if (!s2[u2] && n2.equals(r2.value, i2.value, r2.value, i2.value, e2, t2, n2)) {
          a3 = s2[u2] = true;
          break;
        }
        u2++;
      }
      if (!a3) return false;
    }
    return true;
  }
  function N(e2, t2) {
    let n2 = e2.length;
    if (t2.length !== n2 || e2.byteOffset !== t2.byteOffset) return false;
    let r2 = y.call(e2);
    if ("Float64Array" === r2 || "Float32Array" === r2 || "Float16Array" === r2) {
      for (; n2-- > 0; ) if (e2[n2] !== t2[n2] && (e2[n2] == e2[n2] || t2[n2] == t2[n2])) return false;
      return true;
    }
    for (; n2-- > 0; ) if (e2[n2] !== t2[n2]) return false;
    return true;
  }
  function T(e2, t2) {
    var n2, r2;
    let i2, o2;
    return e2.href === t2.href || e2.protocol === t2.protocol && e2.username === t2.username && e2.password === t2.password && e2.host === t2.host && e2.pathname === t2.pathname && e2.hash === t2.hash && (n2 = e2.searchParams, r2 = t2.searchParams, i2 = n2.toString(), i2 === (o2 = r2.toString()) || R(i2) === R(o2));
  }
  function R(e2) {
    return e2.split("&").sort().join("&");
  }
  function I(e2, t2, n2) {
    return ("_owner" === n2 || "__o" === n2 || "__v" === n2) && !!(e2.$$typeof || t2.$$typeof);
  }
  let V = { "[object Int8Array]": true, "[object Uint8Array]": true, "[object Uint8ClampedArray]": true, "[object Int16Array]": true, "[object Uint16Array]": true, "[object Int32Array]": true, "[object Uint32Array]": true, "[object Float16Array]": true, "[object Float32Array]": true, "[object Float64Array]": true, "[object BigInt64Array]": true, "[object BigUint64Array]": true }, q = Object.prototype.toString, U = k();
  function k(e2 = {}) {
    let { circular: t2 = false, createInternalComparator: n2, createState: r2, strict: i2 = false } = e2, o2 = (function({ areArrayBuffersEqual: e3, areArraysEqual: t3, areDataViewsEqual: n3, areDatesEqual: r3, areErrorsEqual: i3, areFunctionsEqual: o3, areMapsEqual: s3, areNumbersEqual: a2, areObjectsEqual: u2, arePrimitiveWrappersEqual: l2, areRegExpsEqual: c2, areSetsEqual: d2, areTypedArraysEqual: h2, areUrlsEqual: p2, unknownTagComparators: f2 }) {
      return function(m2, b2, y2) {
        if (m2 === b2) return true;
        if (null == m2 || null == b2) return false;
        let v2 = typeof m2;
        if (v2 !== typeof b2) return false;
        if ("object" !== v2) return "number" === v2 ? a2(m2, b2, y2) : "function" === v2 && o3(m2, b2, y2);
        let g2 = m2.constructor;
        if (g2 !== b2.constructor) return false;
        if (g2 === Object) return u2(m2, b2, y2);
        if (Array.isArray(m2)) return t3(m2, b2, y2);
        if (g2 === Date) return r3(m2, b2, y2);
        if (g2 === RegExp) return c2(m2, b2, y2);
        if (g2 === Map) return s3(m2, b2, y2);
        if (g2 === Set) return d2(m2, b2, y2);
        if (null == g2) return u2(m2, b2, y2);
        let S2 = q.call(m2);
        if ("[object Date]" === S2) return r3(m2, b2, y2);
        if ("[object RegExp]" === S2) return c2(m2, b2, y2);
        if ("[object Map]" === S2) return s3(m2, b2, y2);
        if ("[object Set]" === S2) return d2(m2, b2, y2);
        if ("[object Object]" === S2) return "function" != typeof m2.then && "function" != typeof b2.then && u2(m2, b2, y2);
        if ("[object URL]" === S2) return p2(m2, b2, y2);
        if ("[object Error]" === S2) return i3(m2, b2, y2);
        if ("[object Arguments]" === S2) return u2(m2, b2, y2);
        if (V[S2]) return h2(m2, b2, y2);
        if ("[object ArrayBuffer]" === S2) return e3(m2, b2, y2);
        if ("[object DataView]" === S2) return n3(m2, b2, y2);
        if ("[object Boolean]" === S2 || "[object Number]" === S2 || "[object String]" === S2) return l2(m2, b2, y2);
        if (f2) {
          let e4 = f2[S2];
          if (!e4) {
            let t4 = null != m2 ? m2[Symbol.toStringTag] : void 0;
            t4 && (e4 = f2[t4]);
          }
          if (e4) return e4(m2, b2, y2);
        }
        return false;
      };
    })((function({ circular: e3, createCustomConfig: t3, strict: n3 }) {
      let r3 = { areArrayBuffersEqual: v, areArraysEqual: n3 ? O : g, areDataViewsEqual: S, areDatesEqual: w, areErrorsEqual: n3 ? x : E, areFunctionsEqual: C, areMapsEqual: n3 ? l(D, O) : D, areNumbersEqual: p, areObjectsEqual: n3 ? O : j, arePrimitiveWrappersEqual: M, areRegExpsEqual: A, areSetsEqual: n3 ? l(P, O) : P, areTypedArraysEqual: n3 ? l(N, O) : N, areUrlsEqual: T, unknownTagComparators: void 0 };
      if (t3 && (r3 = Object.assign({}, r3, t3(r3))), e3) {
        let e4 = c(r3.areArraysEqual), t4 = c(r3.areErrorsEqual), n4 = c(r3.areMapsEqual), i3 = c(r3.areObjectsEqual), o3 = c(r3.areSetsEqual);
        r3 = Object.assign({}, r3, { areArraysEqual: e4, areErrorsEqual: t4, areMapsEqual: n4, areObjectsEqual: i3, areSetsEqual: o3 });
      }
      return r3;
    })(e2)), s2 = n2 ? n2(o2) : function(e3, t3, n3, r3, i3, s3, a2) {
      return o2(e3, t3, a2);
    };
    return (function({ circular: e3, comparator: t3, createState: n3, equals: r3, strict: i3 }) {
      if (n3) return function(o4, s3) {
        let { cache: a2 = e3 ? /* @__PURE__ */ new WeakMap() : void 0, meta: u2 } = n3();
        return t3(o4, s3, { cache: a2, equals: r3, meta: u2, strict: i3 });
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
  k({ strict: true }), k({ circular: true }), k({ circular: true, strict: true }), k({ createInternalComparator: () => p }), k({ strict: true, createInternalComparator: () => p }), k({ circular: true, createInternalComparator: () => p }), k({ circular: true, createInternalComparator: () => p, strict: true });
  var W = e.i(191604);
  let $ = ({ contentComponent: e2 }) => {
    let t2 = (0, r.useSyncExternalStore)(e2.subscribe, e2.getSnapshot, e2.getServerSnapshot);
    return (0, i.jsx)(i.Fragment, { children: Object.values(t2) });
  };
  var L = class extends t.default.Component {
    constructor(e2) {
      super(e2), this.editorContentRef = t.default.createRef();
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
        let e3, r2, i2, o2;
        if (t2.contentComponent) return;
        let s2 = this.editorContentRef.current;
        s2.append(...t2.view.dom.parentNode.childNodes), t2.setOptions({ element: s2 }), e3 = /* @__PURE__ */ new Set(), r2 = {}, i2 = false, o2 = () => {
          !i2 && e3.size && (i2 = true, queueMicrotask(() => {
            i2 = false, e3.forEach((e4) => e4());
          }));
        }, t2.contentComponent = { subscribe: (t3) => (e3.add(t3), () => {
          e3.delete(t3);
        }), getSnapshot: () => r2, getServerSnapshot: () => r2, setRenderer(e4, t3) {
          r2 = { ...r2, [e4]: n.default.createPortal(t3.reactElement, t3.element, e4) }, o2();
        }, removeRenderer(e4) {
          let t3 = { ...r2 };
          delete t3[e4], r2 = t3, o2();
        } }, t2.createNodeViews(), t2.isEditorContentInitialized = true, this.forceUpdate();
      }
    }
    componentWillUnmount() {
      let e2 = this.props.editor;
      if (e2) {
        e2.isEditorContentInitialized = false, e2.isDestroyed || e2.view.setProps({ nodeViews: {} }), e2.contentComponent = null;
        try {
          var t2;
          if (!(null == (t2 = e2.view.dom) ? void 0 : t2.parentNode)) return;
          let n2 = document.createElement("div");
          n2.append(...e2.view.dom.parentNode.childNodes), e2.setOptions({ element: n2 });
        } catch {
        }
      }
    }
    render() {
      let { editor: e2, innerRef: t2, ...n2 } = this.props;
      return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("div", { ref: /* @__PURE__ */ ((...e3) => (t3) => {
        e3.forEach((e4) => {
          "function" == typeof e4 ? e4(t3) : e4 && (e4.current = t3);
        });
      })(t2, this.editorContentRef), ...n2 }), (null == e2 ? void 0 : e2.contentComponent) && (0, i.jsx)($, { contentComponent: e2.contentComponent })] });
    }
  };
  let B = (0, t.forwardRef)((e2, n2) => {
    let r2 = t.default.useMemo(() => Math.floor(4294967295 * Math.random()).toString(), [e2.editor]);
    return t.default.createElement(L, { key: r2, innerRef: n2, ...e2 });
  }), F = t.default.memo(B), z = "u" > typeof window ? t.useLayoutEffect : t.useEffect;
  var _ = class {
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
        let e3, t2 = (t3) => {
          ((null == t3 ? void 0 : t3.transaction) === void 0 || t3.transaction !== e3) && (e3 = null == t3 ? void 0 : t3.transaction, this.transactionNumber += 1, this.subscribers.forEach((e4) => e4()));
        }, n2 = this.editor;
        return n2.on("transaction", t2), n2.on("update", t2), () => {
          n2.off("transaction", t2), n2.off("update", t2);
        };
      }
    }
  };
  function Q(e2) {
    var n2;
    let [r2] = (0, t.useState)(() => new _(e2.editor)), i2 = (0, W.useSyncExternalStoreWithSelector)(r2.subscribe, r2.getSnapshot, r2.getServerSnapshot, e2.selector, null != (n2 = e2.equalityFn) ? n2 : U);
    return z(() => r2.watch(e2.editor), [e2.editor, r2]), (0, t.useDebugValue)(i2), i2;
  }
  let H = "u" < typeof window, K = H || !!("u" > typeof window && window.next);
  var G = class e2 {
    constructor(e3) {
      this.editor = null, this.subscriptions = /* @__PURE__ */ new Set(), this.isComponentMounted = false, this.previousDeps = null, this.instanceId = "", this.options = e3, this.subscriptions = /* @__PURE__ */ new Set(), this.setEditor(this.getInitialEditor()), this.scheduleDestroy(), this.getEditor = this.getEditor.bind(this), this.getServerSnapshot = this.getServerSnapshot.bind(this), this.subscribe = this.subscribe.bind(this), this.refreshEditorInstance = this.refreshEditorInstance.bind(this), this.scheduleDestroy = this.scheduleDestroy.bind(this), this.onRender = this.onRender.bind(this), this.createEditor = this.createEditor.bind(this);
    }
    setEditor(e3) {
      this.editor = e3, this.instanceId = Math.random().toString(36).slice(2, 9), this.subscriptions.forEach((e4) => e4());
    }
    getInitialEditor() {
      let e3 = this.options.current.immediatelyRender, t2 = null == e3 || e3;
      return H ? t2 = false : K && void 0 === e3 && (t2 = false), t2 ? this.createEditor() : null;
    }
    createEditor() {
      let e3 = { ...this.options.current, onBeforeCreate: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onBeforeCreate) ? void 0 : t2.call(n2, ...e4);
      }, onBlur: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onBlur) ? void 0 : t2.call(n2, ...e4);
      }, onCreate: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onCreate) ? void 0 : t2.call(n2, ...e4);
      }, onDestroy: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onDestroy) ? void 0 : t2.call(n2, ...e4);
      }, onFocus: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onFocus) ? void 0 : t2.call(n2, ...e4);
      }, onSelectionUpdate: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onSelectionUpdate) ? void 0 : t2.call(n2, ...e4);
      }, onTransaction: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onTransaction) ? void 0 : t2.call(n2, ...e4);
      }, onUpdate: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onUpdate) ? void 0 : t2.call(n2, ...e4);
      }, onContentError: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onContentError) ? void 0 : t2.call(n2, ...e4);
      }, onDrop: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onDrop) ? void 0 : t2.call(n2, ...e4);
      }, onPaste: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onPaste) ? void 0 : t2.call(n2, ...e4);
      }, onDelete: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onDelete) ? void 0 : t2.call(n2, ...e4);
      }, onMount: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onMount) ? void 0 : t2.call(n2, ...e4);
      }, onUnmount: (...e4) => {
        var t2, n2;
        return null == (t2 = (n2 = this.options.current).onUnmount) ? void 0 : t2.call(n2, ...e4);
      } };
      return new o.Editor(e3);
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
  let J = (0, t.createContext)({ editor: null });
  J.Consumer;
  let X = (0, t.createContext)({ onDragStart: () => {
  }, nodeViewContentChildren: void 0, nodeViewContentRef: () => {
  } }), Y = () => (0, t.useContext)(X), Z = t.default.forwardRef((e2, t2) => {
    let { onDragStart: n2 } = Y(), r2 = e2.as || "div";
    return (0, i.jsx)(r2, { ...e2, ref: t2, "data-node-view-wrapper": "", onDragStart: n2, style: { whiteSpace: "normal", ...e2.style } });
  });
  function ee(e2) {
    return !!("function" == typeof e2 && e2.prototype && e2.prototype.isReactComponent);
  }
  function et(e2) {
    return !!("object" == typeof e2 && e2.$$typeof && ("Symbol(react.forward_ref)" === e2.$$typeof.toString() || "react.forward_ref" === e2.$$typeof.description));
  }
  var en = class {
    constructor(e2, { editor: t2, props: r2 = {}, as: i2 = "div", className: o2 = "" }) {
      this.ref = null, this.destroyed = false, this.id = Math.floor(4294967295 * Math.random()).toString(), this.component = e2, this.editor = t2, this.props = r2, this.element = document.createElement(i2), this.element.classList.add("react-renderer"), o2 && this.element.classList.add(...o2.split(" ")), this.editor.isEditorContentInitialized ? (0, n.flushSync)(() => {
        this.render();
      }) : queueMicrotask(() => {
        this.destroyed || this.render();
      });
    }
    render() {
      var e2;
      if (this.destroyed) return;
      let n2 = this.component, r2 = this.props, o2 = this.editor, s2 = (function() {
        try {
          if (t.version) return parseInt(t.version.split(".")[0], 10) >= 19;
        } catch {
        }
        return false;
      })(), a2 = (function(e3) {
        if (ee(e3) || et(e3)) return true;
        if ("object" == typeof e3 && e3.$$typeof && ("Symbol(react.memo)" === e3.$$typeof.toString() || "react.memo" === e3.$$typeof.description)) {
          let t2 = e3.type;
          if (t2) return ee(t2) || et(t2);
        }
        return false;
      })(n2), u2 = { ...r2 };
      u2.ref && !(s2 || a2) && delete u2.ref, !u2.ref && (s2 || a2) && (u2.ref = (e3) => {
        this.ref = e3;
      }), this.reactElement = (0, i.jsx)(n2, { ...u2 }), null == o2 || null == (e2 = o2.contentComponent) || e2.setRenderer(this.id, this);
    }
    updateProps(e2 = {}) {
      if (this.destroyed) return;
      let t2 = false, n2 = Object.keys(e2);
      for (let r2 = 0; r2 < n2.length; r2 += 1) {
        let i2 = n2[r2];
        if (e2[i2] !== this.props[i2]) {
          t2 = true;
          break;
        }
      }
      t2 && (this.props = { ...this.props, ...e2 }, this.render());
    }
    destroy() {
      var e2;
      this.destroyed = true;
      let t2 = this.editor;
      null == t2 || null == (e2 = t2.contentComponent) || e2.removeRenderer(this.id);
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
  };
  function er(e2) {
    var t2;
    if (!(0, o.isTextSelection)(e2)) return [];
    let { $from: n2, $to: r2 } = e2, i2 = [], s2 = Math.min(n2.depth, r2.depth);
    for (let e3 = 1; e3 <= s2 && (t2 = e3, n2.node(t2) === r2.node(t2) && n2.before(t2) === r2.before(t2)); e3 += 1) i2.push(n2.before(e3));
    return i2;
  }
  t.default.createContext({ markViewContentRef: () => {
  } }), o.MarkView;
  var ei = class {
    constructor(e2) {
      this.views = /* @__PURE__ */ new WeakMap(), this.viewCount = 0, this.insideViews = /* @__PURE__ */ new Set(), this.syncQueued = false, this.scheduleSync = () => {
        this.syncQueued || (this.syncQueued = true, queueMicrotask(() => {
          this.syncQueued = false, this.sync();
        }));
      }, this.handleTransaction = () => this.scheduleSync(), this.editor = e2;
    }
    register(e2) {
      0 === this.viewCount && this.editor.on("transaction", this.handleTransaction), this.views.set(e2.dom, e2), this.viewCount += 1, this.scheduleSync();
    }
    unregister(e2) {
      this.views.delete(e2.dom), this.viewCount -= 1, this.insideViews.delete(e2), 0 === this.viewCount && this.editor.off("transaction", this.handleTransaction);
    }
    sync() {
      if (0 === this.viewCount || this.editor.isDestroyed) return;
      let e2 = this.findInsideViews();
      this.updateViews(this.insideViews, e2, false), this.updateViews(e2, this.insideViews, true), this.insideViews = e2;
    }
    updateViews(e2, t2, n2) {
      for (let r2 of e2) t2.has(r2) || r2.setSelectionInside(n2);
    }
    findInsideViews() {
      let e2 = /* @__PURE__ */ new Set();
      for (let t2 of er(this.editor.state.selection)) {
        let n2 = this.editor.view.nodeDOM(t2), r2 = n2 ? this.views.get(n2) : void 0;
        r2 && e2.add(r2);
      }
      return e2;
    }
  };
  let eo = /* @__PURE__ */ new WeakMap();
  function es(e2) {
    let t2 = eo.get(e2);
    return t2 || (t2 = new ei(e2), eo.set(e2, t2)), t2;
  }
  var ea = class extends o.NodeView {
    constructor(e2, t2, n2) {
      if (super(e2, t2, n2), this.nodeSelected = false, this.handlePositionUpdate = () => {
        let e3 = this.getPos();
        "number" == typeof e3 && e3 !== this.currentPos && (this.currentPos = e3, this.renderer.updateProps({ getPos: () => this.getPos() }), "function" == typeof this.options.attrs && this.updateElementAttributes());
      }, this.cachedExtensionWithSyncedStorage = null, !this.node.isLeaf) {
        this.options.contentDOMElementTag ? this.contentDOMElement = document.createElement(this.options.contentDOMElementTag) : this.contentDOMElement = document.createElement(this.node.isInline ? "span" : "div"), this.contentDOMElement.dataset.nodeViewContentReact = "", this.contentDOMElement.dataset.nodeViewWrapper = "", this.contentDOMElement.style.whiteSpace = "inherit";
        let e3 = this.dom.querySelector("[data-node-view-content]");
        e3 ? e3.appendChild(this.contentDOMElement) : this.dom.appendChild(this.contentDOMElement);
      }
      this.options.trackNodeViewPosition && this.editor.on("update", this.handlePositionUpdate);
    }
    get extensionWithSyncedStorage() {
      if (!this.cachedExtensionWithSyncedStorage) {
        let e2 = this.editor, t2 = this.extension;
        this.cachedExtensionWithSyncedStorage = new Proxy(t2, { get(n2, r2, i2) {
          if ("storage" === r2) {
            var o2;
            return null != (o2 = e2.storage[t2.name]) ? o2 : {};
          }
          return Reflect.get(n2, r2, i2);
        } });
      }
      return this.cachedExtensionWithSyncedStorage;
    }
    mount() {
      let e2 = { editor: this.editor, node: this.node, decorations: this.decorations, innerDecorations: this.innerDecorations, view: this.view, selected: false, selectionInside: false, extension: this.extensionWithSyncedStorage, HTMLAttributes: this.HTMLAttributes, getPos: () => this.getPos(), updateAttributes: (e3 = {}) => this.updateAttributes(e3), deleteNode: () => this.deleteNode(), ref: (0, t.createRef)() };
      if (!this.component.displayName) {
        let e3;
        this.component.displayName = (e3 = this.extension.name).charAt(0).toUpperCase() + e3.substring(1);
      }
      let n2 = { onDragStart: this.onDragStart.bind(this), nodeViewContentRef: (e3) => {
        if (e3 && this.contentDOMElement && e3.firstChild !== this.contentDOMElement) {
          e3.hasAttribute("data-node-view-wrapper") && e3.removeAttribute("data-node-view-wrapper");
          let t2 = (function(e4) {
            var t3;
            let n3 = e4.getRootNode(), r3 = "function" == typeof n3.getSelection ? n3.getSelection() : null == (t3 = e4.ownerDocument) || null == (t3 = t3.defaultView) ? void 0 : t3.getSelection();
            if (!r3 || 0 === r3.rangeCount) return null;
            let { anchorNode: i2, anchorOffset: o3, focusNode: s3, focusOffset: a3 } = r3;
            return i2 && s3 && e4.contains(i2) && e4.contains(s3) ? () => {
              try {
                r3.setBaseAndExtent(i2, o3, s3, a3);
              } catch {
              }
            } : null;
          })(this.contentDOMElement);
          e3.appendChild(this.contentDOMElement), null == t2 || t2();
        }
      } }, r2 = this.component, o2 = (0, t.memo)((e3) => (0, i.jsx)(X.Provider, { value: n2, children: (0, t.createElement)(r2, e3) }));
      o2.displayName = "ReactNodeView";
      let s2 = this.node.isInline ? "span" : "div";
      this.options.as && (s2 = this.options.as);
      let { className: a2 = "" } = this.options;
      this.renderer = new en(o2, { editor: this.editor, props: e2, as: s2, className: `node-${this.node.type.name} ${a2}`.trim() }), es(this.editor).register(this), this.updateElementAttributes(), this.currentPos = this.getPos();
    }
    get dom() {
      var e2;
      if (this.renderer.element.firstElementChild && !(null == (e2 = this.renderer.element.firstElementChild) ? void 0 : e2.hasAttribute("data-node-view-wrapper"))) throw Error("Please use the NodeViewWrapper component for your node view.");
      return this.renderer.element;
    }
    get contentDOM() {
      return this.node.isLeaf ? null : this.contentDOMElement;
    }
    update(e2, t2, n2) {
      let r2 = (e3) => {
        this.renderer.updateProps(e3), "function" == typeof this.options.attrs && this.updateElementAttributes();
      };
      if (e2.type !== this.node.type) return false;
      if ("function" == typeof this.options.update) {
        let i3 = this.node, o3 = this.decorations, s2 = this.innerDecorations;
        return this.node = e2, this.decorations = t2, this.innerDecorations = n2, this.currentPos = this.getPos(), this.options.update({ oldNode: i3, oldDecorations: o3, newNode: e2, newDecorations: t2, oldInnerDecorations: s2, innerDecorations: n2, updateProps: () => r2({ node: e2, decorations: t2, innerDecorations: n2, extension: this.extensionWithSyncedStorage }) });
      }
      if (e2 === this.node) return this.node = e2, this.decorations = t2, this.innerDecorations = n2, true;
      let i2 = this.getPos();
      this.node = e2, this.decorations = t2, this.innerDecorations = n2, this.currentPos = i2;
      let o2 = { node: e2, decorations: t2, innerDecorations: n2, extension: this.extensionWithSyncedStorage };
      return this.options.trackNodeViewPosition && (o2.getPos = () => this.getPos()), r2(o2), true;
    }
    selectNode() {
      this.nodeSelected = true, this.updateSelectedState(true);
    }
    deselectNode() {
      this.nodeSelected = false, this.updateSelectedState(true === this.options.selectedOnTextSelection && this.isTextSelectionInside());
    }
    setSelectionInside(e2) {
      let t2 = this.nodeSelected || true === this.options.selectedOnTextSelection && e2;
      this.renderer.updateProps({ selectionInside: e2, selected: t2 }), this.renderer.element.classList.toggle("ProseMirror-selectednode", t2);
    }
    updateSelectedState(e2) {
      this.renderer.updateProps({ selected: e2 }), this.renderer.element.classList.toggle("ProseMirror-selectednode", e2);
    }
    isTextSelectionInside() {
      let e2 = this.getPos();
      return "number" == typeof e2 && er(this.editor.state.selection).includes(e2);
    }
    destroy() {
      this.renderer.destroy(), es(this.editor).unregister(this), this.options.trackNodeViewPosition && this.editor.off("update", this.handlePositionUpdate), this.contentDOMElement = null;
    }
    updateElementAttributes() {
      if (this.options.attrs) {
        let e2 = {};
        if ("function" == typeof this.options.attrs) {
          let t2 = this.editor.extensionManager.attributes, n2 = (0, o.getRenderedAttributes)(this.node, t2);
          e2 = this.options.attrs({ node: this.node, HTMLAttributes: n2 });
        } else e2 = this.options.attrs;
        this.renderer.updateAttributes(e2);
      }
    }
  };
  /* @__PURE__ */ Symbol("tiptapReactWidgetCache");
  let eu = (0, t.createContext)({ get editor() {
    throw Error("useTiptap must be used within a <Tiptap> provider");
  } });
  function el({ children: e2, ...n2 }) {
    let r2 = "editor" in n2 ? n2.editor : n2.instance;
    if (!r2) throw Error("Tiptap: An editor instance is required. Pass a non-null `editor` prop.");
    let o2 = (0, t.useMemo)(() => ({ editor: r2 }), [r2]), s2 = (0, t.useMemo)(() => ({ editor: r2 }), [r2]);
    return (0, i.jsx)(J.Provider, { value: s2, children: (0, i.jsx)(eu.Provider, { value: o2, children: e2 }) });
  }
  function ec({ ...e2 }) {
    let { editor: n2 } = (0, t.useContext)(eu);
    return (0, i.jsx)(F, { editor: n2, ...e2 });
  }
  eu.displayName = "TiptapContext", el.displayName = "Tiptap", ec.displayName = "Tiptap.Content", Object.assign(el, { Content: ec }), e.s(["U", 0, F, "A", 0, J, "c", 0, function({ as: e2 = "div", ...t2 }) {
    let { nodeViewContentRef: n2, nodeViewContentChildren: r2 } = Y();
    return (0, i.jsx)(e2, { ...t2, ref: n2, "data-node-view-content": "", style: { whiteSpace: "pre-wrap", ...t2.style }, children: r2 });
  }, "O", 0, Z, "a", 0, X, "x", 0, function(e2, t2) {
    return (n2) => n2.editor.contentComponent ? new ea(e2, n2, t2) : { dom: document.createElement("span"), contentDOM: null, update: () => false, destroy: () => {
    }, selectNode: () => {
    }, deselectNode: () => {
    }, stopEvent: () => false, ignoreMutation: () => true };
  }, "P", 0, () => (0, t.useContext)(J), "T", 0, function(e2 = {}, n2 = []) {
    let i2 = (0, t.useRef)(e2);
    i2.current = e2;
    let [o2] = (0, t.useState)(() => new G(i2)), s2 = (0, r.useSyncExternalStore)(o2.subscribe, o2.getEditor, o2.getServerSnapshot);
    return (0, t.useDebugValue)(s2), (0, t.useEffect)(o2.onRender(n2)), Q({ editor: s2, selector: ({ transactionNumber: t2 }) => false === e2.shouldRerenderOnTransaction || void 0 === e2.shouldRerenderOnTransaction ? null : e2.immediatelyRender && 0 === t2 ? 0 : t2 + 1 }), s2;
  }, "r", 0, Q], 361183);
}, 378864, (e, t, n) => {
  "use strict";
  var r = e.r(191788), i = e.r(890979), o = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, s = i.useSyncExternalStore, a = r.useRef, u = r.useEffect, l = r.useMemo, c = r.useDebugValue;
  n.useSyncExternalStoreWithSelector = function(e2, t2, n2, r2, i2) {
    var d = a(null);
    if (null === d.current) {
      var h = { hasValue: false, value: null };
      d.current = h;
    } else h = d.current;
    var p = s(e2, (d = l(function() {
      function e3(e4) {
        if (!u2) {
          if (u2 = true, s2 = e4, e4 = r2(e4), void 0 !== i2 && h.hasValue) {
            var t3 = h.value;
            if (i2(t3, e4)) return a2 = t3;
          }
          return a2 = e4;
        }
        if (t3 = a2, o(s2, e4)) return t3;
        var n3 = r2(e4);
        return void 0 !== i2 && i2(t3, n3) ? (s2 = e4, t3) : (s2 = e4, a2 = n3);
      }
      var s2, a2, u2 = false, l2 = void 0 === n2 ? null : n2;
      return [function() {
        return e3(t2());
      }, null === l2 ? void 0 : function() {
        return e3(l2());
      }];
    }, [t2, n2, r2, i2]))[0], d[1]);
    return u(function() {
      h.hasValue = true, h.value = p;
    }, [p]), c(p), p;
  };
}, 191604, (e, t, n) => {
  "use strict";
  t.exports = e.r(378864);
}]);
