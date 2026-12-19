;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "fd4a3d5f-4960-aea7-9e49-b25d8c4e40a5");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 299775, (e) => {
  "use strict";
  function t(e2, t2) {
    let r2;
    try {
      r2 = e2();
    } catch (e3) {
      return;
    }
    return { getItem: (e3) => {
      var o;
      let n = (e4) => null === e4 ? null : JSON.parse(e4, null == t2 ? void 0 : t2.reviver), i = null != (o = r2.getItem(e3)) ? o : null;
      return i instanceof Promise ? i.then(n) : n(i);
    }, setItem: (e3, o) => r2.setItem(e3, JSON.stringify(o, null == t2 ? void 0 : t2.replacer)), removeItem: (e3) => r2.removeItem(e3) };
  }
  let r = (e2) => (t2) => {
    try {
      let o = e2(t2);
      if (o instanceof Promise) return o;
      return { then: (e3) => r(e3)(o), catch(e3) {
        return this;
      } };
    } catch (e3) {
      return { then(e4) {
        return this;
      }, catch: (t3) => r(t3)(e3) };
    }
  };
  e.s(["j", 0, t, "V", 0, (e2, o) => (n, i, a) => {
    let l, s = { storage: t(() => localStorage), partialize: (e3) => e3, version: 0, merge: (e3, t2) => ({ ...t2, ...e3 }), ...o }, u = false, c = 0, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), h = s.storage;
    if (!h) return e2((...e3) => {
      console.warn(`[zustand persist middleware] Unable to update item '${s.name}', the given storage is currently unavailable.`), n(...e3);
    }, i, a);
    let b = () => {
      let e3 = s.partialize({ ...i() });
      return h.setItem(s.name, { state: e3, version: s.version });
    }, p = a.setState;
    a.setState = (e3, t2) => (p(e3, t2), b());
    let _ = e2((...e3) => (n(...e3), b()), i, a);
    a.getInitialState = () => _;
    let m = () => {
      var e3, t2;
      if (!h) return;
      let o2 = ++c;
      u = false, d.forEach((e4) => {
        var t3;
        return e4(null != (t3 = i()) ? t3 : _);
      });
      let a2 = (null == (t2 = s.onRehydrateStorage) ? void 0 : t2.call(s, null != (e3 = i()) ? e3 : _)) || void 0;
      return r(h.getItem.bind(h))(s.name).then((e4) => {
        if (e4) if ("number" != typeof e4.version || e4.version === s.version) return [false, e4.state];
        else {
          if (s.migrate) {
            let t3 = s.migrate(e4.state, e4.version);
            return t3 instanceof Promise ? t3.then((e5) => [true, e5]) : [true, t3];
          }
          console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
        }
        return [false, void 0];
      }).then((e4) => {
        var t3;
        if (o2 !== c) return;
        let [r2, a3] = e4;
        if (n(l = s.merge(a3, null != (t3 = i()) ? t3 : _), true), r2) return b();
      }).then(() => {
        o2 === c && (null == a2 || a2(l, void 0), l = i(), u = true, f.forEach((e4) => e4(l)));
      }).catch((e4) => {
        o2 === c && (null == a2 || a2(void 0, e4));
      });
    };
    return a.persist = { setOptions: (e3) => {
      s = { ...s, ...e3 }, e3.storage && (h = e3.storage);
    }, clearStorage: () => {
      null == h || h.removeItem(s.name);
    }, getOptions: () => s, rehydrate: () => m(), hasHydrated: () => u, onHydrate: (e3) => (d.add(e3), () => {
      d.delete(e3);
    }), onFinishHydration: (e3) => (f.add(e3), () => {
      f.delete(e3);
    }) }, s.skipHydration || m(), l || _;
  }]);
}, 853081, 167062, 89626, 339507, 544865, (e) => {
  "use strict";
  var t, r, o, n = e.i(191788), i = e.i(367792);
  class a extends Error {
    name = "StreamError";
    code = "stream_error";
    constructor(e10, t10) {
      super(e10), t10 && (this.code = t10);
    }
  }
  class l extends a {
    name = "StreamTimeoutError";
    code = "timeout";
    constructor(e10) {
      super(e10);
    }
  }
  class s extends a {
    name = "StreamOnOpenError";
    code = "on_open";
    constructor(e10) {
      super(e10);
    }
  }
  class u extends a {
    name = "StreamUnexpectedCloseError";
    code = "unexpected_close";
    constructor(e10) {
      super(e10);
    }
  }
  var c = e.i(501313), d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? Symbol : function(e10) {
    return "Symbol(" + e10 + ")";
  };
  function f() {
  }
  var h = "u" > typeof self ? self : "u" > typeof window ? window : e.g;
  function b(e10) {
    return "object" == typeof e10 && null !== e10 || "function" == typeof e10;
  }
  var p = Promise, _ = Promise.prototype.then, m = Promise.resolve.bind(p), v = Promise.reject.bind(p);
  function y(e10) {
    return new p(e10);
  }
  function g(e10, t10, r2) {
    return _.call(e10, t10, r2);
  }
  function S(e10, t10, r2) {
    g(g(e10, t10, r2), void 0, f);
  }
  function w(e10, t10) {
    S(e10, void 0, t10);
  }
  function R(e10) {
    g(e10, void 0, f);
  }
  var T = (function() {
    var e10 = h && h.queueMicrotask;
    if ("function" == typeof e10) return e10;
    var t10 = m(void 0);
    return function(e11) {
      return g(t10, e11);
    };
  })();
  function P(e10, t10, r2) {
    if ("function" != typeof e10) throw TypeError("Argument is not a function");
    return Function.prototype.apply.call(e10, t10, r2);
  }
  function E(e10, t10, r2) {
    try {
      var o2;
      return o2 = P(e10, t10, r2), m(o2);
    } catch (e11) {
      return v(e11);
    }
  }
  var C = (function() {
    function e10() {
      this._cursor = 0, this._size = 0, this._front = { _elements: [], _next: void 0 }, this._back = this._front, this._cursor = 0, this._size = 0;
    }
    return Object.defineProperty(e10.prototype, "length", { get: function() {
      return this._size;
    }, enumerable: false, configurable: true }), e10.prototype.push = function(e11) {
      var t10 = this._back, r2 = t10;
      16383 === t10._elements.length && (r2 = { _elements: [], _next: void 0 }), t10._elements.push(e11), r2 !== t10 && (this._back = r2, t10._next = r2), ++this._size;
    }, e10.prototype.shift = function() {
      var e11 = this._front, t10 = e11, r2 = this._cursor, o2 = r2 + 1, n2 = e11._elements, i2 = n2[r2];
      return 16384 === o2 && (t10 = e11._next, o2 = 0), --this._size, this._cursor = o2, e11 !== t10 && (this._front = t10), n2[r2] = void 0, i2;
    }, e10.prototype.forEach = function(e11) {
      for (var t10 = this._cursor, r2 = this._front, o2 = r2._elements; (t10 !== o2.length || void 0 !== r2._next) && (t10 !== o2.length || (o2 = (r2 = r2._next)._elements, t10 = 0, 0 !== o2.length)); ) e11(o2[t10]), ++t10;
    }, e10.prototype.peek = function() {
      var e11 = this._front, t10 = this._cursor;
      return e11._elements[t10];
    }, e10;
  })();
  function q(e10, t10) {
    var r2, o2, n2;
    e10._ownerReadableStream = t10, t10._reader = e10, "readable" === t10._state ? W(e10) : "closed" === t10._state ? (W(r2 = e10), z(r2)) : (o2 = e10, n2 = t10._storedError, W(o2), A(o2, n2));
  }
  function O(e10, t10) {
    return tG(e10._ownerReadableStream, t10);
  }
  function j(e10) {
    "readable" === e10._ownerReadableStream._state ? A(e10, TypeError("Reader was released and can no longer be used to monitor the stream's closedness")) : (function(e11, t10) {
      W(e11), A(e11, t10);
    })(e10, TypeError("Reader was released and can no longer be used to monitor the stream's closedness")), e10._ownerReadableStream._reader = void 0, e10._ownerReadableStream = void 0;
  }
  function k(e10) {
    return TypeError("Cannot " + e10 + " a stream using a released reader");
  }
  function W(e10) {
    e10._closedPromise = y(function(t10, r2) {
      e10._closedPromise_resolve = t10, e10._closedPromise_reject = r2;
    });
  }
  function A(e10, t10) {
    void 0 !== e10._closedPromise_reject && (R(e10._closedPromise), e10._closedPromise_reject(t10), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0);
  }
  function z(e10) {
    void 0 !== e10._closedPromise_resolve && (e10._closedPromise_resolve(void 0), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0);
  }
  var I = d("[[AbortSteps]]"), F = d("[[ErrorSteps]]"), B = d("[[CancelSteps]]"), L = d("[[PullSteps]]"), M = Number.isFinite || function(e10) {
    return "number" == typeof e10 && isFinite(e10);
  }, x = Math.trunc || function(e10) {
    return e10 < 0 ? Math.ceil(e10) : Math.floor(e10);
  };
  function H(e10, t10) {
    if (void 0 !== e10 && "object" != typeof e10 && "function" != typeof e10) throw TypeError(t10 + " is not an object.");
  }
  function N(e10, t10) {
    if ("function" != typeof e10) throw TypeError(t10 + " is not a function.");
  }
  function D(e10, t10) {
    if (("object" != typeof e10 || null === e10) && "function" != typeof e10) throw TypeError(t10 + " is not an object.");
  }
  function U(e10, t10, r2) {
    if (void 0 === e10) throw TypeError("Parameter " + t10 + " is required in '" + r2 + "'.");
  }
  function Q(e10, t10, r2) {
    if (void 0 === e10) throw TypeError(t10 + " is required in '" + r2 + "'.");
  }
  function Y(e10) {
    return Number(e10);
  }
  function V(e10, t10) {
    var r2, o2, n2 = Number.MAX_SAFE_INTEGER, i2 = Number(e10);
    if (!M(i2 = 0 === (r2 = i2) ? 0 : r2)) throw TypeError(t10 + " is not a finite number");
    if ((i2 = 0 === (o2 = x(i2)) ? 0 : o2) < 0 || i2 > n2) throw TypeError(t10 + " is outside the accepted range of 0 to " + n2 + ", inclusive");
    return M(i2) && 0 !== i2 ? i2 : 0;
  }
  function $(e10, t10) {
    if (!tJ(e10)) throw TypeError(t10 + " is not a ReadableStream.");
  }
  function J(e10) {
    return new ee(e10);
  }
  function K(e10, t10) {
    e10._reader._readRequests.push(t10);
  }
  function G(e10, t10, r2) {
    var o2 = e10._reader._readRequests.shift();
    r2 ? o2._closeSteps() : o2._chunkSteps(t10);
  }
  function X(e10) {
    return e10._reader._readRequests.length;
  }
  function Z(e10) {
    var t10 = e10._reader;
    return void 0 !== t10 && !!et(t10);
  }
  var ee = (function() {
    function e10(e11) {
      if (U(e11, 1, "ReadableStreamDefaultReader"), $(e11, "First parameter"), tK(e11)) throw TypeError("This stream has already been locked for exclusive reading by another reader");
      q(this, e11), this._readRequests = new C();
    }
    return Object.defineProperty(e10.prototype, "closed", { get: function() {
      return et(this) ? this._closedPromise : v(eo("closed"));
    }, enumerable: false, configurable: true }), e10.prototype.cancel = function(e11) {
      return (void 0 === e11 && (e11 = void 0), et(this)) ? void 0 === this._ownerReadableStream ? v(k("cancel")) : O(this, e11) : v(eo("cancel"));
    }, e10.prototype.read = function() {
      if (!et(this)) return v(eo("read"));
      if (void 0 === this._ownerReadableStream) return v(k("read from"));
      var e11, t10, r2 = y(function(r3, o2) {
        e11 = r3, t10 = o2;
      });
      return er(this, { _chunkSteps: function(t11) {
        return e11({ value: t11, done: false });
      }, _closeSteps: function() {
        return e11({ value: void 0, done: true });
      }, _errorSteps: function(e12) {
        return t10(e12);
      } }), r2;
    }, e10.prototype.releaseLock = function() {
      if (!et(this)) throw eo("releaseLock");
      if (void 0 !== this._ownerReadableStream) {
        if (this._readRequests.length > 0) throw TypeError("Tried to release a reader lock when that reader has pending read() calls un-settled");
        j(this);
      }
    }, e10;
  })();
  function et(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readRequests") && e10 instanceof ee;
  }
  function er(e10, t10) {
    var r2 = e10._ownerReadableStream;
    r2._disturbed = true, "closed" === r2._state ? t10._closeSteps() : "errored" === r2._state ? t10._errorSteps(r2._storedError) : r2._readableStreamController[L](t10);
  }
  function eo(e10) {
    return TypeError("ReadableStreamDefaultReader.prototype." + e10 + " can only be used on a ReadableStreamDefaultReader");
  }
  Object.defineProperties(ee.prototype, { cancel: { enumerable: true }, read: { enumerable: true }, releaseLock: { enumerable: true }, closed: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(ee.prototype, d.toStringTag, { value: "ReadableStreamDefaultReader", configurable: true }), "symbol" == typeof d.asyncIterator && ((r = {})[d.asyncIterator] = function() {
    return this;
  }, Object.defineProperty(o = r, d.asyncIterator, { enumerable: false }));
  var en = (function() {
    function e10(e11, t10) {
      this._ongoingPromise = void 0, this._isFinished = false, this._reader = e11, this._preventCancel = t10;
    }
    return e10.prototype.next = function() {
      var e11 = this, t10 = function() {
        return e11._nextSteps();
      };
      return this._ongoingPromise = this._ongoingPromise ? g(this._ongoingPromise, t10, t10) : t10(), this._ongoingPromise;
    }, e10.prototype.return = function(e11) {
      var t10 = this, r2 = function() {
        return t10._returnSteps(e11);
      };
      return this._ongoingPromise ? g(this._ongoingPromise, r2, r2) : r2();
    }, e10.prototype._nextSteps = function() {
      var e11, t10, r2 = this;
      if (this._isFinished) return Promise.resolve({ value: void 0, done: true });
      var o2 = this._reader;
      if (void 0 === o2._ownerReadableStream) return v(k("iterate"));
      var n2 = y(function(r3, o3) {
        e11 = r3, t10 = o3;
      });
      return er(o2, { _chunkSteps: function(t11) {
        r2._ongoingPromise = void 0, T(function() {
          return e11({ value: t11, done: false });
        });
      }, _closeSteps: function() {
        r2._ongoingPromise = void 0, r2._isFinished = true, j(o2), e11({ value: void 0, done: true });
      }, _errorSteps: function(e12) {
        r2._ongoingPromise = void 0, r2._isFinished = true, j(o2), t10(e12);
      } }), n2;
    }, e10.prototype._returnSteps = function(e11) {
      if (this._isFinished) return Promise.resolve({ value: e11, done: true });
      this._isFinished = true;
      var t10 = this._reader;
      if (void 0 === t10._ownerReadableStream) return v(k("finish iterating"));
      if (!this._preventCancel) {
        var r2 = O(t10, e11);
        return j(t10), g(r2, function() {
          return { value: e11, done: true };
        }, void 0);
      }
      return j(t10), m({ value: e11, done: true });
    }, e10;
  })(), ei = { next: function() {
    return ea(this) ? this._asyncIteratorImpl.next() : v(el("next"));
  }, return: function(e10) {
    return ea(this) ? this._asyncIteratorImpl.return(e10) : v(el("return"));
  } };
  function ea(e10) {
    if (!b(e10) || !Object.prototype.hasOwnProperty.call(e10, "_asyncIteratorImpl")) return false;
    try {
      return e10._asyncIteratorImpl instanceof en;
    } catch (e11) {
      return false;
    }
  }
  function el(e10) {
    return TypeError("ReadableStreamAsyncIterator." + e10 + " can only be used on a ReadableSteamAsyncIterator");
  }
  void 0 !== o && Object.setPrototypeOf(ei, o);
  var es = Number.isNaN || function(e10) {
    return e10 != e10;
  };
  function eu(e10) {
    return e10.slice();
  }
  function ec(e10, t10, r2, o2, n2) {
    new Uint8Array(e10).set(new Uint8Array(r2, o2, n2), t10);
  }
  function ed(e10, t10, r2) {
    if (e10.slice) return e10.slice(t10, r2);
    var o2 = r2 - t10, n2 = new ArrayBuffer(o2);
    return ec(n2, 0, e10, t10, o2), n2;
  }
  function ef(e10) {
    return new Uint8Array(ed(e10.buffer, e10.byteOffset, e10.byteOffset + e10.byteLength));
  }
  function eh(e10) {
    var t10 = e10._queue.shift();
    return e10._queueTotalSize -= t10.size, e10._queueTotalSize < 0 && (e10._queueTotalSize = 0), t10.value;
  }
  function eb(e10, t10, r2) {
    if (!(!("number" != typeof r2 || es(r2)) && !(r2 < 0) && 1) || 1 / 0 === r2) throw RangeError("Size must be a finite, non-NaN, non-negative number.");
    e10._queue.push({ value: t10, size: r2 }), e10._queueTotalSize += r2;
  }
  function ep(e10) {
    e10._queue = new C(), e10._queueTotalSize = 0;
  }
  var e_ = (function() {
    function e10() {
      throw TypeError("Illegal constructor");
    }
    return Object.defineProperty(e10.prototype, "view", { get: function() {
      if (!ey(this)) throw eH("view");
      return this._view;
    }, enumerable: false, configurable: true }), e10.prototype.respond = function(e11) {
      if (!ey(this)) throw eH("respond");
      if (U(e11, 1, "respond"), e11 = V(e11, "First parameter"), void 0 === this._associatedReadableByteStreamController) throw TypeError("This BYOB request has been invalidated");
      this._view.buffer, eL(this._associatedReadableByteStreamController, e11);
    }, e10.prototype.respondWithNewView = function(e11) {
      if (!ey(this)) throw eH("respondWithNewView");
      if (U(e11, 1, "respondWithNewView"), !ArrayBuffer.isView(e11)) throw TypeError("You can only respond with array buffer views");
      if (void 0 === this._associatedReadableByteStreamController) throw TypeError("This BYOB request has been invalidated");
      e11.buffer, eM(this._associatedReadableByteStreamController, e11);
    }, e10;
  })();
  Object.defineProperties(e_.prototype, { respond: { enumerable: true }, respondWithNewView: { enumerable: true }, view: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(e_.prototype, d.toStringTag, { value: "ReadableStreamBYOBRequest", configurable: true });
  var em = (function() {
    function e10() {
      throw TypeError("Illegal constructor");
    }
    return Object.defineProperty(e10.prototype, "byobRequest", { get: function() {
      if (!ev(this)) throw eN("byobRequest");
      return eF(this);
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "desiredSize", { get: function() {
      if (!ev(this)) throw eN("desiredSize");
      return eB(this);
    }, enumerable: false, configurable: true }), e10.prototype.close = function() {
      if (!ev(this)) throw eN("close");
      if (this._closeRequested) throw TypeError("The stream has already been closed; do not close it again!");
      var e11 = this._controlledReadableByteStream._state;
      if ("readable" !== e11) throw TypeError("The stream (in " + e11 + " state) is not in the readable state and cannot be closed");
      eA(this);
    }, e10.prototype.enqueue = function(e11) {
      if (!ev(this)) throw eN("enqueue");
      if (U(e11, 1, "enqueue"), !ArrayBuffer.isView(e11)) throw TypeError("chunk must be an array buffer view");
      if (0 === e11.byteLength) throw TypeError("chunk must have non-zero byteLength");
      if (0 === e11.buffer.byteLength) throw TypeError("chunk's buffer must have non-zero byteLength");
      if (this._closeRequested) throw TypeError("stream is closed or draining");
      var t10 = this._controlledReadableByteStream._state;
      if ("readable" !== t10) throw TypeError("The stream (in " + t10 + " state) is not in the readable state and cannot be enqueued to");
      ez(this, e11);
    }, e10.prototype.error = function(e11) {
      if (void 0 === e11 && (e11 = void 0), !ev(this)) throw eN("error");
      eI(this, e11);
    }, e10.prototype[B] = function(e11) {
      eS(this), ep(this);
      var t10 = this._cancelAlgorithm(e11);
      return eW(this), t10;
    }, e10.prototype[L] = function(e11) {
      var t10 = this._controlledReadableByteStream;
      if (this._queueTotalSize > 0) {
        var r2 = this._queue.shift();
        this._queueTotalSize -= r2.byteLength, eC(this);
        var o2 = new Uint8Array(r2.buffer, r2.byteOffset, r2.byteLength);
        e11._chunkSteps(o2);
        return;
      }
      var n2 = this._autoAllocateChunkSize;
      if (void 0 !== n2) {
        var i2 = void 0;
        try {
          i2 = new ArrayBuffer(n2);
        } catch (t11) {
          e11._errorSteps(t11);
          return;
        }
        var a2 = { buffer: i2, bufferByteLength: n2, byteOffset: 0, byteLength: n2, bytesFilled: 0, elementSize: 1, viewConstructor: Uint8Array, readerType: "default" };
        this._pendingPullIntos.push(a2);
      }
      K(t10, e11), eg(this);
    }, e10;
  })();
  function ev(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledReadableByteStream") && e10 instanceof em;
  }
  function ey(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_associatedReadableByteStreamController") && e10 instanceof e_;
  }
  function eg(e10) {
    var t10, r2;
    if ("readable" === (r2 = (t10 = e10)._controlledReadableByteStream)._state && !t10._closeRequested && t10._started && (Z(r2) && X(r2) > 0 || eQ(r2) && eU(r2) > 0 || eB(t10) > 0)) {
      if (e10._pulling) {
        e10._pullAgain = true;
        return;
      }
      e10._pulling = true, S(e10._pullAlgorithm(), function() {
        e10._pulling = false, e10._pullAgain && (e10._pullAgain = false, eg(e10));
      }, function(t11) {
        eI(e10, t11);
      });
    }
  }
  function eS(e10) {
    eq(e10), e10._pendingPullIntos = new C();
  }
  function ew(e10, t10) {
    var r2, o2, n2, i2, a2 = false;
    "closed" === e10._state && (a2 = true);
    var l2 = eR(t10);
    "default" === t10.readerType ? G(e10, l2, a2) : (r2 = e10, o2 = l2, n2 = a2, i2 = r2._reader._readIntoRequests.shift(), n2 ? i2._closeSteps(o2) : i2._chunkSteps(o2));
  }
  function eR(e10) {
    var t10 = e10.bytesFilled, r2 = e10.elementSize;
    return new e10.viewConstructor(e10.buffer, e10.byteOffset, t10 / r2);
  }
  function eT(e10, t10, r2, o2) {
    e10._queue.push({ buffer: t10, byteOffset: r2, byteLength: o2 }), e10._queueTotalSize += o2;
  }
  function eP(e10, t10) {
    var r2 = t10.elementSize, o2 = t10.bytesFilled - t10.bytesFilled % r2, n2 = Math.min(e10._queueTotalSize, t10.byteLength - t10.bytesFilled), i2 = t10.bytesFilled + n2, a2 = i2 - i2 % r2, l2 = n2, s2 = false;
    a2 > o2 && (l2 = a2 - t10.bytesFilled, s2 = true);
    for (var u2 = e10._queue; l2 > 0; ) {
      var c2 = u2.peek(), d2 = Math.min(l2, c2.byteLength), f2 = t10.byteOffset + t10.bytesFilled;
      ec(t10.buffer, f2, c2.buffer, c2.byteOffset, d2), c2.byteLength === d2 ? u2.shift() : (c2.byteOffset += d2, c2.byteLength -= d2), e10._queueTotalSize -= d2, eE(e10, d2, t10), l2 -= d2;
    }
    return s2;
  }
  function eE(e10, t10, r2) {
    r2.bytesFilled += t10;
  }
  function eC(e10) {
    0 === e10._queueTotalSize && e10._closeRequested ? (eW(e10), tX(e10._controlledReadableByteStream)) : eg(e10);
  }
  function eq(e10) {
    null !== e10._byobRequest && (e10._byobRequest._associatedReadableByteStreamController = void 0, e10._byobRequest._view = null, e10._byobRequest = null);
  }
  function eO(e10) {
    for (; e10._pendingPullIntos.length > 0; ) {
      if (0 === e10._queueTotalSize) return;
      var t10 = e10._pendingPullIntos.peek();
      eP(e10, t10) && (ek(e10), ew(e10._controlledReadableByteStream, t10));
    }
  }
  function ej(e10, t10) {
    var r2 = e10._pendingPullIntos.peek();
    if (eq(e10), "closed" === e10._controlledReadableByteStream._state) {
      var o2 = e10._controlledReadableByteStream;
      if (eQ(o2)) for (; eU(o2) > 0; ) ew(o2, ek(e10));
    } else if (eE(e10, t10, r2), !(r2.bytesFilled < r2.elementSize)) {
      ek(e10);
      var n2 = r2.bytesFilled % r2.elementSize;
      if (n2 > 0) {
        var i2 = r2.byteOffset + r2.bytesFilled, a2 = ed(r2.buffer, i2 - n2, i2);
        eT(e10, a2, 0, a2.byteLength);
      }
      r2.bytesFilled -= n2, ew(e10._controlledReadableByteStream, r2), eO(e10);
    }
    eg(e10);
  }
  function ek(e10) {
    return e10._pendingPullIntos.shift();
  }
  function eW(e10) {
    e10._pullAlgorithm = void 0, e10._cancelAlgorithm = void 0;
  }
  function eA(e10) {
    var t10 = e10._controlledReadableByteStream;
    if (!e10._closeRequested && "readable" === t10._state) {
      if (e10._queueTotalSize > 0) {
        e10._closeRequested = true;
        return;
      }
      if (e10._pendingPullIntos.length > 0 && e10._pendingPullIntos.peek().bytesFilled > 0) {
        var r2 = TypeError("Insufficient bytes to fill elements in the given buffer");
        throw eI(e10, r2), r2;
      }
      eW(e10), tX(t10);
    }
  }
  function ez(e10, t10) {
    var r2 = e10._controlledReadableByteStream;
    if (!e10._closeRequested && "readable" === r2._state) {
      var o2 = t10.buffer, n2 = t10.byteOffset, i2 = t10.byteLength;
      if (e10._pendingPullIntos.length > 0) {
        var a2 = e10._pendingPullIntos.peek();
        a2.buffer, a2.buffer = a2.buffer;
      }
      eq(e10), Z(r2) ? 0 === X(r2) ? eT(e10, o2, n2, i2) : (e10._pendingPullIntos.length > 0 && ek(e10), G(r2, new Uint8Array(o2, n2, i2), false)) : eQ(r2) ? (eT(e10, o2, n2, i2), eO(e10)) : eT(e10, o2, n2, i2), eg(e10);
    }
  }
  function eI(e10, t10) {
    var r2 = e10._controlledReadableByteStream;
    "readable" === r2._state && (eS(e10), ep(e10), eW(e10), tZ(r2, t10));
  }
  function eF(e10) {
    if (null === e10._byobRequest && e10._pendingPullIntos.length > 0) {
      var t10, r2, o2, n2 = e10._pendingPullIntos.peek(), i2 = new Uint8Array(n2.buffer, n2.byteOffset + n2.bytesFilled, n2.byteLength - n2.bytesFilled), a2 = Object.create(e_.prototype);
      t10 = a2, r2 = e10, o2 = i2, t10._associatedReadableByteStreamController = r2, t10._view = o2, e10._byobRequest = a2;
    }
    return e10._byobRequest;
  }
  function eB(e10) {
    var t10 = e10._controlledReadableByteStream._state;
    return "errored" === t10 ? null : "closed" === t10 ? 0 : e10._strategyHWM - e10._queueTotalSize;
  }
  function eL(e10, t10) {
    var r2 = e10._pendingPullIntos.peek();
    if ("closed" === e10._controlledReadableByteStream._state) {
      if (0 !== t10) throw TypeError("bytesWritten must be 0 when calling respond() on a closed stream");
    } else {
      if (0 === t10) throw TypeError("bytesWritten must be greater than 0 when calling respond() on a readable stream");
      if (r2.bytesFilled + t10 > r2.byteLength) throw RangeError("bytesWritten out of range");
    }
    r2.buffer = r2.buffer, ej(e10, t10);
  }
  function eM(e10, t10) {
    var r2 = e10._pendingPullIntos.peek();
    if ("closed" === e10._controlledReadableByteStream._state) {
      if (0 !== t10.byteLength) throw TypeError("The view's length must be 0 when calling respondWithNewView() on a closed stream");
    } else if (0 === t10.byteLength) throw TypeError("The view's length must be greater than 0 when calling respondWithNewView() on a readable stream");
    if (r2.byteOffset + r2.bytesFilled !== t10.byteOffset) throw RangeError("The region specified by view does not match byobRequest");
    if (r2.bufferByteLength !== t10.buffer.byteLength) throw RangeError("The buffer of view has different capacity than byobRequest");
    if (r2.bytesFilled + t10.byteLength > r2.byteLength) throw RangeError("The region specified by view is larger than byobRequest");
    var o2 = t10.byteLength;
    r2.buffer = t10.buffer, ej(e10, o2);
  }
  function ex(e10, t10, r2, o2, n2, i2, a2) {
    t10._controlledReadableByteStream = e10, t10._pullAgain = false, t10._pulling = false, t10._byobRequest = null, t10._queue = t10._queueTotalSize = void 0, ep(t10), t10._closeRequested = false, t10._started = false, t10._strategyHWM = i2, t10._pullAlgorithm = o2, t10._cancelAlgorithm = n2, t10._autoAllocateChunkSize = a2, t10._pendingPullIntos = new C(), e10._readableStreamController = t10, S(m(r2()), function() {
      t10._started = true, eg(t10);
    }, function(e11) {
      eI(t10, e11);
    });
  }
  function eH(e10) {
    return TypeError("ReadableStreamBYOBRequest.prototype." + e10 + " can only be used on a ReadableStreamBYOBRequest");
  }
  function eN(e10) {
    return TypeError("ReadableByteStreamController.prototype." + e10 + " can only be used on a ReadableByteStreamController");
  }
  Object.defineProperties(em.prototype, { close: { enumerable: true }, enqueue: { enumerable: true }, error: { enumerable: true }, byobRequest: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(em.prototype, d.toStringTag, { value: "ReadableByteStreamController", configurable: true });
  function eD(e10, t10) {
    e10._reader._readIntoRequests.push(t10);
  }
  function eU(e10) {
    return e10._reader._readIntoRequests.length;
  }
  function eQ(e10) {
    var t10 = e10._reader;
    return void 0 !== t10 && !!eV(t10);
  }
  var eY = (function() {
    function e10(e11) {
      if (U(e11, 1, "ReadableStreamBYOBReader"), $(e11, "First parameter"), tK(e11)) throw TypeError("This stream has already been locked for exclusive reading by another reader");
      if (!ev(e11._readableStreamController)) throw TypeError("Cannot construct a ReadableStreamBYOBReader for a stream not constructed with a byte source");
      q(this, e11), this._readIntoRequests = new C();
    }
    return Object.defineProperty(e10.prototype, "closed", { get: function() {
      return eV(this) ? this._closedPromise : v(eJ("closed"));
    }, enumerable: false, configurable: true }), e10.prototype.cancel = function(e11) {
      return (void 0 === e11 && (e11 = void 0), eV(this)) ? void 0 === this._ownerReadableStream ? v(k("cancel")) : O(this, e11) : v(eJ("cancel"));
    }, e10.prototype.read = function(e11) {
      if (!eV(this)) return v(eJ("read"));
      if (!ArrayBuffer.isView(e11)) return v(TypeError("view must be an array buffer view"));
      if (0 === e11.byteLength) return v(TypeError("view must have non-zero byteLength"));
      if (0 === e11.buffer.byteLength) return v(TypeError("view's buffer must have non-zero byteLength"));
      if (e11.buffer, void 0 === this._ownerReadableStream) return v(k("read from"));
      var t10, r2, o2 = y(function(e12, o3) {
        t10 = e12, r2 = o3;
      });
      return e$(this, e11, { _chunkSteps: function(e12) {
        return t10({ value: e12, done: false });
      }, _closeSteps: function(e12) {
        return t10({ value: e12, done: true });
      }, _errorSteps: function(e12) {
        return r2(e12);
      } }), o2;
    }, e10.prototype.releaseLock = function() {
      if (!eV(this)) throw eJ("releaseLock");
      if (void 0 !== this._ownerReadableStream) {
        if (this._readIntoRequests.length > 0) throw TypeError("Tried to release a reader lock when that reader has pending read() calls un-settled");
        j(this);
      }
    }, e10;
  })();
  function eV(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readIntoRequests") && e10 instanceof eY;
  }
  function e$(e10, t10, r2) {
    var o2 = e10._ownerReadableStream;
    o2._disturbed = true, "errored" === o2._state ? r2._errorSteps(o2._storedError) : (function(e11, t11, r3) {
      var o3 = e11._controlledReadableByteStream, n2 = 1;
      t11.constructor !== DataView && (n2 = t11.constructor.BYTES_PER_ELEMENT);
      var i2 = t11.constructor, a2 = t11.buffer, l2 = { buffer: a2, bufferByteLength: a2.byteLength, byteOffset: t11.byteOffset, byteLength: t11.byteLength, bytesFilled: 0, elementSize: n2, viewConstructor: i2, readerType: "byob" };
      if (e11._pendingPullIntos.length > 0) {
        e11._pendingPullIntos.push(l2), eD(o3, r3);
        return;
      }
      if ("closed" === o3._state) {
        var s2 = new i2(l2.buffer, l2.byteOffset, 0);
        r3._closeSteps(s2);
        return;
      }
      if (e11._queueTotalSize > 0) {
        if (eP(e11, l2)) {
          var u2 = eR(l2);
          eC(e11), r3._chunkSteps(u2);
          return;
        }
        if (e11._closeRequested) {
          var c2 = TypeError("Insufficient bytes to fill elements in the given buffer");
          eI(e11, c2), r3._errorSteps(c2);
          return;
        }
      }
      e11._pendingPullIntos.push(l2), eD(o3, r3), eg(e11);
    })(o2._readableStreamController, t10, r2);
  }
  function eJ(e10) {
    return TypeError("ReadableStreamBYOBReader.prototype." + e10 + " can only be used on a ReadableStreamBYOBReader");
  }
  function eK(e10, t10) {
    var r2 = e10.highWaterMark;
    if (void 0 === r2) return t10;
    if (es(r2) || r2 < 0) throw RangeError("Invalid highWaterMark");
    return r2;
  }
  function eG(e10) {
    var t10 = e10.size;
    return t10 || function() {
      return 1;
    };
  }
  function eX(e10, t10) {
    H(e10, t10);
    var r2, o2 = null == e10 ? void 0 : e10.highWaterMark, n2 = null == e10 ? void 0 : e10.size;
    return { highWaterMark: void 0 === o2 ? void 0 : Y(o2), size: void 0 === n2 ? void 0 : (N(r2 = n2, t10 + " has member 'size' that"), function(e11) {
      return Y(r2(e11));
    }) };
  }
  function eZ(e10, t10) {
    if (!e6(e10)) throw TypeError(t10 + " is not a WritableStream.");
  }
  Object.defineProperties(eY.prototype, { cancel: { enumerable: true }, read: { enumerable: true }, releaseLock: { enumerable: true }, closed: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(eY.prototype, d.toStringTag, { value: "ReadableStreamBYOBReader", configurable: true });
  var e0 = "function" == typeof AbortController, e1 = (function() {
    function e10(e11, t10) {
      void 0 === e11 && (e11 = {}), void 0 === t10 && (t10 = {}), void 0 === e11 ? e11 = null : D(e11, "First parameter");
      var r2, o2, n2, i2, a2, l2, s2, u2, c2, d2, f2, h2, b2, p2, _2, v2, y2, g2, S2, w2, R2, T2, C2, q2, O2 = eX(t10, "Second parameter"), j2 = (S2 = "First parameter", H(g2 = e11, S2), w2 = null == g2 ? void 0 : g2.abort, R2 = null == g2 ? void 0 : g2.close, T2 = null == g2 ? void 0 : g2.start, C2 = null == g2 ? void 0 : g2.type, q2 = null == g2 ? void 0 : g2.write, { abort: void 0 === w2 ? void 0 : (d2 = w2, f2 = g2, N(d2, S2 + " has member 'abort' that"), function(e12) {
        return E(d2, f2, [e12]);
      }), close: void 0 === R2 ? void 0 : (h2 = R2, b2 = g2, N(h2, S2 + " has member 'close' that"), function() {
        return E(h2, b2, []);
      }), start: void 0 === T2 ? void 0 : (p2 = T2, _2 = g2, N(p2, S2 + " has member 'start' that"), function(e12) {
        return P(p2, _2, [e12]);
      }), write: void 0 === q2 ? void 0 : (v2 = q2, y2 = g2, N(v2, S2 + " has member 'write' that"), function(e12, t11) {
        return E(v2, y2, [e12, t11]);
      }), type: C2 });
      if (e2(this), void 0 !== j2.type) throw RangeError("Invalid type is specified");
      var k2 = eG(O2);
      r2 = this, o2 = j2, n2 = eK(O2, 1), i2 = k2, a2 = Object.create(tc.prototype), l2 = function() {
      }, s2 = function() {
        return m(void 0);
      }, u2 = function() {
        return m(void 0);
      }, c2 = function() {
        return m(void 0);
      }, void 0 !== o2.start && (l2 = function() {
        return o2.start(a2);
      }), void 0 !== o2.write && (s2 = function(e12) {
        return o2.write(e12, a2);
      }), void 0 !== o2.close && (u2 = function() {
        return o2.close();
      }), void 0 !== o2.abort && (c2 = function(e12) {
        return o2.abort(e12);
      }), tf(r2, a2, l2, s2, u2, c2, n2, i2);
    }
    return Object.defineProperty(e10.prototype, "locked", { get: function() {
      if (!e6(this)) throw tv("locked");
      return e8(this);
    }, enumerable: false, configurable: true }), e10.prototype.abort = function(e11) {
      return (void 0 === e11 && (e11 = void 0), e6(this)) ? e8(this) ? v(TypeError("Cannot abort a stream that already has a writer")) : e3(this, e11) : v(tv("abort"));
    }, e10.prototype.close = function() {
      return e6(this) ? e8(this) ? v(TypeError("Cannot close a stream that already has a writer")) : te(this) ? v(TypeError("Cannot close an already-closing stream")) : e4(this) : v(tv("close"));
    }, e10.prototype.getWriter = function() {
      var e11;
      if (!e6(this)) throw tv("getWriter");
      return e11 = this, new to(e11);
    }, e10;
  })();
  function e2(e10) {
    e10._state = "writable", e10._storedError = void 0, e10._writer = void 0, e10._writableStreamController = void 0, e10._writeRequests = new C(), e10._inFlightWriteRequest = void 0, e10._closeRequest = void 0, e10._inFlightCloseRequest = void 0, e10._pendingAbortRequest = void 0, e10._backpressure = false;
  }
  function e6(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_writableStreamController") && e10 instanceof e1;
  }
  function e8(e10) {
    return void 0 !== e10._writer;
  }
  function e3(e10, t10) {
    if ("closed" === e10._state || "errored" === e10._state) return m(void 0);
    e10._writableStreamController._abortReason = t10, null == (r2 = e10._writableStreamController._abortController) || r2.abort();
    var r2, o2 = e10._state;
    if ("closed" === o2 || "errored" === o2) return m(void 0);
    if (void 0 !== e10._pendingAbortRequest) return e10._pendingAbortRequest._promise;
    var n2 = false;
    "erroring" === o2 && (n2 = true, t10 = void 0);
    var i2 = y(function(r3, o3) {
      e10._pendingAbortRequest = { _promise: void 0, _resolve: r3, _reject: o3, _reason: t10, _wasAlreadyErroring: n2 };
    });
    return e10._pendingAbortRequest._promise = i2, n2 || e9(e10, t10), i2;
  }
  function e4(e10) {
    var t10, r2 = e10._state;
    if ("closed" === r2 || "errored" === r2) return v(TypeError("The stream (in " + r2 + " state) is not in the writable state and cannot be closed"));
    var o2 = y(function(t11, r3) {
      e10._closeRequest = { _resolve: t11, _reject: r3 };
    }), n2 = e10._writer;
    return void 0 !== n2 && e10._backpressure && "writable" === r2 && tq(n2), eb(t10 = e10._writableStreamController, tu, 0), tp(t10), o2;
  }
  function e5(e10, t10) {
    "writable" === e10._state ? e9(e10, t10) : e7(e10);
  }
  function e9(e10, t10) {
    var r2, o2 = e10._writableStreamController;
    e10._state = "erroring", e10._storedError = t10;
    var n2 = e10._writer;
    void 0 !== n2 && ta(n2, t10), void 0 === (r2 = e10)._inFlightWriteRequest && void 0 === r2._inFlightCloseRequest && o2._started && e7(e10);
  }
  function e7(e10) {
    e10._state = "errored", e10._writableStreamController[F]();
    var t10 = e10._storedError;
    if (e10._writeRequests.forEach(function(e11) {
      e11._reject(t10);
    }), e10._writeRequests = new C(), void 0 === e10._pendingAbortRequest) return void tt(e10);
    var r2 = e10._pendingAbortRequest;
    if (e10._pendingAbortRequest = void 0, r2._wasAlreadyErroring) {
      r2._reject(t10), tt(e10);
      return;
    }
    S(e10._writableStreamController[I](r2._reason), function() {
      r2._resolve(), tt(e10);
    }, function(t11) {
      r2._reject(t11), tt(e10);
    });
  }
  function te(e10) {
    return void 0 !== e10._closeRequest || void 0 !== e10._inFlightCloseRequest;
  }
  function tt(e10) {
    void 0 !== e10._closeRequest && (e10._closeRequest._reject(e10._storedError), e10._closeRequest = void 0);
    var t10 = e10._writer;
    void 0 !== t10 && tR(t10, e10._storedError);
  }
  function tr(e10, t10) {
    var r2 = e10._writer;
    void 0 !== r2 && t10 !== e10._backpressure && (t10 ? tP(r2) : tq(r2)), e10._backpressure = t10;
  }
  Object.defineProperties(e1.prototype, { abort: { enumerable: true }, close: { enumerable: true }, getWriter: { enumerable: true }, locked: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(e1.prototype, d.toStringTag, { value: "WritableStream", configurable: true });
  var to = (function() {
    function e10(e11) {
      if (U(e11, 1, "WritableStreamDefaultWriter"), eZ(e11, "First parameter"), e8(e11)) throw TypeError("This stream has already been locked for exclusive writing by another writer");
      this._ownerWritableStream = e11, e11._writer = this;
      var t10 = e11._state;
      if ("writable" === t10) {
        !te(e11) && e11._backpressure ? tP(this) : (r2 = this, tP(r2), tq(r2)), tw(this);
      } else if ("erroring" === t10) tE(this, e11._storedError), tw(this);
      else if ("closed" === t10) {
        o2 = this, tP(o2), tq(o2), n2 = this, tw(n2), tT(n2);
      } else {
        var r2, o2, n2, i2, a2, l2 = e11._storedError;
        tE(this, l2), i2 = this, a2 = l2, tw(i2), tR(i2, a2);
      }
    }
    return Object.defineProperty(e10.prototype, "closed", { get: function() {
      return tn(this) ? this._closedPromise : v(tg("closed"));
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "desiredSize", { get: function() {
      var e11, t10, r2;
      if (!tn(this)) throw tg("desiredSize");
      if (void 0 === this._ownerWritableStream) throw tS("desiredSize");
      return e11 = this, "errored" === (r2 = (t10 = e11._ownerWritableStream)._state) || "erroring" === r2 ? null : "closed" === r2 ? 0 : tb(t10._writableStreamController);
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "ready", { get: function() {
      return tn(this) ? this._readyPromise : v(tg("ready"));
    }, enumerable: false, configurable: true }), e10.prototype.abort = function(e11) {
      var t10, r2;
      if (void 0 === e11 && (e11 = void 0), !tn(this)) return v(tg("abort"));
      if (void 0 === this._ownerWritableStream) return v(tS("abort"));
      return t10 = this, r2 = e11, e3(t10._ownerWritableStream, r2);
    }, e10.prototype.close = function() {
      if (!tn(this)) return v(tg("close"));
      var e11 = this._ownerWritableStream;
      return void 0 === e11 ? v(tS("close")) : te(e11) ? v(TypeError("Cannot close an already-closing stream")) : ti(this);
    }, e10.prototype.releaseLock = function() {
      if (!tn(this)) throw tg("releaseLock");
      void 0 !== this._ownerWritableStream && tl(this);
    }, e10.prototype.write = function(e11) {
      return (void 0 === e11 && (e11 = void 0), tn(this)) ? void 0 === this._ownerWritableStream ? v(tS("write to")) : ts(this, e11) : v(tg("write"));
    }, e10;
  })();
  function tn(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_ownerWritableStream") && e10 instanceof to;
  }
  function ti(e10) {
    return e4(e10._ownerWritableStream);
  }
  function ta(e10, t10) {
    "pending" === e10._readyPromiseState ? tC(e10, t10) : tE(e10, t10);
  }
  function tl(e10) {
    var t10 = e10._ownerWritableStream, r2 = TypeError("Writer was released and can no longer be used to monitor the stream's closedness");
    ta(e10, r2), "pending" === e10._closedPromiseState ? tR(e10, r2) : (function(e11, t11) {
      tw(e11), tR(e11, t11);
    })(e10, r2), t10._writer = void 0, e10._ownerWritableStream = void 0;
  }
  function ts(e10, t10) {
    var r2 = e10._ownerWritableStream, o2 = r2._writableStreamController, n2 = (function(e11, t11) {
      try {
        return e11._strategySizeAlgorithm(t11);
      } catch (t12) {
        return t_(e11, t12), 1;
      }
    })(o2, t10);
    if (r2 !== e10._ownerWritableStream) return v(tS("write to"));
    var i2 = r2._state;
    if ("errored" === i2) return v(r2._storedError);
    if (te(r2) || "closed" === i2) return v(TypeError("The stream is closing or closed and cannot be written to"));
    if ("erroring" === i2) return v(r2._storedError);
    var a2 = y(function(e11, t11) {
      r2._writeRequests.push({ _resolve: e11, _reject: t11 });
    });
    return (function(e11, t11, r3) {
      try {
        eb(e11, t11, r3);
      } catch (t12) {
        t_(e11, t12);
        return;
      }
      var o3 = e11._controlledWritableStream;
      te(o3) || "writable" !== o3._state || tr(o3, (function(e12) {
        return 0 >= tb(e12);
      })(e11)), tp(e11);
    })(o2, t10, n2), a2;
  }
  Object.defineProperties(to.prototype, { abort: { enumerable: true }, close: { enumerable: true }, releaseLock: { enumerable: true }, write: { enumerable: true }, closed: { enumerable: true }, desiredSize: { enumerable: true }, ready: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(to.prototype, d.toStringTag, { value: "WritableStreamDefaultWriter", configurable: true });
  var tu = {}, tc = (function() {
    function e10() {
      throw TypeError("Illegal constructor");
    }
    return Object.defineProperty(e10.prototype, "abortReason", { get: function() {
      if (!td(this)) throw ty("abortReason");
      return this._abortReason;
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "signal", { get: function() {
      if (!td(this)) throw ty("signal");
      if (void 0 === this._abortController) throw TypeError("WritableStreamDefaultController.prototype.signal is not supported");
      return this._abortController.signal;
    }, enumerable: false, configurable: true }), e10.prototype.error = function(e11) {
      if (void 0 === e11 && (e11 = void 0), !td(this)) throw ty("error");
      "writable" === this._controlledWritableStream._state && tm(this, e11);
    }, e10.prototype[I] = function(e11) {
      var t10 = this._abortAlgorithm(e11);
      return th(this), t10;
    }, e10.prototype[F] = function() {
      ep(this);
    }, e10;
  })();
  function td(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledWritableStream") && e10 instanceof tc;
  }
  function tf(e10, t10, r2, o2, n2, i2, a2, l2) {
    t10._controlledWritableStream = e10, e10._writableStreamController = t10, t10._queue = void 0, t10._queueTotalSize = void 0, ep(t10), t10._abortReason = void 0, t10._abortController = (function() {
      if (e0) return new AbortController();
    })(), t10._started = false, t10._strategySizeAlgorithm = l2, t10._strategyHWM = a2, t10._writeAlgorithm = o2, t10._closeAlgorithm = n2, t10._abortAlgorithm = i2, tr(e10, 0 >= tb(t10)), S(m(r2()), function() {
      t10._started = true, tp(t10);
    }, function(r3) {
      t10._started = true, e5(e10, r3);
    });
  }
  function th(e10) {
    e10._writeAlgorithm = void 0, e10._closeAlgorithm = void 0, e10._abortAlgorithm = void 0, e10._strategySizeAlgorithm = void 0;
  }
  function tb(e10) {
    return e10._strategyHWM - e10._queueTotalSize;
  }
  function tp(e10) {
    var t10 = e10._controlledWritableStream;
    if (e10._started && void 0 === t10._inFlightWriteRequest) {
      if ("erroring" === t10._state) return void e7(t10);
      if (0 !== e10._queue.length) {
        var r2 = e10._queue.peek().value;
        r2 === tu ? (function(e11) {
          var t11 = e11._controlledWritableStream;
          t11._inFlightCloseRequest = t11._closeRequest, t11._closeRequest = void 0, eh(e11);
          var r3 = e11._closeAlgorithm();
          th(e11), S(r3, function() {
            var e12;
            t11._inFlightCloseRequest._resolve(void 0), t11._inFlightCloseRequest = void 0, "erroring" === t11._state && (t11._storedError = void 0, void 0 !== t11._pendingAbortRequest && (t11._pendingAbortRequest._resolve(), t11._pendingAbortRequest = void 0)), t11._state = "closed", void 0 !== (e12 = t11._writer) && tT(e12);
          }, function(e12) {
            t11._inFlightCloseRequest._reject(e12), t11._inFlightCloseRequest = void 0, void 0 !== t11._pendingAbortRequest && (t11._pendingAbortRequest._reject(e12), t11._pendingAbortRequest = void 0), e5(t11, e12);
          });
        })(e10) : (function(e11, t11) {
          var r3 = e11._controlledWritableStream;
          r3._inFlightWriteRequest = r3._writeRequests.shift(), S(e11._writeAlgorithm(t11), function() {
            r3._inFlightWriteRequest._resolve(void 0), r3._inFlightWriteRequest = void 0;
            var t12 = r3._state;
            eh(e11), te(r3) || "writable" !== t12 || tr(r3, (function(e12) {
              return 0 >= tb(e12);
            })(e11)), tp(e11);
          }, function(t12) {
            "writable" === r3._state && th(e11), r3._inFlightWriteRequest._reject(t12), r3._inFlightWriteRequest = void 0, e5(r3, t12);
          });
        })(e10, r2);
      }
    }
  }
  function t_(e10, t10) {
    "writable" === e10._controlledWritableStream._state && tm(e10, t10);
  }
  function tm(e10, t10) {
    var r2 = e10._controlledWritableStream;
    th(e10), e9(r2, t10);
  }
  function tv(e10) {
    return TypeError("WritableStream.prototype." + e10 + " can only be used on a WritableStream");
  }
  function ty(e10) {
    return TypeError("WritableStreamDefaultController.prototype." + e10 + " can only be used on a WritableStreamDefaultController");
  }
  function tg(e10) {
    return TypeError("WritableStreamDefaultWriter.prototype." + e10 + " can only be used on a WritableStreamDefaultWriter");
  }
  function tS(e10) {
    return TypeError("Cannot " + e10 + " a stream using a released writer");
  }
  function tw(e10) {
    e10._closedPromise = y(function(t10, r2) {
      e10._closedPromise_resolve = t10, e10._closedPromise_reject = r2, e10._closedPromiseState = "pending";
    });
  }
  Object.defineProperties(tc.prototype, { abortReason: { enumerable: true }, signal: { enumerable: true }, error: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(tc.prototype, d.toStringTag, { value: "WritableStreamDefaultController", configurable: true });
  function tR(e10, t10) {
    void 0 !== e10._closedPromise_reject && (R(e10._closedPromise), e10._closedPromise_reject(t10), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0, e10._closedPromiseState = "rejected");
  }
  function tT(e10) {
    void 0 !== e10._closedPromise_resolve && (e10._closedPromise_resolve(void 0), e10._closedPromise_resolve = void 0, e10._closedPromise_reject = void 0, e10._closedPromiseState = "resolved");
  }
  function tP(e10) {
    e10._readyPromise = y(function(t10, r2) {
      e10._readyPromise_resolve = t10, e10._readyPromise_reject = r2;
    }), e10._readyPromiseState = "pending";
  }
  function tE(e10, t10) {
    tP(e10), tC(e10, t10);
  }
  function tC(e10, t10) {
    void 0 !== e10._readyPromise_reject && (R(e10._readyPromise), e10._readyPromise_reject(t10), e10._readyPromise_resolve = void 0, e10._readyPromise_reject = void 0, e10._readyPromiseState = "rejected");
  }
  function tq(e10) {
    void 0 !== e10._readyPromise_resolve && (e10._readyPromise_resolve(void 0), e10._readyPromise_resolve = void 0, e10._readyPromise_reject = void 0, e10._readyPromiseState = "fulfilled");
  }
  var tO = "u" > typeof DOMException ? DOMException : void 0, tj = !(function(e10) {
    if ("function" != typeof e10 && "object" != typeof e10) return false;
    try {
      return new e10(), true;
    } catch (e11) {
      return false;
    }
  })(tO) ? ((t = function(e10, t10) {
    this.message = e10 || "", this.name = t10 || "Error", Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }).prototype = Object.create(Error.prototype), Object.defineProperty(t.prototype, "constructor", { value: t, writable: true, configurable: true }), t) : tO;
  function tk(e10, t10, r2, o2, n2, i2) {
    var a2 = J(e10), l2 = new to(t10);
    e10._disturbed = true;
    var s2 = false, u2 = m(void 0);
    return y(function(c2, d2) {
      if (void 0 !== i2) {
        if (h2 = function() {
          var r3 = new tj("Aborted", "AbortError"), i3 = [];
          o2 || i3.push(function() {
            return "writable" === t10._state ? e3(t10, r3) : m(void 0);
          }), n2 || i3.push(function() {
            return "readable" === e10._state ? tG(e10, r3) : m(void 0);
          }), C2(function() {
            return Promise.all(i3.map(function(e11) {
              return e11();
            }));
          }, true, r3);
        }, i2.aborted) return void h2();
        i2.addEventListener("abort", h2);
      }
      if (E2(e10, a2._closedPromise, function(e11) {
        o2 ? q2(true, e11) : C2(function() {
          return e3(t10, e11);
        }, true, e11);
      }), E2(t10, l2._closedPromise, function(t11) {
        n2 ? q2(true, t11) : C2(function() {
          return tG(e10, t11);
        }, true, t11);
      }), b2 = e10, p2 = a2._closedPromise, _2 = function() {
        r2 ? q2() : C2(function() {
          var e11 = l2._ownerWritableStream, t11 = e11._state;
          return te(e11) || "closed" === t11 ? m(void 0) : "errored" === t11 ? v(e11._storedError) : ti(l2);
        });
      }, "closed" === b2._state ? _2() : S(p2, _2), te(t10) || "closed" === t10._state) {
        var h2, b2, p2, _2, T2 = TypeError("the destination writable stream closed before all data could be piped to it");
        n2 ? q2(true, T2) : C2(function() {
          return tG(e10, T2);
        }, true, T2);
      }
      function P2() {
        var e11 = u2;
        return g(u2, function() {
          return e11 !== u2 ? P2() : void 0;
        });
      }
      function E2(e11, t11, r3) {
        "errored" === e11._state ? r3(e11._storedError) : w(t11, r3);
      }
      function C2(e11, r3, o3) {
        if (!s2) if (s2 = true, "writable" !== t10._state || te(t10)) n3();
        else S(P2(), n3);
        function n3() {
          S(e11(), function() {
            return O2(r3, o3);
          }, function(e12) {
            return O2(true, e12);
          });
        }
      }
      function q2(e11, r3) {
        if (!s2) if (s2 = true, "writable" !== t10._state || te(t10)) O2(e11, r3);
        else S(P2(), function() {
          return O2(e11, r3);
        });
      }
      function O2(e11, t11) {
        tl(l2), j(a2), void 0 !== i2 && i2.removeEventListener("abort", h2), e11 ? d2(t11) : c2(void 0);
      }
      R(y(function(e11, t11) {
        !(function r3(o3) {
          o3 ? e11() : g(s2 ? m(true) : g(l2._readyPromise, function() {
            return y(function(e12, t12) {
              er(a2, { _chunkSteps: function(t13) {
                u2 = g(ts(l2, t13), void 0, f), e12(false);
              }, _closeSteps: function() {
                return e12(true);
              }, _errorSteps: t12 });
            });
          }), r3, t11);
        })(false);
      }));
    });
  }
  var tW = (function() {
    function e10() {
      throw TypeError("Illegal constructor");
    }
    return Object.defineProperty(e10.prototype, "desiredSize", { get: function() {
      if (!tA(this)) throw tD("desiredSize");
      return tx(this);
    }, enumerable: false, configurable: true }), e10.prototype.close = function() {
      if (!tA(this)) throw tD("close");
      if (!tH(this)) throw TypeError("The stream is not in a state that permits close");
      tB(this);
    }, e10.prototype.enqueue = function(e11) {
      if (void 0 === e11 && (e11 = void 0), !tA(this)) throw tD("enqueue");
      if (!tH(this)) throw TypeError("The stream is not in a state that permits enqueue");
      return tL(this, e11);
    }, e10.prototype.error = function(e11) {
      if (void 0 === e11 && (e11 = void 0), !tA(this)) throw tD("error");
      tM(this, e11);
    }, e10.prototype[B] = function(e11) {
      ep(this);
      var t10 = this._cancelAlgorithm(e11);
      return tF(this), t10;
    }, e10.prototype[L] = function(e11) {
      var t10 = this._controlledReadableStream;
      if (this._queue.length > 0) {
        var r2 = eh(this);
        this._closeRequested && 0 === this._queue.length ? (tF(this), tX(t10)) : tz(this), e11._chunkSteps(r2);
      } else K(t10, e11), tz(this);
    }, e10;
  })();
  function tA(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledReadableStream") && e10 instanceof tW;
  }
  function tz(e10) {
    if (tI(e10)) {
      if (e10._pulling) {
        e10._pullAgain = true;
        return;
      }
      e10._pulling = true, S(e10._pullAlgorithm(), function() {
        e10._pulling = false, e10._pullAgain && (e10._pullAgain = false, tz(e10));
      }, function(t10) {
        tM(e10, t10);
      });
    }
  }
  function tI(e10) {
    var t10 = e10._controlledReadableStream;
    return !!tH(e10) && !!e10._started && !!(tK(t10) && X(t10) > 0 || tx(e10) > 0);
  }
  function tF(e10) {
    e10._pullAlgorithm = void 0, e10._cancelAlgorithm = void 0, e10._strategySizeAlgorithm = void 0;
  }
  function tB(e10) {
    if (tH(e10)) {
      var t10 = e10._controlledReadableStream;
      e10._closeRequested = true, 0 === e10._queue.length && (tF(e10), tX(t10));
    }
  }
  function tL(e10, t10) {
    if (tH(e10)) {
      var r2 = e10._controlledReadableStream;
      if (tK(r2) && X(r2) > 0) G(r2, t10, false);
      else {
        var o2 = void 0;
        try {
          o2 = e10._strategySizeAlgorithm(t10);
        } catch (t11) {
          throw tM(e10, t11), t11;
        }
        try {
          eb(e10, t10, o2);
        } catch (t11) {
          throw tM(e10, t11), t11;
        }
      }
      tz(e10);
    }
  }
  function tM(e10, t10) {
    var r2 = e10._controlledReadableStream;
    "readable" === r2._state && (ep(e10), tF(e10), tZ(r2, t10));
  }
  function tx(e10) {
    var t10 = e10._controlledReadableStream._state;
    return "errored" === t10 ? null : "closed" === t10 ? 0 : e10._strategyHWM - e10._queueTotalSize;
  }
  function tH(e10) {
    var t10 = e10._controlledReadableStream._state;
    return !e10._closeRequested && "readable" === t10;
  }
  function tN(e10, t10, r2, o2, n2, i2, a2) {
    t10._controlledReadableStream = e10, t10._queue = void 0, t10._queueTotalSize = void 0, ep(t10), t10._started = false, t10._closeRequested = false, t10._pullAgain = false, t10._pulling = false, t10._strategySizeAlgorithm = a2, t10._strategyHWM = i2, t10._pullAlgorithm = o2, t10._cancelAlgorithm = n2, e10._readableStreamController = t10, S(m(r2()), function() {
      t10._started = true, tz(t10);
    }, function(e11) {
      tM(t10, e11);
    });
  }
  function tD(e10) {
    return TypeError("ReadableStreamDefaultController.prototype." + e10 + " can only be used on a ReadableStreamDefaultController");
  }
  function tU(e10, t10) {
    H(e10, t10);
    var r2 = null == e10 ? void 0 : e10.preventAbort, o2 = null == e10 ? void 0 : e10.preventCancel, n2 = null == e10 ? void 0 : e10.preventClose, i2 = null == e10 ? void 0 : e10.signal;
    return void 0 !== i2 && (function(e11, t11) {
      if (!(function(e12) {
        if ("object" != typeof e12 || null === e12) return false;
        try {
          return "boolean" == typeof e12.aborted;
        } catch (e13) {
          return false;
        }
      })(e11)) throw TypeError(t11 + " is not an AbortSignal.");
    })(i2, t10 + " has member 'signal' that"), { preventAbort: !!r2, preventCancel: !!o2, preventClose: !!n2, signal: i2 };
  }
  Object.defineProperties(tW.prototype, { close: { enumerable: true }, enqueue: { enumerable: true }, error: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(tW.prototype, d.toStringTag, { value: "ReadableStreamDefaultController", configurable: true });
  var tQ = (function() {
    function e10(e11, t10) {
      void 0 === e11 && (e11 = {}), void 0 === t10 && (t10 = {}), void 0 === e11 ? e11 = null : D(e11, "First parameter");
      var r2 = eX(t10, "Second parameter"), o2 = (f2 = "First parameter", H(d2 = e11, f2), h2 = null == d2 ? void 0 : d2.autoAllocateChunkSize, b2 = null == d2 ? void 0 : d2.cancel, p2 = null == d2 ? void 0 : d2.pull, _2 = null == d2 ? void 0 : d2.start, v2 = null == d2 ? void 0 : d2.type, { autoAllocateChunkSize: void 0 === h2 ? void 0 : V(h2, f2 + " has member 'autoAllocateChunkSize' that"), cancel: void 0 === b2 ? void 0 : (i2 = b2, a2 = d2, N(i2, f2 + " has member 'cancel' that"), function(e12) {
        return E(i2, a2, [e12]);
      }), pull: void 0 === p2 ? void 0 : (l2 = p2, s2 = d2, N(l2, f2 + " has member 'pull' that"), function(e12) {
        return E(l2, s2, [e12]);
      }), start: void 0 === _2 ? void 0 : (u2 = _2, c2 = d2, N(u2, f2 + " has member 'start' that"), function(e12) {
        return P(u2, c2, [e12]);
      }), type: void 0 === v2 ? void 0 : (function(e12, t11) {
        if ("bytes" != (e12 = "" + e12)) throw TypeError(t11 + " '" + e12 + "' is not a valid enumeration value for ReadableStreamType");
        return e12;
      })(v2, f2 + " has member 'type' that") });
      if (t$(this), "bytes" === o2.type) {
        if (void 0 !== r2.size) throw RangeError("The strategy for a byte stream cannot have a size function");
        var n2 = eK(r2, 0);
        !(function(e12, t11, r3) {
          var o3 = Object.create(em.prototype), n3 = function() {
          }, i3 = function() {
            return m(void 0);
          }, a3 = function() {
            return m(void 0);
          };
          void 0 !== t11.start && (n3 = function() {
            return t11.start(o3);
          }), void 0 !== t11.pull && (i3 = function() {
            return t11.pull(o3);
          }), void 0 !== t11.cancel && (a3 = function(e13) {
            return t11.cancel(e13);
          });
          var l3 = t11.autoAllocateChunkSize;
          if (0 === l3) throw TypeError("autoAllocateChunkSize must be greater than 0");
          ex(e12, o3, n3, i3, a3, r3, l3);
        })(this, o2, n2);
      } else {
        var i2, a2, l2, s2, u2, c2, d2, f2, h2, b2, p2, _2, v2, y2, g2, S2, w2, R2, T2 = eG(r2), n2 = eK(r2, 1);
        y2 = n2, g2 = Object.create(tW.prototype), S2 = function() {
        }, w2 = function() {
          return m(void 0);
        }, R2 = function() {
          return m(void 0);
        }, void 0 !== o2.start && (S2 = function() {
          return o2.start(g2);
        }), void 0 !== o2.pull && (w2 = function() {
          return o2.pull(g2);
        }), void 0 !== o2.cancel && (R2 = function(e12) {
          return o2.cancel(e12);
        }), tN(this, g2, S2, w2, R2, y2, T2);
      }
    }
    return Object.defineProperty(e10.prototype, "locked", { get: function() {
      if (!tJ(this)) throw t0("locked");
      return tK(this);
    }, enumerable: false, configurable: true }), e10.prototype.cancel = function(e11) {
      return (void 0 === e11 && (e11 = void 0), tJ(this)) ? tK(this) ? v(TypeError("Cannot cancel a stream that already has a reader")) : tG(this, e11) : v(t0("cancel"));
    }, e10.prototype.getReader = function(e11) {
      var t10, r2, o2;
      if (void 0 === e11 && (e11 = void 0), !tJ(this)) throw t0("getReader");
      return void 0 === (r2 = "First parameter", H(t10 = e11, r2), { mode: void 0 === (o2 = null == t10 ? void 0 : t10.mode) ? void 0 : (function(e12, t11) {
        if ("byob" != (e12 = "" + e12)) throw TypeError(t11 + " '" + e12 + "' is not a valid enumeration value for ReadableStreamReaderMode");
        return e12;
      })(o2, r2 + " has member 'mode' that") }).mode ? J(this) : new eY(this);
    }, e10.prototype.pipeThrough = function(e11, t10) {
      if (void 0 === t10 && (t10 = {}), !tJ(this)) throw t0("pipeThrough");
      U(e11, 1, "pipeThrough");
      var r2, o2, n2, i2 = (H(e11, r2 = "First parameter"), Q(o2 = null == e11 ? void 0 : e11.readable, "readable", "ReadableWritablePair"), $(o2, r2 + " has member 'readable' that"), Q(n2 = null == e11 ? void 0 : e11.writable, "writable", "ReadableWritablePair"), eZ(n2, r2 + " has member 'writable' that"), { readable: o2, writable: n2 }), a2 = tU(t10, "Second parameter");
      if (tK(this)) throw TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked ReadableStream");
      if (e8(i2.writable)) throw TypeError("ReadableStream.prototype.pipeThrough cannot be used on a locked WritableStream");
      return R(tk(this, i2.writable, a2.preventClose, a2.preventAbort, a2.preventCancel, a2.signal)), i2.readable;
    }, e10.prototype.pipeTo = function(e11, t10) {
      var r2;
      if (void 0 === t10 && (t10 = {}), !tJ(this)) return v(t0("pipeTo"));
      if (void 0 === e11) return v("Parameter 1 is required in 'pipeTo'.");
      if (!e6(e11)) return v(TypeError("ReadableStream.prototype.pipeTo's first argument must be a WritableStream"));
      try {
        r2 = tU(t10, "Second parameter");
      } catch (e12) {
        return v(e12);
      }
      return tK(this) ? v(TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked ReadableStream")) : e8(e11) ? v(TypeError("ReadableStream.prototype.pipeTo cannot be used on a locked WritableStream")) : tk(this, e11, r2.preventClose, r2.preventAbort, r2.preventCancel, r2.signal);
    }, e10.prototype.tee = function() {
      if (!tJ(this)) throw t0("tee");
      var e11 = ev(this._readableStreamController) ? (function(e12) {
        var t10, r2, o2, n2, i2, a2 = J(e12), l2 = false, s2 = false, u2 = false, c2 = false, d2 = false, f2 = y(function(e13) {
          i2 = e13;
        });
        function h2(e13) {
          w(e13._closedPromise, function(t11) {
            e13 === a2 && (eI(o2._readableStreamController, t11), eI(n2._readableStreamController, t11), c2 && d2 || i2(void 0));
          });
        }
        function b2() {
          eV(a2) && (j(a2), h2(a2 = J(e12))), er(a2, { _chunkSteps: function(t11) {
            T(function() {
              s2 = false, u2 = false;
              var r3 = t11;
              if (!c2 && !d2) try {
                r3 = ef(t11);
              } catch (t12) {
                eI(o2._readableStreamController, t12), eI(n2._readableStreamController, t12), i2(tG(e12, t12));
                return;
              }
              c2 || ez(o2._readableStreamController, t11), d2 || ez(n2._readableStreamController, r3), l2 = false, s2 ? _2() : u2 && v2();
            });
          }, _closeSteps: function() {
            l2 = false, c2 || eA(o2._readableStreamController), d2 || eA(n2._readableStreamController), o2._readableStreamController._pendingPullIntos.length > 0 && eL(o2._readableStreamController, 0), n2._readableStreamController._pendingPullIntos.length > 0 && eL(n2._readableStreamController, 0), c2 && d2 || i2(void 0);
          }, _errorSteps: function() {
            l2 = false;
          } });
        }
        function p2(t11, r3) {
          et(a2) && (j(a2), h2(a2 = new eY(e12)));
          var f3 = r3 ? n2 : o2, b3 = r3 ? o2 : n2;
          e$(a2, t11, { _chunkSteps: function(t12) {
            T(function() {
              s2 = false, u2 = false;
              var o3 = r3 ? d2 : c2;
              if (r3 ? c2 : d2) o3 || eM(f3._readableStreamController, t12);
              else {
                var n3 = void 0;
                try {
                  n3 = ef(t12);
                } catch (t13) {
                  eI(f3._readableStreamController, t13), eI(b3._readableStreamController, t13), i2(tG(e12, t13));
                  return;
                }
                o3 || eM(f3._readableStreamController, t12), ez(b3._readableStreamController, n3);
              }
              l2 = false, s2 ? _2() : u2 && v2();
            });
          }, _closeSteps: function(e13) {
            l2 = false;
            var t12 = r3 ? d2 : c2, o3 = r3 ? c2 : d2;
            t12 || eA(f3._readableStreamController), o3 || eA(b3._readableStreamController), void 0 !== e13 && (t12 || eM(f3._readableStreamController, e13), !o3 && b3._readableStreamController._pendingPullIntos.length > 0 && eL(b3._readableStreamController, 0)), t12 && o3 || i2(void 0);
          }, _errorSteps: function() {
            l2 = false;
          } });
        }
        function _2() {
          if (l2) return s2 = true, m(void 0);
          l2 = true;
          var e13 = eF(o2._readableStreamController);
          return null === e13 ? b2() : p2(e13._view, false), m(void 0);
        }
        function v2() {
          if (l2) return u2 = true, m(void 0);
          l2 = true;
          var e13 = eF(n2._readableStreamController);
          return null === e13 ? b2() : p2(e13._view, true), m(void 0);
        }
        function g2() {
        }
        return o2 = tV(g2, _2, function(o3) {
          if (c2 = true, t10 = o3, d2) {
            var n3 = tG(e12, eu([t10, r2]));
            i2(n3);
          }
          return f2;
        }), n2 = tV(g2, v2, function(o3) {
          if (d2 = true, r2 = o3, c2) {
            var n3 = tG(e12, eu([t10, r2]));
            i2(n3);
          }
          return f2;
        }), h2(a2), [o2, n2];
      })(this) : (function(e12) {
        var t10, r2, o2, n2, i2, a2 = J(e12), l2 = false, s2 = false, u2 = false, c2 = false, d2 = y(function(e13) {
          i2 = e13;
        });
        function f2() {
          return l2 ? (s2 = true, m(void 0)) : (l2 = true, er(a2, { _chunkSteps: function(e13) {
            T(function() {
              s2 = false, u2 || tL(o2._readableStreamController, e13), c2 || tL(n2._readableStreamController, e13), l2 = false, s2 && f2();
            });
          }, _closeSteps: function() {
            l2 = false, u2 || tB(o2._readableStreamController), c2 || tB(n2._readableStreamController), u2 && c2 || i2(void 0);
          }, _errorSteps: function() {
            l2 = false;
          } }), m(void 0));
        }
        function h2() {
        }
        return o2 = tY(h2, f2, function(o3) {
          if (u2 = true, t10 = o3, c2) {
            var n3 = tG(e12, eu([t10, r2]));
            i2(n3);
          }
          return d2;
        }), n2 = tY(h2, f2, function(o3) {
          if (c2 = true, r2 = o3, u2) {
            var n3 = tG(e12, eu([t10, r2]));
            i2(n3);
          }
          return d2;
        }), w(a2._closedPromise, function(e13) {
          tM(o2._readableStreamController, e13), tM(n2._readableStreamController, e13), u2 && c2 || i2(void 0);
        }), [o2, n2];
      })(this);
      return eu(e11);
    }, e10.prototype.values = function(e11) {
      var t10, r2, o2, n2;
      if (void 0 === e11 && (e11 = void 0), !tJ(this)) throw t0("values");
      return r2 = (H(t10 = e11, "First parameter"), { preventCancel: !!(null == t10 ? void 0 : t10.preventCancel) }).preventCancel, o2 = new en(J(this), r2), (n2 = Object.create(ei))._asyncIteratorImpl = o2, n2;
    }, e10;
  })();
  function tY(e10, t10, r2, o2, n2) {
    void 0 === o2 && (o2 = 1), void 0 === n2 && (n2 = function() {
      return 1;
    });
    var i2 = Object.create(tQ.prototype);
    return t$(i2), tN(i2, Object.create(tW.prototype), e10, t10, r2, o2, n2), i2;
  }
  function tV(e10, t10, r2) {
    var o2 = Object.create(tQ.prototype);
    return t$(o2), ex(o2, Object.create(em.prototype), e10, t10, r2, 0, void 0), o2;
  }
  function t$(e10) {
    e10._state = "readable", e10._reader = void 0, e10._storedError = void 0, e10._disturbed = false;
  }
  function tJ(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_readableStreamController") && e10 instanceof tQ;
  }
  function tK(e10) {
    return void 0 !== e10._reader;
  }
  function tG(e10, t10) {
    if (e10._disturbed = true, "closed" === e10._state) return m(void 0);
    if ("errored" === e10._state) return v(e10._storedError);
    tX(e10);
    var r2 = e10._reader;
    return void 0 !== r2 && eV(r2) && (r2._readIntoRequests.forEach(function(e11) {
      e11._closeSteps(void 0);
    }), r2._readIntoRequests = new C()), g(e10._readableStreamController[B](t10), f, void 0);
  }
  function tX(e10) {
    e10._state = "closed";
    var t10 = e10._reader;
    void 0 !== t10 && (z(t10), et(t10) && (t10._readRequests.forEach(function(e11) {
      e11._closeSteps();
    }), t10._readRequests = new C()));
  }
  function tZ(e10, t10) {
    e10._state = "errored", e10._storedError = t10;
    var r2 = e10._reader;
    void 0 !== r2 && (A(r2, t10), et(r2) ? (r2._readRequests.forEach(function(e11) {
      e11._errorSteps(t10);
    }), r2._readRequests = new C()) : (r2._readIntoRequests.forEach(function(e11) {
      e11._errorSteps(t10);
    }), r2._readIntoRequests = new C()));
  }
  function t0(e10) {
    return TypeError("ReadableStream.prototype." + e10 + " can only be used on a ReadableStream");
  }
  function t1(e10, t10) {
    H(e10, t10);
    var r2 = null == e10 ? void 0 : e10.highWaterMark;
    return Q(r2, "highWaterMark", "QueuingStrategyInit"), { highWaterMark: Y(r2) };
  }
  Object.defineProperties(tQ.prototype, { cancel: { enumerable: true }, getReader: { enumerable: true }, pipeThrough: { enumerable: true }, pipeTo: { enumerable: true }, tee: { enumerable: true }, values: { enumerable: true }, locked: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(tQ.prototype, d.toStringTag, { value: "ReadableStream", configurable: true }), "symbol" == typeof d.asyncIterator && Object.defineProperty(tQ.prototype, d.asyncIterator, { value: tQ.prototype.values, writable: true, configurable: true });
  var t2 = function(e10) {
    return e10.byteLength;
  };
  try {
    Object.defineProperty(t2, "name", { value: "size", configurable: true });
  } catch (e10) {
  }
  var t6 = (function() {
    function e10(e11) {
      U(e11, 1, "ByteLengthQueuingStrategy"), e11 = t1(e11, "First parameter"), this._byteLengthQueuingStrategyHighWaterMark = e11.highWaterMark;
    }
    return Object.defineProperty(e10.prototype, "highWaterMark", { get: function() {
      if (!t3(this)) throw t8("highWaterMark");
      return this._byteLengthQueuingStrategyHighWaterMark;
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "size", { get: function() {
      if (!t3(this)) throw t8("size");
      return t2;
    }, enumerable: false, configurable: true }), e10;
  })();
  function t8(e10) {
    return TypeError("ByteLengthQueuingStrategy.prototype." + e10 + " can only be used on a ByteLengthQueuingStrategy");
  }
  function t3(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_byteLengthQueuingStrategyHighWaterMark") && e10 instanceof t6;
  }
  Object.defineProperties(t6.prototype, { highWaterMark: { enumerable: true }, size: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(t6.prototype, d.toStringTag, { value: "ByteLengthQueuingStrategy", configurable: true });
  var t4 = function() {
    return 1;
  };
  try {
    Object.defineProperty(t4, "name", { value: "size", configurable: true });
  } catch (e10) {
  }
  var t5 = (function() {
    function e10(e11) {
      U(e11, 1, "CountQueuingStrategy"), e11 = t1(e11, "First parameter"), this._countQueuingStrategyHighWaterMark = e11.highWaterMark;
    }
    return Object.defineProperty(e10.prototype, "highWaterMark", { get: function() {
      if (!t7(this)) throw t9("highWaterMark");
      return this._countQueuingStrategyHighWaterMark;
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "size", { get: function() {
      if (!t7(this)) throw t9("size");
      return t4;
    }, enumerable: false, configurable: true }), e10;
  })();
  function t9(e10) {
    return TypeError("CountQueuingStrategy.prototype." + e10 + " can only be used on a CountQueuingStrategy");
  }
  function t7(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_countQueuingStrategyHighWaterMark") && e10 instanceof t5;
  }
  Object.defineProperties(t5.prototype, { highWaterMark: { enumerable: true }, size: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(t5.prototype, d.toStringTag, { value: "CountQueuingStrategy", configurable: true });
  var re = (function() {
    function e10(e11, t10, r2) {
      void 0 === e11 && (e11 = {}), void 0 === t10 && (t10 = {}), void 0 === r2 && (r2 = {}), void 0 === e11 && (e11 = null);
      var o2, n2, i2, a2, l2, s2, u2, c2, d2, f2, h2, b2, p2, _2, S2 = eX(t10, "Second parameter"), w2 = eX(r2, "Third parameter"), R2 = (c2 = "First parameter", H(u2 = e11, c2), d2 = null == u2 ? void 0 : u2.flush, f2 = null == u2 ? void 0 : u2.readableType, h2 = null == u2 ? void 0 : u2.start, b2 = null == u2 ? void 0 : u2.transform, p2 = null == u2 ? void 0 : u2.writableType, { flush: void 0 === d2 ? void 0 : (o2 = d2, n2 = u2, N(o2, c2 + " has member 'flush' that"), function(e12) {
        return E(o2, n2, [e12]);
      }), readableType: f2, start: void 0 === h2 ? void 0 : (i2 = h2, a2 = u2, N(i2, c2 + " has member 'start' that"), function(e12) {
        return P(i2, a2, [e12]);
      }), transform: void 0 === b2 ? void 0 : (l2 = b2, s2 = u2, N(l2, c2 + " has member 'transform' that"), function(e12, t11) {
        return E(l2, s2, [e12, t11]);
      }), writableType: p2 });
      if (void 0 !== R2.readableType) throw RangeError("Invalid readableType specified");
      if (void 0 !== R2.writableType) throw RangeError("Invalid writableType specified");
      var T2 = eK(w2, 0), C2 = eG(w2), q2 = eK(S2, 1), O2 = eG(S2);
      (function(e12, t11, r3, o3, n3, i3) {
        var a3, l3, s3;
        function u3() {
          return t11;
        }
        void 0 === (a3 = r3) && (a3 = 1), void 0 === (l3 = o3) && (l3 = function() {
          return 1;
        }), e2(s3 = Object.create(e1.prototype)), tf(s3, Object.create(tc.prototype), u3, function(t12) {
          var r4, o4, n4;
          return r4 = e12, o4 = t12, n4 = r4._transformStreamController, r4._backpressure ? g(r4._backpressureChangePromise, function() {
            var e13 = r4._writable;
            if ("erroring" === e13._state) throw e13._storedError;
            return ru(n4, o4);
          }, void 0) : ru(n4, o4);
        }, function() {
          var t12, r4, o4, n4;
          return r4 = (t12 = e12)._readable, n4 = (o4 = t12._transformStreamController)._flushAlgorithm(), rl(o4), g(n4, function() {
            if ("errored" === r4._state) throw r4._storedError;
            tB(r4._readableStreamController);
          }, function(e13) {
            throw rr(t12, e13), r4._storedError;
          });
        }, function(t12) {
          return rr(e12, t12), m(void 0);
        }, a3, l3), e12._writable = s3, e12._readable = tY(u3, function() {
          var t12;
          return rn(t12 = e12, false), t12._backpressureChangePromise;
        }, function(t12) {
          return ro(e12, t12), m(void 0);
        }, n3, i3), e12._backpressure = void 0, e12._backpressureChangePromise = void 0, e12._backpressureChangePromise_resolve = void 0, rn(e12, true), e12._transformStreamController = void 0;
      })(this, y(function(e12) {
        _2 = e12;
      }), q2, O2, T2, C2), (function(e12, t11) {
        var r3, o3, n3 = Object.create(ri.prototype), i3 = function(e13) {
          try {
            var t12;
            return rs(n3, e13), t12 = void 0, m(t12);
          } catch (e14) {
            return v(e14);
          }
        }, a3 = function() {
          return m(void 0);
        };
        void 0 !== t11.transform && (i3 = function(e13) {
          return t11.transform(e13, n3);
        }), void 0 !== t11.flush && (a3 = function() {
          return t11.flush(n3);
        }), r3 = i3, o3 = a3, n3._controlledTransformStream = e12, e12._transformStreamController = n3, n3._transformAlgorithm = r3, n3._flushAlgorithm = o3;
      })(this, R2), void 0 !== R2.start ? _2(R2.start(this._transformStreamController)) : _2(void 0);
    }
    return Object.defineProperty(e10.prototype, "readable", { get: function() {
      if (!rt(this)) throw rd("readable");
      return this._readable;
    }, enumerable: false, configurable: true }), Object.defineProperty(e10.prototype, "writable", { get: function() {
      if (!rt(this)) throw rd("writable");
      return this._writable;
    }, enumerable: false, configurable: true }), e10;
  })();
  function rt(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_transformStreamController") && e10 instanceof re;
  }
  function rr(e10, t10) {
    tM(e10._readable._readableStreamController, t10), ro(e10, t10);
  }
  function ro(e10, t10) {
    rl(e10._transformStreamController), t_(e10._writable._writableStreamController, t10), e10._backpressure && rn(e10, false);
  }
  function rn(e10, t10) {
    void 0 !== e10._backpressureChangePromise && e10._backpressureChangePromise_resolve(), e10._backpressureChangePromise = y(function(t11) {
      e10._backpressureChangePromise_resolve = t11;
    }), e10._backpressure = t10;
  }
  Object.defineProperties(re.prototype, { readable: { enumerable: true }, writable: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(re.prototype, d.toStringTag, { value: "TransformStream", configurable: true });
  var ri = (function() {
    function e10() {
      throw TypeError("Illegal constructor");
    }
    return Object.defineProperty(e10.prototype, "desiredSize", { get: function() {
      if (!ra(this)) throw rc("desiredSize");
      return tx(this._controlledTransformStream._readable._readableStreamController);
    }, enumerable: false, configurable: true }), e10.prototype.enqueue = function(e11) {
      if (void 0 === e11 && (e11 = void 0), !ra(this)) throw rc("enqueue");
      rs(this, e11);
    }, e10.prototype.error = function(e11) {
      var t10, r2;
      if (void 0 === e11 && (e11 = void 0), !ra(this)) throw rc("error");
      t10 = this, r2 = e11, rr(t10._controlledTransformStream, r2);
    }, e10.prototype.terminate = function() {
      var e11, t10;
      if (!ra(this)) throw rc("terminate");
      e11 = this, tB((t10 = e11._controlledTransformStream)._readable._readableStreamController), ro(t10, TypeError("TransformStream terminated"));
    }, e10;
  })();
  function ra(e10) {
    return !!b(e10) && !!Object.prototype.hasOwnProperty.call(e10, "_controlledTransformStream") && e10 instanceof ri;
  }
  function rl(e10) {
    e10._transformAlgorithm = void 0, e10._flushAlgorithm = void 0;
  }
  function rs(e10, t10) {
    var r2 = e10._controlledTransformStream, o2 = r2._readable._readableStreamController;
    if (!tH(o2)) throw TypeError("Readable side is not in a state that permits enqueue");
    try {
      tL(o2, t10);
    } catch (e11) {
      throw ro(r2, e11), r2._readable._storedError;
    }
    !tI(o2) !== r2._backpressure && rn(r2, true);
  }
  function ru(e10, t10) {
    return g(e10._transformAlgorithm(t10), void 0, function(t11) {
      throw rr(e10._controlledTransformStream, t11), t11;
    });
  }
  function rc(e10) {
    return TypeError("TransformStreamDefaultController.prototype." + e10 + " can only be used on a TransformStreamDefaultController");
  }
  function rd(e10) {
    return TypeError("TransformStream.prototype." + e10 + " can only be used on a TransformStream");
  }
  async function rf(e10, t10) {
    let r2, o2 = e10.getReader();
    for (; !(r2 = await o2.read()).done; ) t10(r2.value);
  }
  function rh() {
    return { data: "", event: "", id: "", retry: void 0 };
  }
  Object.defineProperties(ri.prototype, { enqueue: { enumerable: true }, error: { enumerable: true }, terminate: { enumerable: true }, desiredSize: { enumerable: true } }), "symbol" == typeof d.toStringTag && Object.defineProperty(ri.prototype, d.toStringTag, { value: "TransformStreamDefaultController", configurable: true }), e.s(["F", 0, tQ, "J", 0, re], 167062);
  let rb = "text/event-stream", rp = "last-event-id";
  function r_(e10) {
    let t10 = e10.headers.get("content-type");
    if (!t10?.startsWith(rb)) throw Error(`Expected content-type to be ${rb}, Actual: ${t10}`);
  }
  class rm extends re {
    constructor() {
      super({ transform: async (e10, t10) => {
        "error" === e10.event ? t10.error(new a(`StreamError message received: ${JSON.stringify(e10)}`, e10.data)) : t10.enqueue(e10);
      } });
    }
  }
  class rv extends Error {
    timeout;
    constructor(e10) {
      super(), this.timeout = e10;
    }
  }
  function ry(e10, t10, r2) {
    let o2 = r2.retries || 0, n2 = r2.backoff || 1e3, i2 = r2.timeout || null, a2 = r2.streamResumingEnabled ?? false, c2 = 0, d2 = new AbortController(), f2 = false, h2 = false, b2 = false, p2 = null, _2 = false, m2 = () => n2 * Math.pow(2, Math.max(c2 - 1, 0)), v2 = {};
    return a2 && (v2["gamma-stream-resuming-enabled"] = "true"), { stream: new tQ({ async start(r3) {
      null != i2 && (p2 = setTimeout(() => {
        _2 = true, d2.abort(), r3.error(new l(`Stream timed out after ${i2}ms`));
      }, i2));
      let { headers: n3, ...y2 } = t10;
      (function(e11, { signal: t11, headers: r4, onopen: o3, onmessage: n4, onclose: i3, onerror: a3, openWhenHidden: l2, fetch: s2, ...u2 }) {
        return new Promise((c3, d3) => {
          let f3, h3 = { ...r4 };
          function b3() {
            f3.abort(), document.hidden || g2();
          }
          h3.accept || (h3.accept = rb), l2 || document.addEventListener("visibilitychange", b3);
          let p3 = 1e3, _3 = 0;
          function m3() {
            document.removeEventListener("visibilitychange", b3), window.clearTimeout(_3), f3.abort();
          }
          t11?.addEventListener("abort", () => {
            m3(), c3();
          });
          let v3 = s2 ?? window.fetch, y3 = o3 ?? r_;
          async function g2() {
            f3 = new AbortController();
            try {
              var t12, r5, o4;
              let a4, l3, s3, d4, b4, _4, g3, S2 = await v3(e11, { ...u2, headers: h3, signal: f3.signal });
              await y3(S2), await rf(S2.body, (t12 = (e12) => {
                e12 ? h3[rp] = e12 : delete h3[rp];
              }, r5 = (e12) => {
                p3 = e12;
              }, a4 = rh(), l3 = new TextDecoder(), s3 = false, o4 = function(e12, o5) {
                if (0 === e12.length) n4?.(a4), a4 = rh(), s3 = false;
                else if (o5 > 0) {
                  let n5 = l3.decode(e12.subarray(0, o5)), i4 = o5 + (32 === e12[o5 + 1] ? 2 : 1), u3 = l3.decode(e12.subarray(i4));
                  switch (n5) {
                    case "data":
                      s3 ? a4.data = a4.data + "\n" + u3 : (a4.data = u3, s3 = true);
                      break;
                    case "event":
                      a4.event = u3;
                      break;
                    case "id":
                      t12(a4.id = u3);
                      break;
                    case "retry":
                      let c4 = parseInt(u3, 10);
                      isNaN(c4) || r5(a4.retry = c4);
                  }
                }
              }, g3 = false, function(e12) {
                var t13, r6;
                let n5;
                void 0 === d4 ? (d4 = e12, b4 = 0, _4 = -1) : (t13 = d4, r6 = e12, (n5 = new Uint8Array(t13.length + r6.length)).set(t13), n5.set(r6, t13.length), d4 = n5);
                let i4 = d4.length, a5 = 0;
                for (; b4 < i4; ) {
                  g3 && (10 === d4[b4] && (a5 = ++b4), g3 = false);
                  let e13 = -1;
                  for (; b4 < i4 && -1 === e13; ++b4) switch (d4[b4]) {
                    case 58:
                      -1 === _4 && (_4 = b4 - a5);
                      break;
                    case 13:
                      g3 = true;
                    case 10:
                      e13 = b4;
                  }
                  if (-1 === e13) break;
                  o4(d4.subarray(a5, e13), _4), a5 = b4, _4 = -1;
                }
                a5 === i4 ? d4 = void 0 : 0 !== a5 && (d4 = d4.subarray(a5), b4 -= a5);
              })), i3?.(), m3(), c3();
            } catch (e12) {
              if (!f3.signal.aborted) try {
                let t13 = a3?.(e12) ?? p3;
                window.clearTimeout(_3), _3 = window.setTimeout(g2, t13);
              } catch (e13) {
                m3(), d3(e13);
              }
            }
          }
          g2();
        });
      })(e10, { openWhenHidden: true, credentials: "include", ...y2, headers: { ...n3, ...v2 }, signal: d2.signal, onopen: async (e11) => {
        if (!e11.ok || e11.headers.get("content-type") !== rb) if (e11.status >= 400 && e11.status < 500 && 429 !== e11.status) d2.abort(), r3.error(new s("Unable to complete request"));
        else if (c2++ < o2 && !f2) throw new rv(m2());
        else d2.abort(), r3.error(new s("Unable to complete request"));
      }, onmessage(e11) {
        if (b2) {
          h2 || (h2 = true, console.log("[AIStream] enqueue cancel event", { ...e11, event: "cancel", data: "" }), r3.enqueue({ ...e11, event: "cancel", data: "" }), r3.close(), d2.abort());
          return;
        }
        _2 || (r3.enqueue(e11), f2 = true);
      }, onclose() {
        p2 && (clearTimeout(p2), p2 = null);
        try {
          r3.close();
        } catch (e11) {
          console.debug("[AIStream] Failed to close stream controller:", e11);
        }
      }, onerror(e11) {
        if (e11 instanceof rv) {
          if (b2) throw console.error("Stream cancelled - not retrying"), Error("Stream cancelled");
          return e11.timeout;
        }
        if (e11 instanceof Error) {
          if (console.error("Uncaught stream error", e11), !a2) throw e11;
          if (c2++ < o2) return m2();
          throw e11;
        }
        if (f2) {
          let e12 = "Stream closed unexpectedly";
          throw console.error("Uncaught stream error", e12), new u(e12);
        }
      } }).catch((e11) => {
        p2 && (clearTimeout(p2), p2 = null), b2 || r3.error(e11);
      });
    } }).pipeThrough(new rm()), cancel: () => {
      b2 || (b2 = true);
    } };
  }
  e.s(["f", 0, ry], 89626);
  var rg = e.i(974994);
  function rS(e10, t10 = {}) {
    let r2 = (0, rg.s)(e10.promptKey) + "/ai/v2/generation", o2 = { "Content-Type": "application/json" };
    return t10.streamId && (o2["gamma-chat-completion-stream-id"] = t10.streamId), t10.traceparent && (o2["aijsx-traceparent"] = t10.traceparent), ry(r2, { method: "POST", headers: o2, body: JSON.stringify(e10), fetch: c.f }, t10);
  }
  async function rw(e10, t10 = {}) {
    let r2 = (0, rg.s)(e10.promptKey) + "/ai/v2/render-generation", o2 = { "Content-Type": "application/json" };
    t10.traceparent && (o2["aijsx-traceparent"] = t10.traceparent);
    let n2 = { method: "POST", headers: o2, body: JSON.stringify(e10), signal: t10.abortController?.signal };
    return (await rR(r2, n2, t10)).result;
  }
  let rR = async (e10, t10, { timeout: r2 = null, maxRetries: o2 = 3, retryAttempts: n2 = 0, abortController: i2 }) => {
    let a2 = i2 || new AbortController(), l2 = null;
    null != r2 && (l2 = setTimeout(() => {
      a2.abort();
    }, r2));
    let u2 = () => {
      l2 && clearTimeout(l2);
    }, d2 = await (0, c.f)(e10, { credentials: "include", ...t10, signal: t10.signal ? AbortSignal.any([t10.signal, a2.signal]) : a2.signal });
    if (d2.ok) {
      let e11 = await d2.json();
      return u2(), e11;
    }
    if (u2(), d2.status >= 400 && d2.status < 500 && 429 !== d2.status) {
      let e11 = await d2.text().catch(() => "");
      throw new s(`Unable to complete request (${d2.status}): ${e11 || "No details"}`);
    }
    if (n2++ < o2) {
      let a3 = 1e3 * Math.pow(2, Math.max(n2 - 1, 0));
      return await new Promise((e11) => setTimeout(e11, a3)), rR(e10, t10, { timeout: r2, retryAttempts: n2, maxRetries: o2, abortController: i2 });
    }
    throw Error("Unable to complete request, status=" + d2.status);
  };
  e.s(["O", 0, rS, "F", 0, rR, "S", 0, rw, "x", 0, (e10) => {
    let { streamId: t10, lastEventId: r2, interactionId: o2, workspaceId: n2, ...a2 } = e10, l2 = new URL(i.S.API_HOST + "/ai/resumeChatCompletion");
    l2.searchParams.set("interactionId", o2), l2.searchParams.set("workspaceId", n2);
    let s2 = { method: "GET", headers: { "gamma-chat-completion-stream-id": t10, "last-event-id": r2 } };
    return e10.traceparent && (s2.headers["aijsx-traceparent"] = e10.traceparent), ry(l2.toString(), s2, { streamResumingEnabled: true, ...a2 });
  }], 339507);
  var rT = e.i(413829), rP = e.i(745725), rE = e.i(65594);
  e.i(144786);
  var rC = e.i(275316), rq = e.i(44850);
  let rO = (e10, t10) => {
    let r2 = e10.getReader(), o2 = async () => {
      try {
        let { done: e11, value: n2 } = await r2.read();
        if (e11) t10.onDone?.();
        else {
          t10.onMessage?.(n2), o2();
          return;
        }
      } catch (e11) {
        t10.onError?.(e11 instanceof Error ? e11 : Error(e11));
      }
    };
    o2();
  };
  (0, rP.O)("0123456789abcdefghijklmnopqrstuvwxyz", 16);
  let rj = (e10, t10, r2) => {
    t10.skipCapturingErrors || rC.h.get("disableAiErrorLogging") || (0, rE.Q)(e10, r2);
  };
  e.s(["N", 0, ({ initialTokenWaitTime: e10, startedAtTimestamp: t10 }) => {
    let r2 = performance.now(), o2 = 1 - Math.pow(1 - (0, rT.default)((r2 - t10) / 2e3, 0, 1), 2);
    return Math.max(rq.w, e10 - (e10 - rq.w) * o2);
  }, "$", 0, rj, "V", 0, rO, "K", 0, (e10) => e10 instanceof a ? { errorCode: e10.code, errorMessage: e10.message } : e10 instanceof Error ? { errorMessage: e10.message } : { errorMessage: e10 }, "e", 0, (e10) => ({ startedAtTimestamp: performance.now(), initialTokenWaitTime: (0, rT.default)(e10, rq.w, rq.m) })], 544865), e.i(929508);
  var rk = e.i(402261);
  class rW extends re {
    content = "";
    constructor(e10) {
      super({ start: () => {
        e10.onStart?.();
      }, transform: async (t10, r2) => {
        "content" === t10.event && (this.content += t10.data, e10.onContent?.(this.content)), "done" === t10.event && e10.onComplete?.(this.content), "cancel" === t10.event && e10.onCancel?.(), r2.enqueue(t10);
      }, flush() {
        e10.onFlush?.();
      } });
    }
    getContent() {
      return this.content;
    }
  }
  e.i(615835);
  var rA = e.i(195305);
  let rz = ({ promptKey: e10, opts: t10, variables: r2, interactionId: o2, workspaceId: n2 }) => {
    let { cancel: i2, stream: a2 } = rS({ promptKey: e10, variables: r2, interactionId: o2 = o2 || (0, rk.f)(), workspaceId: n2 }, { timeout: t10.timeout, traceparent: t10.traceparent }), l2 = new rW(t10), s2 = a2.pipeThrough(l2);
    return { cancel: i2, promise: new Promise((r3, n3) => {
      rO(s2, { onError(r4) {
        t10.onError?.(r4), rj(r4, t10, { customErrorType: "streamJsxGeneration", promptKey: e10, interactionId: o2 }), n3(r4);
      }, onDone() {
        r3(l2.getContent());
      } });
    }) };
  };
  e.s(["Y", 0, ({ promptKey: e10, variables: t10, interactionId: r2, workspaceId: o2 = (0, rA.x)(), opts: n2 = {} }) => rw({ promptKey: e10, interactionId: r2 = r2 || (0, rk.f)(), workspaceId: o2, variables: t10, toolCallId: n2.toolCallId }, n2), "d", 0, rz, "C", 0, (e10, t10) => ({ generate: (0, n.useCallback)((r2) => {
    let { traceparent: o2, ...n2 } = r2;
    return rz({ ...n2, promptKey: e10, opts: { ...t10, traceparent: o2 } });
  }, [t10, e10]) })], 853081);
}, 33237, 156967, 646726, 791224, 510505, 866388, 698776, 681123, 816468, 893294, 443233, 213324, 651064, 854402, 443457, 234041, 917168, 52010, 136813, (e) => {
  "use strict";
  let t = { src: e.i(917509).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, t], 33237);
  let r = { src: e.i(91180).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, r], 156967);
  let o = { src: e.i(812359).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, o], 646726);
  let n = { src: e.i(928265).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, n], 791224);
  let i = { src: e.i(359062).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, i], 510505);
  let a = { src: e.i(326486).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, a], 866388);
  let l = { src: e.i(590291).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, l], 698776);
  let s = { src: e.i(281280).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, s], 681123);
  let u = { src: e.i(826557).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, u], 816468);
  let c = { src: e.i(806980).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, c], 893294);
  let d = { src: e.i(438302).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, d], 443233);
  let f = { src: e.i(721476).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, f], 213324);
  let h = { src: e.i(423261).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, h], 651064);
  let b = { src: e.i(788083).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, b], 854402);
  let p = { src: e.i(190588).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, p], 443457);
  let _ = { src: e.i(616059).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, _], 234041);
  let m = { src: e.i(664441).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, m], 917168);
  let v = { src: e.i(712264).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, v], 52010);
  let y = { src: e.i(413176).default, width: 200, height: 200, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, y], 136813);
}]);
