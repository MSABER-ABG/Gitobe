;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f46a36e8-1498-e510-abd1-11cc1ba86dc1");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 738070, 274634, (e) => {
  "use strict";
  let t;
  var r = e.i(189280);
  e.i(868681);
  var o = e.i(5578), n = e.i(811818), i = e.i(521805);
  e.s(["f", 0, function(e2) {
    var t2 = e2.client, a2 = e2.children, l2 = (0, i.f)(), s2 = n.useContext(l2), u2 = n.useMemo(function() {
      return (0, r.u)((0, r.u)({}, s2), { client: t2 || s2.client });
    }, [s2, t2]);
    return (0, o.k)(u2.client, 71), n.createElement(l2.Provider, { value: u2 }, a2);
  }], 738070);
  var a = e.i(867289), l = e.i(391398), s = e.i(202375), u = e.i(707065);
  let d = String.raw, c = d`
  :root,
  :host {
    --chakra-vh: 100vh;
  }

  @supports (height: -webkit-fill-available) {
    :root,
    :host {
      --chakra-vh: -webkit-fill-available;
    }
  }

  @supports (height: -moz-fill-available) {
    :root,
    :host {
      --chakra-vh: -moz-fill-available;
    }
  }

  @supports (height: 100dvh) {
    :root,
    :host {
      --chakra-vh: 100dvh;
    }
  }
`, h = () => (0, l.jsx)(u.B, { styles: c }), b = ({ scope: e2 = "" }) => (0, l.jsx)(u.B, { styles: d`
      html {
        line-height: 1.5;
        -webkit-text-size-adjust: 100%;
        font-family: system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
        text-rendering: optimizeLegibility;
        -moz-osx-font-smoothing: grayscale;
        touch-action: manipulation;
      }

      body {
        position: relative;
        min-height: 100%;
        margin: 0;
        font-feature-settings: "kern";
      }

      ${e2} :where(*, *::before, *::after) {
        border-width: 0;
        border-style: solid;
        box-sizing: border-box;
        word-wrap: break-word;
      }

      main {
        display: block;
      }

      ${e2} hr {
        border-top-width: 1px;
        box-sizing: content-box;
        height: 0;
        overflow: visible;
      }

      ${e2} :where(pre, code, kbd,samp) {
        font-family: SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 1em;
      }

      ${e2} a {
        background-color: transparent;
        color: inherit;
        text-decoration: inherit;
      }

      ${e2} abbr[title] {
        border-bottom: none;
        text-decoration: underline;
        -webkit-text-decoration: underline dotted;
        text-decoration: underline dotted;
      }

      ${e2} :where(b, strong) {
        font-weight: bold;
      }

      ${e2} small {
        font-size: 80%;
      }

      ${e2} :where(sub,sup) {
        font-size: 75%;
        line-height: 0;
        position: relative;
        vertical-align: baseline;
      }

      ${e2} sub {
        bottom: -0.25em;
      }

      ${e2} sup {
        top: -0.5em;
      }

      ${e2} img {
        border-style: none;
      }

      ${e2} :where(button, input, optgroup, select, textarea) {
        font-family: inherit;
        font-size: 100%;
        line-height: 1.15;
        margin: 0;
      }

      ${e2} :where(button, input) {
        overflow: visible;
      }

      ${e2} :where(button, select) {
        text-transform: none;
      }

      ${e2} :where(
          button::-moz-focus-inner,
          [type="button"]::-moz-focus-inner,
          [type="reset"]::-moz-focus-inner,
          [type="submit"]::-moz-focus-inner
        ) {
        border-style: none;
        padding: 0;
      }

      ${e2} fieldset {
        padding: 0.35em 0.75em 0.625em;
      }

      ${e2} legend {
        box-sizing: border-box;
        color: inherit;
        display: table;
        max-width: 100%;
        padding: 0;
        white-space: normal;
      }

      ${e2} progress {
        vertical-align: baseline;
      }

      ${e2} textarea {
        overflow: auto;
      }

      ${e2} :where([type="checkbox"], [type="radio"]) {
        box-sizing: border-box;
        padding: 0;
      }

      ${e2} input[type="number"]::-webkit-inner-spin-button,
      ${e2} input[type="number"]::-webkit-outer-spin-button {
        -webkit-appearance: none !important;
      }

      ${e2} input[type="number"] {
        -moz-appearance: textfield;
      }

      ${e2} input[type="search"] {
        -webkit-appearance: textfield;
        outline-offset: -2px;
      }

      ${e2} input[type="search"]::-webkit-search-decoration {
        -webkit-appearance: none !important;
      }

      ${e2} ::-webkit-file-upload-button {
        -webkit-appearance: button;
        font: inherit;
      }

      ${e2} details {
        display: block;
      }

      ${e2} summary {
        display: list-item;
      }

      template {
        display: none;
      }

      [hidden] {
        display: none !important;
      }

      ${e2} :where(
          blockquote,
          dl,
          dd,
          h1,
          h2,
          h3,
          h4,
          h5,
          h6,
          hr,
          figure,
          p,
          pre
        ) {
        margin: 0;
      }

      ${e2} button {
        background: transparent;
        padding: 0;
      }

      ${e2} fieldset {
        margin: 0;
        padding: 0;
      }

      ${e2} :where(ol, ul) {
        margin: 0;
        padding: 0;
      }

      ${e2} textarea {
        resize: vertical;
      }

      ${e2} :where(button, [role="button"]) {
        cursor: pointer;
      }

      ${e2} button::-moz-focus-inner {
        border: 0 !important;
      }

      ${e2} table {
        border-collapse: collapse;
      }

      ${e2} :where(h1, h2, h3, h4, h5, h6) {
        font-size: inherit;
        font-weight: inherit;
      }

      ${e2} :where(button, input, optgroup, select, textarea) {
        padding: 0;
        line-height: inherit;
        color: inherit;
      }

      ${e2} :where(img, svg, video, canvas, audio, iframe, embed, object) {
        display: block;
      }

      ${e2} :where(img, video) {
        max-width: 100%;
        height: auto;
      }

      [data-js-focus-visible]
        :focus:not([data-focus-visible-added]):not(
          [data-focus-visible-disabled]
        ) {
        outline: none;
        box-shadow: none;
      }

      ${e2} select::-ms-expand {
        display: none;
      }

      ${c}
    ` });
  var f = e.i(877763), p = e.i(931579), m = e.i(381043);
  let _ = (e2) => {
    let { children: t2, colorModeManager: r2, portalZIndex: o2, resetScope: n2, resetCSS: i2 = true, theme: a2 = {}, environment: u2, cssVarsRoot: d2, disableEnvironment: c2, disableGlobalStyle: _2 } = e2, y2 = (0, l.jsx)(m.B, { environment: u2, disabled: c2, children: t2 });
    return (0, l.jsx)(f.J, { theme: a2, cssVarsRoot: d2, children: (0, l.jsxs)(s.V, { colorModeManager: r2, options: a2.config, children: [i2 ? (0, l.jsx)(b, { scope: n2 }) : (0, l.jsx)(h, {}), !_2 && (0, l.jsx)(f.l, {}), o2 ? (0, l.jsx)(p.H, { zIndex: o2, children: y2 }) : y2] }) });
  };
  var y = e.i(921109);
  let g = (t = a.B, function({ children: e2, theme: r2 = t, toastOptions: o2, ...n2 }) {
    return (0, l.jsxs)(_, { theme: r2, ...n2, children: [(0, l.jsx)(y.$, { value: o2?.defaultOptions, children: e2 }), (0, l.jsx)(y.N, { ...o2 })] });
  });
  e.s(["f", 0, g], 274634);
}, 545904, (e, t, r) => {
  e.e, (function(t2) {
    "use strict";
    let r2, o, n = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? Symbol : (e10) => `Symbol(${e10})`;
    function i() {
    }
    let a = "u" > typeof self ? self : "u" > typeof window ? window : e.g;
    function l(e10) {
      return "object" == typeof e10 && null !== e10 || "function" == typeof e10;
    }
    let s = Promise, u = Promise.prototype.then, d = Promise.resolve.bind(s), c = Promise.reject.bind(s);
    function h(e10) {
      return new s(e10);
    }
    function b(e10, t10, r3) {
      return u.call(e10, t10, r3);
    }
    function f(e10, t10, r3) {
      b(b(e10, t10, r3), void 0, i);
    }
    function p(e10, t10) {
      f(e10, void 0, t10);
    }
    function m(e10) {
      b(e10, void 0, i);
    }
    let _ = (() => {
      let e10 = a && a.queueMicrotask;
      if ("function" == typeof e10) return e10;
      let t10 = d(void 0);
      return (e11) => b(t10, e11);
    })();
    function y(e10, t10, r3) {
      if ("function" != typeof e10) throw TypeError("Argument is not a function");
      return Function.prototype.apply.call(e10, t10, r3);
    }
    function g(e10, t10, r3) {
      try {
        var o2;
        return o2 = y(e10, t10, r3), d(o2);
      } catch (e11) {
        return c(e11);
      }
    }
    class v {
      constructor() {
        this._cursor = 0, this._size = 0, this._front = { _elements: [], _next: void 0 }, this._back = this._front, this._cursor = 0, this._size = 0;
      }
      get length() {
        return this._size;
      }
      push(e10) {
        let t10 = this._back, r3 = t10;
        16383 === t10._elements.length && (r3 = { _elements: [], _next: void 0 }), t10._elements.push(e10), r3 !== t10 && (this._back = r3, t10._next = r3), ++this._size;
      }
      shift() {
        let e10 = this._front, t10 = e10, r3 = this._cursor, o2 = r3 + 1, n2 = e10._elements, i2 = n2[r3];
        return 16384 === o2 && (t10 = e10._next, o2 = 0), --this._size, this._cursor = o2, e10 !== t10 && (this._front = t10), n2[r3] = void 0, i2;
      }
      forEach(e10) {
        let t10 = this._cursor, r3 = this._front, o2 = r3._elements;
        for (; !(t10 === o2.length && void 0 === r3._next || t10 === o2.length && (o2 = (r3 = r3._next)._elements, t10 = 0, 0 === o2.length)); ) e10(o2[t10]), ++t10;
      }
      peek() {
        let e10 = this._front, t10 = this._cursor;
        return e10._elements[t10];
      }
    }
    function w(e10, t10) {
      var r3, o2;
      e10._ownerReadableStream = t10, t10._reader = e10, "readable" === t10._state ? k(e10) : "closed" === t10._state ? (k(e10), P(e10)) : (r3 = e10, o2 = t10._storedError, k(r3), C(r3, o2));
    }
    function S(e10, t10) {
      return tQ(e10._ownerReadableStream, t10);
    }
    function R(e10) {
      var t10, r3;
      "readable" === e10._ownerReadableStream._state ? C(e10, TypeError("Reader was released and can no longer be used to monitor the stream's closedness")) : (t10 = e10, r3 = TypeError("Reader was released and can no longer be used to monitor the stream's closedness"), k(t10), C(t10, r3)), e10._ownerReadableStream._reader = void 0, e10._ownerReadableStream = void 0;
    }
    function T(e10) {
      return TypeError("Cannot " + e10 + " a stream using a released reader");
    }
    function k(e10) {
      e10._closedPromise = h((t10, r3) => {
        e10._closedPromise_resolve = t10, e10._closedPromise_reject = r3;
      });
    }
    function C(e10, t10) {
      void 0 !== e10._closedPromise_reject && (m(e10._closedPromise), e10._closedPromise_reject(t10), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0);
    }
    function P(e10) {
      void 0 !== e10._closedPromise_resolve && (e10._closedPromise_resolve(void 0), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0);
    }
    let q = n("[[AbortSteps]]"), E = n("[[ErrorSteps]]"), j = n("[[CancelSteps]]"), z = n("[[PullSteps]]"), O = Number.isFinite || function(e10) {
      return "number" == typeof e10 && isFinite(e10);
    }, x = Math.trunc || function(e10) {
      return e10 < 0 ? Math.ceil(e10) : Math.floor(e10);
    };
    function A(e10, t10) {
      var r3;
      if (void 0 !== e10 && "object" != typeof (r3 = e10) && "function" != typeof r3) throw TypeError(`${t10} is not an object.`);
    }
    function W(e10, t10) {
      if ("function" != typeof e10) throw TypeError(`${t10} is not a function.`);
    }
    function $(e10, t10) {
      if (("object" != typeof e10 || null === e10) && "function" != typeof e10) throw TypeError(`${t10} is not an object.`);
    }
    function B(e10, t10, r3) {
      if (void 0 === e10) throw TypeError(`Parameter ${t10} is required in '${r3}'.`);
    }
    function I(e10, t10, r3) {
      if (void 0 === e10) throw TypeError(`${t10} is required in '${r3}'.`);
    }
    function F(e10) {
      return Number(e10);
    }
    function L(e10, t10) {
      var r3, o2;
      let n2 = Number.MAX_SAFE_INTEGER, i2 = Number(e10);
      if (!O(i2 = 0 === (r3 = i2) ? 0 : r3)) throw TypeError(`${t10} is not a finite number`);
      if ((i2 = 0 === (o2 = x(i2)) ? 0 : o2) < 0 || i2 > n2) throw TypeError(`${t10} is outside the accepted range of 0 to ${n2}, inclusive`);
      return O(i2) && 0 !== i2 ? i2 : 0;
    }
    function M(e10, t10) {
      if (!tD(e10)) throw TypeError(`${t10} is not a ReadableStream.`);
    }
    function D(e10) {
      return new U(e10);
    }
    function N(e10, t10) {
      e10._reader._readRequests.push(t10);
    }
    function Q(e10, t10, r3) {
      let o2 = e10._reader._readRequests.shift();
      r3 ? o2._closeSteps() : o2._chunkSteps(t10);
    }
    function Y(e10) {
      return e10._reader._readRequests.length;
    }
    function H(e10) {
      let t10 = e10._reader;
      return void 0 !== t10 && !!V(t10);
    }
    class U {
      constructor(e10) {
        if (B(e10, 1, "ReadableStreamDefaultReader"), M(e10, "First parameter"), tN(e10)) throw TypeError("This stream has already been locked for exclusive reading by another reader");
        w(this, e10), this._readRequests = new v();
      }
      get closed() {
        return V(this) ? this._closedPromise : c(X("closed"));
      }
      cancel(e10) {
        return V(this) ? void 0 === this._ownerReadableStream ? c(T("cancel")) : S(this, e10) : c(X("cancel"));
      }
      read() {
        let e10, t10;
        if (!V(this)) return c(X("read"));
        if (void 0 === this._ownerReadableStream) return c(T("read from"));
        let r3 = h((r4, o2) => {
          e10 = r4, t10 = o2;
        });
        return G(this, { _chunkSteps: (t11) => e10({ value: t11, done: false }), _closeSteps: () => e10({ value: void 0, done: true }), _errorSteps: (e11) => t10(e11) }), r3;
      }
      releaseLock() {
        if (!V(this)) throw X("releaseLock");
        if (void 0 !== this._ownerReadableStream) {
          if (this._readRequests.length > 0) throw TypeError("Tried to release a reader lock when that reader has pending read() calls un-settled");
          R(this);
        }
      }
    }
    function V(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readRequests") && e10 instanceof U;
    }
    function G(e10, t10) {
      let r3 = e10._ownerReadableStream;
      r3._disturbed = true, "closed" === r3._state ? t10._closeSteps() : "errored" === r3._state ? t10._errorSteps(r3._storedError) : r3._readableStreamController[z](t10);
    }
    function X(e10) {
      return TypeError(`ReadableStreamDefaultReader.prototype.${e10} can only be used on a ReadableStreamDefaultReader`);
    }
    Object.defineProperties(U.prototype, { cancel: { enumerable: true }, read: { enumerable: true }, releaseLock: { enumerable: true }, closed: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(U.prototype, n.toStringTag, { value: "ReadableStreamDefaultReader", configurable: true }), "symbol" == typeof n.asyncIterator && Object.defineProperty(r2 = { [n.asyncIterator]() {
      return this;
    } }, n.asyncIterator, { enumerable: false });
    class K {
      constructor(e10, t10) {
        this._ongoingPromise = void 0, this._isFinished = false, this._reader = e10, this._preventCancel = t10;
      }
      next() {
        let e10 = () => this._nextSteps();
        return this._ongoingPromise = this._ongoingPromise ? b(this._ongoingPromise, e10, e10) : e10(), this._ongoingPromise;
      }
      return(e10) {
        let t10 = () => this._returnSteps(e10);
        return this._ongoingPromise ? b(this._ongoingPromise, t10, t10) : t10();
      }
      _nextSteps() {
        let e10, t10;
        if (this._isFinished) return Promise.resolve({ value: void 0, done: true });
        let r3 = this._reader;
        if (void 0 === r3._ownerReadableStream) return c(T("iterate"));
        let o2 = h((r4, o3) => {
          e10 = r4, t10 = o3;
        });
        return G(r3, { _chunkSteps: (t11) => {
          this._ongoingPromise = void 0, _(() => e10({ value: t11, done: false }));
        }, _closeSteps: () => {
          this._ongoingPromise = void 0, this._isFinished = true, R(r3), e10({ value: void 0, done: true });
        }, _errorSteps: (e11) => {
          this._ongoingPromise = void 0, this._isFinished = true, R(r3), t10(e11);
        } }), o2;
      }
      _returnSteps(e10) {
        if (this._isFinished) return Promise.resolve({ value: e10, done: true });
        this._isFinished = true;
        let t10 = this._reader;
        if (void 0 === t10._ownerReadableStream) return c(T("finish iterating"));
        if (!this._preventCancel) {
          let r3 = S(t10, e10);
          return R(t10), b(r3, () => ({ value: e10, done: true }), void 0);
        }
        return R(t10), d({ value: e10, done: true });
      }
    }
    let J = { next() {
      return Z(this) ? this._asyncIteratorImpl.next() : c(ee("next"));
    }, return(e10) {
      return Z(this) ? this._asyncIteratorImpl.return(e10) : c(ee("return"));
    } };
    function Z(e10) {
      if (!l(e10) || !Object.prototype.hasOwnProperty.call(e10, "_asyncIteratorImpl")) return false;
      try {
        return e10._asyncIteratorImpl instanceof K;
      } catch (e11) {
        return false;
      }
    }
    function ee(e10) {
      return TypeError(`ReadableStreamAsyncIterator.${e10} can only be used on a ReadableSteamAsyncIterator`);
    }
    void 0 !== r2 && Object.setPrototypeOf(J, r2);
    let et = Number.isNaN || function(e10) {
      return e10 != e10;
    };
    function er(e10) {
      return e10.slice();
    }
    function eo(e10, t10, r3, o2, n2) {
      new Uint8Array(e10).set(new Uint8Array(r3, o2, n2), t10);
    }
    function en(e10, t10, r3) {
      if (e10.slice) return e10.slice(t10, r3);
      let o2 = r3 - t10, n2 = new ArrayBuffer(o2);
      return eo(n2, 0, e10, t10, o2), n2;
    }
    function ei(e10) {
      return new Uint8Array(en(e10.buffer, e10.byteOffset, e10.byteOffset + e10.byteLength));
    }
    function ea(e10) {
      let t10 = e10._queue.shift();
      return e10._queueTotalSize -= t10.size, e10._queueTotalSize < 0 && (e10._queueTotalSize = 0), t10.value;
    }
    function el(e10, t10, r3) {
      if ("number" != typeof r3 || et(r3) || r3 < 0 || 1 / 0 === r3) throw RangeError("Size must be a finite, non-NaN, non-negative number.");
      e10._queue.push({ value: t10, size: r3 }), e10._queueTotalSize += r3;
    }
    function es(e10) {
      e10._queue = new v(), e10._queueTotalSize = 0;
    }
    class eu {
      constructor() {
        throw TypeError("Illegal constructor");
      }
      get view() {
        if (!eh(this)) throw eA("view");
        return this._view;
      }
      respond(e10) {
        if (!eh(this)) throw eA("respond");
        if (B(e10, 1, "respond"), e10 = L(e10, "First parameter"), void 0 === this._associatedReadableByteStreamController) throw TypeError("This BYOB request has been invalidated");
        this._view.buffer, ez(this._associatedReadableByteStreamController, e10);
      }
      respondWithNewView(e10) {
        if (!eh(this)) throw eA("respondWithNewView");
        if (B(e10, 1, "respondWithNewView"), !ArrayBuffer.isView(e10)) throw TypeError("You can only respond with array buffer views");
        if (void 0 === this._associatedReadableByteStreamController) throw TypeError("This BYOB request has been invalidated");
        e10.buffer, eO(this._associatedReadableByteStreamController, e10);
      }
    }
    Object.defineProperties(eu.prototype, { respond: { enumerable: true }, respondWithNewView: { enumerable: true }, view: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(eu.prototype, n.toStringTag, { value: "ReadableStreamBYOBRequest", configurable: true });
    class ed {
      constructor() {
        throw TypeError("Illegal constructor");
      }
      get byobRequest() {
        if (!ec(this)) throw eW("byobRequest");
        return eE(this);
      }
      get desiredSize() {
        if (!ec(this)) throw eW("desiredSize");
        return ej(this);
      }
      close() {
        if (!ec(this)) throw eW("close");
        if (this._closeRequested) throw TypeError("The stream has already been closed; do not close it again!");
        let e10 = this._controlledReadableByteStream._state;
        if ("readable" !== e10) throw TypeError(`The stream (in ${e10} state) is not in the readable state and cannot be closed`);
        eC(this);
      }
      enqueue(e10) {
        if (!ec(this)) throw eW("enqueue");
        if (B(e10, 1, "enqueue"), !ArrayBuffer.isView(e10)) throw TypeError("chunk must be an array buffer view");
        if (0 === e10.byteLength) throw TypeError("chunk must have non-zero byteLength");
        if (0 === e10.buffer.byteLength) throw TypeError("chunk's buffer must have non-zero byteLength");
        if (this._closeRequested) throw TypeError("stream is closed or draining");
        let t10 = this._controlledReadableByteStream._state;
        if ("readable" !== t10) throw TypeError(`The stream (in ${t10} state) is not in the readable state and cannot be enqueued to`);
        eP(this, e10);
      }
      error(e10) {
        if (!ec(this)) throw eW("error");
        eq(this, e10);
      }
      [j](e10) {
        ef(this), es(this);
        let t10 = this._cancelAlgorithm(e10);
        return ek(this), t10;
      }
      [z](e10) {
        let t10 = this._controlledReadableByteStream;
        if (this._queueTotalSize > 0) {
          let t11 = this._queue.shift();
          this._queueTotalSize -= t11.byteLength, ev(this);
          let r4 = new Uint8Array(t11.buffer, t11.byteOffset, t11.byteLength);
          return void e10._chunkSteps(r4);
        }
        let r3 = this._autoAllocateChunkSize;
        if (void 0 !== r3) {
          let t11;
          try {
            t11 = new ArrayBuffer(r3);
          } catch (t12) {
            return void e10._errorSteps(t12);
          }
          let o2 = { buffer: t11, bufferByteLength: r3, byteOffset: 0, byteLength: r3, bytesFilled: 0, elementSize: 1, viewConstructor: Uint8Array, readerType: "default" };
          this._pendingPullIntos.push(o2);
        }
        N(t10, e10), eb(this);
      }
    }
    function ec(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledReadableByteStream") && e10 instanceof ed;
    }
    function eh(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_associatedReadableByteStreamController") && e10 instanceof eu;
    }
    function eb(e10) {
      let t10;
      if ("readable" === (t10 = e10._controlledReadableByteStream)._state && !e10._closeRequested && e10._started && (H(t10) && Y(t10) > 0 || eI(t10) && eB(t10) > 0 || ej(e10) > 0)) {
        if (e10._pulling) return void (e10._pullAgain = true);
        e10._pulling = true, f(e10._pullAlgorithm(), () => {
          e10._pulling = false, e10._pullAgain && (e10._pullAgain = false, eb(e10));
        }, (t11) => {
          eq(e10, t11);
        });
      }
    }
    function ef(e10) {
      ew(e10), e10._pendingPullIntos = new v();
    }
    function ep(e10, t10) {
      var r3;
      let o2, n2 = false;
      "closed" === e10._state && (n2 = true);
      let i2 = em(t10);
      "default" === t10.readerType ? Q(e10, i2, n2) : (r3 = n2, o2 = e10._reader._readIntoRequests.shift(), r3 ? o2._closeSteps(i2) : o2._chunkSteps(i2));
    }
    function em(e10) {
      let t10 = e10.bytesFilled, r3 = e10.elementSize;
      return new e10.viewConstructor(e10.buffer, e10.byteOffset, t10 / r3);
    }
    function e_(e10, t10, r3, o2) {
      e10._queue.push({ buffer: t10, byteOffset: r3, byteLength: o2 }), e10._queueTotalSize += o2;
    }
    function ey(e10, t10) {
      let r3 = t10.elementSize, o2 = t10.bytesFilled - t10.bytesFilled % r3, n2 = Math.min(e10._queueTotalSize, t10.byteLength - t10.bytesFilled), i2 = t10.bytesFilled + n2, a2 = i2 - i2 % r3, l2 = n2, s2 = false;
      a2 > o2 && (l2 = a2 - t10.bytesFilled, s2 = true);
      let u2 = e10._queue;
      for (; l2 > 0; ) {
        let r4 = u2.peek(), o3 = Math.min(l2, r4.byteLength), n3 = t10.byteOffset + t10.bytesFilled;
        eo(t10.buffer, n3, r4.buffer, r4.byteOffset, o3), r4.byteLength === o3 ? u2.shift() : (r4.byteOffset += o3, r4.byteLength -= o3), e10._queueTotalSize -= o3, eg(e10, o3, t10), l2 -= o3;
      }
      return s2;
    }
    function eg(e10, t10, r3) {
      r3.bytesFilled += t10;
    }
    function ev(e10) {
      0 === e10._queueTotalSize && e10._closeRequested ? (ek(e10), tY(e10._controlledReadableByteStream)) : eb(e10);
    }
    function ew(e10) {
      null !== e10._byobRequest && (e10._byobRequest._associatedReadableByteStreamController = void 0, e10._byobRequest._view = null, e10._byobRequest = null);
    }
    function eS(e10) {
      for (; e10._pendingPullIntos.length > 0; ) {
        if (0 === e10._queueTotalSize) return;
        let t10 = e10._pendingPullIntos.peek();
        ey(e10, t10) && (eT(e10), ep(e10._controlledReadableByteStream, t10));
      }
    }
    function eR(e10, t10) {
      let r3 = e10._pendingPullIntos.peek();
      ew(e10), "closed" === e10._controlledReadableByteStream._state ? (function(e11) {
        let t11 = e11._controlledReadableByteStream;
        if (eI(t11)) for (; eB(t11) > 0; ) ep(t11, eT(e11));
      })(e10) : (function(e11, t11, r4) {
        if (eg(0, t11, r4), r4.bytesFilled < r4.elementSize) return;
        eT(e11);
        let o2 = r4.bytesFilled % r4.elementSize;
        if (o2 > 0) {
          let t12 = r4.byteOffset + r4.bytesFilled, n2 = en(r4.buffer, t12 - o2, t12);
          e_(e11, n2, 0, n2.byteLength);
        }
        r4.bytesFilled -= o2, ep(e11._controlledReadableByteStream, r4), eS(e11);
      })(e10, t10, r3), eb(e10);
    }
    function eT(e10) {
      return e10._pendingPullIntos.shift();
    }
    function ek(e10) {
      e10._pullAlgorithm = void 0, e10._cancelAlgorithm = void 0;
    }
    function eC(e10) {
      let t10 = e10._controlledReadableByteStream;
      if (!e10._closeRequested && "readable" === t10._state) if (e10._queueTotalSize > 0) e10._closeRequested = true;
      else {
        if (e10._pendingPullIntos.length > 0 && e10._pendingPullIntos.peek().bytesFilled > 0) {
          let t11 = TypeError("Insufficient bytes to fill elements in the given buffer");
          throw eq(e10, t11), t11;
        }
        ek(e10), tY(t10);
      }
    }
    function eP(e10, t10) {
      let r3 = e10._controlledReadableByteStream;
      if (e10._closeRequested || "readable" !== r3._state) return;
      let o2 = t10.buffer, n2 = t10.byteOffset, i2 = t10.byteLength;
      if (e10._pendingPullIntos.length > 0) {
        let t11 = e10._pendingPullIntos.peek();
        t11.buffer, t11.buffer = t11.buffer;
      }
      (ew(e10), H(r3)) ? 0 === Y(r3) ? e_(e10, o2, n2, i2) : (e10._pendingPullIntos.length > 0 && eT(e10), Q(r3, new Uint8Array(o2, n2, i2), false)) : eI(r3) ? (e_(e10, o2, n2, i2), eS(e10)) : e_(e10, o2, n2, i2), eb(e10);
    }
    function eq(e10, t10) {
      let r3 = e10._controlledReadableByteStream;
      "readable" === r3._state && (ef(e10), es(e10), ek(e10), tH(r3, t10));
    }
    function eE(e10) {
      if (null === e10._byobRequest && e10._pendingPullIntos.length > 0) {
        let t10 = e10._pendingPullIntos.peek(), r3 = new Uint8Array(t10.buffer, t10.byteOffset + t10.bytesFilled, t10.byteLength - t10.bytesFilled), o2 = Object.create(eu.prototype);
        o2._associatedReadableByteStreamController = e10, o2._view = r3, e10._byobRequest = o2;
      }
      return e10._byobRequest;
    }
    function ej(e10) {
      let t10 = e10._controlledReadableByteStream._state;
      return "errored" === t10 ? null : "closed" === t10 ? 0 : e10._strategyHWM - e10._queueTotalSize;
    }
    function ez(e10, t10) {
      let r3 = e10._pendingPullIntos.peek();
      if ("closed" === e10._controlledReadableByteStream._state) {
        if (0 !== t10) throw TypeError("bytesWritten must be 0 when calling respond() on a closed stream");
      } else {
        if (0 === t10) throw TypeError("bytesWritten must be greater than 0 when calling respond() on a readable stream");
        if (r3.bytesFilled + t10 > r3.byteLength) throw RangeError("bytesWritten out of range");
      }
      r3.buffer = r3.buffer, eR(e10, t10);
    }
    function eO(e10, t10) {
      let r3 = e10._pendingPullIntos.peek();
      if ("closed" === e10._controlledReadableByteStream._state) {
        if (0 !== t10.byteLength) throw TypeError("The view's length must be 0 when calling respondWithNewView() on a closed stream");
      } else if (0 === t10.byteLength) throw TypeError("The view's length must be greater than 0 when calling respondWithNewView() on a readable stream");
      if (r3.byteOffset + r3.bytesFilled !== t10.byteOffset) throw RangeError("The region specified by view does not match byobRequest");
      if (r3.bufferByteLength !== t10.buffer.byteLength) throw RangeError("The buffer of view has different capacity than byobRequest");
      if (r3.bytesFilled + t10.byteLength > r3.byteLength) throw RangeError("The region specified by view is larger than byobRequest");
      let o2 = t10.byteLength;
      r3.buffer = t10.buffer, eR(e10, o2);
    }
    function ex(e10, t10, r3, o2, n2, i2, a2) {
      t10._controlledReadableByteStream = e10, t10._pullAgain = false, t10._pulling = false, t10._byobRequest = null, t10._queue = t10._queueTotalSize = void 0, es(t10), t10._closeRequested = false, t10._started = false, t10._strategyHWM = i2, t10._pullAlgorithm = o2, t10._cancelAlgorithm = n2, t10._autoAllocateChunkSize = a2, t10._pendingPullIntos = new v(), e10._readableStreamController = t10, f(d(r3()), () => {
        t10._started = true, eb(t10);
      }, (e11) => {
        eq(t10, e11);
      });
    }
    function eA(e10) {
      return TypeError(`ReadableStreamBYOBRequest.prototype.${e10} can only be used on a ReadableStreamBYOBRequest`);
    }
    function eW(e10) {
      return TypeError(`ReadableByteStreamController.prototype.${e10} can only be used on a ReadableByteStreamController`);
    }
    function e$(e10, t10) {
      e10._reader._readIntoRequests.push(t10);
    }
    function eB(e10) {
      return e10._reader._readIntoRequests.length;
    }
    function eI(e10) {
      let t10 = e10._reader;
      return void 0 !== t10 && !!eL(t10);
    }
    Object.defineProperties(ed.prototype, { close: { enumerable: true }, enqueue: { enumerable: true }, error: { enumerable: true }, byobRequest: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(ed.prototype, n.toStringTag, { value: "ReadableByteStreamController", configurable: true });
    class eF {
      constructor(e10) {
        if (B(e10, 1, "ReadableStreamBYOBReader"), M(e10, "First parameter"), tN(e10)) throw TypeError("This stream has already been locked for exclusive reading by another reader");
        if (!ec(e10._readableStreamController)) throw TypeError("Cannot construct a ReadableStreamBYOBReader for a stream not constructed with a byte source");
        w(this, e10), this._readIntoRequests = new v();
      }
      get closed() {
        return eL(this) ? this._closedPromise : c(eD("closed"));
      }
      cancel(e10) {
        return eL(this) ? void 0 === this._ownerReadableStream ? c(T("cancel")) : S(this, e10) : c(eD("cancel"));
      }
      read(e10) {
        let t10, r3;
        if (!eL(this)) return c(eD("read"));
        if (!ArrayBuffer.isView(e10)) return c(TypeError("view must be an array buffer view"));
        if (0 === e10.byteLength) return c(TypeError("view must have non-zero byteLength"));
        if (0 === e10.buffer.byteLength) return c(TypeError("view's buffer must have non-zero byteLength"));
        if (e10.buffer, void 0 === this._ownerReadableStream) return c(T("read from"));
        let o2 = h((e11, o3) => {
          t10 = e11, r3 = o3;
        });
        return eM(this, e10, { _chunkSteps: (e11) => t10({ value: e11, done: false }), _closeSteps: (e11) => t10({ value: e11, done: true }), _errorSteps: (e11) => r3(e11) }), o2;
      }
      releaseLock() {
        if (!eL(this)) throw eD("releaseLock");
        if (void 0 !== this._ownerReadableStream) {
          if (this._readIntoRequests.length > 0) throw TypeError("Tried to release a reader lock when that reader has pending read() calls un-settled");
          R(this);
        }
      }
    }
    function eL(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readIntoRequests") && e10 instanceof eF;
    }
    function eM(e10, t10, r3) {
      let o2 = e10._ownerReadableStream;
      o2._disturbed = true, "errored" === o2._state ? r3._errorSteps(o2._storedError) : (function(e11, t11, r4) {
        let o3 = e11._controlledReadableByteStream, n2 = 1;
        t11.constructor !== DataView && (n2 = t11.constructor.BYTES_PER_ELEMENT);
        let i2 = t11.constructor, a2 = t11.buffer, l2 = { buffer: a2, bufferByteLength: a2.byteLength, byteOffset: t11.byteOffset, byteLength: t11.byteLength, bytesFilled: 0, elementSize: n2, viewConstructor: i2, readerType: "byob" };
        if (e11._pendingPullIntos.length > 0) return e11._pendingPullIntos.push(l2), e$(o3, r4);
        if ("closed" !== o3._state) {
          if (e11._queueTotalSize > 0) {
            if (ey(e11, l2)) {
              let t12 = em(l2);
              return ev(e11), r4._chunkSteps(t12);
            }
            if (e11._closeRequested) {
              let t12 = TypeError("Insufficient bytes to fill elements in the given buffer");
              return eq(e11, t12), r4._errorSteps(t12);
            }
          }
          e11._pendingPullIntos.push(l2), e$(o3, r4), eb(e11);
        } else {
          let e12 = new i2(l2.buffer, l2.byteOffset, 0);
          r4._closeSteps(e12);
        }
      })(o2._readableStreamController, t10, r3);
    }
    function eD(e10) {
      return TypeError(`ReadableStreamBYOBReader.prototype.${e10} can only be used on a ReadableStreamBYOBReader`);
    }
    function eN(e10, t10) {
      let { highWaterMark: r3 } = e10;
      if (void 0 === r3) return t10;
      if (et(r3) || r3 < 0) throw RangeError("Invalid highWaterMark");
      return r3;
    }
    function eQ(e10) {
      let { size: t10 } = e10;
      return t10 || (() => 1);
    }
    function eY(e10, t10) {
      var r3;
      A(e10, t10);
      let o2 = null == e10 ? void 0 : e10.highWaterMark, n2 = null == e10 ? void 0 : e10.size;
      return { highWaterMark: void 0 === o2 ? void 0 : F(o2), size: void 0 === n2 ? void 0 : (W(r3 = n2, `${t10} has member 'size' that`), (e11) => F(r3(e11))) };
    }
    function eH(e10, t10) {
      if (!eX(e10)) throw TypeError(`${t10} is not a WritableStream.`);
    }
    Object.defineProperties(eF.prototype, { cancel: { enumerable: true }, read: { enumerable: true }, releaseLock: { enumerable: true }, closed: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(eF.prototype, n.toStringTag, { value: "ReadableStreamBYOBReader", configurable: true });
    let eU = "function" == typeof AbortController;
    class eV {
      constructor(e10 = {}, t10 = {}) {
        var r3, o2, n2;
        let i2, a2, l2, s2, u2, c2, h2, b2, f2, p2;
        void 0 === e10 ? e10 = null : $(e10, "First parameter");
        let m2 = eY(t10, "Second parameter"), _2 = (o2 = "First parameter", A(r3 = e10, o2), i2 = null == r3 ? void 0 : r3.abort, a2 = null == r3 ? void 0 : r3.close, l2 = null == r3 ? void 0 : r3.start, s2 = null == r3 ? void 0 : r3.type, u2 = null == r3 ? void 0 : r3.write, { abort: void 0 === i2 ? void 0 : (W(i2, `${o2} has member 'abort' that`), (e11) => g(i2, r3, [e11])), close: void 0 === a2 ? void 0 : (W(a2, `${o2} has member 'close' that`), () => g(a2, r3, [])), start: void 0 === l2 ? void 0 : (W(l2, `${o2} has member 'start' that`), (e11) => y(l2, r3, [e11])), write: void 0 === u2 ? void 0 : (W(u2, `${o2} has member 'write' that`), (e11, t11) => g(u2, r3, [e11, t11])), type: s2 });
        if (eG(this), void 0 !== _2.type) throw RangeError("Invalid type is specified");
        let v2 = eQ(m2);
        n2 = eN(m2, 1), c2 = Object.create(to.prototype), h2 = () => {
        }, b2 = () => d(void 0), f2 = () => d(void 0), p2 = () => d(void 0), void 0 !== _2.start && (h2 = () => _2.start(c2)), void 0 !== _2.write && (b2 = (e11) => _2.write(e11, c2)), void 0 !== _2.close && (f2 = () => _2.close()), void 0 !== _2.abort && (p2 = (e11) => _2.abort(e11)), ti(this, c2, h2, b2, f2, p2, n2, v2);
      }
      get locked() {
        if (!eX(this)) throw tc("locked");
        return eK(this);
      }
      abort(e10) {
        return eX(this) ? eK(this) ? c(TypeError("Cannot abort a stream that already has a writer")) : eJ(this, e10) : c(tc("abort"));
      }
      close() {
        return eX(this) ? eK(this) ? c(TypeError("Cannot close a stream that already has a writer")) : e8(this) ? c(TypeError("Cannot close an already-closing stream")) : eZ(this) : c(tc("close"));
      }
      getWriter() {
        var e10;
        if (!eX(this)) throw tc("getWriter");
        return e10 = this, new e7(e10);
      }
    }
    function eG(e10) {
      e10._state = "writable", e10._storedError = void 0, e10._writer = void 0, e10._writableStreamController = void 0, e10._writeRequests = new v(), e10._inFlightWriteRequest = void 0, e10._closeRequest = void 0, e10._inFlightCloseRequest = void 0, e10._pendingAbortRequest = void 0, e10._backpressure = false;
    }
    function eX(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_writableStreamController") && e10 instanceof eV;
    }
    function eK(e10) {
      return void 0 !== e10._writer;
    }
    function eJ(e10, t10) {
      var r3;
      if ("closed" === e10._state || "errored" === e10._state) return d(void 0);
      e10._writableStreamController._abortReason = t10, null == (r3 = e10._writableStreamController._abortController) || r3.abort();
      let o2 = e10._state;
      if ("closed" === o2 || "errored" === o2) return d(void 0);
      if (void 0 !== e10._pendingAbortRequest) return e10._pendingAbortRequest._promise;
      let n2 = false;
      "erroring" === o2 && (n2 = true, t10 = void 0);
      let i2 = h((r4, o3) => {
        e10._pendingAbortRequest = { _promise: void 0, _resolve: r4, _reject: o3, _reason: t10, _wasAlreadyErroring: n2 };
      });
      return e10._pendingAbortRequest._promise = i2, n2 || e1(e10, t10), i2;
    }
    function eZ(e10) {
      var t10;
      let r3 = e10._state;
      if ("closed" === r3 || "errored" === r3) return c(TypeError(`The stream (in ${r3} state) is not in the writable state and cannot be closed`));
      let o2 = h((t11, r4) => {
        e10._closeRequest = { _resolve: t11, _reject: r4 };
      }), n2 = e10._writer;
      return void 0 !== n2 && e10._backpressure && "writable" === r3 && tw(n2), el(t10 = e10._writableStreamController, tr, 0), ts(t10), o2;
    }
    function e0(e10, t10) {
      "writable" !== e10._state ? e5(e10) : e1(e10, t10);
    }
    function e1(e10, t10) {
      let r3 = e10._writableStreamController;
      e10._state = "erroring", e10._storedError = t10;
      let o2 = e10._writer;
      void 0 !== o2 && e9(o2, t10), void 0 === e10._inFlightWriteRequest && void 0 === e10._inFlightCloseRequest && r3._started && e5(e10);
    }
    function e5(e10) {
      e10._state = "errored", e10._writableStreamController[E]();
      let t10 = e10._storedError;
      if (e10._writeRequests.forEach((e11) => {
        e11._reject(t10);
      }), e10._writeRequests = new v(), void 0 === e10._pendingAbortRequest) return void e2(e10);
      let r3 = e10._pendingAbortRequest;
      (e10._pendingAbortRequest = void 0, r3._wasAlreadyErroring) ? (r3._reject(t10), e2(e10)) : f(e10._writableStreamController[q](r3._reason), () => {
        r3._resolve(), e2(e10);
      }, (t11) => {
        r3._reject(t11), e2(e10);
      });
    }
    function e8(e10) {
      return void 0 !== e10._closeRequest || void 0 !== e10._inFlightCloseRequest;
    }
    function e2(e10) {
      void 0 !== e10._closeRequest && (e10._closeRequest._reject(e10._storedError), e10._closeRequest = void 0);
      let t10 = e10._writer;
      void 0 !== t10 && tm(t10, e10._storedError);
    }
    function e3(e10, t10) {
      let r3 = e10._writer;
      void 0 !== r3 && t10 !== e10._backpressure && (t10 ? ty(r3) : tw(r3)), e10._backpressure = t10;
    }
    Object.defineProperties(eV.prototype, { abort: { enumerable: true }, close: { enumerable: true }, getWriter: { enumerable: true }, locked: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(eV.prototype, n.toStringTag, { value: "WritableStream", configurable: true });
    class e7 {
      constructor(e10) {
        var t10, r3, o2, n2;
        if (B(e10, 1, "WritableStreamDefaultWriter"), eH(e10, "First parameter"), eK(e10)) throw TypeError("This stream has already been locked for exclusive writing by another writer");
        this._ownerWritableStream = e10, e10._writer = this;
        let i2 = e10._state;
        if ("writable" === i2) {
          !e8(e10) && e10._backpressure ? ty(this) : (t10 = this, ty(t10), tw(t10)), tp(this);
        } else if ("erroring" === i2) tg(this, e10._storedError), tp(this);
        else if ("closed" === i2) {
          r3 = this, ty(r3), tw(r3), tp(this), t_(this);
        } else {
          let t11 = e10._storedError;
          tg(this, t11), o2 = this, n2 = t11, tp(o2), tm(o2, n2);
        }
      }
      get closed() {
        return e6(this) ? this._closedPromise : c(tb("closed"));
      }
      get desiredSize() {
        let e10, t10;
        if (!e6(this)) throw tb("desiredSize");
        if (void 0 === this._ownerWritableStream) throw tf("desiredSize");
        return "errored" === (t10 = (e10 = this._ownerWritableStream)._state) || "erroring" === t10 ? null : "closed" === t10 ? 0 : tl(e10._writableStreamController);
      }
      get ready() {
        return e6(this) ? this._readyPromise : c(tb("ready"));
      }
      abort(e10) {
        return e6(this) ? void 0 === this._ownerWritableStream ? c(tf("abort")) : eJ(this._ownerWritableStream, e10) : c(tb("abort"));
      }
      close() {
        if (!e6(this)) return c(tb("close"));
        let e10 = this._ownerWritableStream;
        return void 0 === e10 ? c(tf("close")) : e8(e10) ? c(TypeError("Cannot close an already-closing stream")) : e4(this);
      }
      releaseLock() {
        if (!e6(this)) throw tb("releaseLock");
        void 0 !== this._ownerWritableStream && te(this);
      }
      write(e10) {
        return e6(this) ? void 0 === this._ownerWritableStream ? c(tf("write to")) : tt(this, e10) : c(tb("write"));
      }
    }
    function e6(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_ownerWritableStream") && e10 instanceof e7;
    }
    function e4(e10) {
      return eZ(e10._ownerWritableStream);
    }
    function e9(e10, t10) {
      "pending" === e10._readyPromiseState ? tv(e10, t10) : tg(e10, t10);
    }
    function te(e10) {
      var t10, r3, o2, n2;
      let i2 = e10._ownerWritableStream, a2 = TypeError("Writer was released and can no longer be used to monitor the stream's closedness");
      e9(e10, a2), t10 = e10, r3 = a2, "pending" === t10._closedPromiseState ? tm(t10, r3) : (o2 = t10, n2 = r3, tp(o2), tm(o2, n2)), i2._writer = void 0, e10._ownerWritableStream = void 0;
    }
    function tt(e10, t10) {
      let r3 = e10._ownerWritableStream, o2 = r3._writableStreamController, n2 = (function(e11, t11) {
        try {
          return e11._strategySizeAlgorithm(t11);
        } catch (t12) {
          return tu(e11, t12), 1;
        }
      })(o2, t10);
      if (r3 !== e10._ownerWritableStream) return c(tf("write to"));
      let i2 = r3._state;
      if ("errored" === i2) return c(r3._storedError);
      if (e8(r3) || "closed" === i2) return c(TypeError("The stream is closing or closed and cannot be written to"));
      if ("erroring" === i2) return c(r3._storedError);
      let a2 = h((e11, t11) => {
        r3._writeRequests.push({ _resolve: e11, _reject: t11 });
      });
      return (function(e11, t11, r4) {
        try {
          el(e11, t11, r4);
        } catch (t12) {
          return void tu(e11, t12);
        }
        let o3 = e11._controlledWritableStream;
        e8(o3) || "writable" !== o3._state || e3(o3, 0 >= tl(e11)), ts(e11);
      })(o2, t10, n2), a2;
    }
    Object.defineProperties(e7.prototype, { abort: { enumerable: true }, close: { enumerable: true }, releaseLock: { enumerable: true }, write: { enumerable: true }, closed: { enumerable: true }, desiredSize: { enumerable: true }, ready: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(e7.prototype, n.toStringTag, { value: "WritableStreamDefaultWriter", configurable: true });
    let tr = {};
    class to {
      constructor() {
        throw TypeError("Illegal constructor");
      }
      get abortReason() {
        if (!tn(this)) throw th("abortReason");
        return this._abortReason;
      }
      get signal() {
        if (!tn(this)) throw th("signal");
        if (void 0 === this._abortController) throw TypeError("WritableStreamDefaultController.prototype.signal is not supported");
        return this._abortController.signal;
      }
      error(e10) {
        if (!tn(this)) throw th("error");
        "writable" === this._controlledWritableStream._state && td(this, e10);
      }
      [q](e10) {
        let t10 = this._abortAlgorithm(e10);
        return ta(this), t10;
      }
      [E]() {
        es(this);
      }
    }
    function tn(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledWritableStream") && e10 instanceof to;
    }
    function ti(e10, t10, r3, o2, n2, i2, a2, l2) {
      t10._controlledWritableStream = e10, e10._writableStreamController = t10, t10._queue = void 0, t10._queueTotalSize = void 0, es(t10), t10._abortReason = void 0, t10._abortController = (function() {
        if (eU) return new AbortController();
      })(), t10._started = false, t10._strategySizeAlgorithm = l2, t10._strategyHWM = a2, t10._writeAlgorithm = o2, t10._closeAlgorithm = n2, t10._abortAlgorithm = i2, e3(e10, 0 >= tl(t10)), f(d(r3()), () => {
        t10._started = true, ts(t10);
      }, (r4) => {
        t10._started = true, e0(e10, r4);
      });
    }
    function ta(e10) {
      e10._writeAlgorithm = void 0, e10._closeAlgorithm = void 0, e10._abortAlgorithm = void 0, e10._strategySizeAlgorithm = void 0;
    }
    function tl(e10) {
      return e10._strategyHWM - e10._queueTotalSize;
    }
    function ts(e10) {
      let t10, r3, o2, n2 = e10._controlledWritableStream;
      if (!e10._started || void 0 !== n2._inFlightWriteRequest) return;
      if ("erroring" === n2._state) return void e5(n2);
      if (0 === e10._queue.length) return;
      let i2 = e10._queue.peek().value;
      i2 === tr ? ((t10 = e10._controlledWritableStream)._inFlightCloseRequest = t10._closeRequest, t10._closeRequest = void 0, ea(e10), r3 = e10._closeAlgorithm(), ta(e10), f(r3, () => {
        let e11;
        t10._inFlightCloseRequest._resolve(void 0), t10._inFlightCloseRequest = void 0, "erroring" === t10._state && (t10._storedError = void 0, void 0 !== t10._pendingAbortRequest && (t10._pendingAbortRequest._resolve(), t10._pendingAbortRequest = void 0)), t10._state = "closed", void 0 !== (e11 = t10._writer) && t_(e11);
      }, (e11) => {
        t10._inFlightCloseRequest._reject(e11), t10._inFlightCloseRequest = void 0, void 0 !== t10._pendingAbortRequest && (t10._pendingAbortRequest._reject(e11), t10._pendingAbortRequest = void 0), e0(t10, e11);
      })) : ((o2 = e10._controlledWritableStream)._inFlightWriteRequest = o2._writeRequests.shift(), f(e10._writeAlgorithm(i2), () => {
        o2._inFlightWriteRequest._resolve(void 0), o2._inFlightWriteRequest = void 0;
        let t11 = o2._state;
        ea(e10), e8(o2) || "writable" !== t11 || e3(o2, 0 >= tl(e10)), ts(e10);
      }, (t11) => {
        "writable" === o2._state && ta(e10), o2._inFlightWriteRequest._reject(t11), o2._inFlightWriteRequest = void 0, e0(o2, t11);
      }));
    }
    function tu(e10, t10) {
      "writable" === e10._controlledWritableStream._state && td(e10, t10);
    }
    function td(e10, t10) {
      let r3 = e10._controlledWritableStream;
      ta(e10), e1(r3, t10);
    }
    function tc(e10) {
      return TypeError(`WritableStream.prototype.${e10} can only be used on a WritableStream`);
    }
    function th(e10) {
      return TypeError(`WritableStreamDefaultController.prototype.${e10} can only be used on a WritableStreamDefaultController`);
    }
    function tb(e10) {
      return TypeError(`WritableStreamDefaultWriter.prototype.${e10} can only be used on a WritableStreamDefaultWriter`);
    }
    function tf(e10) {
      return TypeError("Cannot " + e10 + " a stream using a released writer");
    }
    function tp(e10) {
      e10._closedPromise = h((t10, r3) => {
        e10._closedPromise_resolve = t10, e10._closedPromise_reject = r3, e10._closedPromiseState = "pending";
      });
    }
    function tm(e10, t10) {
      void 0 !== e10._closedPromise_reject && (m(e10._closedPromise), e10._closedPromise_reject(t10), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0, e10._closedPromiseState = "rejected");
    }
    function t_(e10) {
      void 0 !== e10._closedPromise_resolve && (e10._closedPromise_resolve(void 0), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0, e10._closedPromiseState = "resolved");
    }
    function ty(e10) {
      e10._readyPromise = h((t10, r3) => {
        e10._readyPromise_resolve = t10, e10._readyPromise_reject = r3;
      }), e10._readyPromiseState = "pending";
    }
    function tg(e10, t10) {
      ty(e10), tv(e10, t10);
    }
    function tv(e10, t10) {
      void 0 !== e10._readyPromise_reject && (m(e10._readyPromise), e10._readyPromise_reject(t10), e10._readyPromise_resolve = void 0, e10._readyPromise_reject = void 0, e10._readyPromiseState = "rejected");
    }
    function tw(e10) {
      void 0 !== e10._readyPromise_resolve && (e10._readyPromise_resolve(void 0), e10._readyPromise_resolve = void 0, e10._readyPromise_reject = void 0, e10._readyPromiseState = "fulfilled");
    }
    Object.defineProperties(to.prototype, { abortReason: { enumerable: true }, signal: { enumerable: true }, error: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(to.prototype, n.toStringTag, { value: "WritableStreamDefaultController", configurable: true });
    let tS = "u" > typeof DOMException ? DOMException : void 0, tR = !(function(e10) {
      if ("function" != typeof e10 && "object" != typeof e10) return false;
      try {
        return new e10(), true;
      } catch (e11) {
        return false;
      }
    })(tS) ? ((o = function(e10, t10) {
      this.message = e10 || "", this.name = t10 || "Error", Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
    }).prototype = Object.create(Error.prototype), Object.defineProperty(o.prototype, "constructor", { value: o, writable: true, configurable: true }), o) : tS;
    function tT(e10, t10, r3, o2, n2, a2) {
      let l2 = D(e10), s2 = new e7(t10);
      e10._disturbed = true;
      let u2 = false, _2 = d(void 0);
      return h((y2, g2) => {
        var v2, w2;
        let S2;
        if (void 0 !== a2) {
          if (S2 = () => {
            let r4 = new tR("Aborted", "AbortError"), i2 = [];
            o2 || i2.push(() => "writable" === t10._state ? eJ(t10, r4) : d(void 0)), n2 || i2.push(() => "readable" === e10._state ? tQ(e10, r4) : d(void 0)), C2(() => Promise.all(i2.map((e11) => e11())), true, r4);
          }, a2.aborted) return void S2();
          a2.addEventListener("abort", S2);
        }
        if (k2(e10, l2._closedPromise, (e11) => {
          o2 ? P2(true, e11) : C2(() => eJ(t10, e11), true, e11);
        }), k2(t10, s2._closedPromise, (t11) => {
          n2 ? P2(true, t11) : C2(() => tQ(e10, t11), true, t11);
        }), v2 = l2._closedPromise, w2 = () => {
          r3 ? P2() : C2(() => {
            let e11, t11;
            return t11 = (e11 = s2._ownerWritableStream)._state, e8(e11) || "closed" === t11 ? d(void 0) : "errored" === t11 ? c(e11._storedError) : e4(s2);
          });
        }, "closed" === e10._state ? w2() : f(v2, w2), e8(t10) || "closed" === t10._state) {
          let t11 = TypeError("the destination writable stream closed before all data could be piped to it");
          n2 ? P2(true, t11) : C2(() => tQ(e10, t11), true, t11);
        }
        function T2() {
          let e11 = _2;
          return b(_2, () => e11 !== _2 ? T2() : void 0);
        }
        function k2(e11, t11, r4) {
          "errored" === e11._state ? r4(e11._storedError) : p(t11, r4);
        }
        function C2(e11, r4, o3) {
          function n3() {
            f(e11(), () => q2(r4, o3), (e12) => q2(true, e12));
          }
          u2 || (u2 = true, "writable" !== t10._state || e8(t10) ? n3() : f(T2(), n3));
        }
        function P2(e11, r4) {
          u2 || (u2 = true, "writable" !== t10._state || e8(t10) ? q2(e11, r4) : f(T2(), () => q2(e11, r4)));
        }
        function q2(e11, t11) {
          te(s2), R(l2), void 0 !== a2 && a2.removeEventListener("abort", S2), e11 ? g2(t11) : y2(void 0);
        }
        m(h((e11, t11) => {
          !(function r4(o3) {
            o3 ? e11() : b(u2 ? d(true) : b(s2._readyPromise, () => h((e12, t12) => {
              G(l2, { _chunkSteps: (t13) => {
                _2 = b(tt(s2, t13), void 0, i), e12(false);
              }, _closeSteps: () => e12(true), _errorSteps: t12 });
            })), r4, t11);
          })(false);
        }));
      });
    }
    class tk {
      constructor() {
        throw TypeError("Illegal constructor");
      }
      get desiredSize() {
        if (!tC(this)) throw t$("desiredSize");
        return tx(this);
      }
      close() {
        if (!tC(this)) throw t$("close");
        if (!tA(this)) throw TypeError("The stream is not in a state that permits close");
        tj(this);
      }
      enqueue(e10) {
        if (!tC(this)) throw t$("enqueue");
        if (!tA(this)) throw TypeError("The stream is not in a state that permits enqueue");
        return tz(this, e10);
      }
      error(e10) {
        if (!tC(this)) throw t$("error");
        tO(this, e10);
      }
      [j](e10) {
        es(this);
        let t10 = this._cancelAlgorithm(e10);
        return tE(this), t10;
      }
      [z](e10) {
        let t10 = this._controlledReadableStream;
        if (this._queue.length > 0) {
          let r3 = ea(this);
          this._closeRequested && 0 === this._queue.length ? (tE(this), tY(t10)) : tP(this), e10._chunkSteps(r3);
        } else N(t10, e10), tP(this);
      }
    }
    function tC(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledReadableStream") && e10 instanceof tk;
    }
    function tP(e10) {
      if (tq(e10)) {
        if (e10._pulling) return void (e10._pullAgain = true);
        e10._pulling = true, f(e10._pullAlgorithm(), () => {
          e10._pulling = false, e10._pullAgain && (e10._pullAgain = false, tP(e10));
        }, (t10) => {
          tO(e10, t10);
        });
      }
    }
    function tq(e10) {
      let t10 = e10._controlledReadableStream;
      return !!tA(e10) && !!e10._started && (!!(tN(t10) && Y(t10) > 0) || tx(e10) > 0);
    }
    function tE(e10) {
      e10._pullAlgorithm = void 0, e10._cancelAlgorithm = void 0, e10._strategySizeAlgorithm = void 0;
    }
    function tj(e10) {
      if (!tA(e10)) return;
      let t10 = e10._controlledReadableStream;
      e10._closeRequested = true, 0 === e10._queue.length && (tE(e10), tY(t10));
    }
    function tz(e10, t10) {
      if (!tA(e10)) return;
      let r3 = e10._controlledReadableStream;
      if (tN(r3) && Y(r3) > 0) Q(r3, t10, false);
      else {
        let r4;
        try {
          r4 = e10._strategySizeAlgorithm(t10);
        } catch (t11) {
          throw tO(e10, t11), t11;
        }
        try {
          el(e10, t10, r4);
        } catch (t11) {
          throw tO(e10, t11), t11;
        }
      }
      tP(e10);
    }
    function tO(e10, t10) {
      let r3 = e10._controlledReadableStream;
      "readable" === r3._state && (es(e10), tE(e10), tH(r3, t10));
    }
    function tx(e10) {
      let t10 = e10._controlledReadableStream._state;
      return "errored" === t10 ? null : "closed" === t10 ? 0 : e10._strategyHWM - e10._queueTotalSize;
    }
    function tA(e10) {
      let t10 = e10._controlledReadableStream._state;
      return !e10._closeRequested && "readable" === t10;
    }
    function tW(e10, t10, r3, o2, n2, i2, a2) {
      t10._controlledReadableStream = e10, t10._queue = void 0, t10._queueTotalSize = void 0, es(t10), t10._started = false, t10._closeRequested = false, t10._pullAgain = false, t10._pulling = false, t10._strategySizeAlgorithm = a2, t10._strategyHWM = i2, t10._pullAlgorithm = o2, t10._cancelAlgorithm = n2, e10._readableStreamController = t10, f(d(r3()), () => {
        t10._started = true, tP(t10);
      }, (e11) => {
        tO(t10, e11);
      });
    }
    function t$(e10) {
      return TypeError(`ReadableStreamDefaultController.prototype.${e10} can only be used on a ReadableStreamDefaultController`);
    }
    function tB(e10, t10) {
      A(e10, t10);
      let r3 = null == e10 ? void 0 : e10.preventAbort, o2 = null == e10 ? void 0 : e10.preventCancel, n2 = null == e10 ? void 0 : e10.preventClose, i2 = null == e10 ? void 0 : e10.signal;
      return void 0 !== i2 && (function(e11, t11) {
        if (!(function(e12) {
          if ("object" != typeof e12 || null === e12) return false;
          try {
            return "boolean" == typeof e12.aborted;
          } catch (e13) {
            return false;
          }
        })(e11)) throw TypeError(`${t11} is not an AbortSignal.`);
      })(i2, `${t10} has member 'signal' that`), { preventAbort: !!r3, preventCancel: !!o2, preventClose: !!n2, signal: i2 };
    }
    Object.defineProperties(tk.prototype, { close: { enumerable: true }, enqueue: { enumerable: true }, error: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(tk.prototype, n.toStringTag, { value: "ReadableStreamDefaultController", configurable: true });
    class tI {
      constructor(e10 = {}, t10 = {}) {
        var r3, o2, n2;
        let i2, a2, l2, s2, u2;
        void 0 === e10 ? e10 = null : $(e10, "First parameter");
        let c2 = eY(t10, "Second parameter"), h2 = (o2 = "First parameter", A(r3 = e10, o2), i2 = null == r3 ? void 0 : r3.autoAllocateChunkSize, a2 = null == r3 ? void 0 : r3.cancel, l2 = null == r3 ? void 0 : r3.pull, s2 = null == r3 ? void 0 : r3.start, u2 = null == r3 ? void 0 : r3.type, { autoAllocateChunkSize: void 0 === i2 ? void 0 : L(i2, `${o2} has member 'autoAllocateChunkSize' that`), cancel: void 0 === a2 ? void 0 : (W(a2, `${o2} has member 'cancel' that`), (e11) => g(a2, r3, [e11])), pull: void 0 === l2 ? void 0 : (W(l2, `${o2} has member 'pull' that`), (e11) => g(l2, r3, [e11])), start: void 0 === s2 ? void 0 : (W(s2, `${o2} has member 'start' that`), (e11) => y(s2, r3, [e11])), type: void 0 === u2 ? void 0 : (function(e11, t11) {
          if ("bytes" != (e11 = `${e11}`)) throw TypeError(`${t11} '${e11}' is not a valid enumeration value for ReadableStreamType`);
          return e11;
        })(u2, `${o2} has member 'type' that`) });
        if (tM(this), "bytes" === h2.type) {
          if (void 0 !== c2.size) throw RangeError("The strategy for a byte stream cannot have a size function");
          !(function(e11, t11, r4) {
            let o3 = Object.create(ed.prototype), n3 = () => {
            }, i3 = () => d(void 0), a3 = () => d(void 0);
            void 0 !== t11.start && (n3 = () => t11.start(o3)), void 0 !== t11.pull && (i3 = () => t11.pull(o3)), void 0 !== t11.cancel && (a3 = (e12) => t11.cancel(e12));
            let l3 = t11.autoAllocateChunkSize;
            if (0 === l3) throw TypeError("autoAllocateChunkSize must be greater than 0");
            ex(e11, o3, n3, i3, a3, r4, l3);
          })(this, h2, eN(c2, 0));
        } else {
          let e11, t11, r4, o3, i3 = eQ(c2);
          n2 = eN(c2, 1), e11 = Object.create(tk.prototype), t11 = () => {
          }, r4 = () => d(void 0), o3 = () => d(void 0), void 0 !== h2.start && (t11 = () => h2.start(e11)), void 0 !== h2.pull && (r4 = () => h2.pull(e11)), void 0 !== h2.cancel && (o3 = (e12) => h2.cancel(e12)), tW(this, e11, t11, r4, o3, n2, i3);
        }
      }
      get locked() {
        if (!tD(this)) throw tU("locked");
        return tN(this);
      }
      cancel(e10) {
        return tD(this) ? tN(this) ? c(TypeError("Cannot cancel a stream that already has a reader")) : tQ(this, e10) : c(tU("cancel"));
      }
      getReader(e10) {
        var t10;
        let r3;
        if (!tD(this)) throw tU("getReader");
        return void 0 === (A(e10, t10 = "First parameter"), { mode: void 0 === (r3 = null == e10 ? void 0 : e10.mode) ? void 0 : (function(e11, t11) {
          if ("byob" != (e11 = `${e11}`)) throw TypeError(`${t11} '${e11}' is not a valid enumeration value for ReadableStreamReaderMode`);
          return e11;
        })(r3, `${t10} has member 'mode' that`) }).mode ? D(this) : new eF(this);
      }
      pipeThrough(e10, t10 = {}) {
        var r3;
        let o2, n2;
        if (!tD(this)) throw tU("pipeThrough");
        B(e10, 1, "pipeThrough");
        let i2 = (A(e10, r3 = "First parameter"), I(o2 = null == e10 ? void 0 : e10.readable, "readable", "ReadableWritablePair"), M(o2, `${r3} has member 'readable' that`), I(n2 = null == e10 ? void 0 : e10.writable, "writable", "ReadableWritablePair"), eH(n2, `${r3} has member 'writable' that`), { readable: o2, writable: n2 }), a2 = tB(t10, "Second parameter");
        if (tN(this)) throw TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked ReadableStream");
        if (eK(i2.writable)) throw TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked WritableStream");
        return m(tT(this, i2.writable, a2.preventClose, a2.preventAbort, a2.preventCancel, a2.signal)), i2.readable;
      }
      pipeTo(e10, t10 = {}) {
        let r3;
        if (!tD(this)) return c(tU("pipeTo"));
        if (void 0 === e10) return c("Parameter 1 is required in 'pipeTo'.");
        if (!eX(e10)) return c(TypeError("ReadableStream.prototype.pipeTo's first argument must be a WritableStream"));
        try {
          r3 = tB(t10, "Second parameter");
        } catch (e11) {
          return c(e11);
        }
        return tN(this) ? c(TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked ReadableStream")) : eK(e10) ? c(TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked WritableStream")) : tT(this, e10, r3.preventClose, r3.preventAbort, r3.preventCancel, r3.signal);
      }
      tee() {
        if (!tD(this)) throw tU("tee");
        return er(ec(this._readableStreamController) ? (function(e10) {
          let t10, r3, o2, n2, i2, a2 = D(e10), l2 = false, s2 = false, u2 = false, c2 = false, b2 = false, f2 = h((e11) => {
            i2 = e11;
          });
          function m2(e11) {
            p(e11._closedPromise, (t11) => {
              e11 === a2 && (eq(o2._readableStreamController, t11), eq(n2._readableStreamController, t11), c2 && b2 || i2(void 0));
            });
          }
          function y2() {
            eL(a2) && (R(a2), m2(a2 = D(e10))), G(a2, { _chunkSteps: (t11) => {
              _(() => {
                s2 = false, u2 = false;
                let r4 = t11;
                if (!c2 && !b2) try {
                  r4 = ei(t11);
                } catch (t12) {
                  return eq(o2._readableStreamController, t12), eq(n2._readableStreamController, t12), void i2(tQ(e10, t12));
                }
                c2 || eP(o2._readableStreamController, t11), b2 || eP(n2._readableStreamController, r4), l2 = false, s2 ? v2() : u2 && w2();
              });
            }, _closeSteps: () => {
              l2 = false, c2 || eC(o2._readableStreamController), b2 || eC(n2._readableStreamController), o2._readableStreamController._pendingPullIntos.length > 0 && ez(o2._readableStreamController, 0), n2._readableStreamController._pendingPullIntos.length > 0 && ez(n2._readableStreamController, 0), c2 && b2 || i2(void 0);
            }, _errorSteps: () => {
              l2 = false;
            } });
          }
          function g2(t11, r4) {
            V(a2) && (R(a2), m2(a2 = new eF(e10)));
            let d2 = r4 ? n2 : o2, h2 = r4 ? o2 : n2;
            eM(a2, t11, { _chunkSteps: (t12) => {
              _(() => {
                s2 = false, u2 = false;
                let o3 = r4 ? b2 : c2;
                if (r4 ? c2 : b2) o3 || eO(d2._readableStreamController, t12);
                else {
                  let r5;
                  try {
                    r5 = ei(t12);
                  } catch (t13) {
                    return eq(d2._readableStreamController, t13), eq(h2._readableStreamController, t13), void i2(tQ(e10, t13));
                  }
                  o3 || eO(d2._readableStreamController, t12), eP(h2._readableStreamController, r5);
                }
                l2 = false, s2 ? v2() : u2 && w2();
              });
            }, _closeSteps: (e11) => {
              l2 = false;
              let t12 = r4 ? b2 : c2, o3 = r4 ? c2 : b2;
              t12 || eC(d2._readableStreamController), o3 || eC(h2._readableStreamController), void 0 !== e11 && (t12 || eO(d2._readableStreamController, e11), !o3 && h2._readableStreamController._pendingPullIntos.length > 0 && ez(h2._readableStreamController, 0)), t12 && o3 || i2(void 0);
            }, _errorSteps: () => {
              l2 = false;
            } });
          }
          function v2() {
            if (l2) return s2 = true, d(void 0);
            l2 = true;
            let e11 = eE(o2._readableStreamController);
            return null === e11 ? y2() : g2(e11._view, false), d(void 0);
          }
          function w2() {
            if (l2) return u2 = true, d(void 0);
            l2 = true;
            let e11 = eE(n2._readableStreamController);
            return null === e11 ? y2() : g2(e11._view, true), d(void 0);
          }
          function S2() {
          }
          return o2 = tL(S2, v2, function(o3) {
            if (c2 = true, t10 = o3, b2) {
              let o4 = tQ(e10, er([t10, r3]));
              i2(o4);
            }
            return f2;
          }), n2 = tL(S2, w2, function(o3) {
            if (b2 = true, r3 = o3, c2) {
              let o4 = tQ(e10, er([t10, r3]));
              i2(o4);
            }
            return f2;
          }), m2(a2), [o2, n2];
        })(this) : (function(e10) {
          let t10 = D(e10), r3, o2, n2, i2, a2, l2 = false, s2 = false, u2 = false, c2 = false, b2 = h((e11) => {
            a2 = e11;
          });
          function f2() {
            return l2 ? (s2 = true, d(void 0)) : (l2 = true, G(t10, { _chunkSteps: (e11) => {
              _(() => {
                s2 = false, u2 || tz(n2._readableStreamController, e11), c2 || tz(i2._readableStreamController, e11), l2 = false, s2 && f2();
              });
            }, _closeSteps: () => {
              l2 = false, u2 || tj(n2._readableStreamController), c2 || tj(i2._readableStreamController), u2 && c2 || a2(void 0);
            }, _errorSteps: () => {
              l2 = false;
            } }), d(void 0));
          }
          function m2() {
          }
          return n2 = tF(m2, f2, function(t11) {
            if (u2 = true, r3 = t11, c2) {
              let t12 = tQ(e10, er([r3, o2]));
              a2(t12);
            }
            return b2;
          }), i2 = tF(m2, f2, function(t11) {
            if (c2 = true, o2 = t11, u2) {
              let t12 = tQ(e10, er([r3, o2]));
              a2(t12);
            }
            return b2;
          }), p(t10._closedPromise, (e11) => {
            tO(n2._readableStreamController, e11), tO(i2._readableStreamController, e11), u2 && c2 || a2(void 0);
          }), [n2, i2];
        })(this));
      }
      values(e10) {
        var t10;
        let r3, o2;
        if (!tD(this)) throw tU("values");
        return t10 = (A(e10, "First parameter"), { preventCancel: !!(null == e10 ? void 0 : e10.preventCancel) }).preventCancel, r3 = new K(D(this), t10), (o2 = Object.create(J))._asyncIteratorImpl = r3, o2;
      }
    }
    function tF(e10, t10, r3, o2 = 1, n2 = () => 1) {
      let i2 = Object.create(tI.prototype);
      return tM(i2), tW(i2, Object.create(tk.prototype), e10, t10, r3, o2, n2), i2;
    }
    function tL(e10, t10, r3) {
      let o2 = Object.create(tI.prototype);
      return tM(o2), ex(o2, Object.create(ed.prototype), e10, t10, r3, 0, void 0), o2;
    }
    function tM(e10) {
      e10._state = "readable", e10._reader = void 0, e10._storedError = void 0, e10._disturbed = false;
    }
    function tD(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readableStreamController") && e10 instanceof tI;
    }
    function tN(e10) {
      return void 0 !== e10._reader;
    }
    function tQ(e10, t10) {
      if (e10._disturbed = true, "closed" === e10._state) return d(void 0);
      if ("errored" === e10._state) return c(e10._storedError);
      tY(e10);
      let r3 = e10._reader;
      return void 0 !== r3 && eL(r3) && (r3._readIntoRequests.forEach((e11) => {
        e11._closeSteps(void 0);
      }), r3._readIntoRequests = new v()), b(e10._readableStreamController[j](t10), i, void 0);
    }
    function tY(e10) {
      e10._state = "closed";
      let t10 = e10._reader;
      void 0 !== t10 && (P(t10), V(t10) && (t10._readRequests.forEach((e11) => {
        e11._closeSteps();
      }), t10._readRequests = new v()));
    }
    function tH(e10, t10) {
      e10._state = "errored", e10._storedError = t10;
      let r3 = e10._reader;
      void 0 !== r3 && (C(r3, t10), V(r3) ? (r3._readRequests.forEach((e11) => {
        e11._errorSteps(t10);
      }), r3._readRequests = new v()) : (r3._readIntoRequests.forEach((e11) => {
        e11._errorSteps(t10);
      }), r3._readIntoRequests = new v()));
    }
    function tU(e10) {
      return TypeError(`ReadableStream.prototype.${e10} can only be used on a ReadableStream`);
    }
    function tV(e10, t10) {
      A(e10, t10);
      let r3 = null == e10 ? void 0 : e10.highWaterMark;
      return I(r3, "highWaterMark", "QueuingStrategyInit"), { highWaterMark: F(r3) };
    }
    Object.defineProperties(tI.prototype, { cancel: { enumerable: true }, getReader: { enumerable: true }, pipeThrough: { enumerable: true }, pipeTo: { enumerable: true }, tee: { enumerable: true }, values: { enumerable: true }, locked: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(tI.prototype, n.toStringTag, { value: "ReadableStream", configurable: true }), "symbol" == typeof n.asyncIterator && Object.defineProperty(tI.prototype, n.asyncIterator, { value: tI.prototype.values, writable: true, configurable: true });
    let tG = (e10) => e10.byteLength;
    try {
      Object.defineProperty(tG, "name", { value: "size", configurable: true });
    } catch (e10) {
    }
    class tX {
      constructor(e10) {
        B(e10, 1, "ByteLengthQueuingStrategy"), e10 = tV(e10, "First parameter"), this._byteLengthQueuingStrategyHighWaterMark = e10.highWaterMark;
      }
      get highWaterMark() {
        if (!tJ(this)) throw tK("highWaterMark");
        return this._byteLengthQueuingStrategyHighWaterMark;
      }
      get size() {
        if (!tJ(this)) throw tK("size");
        return tG;
      }
    }
    function tK(e10) {
      return TypeError(`ByteLengthQueuingStrategy.prototype.${e10} can only be used on a ByteLengthQueuingStrategy`);
    }
    function tJ(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_byteLengthQueuingStrategyHighWaterMark") && e10 instanceof tX;
    }
    Object.defineProperties(tX.prototype, { highWaterMark: { enumerable: true }, size: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(tX.prototype, n.toStringTag, { value: "ByteLengthQueuingStrategy", configurable: true });
    let tZ = () => 1;
    try {
      Object.defineProperty(tZ, "name", { value: "size", configurable: true });
    } catch (e10) {
    }
    class t0 {
      constructor(e10) {
        B(e10, 1, "CountQueuingStrategy"), e10 = tV(e10, "First parameter"), this._countQueuingStrategyHighWaterMark = e10.highWaterMark;
      }
      get highWaterMark() {
        if (!t5(this)) throw t1("highWaterMark");
        return this._countQueuingStrategyHighWaterMark;
      }
      get size() {
        if (!t5(this)) throw t1("size");
        return tZ;
      }
    }
    function t1(e10) {
      return TypeError(`CountQueuingStrategy.prototype.${e10} can only be used on a CountQueuingStrategy`);
    }
    function t5(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_countQueuingStrategyHighWaterMark") && e10 instanceof t0;
    }
    Object.defineProperties(t0.prototype, { highWaterMark: { enumerable: true }, size: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(t0.prototype, n.toStringTag, { value: "CountQueuingStrategy", configurable: true });
    class t8 {
      constructor(e10 = {}, t10 = {}, r3 = {}) {
        var o2, n2, i2, a2;
        let l2, s2, u2, f2, p2, m2, _2, v2, w2;
        void 0 === e10 && (e10 = null);
        let S2 = eY(t10, "Second parameter"), R2 = eY(r3, "Third parameter"), T2 = (n2 = "First parameter", A(o2 = e10, n2), s2 = null == o2 ? void 0 : o2.flush, u2 = null == o2 ? void 0 : o2.readableType, f2 = null == o2 ? void 0 : o2.start, p2 = null == o2 ? void 0 : o2.transform, m2 = null == o2 ? void 0 : o2.writableType, { flush: void 0 === s2 ? void 0 : (W(s2, `${n2} has member 'flush' that`), (e11) => g(s2, o2, [e11])), readableType: u2, start: void 0 === f2 ? void 0 : (W(f2, `${n2} has member 'start' that`), (e11) => y(f2, o2, [e11])), transform: void 0 === p2 ? void 0 : (W(p2, `${n2} has member 'transform' that`), (e11, t11) => g(p2, o2, [e11, t11])), writableType: m2 });
        if (void 0 !== T2.readableType) throw RangeError("Invalid readableType specified");
        if (void 0 !== T2.writableType) throw RangeError("Invalid writableType specified");
        let k2 = eN(R2, 0), C2 = eQ(R2), P2 = eN(S2, 1), q2 = eQ(S2);
        !(function(e11, t11, r4, o3, n3, i3) {
          function a3() {
            return t11;
          }
          e11._writable = (function(e12, t12, r5, o4, n4 = 1, i4 = () => 1) {
            let a4 = Object.create(eV.prototype);
            return eG(a4), ti(a4, Object.create(to.prototype), e12, t12, r5, o4, n4, i4), a4;
          })(a3, function(t12) {
            let r5 = e11._transformStreamController;
            return e11._backpressure ? b(e11._backpressureChangePromise, () => {
              let o4 = e11._writable;
              if ("erroring" === o4._state) throw o4._storedError;
              return rr(r5, t12);
            }, void 0) : rr(r5, t12);
          }, function() {
            let t12, r5, o4;
            return t12 = e11._readable, o4 = (r5 = e11._transformStreamController)._flushAlgorithm(), re(r5), b(o4, () => {
              if ("errored" === t12._state) throw t12._storedError;
              tj(t12._readableStreamController);
            }, (r6) => {
              throw t3(e11, r6), t12._storedError;
            });
          }, function(t12) {
            return t3(e11, t12), d(void 0);
          }, r4, o3), e11._readable = tF(a3, function() {
            return t6(e11, false), e11._backpressureChangePromise;
          }, function(t12) {
            return t7(e11, t12), d(void 0);
          }, n3, i3), e11._backpressure = void 0, e11._backpressureChangePromise = void 0, e11._backpressureChangePromise_resolve = void 0, t6(e11, true), e11._transformStreamController = void 0;
        })(this, h((e11) => {
          l2 = e11;
        }), P2, q2, k2, C2), _2 = Object.create(t4.prototype), v2 = (e11) => {
          try {
            var t11;
            return rt(_2, e11), t11 = void 0, d(t11);
          } catch (e12) {
            return c(e12);
          }
        }, w2 = () => d(void 0), void 0 !== T2.transform && (v2 = (e11) => T2.transform(e11, _2)), void 0 !== T2.flush && (w2 = () => T2.flush(_2)), i2 = v2, a2 = w2, _2._controlledTransformStream = this, this._transformStreamController = _2, _2._transformAlgorithm = i2, _2._flushAlgorithm = a2, void 0 !== T2.start ? l2(T2.start(this._transformStreamController)) : l2(void 0);
      }
      get readable() {
        if (!t22(this)) throw rn("readable");
        return this._readable;
      }
      get writable() {
        if (!t22(this)) throw rn("writable");
        return this._writable;
      }
    }
    function t22(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_transformStreamController") && e10 instanceof t8;
    }
    function t3(e10, t10) {
      tO(e10._readable._readableStreamController, t10), t7(e10, t10);
    }
    function t7(e10, t10) {
      re(e10._transformStreamController), tu(e10._writable._writableStreamController, t10), e10._backpressure && t6(e10, false);
    }
    function t6(e10, t10) {
      void 0 !== e10._backpressureChangePromise && e10._backpressureChangePromise_resolve(), e10._backpressureChangePromise = h((t11) => {
        e10._backpressureChangePromise_resolve = t11;
      }), e10._backpressure = t10;
    }
    Object.defineProperties(t8.prototype, { readable: { enumerable: true }, writable: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(t8.prototype, n.toStringTag, { value: "TransformStream", configurable: true });
    class t4 {
      constructor() {
        throw TypeError("Illegal constructor");
      }
      get desiredSize() {
        if (!t9(this)) throw ro("desiredSize");
        return tx(this._controlledTransformStream._readable._readableStreamController);
      }
      enqueue(e10) {
        if (!t9(this)) throw ro("enqueue");
        rt(this, e10);
      }
      error(e10) {
        if (!t9(this)) throw ro("error");
        t3(this._controlledTransformStream, e10);
      }
      terminate() {
        let e10;
        if (!t9(this)) throw ro("terminate");
        tj((e10 = this._controlledTransformStream)._readable._readableStreamController), t7(e10, TypeError("TransformStream terminated"));
      }
    }
    function t9(e10) {
      return !!l(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledTransformStream") && e10 instanceof t4;
    }
    function re(e10) {
      e10._transformAlgorithm = void 0, e10._flushAlgorithm = void 0;
    }
    function rt(e10, t10) {
      let r3 = e10._controlledTransformStream, o2 = r3._readable._readableStreamController;
      if (!tA(o2)) throw TypeError("Readable side is not in a state that permits enqueue");
      try {
        tz(o2, t10);
      } catch (e11) {
        throw t7(r3, e11), r3._readable._storedError;
      }
      !tq(o2) !== r3._backpressure && t6(r3, true);
    }
    function rr(e10, t10) {
      return b(e10._transformAlgorithm(t10), void 0, (t11) => {
        throw t3(e10._controlledTransformStream, t11), t11;
      });
    }
    function ro(e10) {
      return TypeError(`TransformStreamDefaultController.prototype.${e10} can only be used on a TransformStreamDefaultController`);
    }
    function rn(e10) {
      return TypeError(`TransformStream.prototype.${e10} can only be used on a TransformStream`);
    }
    Object.defineProperties(t4.prototype, { enqueue: { enumerable: true }, error: { enumerable: true }, terminate: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof n.toStringTag && Object.defineProperty(t4.prototype, n.toStringTag, { value: "TransformStreamDefaultController", configurable: true });
    let ri = { ReadableStream: tI, ReadableStreamDefaultController: tk, ReadableByteStreamController: ed, ReadableStreamBYOBRequest: eu, ReadableStreamDefaultReader: U, ReadableStreamBYOBReader: eF, WritableStream: eV, WritableStreamDefaultController: to, WritableStreamDefaultWriter: e7, ByteLengthQueuingStrategy: tX, CountQueuingStrategy: t0, TransformStream: t8, TransformStreamDefaultController: t4 };
    if (void 0 !== a) for (let e10 in ri) Object.prototype.hasOwnProperty.call(ri, e10) && Object.defineProperty(a, e10, { value: ri[e10], writable: true, configurable: true });
    t2.ByteLengthQueuingStrategy = tX, t2.CountQueuingStrategy = t0, t2.ReadableByteStreamController = ed, t2.ReadableStream = tI, t2.ReadableStreamBYOBReader = eF, t2.ReadableStreamBYOBRequest = eu, t2.ReadableStreamDefaultController = tk, t2.ReadableStreamDefaultReader = U, t2.TransformStream = t8, t2.TransformStreamDefaultController = t4, t2.WritableStream = eV, t2.WritableStreamDefaultController = to, t2.WritableStreamDefaultWriter = e7, Object.defineProperty(t2, "__esModule", { value: true });
  })(r);
}, 584770, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(738070), o = e.i(274634), n = e.i(757632);
  e.i(828525);
  var i = e.i(180962), a = e.i(958678), l = e.i(191788), s = e.i(422276), u = e.i(393205), d = e.i(440234), c = e.i(408122), h = e.i(358280);
  let b = ({ children: e2 }) => (0, t.jsxs)(h.T, { i18n: c.X, children: [e2, " "] });
  var f = e.i(418755), p = e.i(613616), m = e.i(887527), _ = l, y = e.i(86939);
  class g extends _.Component {
    constructor(e2) {
      super(e2), this.state = { hasError: false, errMessage: "", shouldMountChildren: true };
    }
    static getDerivedStateFromError(e2) {
      return { hasError: true, errMessage: e2.message, shouldMountChildren: false };
    }
    render() {
      return (0, t.jsxs)(t.Fragment, { children: [this.state.hasError && (0, t.jsx)(v, { errMessage: "" === this.state.errMessage ? void 0 : this.state.errMessage }), this.state.shouldMountChildren && this.props.children] });
    }
  }
  let v = ({ errMessage: e2, ...r2 }) => (0, t.jsx)(p.f, { "data-error-component": true, w: "100vw", h: "100vh", overflow: "hidden", bg: "gray.50", zIndex: 99999, ...r2, children: (0, t.jsx)(p.f, { justifyContent: "center", alignItems: "center", flex: 1, p: [4, 16], left: "50%", top: "50%", children: (0, t.jsx)(y.F, { lede: "", title: "Uh oh.", stackProps: { shadow: "lg-dark", position: "relative" }, children: (0, t.jsx)(m.f, { children: e2 || "An unexpected error occurred." }) }) }) });
  var w = e.i(763896), S = e.i(982725), R = e.i(304521), T = e.i(833200), k = e.i(25747);
  let C = ({ children: e2 }) => {
    let [r2] = (0, l.useState)(() => {
      let e3, t2 = S.f.get("gamma_visitor_id") || "unknown";
      return { anonymousUser: { id: t2, displayName: t2 ? (0, T.o)(t2) : "" }, isUserLoading: false, userStatus: "loggedOut", isGammaAdminUser: false, isGammaOrgUser: false, color: { value: e3 = t2 ? (0, T.L)(t2) : "#cccccc", isDark: (0, R.default)(e3).isDark() }, setCurrentWorkspaceId: () => {
      } };
    });
    return (0, t.jsx)(k.q.Provider, { value: r2, children: e2 });
  };
  var P = e.i(45652);
  let q = (0, f.R)(), E = (0, n.Z)(i.K, { styles: { global: { ...d.M, ".ProseMirror": { outline: "0 none" } } } }), j = ({ children: e2 }) => {
    console.log("\u{1F680} GammaSite sites wrapper rendered"), (0, P.d)();
    let n2 = (0, l.useMemo)(() => (0, u.f)(), []), i2 = (0, w.u)();
    return (0, t.jsx)(s.g, { store: q, children: (0, t.jsx)(b, { children: (0, t.jsxs)(o.f, { theme: E, resetCSS: false, children: [(0, t.jsx)(d.N, {}), (0, t.jsx)(g, { children: (0, t.jsx)(r.f, { client: n2, children: (0, t.jsx)(C, { children: (0, t.jsx)(w.H, { value: i2, children: e2 }) }) }) })] }) }) });
  };
  e.s(["f", 0, ({ children: e2 }) => (0, t.jsxs)(j, { children: [(0, t.jsxs)(a.default, { children: [(0, t.jsx)("meta", { content: "Gamma", property: "og:title" }, "og:title"), (0, t.jsx)("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900", rel: "stylesheet" })] }), e2] })], 584770);
}, 393205, (e) => {
  "use strict";
  var t = e.i(395585), r = e.i(484936), o = e.i(162979), n = e.i(625945);
  let i = new o.f(() => new n.f((e2) => {
    e2.next({ data: {} }), e2.complete();
  }));
  e.s(["f", 0, () => new t.f({ cache: new r.f(), devtools: { enabled: false }, link: i, ssrMode: true })]);
}, 440234, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(707065);
  let o = ["chakra-reset", "chakra-global", "gml-base"];
  e.s(["N", 0, () => (0, t.jsx)(r.B, { styles: `
@layer ${o.join(", ")};

@layer chakra-reset {
  html {
    line-height: 1.5;
    -webkit-text-size-adjust: 100%;
    font-family: system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    -moz-osx-font-smoothing: grayscale;
    touch-action: manipulation;
  }

  body {
    position: relative;
    min-height: 100%;
    margin: 0;
    font-feature-settings: "kern";
  }

  :where(*, *::before, *::after) {
    border-width: 0;
    border-style: solid;
    box-sizing: border-box;
    word-wrap: break-word;
  }

  main {
    display: block;
  }

  hr {
    border-top-width: 1px;
    box-sizing: content-box;
    height: 0;
    overflow: visible;
  }

  :where(pre, code, kbd,samp) {
    font-family: SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 1em;
  }

  a {
    background-color: transparent;
    color: inherit;
    text-decoration: inherit;
  }

  abbr[title] {
    border-bottom: none;
    text-decoration: underline;
    -webkit-text-decoration: underline dotted;
    text-decoration: underline dotted;
  }

  :where(b, strong) {
    font-weight: bold;
  }

  small {
    font-size: 80%;
  }

  :where(sub,sup) {
    font-size: 75%;
    line-height: 0;
    position: relative;
    vertical-align: baseline;
  }

  sub {
    bottom: -0.25em;
  }

  sup {
    top: -0.5em;
  }

  img {
    border-style: none;
  }

  :where(button, input, optgroup, select, textarea) {
    font-family: inherit;
    font-size: 100%;
    line-height: 1.15;
    margin: 0;
  }

  :where(button, input) {
    overflow: visible;
  }

  :where(button, select) {
    text-transform: none;
  }

  :where(
    button::-moz-focus-inner,
    [type="button"]::-moz-focus-inner,
    [type="reset"]::-moz-focus-inner,
    [type="submit"]::-moz-focus-inner
  ) {
    border-style: none;
    padding: 0;
  }

  fieldset {
    padding: 0.35em 0.75em 0.625em;
  }

  legend {
    box-sizing: border-box;
    color: inherit;
    display: table;
    max-width: 100%;
    padding: 0;
    white-space: normal;
  }

  progress {
    vertical-align: baseline;
  }

  textarea {
    overflow: auto;
  }

  :where([type="checkbox"], [type="radio"]) {
    box-sizing: border-box;
    padding: 0;
  }

  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none !important;
  }

  input[type="number"] {
    -moz-appearance: textfield;
  }

  input[type="search"] {
    -webkit-appearance: textfield;
    outline-offset: -2px;
  }

  input[type="search"]::-webkit-search-decoration {
    -webkit-appearance: none !important;
  }

  ::-webkit-file-upload-button {
    -webkit-appearance: button;
    font: inherit;
  }

  details {
    display: block;
  }

  summary {
    display: list-item;
  }

  template {
    display: none;
  }

  [hidden] {
    display: none !important;
  }

  :where(
    blockquote,
    dl,
    dd,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    hr,
    figure,
    p,
    pre
  ) {
    margin: 0;
  }

  button {
    background: transparent;
    padding: 0;
  }

  fieldset {
    margin: 0;
    padding: 0;
  }

  :where(ol, ul) {
    margin: 0;
    padding: 0;
  }

  textarea {
    resize: vertical;
  }

  :where(button, [role="button"]) {
    cursor: pointer;
  }

  button::-moz-focus-inner {
    border: 0 !important;
  }

  table {
    border-collapse: collapse;
  }

  :where(h1, h2, h3, h4, h5, h6) {
    font-size: inherit;
    font-weight: inherit;
  }

  :where(button, input, optgroup, select, textarea) {
    padding: 0;
    line-height: inherit;
    color: inherit;
  }

  :where(img, svg, video, canvas, audio, iframe, embed, object) {
    display: block;
  }

  :where(img, video) {
    max-width: 100%;
    height: auto;
  }

  [data-js-focus-visible]
    :focus:not([data-focus-visible-added]):not(
      [data-focus-visible-disabled]
    ) {
    outline: none;
    box-shadow: none;
  }

  select::-ms-expand {
    display: none;
  }

  :root,
  :host {
    --chakra-vh: 100vh;
  }

  @supports (height: -webkit-fill-available) {
    :root,
    :host {
      --chakra-vh: -webkit-fill-available;
    }
  }

  @supports (height: -moz-fill-available) {
    :root,
    :host {
      --chakra-vh: -moz-fill-available;
    }
  }

  @supports (height: 100dvh) {
    :root,
    :host {
      --chakra-vh: 100dvh;
    }
  }
}

@layer chakra-global {
  *,
  *::before,
  *::after {
    border-color: var(--chakra-colors-chakra-border-color);
  }
}
` }), "M", 0, { "*, *::before, &::after": { borderColor: "revert-layer" } }]);
}, 186860, (e) => {
  "use strict";
  var t = e.i(408122);
  let { messages: r } = e.r(667721);
  t.X.locale || t.X.loadAndActivate({ locale: "en", messages: r }), e.s([]);
}, 606344, (e, t, r) => {
  Array.prototype.findLast || Object.defineProperty(Array.prototype, "findLast", { value: function(e2, t2) {
    if (this == null) throw TypeError('"this" is null or not defined');
    let r2 = Object(this), o = r2.length >>> 0;
    if ("function" != typeof e2) throw TypeError("predicate must be a function");
    for (let n = o - 1; n >= 0; n--) {
      let o2 = r2[n];
      if (e2.call(t2, o2, n, r2)) return o2;
    }
  }, writable: true, configurable: true }), Array.prototype.findLastIndex || Object.defineProperty(Array.prototype, "findLastIndex", { value: function(e2, t2) {
    if (this == null) throw TypeError('"this" is null or not defined');
    let r2 = Object(this), o = r2.length >>> 0;
    if ("function" != typeof e2) throw TypeError("predicate must be a function");
    for (let n = o - 1; n >= 0; n--) {
      let o2 = r2[n];
      if (e2.call(t2, o2, n, r2)) return n;
    }
    return -1;
  }, writable: true, configurable: true });
}, 810321, (e) => {
  "use strict";
  window.requestIdleCallback = window.requestIdleCallback || function(e2) {
    let t2 = Date.now();
    return setTimeout(function() {
      e2({ didTimeout: false, timeRemaining: function() {
        return Math.max(0, 50 - (Date.now() - t2));
      } });
    }, 1);
  }, window.cancelIdleCallback = window.cancelIdleCallback || function(e2) {
    clearTimeout(e2);
  }, "u" > typeof AbortSignal && ("any" in AbortSignal || (AbortSignal.any = function(e2) {
    let t2 = new AbortController(), r = e2.find((e3) => e3.aborted);
    if (r) return t2.abort(r.reason), t2.signal;
    let o = e2.map((e3) => {
      let r2 = () => {
        t2.abort(e3.reason), o.forEach((e4) => e4());
      };
      return e3.addEventListener("abort", r2), () => e3.removeEventListener("abort", r2);
    });
    return t2.signal;
  }), "timeout" in AbortSignal || (AbortSignal.timeout = function(e2) {
    let t2 = new AbortController();
    return setTimeout(() => {
      t2.abort(Error("signal timed out"));
    }, e2), t2.signal;
  })), e.i(606344), e.i(159565);
  var t = e.i(889229);
  if (window.location.pathname.startsWith("/editor-frame")) {
    let e2 = [];
    window.__editorFrameBlockedRequests = e2, (0, t.h)((t2) => e2.push(t2));
  }
  window.ReadableStream || e.r(545904), e.s([], 810321);
}, 159565, (e) => {
  "use strict";
  let t = () => {
    let e2 = /* @__PURE__ */ new Map();
    return { getItem: (t2) => e2.get(String(t2)) ?? null, setItem: (t2, r) => {
      e2.set(String(t2), String(r));
    }, removeItem: (t2) => {
      e2.delete(String(t2));
    }, clear: () => e2.clear(), key: (t2) => Array.from(e2.keys())[t2] ?? null, get length() {
      return e2.size;
    } };
  };
  if ("null" === window.origin) {
    if (!(() => {
      try {
        let e2 = "__opaque_origin_probe__";
        return window.localStorage.setItem(e2, e2), window.localStorage.removeItem(e2), true;
      } catch {
        return false;
      }
    })()) for (let e2 of ["localStorage", "sessionStorage"]) Object.defineProperty(window, e2, { value: t(), configurable: true });
    Object.defineProperty(document, "cookie", { get: () => "", set: () => {
    }, configurable: true });
  }
  e.s([]);
}]);
