"use strict";
(globalThis.webpackChunkintercom_js ||= []).push([[7872], { 93500(t, e, n) {
  n.d(e, { Ts: () => Ee });
  var r = n(26674), s = n(5602);
  const o = [];
  function i(t2) {
    const e2 = t2.defaultIntegrations || [], n2 = t2.integrations;
    let r2;
    if (e2.forEach(((t3) => {
      t3.isDefaultInstance = true;
    })), Array.isArray(n2)) r2 = [...e2, ...n2];
    else if ("function" == typeof n2) {
      const t3 = n2(e2);
      r2 = Array.isArray(t3) ? t3 : [t3];
    } else r2 = e2;
    const s2 = (function(t3) {
      const e3 = {};
      return t3.forEach(((t4) => {
        const { name: n3 } = t4, r3 = e3[n3];
        r3 && !r3.isDefaultInstance && t4.isDefaultInstance || (e3[n3] = t4);
      })), Object.values(e3);
    })(r2), o2 = s2.findIndex(((t3) => "Debug" === t3.name));
    if (o2 > -1) {
      const [t3] = s2.splice(o2, 1);
      s2.push(t3);
    }
    return s2;
  }
  function a(t2, e2) {
    for (const n2 of e2) n2 && n2.afterAllSetup && n2.afterAllSetup(t2);
  }
  function c(t2, e2, n2) {
    if (n2[e2.name]) r.T && s.vF.log(`Integration skipped because it was already installed: ${e2.name}`);
    else {
      if (n2[e2.name] = e2, -1 === o.indexOf(e2.name) && "function" == typeof e2.setupOnce && (e2.setupOnce(), o.push(e2.name)), e2.setup && "function" == typeof e2.setup && e2.setup(t2), "function" == typeof e2.preprocessEvent) {
        const n3 = e2.preprocessEvent.bind(e2);
        t2.on("preprocessEvent", ((e3, r2) => n3(e3, r2, t2)));
      }
      if ("function" == typeof e2.processEvent) {
        const n3 = e2.processEvent.bind(e2), r2 = Object.assign(((e3, r3) => n3(e3, r3, t2)), { id: e2.name });
        t2.addEventProcessor(r2);
      }
      r.T && s.vF.log(`Integration installed: ${e2.name}`);
    }
  }
  var u = n(44910), l = n(2323);
  const p = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/, "undefined is not an object (evaluating 'a.L')", `can't redefine non-configurable property "solana"`, "vv().getRestrictions is not a function. (In 'vv().getRestrictions(1,a)', 'vv().getRestrictions' is undefined)", "Can't find variable: _AutofillCallbackHandler", /^Non-Error promise rejection captured with value: Object Not Found Matching Id:\d+, MethodName:simulateEvent, ParamCount:\d+$/], d = (t2 = {}) => ({ name: "InboundFilters", processEvent(e2, n2, o2) {
    const i2 = o2.getOptions(), a2 = (function(t3 = {}, e3 = {}) {
      return { allowUrls: [...t3.allowUrls || [], ...e3.allowUrls || []], denyUrls: [...t3.denyUrls || [], ...e3.denyUrls || []], ignoreErrors: [...t3.ignoreErrors || [], ...e3.ignoreErrors || [], ...t3.disableErrorDefaults ? [] : p], ignoreTransactions: [...t3.ignoreTransactions || [], ...e3.ignoreTransactions || []], ignoreInternal: void 0 === t3.ignoreInternal || t3.ignoreInternal };
    })(t2, i2);
    return (function(t3, e3) {
      if (e3.ignoreInternal && (function(t4) {
        try {
          return "SentryError" === t4.exception.values[0].type;
        } catch (t5) {
        }
        return false;
      })(t3)) return r.T && s.vF.warn(`Event dropped due to being internal Sentry Error.
Event: ${(0, u.$X)(t3)}`), true;
      if ((function(t4, e4) {
        if (t4.type || !e4 || !e4.length) return false;
        return (function(t5) {
          const e5 = [];
          t5.message && e5.push(t5.message);
          let n3;
          try {
            n3 = t5.exception.values[t5.exception.values.length - 1];
          } catch (t6) {
          }
          n3 && n3.value && (e5.push(n3.value), n3.type && e5.push(`${n3.type}: ${n3.value}`));
          return e5;
        })(t4).some(((t5) => (0, l.Xr)(t5, e4)));
      })(t3, e3.ignoreErrors)) return r.T && s.vF.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${(0, u.$X)(t3)}`), true;
      if ((function(t4) {
        if (t4.type) return false;
        if (!t4.exception || !t4.exception.values || 0 === t4.exception.values.length) return false;
        return !t4.message && !t4.exception.values.some(((t5) => t5.stacktrace || t5.type && "Error" !== t5.type || t5.value));
      })(t3)) return r.T && s.vF.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${(0, u.$X)(t3)}`), true;
      if ((function(t4, e4) {
        if ("transaction" !== t4.type || !e4 || !e4.length) return false;
        const n3 = t4.transaction;
        return !!n3 && (0, l.Xr)(n3, e4);
      })(t3, e3.ignoreTransactions)) return r.T && s.vF.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${(0, u.$X)(t3)}`), true;
      if ((function(t4, e4) {
        if (!e4 || !e4.length) return false;
        const n3 = f(t4);
        return !!n3 && (0, l.Xr)(n3, e4);
      })(t3, e3.denyUrls)) return r.T && s.vF.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${(0, u.$X)(t3)}.
Url: ${f(t3)}`), true;
      if (!(function(t4, e4) {
        if (!e4 || !e4.length) return true;
        const n3 = f(t4);
        return !n3 || (0, l.Xr)(n3, e4);
      })(t3, e3.allowUrls)) return r.T && s.vF.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${(0, u.$X)(t3)}.
Url: ${f(t3)}`), true;
      return false;
    })(e2, a2) ? null : e2;
  } });
  function f(t2) {
    try {
      let e2;
      try {
        e2 = t2.exception.values[0].stacktrace.frames;
      } catch (t3) {
      }
      return e2 ? (function(t3 = []) {
        for (let e3 = t3.length - 1; e3 >= 0; e3--) {
          const n2 = t3[e3];
          if (n2 && "<anonymous>" !== n2.filename && "[native code]" !== n2.filename) return n2.filename || null;
        }
        return null;
      })(e2) : null;
    } catch (e2) {
      return r.T && s.vF.error(`Cannot extract url for event ${(0, u.$X)(t2)}`), null;
    }
  }
  var h = n(41186), g = n(40873);
  let m;
  const _ = /* @__PURE__ */ new WeakMap(), v = () => ({ name: "FunctionToString", setupOnce() {
    m = Function.prototype.toString;
    try {
      Function.prototype.toString = function(...t2) {
        const e2 = (0, g.sp)(this), n2 = _.has((0, h.KU)()) && void 0 !== e2 ? e2 : this;
        return m.apply(n2, t2);
      };
    } catch (t2) {
    }
  }, setup(t2) {
    _.set(t2, true);
  } });
  var y = n(20527);
  const b = () => {
    let t2;
    return { name: "Dedupe", processEvent(e2) {
      if (e2.type) return e2;
      try {
        if ((function(t3, e3) {
          if (!e3) return false;
          if ((function(t4, e4) {
            const n2 = t4.message, r2 = e4.message;
            if (!n2 && !r2) return false;
            if (n2 && !r2 || !n2 && r2) return false;
            if (n2 !== r2) return false;
            if (!S(t4, e4)) return false;
            if (!E(t4, e4)) return false;
            return true;
          })(t3, e3)) return true;
          if ((function(t4, e4) {
            const n2 = x(e4), r2 = x(t4);
            if (!n2 || !r2) return false;
            if (n2.type !== r2.type || n2.value !== r2.value) return false;
            if (!S(t4, e4)) return false;
            if (!E(t4, e4)) return false;
            return true;
          })(t3, e3)) return true;
          return false;
        })(e2, t2)) return r.T && s.vF.warn("Event dropped due to being a duplicate of previously captured event."), null;
      } catch (t3) {
      }
      return t2 = e2;
    } };
  };
  function E(t2, e2) {
    let n2 = (0, y.RV)(t2), r2 = (0, y.RV)(e2);
    if (!n2 && !r2) return true;
    if (n2 && !r2 || !n2 && r2) return false;
    if (r2.length !== n2.length) return false;
    for (let t3 = 0; t3 < r2.length; t3++) {
      const e3 = r2[t3], s2 = n2[t3];
      if (e3.filename !== s2.filename || e3.lineno !== s2.lineno || e3.colno !== s2.colno || e3.function !== s2.function) return false;
    }
    return true;
  }
  function S(t2, e2) {
    let n2 = t2.fingerprint, r2 = e2.fingerprint;
    if (!n2 && !r2) return true;
    if (n2 && !r2 || !n2 && r2) return false;
    try {
      return !(n2.join("") !== r2.join(""));
    } catch (t3) {
      return false;
    }
  }
  function x(t2) {
    return t2.exception && t2.exception.values && t2.exception.values[0];
  }
  var w = n(41042), k = n(92575);
  const O = k.O;
  function T() {
    if (!("fetch" in O)) return false;
    try {
      return new Headers(), new Request("http://www.example.com"), new Response(), true;
    } catch (t2) {
      return false;
    }
  }
  function $(t2) {
    return t2 && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(t2.toString());
  }
  function C(t2, e2) {
    true === e2.debug && (r.T ? s.vF.enable() : (0, s.pq)((() => {
      console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
    })));
    (0, h.o5)().update(e2.initialScope);
    const n2 = new t2(e2);
    return (function(t3) {
      (0, h.o5)().setClient(t3);
    })(n2), n2.init(), n2;
  }
  function P(t2) {
    const e2 = t2.protocol ? `${t2.protocol}:` : "", n2 = t2.port ? `:${t2.port}` : "";
    return `${e2}//${t2.host}${n2}${t2.path ? `/${t2.path}` : ""}/api/`;
  }
  function D(t2, e2, n2) {
    return e2 || `${(function(t3) {
      return `${P(t3)}${t3.projectId}/envelope/`;
    })(t2)}?${(function(t3, e3) {
      const n3 = { sentry_version: "7" };
      return t3.publicKey && (n3.sentry_key = t3.publicKey), e3 && (n3.sentry_client = `${e3.name}/${e3.version}`), new URLSearchParams(n3).toString();
    })(t2, n2)}`;
  }
  var N = n(87961), I = n(87202);
  var j = n(59328), R = n(46932), A = n(90519);
  function F(t2, e2, n2) {
    const r2 = [{ type: "client_report" }, { timestamp: n2 || (0, A.lu)(), discarded_events: t2 }];
    return (0, I.h4)(e2 ? { dsn: e2 } : {}, [r2]);
  }
  var M = n(11062), U = n(30690), L = n(20572);
  var q = n(45333), H = n(21544);
  const B = "Not capturing exception because it's already been captured.";
  class BaseClient {
    constructor(t2) {
      if (this._options = t2, this._integrations = {}, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], t2.dsn ? this._dsn = (0, N.AD)(t2.dsn) : r.T && s.vF.warn("No DSN provided, client will not send events."), this._dsn) {
        const e3 = D(this._dsn, t2.tunnel, t2._metadata ? t2._metadata.sdk : void 0);
        this._transport = t2.transport({ tunnel: this._options.tunnel, recordDroppedEvent: this.recordDroppedEvent.bind(this), ...t2.transportOptions, url: e3 });
      }
      const e2 = ["enableTracing", "tracesSampleRate", "tracesSampler"].find(((e3) => e3 in t2 && null == t2[e3]));
      e2 && (0, s.pq)((() => {
        console.warn(`[Sentry] Deprecation warning: \`${e2}\` is set to undefined, which leads to tracing being enabled. In v9, a value of \`undefined\` will result in tracing being disabled.`);
      }));
    }
    captureException(t2, e2, n2) {
      const o2 = (0, u.eJ)();
      if ((0, u.GR)(t2)) return r.T && s.vF.log(B), o2;
      const i2 = { event_id: o2, ...e2 };
      return this._process(this.eventFromException(t2, i2).then(((t3) => this._captureEvent(t3, i2, n2)))), i2.event_id;
    }
    captureMessage(t2, e2, n2, r2) {
      const s2 = { event_id: (0, u.eJ)(), ...n2 }, o2 = (0, U.NF)(t2) ? t2 : String(t2), i2 = (0, U.sO)(t2) ? this.eventFromMessage(o2, e2, s2) : this.eventFromException(t2, s2);
      return this._process(i2.then(((t3) => this._captureEvent(t3, s2, r2)))), s2.event_id;
    }
    captureEvent(t2, e2, n2) {
      const o2 = (0, u.eJ)();
      if (e2 && e2.originalException && (0, u.GR)(e2.originalException)) return r.T && s.vF.log(B), o2;
      const i2 = { event_id: o2, ...e2 }, a2 = (t2.sdkProcessingMetadata || {}).capturedSpanScope;
      return this._process(this._captureEvent(t2, i2, a2 || n2)), i2.event_id;
    }
    captureSession(t2) {
      "string" != typeof t2.release ? r.T && s.vF.warn("Discarded session because of missing or non-string release") : (this.sendSession(t2), (0, j.qO)(t2, { init: false }));
    }
    getDsn() {
      return this._dsn;
    }
    getOptions() {
      return this._options;
    }
    getSdkMetadata() {
      return this._options._metadata;
    }
    getTransport() {
      return this._transport;
    }
    flush(t2) {
      const e2 = this._transport;
      return e2 ? (this.emit("flush"), this._isClientDoneProcessing(t2).then(((n2) => e2.flush(t2).then(((t3) => n2 && t3))))) : (0, L.XW)(true);
    }
    close(t2) {
      return this.flush(t2).then(((t3) => (this.getOptions().enabled = false, this.emit("close"), t3)));
    }
    getEventProcessors() {
      return this._eventProcessors;
    }
    addEventProcessor(t2) {
      this._eventProcessors.push(t2);
    }
    init() {
      (this._isEnabled() || this._options.integrations.some((({ name: t2 }) => t2.startsWith("Spotlight")))) && this._setupIntegrations();
    }
    getIntegrationByName(t2) {
      return this._integrations[t2];
    }
    addIntegration(t2) {
      const e2 = this._integrations[t2.name];
      c(this, t2, this._integrations), e2 || a(this, [t2]);
    }
    sendEvent(t2, e2 = {}) {
      this.emit("beforeSendEvent", t2, e2);
      let n2 = (function(t3, e3, n3, r3) {
        const s2 = (0, I.Cj)(n3), o2 = t3.type && "replay_event" !== t3.type ? t3.type : "event";
        !(function(t4, e4) {
          e4 && (t4.sdk = t4.sdk || {}, t4.sdk.name = t4.sdk.name || e4.name, t4.sdk.version = t4.sdk.version || e4.version, t4.sdk.integrations = [...t4.sdk.integrations || [], ...e4.integrations || []], t4.sdk.packages = [...t4.sdk.packages || [], ...e4.packages || []]);
        })(t3, n3 && n3.sdk);
        const i2 = (0, I.n2)(t3, s2, r3, e3);
        delete t3.sdkProcessingMetadata;
        const a2 = [{ type: o2 }, t3];
        return (0, I.h4)(i2, [a2]);
      })(t2, this._dsn, this._options._metadata, this._options.tunnel);
      for (const t3 of e2.attachments || []) n2 = (0, I.W3)(n2, (0, I.bm)(t3));
      const r2 = this.sendEnvelope(n2);
      r2 && r2.then(((e3) => this.emit("afterSendEvent", t2, e3)), null);
    }
    sendSession(t2) {
      const e2 = (function(t3, e3, n2, r2) {
        const s2 = (0, I.Cj)(n2), o2 = { sent_at: (/* @__PURE__ */ new Date()).toISOString(), ...s2 && { sdk: s2 }, ...!!r2 && e3 && { dsn: (0, N.SB)(e3) } }, i2 = "aggregates" in t3 ? [{ type: "sessions" }, t3] : [{ type: "session" }, t3.toJSON()];
        return (0, I.h4)(o2, [i2]);
      })(t2, this._dsn, this._options._metadata, this._options.tunnel);
      this.sendEnvelope(e2);
    }
    recordDroppedEvent(t2, e2, n2) {
      if (this._options.sendClientReports) {
        const o2 = "number" == typeof n2 ? n2 : 1, i2 = `${t2}:${e2}`;
        r.T && s.vF.log(`Recording outcome: "${i2}"${o2 > 1 ? ` (${o2} times)` : ""}`), this._outcomes[i2] = (this._outcomes[i2] || 0) + o2;
      }
    }
    on(t2, e2) {
      const n2 = this._hooks[t2] = this._hooks[t2] || [];
      return n2.push(e2), () => {
        const t3 = n2.indexOf(e2);
        t3 > -1 && n2.splice(t3, 1);
      };
    }
    emit(t2, ...e2) {
      const n2 = this._hooks[t2];
      n2 && n2.forEach(((t3) => t3(...e2)));
    }
    sendEnvelope(t2) {
      return this.emit("beforeEnvelope", t2), this._isEnabled() && this._transport ? this._transport.send(t2).then(null, ((t3) => (r.T && s.vF.error("Error while sending envelope:", t3), t3))) : (r.T && s.vF.error("Transport disabled"), (0, L.XW)({}));
    }
    _setupIntegrations() {
      const { integrations: t2 } = this._options;
      this._integrations = (function(t3, e2) {
        const n2 = {};
        return e2.forEach(((e3) => {
          e3 && c(t3, e3, n2);
        })), n2;
      })(this, t2), a(this, t2);
    }
    _updateSessionFromEvent(t2, e2) {
      let n2 = false, r2 = false;
      const s2 = e2.exception && e2.exception.values;
      if (s2) {
        r2 = true;
        for (const t3 of s2) {
          const e3 = t3.mechanism;
          if (e3 && false === e3.handled) {
            n2 = true;
            break;
          }
        }
      }
      const o2 = "ok" === t2.status;
      (o2 && 0 === t2.errors || o2 && n2) && ((0, j.qO)(t2, { ...n2 && { status: "crashed" }, errors: t2.errors || Number(r2 || n2) }), this.captureSession(t2));
    }
    _isClientDoneProcessing(t2) {
      return new L.T2(((e2) => {
        let n2 = 0;
        const r2 = setInterval((() => {
          0 == this._numProcessing ? (clearInterval(r2), e2(true)) : (n2 += 1, t2 && n2 >= t2 && (clearInterval(r2), e2(false)));
        }), 1);
      }));
    }
    _isEnabled() {
      return false !== this.getOptions().enabled && void 0 !== this._transport;
    }
    _prepareEvent(t2, e2, n2 = (0, h.o5)(), r2 = (0, h.rm)()) {
      const s2 = this.getOptions(), o2 = Object.keys(this._integrations);
      return !e2.integrations && o2.length > 0 && (e2.integrations = o2), this.emit("preprocessEvent", t2, e2), t2.type || r2.setLastEventId(t2.event_id || e2.event_id), (0, q.mG)(s2, t2, e2, n2, this, r2).then(((t3) => {
        if (null === t3) return t3;
        t3.contexts = { trace: (0, h.vn)(n2), ...t3.contexts };
        const e3 = (0, R.ao)(this, n2);
        return t3.sdkProcessingMetadata = { dynamicSamplingContext: e3, ...t3.sdkProcessingMetadata }, t3;
      }));
    }
    _captureEvent(t2, e2 = {}, n2) {
      return this._processEvent(t2, e2, n2).then(((t3) => t3.event_id), ((t3) => {
        if (r.T) {
          const e3 = t3;
          "log" === e3.logLevel ? s.vF.log(e3.message) : s.vF.warn(e3);
        }
      }));
    }
    _processEvent(t2, e2, n2) {
      const o2 = this.getOptions(), { sampleRate: i2 } = o2, a2 = G(t2), c2 = K(t2), u2 = t2.type || "error", l2 = `before send for type \`${u2}\``, p2 = void 0 === i2 ? void 0 : (function(t3) {
        if ("boolean" == typeof t3) return Number(t3);
        const e3 = "string" == typeof t3 ? parseFloat(t3) : t3;
        if (!("number" != typeof e3 || isNaN(e3) || e3 < 0 || e3 > 1)) return e3;
        r.T && s.vF.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(t3)} of type ${JSON.stringify(typeof t3)}.`);
      })(i2);
      if (c2 && "number" == typeof p2 && Math.random() > p2) return this.recordDroppedEvent("sample_rate", "error", t2), (0, L.xg)(new M.U(`Discarding event because it's not included in the random sample (sampling rate = ${i2})`, "log"));
      const d2 = "replay_event" === u2 ? "replay" : u2, f2 = (t2.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
      return this._prepareEvent(t2, e2, n2, f2).then(((n3) => {
        if (null === n3) throw this.recordDroppedEvent("event_processor", d2, t2), new M.U("An event processor returned `null`, will not send event.", "log");
        if (e2.data && true === e2.data.__sentry__) return n3;
        const r2 = (function(t3, e3, n4, r3) {
          const { beforeSend: s2, beforeSendTransaction: o3, beforeSendSpan: i3 } = e3;
          if (K(n4) && s2) return s2(n4, r3);
          if (G(n4)) {
            if (n4.spans && i3) {
              const e4 = [];
              for (const r4 of n4.spans) {
                const n5 = i3(r4);
                n5 ? e4.push(n5) : ((0, H.xl)(), t3.recordDroppedEvent("before_send", "span"));
              }
              n4.spans = e4;
            }
            if (o3) {
              if (n4.spans) {
                const t4 = n4.spans.length;
                n4.sdkProcessingMetadata = { ...n4.sdkProcessingMetadata, spanCountBeforeProcessing: t4 };
              }
              return o3(n4, r3);
            }
          }
          return n4;
        })(this, o2, n3, e2);
        return (function(t3, e3) {
          const n4 = `${e3} must return \`null\` or a valid event.`;
          if ((0, U.Qg)(t3)) return t3.then(((t4) => {
            if (!(0, U.Qd)(t4) && null !== t4) throw new M.U(n4);
            return t4;
          }), ((t4) => {
            throw new M.U(`${e3} rejected with ${t4}`);
          }));
          if (!(0, U.Qd)(t3) && null !== t3) throw new M.U(n4);
          return t3;
        })(r2, l2);
      })).then(((r2) => {
        if (null === r2) {
          if (this.recordDroppedEvent("before_send", d2, t2), a2) {
            const e3 = 1 + (t2.spans || []).length;
            this.recordDroppedEvent("before_send", "span", e3);
          }
          throw new M.U(`${l2} returned \`null\`, will not send event.`, "log");
        }
        const s2 = n2 && n2.getSession();
        if (!a2 && s2 && this._updateSessionFromEvent(s2, r2), a2) {
          const t3 = (r2.sdkProcessingMetadata && r2.sdkProcessingMetadata.spanCountBeforeProcessing || 0) - (r2.spans ? r2.spans.length : 0);
          t3 > 0 && this.recordDroppedEvent("before_send", "span", t3);
        }
        const o3 = r2.transaction_info;
        if (a2 && o3 && r2.transaction !== t2.transaction) {
          const t3 = "custom";
          r2.transaction_info = { ...o3, source: t3 };
        }
        return this.sendEvent(r2, e2), r2;
      })).then(null, ((t3) => {
        if (t3 instanceof M.U) throw t3;
        throw this.captureException(t3, { data: { __sentry__: true }, originalException: t3 }), new M.U(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${t3}`);
      }));
    }
    _process(t2) {
      this._numProcessing++, t2.then(((t3) => (this._numProcessing--, t3)), ((t3) => (this._numProcessing--, t3)));
    }
    _clearOutcomes() {
      const t2 = this._outcomes;
      return this._outcomes = {}, Object.entries(t2).map((([t3, e2]) => {
        const [n2, r2] = t3.split(":");
        return { reason: n2, category: r2, quantity: e2 };
      }));
    }
    _flushOutcomes() {
      r.T && s.vF.log("Flushing outcomes...");
      const t2 = this._clearOutcomes();
      if (0 === t2.length) return void (r.T && s.vF.log("No outcomes to send"));
      if (!this._dsn) return void (r.T && s.vF.log("No dsn provided, will not send outcomes"));
      r.T && s.vF.log("Sending outcomes:", t2);
      const e2 = F(t2, this._options.tunnel && (0, N.SB)(this._dsn));
      this.sendEnvelope(e2);
    }
  }
  function K(t2) {
    return void 0 === t2.type;
  }
  function G(t2) {
    return "transaction" === t2.type;
  }
  const J = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
  var W = n(52879);
  function X(t2, e2) {
    const n2 = Q(t2, e2), r2 = { type: tt(e2), value: et(e2) };
    return n2.length && (r2.stacktrace = { frames: n2 }), void 0 === r2.type && "" === r2.value && (r2.value = "Unrecoverable error caught"), r2;
  }
  function z(t2, e2, n2, r2) {
    const s2 = (0, h.KU)(), o2 = s2 && s2.getOptions().normalizeDepth, i2 = (function(t3) {
      for (const e3 in t3) if (Object.prototype.hasOwnProperty.call(t3, e3)) {
        const n3 = t3[e3];
        if (n3 instanceof Error) return n3;
      }
      return;
    })(e2), a2 = { __serialized__: (0, W.cd)(e2, o2) };
    if (i2) return { exception: { values: [X(t2, i2)] }, extra: a2 };
    const c2 = { exception: { values: [{ type: (0, U.xH)(e2) ? e2.constructor.name : r2 ? "UnhandledRejection" : "Error", value: st(e2, { isUnhandledRejection: r2 }) }] }, extra: a2 };
    if (n2) {
      const e3 = Q(t2, n2);
      e3.length && (c2.exception.values[0].stacktrace = { frames: e3 });
    }
    return c2;
  }
  function Y(t2, e2) {
    return { exception: { values: [X(t2, e2)] } };
  }
  function Q(t2, e2) {
    const n2 = e2.stacktrace || e2.stack || "", r2 = (function(t3) {
      if (t3 && V.test(t3.message)) return 1;
      return 0;
    })(e2), s2 = (function(t3) {
      if ("number" == typeof t3.framesToPop) return t3.framesToPop;
      return 0;
    })(e2);
    try {
      return t2(n2, r2, s2);
    } catch (t3) {
    }
    return [];
  }
  const V = /Minified React error #\d+;/i;
  function Z(t2) {
    return "undefined" != typeof WebAssembly && void 0 !== WebAssembly.Exception && t2 instanceof WebAssembly.Exception;
  }
  function tt(t2) {
    const e2 = t2 && t2.name;
    if (!e2 && Z(t2)) {
      return t2.message && Array.isArray(t2.message) && 2 == t2.message.length ? t2.message[0] : "WebAssembly.Exception";
    }
    return e2;
  }
  function et(t2) {
    const e2 = t2 && t2.message;
    return e2 ? e2.error && "string" == typeof e2.error.message ? e2.error.message : Z(t2) && Array.isArray(t2.message) && 2 == t2.message.length ? t2.message[1] : e2 : "No error message";
  }
  function nt(t2, e2, n2, r2, s2) {
    let o2;
    if ((0, U.T2)(e2) && e2.error) {
      return Y(t2, e2.error);
    }
    if ((0, U.BD)(e2) || (0, U.W6)(e2)) {
      const s3 = e2;
      if ("stack" in e2) o2 = Y(t2, e2);
      else {
        const e3 = s3.name || ((0, U.BD)(s3) ? "DOMError" : "DOMException"), i2 = s3.message ? `${e3}: ${s3.message}` : e3;
        o2 = rt(t2, i2, n2, r2), (0, u.gO)(o2, i2);
      }
      return "code" in s3 && (o2.tags = { ...o2.tags, "DOMException.code": `${s3.code}` }), o2;
    }
    if ((0, U.bJ)(e2)) return Y(t2, e2);
    if ((0, U.Qd)(e2) || (0, U.xH)(e2)) {
      return o2 = z(t2, e2, n2, s2), (0, u.M6)(o2, { synthetic: true }), o2;
    }
    return o2 = rt(t2, e2, n2, r2), (0, u.gO)(o2, `${e2}`, void 0), (0, u.M6)(o2, { synthetic: true }), o2;
  }
  function rt(t2, e2, n2, r2) {
    const s2 = {};
    if (r2 && n2) {
      const r3 = Q(t2, n2);
      r3.length && (s2.exception = { values: [{ value: e2, stacktrace: { frames: r3 } }] }), (0, u.M6)(s2, { synthetic: true });
    }
    if ((0, U.NF)(e2)) {
      const { __sentry_template_string__: t3, __sentry_template_values__: n3 } = e2;
      return s2.logentry = { message: t3, params: n3 }, s2;
    }
    return s2.message = e2, s2;
  }
  function st(t2, { isUnhandledRejection: e2 }) {
    const n2 = (0, g.HF)(t2), r2 = e2 ? "promise rejection" : "exception";
    if ((0, U.T2)(t2)) return `Event \`ErrorEvent\` captured as ${r2} with message \`${t2.message}\``;
    if ((0, U.xH)(t2)) {
      return `Event \`${(function(t3) {
        try {
          const e3 = Object.getPrototypeOf(t3);
          return e3 ? e3.constructor.name : void 0;
        } catch (t4) {
        }
      })(t2)}\` (type=${t2.type}) captured as ${r2}`;
    }
    return `Object captured as ${r2} with keys: ${n2}`;
  }
  var ot = n(64251);
  const it = k.O;
  let at = 0;
  function ct() {
    return at > 0;
  }
  function ut(t2, e2 = {}) {
    if (!/* @__PURE__ */ (function(t3) {
      return "function" == typeof t3;
    })(t2)) return t2;
    try {
      const e3 = t2.__sentry_wrapped__;
      if (e3) return "function" == typeof e3 ? e3 : t2;
      if ((0, g.sp)(t2)) return t2;
    } catch (e3) {
      return t2;
    }
    const n2 = function(...n3) {
      try {
        const r2 = n3.map(((t3) => ut(t3, e2)));
        return t2.apply(this, r2);
      } catch (t3) {
        throw at++, setTimeout((() => {
          at--;
        })), (0, h.v4)(((r2) => {
          r2.addEventProcessor(((t4) => (e2.mechanism && ((0, u.gO)(t4, void 0, void 0), (0, u.M6)(t4, e2.mechanism)), t4.extra = { ...t4.extra, arguments: n3 }, t4))), (0, ot.Cp)(t3);
        })), t3;
      }
    };
    try {
      for (const e3 in t2) Object.prototype.hasOwnProperty.call(t2, e3) && (n2[e3] = t2[e3]);
    } catch (t3) {
    }
    (0, g.pO)(n2, t2), (0, g.my)(t2, "__sentry_wrapped__", n2);
    try {
      Object.getOwnPropertyDescriptor(n2, "name").configurable && Object.defineProperty(n2, "name", { get() {
        return t2.name;
      } });
    } catch (t3) {
    }
    return n2;
  }
  function lt(t2, { metadata: e2, tunnel: n2, dsn: r2 }) {
    const s2 = { event_id: t2.event_id, sent_at: (/* @__PURE__ */ new Date()).toISOString(), ...e2 && e2.sdk && { sdk: { name: e2.sdk.name, version: e2.sdk.version } }, ...!!n2 && !!r2 && { dsn: (0, N.SB)(r2) } }, o2 = /* @__PURE__ */ (function(t3) {
      return [{ type: "user_report" }, t3];
    })(t2);
    return (0, I.h4)(s2, [o2]);
  }
  class BrowserClient extends BaseClient {
    constructor(t2) {
      const e2 = { parentSpanIsAlwaysRootSpan: true, ...t2 };
      !(function(t3, e3, n2 = [e3], r2 = "npm") {
        const s2 = t3._metadata || {};
        s2.sdk || (s2.sdk = { name: `sentry.javascript.${e3}`, packages: n2.map(((t4) => ({ name: `${r2}:@sentry/${t4}`, version: "8.48.0" }))), version: "8.48.0" }), t3._metadata = s2;
      })(e2, "browser", ["browser"], it.SENTRY_SDK_SOURCE || "npm"), super(e2), e2.sendClientReports && it.document && it.document.addEventListener("visibilitychange", (() => {
        "hidden" === it.document.visibilityState && this._flushOutcomes();
      }));
    }
    eventFromException(t2, e2) {
      return (function(t3, e3, n2, r2) {
        const s2 = nt(t3, e3, n2 && n2.syntheticException || void 0, r2);
        return (0, u.M6)(s2), s2.level = "error", n2 && n2.event_id && (s2.event_id = n2.event_id), (0, L.XW)(s2);
      })(this._options.stackParser, t2, e2, this._options.attachStacktrace);
    }
    eventFromMessage(t2, e2 = "info", n2) {
      return (function(t3, e3, n3 = "info", r2, s2) {
        const o2 = rt(t3, e3, r2 && r2.syntheticException || void 0, s2);
        return o2.level = n3, r2 && r2.event_id && (o2.event_id = r2.event_id), (0, L.XW)(o2);
      })(this._options.stackParser, t2, e2, n2, this._options.attachStacktrace);
    }
    captureUserFeedback(t2) {
      if (!this._isEnabled()) return void (J && s.vF.warn("SDK not enabled, will not capture user feedback."));
      const e2 = lt(t2, { metadata: this.getSdkMetadata(), dsn: this.getDsn(), tunnel: this.getOptions().tunnel });
      this.sendEnvelope(e2);
    }
    _prepareEvent(t2, e2, n2) {
      return t2.platform = t2.platform || "javascript", super._prepareEvent(t2, e2, n2);
    }
  }
  const pt = {}, dt = {};
  function ft(t2, e2) {
    pt[t2] = pt[t2] || [], pt[t2].push(e2);
  }
  function ht(t2, e2) {
    if (!dt[t2]) {
      dt[t2] = true;
      try {
        e2();
      } catch (e3) {
        w.T && s.vF.error(`Error while instrumenting ${t2}`, e3);
      }
    }
  }
  function gt(t2, e2) {
    const n2 = t2 && pt[t2];
    if (n2) for (const r2 of n2) try {
      r2(e2);
    } catch (e3) {
      w.T && s.vF.error(`Error while triggering instrumentation handler.
Type: ${t2}
Name: ${(0, y.qQ)(r2)}
Error:`, e3);
    }
  }
  const mt = k.O;
  let _t, vt, yt;
  function bt() {
    if (!mt.document) return;
    const t2 = gt.bind(null, "dom"), e2 = Et(t2, true);
    mt.document.addEventListener("click", e2, false), mt.document.addEventListener("keypress", e2, false), ["EventTarget", "Node"].forEach(((e3) => {
      const n2 = mt[e3], r2 = n2 && n2.prototype;
      r2 && r2.hasOwnProperty && r2.hasOwnProperty("addEventListener") && ((0, g.GS)(r2, "addEventListener", (function(e4) {
        return function(n3, r3, s2) {
          if ("click" === n3 || "keypress" == n3) try {
            const r4 = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {}, o2 = r4[n3] = r4[n3] || { refCount: 0 };
            if (!o2.handler) {
              const r5 = Et(t2);
              o2.handler = r5, e4.call(this, n3, r5, s2);
            }
            o2.refCount++;
          } catch (t3) {
          }
          return e4.call(this, n3, r3, s2);
        };
      })), (0, g.GS)(r2, "removeEventListener", (function(t3) {
        return function(e4, n3, r3) {
          if ("click" === e4 || "keypress" == e4) try {
            const n4 = this.__sentry_instrumentation_handlers__ || {}, s2 = n4[e4];
            s2 && (s2.refCount--, s2.refCount <= 0 && (t3.call(this, e4, s2.handler, r3), s2.handler = void 0, delete n4[e4]), 0 === Object.keys(n4).length && delete this.__sentry_instrumentation_handlers__);
          } catch (t4) {
          }
          return t3.call(this, e4, n3, r3);
        };
      })));
    }));
  }
  function Et(t2, e2 = false) {
    return (n2) => {
      if (!n2 || n2._sentryCaptured) return;
      const r2 = (function(t3) {
        try {
          return t3.target;
        } catch (t4) {
          return null;
        }
      })(n2);
      if ((function(t3, e3) {
        return "keypress" === t3 && (!e3 || !e3.tagName || "INPUT" !== e3.tagName && "TEXTAREA" !== e3.tagName && !e3.isContentEditable);
      })(n2.type, r2)) return;
      (0, g.my)(n2, "_sentryCaptured", true), r2 && !r2._sentryId && (0, g.my)(r2, "_sentryId", (0, u.eJ)());
      const s2 = "keypress" === n2.type ? "input" : n2.type;
      if (!(function(t3) {
        if (t3.type !== vt) return false;
        try {
          if (!t3.target || t3.target._sentryId !== yt) return false;
        } catch (t4) {
        }
        return true;
      })(n2)) {
        t2({ event: n2, name: s2, global: e2 }), vt = n2.type, yt = r2 ? r2._sentryId : void 0;
      }
      clearTimeout(_t), _t = mt.setTimeout((() => {
        yt = void 0, vt = void 0;
      }), 1e3);
    };
  }
  const St = "__sentry_xhr_v3__";
  function xt() {
    if (!mt.XMLHttpRequest) return;
    const t2 = XMLHttpRequest.prototype;
    t2.open = new Proxy(t2.open, { apply(t3, e2, n2) {
      const r2 = new Error(), s2 = 1e3 * (0, A.zf)(), o2 = (0, U.Kg)(n2[0]) ? n2[0].toUpperCase() : void 0, i2 = (function(t4) {
        if ((0, U.Kg)(t4)) return t4;
        try {
          return t4.toString();
        } catch (t5) {
        }
        return;
      })(n2[1]);
      if (!o2 || !i2) return t3.apply(e2, n2);
      e2[St] = { method: o2, url: i2, request_headers: {} }, "POST" === o2 && i2.match(/sentry_key/) && (e2.__sentry_own_request__ = true);
      const a2 = () => {
        const t4 = e2[St];
        if (t4 && 4 === e2.readyState) {
          try {
            t4.status_code = e2.status;
          } catch (t5) {
          }
          gt("xhr", { endTimestamp: 1e3 * (0, A.zf)(), startTimestamp: s2, xhr: e2, virtualError: r2 });
        }
      };
      return "onreadystatechange" in e2 && "function" == typeof e2.onreadystatechange ? e2.onreadystatechange = new Proxy(e2.onreadystatechange, { apply(t4, e3, n3) {
        return a2(), t4.apply(e3, n3);
      } }) : e2.addEventListener("readystatechange", a2), e2.setRequestHeader = new Proxy(e2.setRequestHeader, { apply(t4, e3, n3) {
        const [r3, s3] = n3, o3 = e3[St];
        return o3 && (0, U.Kg)(r3) && (0, U.Kg)(s3) && (o3.request_headers[r3.toLowerCase()] = s3), t4.apply(e3, n3);
      } }), t3.apply(e2, n2);
    } }), t2.send = new Proxy(t2.send, { apply(t3, e2, n2) {
      const r2 = e2[St];
      if (!r2) return t3.apply(e2, n2);
      void 0 !== n2[0] && (r2.body = n2[0]);
      return gt("xhr", { startTimestamp: 1e3 * (0, A.zf)(), xhr: e2 }), t3.apply(e2, n2);
    } });
  }
  const wt = k.O;
  let kt;
  function Ot(t2) {
    const e2 = "history";
    ft(e2, t2), ht(e2, Tt);
  }
  function Tt() {
    if (!(function() {
      const t3 = wt.chrome, e3 = t3 && t3.app && t3.app.runtime, n2 = "history" in wt && !!wt.history.pushState && !!wt.history.replaceState;
      return !e3 && n2;
    })()) return;
    const t2 = mt.onpopstate;
    function e2(t3) {
      return function(...e3) {
        const n2 = e3.length > 2 ? e3[2] : void 0;
        if (n2) {
          const t4 = kt, e4 = String(n2);
          kt = e4;
          gt("history", { from: t4, to: e4 });
        }
        return t3.apply(this, e3);
      };
    }
    mt.onpopstate = function(...e3) {
      const n2 = mt.location.href, r2 = kt;
      kt = n2;
      if (gt("history", { from: r2, to: n2 }), t2) try {
        return t2.apply(this, e3);
      } catch (t3) {
      }
    }, (0, g.GS)(mt.history, "pushState", e2), (0, g.GS)(mt.history, "replaceState", e2);
  }
  function $t() {
    "console" in k.O && s.Ow.forEach((function(t2) {
      t2 in k.O.console && (0, g.GS)(k.O.console, t2, (function(e2) {
        return s.Z9[t2] = e2, function(...e3) {
          gt("console", { args: e3, level: t2 });
          const n2 = s.Z9[t2];
          n2 && n2.apply(k.O.console, e3);
        };
      }));
    }));
  }
  function Ct(t2, e2 = false) {
    e2 && !(function() {
      if ("string" == typeof EdgeRuntime) return true;
      if (!T()) return false;
      if ($(O.fetch)) return true;
      let t3 = false;
      const e3 = O.document;
      if (e3 && "function" == typeof e3.createElement) try {
        const n2 = e3.createElement("iframe");
        n2.hidden = true, e3.head.appendChild(n2), n2.contentWindow && n2.contentWindow.fetch && (t3 = $(n2.contentWindow.fetch)), e3.head.removeChild(n2);
      } catch (t4) {
        w.T && s.vF.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", t4);
      }
      return t3;
    })() || (0, g.GS)(k.O, "fetch", (function(e3) {
      return function(...n2) {
        const r2 = new Error(), { method: s2, url: o2 } = (function(t3) {
          if (0 === t3.length) return { method: "GET", url: "" };
          if (2 === t3.length) {
            const [e5, n3] = t3;
            return { url: Dt(e5), method: Pt(n3, "method") ? String(n3.method).toUpperCase() : "GET" };
          }
          const e4 = t3[0];
          return { url: Dt(e4), method: Pt(e4, "method") ? String(e4.method).toUpperCase() : "GET" };
        })(n2), i2 = { args: n2, fetchData: { method: s2, url: o2 }, startTimestamp: 1e3 * (0, A.zf)(), virtualError: r2 };
        return t2 || gt("fetch", { ...i2 }), e3.apply(k.O, n2).then((async (e4) => (t2 ? t2(e4) : gt("fetch", { ...i2, endTimestamp: 1e3 * (0, A.zf)(), response: e4 }), e4)), ((t3) => {
          throw gt("fetch", { ...i2, endTimestamp: 1e3 * (0, A.zf)(), error: t3 }), (0, U.bJ)(t3) && void 0 === t3.stack && (t3.stack = r2.stack, (0, g.my)(t3, "framesToPop", 1)), t3;
        }));
      };
    }));
  }
  function Pt(t2, e2) {
    return !!t2 && "object" == typeof t2 && !!t2[e2];
  }
  function Dt(t2) {
    return "string" == typeof t2 ? t2 : t2 ? Pt(t2, "url") ? t2.url : t2.toString ? t2.toString() : "" : "";
  }
  var Nt = n(6810), It = n(87320);
  function jt(t2) {
    return "warn" === t2 ? "warning" : ["fatal", "error", "warning", "log", "info", "debug"].includes(t2) ? t2 : "log";
  }
  function Rt(t2) {
    return void 0 === t2 ? void 0 : t2 >= 400 && t2 < 500 ? "warning" : t2 >= 500 ? "error" : void 0;
  }
  function At(t2) {
    if (!t2) return {};
    const e2 = t2.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
    if (!e2) return {};
    const n2 = e2[6] || "", r2 = e2[8] || "";
    return { host: e2[4], path: e2[5], protocol: e2[2], search: n2, hash: r2, relative: e2[5] + n2 + r2 };
  }
  const Ft = 1024, Mt = (t2 = {}) => {
    const e2 = { console: true, dom: true, fetch: true, history: true, sentry: true, xhr: true, ...t2 };
    return { name: "Breadcrumbs", setup(t3) {
      var n2;
      e2.console && (function(t4) {
        const e3 = "console";
        ft(e3, t4), ht(e3, $t);
      })(/* @__PURE__ */ (function(t4) {
        return function(e3) {
          if ((0, h.KU)() !== t4) return;
          const n3 = { category: "console", data: { arguments: e3.args, logger: "console" }, level: jt(e3.level), message: (0, l.gt)(e3.args, " ") };
          if ("assert" === e3.level) {
            if (false !== e3.args[0]) return;
            n3.message = `Assertion failed: ${(0, l.gt)(e3.args.slice(1), " ") || "console.assert"}`, n3.data.arguments = e3.args.slice(1);
          }
          (0, Nt.Z)(n3, { input: e3.args, level: e3.level });
        };
      })(t3)), e2.dom && (n2 = /* @__PURE__ */ (function(t4, e3) {
        return function(n3) {
          if ((0, h.KU)() !== t4) return;
          let r2, o2, i2 = "object" == typeof e3 ? e3.serializeAttribute : void 0, a2 = "object" == typeof e3 && "number" == typeof e3.maxStringLength ? e3.maxStringLength : void 0;
          a2 && a2 > Ft && (J && s.vF.warn(`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${a2} was configured. Sentry will use 1024 instead.`), a2 = Ft), "string" == typeof i2 && (i2 = [i2]);
          try {
            const t5 = n3.event, e4 = (function(t6) {
              return !!t6 && !!t6.target;
            })(t5) ? t5.target : t5;
            r2 = (0, It.Hd)(e4, { keyAttrs: i2, maxStringLength: a2 }), o2 = (0, It.xE)(e4);
          } catch (t5) {
            r2 = "<unknown>";
          }
          if (0 === r2.length) return;
          const c2 = { category: `ui.${n3.name}`, message: r2 };
          o2 && (c2.data = { "ui.component_name": o2 }), (0, Nt.Z)(c2, { event: n3.event, name: n3.name, global: n3.global });
        };
      })(t3, e2.dom), ft("dom", n2), ht("dom", bt)), e2.xhr && (function(t4) {
        ft("xhr", t4), ht("xhr", xt);
      })(/* @__PURE__ */ (function(t4) {
        return function(e3) {
          if ((0, h.KU)() !== t4) return;
          const { startTimestamp: n3, endTimestamp: r2 } = e3, s2 = e3.xhr[St];
          if (!n3 || !r2 || !s2) return;
          const { method: o2, url: i2, status_code: a2, body: c2 } = s2, u2 = { method: o2, url: i2, status_code: a2 }, l2 = { xhr: e3.xhr, input: c2, startTimestamp: n3, endTimestamp: r2 }, p2 = Rt(a2);
          (0, Nt.Z)({ category: "xhr", data: u2, type: "http", level: p2 }, l2);
        };
      })(t3)), e2.fetch && (function(t4, e3) {
        const n3 = "fetch";
        ft(n3, t4), ht(n3, (() => Ct(void 0, e3)));
      })(/* @__PURE__ */ (function(t4) {
        return function(e3) {
          if ((0, h.KU)() !== t4) return;
          const { startTimestamp: n3, endTimestamp: r2 } = e3;
          if (r2 && (!e3.fetchData.url.match(/sentry_key/) || "POST" !== e3.fetchData.method)) if (e3.error) {
            const t5 = e3.fetchData, s2 = { data: e3.error, input: e3.args, startTimestamp: n3, endTimestamp: r2 };
            (0, Nt.Z)({ category: "fetch", data: t5, level: "error", type: "http" }, s2);
          } else {
            const t5 = e3.response, s2 = { ...e3.fetchData, status_code: t5 && t5.status }, o2 = { input: e3.args, response: t5, startTimestamp: n3, endTimestamp: r2 }, i2 = Rt(s2.status_code);
            (0, Nt.Z)({ category: "fetch", data: s2, type: "http", level: i2 }, o2);
          }
        };
      })(t3)), e2.history && Ot(/* @__PURE__ */ (function(t4) {
        return function(e3) {
          if ((0, h.KU)() !== t4) return;
          let n3 = e3.from, r2 = e3.to;
          const s2 = At(it.location.href);
          let o2 = n3 ? At(n3) : void 0;
          const i2 = At(r2);
          o2 && o2.path || (o2 = s2), s2.protocol === i2.protocol && s2.host === i2.host && (r2 = i2.relative), s2.protocol === o2.protocol && s2.host === o2.host && (n3 = o2.relative), (0, Nt.Z)({ category: "navigation", data: { from: n3, to: r2 } });
        };
      })(t3)), e2.sentry && t3.on("beforeSendEvent", /* @__PURE__ */ (function(t4) {
        return function(e3) {
          (0, h.KU)() === t4 && (0, Nt.Z)({ category: "sentry." + ("transaction" === e3.type ? "transaction" : "event"), event_id: e3.event_id, level: e3.level, message: (0, u.$X)(e3) }, { event: e3 });
        };
      })(t3));
    } };
  };
  const Ut = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"], Lt = (t2 = {}) => {
    const e2 = { XMLHttpRequest: true, eventTarget: true, requestAnimationFrame: true, setInterval: true, setTimeout: true, ...t2 };
    return { name: "BrowserApiErrors", setupOnce() {
      e2.setTimeout && (0, g.GS)(it, "setTimeout", qt), e2.setInterval && (0, g.GS)(it, "setInterval", qt), e2.requestAnimationFrame && (0, g.GS)(it, "requestAnimationFrame", Ht), e2.XMLHttpRequest && "XMLHttpRequest" in it && (0, g.GS)(XMLHttpRequest.prototype, "send", Bt);
      const t3 = e2.eventTarget;
      if (t3) {
        (Array.isArray(t3) ? t3 : Ut).forEach(Kt);
      }
    } };
  };
  function qt(t2) {
    return function(...e2) {
      const n2 = e2[0];
      return e2[0] = ut(n2, { mechanism: { data: { function: (0, y.qQ)(t2) }, handled: false, type: "instrument" } }), t2.apply(this, e2);
    };
  }
  function Ht(t2) {
    return function(e2) {
      return t2.apply(this, [ut(e2, { mechanism: { data: { function: "requestAnimationFrame", handler: (0, y.qQ)(t2) }, handled: false, type: "instrument" } })]);
    };
  }
  function Bt(t2) {
    return function(...e2) {
      const n2 = this;
      return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(((t3) => {
        t3 in n2 && "function" == typeof n2[t3] && (0, g.GS)(n2, t3, (function(e3) {
          const n3 = { mechanism: { data: { function: t3, handler: (0, y.qQ)(e3) }, handled: false, type: "instrument" } }, r2 = (0, g.sp)(e3);
          return r2 && (n3.mechanism.data.handler = (0, y.qQ)(r2)), ut(e3, n3);
        }));
      })), t2.apply(this, e2);
    };
  }
  function Kt(t2) {
    const e2 = it[t2], n2 = e2 && e2.prototype;
    n2 && n2.hasOwnProperty && n2.hasOwnProperty("addEventListener") && ((0, g.GS)(n2, "addEventListener", (function(e3) {
      return function(n3, r2, s2) {
        try {
          "function" == typeof r2.handleEvent && (r2.handleEvent = ut(r2.handleEvent, { mechanism: { data: { function: "handleEvent", handler: (0, y.qQ)(r2), target: t2 }, handled: false, type: "instrument" } }));
        } catch (t3) {
        }
        return e3.apply(this, [n3, ut(r2, { mechanism: { data: { function: "addEventListener", handler: (0, y.qQ)(r2), target: t2 }, handled: false, type: "instrument" } }), s2]);
      };
    })), (0, g.GS)(n2, "removeEventListener", (function(t3) {
      return function(e3, n3, r2) {
        try {
          const s2 = n3.__sentry_wrapped__;
          s2 && t3.call(this, e3, s2, r2);
        } catch (t4) {
        }
        return t3.call(this, e3, n3, r2);
      };
    })));
  }
  const Gt = () => ({ name: "BrowserSession", setupOnce() {
    void 0 !== it.document ? ((0, ot.J0)({ ignoreDuration: true }), (0, ot.J5)(), Ot((({ from: t2, to: e2 }) => {
      void 0 !== t2 && t2 !== e2 && ((0, ot.J0)({ ignoreDuration: true }), (0, ot.J5)());
    }))) : J && s.vF.warn("Using the `browserSessionIntegration` in non-browser environments is not supported.");
  } });
  let Jt = null;
  function Wt() {
    Jt = k.O.onerror, k.O.onerror = function(t2, e2, n2, r2, s2) {
      return gt("error", { column: r2, error: s2, line: n2, msg: t2, url: e2 }), !!Jt && Jt.apply(this, arguments);
    }, k.O.onerror.__SENTRY_INSTRUMENTED__ = true;
  }
  let Xt = null;
  function zt() {
    Xt = k.O.onunhandledrejection, k.O.onunhandledrejection = function(t2) {
      return gt("unhandledrejection", t2), !Xt || Xt.apply(this, arguments);
    }, k.O.onunhandledrejection.__SENTRY_INSTRUMENTED__ = true;
  }
  const Yt = (t2 = {}) => {
    const e2 = { onerror: true, onunhandledrejection: true, ...t2 };
    return { name: "GlobalHandlers", setupOnce() {
      Error.stackTraceLimit = 50;
    }, setup(t3) {
      e2.onerror && (!(function(t4) {
        !(function(t5) {
          const e3 = "error";
          ft(e3, t5), ht(e3, Wt);
        })(((e3) => {
          const { stackParser: n2, attachStacktrace: r2 } = Vt();
          if ((0, h.KU)() !== t4 || ct()) return;
          const { msg: s2, url: o2, line: i2, column: a2, error: c2 } = e3, u2 = (function(t5, e4, n3, r3) {
            const s3 = t5.exception = t5.exception || {}, o3 = s3.values = s3.values || [], i3 = o3[0] = o3[0] || {}, a3 = i3.stacktrace = i3.stacktrace || {}, c3 = a3.frames = a3.frames || [], u3 = r3, l2 = n3, p2 = (0, U.Kg)(e4) && e4.length > 0 ? e4 : (0, It.$N)();
            0 === c3.length && c3.push({ colno: u3, filename: p2, function: "?", in_app: true, lineno: l2 });
            return t5;
          })(nt(n2, c2 || s2, void 0, r2, false), o2, i2, a2);
          u2.level = "error", (0, ot.r)(u2, { originalException: c2, mechanism: { handled: false, type: "onerror" } });
        }));
      })(t3), Qt("onerror")), e2.onunhandledrejection && (!(function(t4) {
        !(function(t5) {
          const e3 = "unhandledrejection";
          ft(e3, t5), ht(e3, zt);
        })(((e3) => {
          const { stackParser: n2, attachStacktrace: r2 } = Vt();
          if ((0, h.KU)() !== t4 || ct()) return;
          const s2 = (function(t5) {
            if ((0, U.sO)(t5)) return t5;
            try {
              if ("reason" in t5) return t5.reason;
              if ("detail" in t5 && "reason" in t5.detail) return t5.detail.reason;
            } catch (t6) {
            }
            return t5;
          })(e3), o2 = (0, U.sO)(s2) ? { exception: { values: [{ type: "UnhandledRejection", value: `Non-Error promise rejection captured with value: ${String(s2)}` }] } } : nt(n2, s2, void 0, r2, true);
          o2.level = "error", (0, ot.r)(o2, { originalException: s2, mechanism: { handled: false, type: "onunhandledrejection" } });
        }));
      })(t3), Qt("onunhandledrejection"));
    } };
  };
  function Qt(t2) {
    J && s.vF.log(`Global Handler attached: ${t2}`);
  }
  function Vt() {
    const t2 = (0, h.KU)();
    return t2 && t2.getOptions() || { stackParser: () => [], attachStacktrace: false };
  }
  const Zt = () => ({ name: "HttpContext", preprocessEvent(t2) {
    if (!it.navigator && !it.location && !it.document) return;
    const e2 = t2.request && t2.request.url || it.location && it.location.href, { referrer: n2 } = it.document || {}, { userAgent: r2 } = it.navigator || {}, s2 = { ...t2.request && t2.request.headers, ...n2 && { Referer: n2 }, ...r2 && { "User-Agent": r2 } }, o2 = { ...t2.request, ...e2 && { url: e2 }, headers: s2 };
    t2.request = o2;
  } });
  function te(t2, e2, n2 = 250, r2, s2, o2, i2) {
    if (!(o2.exception && o2.exception.values && i2 && (0, U.tH)(i2.originalException, Error))) return;
    const a2 = o2.exception.values.length > 0 ? o2.exception.values[o2.exception.values.length - 1] : void 0;
    var c2, u2;
    a2 && (o2.exception.values = (c2 = ee(t2, e2, s2, i2.originalException, r2, o2.exception.values, a2, 0), u2 = n2, c2.map(((t3) => (t3.value && (t3.value = (0, l.xv)(t3.value, u2)), t3)))));
  }
  function ee(t2, e2, n2, r2, s2, o2, i2, a2) {
    if (o2.length >= n2 + 1) return o2;
    let c2 = [...o2];
    if ((0, U.tH)(r2[s2], Error)) {
      ne(i2, a2);
      const o3 = t2(e2, r2[s2]), u2 = c2.length;
      re(o3, s2, u2, a2), c2 = ee(t2, e2, n2, r2[s2], s2, [o3, ...c2], o3, u2);
    }
    return Array.isArray(r2.errors) && r2.errors.forEach(((r3, o3) => {
      if ((0, U.tH)(r3, Error)) {
        ne(i2, a2);
        const u2 = t2(e2, r3), l2 = c2.length;
        re(u2, `errors[${o3}]`, l2, a2), c2 = ee(t2, e2, n2, r3, s2, [u2, ...c2], u2, l2);
      }
    })), c2;
  }
  function ne(t2, e2) {
    t2.mechanism = t2.mechanism || { type: "generic", handled: true }, t2.mechanism = { ...t2.mechanism, ..."AggregateError" === t2.type && { is_exception_group: true }, exception_id: e2 };
  }
  function re(t2, e2, n2, r2) {
    t2.mechanism = t2.mechanism || { type: "generic", handled: true }, t2.mechanism = { ...t2.mechanism, type: "chained", source: e2, exception_id: n2, parent_id: r2 };
  }
  const se = (t2 = {}) => {
    const e2 = t2.limit || 5, n2 = t2.key || "cause";
    return { name: "LinkedErrors", preprocessEvent(t3, r2, s2) {
      const o2 = s2.getOptions();
      te(X, o2.stackParser, o2.maxValueLength, n2, e2, t3, r2);
    } };
  };
  function oe(t2, e2, n2, r2) {
    const s2 = { filename: t2, function: "<anonymous>" === e2 ? "?" : e2, in_app: true };
    return void 0 !== n2 && (s2.lineno = n2), void 0 !== r2 && (s2.colno = r2), s2;
  }
  const ie = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, ae = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, ce = /\((\S*)(?::(\d+))(?::(\d+))\)/, ue = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, le = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, pe = [[30, (t2) => {
    const e2 = ie.exec(t2);
    if (e2) {
      const [, t3, n3, r2] = e2;
      return oe(t3, "?", +n3, +r2);
    }
    const n2 = ae.exec(t2);
    if (n2) {
      if (n2[2] && 0 === n2[2].indexOf("eval")) {
        const t4 = ce.exec(n2[2]);
        t4 && (n2[2] = t4[1], n2[3] = t4[2], n2[4] = t4[3]);
      }
      const [t3, e3] = fe(n2[1] || "?", n2[2]);
      return oe(e3, t3, n2[3] ? +n2[3] : void 0, n2[4] ? +n2[4] : void 0);
    }
  }], [50, (t2) => {
    const e2 = ue.exec(t2);
    if (e2) {
      if (e2[3] && e2[3].indexOf(" > eval") > -1) {
        const t4 = le.exec(e2[3]);
        t4 && (e2[1] = e2[1] || "eval", e2[3] = t4[1], e2[4] = t4[2], e2[5] = "");
      }
      let t3 = e2[3], n2 = e2[1] || "?";
      return [n2, t3] = fe(n2, t3), oe(t3, n2, e2[4] ? +e2[4] : void 0, e2[5] ? +e2[5] : void 0);
    }
  }]], de = (0, y.gd)(...pe), fe = (t2, e2) => {
    const n2 = -1 !== t2.indexOf("safari-extension"), r2 = -1 !== t2.indexOf("safari-web-extension");
    return n2 || r2 ? [-1 !== t2.indexOf("@") ? t2.split("@")[0] : "?", n2 ? `safari-extension:${e2}` : `safari-web-extension:${e2}`] : [t2, e2];
  }, he = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__, ge = {};
  function me(t2) {
    const e2 = ge[t2];
    if (e2) return e2;
    let n2 = mt[t2];
    if ($(n2)) return ge[t2] = n2.bind(mt);
    const r2 = mt.document;
    if (r2 && "function" == typeof r2.createElement) try {
      const e3 = r2.createElement("iframe");
      e3.hidden = true, r2.head.appendChild(e3);
      const s2 = e3.contentWindow;
      s2 && s2[t2] && (n2 = s2[t2]), r2.head.removeChild(e3);
    } catch (e3) {
      he && s.vF.warn(`Could not create sandbox iframe for ${t2} check, bailing to window.${t2}: `, e3);
    }
    return n2 ? ge[t2] = n2.bind(mt) : n2;
  }
  function _e(t2) {
    ge[t2] = void 0;
  }
  var ve = n(95334);
  function ye(t2, e2 = me("fetch")) {
    let n2 = 0, r2 = 0;
    return (0, ve.o)(t2, (function(s2) {
      const o2 = s2.body.length;
      n2 += o2, r2++;
      const i2 = { body: s2.body, method: "POST", referrerPolicy: "origin", headers: t2.headers, keepalive: n2 <= 6e4 && r2 < 15, ...t2.fetchOptions };
      if (!e2) return _e("fetch"), (0, L.xg)("No fetch implementation available");
      try {
        return e2(t2.url, i2).then(((t3) => (n2 -= o2, r2--, { statusCode: t3.status, headers: { "x-sentry-rate-limits": t3.headers.get("X-Sentry-Rate-Limits"), "retry-after": t3.headers.get("Retry-After") } })));
      } catch (t3) {
        return _e("fetch"), n2 -= o2, r2--, (0, L.xg)(t3);
      }
    }));
  }
  function be(t2) {
    const e2 = [d(), v(), Lt(), Mt(), Yt(), se(), b(), Zt()];
    return false !== t2.autoSessionTracking && e2.push(Gt()), e2;
  }
  function Ee(t2 = {}) {
    const e2 = (function(t3 = {}) {
      const e3 = { defaultIntegrations: be(t3), release: "string" == typeof __SENTRY_RELEASE__ ? __SENTRY_RELEASE__ : it.SENTRY_RELEASE && it.SENTRY_RELEASE.id ? it.SENTRY_RELEASE.id : void 0, autoSessionTracking: true, sendClientReports: true };
      return null == t3.defaultIntegrations && delete t3.defaultIntegrations, { ...e3, ...t3 };
    })(t2);
    if (!e2.skipBrowserExtensionCheck && (function() {
      const t3 = void 0 !== it.window && it;
      if (!t3) return false;
      const e3 = t3[t3.chrome ? "chrome" : "browser"], n3 = e3 && e3.runtime && e3.runtime.id, r2 = it.location && it.location.href || "", s2 = !!n3 && it === it.top && ["chrome-extension:", "moz-extension:", "ms-browser-extension:", "safari-web-extension:"].some(((t4) => r2.startsWith(`${t4}//`))), o2 = void 0 !== t3.nw;
      return !!n3 && !s2 && !o2;
    })()) return void (0, s.pq)((() => {
      console.error("[Sentry] You cannot run Sentry this way in a browser extension, check: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/");
    }));
    J && (T() || s.vF.warn("No Fetch API detected. The Sentry SDK requires a Fetch API compatible environment to send events. Please add a Fetch API polyfill."));
    const n2 = { ...e2, stackParser: (0, y.vk)(e2.stackParser || de), integrations: i(e2), transport: e2.transport || ye };
    return C(BrowserClient, n2);
  }
}, 6810(t, e, n) {
  n.d(e, { Z: () => a });
  var r = n(41186), s = n(5602), o = n(90519);
  const i = 100;
  function a(t2, e2) {
    const n2 = (0, r.KU)(), a2 = (0, r.rm)();
    if (!n2) return;
    const { beforeBreadcrumb: c = null, maxBreadcrumbs: u = i } = n2.getOptions();
    if (u <= 0) return;
    const l = { timestamp: (0, o.lu)(), ...t2 }, p = c ? (0, s.pq)((() => c(l, e2))) : l;
    null !== p && (n2.emit && n2.emit("beforeAddBreadcrumb", p, e2), a2.addBreadcrumb(p, u));
  }
}, 7313(t, e, n) {
  n.d(e, ["U", 0, "production"]);
}, 41186(t, e, n) {
  n.d(e, { KU: () => v, o5: () => h, m6: () => m, rm: () => g, vn: () => y, v4: () => _ });
  var r = n(92575);
  function s() {
    return o(r.O), r.O;
  }
  function o(t2) {
    const e2 = t2.__SENTRY__ = t2.__SENTRY__ || {};
    return e2.version = e2.version || "8.48.0", e2["8.48.0"] = e2["8.48.0"] || {};
  }
  var i = n(19841);
  var a = n(30690);
  class AsyncContextStack {
    constructor(t2, e2) {
      let n2, r2;
      n2 = t2 || new i.H(), r2 = e2 || new i.H(), this._stack = [{ scope: n2 }], this._isolationScope = r2;
    }
    withScope(t2) {
      const e2 = this._pushScope();
      let n2;
      try {
        n2 = t2(e2);
      } catch (t3) {
        throw this._popScope(), t3;
      }
      return (0, a.Qg)(n2) ? n2.then(((t3) => (this._popScope(), t3)), ((t3) => {
        throw this._popScope(), t3;
      })) : (this._popScope(), n2);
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
      const t2 = this.getScope().clone();
      return this._stack.push({ client: this.getClient(), scope: t2 }), t2;
    }
    _popScope() {
      return !(this._stack.length <= 1) && !!this._stack.pop();
    }
  }
  function c() {
    const t2 = o(s());
    return t2.stack = t2.stack || new AsyncContextStack((0, r.B)("defaultCurrentScope", (() => new i.H())), (0, r.B)("defaultIsolationScope", (() => new i.H())));
  }
  function u(t2) {
    return c().withScope(t2);
  }
  function l(t2, e2) {
    const n2 = c();
    return n2.withScope((() => (n2.getStackTop().scope = t2, e2(t2))));
  }
  function p(t2) {
    return c().withScope((() => t2(c().getIsolationScope())));
  }
  function d(t2) {
    const e2 = o(t2);
    return e2.acs ? e2.acs : { withIsolationScope: p, withScope: u, withSetScope: l, withSetIsolationScope: (t3, e3) => p(e3), getCurrentScope: () => c().getScope(), getIsolationScope: () => c().getIsolationScope() };
  }
  var f = n(40873);
  function h() {
    return d(s()).getCurrentScope();
  }
  function g() {
    return d(s()).getIsolationScope();
  }
  function m() {
    return (0, r.B)("globalScope", (() => new i.H()));
  }
  function _(...t2) {
    const e2 = d(s());
    if (2 === t2.length) {
      const [n2, r2] = t2;
      return n2 ? e2.withSetScope(n2, r2) : e2.withScope(r2);
    }
    return e2.withScope(t2[0]);
  }
  function v() {
    return h().getClient();
  }
  function y(t2) {
    const e2 = t2.getPropagationContext(), { traceId: n2, spanId: r2, parentSpanId: s2 } = e2;
    return (0, f.Ce)({ trace_id: n2, span_id: r2, parent_span_id: s2 });
  }
}, 26674(t, e, n) {
  const r = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
  n.d(e, ["T", 0, r]);
}, 64251(t, e, n) {
  n.d(e, { Cp: () => c, J0: () => d, J5: () => g, SA: () => p, r: () => l, wd: () => u });
  var r = n(7313), s = n(41186), o = n(59328), i = n(92575), a = n(45333);
  function c(t2, e2) {
    return (0, s.o5)().captureException(t2, (0, a.li)(e2));
  }
  function u(t2, e2) {
    const n2 = "string" == typeof e2 ? e2 : void 0, r2 = "string" != typeof e2 ? { captureContext: e2 } : void 0;
    return (0, s.o5)().captureMessage(t2, n2, r2);
  }
  function l(t2, e2) {
    return (0, s.o5)().captureEvent(t2, e2);
  }
  function p(t2) {
    (0, s.rm)().addEventProcessor(t2);
  }
  function d(t2) {
    const e2 = (0, s.KU)(), n2 = (0, s.rm)(), a2 = (0, s.o5)(), { release: c2, environment: u2 = r.U } = e2 && e2.getOptions() || {}, { userAgent: l2 } = i.O.navigator || {}, p2 = (0, o.fj)({ release: c2, environment: u2, user: a2.getUser() || n2.getUser(), ...l2 && { userAgent: l2 }, ...t2 }), d2 = n2.getSession();
    return d2 && "ok" === d2.status && (0, o.qO)(d2, { status: "exited" }), f(), n2.setSession(p2), a2.setSession(p2), p2;
  }
  function f() {
    const t2 = (0, s.rm)(), e2 = (0, s.o5)(), n2 = e2.getSession() || t2.getSession();
    n2 && (0, o.Vu)(n2), h(), t2.setSession(), e2.setSession();
  }
  function h() {
    const t2 = (0, s.rm)(), e2 = (0, s.o5)(), n2 = (0, s.KU)(), r2 = e2.getSession() || t2.getSession();
    r2 && n2 && n2.captureSession(r2);
  }
  function g(t2 = false) {
    t2 ? f() : h();
  }
}, 19841(t, e, n) {
  n.d(e, { H: () => h });
  var r = n(59328), s = n(30690), o = n(5602), i = n(44910), a = n(30243), c = n(90519), u = n(45734), l = n(40873);
  const p = "_sentrySpan";
  function d(t2, e2) {
    e2 ? (0, l.my)(t2, p, e2) : delete t2[p];
  }
  function f(t2) {
    return t2[p];
  }
  class ScopeClass {
    constructor() {
      this._notifyingListeners = false, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = { traceId: (0, a.el)(), spanId: (0, a.ZF)() };
    }
    clone() {
      const t2 = new ScopeClass();
      return t2._breadcrumbs = [...this._breadcrumbs], t2._tags = { ...this._tags }, t2._extra = { ...this._extra }, t2._contexts = { ...this._contexts }, this._contexts.flags && (t2._contexts.flags = { values: [...this._contexts.flags.values] }), t2._user = this._user, t2._level = this._level, t2._session = this._session, t2._transactionName = this._transactionName, t2._fingerprint = this._fingerprint, t2._eventProcessors = [...this._eventProcessors], t2._requestSession = this._requestSession, t2._attachments = [...this._attachments], t2._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }, t2._propagationContext = { ...this._propagationContext }, t2._client = this._client, t2._lastEventId = this._lastEventId, d(t2, f(this)), t2;
    }
    setClient(t2) {
      this._client = t2;
    }
    setLastEventId(t2) {
      this._lastEventId = t2;
    }
    getClient() {
      return this._client;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addScopeListener(t2) {
      this._scopeListeners.push(t2);
    }
    addEventProcessor(t2) {
      return this._eventProcessors.push(t2), this;
    }
    setUser(t2) {
      return this._user = t2 || { email: void 0, id: void 0, ip_address: void 0, username: void 0 }, this._session && (0, r.qO)(this._session, { user: t2 }), this._notifyScopeListeners(), this;
    }
    getUser() {
      return this._user;
    }
    getRequestSession() {
      return this._requestSession;
    }
    setRequestSession(t2) {
      return this._requestSession = t2, this;
    }
    setTags(t2) {
      return this._tags = { ...this._tags, ...t2 }, this._notifyScopeListeners(), this;
    }
    setTag(t2, e2) {
      return this._tags = { ...this._tags, [t2]: e2 }, this._notifyScopeListeners(), this;
    }
    setExtras(t2) {
      return this._extra = { ...this._extra, ...t2 }, this._notifyScopeListeners(), this;
    }
    setExtra(t2, e2) {
      return this._extra = { ...this._extra, [t2]: e2 }, this._notifyScopeListeners(), this;
    }
    setFingerprint(t2) {
      return this._fingerprint = t2, this._notifyScopeListeners(), this;
    }
    setLevel(t2) {
      return this._level = t2, this._notifyScopeListeners(), this;
    }
    setTransactionName(t2) {
      return this._transactionName = t2, this._notifyScopeListeners(), this;
    }
    setContext(t2, e2) {
      return null === e2 ? delete this._contexts[t2] : this._contexts[t2] = e2, this._notifyScopeListeners(), this;
    }
    setSession(t2) {
      return t2 ? this._session = t2 : delete this._session, this._notifyScopeListeners(), this;
    }
    getSession() {
      return this._session;
    }
    update(t2) {
      if (!t2) return this;
      const e2 = "function" == typeof t2 ? t2(this) : t2, [n2, r2] = e2 instanceof h ? [e2.getScopeData(), e2.getRequestSession()] : (0, s.Qd)(e2) ? [t2, t2.requestSession] : [], { tags: o2, extra: i2, user: a2, contexts: c2, level: u2, fingerprint: l2 = [], propagationContext: p2 } = n2 || {};
      return this._tags = { ...this._tags, ...o2 }, this._extra = { ...this._extra, ...i2 }, this._contexts = { ...this._contexts, ...c2 }, a2 && Object.keys(a2).length && (this._user = a2), u2 && (this._level = u2), l2.length && (this._fingerprint = l2), p2 && (this._propagationContext = p2), r2 && (this._requestSession = r2), this;
    }
    clear() {
      return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._requestSession = void 0, this._session = void 0, d(this, void 0), this._attachments = [], this.setPropagationContext({ traceId: (0, a.el)() }), this._notifyScopeListeners(), this;
    }
    addBreadcrumb(t2, e2) {
      const n2 = "number" == typeof e2 ? e2 : 100;
      if (n2 <= 0) return this;
      const r2 = { timestamp: (0, c.lu)(), ...t2 }, s2 = this._breadcrumbs;
      return s2.push(r2), this._breadcrumbs = s2.length > n2 ? s2.slice(-n2) : s2, this._notifyScopeListeners(), this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      return this._breadcrumbs = [], this._notifyScopeListeners(), this;
    }
    addAttachment(t2) {
      return this._attachments.push(t2), this;
    }
    clearAttachments() {
      return this._attachments = [], this;
    }
    getScopeData() {
      return { breadcrumbs: this._breadcrumbs, attachments: this._attachments, contexts: this._contexts, tags: this._tags, extra: this._extra, user: this._user, level: this._level, fingerprint: this._fingerprint || [], eventProcessors: this._eventProcessors, propagationContext: this._propagationContext, sdkProcessingMetadata: this._sdkProcessingMetadata, transactionName: this._transactionName, span: f(this) };
    }
    setSDKProcessingMetadata(t2) {
      return this._sdkProcessingMetadata = (0, u.h)(this._sdkProcessingMetadata, t2, 2), this;
    }
    setPropagationContext(t2) {
      return this._propagationContext = { spanId: (0, a.ZF)(), ...t2 }, this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(t2, e2) {
      const n2 = e2 && e2.event_id ? e2.event_id : (0, i.eJ)();
      if (!this._client) return o.vF.warn("No client configured on scope - will not capture exception!"), n2;
      const r2 = new Error("Sentry syntheticException");
      return this._client.captureException(t2, { originalException: t2, syntheticException: r2, ...e2, event_id: n2 }, this), n2;
    }
    captureMessage(t2, e2, n2) {
      const r2 = n2 && n2.event_id ? n2.event_id : (0, i.eJ)();
      if (!this._client) return o.vF.warn("No client configured on scope - will not capture message!"), r2;
      const s2 = new Error(t2);
      return this._client.captureMessage(t2, e2, { originalException: t2, syntheticException: s2, ...n2, event_id: r2 }, this), r2;
    }
    captureEvent(t2, e2) {
      const n2 = e2 && e2.event_id ? e2.event_id : (0, i.eJ)();
      return this._client ? (this._client.captureEvent(t2, { ...e2, event_id: n2 }, this), n2) : (o.vF.warn("No client configured on scope - will not capture event!"), n2);
    }
    _notifyScopeListeners() {
      this._notifyingListeners || (this._notifyingListeners = true, this._scopeListeners.forEach(((t2) => {
        t2(this);
      })), this._notifyingListeners = false);
    }
  }
  const h = ScopeClass;
}, 74611(t, e, n) {
  n.d(e, ["JD", 0, "sentry.origin", "i_", 0, "sentry.source", "sy", 0, "sentry.sample_rate", "uT", 0, "sentry.op"]);
}, 59328(t, e, n) {
  n.d(e, { Vu: () => c, fj: () => i, qO: () => a });
  var r = n(40873), s = n(90519), o = n(44910);
  function i(t2) {
    const e2 = (0, s.zf)(), n2 = { sid: (0, o.eJ)(), init: true, timestamp: e2, started: e2, duration: 0, status: "ok", errors: 0, ignoreDuration: false, toJSON: () => (function(t3) {
      return (0, r.Ce)({ sid: `${t3.sid}`, init: t3.init, started: new Date(1e3 * t3.started).toISOString(), timestamp: new Date(1e3 * t3.timestamp).toISOString(), status: t3.status, errors: t3.errors, did: "number" == typeof t3.did || "string" == typeof t3.did ? `${t3.did}` : void 0, duration: t3.duration, abnormal_mechanism: t3.abnormal_mechanism, attrs: { release: t3.release, environment: t3.environment, ip_address: t3.ipAddress, user_agent: t3.userAgent } });
    })(n2) };
    return t2 && a(n2, t2), n2;
  }
  function a(t2, e2 = {}) {
    if (e2.user && (!t2.ipAddress && e2.user.ip_address && (t2.ipAddress = e2.user.ip_address), t2.did || e2.did || (t2.did = e2.user.id || e2.user.email || e2.user.username)), t2.timestamp = e2.timestamp || (0, s.zf)(), e2.abnormal_mechanism && (t2.abnormal_mechanism = e2.abnormal_mechanism), e2.ignoreDuration && (t2.ignoreDuration = e2.ignoreDuration), e2.sid && (t2.sid = 32 === e2.sid.length ? e2.sid : (0, o.eJ)()), void 0 !== e2.init && (t2.init = e2.init), !t2.did && e2.did && (t2.did = `${e2.did}`), "number" == typeof e2.started && (t2.started = e2.started), t2.ignoreDuration) t2.duration = void 0;
    else if ("number" == typeof e2.duration) t2.duration = e2.duration;
    else {
      const e3 = t2.timestamp - t2.started;
      t2.duration = e3 >= 0 ? e3 : 0;
    }
    e2.release && (t2.release = e2.release), e2.environment && (t2.environment = e2.environment), !t2.ipAddress && e2.ipAddress && (t2.ipAddress = e2.ipAddress), !t2.userAgent && e2.userAgent && (t2.userAgent = e2.userAgent), "number" == typeof e2.errors && (t2.errors = e2.errors), e2.status && (t2.status = e2.status);
  }
  function c(t2, e2) {
    let n2 = {};
    e2 ? n2 = { status: e2 } : "ok" === t2.status && (n2 = { status: "exited" }), a(t2, n2);
  }
}, 46932(t, e, n) {
  n.d(e, { ao: () => h, k1: () => g });
  var r = n(7313), s = n(41186), o = n(74611), i = n(30690);
  const a = /^sentry-/;
  function c(t2) {
    const e2 = (function(t3) {
      if (!t3 || !(0, i.Kg)(t3) && !Array.isArray(t3)) return;
      if (Array.isArray(t3)) return t3.reduce(((t4, e3) => {
        const n3 = u(e3);
        return Object.entries(n3).forEach((([e4, n4]) => {
          t4[e4] = n4;
        })), t4;
      }), {});
      return u(t3);
    })(t2);
    if (!e2) return;
    const n2 = Object.entries(e2).reduce(((t3, [e3, n3]) => {
      if (e3.match(a)) {
        t3[e3.slice(7)] = n3;
      }
      return t3;
    }), {});
    return Object.keys(n2).length > 0 ? n2 : void 0;
  }
  function u(t2) {
    return t2.split(",").map(((t3) => t3.split("=").map(((t4) => decodeURIComponent(t4.trim()))))).reduce(((t3, [e2, n2]) => (e2 && n2 && (t3[e2] = n2), t3)), {});
  }
  var l = n(40873);
  var p = n(21544);
  const d = "_frozenDsc";
  function f(t2, e2) {
    const n2 = e2.getOptions(), { publicKey: s2 } = e2.getDsn() || {}, o2 = (0, l.Ce)({ environment: n2.environment || r.U, release: n2.release, public_key: s2, trace_id: t2 });
    return e2.emit("createDsc", o2), o2;
  }
  function h(t2, e2) {
    const n2 = e2.getPropagationContext();
    return n2.dsc || f(n2.traceId, t2);
  }
  function g(t2) {
    const e2 = (0, s.KU)();
    if (!e2) return {};
    const n2 = (0, p.zU)(t2), r2 = n2[d];
    if (r2) return r2;
    const i2 = n2.spanContext().traceState, a2 = i2 && i2.get("sentry.dsc"), u2 = a2 && c(a2);
    if (u2) return u2;
    const l2 = f(t2.spanContext().traceId, e2), h2 = (0, p.et)(n2), g2 = h2.data || {}, m = g2[o.sy];
    null != m && (l2.sample_rate = `${m}`);
    const _ = g2[o.i_], v = h2.description;
    return "url" !== _ && v && (l2.transaction = v), (function(t3) {
      if ("boolean" == typeof __SENTRY_TRACING__ && !__SENTRY_TRACING__) return false;
      const e3 = (0, s.KU)(), n3 = t3 || e3 && e3.getOptions();
      return !!n3 && (n3.enableTracing || "tracesSampleRate" in n3 || "tracesSampler" in n3);
    })() && (l2.sampled = String((0, p.pK)(n2))), e2.emit("createDsc", l2, n2), l2;
  }
}, 95334(t, e, n) {
  n.d(e, { o: () => l });
  var r = n(26674), s = n(87202), o = n(11062), i = n(5602), a = n(20572);
  function c(t2) {
    const e2 = [];
    function n2(t3) {
      return e2.splice(e2.indexOf(t3), 1)[0] || Promise.resolve(void 0);
    }
    return { $: e2, add: function(r2) {
      if (!(void 0 === t2 || e2.length < t2)) return (0, a.xg)(new o.U("Not adding Promise because buffer limit was reached."));
      const s2 = r2();
      return -1 === e2.indexOf(s2) && e2.push(s2), s2.then((() => n2(s2))).then(null, (() => n2(s2).then(null, (() => {
      })))), s2;
    }, drain: function(t3) {
      return new a.T2(((n3, r2) => {
        let s2 = e2.length;
        if (!s2) return n3(true);
        const o2 = setTimeout((() => {
          t3 && t3 > 0 && n3(false);
        }), t3);
        e2.forEach(((t4) => {
          (0, a.XW)(t4).then((() => {
            --s2 || (clearTimeout(o2), n3(true));
          }), r2);
        }));
      }));
    } };
  }
  function u(t2, { statusCode: e2, headers: n2 }, r2 = Date.now()) {
    const s2 = { ...t2 }, o2 = n2 && n2["x-sentry-rate-limits"], i2 = n2 && n2["retry-after"];
    if (o2) for (const t3 of o2.trim().split(",")) {
      const [e3, n3, , , o3] = t3.split(":", 5), i3 = parseInt(e3, 10), a2 = 1e3 * (isNaN(i3) ? 60 : i3);
      if (n3) for (const t4 of n3.split(";")) "metric_bucket" === t4 && o3 && !o3.split(";").includes("custom") || (s2[t4] = r2 + a2);
      else s2.all = r2 + a2;
    }
    else i2 ? s2.all = r2 + (function(t3, e3 = Date.now()) {
      const n3 = parseInt(`${t3}`, 10);
      if (!isNaN(n3)) return 1e3 * n3;
      const r3 = Date.parse(`${t3}`);
      return isNaN(r3) ? 6e4 : r3 - e3;
    })(i2, r2) : 429 === e2 && (s2.all = r2 + 6e4);
    return s2;
  }
  function l(t2, e2, n2 = c(t2.bufferSize || 64)) {
    let l2 = {};
    return { send: function(c2) {
      const d = [];
      if ((0, s.yH)(c2, ((e3, n3) => {
        const r2 = (0, s.zk)(n3);
        if ((function(t3, e4, n4 = Date.now()) {
          return (function(t4, e5) {
            return t4[e5] || t4.all || 0;
          })(t3, e4) > n4;
        })(l2, r2)) {
          const s2 = p(e3, n3);
          t2.recordDroppedEvent("ratelimit_backoff", r2, s2);
        } else d.push(e3);
      })), 0 === d.length) return (0, a.XW)({});
      const f = (0, s.h4)(c2[0], d), h = (e3) => {
        (0, s.yH)(f, ((n3, r2) => {
          const o2 = p(n3, r2);
          t2.recordDroppedEvent(e3, (0, s.zk)(r2), o2);
        }));
      };
      return n2.add((() => e2({ body: (0, s.bN)(f) }).then(((t3) => (void 0 !== t3.statusCode && (t3.statusCode < 200 || t3.statusCode >= 300) && r.T && i.vF.warn(`Sentry responded with status code ${t3.statusCode} to sent event.`), l2 = u(l2, t3), t3)), ((t3) => {
        throw h("network_error"), t3;
      })))).then(((t3) => t3), ((t3) => {
        if (t3 instanceof o.U) return r.T && i.vF.error("Skipped sending event because buffer is full."), h("queue_overflow"), (0, a.XW)({});
        throw t3;
      }));
    }, flush: (t3) => n2.drain(t3) };
  }
  function p(t2, e2) {
    if ("event" === e2 || "transaction" === e2) return Array.isArray(t2) ? t2[1] : void 0;
  }
}, 87320(t, e, n) {
  n.d(e, { $N: () => a, Hd: () => o, xE: () => c });
  var r = n(30690);
  const s = n(92575).O;
  function o(t2, e2 = {}) {
    if (!t2) return "<unknown>";
    try {
      let n2 = t2;
      const r2 = 5, s2 = [];
      let o2 = 0, a2 = 0;
      const c2 = " > ", u = c2.length;
      let l;
      const p = Array.isArray(e2) ? e2 : e2.keyAttrs, d = !Array.isArray(e2) && e2.maxStringLength || 80;
      for (; n2 && o2++ < r2 && (l = i(n2, p), !("html" === l || o2 > 1 && a2 + s2.length * u + l.length >= d)); ) s2.push(l), a2 += l.length, n2 = n2.parentNode;
      return s2.reverse().join(c2);
    } catch (t3) {
      return "<unknown>";
    }
  }
  function i(t2, e2) {
    const n2 = t2, o2 = [];
    if (!n2 || !n2.tagName) return "";
    if (s.HTMLElement && n2 instanceof HTMLElement && n2.dataset) {
      if (n2.dataset.sentryComponent) return n2.dataset.sentryComponent;
      if (n2.dataset.sentryElement) return n2.dataset.sentryElement;
    }
    o2.push(n2.tagName.toLowerCase());
    const i2 = e2 && e2.length ? e2.filter(((t3) => n2.getAttribute(t3))).map(((t3) => [t3, n2.getAttribute(t3)])) : null;
    if (i2 && i2.length) i2.forEach(((t3) => {
      o2.push(`[${t3[0]}="${t3[1]}"]`);
    }));
    else {
      n2.id && o2.push(`#${n2.id}`);
      const t3 = n2.className;
      if (t3 && (0, r.Kg)(t3)) {
        const e3 = t3.split(/\s+/);
        for (const t4 of e3) o2.push(`.${t4}`);
      }
    }
    const a2 = ["aria-label", "type", "name", "title", "alt"];
    for (const t3 of a2) {
      const e3 = n2.getAttribute(t3);
      e3 && o2.push(`[${t3}="${e3}"]`);
    }
    return o2.join("");
  }
  function a() {
    try {
      return s.document.location.href;
    } catch (t2) {
      return "";
    }
  }
  function c(t2) {
    if (!s.HTMLElement) return null;
    let e2 = t2;
    for (let t3 = 0; t3 < 5; t3++) {
      if (!e2) return null;
      if (e2 instanceof HTMLElement) {
        if (e2.dataset.sentryComponent) return e2.dataset.sentryComponent;
        if (e2.dataset.sentryElement) return e2.dataset.sentryElement;
      }
      e2 = e2.parentNode;
    }
    return null;
  }
}, 41042(t, e, n) {
  const r = "undefined" == typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
  n.d(e, ["T", 0, r]);
}, 87961(t, e, n) {
  n.d(e, { AD: () => c, SB: () => i });
  var r = n(41042), s = n(5602);
  const o = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
  function i(t2, e2 = false) {
    const { host: n2, path: r2, pass: s2, port: o2, projectId: i2, protocol: a2, publicKey: c2 } = t2;
    return `${a2}://${c2}${e2 && s2 ? `:${s2}` : ""}@${n2}${o2 ? `:${o2}` : ""}/${r2 ? `${r2}/` : r2}${i2}`;
  }
  function a(t2) {
    return { protocol: t2.protocol, publicKey: t2.publicKey || "", pass: t2.pass || "", host: t2.host, port: t2.port || "", path: t2.path || "", projectId: t2.projectId };
  }
  function c(t2) {
    const e2 = "string" == typeof t2 ? (function(t3) {
      const e3 = o.exec(t3);
      if (!e3) return void (0, s.pq)((() => {
        console.error(`Invalid Sentry Dsn: ${t3}`);
      }));
      const [n2, r2, i2 = "", c2 = "", u = "", l = ""] = e3.slice(1);
      let p = "", d = l;
      const f = d.split("/");
      if (f.length > 1 && (p = f.slice(0, -1).join("/"), d = f.pop()), d) {
        const t4 = d.match(/^\d+/);
        t4 && (d = t4[0]);
      }
      return a({ host: c2, pass: i2, path: p, projectId: d, port: u, protocol: n2, publicKey: r2 });
    })(t2) : a(t2);
    if (e2 && (function(t3) {
      if (!r.T) return true;
      const { port: e3, projectId: n2, protocol: o2 } = t3;
      return !(["protocol", "publicKey", "host", "projectId"].find(((e4) => !t3[e4] && (s.vF.error(`Invalid Sentry Dsn: ${e4} missing`), true))) || (n2.match(/^\d+$/) ? /* @__PURE__ */ (function(t4) {
        return "http" === t4 || "https" === t4;
      })(o2) ? e3 && isNaN(parseInt(e3, 10)) && (s.vF.error(`Invalid Sentry Dsn: Invalid port ${e3}`), 1) : (s.vF.error(`Invalid Sentry Dsn: Invalid protocol ${o2}`), 1) : (s.vF.error(`Invalid Sentry Dsn: Invalid projectId ${n2}`), 1)));
    })(e2)) return e2;
  }
}, 87202(t, e, n) {
  n.d(e, { Cj: () => g, W3: () => c, bN: () => p, bm: () => d, h4: () => a, n2: () => m, yH: () => u, zk: () => h });
  var r = n(87961), s = n(52879), o = n(40873), i = n(92575);
  function a(t2, e2 = []) {
    return [t2, e2];
  }
  function c(t2, e2) {
    const [n2, r2] = t2;
    return [n2, [...r2, e2]];
  }
  function u(t2, e2) {
    const n2 = t2[1];
    for (const t3 of n2) {
      if (e2(t3, t3[0].type)) return true;
    }
    return false;
  }
  function l(t2) {
    return i.O.__SENTRY__ && i.O.__SENTRY__.encodePolyfill ? i.O.__SENTRY__.encodePolyfill(t2) : new TextEncoder().encode(t2);
  }
  function p(t2) {
    const [e2, n2] = t2;
    let r2 = JSON.stringify(e2);
    function o2(t3) {
      "string" == typeof r2 ? r2 = "string" == typeof t3 ? r2 + t3 : [l(r2), t3] : r2.push("string" == typeof t3 ? l(t3) : t3);
    }
    for (const t3 of n2) {
      const [e3, n3] = t3;
      if (o2(`
${JSON.stringify(e3)}
`), "string" == typeof n3 || n3 instanceof Uint8Array) o2(n3);
      else {
        let t4;
        try {
          t4 = JSON.stringify(n3);
        } catch (e4) {
          t4 = JSON.stringify((0, s.S8)(n3));
        }
        o2(t4);
      }
    }
    return "string" == typeof r2 ? r2 : (function(t3) {
      const e3 = t3.reduce(((t4, e4) => t4 + e4.length), 0), n3 = new Uint8Array(e3);
      let r3 = 0;
      for (const e4 of t3) n3.set(e4, r3), r3 += e4.length;
      return n3;
    })(r2);
  }
  function d(t2) {
    const e2 = "string" == typeof t2.data ? l(t2.data) : t2.data;
    return [(0, o.Ce)({ type: "attachment", length: e2.length, filename: t2.filename, content_type: t2.contentType, attachment_type: t2.attachmentType }), e2];
  }
  const f = { session: "session", sessions: "session", attachment: "attachment", transaction: "transaction", event: "error", client_report: "internal", user_report: "default", profile: "profile", profile_chunk: "profile", replay_event: "replay", replay_recording: "replay", check_in: "monitor", feedback: "feedback", span: "span", statsd: "metric_bucket", raw_security: "security" };
  function h(t2) {
    return f[t2];
  }
  function g(t2) {
    if (!t2 || !t2.sdk) return;
    const { name: e2, version: n2 } = t2.sdk;
    return { name: e2, version: n2 };
  }
  function m(t2, e2, n2, s2) {
    const i2 = t2.sdkProcessingMetadata && t2.sdkProcessingMetadata.dynamicSamplingContext;
    return { event_id: t2.event_id, sent_at: (/* @__PURE__ */ new Date()).toISOString(), ...e2 && { sdk: e2 }, ...!!n2 && s2 && { dsn: (0, r.SB)(s2) }, ...i2 && { trace: (0, o.Ce)({ ...i2 }) } };
  }
}, 11062(t, e, n) {
  n.d(e, { U: () => SentryError });
  class SentryError extends Error {
    constructor(t2, e2 = "warn") {
      super(t2), this.message = t2, this.name = new.target.prototype.constructor.name, Object.setPrototypeOf(this, new.target.prototype), this.logLevel = e2;
    }
  }
}, 30690(t, e, n) {
  n.d(e, { BD: () => a, Kg: () => u, L2: () => y, NF: () => l, Qd: () => d, Qg: () => m, T2: () => i, W6: () => c, bJ: () => s, gd: () => g, mE: () => _, sO: () => p, tH: () => v, vq: () => h, xH: () => f });
  const r = Object.prototype.toString;
  function s(t2) {
    switch (r.call(t2)) {
      case "[object Error]":
      case "[object Exception]":
      case "[object DOMException]":
      case "[object WebAssembly.Exception]":
        return true;
      default:
        return v(t2, Error);
    }
  }
  function o(t2, e2) {
    return r.call(t2) === `[object ${e2}]`;
  }
  function i(t2) {
    return o(t2, "ErrorEvent");
  }
  function a(t2) {
    return o(t2, "DOMError");
  }
  function c(t2) {
    return o(t2, "DOMException");
  }
  function u(t2) {
    return o(t2, "String");
  }
  function l(t2) {
    return "object" == typeof t2 && null !== t2 && "__sentry_template_string__" in t2 && "__sentry_template_values__" in t2;
  }
  function p(t2) {
    return null === t2 || l(t2) || "object" != typeof t2 && "function" != typeof t2;
  }
  function d(t2) {
    return o(t2, "Object");
  }
  function f(t2) {
    return "undefined" != typeof Event && v(t2, Event);
  }
  function h(t2) {
    return "undefined" != typeof Element && v(t2, Element);
  }
  function g(t2) {
    return o(t2, "RegExp");
  }
  function m(t2) {
    return Boolean(t2 && t2.then && "function" == typeof t2.then);
  }
  function _(t2) {
    return d(t2) && "nativeEvent" in t2 && "preventDefault" in t2 && "stopPropagation" in t2;
  }
  function v(t2, e2) {
    try {
      return t2 instanceof e2;
    } catch (t3) {
      return false;
    }
  }
  function y(t2) {
    return !("object" != typeof t2 || null === t2 || !t2.__isVue && !t2._isVue);
  }
}, 5602(t, e, n) {
  n.d(e, { pq: () => a });
  var r = n(41042), s = n(92575);
  const o = ["debug", "info", "warn", "error", "log", "assert", "trace"], i = {};
  function a(t2) {
    if (!("console" in s.O)) return t2();
    const e2 = s.O.console, n2 = {}, r2 = Object.keys(i);
    r2.forEach(((t3) => {
      const r3 = i[t3];
      n2[t3] = e2[t3], e2[t3] = r3;
    }));
    try {
      return t2();
    } finally {
      r2.forEach(((t3) => {
        e2[t3] = n2[t3];
      }));
    }
  }
  const c = (0, s.B)("logger", (function() {
    let t2 = false;
    const e2 = { enable: () => {
      t2 = true;
    }, disable: () => {
      t2 = false;
    }, isEnabled: () => t2 };
    return r.T ? o.forEach(((n2) => {
      e2[n2] = (...e3) => {
        t2 && a((() => {
          s.O.console[n2](`Sentry Logger [${n2}]:`, ...e3);
        }));
      };
    })) : o.forEach(((t3) => {
      e2[t3] = () => {
      };
    })), e2;
  }));
  n.d(e, ["Ow", 0, o, "Z9", 0, i, "vF", 0, c]);
}, 44910(t, e, n) {
  n.d(e, { $X: () => a, GR: () => l, M6: () => u, eJ: () => o, gO: () => c });
  var r = n(40873), s = n(92575);
  function o() {
    const t2 = s.O, e2 = t2.crypto || t2.msCrypto;
    let n2 = () => 16 * Math.random();
    try {
      if (e2 && e2.randomUUID) return e2.randomUUID().replace(/-/g, "");
      e2 && e2.getRandomValues && (n2 = () => {
        const t3 = new Uint8Array(1);
        return e2.getRandomValues(t3), t3[0];
      });
    } catch (t3) {
    }
    return ("10000000100040008000" + 1e11).replace(/[018]/g, ((t3) => (t3 ^ (15 & n2()) >> t3 / 4).toString(16)));
  }
  function i(t2) {
    return t2.exception && t2.exception.values ? t2.exception.values[0] : void 0;
  }
  function a(t2) {
    const { message: e2, event_id: n2 } = t2;
    if (e2) return e2;
    const r2 = i(t2);
    return r2 ? r2.type && r2.value ? `${r2.type}: ${r2.value}` : r2.type || r2.value || n2 || "<unknown>" : n2 || "<unknown>";
  }
  function c(t2, e2, n2) {
    const r2 = t2.exception = t2.exception || {}, s2 = r2.values = r2.values || [], o2 = s2[0] = s2[0] || {};
    o2.value || (o2.value = e2 || ""), o2.type || (o2.type = n2 || "Error");
  }
  function u(t2, e2) {
    const n2 = i(t2);
    if (!n2) return;
    const r2 = n2.mechanism;
    if (n2.mechanism = { type: "generic", handled: true, ...r2, ...e2 }, e2 && "data" in e2) {
      const t3 = { ...r2 && r2.data, ...e2.data };
      n2.mechanism.data = t3;
    }
  }
  function l(t2) {
    if ((function(t3) {
      try {
        return t3.__sentry_captured__;
      } catch (t4) {
      }
    })(t2)) return true;
    try {
      (0, r.my)(t2, "__sentry_captured__", true);
    } catch (t3) {
    }
    return false;
  }
}, 52879(t, e, n) {
  n.d(e, { S8: () => i, cd: () => a });
  var r = n(30690);
  var s = n(40873), o = n(20527);
  function i(t2, e2 = 100, n2 = 1 / 0) {
    try {
      return c("", t2, e2, n2);
    } catch (t3) {
      return { ERROR: `**non-serializable** (${t3})` };
    }
  }
  function a(t2, e2 = 3, n2 = 102400) {
    const r2 = i(t2, e2);
    return s2 = r2, (function(t3) {
      return ~-encodeURI(t3).split(/%..|./).length;
    })(JSON.stringify(s2)) > n2 ? a(t2, e2 - 1, n2) : r2;
    var s2;
  }
  function c(t2, e2, n2 = 1 / 0, i2 = 1 / 0, a2 = /* @__PURE__ */ (function() {
    const t3 = "function" == typeof WeakSet, e3 = t3 ? /* @__PURE__ */ new WeakSet() : [];
    return [function(n3) {
      if (t3) return !!e3.has(n3) || (e3.add(n3), false);
      for (let t4 = 0; t4 < e3.length; t4++) if (e3[t4] === n3) return true;
      return e3.push(n3), false;
    }, function(n3) {
      if (t3) e3.delete(n3);
      else for (let t4 = 0; t4 < e3.length; t4++) if (e3[t4] === n3) {
        e3.splice(t4, 1);
        break;
      }
    }];
  })()) {
    const [u, l] = a2;
    if (null == e2 || ["boolean", "string"].includes(typeof e2) || "number" == typeof e2 && Number.isFinite(e2)) return e2;
    const p = (function(t3, e3) {
      try {
        if ("domain" === t3 && e3 && "object" == typeof e3 && e3._events) return "[Domain]";
        if ("domainEmitter" === t3) return "[DomainEmitter]";
        if ("undefined" != typeof globalThis && e3 === globalThis) return "[Global]";
        if ("undefined" != typeof window && e3 === window) return "[Window]";
        if ("undefined" != typeof document && e3 === document) return "[Document]";
        if ((0, r.L2)(e3)) return "[VueViewModel]";
        if ((0, r.mE)(e3)) return "[SyntheticEvent]";
        if ("number" == typeof e3 && !Number.isFinite(e3)) return `[${e3}]`;
        if ("function" == typeof e3) return `[Function: ${(0, o.qQ)(e3)}]`;
        if ("symbol" == typeof e3) return `[${String(e3)}]`;
        if ("bigint" == typeof e3) return `[BigInt: ${String(e3)}]`;
        const n3 = (function(t4) {
          const e4 = Object.getPrototypeOf(t4);
          return e4 ? e4.constructor.name : "null prototype";
        })(e3);
        return /^HTML(\w*)Element$/.test(n3) ? `[HTMLElement: ${n3}]` : `[object ${n3}]`;
      } catch (t4) {
        return `**non-serializable** (${t4})`;
      }
    })(t2, e2);
    if (!p.startsWith("[object ")) return p;
    if (e2.__sentry_skip_normalization__) return e2;
    const d = "number" == typeof e2.__sentry_override_normalization_depth__ ? e2.__sentry_override_normalization_depth__ : n2;
    if (0 === d) return p.replace("object ", "");
    if (u(e2)) return "[Circular ~]";
    const f = e2;
    if (f && "function" == typeof f.toJSON) try {
      return c("", f.toJSON(), d - 1, i2, a2);
    } catch (t3) {
    }
    const h = Array.isArray(e2) ? [] : {};
    let g = 0;
    const m = (0, s.W4)(e2);
    for (const t3 in m) {
      if (!Object.prototype.hasOwnProperty.call(m, t3)) continue;
      if (g >= i2) {
        h[t3] = "[MaxProperties ~]";
        break;
      }
      const e3 = m[t3];
      h[t3] = c(t3, e3, d - 1, i2, a2), g++;
    }
    return l(e2), h;
  }
}, 40873(t, e, n) {
  n.d(e, { Ce: () => m, GS: () => c, HF: () => g, W4: () => d, my: () => u, pO: () => l, sp: () => p });
  var r = n(87320), s = n(41042), o = n(30690), i = n(5602), a = n(2323);
  function c(t2, e2, n2) {
    if (!(e2 in t2)) return;
    const r2 = t2[e2], o2 = n2(r2);
    "function" == typeof o2 && l(o2, r2);
    try {
      t2[e2] = o2;
    } catch (n3) {
      s.T && i.vF.log(`Failed to replace method "${e2}" in object`, t2);
    }
  }
  function u(t2, e2, n2) {
    try {
      Object.defineProperty(t2, e2, { value: n2, writable: true, configurable: true });
    } catch (n3) {
      s.T && i.vF.log(`Failed to add non-enumerable property "${e2}" to object`, t2);
    }
  }
  function l(t2, e2) {
    try {
      const n2 = e2.prototype || {};
      t2.prototype = e2.prototype = n2, u(t2, "__sentry_original__", e2);
    } catch (t3) {
    }
  }
  function p(t2) {
    return t2.__sentry_original__;
  }
  function d(t2) {
    if ((0, o.bJ)(t2)) return { message: t2.message, name: t2.name, stack: t2.stack, ...h(t2) };
    if ((0, o.xH)(t2)) {
      const e2 = { type: t2.type, target: f(t2.target), currentTarget: f(t2.currentTarget), ...h(t2) };
      return "undefined" != typeof CustomEvent && (0, o.tH)(t2, CustomEvent) && (e2.detail = t2.detail), e2;
    }
    return t2;
  }
  function f(t2) {
    try {
      return (0, o.vq)(t2) ? (0, r.Hd)(t2) : Object.prototype.toString.call(t2);
    } catch (t3) {
      return "<unknown>";
    }
  }
  function h(t2) {
    if ("object" == typeof t2 && null !== t2) {
      const e2 = {};
      for (const n2 in t2) Object.prototype.hasOwnProperty.call(t2, n2) && (e2[n2] = t2[n2]);
      return e2;
    }
    return {};
  }
  function g(t2, e2 = 40) {
    const n2 = Object.keys(d(t2));
    n2.sort();
    const r2 = n2[0];
    if (!r2) return "[object has no keys]";
    if (r2.length >= e2) return (0, a.xv)(r2, e2);
    for (let t3 = n2.length; t3 > 0; t3--) {
      const r3 = n2.slice(0, t3).join(", ");
      if (!(r3.length > e2)) return t3 === n2.length ? r3 : (0, a.xv)(r3, e2);
    }
    return "";
  }
  function m(t2) {
    return _(t2, /* @__PURE__ */ new Map());
  }
  function _(t2, e2) {
    if ((function(t3) {
      if (!(0, o.Qd)(t3)) return false;
      try {
        const e3 = Object.getPrototypeOf(t3).constructor.name;
        return !e3 || "Object" === e3;
      } catch (t4) {
        return true;
      }
    })(t2)) {
      const n2 = e2.get(t2);
      if (void 0 !== n2) return n2;
      const r2 = {};
      e2.set(t2, r2);
      for (const n3 of Object.getOwnPropertyNames(t2)) void 0 !== t2[n3] && (r2[n3] = _(t2[n3], e2));
      return r2;
    }
    if (Array.isArray(t2)) {
      const n2 = e2.get(t2);
      if (void 0 !== n2) return n2;
      const r2 = [];
      return e2.set(t2, r2), t2.forEach(((t3) => {
        r2.push(_(t3, e2));
      })), r2;
    }
    return t2;
  }
}, 30243(t, e, n) {
  n.d(e, { ZF: () => o, el: () => s });
  var r = n(44910);
  function s() {
    return (0, r.eJ)();
  }
  function o() {
    return (0, r.eJ)().substring(16);
  }
}, 20527(t, e, n) {
  n.d(e, { RV: () => l, gd: () => o, qQ: () => u, vk: () => i });
  const r = /\(error: (.*)\)/, s = /captureMessage|captureException/;
  function o(...t2) {
    const e2 = t2.sort(((t3, e3) => t3[0] - e3[0])).map(((t3) => t3[1]));
    return (t3, n2 = 0, o2 = 0) => {
      const i2 = [], c2 = t3.split("\n");
      for (let t4 = n2; t4 < c2.length; t4++) {
        const n3 = c2[t4];
        if (n3.length > 1024) continue;
        const s2 = r.test(n3) ? n3.replace(r, "$1") : n3;
        if (!s2.match(/\S*Error: /)) {
          for (const t5 of e2) {
            const e3 = t5(s2);
            if (e3) {
              i2.push(e3);
              break;
            }
          }
          if (i2.length >= 50 + o2) break;
        }
      }
      return (function(t4) {
        if (!t4.length) return [];
        const e3 = Array.from(t4);
        /sentryWrapped/.test(a(e3).function || "") && e3.pop();
        e3.reverse(), s.test(a(e3).function || "") && (e3.pop(), s.test(a(e3).function || "") && e3.pop());
        return e3.slice(0, 50).map(((t5) => ({ ...t5, filename: t5.filename || a(e3).filename, function: t5.function || "?" })));
      })(i2.slice(o2));
    };
  }
  function i(t2) {
    return Array.isArray(t2) ? o(...t2) : t2;
  }
  function a(t2) {
    return t2[t2.length - 1] || {};
  }
  const c = "<anonymous>";
  function u(t2) {
    try {
      return t2 && "function" == typeof t2 && t2.name || c;
    } catch (t3) {
      return c;
    }
  }
  function l(t2) {
    const e2 = t2.exception;
    if (e2) {
      const t3 = [];
      try {
        return e2.values.forEach(((e3) => {
          e3.stacktrace.frames && t3.push(...e3.stacktrace.frames);
        })), t3;
      } catch (t4) {
        return;
      }
    }
  }
}, 2323(t, e, n) {
  n.d(e, { Xr: () => i, gt: () => o, xv: () => s });
  var r = n(30690);
  function s(t2, e2 = 0) {
    return "string" != typeof t2 || 0 === e2 || t2.length <= e2 ? t2 : `${t2.slice(0, e2)}...`;
  }
  function o(t2, e2) {
    if (!Array.isArray(t2)) return "";
    const n2 = [];
    for (let e3 = 0; e3 < t2.length; e3++) {
      const s2 = t2[e3];
      try {
        (0, r.L2)(s2) ? n2.push("[VueViewModel]") : n2.push(String(s2));
      } catch (t3) {
        n2.push("[value cannot be serialized]");
      }
    }
    return n2.join(e2);
  }
  function i(t2, e2 = [], n2 = false) {
    return e2.some(((e3) => (function(t3, e4, n3 = false) {
      return !!(0, r.Kg)(t3) && ((0, r.gd)(e4) ? e4.test(t3) : !!(0, r.Kg)(e4) && (n3 ? t3 === e4 : t3.includes(e4)));
    })(t2, e3, n2)));
  }
}, 20572(t, e, n) {
  n.d(e, { T2: () => SyncPromise, XW: () => o, xg: () => i });
  var r, s = n(30690);
  function o(t2) {
    return new SyncPromise(((e2) => {
      e2(t2);
    }));
  }
  function i(t2) {
    return new SyncPromise(((e2, n2) => {
      n2(t2);
    }));
  }
  !(function(t2) {
    t2[t2.PENDING = 0] = "PENDING";
    t2[t2.RESOLVED = 1] = "RESOLVED";
    t2[t2.REJECTED = 2] = "REJECTED";
  })(r || (r = {}));
  class SyncPromise {
    constructor(t2) {
      SyncPromise.prototype.__init.call(this), SyncPromise.prototype.__init2.call(this), SyncPromise.prototype.__init3.call(this), SyncPromise.prototype.__init4.call(this), this._state = r.PENDING, this._handlers = [];
      try {
        t2(this._resolve, this._reject);
      } catch (t3) {
        this._reject(t3);
      }
    }
    then(t2, e2) {
      return new SyncPromise(((n2, r2) => {
        this._handlers.push([false, (e3) => {
          if (t2) try {
            n2(t2(e3));
          } catch (t3) {
            r2(t3);
          }
          else n2(e3);
        }, (t3) => {
          if (e2) try {
            n2(e2(t3));
          } catch (t4) {
            r2(t4);
          }
          else r2(t3);
        }]), this._executeHandlers();
      }));
    }
    catch(t2) {
      return this.then(((t3) => t3), t2);
    }
    finally(t2) {
      return new SyncPromise(((e2, n2) => {
        let r2, s2;
        return this.then(((e3) => {
          s2 = false, r2 = e3, t2 && t2();
        }), ((e3) => {
          s2 = true, r2 = e3, t2 && t2();
        })).then((() => {
          s2 ? n2(r2) : e2(r2);
        }));
      }));
    }
    __init() {
      this._resolve = (t2) => {
        this._setResult(r.RESOLVED, t2);
      };
    }
    __init2() {
      this._reject = (t2) => {
        this._setResult(r.REJECTED, t2);
      };
    }
    __init3() {
      this._setResult = (t2, e2) => {
        this._state === r.PENDING && ((0, s.Qg)(e2) ? e2.then(this._resolve, this._reject) : (this._state = t2, this._value = e2, this._executeHandlers()));
      };
    }
    __init4() {
      this._executeHandlers = () => {
        if (this._state === r.PENDING) return;
        const t2 = this._handlers.slice();
        this._handlers = [], t2.forEach(((t3) => {
          t3[0] || (this._state === r.RESOLVED && t3[1](this._value), this._state === r.REJECTED && t3[2](this._value), t3[0] = true);
        }));
      };
    }
  }
}, 90519(t, e, n) {
  n.d(e, { lu: () => s });
  var r = n(92575);
  function s() {
    return Date.now() / 1e3;
  }
  const o = (function() {
    const { performance: t2 } = r.O;
    if (!t2 || !t2.now) return s;
    const e2 = Date.now() - t2.now(), n2 = null == t2.timeOrigin ? e2 : t2.timeOrigin;
    return () => (n2 + t2.now()) / 1e3;
  })();
  let i;
  (() => {
    const { performance: t2 } = r.O;
    if (!t2 || !t2.now) return void (i = "none");
    const e2 = 36e5, n2 = t2.now(), s2 = Date.now(), o2 = t2.timeOrigin ? Math.abs(t2.timeOrigin + n2 - s2) : e2, a = o2 < e2, c = t2.timing && t2.timing.navigationStart, u = "number" == typeof c ? Math.abs(c + n2 - s2) : e2;
    a || u < e2 ? o2 <= u ? (i = "timeOrigin", t2.timeOrigin) : i = "navigationStart" : i = "dateNow";
  })();
  n.d(e, ["zf", 0, o]);
}, 92575(t, e, n) {
  n.d(e, { B: () => s });
  const r = globalThis;
  function s(t2, e2, n2) {
    const s2 = n2 || r, o = s2.__SENTRY__ = s2.__SENTRY__ || {}, i = o["8.48.0"] = o["8.48.0"] || {};
    return i[t2] || (i[t2] = e2());
  }
  n.d(e, ["O", 0, r]);
}, 45734(t, e, n) {
  function r(t2, e2, n2 = 2) {
    if (!e2 || "object" != typeof e2 || n2 <= 0) return e2;
    if (t2 && e2 && 0 === Object.keys(e2).length) return t2;
    const s = { ...t2 };
    for (const t3 in e2) Object.prototype.hasOwnProperty.call(e2, t3) && (s[t3] = r(s[t3], e2[t3], n2 - 1));
    return s;
  }
  n.d(e, { h: () => r });
}, 45333(t, e, n) {
  n.d(e, { li: () => $, mG: () => T });
  var r = n(7313), s = n(41186), o = n(26674), i = n(30690), a = n(5602), c = n(20572);
  function u(t2, e2, n2, r2 = 0) {
    return new c.T2(((s2, c2) => {
      const l2 = t2[r2];
      if (null === e2 || "function" != typeof l2) s2(e2);
      else {
        const p2 = l2({ ...e2 }, n2);
        o.T && l2.id && null === p2 && a.vF.log(`Event processor "${l2.id}" dropped event`), (0, i.Qg)(p2) ? p2.then(((e3) => u(t2, e3, n2, r2 + 1).then(s2))).then(null, c2) : u(t2, p2, n2, r2 + 1).then(s2).then(null, c2);
      }
    }));
  }
  var l = n(19841), p = n(92575);
  let d, f, h;
  function g(t2) {
    const e2 = p.O._sentryDebugIds;
    if (!e2) return {};
    const n2 = Object.keys(e2);
    return h && n2.length === f || (f = n2.length, h = n2.reduce(((n3, r2) => {
      d || (d = {});
      const s2 = d[r2];
      if (s2) n3[s2[0]] = s2[1];
      else {
        const s3 = t2(r2);
        for (let t3 = s3.length - 1; t3 >= 0; t3--) {
          const o2 = s3[t3], i2 = o2 && o2.filename, a2 = e2[r2];
          if (i2 && a2) {
            n3[i2] = a2, d[r2] = [i2, a2];
            break;
          }
        }
      }
      return n3;
    }), {})), h;
  }
  var m = n(44910), _ = n(52879), v = n(2323), y = n(90519), b = n(46932), E = n(40873), S = n(45734), x = n(21544);
  function w(t2, e2) {
    const { fingerprint: n2, span: r2, breadcrumbs: s2, sdkProcessingMetadata: o2 } = e2;
    !(function(t3, e3) {
      const { extra: n3, tags: r3, user: s3, contexts: o3, level: i2, transactionName: a2 } = e3, c2 = (0, E.Ce)(n3);
      c2 && Object.keys(c2).length && (t3.extra = { ...c2, ...t3.extra });
      const u2 = (0, E.Ce)(r3);
      u2 && Object.keys(u2).length && (t3.tags = { ...u2, ...t3.tags });
      const l2 = (0, E.Ce)(s3);
      l2 && Object.keys(l2).length && (t3.user = { ...l2, ...t3.user });
      const p2 = (0, E.Ce)(o3);
      p2 && Object.keys(p2).length && (t3.contexts = { ...p2, ...t3.contexts });
      i2 && (t3.level = i2);
      a2 && "transaction" !== t3.type && (t3.transaction = a2);
    })(t2, e2), r2 && (function(t3, e3) {
      t3.contexts = { trace: (0, x.kX)(e3), ...t3.contexts }, t3.sdkProcessingMetadata = { dynamicSamplingContext: (0, b.k1)(e3), ...t3.sdkProcessingMetadata };
      const n3 = (0, x.zU)(e3), r3 = (0, x.et)(n3).description;
      r3 && !t3.transaction && "transaction" === t3.type && (t3.transaction = r3);
    })(t2, r2), (function(t3, e3) {
      t3.fingerprint = t3.fingerprint ? Array.isArray(t3.fingerprint) ? t3.fingerprint : [t3.fingerprint] : [], e3 && (t3.fingerprint = t3.fingerprint.concat(e3));
      t3.fingerprint && !t3.fingerprint.length && delete t3.fingerprint;
    })(t2, n2), (function(t3, e3) {
      const n3 = [...t3.breadcrumbs || [], ...e3];
      t3.breadcrumbs = n3.length ? n3 : void 0;
    })(t2, s2), (function(t3, e3) {
      t3.sdkProcessingMetadata = { ...t3.sdkProcessingMetadata, ...e3 };
    })(t2, o2);
  }
  function k(t2, e2) {
    const { extra: n2, tags: r2, user: s2, contexts: o2, level: i2, sdkProcessingMetadata: a2, breadcrumbs: c2, fingerprint: u2, eventProcessors: l2, attachments: p2, propagationContext: d2, transactionName: f2, span: h2 } = e2;
    O(t2, "extra", n2), O(t2, "tags", r2), O(t2, "user", s2), O(t2, "contexts", o2), t2.sdkProcessingMetadata = (0, S.h)(t2.sdkProcessingMetadata, a2, 2), i2 && (t2.level = i2), f2 && (t2.transactionName = f2), h2 && (t2.span = h2), c2.length && (t2.breadcrumbs = [...t2.breadcrumbs, ...c2]), u2.length && (t2.fingerprint = [...t2.fingerprint, ...u2]), l2.length && (t2.eventProcessors = [...t2.eventProcessors, ...l2]), p2.length && (t2.attachments = [...t2.attachments, ...p2]), t2.propagationContext = { ...t2.propagationContext, ...d2 };
  }
  function O(t2, e2, n2) {
    t2[e2] = (0, S.h)(t2[e2], n2, 1);
  }
  function T(t2, e2, n2, o2, i2, a2) {
    const { normalizeDepth: c2 = 3, normalizeMaxBreadth: p2 = 1e3 } = t2, d2 = { ...e2, event_id: e2.event_id || n2.event_id || (0, m.eJ)(), timestamp: e2.timestamp || (0, y.lu)() }, f2 = n2.integrations || t2.integrations.map(((t3) => t3.name));
    !(function(t3, e3) {
      const { environment: n3, release: s2, dist: o3, maxValueLength: i3 = 250 } = e3;
      t3.environment = t3.environment || n3 || r.U, !t3.release && s2 && (t3.release = s2);
      !t3.dist && o3 && (t3.dist = o3);
      t3.message && (t3.message = (0, v.xv)(t3.message, i3));
      const a3 = t3.exception && t3.exception.values && t3.exception.values[0];
      a3 && a3.value && (a3.value = (0, v.xv)(a3.value, i3));
      const c3 = t3.request;
      c3 && c3.url && (c3.url = (0, v.xv)(c3.url, i3));
    })(d2, t2), (function(t3, e3) {
      e3.length > 0 && (t3.sdk = t3.sdk || {}, t3.sdk.integrations = [...t3.sdk.integrations || [], ...e3]);
    })(d2, f2), i2 && i2.emit("applyFrameMetadata", e2), void 0 === e2.type && (function(t3, e3) {
      const n3 = g(e3);
      try {
        t3.exception.values.forEach(((t4) => {
          t4.stacktrace.frames.forEach(((t5) => {
            n3 && t5.filename && (t5.debug_id = n3[t5.filename]);
          }));
        }));
      } catch (t4) {
      }
    })(d2, t2.stackParser);
    const h2 = (function(t3, e3) {
      if (!e3) return t3;
      const n3 = t3 ? t3.clone() : new l.H();
      return n3.update(e3), n3;
    })(o2, n2.captureContext);
    n2.mechanism && (0, m.M6)(d2, n2.mechanism);
    const b2 = i2 ? i2.getEventProcessors() : [], E2 = (0, s.m6)().getScopeData();
    if (a2) {
      k(E2, a2.getScopeData());
    }
    if (h2) {
      k(E2, h2.getScopeData());
    }
    const S2 = [...n2.attachments || [], ...E2.attachments];
    S2.length && (n2.attachments = S2), w(d2, E2);
    return u([...b2, ...E2.eventProcessors], d2, n2).then(((t3) => (t3 && (function(t4) {
      const e3 = {};
      try {
        t4.exception.values.forEach(((t5) => {
          t5.stacktrace.frames.forEach(((t6) => {
            t6.debug_id && (t6.abs_path ? e3[t6.abs_path] = t6.debug_id : t6.filename && (e3[t6.filename] = t6.debug_id), delete t6.debug_id);
          }));
        }));
      } catch (t5) {
      }
      if (0 === Object.keys(e3).length) return;
      t4.debug_meta = t4.debug_meta || {}, t4.debug_meta.images = t4.debug_meta.images || [];
      const n3 = t4.debug_meta.images;
      Object.entries(e3).forEach((([t5, e4]) => {
        n3.push({ type: "sourcemap", code_file: t5, debug_id: e4 });
      }));
    })(t3), "number" == typeof c2 && c2 > 0 ? (function(t4, e3, n3) {
      if (!t4) return null;
      const r2 = { ...t4, ...t4.breadcrumbs && { breadcrumbs: t4.breadcrumbs.map(((t5) => ({ ...t5, ...t5.data && { data: (0, _.S8)(t5.data, e3, n3) } }))) }, ...t4.user && { user: (0, _.S8)(t4.user, e3, n3) }, ...t4.contexts && { contexts: (0, _.S8)(t4.contexts, e3, n3) }, ...t4.extra && { extra: (0, _.S8)(t4.extra, e3, n3) } };
      t4.contexts && t4.contexts.trace && r2.contexts && (r2.contexts.trace = t4.contexts.trace, t4.contexts.trace.data && (r2.contexts.trace.data = (0, _.S8)(t4.contexts.trace.data, e3, n3)));
      t4.spans && (r2.spans = t4.spans.map(((t5) => ({ ...t5, ...t5.data && { data: (0, _.S8)(t5.data, e3, n3) } }))));
      t4.contexts && t4.contexts.flags && r2.contexts && (r2.contexts.flags = (0, _.S8)(t4.contexts.flags, 3, n3));
      return r2;
    })(t3, c2, p2) : t3)));
  }
  function $(t2) {
    if (t2) return (function(t3) {
      return t3 instanceof l.H || "function" == typeof t3;
    })(t2) || (function(t3) {
      return Object.keys(t3).some(((t4) => C.includes(t4)));
    })(t2) ? { captureContext: t2 } : t2;
  }
  const C = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];
}, 21544(t, e, n) {
  n.d(e, { zU: () => v, xl: () => y, pK: () => g, et: () => h, kX: () => p });
  var r = n(40873);
  const s = "_sentryMetrics";
  function o(t2) {
    const e2 = t2[s];
    if (!e2) return;
    const n2 = {};
    for (const [, [t3, s2]] of e2) {
      (n2[t3] || (n2[t3] = [])).push((0, r.Ce)(s2));
    }
    return n2;
  }
  var i = n(74611), a = n(5602), c = n(30243), u = n(90519);
  let l = false;
  function p(t2) {
    const { spanId: e2, traceId: n2, isRemote: s2 } = t2.spanContext(), o2 = s2 ? e2 : h(t2).parent_span_id, i2 = s2 ? (0, c.ZF)() : e2;
    return (0, r.Ce)({ parent_span_id: o2, span_id: i2, trace_id: n2 });
  }
  function d(t2) {
    return "number" == typeof t2 ? f(t2) : Array.isArray(t2) ? t2[0] + t2[1] / 1e9 : t2 instanceof Date ? f(t2.getTime()) : (0, u.zf)();
  }
  function f(t2) {
    return t2 > 9999999999 ? t2 / 1e3 : t2;
  }
  function h(t2) {
    if ((function(t3) {
      return "function" == typeof t3.getSpanJSON;
    })(t2)) return t2.getSpanJSON();
    try {
      const { spanId: e2, traceId: n2 } = t2.spanContext();
      if ((function(t3) {
        const e3 = t3;
        return !!(e3.attributes && e3.startTime && e3.name && e3.endTime && e3.status);
      })(t2)) {
        const { attributes: s2, startTime: a2, name: c2, endTime: u2, parentSpanId: l2, status: p2 } = t2;
        return (0, r.Ce)({ span_id: e2, trace_id: n2, data: s2, description: c2, parent_span_id: l2, start_timestamp: d(a2), timestamp: d(u2) || void 0, status: m(p2), op: s2[i.uT], origin: s2[i.JD], _metrics_summary: o(t2) });
      }
      return { span_id: e2, trace_id: n2 };
    } catch (t3) {
      return {};
    }
  }
  function g(t2) {
    const { traceFlags: e2 } = t2.spanContext();
    return 1 === e2;
  }
  function m(t2) {
    if (t2 && 0 !== t2.code) return 1 === t2.code ? "ok" : t2.message || "unknown_error";
  }
  const _ = "_sentryRootSpan";
  function v(t2) {
    return t2[_] || t2;
  }
  function y() {
    l || ((0, a.pq)((() => {
      console.warn("[Sentry] Deprecation warning: Returning null from `beforeSendSpan` will be disallowed from SDK version 9.0.0 onwards. The callback will only support mutating spans. To drop certain spans, configure the respective integrations directly.");
    })), l = true);
  }
} }]);
