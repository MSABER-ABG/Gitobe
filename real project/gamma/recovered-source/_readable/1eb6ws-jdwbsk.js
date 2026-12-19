;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9b36e424-2aad-beba-b389-2ac0571c9836");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 931140, (t) => {
  "use strict";
  var e = t.i(653541), n = t.i(410544);
  function r(t2) {
    let n2 = t2.__SENTRY__ = t2.__SENTRY__ || {};
    return n2.version = n2.version || e.f, n2[e.f] = n2[e.f] || {};
  }
  t.s(["u", 0, function(t2, r2, i = n.f) {
    let s = i.__SENTRY__ = i.__SENTRY__ || {}, o = s[e.f] = s[e.f] || {};
    return o[t2] || (o[t2] = r2());
  }, "t", 0, function() {
    return r(n.f), n.f;
  }, "y", 0, r]);
}, 664660, (t) => {
  "use strict";
  let e = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
  t.s(["f", 0, e]);
}, 275885, 817433, 871766, 254402, 73565, 428659, 414697, 451048, 400403, 684293, 872028, 676082, 980323, 111053, 357082, 574860, 363254, 63104, 442044, 22511, 157821, 958927, 76357, 266361, 893859, 386038, 732275, 359546, 333226, 540735, 272536, 929203, (t) => {
  "use strict";
  let e, n, r, i;
  var s = t.i(931140), o = t.i(664660), a = t.i(387395), c = t.i(847378);
  function u(t10) {
    let e2 = (0, c.R)(), n2 = { sid: (0, a.c)(), init: true, timestamp: e2, started: e2, duration: 0, status: "ok", errors: 0, ignoreDuration: false, toJSON: () => {
      var t11;
      return t11 = n2, { sid: `${t11.sid}`, init: t11.init, started: new Date(1e3 * t11.started).toISOString(), timestamp: new Date(1e3 * t11.timestamp).toISOString(), status: t11.status, errors: t11.errors, did: "number" == typeof t11.did || "string" == typeof t11.did ? `${t11.did}` : void 0, duration: t11.duration, abnormal_mechanism: t11.abnormal_mechanism, attrs: { release: t11.release, environment: t11.environment, ip_address: t11.ipAddress, user_agent: t11.userAgent } };
    } };
    return t10 && l(n2, t10), n2;
  }
  function l(t10, e2 = {}) {
    if (e2.user && (!t10.ipAddress && e2.user.ip_address && (t10.ipAddress = e2.user.ip_address), t10.did || e2.did || (t10.did = e2.user.id || e2.user.email || e2.user.username)), t10.timestamp = e2.timestamp || (0, c.R)(), e2.abnormal_mechanism && (t10.abnormal_mechanism = e2.abnormal_mechanism), e2.ignoreDuration && (t10.ignoreDuration = e2.ignoreDuration), e2.sid && (t10.sid = 32 === e2.sid.length ? e2.sid : (0, a.c)()), void 0 !== e2.init && (t10.init = e2.init), !t10.did && e2.did && (t10.did = `${e2.did}`), "number" == typeof e2.started && (t10.started = e2.started), t10.ignoreDuration) t10.duration = void 0;
    else if ("number" == typeof e2.duration) t10.duration = e2.duration;
    else {
      let e3 = t10.timestamp - t10.started;
      t10.duration = e3 >= 0 ? e3 : 0;
    }
    e2.release && (t10.release = e2.release), e2.environment && (t10.environment = e2.environment), !t10.ipAddress && e2.ipAddress && (t10.ipAddress = e2.ipAddress), !t10.userAgent && e2.userAgent && (t10.userAgent = e2.userAgent), "number" == typeof e2.errors && (t10.errors = e2.errors), e2.status && (t10.status = e2.status);
  }
  function p(t10, e2) {
    let n2 = {};
    e2 ? n2 = { status: e2 } : "ok" === t10.status && (n2 = { status: "exited" }), l(t10, n2);
  }
  t.s(["n", 0, p, "r", 0, u, "d", 0, l], 817433);
  var f = t.i(182021), d = t.i(914046), h = t.i(899619);
  function _(t10, e2, n2 = 2) {
    if (!e2 || "object" != typeof e2 || n2 <= 0) return e2;
    if (t10 && 0 === Object.keys(e2).length) return t10;
    let r2 = { ...t10 };
    for (let t11 in e2) Object.prototype.hasOwnProperty.call(e2, t11) && (r2[t11] = _(r2[t11], e2[t11], n2 - 1));
    return r2;
  }
  function g() {
    return (0, a.c)();
  }
  function m() {
    return (0, a.c)().substring(16);
  }
  t.s(["f", 0, _], 871766), t.s(["d", 0, m, "u", 0, g], 254402);
  var y = t.i(479838), b = t.i(399677);
  class v {
    constructor() {
      this._notifyingListeners = false, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._attributes = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, (0, h.O)(this, "refs", {}), this._propagationContext = { traceId: g(), sampleRand: (0, y.T)() };
    }
    clone() {
      let t10 = new v();
      return t10._breadcrumbs = [...this._breadcrumbs], t10._tags = { ...this._tags }, t10._attributes = { ...this._attributes }, t10._extra = { ...this._extra }, t10._contexts = { ...this._contexts }, this._contexts.flags && (t10._contexts.flags = { values: [...this._contexts.flags.values] }), t10._user = this._user, t10._level = this._level, t10._session = this._session, t10._transactionName = this._transactionName, t10._fingerprint = this._fingerprint, t10._eventProcessors = [...this._eventProcessors], t10._attachments = [...this._attachments], t10._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }, t10._propagationContext = { ...this._propagationContext }, t10._client = this._client, t10._lastEventId = this._lastEventId, t10._conversationId = this._conversationId, t10.refs = { ...this.refs }, t10;
    }
    setClient(t10) {
      this._client = t10;
    }
    setLastEventId(t10) {
      this._lastEventId = t10;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(t10) {
      this._scopeListeners.push(t10);
    }
    addEventProcessor(t10) {
      return this._eventProcessors.push(t10), this;
    }
    setUser(t10) {
      return this._user = t10 || { email: void 0, id: void 0, ip_address: void 0, username: void 0 }, this._session && l(this._session, { user: t10 }), this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    setConversationId(t10) {
      return this._conversationId = t10 || void 0, this._notifyScopeListeners(), this;
    }
    setTags(t10) {
      return this._tags = { ...this._tags, ...t10 }, this._notifyScopeListeners(), this;
    }
    setTag(t10, e2) {
      return this.setTags({ [t10]: e2 });
    }
    setAttributes(t10) {
      return this._attributes = { ...this._attributes, ...t10 }, this._notifyScopeListeners(), this;
    }
    setAttribute(t10, e2) {
      return this.setAttributes({ [t10]: e2 });
    }
    removeAttribute(t10) {
      return t10 in this._attributes && (delete this._attributes[t10], this._notifyScopeListeners()), this;
    }
    setExtras(t10) {
      return this._extra = { ...this._extra, ...t10 }, this._notifyScopeListeners(), this;
    }
    setExtra(t10, e2) {
      return this._extra = { ...this._extra, [t10]: e2 }, this._notifyScopeListeners(), this;
    }
    setFingerprint(t10) {
      return this._fingerprint = t10, this._notifyScopeListeners(), this;
    }
    setLevel(t10) {
      return this._level = t10, this._notifyScopeListeners(), this;
    }
    setTransactionName(t10) {
      return this._transactionName = t10, this._notifyScopeListeners(), this;
    }
    setContext(t10, e2) {
      return null === e2 ? delete this._contexts[t10] : this._contexts[t10] = e2, this._notifyScopeListeners(), this;
    }
    setSession(t10) {
      return t10 ? this._session = t10 : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(t10) {
      if (!t10) return this;
      let e2 = "function" == typeof t10 ? t10(this) : t10, { tags: n2, attributes: r2, extra: i2, user: s2, contexts: o2, level: a2, fingerprint: c2 = [], propagationContext: u2, conversationId: l2 } = (e2 instanceof v ? e2.getScopeData() : (0, d.d)(e2) ? t10 : void 0) || {};
      return this._tags = { ...this._tags, ...n2 }, this._attributes = { ...this._attributes, ...r2 }, this._extra = { ...this._extra, ...i2 }, this._contexts = { ...this._contexts, ...o2 }, s2 && Object.keys(s2).length && (this._user = s2), a2 && (this._level = a2), c2.length && (this._fingerprint = c2), u2 && (this._propagationContext = u2), l2 && (this._conversationId = l2), this;
    }
    addBreadcrumb(t10, e2) {
      let n2 = "number" == typeof e2 ? e2 : 100;
      if (n2 <= 0) return this;
      let r2 = { timestamp: (0, c.i)(), ...t10, message: t10.message ? (0, b.k)(t10.message, 2048) : t10.message };
      return this._breadcrumbs.push(r2), this._breadcrumbs.length > n2 && (this._breadcrumbs = this._breadcrumbs.slice(-n2)), this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(t10) {
      return this._attachments.push(t10), this;
    }
    clearAttachments() {
      return this._attachments = [], this;
    }
    getScopeData() {
      return { breadcrumbs: this._breadcrumbs, attachments: this._attachments, contexts: this._contexts, tags: this._tags, attributes: this._attributes, extra: this._extra, user: this._user, level: this._level, fingerprint: this._fingerprint || [], eventProcessors: this._eventProcessors, propagationContext: this._propagationContext, sdkProcessingMetadata: this._sdkProcessingMetadata, transactionName: this._transactionName, conversationId: this._conversationId };
    }
    setSDKProcessingMetadata(t10) {
      return this._sdkProcessingMetadata = _(this._sdkProcessingMetadata, t10, 2), this;
    }
    setPropagationContext(t10) {
      return this._propagationContext = t10, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(t10, e2) {
      let n2 = e2?.event_id || (0, a.c)();
      if (!this._client) return o.f && f.h.warn("No client configured on scope - will not capture exception!"), n2;
      let r2 = Error("Sentry syntheticException");
      return this._client.captureException(t10, { originalException: t10, syntheticException: r2, ...e2, event_id: n2 }, this), n2;
    }
    captureMessage(t10, e2, n2) {
      let r2 = n2?.event_id || (0, a.c)();
      if (!this._client) return o.f && f.h.warn("No client configured on scope - will not capture message!"), r2;
      let i2 = n2?.syntheticException ?? Error(t10);
      return this._client.captureMessage(t10, e2, { originalException: t10, syntheticException: i2, ...n2, event_id: r2 }, this), r2;
    }
    captureEvent(t10, e2) {
      let n2 = t10.event_id || e2?.event_id || (0, a.c)();
      return this._client ? this._client.captureEvent(t10, { ...e2, event_id: n2 }, this) : o.f && f.h.warn("No client configured on scope - will not capture event!"), n2;
    }
    _notifyScopeListeners() {
      this._notifyingListeners || (this._notifyingListeners = true, this._scopeListeners.forEach((t10) => {
        t10(this);
      }), this._notifyingListeners = false);
    }
  }
  let S = "__SENTRY_SUPPRESS_TRACING__";
  t.s(["f", 0, S], 73565);
  let x = (t10) => t10 instanceof Promise && !t10[k], k = /* @__PURE__ */ Symbol("chained PromiseLike"), w = (t10, e2, n2) => {
    let r2 = t10.then((t11) => (e2(t11), t11), (t11) => {
      throw n2(t11), t11;
    });
    return x(r2) && x(t10) ? r2 : E(t10, r2);
  }, E = (t10, e2) => {
    if (!e2) return t10;
    let n2 = false;
    for (let r2 in t10) {
      if (r2 in e2) continue;
      n2 = true;
      let i2 = t10[r2];
      "function" == typeof i2 ? Object.defineProperty(e2, r2, { value: (...e3) => i2.apply(t10, e3), enumerable: true, configurable: true, writable: true }) : e2[r2] = i2;
    }
    return n2 && Object.assign(e2, { [k]: true }), e2;
  };
  t.s(["f", 0, w], 428659);
  class I {
    constructor(t10, e2) {
      let n2, r2;
      n2 = t10 || new v(), r2 = e2 || new v(), this._stack = [{ scope: n2 }], this._isolationScope = r2;
    }
    withScope(t10) {
      let e2, n2 = this._pushScope();
      try {
        e2 = t10(n2);
      } catch (t11) {
        throw this._popScope(), t11;
      }
      return (0, d.l)(e2) ? w(e2, () => this._popScope(), () => this._popScope()) : (this._popScope(), e2);
    }
    getClient() {
      return this.getStackTop().client;
    }
    getScope() {
      return this.getStackTop().scope;
    }
    getIsolationScope() {
      return this._isolationScope;
    }
    getStackTop() {
      return this._stack[this._stack.length - 1];
    }
    _pushScope() {
      let t10 = this.getScope().clone();
      return this._stack.push({ client: this.getClient(), scope: t10 }), t10;
    }
    _popScope() {
      return !(this._stack.length <= 1) && !!this._stack.pop();
    }
  }
  function O() {
    let t10 = (0, s.t)(), e2 = (0, s.y)(t10);
    return e2.stack = e2.stack || new I((0, s.u)("defaultCurrentScope", () => new v()), (0, s.u)("defaultIsolationScope", () => new v()));
  }
  function C(t10) {
    return O().withScope(t10);
  }
  function A(t10, e2) {
    let n2 = O();
    return n2.withScope(() => (n2.getStackTop().scope = t10, e2(t10)));
  }
  function j(t10) {
    return O().withScope(() => t10(O().getIsolationScope()));
  }
  function P(t10) {
    return C((e2) => {
      e2.setSDKProcessingMetadata({ [S]: true });
      let n2 = t10();
      return e2.setSDKProcessingMetadata({ [S]: void 0 }), n2;
    });
  }
  function $(t10) {
    let e2 = (0, s.y)(t10);
    return e2.acs ? e2.acs : { suppressTracing: P, withIsolationScope: j, withScope: C, withSetScope: A, withSetIsolationScope: (t11, e3) => j(e3), getCurrentScope: () => O().getScope(), getIsolationScope: () => O().getIsolationScope() };
  }
  function D() {
    return (0, s.y)((0, s.t)()).externalPropagationContextProvider?.();
  }
  function N() {
    return $((0, s.t)()).getCurrentScope();
  }
  function T() {
    return $((0, s.t)()).getIsolationScope();
  }
  function R() {
    return (0, s.u)("globalScope", () => new v());
  }
  function M() {
    return N().getClient();
  }
  function L(t10) {
    let e2 = D();
    if (e2) return { trace_id: e2.traceId, span_id: e2.spanId };
    let { traceId: n2, parentSpanId: r2, propagationSpanId: i2 } = t10.getPropagationContext(), s2 = { trace_id: n2, span_id: i2 || m() };
    return r2 && (s2.parent_span_id = r2), s2;
  }
  t.s(["f", 0, $], 414697), t.s(["l", 0, M, "d", 0, N, "k", 0, D, "J", 0, R, "V", 0, T, "i", 0, L, "K", 0, function() {
    return void 0 !== (0, s.y)((0, s.t)()).externalPropagationContextProvider;
  }, "h", 0, function(...t10) {
    let e2 = $((0, s.t)());
    if (2 === t10.length) {
      let [n2, r2] = t10;
      return n2 ? e2.withSetScope(n2, r2) : e2.withScope(r2);
    }
    return e2.withScope(t10[0]);
  }], 451048);
  let q = "[Filtered]", U = ["auth", "token", "secret", "session", "password", "passwd", "pwd", "key", "jwt", "bearer", "sso", "saml", "csrf", "xsrf", "credentials", "sid", "identity", "set-cookie", "cookie"];
  function J(t10, e2, n2) {
    if (false === e2) return true;
    let r2 = t10.toLowerCase();
    if ((null != n2 ? [...U, ...n2] : U).some((t11) => r2.includes(t11))) return true;
    if (true === e2) return false;
    let i2 = ("deny" in e2 ? e2.deny : e2.allow).some((t11) => r2.includes(t11.toLowerCase()));
    return "deny" in e2 ? i2 : !i2;
  }
  function z(t10, e2, n2) {
    if (false === e2) return {};
    let r2 = {};
    for (let i2 of Object.keys(t10)) r2[i2] = J(i2, e2, n2) ? q : t10[i2];
    return r2;
  }
  t.s(["t", 0, q, "I", 0, [".sid", "sessid", "remember", "oidc", "pkce", "nonce", "__secure-", "__host-", "awsalb", "awselb", "akamai", "__stripe", "cognito", "firebase", "supabase", "sb-", "mfa", "2fa"], "$", 0, U], 400403), t.s(["y", 0, z, "V", 0, J], 684293);
  let F = "production";
  t.s(["f", 0, F], 872028);
  let W = /* @__PURE__ */ Symbol.for("SentryCallbackError");
  function K(t10, e2, n2) {
    let r2;
    try {
      r2 = e2();
    } catch (e3) {
      return G(t10, e3, n2);
    }
    return (0, d.l)(r2) ? r2.then(void 0, (e3) => G(t10, e3, n2)) : r2;
  }
  function G(t10, e2, n2) {
    return o.f && f.h.error(t10, e2), n2(e2);
  }
  function H(t10) {
    return new B((e2) => {
      e2(t10);
    });
  }
  function Y(t10) {
    return new B((e2, n2) => {
      n2(t10);
    });
  }
  t.s(["G", 0, W, "E", 0, K], 676082);
  class B {
    constructor(t10) {
      this._state = 0, this._handlers = [], this._runExecutor(t10);
    }
    then(t10, e2) {
      return new B((n2, r2) => {
        this._handlers.push([false, (e3) => {
          if (t10) try {
            n2(t10(e3));
          } catch (t11) {
            r2(t11);
          }
          else n2(e3);
        }, (t11) => {
          if (e2) try {
            n2(e2(t11));
          } catch (t12) {
            r2(t12);
          }
          else r2(t11);
        }]), this._executeHandlers();
      });
    }
    catch(t10) {
      return this.then((t11) => t11, t10);
    }
    finally(t10) {
      return new B((e2, n2) => {
        let r2, i2;
        return this.then((e3) => {
          i2 = false, r2 = e3, t10 && t10();
        }, (e3) => {
          i2 = true, r2 = e3, t10 && t10();
        }).then(() => {
          i2 ? n2(r2) : e2(r2);
        });
      });
    }
    _executeHandlers() {
      if (0 === this._state) return;
      let t10 = this._handlers.slice();
      this._handlers = [], t10.forEach((t11) => {
        t11[0] || (1 === this._state && t11[1](this._value), 2 === this._state && t11[2](this._value), t11[0] = true);
      });
    }
    _runExecutor(t10) {
      let e2 = (t11, e3) => {
        if (0 === this._state) {
          if ((0, d.l)(e3)) return void e3.then(n2, r2);
          this._state = t11, this._value = e3, this._executeHandlers();
        }
      }, n2 = (t11) => {
        e2(1, t11);
      }, r2 = (t11) => {
        e2(2, t11);
      };
      try {
        t10(n2, r2);
      } catch (t11) {
        r2(t11);
      }
    }
  }
  t.s(["K", 0, Y, "Y", 0, H], 980323), t.i(25366);
  var Z = t.i(410544);
  let Q = /^o(\d+)\./, V = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)((?:\[[:.%\w]+\]|[\w.-]+))(?::(\d+))?\/(.+)/;
  function X(t10, e2 = false) {
    let { host: n2, path: r2, pass: i2, port: s2, projectId: o2, protocol: a2, publicKey: c2 } = t10;
    return `${a2}://${c2}${e2 && i2 ? `:${i2}` : ""}@${n2}${s2 ? `:${s2}` : ""}/${r2 ? `${r2}/` : r2}${o2}`;
  }
  function tt(t10) {
    let e2 = V.exec(t10);
    if (!e2) return void (0, f.D)(() => {
      console.error(`Invalid Sentry Dsn: ${t10}`);
    });
    let [n2, r2, i2 = "", s2 = "", o2 = "", a2 = ""] = e2.slice(1), c2 = "", u2 = a2, l2 = u2.split("/");
    if (l2.length > 1 && (c2 = l2.slice(0, -1).join("/"), u2 = l2.pop()), u2) {
      let t11 = u2.match(/^\d+/);
      t11 && (u2 = t11[0]);
    }
    return te({ host: s2, pass: i2, path: c2, projectId: u2, port: o2, protocol: n2, publicKey: r2 });
  }
  function te(t10) {
    return { protocol: t10.protocol, publicKey: t10.publicKey || "", pass: t10.pass || "", host: t10.host, port: t10.port || "", path: t10.path || "", projectId: t10.projectId };
  }
  function tn(t10) {
    let e2, n2 = t10.getOptions(), { host: r2 } = t10.getDsn() || {};
    if (n2.orgId) e2 = String(n2.orgId);
    else {
      let t11;
      r2 && (t11 = r2.match(Q), e2 = t11?.[1]);
    }
    return e2;
  }
  t.s(["o", 0, tt, "_", 0, X, "T", 0, tn, "p", 0, function(t10) {
    let e2 = "string" == typeof t10 ? tt(t10) : te(t10);
    if (e2 && (function(t11) {
      if (!o.f) return true;
      let { port: e3, projectId: n2, protocol: r2 } = t11;
      return !["protocol", "publicKey", "host", "projectId"].find((e4) => !t11[e4] && (f.h.error(`Invalid Sentry Dsn: ${e4} missing`), true)) && (n2.match(/^\d+$/) ? "http" !== r2 && "https" !== r2 ? (f.h.error(`Invalid Sentry Dsn: Invalid protocol ${r2}`), false) : !(e3 && isNaN(parseInt(e3, 10))) || (f.h.error(`Invalid Sentry Dsn: Invalid port ${e3}`), false) : (f.h.error(`Invalid Sentry Dsn: Invalid projectId ${n2}`), false));
    })(e2)) return e2;
  }], 111053);
  var tr = t.i(878174);
  function ti(t10, e2) {
    for (let n2 of t10[1]) {
      let t11 = n2[0].type;
      if (e2(n2, t11)) return true;
    }
    return false;
  }
  function ts(t10) {
    let e2 = (0, s.y)(Z.f);
    return e2.encodePolyfill ? e2.encodePolyfill(t10) : new TextEncoder().encode(t10);
  }
  let to = { sessions: "session", event: "error", client_report: "internal", user_report: "default", profile_chunk: "profile", replay_event: "replay", replay_recording: "replay", check_in: "monitor", raw_security: "security", log: "log_item", metric: "trace_metric" };
  function ta(t10) {
    return "replay_event" === t10 ? "replay" : t10 || "error";
  }
  function tc(t10, e2 = false) {
    let n2 = {};
    for (let [r2, i2] of Object.entries(t10 ?? {})) {
      let t11 = (function(t12, e3) {
        let { value: n3, unit: r3 } = "object" == typeof t12 && null != t12 && !Array.isArray(t12) && Object.keys(t12).includes("value") ? t12 : { value: t12, unit: void 0 }, i3 = (function(t13) {
          if (Array.isArray(t13)) return { value: t13, type: "array" };
          let e4 = "string" == typeof t13 ? "string" : "boolean" == typeof t13 ? "boolean" : "number" != typeof t13 || Number.isNaN(t13) ? null : Number.isInteger(t13) ? "integer" : "double";
          if (e4) return { value: t13, type: e4 };
        })(n3), s2 = r3 && "string" == typeof r3 ? { unit: r3 } : {};
        if (i3) return { ...i3, ...s2 };
        if (!e3 || "skip-undefined" === e3 && void 0 === n3) return;
        let o2 = "";
        try {
          o2 = JSON.stringify(n3) ?? "";
        } catch {
        }
        return { value: o2, type: "string", ...s2 };
      })(i2, e2);
      t11 && (n2[r2] = t11);
    }
    return n2;
  }
  function tu(t10) {
    return "string" == typeof t10 ? 2 * t10.length : "boolean" == typeof t10 ? 4 : 8 * ("number" == typeof t10);
  }
  t.s(["S", 0, function(t10, e2) {
    let [n2, r2] = t10;
    return [n2, [...r2, e2]];
  }, "i", 0, function(t10) {
    let e2 = "string" == typeof t10.data ? ts(t10.data) : t10.data;
    return [{ type: "attachment", length: e2.length, filename: t10.filename, content_type: t10.contentType, attachment_type: t10.attachmentType }, e2];
  }, "H", 0, function(t10, e2 = []) {
    return [t10, e2];
  }, "w", 0, function(t10, e2, n2, r2) {
    let i2 = t10.sdkProcessingMetadata?.dynamicSamplingContext;
    return { event_id: t10.event_id, sent_at: new Date((0, y.D)()).toISOString(), ...e2 && { sdk: e2 }, ...!!n2 && r2 && { dsn: X(r2) }, ...i2 && { trace: i2 } };
  }, "Q", 0, function(t10, e2) {
    return ti(t10, (t11, n2) => e2.includes(n2));
  }, "h", 0, function(t10) {
    return t10 in to ? to[t10] : t10;
  }, "E", 0, ti, "p", 0, ta, "X", 0, function(t10) {
    if (!t10?.sdk) return;
    let { name: e2, version: n2 } = t10.sdk;
    return { name: e2, version: n2 };
  }, "k", 0, function(t10) {
    let [e2, n2] = t10, r2 = JSON.stringify(e2);
    function i2(t11) {
      "string" == typeof r2 ? r2 = "string" == typeof t11 ? r2 + t11 : [ts(r2), t11] : r2.push("string" == typeof t11 ? ts(t11) : t11);
    }
    for (let t11 of n2) {
      let [e3, n3] = t11;
      if (i2(`
${JSON.stringify(e3)}
`), "string" == typeof n3 || n3 instanceof Uint8Array) i2(n3);
      else {
        let t12;
        try {
          t12 = JSON.stringify(n3);
        } catch {
          t12 = JSON.stringify((0, tr.S)(n3));
        }
        i2(t12);
      }
    }
    return "string" == typeof r2 ? r2 : (function(t11) {
      let e3 = new Uint8Array(t11.reduce((t12, e4) => t12 + e4.length, 0)), n3 = 0;
      for (let r3 of t11) e3.set(r3, n3), n3 += r3.length;
      return e3;
    })(r2);
  }], 357082), t.s(["Z", 0, function(t10) {
    if (!t10) return 0;
    let e2 = 0;
    for (let [n2, r2] of Object.entries(t10)) {
      e2 += 2 * n2.length, e2 += 2 * r2.type.length, e2 += (r2.unit?.length ?? 0) * 2;
      let t11 = r2.value;
      Array.isArray(t11) ? e2 += tu(t11[0]) * t11.length : (0, d.n)(t11) ? e2 += tu(t11) : e2 += 100;
    }
    return e2;
  }, "w", 0, tc], 574860);
  let tl = "http.response.status_code", tp = "sentry.op", tf = "sentry.origin", td = "sentry.segment.name.source", th = "sentry.status.message";
  t.s(["ej", 0, "angular.version", "sq", 0, "browser.navigation.id", "aM", 0, "browser.navigation.type", "HZ", 0, "browser.paint.type", "qP", 0, "browser.performance.navigation.activation_start", "LE", 0, "browser.performance.time_origin", "ZC", 0, "browser.script.invoker", "FO", 0, "browser.script.invoker_type", "A6", 0, "browser.script.source_char_position", "EG", 0, "browser.web_vital.inp.interaction_type", "MT", 0, "browser.web_vital.inp.target", "C4", 0, "browser.web_vital.lcp.element", "bF", 0, "browser.web_vital.lcp.id", "NP", 0, "browser.web_vital.lcp.load_time", "AR", 0, "browser.web_vital.lcp.render_time", "FP", 0, "browser.web_vital.lcp.size", "jr", 0, "browser.web_vital.lcp.url", "M6", 0, "browser.web_vital.ttfb.request_time", "kL", 0, "code.file.path", "ZA", 0, "code.function.name", "xz", 0, "connectionType", "uJ", 0, "culture.calendar", "tI", 0, "culture.locale", "S0", 0, "culture.timezone", "E", 0, "deviceMemory", "w6", 0, "device.memory.estimated_capacity", "XW", 0, "device.processor_count", "ge", 0, "effectiveConnectionType", "tk", 0, "gen_ai.conversation.id", "ie", 0, "hardwareConcurrency", "sp", 0, "http.request.connection_end", "sW", 0, "http.request.connect_start", "t_", 0, "http.request.domain_lookup_end", "HQ", 0, "http.request.domain_lookup_start", "AS", 0, "http.request.fetch_start", "_o", 0, "http.request.header", "bH", 0, "http.request.method", "Hd", 0, "http.request.redirect_end", "fh", 0, "http.request.redirect_start", "yC", 0, "http.request.request_start", "ut", 0, "http.request.response_end", "LG", 0, "http.request.response_start", "GE", 0, "http.request.same_origin", "MH", 0, "http.request.secure_connection_start", "ME", 0, "http.request.time_to_first_byte", "PD", 0, "http.request.worker_start", "gH", 0, "http.response.body.decoded_size", "z3", 0, "http.response.body.size", "Y5", 0, "http.response.size", "SQ", 0, tl, "J0", 0, "http.route", "pC", 0, "lcp.element", "dW", 0, "lcp.id", "tP", 0, "lcp.loadTime", "TJ", 0, "lcp.renderTime", "U", 0, "lcp.size", "Ny", 0, "lcp.url", "DP", 0, "navigation.type", "Qd", 0, "network.connection.effective_type", "_G", 0, "network.connection.rtt", "ry", 0, "network.connection.type", "xH", 0, "network.protocol.name", "Pt", 0, "network.protocol.version", "bt", 0, "performance.activationStart", "OV", 0, "performance.timeOrigin", "ck", 0, "react.version", "Dk", 0, "resource.render_blocking_status", "uY", 0, "sentry.cancellation_reason", "MM", 0, "sentry.environment", "Qo", 0, "sentry.exclusive_time", "QJ", 0, "sentry.idle_span_finish_reason", "M_", 0, "sentry.is_localhost", "aE", 0, "sentry.link.type", "vS", 0, "sentry.message.template", "PV", 0, tp, "Bx", 0, tf, "pG", 0, "sentry.pageload.span_id", "LS", 0, "sentry.profiler_id", "Ai", 0, "sentry.profile_id", "cM", 0, "sentry.release", "PM", 0, "sentry.replay_id", "Cx", 0, "sentry.sdk.integrations", "lg", 0, "sentry.sdk.name", "A9", 0, "sentry.sdk.version", "FW", 0, "sentry.segment.id", "FX", 0, "sentry.segment.name", "HW", 0, td, "AM", 0, th, "DY", 0, "sentry.timestamp.sequence", "kE", 0, "sentry.trace_lifecycle", "uU", 0, "sentry.trace.parent_span_id", "jg", 0, "sentry.transaction", "sk", 0, "server.address", "y1", 0, "server.port", "sG", 0, "state.type", "jP", 0, "ui.component_name", "G1", 0, "url.domain", "Ox", 0, "url.fragment", "pK", 0, "url.full", "eT", 0, "url.path", "SX", 0, "url.port", "KO", 0, "url.query", "M1", 0, "url.scheme", "Io", 0, "url.template", "xs", 0, "user_agent.original", "cT", 0, "user.email", "L_", 0, "user.id", "ed", 0, "user.ip_address", "qI", 0, "user.name"], 363254);
  let t_ = "sentry.sample_rate", tg = "sentry.previous_trace_sample_rate";
  t.s(["j", 0, "sentry.custom_span_name", "B", 0, "sentry.measurement_unit", "x", 0, "sentry.measurement_value", "t", 0, tg, "s", 0, t_], 63104);
  let tm = ["ok", "deadline_exceeded", "unauthenticated", "permission_denied", "not_found", "resource_exhausted", "invalid_argument", "unimplemented", "unavailable", "internal_error", "unknown_error", "cancelled", "already_exists", "failed_precondition", "aborted", "out_of_range", "data_loss"];
  function ty(t10) {
    return "ok" !== t10 && tm.includes(t10);
  }
  function tb(t10) {
    try {
      let e2 = Z.f.WeakRef;
      if ("function" == typeof e2) return new e2(t10);
    } catch {
    }
    return t10;
  }
  function tv(t10) {
    if (t10) {
      if ("object" == typeof t10 && "deref" in t10 && "function" == typeof t10.deref) try {
        return t10.deref();
      } catch {
        return;
      }
      return t10;
    }
  }
  t.s(["r", 0, 2, "b", 0, 1, "s", 0, 0, "g", 0, ty, "x", 0, function(t10, e2) {
    t10.setAttribute(tl, e2);
    let n2 = (function(t11) {
      if (t11 < 400 && t11 >= 100) return { code: 1 };
      if (t11 >= 400 && t11 < 500) switch (t11) {
        case 401:
          return { code: 2, message: "unauthenticated" };
        case 403:
          return { code: 2, message: "permission_denied" };
        case 404:
          return { code: 2, message: "not_found" };
        case 409:
          return { code: 2, message: "already_exists" };
        case 413:
          return { code: 2, message: "failed_precondition" };
        case 429:
          return { code: 2, message: "resource_exhausted" };
        case 499:
          return { code: 2, message: "cancelled" };
        default:
          return { code: 2, message: "invalid_argument" };
      }
      if (t11 >= 500 && t11 < 600) switch (t11) {
        case 501:
          return { code: 2, message: "unimplemented" };
        case 503:
          return { code: 2, message: "unavailable" };
        case 504:
          return { code: 2, message: "deadline_exceeded" };
      }
      return { code: 2, message: "internal_error" };
    })(e2);
    "unknown_error" !== n2.message && t10.setStatus(n2);
  }], 442044);
  let tS = "_sentryScope", tx = "_sentryIsolationScope", tk = /* @__PURE__ */ Symbol.for("sentry.tracerProviderSpan");
  function tw(t10) {
    return { scope: t10[tS], isolationScope: tv(t10[tx]) };
  }
  t.s(["C", 0, tw, "q", 0, function(t10, e2, n2) {
    t10 && ((0, h.O)(t10, tx, tb(n2)), (0, h.O)(t10, tS, e2));
  }, "I", 0, function(t10) {
    return true === t10[tk];
  }], 22511);
  let tE = "sentry-";
  function tI(t10) {
    let e2 = tO(t10);
    if (!e2) return;
    let n2 = Object.entries(e2).reduce((t11, [e3, n3]) => (e3.startsWith(tE) && (t11[e3.slice(tE.length)] = n3), t11), {});
    return Object.keys(n2).length > 0 ? n2 : void 0;
  }
  function tO(t10) {
    if (t10 && ((0, d.Z)(t10) || Array.isArray(t10))) return Array.isArray(t10) ? t10.reduce((t11, e2) => (Object.entries(tC(e2)).forEach(([e3, n2]) => {
      t11[e3] = n2;
    }), t11), {}) : tC(t10);
  }
  function tC(t10) {
    return t10.split(",").map((t11) => {
      let e2 = t11.indexOf("=");
      return -1 === e2 ? [] : [t11.slice(0, e2), t11.slice(e2 + 1)].map((t12) => {
        try {
          return decodeURIComponent(t12.trim());
        } catch {
          return;
        }
      });
    }).reduce((t11, [e2, n2]) => (e2 && n2 && (t11[e2] = n2), t11), {});
  }
  function tA(t10) {
    if ("boolean" == typeof t10) return Number(t10);
    let e2 = "string" == typeof t10 ? parseFloat(t10) : t10;
    if (!("number" != typeof e2 || isNaN(e2)) && !(e2 < 0) && !(e2 > 1)) return e2;
  }
  t.s(["p", 0, tE, "T", 0, tI, "N", 0, function(t10) {
    if (t10) {
      var e2 = Object.entries(t10).reduce((t11, [e3, n2]) => (n2 && (t11[`${tE}${e3}`] = n2), t11), {});
      return 0 !== Object.keys(e2).length ? Object.entries(e2).reduce((t11, [e3, n2], r2) => {
        let i2 = `${encodeURIComponent(e3)}=${encodeURIComponent(n2)}`, s2 = 0 === r2 ? i2 : `${t11},${i2}`;
        return s2.length > 8192 ? (o.f && f.h.warn(`Not adding key: ${e3} with val: ${n2} to baggage header due to exceeding baggage size limits.`), t11) : s2;
      }, "") : void 0;
    }
  }, "O", 0, tO], 157821), t.s(["f", 0, tA], 958927);
  let tj = RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
  function tP(t10) {
    let e2;
    if (!t10) return;
    let n2 = t10.match(tj);
    if (n2) return "1" === n2[3] ? e2 = true : "0" === n2[3] && (e2 = false), { traceId: n2[1], parentSampled: e2, parentSpanId: n2[2] };
  }
  function t$(t10 = g(), e2 = m(), n2) {
    let r2 = "";
    return void 0 !== n2 && (r2 = n2 ? "-1" : "-0"), `${t10}-${e2}${r2}`;
  }
  function tD(t10 = g(), e2 = m(), n2) {
    return `00-${t10}-${e2}-${n2 ? "01" : "00"}`;
  }
  t.s(["v", 0, tj, "Z", 0, tP, "J", 0, t$, "z", 0, tD, "C", 0, function(t10, e2) {
    let n2 = tP(t10), r2 = tI(e2);
    if (!n2?.traceId) return { traceId: g(), sampleRand: (0, y.T)() };
    let i2 = (function(t11, e3) {
      let n3 = tA(e3?.sample_rand);
      if (void 0 !== n3) return n3;
      let r3 = tA(e3?.sample_rate);
      return r3 && t11?.parentSampled !== void 0 ? t11.parentSampled ? (0, y.T)() * r3 : r3 + (0, y.T)() * (1 - r3) : (0, y.T)();
    })(n2, r2);
    r2 && (r2.sample_rand = i2.toString());
    let { traceId: s2, parentSpanId: o2, parentSampled: a2 } = n2;
    return { traceId: s2, parentSpanId: o2, sampled: a2, dsc: r2 || {}, sampleRand: i2 };
  }, "E", 0, function(t10, e2) {
    let n2 = tn(t10);
    return e2 && n2 && e2 !== n2 ? (f.h.log(`Won't continue trace because org IDs don't match (incoming baggage: ${e2}, SDK options: ${n2})`), false) : !t10.getOptions().strictTraceContinuation || (!e2 || !!n2) && (!!e2 || !n2) || (f.h.log(`Starting a new trace because strict trace continuation is enabled but one org ID is missing (incoming baggage: ${e2}, Sentry client: ${n2})`), false);
  }], 76357);
  let tN = "span";
  function tT(t10) {
    return tv(t10.refs[tN]);
  }
  function tR(t10) {
    let { spanId: e2, traceId: n2, isRemote: r2 } = t10.spanContext(), i2 = r2 ? e2 : tJ(t10).parent_span_id, s2 = tw(t10).scope;
    return { parent_span_id: i2, span_id: r2 ? s2?.getPropagationContext().propagationSpanId || m() : e2, trace_id: n2 };
  }
  function tM(t10) {
    return t10 && t10.length > 0 ? t10.map(({ context: { spanId: t11, traceId: e2, traceFlags: n2, ...r2 }, attributes: i2 }) => ({ span_id: t11, trace_id: e2, sampled: 1 === n2, attributes: i2, ...r2 })) : void 0;
  }
  function tL(t10) {
    return t10?.length ? t10.map(({ context: { spanId: t11, traceId: e2, traceFlags: n2 }, attributes: r2 }) => ({ span_id: t11, trace_id: e2, sampled: 1 === n2, attributes: r2 })) : void 0;
  }
  function tq(t10) {
    return "number" == typeof t10 ? tU(t10) : Array.isArray(t10) ? t10[0] + t10[1] / 1e9 : t10 instanceof Date ? tU(t10.getTime()) : (0, c.R)();
  }
  function tU(t10) {
    return t10 > 9999999999 ? t10 / 1e3 : t10;
  }
  function tJ(t10) {
    if (tW(t10)) return t10.getStaticSpanJSON();
    let { spanId: e2, traceId: n2 } = t10.spanContext();
    if (tF(t10)) {
      let { attributes: r2, startTime: i2, name: s2, endTime: o2, status: a2, links: c2 } = t10;
      return { span_id: e2, trace_id: n2, data: r2, description: s2, parent_span_id: tz(t10), start_timestamp: tq(i2), timestamp: tq(o2) || void 0, status: tG(a2), op: r2[tp], origin: r2[tf], links: tM(c2) };
    }
    return { span_id: e2, trace_id: n2, start_timestamp: 0, status: "ok", data: {} };
  }
  function tz(t10) {
    return "parentSpanId" in t10 ? t10.parentSpanId : "parentSpanContext" in t10 ? t10.parentSpanContext?.spanId : void 0;
  }
  function tF(t10) {
    return !!t10.attributes && !!t10.startTime && !!t10.name && !!t10.endTime && !!t10.status;
  }
  function tW(t10) {
    return "function" == typeof t10.getSpanJSON;
  }
  function tK(t10) {
    let { traceFlags: e2 } = t10.spanContext();
    return 1 === e2;
  }
  function tG(t10) {
    return t10 && 0 !== t10.code && 1 !== t10.code ? t10.message && ty(t10.message) ? t10.message : "internal_error" : "ok";
  }
  function tH(t10) {
    return t10 && 1 !== t10.code && 0 !== t10.code && "cancelled" !== t10.message ? "error" : "ok";
  }
  function tY(t10, e2) {
    let n2 = "error" === tH(e2) ? e2?.message : void 0;
    return { ...n2 && { [th]: n2 }, ...t10 };
  }
  t.s(["c", 0, tT, "_", 0, function(t10, e2) {
    e2 ? t10.refs[tN] = tb(e2) : delete t10.refs[tN];
  }], 266361);
  let tB = "_sentryChildSpans", tZ = "_sentryRootSpan", tQ = tV;
  function tV(t10) {
    return t10[tZ] || t10;
  }
  function tX(t10) {
    return t10 === tV(t10);
  }
  function t0(t10) {
    let e2 = $((0, s.t)());
    return e2.getActiveSpan ? e2.getActiveSpan(t10) : tT(t10 || N());
  }
  t.s(["_", 0, tV, "V", 0, function(t10, e2) {
    tX(t10) && t10.setAttribute(td, e2);
  }, "i", 0, 0, "n", 0, 1, "P", 0, function(t10, e2) {
    let n2 = t10[tZ] || t10;
    (0, h.O)(e2, tZ, n2), e2.setAttribute(td, void 0), !tK(t10) || (t10.isRecording() || n2.isRecording()) && (t10[tB] ? t10[tB].add(e2) : (0, h.O)(t10, tB, /* @__PURE__ */ new Set([e2])));
  }, "t", 0, tY, "Q", 0, tM, "j", 0, t0, "e", 0, tQ, "X", 0, tH, "C", 0, function(t10) {
    let e2 = /* @__PURE__ */ new Set();
    return !(function t11(n2) {
      if (!e2.has(n2) && tK(n2)) for (let r2 of (e2.add(n2), n2[tB] ? Array.from(n2[tB]) : [])) t11(r2);
    })(t10), Array.from(e2);
  }, "M", 0, tG, "D", 0, tL, "J", 0, function(t10) {
    return "number" != typeof t10 ? tq(t10) : t10 < 1e12 ? (0, c.f)(t10) ?? (0, c.R)() : t10 / 1e3;
  }, "W", 0, function(t10, e2) {
    t10[tB] && t10[tB].delete(e2);
  }, "S", 0, tK, "Z", 0, tX, "k", 0, tq, "l", 0, function(t10) {
    if (tW(t10)) return t10.getSpanJSON();
    let { spanId: e2, traceId: n2 } = t10.spanContext();
    if (tF(t10)) {
      let { attributes: r2, startTime: i2, name: s2, endTime: o2, status: a2, links: c2 } = t10;
      return { name: s2, span_id: e2, trace_id: n2, parent_span_id: tz(t10), start_timestamp: tq(i2), end_timestamp: tq(o2) || void 0, is_segment: tX(t10), status: tH(a2), attributes: tY(r2, a2), links: tL(c2) };
    }
    return { span_id: e2, trace_id: n2, start_timestamp: 0, name: "", status: "ok", is_segment: tX(t10), attributes: {} };
  }, "U", 0, tJ, "m", 0, tR, "N", 0, function(t10) {
    let { traceId: e2, spanId: n2 } = t10.spanContext();
    return t$(e2, n2, tK(t10));
  }, "o", 0, function(t10) {
    let { traceId: e2, spanId: n2 } = t10.spanContext();
    return tD(e2, n2, tK(t10));
  }, "K", 0, function(t10) {
    let { spanId: e2, traceId: n2 } = t10.spanContext(), { data: r2, op: i2, parent_span_id: s2, status: o2, origin: a2, links: c2 } = tJ(t10);
    return { parent_span_id: s2, span_id: e2, trace_id: n2, data: r2, op: i2, status: o2, origin: a2, links: c2 };
  }, "g", 0, function(t10) {
    return { ...t10, end_timestamp: t10.end_timestamp ?? t10.start_timestamp, attributes: tc(t10.attributes), links: t10.links?.map((t11) => ({ ...t11, attributes: tc(t11.attributes) })) };
  }], 893859);
  let t1 = /* @__PURE__ */ new WeakMap();
  function t4(t10) {
    return (0, d.n)(t10) ? void 0 : t10;
  }
  function t2(t10, e2, n2) {
    let r2 = t4(e2.originalException), i2 = r2 && t1.get(r2);
    if (!i2) return;
    let s2 = t10.contexts?.trace;
    (s2?.trace_id ?? (n2 && L(n2).trace_id)) === i2.trace_id && (t10.contexts = { ...t10.contexts, trace: { ...s2, ...i2 } });
  }
  function t3(t10) {
    return t10.data?.__sentry__ === true;
  }
  function t6(t10) {
    if ("boolean" == typeof __SENTRY_TRACING__ && !__SENTRY_TRACING__) return false;
    let e2 = t10 || M()?.getOptions();
    return !!e2 && (null != e2.tracesSampleRate || !!e2.tracesSampler);
  }
  t.s(["h", 0, t2, "z", 0, function(t10, e2) {
    let n2 = t4(t10);
    !n2 || !tK(e2) || t1.has(n2) || t1.set(n2, tR(e2));
  }], 386038), t.s(["J", 0, function(t10) {
    let e2 = [];
    t10.message && e2.push(t10.message);
    try {
      let n2 = t10.exception.values[t10.exception.values.length - 1];
      n2?.value && (e2.push(n2.value), n2.type && e2.push(`${n2.type}: ${n2.value}`));
    } catch {
    }
    return e2;
  }, "e", 0, t3], 732275), t.s(["f", 0, t6], 359546);
  let t8 = /* @__PURE__ */ Symbol.for("sentry.nonRecordingSpan");
  function t5(t10) {
    return !!t10 && true === t10[t8];
  }
  t.s(["f", 0, class {
    constructor(t10 = {}) {
      this._traceId = t10.traceId || g(), this._spanId = t10.spanId || m(), this.dropReason = t10.dropReason, (0, h.O)(this, t8, true);
    }
    spanContext() {
      return { spanId: this._spanId, traceId: this._traceId, traceFlags: 0 };
    }
    end(t10) {
    }
    setAttribute(t10, e2) {
      return this;
    }
    setAttributes(t10) {
      return this;
    }
    setStatus(t10) {
      return this;
    }
    updateName(t10) {
      return this;
    }
    isRecording() {
      return false;
    }
    addEvent(t10, e2, n2) {
      return this;
    }
    addLink(t10) {
      return this;
    }
    addLinks(t10) {
      return this;
    }
    recordException(t10, e2) {
    }
  }, "p", 0, t5], 333226);
  let t9 = "_frozenDsc";
  function t7(t10, e2) {
    let n2 = e2.getOptions(), { publicKey: r2 } = e2.getDsn() || {}, i2 = { environment: n2.environment || F, release: n2.release, public_key: r2, trace_id: t10, org_id: tn(e2) };
    return e2.emit("createDsc", i2), i2;
  }
  function et(t10, e2) {
    if (D()) return;
    let n2 = e2.getPropagationContext();
    return n2.dsc || t7(n2.traceId, t10);
  }
  function ee(t10) {
    let e2 = M();
    if (!e2) return {};
    let n2 = tQ(t10), r2 = tJ(n2), i2 = r2.data, s2 = n2.spanContext().traceState, o2 = s2?.get("sentry.sample_rate") ?? i2[t_] ?? i2[tg];
    function a2(t11) {
      return ("number" == typeof o2 || "string" == typeof o2) && (t11.sample_rate = `${o2}`), t11;
    }
    let c2 = n2[t9];
    if (c2) return a2(c2);
    let u2 = t5(n2), l2 = u2 && "ignored" === n2.dropReason;
    if (u2 && (!t6(e2.getOptions()) || l2)) {
      let t11 = tw(n2).scope, r3 = t11 && et(e2, t11);
      if (r3) {
        let t12 = { ...r3 };
        return l2 && (t12.sampled = "false"), a2(t12);
      }
    }
    let p2 = s2?.get("sentry.dsc"), f2 = p2 && tI(p2);
    if (f2) return a2(f2);
    let d2 = t7(t10.spanContext().traceId, e2), h2 = i2[td], _2 = r2.description;
    return "url" !== h2 && _2 && (d2.transaction = _2), t6() && (d2.sampled = String(tK(n2)), d2.sample_rand = s2?.get("sentry.sample_rand") ?? tw(n2).scope?.getPropagationContext().sampleRand.toString()), a2(d2), e2.emit("createDsc", d2, n2), d2;
  }
  function en(t10, e2) {
    var n2, r2, i2, s2, o2, a2;
    let c2, { fingerprint: u2, breadcrumbs: l2, sdkProcessingMetadata: p2 } = e2;
    (function(t11, e3) {
      let { extra: n3, tags: r3, user: i3, contexts: s3, level: o3, transactionName: a3 } = e3;
      Object.keys(n3).length && (t11.extra = { ...n3, ...t11.extra }), Object.keys(r3).length && (t11.tags = { ...r3, ...t11.tags }), Object.keys(i3).length && (t11.user = { ...i3, ...t11.user }), Object.keys(s3).length && (t11.contexts = { ...s3, ...t11.contexts }), o3 && (t11.level = o3), a3 && "transaction" !== t11.type && (t11.transaction = a3);
    })(t10, e2), n2 = t10, r2 = u2, n2.fingerprint = n2.fingerprint ? Array.isArray(n2.fingerprint) ? n2.fingerprint : [n2.fingerprint] : [], r2 && (n2.fingerprint = n2.fingerprint.concat(r2)), n2.fingerprint.length || delete n2.fingerprint, i2 = t10, s2 = l2, c2 = [...i2.breadcrumbs || [], ...s2], i2.breadcrumbs = c2.length ? c2 : void 0, o2 = t10, a2 = p2, o2.sdkProcessingMetadata = { ...o2.sdkProcessingMetadata, ...a2 };
  }
  function er(t10, e2) {
    let { extra: n2, tags: r2, attributes: i2, user: s2, contexts: o2, level: a2, sdkProcessingMetadata: c2, breadcrumbs: u2, fingerprint: l2, eventProcessors: p2, attachments: f2, propagationContext: d2, transactionName: h2 } = e2;
    ei(t10, "extra", n2), ei(t10, "tags", r2), ei(t10, "attributes", i2), ei(t10, "user", s2), ei(t10, "contexts", o2), t10.sdkProcessingMetadata = _(t10.sdkProcessingMetadata, c2, 2), a2 && (t10.level = a2), h2 && (t10.transactionName = h2), u2.length && (t10.breadcrumbs = [...t10.breadcrumbs, ...u2]), l2.length && (t10.fingerprint = [...t10.fingerprint, ...l2]), p2.length && (t10.eventProcessors = [...t10.eventProcessors, ...p2]), f2.length && (t10.attachments = [...t10.attachments, ...f2]), t10.propagationContext = { ...t10.propagationContext, ...d2 };
  }
  function ei(t10, e2, n2) {
    t10[e2] = _(t10[e2], n2, 1);
  }
  function es(t10, e2) {
    let n2 = R().getScopeData();
    return t10 && er(n2, t10.getScopeData()), e2 && er(n2, e2.getScopeData()), n2;
  }
  function eo(t10, e2) {
    t10.contexts = { trace: tR(e2), ...t10.contexts }, t10.sdkProcessingMetadata = { dynamicSamplingContext: ee(e2), ...t10.sdkProcessingMetadata };
    let n2 = tJ(tQ(e2)).description;
    n2 && !t10.transaction && "transaction" === t10.type && (t10.transaction = n2);
  }
  function ea(t10) {
    if (t10) {
      var e2;
      return (e2 = t10) instanceof v || "function" == typeof e2 || Object.keys(t10).some((t11) => ec.includes(t11)) ? { captureContext: t10 } : t10;
    }
  }
  t.s(["m", 0, function(t10, e2) {
    (0, h.O)(t10, t9, e2);
  }, "H", 0, et, "O", 0, ee], 540735), t.s(["Y", 0, en, "n", 0, eo, "Z", 0, es], 272536);
  let ec = ["user", "level", "extra", "contexts", "tags", "fingerprint", "propagationContext"];
  async function eu(t10) {
    let e2 = M();
    return e2 ? e2.flush(t10) : (o.f && f.h.warn("Cannot flush events. No client defined."), Promise.resolve(false));
  }
  function el() {
    let t10 = T(), e2 = N().getSession() || t10.getSession();
    e2 && p(e2), ep(), t10.setSession();
  }
  function ep() {
    let t10 = T(), e2 = M(), n2 = t10.getSession();
    n2 && e2 && e2.captureSession(n2);
  }
  t.s(["a", 0, ea, "H", 0, function(t10, s2, u2, l2, p2, h2) {
    var _2, g2, m2;
    let y2, { normalizeDepth: S2 = 3, normalizeMaxBreadth: x2 = 1e3 } = t10, k2 = { ...s2, event_id: s2.event_id || u2.event_id || (0, a.c)(), timestamp: s2.timestamp || (0, c.i)() }, w2 = u2.integrations || t10.integrations.map((t11) => t11.name);
    (function(t11, e2) {
      let { environment: n2, release: r2, dist: i2, maxValueLength: s3 } = e2;
      t11.environment = t11.environment || n2 || F, !t11.release && r2 && (t11.release = r2), !t11.dist && i2 && (t11.dist = i2);
      let o2 = t11.request;
      o2?.url && s3 && (o2.url = (0, b.k)(o2.url, s3)), s3 && t11.exception?.values?.forEach((t12) => {
        t12.value && (t12.value = (0, b.k)(t12.value, s3));
      });
    })(k2, t10), _2 = k2, (g2 = w2).length > 0 && (_2.sdk = _2.sdk || {}, _2.sdk.integrations = [..._2.sdk.integrations || [], ...g2]), p2 && p2.emit("applyFrameMetadata", s2), void 0 === s2.type && (m2 = k2, y2 = (function(t11) {
      let s3 = Z.f._sentryDebugIds, o2 = Z.f._debugIds;
      if (!s3 && !o2) return {};
      let a2 = s3 ? Object.keys(s3) : [], c2 = o2 ? Object.keys(o2) : [];
      if (i && a2.length === n && c2.length === r) return i;
      n = a2.length, r = c2.length, i = {}, e || (e = {});
      let u3 = (n2, r2) => {
        for (let s4 of n2) {
          let n3 = r2[s4], o3 = e?.[s4];
          if (o3 && i && n3) i[o3[0]] = n3, e && (e[s4] = [o3[0], n3]);
          else if (n3) {
            let r3 = t11(s4);
            for (let t12 = r3.length - 1; t12 >= 0; t12--) {
              let o4 = r3[t12], a3 = o4?.filename;
              if (a3 && i && e) {
                i[a3] = n3, e[s4] = [a3, n3];
                break;
              }
            }
          }
        }
      };
      return s3 && u3(a2, s3), o2 && u3(c2, o2), i;
    })(t10.stackParser), m2.exception?.values?.forEach((t11) => {
      t11.stacktrace?.frames?.forEach((t12) => {
        t12.filename && (t12.debug_id = y2[t12.filename]);
      });
    }));
    let E2 = (function(t11, e2) {
      if (!e2) return t11;
      let n2 = t11 ? t11.clone() : new v();
      return n2.update(e2), n2;
    })(l2, u2.captureContext);
    u2.mechanism && (0, a.v)(k2, u2.mechanism);
    let I2 = p2 ? p2.getEventProcessors() : [], O2 = es(h2, E2), C2 = [...u2.attachments || [], ...O2.attachments];
    C2.length && (u2.attachments = C2), en(k2, O2);
    let A2 = t0(E2);
    A2 && eo(k2, A2), t2(k2, u2, E2);
    let j2 = [...I2, ...O2.eventProcessors], P2 = "transaction" === s2.type, $2 = s2.spans?.length || 0;
    return (t3(u2) ? H(k2) : (function(t11, e2, n2, r2 = 0, i2) {
      try {
        let s3 = (function t12(e3, n3, r3, i3, s4) {
          let a2 = r3[i3];
          if (!e3 || !a2) return e3;
          let c2 = `Event processor "${a2.id || "?"}"`, u3 = false, l3 = K(o.f ? `${c2} threw an error, dropping event:` : "", () => a2({ ...e3 }, n3), () => (u3 = true, null));
          return (o.f && null === l3 && f.h.log(`${c2} dropped event`), (0, d.l)(l3)) ? l3.then((e4) => e4 ? t12(e4, n3, r3, i3 + 1, s4) : (s4?.(u3 ? "callback_error" : "event_processor"), null)) : l3 ? t12(l3, n3, r3, i3 + 1, s4) : (s4?.(u3 ? "callback_error" : "event_processor"), null);
        })(e2, n2, t11, r2, i2);
        return (0, d.l)(s3) ? s3 : H(s3);
      } catch (t12) {
        return Y(t12);
      }
    })(j2, k2, u2, 0, (t11) => {
      p2 && (p2.recordDroppedEvent(t11, ta(s2.type)), P2 && p2.recordDroppedEvent(t11, "span", 1 + $2));
    })).then((t11) => {
      if (!t11) return null;
      if (P2 && p2) {
        let e2 = $2 - (t11.spans?.length || 0);
        e2 > 0 && p2.recordDroppedEvent("event_processor", "span", e2);
      }
      return ((function(t12) {
        let e2 = {};
        if (t12.exception?.values?.forEach((t13) => {
          t13.stacktrace?.frames?.forEach((t14) => {
            t14.debug_id && (t14.abs_path ? e2[t14.abs_path] = t14.debug_id : t14.filename && (e2[t14.filename] = t14.debug_id), delete t14.debug_id);
          });
        }), 0 === Object.keys(e2).length) return;
        t12.debug_meta = t12.debug_meta || {}, t12.debug_meta.images = t12.debug_meta.images || [];
        let n2 = t12.debug_meta.images;
        Object.entries(e2).forEach(([t13, e3]) => {
          n2.push({ type: "sourcemap", code_file: t13, debug_id: e3 });
        });
      })(t11), "number" == typeof S2 && S2 > 0) ? (function(t12, e2, n2) {
        if (!t12) return null;
        let r2 = { ...t12, ...t12.breadcrumbs && { breadcrumbs: t12.breadcrumbs.map((t13) => ({ ...t13, ...t13.data && { data: (0, tr.S)(t13.data, e2, n2) } })) }, ...t12.user && { user: (0, tr.S)(t12.user, e2, n2) }, ...t12.contexts && { contexts: (0, tr.S)(t12.contexts, e2, n2) }, ...t12.extra && { extra: (0, tr.S)(t12.extra, e2, n2) } };
        return t12.contexts?.trace && r2.contexts && (r2.contexts.trace = t12.contexts.trace, t12.contexts.trace.data && (r2.contexts.trace.data = (0, tr.S)(t12.contexts.trace.data, e2, n2))), t12.spans && (r2.spans = t12.spans.map((t13) => ({ ...t13, ...t13.data && { data: (0, tr.S)(t13.data, e2, n2) } }))), t12.contexts?.flags && r2.contexts && (r2.contexts.flags = (0, tr.S)(t12.contexts.flags, 3, n2)), r2;
      })(t11, S2, x2) : t11;
    });
  }], 929203), t.s(["A", 0, function(t10) {
    T().addEventProcessor(t10);
  }, "f", 0, function(t10, e2) {
    return N().captureEvent(t10, e2);
  }, "y", 0, function(t10, e2) {
    return N().captureException(t10, ea(e2));
  }, "T", 0, function(t10, e2) {
    let n2 = "string" == typeof e2 ? e2 : void 0, r2 = "string" != typeof e2 ? { captureContext: e2 } : void 0;
    return N().captureMessage(t10, n2, r2);
  }, "L", 0, function(t10 = false) {
    t10 ? el() : ep();
  }, "K", 0, eu, "B", 0, function() {
    let t10 = M();
    return t10?.getOptions().enabled !== false && !!t10?.getTransport();
  }, "g", 0, function(t10, e2) {
    T().setContext(t10, e2);
  }, "w", 0, function(t10, e2) {
    T().setExtra(t10, e2);
  }, "N", 0, function(t10) {
    T().setUser(t10);
  }, "M", 0, function(t10) {
    let e2 = T(), { user: n2 } = es(e2, N()), r2 = Z.f.navigator?.userAgent;
    r2 && (r2 = z({ "User-Agent": r2 }, M()?.getDataCollectionOptions().httpHeaders.request ?? true)["User-Agent"]);
    let i2 = u({ user: n2, userAgent: r2, ...t10 }), s2 = e2.getSession();
    return s2?.status === "ok" && l(s2, { status: "exited" }), el(), e2.setSession(i2), i2;
  }], 275885);
}, 387395, 399677, (t) => {
  "use strict";
  let e;
  var n = t.i(899619), r = t.i(479838), i = t.i(914046), s = t.i(878174);
  function o(t2, e2, n2 = false) {
    return !!(0, i.Z)(t2) && ((0, i.C)(e2) ? e2.test(t2) : (0, i.Z)(e2) ? n2 ? t2 === e2 : t2.includes(e2) : "function" == typeof e2 && e2(t2));
  }
  t.s(["w", 0, o, "c", 0, function(t2, e2) {
    if (!Array.isArray(t2)) return "";
    let n2 = [];
    for (let e3 = 0; e3 < t2.length; e3++) {
      let r2 = t2[e3];
      (0, i.n)(r2) ? n2.push(String(r2)) : r2 instanceof Error ? n2.push(r2.message ? `${r2.name}: ${r2.message}` : r2.name) : n2.push((0, s.W)(void 0, r2));
    }
    return n2.join(e2);
  }, "u", 0, function(t2, e2) {
    let n2 = t2, r2 = n2.length;
    if (r2 <= 150) return n2;
    e2 > r2 && (e2 = r2);
    let i2 = Math.max(e2 - 60, 0);
    i2 < 5 && (i2 = 0);
    let s2 = Math.min(i2 + 140, r2);
    return s2 > r2 - 5 && (s2 = r2), s2 === r2 && (i2 = Math.max(s2 - 140, 0)), n2 = n2.slice(i2, s2), i2 > 0 && (n2 = `'{snip} ${n2}`), s2 < r2 && (n2 += " {snip}"), n2;
  }, "$", 0, function(t2, e2 = [], n2 = false) {
    for (let r2 of e2) if (o(t2, r2, n2)) return true;
    return false;
  }, "k", 0, function(t2, e2 = 0) {
    return "string" != typeof t2 || 0 === e2 || t2.length <= e2 ? t2 : `${t2.slice(0, e2)}...`;
  }], 399677);
  var a = t.i(410544);
  function c(t2) {
    return t2.exception?.values?.[0];
  }
  function u(t2, e2) {
    let n2 = t2.mechanism;
    t2.mechanism = { type: "generic", handled: true, ...n2, ...e2 }, e2 && "data" in e2 && (t2.mechanism.data = { ...n2?.data, ...e2.data });
  }
  function l(t2) {
    try {
      return t2.__sentry_captured__;
    } catch {
    }
  }
  t.s(["o", 0, function(t2, e2) {
    let n2 = c(t2);
    n2 && u(n2, e2);
  }, "v", 0, function(t2, e2) {
    let n2 = t2.exception?.values, r2 = n2?.find((t3) => t3.mechanism?.exception_id === 0) ?? n2?.[0];
    r2 && u(r2, e2);
  }, "T", 0, function(t2, e2, n2) {
    let r2 = t2.exception = t2.exception || {}, i2 = r2.values = r2.values || [], s2 = i2[0] = i2[0] || {};
    s2.value || (s2.value = e2 || ""), s2.type || (s2.type = n2 || "Error");
  }, "n", 0, function(t2) {
    if (l(t2)) return true;
    try {
      (0, n.O)(t2, "__sentry_captured__", true);
    } catch {
    }
    return false;
  }, "N", 0, function(t2) {
    let { message: e2, event_id: n2 } = t2;
    if (e2) return e2;
    let r2 = c(t2);
    return r2 ? r2.type && r2.value ? `${r2.type}: ${r2.value}` : r2.type || r2.value || n2 || "<unknown>" : n2 || "<unknown>";
  }, "O", 0, l, "c", 0, function(t2 = (function() {
    let t3 = a.f;
    return t3.crypto || t3.msCrypto;
  })()) {
    try {
      if (t2?.randomUUID) return (0, r.j)(() => t2.randomUUID()).replace(/-/g, "");
    } catch {
    }
    return e || (e = "10000000100040008000100000000000"), e.replace(/[018]/g, (t3) => (t3 ^ (15 & 16 * (0, r.T)()) >> t3 / 4).toString(16));
  }], 387395);
}, 878174, 25366, (t) => {
  "use strict";
  let e;
  var n = t.i(899619);
  let r = /* @__PURE__ */ Symbol.for("sentry.skipNormalization"), i = /* @__PURE__ */ Symbol.for("sentry.overrideNormalizationDepth"), s = /\(error: (.*)\)/, o = /captureMessage|captureException/;
  function a(...t2) {
    let e2 = t2.sort((t3, e3) => t3[0] - e3[0]).map((t3) => t3[1]);
    return (t3, n2 = 0, r2 = 0) => {
      let i2 = [], a2 = t3.split("\n");
      for (let t4 = n2; t4 < a2.length; t4++) {
        let n3 = a2[t4];
        n3.length > 1024 && (n3 = n3.slice(0, 1024));
        let o2 = s.test(n3) ? n3.replace(s, "$1") : n3;
        if (!o2.includes("Error: ")) {
          for (let t5 of e2) {
            let e3 = t5(o2);
            if (e3) {
              i2.push(e3);
              break;
            }
          }
          if (i2.length >= 50 + r2) break;
        }
      }
      var u2 = i2.slice(r2);
      if (!u2.length) return [];
      let l2 = Array.from(u2);
      return /sentryWrapped/.test(c(l2).function || "") && l2.pop(), l2.reverse(), o.test(c(l2).function || "") && (l2.pop(), o.test(c(l2).function || "") && l2.pop()), l2.slice(0, 50).map((t4) => ({ ...t4, filename: t4.filename || c(l2).filename, function: t4.function || "?" }));
    };
  }
  function c(t2) {
    return t2[t2.length - 1] || {};
  }
  let u = "<anonymous>";
  function l(t2) {
    try {
      if (!t2 || "function" != typeof t2) return u;
      return t2.name || u;
    } catch {
      return u;
    }
  }
  function p(t2, e2 = 100, s2 = 1 / 0) {
    try {
      return (function t3(e3, s3, o2 = 1 / 0, a2 = 1 / 0, c2 = /* @__PURE__ */ (function() {
        let t4 = /* @__PURE__ */ new WeakSet();
        return [function(e4) {
          return !!t4.has(e4) || (t4.add(e4), false);
        }, function(e4) {
          t4.delete(e4);
        }];
      })()) {
        let u2, [l2, p2] = c2;
        if (null == s3 || ["boolean", "string"].includes(typeof s3) || "number" == typeof s3 && Number.isFinite(s3)) return s3;
        let d = f(e3, s3);
        if (!d.startsWith("[object ")) return d;
        if (s3[r]) return s3;
        let h = "number" == typeof (u2 = s3[i]) ? u2 : void 0, _ = void 0 !== h ? h : o2;
        if (0 === _) return d.replace("object ", "");
        if (l2(s3)) return "[Circular ~]";
        if (s3 && "function" == typeof s3.toJSON) try {
          let e4 = s3.toJSON();
          return t3("", e4, _ - 1, a2, c2);
        } catch {
        }
        let g = Array.isArray(s3) ? [] : {}, m = 0, y = (0, n.F)(s3);
        for (let e4 in y) {
          if (!Object.prototype.hasOwnProperty.call(y, e4)) continue;
          if (m >= a2) {
            g[e4] = "[MaxProperties ~]";
            break;
          }
          let n2 = y[e4];
          g[e4] = t3(e4, n2, _ - 1, a2, c2), m++;
        }
        return p2(s3), g;
      })("", t2, e2, s2);
    } catch (t3) {
      return { ERROR: `**non-serializable** (${t3})` };
    }
  }
  function f(n2, r2) {
    try {
      var i2;
      let n3;
      if (e) {
        let t2 = e(r2);
        if (t2) return t2;
      }
      if (r2 === t.g) return "[Global]";
      if ("number" == typeof r2 && !Number.isFinite(r2)) return `[${r2}]`;
      if ("function" == typeof r2) return `[Function: ${l(r2)}]`;
      if ("symbol" == typeof r2) return `[${String(r2)}]`;
      if ("bigint" == typeof r2) return `[BigInt: ${String(r2)}]`;
      let s2 = (i2 = r2, n3 = Object.getPrototypeOf(i2), n3?.constructor ? n3.constructor.name : "null prototype");
      return `[object ${s2}]`;
    } catch (t2) {
      return `**non-serializable** (${t2})`;
    }
  }
  t.s(["z", 0, "?", "O", 0, a, "s", 0, function(t2) {
    let e2 = t2.exception;
    if (e2) {
      let t3 = [];
      try {
        return e2.values.forEach((e3) => {
          e3.stacktrace.frames && t3.push(...e3.stacktrace.frames);
        }), t3;
      } catch {
      }
    }
  }, "n", 0, l, "y", 0, function(t2) {
    let e2 = t2?.startsWith("file://") ? t2.slice(7) : t2;
    return e2?.match(/\/[A-Z]:/) && (e2 = e2.slice(1)), e2;
  }, "E", 0, function(t2) {
    return Array.isArray(t2) ? a(...t2) : t2;
  }], 25366), t.s(["S", 0, p, "B", 0, function t2(e2, n2 = 3, r2 = 102400) {
    let i2 = p(e2, n2);
    return ~-encodeURI(JSON.stringify(i2)).split(/%..|./).length > r2 ? t2(e2, n2 - 1, r2) : i2;
  }, "Q", 0, function(t2) {
    e = t2;
  }, "W", 0, f], 878174);
}, 899619, 182021, 914046, (t) => {
  "use strict";
  var e = t.i(664660), n = t.i(931140), r = t.i(410544);
  let i = {};
  function s(t2) {
    if (!("console" in r.f)) return t2();
    let e2 = r.f.console, n2 = {}, s2 = Object.keys(i);
    s2.forEach((t3) => {
      let r2 = i[t3];
      n2[t3] = e2[t3], e2[t3] = r2;
    });
    try {
      return t2();
    } finally {
      s2.forEach((t3) => {
        e2[t3] = n2[t3];
      });
    }
  }
  function o() {
    return c().enabled;
  }
  function a(t2, ...n2) {
    e.f && o() && s(() => {
      r.f.console[t2](`Sentry Logger [${t2}]:`, ...n2);
    });
  }
  function c() {
    return e.f ? (0, n.u)("loggerSettings", () => ({ enabled: false })) : { enabled: false };
  }
  let u = { enable: function() {
    c().enabled = true;
  }, disable: function() {
    c().enabled = false;
  }, isEnabled: o, log: function(...t2) {
    a("log", ...t2);
  }, warn: function(...t2) {
    a("warn", ...t2);
  }, error: function(...t2) {
    a("error", ...t2);
  } };
  t.s(["u", 0, ["debug", "info", "warn", "error", "log", "assert", "trace"], "D", 0, s, "h", 0, u, "r", 0, i], 182021);
  let l = Object.prototype.toString;
  function p(t2) {
    switch (l.call(t2)) {
      case "[object Error]":
      case "[object Exception]":
      case "[object DOMException]":
      case "[object WebAssembly.Exception]":
        return true;
      default:
        return g(t2, Error);
    }
  }
  function f(t2, e2) {
    return l.call(t2) === `[object ${e2}]`;
  }
  function d(t2) {
    return "object" == typeof t2 && null !== t2 && "__sentry_template_string__" in t2 && "__sentry_template_values__" in t2;
  }
  function h(t2) {
    return "object" == typeof t2 && null !== t2;
  }
  function _(t2) {
    return "u" > typeof Event && g(t2, Event);
  }
  function g(t2, e2) {
    try {
      return t2 instanceof e2;
    } catch {
      return false;
    }
  }
  function m(t2, n2, r2) {
    try {
      Object.defineProperty(t2, n2, { value: r2, writable: true, configurable: true });
    } catch {
      e.f && u.log(`Failed to add non-enumerable property "${String(n2)}" to object`, t2);
    }
  }
  function y(t2, e2) {
    try {
      let n2 = e2.prototype || {};
      t2.prototype = e2.prototype = n2, m(t2, "__sentry_original__", e2);
    } catch {
    }
  }
  function b(t2) {
    if (p(t2)) return { message: t2.message, name: t2.name, stack: t2.stack, ...v(t2) };
    if (_(t2)) {
      let { type: e2, target: n2, currentTarget: r2, detail: i2 } = t2;
      return { type: e2, target: n2, currentTarget: r2, ...i2 ? { detail: i2 } : {}, ...v(t2) };
    }
    return t2;
  }
  function v(t2) {
    return h(t2) ? Object.fromEntries(Object.entries(t2)) : {};
  }
  t.s(["U", 0, function(t2) {
    return f(t2, "DOMError");
  }, "a", 0, function(t2) {
    return f(t2, "DOMException");
  }, "b", 0, p, "u", 0, function(t2) {
    return f(t2, "ErrorEvent");
  }, "z", 0, _, "v", 0, g, "t", 0, h, "S", 0, d, "d", 0, function(t2) {
    return f(t2, "Object");
  }, "n", 0, function(t2) {
    return null === t2 || d(t2) || "object" != typeof t2 && "function" != typeof t2;
  }, "C", 0, function(t2) {
    return f(t2, "RegExp");
  }, "G", 0, function(t2) {
    return "u" > typeof Request && g(t2, Request);
  }, "Z", 0, function(t2) {
    return f(t2, "String");
  }, "l", 0, function(t2) {
    return !!(t2?.then && "function" == typeof t2.then);
  }], 914046), t.s(["O", 0, m, "F", 0, b, "v", 0, function(t2) {
    let e2 = Object.keys(b(t2));
    return e2.sort(), e2[0] ? e2.join(", ") : "[object has no keys]";
  }, "Q", 0, function(t2, n2, r2) {
    if (!(n2 in t2)) return;
    let i2 = t2[n2];
    if ("function" != typeof i2) return;
    let s2 = r2(i2);
    "function" == typeof s2 && y(s2, i2);
    try {
      t2[n2] = s2;
    } catch {
      e.f && u.log(`Failed to replace method "${n2}" in object`, t2);
    }
  }, "R", 0, function(t2) {
    return t2.__sentry_original__;
  }, "u", 0, y], 899619);
}, 479838, (t) => {
  "use strict";
  let e;
  var n = t.i(410544);
  function r(t2) {
    if (void 0 !== e) return e ? e(t2) : t2();
    let r2 = /* @__PURE__ */ Symbol.for("__SENTRY_SAFE_RANDOM_ID_WRAPPER__"), i = n.f;
    return r2 in i && "function" == typeof i[r2] ? (e = i[r2])(t2) : (e = null, t2());
  }
  t.s(["D", 0, function() {
    return r(() => Date.now());
  }, "T", 0, function() {
    return r(() => Math.random());
  }, "j", 0, r]);
}, 847378, (t) => {
  "use strict";
  let e;
  var n = t.i(479838), r = t.i(410544);
  function i() {
    return (0, n.D)() / 1e3;
  }
  let s = [], o = false;
  function a() {
    return (e ?? (e = (function() {
      let { performance: t2 } = r.f;
      if (!t2?.now || !t2.timeOrigin) return t2?.now && (s = [{ from: 0, origin: (0, n.D)() - (0, n.j)(() => t2.now()) }]), i;
      let e2 = t2.timeOrigin;
      s = [{ from: 0, origin: e2 }];
      let o2 = true, a2 = 0;
      return () => (0, n.j)(() => {
        let n2 = t2.now(), r2 = Date.now();
        return Math.abs(e2 + n2 - r2) > 1e3 && (e2 = r2 - n2, o2 ? s = [{ from: 0, origin: e2 }] : (s.push({ from: a2, origin: e2 }), s.length > 100 && s.splice(1, 1))), o2 = false, a2 = n2, (e2 + n2) / 1e3;
      });
    })()))();
  }
  function c(t2 = 0) {
    let e2;
    for (let n2 of (o || (o = true, Promise.resolve().then(() => {
      o = false;
    }), a()), s)) {
      if (e2 && n2.from > t2) break;
      e2 = n2;
    }
    return e2?.origin;
  }
  t.s(["D", 0, c, "i", 0, i, "f", 0, function(t2, e2 = t2) {
    let n2 = c(e2);
    return null == n2 ? void 0 : (n2 + t2) / 1e3;
  }, "y", 0, function() {
    let { performance: t2 } = r.f;
    return t2?.now ? (0, n.j)(() => t2.now()) : void 0;
  }, "R", 0, a]);
}, 653541, (t) => {
  "use strict";
  t.s(["f", 0, "11.11.0"]);
}, 410544, (t) => {
  "use strict";
  let e = globalThis;
  t.s(["f", 0, e]);
}]);
