;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "bc188dc8-c1af-cac9-f329-ed5daabc222a");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 124385, (e) => {
  "use strict";
  var t = e.i(38464), n = e.i(917701);
  function r(e2, i, o, s, { once: a, capture: u, passive: c } = {}) {
    let l = (0, t.l)((t2) => {
      (t2.isTrusted || t2.__ddIsTrusted || e2.allowUntrustedEvents) && (a && m(), s(t2));
    }), d = c ? { capture: u, passive: c } : u, f = window.EventTarget && i instanceof EventTarget ? window.EventTarget.prototype : i, p = (0, n.f)(f, "addEventListener");
    function m() {
      let e3 = (0, n.f)(f, "removeEventListener");
      o.forEach((t2) => e3.call(i, t2, l, d));
    }
    return o.forEach((e3) => p.call(i, e3, l, d)), { stop: m };
  }
  e.s(["W", 0, function(e2, t2, n2, i, o) {
    return r(e2, t2, [n2], i, o);
  }, "U", 0, r]);
}, 553790, (e) => {
  "use strict";
  let t;
  var n = e.i(291495), r = e.i(38464), i = e.i(628872), o = e.i(602006), s = e.i(901721);
  e.s(["f", 0, function() {
    return t || (t = new i.S((e2) => {
      if (!window.fetch) return;
      let { stop: t2 } = (0, n.m)(window, "fetch", (t3) => (function({ parameters: e3, onPostCall: t4, handlingStack: n2 }, i2) {
        let [a, u] = e3, c = u && u.method;
        void 0 === c && a instanceof Request && (c = a.method);
        let l = void 0 !== c ? String(c).toUpperCase() : "GET", d = a instanceof Request ? a.url : (0, s.X)(String(a)), f = { state: "start", init: u, input: a, method: l, startClocks: (0, o.o)(), url: d, handlingStack: n2 };
        i2.notify(f), e3[0] = f.input, e3[1] = f.init, t4((e4) => (function(e5, t5, n3) {
          function i3(t6) {
            n3.state = "resolve", Object.assign(n3, t6), e5.notify(n3);
          }
          t5.then((0, r.l)((e6) => {
            i3({ response: e6, responseType: e6.type, status: e6.status, isAborted: false });
          }), (0, r.l)((e6) => {
            var t6, r2;
            i3({ status: 0, isAborted: (null == (r2 = null == (t6 = n3.init) ? void 0 : t6.signal) ? void 0 : r2.aborted) || e6 instanceof DOMException && e6.code === DOMException.ABORT_ERR, error: e6 });
          }));
        })(i2, e4, f));
      })(t3, e2), { computeHandlingStack: true });
      return t2;
    })), t;
  }]);
}, 590336, (e) => {
  "use strict";
  var t = e.i(628872), n = e.i(103067), r = e.i(124385);
  let i = { HIDDEN: "visibility_hidden", UNLOADING: "before_unload", PAGEHIDE: "page_hide", FROZEN: "page_frozen" };
  e.s(["C", 0, i, "y", 0, function(e2) {
    return new t.S((t2) => {
      let { stop: n2 } = (0, r.U)(e2, window, ["visibilitychange", "freeze"], (e3) => {
        "visibilitychange" === e3.type && "hidden" === document.visibilityState ? t2.notify({ reason: i.HIDDEN }) : "freeze" === e3.type && t2.notify({ reason: i.FROZEN });
      }, { capture: true }), o = (0, r.W)(e2, window, "beforeunload", () => {
        t2.notify({ reason: i.UNLOADING });
      }).stop;
      return () => {
        n2(), o();
      };
    });
  }, "e", 0, function(e2) {
    return (0, n.k)(i).includes(e2);
  }]);
}, 968678, (e) => {
  "use strict";
  let t;
  var n = e.i(291495), r = e.i(628872), i = e.i(602006), o = e.i(901721), s = e.i(568432), a = e.i(124385);
  let u = /* @__PURE__ */ new WeakMap();
  function c({ target: e2, parameters: [t2, n2] }) {
    u.set(e2, { state: "open", method: String(t2).toUpperCase(), url: (0, o.X)(String(n2)) });
  }
  function l({ target: e2 }) {
    let t2 = u.get(e2);
    t2 && (t2.isAborted = true);
  }
  e.s(["f", 0, function(e2) {
    var o2;
    return t || (o2 = e2, t = new r.S((e3) => {
      let { stop: t2 } = (0, n.m)(XMLHttpRequest.prototype, "open", c), { stop: r2 } = (0, n.m)(XMLHttpRequest.prototype, "send", (t3) => {
        !(function({ target: e4, handlingStack: t4 }, r3, o3) {
          let c2 = u.get(e4);
          if (!c2) return;
          c2.state = "start", c2.startClocks = (0, i.o)(), c2.isAborted = false, c2.xhr = e4, c2.handlingStack = t4;
          let l2 = false, { stop: d2 } = (0, n.m)(e4, "onreadystatechange", () => {
            e4.readyState === XMLHttpRequest.DONE && f();
          }), f = () => {
            p(), d2(), l2 || (l2 = true, c2.state = "complete", c2.duration = (0, i.G)(c2.startClocks.timeStamp, (0, i.J)()), c2.status = e4.status, o3.notify((0, s.P)(c2)));
          }, { stop: p } = (0, a.W)(r3, e4, "loadend", f);
          o3.notify(c2);
        })(t3, o2, e3);
      }, { computeHandlingStack: true }), { stop: d } = (0, n.m)(XMLHttpRequest.prototype, "abort", l);
      return () => {
        t2(), r2(), d();
      };
    })), t;
  }]);
}, 59418, (e) => {
  "use strict";
  var t = e.i(449305), n = e.i(921458);
  let r = ["chrome-extension://", "moz-extension://"];
  function i(e2) {
    return r.some((t2) => e2.includes(t2));
  }
  var o = e.i(793018);
  let s = "Running the Browser SDK in a Web extension content script is discouraged and will be forbidden in a future major release unless the `allowedTrackingOrigins` option is provided.";
  e.s(["f", 0, function(e2, a = "u" > typeof location ? location.origin : "", u = Error().stack) {
    let c = e2.allowedTrackingOrigins;
    if (!c) {
      if ((function(e3, t2 = "") {
        return !i(e3) && i(t2);
      })(a, u)) {
        t.s.warn(s);
        let e3 = (function(e4 = "") {
          for (let t2 of r) {
            let n2 = e4.match(RegExp(`${t2}[^/]+`));
            if (n2) return n2[0];
          }
        })(u);
        (0, o.Y)(s, { extensionUrl: e3 || "unknown" });
      }
      return true;
    }
    let l = (0, n.c)(c, a);
    return l || t.s.error("SDK initialized on a non-allowed domain."), l;
  }], 59418);
}, 867494, (e) => {
  "use strict";
  var t = e.i(12379), n = e.i(449305), r = e.i(602006), i = e.i(982067), o = e.i(548544), s = e.i(568432), a = e.i(484690), u = e.i(61555), c = e.i(59418), l = e.i(268562);
  function d(e2, t2) {
    return null == e2 || "string" == typeof e2 || (n.s.error(`${t2} must be defined as a string`), false);
  }
  function f(e2, t2) {
    return void 0 === e2 || !!(0, i.M)(e2) || (n.s.error(`${t2} Sample Rate should be a number between 0 and 100`), false);
  }
  e.s(["v", 0, { ALLOW: "allow", MASK: "mask", MASK_USER_INPUT: "mask-user-input" }, "y", 0, { ALL: "all", SAMPLED: "sampled" }, "S", 0, f, "z", 0, function(e2) {
    return { session_sample_rate: e2.sessionSampleRate, telemetry_sample_rate: e2.telemetrySampleRate, telemetry_configuration_sample_rate: e2.telemetryConfigurationSampleRate, telemetry_usage_sample_rate: e2.telemetryUsageSampleRate, use_before_send: !!e2.beforeSend, use_partitioned_cross_site_session_cookie: e2.usePartitionedCrossSiteSessionCookie, use_secure_session_cookie: e2.useSecureSessionCookie, use_proxy: !!e2.proxy, silent_multiple_init: e2.silentMultipleInit, track_session_across_subdomains: e2.trackSessionAcrossSubdomains, track_anonymous_user: e2.trackAnonymousUser, session_persistence: e2.sessionPersistence, allow_fallback_to_local_storage: !!e2.allowFallbackToLocalStorage, store_contexts_across_pages: !!e2.storeContextsAcrossPages, allow_untrusted_events: !!e2.allowUntrustedEvents, tracking_consent: e2.trackingConsent, use_allowed_tracking_origins: Array.isArray(e2.allowedTrackingOrigins) };
  }, "e", 0, function(e2) {
    var i2, p, m, g, v, y, b, h, S, w, _;
    return e2 && e2.clientToken ? void 0 === e2.allowedTrackingOrigins || Array.isArray(e2.allowedTrackingOrigins) ? (!(_ = e2.site) || "string" != typeof _ || /(datadog|ddog|datad0g|dd0g)/.test(_) || (n.s.error(`Site should be a valid Datadog site. ${n.Z} ${n.e}/getting_started/site/.`), 0)) && f(e2.sessionSampleRate, "Session") && f(e2.telemetrySampleRate, "Telemetry") && f(e2.telemetryConfigurationSampleRate, "Telemetry Configuration") && f(e2.telemetryUsageSampleRate, "Telemetry Usage") && d(e2.version, "Version") && d(e2.env, "Env") && d(e2.service, "Service") && (0, c.f)(e2) ? void 0 === e2.trackingConsent || (0, s.d)(u.e, e2.trackingConsent) ? { beforeSend: e2.beforeSend && (0, t.f)(e2.beforeSend, "beforeSend threw an error:"), sessionStoreStrategyType: (0, a.W)(e2), sessionSampleRate: null != (i2 = e2.sessionSampleRate) ? i2 : 100, telemetrySampleRate: null != (p = e2.telemetrySampleRate) ? p : 20, telemetryConfigurationSampleRate: null != (m = e2.telemetryConfigurationSampleRate) ? m : 5, telemetryUsageSampleRate: null != (g = e2.telemetryUsageSampleRate) ? g : 5, service: null != (v = e2.service) ? v : void 0, env: null != (y = e2.env) ? y : void 0, version: null != (b = e2.version) ? b : void 0, datacenter: null != (h = e2.datacenter) ? h : void 0, silentMultipleInit: !!e2.silentMultipleInit, allowUntrustedEvents: !!e2.allowUntrustedEvents, trackingConsent: null != (S = e2.trackingConsent) ? S : u.e.GRANTED, trackAnonymousUser: null == (w = e2.trackAnonymousUser) || w, storeContextsAcrossPages: !!e2.storeContextsAcrossPages, batchBytesLimit: 16 * o.A, eventRateLimiterThreshold: 3e3, maxTelemetryEventsPerPage: 15, flushTimeout: 30 * r.R, batchMessagesLimit: 50, messageBytesLimit: 256 * o.A, ...(0, l.W)(e2) } : void n.s.error('Tracking Consent should be either "granted" or "not-granted"') : void 0 : void n.s.error("Allowed Tracking Origins must be an array") : void n.s.error("Client Token is not configured, we will not send any data.");
  }]);
}, 421243, (e) => {
  "use strict";
  var t = e.i(449305);
  function n(e2, n2) {
    var i;
    let o = n2 ? `${e2}:${n2}` : e2;
    return (o.length > 200 || (i = o, (function() {
      try {
        return RegExp("[\\p{Ll}]", "u"), true;
      } catch (e3) {
        return false;
      }
    })() && RegExp("[^\\p{Ll}\\p{Lo}0-9_:./-]", "u").test(i))) && t.s.warn(`Tag ${o} doesn't meet tag requirements and will be sanitized. ${t.Z} ${t.e}/getting_started/tagging/#defining-tags`), r(o);
  }
  function r(e2) {
    return e2.replace(/,/g, "_");
  }
  e.s(["A", 0, n, "z", 0, function(e2) {
    let { env: t2, service: r2, version: i, datacenter: o } = e2, s = [n("sdk_version", "6.18.0")];
    return t2 && s.push(n("env", t2)), r2 && s.push(n("service", r2)), i && s.push(n("version", i)), o && s.push(n("datacenter", o)), s;
  }, "Y", 0, r]);
}, 268562, 279710, (e) => {
  "use strict";
  var t = e.i(93258), n = e.i(602006), r = e.i(901721), i = e.i(328861);
  function o(e2, t2) {
    let o2 = (function(e3, t3) {
      let n2 = `/api/v2/${t3}`, i2 = e3.proxy;
      if ("string" == typeof i2) {
        let e4 = (0, r.X)(i2);
        return (t4) => `${e4}?ddforward=${encodeURIComponent(`${n2}?${t4}`)}`;
      }
      if ("function" == typeof i2) return (e4) => i2({ path: n2, parameters: e4 });
      let o3 = s(t3, e3);
      return (e4) => `https://${o3}${n2}?${e4}`;
    })(e2, t2);
    return { build: (r2, s2) => o2((function({ clientToken: e3, internalAnalyticsSubdomain: t3 }, r3, o3, { retry: s3, encoding: a }) {
      let u = ["ddsource=browser", `dd-api-key=${e3}`, `dd-evp-origin-version=${encodeURIComponent("6.18.0")}`, "dd-evp-origin=browser", `dd-request-id=${(0, i.o)()}`];
      return a && u.push(`dd-evp-encoding=${a}`), "rum" === r3 && (u.push(`batch_time=${(0, n.J)()}`, `_dd.api=${o3}`), s3 && u.push(`_dd.retry_count=${s3.count}`, `_dd.retry_after=${s3.lastFailureStatus}`)), t3 && u.reverse(), u.join("&");
    })(e2, t2, r2, s2)), trackType: t2 };
  }
  function s(e2, n2) {
    let { site: r2 = t.Z, internalAnalyticsSubdomain: i2 } = n2;
    if ("logs" === e2 && n2.usePciIntake && r2 === t.Z) return t.I;
    if (i2 && r2 === t.Z) return `${i2}.${t.Z}`;
    if (r2 === t.Y) return `http-intake.logs.${r2}`;
    let o2 = r2.split("."), s2 = o2.pop();
    return `browser-intake-${o2.join("-")}.${s2}`;
  }
  e.s(["g", 0, s, "p", 0, o], 279710), e.s(["W", 0, function(e2) {
    var n2;
    let r2 = e2.site || t.Z, i2 = { logsEndpointBuilder: o(n2 = e2, "logs"), rumEndpointBuilder: o(n2, "rum"), profilingEndpointBuilder: o(n2, "profile"), sessionReplayEndpointBuilder: o(n2, "replay"), exposuresEndpointBuilder: o(n2, "exposures") };
    return { replica: (function(e3) {
      if (!e3.replica) return;
      let n3 = { ...e3, site: t.Z, clientToken: e3.replica.clientToken }, r3 = { logsEndpointBuilder: o(n3, "logs"), rumEndpointBuilder: o(n3, "rum") };
      return { applicationId: e3.replica.applicationId, ...r3 };
    })(e2), site: r2, ...i2 };
  }, "j", 0, function(e2) {
    return t.a.every((t2) => e2.includes(t2));
  }], 268562);
}, 242958, (e) => {
  "use strict";
  var t = e.i(797719), n = e.i(628872), r = e.i(449305), i = e.i(38464), o = e.i(287555), s = e.i(271019), a = e.i(592568), u = e.i(256721), c = e.i(931675), l = e.i(602006);
  let d = {};
  e.s(["f", 0, function(e2) {
    let f = e2.map((e3) => {
      var f2;
      return d[e3] || (d[e3] = (f2 = e3, new n.S((e4) => {
        let n2 = r.P[f2];
        return r.P[f2] = (...d2) => {
          n2.apply(console, d2);
          let p = (0, c.c)("console error");
          (0, i.G)(() => {
            e4.notify((function(e5, n3, i2) {
              let d3 = e5.map((e6) => {
                var n4;
                return "string" == typeof (n4 = e6) ? (0, o.f)(n4) : (0, t.b)(n4) ? (0, c.t)((0, u.E)(n4)) : (0, s.x)((0, o.f)(n4), void 0, 2);
              }).join(" ");
              if (n3 === r.T.error) {
                let r2 = e5.find(t.b), o2 = (0, t.K)({ originalError: r2, handlingStack: i2, startClocks: (0, l.o)(), source: a.f.CONSOLE, handling: "handled", nonErrorPrefix: "Provided", useFallbackStack: false });
                return o2.message = d3, { api: n3, message: d3, handlingStack: i2, error: o2 };
              }
              return { api: n3, message: d3, error: void 0, handlingStack: i2 };
            })(d2, f2, p));
          });
        }, () => {
          r.P[f2] = n2;
        };
      }))), d[e3];
    });
    return (0, n.R)(...f);
  }]);
}, 595649, (e) => {
  "use strict";
  var t = e.i(328275), n = e.i(287555), r = e.i(628872), i = e.i(449305), o = e.i(57329);
  function s(e2, t2, n2) {
    let r2 = { ...e2 };
    for (let [e3, { required: o2, type: s2 }] of Object.entries(t2)) "string" !== s2 || a(r2[e3]) || (r2[e3] = String(r2[e3])), o2 && a(r2[e3]) && i.s.warn(`The property ${e3} of ${n2} is required; context will not be sent to the intake.`);
    return r2;
  }
  function a(e2) {
    return null == e2 || "" === e2;
  }
  e.s(["f", 0, function(e2 = "", { propertiesConfig: a2 = {} } = {}) {
    let u = {}, c = new r.S(), l = { getContext: () => (0, t.F)(u), setContext: (t2) => {
      let r2;
      ((r2 = "object" === (0, o.f)(t2)) || i.s.error("Unsupported context:", t2), r2) ? u = (0, n.f)(s(t2, a2, e2)) : l.clearContext(), c.notify();
    }, setContextProperty: (t2, r2) => {
      u = (0, n.f)(s({ ...u, [t2]: r2 }, a2, e2)), c.notify();
    }, removeContextProperty: (t2) => {
      delete u[t2], s(u, a2, e2), c.notify();
    }, clearContext: () => {
      u = {}, c.notify();
    }, changeObservable: c };
    return l;
  }], 595649);
}, 175339, (e) => {
  "use strict";
  var t = e.i(124385), n = e.i(328275), r = e.i(568432);
  let i = [];
  e.s(["f", 0, function(e2, o, s, a) {
    var u, c;
    let l = (u = s, c = a, `_dd_c_${u}_${c}`);
    i.push((0, t.W)(e2, window, "storage", ({ key: e3 }) => {
      l === e3 && o.setContext(f());
    })), o.changeObservable.subscribe(function() {
      localStorage.setItem(l, JSON.stringify(o.getContext()));
    });
    let d = (0, n.i)(f(), o.getContext());
    function f() {
      let e3 = localStorage.getItem(l);
      return e3 ? JSON.parse(e3) : {};
    }
    (0, r.n)(d) || o.setContext(d);
  }]);
}, 754614, 110977, 815806, (e) => {
  "use strict";
  var t = e.i(175339), n = e.i(401017), r = e.i(568432), i = e.i(595649);
  function o() {
    return (0, i.f)("account", { propertiesConfig: { id: { type: "string", required: true }, name: { type: "string" } } });
  }
  function s() {
    return (0, i.f)("global context");
  }
  function a() {
    return (0, i.f)("user", { propertiesConfig: { id: { type: "string" }, name: { type: "string" }, email: { type: "string" } } });
  }
  e.s(["M", 0, o, "w", 0, function(e2, i2, s2) {
    let a2 = o();
    return i2.storeContextsAcrossPages && (0, t.f)(i2, a2, s2, 4), e2.register(0, () => {
      let e3 = a2.getContext();
      return (0, r.n)(e3) || !e3.id ? n.Y : { account: e3 };
    }), a2;
  }], 754614), e.s(["c", 0, s, "x", 0, function(e2, n2, r2, i2) {
    let o2 = s();
    return n2.storeContextsAcrossPages && (0, t.f)(n2, o2, r2, 2), e2.register(0, () => {
      let e3 = o2.getContext();
      return i2 ? { context: e3 } : e3;
    }), o2;
  }], 110977), e.s(["P", 0, a, "x", 0, function(e2, i2, o2, s2) {
    let u = a();
    return i2.storeContextsAcrossPages && (0, t.f)(i2, u, s2, 1), e2.register(0, ({ eventType: e3, startTime: t2 }) => {
      let s3 = u.getContext(), a2 = o2.findTrackedSession(t2);
      return (a2 && a2.anonymousId && !s3.anonymous_id && i2.trackAnonymousUser && (s3.anonymous_id = a2.anonymousId), (0, r.n)(s3)) ? n.Y : { type: e3, usr: s3 };
    }), e2.register(1, ({ startTime: e3 }) => {
      var t2;
      return { anonymous_id: null == (t2 = o2.findTrackedSession(e3)) ? void 0 : t2.anonymousId };
    }), u;
  }], 815806);
}, 797719, 563746, 271019, 287555, 256721, 931675, 568432, 191819, 93258, (e) => {
  "use strict";
  let t;
  var n, r, i = e.i(449305), o = e.i(548544), s = e.i(442504);
  function a() {
  }
  function u(e2, t2, n2) {
    if ("object" != typeof e2 || null === e2) return JSON.stringify(e2);
    let r2 = c(Object.prototype), i2 = c(Array.prototype), o2 = c(Object.getPrototypeOf(e2)), s2 = c(e2);
    try {
      return JSON.stringify(e2, t2, n2);
    } catch (e3) {
      return "<error: unable to serialize object>";
    } finally {
      r2(), i2(), o2(), s2();
    }
  }
  function c(e2) {
    let t2 = e2.toJSON;
    return t2 ? (delete e2.toJSON, () => {
      e2.toJSON = t2;
    }) : a;
  }
  e.s(["z", 0, a, "N", 0, function(e2, t2, n2) {
    let r2, i2, o2 = !n2 || void 0 === n2.leading || n2.leading, a2 = !n2 || void 0 === n2.trailing || n2.trailing, u2 = false;
    return { throttled: (...n3) => {
      if (u2) {
        r2 = n3;
        return;
      }
      o2 ? e2(...n3) : r2 = n3, u2 = true, i2 = (0, s.Q)(() => {
        a2 && r2 && e2(...r2), u2 = false, r2 = void 0;
      }, t2);
    }, cancel: () => {
      (0, s.z)(i2), u2 = false, r2 = void 0;
    } };
  }], 563746), e.s(["T", 0, c, "x", 0, u], 271019);
  let l = 220 * o.A;
  function d(e2, t2 = l) {
    let n2 = c(Object.prototype), r2 = c(Array.prototype), i2 = [], o2 = /* @__PURE__ */ new WeakMap(), s2 = f(e2, "$", void 0, i2, o2), a2 = JSON.stringify(s2), u2 = a2 ? a2.length : 0;
    if (u2 > t2) return void p(t2, "discarded", e2);
    for (; i2.length > 0 && u2 < t2; ) {
      let n3 = i2.shift(), r3 = 0;
      if (Array.isArray(n3.source)) for (let s3 = 0; s3 < n3.source.length; s3++) {
        let a3 = f(n3.source[s3], n3.path, s3, i2, o2);
        if (void 0 !== a3 ? u2 += JSON.stringify(a3).length : u2 += 4, u2 += r3, r3 = 1, u2 > t2) {
          p(t2, "truncated", e2);
          break;
        }
        n3.target[s3] = a3;
      }
      else for (let s3 in n3.source) if (Object.prototype.hasOwnProperty.call(n3.source, s3)) {
        let a3 = f(n3.source[s3], n3.path, s3, i2, o2);
        if (void 0 !== a3 && (u2 += JSON.stringify(a3).length + r3 + s3.length + 3, r3 = 1), u2 > t2) {
          p(t2, "truncated", e2);
          break;
        }
        n3.target[s3] = a3;
      }
    }
    return n2(), r2(), s2;
  }
  function f(e2, t2, n2, r2, i2) {
    let o2 = (function(e3) {
      if (e3 && "function" == typeof e3.toJSON) try {
        return e3.toJSON();
      } catch (e4) {
      }
      return e3;
    })(e2);
    if (!o2 || "object" != typeof o2) {
      var s2;
      return "bigint" == typeof (s2 = o2) ? `[BigInt] ${s2.toString()}` : "function" == typeof s2 ? `[Function] ${s2.name || "unknown"}` : "symbol" == typeof s2 ? `[Symbol] ${s2.description || s2.toString()}` : s2;
    }
    let a2 = (function e3(t3) {
      try {
        if (t3 instanceof Event) {
          var n3;
          return { type: (n3 = t3).type, isTrusted: n3.isTrusted, currentTarget: n3.currentTarget ? e3(n3.currentTarget) : null, target: n3.target ? e3(n3.target) : null };
        }
        if (t3 instanceof RegExp) return `[RegExp] ${t3.toString()}`;
        let r3 = Object.prototype.toString.call(t3).match(/\[object (.*)\]/);
        if (r3 && r3[1]) return `[${r3[1]}]`;
      } catch (e4) {
      }
      return "[Unserializable]";
    })(o2);
    if ("[Object]" !== a2 && "[Array]" !== a2 && "[Error]" !== a2) return a2;
    if (i2.has(e2)) return `[Reference seen at ${i2.get(e2)}]`;
    let u2 = void 0 !== n2 ? `${t2}.${n2}` : t2, c2 = Array.isArray(o2) ? [] : {};
    return i2.set(e2, u2), r2.push({ source: o2, target: c2, path: u2 }), c2;
  }
  function p(e2, t2, n2) {
    i.s.warn(`The data provided has been ${t2} as it is over the limit of ${e2} characters:`, n2);
  }
  function m(e2) {
    var n2, r2;
    let i2 = [], o2 = T(e2, "stack"), s2 = String(e2);
    if (o2 && o2.startsWith(s2) && (o2 = o2.slice(s2.length)), o2 && o2.split("\n").forEach((e3) => {
      let t2 = (function(e4) {
        let t3 = y.exec(e4);
        if (!t3) return;
        let n3 = t3[2] && 0 === t3[2].indexOf("native"), r3 = t3[2] && 0 === t3[2].indexOf("eval"), i3 = b.exec(t3[2]);
        return r3 && i3 && (t3[2] = i3[1], t3[3] = i3[2], t3[4] = i3[3]), { args: n3 ? [t3[2]] : [], column: t3[4] ? +t3[4] : void 0, func: t3[1] || "?", line: t3[3] ? +t3[3] : void 0, url: n3 ? void 0 : t3[2] };
      })(e3) || (function(e4) {
        let t3 = h.exec(e4);
        if (t3) return { args: [], column: t3[3] ? +t3[3] : void 0, func: "?", line: t3[2] ? +t3[2] : void 0, url: t3[1] };
      })(e3) || (function(e4) {
        let t3 = S.exec(e4);
        if (t3) return { args: [], column: t3[4] ? +t3[4] : void 0, func: t3[1] || "?", line: +t3[3], url: t3[2] };
      })(e3) || (function(e4) {
        let t3 = w.exec(e4);
        if (!t3) return;
        let n3 = t3[3] && t3[3].indexOf(" > eval") > -1, r3 = _.exec(t3[3]);
        return n3 && r3 && (t3[3] = r3[1], t3[4] = r3[2], t3[5] = void 0), { args: t3[2] ? t3[2].split(",") : [], column: t3[5] ? +t3[5] : void 0, func: t3[1] || "?", line: t3[4] ? +t3[4] : void 0, url: t3[3] };
      })(e3);
      t2 && (!t2.func && t2.line && (t2.func = "?"), i2.push(t2));
    }), i2.length > 0 && (function() {
      if (void 0 !== t) return t;
      let [e3, n3] = [class extends Error {
        constructor() {
          super(), this.name = "Error";
        }
      }, Error].map((e4) => new e4());
      return t = A(Object.getPrototypeOf(e3)) && n3.stack !== e3.stack;
    })() && e2 instanceof Error) {
      let t2 = [], o3 = e2;
      for (; (o3 = Object.getPrototypeOf(o3)) && A(o3); ) {
        let e3 = (null == (n2 = o3.constructor) ? void 0 : n2.name) || "?";
        t2.push(e3);
      }
      for (let e3 = t2.length - 1; e3 >= 0 && (null == (r2 = i2[0]) ? void 0 : r2.func) === t2[e3]; e3--) i2.shift();
    }
    return { message: T(e2, "message"), name: T(e2, "name"), stack: i2 };
  }
  e.s(["f", 0, d], 287555);
  let g = "((?:file|https?|blob|chrome-extension|electron|native|eval|webpack|snippet|<anonymous>|\\w+\\.|\\/).*?)", v = "(?::(\\d+))", y = RegExp(`^\\s*at (.*?) ?\\(${g}${v}?${v}?\\)?\\s*$`, "i"), b = RegExp(`\\((\\S*)${v}${v}\\)`), h = RegExp(`^\\s*at ?${g}${v}?${v}??\\s*$`, "i"), S = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i, w = /^\s*(.*?)(?:\((.*?)\))?(?:(?:(?:^|@)((?:file|https?|blob|chrome|webpack|resource|capacitor|\[native).*?|[^@]*bundle|\[wasm code\])(?::(\d+))?(?::(\d+))?)|@)\s*$/i, _ = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
  function T(e2, t2) {
    if ("object" != typeof e2 || !e2 || !(t2 in e2)) return;
    let n2 = e2[t2];
    return "string" == typeof n2 ? n2 : void 0;
  }
  let E = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?([\s\S]*)$/;
  function A(e2) {
    return String(e2.constructor).startsWith("class ");
  }
  e.s(["E", 0, m, "c", 0, function(e2, t2, n2, r2) {
    var i2;
    let o2, s2;
    if (void 0 === t2) return;
    let { name: a2, message: u2 } = (i2 = e2, "[object String]" === {}.toString.call(i2) && ([, o2, s2] = E.exec(i2)), { name: o2, message: s2 });
    return { name: a2, message: u2, stack: [{ url: t2, column: r2, line: n2 }] };
  }], 256721);
  var C = e.i(38464);
  function R(e2) {
    let t2 = I(e2);
    return e2.stack.forEach((e3) => {
      let n2 = "?" === e3.func ? "<anonymous>" : e3.func, r2 = e3.args && e3.args.length > 0 ? `(${e3.args.join(", ")})` : "", i2 = e3.line ? `:${e3.line}` : "", o2 = e3.line && e3.column ? `:${e3.column}` : "";
      t2 += `
  at ${n2}${r2} @ ${e3.url}${i2}${o2}`;
    }), t2;
  }
  function I(e2) {
    return `${e2.name || "Error"}: ${e2.message}`;
  }
  e.s(["c", 0, function(e2) {
    let t2, n2 = Error(e2);
    return n2.name = "HandlingStack", (0, C.G)(() => {
      let e3 = m(n2);
      e3.stack = e3.stack.slice(2), t2 = R(e3);
    }), t2;
  }, "t", 0, I, "n", 0, R], 931675);
  let x = "No stack, consider using an instance of Error";
  function O(e2) {
    return e2 instanceof Error || "[object Error]" === Object.prototype.toString.call(e2);
  }
  function k(e2, t2) {
    return Object.keys(e2).some((n2) => e2[n2] === t2);
  }
  e.s(["Z", 0, x, "K", 0, function({ stackTrace: e2, originalError: t2, handlingStack: n2, componentStack: r2, startClocks: i2, nonErrorPrefix: o2, useFallbackStack: s2 = true, source: a2, handling: c2 }) {
    var l2, f2, p2, g2, v2;
    let y2 = O(t2);
    return !e2 && y2 && (e2 = m(t2)), { startClocks: i2, source: a2, handling: c2, handlingStack: n2, componentStack: r2, originalError: t2, type: e2 ? e2.name : void 0, message: (l2 = e2, f2 = y2, p2 = o2, g2 = t2, (null == l2 ? void 0 : l2.message) && (null == l2 ? void 0 : l2.name) ? l2.message : f2 ? "Empty message" : `${p2} ${u(d(g2))}`), stack: e2 ? R(e2) : s2 ? x : void 0, causes: y2 ? (function(e3, t3) {
      let n3 = e3, r3 = [];
      for (; O(null == n3 ? void 0 : n3.cause) && r3.length < 10; ) {
        let e4 = m(n3.cause);
        r3.push({ message: n3.cause.message, source: t3, type: null == e4 ? void 0 : e4.name, stack: e4 && R(e4) }), n3 = n3.cause;
      }
      return r3.length ? r3 : void 0;
    })(t2, a2) : void 0, fingerprint: O(v2 = t2) && "dd_fingerprint" in v2 ? String(v2.dd_fingerprint) : void 0, context: (function(e3) {
      if (null !== e3 && "object" == typeof e3 && "dd_context" in e3) return e3.dd_context;
    })(t2) };
  }, "x", 0, function(e2) {
    var t2;
    return null == (t2 = /@ (.+)/.exec(e2)) ? void 0 : t2[1];
  }, "b", 0, O], 797719), e.s(["n", 0, function(e2) {
    return 0 === Object.keys(e2).length;
  }, "A", 0, function(e2, t2) {
    let n2 = {};
    for (let r2 of Object.keys(e2)) n2[r2] = t2(e2[r2]);
    return n2;
  }, "d", 0, k, "P", 0, function(e2) {
    return { ...e2 };
  }], 568432), (n = r || (r = {})).TRACK_INTAKE_REQUESTS = "track_intake_requests", n.WRITABLE_RESOURCE_GRAPHQL = "writable_resource_graphql";
  let N = /* @__PURE__ */ new Set();
  e.s(["J", 0, r, "Y", 0, function() {
    return N;
  }, "N", 0, function(e2) {
    Array.isArray(e2) && e2.filter((e3) => k(r, e3)).forEach((e3) => {
      N.add(e3);
    });
  }, "M", 0, function(e2) {
    return N.has(e2);
  }], 191819), e.s(["H", 0, "datadoghq.eu", "Y", 0, "dd0g-gov.com", "f", 0, "datad0g.com", "Z", 0, "datadoghq.com", "d", 0, "ddog-gov.com", "a", 0, ["ddsource", "dd-api-key", "dd-request-id"], "I", 0, "pci.browser-intake-datadoghq.com"], 93258);
}, 345501, 376426, (e) => {
  "use strict";
  var t = e.i(931675), n = e.i(38464), r = e.i(628872), i = e.i(124385), o = e.i(328861), s = e.i(592568), a = e.i(602006);
  let u = { intervention: "intervention", deprecation: "deprecation", cspViolation: "csp_violation" };
  function c(e2) {
    return { startClocks: (0, a.o)(), source: s.f.REPORT, handling: "unhandled", ...e2 };
  }
  function l(e2, n2, r2, i2, o2) {
    return r2 ? (0, t.n)({ name: e2, message: n2, stack: [{ func: "?", url: r2, line: null != i2 ? i2 : void 0, column: null != o2 ? o2 : void 0 }] }) : void 0;
  }
  e.s(["$", 0, u, "w", 0, function(e2, t2) {
    var s2, a2;
    let d2 = [];
    t2.includes(u.cspViolation) && d2.push((s2 = e2, new r.S((e3) => {
      let { stop: t3 } = (0, i.W)(s2, document, "securitypolicyviolation", (t4) => {
        var n2;
        let r2;
        e3.notify((n2 = t4, r2 = `'${n2.blockedURI}' blocked by '${n2.effectiveDirective}' directive`, c({ type: n2.effectiveDirective, message: `${u.cspViolation}: ${r2}`, originalError: n2, csp: { disposition: n2.disposition }, stack: l(n2.effectiveDirective, n2.originalPolicy ? `${r2} of the policy "${(0, o.C)(n2.originalPolicy, 100, "...")}"` : "no policy", n2.sourceFile, n2.lineNumber, n2.columnNumber) })));
      });
      return t3;
    })));
    let f2 = t2.filter((e3) => e3 !== u.cspViolation);
    return f2.length && d2.push((a2 = f2, new r.S((e3) => {
      if (!window.ReportingObserver) return;
      let t3 = (0, n.l)((t4, n2) => t4.forEach((t5) => e3.notify((function(e4) {
        let { type: t6, body: n3 } = e4;
        return c({ type: n3.id, message: `${t6}: ${n3.message}`, originalError: e4, stack: l(n3.id, n3.message, n3.sourceFile, n3.lineNumber, n3.columnNumber) });
      })(t5)))), r2 = new window.ReportingObserver(t3, { types: a2, buffered: true });
      return r2.observe(), () => {
        r2.disconnect();
      };
    }))), (0, r.R)(...d2);
  }], 345501);
  var d = e.i(774557);
  function f() {
    let e2 = window._DATADOG_SYNTHETICS_PUBLIC_ID || (0, d.P)("datadog-synthetics-public-id");
    return "string" == typeof e2 ? e2 : void 0;
  }
  function p() {
    let e2 = window._DATADOG_SYNTHETICS_RESULT_ID || (0, d.P)("datadog-synthetics-result-id");
    return "string" == typeof e2 ? e2 : void 0;
  }
  e.s(["K", 0, p, "n", 0, f, "P", 0, function() {
    return !!(f() && p());
  }, "j", 0, function() {
    return !!(window._DATADOG_SYNTHETICS_INJECTS_RUM || (0, d.P)("datadog-synthetics-injects-rum"));
  }], 376426);
}, 633673, (e) => {
  "use strict";
  let t = { DOCUMENT: "document", XHR: "xhr", BEACON: "beacon", FETCH: "fetch", CSS: "css", JS: "js", IMAGE: "image", FONT: "font", MEDIA: "media", OTHER: "other" }, n = { FETCH: t.FETCH, XHR: t.XHR };
  e.s(["$", 0, n, "x", 0, t]);
}, 543757, (e) => {
  "use strict";
  var t = e.i(602006);
  let n = 4 * t.n, r = 15 * t._, i = t.S;
  e.s(["H", 0, i, "e", 0, r, "S", 0, "0", "d", 0, n, "Y", 0, { COOKIE: "cookie", LOCAL_STORAGE: "local-storage" }]);
}, 308823, 275056, (e) => {
  "use strict";
  var t = e.i(628872), n = e.i(619623), r = e.i(602006), i = e.i(124385), o = e.i(442504), s = e.i(793018), a = e.i(376426), u = e.i(774557), c = e.i(543757), l = e.i(484690), d = e.i(270599);
  let f = r._, p = c.d, m = [];
  async function g() {
    let e2 = (0, d.G)(), t2 = [];
    t2 = "cookieStore" in window ? await window.cookieStore.getAll("_dd_s") : document.cookie.split(/\s*;\s*/).filter((e3) => e3.startsWith("_dd_s")), (0, s.Y)("Unexpected session state", { session: e2, isSyntheticsTest: (0, a.P)(), createdTimestamp: null == e2 ? void 0 : e2.created, expireTimestamp: null == e2 ? void 0 : e2.expire, cookie: { count: t2.length, domain: (0, u.V)(), ...t2 }, currentDomain: `${window.location.protocol}//${window.location.hostname}` });
  }
  e.s(["f", 0, function(e2, s2, a2, u2) {
    let d2 = new t.S(), v2 = new t.S(), y = (0, l.p)(e2.sessionStoreStrategyType, e2, s2, a2);
    m.push(() => y.stop());
    let b = (0, n.f)({ expireDelay: p });
    function h() {
      let e3 = y.getSession();
      return e3 ? { id: e3.id, trackingType: e3[s2], isReplayForced: !!e3.forcedReplay, anonymousId: e3.anonymousId } : (g().catch(() => void 0), { id: "invalid", trackingType: c.S, isReplayForced: false, anonymousId: void 0 });
    }
    return m.push(() => b.stop()), y.renewObservable.subscribe(() => {
      b.add(h(), (0, r.H)()), d2.notify();
    }), y.expireObservable.subscribe(() => {
      v2.notify(), b.closeActive((0, r.H)());
    }), y.expandOrRenewSession(), b.add(h(), (0, r.t)().relative), u2.observable.subscribe(() => {
      u2.isGranted() ? y.expandOrRenewSession() : y.expire();
    }), (function(e3, t2) {
      let { stop: n2 } = (0, i.U)(e3, window, ["click", "touchstart", "keydown", "scroll"], t2, { capture: true, passive: true });
      m.push(n2);
    })(e2, () => {
      u2.isGranted() && y.expandOrRenewSession();
    }), (function(e3, t2) {
      let n2 = () => {
        "visible" === document.visibilityState && t2();
      }, { stop: r2 } = (0, i.W)(e3, document, "visibilitychange", n2);
      m.push(r2);
      let s3 = (0, o.y)(n2, f);
      m.push(() => {
        (0, o.x)(s3);
      });
    })(e2, () => y.expandSession()), (function(e3, t2) {
      let { stop: n2 } = (0, i.W)(e3, window, "resume", t2, { capture: true });
      m.push(n2);
    })(e2, () => y.restartSession()), { findSession: (e3, t2) => b.find(e3, t2), renewObservable: d2, expireObservable: v2, sessionStateUpdateObservable: y.sessionStateUpdateObservable, expire: y.expire, updateSessionState: y.updateSessionState };
  }], 308823);
  var v = e.i(592568);
  e.s(["f", 0, function(e2, t2, n2) {
    let i2 = 0, s2 = false;
    return { isLimitReached() {
      if (0 === i2 && (0, o.Q)(() => {
        i2 = 0;
      }, r._), (i2 += 1) <= t2 || s2) return s2 = false, false;
      if (i2 === t2 + 1) {
        s2 = true;
        try {
          n2({ message: `Reached max number of ${e2}s by minute: ${t2}`, source: v.f.AGENT, startClocks: (0, r.o)() });
        } finally {
          s2 = false;
        }
      }
      return true;
    } };
  }], 275056);
}, 484690, 270599, (e) => {
  "use strict";
  let t;
  var n = e.i(442504), r = e.i(628872), i = e.i(602006), o = e.i(563746), s = e.i(328861), a = e.i(449305), u = e.i(989584), c = e.i(774557), l = e.i(669702), d = e.i(568432), f = e.i(103067), p = e.i(543757);
  let m = /^([a-zA-Z]+)=([a-z0-9-]+)$/;
  function g(e2, t2) {
    let n2 = { isExpired: "1" };
    return t2.trackAnonymousUser && ((null == e2 ? void 0 : e2.anonymousId) ? n2.anonymousId = null == e2 ? void 0 : e2.anonymousId : n2.anonymousId = (0, s.o)()), n2;
  }
  function v(e2) {
    return (0, d.n)(e2);
  }
  function y(e2) {
    var t2;
    return void 0 !== e2.isExpired || !((void 0 === (t2 = e2).created || (0, i.C)() - Number(t2.created) < p.d) && (void 0 === t2.expire || (0, i.C)() < Number(t2.expire)));
  }
  function b(e2) {
    e2.expire = String((0, i.C)() + p.e);
  }
  function h(e2) {
    return (0, f._)(e2).map(([e3, t2]) => "anonymousId" === e3 ? `aid=${t2}` : `${e3}=${t2}`).join("&");
  }
  function S(e2) {
    let t2 = {};
    return e2 && (-1 !== e2.indexOf("&") || m.test(e2)) && e2.split("&").forEach((e3) => {
      let n2 = m.exec(e3);
      if (null !== n2) {
        let [, e4, r2] = n2;
        "aid" === e4 ? t2.anonymousId = r2 : t2[e4] = r2;
      }
    }), t2;
  }
  function w(e2) {
    var t2;
    let n2, r2 = ((n2 = {}).secure = !!(t2 = e2).useSecureSessionCookie || !!t2.usePartitionedCrossSiteSessionCookie, n2.crossSite = !!t2.usePartitionedCrossSiteSessionCookie, n2.partitioned = !!t2.usePartitionedCrossSiteSessionCookie, t2.trackSessionAcrossSubdomains && (n2.domain = (0, c.V)()), n2);
    return (0, c.h)(r2) ? { type: p.Y.COOKIE, cookieOptions: r2 } : void 0;
  }
  function _(e2, t2) {
    let n2 = { isLockEnabled: (0, u.d)(), persistSession: (n3) => T(t2, e2, n3, p.e), retrieveSession: E, expireSession: (n3) => T(t2, e2, g(n3, e2), p.d) };
    if (!(0, c.P)(l.f)) {
      let e3 = (0, c.P)("_dd"), t3 = (0, c.P)("_dd_r"), r2 = (0, c.P)("_dd_l"), i2 = {};
      e3 && (i2.id = e3), r2 && /^[01]$/.test(r2) && (i2.logs = r2), t3 && /^[012]$/.test(t3) && (i2.rum = t3), v(i2) || (b(i2), n2.persistSession(i2));
    }
    return n2;
  }
  function T(e2, t2, n2, r2) {
    (0, c.d)(l.f, h(n2), t2.trackAnonymousUser ? p.H : r2, e2);
  }
  function E() {
    return S((0, c.Z)(l.f));
  }
  function A() {
    try {
      let e2 = (0, s.o)(), t2 = `_dd_test_${e2}`;
      localStorage.setItem(t2, e2);
      let n2 = localStorage.getItem(t2);
      return localStorage.removeItem(t2), e2 === n2 ? { type: p.Y.LOCAL_STORAGE } : void 0;
    } catch (e2) {
      return;
    }
  }
  function C(e2) {
    localStorage.setItem(l.f, h(e2));
  }
  function R() {
    return S(localStorage.getItem(l.f));
  }
  e.s(["A", 0, _, "G", 0, E, "a", 0, w], 270599);
  var I = e.i(793018);
  let x = i.R, O = [];
  function k(e2, n2, r2 = 0) {
    var o2;
    let a2, { isLockEnabled: u2, persistSession: c2, expireSession: l2 } = n2, d2 = (e3) => c2({ ...e3, lock: a2 }), f2 = () => {
      let { lock: e3, ...t2 } = n2.retrieveSession();
      return { session: t2, lock: e3 && !(function(e4) {
        let [, t3] = e4.split("--");
        return !t3 || (0, i.G)(Number(t3), (0, i.J)()) > x;
      })(e3) ? e3 : void 0 };
    };
    if (t || (t = e2), e2 !== t) return void O.push(e2);
    if (u2 && r2 >= 100) {
      (0, I.Y)("Aborted session operation after max lock retries", { currentStore: f2() }), L(n2);
      return;
    }
    let p2 = f2();
    if (u2 && (p2.lock || (a2 = (0, s.o)() + "--" + (0, i.J)(), d2(p2.session), (p2 = f2()).lock !== a2))) return void N(e2, n2, r2);
    let m2 = e2.process(p2.session);
    if (u2 && (p2 = f2()).lock !== a2) return void N(e2, n2, r2);
    if (m2 && (y(m2) ? l2(m2) : (b(m2), u2 ? d2(m2) : c2(m2))), u2 && !(m2 && y(m2))) {
      if ((p2 = f2()).lock !== a2) return void N(e2, n2, r2);
      c2(p2.session), m2 = p2.session;
    }
    null == (o2 = e2.after) || o2.call(e2, m2 || p2.session), L(n2);
  }
  function N(e2, t2, r2) {
    (0, n.Q)(() => {
      k(e2, t2, r2 + 1);
    }, 10);
  }
  function L(e2) {
    t = void 0;
    let n2 = O.shift();
    n2 && k(n2, e2);
  }
  let M = i.R;
  e.s(["W", 0, function(e2) {
    switch (e2.sessionPersistence) {
      case p.Y.COOKIE:
        return w(e2);
      case p.Y.LOCAL_STORAGE:
        return A();
      case void 0: {
        let t2 = w(e2);
        return !t2 && e2.allowFallbackToLocalStorage && (t2 = A()), t2;
      }
      default:
        a.s.error(`Invalid session persistence '${String(e2.sessionPersistence)}'`);
    }
  }, "p", 0, function(e2, t2, a2, u2, c2 = (function(e3, t3) {
    return e3.type === p.Y.COOKIE ? _(t3, e3.cookieOptions) : { isLockEnabled: false, persistSession: C, retrieveSession: R, expireSession: (e4) => {
      C(g(e4, t3));
    } };
  })(e2, t2)) {
    let l2, d2 = new r.S(), f2 = new r.S(), m2 = new r.S(), b2 = (0, n.y)(function() {
      let e3 = c2.retrieveSession();
      y(e3) ? k({ process: (e4) => y(e4) ? g(e4, t2) : void 0, after: w2 }, c2) : w2(e3);
    }, M);
    T2();
    let { throttled: h2, cancel: S2 } = (0, o.N)(() => {
      k({ process: (e3) => {
        if (v(e3)) return;
        let t3 = w2(e3);
        return (function(e4) {
          if (v(e4)) return;
          let t4 = u2(e4[a2]);
          e4[a2] = t4, delete e4.isExpired, t4 === p.S || e4.id || (e4.id = (0, s.o)(), e4.created = String((0, i.C)()));
        })(t3), t3;
      }, after: (e3) => {
        v(e3) || E2() || (l2 = e3, d2.notify()), l2 = e3;
      } }, c2);
    }, M);
    function w2(e3) {
      var n2;
      return y(e3) && (e3 = g(e3, t2)), E2() && ((n2 = e3, l2.id !== n2.id || l2[a2] !== n2[a2]) ? (l2 = g(l2, t2), f2.notify()) : (m2.notify({ previousState: l2, newState: e3 }), l2 = e3)), e3;
    }
    function T2() {
      k({ process: (e3) => {
        if (v(e3)) return g(e3, t2);
      }, after: (e3) => {
        l2 = e3;
      } }, c2);
    }
    function E2() {
      return (null == l2 ? void 0 : l2[a2]) !== void 0;
    }
    return { expandOrRenewSession: h2, expandSession: function() {
      k({ process: (e3) => E2() ? w2(e3) : void 0 }, c2);
    }, getSession: () => l2, renewObservable: d2, expireObservable: f2, sessionStateUpdateObservable: m2, restartSession: T2, expire: () => {
      S2(), c2.expireSession(l2), w2(g(l2, t2));
    }, stop: () => {
      (0, n.x)(b2);
    }, updateSessionState: function(e3) {
      k({ process: (t3) => ({ ...t3, ...e3 }), after: w2 }, c2);
    } };
  }], 484690);
}, 793018, 217326, 401017, (e) => {
  "use strict";
  let t;
  var n = e.i(449305), r = e.i(797719), i = e.i(931675), o = e.i(191819), s = e.i(93258), a = e.i(628872), u = e.i(602006), c = e.i(38464), l = e.i(253265), d = e.i(982067), f = e.i(271019), p = e.i(328275), m = e.i(256721), g = e.i(575599), v = e.i(841259), y = e.i(753084), b = e.i(299561), h = e.i(442504);
  function S(e2, t2, n2, r2, i2, o2, s2 = y.f) {
    let u2 = l2(e2, t2), c2 = n2 && l2(e2, n2);
    function l2(e3, { endpoint: t3, encoder: n3 }) {
      return s2({ encoder: n3, request: (0, b.f)(t3, e3.batchBytesLimit, r2), flushController: (function({ messagesLimit: e4, bytesLimit: t4, durationLimit: n4, pageMayExitObservable: r3, sessionExpireObservable: i3 }) {
        let o3, s3 = r3.subscribe((e5) => f2(e5.reason)), u3 = i3.subscribe(() => f2("session_expire")), c3 = new a.S(() => () => {
          s3.unsubscribe(), u3.unsubscribe();
        }), l3 = 0, d2 = 0;
        function f2(e5) {
          if (0 === d2) return;
          let t5 = d2, n5 = l3;
          d2 = 0, l3 = 0, p2(), c3.notify({ reason: e5, messagesCount: t5, bytesCount: n5 });
        }
        function p2() {
          (0, h.z)(o3), o3 = void 0;
        }
        return { flushObservable: c3, get messagesCount() {
          return d2;
        }, notifyBeforeAddMessage(e5) {
          l3 + e5 >= t4 && f2("bytes_limit"), d2 += 1, l3 += e5, void 0 === o3 && (o3 = (0, h.Q)(() => {
            f2("duration_limit");
          }, n4));
        }, notifyAfterAddMessage(n5 = 0) {
          l3 += n5, d2 >= e4 ? f2("messages_limit") : l3 >= t4 && f2("bytes_limit");
        }, notifyAfterRemoveMessage(e5) {
          l3 -= e5, 0 == (d2 -= 1) && p2();
        } };
      })({ messagesLimit: e3.batchMessagesLimit, bytesLimit: e3.batchBytesLimit, durationLimit: e3.flushTimeout, pageMayExitObservable: i2, sessionExpireObservable: o2 }), messageBytesLimit: e3.messageBytesLimit });
    }
    return { flushObservable: u2.flushController.flushObservable, add(e3, t3 = true) {
      u2.add(e3), c2 && t3 && c2.add(n2.transformMessage ? n2.transformMessage(e3) : e3);
    }, upsert: (e3, t3) => {
      u2.upsert(e3, t3), c2 && c2.upsert(n2.transformMessage ? n2.transformMessage(e3) : e3, t3);
    }, stop: () => {
      u2.stop(), c2 && c2.stop();
    } };
  }
  e.s(["f", 0, S], 217326);
  let w = "DISCARDED", _ = "SKIPPED";
  e.s(["a", 0, w, "Y", 0, _, "x", 0, function() {
    let e2 = {};
    return { register: (t2, n2) => (e2[t2] || (e2[t2] = []), e2[t2].push(n2), { unregister: () => {
      e2[t2] = e2[t2].filter((e3) => e3 !== n2);
    } }), triggerHook(t2, n2) {
      let r2 = e2[t2] || [], i2 = [];
      for (let e3 of r2) {
        let t3 = e3(n2);
        if (t3 === w) return w;
        t3 !== _ && i2.push(t3);
      }
      return (0, p.i)(...i2);
    } };
  }], 401017);
  let T = "configuration", E = "usage", A = ["https://www.datadoghq-browser-agent.com", "https://www.datad0g-browser-agent.com", "https://d3uc069fcn7uxw.cloudfront.net", "https://d20xtzwzcl0ceb.cloudfront.net", "http://localhost", "<anonymous>"], C = [s.d];
  function R() {
    return t || (t = new a.O(100)), t;
  }
  function I(e2, t2) {
    R().notify({ rawEvent: { type: "log", status: "error", ...(function(e3) {
      if ((0, r.b)(e3)) {
        var t3;
        let n2 = (0, m.E)(e3);
        return { error: { kind: n2.name, stack: (0, i.n)(((t3 = n2).stack = t3.stack.filter((e4) => !e4.url || A.some((t4) => e4.url.startsWith(t4))), t3)) }, message: n2.message };
      }
      return { error: { stack: r.Z }, message: `Uncaught ${(0, f.x)(e3)}` };
    })(e2), ...t2 }, kind: "error" });
  }
  e.s(["c", 0, function(e2) {
    R().notify({ rawEvent: { type: T, configuration: e2 }, kind: T });
  }, "Y", 0, function(e2, t2) {
    (0, c.u)(n.T.debug, e2, t2), R().notify({ rawEvent: { type: "log", message: e2, status: "debug", ...t2 }, kind: "debug" });
  }, "D", 0, I, "W", 0, function(e2, t2) {
    R().notify({ rawEvent: { type: "log", message: e2, status: "debug", ...t2 }, kind: e2 });
  }, "x", 0, function(e2) {
    R().notify({ rawEvent: { type: E, usage: e2 }, kind: E });
  }, "O", 0, function(e2, t2, n2, r2, i2, m2) {
    var y2, b2, h2, _2;
    let A2, x, O, k, N, L = new a.S(), { stop: M } = (function(e3, t3, n3, r3, i3) {
      let o2 = [];
      if ((0, v.K)()) {
        let e4 = (0, v.g)(), t4 = i3.subscribe((t5) => e4.send("internal_telemetry", t5));
        o2.push(() => t4.unsubscribe());
      } else {
        let u2 = S(e3, { endpoint: e3.rumEndpointBuilder, encoder: r3(4) }, e3.replica && { endpoint: e3.replica.rumEndpointBuilder, encoder: r3(5) }, t3, n3, new a.S());
        o2.push(() => u2.stop());
        let c2 = i3.subscribe((t4) => {
          u2.add(t4, e3.site === s.f);
        });
        o2.push(() => c2.unsubscribe());
      }
      return { stop: () => o2.forEach((e4) => e4()) };
    })(t2, r2, i2, m2, L), { enabled: $ } = (y2 = e2, b2 = t2, h2 = n2, _2 = L, A2 = {}, O = { log: x = !C.includes(b2.site) && (0, d.e)(b2.telemetrySampleRate), [T]: x && (0, d.e)(b2.telemetryConfigurationSampleRate), [E]: x && (0, d.e)(b2.telemetryUsageSampleRate) }, k = { is_local_file: "file:" === window.location.protocol, is_worker: "WorkerGlobalScope" in self }, (N = R()).subscribe(({ rawEvent: e3, kind: t3 }) => {
      var n3, r3, i3, s2;
      let a2;
      if (!O[e3.type]) return;
      let c2 = A2[t3];
      if (c2 || (c2 = A2[t3] = /* @__PURE__ */ new Set()), c2.size >= b2.maxTelemetryEventsPerPage) return;
      let d2 = (0, f.x)(e3);
      if (c2.has(d2)) return;
      let m3 = h2.triggerHook(1, { startTime: (0, u.o)().relative });
      if (m3 === w) return;
      let v2 = (n3 = m3, r3 = y2, i3 = e3, s2 = k, a2 = { type: "telemetry", date: (0, u.o)().timeStamp, service: r3, version: "6.18.0", source: "browser", _dd: { format_version: 2 }, telemetry: (0, p.i)(i3, { runtime_env: s2, connectivity: (0, g.f)(), sdk_setup: "npm" }), experimental_features: Array.from((0, o.Y)()) }, (0, p.i)(a2, n3));
      _2.notify(v2), (0, l.f)("telemetry", v2), c2.add(d2);
    }), N.unbuffer(), (0, c.M)(I), { enabled: x });
    return { stop: M, enabled: $ };
  }], 793018);
}, 61555, (e) => {
  "use strict";
  var t = e.i(628872);
  let n = { GRANTED: "granted", NOT_GRANTED: "not-granted" };
  e.s(["e", 0, n, "X", 0, function(e2) {
    let r = new t.S();
    return { tryToInit(t2) {
      e2 || (e2 = t2);
    }, update(t2) {
      e2 = t2, r.notify();
    }, isGranted: () => e2 === n.GRANTED, observable: r };
  }]);
}, 961645, (e) => {
  "use strict";
  e.s(["f", 0, class {
    constructor() {
      this.callbacks = {};
    }
    notify(e2, t) {
      let n = this.callbacks[e2];
      n && n.forEach((e3) => e3(t));
    }
    subscribe(e2, t) {
      return this.callbacks[e2] || (this.callbacks[e2] = []), this.callbacks[e2].push(t), { unsubscribe: () => {
        this.callbacks[e2] = this.callbacks[e2].filter((e3) => t !== e3);
      } };
    }
  }]);
}, 12379, (e) => {
  "use strict";
  var t = e.i(449305);
  e.s(["f", 0, function(e2, n) {
    return (...r) => {
      try {
        return e2(...r);
      } catch (e3) {
        t.s.error(n, e3);
      }
    };
  }]);
}, 449305, (e) => {
  "use strict";
  let t = { log: "log", debug: "debug", info: "info", warn: "warn", error: "error" }, n = console, r = {};
  Object.keys(t).forEach((e2) => {
    r[e2] = n[e2];
  });
  let i = "Datadog Browser SDK:", o = { debug: r.debug.bind(n, i), log: r.log.bind(n, i), info: r.info.bind(n, i), warn: r.warn.bind(n, i), error: r.error.bind(n, i) }, s = "https://docs.datadoghq.com", a = `${s}/real_user_monitoring/browser/troubleshooting`;
  e.s(["T", 0, t, "e", 0, s, "y", 0, a, "Z", 0, "More details:", "s", 0, o, "P", 0, n, "r", 0, r]);
}, 709035, (e) => {
  "use strict";
  e.s(["f", 0, function() {
    if ("object" == typeof globalThis) return globalThis;
    Object.defineProperty(Object.prototype, "_dd_temp_", { get() {
      return this;
    }, configurable: true });
    let e2 = _dd_temp_;
    return delete Object.prototype._dd_temp_, "object" != typeof e2 && (e2 = "object" == typeof self ? self : "object" == typeof window ? window : {}), e2;
  }]);
}, 917701, (e) => {
  "use strict";
  var t = e.i(709035);
  e.s(["f", 0, function(e2, n) {
    let r, i = (0, t.f)();
    return i.Zone && "function" == typeof i.Zone.__symbol__ && (r = e2[i.Zone.__symbol__(n)]), r || (r = e2[n]), r;
  }]);
}, 291495, (e) => {
  "use strict";
  var t = e.i(442504), n = e.i(38464), r = e.i(563746), i = e.i(931675);
  e.s(["m", 0, function(e2, t2, o, { computeHandlingStack: s } = {}) {
    let a = e2[t2];
    if ("function" != typeof a) if (!(t2 in e2 && t2.startsWith("on"))) return { stop: r.z };
    else a = r.z;
    let u = false, c = function() {
      let e3;
      if (u) return a.apply(this, arguments);
      let t3 = Array.from(arguments);
      (0, n.G)(o, null, [{ target: this, parameters: t3, onPostCall: (t4) => {
        e3 = t4;
      }, handlingStack: s ? (0, i.c)("instrumented method") : void 0 }]);
      let r2 = a.apply(this, t3);
      return e3 && (0, n.G)(e3, null, [r2]), r2;
    };
    return e2[t2] = c, { stop: () => {
      u = true, e2[t2] === c && (e2[t2] = a);
    } };
  }, "U", 0, function(e2, n2, i2) {
    let o = Object.getOwnPropertyDescriptor(e2, n2);
    if (!o || !o.set || !o.configurable) return { stop: r.z };
    let s = r.z, a = (e3, n3) => {
      (0, t.Q)(() => {
        a !== s && i2(e3, n3);
      }, 0);
    }, u = function(e3) {
      o.set.call(this, e3), a(this, e3);
    };
    return Object.defineProperty(e2, n2, { set: u }), { stop: () => {
      var t2;
      (null == (t2 = Object.getOwnPropertyDescriptor(e2, n2)) ? void 0 : t2.set) === u && Object.defineProperty(e2, n2, o), a = s;
    } };
  }]);
}, 921458, (e) => {
  "use strict";
  var t = e.i(449305), n = e.i(57329);
  e.s(["f", 0, function(e2) {
    let t2 = (0, n.f)(e2);
    return "string" === t2 || "function" === t2 || e2 instanceof RegExp;
  }, "c", 0, function(e2, n2, r = false) {
    return e2.some((e3) => {
      try {
        if ("function" == typeof e3) return e3(n2);
        if (e3 instanceof RegExp) return e3.test(n2);
        if ("string" == typeof e3) return r ? n2.startsWith(e3) : e3 === n2;
      } catch (e4) {
        t.s.error(e4);
      }
      return false;
    });
  }]);
}, 328275, 57329, 575599, 841259, (e) => {
  "use strict";
  function t(e2) {
    return null === e2 ? "null" : Array.isArray(e2) ? "array" : typeof e2;
  }
  function n(e2, r2, i2 = (function() {
    if ("u" > typeof WeakSet) {
      let e4 = /* @__PURE__ */ new WeakSet();
      return { hasAlreadyBeenSeen(t2) {
        let n2 = e4.has(t2);
        return n2 || e4.add(t2), n2;
      } };
    }
    let e3 = [];
    return { hasAlreadyBeenSeen(t2) {
      let n2 = e3.indexOf(t2) >= 0;
      return n2 || e3.push(t2), n2;
    } };
  })()) {
    if (void 0 === r2) return e2;
    if ("object" != typeof r2 || null === r2) return r2;
    if (r2 instanceof Date) return new Date(r2.getTime());
    if (r2 instanceof RegExp) {
      let e3 = r2.flags || [r2.global ? "g" : "", r2.ignoreCase ? "i" : "", r2.multiline ? "m" : "", r2.sticky ? "y" : "", r2.unicode ? "u" : ""].join("");
      return new RegExp(r2.source, e3);
    }
    if (i2.hasAlreadyBeenSeen(r2)) return;
    if (Array.isArray(r2)) {
      let t2 = Array.isArray(e2) ? e2 : [];
      for (let e3 = 0; e3 < r2.length; ++e3) t2[e3] = n(t2[e3], r2[e3], i2);
      return t2;
    }
    let o = "object" === t(e2) ? e2 : {};
    for (let e3 in r2) Object.prototype.hasOwnProperty.call(r2, e3) && (o[e3] = n(o[e3], r2[e3], i2));
    return o;
  }
  e.s(["f", 0, t], 57329), e.s(["i", 0, function(...e2) {
    let t2;
    for (let r2 of e2) null != r2 && (t2 = n(t2, r2));
    return t2;
  }, "F", 0, function(e2) {
    return n(void 0, e2);
  }], 328275), e.s(["f", 0, function() {
    var e2;
    let t2 = window.navigator;
    return { status: t2.onLine ? "connected" : "not_connected", interfaces: t2.connection && t2.connection.type ? [t2.connection.type] : void 0, effective_type: null == (e2 = t2.connection) ? void 0 : e2.effectiveType };
  }], 575599);
  var r = e.i(709035);
  function i() {
    let e2 = (0, r.f)().DatadogEventBridge;
    if (e2) return { getCapabilities() {
      var t2;
      return JSON.parse((null == (t2 = e2.getCapabilities) ? void 0 : t2.call(e2)) || "[]");
    }, getPrivacyLevel() {
      var t2;
      return null == (t2 = e2.getPrivacyLevel) ? void 0 : t2.call(e2);
    }, getAllowedWebViewHosts: () => JSON.parse(e2.getAllowedWebViewHosts()), send(t2, n2, r2) {
      e2.send(JSON.stringify({ eventType: t2, event: n2, view: r2 ? { id: r2 } : void 0 }));
    } };
  }
  e.s(["S", 0, function(e2) {
    let t2 = i();
    return !!t2 && t2.getCapabilities().includes(e2);
  }, "K", 0, function(e2) {
    var t2;
    void 0 === e2 && (e2 = null == (t2 = (0, r.f)().location) ? void 0 : t2.hostname);
    let n2 = i();
    return !!n2 && n2.getAllowedWebViewHosts().some((t3) => e2 === t3 || e2.endsWith(`.${t3}`));
  }, "g", 0, i], 841259);
}, 38464, (e) => {
  "use strict";
  let t;
  var n = e.i(449305);
  let r = false;
  function i(e2) {
    return function() {
      return o(e2, this, arguments);
    };
  }
  function o(e2, t2, n2) {
    try {
      return e2.apply(t2, n2);
    } catch (e3) {
      s(e3);
    }
  }
  function s(e2) {
    if (a(e2), t) try {
      t(e2);
    } catch (e3) {
      a(e3);
    }
  }
  function a(...e2) {
    r && n.s.error("[MONITOR]", ...e2);
  }
  e.s(["G", 0, o, "u", 0, a, "l", 0, i, "v", 0, s, "F", 0, function(e2, n2, r2) {
    let o2 = r2.value;
    r2.value = function(...e3) {
      return (t ? i(o2) : o2).apply(this, e3);
    };
  }, "d", 0, function(e2) {
    r = e2;
  }, "M", 0, function(e2) {
    t = e2;
  }]);
}, 628872, (e) => {
  "use strict";
  var t = e.i(38464);
  function n(e2) {
    let n2 = window.queueMicrotask;
    "function" == typeof n2 ? n2((0, t.l)(e2)) : Promise.resolve().then((0, t.l)(e2));
  }
  class r {
    constructor(e2) {
      this.onFirstSubscribe = e2, this.observers = [];
    }
    subscribe(e2) {
      return this.addObserver(e2), { unsubscribe: () => this.removeObserver(e2) };
    }
    notify(e2) {
      this.observers.forEach((t2) => t2(e2));
    }
    addObserver(e2) {
      this.observers.push(e2), 1 === this.observers.length && this.onFirstSubscribe && (this.onLastUnsubscribe = this.onFirstSubscribe(this) || void 0);
    }
    removeObserver(e2) {
      this.observers = this.observers.filter((t2) => e2 !== t2), !this.observers.length && this.onLastUnsubscribe && this.onLastUnsubscribe();
    }
  }
  e.s(["O", 0, class extends r {
    constructor(e2) {
      super(), this.maxBufferSize = e2, this.buffer = [];
    }
    notify(e2) {
      this.buffer.push(e2), this.buffer.length > this.maxBufferSize && this.buffer.shift(), super.notify(e2);
    }
    subscribe(e2) {
      let t2 = false;
      return n(() => {
        for (let n2 of this.buffer) {
          if (t2) return;
          e2(n2);
        }
        t2 || this.addObserver(e2);
      }), { unsubscribe: () => {
        t2 = true, this.removeObserver(e2);
      } };
    }
    unbuffer() {
      n(() => {
        this.maxBufferSize = this.buffer.length = 0;
      });
    }
  }, "S", 0, r, "R", 0, function(...e2) {
    return new r((t2) => {
      let n2 = e2.map((e3) => e3.subscribe((e4) => t2.notify(e4)));
      return () => n2.forEach((e3) => e3.unsubscribe());
    });
  }], 628872);
}, 139976, (e) => {
  "use strict";
  var t = e.i(38464), n = e.i(563746);
  e.s(["f", 0, function(e2, r, i) {
    let o = e2.getReader(), s = [], a = 0;
    function u() {
      let e3, t2;
      if (o.cancel().catch(n.z), i.collectStreamBody) {
        let n2;
        if (1 === s.length) n2 = s[0];
        else {
          n2 = new Uint8Array(a);
          let e4 = 0;
          s.forEach((t3) => {
            n2.set(t3, e4), e4 += t3.length;
          });
        }
        e3 = n2.slice(0, i.bytesLimit), t2 = n2.length > i.bytesLimit;
      }
      r(void 0, e3, t2);
    }
    !(function e3() {
      o.read().then((0, t.l)((t2) => {
        t2.done ? u() : (i.collectStreamBody && s.push(t2.value), (a += t2.value.length) > i.bytesLimit ? u() : e3());
      }), (0, t.l)((e4) => r(e4)));
    })();
  }]);
}, 253265, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t) {
    let n = window.__ddBrowserSdkExtensionCallback;
    n && n({ type: e2, payload: t });
  }]);
}, 442504, (e) => {
  "use strict";
  var t = e.i(917701), n = e.i(38464), r = e.i(709035);
  e.s(["x", 0, function(e2) {
    (0, t.f)((0, r.f)(), "clearInterval")(e2);
  }, "z", 0, function(e2) {
    (0, t.f)((0, r.f)(), "clearTimeout")(e2);
  }, "y", 0, function(e2, i) {
    return (0, t.f)((0, r.f)(), "setInterval")((0, n.l)(e2), i);
  }, "Q", 0, function(e2, i) {
    return (0, t.f)((0, r.f)(), "setTimeout")((0, n.l)(e2), i);
  }]);
}, 472822, (e) => {
  "use strict";
  e.s(["y", 0, function(e2) {
    let t = /* @__PURE__ */ new Set();
    return e2.forEach((e3) => t.add(e3)), Array.from(t);
  }, "i", 0, function(e2, t) {
    let n = e2.indexOf(t);
    n >= 0 && e2.splice(n, 1);
  }]);
}, 989584, 774557, 669702, (e) => {
  "use strict";
  let t, n, r;
  function i() {
    return null != t ? t : t = (function(e2 = window) {
      var t2;
      let n2 = e2.navigator.userAgent;
      return e2.chrome || /HeadlessChrome/.test(n2) ? 0 : (null == (t2 = e2.navigator.vendor) ? void 0 : t2.indexOf("Apple")) === 0 || /safari/i.test(n2) && !/chrome|android/i.test(n2) ? 1 : 2;
    })();
  }
  e.s(["d", 0, function() {
    return 0 === i();
  }, "G", 0, function() {
    return 1 === i();
  }], 989584);
  var o = e.i(449305), s = e.i(602006), a = e.i(328861);
  function u(e2, t2, n2 = 0, r2) {
    let i2 = /* @__PURE__ */ new Date();
    i2.setTime(i2.getTime() + n2);
    let o2 = `expires=${i2.toUTCString()}`, s2 = r2 && r2.crossSite ? "none" : "strict", a2 = r2 && r2.domain ? `;domain=${r2.domain}` : "", c2 = r2 && r2.secure ? ";secure" : "", l = r2 && r2.partitioned ? ";partitioned" : "";
    document.cookie = `${e2}=${t2};${o2};path=/;samesite=${s2}${a2}${c2}${l}`;
  }
  function c(e2) {
    return (0, a.H)(document.cookie, e2);
  }
  e.s(["h", 0, function(e2) {
    if (void 0 === document.cookie || null === document.cookie) return false;
    try {
      let t2 = `dd_cookie_test_${(0, a.o)()}`, n2 = "test";
      u(t2, n2, s._, e2);
      let r2 = c(t2) === n2;
      return u(t2, "", 0, e2), r2;
    } catch (e3) {
      return o.s.error(e3), false;
    }
  }, "Z", 0, c, "V", 0, function() {
    if (void 0 === r) {
      let e2 = `dd_site_test_${(0, a.o)()}`, t2 = window.location.hostname.split("."), n2 = t2.pop();
      for (; t2.length && !c(e2); ) n2 = `${t2.pop()}.${n2}`, u(e2, "test", s.R, { domain: n2 });
      u(e2, "", 0, { domain: n2 }), r = n2;
    }
    return r;
  }, "P", 0, function(e2) {
    return n || (n = (0, a.w)(document.cookie)), n.get(e2);
  }, "d", 0, u], 774557), e.s(["f", 0, "_dd_s"], 669702);
}, 548544, (e) => {
  "use strict";
  let t = /[^\u0000-\u007F]/;
  e.s(["A", 0, 1024, "y", 0, 1048576, "C", 0, function(e2) {
    return t.test(e2) ? void 0 !== window.TextEncoder ? new TextEncoder().encode(e2).length : new Blob([e2]).size : e2.length;
  }, "Y", 0, function(e2) {
    let t2 = new Uint8Array(e2.reduce((e3, t3) => e3 + t3.length, 0)), n = 0;
    for (let r of e2) t2.set(r, n), n += r.length;
    return t2;
  }]);
}, 103067, (e) => {
  "use strict";
  e.s(["x", 0, function(e2, t) {
    for (let n = e2.length - 1; n >= 0; n -= 1) {
      let r = e2[n];
      if (t(r, n, e2)) return r;
    }
  }, "_", 0, function(e2) {
    return Object.entries(e2);
  }, "k", 0, function(e2) {
    return Object.values(e2);
  }]);
}, 328861, (e) => {
  "use strict";
  let t = /([\w-]+)\s*=\s*([^;]+)/g;
  e.s(["H", 0, function(e2, n) {
    for (t.lastIndex = 0; ; ) {
      let r = t.exec(e2);
      if (r) {
        if (r[1] === n) return r[2];
      } else break;
    }
  }, "w", 0, function(e2) {
    let n = /* @__PURE__ */ new Map();
    for (t.lastIndex = 0; ; ) {
      let r = t.exec(e2);
      if (r) n.set(r[1], r[2]);
      else break;
    }
    return n;
  }, "o", 0, function e2(t2) {
    return t2 ? (parseInt(t2, 10) ^ 16 * Math.random() >> parseInt(t2, 10) / 4).toString(16) : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, e2);
  }, "C", 0, function(e2, t2, n = "") {
    let r = e2.charCodeAt(t2 - 1), i = r >= 55296 && r <= 56319 ? t2 + 1 : t2;
    return e2.length <= i ? e2 : `${e2.slice(0, i)}${n}`;
  }]);
}, 602006, 982067, (e) => {
  "use strict";
  let t;
  function n(e2, t2) {
    return +e2.toFixed(t2);
  }
  function r(e2) {
    return "number" == typeof e2;
  }
  e.s(["H", 0, r, "M", 0, function(e2) {
    return r(e2) && e2 >= 0 && e2 <= 100;
  }, "e", 0, function(e2) {
    return 0 !== e2 && 100 * Math.random() <= e2;
  }, "I", 0, n], 982067);
  function i() {
    return (/* @__PURE__ */ new Date()).getTime();
  }
  function o() {
    return i();
  }
  function s() {
    return performance.now();
  }
  function a(e2, t2) {
    return e2 + t2;
  }
  function u(e2) {
    return e2 - c();
  }
  function c() {
    return void 0 === t && (t = performance.timing.navigationStart), t;
  }
  e.s(["n", 0, 36e5, "_", 0, 6e4, "R", 0, 1e3, "S", 0, 31536e6, "z", 0, a, "o", 0, function() {
    return { relative: s(), timeStamp: o() };
  }, "t", 0, function() {
    return { relative: 0, timeStamp: c() };
  }, "K", 0, function() {
    return Math.round(i() - a(c(), performance.now()));
  }, "C", 0, i, "G", 0, function(e2, t2) {
    return t2 - e2;
  }, "D", 0, u, "F", 0, function(e2) {
    return e2 < 31536e6;
  }, "H", 0, s, "j", 0, function(e2) {
    var t2, n2;
    let r2;
    return { relative: e2, timeStamp: (t2 = e2, (r2 = i() - performance.now()) > c() ? Math.round(a(r2, t2)) : (n2 = t2, Math.round(a(c(), n2)))) };
  }, "J", 0, o, "Y", 0, function(e2) {
    return { relative: u(e2), timeStamp: e2 };
  }, "T", 0, function(e2) {
    return r(e2) ? n(1e6 * e2, 0) : e2;
  }], 602006);
}, 901721, (e) => {
  "use strict";
  let t;
  var n = e.i(271019);
  function r(e2, r2) {
    let { URL: i } = (function() {
      if (!t) {
        let e3, n2;
        try {
          (e3 = document.createElement("iframe")).style.display = "none", document.body.appendChild(e3), n2 = e3.contentWindow;
        } catch (e4) {
          n2 = window;
        }
        t = { URL: n2.URL }, null == e3 || e3.remove();
      }
      return t;
    })();
    try {
      return void 0 !== r2 ? new i(e2, r2) : new i(e2);
    } catch (t2) {
      throw Error(`Failed to construct URL: ${String(t2)} ${(0, n.x)({ url: e2, base: r2 })}`);
    }
  }
  e.s(["d", 0, r, "z", 0, function(e2) {
    let t2 = r(e2).pathname;
    return "/" === t2[0] ? t2 : `/${t2}`;
  }, "f", 0, function(e2) {
    try {
      return !!r(e2);
    } catch (e3) {
      return false;
    }
  }, "X", 0, function(e2) {
    return r(e2, location.href).href;
  }]);
}, 619623, (e) => {
  "use strict";
  var t = e.i(442504), n = e.i(472822), r = e.i(602006);
  let i = r._, o = null, s = /* @__PURE__ */ new Set();
  e.s(["f", 0, function({ expireDelay: e2, maxEntries: a }) {
    let u = [];
    o || (o = (0, t.y)(() => void s.forEach((e3) => e3()), i));
    let c = () => {
      let t2 = (0, r.H)() - e2;
      for (; u.length > 0 && u[u.length - 1].endTime < t2; ) u.pop();
    };
    return s.add(c), { add: function(e3, t2) {
      let r2 = { value: e3, startTime: t2, endTime: 1 / 0, remove: () => {
        (0, n.i)(u, r2);
      }, close: (e4) => {
        r2.endTime = e4;
      } };
      return a && u.length >= a && u.pop(), u.unshift(r2), r2;
    }, find: function(e3 = 1 / 0, t2 = { returnInactive: false }) {
      for (let n2 of u) if (n2.startTime <= e3) {
        if (t2.returnInactive || e3 <= n2.endTime) return n2.value;
        break;
      }
    }, closeActive: function(e3) {
      let t2 = u[0];
      t2 && 1 / 0 === t2.endTime && t2.close(e3);
    }, findAll: function(e3 = 1 / 0, t2 = 0) {
      let n2 = (0, r.z)(e3, t2);
      return u.filter((t3) => t3.startTime <= n2 && e3 <= t3.endTime).map((e4) => e4.value);
    }, reset: function() {
      u = [];
    }, stop: function() {
      s.delete(c), 0 === s.size && o && ((0, t.x)(o), o = null);
    } };
  }]);
}, 753084, (e) => {
  "use strict";
  var t = e.i(449305), n = e.i(103067), r = e.i(590336), i = e.i(271019), o = e.i(548544);
  function s(e2) {
    return { data: "string" == typeof e2.output ? e2.output : new Blob([e2.output], { type: "text/plain" }), bytesCount: e2.outputBytesCount, encoding: e2.encoding };
  }
  e.s(["f", 0, function({ encoder: e2, request: a, flushController: u, messageBytesLimit: c }) {
    let l = {}, d = u.flushObservable.subscribe((t2) => (function(t3) {
      let i2 = (0, n.k)(l).join("\n");
      l = {};
      let u2 = (0, r.e)(t3.reason), c2 = u2 ? a.sendOnExit : a.send;
      if (u2 && e2.isAsync) {
        let t4 = e2.finishSync();
        t4.outputBytesCount && c2(s(t4));
        let n2 = [t4.pendingData, i2].filter(Boolean).join("\n");
        n2 && c2({ data: n2, bytesCount: (0, o.C)(n2) });
      } else i2 && e2.write(e2.isEmpty ? i2 : `
${i2}`), e2.finish((e3) => {
        c2(s(e3));
      });
    })(t2));
    function f(n2, r2) {
      let o2, s2, a2 = (0, i.x)(n2), d2 = e2.estimateEncodedBytesCount(a2);
      d2 >= c ? t.s.warn(`Discarded a message whose size was bigger than the maximum allowed size ${c}KB. ${t.Z} ${t.y}/#technical-limitations`) : (void 0 !== r2 && void 0 !== l[r2] && (o2 = l[r2], delete l[r2], s2 = e2.estimateEncodedBytesCount(o2), u.notifyAfterRemoveMessage(s2)), u.notifyBeforeAddMessage(d2), void 0 !== r2 ? (l[r2] = a2, u.notifyAfterAddMessage()) : e2.write(e2.isEmpty ? a2 : `
${a2}`, (e3) => {
        u.notifyAfterAddMessage(e3 - d2);
      }));
    }
    return { flushController: u, add: f, upsert: f, stop: d.unsubscribe };
  }]);
}, 299561, 470252, 592568, (e) => {
  "use strict";
  var t = e.i(38464), n = e.i(628872), r = e.i(442504), i = e.i(602006), o = e.i(548544);
  function s(e2) {
    return e2 >= 500;
  }
  e.s(["Z", 0, s, "D", 0, function(e2) {
    try {
      return e2.clone();
    } catch (e3) {
      return;
    }
  }], 470252);
  let a = { AGENT: "agent", CONSOLE: "console", CUSTOM: "custom", LOGGER: "logger", NETWORK: "network", SOURCE: "source", REPORT: "report" };
  e.s(["f", 0, a], 592568);
  let u = 80 * o.A, c = 3 * o.y, l = i._, d = i.R;
  function f(e2, t2, n2, i2, o2, s2) {
    0 === t2.transportStatus && 0 === t2.queuedPayloads.size() && t2.bandwidthMonitor.canHandle(e2) ? p(e2, t2, n2, s2, { onSuccess: () => m(0, t2, n2, i2, o2, s2), onFailure: () => {
      t2.queuedPayloads.enqueue(e2) || s2.notify({ type: "queue-full", bandwidth: t2.bandwidthMonitor.stats(), payload: e2 }), (function e3(t3, n3, i3, o3, s3) {
        2 === t3.transportStatus && (0, r.Q)(() => {
          p(t3.queuedPayloads.first(), t3, n3, s3, { onSuccess: () => {
            t3.queuedPayloads.dequeue(), t3.currentBackoffTime = d, m(1, t3, n3, i3, o3, s3);
          }, onFailure: () => {
            t3.currentBackoffTime = Math.min(l, 2 * t3.currentBackoffTime), e3(t3, n3, i3, o3, s3);
          } });
        }, t3.currentBackoffTime);
      })(t2, n2, i2, o2, s2);
    } }) : t2.queuedPayloads.enqueue(e2) || s2.notify({ type: "queue-full", bandwidth: t2.bandwidthMonitor.stats(), payload: e2 });
  }
  function p(e2, t2, n2, r2, { onSuccess: i2, onFailure: o2 }) {
    t2.bandwidthMonitor.add(e2), n2(e2, (n3) => {
      var a2;
      t2.bandwidthMonitor.remove(e2), "opaque" !== (a2 = n3).type && (0 === a2.status && !navigator.onLine || 408 === a2.status || 429 === a2.status || s(a2.status)) ? (t2.transportStatus = t2.bandwidthMonitor.ongoingRequestCount > 0 ? 1 : 2, e2.retry = { count: e2.retry ? e2.retry.count + 1 : 1, lastFailureStatus: n3.status }, r2.notify({ type: "failure", bandwidth: t2.bandwidthMonitor.stats(), payload: e2 }), o2()) : (t2.transportStatus = 0, r2.notify({ type: "success", bandwidth: t2.bandwidthMonitor.stats(), payload: e2 }), i2());
    });
  }
  function m(e2, t2, n2, r2, s2, u2) {
    0 === e2 && t2.queuedPayloads.isFull() && !t2.queueFullReported && (s2({ message: `Reached max ${r2} events size queued for upload: ${c / o.y}MiB`, source: a.AGENT, startClocks: (0, i.o)() }), t2.queueFullReported = true);
    let l2 = t2.queuedPayloads;
    for (t2.queuedPayloads = g(); l2.size() > 0; ) f(l2.dequeue(), t2, n2, r2, s2, u2);
  }
  function g() {
    let e2 = [];
    return { bytesCount: 0, enqueue(t2) {
      return !this.isFull() && (e2.push(t2), this.bytesCount += t2.bytesCount, true);
    }, first: () => e2[0], dequeue() {
      let t2 = e2.shift();
      return t2 && (this.bytesCount -= t2.bytesCount), t2;
    }, size: () => e2.length, isFull() {
      return this.bytesCount >= c;
    } };
  }
  let v = false;
  function y(e2, n2, r2) {
    fetch(e2.build("fetch", n2), { method: "POST", body: n2.data, mode: "cors" }).then((0, t.l)((e3) => null == r2 ? void 0 : r2({ status: e3.status, type: e3.type }))).catch((0, t.l)(() => null == r2 ? void 0 : r2({ status: 0 })));
  }
  e.s(["f", 0, function(e2, r2, i2) {
    let o2 = new n.S(), s2 = { transportStatus: 0, currentBackoffTime: d, bandwidthMonitor: { ongoingRequestCount: 0, ongoingByteCount: 0, canHandle(e3) {
      return 0 === this.ongoingRequestCount || this.ongoingByteCount + e3.bytesCount <= u && this.ongoingRequestCount < 32;
    }, add(e3) {
      this.ongoingRequestCount += 1, this.ongoingByteCount += e3.bytesCount;
    }, remove(e3) {
      this.ongoingRequestCount -= 1, this.ongoingByteCount -= e3.bytesCount;
    }, stats() {
      return { ongoingByteCount: this.ongoingByteCount, ongoingRequestCount: this.ongoingRequestCount };
    } }, queuedPayloads: g(), queueFullReported: false }, a2 = (n2, i3) => {
      var o3, s3, a3, u2;
      return o3 = e2, s3 = r2, a3 = n2, u2 = i3, void ((function() {
        try {
          return window.Request && "keepalive" in new Request("http://a");
        } catch (e3) {
          return false;
        }
      })() && a3.bytesCount < s3 ? fetch(o3.build("fetch-keepalive", a3), { method: "POST", body: a3.data, keepalive: true, mode: "cors" }).then((0, t.l)((e3) => null == u2 ? void 0 : u2({ status: e3.status, type: e3.type }))).catch((0, t.l)(() => y(o3, a3, u2))) : y(o3, a3, u2));
    };
    return { observable: o2, send: (t2) => {
      f(t2, s2, a2, e2.trackType, i2, o2);
    }, sendOnExit: (n2) => {
      !(function(e3, n3, r3) {
        if (navigator.sendBeacon && r3.bytesCount < n3) try {
          let t2 = e3.build("beacon", r3);
          if (navigator.sendBeacon(t2, r3.data)) return;
        } catch (e4) {
          var i3;
          i3 = e4, v || (v = true, (0, t.v)(i3));
        }
        y(e3, r3);
      })(e2, r2, n2);
    } };
  }], 299561);
}, 393713, 534984, 438137, 533253, 539408, 450653, 66272, 158239, 942637, 371598, 380466, 796411, 748407, 384641, 197038, 730306, (e) => {
  "use strict";
  let t, n, r, i, o, s;
  var a, u, c = e.i(253265), l = e.i(590336), d = e.i(793018), f = e.i(841259), p = e.i(754614), m = e.i(110977), g = e.i(815806), v = e.i(38464), y = e.i(563746), b = e.i(628872), h = e.i(917701);
  function S() {
    let e10 = w();
    return new b.S((t10) => {
      if (!e10) return;
      let n2 = new e10((0, v.l)((e11) => t10.notify(e11)));
      return n2.observe(document, { attributes: true, characterData: true, childList: true, subtree: true }), () => n2.disconnect();
    });
  }
  function w() {
    let e10, t10 = window;
    if (t10.Zone && (e10 = (0, h.f)(t10, "MutationObserver"), t10.MutationObserver && e10 === t10.MutationObserver)) {
      let n2 = new t10.MutationObserver(y.z), r2 = (0, h.f)(n2, "originalInstance");
      e10 = r2 && r2.constructor;
    }
    return e10 || (e10 = t10.MutationObserver), e10;
  }
  e.s(["C", 0, S, "q", 0, w], 534984);
  var _ = e.i(291495);
  let T = e.i(961645).f;
  var E = e.i(543757), A = e.i(619623);
  let C = E.d;
  var R = e.i(633673), I = e.i(553790), x = e.i(968678), O = e.i(139976), k = e.i(602006), N = e.i(470252), L = e.i(901721), M = e.i(268562), $ = e.i(191819);
  let P = "initial_document", U = [[R.x.DOCUMENT, (e10) => P === e10], [R.x.XHR, (e10) => "xmlhttprequest" === e10], [R.x.FETCH, (e10) => "fetch" === e10], [R.x.BEACON, (e10) => "beacon" === e10], [R.x.CSS, (e10, t10) => /\.css$/i.test(t10)], [R.x.JS, (e10, t10) => /\.js$/i.test(t10)], [R.x.IMAGE, (e10, t10) => ["image", "img", "icon"].includes(e10) || null !== /\.(gif|jpg|jpeg|tiff|png|svg|ico)$/i.exec(t10)], [R.x.FONT, (e10, t10) => null !== /\.(woff|eot|woff2|ttf)$/i.exec(t10)], [R.x.MEDIA, (e10, t10) => ["audio", "video"].includes(e10) || null !== /\.(mp3|mp4)$/i.exec(t10)]];
  function D(e10) {
    let t10 = e10.name;
    if (!(0, L.f)(t10)) return (0, d.Y)(`Failed to construct URL for "${e10.name}"`), R.x.OTHER;
    let n2 = (0, L.z)(t10);
    for (let [t11, r2] of U) if (r2(e10.initiatorType, n2)) return t11;
    return R.x.OTHER;
  }
  function B(...e10) {
    for (let t10 = 1; t10 < e10.length; t10 += 1) if (e10[t10 - 1] > e10[t10]) return false;
    return true;
  }
  function G(e10) {
    return "xmlhttprequest" === e10.initiatorType || "fetch" === e10.initiatorType;
  }
  function H(e10) {
    let { duration: t10, startTime: n2, responseEnd: r2 } = e10;
    return 0 === t10 && n2 < r2 ? (0, k.G)(n2, r2) : t10;
  }
  function V(e10) {
    if (!F(e10)) return;
    let { startTime: t10, fetchStart: n2, workerStart: r2, redirectStart: i2, redirectEnd: o2, domainLookupStart: s2, domainLookupEnd: a2, connectStart: u2, secureConnectionStart: c2, connectEnd: l2, requestStart: d2, responseStart: f2, responseEnd: p2 } = e10, m2 = { download: j(t10, f2, p2), first_byte: j(t10, d2, f2) };
    return 0 < r2 && r2 < n2 && (m2.worker = j(t10, r2, n2)), n2 < l2 && (m2.connect = j(t10, u2, l2), u2 <= c2 && c2 <= l2 && (m2.ssl = j(t10, c2, l2))), n2 < a2 && (m2.dns = j(t10, s2, a2)), t10 < o2 && (m2.redirect = j(t10, i2, o2)), m2;
  }
  function z(e10) {
    return e10.duration >= 0;
  }
  function F(e10) {
    var t10;
    let n2 = B(e10.startTime, e10.fetchStart, e10.domainLookupStart, e10.domainLookupEnd, e10.connectStart, e10.connectEnd, e10.requestStart, e10.responseStart, e10.responseEnd), r2 = !((t10 = e10).redirectEnd > t10.startTime) || B(e10.startTime, e10.redirectStart, e10.redirectEnd, e10.fetchStart);
    return n2 && r2;
  }
  function j(e10, t10, n2) {
    if (e10 <= t10 && t10 <= n2) return { duration: (0, k.T)((0, k.G)(t10, n2)), start: (0, k.T)((0, k.G)(e10, t10)) };
  }
  function q(e10) {
    return "" === e10.nextHopProtocol ? void 0 : e10.nextHopProtocol;
  }
  function K(e10) {
    return "" === e10.deliveryType ? "other" : e10.deliveryType;
  }
  function W(e10) {
    if (e10.startTime < e10.responseStart) {
      let { encodedBodySize: t10, decodedBodySize: n2, transferSize: r2 } = e10;
      return { size: n2, encoded_body_size: t10, decoded_body_size: n2, transfer_size: r2 };
    }
    return { size: void 0, encoded_body_size: void 0, decoded_body_size: void 0, transfer_size: void 0 };
  }
  function Y(e10) {
    return e10 && (!(0, M.j)(e10) || (0, $.M)($.J.TRACK_INTAKE_REQUESTS));
  }
  let J = /data:(.+)?(;base64)?,/g;
  function X(e10, t10 = 24e3) {
    if (e10.length <= t10 || !e10.startsWith("data:")) return e10;
    let n2 = e10.substring(0, 100).match(J);
    return n2 ? `${n2[0]}[...]` : e10;
  }
  e.s(["k", 0, P, "x", 0, K, "H", 0, V, "v", 0, H, "Z", 0, q, "C", 0, W, "u", 0, D, "o", 0, z, "D", 0, F, "B", 0, Y, "I", 0, G, "f", 0, X], 438137);
  var Z = e.i(103067), Q = e.i(568432), ee = e.i(57329), et = e.i(921458), en = e.i(867494), er = e.i(982067);
  let ei = /* @__PURE__ */ new Map();
  function eo(e10, t10) {
    var n2, r2;
    let i2, o2, s2;
    if (100 === t10) return true;
    if (0 === t10) return false;
    let a2 = ei.get(t10);
    return a2 && e10 === a2.sessionId ? a2.decision : (i2 = window.BigInt ? (n2 = BigInt(`0x${e10.split("-")[4]}`), r2 = t10, o2 = BigInt("1111111111111111111"), Number(n2 * o2 % (s2 = BigInt("0x10000000000000000"))) <= r2 / 100 * Number(s2)) : (0, er.e)(t10), ei.set(t10, { sessionId: e10, decision: i2 }), i2);
  }
  e.s(["f", 0, eo], 533253);
  function es(e10) {
    let t10 = crypto.getRandomValues(new Uint32Array(2));
    return 63 === e10 && (t10[t10.length - 1] >>>= 1), { toString(e11 = 10) {
      let n2 = t10[1], r2 = t10[0], i2 = "";
      do {
        let t11 = n2 % e11 * 4294967296 + r2;
        n2 = Math.floor(n2 / e11), r2 = Math.floor(t11 / e11), i2 = (t11 % e11).toString(e11) + i2;
      } while (n2 || r2);
      return i2;
    } };
  }
  function ea(e10) {
    return e10.toString(16).padStart(16, "0");
  }
  function eu(e10) {
    0 !== e10.status || e10.isAborted || (e10.traceId = void 0, e10.spanId = void 0, e10.traceSampled = void 0);
  }
  function ec(e10, t10, n2, r2) {
    return { clearTracingIfNeeded: eu, traceFetch: (i2) => el(e10, i2, t10, n2, r2, (e11) => {
      var t11;
      if (i2.input instanceof Request && !(null == (t11 = i2.init) ? void 0 : t11.headers)) i2.input = new Request(i2.input), Object.keys(e11).forEach((t12) => {
        i2.input.headers.append(t12, e11[t12]);
      });
      else {
        i2.init = (0, Q.P)(i2.init);
        let t12 = [];
        i2.init.headers instanceof Headers ? i2.init.headers.forEach((e12, n3) => {
          t12.push([n3, e12]);
        }) : Array.isArray(i2.init.headers) ? i2.init.headers.forEach((e12) => {
          t12.push(e12);
        }) : i2.init.headers && Object.keys(i2.init.headers).forEach((e12) => {
          t12.push([e12, i2.init.headers[e12]]);
        }), i2.init.headers = t12.concat((0, Z._)(e11));
      }
    }), traceXhr: (i2, o2) => el(e10, i2, t10, n2, r2, (e11) => {
      Object.keys(e11).forEach((t11) => {
        o2.setRequestHeader(t11, e11[t11]);
      });
    }) };
  }
  function el(e10, t10, n2, r2, i2, o2) {
    let s2 = n2.findTrackedSession();
    if (!s2) return;
    let a2 = e10.allowedTracingUrls.find((e11) => (0, et.c)([e11.match], t10.url, true));
    if (!a2) return;
    let u2 = eo(s2.id, e10.traceSampleRate);
    (u2 || e10.traceContextInjection === en.y.ALL) && (t10.traceSampled = u2, t10.traceId = es(64), t10.spanId = es(63), o2((function(e11, t11, n3, r3, i3, o3, s3, a3) {
      let u3 = {};
      if (i3.forEach((r4) => {
        switch (r4) {
          case "datadog":
            Object.assign(u3, { "x-datadog-origin": "rum", "x-datadog-parent-id": t11.toString(), "x-datadog-sampling-priority": n3 ? "1" : "0", "x-datadog-trace-id": e11.toString() });
            break;
          case "tracecontext":
            Object.assign(u3, { traceparent: `00-0000000000000000${ea(e11)}-${ea(t11)}-0${n3 ? "1" : "0"}`, tracestate: `dd=s:${n3 ? "1" : "0"};o:rum` });
            break;
          case "b3":
            Object.assign(u3, { b3: `${ea(e11)}-${ea(t11)}-${n3 ? "1" : "0"}` });
            break;
          case "b3multi":
            Object.assign(u3, { "X-B3-TraceId": ea(e11), "X-B3-SpanId": ea(t11), "X-B3-Sampled": n3 ? "1" : "0" });
        }
      }), a3.propagateTraceBaggage) {
        let e12 = { "session.id": r3 }, t12 = o3.getContext().id;
        "string" == typeof t12 && (e12["user.id"] = t12);
        let n4 = s3.getContext().id;
        "string" == typeof n4 && (e12["account.id"] = n4);
        let i4 = Object.entries(e12).map(([e13, t13]) => `${e13}=${encodeURIComponent(t13)}`).join(",");
        i4 && (u3.baggage = i4);
      }
      return u3;
    })(t10.traceId, t10.spanId, t10.traceSampled, s2.id, a2.propagatorTypes, r2, i2, e10)));
  }
  e.s(["R", 0, function(e10) {
    return "object" === (0, ee.f)(e10) && (0, et.f)(e10.match) && Array.isArray(e10.propagatorTypes);
  }, "S", 0, ec], 539408);
  let ed = 1;
  function ef() {
    let e10 = ed;
    return ed += 1, e10;
  }
  var ep = e.i(328275), em = e.i(328861), eg = e.i(401017);
  function ev(e10) {
    return (0, er.H)(e10) && e10 < 0 ? void 0 : e10;
  }
  let ey = { ACTION: "action", ERROR: "error", LONG_TASK: "long_task", VIEW: "view", RESOURCE: "resource", VITAL: "vital" }, eb = { LONG_TASK: "long-task", LONG_ANIMATION_FRAME: "long-animation-frame" }, eh = { INITIAL_LOAD: "initial_load", ROUTE_CHANGE: "route_change", BF_CACHE: "bf_cache" }, eS = { CLICK: "click", CUSTOM: "custom" }, ew = { RAGE_CLICK: "rage_click", ERROR_CLICK: "error_click", DEAD_CLICK: "dead_click" }, e_ = { DURATION: "duration" };
  function eT({ lifeCycle: e10, isChildEvent: t10, onChange: n2 = y.z }) {
    let r2 = { errorCount: 0, longTaskCount: 0, resourceCount: 0, actionCount: 0, frustrationCount: 0 }, i2 = e10.subscribe(13, (e11) => {
      var i3;
      if ("view" !== e11.type && "vital" !== e11.type && t10(e11)) switch (e11.type) {
        case ey.ERROR:
          r2.errorCount += 1, n2();
          break;
        case ey.ACTION:
          r2.actionCount += 1, e11.action.frustration && (r2.frustrationCount += e11.action.frustration.type.length), n2();
          break;
        case ey.LONG_TASK:
          r2.longTaskCount += 1, n2();
          break;
        case ey.RESOURCE:
          (null == (i3 = e11._dd) ? void 0 : i3.discarded) || (r2.resourceCount += 1, n2());
      }
    });
    return { stop: () => {
      i2.unsubscribe();
    }, eventCounts: r2 };
  }
  e.s(["C", 0, eS, "j", 0, ew, "A", 0, ey, "n", 0, eb, "B", 0, eh, "J", 0, e_], 450653);
  var eE = e.i(442504), eA = e.i(124385);
  function eC(e10, n2) {
    return new b.S((r2) => {
      var i2;
      let o2, s2;
      if (!window.PerformanceObserver) return;
      let a2 = (e11) => {
        let t10 = e11.filter((e12) => {
          var t11;
          return !((t11 = e12).entryType === u.RESOURCE && (!Y(t11.name) || !z(t11)));
        });
        t10.length > 0 && r2.notify(t10);
      }, c2 = true, l2 = new PerformanceObserver((0, v.l)((e11) => {
        c2 ? o2 = (0, eE.Q)(() => a2(e11.getEntries())) : a2(e11.getEntries());
      }));
      try {
        l2.observe(n2);
      } catch (e11) {
        if ([u.RESOURCE, u.NAVIGATION, u.LONG_TASK, u.PAINT].includes(n2.type)) {
          n2.buffered && (o2 = (0, eE.Q)(() => a2(performance.getEntriesByType(n2.type))));
          try {
            l2.observe({ entryTypes: [n2.type] });
          } catch (e12) {
            return;
          }
        }
      }
      return c2 = false, i2 = e10, !t && void 0 !== window.performance && "getEntries" in performance && "addEventListener" in performance && (t = (0, eA.W)(i2, performance, "resourcetimingbufferfull", () => {
        performance.clearResourceTimings();
      })), eR(u.FIRST_INPUT) || n2.type !== u.FIRST_INPUT || ({ stop: s2 } = (function(e11, t10) {
        let n3 = (0, k.C)(), r3 = false, { stop: i3 } = (0, eA.U)(e11, window, ["click", "mousedown", "keydown", "touchstart", "pointerdown"], (t11) => {
          var n4, r4;
          if (!t11.cancelable) return;
          let i4 = { entryType: "first-input", processingStart: (0, k.H)(), processingEnd: (0, k.H)(), startTime: t11.timeStamp, duration: 0, name: "", cancelable: false, target: null, toJSON: () => ({}) };
          "pointerdown" === t11.type ? (n4 = e11, r4 = i4, (0, eA.U)(n4, window, ["pointerup", "pointercancel"], (e12) => {
            "pointerup" === e12.type && o3(r4);
          }, { once: true })) : o3(i4);
        }, { passive: true, capture: true });
        return { stop: i3 };
        function o3(e12) {
          if (!r3) {
            r3 = true, i3();
            let o4 = e12.processingStart - e12.startTime;
            o4 >= 0 && o4 < (0, k.C)() - n3 && t10(e12);
          }
        }
      })(e10, (e11) => {
        a2([e11]);
      })), () => {
        l2.disconnect(), s2 && s2(), (0, eE.z)(o2);
      };
    });
  }
  function eR(e10) {
    return window.PerformanceObserver && void 0 !== PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes(e10);
  }
  function eI(e10) {
    return e10.nodeType === Node.TEXT_NODE;
  }
  function ex(e10) {
    return e10.nodeType === Node.COMMENT_NODE;
  }
  function eO(e10) {
    return e10.nodeType === Node.ELEMENT_NODE;
  }
  function ek(e10) {
    return eO(e10) && !!e10.shadowRoot;
  }
  function eN(e10) {
    return !!e10.host && e10.nodeType === Node.DOCUMENT_FRAGMENT_NODE && eO(e10.host);
  }
  function eL(e10) {
    return eN(e10) ? e10.host : e10.parentNode;
  }
  (a = u || (u = {})).EVENT = "event", a.FIRST_INPUT = "first-input", a.LARGEST_CONTENTFUL_PAINT = "largest-contentful-paint", a.LAYOUT_SHIFT = "layout-shift", a.LONG_TASK = "longtask", a.LONG_ANIMATION_FRAME = "long-animation-frame", a.NAVIGATION = "navigation", a.PAINT = "paint", a.RESOURCE = "resource", a.VISIBILITY_STATE = "visibility-state", e.s(["T", 0, u, "y", 0, eC, "b", 0, eR], 66272), e.s(["z", 0, function(e10, t10) {
    let n2 = e10.firstChild;
    for (; n2; ) t10(n2), n2 = n2.nextSibling;
    ek(e10) && t10(e10.shadowRoot);
  }, "I", 0, eL, "a", 0, function(e10) {
    return e10.childNodes.length > 0 || ek(e10);
  }, "D", 0, ex, "h", 0, eO, "c", 0, ek, "i", 0, eN, "A", 0, eI], 158239);
  let eM = "data-dd-excluded-activity-mutations";
  function e$(e10, t10, n2) {
    let r2, i2 = false, o2 = (0, eE.Q)((0, v.l)(() => c2({ hadActivity: false })), 100), s2 = void 0 !== n2 ? (0, eE.Q)((0, v.l)(() => c2({ hadActivity: true, end: (0, k.J)() })), n2) : void 0, a2 = e10.subscribe(({ isBusy: e11 }) => {
      (0, eE.z)(o2), (0, eE.z)(r2);
      let t11 = (0, k.J)();
      e11 || (r2 = (0, eE.Q)((0, v.l)(() => c2({ hadActivity: true, end: t11 })), 100));
    }), u2 = () => {
      i2 = true, (0, eE.z)(o2), (0, eE.z)(r2), (0, eE.z)(s2), a2.unsubscribe();
    };
    function c2(e11) {
      i2 || (u2(), t10(e11));
    }
    return { stop: u2 };
  }
  function eP(e10, t10, n2, r2) {
    return new b.S((i2) => {
      let o2, s2 = [], a2 = 0;
      return s2.push(t10.subscribe((e11) => {
        e11.every(eD) || c2();
      }), n2.subscribe(c2), eC(r2, { type: u.RESOURCE }).subscribe((e11) => {
        e11.some((e12) => !eU(r2, e12.name)) && c2();
      }), e10.subscribe(7, (e11) => {
        eU(r2, e11.url) || (void 0 === o2 && (o2 = e11.requestIndex), a2 += 1, c2());
      }), e10.subscribe(8, (e11) => {
        eU(r2, e11.url) || void 0 === o2 || e11.requestIndex < o2 || (a2 -= 1, c2());
      })), () => {
        s2.forEach((e11) => e11.unsubscribe());
      };
      function c2() {
        i2.notify({ isBusy: a2 > 0 });
      }
    });
  }
  function eU(e10, t10) {
    return (0, et.c)(e10.excludedActivityUrls, t10);
  }
  function eD(e10) {
    let t10 = "characterData" === e10.type ? e10.target.parentElement : e10.target;
    return !!(t10 && eO(t10) && t10.matches(`[${eM}], [${eM}] *`));
  }
  let eB = { IGNORE: "ignore", HIDDEN: "hidden", ALLOW: en.v.ALLOW, MASK: en.v.MASK, MASK_USER_INPUT: en.v.MASK_USER_INPUT }, eG = "data-dd-privacy", eH = { INPUT: true, OUTPUT: true, TEXTAREA: true, SELECT: true, OPTION: true, DATALIST: true, OPTGROUP: true };
  function eV(e10, t10, n2) {
    if (n2 && n2.has(e10)) return n2.get(e10);
    let r2 = eL(e10), i2 = r2 ? eV(r2, t10, n2) : t10, o2 = ez(eF(e10), i2);
    return n2 && n2.set(e10, o2), o2;
  }
  function ez(e10, t10) {
    switch (t10) {
      case eB.HIDDEN:
      case eB.IGNORE:
        return t10;
    }
    switch (e10) {
      case eB.ALLOW:
      case eB.MASK:
      case eB.MASK_USER_INPUT:
      case eB.HIDDEN:
      case eB.IGNORE:
        return e10;
      default:
        return t10;
    }
  }
  function eF(e10) {
    if (eO(e10)) {
      if ("BASE" === e10.tagName) return eB.ALLOW;
      if ("INPUT" === e10.tagName) {
        if ("password" === e10.type || "email" === e10.type || "tel" === e10.type || "hidden" === e10.type) return eB.MASK;
        let t10 = e10.getAttribute("autocomplete");
        if (t10 && (t10.startsWith("cc-") || t10.endsWith("-password"))) return eB.MASK;
      }
      if (e10.matches(eK(eB.HIDDEN))) return eB.HIDDEN;
      if (e10.matches(eK(eB.MASK))) return eB.MASK;
      if (e10.matches(eK(eB.MASK_USER_INPUT))) return eB.MASK_USER_INPUT;
      if (e10.matches(eK(eB.ALLOW))) return eB.ALLOW;
      if ((function(e11) {
        if ("SCRIPT" === e11.nodeName) return true;
        if ("LINK" === e11.nodeName) {
          let e12 = t10("rel");
          return /preload|prefetch/i.test(e12) && "script" === t10("as") || "shortcut icon" === e12 || "icon" === e12;
        }
        if ("META" === e11.nodeName) {
          let n2 = t10("name"), r2 = t10("rel"), i2 = t10("property");
          return /^msapplication-tile(image|color)$/.test(n2) || "application-name" === n2 || "icon" === r2 || "apple-touch-icon" === r2 || "shortcut icon" === r2 || "keywords" === n2 || "description" === n2 || /^(og|twitter|fb):/.test(i2) || /^(og|twitter):/.test(n2) || "pinterest" === n2 || "robots" === n2 || "googlebot" === n2 || "bingbot" === n2 || e11.hasAttribute("http-equiv") || "author" === n2 || "generator" === n2 || "framework" === n2 || "publisher" === n2 || "progid" === n2 || /^article:/.test(i2) || /^product:/.test(i2) || "google-site-verification" === n2 || "yandex-verification" === n2 || "csrf-token" === n2 || "p:domain_verify" === n2 || "verify-v1" === n2 || "verification" === n2 || "shopify-checkout-api-token" === n2;
        }
        function t10(t11) {
          return (e11.getAttribute(t11) || "").toLowerCase();
        }
        return false;
      })(e10)) return eB.IGNORE;
    }
  }
  function ej(e10, t10) {
    switch (t10) {
      case eB.MASK:
      case eB.HIDDEN:
      case eB.IGNORE:
        return true;
      case eB.MASK_USER_INPUT:
        return eI(e10) ? eq(e10.parentNode) : eq(e10);
      default:
        return false;
    }
  }
  function eq(e10) {
    if (!e10 || e10.nodeType !== e10.ELEMENT_NODE) return false;
    if ("INPUT" === e10.tagName) switch (e10.type) {
      case "button":
      case "color":
      case "reset":
      case "submit":
        return false;
    }
    return !!eH[e10.tagName];
  }
  function eK(e10) {
    return `[${eG}="${e10}"], .dd-privacy-${e10}`;
  }
  e.s(["D", 0, "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==", "s", 0, "***", "K", 0, eB, "v", 0, eG, "z", 0, "hidden", "c", 0, eV, "P", 0, eF, "N", 0, eK, "G", 0, function(e10, t10, n2) {
    var r2;
    let i2 = null == (r2 = e10.parentElement) ? void 0 : r2.tagName, o2 = e10.textContent || "";
    if (!t10 || o2.trim()) {
      if ("SCRIPT" === i2) o2 = "***";
      else if (n2 === eB.HIDDEN) o2 = "***";
      else if (ej(e10, n2)) if ("DATALIST" === i2 || "SELECT" === i2 || "OPTGROUP" === i2) {
        if (!o2.trim()) return;
      } else o2 = "OPTION" === i2 ? "***" : o2.replace(/\S/g, "x");
      return o2;
    }
  }, "U", 0, ez, "u", 0, ej], 942637);
  let eW = "data-dd-action-name";
  function eY(e10, t10) {
    let n2 = e10.closest(`[${t10}]`);
    if (n2) return e0(eQ(n2.getAttribute(t10).trim()));
  }
  let eJ = [(e10, t10) => {
    if ("labels" in e10 && e10.labels && e10.labels.length > 0) return e2(e10.labels[0], t10);
  }, (e10) => {
    if ("INPUT" === e10.nodeName) {
      let t10 = e10.getAttribute("type");
      if ("button" === t10 || "submit" === t10 || "reset" === t10) return { name: e10.value, nameSource: "text_content" };
    }
  }, (e10, t10, n2) => {
    if ("BUTTON" === e10.nodeName || "LABEL" === e10.nodeName || "button" === e10.getAttribute("role")) return e2(e10, t10, n2);
  }, (e10) => e1(e10, "aria-label"), (e10, t10, n2) => {
    let r2 = e10.getAttribute("aria-labelledby");
    if (r2) return { name: r2.split(/\s+/).map((t11) => {
      var n3, r3;
      return n3 = e10, r3 = t11, n3.ownerDocument ? n3.ownerDocument.getElementById(r3) : null;
    }).filter((e11) => !!e11).map((e11) => e5(e11, t10, n2)).join(" "), nameSource: "text_content" };
  }, (e10) => e1(e10, "alt"), (e10) => e1(e10, "name"), (e10) => e1(e10, "title"), (e10) => e1(e10, "placeholder"), (e10, t10) => {
    if ("options" in e10 && e10.options.length > 0) return e2(e10.options[0], t10);
  }], eX = [(e10, t10, n2) => e2(e10, t10, n2)];
  function eZ(e10, t10, n2, r2) {
    let i2 = e10, o2 = 0;
    for (; o2 <= 10 && i2 && "BODY" !== i2.nodeName && "HTML" !== i2.nodeName && "HEAD" !== i2.nodeName; ) {
      for (let e11 of n2) {
        let n3 = e11(i2, t10, r2);
        if (n3) {
          let { name: e12, nameSource: t11 } = n3, r3 = e12 && e12.trim();
          if (r3) return { name: e0(eQ(r3)), nameSource: t11 };
        }
      }
      if ("FORM" === i2.nodeName) break;
      i2 = i2.parentElement, o2 += 1;
    }
  }
  function eQ(e10) {
    return e10.replace(/\s+/g, " ");
  }
  function e0(e10) {
    return e10.length > 100 ? `${(0, em.C)(e10, 100)} [...]` : e10;
  }
  function e1(e10, t10) {
    return { name: e10.getAttribute(t10) || "", nameSource: "standard_attribute" };
  }
  function e2(e10, t10, n2) {
    return { name: e5(e10, t10, n2) || "", nameSource: "text_content" };
  }
  function e5(e10, t10, n2) {
    if (!e10.isContentEditable) {
      if ("innerText" in e10) {
        let r2 = e10.innerText, i2 = (t11) => {
          let n3 = e10.querySelectorAll(t11);
          for (let e11 = 0; e11 < n3.length; e11 += 1) {
            let t12 = n3[e11];
            if ("innerText" in t12) {
              let e12 = t12.innerText;
              e12 && e12.trim().length > 0 && (r2 = r2.replace(e12, ""));
            }
          }
        };
        return i2(`[${eW}]`), t10 && i2(`[${t10}]`), n2 && i2(`${eK(eB.HIDDEN)}, ${eK(eB.MASK)}`), r2;
      }
      return e10.textContent;
    }
  }
  let e4 = [eW, "data-testid", "data-test", "data-qa", "data-cy", "data-test-id", "data-qa-id", "data-testing", "data-component", "data-element", "data-source-file"], e3 = [e8, function(e10) {
    if (e10.id && !e9(e10.id)) return `#${CSS.escape(e10.id)}`;
  }], e6 = [e8, function(e10) {
    if ("BODY" === e10.tagName) return;
    let t10 = e10.classList;
    for (let n2 = 0; n2 < t10.length; n2 += 1) {
      let r2 = t10[n2];
      if (!e9(r2)) return `${CSS.escape(e10.tagName)}.${CSS.escape(r2)}`;
    }
  }, function(e10) {
    return CSS.escape(e10.tagName);
  }];
  function e7(e10, t10) {
    let n2;
    if (!e10.isConnected) return;
    let r2 = e10;
    for (; r2 && "HTML" !== r2.nodeName; ) {
      let e11 = te(r2, e3, tt, t10, n2);
      if (e11) return e11;
      n2 = te(r2, e6, tn, t10, n2) || tr((function(e12) {
        let t11 = e12.parentElement.firstElementChild, n3 = 1;
        for (; t11 && t11 !== e12; ) t11.tagName === e12.tagName && (n3 += 1), t11 = t11.nextElementSibling;
        return `${CSS.escape(e12.tagName)}:nth-of-type(${n3})`;
      })(r2), n2), r2 = r2.parentElement;
    }
    return n2;
  }
  function e9(e10) {
    return /[0-9]/.test(e10);
  }
  function e8(e10, t10) {
    if (t10) {
      let e11 = n2(t10);
      if (e11) return e11;
    }
    for (let e11 of e4) {
      let t11 = n2(e11);
      if (t11) return t11;
    }
    function n2(t11) {
      if (e10.hasAttribute(t11)) return `${CSS.escape(e10.tagName)}[${t11}="${CSS.escape(e10.getAttribute(t11))}"]`;
    }
  }
  function te(e10, t10, n2, r2, i2) {
    for (let o2 of t10) {
      let t11 = o2(e10, r2);
      if (t11 && n2(e10, t11, i2)) return tr(t11, i2);
    }
  }
  function tt(e10, t10, n2) {
    return 1 === e10.ownerDocument.querySelectorAll(tr(t10, n2)).length;
  }
  function tn(e10, t10, n2) {
    let r2;
    if (void 0 === n2) r2 = (e11) => e11.matches(t10);
    else {
      let e11 = tr(`${t10}:scope`, n2);
      r2 = (t11) => null !== t11.querySelector(e11);
    }
    let i2 = e10.parentElement.firstElementChild;
    for (; i2; ) {
      if (i2 !== e10 && r2(i2)) return false;
      i2 = i2.nextElementSibling;
    }
    return true;
  }
  function tr(e10, t10) {
    return t10 ? `${e10}>${t10}` : e10;
  }
  e.s(["z", 0, e4, "H", 0, e7], 371598);
  let ti = k.R;
  function to() {
    let e10 = window.getSelection();
    return !e10 || e10.isCollapsed;
  }
  function ts(e10) {
    return e10.target instanceof Element && false !== e10.isPrimary;
  }
  function ta(e10) {
    if (e10.hasPageActivity || e10.getUserActivity().input || e10.getUserActivity().scroll) return false;
    let t10 = e10.event.target;
    return "LABEL" === t10.tagName && t10.hasAttribute("for") && (t10 = document.getElementById(t10.getAttribute("for"))), !t10 || !t10.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="range"]),textarea,select,[contenteditable],[contenteditable] *,canvas,a[href],a[href] *');
  }
  let tu = 10 * k.R, tc = /* @__PURE__ */ new Map();
  function tl(e10, t10) {
    tc.set(e10, t10), tc.forEach((e11, t11) => {
      (0, k.G)(t11, (0, k.H)()) > tu && tc.delete(t11);
    });
  }
  let td = 5 * k._;
  function tf(e10) {
    let t10 = tp(e10) ? { action: { id: e10.id, loading_time: ev((0, k.T)(e10.duration)), frustration: { type: e10.frustrationTypes }, error: { count: e10.counts.errorCount }, long_task: { count: e10.counts.longTaskCount }, resource: { count: e10.counts.resourceCount } }, _dd: { action: { target: e10.target, position: e10.position, name_source: e10.nameSource } } } : { context: e10.context }, n2 = (0, ep.i)({ action: { id: (0, em.o)(), target: { name: e10.name }, type: e10.type }, date: e10.startClocks.timeStamp, type: ey.ACTION }, t10), r2 = tp(e10) ? e10.duration : void 0, i2 = tp(e10) ? { events: e10.events } : { handlingStack: e10.handlingStack };
    return { rawRumEvent: n2, duration: r2, startTime: e10.startClocks.relative, domainContext: i2 };
  }
  function tp(e10) {
    return e10.type !== eS.CUSTOM;
  }
  var tm = e.i(592568), tg = e.i(797719), tv = e.i(242958), ty = e.i(449305), tb = e.i(345501);
  function th(e10, t10) {
    var n2;
    let r2, i2;
    if (window.requestIdleCallback && window.cancelIdleCallback) {
      let n3 = window.requestIdleCallback((0, v.l)(e10), t10);
      return () => window.cancelIdleCallback(n3);
    }
    return n2 = e10, r2 = (0, k.C)(), i2 = (0, eE.Q)(() => {
      n2({ didTimeout: false, timeRemaining: () => Math.max(0, 50 - ((0, k.C)() - r2)) });
    }, 0), () => (0, eE.z)(i2);
  }
  e.s(["f", 0, th], 380466);
  let tS = k.R, tw = /* @__PURE__ */ new WeakSet();
  function t_(e10) {
    return (0, k.z)(e10.startTime, e10.duration);
  }
  function tT(e10, t10, n2) {
    return document.readyState === t10 || "complete" === document.readyState ? (n2(), { stop: y.z }) : (0, eA.W)(e10, window, "complete" === t10 ? "load" : "DOMContentLoaded", n2, { once: true });
  }
  e.s(["m", 0, function(e10, t10) {
    return new Promise((n2) => {
      tT(e10, t10, n2);
    });
  }, "h", 0, tT], 796411);
  let tE = 2 * k._;
  function tA(e10, t10) {
    let n2 = t10 && Number(t10);
    if (e10 && n2) return { traceId: e10, traceTime: n2 };
  }
  function tC(e10) {
    if (e10 && ex(e10)) {
      let t10 = /^\s*DATADOG;(.*?)\s*$/.exec(e10.data);
      if (t10) return t10[1];
    }
  }
  function tR() {
    if (eR(u.NAVIGATION)) {
      let e11 = performance.getEntriesByType(u.NAVIGATION)[0];
      if (e11) return e11;
    }
    let e10 = (function() {
      let e11 = {}, t11 = performance.timing;
      for (let n2 in t11) if ((0, er.H)(t11[n2])) {
        let r2 = t11[n2];
        e11[n2] = 0 === r2 ? 0 : (0, k.D)(r2);
      }
      return e11;
    })(), t10 = { entryType: u.NAVIGATION, initiatorType: "navigation", name: window.location.href, startTime: 0, duration: e10.loadEventEnd, decodedBodySize: 0, encodedBodySize: 0, transferSize: 0, workerStart: 0, toJSON: () => ({ ...t10, toJSON: void 0 }), ...e10 };
    return t10;
  }
  function tI(e10, t10) {
    var n2;
    let r2 = (0, k.j)(e10.startTime), i2 = (function(e11, t11) {
      if (e11.traceId) return { _dd: { trace_id: e11.traceId, span_id: es(63).toString(), rule_psr: t11.rulePsr } };
    })(e10, t10);
    if (!t10.trackResources && !i2) return;
    let o2 = D(e10), s2 = tx(e10), a2 = H(e10), u2 = (0, ep.i)({ date: r2.timeStamp, resource: { id: (0, em.o)(), type: o2, duration: (0, k.T)(a2), url: e10.name, status_code: 0 === (n2 = e10.responseStatus) ? void 0 : n2, protocol: q(e10), delivery_type: K(e10) }, type: ey.RESOURCE, _dd: { discarded: !t10.trackResources } }, i2, s2);
    return { startTime: r2.relative, duration: a2, rawRumEvent: u2, domainContext: { performanceEntry: e10 } };
  }
  function tx(e10) {
    let { renderBlockingStatus: t10 } = e10;
    return { resource: { render_blocking_status: t10, ...W(e10), ...V(e10) } };
  }
  var tO = k, tk = e.i(595649);
  let tN = 10 * k._, tL = 10 * k._;
  function tM(e10, t10, n2 = window) {
    if ("hidden" === document.visibilityState) return { timeStamp: 0, stop: y.z };
    if (eR(u.VISIBILITY_STATE)) {
      let e11 = performance.getEntriesByType(u.VISIBILITY_STATE).filter((e12) => "hidden" === e12.name).find((e12) => e12.startTime >= t10.relative);
      if (e11) return { timeStamp: e11.startTime, stop: y.z };
    }
    let r2 = 1 / 0, { stop: i2 } = (0, eA.U)(e10, n2, ["pagehide", "visibilitychange"], (e11) => {
      ("pagehide" === e11.type || "hidden" === document.visibilityState) && (r2 = e11.timeStamp, i2());
    }, { capture: true });
    return { get timeStamp() {
      return r2;
    }, stop: i2 };
  }
  let t$ = (e10) => {
    var t10, n2;
    let r2, i2, o2, s2;
    return e10.previousRect.width * e10.previousRect.height + e10.currentRect.width * e10.currentRect.height - (t10 = e10.previousRect, n2 = e10.currentRect, r2 = Math.max(t10.left, n2.left), i2 = Math.max(t10.top, n2.top), o2 = Math.min(t10.right, n2.right), s2 = Math.min(t10.bottom, n2.bottom), r2 >= o2 || i2 >= s2 ? 0 : (o2 - r2) * (s2 - i2));
  };
  function tP({ x: e10, y: t10, width: n2, height: r2 }) {
    return { x: e10, y: t10, width: n2, height: r2 };
  }
  let tU = 5 * k.R, tD = k.R, tB = 0, tG = 1 / 0, tH = 0, tV = () => n ? tB : window.performance.interactionCount || 0, tz = +k._;
  function tF() {
    let e10 = window.visualViewport;
    return Math.round(e10 ? e10.pageTop - e10.offsetTop : void 0 !== window.scrollY ? window.scrollY : window.pageYOffset || 0);
  }
  function tj(e10) {
    var t10;
    return r || (t10 = e10, r = new b.S((e11) => {
      let { throttled: n2 } = (0, y.N)(() => {
        e11.notify(tq());
      }, 200);
      return (0, eA.W)(t10, window, "resize", n2, { capture: true, passive: true }).stop;
    })), r;
  }
  function tq() {
    let e10 = window.visualViewport;
    return e10 ? { width: Number(e10.width * e10.scale), height: Number(e10.height * e10.scale) } : { width: Number(window.innerWidth || 0), height: Number(window.innerHeight || 0) };
  }
  e.s(["s", 0, function() {
    let e10 = window.visualViewport;
    return Math.round(e10 ? e10.pageLeft - e10.offsetLeft : void 0 !== window.scrollX ? window.scrollX : window.pageXOffset || 0);
  }, "w", 0, tF], 748407), e.s(["P", 0, tq, "z", 0, tj], 384641);
  let tK = k.R, tW = 5 * tO._, tY = 5 * tO._;
  function tJ(e10) {
    let t10 = e10.indexOf("?");
    return t10 < 0 ? e10 : e10.slice(0, t10);
  }
  var tX = e.i(308823), tZ = e.i(217326);
  let tQ = E.d;
  function t0(e10) {
    return Object.prototype.hasOwnProperty.call(history, e10) ? history : History.prototype;
  }
  let t1 = E.d, t2 = 10 * k.R;
  function t5() {
    0 !== i.batchCount && ((0, d.W)("Customer data measures", i), t6());
  }
  function t4() {
    return { min: 1 / 0, max: 0, sum: 0 };
  }
  function t3(e10, t10) {
    e10.sum += t10, e10.min = Math.min(e10.min, t10), e10.max = Math.max(e10.max, t10);
  }
  function t6() {
    i = { batchCount: 0, batchBytesCount: t4(), batchMessagesCount: t4() };
  }
  let t7 = E.d;
  function t9() {
    return "hidden" === document.visibilityState ? "hidden" : document.hasFocus() ? "active" : "passive";
  }
  function t8(e10, t10, n2) {
    function r2(n3) {
      var r3, i2;
      let o2;
      t10.wasInPageStateDuringPeriod("frozen", n3.startClocks.relative, n3.duration) || e10.notify(12, (i2 = true, o2 = { date: (r3 = n3).startClocks.timeStamp, vital: { id: (0, em.o)(), type: r3.type, name: r3.name, duration: (0, k.T)(r3.duration), description: r3.description }, type: ey.VITAL, context: r3.context }, i2 && (o2._dd = { vital: { computed_value: true } }), { rawRumEvent: o2, startTime: r3.startClocks.relative, duration: r3.duration, domainContext: {} }));
    }
    return { addDurationVital: r2, startDurationVital: (e11, t11 = {}) => ne(n2, e11, t11), stopDurationVital: (e11, t11 = {}) => {
      nt(r2, n2, e11, t11);
    } };
  }
  function ne({ vitalsByName: e10, vitalsByReference: t10 }, n2, r2 = {}) {
    let i2 = { name: n2, startClocks: (0, k.o)(), context: r2.context, description: r2.description }, o2 = { __dd_vital_reference: true };
    return e10.set(n2, i2), t10.set(o2, i2), o2;
  }
  function nt(e10, { vitalsByName: t10, vitalsByReference: n2 }, r2, i2 = {}) {
    var o2, s2, a2, u2, c2;
    let l2 = "string" == typeof r2 ? t10.get(r2) : n2.get(r2);
    l2 && (e10((o2 = l2, s2 = l2.startClocks, a2 = i2, u2 = (0, k.o)(), { name: o2.name, type: e_.DURATION, startClocks: s2, duration: (0, k.G)(s2.timeStamp, u2.timeStamp), context: (0, ep.i)(o2.context, a2.context), description: null != (c2 = a2.description) ? c2 : o2.description })), "string" == typeof r2 ? t10.delete(r2) : n2.delete(r2));
  }
  e.s(["e", 0, function() {
    return { vitalsByName: /* @__PURE__ */ new Map(), vitalsByReference: /* @__PURE__ */ new WeakMap() };
  }, "k", 0, ne, "Y", 0, t8, "a", 0, nt], 197038);
  var nn = e.i(774557);
  let nr = k.R;
  function ni(e10, t10) {
    let n2 = (0, em.H)(document.cookie, e10), r2 = (0, eE.y)(() => {
      let r3 = (0, em.H)(document.cookie, e10);
      r3 !== n2 && t10(r3);
    }, nr);
    return () => {
      (0, eE.x)(r2);
    };
  }
  let no = "datadog-ci-visibility-test-execution-id";
  var ns = e.i(376426), na = e.i(275056), nu = e.i(421243), nc = e.i(287555);
  function nl(e10) {
    return "object" === (0, ee.f)(e10);
  }
  let nd = { "view.name": "string", "view.url": "string", "view.referrer": "string" }, nf = { context: "object" }, np = { service: "string", version: "string" };
  var nm = e.i(575599);
  let ng = eg.x, nv = [ey.ACTION, ey.ERROR, ey.LONG_TASK, ey.RESOURCE, ey.VITAL];
  e.s(["f", 0, function(e10, t10, r2, a2, h2, w2, E2, L2, M2) {
    var U2, D2, B2, V2, j2, W2, J2, et2, en2, ei2, eo2;
    let es2, ea2, eu2, el2, ed2, e_2, ex2, ek2 = [], eN2 = new T(), eL2 = ng();
    eN2.subscribe(13, (e11) => (0, c.f)("rum", e11));
    let eM2 = (e11) => {
      eN2.notify(14, { error: e11 }), (0, d.Y)("Error reported to customer", { "error.message": e11.message });
    }, eU2 = (0, l.y)(e10), eD2 = eU2.subscribe((e11) => {
      eN2.notify(11, e11);
    });
    ek2.push(() => eD2.unsubscribe());
    let eG2 = (0, d.O)("browser-rum-sdk", e10, eL2, eM2, eU2, h2);
    ek2.push(eG2.stop);
    let eH2 = (0, f.K)() ? (es2 = { id: "00000000-aaaa-0000-aaaa-000000000000", sessionReplay: +!!(0, f.S)("records") }, { findTrackedSession: () => es2, expire: y.z, expireObservable: new b.S(), setForcedReplay: y.z }) : ((ea2 = (0, tX.f)(e10, "rum", (t11) => {
      var n2, r3, i2;
      return n2 = e10, "0" === (i2 = r3 = t11) || "1" === i2 || "2" === i2 ? r3 : (0, er.e)(n2.sessionSampleRate) ? (0, er.e)(n2.sessionReplaySampleRate) ? "1" : "2" : "0";
    }, w2)).expireObservable.subscribe(() => {
      eN2.notify(9);
    }), ea2.renewObservable.subscribe(() => {
      eN2.notify(10);
    }), ea2.sessionStateUpdateObservable.subscribe(({ previousState: e11, newState: t11 }) => {
      if (!e11.forcedReplay && t11.forcedReplay) {
        let e13 = ea2.findSession();
        e13 && (e13.isReplayForced = true);
      }
    }), { findTrackedSession: (e11) => {
      let t11 = ea2.findSession(e11);
      if (t11 && "0" !== t11.trackingType) return { id: t11.id, sessionReplay: "1" === t11.trackingType ? 1 : 2 * !!t11.isReplayForced, anonymousId: t11.anonymousId };
    }, expire: ea2.expire, expireObservable: ea2.expireObservable, setForcedReplay: () => ea2.updateSessionState({ forcedReplay: "1" }) });
    if ((0, f.K)()) {
      let e11;
      e11 = (0, f.g)(), eN2.subscribe(13, (t11) => {
        e11.send("rum", t11);
      });
    } else {
      let t11, n2, r3 = (U2 = eH2.expireObservable, t11 = e10.replica, n2 = (0, tZ.f)(e10, { endpoint: e10.rumEndpointBuilder, encoder: h2(2) }, t11 && { endpoint: t11.rumEndpointBuilder, transformMessage: (e11) => (0, ep.i)(e11, { application: { id: t11.applicationId } }), encoder: h2(3) }, eM2, eU2, U2), eN2.subscribe(13, (e11) => {
        e11.type === ey.VIEW ? n2.upsert(e11, e11.view.id) : n2.add(e11);
      }), n2);
      ek2.push(() => r3.stop()), D2 = r3.flushObservable, eG2.enabled && (0, er.e)(e10.customerDataTelemetrySampleRate) && (t6(), o = false, eN2.subscribe(13, () => {
        o = true;
      }), D2.subscribe(({ bytesCount: e11, messagesCount: t12 }) => {
        o && (o = false, i.batchCount += 1, t3(i.batchBytesCount, e11), t3(i.batchMessagesCount, t12));
      }), (0, eE.y)(t5, t2));
    }
    let ez2 = S(), eF2 = (B2 = location, eu2 = (0, Q.P)(B2), new b.S((t11) => {
      var n2, r3;
      let { stop: i2 } = (function(e11, t12) {
        let { stop: n3 } = (0, _.m)(t0("pushState"), "pushState", ({ onPostCall: e13 }) => {
          e13(t12);
        }), { stop: r4 } = (0, _.m)(t0("replaceState"), "replaceState", ({ onPostCall: e13 }) => {
          e13(t12);
        }), { stop: i3 } = (0, eA.W)(e11, window, "popstate", t12);
        return { stop: () => {
          n3(), r4(), i3();
        } };
      })(e10, s2), { stop: o2 } = (n2 = e10, r3 = s2, (0, eA.W)(n2, window, "hashchange", r3));
      function s2() {
        if (eu2.href === B2.href) return;
        let e11 = (0, Q.P)(B2);
        t11.notify({ newLocation: e11, oldLocation: eu2 }), eu2 = e11;
      }
      return () => {
        i2(), o2();
      };
    })), { observable: ej2, stop: eq2 } = (function() {
      let e11 = new b.S(), { stop: t11 } = (0, _.m)(window, "open", () => e11.notify());
      return { observable: e11, stop: t11 };
    })();
    ek2.push(eq2), eL2.register(0, ({ eventType: t11 }) => ({ type: t11, _dd: { format_version: 2, drift: (0, k.K)(), configuration: { session_sample_rate: (0, er.I)(e10.sessionSampleRate, 3), session_replay_sample_rate: (0, er.I)(e10.sessionReplaySampleRate, 3), profiling_sample_rate: (0, er.I)(e10.profilingSampleRate, 3) }, browser_sdk_version: (0, f.K)() ? "6.18.0" : void 0, sdk_name: M2 }, application: { id: e10.applicationId }, date: (0, k.J)(), source: "browser" })), eL2.register(1, () => ({ application: { id: e10.applicationId } }));
    let eK2 = (function(e11, t11, n2 = 500) {
      let r3, i2 = (0, A.f)({ expireDelay: t7, maxEntries: 4e3 });
      eR(u.VISIBILITY_STATE) && performance.getEntriesByType(u.VISIBILITY_STATE).forEach((e13) => {
        s2("hidden" === e13.name ? "hidden" : "active", e13.startTime);
      }), s2(t9(), (0, k.H)());
      let { stop: o2 } = (0, eA.U)(t11, window, ["pageshow", "focus", "blur", "visibilitychange", "resume", "freeze", "pagehide"], (e13) => {
        var t12;
        s2("freeze" === (t12 = e13).type ? "frozen" : "pagehide" === t12.type ? t12.persisted ? "frozen" : "terminated" : t9(), e13.timeStamp);
      }, { capture: true });
      function s2(e13, t12 = (0, k.H)()) {
        e13 !== r3 && (r3 = e13, i2.closeActive(t12), i2.add({ state: r3, startTime: t12 }, t12));
      }
      function a3(e13, t12, n3) {
        return i2.findAll(t12, n3).some((t13) => t13.state === e13);
      }
      return e11.register(0, ({ startTime: e13, duration: t12 = 0, eventType: r4 }) => r4 === ey.VIEW ? { type: r4, _dd: { page_states: (function(e14, t13, n3) {
        if (0 !== e14.length) return e14.slice(-n3).reverse().map(({ state: e15, startTime: n4 }) => ({ state: e15, start: (0, k.T)((0, k.G)(t13, n4)) }));
      })(i2.findAll(e13, t12), e13, n2) } } : r4 === ey.ACTION || r4 === ey.ERROR ? { type: r4, view: { in_foreground: a3("active", e13, 0) } } : eg.Y), { wasInPageStateDuringPeriod: a3, addPageState: s2, stop: () => {
        o2(), i2.stop();
      } };
    })(eL2, e10), eQ2 = (el2 = (0, A.f)({ expireDelay: C }), eN2.subscribe(1, (e11) => {
      var t11;
      el2.add({ service: (t11 = e11).service, version: t11.version, context: t11.context, id: t11.id, name: t11.name, startClocks: t11.startClocks }, e11.startClocks.relative);
    }), eN2.subscribe(6, ({ endClocks: e11 }) => {
      el2.closeActive(e11.relative);
    }), eN2.subscribe(3, (e11) => {
      let t11 = el2.find(e11.startClocks.relative);
      t11 && (e11.name && (t11.name = e11.name), e11.context && (t11.context = e11.context), t11.sessionIsActive = e11.sessionIsActive);
    }), eN2.subscribe(10, () => {
      el2.reset();
    }), { findView: (e11) => el2.find(e11), stop: () => {
      el2.stop();
    } });
    ek2.push(() => eQ2.stop());
    let e02 = (function(e11, t11, n2, r3) {
      let i2, o2 = (0, A.f)({ expireDelay: tQ });
      e11.subscribe(1, ({ startClocks: e13 }) => {
        let t12 = r3.href;
        o2.add(a3({ url: t12, referrer: i2 || document.referrer }), e13.relative), i2 = t12;
      }), e11.subscribe(6, ({ endClocks: e13 }) => {
        o2.closeActive(e13.relative);
      });
      let s2 = n2.subscribe(({ newLocation: e13 }) => {
        let t12 = o2.find();
        if (t12) {
          let n3 = (0, k.H)();
          o2.closeActive(n3), o2.add(a3({ url: e13.href, referrer: t12.referrer }), n3);
        }
      });
      function a3({ url: e13, referrer: t12 }) {
        return { url: e13, referrer: t12 };
      }
      return t11.register(0, ({ startTime: e13, eventType: t12 }) => {
        let n3 = o2.find(e13);
        return n3 ? { type: t12, view: { url: n3.url, referrer: n3.referrer } } : eg.a;
      }), { findUrl: (e13) => o2.find(e13), stop: () => {
        s2.unsubscribe(), o2.stop();
      } };
    })(eN2, eL2, eF2, location);
    ek2.push(() => e02.stop());
    let e12 = (ed2 = (0, A.f)({ expireDelay: t1 }), eN2.subscribe(1, ({ startClocks: e11 }) => {
      ed2.add({}, e11.relative);
    }), eN2.subscribe(6, ({ endClocks: e11 }) => {
      ed2.closeActive(e11.relative);
    }), eL2.register(0, ({ startTime: t11, eventType: n2 }) => {
      if (!e10.trackFeatureFlagsForEvents.concat([ey.VIEW, ey.ERROR]).includes(n2)) return eg.Y;
      let r3 = ed2.find(t11);
      return !r3 || (0, Q.n)(r3) ? eg.Y : { type: n2, feature_flags: r3 };
    }), { addFeatureFlagEvaluation: (e11, t11) => {
      let n2 = ed2.find();
      n2 && (n2[e11] = t11);
    } });
    eL2.register(0, ({ eventType: e11, startTime: n2 }) => {
      let r3, i2, o2, s2 = eH2.findTrackedSession(n2), a3 = eQ2.findView(n2);
      return s2 && a3 ? (e11 === ey.VIEW ? (r3 = !!t10.getReplayStats(a3.id) || void 0, i2 = 1 === s2.sessionReplay, o2 = !!a3.sessionIsActive && void 0) : r3 = !!t10.isRecording() || void 0, { type: e11, session: { id: s2.id, type: "user", has_replay: r3, sampled_for_replay: i2, is_active: o2 } }) : eg.a;
    }), eL2.register(1, ({ startTime: e11 }) => {
      let t11 = eH2.findTrackedSession(e11);
      return t11 ? { session: { id: t11.id } } : eg.Y;
    }), eL2.register(0, ({ eventType: e11 }) => ({ type: e11, connectivity: (0, nm.f)() })), eL2.register(1, () => w2.isGranted() ? eg.Y : eg.a);
    let e22 = (0, m.x)(eL2, e10, "rum", true), e52 = (0, g.x)(eL2, e10, eH2, "rum"), e42 = (0, p.w)(eL2, e10, "rum"), { actionContexts: e32, addAction: e62, addEvent: e92, stop: e82 } = (function(e11, t11, n2, r3, i2, o2, a3) {
      let u2, c2, d2, f2, p2, m2, g2 = (e11.subscribe(0, (t12) => e11.notify(12, tf(t12))), t11.register(0, ({ startTime: e13, eventType: t12 }) => {
        if (t12 !== ey.ERROR && t12 !== ey.RESOURCE && t12 !== ey.LONG_TASK) return eg.Y;
        let n3 = u2.findActionId(e13);
        return n3 ? { type: t12, action: { id: n3 } } : eg.Y;
      }), t11.register(1, ({ startTime: e13 }) => ({ action: { id: u2.findActionId(e13) } })), u2 = { findActionId: y.z }, c2 = y.z, n2.trackUserInteractions && ({ actionContexts: u2, stop: c2 } = (function(e13, t12, n3, r4) {
        let i3, o3 = (0, A.f)({ expireDelay: td }), s2 = new b.S();
        e13.subscribe(10, () => {
          o3.reset();
        }), e13.subscribe(5, c3), e13.subscribe(11, (e14) => {
          e14.reason === l.C.UNLOADING && c3();
        });
        let { stop: a4 } = (function(e14, { onPointerDown: t13, onPointerUp: n4 }) {
          let r5, i4, o4 = { selection: false, input: false, scroll: false }, s3 = [(0, eA.W)(e14, window, "pointerdown", (e15) => {
            ts(e15) && (r5 = to(), o4 = { selection: false, input: false, scroll: false }, i4 = t13(e15));
          }, { capture: true }), (0, eA.W)(e14, window, "selectionchange", () => {
            r5 && to() || (o4.selection = true);
          }, { capture: true }), (0, eA.W)(e14, window, "scroll", () => {
            o4.scroll = true;
          }, { capture: true, passive: true }), (0, eA.W)(e14, window, "pointerup", (e15) => {
            if (ts(e15) && i4) {
              let t14 = o4;
              n4(i4, e15, () => t14), i4 = void 0;
            }
          }, { capture: true }), (0, eA.W)(e14, window, "input", () => {
            o4.input = true;
          }, { capture: true })];
          return { stop: () => {
            s3.forEach((e15) => e15.stop());
          } };
        })(r4, { onPointerDown: (i4) => (function(e14, t13, n4, r5, i5) {
          var o4, s3, a5, u4;
          let c4, l2, d3, f3 = e14.enablePrivacyForActionName ? eV(r5.target, e14.defaultPrivacyLevel) : eB.ALLOW;
          if (f3 === eB.HIDDEN) return;
          let p3 = (s3 = r5, a5 = f3, u4 = e14, c4 = s3.target.getBoundingClientRect(), (l2 = e7(s3.target, u4.actionNameAttribute)) && tl(s3.timeStamp, l2), d3 = (function(e15, { enablePrivacyForActionName: t14, actionNameAttribute: n5 }, r6) {
            let i6 = eY(e15, eW) || n5 && eY(e15, n5);
            return i6 ? { name: i6, nameSource: "custom_attribute" } : r6 === eB.MASK ? { name: "Masked Element", nameSource: "mask_placeholder" } : eZ(e15, n5, eJ, t14) || eZ(e15, n5, eX, t14) || { name: "", nameSource: "blank" };
          })(s3.target, u4, a5), { type: eS.CLICK, target: { width: Math.round(c4.width), height: Math.round(c4.height), selector: l2 }, position: { x: Math.round(s3.clientX - c4.left), y: Math.round(s3.clientY - c4.top) }, name: d3.name, nameSource: d3.nameSource }), m3 = false;
          return o4 = (e15) => {
            m3 = e15.hadActivity;
          }, e$(eP(t13, n4, i5, e14), o4, 100), { clickActionBase: p3, hadActivityOnPointerDown: () => m3 };
        })(r4, e13, t12, i4, n3), onPointerUp: ({ clickActionBase: i4, hadActivityOnPointerDown: a5 }, c4, l2) => {
          !(function(e14, t13, n4, r5, i5, o4, s3, a6, u4, c5, l3) {
            var d3, f3;
            let p3 = (function e15(t14, n5, r6, i6, o5) {
              let s4, a7 = (0, em.o)(), u5 = (0, k.o)(), c6 = n5.add(a7, u5.relative), l4 = eT({ lifeCycle: t14, isChildEvent: (e16) => void 0 !== e16.action && (Array.isArray(e16.action.id) ? e16.action.id.includes(a7) : e16.action.id === a7) }), d4 = 0, f4 = [], p4 = new b.S();
              function m4(e16) {
                0 === d4 && (d4 = 1, (s4 = e16) ? c6.close((0, k.D)(s4)) : c6.remove(), l4.stop(), p4.notify());
              }
              return { event: o5, stop: m4, stopObservable: p4, get hasError() {
                return l4.eventCounts.errorCount > 0;
              }, get hasPageActivity() {
                return void 0 !== s4;
              }, getUserActivity: r6, addFrustration: (e16) => {
                f4.push(e16);
              }, startClocks: u5, isStopped: () => 1 === d4 || 2 === d4, clone: () => e15(t14, n5, r6, i6, o5), validate: (e16) => {
                if (m4(), 1 !== d4) return;
                let { resourceCount: n6, errorCount: r7, longTaskCount: c7 } = l4.eventCounts, p5 = { duration: s4 && (0, k.G)(u5.timeStamp, s4), startClocks: u5, id: a7, frustrationTypes: f4, counts: { resourceCount: n6, errorCount: r7, longTaskCount: c7 }, events: null != e16 ? e16 : [o5], event: o5, ...i6 };
                t14.notify(0, p5), d4 = 2;
              }, discard: () => {
                m4(), d4 = 2;
              } };
            })(t13, i5, c5, a6, u4);
            s3(p3);
            let m3 = null == (d3 = null == a6 ? void 0 : a6.target) ? void 0 : d3.selector;
            m3 && tl(u4.timeStamp, m3);
            let { stop: g3 } = (f3 = (e15) => {
              e15.hadActivity && e15.end < p3.startClocks.timeStamp ? p3.discard() : e15.hadActivity ? p3.stop(e15.end) : l3() ? p3.stop(p3.startClocks.timeStamp) : p3.stop();
            }, e$(eP(t13, n4, r5, e14), f3, tu)), v2 = t13.subscribe(5, ({ endClocks: e15 }) => {
              p3.stop(e15.timeStamp);
            }), y2 = o4.subscribe(() => {
              p3.stop();
            });
            p3.stopObservable.subscribe(() => {
              v2.unsubscribe(), g3(), y2.unsubscribe();
            });
          })(r4, e13, t12, n3, o3, s2, u3, i4, c4, l2, a5);
        } });
        return { stop: () => {
          c3(), s2.notify(), a4();
        }, actionContexts: { findActionId: (e14) => o3.findAll(e14) } };
        function u3(e14) {
          if (!i3 || !i3.tryAppend(e14)) {
            let t13 = e14.clone();
            i3 = (function(e15, t14) {
              let n4, r5 = [], i4 = 0;
              function o4(e16) {
                e16.stopObservable.subscribe(s3), r5.push(e16), (0, eE.z)(n4), n4 = (0, eE.Q)(a5, ti);
              }
              function s3() {
                1 === i4 && r5.every((e16) => e16.isStopped()) && (i4 = 2, t14(r5));
              }
              function a5() {
                (0, eE.z)(n4), 0 === i4 && (i4 = 1, s3());
              }
              return o4(e15), { tryAppend: (e16) => {
                var t15, n5, s4, u4;
                return 0 === i4 && (!(r5.length > 0) || (t15 = r5[r5.length - 1].event, n5 = e16.event, t15.target === n5.target && 100 >= (s4 = t15, u4 = n5, Math.sqrt(Math.pow(s4.clientX - u4.clientX, 2) + Math.pow(s4.clientY - u4.clientY, 2))) && t15.timeStamp - n5.timeStamp <= ti) ? (o4(e16), true) : (a5(), false));
              }, stop: () => {
                a5();
              } };
            })(e14, (e15) => {
              !(function(e16, t14) {
                let { isRage: n4 } = (function(e17, t15) {
                  if ((function(e18) {
                    if (e18.some((e19) => e19.getUserActivity().selection || e19.getUserActivity().scroll)) return false;
                    for (let t16 = 0; t16 < e18.length - 2; t16 += 1) if (e18[t16 + 3 - 1].event.timeStamp - e18[t16].event.timeStamp <= k.R) return true;
                    return false;
                  })(e17)) return t15.addFrustration(ew.RAGE_CLICK), e17.some(ta) && t15.addFrustration(ew.DEAD_CLICK), t15.hasError && t15.addFrustration(ew.ERROR_CLICK), { isRage: true };
                  let n5 = e17.some((e18) => e18.getUserActivity().selection);
                  return e17.forEach((e18) => {
                    e18.hasError && e18.addFrustration(ew.ERROR_CLICK), ta(e18) && !n5 && e18.addFrustration(ew.DEAD_CLICK);
                  }), { isRage: false };
                })(e16, t14);
                n4 ? (e16.forEach((e17) => e17.discard()), t14.stop((0, k.J)()), t14.validate(e16.map((e17) => e17.event))) : (t14.discard(), e16.forEach((e17) => e17.validate()));
              })(e15, t13);
            });
          }
        }
        function c3() {
          i3 && i3.stop();
        }
      })(e11, i2, o2, n2)), { addAction: (t12) => {
        e11.notify(12, tf(t12));
      }, actionContexts: u2, stop: c2 }), h3 = { addEvent: (t12, n3, r4, i3) => {
        nv.includes(n3.type) && e11.notify(12, { startTime: t12, rawRumEvent: n3, domainContext: r4, duration: i3 });
      } }, S2 = (f2 = requestAnimationFrame((0, v.l)(() => {
        d2 = tq();
      })), p2 = tj(n2).subscribe((e13) => {
        d2 = e13;
      }).unsubscribe, t11.register(0, ({ eventType: e13 }) => ({ type: e13, display: d2 ? { viewport: d2 } : void 0 })), { stop: () => {
        p2(), f2 && cancelAnimationFrame(f2);
      } }), w3 = (function(e13, t12, n3 = (function(e14, t13) {
        var n4;
        let r4 = window.cookieStore ? (n4 = e14, (e15, t14) => (0, eA.W)(n4, window.cookieStore, "change", (n5) => {
          let r5 = n5.changed.find((t15) => t15.name === e15) || n5.deleted.find((t15) => t15.name === e15);
          r5 && t14(r5.value);
        }).stop) : ni;
        return new b.S((e15) => r4(t13, (t14) => e15.notify(t14)));
      })(e13, no)) {
        var r4;
        let i3 = (0, nn.P)(no) || (null == (r4 = window.Cypress) ? void 0 : r4.env("traceId")), o3 = n3.subscribe((e14) => {
          i3 = e14;
        });
        return t12.register(0, ({ eventType: e14 }) => "string" != typeof i3 ? eg.Y : { type: e14, session: { type: "ci_test" }, ci_test: { test_execution_id: i3 } }), { stop: () => {
          o3.unsubscribe();
        } };
      })(n2, t11);
      return t11.register(0, ({ eventType: e13 }) => (0, ns.P)() ? { type: e13, session: { type: "synthetics" }, synthetics: { test_id: (0, ns.n)(), result_id: (0, ns.K)(), injected: (0, ns.j)() } } : eg.Y), s = { [ey.VIEW]: { "view.performance.lcp.resource_url": "string", ...nf, ...nd, ...np }, [ey.ERROR]: { "error.message": "string", "error.stack": "string", "error.resource.url": "string", "error.fingerprint": "string", ...nf, ...nd, ...np }, [ey.RESOURCE]: { "resource.url": "string", ...(0, $.M)($.J.WRITABLE_RESOURCE_GRAPHQL) ? { "resource.graphql": "object" } : {}, ...nf, ...nd, ...np }, [ey.ACTION]: { "action.target.name": "string", ...nf, ...nd, ...np }, [ey.LONG_TASK]: { "long_task.scripts[].source_url": "string", "long_task.scripts[].invoker": "string", ...nf, ...nd, ...np }, [ey.VITAL]: { ...nf, ...nd, ...np } }, m2 = { [ey.ERROR]: (0, na.f)(ey.ERROR, n2.eventRateLimiterThreshold, a3), [ey.ACTION]: (0, na.f)(ey.ACTION, n2.eventRateLimiterThreshold, a3), [ey.VITAL]: (0, na.f)(ey.VITAL, n2.eventRateLimiterThreshold, a3) }, e11.subscribe(12, ({ startTime: r4, duration: i3, rawRumEvent: o3, domainContext: a4 }) => {
        let u3 = t11.triggerHook(0, { eventType: o3.type, startTime: r4, duration: i3 });
        if (u3 === eg.a) return;
        let c3 = (0, ep.i)(u3, o3, { ddtags: (0, nu.z)(n2).join(",") });
        (function(e13, t12, n3, r5) {
          var i4, o4;
          if (t12) {
            let r6, i5, a5 = (o4 = s[e13.type], i5 = ((e14) => t12(e14, n3))(r6 = (0, ep.F)(e13)), (0, Z._)(o4).forEach(([t13, n4]) => (function e14(t14, n5, r7, i6) {
              let [o5, ...s2] = r7;
              if ("[]" === o5) {
                Array.isArray(t14) && Array.isArray(n5) && t14.forEach((t15, r8) => e14(t15, n5[r8], s2, i6));
                return;
              }
              if (nl(t14) && nl(n5)) {
                var a6, u4, c4, l2;
                let r8;
                if (s2.length > 0) return e14(t14[o5], n5[o5], s2, i6);
                a6 = t14, u4 = o5, c4 = n5[o5], l2 = i6, (r8 = (0, ee.f)(c4)) === l2 ? a6[u4] = (0, nc.f)(c4) : "object" === l2 && ("undefined" === r8 || "null" === r8) && (a6[u4] = {});
              }
            })(e13, r6, t13.split(/\.|(?=\[\])/), n4)), i5);
            if (false === a5 && e13.type !== ey.VIEW) return false;
            false === a5 && ty.s.warn("Can't dismiss view events using beforeSend!");
          }
          return !(null == (i4 = r5[e13.type]) ? void 0 : i4.isLimitReached());
        })(c3, n2.beforeSend, a4, m2) && ((0, Q.n)(c3.context) && delete c3.context, e11.notify(13, c3));
      }), { pageStateHistory: r3, addAction: g2.addAction, addEvent: h3.addEvent, actionContexts: g2.actionContexts, stop: () => {
        g2.stop(), w3.stop(), S2.stop(), r3.stop();
      } };
    })(eN2, eL2, e10, eK2, ez2, ej2, eM2);
    ek2.push(e82);
    let { addTiming: te2, startView: tt2, setViewName: tn2, setViewContext: tr2, setViewContextProperty: tp2, getViewContext: t42, stop: ne2 } = (V2 = location, eN2.subscribe(4, (n2) => {
      var r3, i2, o2, s2, a3, u2, c2, l2, d2, f2, p2, m2, g2, v2, y2, b2, h3, S2, w3, _2;
      let T2, E3, A2;
      return eN2.notify(12, (r3 = n2, i2 = e10, T2 = t10.getReplayStats(r3.id), E3 = null == (s2 = null == (o2 = r3.commonViewMetrics) ? void 0 : o2.cumulativeLayoutShift) ? void 0 : s2.devicePixelRatio, A2 = { _dd: { document_version: r3.documentVersion, replay_stats: T2, cls: E3 ? { device_pixel_ratio: E3 } : void 0, configuration: { start_session_replay_recording_manually: i2.startSessionReplayRecordingManually } }, date: r3.startClocks.timeStamp, type: ey.VIEW, view: { action: { count: r3.eventCounts.actionCount }, frustration: { count: r3.eventCounts.frustrationCount }, cumulative_layout_shift: null == (a3 = r3.commonViewMetrics.cumulativeLayoutShift) ? void 0 : a3.value, cumulative_layout_shift_time: (0, k.T)(null == (u2 = r3.commonViewMetrics.cumulativeLayoutShift) ? void 0 : u2.time), cumulative_layout_shift_target_selector: null == (c2 = r3.commonViewMetrics.cumulativeLayoutShift) ? void 0 : c2.targetSelector, first_byte: (0, k.T)(null == (l2 = r3.initialViewMetrics.navigationTimings) ? void 0 : l2.firstByte), dom_complete: (0, k.T)(null == (d2 = r3.initialViewMetrics.navigationTimings) ? void 0 : d2.domComplete), dom_content_loaded: (0, k.T)(null == (f2 = r3.initialViewMetrics.navigationTimings) ? void 0 : f2.domContentLoaded), dom_interactive: (0, k.T)(null == (p2 = r3.initialViewMetrics.navigationTimings) ? void 0 : p2.domInteractive), error: { count: r3.eventCounts.errorCount }, first_contentful_paint: (0, k.T)(r3.initialViewMetrics.firstContentfulPaint), first_input_delay: (0, k.T)(null == (m2 = r3.initialViewMetrics.firstInput) ? void 0 : m2.delay), first_input_time: (0, k.T)(null == (g2 = r3.initialViewMetrics.firstInput) ? void 0 : g2.time), first_input_target_selector: null == (v2 = r3.initialViewMetrics.firstInput) ? void 0 : v2.targetSelector, interaction_to_next_paint: (0, k.T)(null == (y2 = r3.commonViewMetrics.interactionToNextPaint) ? void 0 : y2.value), interaction_to_next_paint_time: (0, k.T)(null == (b2 = r3.commonViewMetrics.interactionToNextPaint) ? void 0 : b2.time), interaction_to_next_paint_target_selector: null == (h3 = r3.commonViewMetrics.interactionToNextPaint) ? void 0 : h3.targetSelector, is_active: r3.isActive, name: r3.name, largest_contentful_paint: (0, k.T)(null == (S2 = r3.initialViewMetrics.largestContentfulPaint) ? void 0 : S2.value), largest_contentful_paint_target_selector: null == (w3 = r3.initialViewMetrics.largestContentfulPaint) ? void 0 : w3.targetSelector, load_event: (0, k.T)(null == (_2 = r3.initialViewMetrics.navigationTimings) ? void 0 : _2.loadEvent), loading_time: ev((0, k.T)(r3.commonViewMetrics.loadingTime)), loading_type: r3.loadingType, long_task: { count: r3.eventCounts.longTaskCount }, performance: (function({ cumulativeLayoutShift: e11, interactionToNextPaint: t11 }, { firstContentfulPaint: n3, firstInput: r4, largestContentfulPaint: i3 }) {
        return { cls: e11 && { score: e11.value, timestamp: (0, k.T)(e11.time), target_selector: e11.targetSelector, previous_rect: e11.previousRect, current_rect: e11.currentRect }, fcp: n3 && { timestamp: (0, k.T)(n3) }, fid: r4 && { duration: (0, k.T)(r4.delay), timestamp: (0, k.T)(r4.time), target_selector: r4.targetSelector }, inp: t11 && { duration: (0, k.T)(t11.value), timestamp: (0, k.T)(t11.time), target_selector: t11.targetSelector }, lcp: i3 && { timestamp: (0, k.T)(i3.value), target_selector: i3.targetSelector, resource_url: i3.resourceUrl } };
      })(r3.commonViewMetrics, r3.initialViewMetrics), resource: { count: r3.eventCounts.resourceCount }, time_spent: (0, k.T)(r3.duration) }, display: r3.commonViewMetrics.scroll ? { scroll: { max_depth: r3.commonViewMetrics.scroll.maxDepth, max_depth_scroll_top: r3.commonViewMetrics.scroll.maxDepthScrollTop, max_scroll_height: r3.commonViewMetrics.scroll.maxScrollHeight, max_scroll_height_time: (0, k.T)(r3.commonViewMetrics.scroll.maxScrollHeightTime) } } : void 0, privacy: { replay_level: i2.defaultPrivacyLevel }, device: { locale: navigator.language, locales: navigator.languages, time_zone: (function() {
        try {
          return new Intl.DateTimeFormat().resolvedOptions().timeZone;
        } catch (e11) {
          return;
        }
      })() } }, (0, Q.n)(r3.customTimings) || (A2.view.custom_timings = (0, Q.A)(r3.customTimings, k.T)), { rawRumEvent: A2, startTime: r3.startClocks.relative, duration: r3.duration, domainContext: { location: r3.location } }));
    }), eL2.register(0, ({ startTime: e11, eventType: t11 }) => {
      let n2 = eQ2.findView(e11);
      return n2 ? { type: t11, service: n2.service, version: n2.version, context: n2.context, view: { id: n2.id, name: n2.name } } : eg.a;
    }), eL2.register(1, ({ startTime: e11 }) => {
      var t11;
      return { view: { id: null == (t11 = eQ2.findView(e11)) ? void 0 : t11.id } };
    }), (function(e11, t11, r3, i2, o2, s2, a3, c2) {
      let d2, f2, p2 = /* @__PURE__ */ new Set(), m2 = g2(eh.INITIAL_LOAD, (0, tO.t)(), c2);
      function g2(s3, a4, c3) {
        let d3 = (function(e13, t12, r4, i3, o3, s4, a5 = (0, tO.o)(), c4) {
          var d4;
          let f3, p3 = (0, em.o)(), m3 = new b.S(), g3 = {}, h3 = 0, S2 = (0, Q.P)(o3), w3 = (0, tk.f)(), _2 = true, T2 = null == c4 ? void 0 : c4.name, E3 = (null == c4 ? void 0 : c4.service) || i3.service, A2 = (null == c4 ? void 0 : c4.version) || i3.version, C2 = null == c4 ? void 0 : c4.context;
          C2 && w3.setContext(C2);
          let R2 = { id: p3, name: T2, startClocks: a5, service: E3, version: A2, context: C2 };
          e13.notify(1, R2), e13.notify(2, R2);
          let { throttled: I2, cancel: x2 } = (0, y.N)(F2, 3e3, { leading: false }), { setLoadEvent: O2, setViewEnd: N2, stop: L3, stopINPTracking: M3, getCommonViewMetrics: $2 } = (function(e14, t13, r5, i4, o4, s5, a6) {
            let c5 = {}, { stop: l2, setLoadEvent: d5 } = (function(e15, t14, n2, r6, i5, o5, s6) {
              var a7;
              let u2 = i5 === eh.INITIAL_LOAD, c6 = true, l3 = [], d6 = tM(r6, o5);
              function f5() {
                if (!c6 && !u2 && l3.length > 0) {
                  let e16 = Math.max(...l3);
                  e16 < d6.timeStamp - o5.relative && s6(e16);
                }
              }
              let { stop: p5 } = (a7 = (e16) => {
                c6 && (c6 = false, e16.hadActivity && l3.push((0, k.G)(o5.timeStamp, e16.end)), f5());
              }, e$(eP(e15, t14, n2, r6), a7, void 0));
              return { stop: () => {
                p5(), d6.stop();
              }, setLoadEvent: (e16) => {
                u2 && (u2 = false, l3.push(e16), f5());
              } };
            })(e14, t13, r5, i4, s5, a6, (e15) => {
              c5.loadingTime = e15, o4();
            }), { stop: f4 } = (function(e15, t14, n2, r6 = (function(e16, t15 = tK) {
              return new b.S((n3) => {
                if (window.ResizeObserver) {
                  let r7 = (0, y.N)(function() {
                    n3.notify((function() {
                      let e17 = tF(), { height: t16 } = tq();
                      return { scrollHeight: Math.round((document.scrollingElement || document.documentElement).scrollHeight), scrollDepth: Math.round(t16 + e17), scrollTop: e17 };
                    })());
                  }, t15, { leading: false, trailing: true }), i5 = document.scrollingElement || document.documentElement, o5 = new ResizeObserver((0, v.l)(r7.throttled));
                  i5 && o5.observe(i5);
                  let s6 = (0, eA.W)(e16, window, "scroll", r7.throttled, { passive: true });
                  return () => {
                    r7.cancel(), o5.disconnect(), s6.stop();
                  };
                }
              });
            })(e15)) {
              let i5 = 0, o5 = 0, s6 = 0, a7 = r6.subscribe(({ scrollDepth: e16, scrollTop: r7, scrollHeight: a8 }) => {
                let u2 = false;
                if (e16 > i5 && (i5 = e16, u2 = true), a8 > o5) {
                  o5 = a8;
                  let e17 = (0, k.H)();
                  s6 = (0, k.G)(t14.relative, e17), u2 = true;
                }
                u2 && n2({ maxDepth: Math.min(i5, o5), maxDepthScrollTop: r7, maxScrollHeight: o5, maxScrollHeightTime: s6 });
              });
              return { stop: () => a7.unsubscribe() };
            })(i4, a6, (e15) => {
              c5.scroll = e15;
            }), { stop: p4 } = (function(e15, t14, n2) {
              let r6, i5, o5, s6, a7;
              if (!(eR(u.LAYOUT_SHIFT) && "WeakRef" in window)) return { stop: y.z };
              let c6 = 0;
              n2({ value: 0 });
              let l3 = (s6 = 0, a7 = 0, { update: (e16) => {
                let t15;
                return void 0 === i5 || e16.startTime - o5 >= tD || e16.startTime - i5 >= tU ? (i5 = o5 = e16.startTime, a7 = s6 = e16.value, t15 = true) : (s6 += e16.value, o5 = e16.startTime, (t15 = e16.value > a7) && (a7 = e16.value)), { cumulatedValue: s6, isMaxValue: t15 };
              } }), d6 = eC(e15, { type: u.LAYOUT_SHIFT, buffered: true }).subscribe((i6) => {
                var o6;
                for (let s7 of i6) {
                  if (s7.hadRecentInput || s7.startTime < t14) continue;
                  let { cumulatedValue: i7, isMaxValue: a8 } = l3.update(s7);
                  if (a8) {
                    let e16 = (function(e17) {
                      let t15;
                      for (let n3 of e17) if (n3.node && eO(n3.node)) {
                        let e18 = t$(n3);
                        (!t15 || t$(t15) < e18) && (t15 = n3);
                      }
                      return t15;
                    })(s7.sources);
                    r6 = { target: (null == e16 ? void 0 : e16.node) ? new WeakRef(e16.node) : void 0, time: (0, k.G)(t14, s7.startTime), previousRect: null == e16 ? void 0 : e16.previousRect, currentRect: null == e16 ? void 0 : e16.currentRect, devicePixelRatio: window.devicePixelRatio };
                  }
                  if (i7 > c6) {
                    c6 = i7;
                    let t15 = null == (o6 = null == r6 ? void 0 : r6.target) ? void 0 : o6.deref();
                    n2({ value: (0, er.I)(c6, 4), targetSelector: t15 && e7(t15, e15.actionNameAttribute), time: null == r6 ? void 0 : r6.time, previousRect: (null == r6 ? void 0 : r6.previousRect) ? tP(r6.previousRect) : void 0, currentRect: (null == r6 ? void 0 : r6.currentRect) ? tP(r6.currentRect) : void 0, devicePixelRatio: null == r6 ? void 0 : r6.devicePixelRatio });
                  }
                }
              });
              return { stop: () => {
                d6.unsubscribe();
              } };
            })(i4, a6.relative, (e15) => {
              c5.cumulativeLayoutShift = e15, o4();
            }), { stop: m4, getInteractionToNextPaint: g4, setViewEnd: h4 } = (function(e15, t14, r6) {
              var i5;
              let o5, s6, a7, c6;
              if (!(eR(u.EVENT) && window.PerformanceEventTiming && "interactionId" in PerformanceEventTiming.prototype)) return { getInteractionToNextPaint: () => void 0, setViewEnd: y.z, stop: y.z };
              let { getViewInteractionCount: l3, stopViewInteractionCount: d6 } = (i5 = r6, "interactionCount" in performance || n || (n = new window.PerformanceObserver((0, v.l)((e16) => {
                e16.getEntries().forEach((e17) => {
                  e17.interactionId && (tG = Math.min(tG, e17.interactionId), tB = ((tH = Math.max(tH, e17.interactionId)) - tG) / 7 + 1);
                });
              }))).observe({ type: "event", buffered: true, durationThreshold: 0 }), a7 = i5 === eh.INITIAL_LOAD ? 0 : tV(), c6 = { stopped: false }, { getViewInteractionCount: () => c6.stopped ? c6.interactionCount : tV() - a7, stopViewInteractionCount: () => {
                c6 = { stopped: true, interactionCount: tV() - a7 };
              } }), f5 = 1 / 0, p5 = /* @__PURE__ */ (function(e16) {
                let t15 = [];
                function n2() {
                  t15.sort((e17, t16) => t16.duration - e17.duration).splice(10);
                }
                return { process(e17) {
                  let r7 = t15.findIndex((t16) => e17.interactionId === t16.interactionId), i6 = t15[t15.length - 1];
                  -1 !== r7 ? e17.duration > t15[r7].duration && (t15[r7] = e17, n2()) : (t15.length < 10 || e17.duration > i6.duration) && (t15.push(e17), n2());
                }, estimateP98Interaction() {
                  let n3 = Math.min(t15.length - 1, Math.floor(e16() / 50));
                  return t15[n3];
                } };
              })(l3), m5 = -1;
              function g5(n2) {
                for (let e16 of n2) e16.interactionId && e16.startTime >= t14 && e16.startTime <= f5 && p5.process(e16);
                let r7 = p5.estimateP98Interaction();
                if (r7 && r7.duration !== m5) {
                  var i6;
                  let n3;
                  m5 = r7.duration, s6 = (0, k.G)(t14, r7.startTime), i6 = r7.startTime, n3 = tc.get(i6), tc.delete(i6), !(o5 = n3) && r7.target && eO(r7.target) && (o5 = e7(r7.target, e15.actionNameAttribute));
                }
              }
              let b2 = eC(e15, { type: u.FIRST_INPUT, buffered: true }).subscribe(g5), h5 = eC(e15, { type: u.EVENT, durationThreshold: 40, buffered: true }).subscribe(g5);
              return { getInteractionToNextPaint: () => m5 >= 0 ? { value: Math.min(m5, tz), targetSelector: o5, time: s6 } : l3() ? { value: 0 } : void 0, setViewEnd: (e16) => {
                f5 = e16, d6();
              }, stop: () => {
                h5.unsubscribe(), b2.unsubscribe();
              } };
            })(i4, a6.relative, s5);
            return { stop: () => {
              l2(), p4(), f4();
            }, stopINPTracking: m4, setLoadEvent: d5, setViewEnd: h4, getCommonViewMetrics: () => (c5.interactionToNextPaint = g4(), c5) };
          })(e13, t12, r4, i3, z2, s4, a5), { stop: P2, initialViewMetrics: U3 } = s4 === eh.INITIAL_LOAD ? (function(e14, t13, n2, r5) {
            var i4, o4;
            let s5, a6 = {}, { stop: c5 } = (function(e15, t14, n3 = tR) {
              return (function(e16, t15) {
                let n4, { stop: r6 } = tT(e16, "complete", () => {
                  n4 = (0, eE.Q)(() => t15());
                });
                return { stop: () => {
                  r6(), (0, eE.z)(n4);
                } };
              })(e15, () => {
                var e16;
                let r6 = n3();
                r6.loadEventEnd <= 0 || t14({ domComplete: (e16 = r6).domComplete, domContentLoaded: e16.domContentLoadedEventEnd, domInteractive: e16.domInteractive, loadEvent: e16.loadEventEnd, firstByte: e16.responseStart >= 0 && e16.responseStart <= (0, k.H)() ? e16.responseStart : void 0 });
              });
            })(e14, (e15) => {
              n2(e15.loadEvent), a6.navigationTimings = e15, r5();
            }), l2 = tM(e14, t13), { stop: d5 } = (i4 = (e15) => {
              a6.firstContentfulPaint = e15, r5();
            }, { stop: eC(e14, { type: u.PAINT, buffered: true }).subscribe((e15) => {
              let t14 = e15.find((e16) => "first-contentful-paint" === e16.name && e16.startTime < l2.timeStamp && e16.startTime < tN);
              t14 && i4(t14.startTime);
            }).unsubscribe }), { stop: f4 } = (function(e15, t14, n3, r6) {
              let i5 = 1 / 0, { stop: o5 } = (0, eA.U)(e15, n3, ["pointerdown", "keydown"], (e16) => {
                i5 = e16.timeStamp;
              }, { capture: true, once: true }), s6 = 0, a7 = eC(e15, { type: u.LARGEST_CONTENTFUL_PAINT, buffered: true }).subscribe((n4) => {
                let o6 = (0, Z.x)(n4, (e16) => e16.entryType === u.LARGEST_CONTENTFUL_PAINT && e16.startTime < i5 && e16.startTime < t14.timeStamp && e16.startTime < tL && e16.size > s6);
                if (o6) {
                  var a8;
                  let t15;
                  o6.element && (t15 = e7(o6.element, e15.actionNameAttribute)), r6({ value: o6.startTime, targetSelector: t15, resourceUrl: "" === (a8 = o6).url ? void 0 : a8.url }), s6 = o6.size;
                }
              });
              return { stop: () => {
                o5(), a7.unsubscribe();
              } };
            })(e14, l2, window, (e15) => {
              a6.largestContentfulPaint = e15, r5();
            }), { stop: p4 } = (o4 = (e15) => {
              a6.firstInput = e15, r5();
            }, s5 = eC(e14, { type: u.FIRST_INPUT, buffered: true }).subscribe((t14) => {
              let n3 = t14.find((e15) => e15.startTime < l2.timeStamp);
              if (n3) {
                let t15, r6 = (0, k.G)(n3.startTime, n3.processingStart);
                n3.target && eO(n3.target) && (t15 = e7(n3.target, e14.actionNameAttribute)), o4({ delay: r6 >= 0 ? r6 : 0, time: n3.startTime, targetSelector: t15 });
              }
            }), { stop: () => {
              s5.unsubscribe();
            } });
            return { stop: function() {
              c5(), d5(), f4(), p4(), l2.stop();
            }, initialViewMetrics: a6 };
          })(i3, a5, O2, z2) : { stop: y.z, initialViewMetrics: {} };
          s4 === eh.BF_CACHE && (d4 = a5.relative, requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              ((e14) => {
                U3.firstContentfulPaint = e14, U3.largestContentfulPaint = { value: e14 }, z2();
              })((0, k.G)(d4, (0, k.H)()));
            });
          }));
          let { stop: D3, eventCounts: B3 } = (function(e14, t13, n2) {
            let { stop: r5, eventCounts: i4 } = eT({ lifeCycle: e14, isChildEvent: (e15) => e15.view.id === t13, onChange: n2 });
            return { stop: r5, eventCounts: i4 };
          })(e13, p3, z2), G2 = (0, eE.y)(F2, tW), H2 = e13.subscribe(11, (e14) => {
            e14.reason === l.C.UNLOADING && F2();
          });
          function V3() {
            e13.notify(3, { id: p3, name: T2, context: w3.getContext(), startClocks: a5, sessionIsActive: _2 });
          }
          function z2() {
            V3(), I2();
          }
          function F2() {
            x2(), V3(), h3 += 1;
            let t13 = void 0 === f3 ? (0, tO.J)() : f3.timeStamp;
            e13.notify(4, { customTimings: g3, documentVersion: h3, id: p3, name: T2, service: E3, version: A2, context: w3.getContext(), loadingType: s4, location: S2, startClocks: a5, commonViewMetrics: $2(), initialViewMetrics: U3, duration: (0, tO.G)(a5.timeStamp, t13), isActive: void 0 === f3, sessionIsActive: _2, eventCounts: B3 });
          }
          return F2(), w3.changeObservable.subscribe(z2), { get name() {
            return T2;
          }, service: E3, version: A2, contextManager: w3, stopObservable: m3, end(t13 = {}) {
            var n2, r5;
            f3 || (f3 = null != (n2 = t13.endClocks) ? n2 : (0, tO.o)(), _2 = null == (r5 = t13.sessionIsActive) || r5, e13.notify(5, { endClocks: f3 }), e13.notify(6, { endClocks: f3 }), (0, eE.x)(G2), N2(f3.relative), L3(), H2.unsubscribe(), F2(), (0, eE.Q)(() => {
              this.stop();
            }, tY));
          }, stop() {
            P2(), D3(), M3(), m3.notify();
          }, addTiming(e14, t13) {
            var n2;
            let r5;
            if (f3) return;
            let i4 = (0, tO.F)(t13) ? t13 : (0, tO.G)(a5.timeStamp, t13);
            g3[(r5 = (n2 = e14).replace(/[^a-zA-Z0-9-_.@$]/g, "_")) !== n2 && ty.s.warn(`Invalid timing name: ${n2}, sanitized to: ${r5}`), r5] = i4, z2();
          }, setViewName(e14) {
            T2 = e14, F2();
          } };
        })(t11, r3, i2, o2, e11, s3, a4, c3);
        return p2.add(d3), d3.stopObservable.subscribe(() => {
          p2.delete(d3);
        }), d3;
      }
      return t11.subscribe(10, () => {
        m2 = g2(eh.ROUTE_CHANGE, void 0, { name: m2.name, service: m2.service, version: m2.version, context: m2.contextManager.getContext() });
      }), t11.subscribe(9, () => {
        m2.end({ sessionIsActive: false });
      }), a3 && (f2 = s2.subscribe(({ oldLocation: e13, newLocation: t12 }) => {
        var n2, r4;
        let i3;
        n2 = e13, r4 = t12, n2.pathname === r4.pathname && ("" !== (i3 = r4.hash.substring(1)) && document.getElementById(i3) || tJ(r4.hash) === tJ(n2.hash)) || (m2.end(), m2 = g2(eh.ROUTE_CHANGE));
      }), o2.trackBfcacheViews && (d2 = (function(e13, t12) {
        let { stop: n2 } = (0, eA.W)(e13, window, "pageshow", (e14) => {
          e14.persisted && t12(e14);
        }, { capture: true });
        return n2;
      })(o2, (e13) => {
        m2.end();
        let t12 = (0, tO.j)(e13.timeStamp);
        m2 = g2(eh.BF_CACHE, t12, void 0);
      }))), { addTiming: (e13, t12 = (0, tO.J)()) => {
        m2.addTiming(e13, t12);
      }, startView: (e13, t12) => {
        m2.end({ endClocks: t12 }), m2 = g2(eh.ROUTE_CHANGE, t12, e13);
      }, setViewContext: (e13) => {
        m2.contextManager.setContext(e13);
      }, setViewContextProperty: (e13, t12) => {
        m2.contextManager.setContextProperty(e13, t12);
      }, setViewName: (e13) => {
        m2.setViewName(e13);
      }, getViewContext: () => m2.contextManager.getContext(), stop: () => {
        f2 && f2.unsubscribe(), d2 && d2(), m2.end(), p2.forEach((e13) => e13.stop());
      } };
    })(V2, eN2, ez2, ej2, e10, eF2, !e10.trackViewsManually, a2));
    ek2.push(ne2);
    let { stop: nt2 } = (function(e11, t11, n2, r3 = /* @__PURE__ */ (function() {
      let e13 = [];
      function t12(t13) {
        let r4;
        if (t13.didTimeout) {
          let e14 = performance.now();
          r4 = () => 30 - (performance.now() - e14);
        } else r4 = t13.timeRemaining.bind(t13);
        for (; r4() > 0 && e13.length; ) e13.shift()();
        e13.length && n3();
      }
      function n3() {
        th(t12, { timeout: tS });
      }
      return { push(t13) {
        1 === e13.push(t13) && n3();
      } };
    })(), i2 = function(e13, t12, n3 = tR) {
      tT(e13, "interactive", () => {
        let e14 = n3(), r4 = Object.assign(e14.toJSON(), { entryType: u.RESOURCE, initiatorType: P, duration: e14.responseEnd, traceId: (function(e15) {
          var t13;
          let n4, r5, i3 = (n4 = (t13 = e15).querySelector("meta[name=dd-trace-id]"), r5 = t13.querySelector("meta[name=dd-trace-time]"), tA(n4 && n4.content, r5 && r5.content) || (function(e16) {
            let t14 = (function(e17) {
              for (let t15 = 0; t15 < e17.childNodes.length; t15 += 1) {
                let n5 = tC(e17.childNodes[t15]);
                if (n5) return n5;
              }
              if (e17.body) for (let t15 = e17.body.childNodes.length - 1; t15 >= 0; t15 -= 1) {
                let n5 = e17.body.childNodes[t15], r6 = tC(n5);
                if (r6) return r6;
                if (!eI(n5)) break;
              }
            })(e16);
            if (t14) return tA((0, em.H)(t14, "trace-id"), (0, em.H)(t14, "trace-time"));
          })(e15));
          if (!(!i3 || i3.traceTime <= (0, k.C)() - tE)) return i3.traceId;
        })(document), toJSON: () => ({ ...r4, toJSON: void 0 }) });
        t12(r4);
      });
    }) {
      e11.subscribe(8, (e13) => {
        s2(() => (function(e14, t12, n3) {
          var r4, i3, o3;
          let s3 = (function(e15) {
            if (!performance || !("getEntriesByName" in performance)) return;
            let t13 = performance.getEntriesByName(e15.url, "resource");
            if (!t13.length || !("toJSON" in t13[0])) return;
            let n4 = t13.filter((e16) => !tw.has(e16)).filter((e16) => z(e16) && F(e16)).filter((t14) => {
              var n5, r5, i4;
              return n5 = t14, r5 = e15.startClocks.relative, i4 = t_({ startTime: e15.startClocks.relative, duration: e15.duration }), n5.startTime >= r5 - 1 && t_(n5) <= (0, k.z)(i4, 1);
            });
            if (1 === n4.length) return tw.add(n4[0]), n4[0].toJSON();
          })(e14), a3 = s3 ? (0, k.j)(s3.startTime) : e14.startClocks, u2 = (function(e15, t13) {
            if (e15.traceSampled && e15.traceId && e15.spanId) return { _dd: { span_id: e15.spanId.toString(), trace_id: e15.traceId.toString(), rule_psr: t13.rulePsr } };
          })(e14, t12);
          if (!t12.trackResources && !u2) return;
          let c2 = e14.type === R.$.XHR ? R.x.XHR : R.x.FETCH, l2 = s3 ? tx(s3) : void 0, d2 = s3 ? H(s3) : (r4 = n3, i3 = a3, o3 = e14.duration, r4.wasInPageStateDuringPeriod("frozen", i3.relative, o3) ? void 0 : o3), f2 = (0, ep.i)({ date: a3.timeStamp, resource: { id: (0, em.o)(), type: c2, duration: (0, k.T)(d2), method: e14.method, status_code: e14.status, protocol: s3 && q(s3), url: X(e14.url), delivery_type: s3 && K(s3) }, type: ey.RESOURCE, _dd: { discarded: !t12.trackResources } }, u2, l2);
          return { startTime: a3.relative, duration: d2, rawRumEvent: f2, domainContext: { performanceEntry: s3, xhr: e14.xhr, response: e14.response, requestInput: e14.input, requestInit: e14.init, error: e14.error, isAborted: e14.isAborted, handlingStack: e14.handlingStack } };
        })(e13, t11, n2));
      });
      let o2 = eC(t11, { type: u.RESOURCE, buffered: true }).subscribe((e13) => {
        for (let n3 of e13) G(n3) || s2(() => tI(n3, t11));
      });
      function s2(t12) {
        r3.push(() => {
          let n3 = t12();
          n3 && e11.notify(12, n3);
        });
      }
      return i2(t11, (e13) => {
        s2(() => tI(e13, t11));
      }), { stop: () => {
        o2.unsubscribe();
      } };
    })(eN2, e10, eK2);
    if (ek2.push(nt2), e10.trackLongTasks) if (eR(u.LONG_ANIMATION_FRAME)) {
      let t11, { stop: n2 } = (t11 = eC(e10, { type: u.LONG_ANIMATION_FRAME, buffered: true }).subscribe((e11) => {
        for (let t12 of e11) {
          let e13 = (0, k.j)(t12.startTime), n3 = { date: e13.timeStamp, long_task: { id: (0, em.o)(), entry_type: eb.LONG_ANIMATION_FRAME, duration: (0, k.T)(t12.duration), blocking_duration: (0, k.T)(t12.blockingDuration), first_ui_event_timestamp: (0, k.T)(t12.firstUIEventTimestamp), render_start: (0, k.T)(t12.renderStart), style_and_layout_start: (0, k.T)(t12.styleAndLayoutStart), start_time: (0, k.T)(t12.startTime), scripts: t12.scripts.map((e14) => ({ duration: (0, k.T)(e14.duration), pause_duration: (0, k.T)(e14.pauseDuration), forced_style_and_layout_duration: (0, k.T)(e14.forcedStyleAndLayoutDuration), start_time: (0, k.T)(e14.startTime), execution_start: (0, k.T)(e14.executionStart), source_url: e14.sourceURL, source_function_name: e14.sourceFunctionName, source_char_position: e14.sourceCharPosition, invoker: e14.invoker, invoker_type: e14.invokerType, window_attribution: e14.windowAttribution })) }, type: ey.LONG_TASK, _dd: { discarded: false } };
          eN2.notify(12, { rawRumEvent: n3, startTime: e13.relative, duration: t12.duration, domainContext: { performanceEntry: t12 } });
        }
      }), { stop: () => t11.unsubscribe() });
      ek2.push(n2);
    } else eC(e10, { type: u.LONG_TASK, buffered: true }).subscribe((t11) => {
      for (let n2 of t11) {
        if (n2.entryType !== u.LONG_TASK || !e10.trackLongTasks) break;
        let t12 = (0, k.j)(n2.startTime), r3 = { date: t12.timeStamp, long_task: { id: (0, em.o)(), entry_type: eb.LONG_TASK, duration: (0, k.T)(n2.duration) }, type: ey.LONG_TASK, _dd: { discarded: false } };
        eN2.notify(12, { rawRumEvent: r3, startTime: t12.relative, duration: n2.duration, domainContext: { performanceEntry: n2 } });
      }
    });
    let { addError: nr2 } = (e_2 = new b.S(), L2.subscribe((e11) => {
      0 === e11.type && e_2.notify(e11.error);
    }), (0, tv.f)([ty.T.error]).subscribe((e11) => e_2.notify(e11.error)), (0, tb.w)(e10, [tb.$.cspViolation, tb.$.intervention]).subscribe((e11) => e_2.notify(e11)), e_2.subscribe((e11) => eN2.notify(14, { error: e11 })), (W2 = eN2).subscribe(14, ({ error: e11 }) => {
      var t11;
      let n2, r3;
      W2.notify(12, (n2 = { date: (t11 = e11).startClocks.timeStamp, error: { id: (0, em.o)(), message: t11.message, source: t11.source, stack: t11.stack, handling_stack: t11.handlingStack, component_stack: t11.componentStack, type: t11.type, handling: t11.handling, causes: t11.causes, source_type: "browser", fingerprint: t11.fingerprint, csp: t11.csp }, type: ey.ERROR, context: t11.context }, r3 = { error: t11.originalError, handlingStack: t11.handlingStack }, { rawRumEvent: n2, startTime: t11.startClocks.relative, domainContext: r3 }));
    }), { addError: ({ error: e11, handlingStack: t11, componentStack: n2, startClocks: r3, context: i2 }) => {
      let o2 = (0, tg.K)({ originalError: e11, handlingStack: t11, componentStack: n2, startClocks: r3, nonErrorPrefix: "Provided", source: tm.f.CUSTOM, handling: "handled" });
      o2.context = (0, ep.i)(o2.context, i2), W2.notify(14, { error: o2 });
    } });
    L2.unbuffer(), ex2 = ec(e10, eH2, e52, e42), J2 = eN2, et2 = e10, en2 = ex2, (0, x.f)(et2).subscribe((e11) => {
      if (Y(e11.url)) switch (e11.state) {
        case "start":
          en2.traceXhr(e11, e11.xhr), e11.requestIndex = ef(), J2.notify(7, { requestIndex: e11.requestIndex, url: e11.url });
          break;
        case "complete":
          en2.clearTracingIfNeeded(e11), J2.notify(8, { duration: e11.duration, method: e11.method, requestIndex: e11.requestIndex, spanId: e11.spanId, startClocks: e11.startClocks, status: e11.status, traceId: e11.traceId, traceSampled: e11.traceSampled, type: R.$.XHR, url: e11.url, xhr: e11.xhr, isAborted: e11.isAborted, handlingStack: e11.handlingStack });
      }
    }), ei2 = eN2, eo2 = ex2, (0, I.f)().subscribe((e11) => {
      if (Y(e11.url)) switch (e11.state) {
        case "start":
          eo2.traceFetch(e11), e11.requestIndex = ef(), ei2.notify(7, { requestIndex: e11.requestIndex, url: e11.url });
          break;
        case "resolve":
          var t11, n2;
          let r3;
          t11 = e11, n2 = (t12) => {
            eo2.clearTracingIfNeeded(e11), ei2.notify(8, { duration: t12, method: e11.method, requestIndex: e11.requestIndex, responseType: e11.responseType, spanId: e11.spanId, startClocks: e11.startClocks, status: e11.status, traceId: e11.traceId, traceSampled: e11.traceSampled, type: R.$.FETCH, url: e11.url, response: e11.response, init: e11.init, input: e11.input, isAborted: e11.isAborted, handlingStack: e11.handlingStack });
          }, (r3 = t11.response && (0, N.D)(t11.response)) && r3.body ? (0, O.f)(r3.body, () => {
            n2((0, k.G)(t11.startClocks.timeStamp, (0, k.J)()));
          }, { bytesLimit: 1 / 0, collectStreamBody: false }) : n2((0, k.G)(t11.startClocks.timeStamp, (0, k.J)()));
      }
    });
    let ny = t8(eN2, eK2, E2), nb = (j2 = e10.applicationId, { get: (e11) => {
      let t11 = eQ2.findView(e11), n2 = e02.findUrl(e11), r3 = eH2.findTrackedSession(e11);
      if (r3 && t11 && n2) {
        let i2 = e32.findActionId(e11);
        return { application_id: j2, session_id: r3.id, user_action: i2 ? { id: i2 } : void 0, view: { id: t11.id, name: t11.name, referrer: n2.referrer, url: n2.url } };
      }
    } });
    return ek2.push(() => r2.stop()), { addAction: e62, addEvent: e92, addError: nr2, addTiming: te2, addFeatureFlagEvaluation: e12.addFeatureFlagEvaluation, startView: tt2, setViewContext: tr2, setViewContextProperty: tp2, getViewContext: t42, setViewName: tn2, lifeCycle: eN2, viewHistory: eQ2, session: eH2, stopSession: () => eH2.expire(), getInternalContext: nb.get, startDurationVital: ny.startDurationVital, stopDurationVital: ny.stopDurationVital, addDurationVital: ny.addDurationVital, globalContext: e22, userContext: e52, accountContext: e42, telemetry: eG2, stop: () => {
      ek2.forEach((e11) => e11());
    }, hooks: eL2 };
  }], 730306), e.s([], 393713);
}]);
