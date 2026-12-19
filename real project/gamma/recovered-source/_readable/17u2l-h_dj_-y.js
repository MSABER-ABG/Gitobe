;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "e658d447-2162-d451-d8d0-9c5e28b08522");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 17911, 612209, (e) => {
  "use strict";
  let t;
  var n, s, o, i, r, a, c, h, l = e.i(350461), u = e.i(221168);
  let d = Math.floor, f = Number.MAX_SAFE_INTEGER, g = "u" > typeof TextEncoder ? new TextEncoder() : null, m = g ? (e2) => g.encode(e2) : (e2) => {
    let t2 = unescape(encodeURIComponent(e2)), n2 = t2.length, s2 = new Uint8Array(n2);
    for (let e3 = 0; e3 < n2; e3++) s2[e3] = t2.codePointAt(e3);
    return s2;
  }, p = "u" < typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  p && 1 === p.decode(new Uint8Array()).length && (p = null);
  let y = (e2, t2) => {
    let n2 = e2.cbuf.length;
    e2.cpos === n2 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(2 * n2), e2.cpos = 0), e2.cbuf[e2.cpos++] = t2;
  }, b = (e2, t2) => {
    for (; t2 > 127; ) y(e2, 128 | 127 & t2), t2 = d(t2 / 128);
    y(e2, 127 & t2);
  }, w = new Uint8Array(3e4), v = w.length / 3, S = g && g.encodeInto ? (e2, t2) => {
    if (t2.length < v) {
      let n2 = g.encodeInto(t2, w).written || 0;
      b(e2, n2);
      for (let t3 = 0; t3 < n2; t3++) y(e2, w[t3]);
    } else C(e2, m(t2));
  } : (e2, t2) => {
    let n2 = unescape(encodeURIComponent(t2)), s2 = n2.length;
    b(e2, s2);
    for (let t3 = 0; t3 < s2; t3++) y(e2, n2.codePointAt(t3));
  }, C = (e2, t2) => {
    b(e2, t2.byteLength), ((e3, t3) => {
      let n2, s2, o2 = e3.cbuf.length, i2 = e3.cpos, r2 = (n2 = o2 - i2) < (s2 = t3.length) ? n2 : s2, a2 = t3.length - r2;
      if (e3.cbuf.set(t3.subarray(0, r2), i2), e3.cpos += r2, a2 > 0) {
        let n3;
        e3.bufs.push(e3.cbuf), e3.cbuf = new Uint8Array((n3 = 2 * o2) > a2 ? n3 : a2), e3.cbuf.set(t3.subarray(r2)), e3.cpos = a2;
      }
    })(e2, t2);
  }, A = Error("Unexpected end of array"), k = Error("Integer out of Range"), D = (e2) => e2.arr[e2.pos++], U = (e2) => {
    let t2 = 0, n2 = 1, s2 = e2.arr.length;
    for (; e2.pos < s2; ) {
      let s3 = e2.arr[e2.pos++];
      if (t2 += (127 & s3) * n2, n2 *= 128, s3 < 128) return t2;
      if (t2 > f) throw k;
    }
    throw A;
  }, P = p ? (e2) => {
    var t2;
    let n2;
    return p.decode((t2 = U(e2), n2 = new Uint8Array(e2.arr.buffer, e2.pos + e2.arr.byteOffset, t2), e2.pos += t2, n2));
  } : (e2) => {
    let t2 = U(e2);
    if (0 === t2) return "";
    {
      let n2 = String.fromCodePoint(D(e2));
      if (--t2 < 100) for (; t2--; ) n2 += String.fromCodePoint(D(e2));
      else for (; t2 > 0; ) {
        let s2 = t2 < 1e4 ? t2 : 1e4, o2 = e2.arr.subarray(e2.pos, e2.pos + s2);
        e2.pos += s2, n2 += String.fromCodePoint.apply(null, o2), t2 -= s2;
      }
      return decodeURIComponent(escape(n2));
    }
  };
  (n = r || (r = {}))[n.Token = 0] = "Token", n[n.PermissionDenied = 1] = "PermissionDenied", n[n.Authenticated = 2] = "Authenticated";
  let O = (e2, t2) => {
    b(e2, r.Token), S(e2, t2);
  }, T = (e2, t2, n2) => {
    switch (U(e2)) {
      case r.PermissionDenied:
        t2(P(e2));
        break;
      case r.Authenticated:
        n2(P(e2));
    }
  }, M = { code: 1009, reason: "Message Too Big" }, E = { code: 4401, reason: "Unauthorized" }, I = { code: 4403, reason: "Forbidden" }, x = (e2) => Array.from(e2.entries()).map(([e3, t2]) => ({ clientId: e3, ...t2 }));
  (s = a || (a = {}))[s.Connecting = 0] = "Connecting", s[s.Open = 1] = "Open", s[s.Closing = 2] = "Closing", s[s.Closed = 3] = "Closed", e.s(["v", 0, I, "y", 0, M, "w", 0, E, "Y", 0, a, "x", 0, x, "V", 0, T, "A", 0, O], 612209);
  var L = e.i(802818);
  async function R(e2) {
    return new Promise((t2, n2) => {
      setTimeout(t2, e2);
    });
  }
  function N(e2, t2) {
    let n2 = t2.delay;
    if (0 === n2) return 0;
    if (t2.factor && (n2 *= Math.pow(t2.factor, e2.attemptNum - 1), 0 !== t2.maxDelay && (n2 = Math.min(n2, t2.maxDelay))), t2.jitter) {
      let e3 = Math.ceil(t2.minDelay);
      n2 = Math.floor(Math.random() * (Math.floor(n2) - e3 + 1)) + e3;
    }
    return Math.round(n2);
  }
  async function H(e2, t2) {
    var n2;
    let s2 = ((n2 = t2) || (n2 = {}), { delay: void 0 === n2.delay ? 200 : n2.delay, initialDelay: void 0 === n2.initialDelay ? 0 : n2.initialDelay, minDelay: void 0 === n2.minDelay ? 0 : n2.minDelay, maxDelay: void 0 === n2.maxDelay ? 0 : n2.maxDelay, factor: void 0 === n2.factor ? 0 : n2.factor, maxAttempts: void 0 === n2.maxAttempts ? 3 : n2.maxAttempts, timeout: void 0 === n2.timeout ? 0 : n2.timeout, jitter: true === n2.jitter, handleError: void 0 === n2.handleError ? null : n2.handleError, handleTimeout: void 0 === n2.handleTimeout ? null : n2.handleTimeout, beforeAttempt: void 0 === n2.beforeAttempt ? null : n2.beforeAttempt, calculateDelay: void 0 === n2.calculateDelay ? null : n2.calculateDelay });
    for (let e3 of ["delay", "initialDelay", "minDelay", "maxDelay", "maxAttempts", "timeout"]) {
      let t3 = s2[e3];
      if (!Number.isInteger(t3) || t3 < 0) throw Error(`Value for ${e3} must be an integer greater than or equal to 0`);
    }
    if (s2.factor.constructor !== Number || s2.factor < 0) throw Error("Value for factor must be a number greater than or equal to 0");
    if (s2.delay < s2.minDelay) throw Error(`delay cannot be less than minDelay (delay: ${s2.delay}, minDelay: ${s2.minDelay}`);
    let o2 = { attemptNum: 0, attemptsRemaining: s2.maxAttempts ? s2.maxAttempts : -1, aborted: false, abort() {
      o2.aborted = true;
    } }, i2 = s2.calculateDelay || N;
    async function r2() {
      if (s2.beforeAttempt && s2.beforeAttempt(o2, s2), o2.aborted) {
        let e3 = Error("Attempt aborted");
        throw e3.code = "ATTEMPT_ABORTED", e3;
      }
      let t3 = async (e3) => {
        if (s2.handleError && await s2.handleError(e3, o2, s2), o2.aborted || 0 === o2.attemptsRemaining) throw e3;
        o2.attemptNum++;
        let t4 = i2(o2, s2);
        return t4 && await R(t4), r2();
      };
      return (o2.attemptsRemaining > 0 && o2.attemptsRemaining--, s2.timeout) ? new Promise((n3, i3) => {
        let r3 = setTimeout(() => {
          if (s2.handleTimeout) try {
            n3(s2.handleTimeout(o2, s2));
          } catch (e3) {
            i3(e3);
          }
          else {
            let e3 = Error(`Retry timeout (attemptNum: ${o2.attemptNum}, timeout: ${s2.timeout})`);
            e3.code = "ATTEMPT_TIMEOUT", i3(e3);
          }
        }, s2.timeout);
        e2(o2, s2).then((e3) => {
          clearTimeout(r3), n3(e3);
        }).catch((e3) => {
          clearTimeout(r3), t3(e3).then(n3).catch(i3);
        });
      }) : e2(o2, s2).catch(t3);
    }
    let a2 = s2.calculateDelay ? s2.calculateDelay(o2, s2) : s2.initialDelay;
    return a2 && await R(a2), r2();
  }
  let B = () => /* @__PURE__ */ new Map(), V = (e2, t2, n2) => {
    let s2 = e2.get(t2);
    return void 0 === s2 && e2.set(t2, s2 = n2()), s2;
  }, j = () => /* @__PURE__ */ new Set(), $ = Array.from, W = String.fromCharCode, _ = /^\s*/g, F = /([A-Z])/g, Q = (e2, t2) => e2.replace(F, (e3) => `${t2}${e3.toLowerCase()}`).replace(_, ""), q = "u" > typeof TextEncoder ? new TextEncoder() : null, z = q ? (e2) => q.encode(e2) : (e2) => {
    let t2 = unescape(encodeURIComponent(e2)), n2 = t2.length, s2 = new Uint8Array(n2);
    for (let e3 = 0; e3 < n2; e3++) s2[e3] = t2.codePointAt(e3);
    return s2;
  }, Y = "u" < typeof TextDecoder ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  Y && 1 === Y.decode(new Uint8Array()).length && (Y = null);
  let J = (e2) => void 0 === e2 ? null : e2, G = new class {
    constructor() {
      this.map = /* @__PURE__ */ new Map();
    }
    setItem(e2, t2) {
      this.map.set(e2, t2);
    }
    getItem(e2) {
      return this.map.get(e2);
    }
  }(), K = true;
  try {
    "u" > typeof localStorage && localStorage && (G = localStorage, K = false);
  } catch (e2) {
  }
  let X = G, Z = Object.keys, ee = (e2, t2) => Object.prototype.hasOwnProperty.call(e2, t2), et = (e2, t2) => {
    if (null == e2 || null == t2) return e2 === t2;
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
        for (let n2 of e2.keys()) if (!t2.has(n2) || !et(e2.get(n2), t2.get(n2))) return false;
        break;
      case Object:
        if (Z(e2).length !== Z(t2).length) return false;
        for (let n2 in e2) if (!ee(e2, n2) || !et(e2[n2], t2[n2])) return false;
        break;
      case Array:
        if (e2.length !== t2.length) return false;
        for (let n2 = 0; n2 < e2.length; n2++) if (!et(e2[n2], t2[n2])) return false;
        break;
      default:
        return false;
    }
    return true;
  }, en = void 0 !== l.default && l.default.release && /node|io\.js/.test(l.default.release.name) && "[object process]" === Object.prototype.toString.call(void 0 !== l.default ? l.default : 0), es = "u" > typeof window && "u" > typeof document && !en;
  "u" > typeof navigator && /Mac/.test(navigator.platform);
  let eo = (e2) => (() => {
    if (void 0 === t) if (en) {
      t = B();
      let e3 = l.default.argv, n2 = null;
      for (let s2 = 0; s2 < e3.length; s2++) {
        let o2 = e3[s2];
        "-" === o2[0] ? (null !== n2 && t.set(n2, ""), n2 = o2) : null !== n2 && (t.set(n2, o2), n2 = null);
      }
      null !== n2 && t.set(n2, "");
    } else "object" == typeof location ? (t = B(), (location.search || "?").slice(1).split("&").forEach((e3) => {
      if (0 !== e3.length) {
        let [n2, s2] = e3.split("=");
        t.set(`--${Q(n2, "-")}`, s2), t.set(`-${Q(n2, "-")}`, s2);
      }
    })) : t = B();
    return t;
  })().has(e2), ei = (e2) => en ? J(l.default.env[e2.toUpperCase()]) : J(X.getItem(e2));
  eo("--production") || ei("production");
  let er = en && ["true", "1", "2"].includes(l.default.env.FORCE_COLOR);
  !eo("no-colors") && (!en || l.default.stdout.isTTY || er) && (!en || eo("color") || er || null !== ei("COLORTERM") || (ei("TERM") || "").includes("color"));
  let ea = Math.floor, ec = Number.MAX_SAFE_INTEGER;
  class eh {
    constructor() {
      this.cpos = 0, this.cbuf = new Uint8Array(100), this.bufs = [];
    }
  }
  let el = () => new eh(), eu = (e2) => {
    let t2 = e2.cpos;
    for (let n2 = 0; n2 < e2.bufs.length; n2++) t2 += e2.bufs[n2].length;
    return t2;
  }, ed = (e2) => {
    let t2 = new Uint8Array(eu(e2)), n2 = 0;
    for (let s2 = 0; s2 < e2.bufs.length; s2++) {
      let o2 = e2.bufs[s2];
      t2.set(o2, n2), n2 += o2.length;
    }
    return t2.set(new Uint8Array(e2.cbuf.buffer, 0, e2.cpos), n2), t2;
  }, ef = (e2, t2) => {
    let n2 = e2.cbuf.length;
    e2.cpos === n2 && (e2.bufs.push(e2.cbuf), e2.cbuf = new Uint8Array(2 * n2), e2.cpos = 0), e2.cbuf[e2.cpos++] = t2;
  }, eg = (e2, t2) => {
    for (; t2 > 127; ) ef(e2, 128 | 127 & t2), t2 = ea(t2 / 128);
    ef(e2, 127 & t2);
  }, em = new Uint8Array(3e4), ep = em.length / 3, ey = q && q.encodeInto ? (e2, t2) => {
    if (t2.length < ep) {
      let n2 = q.encodeInto(t2, em).written || 0;
      eg(e2, n2);
      for (let t3 = 0; t3 < n2; t3++) ef(e2, em[t3]);
    } else eb(e2, z(t2));
  } : (e2, t2) => {
    let n2 = unescape(encodeURIComponent(t2)), s2 = n2.length;
    eg(e2, s2);
    for (let t3 = 0; t3 < s2; t3++) ef(e2, n2.codePointAt(t3));
  }, eb = (e2, t2) => {
    eg(e2, t2.byteLength), ((e3, t3) => {
      let n2, s2, o2 = e3.cbuf.length, i2 = e3.cpos, r2 = (n2 = o2 - i2) < (s2 = t3.length) ? n2 : s2, a2 = t3.length - r2;
      if (e3.cbuf.set(t3.subarray(0, r2), i2), e3.cpos += r2, a2 > 0) {
        let n3;
        e3.bufs.push(e3.cbuf), e3.cbuf = new Uint8Array((n3 = 2 * o2) > a2 ? n3 : a2), e3.cbuf.set(t3.subarray(r2)), e3.cpos = a2;
      }
    })(e2, t2);
  }, ew = Error("Unexpected end of array"), ev = Error("Integer out of Range");
  class eS {
    constructor(e2) {
      this.arr = e2, this.pos = 0;
    }
  }
  let eC = (e2) => new eS(e2), eA = (e2) => {
    var t2;
    let n2;
    return t2 = eD(e2), n2 = new Uint8Array(e2.arr.buffer, e2.pos + e2.arr.byteOffset, t2), e2.pos += t2, n2;
  }, ek = (e2) => e2.arr[e2.pos++], eD = (e2) => {
    let t2 = 0, n2 = 1, s2 = e2.arr.length;
    for (; e2.pos < s2; ) {
      let s3 = e2.arr[e2.pos++];
      if (t2 += (127 & s3) * n2, n2 *= 128, s3 < 128) return t2;
      if (t2 > ec) throw ev;
    }
    throw ew;
  }, eU = Y ? (e2) => Y.decode(eA(e2)) : (e2) => {
    let t2 = eD(e2);
    if (0 === t2) return "";
    {
      let n2 = String.fromCodePoint(ek(e2));
      if (--t2 < 100) for (; t2--; ) n2 += String.fromCodePoint(ek(e2));
      else for (; t2 > 0; ) {
        let s2 = t2 < 1e4 ? t2 : 1e4, o2 = e2.arr.subarray(e2.pos, e2.pos + s2);
        e2.pos += s2, n2 += String.fromCodePoint.apply(null, o2), t2 -= s2;
      }
      return decodeURIComponent(escape(n2));
    }
  }, eP = es ? (e2) => {
    let t2 = "";
    for (let n2 = 0; n2 < e2.byteLength; n2++) t2 += W(e2[n2]);
    return btoa(t2);
  } : (e2) => u.Buffer.from(e2.buffer, e2.byteOffset, e2.byteLength).toString("base64"), eO = es ? (e2) => {
    let t2 = atob(e2), n2 = new Uint8Array(t2.length);
    for (let e3 = 0; e3 < t2.length; e3++) n2[e3] = t2.charCodeAt(e3);
    return n2;
  } : (e2) => {
    let t2, n2 = u.Buffer.from(e2, "base64");
    return t2 = n2.buffer, new Uint8Array(t2, n2.byteOffset, n2.byteLength);
  }, eT = /* @__PURE__ */ new Map(), eM = "u" < typeof BroadcastChannel ? class {
    constructor(e2) {
      let t2;
      this.room = e2, this.onmessage = null, this._onChange = (t3) => t3.key === e2 && null !== this.onmessage && this.onmessage({ data: eO(t3.newValue || "") }), t2 = this._onChange, K || addEventListener("storage", t2);
    }
    postMessage(e2) {
      X.setItem(this.room, eP(new Uint8Array(e2)));
    }
    close() {
      let e2;
      e2 = this._onChange, K || removeEventListener("storage", e2);
    }
  } : BroadcastChannel, eE = (e2) => V(eT, e2, () => {
    let t2 = j(), n2 = new eM(e2);
    return n2.onmessage = (e3) => t2.forEach((t3) => t3(e3.data, "broadcastchannel")), { bc: n2, subs: t2 };
  }), eI = Date.now;
  class ex {
    constructor() {
      this._observers = B();
    }
    on(e2, t2) {
      V(this._observers, e2, j).add(t2);
    }
    once(e2, t2) {
      let n2 = (...s2) => {
        this.off(e2, n2), t2(...s2);
      };
      this.on(e2, n2);
    }
    off(e2, t2) {
      let n2 = this._observers.get(e2);
      void 0 !== n2 && (n2.delete(t2), 0 === n2.size && this._observers.delete(e2));
    }
    emit(e2, t2) {
      return $((this._observers.get(e2) || B()).values()).forEach((e3) => e3(...t2));
    }
    destroy() {
      this._observers = B();
    }
  }
  class eL extends ex {
    constructor(e2) {
      super(), this.doc = e2, this.clientID = e2.clientID, this.states = /* @__PURE__ */ new Map(), this.meta = /* @__PURE__ */ new Map(), this._checkInterval = setInterval(() => {
        let e3 = eI();
        null !== this.getLocalState() && 15e3 <= e3 - this.meta.get(this.clientID).lastUpdated && this.setLocalState(this.getLocalState());
        let t2 = [];
        this.meta.forEach((n2, s2) => {
          s2 !== this.clientID && 3e4 <= e3 - n2.lastUpdated && this.states.has(s2) && t2.push(s2);
        }), t2.length > 0 && eR(this, t2, "timeout");
      }, ea(3e3)), e2.on("destroy", () => {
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
      let t2 = this.clientID, n2 = this.meta.get(t2), s2 = void 0 === n2 ? 0 : n2.clock + 1, o2 = this.states.get(t2);
      null === e2 ? this.states.delete(t2) : this.states.set(t2, e2), this.meta.set(t2, { clock: s2, lastUpdated: eI() });
      let i2 = [], r2 = [], a2 = [], c2 = [];
      null === e2 ? c2.push(t2) : null == o2 ? null != e2 && i2.push(t2) : (r2.push(t2), et(o2, e2) || a2.push(t2)), (i2.length > 0 || a2.length > 0 || c2.length > 0) && this.emit("change", [{ added: i2, updated: a2, removed: c2 }, "local"]), this.emit("update", [{ added: i2, updated: r2, removed: c2 }, "local"]);
    }
    setLocalStateField(e2, t2) {
      let n2 = this.getLocalState();
      null !== n2 && this.setLocalState({ ...n2, [e2]: t2 });
    }
    getStates() {
      return this.states;
    }
  }
  let eR = (e2, t2, n2) => {
    let s2 = [];
    for (let n3 = 0; n3 < t2.length; n3++) {
      let o2 = t2[n3];
      if (e2.states.has(o2)) {
        if (e2.states.delete(o2), o2 === e2.clientID) {
          let t3 = e2.meta.get(o2);
          e2.meta.set(o2, { clock: t3.clock + 1, lastUpdated: eI() });
        }
        s2.push(o2);
      }
    }
    s2.length > 0 && (e2.emit("change", [{ added: [], updated: [], removed: s2 }, n2]), e2.emit("update", [{ added: [], updated: [], removed: s2 }, n2]));
  }, eN = (e2, t2, n2 = e2.states) => {
    let s2 = t2.length, o2 = el();
    eg(o2, s2);
    for (let i2 = 0; i2 < s2; i2++) {
      let s3 = t2[i2], r2 = n2.get(s3) || null, a2 = e2.meta.get(s3).clock;
      eg(o2, s3), eg(o2, a2), ey(o2, JSON.stringify(r2));
    }
    return ed(o2);
  };
  class eH {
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
  (o = c || (c = {}))[o.Sync = 0] = "Sync", o[o.Awareness = 1] = "Awareness", o[o.Auth = 2] = "Auth", o[o.QueryAwareness = 3] = "QueryAwareness", o[o.Stateless = 5] = "Stateless", o[o.CLOSE = 7] = "CLOSE", o[o.SyncStatus = 8] = "SyncStatus", (i = h || (h = {})).Connecting = "connecting", i.Connected = "connected", i.Disconnected = "disconnected";
  class eB {
    constructor(e2) {
      this.data = e2, this.encoder = el(), this.decoder = eC(new Uint8Array(this.data));
    }
    peekVarString() {
      var e2;
      let t2, n2;
      return t2 = (e2 = this.decoder).pos, n2 = eU(e2), e2.pos = t2, n2;
    }
    readVarUint() {
      return eD(this.decoder);
    }
    readVarString() {
      return eU(this.decoder);
    }
    readVarUint8Array() {
      return eA(this.decoder);
    }
    writeVarUint(e2) {
      return eg(this.encoder, e2);
    }
    writeVarString(e2) {
      return ey(this.encoder, e2);
    }
    writeVarUint8Array(e2) {
      return eb(this.encoder, e2);
    }
    length() {
      return eu(this.encoder);
    }
  }
  class eV extends eH {
    constructor(e2) {
      if (super(), this.messageQueue = [], this.configuration = { url: "", document: void 0, WebSocketPolyfill: void 0, parameters: {}, connect: true, broadcast: true, forceSyncInterval: false, messageReconnectTimeout: 3e4, delay: 1e3, initialDelay: 0, factor: 2, maxAttempts: 0, minDelay: 1e3, maxDelay: 3e4, jitter: true, timeout: 0, onOpen: () => null, onConnect: () => null, onMessage: () => null, onOutgoingMessage: () => null, onStatus: () => null, onDisconnect: () => null, onClose: () => null, onDestroy: () => null, onAwarenessUpdate: () => null, onAwarenessChange: () => null, quiet: false, providerMap: /* @__PURE__ */ new Map() }, this.webSocket = null, this.webSocketHandlers = {}, this.shouldConnect = true, this.status = h.Disconnected, this.lastMessageReceived = 0, this.identifier = 0, this.intervals = { forceSync: null, connectionChecker: null }, this.connectionAttempt = null, this.receivedOnOpenPayload = void 0, this.receivedOnStatusPayload = void 0, this.closeTries = 0, this.setConfiguration(e2), this.configuration.WebSocketPolyfill = e2.WebSocketPolyfill ? e2.WebSocketPolyfill : WebSocket, this.on("open", this.configuration.onOpen), this.on("open", this.onOpen.bind(this)), this.on("connect", this.configuration.onConnect), this.on("message", this.configuration.onMessage), this.on("outgoingMessage", this.configuration.onOutgoingMessage), this.on("status", this.configuration.onStatus), this.on("status", this.onStatus.bind(this)), this.on("disconnect", this.configuration.onDisconnect), this.on("close", this.configuration.onClose), this.on("destroy", this.configuration.onDestroy), this.on("awarenessUpdate", this.configuration.onAwarenessUpdate), this.on("awarenessChange", this.configuration.onAwarenessChange), this.on("close", this.onClose.bind(this)), this.on("message", this.onMessage.bind(this)), this.intervals.connectionChecker = setInterval(this.checkConnection.bind(this), this.configuration.messageReconnectTimeout / 10), void 0 !== e2.connect && (this.shouldConnect = e2.connect), !this.shouldConnect) return;
      this.connect();
    }
    async onOpen(e2) {
      this.receivedOnOpenPayload = e2;
    }
    async onStatus(e2) {
      this.receivedOnStatusPayload = e2;
    }
    attach(e2) {
      let t2;
      return this.configuration.providerMap.set(e2.configuration.name, e2), this.status === h.Disconnected && this.shouldConnect && (t2 = this.connect()), this.receivedOnOpenPayload && e2.onOpen(this.receivedOnOpenPayload), this.receivedOnStatusPayload && e2.onStatus(this.receivedOnStatusPayload), t2;
    }
    detach(e2) {
      this.configuration.providerMap.delete(e2.configuration.name);
    }
    setConfiguration(e2 = {}) {
      this.configuration = { ...this.configuration, ...e2 };
    }
    async connect() {
      let e2;
      if (this.status === h.Connected) return;
      this.cancelWebsocketRetry && (this.cancelWebsocketRetry(), this.cancelWebsocketRetry = void 0), this.receivedOnOpenPayload = void 0, this.receivedOnStatusPayload = void 0, this.shouldConnect = true;
      let { retryPromise: t2, cancelFunc: n2 } = (e2 = false, { retryPromise: H(this.createWebSocketConnection.bind(this), { delay: this.configuration.delay, initialDelay: this.configuration.initialDelay, factor: this.configuration.factor, maxAttempts: this.configuration.maxAttempts, minDelay: this.configuration.minDelay, maxDelay: this.configuration.maxDelay, jitter: this.configuration.jitter, timeout: this.configuration.timeout, beforeAttempt: (t3) => {
        (!this.shouldConnect || e2) && t3.abort();
      } }).catch((e3) => {
        if (e3 && "ATTEMPT_ABORTED" !== e3.code) throw e3;
      }), cancelFunc: () => {
        e2 = true;
      } });
      return this.cancelWebsocketRetry = n2, t2;
    }
    attachWebSocketListeners(e2, t2) {
      let { identifier: n2 } = e2, s2 = (e3) => this.emit("message", e3), o2 = (e3) => this.emit("close", { event: e3 }), i2 = (e3) => this.emit("open", e3);
      this.webSocketHandlers[n2] = { message: s2, close: o2, open: i2, error: (e3) => {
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
        var s2;
        null == (s2 = this.webSocket) || s2.removeEventListener(n2, t2[n2]), delete this.webSocketHandlers[e2];
      }), this.webSocket.close(), this.webSocket = null;
    }
    createWebSocketConnection() {
      return new Promise((e2, t2) => {
        this.webSocket && (this.messageQueue = [], this.cleanupWebSocket()), this.lastMessageReceived = 0, this.identifier += 1;
        let n2 = new this.configuration.WebSocketPolyfill(this.url);
        n2.binaryType = "arraybuffer", n2.identifier = this.identifier, this.attachWebSocketListeners(n2, t2), this.webSocket = n2, this.status = h.Connecting, this.emit("status", { status: h.Connecting }), this.connectionAttempt = { resolve: e2, reject: t2 };
      });
    }
    onMessage(e2) {
      var t2;
      this.resolveConnectionAttempt(), this.lastMessageReceived = eI();
      let n2 = new eB(e2.data).peekVarString();
      null == (t2 = this.configuration.providerMap.get(n2)) || t2.onMessage(e2);
    }
    resolveConnectionAttempt() {
      this.connectionAttempt && (this.connectionAttempt.resolve(), this.connectionAttempt = null, this.status = h.Connected, this.emit("status", { status: h.Connected }), this.emit("connect"), this.messageQueue.forEach((e2) => this.send(e2)), this.messageQueue = []);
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
      this.status !== h.Connected || !this.lastMessageReceived || this.configuration.messageReconnectTimeout >= eI() - this.lastMessageReceived || (this.closeTries += 1, this.closeTries > 2 ? (this.onClose({ event: { code: 4408, reason: "forced" } }), this.closeTries = 0) : (null == (e2 = this.webSocket) || e2.close(), this.messageQueue = []));
    }
    get serverUrl() {
      for (; "/" === this.configuration.url[this.configuration.url.length - 1]; ) return this.configuration.url.slice(0, this.configuration.url.length - 1);
      return this.configuration.url;
    }
    get url() {
      let e2 = ((e3, t2) => {
        let n2 = [];
        for (let s2 in e3) n2.push(t2(e3[s2], s2));
        return n2;
      })(this.configuration.parameters, (e3, t2) => `${encodeURIComponent(t2)}=${encodeURIComponent(e3)}`).join("&");
      return `${this.serverUrl}${0 === e2.length ? "" : `?${e2}`}`;
    }
    disconnect() {
      if (this.shouldConnect = false, null !== this.webSocket) try {
        this.webSocket.close(), this.messageQueue = [];
      } catch {
      }
    }
    send(e2) {
      var t2;
      (null == (t2 = this.webSocket) ? void 0 : t2.readyState) === a.Open ? this.webSocket.send(e2) : this.messageQueue.push(e2);
    }
    onClose({ event: e2 }) {
      (this.closeTries = 0, this.cleanupWebSocket(), this.status === h.Connected && (this.status = h.Disconnected, this.emit("status", { status: h.Disconnected }), this.emit("disconnect", { event: e2 })), e2.code === E.code && (e2.reason === E.reason ? console.warn("[HocuspocusProvider] An authentication token is required, but you didn\u2019t send one. Try adding a `token` to your HocuspocusProvider configuration. Won\u2019t try again.") : console.warn(`[HocuspocusProvider] Connection closed with status Unauthorized: ${e2.reason}`), this.shouldConnect = false), e2.code !== I.code || this.configuration.quiet) ? (e2.code === M.code && (console.warn(`[HocuspocusProvider] Connection closed with status MessageTooBig: ${e2.reason}`), this.shouldConnect = false), this.connectionAttempt ? this.rejectConnectionAttempt() : this.shouldConnect && this.connect(), this.shouldConnect || this.status !== h.Disconnected && (this.status = h.Disconnected, this.emit("status", { status: h.Disconnected }), this.emit("disconnect", { event: e2 }))) : console.warn("[HocuspocusProvider] The provided authentication token isn\u2019t allowed to connect to this server. Will try again.");
    }
    destroy() {
      this.emit("destroy"), this.intervals.forceSync && clearInterval(this.intervals.forceSync), clearInterval(this.intervals.connectionChecker), this.stopConnectionAttempt(), this.disconnect(), this.removeAllListeners(), this.cleanupWebSocket();
    }
  }
  let ej = (e2, t2, n2) => {
    eg(e2, 1), eb(e2, L.encodeStateAsUpdate(t2, n2));
  };
  class e$ {
    constructor() {
      this.encoder = el();
    }
    get(e2) {
      return e2.encoder;
    }
    toUint8Array() {
      return ed(this.encoder);
    }
  }
  class eW {
    constructor(e2) {
      this.broadcasted = false, this.message = e2;
    }
    setBroadcasted(e2) {
      return this.broadcasted = e2, this;
    }
    apply(e2, t2) {
      let { message: n2 } = this, s2 = n2.readVarUint(), o2 = n2.length();
      switch (s2) {
        case c.Sync:
          this.applySyncMessage(e2, t2);
          break;
        case c.Awareness:
          this.applyAwarenessMessage(e2);
          break;
        case c.Auth:
          this.applyAuthMessage(e2);
          break;
        case c.QueryAwareness:
          this.applyQueryAwarenessMessage(e2);
          break;
        case c.Stateless:
          e2.receiveStateless(eU(n2.decoder));
          break;
        case c.SyncStatus:
          this.applySyncStatusMessage(e2, 1 === ((e3) => {
            let t3 = e3.arr[e3.pos++], n3 = 63 & t3, s3 = 64, o3 = (64 & t3) > 0 ? -1 : 1;
            if ((128 & t3) == 0) return o3 * n3;
            let i2 = e3.arr.length;
            for (; e3.pos < i2; ) {
              if (n3 += (127 & (t3 = e3.arr[e3.pos++])) * s3, s3 *= 128, t3 < 128) return o3 * n3;
              if (n3 > ec) throw ev;
            }
            throw ew;
          })(n2.decoder));
          break;
        default:
          throw Error(`Can\u2019t apply message of unknown type: ${s2}`);
      }
      n2.length() > o2 + 1 && (this.broadcasted ? e2.broadcast(e$, { encoder: n2.encoder }) : e2.send(e$, { encoder: n2.encoder }));
    }
    applySyncMessage(e2, t2) {
      let { message: n2 } = this;
      n2.writeVarUint(c.Sync);
      let s2 = ((e3, t3, n3, s3) => {
        let o2 = eD(e3);
        switch (o2) {
          case 0:
            ej(t3, n3, eA(e3));
            break;
          case 1:
          case 2:
            var i2 = e3, r2 = n3, a2 = s3;
            try {
              L.applyUpdate(r2, eA(i2), a2);
            } catch (e4) {
              console.error("Caught error while handling a Yjs update", e4);
            }
            break;
          default:
            throw Error("Unknown message type");
        }
        return o2;
      })(n2.decoder, n2.encoder, e2.document, e2);
      t2 && 1 === s2 && (e2.synced = true);
    }
    applySyncStatusMessage(e2, t2) {
      t2 && e2.decrementUnsyncedChanges();
    }
    applyAwarenessMessage(e2) {
      if (!e2.awareness) return;
      let { message: t2 } = this;
      ((e3, t3, n2) => {
        let s2 = eC(t3), o2 = eI(), i2 = [], r2 = [], a2 = [], c2 = [], h2 = eD(s2);
        for (let t4 = 0; t4 < h2; t4++) {
          let t5 = eD(s2), n3 = eD(s2), h3 = JSON.parse(eU(s2)), l2 = e3.meta.get(t5), u2 = e3.states.get(t5), d2 = void 0 === l2 ? 0 : l2.clock;
          (d2 < n3 || d2 === n3 && null === h3 && e3.states.has(t5)) && (null === h3 ? t5 === e3.clientID && null != e3.getLocalState() ? n3++ : e3.states.delete(t5) : e3.states.set(t5, h3), e3.meta.set(t5, { clock: n3, lastUpdated: o2 }), void 0 === l2 && null !== h3 ? i2.push(t5) : void 0 !== l2 && null === h3 ? c2.push(t5) : null !== h3 && (et(h3, u2) || a2.push(t5), r2.push(t5)));
        }
        (i2.length > 0 || a2.length > 0 || c2.length > 0) && e3.emit("change", [{ added: i2, updated: a2, removed: c2 }, n2]), (i2.length > 0 || r2.length > 0 || c2.length > 0) && e3.emit("update", [{ added: i2, updated: r2, removed: c2 }, n2]);
      })(e2.awareness, t2.readVarUint8Array(), e2);
    }
    applyAuthMessage(e2) {
      let { message: t2 } = this;
      T(t2.decoder, e2.permissionDeniedHandler.bind(e2), e2.authenticatedHandler.bind(e2));
    }
    applyQueryAwarenessMessage(e2) {
      if (!e2.awareness) return;
      let { message: t2 } = this;
      t2.writeVarUint(c.Awareness), t2.writeVarUint8Array(eN(e2.awareness, Array.from(e2.awareness.getStates().keys())));
    }
  }
  class e_ {
    constructor(e2, t2 = {}) {
      this.message = new e2(), this.encoder = this.message.get(t2);
    }
    create() {
      return ed(this.encoder);
    }
    send(e2) {
      null == e2 || e2.send(this.create());
    }
    broadcast(e2) {
      ((e3, t2, n2 = null) => {
        let s2 = eE(e3);
        s2.bc.postMessage(t2), s2.subs.forEach((e4) => e4(t2, n2));
      })(e2, this.create());
    }
  }
  class eF extends e$ {
    constructor() {
      super(...arguments), this.type = c.Auth, this.description = "Authentication";
    }
    get(e2) {
      if (void 0 === e2.token) throw Error("The authentication message requires `token` as an argument.");
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), O(this.encoder, e2.token), this.encoder;
    }
  }
  class eQ extends e$ {
    constructor() {
      super(...arguments), this.type = c.Awareness, this.description = "Awareness states update";
    }
    get(e2) {
      let t2;
      if (void 0 === e2.awareness) throw Error("The awareness message requires awareness as an argument");
      if (void 0 === e2.clients) throw Error("The awareness message requires clients as an argument");
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), t2 = void 0 === e2.states ? eN(e2.awareness, e2.clients) : eN(e2.awareness, e2.clients, e2.states), eb(this.encoder, t2), this.encoder;
    }
  }
  class eq extends e$ {
    constructor() {
      super(...arguments), this.type = c.CLOSE, this.description = "Ask the server to close the connection";
    }
    get(e2) {
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), this.encoder;
    }
  }
  class ez extends e$ {
    constructor() {
      super(...arguments), this.type = c.QueryAwareness, this.description = "Queries awareness states";
    }
    get(e2) {
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), this.encoder;
    }
  }
  class eY extends e$ {
    constructor() {
      super(...arguments), this.type = c.Stateless, this.description = "A stateless message";
    }
    get(e2) {
      var t2;
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), ey(this.encoder, null != (t2 = e2.payload) ? t2 : ""), this.encoder;
    }
  }
  class eJ extends e$ {
    constructor() {
      super(...arguments), this.type = c.Sync, this.description = "First sync step";
    }
    get(e2) {
      var t2, n2;
      if (void 0 === e2.document) throw Error("The sync step one message requires document as an argument");
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), t2 = this.encoder, n2 = e2.document, eg(t2, 0), eb(t2, L.encodeStateVector(n2)), this.encoder;
    }
  }
  class eG extends e$ {
    constructor() {
      super(...arguments), this.type = c.Sync, this.description = "Second sync step";
    }
    get(e2) {
      if (void 0 === e2.document) throw Error("The sync step two message requires document as an argument");
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), ej(this.encoder, e2.document), this.encoder;
    }
  }
  class eK extends e$ {
    constructor() {
      super(...arguments), this.type = c.Sync, this.description = "A document update";
    }
    get(e2) {
      var t2, n2;
      return ey(this.encoder, e2.documentName), eg(this.encoder, this.type), t2 = this.encoder, n2 = e2.update, eg(t2, 2), eb(t2, n2), this.encoder;
    }
  }
  class eX extends Error {
    constructor() {
      super(...arguments), this.code = 1001;
    }
  }
  crypto.getRandomValues.bind(crypto), e.s(["a", 0, class extends eH {
    constructor(e2) {
      var t2, n2, s2;
      let o2;
      super(), this.configuration = { name: "", document: void 0, awareness: void 0, token: null, parameters: {}, broadcast: true, forceSyncInterval: false, onAuthenticated: () => null, onAuthenticationFailed: () => null, onOpen: () => null, onConnect: () => null, onMessage: () => null, onOutgoingMessage: () => null, onStatus: () => null, onSynced: () => null, onDisconnect: () => null, onClose: () => null, onDestroy: () => null, onAwarenessUpdate: () => null, onAwarenessChange: () => null, onStateless: () => null, quiet: false, connect: true, preserveConnection: true }, this.subscribedToBroadcastChannel = false, this.isSynced = false, this.unsyncedChanges = 0, this.status = h.Disconnected, this.isAuthenticated = false, this.authorizedScope = void 0, this.mux = (o2 = true, (e3, t3) => {
        if (o2) {
          o2 = false;
          try {
            e3();
          } finally {
            o2 = true;
          }
        } else void 0 !== t3 && t3();
      }), this.intervals = { forceSync: null }, this.isConnected = true, this.boundDocumentUpdateHandler = this.documentUpdateHandler.bind(this), this.boundAwarenessUpdateHandler = this.awarenessUpdateHandler.bind(this), this.boundBroadcastChannelSubscriber = this.broadcastChannelSubscriber.bind(this), this.boundPageHide = this.pageHide.bind(this), this.boundOnOpen = this.onOpen.bind(this), this.boundOnClose = this.onClose.bind(this), this.boundOnStatus = this.onStatus.bind(this), this.forwardConnect = (e3) => this.emit("connect", e3), this.forwardOpen = (e3) => this.emit("open", e3), this.forwardClose = (e3) => this.emit("close", e3), this.forwardDisconnect = (e3) => this.emit("disconnect", e3), this.forwardDestroy = (e3) => this.emit("destroy", e3), this.setConfiguration(e2), this.configuration.document = e2.document ? e2.document : new L.Doc(), this.configuration.awareness = void 0 !== e2.awareness ? e2.awareness : new eL(this.document), this.on("open", this.configuration.onOpen), this.on("message", this.configuration.onMessage), this.on("outgoingMessage", this.configuration.onOutgoingMessage), this.on("synced", this.configuration.onSynced), this.on("destroy", this.configuration.onDestroy), this.on("awarenessUpdate", this.configuration.onAwarenessUpdate), this.on("awarenessChange", this.configuration.onAwarenessChange), this.on("stateless", this.configuration.onStateless), this.on("authenticated", this.configuration.onAuthenticated), this.on("authenticationFailed", this.configuration.onAuthenticationFailed), this.configuration.websocketProvider.on("connect", this.configuration.onConnect), this.configuration.websocketProvider.on("connect", this.forwardConnect), this.configuration.websocketProvider.on("open", this.boundOnOpen), this.configuration.websocketProvider.on("open", this.forwardOpen), this.configuration.websocketProvider.on("close", this.boundOnClose), this.configuration.websocketProvider.on("close", this.configuration.onClose), this.configuration.websocketProvider.on("close", this.forwardClose), this.configuration.websocketProvider.on("status", this.boundOnStatus), this.configuration.websocketProvider.on("disconnect", this.configuration.onDisconnect), this.configuration.websocketProvider.on("disconnect", this.forwardDisconnect), this.configuration.websocketProvider.on("destroy", this.configuration.onDestroy), this.configuration.websocketProvider.on("destroy", this.forwardDestroy), null == (t2 = this.awareness) || t2.on("update", () => {
        this.emit("awarenessUpdate", { states: x(this.awareness.getStates()) });
      }), null == (n2 = this.awareness) || n2.on("change", () => {
        this.emit("awarenessChange", { states: x(this.awareness.getStates()) });
      }), this.document.on("update", this.boundDocumentUpdateHandler), null == (s2 = this.awareness) || s2.on("update", this.boundAwarenessUpdateHandler), this.registerEventListeners(), this.configuration.forceSyncInterval && "number" == typeof this.configuration.forceSyncInterval && (this.intervals.forceSync = setInterval(this.forceSync.bind(this), this.configuration.forceSyncInterval)), this.configuration.websocketProvider.attach(this);
    }
    onStatus({ status: e2 }) {
      this.status = e2, this.configuration.onStatus({ status: e2 }), this.emit("status", { status: e2 });
    }
    setConfiguration(e2 = {}) {
      !e2.websocketProvider && e2.url && (this.configuration.websocketProvider = new eV({ url: e2.url, connect: e2.connect, parameters: e2.parameters })), this.configuration = { ...this.configuration, ...e2 };
    }
    get document() {
      return this.configuration.document;
    }
    get awareness() {
      return this.configuration.awareness;
    }
    get hasUnsyncedChanges() {
      return this.unsyncedChanges > 0;
    }
    resetUnsyncedChanges() {
      this.unsyncedChanges = 1, this.emit("unsyncedChanges", this.unsyncedChanges);
    }
    incrementUnsyncedChanges() {
      this.unsyncedChanges += 1, this.emit("unsyncedChanges", this.unsyncedChanges);
    }
    decrementUnsyncedChanges() {
      this.unsyncedChanges -= 1, 0 === this.unsyncedChanges && (this.synced = true), this.emit("unsyncedChanges", this.unsyncedChanges);
    }
    forceSync() {
      this.resetUnsyncedChanges(), this.send(eJ, { document: this.document, documentName: this.configuration.name });
    }
    pageHide() {
      this.awareness && eR(this.awareness, [this.document.clientID], "page hide");
    }
    registerEventListeners() {
      "u" > typeof window && "addEventListener" in window && window.addEventListener("pagehide", this.boundPageHide);
    }
    sendStateless(e2) {
      this.send(eY, { documentName: this.configuration.name, payload: e2 });
    }
    documentUpdateHandler(e2, t2) {
      t2 !== this && (this.incrementUnsyncedChanges(), this.send(eK, { update: e2, documentName: this.configuration.name }, true));
    }
    awarenessUpdateHandler({ added: e2, updated: t2, removed: n2 }, s2) {
      let o2 = e2.concat(t2).concat(n2);
      this.send(eQ, { awareness: this.awareness, clients: o2, documentName: this.configuration.name }, true);
    }
    get synced() {
      return this.isSynced;
    }
    set synced(e2) {
      this.isSynced !== e2 && (this.isSynced = e2, this.emit("synced", { state: e2 }), this.emit("sync", { state: e2 }));
    }
    receiveStateless(e2) {
      this.emit("stateless", { payload: e2 });
    }
    get isAuthenticationRequired() {
      return !!this.configuration.token && !this.isAuthenticated;
    }
    async connect() {
      return this.configuration.broadcast && this.subscribeToBroadcastChannel(), this.configuration.websocketProvider.shouldConnect = true, this.configuration.websocketProvider.attach(this);
    }
    disconnect() {
      this.disconnectBroadcastChannel(), this.configuration.websocketProvider.detach(this), this.isConnected = false, this.configuration.preserveConnection || this.configuration.websocketProvider.disconnect();
    }
    async onOpen(e2) {
      let t2;
      this.isAuthenticated = false, this.isConnected = true, this.emit("open", { event: e2 });
      try {
        t2 = await this.getToken();
      } catch (e3) {
        this.permissionDeniedHandler(`Failed to get token: ${e3}`);
        return;
      }
      this.isAuthenticationRequired && this.send(eF, { token: t2, documentName: this.configuration.name }), this.startSync();
    }
    async getToken() {
      return "function" == typeof this.configuration.token ? await this.configuration.token() : this.configuration.token;
    }
    startSync() {
      this.resetUnsyncedChanges(), this.send(eJ, { document: this.document, documentName: this.configuration.name }), this.awareness && null !== this.awareness.getLocalState() && this.send(eQ, { awareness: this.awareness, clients: [this.document.clientID], documentName: this.configuration.name });
    }
    send(e2, t2, n2 = false) {
      if (!this.isConnected) return;
      n2 && this.mux(() => {
        this.broadcast(e2, t2);
      });
      let s2 = new e_(e2, t2);
      this.emit("outgoingMessage", { message: s2.message }), s2.send(this.configuration.websocketProvider);
    }
    onMessage(e2) {
      let t2 = new eB(e2.data), n2 = t2.readVarString();
      t2.writeVarString(n2), this.emit("message", { event: e2, message: new eB(e2.data) }), new eW(t2).apply(this, true);
    }
    onClose(e2) {
      this.isAuthenticated = false, this.synced = false, this.awareness && eR(this.awareness, Array.from(this.awareness.getStates().keys()).filter((e3) => e3 !== this.document.clientID), this);
    }
    destroy() {
      this.emit("destroy"), this.intervals.forceSync && clearInterval(this.intervals.forceSync), this.awareness && (eR(this.awareness, [this.document.clientID], "provider destroy"), this.awareness.off("update", this.boundAwarenessUpdateHandler), this.awareness.destroy()), this.document.off("update", this.boundDocumentUpdateHandler), this.removeAllListeners(), this.configuration.websocketProvider.off("connect", this.configuration.onConnect), this.configuration.websocketProvider.off("connect", this.forwardConnect), this.configuration.websocketProvider.off("open", this.boundOnOpen), this.configuration.websocketProvider.off("open", this.forwardOpen), this.configuration.websocketProvider.off("close", this.boundOnClose), this.configuration.websocketProvider.off("close", this.configuration.onClose), this.configuration.websocketProvider.off("close", this.forwardClose), this.configuration.websocketProvider.off("status", this.boundOnStatus), this.configuration.websocketProvider.off("disconnect", this.configuration.onDisconnect), this.configuration.websocketProvider.off("disconnect", this.forwardDisconnect), this.configuration.websocketProvider.off("destroy", this.configuration.onDestroy), this.configuration.websocketProvider.off("destroy", this.forwardDestroy), this.send(eq, { documentName: this.configuration.name }), this.disconnect(), "u" > typeof window && "removeEventListener" in window && window.removeEventListener("pagehide", this.boundPageHide);
    }
    permissionDeniedHandler(e2) {
      this.emit("authenticationFailed", { reason: e2 }), this.isAuthenticated = false, this.disconnect(), this.status = h.Disconnected;
    }
    authenticatedHandler(e2) {
      this.isAuthenticated = true, this.authorizedScope = e2, this.emit("authenticated");
    }
    get broadcastChannel() {
      return `${this.configuration.name}`;
    }
    broadcastChannelSubscriber(e2) {
      this.mux(() => {
        let t2 = new eB(e2), n2 = t2.readVarString();
        t2.writeVarString(n2), new eW(t2).setBroadcasted(true).apply(this, false);
      });
    }
    subscribeToBroadcastChannel() {
      if (!this.subscribedToBroadcastChannel) {
        var e2, t2;
        e2 = this.broadcastChannel, t2 = this.boundBroadcastChannelSubscriber, eE(e2).subs.add(t2), this.subscribedToBroadcastChannel = true;
      }
      this.mux(() => {
        this.broadcast(eJ, { document: this.document, documentName: this.configuration.name }), this.broadcast(eG, { document: this.document, documentName: this.configuration.name }), this.broadcast(ez, { document: this.document, documentName: this.configuration.name }), this.awareness && this.broadcast(eQ, { awareness: this.awareness, clients: [this.document.clientID], document: this.document, documentName: this.configuration.name });
      });
    }
    disconnectBroadcastChannel() {
      if (this.awareness && this.send(eQ, { awareness: this.awareness, clients: [this.document.clientID], states: /* @__PURE__ */ new Map(), documentName: this.configuration.name }, true), this.subscribedToBroadcastChannel) {
        var e2, t2;
        let n2;
        e2 = this.broadcastChannel, t2 = this.boundBroadcastChannelSubscriber, (n2 = eE(e2)).subs.delete(t2) && 0 === n2.subs.size && (n2.bc.close(), eT.delete(e2)), this.subscribedToBroadcastChannel = false;
      }
    }
    broadcast(e2, t2) {
      !this.configuration.broadcast || this.subscribedToBroadcastChannel && new e_(e2, t2).broadcast(this.broadcastChannel);
    }
    setAwarenessField(e2, t2) {
      if (!this.awareness) throw new eX(`Cannot set awareness field "${e2}" to ${JSON.stringify(t2)}. You have disabled Awareness for this provider by explicitly passing awareness: null in the provider configuration.`);
      this.awareness.setLocalStateField(e2, t2);
    }
  }, "g", 0, eV, "d", 0, c, "x", 0, h], 17911);
}]);
