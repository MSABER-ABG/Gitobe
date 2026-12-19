import { a as ie, b as be, k as xr } from "./chunk-UD2GZIDF.js";
function E(e16) {
  return typeof e16 == "function";
}
function yt(e16) {
  let n = e16((r) => {
    Error.call(r), r.stack = new Error().stack;
  });
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n;
}
var Sr = yt((e16) => function(n) {
  e16(this), this.message = n ? `${n.length} errors occurred during unsubscription:
${n.map((r, o) => `${o + 1}) ${r.toString()}`).join(`
  `)}` : "", this.name = "UnsubscriptionError", this.errors = n;
});
function kt(e16, t) {
  if (e16) {
    let n = e16.indexOf(t);
    0 <= n && e16.splice(n, 1);
  }
}
var z = class e {
  constructor(t) {
    this.initialTeardown = t, this.closed = false, this._parentage = null, this._finalizers = null;
  }
  unsubscribe() {
    let t;
    if (!this.closed) {
      this.closed = true;
      let { _parentage: n } = this;
      if (n) if (this._parentage = null, Array.isArray(n)) for (let i of n) i.remove(this);
      else n.remove(this);
      let { initialTeardown: r } = this;
      if (E(r)) try {
        r();
      } catch (i) {
        t = i instanceof Sr ? i.errors : [i];
      }
      let { _finalizers: o } = this;
      if (o) {
        this._finalizers = null;
        for (let i of o) try {
          Du(i);
        } catch (s) {
          t = t ?? [], s instanceof Sr ? t = [...t, ...s.errors] : t.push(s);
        }
      }
      if (t) throw new Sr(t);
    }
  }
  add(t) {
    var n;
    if (t && t !== this) if (this.closed) Du(t);
    else {
      if (t instanceof e) {
        if (t.closed || t._hasParent(this)) return;
        t._addParent(this);
      }
      (this._finalizers = (n = this._finalizers) !== null && n !== void 0 ? n : []).push(t);
    }
  }
  _hasParent(t) {
    let { _parentage: n } = this;
    return n === t || Array.isArray(n) && n.includes(t);
  }
  _addParent(t) {
    let { _parentage: n } = this;
    this._parentage = Array.isArray(n) ? (n.push(t), n) : n ? [n, t] : t;
  }
  _removeParent(t) {
    let { _parentage: n } = this;
    n === t ? this._parentage = null : Array.isArray(n) && kt(n, t);
  }
  remove(t) {
    let { _finalizers: n } = this;
    n && kt(n, t), t instanceof e && t._removeParent(this);
  }
};
z.EMPTY = (() => {
  let e16 = new z();
  return e16.closed = true, e16;
})();
var Xi = z.EMPTY;
function Nr(e16) {
  return e16 instanceof z || e16 && "closed" in e16 && E(e16.remove) && E(e16.add) && E(e16.unsubscribe);
}
function Du(e16) {
  E(e16) ? e16() : e16.unsubscribe();
}
var Ne = { onUnhandledError: null, onStoppedNotification: null, Promise: void 0, useDeprecatedSynchronousErrorHandling: false, useDeprecatedNextContext: false };
var rn = { setTimeout(e16, t, ...n) {
  let { delegate: r } = rn;
  return r?.setTimeout ? r.setTimeout(e16, t, ...n) : setTimeout(e16, t, ...n);
}, clearTimeout(e16) {
  let { delegate: t } = rn;
  return (t?.clearTimeout || clearTimeout)(e16);
}, delegate: void 0 };
function Ar(e16) {
  rn.setTimeout(() => {
    let { onUnhandledError: t } = Ne;
    if (t) t(e16);
    else throw e16;
  });
}
function Je() {
}
var wu = es("C", void 0, void 0);
function Iu(e16) {
  return es("E", void 0, e16);
}
function Eu(e16) {
  return es("N", e16, void 0);
}
function es(e16, t, n) {
  return { kind: e16, value: t, error: n };
}
var Lt = null;
function on(e16) {
  if (Ne.useDeprecatedSynchronousErrorHandling) {
    let t = !Lt;
    if (t && (Lt = { errorThrown: false, error: null }), e16(), t) {
      let { errorThrown: n, error: r } = Lt;
      if (Lt = null, n) throw r;
    }
  } else e16();
}
function bu(e16) {
  Ne.useDeprecatedSynchronousErrorHandling && Lt && (Lt.errorThrown = true, Lt.error = e16);
}
var jt = class extends z {
  constructor(t) {
    super(), this.isStopped = false, t ? (this.destination = t, Nr(t) && t.add(this)) : this.destination = Qp;
  }
  static create(t, n, r) {
    return new Ae(t, n, r);
  }
  next(t) {
    this.isStopped ? ns(Eu(t), this) : this._next(t);
  }
  error(t) {
    this.isStopped ? ns(Iu(t), this) : (this.isStopped = true, this._error(t));
  }
  complete() {
    this.isStopped ? ns(wu, this) : (this.isStopped = true, this._complete());
  }
  unsubscribe() {
    this.closed || (this.isStopped = true, super.unsubscribe(), this.destination = null);
  }
  _next(t) {
    this.destination.next(t);
  }
  _error(t) {
    try {
      this.destination.error(t);
    } finally {
      this.unsubscribe();
    }
  }
  _complete() {
    try {
      this.destination.complete();
    } finally {
      this.unsubscribe();
    }
  }
}, Zp = Function.prototype.bind;
function ts(e16, t) {
  return Zp.call(e16, t);
}
var rs = class {
  constructor(t) {
    this.partialObserver = t;
  }
  next(t) {
    let { partialObserver: n } = this;
    if (n.next) try {
      n.next(t);
    } catch (r) {
      Or(r);
    }
  }
  error(t) {
    let { partialObserver: n } = this;
    if (n.error) try {
      n.error(t);
    } catch (r) {
      Or(r);
    }
    else Or(t);
  }
  complete() {
    let { partialObserver: t } = this;
    if (t.complete) try {
      t.complete();
    } catch (n) {
      Or(n);
    }
  }
}, Ae = class extends jt {
  constructor(t, n, r) {
    super();
    let o;
    if (E(t) || !t) o = { next: t ?? void 0, error: n ?? void 0, complete: r ?? void 0 };
    else {
      let i;
      this && Ne.useDeprecatedNextContext ? (i = Object.create(t), i.unsubscribe = () => this.unsubscribe(), o = { next: t.next && ts(t.next, i), error: t.error && ts(t.error, i), complete: t.complete && ts(t.complete, i) }) : o = t;
    }
    this.destination = new rs(o);
  }
};
function Or(e16) {
  Ne.useDeprecatedSynchronousErrorHandling ? bu(e16) : Ar(e16);
}
function Yp(e16) {
  throw e16;
}
function ns(e16, t) {
  let { onStoppedNotification: n } = Ne;
  n && rn.setTimeout(() => n(e16, t));
}
var Qp = { closed: true, next: Je, error: Yp, complete: Je };
var sn = typeof Symbol == "function" && Symbol.observable || "@@observable";
function re(e16) {
  return e16;
}
function Jp(...e16) {
  return os(e16);
}
function os(e16) {
  return e16.length === 0 ? re : e16.length === 1 ? e16[0] : function(n) {
    return e16.reduce((r, o) => o(r), n);
  };
}
var T = (() => {
  class e16 {
    constructor(n) {
      n && (this._subscribe = n);
    }
    lift(n) {
      let r = new e16();
      return r.source = this, r.operator = n, r;
    }
    subscribe(n, r, o) {
      let i = Xp(n) ? n : new Ae(n, r, o);
      return on(() => {
        let { operator: s, source: a } = this;
        i.add(s ? s.call(i, a) : a ? this._subscribe(i) : this._trySubscribe(i));
      }), i;
    }
    _trySubscribe(n) {
      try {
        return this._subscribe(n);
      } catch (r) {
        n.error(r);
      }
    }
    forEach(n, r) {
      return r = Cu(r), new r((o, i) => {
        let s = new Ae({ next: (a) => {
          try {
            n(a);
          } catch (c) {
            i(c), s.unsubscribe();
          }
        }, error: i, complete: o });
        this.subscribe(s);
      });
    }
    _subscribe(n) {
      var r;
      return (r = this.source) === null || r === void 0 ? void 0 : r.subscribe(n);
    }
    [sn]() {
      return this;
    }
    pipe(...n) {
      return os(n)(this);
    }
    toPromise(n) {
      return n = Cu(n), new n((r, o) => {
        let i;
        this.subscribe((s) => i = s, (s) => o(s), () => r(i));
      });
    }
  }
  return e16.create = (t) => new e16(t), e16;
})();
function Cu(e16) {
  var t;
  return (t = e16 ?? Ne.Promise) !== null && t !== void 0 ? t : Promise;
}
function Kp(e16) {
  return e16 && E(e16.next) && E(e16.error) && E(e16.complete);
}
function Xp(e16) {
  return e16 && e16 instanceof jt || Kp(e16) && Nr(e16);
}
var _u = yt((e16) => function() {
  e16(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed";
});
var Ce = (() => {
  class e16 extends T {
    constructor() {
      super(), this.closed = false, this.currentObservers = null, this.observers = [], this.isStopped = false, this.hasError = false, this.thrownError = null;
    }
    lift(n) {
      let r = new Rr(this, this);
      return r.operator = n, r;
    }
    _throwIfClosed() {
      if (this.closed) throw new _u();
    }
    next(n) {
      on(() => {
        if (this._throwIfClosed(), !this.isStopped) {
          this.currentObservers || (this.currentObservers = Array.from(this.observers));
          for (let r of this.currentObservers) r.next(n);
        }
      });
    }
    error(n) {
      on(() => {
        if (this._throwIfClosed(), !this.isStopped) {
          this.hasError = this.isStopped = true, this.thrownError = n;
          let { observers: r } = this;
          for (; r.length; ) r.shift().error(n);
        }
      });
    }
    complete() {
      on(() => {
        if (this._throwIfClosed(), !this.isStopped) {
          this.isStopped = true;
          let { observers: n } = this;
          for (; n.length; ) n.shift().complete();
        }
      });
    }
    unsubscribe() {
      this.isStopped = this.closed = true, this.observers = this.currentObservers = null;
    }
    get observed() {
      var n;
      return ((n = this.observers) === null || n === void 0 ? void 0 : n.length) > 0;
    }
    _trySubscribe(n) {
      return this._throwIfClosed(), super._trySubscribe(n);
    }
    _subscribe(n) {
      return this._throwIfClosed(), this._checkFinalizedStatuses(n), this._innerSubscribe(n);
    }
    _innerSubscribe(n) {
      let { hasError: r, isStopped: o, observers: i } = this;
      return r || o ? Xi : (this.currentObservers = null, i.push(n), new z(() => {
        this.currentObservers = null, kt(i, n);
      }));
    }
    _checkFinalizedStatuses(n) {
      let { hasError: r, thrownError: o, isStopped: i } = this;
      r ? n.error(o) : i && n.complete();
    }
    asObservable() {
      let n = new T();
      return n.source = this, n;
    }
  }
  return e16.create = (t, n) => new Rr(t, n), e16;
})(), Rr = class extends Ce {
  constructor(t, n) {
    super(), this.destination = t, this.source = n;
  }
  next(t) {
    var n, r;
    (r = (n = this.destination) === null || n === void 0 ? void 0 : n.next) === null || r === void 0 || r.call(n, t);
  }
  error(t) {
    var n, r;
    (r = (n = this.destination) === null || n === void 0 ? void 0 : n.error) === null || r === void 0 || r.call(n, t);
  }
  complete() {
    var t, n;
    (n = (t = this.destination) === null || t === void 0 ? void 0 : t.complete) === null || n === void 0 || n.call(t);
  }
  _subscribe(t) {
    var n, r;
    return (r = (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(t)) !== null && r !== void 0 ? r : Xi;
  }
};
var jn = class extends Ce {
  constructor(t) {
    super(), this._value = t;
  }
  get value() {
    return this.getValue();
  }
  _subscribe(t) {
    let n = super._subscribe(t);
    return !n.closed && t.next(this._value), n;
  }
  getValue() {
    let { hasError: t, thrownError: n, _value: r } = this;
    if (t) throw n;
    return this._throwIfClosed(), r;
  }
  next(t) {
    super.next(this._value = t);
  }
};
function Fr(e16) {
  return e16 && E(e16.schedule);
}
function is(e16) {
  return e16[e16.length - 1];
}
function vt(e16) {
  return E(is(e16)) ? e16.pop() : void 0;
}
function Be(e16) {
  return Fr(is(e16)) ? e16.pop() : void 0;
}
function Mu(e16, t) {
  return typeof is(e16) == "number" ? e16.pop() : t;
}
function D0(e16, t, n, r) {
  var o = arguments.length, i = o < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, s;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(e16, t, n, r);
  else for (var a = e16.length - 1; a >= 0; a--) (s = e16[a]) && (i = (o < 3 ? s(i) : o > 3 ? s(t, n, i) : s(t, n)) || i);
  return o > 3 && i && Object.defineProperty(t, n, i), i;
}
function w0(e16, t) {
  if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(e16, t);
}
function xu(e16, t, n, r) {
  function o(i) {
    return i instanceof n ? i : new n(function(s) {
      s(i);
    });
  }
  return new (n || (n = Promise))(function(i, s) {
    function a(l) {
      try {
        u(r.next(l));
      } catch (d) {
        s(d);
      }
    }
    function c(l) {
      try {
        u(r.throw(l));
      } catch (d) {
        s(d);
      }
    }
    function u(l) {
      l.done ? i(l.value) : o(l.value).then(a, c);
    }
    u((r = r.apply(e16, t || [])).next());
  });
}
function Tu(e16) {
  var t = typeof Symbol == "function" && Symbol.iterator, n = t && e16[t], r = 0;
  if (n) return n.call(e16);
  if (e16 && typeof e16.length == "number") return { next: function() {
    return e16 && r >= e16.length && (e16 = void 0), { value: e16 && e16[r++], done: !e16 };
  } };
  throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function Vt(e16) {
  return this instanceof Vt ? (this.v = e16, this) : new Vt(e16);
}
function Su(e16, t, n) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var r = n.apply(e16, t || []), o, i = [];
  return o = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), a("next"), a("throw"), a("return", s), o[Symbol.asyncIterator] = function() {
    return this;
  }, o;
  function s(f) {
    return function(p) {
      return Promise.resolve(p).then(f, d);
    };
  }
  function a(f, p) {
    r[f] && (o[f] = function(g) {
      return new Promise(function(m, w) {
        i.push([f, g, m, w]) > 1 || c(f, g);
      });
    }, p && (o[f] = p(o[f])));
  }
  function c(f, p) {
    try {
      u(r[f](p));
    } catch (g) {
      h(i[0][3], g);
    }
  }
  function u(f) {
    f.value instanceof Vt ? Promise.resolve(f.value.v).then(l, d) : h(i[0][2], f);
  }
  function l(f) {
    c("next", f);
  }
  function d(f) {
    c("throw", f);
  }
  function h(f, p) {
    f(p), i.shift(), i.length && c(i[0][0], i[0][1]);
  }
}
function Nu(e16) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var t = e16[Symbol.asyncIterator], n;
  return t ? t.call(e16) : (e16 = typeof Tu == "function" ? Tu(e16) : e16[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
    return this;
  }, n);
  function r(i) {
    n[i] = e16[i] && function(s) {
      return new Promise(function(a, c) {
        s = e16[i](s), o(a, c, s.done, s.value);
      });
    };
  }
  function o(i, s, a, c) {
    Promise.resolve(c).then(function(u) {
      i({ value: u, done: a });
    }, s);
  }
}
var an = (e16) => e16 && typeof e16.length == "number" && typeof e16 != "function";
function Pr(e16) {
  return E(e16?.then);
}
function kr(e16) {
  return E(e16[sn]);
}
function Lr(e16) {
  return Symbol.asyncIterator && E(e16?.[Symbol.asyncIterator]);
}
function jr(e16) {
  return new TypeError(`You provided ${e16 !== null && typeof e16 == "object" ? "an invalid object" : `'${e16}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`);
}
function eg() {
  return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator;
}
var Vr = eg();
function Br(e16) {
  return E(e16?.[Vr]);
}
function $r(e16) {
  return Su(this, arguments, function* () {
    let n = e16.getReader();
    try {
      for (; ; ) {
        let { value: r, done: o } = yield Vt(n.read());
        if (o) return yield Vt(void 0);
        yield yield Vt(r);
      }
    } finally {
      n.releaseLock();
    }
  });
}
function Ur(e16) {
  return E(e16?.getReader);
}
function S(e16) {
  if (e16 instanceof T) return e16;
  if (e16 != null) {
    if (kr(e16)) return tg(e16);
    if (an(e16)) return ng(e16);
    if (Pr(e16)) return rg(e16);
    if (Lr(e16)) return Au(e16);
    if (Br(e16)) return og(e16);
    if (Ur(e16)) return ig(e16);
  }
  throw jr(e16);
}
function tg(e16) {
  return new T((t) => {
    let n = e16[sn]();
    if (E(n.subscribe)) return n.subscribe(t);
    throw new TypeError("Provided object does not correctly implement Symbol.observable");
  });
}
function ng(e16) {
  return new T((t) => {
    for (let n = 0; n < e16.length && !t.closed; n++) t.next(e16[n]);
    t.complete();
  });
}
function rg(e16) {
  return new T((t) => {
    e16.then((n) => {
      t.closed || (t.next(n), t.complete());
    }, (n) => t.error(n)).then(null, Ar);
  });
}
function og(e16) {
  return new T((t) => {
    for (let n of e16) if (t.next(n), t.closed) return;
    t.complete();
  });
}
function Au(e16) {
  return new T((t) => {
    sg(e16, t).catch((n) => t.error(n));
  });
}
function ig(e16) {
  return Au($r(e16));
}
function sg(e16, t) {
  var n, r, o, i;
  return xu(this, void 0, void 0, function* () {
    try {
      for (n = Nu(e16); r = yield n.next(), !r.done; ) {
        let s = r.value;
        if (t.next(s), t.closed) return;
      }
    } catch (s) {
      o = { error: s };
    } finally {
      try {
        r && !r.done && (i = n.return) && (yield i.call(n));
      } finally {
        if (o) throw o.error;
      }
    }
    t.complete();
  });
}
function se(e16, t, n, r = 0, o = false) {
  let i = t.schedule(function() {
    n(), o ? e16.add(this.schedule(null, r)) : this.unsubscribe();
  }, r);
  if (e16.add(i), !o) return i;
}
function ss(e16) {
  return E(e16?.lift);
}
function I(e16) {
  return (t) => {
    if (ss(t)) return t.lift(function(n) {
      try {
        return e16(n, this);
      } catch (r) {
        this.error(r);
      }
    });
    throw new TypeError("Unable to lift unknown Observable type");
  };
}
function v(e16, t, n, r, o) {
  return new as(e16, t, n, r, o);
}
var as = class extends jt {
  constructor(t, n, r, o, i, s) {
    super(t), this.onFinalize = i, this.shouldUnsubscribe = s, this._next = n ? function(a) {
      try {
        n(a);
      } catch (c) {
        t.error(c);
      }
    } : super._next, this._error = o ? function(a) {
      try {
        o(a);
      } catch (c) {
        t.error(c);
      } finally {
        this.unsubscribe();
      }
    } : super._error, this._complete = r ? function() {
      try {
        r();
      } catch (a) {
        t.error(a);
      } finally {
        this.unsubscribe();
      }
    } : super._complete;
  }
  unsubscribe() {
    var t;
    if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
      let { closed: n } = this;
      super.unsubscribe(), !n && ((t = this.onFinalize) === null || t === void 0 || t.call(this));
    }
  }
};
function Vn(e16, t = 0) {
  return I((n, r) => {
    n.subscribe(v(r, (o) => se(r, e16, () => r.next(o), t), () => se(r, e16, () => r.complete(), t), (o) => se(r, e16, () => r.error(o), t)));
  });
}
function Hr(e16, t = 0) {
  return I((n, r) => {
    r.add(e16.schedule(() => n.subscribe(r), t));
  });
}
function Ou(e16, t) {
  return S(e16).pipe(Hr(t), Vn(t));
}
function Ru(e16, t) {
  return S(e16).pipe(Hr(t), Vn(t));
}
function Fu(e16, t) {
  return new T((n) => {
    let r = 0;
    return t.schedule(function() {
      r === e16.length ? n.complete() : (n.next(e16[r++]), n.closed || this.schedule());
    });
  });
}
function Pu(e16, t) {
  return new T((n) => {
    let r;
    return se(n, t, () => {
      r = e16[Vr](), se(n, t, () => {
        let o, i;
        try {
          ({ value: o, done: i } = r.next());
        } catch (s) {
          n.error(s);
          return;
        }
        i ? n.complete() : n.next(o);
      }, 0, true);
    }), () => E(r?.return) && r.return();
  });
}
function zr(e16, t) {
  if (!e16) throw new Error("Iterable cannot be null");
  return new T((n) => {
    se(n, t, () => {
      let r = e16[Symbol.asyncIterator]();
      se(n, t, () => {
        r.next().then((o) => {
          o.done ? n.complete() : n.next(o.value);
        });
      }, 0, true);
    });
  });
}
function ku(e16, t) {
  return zr($r(e16), t);
}
function Lu(e16, t) {
  if (e16 != null) {
    if (kr(e16)) return Ou(e16, t);
    if (an(e16)) return Fu(e16, t);
    if (Pr(e16)) return Ru(e16, t);
    if (Lr(e16)) return zr(e16, t);
    if (Br(e16)) return Pu(e16, t);
    if (Ur(e16)) return ku(e16, t);
  }
  throw jr(e16);
}
function _e(e16, t) {
  return t ? Lu(e16, t) : S(e16);
}
function cn(...e16) {
  let t = Be(e16);
  return _e(e16, t);
}
function ag(e16, t) {
  let n = E(e16) ? e16 : () => e16, r = (o) => o.error(n());
  return new T(t ? (o) => t.schedule(r, 0, o) : r);
}
var Ke = yt((e16) => function() {
  e16(this), this.name = "EmptyError", this.message = "no elements in sequence";
});
function cg(e16, t) {
  let n = typeof t == "object";
  return new Promise((r, o) => {
    let i = new Ae({ next: (s) => {
      r(s), i.unsubscribe();
    }, error: o, complete: () => {
      n ? r(t.defaultValue) : o(new Ke());
    } });
    e16.subscribe(i);
  });
}
var { isArray: ug } = Array, { getPrototypeOf: lg, prototype: dg, keys: fg } = Object;
function Gr(e16) {
  if (e16.length === 1) {
    let t = e16[0];
    if (ug(t)) return { args: t, keys: null };
    if (hg(t)) {
      let n = fg(t);
      return { args: n.map((r) => t[r]), keys: n };
    }
  }
  return { args: e16, keys: null };
}
function hg(e16) {
  return e16 && typeof e16 == "object" && lg(e16) === dg;
}
function de(e16, t) {
  return I((n, r) => {
    let o = 0;
    n.subscribe(v(r, (i) => {
      r.next(e16.call(t, i, o++));
    }));
  });
}
var { isArray: pg } = Array;
function gg(e16, t) {
  return pg(t) ? e16(...t) : e16(t);
}
function un(e16) {
  return de((t) => gg(e16, t));
}
function Wr(e16, t) {
  return e16.reduce((n, r, o) => (n[r] = t[o], n), {});
}
function mg(...e16) {
  let t = Be(e16), n = vt(e16), { args: r, keys: o } = Gr(e16);
  if (r.length === 0) return _e([], t);
  let i = new T(yg(r, t, o ? (s) => Wr(o, s) : re));
  return n ? i.pipe(un(n)) : i;
}
function yg(e16, t, n = re) {
  return (r) => {
    ju(t, () => {
      let { length: o } = e16, i = new Array(o), s = o, a = o;
      for (let c = 0; c < o; c++) ju(t, () => {
        let u = _e(e16[c], t), l = false;
        u.subscribe(v(r, (d) => {
          i[c] = d, l || (l = true, a--), a || r.next(n(i.slice()));
        }, () => {
          --s || r.complete();
        }));
      }, r);
    }, r);
  };
}
function ju(e16, t, n) {
  e16 ? se(n, e16, t) : t();
}
function vg(...e16) {
  let t = vt(e16), { args: n, keys: r } = Gr(e16), o = new T((i) => {
    let { length: s } = n;
    if (!s) {
      i.complete();
      return;
    }
    let a = new Array(s), c = s, u = s;
    for (let l = 0; l < s; l++) {
      let d = false;
      S(n[l]).subscribe(v(i, (h) => {
        d || (d = true, u--), a[l] = h;
      }, () => c--, void 0, () => {
        (!c || !d) && (u || i.next(r ? Wr(r, a) : a), i.complete());
      }));
    }
  });
  return t ? o.pipe(un(t)) : o;
}
var qr = class extends z {
  constructor(t, n) {
    super();
  }
  schedule(t, n = 0) {
    return this;
  }
};
var Bn = { setInterval(e16, t, ...n) {
  let { delegate: r } = Bn;
  return r?.setInterval ? r.setInterval(e16, t, ...n) : setInterval(e16, t, ...n);
}, clearInterval(e16) {
  let { delegate: t } = Bn;
  return (t?.clearInterval || clearInterval)(e16);
}, delegate: void 0 };
var $e = class extends qr {
  constructor(t, n) {
    super(t, n), this.scheduler = t, this.work = n, this.pending = false;
  }
  schedule(t, n = 0) {
    var r;
    if (this.closed) return this;
    this.state = t;
    let o = this.id, i = this.scheduler;
    return o != null && (this.id = this.recycleAsyncId(i, o, n)), this.pending = true, this.delay = n, this.id = (r = this.id) !== null && r !== void 0 ? r : this.requestAsyncId(i, this.id, n), this;
  }
  requestAsyncId(t, n, r = 0) {
    return Bn.setInterval(t.flush.bind(t, this), r);
  }
  recycleAsyncId(t, n, r = 0) {
    if (r != null && this.delay === r && this.pending === false) return n;
    n != null && Bn.clearInterval(n);
  }
  execute(t, n) {
    if (this.closed) return new Error("executing a cancelled action");
    this.pending = false;
    let r = this._execute(t, n);
    if (r) return r;
    this.pending === false && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null));
  }
  _execute(t, n) {
    let r = false, o;
    try {
      this.work(t);
    } catch (i) {
      r = true, o = i || new Error("Scheduled action threw falsy error");
    }
    if (r) return this.unsubscribe(), o;
  }
  unsubscribe() {
    if (!this.closed) {
      let { id: t, scheduler: n } = this, { actions: r } = n;
      this.work = this.state = this.scheduler = null, this.pending = false, kt(r, this), t != null && (this.id = this.recycleAsyncId(n, t, null)), this.delay = null, super.unsubscribe();
    }
  }
};
var $n = { now() {
  return ($n.delegate || Date).now();
}, delegate: void 0 };
var ln = class e2 {
  constructor(t, n = e2.now) {
    this.schedulerActionCtor = t, this.now = n;
  }
  schedule(t, n = 0, r) {
    return new this.schedulerActionCtor(this, t).schedule(r, n);
  }
};
ln.now = $n.now;
var Ue = class extends ln {
  constructor(t, n = ln.now) {
    super(t, n), this.actions = [], this._active = false;
  }
  flush(t) {
    let { actions: n } = this;
    if (this._active) {
      n.push(t);
      return;
    }
    let r;
    this._active = true;
    do
      if (r = t.execute(t.state, t.delay)) break;
    while (t = n.shift());
    if (this._active = false, r) {
      for (; t = n.shift(); ) t.unsubscribe();
      throw r;
    }
  }
};
var Me = new Ue($e), cs = Me;
function Zr(e16) {
  return e16 instanceof Date && !isNaN(e16);
}
function Bt(e16 = 0, t, n = cs) {
  let r = -1;
  return t != null && (Fr(t) ? n = t : r = t), new T((o) => {
    let i = Zr(e16) ? +e16 - n.now() : e16;
    i < 0 && (i = 0);
    let s = 0;
    return n.schedule(function() {
      o.closed || (o.next(s++), 0 <= r ? this.schedule(void 0, r) : o.complete());
    }, i);
  });
}
function Dg(e16 = 0, t = Me) {
  return e16 < 0 && (e16 = 0), Bt(e16, e16, t);
}
function Vu(e16, t, n, r, o, i, s, a) {
  let c = [], u = 0, l = 0, d = false, h = () => {
    d && !c.length && !u && t.complete();
  }, f = (g) => u < r ? p(g) : c.push(g), p = (g) => {
    i && t.next(g), u++;
    let m = false;
    S(n(g, l++)).subscribe(v(t, (w) => {
      o?.(w), i ? f(w) : t.next(w);
    }, () => {
      m = true;
    }, void 0, () => {
      if (m) try {
        for (u--; c.length && u < r; ) {
          let w = c.shift();
          s ? se(t, s, () => p(w)) : p(w);
        }
        h();
      } catch (w) {
        t.error(w);
      }
    }));
  };
  return e16.subscribe(v(t, f, () => {
    d = true, h();
  })), () => {
    a?.();
  };
}
function Oe(e16, t, n = 1 / 0) {
  return E(t) ? Oe((r, o) => de((i, s) => t(r, i, o, s))(S(e16(r, o))), n) : (typeof t == "number" && (n = t), I((r, o) => Vu(r, o, e16, n)));
}
function Un(e16 = 1 / 0) {
  return Oe(re, e16);
}
var Xe = new T((e16) => e16.complete());
function wg(...e16) {
  let t = Be(e16), n = Mu(e16, 1 / 0), r = e16;
  return r.length ? r.length === 1 ? S(r[0]) : Un(n)(_e(r, t)) : Xe;
}
function us(e16) {
  return I((t, n) => {
    let r = null, o = false, i;
    r = t.subscribe(v(n, void 0, void 0, (s) => {
      i = S(e16(s, us(e16)(t))), r ? (r.unsubscribe(), r = null, i.subscribe(n)) : o = true;
    })), o && (r.unsubscribe(), r = null, i.subscribe(n));
  });
}
function Ig(e16, t = Me) {
  return I((n, r) => {
    let o = null, i = null, s = null, a = () => {
      if (o) {
        o.unsubscribe(), o = null;
        let u = i;
        i = null, r.next(u);
      }
    };
    function c() {
      let u = s + e16, l = t.now();
      if (l < u) {
        o = this.schedule(void 0, u - l), r.add(o);
        return;
      }
      a();
    }
    n.subscribe(v(r, (u) => {
      i = u, s = t.now(), o || (o = t.schedule(c, e16), r.add(o));
    }, () => {
      a(), r.complete();
    }, void 0, () => {
      i = o = null;
    }));
  });
}
function Bu(e16, t = re) {
  return e16 = e16 ?? Eg, I((n, r) => {
    let o, i = true;
    n.subscribe(v(r, (s) => {
      let a = t(s);
      (i || !e16(o, a)) && (i = false, o = a, r.next(s));
    }));
  });
}
function Eg(e16, t) {
  return e16 === t;
}
function Hn(e16) {
  return I((t, n) => {
    try {
      t.subscribe(n);
    } finally {
      n.add(e16);
    }
  });
}
var zn = class extends Ce {
  constructor(t = 1 / 0, n = 1 / 0, r = $n) {
    super(), this._bufferSize = t, this._windowTime = n, this._timestampProvider = r, this._buffer = [], this._infiniteTimeWindow = true, this._infiniteTimeWindow = n === 1 / 0, this._bufferSize = Math.max(1, t), this._windowTime = Math.max(1, n);
  }
  next(t) {
    let { isStopped: n, _buffer: r, _infiniteTimeWindow: o, _timestampProvider: i, _windowTime: s } = this;
    n || (r.push(t), !o && r.push(i.now() + s)), this._trimBuffer(), super.next(t);
  }
  _subscribe(t) {
    this._throwIfClosed(), this._trimBuffer();
    let n = this._innerSubscribe(t), { _infiniteTimeWindow: r, _buffer: o } = this, i = o.slice();
    for (let s = 0; s < i.length && !t.closed; s += r ? 1 : 2) t.next(i[s]);
    return this._checkFinalizedStatuses(t), n;
  }
  _trimBuffer() {
    let { _bufferSize: t, _timestampProvider: n, _buffer: r, _infiniteTimeWindow: o } = this, i = (o ? 1 : 2) * t;
    if (t < 1 / 0 && i < r.length && r.splice(0, r.length - i), !o) {
      let s = n.now(), a = 0;
      for (let c = 1; c < r.length && r[c] <= s; c += 2) a = c;
      a && r.splice(0, a + 1);
    }
  }
};
function ds(e16 = {}) {
  let { connector: t = () => new Ce(), resetOnError: n = true, resetOnComplete: r = true, resetOnRefCountZero: o = true } = e16;
  return (i) => {
    let s, a, c, u = 0, l = false, d = false, h = () => {
      a?.unsubscribe(), a = void 0;
    }, f = () => {
      h(), s = c = void 0, l = d = false;
    }, p = () => {
      let g = s;
      f(), g?.unsubscribe();
    };
    return I((g, m) => {
      u++, !d && !l && h();
      let w = c = c ?? t();
      m.add(() => {
        u--, u === 0 && !d && !l && (a = ls(p, o));
      }), w.subscribe(m), !s && u > 0 && (s = new Ae({ next: (A) => w.next(A), error: (A) => {
        d = true, h(), a = ls(f, n, A), w.error(A);
      }, complete: () => {
        l = true, h(), a = ls(f, r), w.complete();
      } }), S(g).subscribe(s));
    })(i);
  };
}
function ls(e16, t, ...n) {
  if (t === true) {
    e16();
    return;
  }
  if (t === false) return;
  let r = new Ae({ next: () => {
    r.unsubscribe(), e16();
  } });
  return S(t(...n)).subscribe(r);
}
function $u(e16, t, n) {
  let r, o = false;
  return e16 && typeof e16 == "object" ? { bufferSize: r = 1 / 0, windowTime: t = 1 / 0, refCount: o = false, scheduler: n } = e16 : r = e16 ?? 1 / 0, ds({ connector: () => new zn(r, t, n), resetOnError: true, resetOnComplete: false, resetOnRefCountZero: o });
}
function Uu() {
  return Un(1);
}
function Dt(...e16) {
  return Uu()(_e(e16, Be(e16)));
}
function bg(...e16) {
  let t = Be(e16);
  return I((n, r) => {
    (t ? Dt(e16, n, t) : Dt(e16, n)).subscribe(r);
  });
}
function Yr(e16, t) {
  return I((n, r) => {
    let o = null, i = 0, s = false, a = () => s && !o && r.complete();
    n.subscribe(v(r, (c) => {
      o?.unsubscribe();
      let u = 0, l = i++;
      S(e16(c, l)).subscribe(o = v(r, (d) => r.next(t ? t(c, d, l, u++) : d), () => {
        o = null, a();
      }));
    }, () => {
      s = true, a();
    }));
  });
}
function Hu(e16) {
  return I((t, n) => {
    S(e16).subscribe(v(n, () => n.complete(), Je)), !n.closed && t.subscribe(n);
  });
}
function fs(e16, t, n) {
  let r = E(e16) || t || n ? { next: e16, error: t, complete: n } : e16;
  return r ? I((o, i) => {
    var s;
    (s = r.subscribe) === null || s === void 0 || s.call(r);
    let a = true;
    o.subscribe(v(i, (c) => {
      var u;
      (u = r.next) === null || u === void 0 || u.call(r, c), i.next(c);
    }, () => {
      var c;
      a = false, (c = r.complete) === null || c === void 0 || c.call(r), i.complete();
    }, (c) => {
      var u;
      a = false, (u = r.error) === null || u === void 0 || u.call(r, c), i.error(c);
    }, () => {
      var c, u;
      a && ((c = r.unsubscribe) === null || c === void 0 || c.call(r)), (u = r.finalize) === null || u === void 0 || u.call(r);
    }));
  }) : re;
}
function hs() {
  return I((e16, t) => {
    let n = null;
    e16._refCount++;
    let r = v(t, void 0, void 0, void 0, () => {
      if (!e16 || e16._refCount <= 0 || 0 < --e16._refCount) {
        n = null;
        return;
      }
      let o = e16._connection, i = n;
      n = null, o && (!i || o === i) && o.unsubscribe(), t.unsubscribe();
    });
    e16.subscribe(r), r.closed || (n = e16.connect());
  });
}
var ps = class extends T {
  constructor(t, n) {
    super(), this.source = t, this.subjectFactory = n, this._subject = null, this._refCount = 0, this._connection = null, ss(t) && (this.lift = t.lift);
  }
  _subscribe(t) {
    return this.getSubject().subscribe(t);
  }
  getSubject() {
    let t = this._subject;
    return (!t || t.isStopped) && (this._subject = this.subjectFactory()), this._subject;
  }
  _teardown() {
    this._refCount = 0;
    let { _connection: t } = this;
    this._subject = this._connection = null, t?.unsubscribe();
  }
  connect() {
    let t = this._connection;
    if (!t) {
      t = this._connection = new z();
      let n = this.getSubject();
      t.add(this.source.subscribe(v(n, void 0, () => {
        this._teardown(), n.complete();
      }, (r) => {
        this._teardown(), n.error(r);
      }, () => this._teardown()))), t.closed && (this._connection = null, t = z.EMPTY);
    }
    return t;
  }
  refCount() {
    return hs()(this);
  }
};
var dn = { schedule(e16) {
  let t = requestAnimationFrame, n = cancelAnimationFrame, { delegate: r } = dn;
  r && (t = r.requestAnimationFrame, n = r.cancelAnimationFrame);
  let o = t((i) => {
    n = void 0, e16(i);
  });
  return new z(() => n?.(o));
}, requestAnimationFrame(...e16) {
  let { delegate: t } = dn;
  return (t?.requestAnimationFrame || requestAnimationFrame)(...e16);
}, cancelAnimationFrame(...e16) {
  let { delegate: t } = dn;
  return (t?.cancelAnimationFrame || cancelAnimationFrame)(...e16);
}, delegate: void 0 };
var Cg = 1, gs, ms = {};
function zu(e16) {
  return e16 in ms ? (delete ms[e16], true) : false;
}
var Gu = { setImmediate(e16) {
  let t = Cg++;
  return ms[t] = true, gs || (gs = Promise.resolve()), gs.then(() => zu(t) && e16()), t;
}, clearImmediate(e16) {
  zu(e16);
} };
var { setImmediate: _g, clearImmediate: Mg } = Gu, Gn = { setImmediate(...e16) {
  let { delegate: t } = Gn;
  return (t?.setImmediate || _g)(...e16);
}, clearImmediate(e16) {
  let { delegate: t } = Gn;
  return (t?.clearImmediate || Mg)(e16);
}, delegate: void 0 };
var Qr = class extends $e {
  constructor(t, n) {
    super(t, n), this.scheduler = t, this.work = n;
  }
  requestAsyncId(t, n, r = 0) {
    return r !== null && r > 0 ? super.requestAsyncId(t, n, r) : (t.actions.push(this), t._scheduled || (t._scheduled = Gn.setImmediate(t.flush.bind(t, void 0))));
  }
  recycleAsyncId(t, n, r = 0) {
    var o;
    if (r != null ? r > 0 : this.delay > 0) return super.recycleAsyncId(t, n, r);
    let { actions: i } = t;
    n != null && ((o = i[i.length - 1]) === null || o === void 0 ? void 0 : o.id) !== n && (Gn.clearImmediate(n), t._scheduled === n && (t._scheduled = void 0));
  }
};
var Jr = class extends Ue {
  flush(t) {
    this._active = true;
    let n = this._scheduled;
    this._scheduled = void 0;
    let { actions: r } = this, o;
    t = t || r.shift();
    do
      if (o = t.execute(t.state, t.delay)) break;
    while ((t = r[0]) && t.id === n && r.shift());
    if (this._active = false, o) {
      for (; (t = r[0]) && t.id === n && r.shift(); ) t.unsubscribe();
      throw o;
    }
  }
};
var Tg = new Jr(Qr);
var Kr = class extends $e {
  constructor(t, n) {
    super(t, n), this.scheduler = t, this.work = n;
  }
  schedule(t, n = 0) {
    return n > 0 ? super.schedule(t, n) : (this.delay = n, this.state = t, this.scheduler.flush(this), this);
  }
  execute(t, n) {
    return n > 0 || this.closed ? super.execute(t, n) : this._execute(t, n);
  }
  requestAsyncId(t, n, r = 0) {
    return r != null && r > 0 || r == null && this.delay > 0 ? super.requestAsyncId(t, n, r) : (t.flush(this), 0);
  }
};
var Xr = class extends Ue {
};
var xg = new Xr(Kr);
var eo = class extends $e {
  constructor(t, n) {
    super(t, n), this.scheduler = t, this.work = n;
  }
  requestAsyncId(t, n, r = 0) {
    return r !== null && r > 0 ? super.requestAsyncId(t, n, r) : (t.actions.push(this), t._scheduled || (t._scheduled = dn.requestAnimationFrame(() => t.flush(void 0))));
  }
  recycleAsyncId(t, n, r = 0) {
    var o;
    if (r != null ? r > 0 : this.delay > 0) return super.recycleAsyncId(t, n, r);
    let { actions: i } = t;
    n != null && n === t._scheduled && ((o = i[i.length - 1]) === null || o === void 0 ? void 0 : o.id) !== n && (dn.cancelAnimationFrame(n), t._scheduled = void 0);
  }
};
var to = class extends Ue {
  flush(t) {
    this._active = true;
    let n;
    t ? n = t.id : (n = this._scheduled, this._scheduled = void 0);
    let { actions: r } = this, o;
    t = t || r.shift();
    do
      if (o = t.execute(t.state, t.delay)) break;
    while ((t = r[0]) && t.id === n && r.shift());
    if (this._active = false, o) {
      for (; (t = r[0]) && t.id === n && r.shift(); ) t.unsubscribe();
      throw o;
    }
  }
};
var Sg = new to(eo);
function Ng(e16) {
  return !!e16 && (e16 instanceof T || E(e16.lift) && E(e16.subscribe));
}
var Ag = yt((e16) => function(n = null) {
  e16(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = n;
});
function Og(e16, t) {
  let { first: n, each: r, with: o = Rg, scheduler: i = t ?? Me, meta: s = null } = Zr(e16) ? { first: e16 } : typeof e16 == "number" ? { each: e16 } : e16;
  if (n == null && r == null) throw new TypeError("No timeout provided.");
  return I((a, c) => {
    let u, l, d = null, h = 0, f = (p) => {
      l = se(c, i, () => {
        try {
          u.unsubscribe(), S(o({ meta: s, lastValue: d, seen: h })).subscribe(c);
        } catch (g) {
          c.error(g);
        }
      }, p);
    };
    u = a.subscribe(v(c, (p) => {
      l?.unsubscribe(), h++, c.next(d = p), r > 0 && f(r);
    }, void 0, void 0, () => {
      l?.closed || l?.unsubscribe(), d = null;
    })), !h && f(n != null ? typeof n == "number" ? n : +n - i.now() : r);
  });
}
function Rg(e16) {
  throw new Ag(e16);
}
function Fg(e16) {
  return new T((t) => {
    S(e16()).subscribe(t);
  });
}
var Pg = ["addListener", "removeListener"], kg = ["addEventListener", "removeEventListener"], Lg = ["on", "off"];
function ys(e16, t, n, r) {
  if (E(n) && (r = n, n = void 0), r) return ys(e16, t, n).pipe(un(r));
  let [o, i] = Bg(e16) ? kg.map((s) => (a) => e16[s](t, a, n)) : jg(e16) ? Pg.map(Wu(e16, t)) : Vg(e16) ? Lg.map(Wu(e16, t)) : [];
  if (!o && an(e16)) return Oe((s) => ys(s, t, n))(S(e16));
  if (!o) throw new TypeError("Invalid event target");
  return new T((s) => {
    let a = (...c) => s.next(1 < c.length ? c : c[0]);
    return o(a), () => i(a);
  });
}
function Wu(e16, t) {
  return (n) => (r) => e16[n](t, r);
}
function jg(e16) {
  return E(e16.addListener) && E(e16.removeListener);
}
function Vg(e16) {
  return E(e16.on) && E(e16.off);
}
function Bg(e16) {
  return E(e16.addEventListener) && E(e16.removeEventListener);
}
var { isArray: $g } = Array;
function no(e16) {
  return e16.length === 1 && $g(e16[0]) ? e16[0] : e16;
}
function He(e16, t) {
  return I((n, r) => {
    let o = 0;
    n.subscribe(v(r, (i) => e16.call(t, i, o++) && r.next(i)));
  });
}
function Ug(...e16) {
  return e16 = no(e16), e16.length === 1 ? S(e16[0]) : new T(Hg(e16));
}
function Hg(e16) {
  return (t) => {
    let n = [];
    for (let r = 0; n && !t.closed && r < e16.length; r++) n.push(S(e16[r]).subscribe(v(t, (o) => {
      if (n) {
        for (let i = 0; i < n.length; i++) i !== r && n[i].unsubscribe();
        n = null;
      }
      t.next(o);
    })));
  };
}
function zg(...e16) {
  let t = vt(e16), n = no(e16);
  return n.length ? new T((r) => {
    let o = n.map(() => []), i = n.map(() => false);
    r.add(() => {
      o = i = null;
    });
    for (let s = 0; !r.closed && s < n.length; s++) S(n[s]).subscribe(v(r, (a) => {
      if (o[s].push(a), o.every((c) => c.length)) {
        let c = o.map((u) => u.shift());
        r.next(t ? t(...c) : c), o.some((u, l) => !u.length && i[l]) && r.complete();
      }
    }, () => {
      i[s] = true, !o[s].length && r.complete();
    }));
    return () => {
      o = i = null;
    };
  }) : Xe;
}
function qu(e16) {
  return I((t, n) => {
    let r = false, o = null, i = null, s = false, a = () => {
      if (i?.unsubscribe(), i = null, r) {
        r = false;
        let u = o;
        o = null, n.next(u);
      }
      s && n.complete();
    }, c = () => {
      i = null, s && n.complete();
    };
    t.subscribe(v(n, (u) => {
      r = true, o = u, i || S(e16(u)).subscribe(i = v(n, a, c));
    }, () => {
      s = true, (!r || !i || i.closed) && n.complete();
    }));
  });
}
function Gg(e16, t = Me) {
  return qu(() => Bt(e16, t));
}
function Zu(e16, t, n, r, o) {
  return (i, s) => {
    let a = n, c = t, u = 0;
    i.subscribe(v(s, (l) => {
      let d = u++;
      c = a ? e16(c, l, d) : (a = true, l), r && s.next(c);
    }, o && (() => {
      a && s.next(c), s.complete();
    })));
  };
}
function vs(e16, t) {
  return E(t) ? Oe(e16, t, 1) : Oe(e16, 1);
}
function Wn(e16) {
  return I((t, n) => {
    let r = false;
    t.subscribe(v(n, (o) => {
      r = true, n.next(o);
    }, () => {
      r || n.next(e16), n.complete();
    }));
  });
}
function $t(e16) {
  return e16 <= 0 ? () => Xe : I((t, n) => {
    let r = 0;
    t.subscribe(v(n, (o) => {
      ++r <= e16 && (n.next(o), e16 <= r && n.complete());
    }));
  });
}
function Yu() {
  return I((e16, t) => {
    e16.subscribe(v(t, Je));
  });
}
function Ds(e16) {
  return de(() => e16);
}
function ws(e16, t) {
  return t ? (n) => Dt(t.pipe($t(1), Yu()), n.pipe(ws(e16))) : Oe((n, r) => S(e16(n, r)).pipe($t(1), Ds(n)));
}
function Wg(e16, t = Me) {
  let n = Bt(e16, t);
  return ws(() => n);
}
function ro(e16 = qg) {
  return I((t, n) => {
    let r = false;
    t.subscribe(v(n, (o) => {
      r = true, n.next(o);
    }, () => r ? n.complete() : n.error(e16())));
  });
}
function qg() {
  return new Ke();
}
function Zg(...e16) {
  return (t) => Dt(t, cn(...e16));
}
function Is(e16, t) {
  let n = arguments.length >= 2;
  return (r) => r.pipe(e16 ? He((o, i) => e16(o, i, r)) : re, $t(1), n ? Wn(t) : ro(() => new Ke()));
}
function Es(e16) {
  return e16 <= 0 ? () => Xe : I((t, n) => {
    let r = [];
    t.subscribe(v(n, (o) => {
      r.push(o), e16 < r.length && r.shift();
    }, () => {
      for (let o of r) n.next(o);
      n.complete();
    }, void 0, () => {
      r = null;
    }));
  });
}
function Yg(e16, t) {
  let n = arguments.length >= 2;
  return (r) => r.pipe(e16 ? He((o, i) => e16(o, i, r)) : re, Es(1), n ? Wn(t) : ro(() => new Ke()));
}
function Qg() {
  return I((e16, t) => {
    let n, r = false;
    e16.subscribe(v(t, (o) => {
      let i = n;
      n = o, r && t.next([i, o]), r = true;
    }));
  });
}
function Jg(e16, t) {
  return I(Zu(e16, t, arguments.length >= 2, true));
}
function Kg(e16) {
  return He((t, n) => e16 <= n);
}
function Xg(e16, t = false) {
  return I((n, r) => {
    let o = 0;
    n.subscribe(v(r, (i) => {
      let s = e16(i, o++);
      (s || t) && r.next(i), !s && r.complete();
    }));
  });
}
function em(...e16) {
  let t = vt(e16);
  return I((n, r) => {
    let o = e16.length, i = new Array(o), s = e16.map(() => false), a = false;
    for (let c = 0; c < o; c++) S(e16[c]).subscribe(v(r, (u) => {
      i[c] = u, !a && !s[c] && (s[c] = true, (a = s.every(re)) && (s = null));
    }, Je));
    n.subscribe(v(r, (c) => {
      if (a) {
        let u = [c, ...i];
        r.next(t ? t(...u) : u);
      }
    }));
  });
}
function Qu(e16, t) {
  return Object.is(e16, t);
}
var K = null, qn = false, oo = 1, ge = /* @__PURE__ */ Symbol("SIGNAL");
function N(e16) {
  let t = K;
  return K = e16, t;
}
function Ju() {
  return K;
}
function tm() {
  return qn;
}
var fn = { version: 0, lastCleanEpoch: 0, dirty: false, producerNode: void 0, producerLastReadVersion: void 0, producerIndexOfThis: void 0, nextProducerIndex: 0, liveConsumerNode: void 0, liveConsumerIndexOfThis: void 0, consumerAllowSignalWrites: false, consumerIsAlwaysLive: false, producerMustRecompute: () => false, producerRecomputeValue: () => {
}, consumerMarkedDirty: () => {
}, consumerOnSignalRead: () => {
} };
function Yn(e16) {
  if (qn) throw new Error("");
  if (K === null) return;
  K.consumerOnSignalRead(e16);
  let t = K.nextProducerIndex++;
  if (lo(K), t < K.producerNode.length && K.producerNode[t] !== e16 && Zn(K)) {
    let n = K.producerNode[t];
    uo(n, K.producerIndexOfThis[t]);
  }
  K.producerNode[t] !== e16 && (K.producerNode[t] = e16, K.producerIndexOfThis[t] = Zn(K) ? nl(e16, K, t) : 0), K.producerLastReadVersion[t] = e16.version;
}
function nm() {
  oo++;
}
function Ku(e16) {
  if (!(Zn(e16) && !e16.dirty) && !(!e16.dirty && e16.lastCleanEpoch === oo)) {
    if (!e16.producerMustRecompute(e16) && !ao(e16)) {
      e16.dirty = false, e16.lastCleanEpoch = oo;
      return;
    }
    e16.producerRecomputeValue(e16), e16.dirty = false, e16.lastCleanEpoch = oo;
  }
}
function Xu(e16) {
  if (e16.liveConsumerNode === void 0) return;
  let t = qn;
  qn = true;
  try {
    for (let n of e16.liveConsumerNode) n.dirty || tl(n);
  } finally {
    qn = t;
  }
}
function el() {
  return K?.consumerAllowSignalWrites !== false;
}
function tl(e16) {
  e16.dirty = true, Xu(e16), e16.consumerMarkedDirty?.(e16);
}
function Qn(e16) {
  return e16 && (e16.nextProducerIndex = 0), N(e16);
}
function so(e16, t) {
  if (N(t), !(!e16 || e16.producerNode === void 0 || e16.producerIndexOfThis === void 0 || e16.producerLastReadVersion === void 0)) {
    if (Zn(e16)) for (let n = e16.nextProducerIndex; n < e16.producerNode.length; n++) uo(e16.producerNode[n], e16.producerIndexOfThis[n]);
    for (; e16.producerNode.length > e16.nextProducerIndex; ) e16.producerNode.pop(), e16.producerLastReadVersion.pop(), e16.producerIndexOfThis.pop();
  }
}
function ao(e16) {
  lo(e16);
  for (let t = 0; t < e16.producerNode.length; t++) {
    let n = e16.producerNode[t], r = e16.producerLastReadVersion[t];
    if (r !== n.version || (Ku(n), r !== n.version)) return true;
  }
  return false;
}
function co(e16) {
  if (lo(e16), Zn(e16)) for (let t = 0; t < e16.producerNode.length; t++) uo(e16.producerNode[t], e16.producerIndexOfThis[t]);
  e16.producerNode.length = e16.producerLastReadVersion.length = e16.producerIndexOfThis.length = 0, e16.liveConsumerNode && (e16.liveConsumerNode.length = e16.liveConsumerIndexOfThis.length = 0);
}
function nl(e16, t, n) {
  if (rl(e16), e16.liveConsumerNode.length === 0 && ol(e16)) for (let r = 0; r < e16.producerNode.length; r++) e16.producerIndexOfThis[r] = nl(e16.producerNode[r], e16, r);
  return e16.liveConsumerIndexOfThis.push(n), e16.liveConsumerNode.push(t) - 1;
}
function uo(e16, t) {
  if (rl(e16), e16.liveConsumerNode.length === 1 && ol(e16)) for (let r = 0; r < e16.producerNode.length; r++) uo(e16.producerNode[r], e16.producerIndexOfThis[r]);
  let n = e16.liveConsumerNode.length - 1;
  if (e16.liveConsumerNode[t] = e16.liveConsumerNode[n], e16.liveConsumerIndexOfThis[t] = e16.liveConsumerIndexOfThis[n], e16.liveConsumerNode.length--, e16.liveConsumerIndexOfThis.length--, t < e16.liveConsumerNode.length) {
    let r = e16.liveConsumerIndexOfThis[t], o = e16.liveConsumerNode[t];
    lo(o), o.producerIndexOfThis[r] = t;
  }
}
function Zn(e16) {
  return e16.consumerIsAlwaysLive || (e16?.liveConsumerNode?.length ?? 0) > 0;
}
function lo(e16) {
  e16.producerNode ??= [], e16.producerIndexOfThis ??= [], e16.producerLastReadVersion ??= [];
}
function rl(e16) {
  e16.liveConsumerNode ??= [], e16.liveConsumerIndexOfThis ??= [];
}
function ol(e16) {
  return e16.producerNode !== void 0;
}
function Ms(e16) {
  let t = Object.create(rm);
  t.computation = e16;
  let n = () => {
    if (Ku(t), Yn(t), t.value === io) throw t.error;
    return t.value;
  };
  return n[ge] = t, n;
}
var bs = /* @__PURE__ */ Symbol("UNSET"), Cs = /* @__PURE__ */ Symbol("COMPUTING"), io = /* @__PURE__ */ Symbol("ERRORED"), rm = be(ie({}, fn), { value: bs, dirty: true, error: null, equal: Qu, producerMustRecompute(e16) {
  return e16.value === bs || e16.value === Cs;
}, producerRecomputeValue(e16) {
  if (e16.value === Cs) throw new Error("Detected cycle in computations.");
  let t = e16.value;
  e16.value = Cs;
  let n = Qn(e16), r;
  try {
    r = e16.computation();
  } catch (o) {
    r = io, e16.error = o;
  } finally {
    so(e16, n);
  }
  if (t !== bs && t !== io && r !== io && e16.equal(t, r)) {
    e16.value = t;
    return;
  }
  e16.value = r, e16.version++;
} });
function om() {
  throw new Error();
}
var il = om;
function sl() {
  il();
}
function al(e16) {
  il = e16;
}
var im = null;
function cl(e16) {
  let t = Object.create(Ts);
  t.value = e16;
  let n = () => (Yn(t), t.value);
  return n[ge] = t, n;
}
function Jn(e16, t) {
  el() || sl(), e16.equal(e16.value, t) || (e16.value = t, sm(e16));
}
function ul(e16, t) {
  el() || sl(), Jn(e16, t(e16.value));
}
var Ts = be(ie({}, fn), { equal: Qu, value: void 0 });
function sm(e16) {
  e16.version++, nm(), Xu(e16), im?.();
}
function ll(e16, t, n) {
  let r = Object.create(am);
  n && (r.consumerAllowSignalWrites = true), r.fn = e16, r.schedule = t;
  let o = (c) => {
    r.cleanupFn = c;
  };
  function i(c) {
    return c.fn === null && c.schedule === null;
  }
  function s(c) {
    i(c) || (co(c), c.cleanupFn(), c.fn = null, c.schedule = null, c.cleanupFn = _s);
  }
  let a = () => {
    if (r.fn === null) return;
    if (tm()) throw new Error("Schedulers cannot synchronously execute watches while scheduling.");
    if (r.dirty = false, r.hasRun && !ao(r)) return;
    r.hasRun = true;
    let c = Qn(r);
    try {
      r.cleanupFn(), r.cleanupFn = _s, r.fn(o);
    } finally {
      so(r, c);
    }
  };
  return r.ref = { notify: () => tl(r), run: a, cleanup: () => r.cleanupFn(), destroy: () => s(r), [ge]: r }, r.ref;
}
var _s = () => {
}, am = be(ie({}, fn), { consumerIsAlwaysLive: true, consumerAllowSignalWrites: false, consumerMarkedDirty: (e16) => {
  e16.schedule !== null && e16.schedule(e16.ref);
}, hasRun: false, cleanupFn: _s });
var ld = "https://g.co/ng/security#xss", C = class extends Error {
  constructor(t, n) {
    super(nc(t, n)), this.code = t;
  }
};
function nc(e16, t) {
  return `${`NG0${Math.abs(e16)}`}${t ? ": " + t : ""}`;
}
var si = /* @__PURE__ */ Symbol("InputSignalNode#UNSET"), dd = be(ie({}, Ts), { transformFn: void 0, applyValueToInputSignal(e16, t) {
  Jn(e16, t);
} });
function fd(e16, t) {
  let n = Object.create(dd);
  n.value = e16, n.transformFn = t?.transform;
  function r() {
    if (Yn(n), n.value === si) throw new C(-950, false);
    return n.value;
  }
  return r[ge] = n, r;
}
function ur(e16) {
  return { toString: e16 }.toString();
}
var fo = "__parameters__";
function cm(e16) {
  return function(...n) {
    if (e16) {
      let r = e16(...n);
      for (let o in r) this[o] = r[o];
    }
  };
}
function hd(e16, t, n) {
  return ur(() => {
    let r = cm(t);
    function o(...i) {
      if (this instanceof o) return r.apply(this, i), this;
      let s = new o(...i);
      return a.annotation = s, a;
      function a(c, u, l) {
        let d = c.hasOwnProperty(fo) ? c[fo] : Object.defineProperty(c, fo, { value: [] })[fo];
        for (; d.length <= l; ) d.push(null);
        return (d[l] = d[l] || []).push(s), c;
      }
    }
    return n && (o.prototype = Object.create(n.prototype)), o.prototype.ngMetadataName = e16, o.annotationCls = o, o;
  });
}
var et = globalThis;
function V(e16) {
  for (let t in e16) if (e16[t] === V) return t;
  throw Error("Could not find renamed property on target object.");
}
function um(e16, t) {
  for (let n in t) t.hasOwnProperty(n) && !e16.hasOwnProperty(n) && (e16[n] = t[n]);
}
function he(e16) {
  if (typeof e16 == "string") return e16;
  if (Array.isArray(e16)) return "[" + e16.map(he).join(", ") + "]";
  if (e16 == null) return "" + e16;
  if (e16.overriddenName) return `${e16.overriddenName}`;
  if (e16.name) return `${e16.name}`;
  let t = e16.toString();
  if (t == null) return "" + t;
  let n = t.indexOf(`
`);
  return n === -1 ? t : t.substring(0, n);
}
function Us(e16, t) {
  return e16 == null || e16 === "" ? t === null ? "" : t : t == null || t === "" ? e16 : e16 + " " + t;
}
var lm = V({ __forward_ref__: V });
function pd(e16) {
  return e16.__forward_ref__ = pd, e16.toString = function() {
    return he(this());
  }, e16;
}
function oe(e16) {
  return gd(e16) ? e16() : e16;
}
function gd(e16) {
  return typeof e16 == "function" && e16.hasOwnProperty(lm) && e16.__forward_ref__ === pd;
}
function R(e16) {
  return { token: e16.token, providedIn: e16.providedIn || null, factory: e16.factory, value: void 0 };
}
function lr(e16) {
  return { providers: e16.providers || [], imports: e16.imports || [] };
}
function ai(e16) {
  return dl(e16, md) || dl(e16, yd);
}
function FO(e16) {
  return ai(e16) !== null;
}
function dl(e16, t) {
  return e16.hasOwnProperty(t) ? e16[t] : null;
}
function dm(e16) {
  let t = e16 && (e16[md] || e16[yd]);
  return t || null;
}
function fl(e16) {
  return e16 && (e16.hasOwnProperty(hl) || e16.hasOwnProperty(fm)) ? e16[hl] : null;
}
var md = V({ \u0275prov: V }), hl = V({ \u0275inj: V }), yd = V({ ngInjectableDef: V }), fm = V({ ngInjectorDef: V }), M = class {
  constructor(t, n) {
    this._desc = t, this.ngMetadataName = "InjectionToken", this.\u0275prov = void 0, typeof n == "number" ? this.__NG_ELEMENT_ID__ = n : n !== void 0 && (this.\u0275prov = R({ token: this, providedIn: n.providedIn || "root", factory: n.factory }));
  }
  get multi() {
    return this;
  }
  toString() {
    return `InjectionToken ${this._desc}`;
  }
};
function vd(e16) {
  return e16 && !!e16.\u0275providers;
}
var hm = V({ \u0275cmp: V }), pm = V({ \u0275dir: V }), gm = V({ \u0275pipe: V }), mm = V({ \u0275mod: V }), Mo = V({ \u0275fac: V }), Xn = V({ __NG_ELEMENT_ID__: V }), pl = V({ __NG_ENV_ID__: V });
function q(e16) {
  return typeof e16 == "string" ? e16 : e16 == null ? "" : String(e16);
}
function ym(e16) {
  return typeof e16 == "function" ? e16.name || e16.toString() : typeof e16 == "object" && e16 != null && typeof e16.type == "function" ? e16.type.name || e16.type.toString() : q(e16);
}
function vm(e16, t) {
  let n = t ? `. Dependency path: ${t.join(" > ")} > ${e16}` : "";
  throw new C(-200, e16);
}
function rc(e16, t) {
  throw new C(-201, false);
}
var O = (function(e16) {
  return e16[e16.Default = 0] = "Default", e16[e16.Host = 1] = "Host", e16[e16.Self = 2] = "Self", e16[e16.SkipSelf = 4] = "SkipSelf", e16[e16.Optional = 8] = "Optional", e16;
})(O || {}), Hs;
function Dd() {
  return Hs;
}
function me(e16) {
  let t = Hs;
  return Hs = e16, t;
}
function wd(e16, t, n) {
  let r = ai(e16);
  if (r && r.providedIn == "root") return r.value === void 0 ? r.value = r.factory() : r.value;
  if (n & O.Optional) return null;
  if (t !== void 0) return t;
  rc(e16, "Injector");
}
var Dm = {}, tr = Dm, zs = "__NG_DI_FLAG__", To = "ngTempTokenPath", wm = "ngTokenPath", Im = /\n/gm, Em = "\u0275", gl = "__source", yn;
function bm() {
  return yn;
}
function wt(e16) {
  let t = yn;
  return yn = e16, t;
}
function Cm(e16, t = O.Default) {
  if (yn === void 0) throw new C(-203, false);
  return yn === null ? wd(e16, void 0, t) : yn.get(e16, t & O.Optional ? null : void 0, t);
}
function L(e16, t = O.Default) {
  return (Dd() || Cm)(oe(e16), t);
}
function D(e16, t = O.Default) {
  return L(e16, ci(t));
}
function ci(e16) {
  return typeof e16 > "u" || typeof e16 == "number" ? e16 : 0 | (e16.optional && 8) | (e16.host && 1) | (e16.self && 2) | (e16.skipSelf && 4);
}
function Gs(e16) {
  let t = [];
  for (let n = 0; n < e16.length; n++) {
    let r = oe(e16[n]);
    if (Array.isArray(r)) {
      if (r.length === 0) throw new C(900, false);
      let o, i = O.Default;
      for (let s = 0; s < r.length; s++) {
        let a = r[s], c = _m(a);
        typeof c == "number" ? c === -1 ? o = a.token : i |= c : o = a;
      }
      t.push(L(o, i));
    } else t.push(L(r));
  }
  return t;
}
function Id(e16, t) {
  return e16[zs] = t, e16.prototype[zs] = t, e16;
}
function _m(e16) {
  return e16[zs];
}
function Mm(e16, t, n, r) {
  let o = e16[To];
  throw t[gl] && o.unshift(t[gl]), e16.message = Tm(`
` + e16.message, o, n, r), e16[wm] = o, e16[To] = null, e16;
}
function Tm(e16, t, n, r = null) {
  e16 = e16 && e16.charAt(0) === `
` && e16.charAt(1) == Em ? e16.slice(2) : e16;
  let o = he(t);
  if (Array.isArray(t)) o = t.map(he).join(" -> ");
  else if (typeof t == "object") {
    let i = [];
    for (let s in t) if (t.hasOwnProperty(s)) {
      let a = t[s];
      i.push(s + ":" + (typeof a == "string" ? JSON.stringify(a) : he(a)));
    }
    o = `{${i.join(", ")}}`;
  }
  return `${n}${r ? "(" + r + ")" : ""}[${o}]: ${e16.replace(Im, `
  `)}`;
}
var Ed = Id(hd("Optional"), 8);
var bd = Id(hd("SkipSelf"), 4);
function zt(e16, t) {
  let n = e16.hasOwnProperty(Mo);
  return n ? e16[Mo] : null;
}
function xm(e16, t, n) {
  if (e16.length !== t.length) return false;
  for (let r = 0; r < e16.length; r++) {
    let o = e16[r], i = t[r];
    if (n && (o = n(o), i = n(i)), i !== o) return false;
  }
  return true;
}
function Sm(e16) {
  return e16.flat(Number.POSITIVE_INFINITY);
}
function oc(e16, t) {
  e16.forEach((n) => Array.isArray(n) ? oc(n, t) : t(n));
}
function Cd(e16, t, n) {
  t >= e16.length ? e16.push(n) : e16.splice(t, 0, n);
}
function xo(e16, t) {
  return t >= e16.length - 1 ? e16.pop() : e16.splice(t, 1)[0];
}
function Nm(e16, t) {
  let n = [];
  for (let r = 0; r < e16; r++) n.push(t);
  return n;
}
function Am(e16, t, n, r) {
  let o = e16.length;
  if (o == t) e16.push(n, r);
  else if (o === 1) e16.push(r, e16[0]), e16[0] = n;
  else {
    for (o--, e16.push(e16[o - 1], e16[o]); o > t; ) {
      let i = o - 2;
      e16[o] = e16[i], o--;
    }
    e16[t] = n, e16[t + 1] = r;
  }
}
function Nn(e16, t, n) {
  let r = dr(e16, t);
  return r >= 0 ? e16[r | 1] = n : (r = ~r, Am(e16, r, t, n)), r;
}
function xs(e16, t) {
  let n = dr(e16, t);
  if (n >= 0) return e16[n | 1];
}
function dr(e16, t) {
  return Om(e16, t, 1);
}
function Om(e16, t, n) {
  let r = 0, o = e16.length >> n;
  for (; o !== r; ) {
    let i = r + (o - r >> 1), s = e16[i << n];
    if (t === s) return i << n;
    s > t ? o = i : r = i + 1;
  }
  return ~(o << n);
}
var tt = {}, fe = [], So = new M(""), _d = new M("", -1), Md = new M(""), No = class {
  get(t, n = tr) {
    if (n === tr) {
      let r = new Error(`NullInjectorError: No provider for ${he(t)}!`);
      throw r.name = "NullInjectorError", r;
    }
    return n;
  }
}, Td = (function(e16) {
  return e16[e16.OnPush = 0] = "OnPush", e16[e16.Default = 1] = "Default", e16;
})(Td || {}), nr = (function(e16) {
  return e16[e16.Emulated = 0] = "Emulated", e16[e16.None = 2] = "None", e16[e16.ShadowDom = 3] = "ShadowDom", e16;
})(nr || {}), bt = (function(e16) {
  return e16[e16.None = 0] = "None", e16[e16.SignalBased = 1] = "SignalBased", e16[e16.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform", e16;
})(bt || {});
function Rm(e16, t, n) {
  let r = e16.length;
  for (; ; ) {
    let o = e16.indexOf(t, n);
    if (o === -1) return o;
    if (o === 0 || e16.charCodeAt(o - 1) <= 32) {
      let i = t.length;
      if (o + i === r || e16.charCodeAt(o + i) <= 32) return o;
    }
    n = o + 1;
  }
}
function Ws(e16, t, n) {
  let r = 0;
  for (; r < n.length; ) {
    let o = n[r];
    if (typeof o == "number") {
      if (o !== 0) break;
      r++;
      let i = n[r++], s = n[r++], a = n[r++];
      e16.setAttribute(t, s, a, i);
    } else {
      let i = o, s = n[++r];
      Fm(i) ? e16.setProperty(t, i, s) : e16.setAttribute(t, i, s), r++;
    }
  }
  return r;
}
function xd(e16) {
  return e16 === 3 || e16 === 4 || e16 === 6;
}
function Fm(e16) {
  return e16.charCodeAt(0) === 64;
}
function rr(e16, t) {
  if (!(t === null || t.length === 0)) if (e16 === null || e16.length === 0) e16 = t.slice();
  else {
    let n = -1;
    for (let r = 0; r < t.length; r++) {
      let o = t[r];
      typeof o == "number" ? n = o : n === 0 || (n === -1 || n === 2 ? ml(e16, n, o, null, t[++r]) : ml(e16, n, o, null, null));
    }
  }
  return e16;
}
function ml(e16, t, n, r, o) {
  let i = 0, s = e16.length;
  if (t === -1) s = -1;
  else for (; i < e16.length; ) {
    let a = e16[i++];
    if (typeof a == "number") {
      if (a === t) {
        s = -1;
        break;
      } else if (a > t) {
        s = i - 1;
        break;
      }
    }
  }
  for (; i < e16.length; ) {
    let a = e16[i];
    if (typeof a == "number") break;
    if (a === n) {
      if (r === null) {
        o !== null && (e16[i + 1] = o);
        return;
      } else if (r === e16[i + 1]) {
        e16[i + 2] = o;
        return;
      }
    }
    i++, r !== null && i++, o !== null && i++;
  }
  s !== -1 && (e16.splice(s, 0, t), i = s + 1), e16.splice(i++, 0, n), r !== null && e16.splice(i++, 0, r), o !== null && e16.splice(i++, 0, o);
}
var Sd = "ng-template";
function Pm(e16, t, n, r) {
  let o = 0;
  if (r) {
    for (; o < t.length && typeof t[o] == "string"; o += 2) if (t[o] === "class" && Rm(t[o + 1].toLowerCase(), n, 0) !== -1) return true;
  } else if (ic(e16)) return false;
  if (o = t.indexOf(1, o), o > -1) {
    let i;
    for (; ++o < t.length && typeof (i = t[o]) == "string"; ) if (i.toLowerCase() === n) return true;
  }
  return false;
}
function ic(e16) {
  return e16.type === 4 && e16.value !== Sd;
}
function km(e16, t, n) {
  let r = e16.type === 4 && !n ? Sd : e16.value;
  return t === r;
}
function Lm(e16, t, n) {
  let r = 4, o = e16.attrs, i = o !== null ? Bm(o) : 0, s = false;
  for (let a = 0; a < t.length; a++) {
    let c = t[a];
    if (typeof c == "number") {
      if (!s && !Re(r) && !Re(c)) return false;
      if (s && Re(c)) continue;
      s = false, r = c | r & 1;
      continue;
    }
    if (!s) if (r & 4) {
      if (r = 2 | r & 1, c !== "" && !km(e16, c, n) || c === "" && t.length === 1) {
        if (Re(r)) return false;
        s = true;
      }
    } else if (r & 8) {
      if (o === null || !Pm(e16, o, c, n)) {
        if (Re(r)) return false;
        s = true;
      }
    } else {
      let u = t[++a], l = jm(c, o, ic(e16), n);
      if (l === -1) {
        if (Re(r)) return false;
        s = true;
        continue;
      }
      if (u !== "") {
        let d;
        if (l > i ? d = "" : d = o[l + 1].toLowerCase(), r & 2 && u !== d) {
          if (Re(r)) return false;
          s = true;
        }
      }
    }
  }
  return Re(r) || s;
}
function Re(e16) {
  return (e16 & 1) === 0;
}
function jm(e16, t, n, r) {
  if (t === null) return -1;
  let o = 0;
  if (r || !n) {
    let i = false;
    for (; o < t.length; ) {
      let s = t[o];
      if (s === e16) return o;
      if (s === 3 || s === 6) i = true;
      else if (s === 1 || s === 2) {
        let a = t[++o];
        for (; typeof a == "string"; ) a = t[++o];
        continue;
      } else {
        if (s === 4) break;
        if (s === 0) {
          o += 4;
          continue;
        }
      }
      o += i ? 1 : 2;
    }
    return -1;
  } else return $m(t, e16);
}
function Nd(e16, t, n = false) {
  for (let r = 0; r < t.length; r++) if (Lm(e16, t[r], n)) return true;
  return false;
}
function Vm(e16) {
  let t = e16.attrs;
  if (t != null) {
    let n = t.indexOf(5);
    if (!(n & 1)) return t[n + 1];
  }
  return null;
}
function Bm(e16) {
  for (let t = 0; t < e16.length; t++) {
    let n = e16[t];
    if (xd(n)) return t;
  }
  return e16.length;
}
function $m(e16, t) {
  let n = e16.indexOf(4);
  if (n > -1) for (n++; n < e16.length; ) {
    let r = e16[n];
    if (typeof r == "number") return -1;
    if (r === t) return n;
    n++;
  }
  return -1;
}
function Um(e16, t) {
  e: for (let n = 0; n < t.length; n++) {
    let r = t[n];
    if (e16.length === r.length) {
      for (let o = 0; o < e16.length; o++) if (e16[o] !== r[o]) continue e;
      return true;
    }
  }
  return false;
}
function yl(e16, t) {
  return e16 ? ":not(" + t.trim() + ")" : t;
}
function Hm(e16) {
  let t = e16[0], n = 1, r = 2, o = "", i = false;
  for (; n < e16.length; ) {
    let s = e16[n];
    if (typeof s == "string") if (r & 2) {
      let a = e16[++n];
      o += "[" + s + (a.length > 0 ? '="' + a + '"' : "") + "]";
    } else r & 8 ? o += "." + s : r & 4 && (o += " " + s);
    else o !== "" && !Re(s) && (t += yl(i, o), o = ""), r = s, i = i || !Re(r);
    n++;
  }
  return o !== "" && (t += yl(i, o)), t;
}
function zm(e16) {
  return e16.map(Hm).join(",");
}
function Gm(e16) {
  let t = [], n = [], r = 1, o = 2;
  for (; r < e16.length; ) {
    let i = e16[r];
    if (typeof i == "string") o === 2 ? i !== "" && t.push(i, e16[++r]) : o === 8 && n.push(i);
    else {
      if (!Re(o)) break;
      o = i;
    }
    r++;
  }
  return { attrs: t, classes: n };
}
function PO(e16) {
  return ur(() => {
    let t = Rd(e16), n = be(ie({}, t), { decls: e16.decls, vars: e16.vars, template: e16.template, consts: e16.consts || null, ngContentSelectors: e16.ngContentSelectors, onPush: e16.changeDetection === Td.OnPush, directiveDefs: null, pipeDefs: null, dependencies: t.standalone && e16.dependencies || null, getStandaloneInjector: null, signals: e16.signals ?? false, data: e16.data || {}, encapsulation: e16.encapsulation || nr.Emulated, styles: e16.styles || fe, _: null, schemas: e16.schemas || null, tView: null, id: "" });
    Fd(n);
    let r = e16.dependencies;
    return n.directiveDefs = Dl(r, false), n.pipeDefs = Dl(r, true), n.id = Ym(n), n;
  });
}
function Wm(e16) {
  return nt(e16) || sc(e16);
}
function qm(e16) {
  return e16 !== null;
}
function fr(e16) {
  return ur(() => ({ type: e16.type, bootstrap: e16.bootstrap || fe, declarations: e16.declarations || fe, imports: e16.imports || fe, exports: e16.exports || fe, transitiveCompileScopes: null, schemas: e16.schemas || null, id: e16.id || null }));
}
function vl(e16, t) {
  if (e16 == null) return tt;
  let n = {};
  for (let r in e16) if (e16.hasOwnProperty(r)) {
    let o = e16[r], i, s, a = bt.None;
    Array.isArray(o) ? (a = o[0], i = o[1], s = o[2] ?? i) : (i = o, s = o), t ? (n[i] = a !== bt.None ? [r, a] : r, t[i] = s) : n[i] = r;
  }
  return n;
}
function at(e16) {
  return ur(() => {
    let t = Rd(e16);
    return Fd(t), t;
  });
}
function An(e16) {
  return { type: e16.type, name: e16.name, factory: null, pure: e16.pure !== false, standalone: e16.standalone === true, onDestroy: e16.type.prototype.ngOnDestroy || null };
}
function nt(e16) {
  return e16[hm] || null;
}
function sc(e16) {
  return e16[pm] || null;
}
function Ad(e16) {
  return e16[gm] || null;
}
function Zm(e16) {
  let t = nt(e16) || sc(e16) || Ad(e16);
  return t !== null ? t.standalone : false;
}
function Od(e16, t) {
  let n = e16[mm] || null;
  if (!n && t === true) throw new Error(`Type ${he(e16)} does not have '\u0275mod' property.`);
  return n;
}
function Rd(e16) {
  let t = {};
  return { type: e16.type, providersResolver: null, factory: null, hostBindings: e16.hostBindings || null, hostVars: e16.hostVars || 0, hostAttrs: e16.hostAttrs || null, contentQueries: e16.contentQueries || null, declaredInputs: t, inputTransforms: null, inputConfig: e16.inputs || tt, exportAs: e16.exportAs || null, standalone: e16.standalone === true, signals: e16.signals === true, selectors: e16.selectors || fe, viewQuery: e16.viewQuery || null, features: e16.features || null, setInput: null, findHostDirectiveDefs: null, hostDirectives: null, inputs: vl(e16.inputs, t), outputs: vl(e16.outputs), debugInfo: null };
}
function Fd(e16) {
  e16.features?.forEach((t) => t(e16));
}
function Dl(e16, t) {
  if (!e16) return null;
  let n = t ? Ad : Wm;
  return () => (typeof e16 == "function" ? e16() : e16).map((r) => n(r)).filter(qm);
}
function Ym(e16) {
  let t = 0, n = [e16.selectors, e16.ngContentSelectors, e16.hostVars, e16.hostAttrs, e16.consts, e16.vars, e16.decls, e16.encapsulation, e16.standalone, e16.signals, e16.exportAs, JSON.stringify(e16.inputs), JSON.stringify(e16.outputs), Object.getOwnPropertyNames(e16.type.prototype), !!e16.contentQueries, !!e16.viewQuery].join("|");
  for (let o of n) t = Math.imul(31, t) + o.charCodeAt(0) << 0;
  return t += 2147483648, "c" + t;
}
function Pd(e16) {
  return { \u0275providers: e16 };
}
function Qm(...e16) {
  return { \u0275providers: kd(true, e16), \u0275fromNgModule: true };
}
function kd(e16, ...t) {
  let n = [], r = /* @__PURE__ */ new Set(), o, i = (s) => {
    n.push(s);
  };
  return oc(t, (s) => {
    let a = s;
    qs(a, i, [], r) && (o ||= [], o.push(a));
  }), o !== void 0 && Ld(o, i), n;
}
function Ld(e16, t) {
  for (let n = 0; n < e16.length; n++) {
    let { ngModule: r, providers: o } = e16[n];
    ac(o, (i) => {
      t(i, r);
    });
  }
}
function qs(e16, t, n, r) {
  if (e16 = oe(e16), !e16) return false;
  let o = null, i = fl(e16), s = !i && nt(e16);
  if (!i && !s) {
    let c = e16.ngModule;
    if (i = fl(c), i) o = c;
    else return false;
  } else {
    if (s && !s.standalone) return false;
    o = e16;
  }
  let a = r.has(o);
  if (s) {
    if (a) return false;
    if (r.add(o), s.dependencies) {
      let c = typeof s.dependencies == "function" ? s.dependencies() : s.dependencies;
      for (let u of c) qs(u, t, n, r);
    }
  } else if (i) {
    if (i.imports != null && !a) {
      r.add(o);
      let u;
      try {
        oc(i.imports, (l) => {
          qs(l, t, n, r) && (u ||= [], u.push(l));
        });
      } finally {
      }
      u !== void 0 && Ld(u, t);
    }
    if (!a) {
      let u = zt(o) || (() => new o());
      t({ provide: o, useFactory: u, deps: fe }, o), t({ provide: Md, useValue: o, multi: true }, o), t({ provide: So, useValue: () => L(o), multi: true }, o);
    }
    let c = i.providers;
    if (c != null && !a) {
      let u = e16;
      ac(c, (l) => {
        t(l, u);
      });
    }
  } else return false;
  return o !== e16 && e16.providers !== void 0;
}
function ac(e16, t) {
  for (let n of e16) vd(n) && (n = n.\u0275providers), Array.isArray(n) ? ac(n, t) : t(n);
}
var Jm = V({ provide: String, useValue: V });
function jd(e16) {
  return e16 !== null && typeof e16 == "object" && Jm in e16;
}
function Km(e16) {
  return !!(e16 && e16.useExisting);
}
function Xm(e16) {
  return !!(e16 && e16.useFactory);
}
function Dn(e16) {
  return typeof e16 == "function";
}
function ey(e16) {
  return !!e16.useClass;
}
var Vd = new M(""), wo = {}, ty = {}, Ss;
function ui() {
  return Ss === void 0 && (Ss = new No()), Ss;
}
var We = class {
}, or = class extends We {
  get destroyed() {
    return this._destroyed;
  }
  constructor(t, n, r, o) {
    super(), this.parent = n, this.source = r, this.scopes = o, this.records = /* @__PURE__ */ new Map(), this._ngOnDestroyHooks = /* @__PURE__ */ new Set(), this._onDestroyHooks = [], this._destroyed = false, Ys(t, (s) => this.processProvider(s)), this.records.set(_d, hn(void 0, this)), o.has("environment") && this.records.set(We, hn(void 0, this));
    let i = this.records.get(Vd);
    i != null && typeof i.value == "string" && this.scopes.add(i.value), this.injectorDefTypes = new Set(this.get(Md, fe, O.Self));
  }
  destroy() {
    this.assertNotDestroyed(), this._destroyed = true;
    let t = N(null);
    try {
      for (let r of this._ngOnDestroyHooks) r.ngOnDestroy();
      let n = this._onDestroyHooks;
      this._onDestroyHooks = [];
      for (let r of n) r();
    } finally {
      this.records.clear(), this._ngOnDestroyHooks.clear(), this.injectorDefTypes.clear(), N(t);
    }
  }
  onDestroy(t) {
    return this.assertNotDestroyed(), this._onDestroyHooks.push(t), () => this.removeOnDestroy(t);
  }
  runInContext(t) {
    this.assertNotDestroyed();
    let n = wt(this), r = me(void 0), o;
    try {
      return t();
    } finally {
      wt(n), me(r);
    }
  }
  get(t, n = tr, r = O.Default) {
    if (this.assertNotDestroyed(), t.hasOwnProperty(pl)) return t[pl](this);
    r = ci(r);
    let o, i = wt(this), s = me(void 0);
    try {
      if (!(r & O.SkipSelf)) {
        let c = this.records.get(t);
        if (c === void 0) {
          let u = sy(t) && ai(t);
          u && this.injectableDefInScope(u) ? c = hn(Zs(t), wo) : c = null, this.records.set(t, c);
        }
        if (c != null) return this.hydrate(t, c);
      }
      let a = r & O.Self ? ui() : this.parent;
      return n = r & O.Optional && n === tr ? null : n, a.get(t, n);
    } catch (a) {
      if (a.name === "NullInjectorError") {
        if ((a[To] = a[To] || []).unshift(he(t)), i) throw a;
        return Mm(a, t, "R3InjectorError", this.source);
      } else throw a;
    } finally {
      me(s), wt(i);
    }
  }
  resolveInjectorInitializers() {
    let t = N(null), n = wt(this), r = me(void 0), o;
    try {
      let i = this.get(So, fe, O.Self);
      for (let s of i) s();
    } finally {
      wt(n), me(r), N(t);
    }
  }
  toString() {
    let t = [], n = this.records;
    for (let r of n.keys()) t.push(he(r));
    return `R3Injector[${t.join(", ")}]`;
  }
  assertNotDestroyed() {
    if (this._destroyed) throw new C(205, false);
  }
  processProvider(t) {
    t = oe(t);
    let n = Dn(t) ? t : oe(t && t.provide), r = ry(t);
    if (!Dn(t) && t.multi === true) {
      let o = this.records.get(n);
      o || (o = hn(void 0, wo, true), o.factory = () => Gs(o.multi), this.records.set(n, o)), n = t, o.multi.push(t);
    }
    this.records.set(n, r);
  }
  hydrate(t, n) {
    let r = N(null);
    try {
      return n.value === wo && (n.value = ty, n.value = n.factory()), typeof n.value == "object" && n.value && iy(n.value) && this._ngOnDestroyHooks.add(n.value), n.value;
    } finally {
      N(r);
    }
  }
  injectableDefInScope(t) {
    if (!t.providedIn) return false;
    let n = oe(t.providedIn);
    return typeof n == "string" ? n === "any" || this.scopes.has(n) : this.injectorDefTypes.has(n);
  }
  removeOnDestroy(t) {
    let n = this._onDestroyHooks.indexOf(t);
    n !== -1 && this._onDestroyHooks.splice(n, 1);
  }
};
function Zs(e16) {
  let t = ai(e16), n = t !== null ? t.factory : zt(e16);
  if (n !== null) return n;
  if (e16 instanceof M) throw new C(204, false);
  if (e16 instanceof Function) return ny(e16);
  throw new C(204, false);
}
function ny(e16) {
  if (e16.length > 0) throw new C(204, false);
  let n = dm(e16);
  return n !== null ? () => n.factory(e16) : () => new e16();
}
function ry(e16) {
  if (jd(e16)) return hn(void 0, e16.useValue);
  {
    let t = Bd(e16);
    return hn(t, wo);
  }
}
function Bd(e16, t, n) {
  let r;
  if (Dn(e16)) {
    let o = oe(e16);
    return zt(o) || Zs(o);
  } else if (jd(e16)) r = () => oe(e16.useValue);
  else if (Xm(e16)) r = () => e16.useFactory(...Gs(e16.deps || []));
  else if (Km(e16)) r = () => L(oe(e16.useExisting));
  else {
    let o = oe(e16 && (e16.useClass || e16.provide));
    if (oy(e16)) r = () => new o(...Gs(e16.deps));
    else return zt(o) || Zs(o);
  }
  return r;
}
function hn(e16, t, n = false) {
  return { factory: e16, value: t, multi: n ? [] : void 0 };
}
function oy(e16) {
  return !!e16.deps;
}
function iy(e16) {
  return e16 !== null && typeof e16 == "object" && typeof e16.ngOnDestroy == "function";
}
function sy(e16) {
  return typeof e16 == "function" || typeof e16 == "object" && e16 instanceof M;
}
function Ys(e16, t) {
  for (let n of e16) Array.isArray(n) ? Ys(n, t) : n && vd(n) ? Ys(n.\u0275providers, t) : t(n);
}
function $d(e16, t) {
  e16 instanceof or && e16.assertNotDestroyed();
  let n, r = wt(e16), o = me(void 0);
  try {
    return t();
  } finally {
    wt(r), me(o);
  }
}
function Ud() {
  return Dd() !== void 0 || bm() != null;
}
function cc(e16) {
  if (!Ud()) throw new C(-203, false);
}
function ay(e16) {
  let t = et.ng;
  if (t && t.\u0275compilerFacade) return t.\u0275compilerFacade;
  throw new Error("JIT compiler unavailable");
}
function cy(e16) {
  return typeof e16 == "function";
}
var Ye = 0, _ = 1, b = 2, ue = 3, Pe = 4, ye = 5, wn = 6, Ao = 7, ae = 8, In = 9, qe = 10, U = 11, ir = 12, wl = 13, On = 14, ve = 15, Gt = 16, pn = 17, rt = 18, li = 19, Hd = 20, It = 21, Io = 22, Te = 23, Y = 25, uc = 1;
var Wt = 7, Oo = 8, En = 9, ce = 10, Ro = (function(e16) {
  return e16[e16.None = 0] = "None", e16[e16.HasTransplantedViews = 2] = "HasTransplantedViews", e16;
})(Ro || {});
function Et(e16) {
  return Array.isArray(e16) && typeof e16[uc] == "object";
}
function ct(e16) {
  return Array.isArray(e16) && e16[uc] === true;
}
function lc(e16) {
  return (e16.flags & 4) !== 0;
}
function di(e16) {
  return e16.componentOffset > -1;
}
function fi(e16) {
  return (e16.flags & 1) === 1;
}
function ot(e16) {
  return !!e16.template;
}
function Qs(e16) {
  return (e16[b] & 512) !== 0;
}
var Js = class {
  constructor(t, n, r) {
    this.previousValue = t, this.currentValue = n, this.firstChange = r;
  }
  isFirstChange() {
    return this.firstChange;
  }
};
function zd(e16, t, n, r) {
  t !== null ? t.applyValueToInputSignal(t, r) : e16[n] = r;
}
function dc() {
  return Gd;
}
function Gd(e16) {
  return e16.type.prototype.ngOnChanges && (e16.setInput = ly), uy;
}
dc.ngInherit = true;
function uy() {
  let e16 = qd(this), t = e16?.current;
  if (t) {
    let n = e16.previous;
    if (n === tt) e16.previous = t;
    else for (let r in t) n[r] = t[r];
    e16.current = null, this.ngOnChanges(t);
  }
}
function ly(e16, t, n, r, o) {
  let i = this.declaredInputs[r], s = qd(e16) || dy(e16, { previous: tt, current: null }), a = s.current || (s.current = {}), c = s.previous, u = c[i];
  a[i] = new Js(u && u.currentValue, n, c === tt), zd(e16, t, o, n);
}
var Wd = "__ngSimpleChanges__";
function qd(e16) {
  return e16[Wd] || null;
}
function dy(e16, t) {
  return e16[Wd] = t;
}
var Il = null;
var ze = function(e16, t, n) {
  Il?.(e16, t, n);
}, Zd = "svg", fy = "math";
function Ze(e16) {
  for (; Array.isArray(e16); ) e16 = e16[Ye];
  return e16;
}
function hy(e16) {
  for (; Array.isArray(e16); ) {
    if (typeof e16[uc] == "object") return e16;
    e16 = e16[Ye];
  }
  return null;
}
function Yd(e16, t) {
  return Ze(t[e16]);
}
function xe(e16, t) {
  return Ze(t[e16.index]);
}
function fc(e16, t) {
  return e16.data[t];
}
function hi(e16, t) {
  return e16[t];
}
function xt(e16, t) {
  let n = t[e16];
  return Et(n) ? n : n[Ye];
}
function py(e16) {
  return (e16[b] & 4) === 4;
}
function hc(e16) {
  return (e16[b] & 128) === 128;
}
function gy(e16) {
  return ct(e16[ue]);
}
function Ct(e16, t) {
  return t == null ? null : e16[t];
}
function Qd(e16) {
  e16[pn] = 0;
}
function Jd(e16) {
  e16[b] & 1024 || (e16[b] |= 1024, hc(e16) && gi(e16));
}
function my(e16, t) {
  for (; e16 > 0; ) t = t[On], e16--;
  return t;
}
function pi(e16) {
  return !!(e16[b] & 9216 || e16[Te]?.dirty);
}
function Ks(e16) {
  e16[qe].changeDetectionScheduler?.notify(8), e16[b] & 64 && (e16[b] |= 1024), pi(e16) && gi(e16);
}
function gi(e16) {
  e16[qe].changeDetectionScheduler?.notify(0);
  let t = qt(e16);
  for (; t !== null && !(t[b] & 8192 || (t[b] |= 8192, !hc(t))); ) t = qt(t);
}
function Kd(e16, t) {
  if ((e16[b] & 256) === 256) throw new C(911, false);
  e16[It] === null && (e16[It] = []), e16[It].push(t);
}
function yy(e16, t) {
  if (e16[It] === null) return;
  let n = e16[It].indexOf(t);
  n !== -1 && e16[It].splice(n, 1);
}
function qt(e16) {
  let t = e16[ue];
  return ct(t) ? t[ue] : t;
}
var x = { lFrame: cf(null), bindingsEnabled: true, skipHydrationRootTNode: null };
var Xd = false;
function vy() {
  return x.lFrame.elementDepthCount;
}
function Dy() {
  x.lFrame.elementDepthCount++;
}
function wy() {
  x.lFrame.elementDepthCount--;
}
function ef() {
  return x.bindingsEnabled;
}
function tf() {
  return x.skipHydrationRootTNode !== null;
}
function Iy(e16) {
  return x.skipHydrationRootTNode === e16;
}
function Ey() {
  x.skipHydrationRootTNode = null;
}
function y() {
  return x.lFrame.lView;
}
function j() {
  return x.lFrame.tView;
}
function kO(e16) {
  return x.lFrame.contextLView = e16, e16[ae];
}
function LO(e16) {
  return x.lFrame.contextLView = null, e16;
}
function te() {
  let e16 = nf();
  for (; e16 !== null && e16.type === 64; ) e16 = e16.parent;
  return e16;
}
function nf() {
  return x.lFrame.currentTNode;
}
function by() {
  let e16 = x.lFrame, t = e16.currentTNode;
  return e16.isParent ? t : t.parent;
}
function St(e16, t) {
  let n = x.lFrame;
  n.currentTNode = e16, n.isParent = t;
}
function pc() {
  return x.lFrame.isParent;
}
function gc() {
  x.lFrame.isParent = false;
}
function rf() {
  return x.lFrame.contextLView;
}
function of() {
  return Xd;
}
function El(e16) {
  Xd = e16;
}
function Le() {
  let e16 = x.lFrame, t = e16.bindingRootIndex;
  return t === -1 && (t = e16.bindingRootIndex = e16.tView.bindingStartIndex), t;
}
function mi() {
  return x.lFrame.bindingIndex;
}
function Cy(e16) {
  return x.lFrame.bindingIndex = e16;
}
function Nt() {
  return x.lFrame.bindingIndex++;
}
function Rn(e16) {
  let t = x.lFrame, n = t.bindingIndex;
  return t.bindingIndex = t.bindingIndex + e16, n;
}
function _y() {
  return x.lFrame.inI18n;
}
function My(e16, t) {
  let n = x.lFrame;
  n.bindingIndex = n.bindingRootIndex = e16, Xs(t);
}
function Ty() {
  return x.lFrame.currentDirectiveIndex;
}
function Xs(e16) {
  x.lFrame.currentDirectiveIndex = e16;
}
function mc(e16) {
  let t = x.lFrame.currentDirectiveIndex;
  return t === -1 ? null : e16[t];
}
function yc() {
  return x.lFrame.currentQueryIndex;
}
function yi(e16) {
  x.lFrame.currentQueryIndex = e16;
}
function xy(e16) {
  let t = e16[_];
  return t.type === 2 ? t.declTNode : t.type === 1 ? e16[ye] : null;
}
function sf(e16, t, n) {
  if (n & O.SkipSelf) {
    let o = t, i = e16;
    for (; o = o.parent, o === null && !(n & O.Host); ) if (o = xy(i), o === null || (i = i[On], o.type & 10)) break;
    if (o === null) return false;
    t = o, e16 = i;
  }
  let r = x.lFrame = af();
  return r.currentTNode = t, r.lView = e16, true;
}
function vc(e16) {
  let t = af(), n = e16[_];
  x.lFrame = t, t.currentTNode = n.firstChild, t.lView = e16, t.tView = n, t.contextLView = e16, t.bindingIndex = n.bindingStartIndex, t.inI18n = false;
}
function af() {
  let e16 = x.lFrame, t = e16 === null ? null : e16.child;
  return t === null ? cf(e16) : t;
}
function cf(e16) {
  let t = { currentTNode: null, isParent: true, lView: null, tView: null, selectedIndex: -1, contextLView: null, elementDepthCount: 0, currentNamespace: null, currentDirectiveIndex: -1, bindingRootIndex: -1, bindingIndex: -1, currentQueryIndex: 0, parent: e16, child: null, inI18n: false };
  return e16 !== null && (e16.child = t), t;
}
function uf() {
  let e16 = x.lFrame;
  return x.lFrame = e16.parent, e16.currentTNode = null, e16.lView = null, e16;
}
var lf = uf;
function Dc() {
  let e16 = uf();
  e16.isParent = true, e16.tView = null, e16.selectedIndex = -1, e16.contextLView = null, e16.elementDepthCount = 0, e16.currentDirectiveIndex = -1, e16.currentNamespace = null, e16.bindingRootIndex = -1, e16.bindingIndex = -1, e16.currentQueryIndex = 0;
}
function Sy(e16) {
  return (x.lFrame.contextLView = my(e16, x.lFrame.contextLView))[ae];
}
function De() {
  return x.lFrame.selectedIndex;
}
function Zt(e16) {
  x.lFrame.selectedIndex = e16;
}
function en() {
  let e16 = x.lFrame;
  return fc(e16.tView, e16.selectedIndex);
}
function jO() {
  x.lFrame.currentNamespace = Zd;
}
function VO() {
  Ny();
}
function Ny() {
  x.lFrame.currentNamespace = null;
}
function Ay() {
  return x.lFrame.currentNamespace;
}
var df = true;
function vi() {
  return df;
}
function Di(e16) {
  df = e16;
}
function Oy(e16, t, n) {
  let { ngOnChanges: r, ngOnInit: o, ngDoCheck: i } = t.type.prototype;
  if (r) {
    let s = Gd(t);
    (n.preOrderHooks ??= []).push(e16, s), (n.preOrderCheckHooks ??= []).push(e16, s);
  }
  o && (n.preOrderHooks ??= []).push(0 - e16, o), i && ((n.preOrderHooks ??= []).push(e16, i), (n.preOrderCheckHooks ??= []).push(e16, i));
}
function wi(e16, t) {
  for (let n = t.directiveStart, r = t.directiveEnd; n < r; n++) {
    let i = e16.data[n].type.prototype, { ngAfterContentInit: s, ngAfterContentChecked: a, ngAfterViewInit: c, ngAfterViewChecked: u, ngOnDestroy: l } = i;
    s && (e16.contentHooks ??= []).push(-n, s), a && ((e16.contentHooks ??= []).push(n, a), (e16.contentCheckHooks ??= []).push(n, a)), c && (e16.viewHooks ??= []).push(-n, c), u && ((e16.viewHooks ??= []).push(n, u), (e16.viewCheckHooks ??= []).push(n, u)), l != null && (e16.destroyHooks ??= []).push(n, l);
  }
}
function Eo(e16, t, n) {
  ff(e16, t, 3, n);
}
function bo(e16, t, n, r) {
  (e16[b] & 3) === n && ff(e16, t, n, r);
}
function Ns(e16, t) {
  let n = e16[b];
  (n & 3) === t && (n &= 16383, n += 1, e16[b] = n);
}
function ff(e16, t, n, r) {
  let o = r !== void 0 ? e16[pn] & 65535 : 0, i = r ?? -1, s = t.length - 1, a = 0;
  for (let c = o; c < s; c++) if (typeof t[c + 1] == "number") {
    if (a = t[c], r != null && a >= r) break;
  } else t[c] < 0 && (e16[pn] += 65536), (a < i || i == -1) && (Ry(e16, n, t, c), e16[pn] = (e16[pn] & 4294901760) + c + 2), c++;
}
function bl(e16, t) {
  ze(4, e16, t);
  let n = N(null);
  try {
    t.call(e16);
  } finally {
    N(n), ze(5, e16, t);
  }
}
function Ry(e16, t, n, r) {
  let o = n[r] < 0, i = n[r + 1], s = o ? -n[r] : n[r], a = e16[s];
  o ? e16[b] >> 14 < e16[pn] >> 16 && (e16[b] & 3) === t && (e16[b] += 16384, bl(a, i)) : bl(a, i);
}
var vn = -1, Yt = class {
  constructor(t, n, r) {
    this.factory = t, this.resolving = false, this.canSeeViewProviders = n, this.injectImpl = r;
  }
};
function Fy(e16) {
  return e16 instanceof Yt;
}
function Py(e16) {
  return (e16.flags & 8) !== 0;
}
function ky(e16) {
  return (e16.flags & 16) !== 0;
}
var As = {}, ea = class {
  constructor(t, n) {
    this.injector = t, this.parentInjector = n;
  }
  get(t, n, r) {
    r = ci(r);
    let o = this.injector.get(t, As, r);
    return o !== As || n === As ? o : this.parentInjector.get(t, n, r);
  }
};
function hf(e16) {
  return e16 !== vn;
}
function Fo(e16) {
  return e16 & 32767;
}
function Ly(e16) {
  return e16 >> 16;
}
function Po(e16, t) {
  let n = Ly(e16), r = t;
  for (; n > 0; ) r = r[On], n--;
  return r;
}
var ta = true;
function ko(e16) {
  let t = ta;
  return ta = e16, t;
}
var jy = 256, pf = jy - 1, gf = 5, Vy = 0, Ge = {};
function By(e16, t, n) {
  let r;
  typeof n == "string" ? r = n.charCodeAt(0) || 0 : n.hasOwnProperty(Xn) && (r = n[Xn]), r == null && (r = n[Xn] = Vy++);
  let o = r & pf, i = 1 << o;
  t.data[e16 + (o >> gf)] |= i;
}
function Lo(e16, t) {
  let n = mf(e16, t);
  if (n !== -1) return n;
  let r = t[_];
  r.firstCreatePass && (e16.injectorIndex = t.length, Os(r.data, e16), Os(t, null), Os(r.blueprint, null));
  let o = wc(e16, t), i = e16.injectorIndex;
  if (hf(o)) {
    let s = Fo(o), a = Po(o, t), c = a[_].data;
    for (let u = 0; u < 8; u++) t[i + u] = a[s + u] | c[s + u];
  }
  return t[i + 8] = o, i;
}
function Os(e16, t) {
  e16.push(0, 0, 0, 0, 0, 0, 0, 0, t);
}
function mf(e16, t) {
  return e16.injectorIndex === -1 || e16.parent && e16.parent.injectorIndex === e16.injectorIndex || t[e16.injectorIndex + 8] === null ? -1 : e16.injectorIndex;
}
function wc(e16, t) {
  if (e16.parent && e16.parent.injectorIndex !== -1) return e16.parent.injectorIndex;
  let n = 0, r = null, o = t;
  for (; o !== null; ) {
    if (r = If(o), r === null) return vn;
    if (n++, o = o[On], r.injectorIndex !== -1) return r.injectorIndex | n << 16;
  }
  return vn;
}
function na(e16, t, n) {
  By(e16, t, n);
}
function $y(e16, t) {
  if (t === "class") return e16.classes;
  if (t === "style") return e16.styles;
  let n = e16.attrs;
  if (n) {
    let r = n.length, o = 0;
    for (; o < r; ) {
      let i = n[o];
      if (xd(i)) break;
      if (i === 0) o = o + 2;
      else if (typeof i == "number") for (o++; o < r && typeof n[o] == "string"; ) o++;
      else {
        if (i === t) return n[o + 1];
        o = o + 2;
      }
    }
  }
  return null;
}
function yf(e16, t, n) {
  if (n & O.Optional || e16 !== void 0) return e16;
  rc(t, "NodeInjector");
}
function vf(e16, t, n, r) {
  if (n & O.Optional && r === void 0 && (r = null), !(n & (O.Self | O.Host))) {
    let o = e16[In], i = me(void 0);
    try {
      return o ? o.get(t, r, n & O.Optional) : wd(t, r, n & O.Optional);
    } finally {
      me(i);
    }
  }
  return yf(r, t, n);
}
function Df(e16, t, n, r = O.Default, o) {
  if (e16 !== null) {
    if (t[b] & 2048 && !(r & O.Self)) {
      let s = Gy(e16, t, n, r, Ge);
      if (s !== Ge) return s;
    }
    let i = wf(e16, t, n, r, Ge);
    if (i !== Ge) return i;
  }
  return vf(t, n, r, o);
}
function wf(e16, t, n, r, o) {
  let i = Hy(n);
  if (typeof i == "function") {
    if (!sf(t, e16, r)) return r & O.Host ? yf(o, n, r) : vf(t, n, r, o);
    try {
      let s;
      if (s = i(r), s == null && !(r & O.Optional)) rc(n);
      else return s;
    } finally {
      lf();
    }
  } else if (typeof i == "number") {
    let s = null, a = mf(e16, t), c = vn, u = r & O.Host ? t[ve][ye] : null;
    for ((a === -1 || r & O.SkipSelf) && (c = a === -1 ? wc(e16, t) : t[a + 8], c === vn || !_l(r, false) ? a = -1 : (s = t[_], a = Fo(c), t = Po(c, t))); a !== -1; ) {
      let l = t[_];
      if (Cl(i, a, l.data)) {
        let d = Uy(a, t, n, s, r, u);
        if (d !== Ge) return d;
      }
      c = t[a + 8], c !== vn && _l(r, t[_].data[a + 8] === u) && Cl(i, a, t) ? (s = l, a = Fo(c), t = Po(c, t)) : a = -1;
    }
  }
  return o;
}
function Uy(e16, t, n, r, o, i) {
  let s = t[_], a = s.data[e16 + 8], c = r == null ? di(a) && ta : r != s && (a.type & 3) !== 0, u = o & O.Host && i === a, l = Co(a, s, n, c, u);
  return l !== null ? Qt(t, s, l, a) : Ge;
}
function Co(e16, t, n, r, o) {
  let i = e16.providerIndexes, s = t.data, a = i & 1048575, c = e16.directiveStart, u = e16.directiveEnd, l = i >> 20, d = r ? a : a + l, h = o ? a + l : u;
  for (let f = d; f < h; f++) {
    let p = s[f];
    if (f < c && n === p || f >= c && p.type === n) return f;
  }
  if (o) {
    let f = s[c];
    if (f && ot(f) && f.type === n) return c;
  }
  return null;
}
function Qt(e16, t, n, r) {
  let o = e16[n], i = t.data;
  if (Fy(o)) {
    let s = o;
    s.resolving && vm(ym(i[n]));
    let a = ko(s.canSeeViewProviders);
    s.resolving = true;
    let c, u = s.injectImpl ? me(s.injectImpl) : null, l = sf(e16, r, O.Default);
    try {
      o = e16[n] = s.factory(void 0, i, e16, r), t.firstCreatePass && n >= r.directiveStart && Oy(n, i[n], t);
    } finally {
      u !== null && me(u), ko(a), s.resolving = false, lf();
    }
  }
  return o;
}
function Hy(e16) {
  if (typeof e16 == "string") return e16.charCodeAt(0) || 0;
  let t = e16.hasOwnProperty(Xn) ? e16[Xn] : void 0;
  return typeof t == "number" ? t >= 0 ? t & pf : zy : t;
}
function Cl(e16, t, n) {
  let r = 1 << e16;
  return !!(n[t + (e16 >> gf)] & r);
}
function _l(e16, t) {
  return !(e16 & O.Self) && !(e16 & O.Host && t);
}
var Ht = class {
  constructor(t, n) {
    this._tNode = t, this._lView = n;
  }
  get(t, n, r) {
    return Df(this._tNode, this._lView, t, ci(r), n);
  }
};
function zy() {
  return new Ht(te(), y());
}
function BO(e16) {
  return ur(() => {
    let t = e16.prototype.constructor, n = t[Mo] || ra(t), r = Object.prototype, o = Object.getPrototypeOf(e16.prototype).constructor;
    for (; o && o !== r; ) {
      let i = o[Mo] || ra(o);
      if (i && i !== n) return i;
      o = Object.getPrototypeOf(o);
    }
    return (i) => new i();
  });
}
function ra(e16) {
  return gd(e16) ? () => {
    let t = ra(oe(e16));
    return t && t();
  } : zt(e16);
}
function Gy(e16, t, n, r, o) {
  let i = e16, s = t;
  for (; i !== null && s !== null && s[b] & 2048 && !(s[b] & 512); ) {
    let a = wf(i, s, n, r | O.Self, Ge);
    if (a !== Ge) return a;
    let c = i.parent;
    if (!c) {
      let u = s[Hd];
      if (u) {
        let l = u.get(n, Ge, r);
        if (l !== Ge) return l;
      }
      c = If(s), s = s[On];
    }
    i = c;
  }
  return o;
}
function If(e16) {
  let t = e16[_], n = t.type;
  return n === 2 ? t.declTNode : n === 1 ? e16[ye] : null;
}
function Wy(e16) {
  return $y(te(), e16);
}
function Ml(e16, t = null, n = null, r) {
  let o = Ef(e16, t, n, r);
  return o.resolveInjectorInitializers(), o;
}
function Ef(e16, t = null, n = null, r, o = /* @__PURE__ */ new Set()) {
  let i = [n || fe, Qm(e16)];
  return r = r || (typeof e16 == "object" ? void 0 : he(e16)), new or(i, t || ui(), r || null, o);
}
var ke = class e3 {
  static {
    this.THROW_IF_NOT_FOUND = tr;
  }
  static {
    this.NULL = new No();
  }
  static create(t, n) {
    if (Array.isArray(t)) return Ml({ name: "" }, n, t, "");
    {
      let r = t.name ?? "";
      return Ml({ name: r }, t.parent, t.providers, r);
    }
  }
  static {
    this.\u0275prov = R({ token: e3, providedIn: "any", factory: () => L(_d) });
  }
  static {
    this.__NG_ELEMENT_ID__ = -1;
  }
};
var qy = new M("");
qy.__NG_ELEMENT_ID__ = (e16) => {
  let t = te();
  if (t === null) throw new C(204, false);
  if (t.type & 2) return t.value;
  if (e16 & O.Optional) return null;
  throw new C(204, false);
};
var Zy = "ngOriginalError";
function Rs(e16) {
  return e16[Zy];
}
var bf = true, hr = (() => {
  class e16 {
    static {
      this.__NG_ELEMENT_ID__ = Yy;
    }
    static {
      this.__NG_ENV_ID__ = (n) => n;
    }
  }
  return e16;
})(), oa = class extends hr {
  constructor(t) {
    super(), this._lView = t;
  }
  onDestroy(t) {
    return Kd(this._lView, t), () => yy(this._lView, t);
  }
};
function Yy() {
  return new oa(y());
}
var At = (() => {
  class e16 {
    constructor() {
      this.taskId = 0, this.pendingTasks = /* @__PURE__ */ new Set(), this.hasPendingTasks = new jn(false);
    }
    get _hasPendingTasks() {
      return this.hasPendingTasks.value;
    }
    add() {
      this._hasPendingTasks || this.hasPendingTasks.next(true);
      let n = this.taskId++;
      return this.pendingTasks.add(n), n;
    }
    remove(n) {
      this.pendingTasks.delete(n), this.pendingTasks.size === 0 && this._hasPendingTasks && this.hasPendingTasks.next(false);
    }
    ngOnDestroy() {
      this.pendingTasks.clear(), this._hasPendingTasks && this.hasPendingTasks.next(false);
    }
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: () => new e16() });
    }
  }
  return e16;
})();
var ia = class extends Ce {
  constructor(t = false) {
    super(), this.destroyRef = void 0, this.pendingTasks = void 0, this.__isAsync = t, Ud() && (this.destroyRef = D(hr, { optional: true }) ?? void 0, this.pendingTasks = D(At, { optional: true }) ?? void 0);
  }
  emit(t) {
    let n = N(null);
    try {
      super.next(t);
    } finally {
      N(n);
    }
  }
  subscribe(t, n, r) {
    let o = t, i = n || (() => null), s = r;
    if (t && typeof t == "object") {
      let c = t;
      o = c.next?.bind(c), i = c.error?.bind(c), s = c.complete?.bind(c);
    }
    this.__isAsync && (i = this.wrapInTimeout(i), o && (o = this.wrapInTimeout(o)), s && (s = this.wrapInTimeout(s)));
    let a = super.subscribe({ next: o, error: i, complete: s });
    return t instanceof z && t.add(a), a;
  }
  wrapInTimeout(t) {
    return (n) => {
      let r = this.pendingTasks?.add();
      setTimeout(() => {
        t(n), r !== void 0 && this.pendingTasks?.remove(r);
      });
    };
  }
}, Fe = ia;
function jo(...e16) {
}
function Cf(e16) {
  let t, n;
  function r() {
    e16 = jo;
    try {
      n !== void 0 && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(n), t !== void 0 && clearTimeout(t);
    } catch {
    }
  }
  return t = setTimeout(() => {
    e16(), r();
  }), typeof requestAnimationFrame == "function" && (n = requestAnimationFrame(() => {
    e16(), r();
  })), () => r();
}
function Tl(e16) {
  return queueMicrotask(() => e16()), () => {
    e16 = jo;
  };
}
var Ic = "isAngularZone", Vo = Ic + "_ID", Qy = 0, ee = class e4 {
  constructor(t) {
    this.hasPendingMacrotasks = false, this.hasPendingMicrotasks = false, this.isStable = true, this.onUnstable = new Fe(false), this.onMicrotaskEmpty = new Fe(false), this.onStable = new Fe(false), this.onError = new Fe(false);
    let { enableLongStackTrace: n = false, shouldCoalesceEventChangeDetection: r = false, shouldCoalesceRunChangeDetection: o = false, scheduleInRootZone: i = bf } = t;
    if (typeof Zone > "u") throw new C(908, false);
    Zone.assertZonePatched();
    let s = this;
    s._nesting = 0, s._outer = s._inner = Zone.current, Zone.TaskTrackingZoneSpec && (s._inner = s._inner.fork(new Zone.TaskTrackingZoneSpec())), n && Zone.longStackTraceZoneSpec && (s._inner = s._inner.fork(Zone.longStackTraceZoneSpec)), s.shouldCoalesceEventChangeDetection = !o && r, s.shouldCoalesceRunChangeDetection = o, s.callbackScheduled = false, s.scheduleInRootZone = i, Xy(s);
  }
  static isInAngularZone() {
    return typeof Zone < "u" && Zone.current.get(Ic) === true;
  }
  static assertInAngularZone() {
    if (!e4.isInAngularZone()) throw new C(909, false);
  }
  static assertNotInAngularZone() {
    if (e4.isInAngularZone()) throw new C(909, false);
  }
  run(t, n, r) {
    return this._inner.run(t, n, r);
  }
  runTask(t, n, r, o) {
    let i = this._inner, s = i.scheduleEventTask("NgZoneEvent: " + o, t, Jy, jo, jo);
    try {
      return i.runTask(s, n, r);
    } finally {
      i.cancelTask(s);
    }
  }
  runGuarded(t, n, r) {
    return this._inner.runGuarded(t, n, r);
  }
  runOutsideAngular(t) {
    return this._outer.run(t);
  }
}, Jy = {};
function Ec(e16) {
  if (e16._nesting == 0 && !e16.hasPendingMicrotasks && !e16.isStable) try {
    e16._nesting++, e16.onMicrotaskEmpty.emit(null);
  } finally {
    if (e16._nesting--, !e16.hasPendingMicrotasks) try {
      e16.runOutsideAngular(() => e16.onStable.emit(null));
    } finally {
      e16.isStable = true;
    }
  }
}
function Ky(e16) {
  if (e16.isCheckStableRunning || e16.callbackScheduled) return;
  e16.callbackScheduled = true;
  function t() {
    Cf(() => {
      e16.callbackScheduled = false, sa(e16), e16.isCheckStableRunning = true, Ec(e16), e16.isCheckStableRunning = false;
    });
  }
  e16.scheduleInRootZone ? Zone.root.run(() => {
    t();
  }) : e16._outer.run(() => {
    t();
  }), sa(e16);
}
function Xy(e16) {
  let t = () => {
    Ky(e16);
  }, n = Qy++;
  e16._inner = e16._inner.fork({ name: "angular", properties: { [Ic]: true, [Vo]: n, [Vo + n]: true }, onInvokeTask: (r, o, i, s, a, c) => {
    if (ev(c)) return r.invokeTask(i, s, a, c);
    try {
      return xl(e16), r.invokeTask(i, s, a, c);
    } finally {
      (e16.shouldCoalesceEventChangeDetection && s.type === "eventTask" || e16.shouldCoalesceRunChangeDetection) && t(), Sl(e16);
    }
  }, onInvoke: (r, o, i, s, a, c, u) => {
    try {
      return xl(e16), r.invoke(i, s, a, c, u);
    } finally {
      e16.shouldCoalesceRunChangeDetection && !e16.callbackScheduled && !tv(c) && t(), Sl(e16);
    }
  }, onHasTask: (r, o, i, s) => {
    r.hasTask(i, s), o === i && (s.change == "microTask" ? (e16._hasPendingMicrotasks = s.microTask, sa(e16), Ec(e16)) : s.change == "macroTask" && (e16.hasPendingMacrotasks = s.macroTask));
  }, onHandleError: (r, o, i, s) => (r.handleError(i, s), e16.runOutsideAngular(() => e16.onError.emit(s)), false) });
}
function sa(e16) {
  e16._hasPendingMicrotasks || (e16.shouldCoalesceEventChangeDetection || e16.shouldCoalesceRunChangeDetection) && e16.callbackScheduled === true ? e16.hasPendingMicrotasks = true : e16.hasPendingMicrotasks = false;
}
function xl(e16) {
  e16._nesting++, e16.isStable && (e16.isStable = false, e16.onUnstable.emit(null));
}
function Sl(e16) {
  e16._nesting--, Ec(e16);
}
var Bo = class {
  constructor() {
    this.hasPendingMicrotasks = false, this.hasPendingMacrotasks = false, this.isStable = true, this.onUnstable = new Fe(), this.onMicrotaskEmpty = new Fe(), this.onStable = new Fe(), this.onError = new Fe();
  }
  run(t, n, r) {
    return t.apply(n, r);
  }
  runGuarded(t, n, r) {
    return t.apply(n, r);
  }
  runOutsideAngular(t) {
    return t();
  }
  runTask(t, n, r, o) {
    return t.apply(n, r);
  }
};
function ev(e16) {
  return _f(e16, "__ignore_ng_zone__");
}
function tv(e16) {
  return _f(e16, "__scheduler_tick__");
}
function _f(e16, t) {
  return !Array.isArray(e16) || e16.length !== 1 ? false : e16[0]?.data?.[t] === true;
}
function nv(e16 = "zone.js", t) {
  return e16 === "noop" ? new Bo() : e16 === "zone.js" ? new ee(t) : e16;
}
var _t = class {
  constructor() {
    this._console = console;
  }
  handleError(t) {
    let n = this._findOriginalError(t);
    this._console.error("ERROR", t), n && this._console.error("ORIGINAL ERROR", n);
  }
  _findOriginalError(t) {
    let n = t && Rs(t);
    for (; n && Rs(n); ) n = Rs(n);
    return n || null;
  }
}, rv = new M("", { providedIn: "root", factory: () => {
  let e16 = D(ee), t = D(_t);
  return (n) => e16.runOutsideAngular(() => t.handleError(n));
} }), $o = class {
  constructor() {
    this.destroyed = false, this.listeners = null, this.errorHandler = D(_t, { optional: true }), this.destroyRef = D(hr), this.destroyRef.onDestroy(() => {
      this.destroyed = true, this.listeners = null;
    });
  }
  subscribe(t) {
    if (this.destroyed) throw new C(953, false);
    return (this.listeners ??= []).push(t), { unsubscribe: () => {
      let n = this.listeners?.indexOf(t);
      n !== void 0 && n !== -1 && this.listeners?.splice(n, 1);
    } };
  }
  emit(t) {
    if (this.destroyed) throw new C(953, false);
    if (this.listeners === null) return;
    let n = N(null);
    try {
      for (let r of this.listeners) try {
        r(t);
      } catch (o) {
        this.errorHandler?.handleError(o);
      }
    } finally {
      N(n);
    }
  }
};
function $O(e16) {
  return new $o();
}
function Nl(e16, t) {
  return fd(e16, t);
}
function ov(e16) {
  return fd(si, e16);
}
var UO = (Nl.required = ov, Nl);
function iv() {
  return Fn(te(), y());
}
function Fn(e16, t) {
  return new Ot(xe(e16, t));
}
var Ot = (() => {
  class e16 {
    constructor(n) {
      this.nativeElement = n;
    }
    static {
      this.__NG_ELEMENT_ID__ = iv;
    }
  }
  return e16;
})();
function Mf(e16) {
  return e16 instanceof Ot ? e16.nativeElement : e16;
}
function sv() {
  return this._results[Symbol.iterator]();
}
var aa = class e5 {
  get changes() {
    return this._changes ??= new Fe();
  }
  constructor(t = false) {
    this._emitDistinctChangesOnly = t, this.dirty = true, this._onDirty = void 0, this._results = [], this._changesDetected = false, this._changes = void 0, this.length = 0, this.first = void 0, this.last = void 0;
    let n = e5.prototype;
    n[Symbol.iterator] || (n[Symbol.iterator] = sv);
  }
  get(t) {
    return this._results[t];
  }
  map(t) {
    return this._results.map(t);
  }
  filter(t) {
    return this._results.filter(t);
  }
  find(t) {
    return this._results.find(t);
  }
  reduce(t, n) {
    return this._results.reduce(t, n);
  }
  forEach(t) {
    this._results.forEach(t);
  }
  some(t) {
    return this._results.some(t);
  }
  toArray() {
    return this._results.slice();
  }
  toString() {
    return this._results.toString();
  }
  reset(t, n) {
    this.dirty = false;
    let r = Sm(t);
    (this._changesDetected = !xm(this._results, r, n)) && (this._results = r, this.length = r.length, this.last = r[this.length - 1], this.first = r[0]);
  }
  notifyOnChanges() {
    this._changes !== void 0 && (this._changesDetected || !this._emitDistinctChangesOnly) && this._changes.emit(this);
  }
  onDirty(t) {
    this._onDirty = t;
  }
  setDirty() {
    this.dirty = true, this._onDirty?.();
  }
  destroy() {
    this._changes !== void 0 && (this._changes.complete(), this._changes.unsubscribe());
  }
};
function Tf(e16) {
  return (e16.flags & 128) === 128;
}
var xf = /* @__PURE__ */ new Map(), av = 0;
function cv() {
  return av++;
}
function uv(e16) {
  xf.set(e16[li], e16);
}
function ca(e16) {
  xf.delete(e16[li]);
}
var Al = "__ngContext__";
function Mt(e16, t) {
  Et(t) ? (e16[Al] = t[li], uv(t)) : e16[Al] = t;
}
function Sf(e16) {
  return Af(e16[ir]);
}
function Nf(e16) {
  return Af(e16[Pe]);
}
function Af(e16) {
  for (; e16 !== null && !ct(e16); ) e16 = e16[Pe];
  return e16;
}
var ua;
function HO(e16) {
  ua = e16;
}
function Of() {
  if (ua !== void 0) return ua;
  if (typeof document < "u") return document;
  throw new C(210, false);
}
var zO = new M("", { providedIn: "root", factory: () => lv }), lv = "ng", dv = new M(""), pr = new M("", { providedIn: "platform", factory: () => "unknown" });
var GO = new M(""), WO = new M("", { providedIn: "root", factory: () => Of().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce") || null });
var fv = "h", hv = "b";
var pv = () => null;
function bc(e16, t, n = false) {
  return pv(e16, t, n);
}
var Rf = false, gv = new M("", { providedIn: "root", factory: () => Rf });
var ho;
function mv() {
  if (ho === void 0 && (ho = null, et.trustedTypes)) try {
    ho = et.trustedTypes.createPolicy("angular", { createHTML: (e16) => e16, createScript: (e16) => e16, createScriptURL: (e16) => e16 });
  } catch {
  }
  return ho;
}
function Ii(e16) {
  return mv()?.createHTML(e16) || e16;
}
var po;
function Ff() {
  if (po === void 0 && (po = null, et.trustedTypes)) try {
    po = et.trustedTypes.createPolicy("angular#unsafe-bypass", { createHTML: (e16) => e16, createScript: (e16) => e16, createScriptURL: (e16) => e16 });
  } catch {
  }
  return po;
}
function Ol(e16) {
  return Ff()?.createHTML(e16) || e16;
}
function Rl(e16) {
  return Ff()?.createScriptURL(e16) || e16;
}
var it = class {
  constructor(t) {
    this.changingThisBreaksApplicationSecurity = t;
  }
  toString() {
    return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${ld})`;
  }
}, la = class extends it {
  getTypeName() {
    return "HTML";
  }
}, da = class extends it {
  getTypeName() {
    return "Style";
  }
}, fa = class extends it {
  getTypeName() {
    return "Script";
  }
}, ha = class extends it {
  getTypeName() {
    return "URL";
  }
}, pa = class extends it {
  getTypeName() {
    return "ResourceURL";
  }
};
function tn(e16) {
  return e16 instanceof it ? e16.changingThisBreaksApplicationSecurity : e16;
}
function Cc(e16, t) {
  let n = yv(e16);
  if (n != null && n !== t) {
    if (n === "ResourceURL" && t === "URL") return true;
    throw new Error(`Required a safe ${t}, got a ${n} (see ${ld})`);
  }
  return n === t;
}
function yv(e16) {
  return e16 instanceof it && e16.getTypeName() || null;
}
function qO(e16) {
  return new la(e16);
}
function ZO(e16) {
  return new da(e16);
}
function YO(e16) {
  return new fa(e16);
}
function QO(e16) {
  return new ha(e16);
}
function JO(e16) {
  return new pa(e16);
}
function vv(e16) {
  let t = new ma(e16);
  return Dv() ? new ga(t) : t;
}
var ga = class {
  constructor(t) {
    this.inertDocumentHelper = t;
  }
  getInertBodyElement(t) {
    t = "<body><remove></remove>" + t;
    try {
      let n = new window.DOMParser().parseFromString(Ii(t), "text/html").body;
      return n === null ? this.inertDocumentHelper.getInertBodyElement(t) : (n.firstChild?.remove(), n);
    } catch {
      return null;
    }
  }
}, ma = class {
  constructor(t) {
    this.defaultDoc = t, this.inertDocument = this.defaultDoc.implementation.createHTMLDocument("sanitization-inert");
  }
  getInertBodyElement(t) {
    let n = this.inertDocument.createElement("template");
    return n.innerHTML = Ii(t), n;
  }
};
function Dv() {
  try {
    return !!new window.DOMParser().parseFromString(Ii(""), "text/html");
  } catch {
    return false;
  }
}
var wv = /^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;
function Pf(e16) {
  return e16 = String(e16), e16.match(wv) ? e16 : "unsafe:" + e16;
}
function ut(e16) {
  let t = {};
  for (let n of e16.split(",")) t[n] = true;
  return t;
}
function gr(...e16) {
  let t = {};
  for (let n of e16) for (let r in n) n.hasOwnProperty(r) && (t[r] = true);
  return t;
}
var kf = ut("area,br,col,hr,img,wbr"), Lf = ut("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"), jf = ut("rp,rt"), Iv = gr(jf, Lf), Ev = gr(Lf, ut("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")), bv = gr(jf, ut("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")), Fl = gr(kf, Ev, bv, Iv), Vf = ut("background,cite,href,itemtype,longdesc,poster,src,xlink:href"), Cv = ut("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"), _v = ut("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"), Mv = gr(Vf, Cv, _v), Tv = ut("script,style,template"), ya = class {
  constructor() {
    this.sanitizedSomething = false, this.buf = [];
  }
  sanitizeChildren(t) {
    let n = t.firstChild, r = true, o = [];
    for (; n; ) {
      if (n.nodeType === Node.ELEMENT_NODE ? r = this.startElement(n) : n.nodeType === Node.TEXT_NODE ? this.chars(n.nodeValue) : this.sanitizedSomething = true, r && n.firstChild) {
        o.push(n), n = Nv(n);
        continue;
      }
      for (; n; ) {
        n.nodeType === Node.ELEMENT_NODE && this.endElement(n);
        let i = Sv(n);
        if (i) {
          n = i;
          break;
        }
        n = o.pop();
      }
    }
    return this.buf.join("");
  }
  startElement(t) {
    let n = Pl(t).toLowerCase();
    if (!Fl.hasOwnProperty(n)) return this.sanitizedSomething = true, !Tv.hasOwnProperty(n);
    this.buf.push("<"), this.buf.push(n);
    let r = t.attributes;
    for (let o = 0; o < r.length; o++) {
      let i = r.item(o), s = i.name, a = s.toLowerCase();
      if (!Mv.hasOwnProperty(a)) {
        this.sanitizedSomething = true;
        continue;
      }
      let c = i.value;
      Vf[a] && (c = Pf(c)), this.buf.push(" ", s, '="', kl(c), '"');
    }
    return this.buf.push(">"), true;
  }
  endElement(t) {
    let n = Pl(t).toLowerCase();
    Fl.hasOwnProperty(n) && !kf.hasOwnProperty(n) && (this.buf.push("</"), this.buf.push(n), this.buf.push(">"));
  }
  chars(t) {
    this.buf.push(kl(t));
  }
};
function xv(e16, t) {
  return (e16.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY) !== Node.DOCUMENT_POSITION_CONTAINED_BY;
}
function Sv(e16) {
  let t = e16.nextSibling;
  if (t && e16 !== t.previousSibling) throw Bf(t);
  return t;
}
function Nv(e16) {
  let t = e16.firstChild;
  if (t && xv(e16, t)) throw Bf(t);
  return t;
}
function Pl(e16) {
  let t = e16.nodeName;
  return typeof t == "string" ? t : "FORM";
}
function Bf(e16) {
  return new Error(`Failed to sanitize html because the element is clobbered: ${e16.outerHTML}`);
}
var Av = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, Ov = /([^\#-~ |!])/g;
function kl(e16) {
  return e16.replace(/&/g, "&amp;").replace(Av, function(t) {
    let n = t.charCodeAt(0), r = t.charCodeAt(1);
    return "&#" + ((n - 55296) * 1024 + (r - 56320) + 65536) + ";";
  }).replace(Ov, function(t) {
    return "&#" + t.charCodeAt(0) + ";";
  }).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var go;
function Rv(e16, t) {
  let n = null;
  try {
    go = go || vv(e16);
    let r = t ? String(t) : "";
    n = go.getInertBodyElement(r);
    let o = 5, i = r;
    do {
      if (o === 0) throw new Error("Failed to sanitize html because the input is unstable");
      o--, r = i, i = n.innerHTML, n = go.getInertBodyElement(r);
    } while (r !== i);
    let a = new ya().sanitizeChildren(Ll(n) || n);
    return Ii(a);
  } finally {
    if (n) {
      let r = Ll(n) || n;
      for (; r.firstChild; ) r.firstChild.remove();
    }
  }
}
function Ll(e16) {
  return "content" in e16 && Fv(e16) ? e16.content : null;
}
function Fv(e16) {
  return e16.nodeType === Node.ELEMENT_NODE && e16.nodeName === "TEMPLATE";
}
var Ei = (function(e16) {
  return e16[e16.NONE = 0] = "NONE", e16[e16.HTML = 1] = "HTML", e16[e16.STYLE = 2] = "STYLE", e16[e16.SCRIPT = 3] = "SCRIPT", e16[e16.URL = 4] = "URL", e16[e16.RESOURCE_URL = 5] = "RESOURCE_URL", e16;
})(Ei || {});
function KO(e16) {
  let t = _c();
  return t ? Ol(t.sanitize(Ei.HTML, e16) || "") : Cc(e16, "HTML") ? Ol(tn(e16)) : Rv(Of(), q(e16));
}
function Pv(e16) {
  let t = _c();
  return t ? t.sanitize(Ei.URL, e16) || "" : Cc(e16, "URL") ? tn(e16) : Pf(q(e16));
}
function kv(e16) {
  let t = _c();
  if (t) return Rl(t.sanitize(Ei.RESOURCE_URL, e16) || "");
  if (Cc(e16, "ResourceURL")) return Rl(tn(e16));
  throw new C(904, false);
}
function Lv(e16, t) {
  return t === "src" && (e16 === "embed" || e16 === "frame" || e16 === "iframe" || e16 === "media" || e16 === "script") || t === "href" && (e16 === "base" || e16 === "link") ? kv : Pv;
}
function XO(e16, t, n) {
  return Lv(t, n)(e16);
}
function _c() {
  let e16 = y();
  return e16 && e16[qe].sanitizer;
}
var jv = /^>|^->|<!--|-->|--!>|<!-$/g, Vv = /(<|>)/g, Bv = "\u200B$1\u200B";
function $v(e16) {
  return e16.replace(jv, (t) => t.replace(Vv, Bv));
}
function eR(e16) {
  return e16.ownerDocument.defaultView;
}
function tR(e16) {
  return e16.ownerDocument;
}
function $f(e16) {
  return e16 instanceof Function ? e16() : e16;
}
function Uf(e16) {
  return (e16 ?? D(ke)).get(pr) === "browser";
}
var sr = (function(e16) {
  return e16[e16.Important = 1] = "Important", e16[e16.DashCase = 2] = "DashCase", e16;
})(sr || {}), Uv;
function Mc(e16, t) {
  return Uv(e16, t);
}
function gn(e16, t, n, r, o) {
  if (r != null) {
    let i, s = false;
    ct(r) ? i = r : Et(r) && (s = true, r = r[Ye]);
    let a = Ze(r);
    e16 === 0 && n !== null ? o == null ? qf(t, n, a) : Uo(t, n, a, o || null, true) : e16 === 1 && n !== null ? Uo(t, n, a, o || null, true) : e16 === 2 ? nD(t, a, s) : e16 === 3 && t.destroyNode(a), i != null && oD(t, e16, i, n, o);
  }
}
function Hv(e16, t) {
  return e16.createText(t);
}
function zv(e16, t, n) {
  e16.setValue(t, n);
}
function Gv(e16, t) {
  return e16.createComment($v(t));
}
function Hf(e16, t, n) {
  return e16.createElement(t, n);
}
function Wv(e16, t) {
  zf(e16, t), t[Ye] = null, t[ye] = null;
}
function qv(e16, t, n, r, o, i) {
  r[Ye] = o, r[ye] = t, _i(e16, r, n, 1, o, i);
}
function zf(e16, t) {
  t[qe].changeDetectionScheduler?.notify(9), _i(e16, t, t[U], 2, null, null);
}
function Zv(e16) {
  let t = e16[ir];
  if (!t) return Fs(e16[_], e16);
  for (; t; ) {
    let n = null;
    if (Et(t)) n = t[ir];
    else {
      let r = t[ce];
      r && (n = r);
    }
    if (!n) {
      for (; t && !t[Pe] && t !== e16; ) Et(t) && Fs(t[_], t), t = t[ue];
      t === null && (t = e16), Et(t) && Fs(t[_], t), n = t && t[Pe];
    }
    t = n;
  }
}
function Yv(e16, t, n, r) {
  let o = ce + r, i = n.length;
  r > 0 && (n[o - 1][Pe] = t), r < i - ce ? (t[Pe] = n[o], Cd(n, ce + r, t)) : (n.push(t), t[Pe] = null), t[ue] = n;
  let s = t[Gt];
  s !== null && n !== s && Gf(s, t);
  let a = t[rt];
  a !== null && a.insertView(e16), Ks(t), t[b] |= 128;
}
function Gf(e16, t) {
  let n = e16[En], r = t[ue];
  if (Et(r)) e16[b] |= Ro.HasTransplantedViews;
  else {
    let o = r[ue][ve];
    t[ve] !== o && (e16[b] |= Ro.HasTransplantedViews);
  }
  n === null ? e16[En] = [t] : n.push(t);
}
function Tc(e16, t) {
  let n = e16[En], r = n.indexOf(t);
  n.splice(r, 1);
}
function ar(e16, t) {
  if (e16.length <= ce) return;
  let n = ce + t, r = e16[n];
  if (r) {
    let o = r[Gt];
    o !== null && o !== e16 && Tc(o, r), t > 0 && (e16[n - 1][Pe] = r[Pe]);
    let i = xo(e16, ce + t);
    Wv(r[_], r);
    let s = i[rt];
    s !== null && s.detachView(i[_]), r[ue] = null, r[Pe] = null, r[b] &= -129;
  }
  return r;
}
function bi(e16, t) {
  if (!(t[b] & 256)) {
    let n = t[U];
    n.destroyNode && _i(e16, t, n, 3, null, null), Zv(t);
  }
}
function Fs(e16, t) {
  if (t[b] & 256) return;
  let n = N(null);
  try {
    t[b] &= -129, t[b] |= 256, t[Te] && co(t[Te]), Jv(e16, t), Qv(e16, t), t[_].type === 1 && t[U].destroy();
    let r = t[Gt];
    if (r !== null && ct(t[ue])) {
      r !== t[ue] && Tc(r, t);
      let o = t[rt];
      o !== null && o.detachView(e16);
    }
    ca(t);
  } finally {
    N(n);
  }
}
function Qv(e16, t) {
  let n = e16.cleanup, r = t[Ao];
  if (n !== null) for (let i = 0; i < n.length - 1; i += 2) if (typeof n[i] == "string") {
    let s = n[i + 3];
    s >= 0 ? r[s]() : r[-s].unsubscribe(), i += 2;
  } else {
    let s = r[n[i + 1]];
    n[i].call(s);
  }
  r !== null && (t[Ao] = null);
  let o = t[It];
  if (o !== null) {
    t[It] = null;
    for (let i = 0; i < o.length; i++) {
      let s = o[i];
      s();
    }
  }
}
function Jv(e16, t) {
  let n;
  if (e16 != null && (n = e16.destroyHooks) != null) for (let r = 0; r < n.length; r += 2) {
    let o = t[n[r]];
    if (!(o instanceof Yt)) {
      let i = n[r + 1];
      if (Array.isArray(i)) for (let s = 0; s < i.length; s += 2) {
        let a = o[i[s]], c = i[s + 1];
        ze(4, a, c);
        try {
          c.call(a);
        } finally {
          ze(5, a, c);
        }
      }
      else {
        ze(4, o, i);
        try {
          i.call(o);
        } finally {
          ze(5, o, i);
        }
      }
    }
  }
}
function Wf(e16, t, n) {
  return Kv(e16, t.parent, n);
}
function Kv(e16, t, n) {
  let r = t;
  for (; r !== null && r.type & 168; ) t = r, r = t.parent;
  if (r === null) return n[Ye];
  {
    let { componentOffset: o } = r;
    if (o > -1) {
      let { encapsulation: i } = e16.data[r.directiveStart + o];
      if (i === nr.None || i === nr.Emulated) return null;
    }
    return xe(r, n);
  }
}
function Uo(e16, t, n, r, o) {
  e16.insertBefore(t, n, r, o);
}
function qf(e16, t, n) {
  e16.appendChild(t, n);
}
function jl(e16, t, n, r, o) {
  r !== null ? Uo(e16, t, n, r, o) : qf(e16, t, n);
}
function Zf(e16, t) {
  return e16.parentNode(t);
}
function Xv(e16, t) {
  return e16.nextSibling(t);
}
function Yf(e16, t, n) {
  return tD(e16, t, n);
}
function eD(e16, t, n) {
  return e16.type & 40 ? xe(e16, n) : null;
}
var tD = eD, Vl;
function Ci(e16, t, n, r) {
  let o = Wf(e16, r, t), i = t[U], s = r.parent || t[ye], a = Yf(s, r, t);
  if (o != null) if (Array.isArray(n)) for (let c = 0; c < n.length; c++) jl(i, o, n[c], a, false);
  else jl(i, o, n, a, false);
  Vl !== void 0 && Vl(i, r, t, n, o);
}
function Kn(e16, t) {
  if (t !== null) {
    let n = t.type;
    if (n & 3) return xe(t, e16);
    if (n & 4) return va(-1, e16[t.index]);
    if (n & 8) {
      let r = t.child;
      if (r !== null) return Kn(e16, r);
      {
        let o = e16[t.index];
        return ct(o) ? va(-1, o) : Ze(o);
      }
    } else {
      if (n & 128) return Kn(e16, t.next);
      if (n & 32) return Mc(t, e16)() || Ze(e16[t.index]);
      {
        let r = Qf(e16, t);
        if (r !== null) {
          if (Array.isArray(r)) return r[0];
          let o = qt(e16[ve]);
          return Kn(o, r);
        } else return Kn(e16, t.next);
      }
    }
  }
  return null;
}
function Qf(e16, t) {
  if (t !== null) {
    let r = e16[ve][ye], o = t.projection;
    return r.projection[o];
  }
  return null;
}
function va(e16, t) {
  let n = ce + e16 + 1;
  if (n < t.length) {
    let r = t[n], o = r[_].firstChild;
    if (o !== null) return Kn(r, o);
  }
  return t[Wt];
}
function nD(e16, t, n) {
  e16.removeChild(null, t, n);
}
function xc(e16, t, n, r, o, i, s) {
  for (; n != null; ) {
    if (n.type === 128) {
      n = n.next;
      continue;
    }
    let a = r[n.index], c = n.type;
    if (s && t === 0 && (a && Mt(Ze(a), r), n.flags |= 2), (n.flags & 32) !== 32) if (c & 8) xc(e16, t, n.child, r, o, i, false), gn(t, e16, o, a, i);
    else if (c & 32) {
      let u = Mc(n, r), l;
      for (; l = u(); ) gn(t, e16, o, l, i);
      gn(t, e16, o, a, i);
    } else c & 16 ? Jf(e16, t, r, n, o, i) : gn(t, e16, o, a, i);
    n = s ? n.projectionNext : n.next;
  }
}
function _i(e16, t, n, r, o, i) {
  xc(n, r, e16.firstChild, t, o, i, false);
}
function rD(e16, t, n) {
  let r = t[U], o = Wf(e16, n, t), i = n.parent || t[ye], s = Yf(i, n, t);
  Jf(r, 0, t, n, o, s);
}
function Jf(e16, t, n, r, o, i) {
  let s = n[ve], c = s[ye].projection[r.projection];
  if (Array.isArray(c)) for (let u = 0; u < c.length; u++) {
    let l = c[u];
    gn(t, e16, o, l, i);
  }
  else {
    let u = c, l = s[ue];
    Tf(r) && (u.flags |= 128), xc(e16, t, u, l, o, i, true);
  }
}
function oD(e16, t, n, r, o) {
  let i = n[Wt], s = Ze(n);
  i !== s && gn(t, e16, r, i, o);
  for (let a = ce; a < n.length; a++) {
    let c = n[a];
    _i(c[_], c, e16, t, r, i);
  }
}
function iD(e16, t, n, r, o) {
  if (t) o ? e16.addClass(n, r) : e16.removeClass(n, r);
  else {
    let i = r.indexOf("-") === -1 ? void 0 : sr.DashCase;
    o == null ? e16.removeStyle(n, r, i) : (typeof o == "string" && o.endsWith("!important") && (o = o.slice(0, -10), i |= sr.Important), e16.setStyle(n, r, o, i));
  }
}
function sD(e16, t, n) {
  e16.setAttribute(t, "style", n);
}
function Kf(e16, t, n) {
  n === "" ? e16.removeAttribute(t, "class") : e16.setAttribute(t, "class", n);
}
function Xf(e16, t, n) {
  let { mergedAttrs: r, classes: o, styles: i } = n;
  r !== null && Ws(e16, t, r), o !== null && Kf(e16, t, o), i !== null && sD(e16, t, i);
}
var Z = {};
function nR(e16 = 1) {
  eh(j(), y(), De() + e16, false);
}
function eh(e16, t, n, r) {
  if (!r) if ((t[b] & 3) === 3) {
    let i = e16.preOrderCheckHooks;
    i !== null && Eo(t, i, n);
  } else {
    let i = e16.preOrderHooks;
    i !== null && bo(t, i, 0, n);
  }
  Zt(n);
}
function B(e16, t = O.Default) {
  let n = y();
  if (n === null) return L(e16, t);
  let r = te();
  return Df(r, n, oe(e16), t);
}
function rR() {
  let e16 = "invalid";
  throw new Error(e16);
}
function th(e16, t, n, r, o, i) {
  let s = N(null);
  try {
    let a = null;
    o & bt.SignalBased && (a = t[r][ge]), a !== null && a.transformFn !== void 0 && (i = a.transformFn(i)), o & bt.HasDecoratorInputTransform && (i = e16.inputTransforms[r].call(t, i)), e16.setInput !== null ? e16.setInput(t, a, i, n, r) : zd(t, a, r, i);
  } finally {
    N(s);
  }
}
function aD(e16, t) {
  let n = e16.hostBindingOpCodes;
  if (n !== null) try {
    for (let r = 0; r < n.length; r++) {
      let o = n[r];
      if (o < 0) Zt(~o);
      else {
        let i = o, s = n[++r], a = n[++r];
        My(s, i);
        let c = t[i];
        a(2, c);
      }
    }
  } finally {
    Zt(-1);
  }
}
function Mi(e16, t, n, r, o, i, s, a, c, u, l) {
  let d = t.blueprint.slice();
  return d[Ye] = o, d[b] = r | 4 | 128 | 8 | 64, (u !== null || e16 && e16[b] & 2048) && (d[b] |= 2048), Qd(d), d[ue] = d[On] = e16, d[ae] = n, d[qe] = s || e16 && e16[qe], d[U] = a || e16 && e16[U], d[In] = c || e16 && e16[In] || null, d[ye] = i, d[li] = cv(), d[wn] = l, d[Hd] = u, d[ve] = t.type == 2 ? e16[ve] : d, d;
}
function nn(e16, t, n, r, o) {
  let i = e16.data[t];
  if (i === null) i = cD(e16, t, n, r, o), _y() && (i.flags |= 32);
  else if (i.type & 64) {
    i.type = n, i.value = r, i.attrs = o;
    let s = by();
    i.injectorIndex = s === null ? -1 : s.injectorIndex;
  }
  return St(i, true), i;
}
function cD(e16, t, n, r, o) {
  let i = nf(), s = pc(), a = s ? i : i && i.parent, c = e16.data[t] = pD(e16, a, n, t, r, o);
  return e16.firstChild === null && (e16.firstChild = c), i !== null && (s ? i.child == null && c.parent !== null && (i.child = c) : i.next === null && (i.next = c, c.prev = i)), c;
}
function nh(e16, t, n, r) {
  if (n === 0) return -1;
  let o = t.length;
  for (let i = 0; i < n; i++) t.push(r), e16.blueprint.push(r), e16.data.push(null);
  return o;
}
function rh(e16, t, n, r, o) {
  let i = De(), s = r & 2;
  try {
    Zt(-1), s && t.length > Y && eh(e16, t, Y, false), ze(s ? 2 : 0, o), n(r, o);
  } finally {
    Zt(i), ze(s ? 3 : 1, o);
  }
}
function Sc(e16, t, n) {
  if (lc(t)) {
    let r = N(null);
    try {
      let o = t.directiveStart, i = t.directiveEnd;
      for (let s = o; s < i; s++) {
        let a = e16.data[s];
        if (a.contentQueries) {
          let c = n[s];
          a.contentQueries(1, c, s);
        }
      }
    } finally {
      N(r);
    }
  }
}
function Nc(e16, t, n) {
  ef() && (wD(e16, t, n, xe(n, t)), (n.flags & 64) === 64 && sh(e16, t, n));
}
function Ac(e16, t, n = xe) {
  let r = t.localNames;
  if (r !== null) {
    let o = t.index + 1;
    for (let i = 0; i < r.length; i += 2) {
      let s = r[i + 1], a = s === -1 ? n(t, e16) : e16[s];
      e16[o++] = a;
    }
  }
}
function oh(e16) {
  let t = e16.tView;
  return t === null || t.incompleteFirstPass ? e16.tView = Oc(1, null, e16.template, e16.decls, e16.vars, e16.directiveDefs, e16.pipeDefs, e16.viewQuery, e16.schemas, e16.consts, e16.id) : t;
}
function Oc(e16, t, n, r, o, i, s, a, c, u, l) {
  let d = Y + r, h = d + o, f = uD(d, h), p = typeof u == "function" ? u() : u;
  return f[_] = { type: e16, blueprint: f, template: n, queries: null, viewQuery: a, declTNode: t, data: f.slice().fill(null, d), bindingStartIndex: d, expandoStartIndex: h, hostBindingOpCodes: null, firstCreatePass: true, firstUpdatePass: true, staticViewQueries: false, staticContentQueries: false, preOrderHooks: null, preOrderCheckHooks: null, contentHooks: null, contentCheckHooks: null, viewHooks: null, viewCheckHooks: null, destroyHooks: null, cleanup: null, contentQueries: null, components: null, directiveRegistry: typeof i == "function" ? i() : i, pipeRegistry: typeof s == "function" ? s() : s, firstChild: null, schemas: c, consts: p, incompleteFirstPass: false, ssrId: l };
}
function uD(e16, t) {
  let n = [];
  for (let r = 0; r < t; r++) n.push(r < e16 ? null : Z);
  return n;
}
function lD(e16, t, n, r) {
  let i = r.get(gv, Rf) || n === nr.ShadowDom, s = e16.selectRootElement(t, i);
  return dD(s), s;
}
function dD(e16) {
  fD(e16);
}
var fD = () => null;
function hD(e16, t, n, r) {
  let o = uh(t);
  o.push(n), e16.firstCreatePass && lh(e16).push(r, o.length - 1);
}
function pD(e16, t, n, r, o, i) {
  let s = t ? t.injectorIndex : -1, a = 0;
  return tf() && (a |= 128), { type: n, index: r, insertBeforeIndex: null, injectorIndex: s, directiveStart: -1, directiveEnd: -1, directiveStylingLast: -1, componentOffset: -1, propertyBindings: null, flags: a, providerIndexes: 0, value: o, attrs: i, mergedAttrs: null, localNames: null, initialInputs: void 0, inputs: null, outputs: null, tView: null, next: null, prev: null, projectionNext: null, child: null, parent: t, projection: null, styles: null, stylesWithoutHost: null, residualStyles: void 0, classes: null, classesWithoutHost: null, residualClasses: void 0, classBindings: 0, styleBindings: 0 };
}
function Bl(e16, t, n, r, o) {
  for (let i in t) {
    if (!t.hasOwnProperty(i)) continue;
    let s = t[i];
    if (s === void 0) continue;
    r ??= {};
    let a, c = bt.None;
    Array.isArray(s) ? (a = s[0], c = s[1]) : a = s;
    let u = i;
    if (o !== null) {
      if (!o.hasOwnProperty(i)) continue;
      u = o[i];
    }
    e16 === 0 ? $l(r, n, u, a, c) : $l(r, n, u, a);
  }
  return r;
}
function $l(e16, t, n, r, o) {
  let i;
  e16.hasOwnProperty(n) ? (i = e16[n]).push(t, r) : i = e16[n] = [t, r], o !== void 0 && i.push(o);
}
function gD(e16, t, n) {
  let r = t.directiveStart, o = t.directiveEnd, i = e16.data, s = t.attrs, a = [], c = null, u = null;
  for (let l = r; l < o; l++) {
    let d = i[l], h = n ? n.get(d) : null, f = h ? h.inputs : null, p = h ? h.outputs : null;
    c = Bl(0, d.inputs, l, c, f), u = Bl(1, d.outputs, l, u, p);
    let g = c !== null && s !== null && !ic(t) ? AD(c, l, s) : null;
    a.push(g);
  }
  c !== null && (c.hasOwnProperty("class") && (t.flags |= 8), c.hasOwnProperty("style") && (t.flags |= 16)), t.initialInputs = a, t.inputs = c, t.outputs = u;
}
function mD(e16) {
  return e16 === "class" ? "className" : e16 === "for" ? "htmlFor" : e16 === "formaction" ? "formAction" : e16 === "innerHtml" ? "innerHTML" : e16 === "readonly" ? "readOnly" : e16 === "tabindex" ? "tabIndex" : e16;
}
function Pn(e16, t, n, r, o, i, s, a) {
  let c = xe(t, n), u = t.inputs, l;
  !a && u != null && (l = u[r]) ? (Fc(e16, n, l, r, o), di(t) && yD(n, t.index)) : t.type & 3 ? (r = mD(r), o = s != null ? s(o, t.value || "", r) : o, i.setProperty(c, r, o)) : t.type & 12;
}
function yD(e16, t) {
  let n = xt(t, e16);
  n[b] & 16 || (n[b] |= 64);
}
function Rc(e16, t, n, r) {
  if (ef()) {
    let o = r === null ? null : { "": -1 }, i = ED(e16, n), s, a;
    i === null ? s = a = null : [s, a] = i, s !== null && ih(e16, t, n, s, o, a), o && bD(n, r, o);
  }
  n.mergedAttrs = rr(n.mergedAttrs, n.attrs);
}
function ih(e16, t, n, r, o, i) {
  for (let u = 0; u < r.length; u++) na(Lo(n, t), e16, r[u].type);
  _D(n, e16.data.length, r.length);
  for (let u = 0; u < r.length; u++) {
    let l = r[u];
    l.providersResolver && l.providersResolver(l);
  }
  let s = false, a = false, c = nh(e16, t, r.length, null);
  for (let u = 0; u < r.length; u++) {
    let l = r[u];
    n.mergedAttrs = rr(n.mergedAttrs, l.hostAttrs), MD(e16, n, t, c, l), CD(c, l, o), l.contentQueries !== null && (n.flags |= 4), (l.hostBindings !== null || l.hostAttrs !== null || l.hostVars !== 0) && (n.flags |= 64);
    let d = l.type.prototype;
    !s && (d.ngOnChanges || d.ngOnInit || d.ngDoCheck) && ((e16.preOrderHooks ??= []).push(n.index), s = true), !a && (d.ngOnChanges || d.ngDoCheck) && ((e16.preOrderCheckHooks ??= []).push(n.index), a = true), c++;
  }
  gD(e16, n, i);
}
function vD(e16, t, n, r, o) {
  let i = o.hostBindings;
  if (i) {
    let s = e16.hostBindingOpCodes;
    s === null && (s = e16.hostBindingOpCodes = []);
    let a = ~t.index;
    DD(s) != a && s.push(a), s.push(n, r, i);
  }
}
function DD(e16) {
  let t = e16.length;
  for (; t > 0; ) {
    let n = e16[--t];
    if (typeof n == "number" && n < 0) return n;
  }
  return 0;
}
function wD(e16, t, n, r) {
  let o = n.directiveStart, i = n.directiveEnd;
  di(n) && TD(t, n, e16.data[o + n.componentOffset]), e16.firstCreatePass || Lo(n, t), Mt(r, t);
  let s = n.initialInputs;
  for (let a = o; a < i; a++) {
    let c = e16.data[a], u = Qt(t, e16, a, n);
    if (Mt(u, t), s !== null && ND(t, a - o, u, c, n, s), ot(c)) {
      let l = xt(n.index, t);
      l[ae] = Qt(t, e16, a, n);
    }
  }
}
function sh(e16, t, n) {
  let r = n.directiveStart, o = n.directiveEnd, i = n.index, s = Ty();
  try {
    Zt(i);
    for (let a = r; a < o; a++) {
      let c = e16.data[a], u = t[a];
      Xs(a), (c.hostBindings !== null || c.hostVars !== 0 || c.hostAttrs !== null) && ID(c, u);
    }
  } finally {
    Zt(-1), Xs(s);
  }
}
function ID(e16, t) {
  e16.hostBindings !== null && e16.hostBindings(1, t);
}
function ED(e16, t) {
  let n = e16.directiveRegistry, r = null, o = null;
  if (n) for (let i = 0; i < n.length; i++) {
    let s = n[i];
    if (Nd(t, s.selectors, false)) if (r || (r = []), ot(s)) if (s.findHostDirectiveDefs !== null) {
      let a = [];
      o = o || /* @__PURE__ */ new Map(), s.findHostDirectiveDefs(s, a, o), r.unshift(...a, s);
      let c = a.length;
      Da(e16, t, c);
    } else r.unshift(s), Da(e16, t, 0);
    else o = o || /* @__PURE__ */ new Map(), s.findHostDirectiveDefs?.(s, r, o), r.push(s);
  }
  return r === null ? null : [r, o];
}
function Da(e16, t, n) {
  t.componentOffset = n, (e16.components ??= []).push(t.index);
}
function bD(e16, t, n) {
  if (t) {
    let r = e16.localNames = [];
    for (let o = 0; o < t.length; o += 2) {
      let i = n[t[o + 1]];
      if (i == null) throw new C(-301, false);
      r.push(t[o], i);
    }
  }
}
function CD(e16, t, n) {
  if (n) {
    if (t.exportAs) for (let r = 0; r < t.exportAs.length; r++) n[t.exportAs[r]] = e16;
    ot(t) && (n[""] = e16);
  }
}
function _D(e16, t, n) {
  e16.flags |= 1, e16.directiveStart = t, e16.directiveEnd = t + n, e16.providerIndexes = t;
}
function MD(e16, t, n, r, o) {
  e16.data[r] = o;
  let i = o.factory || (o.factory = zt(o.type, true)), s = new Yt(i, ot(o), B);
  e16.blueprint[r] = s, n[r] = s, vD(e16, t, r, nh(e16, n, o.hostVars, Z), o);
}
function TD(e16, t, n) {
  let r = xe(t, e16), o = oh(n), i = e16[qe].rendererFactory, s = 16;
  n.signals ? s = 4096 : n.onPush && (s = 64);
  let a = Ti(e16, Mi(e16, o, null, s, r, t, null, i.createRenderer(r, n), null, null, null));
  e16[t.index] = a;
}
function xD(e16, t, n, r, o, i) {
  let s = xe(e16, t);
  SD(t[U], s, i, e16.value, n, r, o);
}
function SD(e16, t, n, r, o, i, s) {
  if (i == null) e16.removeAttribute(t, o, n);
  else {
    let a = s == null ? q(i) : s(i, r || "", o);
    e16.setAttribute(t, o, a, n);
  }
}
function ND(e16, t, n, r, o, i) {
  let s = i[t];
  if (s !== null) for (let a = 0; a < s.length; ) {
    let c = s[a++], u = s[a++], l = s[a++], d = s[a++];
    th(r, n, c, u, l, d);
  }
}
function AD(e16, t, n) {
  let r = null, o = 0;
  for (; o < n.length; ) {
    let i = n[o];
    if (i === 0) {
      o += 4;
      continue;
    } else if (i === 5) {
      o += 2;
      continue;
    }
    if (typeof i == "number") break;
    if (e16.hasOwnProperty(i)) {
      r === null && (r = []);
      let s = e16[i];
      for (let a = 0; a < s.length; a += 3) if (s[a] === t) {
        r.push(i, s[a + 1], s[a + 2], n[o + 1]);
        break;
      }
    }
    o += 2;
  }
  return r;
}
function ah(e16, t, n, r) {
  return [e16, true, 0, t, null, r, null, n, null, null];
}
function ch(e16, t) {
  let n = e16.contentQueries;
  if (n !== null) {
    let r = N(null);
    try {
      for (let o = 0; o < n.length; o += 2) {
        let i = n[o], s = n[o + 1];
        if (s !== -1) {
          let a = e16.data[s];
          yi(i), a.contentQueries(2, t[s], s);
        }
      }
    } finally {
      N(r);
    }
  }
}
function Ti(e16, t) {
  return e16[ir] ? e16[wl][Pe] = t : e16[ir] = t, e16[wl] = t, t;
}
function wa(e16, t, n) {
  yi(0);
  let r = N(null);
  try {
    t(e16, n);
  } finally {
    N(r);
  }
}
function uh(e16) {
  return e16[Ao] ??= [];
}
function lh(e16) {
  return e16.cleanup ??= [];
}
function dh(e16, t, n) {
  return (e16 === null || ot(e16)) && (n = hy(n[t.index])), n[U];
}
function fh(e16, t) {
  let n = e16[In], r = n ? n.get(_t, null) : null;
  r && r.handleError(t);
}
function Fc(e16, t, n, r, o) {
  for (let i = 0; i < n.length; ) {
    let s = n[i++], a = n[i++], c = n[i++], u = t[s], l = e16.data[s];
    th(l, u, r, a, c, o);
  }
}
function mr(e16, t, n) {
  let r = Yd(t, e16);
  zv(e16[U], r, n);
}
function OD(e16, t) {
  let n = xt(t, e16), r = n[_];
  RD(r, n);
  let o = n[Ye];
  o !== null && n[wn] === null && (n[wn] = bc(o, n[In])), Pc(r, n, n[ae]);
}
function RD(e16, t) {
  for (let n = t.length; n < e16.blueprint.length; n++) t.push(e16.blueprint[n]);
}
function Pc(e16, t, n) {
  vc(t);
  try {
    let r = e16.viewQuery;
    r !== null && wa(1, r, n);
    let o = e16.template;
    o !== null && rh(e16, t, o, 1, n), e16.firstCreatePass && (e16.firstCreatePass = false), t[rt]?.finishViewCreation(e16), e16.staticContentQueries && ch(e16, t), e16.staticViewQueries && wa(2, e16.viewQuery, n);
    let i = e16.components;
    i !== null && FD(t, i);
  } catch (r) {
    throw e16.firstCreatePass && (e16.incompleteFirstPass = true, e16.firstCreatePass = false), r;
  } finally {
    t[b] &= -5, Dc();
  }
}
function FD(e16, t) {
  for (let n = 0; n < t.length; n++) OD(e16, t[n]);
}
function yr(e16, t, n, r) {
  let o = N(null);
  try {
    let i = t.tView, a = e16[b] & 4096 ? 4096 : 16, c = Mi(e16, i, n, a, null, t, null, null, r?.injector ?? null, r?.embeddedViewInjector ?? null, r?.dehydratedView ?? null), u = e16[t.index];
    c[Gt] = u;
    let l = e16[rt];
    return l !== null && (c[rt] = l.createEmbeddedView(i)), Pc(i, c, n), c;
  } finally {
    N(o);
  }
}
function hh(e16, t) {
  let n = ce + t;
  if (n < e16.length) return e16[n];
}
function bn(e16, t) {
  return !t || t.firstChild === null || Tf(e16);
}
function vr(e16, t, n, r = true) {
  let o = t[_];
  if (Yv(o, t, e16, n), r) {
    let s = va(n, e16), a = t[U], c = Zf(a, e16[Wt]);
    c !== null && qv(o, e16[ye], a, t, c, s);
  }
  let i = t[wn];
  i !== null && i.firstChild !== null && (i.firstChild = null);
}
function ph(e16, t) {
  let n = ar(e16, t);
  return n !== void 0 && bi(n[_], n), n;
}
function Ho(e16, t, n, r, o = false) {
  for (; n !== null; ) {
    if (n.type === 128) {
      n = o ? n.projectionNext : n.next;
      continue;
    }
    let i = t[n.index];
    i !== null && r.push(Ze(i)), ct(i) && PD(i, r);
    let s = n.type;
    if (s & 8) Ho(e16, t, n.child, r);
    else if (s & 32) {
      let a = Mc(n, t), c;
      for (; c = a(); ) r.push(c);
    } else if (s & 16) {
      let a = Qf(t, n);
      if (Array.isArray(a)) r.push(...a);
      else {
        let c = qt(t[ve]);
        Ho(c[_], c, a, r, true);
      }
    }
    n = o ? n.projectionNext : n.next;
  }
  return r;
}
function PD(e16, t) {
  for (let n = ce; n < e16.length; n++) {
    let r = e16[n], o = r[_].firstChild;
    o !== null && Ho(r[_], r, o, t);
  }
  e16[Wt] !== e16[Ye] && t.push(e16[Wt]);
}
var gh = [];
function kD(e16) {
  return e16[Te] ?? LD(e16);
}
function LD(e16) {
  let t = gh.pop() ?? Object.create(VD);
  return t.lView = e16, t;
}
function jD(e16) {
  e16.lView[Te] !== e16 && (e16.lView = null, gh.push(e16));
}
var VD = be(ie({}, fn), { consumerIsAlwaysLive: true, consumerMarkedDirty: (e16) => {
  gi(e16.lView);
}, consumerOnSignalRead() {
  this.lView[Te] = this;
} });
function BD(e16) {
  let t = e16[Te] ?? Object.create($D);
  return t.lView = e16, t;
}
var $D = be(ie({}, fn), { consumerIsAlwaysLive: true, consumerMarkedDirty: (e16) => {
  let t = qt(e16.lView);
  for (; t && !mh(t[_]); ) t = qt(t);
  t && Jd(t);
}, consumerOnSignalRead() {
  this.lView[Te] = this;
} });
function mh(e16) {
  return e16.type !== 2;
}
var UD = 100;
function yh(e16, t = true, n = 0) {
  let r = e16[qe], o = r.rendererFactory, i = false;
  i || o.begin?.();
  try {
    HD(e16, n);
  } catch (s) {
    throw t && fh(e16, s), s;
  } finally {
    i || (o.end?.(), r.inlineEffectRunner?.flush());
  }
}
function HD(e16, t) {
  let n = of();
  try {
    El(true), Ia(e16, t);
    let r = 0;
    for (; pi(e16); ) {
      if (r === UD) throw new C(103, false);
      r++, Ia(e16, 1);
    }
  } finally {
    El(n);
  }
}
function zD(e16, t, n, r) {
  let o = t[b];
  if ((o & 256) === 256) return;
  let i = false, s = false;
  !i && t[qe].inlineEffectRunner?.flush(), vc(t);
  let a = true, c = null, u = null;
  i || (mh(e16) ? (u = kD(t), c = Qn(u)) : Ju() === null ? (a = false, u = BD(t), c = Qn(u)) : t[Te] && (co(t[Te]), t[Te] = null));
  try {
    Qd(t), Cy(e16.bindingStartIndex), n !== null && rh(e16, t, n, 2, r);
    let l = (o & 3) === 3;
    if (!i) if (l) {
      let f = e16.preOrderCheckHooks;
      f !== null && Eo(t, f, null);
    } else {
      let f = e16.preOrderHooks;
      f !== null && bo(t, f, 0, null), Ns(t, 0);
    }
    if (s || GD(t), vh(t, 0), e16.contentQueries !== null && ch(e16, t), !i) if (l) {
      let f = e16.contentCheckHooks;
      f !== null && Eo(t, f);
    } else {
      let f = e16.contentHooks;
      f !== null && bo(t, f, 1), Ns(t, 1);
    }
    aD(e16, t);
    let d = e16.components;
    d !== null && wh(t, d, 0);
    let h = e16.viewQuery;
    if (h !== null && wa(2, h, r), !i) if (l) {
      let f = e16.viewCheckHooks;
      f !== null && Eo(t, f);
    } else {
      let f = e16.viewHooks;
      f !== null && bo(t, f, 2), Ns(t, 2);
    }
    if (e16.firstUpdatePass === true && (e16.firstUpdatePass = false), t[Io]) {
      for (let f of t[Io]) f();
      t[Io] = null;
    }
    i || (t[b] &= -73);
  } catch (l) {
    throw i || gi(t), l;
  } finally {
    u !== null && (so(u, c), a && jD(u)), Dc();
  }
}
function vh(e16, t) {
  for (let n = Sf(e16); n !== null; n = Nf(n)) for (let r = ce; r < n.length; r++) {
    let o = n[r];
    Dh(o, t);
  }
}
function GD(e16) {
  for (let t = Sf(e16); t !== null; t = Nf(t)) {
    if (!(t[b] & Ro.HasTransplantedViews)) continue;
    let n = t[En];
    for (let r = 0; r < n.length; r++) {
      let o = n[r];
      Jd(o);
    }
  }
}
function WD(e16, t, n) {
  let r = xt(t, e16);
  Dh(r, n);
}
function Dh(e16, t) {
  hc(e16) && Ia(e16, t);
}
function Ia(e16, t) {
  let r = e16[_], o = e16[b], i = e16[Te], s = !!(t === 0 && o & 16);
  if (s ||= !!(o & 64 && t === 0), s ||= !!(o & 1024), s ||= !!(i?.dirty && ao(i)), s ||= false, i && (i.dirty = false), e16[b] &= -9217, s) zD(r, e16, r.template, e16[ae]);
  else if (o & 8192) {
    vh(e16, 1);
    let a = r.components;
    a !== null && wh(e16, a, 1);
  }
}
function wh(e16, t, n) {
  for (let r = 0; r < t.length; r++) WD(e16, t[r], n);
}
function kc(e16, t) {
  let n = of() ? 64 : 1088;
  for (e16[qe].changeDetectionScheduler?.notify(t); e16; ) {
    e16[b] |= n;
    let r = qt(e16);
    if (Qs(e16) && !r) return e16;
    e16 = r;
  }
  return null;
}
var Jt = class {
  get rootNodes() {
    let t = this._lView, n = t[_];
    return Ho(n, t, n.firstChild, []);
  }
  constructor(t, n, r = true) {
    this._lView = t, this._cdRefInjectingView = n, this.notifyErrorHandler = r, this._appRef = null, this._attachedToViewContainer = false;
  }
  get context() {
    return this._lView[ae];
  }
  set context(t) {
    this._lView[ae] = t;
  }
  get destroyed() {
    return (this._lView[b] & 256) === 256;
  }
  destroy() {
    if (this._appRef) this._appRef.detachView(this);
    else if (this._attachedToViewContainer) {
      let t = this._lView[ue];
      if (ct(t)) {
        let n = t[Oo], r = n ? n.indexOf(this) : -1;
        r > -1 && (ar(t, r), xo(n, r));
      }
      this._attachedToViewContainer = false;
    }
    bi(this._lView[_], this._lView);
  }
  onDestroy(t) {
    Kd(this._lView, t);
  }
  markForCheck() {
    kc(this._cdRefInjectingView || this._lView, 4);
  }
  detach() {
    this._lView[b] &= -129;
  }
  reattach() {
    Ks(this._lView), this._lView[b] |= 128;
  }
  detectChanges() {
    this._lView[b] |= 1024, yh(this._lView, this.notifyErrorHandler);
  }
  checkNoChanges() {
  }
  attachToViewContainerRef() {
    if (this._appRef) throw new C(902, false);
    this._attachedToViewContainer = true;
  }
  detachFromAppRef() {
    this._appRef = null;
    let t = Qs(this._lView), n = this._lView[Gt];
    n !== null && !t && Tc(n, this._lView), zf(this._lView[_], this._lView);
  }
  attachToAppRef(t) {
    if (this._attachedToViewContainer) throw new C(902, false);
    this._appRef = t;
    let n = Qs(this._lView), r = this._lView[Gt];
    r !== null && !n && Gf(r, this._lView), Ks(this._lView);
  }
}, st = (() => {
  class e16 {
    static {
      this.__NG_ELEMENT_ID__ = YD;
    }
  }
  return e16;
})(), qD = st, ZD = class extends qD {
  constructor(t, n, r) {
    super(), this._declarationLView = t, this._declarationTContainer = n, this.elementRef = r;
  }
  get ssrId() {
    return this._declarationTContainer.tView?.ssrId || null;
  }
  createEmbeddedView(t, n) {
    return this.createEmbeddedViewImpl(t, n);
  }
  createEmbeddedViewImpl(t, n, r) {
    let o = yr(this._declarationLView, this._declarationTContainer, t, { embeddedViewInjector: n, dehydratedView: r });
    return new Jt(o);
  }
};
function YD() {
  return xi(te(), y());
}
function xi(e16, t) {
  return e16.type & 4 ? new ZD(t, e16, Fn(e16, t)) : null;
}
var iR = new RegExp(`^(\\d+)*(${hv}|${fv})*(.*)`);
var QD = () => null;
function Cn(e16, t) {
  return QD(e16, t);
}
var _n = class {
}, Ih = new M("", { providedIn: "root", factory: () => false });
var Eh = new M(""), bh = new M(""), Ea = class {
}, zo = class {
};
function JD(e16) {
  let t = Error(`No component factory found for ${he(e16)}.`);
  return t[KD] = e16, t;
}
var KD = "ngComponent";
var ba = class {
  resolveComponentFactory(t) {
    throw JD(t);
  }
}, Mn = class {
  static {
    this.NULL = new ba();
  }
}, Go = class {
}, Si = (() => {
  class e16 {
    constructor() {
      this.destroyNode = null;
    }
    static {
      this.__NG_ELEMENT_ID__ = () => XD();
    }
  }
  return e16;
})();
function XD() {
  let e16 = y(), t = te(), n = xt(t.index, e16);
  return (Et(n) ? n : e16)[U];
}
var ew = (() => {
  class e16 {
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: () => null });
    }
  }
  return e16;
})();
function Wo(e16, t, n) {
  let r = n ? e16.styles : null, o = n ? e16.classes : null, i = 0;
  if (t !== null) for (let s = 0; s < t.length; s++) {
    let a = t[s];
    if (typeof a == "number") i = a;
    else if (i == 1) o = Us(o, a);
    else if (i == 2) {
      let c = a, u = t[++s];
      r = Us(r, c + ": " + u + ";");
    }
  }
  n ? e16.styles = r : e16.stylesWithoutHost = r, n ? e16.classes = o : e16.classesWithoutHost = o;
}
var qo = class extends Mn {
  constructor(t) {
    super(), this.ngModule = t;
  }
  resolveComponentFactory(t) {
    let n = nt(t);
    return new Kt(n, this.ngModule);
  }
};
function Ul(e16, t) {
  let n = [];
  for (let r in e16) {
    if (!e16.hasOwnProperty(r)) continue;
    let o = e16[r];
    if (o === void 0) continue;
    let i = Array.isArray(o), s = i ? o[0] : o, a = i ? o[1] : bt.None;
    t ? n.push({ propName: s, templateName: r, isSignal: (a & bt.SignalBased) !== 0 }) : n.push({ propName: s, templateName: r });
  }
  return n;
}
function tw(e16) {
  let t = e16.toLowerCase();
  return t === "svg" ? Zd : t === "math" ? fy : null;
}
var Kt = class extends zo {
  get inputs() {
    let t = this.componentDef, n = t.inputTransforms, r = Ul(t.inputs, true);
    if (n !== null) for (let o of r) n.hasOwnProperty(o.propName) && (o.transform = n[o.propName]);
    return r;
  }
  get outputs() {
    return Ul(this.componentDef.outputs, false);
  }
  constructor(t, n) {
    super(), this.componentDef = t, this.ngModule = n, this.componentType = t.type, this.selector = zm(t.selectors), this.ngContentSelectors = t.ngContentSelectors ? t.ngContentSelectors : [], this.isBoundToModule = !!n;
  }
  create(t, n, r, o) {
    let i = N(null);
    try {
      o = o || this.ngModule;
      let s = o instanceof We ? o : o?.injector;
      s && this.componentDef.getStandaloneInjector !== null && (s = this.componentDef.getStandaloneInjector(s) || s);
      let a = s ? new ea(t, s) : t, c = a.get(Go, null);
      if (c === null) throw new C(407, false);
      let u = a.get(ew, null), l = a.get(_n, null), d = { rendererFactory: c, sanitizer: u, inlineEffectRunner: null, changeDetectionScheduler: l }, h = c.createRenderer(null, this.componentDef), f = this.componentDef.selectors[0][0] || "div", p = r ? lD(h, r, this.componentDef.encapsulation, a) : Hf(h, f, tw(f)), g = 512;
      this.componentDef.signals ? g |= 4096 : this.componentDef.onPush || (g |= 16);
      let m = null;
      p !== null && (m = bc(p, a, true));
      let w = Oc(0, null, null, 1, 0, null, null, null, null, null, null), A = Mi(null, w, null, g, null, null, d, h, a, null, m);
      vc(A);
      let k, W, ne = null;
      try {
        let J = this.componentDef, Qe, Ki = null;
        J.findHostDirectiveDefs ? (Qe = [], Ki = /* @__PURE__ */ new Map(), J.findHostDirectiveDefs(J, Qe, Ki), Qe.push(J)) : Qe = [J];
        let qp = nw(A, p);
        ne = rw(qp, p, J, Qe, A, d, h), W = fc(w, Y), p && sw(h, J, p, r), n !== void 0 && aw(W, this.ngContentSelectors, n), k = iw(ne, J, Qe, Ki, A, [cw]), Pc(w, A, null);
      } catch (J) {
        throw ne !== null && ca(ne), ca(A), J;
      } finally {
        Dc();
      }
      return new Ca(this.componentType, k, Fn(W, A), A, W);
    } finally {
      N(i);
    }
  }
}, Ca = class extends Ea {
  constructor(t, n, r, o, i) {
    super(), this.location = r, this._rootLView = o, this._tNode = i, this.previousInputValues = null, this.instance = n, this.hostView = this.changeDetectorRef = new Jt(o, void 0, false), this.componentType = t;
  }
  setInput(t, n) {
    let r = this._tNode.inputs, o;
    if (r !== null && (o = r[t])) {
      if (this.previousInputValues ??= /* @__PURE__ */ new Map(), this.previousInputValues.has(t) && Object.is(this.previousInputValues.get(t), n)) return;
      let i = this._rootLView;
      Fc(i[_], i, o, t, n), this.previousInputValues.set(t, n);
      let s = xt(this._tNode.index, i);
      kc(s, 1);
    }
  }
  get injector() {
    return new Ht(this._tNode, this._rootLView);
  }
  destroy() {
    this.hostView.destroy();
  }
  onDestroy(t) {
    this.hostView.onDestroy(t);
  }
};
function nw(e16, t) {
  let n = e16[_], r = Y;
  return e16[r] = t, nn(n, r, 2, "#host", null);
}
function rw(e16, t, n, r, o, i, s) {
  let a = o[_];
  ow(r, e16, t, s);
  let c = null;
  t !== null && (c = bc(t, o[In]));
  let u = i.rendererFactory.createRenderer(t, n), l = 16;
  n.signals ? l = 4096 : n.onPush && (l = 64);
  let d = Mi(o, oh(n), null, l, o[e16.index], e16, i, u, null, null, c);
  return a.firstCreatePass && Da(a, e16, r.length - 1), Ti(o, d), o[e16.index] = d;
}
function ow(e16, t, n, r) {
  for (let o of e16) t.mergedAttrs = rr(t.mergedAttrs, o.hostAttrs);
  t.mergedAttrs !== null && (Wo(t, t.mergedAttrs, true), n !== null && Xf(r, n, t));
}
function iw(e16, t, n, r, o, i) {
  let s = te(), a = o[_], c = xe(s, o);
  ih(a, o, s, n, null, r);
  for (let l = 0; l < n.length; l++) {
    let d = s.directiveStart + l, h = Qt(o, a, d, s);
    Mt(h, o);
  }
  sh(a, o, s), c && Mt(c, o);
  let u = Qt(o, a, s.directiveStart + s.componentOffset, s);
  if (e16[ae] = o[ae] = u, i !== null) for (let l of i) l(u, t);
  return Sc(a, s, o), u;
}
function sw(e16, t, n, r) {
  if (r) Ws(e16, n, ["ng-version", "18.2.14"]);
  else {
    let { attrs: o, classes: i } = Gm(t.selectors[0]);
    o && Ws(e16, n, o), i && i.length > 0 && Kf(e16, n, i.join(" "));
  }
}
function aw(e16, t, n) {
  let r = e16.projection = [];
  for (let o = 0; o < t.length; o++) {
    let i = n[o];
    r.push(i != null ? Array.from(i) : null);
  }
}
function cw() {
  let e16 = te();
  wi(y()[_], e16);
}
var lt = (() => {
  class e16 {
    static {
      this.__NG_ELEMENT_ID__ = uw;
    }
  }
  return e16;
})();
function uw() {
  let e16 = te();
  return _h(e16, y());
}
var lw = lt, Ch = class extends lw {
  constructor(t, n, r) {
    super(), this._lContainer = t, this._hostTNode = n, this._hostLView = r;
  }
  get element() {
    return Fn(this._hostTNode, this._hostLView);
  }
  get injector() {
    return new Ht(this._hostTNode, this._hostLView);
  }
  get parentInjector() {
    let t = wc(this._hostTNode, this._hostLView);
    if (hf(t)) {
      let n = Po(t, this._hostLView), r = Fo(t), o = n[_].data[r + 8];
      return new Ht(o, n);
    } else return new Ht(null, this._hostLView);
  }
  clear() {
    for (; this.length > 0; ) this.remove(this.length - 1);
  }
  get(t) {
    let n = Hl(this._lContainer);
    return n !== null && n[t] || null;
  }
  get length() {
    return this._lContainer.length - ce;
  }
  createEmbeddedView(t, n, r) {
    let o, i;
    typeof r == "number" ? o = r : r != null && (o = r.index, i = r.injector);
    let s = Cn(this._lContainer, t.ssrId), a = t.createEmbeddedViewImpl(n || {}, i, s);
    return this.insertImpl(a, o, bn(this._hostTNode, s)), a;
  }
  createComponent(t, n, r, o, i) {
    let s = t && !cy(t), a;
    if (s) a = n;
    else {
      let p = n || {};
      a = p.index, r = p.injector, o = p.projectableNodes, i = p.environmentInjector || p.ngModuleRef;
    }
    let c = s ? t : new Kt(nt(t)), u = r || this.parentInjector;
    if (!i && c.ngModule == null) {
      let g = (s ? u : this.parentInjector).get(We, null);
      g && (i = g);
    }
    let l = nt(c.componentType ?? {}), d = Cn(this._lContainer, l?.id ?? null), h = d?.firstChild ?? null, f = c.create(u, o, h, i);
    return this.insertImpl(f.hostView, a, bn(this._hostTNode, d)), f;
  }
  insert(t, n) {
    return this.insertImpl(t, n, true);
  }
  insertImpl(t, n, r) {
    let o = t._lView;
    if (gy(o)) {
      let a = this.indexOf(t);
      if (a !== -1) this.detach(a);
      else {
        let c = o[ue], u = new Ch(c, c[ye], c[ue]);
        u.detach(u.indexOf(t));
      }
    }
    let i = this._adjustIndex(n), s = this._lContainer;
    return vr(s, o, i, r), t.attachToViewContainerRef(), Cd(Ps(s), i, t), t;
  }
  move(t, n) {
    return this.insert(t, n);
  }
  indexOf(t) {
    let n = Hl(this._lContainer);
    return n !== null ? n.indexOf(t) : -1;
  }
  remove(t) {
    let n = this._adjustIndex(t, -1), r = ar(this._lContainer, n);
    r && (xo(Ps(this._lContainer), n), bi(r[_], r));
  }
  detach(t) {
    let n = this._adjustIndex(t, -1), r = ar(this._lContainer, n);
    return r && xo(Ps(this._lContainer), n) != null ? new Jt(r) : null;
  }
  _adjustIndex(t, n = 0) {
    return t ?? this.length + n;
  }
};
function Hl(e16) {
  return e16[Oo];
}
function Ps(e16) {
  return e16[Oo] || (e16[Oo] = []);
}
function _h(e16, t) {
  let n, r = t[e16.index];
  return ct(r) ? n = r : (n = ah(r, t, null, e16), t[e16.index] = n, Ti(t, n)), fw(n, t, e16, r), new Ch(n, e16, t);
}
function dw(e16, t) {
  let n = e16[U], r = n.createComment(""), o = xe(t, e16), i = Zf(n, o);
  return Uo(n, i, r, Xv(n, o), false), r;
}
var fw = gw, hw = () => false;
function pw(e16, t, n) {
  return hw(e16, t, n);
}
function gw(e16, t, n, r) {
  if (e16[Wt]) return;
  let o;
  n.type & 8 ? o = Ze(r) : o = dw(t, n), e16[Wt] = o;
}
var _a = class e6 {
  constructor(t) {
    this.queryList = t, this.matches = null;
  }
  clone() {
    return new e6(this.queryList);
  }
  setDirty() {
    this.queryList.setDirty();
  }
}, Ma = class e7 {
  constructor(t = []) {
    this.queries = t;
  }
  createEmbeddedView(t) {
    let n = t.queries;
    if (n !== null) {
      let r = t.contentQueries !== null ? t.contentQueries[0] : n.length, o = [];
      for (let i = 0; i < r; i++) {
        let s = n.getByIndex(i), a = this.queries[s.indexInDeclarationView];
        o.push(a.clone());
      }
      return new e7(o);
    }
    return null;
  }
  insertView(t) {
    this.dirtyQueriesWithMatches(t);
  }
  detachView(t) {
    this.dirtyQueriesWithMatches(t);
  }
  finishViewCreation(t) {
    this.dirtyQueriesWithMatches(t);
  }
  dirtyQueriesWithMatches(t) {
    for (let n = 0; n < this.queries.length; n++) jc(t, n).matches !== null && this.queries[n].setDirty();
  }
}, Zo = class {
  constructor(t, n, r = null) {
    this.flags = n, this.read = r, typeof t == "string" ? this.predicate = ww(t) : this.predicate = t;
  }
}, Ta = class e8 {
  constructor(t = []) {
    this.queries = t;
  }
  elementStart(t, n) {
    for (let r = 0; r < this.queries.length; r++) this.queries[r].elementStart(t, n);
  }
  elementEnd(t) {
    for (let n = 0; n < this.queries.length; n++) this.queries[n].elementEnd(t);
  }
  embeddedTView(t) {
    let n = null;
    for (let r = 0; r < this.length; r++) {
      let o = n !== null ? n.length : 0, i = this.getByIndex(r).embeddedTView(t, o);
      i && (i.indexInDeclarationView = r, n !== null ? n.push(i) : n = [i]);
    }
    return n !== null ? new e8(n) : null;
  }
  template(t, n) {
    for (let r = 0; r < this.queries.length; r++) this.queries[r].template(t, n);
  }
  getByIndex(t) {
    return this.queries[t];
  }
  get length() {
    return this.queries.length;
  }
  track(t) {
    this.queries.push(t);
  }
}, xa = class e9 {
  constructor(t, n = -1) {
    this.metadata = t, this.matches = null, this.indexInDeclarationView = -1, this.crossesNgTemplate = false, this._appliesToNextNode = true, this._declarationNodeIndex = n;
  }
  elementStart(t, n) {
    this.isApplyingToNode(n) && this.matchTNode(t, n);
  }
  elementEnd(t) {
    this._declarationNodeIndex === t.index && (this._appliesToNextNode = false);
  }
  template(t, n) {
    this.elementStart(t, n);
  }
  embeddedTView(t, n) {
    return this.isApplyingToNode(t) ? (this.crossesNgTemplate = true, this.addMatch(-t.index, n), new e9(this.metadata)) : null;
  }
  isApplyingToNode(t) {
    if (this._appliesToNextNode && (this.metadata.flags & 1) !== 1) {
      let n = this._declarationNodeIndex, r = t.parent;
      for (; r !== null && r.type & 8 && r.index !== n; ) r = r.parent;
      return n === (r !== null ? r.index : -1);
    }
    return this._appliesToNextNode;
  }
  matchTNode(t, n) {
    let r = this.metadata.predicate;
    if (Array.isArray(r)) for (let o = 0; o < r.length; o++) {
      let i = r[o];
      this.matchTNodeWithReadOption(t, n, mw(n, i)), this.matchTNodeWithReadOption(t, n, Co(n, t, i, false, false));
    }
    else r === st ? n.type & 4 && this.matchTNodeWithReadOption(t, n, -1) : this.matchTNodeWithReadOption(t, n, Co(n, t, r, false, false));
  }
  matchTNodeWithReadOption(t, n, r) {
    if (r !== null) {
      let o = this.metadata.read;
      if (o !== null) if (o === Ot || o === lt || o === st && n.type & 4) this.addMatch(n.index, -2);
      else {
        let i = Co(n, t, o, false, false);
        i !== null && this.addMatch(n.index, i);
      }
      else this.addMatch(n.index, r);
    }
  }
  addMatch(t, n) {
    this.matches === null ? this.matches = [t, n] : this.matches.push(t, n);
  }
};
function mw(e16, t) {
  let n = e16.localNames;
  if (n !== null) {
    for (let r = 0; r < n.length; r += 2) if (n[r] === t) return n[r + 1];
  }
  return null;
}
function yw(e16, t) {
  return e16.type & 11 ? Fn(e16, t) : e16.type & 4 ? xi(e16, t) : null;
}
function vw(e16, t, n, r) {
  return n === -1 ? yw(t, e16) : n === -2 ? Dw(e16, t, r) : Qt(e16, e16[_], n, t);
}
function Dw(e16, t, n) {
  if (n === Ot) return Fn(t, e16);
  if (n === st) return xi(t, e16);
  if (n === lt) return _h(t, e16);
}
function Mh(e16, t, n, r) {
  let o = t[rt].queries[r];
  if (o.matches === null) {
    let i = e16.data, s = n.matches, a = [];
    for (let c = 0; s !== null && c < s.length; c += 2) {
      let u = s[c];
      if (u < 0) a.push(null);
      else {
        let l = i[u];
        a.push(vw(t, l, s[c + 1], n.metadata.read));
      }
    }
    o.matches = a;
  }
  return o.matches;
}
function Sa(e16, t, n, r) {
  let o = e16.queries.getByIndex(n), i = o.matches;
  if (i !== null) {
    let s = Mh(e16, t, o, n);
    for (let a = 0; a < i.length; a += 2) {
      let c = i[a];
      if (c > 0) r.push(s[a / 2]);
      else {
        let u = i[a + 1], l = t[-c];
        for (let d = ce; d < l.length; d++) {
          let h = l[d];
          h[Gt] === h[ue] && Sa(h[_], h, u, r);
        }
        if (l[En] !== null) {
          let d = l[En];
          for (let h = 0; h < d.length; h++) {
            let f = d[h];
            Sa(f[_], f, u, r);
          }
        }
      }
    }
  }
  return r;
}
function Lc(e16, t) {
  return e16[rt].queries[t].queryList;
}
function Th(e16, t, n) {
  let r = new aa((n & 4) === 4);
  return hD(e16, t, r, r.destroy), (t[rt] ??= new Ma()).queries.push(new _a(r)) - 1;
}
function xh(e16, t, n) {
  let r = j();
  return r.firstCreatePass && (Nh(r, new Zo(e16, t, n), -1), (t & 2) === 2 && (r.staticViewQueries = true)), Th(r, y(), t);
}
function Sh(e16, t, n, r) {
  let o = j();
  if (o.firstCreatePass) {
    let i = te();
    Nh(o, new Zo(t, n, r), i.index), Iw(o, e16), (n & 2) === 2 && (o.staticContentQueries = true);
  }
  return Th(o, y(), n);
}
function ww(e16) {
  return e16.split(",").map((t) => t.trim());
}
function Nh(e16, t, n) {
  e16.queries === null && (e16.queries = new Ta()), e16.queries.track(new xa(t, n));
}
function Iw(e16, t) {
  let n = e16.contentQueries || (e16.contentQueries = []), r = n.length ? n[n.length - 1] : -1;
  t !== r && n.push(e16.queries.length - 1, t);
}
function jc(e16, t) {
  return e16.queries.getByIndex(t);
}
function Ah(e16, t) {
  let n = e16[_], r = jc(n, t);
  return r.crossesNgTemplate ? Sa(n, e16, t, []) : Mh(n, e16, r, t);
}
var zl = /* @__PURE__ */ new Set();
function je(e16) {
  zl.has(e16) || (zl.add(e16), performance?.mark?.("mark_feature_usage", { detail: { feature: e16 } }));
}
function Ew(e16) {
  return typeof e16 == "function" && e16[ge] !== void 0;
}
function bw(e16, t) {
  je("NgSignals");
  let n = cl(e16), r = n[ge];
  return t?.equal && (r.equal = t.equal), n.set = (o) => Jn(r, o), n.update = (o) => ul(r, o), n.asReadonly = Oh.bind(n), n;
}
function Oh() {
  let e16 = this[ge];
  if (e16.readonlyFn === void 0) {
    let t = () => this();
    t[ge] = e16, e16.readonlyFn = t;
  }
  return e16.readonlyFn;
}
function Rh(e16) {
  return Ew(e16) && typeof e16.set == "function";
}
function Vc(e16, t) {
  let n, r = Ms(() => {
    n._dirtyCounter();
    let o = _w(n, e16);
    if (t && o === void 0) throw new C(-951, false);
    return o;
  });
  return n = r[ge], n._dirtyCounter = bw(0), n._flatValue = void 0, r;
}
function Fh() {
  return Vc(true, false);
}
function Ph() {
  return Vc(true, true);
}
function Cw() {
  return Vc(false, false);
}
function kh(e16, t) {
  let n = e16[ge];
  n._lView = y(), n._queryIndex = t, n._queryList = Lc(n._lView, t), n._queryList.onDirty(() => n._dirtyCounter.update((r) => r + 1));
}
function _w(e16, t) {
  let n = e16._lView, r = e16._queryIndex;
  if (n === void 0 || r === void 0 || n[b] & 4) return t ? void 0 : fe;
  let o = Lc(n, r), i = Ah(n, r);
  return o.reset(i, Mf), t ? o.first : o._changesDetected || e16._flatValue === void 0 ? e16._flatValue = o.toArray() : e16._flatValue;
}
function Gl(e16, t) {
  return Fh();
}
function Mw(e16, t) {
  return Ph();
}
var aR = (Gl.required = Mw, Gl);
function Wl(e16, t) {
  return Fh();
}
function Tw(e16, t) {
  return Ph();
}
var cR = (Wl.required = Tw, Wl);
function uR(e16, t) {
  return Cw();
}
function Lh(e16) {
  let t = Object.create(dd), n = new $o();
  t.value = e16;
  function r() {
    return Yn(t), ql(t.value), t.value;
  }
  return r[ge] = t, r.asReadonly = Oh.bind(r), r.set = (o) => {
    t.equal(t.value, o) || (Jn(t, o), n.emit(o));
  }, r.update = (o) => {
    ql(t.value), r.set(o(t.value));
  }, r.subscribe = n.subscribe.bind(n), r.destroyRef = n.destroyRef, r;
}
function ql(e16) {
  if (e16 === si) throw new C(952, false);
}
function Zl(e16) {
  return Lh(e16);
}
function xw() {
  return Lh(si);
}
var lR = (Zl.required = xw, Zl);
function Sw(e16) {
  let t = [], n = /* @__PURE__ */ new Map();
  function r(o) {
    let i = n.get(o);
    if (!i) {
      let s = e16(o);
      n.set(o, i = s.then(Rw));
    }
    return i;
  }
  return Yo.forEach((o, i) => {
    let s = [];
    o.templateUrl && s.push(r(o.templateUrl).then((u) => {
      o.template = u;
    }));
    let a = typeof o.styles == "string" ? [o.styles] : o.styles || [];
    if (o.styles = a, o.styleUrl && o.styleUrls?.length) throw new Error("@Component cannot define both `styleUrl` and `styleUrls`. Use `styleUrl` if the component has one stylesheet, or `styleUrls` if it has multiple");
    if (o.styleUrls?.length) {
      let u = o.styles.length, l = o.styleUrls;
      o.styleUrls.forEach((d, h) => {
        a.push(""), s.push(r(d).then((f) => {
          a[u + h] = f, l.splice(l.indexOf(d), 1), l.length == 0 && (o.styleUrls = void 0);
        }));
      });
    } else o.styleUrl && s.push(r(o.styleUrl).then((u) => {
      a.push(u), o.styleUrl = void 0;
    }));
    let c = Promise.all(s).then(() => Fw(i));
    t.push(c);
  }), Aw(), Promise.all(t).then(() => {
  });
}
var Yo = /* @__PURE__ */ new Map(), Nw = /* @__PURE__ */ new Set();
function Aw() {
  let e16 = Yo;
  return Yo = /* @__PURE__ */ new Map(), e16;
}
function Ow() {
  return Yo.size === 0;
}
function Rw(e16) {
  return typeof e16 == "string" ? e16 : e16.text();
}
function Fw(e16) {
  Nw.delete(e16);
}
function Pw(e16) {
  return Object.getPrototypeOf(e16.prototype).constructor;
}
function kw(e16) {
  let t = Pw(e16.type), n = true, r = [e16];
  for (; t; ) {
    let o;
    if (ot(e16)) o = t.\u0275cmp || t.\u0275dir;
    else {
      if (t.\u0275cmp) throw new C(903, false);
      o = t.\u0275dir;
    }
    if (o) {
      if (n) {
        r.push(o);
        let s = e16;
        s.inputs = mo(e16.inputs), s.inputTransforms = mo(e16.inputTransforms), s.declaredInputs = mo(e16.declaredInputs), s.outputs = mo(e16.outputs);
        let a = o.hostBindings;
        a && $w(e16, a);
        let c = o.viewQuery, u = o.contentQueries;
        if (c && Vw(e16, c), u && Bw(e16, u), Lw(e16, o), um(e16.outputs, o.outputs), ot(o) && o.data.animation) {
          let l = e16.data;
          l.animation = (l.animation || []).concat(o.data.animation);
        }
      }
      let i = o.features;
      if (i) for (let s = 0; s < i.length; s++) {
        let a = i[s];
        a && a.ngInherit && a(e16), a === kw && (n = false);
      }
    }
    t = Object.getPrototypeOf(t);
  }
  jw(r);
}
function Lw(e16, t) {
  for (let n in t.inputs) {
    if (!t.inputs.hasOwnProperty(n) || e16.inputs.hasOwnProperty(n)) continue;
    let r = t.inputs[n];
    if (r !== void 0 && (e16.inputs[n] = r, e16.declaredInputs[n] = t.declaredInputs[n], t.inputTransforms !== null)) {
      let o = Array.isArray(r) ? r[0] : r;
      if (!t.inputTransforms.hasOwnProperty(o)) continue;
      e16.inputTransforms ??= {}, e16.inputTransforms[o] = t.inputTransforms[o];
    }
  }
}
function jw(e16) {
  let t = 0, n = null;
  for (let r = e16.length - 1; r >= 0; r--) {
    let o = e16[r];
    o.hostVars = t += o.hostVars, o.hostAttrs = rr(o.hostAttrs, n = rr(n, o.hostAttrs));
  }
}
function mo(e16) {
  return e16 === tt ? {} : e16 === fe ? [] : e16;
}
function Vw(e16, t) {
  let n = e16.viewQuery;
  n ? e16.viewQuery = (r, o) => {
    t(r, o), n(r, o);
  } : e16.viewQuery = t;
}
function Bw(e16, t) {
  let n = e16.contentQueries;
  n ? e16.contentQueries = (r, o, i) => {
    t(r, o, i), n(r, o, i);
  } : e16.contentQueries = t;
}
function $w(e16, t) {
  let n = e16.hostBindings;
  n ? e16.hostBindings = (r, o) => {
    t(r, o), n(r, o);
  } : e16.hostBindings = t;
}
function dR(e16) {
  let t = (n) => {
    let r = Array.isArray(e16);
    n.hostDirectives === null ? (n.findHostDirectiveDefs = jh, n.hostDirectives = r ? e16.map(Na) : [e16]) : r ? n.hostDirectives.unshift(...e16.map(Na)) : n.hostDirectives.unshift(e16);
  };
  return t.ngInherit = true, t;
}
function jh(e16, t, n) {
  if (e16.hostDirectives !== null) for (let r of e16.hostDirectives) if (typeof r == "function") {
    let o = r();
    for (let i of o) Yl(Na(i), t, n);
  } else Yl(r, t, n);
}
function Yl(e16, t, n) {
  let r = sc(e16.directive);
  Uw(r.declaredInputs, e16.inputs), jh(r, t, n), n.set(r, e16), t.push(r);
}
function Na(e16) {
  return typeof e16 == "function" ? { directive: oe(e16), inputs: tt, outputs: tt } : { directive: oe(e16.directive), inputs: Ql(e16.inputs), outputs: Ql(e16.outputs) };
}
function Ql(e16) {
  if (e16 === void 0 || e16.length === 0) return tt;
  let t = {};
  for (let n = 0; n < e16.length; n += 2) t[e16[n]] = e16[n + 1];
  return t;
}
function Uw(e16, t) {
  for (let n in t) if (t.hasOwnProperty(n)) {
    let r = t[n], o = e16[n];
    e16[r] = o;
  }
}
function Hw(e16) {
  let t = e16.inputConfig, n = {};
  for (let r in t) if (t.hasOwnProperty(r)) {
    let o = t[r];
    Array.isArray(o) && o[3] && (n[r] = o[3]);
  }
  e16.inputTransforms = n;
}
var Tt = class {
}, Aa = class {
};
var Qo = class extends Tt {
  constructor(t, n, r, o = true) {
    super(), this.ngModuleType = t, this._parent = n, this._bootstrapComponents = [], this.destroyCbs = [], this.componentFactoryResolver = new qo(this);
    let i = Od(t);
    this._bootstrapComponents = $f(i.bootstrap), this._r3Injector = Ef(t, n, [{ provide: Tt, useValue: this }, { provide: Mn, useValue: this.componentFactoryResolver }, ...r], he(t), /* @__PURE__ */ new Set(["environment"])), o && this.resolveInjectorInitializers();
  }
  resolveInjectorInitializers() {
    this._r3Injector.resolveInjectorInitializers(), this.instance = this._r3Injector.get(this.ngModuleType);
  }
  get injector() {
    return this._r3Injector;
  }
  destroy() {
    let t = this._r3Injector;
    !t.destroyed && t.destroy(), this.destroyCbs.forEach((n) => n()), this.destroyCbs = null;
  }
  onDestroy(t) {
    this.destroyCbs.push(t);
  }
}, Jo = class extends Aa {
  constructor(t) {
    super(), this.moduleType = t;
  }
  create(t) {
    return new Qo(this.moduleType, t, []);
  }
};
function zw(e16, t, n) {
  return new Qo(e16, t, n, false);
}
var Oa = class extends Tt {
  constructor(t) {
    super(), this.componentFactoryResolver = new qo(this), this.instance = null;
    let n = new or([...t.providers, { provide: Tt, useValue: this }, { provide: Mn, useValue: this.componentFactoryResolver }], t.parent || ui(), t.debugName, /* @__PURE__ */ new Set(["environment"]));
    this.injector = n, t.runEnvironmentInitializers && n.resolveInjectorInitializers();
  }
  destroy() {
    this.injector.destroy();
  }
  onDestroy(t) {
    this.injector.onDestroy(t);
  }
};
function Gw(e16, t, n = null) {
  return new Oa({ providers: e16, parent: t, debugName: n, runEnvironmentInitializers: true }).injector;
}
function Vh(e16) {
  return Bc(e16) ? Array.isArray(e16) || !(e16 instanceof Map) && Symbol.iterator in e16 : false;
}
function Ww(e16, t) {
  if (Array.isArray(e16)) for (let n = 0; n < e16.length; n++) t(e16[n]);
  else {
    let n = e16[Symbol.iterator](), r;
    for (; !(r = n.next()).done; ) t(r.value);
  }
}
function Bc(e16) {
  return e16 !== null && (typeof e16 == "function" || typeof e16 == "object");
}
function dt(e16, t, n) {
  return e16[t] = n;
}
function Ni(e16, t) {
  return e16[t];
}
function le(e16, t, n) {
  let r = e16[t];
  return Object.is(r, n) ? false : (e16[t] = n, true);
}
function Tn(e16, t, n, r) {
  let o = le(e16, t, n);
  return le(e16, t + 1, r) || o;
}
function Ai(e16, t, n, r, o) {
  let i = Tn(e16, t, n, r);
  return le(e16, t + 2, o) || i;
}
function kn(e16, t, n, r, o, i) {
  let s = Tn(e16, t, n, r);
  return Tn(e16, t + 2, o, i) || s;
}
function qw(e16) {
  return (e16.flags & 32) === 32;
}
function Zw(e16, t, n, r, o, i, s, a, c) {
  let u = t.consts, l = nn(t, e16, 4, s || null, a || null);
  Rc(t, n, l, Ct(u, c)), wi(t, l);
  let d = l.tView = Oc(2, l, r, o, i, t.directiveRegistry, t.pipeRegistry, null, t.schemas, u, null);
  return t.queries !== null && (t.queries.template(t, l), d.queries = t.queries.embeddedTView(l)), l;
}
function Ko(e16, t, n, r, o, i, s, a, c, u) {
  let l = n + Y, d = t.firstCreatePass ? Zw(l, t, e16, r, o, i, s, a, c) : t.data[l];
  St(d, false);
  let h = Qw(t, e16, d, n);
  vi() && Ci(t, e16, h, d), Mt(h, e16);
  let f = ah(h, e16, h, d);
  return e16[l] = f, Ti(e16, f), pw(f, d, e16), fi(d) && Nc(t, e16, d), c != null && Ac(e16, d, u), d;
}
function Yw(e16, t, n, r, o, i, s, a) {
  let c = y(), u = j(), l = Ct(u.consts, i);
  return Ko(c, u, e16, t, n, r, o, l, s, a), Yw;
}
var Qw = Jw;
function Jw(e16, t, n, r) {
  return Di(true), t[U].createComment("");
}
var mn = (function(e16) {
  return e16[e16.EarlyRead = 0] = "EarlyRead", e16[e16.Write = 1] = "Write", e16[e16.MixedReadWrite = 2] = "MixedReadWrite", e16[e16.Read = 3] = "Read", e16;
})(mn || {}), Bh = (() => {
  class e16 {
    constructor() {
      this.impl = null;
    }
    execute() {
      this.impl?.execute();
    }
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: () => new e16() });
    }
  }
  return e16;
})(), Ra = class e10 {
  constructor() {
    this.ngZone = D(ee), this.scheduler = D(_n), this.errorHandler = D(_t, { optional: true }), this.sequences = /* @__PURE__ */ new Set(), this.deferredRegistrations = /* @__PURE__ */ new Set(), this.executing = false;
  }
  static {
    this.PHASES = [mn.EarlyRead, mn.Write, mn.MixedReadWrite, mn.Read];
  }
  execute() {
    this.executing = true;
    for (let t of e10.PHASES) for (let n of this.sequences) if (!(n.erroredOrDestroyed || !n.hooks[t])) try {
      n.pipelinedValue = this.ngZone.runOutsideAngular(() => n.hooks[t](n.pipelinedValue));
    } catch (r) {
      n.erroredOrDestroyed = true, this.errorHandler?.handleError(r);
    }
    this.executing = false;
    for (let t of this.sequences) t.afterRun(), t.once && (this.sequences.delete(t), t.destroy());
    for (let t of this.deferredRegistrations) this.sequences.add(t);
    this.deferredRegistrations.size > 0 && this.scheduler.notify(7), this.deferredRegistrations.clear();
  }
  register(t) {
    this.executing ? this.deferredRegistrations.add(t) : (this.sequences.add(t), this.scheduler.notify(6));
  }
  unregister(t) {
    this.executing && this.sequences.has(t) ? (t.erroredOrDestroyed = true, t.pipelinedValue = void 0, t.once = true) : (this.sequences.delete(t), this.deferredRegistrations.delete(t));
  }
  static {
    this.\u0275prov = R({ token: e10, providedIn: "root", factory: () => new e10() });
  }
}, Fa = class {
  constructor(t, n, r, o) {
    this.impl = t, this.hooks = n, this.once = r, this.erroredOrDestroyed = false, this.pipelinedValue = void 0, this.unregisterOnDestroy = o?.onDestroy(() => this.destroy());
  }
  afterRun() {
    this.erroredOrDestroyed = false, this.pipelinedValue = void 0;
  }
  destroy() {
    this.impl.unregister(this), this.unregisterOnDestroy?.();
  }
};
function Kw(e16, t) {
  !t?.injector && cc(Kw);
  let n = t?.injector ?? D(ke);
  return Uf(n) ? (je("NgAfterRender"), $h(e16, n, t, false)) : Uh;
}
function Xw(e16, t) {
  !t?.injector && cc(Xw);
  let n = t?.injector ?? D(ke);
  return Uf(n) ? (je("NgAfterNextRender"), $h(e16, n, t, true)) : Uh;
}
function eI(e16, t) {
  if (e16 instanceof Function) {
    let n = [void 0, void 0, void 0, void 0];
    return n[t] = e16, n;
  } else return [e16.earlyRead, e16.write, e16.mixedReadWrite, e16.read];
}
function $h(e16, t, n, r) {
  let o = t.get(Bh);
  o.impl ??= t.get(Ra);
  let i = n?.phase ?? mn.MixedReadWrite, s = n?.manualCleanup !== true ? t.get(hr) : null, a = new Fa(o.impl, eI(e16, i), r, s);
  return o.impl.register(a), a;
}
var Uh = { destroy() {
} };
function tI(e16, t, n, r) {
  let o = y(), i = Nt();
  if (le(o, i, t)) {
    let s = j(), a = en();
    xD(a, o, e16, t, n, r);
  }
  return tI;
}
function $c(e16, t, n, r) {
  return le(e16, Nt(), n) ? t + q(n) + r : Z;
}
function Uc(e16, t, n, r, o, i) {
  let s = mi(), a = Tn(e16, s, n, o);
  return Rn(2), a ? t + q(n) + r + q(o) + i : Z;
}
function nI(e16, t, n, r, o, i, s, a) {
  let c = mi(), u = Ai(e16, c, n, o, s);
  return Rn(3), u ? t + q(n) + r + q(o) + i + q(s) + a : Z;
}
function rI(e16, t, n, r, o, i, s, a, c, u) {
  let l = mi(), d = kn(e16, l, n, o, s, c);
  return Rn(4), d ? t + q(n) + r + q(o) + i + q(s) + a + q(c) + u : Z;
}
function oI(e16, t, n, r, o, i, s, a, c, u, l, d, h, f, p, g) {
  let m = mi(), w = kn(e16, m, n, o, s, c);
  return w = Ai(e16, m + 4, l, h, p) || w, Rn(7), w ? t + q(n) + r + q(o) + i + q(s) + a + q(c) + u + q(l) + d + q(h) + f + q(p) + g : Z;
}
function yo(e16, t) {
  return e16 << 17 | t << 2;
}
function Xt(e16) {
  return e16 >> 17 & 32767;
}
function iI(e16) {
  return (e16 & 2) == 2;
}
function sI(e16, t) {
  return e16 & 131071 | t << 17;
}
function Pa(e16) {
  return e16 | 2;
}
function xn(e16) {
  return (e16 & 131068) >> 2;
}
function ks(e16, t) {
  return e16 & -131069 | t << 2;
}
function aI(e16) {
  return (e16 & 1) === 1;
}
function ka(e16) {
  return e16 | 1;
}
function cI(e16, t, n, r, o, i) {
  let s = i ? t.classBindings : t.styleBindings, a = Xt(s), c = xn(s);
  e16[r] = n;
  let u = false, l;
  if (Array.isArray(n)) {
    let d = n;
    l = d[1], (l === null || dr(d, l) > 0) && (u = true);
  } else l = n;
  if (o) if (c !== 0) {
    let h = Xt(e16[a + 1]);
    e16[r + 1] = yo(h, a), h !== 0 && (e16[h + 1] = ks(e16[h + 1], r)), e16[a + 1] = sI(e16[a + 1], r);
  } else e16[r + 1] = yo(a, 0), a !== 0 && (e16[a + 1] = ks(e16[a + 1], r)), a = r;
  else e16[r + 1] = yo(c, 0), a === 0 ? a = r : e16[c + 1] = ks(e16[c + 1], r), c = r;
  u && (e16[r + 1] = Pa(e16[r + 1])), Jl(e16, l, r, true), Jl(e16, l, r, false), uI(t, l, e16, r, i), s = yo(a, c), i ? t.classBindings = s : t.styleBindings = s;
}
function uI(e16, t, n, r, o) {
  let i = o ? e16.residualClasses : e16.residualStyles;
  i != null && typeof t == "string" && dr(i, t) >= 0 && (n[r + 1] = ka(n[r + 1]));
}
function Jl(e16, t, n, r) {
  let o = e16[n + 1], i = t === null, s = r ? Xt(o) : xn(o), a = false;
  for (; s !== 0 && (a === false || i); ) {
    let c = e16[s], u = e16[s + 1];
    lI(c, t) && (a = true, e16[s + 1] = r ? ka(u) : Pa(u)), s = r ? Xt(u) : xn(u);
  }
  a && (e16[n + 1] = r ? Pa(o) : ka(o));
}
function lI(e16, t) {
  return e16 === null || t == null || (Array.isArray(e16) ? e16[1] : e16) === t ? true : Array.isArray(e16) && typeof t == "string" ? dr(e16, t) >= 0 : false;
}
var X = { textEnd: 0, key: 0, keyEnd: 0, value: 0, valueEnd: 0 };
function Hh(e16) {
  return e16.substring(X.key, X.keyEnd);
}
function dI(e16) {
  return e16.substring(X.value, X.valueEnd);
}
function fI(e16) {
  return Wh(e16), zh(e16, Sn(e16, 0, X.textEnd));
}
function zh(e16, t) {
  let n = X.textEnd;
  return n === t ? -1 : (t = X.keyEnd = pI(e16, X.key = t, n), Sn(e16, t, n));
}
function hI(e16) {
  return Wh(e16), Gh(e16, Sn(e16, 0, X.textEnd));
}
function Gh(e16, t) {
  let n = X.textEnd, r = X.key = Sn(e16, t, n);
  return n === r ? -1 : (r = X.keyEnd = gI(e16, r, n), r = Kl(e16, r, n, 58), r = X.value = Sn(e16, r, n), r = X.valueEnd = mI(e16, r, n), Kl(e16, r, n, 59));
}
function Wh(e16) {
  X.key = 0, X.keyEnd = 0, X.value = 0, X.valueEnd = 0, X.textEnd = e16.length;
}
function Sn(e16, t, n) {
  for (; t < n && e16.charCodeAt(t) <= 32; ) t++;
  return t;
}
function pI(e16, t, n) {
  for (; t < n && e16.charCodeAt(t) > 32; ) t++;
  return t;
}
function gI(e16, t, n) {
  let r;
  for (; t < n && ((r = e16.charCodeAt(t)) === 45 || r === 95 || (r & -33) >= 65 && (r & -33) <= 90 || r >= 48 && r <= 57); ) t++;
  return t;
}
function Kl(e16, t, n, r) {
  return t = Sn(e16, t, n), t < n && t++, t;
}
function mI(e16, t, n) {
  let r = -1, o = -1, i = -1, s = t, a = s;
  for (; s < n; ) {
    let c = e16.charCodeAt(s++);
    if (c === 59) return a;
    c === 34 || c === 39 ? a = s = Xl(e16, c, s, n) : t === s - 4 && i === 85 && o === 82 && r === 76 && c === 40 ? a = s = Xl(e16, 41, s, n) : c > 32 && (a = s), i = o, o = r, r = c & -33;
  }
  return a;
}
function Xl(e16, t, n, r) {
  let o = -1, i = n;
  for (; i < r; ) {
    let s = e16.charCodeAt(i++);
    if (s == t && o !== 92) return i;
    s == 92 && o === 92 ? o = 0 : o = s;
  }
  throw new Error();
}
function yI(e16, t, n) {
  let r = y(), o = Nt();
  if (le(r, o, t)) {
    let i = j(), s = en();
    Pn(i, s, r, e16, t, r[U], n, false);
  }
  return yI;
}
function La(e16, t, n, r, o) {
  let i = t.inputs, s = o ? "class" : "style";
  Fc(e16, n, i[s], s, r);
}
function qh(e16, t, n) {
  return Zh(e16, t, n, false), qh;
}
function vI(e16, t) {
  return Zh(e16, t, null, true), vI;
}
function fR(e16) {
  Oi(Jh, DI, e16, false);
}
function DI(e16, t) {
  for (let n = hI(t); n >= 0; n = Gh(t, n)) Jh(e16, Hh(t), dI(t));
}
function hR(e16) {
  Oi(_I, Hc, e16, true);
}
function Hc(e16, t) {
  for (let n = fI(t); n >= 0; n = zh(t, n)) Nn(e16, Hh(t), true);
}
function Zh(e16, t, n, r) {
  let o = y(), i = j(), s = Rn(2);
  if (i.firstUpdatePass && Qh(i, e16, s, r), t !== Z && le(o, s, t)) {
    let a = i.data[De()];
    Kh(i, a, o, o[U], e16, o[s + 1] = TI(t, n), r, s);
  }
}
function Oi(e16, t, n, r) {
  let o = j(), i = Rn(2);
  o.firstUpdatePass && Qh(o, null, i, r);
  let s = y();
  if (n !== Z && le(s, i, n)) {
    let a = o.data[De()];
    if (Xh(a, r) && !Yh(o, i)) {
      let c = r ? a.classesWithoutHost : a.stylesWithoutHost;
      c !== null && (n = Us(c, n || "")), La(o, a, s, n, r);
    } else MI(o, a, s, s[U], s[i + 1], s[i + 1] = CI(e16, t, n), r, i);
  }
}
function Yh(e16, t) {
  return t >= e16.expandoStartIndex;
}
function Qh(e16, t, n, r) {
  let o = e16.data;
  if (o[n + 1] === null) {
    let i = o[De()], s = Yh(e16, n);
    Xh(i, r) && t === null && !s && (t = false), t = wI(o, i, t, r), cI(o, i, t, n, s, r);
  }
}
function wI(e16, t, n, r) {
  let o = mc(e16), i = r ? t.residualClasses : t.residualStyles;
  if (o === null) (r ? t.classBindings : t.styleBindings) === 0 && (n = Ls(null, e16, t, n, r), n = cr(n, t.attrs, r), i = null);
  else {
    let s = t.directiveStylingLast;
    if (s === -1 || e16[s] !== o) if (n = Ls(o, e16, t, n, r), i === null) {
      let c = II(e16, t, r);
      c !== void 0 && Array.isArray(c) && (c = Ls(null, e16, t, c[1], r), c = cr(c, t.attrs, r), EI(e16, t, r, c));
    } else i = bI(e16, t, r);
  }
  return i !== void 0 && (r ? t.residualClasses = i : t.residualStyles = i), n;
}
function II(e16, t, n) {
  let r = n ? t.classBindings : t.styleBindings;
  if (xn(r) !== 0) return e16[Xt(r)];
}
function EI(e16, t, n, r) {
  let o = n ? t.classBindings : t.styleBindings;
  e16[Xt(o)] = r;
}
function bI(e16, t, n) {
  let r, o = t.directiveEnd;
  for (let i = 1 + t.directiveStylingLast; i < o; i++) {
    let s = e16[i].hostAttrs;
    r = cr(r, s, n);
  }
  return cr(r, t.attrs, n);
}
function Ls(e16, t, n, r, o) {
  let i = null, s = n.directiveEnd, a = n.directiveStylingLast;
  for (a === -1 ? a = n.directiveStart : a++; a < s && (i = t[a], r = cr(r, i.hostAttrs, o), i !== e16); ) a++;
  return e16 !== null && (n.directiveStylingLast = a), r;
}
function cr(e16, t, n) {
  let r = n ? 1 : 2, o = -1;
  if (t !== null) for (let i = 0; i < t.length; i++) {
    let s = t[i];
    typeof s == "number" ? o = s : o === r && (Array.isArray(e16) || (e16 = e16 === void 0 ? [] : ["", e16]), Nn(e16, s, n ? true : t[++i]));
  }
  return e16 === void 0 ? null : e16;
}
function CI(e16, t, n) {
  if (n == null || n === "") return fe;
  let r = [], o = tn(n);
  if (Array.isArray(o)) for (let i = 0; i < o.length; i++) e16(r, o[i], true);
  else if (typeof o == "object") for (let i in o) o.hasOwnProperty(i) && e16(r, i, o[i]);
  else typeof o == "string" && t(r, o);
  return r;
}
function Jh(e16, t, n) {
  Nn(e16, t, tn(n));
}
function _I(e16, t, n) {
  let r = String(t);
  r !== "" && !r.includes(" ") && Nn(e16, r, n);
}
function MI(e16, t, n, r, o, i, s, a) {
  o === Z && (o = fe);
  let c = 0, u = 0, l = 0 < o.length ? o[0] : null, d = 0 < i.length ? i[0] : null;
  for (; l !== null || d !== null; ) {
    let h = c < o.length ? o[c + 1] : void 0, f = u < i.length ? i[u + 1] : void 0, p = null, g;
    l === d ? (c += 2, u += 2, h !== f && (p = d, g = f)) : d === null || l !== null && l < d ? (c += 2, p = l) : (u += 2, p = d, g = f), p !== null && Kh(e16, t, n, r, p, g, s, a), l = c < o.length ? o[c] : null, d = u < i.length ? i[u] : null;
  }
}
function Kh(e16, t, n, r, o, i, s, a) {
  if (!(t.type & 3)) return;
  let c = e16.data, u = c[a + 1], l = aI(u) ? ed(c, t, n, o, xn(u), s) : void 0;
  if (!Xo(l)) {
    Xo(i) || iI(u) && (i = ed(c, null, n, o, a, s));
    let d = Yd(De(), n);
    iD(r, s, d, o, i);
  }
}
function ed(e16, t, n, r, o, i) {
  let s = t === null, a;
  for (; o > 0; ) {
    let c = e16[o], u = Array.isArray(c), l = u ? c[1] : c, d = l === null, h = n[o + 1];
    h === Z && (h = d ? fe : void 0);
    let f = d ? xs(h, r) : l === r ? h : void 0;
    if (u && !Xo(f) && (f = xs(c, r)), Xo(f) && (a = f, s)) return a;
    let p = e16[o + 1];
    o = s ? Xt(p) : xn(p);
  }
  if (t !== null) {
    let c = i ? t.residualClasses : t.residualStyles;
    c != null && (a = xs(c, r));
  }
  return a;
}
function Xo(e16) {
  return e16 !== void 0;
}
function TI(e16, t) {
  return e16 == null || e16 === "" || (typeof t == "string" ? e16 = e16 + t : typeof e16 == "object" && (e16 = he(tn(e16)))), e16;
}
function Xh(e16, t) {
  return (e16.flags & (t ? 8 : 16)) !== 0;
}
function pR(e16, t, n) {
  let r = y(), o = $c(r, e16, t, n);
  Oi(Nn, Hc, o, true);
}
function gR(e16, t, n, r, o) {
  let i = y(), s = Uc(i, e16, t, n, r, o);
  Oi(Nn, Hc, s, true);
}
var ja = class {
  destroy(t) {
  }
  updateValue(t, n) {
  }
  swap(t, n) {
    let r = Math.min(t, n), o = Math.max(t, n), i = this.detach(o);
    if (o - r > 1) {
      let s = this.detach(r);
      this.attach(r, i), this.attach(o, s);
    } else this.attach(r, i);
  }
  move(t, n) {
    this.attach(n, this.detach(t));
  }
};
function js(e16, t, n, r, o) {
  return e16 === n && Object.is(t, r) ? 1 : Object.is(o(e16, t), o(n, r)) ? -1 : 0;
}
function xI(e16, t, n) {
  let r, o, i = 0, s = e16.length - 1, a = void 0;
  if (Array.isArray(t)) {
    let c = t.length - 1;
    for (; i <= s && i <= c; ) {
      let u = e16.at(i), l = t[i], d = js(i, u, i, l, n);
      if (d !== 0) {
        d < 0 && e16.updateValue(i, l), i++;
        continue;
      }
      let h = e16.at(s), f = t[c], p = js(s, h, c, f, n);
      if (p !== 0) {
        p < 0 && e16.updateValue(s, f), s--, c--;
        continue;
      }
      let g = n(i, u), m = n(s, h), w = n(i, l);
      if (Object.is(w, m)) {
        let A = n(c, f);
        Object.is(A, g) ? (e16.swap(i, s), e16.updateValue(s, f), c--, s--) : e16.move(s, i), e16.updateValue(i, l), i++;
        continue;
      }
      if (r ??= new ei(), o ??= nd(e16, i, s, n), Va(e16, r, i, w)) e16.updateValue(i, l), i++, s++;
      else if (o.has(w)) r.set(g, e16.detach(i)), s--;
      else {
        let A = e16.create(i, t[i]);
        e16.attach(i, A), i++, s++;
      }
    }
    for (; i <= c; ) td(e16, r, n, i, t[i]), i++;
  } else if (t != null) {
    let c = t[Symbol.iterator](), u = c.next();
    for (; !u.done && i <= s; ) {
      let l = e16.at(i), d = u.value, h = js(i, l, i, d, n);
      if (h !== 0) h < 0 && e16.updateValue(i, d), i++, u = c.next();
      else {
        r ??= new ei(), o ??= nd(e16, i, s, n);
        let f = n(i, d);
        if (Va(e16, r, i, f)) e16.updateValue(i, d), i++, s++, u = c.next();
        else if (!o.has(f)) e16.attach(i, e16.create(i, d)), i++, s++, u = c.next();
        else {
          let p = n(i, l);
          r.set(p, e16.detach(i)), s--;
        }
      }
    }
    for (; !u.done; ) td(e16, r, n, e16.length, u.value), u = c.next();
  }
  for (; i <= s; ) e16.destroy(e16.detach(s--));
  r?.forEach((c) => {
    e16.destroy(c);
  });
}
function Va(e16, t, n, r) {
  return t !== void 0 && t.has(r) ? (e16.attach(n, t.get(r)), t.delete(r), true) : false;
}
function td(e16, t, n, r, o) {
  if (Va(e16, t, r, n(r, o))) e16.updateValue(r, o);
  else {
    let i = e16.create(r, o);
    e16.attach(r, i);
  }
}
function nd(e16, t, n, r) {
  let o = /* @__PURE__ */ new Set();
  for (let i = t; i <= n; i++) o.add(r(i, e16.at(i)));
  return o;
}
var ei = class {
  constructor() {
    this.kvMap = /* @__PURE__ */ new Map(), this._vMap = void 0;
  }
  has(t) {
    return this.kvMap.has(t);
  }
  delete(t) {
    if (!this.has(t)) return false;
    let n = this.kvMap.get(t);
    return this._vMap !== void 0 && this._vMap.has(n) ? (this.kvMap.set(t, this._vMap.get(n)), this._vMap.delete(n)) : this.kvMap.delete(t), true;
  }
  get(t) {
    return this.kvMap.get(t);
  }
  set(t, n) {
    if (this.kvMap.has(t)) {
      let r = this.kvMap.get(t);
      this._vMap === void 0 && (this._vMap = /* @__PURE__ */ new Map());
      let o = this._vMap;
      for (; o.has(r); ) r = o.get(r);
      o.set(r, n);
    } else this.kvMap.set(t, n);
  }
  forEach(t) {
    for (let [n, r] of this.kvMap) if (t(r, n), this._vMap !== void 0) {
      let o = this._vMap;
      for (; o.has(r); ) r = o.get(r), t(r, n);
    }
  }
};
function mR(e16, t) {
  je("NgControlFlow");
  let n = y(), r = Nt(), o = n[r] !== Z ? n[r] : -1, i = o !== -1 ? ti(n, Y + o) : void 0, s = 0;
  if (le(n, r, e16)) {
    let a = N(null);
    try {
      if (i !== void 0 && ph(i, s), e16 !== -1) {
        let c = Y + e16, u = ti(n, c), l = Ha(n[_], c), d = Cn(u, l.tView.ssrId), h = yr(n, l, t, { dehydratedView: d });
        vr(u, h, s, bn(l, d));
      }
    } finally {
      N(a);
    }
  } else if (i !== void 0) {
    let a = hh(i, s);
    a !== void 0 && (a[ae] = t);
  }
}
var Ba = class {
  constructor(t, n, r) {
    this.lContainer = t, this.$implicit = n, this.$index = r;
  }
  get $count() {
    return this.lContainer.length - ce;
  }
};
function yR(e16) {
  return e16;
}
function vR(e16, t) {
  return t;
}
var $a = class {
  constructor(t, n, r) {
    this.hasEmptyBlock = t, this.trackByFn = n, this.liveCollection = r;
  }
};
function DR(e16, t, n, r, o, i, s, a, c, u, l, d, h) {
  je("NgControlFlow");
  let f = y(), p = j(), g = c !== void 0, m = y(), w = a ? s.bind(m[ve][ae]) : s, A = new $a(g, w);
  m[Y + e16] = A, Ko(f, p, e16 + 1, t, n, r, o, Ct(p.consts, i)), g && Ko(f, p, e16 + 2, c, u, l, d, Ct(p.consts, h));
}
var Ua = class extends ja {
  constructor(t, n, r) {
    super(), this.lContainer = t, this.hostLView = n, this.templateTNode = r, this.operationsCounter = void 0, this.needsIndexUpdate = false;
  }
  get length() {
    return this.lContainer.length - ce;
  }
  at(t) {
    return this.getLView(t)[ae].$implicit;
  }
  attach(t, n) {
    let r = n[wn];
    this.needsIndexUpdate ||= t !== this.length, vr(this.lContainer, n, t, bn(this.templateTNode, r));
  }
  detach(t) {
    return this.needsIndexUpdate ||= t !== this.length - 1, SI(this.lContainer, t);
  }
  create(t, n) {
    let r = Cn(this.lContainer, this.templateTNode.tView.ssrId), o = yr(this.hostLView, this.templateTNode, new Ba(this.lContainer, n, t), { dehydratedView: r });
    return this.operationsCounter?.recordCreate(), o;
  }
  destroy(t) {
    bi(t[_], t), this.operationsCounter?.recordDestroy();
  }
  updateValue(t, n) {
    this.getLView(t)[ae].$implicit = n;
  }
  reset() {
    this.needsIndexUpdate = false, this.operationsCounter?.reset();
  }
  updateIndexes() {
    if (this.needsIndexUpdate) for (let t = 0; t < this.length; t++) this.getLView(t)[ae].$index = t;
  }
  getLView(t) {
    return NI(this.lContainer, t);
  }
};
function wR(e16) {
  let t = N(null), n = De();
  try {
    let r = y(), o = r[_], i = r[n], s = n + 1, a = ti(r, s);
    if (i.liveCollection === void 0) {
      let u = Ha(o, s);
      i.liveCollection = new Ua(a, r, u);
    } else i.liveCollection.reset();
    let c = i.liveCollection;
    if (xI(c, e16, i.trackByFn), c.updateIndexes(), i.hasEmptyBlock) {
      let u = Nt(), l = c.length === 0;
      if (le(r, u, l)) {
        let d = n + 2, h = ti(r, d);
        if (l) {
          let f = Ha(o, d), p = Cn(h, f.tView.ssrId), g = yr(r, f, void 0, { dehydratedView: p });
          vr(h, g, 0, bn(f, p));
        } else ph(h, 0);
      }
    }
  } finally {
    N(t);
  }
}
function ti(e16, t) {
  return e16[t];
}
function SI(e16, t) {
  return ar(e16, t);
}
function NI(e16, t) {
  return hh(e16, t);
}
function Ha(e16, t) {
  return fc(e16, t);
}
function AI(e16, t, n, r, o, i) {
  let s = t.consts, a = Ct(s, o), c = nn(t, e16, 2, r, a);
  return Rc(t, n, c, Ct(s, i)), c.attrs !== null && Wo(c, c.attrs, false), c.mergedAttrs !== null && Wo(c, c.mergedAttrs, true), t.queries !== null && t.queries.elementStart(t, c), c;
}
function ep(e16, t, n, r) {
  let o = y(), i = j(), s = Y + e16, a = o[U], c = i.firstCreatePass ? AI(s, i, o, t, n, r) : i.data[s], u = RI(i, o, c, a, t, e16);
  o[s] = u;
  let l = fi(c);
  return St(c, true), Xf(a, u, c), !qw(c) && vi() && Ci(i, o, u, c), vy() === 0 && Mt(u, o), Dy(), l && (Nc(i, o, c), Sc(i, c, o)), r !== null && Ac(o, c), ep;
}
function tp() {
  let e16 = te();
  pc() ? gc() : (e16 = e16.parent, St(e16, false));
  let t = e16;
  Iy(t) && Ey(), wy();
  let n = j();
  return n.firstCreatePass && (wi(n, e16), lc(e16) && n.queries.elementEnd(e16)), t.classesWithoutHost != null && Py(t) && La(n, t, y(), t.classesWithoutHost, true), t.stylesWithoutHost != null && ky(t) && La(n, t, y(), t.stylesWithoutHost, false), tp;
}
function OI(e16, t, n, r) {
  return ep(e16, t, n, r), tp(), OI;
}
var RI = (e16, t, n, r, o, i) => (Di(true), Hf(r, o, Ay()));
function FI(e16, t, n, r, o) {
  let i = t.consts, s = Ct(i, r), a = nn(t, e16, 8, "ng-container", s);
  s !== null && Wo(a, s, true);
  let c = Ct(i, o);
  return Rc(t, n, a, c), t.queries !== null && t.queries.elementStart(t, a), a;
}
function np(e16, t, n) {
  let r = y(), o = j(), i = e16 + Y, s = o.firstCreatePass ? FI(i, o, r, t, n) : o.data[i];
  St(s, true);
  let a = kI(o, r, s, e16);
  return r[i] = a, vi() && Ci(o, r, a, s), Mt(a, r), fi(s) && (Nc(o, r, s), Sc(o, s, r)), n != null && Ac(r, s), np;
}
function rp() {
  let e16 = te(), t = j();
  return pc() ? gc() : (e16 = e16.parent, St(e16, false)), t.firstCreatePass && (wi(t, e16), lc(e16) && t.queries.elementEnd(e16)), rp;
}
function PI(e16, t, n) {
  return np(e16, t, n), rp(), PI;
}
var kI = (e16, t, n, r) => (Di(true), Gv(t[U], ""));
function IR() {
  return y();
}
function LI(e16, t, n) {
  let r = y(), o = Nt();
  if (le(r, o, t)) {
    let i = j(), s = en();
    Pn(i, s, r, e16, t, r[U], n, true);
  }
  return LI;
}
function jI(e16, t, n) {
  let r = y(), o = Nt();
  if (le(r, o, t)) {
    let i = j(), s = en(), a = mc(i.data), c = dh(a, s, r);
    Pn(i, s, r, e16, t, c, n, true);
  }
  return jI;
}
var Ut = void 0;
function VI(e16) {
  let t = e16, n = Math.floor(Math.abs(e16)), r = e16.toString().replace(/^[^.]*\.?/, "").length;
  return n === 1 && r === 0 ? 1 : 5;
}
var BI = ["en", [["a", "p"], ["AM", "PM"], Ut], [["AM", "PM"], Ut, Ut], [["S", "M", "T", "W", "T", "F", "S"], ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]], Ut, [["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]], Ut, [["B", "A"], ["BC", "AD"], ["Before Christ", "Anno Domini"]], 0, [6, 0], ["M/d/yy", "MMM d, y", "MMMM d, y", "EEEE, MMMM d, y"], ["h:mm a", "h:mm:ss a", "h:mm:ss a z", "h:mm:ss a zzzz"], ["{1}, {0}", Ut, "{1} 'at' {0}", Ut], [".", ",", ";", "%", "+", "-", "E", "\xD7", "\u2030", "\u221E", "NaN", ":"], ["#,##0.###", "#,##0%", "\xA4#,##0.00", "#E0"], "USD", "$", "US Dollar", {}, "ltr", VI], Vs = {};
function we(e16) {
  let t = $I(e16), n = rd(t);
  if (n) return n;
  let r = t.split("-")[0];
  if (n = rd(r), n) return n;
  if (r === "en") return BI;
  throw new C(701, false);
}
function rd(e16) {
  return e16 in Vs || (Vs[e16] = et.ng && et.ng.common && et.ng.common.locales && et.ng.common.locales[e16]), Vs[e16];
}
var G = (function(e16) {
  return e16[e16.LocaleId = 0] = "LocaleId", e16[e16.DayPeriodsFormat = 1] = "DayPeriodsFormat", e16[e16.DayPeriodsStandalone = 2] = "DayPeriodsStandalone", e16[e16.DaysFormat = 3] = "DaysFormat", e16[e16.DaysStandalone = 4] = "DaysStandalone", e16[e16.MonthsFormat = 5] = "MonthsFormat", e16[e16.MonthsStandalone = 6] = "MonthsStandalone", e16[e16.Eras = 7] = "Eras", e16[e16.FirstDayOfWeek = 8] = "FirstDayOfWeek", e16[e16.WeekendRange = 9] = "WeekendRange", e16[e16.DateFormat = 10] = "DateFormat", e16[e16.TimeFormat = 11] = "TimeFormat", e16[e16.DateTimeFormat = 12] = "DateTimeFormat", e16[e16.NumberSymbols = 13] = "NumberSymbols", e16[e16.NumberFormats = 14] = "NumberFormats", e16[e16.CurrencyCode = 15] = "CurrencyCode", e16[e16.CurrencySymbol = 16] = "CurrencySymbol", e16[e16.CurrencyName = 17] = "CurrencyName", e16[e16.Currencies = 18] = "Currencies", e16[e16.Directionality = 19] = "Directionality", e16[e16.PluralCase = 20] = "PluralCase", e16[e16.ExtraData = 21] = "ExtraData", e16;
})(G || {});
function $I(e16) {
  return e16.toLowerCase().replace(/_/g, "-");
}
var ni = "en-US";
var UI = ni;
function HI(e16) {
  typeof e16 == "string" && (UI = e16.toLowerCase().replace(/_/g, "-"));
}
var zI = (e16, t, n) => {
};
function GI(e16, t, n, r) {
  let o = y(), i = j(), s = te();
  return zc(i, o, o[U], s, e16, t, r), GI;
}
function WI(e16, t) {
  let n = te(), r = y(), o = j(), i = mc(o.data), s = dh(i, n, r);
  return zc(o, r, s, n, e16, t), WI;
}
function qI(e16, t, n, r) {
  let o = e16.cleanup;
  if (o != null) for (let i = 0; i < o.length - 1; i += 2) {
    let s = o[i];
    if (s === n && o[i + 1] === r) {
      let a = t[Ao], c = o[i + 2];
      return a.length > c ? a[c] : null;
    }
    typeof s == "string" && (i += 2);
  }
  return null;
}
function zc(e16, t, n, r, o, i, s) {
  let a = fi(r), u = e16.firstCreatePass && lh(e16), l = t[ae], d = uh(t), h = true;
  if (r.type & 3 || s) {
    let g = xe(r, t), m = s ? s(g) : g, w = d.length, A = s ? (W) => s(Ze(W[r.index])) : r.index, k = null;
    if (!s && a && (k = qI(e16, t, o, r.index)), k !== null) {
      let W = k.__ngLastListenerFn__ || k;
      W.__ngNextListenerFn__ = i, k.__ngLastListenerFn__ = i, h = false;
    } else {
      i = id(r, t, l, i), zI(g, o, i);
      let W = n.listen(m, o, i);
      d.push(i, W), u && u.push(o, A, w, w + 1);
    }
  } else i = id(r, t, l, i);
  let f = r.outputs, p;
  if (h && f !== null && (p = f[o])) {
    let g = p.length;
    if (g) for (let m = 0; m < g; m += 2) {
      let w = p[m], A = p[m + 1], ne = t[w][A].subscribe(i), J = d.length;
      d.push(i, ne), u && u.push(o, r.index, J, -(J + 1));
    }
  }
}
function od(e16, t, n, r) {
  let o = N(null);
  try {
    return ze(6, t, n), n(r) !== false;
  } catch (i) {
    return fh(e16, i), false;
  } finally {
    ze(7, t, n), N(o);
  }
}
function id(e16, t, n, r) {
  return function o(i) {
    if (i === Function) return r;
    let s = e16.componentOffset > -1 ? xt(e16.index, t) : t;
    kc(s, 5);
    let a = od(t, n, r, i), c = o.__ngNextListenerFn__;
    for (; c; ) a = od(t, n, c, i) && a, c = c.__ngNextListenerFn__;
    return a;
  };
}
function ER(e16 = 1) {
  return Sy(e16);
}
function ZI(e16, t) {
  let n = null, r = Vm(e16);
  for (let o = 0; o < t.length; o++) {
    let i = t[o];
    if (i === "*") {
      n = o;
      continue;
    }
    if (r === null ? Nd(e16, i, true) : Um(r, i)) return o;
  }
  return n;
}
function bR(e16) {
  let t = y()[ve][ye];
  if (!t.projection) {
    let n = e16 ? e16.length : 1, r = t.projection = Nm(n, null), o = r.slice(), i = t.child;
    for (; i !== null; ) {
      if (i.type !== 128) {
        let s = e16 ? ZI(i, e16) : 0;
        s !== null && (o[s] ? o[s].projectionNext = i : r[s] = i, o[s] = i);
      }
      i = i.next;
    }
  }
}
function CR(e16, t = 0, n, r, o, i) {
  let s = y(), a = j(), c = r ? e16 + 1 : null;
  c !== null && Ko(s, a, c, r, o, i, null, n);
  let u = nn(a, Y + e16, 16, null, n || null);
  u.projection === null && (u.projection = t), gc();
  let d = !s[wn] || tf();
  s[ve][ye].projection[u.projection] === null && c !== null ? YI(s, a, c) : d && (u.flags & 32) !== 32 && rD(a, s, u);
}
function YI(e16, t, n) {
  let r = Y + n, o = t.data[r], i = e16[r], s = Cn(i, o.tView.ssrId), a = yr(e16, o, void 0, { dehydratedView: s });
  vr(i, a, 0, bn(o, s));
}
function QI(e16, t, n) {
  return op(e16, "", t, "", n), QI;
}
function op(e16, t, n, r, o) {
  let i = y(), s = $c(i, t, n, r);
  if (s !== Z) {
    let a = j(), c = en();
    Pn(a, c, i, e16, s, i[U], o, false);
  }
  return op;
}
function JI(e16, t, n, r, o, i, s) {
  let a = y(), c = Uc(a, t, n, r, o, i);
  if (c !== Z) {
    let u = j(), l = en();
    Pn(u, l, a, e16, c, a[U], s, false);
  }
  return JI;
}
function _R(e16, t, n, r) {
  Sh(e16, t, n, r);
}
function MR(e16, t, n) {
  xh(e16, t, n);
}
function TR(e16) {
  let t = y(), n = j(), r = yc();
  yi(r + 1);
  let o = jc(n, r);
  if (e16.dirty && py(t) === ((o.metadata.flags & 2) === 2)) {
    if (o.matches === null) e16.reset([]);
    else {
      let i = Ah(t, r);
      e16.reset(i, Mf), e16.notifyOnChanges();
    }
    return true;
  }
  return false;
}
function xR() {
  return Lc(y(), yc());
}
function SR(e16, t, n, r, o) {
  kh(t, Sh(e16, n, r, o));
}
function NR(e16, t, n, r) {
  kh(e16, xh(t, n, r));
}
function AR(e16 = 1) {
  yi(yc() + e16);
}
function Gc(e16, t, n, r) {
  n >= e16.data.length && (e16.data[n] = null, e16.blueprint[n] = null), t[n] = r;
}
function OR(e16) {
  let t = rf();
  return hi(t, Y + e16);
}
function RR(e16, t = "") {
  let n = y(), r = j(), o = e16 + Y, i = r.firstCreatePass ? nn(r, o, 1, t, null) : r.data[o], s = KI(r, n, i, t, e16);
  n[o] = s, vi() && Ci(r, n, s, i), St(i, false);
}
var KI = (e16, t, n, r, o) => (Di(true), Hv(t[U], r));
function XI(e16) {
  return ip("", e16, ""), XI;
}
function ip(e16, t, n) {
  let r = y(), o = $c(r, e16, t, n);
  return o !== Z && mr(r, De(), o), ip;
}
function eE(e16, t, n, r, o) {
  let i = y(), s = Uc(i, e16, t, n, r, o);
  return s !== Z && mr(i, De(), s), eE;
}
function tE(e16, t, n, r, o, i, s) {
  let a = y(), c = nI(a, e16, t, n, r, o, i, s);
  return c !== Z && mr(a, De(), c), tE;
}
function nE(e16, t, n, r, o, i, s, a, c) {
  let u = y(), l = rI(u, e16, t, n, r, o, i, s, a, c);
  return l !== Z && mr(u, De(), l), nE;
}
function rE(e16, t, n, r, o, i, s, a, c, u, l, d, h, f, p) {
  let g = y(), m = oI(g, e16, t, n, r, o, i, s, a, c, u, l, d, h, f, p);
  return m !== Z && mr(g, De(), m), rE;
}
function oE(e16, t, n) {
  Rh(t) && (t = t());
  let r = y(), o = Nt();
  if (le(r, o, t)) {
    let i = j(), s = en();
    Pn(i, s, r, e16, t, r[U], n, false);
  }
  return oE;
}
function FR(e16, t) {
  let n = Rh(e16);
  return n && e16.set(t), n;
}
function iE(e16, t) {
  let n = y(), r = j(), o = te();
  return zc(r, n, n[U], o, e16, t), iE;
}
var sp = {};
function sE(e16) {
  let t = j(), n = y(), r = e16 + Y, o = nn(t, r, 128, null, null);
  return St(o, false), Gc(t, n, r, sp), sE;
}
function PR(e16) {
  je("NgLet");
  let t = j(), n = y(), r = De();
  return Gc(t, n, r, e16), e16;
}
function kR(e16) {
  let t = rf(), n = hi(t, Y + e16);
  if (n === sp) throw new C(314, false);
  return n;
}
function aE(e16, t, n) {
  let r = j();
  if (r.firstCreatePass) {
    let o = ot(e16);
    za(n, r.data, r.blueprint, o, true), za(t, r.data, r.blueprint, o, false);
  }
}
function za(e16, t, n, r, o) {
  if (e16 = oe(e16), Array.isArray(e16)) for (let i = 0; i < e16.length; i++) za(e16[i], t, n, r, o);
  else {
    let i = j(), s = y(), a = te(), c = Dn(e16) ? e16 : oe(e16.provide), u = Bd(e16), l = a.providerIndexes & 1048575, d = a.directiveStart, h = a.providerIndexes >> 20;
    if (Dn(e16) || !e16.multi) {
      let f = new Yt(u, o, B), p = $s(c, t, o ? l : l + h, d);
      p === -1 ? (na(Lo(a, s), i, c), Bs(i, e16, t.length), t.push(c), a.directiveStart++, a.directiveEnd++, o && (a.providerIndexes += 1048576), n.push(f), s.push(f)) : (n[p] = f, s[p] = f);
    } else {
      let f = $s(c, t, l + h, d), p = $s(c, t, l, l + h), g = f >= 0 && n[f], m = p >= 0 && n[p];
      if (o && !m || !o && !g) {
        na(Lo(a, s), i, c);
        let w = lE(o ? uE : cE, n.length, o, r, u);
        !o && m && (n[p].providerFactory = w), Bs(i, e16, t.length, 0), t.push(c), a.directiveStart++, a.directiveEnd++, o && (a.providerIndexes += 1048576), n.push(w), s.push(w);
      } else {
        let w = ap(n[o ? p : f], u, !o && r);
        Bs(i, e16, f > -1 ? f : p, w);
      }
      !o && r && m && n[p].componentProviders++;
    }
  }
}
function Bs(e16, t, n, r) {
  let o = Dn(t), i = ey(t);
  if (o || i) {
    let c = (i ? oe(t.useClass) : t).prototype.ngOnDestroy;
    if (c) {
      let u = e16.destroyHooks || (e16.destroyHooks = []);
      if (!o && t.multi) {
        let l = u.indexOf(n);
        l === -1 ? u.push(n, [r, c]) : u[l + 1].push(r, c);
      } else u.push(n, c);
    }
  }
}
function ap(e16, t, n) {
  return n && e16.componentProviders++, e16.multi.push(t) - 1;
}
function $s(e16, t, n, r) {
  for (let o = n; o < r; o++) if (t[o] === e16) return o;
  return -1;
}
function cE(e16, t, n, r) {
  return Ga(this.multi, []);
}
function uE(e16, t, n, r) {
  let o = this.multi, i;
  if (this.providerFactory) {
    let s = this.providerFactory.componentProviders, a = Qt(n, n[_], this.providerFactory.index, r);
    i = a.slice(0, s), Ga(o, i);
    for (let c = s; c < a.length; c++) i.push(a[c]);
  } else i = [], Ga(o, i);
  return i;
}
function Ga(e16, t) {
  for (let n = 0; n < e16.length; n++) {
    let r = e16[n];
    t.push(r());
  }
  return t;
}
function lE(e16, t, n, r, o) {
  let i = new Yt(e16, n, B);
  return i.multi = [], i.index = t, i.componentProviders = 0, ap(i, o, r && !n), i;
}
function LR(e16, t = []) {
  return (n) => {
    n.providersResolver = (r, o) => aE(r, o ? o(e16) : e16, t);
  };
}
var dE = (() => {
  class e16 {
    constructor(n) {
      this._injector = n, this.cachedInjectors = /* @__PURE__ */ new Map();
    }
    getOrCreateStandaloneInjector(n) {
      if (!n.standalone) return null;
      if (!this.cachedInjectors.has(n)) {
        let r = kd(false, n.type), o = r.length > 0 ? Gw([r], this._injector, `Standalone[${n.type.name}]`) : null;
        this.cachedInjectors.set(n, o);
      }
      return this.cachedInjectors.get(n);
    }
    ngOnDestroy() {
      try {
        for (let n of this.cachedInjectors.values()) n !== null && n.destroy();
      } finally {
        this.cachedInjectors.clear();
      }
    }
    static {
      this.\u0275prov = R({ token: e16, providedIn: "environment", factory: () => new e16(L(We)) });
    }
  }
  return e16;
})();
function jR(e16) {
  je("NgStandalone"), e16.getStandaloneInjector = (t) => t.get(dE).getOrCreateStandaloneInjector(e16);
}
function VR(e16, t, n) {
  let r = Le() + e16, o = y();
  return o[r] === Z ? dt(o, r, n ? t.call(n) : t()) : Ni(o, r);
}
function BR(e16, t, n, r) {
  return cp(y(), Le(), e16, t, n, r);
}
function $R(e16, t, n, r, o) {
  return up(y(), Le(), e16, t, n, r, o);
}
function UR(e16, t, n, r, o, i) {
  return fE(y(), Le(), e16, t, n, r, o, i);
}
function HR(e16, t, n, r, o, i, s) {
  return hE(y(), Le(), e16, t, n, r, o, i, s);
}
function zR(e16, t, n, r, o, i, s, a) {
  let c = Le() + e16, u = y(), l = kn(u, c, n, r, o, i);
  return le(u, c + 4, s) || l ? dt(u, c + 5, a ? t.call(a, n, r, o, i, s) : t(n, r, o, i, s)) : Ni(u, c + 5);
}
function GR(e16, t, n, r, o, i, s, a, c) {
  let u = Le() + e16, l = y(), d = kn(l, u, n, r, o, i);
  return Tn(l, u + 4, s, a) || d ? dt(l, u + 6, c ? t.call(c, n, r, o, i, s, a) : t(n, r, o, i, s, a)) : Ni(l, u + 6);
}
function WR(e16, t, n, r, o, i, s, a, c, u) {
  let l = Le() + e16, d = y(), h = kn(d, l, n, r, o, i);
  return Ai(d, l + 4, s, a, c) || h ? dt(d, l + 7, u ? t.call(u, n, r, o, i, s, a, c) : t(n, r, o, i, s, a, c)) : Ni(d, l + 7);
}
function qR(e16, t, n, r) {
  return pE(y(), Le(), e16, t, n, r);
}
function Dr(e16, t) {
  let n = e16[t];
  return n === Z ? void 0 : n;
}
function cp(e16, t, n, r, o, i) {
  let s = t + n;
  return le(e16, s, o) ? dt(e16, s + 1, i ? r.call(i, o) : r(o)) : Dr(e16, s + 1);
}
function up(e16, t, n, r, o, i, s) {
  let a = t + n;
  return Tn(e16, a, o, i) ? dt(e16, a + 2, s ? r.call(s, o, i) : r(o, i)) : Dr(e16, a + 2);
}
function fE(e16, t, n, r, o, i, s, a) {
  let c = t + n;
  return Ai(e16, c, o, i, s) ? dt(e16, c + 3, a ? r.call(a, o, i, s) : r(o, i, s)) : Dr(e16, c + 3);
}
function hE(e16, t, n, r, o, i, s, a, c) {
  let u = t + n;
  return kn(e16, u, o, i, s, a) ? dt(e16, u + 4, c ? r.call(c, o, i, s, a) : r(o, i, s, a)) : Dr(e16, u + 4);
}
function pE(e16, t, n, r, o, i) {
  let s = t + n, a = false;
  for (let c = 0; c < o.length; c++) le(e16, s++, o[c]) && (a = true);
  return a ? dt(e16, s, r.apply(i, o)) : Dr(e16, s);
}
function ZR(e16, t) {
  let n = j(), r, o = e16 + Y;
  n.firstCreatePass ? (r = gE(t, n.pipeRegistry), n.data[o] = r, r.onDestroy && (n.destroyHooks ??= []).push(o, r.onDestroy)) : r = n.data[o];
  let i = r.factory || (r.factory = zt(r.type, true)), s, a = me(B);
  try {
    let c = ko(false), u = i();
    return ko(c), Gc(n, y(), o, u), u;
  } finally {
    me(a);
  }
}
function gE(e16, t) {
  if (t) for (let n = t.length - 1; n >= 0; n--) {
    let r = t[n];
    if (e16 === r.name) return r;
  }
}
function YR(e16, t, n) {
  let r = e16 + Y, o = y(), i = hi(o, r);
  return lp(o, r) ? cp(o, Le(), t, i.transform, n, i) : i.transform(n);
}
function QR(e16, t, n, r) {
  let o = e16 + Y, i = y(), s = hi(i, o);
  return lp(i, o) ? up(i, Le(), t, s.transform, n, r, s) : s.transform(n, r);
}
function lp(e16, t) {
  return e16[_].data[t].pure;
}
function JR(e16, t) {
  return xi(e16, t);
}
var vo = null;
function mE(e16) {
  vo !== null && (e16.defaultEncapsulation !== vo.defaultEncapsulation || e16.preserveWhitespaces !== vo.preserveWhitespaces) || (vo = e16);
}
var KR = (() => {
  class e16 {
    log(n) {
      console.log(n);
    }
    warn(n) {
      console.warn(n);
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "platform" });
    }
  }
  return e16;
})();
var yE = new M(""), vE = new M(""), XR = (() => {
  class e16 {
    constructor(n, r, o) {
      this._ngZone = n, this.registry = r, this._isZoneStable = true, this._callbacks = [], this.taskTrackingZone = null, Wc || (wE(o), o.addToWindow(r)), this._watchAngularEvents(), n.run(() => {
        this.taskTrackingZone = typeof Zone > "u" ? null : Zone.current.get("TaskTrackingZone");
      });
    }
    _watchAngularEvents() {
      this._ngZone.onUnstable.subscribe({ next: () => {
        this._isZoneStable = false;
      } }), this._ngZone.runOutsideAngular(() => {
        this._ngZone.onStable.subscribe({ next: () => {
          ee.assertNotInAngularZone(), queueMicrotask(() => {
            this._isZoneStable = true, this._runCallbacksIfReady();
          });
        } });
      });
    }
    isStable() {
      return this._isZoneStable && !this._ngZone.hasPendingMacrotasks;
    }
    _runCallbacksIfReady() {
      if (this.isStable()) queueMicrotask(() => {
        for (; this._callbacks.length !== 0; ) {
          let n = this._callbacks.pop();
          clearTimeout(n.timeoutId), n.doneCb();
        }
      });
      else {
        let n = this.getPendingTasks();
        this._callbacks = this._callbacks.filter((r) => r.updateCb && r.updateCb(n) ? (clearTimeout(r.timeoutId), false) : true);
      }
    }
    getPendingTasks() {
      return this.taskTrackingZone ? this.taskTrackingZone.macroTasks.map((n) => ({ source: n.source, creationLocation: n.creationLocation, data: n.data })) : [];
    }
    addCallback(n, r, o) {
      let i = -1;
      r && r > 0 && (i = setTimeout(() => {
        this._callbacks = this._callbacks.filter((s) => s.timeoutId !== i), n();
      }, r)), this._callbacks.push({ doneCb: n, timeoutId: i, updateCb: o });
    }
    whenStable(n, r, o) {
      if (o && !this.taskTrackingZone) throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');
      this.addCallback(n, r, o), this._runCallbacksIfReady();
    }
    registerApplication(n) {
      this.registry.registerApplication(n, this);
    }
    unregisterApplication(n) {
      this.registry.unregisterApplication(n);
    }
    findProviders(n, r, o) {
      return [];
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(ee), L(DE), L(vE));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})(), DE = (() => {
  class e16 {
    constructor() {
      this._applications = /* @__PURE__ */ new Map();
    }
    registerApplication(n, r) {
      this._applications.set(n, r);
    }
    unregisterApplication(n) {
      this._applications.delete(n);
    }
    unregisterAllApplications() {
      this._applications.clear();
    }
    getTestability(n) {
      return this._applications.get(n) || null;
    }
    getAllTestabilities() {
      return Array.from(this._applications.values());
    }
    getAllRootElements() {
      return Array.from(this._applications.keys());
    }
    findTestabilityInTree(n, r = true) {
      return Wc?.findTestabilityInTree(this, n, r) ?? null;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "platform" });
    }
  }
  return e16;
})();
function wE(e16) {
  Wc = e16;
}
var Wc;
function Ri(e16) {
  return !!e16 && typeof e16.then == "function";
}
function qc(e16) {
  return !!e16 && typeof e16.subscribe == "function";
}
var IE = new M(""), dp = (() => {
  class e16 {
    constructor() {
      this.initialized = false, this.done = false, this.donePromise = new Promise((n, r) => {
        this.resolve = n, this.reject = r;
      }), this.appInits = D(IE, { optional: true }) ?? [];
    }
    runInitializers() {
      if (this.initialized) return;
      let n = [];
      for (let o of this.appInits) {
        let i = o();
        if (Ri(i)) n.push(i);
        else if (qc(i)) {
          let s = new Promise((a, c) => {
            i.subscribe({ complete: a, error: c });
          });
          n.push(s);
        }
      }
      let r = () => {
        this.done = true, this.resolve();
      };
      Promise.all(n).then(() => {
        r();
      }).catch((o) => {
        this.reject(o);
      }), n.length === 0 && r(), this.initialized = true;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})(), fp = new M("");
function EE() {
  al(() => {
    throw new C(600, false);
  });
}
function bE(e16) {
  return e16.isBoundToModule;
}
var CE = 10;
function _E(e16, t, n) {
  try {
    let r = n();
    return Ri(r) ? r.catch((o) => {
      throw t.runOutsideAngular(() => e16.handleError(o)), o;
    }) : r;
  } catch (r) {
    throw t.runOutsideAngular(() => e16.handleError(r)), r;
  }
}
function hp(e16, t) {
  return Array.isArray(t) ? t.reduce(hp, e16) : ie(ie({}, e16), t);
}
var Ln = (() => {
  class e16 {
    constructor() {
      this._bootstrapListeners = [], this._runningTick = false, this._destroyed = false, this._destroyListeners = [], this._views = [], this.internalErrorHandler = D(rv), this.afterRenderManager = D(Bh), this.zonelessEnabled = D(Ih), this.dirtyFlags = 0, this.deferredDirtyFlags = 0, this.externalTestViews = /* @__PURE__ */ new Set(), this.beforeRender = new Ce(), this.afterTick = new Ce(), this.componentTypes = [], this.components = [], this.isStable = D(At).hasPendingTasks.pipe(de((n) => !n)), this._injector = D(We);
    }
    get allViews() {
      return [...this.externalTestViews.keys(), ...this._views];
    }
    get destroyed() {
      return this._destroyed;
    }
    whenStable() {
      let n;
      return new Promise((r) => {
        n = this.isStable.subscribe({ next: (o) => {
          o && r();
        } });
      }).finally(() => {
        n.unsubscribe();
      });
    }
    get injector() {
      return this._injector;
    }
    bootstrap(n, r) {
      let o = n instanceof zo;
      if (!this._injector.get(dp).done) {
        let h = !o && Zm(n), f = false;
        throw new C(405, f);
      }
      let s;
      o ? s = n : s = this._injector.get(Mn).resolveComponentFactory(n), this.componentTypes.push(s.componentType);
      let a = bE(s) ? void 0 : this._injector.get(Tt), c = r || s.selector, u = s.create(ke.NULL, [], c, a), l = u.location.nativeElement, d = u.injector.get(yE, null);
      return d?.registerApplication(l), u.onDestroy(() => {
        this.detachView(u.hostView), _o(this.components, u), d?.unregisterApplication(l);
      }), this._loadComponent(u), u;
    }
    tick() {
      this.zonelessEnabled || (this.dirtyFlags |= 1), this._tick();
    }
    _tick() {
      if (this._runningTick) throw new C(101, false);
      let n = N(null);
      try {
        this._runningTick = true, this.synchronize();
      } catch (r) {
        this.internalErrorHandler(r);
      } finally {
        this._runningTick = false, N(n), this.afterTick.next();
      }
    }
    synchronize() {
      let n = null;
      this._injector.destroyed || (n = this._injector.get(Go, null, { optional: true })), this.dirtyFlags |= this.deferredDirtyFlags, this.deferredDirtyFlags = 0;
      let r = 0;
      for (; this.dirtyFlags !== 0 && r++ < CE; ) this.synchronizeOnce(n);
    }
    synchronizeOnce(n) {
      if (this.dirtyFlags |= this.deferredDirtyFlags, this.deferredDirtyFlags = 0, this.dirtyFlags & 7) {
        let r = !!(this.dirtyFlags & 1);
        this.dirtyFlags &= -8, this.dirtyFlags |= 8, this.beforeRender.next(r);
        for (let { _lView: o, notifyErrorHandler: i } of this._views) ME(o, i, r, this.zonelessEnabled);
        if (this.dirtyFlags &= -5, this.syncDirtyFlagsWithViews(), this.dirtyFlags & 7) return;
      } else n?.begin?.(), n?.end?.();
      this.dirtyFlags & 8 && (this.dirtyFlags &= -9, this.afterRenderManager.execute()), this.syncDirtyFlagsWithViews();
    }
    syncDirtyFlagsWithViews() {
      if (this.allViews.some(({ _lView: n }) => pi(n))) {
        this.dirtyFlags |= 2;
        return;
      } else this.dirtyFlags &= -8;
    }
    attachView(n) {
      let r = n;
      this._views.push(r), r.attachToAppRef(this);
    }
    detachView(n) {
      let r = n;
      _o(this._views, r), r.detachFromAppRef();
    }
    _loadComponent(n) {
      this.attachView(n.hostView), this.tick(), this.components.push(n);
      let r = this._injector.get(fp, []);
      [...this._bootstrapListeners, ...r].forEach((o) => o(n));
    }
    ngOnDestroy() {
      if (!this._destroyed) try {
        this._destroyListeners.forEach((n) => n()), this._views.slice().forEach((n) => n.destroy());
      } finally {
        this._destroyed = true, this._views = [], this._bootstrapListeners = [], this._destroyListeners = [];
      }
    }
    onDestroy(n) {
      return this._destroyListeners.push(n), () => _o(this._destroyListeners, n);
    }
    destroy() {
      if (this._destroyed) throw new C(406, false);
      let n = this._injector;
      n.destroy && !n.destroyed && n.destroy();
    }
    get viewCount() {
      return this._views.length;
    }
    warnIfDestroyed() {
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})();
function _o(e16, t) {
  let n = e16.indexOf(t);
  n > -1 && e16.splice(n, 1);
}
function ME(e16, t, n, r) {
  if (!n && !pi(e16)) return;
  yh(e16, t, n && !r ? 0 : 1);
}
var Wa = class {
  constructor(t, n) {
    this.ngModuleFactory = t, this.componentFactories = n;
  }
}, eF = (() => {
  class e16 {
    compileModuleSync(n) {
      return new Jo(n);
    }
    compileModuleAsync(n) {
      return Promise.resolve(this.compileModuleSync(n));
    }
    compileModuleAndAllComponentsSync(n) {
      let r = this.compileModuleSync(n), o = Od(n), i = $f(o.declarations).reduce((s, a) => {
        let c = nt(a);
        return c && s.push(new Kt(c)), s;
      }, []);
      return new Wa(r, i);
    }
    compileModuleAndAllComponentsAsync(n) {
      return Promise.resolve(this.compileModuleAndAllComponentsSync(n));
    }
    clearCache() {
    }
    clearCacheFor(n) {
    }
    getModuleId(n) {
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})(), TE = new M("");
function xE(e16, t, n) {
  let r = new Jo(n);
  return Promise.resolve(r);
}
function sd(e16) {
  for (let t = e16.length - 1; t >= 0; t--) if (e16[t] !== void 0) return e16[t];
}
var SE = (() => {
  class e16 {
    constructor() {
      this.zone = D(ee), this.changeDetectionScheduler = D(_n), this.applicationRef = D(Ln);
    }
    initialize() {
      this._onMicrotaskEmptySubscription || (this._onMicrotaskEmptySubscription = this.zone.onMicrotaskEmpty.subscribe({ next: () => {
        this.changeDetectionScheduler.runningTick || this.zone.run(() => {
          this.applicationRef.tick();
        });
      } }));
    }
    ngOnDestroy() {
      this._onMicrotaskEmptySubscription?.unsubscribe();
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})();
function NE({ ngZoneFactory: e16, ignoreChangesOutsideZone: t, scheduleInRootZone: n }) {
  return e16 ??= () => new ee(be(ie({}, pp()), { scheduleInRootZone: n })), [{ provide: ee, useFactory: e16 }, { provide: So, multi: true, useFactory: () => {
    let r = D(SE, { optional: true });
    return () => r.initialize();
  } }, { provide: So, multi: true, useFactory: () => {
    let r = D(AE);
    return () => {
      r.initialize();
    };
  } }, t === true ? { provide: Eh, useValue: true } : [], { provide: bh, useValue: n ?? bf }];
}
function pp(e16) {
  return { enableLongStackTrace: false, shouldCoalesceEventChangeDetection: e16?.eventCoalescing ?? false, shouldCoalesceRunChangeDetection: e16?.runCoalescing ?? false };
}
var AE = (() => {
  class e16 {
    constructor() {
      this.subscription = new z(), this.initialized = false, this.zone = D(ee), this.pendingTasks = D(At);
    }
    initialize() {
      if (this.initialized) return;
      this.initialized = true;
      let n = null;
      !this.zone.isStable && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (n = this.pendingTasks.add()), this.zone.runOutsideAngular(() => {
        this.subscription.add(this.zone.onStable.subscribe(() => {
          ee.assertNotInAngularZone(), queueMicrotask(() => {
            n !== null && !this.zone.hasPendingMacrotasks && !this.zone.hasPendingMicrotasks && (this.pendingTasks.remove(n), n = null);
          });
        }));
      }), this.subscription.add(this.zone.onUnstable.subscribe(() => {
        ee.assertInAngularZone(), n ??= this.pendingTasks.add();
      }));
    }
    ngOnDestroy() {
      this.subscription.unsubscribe();
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})();
var OE = (() => {
  class e16 {
    constructor() {
      this.appRef = D(Ln), this.taskService = D(At), this.ngZone = D(ee), this.zonelessEnabled = D(Ih), this.disableScheduling = D(Eh, { optional: true }) ?? false, this.zoneIsDefined = typeof Zone < "u" && !!Zone.root.run, this.schedulerTickApplyArgs = [{ data: { __scheduler_tick__: true } }], this.subscriptions = new z(), this.angularZoneId = this.zoneIsDefined ? this.ngZone._inner?.get(Vo) : null, this.scheduleInRootZone = !this.zonelessEnabled && this.zoneIsDefined && (D(bh, { optional: true }) ?? false), this.cancelScheduledCallback = null, this.useMicrotaskScheduler = false, this.runningTick = false, this.pendingRenderTaskId = null, this.subscriptions.add(this.appRef.afterTick.subscribe(() => {
        this.runningTick || this.cleanup();
      })), this.subscriptions.add(this.ngZone.onUnstable.subscribe(() => {
        this.runningTick || this.cleanup();
      })), this.disableScheduling ||= !this.zonelessEnabled && (this.ngZone instanceof Bo || !this.zoneIsDefined);
    }
    notify(n) {
      if (!this.zonelessEnabled && n === 5) return;
      switch (n) {
        case 0: {
          this.appRef.dirtyFlags |= 2;
          break;
        }
        case 3:
        case 2:
        case 4:
        case 5:
        case 1: {
          this.appRef.dirtyFlags |= 4;
          break;
        }
        case 7: {
          this.appRef.deferredDirtyFlags |= 8;
          break;
        }
        case 9:
        case 8:
        case 6:
        case 10:
        default:
          this.appRef.dirtyFlags |= 8;
      }
      if (!this.shouldScheduleTick()) return;
      let r = this.useMicrotaskScheduler ? Tl : Cf;
      this.pendingRenderTaskId = this.taskService.add(), this.scheduleInRootZone ? this.cancelScheduledCallback = Zone.root.run(() => r(() => this.tick())) : this.cancelScheduledCallback = this.ngZone.runOutsideAngular(() => r(() => this.tick()));
    }
    shouldScheduleTick() {
      return !(this.disableScheduling || this.pendingRenderTaskId !== null || this.runningTick || this.appRef._runningTick || !this.zonelessEnabled && this.zoneIsDefined && Zone.current.get(Vo + this.angularZoneId));
    }
    tick() {
      if (this.runningTick || this.appRef.destroyed) return;
      !this.zonelessEnabled && this.appRef.dirtyFlags & 7 && (this.appRef.dirtyFlags |= 1);
      let n = this.taskService.add();
      try {
        this.ngZone.run(() => {
          this.runningTick = true, this.appRef._tick();
        }, void 0, this.schedulerTickApplyArgs);
      } catch (r) {
        throw this.taskService.remove(n), r;
      } finally {
        this.cleanup();
      }
      this.useMicrotaskScheduler = true, Tl(() => {
        this.useMicrotaskScheduler = false, this.taskService.remove(n);
      });
    }
    ngOnDestroy() {
      this.subscriptions.unsubscribe(), this.cleanup();
    }
    cleanup() {
      if (this.runningTick = false, this.cancelScheduledCallback?.(), this.cancelScheduledCallback = null, this.pendingRenderTaskId !== null) {
        let n = this.pendingRenderTaskId;
        this.pendingRenderTaskId = null, this.taskService.remove(n);
      }
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})();
function RE() {
  return typeof $localize < "u" && $localize.locale || ni;
}
var wr = new M("", { providedIn: "root", factory: () => D(wr, O.Optional | O.SkipSelf) || RE() });
var ri = new M("");
function Do(e16) {
  return !e16.moduleRef;
}
function FE(e16) {
  let t = Do(e16) ? e16.r3Injector : e16.moduleRef.injector, n = t.get(ee);
  return n.run(() => {
    Do(e16) ? e16.r3Injector.resolveInjectorInitializers() : e16.moduleRef.resolveInjectorInitializers();
    let r = t.get(_t, null), o;
    if (n.runOutsideAngular(() => {
      o = n.onError.subscribe({ next: (i) => {
        r.handleError(i);
      } });
    }), Do(e16)) {
      let i = () => t.destroy(), s = e16.platformInjector.get(ri);
      s.add(i), t.onDestroy(() => {
        o.unsubscribe(), s.delete(i);
      });
    } else {
      let i = () => e16.moduleRef.destroy(), s = e16.platformInjector.get(ri);
      s.add(i), e16.moduleRef.onDestroy(() => {
        _o(e16.allPlatformModules, e16.moduleRef), o.unsubscribe(), s.delete(i);
      });
    }
    return _E(r, n, () => {
      let i = t.get(dp);
      return i.runInitializers(), i.donePromise.then(() => {
        let s = t.get(wr, ni);
        if (HI(s || ni), Do(e16)) {
          let a = t.get(Ln);
          return e16.rootComponent !== void 0 && a.bootstrap(e16.rootComponent), a;
        } else return PE(e16.moduleRef, e16.allPlatformModules), e16.moduleRef;
      });
    });
  });
}
function PE(e16, t) {
  let n = e16.injector.get(Ln);
  if (e16._bootstrapComponents.length > 0) e16._bootstrapComponents.forEach((r) => n.bootstrap(r));
  else if (e16.instance.ngDoBootstrap) e16.instance.ngDoBootstrap(n);
  else throw new C(-403, false);
  t.push(e16);
}
var gp = (() => {
  class e16 {
    constructor(n) {
      this._injector = n, this._modules = [], this._destroyListeners = [], this._destroyed = false;
    }
    bootstrapModuleFactory(n, r) {
      let o = r?.scheduleInRootZone, i = () => nv(r?.ngZone, be(ie({}, pp({ eventCoalescing: r?.ngZoneEventCoalescing, runCoalescing: r?.ngZoneRunCoalescing })), { scheduleInRootZone: o })), s = r?.ignoreChangesOutsideZone, a = [NE({ ngZoneFactory: i, ignoreChangesOutsideZone: s }), { provide: _n, useExisting: OE }], c = zw(n.moduleType, this.injector, a);
      return FE({ moduleRef: c, allPlatformModules: this._modules, platformInjector: this.injector });
    }
    bootstrapModule(n, r = []) {
      let o = hp({}, r);
      return xE(this.injector, o, n).then((i) => this.bootstrapModuleFactory(i, o));
    }
    onDestroy(n) {
      this._destroyListeners.push(n);
    }
    get injector() {
      return this._injector;
    }
    destroy() {
      if (this._destroyed) throw new C(404, false);
      this._modules.slice().forEach((r) => r.destroy()), this._destroyListeners.forEach((r) => r());
      let n = this._injector.get(ri, null);
      n && (n.forEach((r) => r()), n.clear()), this._destroyed = true;
    }
    get destroyed() {
      return this._destroyed;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(ke));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "platform" });
    }
  }
  return e16;
})(), er = null, oi = new M("");
function kE(e16) {
  if (Zc()) throw new C(400, false);
  EE(), er = e16.get(oi, false) ? null : e16;
  let n = e16.get(gp);
  return BE(e16), n;
}
function LE(e16, t, n = []) {
  let r = `Platform: ${t}`, o = new M(r);
  return (i = []) => {
    let s = Zc();
    if (!s || s.injector.get(oi, false)) {
      let c = [...n, ...i, { provide: o, useValue: true }];
      s = e16?.(c) ?? kE(jE(c, r));
    }
    return s.injector.get(oi, false) ? s : VE(o);
  };
}
function jE(e16 = [], t) {
  return ke.create({ name: t, providers: [{ provide: Vd, useValue: "platform" }, { provide: ri, useValue: /* @__PURE__ */ new Set([() => er = null]) }, ...e16] });
}
function VE(e16) {
  let t = Zc();
  if (!t) throw new C(401, false);
  return t;
}
function Zc() {
  return er && er.get(oi, false) ? null : er?.get(gp) ?? null;
}
function BE(e16) {
  e16.get(dv, null)?.forEach((n) => n());
}
function tF() {
  return false;
}
var Fi = (() => {
  class e16 {
    static {
      this.__NG_ELEMENT_ID__ = $E;
    }
  }
  return e16;
})();
function $E(e16) {
  return UE(te(), y(), (e16 & 16) === 16);
}
function UE(e16, t, n) {
  if (di(e16) && !n) {
    let r = xt(e16.index, t);
    return new Jt(r, r);
  } else if (e16.type & 175) {
    let r = t[ve];
    return new Jt(r, t);
  }
  return null;
}
var qa = class {
  constructor() {
  }
  supports(t) {
    return Vh(t);
  }
  create(t) {
    return new Za(t);
  }
}, HE = (e16, t) => t, Za = class {
  constructor(t) {
    this.length = 0, this._linkedRecords = null, this._unlinkedRecords = null, this._previousItHead = null, this._itHead = null, this._itTail = null, this._additionsHead = null, this._additionsTail = null, this._movesHead = null, this._movesTail = null, this._removalsHead = null, this._removalsTail = null, this._identityChangesHead = null, this._identityChangesTail = null, this._trackByFn = t || HE;
  }
  forEachItem(t) {
    let n;
    for (n = this._itHead; n !== null; n = n._next) t(n);
  }
  forEachOperation(t) {
    let n = this._itHead, r = this._removalsHead, o = 0, i = null;
    for (; n || r; ) {
      let s = !r || n && n.currentIndex < ad(r, o, i) ? n : r, a = ad(s, o, i), c = s.currentIndex;
      if (s === r) o--, r = r._nextRemoved;
      else if (n = n._next, s.previousIndex == null) o++;
      else {
        i || (i = []);
        let u = a - o, l = c - o;
        if (u != l) {
          for (let h = 0; h < u; h++) {
            let f = h < i.length ? i[h] : i[h] = 0, p = f + h;
            l <= p && p < u && (i[h] = f + 1);
          }
          let d = s.previousIndex;
          i[d] = l - u;
        }
      }
      a !== c && t(s, a, c);
    }
  }
  forEachPreviousItem(t) {
    let n;
    for (n = this._previousItHead; n !== null; n = n._nextPrevious) t(n);
  }
  forEachAddedItem(t) {
    let n;
    for (n = this._additionsHead; n !== null; n = n._nextAdded) t(n);
  }
  forEachMovedItem(t) {
    let n;
    for (n = this._movesHead; n !== null; n = n._nextMoved) t(n);
  }
  forEachRemovedItem(t) {
    let n;
    for (n = this._removalsHead; n !== null; n = n._nextRemoved) t(n);
  }
  forEachIdentityChange(t) {
    let n;
    for (n = this._identityChangesHead; n !== null; n = n._nextIdentityChange) t(n);
  }
  diff(t) {
    if (t == null && (t = []), !Vh(t)) throw new C(900, false);
    return this.check(t) ? this : null;
  }
  onDestroy() {
  }
  check(t) {
    this._reset();
    let n = this._itHead, r = false, o, i, s;
    if (Array.isArray(t)) {
      this.length = t.length;
      for (let a = 0; a < this.length; a++) i = t[a], s = this._trackByFn(a, i), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, i, s, a), r = true) : (r && (n = this._verifyReinsertion(n, i, s, a)), Object.is(n.item, i) || this._addIdentityChange(n, i)), n = n._next;
    } else o = 0, Ww(t, (a) => {
      s = this._trackByFn(o, a), n === null || !Object.is(n.trackById, s) ? (n = this._mismatch(n, a, s, o), r = true) : (r && (n = this._verifyReinsertion(n, a, s, o)), Object.is(n.item, a) || this._addIdentityChange(n, a)), n = n._next, o++;
    }), this.length = o;
    return this._truncate(n), this.collection = t, this.isDirty;
  }
  get isDirty() {
    return this._additionsHead !== null || this._movesHead !== null || this._removalsHead !== null || this._identityChangesHead !== null;
  }
  _reset() {
    if (this.isDirty) {
      let t;
      for (t = this._previousItHead = this._itHead; t !== null; t = t._next) t._nextPrevious = t._next;
      for (t = this._additionsHead; t !== null; t = t._nextAdded) t.previousIndex = t.currentIndex;
      for (this._additionsHead = this._additionsTail = null, t = this._movesHead; t !== null; t = t._nextMoved) t.previousIndex = t.currentIndex;
      this._movesHead = this._movesTail = null, this._removalsHead = this._removalsTail = null, this._identityChangesHead = this._identityChangesTail = null;
    }
  }
  _mismatch(t, n, r, o) {
    let i;
    return t === null ? i = this._itTail : (i = t._prev, this._remove(t)), t = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(r, null), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._reinsertAfter(t, i, o)) : (t = this._linkedRecords === null ? null : this._linkedRecords.get(r, o), t !== null ? (Object.is(t.item, n) || this._addIdentityChange(t, n), this._moveAfter(t, i, o)) : t = this._addAfter(new Ya(n, r), i, o)), t;
  }
  _verifyReinsertion(t, n, r, o) {
    let i = this._unlinkedRecords === null ? null : this._unlinkedRecords.get(r, null);
    return i !== null ? t = this._reinsertAfter(i, t._prev, o) : t.currentIndex != o && (t.currentIndex = o, this._addToMoves(t, o)), t;
  }
  _truncate(t) {
    for (; t !== null; ) {
      let n = t._next;
      this._addToRemovals(this._unlink(t)), t = n;
    }
    this._unlinkedRecords !== null && this._unlinkedRecords.clear(), this._additionsTail !== null && (this._additionsTail._nextAdded = null), this._movesTail !== null && (this._movesTail._nextMoved = null), this._itTail !== null && (this._itTail._next = null), this._removalsTail !== null && (this._removalsTail._nextRemoved = null), this._identityChangesTail !== null && (this._identityChangesTail._nextIdentityChange = null);
  }
  _reinsertAfter(t, n, r) {
    this._unlinkedRecords !== null && this._unlinkedRecords.remove(t);
    let o = t._prevRemoved, i = t._nextRemoved;
    return o === null ? this._removalsHead = i : o._nextRemoved = i, i === null ? this._removalsTail = o : i._prevRemoved = o, this._insertAfter(t, n, r), this._addToMoves(t, r), t;
  }
  _moveAfter(t, n, r) {
    return this._unlink(t), this._insertAfter(t, n, r), this._addToMoves(t, r), t;
  }
  _addAfter(t, n, r) {
    return this._insertAfter(t, n, r), this._additionsTail === null ? this._additionsTail = this._additionsHead = t : this._additionsTail = this._additionsTail._nextAdded = t, t;
  }
  _insertAfter(t, n, r) {
    let o = n === null ? this._itHead : n._next;
    return t._next = o, t._prev = n, o === null ? this._itTail = t : o._prev = t, n === null ? this._itHead = t : n._next = t, this._linkedRecords === null && (this._linkedRecords = new ii()), this._linkedRecords.put(t), t.currentIndex = r, t;
  }
  _remove(t) {
    return this._addToRemovals(this._unlink(t));
  }
  _unlink(t) {
    this._linkedRecords !== null && this._linkedRecords.remove(t);
    let n = t._prev, r = t._next;
    return n === null ? this._itHead = r : n._next = r, r === null ? this._itTail = n : r._prev = n, t;
  }
  _addToMoves(t, n) {
    return t.previousIndex === n || (this._movesTail === null ? this._movesTail = this._movesHead = t : this._movesTail = this._movesTail._nextMoved = t), t;
  }
  _addToRemovals(t) {
    return this._unlinkedRecords === null && (this._unlinkedRecords = new ii()), this._unlinkedRecords.put(t), t.currentIndex = null, t._nextRemoved = null, this._removalsTail === null ? (this._removalsTail = this._removalsHead = t, t._prevRemoved = null) : (t._prevRemoved = this._removalsTail, this._removalsTail = this._removalsTail._nextRemoved = t), t;
  }
  _addIdentityChange(t, n) {
    return t.item = n, this._identityChangesTail === null ? this._identityChangesTail = this._identityChangesHead = t : this._identityChangesTail = this._identityChangesTail._nextIdentityChange = t, t;
  }
}, Ya = class {
  constructor(t, n) {
    this.item = t, this.trackById = n, this.currentIndex = null, this.previousIndex = null, this._nextPrevious = null, this._prev = null, this._next = null, this._prevDup = null, this._nextDup = null, this._prevRemoved = null, this._nextRemoved = null, this._nextAdded = null, this._nextMoved = null, this._nextIdentityChange = null;
  }
}, Qa = class {
  constructor() {
    this._head = null, this._tail = null;
  }
  add(t) {
    this._head === null ? (this._head = this._tail = t, t._nextDup = null, t._prevDup = null) : (this._tail._nextDup = t, t._prevDup = this._tail, t._nextDup = null, this._tail = t);
  }
  get(t, n) {
    let r;
    for (r = this._head; r !== null; r = r._nextDup) if ((n === null || n <= r.currentIndex) && Object.is(r.trackById, t)) return r;
    return null;
  }
  remove(t) {
    let n = t._prevDup, r = t._nextDup;
    return n === null ? this._head = r : n._nextDup = r, r === null ? this._tail = n : r._prevDup = n, this._head === null;
  }
}, ii = class {
  constructor() {
    this.map = /* @__PURE__ */ new Map();
  }
  put(t) {
    let n = t.trackById, r = this.map.get(n);
    r || (r = new Qa(), this.map.set(n, r)), r.add(t);
  }
  get(t, n) {
    let r = t, o = this.map.get(r);
    return o ? o.get(t, n) : null;
  }
  remove(t) {
    let n = t.trackById;
    return this.map.get(n).remove(t) && this.map.delete(n), t;
  }
  get isEmpty() {
    return this.map.size === 0;
  }
  clear() {
    this.map.clear();
  }
};
function ad(e16, t, n) {
  let r = e16.previousIndex;
  if (r === null) return r;
  let o = 0;
  return n && r < n.length && (o = n[r]), r + t + o;
}
var Ja = class {
  constructor() {
  }
  supports(t) {
    return t instanceof Map || Bc(t);
  }
  create() {
    return new Ka();
  }
}, Ka = class {
  constructor() {
    this._records = /* @__PURE__ */ new Map(), this._mapHead = null, this._appendAfter = null, this._previousMapHead = null, this._changesHead = null, this._changesTail = null, this._additionsHead = null, this._additionsTail = null, this._removalsHead = null, this._removalsTail = null;
  }
  get isDirty() {
    return this._additionsHead !== null || this._changesHead !== null || this._removalsHead !== null;
  }
  forEachItem(t) {
    let n;
    for (n = this._mapHead; n !== null; n = n._next) t(n);
  }
  forEachPreviousItem(t) {
    let n;
    for (n = this._previousMapHead; n !== null; n = n._nextPrevious) t(n);
  }
  forEachChangedItem(t) {
    let n;
    for (n = this._changesHead; n !== null; n = n._nextChanged) t(n);
  }
  forEachAddedItem(t) {
    let n;
    for (n = this._additionsHead; n !== null; n = n._nextAdded) t(n);
  }
  forEachRemovedItem(t) {
    let n;
    for (n = this._removalsHead; n !== null; n = n._nextRemoved) t(n);
  }
  diff(t) {
    if (!t) t = /* @__PURE__ */ new Map();
    else if (!(t instanceof Map || Bc(t))) throw new C(900, false);
    return this.check(t) ? this : null;
  }
  onDestroy() {
  }
  check(t) {
    this._reset();
    let n = this._mapHead;
    if (this._appendAfter = null, this._forEach(t, (r, o) => {
      if (n && n.key === o) this._maybeAddToChanges(n, r), this._appendAfter = n, n = n._next;
      else {
        let i = this._getOrCreateRecordForKey(o, r);
        n = this._insertBeforeOrAppend(n, i);
      }
    }), n) {
      n._prev && (n._prev._next = null), this._removalsHead = n;
      for (let r = n; r !== null; r = r._nextRemoved) r === this._mapHead && (this._mapHead = null), this._records.delete(r.key), r._nextRemoved = r._next, r.previousValue = r.currentValue, r.currentValue = null, r._prev = null, r._next = null;
    }
    return this._changesTail && (this._changesTail._nextChanged = null), this._additionsTail && (this._additionsTail._nextAdded = null), this.isDirty;
  }
  _insertBeforeOrAppend(t, n) {
    if (t) {
      let r = t._prev;
      return n._next = t, n._prev = r, t._prev = n, r && (r._next = n), t === this._mapHead && (this._mapHead = n), this._appendAfter = t, t;
    }
    return this._appendAfter ? (this._appendAfter._next = n, n._prev = this._appendAfter) : this._mapHead = n, this._appendAfter = n, null;
  }
  _getOrCreateRecordForKey(t, n) {
    if (this._records.has(t)) {
      let o = this._records.get(t);
      this._maybeAddToChanges(o, n);
      let i = o._prev, s = o._next;
      return i && (i._next = s), s && (s._prev = i), o._next = null, o._prev = null, o;
    }
    let r = new Xa(t);
    return this._records.set(t, r), r.currentValue = n, this._addToAdditions(r), r;
  }
  _reset() {
    if (this.isDirty) {
      let t;
      for (this._previousMapHead = this._mapHead, t = this._previousMapHead; t !== null; t = t._next) t._nextPrevious = t._next;
      for (t = this._changesHead; t !== null; t = t._nextChanged) t.previousValue = t.currentValue;
      for (t = this._additionsHead; t != null; t = t._nextAdded) t.previousValue = t.currentValue;
      this._changesHead = this._changesTail = null, this._additionsHead = this._additionsTail = null, this._removalsHead = null;
    }
  }
  _maybeAddToChanges(t, n) {
    Object.is(n, t.currentValue) || (t.previousValue = t.currentValue, t.currentValue = n, this._addToChanges(t));
  }
  _addToAdditions(t) {
    this._additionsHead === null ? this._additionsHead = this._additionsTail = t : (this._additionsTail._nextAdded = t, this._additionsTail = t);
  }
  _addToChanges(t) {
    this._changesHead === null ? this._changesHead = this._changesTail = t : (this._changesTail._nextChanged = t, this._changesTail = t);
  }
  _forEach(t, n) {
    t instanceof Map ? t.forEach(n) : Object.keys(t).forEach((r) => n(t[r], r));
  }
}, Xa = class {
  constructor(t) {
    this.key = t, this.previousValue = null, this.currentValue = null, this._nextPrevious = null, this._next = null, this._prev = null, this._nextAdded = null, this._nextRemoved = null, this._nextChanged = null;
  }
};
function cd() {
  return new Yc([new qa()]);
}
var Yc = (() => {
  class e16 {
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: cd });
    }
    constructor(n) {
      this.factories = n;
    }
    static create(n, r) {
      if (r != null) {
        let o = r.factories.slice();
        n = n.concat(o);
      }
      return new e16(n);
    }
    static extend(n) {
      return { provide: e16, useFactory: (r) => e16.create(n, r || cd()), deps: [[e16, new bd(), new Ed()]] };
    }
    find(n) {
      let r = this.factories.find((o) => o.supports(n));
      if (r != null) return r;
      throw new C(901, false);
    }
  }
  return e16;
})();
function ud() {
  return new Qc([new Ja()]);
}
var Qc = (() => {
  class e16 {
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: ud });
    }
    constructor(n) {
      this.factories = n;
    }
    static create(n, r) {
      if (r) {
        let o = r.factories.slice();
        n = n.concat(o);
      }
      return new e16(n);
    }
    static extend(n) {
      return { provide: e16, useFactory: (r) => e16.create(n, r || ud()), deps: [[e16, new bd(), new Ed()]] };
    }
    find(n) {
      let r = this.factories.find((o) => o.supports(n));
      if (r) return r;
      throw new C(901, false);
    }
  }
  return e16;
})();
var nF = LE(null, "core", []), rF = (() => {
  class e16 {
    constructor(n) {
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(Ln));
      };
    }
    static {
      this.\u0275mod = fr({ type: e16 });
    }
    static {
      this.\u0275inj = lr({});
    }
  }
  return e16;
})();
function zE(e16) {
  return typeof e16 == "boolean" ? e16 : e16 != null && e16 !== "false";
}
function GE(e16, t = NaN) {
  return !isNaN(parseFloat(e16)) && !isNaN(Number(e16)) ? Number(e16) : t;
}
function oF(e16, t) {
  je("NgSignals");
  let n = Ms(e16);
  return t?.equal && (n[ge].equal = t.equal), n;
}
function Jc(e16) {
  let t = N(null);
  try {
    return e16();
  } finally {
    N(t);
  }
}
var WE = new M("", { providedIn: "root", factory: () => D(qE) }), qE = (() => {
  class e16 {
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: () => new ec() });
    }
  }
  return e16;
})(), ec = class {
  constructor() {
    this.queuedEffectCount = 0, this.queues = /* @__PURE__ */ new Map(), this.pendingTasks = D(At), this.taskId = null;
  }
  scheduleEffect(t) {
    if (this.enqueue(t), this.taskId === null) {
      let n = this.taskId = this.pendingTasks.add();
      queueMicrotask(() => {
        this.flush(), this.pendingTasks.remove(n), this.taskId = null;
      });
    }
  }
  enqueue(t) {
    let n = t.creationZone;
    this.queues.has(n) || this.queues.set(n, /* @__PURE__ */ new Set());
    let r = this.queues.get(n);
    r.has(t) || (this.queuedEffectCount++, r.add(t));
  }
  flush() {
    for (; this.queuedEffectCount > 0; ) for (let [t, n] of this.queues) t === null ? this.flushQueue(n) : t.run(() => this.flushQueue(n));
  }
  flushQueue(t) {
    for (let n of t) t.delete(n), this.queuedEffectCount--, n.run();
  }
}, tc = class {
  constructor(t, n, r, o, i, s) {
    this.scheduler = t, this.effectFn = n, this.creationZone = r, this.injector = i, this.watcher = ll((a) => this.runEffect(a), () => this.schedule(), s), this.unregisterOnDestroy = o?.onDestroy(() => this.destroy());
  }
  runEffect(t) {
    try {
      this.effectFn(t);
    } catch (n) {
      this.injector.get(_t, null, { optional: true })?.handleError(n);
    }
  }
  run() {
    this.watcher.run();
  }
  schedule() {
    this.scheduler.scheduleEffect(this);
  }
  destroy() {
    this.watcher.destroy(), this.unregisterOnDestroy?.();
  }
};
function ZE(e16, t) {
  je("NgSignals"), !t?.injector && cc(ZE);
  let n = t?.injector ?? D(ke), r = t?.manualCleanup !== true ? n.get(hr) : null, o = new tc(n.get(WE), e16, typeof Zone > "u" ? null : Zone.current, r, n, t?.allowSignalWrites ?? false), i = n.get(Fi, null, { optional: true });
  return !i || !(i._lView[b] & 8) ? o.watcher.notify() : (i._lView[Io] ??= []).push(o.watcher.notify), o;
}
function iF(e16, t) {
  let n = nt(e16), r = t.elementInjector || ui();
  return new Kt(n).create(r, t.projectableNodes, t.hostElement, t.environmentInjector);
}
function sF(e16) {
  let t = nt(e16);
  if (!t) return null;
  let n = new Kt(t);
  return { get selector() {
    return n.selector;
  }, get type() {
    return n.componentType;
  }, get inputs() {
    return n.inputs;
  }, get outputs() {
    return n.outputs;
  }, get ngContentSelectors() {
    return n.ngContentSelectors;
  }, get isStandalone() {
    return t.standalone;
  }, get isSignal() {
    return t.signals;
  } };
}
var _p = null;
function Kc() {
  return _p;
}
function TF(e16) {
  _p ??= e16;
}
var yp = class {
};
var Er = new M(""), du = (() => {
  class e16 {
    historyGo(n) {
      throw new Error("");
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: () => D(QE), providedIn: "platform" });
    }
  }
  return e16;
})(), xF = new M(""), QE = (() => {
  class e16 extends du {
    constructor() {
      super(), this._doc = D(Er), this._location = window.location, this._history = window.history;
    }
    getBaseHrefFromDOM() {
      return Kc().getBaseHref(this._doc);
    }
    onPopState(n) {
      let r = Kc().getGlobalEventTarget(this._doc, "window");
      return r.addEventListener("popstate", n, false), () => r.removeEventListener("popstate", n);
    }
    onHashChange(n) {
      let r = Kc().getGlobalEventTarget(this._doc, "window");
      return r.addEventListener("hashchange", n, false), () => r.removeEventListener("hashchange", n);
    }
    get href() {
      return this._location.href;
    }
    get protocol() {
      return this._location.protocol;
    }
    get hostname() {
      return this._location.hostname;
    }
    get port() {
      return this._location.port;
    }
    get pathname() {
      return this._location.pathname;
    }
    get search() {
      return this._location.search;
    }
    get hash() {
      return this._location.hash;
    }
    set pathname(n) {
      this._location.pathname = n;
    }
    pushState(n, r, o) {
      this._history.pushState(n, r, o);
    }
    replaceState(n, r, o) {
      this._history.replaceState(n, r, o);
    }
    forward() {
      this._history.forward();
    }
    back() {
      this._history.back();
    }
    historyGo(n = 0) {
      this._history.go(n);
    }
    getState() {
      return this._history.state;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: () => new e16(), providedIn: "platform" });
    }
  }
  return e16;
})();
function fu(e16, t) {
  if (e16.length == 0) return t;
  if (t.length == 0) return e16;
  let n = 0;
  return e16.endsWith("/") && n++, t.startsWith("/") && n++, n == 2 ? e16 + t.substring(1) : n == 1 ? e16 + t : e16 + "/" + t;
}
function vp(e16) {
  let t = e16.match(/#|\?|$/), n = t && t.index || e16.length, r = n - (e16[n - 1] === "/" ? 1 : 0);
  return e16.slice(0, r) + e16.slice(n);
}
function ht(e16) {
  return e16 && e16[0] !== "?" ? "?" + e16 : e16;
}
var qi = (() => {
  class e16 {
    historyGo(n) {
      throw new Error("");
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: () => D(JE), providedIn: "root" });
    }
  }
  return e16;
})(), Mp = new M(""), JE = (() => {
  class e16 extends qi {
    constructor(n, r) {
      super(), this._platformLocation = n, this._removeListenerFns = [], this._baseHref = r ?? this._platformLocation.getBaseHrefFromDOM() ?? D(Er).location?.origin ?? "";
    }
    ngOnDestroy() {
      for (; this._removeListenerFns.length; ) this._removeListenerFns.pop()();
    }
    onPopState(n) {
      this._removeListenerFns.push(this._platformLocation.onPopState(n), this._platformLocation.onHashChange(n));
    }
    getBaseHref() {
      return this._baseHref;
    }
    prepareExternalUrl(n) {
      return fu(this._baseHref, n);
    }
    path(n = false) {
      let r = this._platformLocation.pathname + ht(this._platformLocation.search), o = this._platformLocation.hash;
      return o && n ? `${r}${o}` : r;
    }
    pushState(n, r, o, i) {
      let s = this.prepareExternalUrl(o + ht(i));
      this._platformLocation.pushState(n, r, s);
    }
    replaceState(n, r, o, i) {
      let s = this.prepareExternalUrl(o + ht(i));
      this._platformLocation.replaceState(n, r, s);
    }
    forward() {
      this._platformLocation.forward();
    }
    back() {
      this._platformLocation.back();
    }
    getState() {
      return this._platformLocation.getState();
    }
    historyGo(n = 0) {
      this._platformLocation.historyGo?.(n);
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(du), L(Mp, 8));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac, providedIn: "root" });
    }
  }
  return e16;
})(), SF = (() => {
  class e16 extends qi {
    constructor(n, r) {
      super(), this._platformLocation = n, this._baseHref = "", this._removeListenerFns = [], r != null && (this._baseHref = r);
    }
    ngOnDestroy() {
      for (; this._removeListenerFns.length; ) this._removeListenerFns.pop()();
    }
    onPopState(n) {
      this._removeListenerFns.push(this._platformLocation.onPopState(n), this._platformLocation.onHashChange(n));
    }
    getBaseHref() {
      return this._baseHref;
    }
    path(n = false) {
      let r = this._platformLocation.hash ?? "#";
      return r.length > 0 ? r.substring(1) : r;
    }
    prepareExternalUrl(n) {
      let r = fu(this._baseHref, n);
      return r.length > 0 ? "#" + r : r;
    }
    pushState(n, r, o, i) {
      let s = this.prepareExternalUrl(o + ht(i));
      s.length == 0 && (s = this._platformLocation.pathname), this._platformLocation.pushState(n, r, s);
    }
    replaceState(n, r, o, i) {
      let s = this.prepareExternalUrl(o + ht(i));
      s.length == 0 && (s = this._platformLocation.pathname), this._platformLocation.replaceState(n, r, s);
    }
    forward() {
      this._platformLocation.forward();
    }
    back() {
      this._platformLocation.back();
    }
    getState() {
      return this._platformLocation.getState();
    }
    historyGo(n = 0) {
      this._platformLocation.historyGo?.(n);
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(du), L(Mp, 8));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})(), KE = (() => {
  class e16 {
    constructor(n) {
      this._subject = new Fe(), this._urlChangeListeners = [], this._urlChangeSubscription = null, this._locationStrategy = n;
      let r = this._locationStrategy.getBaseHref();
      this._basePath = tb(vp(Dp(r))), this._locationStrategy.onPopState((o) => {
        this._subject.emit({ url: this.path(true), pop: true, state: o.state, type: o.type });
      });
    }
    ngOnDestroy() {
      this._urlChangeSubscription?.unsubscribe(), this._urlChangeListeners = [];
    }
    path(n = false) {
      return this.normalize(this._locationStrategy.path(n));
    }
    getState() {
      return this._locationStrategy.getState();
    }
    isCurrentPathEqualTo(n, r = "") {
      return this.path() == this.normalize(n + ht(r));
    }
    normalize(n) {
      return e16.stripTrailingSlash(eb(this._basePath, Dp(n)));
    }
    prepareExternalUrl(n) {
      return n && n[0] !== "/" && (n = "/" + n), this._locationStrategy.prepareExternalUrl(n);
    }
    go(n, r = "", o = null) {
      this._locationStrategy.pushState(o, "", n, r), this._notifyUrlChangeListeners(this.prepareExternalUrl(n + ht(r)), o);
    }
    replaceState(n, r = "", o = null) {
      this._locationStrategy.replaceState(o, "", n, r), this._notifyUrlChangeListeners(this.prepareExternalUrl(n + ht(r)), o);
    }
    forward() {
      this._locationStrategy.forward();
    }
    back() {
      this._locationStrategy.back();
    }
    historyGo(n = 0) {
      this._locationStrategy.historyGo?.(n);
    }
    onUrlChange(n) {
      return this._urlChangeListeners.push(n), this._urlChangeSubscription ??= this.subscribe((r) => {
        this._notifyUrlChangeListeners(r.url, r.state);
      }), () => {
        let r = this._urlChangeListeners.indexOf(n);
        this._urlChangeListeners.splice(r, 1), this._urlChangeListeners.length === 0 && (this._urlChangeSubscription?.unsubscribe(), this._urlChangeSubscription = null);
      };
    }
    _notifyUrlChangeListeners(n = "", r) {
      this._urlChangeListeners.forEach((o) => o(n, r));
    }
    subscribe(n, r, o) {
      return this._subject.subscribe({ next: n, error: r, complete: o });
    }
    static {
      this.normalizeQueryParams = ht;
    }
    static {
      this.joinWithSlash = fu;
    }
    static {
      this.stripTrailingSlash = vp;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(qi));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: () => XE(), providedIn: "root" });
    }
  }
  return e16;
})();
function XE() {
  return new KE(L(qi));
}
function eb(e16, t) {
  if (!e16 || !t.startsWith(e16)) return t;
  let n = t.substring(e16.length);
  return n === "" || ["/", ";", "?", "#"].includes(n[0]) ? n : t;
}
function Dp(e16) {
  return e16.replace(/\/index.html$/, "");
}
function tb(e16) {
  if (new RegExp("^(https?:)?//").test(e16)) {
    let [, n] = e16.split(/\/\/[^\/]+/);
    return n;
  }
  return e16;
}
var Tp = (function(e16) {
  return e16[e16.Decimal = 0] = "Decimal", e16[e16.Percent = 1] = "Percent", e16[e16.Currency = 2] = "Currency", e16[e16.Scientific = 3] = "Scientific", e16;
})(Tp || {});
var pe = (function(e16) {
  return e16[e16.Format = 0] = "Format", e16[e16.Standalone = 1] = "Standalone", e16;
})(pe || {}), $ = (function(e16) {
  return e16[e16.Narrow = 0] = "Narrow", e16[e16.Abbreviated = 1] = "Abbreviated", e16[e16.Wide = 2] = "Wide", e16[e16.Short = 3] = "Short", e16;
})($ || {}), Ie = (function(e16) {
  return e16[e16.Short = 0] = "Short", e16[e16.Medium = 1] = "Medium", e16[e16.Long = 2] = "Long", e16[e16.Full = 3] = "Full", e16;
})(Ie || {}), Ee = { Decimal: 0, Group: 1, List: 2, PercentSign: 3, PlusSign: 4, MinusSign: 5, Exponential: 6, SuperscriptingExponent: 7, PerMille: 8, Infinity: 9, NaN: 10, TimeSeparator: 11, CurrencyDecimal: 12, CurrencyGroup: 13 };
function nb(e16) {
  return we(e16)[G.LocaleId];
}
function rb(e16, t, n) {
  let r = we(e16), o = [r[G.DayPeriodsFormat], r[G.DayPeriodsStandalone]], i = Se(o, t);
  return Se(i, n);
}
function ob(e16, t, n) {
  let r = we(e16), o = [r[G.DaysFormat], r[G.DaysStandalone]], i = Se(o, t);
  return Se(i, n);
}
function ib(e16, t, n) {
  let r = we(e16), o = [r[G.MonthsFormat], r[G.MonthsStandalone]], i = Se(o, t);
  return Se(i, n);
}
function sb(e16, t) {
  let r = we(e16)[G.Eras];
  return Se(r, t);
}
function Pi(e16, t) {
  let n = we(e16);
  return Se(n[G.DateFormat], t);
}
function ki(e16, t) {
  let n = we(e16);
  return Se(n[G.TimeFormat], t);
}
function Li(e16, t) {
  let r = we(e16)[G.DateTimeFormat];
  return Se(r, t);
}
function pt(e16, t) {
  let n = we(e16), r = n[G.NumberSymbols][t];
  if (typeof r > "u") {
    if (t === Ee.CurrencyDecimal) return n[G.NumberSymbols][Ee.Decimal];
    if (t === Ee.CurrencyGroup) return n[G.NumberSymbols][Ee.Group];
  }
  return r;
}
function ab(e16, t) {
  return we(e16)[G.NumberFormats][t];
}
function xp(e16) {
  if (!e16[G.ExtraData]) throw new Error(`Missing extra locale data for the locale "${e16[G.LocaleId]}". Use "registerLocaleData" to load new data. See the "I18n guide" on angular.io to know more.`);
}
function cb(e16) {
  let t = we(e16);
  return xp(t), (t[G.ExtraData][2] || []).map((r) => typeof r == "string" ? Xc(r) : [Xc(r[0]), Xc(r[1])]);
}
function ub(e16, t, n) {
  let r = we(e16);
  xp(r);
  let o = [r[G.ExtraData][0], r[G.ExtraData][1]], i = Se(o, t) || [];
  return Se(i, n) || [];
}
function Se(e16, t) {
  for (let n = t; n > -1; n--) if (typeof e16[n] < "u") return e16[n];
  throw new Error("Locale data API: locale data undefined");
}
function Xc(e16) {
  let [t, n] = e16.split(":");
  return { hours: +t, minutes: +n };
}
var lb = /^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/, ji = {}, db = /((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/, gt = (function(e16) {
  return e16[e16.Short = 0] = "Short", e16[e16.ShortGMT = 1] = "ShortGMT", e16[e16.Long = 2] = "Long", e16[e16.Extended = 3] = "Extended", e16;
})(gt || {}), P = (function(e16) {
  return e16[e16.FullYear = 0] = "FullYear", e16[e16.Month = 1] = "Month", e16[e16.Date = 2] = "Date", e16[e16.Hours = 3] = "Hours", e16[e16.Minutes = 4] = "Minutes", e16[e16.Seconds = 5] = "Seconds", e16[e16.FractionalSeconds = 6] = "FractionalSeconds", e16[e16.Day = 7] = "Day", e16;
})(P || {}), F = (function(e16) {
  return e16[e16.DayPeriods = 0] = "DayPeriods", e16[e16.Days = 1] = "Days", e16[e16.Months = 2] = "Months", e16[e16.Eras = 3] = "Eras", e16;
})(F || {});
function fb(e16, t, n, r) {
  let o = Ib(e16);
  t = ft(n, t) || t;
  let s = [], a;
  for (; t; ) if (a = db.exec(t), a) {
    s = s.concat(a.slice(1));
    let l = s.pop();
    if (!l) break;
    t = l;
  } else {
    s.push(t);
    break;
  }
  let c = o.getTimezoneOffset();
  r && (c = Np(r, c), o = wb(o, r, true));
  let u = "";
  return s.forEach((l) => {
    let d = vb(l);
    u += d ? d(o, n, c) : l === "''" ? "'" : l.replace(/(^'|'$)/g, "").replace(/''/g, "'");
  }), u;
}
function Hi(e16, t, n) {
  let r = /* @__PURE__ */ new Date(0);
  return r.setFullYear(e16, t, n), r.setHours(0, 0, 0), r;
}
function ft(e16, t) {
  let n = nb(e16);
  if (ji[n] ??= {}, ji[n][t]) return ji[n][t];
  let r = "";
  switch (t) {
    case "shortDate":
      r = Pi(e16, Ie.Short);
      break;
    case "mediumDate":
      r = Pi(e16, Ie.Medium);
      break;
    case "longDate":
      r = Pi(e16, Ie.Long);
      break;
    case "fullDate":
      r = Pi(e16, Ie.Full);
      break;
    case "shortTime":
      r = ki(e16, Ie.Short);
      break;
    case "mediumTime":
      r = ki(e16, Ie.Medium);
      break;
    case "longTime":
      r = ki(e16, Ie.Long);
      break;
    case "fullTime":
      r = ki(e16, Ie.Full);
      break;
    case "short":
      let o = ft(e16, "shortTime"), i = ft(e16, "shortDate");
      r = Vi(Li(e16, Ie.Short), [o, i]);
      break;
    case "medium":
      let s = ft(e16, "mediumTime"), a = ft(e16, "mediumDate");
      r = Vi(Li(e16, Ie.Medium), [s, a]);
      break;
    case "long":
      let c = ft(e16, "longTime"), u = ft(e16, "longDate");
      r = Vi(Li(e16, Ie.Long), [c, u]);
      break;
    case "full":
      let l = ft(e16, "fullTime"), d = ft(e16, "fullDate");
      r = Vi(Li(e16, Ie.Full), [l, d]);
      break;
  }
  return r && (ji[n][t] = r), r;
}
function Vi(e16, t) {
  return t && (e16 = e16.replace(/\{([^}]+)}/g, function(n, r) {
    return t != null && r in t ? t[r] : n;
  })), e16;
}
function Ve(e16, t, n = "-", r, o) {
  let i = "";
  (e16 < 0 || o && e16 <= 0) && (o ? e16 = -e16 + 1 : (e16 = -e16, i = n));
  let s = String(e16);
  for (; s.length < t; ) s = "0" + s;
  return r && (s = s.slice(s.length - t)), i + s;
}
function hb(e16, t) {
  return Ve(e16, 3).substring(0, t);
}
function Q(e16, t, n = 0, r = false, o = false) {
  return function(i, s) {
    let a = pb(e16, i);
    if ((n > 0 || a > -n) && (a += n), e16 === P.Hours) a === 0 && n === -12 && (a = 12);
    else if (e16 === P.FractionalSeconds) return hb(a, t);
    let c = pt(s, Ee.MinusSign);
    return Ve(a, t, c, r, o);
  };
}
function pb(e16, t) {
  switch (e16) {
    case P.FullYear:
      return t.getFullYear();
    case P.Month:
      return t.getMonth();
    case P.Date:
      return t.getDate();
    case P.Hours:
      return t.getHours();
    case P.Minutes:
      return t.getMinutes();
    case P.Seconds:
      return t.getSeconds();
    case P.FractionalSeconds:
      return t.getMilliseconds();
    case P.Day:
      return t.getDay();
    default:
      throw new Error(`Unknown DateType value "${e16}".`);
  }
}
function H(e16, t, n = pe.Format, r = false) {
  return function(o, i) {
    return gb(o, i, e16, t, n, r);
  };
}
function gb(e16, t, n, r, o, i) {
  switch (n) {
    case F.Months:
      return ib(t, o, r)[e16.getMonth()];
    case F.Days:
      return ob(t, o, r)[e16.getDay()];
    case F.DayPeriods:
      let s = e16.getHours(), a = e16.getMinutes();
      if (i) {
        let u = cb(t), l = ub(t, o, r), d = u.findIndex((h) => {
          if (Array.isArray(h)) {
            let [f, p] = h, g = s >= f.hours && a >= f.minutes, m = s < p.hours || s === p.hours && a < p.minutes;
            if (f.hours < p.hours) {
              if (g && m) return true;
            } else if (g || m) return true;
          } else if (h.hours === s && h.minutes === a) return true;
          return false;
        });
        if (d !== -1) return l[d];
      }
      return rb(t, o, r)[s < 12 ? 0 : 1];
    case F.Eras:
      return sb(t, r)[e16.getFullYear() <= 0 ? 0 : 1];
    default:
      let c = n;
      throw new Error(`unexpected translation type ${c}`);
  }
}
function Bi(e16) {
  return function(t, n, r) {
    let o = -1 * r, i = pt(n, Ee.MinusSign), s = o > 0 ? Math.floor(o / 60) : Math.ceil(o / 60);
    switch (e16) {
      case gt.Short:
        return (o >= 0 ? "+" : "") + Ve(s, 2, i) + Ve(Math.abs(o % 60), 2, i);
      case gt.ShortGMT:
        return "GMT" + (o >= 0 ? "+" : "") + Ve(s, 1, i);
      case gt.Long:
        return "GMT" + (o >= 0 ? "+" : "") + Ve(s, 2, i) + ":" + Ve(Math.abs(o % 60), 2, i);
      case gt.Extended:
        return r === 0 ? "Z" : (o >= 0 ? "+" : "") + Ve(s, 2, i) + ":" + Ve(Math.abs(o % 60), 2, i);
      default:
        throw new Error(`Unknown zone width "${e16}"`);
    }
  };
}
var mb = 0, Ui = 4;
function yb(e16) {
  let t = Hi(e16, mb, 1).getDay();
  return Hi(e16, 0, 1 + (t <= Ui ? Ui : Ui + 7) - t);
}
function Sp(e16) {
  let t = e16.getDay(), n = t === 0 ? -3 : Ui - t;
  return Hi(e16.getFullYear(), e16.getMonth(), e16.getDate() + n);
}
function eu(e16, t = false) {
  return function(n, r) {
    let o;
    if (t) {
      let i = new Date(n.getFullYear(), n.getMonth(), 1).getDay() - 1, s = n.getDate();
      o = 1 + Math.floor((s + i) / 7);
    } else {
      let i = Sp(n), s = yb(i.getFullYear()), a = i.getTime() - s.getTime();
      o = 1 + Math.round(a / 6048e5);
    }
    return Ve(o, e16, pt(r, Ee.MinusSign));
  };
}
function $i(e16, t = false) {
  return function(n, r) {
    let i = Sp(n).getFullYear();
    return Ve(i, e16, pt(r, Ee.MinusSign), t);
  };
}
var tu = {};
function vb(e16) {
  if (tu[e16]) return tu[e16];
  let t;
  switch (e16) {
    case "G":
    case "GG":
    case "GGG":
      t = H(F.Eras, $.Abbreviated);
      break;
    case "GGGG":
      t = H(F.Eras, $.Wide);
      break;
    case "GGGGG":
      t = H(F.Eras, $.Narrow);
      break;
    case "y":
      t = Q(P.FullYear, 1, 0, false, true);
      break;
    case "yy":
      t = Q(P.FullYear, 2, 0, true, true);
      break;
    case "yyy":
      t = Q(P.FullYear, 3, 0, false, true);
      break;
    case "yyyy":
      t = Q(P.FullYear, 4, 0, false, true);
      break;
    case "Y":
      t = $i(1);
      break;
    case "YY":
      t = $i(2, true);
      break;
    case "YYY":
      t = $i(3);
      break;
    case "YYYY":
      t = $i(4);
      break;
    case "M":
    case "L":
      t = Q(P.Month, 1, 1);
      break;
    case "MM":
    case "LL":
      t = Q(P.Month, 2, 1);
      break;
    case "MMM":
      t = H(F.Months, $.Abbreviated);
      break;
    case "MMMM":
      t = H(F.Months, $.Wide);
      break;
    case "MMMMM":
      t = H(F.Months, $.Narrow);
      break;
    case "LLL":
      t = H(F.Months, $.Abbreviated, pe.Standalone);
      break;
    case "LLLL":
      t = H(F.Months, $.Wide, pe.Standalone);
      break;
    case "LLLLL":
      t = H(F.Months, $.Narrow, pe.Standalone);
      break;
    case "w":
      t = eu(1);
      break;
    case "ww":
      t = eu(2);
      break;
    case "W":
      t = eu(1, true);
      break;
    case "d":
      t = Q(P.Date, 1);
      break;
    case "dd":
      t = Q(P.Date, 2);
      break;
    case "c":
    case "cc":
      t = Q(P.Day, 1);
      break;
    case "ccc":
      t = H(F.Days, $.Abbreviated, pe.Standalone);
      break;
    case "cccc":
      t = H(F.Days, $.Wide, pe.Standalone);
      break;
    case "ccccc":
      t = H(F.Days, $.Narrow, pe.Standalone);
      break;
    case "cccccc":
      t = H(F.Days, $.Short, pe.Standalone);
      break;
    case "E":
    case "EE":
    case "EEE":
      t = H(F.Days, $.Abbreviated);
      break;
    case "EEEE":
      t = H(F.Days, $.Wide);
      break;
    case "EEEEE":
      t = H(F.Days, $.Narrow);
      break;
    case "EEEEEE":
      t = H(F.Days, $.Short);
      break;
    case "a":
    case "aa":
    case "aaa":
      t = H(F.DayPeriods, $.Abbreviated);
      break;
    case "aaaa":
      t = H(F.DayPeriods, $.Wide);
      break;
    case "aaaaa":
      t = H(F.DayPeriods, $.Narrow);
      break;
    case "b":
    case "bb":
    case "bbb":
      t = H(F.DayPeriods, $.Abbreviated, pe.Standalone, true);
      break;
    case "bbbb":
      t = H(F.DayPeriods, $.Wide, pe.Standalone, true);
      break;
    case "bbbbb":
      t = H(F.DayPeriods, $.Narrow, pe.Standalone, true);
      break;
    case "B":
    case "BB":
    case "BBB":
      t = H(F.DayPeriods, $.Abbreviated, pe.Format, true);
      break;
    case "BBBB":
      t = H(F.DayPeriods, $.Wide, pe.Format, true);
      break;
    case "BBBBB":
      t = H(F.DayPeriods, $.Narrow, pe.Format, true);
      break;
    case "h":
      t = Q(P.Hours, 1, -12);
      break;
    case "hh":
      t = Q(P.Hours, 2, -12);
      break;
    case "H":
      t = Q(P.Hours, 1);
      break;
    case "HH":
      t = Q(P.Hours, 2);
      break;
    case "m":
      t = Q(P.Minutes, 1);
      break;
    case "mm":
      t = Q(P.Minutes, 2);
      break;
    case "s":
      t = Q(P.Seconds, 1);
      break;
    case "ss":
      t = Q(P.Seconds, 2);
      break;
    case "S":
      t = Q(P.FractionalSeconds, 1);
      break;
    case "SS":
      t = Q(P.FractionalSeconds, 2);
      break;
    case "SSS":
      t = Q(P.FractionalSeconds, 3);
      break;
    case "Z":
    case "ZZ":
    case "ZZZ":
      t = Bi(gt.Short);
      break;
    case "ZZZZZ":
      t = Bi(gt.Extended);
      break;
    case "O":
    case "OO":
    case "OOO":
    case "z":
    case "zz":
    case "zzz":
      t = Bi(gt.ShortGMT);
      break;
    case "OOOO":
    case "ZZZZ":
    case "zzzz":
      t = Bi(gt.Long);
      break;
    default:
      return null;
  }
  return tu[e16] = t, t;
}
function Np(e16, t) {
  e16 = e16.replace(/:/g, "");
  let n = Date.parse("Jan 01, 1970 00:00:00 " + e16) / 6e4;
  return isNaN(n) ? t : n;
}
function Db(e16, t) {
  return e16 = new Date(e16.getTime()), e16.setMinutes(e16.getMinutes() + t), e16;
}
function wb(e16, t, n) {
  let r = n ? -1 : 1, o = e16.getTimezoneOffset(), i = Np(t, o);
  return Db(e16, r * (i - o));
}
function Ib(e16) {
  if (wp(e16)) return e16;
  if (typeof e16 == "number" && !isNaN(e16)) return new Date(e16);
  if (typeof e16 == "string") {
    if (e16 = e16.trim(), /^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(e16)) {
      let [o, i = 1, s = 1] = e16.split("-").map((a) => +a);
      return Hi(o, i - 1, s);
    }
    let n = parseFloat(e16);
    if (!isNaN(e16 - n)) return new Date(n);
    let r;
    if (r = e16.match(lb)) return Eb(r);
  }
  let t = new Date(e16);
  if (!wp(t)) throw new Error(`Unable to convert "${e16}" into a date`);
  return t;
}
function Eb(e16) {
  let t = /* @__PURE__ */ new Date(0), n = 0, r = 0, o = e16[8] ? t.setUTCFullYear : t.setFullYear, i = e16[8] ? t.setUTCHours : t.setHours;
  e16[9] && (n = Number(e16[9] + e16[10]), r = Number(e16[9] + e16[11])), o.call(t, Number(e16[1]), Number(e16[2]) - 1, Number(e16[3]));
  let s = Number(e16[4] || 0) - n, a = Number(e16[5] || 0) - r, c = Number(e16[6] || 0), u = Math.floor(parseFloat("0." + (e16[7] || 0)) * 1e3);
  return i.call(t, s, a, c, u), t;
}
function wp(e16) {
  return e16 instanceof Date && !isNaN(e16.valueOf());
}
var bb = /^(\d+)?\.((\d+)(-(\d+))?)?$/, Ip = 22, zi = ".", Ir = "0", Cb = ";", _b = ",", nu = "#";
function Mb(e16, t, n, r, o, i, s = false) {
  let a = "", c = false;
  if (!isFinite(e16)) a = pt(n, Ee.Infinity);
  else {
    let u = Nb(e16);
    s && (u = Sb(u));
    let l = t.minInt, d = t.minFrac, h = t.maxFrac;
    if (i) {
      let A = i.match(bb);
      if (A === null) throw new Error(`${i} is not a valid digit info`);
      let k = A[1], W = A[3], ne = A[5];
      k != null && (l = ru(k)), W != null && (d = ru(W)), ne != null ? h = ru(ne) : W != null && d > h && (h = d);
    }
    Ab(u, d, h);
    let f = u.digits, p = u.integerLen, g = u.exponent, m = [];
    for (c = f.every((A) => !A); p < l; p++) f.unshift(0);
    for (; p < 0; p++) f.unshift(0);
    p > 0 ? m = f.splice(p, f.length) : (m = f, f = [0]);
    let w = [];
    for (f.length >= t.lgSize && w.unshift(f.splice(-t.lgSize, f.length).join("")); f.length > t.gSize; ) w.unshift(f.splice(-t.gSize, f.length).join(""));
    f.length && w.unshift(f.join("")), a = w.join(pt(n, r)), m.length && (a += pt(n, o) + m.join("")), g && (a += pt(n, Ee.Exponential) + "+" + g);
  }
  return e16 < 0 && !c ? a = t.negPre + a + t.negSuf : a = t.posPre + a + t.posSuf, a;
}
function Tb(e16, t, n) {
  let r = ab(t, Tp.Decimal), o = xb(r, pt(t, Ee.MinusSign));
  return Mb(e16, o, t, Ee.Group, Ee.Decimal, n);
}
function xb(e16, t = "-") {
  let n = { minInt: 1, minFrac: 0, maxFrac: 0, posPre: "", posSuf: "", negPre: "", negSuf: "", gSize: 0, lgSize: 0 }, r = e16.split(Cb), o = r[0], i = r[1], s = o.indexOf(zi) !== -1 ? o.split(zi) : [o.substring(0, o.lastIndexOf(Ir) + 1), o.substring(o.lastIndexOf(Ir) + 1)], a = s[0], c = s[1] || "";
  n.posPre = a.substring(0, a.indexOf(nu));
  for (let l = 0; l < c.length; l++) {
    let d = c.charAt(l);
    d === Ir ? n.minFrac = n.maxFrac = l + 1 : d === nu ? n.maxFrac = l + 1 : n.posSuf += d;
  }
  let u = a.split(_b);
  if (n.gSize = u[1] ? u[1].length : 0, n.lgSize = u[2] || u[1] ? (u[2] || u[1]).length : 0, i) {
    let l = o.length - n.posPre.length - n.posSuf.length, d = i.indexOf(nu);
    n.negPre = i.substring(0, d).replace(/'/g, ""), n.negSuf = i.slice(d + l).replace(/'/g, "");
  } else n.negPre = t + n.posPre, n.negSuf = n.posSuf;
  return n;
}
function Sb(e16) {
  if (e16.digits[0] === 0) return e16;
  let t = e16.digits.length - e16.integerLen;
  return e16.exponent ? e16.exponent += 2 : (t === 0 ? e16.digits.push(0, 0) : t === 1 && e16.digits.push(0), e16.integerLen += 2), e16;
}
function Nb(e16) {
  let t = Math.abs(e16) + "", n = 0, r, o, i, s, a;
  for ((o = t.indexOf(zi)) > -1 && (t = t.replace(zi, "")), (i = t.search(/e/i)) > 0 ? (o < 0 && (o = i), o += +t.slice(i + 1), t = t.substring(0, i)) : o < 0 && (o = t.length), i = 0; t.charAt(i) === Ir; i++) ;
  if (i === (a = t.length)) r = [0], o = 1;
  else {
    for (a--; t.charAt(a) === Ir; ) a--;
    for (o -= i, r = [], s = 0; i <= a; i++, s++) r[s] = Number(t.charAt(i));
  }
  return o > Ip && (r = r.splice(0, Ip - 1), n = o - 1, o = 1), { digits: r, exponent: n, integerLen: o };
}
function Ab(e16, t, n) {
  if (t > n) throw new Error(`The minimum number of digits after fraction (${t}) is higher than the maximum (${n}).`);
  let r = e16.digits, o = r.length - e16.integerLen, i = Math.min(Math.max(t, o), n), s = i + e16.integerLen, a = r[s];
  if (s > 0) {
    r.splice(Math.max(e16.integerLen, s));
    for (let d = s; d < r.length; d++) r[d] = 0;
  } else {
    o = Math.max(0, o), e16.integerLen = 1, r.length = Math.max(1, s = i + 1), r[0] = 0;
    for (let d = 1; d < s; d++) r[d] = 0;
  }
  if (a >= 5) if (s - 1 < 0) {
    for (let d = 0; d > s; d--) r.unshift(0), e16.integerLen++;
    r.unshift(1), e16.integerLen++;
  } else r[s - 1]++;
  for (; o < Math.max(0, i); o++) r.push(0);
  let c = i !== 0, u = t + e16.integerLen, l = r.reduceRight(function(d, h, f, p) {
    return h = h + d, p[f] = h < 10 ? h : h - 10, c && (p[f] === 0 && f >= u ? p.pop() : c = false), h >= 10 ? 1 : 0;
  }, 0);
  l && (r.unshift(l), e16.integerLen++);
}
function ru(e16) {
  let t = parseInt(e16);
  if (isNaN(t)) throw new Error("Invalid integer literal when parsing " + e16);
  return t;
}
function Ap(e16, t) {
  t = encodeURIComponent(t);
  for (let n of e16.split(";")) {
    let r = n.indexOf("="), [o, i] = r == -1 ? [n, ""] : [n.slice(0, r), n.slice(r + 1)];
    if (o.trim() === t) return decodeURIComponent(i);
  }
  return null;
}
var ou = /\s+/, Ep = [], NF = (() => {
  class e16 {
    constructor(n, r) {
      this._ngEl = n, this._renderer = r, this.initialClasses = Ep, this.stateMap = /* @__PURE__ */ new Map();
    }
    set klass(n) {
      this.initialClasses = n != null ? n.trim().split(ou) : Ep;
    }
    set ngClass(n) {
      this.rawClass = typeof n == "string" ? n.trim().split(ou) : n;
    }
    ngDoCheck() {
      for (let r of this.initialClasses) this._updateState(r, true);
      let n = this.rawClass;
      if (Array.isArray(n) || n instanceof Set) for (let r of n) this._updateState(r, true);
      else if (n != null) for (let r of Object.keys(n)) this._updateState(r, !!n[r]);
      this._applyStateDiff();
    }
    _updateState(n, r) {
      let o = this.stateMap.get(n);
      o !== void 0 ? (o.enabled !== r && (o.changed = true, o.enabled = r), o.touched = true) : this.stateMap.set(n, { enabled: r, changed: true, touched: true });
    }
    _applyStateDiff() {
      for (let n of this.stateMap) {
        let r = n[0], o = n[1];
        o.changed ? (this._toggleClass(r, o.enabled), o.changed = false) : o.touched || (o.enabled && this._toggleClass(r, false), this.stateMap.delete(r)), o.touched = false;
      }
    }
    _toggleClass(n, r) {
      n = n.trim(), n.length > 0 && n.split(ou).forEach((o) => {
        r ? this._renderer.addClass(this._ngEl.nativeElement, o) : this._renderer.removeClass(this._ngEl.nativeElement, o);
      });
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(Ot), B(Si));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngClass", ""]], inputs: { klass: [0, "class", "klass"], ngClass: "ngClass" }, standalone: true });
    }
  }
  return e16;
})();
var iu = class {
  constructor(t, n, r, o) {
    this.$implicit = t, this.ngForOf = n, this.index = r, this.count = o;
  }
  get first() {
    return this.index === 0;
  }
  get last() {
    return this.index === this.count - 1;
  }
  get even() {
    return this.index % 2 === 0;
  }
  get odd() {
    return !this.even;
  }
}, AF = (() => {
  class e16 {
    set ngForOf(n) {
      this._ngForOf = n, this._ngForOfDirty = true;
    }
    set ngForTrackBy(n) {
      this._trackByFn = n;
    }
    get ngForTrackBy() {
      return this._trackByFn;
    }
    constructor(n, r, o) {
      this._viewContainer = n, this._template = r, this._differs = o, this._ngForOf = null, this._ngForOfDirty = true, this._differ = null;
    }
    set ngForTemplate(n) {
      n && (this._template = n);
    }
    ngDoCheck() {
      if (this._ngForOfDirty) {
        this._ngForOfDirty = false;
        let n = this._ngForOf;
        if (!this._differ && n) if (0) try {
        } catch {
        }
        else this._differ = this._differs.find(n).create(this.ngForTrackBy);
      }
      if (this._differ) {
        let n = this._differ.diff(this._ngForOf);
        n && this._applyChanges(n);
      }
    }
    _applyChanges(n) {
      let r = this._viewContainer;
      n.forEachOperation((o, i, s) => {
        if (o.previousIndex == null) r.createEmbeddedView(this._template, new iu(o.item, this._ngForOf, -1, -1), s === null ? void 0 : s);
        else if (s == null) r.remove(i === null ? void 0 : i);
        else if (i !== null) {
          let a = r.get(i);
          r.move(a, s), bp(a, o);
        }
      });
      for (let o = 0, i = r.length; o < i; o++) {
        let a = r.get(o).context;
        a.index = o, a.count = i, a.ngForOf = this._ngForOf;
      }
      n.forEachIdentityChange((o) => {
        let i = r.get(o.currentIndex);
        bp(i, o);
      });
    }
    static ngTemplateContextGuard(n, r) {
      return true;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(lt), B(st), B(Yc));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngFor", "", "ngForOf", ""]], inputs: { ngForOf: "ngForOf", ngForTrackBy: "ngForTrackBy", ngForTemplate: "ngForTemplate" }, standalone: true });
    }
  }
  return e16;
})();
function bp(e16, t) {
  e16.context.$implicit = t.item;
}
var OF = (() => {
  class e16 {
    constructor(n, r) {
      this._viewContainer = n, this._context = new su(), this._thenTemplateRef = null, this._elseTemplateRef = null, this._thenViewRef = null, this._elseViewRef = null, this._thenTemplateRef = r;
    }
    set ngIf(n) {
      this._context.$implicit = this._context.ngIf = n, this._updateView();
    }
    set ngIfThen(n) {
      Cp("ngIfThen", n), this._thenTemplateRef = n, this._thenViewRef = null, this._updateView();
    }
    set ngIfElse(n) {
      Cp("ngIfElse", n), this._elseTemplateRef = n, this._elseViewRef = null, this._updateView();
    }
    _updateView() {
      this._context.$implicit ? this._thenViewRef || (this._viewContainer.clear(), this._elseViewRef = null, this._thenTemplateRef && (this._thenViewRef = this._viewContainer.createEmbeddedView(this._thenTemplateRef, this._context))) : this._elseViewRef || (this._viewContainer.clear(), this._thenViewRef = null, this._elseTemplateRef && (this._elseViewRef = this._viewContainer.createEmbeddedView(this._elseTemplateRef, this._context)));
    }
    static ngTemplateContextGuard(n, r) {
      return true;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(lt), B(st));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngIf", ""]], inputs: { ngIf: "ngIf", ngIfThen: "ngIfThen", ngIfElse: "ngIfElse" }, standalone: true });
    }
  }
  return e16;
})(), su = class {
  constructor() {
    this.$implicit = null, this.ngIf = null;
  }
};
function Cp(e16, t) {
  if (!!!(!t || t.createEmbeddedView)) throw new Error(`${e16} must be a TemplateRef, but received '${he(t)}'.`);
}
var Gi = class {
  constructor(t, n) {
    this._viewContainerRef = t, this._templateRef = n, this._created = false;
  }
  create() {
    this._created = true, this._viewContainerRef.createEmbeddedView(this._templateRef);
  }
  destroy() {
    this._created = false, this._viewContainerRef.clear();
  }
  enforceState(t) {
    t && !this._created ? this.create() : !t && this._created && this.destroy();
  }
}, Op = (() => {
  class e16 {
    constructor() {
      this._defaultViews = [], this._defaultUsed = false, this._caseCount = 0, this._lastCaseCheckIndex = 0, this._lastCasesMatched = false;
    }
    set ngSwitch(n) {
      this._ngSwitch = n, this._caseCount === 0 && this._updateDefaultCases(true);
    }
    _addCase() {
      return this._caseCount++;
    }
    _addDefault(n) {
      this._defaultViews.push(n);
    }
    _matchCase(n) {
      let r = n === this._ngSwitch;
      return this._lastCasesMatched ||= r, this._lastCaseCheckIndex++, this._lastCaseCheckIndex === this._caseCount && (this._updateDefaultCases(!this._lastCasesMatched), this._lastCaseCheckIndex = 0, this._lastCasesMatched = false), r;
    }
    _updateDefaultCases(n) {
      if (this._defaultViews.length > 0 && n !== this._defaultUsed) {
        this._defaultUsed = n;
        for (let r of this._defaultViews) r.enforceState(n);
      }
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngSwitch", ""]], inputs: { ngSwitch: "ngSwitch" }, standalone: true });
    }
  }
  return e16;
})(), RF = (() => {
  class e16 {
    constructor(n, r, o) {
      this.ngSwitch = o, o._addCase(), this._view = new Gi(n, r);
    }
    ngDoCheck() {
      this._view.enforceState(this.ngSwitch._matchCase(this.ngSwitchCase));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(lt), B(st), B(Op, 9));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngSwitchCase", ""]], inputs: { ngSwitchCase: "ngSwitchCase" }, standalone: true });
    }
  }
  return e16;
})(), FF = (() => {
  class e16 {
    constructor(n, r, o) {
      o._addDefault(new Gi(n, r));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(lt), B(st), B(Op, 9));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngSwitchDefault", ""]], standalone: true });
    }
  }
  return e16;
})();
var PF = (() => {
  class e16 {
    constructor(n, r, o) {
      this._ngEl = n, this._differs = r, this._renderer = o, this._ngStyle = null, this._differ = null;
    }
    set ngStyle(n) {
      this._ngStyle = n, !this._differ && n && (this._differ = this._differs.find(n).create());
    }
    ngDoCheck() {
      if (this._differ) {
        let n = this._differ.diff(this._ngStyle);
        n && this._applyChanges(n);
      }
    }
    _setStyle(n, r) {
      let [o, i] = n.split("."), s = o.indexOf("-") === -1 ? void 0 : sr.DashCase;
      r != null ? this._renderer.setStyle(this._ngEl.nativeElement, o, i ? `${r}${i}` : r, s) : this._renderer.removeStyle(this._ngEl.nativeElement, o, s);
    }
    _applyChanges(n) {
      n.forEachRemovedItem((r) => this._setStyle(r.key, null)), n.forEachAddedItem((r) => this._setStyle(r.key, r.currentValue)), n.forEachChangedItem((r) => this._setStyle(r.key, r.currentValue));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(Ot), B(Qc), B(Si));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngStyle", ""]], inputs: { ngStyle: "ngStyle" }, standalone: true });
    }
  }
  return e16;
})(), kF = (() => {
  class e16 {
    constructor(n) {
      this._viewContainerRef = n, this._viewRef = null, this.ngTemplateOutletContext = null, this.ngTemplateOutlet = null, this.ngTemplateOutletInjector = null;
    }
    ngOnChanges(n) {
      if (this._shouldRecreateView(n)) {
        let r = this._viewContainerRef;
        if (this._viewRef && r.remove(r.indexOf(this._viewRef)), !this.ngTemplateOutlet) {
          this._viewRef = null;
          return;
        }
        let o = this._createContextForwardProxy();
        this._viewRef = r.createEmbeddedView(this.ngTemplateOutlet, o, { injector: this.ngTemplateOutletInjector ?? void 0 });
      }
    }
    _shouldRecreateView(n) {
      return !!n.ngTemplateOutlet || !!n.ngTemplateOutletInjector;
    }
    _createContextForwardProxy() {
      return new Proxy({}, { set: (n, r, o) => this.ngTemplateOutletContext ? Reflect.set(this.ngTemplateOutletContext, r, o) : false, get: (n, r, o) => {
        if (this.ngTemplateOutletContext) return Reflect.get(this.ngTemplateOutletContext, r, o);
      } });
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(lt));
      };
    }
    static {
      this.\u0275dir = at({ type: e16, selectors: [["", "ngTemplateOutlet", ""]], inputs: { ngTemplateOutletContext: "ngTemplateOutletContext", ngTemplateOutlet: "ngTemplateOutlet", ngTemplateOutletInjector: "ngTemplateOutletInjector" }, standalone: true, features: [dc] });
    }
  }
  return e16;
})();
function br(e16, t) {
  return new C(2100, false);
}
var au = class {
  createSubscription(t, n) {
    return Jc(() => t.subscribe({ next: n, error: (r) => {
      throw r;
    } }));
  }
  dispose(t) {
    Jc(() => t.unsubscribe());
  }
}, cu = class {
  createSubscription(t, n) {
    return t.then(n, (r) => {
      throw r;
    });
  }
  dispose(t) {
  }
}, Ob = new cu(), Rb = new au(), LF = (() => {
  class e16 {
    constructor(n) {
      this._latestValue = null, this.markForCheckOnValueUpdate = true, this._subscription = null, this._obj = null, this._strategy = null, this._ref = n;
    }
    ngOnDestroy() {
      this._subscription && this._dispose(), this._ref = null;
    }
    transform(n) {
      if (!this._obj) {
        if (n) try {
          this.markForCheckOnValueUpdate = false, this._subscribe(n);
        } finally {
          this.markForCheckOnValueUpdate = true;
        }
        return this._latestValue;
      }
      return n !== this._obj ? (this._dispose(), this.transform(n)) : this._latestValue;
    }
    _subscribe(n) {
      this._obj = n, this._strategy = this._selectStrategy(n), this._subscription = this._strategy.createSubscription(n, (r) => this._updateLatestValue(n, r));
    }
    _selectStrategy(n) {
      if (Ri(n)) return Ob;
      if (qc(n)) return Rb;
      throw br(e16, n);
    }
    _dispose() {
      this._strategy.dispose(this._subscription), this._latestValue = null, this._subscription = null, this._obj = null;
    }
    _updateLatestValue(n, r) {
      n === this._obj && (this._latestValue = r, this.markForCheckOnValueUpdate && this._ref?.markForCheck());
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(Fi, 16));
      };
    }
    static {
      this.\u0275pipe = An({ name: "async", type: e16, pure: false, standalone: true });
    }
  }
  return e16;
})();
var Fb = /(?:[0-9A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDE80-\uDEA9\uDEB0\uDEB1\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD50-\uDD52\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E]|\uD838[\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF38\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A])\S*/g, jF = (() => {
  class e16 {
    transform(n) {
      if (n == null) return null;
      if (typeof n != "string") throw br(e16, n);
      return n.replace(Fb, (r) => r[0].toUpperCase() + r.slice(1).toLowerCase());
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275pipe = An({ name: "titlecase", type: e16, pure: true, standalone: true });
    }
  }
  return e16;
})(), VF = (() => {
  class e16 {
    transform(n) {
      if (n == null) return null;
      if (typeof n != "string") throw br(e16, n);
      return n.toUpperCase();
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275pipe = An({ name: "uppercase", type: e16, pure: true, standalone: true });
    }
  }
  return e16;
})(), Pb = "mediumDate", kb = new M(""), Lb = new M(""), BF = (() => {
  class e16 {
    constructor(n, r, o) {
      this.locale = n, this.defaultTimezone = r, this.defaultOptions = o;
    }
    transform(n, r, o, i) {
      if (n == null || n === "" || n !== n) return null;
      try {
        let s = r ?? this.defaultOptions?.dateFormat ?? Pb, a = o ?? this.defaultOptions?.timezone ?? this.defaultTimezone ?? void 0;
        return fb(n, s, i || this.locale, a);
      } catch (s) {
        throw br(e16, s.message);
      }
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(wr, 16), B(kb, 24), B(Lb, 24));
      };
    }
    static {
      this.\u0275pipe = An({ name: "date", type: e16, pure: true, standalone: true });
    }
  }
  return e16;
})();
var $F = (() => {
  class e16 {
    constructor(n) {
      this._locale = n;
    }
    transform(n, r, o) {
      if (!jb(n)) return null;
      o ||= this._locale;
      try {
        let i = Vb(n);
        return Tb(i, o, r);
      } catch (i) {
        throw br(e16, i.message);
      }
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(B(wr, 16));
      };
    }
    static {
      this.\u0275pipe = An({ name: "number", type: e16, pure: true, standalone: true });
    }
  }
  return e16;
})();
function jb(e16) {
  return !(e16 == null || e16 === "" || e16 !== e16);
}
function Vb(e16) {
  if (typeof e16 == "string" && !isNaN(Number(e16) - parseFloat(e16))) return Number(e16);
  if (typeof e16 != "number") throw new Error(`${e16} is not a number`);
  return e16;
}
var UF = (() => {
  class e16 {
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275mod = fr({ type: e16 });
    }
    static {
      this.\u0275inj = lr({});
    }
  }
  return e16;
})(), Bb = "browser", $b = "server";
function Ub(e16) {
  return e16 === Bb;
}
function Hb(e16) {
  return e16 === $b;
}
var HF = (() => {
  class e16 {
    static {
      this.\u0275prov = R({ token: e16, providedIn: "root", factory: () => Ub(D(pr)) ? new uu(D(Er), window) : new lu() });
    }
  }
  return e16;
})(), uu = class {
  constructor(t, n) {
    this.document = t, this.window = n, this.offset = () => [0, 0];
  }
  setOffset(t) {
    Array.isArray(t) ? this.offset = () => t : this.offset = t;
  }
  getScrollPosition() {
    return [this.window.scrollX, this.window.scrollY];
  }
  scrollToPosition(t) {
    this.window.scrollTo(t[0], t[1]);
  }
  scrollToAnchor(t) {
    let n = zb(this.document, t);
    n && (this.scrollToElement(n), n.focus());
  }
  setHistoryScrollRestoration(t) {
    this.window.history.scrollRestoration = t;
  }
  scrollToElement(t) {
    let n = t.getBoundingClientRect(), r = n.left + this.window.pageXOffset, o = n.top + this.window.pageYOffset, i = this.offset();
    this.window.scrollTo(r - i[0], o - i[1]);
  }
};
function zb(e16, t) {
  let n = e16.getElementById(t) || e16.getElementsByName(t)[0];
  if (n) return n;
  if (typeof e16.createTreeWalker == "function" && e16.body && typeof e16.body.attachShadow == "function") {
    let r = e16.createTreeWalker(e16.body, NodeFilter.SHOW_ELEMENT), o = r.currentNode;
    for (; o; ) {
      let i = o.shadowRoot;
      if (i) {
        let s = i.getElementById(t) || i.querySelector(`[name="${t}"]`);
        if (s) return s;
      }
      o = r.nextNode();
    }
  }
  return null;
}
var lu = class {
  setOffset(t) {
  }
  getScrollPosition() {
    return [0, 0];
  }
  scrollToPosition(t) {
  }
  scrollToAnchor(t) {
  }
  setHistoryScrollRestoration(t) {
  }
}, Wi = class {
};
var _r = class {
}, Yi = class {
}, mt = class e11 {
  constructor(t) {
    this.normalizedNames = /* @__PURE__ */ new Map(), this.lazyUpdate = null, t ? typeof t == "string" ? this.lazyInit = () => {
      this.headers = /* @__PURE__ */ new Map(), t.split(`
`).forEach((n) => {
        let r = n.indexOf(":");
        if (r > 0) {
          let o = n.slice(0, r), i = o.toLowerCase(), s = n.slice(r + 1).trim();
          this.maybeSetNormalizedName(o, i), this.headers.has(i) ? this.headers.get(i).push(s) : this.headers.set(i, [s]);
        }
      });
    } : typeof Headers < "u" && t instanceof Headers ? (this.headers = /* @__PURE__ */ new Map(), t.forEach((n, r) => {
      this.setHeaderEntries(r, n);
    })) : this.lazyInit = () => {
      this.headers = /* @__PURE__ */ new Map(), Object.entries(t).forEach(([n, r]) => {
        this.setHeaderEntries(n, r);
      });
    } : this.headers = /* @__PURE__ */ new Map();
  }
  has(t) {
    return this.init(), this.headers.has(t.toLowerCase());
  }
  get(t) {
    this.init();
    let n = this.headers.get(t.toLowerCase());
    return n && n.length > 0 ? n[0] : null;
  }
  keys() {
    return this.init(), Array.from(this.normalizedNames.values());
  }
  getAll(t) {
    return this.init(), this.headers.get(t.toLowerCase()) || null;
  }
  append(t, n) {
    return this.clone({ name: t, value: n, op: "a" });
  }
  set(t, n) {
    return this.clone({ name: t, value: n, op: "s" });
  }
  delete(t, n) {
    return this.clone({ name: t, value: n, op: "d" });
  }
  maybeSetNormalizedName(t, n) {
    this.normalizedNames.has(n) || this.normalizedNames.set(n, t);
  }
  init() {
    this.lazyInit && (this.lazyInit instanceof e11 ? this.copyFrom(this.lazyInit) : this.lazyInit(), this.lazyInit = null, this.lazyUpdate && (this.lazyUpdate.forEach((t) => this.applyUpdate(t)), this.lazyUpdate = null));
  }
  copyFrom(t) {
    t.init(), Array.from(t.headers.keys()).forEach((n) => {
      this.headers.set(n, t.headers.get(n)), this.normalizedNames.set(n, t.normalizedNames.get(n));
    });
  }
  clone(t) {
    let n = new e11();
    return n.lazyInit = this.lazyInit && this.lazyInit instanceof e11 ? this.lazyInit : this, n.lazyUpdate = (this.lazyUpdate || []).concat([t]), n;
  }
  applyUpdate(t) {
    let n = t.name.toLowerCase();
    switch (t.op) {
      case "a":
      case "s":
        let r = t.value;
        if (typeof r == "string" && (r = [r]), r.length === 0) return;
        this.maybeSetNormalizedName(t.name, n);
        let o = (t.op === "a" ? this.headers.get(n) : void 0) || [];
        o.push(...r), this.headers.set(n, o);
        break;
      case "d":
        let i = t.value;
        if (!i) this.headers.delete(n), this.normalizedNames.delete(n);
        else {
          let s = this.headers.get(n);
          if (!s) return;
          s = s.filter((a) => i.indexOf(a) === -1), s.length === 0 ? (this.headers.delete(n), this.normalizedNames.delete(n)) : this.headers.set(n, s);
        }
        break;
    }
  }
  setHeaderEntries(t, n) {
    let r = (Array.isArray(n) ? n : [n]).map((i) => i.toString()), o = t.toLowerCase();
    this.headers.set(o, r), this.maybeSetNormalizedName(t, o);
  }
  forEach(t) {
    this.init(), Array.from(this.normalizedNames.keys()).forEach((n) => t(this.normalizedNames.get(n), this.headers.get(n)));
  }
};
var pu = class {
  encodeKey(t) {
    return Rp(t);
  }
  encodeValue(t) {
    return Rp(t);
  }
  decodeKey(t) {
    return decodeURIComponent(t);
  }
  decodeValue(t) {
    return decodeURIComponent(t);
  }
};
function Wb(e16, t) {
  let n = /* @__PURE__ */ new Map();
  return e16.length > 0 && e16.replace(/^\?/, "").split("&").forEach((o) => {
    let i = o.indexOf("="), [s, a] = i == -1 ? [t.decodeKey(o), ""] : [t.decodeKey(o.slice(0, i)), t.decodeValue(o.slice(i + 1))], c = n.get(s) || [];
    c.push(a), n.set(s, c);
  }), n;
}
var qb = /%(\d[a-f0-9])/gi, Zb = { 40: "@", "3A": ":", 24: "$", "2C": ",", "3B": ";", "3D": "=", "3F": "?", "2F": "/" };
function Rp(e16) {
  return encodeURIComponent(e16).replace(qb, (t, n) => Zb[n] ?? t);
}
function Zi(e16) {
  return `${e16}`;
}
var Ft = class e12 {
  constructor(t = {}) {
    if (this.updates = null, this.cloneFrom = null, this.encoder = t.encoder || new pu(), t.fromString) {
      if (t.fromObject) throw new Error("Cannot specify both fromString and fromObject.");
      this.map = Wb(t.fromString, this.encoder);
    } else t.fromObject ? (this.map = /* @__PURE__ */ new Map(), Object.keys(t.fromObject).forEach((n) => {
      let r = t.fromObject[n], o = Array.isArray(r) ? r.map(Zi) : [Zi(r)];
      this.map.set(n, o);
    })) : this.map = null;
  }
  has(t) {
    return this.init(), this.map.has(t);
  }
  get(t) {
    this.init();
    let n = this.map.get(t);
    return n ? n[0] : null;
  }
  getAll(t) {
    return this.init(), this.map.get(t) || null;
  }
  keys() {
    return this.init(), Array.from(this.map.keys());
  }
  append(t, n) {
    return this.clone({ param: t, value: n, op: "a" });
  }
  appendAll(t) {
    let n = [];
    return Object.keys(t).forEach((r) => {
      let o = t[r];
      Array.isArray(o) ? o.forEach((i) => {
        n.push({ param: r, value: i, op: "a" });
      }) : n.push({ param: r, value: o, op: "a" });
    }), this.clone(n);
  }
  set(t, n) {
    return this.clone({ param: t, value: n, op: "s" });
  }
  delete(t, n) {
    return this.clone({ param: t, value: n, op: "d" });
  }
  toString() {
    return this.init(), this.keys().map((t) => {
      let n = this.encoder.encodeKey(t);
      return this.map.get(t).map((r) => n + "=" + this.encoder.encodeValue(r)).join("&");
    }).filter((t) => t !== "").join("&");
  }
  clone(t) {
    let n = new e12({ encoder: this.encoder });
    return n.cloneFrom = this.cloneFrom || this, n.updates = (this.updates || []).concat(t), n;
  }
  init() {
    this.map === null && (this.map = /* @__PURE__ */ new Map()), this.cloneFrom !== null && (this.cloneFrom.init(), this.cloneFrom.keys().forEach((t) => this.map.set(t, this.cloneFrom.map.get(t))), this.updates.forEach((t) => {
      switch (t.op) {
        case "a":
        case "s":
          let n = (t.op === "a" ? this.map.get(t.param) : void 0) || [];
          n.push(Zi(t.value)), this.map.set(t.param, n);
          break;
        case "d":
          if (t.value !== void 0) {
            let r = this.map.get(t.param) || [], o = r.indexOf(Zi(t.value));
            o !== -1 && r.splice(o, 1), r.length > 0 ? this.map.set(t.param, r) : this.map.delete(t.param);
          } else {
            this.map.delete(t.param);
            break;
          }
      }
    }), this.cloneFrom = this.updates = null);
  }
}, Fp = class {
  constructor(t) {
    this.defaultValue = t;
  }
}, gu = class {
  constructor() {
    this.map = /* @__PURE__ */ new Map();
  }
  set(t, n) {
    return this.map.set(t, n), this;
  }
  get(t) {
    return this.map.has(t) || this.map.set(t, t.defaultValue()), this.map.get(t);
  }
  delete(t) {
    return this.map.delete(t), this;
  }
  has(t) {
    return this.map.has(t);
  }
  keys() {
    return this.map.keys();
  }
};
function Yb(e16) {
  switch (e16) {
    case "DELETE":
    case "GET":
    case "HEAD":
    case "OPTIONS":
    case "JSONP":
      return false;
    default:
      return true;
  }
}
function Pp(e16) {
  return typeof ArrayBuffer < "u" && e16 instanceof ArrayBuffer;
}
function kp(e16) {
  return typeof Blob < "u" && e16 instanceof Blob;
}
function Lp(e16) {
  return typeof FormData < "u" && e16 instanceof FormData;
}
function Qb(e16) {
  return typeof URLSearchParams < "u" && e16 instanceof URLSearchParams;
}
var Cr = class e13 {
  constructor(t, n, r, o) {
    this.url = n, this.body = null, this.reportProgress = false, this.withCredentials = false, this.responseType = "json", this.method = t.toUpperCase();
    let i;
    if (Yb(this.method) || o ? (this.body = r !== void 0 ? r : null, i = o) : i = r, i && (this.reportProgress = !!i.reportProgress, this.withCredentials = !!i.withCredentials, i.responseType && (this.responseType = i.responseType), i.headers && (this.headers = i.headers), i.context && (this.context = i.context), i.params && (this.params = i.params), this.transferCache = i.transferCache), this.headers ??= new mt(), this.context ??= new gu(), !this.params) this.params = new Ft(), this.urlWithParams = n;
    else {
      let s = this.params.toString();
      if (s.length === 0) this.urlWithParams = n;
      else {
        let a = n.indexOf("?"), c = a === -1 ? "?" : a < n.length - 1 ? "&" : "";
        this.urlWithParams = n + c + s;
      }
    }
  }
  serializeBody() {
    return this.body === null ? null : typeof this.body == "string" || Pp(this.body) || kp(this.body) || Lp(this.body) || Qb(this.body) ? this.body : this.body instanceof Ft ? this.body.toString() : typeof this.body == "object" || typeof this.body == "boolean" || Array.isArray(this.body) ? JSON.stringify(this.body) : this.body.toString();
  }
  detectContentTypeHeader() {
    return this.body === null || Lp(this.body) ? null : kp(this.body) ? this.body.type || null : Pp(this.body) ? null : typeof this.body == "string" ? "text/plain" : this.body instanceof Ft ? "application/x-www-form-urlencoded;charset=UTF-8" : typeof this.body == "object" || typeof this.body == "number" || typeof this.body == "boolean" ? "application/json" : null;
  }
  clone(t = {}) {
    let n = t.method || this.method, r = t.url || this.url, o = t.responseType || this.responseType, i = t.transferCache ?? this.transferCache, s = t.body !== void 0 ? t.body : this.body, a = t.withCredentials ?? this.withCredentials, c = t.reportProgress ?? this.reportProgress, u = t.headers || this.headers, l = t.params || this.params, d = t.context ?? this.context;
    return t.setHeaders !== void 0 && (u = Object.keys(t.setHeaders).reduce((h, f) => h.set(f, t.setHeaders[f]), u)), t.setParams && (l = Object.keys(t.setParams).reduce((h, f) => h.set(f, t.setParams[f]), l)), new e13(n, r, s, { params: l, headers: u, context: d, reportProgress: c, responseType: o, withCredentials: a, transferCache: i });
  }
}, Pt = (function(e16) {
  return e16[e16.Sent = 0] = "Sent", e16[e16.UploadProgress = 1] = "UploadProgress", e16[e16.ResponseHeader = 2] = "ResponseHeader", e16[e16.DownloadProgress = 3] = "DownloadProgress", e16[e16.Response = 4] = "Response", e16[e16.User = 5] = "User", e16;
})(Pt || {}), Mr = class {
  constructor(t, n = 200, r = "OK") {
    this.headers = t.headers || new mt(), this.status = t.status !== void 0 ? t.status : n, this.statusText = t.statusText || r, this.url = t.url || null, this.ok = this.status >= 200 && this.status < 300;
  }
}, Qi = class e14 extends Mr {
  constructor(t = {}) {
    super(t), this.type = Pt.ResponseHeader;
  }
  clone(t = {}) {
    return new e14({ headers: t.headers || this.headers, status: t.status !== void 0 ? t.status : this.status, statusText: t.statusText || this.statusText, url: t.url || this.url || void 0 });
  }
}, Tr = class e15 extends Mr {
  constructor(t = {}) {
    super(t), this.type = Pt.Response, this.body = t.body !== void 0 ? t.body : null;
  }
  clone(t = {}) {
    return new e15({ body: t.body !== void 0 ? t.body : this.body, headers: t.headers || this.headers, status: t.status !== void 0 ? t.status : this.status, statusText: t.statusText || this.statusText, url: t.url || this.url || void 0 });
  }
}, Rt = class extends Mr {
  constructor(t) {
    super(t, 0, "Unknown Error"), this.name = "HttpErrorResponse", this.ok = false, this.status >= 200 && this.status < 300 ? this.message = `Http failure during parsing for ${t.url || "(unknown url)"}` : this.message = `Http failure response for ${t.url || "(unknown url)"}: ${t.status} ${t.statusText}`, this.error = t.error || null;
  }
}, Up = 200, Jb = 204;
function hu(e16, t) {
  return { body: t, headers: e16.headers, context: e16.context, observe: e16.observe, params: e16.params, reportProgress: e16.reportProgress, responseType: e16.responseType, withCredentials: e16.withCredentials, transferCache: e16.transferCache };
}
var Kb = (() => {
  class e16 {
    constructor(n) {
      this.handler = n;
    }
    request(n, r, o = {}) {
      let i;
      if (n instanceof Cr) i = n;
      else {
        let c;
        o.headers instanceof mt ? c = o.headers : c = new mt(o.headers);
        let u;
        o.params && (o.params instanceof Ft ? u = o.params : u = new Ft({ fromObject: o.params })), i = new Cr(n, r, o.body !== void 0 ? o.body : null, { headers: c, context: o.context, params: u, reportProgress: o.reportProgress, responseType: o.responseType || "json", withCredentials: o.withCredentials, transferCache: o.transferCache });
      }
      let s = cn(i).pipe(vs((c) => this.handler.handle(c)));
      if (n instanceof Cr || o.observe === "events") return s;
      let a = s.pipe(He((c) => c instanceof Tr));
      switch (o.observe || "body") {
        case "body":
          switch (i.responseType) {
            case "arraybuffer":
              return a.pipe(de((c) => {
                if (c.body !== null && !(c.body instanceof ArrayBuffer)) throw new Error("Response is not an ArrayBuffer.");
                return c.body;
              }));
            case "blob":
              return a.pipe(de((c) => {
                if (c.body !== null && !(c.body instanceof Blob)) throw new Error("Response is not a Blob.");
                return c.body;
              }));
            case "text":
              return a.pipe(de((c) => {
                if (c.body !== null && typeof c.body != "string") throw new Error("Response is not a string.");
                return c.body;
              }));
            case "json":
            default:
              return a.pipe(de((c) => c.body));
          }
        case "response":
          return a;
        default:
          throw new Error(`Unreachable: unhandled observe type ${o.observe}}`);
      }
    }
    delete(n, r = {}) {
      return this.request("DELETE", n, r);
    }
    get(n, r = {}) {
      return this.request("GET", n, r);
    }
    head(n, r = {}) {
      return this.request("HEAD", n, r);
    }
    jsonp(n, r) {
      return this.request("JSONP", n, { params: new Ft().append(r, "JSONP_CALLBACK"), observe: "body", responseType: "json" });
    }
    options(n, r = {}) {
      return this.request("OPTIONS", n, r);
    }
    patch(n, r, o = {}) {
      return this.request("PATCH", n, hu(o, r));
    }
    post(n, r, o = {}) {
      return this.request("POST", n, hu(o, r));
    }
    put(n, r, o = {}) {
      return this.request("PUT", n, hu(o, r));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(_r));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})(), Xb = /^\)\]\}',?\n/, eC = "X-Request-URL";
function jp(e16) {
  if (e16.url) return e16.url;
  let t = eC.toLocaleLowerCase();
  return e16.headers.get(t);
}
var tC = (() => {
  class e16 {
    constructor() {
      this.fetchImpl = D(mu, { optional: true })?.fetch ?? ((...n) => globalThis.fetch(...n)), this.ngZone = D(ee);
    }
    handle(n) {
      return new T((r) => {
        let o = new AbortController();
        return this.doRequest(n, o.signal, r).then(yu, (i) => r.error(new Rt({ error: i }))), () => o.abort();
      });
    }
    doRequest(n, r, o) {
      return xr(this, null, function* () {
        let i = this.createRequestInit(n), s;
        try {
          let f = this.ngZone.runOutsideAngular(() => this.fetchImpl(n.urlWithParams, ie({ signal: r }, i)));
          nC(f), o.next({ type: Pt.Sent }), s = yield f;
        } catch (f) {
          o.error(new Rt({ error: f, status: f.status ?? 0, statusText: f.statusText, url: n.urlWithParams, headers: f.headers }));
          return;
        }
        let a = new mt(s.headers), c = s.statusText, u = jp(s) ?? n.urlWithParams, l = s.status, d = null;
        if (n.reportProgress && o.next(new Qi({ headers: a, status: l, statusText: c, url: u })), s.body) {
          let f = s.headers.get("content-length"), p = [], g = s.body.getReader(), m = 0, w, A, k = typeof Zone < "u" && Zone.current;
          yield this.ngZone.runOutsideAngular(() => xr(this, null, function* () {
            for (; ; ) {
              let { done: ne, value: J } = yield g.read();
              if (ne) break;
              if (p.push(J), m += J.length, n.reportProgress) {
                A = n.responseType === "text" ? (A ?? "") + (w ??= new TextDecoder()).decode(J, { stream: true }) : void 0;
                let Qe = () => o.next({ type: Pt.DownloadProgress, total: f ? +f : void 0, loaded: m, partialText: A });
                k ? k.run(Qe) : Qe();
              }
            }
          }));
          let W = this.concatChunks(p, m);
          try {
            let ne = s.headers.get("Content-Type") ?? "";
            d = this.parseBody(n, W, ne);
          } catch (ne) {
            o.error(new Rt({ error: ne, headers: new mt(s.headers), status: s.status, statusText: s.statusText, url: jp(s) ?? n.urlWithParams }));
            return;
          }
        }
        l === 0 && (l = d ? Up : 0), l >= 200 && l < 300 ? (o.next(new Tr({ body: d, headers: a, status: l, statusText: c, url: u })), o.complete()) : o.error(new Rt({ error: d, headers: a, status: l, statusText: c, url: u }));
      });
    }
    parseBody(n, r, o) {
      switch (n.responseType) {
        case "json":
          let i = new TextDecoder().decode(r).replace(Xb, "");
          return i === "" ? null : JSON.parse(i);
        case "text":
          return new TextDecoder().decode(r);
        case "blob":
          return new Blob([r], { type: o });
        case "arraybuffer":
          return r.buffer;
      }
    }
    createRequestInit(n) {
      let r = {}, o = n.withCredentials ? "include" : void 0;
      if (n.headers.forEach((i, s) => r[i] = s.join(",")), n.headers.has("Accept") || (r.Accept = "application/json, text/plain, */*"), !n.headers.has("Content-Type")) {
        let i = n.detectContentTypeHeader();
        i !== null && (r["Content-Type"] = i);
      }
      return { body: n.serializeBody(), method: n.method, headers: r, credentials: o };
    }
    concatChunks(n, r) {
      let o = new Uint8Array(r), i = 0;
      for (let s of n) o.set(s, i), i += s.length;
      return o;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})(), mu = class {
};
function yu() {
}
function nC(e16) {
  e16.then(yu, yu);
}
function Hp(e16, t) {
  return t(e16);
}
function rC(e16, t) {
  return (n, r) => t.intercept(n, { handle: (o) => e16(o, r) });
}
function oC(e16, t, n) {
  return (r, o) => $d(n, () => t(r, (i) => e16(i, o)));
}
var iC = new M(""), vu = new M(""), sC = new M(""), zp = new M("", { providedIn: "root", factory: () => true });
function aC() {
  let e16 = null;
  return (t, n) => {
    e16 === null && (e16 = (D(iC, { optional: true }) ?? []).reduceRight(rC, Hp));
    let r = D(At);
    if (D(zp)) {
      let i = r.add();
      return e16(t, n).pipe(Hn(() => r.remove(i)));
    } else return e16(t, n);
  };
}
var Vp = (() => {
  class e16 extends _r {
    constructor(n, r) {
      super(), this.backend = n, this.injector = r, this.chain = null, this.pendingTasks = D(At), this.contributeToStability = D(zp);
    }
    handle(n) {
      if (this.chain === null) {
        let r = Array.from(/* @__PURE__ */ new Set([...this.injector.get(vu), ...this.injector.get(sC, [])]));
        this.chain = r.reduceRight((o, i) => oC(o, i, this.injector), Hp);
      }
      if (this.contributeToStability) {
        let r = this.pendingTasks.add();
        return this.chain(n, (o) => this.backend.handle(o)).pipe(Hn(() => this.pendingTasks.remove(r)));
      } else return this.chain(n, (r) => this.backend.handle(r));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(Yi), L(We));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})();
var cC = /^\)\]\}',?\n/;
function uC(e16) {
  return "responseURL" in e16 && e16.responseURL ? e16.responseURL : /^X-Request-URL:/m.test(e16.getAllResponseHeaders()) ? e16.getResponseHeader("X-Request-URL") : null;
}
var Bp = (() => {
  class e16 {
    constructor(n) {
      this.xhrFactory = n;
    }
    handle(n) {
      if (n.method === "JSONP") throw new C(-2800, false);
      let r = this.xhrFactory;
      return (r.\u0275loadImpl ? _e(r.\u0275loadImpl()) : cn(null)).pipe(Yr(() => new T((i) => {
        let s = r.build();
        if (s.open(n.method, n.urlWithParams), n.withCredentials && (s.withCredentials = true), n.headers.forEach((g, m) => s.setRequestHeader(g, m.join(","))), n.headers.has("Accept") || s.setRequestHeader("Accept", "application/json, text/plain, */*"), !n.headers.has("Content-Type")) {
          let g = n.detectContentTypeHeader();
          g !== null && s.setRequestHeader("Content-Type", g);
        }
        if (n.responseType) {
          let g = n.responseType.toLowerCase();
          s.responseType = g !== "json" ? g : "text";
        }
        let a = n.serializeBody(), c = null, u = () => {
          if (c !== null) return c;
          let g = s.statusText || "OK", m = new mt(s.getAllResponseHeaders()), w = uC(s) || n.url;
          return c = new Qi({ headers: m, status: s.status, statusText: g, url: w }), c;
        }, l = () => {
          let { headers: g, status: m, statusText: w, url: A } = u(), k = null;
          m !== Jb && (k = typeof s.response > "u" ? s.responseText : s.response), m === 0 && (m = k ? Up : 0);
          let W = m >= 200 && m < 300;
          if (n.responseType === "json" && typeof k == "string") {
            let ne = k;
            k = k.replace(cC, "");
            try {
              k = k !== "" ? JSON.parse(k) : null;
            } catch (J) {
              k = ne, W && (W = false, k = { error: J, text: k });
            }
          }
          W ? (i.next(new Tr({ body: k, headers: g, status: m, statusText: w, url: A || void 0 })), i.complete()) : i.error(new Rt({ error: k, headers: g, status: m, statusText: w, url: A || void 0 }));
        }, d = (g) => {
          let { url: m } = u(), w = new Rt({ error: g, status: s.status || 0, statusText: s.statusText || "Unknown Error", url: m || void 0 });
          i.error(w);
        }, h = false, f = (g) => {
          h || (i.next(u()), h = true);
          let m = { type: Pt.DownloadProgress, loaded: g.loaded };
          g.lengthComputable && (m.total = g.total), n.responseType === "text" && s.responseText && (m.partialText = s.responseText), i.next(m);
        }, p = (g) => {
          let m = { type: Pt.UploadProgress, loaded: g.loaded };
          g.lengthComputable && (m.total = g.total), i.next(m);
        };
        return s.addEventListener("load", l), s.addEventListener("error", d), s.addEventListener("timeout", d), s.addEventListener("abort", d), n.reportProgress && (s.addEventListener("progress", f), a !== null && s.upload && s.upload.addEventListener("progress", p)), s.send(a), i.next({ type: Pt.Sent }), () => {
          s.removeEventListener("error", d), s.removeEventListener("abort", d), s.removeEventListener("load", l), s.removeEventListener("timeout", d), n.reportProgress && (s.removeEventListener("progress", f), a !== null && s.upload && s.upload.removeEventListener("progress", p)), s.readyState !== s.DONE && s.abort();
        };
      })));
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(Wi));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})(), Gp = new M(""), lC = "XSRF-TOKEN", dC = new M("", { providedIn: "root", factory: () => lC }), fC = "X-XSRF-TOKEN", hC = new M("", { providedIn: "root", factory: () => fC }), Ji = class {
}, pC = (() => {
  class e16 {
    constructor(n, r, o) {
      this.doc = n, this.platform = r, this.cookieName = o, this.lastCookieString = "", this.lastToken = null, this.parseCount = 0;
    }
    getToken() {
      if (this.platform === "server") return null;
      let n = this.doc.cookie || "";
      return n !== this.lastCookieString && (this.parseCount++, this.lastToken = Ap(n, this.cookieName), this.lastCookieString = n), this.lastToken;
    }
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)(L(Er), L(pr), L(dC));
      };
    }
    static {
      this.\u0275prov = R({ token: e16, factory: e16.\u0275fac });
    }
  }
  return e16;
})();
function gC(e16, t) {
  let n = e16.url.toLowerCase();
  if (!D(Gp) || e16.method === "GET" || e16.method === "HEAD" || n.startsWith("http://") || n.startsWith("https://")) return t(e16);
  let r = D(Ji).getToken(), o = D(hC);
  return r != null && !e16.headers.has(o) && (e16 = e16.clone({ headers: e16.headers.set(o, r) })), t(e16);
}
var Wp = (function(e16) {
  return e16[e16.Interceptors = 0] = "Interceptors", e16[e16.LegacyInterceptors = 1] = "LegacyInterceptors", e16[e16.CustomXsrfConfiguration = 2] = "CustomXsrfConfiguration", e16[e16.NoXsrfProtection = 3] = "NoXsrfProtection", e16[e16.JsonpSupport = 4] = "JsonpSupport", e16[e16.RequestsMadeViaParent = 5] = "RequestsMadeViaParent", e16[e16.Fetch = 6] = "Fetch", e16;
})(Wp || {});
function mC(e16, t) {
  return { \u0275kind: e16, \u0275providers: t };
}
function yC(...e16) {
  let t = [Kb, Bp, Vp, { provide: _r, useExisting: Vp }, { provide: Yi, useFactory: () => D(tC, { optional: true }) ?? D(Bp) }, { provide: vu, useValue: gC, multi: true }, { provide: Gp, useValue: true }, { provide: Ji, useClass: pC }];
  for (let n of e16) t.push(...n.\u0275providers);
  return Pd(t);
}
var $p = new M("");
function vC() {
  return mC(Wp.LegacyInterceptors, [{ provide: $p, useFactory: aC }, { provide: vu, useExisting: $p, multi: true }]);
}
var rP = (() => {
  class e16 {
    static {
      this.\u0275fac = function(r) {
        return new (r || e16)();
      };
    }
    static {
      this.\u0275mod = fr({ type: e16 });
    }
    static {
      this.\u0275inj = lr({ providers: [yC(vC())] });
    }
  }
  return e16;
})();
export { z as a, Jp as b, T as c, hs as d, ps as e, Ce as f, jn as g, zn as h, Tg as i, Me as j, xg as k, Sg as l, Xe as m, D0 as n, w0 as o, Vn as p, _e as q, cn as r, ag as s, Ng as t, Ke as u, cg as v, Og as w, de as x, mg as y, Oe as z, Un as A, Dt as B, Fg as C, vg as D, ys as E, Bt as F, Dg as G, wg as H, He as I, Ug as J, zg as K, Gg as L, us as M, vs as N, Ig as O, Wn as P, $t as Q, Ds as R, Wg as S, Bu as T, Zg as U, Hn as V, Is as W, Es as X, Yg as Y, Qg as Z, Jg as _, ds as $, $u as aa, Kg as ba, bg as ca, Yr as da, Hu as ea, Xg as fa, fs as ga, em as ha, C as ia, et as ja, pd as ka, R as la, lr as ma, FO as na, M as oa, O as pa, L as qa, D as ra, Ed as sa, bd as ta, nr as ua, PO as va, fr as wa, at as xa, An as ya, Pd as za, Vd as Aa, We as Ba, $d as Ca, cc as Da, dc as Ea, kO as Fa, LO as Ga, jO as Ha, VO as Ia, BO as Ja, Wy as Ka, ke as La, hr as Ma, At as Na, Fe as Oa, ee as Pa, _t as Qa, $O as Ra, UO as Sa, Ot as Ta, aa as Ua, HO as Va, zO as Wa, dv as Xa, pr as Ya, GO as Za, WO as _a, tn as $a, Cc as ab, qO as bb, ZO as cb, YO as db, QO as eb, JO as fb, Pf as gb, Rv as hb, Ei as ib, KO as jb, Pv as kb, kv as lb, XO as mb, eR as nb, tR as ob, sr as pb, nR as qb, B as rb, rR as sb, st as tb, Mn as ub, Go as vb, Si as wb, lt as xb, Ew as yb, bw as zb, aR as Ab, cR as Bb, uR as Cb, lR as Db, kw as Eb, dR as Fb, Hw as Gb, Aa as Hb, Gw as Ib, Yw as Jb, Kw as Kb, Xw as Lb, tI as Mb, yI as Nb, qh as Ob, vI as Pb, fR as Qb, hR as Rb, pR as Sb, gR as Tb, mR as Ub, yR as Vb, vR as Wb, DR as Xb, wR as Yb, ep as Zb, tp as _b, OI as $b, np as ac, rp as bc, PI as cc, IR as dc, LI as ec, jI as fc, GI as gc, WI as hc, ER as ic, bR as jc, CR as kc, QI as lc, op as mc, JI as nc, _R as oc, MR as pc, TR as qc, xR as rc, SR as sc, NR as tc, AR as uc, OR as vc, RR as wc, XI as xc, ip as yc, eE as zc, tE as Ac, nE as Bc, rE as Cc, oE as Dc, FR as Ec, iE as Fc, sE as Gc, PR as Hc, kR as Ic, LR as Jc, jR as Kc, VR as Lc, BR as Mc, $R as Nc, UR as Oc, HR as Pc, zR as Qc, GR as Rc, WR as Sc, qR as Tc, ZR as Uc, YR as Vc, QR as Wc, JR as Xc, KR as Yc, yE as Zc, vE as _c, XR as $c, DE as ad, Ri as bd, IE as cd, fp as dd, Ln as ed, eF as fd, wr as gd, LE as hd, tF as id, Fi as jd, nF as kd, rF as ld, zE as md, GE as nd, oF as od, Jc as pd, ZE as qd, iF as rd, sF as sd, Kc as td, TF as ud, yp as vd, Er as wd, xF as xd, qi as yd, JE as zd, SF as Ad, KE as Bd, fb as Cd, Ap as Dd, NF as Ed, AF as Fd, OF as Gd, Op as Hd, RF as Id, FF as Jd, PF as Kd, kF as Ld, LF as Md, jF as Nd, VF as Od, BF as Pd, $F as Qd, UF as Rd, Bb as Sd, Ub as Td, Hb as Ud, HF as Vd, Wi as Wd, mt as Xd, Ft as Yd, Fp as Zd, gu as _d, Rt as $d, Kb as ae, iC as be, rP as ce };
