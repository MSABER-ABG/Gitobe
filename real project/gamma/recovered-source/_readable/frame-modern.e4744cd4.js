(() => {
  var e = { 73230(e2, t2, n2) {
    const s2 = { "./failed.mp3": 32863, "./notification.mp3": 99341, "./operator.mp3": 38244, "./submit.mp3": 44156 };
    function i(e3) {
      const t3 = r(e3);
      return n2(t3);
    }
    function r(e3) {
      if (!n2.o(s2, e3)) {
        const t3 = new Error("Cannot find module '" + e3 + "'");
        throw t3.code = "MODULE_NOT_FOUND", t3;
      }
      return s2[e3];
    }
    i.keys = function() {
      return Object.keys(s2);
    }, i.resolve = r, e2.exports = i, i.id = 73230;
  }, 63368(e2, t2, n2) {
    const s2 = { "./ar.json": [93517, [4099]], "./az-AZ.json": [78183, [6915]], "./bg.json": [25089, [1395]], "./bn.json": [38478, [9016]], "./bs.json": [45637, [4783]], "./ca.json": [51482, [3244]], "./cs.json": [56408, [7738]], "./da.json": [81469, [2499]], "./de-form.json": [72954, [790]], "./de.json": [78345, [7231]], "./el.json": [41363, [5305]], "./en.json": [26765, []], "./es.json": [32070, [6700]], "./et.json": [9851, [7105]], "./fa-IR.json": [2897, [3105]], "./fi.json": [77223, [5777]], "./fr-CA.json": [89757, [3201]], "./fr.json": [14334, [6328]], "./he.json": [21269, [4643]], "./hi.json": [68265, [6743]], "./hr.json": [72804, [7178]], "./hu.json": [55109, [6227]], "./hy.json": [94745, [5031]], "./id.json": [62039, [9269]], "./it.json": [16935, [3109]], "./ja.json": [97539, [7445]], "./ka.json": [26530, [6996]], "./ko.json": [7140, [6398]], "./lt.json": [70182, [5540]], "./lv.json": [81460, [3842]], "./mn.json": [60613, [611]], "./ms.json": [58062, [9444]], "./nb.json": [9238, [2864]], "./ne.json": [66123, [7053]], "./nl.json": [11280, [1442]], "./package.json": [58734, [8661]], "./pl.json": [19050, [160]], "./pt-BR.json": [71717, [2529]], "./pt.json": [6498, [8392]], "./ro.json": [40377, [1899]], "./ru.json": [30151, [673]], "./si.json": [29458, [5300]], "./sk.json": [51680, [8898]], "./sl.json": [51433, [8219]], "./sr.json": [83115, [2077]], "./sv.json": [40919, [7697]], "./sw.json": [75524, [4942]], "./ta.json": [79181, [4787]], "./th.json": [42682, [9592]], "./tl.json": [88662, [3412]], "./tr.json": [87936, [3054]], "./uk.json": [5294, [2996]], "./ur.json": [20465, [559]], "./uz.json": [91609, [4071]], "./vi.json": [23831, [5857]], "./zh-CN.json": [64754, [9162]], "./zh-TW.json": [98950, [4230]] };
    function i(e3) {
      try {
        if (!n2.o(s2, e3)) return Promise.resolve().then((() => {
          const t4 = new Error("Cannot find module '" + e3 + "'");
          throw t4.code = "MODULE_NOT_FOUND", t4;
        }));
      } catch (e4) {
        return Promise.reject(e4);
      }
      const t3 = s2[e3], i2 = t3[0];
      return Promise.all(t3[1].map(((e4) => n2.e(e4)))).then((() => n2.t(i2, 19)));
    }
    i.keys = () => Object.keys(s2), i.id = 63368, e2.exports = i;
  }, 55032(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Vl: () => K, SK: () => J, ZY: () => W, Ch: () => G });
    var s2 = n2(27656), i = n2(36577), r = n2(83528), o = n2(71424), a = n2(49974), c = n2(7217), d = n2(73637), u = n2(80199);
    class ConnectionManager {
      constructor({ captureError: e3, safeConsoleError: t3, intercomClient: n3, store: s3 }) {
        this.captureError = void 0, this.safeConsoleError = void 0, this.intercomClient = void 0, this.store = void 0, this.captureError = e3, this.safeConsoleError = t3, this.intercomClient = n3, this.store = s3;
      }
      async attemptConnection(e3) {
        if (0 === e3.endpoints.length) return this.reportError(new Error("No endpoints configured")), null;
        for (const t4 of e3.endpoints) {
          const e4 = await this.attemptSingleConnection(t4);
          switch (e4.type) {
            case "connected":
              return e4.realtimeClient;
            case "csp-violation":
            case "security-error":
              continue;
            case "failed":
              return (0, a.oS)("ably_connection_failed", { error_type: "terminal" }), this.reportError(e4.error), null;
          }
        }
        const t3 = new Error("All connection attempts failed due to CSP violations");
        return this.reportError(t3), null;
      }
      async attemptSingleConnection(e3) {
        let t3 = null, n3 = null;
        try {
          const s3 = await this.createRealtimeClient(e3);
          t3 = this.waitForCspViolation(e3.endpoint), n3 = this.waitForConnection(s3);
          return "csp-violation" === await Promise.race([n3.promise, t3.promise]) ? (n3.dispose(), t3.dispose(), (0, a.oS)("ably_csp_violation"), { type: "csp-violation" }) : { type: "connected", realtimeClient: s3 };
        } catch (e4) {
          return n3?.dispose(), t3?.dispose(), e4 instanceof Error && "SecurityError" === e4.name ? { type: "security-error" } : { type: "failed", error: e4 };
        } finally {
          t3?.dispose();
        }
      }
      waitForCspViolation(e3) {
        return { promise: new Promise(((t3) => {
          this.addCspViolationObserver(e3, t3);
        })).then((() => "csp-violation")), dispose: () => this.removeCspViolationObserver(e3) };
      }
      waitForConnection(e3) {
        return { promise: new Promise(((t3, n3) => {
          e3.connection.once("connected", (() => {
            (0, a.oS)("ably_connected", { connection_type: "initial" }), this.store.dispatch((0, s2.Tp)(i.a$)), t3();
          })), e3.connection.once("failed", ((e4) => {
            n3(new Error(`Ably connection failed: ${e4.reason}`)), this.store.dispatch((0, s2.Tp)(i.w3));
          })), e3.connect();
        })).then((() => "connected")), dispose: () => e3.close() };
      }
      async createRealtimeClient(e3) {
        const { BaseRealtime: t3, WebSocketTransport: s3, FetchRequest: i2 } = await n2.e(8096).then((() => n2(4677)));
        return new t3({ authCallback: (e4, t4) => {
          this.authorize().then((({ token: e5 }) => t4(null, e5))).catch(((e5) => t4(e5, null)));
        }, autoConnect: false, endpoint: e3.endpoint, fallbackHosts: e3.fallback, connectivityCheckUrl: e3.connectivityCheckUrl, wsConnectivityCheckUrl: e3.wsConnectivityCheckUrl, plugins: { WebSocketTransport: s3, FetchRequest: i2 } });
      }
      reportError(e3) {
        let t3 = "string" == typeof e3 ? new Error(e3) : e3;
        null == t3 && (t3 = new Error("ConnectionManager caught a null or undefined error")), t3 instanceof Error ? (this.captureError(t3), this.safeConsoleError(t3.message)) : (this.captureError(new Error(String(t3))), this.safeConsoleError(String(t3)));
      }
      authorize() {
        const { session: e3 } = this.store.getState();
        return this.intercomClient.authorizeRealtime({ session: e3 });
      }
      addCspViolationObserver(e3, t3) {
        (0, u.F)(this.store, { id: e3, handle: t3, match(t4) {
          return "enforce" === t4.disposition && t4.blockedURI?.includes(e3);
        } });
      }
      removeCspViolationObserver(e3) {
        (0, u.MK)(e3);
      }
    }
    var l = n2(4605), p = n2(73096), h = n2(38729);
    const g = { setAttributes: () => g, recordException: () => g, end: () => {
    } }, m = p.u.getTracer("ably-instrumentation");
    function f(e3, t3) {
      const n3 = performance.now(), s3 = (function(e4) {
        try {
          return e4.data?.eventData?.traceparent;
        } catch (e5) {
          return;
        }
      })(e3);
      if (!s3) return void t3(g);
      const i2 = (function(e4) {
        try {
          const t4 = e4.split("-");
          if (4 !== t4.length) return null;
          const [n4, s4, i3, r2] = t4;
          return "00" !== n4 || 32 !== s4.length || 16 !== i3.length ? null : { traceId: s4, spanId: i3, traceFlags: parseInt(r2, 16), isRemote: true };
        } catch (e5) {
          return null;
        }
      })(s3);
      if (i2) try {
        const s4 = p.u.setSpanContext(h.l, i2);
        m.startActiveSpan(`ably.message.${e3.name}`, {}, s4, ((e4) => {
          try {
            t3(e4);
          } catch (t4) {
            throw (function(e5, t5) {
              e5.recordException(t5), e5.setAttributes({ error: true, "error.type": t5.constructor.name, "error.message": t5.message });
            })(e4, t4 instanceof Error ? t4 : new Error(String(t4))), t4;
          } finally {
            e4.setAttributes({ "ably.processing_duration_ms": Math.round(performance.now() - n3) }), e4.end();
          }
        }));
      } catch (e4) {
        throw t3(g), e4;
      }
      else t3(g);
    }
    var v = n2(51139), y = n2(5857);
    var _ = n2(71816), b = n2(62238), S = n2(4018), w = n2(46604);
    var I = n2(66304);
    var A = n2(64818), C = n2(40238);
    async function E({ session: e3, requestId: t3, result: n3, error: s3, success: i2, executionTimeMs: r2 }) {
      try {
        await (async function({ session: e4, requestId: t4, result: n4, error: s4, success: i3, executionTimeMs: r3 }) {
          const o2 = `${(0, C.zj)().api_base}/messenger/web/client_side_action_responses`;
          return A.A.post({ url: o2, session: e4, params: { request_id: t4, result: void 0 !== n4 ? JSON.stringify(n4) : null, error: s4, success: i3, execution_time_ms: r3 } });
        })({ session: e3, requestId: t3, result: n3, error: s3, success: i2, executionTimeMs: r2 });
      } catch (e4) {
        console.error("[ClientSideAction] Failed to send response:", e4);
      }
    }
    var T = n2(21141);
    function k(e3, t3, n3) {
      const s3 = n3.getState();
      if (!s3.app.features?.clientSideActions) return void console.warn("[ClientSideAction] Feature disabled, ignoring request");
      const { eventData: i2 } = t3.data, { targetSessionId: r2 } = i2;
      r2 && r2 !== s3.session?.sessionId ? console.debug("[ClientSideAction] Ignoring request targeted at different session:", r2) : "string" == typeof i2.functionName && (0, T.Q)(i2.arguments) ? f(t3, (() => {
        const { actionId: t4, functionName: n4, arguments: s4, requestId: r3, timeoutMs: o2 } = i2;
        e3((function({ functionName: e4, arguments: t5, requestId: n5, timeoutMs: s5 }) {
          return async (i3, r4) => {
            const o3 = r4().session, a2 = Date.now(), c2 = (window.parent || window)[e4];
            if ("function" != typeof c2) return console.warn(`[ClientSideAction] Function "${e4}" is not defined on window`), void await E({ session: o3, requestId: n5, result: null, error: `Function "${e4}" is not defined`, success: false, executionTimeMs: Date.now() - a2 });
            const d2 = new Promise(((e5, n6) => {
              try {
                c2(t5, e5, n6);
              } catch (e6) {
                n6(e6);
              }
            }));
            let u2;
            const l2 = new Promise(((e5, t6) => {
              u2 = setTimeout((() => t6(new Error("Execution timeout"))), s5);
            }));
            try {
              const e5 = await Promise.race([d2, l2]);
              await E({ session: o3, requestId: n5, result: e5, error: null, success: true, executionTimeMs: Date.now() - a2 });
            } catch (e5) {
              const t6 = e5 instanceof Error ? e5.message : String(e5);
              console.error("[ClientSideAction] Execution failed:", e5), await E({ session: o3, requestId: n5, result: null, error: t6, success: false, executionTimeMs: Date.now() - a2 });
            } finally {
              clearTimeout(u2);
            }
          };
        })({ actionId: t4, functionName: n4, arguments: s4, requestId: r3, timeoutMs: o2 }));
      })) : console.warn("[ClientSideAction] Invalid request payload, ignoring");
    }
    var O = n2(66854);
    var R = n2(59120), M = n2(11388), x = n2(38475), N = n2(76722);
    var P = n2(3663), L = n2(7290);
    var U = n2(84077);
    function j(e3) {
      let t3;
      try {
        t3 = window.parent.document;
      } catch {
        return void B("parent_inaccessible", e3);
      }
      const n3 = window.parent;
      let s3;
      try {
        s3 = (function(e4, t4) {
          const n4 = D(t4, "publish");
          if ("function" == typeof n4 && e4.querySelector("cart-drawer")) return n4("cart-update", { source: "intercom" }), "dawn_pubsub";
          const s4 = D(t4, "ajaxCart");
          if (H(s4, "load")) return s4.load(), "brooklyn_ajax_cart";
          const i2 = D(D(D(t4, "Shopify"), "theme"), "jsAjaxCart");
          if (H(i2, "updateView")) return i2.updateView(), "flex_js_ajax_cart";
          const r2 = e4.querySelector("form.cart input.ajaxcart__qty-num");
          if (r2) return r2.dispatchEvent(new Event("change", { bubbles: true })), "flow_venue_qty_input";
          const o2 = e4.querySelector("form.cart__contents input.quantity__input");
          if (o2) return o2.dispatchEvent(new Event("change", { bubbles: true })), "sense_craft_qty_input";
          return e4.dispatchEvent(new CustomEvent("cart:reload", { bubbles: true })), e4.documentElement.dispatchEvent(new CustomEvent("cart:refresh", { bubbles: true })), "generic_events";
        })(t3, n3);
      } catch {
        s3 = "theme_hook_error";
      }
      B(s3, e3), t3.dispatchEvent(new CustomEvent("intercom:cartUpdated", { detail: e3 }));
    }
    function D(e3, t3) {
      return /* @__PURE__ */ (function(e4) {
        return "object" == typeof e4 && null !== e4 || "function" == typeof e4;
      })(e3) && t3 in e3 ? e3[t3] : void 0;
    }
    function H(e3, t3) {
      return "function" == typeof D(e3, t3);
    }
    function B(e3, t3) {
      try {
        (0, a.A5)("refreshed", "shopify_cart", "messenger", "", { branch: e3, is_new_cart: t3.isNewCart });
      } catch {
      }
    }
    var F = n2(54788);
    function $(e3) {
      return null != e3.data;
    }
    function z(e3, t3, n3) {
      const i2 = n3.dispatch;
      switch (t3.name) {
        case "ConversationStateChanged":
          if (!$(t3)) throw new Error("ConversationStateChanged message missing data");
          !(function(e4, t4, n4, s3) {
            f(t4, (() => {
              const { conversation: i3 } = t4.data.eventData, r2 = i3.id, o2 = n4.getState().conversations.byId[r2], a2 = !!o2 && "partial" !== o2.fetchState;
              e4(a2 ? (0, l._Z)((0, d.j3)(i3)) : (0, l.QL)(s3, r2, { requestOrigin: "ConversationStateChanged", backgroundFetch: true }));
            }));
          })(i2, t3, n3, e3);
          break;
        case "ConversationFetchHint":
          if (!$(t3)) throw new Error("ConversationFetchHint message missing data");
          !(function(e4, t4, n4) {
            f(n4, (() => {
              const { conversationId: i3, sourceEventName: r2, clientAssignedUuid: o2, isOperatorPart: c2, customBotState: d2 } = n4.data.eventData;
              (0, a.oS)("ably_conversation_fetch_hint_received", { source_event_name: r2 }), e4((0, s2.bE)(r2)), e4((0, l.QL)(t4, String(i3), { isUpdating: true, backgroundFetch: true, clientAssignedUuid: o2, isOperatorPart: c2, customBotState: d2, requestOrigin: "Ably ConversationFetchHint", eventData: n4.data.eventData }));
            }));
          })(i2, e3, t3);
          break;
        case "NewComment":
          if (!$(t3)) throw new Error("NewComment message missing data");
          !(function(e4, t4, n4, i3) {
            f(i3, (() => {
              (0, a.oS)("ably_new_comment_received"), e4((0, s2.bE)("NewComment"));
              const r2 = String(i3.data.eventData.conversationId), o2 = (0, d.wj)(i3.data.eventData.conversationPart), { clientAssignedUuid: c2, isOperatorPart: u2 } = i3.data.eventData, p2 = (function(e5, t5, n5, s3) {
                if (!n5 || n5 === s3.clientId) return false;
                const i4 = e5.conversations?.byId?.[t5];
                return "all" === i4?.fetchState && !i4.parts?.some(((e6) => e6.clientId === n5));
              })(t4(), r2, c2, o2);
              if (i3.data.eventData.conversation) {
                const t5 = (0, d.j3)(i3.data.eventData.conversation);
                e4((0, l._Z)(t5));
              }
              e4((0, l.mQ)({ conversationId: r2, part: o2 })), p2 && ((0, a.oS)("ably_new_comment_missing_user_part_refetch"), e4((0, l.QL)(n4, r2, { isUpdating: true, backgroundFetch: true, clientAssignedUuid: c2, isOperatorPart: u2, requestOrigin: "Ably NewComment missing user part" })));
              const h2 = (0, S.Hp)({ parts: [o2] });
              for (const t5 of h2) e4((0, b._D)(n4, t5, false));
              (0, _.A)({ parts: [o2] }, e4, Boolean(t4().app?.features?.ablyMissedReplyRecovery));
              const { traceparent: g2 } = i3.data.eventData;
              g2 && w.f.onNewCommentViaRealtime({ parts: [o2] }, g2);
            }));
          })(i2, n3.getState, e3, t3);
          break;
        case "FinHandoffToSalesforceInAppMessaging":
          if (!$(t3)) throw new Error("FinHandoffToSalesforceInAppMessaging message missing data");
          !(function(e4, t4, n4) {
            f(t4, (() => {
              const { user: s3, session: i3 } = n4.getState();
              if (!s3 || !i3) throw new Error("User or Session is not present in Store");
              const { conversationId: r2, hostname: o2, organizationId: a2, userVerificationEnabled: c2 } = t4.data.eventData, d2 = (0, v.bx)(s3);
              e4((0, y.w)(d2, o2, String(r2), a2, c2));
            }));
          })(i2, t3, n3);
          break;
        case "ComposerStateChanged":
          if (!$(t3)) throw new Error("ComposerStateChanged message missing data");
          !(function(e4, t4) {
            f(t4, (() => {
              const { conversationId: n4, composerState: s3 } = t4.data.eventData, i3 = (0, I.kG)(s3);
              i3 && e4((0, l.T6)(String(n4), i3));
            }));
          })(i2, t3);
          break;
        case "ClientSideActionRequest":
          if (!$(t3)) throw new Error("ClientSideActionRequest message missing data");
          "intercom:navigateToUrl" === t3.data.eventData.functionName ? (function(e4, t4) {
            const n4 = t4.getState();
            if (!n4.app.features?.clientSideActions) return;
            const { targetSessionId: s3, arguments: i3 } = e4.data.eventData;
            if (s3 && s3 !== n4.session?.sessionId) return;
            const r2 = i3?.url;
            if ("string" == typeof r2 && r2) try {
              const e5 = new URL(r2);
              if ("https:" !== e5.protocol) return;
              if (e5.username || e5.password) return;
              const t5 = (0, O.$)();
              if (t5?.location.href === e5.href) return;
              t5?.__intercomAssignLocation ? t5.__intercomAssignLocation(e5.href) : t5?.location.assign(e5.href);
            } catch {
            }
          })(t3, n3) : k(i2, t3, n3);
          break;
        case "ConversationPartToken":
          if (!$(t3)) throw new Error("ConversationPartToken message missing data");
          !(function(e4, t4, n4) {
            const s3 = (0, x.Lf)(n4.getState()), { participant: i3, streamingPart: r2 } = s3;
            i3 && f(t4, (() => {
              const { eventData: s4 } = t4.data, { conversationId: o2, tokenSequenceIndex: c2, e2eMetricId: u2 } = s4, l2 = Object.assign({}, (0, d.wj)((0, M.O)(s4)), { author: { id: i3.id, avatar: i3.avatar, firstName: i3.firstName, initial: i3.initial, type: "admin", isAdmin: true, isBot: true, isSelf: false }, uxStyle: r2?.uxStyle, metadata: r2?.metadata });
              (0, R.v)(e4, { conversationId: o2, part: l2 });
              const p2 = (0, N.VN)(n4.getState(), o2);
              u2 && 0 === c2 && p2 && (0, a.sq)("received_first_streamed_token", { client_assigned_uuid: u2, timestamp: Date.now() }), s4.traceparent && w.f.onTokenReceived({ eventData: s4 }, s4.traceparent);
            }));
          })(i2, t3, n3);
          break;
        case "AdminIsTyping":
          if (!$(t3)) throw new Error("AdminIsTyping message missing data");
          !(function(e4, t4, n4) {
            const { eventData: s3 } = t4.data, { conversationId: i3, adminId: r2, adminName: o2, adminAvatar: a2, hasDefaultAvatar: u2, isBot: p2, hasAI: h2, showAvatar: g2, loadingStatus: m2, openerPending: f2, clientId: v2, acknowledgementPart: y2, writingFirstMessage: _2, typingAt: b2 } = s3;
            if (_2) return;
            if (void 0 !== m2 && -1 === Object.values(L.s1).indexOf(m2)) {
              const { session: e5 } = n4.getState();
              return void (0, c.wd)(`Unsupported loadingStatus received in adminIsTyping event - conversationId: ${i3}, appId: ${e5?.appId}, status: ${m2}`);
            }
            const { participant: S2, streamingPart: w2 } = (0, x.Lf)(n4.getState());
            let I2;
            y2 && S2 && (I2 = Object.assign({}, (0, d.wj)((0, M.O)(y2)), { author: { id: S2.id, avatar: S2.avatar, firstName: S2.firstName, initial: S2.initial, type: "admin", isAdmin: true, isBot: true, isSelf: false }, uxStyle: w2?.uxStyle, metadata: w2?.metadata })), e4((0, l.Bh)(i3, { adminId: r2, firstName: o2, avatarUrl: (0, P.TW)(a2, u2), isBot: p2, hasAI: h2, showAvatar: g2, loadingStatus: m2, openerPending: f2, lastActiveAt: b2 ? new Date(1e3 * b2) : I2?.createdAt ? I2.createdAt : /* @__PURE__ */ new Date(), clientId: v2, acknowledgementPart: I2 }));
          })(i2, t3, n3);
          break;
        case "ShopifyCartUpdated":
          if (!$(t3)) throw new Error("ShopifyCartUpdated message missing data");
          !(function(e4, t4) {
            const n4 = t4.getState();
            if (!n4.app.features?.finEcommerceSyncCart) return;
            const { cartToken: s3, isNewCart: i3 } = e4.data.eventData;
            s3 && (i3 && !U.A.read("cart") && U.A.write("cart", s3), j({ cartToken: s3, isNewCart: i3 }));
          })(t3, n3);
          break;
        case "QueuePositionUpdated":
          if (!$(t3)) throw new Error("QueuePositionUpdated message missing data");
          !(function(e4, t4) {
            const { eventData: n4 } = t4.data;
            if (!n4) return;
            const { conversationId: s3, queuePositionText: i3 } = n4;
            null != s3 && void 0 !== i3 && "" !== i3 && e4((0, F.A9)(String(s3), i3));
          })(i2, t3);
          break;
        default:
          throw new Error(`Unknown message: ${t3.name}`);
      }
    }
    var V = n2(40156);
    let q = null;
    function W(e3) {
      q = new AblyClient(e3);
    }
    async function G() {
      if (!q) throw new Error("Ably client must be setup before connecting");
      await q.connect();
    }
    function K() {
      q?.close();
    }
    function J() {
      return q?.isConnected || false;
    }
    class AblyClient {
      constructor({ captureError: e3, safeConsoleError: t3, intercomClient: n3, store: s3 }) {
        this.realtimeClient = null, this.connectionPromise = void 0, this.config = void 0, this.channel = null, this.connectionManager = void 0, this.captureError = void 0, this.safeConsoleError = void 0, this.intercomClient = void 0, this.store = void 0, this.captureError = e3, this.safeConsoleError = t3, this.intercomClient = n3, this.store = s3, this.connectionManager = new ConnectionManager({ captureError: e3, safeConsoleError: t3, intercomClient: n3, store: s3 });
      }
      get isConnected() {
        return "connected" === this.realtimeClient?.connection.state && "attached" === this.channel?.state;
      }
      async connect() {
        if (!this.isConnected) return this.connectionPromise ??= this.establishConnection(), this.connectionPromise;
      }
      close() {
        this.realtimeClient && ((0, a.oS)("ably_disconnected", { disconnect_type: "explicit_close" }), this.realtimeClient.close(), this.realtimeClient = null, this.channel = null, this.connectionPromise = void 0, this.store.dispatch((0, s2.Tp)(i.FL)));
      }
      async establishConnection() {
        try {
          this.config = await this.getConfig();
        } catch (e4) {
          return void this.reportError(e4);
        }
        const e3 = await this.connectionManager.attemptConnection(this.config);
        if (e3) try {
          const t3 = e3.channels.get(this.config.channel);
          if (!t3) throw new Error("Failed to get Ably channel");
          const n3 = this.createMessageHandler(), s3 = await t3.subscribe(n3);
          if (!s3) throw new Error("Ably subscription failed");
          if (s3.reason) throw new Error(`Ably subscription failed: ${s3.reason}`);
          this.setupConnectionStateListeners(e3), this.setupChannelStateListeners(t3), this.realtimeClient = e3, this.channel = t3;
        } catch (t3) {
          e3.close(), this.reportError(t3);
        }
      }
      setupConnectionStateListeners(e3) {
        e3.connection.on("connecting", (() => {
          this.store.dispatch((0, s2.Tp)(i.gK));
        })), e3.connection.on("connected", (() => {
          (0, a.oS)("ably_connected", { connection_type: "reconnect" }), this.store.dispatch((0, s2.Tp)(i.a$));
        })), e3.connection.on("disconnected", (() => {
          (0, a.oS)("ably_disconnected", { disconnect_type: "network" }), this.store.dispatch((0, s2.Tp)(i.w3));
        })), e3.connection.on("suspended", (() => {
          this.store.dispatch((0, s2.Tp)(i.w3));
        })), e3.connection.on("failed", (() => {
          this.store.dispatch((0, s2.Tp)(i.w3));
        }));
      }
      setupChannelStateListeners(e3) {
        const t3 = this.store.dispatch, n3 = (n4) => {
          const i2 = e3.name, u2 = n4.resumed;
          this.store.dispatch((0, s2.lx)(n4.current)), (0, c.ZQ)({ category: "ably-channel", message: `Ably channel ${i2} state changed to ${n4.current}`, data: { resumed: u2, previous: n4.previous }, level: "info" }), u2 || (0, r.Z)(this.store.getState()) && ((0, c.ZQ)({ category: "ably-channel", message: "Ably channel reconnected without resume - likely missed updates - fetching unread conversations", data: { channelName: i2, resumed: u2 }, level: "info" }), (0, a.sq)("ablyReconnectedGettingConversations"), t3((0, o.sX)(d.Ay)));
        };
        e3.on("attached", n3), e3.on("update", n3), e3.on("detached", ((e4) => {
          this.store.dispatch((0, s2.lx)("detached")), (0, c.ZQ)({ category: "ably-channel", message: `Ably channel detached: ${e4.reason}`, level: "warning" });
        })), e3.on("suspended", ((e4) => {
          this.store.dispatch((0, s2.lx)("suspended")), (0, c.ZQ)({ category: "ably-channel", message: `Ably channel suspended: ${e4.reason}`, level: "warning" });
        })), e3.on("failed", ((e4) => {
          this.store.dispatch((0, s2.lx)("failed")), (0, a.oS)("ably_channel_failed"), (0, c.ZQ)({ category: "ably-channel", message: `Ably channel failed: ${e4.reason}`, level: "error" });
        }));
      }
      reportError(e3) {
        let t3 = "string" == typeof e3 ? new Error(e3) : e3;
        null == t3 && (t3 = new Error("Ably client caught a null or undefined error")), t3 instanceof Error ? (this.captureError(t3), this.safeConsoleError(t3.message)) : (this.captureError(new Error(String(t3))), this.safeConsoleError(String(t3)));
      }
      getConfig() {
        const { session: e3 } = this.store.getState();
        return this.intercomClient.getRealtimeConfig({ session: e3 });
      }
      createMessageHandler() {
        return (e3) => {
          V.NI.report((() => ({ source: "ably", direction: "receive", name: e3.name ?? "", data: e3.data })));
          try {
            z(this.intercomClient, e3, this.store);
          } catch (e4) {
            this.reportError(e4);
          }
        };
      }
    }
  }, 21190(e2, t2, n2) {
    "use strict";
    n2.d(t2, { mp: () => h, WI: () => g, y8: () => p });
    const s2 = 1 / 12.92;
    function i(e3) {
      return Math.pow((e3 + 0.055) / 1.055, 2.4);
    }
    function r(e3) {
      const t3 = e3[0] / 255, n3 = e3[1] / 255, r2 = e3[2] / 255;
      return 0.2126 * (t3 <= 0.03928 ? t3 * s2 : i(t3)) + 0.7152 * (n3 <= 0.03928 ? n3 * s2 : i(n3)) + 0.0722 * (r2 <= 0.03928 ? r2 * s2 : i(r2));
    }
    function o(e3) {
      let t3 = 255;
      8 === (e3 = e3.replace(/^#/, "")).length && (t3 = parseInt(e3.slice(6, 8), 16), e3 = e3.substring(0, 6)), 4 === e3.length && (t3 = parseInt(e3.slice(3, 4).repeat(2), 16), e3 = e3.substring(0, 3)), 3 === e3.length && (e3 = e3[0] + e3[0] + e3[1] + e3[1] + e3[2] + e3[2]);
      const n3 = parseInt(e3, 16);
      return [n3 >> 16, n3 >> 8 & 255, 255 & n3, t3];
    }
    function a(e3, t3) {
      return (function(e4, t4) {
        return (Math.max(e4, t4) + 0.05) / (Math.min(e4, t4) + 0.05);
      })(r(e3), r(t3));
    }
    function c(e3, t3) {
      return a(o(e3), o(t3));
    }
    var d = n2(64785), u = n2(66274);
    const l = (e3, t3, n3, s3) => (c(t3[s3], e3) >= n3 ? s3 : null) || Object.keys(t3).find(((s4) => c(t3[s4], e3) >= n3)) || s3, p = (e3) => ({ type: u.MkI, tabNavigation: e3 }), h = (e3) => {
      if (!e3) return { type: u.A0U, accessibilityTheme: "default", secondaryAccessibilityTheme: "light" };
      const { color: t3, secondaryColor: n3 } = e3;
      return { type: u.A0U, accessibilityTheme: l(t3, d.M, 2, "default"), secondaryAccessibilityTheme: l(n3, d.M, 2, "light") };
    }, g = (e3) => ({ type: u.q$u, isModalOpen: e3 });
  }, 94214(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Mu: () => C, Ay: () => D, Pw: () => L, Vv: () => x, wJ: () => S, kI: () => O, i6: () => R, qy: () => A, dk: () => k, un: () => M, Ly: () => j, Sy: () => N, p6: () => E, kB: () => w, Lt: () => U, ky: () => P, Ij: () => f });
    var s2 = n2(29941), i = n2(51883), r = n2(73637), o = n2(14120), a = n2(4605), c = n2(13253), d = n2(18399), u = n2(66274), l = n2(26703), p = n2(38475), h = n2(48213), g = n2(54248), m = n2(87133);
    function f(e3, t3, n3, s3) {
      return { type: u.n1W, accessToTeammateEnabled: e3, selfServeSuggestionsMatch: t3, activeAdmins: n3, activeBot: s3 };
    }
    var v = n2(45199), y = n2(87262), _ = n2(44971), b = n2(63044);
    function S() {
      return (e3, t3) => {
        const { launcherDiscoveryMode: { isLauncherDiscoveryModeOpening: n3 } } = t3();
        n3 ? (e3((0, s2.nc)()), setTimeout((() => e3(w())), 100), setTimeout((() => e3((0, s2.yQ)())), 100)) : e3(w());
      };
    }
    function w() {
      return (e3, t3) => {
        const n3 = t3(), { app: { isMessengerOpen: s3 } } = n3;
        e3(s3 ? C() : I());
      };
    }
    function I() {
      return (e3, t3) => {
        const n3 = t3(), s3 = (0, g.Ae)(n3), { app: { lastOpenAtTimestamp: i2, hasTheMessengerBeenOpened: r2 } } = n3, o2 = i2 && Date.now() - i2 > 36e5;
        (!s3 || s3 && r2) && e3(N({ forceLocationRedirect: !!o2, replaceCurrentView: !!o2 })), e3(A()), e3((0, c.Y6)());
      };
    }
    function A(e3 = false) {
      return { type: u.J4C, hideLightweightAppMessenger: e3 };
    }
    function C(e3 = false, { returnFocus: t3 = false } = {}) {
      return (n3, s3) => {
        const i2 = s3();
        t3 && (0, y.A)(i2) && n3((0, v.o)(true)), n3({ type: u.nQ0, fromCloseButton: e3 });
      };
    }
    function E({ defaultMessage: e3 = "", replaceCurrentView: t3 = false, articleUrl: s3 = null, articleID: r2 = null, articleIsStandalone: o2 = false, articleLinkPart: a2, visibility: c2 } = {}) {
      return (d2, l2) => {
        const { fetchNewConversationContent: h2 } = n2(52e3);
        (0, p.LO)(l2()) || d2(h2()), d2({ type: u.vxn, defaultMessage: e3, replaceCurrentView: t3, articleUrl: s3, fromArticleId: r2, fromStandaloneArticle: o2, parts: a2 ? [a2] : [] });
        d2((t3 ? i.HC : i.VC)(`/messages/conversation/new${(0, m.WC)({ fromArticleID: r2, visibility: c2 })}`));
      };
    }
    function T(e3 = false) {
      return (t3) => {
        t3({ type: u.eEn, replaceCurrentView: e3 });
        t3((e3 ? i.HC : i.VC)("/messages/conversation/trigger-screen"));
      };
    }
    function k() {
      return (e3) => {
        e3(T(true)), e3(A());
      };
    }
    function O(e3, t3 = false, n3 = null) {
      return (s3, i2) => {
        const r2 = i2(), { app: { hasTheMessengerBeenOpened: o2, isWaitingForOpenContent: a2, isMessengerOpen: c2 } } = r2;
        o2 && a2 && s3(N({ replaceCurrentView: true })), r2.article?.isStandalone && r2.article.viewStack?.length && s3({ type: u.QyU }), s3((0, d.p)(e3, t3, n3)), c2 || s3(A());
      };
    }
    function R(e3, t3 = null, n3 = true) {
      return (s3) => {
        s3((0, c.Y6)()), s3(O(e3, false, t3)), s3((0, a.QL)(r.Ay, e3, { requestOrigin: "Open Conversation In Messenger action", userInitiated: n3 }));
      };
    }
    function M(e3 = "", t3 = false, n3 = null) {
      return (s3, r2) => {
        const o2 = r2();
        (0, p.LO)(o2) || (0, p.Ei)(o2) ? s3(E({ defaultMessage: e3, replaceCurrentView: t3, visibility: n3 ?? void 0 })) : n3 && (0, h.e)(o2).opensDirectlyIntoConversation && s3((0, i.VC)(`/messages/conversation/new${(0, m.WC)({ visibility: n3 })}`)), s3(A());
      };
    }
    function x(e3) {
      return (t3) => t3((0, a.QL)(r.Ay, e3, { userInitiated: true })).then((() => t3(O(e3))));
    }
    function N({ forceLocationRedirect: e3 = false, replaceCurrentView: t3 = false } = {}) {
      return (n3, s3) => {
        const r2 = s3(), a2 = t3 ? i.HC : i.VC, c2 = (0, o.oP)(r2);
        if (e3 || !c2 || "/" === c2) {
          n3(a2(l.kG.path));
        }
      };
    }
    function P(e3) {
      if (!e3) return;
      const { paragraph: t3, isDismissed: n3 } = e3;
      return { type: u.oIU, paragraph: t3, isDismissed: n3 };
    }
    function L() {
      return async (e3, t3) => {
        const { app: { privacyPolicyNotice: n3 }, session: s3 } = t3();
        e3(Object.assign({ type: u.oIU }, n3, { isDismissed: true }));
        const i2 = { dismissed_privacy_policy_notice_at: (/* @__PURE__ */ new Date()).toISOString() };
        await r.Ay.createOrUpdateUser(s3, i2, void 0, void 0, "apiUpdate");
      };
    }
    function U() {
      return { type: u.hp7 };
    }
    function j(e3, t3) {
      return { type: u.zkd, customEmojis: e3, loading: t3 };
    }
    const D = { closeMessenger: C, getAndOpenConversation: x, navigateBack: function() {
      return { type: u.u_9 };
    }, onLauncherClick: S, openConversation: O, openConversationInMessenger: R, openConversations: function() {
      return (e3, t3) => {
        const n3 = t3();
        ((e4) => !!(0, b.b0)(e4)?.embeddedComposerEnabled && !!e4.embeddedComposer?.hostRegionMounted && !e4.embeddedComposer.fillsHostRegion)(n3) ? n3.embeddedComposer.expanded || e3((0, _.fT)("host_api")) : (e3((0, i.VC)(l.Ij.path)), n3.app.isMessengerOpen || e3(A()));
      };
    }, openMessenger: A, openNewConversation: M, showAndGetConversation: function(e3) {
      return (t3) => {
        t3((0, d.p)(e3)), t3((0, a.QL)(r.Ay, e3, { userInitiated: true }));
      };
    }, showConversation: d.p, showConversations: function() {
      return { type: u.XmF };
    }, showMessengerTriggerScreen: T, showInitialScreen: N, showNewConversation: E, toggleMessenger: w, toggleUpfrontEmailCollectorState: U, openMessengerLoadingView: k, updateResolutionBotStateFromOpen: f, openMessengerAndCloseMessage: I };
  }, 67028(e2, t2, n2) {
    "use strict";
    n2.d(t2, { IP: () => P, OQ: () => D, nX: () => L, rm: () => U, TO: () => j, Y0: () => M, n$: () => O, xZ: () => R, L7: () => E, Md: () => x, NQ: () => N, GN: () => T });
    var s2 = n2(66274);
    function i(e3, t3) {
      return async (n3, i2) => {
        const r2 = i2(), { session: o2 } = r2;
        let a2;
        if (!t3.payload || !t3.payload.conversationId) throw new Error("conversationId needs to be provided as a parameter");
        a2 = t3.payload.conversationId;
        try {
          n3({ type: s2.e9H, payload: { timestamp: Date.now() } });
          n3((function(e4) {
            return { type: s2.onX, payload: e4, conversation: e4 };
          })(await e3.triggerTransitions(o2, a2, t3)));
        } catch (e4) {
          n3((c2 = e4, { type: s2.zH6, error: true, payload: new Error((c2 || "An error occured when triggering Operator transition.").toString()) }));
        }
        var c2;
      };
    }
    var r = n2(73637), o = n2(3298), a = n2(49974), c = n2(7501), d = n2(79583), u = n2(44888), l = n2(15652), p = n2(51883), h = n2(26703), g = n2(54248), m = n2(98447), f = n2(91062), v = n2(67365), y = n2(66799), _ = n2(14120), b = n2(1194), S = n2(87133), w = n2(94214), I = n2(86979);
    function A(e3, t3, n3) {
      return { type: s2.H2O, payload: t3, meta: { articleId: e3, silent: n3 } };
    }
    function C(e3) {
      return { type: s2.$aP, article: e3 };
    }
    function E(e3, t3, n3 = false, i2 = false, r2 = null, o2 = "", a2, c2 = null) {
      return (d2) => {
        d2({ type: s2.ScQ, articleId: e3, fromBrowseMode: n3, metricMetadata: t3, conversationId: r2, hash: o2, fromHomeScreenSuggestions: a2, lang: c2 }), i2 && d2((0, l.EI)());
      };
    }
    function T(e3, t3, n3) {
      return (i2) => {
        i2({ type: s2.XDr }), i2(E(e3, t3, false, true, null, "", n3));
      };
    }
    function k(e3, t3) {
      const n3 = (0, g.$B)(t3());
      n3.length > 0 ? e3((0, p.VC)(n3[0].path)) : e3((0, w.Mu)());
    }
    function O(e3, t3, n3 = false, i2 = false, o2 = "", a2 = null, c2 = false, d2 = null, u2 = "", l2 = false, g2) {
      return async (f2, v2) => {
        const y2 = v2(), { session: _2, article: { viewStack: b2 = [], inSearchBrowse: w2 }, articles: T2 } = y2;
        let O2;
        const R2 = null !== d2;
        if (R2 || e3 !== b2[b2.length - 1]) if (!R2 && T2 && T2[e3] && T2[e3].reactionsReply) O2 = T2[e3], f2({ type: s2.XDr }), (0 === (0, m.jv)(y2) || w2) && f2((0, p.VC)(`/${h.ZL.id}/article-standalone${(0, S.WC)({ hideReactions: i2 ? "true" : null, fromClosed: c2 ? "true" : null })}`)), f2(C(O2));
        else {
          c2 && f2({ type: s2.GvZ });
          try {
            O2 = await r.Ay.getArticle(_2, e3, null, false, a2 ?? void 0, d2);
          } catch (t4) {
            return f2({ type: s2.GvZ }), c2 && k(f2, v2), O2 || u2 && (0, I.bB)(u2), f2(A(e3, t4, l2)), g2?.(t4), false;
          }
          if (!O2) return f2({ type: s2.GvZ }), c2 && k(f2, v2), f2(A(e3, void 0, l2)), false;
          f2(C(O2)), f2({ type: s2.XDr }), (0 === (0, m.jv)(y2) || w2) && f2((0, p.VC)(`/${h.ZL.id}/article-standalone${(0, S.WC)({ hideReactions: i2 ? "true" : null, fromClosed: c2 ? "true" : null })}`));
        }
        else O2 = (0, m._9)(y2);
        return O2 && f2(E(e3, t3, false, true, null, o2, n3, d2)), !!O2;
      };
    }
    function R(e3, t3, n3 = false, s3 = null, i2 = null, o2 = false) {
      return async (t4, a2) => {
        const c2 = a2(), { session: d2 } = c2, u2 = (0, _.Vy)(c2);
        let l2;
        try {
          l2 = await r.Ay.getArticle(d2, e3, u2, n3, s3, i2);
        } catch (n4) {
          throw t4(A(e3, n4, o2)), n4;
        }
        return t4(C(l2));
      };
    }
    function M(e3, t3, n3 = false, s3 = false, i2 = false) {
      return async (r2, o2) => {
        const a2 = (0, _.Vy)(o2());
        r2(E(e3, t3, n3, s3, a2, "", i2)), r2(R(e3, 0, n3));
      };
    }
    function x(e3) {
      return async (t3, n3) => {
        const { session: s3 } = n3(), i2 = await r.Ay.getArticleByURL(s3, e3.url, null);
        await t3(C(i2)), await (0, o.xS)(e3.locale), await t3({ type: "CHANGE_ARTICLE_LOCALE", articleId: i2.id, articleLocale: e3 });
      };
    }
    function N(e3, t3 = true, n3 = null, s3) {
      return (i2, o2) => {
        const { session: a2 } = o2(), c2 = e3.split("#")[1] || "";
        return r.Ay.getArticleByURL(a2, e3, s3).then(((e4) => {
          if (i2(C(e4)), t3) i2(E(e4.id, null, true, true, null, c2));
          else {
            (0, window.parent.Intercom)("showArticle", e4.id, s3, n3);
          }
        })).catch((() => {
          const t4 = (0, u.x3)()?.createElement("a");
          t4 && (t4.target = "_blank", t4.href = e3, t4.click());
        }));
      };
    }
    function P() {
      return (e3, t3) => {
        const n3 = t3();
        e3({ type: s2.exZ }), (0, m.hb)(n3)?.isStandalone && (0, m.jv)(n3) <= 1 && (e3((0, p.OE)()), (0, S.CH)((0, b.nW)(n3, 0)?.search ?? "").fromClosed && (e3(U(r.Ay)), e3((0, w.Mu)()))), (0, v.cI)(n3) && e3((0, f.J)());
      };
    }
    function L() {
      return (e3, t3) => {
        const n3 = t3();
        e3({ type: s2.QyU }), e3({ type: s2.exZ }), (0, m.hb)(n3)?.isStandalone && e3(U(r.Ay));
      };
    }
    function U(e3) {
      return async (t3, n3) => {
        const r2 = n3(), u2 = (0, d.qZ)(r2), l2 = (0, m.jv)(r2);
        r2.user?.locale && l2 <= 1 && await (0, o.xS)(r2.user.locale).catch((() => {
        })), t3({ type: s2.OZy, closedAt: /* @__PURE__ */ new Date() });
        const p2 = (0, _.Vy)(r2);
        if (u2) {
          const { user: e4, article: t4 } = r2;
          (0, a.Jr)(e4, "closed", c.rk, c.qY, "messenger", { article_id: t4?.activeArticleId });
        } else p2 && t3(i(e3, { type: "closed_article", payload: { conversationId: p2 } }));
        t3((0, y.ow)());
      };
    }
    function j(e3, t3, n3, i2, r2) {
      return (o2, d2) => {
        const { user: u2 } = d2();
        return (0, a.Jr)(u2, "clicked", c.ik, c.qY, "messenger", { reaction_index: n3 }), o2(/* @__PURE__ */ (function(e4, t4, n4, i3, r3, o3 = "help_center", a2 = null) {
          return (c2, d3) => {
            c2({ type: s2._aJ, articleId: t4, reactionIndex: n4 });
            const { session: u3 } = d3(), l2 = false;
            return e4.createArticleReaction(u3, t4, n4, l2, i3, r3, o3, a2);
          };
        })(e3, t3, n3, i2, r2, "messenger", "search_browse"));
      };
    }
    function D() {
      return { type: s2.BHe };
    }
  }, 24577(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A5: () => p, N_: () => l });
    var s2 = n2(4117), i = n2(73637), r = n2(49974), o = n2(7501), a = n2(66274), c = n2(91062);
    function d(e3, t3 = true) {
      return (n3, s3) => {
        const d2 = s3(), { session: u2 } = d2;
        return (function(e4, t4) {
          const { user: n4 } = e4, s4 = "searched", i2 = o.Gm, a2 = o.mM, c2 = o.ow;
          (0, r.Jr)(n4, s4, i2, a2, c2, { phrase: t4 });
        })(d2, e3), n3((function(e4, t4) {
          return { type: a.PIY, phrase: e4, immediate: t4 };
        })(e3, t3)), i.Ay.searchArticles(u2, e3).then(((t4) => {
          n3((function(e4, t5) {
            return { type: a.rPI, searchResults: t5.articles, phrase: e4 };
          })(e3, t4));
        })).catch((() => {
          n3((function(e4) {
            return { type: a.Ss3, phrase: e4 };
          })(e3));
        })).finally((() => {
          n3((0, c.J)());
        }));
      };
    }
    const u = (0, s2.s)(((e3, t3) => e3(d(t3, false))), 500, { leading: false, trailing: true });
    function l(e3) {
      return (t3) => {
        u(t3, e3);
      };
    }
    function p(e3, t3) {
      return { type: a.gLH, articleId: e3, relatedConversationId: t3 };
    }
  }, 72683(e2, t2, n2) {
    "use strict";
    n2.d(t2, { E3: () => g, HJ: () => c, JQ: () => p, MU: () => d, PJ: () => l, RR: () => h, Xm: () => m, v5: () => u });
    var s2 = n2(73637), i = n2(69269), r = n2(63044), o = n2(49974), a = n2(66274);
    function c(e3) {
      return { type: a.A0F, banners: e3 };
    }
    function d(e3) {
      return (t3, n3) => {
        const s3 = n3(), { verticalPadding: o2 } = (0, r.b0)(s3), { customizationOverrides: a2 = {} } = s3, { isHeightSetByBanner: c2 } = a2;
        (20 === o2 || c2) && t3((0, i.y)({ verticalPadding: e3 }));
      };
    }
    function u(e3, t3) {
      return (n3, i2) => {
        const { session: r2 } = i2();
        s2.Ay.clickBanner(r2, e3, t3).catch(((e4) => (0, o.uo)(`Could not record banner click due to e=${e4}`)));
      };
    }
    function l(e3, t3, n3) {
      return (i2, r2) => {
        const { session: o2 } = r2();
        i2((function(e4, t4) {
          return { type: a.o_L, bannerId: e4, email: t4 };
        })(e3, n3)), s2.Ay.collectEmailFromBanner(o2, e3, t3, n3);
      };
    }
    function p(e3, t3) {
      return (n3, i2) => {
        const { session: r2 } = i2();
        n3({ type: a.ccv }), s2.Ay.dismissBanner(r2, e3, t3);
        const o2 = [];
        for (const t4 of i2().banners) String(t4.banner_id) !== String(e3) && o2.push(t4);
        n3(c(o2));
      };
    }
    function h(e3, t3, n3) {
      return (i2, r2) => {
        const { session: o2 } = r2();
        i2((function(e4, t4) {
          return { type: a.dxz, bannerId: e4, reaction: t4 };
        })(e3, n3)), s2.Ay.reactToBanner(o2, e3, t3, n3);
      };
    }
    function g(e3, t3) {
      return async (n3, i2) => {
        const { session: r2 } = i2();
        try {
          n3((function(e4) {
            return { type: a.K$o, bannerViewId: e4 };
          })(e3));
          const i3 = [], o2 = await s2.Ay.fetchBannerView(r2, e3, t3);
          if (!o2) return;
          i3.push(o2), n3(c(i3));
        } catch (e4) {
          (0, o.uo)(`Could not fetch banner_view due to e=${e4}`);
        }
      };
    }
    function m(e3) {
      return async (t3, n3) => {
        const { session: i2 } = n3();
        try {
          t3((function(e4) {
            return { type: a.PRm, bannerId: e4 };
          })(e3));
          const n4 = [], r2 = await s2.Ay.fetchBannerPreview(i2, e3);
          if (!r2) return;
          n4.push(r2), t3(c(n4));
        } catch (e4) {
          (0, o.uo)(`Could not fetch banner_view due to e=${e4}`);
        }
      };
    }
  }, 49994(e2, t2, n2) {
    "use strict";
    n2.d(t2, { L: () => i, h: () => r });
    var s2 = n2(66274);
    function i(e3) {
      return { type: s2.lWO, botIntro: e3, createdAt: /* @__PURE__ */ new Date() };
    }
    function r(e3) {
      return { type: s2.lTl, botIntro: e3 };
    }
  }, 79070(e2, t2, n2) {
    "use strict";
    n2.d(t2, { I8: () => m, LF: () => h, lm: () => g, uz: () => p, vs: () => f });
    var s2 = n2(24577), i = n2(49974), r = n2(7501), o = n2(73637), a = n2(66274), c = n2(17783), d = n2(51883), u = n2(26703), l = n2(14120);
    function p(e3, t3) {
      return (n3) => {
        "" !== e3 && n3((0, s2.N_)(e3)), n3({ type: a.pnh, phrase: e3, hideResultsWithDelay: t3 });
      };
    }
    function h(e3) {
      return (t3, n3) => {
        const s3 = n3(), { user: o2 } = s3, a2 = r.ow;
        (0, i.Jr)(o2, "clicked", r.zM, "help", a2, { collection_id: e3 });
        const c2 = (0, l.oP)(s3);
        c2.startsWith(`${u.ZL.path}/collection`) ? t3((0, d.VC)(`${c2}/${e3}`)) : t3((0, d.VC)(`${u.ZL.path}/collection/${e3}`));
      };
    }
    function g({ object: e3, place: t3, context: n3, metadata: s3 = {} }) {
      return (function({ action: e4, object: t4, place: n4, context: s4 = "messenger", metadata: r2 = {} }) {
        return (o2, a2) => {
          const c2 = a2(), { user: d2 } = c2;
          (0, i.Jr)(d2, e4, t4, n4, s4, r2);
        };
      })({ action: "clicked", object: e3, place: t3, context: n3, metadata: s3 });
    }
    function m() {
      return (e3, t3) => {
        const n3 = t3(), { session: s3 } = n3;
        return (0, o.W9)(s3).then((({ articleCollections: t4, helpCenterSession: n4 }) => {
          e3((function(e4) {
            return { type: a.B2F, articleCollections: e4 };
          })(t4)), e3((0, c.s0)(n4));
        }));
      };
    }
    function f(e3) {
      return { type: a.fYk, value: e3 };
    }
  }, 66799(e2, t2, n2) {
    "use strict";
    n2.d(t2, { cA: () => S });
    var s2 = n2(66274), i = n2(51883), r = n2(31620), o = n2(73637), a = n2(60345), c = n2(94214), d = n2(66838), u = n2(87133), l = n2(11481), p = n2(40127), h = n2(22979), g = n2(36397), m = n2(14120), f = n2(17777);
    const v = (e3, t3) => Boolean((0, r.f$)(e3)(t3()));
    let y, _;
    const b = (e3) => ({ type: s2.qHe, checklists: e3 });
    function S(e3, t3, n3) {
      return (i2, r2) => {
        i2((function(e4) {
          return { type: s2.s30, checklistProgressId: e4 };
        })(n3));
        const { session: o2 } = r2();
        if (o2) return e3.dismissChecklistNotification(o2, t3, n3).then((() => i2((function(e4) {
          return { type: s2.ghH, checklistProgressId: e4 };
        })(n3))));
      };
    }
    const w = (e3, t3 = true) => (n3) => {
      n3(b(e3)), t3 && n3(k());
    }, I = (e3, t3, n3) => ({ type: s2.C2$, checklistProgressId: t3, checklistId: e3, taskId: n3 }), A = () => ({ type: s2.Igy }), C = (e3, t3 = false) => (n3) => {
      (0, a.C2)(`Showing checklist progress: ${e3}`);
      const r2 = t3 ? i.HC : i.VC;
      return n3(((e4) => ({ type: s2.ubZ, checklistProgressId: e4 }))(e3)), n3(r2(`/tasks/${l.TA.checklistDetails(e3.toString())}`));
    }, E = (e3, t3, n3) => (i2, r2) => {
      if (!v(t3, r2)) return;
      const { article: o2, tour: d2, checklists: u2 } = r2();
      if (((e4) => Boolean((0, g.F)()(e4())))(r2)) return (0, a.C2)(`Task already resolving. Resolving taskId ${n3} in the background. checklistId: ${e3}. checklistProgressId: ${t3}`), void i2(I(e3, t3, n3));
      if (o2?.activeArticleId || d2?.activeTour || d2?.isFetching) {
        (0, a.C2)(`Article/tour open. Attempting to queue resolve of task ${n3}`);
        const e4 = u2.find(((e5) => e5.queuedTaskId));
        return e4 && e4.queuedTaskId && ((0, a.C2)(`Task already enqueued, marking queued task ${e4.queuedTaskId} as resolved. progress: ${e4.checklistProgressId}`), i2(I(e4.id, e4.checklistProgressId, e4.queuedTaskId)), (0, a.C2)(`Dequeueing task: ${e4.queuedTaskId} progress: ${e4.checklistProgressId}`), i2(A())), (0, a.C2)(`Queueing resolve of task ${n3} | progress: ${t3}`), void i2(((e5, t4) => ({ type: s2.RMQ, checklistProgressId: e5, taskId: t4 }))(t3, n3));
      }
      i2((0, c.qy)()), i2(C(t3)), i2(((e4) => ({ type: s2.QKW, taskId: e4 }))(n3)), y && clearTimeout(y), _ && clearTimeout(_), y = setTimeout((() => {
        i2(I(e3, t3, n3)), _ = setTimeout((() => {
          i2({ type: s2.qDy });
        }), 800);
      }), 1200);
    }, T = () => async (e3, t3) => {
      const { session: n3, checklists: s3, article: i2, tour: r2 } = t3();
      if (!n3) return;
      if ((0, d.I)(s3)) return;
      if (i2?.activeArticleId || r2?.activeTour || (c2 = r2?.activeTour?.id, c2 && ((0, u.CH)(window?.parent?.location) || {}).product_tour_id === c2)) return;
      var c2;
      const l2 = s3.find(((e4) => e4.queuedTaskId));
      l2 && l2.queuedTaskId && (e3(E(l2.id, l2.checklistProgressId, l2.queuedTaskId)), e3(A()));
      const p2 = s3.map(((e4) => e4.checklistProgressId));
      try {
        await o.Ay.resolveChecklists({ checklistProgressIds: p2, session: n3 });
      } catch (e4) {
        (0, a.C2)("Checklists could not be resolved");
      }
    }, k = () => (e3, t3) => {
      const n3 = (0, r.IM)()(t3());
      if (!n3) return;
      const s3 = n3.checklistProgressId, i2 = (0, m.oP)(t3()).endsWith(`/tasks/${l.TA.checklistDetails(s3.toString())}`);
      i2 ? (0, a.C2)(`Already viewing progress ${s3}, replacing current stack entry`) : (0, a.C2)(`Opening unseen checklist progress ${s3}`), e3((0, c.qy)()), e3(C(s3, i2));
    }, O = () => async (e3, t3) => {
      const { session: n3 } = t3();
      try {
        if (!n3) return;
        const { checklists: t4 } = await o.Ay.loadChecklists(n3);
        if ((0, d.I)(t4)) return;
        e3(w(o.Ay.buildChecklists(t4), false));
      } catch (e4) {
        (0, a.C2)("Checklists could not be loaded");
      }
    }, R = (e3, t3, n3 = false) => async (s3, i2) => {
      (0, a.C2)(`Will attempt to fetch checklist ruleset with id ${e3}`);
      const { session: r2 } = i2(), d2 = await o.Ay.fetchChecklist({ session: r2, rulesetId: e3, triggerMethod: t3 });
      if (!d2) return;
      const u2 = [];
      n3 && s3(O());
      const { checklists: l2 } = i2();
      l2 && u2.concat(l2), -1 === u2.indexOf(d2) && u2.push(d2), s3(b(u2)), s3((0, c.qy)()), s3(C(d2.checklistProgressId));
    };
    n2.d(t2, ["$1", 0, () => ({ type: s2.eKX }), "Bd", 0, E, "FK", 0, (e3, t3, n3) => async (s3, i2) => {
      const r2 = v(t3, i2), { session: c2 } = i2();
      if (c2 && r2) {
        s3(I(e3, t3, n3));
        try {
          await o.Ay.completeChecklistTask({ checklistId: e3, checklistProgressId: t3, taskId: n3, session: c2 });
        } catch (t4) {
          (0, a.C2)(`Checklist task with id ${n3} for checklist id ${e3} could not be processed`);
        }
      }
    }, "Lf", 0, (e3) => (t3) => {
      (0, a.C2)(`Navigating to completion screen for checklist progress: ${e3}`), t3((0, i.VC)(`/tasks/${l.TA.checklistCompletionScreen(JSON.stringify(e3))}`));
    }, "Mw", 0, (e3, t3) => (n3, s3) => {
      const { session: i2 } = s3();
      i2 && o.Ay.recordViewedStat(i2, e3, t3);
    }, "X_", 0, w, "YH", 0, R, "_Y", 0, O, "lP", 0, (e3, t3) => async (n3, i2) => {
      const r2 = v(t3, i2), { session: c2 } = i2();
      if (c2 && r2) {
        n3(((e4) => ({ type: s2.QOB, checklistProgressId: e4 }))(t3));
        try {
          await o.Ay.updateChecklistNotificationDetails(c2, e3, t3);
        } catch (n4) {
          (0, a.C2)(`Checklist notification details could not be updated for ${e3} with progress ${t3}`);
        }
      }
    }, "ow", 0, T, "pU", 0, () => (e3) => {
      const t3 = h.L.get("lastChecklistsBackgroundResolve"), n3 = t3 ? JSON.parse(t3) : null, s3 = (/* @__PURE__ */ new Date()).getTime();
      n3 && n3 > s3 - l.Ck ? (0, a.C2)("Checklists have already been resolved in the background in the last 24 hours. Returning early.") : ((0, a.C2)("Checklists have not been resolved in the background in the last 24 hours. Checking again."), e3(T()), h.L.set("lastChecklistsBackgroundResolve", s3));
    }, "pk", 0, () => async (e3) => {
      (0, a.C2)("Checking for checklist ID in URL");
      const t3 = (0, f.a)(window?.parent?.location, "intercom_checklist_id");
      t3 ? ((0, a.C2)(`Checklist ruleset id ${t3} attached in the url`), e3(R(t3, p.e.shareable_url))) : (0, a.C2)("No attached checklist found in the URL");
    }, "qs", 0, (e3, t3, n3) => (s3, i2) => {
      if (!e3 || !t3 || !n3) return;
      const { session: r2 } = i2();
      r2 && o.Ay.recordTaskView(r2, e3, t3, n3);
    }, "sC", 0, (e3, t3, n3) => (s3, i2) => {
      if (!e3 || !t3 || !n3) return;
      const { session: r2 } = i2();
      r2 && o.Ay.recordActionClick(r2, e3, t3, n3);
    }, "tB", 0, C]);
  }, 15652(e2, t2, n2) {
    "use strict";
    n2.d(t2, { DH: () => c, EI: () => d, ss: () => u });
    var s2 = n2(49974), i = n2(7501), r = n2(66274), o = n2(36046), a = n2(5267);
    function c(e3, t3 = "chrome", n3 = i.mM) {
      return (c2, d2) => {
        const { context: u2, meta: l } = (0, o.c)(d2()), { user: p } = d2(), h = e3 ? "expanded" : "collapsed";
        let g = {};
        t3 === i.rk && (g = { article_id: d2().article?.activeArticleId }), (0, s2.Jr)(p, h, t3, n3, u2, Object.assign({}, g, l)), !e3 && d2().chrome?.autoExpandedByContent && (0, a.Nl)(l.conversationId), c2({ type: r.v$l, shouldExpand: e3 });
      };
    }
    function d() {
      return { type: r.UC9 };
    }
    function u(e3) {
      return { type: r.sk5, autoExpand: e3 };
    }
  }, 25836(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Ak: () => S, B$: () => b, Yr: () => v, bU: () => m, mN: () => y });
    var s2 = n2(4117), i = n2(73637), r = n2(4605), o = n2(38285), a = n2(7110), c = n2(49974), d = n2(76722), u = n2(18399), l = n2(66274);
    let p = 0, h = "", g = false;
    function m(e3, t3) {
      return (n3, s3) => {
        const i2 = s3(), r2 = (0, d.Gm)(i2);
        if (!(r2 && "composerSuggestions" in r2 && r2?.composerSuggestions && r2?.composerSuggestions.isDismissed)) return h = e3, f(n3, s3, t3);
      };
    }
    const f = (0, s2.s)((function e3(t3, n3, s3) {
      const r2 = ++p, o2 = h, a2 = n3(), { session: u2 } = a2, l2 = (0, d.Gm)(a2), m2 = l2 && "composerSuggestions" in l2 ? l2.composerSuggestions : void 0;
      if (!m2 || !m2.loading) return g = false, t3(_(true, s3)), (0, i.YG)(u2, o2, 3).then(((i2) => {
        if (t3(_(false, s3)), t3(y(i2, s3, r2)), g && h !== o2) return f.cancel(), void e3(t3, n3, s3);
        const a3 = Object.assign({}, { query: o2, conversation_id: s3 }, i2);
        (0, c.A5)("received", "composer_smart_suggestions", "messenger", {}, a3);
      }));
      g = true;
    }), 1e3, { leading: false, trailing: true });
    function v(e3, t3, n3, s3 = false, i2) {
      return async (c2, d2) => {
        const l2 = d2(), p2 = t3?.id, { session: h2, newConversation: g2, user: m2, inboundSuggestions: f2, app: { userPartUxStyle: v2 } } = l2, _2 = f2?.serverSideSuggestions?.snapshotId, b2 = (0, o.l)(), S2 = /* @__PURE__ */ new Date();
        if (c2(y(null, p2)), p2) {
          const o2 = { conversationId: p2, clientId: b2, createdAt: S2, body: (0, a.$B)(n3.text), composerSuggestionItem: n3, uxStyle: v2 };
          try {
            c2((0, r.Jn)(p2, o2, s3)), await e3.fireComposerSuggestion(h2, { conversationId: p2, suggestion: n3, clientId: b2 }), c2((0, r.bR)(p2, o2, t3?.lastParticipatingAdmin, i2, false, S2, true));
          } catch (e4) {
            c2((0, r.qM)(p2, o2, e4));
          }
        } else {
          const t4 = { clientId: b2, body: (0, a.$B)(n3.text), createdAt: S2, composerSuggestionItem: n3, uxStyle: v2 };
          try {
            c2((0, r.jW)(t4, s3));
            const i3 = await e3.fireComposerSuggestion(h2, { conversationId: p2, suggestion: n3, clientId: b2, botIntro: g2 ? g2.botIntroId : null, articleUrl: g2 ? g2.articleUrl : null, resolutionBotBehaviorVersionId: m2 ? m2.resolutionBotBehaviorVersionId : null, snapshotId: _2 });
            c2((0, r.HN)(i3, null, null, S2, "resolution_bot_auto_suggest")), c2((0, u.p)(i3.id, true));
          } catch (e4) {
            c2((0, r.wj)(null, true, e4));
          }
        }
      };
    }
    function y(e3, t3, n3 = ++p) {
      return { type: l.A99, conversationId: t3, composerSuggestions: e3, priority: n3 };
    }
    function _(e3, t3) {
      return { type: l.r_1, conversationId: t3, loadingStatus: e3 };
    }
    function b(e3) {
      return { type: l.iDd, conversationId: e3 };
    }
    function S(e3, t3 = false) {
      return { type: l.$Ee, suggestionParts: e3, createdAt: /* @__PURE__ */ new Date(), fromClientMatch: t3 };
    }
  }, 16125(e2, t2, n2) {
    "use strict";
    n2.d(t2, { U: () => h, R: () => p });
    var s2 = n2(25836), i = n2(54101), r = n2(51669), o = n2(4605), a = n2(94214), c = n2(7110), d = n2(38285);
    function u(e3, t3, n3, s3, i2 = null, r2 = false, u2, l2) {
      return (p2, h2) => {
        const g = h2(), { session: m, app: { userPartUxStyle: f } } = g;
        let v;
        v = "message" === n3?.partType ? null : n3?.id ?? null;
        const y = (function(e4) {
          if (e4 && e4.clientId) return e4.clientId;
          return (0, d.l)();
        })(i2), _ = /* @__PURE__ */ new Date(), b = (0, c.$B)(s3.text), S = { conversationId: t3, clientId: y, createdAt: _, body: b, selectedReplyOption: { replyOption: s3, quickReplyPart: n3 }, uxStyle: f };
        return p2((0, o.Jn)(t3, S, r2)), p2((0, a.kI)(t3)), e3.quickReply(m, t3, v, s3, y).then(((e4) => {
          p2((0, o.bR)(t3, e4, u2, l2, false, _));
        })).catch(((e4) => {
          p2((0, o.qM)(t3, S, e4));
        }));
      };
    }
    var l = n2(49974);
    function p(e3, t3, n3, o2 = false, a2, c2) {
      if ("messenger_suggested_content" === n3.type) {
        const i2 = "parts" in t3 ? t3 : { id: t3.id, lastParticipatingAdmin: "admin" === t3.part?.author?.type ? t3.part.author : void 0 };
        return (0, s2.Yr)(e3, i2, n3, o2, c2);
      }
      return "quick_reply" === n3.type ? (a2?.replyOptions && -1 === a2.replyOptions.map(((e4) => e4.uuid)).indexOf(n3.uuid) && ((0, l.oS)("quick_reply_uuid_mismatch"), (0, l.sq)("quick_reply_uuid_mismatch"), (0, l.uo)(`quick_reply_uuid_mismatch partId=${a2.id} uuid=${n3.uuid}`)), u(e3, t3.id, a2 ?? null, n3)) : "predictive_answer" === n3.type ? (0, i.o)(e3, n3, o2) : (0, r.AX)(e3, n3, o2);
    }
    function h(e3, t3, n3, s3) {
      const { replyOption: i2, quickReplyPart: r2 } = s3;
      return u(e3, t3, r2, i2, n3, true);
    }
  }, 4605(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Qn: () => F, Bh: () => de, GO: () => ve, s_: () => W, qM: () => ie, Jn: () => ne, bR: () => se, wj: () => te, jW: () => X, HN: () => ee, yk: () => J, yf: () => K, oT: () => oe, KM: () => he, QL: () => $, Sh: () => Ce, $G: () => q, Cw: () => _e, Fo: () => z, mQ: () => le, $Z: () => ue, _Z: () => ge, We: () => Y, Ew: () => Z, sD: () => re, vs: () => pe, N$: () => Se, yQ: () => we, hv: () => Ae, Ri: () => Ie, T6: () => me, DX: () => ye, e8: () => G, xA: () => fe });
    var s2 = n2(62238), i = n2(4018), r = n2(32350), o = n2(73637), a = n2(16581), c = n2(76658), d = n2(49974), u = n2(34619), l = n2(33048), p = n2(61367), h = n2(16125), g = n2(28824), m = n2(18399), f = n2(54788), v = n2(94214), y = n2(7736), _ = n2(90502), b = n2(21129), S = n2(91189), w = n2(24577), I = n2(36266), A = n2(66854), C = n2(35612);
    function E(e3, t3) {
      const n3 = new TextEncoder().encode(e3);
      if (n3.length <= t3) return e3;
      return new TextDecoder().decode(n3.slice(0, t3)).slice(0, -1) + "...[truncated]";
    }
    function T() {
      if ((0, C.Tu)()) return null;
      const e3 = (0, I.wS)(), t3 = (0, I.KQ)()?.href ?? "", n3 = (0, A.$)()?.document?.body?.innerText?.trim() ?? "";
      return n3 ? { title: e3, url: t3, content_text: E(n3, 5e3) } : null;
    }
    var k = n2(84077), O = n2(46604), R = n2(66274), M = n2(76722), x = n2(91641), N = n2(14120), P = n2(68762), L = n2(7217), U = n2(71816), j = n2(7290), D = n2(38475), H = n2(51883), B = n2(5977);
    const F = "__pending_inbound__";
    function $(e3, t3, n3 = {}) {
      const s3 = n3.isUpdating || false, r2 = n3.nexusEventCreatedAt || null, c2 = n3.clientAssignedUuid || null, h2 = n3.webSocketEnqueuedAt || null, g2 = n3.customBotState || null, f2 = n3.isOperatorPart || false, _2 = n3.requestOrigin || null, b2 = n3.backgroundFetch || false, w2 = { lastAdminPartCreatedAt: n3.lastAdminPartCreatedAt || null, lastAdminPartId: n3.lastAdminPartId || null }, I2 = n3.eventData || null;
      return (A2, C2) => {
        A2((function(e4, t4 = false) {
          return { type: R.LLJ, conversationId: e4, isUpdating: t4 };
        })(t3, s3));
        const { session: E2, operator: T2, app: k2, user: M2, conversations: x2 } = C2(), L2 = Object.assign({ selfServeSuggestionsMatch: k2.selfServeSuggestionsMatch, clientAssignedUuid: c2, requestOrigin: _2, nexusConnectionStatus: (0, S.p)(C2()) }, w2, { eventData: I2 || {} }), U2 = Date.now();
        return e3.getConversation(E2, t3, L2).then(((n4) => {
          const s4 = x2 ? x2.byId[t3] : null;
          if (_2 === o.Sv && C2().app?.features?.ablyWaitingReplyPoll) {
            V(t3, n4, C2().conversations?.byId[t3]).some(((e4) => e4.author?.isAdmin && !(0, y.J_)(e4))) && (0, d.oS)("waiting_poll_found_reply");
          }
          const { traceparent: a2 } = L2.eventData, v2 = "string" == typeof a2 ? a2 : void 0;
          if (v2 ? O.f.onNewCommentViaRealtime(n4, v2) : O.f.onNewCommentViaPolling(n4), c2 && ((0, d.sq)("fetch_conversation_durations", { client_assigned_uuid: c2, time_to_fetch_conv_ms: Date.now() - U2, is_operator_part: f2 }), null != g2 && "quick_reply_finished" === g2 ? (0, d.sq)("bot_reply", { client_assigned_uuid: c2, time_to_fetch_conv_ms: Date.now() - U2 }) : h2 && (0, d.sq)("inbox_to_messenger", { client_assigned_uuid: c2, web_socket_enqueued_at: h2, time_to_fetch_conv_ms: Date.now() - U2, user_is_present: M2?.isPresent || false })), (0, d.ZJ)("inboundSuggestionConversationCreation", (0, i.I4)(n4)?.clientId, { origin: "conversation_refreshed", conversation_id: n4?.id }), A2(/* @__PURE__ */ (function(e4) {
            return (t4, n5) => {
              const s5 = n5(), { newConversation: r3 } = s5, o2 = (0, N.oP)(s5);
              try {
                const n6 = (0, i.I4)(e4), s6 = n6.clientId && n6.clientId === (0, i.I4)(r3).clientId, a3 = !(0, P.sB)(o2), c3 = e4.parts.length >= r3.parts.length;
                s6 && a3 && c3 && (t4((0, m.p)(e4.id, true)), t4(ee(e4, null, null, Date.now(), "custom_bot")));
              } catch (e5) {
              }
            };
          })(n4)), A2(z(e3, n4, false, Date.now())), T2) {
            const { lastComposerEvent: e4, userCreatedConversationAt: t4, lastTriggerTransitionTimestamp: s5 } = T2;
            (0, u._k)(n4, s5), (0, u.Wl)(n4, t4, e4);
          }
          r2 && (0, p.j)() && (0, d.sq)("newCommentEvent", { duration_ms: (0, l.mG)(r2) }), r2 && s4 && (function(e4, t4) {
            const n5 = e4.parts ? e4.parts.slice(-1) : null;
            if (!(n5 && n5[0] && (0, y.k4)(n5[0]))) try {
              e4.updatedAt.getTime() === t4.updatedAt.getTime() && (0, d.sq)("realTimeConversationUpdateGotExactCopy", { conversation_id: e4.id });
              (0, i.xf)(e4.parts, t4.parts, 5) && (0, d.sq)("realTimeConversationUpdateGotExactParts", { conversation_id: e4.id });
            } catch (e5) {
            }
          })(n4, s4);
        })).catch(((e4) => {
          if (A2((function(e5, t4, n4 = true) {
            return { type: R.E08, conversationId: e5, error: t4, background: n4 };
          })(t3, e4, true !== n3.userInitiated || s3 || b2)), (0, D.LO)(C2())) return;
          if (!b2 && (function(e5) {
            return 404 === (0, a.St)(e5);
          })(e4) && (0, D.Ei)(C2())) return void A2((0, H.HC)("/messages/conversation/new"));
          const i2 = C2().conversations?.byId[t3];
          b2 || i2?.parts?.length > 0 || A2((0, v.Sy)({ forceLocationRedirect: true, replaceCurrentView: true }));
        }));
      };
    }
    function z(e3, t3, n3, r2) {
      return (o2, a2) => {
        (0, i.Hp)(t3).forEach(((t4) => o2((0, s2._D)(e3, t4, false)))), o2((function(e4, t4 = false, n4) {
          return { type: R.fEC, conversation: e4, skipNotification: t4, createdAt: n4 };
        })(t3, n3, r2)), (0, U.A)(t3, o2, Boolean(a2().app?.features?.ablyMissedReplyRecovery));
      };
    }
    function V(e3, t3, n3) {
      if (!n3 || String(t3?.id) !== String(e3)) return [];
      const s3 = new Set((n3.parts ?? []).map(((e4) => e4.id)));
      return (t3.parts ?? []).filter(((e4) => e4.id && !s3.has(e4.id)));
    }
    function q(e3, t3) {
      return (n3, s3) => {
        n3((function(e4) {
          return { type: R.TmQ, conversationId: e4 };
        })(t3));
        const { session: i2 } = s3();
        return e3.markConversationAsRead(i2, t3).then(((i3) => {
          n3((function(e4, t4) {
            return { type: R.u0c, conversationId: e4, readAt: t4 };
          })(t3, i3.readAt)), i3?.ticket?.id && n3((0, b.U3)(i3?.ticket?.id));
          const r2 = s3(), o2 = r2.conversations?.byId[t3];
          if (r2.app?.features?.ablyMissedReplyRecovery) {
            const s4 = V(t3, i3, o2);
            s4.length > 0 && ((function(e4, t4) {
              const n4 = Math.max(0, ...(t4?.parts ?? []).map(((e5) => new Date(e5.createdAt).getTime())));
              return (e4 ?? []).some(((e5) => new Date(e5.createdAt).getTime() < n4));
            })(s4, o2) && (0, d.oS)("read_response_healed_gap"), n3(z(e3, i3, true)));
          }
        })).catch(((e4) => n3((function(e5, t4) {
          return { type: R.bLk, conversationId: e5, error: t4 };
        })(t3, e4))));
      };
    }
    function W(e3) {
      return { type: R.yM5, conversationId: e3 };
    }
    function G(e3) {
      return { type: R.o_E, conversationId: e3 };
    }
    function K(e3, t3, n3, s3) {
      return (i2, r2) => {
        i2((function(e4, t4, n4) {
          return { type: R.T4k, conversationId: e4, reactionIndex: t4, isFromConversation: !!n4 };
        })(t3, n3, s3));
        const { session: o2 } = r2();
        return e3.createReaction(o2, t3, n3).then((() => i2((function(e4, t4) {
          return { type: R.HTE, conversationId: e4, reactionIndex: t4 };
        })(t3, n3)))).catch(((e4) => i2((function(e5, t4, n4) {
          return { type: R.IDz, conversationId: e5, reactionIndex: t4, error: n4 };
        })(t3, n3, e4))));
      };
    }
    function J(e3, t3, n3, s3 = false, r2 = null, o2 = null, a2 = false, d2) {
      return void 0 === t3 ? /* @__PURE__ */ (function(e4, t4, n4 = false, s4, i2, r3) {
        return (o3, a3) => {
          const d3 = a3(), { session: u2, app: l2, user: p2, newConversation: h2, app: { userPartUxStyle: v2, openUserRole: y2 } } = d3, b2 = l2?.features || {}, S2 = b2.finSendCurrentPageData ?? false, I2 = b2.finEcommerceSyncCart ?? false, A2 = (0, x.a4)(l2), C2 = Object.assign({}, t4, { uxStyle: v2 }), { body: E2, createdAt: O2, via: R2 } = t4, M2 = "botIntroId" in t4 ? t4.botIntroId : h2 ? h2.botIntroId : null, P2 = t4.startedViaApi ? null : M2, L2 = h2 ? h2.fromArticleId : null, U2 = !!h2 && h2.fromStandaloneArticle;
          let D2 = null;
          (!r3 && !P2 || r3) && (D2 = t4.startedViaApi ? null : "composerSuggestions" in t4 ? null === t4.composerSuggestions || (0, g.$M)(d3, t4.composerSuggestions).higherPriorityCandidate ? (0, g.co)(d3) : t4.composerSuggestions : (0, g.$T)(d3)), o3(X(C2, n4, r3, Date.now(), D2?.welcomeParts));
          const H2 = new Set(d3.openInboundConversationIds);
          H2.has(F) || (H2.add(F), o3((0, f.KO)(Array.from(H2)))), r3 && o3(be());
          let $2 = null;
          if (D2?.finIsFirst) {
            const e5 = l2.activeBot?.participant;
            if (e5) {
              const n5 = { adminId: "bot", firstName: e5.firstName, avatarUrl: e5.avatar?.square128 ?? void 0, isBot: true, hasAI: true, showAvatar: true, lastActiveAt: /* @__PURE__ */ new Date(), clientId: t4.clientId };
              $2 = n5, o3(de(String(Date.now()), n5));
            }
          }
          return ae(e4, u2, t4, ((e5) => o3(ce(t4, e5))), A2).then(((n5) => {
            const s5 = { blocks: Q(E2), createdAt: O2, upload: n5, email: r3, composerSuggestions: D2, selfServeSuggestionsMatch: l2.selfServeSuggestionsMatch, botIntro: P2, resolutionBotBehaviorVersionId: p2 ? p2.resolutionBotBehaviorVersionId : null, messengerOpenRequestId: t4.messengerOpenRequestId ?? l2.messengerOpenRequestId, customAttributes: p2.customAttributes?.new_conversation_attributes, clientId: t4.clientId, currentPageData: S2 ? T() : null, roleMatchingData: { pingRole: p2.role, matchingRole: t4.openUserRole ?? y2 }, shopifyCartToken: I2 ? k.A.read("cart") : null, composerSuggestionItem: t4.composerSuggestionItem ?? null, fromBookMeetingButton: t4.fromBookMeetingButton ?? false, via: R2 };
            return h2 && h2.articleUrl && (s5.currentUrl = h2.articleUrl, s5.startedFromSearchBrowse = true), e4.createConversation(u2, s5);
          })).then(((e5) => {
            o3(ee(e5, s4, i2, Date.now(), void 0, R2)), $2 && o3(de(String(e5.id), Object.assign({}, $2, { lastActiveAt: /* @__PURE__ */ new Date() }))), r3 && o3((0, c.ab)(p2, r3)), (function(e6) {
              _.A.transferDraft(_.A.NEW_CONVERSATION_DRAFT_ID, e6);
            })(e5.id);
            const t5 = (0, B.N)(a3()), n5 = t5 !== j.cy.visible ? t5 : null, d4 = (0, N.oP)(a3()) && !(0, N.N7)(a3());
            return o3(d4 ? Z() : (0, m.e)(e5.id, { replaceCurrentView: true, fromArticleId: L2, fromStandaloneArticle: U2, visibility: n5 })), !L2 || P2 || D2?.snapshotId || o3((0, w.A5)(L2, e5.id)), e5;
          })).catch(((e5) => {
            o3(te(e5));
            const t5 = new Set(a3().openInboundConversationIds);
            t5.delete(F) && o3((0, f.KO)(Array.from(t5)));
          }));
        };
      })(e3, n3, s3, o2, a2, d2) : /* @__PURE__ */ (function(e4, t4, n4, s4 = false, r3, o3, a3, c2) {
        return (d3, u2) => {
          const { session: l2, app: p2 } = u2(), { userPartUxStyle: h2 } = p2, g2 = (p2?.features || {}).finSendCurrentPageData ?? false, m2 = (0, x.a4)(p2), f2 = Object.assign({}, n4, { uxStyle: h2 }), { body: v2, createdAt: y2, clientId: _2 } = n4;
          return d3(ne(t4, f2, s4, c2)), c2 && d3(be()), ae(e4, l2, n4, ((e5) => d3(ce(n4, e5, t4))), m2).then(((s5) => {
            const r4 = (0, M.VN)(u2(), t4), o4 = r4 ? (0, i.dF)(r4) : null;
            return e4.createComment(l2, t4, _2, Q(v2), y2, s5, c2, { lastAdminPartCreatedAt: o4?.createdAt?.toISOString(), nexusConnectionStatus: (0, S.p)(u2()), partIds: r4?.parts?.map(((e5) => e5.id)), lastAdminPartId: o4?.id, lastAdminPartClientUuid: o4?.clientId, currentPageData: g2 ? T() : null, composerSuggestionItem: n4.composerSuggestionItem ?? null });
          })).then(((n5) => {
            n5?.cmr && ((0, L.wd)(`Conversation missing reply - conversationId: ${t4}, appId: ${l2?.appId}`, { messageType: "conversation_missing_reply" }), d3($(e4, t4, { isUpdating: true, requestOrigin: "CMR after createComment" }))), d3(se(t4, n5, r3, o3, a3, Date.now()));
          })).catch(((e5) => d3(ie(t4, n4, e5))));
        };
      })(e3, t3, n3, s3, r2, o2, a2, d2);
    }
    function Q(e3) {
      return (function(e4) {
        return Array.isArray(e4) && e4.every(((e5) => "object" == typeof e5 && null !== e5 && "type" in e5));
      })(e3) ? e3 : Array.isArray(e3) ? e3.map((() => ({ type: "dimensions" }))) : [];
    }
    function X(e3, t3, n3 = void 0, s3 = Date.now(), i2 = []) {
      return { type: R.XWo, part: e3, isRetry: t3, timestamp: s3, email: n3, welcomeParts: i2 };
    }
    function Z() {
      return { type: R.J$S };
    }
    function Y() {
      return { type: R.siG };
    }
    function ee(e3, t3, n3, s3, i2, r2) {
      return (o2, a2) => {
        const c2 = a2(), d2 = (0, N.N7)(c2);
        o2((function(e4, t4, n4, s4, i3, r3, o3) {
          return { type: R.DzL, conversation: e4, officeHoursResponse: t4, isAnnotatedImage: n4, createdAt: s4, conversationTriggerType: i3, onNewConversationPath: r3, via: o3 };
        })(e3, t3, n3, s3, i2, d2, r2));
        const u2 = new Set(c2.openInboundConversationIds);
        u2.delete(F) && (u2.add(e3.id), o2((0, f.KO)(Array.from(u2))));
      };
    }
    function te(e3, t3 = true, n3) {
      return Object.assign({ type: R.Itl, reason: e3, userInitiated: t3 }, void 0 === n3 ? {} : { error: n3 });
    }
    function ne(e3, t3, n3, s3) {
      return { type: R.PzS, conversationId: e3, part: t3, isRetry: n3, email: s3 };
    }
    function se(e3, t3, n3, s3, i2, r2, o2 = false) {
      return { type: R.HMu, conversationId: e3, part: t3, lastParticipatingAdmin: n3, officeHoursResponse: s3, isAnnotatedImage: i2, createdAt: r2, fromMessengerSuggestedContent: o2 };
    }
    function ie(e3, t3, n3, s3 = true) {
      return { type: R.U2d, conversationId: e3, part: t3, reason: n3, userInitiated: s3 };
    }
    function re(e3, t3, n3) {
      const { id: s3 } = t3;
      return (i2) => n3.selectedReplyOption ? i2((0, h.U)(e3, s3, n3, n3.selectedReplyOption)) : n3.composerSuggestionItem ? i2((0, h.R)(e3, t3, n3.composerSuggestionItem, true)) : i2(J(e3, s3, n3, true));
    }
    function oe(e3, t3, n3, s3 = {}) {
      const { dimensions: i2, onProgress: r2, signal: o2, fileSizeLimit: a2 = x.uB } = s3;
      return n3.size > a2 ? Promise.reject("file_size") : e3.createUploadPolicy(t3, n3, { dimensions: i2 }).then(((t4) => e3.createUpload(t4, n3, r2, o2)));
    }
    function ae(e3, t3, n3, s3, i2 = x.uB) {
      const { file: r2, body: o2 } = n3;
      return r2 ? oe(e3, t3, r2, { dimensions: (a2 = o2?.[0], a2 ? "type" in a2 ? "image" === a2.type ? { width: a2.width, height: a2.height } : {} : { width: a2.width, height: a2.height } : {}), onProgress: s3, fileSizeLimit: i2 }) : Promise.resolve(void 0);
      var a2;
    }
    function ce(e3, t3, n3) {
      return { type: R.ufU, conversationId: n3, part: e3, progress: t3 };
    }
    function de(e3, t3) {
      return { type: R.T$5, conversationId: e3, adminId: t3.adminId, firstName: t3.firstName, avatarUrl: t3.avatarUrl, isBot: t3.isBot || false, hasAI: t3.hasAI || false, showAvatar: t3.showAvatar ?? true, lastActiveAt: t3.lastActiveAt || /* @__PURE__ */ new Date(), loadingStatus: t3.loadingStatus, openerPending: t3.openerPending, clientId: t3.clientId, acknowledgementPart: t3.acknowledgementPart };
    }
    function ue({ conversationId: e3, part: t3 }) {
      return { type: R.alM, conversationId: e3, part: t3 };
    }
    function le({ conversationId: e3, part: t3 }) {
      return { type: R.AdL, conversationId: e3, part: t3 };
    }
    function pe(e3, t3) {
      return { type: R.ePp, conversationId: e3, handoveredTo: t3 };
    }
    function he({ conversationId: e3, clientId: t3 }) {
      return { type: R.Fn8, conversationId: e3, clientId: t3 };
    }
    function ge(e3) {
      return { type: R.uvI, conversation: e3 };
    }
    function me(e3, t3) {
      return { type: R.P5y, conversationId: e3, composerState: t3 };
    }
    function fe(e3) {
      return { type: R.Nfb, conversationId: e3 };
    }
    function ve(e3, t3, n3 = /* @__PURE__ */ new Date()) {
      return { type: R.IKJ, conversationId: e3, composerContent: t3, lastActiveAt: n3 };
    }
    function ye(e3, t3, n3, s3, i2, r2, o2, a2, d2) {
      return (u2, l2) => {
        const p2 = l2(), { session: h2, user: g2 } = p2;
        return u2((function(e4, t4, n4, s4, i3, r3, o3) {
          return { type: R.PWC, conversationId: e4, partId: t4, identifier: n4, value: s4, identifierType: i3, formType: r3, isCustomData: o3 };
        })(t3, n3, s3, i2, r2, o2, a2)), e3.updateConversationForm(h2, t3, n3, s3, i2, d2).then(((e4) => {
          u2((function(e5, t4, n4, s4) {
            return { type: R.ZS9, conversation: e5, partId: t4, identifier: n4, createdAt: s4 };
          })(e4, n3, s3, Date.now())), "email" === s3 && u2((0, c.ab)(g2, i2));
        })).catch(((e4) => {
          u2((function(e5, t4, n4, s4) {
            return { type: R.cx4, conversationId: e5, partId: t4, identifier: n4, error: s4 };
          })(t3, n3, s3, e4));
        }));
      };
    }
    function _e(e3) {
      return async (t3, n3) => {
        const s3 = n3().session;
        if (!s3) return;
        const { blob: i2, filename: a2 } = await (0, o.G4)(s3, e3);
        (0, r.WN)(i2, a2 || `transcript-${e3}.txt`);
      };
    }
    function be() {
      return { type: R.XiA };
    }
    function Se(e3) {
      return { type: R.zl6, composerState: e3 };
    }
    function we(e3, t3 = false) {
      return { type: R.K20, parts: e3, createdAt: /* @__PURE__ */ new Date(), fromClientMatch: t3 };
    }
    function Ie(e3) {
      return { type: R.piI, teamIntro: e3 };
    }
    function Ae(e3) {
      return { type: R.xU3, specialNotice: e3 };
    }
    function Ce(e3, t3) {
      return (n3, s3) => {
        n3((function(e4) {
          return { type: R.BV_, conversationId: e4 };
        })(t3));
        const { session: i2 } = s3();
        return e3.joinConversation(i2, t3).then(((t4) => {
          n3(z(e3, t4, true, Date.now()));
        })).catch(((e4) => n3((function(e5, t4) {
          return { type: R.We8, conversationId: e5, error: t4 };
        })(t3, e4))));
      };
    }
  }, 71816(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A: () => c, U: () => d });
    var s2 = n2(88114), i = n2(94214), r = n2(66854);
    let o;
    const a = /* @__PURE__ */ new Set();
    function c(e3, t3, n3 = false) {
      const c2 = e3.parts.slice(-1)[0];
      if ("genericHandoff" !== c2?.messageType || !c2.author?.isBot) return;
      if (!(Date.now() - c2.createdAt.getTime() > 3e4)) {
        if (n3) {
          if (a.has(c2.id)) return;
          a.add(c2.id);
        }
        if ("javascript" === c2.eventData.handoffType && o) {
          const e4 = { transcript: c2.eventData.transcript, conversationId: c2.eventData.conversationId }, n4 = o;
          setTimeout((() => n4(e4)), 100), t3((0, i.Mu)()), t3((0, s2.m)("hide"));
        } else if ("url" === c2.eventData.handoffType && c2.eventData.handoffUrl) try {
          const e4 = new URL(c2.eventData.handoffUrl);
          if ("https:" !== e4.protocol) return;
          (0, r.$)()?.location.assign(e4.href);
        } catch {
          return;
        }
      }
    }
    function d(e3) {
      o = e3;
    }
  }, 54788(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A9: () => C, KO: () => I, Mv: () => S, Uw: () => w, Yh: () => l, _C: () => u, lS: () => p, o7: () => h, pK: () => v, xJ: () => A, xb: () => b });
    var s2 = n2(62238), i = n2(4018), r = n2(14540), o = n2(4605), a = n2(66274), c = n2(73637), d = n2(38285);
    function u() {
      return p(c.Ay, "messengerPrefetchSpaceData");
    }
    function l() {
      return { type: a.dQ0 };
    }
    function p(e3, t3 = "unknown", n3 = 1, r2 = 10, o2 = false) {
      return async (a2, c2) => {
        const u2 = (0, d.l)();
        a2(g(u2));
        const l2 = c2(), { session: p2, app: v2 } = l2;
        try {
          const o3 = await e3.getConversations(p2, { source: t3, page: n3, perPage: r2, selfServeSuggestionsMatch: v2.selfServeSuggestionsMatch }), c3 = o3.conversations;
          return c3.forEach(((t4) => {
            (0, i.Hp)(t4).forEach(((t5) => {
              a2((0, s2._D)(e3, t5));
            }));
          })), a2(w(c3)), a2(h(e3, c3)), a2(m(o3, u2)), c3;
        } catch (e4) {
          const t4 = c2().conversations.awaitedRequestId === u2;
          return a2(f(e4, o2 || t4, u2)), [];
        }
      };
    }
    function h(e3, t3) {
      return (n3, s3) => {
        const r2 = s3().conversations?.byId;
        t3.forEach((({ id: t4, parts: s4 }) => {
          const a2 = r2?.[t4];
          "all" === a2?.fetchState && s4.some(((e4) => !e4.isMessage && !a2.parts.some(((t5) => (0, i.si)(t5, e4))))) && n3((0, o.QL)(e3, t4, { backgroundFetch: true, isUpdating: true, requestOrigin: "conversations list is ahead of the store" }));
        }));
      };
    }
    function g(e3) {
      return { type: a.ONK, requestId: e3 };
    }
    function m(e3, t3) {
      return { type: a.mGX, conversations: e3, requestId: t3 };
    }
    function f(e3, t3 = false, n3) {
      return { type: a.x06, error: e3, userInitiated: t3, requestId: n3 };
    }
    function v(e3, t3) {
      return (n3, s3) => {
        n3(y(t3));
        const { session: i2 } = s3();
        return e3.dismissNotifications(i2, t3).then((() => n3(_(t3))));
      };
    }
    function y(e3) {
      return { type: a.sUS, conversationIds: e3 };
    }
    function _(e3) {
      return { type: a.ghH, conversationIds: e3 };
    }
    function b(e3) {
      return { type: a.yqk, scrollPosition: e3 };
    }
    function S(e3) {
      return { type: a.fjm, conversationId: e3 };
    }
    function w(e3) {
      return (t3) => {
        e3 && e3.forEach(((e4) => {
          (0, i.XN)(e4) && e4.read && t3((0, r.p)(e4.id));
        }));
      };
    }
    function I(e3) {
      return { type: a.Wfp, openInboundConversationIds: e3 };
    }
    function A(e3, t3) {
      return { type: a.vyP, conversationId: e3, title: t3, titleOrigin: "ai" };
    }
    function C(e3, t3) {
      return { type: a.KH_, conversationId: e3, queuePositionText: t3 };
    }
  }, 69269(e2, t2, n2) {
    "use strict";
    n2.d(t2, { E: () => i, y: () => r });
    var s2 = n2(66274);
    function i(e3) {
      return { type: s2.WEx, customizationAttributes: e3 };
    }
    function r(e3) {
      return { type: s2.PYT, customizationAttributes: e3 };
    }
  }, 14540(e2, t2, n2) {
    "use strict";
    var s2 = n2(66274);
    n2.d(t2, ["p", 0, (e3) => ({ type: s2.Prq, conversationId: e3 })]);
  }, 75121(e2, t2, n2) {
    "use strict";
    n2.d(t2, { H: () => i });
    var s2 = n2(66274);
    function i(e3) {
      return { type: s2.Ke8, themeMode: e3 };
    }
  }, 51669(e2, t2, n2) {
    "use strict";
    n2.d(t2, { AX: () => h, MG: () => f, N7: () => v, _L: () => g, aN: () => m });
    var s2 = n2(17833), i = n2.n(s2), r = n2(4605), o = n2(38285), a = n2(7110), c = n2(49974), d = n2(18399), u = n2(66274), l = n2(28824);
    const p = i()("intercom.actions.inbound-triggers");
    function h(e3, t3, n3 = false) {
      return async (s3, i2) => {
        const u2 = i2().newConversation?.composerState?.visible;
        try {
          const u3 = i2(), { app: p2, session: h2, user: g2, newConversation: m2, app: { userPartUxStyle: f2 } } = u3, v2 = (0, o.l)(), y = { clientId: v2, body: (0, a.$B)(t3.text), createdAt: /* @__PURE__ */ new Date(), composerSuggestionItem: t3, uxStyle: f2 }, _ = g2?.userSuppliedEmail, b = (0, l.$T)(u3), S = b?.welcomeParts || [];
          s3((function(e4) {
            if ("close-composer" === e4.preAction) return (0, r.N$)({ visible: false });
            throw `Invalid PRE ACTION type for suggestion=${e4.preAction}`;
          })(t3)), s3((0, r.jW)(y, n3, _, Date.now(), S)), (0, c.M2)("inboundSuggestionConversationCreation", v2, { custom_bot_control_id: t3?.uuid });
          const w = g2?.customAttributes?.new_conversation_attributes, I = await e3.startConversationFromSuggestion(h2, { suggestionUuid: t3.uuid, clientAssignedUUID: v2, selfServeSuggestionsMatch: p2.selfServeSuggestionsMatch, messengerOpenRequestId: p2.messengerOpenRequestId, articleUrl: m2.articleUrl, customAttributes: w });
          (0, c.ZJ)("inboundSuggestionConversationCreation", v2, { origin: "conversation_created", conversation_id: I?.id }), s3((0, r.HN)(I, null, null, Date.now(), "custom_bot")), s3((0, d.p)(I.id, true));
        } catch (e4) {
          s3((0, r.wj)("string" == typeof e4 ? e4 : null, true, e4)), p(`Couldnt start conversation from suggestion due to e=${e4}`);
        } finally {
          u2 && s3((0, r.N$)({ visible: true }));
        }
      };
    }
    function g(e3) {
      return { type: u.YdM, composerSuggestions: e3 };
    }
    function m(e3) {
      return { type: u.KU1, composerSuggestions: e3 };
    }
    function f(e3) {
      return { type: u.rMw, composerSuggestions: e3 };
    }
    function v(e3) {
      return { type: u.D3R, rulesetId: e3 };
    }
  }, 29941(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Fh: () => a, XX: () => o, jV: () => c, nc: () => u, yQ: () => l });
    var s2 = n2(66274);
    let i, r;
    function o() {
      return (e3, t3) => {
        const { launcherDiscoveryMode: { hasDiscoveredLauncher: n3, isLauncherDiscoveryModeOpening: i2, isLauncherDiscoveryModeClosing: r2 } } = t3();
        n3 || i2 || r2 || (setTimeout((() => {
          e3({ type: s2.rEX });
        }), 6e3), d(e3));
      };
    }
    function a() {
      i && clearTimeout(i), r && clearTimeout(r);
    }
    function c() {
      return (e3) => {
        d(e3);
      };
    }
    const d = (e3) => {
      i = setTimeout((() => e3({ type: s2.nnk })), 13e3), r = setTimeout((() => e3(l())), 13700);
    };
    function u() {
      return { type: s2.UY5 };
    }
    function l() {
      return { type: s2.T92 };
    }
  }, 45199(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(15452).VP)("app/setPendingLauncherFocus");
    n2.d(t2, ["o", 0, s2]);
  }, 88114(e2, t2, n2) {
    "use strict";
    n2.d(t2, { m: () => i });
    var s2 = n2(66274);
    function i(e3) {
      return { type: s2.kff, launcherEnabledOverride: e3 };
    }
  }, 13253(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Y6: () => p, G4: () => l, Xz: () => h, dT: () => g });
    var s2 = n2(66274), i = n2(73637), r = n2(4605), o = n2(94214), a = n2(18399), c = n2(17833);
    const d = n2.n(c)()("posts:debug");
    var u = n2(49974);
    function l(e3, t3) {
      return { type: s2.vzP, conversationId: e3, partId: t3 };
    }
    function p() {
      return { type: s2.lL };
    }
    function h(e3, t3) {
      return { type: s2.R3U, conversationId: e3, partId: t3 };
    }
    function g(e3) {
      return async (t3, n3) => {
        const { session: s3 } = n3();
        try {
          d("Starting post preview, post_id=", e3);
          const n4 = await i.Ay.fetchPostPreview(s3, e3), c2 = (0, i.ys)(n4);
          d("conversation ID", c2.id), t3((0, r.Fo)(i.Ay, c2, true, Date.now())), d("delivery option", n4.conversation_message.delivery_option), "full" !== n4.conversation_message.delivery_option && (t3((0, a.p)(c2.id)), t3((0, o.qy)()));
        } catch (e4) {
          (0, u.uo)(`Could not fetch post due to e=${e4}`);
        }
      };
    }
  }, 95319(e2, t2, n2) {
    "use strict";
    n2.d(t2, { S: () => r });
    var s2 = n2(66274);
    let i;
    function r(e3, t3) {
      return (n3) => {
        const r2 = { type: s2.BQT, payload: { alertType: e3, alertPayload: t3 } };
        n3(r2), i && clearTimeout(i), i = setTimeout((() => {
          n3({ type: s2.oew });
        }), 5e3);
      };
    }
  }, 62238(e2, t2, n2) {
    "use strict";
    var s2 = n2(10081), i = n2(45496), r = n2(66274);
    const o = (e3) => "object" == typeof e3 && null !== e3, a = (e3) => !(!e3 || !e3.canvas), c = (e3) => ({ type: r.I0U, card: e3 }), d = (e3, t3) => ({ type: r.UHd, card: e3, content: t3 }), u = (e3) => ({ type: r.$Rc, card: e3 });
    n2.d(t2, ["_D", 0, (e3, t3, n3) => (r2, l) => {
      const { messengerCards: p } = l(), h = n3 && p && t3.uri ? p[t3.uri] : void 0, g = ((e4) => "string" == typeof e4.uri && o(e4.state))(t3) || ((e4) => "string" == typeof e4.uri && o(e4.canvas) && "string" == typeof e4.canvas.id)(t3) ? (0, i.kx)(t3) : ((e4) => {
        if ("string" != typeof e4.uri || !o(e4.canvas)) return;
        const { id: t4, content: n4 } = e4.canvas;
        return o(n4) && "components" in n4 && Array.isArray(n4.components) ? Object.assign({}, e4, { uri: e4.uri, canvas: Object.assign({}, e4.canvas, { id: "string" == typeof t4 ? t4 : "", content: Object.assign({}, n4, { components: n4.components }) }) }) : void 0;
      })(t3);
      if (!g) return void ("string" == typeof t3.uri && r2(u({ uri: t3.uri, canvas: { id: "" } })));
      if (r2(c(g)), h && a(h.card) && !g.canvas.content && (g.canvas = Object.assign({}, g.canvas, h.card.canvas)), g.canvas.content) return void r2(d(g, g.canvas.content));
      const { session: m } = l();
      return e3.getMessengerCanvasWithContent(m, g.canvas.id, g.uri).then(((e4) => {
        r2(d(g, e4.content));
      })).catch(((e4) => {
        r2(u(g)), (0, s2.jP)(`There was a problem retrieving the live card content: ${e4}`);
      }));
    }]);
  }, 77078(e2, t2, n2) {
    "use strict";
    var s2 = n2(45496), i = n2(62238), r = n2(95319), o = n2(66274);
    const a = (e3, t3) => ({ type: o.dIf, cardUri: e3, componentId: t3 }), c = (e3) => ({ type: o.ZBz, card: (0, s2.kx)(e3) }), d = (e3, t3) => ({ type: o.kSy, cardUri: e3, componentId: t3 });
    n2.d(t2, ["sP", 0, (e3, t3, n3, s3) => (o2, u) => {
      const { session: l } = u();
      return o2(a(t3, n3)), e3.submitMessengerCardAction(l, t3, n3, s3).then(((t4) => {
        o2(c(t4)), o2((0, i._D)(e3, t4));
      })).catch((() => {
        o2(d(t3, n3)), o2((0, r.S)("MessengerCardSubmitError", { cardUri: t3, componentId: n3, inputValues: s3 }));
      }));
    }, "z8", 0, c]);
  }, 78996(e2, t2, n2) {
    "use strict";
    n2.d(t2, { QK: () => _, lU: () => v, gl: () => w, wv: () => f, Gn: () => I, iu: () => b, J: () => S, SQ: () => y });
    var s2 = n2(77078), i = n2(62238), r = n2(40770);
    var o = n2(71306), a = n2(94214), c = n2(49974), d = n2(95319), u = n2(13253), l = n2(51883), p = n2(66274), h = n2(26703);
    var g = n2(14120), m = n2(68762);
    function f(e3, t3) {
      return (n3, s3) => {
        const { intercomSheet: i2 } = t3.data || {}, a2 = s3(), c2 = (0, o.XS)(a2);
        if (i2) switch (i2.type) {
          case "sheet-loaded":
            n3(w());
            break;
          case r.m$:
            n3(S());
            break;
          case r.ho:
            n3(w());
            break;
          case "close":
            n3(_("sheet_api_close"));
            break;
          case r.ks:
            if (!i2.payload) return;
            n3(b(i2.payload.title));
            break;
          case r.zR:
            if (!c2) return;
            n3(S()), n3(y(e3, i2.payload));
        }
      };
    }
    function v(e3, t3, n3, s3, i2) {
      return (r2, o2) => {
        const { app: { isMessengerOpen: c2 }, session: d2 } = o2();
        return c2 || r2((0, a.kB)()), r2(/* @__PURE__ */ (function(e4, t4, n4) {
          return (s4) => {
            s4((0, l.VC)(`/${h.Zh.id}/sheet`)), s4({ type: p.pSK, url: e4, cardUri: t4, componentId: n4 });
          };
        })(s3, t3, n3)), r2(A()), r2((0, u.Y6)()), e3.fetchMessengerSheetData(d2, t3, n3, i2).then(((e4) => {
          r2(C(e4));
        })).catch((() => {
          r2(E());
        }));
      };
    }
    function y(e3, t3) {
      return (n3, r2) => {
        const a2 = r2(), { cardUri: c2 } = (0, o.XS)(a2), { session: u2 } = a2;
        return e3.submitSheet(u2, c2, t3).then(((t4) => {
          n3((0, s2.z8)(t4)), n3((0, i._D)(e3, t4));
        })).then((() => new Promise(((e4) => setTimeout(e4, 600))))).then((() => {
          n3(w()), n3(_("sheet_api_submit"));
        })).catch((() => {
          n3((0, d.S)("MessengerSheetSubmitError", { sheetValues: t3 }));
        }));
      };
    }
    function _(e3) {
      return (t3, n3) => {
        const s3 = n3(), i2 = (0, o.XS)(s3), { cardUri: r2 } = i2, a2 = s3.messengerCards[r2]?.card;
        if (a2) {
          const { url: t4 } = s3.messengerSheet, { user: n4 } = s3, i3 = (0, g.Vy)(s3), o2 = (0, g.oP)(s3), d2 = "sheet_api_submit" === e3 || "sheet_api_close" === e3 ? e3 : ((e4) => (0, m.sB)(e4) ? "conversation" : "home-screen")(o2), u2 = "messenger_app_id" in a2 ? a2.messenger_app_id : void 0;
          n4.id && void 0 !== u2 && i3 && (function(e4, t5, n5, s4, i4, r3) {
            c.Ay.buildAndAddMetric(e4, "closed", "messenger_sheet", "messenger", t5, { url: n5, messenger_card_uri: s4, messenger_app_id: i4, conversation_id: r3 });
          })({ id: n4.id }, d2, t4 || "", r2, u2, i3);
        }
        t3({ type: p.lpe }), t3((0, l.OE)());
      };
    }
    function b(e3) {
      return { type: p.wwZ, sheetTitle: e3 };
    }
    function S() {
      return { type: p.rzE };
    }
    function w() {
      return { type: p.ySz };
    }
    function I(e3 = false) {
      return { type: p.tXQ, isLoaded: e3 };
    }
    const A = () => ({ type: p.OXX }), C = (e3) => ({ type: p.Yjr, data: e3 }), E = () => ({ type: p.HVH });
  }, 52e3(e2, t2, n2) {
    "use strict";
    n2.d(t2, { fetchNewConversationContent: () => p });
    var s2 = n2(41609), i = n2(49994), r = n2(51669), o = n2(28824), a = n2(4605), c = n2(73637), d = n2(62238), u = n2(94214), l = n2(49974);
    const p = (0, s2.S4)("messenger/fetchNewConversationContent", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: p2, app: h } = n3;
      let g;
      try {
        g = await c.Ay.fetchNewConversationContent(p2);
      } catch (e4) {
        return t3.rejectWithValue(e4);
      }
      if (!g) return null;
      const m = () => (0, o.$M)(t3.getState(), g.composerSuggestions), { clientMatchPriority: f, serverContentPriority: v, higherPriorityCandidate: y } = m();
      if ((0, l.sq)("new_conversation_priority_guard", { flag_enabled: true, higher_priority_candidate: y, suppressed: y && Boolean(g.newConversationParts?.length || g.composerState), client_match_priority: f, server_content_priority: v }, y), g.newConversationParts?.length && !y) {
        const e4 = g.newConversationParts.flatMap(((e5) => e5.body)).filter(((e5) => "messengerCard" === e5.type));
        await Promise.all(e4.map(((e5) => s3((0, d._D)(c.Ay, e5, false))))), m().higherPriorityCandidate || s3((0, a.yQ)(g.newConversationParts));
      }
      return g.teamIntro && s3((0, a.Ri)(g.teamIntro)), g.specialNotice && s3((0, a.hv)(g.specialNotice)), g.composerSuggestions && s3((0, r.aN)(g.composerSuggestions)), s3((0, i.h)(g.botIntro)), s3((0, u.Ij)(g.accessToTeammateEnabled ?? h.accessToTeammateEnabled, h.selfServeSuggestionsMatch, h.activeAdmins, g.activeBot)), g.composerState && !m().higherPriorityCandidate && s3((0, a.N$)(g.composerState)), g;
    }));
  }, 50160(e2, t2, n2) {
    "use strict";
    n2.d(t2, { L2: () => a, Nr: () => c, c6: () => d, yc: () => u });
    var s2 = n2(73637), i = n2(66274), r = n2(33048), o = n2(84023);
    function a() {
      return (e3, t3) => {
        const n3 = t3();
        if (!(0, o.Xg)(n3)) return Promise.resolve();
        const { session: r2 } = n3;
        e3({ type: i.kO0 });
        const a2 = (0, o.aP)(n3);
        return s2.Ay.fetchNewsItemsInNewsfeed(r2, a2).then(((t4) => {
          e3((function(e4) {
            return { type: i.AVJ, newsItems: e4.newsItems, nextPage: e4.nextPage };
          })(t4));
        })).catch((() => {
          e3(l());
        }));
      };
    }
    function c(e3) {
      return (t3, n3) => {
        const { session: r2, user: o2 } = n3();
        return t3({ type: i.EbF }), s2.Ay.fetchNewsItemsInNewsfeed(r2, o2.newsfeedId, e3).then(((e4) => {
          t3((function(e5) {
            return { type: i.kiz, newsItems: e5.newsItems, nextPage: e5.nextPage };
          })(e4));
        })).catch((() => {
          t3(l());
        }));
      };
    }
    function d() {
      return (e3, t3) => {
        const { session: n3, user: o2 } = t3();
        return s2.Ay.notifyNewsfeedVisit(n3, o2.newsfeedId).then(((t4) => {
          if (t4.last_visit) {
            const s3 = (0, r.kU)(t4.last_visit);
            s3 && e3((n4 = s3, { type: i.UOA, newsfeedLastVisit: n4 }));
          }
          var n4;
        }));
      };
    }
    function u(e3) {
      return { type: i.kp3, newsfeedId: e3 };
    }
    function l() {
      return { type: i.ZoV };
    }
  }, 76658(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $8: () => r, NA: () => a, ab: () => o, mK: () => c });
    var s2 = n2(54788), i = n2(66274);
    function r(e3, t3) {
      return (n3, r2) => {
        const { session: a2 } = r2();
        return n3((function(e4, t4) {
          return { type: i.kx, session: e4, userSuppliedEmail: t4 };
        })(a2, t3)), e3.createOrUpdateUser(a2, null, t3, void 0, "apiUpdate").then(((i2) => {
          n3(o(i2, t3)), !("errors" in i2) && i2.unreadConversationIds?.length && n3((0, s2.lS)(e3, "updateUserSuppliedEmail"));
        }));
      };
    }
    function o(e3, t3) {
      return { type: i._bS, user: e3, userSuppliedEmail: t3 };
    }
    function a(e3, t3) {
      return (n3, s3) => {
        const { session: r2 } = s3();
        return r2 ? (n3({ type: i.x3s }), e3.updatePhoneNumber(r2, t3).then((() => {
          n3((function(e4) {
            return { type: i.fn8, phoneNumber: e4 };
          })(t3));
        })).catch(((e4) => {
          let t4;
          e4 && (t4 = JSON.parse(e4).message), n3((function(e5) {
            return { type: i.WEi, message: e5 };
          })(t4));
        }))) : Promise.resolve();
      };
    }
    function c() {
      return { type: i.Ag7 };
    }
  }, 71620(e2, t2, n2) {
    "use strict";
    n2.d(t2, { b: () => i });
    var s2 = n2(66274);
    function i(e3) {
      return { type: s2.uND, hide: e3 };
    }
  }, 47883(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $D: () => l, Zy: () => u });
    var s2 = n2(73637), i = n2(66274), r = n2(4605), o = n2(7110), a = n2(38285);
    function c(e3) {
      return { type: i.ycQ, planData: e3 };
    }
    function d(e3) {
      return { type: i.kYN, isLoading: e3 };
    }
    function u({ force: e3 = false, conversationId: t3 } = {}) {
      return async (n3, i2) => {
        const { session: r2, onboardingPlan: o2 } = i2();
        if (!(!r2 || !e3 && o2.hasFetched && o2.planData || o2.isLoading)) {
          n3(d(true));
          try {
            n3(c(await s2.Ay.getOnboardingPlan(r2, t3)));
          } finally {
            n3(d(false));
          }
        }
      };
    }
    function l({ conversationId: e3, taskId: t3, taskTitle: n3 }) {
      return async (i2, c2) => {
        const { session: d2, app: { userPartUxStyle: u2 } } = c2(), l2 = (0, a.l)(), p = /* @__PURE__ */ new Date(), h = (0, o.$B)(n3), g = { conversationId: e3, clientId: l2, createdAt: p, body: h, uxStyle: u2 };
        i2((0, r.Jn)(e3, g, false));
        try {
          const n4 = await s2.Ay.createComment(d2, e3, l2, h, p, void 0, void 0, { planStepId: t3 });
          i2((0, r.bR)(e3, n4, null, null, false, p));
        } catch (t4) {
          i2((0, r.qM)(e3, g, t4));
        }
      };
    }
  }, 51035(e2, t2, n2) {
    "use strict";
    var s2 = n2(17833);
    const i = "MESSENGER_LAST_OPEN_HEARTBEAT", r = "PENDING_ARTICLE_NAVIGATION", o = n2.n(s2)()("openOnBoot_url_change:debug");
    n2.d(t2, ["Br", 0, "OPEN_NEW_CONVERSATION_ON_BOOT", "CC", 0, r, "UE", 0, () => ({ type: i }), "ZN", 0, "OPEN_CHECKLIST_ON_BOOT", "e$", 0, (e3) => ({ type: r, articleId: e3 }), "sv", 0, o, "vn", 0, i, "yE", 0, "OPEN_CONVERSATION_ON_BOOT"]);
  }, 93982(e2, t2, n2) {
    "use strict";
    n2.d(t2, { hM: () => M, Zg: () => x, XX: () => U, WF: () => L });
    var s2 = n2(41609), i = n2(15452), r = n2(21498), o = n2(17833), a = n2.n(o), c = n2(94214), d = n2(12952), u = n2(13253), l = n2(54788), p = n2(49994), h = n2(51669), g = n2(4605), m = n2(14120), f = n2(68762), v = n2(73637), y = n2(95565), _ = n2(81839);
    const b = n2.p + "images/fin-thinking-branded.954c8b49bc0953ce2b2c.webp", S = n2.p + "images/fin-thinking-unbranded.f93aa81be03d8dfffe3f.webp";
    var w = n2(7290), I = n2(49974), A = n2(62238), C = n2(54248), E = n2(28824), T = n2(48213), k = n2(51035), O = n2(66274);
    const R = a()("intercom.actions.user");
    function M(e3) {
      return { type: O.zCq, clientsideRulesetConditions: e3 };
    }
    function x(e3) {
      const t3 = (0, m.oP)(e3);
      return t3 && "/loading" !== t3 ? t3 : "";
    }
    function N(e3) {
      return (0, f.sB)(e3.split(/[?#]/)[0]);
    }
    function P(e3) {
      const t3 = e3.router?.navigationQueue, n3 = t3?.[t3.length - 1]?.to;
      return "string" == typeof n3 && N(n3);
    }
    const L = (0, s2.S4)("messenger/open", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: i2, app: o2 } = n3, a2 = !!(0, y.t)(), f2 = x(n3), O2 = !f2, M2 = (0, C.Ae)(n3), L2 = !n3.router?.isInitialized, U2 = n3.openOnBoot, j = (0, T.Ad)(n3), D = (0, T.Yx)(n3), H = (0, T.e)(n3).opensDirectlyIntoConversation;
      let B;
      try {
        if (B = await v.Ay.sendMessengerOpen(i2, f2, a2, H, D), !B) throw new Error("Response is null");
      } catch (e4) {
        return R("Request to messenger open failed", e4), t3.rejectWithValue(e4);
      }
      if ((0, w.gX)(B)) return t3.rejectWithValue(B.errors);
      B.activeBot && B.activeBot.participant && ((0, _.Ff)(B.activeBot.participant.avatar.square128), B.activeBot.useCustomizedIdentity ? (0, _.Ff)(S) : (0, _.Ff)(b));
      const F = () => (0, E.$M)(t3.getState(), B.composerSuggestions).higherPriorityCandidate;
      if (B.newConversationParts?.length && !F()) {
        const e4 = B.newConversationParts.flatMap(((e5) => e5.body)).filter(((e5) => "messengerCard" === e5.type));
        await Promise.all(e4.map(((e5) => s3((0, A._D)(v.Ay, e5, false))))), F() || s3((0, g.yQ)(B.newConversationParts));
      }
      B.teamIntro && s3((0, g.Ri)(B.teamIntro)), B.specialNotice && s3((0, g.hv)(B.specialNotice)), B.composerSuggestions && s3((0, h.aN)(B.composerSuggestions)), s3((0, p.h)(B.botIntro)), s3((0, l.KO)(B.openInboundConversationIds)), s3((0, c.Ij)(B.accessToTeammateEnabled ?? o2.accessToTeammateEnabled, B.selfServeSuggestionsMatch ?? o2.selfServeSuggestionsMatch, B.activeAdmins ?? o2.activeAdmins, B.activeBot)), s3((0, d.Jq)(B.aiSuggestionsAvailable ?? false)), B.aiSuggestionGroups?.length && s3((0, d.NO)(B.aiSuggestionGroups)), B.composerState && !F() && s3((0, g.N$)(B.composerState));
      const $ = (0, c.ky)(B.privacyPolicyNotice);
      $ && s3($);
      (0, T.Ad)(t3.getState()).alwaysVisible && !t3.getState().app.isMessengerOpen && s3((0, c.qy)());
      const z = !(0, r.IS)() && U2.type, V = (0, m.oP)(t3.getState()), q = !V || "/loading" === V, W = V?.startsWith("/messages/conversation/new"), G = N(V ?? ""), K = "/home" === V;
      let J = false;
      M2 && q && !O2 && (0, I.oS)("messenger_open_stale_pathname_recovered");
      const Q = t3.getState().app.generatedPlanConversationId, X = D && (!!B.generatedPlanConversationId || !!Q), Z = !X && (M2 && (O2 || q) && !z || H && M2 && (W || K) || j.alwaysVisible && j.conversationOnly), Y = t3.getState(), ee = P(Y) || L2 && Y.router?.isInitialized && N(V), te = !!Y.router?.restoredPathname;
      if (!Z || ee || te || (B.recentOpenInboundConversation ? (s3((0, g.Fo)(v.Ay, B.recentOpenInboundConversation, false, Date.now())), s3((0, u.Y6)()), s3((0, c.kI)(B.recentOpenInboundConversation.id, true)), J = true) : j.alwaysVisible && j.conversationOnly ? (W || G || s3((0, c.p6)({ replaceCurrentView: true, visibility: w.cy.visible })), J = true) : H ? (W || s3((0, c.p6)({ replaceCurrentView: true, visibility: w.cy.shrinked })), s3((0, c.qy)()), J = true) : (s3((0, c.un)("", true)), J = true)), !J && !X) {
        const e4 = (0, m.oP)(t3.getState()), n4 = !e4 || "/loading" === e4, i3 = !U2?.type || U2?.type === k.yE || U2?.type === k.Br;
        n4 && M2 && i3 && !P(t3.getState()) && ((0, I.oS)("messenger_open_loading_fallback_navigation"), B.recentOpenInboundConversation ? s3((0, c.kI)(B.recentOpenInboundConversation.id, true)) : H || j.alwaysVisible || s3((0, c.un)("", true)));
      }
      return B;
    }), { condition: (e3, { getState: t3 }) => {
      const { app: n3 } = t3();
      return !n3.openRequestInFlightSince || Date.now() - n3.openRequestInFlightSince > 3e4;
    } }), U = (0, i.sf)(L);
  }, 54101(e2, t2, n2) {
    "use strict";
    n2.d(t2, { o: () => l, y: () => p });
    var s2 = n2(17833), i = n2.n(s2), r = n2(4605), o = n2(38285), a = n2(7110), c = n2(66274), d = n2(18399);
    const u = i()("intercom.actions.predictive-answers");
    function l(e3, t3, n3 = false) {
      return async (s3, i2) => {
        try {
          const c2 = void 0, u2 = i2(), { session: l2, newConversation: h, user: g, inboundSuggestions: m, app: { userPartUxStyle: f } } = u2, v = m?.serverSideSuggestions?.snapshotId, y = (0, o.l)(), _ = { clientId: y, body: (0, a.$B)(t3.text), createdAt: /* @__PURE__ */ new Date(), composerSuggestionItem: t3, uxStyle: f };
          s3(p(null)), s3((0, r.jW)(_, n3));
          const b = await e3.fireComposerSuggestion(l2, { conversationId: c2, suggestion: t3, clientId: y, botIntro: h ? h.botIntroId : null, articleUrl: h ? h.articleUrl : null, resolutionBotBehaviorVersionId: g ? g.resolutionBotBehaviorVersionId : null, snapshotId: v });
          s3((0, r.HN)(b, null, null, Date.now(), "predictive_answer")), s3((0, d.p)(b.id, true));
        } catch (e4) {
          s3((0, r.wj)(null, true, e4)), u(`Couldnt start conversation from suggestion due to e=${e4}`);
        }
      };
    }
    function p(e3) {
      return { type: c.Xhr, predictiveAnswersSuggestions: e3 };
    }
  }, 18399(e2, t2, n2) {
    "use strict";
    n2.d(t2, { p: () => u });
    var s2 = n2(66274), i = n2(51883), r = n2(14120), o = n2(45588), a = n2(26703), c = n2(68762);
    const d = (e3, { replaceCurrentView: t3 = false, fromArticleId: n3 = null, fromStandaloneArticle: s3 = false, fallbackToMessages: r2 = false, visibility: o2 = null } = {}) => (t3 ? i.HC : i.VC)("/messages/conversation/" + e3 + `?fromStandaloneArticle=${s3}` + (n3 ? `&fromArticleID=${n3}` : "") + (r2 ? "&backFallbackRoute=/messages" : "") + (o2 ? `&visibility=${o2}` : ""));
    function u(e3, t3 = false, n3 = null) {
      return (i2, u2) => {
        const l = u2(), p = (0, r.oP)(l), h = (0, o.B6)(`/${a.Ij.id}/conversation/:conversationId`, p);
        i2(((e4, t4 = false) => {
          const n4 = { type: s2.EmX, conversationId: e4 };
          return t4 && (n4.replaceCurrentView = t4), n4;
        })(e3, t3));
        const g = l.routerHistory?.history || [], m = g?.length || 0, f = g[m - 1];
        let v = false;
        (t3 ? m <= 1 || (0, c.bx)(f?.pathname) : 0 === m) && (v = true);
        const y = e3.toString() === h?.params?.conversationId, _ = l.router?.location?.search ? new URLSearchParams(l.router.location.search).get("visibility") : null;
        if (!y || y && n3 && n3 !== _) {
          const s3 = n3 || (l.router?.location?.search ? new URLSearchParams(l.router.location.search).get("visibility") : null);
          i2(d(e3, { replaceCurrentView: t3, fallbackToMessages: v, visibility: s3 }));
        }
      };
    }
    n2.d(t2, ["e", 0, d]);
  }, 5857(e2, t2, n2) {
    "use strict";
    var s2 = n2(66274);
    n2.d(t2, ["w", 0, (e3, t3, n3, i, r) => (o) => {
      o((function(e4, t4, n4, i2, r2) {
        return { type: s2.LvP, user: e4, hostname: t4, conversationId: n4, organizationId: i2, userVerificationEnabled: r2 };
      })(e3, t3, n3, i, r));
    }]);
  }, 96719(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $G: () => R, $N: () => x, Ay: () => M, Ep: () => S, FL: () => C, J7: () => U, Ny: () => _, TD: () => L, Tu: () => N, US: () => A, WO: () => T, kT: () => b, rt: () => O, tp: () => w, vl: () => E, wj: () => y, wv: () => I, xV: () => k });
    var s2 = n2(73637), i = n2(7217), r = n2(16581), o = n2(88291), a = n2(42754), c = n2(66274), d = n2(77234), u = n2(88333), l = n2(87133), p = n2(22979), h = n2(40127), g = n2(95565), m = n2(17777);
    const f = /Network request (failed|aborted)|about:\/\//;
    function v(e3, t3, n3) {
      const s3 = (0, r.St)(t3), a2 = t3 instanceof Error ? t3 : void 0;
      if (void 0 === s3) {
        const e4 = a2 ? a2.message : "string" == typeof t3 ? t3 : "";
        if (f.test(e4) || (0, o.N)(e4)) return;
      }
      (0, i.l2)(new Error(e3), Object.assign({}, n3, { rejectionStatus: s3, errorMessage: void 0 !== s3 ? "<http response body omitted>" : a2 ? a2.message : `non-Error rejection (${typeof t3})`, errorStack: void 0 === s3 ? a2?.stack : void 0 }));
    }
    function y(e3) {
      return { type: c.B6d, survey: e3 };
    }
    function _(e3, t3) {
      return { type: c.H8G, questionId: e3, response: t3 };
    }
    function b(e3, t3, n3) {
      return { type: c.uMq, surveyId: e3, stepId: t3, validationResult: n3 };
    }
    function S(e3) {
      return { type: c.a4z, questionId: e3 };
    }
    function w() {
      return { type: c.Edh };
    }
    function I() {
      return { type: c.b9J };
    }
    function A(e3) {
      return { type: c.gYX, questionId: e3 };
    }
    function C(e3) {
      return { type: c.gpI, surveyId: e3 };
    }
    function E(e3) {
      return { type: c.Fdo, surveyId: e3 };
    }
    function T(e3) {
      return { type: c.kKZ, surveyId: e3 };
    }
    function k() {
      return (e3, t3) => {
        const n3 = t3(), s3 = (0, a.E5)(n3), i2 = s3?.questions.find(((e4) => void 0 !== e4.validationError && null !== e4.validationError));
        e3(S(i2 ? i2.id : void 0));
      };
    }
    function O(e3, t3) {
      return (n3, i2) => {
        const r2 = i2(), o2 = (0, a.IS)(r2);
        if (n3((function(e4) {
          return { type: c.WXp, surveyId: e4 };
        })(e3)), o2?.completed) return;
        const { session: d2 } = r2, u2 = (0, g.H)();
        s2.Ay.dismissSurvey(d2, e3, t3, u2);
      };
    }
    function R(e3, t3, n3) {
      return async (i2, r2) => {
        const o2 = r2(), d2 = (0, a.VG)(o2), u2 = (0, g.H)();
        try {
          const r3 = await s2.Ay.submitSurvey(o2.session, e3, t3, n3, d2, u2);
          i2(T(e3));
          const { complete: a2, next_step: l2, survey_id: p2 } = r3;
          if (p2 !== e3) return;
          i2(a2 && !l2 ? { type: c.hyi } : (function(e4, t4, n4) {
            return { type: c.Wk3, surveyId: e4, surveyStep: t4, completed: n4 };
          })(e3, (0, s2.Hq)(l2), a2));
        } catch (t4) {
          i2(T(e3)), v("Survey submit failed", t4, { surveyId: e3, context: "submitSurvey" });
        }
      };
    }
    function M(e3, t3) {
      return async (n3, i2) => {
        (0, d.Sc)(`Will attempt to fetch survey ruleset with id ${e3}`);
        const { session: r2 } = i2(), o2 = (0, g.H)();
        try {
          const i3 = await s2.Ay.fetchSurvey({ session: r2, rulesetId: e3, triggerMethod: t3, isPreview: o2 });
          i3 && n3(y(i3));
        } catch (t4) {
          (0, d.Sc)(`Failed to fetch survey with ruleset id ${e3}:`, t4);
        }
      };
    }
    function x(e3, t3) {
      return async (n3, i2) => {
        (0, d.Sc)(`Will attempt to fetch survey progress with id ${e3}`);
        const { session: r2 } = i2();
        try {
          const i3 = await s2.Ay.fetchActiveSurveyProgress({ session: r2, entityId: e3, entityType: t3 });
          i3 && n3(y(i3));
        } catch (t4) {
          (0, d.Sc)(`Failed to fetch survey progress with entity id ${e3}:`, t4);
        }
      };
    }
    function N(e3) {
      return async (t3, n3) => {
        (0, d.Sc)(`Will attempt to fetch survey with survey_id ${e3} for preview`);
        const { session: r2 } = n3(), o2 = { surveyId: e3, context: "startSurveyPreview" };
        try {
          const n4 = await s2.Ay.fetchSurveyForPreview({ session: r2, surveyId: e3 });
          n4 ? t3(y(n4)) : (0, i.l2)(new Error("Survey preview fetch resolved without a survey"), o2);
        } catch (e4) {
          v("Survey preview fetch failed", e4, o2);
        }
      };
    }
    function P(e3, t3) {
      return async (n3, i2) => {
        const { session: r2 } = i2(), { questionId: o2, questionResponse: a2 } = t3;
        try {
          const t4 = await s2.Ay.fetchSurveyFromSnippet({ session: r2, surveyId: e3 });
          if (!t4) return;
          const i3 = t4.steps.filter(((e4) => e4.id === t4.activeStepId))[0].questions.filter(((e4) => e4.id === o2))[0], c2 = () => {
            const e4 = "string" == typeof a2 ? parseFloat(a2) : void 0, t5 = "string" == typeof a2 && i3.data.options?.includes(a2), n4 = void 0 !== e4 && !isNaN(e4) && (i3.data.scaleStart <= e4 && e4 <= i3.data.scaleEnd);
            return i3.questionType === u.mB.multiSelect ? t5 : n4;
          };
          if (!i3 || !a2 || !c2()) return (0, d.Sc)("Could not find matching question, question response was not provided or question options do not match with response - returning regular survey"), void n3(y(t4));
          const l2 = (function(e4, t5, n4) {
            const s3 = e4.steps[0].questions.find(((e5) => e5.id === t5)), i4 = e4.steps[0].questions.findIndex(((e5) => e5.id === t5));
            if (s3) return (0, d.Sc)(`Will update question response for survey with id ${e4.id}`), e4.steps[0].questions[i4] = Object.assign({}, s3, { response: s3.questionType === u.mB.multiSelect ? [n4] : n4 }), e4;
            (0, d.Sc)("Could not find matching question");
          })(t4, o2, a2);
          t4?.format === u.zR.banner && l2 && ((0, d.Sc)(`Will attempt to record answer ${a2} and fetch next step`), n3(/* @__PURE__ */ (function(e4, t5, n4) {
            return async (i4, r3) => {
              const { session: o3 } = r3(), a3 = (0, g.H)();
              (0, d.Sc)(`Will attempt to fetch survey ruleset with id ${e4.id}`), i4(E(e4.id));
              try {
                const { complete: r4, next_step: c3 } = await s2.Ay.submitSurvey(o3, e4.id, e4.surveyProgressId, e4.steps[0].id, [{ question_id: t5, response: n4 }], a3), u2 = Object.assign({}, e4, { steps: [...e4.steps || [], (0, s2.Hq)(c3)], activeStepId: c3.id, completed: r4 });
                (0, d.Sc)(`Survey with id ${e4.id} has been updated with next step`), i4(y(u2));
              } catch (t6) {
                (0, d.Sc)(`Failed to record answer and fetch next step for survey ${e4.id}:`, t6);
              }
            };
          })(l2, o2, a2))), t4?.format === u.zR.post && l2 && ((0, d.Sc)(`Will mark selected answer ${a2}`), n3(y(l2)));
        } catch (t4) {
          (0, d.Sc)(`Failed to fetch survey from snippet with id ${e3}:`, t4);
        }
      };
    }
    function L() {
      return (e3) => {
        (0, d.Sc)("Checking for survey in URL");
        let t3 = (0, m.a)(window?.parent?.location, "intercom_survey_id");
        if (t3 || (t3 = p.L.get("survey_pending_trigger") ?? void 0), t3) {
          const n3 = "survey_triggered_from_url", s3 = p.s.get(n3);
          let i2 = s3 ? JSON.parse(s3) : [];
          i2 = i2 || [];
          i2.indexOf(t3) > -1 ? (0, d.Sc)(`Survey ruleset id ${t3} has already been triggered in the current tab`) : ((0, d.Sc)(`Survey ruleset id ${t3} attached in the url`), e3(M(t3, h.e.shareable_url)), i2.push(t3), p.s.set(n3, JSON.stringify(i2))), p.L.remove("survey_pending_trigger");
        } else (0, d.Sc)("No attached survey found in the URL");
      };
    }
    function U() {
      return (e3) => {
        (0, d.Sc)("Checking for email survey in URL");
        const t3 = (0, m.a)(window?.parent?.location, "intercom_email_survey_id"), n3 = (0, l.CH)(window?.parent?.location).intercom_email_survey_question_response, s3 = (0, l.CH)(window?.parent?.location).intercom_email_survey_question_id;
        if (t3) {
          const i2 = "survey_triggered_from_email", r2 = p.s.get(i2);
          let o2 = r2 ? JSON.parse(r2) : [];
          o2 = o2 || [];
          o2.indexOf(t3) > -1 ? (0, d.Sc)(`Survey ruleset id ${t3} has already been triggered in the current tab`) : ((0, d.Sc)(`Survey ruleset id ${t3} attached in the url`), e3(P(t3, { surveyId: t3, questionResponse: n3, questionId: s3 })), o2.push(t3), p.s.set(i2, JSON.stringify(o2)));
        } else (0, d.Sc)("No attached survey found in the URL");
      };
    }
  }, 21129(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Z2: () => r, Zw: () => a, on: () => o });
    var s2 = n2(66274), i = n2(63798);
    function r(e3, t3, n3, i2) {
      return async (r2, o2) => {
        const { session: a2 } = o2();
        r2((function(e4) {
          return { type: s2.ATE, ticketTypeId: e4 };
        })(t3));
        try {
          const o3 = await e3.createTicket(a2, { ticketTypeId: t3, conversationId: i2, attributes: n3 });
          return r2((function(e4) {
            return { type: s2.m7r, ticketTypeId: e4 };
          })(t3)), o3;
        } catch (e4) {
          return r2((function(e5) {
            return { type: s2.hrJ, ticketTypeId: e5 };
          })(t3)), null;
        }
      };
    }
    function o(e3) {
      return async (t3, n3) => {
        const { session: s3 } = n3();
        try {
          const n4 = await e3.getTicketTypes(s3);
          return t3((0, i.r)(n4)), n4;
        } catch (e4) {
          return null;
        }
      };
    }
    function a(e3, t3, n3 = [], s3) {
      return async (i2, r2) => {
        const { session: o2 } = r2();
        try {
          const r3 = await e3.getTicketForm(o2, t3, n3, s3);
          return i2(c(r3)), r3;
        } catch (e4) {
          return null;
        }
      };
    }
    const c = (e3) => ({ type: s2.Q4x, ticketForm: e3 });
    n2.d(t2, ["U3", 0, (e3) => ({ type: s2.n2_, id: e3 }), "V0", 0, (e3) => ({ type: s2.m5t, conversationsPortalUrl: e3 }), "Vf", 0, (e3, t3) => ({ type: s2._4J, tickets: e3, nextPage: t3 }), "Xy", 0, (e3) => ({ type: s2.clu, id: e3 }), "YK", 0, (e3) => ({ type: s2.$XJ, ticketsPortalUrl: e3 }), "is", 0, (e3) => ({ type: s2.oO8, ticketForm: { ticketTypeId: e3 } }), "uG", 0, (e3) => ({ type: s2.SvA, ticket: e3 })]);
  }, 22906(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $H: () => a, VL: () => o, Ze: () => u, dH: () => r, ie: () => c, n9: () => l, sc: () => d });
    var s2 = n2(66274), i = n2(73637);
    function r({ session: e3, customAttributes: t3 }) {
      return async (n3) => {
        try {
          const s3 = await i.Ay.fetchTooltips({ session: e3, customAttributes: t3 });
          n3(a(i.Ay.buildTooltipGroups(s3?.tooltip_groups)));
        } catch (e4) {
          return;
        }
      };
    }
    function o(e3, t3) {
      return async (n3, r2) => {
        const { session: o2 } = r2();
        try {
          await i.Ay.markTooltipViewed(o2, e3, t3), n3((function(e4) {
            return { type: s2.pU5, tooltipId: e4 };
          })(e3));
        } catch (e4) {
          return;
        }
      };
    }
    function a(e3) {
      return { type: s2.Pat, tooltipGroups: e3 };
    }
    function c(e3) {
      return { type: s2.NKX, tooltipId: e3 };
    }
    function d(e3) {
      return { type: s2.l5n, matches: e3 };
    }
    function u(e3) {
      return { type: s2.U9i, tooltipGroup: e3 };
    }
    function l() {
      return { type: s2.nv };
    }
  }, 42697(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Dg: () => x, Z4: () => O, kx: () => T, m7: () => R, G8: () => S, C5: () => k, os: () => L, u7: () => w, J_: () => I, fS: () => P, rK: () => U, Tc: () => N });
    var s2 = n2(99439), i = n2(94214), r = n2(14471), o = n2(66838), a = n2(87133), c = n2(49974), d = n2(84382), u = n2(73637), l = n2(61367);
    class CheckIfTourReadyToProgress {
      constructor(e3, t3) {
        this.whenReady = void 0, this.state = void 0, this.activeStep = void 0, this.nextStep = void 0, this.state = e3, this.whenReady = t3, this.activeStep = (0, s2.QO)(e3), this.nextStep = (0, s2.sX)(e3), this._check();
      }
      _check() {
        return this.activeStep && "click" === this.activeStep.progressionBehavior ? ((0, d.k7)("Click to progress behavior detected."), this._evaluateProgressionByClick()) : this.whenReady();
      }
      _evaluateProgressionByClick() {
        if (!this.activeStep || !this.nextStep) return this.whenReady();
        let e3 = 0, t3 = 0;
        this._pageNeedsRedirection() ? ((0, d.k7)("Step url for the next step is different so the tour will wait 2s for the page to reload"), e3 = 2e3) : (0, d.k7)("No page redirection detected."), this._nextStepIsPointer() && ((0, d.k7)("The page is going to wait upto 5s for the next step's selector to become visible in page"), t3 = 5e3), new d.tT(this.nextStep.selector, t3, e3, this.whenReady);
      }
      _pageNeedsRedirection() {
        return !(!this.activeStep || !this.nextStep) && this.activeStep.url !== this.nextStep.url;
      }
      _nextStepIsPointer() {
        return !!this.nextStep?.selector;
      }
    }
    var p = n2(22979), h = n2(35206), g = n2(66274), m = n2(66799), f = n2(17777), v = n2(66854), y = n2(35612);
    function _(e3) {
      return !!(e3.id && e3.activeStepId && e3.title && e3.url && Array.isArray(e3.steps));
    }
    function b(e3) {
      return (0, s2.vn)(e3) || (0, s2.O7)(e3) || (0, s2.EP)(e3);
    }
    function S() {
      return async (e3, t3) => {
        const n3 = t3(), { session: i2 } = t3(), r2 = (0, s2.GQ)(n3);
        if (!r2) return void (0, d.k7)("No active tour found, cannot progress");
        const { id: o2, progressId: a2 } = r2, c2 = (0, s2.sX)(n3);
        if (c2) {
          if ((0, d.k7)(`Tour with id ${o2} is attempting to progress to step ${c2}`), !b(n3)) {
            e3({ type: g.xu2 });
            try {
              await u.Ay.progressTour(i2, o2, c2.id, a2);
            } catch (t4) {
              e3({ type: g.$SZ }), (0, d.k7)(`Could not update tour due to e=${t4}`);
            }
          }
          (0, s2.O7)(n3) && p.s.set("tour_progress_preview", c2.id), new CheckIfTourReadyToProgress(n3, (() => {
            e3((function(e4, t4) {
              return { type: g.PVg, activeStepId: e4, progressId: t4 };
            })(c2.id, a2)), e3({ type: g.A0e });
          }));
        } else window.parent && window.parent.postMessage("exit_tour_preview", "*"), (function(e4) {
          A("intercom:tourComplete", { tourId: e4 });
        })(o2), e3((function(e4) {
          return { type: g.h0t, progressId: e4 };
        })(a2)), e3((0, m.ow)());
      };
    }
    function w() {
      return async (e3, t3) => {
        const n3 = t3(), i2 = (0, s2.GQ)(n3), { session: r2 } = t3(), o2 = window.parent;
        if ((0, s2.O7)(n3)) p.s.remove("tour_progress_preview"), i2?.url && o2.__intercomAssignLocation?.(i2.url);
        else {
          e3({ type: g.P8i });
          try {
            (0, d.CZ)(Number(i2?.id));
            const e4 = await u.Ay.resetTour(r2, i2?.id);
            e4.progress_start_url ? (o2.__intercomAssignLocation?.(e4.progress_start_url), -1 !== e4.progress_start_url.indexOf("#") && setTimeout((() => {
              o2.__intercomReloadLocation?.();
            }), 1e3)) : (0, d.k7)("Could not redirect Tour due to in valid progress URL");
          } catch (e4) {
            (0, d.k7)(`Could not reset tour due to exception - ${e4}`);
          }
        }
      };
    }
    function I() {
      return async (e3, t3) => {
        const n3 = t3(), { session: i2 } = t3(), o2 = (0, s2.GQ)(n3);
        if (!o2) return void (0, d.k7)("No active tour found, cannot snooze");
        const { id: a2, progressId: c2 } = o2;
        if ((0, s2.O7)(n3)) e3(j(""));
        else {
          e3({ type: "SNOOZE_TOUR" });
          try {
            const e4 = r.w.TOUR;
            u.Ay.snoozeContentObjectInstance(i2, e4, a2, c2);
          } catch (e4) {
            (0, d.k7)(`Could not snooze tour due to exception - ${e4}`);
          }
        }
      };
    }
    function A(e3, t3) {
      if (!(0, l.j)()) return;
      const n3 = new CustomEvent(e3, { detail: t3 });
      window.parent.document.dispatchEvent(n3);
    }
    function C(e3) {
      A("intercom:tourError", { tourId: e3 });
    }
    async function E(e3, t3, n3, s3, i2) {
      try {
        return await e3();
      } catch (e4) {
        return (function(e5) {
          const t4 = e5 instanceof Error ? e5.message : void 0, n4 = String(t4 ?? e5).toLowerCase();
          return -1 !== n4.indexOf("already inactive") || -1 !== n4.indexOf("already stopped") || -1 !== n4.indexOf("already completed");
        })(e4) ? ((0, d.k7)(`Tour ${t3} ${s3}`), void i2?.()) : void (0, d.k7)(`Could not ${n3} tour due to e=${e4}`);
      }
    }
    function T() {
      return async (e3, t3) => {
        const n3 = t3(), i2 = (0, s2.GQ)(n3);
        if (!i2) return void (0, d.k7)("No active tour found, cannot complete");
        const { id: r2, progressId: o2 } = i2, { session: a2 } = t3();
        (0, d.k7)(`Tour with id ${r2} marked as complete`), b(n3) || (e3({ type: g.dsE }), await E((() => u.Ay.completeTour(a2, r2, o2)), r2, "complete", "already inactive/completed - treating as success"));
      };
    }
    function k() {
      return async (e3, t3) => {
        const n3 = t3(), i2 = (0, s2.GQ)(n3);
        if (!i2) return void (0, d.k7)("No active tour found, cannot record failure");
        const { id: r2, progressId: o2 } = i2, a2 = (0, s2.QO)(n3);
        b(n3) || (C(r2), await E((() => u.Ay.recordTourFailure(n3.session, r2, a2?.id, a2?.selector, (0, y.Tu)() ? (0, y.MU)(window?.parent?.location?.href) : window?.parent?.location?.pathname, o2)), r2, "record failure for", "already inactive/stopped - skipping failure recording"));
      };
    }
    function O() {
      return (e3) => {
        if ((0, h.rr)()) return;
        const t3 = (0, v.$)(), n3 = t3?.location;
        let s3;
        try {
          const e4 = (0, a.XA)(t3);
          if (e4) {
            if (s3 = (0, a.CH)(e4).product_tour_id, !s3) {
              const t4 = e4.match(/product_tour_id=(\d+)/);
              t4 && (s3 = t4[1]);
            }
            s3 && !s3.match(/^\d+$/) && (s3 = void 0);
          }
        } catch (e4) {
          (0, d.k7)("Performance API unavailable, falling back to live URL");
        }
        if (s3 || (s3 = n3 ? (0, f.a)(n3, "product_tour_id") : void 0), (0, d.k7)("Checking if URL has tour attached"), s3) {
          const t4 = "tour_triggered_from_url", n4 = p.s.get(t4);
          let i2 = n4 ? JSON.parse(n4) : [];
          i2 = i2 || [];
          i2.indexOf(s3) > -1 ? (0, d.k7)(`Tour with id ${s3} has already been triggered`) : ((0, d.k7)(`Tour id ${s3} attached in the url`), e3(R(s3)), i2.push(s3), p.s.set(t4, JSON.stringify(i2)));
        } else (0, d.k7)("No attached tour found in the URL");
      };
    }
    function R(e3) {
      return async (t3, n3) => {
        if ((0, h.rr)()) return void (0, d.k7)(`Mobile web browser detected. Will not start tour with id ${e3}`);
        const i2 = (0, s2.GQ)(n3()), { session: r2 } = n3();
        if (i2) (0, d.k7)(`Active tour with id ${i2.id} already found so tour id ${e3} won't be fetched`);
        else {
          (0, d.k7)(`Will attempt to fetch tour with id ${e3}`);
          try {
            const n4 = await u.Ay.fetchTour({ session: r2, tourId: e3 });
            _(n4) && t3(N(n4));
          } catch (t4) {
            e3 && C(e3), (0, d.k7)(`Could not fetch or start tour due to e=${t4}`);
          }
        }
      };
    }
    function M(e3, t3) {
      return { type: g._jr, tour: e3, isPreviewingTour: t3 };
    }
    function x(e3) {
      return { type: g.XBk, muted: e3 };
    }
    function N(e3) {
      return (t3, n3) => {
        if ((0, o.I)(e3)) return;
        const { user: r2 } = n3(), a2 = (0, s2.GQ)(n3());
        if (!(0, o.I)(a2)) return (0, d.k7)("There is already an active tour", a2), void (0, d.k7)("The tour won't attempt to start", e3);
        const u2 = (function(e4) {
          if (!e4.steps) return;
          const { activeStepId: t4, steps: n4 } = e4, s3 = n4.findIndex(((e5) => parseInt(e5.id, 10) === parseInt(t4, 10))), i2 = n4.slice(s3).find(((e5) => null != e5.selector));
          return i2 ? i2.selector : void 0;
        })(e3);
        if (u2) {
          (0, d.k7)("Checking if selector of the first active pointer step is visible on the page", e3);
          const s3 = n3().app?.features?.delayTourRender;
          new d.tT(u2, s3 ? 5e3 : 0, 0, ((n4) => {
            n4 ? ((0, d.k7)("Node is visible. Tour is attempting to start", e3), t3(M(e3, false)), t3((0, i.Mu)()), (0, c.Jr)(r2, "received", "tour", "messenger", null, { tour_id: e3.id })) : ((0, d.k7)("Node is not visible. Tour will not start", e3), (function(e4, t4) {
              (0, l.j)() && ((0, c.oS)("tour_failed_css_evaluation", { tour_id: e4 }), (0, c.uo)(`tour_failed_css_evaluation tour_id=${e4}`)), (0, c.Jr)(t4, "received_but_failed_css_evaluation", "tour", "messenger", null, { tour_id: e4 });
            })(e3.id, r2), C(e3.id));
          }), Boolean(s3));
        } else (0, d.k7)("Tour is attempting to start", e3), t3(M(e3, false)), t3((0, i.Mu)()), (0, c.Jr)(r2, "received", "tour", "messenger", null, { tour_id: e3.id });
      };
    }
    function P(e3) {
      return (t3) => {
        t3(M(e3, true)), t3((0, i.Mu)());
      };
    }
    function L(e3) {
      return async (t3, n3) => {
        const { session: s3 } = n3();
        try {
          const n4 = await u.Ay.fetchTour({ session: s3, tourId: e3 });
          if (!_(n4)) return void (0, d.k7)(`Could not fetch tour with id ${e3}`);
          const r2 = n4, o2 = window.parent, c2 = (0, a.vx)(r2.url), l2 = Object.assign({}, c2, { port: c2.port && parseInt(c2.port, 10) || 0 }), p2 = window?.parent?.location, h2 = p2 ? { protocol: p2.protocol, host: p2.host, port: p2.port && parseInt(p2.port, 10) || 0, pathname: p2.pathname, hash: p2.hash, search: p2.search, hostname: p2.hostname, origin: p2.origin } : l2;
          if (r2.url && !(0, d.L2)(l2, h2)) {
            const t4 = (function(e4, t5) {
              if (!e4) return e4;
              try {
                const n5 = new URL(e4);
                return n5.searchParams.set("product_tour_id", String(t5)), n5.toString();
              } catch {
                const n5 = -1 !== e4.indexOf("?") ? "&" : "?";
                return `${e4}${n5}product_tour_id=${t5}`;
              }
            })(r2.url, e3);
            o2.__intercomAssignLocation?.(t4);
          } else t3(M(r2, false)), t3((0, i.Mu)());
        } catch (t4) {
          C(e3), (0, d.k7)(`Could not fetch or start tour due to e=${t4}`);
        }
      };
    }
    function U() {
      return async (e3, t3) => {
        const n3 = t3();
        if (b(n3)) e3(j(""));
        else {
          const { session: i2 } = t3(), r2 = (0, s2.GQ)(n3);
          if (!r2) return void (0, d.k7)("No active tour found, cannot stop");
          const { id: o2, progressId: a2 } = r2;
          e3(j(a2)), await E((() => u.Ay.stopTour(i2, o2, a2)), o2, "stop", "already inactive/stopped - treating as success");
        }
        e3((0, m.ow)());
      };
    }
    function j(e3) {
      return { type: g.OCd, progressId: e3 };
    }
  }, 23712(e2, t2, n2) {
    "use strict";
    n2.d(t2, { cr: () => O, E$: () => M, Fb: () => L, k6: () => x, hg: () => N, FD: () => P, dv: () => U });
    var s2 = n2(5792), i = n2(94214), r = n2(18399), o = n2(4605), a = n2(14120);
    function c(e3, t3) {
      return async (n3, s3) => {
        if (!(0, a.KS)(s3())) return await n3((0, o.QL)(e3, t3.id, { requestOrigin: "Messenger triggers post actions" })), n3((0, r.p)(t3.id, true));
      };
    }
    var d = n2(38285);
    const u = {};
    var l = n2(4117), p = n2(17833), h = n2.n(p), g = n2(66274), m = n2(13253), f = n2(73637), v = n2(49994);
    var y = n2(32350), _ = n2(66854), b = n2(4018), S = n2(43141), w = n2(93982), I = n2(95565), A = n2(48213);
    const C = h()("intercom.actions.triggers"), E = { "open-messenger-loading-view": i.dk }, T = { "show-conversation": c }, k = {};
    function O(e3) {
      return { type: g.dJq, trigger: e3 };
    }
    function R() {
      return { type: g.kn4 };
    }
    function M(e3, t3) {
      return (n3) => {
        n3(O(e3)), (function(e4, t4, n4) {
          try {
            const { selector: s3, event: i2, id: r2 } = e4, o2 = (0, y.fo)((0, _.$)()?.document, s3), a2 = (0, l.s)((() => (function(e5, t5, n5) {
              C(`Handling event (triggerId=${e5})`), t5(N(e5, n5));
            })(r2, t4, n4)), 3e3, { leading: true, trailing: false }), c2 = () => {
              C(`${i2} event fired from ${s3} (triggerId=${r2})`), a2();
            };
            o2?.addEventListener(i2, c2), k[r2] = { targetElement: o2 ?? null, boundHandler: c2 }, C(`Attached ${i2} event handler to ${s3}`);
          } catch (e5) {
            C(`Couldnt attach the messenger trigger to the DOM due to e=${e5}`);
          }
        })(e3, n3, t3);
      };
    }
    function x(e3) {
      return (t3, n3) => {
        !(function(e4, t4) {
          try {
            const { selector: n4, event: i2 } = (0, s2.Zg)(e4)(t4), { targetElement: r2, boundHandler: o2 } = k[e4];
            r2?.removeEventListener(i2, o2), C(`Detached ${i2} event handler from ${n4}`);
          } catch (e5) {
            C(`Couldn't detach the messenger trigger to the DOM due to e=${e5}`);
          } finally {
            delete k[e4];
          }
        })(e3, n3()), t3((function(e4) {
          return { type: g.gUy, triggerId: e4 };
        })(e3));
      };
    }
    function N(e3, t3, n3) {
      return async (i2, r2) => {
        const a2 = (0, s2.Zg)(e3);
        try {
          a2(r2());
        } catch (t4) {
          return void C(`Rejected trigger=${e3} as it's no longer present in the store`);
        }
        try {
          await (async function(e4) {
            return new Promise(((t4) => {
              if (u[e4]) throw new Error(`Multiple events of type=${e4} fired`);
              u[e4] = true, setTimeout((async () => {
                u[e4] = false, t4();
              }), 0);
            }));
          })("messenger-trigger-fire");
        } catch (t4) {
          return void C(`Rejected trigger=${e3} as multiple triggers were fired in same tick`);
        }
        try {
          const s3 = r2(), { session: c2, app: { userPartUxStyle: u2 } } = s3, l2 = a2(s3), p2 = (0, d.l)(), h2 = { clientId: p2, createdAt: /* @__PURE__ */ new Date(), uxStyle: u2 };
          i2((function(e4) {
            return { type: g.hFk, triggerId: e4 };
          })(e3)), i2(/* @__PURE__ */ (function(e4) {
            return (t4) => {
              const n4 = E[e4.preAction];
              if ("function" == typeof n4) return t4(n4());
              throw `Invalid PRE ACTION type for trigger=${e4.id}`;
            };
          })(l2)), i2((0, o.jW)(h2, false));
          const m2 = await t3.fireTrigger(c2, { triggerId: String(e3), clientAssignedUUID: p2, finSkillId: l2.finSkillId });
          if (i2(/* @__PURE__ */ (function(e4, t4) {
            return (n4) => {
              const { action: s4, data: i3 } = t4, r3 = T[s4];
              if (r3) return n4(r3(e4, i3));
              throw `Invalid POST ACTION type for trigger_action=${s4}`;
            };
          })(t3, m2)), n3) {
            const e4 = m2.data.id, s4 = { body: [{ type: "paragraph", text: n3 }], clientId: (0, d.l)(), createdAt: /* @__PURE__ */ new Date() };
            !(function(e5, t4, n4) {
              const s5 = 300;
              let i3 = 0;
              const r3 = () => {
                if (i3 >= s5) return void C(`Conversation ${t4} never became ready after ${s5} retries, giving up`);
                const o2 = e5(), a3 = o2.conversations?.byId?.[t4];
                a3 && !a3.isFetching && void 0 !== a3.composerState?.version && parseInt(a3.composerState.version, 10) >= 0 ? n4() : (i3++, setTimeout(r3, 50));
              };
              setTimeout(r3, 100);
            })(r2, e4, (() => {
              i2((0, o.yk)(t3, e4, s4));
            }));
          }
          return i2(R()), { success: true };
        } catch (e4) {
          if (r2().app.features?.openConversationOnRefusedTrigger && (0, b.P8)(e4)) {
            const e5 = await (async function(e6) {
              const { openInboundConversationIds: t4 } = await (0, S.IK)(e6.session, (0, w.Zg)(e6), (0, I.t)(), (0, A.e)(e6).opensDirectlyIntoConversation, (0, A.Yx)(e6));
              return t4[0];
            })(r2()).catch(((e6) => {
              C(`Couldnt read the open conversation e=${e6}`);
            }));
            if (e5) return i2(R()), await i2(c(t3, { id: e5 })), { success: false };
          }
          return i2({ type: g.rlk }), i2((0, o.wj)(null, true, e4)), C(`Couldnt fire messenger trigger due to e=${e4}`), { success: false };
        }
      };
    }
    function P(e3, t3) {
      return async (n3, s3) => {
        const i2 = s3(), { session: r2 } = i2, a2 = await e3.outboundPreview(r2, t3), c2 = (0, f.ys)(a2.data);
        n3((0, o.Fo)(e3, c2, false, Date.now())), n3((0, m.G4)(c2.id, c2.parts[0]?.id));
      };
    }
    function L(e3, t3) {
      return async (n3, s3) => {
        const r2 = s3(), { session: o2 } = r2;
        n3((function({ workflowInstanceId: e4, resolutionBotBehaviorVersionId: t4, botIntro: n4 }) {
          return { type: g.Tc0, workflowInstanceId: e4, resolutionBotBehaviorVersionId: t4, botIntro: n4 };
        })(await e3.workflowPreview(o2, t3))), n3((0, i.un)()), n3(((e4, t4) => {
          const n4 = ((e5) => e5.workflowPreview)(t4());
          n4 && (e4((function({ workflowInstanceId: e5, resolutionBotBehaviorVersionId: t5 }) {
            return { type: g.HTP, workflowInstanceId: e5, resolutionBotBehaviorVersionId: t5 };
          })(n4)), e4((0, v.L)(n4.botIntro)));
        }));
      };
    }
    function U(e3) {
      return (t3, n3) => {
        try {
          const i2 = n3();
          t3(N((0, s2.qW)(i2).id, e3));
        } catch (e4) {
          C("Couldnt retry firing messenger trigger");
        }
      };
    }
  }, 71424(e2, t2, n2) {
    "use strict";
    n2.d(t2, { pJ: () => d, sX: () => c });
    var s2 = n2(14120), i = n2(4605), r = n2(54788), o = n2(68762), a = n2(66274);
    function c(e3) {
      return (t3, n3) => {
        const c2 = n3(), d2 = (0, s2.oP)(c2), u = (0, o.Om)(d2);
        u && t3((0, i.QL)(e3, u, { isUpdating: true, requestOrigin: "Get Unread Conversations" })), t3({ type: a.Aa9 });
        const { session: l } = c2;
        return e3.getUnreadConversations(l).then(((n4) => {
          !(function(e4, t4, n5) {
            n5((function(e5) {
              return { type: a.awp, unreadConversations: e5 };
            })(e4));
            const { unreadConversationIds: s3 } = e4;
            s3.length > 0 && n5((0, r.lS)(t4, "handleUnreadConversations"));
          })(n4, e3, t3);
        })).catch((() => {
        }));
      };
    }
    function d(e3, t3) {
      const n3 = (0, s2.Vy)(e3);
      return n3 && -1 !== t3.indexOf(n3);
    }
  }, 17783(e2, t2, n2) {
    "use strict";
    n2.d(t2, { K1: () => X, lh: () => ne, oi: () => V, Ay: () => ce, lx: () => J, $z: () => oe, t9: () => Q, re: () => z, Th: () => Y, s0: () => Z, Nj: () => te, FQ: () => ee });
    var s2 = n2(29941), i = n2(66838), r = n2(94214), o = n2(72683), a = n2(96719), c = n2(22906), d = n2(54788), u = n2(4605), l = n2(21190), p = n2(71424), h = n2(84382), g = n2(26947), m = n2(49974), f = n2(87133), v = n2(42697), y = n2(66854), _ = n2(38285), b = n2(35206), S = n2(10081);
    const w = "https://www.intercom.com/help/en/collections/12295815-messenger-security", I = { IDENTITY_VERIFICATION_READY_WARNING: `Intercom Messenger warning: Identity Verification is set up correctly but not enabled. For details on how to enable it, see ${w}`, IDENTITY_VERIFICATION_FAILURE_WITH_USER_ID_WARNING: `Intercom Messenger warning: Your Identity Verification user_hash is invalid. Check that you are generating the user_hash with your user's user_id and your app's secret key. For more details, see ${w}`, IDENTITY_VERIFICATION_FAILURE_WITH_EMAIL_WARNING: `Intercom Messenger warning: Your Identity Verification user_hash is invalid. Check that you are generating the user_hash with your user's email and your app's secret key. For more details, see ${w}` };
    var A = n2(80496), C = n2(35612), E = n2(66799), T = n2(7217);
    const k = /^[A-Za-z0-9_-]+--[a-f0-9]{40,128}$/;
    function O(e3) {
      const t3 = e3 ? (0, f.CH)(e3).intercom_session_recording : void 0;
      return t3 && k.test(t3) ? t3 : void 0;
    }
    let R = false;
    function M(e3, t3, s3) {
      if (R) return;
      R = true;
      const i2 = O((function(e4) {
        try {
          return (0, f.XA)(e4.parent);
        } catch {
          return;
        }
      })(e3)) ?? O(e3.parent.location.href);
      i2 && Promise.all([n2.e(4557), n2.e(3203), n2.e(9e3)]).then((() => n2(9460))).then((({ bootSessionRecorder: e4 }) => e4(t3, i2, s3))).catch(T.l2);
    }
    var x = n2(66274), N = n2(50160), P = n2(18034), L = n2(31620), U = n2(60345), j = n2(14120), D = n2(13253), H = n2(88333), B = n2(34946);
    const F = (0, n2(32095).P)(((e3, t3, n3, s3) => JSON.stringify((function(e4, t4, n4, s4) {
      const { email: i2, userId: r2, userHash: o2, intercomUserJwt: a2, anonymousId: c2 } = e4;
      return Object.assign({ encryptedPayload: s4 }, { url: t4, email: i2, userId: r2, userHash: o2, intercomUserJwt: a2, anonymousId: c2 }, n4);
    })(e3, t3, n3, s3))), 6e4, 1);
    let $ = null;
    function z(e3, t3, n3) {
      $ = { kind: e3, id: String(t3), timestamp: Date.now(), source: n3 };
    }
    function V(e3, t3, n3, r2, w2, I2, T2 = false, k2, O2 = "unknown", R2, D2, z2, V2) {
      return async (J2, Q2) => {
        const X2 = (e4) => V2?.(e4);
        let Z2, { app: Y2, session: ee2 } = Q2();
        if ((0, B.R8)(Y2, n3), ee2 = t3 || ee2, !ee2) return (0, S.jP)("[Intercom] Cannot create or update user: session is null"), null;
        if (ee2.sessionId || (ee2.sessionId = _.A.generateUUID()), I2?.hideConversationHeader) {
          const { user: e4 } = Q2();
          (0, m.Jr)(e4, "hide_conversation_header", "messenger", "in_app", { app_id: ee2.appId });
        }
        if (J2(W(ee2, n3, r2, w2, I2, R2, D2)), !T2 && F(ee2, n3, r2 ?? {}, k2)) return null;
        try {
          Z2 = await (0, B.Up)(e3, Q2, r2, k2, O2, R2, D2, w2);
        } catch (e4) {
          const t4 = (0, g.Yi)(e4), n4 = t4, s3 = (0, g.s3)(n4, "/messenger/web/ping"), i2 = s3?.some(((e5) => e5.code === g.Ro));
          if (i2) return (0, S.jP)("Browser extension intercepted boot request. Messenger will not load."), null;
          if ("403" === (0, g.eR)(s3) && z2) return (0, S.FS)("This domain is not allowed for the Intercom Messenger. Add your domain here: https://app.intercom.com/a/apps/_/messenger"), z2(true), X2("403"), null;
          s3 && s3.find(((e5) => "App Not Found" === e5.message)) && (0, S.FS)("The App ID in your code snippet is incorrect. Change it to your App ID found in settings to complete installation: http://app.intercom.com/a/apps/_/settings/web");
          return J2(K(n4, re(n4))), X2((0, g.eR)(s3) || (t4 instanceof Error ? "network" : "unknown")), null;
        }
        if (Z2.errors) {
          const e4 = Z2.errors;
          return X2((0, g.eR)(e4) || "unknown"), null;
        }
        return Q2().session ? ((function(e4, t4, n4, r3, g2, _2) {
          (0, m.Bd)(e4), (0, A.vH)(e4.app?.isOverrideSamplingEnabled), e4.app?.features?.hidePageUrl && (0, C.xO)(true);
          ie(e4, g2), ae(e4), se(e4);
          const S2 = n4().user, w3 = n4().user?.locale;
          t4(G(e4)), e4.locale && e4.locale !== w3 && t4({ type: x.E_N, locale: e4.locale });
          const I3 = !!S2?.id && S2.id !== e4.id, T3 = S2?.role !== e4.role;
          (I3 || T3) && t4({ type: x.wAs, idChanged: I3 });
          t4((0, P.US)(Object.assign({}, e4.app.home.header, { headerColors: e4.app.home?.headerColors, themeMode: _2?.themeMode || e4.app.home.themeMode }))), t4((0, N.yc)(e4.newsfeedId)), (function(e5, t5) {
            e5 && t5((0, u.N$)(e5));
          })(e4.newConversationComposerState, t4), (function(e5, t5) {
            e5((0, v.Z4)()), e5((0, a.J7)()), e5((0, a.TD)()), e5((0, E.pk)()), M(window, e5, t5);
          })(t4, n4().session?.appId), t4((0, l.mp)(e4.launcherSettings)), q(e4, t4), (function(e5, t5, n5, s3) {
            if (e5?.length > 0) {
              const i2 = n5();
              if ((0, p.pJ)(i2, e5)) {
                const e6 = (0, j.Vy)(i2);
                t5((0, u.QL)(s3, e6));
              } else t5((0, d.lS)(s3, "createOrUpdateUser"));
            }
          })(e4.unreadConversationIds, t4, n4, r3), (function(e5, t5) {
            const n5 = !(0, b.rr)() || e5.app.features.finLauncherDiscoveryMode;
            n5 && e5.app.features.launcherDiscoveryMode && t5((0, s2.XX)());
          })(e4, t4), (function(e5, t5) {
            const n5 = (0, y.$)()?.location, s3 = n5 ? (0, f.CH)(n5)?.product_tour_id : void 0;
            (0, i.I)(e5) || ((0, i.I)(s3) ? t5((0, v.Tc)(e5)) : s3 === e5.id ? ((0, h.k7)(`Active tour with id ${e5.id} is the same as the query params so starting tour`), t5((0, v.Tc)(e5))) : (0, h.k7)(`Tour with id ${e5.id} received from ping won't start because there is a tourId in the query params`));
          })(e4.activeTour, t4), (function(e5, t5) {
            (0, i.I)(e5) || t5((0, o.HJ)(e5));
          })(e4.banners, t4), (function(e5, t5) {
            (0, i.I)(e5) || t5((0, c.$H)(e5));
          })(e4.tooltipGroups, t4), (function(e5, t5, n5) {
            const s3 = (0, f.CH)(window?.parent?.location)?.intercom_survey_id || (0, f.CH)(window?.parent?.location)?.intercom_email_survey_id;
            if (e5 && !(0, i.I)(e5)) return (0, i.I)(s3) || parseInt(s3) === e5.rulesetId ? void t5((0, a.wj)(e5)) : void 0;
            {
              const e6 = n5().survey;
              if (!e6) return;
              const s4 = (function(e7) {
                if (!$) return false;
                const t6 = Date.now() - $.timestamp < 1e4, n6 = "survey" === $.kind ? e7.id : e7.rulesetId, s5 = void 0 !== n6 && String(n6) === $.id;
                return t6 && s5;
              })(e6);
              if (s4 && $) return void t5((0, a.wj)(e6));
              const i2 = e6.steps?.find(((t6) => t6?.id === e6.activeStepId));
              if (e6.completed && i2?.stepType === H.yk.thankYou) return;
              t5((0, a.tp)());
            }
          })(e4.survey, t4, n4), (function(e5, t5, n5) {
            const s3 = (0, f.CH)(window?.parent?.location)?.intercom_checklist_id;
            if (!(0, i.I)(e5)) {
              t5((0, E.X_)(e5, (0, i.I)(s3)));
              const r4 = n5(), o2 = (0, L.gH)(r4);
              o2?.length > 0 ? (0, U.Om)(r4.checklists) ? ((0, U.C2)("Checklists received from ping are recently active - resolving as normal."), t5((0, E.ow)())) : ((0, U.C2)("Checklists received from ping are not recently active - resolving with throttling."), t5((0, E.pU)())) : (0, U.C2)("Checklists received from ping do not contain auto-resolve rules that require background resolving.");
            }
          })(e4.checklists, t4, n4);
        })(Z2, J2, Q2, e3, ee2, I2), Z2) : null;
      };
    }
    function q(e3, t3) {
      const { notificationLinkConversationId: n3, notificationLinkWithoutConversation: s3 } = e3;
      n3 && t3((0, r.Vv)(n3)), s3 && (t3((0, r.Sy)()), t3((0, r.qy)()), t3((0, D.Y6)()));
    }
    function W(e3, t3, n3, s3, i2, r2, o2) {
      return { type: x.P2I, session: e3, url: t3, customAttributes: n3, anonymousSessionDuration: s3, customizationAttributes: i2, internal: r2, isIntersectionBooted: o2 };
    }
    function G(e3) {
      return { type: x.Rwq, user: e3 };
    }
    function K(e3, t3 = false) {
      return { type: x.oJu, error: e3, isIdentityVerificationError: t3 };
    }
    function J(e3 = true) {
      return { type: x.qjS, clearCookies: e3 };
    }
    function Q() {
      return { type: x.og8 };
    }
    function X(e3) {
      return { type: x.oK3, anonymousSession: e3 };
    }
    function Z(e3) {
      return { type: x.J_7, helpCenterSession: e3 };
    }
    function Y(e3) {
      return { type: x.ixj, authTokens: e3 };
    }
    function ee() {
      return { type: x.niX };
    }
    function te() {
      return { type: x.NUz };
    }
    function ne(e3, t3, n3) {
      return (s3, i2) => {
        const { session: r2 } = i2();
        if (r2) return s3({ type: x.O90, name: t3, metadata: n3 }), e3.createEvent(r2, t3, n3).then(((t4) => {
          if (t4) {
            const { banner: n4, customBot: i3, survey: r3, tour: c2 } = t4;
            n4 ? s3((0, o.HJ)([n4])) : c2 ? s3((0, v.Tc)(c2)) : r3 && s3((0, a.wj)(r3)), i3 && s3((0, u.Fo)(e3, i3));
          }
          return s3((function(e4) {
            return { type: x.cs2, response: e4 };
          })(t4)), t4;
        })).catch((() => s3({ type: x.yDr })));
      };
    }
    function se(e3) {
      const t3 = e3.cdasBreachingLimit;
      if (!t3 || !t3.length) return;
      const n3 = 1 === t3.length ? "attribute" : "attributes", s3 = t3.join(", ");
      (0, S.FS)(`You have reached your CDA limit and we were not able to create or update the following ${n3}: ${s3}. For more details, see: https://www.intercom.com/help/configure-intercom/customize-intercom-to-be-about-your-users/send-custom-user-attributes-to-intercom`);
    }
    function ie(e3, t3) {
      if (!t3.userHash) return;
      const n3 = (function(e4, t4) {
        if (e4.identityVerificationReady) return I.IDENTITY_VERIFICATION_READY_WARNING;
        if (!e4.identityVerified && t4.userId) return I.IDENTITY_VERIFICATION_FAILURE_WITH_USER_ID_WARNING;
        if (!e4.identityVerified && !t4.userId) return I.IDENTITY_VERIFICATION_FAILURE_WITH_EMAIL_WARNING;
        return null;
      })(e3, t3);
      n3 && (0, S.FS)(n3);
    }
    function re(e3) {
      const t3 = (0, g.s3)(e3);
      if (!t3) return false;
      let n3 = false;
      return t3.forEach(((e4) => {
        -1 !== e4.code.indexOf("identity_verification") ? (n3 = true, (0, S.jP)(`Intercom Messenger error: ${e4.message} For more details, see ${w}`)) : -1 !== e4.code.indexOf("intercom_user_jwt") && (n3 = true, (0, S.jP)(`Intercom Messenger JWT error: ${e4.message} For more details, see ${w}`));
      })), n3;
    }
    function oe(e3) {
      return { type: x.oP9, anonymousSession: e3.anonymous_session, sessionExpiry: e3.session_expiry };
    }
    function ae(e3) {
      e3.jwtExpired && (0, S.FS)(`Intercom Messenger JWT error: JWT has expired. For more details, see ${w}`);
    }
    const ce = { createOrUpdateUser: V, createOrUpdateUserRequest: W, createOrUpdateUserSuccess: G, createOrUpdateUserFailure: K, destroySession: J, anonymousSessionChanged: X, userIsPresent: ee, userIsAbsent: te, createEvent: ne, isDuplicateCreateOrUpdateUserRequest: F, checkCdasBreachingLimit: se, checkIdentityVerificationInstall: ie, checkIdentityVerificationError: re, extendAnonymousSessionSuccess: oe, checkJwtExpiryStatus: ae };
  }, 34946(e2, t2, n2) {
    "use strict";
    n2.d(t2, { R8: () => a, Up: () => r, XQ: () => c });
    var s2 = n2(12455), i = n2(49974);
    let r, o;
    function a(e3, t3) {
      (!r || o !== t3 && e3 && e3.features && e3.features.singlePageAppRateLimiting) && c(t3);
    }
    function c(e3) {
      !(function(e4, t3, n3) {
        o = n3, r = (0, s2.$)(((e5, t4, n4, s3, r2, o2, a2, c2) => {
          const { session: d } = t4();
          return e5.createOrUpdateUser(d, n4 ?? void 0, void 0, s3, r2, o2, a2, (0, i.id)(), c2, true);
        }), e4, t3, "user_update");
      })(30, 18e5, e3);
    }
  }, 35206(e2, t2, n2) {
    "use strict";
    n2.d(t2, { AM: () => l, Ar: () => f, G5: () => o, I1: () => a, ID: () => m, gm: () => d, nr: () => u, rr: () => c, un: () => h, w3: () => p });
    const s2 = /iphone|ipad|ipod|android|blackberry|opera mini|iemobile/i, i = [".intercom-lightweight-app-launcher", ".intercom-launcher-frame", "#intercom-container", ".intercom-messenger", ".intercom-notifications"];
    function r(e3) {
      try {
        if (!(e3 in window)) return false;
        const t3 = window[e3];
        return null !== t3 && (t3.setItem("intercom-test", "0"), t3.removeItem("intercom-test"), true);
      } catch (e4) {
        return false;
      }
    }
    function o() {
      return r("localStorage");
    }
    function a() {
      return !!(window.FileReader && window.File && window.FileList && window.FormData);
    }
    function c() {
      const e3 = p().userAgent;
      return !!e3 && (null !== e3.match(s2) && void 0 !== window.parent);
    }
    function d() {
      return !!p().userAgent.match("Firefox");
    }
    function u() {
      const e3 = p().vendor || "", t3 = p().userAgent || "";
      return 0 === e3.indexOf("Apple") && /\sSafari\//.test(t3);
    }
    function l(e3 = window) {
      const t3 = p(), n3 = "Google Inc." === t3.vendor && !e3.chrome;
      return "" === t3.languages && (t3.webdriver || n3);
    }
    function p() {
      return navigator || {};
    }
    function h(e3 = p().userAgent) {
      return /iPad|iPhone|iPod/.test(e3) && !window.MSStream;
    }
    function g() {
      return (function() {
        if (h()) {
          const e3 = p().appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
          return { major: parseInt(e3[1], 10), minor: parseInt(e3[2], 10), patch: parseInt(e3[3] || 0, 10) };
        }
        return null;
      })()?.major >= 15;
    }
    function m() {
      const e3 = p().userAgent, t3 = h(e3), n3 = !!e3.match(/WebKit/i);
      return t3 && n3 && !e3.match(/CriOS/i) && g();
    }
    function f() {
      return i.some(((e3) => {
        const t3 = window.parent.document.querySelector(e3);
        if (t3) {
          const e4 = window.getComputedStyle(t3);
          return null === e4 || "none" === e4.display;
        }
      }));
    }
    const v = () => window.navigator.appVersion.indexOf("Mac") >= 0, y = { hasXhr2Support: function() {
      return "XMLHttpRequest" in window && "withCredentials" in new XMLHttpRequest();
    }, hasLocalStorageSupport: o, hasSessionStorageSupport: function() {
      return r("sessionStorage");
    }, hasFileSupport: a, hasAudioSupport: function() {
      const e3 = document.createElement("audio");
      return !!e3.canPlayType && !!e3.canPlayType("audio/mpeg;").replace(/^no$/, "");
    }, hasVisibilitySupport: function() {
      return void 0 !== document.hidden || void 0 !== document.mozHidden || void 0 !== document.msHidden || void 0 !== document.webkitHidden;
    }, messengerIsVisible: function() {
      return i.some(((e3) => {
        const t3 = window.parent.document.querySelector(e3);
        if (t3) {
          const e4 = t3.getBoundingClientRect();
          return e4 && e4.width > 0 && e4.height > 0;
        }
      }));
    }, messengerHasDisplayNoneSet: f, isMobileBrowser: c, isIOSFirefox: function() {
      return !!p().userAgent.match("FxiOS");
    }, isFirefox: d, isSafari: u, isElectron: function() {
      const e3 = p().userAgent || "", t3 = window.parent || {}, n3 = t3.process && t3.versions && t3.versions.electron;
      return /\sElectron\//.test(e3) || n3;
    }, isIE: function() {
      const e3 = p().userAgent || "";
      return e3.indexOf("MSIE") > 0 || e3.indexOf("Trident") > 0;
    }, isEdge: function() {
      return (p().userAgent || "").indexOf("Edge") > 0;
    }, isNativeMobile: function() {
      return p().isNativeMobile;
    }, isChrome: function() {
      const e3 = window.chrome, t3 = p().vendor, n3 = p().userAgent.indexOf("OPR") > -1, s3 = p().userAgent.indexOf("Edge") > -1;
      return !!p().userAgent.match("CriOS") || null != e3 && "Google Inc." === t3 && false === n3 && false === s3;
    }, isIOS: h, isIOS15Safari: m, isAndroid: function(e3 = p().userAgent) {
      return e3 && e3.toLowerCase().indexOf("android") > -1;
    }, isMacOS: v };
    n2.d(t2, ["Ay", 0, y, "U0", 0, v, "Wd", 0, () => "ontouchstart" in window || navigator.maxTouchPoints > 0, "cT", 0, () => "ResizeObserver" in window]);
  }, 68897(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      return void 0 !== e3.AndroidHost ? e3.AndroidHost : void 0 !== e3.iOSHost ? e3.iOSHost : void 0;
    }
    function i(e3) {
      return void 0 !== e3.AndroidHost ? "android" : void 0 !== e3.iOSHost ? "ios" : void 0;
    }
    n2.d(t2, { V_: () => s2, uE: () => i });
  }, 9874(e2, t2, n2) {
    "use strict";
    n2.d(t2, { p: () => i });
    var s2 = n2(7290);
    function i(e3) {
      if (e3) return { type: s2.Bn[e3.avatar_type], avatars: e3.avatars.map(((e4) => ({ label: e4.label, initials: e4.initials, square128: e4.image_urls.square_128, darkSquare128: e4.image_dark_url, shape: e4.shape, imageUrl: e4.image_url }))) };
    }
  }, 8402(e2, t2, n2) {
    "use strict";
    n2.d(t2, { f: () => r });
    var s2 = n2(9874);
    const i = ["avatar_details"];
    function r(e3) {
      var t3;
      if (e3) return { useBotHeader: e3.use_bot_header, displayActiveIndicator: e3.display_active_indicator, hideGreeting: e3.hide_greeting, collapsed: (t3 = e3.collapsed, { title: t3.title, subtitle: t3.subtitle, expandedSubtitle: t3.expanded_subtitle, icon: t3.icon, avatarGroup: (0, s2.p)(t3.avatar_details) }), expanded: o(e3.expanded) };
    }
    function o(e3) {
      return e3 ? { title: e3.title, body: e3.body, footer: e3.footer.map(((e4) => {
        let { avatar_details: t3 } = e4, n3 = (function(e5, t4) {
          if (null == e5) return {};
          var n4 = {};
          for (var s3 in e5) if ({}.hasOwnProperty.call(e5, s3)) {
            if (-1 !== t4.indexOf(s3)) continue;
            n4[s3] = e5[s3];
          }
          return n4;
        })(e4, i);
        return Object.assign({}, n3, { avatarGroup: (0, s2.p)(t3) });
      })), avatarGroup: (0, s2.p)(e3.avatar_details) } : null;
    }
  }, 55999(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      return e3 ? { icon: e3.icon, text: e3.text, linkUrl: e3.link_url } : void 0;
    }
    n2.d(t2, { o: () => s2 });
  }, 66304(e2, t2, n2) {
    "use strict";
    n2.d(t2, { on: () => v, aJ: () => se, sU: () => ne, rm: () => L, X4: () => N, yW: () => P, vk: () => le, PS: () => H, KV: () => re, Fy: () => z, Lo: () => w, o8: () => $, kG: () => x, KW: () => pe, kN: () => D, te: () => j, $L: () => ae, dV: () => X, eC: () => F, NU: () => C, Gn: () => Q, bY: () => S, IF: () => b, _J: () => te, Ku: () => y, Pc: () => I, I5: () => _, HC: () => ce, NW: () => T, Hd: () => W, Hq: () => G, vJ: () => U, J1: () => O, SY: () => k, Hf: () => q, Um: () => V, nf: () => Z, Xl: () => A, Qn: () => ue, oF: () => oe });
    var s2 = n2(1195), i = n2(66838), r = n2(92417), o = n2(33048), a = n2(84382), c = n2(13709), d = n2(21141), u = n2(18299), l = n2(22979), p = n2(1108);
    function h(e3) {
      if (e3 && 0 !== e3.trim().length) return e3;
    }
    var g = n2(97160), m = n2.n(g);
    function f(e3) {
      if (!e3 || !(function(e4) {
        if (!e4) return false;
        const t4 = new Option().style;
        return t4.color = e4, !!t4.color;
      })(e3)) return;
      const t3 = m()({ primaryColor: e3 });
      return t3?.header_title_color;
    }
    const v = "viewed-tooltips";
    function y({ blocks: e3, createdAt: t3, clientId: n3, email: i2, composerSuggestions: r2 = null, selfServeSuggestionsMatch: o2 = false, botIntro: a2 = null, resolutionBotBehaviorVersionId: c2 = null, startedFromSearchBrowse: d2 = false, messengerOpenRequestId: u2 = null, customAttributes: l2 = null, via: p2 = null }) {
      const h2 = { created_at: t3, self_serve_suggestions_match: o2 };
      n3 && (h2.client_assigned_uuid = n3), i2 && (h2.email = i2), r2 && (h2.composer_suggestions = JSON.stringify(r2.suggestions)), a2 && (h2.bot_intro = a2), c2 && (h2.resolution_bot_behavior_version_id = c2), d2 && (h2.search_browse = true), r2?.snapshotId && (h2.snapshot_id = r2.snapshotId, h2.composer_disabled = r2.composerDisabled), u2 && (h2.messenger_open_request_id = u2), p2 && (h2.via = p2);
      const g2 = (e4) => {
        const t4 = true === e4.rt || "paragraph" !== e4.type, n4 = Object.assign({}, e4);
        return delete n4.rt, t4 || (n4.text = (0, s2.x)(n4.text)), n4;
      }, m2 = e3[0];
      if ("paragraph" === m2.type || "heading" === m2.type || "subheading" === m2.type || "code" === m2.type || "orderedList" === m2.type || "unorderedList" === m2.type) h2.blocks = JSON.stringify(e3.map(g2));
      else if ("image" === m2.type) {
        const t4 = e3.map(((e4) => "paragraph" === e4.type ? g2(e4) : e4));
        h2.blocks = JSON.stringify(t4);
      } else if ("attachmentList" === m2.type) {
        const t4 = e3.map(((e4) => "paragraph" === e4.type ? g2(e4) : e4));
        h2.blocks = JSON.stringify(t4);
      }
      return l2 && (h2.custom_attributes = JSON.stringify(l2)), h2;
    }
    function _(e3, t3, n3) {
      return { client_assigned_uuid: n3, conversation_part: JSON.stringify({ id: e3, reply_option: t3 }) };
    }
    function b(e3) {
      return e3.map(((e4) => S(e4)));
    }
    function S(e3) {
      return { id: e3.id, title: e3.title, description: e3.description, publishedAt: e3.published_at ? (0, o.kU)(e3.published_at) : void 0, coverImageUrl: e3.cover_image_url, author: { name: e3.author?.name, firstName: e3.author?.first_name, avatar: { square128: e3.author?.avatar } }, blocks: e3.blocks || null, labels: e3.labels || null, reactionsReply: e3.reactions_reply ? ce(e3.reactions_reply) : void 0 };
    }
    function w(e3) {
      return e3 ? { banner_view_id: e3 } : {};
    }
    function I(e3) {
      return e3 ? { progress_id: e3 } : {};
    }
    function A(e3, { type: t3, payload: { composerHasContent: n3, executionTime: s3 } = {} }) {
      return { type: t3, payload: JSON.stringify({ composer_has_content: n3, execution_time: s3 }), meta: JSON.stringify({ conversation_id: e3 }) };
    }
    function C(e3) {
      const t3 = e3;
      return E(t3) || !t3.last_participating_admin ? void 0 : ne(t3.last_participating_admin);
    }
    function E(e3) {
      if (e3.conversation_message?.team_author) {
        return 0 === (e3.conversation_parts ? e3.conversation_parts.conversation_parts || e3.conversation_parts : []).filter(((e4) => e4.author.is_admin && !e4.author.is_bot)).length;
      }
      return false;
    }
    function T(e3) {
      return e3 ? { canJoin: e3.can_join, info: e3.info } : null;
    }
    function k(e3) {
      return e3.tickets ? { tickets: e3.tickets.map(((e4) => O(e4))), nextPage: e3.next_page } : { tickets: [], nextPage: null };
    }
    function O(e3) {
      const t3 = e3, n3 = (function(e4) {
        return e4.attributes.reduce(((e5, t4) => Object.assign({}, e5, { [t4.name]: Object.assign({}, t4, { value: R(t4.type, t4.value) }) })), {});
      })(t3), s3 = { id: t3.id, publicTicketId: t3.public_ticket_id || t3.ticket_id, conversationId: t3.conversation_id, name: t3.title, attributes: n3, status: t3.current_status ? t3.current_status.type : null, statusLabel: t3.current_status?.title, history: M(t3), emoji: t3.emoji, assignee: ne(t3.assignee), ticketTypeId: t3.ticket_type_id, ticketTypeName: t3.ticket_type_name, statusUpdatedAt: (0, o.kU)(parseInt(t3.latest_status_updated_at)), read: t3.read, readAt: t3.read_at, inlineStatusHeaderText: t3.inline_status_header_text };
      return t3.conversation_button && (s3.conversationButton = (function(e4) {
        if (!e4.conversation_button) return;
        return { text: e4.conversation_button.text, icon: e4.conversation_button.icon, continueConversation: e4.conversation_button?.continue_conversation ?? true, conversationChannel: e4.conversation_button?.conversation_channel };
      })(t3)), t3.sharing ? s3.sharing = T(t3.sharing) : s3.sharing = null, s3;
    }
    function R(e3, t3) {
      return "files" === e3 ? t3.map(c.K) : t3;
    }
    function M(e3) {
      const t3 = e3.status_history || e3.status_list;
      return e3.current_status && t3.length ? t3.map(((e4) => ({ relativeTime: (0, u.iw)((0, o.kU)(parseInt(e4.created_date))), isCurrent: e4.is_current_status, title: e4.title, type: e4.type, detail: e4.status_detail }))) : [];
    }
    function x(e3, t3 = {}) {
      const n3 = e3;
      if (n3) return t3.overrideComposerVisibility && (n3.visibility = t3.overrideComposerVisibility), { visibility: n3.visibility, visible: "hidden" !== n3.visibility, disabled: "visible_and_disabled" === n3.visibility || "hidden" === n3.visibility, customBotActive: n3.custom_bot_active, workflowActive: n3.workflow_active, selfServeSuggestionsEnabled: n3.self_serve_suggestions_enabled, version: n3.version, placeholder: n3.placeholder };
    }
    function N(e3) {
      const t3 = e3;
      return { id: t3.id, name: t3.name, description: t3.description, sections: t3.sections, articleCount: t3.article_count, articles: t3.articles, children: t3.children.filter(((e4) => e4.articles.length > 0 || e4.children.length > 0)).map(N), authors: t3.authors };
    }
    function P(e3) {
      return { articles: e3.articles.map(((e4) => {
        const t3 = { id: e4.id, url: e4.url };
        return e4.highlight?.title ? t3.title = e4.highlight?.title?.[0] : e4.highlight?.summary ? (t3.title = e4.title, t3.summary = e4.highlight?.summary?.[0] || e4.summary) : e4.highlight?.body ? (t3.title = e4.title, t3.summary = e4.highlight?.body?.[0] || e4.summary) : t3.title = e4.title, t3;
      })) };
    }
    function L(e3) {
      return { available_locales: e3.available_locales, contentId: e3.content_id, description: e3.description, id: e3.id, reactionsReply: e3.reactions_reply ? ce(e3.reactions_reply) : void 0, title: e3.title, updatedAt: e3.updated_at, url: e3.url, alexandriaData: e3.alexandria_data, publicUrl: e3.public_url, helpCenterId: e3.help_center_id, messengerStyleId: e3.messenger_style_id, relatedConversationId: e3.related_conversation_id ? e3.related_conversation_id : null };
    }
    function U(e3) {
      const t3 = e3, n3 = t3.conversation_message?.team_author;
      return n3 && E(t3) ? { admins: (n3.last_active_admins || []).map(ne), name: n3.name } : void 0;
    }
    function j(e3) {
      return e3 ? { container: e3.container } : null;
    }
    function D(e3) {
      return e3 ? { title: e3.title, suffix: e3.suffix, avatars: e3.avatars?.map(re), timestamp: e3.timestamp, reviewedBy: e3.reviewed_by ? { name: e3.reviewed_by.name, avatar: re(e3.reviewed_by.avatar) } : void 0 } : null;
    }
    function H(e3) {
      const t3 = e3;
      return { admins: t3.authors ? t3.authors.map(B) : [], avatar: re(t3.avatar), firstName: F(t3.first_name), id: t3.id, initial: t3.initial, isAdmin: t3.is_admin, isBot: t3.is_bot, isSelf: t3.is_self, type: t3.type.toLowerCase() };
    }
    function B(e3) {
      return { avatar: re(e3.avatar), firstName: F(e3.first_name) };
    }
    function F(e3) {
      return e3 || "";
    }
    function $(e3 = []) {
      return e3.map(z);
    }
    function z(e3) {
      const t3 = e3, n3 = t3.from ? ne(t3.from) : null;
      return Object.assign({}, t3, { from: n3, reaction_set: (t3.reaction_set || []).map(de) });
    }
    function V(e3) {
      return e3 ? e3.map(q) : [];
    }
    function q(e3) {
      const t3 = e3, n3 = JSON.parse(l.L.get(v) ?? "null") || [];
      return { id: t3.id, displayBehavior: t3.display_behavior || 0, tooltips: t3.tooltips.map(((e4) => (function(e5, t4, n4) {
        return Object.assign({}, e5, { isOpen: false, isMatched: (0, i.I)(e5.url_predicates), isViewed: -1 !== n4.indexOf(e5.id), tooltipGroupId: t4.id, customizationOptions: t4.customization_options || p.n });
      })(e4, t3, n3))).map(c.K) };
    }
    function W(e3) {
      const t3 = e3;
      if (!t3) return;
      const n3 = t3.sender ? ne(t3.sender) : null;
      return { id: t3.id, rulesetId: t3.ruleset_id, format: t3.format, sender: n3, surveyProgressId: t3.survey_progress_id, steps: t3.steps.map(G), stepCount: t3.step_count, activeStepId: t3.steps[0].id, dismissed: false, hidden: false, completed: false, customizationOptions: Object.assign({}, (0, c.K)(t3.customization_options)), dismissible: t3.dismissible, showProgressBar: t3.show_progress_bar };
    }
    function G(e3) {
      const t3 = e3;
      return { id: t3.id, actions: t3.actions.map(J), blocks: t3.blocks, stepType: t3.step_type, questions: t3.questions.map(K), customButtonText: t3.custom_button_text };
    }
    function K(e3) {
      return { id: e3.id, blocks: e3.blocks, data: (0, c.K)(e3.data), questionType: e3.question_type, response: e3.response || void 0 };
    }
    function J(e3) {
      return { id: e3.id, actionType: e3.action_type, webUrl: e3.web_url, actionTitle: e3.action_title };
    }
    function Q(e3) {
      const t3 = e3;
      return { id: t3.id, event: t3.event, preAction: t3.messenger_pre_action, selector: t3.selector };
    }
    function X(e3) {
      if (!(0, d.Q)(e3) || !e3.fin_skill_id) return e3;
      const t3 = String(e3.fin_skill_id);
      return Object.assign({}, Q(Object.assign({}, e3, { id: `fin_skill:${t3}` })), { finSkillId: t3 });
    }
    function Z(e3) {
      const t3 = e3;
      return t3 ? ((0, a.k7)("Tour received", t3), { id: t3.id.toString(), activeStepId: t3.active_step_id.toString(), author: t3.author ? H(t3.author) : null, steps: (n3 = t3.steps, (0, r.M)(n3, ["order"], ["asc"])).map(((e4) => {
        return { id: (t4 = e4).id.toString(), blocks: t4.blocks, order: t4.order, progressionBehavior: ee(t4.progression_behavior), placement: t4.placement, pointerSize: t4.pointer_size, selector: t4.selector, selectors: t4.selectors, url: t4.url, buttonText: t4.button_text, urlButtonValue: t4.url_button_value };
        var t4;
      })), title: t3.title, url: t3.url, restartable: t3.restartable, snoozeable: t3.snoozeable, endTourAnimation: t3.end_tour_animation, progressStartUrl: t3.start_url, progressId: t3.progress_id, buttonColor: t3.button_color, backgroundColor: t3.background_color, tourTextColorOverride: f(t3.background_color ?? null), customHeaderText: t3.custom_header_text, customFont: t3.custom_font, snoozeButtonText: t3.snooze_button_text, restartButtonText: t3.restart_button_text }) : {};
      var n3;
    }
    const Y = ["manual", "click", "type"];
    function ee(e3) {
      return Y[e3] ?? "manual";
    }
    function te(e3) {
      const t3 = e3;
      return { id: t3.id, blocks: t3.blocks, displayDuration: t3.display_duration, dismissible: t3.dismissible ?? false };
    }
    function ne(e3) {
      return e3 ? { avatar: re(e3.avatar), firstName: F(e3.first_name), initial: e3.initial || e3.avatar.initials, intro: h(e3.intro ?? null), isActive: e3.is_active, isAdmin: true, isBot: e3.is_bot, isSelf: false, jobTitle: h(e3.job_title ?? null), lastActiveAt: (0, o.kU)(e3.last_active_at), location: e3.location ? ie(e3.location) : void 0, customizedIdentity: e3.customized_identity, hasAI: e3.has_ai } : null;
    }
    function se(e3) {
      if (e3) return { participant: ne(e3.participant), hasAI: e3.has_ai, useBotUX: e3.use_bot_ux, useCustomizedIdentity: e3.has_customized_identity, streamingPart: e3.streaming_part ? { uxStyle: j(e3.streaming_part.ux_style), metadata: D(e3.streaming_part.metadata) } : null };
    }
    function ie(e3) {
      return { cityName: e3.city_name, countryCode: e3.country_code, countryName: e3.country_name, timezoneOffset: e3.timezone_offset };
    }
    function re(e3) {
      let t3;
      return e3.square_128 ? t3 = e3.square_128 : e3.image_urls && e3.image_urls.square_128 && (t3 = e3.image_urls.square_128), { square128: t3, shape: e3.shape, label: e3.label, initials: e3.initials, darkSquare128: e3.image_dark_urls?.square_128 };
    }
    function oe(e3) {
      return e3;
    }
    function ae(e3, t3) {
      const n3 = e3;
      return "participant_added" !== t3 && "participant_removed" !== t3 && "teammate_joined" !== t3 || (n3.participant.avatar = re(n3.participant.avatar)), n3 || {};
    }
    function ce(e3) {
      return { reactionIndex: e3.reaction_index, reactionSet: (e3.reaction_set || []).map(de) };
    }
    function de(e3) {
      return { emoji: e3.unicode_emoticon, index: e3.index };
    }
    function ue(e3) {
      return { showLastPartMeta: e3?.show_last_part_meta ?? true };
    }
    function le(e3) {
      return { conversationMediaEnabled: e3?.conversation_media_enabled, conversationFilesEnabled: e3?.conversation_files_enabled, conversationGifsEnabled: e3?.conversation_gifs_enabled, conversationEmojisEnabled: e3?.conversation_emojis_enabled, conversationUploadExtensions: e3?.conversation_upload_extensions, conversationVoiceNotesEnabled: e3?.conversation_voice_notes_enabled };
    }
    function pe(e3) {
      const t3 = e3;
      if (!t3) return null;
      const n3 = { merged_into_conversation: "NewConversation" }[t3.reason];
      return Object.assign({}, t3, { icon: n3 });
    }
  }, 16581(e2, t2, n2) {
    "use strict";
    n2.d(t2, { St: () => r, qN: () => a });
    var s2 = n2(12455), i = n2(7217);
    function r(e3) {
      if (!e3 || "object" != typeof e3) return;
      const t3 = "status" in e3 ? e3.status : void 0;
      return "number" == typeof t3 ? t3 : void 0;
    }
    function o(e3) {
      if (!e3 || "object" != typeof e3) return;
      const t3 = "intercomRequestId" in e3 ? e3.intercomRequestId : void 0;
      return "string" == typeof t3 || "number" == typeof t3 ? String(t3) : void 0;
    }
    function a(e3, t3) {
      let n3 = 0;
      return (0, s2.Z)((() => (n3 += 1, e3())), { maxRetries: 3, initialDelayMs: 300, backoffMultiplier: 2, shouldNotRetry: (e4) => 404 !== r(e4) }).then(((e4) => (n3 > 1 && (0, i.wd)(`Messenger ${t3} recovered after a 404`, { messengerRetry: "recovered", messengerRetryEndpoint: t3 }, { messengerRetryAttempts: n3 }), e4)), ((e4) => {
        throw 404 === r(e4) && (0, i.l2)(new Error(`Messenger ${t3} exhausted retries on a 404`), { messengerRetryEndpoint: t3, messengerRetryAttempts: n3, messengerRetryRequestId: o(e4) }), e4;
      }));
    }
  }, 73637(e2, t2, n2) {
    "use strict";
    n2.d(t2, { r0: () => z, DX: () => UploadRequestError, Sv: () => V, Y2: () => Le, ZS: () => Pe, wj: () => de, ys: () => ie, j3: () => oe, Hq: () => E.Hq, Oq: () => Z, Uo: () => He, Ay: () => $e, G4: () => Oe, qV: () => xe, uK: () => X, YG: () => Y, Uz: () => W, J5: () => Re, W9: () => q, Z5: () => Ue, VY: () => G, Y$: () => Be, IG: () => je, Ks: () => Q, lf: () => me, eg: () => De });
    var s2 = n2(40238), i = n2(38285), r = n2(41844), o = n2(73096), a = n2(64818), c = n2(16581), d = n2(22979);
    const u = { "https://api-iam.intercom.io": "", "https://api-iam.eu.intercom.io": ".eu", "https://api-iam.au.intercom.io": ".au" };
    function l(e3, t3) {
      const n3 = (0, s2.zj)().api_base, i2 = (function(e4, t4) {
        const n4 = u[e4];
        if (void 0 !== n4 && t4 && /^[a-z0-9]+$/.test(t4)) return `https://${t4}${n4}.messenger.intercom-chat.com`;
      })(n3, e3);
      if (!i2) return t3(n3);
      const r2 = `api-base-failover-${e3}`;
      return d.s.get(r2) === i2 ? ((0, s2.yJ)("api_base", i2), t3(i2)) : t3(n3).catch(((e4) => {
        if (!(function(e5) {
          return e5 instanceof Error && /^Network request (failed|timed out)/.test(e5.message);
        })(e4) || false === navigator.onLine) throw e4;
        return t3(i2, { api_base_failover: true }).then(((e5) => ((0, s2.yJ)("api_base", i2), d.s.set(r2, i2), e5)), (() => {
          throw e4;
        }));
      }));
    }
    var p = n2(51767), h = n2(66838), g = n2(91641), m = n2(33048), f = n2(77234), v = n2(60345), y = n2(84382), _ = n2(68897), b = n2(13709), S = n2(49974), w = n2(7217), I = n2(40156);
    function A() {
      try {
        if ("undefined" == typeof Intl || "function" != typeof Intl.DateTimeFormat) return;
        return Intl.DateTimeFormat().resolvedOptions().timeZone || void 0;
      } catch {
        return;
      }
    }
    const C = (e3) => e3 && e3.map(((e4) => {
      const t3 = (0, b.K)(e4);
      return t3.publishedAt && (t3.publishedAt = new Date(t3.publishedAt)), t3.receivedAt && (t3.receivedAt = new Date(t3.receivedAt)), t3.latestInteractionAt && (t3.latestInteractionAt = new Date(t3.latestInteractionAt)), t3;
    }));
    var E = n2(66304), T = n2(43141), k = n2(8402), O = n2(9874);
    function R(e3) {
      if (e3) return { avatarGroup: (0, O.p)(e3.avatar_details ?? void 0), title: e3.title, subtitle: e3.subtitle, noticeType: e3.notice_type ?? void 0 };
    }
    function M(e3) {
      if (null == e3 || "" === e3) return;
      const t3 = "number" == typeof e3 ? e3 : parseInt(e3, 10);
      return isNaN(t3) ? void 0 : t3;
    }
    function x(e3) {
      var t3;
      if (e3) return { type: (t3 = e3.type, "admin" === t3 || "user" === t3 ? t3 : void 0), id: null === e3.id || void 0 === e3.id ? void 0 : String(e3.id), name: e3.name || void 0 };
    }
    function N(e3) {
      const t3 = e3.toLowerCase();
      return 0 === t3.indexOf("image/") ? "image" : 0 === t3.indexOf("video/") ? "video" : "attachment";
    }
    function P(e3) {
      if (!e3) return null;
      const t3 = e3.id;
      if (null == t3 || "" === t3) return null;
      const n3 = e3.url;
      if (!n3) return null;
      const s3 = e3.content_type || "application/octet-stream";
      return { id: String(t3), url: n3, name: e3.name || "", contentType: s3, kind: N(s3), filesize: e3.filesize ?? void 0, width: M(e3.width), height: M(e3.height), createdAt: "number" == typeof e3.created_at ? (0, m.kU)(e3.created_at) : void 0, author: x(e3.author) };
    }
    function L(e3) {
      const t3 = e3?.media;
      return t3 ? t3.map(P).filter(((e4) => null !== e4)) : [];
    }
    var U = n2(55999), j = n2(46604), D = n2(21141);
    function H(e3) {
      if (!(0, D.Q)(e3)) return;
      const { id: t3, version: n3, url: s3, integrity: i2, required_consents: r2 } = e3;
      var o2;
      return "string" == typeof t3 && "string" == typeof n3 && "string" == typeof s3 && "string" == typeof i2 && (o2 = r2, Array.isArray(o2) && o2.every(((e4) => "string" == typeof e4))) ? { id: t3, version: n3, url: s3, integrity: i2, requiredConsents: r2 } : void 0;
    }
    const B = ["custom_bot", "composer_suggestions", "predictive_answers_suggestions"];
    const { assign: F } = Object;
    function $() {
      return (0, p.fW)() ? { returnStatusOnError: true } : {};
    }
    const z = "State Sync", V = "Waiting Reply Poll";
    function q(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/help_center_content`;
      return a.A.post({ url: t3, session: e3 }).then((({ collections: e4, article_suggestions: t4, article_suggestions_metadata: n3, help_center_session: s3 }) => ({ articleSuggestions: void 0 !== t4 ? { suggestions: t4, metadata: n3 } : void 0, articleCollections: e4.map(E.X4), helpCenterSession: s3 })));
    }
    function W(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/media`;
      return a.A.post({ url: n3, session: e3 }).then(L);
    }
    function G(e3, t3, n3, i2) {
      const r2 = { event_name: t3, metadata: n3 };
      return a.A.sendBeacon({ url: i2 || `${(0, s2.zj)().api_base}/messenger/web/events`, session: e3, params: { event_list: JSON.stringify({ data: [r2] }) } });
    }
    class UploadRequestError extends Error {
      constructor(e3, t3, n3) {
        super(e3), this.status = t3, this.responseText = n3;
      }
    }
    const K = (e3, t3, n3) => {
      try {
        if (!(e3 instanceof UploadRequestError)) return;
        (0, w.l2)(e3, Object.assign({ upload_xhr_status: e3.status, upload_response_text: e3.responseText.slice(0, 4096), upload_file_size: t3.size, upload_file_type: t3.type, upload_file_age_ms: Date.now() - t3.lastModified, upload_navigator_online: navigator.onLine, upload_sw_controlled: Boolean(navigator.serviceWorker?.controller) }, void 0 !== n3 ? { upload_retry_error: String(n3) } : {}));
      } catch {
      }
    };
    function J(e3, t3, n3, s3, i2) {
      return new Promise(((r2, o2) => {
        if (i2?.aborted) return void o2(new Error("Upload aborted"));
        const a2 = new FormData();
        a2.append("key", e3.key), a2.append("acl", e3.acl), a2.append("Content-Type", e3.content_type), a2.append("AWSAccessKeyId", e3.aws_access_key), a2.append("policy", e3.policy), a2.append("signature", e3.signature), a2.append("success_action_status", e3.success_action_status), e3.metadata && e3.metadata.safe_app_id && a2.append("x-amz-meta-safe_app_id", e3.metadata.safe_app_id), a2.append("file", t3, n3);
        const c2 = new XMLHttpRequest();
        let d2 = false, u2 = false;
        const l2 = (e4, t4) => {
          d2 || (d2 = true, i2 && i2.removeEventListener("abort", h2), e4(t4));
        }, p2 = (e4) => l2(o2, e4), h2 = () => {
          u2 = true, c2.abort(), p2(new Error("Upload aborted"));
        };
        i2 && i2.addEventListener("abort", h2), c2.upload.addEventListener("progress", (function(e4) {
          const { lengthComputable: t4, loaded: n4, total: r3 } = e4;
          if (!s3 || !t4 || i2?.aborted) return;
          const o3 = Math.floor(n4 / r3 * 100);
          s3(o3);
        }), false), c2.addEventListener("error", (function() {
          i2?.aborted || u2 || ((0, S.sq)("messenger_upload", { xhr_status: c2.status, upload_state: "errored" }, true), p2(new UploadRequestError(`Upload failed with XHR error, status: ${c2.status}`, c2.status, c2.responseText ?? "")));
        }), false), c2.addEventListener("abort", (function() {
          i2?.aborted || u2 || ((0, S.sq)("messenger_upload", { xhr_status: c2.status, upload_state: "aborted" }, true), p2(new Error("Upload aborted by user or system")));
        }), false), c2.addEventListener("load", (function() {
          var t4;
          i2?.aborted || (201 === c2.status ? (t4 = { id: e3.id, publicUrl: e3.public_url, contentType: e3.content_type }, l2(r2, t4)) : ((0, S.sq)("messenger_upload", { xhr_status: c2.status, upload_state: "failed" }, true), p2(new UploadRequestError(`Upload failed with status ${c2.status}`, c2.status, c2.responseText ?? ""))));
        }), false), (0, I.MF)(c2, "POST", e3.upload_destination, a2), c2.open("POST", e3.upload_destination, true), c2.send(a2);
      }));
    }
    async function Q(e3, t3, n3) {
      if (!e3) throw new Error("Session is required for transcription");
      const i2 = new FormData(), r2 = ((e4) => {
        if (!e4 || "string" != typeof e4) return null;
        const t4 = e4.match(/\/([^;\s]+)/);
        return "audio/mp4" === e4 ? ".m4a" : t4 && t4.length >= 2 ? `.${t4[1]}` : null;
      })(t3.type) || ".webm", o2 = `voice-note-${Date.now()}${r2}`;
      i2.append("audio", t3, o2), i2.append("upload", JSON.stringify({ size_in_bytes: t3.size, content_type: t3.type, file_name: o2 }));
      const c2 = (0, a.z)(e3, {});
      Object.entries(c2).forEach((([e4, t4]) => {
        null != t4 && i2.append(e4, String(t4));
      }));
      const d2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/transcribe`, u2 = await (0, I.oE)(d2, { method: "POST", body: i2, credentials: "include", signal: n3 }).catch(((e4) => {
        throw new Error(e4.message);
      }));
      if (!u2.ok) throw new Error(`HTTP ${u2.status}`);
      const l2 = await u2.json();
      if (!l2 || "string" != typeof l2.text) throw new Error("Invalid response format");
      return l2;
    }
    function X(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/custom_fonts/faces/${t3}?app_id=${encodeURIComponent(e3)}`;
      return (0, I.oE)(n3).then(((e4) => {
        if (!e4.ok) throw new Error(`Custom font request failed: ${e4.status}`);
        return e4.arrayBuffer();
      }));
    }
    function Z(e3, t3 = {}) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/voice/connect`, i2 = t3.conversationId ? { conversation_id: t3.conversationId } : {};
      return a.A.post({ url: n3, session: e3, params: i2 }).then(((e4) => e4));
    }
    function Y(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/self_serve_suggestions`, r2 = { query: t3, answers_limit: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }
    function ee(e3) {
      return { conversations: e3.conversations.map(ie), pages: ne(e3.pages) };
    }
    function te(e3) {
      return { unreadConversationIds: (e3.unread_conversation_ids || []).map(((e4) => e4.toString())), unreadDismissedConversationIds: (e3.unread_dismissed_conversation_ids || []).map(((e4) => e4.toString())) };
    }
    function ne(e3) {
      return { page: e3.page, perPage: e3.per_page, totalPages: e3.total_pages };
    }
    function se(e3) {
      return { workflowInstanceId: e3.workflow_instance_id, resolutionBotBehaviorVersionId: e3.resolution_bot_behavior_version_id, botIntro: Ae(e3.bot_intro) };
    }
    function ie(e3) {
      const t3 = oe(e3);
      return Object.assign({}, t3, { parts: [...true === e3.conversation_message.hidden ? [] : [ae(e3)], ...ce(e3)] });
    }
    function re(e3) {
      if (!e3) return null;
      const { id: t3, caption: n3 } = e3;
      return "scheduled" !== e3.status ? { status: e3.status, id: t3, caption: n3 } : { status: "scheduled", id: t3, caption: n3, buttonText: e3.button_text ?? "", writingCaption: e3.writing_caption ?? "" };
    }
    function oe(e3) {
      return e3.interaction_mode && j.f.setInteractionMode(e3.interaction_mode), Object.assign({ isFetching: false, isUpdating: false, composerState: (0, E.kG)(e3.composer_state), dismissed: e3.dismissed, id: e3.id, intercomLinkSolution: e3.intercom_link_solution, lastPartCreatedAt: (0, m.kU)(e3.updated_at), lastParticipatingAdmin: (0, E.NU)(e3), participants: e3.participants || [], preventEndUserReplies: e3.prevent_end_user_replies, preventEndUserRepliesTimestamp: e3.prevent_end_user_replies_timestamp, inboundConversationsDisabled: e3.inbound_conversations_disabled, read: e3.read, readAt: e3.read_at ? (0, m.kU)(e3.read_at) : void 0 }, null != e3.user_participated && { userParticipated: e3.user_participated }, { notificationStatus: e3.notification_status, currentChannel: e3.current_channel, analyticsMetadata: { customBotId: e3.analytics_metadata ? e3.analytics_metadata.custom_bot_id : void 0 }, isInbound: e3.is_inbound, state: e3.state, ticket: e3.ticket ? (0, E.J1)(e3.ticket) : void 0, sharing: (0, E.NW)(e3.sharing), updatedAt: (0, m.kU)(e3.updated_at), eligibleForRecentConversations: e3.eligible_for_recent_conversations, uxStyle: e3.ux_style, uiFlags: (0, E.Qn)(e3.ui_flags), ownerId: e3.owner_id, excludeFromConversationsList: e3.exclude_from_conversation_list, header: (0, k.f)(e3.header), footerNotice: R(e3.footer_notice), conversationEndedButton: (0, E.KW)(e3.conversation_ended_button), teamIntro: e3.team_intro, specialNotice: e3.special_notice, shouldIncludeInOpenInboundIds: e3.should_include_in_open_inbound_ids, salesforce_external_reference: e3.salesforce_external_reference, escalatedToSalesforce: e3.escalated_to_salesforce, poweredBy: (0, U.o)(e3.powered_by), title: e3.title }, null != e3.title_origin && { titleOrigin: e3.title_origin }, null != e3.handovered_to && { handoveredTo: e3.handovered_to }, { hitlPreviewReviewUrl: e3.hitl_preview_review_url }, void 0 !== e3.preview_skip_ahead && { previewSkipAhead: re(e3.preview_skip_ahead) });
    }
    function ae(e3) {
      const t3 = e3.conversation_message;
      return { author: (0, E.PS)(t3.author), body: fe(t3.blocks || [], t3.attachments || []), clientId: t3.client_assigned_uuid, createdAt: (0, m.kU)(t3.created_at), eventData: {}, form: t3.form ?? void 0, id: t3.id?.startsWith("message-") ? t3.id : `message-${t3.id}`, isMessage: true, messageType: le(t3), notificationType: he(t3.delivery_option), partType: "message", pointerSelector: t3.pointer_selector ?? void 0, reactionsReply: t3.reactions_reply ? (0, E.HC)(t3.reactions_reply) : void 0, replyOptions: t3.reply_options || [], replyType: t3.reply_type, seenState: ge(t3.seen_by_admin), sentAt: (0, m.kU)(t3.sent_at), showCreatedAt: t3.show_created_at, teamAuthor: (0, E.vJ)(e3), rulesetId: t3.google_analytics_identifier, uxStyle: (0, E.te)(t3.ux_style), metadata: (0, E.kN)(t3.metadata), skipUxStyleValidation: t3.skip_ux_style_validation };
    }
    function ce(e3) {
      let t3 = [];
      return e3.conversation_parts && (t3 = e3.conversation_parts.conversation_parts || e3.conversation_parts), t3.filter(((e4) => "lightweight_reply_user_response" !== e4.part_type)).map(de);
    }
    function de(e3) {
      return { author: e3.author ? { avatar: (0, E.KV)(e3.author.avatar), firstName: (0, E.eC)(e3.author.first_name), id: e3.author.id, initial: e3.author.initial, isAdmin: e3.author.is_admin, isBot: e3.author.is_bot, isSelf: e3.author.is_self, type: e3.author.is_admin ? "admin" : "user" } : void 0, body: fe(e3.blocks || [], e3.attachments || []), cmr: e3.cmr, clientId: e3.client_assigned_uuid, conversationRating: ye(e3), createdAt: (0, m.kU)(e3.created_at), createdAtWithPrecision: e3.created_at_with_precision ?? void 0, eventData: (0, E.$L)(e3.event_data, e3.part_type), form: e3.form ? (t3 = e3.form, Object.assign({}, t3, { disabledMessage: t3.disabled_message })) : void 0, id: e3.id, isMessage: false, messageType: le(e3), notificationType: he(e3.delivery_option), carousel: e3.carousel_content, cart: e3.cart_content, segments: e3.segments ?? e3.composable_search_content, calendarCard: e3.calendar_card_content, handoverCta: e3.handover_cta_content, handoverContextData: e3.handover_context_data, planData: e3.plan_data, partType: e3.part_type, replyOptions: e3.reply_options || [], seenState: ge(e3.seen_by_admin), showCreatedAt: true, sources: e3.sources, tokenSequenceIndex: 1e4 === e3.token_sequence_index ? void 0 : e3.token_sequence_index, uxStyle: (0, E.te)(e3.ux_style), metadata: (0, E.kN)(e3.metadata), answerFooter: e3.answer_footer && { text: e3.answer_footer.text, replyOptions: e3.answer_footer.reply_options }, finResponseType: e3.fin_response_type, finErrorType: e3.fin_error_type, isFinVoicePart: !!e3.fin_voice || void 0, finSignificantResponse: e3.fin_significant_response, skipUxStyleValidation: e3.skip_ux_style_validation, streamGroupId: e3.stream_group_id };
      var t3;
    }
    function ue(e3) {
      const { app: t3 } = e3, n3 = (function(e4) {
        return { anonymousInboundMessages: e4.inbound_lead_messaging || e4.inbound_lead_messaging_docs_site, aiTitles: e4.ai_titles, googleAnalytics: e4.google_analytics, hubspotInstalled: e4.hubspot_installed, inboundMessages: e4.inbound_messages, launcherDiscoveryMode: e4.launcher_discovery_mode, marketoEnrichmentInstalled: e4.marketo_enrichment_installed, singlePageAppRateLimiting: e4.single_page_app_rate_limiting, crossSiteCookies: e4.cross_site_cookies, cookieSecureFlag: e4.cookie_secure_flag, googleAnalytics4Integration: e4.google_analytics_4_integration, customerPrivacyPolicy: e4.customer_privacy_policy, disableFinImageReading: e4.disable_fin_image_reading, newMobileNotificationsEnabled: e4.new_mobile_notifications_enabled, delayTourRender: e4.delay_tour_render, disableTicketsAfterConversationEnd: e4.disable_tickets_after_conversation_end, nexusAbly: e4.nexus_ably, ablyMissedReplyRecovery: e4.ably_missed_reply_recovery, ablyWaitingReplyPoll: e4.ably_waiting_reply_poll, disableTicketEmailNotification: e4.disable_ticket_email_notification, mercuryUiChanges: e4.mercury_ui_changes, enableCustomEmojis: e4.enable_custom_emojis, newPrivacyPolicyLayout: e4.new_privacy_policy_layout, finLauncherDiscoveryMode: e4.fin_launcher_discovery_mode, asanaLimitUploadsTo5mb: e4.asana_limit_uploads_to_5mb, clientSideActions: e4.client_side_actions, urlBasedClientMatching: e4.url_based_client_matching, finSendCurrentPageData: e4.fin_send_current_page_data, finEcommerceSyncCart: e4.fin_ecommerce_sync_cart, finOnlyClickOutside: e4.fin_only_click_outside, carouselGridLayout: e4.carousel_grid_layout, fullPageShowTicketPill: e4.full_page_show_ticket_pill, messengerM7: e4.messenger_m7, messengerM7Tinted: e4.messenger_m7_tinted, messengerRichTextCode: e4.messenger_rich_text_code, finVoice: e4.fin_voice, successPlanRename: e4.success_plan_rename, messengerEmbeddedComposer: e4.messenger_embedded_composer, finSuccessAgent: e4.fin_success_agent, messengerErrorCallbacks: e4.messenger_error_callbacks, spotlightRightAlign: e4.spotlight_right_align, startConversationSkipsInboundSuggestions: e4.start_conversation_skips_inbound_suggestions, finSdrAvailabilityResult: e4.fin_sdr_availability_result, hidePageUrl: e4.hide_page_url, openConversationOnRefusedTrigger: e4.open_conversation_on_refused_trigger };
      })(e3.modules.features || e3.modules.messages.features), s3 = e3.modules?.home || {}, i2 = e3.modules.customization, r2 = e3.launcher_settings?.theme_mode || i2?.theme_mode;
      return { logoUrl: t3.messenger_logo_url, logoDarkUrl: i2?.messenger_logo_dark_url, isAudioEnabled: t3.audio_enabled || false, isDeveloperWorkspace: t3.developer_workspace || false, articleAutoReactionEnabled: t3.article_auto_reaction_enabled || false, isErrorReportingDisabled: e3.modules.error_reporting && e3.modules.error_reporting.disabled, isIntercomLinkEnabled: t3.show_powered_by, isOverrideSamplingEnabled: e3.modules.metrics && e3.modules.metrics.enabled, openConfig: { unifiedStyling: true, openTo: e3.open_config?.open_to, spaces: e3.open_config?.spaces ? e3.open_config?.spaces.map(((e4) => {
        const t4 = (0, b.K)(e4);
        return t4.badge && t4.badge.label && (t4.badge.label = Number(t4.badge.label)), t4;
      })) : [], userHasReceivedChecklists: e3.open_config?.user_has_received_checklists || false, userHasLiveNewsfeed: e3.open_config?.user_has_live_newsfeed || false, userHasTickets: e3.open_config?.user_has_tickets || false }, inboundConversationsDisabled: t3.inbound_conversations_disabled || false, conversationHistoryTtlDays: t3.conversation_history_ttl_days ?? void 0, smsEnabled: t3.sms_notifications_enabled || false, emailFollowUpsEnabled: false !== t3.email_follow_ups_enabled, hideReadReceipts: true === t3.hide_read_receipts, userConversationGifsEnabled: t3.user_conversation_gifs_enabled, userConversationEmojisEnabled: t3.user_conversation_emojis_enabled ?? true, customGoogleAnalyticsTrackerId: e3.modules.messages.google_analytics_tracking_id, selfServeSuggestionsMatch: t3.self_serve_suggestions_match || false, upfrontEmailCollectionSetting: t3.upfront_email_collection_setting, useCacheFor: t3.use_cache_for, originCookieDomain: e3.origin_cookie_domain, features: n3, helpCenterSiteUrl: t3.help_center_site_url || void 0, realtimeConfig: { endpoints: e3.modules.rtm.endpoints, options: e3.modules.rtm.options }, plugins: (a2 = e3.modules.plugins, Array.isArray(a2) ? a2.flatMap(((e4) => H(e4) ?? [])) : []), teamGreeting: t3.team_greeting, teamIntro: t3.team_intro, expectedResponseDelayTranslationKey: t3.expected_response_delay_translation_key, temporaryExpectationsMessage: t3.temporary_expectations_message, officeHoursResponse: t3.office_hours_response || void 0, launcherExpectedResponseDelayTranslationKey: t3.launcher_expected_response_delay_translation_key, name: t3.name, customFont: i2?.custom_font ? (0, b.K)(i2?.custom_font) : void 0, home: (0, b.K)(Object.assign({}, s3, { headerColors: i2?.header, themeMode: r2 })), themeMode: r2, localizedExpectedResponseDelayShortText: t3.localized_expected_response_delay_short_text, localizedExpectedResponseDelayLongText: t3.localized_expected_response_delay_long_text, ticketTerminology: (o2 = t3.ticket_terminology, "case" === o2 ? "case" : "ticket") };
      var o2, a2;
    }
    function le(e3) {
      if ("ticket_status_update" === e3.part_type || "ticket_state_updated_by_workflow" === e3.part_type) return "ticketStatusUpdate";
      if ("inline_answer" === e3.part_type) return "inlineAnswer";
      if ("relevant_articles" === e3.part_type) return "relevantArticles";
      if ("fin_answer" === e3.part_type) return "finAnswer";
      if ("finThought" === e3.part_type) return "finThought";
      if ("generated_plan" === e3.part_type) return "generatedPlan";
      if ("attribute_collector" === e3.part_type) return "attributeCollector";
      if ("merged_primary_conversation" === e3.part_type) return "mergedPrimaryConversation";
      if ("generic_handoff" === e3.part_type) return "genericHandoff";
      if ("composite" === e3.part_type) return "composite";
      if ("composable_search" === e3.part_type) return "composableSearch";
      if ("carousel" === e3.part_type) return "carousel";
      if ("calendar_card" === e3.part_type) return "calendarCard";
      if ("handover_cta" === e3.part_type) return "handoverCta";
      if ("handover_context" === e3.part_type) return "handoverContext";
      if (pe(e3, "link") || (function(e4, t4) {
        let n3 = true;
        return e4.blocks.forEach(((e5) => {
          e5.type !== t4 && (n3 = false);
        })), n3 && e4.blocks.length > 1;
      })(e3, "link")) return "link";
      if (pe(e3, "notificationChannelsCard")) return "notificationChannels";
      if (pe(e3, "conversationRating")) return "conversationRating";
      if (pe(e3, "ticket")) return "ticketCard";
      const t3 = ["chat", "post", "note", "video", "pointer"][e3.message_style];
      return t3 || void 0;
    }
    function pe(e3, t3) {
      const n3 = e3.blocks && 1 === e3.blocks.length && e3.blocks[0];
      return n3 && n3.type === t3;
    }
    function he(e3) {
      if (e3) return { badge: "badge", full: "full", summary: "snippet" }[e3];
    }
    function ge(e3) {
      return { unseen: "not-seen-yet", seen: "seen" }[e3] || "not-seen-yet";
    }
    function me(e3) {
      return { contact_role: "lead", user_role: "user", visitor_role: "visitor" }[e3];
    }
    function fe(e3, t3) {
      if ((function(e4) {
        return 1 === e4.length && "videoReply" === e4[0].type;
      })(e3)) return e3;
      if ((function(e4) {
        return 1 === e4.length && "videoFile" === e4[0].type;
      })(e3)) return (function(e4) {
        return [Object.assign({}, e4[0])];
      })(e3);
      const n3 = [];
      return (function(e4, t4) {
        const n4 = (function(e5) {
          return e5.flatMap(((e6) => "attachmentList" === e6.type ? e6.attachments.map(((e7) => e7.url)) : "image" === e6.type ? [e6.url] : []));
        })(e4).map(ve);
        return 0 === n4.length ? t4 : t4.filter(((e5) => n4.indexOf(ve(e5.url)) < 0));
      })(e3, t3).forEach(((e4) => {
        !(function(e5) {
          return e5.content_type.indexOf("image") >= 0;
        })(e4) ? n3.push((function(e5) {
          return { type: "attachmentList", attachments: [{ contentType: e5.content_type, name: e5.name, size: e5.size, url: e5.url }] };
        })(e4)) : n3.push((function(e5) {
          return { height: parseInt(e5.height, 10), type: "image", url: e5.url, width: parseInt(e5.width, 10) };
        })(e4));
      })), e3.concat(n3);
    }
    function ve(e3) {
      return e3.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, "").split("?")[0];
    }
    function ye(e3) {
      if ("conversationRating" !== le(e3)) return {};
      const { remark: t3, uuid: n3, block_rating: s3 } = e3.blocks[0];
      return { chosenRating: e3.blocks[0].rating_index, remark: t3, uuid: n3, blockRating: !!s3 };
    }
    function _e(e3) {
      return e3.map(((e4) => (function(e5) {
        return { id: e5.id, name: e5.name, attributes: be(e5.attributes), emoji: e5.emoji, archived: e5.archived, attributeValues: e5.attribute_values };
      })(e4)));
    }
    function be(e3) {
      return e3.map(((e4) => ("list" === e4.type && (e4.listOptions = e4.options.list_options), "files" === e4.type && (e4.limit = "single" === e4.identifier ? 1 : 10), { id: e4.id, name: e4.name, value: e4.value, description: e4.description, type: e4.type, listOptions: e4.listOptions, limit: e4.limit, required: e4.required, options: e4.options, identifier: e4.identifier, isControllingAttribute: e4.is_controlling_attribute })));
    }
    function Se(e3) {
      return e3 ? e3.map(((e4) => Object.assign({}, e4, { serialized_object: we(e4.ruleset_link_object_type, e4.serialized_object) }))) : [];
    }
    function we(e3, t3) {
      switch (e3) {
        case "inbound_trigger":
        case "inbound_custom_bot":
          return Ie(t3);
        case "messenger_trigger":
        case "button_custom_bot":
        case "triggerable_custom_bot":
          return (0, E.Gn)(t3);
        case "fin_skill":
          return (0, E.dV)(t3);
        default:
          return t3;
      }
    }
    function Ie(e3) {
      return e3 ? { suggestionParts: Ce(e3), composerDisabled: e3.composer_disabled, prompt: e3.prompt, rulesetId: e3.ruleset_id, suggestions: e3.suggestions.map(((e4) => (function(e5) {
        return { preAction: e5.pre_action, text: e5.text, uuid: e5.uuid };
      })(e4))), updatedAt: e3.updated_at, priority: e3.priority, snapshotId: e3.snapshot_id, welcomeParts: (t3 = e3.welcome_parts || [], t3.map(de)) } : null;
      var t3;
    }
    function Ae(e3) {
      return e3 ? { id: e3.id, parts: e3.parts, operator: (0, E.PS)(e3.operator) } : null;
    }
    function Ce({ parts: e3, operator: t3 }) {
      return e3 && t3 ? { parts: e3, operator: (0, E.PS)(t3) } : void 0;
    }
    function Ee(e3) {
      const t3 = (0, _.uE)(window);
      t3 && (e3.sdk_webview_platform = t3);
    }
    const Te = "Content-Disposition";
    function ke() {
      return `${(0, s2.zj)().api_base}/messenger/web/conversations/transcript`;
    }
    async function Oe(e3, t3) {
      const { response: n3, responseHeaders: s3 } = await a.A.post({ url: ke(), session: e3, params: { conversation_id: t3 }, responseHeaders: [Te] }), i2 = s3?.[Te] ?? "";
      return { blob: new Blob([String(n3)], { type: "text/plain" }), filename: /filename="([^"]+)"/.exec(i2)?.[1] };
    }
    function Re(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/custom_emojis`;
      return a.A.post({ url: t3, session: e3 });
    }
    function Me(e3) {
      return { cards: e3.cards.map(((e4) => {
        if ("messenger_app" === e4.type) return { type: e4.type, card_title: e4.card_title, uri: e4.fallback_url, canvas: e4.canvas, messengerAppId: e4.messenger_app_id, messengerCardId: e4.messenger_card_id };
        if ("recent_conversation" === e4.type) return { type: e4.type, card_title: e4.card_title, limit: e4.limit, conversations: e4.conversations.map(ie) };
        if ("recent_tickets" === e4.type && e4.tickets) return { type: e4.type, card_title: e4.card_title, tickets: e4.tickets.map(E.J1) };
        if ("new_conversation" === e4.type && e4.action) {
          const t3 = e4.action;
          return Object.assign({}, e4, { action: Object.assign({}, t3, { avatar_details: (0, O.p)(t3.avatar_details) }) });
        }
        return e4;
      })) };
    }
    function xe({ session: e3 }) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/extend_session`;
      return a.A.post({ url: t3, session: e3, params: {} });
    }
    function Ne(e3) {
      if (!Array.isArray(e3)) throw new Error("Invalid endpoints: expected an array");
      return e3.map(((e4) => {
        if (!e4 || "object" != typeof e4) throw new Error("Invalid endpoint: expected an object");
        const t3 = e4;
        return { endpoint: String(t3.endpoint || ""), fallback: Array.isArray(t3.fallback) ? t3.fallback.filter(((e5) => "string" == typeof e5)) : void 0, connectivityCheckUrl: t3.connectivity_check_url ? String(t3.connectivity_check_url) : void 0, wsConnectivityCheckUrl: t3.ws_connectivity_check_url ? String(t3.ws_connectivity_check_url) : void 0 };
      }));
    }
    function Pe(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/meeting/book`, r2 = { conversation_id: t3, start_time: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }
    function Le(e3, { conversationId: t3, partId: n3, productId: i2, variantId: r2, shopifyCartToken: o2 = null }) {
      const c2 = `${(0, s2.zj)().api_base}/messenger/web/ecommerce/cart/add`, d2 = Object.assign({ conversation_id: t3, part_id: n3, product_id: i2, variant_id: r2, quantity: 1 }, o2 ? { shopify_cart_token: o2 } : {});
      return a.A.post({ url: c2, session: e3, params: d2 });
    }
    function Ue(e3, t3, n3 = 0) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/meeting/availability`, r2 = { conversation_id: t3, month_offset: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }
    function je({ session: e3, token: t3, selector: n3, url: i2 }) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/element_picker/sessions/selector`, o2 = { token: t3, selector: n3, url: i2 };
      return a.A.post({ url: r2, session: e3, params: o2 });
    }
    function De({ token: e3, session: t3 }) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/session_recorder/sessions/validate`;
      return a.A.post({ url: n3, session: t3, params: { token: e3 }, returnStatusOnError: true });
    }
    function He({ uploadCredential: e3, session: t3 }) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/session_recorder/sessions/decline`;
      return a.A.post({ url: n3, session: t3, params: { upload_credential: e3 }, returnStatusOnError: true });
    }
    function Be(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/handover_cta_spawn`, r2 = { conversation_id: t3, conversation_part_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }
    const Fe = { addConversationRatingRemark: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/remark`, o2 = { remark: i2, rating_uuid: n3 };
      return a.A.post({ url: r2, session: e3, params: o2 }).then((() => {
      }));
    }, bookMeeting: Pe, addCarouselItemToCart: Le, getMeetingAvailability: Ue, buildBanner: E.Fy, buildComment: de, buildComposerSuggestions: Ie, buildBotIntro: Ae, buildTour: E.nf, changeConversationRatingIndex: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/rate`, o2 = { rating_index: i2, rating_uuid: n3 };
      return a.A.post({ url: r2, session: e3, params: o2 }).then((() => {
      }));
    }, collectEmailFromBanner: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/collect_email`, o2 = Object.assign({ email: i2 }, (0, E.Lo)(n3));
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, completeTour: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/complete`, r2 = (0, E.Pc)(n3);
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, createArticleReaction: function(e3, t3, n3, i2 = false, r2 = null, o2, c2 = "help_center", d2 = null) {
      const u2 = `${(0, s2.zj)().api_base}/messenger/web/articles/${t3}/react`, l2 = { reaction_index: n3, allow_auto_responses: i2, article_content_id: r2, article_channel: c2, article_source: d2, help_center_id: o2 };
      return a.A.post({ url: u2, session: e3, params: l2 }).then((() => {
      }));
    }, createComment: function(e3, t3, n3, i2, c2, d2, u2, l2 = {}) {
      const p2 = l2.lastAdminPartCreatedAt || null, h2 = l2.nexusConnectionStatus || null, g2 = l2.partIds || null, m2 = l2.lastAdminPartId || null, f2 = l2.lastAdminPartClientUuid || null, v2 = l2.currentPageData || null, y2 = l2.composerSuggestionItem || null, _2 = l2.planStepId || null, b2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/reply`;
      let S2 = (0, E.Ku)({ blocks: i2, createdAt: c2, clientId: n3, email: u2 });
      y2 && (S2 = Object.assign({}, S2, { smart_suggestion: JSON.stringify(y2) })), p2 && g2 && (S2 = Object.assign({}, S2, { last_admin_part_created_at: p2, last_admin_part_id: m2, last_admin_part_client_uuid: f2, part_ids: g2.toString() })), h2 && (S2 = Object.assign({}, S2, { nexus_connection_status: JSON.stringify(Object.assign({}, h2, { globalConnectionState: window.nexusConnectionState })) })), v2 && (S2 = Object.assign({}, S2, { current_page_data: JSON.stringify(v2) })), _2 && (S2 = Object.assign({}, S2, { plan_step_id: _2 }));
      const w2 = Object.assign({ url: b2, session: e3, params: S2, headers: { "X-CONTINUE-INTERCOM-TRACE": "true" }, timeout: 2e4 }, $()), I2 = (e4) => Object.assign({}, de(e4), { clientId: n3 });
      if (j.f.isEnabled()) {
        const e4 = new j.f("reply", t3);
        return e4.setAttributes({ "nexus.connection_state": window.nexusConnectionState }), r._.with(o.u.setSpan(r._.active(), e4.getFirstTokenSpan()), (() => a.A.post(w2).then(((n4) => (e4.setCommentCreatedAt(t3, n4.created_at), I2(n4))))));
      }
      return a.A.post(w2).then(I2);
    }, createConversation: function(e3, { blocks: t3, createdAt: n3, email: c2, composerSuggestions: d2, selfServeSuggestionsMatch: u2, resolutionBotBehaviorVersionId: l2, botIntro: p2, currentUrl: h2, startedFromSearchBrowse: g2 = false, messengerOpenRequestId: m2 = null, customAttributes: f2 = null, clientId: v2 = null, currentPageData: y2 = null, roleMatchingData: _2, shopifyCartToken: b2 = null, composerSuggestionItem: S2 = null, fromBookMeetingButton: w2 = false, via: I2 = null }) {
      const C2 = `${(0, s2.zj)().api_base}/messenger/web/messages`;
      let T2 = (0, E.Ku)({ blocks: t3, createdAt: n3, clientId: v2 || (0, i.l)(), email: c2, composerSuggestions: d2, selfServeSuggestionsMatch: u2, botIntro: p2, resolutionBotBehaviorVersionId: l2, startedFromSearchBrowse: g2, messengerOpenRequestId: m2, customAttributes: f2, via: I2 });
      S2 && (T2 = Object.assign({}, T2, { smart_suggestion: JSON.stringify(S2) })), y2 && (T2 = Object.assign({}, T2, { current_page_data: JSON.stringify(y2) })), _2 && (T2 = Object.assign({}, T2, { role_matching_data: JSON.stringify(_2) })), b2 && (T2 = Object.assign({}, T2, { shopify_cart_token: b2 })), w2 && (T2 = Object.assign({}, T2, { from_book_meeting_button: "true" }));
      const k2 = A();
      k2 && (T2 = Object.assign({}, T2, { browser_tz: k2 }));
      const O2 = Object.assign({ url: C2, session: e3, params: T2, headers: { "X-CONTINUE-INTERCOM-TRACE": "true" } }, $());
      if (h2 && (O2.currentUrl = h2), j.f.isEnabled()) {
        const e4 = new j.f("create_conversation");
        return e4.setAttributes({ "nexus.connection_state": window.nexusConnectionState }), r._.with(o.u.setSpan(r._.active(), e4.getFirstTokenSpan()), (() => a.A.post(O2).then(((t4) => (e4.setCommentCreatedAt(t4.id, t4.conversation_parts[0]?.created_at), ie(t4))))));
      }
      return a.A.post(O2).then(ie);
    }, createEvent: function(e3, t3, n3, i2 = false) {
      if (i2) return G(e3, t3, n3).then((() => {
      }));
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/events`, o2 = { event_name: t3, metadata: n3 }, d2 = { event_list: JSON.stringify({ data: [o2] }) };
      return (0, c.qN)((() => a.A.post({ url: r2, session: e3, params: d2, returnStatusOnError: true })), "events").then(((e4) => {
        if (!(0, h.I)(e4)) return (function(e5) {
          const { banner: t4, custom_bot: n4, client_matches: s3, tour: i3, survey: r3, nudge: o3 } = e5[0];
          return { banner: t4 ? (0, E.Fy)(t4) : t4, customBot: n4 ? ie(n4) : n4, clientsideRulesetConditions: Se(s3 || []), tour: i3 ? (0, E.nf)(i3) : i3, survey: r3 ? (0, E.Hd)(r3) : r3, nudge: o3 ? (0, E._J)(o3) : o3 };
        })(e4);
      }));
    }, createMetrics: function(e3, t3, n3 = [], r2 = [], o2 = [], c2 = false) {
      const d2 = `${(0, s2.zj)().api_base}/messenger/web/metrics`, u2 = (0, i.l)(), l2 = (function(e4, t4, n4, s3) {
        return { metrics: JSON.stringify(e4), logs: JSON.stringify(t4), op_metrics: JSON.stringify(n4), hc_metrics: JSON.stringify(s3) };
      })(t3.map(((e4) => Object.assign({}, e4, { metadata: Object.assign({}, e4.metadata || {}, { http_request_id: u2 }) }))), n3, r2, o2);
      return c2 ? a.A.sendBeacon({ url: d2, session: e3, params: l2, shouldSetUserData: false }) : a.A.fetch({ url: d2, session: e3, params: l2, shouldSetUserData: false, keepalive: true }).then((() => {
      }));
    }, createOrUpdateUser: function(e3, t3 = {}, n3, s3, i2, r2, o2 = false, c2 = false, d2, u2 = false) {
      t3 = F({}, t3), void 0 !== n3 && (t3.anonymous_email = n3);
      const p2 = { source: i2, sampling: c2 };
      return void 0 !== s3 && (p2._intercomEncryptedPayload = s3), (h2 = e3?.appId, { post: (e4, t4) => l(h2, ((n4, s4) => a.A.post(Object.assign({}, t4, { url: n4 + e4, params: Object.assign({}, t4.params, s4) })))) }).post("/messenger/web/ping", Object.assign({ session: e3, params: p2, customAttributes: t3, internal: r2, isIntersectionBooted: o2, anonymousSessionDuration: d2 }, u2 ? { returnStatusOnError: u2 } : {})).then(((e4) => {
        const { errors: t4 } = e4;
        return t4 ? { errors: t4 } : void 0 === e4?.user ? { errors: [{ code: "ping_returned_no_user" }] } : (function(e5) {
          const { user: t5 } = e5;
          e5.active_tour && (0, y.k7)("Tour attempting to resume from ping", e5.active_tour);
          return { id: t5.id, activeCompanyId: t5.active_company_id || "-1", activeTour: (0, E.nf)(e5.active_tour), anonymousId: t5.anonymous_id, anonymousSession: e5.anonymous_session, app: ue(e5), articleConversationId: JSON.stringify(e5.article_conversation_id), banners: (0, E.o8)(e5.banners), cdasBreachingLimit: e5.cdas_breaching_limit || [], checklists: C(e5.checklists), clientsideRulesetConditions: Se(e5.client_matches), requiresCookieConsent: t5.requires_cookie_consent, countryCode: t5.country_code, hasConversations: false !== t5.has_conversations, identityVerificationReady: e5.identity_verification_ready, identityVerified: e5.identity_verified, launcherSettings: (0, b.K)(e5.launcher_settings), lastContactedAt: t5.last_contacted_at, locale: t5.locale, newConversationComposerState: (0, E.kG)(e5?.composer_state), notificationLinkConversationId: e5.notification_link_conversation_id, notificationLinkWithoutConversation: e5.notification_link_without_conversation ?? false, phoneNumber: t5.phone_number, role: me(t5.role), unreadConversationIds: e5.unread_conversation_ids?.map(((e6) => e6.toString())), unreadDismissedConversationIds: e5.unread_dismissed_conversation_ids?.map(((e6) => e6.toString())), unreadNewsItemsCount: e5.unread_news_items_count, unreadTicketsCount: e5.unread_tickets_count, lastUnreadNewsItemId: e5.last_unread_news_item_id, newsfeedLastVisit: e5.newsfeed_last_visit ? (0, m.kU)(e5.newsfeed_last_visit) : void 0, userSuppliedEmail: t5.anonymous_email, newSession: t5.new_session, searchRequiredBeforeConversation: t5.help_center_require_search, survey: (0, E.Hd)(e5.survey), tooltipGroups: (0, E.Um)(e5.tooltip_groups), preventMultipleInboundConversation: t5.prevent_multiple_inbound_conversation, testAssignments: t5.user_assignments, newsfeedId: e5.newsfeed_id, sessionExpiry: e5.session_expiry, jwtExpired: e5.jwt_expired };
        })(e4);
      }));
      var h2;
    }, createPageViewEvent: async function({ currentUrl: e3, session: t3 }) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/page_view_events`;
      return await a.A.post({ url: n3, currentUrl: e3, session: t3 });
    }, createReaction: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/react`, r2 = { reaction_index: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 }).then((() => {
      }));
    }, createUpload: async function(e3, t3, n3, s3) {
      try {
        return await J(e3, t3, t3.name, n3, s3);
      } catch (i2) {
        if (!((e4, t4, n4) => e4 instanceof UploadRequestError && (0 === e4.status || 400 === e4.status && /POST requires exactly one file upload|EntityTooSmall/.test(e4.responseText)) && t4.size <= 52428800 && !n4?.aborted)(i2, t3, s3)) throw K(i2, t3), i2;
        try {
          const r2 = await ((e4, t4) => new Promise(((n4, s4) => {
            const i3 = new FileReader(), r3 = () => {
              i3.abort(), s4(new Error("Upload aborted"));
            };
            if (t4?.aborted) return r3();
            t4?.addEventListener("abort", r3, { once: true }), i3.onload = () => {
              t4?.removeEventListener("abort", r3), n4(i3.result);
            }, i3.onerror = () => {
              t4?.removeEventListener("abort", r3), s4(i3.error);
            }, i3.readAsArrayBuffer(e4);
          })))(t3, s3);
          if (s3?.aborted) throw new Error("Upload aborted");
          if (0 === r2.byteLength) throw i2;
          (0, S.sq)("messenger_upload", { upload_state: "buffered_retry" }, true);
          const o2 = await J(e3, new Blob([r2], { type: t3.type }), t3.name, n3, s3);
          return (0, S.sq)("messenger_upload", { upload_state: "buffered_retry_succeeded" }, true), o2;
        } catch (e4) {
          if (s3?.aborted) throw e4;
          throw e4 instanceof UploadRequestError ? K(e4, t3) : K(i2, t3, e4), e4;
        }
      }
    }, createUploadPolicy: function(e3, t3, n3 = {}) {
      const { dimensions: i2 } = n3, r2 = `${(0, s2.zj)().api_base}/messenger/web/uploads`, o2 = void 0 !== i2?.width && void 0 !== i2?.height, c2 = { include_metadata: true, upload: JSON.stringify(Object.assign({ original_filename: (0, g.W$)(t3.name), size_in_bytes: t3.size, content_type: t3.type }, o2 && { width: i2.width, height: i2.height })) };
      return a.A.post({ url: r2, session: e3, params: c2 }).then(E.oF);
    }, clickBanner: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/click`, r2 = (0, E.Lo)(n3);
      return "fetch" in window ? a.A.fetch({ url: i2, session: e3, params: r2, keepalive: true }) : a.A.post({ url: i2, session: e3, params: r2 });
    }, dismissBanner: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/dismiss`, r2 = (0, E.Lo)(n3);
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, dismissNotifications: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/conversations/dismiss`, i2 = { conversation_ids: t3 };
      return a.A.post({ url: n3, session: e3, params: i2 }).then((() => {
      }));
    }, setUserAuthTokens: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/user_auth_tokens`, i2 = { auth_tokens: JSON.stringify(t3) };
      return a.A.post({ url: n3, session: e3, params: i2 }).then((() => {
      }));
    }, fetchBannerView: function(e3, t3, n3 = {}) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/fetch`, r2 = { event_metadata: JSON.stringify(n3) };
      return a.A.post({ url: i2, session: e3, params: r2 }).then(((e4) => (0, E.Fy)(e4.banner)));
    }, fetchChecklist: function({ session: e3, rulesetId: t3, triggerMethod: n3 } = {}) {
      if (e3) {
        (0, v.C2)("Attempting to fetch checklist with session data.");
        const i2 = { trigger_method: n3 };
        return a.A.post({ url: `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/fetch`, session: e3, params: i2 }).then(((e4) => C([e4.checklist])[0]));
      }
    }, fetchCrossDomainToken: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/cross_domain_token`, i2 = { audience: t3 };
      return a.A.post({ url: n3, session: e3, params: i2, headers: { "X-Intercom-XD-Request": "1" } }).then((({ xd_token: e4, expires_at: t4 }) => {
        if ("string" != typeof e4 || 0 === e4.length) throw new Error("invalid xd_token response");
        return { xdToken: e4, expiresAt: t4 };
      }));
    }, fetchMessengerSheetData: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/sheets/open`, o2 = { action_id: n3, uri: t3, values: JSON.stringify(i2) };
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, fetchMessengerSheetDataWithToken: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/messenger_card_view/open_sheet`, r2 = { action_id: t3, token: e3, values: JSON.stringify(n3) };
      return a.A.post({ url: i2, params: r2 });
    }, fetchSurvey: function({ session: e3, rulesetId: t3, triggerMethod: n3, isPreview: i2, token: r2 } = {}) {
      if (!e3 && !r2) return (0, f.Sc)("A session or a token must be supplied when fetching a survey"), Promise.reject("missing_session_and_token");
      if (e3) {
        (0, f.Sc)("Attempting to fetch survey with session data.");
        const r3 = { trigger_method: n3, is_preview: i2 };
        return a.A.post({ url: `${(0, s2.zj)().api_base}/messenger/web/surveys/${t3}/fetch`, session: e3, params: r3 }).then(((e4) => (0, E.Hd)(e4.survey)));
      }
    }, fetchActiveSurveyProgress: function({ session: e3, entityId: t3, entityType: n3 } = {}) {
      const i2 = { entity_id: t3, entity_type: n3 }, r2 = `${(0, s2.zj)().api_base}/messenger/web/surveys/fetch_active_survey`;
      if (e3) return (0, f.Sc)(`Attempting to fetch active survey progress with id ${t3}`), a.A.post({ url: r2, session: e3, params: i2 }).then(((e4) => (0, E.Hd)(e4.survey)));
    }, fetchSurveyForPreview: function({ session: e3, surveyId: t3 } = {}) {
      const n3 = { survey_id: t3 }, i2 = `${(0, s2.zj)().api_base}/messenger/web/surveys/fetch_for_preview`;
      if (e3) return (0, f.Sc)(`Attempting to fetch survey with survey id ${t3} for preview`), a.A.post({ url: i2, session: e3, params: n3, returnStatusOnError: true }).then(((e4) => (0, E.Hd)(e4.survey)));
    }, fetchSurveyFromSnippet: function({ session: e3, surveyId: t3, token: n3 } = {}) {
      return e3 || n3 ? e3 ? ((0, f.Sc)("Attempting to fetch survey from snippet with session data."), a.A.post({ url: `${(0, s2.zj)().api_base}/messenger/web/surveys/${t3}/fetch_from_snippet`, session: e3, params: {} }).then(((e4) => (0, E.Hd)(e4.survey)))) : void 0 : ((0, f.Sc)("A session or a token must be supplied when fetching a survey"), Promise.reject("missing_session_and_token"));
    }, fetchTour: function({ session: e3, tourId: t3, token: n3 } = {}) {
      if (!e3 && !n3) return (0, y.k7)("A session or a token must be supplied when fetching a tour"), Promise.reject("missing_session_and_token");
      if (e3) return (0, y.k7)("Attempting to fetch tour with session data."), a.A.post({ url: `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/fetch`, session: e3 }).then(E.nf);
      {
        (0, y.k7)("Attempting to fetch tour for messenger card in fallback state.");
        const e4 = { token: n3 };
        return a.A.post({ url: `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/fetch_with_token`, params: e4 }).then(E.nf);
      }
    }, fireComposerSuggestion: function(e3, { conversationId: t3, suggestion: n3, clientId: i2, botIntro: r2, resolutionBotBehaviorVersionId: o2, articleUrl: c2 = null, snapshotId: d2 = null }) {
      const u2 = t3 ? `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/reply` : `${(0, s2.zj)().api_base}/messenger/web/messages`, l2 = { composer_suggestion: JSON.stringify(n3), client_assigned_uuid: i2 };
      if (t3) l2.conversation_id = t3;
      else {
        const e4 = A();
        e4 && (l2.browser_tz = e4);
      }
      r2 && (l2.bot_intro = r2), o2 && (l2.resolution_bot_behavior_version_id = o2), c2 && (l2.search_browse = true), d2 && (l2.snapshot_id = d2);
      const p2 = a.A.post(Object.assign({ url: u2, session: e3, params: l2, currentUrl: c2 }, $()));
      return t3 ? p2.then(de) : p2.then(ie);
    }, fireTrigger: function(e3, { triggerId: t3, clientAssignedUUID: n3, finSkillId: i2 }) {
      const r2 = i2 ? `${(0, s2.zj)().api_base}/messenger/web/triggers/fire` : `${(0, s2.zj)().api_base}/messenger/web/triggers/${t3}/fire`, o2 = Object.assign({ client_assigned_uuid: n3 }, i2 && { fin_skill_id: i2 });
      return a.A.post(Object.assign({ url: r2, session: e3, params: o2 }, $()));
    }, getArticle: function(e3, t3, n3, i2 = false, r2, o2) {
      const c2 = `${(0, s2.zj)().api_base}/messenger/web/articles/${t3}`, d2 = (function(e4, t4, n4, s3) {
        const i3 = { conversation_id: e4, browse_mode: t4 };
        return n4 && (i3.help_center_id = n4), s3 && (i3.lang = s3), i3;
      })(n3, i2, r2, o2);
      return a.A.post(Object.assign({ url: c2, session: e3, params: d2 }, $())).then(E.rm);
    }, getArticleByURL: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/articles/url`, r2 = { url: t3, help_center_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 }).then(E.rm);
    }, getArticleReaction: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/articles/get_reaction`, o2 = { article_id: t3, article_content_id: n3 };
      a.A.post({ url: r2, session: e3, params: o2 }).then(((e4) => {
        e4 ? i2(null, e4) : i2();
      })).catch(((e4) => {
        i2(e4);
      }));
    }, getCardView: function(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/messenger_card_view/`, n3 = { token: e3 };
      return a.A.post({ url: t3, params: n3 });
    }, getConversation: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}`, { selfServeSuggestionsMatch: r2, clientAssignedUuid: o2, requestOrigin: c2 } = n3, d2 = n3.nexusConnectionStatus || {}, u2 = c2 === z;
      let l2 = Object.assign({}, r2 && { self_serve_suggestions_match: r2 }, o2 && { client_assigned_uuid: o2 }, c2 && { request_origin: c2 }, u2 && { sync: u2 });
      return u2 && (l2 = Object.assign({}, l2, { nexus_connection_status: JSON.stringify(Object.assign({}, d2, { globalConnectionState: window.nexusConnectionState })), last_admin_part_created_at: n3.lastAdminPartCreatedAt, last_admin_part_id: n3.lastAdminPartId })), a.A.post({ url: i2, session: e3, params: l2, returnStatusOnError: true }).then(ie);
    }, getConversationTranscriptURL: ke, getConversations: function(e3, { source: t3, page: n3, perPage: i2, selfServeSuggestionsMatch: r2 }) {
      const o2 = `${(0, s2.zj)().api_base}/messenger/web/conversations`, c2 = { page: n3, per_page: i2, source: t3, self_serve_suggestions_match: r2 };
      return a.A.post(Object.assign({ url: o2, session: e3, params: c2 }, $())).then(ee);
    }, getHomeData: function(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/home`;
      return a.A.post(Object.assign({ url: t3, session: e3 }, $())).then(Me);
    }, getMessengerCanvasContentWithToken: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/messenger_card_view/live_content`, i2 = { token: e3, canvas_id: t3 };
      return a.A.post({ url: n3, params: i2 }).then(((e4) => Object.assign(e4, { id: t3 })));
    }, getMessengerCanvasWithContent: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/messenger_cards/content`, r2 = { canvas_id: t3, uri: n3 };
      return Ee(r2), a.A.post({ url: i2, session: e3, params: r2 }).then(((e4) => Object.assign(e4, { id: t3 })));
    }, getUnreadConversations: function(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/conversations/unread`;
      return a.A.post({ url: t3, session: e3 }).then(te);
    }, markConversationAsRead: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/read`;
      return a.A.post({ url: n3, session: e3 }).then(ie);
    }, outboundPreview: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/custom_bots/${t3}/outbound_preview`;
      return a.A.post({ url: n3, session: e3 });
    }, workflowPreview: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/workflows/${t3}/build_preview`;
      return a.A.post({ url: n3, session: e3 }).then(se);
    }, progressTour: function(e3, t3, n3, i2) {
      const r2 = Object.assign({ step_id: n3 }, (0, E.Pc)(i2));
      return a.A.fetch({ url: `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/progress`, session: e3, params: r2, keepalive: true });
    }, quickReply: function(e3, t3, n3, i2, c2) {
      const d2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/quick_reply`, u2 = (0, E.I5)(n3, i2, c2), l2 = Object.assign({ url: d2, session: e3, params: u2, headers: { "X-CONTINUE-INTERCOM-TRACE": "true" } }, $());
      if (j.f.isEnabled()) {
        const e4 = new j.f("quick_reply");
        return e4.setAttributes({ "nexus.connection_state": window.nexusConnectionState }), r._.with(o.u.setSpan(r._.active(), e4.getFirstTokenSpan()), (() => a.A.post(l2).then(((n4) => (e4.setCommentCreatedAt(t3, n4.created_at), de(n4))))));
      }
      return a.A.post(l2).then(de);
    }, reactToBanner: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/react`, o2 = Object.assign({ reaction: i2 }, (0, E.Lo)(n3));
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, recordInteractions: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/record_interactions`, r2 = { interactions: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 }).then((() => {
      }));
    }, recordNewsItemReaction: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/news/${t3}/react`, r2 = { reaction_index: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, recordSmartSuggestionImpressions: function(e3, t3) {
      if (0 === t3.length) return Promise.resolve();
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/smart_suggestion_impressions`, i2 = { group_uuids: t3 };
      return a.A.sendBeacon({ url: n3, session: e3, params: i2 }).then((() => {
      }), (() => {
      }));
    }, recordTourFailure: function(e3, t3, n3, i2, r2, o2) {
      const c2 = `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/record_failure`, d2 = { failed_selector: i2, failure_url: r2, tour_step_id: n3 }, u2 = Object.assign(d2, (0, E.Pc)(o2));
      return a.A.post({ url: c2, session: e3, params: u2 });
    }, rulesetConditionSatisfied: function(e3, t3, n3, i2, r2, o2, c2, d2, u2) {
      const l2 = `${(0, s2.zj)().api_base}/messenger/web/rulesets/${t3}/match`, p2 = { user_id: i2, company_id: r2, ruleset_link_id: n3, predicates: JSON.stringify(o2) };
      return c2 && (p2.checkpoint_id = c2), d2 && (p2.notification_record_id = d2), u2 && (p2.extra_context = JSON.stringify(u2)), a.A.post({ url: l2, session: e3, params: p2 }).then(((e4) => {
        let { custom_bot: t4, composer_suggestions: n4, predictive_answers_suggestions: s3 } = e4, i3 = (function(e5, t5) {
          if (null == e5) return {};
          var n5 = {};
          for (var s4 in e5) if ({}.hasOwnProperty.call(e5, s4)) {
            if (-1 !== t5.indexOf(s4)) continue;
            n5[s4] = e5[s4];
          }
          return n5;
        })(e4, B);
        return Object.assign({}, i3, { customBot: t4, composerSuggestions: Ie(n4), answerbotPredictiveContexts: s3 });
      }));
    }, searchGifs: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/gifs`, i2 = { query: t3 };
      return a.A.post({ url: n3, session: e3, params: i2 });
    }, sendBeaconEvent: G, snoozeContentObjectInstance: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/snooze`, o2 = { object_type: t3, object_id: n3, instance_id: i2 };
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, spawnHandoverConversation: Be, startConversationFromSuggestion: function(e3, { suggestionUuid: t3, clientAssignedUUID: n3, selfServeSuggestionsMatch: i2, articleUrl: r2 = null, messengerOpenRequestId: o2 = null, customAttributes: c2 = null }) {
      const d2 = `${(0, s2.zj)().api_base}/messenger/web/custom_bots/trigger_inbound_conversation`, u2 = { id: t3, client_assigned_uuid: n3, self_serve_suggestions_match: i2 };
      return r2 && (u2.search_browse = true), o2 && (u2.messenger_open_request_id = o2), c2 && (u2.custom_attributes = JSON.stringify(c2)), a.A.post(Object.assign({ url: d2, session: e3, params: u2, currentUrl: r2 }, $())).then(ie);
    }, stopTour: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/stop`, r2 = (0, E.Pc)(n3);
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, submitSurvey: function(e3, t3, n3, i2, r2, o2) {
      const c2 = `${(0, s2.zj)().api_base}/messenger/web/surveys/${t3}/submit`, d2 = { survey_progress_id: n3, current_step_id: i2, responses: JSON.stringify(r2), is_preview: o2 };
      return a.A.post({ url: c2, session: e3, params: d2, returnStatusOnError: true });
    }, dismissSurvey: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/surveys/${t3}/dismiss`, o2 = { survey_progress_id: n3, is_preview: i2 };
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, recordViewedStat: (e3, t3, n3) => {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/view`, r2 = { checklist_progress_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, recordTaskView: (e3, t3, n3, i2) => {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/view_task`, o2 = { checklist_progress_id: n3, checklist_task_id: i2 };
      return a.A.post({ url: r2, session: e3, params: o2 });
    }, recordActionClick: (e3, t3, n3, i2) => {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/action_click`, o2 = { checklist_progress_id: n3, checklist_task_id: i2 };
      return a.A.fetch({ url: r2, session: e3, params: o2, method: "POST", keepalive: true });
    }, resetTour: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/tours/${t3}/reset`;
      return a.A.post({ url: n3, session: e3 });
    }, resolveChecklists: (e3) => {
      const { checklistProgressIds: t3, session: n3 } = e3, i2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/resolve`, r2 = { checklist_progress_ids: t3 };
      return a.A.post({ url: i2, session: n3, params: r2 });
    }, searchArticles: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/articles/search`, i2 = { phrase: t3 };
      return a.A.post({ url: n3, session: e3, params: i2 }).then(E.yW);
    }, submitMessengerCardAction: function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/messenger_cards`, o2 = { action_id: n3, uri: t3, values: JSON.stringify(i2) };
      return Ee(o2), a.A.post({ url: r2, session: e3, params: o2 });
    }, submitMessengerCardActionWithToken: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/messenger_card_view/submit`, r2 = { action_id: t3, token: e3, values: JSON.stringify(n3) };
      return a.A.post({ url: i2, params: r2 });
    }, submitSheet: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/sheets/submit`, r2 = { uri: t3, sheet_values: JSON.stringify(n3) };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, submitSheetWithToken: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/messenger_card_view/submit_sheet`, i2 = { token: e3, sheet_values: JSON.stringify(t3) };
      return a.A.post({ url: n3, params: i2 });
    }, transcribeAudio: Q, connectFinVoice: Z, triggerTransitions: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/operator/trigger`, r2 = (0, E.Xl)(t3, n3);
      return a.A.post({ url: i2, session: e3, params: r2 }).then(ie);
    }, updateConversationForm: function(e3, t3, n3, i2, r2, o2) {
      const c2 = o2 ? { identifier: i2, value: r2, conversation_part_id: n3, upfront_email_collection: o2 } : { identifier: i2, value: r2, conversation_part_id: n3 }, d2 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/form`, u2 = { form_params: JSON.stringify(c2) };
      return a.A.post({ url: d2, session: e3, params: u2 }).then(ie);
    }, updatePhoneNumber: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/apps/${e3.appId}/notification_channels/phone_number`, i2 = { phone_number: t3 };
      return a.A.post({ url: n3, session: e3, params: i2 });
    }, visitorAutoMessageConditionSatisfied: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/messages/${t3.id}/match`, i2 = { predicates: JSON.stringify(t3.predicates) };
      return a.A.post({ url: n3, session: e3, params: i2 }).then(((e4) => {
        if (!(0, h.I)(e4)) return ie(e4);
      }));
    }, createTicket: function(e3, { ticketTypeId: t3, conversationId: n3, attributes: i2 = [] }) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/tickets/create`, o2 = { type_id: t3, attributes: JSON.stringify(i2) };
      return n3 && (o2.conversation_id = n3), a.A.post({ url: r2, session: e3, params: o2 }).then(E.J1);
    }, fetchNewsItemsInNewsfeed: function(e3, t3, n3 = 1) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/news`, r2 = { newsfeed_id: t3, page: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 }).then(((e4) => ({ nextPage: e4.next_page, newsItems: e4.news_items ? (0, E.IF)(e4.news_items) : (0, E.IF)(e4) })));
    }, notifyNewsfeedVisit: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/news/visit`, i2 = { newsfeed_id: t3 };
      return a.A.post({ url: n3, session: e3, params: i2 });
    }, postForLauncherSettings: async function({ session: e3 }) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/launcher_settings`, n3 = await a.A.post({ url: t3, session: e3 });
      return (0, b.K)(n3);
    }, fetchTooltips: function({ session: e3, customAttributes: t3 }) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/embedded/content`;
      return a.A.post({ url: n3, session: e3, params: {}, customAttributes: t3 });
    }, markTooltipViewed: function(e3, t3, n3) {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/tooltips/${t3}/viewed`, r2 = { tooltip_group_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, buildTooltipGroups: E.Um, buildTooltipGroup: E.Hf, fetchNewsItemDetails: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/news/${t3}`;
      return a.A.post({ url: n3, session: e3 }).then(((e4) => (0, E.bY)(e4)));
    }, getTicketTypes: function(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/tickets/types`;
      return a.A.post({ url: t3, session: e3 }).then(_e);
    }, getTickets: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/tickets`, i2 = {};
      return t3 && (i2.page = t3), a.A.post({ url: n3, session: e3, params: i2 }).then(E.SY);
    }, getTicketsContent: function(e3) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/tickets_content`;
      return a.A.post({ url: t3, session: e3 }).then((({ tickets_portal_url: e4, conversations_portal_url: t4 }) => ({ ticketsPortalUrl: e4 || null, conversationsPortalUrl: t4 || null })));
    }, getTicketDetails: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/tickets/${t3}`;
      return a.A.post(Object.assign({ url: n3, session: e3 }, $())).then(E.J1);
    }, completeChecklistTask: (e3) => {
      const { checklistId: t3, checklistProgressId: n3, taskId: i2, session: r2 } = e3, o2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/complete_task`, c2 = { checklist_progress_id: n3, task_id: i2 };
      return a.A.post({ url: o2, session: r2, params: c2 });
    }, buildChecklists: C, loadChecklists: (e3) => {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/checklists/list`;
      return a.A.post({ url: t3, session: e3 });
    }, dismissChecklistNotification: (e3, t3, n3) => {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/dismiss_notification`, r2 = { checklist_progress_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, updateChecklistNotificationDetails: (e3, t3, n3) => {
      const i2 = `${(0, s2.zj)().api_base}/messenger/web/checklists/${t3}/update_notification_details`, r2 = { checklist_progress_id: n3 };
      return a.A.post({ url: i2, session: e3, params: r2 });
    }, markTicketAsRead: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/tickets/${t3}/read`;
      return a.A.post({ url: n3, session: e3 });
    }, joinConversation: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/conversations/${t3}/join`;
      return a.A.post({ url: n3, session: e3 }).then(ie);
    }, fetchBannerPreview: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/banners/${t3}/fetch_preview`;
      return a.A.post({ url: n3, session: e3 }).then(((e4) => (0, E.Fy)(e4.banner)));
    }, fetchPostPreview: function(e3, t3) {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/messages/${t3}/post_preview`;
      return a.A.post({ url: n3, session: e3 }).then(((e4) => e4));
    }, sendMessengerOpen: T.WF, fetchNewConversationContent: T.zR, getTicketForm: async function(e3, t3, n3, i2) {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/tickets/ticket_form`, o2 = Object.assign({ ticket_type_id: t3, attributes: JSON.stringify(n3) }, i2 && { updated_attribute_id: i2 });
      return (function(e4) {
        return { ticketTypeId: e4.ticket_type_id, name: e4.name, formFields: be(e4.form_fields) };
      })(await a.A.post({ url: r2, session: e3, params: o2 }));
    }, extendAnonymousSession: xe, authorizeRealtime: async function({ session: e3 }) {
      const t3 = `${(0, s2.zj)().api_base}/rtm/authorize`, n3 = await a.A.post({ url: t3, session: e3, params: {} });
      return { token: String(n3.token) };
    }, getRealtimeConfig: async function({ session: e3 }) {
      const t3 = `${(0, s2.zj)().api_base}/rtm/connect`, n3 = await (0, c.qN)((() => a.A.post({ url: t3, session: e3, params: {}, returnStatusOnError: true })), "rtm_connect");
      return { channel: String(n3.channel || ""), endpoints: Ne(n3.endpoints) };
    }, getComposerSuggestions: Y, getCustomEmojis: Re, getNexusConfig: async function({ session: e3 }) {
      const t3 = `${(0, s2.zj)().api_base}/messenger/web/nexus_config`, n3 = await a.A.post({ url: t3, session: e3, params: {} });
      return { endpoints: n3.endpoints || [], options: n3.options || null };
    }, getOnboardingPlan: async (e3, t3) => {
      const n3 = `${(0, s2.zj)().api_base}/messenger/web/fin_success/onboarding_plan`;
      try {
        const s3 = {};
        t3 && (s3.conversation_id = t3);
        const i2 = await a.A.post({ url: n3, session: e3, params: s3 });
        return i2?.plan_data ?? null;
      } catch {
        return null;
      }
    }, toggleTaskDone: async (e3, t3, n3, i2) => {
      const r2 = `${(0, s2.zj)().api_base}/messenger/web/fin_success/onboarding_plan/toggle_task_done`;
      try {
        const s3 = { task_id: t3, done: n3 };
        i2 && (s3.conversation_id = i2);
        const o2 = await a.A.post({ url: r2, session: e3, params: s3 });
        return o2?.plan_data ?? null;
      } catch {
        return null;
      }
    } }, $e = Fe;
  }, 64818(e2, t2, n2) {
    "use strict";
    n2.d(t2, { z: () => M, A: () => P });
    var s2 = n2(35206), i = n2(10081), r = n2(25115), o = n2(7217), a = n2(40156);
    function c(e3, t3) {
      const n3 = {};
      return t3.forEach(((t4) => {
        n3[t4] = e3.getResponseHeader(t4);
      })), n3;
    }
    const d = function(e3, t3, n3, s3, i2, d2, u2 = false, l2 = [], p2 = false, h2 = 0) {
      if (!(0, r.U8)(e3)) return void d2((0, r.T7)(e3));
      const g2 = new XMLHttpRequest();
      (0, a.MF)(g2, t3, e3, s3, n3), g2.onerror = () => {
        (0, o.ZQ)({ category: "http-request", message: "Network request failed", data: { url: (0, r.PV)(e3), method: t3 }, level: "error" });
        const n4 = new Error(`Network request failed for URL: ${e3}`);
        d2(n4);
      }, g2.onabort = () => {
        (0, o.ZQ)({ category: "http-request", message: "Network request aborted", data: { url: (0, r.PV)(e3), method: t3 }, level: "warning" }), d2(new Error("Network request aborted"));
      }, g2.ontimeout = () => {
        (0, o.ZQ)({ category: "http-request", message: "Network request timed out", data: { url: (0, r.PV)(e3), method: t3, timeout: h2 }, level: "error" }), d2(new Error(`Network request timed out for URL: ${e3}`));
      }, g2.onload = () => {
        const { readyState: n4, status: s4, response: a2 } = g2;
        let h3 = null;
        if (u2 && (h3 = g2.getResponseHeader("x-request-id")), 4 === n4) if (s4 >= 200 && s4 < 300) u2 ? i2({ response: a2, intercomRequestId: h3 }) : l2.length ? i2({ response: a2, responseHeaders: c(g2, l2) }) : i2(a2);
        else if ((0, o.ZQ)({ category: "http-request", message: "HTTP request failed", data: { url: (0, r.PV)(e3), method: t3, status: s4, hasResponse: !!a2 }, level: "error" }), u2) d2({ response: a2, intercomRequestId: h3, status: s4 });
        else if (p2) {
          const e4 = new Error(a2 || `HTTP request failed with status ${s4}`);
          e4.status = s4, d2(e4);
        } else d2(a2 || new Error(`HTTP request failed with status ${s4}`));
      }, g2.open(t3, e3, true), g2.withCredentials = true, g2.timeout = h2, Object.keys(n3).forEach(((e4) => {
        g2.setRequestHeader(e4, n3[e4]);
      })), g2.send(s3);
    }, u = s2.Ay.hasXhr2Support(), l = (e3, t3, n3, s3 = false, o2 = [], a2 = false, c2 = 0) => {
      if (!(0, r.U8)(e3)) {
        const t4 = (0, r.T7)(e3);
        return (0, i.jP)("HTTP request rejected:", t4.message), Promise.reject(t4);
      }
      if (-1 !== e3.indexOf("?")) try {
        const t4 = new URL(e3);
        t4.search = "", e3 = t4.toString();
      } catch (t4) {
        (0, i.jP)("Failed to parse URL for query parameter stripping:", e3, t4);
        const n4 = e3.split("?");
        e3 = n4[0] || e3;
      }
      return new Promise(((i2, r2) => {
        if (!u) throw new Error("Browser does not support XMLHttpRequest.");
        d(e3, "POST", t3, n3, i2, r2, s3, o2, a2, c2);
      }));
    }, p = "Idempotency-Key";
    function h(e3) {
      return Math.floor(4294967296 * (1 + e3())).toString(16).substring(1);
    }
    var g = n2(36266), m = n2(84077), f = n2(38042), v = n2(71444), y = n2(91964), _ = n2(4483), b = n2(83158), S = n2(78653), w = n2(31401), I = n2(11388), A = n2(84190), C = n2(57471), E = n2(35612);
    const T = ["url", "session", "params", "customAttributes", "currentUrl", "idempotencyKey", "referrer", "internal", "isIntersectionBooted", "shouldSetUserData", "returnIntercomRequestId", "anonymousSessionDuration", "headers", "responseHeaders", "returnStatusOnError", "timeout"], k = ["url", "session", "params", "customAttributes", "currentUrl", "idempotencyKey", "referrer", "internal", "isIntersectionBooted", "shouldSetUserData", "method", "keepalive", "anonymousSessionDuration", "headers"];
    function O(e3, t3) {
      if (null == e3) return {};
      var n3 = {};
      for (var s3 in e3) if ({}.hasOwnProperty.call(e3, s3)) {
        if (-1 !== t3.indexOf(s3)) continue;
        n3[s3] = e3[s3];
      }
      return n3;
    }
    const R = { anonymousSession: "", helpCenterSession: null };
    function M(e3, t3, n3, i2, o2, a2, c2, d2, u2 = true, l2) {
      i2 = i2 || (0, g.KQ)()?.href, a2 = a2 || (0, g.UP)(), i2 = (0, r.xH)(i2), a2 = (0, r.xH)(a2), s2.Ay.isNativeMobile() ? i2 = void 0 : (0, E.Tu)() && (i2 = (0, E.lC)(i2)), o2 = o2 || (function(e4 = Math.random) {
        return h(e4) + h(e4);
      })();
      const { appId: T2, anonymousSession: k2, sessionId: O2, activeCompanyId: R2, messengerStyleId: M2 } = e3, x2 = { app_id: T2, v: 3, g: "2b657b81d990b36d72419e0b1b04b27cebdc765e", s: O2, r: a2, platform: s2.Ay.isMobileBrowser() ? "mobile_web" : "web", installation_type: (0, S.l)(), installation_version: (0, w.J)() || void 0, [p]: o2, internal: c2 ? JSON.stringify(c2) : "", is_intersection_booted: !!d2, page_title: (0, g.wS)(), user_active_company_id: R2 };
      if ((0, E.Tu)() && (delete x2.r, delete x2.page_title), (0, v.ut)() && (x2.workflow_preview_started = true, x2.preview_workflow_instance_id = (0, v.ut)()), (0, v.ZH)() && (x2.workflow_preview_started = true, x2.resolution_bot_behavior_version_id = (0, v.ZH)()), (0, _.IE)() && (x2.preview_personality_settings = JSON.stringify((0, _.IE)())), (0, b.xE)()) {
        const e4 = (0, I.O)((0, b.xE)());
        x2.fin_preview_settings = JSON.stringify(e4);
      }
      if ((0, A.IR)()) {
        const e4 = (0, I.O)((0, A.IR)());
        x2.preview_settings = JSON.stringify(e4);
      }
      (0, y.rN)() && (x2.fin_experimental_demo = JSON.stringify((0, y.rN)())), (0, C.u)() && (x2.messenger_environment = (0, C.u)()), M2 && (x2.messenger_style_id = M2), u2 && (x2.user_data = (function(e4, t4) {
        const { userId: n4, email: s3, userHash: i3, anonymousId: r2, intercomUserJwt: o3 } = e4, a3 = Object.assign({ email: s3, user_id: n4, user_hash: i3, anonymous_id: r2, intercom_user_jwt: o3 }, t4);
        return delete a3.new_conversation_attributes, JSON.stringify(a3);
      })(e3, n3)), null !== l2 && (x2.anonymous_session_duration = l2);
      const N2 = Object.assign(x2, t3);
      if (void 0 !== i2 && (N2.referer = i2), k2 && (N2.anonymous_session = k2), T2) {
        const e4 = m.A.read((0, f.r4)(T2));
        void 0 !== e4 && (N2.device_identifier = e4);
      }
      return N2;
    }
    function x(e3) {
      const t3 = [];
      return Object.keys(e3).forEach(((n3) => {
        const s3 = e3[n3];
        n3 = encodeURIComponent(n3), Array.isArray(s3) ? s3.forEach(((e4) => t3.push(`${n3}[]=${encodeURIComponent(e4)}`))) : t3.push(`${n3}=${encodeURIComponent(s3)}`);
      })), t3.join("&");
    }
    function N(e3) {
      try {
        return JSON.parse(e3);
      } catch (t3) {
        return e3;
      }
    }
    const P = { post: function(e3) {
      let { url: t3, session: n3 = R, params: s3 = {}, customAttributes: i2 = null, currentUrl: r2 = null, idempotencyKey: o2 = null, referrer: a2 = null, internal: c2 = null, isIntersectionBooted: d2 = null, shouldSetUserData: u2 = true, returnIntercomRequestId: p2 = false, anonymousSessionDuration: h2 = null, headers: g2 = {}, responseHeaders: m2 = [], returnStatusOnError: f2 = false, timeout: v2 = 0 } = e3, y2 = O(e3, T);
      if (!n3) return Promise.reject("http_post_session_empty");
      const _2 = Object.assign({}, M(n3, s3, i2, r2, o2, a2, c2, d2, u2, h2), y2), b2 = Object.assign({ "Content-Type": "application/x-www-form-urlencoded" }, g2);
      return l(t3, b2, x(_2), p2, m2, f2, v2).then(((e4) => {
        if (p2) return (function(e5) {
          const { response: t4, intercomRequestId: n4 } = e5;
          try {
            return { response: JSON.parse(t4), intercomRequestId: n4 };
          } catch (e6) {
            return { response: t4, intercomRequestId: n4 };
          }
        })(e4);
        if (m2.length) {
          const t4 = e4;
          return { response: N(t4.response), responseHeaders: t4.responseHeaders };
        }
        return N(e4);
      }));
    }, sendBeacon: function({ url: e3, session: t3 = R, params: n3 = {}, customAttributes: s3 = null, currentUrl: i2 = null, idempotencyKey: r2 = null, referrer: o2 = null, internal: a2 = null, isIntersectionBooted: c2 = null, shouldSetUserData: d2 = true, anonymousSessionDuration: u2 = null, headers: l2 = {} }) {
      if (!t3) return Promise.reject("http_post_session_empty");
      const p2 = M(t3, n3, s3, i2, r2, o2, a2, c2, d2, u2);
      if (navigator?.sendBeacon) {
        const t4 = { type: "application/x-www-form-urlencoded" };
        return navigator.sendBeacon(e3, new Blob([x(p2)], t4)) ? Promise.resolve() : Promise.reject(new Error("SendBeacon failed and no fallback available"));
      }
      {
        const t4 = Object.assign({ "Content-Type": "application/x-www-form-urlencoded" }, l2);
        return globalThis.fetch(e3, { headers: t4, body: x(p2), method: "POST", keepalive: true }).then((() => {
        }));
      }
    }, fetch: function(e3) {
      let { url: t3, session: n3 = R, params: s3 = {}, customAttributes: i2 = null, currentUrl: r2 = null, idempotencyKey: o2 = null, referrer: c2 = null, internal: d2 = null, isIntersectionBooted: u2 = null, shouldSetUserData: l2 = true, method: p2 = "POST", keepalive: h2 = false, anonymousSessionDuration: g2 = null, headers: m2 = {} } = e3, f2 = O(e3, k);
      if (!n3) return Promise.reject("http_post_session_empty");
      const v2 = Object.assign({}, M(n3, s3, i2, r2, o2, c2, d2, u2, l2, g2), f2), y2 = Object.assign({ "Content-Type": "application/x-www-form-urlencoded" }, m2);
      return (0, a.oE)(t3, { headers: y2, body: x(v2), method: p2, keepalive: h2 });
    } };
  }, 43141(e2, t2, n2) {
    "use strict";
    n2.d(t2, { IK: () => _, zR: () => S, WF: () => b });
    var s2 = n2(17833), i = n2.n(s2), r = n2(64818), o = n2(40238), a = n2(66304), c = n2(9874), d = n2(8402);
    function u({ text: e3, subtitle: t3, icon: n3, avatar_details: s3 }) {
      return Object.assign({ text: e3, subtitle: t3, icon: l(n3) }, s3 && { avatarGroup: (0, c.p)(s3) });
    }
    function l(e3) {
      switch (e3) {
        case "chevron":
          return "RightChevronColorable";
        case "question_bubble":
          return "AskQuestion";
        default:
          return "ComposerSend";
      }
    }
    function p(e3) {
      if (e3) return { newConversationPrompt: { homeCard: u(e3.home_card), cta: u(e3.cta) }, header: (0, d.f)(e3.header) };
    }
    var h = n2(7290), g = n2(73637), m = n2(55999), f = n2(62948), v = n2(46604), y = n2(16581);
    i()("intercom.clients.openClient");
    function _(e3, t3, n3, s3, i2) {
      return b(e3, t3, n3, s3, i2).then(((e4) => {
        if ((0, h.gX)(e4)) throw new Error("open responded with errors");
        const t4 = e4.openInboundConversationIds, n4 = e4.botIntro?.id;
        return { openInboundConversationIds: Array.isArray(t4) ? t4.map(String) : [], botIntroId: null == n4 ? void 0 : String(n4), messengerOpenRequestId: e4.intercomRequestId ?? void 0, openUserRole: e4.userRole, composerSuggestions: e4.composerSuggestions, clientsideRulesetConditions: e4.clientsideRulesetConditions };
      }));
    }
    function b(e3, t3, n3, s3, i2) {
      const c2 = {};
      t3 && (c2.initial_view = t3), i2 && (c2.full_page_layout = true);
      const d2 = `${(0, o.zj)().api_base}/messenger/web/open`, u2 = s3 ? { fin_only_messenger: true } : null;
      return (0, y.qN)((() => r.A.post({ url: d2, session: e3, params: c2, customAttributes: u2, isIntersectionBooted: n3, returnIntercomRequestId: true })), "open").then((({ response: e4, intercomRequestId: t4 }) => {
        const { errors: n4 } = e4;
        if (n4) return { errors: n4, intercomRequestId: t4 };
        {
          0;
          const n5 = (0, f.Z)();
          return v.f.initTracing(), { errors: null, composerSuggestions: E(e4.composer_suggestions), botIntro: T(e4.bot_intro), clientsideRulesetConditions: A(e4.client_matches), testAssignments: e4.user_assignments, resolutionBotBehaviorVersionId: e4.resolution_bot_behavior_version_id, accessToTeammateEnabled: e4.access_to_teammate_enabled, activeBot: (0, a.aJ)(e4.active_bot), activeAdmins: e4.active_admins?.map(a.sU), selfServeSuggestionsMatch: e4.self_serve_suggestions_match, aiSuggestionsAvailable: e4.ai_suggestions_available, aiSuggestionGroups: e4.ai_suggestion_groups?.map(((e5) => ({ text: e5.text, groupUuid: e5.group_uuid }))) ?? null, composerState: (0, a.kG)(e4.composer_state, { overrideComposerVisibility: true === e4.composer_suggestions?.composer_disabled ? "hidden" : null }), expectationSetting: p(e4.new_conversation), openInboundConversationIds: e4.open_inbound_conversation_ids, userTicketEmailFollowUpsEnabled: e4.user_ticket_email_follow_ups_enabled, attachmentSettings: (0, a.vk)(e4.attachment_settings), conversationStateSyncSettings: (s4 = e4.conversation_state_sync_settings, { enabled: s4?.enabled ?? false, syncInterval: s4?.sync_interval ?? 1e4, startTimeout: s4?.start_timeout ?? 1e4 }), intercomRequestId: t4, privacyPolicyNotice: I(e4.privacy_policy_notice), userHasEmail: e4.user_has_email, userPartUxStyle: w(e4.user_part_ux_style), newConversationParts: e4.new_conversation?.parts && !n5.conversationEmptyStateEnabled ? O(e4.new_conversation.parts) : null, poweredBy: (0, m.o)(e4.powered_by), teamIntro: e4.new_conversation?.team_intro, specialNotice: e4.new_conversation?.special_notice, recentOpenInboundConversation: e4.recent_open_inbound_conversation ? (0, g.ys)(e4.recent_open_inbound_conversation) : void 0, generatedPlanConversationId: e4.generated_plan_conversation_id, userRole: (0, g.lf)(e4.user_role) };
        }
        var s4;
      }));
    }
    function S(e3) {
      const t3 = `${(0, o.zj)().api_base}/messenger/web/new_conversation_content`;
      return r.A.post({ url: t3, session: e3, params: {} }).then(((e4) => {
        if (!e4 || !e4.new_conversation) return null;
        const t4 = (0, f.Z)();
        return { newConversationParts: e4.new_conversation?.parts && !t4.conversationEmptyStateEnabled ? O(e4.new_conversation.parts) : null, composerSuggestions: E(e4.composer_suggestions), composerState: (0, a.kG)(e4.composer_state, { overrideComposerVisibility: true === e4.composer_suggestions?.composer_disabled ? "hidden" : null }), botIntro: T(e4.bot_intro), activeBot: (0, a.aJ)(e4.active_bot), accessToTeammateEnabled: e4.access_to_teammate_enabled, hasFin: e4.has_fin, poweredBy: (0, m.o)(e4.powered_by), teamIntro: e4.new_conversation?.team_intro, specialNotice: e4.new_conversation?.special_notice, expectationSetting: p(e4.new_conversation), userRole: (0, g.lf)(e4.user_role) };
      }));
    }
    function w(e3) {
      if (e3) return { container: e3.container };
    }
    function I(e3) {
      return e3 ? { paragraph: e3.paragraph, isDismissed: e3.is_dismissed } : void 0;
    }
    function A(e3) {
      return e3 ? e3.map(((e4) => Object.assign({}, e4, { serialized_object: C(e4.ruleset_link_object_type, e4.serialized_object) }))) : [];
    }
    function C(e3, t3) {
      switch (e3) {
        case "inbound_trigger":
        case "inbound_custom_bot":
          return E(t3);
        case "messenger_trigger":
        case "button_custom_bot":
        case "triggerable_custom_bot":
          return (0, a.Gn)(t3);
        default:
          return t3;
      }
    }
    function E(e3) {
      return e3 ? { suggestionParts: k({ parts: e3.parts ?? null, operator: e3.operator }), composerDisabled: e3.composer_disabled, prompt: e3.prompt, rulesetId: e3.ruleset_id, suggestions: e3.suggestions.map(((e4) => (function(e5) {
        return { preAction: e5.pre_action, text: e5.text, uuid: e5.uuid };
      })(e4))), updatedAt: e3.updated_at, priority: e3.priority, snapshotId: e3.snapshot_id, welcomeParts: O(e3.welcome_parts || []), finIsFirst: e3.fin_is_first ?? false } : void 0;
    }
    function T(e3) {
      const t3 = (0, f.Z)();
      return !e3 || t3.conversationEmptyStateEnabled ? void 0 : { id: e3.id, parts: e3.parts, operator: (0, a.PS)(e3.operator) };
    }
    function k({ parts: e3, operator: t3 }) {
      return e3 && t3 ? { parts: e3, operator: (0, a.PS)(t3) } : void 0;
    }
    function O(e3) {
      return e3.map(g.wj);
    }
  }, 5267(e2, t2, n2) {
    "use strict";
    n2.d(t2, { AP: () => a, Nl: () => c, Ph: () => r, du: () => i, iD: () => o });
    var s2 = n2(49974);
    function i({ conversationId: e3, partId: t3, item: n3, layout: i2 }) {
      const r2 = { conversation_id: e3, part_id: t3, carousel_item_id: n3.id, carousel_item_title: n3.title, carousel_item_url: n3.url, has_image: !!n3.image, layout: i2 };
      (0, s2.A5)("clicked", "carousel_card", "messenger", "in_conversation", r2), (0, s2.sq)("carousel_card_clicked", r2, true);
    }
    function r({ conversationId: e3, partId: t3, items: n3, layout: i2 }) {
      const r2 = n3.map(((e4) => e4.id)), o2 = { conversation_id: e3, part_id: t3, carousel_item_count: n3.length, carousel_item_ids: r2, layout: i2 };
      (0, s2.A5)("viewed", "carousel_card", "messenger", "in_conversation", o2), (0, s2.sq)("carousel_card_viewed", Object.assign({}, o2, { carousel_item_ids: r2.join(",") }), true);
    }
    function o({ conversationId: e3, partId: t3, item: n3, layout: i2 }) {
      const r2 = { conversation_id: e3, part_id: t3, carousel_item_id: n3.id, carousel_item_title: n3.title, carousel_item_url: n3.url, layout: i2 };
      (0, s2.A5)("clicked", "carousel_card_cta", "messenger", "in_conversation", r2), (0, s2.sq)("carousel_card_cta_clicked", r2, true);
    }
    function a(e3) {
      (0, s2.sq)("messenger_auto_expanded_by_carousel", { conversation_id: e3 }, true);
    }
    function c(e3) {
      (0, s2.sq)("messenger_collapsed_after_carousel", { conversation_id: e3 }, true);
    }
  }, 88333(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Q3: () => c, h3: () => r, mB: () => s2, ub: () => o, yk: () => a, zR: () => i });
    let s2 = (function(e3) {
      return e3[e3.input = 0] = "input", e3[e3.text = 1] = "text", e3[e3.dropdown = 2] = "dropdown", e3[e3.scale = 3] = "scale", e3[e3.multiSelect = 4] = "multiSelect", e3;
    })({}), i = (function(e3) {
      return e3[e3.banner = 0] = "banner", e3[e3.post = 1] = "post", e3;
    })({}), r = (function(e3) {
      return e3[e3.required = -1] = "required", e3[e3.text = 0] = "text", e3[e3.number = 1] = "number", e3[e3.email = 2] = "email", e3[e3.phone = 3] = "phone", e3;
    })({}), o = (function(e3) {
      return e3[e3.numeric = 0] = "numeric", e3[e3.stars = 1] = "stars", e3[e3.emoji = 2] = "emoji", e3[e3.nps = 3] = "nps", e3;
    })({}), a = (function(e3) {
      return e3[e3.content = 0] = "content", e3[e3.question = 1] = "question", e3[e3.intro = 2] = "intro", e3[e3.thankYou = 3] = "thankYou", e3;
    })({}), c = (function(e3) {
      return e3[e3.openUrlCurrentTab = 0] = "openUrlCurrentTab", e3[e3.openUrlNewTab = 1] = "openUrlNewTab", e3;
    })({});
  }, 40238(e2, t2, n2) {
    "use strict";
    n2.d(t2, { b5: () => h, yJ: () => p, zj: () => l });
    var s2 = n2(10081), i = n2(25115);
    const r = n2(45976), { assign: o } = Object;
    let a, c;
    function d(e3) {
      if (e3) return -1 !== e3.indexOf("eu.intercom.io") || -1 !== e3.indexOf(".eu.messenger.intercom-chat.com") ? "https://api-iam.eu.intercom.io" : -1 !== e3.indexOf("au.intercom.io") || -1 !== e3.indexOf(".au.messenger.intercom-chat.com") ? "https://api-iam.au.intercom.io" : "https://api-iam.intercom.io";
    }
    function u() {
      const e3 = o({}, r), t3 = (function() {
        const e4 = window.parent || window;
        if (!e4) return;
        const t4 = e4?.intercomSettings?.api_base || (function(e5) {
          const t5 = e5.document.querySelector("meta[name=intercom-js-api-base]");
          return t5?.content;
        })(e4);
        if (!t4 || (0, i.A8)(t4)) return t4;
        (0, s2.jP)(`Invalid api_base configuration detected: ${t4}. Must be a valid http:// or https:// URL. Using default.`);
      })(), n3 = { api_base: t3, telemetry_base: d(t3) };
      return n3.api_base ? Object.assign({}, e3, n3) : e3;
    }
    function l() {
      return a || (a = u()), c || (c = new Proxy(a, { set(e3, t3, n3) {
        return "api_base" === t3 ? ((0, s2.jP)(`Direct mutation of api_base is not allowed. Use setConfigValue('api_base', value) instead. Attempted value: ${n3}`), false) : (e3[t3] = n3, true);
      } })), c;
    }
    function p(e3, t3) {
      if (l(), a) {
        if ("api_base" === e3) {
          if (!(0, i.A8)(t3)) return void (0, s2.jP)(`Invalid api_base configuration detected: ${t3}. Must be a valid http:// or https:// URL. Using default.`);
          a.telemetry_base = d(t3);
        }
        a[e3] = t3;
      }
    }
    function h() {
      return false;
    }
  }, 45976(e2) {
    e2.exports = { source_map: "hidden-source-map", api_base: "https://api-iam.intercom.io", telemetry_base: "https://api-iam.intercom.io", public_path: "https://static.gamma.app/js/vendor/intercom/2b657b81d9/", yt_iframe_proxy_path: "https://intercom-sheets.com/youtube_iframe_proxy", sheets_proxy_path: "https://intercom-sheets.com/sheets_proxy", sentry_proxy_path: "https://www.intercom-reporting.com/sentry/index.html", sentry_dsn: "https://f305de69cac64a84a494556d5303dc2d@app.getsentry.com/24287", intersection_js: "https://static.gamma.app/js/vendor/intercom/2b657b81d9/intersection/assets/app.js", intersection_styles: "https://static.gamma.app/js/vendor/intercom/2b657b81d9/intersection/assets/styles.js", article_search_messenger_app_id: 27, mode: "production" };
  }, 10081(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Df: () => i, FS: () => r, jP: () => o });
    var s2 = n2(40156);
    function i(e3, ...t3) {
      s2.MM.report((() => ({ level: "info", args: [e3, ...t3] }))), console && console.info(e3, ...t3);
    }
    function r(e3, ...t3) {
      s2.MM.report((() => ({ level: "warn", args: [e3, ...t3] }))), console && console.warn(e3, ...t3);
    }
    function o(e3, ...t3) {
      s2.MM.report((() => ({ level: "error", args: [e3, ...t3] }))), console && console.error(e3, ...t3);
    }
  }, 11481(e2, t2, n2) {
    "use strict";
    const s2 = { checklists: "checklists", checklistDetails: (e3) => `${s2.checklists}/${e3}`, checklistCompletionScreen: (e3) => `${s2.checklists}/complete/${e3}` };
    n2.d(t2, ["Ck", 0, 864e5, "F9", 0, (e3) => {
      e3({ particleCount: 100, spread: 50, origin: { y: 0.3 }, ticks: 800, gravity: 2, scalar: 1.3 });
    }, "TA", 0, s2]);
  }, 5603(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["j", 0, { sales_messenger: "sales_messenger" }]);
  }, 14471(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["w", 0, { TOUR: 0, BANNER_VIEW: 11, SURVEY_PROGRESS: 85 }]);
  }, 36577(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["FL", 0, "initialising", "a$", 0, "connected", "gK", 0, "pending", "w3", 0, "disconnected"]);
  }, 26703(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      return Object.assign({ path: `/${e3.id}` }, e3);
    }
    const i = s2({ id: "loading" }), r = s2({ id: "home" }), o = s2({ id: "messages" }), a = s2({ id: "help" }), c = s2({ id: "news" }), d = s2({ id: "tasks" }), u = s2({ id: "tickets" }), l = [i, s2({ id: "new_conversation", path: "/messages/conversation/new" }), r, o, a, c, d, u], p = ["/", i.path, r.path];
    n2.d(t2, ["F1", 0, p, "Ij", 0, o, "ND", 0, c, "Ul", 0, d, "ZL", 0, a, "Zh", 0, r, "kG", 0, i, "mp", 0, l, "rK", 0, u]);
  }, 40127(e2, t2, n2) {
    "use strict";
    n2.d(t2, { e: () => s2 });
    let s2 = (function(e3) {
      return e3[e3.shareable_url = 3] = "shareable_url", e3[e3.triggered_from_code = 7] = "triggered_from_code", e3[e3.triggered_from_email = 8] = "triggered_from_email", e3;
    })({});
  }, 49243(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["h", 0, "educate.article"]);
  }, 28802(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Yp: () => c, mG: () => a });
    var s2 = n2(96540), i = n2(74848);
    const r = { hideComposer: false, hideIntercomLink: false, hideClassicHeader: false, hideCloseButton: false, forceLauncher: false, hideLauncherWhenOpen: false, alwaysVisible: false, conversationOnly: false, planAwareRouting: false, muteSound: false, splitTableBlocks: false, disableVideoAutoplay: false, openArticleSourcesInNewTab: false, streamingTableReveal: false, supportsFinVoiceCall: false, spotlightMetricsTag: false, messengerLayoutMetricsTag: "classic", opensDirectlyIntoConversation: false, hideExpandButton: false, hideTableExpandButton: false, hideChromeHeader: false, autoExpandCarouselItems: false, hideRealtimeStatusBanner: false, closeComposerOnConversationEnd: false, inlineFooterNotice: false, pinFooterNotice: false, markConversationReadOnVisible: false, spotlightNotificationPath: false, hideTeamIntro: false, hideSpecialNotice: false, hideTicketChrome: false, ticketPillReturnsToConversation: false, sideBySideCardLayout: false, spotlightSheetHeader: false, deferViewMetricUntilVisible: false, restrictComposerInputWhenDisabled: false, composerOwnsMobileKeyboardScroll: false, showCollapsedExpiredCalendarCard: false, spotlightPrivacyNoticeFooter: false, hasShrinkedComposerState: false, suppressLauncherUnreadBadge: false, suppressChromeGradient: false, suppressClassicNudge: false, shellVisibilityFollowsHostState: false, launcherUsesNeutralSurface: false, restrictTicketNavigationToMessagesRoute: false, compactNotificationComposerGap: false, hideConversationOverview: false, hideConversationSearch: false, hideHeaderConversationNavigation: false, deferAblyConnection: false, collapseToComposer: false, pushStreamedReplyToTop: true, showEmptyConversationTitle: false, supportsWideFrame: false, wideFrameFillsContainer: false, allowsStandaloneArticleRoute: false }, o = (0, s2.createContext)(r);
    function a() {
      return (0, s2.useContext)(o);
    }
    function c({ config: e3, children: t3 }) {
      const n3 = (0, s2.useMemo)((() => Object.assign({}, r, e3)), [e3]);
      return (0, i.jsx)(o.Provider, { value: n3, children: t3 });
    }
    o.displayName = "LayoutConfigContext", n2.d(t2, ["CS", 0, r]);
  }, 84077(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A: () => o });
    var s2 = n2(66854);
    var i = n2(87133);
    const r = { isEphemeral() {
      const e3 = (0, s2.$)();
      if (!e3?.location) return false;
      return "true" === (0, i.CH)(e3.location).intercom_disable_cookies;
    }, read(e3, t3) {
      t3 = t3 || (this.isEphemeral() ? "" : (0, s2.$)()?.document.cookie ?? "");
      const n3 = "(?:(?:^|[^]*;)\\s*" + encodeURIComponent(e3).replace(/[\-\.\+\*]/g, "\\$&") + "\\s*\\=\\s*([^;]*).*$)|^.*$", i2 = t3.match(new RegExp(n3));
      if (null !== i2 && void 0 !== i2[1]) return decodeURIComponent(i2[1]);
    }, write(e3, t3, n3 = {}) {
      const { domain: i2, path: r2, expires: o2, secure: a, sameSite: c } = n3;
      let d = `${e3}=${t3}`;
      return i2 && (d += `; domain=${i2}`), r2 && (d += `; path=${r2}`), o2 && (d += `; expires=${o2.toUTCString()}`), c && (d += `; samesite=${c}`), a && (d += "; secure"), this.isEphemeral() || ((e4) => {
        const t4 = (0, s2.$)();
        t4 && (t4.document.cookie = e4);
      })(d), d;
    }, clear(e3, t3 = {}) {
      const { domain: n3, path: s3 } = t3, i2 = /* @__PURE__ */ new Date(0);
      return this.write(e3, "", { domain: n3, path: s3, expires: i2 });
    } }, o = r;
  }, 33048(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      if (null != e3) return new Date(1e3 * e3);
    }
    function i(e3) {
      return Date.now() - 1e3 * e3;
    }
    n2.d(t2, { kU: () => s2, mG: () => i });
    const r = { timestampToDate: s2, now: function() {
      return (function() {
        const e3 = Date.now;
        return "function" == typeof e3 && !("prototype" in e3);
      })() ? Date.now() : (/* @__PURE__ */ new Date()).getTime();
    }, calculateDurationInMs: i };
    n2.d(t2, ["Ay", 0, r]);
  }, 90502(e2, t2, n2) {
    "use strict";
    var s2 = n2(22979);
    function i(e3) {
      return e3 ? `draft-${e3}` : "draft";
    }
    function r(e3, t3, n3) {
      return t3 && "" !== t3 ? s2.s.set(i(e3), (function(e4, t4) {
        return JSON.stringify(t4 ? { v: 2, text: e4, blocks: t4 } : { text: e4 });
      })(t3, n3)) : d(e3);
    }
    function o(e3) {
      const t3 = s2.s.get(i(e3));
      if (t3) try {
        const e4 = JSON.parse(t3);
        return e4?.text ?? null;
      } catch {
        return null;
      }
      return null;
    }
    function a(e3) {
      if ("object" != typeof e3 || null === e3) return false;
      const { type: t3, text: n3 } = e3;
      return "string" == typeof n3 && ("paragraph" === t3 || "heading" === t3 || "subheading" === t3 || "code" === t3);
    }
    function c(e3) {
      const t3 = s2.s.get(i(e3));
      if (!t3) return null;
      try {
        const e4 = JSON.parse(t3);
        return 2 === e4?.v && Array.isArray(e4.blocks) && e4.blocks.every(a) ? e4.blocks : null;
      } catch {
        return null;
      }
    }
    function d(e3) {
      return s2.s.remove(i(e3));
    }
    const u = { saveDraft: r, loadDraft: o, loadDraftBlocks: c, removeDraft: d, transferDraft: function(e3, t3) {
      const n3 = o(e3);
      n3 && r(t3, n3, c(e3) ?? void 0), d(e3);
    }, NEW_CONVERSATION_DRAFT_ID: "new-conversation-draft" };
    n2.d(t2, ["A", 0, u]);
  }, 7217(e2, t2, n2) {
    "use strict";
    n2.d(t2, { LV: () => b, MS: () => y, ZQ: () => S, eV: () => I, f5: () => _, jd: () => w, l2: () => f, wd: () => v });
    var s2 = n2(3531), i = n2(98616), r = n2(88291), o = n2(40156);
    const a = "1" === window.navigator.doNotTrack, c = ["address", "addresses", "email", "emailAddress", "emailAddresses", "phoneNumber", "phone", "number", "name", "firstName", "lastName", "userSuppliedEmail", "authTokens", "auth_tokens", "initial", "text", "messengerCards", "url", "response"];
    let d, u, l = [];
    const p = (e3) => Object.keys(e3).reduce(((t3, n3) => {
      const s3 = e3[n3];
      if (c.indexOf(n3) >= 0) t3[n3] = "removedIdentifyingInfo";
      else if ("object" != typeof s3 || null === s3 || s3 instanceof Date) t3[n3] = s3;
      else {
        const e4 = s3;
        t3[n3] = p(e4.toJS ? e4.toJS() : e4);
      }
      return t3;
    }), Array.isArray(e3) ? [] : {}), h = (e3) => a ? "removedIdentifyingInfo" : ((e4) => {
      const t3 = (0, s2.m)(e4);
      return p(t3);
    })(e3), g = async () => {
      const e3 = await (0, i.A)({ promise: () => Promise.all([n2.e(7872), n2.e(3326)]).then((() => n2(2637))) }), { addTag: t3, addExtra: s3, addBreadcrumb: r2 } = e3;
      return t3("app.id", d), l.forEach(((e4) => r2(e4))), u && u.getState && s3("state", h(u.getState())), e3;
    }, m = (e3, t3) => null == e3 ? new Error(t3) : e3, f = async (e3, t3) => {
      o.MM.report((() => ({ level: "captured-error", args: [e3, t3] })));
      try {
        const n3 = m(e3, "Caught null or undefined error"), s3 = n3.message || "";
        if (s3.match(/about:\/\//)) return;
        if ((0, r.N)(s3)) return;
        const { logError: i2, logErrorWithExtras: o2 } = await g();
        if (t3) {
          const e4 = {};
          Object.keys(t3).forEach(((n4) => {
            void 0 !== t3[n4] && null !== t3[n4] && (e4[n4] = t3[n4]);
          })), o2(n3, e4);
        } else i2(n3);
      } catch {
      }
    }, v = async (e3, t3 = {}, n3 = {}) => {
      o.MM.report((() => ({ level: "warn", args: [e3, t3, n3] })));
      try {
        const r2 = (i2 = "Caught null or undefined message", null == (s3 = e3) ? i2 : s3), { logMessage: o2, addTag: a2, addExtra: c2 } = await g();
        Object.keys(t3).forEach(((e4) => a2(e4, t3[e4]))), Object.keys(n3).forEach(((e4) => {
          void 0 !== n3[e4] && null !== n3[e4] && c2(e4, n3[e4]);
        })), o2(r2);
      } catch {
      }
      var s3, i2;
    }, y = (e3) => {
      e3.onerror = (e4, t3, n3, s3, i2) => {
        if (e4 && /ResizeObserver.*/.test(String(e4))) return false;
        if (t3 && t3.match(/^https?:\/\//) && !t3.match(/https?:\/\/(js\.intercomcdn\.com|intercom-sheets\.com|widget\.intercom\.io)/)) return false;
        const r2 = { errorMessage: e4, errorUrl: t3, errorLine: n3, errorColumn: s3 };
        return f(m(i2, "window.onerror caught null or undefined error"), r2);
      }, e3.onunhandledrejection = (e4) => f(m(e4.reason, "Unhandled rejection with null or undefined reason"));
    }, _ = (e3) => {
      e3 && (d = e3);
    }, b = (e3) => {
      e3 && (u = e3);
    }, S = (e3) => {
      l.push(Object.assign({}, e3, { timestamp: (/* @__PURE__ */ new Date()).toISOString() })), l.length > 200 && l.splice(0, l.length - 200);
    }, w = (e3, t3) => {
      S({ category: "state-update", message: e3, data: t3, level: "info" });
    }, I = () => function(e3) {
      return function(t3) {
        return S({ message: t3.type, category: "redux-action" }), e3(t3);
      };
    }, A = window.parent;
    A?.intercomSettings && _(A.intercomSettings.app_id);
  }, 15192(e2, t2, n2) {
    "use strict";
    var s2 = () => n2(97160), i = () => n2(17336), r = () => n2(72683), o = () => n2(66799), a = () => n2(25836), c = () => n2(71816), d = () => n2(54788), u = () => n2(51669), l = n2.cw((function(e3, t3) {
      function s3() {
        return { type: ps().a_E };
      }
      n2.d(t3, { z: () => s3 });
    })), p = n2.cw((function(e3, t3) {
      Re(), Kt(), Te(), Ws();
      const s3 = ii()()("intercom.actions.launcher-settings"), i2 = (0, Re().S4)("launcher-settings/fetch", (async (e4, t4) => {
        const n3 = t4.dispatch;
        if (r2((0, Te().xH)((0, Te().x8)()) ?? "")) return void s3("Duplicate launcher settings request, skipping.");
        n3((0, Kt().tX)());
        const i3 = await ni.Ay.postForLauncherSettings({ session: e4 });
        return n3((0, Kt().tz)(i3)), n3((0, si.mp)(i3)), i3;
      })), r2 = (0, me().P)(((e4) => e4), 3e5, 1), o2 = { fetch: i2, resetDedup: r2.reset };
      n2.d(t3, ["A", 0, o2]);
    })), h = n2.cw((function(e3, t3) {
      n2.d(t3, ["y", 0, (e4) => ({ type: ps().HGK, isActive: e4 })]);
    })), g = () => n2(62238), m = n2.cw((function(e3, t3) {
      function s3(e4, t4) {
        return { type: ps().nP, suppress: e4, forceSnippet: t4 };
      }
      n2.d(t3, { C: () => s3 });
    })), f = () => n2(71620), v = n2.cw((function(e3, t3) {
      function s3(e4) {
        return { type: ps()._L7, nudge: e4 };
      }
      n2.d(t3, { b: () => s3 });
    })), y = () => n2(51035), _ = n2.cw((function(e3, t3) {
      Re(), Te(), ot(), Ws();
      const s3 = ii()()("intercom.actions.page-view-event"), i2 = (0, Re().S4)("page-view-event/create", (async (e4, t4) => {
        if ((0, ot().Tu)()) return;
        const n3 = t4.getState(), i3 = (0, Te().xH)((0, Te().x8)());
        if (!i3 || r2(n3.user, i3)) return void s3("Duplicate page view event, skipping");
        const o3 = n3.session;
        return await ni.Ay.createPageViewEvent({ currentUrl: i3, session: o3 });
      })), r2 = (0, me().P)(((e4, t4) => JSON.stringify({ url: t4, user_id: e4.id })), 3e5, 25), o2 = { create: i2, resetDedup: r2.reset };
      n2.d(t3, ["A", 0, o2]);
    })), b = () => n2(54101), S = () => n2(96719), w = () => n2(22906), I = () => n2(34946), A = n2.cw((function(e3, t3) {
      n2.d(t3, { W: () => r2 }), Ws();
      const s3 = 36e5, i2 = ii()()("intercom.app.actions.user.skip-ping");
      function r2(e4, t4, n3) {
        const r3 = Date.now() - t4.lastRequestAt;
        if (i2("Time since last ping (in milliseconds):", r3), r3 > s3) return false;
        if (!e4 || (0, ce().I)(e4)) return true;
        const o2 = !!e4.email && e4.email !== n3?.email, a2 = !!e4.user_id && e4.user_id !== n3?.userId, c2 = !!e4.app_id && e4.app_id !== n3?.appId;
        if (o2 || a2 || c2) return false;
        const d2 = (0, us().rL)(e4);
        if ((0, ce().I)(d2)) return true;
        const u2 = t4.customAttributes;
        return JSON.stringify(d2) === JSON.stringify(u2);
      }
    })), C = n2.cw((function(e3, t3) {
      n2.d(t3, { $5: () => u2, W4: () => o2, Ys: () => d2, xP: () => r2 }), R(), Ee(), Oe(), Y(), $(), he(), M(), ee(), N(), te(), c(), G(), yn(), ge(), Fs(), D(), pt(), Cs();
      const s3 = "Intercom", i2 = "q";
      function r2(e4) {
        return (...t4) => {
          const n3 = (t5 = {}, n4 = () => {
          }, { isImplicitBoot: s5 = false } = {}) => {
            t5.api_base && (0, R().yJ)("api_base", t5.api_base);
            const i4 = e4.session.getSettings(), r3 = Object.assign({}, i4, t5);
            if (r3.disabled) return (0, oi.sq)("messenger_disabled", {}, true), (0, oi.oS)("messenger_disabled", { app_id: i4.app_id }), void (0, oi.WA)(i4.app_id ? { appId: i4.app_id } : null);
            ("APP_ID" === r3.app_id || !r3.app_id && !s5) && (0, M().FS)("[Intercom] The App ID in your code snippet has not been set. Set it to your App ID found in settings to complete installation: https://app.intercom.com/a/apps/_/settings/web"), Fs().m.set({ app_id: r3.app_id }), !(0, R().b5)() && r3.api_base && "https://api-iam.intercom.io" !== r3.api_base && "https://api-iam.eu.intercom.io" !== r3.api_base && "https://api-iam.au.intercom.io" !== r3.api_base && -1 === r3.api_base.indexOf(".intercom-messenger.com") && -1 === r3.api_base.indexOf(".messenger.intercom-chat.com") && (0, M().FS)("[Intercom] The api_base value in your code snippet is invalid. Set it to the URL matching your workspace region at https://developers.intercom.com/installing-intercom/web/installation/#installing-the-messenger-for-regional-data-hosted-customers"), r3.installation_type && e4.setInstallationType(r3.installation_type), r3.installation_version && e4.setInstallationVersion(r3.installation_version), i4.disabled && e4.session.setSetting("disabled", false), r3.handoff_with_javascript && (0, c().U)(r3.handoff_with_javascript), (0, G().x)(r3.on_create_ticket_form), t5.messenger_environment && e4.session.setSetting("messenger_environment", t5.messenger_environment), e4.boot(t5, n4);
          };
          let s4 = {};
          s4 = { boot(e5 = {}) {
            n3(e5);
          }, "private:implicitBoot": () => {
            n3({}, (() => {
            }), { isImplicitBoot: true });
          }, update(t5) {
            e4.update(t5, "update").catch(((e5) => {
              (0, D().l2)(e5 || new Error("API update failed with no error details"), { context: "api.update", hasSettings: !!t5, settingsKeys: t5 ? Object.keys(t5) : [] }), (0, pt().xy)({ type: "update_failed", method: "update", message: "Intercom Messenger failed to update", data: { code: (0, Cs().gd)(e5) } });
            }));
          }, startFullPageMessenger(t5, n4) {
            e4.startFullPageMessenger(t5, n4);
          }, stopFullPageMessenger() {
            e4.stopFullPageMessenger();
          }, shutdown(t5 = true) {
            (0, oi.A5)("shutdown", "messenger", "messenger", "from_api", { clear_cookies: t5 }), e4.destroySession(t5);
          }, show(t5) {
            e4.openMessengerFromAPI(t5);
          }, showSpace(t5) {
            e4.showSpace(t5);
          }, showArticle(t5, n4, s5, i4) {
            e4.showArticle(t5, n4, s5, i4);
          }, showCollection(e5) {
            s4["private:navigate"](`${N().ZL.path}/collection/${e5}`);
          }, showNews(t5) {
            e4.showNews(t5);
          }, showTicket(t5) {
            e4.showTicket(t5);
          }, showTicketForm(t5) {
            e4.showTicketForm(t5);
          }, showMessages() {
            e4.showConversations();
          }, showNewMessage(t5) {
            e4.showNewConversation(t5);
          }, startConversation(t5, n4) {
            e4.startConversation(t5, n4);
          }, showConversation(t5) {
            e4.showConversation(t5);
          }, startSurvey(t5) {
            e4.startSurvey(t5);
          }, startChecklist(t5) {
            e4.startChecklist(t5);
          }, startTour(t5) {
            e4.startTour(t5);
          }, hide() {
            e4.closeMessengerFromAPI();
          }, hideNotifications(t5) {
            e4.setHideNotifications(t5);
          }, collapseEmbeddedComposer() {
            e4.collapseEmbeddedComposer();
          }, trackEvent(t5, n4) {
            e4.createEvent(t5, n4);
          }, onShow(t5) {
            e4.onMessengerOpen(t5);
          }, onHide(t5) {
            e4.onMessengerClose(t5);
          }, onError(e5) {
            const t5 = (0, pt().Jt)(e5);
            return (0, pt().fW)() ? t5 : void 0;
          }, offError(e5) {
            (0, pt().x4)(e5);
          }, onEmbeddedComposerResize(t5) {
            e4.onEmbeddedComposerResize(t5);
          }, onSidePanelChangeEnd(t5) {
            e4.onSidePanelChangeEnd(t5);
          }, onUnreadCountChange(t5) {
            e4.onUnreadConversationCountChange(t5);
          }, onUserEmailSupplied(t5) {
            e4.onUserEmailSupplied(t5);
          }, onConversationChange(t5) {
            e4.onConversationChange(t5);
          }, onConversationStart(t5) {
            e4.onConversationStart(t5);
          }, onConversationEnd(t5) {
            e4.onConversationEnd(t5);
          }, onCalendarDisplayed(t5) {
            e4.onCalendarDisplayed(t5);
          }, onMeetingBooked(t5) {
            e4.onMeetingBooked(t5);
          }, ready(t5) {
            e4.onReady(t5);
          }, trigger(t5, n4) {
            return e4.trigger(t5, n4);
          }, triggerBot(t5, n4, s5) {
            return e4.triggerBot(t5, n4, s5);
          }, getVisitorId() {
            return e4.getVisitorId();
          }, getOngoingConversation(t5) {
            e4.getOngoingConversation(t5);
          }, getSmartSuggestions() {
            return e4.getSmartSuggestions();
          }, getSettings() {
            return e4.session.getSettings();
          }, whoami(t5) {
            return e4.getUserInfo(t5);
          }, setAuthTokens(t5) {
            e4.setUserAuthTokens(t5);
          }, version() {
            return "2b657b81d990b36d72419e0b1b04b27cebdc765e";
          }, "private:getArticleReaction": (t5, n4, s5) => {
            e4.getArticleReaction(t5, n4, s5);
          }, "private:createMetric": (t5, n4) => {
            e4.createMetric(t5, n4);
          }, "private:createArticleReaction": (t5, n4, s5, i4) => {
            e4.createArticleReaction(t5, n4, s5, i4);
          }, "private:enterTourPreviewMode": (t5) => {
            e4.enterTourPreviewMode(t5);
          }, "private:exitTourPreviewMode": () => {
            e4.exitTourPreviewMode();
          }, "private:bootPreviewOutboundCustomBot": (e5 = {}, t5 = () => {
          }) => {
            n3(e5, t5);
          }, "private:bootWithCallback": (e5 = {}, t5 = () => {
          }) => {
            n3(e5, t5);
          }, "private:previewInboundCustomBot": (t5) => {
            e4.previewInboundCustomBot(t5);
          }, "private:previewOutboundCustomBot": (t5) => {
            e4.previewOutboundCustomBot(t5);
          }, "private:previewWorkflow": (t5) => {
            e4.previewWorkflow(t5);
          }, "private:showConversation": (t5) => {
            e4.showConversation(t5);
          }, "private:previewSurvey": (t5) => {
            e4.previewSurvey(t5);
          }, "private:previewBanner": (t5) => {
            e4.previewBanner(t5);
          }, "private:previewPost": (t5) => {
            e4.previewPost(t5);
          }, "private:handleIntersectionBooted": () => {
            e4.handleIntersectionBoot();
          }, "private:previewTooltipGroup": (t5) => {
            (0, Ee().v)("Previewing tooltip group", t5), e4.previewTooltipGroup(t5);
          }, "private:exitPreviewTooltipGroup": () => {
            e4.exitPreviewTooltipGroup();
          }, "private:bootConversationDemoMode": (t5 = {}, s5 = () => {
          }) => {
            (0, $().F)(), l2(t5, true), n3(t5, s5), e4.showNewConversation();
          }, "private:sendMessage": (t5) => {
            e4.sendMessage(t5);
          }, "private:conversational:bootMessengerPreview": (t5 = {}, s5 = () => {
          }) => {
            (0, $().F)(), n3(t5, s5), e4.showNewConversation();
          }, "private:setPreviewPersonalitySettings": (t5) => {
            t5.previewPersonalitySettings && ((0, ee().UA)(t5.previewPersonalitySettings), e4.showNewConversation());
          }, "private:setFinPreviewSettings": (t5) => {
            (0, te().$R)(t5), e4.showNewConversation();
          }, "private:workflow:bootMessengerPreview": (t5 = {}, s5 = () => {
          }) => {
            (0, $().F)(), (0, Oe().u5)(t5.workflowInstanceId), (0, Oe().Nz)(t5.profileVersionId), (0, ge().UF)(t5.previewSettings), t5.finPreviewSettings && (0, te().$R)(t5.finPreviewSettings), delete t5.workflowInstanceId, delete t5.profileVersionId, delete t5.previewSettings, delete t5.finPreviewSettings, t5.finExperimentalDemo && ((0, Y().ds)(t5.finExperimentalDemo), delete t5.finExperimentalDemo), e4.session.getSettings()?.email?.startsWith("preview-user") && t5.previewModeCustomization && ((0, he().l)(t5.previewModeCustomization), delete t5.previewModeCustomization), l2(t5, true), n3(t5, s5), e4.showNewConversation();
          }, "private:setDemoVisibility": (t5) => {
            e4.setDemoVisibility(t5);
          }, "private:setDemoFeatures": (t5) => {
            t5 && "object" == typeof t5 && !Array.isArray(t5) && e4.setDemoFeatures(t5);
          }, "private:setInstallationType": (t5) => {
            e4.setInstallationType(t5);
          }, "private:navigate": (t5, { method: n4 = "push" } = {}) => {
            -1 === t5 ? e4.session.store.dispatch((0, yn().OE)()) : e4.session.store.dispatch("push" === n4 ? (0, yn().VC)(t5) : (0, yn().HC)(t5));
          } };
          const i3 = t4[0];
          if (!i3 || !s4[i3]) return;
          return e4.session.getSettings().disabled && "boot" !== i3 && "private:implicitBoot" !== i3 ? void 0 : s4[i3](...t4.slice(1));
        };
      }
      function o2(e4, t4) {
        t4[s3] = e4, e4.booted = true;
      }
      function a2(e4) {
        const t4 = (function(e5) {
          return e5[s3];
        })(e4);
        return t4 && t4[i2] || [];
      }
      function d2(e4) {
        return a2(e4).some(((e5) => "boot" === e5?.[0] || "shutdown" === e5?.[0] || "private:workflow:bootMessengerPreview" === e5?.[0] || "private:conversational:bootMessengerPreview" === e5?.[0]));
      }
      function u2(e4, t4) {
        const n3 = a2(t4);
        for (; n3.length; ) {
          const t5 = n3.shift();
          t5?.[0] && e4(...t5);
        }
      }
      function l2(e4, t4) {
        e4.custom_data = Object.assign({}, e4.custom_data, { preview_mode: t4 });
      }
    })), E = n2.cw((function(e3, t3) {
      ds(), M(), je(), we(), A(), X(), Ws(), Qn(), ne(), is(), _t(), yn();
      const s3 = ii()()("intercom.app");
      const i2 = class App {
        constructor(e4) {
          this.renderApp = void 0, this.unmountCurrentApp = void 0, this.session = void 0, this.window = void 0, this.bootCalled = void 0, this.destroySession = (e5) => {
            this.session.destroy(e5), this.session = new (ds()).A(this.window);
            const t4 = (0, X().tN)();
            this.renderApp ? this.renderApp.then(((e6) => {
              e6(), t4 && t4.cleanup();
            })) : t4 && t4.cleanup(), this.renderApp = void 0;
          }, this.window = e4, this.session = new (ds()).A(this.window, null, this.destroySession), this.bootCalled = false;
        }
        boot(e4, t4) {
          if (this.bootCalled) return this.update(e4, "boot").then((() => t4()));
          this.bootCalled = true, this.session.validateSettings();
          const n3 = this.session.getSettings(e4);
          if (n3.demo_mode) return this.bootDemoMode(n3, t4);
          this.fetchTooltips(e4), this.session.fetchLauncherSettingsIfNecessary(e4), this.session.createCustomizationOverride(e4), this.session.setLauncherEnabledOverride(e4), ui.zi(this.session.store, n3.app_id);
          return this.createOrUpdateUser(e4, "apiBoot", "boot").then((() => t4()));
        }
        async bootDemoMode(e4, t4) {
          const { executeDemoBoot: s4 } = await n2.e(1434).then((() => n2(92400)));
          s4(this.session, e4), this.renderApp || (this.renderApp = (0, je().A)(this.window, this.session.store)), t4();
        }
        async setDemoVisibility(e4) {
          const { setVisibility: t4 } = await n2.e(1434).then((() => n2(92400)));
          t4(this.session.store, e4);
        }
        async setDemoFeatures(e4) {
          const { setFeatures: t4 } = await n2.e(1434).then((() => n2(92400)));
          t4(this.session.store, e4);
        }
        createOrUpdateUser(e4, t4, n3) {
          const s4 = this.ensureEmbedContainer(e4), i3 = this.session.createOrUpdateUser(e4, t4, false, n3);
          return s4 && this.renderAppOnce(), i3;
        }
        ensureEmbedContainer(e4) {
          const t4 = Object.assign({}, this.session.getSettings(), e4), { customizationOverrides: n3 } = this.session.store.getState(), s4 = (0, us().Vz)(t4) ?? n3?.embedMessenger, i3 = t4.messenger_layout ?? n3?.messengerLayout;
          return !s4?.trim() || !!(0, X().yf)(this.window, s4, { fullPage: (0, Ue().f)(i3), showLoadingSkeleton: "embedded" === i3, themeMode: (0, ei.Ey)(this.session.store.getState(), t4.theme_mode) });
        }
        renderAppOnce() {
          this.renderApp || (this.renderApp = (0, je().A)(this.window, this.session.store, ((e4) => {
            this.unmountCurrentApp = e4;
          })), (0, X().kr)() && this.session.isReady && this.session.openOnAutoOpen());
        }
        openMessenger() {
          this.session.openMessenger();
        }
        openMessengerFromAPI(e4) {
          const t4 = this.session.store.getState(), { user: n3 } = t4;
          if (!(0, hi.Ad)(t4).alwaysVisible) {
            if ((0, Qn().s)(t4)) {
              const n4 = e4?.visibility || $s().cy.shrinked;
              if (n4 === $s().cy.collapsed) this.session.showNewConversation("", $s().cy.collapsed);
              else {
                const e5 = (0, is().oP)(t4);
                this.session.store.dispatch((0, yn().HC)(`${e5}${(0, Vs().WC)({ visibility: n4 })}`)), this.session.openMessenger();
              }
            } else this.session.openMessenger();
            (0, oi.Jr)(n3, "opened", "messenger", "in_app", "from_api");
          }
        }
        showArticle(e4, t4, n3, s4) {
          this.session.showArticle(e4, t4, n3, s4);
        }
        showNews(e4) {
          this.session.showNews(e4);
        }
        showTicket(e4) {
          this.session.showTicket(e4);
        }
        showTicketForm(e4) {
          this.session.showTicketForm(e4);
        }
        showSpace(e4) {
          this.session.showSpace(e4);
        }
        closeMessenger() {
          this.session.closeMessenger();
        }
        setHideNotifications(e4) {
          this.session.setHideNotifications(e4);
        }
        closeMessengerFromAPI() {
          this.session.closeMessenger();
          const { user: e4 } = this.session.store.getState();
          (0, oi.Jr)(e4, "closed", "messenger", "messenger", "from_api");
        }
        showConversations() {
          this.session.showConversations();
        }
        showNewConversation(e4) {
          this.session.showNewConversation(e4);
        }
        startConversation(e4, t4) {
          this.session.startConversation(e4, t4);
        }
        sendMessage(e4) {
          this.session.sendMessage(e4);
        }
        showConversation(e4) {
          this.session.showConversation(e4);
        }
        startSurvey(e4) {
          const t4 = parseInt(e4, 10);
          if (isNaN(t4)) return void (0, M().jP)("Invalid surveyId passed to startSurvey. surveyId must be a number");
          this.session.startSurvey(t4);
          const { user: n3 } = this.session.store.getState();
          (0, oi.Jr)(n3, "requested", "messenger", "survey", "from_api", { ruleset_id: t4 });
        }
        startChecklist(e4) {
          const t4 = parseInt(e4, 10);
          isNaN(t4) ? (0, M().jP)("Invalid checklistId passed to startChecklist. ChecklistId must be a number") : this.session.startChecklist(t4);
        }
        startTour(e4) {
          const t4 = parseInt(e4, 10);
          if (isNaN(t4)) return void (0, M().jP)("Invalid tourId passed to startTour. tourId must be a number");
          this.session.startTour(t4);
          const { user: n3 } = this.session.store.getState();
          (0, oi.Jr)(n3, "requested", "messenger", "tour", "from_api", { tour_id: t4 });
        }
        createEvent(e4, t4) {
          this.session.createEvent(e4, t4);
        }
        onMessengerOpen(e4) {
          this.session.onMessengerOpen(e4);
        }
        onMessengerClose(e4) {
          this.session.onMessengerClose(e4);
        }
        onUserEmailSupplied(e4) {
          this.session.onUserEmailSupplied(e4);
        }
        onEmbeddedComposerResize(e4) {
          this.session.onEmbeddedComposerResize(e4);
        }
        onSidePanelChangeEnd(e4) {
          this.session.onSidePanelChangeEnd(e4);
        }
        collapseEmbeddedComposer() {
          this.session.collapseEmbeddedComposer();
        }
        onReady(e4) {
          this.session.onReady(e4);
        }
        onUnreadConversationCountChange(e4) {
          this.session.onUnreadConversationCountChange(e4);
        }
        onConversationChange(e4) {
          this.session.onConversationChange(e4);
        }
        onConversationStart(e4) {
          this.session.onConversationStart(e4);
        }
        onConversationEnd(e4) {
          this.session.onConversationEnd(e4);
        }
        onCalendarDisplayed(e4) {
          this.session.onCalendarDisplayed(e4);
        }
        onMeetingBooked(e4) {
          this.session.onMeetingBooked(e4);
        }
        getArticleReaction(e4, t4, n3) {
          this.session.getArticleReaction(e4, t4, n3);
        }
        createArticleReaction(e4, t4, n3, s4) {
          this.session.createArticleReaction(e4, t4, n3, s4);
        }
        previewInboundCustomBot(e4) {
          this.session.previewInboundCustomBot(e4);
        }
        previewOutboundCustomBot(e4) {
          this.session.previewOutboundCustomBot(e4);
        }
        previewWorkflow(e4) {
          this.session.previewWorkflow(e4);
        }
        createMetric(e4, t4) {
          this.session.createMetric(e4, t4);
        }
        getVisitorId() {
          return this.session.getVisitorId();
        }
        getOngoingConversation(e4) {
          this.session.getOngoingConversation(e4);
        }
        getUserInfo(e4) {
          return this.session.getUserInfo(e4);
        }
        getSmartSuggestions() {
          const e4 = this.session.store.getState();
          return (0, _t().zg)(e4);
        }
        enterTourPreviewMode(e4) {
          return this.session.enterTourPreviewMode(e4);
        }
        exitTourPreviewMode() {
          return this.session.exitTourPreviewMode();
        }
        previewSurvey(e4) {
          return this.session.previewSurvey(e4);
        }
        previewBanner(e4) {
          return this.session.previewBanner(e4);
        }
        previewPost(e4) {
          return this.session.previewPost(e4);
        }
        fetchTooltips(e4) {
          try {
            const t4 = 864e5, n3 = we().L.get("lastTooltipsReceivedAt"), s4 = n3 ? parseInt(n3) : 0;
            if (!s4 || s4 < (/* @__PURE__ */ new Date()).getTime() - t4) return;
            return this.session.fetchTooltips(e4);
          } catch (e5) {
            return;
          }
        }
        previewTooltipGroup(e4) {
          return this.session.previewTooltipGroup(e4);
        }
        exitPreviewTooltipGroup() {
          return this.session.exitPreviewTooltipGroup();
        }
        handleIntersectionBoot() {
          this.session.handleIntersectionBoot();
        }
        trigger(e4, t4) {
          if (this.session.isReady) return this.session.trigger(e4, t4);
          (0, M().jP)("Intercom is not ready. Aborting MessengerTrigger request");
        }
        triggerBot(e4, t4, n3) {
          if (this.session.isReady) return this.session.triggerBot(e4, t4, n3);
        }
        setInstallationType(e4) {
          this.session.setInstallationType(e4);
        }
        setInstallationVersion(e4) {
          this.session.setInstallationVersion(e4);
        }
        setUserAuthTokens(e4) {
          this.session.setUserAuthTokens(e4);
        }
        async update(e4, t4) {
          this.session.validateSettings();
          const n3 = this.session.getSettings(e4), i3 = n3.messenger_layout;
          let r2 = false, o2 = false;
          if (i3) {
            const e5 = this.session.store.getState(), t5 = (0, ei.ld)(e5), s4 = (0, us().Vz)(n3);
            (0, Ue().f)(i3) && (0, ne().O)(e5, this.window, s4) ? (this.transitionToFullPage(s4 || "", n3), r2 = true) : (0, Ue().f)(t5) && !(0, Ue().f)(i3) && (this.transitionFromFullPage(n3), r2 = true, o2 = true);
          }
          if (r2 || this.session.createCustomizationOverride(e4), this.session.setLauncherEnabledOverride(e4), this.session.isDemoMode()) return;
          if (e4?.gtm_cookie_identifier) {
            const t5 = e4.gtm_cookie_identifier;
            this.session.whenReady((() => {
              const { user: e5 } = this.session.store.getState();
              (0, oi.Jr)(e5, "gtm_cookie_identifier", t5, "messenger", "from_api");
            }));
          }
          const a2 = o2 ? Object.assign({}, e4, { embed_messenger: "", container_selector: void 0 }) : e4, c2 = this.session.store.getState();
          if ((0, A().W)(a2, c2.user, c2.session)) s3("Last ping was less than an hour ago. Skipping ping."), !this.renderApp && this.ensureEmbedContainer(a2) && this.renderAppOnce(), this.session.fetchLauncherSettingsIfNecessary({}), this.session.createPageViewEvent(), a2?.auth_tokens && this.setUserAuthTokens(a2.auth_tokens);
          else try {
            await this.createOrUpdateUser(a2, "apiUpdate", t4);
          } finally {
            this.session.markHomeDataAsStale();
          }
        }
        startFullPageMessenger(e4, t4) {
          const n3 = this.session.store.getState();
          (0, ne().O)(n3, this.window, e4) ? this.transitionToFullPage(e4, t4) : this.session.createCustomizationOverride(Object.assign({}, t4, { messenger_layout: "full_page", embed_messenger: e4, container_selector: e4 }));
        }
        stopFullPageMessenger() {
          const e4 = this.session.store.getState().launcherSettings?.messengerLayout, t4 = e4 && !(0, Ue().f)(e4) ? e4 : "widget";
          this.transitionFromFullPage({ messenger_layout: t4 });
        }
        transitionToFullPage(e4, t4) {
          const n3 = this.session.store.getState(), s4 = (0, Ue().f)((0, ei.ld)(n3)) ? n3.router.location : void 0;
          this.unmountCurrentApp && (this.unmountCurrentApp(), this.unmountCurrentApp = void 0, this.renderApp = void 0);
          const i3 = (0, X().tN)();
          if (i3 && i3.cleanup(), this.session.createCustomizationOverride(Object.assign({}, t4, { messenger_layout: "embedded" === t4?.messenger_layout ? "embedded" : "full_page", embed_messenger: e4, container_selector: e4 })), this.session.store.dispatch((0, yn().FV)()), s4 && (0, ne().J)(s4.pathname)) {
            const { pathname: e5, search: t5, hash: n4, state: i4 } = s4;
            this.session.store.dispatch((0, yn().HC)(`${e5}${t5}${n4}`, { state: i4 })), this.session.store.dispatch((0, yn().U$)(e5));
          }
          this.openMessenger();
          const r2 = (0, X().yf)(this.window, e4, { fullPage: true, showLoadingSkeleton: "embedded" === t4?.messenger_layout, themeMode: (0, ei.Ey)(this.session.store.getState()) });
          e4 && !r2 || (this.renderApp = (0, je().A)(this.window, this.session.store, ((e5) => {
            this.unmountCurrentApp = e5;
          })));
        }
        transitionFromFullPage(e4) {
          const t4 = (0, X().kr)();
          t4?.iframe && (t4.iframe.style.display = "none"), this.closeMessenger(), this.unmountCurrentApp && (this.unmountCurrentApp(), this.unmountCurrentApp = void 0);
          const n3 = (0, X().tN)();
          n3 && n3.cleanup();
          const s4 = e4?.messenger_layout || "widget";
          this.session.createCustomizationOverride(Object.assign({ hide_close_button: false, auto_open: false }, e4, { messenger_layout: s4, embed_messenger: "", container_selector: void 0 })), this.session.setSetting("embed_messenger", ""), this.session.setSetting("container_selector", void 0), this.session.setSetting("messenger_layout", s4), this.renderApp = void 0, this.window.requestAnimationFrame((() => {
            this.renderApp || (this.renderApp = (0, je().A)(this.window, this.session.store, ((e5) => {
              this.unmountCurrentApp = e5;
            })));
          }));
        }
      };
      n2.d(t3, ["A", 0, i2]);
    })), T = n2.cw((function(e3, t3) {
      const s3 = { play(e4) {
        if (!this.shouldPlayAudio()) return;
        const t4 = this.load(e4);
        if (t4) {
          const e5 = t4.play();
          e5 && e5.catch((() => {
          }));
        }
      }, playFile(e4) {
        e4 && this.shouldPlayAudio() && this.play(n2(73230)(`./${e4}`));
      }, load(e4) {
        return this.audio[e4] || (this.audio[e4] = new Audio(e4)), this.audio[e4];
      }, playNotification: (0, ae().s)((function(e4) {
        this.play(n2(73230)(`./${e4}`));
      }), 3e3, { leading: true, trailing: false }), shouldPlayAudio() {
        return O().Ay.hasAudioSupport() && !O().Ay.isIOS();
      }, audio: {} };
      n2.d(t3, ["A", 0, s3]);
    })), k = n2.cw((function(e3, t3) {
      n2.d(t3, { Z: () => i2, d: () => r2 }), R();
      let s3 = null;
      function i2(e4) {
        s3 ? (0, R().b5)() && console.error("Before unload subscription already exists, not adding current callback!") : (s3 = () => {
          e4();
        }, window.addEventListener("beforeunload", s3));
      }
      function r2() {
        s3 && (window.removeEventListener("beforeunload", s3), s3 = null);
      }
    })), O = () => n2(35206), R = () => n2(40238), M = () => n2(10081), x = n2.cw((function(e3, t3) {
      n2.d(t3, ["M", 0, "renotifying"]);
    })), N = () => n2(26703), P = () => n2(40127), L = n2.cw((function(e3, t3) {
      n2.d(t3, { V: () => o2 });
      const s3 = () => "_mkto_trk", i2 = () => "hubspotutk", r2 = () => "1" === navigator.doNotTrack;
      function o2(e4) {
        const t4 = {};
        let n3 = false;
        if (r2()) t4.marketo_tracking_cookie = null, t4.hubspot_tracking_cookie = null;
        else {
          if (e4.features.marketoEnrichmentInstalled) {
            n3 = true;
            const e5 = Ys.A.read(s3());
            e5 && (t4.marketo_tracking_cookie = e5);
          }
          if (e4.features.hubspotInstalled) {
            n3 = true;
            const e5 = Ys.A.read(i2());
            e5 && (t4.hubspot_tracking_cookie = e5);
          }
        }
        return { internal: t4, hasScrapedCookies: n3 };
      }
    })), U = n2.cw((function(e3, t3) {
      lt(), Js(), Qs(), Xs(), Me(), re(), Q(), M();
      const s3 = (e4) => "side_panel" === e4 || (0, Ue().f)(e4), i2 = (e4) => !(!e4.isMessengerOpen || e4.hideLightweightAppMessenger), r2 = (e4, t4) => {
        const { onLauncherClick: n3, onLauncherHover: s4, launcherLogoUrl: r3, allowSelfServeIcon: o3, launcherText: a3, activeNotificationCount: c3 = 0 } = t4, u3 = d2(t4), l3 = !(!a3 || !a3.trim()), p3 = e4.document.createElement("div");
        p3.addEventListener("click", n3, true), p3.addEventListener("mouseover", s4, true), p3.addEventListener("keydown", u3, true), p3.setAttribute("class", "intercom-lightweight-app-launcher intercom-launcher" + (l3 ? " intercom-launcher-extended" : "")), p3.setAttribute("role", "button"), p3.setAttribute("tabindex", "0"), p3.setAttribute("aria-label", (0, re().j)(false, c3)), p3.setAttribute("aria-live", "polite"), p3.setAttribute("aria-expanded", i2(t4) ? "true" : "false");
        const h2 = e4.document.createElement("div");
        if (h2.setAttribute("class", "intercom-lightweight-app-launcher-icon intercom-lightweight-app-launcher-icon-open"), r3) {
          const t5 = e4.document.createElement("img");
          t5.setAttribute("src", r3), t5.setAttribute("alt", ""), t5.setAttribute("class", "intercom-lightweight-app-launcher-custom-icon-open"), h2.appendChild(t5);
        } else o3 ? (h2.setAttribute("class", "intercom-lightweight-app-launcher-icon intercom-lightweight-app-launcher-icon-self-serve"), h2.innerHTML = Xs()) : h2.innerHTML = Js();
        if (p3.appendChild(h2), l3 && a3) {
          const t5 = e4.document.createElement("span");
          t5.setAttribute("class", "intercom-lightweight-app-launcher-text"), t5.textContent = a3, p3.appendChild(t5);
        }
        if (!l3) {
          const t5 = e4.document.createElement("div");
          t5.setAttribute("class", "intercom-lightweight-app-launcher-icon intercom-lightweight-app-launcher-icon-minimize"), t5.innerHTML = Qs(), p3.appendChild(t5);
        }
        return p3;
      }, o2 = (e4) => e4.document.querySelector(".intercom-lightweight-app-launcher"), a2 = (e4, t4, n3, a3, c3, d3) => (u3) => {
        if (d3.textContent = (0, lt().A)(u3), t4.locale !== u3.locale && (0, Me().xS)(u3.locale), !t4.isAppActive && u3.isAppActive ? e4.document.body.appendChild(n3) : t4.isAppActive && !u3.isAppActive && e4.document.body.removeChild(n3), !t4.isLauncherEnabled && u3.isLauncherEnabled) {
          const t5 = r2(e4, u3);
          n3.appendChild(t5);
        } else if (!u3.isLauncherEnabled) {
          const t5 = o2(e4);
          t5 && n3.contains(t5) && n3.removeChild(t5);
        }
        const l3 = o2(e4);
        l3 && l3.setAttribute("aria-expanded", i2(u3) ? "true" : "false"), t4.isMessengerOpen || !u3.isMessengerOpen || u3.hideLightweightAppMessenger || u3.isSpotlightShell || s3(u3.messengerLayout) ? (t4.isMessengerOpen && !u3.isMessengerOpen || !t4.isSpotlightShell && u3.isSpotlightShell && u3.isMessengerOpen) && n3.contains(a3) && (n3.removeChild(a3), n3.removeChild(c3)) : (n3.appendChild(a3), n3.appendChild(c3)), t4 = u3;
      }, c2 = (e4, t4) => () => {
        const { body: n3 } = e4.document;
        t4 && n3.contains(t4) && n3.removeChild(t4);
      }, d2 = ({ onLauncherKeypress: e4 }) => ({ keyCode: t4 }) => {
        t4 !== Q().Rk.ENTER && t4 !== Q().Rk.SPACE || e4();
      }, u2 = ({ onTabKeyDown: e4 }) => ({ keyCode: t4 }) => {
        t4 === Q().Rk.TAB && e4();
      }, l2 = ({ onClick: e4 }) => () => {
        e4();
      }, p2 = (e4, t4) => {
        const { isAppActive: n3, isLauncherEnabled: o3, isLauncherSettingsLoading: d3, locale: p3, isSpotlightShell: h2 } = t4;
        void 0 !== p3 && (0, Me().xS)(p3);
        const g2 = u2(t4), m2 = l2(t4);
        e4.document.addEventListener("keydown", g2, true), e4.document.addEventListener("click", m2, false);
        const f2 = e4.document.createElement("div");
        if (f2.setAttribute("class", "intercom-lightweight-app"), n3 && e4.document.body.appendChild(f2), o3) {
          const n4 = r2(e4, t4);
          f2.appendChild(n4);
        } else d3 || (0, M().Df)("[Intercom] Launcher is disabled in settings or current page does not match display conditions");
        const v2 = e4.document.createElement("div");
        v2.setAttribute("class", "intercom-lightweight-app-messenger intercom-messenger"), v2.setAttribute("aria-live", "polite");
        const y2 = e4.document.createElement("div");
        y2.setAttribute("class", "intercom-lightweight-app-messenger-header"), v2.appendChild(y2);
        const _2 = e4.document.createElement("div");
        _2.setAttribute("class", "intercom-lightweight-app-messenger-footer"), v2.appendChild(_2);
        const b2 = e4.document.createElement("div");
        b2.setAttribute("class", "intercom-lightweight-app-gradient"), !i2(t4) || h2 || s3(t4.messengerLayout) || (f2.appendChild(v2), f2.appendChild(b2));
        const S2 = e4.document.createElement("style");
        S2.setAttribute("id", "intercom-lightweight-app-style"), S2.setAttribute("type", "text/css");
        const w2 = e4.document.createTextNode((0, lt().A)(t4));
        S2.appendChild(w2), f2.appendChild(S2);
        return { updateLightweightApp: a2(e4, t4, f2, v2, b2, w2), removeLightweightApp: c2(e4, f2) };
      };
      n2.d(t3, ["A", 0, p2]);
    })), j = () => n2(90502), D = () => n2(7217), H = n2.cw((function(e3, t3) {
      function s3(e4) {
        if (0 === e4.children.length) return [];
        let t4 = [];
        return e4.children.forEach(((e5) => {
          t4 = t4.concat(e5.articles.concat(s3(e5)));
        })), t4.flat();
      }
      n2.d(t3, ["C", 0, (e4) => e4.map(((e5) => e5.articles.concat(s3(e5)))).flat().reduce(((e5, t4) => (e5[t4.id] = t4, e5)), {})]);
    })), B = n2.cw((function(e3, t3) {
      const s3 = (e4) => {
        const t4 = e4.split(/[?#]/)[0], n3 = t4.slice(t4.lastIndexOf("/") + 1);
        return ".js" !== n3.slice(-3) ? null : 0 === n3.indexOf("frame") ? "frame" : 0 === n3.indexOf("vendor") ? "vendor" : null;
      };
      let i2 = false;
      n2.d(t3, ["A", 0, (e4) => {
        if (!i2) try {
          const t4 = e4?.performance;
          if ("function" != typeof t4?.getEntriesByType) return;
          const n3 = t4.getEntriesByType("resource");
          if (!n3 || 0 === n3.length) return;
          let r2 = false;
          for (const e5 of n3) {
            const t5 = s3(e5.name);
            if (!t5) continue;
            r2 = true;
            const n4 = Math.round(e5.duration);
            n4 > 0 && (0, oi.Ve)("bundle_load_duration", n4, { bundle: t5 });
            const i3 = e5.transferSize;
            "number" == typeof i3 && i3 > 0 && (0, oi.sL)("bundle_transfer_size_bytes", i3, { bundle: t5 });
          }
          r2 && (i2 = true);
        } catch {
        }
      }]);
    })), F = n2.cw((function(e3, t3) {
      is();
      n2.d(t3, ["T", 0, () => {
        let e4, t4 = [];
        const n3 = (e5) => e5.router.isInitialized, s3 = (e5, t5) => null !== e5 || t5.hasBeenNotified, i2 = (e5, t5) => {
          e5.hasBeenNotified = true, e5.callback(t5, e5.unsubscribe);
        };
        return { subscribe: (r2, o2) => {
          if (!r2 || "function" != typeof r2) return;
          const a2 = /* @__PURE__ */ ((e5) => {
            const n4 = { callback: e5, unsubscribe: () => {
              n4.isSubscribed = false, t4 = t4.filter(((e6) => e6.isSubscribed));
            }, hasBeenNotified: false, isSubscribed: true };
            return n4;
          })(r2);
          t4.push(a2), ((t5, r3) => {
            if (!n3(r3)) return;
            const o3 = (0, is().Vy)(r3);
            s3(o3, t5) && (e4 = o3, i2(t5, o3));
          })(a2, o2);
        }, handleChange: (r2) => {
          if (!n3(r2)) return;
          const o2 = (0, is().Vy)(r2), a2 = o2 !== e4;
          e4 = o2, t4.forEach(((e5) => {
            e5.isSubscribed && (!a2 && e5.hasBeenNotified || s3(o2, e5) && i2(e5, o2));
          }));
        } };
      }]);
    })), $ = () => n2(67751), z = n2.cw((function(e3, t3) {
      n2.d(t3, ["l", 0, () => {
        let e4;
        const t4 = {};
        return (n3) => {
          const { byId: s3 } = n3.conversations, i2 = [];
          return s3 === e4 || (e4 = s3, Object.keys(s3).forEach(((e5) => {
            const { fetchState: n4, preventEndUserReplies: r2 } = s3[e5];
            "partial" !== n4 && (false === t4[e5] && true === r2 && i2.push(e5), t4[e5] = r2);
          }))), i2;
        };
      }]);
    })), V = () => n2(79708), q = () => n2(4018), W = () => n2(38042), G = () => n2(12922), K = () => n2(20215), J = () => n2(44888), Q = () => n2(32350), X = () => n2(9744), Z = () => n2(57471), Y = () => n2(91964), ee = () => n2(4483), te = () => n2(83158), ne = n2.cw((function(e3, t3) {
      function s3(e4) {
        return -1 === N().F1.indexOf(e4);
      }
      function i2(e4, t4) {
        try {
          return e4.document.querySelector(t4);
        } catch {
          return null;
        }
      }
      function r2(e4, t4, n3) {
        if (!(0, Ue().f)((0, ei.ld)(e4))) return true;
        if (n3 && n3 !== e4.customizationOverrides?.embedMessenger) return true;
        const s4 = (0, X().kr)();
        if (!s4) return !!n3 && !!i2(t4, n3);
        if (!t4.document.documentElement.contains(s4.iframe)) return true;
        const r3 = n3 ? i2(t4, n3) : null;
        return !!r3 && r3 !== s4.iframe.parentNode;
      }
      n2.d(t3, { J: () => s3, O: () => r2 }), X(), N();
    })), se = () => n2(95565), ie = n2.cw((function(e3, t3) {
      n2.d(t3, ["b", 0, (e4, t4 = 6e4) => {
        try {
          const n3 = e4.split(".")[1];
          if (!n3) return true;
          const s3 = ((e5) => {
            let t5 = e5.replace(/-/g, "+").replace(/_/g, "/");
            const n4 = t5.length % 4;
            return n4 > 0 && (t5 += "=".repeat(4 - n4)), t5;
          })(n3), i2 = JSON.parse(atob(s3));
          if (!i2.exp) return false;
          const r2 = 1e3 * i2.exp;
          return r2 - Date.now() < t4;
        } catch {
          return true;
        }
      }]);
    })), re = () => n2(87681), oe = () => n2(3531), ae = () => n2(4117), ce = () => n2(66838), de = () => n2(51006), ue = () => n2(84990), le = () => n2(34619), pe = () => n2(21498), he = () => n2(62948), ge = () => n2(84190), me = () => n2(32095), fe = () => n2(26947), ve = () => n2(68762), ye = () => n2(17777), _e = n2.cw((function(e3, t3) {
      R();
      n2.d(t3, ["P", 0, (e4) => {
        if ("string" != typeof e4) return false;
        try {
          const t4 = new URL(e4);
          return "https:" === t4.protocol && /\.my\.salesforce-scrt\.com$/.test(t4.hostname);
        } catch {
          return false;
        }
      }, "y", 0, async (e4) => {
        const t4 = e4.getState().session;
        if (t4) return await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/get_inapp_config`, session: t4, params: { app_id: t4.appId } });
      }]);
    })), be = n2.cw((function(e3, t3) {
      const s3 = (e4) => {
        try {
          return e4.self !== e4.top;
        } catch (e5) {
          return false;
        }
      }, i2 = (e4) => {
        try {
          return (e4.document.body?.text?.length ?? 0) > 0;
        } catch (e5) {
          return false;
        }
      };
      n2.d(t3, ["K", 0, ({ appWindow: e4, appId: t4 }) => {
        if (s3(e4)) {
          const n3 = !!e4.parent && s3(e4.parent), r2 = i2(e4), { referrer: o2 } = e4.document;
          (0, oi.A2)(`messenger_sandboxed - referrer=${o2}`), (0, oi.oS)("messenger_sandboxed", { appId: t4, appSandboxed: n3, hasBodyText: r2 });
        }
      }]);
    })), Se = () => n2(51139), we = () => n2(22979), Ie = () => n2(59120), Ae = () => n2(95879), Ce = () => n2(87799), Ee = () => n2(1108), Te = () => n2(25115), ke = () => n2(38883), Oe = () => n2(71444), Re = () => n2(41609), Me = () => n2(3298), xe = n2.cw((function(e3, t3) {
      E(), C(), D(), pt(), Le(), dt(), (0, dt().Ur)((0, it().$)() || window), (0, ft().A)(window), (0, mt().A)(window), window.requestAnimationFrame = window.parent.requestAnimationFrame || window.requestAnimationFrame;
      const n3 = parent;
      (0, D().MS)(window);
      const s3 = new (E()).A(n3);
      (0, D().LV)(s3.session.store), (0, pt().R6)((() => s3.session.store));
      const i2 = (0, C().xP)(s3), r2 = (0, C().Ys)(n3);
      (0, C().$5)(i2, n3), (0, C().W4)(i2, n3), r2 || i2("private:implicitBoot"), new (Le()).A(n3, s3.session);
    })), Ne = n2.cw((function(e3, t3) {
      n2.d(t3, ["l", 0, "intercom-element-picker", "t", 0, "procedure-element-selector"]);
    })), Pe = n2.cw((function(e3, t3) {
      function s3(e4) {
        Promise.all([n2.e(7872), n2.e(3326)]).then((() => n2(2637))).then((({ logError: t4 }) => t4(e4)));
      }
      function i2(e4, t4, n3) {
        e4.pickerIframeWindow && e4.window.postMessage({ __messageType: "intersection-service-response", __requestId: t4, result: n3 }, e4.window.location.origin);
      }
      function r2(e4) {
        const t4 = e4.window;
        if (!t4?.location) return;
        const n3 = (function(e5) {
          return (0, Vs().CH)(e5.location)[Ne().l] || void 0;
        })(t4);
        if (!n3) return;
        const { appId: r3, locale: o2 } = (0, gt().R)(e4.session);
        r3 || s3(new Error("Intersection picker booted without an app id from the session")), t4.addEventListener("message", ((o3) => {
          if (o3.source !== e4.pickerIframeWindow) return;
          if (o3.origin !== t4.location.origin) return;
          const a2 = o3.data?.__requestData;
          if ("selector-chosen" !== a2?.eventName) return;
          const c2 = a2.eventData?.selector, d2 = a2.eventData?.url;
          if (!c2 || !d2) return;
          const u2 = o3.data?.__requestId;
          (0, ni.IG)({ session: r3 ? { appId: r3 } : null, token: n3, selector: c2, url: d2 }).then((() => i2(e4, u2, "success"))).catch(((t5) => {
            s3(t5), i2(e4, u2, "error");
          }));
        })), e4.injectIntersection(Ne().t, r3 ?? "", o2 ?? "", `
        <meta name="intersection-picker-relay" content="true">
        <meta name="intersection-host-origin" content="${t4.location.origin}">`);
      }
      n2.d(t3, { Y: () => r2 });
    })), Le = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => Intersection }), we(), J(), Pe(), Ks();
      const s3 = n2(45976), i2 = "intercom-snippet__intersection-mode", r2 = "intersection-frame", o2 = "intersection-container";
      class Intersection {
        constructor(e4, t4 = null) {
          this.intercomDomains = ["http://intercom.test", "http://app.intercom.test", "https://app.intercom.com", "https://app.intercom.io", "https://app.fin.ai", "https://app.eu.intercom.com", "https://app.eu.fin.ai", "https://app.au.intercom.com", "https://app.au.fin.ai", "https://intercomrades.intercom.io", "https://intercomrades.intercom.com", "https://intercomrades.eu.intercom.com", "https://intercomrades.au.intercom.com", "http://intercomrades.intercom.test"], this.window = e4, this.opener = this.window.opener, this.session = t4, this.window === this.window.parent || this.window.opener || (this.opener = this.window.parent), this.setupIntersection();
        }
        setupIntersection() {
          if (this.hasPickerToken()) try {
            (0, Pe().Y)(this);
          } catch (e4) {
            Promise.all([n2.e(7872), n2.e(3326)]).then((() => n2(2637))).then((({ logError: t4 }) => t4(e4)));
          }
          else this.openerExists() && (this.modeExists() ? this.injectIntersection() : (this.setupMessageListener(), this.sendMessageToOpener({ type: "intercom-snippet__ready" })));
        }
        sendMessageToOpener(e4) {
          (0, J().Z2)(this.opener) && this.opener.postMessage.call(this.opener, e4, "*");
        }
        hasPickerToken() {
          try {
            return Ne().l in (0, Vs().CH)(this.window.location);
          } catch {
            return false;
          }
        }
        openerExists() {
          return !!this.opener;
        }
        modeExists() {
          return !!we().s.get(i2);
        }
        setupMessageListener() {
          this.window.addEventListener("message", this.bootIntersection.bind(this));
        }
        getMode() {
          return we().s.get(i2);
        }
        getAppId() {
          return we().s.get("intercom-snippet__intersection-app-id");
        }
        getLocale() {
          return we().s.get("intercom-snippet__intersection-locale");
        }
        bootIntersection(e4) {
          -1 !== this.intercomDomains.indexOf(e4.origin) && "intercom-snippet__boot-intersection" === e4.data.type && (this.removeMessageListener(), this.saveOpenerOrigin(e4.origin), this.injectIntersection(e4.data.mode, e4.data.appId, e4.data.locale));
        }
        removeMessageListener() {
          this.window.removeEventListener("message", this.bootIntersection.bind(this));
        }
        saveOpenerOrigin(e4) {
          we().s.set("intercom-snippet__intersection-opener-origin", e4);
        }
        injectIntersection(e4, t4, n3, s4) {
          this.window.document.getElementById(o2) || (this.injectIntersectionFrame(), this.injectEmberApp(e4, t4, n3, s4));
        }
        injectIntersectionFrame() {
          const e4 = this.window.document.createElement("div"), t4 = this.window.document.createElement("iframe");
          e4.id = o2, t4.id = r2, t4.frameBorder = 0, t4.style.colorScheme = "light", e4.appendChild(t4), this.window.document.body.insertAdjacentElement("beforeend", e4);
        }
        createScriptTag(e4) {
          const t4 = document.createElement("script");
          return t4.type = "text/javascript", t4.charset = "utf-8", t4.src = e4, t4;
        }
        injectFrameTemplate(e4, t4 = this.getMode(), n3 = this.getAppId(), s4 = this.getLocale(), i3 = "") {
          const r3 = Ti()()(t4 || ""), o3 = Ti()()(n3 || ""), a2 = Ti()()(s4 || "");
          e4.open(), e4.write(`
    <!DOCTYPE html>
      <head>
        <title>Intersection </title>
        <meta name="intersection-mode" content=${r3}>
        <meta name="intersection-appId" content=${o3}>
        <meta name="intersection-locale" content=${a2}>${i3}
        <style>
          html {
            color-scheme: light !important;
          }
        </style>
      </head>
      <body></body>
    </html>
    `), e4.close();
        }
        injectIntersectionScripts(e4) {
          const t4 = this.createScriptTag(s3.intersection_js), n3 = this.createScriptTag(s3.intersection_styles);
          e4.contentWindow.document.head.appendChild(t4), e4.contentWindow.document.head.appendChild(n3);
        }
        injectEmberApp(e4, t4, n3, s4) {
          const i3 = this.window.document.getElementById(r2);
          this.pickerIframeWindow = i3.contentWindow, this.injectFrameTemplate(i3.contentDocument, e4, t4, n3, s4), this.injectIntersectionScripts(i3);
        }
      }
    })), Ue = () => n2(56955), je = n2.cw((function(e3, t3) {
      i(), Un(), Wn(), rs(), X(), ut();
      const s3 = async (e4 = 3) => {
        try {
          const t4 = Date.now(), s4 = await Ci()()((async () => await Promise.all([n2.e(5563), n2.e(7872), n2.e(4315), n2.e(3203), n2.e(8462), n2.e(3524)]).then((() => n2(4897)))), { retries: e4 }), i2 = Date.now();
          return (0, oi.Ve)("load_app_bundle_duration", i2 - t4), s4.default;
        } catch (e5) {
          throw (0, oi.oS)("load_app_bundle_failed"), e5;
        }
      }, r2 = async (e4 = 3) => {
        try {
          return (await Ci()()((async () => await Promise.all([n2.e(5563), n2.e(3203), n2.e(8462), n2.e(8635)]).then((() => n2(83787)))), { retries: e4 })).default;
        } catch (e5) {
          throw e5;
        }
      }, o2 = async (e4) => {
        try {
          const n3 = e4.getState(), { app: s4 } = n3, i2 = "launcherLogoUrl" in s4 && "string" == typeof s4.launcherLogoUrl ? s4.launcherLogoUrl : void 0;
          if (!i2) return;
          await (t4 = i2, new Promise(((e5, n4) => {
            const s5 = new Image();
            s5.addEventListener("load", (() => e5(s5))), s5.addEventListener("error", (() => n4(s5))), s5.src = t4;
          })));
        } catch (e5) {
        }
        var t4;
      }, a2 = async (e4, t4, n3) => {
        let i2, a3, c2 = () => {
        }, d2 = true;
        const u2 = () => {
          d2 && (d2 = false, a3 ? a3() : c2(), i2 && i2());
        };
        if (n3 && n3(u2), await o2(t4), !d2) return u2;
        const l2 = (0, X().kr)(), p2 = l2 ? l2.window : e4, h2 = (0, hi.Ad)(t4.getState()), g2 = !(0, Si.LO)(t4.getState()) && !h2.alwaysVisible;
        return c2 = g2 ? (0, Un().A)(p2, t4) : () => {
        }, ((e5) => new Promise(((t5) => {
          const n4 = e5.subscribe((() => {
            (0, rs().Ok)(e5.getState()) && (n4(), t5());
          }));
        })))(t4).then((async () => {
          const e5 = await r2();
          d2 && (i2 = e5(p2, t4));
        })), ((e5) => new Promise(((t5) => {
          if ((0, Si.LO)(e5.getState()) || (0, Wn().A)(e5.getState())) return void t5();
          const n4 = e5.subscribe((() => {
            (0, Wn().A)(e5.getState()) && (n4(), t5());
          }));
        })))(t4).then((async () => {
          if (!d2) return;
          const e5 = await s3(), n4 = await e5(p2, t4);
          if (!d2) return void n4();
          a3 = n4;
          let i3 = false;
          const r3 = t4.subscribe((() => {
            const { isMounted: e6, isWaitingForOpenContent: n5 } = t4.getState().app;
            e6 && (i3 || (i3 = true, c2()), n5 && (0, ut().Qw)(p2.document) || ((0, ut().eY)(p2.document), r3()));
          }));
        })), u2;
      };
      n2.d(t3, ["A", 0, a2]);
    })), De = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => AnswerbotPredictiveContextClientMatchObject }), Be(), b();
      class AnswerbotPredictiveContextClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.answerbotPredictiveContexts;
        }
        onMatch(e4, t4) {
          t4.dispatch((0, b().y)(e4));
        }
        onUnmatch(e4) {
          e4.dispatch((0, b().y)(null));
        }
        shouldProcessSequentially() {
          return false;
        }
      }
    })), He = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => BannerClientMatchObject }), Be(), r();
      class BannerClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.banner;
        }
        onMatch(e4, t4) {
          if (!e4) return;
          const n3 = ni.Ay.buildBanner(e4);
          let { banners: s3 } = t4.getState();
          s3 = s3.concat(n3), t4.dispatch((0, r().HJ)(s3));
        }
        canRematch() {
          return true;
        }
        onUnmatch(e4) {
          let { banners: t4 } = e4.getState();
          t4 = t4.filter(((e5) => e5.ruleset_id !== this.getRuleset().ruleset_id)), e4.dispatch((0, r().HJ)(t4));
        }
      }
    })), Be = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => BaseClientMatchObject }), Ws();
      const s3 = ii()()("intercom.client-matching.client-match-object.base");
      class BaseClientMatchObject {
        constructor(e4) {
          this._ruleset = void 0, this._predicateChain = void 0, this._ruleset = e4, this._predicateChain = new gi.A(e4, (() => {
          }));
        }
        getRuleset() {
          return this._ruleset;
        }
        getRulesetId() {
          return this._ruleset.ruleset_id;
        }
        getObjectType() {
          return this._ruleset.ruleset_link_object_type;
        }
        getSerializedObject() {
          return this._ruleset.serialized_object;
        }
        isMatchableInLocation(e4) {
          return !this._ruleset.matching_locations || -1 !== this._ruleset.matching_locations.indexOf(e4);
        }
        evaluatePredicates() {
          return !(!this.matchOnMobileBrowser() && (0, O().rr)()) && this._predicateChain.evaluate();
        }
        canRematch() {
          return "transient_match" === this.getRuleset().ruleset_match_behavior;
        }
        matchOnMobileBrowser() {
          return true;
        }
        refreshActiveMatch(e4) {
          this.onRefreshActiveMatch(this._ruleset.serialized_object, e4);
        }
        async match(e4) {
          s3(`.match called [${this.getObjectType()}]`, this.getRuleset());
          const t4 = e4.getState(), n3 = this.getRuleset(), i2 = this.onPreMatch(e4);
          let r2;
          try {
            const e5 = ni.Ay.rulesetConditionSatisfied(t4.session, n3.ruleset_id, n3.ruleset_link_id, n3.user_id, n3.company_id, n3.predicates, n3.checkpoint_id, n3.notification_record_id, n3.extra_context).then(((e6) => this.selectMatchObject(e6))), s4 = this.getSerializedObject();
            s4 ? (e5.catch((() => (0, oi.uo)(`Call to /match failed, unable to complete client match rulesetId=${this.getRulesetId()}`))), r2 = await Promise.resolve(s4)) : r2 = await e5;
          } catch (e5) {
            return (0, oi.uo)(`Call to /match failed, unable to complete client match rulesetId=${this.getRulesetId()}`);
          }
          this.onMatch(r2, e4, i2);
        }
        selectMatchObject(e4) {
          return e4;
        }
        onPreMatch(e4) {
        }
        onMatch(e4, t4, n3) {
        }
        onRefreshActiveMatch(e4, t4) {
        }
        unmatch(e4) {
          s3(`.unmatch called [${this.getObjectType()}]`, this.getRuleset()), this.onUnmatch(e4);
        }
        onUnmatch(e4) {
        }
        shouldProcessSequentially() {
          return !!this.getRuleset().contains_lca_predicate;
        }
      }
    })), Fe = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => ChatClientMatchObject }), Be();
      class ChatClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.chat;
        }
        onMatch(e4, t4) {
          e4 && t4.dispatch((0, li.Fo)(ni.Ay, (0, ni.ys)(e4)));
        }
      }
    })), $e = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => ChecklistClientMatchObject }), Be(), o();
      class ChecklistClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.checklist;
        }
        onMatch(e4, t4) {
          if (e4) {
            const n3 = t4.getState().checklists || [];
            t4.dispatch((0, o().X_)(ni.Ay.buildChecklists([...n3, e4])));
          }
        }
      }
    })), ze = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => CustomBotClientMatchObject }), Be();
      class CustomBotClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.customBot;
        }
        onMatch(e4, t4) {
          e4 && t4.dispatch((0, li.Fo)(ni.Ay, (0, ni.ys)(e4)));
        }
      }
    })), Ve = n2.cw((function(e3, t3) {
      function s3(e4) {
        switch (e4.ruleset_link_object_type) {
          case "banner":
            return new (He()).A(e4);
          case "tour":
            return new (Xe()).A(e4);
          case "survey":
            return new (Qe()).A(e4);
          case "inbound_trigger":
          case "inbound_custom_bot":
            return new (qe()).A(e4);
          case "chat":
            return new (Fe()).A(e4);
          case "checklist":
            return new ($e()).A(e4);
          case "custom_bot":
            return new (ze()).A(e4);
          case "post":
            return new (Ke()).A(e4);
          case "messenger_trigger":
          case "button_custom_bot":
          case "triggerable_custom_bot":
            return new (We()).A(e4);
          case "fin_skill":
            return e4.serialized_object ? new (We()).A(e4) : new (Be()).A(e4);
          case "answerbot_predictive_context":
            return new (De()).A(e4);
          case "series_condition":
            return new (Je()).A(e4);
          case "messenger_nudge":
            return new (Ge()).A(e4);
          default:
            return new (Be()).A(e4);
        }
      }
      n2.d(t3, { A: () => s3 }), He(), Xe(), qe(), De(), We(), Fe(), ze(), Ke(), Be(), Qe(), Je(), $e(), Ge();
    })), qe = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => InboundTriggerClientMatchObject }), Be(), u(), a(), zn(), g();
      class InboundTriggerClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.composerSuggestions;
        }
        async onMatch(e4, t4) {
          const n3 = (0, zn().$T)(t4.getState());
          if (!n3 || n3.priority > e4.priority) {
            const n4 = t4.getState(), { welcomeParts: s3 } = e4;
            if (n4.newConversation?.composerState?.disabled && !e4?.composerDisabled && t4.dispatch((0, li.N$)({ visible: true })), s3?.length ? t4.dispatch((0, li.yQ)(s3, true)) : t4.dispatch((0, a().Ak)(e4.suggestionParts, true)), s3?.length) {
              const e5 = s3.flatMap(((e6) => e6.body || [])).filter(((e6) => !!e6 && "messengerCard" === e6.type));
              e5.length > 0 && await Promise.all(e5.map(((e6) => t4.dispatch((0, g()._D)(ni.Ay, e6, false)))));
            }
          }
          t4.dispatch((0, u()._L)(e4));
        }
        onUnmatch(e4) {
          e4.dispatch((0, u().N7)(this.getRulesetId()));
        }
        shouldProcessSequentially() {
          return false;
        }
      }
    })), We = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => MessengerTriggerClientMatchObject }), Be(), Ws();
      const s3 = ii()()("intercom.client-match-object.messenger-trigger");
      class MessengerTriggerClientMatchObject extends Be().A {
        constructor(...e4) {
          super(...e4), this._node = void 0;
        }
        selectMatchObject() {
          return null;
        }
        onMatch(e4, t4) {
          this._node = this._findDOMNode(e4) ?? void 0, t4.dispatch((0, mi.E$)(e4, ni.Ay));
        }
        onUnmatch(e4) {
          e4.dispatch((0, mi.k6)(this.messengerTriggerId()));
        }
        onRefreshActiveMatch(e4, t4) {
          this._shouldRefreshActiveMatch() && (s3(`TriggerId=${e4.id} (${e4.selector}) is missing from the page, re-attaching listener`), this.onUnmatch(t4), this.onMatch(e4, t4));
        }
        shouldProcessSequentially() {
          return false;
        }
        messengerTriggerId() {
          return this.getSerializedObject().id;
        }
        _shouldRefreshActiveMatch() {
          return Boolean(this._node && !this._documentContains(this._node));
        }
        _findDOMNode(e4) {
          return window.parent.document.querySelector(e4.selector);
        }
        _documentContains(e4) {
          return window.parent.document.contains ? window.parent.document.contains(e4) : window.parent.document.body.contains(e4);
        }
      }
    })), Ge = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => NudgeClientMatchObject }), Be(), we();
      class NudgeClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.nudge;
        }
        onMatch(e4, t4) {
          if (!e4) return;
          if (t4.getState().nudge) return;
          try {
            const t5 = we().s.get("viewed-nudges");
            if (-1 !== (t5 ? JSON.parse(t5) : []).indexOf(e4.id)) return;
          } catch {
          }
          const n3 = (0, fi._J)(e4);
          t4.dispatch((0, v().b)(n3));
        }
        shouldProcessSequentially() {
          return true;
        }
      }
    })), Ke = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => PostClientMatchObject }), Be();
      class PostClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.post;
        }
        onMatch(e4, t4) {
          e4 && t4.dispatch((0, li.Fo)(ni.Ay, (0, ni.ys)(e4)));
        }
      }
    })), Je = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => SeriesConditionClientMatchObject }), Be();
      class SeriesConditionClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.seriesCondition;
        }
        onMatch(e4, t4) {
          const { session: n3 } = t4.getState();
          t4.dispatch((0, vi.oi)(ni.Ay, n3, window.parent.location.href, null, null, {}, true, void 0, "apiUpdate"));
        }
      }
    })), Qe = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => SurveyClientMatchObject }), Be(), S();
      class SurveyClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.survey;
        }
        onMatch(e4, t4) {
          if (!e4) return;
          const n3 = (0, fi.Hd)(e4);
          n3 && t4.dispatch((0, S().wj)(n3));
        }
      }
    })), Xe = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => TourClientMatchObject }), Be();
      class TourClientMatchObject extends Be().A {
        selectMatchObject(e4) {
          return e4.tour;
        }
        matchOnMobileBrowser() {
          return false;
        }
        onMatch(e4, t4) {
          t4.dispatch((0, ti.Tc)(ni.Ay.buildTour(e4)));
        }
      }
    })), Ze = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => ClientMatchRunner }), Ve(), Ws(), et();
      const s3 = ii()()("intercom.client-matching.client-match-runner");
      class ClientMatchRunner {
        constructor(e4) {
          this.clientMatches = [], this.activeClientMatchIds = {}, this.inFlightMatches = {}, this.evalLoop = void 0, this.store = void 0, this.store = e4;
        }
        start() {
          void 0 === this.evalLoop && (s3("Starting evaluation loop"), this.evalLoop = setInterval((() => this.performClientMatching()), 500));
        }
        stop() {
          void 0 !== this.evalLoop && (s3("Stopping evaluation loop"), window.clearInterval(this.evalLoop), this.evalLoop = void 0);
        }
        updateClientMatches(e4, t4) {
          return this._removeMissingMatches(e4, t4), this._addNewMatches(e4), this.performClientMatching();
        }
        performClientMatching() {
          const e4 = this._evaluateClientMatches();
          return (0, et().T)(e4, this.store.getState()), this._processResults(e4);
        }
        _evaluateClientMatches() {
          const e4 = { positiveMatches: [], negativeMatches: [] };
          return this.clientMatches.forEach(((t4) => {
            t4.evaluatePredicates() ? e4.positiveMatches.push(t4) : e4.negativeMatches.push(t4);
          })), e4;
        }
        _processResults(e4) {
          e4.negativeMatches.forEach(((e5) => {
            const t5 = e5.getRulesetId();
            this.activeClientMatchIds[t5] && (e5.unmatch(this.store), delete this.activeClientMatchIds[t5], e5.canRematch() || this._removeClientMatch(e5));
          }));
          const t4 = [], n3 = e4.positiveMatches.map(((e5) => {
            const n4 = e5.getRulesetId();
            if (this.activeClientMatchIds[n4]) return e5.refreshActiveMatch(this.store), this.inFlightMatches[n4];
            if (this.activeClientMatchIds[n4] = true, e5.shouldProcessSequentially()) return t4.push(e5);
            {
              const t5 = e5.match(this.store);
              return this.inFlightMatches[n4] = t5.catch((() => {
              })), t5;
            }
          }));
          return (async () => {
            await Promise.all(n3);
            for (const e5 of t4) await e5.match(this.store);
          })();
        }
        _addNewMatches(e4) {
          for (const t4 of e4) this.clientMatches.find(((e5) => e5.getRulesetId() === t4.ruleset_id)) || this.clientMatches.push((0, Ve().A)(t4));
          this._evaluateClientMatches();
        }
        _removeMissingMatches(e4, t4) {
          for (let n3 = this.clientMatches.length - 1; n3 >= 0; n3--) {
            const s4 = this.clientMatches[n3];
            s4.isMatchableInLocation(t4) && !e4.find(((e5) => e5.ruleset_id === s4.getRulesetId())) && (this.activeClientMatchIds[s4.getRulesetId()] && (s4.unmatch(this.store), delete this.activeClientMatchIds[s4.getRulesetId()]), this._removeClientMatch(s4));
          }
        }
        _removeClientMatch(e4) {
          this.clientMatches.splice(this.clientMatches.indexOf(e4), 1);
        }
      }
    })), Ye = n2.cw((function(e3, t3) {
      n2.d(t3, ["N", 0, { WEB_PING: 0, EVENT_TRIGGER: 12, WEB_MESSENGER_OPEN: 14 }]);
    })), et = n2.cw((function(e3, t3) {
      n2.d(t3, { T: () => i2 }), $n(), Ws();
      const s3 = ii()()("intercom.client-matching.matches-filters.filter-outbound-bots");
      function i2(e4, t4) {
        const n3 = (function(e5) {
          return e5.positiveMatches.filter(r2);
        })(e4);
        if (0 === n3.length) return;
        if (e4.positiveMatches = e4.positiveMatches.filter(((e5) => !r2(e5))), t4.user.preventMultipleInboundConversation && (0, $n().A)(t4)) return void s3("Skipping outbound bot match in order to prevent multiple inbound conversations");
        const i3 = n3[0];
        e4.positiveMatches.push(i3);
      }
      function r2(e4) {
        return "custom_bot" === e4.getObjectType();
      }
    })), tt = () => n2(32208), nt = () => n2(97775), st = () => n2(40156), it = () => n2(66854), rt = () => n2(98616), ot = () => n2(35612), at = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => SalesforceInAppMessagingClient }), we(), R(), Ws(), Se();
      const s3 = ii()()("intercom.standalone.salesforce-messaging-client"), i2 = ["mousemove", "click", "keyup", "focus", "visibilitychange"], r2 = ["CONVERSATION_ROUTING_RESULT", "CONVERSATION_PARTICIPANT_CHANGED", "CONVERSATION_MESSAGE", "CONVERSATION_TYPING_STARTED_INDICATOR", "CONVERSATION_TYPING_STOPPED_INDICATOR", "CONVERSATION_CLOSE_CONVERSATION"];
      class SalesforceInAppMessagingClient {
        constructor({ appId: e4, hostname: t4, organizationId: n3, userVerificationEnabled: i3, environmentId: r3, dispatch: o2, inAppMessagingConfig: a2 = null, store: c2 }) {
          this.appId = void 0, this.hostname = void 0, this.organizationId = void 0, this.userVerificationEnabled = void 0, this.environmentId = void 0, this.clientState = zs().L.NotInitialized, this.subscribedToEvents = void 0, this.eventSourceErrorCount = void 0, this.inAppMessagingConfig = void 0, this.dispatch = void 0, this.store = void 0, this.tabId = void 0, this.handovers = void 0, this.lastTokenResetTime = void 0, this.heartbeatTimer = null, this.refreshTokenTimer = null, this.es = null, this.tokenFetchPromise = null, this.handleEvent = async (e5) => {
            try {
              this.infoLog("handleEvent", "Raw Event", `event=${JSON.stringify(e5)}`), this.eventSourceErrorCount = 0;
              const t5 = { id: e5.lastEventId, type: e5.type, data: JSON.parse(e5.data) };
              this.infoLog("handleEvent", "Transformed Event", `event=${JSON.stringify(t5)}`), await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/events`, session: this.getSession(), params: { app_id: this.appId, access_token: this.inAppMessagingConfig?.accessToken, events: JSON.stringify([t5]) } }), this.setLastEventId(Number(t5.id));
            } catch (t5) {
              this.infoLog("handleEvent", "failed to handle event", `error=${t5}`, `event=${JSON.stringify(e5)}`);
            }
          }, this.handleActiveTabEvent = (0, de().n)((() => {
            s3("[handleActiveTabEvent]", this.isActiveTab(), document.visibilityState), this.isActiveTab() || "visible" !== document.visibilityState || (this.infoLog("handleActiveTabEvent", "Setting active tab id"), this.setActiveTabId(), this.getOrUpdateToken());
          }), 1e3), this.checkActiveTabLease = (0, de().n)(((e5) => {
            this.isActiveTab() || setTimeout((() => {
              const e6 = we().L.get((0, Se().do)(this.appId));
              if (!e6) return;
              const t5 = JSON.parse(e6);
              t5 && t5.tabId !== this.tabId && Date.now() - t5.lastSeenAt > 6e4 && (this.infoLog("checkActiveTabLease", "active tab lease expired, setting active tab id"), this.setActiveTabId());
            }), e5);
          }), 1e3), this.handleStorageEvent = (e5) => {
            const t5 = this.getStorageKey();
            if (!e5.key?.includes(t5)) return;
            const n4 = we().L.get(t5);
            if (n4) try {
              const e6 = JSON.parse(n4);
              if (!e6.inAppMessagingConfig?.accessToken) return;
              (!this.inAppMessagingConfig?.accessToken || e6?.lastTokenResetTime > this?.lastTokenResetTime) && (this.infoLog("handleStorageEvent", "token reset time mismatch, updating token"), this.lastTokenResetTime = e6.lastTokenResetTime, this.inAppMessagingConfig = e6.inAppMessagingConfig, this.subscribeToEvents());
            } catch (e6) {
              this.infoLog("handleStorageEvent", "failed to handle storage event", `error=${e6}`);
            }
          }, this.appId = e4, this.hostname = t4, this.organizationId = n3, this.userVerificationEnabled = i3, this.environmentId = r3 || (0, Z().u)(), this.inAppMessagingConfig = a2, this.dispatch = o2, this.tabId = (0, qs().l)(), this.subscribedToEvents = false, this.eventSourceErrorCount = 0, this.store = c2, this.lastTokenResetTime = 0, this.setState(zs().L.NotInitialized), this.addActiveTabEventListeners(), this.handovers = [], "visible" === document.visibilityState && (s3("[constructor] Setting active tab id", this.tabId), this.setActiveTabId());
        }
        async handoverToSalesforce(e4) {
          try {
            if (this.isActiveTab() || this.claimActiveTabIfLeaseFree(), !this.isActiveTab()) return void this.infoLog("handoverToSalesforce", "not active tab, skipping handover", `conversationToHandoverId=${e4}`);
            if (-1 !== this.handovers.indexOf(e4)) return void this.infoLog("handoverToSalesforce", "handover in progress", `conversationToHandoverId=${e4}`);
            if (this.handovers.push(e4), this.infoLog("handoverToSalesforce", "handover to salesforce", `conversationToHandoverId=${e4}`), this.inAppMessagingConfig ? (this.infoLog("handoverToSalesforce", "refreshing token before handoff", `conversationToHandoverId=${e4}`), await this.getOrUpdateToken(), this.setState(zs().L.Initialized)) : (this.infoLog("handoverToSalesforce", "getting token", `conversationToHandoverId=${e4}`), await this.getToken()), !this.inAppMessagingConfig?.accessToken) return void this.infoLog("handoverToSalesforce", "no access token", `conversationToHandoverId=${e4}`);
            this.infoLog("handoverToSalesforce", "creating conversation", `conversationToHandoverId=${e4}`), this.createConversation(e4);
          } catch (t4) {
            this.infoLog("handoverToSalesforce", "failed to handover to salesforce", `error=${t4}`, `conversationToHandoverId=${e4}`);
          }
        }
        async refreshTokenIfExpired() {
          this.infoLog("refreshTokenIfExpired", "attempting to refresh token if expired"), this.userVerificationEnabled && this.inAppMessagingConfig?.accessToken && (0, ie().b)(this.inAppMessagingConfig.accessToken) && (this.infoLog("refreshTokenIfExpired", "token is expired, refreshing"), await this.getToken());
        }
        async getToken() {
          if (this.isActiveTab()) {
            if (this.clientState === zs().L.GettingToken) return this.infoLog("getToken", "already fetching token, awaiting in-flight request"), void await this.tokenFetchPromise;
            this.tokenFetchPromise = this.fetchToken();
            try {
              await this.tokenFetchPromise;
            } finally {
              this.tokenFetchPromise = null;
            }
          } else this.infoLog("getToken", "not active tab", `clientState=${this.clientState}`);
        }
        async fetchToken() {
          try {
            this.infoLog("getToken", "getting token"), this.setState(zs().L.GettingToken);
            const e4 = { app_id: this.appId, tab_id: this.tabId };
            this.userSalesforceIdentityToken() && (e4.salesforce_identity_token = this.userSalesforceIdentityToken());
            const t4 = await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/get_token`, session: this.getSession(), params: e4 });
            t4?.ok && (this.lastTokenResetTime = Date.now(), this.inAppMessagingConfig = t4.body, this.setState(zs().L.Initialized), this.startTokenRefreshTimer());
          } catch (e4) {
            this.infoLog("getToken", "failed to get token", `error=${e4}`), this.setState(zs().L.NotInitialized), this.stopTokenRefreshTimer();
          } finally {
            this.clientState === zs().L.GettingToken && (this.setState(zs().L.NotInitialized), this.stopTokenRefreshTimer());
          }
        }
        async updateToken() {
          if (this.isActiveTab() && this.inAppMessagingConfig) {
            this.infoLog("updateToken", "updating token");
            try {
              const e4 = await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/update_token`, session: this.getSession(), params: { app_id: this.appId, access_token: this.inAppMessagingConfig?.accessToken } });
              if (e4?.ok) return this.inAppMessagingConfig.accessToken = e4.body.accessToken, this.setState(zs().L.Initialized), this.startTokenRefreshTimer(), this.subscribeToEvents();
            } catch (e4) {
              this.infoLog("updateToken", "failed to update token", `error=${e4}`);
            }
            this.inAppMessagingConfig = null, this.stopTokenRefreshTimer(), this.saveStateToStorage(), await this.getToken();
          } else this.infoLog("updateToken", "not active tab or no inAppMessagingConfig");
        }
        async getOrUpdateToken() {
          this.shouldGetToken() ? await this.getToken() : this.inAppMessagingConfig && await this.updateToken();
        }
        shouldGetToken() {
          return (this.userVerificationEnabled || this.userSalesforceIdentityToken()) && (!this.inAppMessagingConfig || this.connectionType() === zs().X.Unverified);
        }
        async performHealthCheck(e4) {
          if (this.infoLog("performHealthCheck", "performing health check", `conversationId=${e4}`), this.isActiveTab()) try {
            if (!this.inAppMessagingConfig?.accessToken) return void this.infoLog("performHealthCheck", "no access token, skipping health check");
            const t4 = await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/health_check`, session: this.getSession(), params: { app_id: this.appId, access_token: this.inAppMessagingConfig?.accessToken, conversation_id: e4, tab_id: this.tabId, connection_type: this.connectionType() } });
            t4?.ok || this.connectionType() !== zs().X.Verified || (this.infoLog("performHealthCheck", "health check failed, getting new token"), this.getToken());
          } catch (e5) {
            this.infoLog("performHealthCheck", "failed to perform health check", `error=${e5}`);
          }
          else this.infoLog("performHealthCheck", "not active tab, skipping health check");
        }
        async createConversation(e4) {
          try {
            if (!this.isActiveTab() || this.clientState === zs().L.CreatingConversation) return void this.infoLog("createConversation", "not active tab or already fetching token", `clientState=${this.clientState}`);
            this.setState(zs().L.CreatingConversation), this.infoLog("createConversation", "creating conversation", `conversationId=${e4}`);
            const t4 = await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/create_conversation`, session: this.getSession(), params: { app_id: this.appId, conversation_id: e4, access_token: this.inAppMessagingConfig?.accessToken, tab_id: this.tabId } }).catch(((t5) => {
              const n3 = JSON.parse(t5), { retry_after: s4, retryable: i3 } = n3?.body || {};
              if (!(i3 && s4 && s4 > 0)) throw t5;
              setTimeout((() => {
                this.createConversation(e4);
              }), s4);
            }));
            t4?.ok && (this.setState(zs().L.CheckingForMessages), this.subscribeToEvents());
          } catch (e5) {
            this.infoLog("createConversation", "failed to create conversation", `error=${e5}`), this.setState(zs().L.NotInitialized);
          } finally {
            this.clientState === zs().L.CreatingConversation && this.setState(zs().L.NotInitialized);
          }
        }
        async sendMessage(e4, t4, n3) {
          try {
            if (!t4) return void this.errorLog("sendMessage", "missing partId, cannot send", `conversationId=${e4}`);
            if (!await this.recoverAndValidate()) return void this.errorLog("sendMessage", "no access token after recovery, dropping message", `conversationId=${e4}`, `partId=${t4}`);
            await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/send_in_app_message`, session: this.getSession(), params: { app_id: this.appId, conversation_id: e4, access_token: this.inAppMessagingConfig?.accessToken, part_id: t4, text: n3 } });
          } catch (n4) {
            this.errorLog("sendMessage", "failed to send message", `error=${n4}`, `conversationId=${e4}`, `partId=${t4}`);
          }
        }
        async sendFile(e4, t4, n3, s4) {
          try {
            if (!t4) return void this.errorLog("sendFile", "missing partId, cannot send", `conversationId=${e4}`);
            if (!await this.recoverAndValidate()) return void this.errorLog("sendFile", "no access token after recovery, dropping file", `conversationId=${e4}`, `partId=${t4}`);
            const i3 = { app_id: this.appId, conversation_id: e4, access_token: this.inAppMessagingConfig?.accessToken, part_id: t4, url: n3 };
            s4 && (i3.attribution = s4), await _i.A.post({ url: `${(0, R().zj)().api_base}/messenger/web/standalone/salesforce/send_file`, session: this.getSession(), params: i3 });
          } catch (n4) {
            this.errorLog("sendFile", "failed to send file", `error=${n4}`, `conversationId=${e4}`, `partId=${t4}`);
          }
        }
        async subscribeToEvents() {
          this.subscribedToEvents && (this.infoLog("subscribeToEvents", "already subscribed"), this.disconnectEventSource()), this.infoLog("subscribeToEvents", "subscribing to events");
          const e4 = `${this.hostname}/eventrouter/v1/sse`, t4 = { Accept: "text/event-stream", Authorization: `Bearer ${this.inAppMessagingConfig?.accessToken}`, "X-Org-Id": this.organizationId, "Last-Event-Id": this.inAppMessagingConfig?.lastEventId?.toString() || "" };
          this.es = new yi.G(e4, { fetch: (e5, n3) => fetch(e5, Object.assign({}, n3, { headers: Object.assign({}, n3.headers, t4) })) }), r2.forEach(((e5) => {
            this.es?.addEventListener(e5, this.handleEvent);
          })), this.es?.addEventListener("error", ((e5) => {
            if (this.infoLog("subscribeToEvents", "EventSource error", `code=${e5.code}`, `message=${e5.message}`), this.eventSourceErrorCount++, this.disconnectEventSource(), this.eventSourceErrorCount > 3) return;
            const t5 = Math.min(1e3 * 2 ** this.eventSourceErrorCount, 1e4);
            setTimeout((() => {
              s3("[subscribeToEvents] EventSource reconnection", t5), this.subscribeToEvents();
            }), t5);
          })), this.setState(zs().L.CheckingForMessages), this.subscribedToEvents = true;
        }
        setLastEventId(e4) {
          !this.inAppMessagingConfig || this.inAppMessagingConfig && this.inAppMessagingConfig.lastEventId > e4 || (s3("[setLastEventId] Setting last event id", e4), this.inAppMessagingConfig.lastEventId = e4, this.saveStateToStorage());
        }
        startHeartbeat() {
          this.writeHeartbeatRecord(), this.heartbeatTimer || (this.heartbeatTimer = setInterval((() => {
            this.isActiveTab() ? this.writeHeartbeatRecord() : this.stopHeartbeat();
          }), 5e3));
        }
        writeHeartbeatRecord() {
          const e4 = { tabId: this.tabId, lastSeenAt: Date.now() };
          we().L.set((0, Se().do)(this.appId), JSON.stringify(e4));
        }
        stopHeartbeat() {
          this.heartbeatTimer && (clearInterval(this.heartbeatTimer), this.heartbeatTimer = null);
        }
        startTokenRefreshTimer() {
          this.userVerificationEnabled && (this.stopTokenRefreshTimer(), this.refreshTokenTimer = setInterval((() => {
            this.isActiveTab() ? this.refreshTokenIfExpired() : this.stopTokenRefreshTimer();
          }), 6e4));
        }
        stopTokenRefreshTimer() {
          this.refreshTokenTimer && (clearInterval(this.refreshTokenTimer), this.refreshTokenTimer = null);
        }
        setActiveTabId() {
          this.isActiveTab() || (this.infoLog("setActiveTabId", "setting active tab id"), we().L.set(Se().vq, this.tabId), this.readTokenFromStorage(), this.startHeartbeat());
        }
        claimActiveTabIfLeaseFree() {
          const e4 = we().L.get((0, Se().do)(this.appId));
          if (!e4) return void this.setActiveTabId();
          let t4;
          try {
            t4 = JSON.parse(e4);
          } catch (e5) {
            this.infoLog("claimActiveTabIfLeaseFree", "failed to parse heartbeat", `error=${e5}`);
          }
          const n3 = Date.now() - Number(t4?.lastSeenAt);
          t4?.tabId === we().L.get(Se().vq) && n3 >= 0 && n3 <= 6e4 || this.setActiveTabId();
        }
        getStorageKey() {
          return this.environmentId ? (0, Se().Wo)(this.appId, this.environmentId) : (0, Se().el)(this.appId);
        }
        isActiveTab() {
          const e4 = we().L.get(Se().vq);
          s3("[isActiveTab] Checking if tab is active", e4, this.tabId);
          const t4 = e4 === this.tabId;
          return t4 || this.checkActiveTabLease(200 * Math.random()), t4;
        }
        addActiveTabEventListeners() {
          i2.forEach(((e4) => {
            window.addEventListener(e4, this.handleActiveTabEvent), (0, it().$)()?.addEventListener(e4, this.handleActiveTabEvent);
          })), window.addEventListener("storage", this.handleStorageEvent), (0, it().$)()?.addEventListener("storage", this.handleStorageEvent);
        }
        removeActiveTabEventListeners() {
          i2.forEach(((e4) => {
            window.removeEventListener(e4, this.handleActiveTabEvent), (0, it().$)()?.removeEventListener(e4, this.handleActiveTabEvent);
          })), window.removeEventListener("storage", this.handleStorageEvent), (0, it().$)()?.removeEventListener("storage", this.handleStorageEvent);
        }
        getSession() {
          return this.store?.getState().session;
        }
        disconnectEventSource() {
          this.es?.close(), this.es = null, this.subscribedToEvents = false;
        }
        setState(e4) {
          try {
            this.clientState = e4, this.saveStateToStorage();
          } catch (t4) {
            this.infoLog("setState", "failed to set state", `error=${t4}`, `state=${e4}`);
          }
        }
        user() {
          return this.store?.getState().user;
        }
        userSalesforceIdentityToken() {
          return this.user()?.customAttributes?.salesforce_identity_token;
        }
        connectionType() {
          const e4 = this.inAppMessagingConfig?.context?.endUser?.subject?.toLowerCase() || "";
          return -1 !== e4.indexOf("/unauth/") ? zs().X.Unverified : -1 !== e4.indexOf("/auth/") ? zs().X.Verified : zs().X.Unknown;
        }
        readTokenFromStorage() {
          this.infoLog("readTokenFromStorage", "reading token from storage");
          const e4 = this.getStorageKey(), t4 = we().L.get(e4);
          if (!t4) return void this.infoLog("readTokenFromStorage", "no client state found");
          const n3 = JSON.parse(t4);
          n3?.inAppMessagingConfig?.accessToken ? (this.inAppMessagingConfig = n3.inAppMessagingConfig, this.lastTokenResetTime = n3.lastTokenResetTime || 0, this.infoLog("readTokenFromStorage", "found token in storage, updated")) : this.infoLog("readTokenFromStorage", "no token found in storage");
        }
        saveStateToStorage() {
          if (!this.isActiveTab()) return void s3("[saveStateToStorage] Not active tab, skipping save");
          const e4 = this.getStorageKey();
          we().L.set(e4, JSON.stringify({ appId: this.appId, hostname: this.hostname, organizationId: this.organizationId, environmentId: this.environmentId, clientState: this.clientState, inAppMessagingConfig: this.inAppMessagingConfig, lastTokenResetTime: this.lastTokenResetTime, userVerificationEnabled: this.userVerificationEnabled }));
        }
        hasFreshToken() {
          const e4 = this.inAppMessagingConfig?.accessToken;
          return !!e4 && (!this.userVerificationEnabled || !(0, ie().b)(e4));
        }
        async recoverAccessToken() {
          if (this.hasFreshToken()) return true;
          if (this.readTokenFromStorage(), this.hasFreshToken()) return this.infoLog("recoverAccessToken", "recovered fresh token from storage"), true;
          if (await this.getToken(), this.inAppMessagingConfig?.accessToken) return this.infoLog("recoverAccessToken", "recovered token via getToken"), true;
          this.readTokenFromStorage();
          const e4 = !!this.inAppMessagingConfig?.accessToken;
          return this.infoLog("recoverAccessToken", e4 ? "recovered token from storage (concurrent tab)" : "no token available after re-read"), e4;
        }
        async recoverAndValidate() {
          if (!await this.recoverAccessToken()) return false;
          if (!this.userVerificationEnabled) return true;
          await this.refreshTokenIfExpired();
          const e4 = !(0, ie().b)(this.inAppMessagingConfig?.accessToken || "");
          return e4 || this.infoLog("recoverAndValidate", "token still expired after refresh"), e4;
        }
        buildLoggingString(e4, t4, ...n3) {
          const s4 = this.inAppMessagingConfig?.accessToken?.slice(-6) || "null";
          let i3 = "";
          return n3.length > 0 && (i3 = ` [${n3.map(((e5) => JSON.stringify(e5))).join("] [")}]`), `[app_id=${this.appId}] [token=${s4}] [user_id=${this.user()?.id}] [tabId=${this.tabId}] [method=${e4}] [isActiveTab=${this.isActiveTab()}] ${t4}${i3}`;
        }
        infoLog(e4, t4, ...n3) {
          try {
            const i3 = this.buildLoggingString(e4, t4, ...n3);
            (0, oi.A2)(i3), s3(i3);
          } catch (e5) {
            (0, oi.uo)(`[infoLog] failed to log info error=${e5}`);
          }
        }
        errorLog(e4, t4, ...n3) {
          try {
            const i3 = this.buildLoggingString(e4, t4, ...n3);
            (0, oi.uo)(i3), s3(i3);
          } catch (e5) {
            (0, oi.uo)(`[errorLog] failed to log error error=${e5}`);
          }
        }
      }
    })), ct = n2.cw((function(e3, t3) {
      function s3(e4) {
        const t4 = (0, it().$)();
        if (!t4) return null;
        let n3 = t4.location.href;
        const s4 = () => {
          if (!(0, it().$)()) return;
          const s5 = t4.location.href;
          if (s5 !== n3) {
            n3 = s5;
            try {
              e4();
            } catch (e5) {
              (0, D().l2)(e5, { context: "url-change-listener" });
            }
          }
        }, i2 = t4.history.pushState, r2 = t4.history.replaceState;
        return t4.history.pushState = function(...e5) {
          i2.apply(this, e5), s4();
        }, t4.history.replaceState = function(...e5) {
          r2.apply(this, e5), s4();
        }, t4.addEventListener("popstate", s4), t4.addEventListener("hashchange", s4), () => {
          t4.history.pushState = i2, t4.history.replaceState = r2, t4.removeEventListener("popstate", s4), t4.removeEventListener("hashchange", s4);
        };
      }
      n2.d(t3, { X: () => s3 }), D();
    })), dt = () => n2(36266), ut = () => n2(45991), lt = n2.cw((function(e3, t3) {
      Ds(), Hs();
      const s3 = ({ isMobile: e4, customization: t4 }) => e4 || isNaN(t4.zIndex) ? 2147483001 : t4.zIndex, i2 = (e4) => {
        const { isLauncherEnabled: t4, customization: { verticalPadding: n3 }, launcherText: s4 } = e4;
        if (!t4) return n3;
        return !(!s4 || !s4.trim()) ? n3 : n3 + 48 + 16;
      }, r2 = (e4) => e4.customization?.messengerWidth ?? 400, o2 = (e4) => "dark" === e4.colors?.themeMode ? Ds().e.containerBaseNeutral : Hs().m.containerBaseNeutral, a2 = (e4) => e4.isSpotlightShell ? ((e5) => "dark" === e5.colors?.themeMode ? Ds().e.textDefault : Hs().m.textDefault)(e4) : e4.colors.launcherIconColor, c2 = (e4) => `
  @keyframes intercom-lightweight-app-launcher {
    from {
      opacity: 0;
      transform: scale(0.5);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes intercom-lightweight-app-gradient {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes intercom-lightweight-app-messenger {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    40% {
      opacity: 1;
    }
    100% {
      transform: scale(1);
    }
  }

  .intercom-lightweight-app {
    position: fixed;
    z-index: ${s3(e4)};
    width: 0;
    height: 0;
    font-family: system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
  }

  .intercom-lightweight-app-gradient {
    position: fixed;
    z-index: ${s3(e4) + 1};
    width: 500px;
    height: 500px;
    bottom: 0;
    ${"center" === e4.customization.alignment ? "left: 50%; transform: translateX(-50%);" : `${e4.customization.alignment}: 0;`}
    pointer-events: none;
    background: radial-gradient(
      ellipse at bottom ${e4.customization.alignment},
      rgba(29, 39, 54, 0.16) 0%,
      rgba(29, 39, 54, 0) 72%);
    animation: intercom-lightweight-app-gradient 200ms ease-out;
  }

  .intercom-lightweight-app-launcher {
    position: fixed;
    z-index: ${s3(e4) + 2};
    padding: 0 !important;
    margin: 0 !important;
    border: none;
    bottom: ${((e5) => {
        const { isMobile: t4, customization: n3 } = e5;
        return t4 ? 20 : Math.max(n3.verticalPadding || 20, 20);
      })(e4) + (e4.isSpotlightShell ? 8 : 0)}px;
    ${"center" === e4.customization.alignment ? "left: 50%; transform: translateX(-50%);" : `${e4.customization.alignment}: ${(({ isMobile: e5, customization: t4 }) => e5 ? 20 : t4.horizontalPadding)(e4)}px;`}
    max-width: 48px;
    width: 48px;
    max-height: 48px;
    height: 48px;
    border-radius: 50%;
    background: ${e4.isSpotlightShell ? o2(e4) : e4.colors.primaryColor};
    cursor: pointer;
    box-shadow: 0 1px 6px 0 rgba(0, 0, 0, 0.06), 0 2px 32px 0 rgba(0, 0, 0, 0.16);
    transition: transform 167ms cubic-bezier(0.33, 0.00, 0.00, 1.00);
    box-sizing: content-box;
  }


  .intercom-lightweight-app-launcher:hover {
    transition: transform 250ms cubic-bezier(0.33, 0.00, 0.00, 1.00);
    transform: ${"center" === e4.customization.alignment ? "translateX(-50%) scale(1.1)" : "scale(1.1)"}
  }

  .intercom-lightweight-app-launcher:active {
    transform: ${"center" === e4.customization.alignment ? "translateX(-50%) scale(0.85)" : "scale(0.85)"};
    transition: transform 134ms cubic-bezier(0.45, 0, 0.2, 1);
  }


  .intercom-lightweight-app-launcher:focus {
    outline: none;

    ${e4.accessibility.tabNavigation ? `box-shadow: inset 0 0 0 5px ${(({ accessibility: e5 }) => js().M[e5.accessibilityTheme])(e4)};` : ""}
  }

  .intercom-lightweight-app-launcher-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 48px;
    height: 48px;
    transition: transform 100ms linear, opacity 80ms linear;
  }

  .intercom-lightweight-app-launcher-icon-open {
    ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? "\n        opacity: 0;\n        transform: rotate(30deg) scale(0);\n      " : "\n        opacity: 1;\n        transform: rotate(0deg) scale(1);\n      "}
  }

  .intercom-lightweight-app-launcher-icon-open svg {
    width: 24px;
    height: 24px;
  }

  .intercom-lightweight-app-launcher-icon-open svg path {
    fill: ${a2(e4)};
  }

  .intercom-lightweight-app-launcher-icon-self-serve {
    ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? "\n        opacity: 0;\n        transform: rotate(30deg) scale(0);\n      " : "\n        opacity: 1;\n        transform: rotate(0deg) scale(1);\n      "}
  }

  .intercom-lightweight-app-launcher-icon-self-serve svg {
    height: 44px;
  }

  .intercom-lightweight-app-launcher-icon-self-serve svg path {
    fill: ${a2(e4)};
  }

  .intercom-lightweight-app-launcher-custom-icon-open {
    max-height: 24px;
    max-width: 24px;

    ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? "\n        opacity: 0;\n        transform: rotate(30deg) scale(0);\n      " : "\n        opacity: 1;\n        transform: rotate(0deg) scale(1);\n      "}
  }

  .intercom-lightweight-app-launcher-icon-minimize {
    ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? "\n        opacity: 1;\n        transform: rotate(0deg) scale(1);\n      " : "\n        opacity: 0;\n        transform: rotate(-60deg) scale(0);\n      "}
  }

  .intercom-lightweight-app-launcher-icon-minimize svg path {
    fill: ${a2(e4)};
  }

  /* Extended launcher styles */
  .intercom-lightweight-app-launcher.intercom-launcher-extended {
    width: calc(180px - 30px);
    max-width: calc(180px - 30px);
    height: calc(45px - 26px);
    max-height: calc(45px - 26px);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 12px 16px 12px 12px !important;
    gap: 6px;
    /* Use theme background instead of hardcoded gradient */
    background: ${e4.isSpotlightShell ? o2(e4) : e4.colors.primaryColor};
    border: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0px -2px 50px rgba(0, 0, 0, 0.1);
    ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? "display: none !important;" : ""}
  }

  .intercom-lightweight-app-launcher.intercom-launcher-extended .intercom-lightweight-app-launcher-icon {
    position: relative;
    width: 24px;
    height: 24px;
  }

  .intercom-lightweight-app-launcher-text {
    /* Match text color with launcher icon */
    color: ${a2(e4)};
    font-size: 14px;
    font-weight: 600;
    line-height: 1.5;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 140px;
    opacity: ${e4.isMessengerOpen && !e4.hideLightweightAppMessenger ? 0 : 1};
    transition: opacity 80ms linear;
  }

  .intercom-lightweight-app-messenger {
    position: fixed;
    z-index: ${s3(e4) + 2};
    overflow: hidden;
    background-color: ${o2(e4)};
    animation: intercom-lightweight-app-messenger 250ms cubic-bezier(0, 1, 1, 1);
    transform-origin: bottom ${"center" === e4.customization.alignment ? "center" : e4.customization.alignment};

    ${e4.isMobile ? "\n        top: 0;\n        left: 0;\n        right: 0;\n        bottom: 0;\n      " : e4.customization.embedMessenger ? `
        width: 100%;
        height: ${e4.isLauncherEnabled ? "calc(100% - 84px)" : "100%"};
        max-height: ${e4.isLauncherEnabled ? "calc(100% - 84px)" : "100%"};
        min-height: 80px;
        left: 0;
        right: 0;
        bottom: ${e4.isLauncherEnabled ? "84px" : "0"};
        box-shadow: none;
      ` : `
        width: ${r2(e4)}px;
        height: ${((e5) => `calc(100% - ${20 + i2(e5)}px)`)(e4)};
        max-height: ${((e5) => e5.customization?.messengerHeight ?? 704)(e4)}px;
        min-height: 250px;
        ${"center" === e4.customization.alignment ? `left: calc(50% - ${r2(e4) / 2}px);` : `${e4.customization.alignment}: ${e4.customization.horizontalPadding}px;`}
        bottom: ${i2(e4)}px;
        box-shadow: 0 5px 40px rgba(0,0,0,0.16);
      `}

    border-radius: 24px;
  }

  .intercom-lightweight-app-messenger-header {
    height: 64px;
    border-bottom: none;
    background: ${o2(e4)};
  }

  .intercom-lightweight-app-messenger-footer{
    position:absolute;
    bottom:0;
    width: 100%;
    height: 80px;
    background: ${o2(e4)};
    font-size: 14px;
    line-height: 21px;
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0px 0px 25px rgba(0, 0, 0, 0.05);
  }

  @media print {
    .intercom-lightweight-app {
      display: none;
    }
  }
`;
      n2.d(t3, ["A", 0, c2]);
    })), pt = () => n2(51767), ht = () => n2(7501), gt = n2.cw((function(e3, t3) {
      function s3(e4) {
        const t4 = e4.getSettings(), n3 = t4?.language_override;
        return { appId: e4.store.getState().session?.appId, locale: "string" == typeof n3 ? n3 : void 0 };
      }
      n2.d(t3, { R: () => s3 });
    })), mt = n2.cw((function(e3, t3) {
      function s3(e4) {
        if (void 0 !== e4) try {
          const t4 = new e4.CustomEvent("test", { cancelable: true });
          if (t4.preventDefault(), true !== t4.defaultPrevented) throw new Error("Could not prevent default");
        } catch (t4) {
          const n3 = function(e5, t5) {
            (t5 = t5 || {}).bubbles = !!t5.bubbles, t5.cancelable = !!t5.cancelable;
            const n4 = document.createEvent("CustomEvent");
            n4.initCustomEvent(e5, t5.bubbles, t5.cancelable, t5.detail);
            const s4 = n4.preventDefault;
            return n4.preventDefault = function() {
              s4.call(this);
              try {
                Object.defineProperty(this, "defaultPrevented", { get: function() {
                  return true;
                } });
              } catch (e6) {
                this.defaultPrevented = true;
              }
            }, n4;
          };
          n3.prototype = e4.Event.prototype, e4.CustomEvent = n3;
        }
      }
      n2.d(t3, { A: () => s3 }), n2.dn(s3);
    })), ft = () => n2(76544), vt = () => n2(3663), yt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { tabNavigation: false, accessibilityTheme: "default", secondaryAccessibilityTheme: "light", isModalOpen: false };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().MkI:
            return Object.assign({}, e4, { tabNavigation: t4.tabNavigation });
          case ps().A0U:
            return Object.assign({}, e4, { accessibilityTheme: t4.accessibilityTheme, secondaryAccessibilityTheme: t4.secondaryAccessibilityTheme });
          case ps().q$u:
            return Object.assign({}, e4, { isModalOpen: t4.isModalOpen });
          default:
            return e4;
        }
      }
    })), _t = () => n2(12952), bt = () => n2(3459), St = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = [];
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().E_N:
            return s3;
          case ps().B2F:
            if (t4.articleCollections.length > 0) return t4.articleCollections;
        }
        return e4;
      }
    })), wt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { activeArticleId: null, isLoaded: false, viewStack: [], transitioningBack: false, inSearchBrowse: false, hash: "", articleLocale: null, isStandalone: false, fromHomeScreenSuggestions: false };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().ScQ:
            return parseInt(e4.activeArticleId || "") === parseInt(t4.articleId || "") ? e4 : Object.assign({}, e4, { activeArticleId: t4.articleId, inSearchBrowse: t4.fromBrowseMode, fromHomeScreenSuggestions: t4.fromHomeScreenSuggestions, viewStack: [...e4.viewStack || [], t4.articleId], isLoaded: false, hash: t4.hash });
          case ps().HOi:
            return e4?.articleLocale?.url === t4?.articleLocale?.url ? e4 : Object.assign({}, e4, { activeArticleId: t4.articleId, isLoaded: false, articleLocale: t4.articleLocale });
          case ps().OZy: {
            const { viewStack: t5 = [] } = e4;
            return t5.pop(), t5.length > 0 ? Object.assign({}, e4, { activeArticleId: t5[t5.length - 1], isLoaded: false, transitioningBack: false }) : s3;
          }
          case ps().nQ0:
            return e4.isStandalone || e4.inSearchBrowse ? e4 : s3;
          case ps().BHe:
            return Object.assign({}, e4, { isLoaded: true });
          case ps().exZ:
            return Object.assign({}, e4, { transitioningBack: true });
          case ps().QyU:
            return Object.assign({}, e4, { viewStack: [] });
          case ps().XDr:
            return Object.assign({}, e4, { isStandalone: true, isLoaded: false });
          case ps().vxn:
            return s3;
          default:
            return e4;
        }
      }
    })), It = n2.cw((function(e3, t3) {
      function s3(e4) {
        return Array.isArray(e4) ? e4.map(((e5) => s3(e5))) : e4 && "object" == typeof e4 ? Object.fromEntries(Object.entries(e4).map((([e5, t4]) => [e5, s3(t4)]))) : e4;
      }
      function i2(e4, t4) {
        const n3 = Object.assign({}, e4);
        for (const e5 in t4) {
          if (!Object.hasOwn(t4, e5)) continue;
          const r3 = t4[e5], o3 = n3[e5];
          if (Array.isArray(r3) && Array.isArray(o3)) {
            const t5 = [...o3];
            r3.forEach(((e6, n4) => {
              const r4 = t5[n4];
              e6 && "object" == typeof e6 && !Array.isArray(e6) && r4 && "object" == typeof r4 && !Array.isArray(r4) ? t5[n4] = i2(r4, e6) : t5[n4] = s3(e6);
            })), n3[e5] = t5;
          } else r3 && "object" == typeof r3 && !Array.isArray(r3) && o3 && "object" == typeof o3 && !Array.isArray(o3) ? n3[e5] = i2(o3, r3) : n3[e5] = s3(r3);
        }
        return n3;
      }
      n2.d(t3, { A: () => o2 }), n2.dn(o2);
      const r2 = {};
      function o2(e4 = r2, t4) {
        switch (t4.type) {
          case ps().$aP:
            return Object.assign({}, e4, { [t4.article.id]: Object.assign({}, t4.article) });
          case ps()._aJ: {
            const { articleId: n3, reactionIndex: s4 } = t4;
            if (!Object.hasOwn(e4, n3)) return e4;
            const i3 = e4[n3];
            return Object.assign({}, e4, { [n3]: Object.assign({}, i3, { reactionsReply: Object.assign({}, i3.reactionsReply, { reactionIndex: s4 }) }) });
          }
          case ps().gLH: {
            const { articleId: n3, relatedConversationId: s4 } = t4;
            if (!Object.hasOwn(e4, n3)) return e4;
            const i3 = e4[n3];
            return Object.assign({}, e4, { [n3]: Object.assign({}, i3, { relatedConversationId: s4 }) });
          }
          case ps().B2F: {
            const { articleCollections: n3 } = t4;
            return (function(e5, t5) {
              const n4 = Object.assign({}, e5);
              for (const e6 in t5) {
                if (!Object.hasOwn(t5, e6)) continue;
                const s4 = n4[e6], r3 = t5[e6];
                n4[e6] = i2(s4 || {}, r3);
              }
              return n4;
            })(e4, (0, H().C)(n3));
          }
        }
        return e4;
      }
    })), At = n2.cw((function(e3, t3) {
      const s3 = (0, ai.Z0)({ name: "banners", initialState: [], reducers: {}, extraReducers: (e4) => {
        e4.addMatcher(((e5) => e5.type === ps().A0F), ((e5, t4) => t4.banners ? t4.banners : e5)), e4.addMatcher(((e5) => e5.type === ps().dxz), ((e5, t4) => t4.bannerId && t4.reaction ? e5.map(((e6) => String(e6.banner_id) === String(t4.bannerId) ? Object.assign({}, e6, { selected_reaction: t4.reaction }) : e6)) : e5));
      } }).reducer;
      n2.d(t3, ["A", 0, s3]);
    })), Ct = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { id: null, parts: [], operator: null };
      function i2(e4 = s3, t4) {
        if (t4.type === ps().lTl) {
          if (!(function(e5) {
            return e5.type === ps().lTl;
          })(t4)) return e4;
          const n3 = t4.botIntro;
          return n3 ? Object.assign({}, e4, { id: n3.id, parts: n3.parts, operator: n3.operator ?? null }) : Object.assign({}, e4, s3);
        }
        return e4;
      }
    })), Et = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { isOpen: false, isFetching: true, fetchedCollections: false, fetchingFailed: false, phrase: "", searchResults: [], showSearchResults: false, hasSearchResults: false, routedToNewConversation: false, immediateSearch: false, hideResultsWithDelay: false, closeTransitionEnded: true, searchedPhrase: "", hasViewedAnArticle: false, skipOpenAnimation: false, isViewingArticle: false, isSearchFocused: false, isFetchingSearchResults: false };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().fYk: {
            const { value: n3 } = t4;
            return Object.assign({}, e4, { isSearchFocused: n3 });
          }
          case ps().vxn:
            return e4.isOpen ? Object.assign({}, e4, { isOpen: false, routedToNewConversation: true }) : Object.assign({}, e4, { routedToNewConversation: false });
          case ps().pnh: {
            const { phrase: n3, hideResultsWithDelay: s4 } = t4, i3 = e4.hasSearchResults && 0 === n3?.trim().length;
            return Object.assign({}, e4, { phrase: n3, hideResultsWithDelay: s4, showSearchResults: !i3 && e4.showSearchResults, hasSearchResults: !i3 && e4.hasSearchResults });
          }
          case ps().PIY: {
            const n3 = e4.immediateSearch || t4.immediate;
            return Object.assign({}, e4, { immediateSearch: n3, isFetchingSearchResults: true });
          }
          case ps().rPI: {
            const { searchResults: n3, phrase: s4 } = t4, i3 = Object.assign({}, e4, { isFetchingSearchResults: false });
            return s4 !== i3.phrase ? i3 : Object.assign({}, i3, { fetchingFailed: false, hasSearchResults: true, showSearchResults: e4.immediateSearch, searchResults: n3, immediateSearch: false, searchedPhrase: s4 });
          }
          case ps().Ss3: {
            const { phrase: n3 } = t4, s4 = Object.assign({}, e4, { isFetchingSearchResults: false });
            return n3 !== s4.phrase ? s4 : Object.assign({}, s4, { isFetching: false, fetchingFailed: true, immediateSearch: false });
          }
          case ps().B2F:
            return 1 === t4?.articleCollections?.length ? Object.assign({}, e4, { stackMultilevelCollections: [t4.articleCollections[0].id], fetchedCollections: true, isFetching: false }) : Object.assign({}, e4, { fetchedCollections: true, isFetching: false });
          case ps().BHe:
            return Object.assign({}, e4, { isViewingArticle: true });
          case ps().OZy:
            return e4.isOpen ? Object.assign({}, e4, { hasViewedAnArticle: true, isViewingArticle: false }) : e4;
          case ps().u_9:
            return Object.assign({}, s3, { isFetching: e4.isFetching, hasViewedAnArticle: e4.hasViewedAnArticle });
          case ps().J4C:
            if (e4.isViewingArticle && e4.isOpen) return Object.assign({}, e4, { skipOpenAnimation: true });
            if (!e4.skipOpenAnimation) return Object.assign({}, s3, { isFetching: e4.isFetching });
            break;
          case ps().nQ0:
            return e4.isOpen ? e4 : Object.assign({}, e4, { skipOpenAnimation: false });
        }
        return e4;
      }
    })), Tt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { currentlyResolvingTaskId: null, openChecklistProgressId: null };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().QKW:
            return Object.assign({}, e4, { currentlyResolvingTaskId: t4.taskId });
          case ps().qDy:
            return Object.assign({}, e4, { currentlyResolvingTaskId: null });
          case ps().ubZ:
            return Object.assign({}, e4, { openChecklistProgressId: t4.checklistProgressId });
          case ps().eKX:
            return Object.assign({}, e4, { openChecklistProgressId: null });
          default:
            return e4;
        }
      }
    })), kt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = [];
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().qHe: {
            const n3 = [...e4];
            for (const e5 of t4.checklists) {
              const t5 = n3.findIndex(((t6) => t6.checklistProgressId === e5.checklistProgressId));
              -1 === t5 ? n3.push(e5) : n3[t5] = e5;
            }
            return n3;
          }
          case ps().s30: {
            const { checklistProgressId: n3 } = t4, s4 = e4.findIndex(((e5) => e5.checklistProgressId === n3));
            if (s4 > -1) {
              return [...e4.slice(0, s4), Object.assign({}, e4[s4], { dismissed: true }), ...e4.slice(s4 + 1)];
            }
            return e4;
          }
          case ps().QOB: {
            const { checklistProgressId: n3 } = t4, s4 = e4.findIndex(((e5) => e5.checklistProgressId === n3));
            if (s4 > -1) {
              return [...e4.slice(0, s4), Object.assign({}, e4[s4], { hasUpdatedNotificationDetails: true }), ...e4.slice(s4 + 1)];
            }
            return e4;
          }
          case ps().C2$: {
            const { checklistProgressId: n3, taskId: s4 } = t4, i3 = e4.findIndex(((e5) => e5.checklistProgressId === n3)), r2 = e4[i3]?.taskGroups.findIndex(((e5) => e5.tasks.find(((e6) => e6.id === s4)))), o2 = e4[i3]?.taskGroups[r2].tasks.findIndex(((e5) => e5.id === s4));
            if ((i3 || r2 || o2) < 0) return e4;
            const a2 = e4[i3].taskGroups, c2 = Object.assign({}, a2[r2], { tasks: [...a2[r2].tasks.slice(0, o2), Object.assign({}, a2[r2].tasks[o2], { isComplete: true }), ...a2[r2].tasks.slice(o2 + 1)] });
            return [...e4.slice(0, i3), Object.assign({}, e4[i3], { taskGroups: [...a2.slice(0, r2), c2, ...a2.slice(r2 + 1)] }), ...e4.slice(i3 + 1)];
          }
          case ps().RMQ: {
            const { checklistProgressId: n3, taskId: s4 } = t4;
            return e4.map(((e5) => (e5.checklistProgressId === n3 ? e5.queuedTaskId = s4 : e5.queuedTaskId = void 0, e5)));
          }
          case ps().Igy:
            return e4.map(((e5) => (e5.queuedTaskId = void 0, e5)));
          default:
            return e4;
        }
      }
    })), Ot = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => o2 }), n2.dn(o2), we();
      const s3 = "intercom-expanded-mode", { assign: i2 } = Object;
      function r2() {
        const e4 = we().L.get(s3);
        return !e4 || !!JSON.parse(e4);
      }
      function o2(e4 = (function() {
        return { shouldExpand: r2(), expansionTransitionComplete: false, wasExplicitlyChanged: false, autoExpandedByContent: false };
      })(), t4) {
        switch (t4.type) {
          case ps().v$l:
            return we().L.set(s3, JSON.stringify(t4.shouldExpand)), i2({}, e4, { shouldExpand: t4.shouldExpand, wasExplicitlyChanged: true, autoExpandedByContent: false });
          case ps().sk5:
            return Object.assign({}, e4, { autoExpandedByContent: t4.autoExpand ?? false });
          case ps().UC9:
            return Object.assign({}, e4, { expansionTransitionComplete: true });
          default:
            return e4;
        }
      }
    })), Rt = () => n2(44341), Mt = () => n2(9128), xt = n2.cw((function(e3, t3) {
      const s3 = { content: null };
      const i2 = (e4 = s3, t4) => t4.type === ps().IKJ && (function(e5) {
        return e5.type === ps().IKJ;
      })(t4) ? Object.assign({}, e4, { content: t4.composerContent }) : e4;
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), Nt = () => n2(50558), Pt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => a2 }), n2.dn(a2), hn(), q(), Mt(), D();
      const s3 = ["ticket"];
      const { assign: i2 } = Object, r2 = { fetchState: "partial", isFetching: false, isUpdating: false, read: true, dismissed: false, preventEndUserReplies: false, parts: [], participants: [], isEmailAttributeCollectorInserted: false, composerSuggestions: Mt().n6, salesforce_external_reference: void 0, composerState: { visible: false } };
      function o2(e4, t4) {
        return void 0 !== e4 ? e4 : t4;
      }
      function a2(e4 = r2, t4) {
        switch (t4.type) {
          case ps().LLJ: {
            const { conversationId: n3, isUpdating: s4 } = t4;
            return (0, D().ZQ)({ category: "get-conversation", message: "Executing GET_CONVERSATION_REQUEST", data: { conversationId: n3 }, level: "info" }), i2({}, e4, { id: o2(e4.id, n3), fetchState: o2(e4.fetchState, "partial"), isFetching: true, isUpdating: s4, read: o2(e4.read, true), dismissed: o2(e4.dismissed, false), preventEndUserReplies: o2(e4.preventEndUserReplies, false), parts: o2(e4.parts, []) });
          }
          case ps().E08:
            return i2({}, e4, { isFetching: false, isUpdating: false });
          case ps().onX:
          case ps().fEC: {
            const n3 = t4.conversation, i3 = n3.parts.some(((e5) => !e5.author?.isAdmin));
            (0, D().ZQ)({ category: "get-conversation", message: "Executing GET_CONVERSATION_SUCCESS", data: { conversationId: n3.id, userParticipated: i3 }, level: "info" }), n3.parts = (0, q().kg)(n3, e4), n3.composerState = (0, q().XU)(n3, e4);
            const { ticket: r3 } = n3, o3 = (function(e5, t5) {
              if (null == e5) return {};
              var n4 = {};
              for (var s4 in e5) if ({}.hasOwnProperty.call(e5, s4)) {
                if (-1 !== t5.indexOf(s4)) continue;
                n4[s4] = e5[s4];
              }
              return n4;
            })(n3, s3), a3 = (0, hn().A)(e4.parts, t4), c2 = a3.map(((e5) => e5.id));
            (0, D().ZQ)({ category: "get-conversation", message: "Returning data from GET_CONVERSATION_SUCCESS", data: { conversationId: n3.id, partIds: c2 }, level: "info" });
            const d2 = Object.assign({}, e4, o3, { salesforce_external_reference: n3.salesforce_external_reference, fetchState: "all", isFetching: false, isUpdating: false, userParticipated: i3, parts: a3 });
            return r3 && (d2.ticketId = r3.id), d2;
          }
          case ps().cx4:
          case ps().ZS9:
          case ps().DzL: {
            const n3 = "conversation" in t4 ? t4.conversation : void 0;
            return n3 && (n3.parts = (0, q().kg)(n3, e4), n3.composerState = (0, q().XU)(n3, e4)), i2({}, e4, n3, { fetchState: "all", isFetching: false, isUpdating: false, userParticipated: true, parts: (0, hn().A)(e4.parts, t4) });
          }
          case ps().yM5:
          case ps().TmQ:
            return i2({}, e4, { read: true });
          case ps().u0c:
            return i2({}, e4, { read: true, readAt: t4.readAt });
          case ps().sUS:
            return i2({}, e4, { dismissed: true });
          case ps().HMu:
          case ps().PzS: {
            const { createdAt: n3 } = t4.part;
            return i2({}, e4, { userParticipated: true, lastPartCreatedAt: n3, parts: (0, hn().A)(e4.parts, t4), excludeFromConversationsList: !e4.ticketId && e4.excludeFromConversationsList, eligibleForRecentConversations: !(!e4.ticketId || !e4.excludeFromConversationsList) || e4.eligibleForRecentConversations });
          }
          case ps().Fn8:
            return i2({}, e4, { parts: (0, hn().A)(e4.parts, t4) });
          case ps().alM:
            return i2({}, e4, { parts: (0, hn().A)(e4.parts, t4), footerNotice: e4.footerNotice });
          case ps().uvI: {
            const n3 = Object.assign({}, t4.conversation);
            return n3.composerState = (0, q().XU)(n3, e4), n3.ticket && (n3.ticketId = n3.ticket.id), i2({}, e4, n3, { fetchState: "all", isFetching: false, isUpdating: false });
          }
          case ps().P5y: {
            if (e4.id !== t4.conversationId) return e4;
            const n3 = (0, q().XU)({ composerState: t4.composerState, id: t4.conversationId }, e4);
            return i2({}, e4, { composerState: n3 });
          }
          case ps().AdL: {
            const { part: n3 } = t4, s4 = n3.author && !n3.author.isSelf, r3 = ("teammate_joined" === n3.partType || "assignment" === n3.partType) && n3.author?.isAdmin && !n3.author?.isBot, o3 = n3.author, a3 = r3 && o3 ? { uxStyle: "assigned", lastParticipatingAdmin: { id: o3.id, firstName: o3.firstName, initial: o3.initial, isBot: o3.isBot, isActive: true, avatar: o3.avatar } } : {};
            return i2({}, e4, Object.assign({ parts: (0, hn().A)(e4.parts, t4), read: !s4 && e4.read, lastPartCreatedAt: n3.createdAt }, a3));
          }
          case ps().PWC:
          case ps().T4k:
          case ps().ufU:
          case ps().aQ5:
          case ps().ze_:
          case ps().XkL:
          case ps().o_E:
            return i2({}, e4, { parts: (0, hn().A)(e4.parts, t4) });
          case ps().U2d:
            return (0, q().Xc)(t4.reason) ? i2({}, e4, { parts: (0, hn().A)(e4.parts, t4), preventEndUserReplies: true, state: "state_closed" }) : i2({}, e4, { parts: (0, hn().A)(e4.parts, t4) });
          case ps().T$5:
            return i2({}, e4, { parts: (0, hn().A)(e4.parts, t4), footerNotice: e4.footerNotice });
          case ps().fjm:
            return i2({}, e4, { isEmailAttributeCollectorInserted: true });
          case ps().IKJ:
          case ps().A99:
          case ps().iDd:
          case ps().r_1:
            return null == t4.conversationId ? e4 : Object.assign({}, e4, { composerSuggestions: (0, Mt().Ay)(e4.composerSuggestions, t4) });
          default:
            return e4;
        }
      }
    })), Lt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => d2 }), n2.dn(d2), Pt();
      const s3 = ["ticket", "salesforce_external_reference"];
      const { assign: i2 } = Object, r2 = { isFetching: false, pagesFetched: 0, scrollPosition: 0, byId: {}, parts: [], titleUpdates: {} };
      function o2(e4, t4, n3, s4) {
        const { fetchState: r3 } = e4 ?? {};
        return i2({}, e4, { id: t4, fetchState: r3 || "partial", dismissed: n3, read: s4, salesforce_external_reference: e4?.salesforce_external_reference });
      }
      function a2(e4 = {}, t4) {
        switch (t4.type) {
          case ps().Rwq:
          case ps()._bS: {
            const { unreadConversationIds: n3, unreadDismissedConversationIds: s4 } = t4.user || {};
            if (null == n3 && null == s4) return e4;
            const r3 = {};
            return s4 && s4.forEach(((t5) => r3[t5] = o2(e4[t5], t5, true, false))), n3 && n3.forEach(((t5) => r3[t5] = o2(e4[t5], t5, false, false))), i2({}, e4, r3);
          }
          case ps().awp: {
            const { unreadConversationIds: n3, unreadDismissedConversationIds: s4 } = t4.unreadConversations || {}, r3 = {};
            return s4?.forEach(((t5) => r3[t5] = o2(e4[t5], t5, true, false))), n3?.forEach(((t5) => r3[t5] = o2(e4[t5], t5, false, false))), i2({}, e4, r3);
          }
          case ps().mGX:
          case ps()._U8: {
            const n3 = t4.conversations, i3 = (Array.isArray(n3) ? n3 : n3?.conversations ?? []).reduce(((n4, i4) => {
              const { id: r3, updatedAt: o3, lastPartCreatedAt: a3 } = i4;
              return "all" === e4[r3]?.fetchState || e4[r3] && t4.type === ps()._U8 && o3 <= e4[r3].updatedAt || e4[r3] && t4.type === ps().mGX && a3 <= e4[r3].lastPartCreatedAt || (n4[r3] = (function(e5) {
                const { ticket: t5, salesforce_external_reference: n5 } = e5, i5 = (function(e6, t6) {
                  if (null == e6) return {};
                  var n6 = {};
                  for (var s4 in e6) if ({}.hasOwnProperty.call(e6, s4)) {
                    if (-1 !== t6.indexOf(s4)) continue;
                    n6[s4] = e6[s4];
                  }
                  return n6;
                })(e5, s3), r4 = Object.assign({}, i5, { fetchState: "summary", isFetching: false, isUpdating: false, parts: e5.parts.map(((e6) => Object.assign({}, e6, { saveState: "saved" }))), salesforce_external_reference: n5 });
                return t5 && (r4.ticketId = t5.id), r4;
              })(i4)), n4;
            }), {});
            return Object.assign({}, e4, i3);
          }
          case ps().uvI:
          case ps().ZS9:
          case ps().DzL:
          case ps().fEC:
          case ps().onX: {
            const { id: n3 } = t4.conversation || {};
            if (null == n3) return e4;
            const s4 = { [n3]: (0, Pt().A)(e4[n3], t4) };
            return i2({}, e4, s4);
          }
          case ps().vyP: {
            const n3 = t4.conversationId;
            if (null == n3) return e4;
            const s4 = e4[n3];
            if (!s4) return e4;
            const r3 = { [n3]: i2({}, s4, { title: t4.title, titleOrigin: t4.titleOrigin }) };
            return i2({}, e4, r3);
          }
          case ps().ePp: {
            const n3 = t4.conversationId;
            if (null == n3) return e4;
            const s4 = e4[n3];
            if (!s4) return e4;
            const r3 = { [n3]: i2({}, s4, { handoveredTo: t4.handoveredTo }) };
            return i2({}, e4, r3);
          }
          case ps().KH_: {
            const n3 = t4.conversationId;
            if (null == n3) return e4;
            const s4 = e4[n3];
            if (!s4?.header?.collapsed) return e4;
            const r3 = { [n3]: i2({}, s4, { header: i2({}, s4.header, { collapsed: i2({}, s4.header.collapsed, { subtitle: t4.queuePositionText, icon: t4.queuePositionText ? "clock" : null }) }) }) };
            return i2({}, e4, r3);
          }
          case ps().alM:
          case ps().AdL:
          case ps().Fn8:
          case ps().PWC:
          case ps().T4k:
          case ps().HTE:
          case ps().LLJ:
          case ps().E08:
          case ps().PzS:
          case ps().HMu:
          case ps().U2d:
          case ps().yM5:
          case ps().TmQ:
          case ps().u0c:
          case ps().aQ5:
          case ps().cx4:
          case ps().ze_:
          case ps().XkL:
          case ps().iDd:
          case ps().A99:
          case ps().r_1:
          case ps().P5y: {
            const n3 = t4.conversationId;
            if (null == n3) return e4;
            const s4 = { [n3]: (0, Pt().A)(e4[n3], t4) };
            return i2({}, e4, s4);
          }
          case ps().T$5:
          case ps().o_E: {
            const n3 = t4.conversationId;
            if (null == n3 || void 0 === e4[n3]) return e4;
            const s4 = { [n3]: (0, Pt().A)(e4[n3], t4) };
            return i2({}, e4, s4);
          }
          case ps().ufU: {
            const n3 = t4.conversationId;
            if (void 0 === n3) return e4;
            const s4 = { [n3]: (0, Pt().A)(e4[n3], t4) };
            return i2({}, e4, s4);
          }
          case ps().sUS: {
            const n3 = t4?.conversationIds?.reduce(((n4, s4) => (n4[s4] = (0, Pt().A)(e4[s4], t4), n4)), {}) ?? {};
            return i2({}, e4, n3);
          }
          case ps().fjm: {
            const n3 = t4.conversationId;
            if (void 0 === e4[n3]) return e4;
            const s4 = { [n3]: (0, Pt().A)(e4[n3], t4) };
            return i2({}, e4, s4);
          }
          default:
            return e4;
        }
      }
      function c2(e4, t4) {
        const n3 = a2(e4.byId, t4);
        return n3 === e4.byId ? e4 : i2({}, e4, { byId: n3 });
      }
      function d2(e4 = r2, t4) {
        switch (t4.type) {
          case ps().Rwq:
          case ps()._bS:
          case ps().awp:
            return c2(e4, t4);
          case ps().ONK:
            return i2({}, e4, { isFetching: true, requestId: t4.requestId });
          case ps().mGX: {
            const { page: n3, totalPages: s4 } = t4.conversations?.pages ?? {};
            return i2({}, e4, { isFetching: false, requestId: e4.requestId === t4.requestId ? void 0 : e4.requestId, awaitedRequestId: e4.awaitedRequestId === t4.requestId ? void 0 : e4.awaitedRequestId, pagesFetched: n3, totalPages: s4, byId: a2(e4.byId, t4) });
          }
          case ps().x06:
            return i2({}, e4, { isFetching: false, requestId: e4.requestId === t4.requestId ? void 0 : e4.requestId, awaitedRequestId: e4.awaitedRequestId === t4.requestId ? void 0 : e4.awaitedRequestId });
          case ps().dQ0:
            return i2({}, e4, { awaitedRequestId: e4.requestId });
          case ps().uvI:
          case ps().alM:
          case ps().AdL:
          case ps().Fn8:
          case ps().PWC:
          case ps().T4k:
          case ps().IDz:
          case ps().LLJ:
          case ps().E08:
          case ps().fEC:
          case ps().PzS:
          case ps().HMu:
          case ps().U2d:
          case ps().yM5:
          case ps().TmQ:
          case ps().u0c:
          case ps().sUS:
          case ps().DzL:
          case ps().T$5:
          case ps().ufU:
          case ps().aQ5:
          case ps().ze_:
          case ps().XkL:
          case ps().ZS9:
          case ps().o_E:
          case ps().cx4:
          case ps().onX:
          case ps()._U8:
          case ps().iDd:
          case ps().IKJ:
          case ps().A99:
          case ps().r_1:
          case ps().P5y:
            return c2(e4, t4);
          case ps().vyP:
            return i2({}, e4, { byId: a2(e4.byId, t4), titleUpdates: i2({}, e4.titleUpdates, { [t4.conversationId]: Date.now() }) });
          case ps().ePp:
          case ps().KH_:
            return c2(e4, t4);
          case ps().yqk:
            return i2({}, e4, { scrollPosition: t4.scrollPosition });
          case ps().fjm:
            return c2(e4, t4);
          case ps().wAs:
            return t4.idChanged ? i2({}, r2) : e4;
          default:
            return e4;
        }
      }
    })), Ut = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = {};
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().WEx:
            return Object.assign({}, e4, t4.customizationAttributes);
          case ps().PYT:
            return Object.assign({}, e4, t4.customizationAttributes, { isHeightSetByBanner: true });
          default:
            return e4;
        }
      }
    })), jt = n2.cw((function(e3, t3) {
      const s3 = (0, ai.Z0)({ name: "devOverrides", initialState: { forceRtl: false }, reducers: { setForceRtl: (e4, t4) => {
        e4.forceRtl = t4.payload;
      } } }), { setForceRtl: i2 } = s3.actions, r2 = s3.reducer;
      n2.d(t3, ["A", 0, r2]);
    })), Dt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = {};
      function i2(e4 = s3, t4) {
        return t4.type === ps().Prq ? Object.assign({}, e4, { [t4.conversationId]: true }) : e4;
      }
    })), Ht = () => n2(44971), Bt = () => n2(19707), Ft = () => n2(46167), $t = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2), fe();
      const s3 = void 0;
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().AdL:
          case ps().onX:
          case ps().DzL:
          case ps().fEC: {
            if (!e4) return e4;
            const t5 = e4;
            return Object.assign({}, e4, { attributes: t5.attributes.map(((e5) => {
              let n3 = null == e5.value || "" === e5.value ? "unsaved" : "saved";
              return "bot_workflow" === t5.type && "saved" === n3 && (n3 = t5.attribute_collector_locked || e5.attribute_collection_disabled || !e5.attribute_collection_overwritable ? "saved" : "unsaved"), Object.assign({}, e5, { saveState: n3 });
            })) });
          }
          case ps().PWC: {
            if (!e4) return e4;
            const { identifier: n3, value: s4 } = t4;
            return Object.assign({}, e4, { attributes: e4.attributes.map(((e5) => e5.identifier === n3 ? Object.assign({}, e5, { value: s4, saveState: "saving" }) : e5)) });
          }
          case ps().ZS9:
            return e4 ? Object.assign({}, e4, { attributes: e4.attributes.map(((e5) => e5.identifier === t4.identifier ? Object.assign({}, e5, { saveState: "saved" }) : e5)) }) : e4;
          case ps().cx4: {
            if (!e4) return e4;
            const n3 = (0, fe().s3)(t4.error), s4 = n3 ? (0, fe().eR)(n3) : void 0;
            return Object.assign({}, e4, { attributes: e4.attributes.map(((e5) => e5.identifier === t4.identifier ? Object.assign({}, e5, { saveState: "failed", errorCode: s4 }) : e5)) });
          }
          default:
            return e4;
        }
      }
    })), zt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => r2 }), n2.dn(r2);
      const { assign: s3 } = Object, i2 = { isFetching: false, gifs: [], fetchingFailed: false, searchTerm: null };
      function r2(e4 = i2, t4) {
        switch (t4.type) {
          case ps().rGk: {
            const { searchTerm: n3 } = t4;
            return s3({}, e4, { isFetching: true, fetchingFailed: false, searchTerm: n3 });
          }
          case ps().ZiH: {
            const { gifs: n3, searchTerm: i3 } = t4;
            return i3 !== e4.searchTerm ? e4 : s3({}, e4, { isFetching: false, gifs: n3, fetchingFailed: false, searchTerm: i3 });
          }
          case ps().cdh: {
            const { searchTerm: n3 } = t4;
            return n3 !== e4.searchTerm ? e4 : s3({}, e4, { isFetching: false, fetchingFailed: true, searchTerm: n3 });
          }
          default:
            return e4;
        }
      }
    })), Vt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { allSuggestions: [], isDismissed: false, serverSideSuggestions: null, previewSuggestions: null };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().YdM:
            return Object.assign({}, e4, { allSuggestions: [...e4.allSuggestions, t4.composerSuggestions] });
          case ps().D3R:
            return Object.assign({}, e4, { allSuggestions: e4.allSuggestions.filter(((e5) => e5.rulesetId !== t4.rulesetId)) });
          case ps().KU1: {
            let n3 = e4.allSuggestions;
            if (e4.serverSideSuggestions) {
              const t5 = e4.serverSideSuggestions;
              n3 = n3.filter(((e5) => e5.rulesetId !== t5.rulesetId));
            }
            return t4.composerSuggestions && (n3 = (0, ue().h)([...n3, t4.composerSuggestions], "rulesetId")), Object.assign({}, e4, { allSuggestions: n3, serverSideSuggestions: t4.composerSuggestions });
          }
          case ps().rMw:
            return Object.assign({}, e4, { previewSuggestions: t4.composerSuggestions });
          default:
            return e4;
        }
      }
    })), qt = n2.cw((function(e3, t3) {
      bt(), Bt(), Ot(), Jt(), Pn(), Lt(), tn(), on(), Yt(), At(), Rt(), _t(), ln(), un(), An(), nn(), wn(), Sn(), Cn(), yn(), In(), fn(), vn(), Kt(), Nn(), dn(), jt(), Ft(), Ht(), Nt(), bn();
      const s3 = (0, Zs().HY)({ app: bt().Ay, expectationSetting: Bt().Ay, chrome: Ot().A, launcher: Jt().A, botIntro: Ct().A, user: Pn().A, session: _n().A, openOnBoot: ln().A, operator: pn().A, message: Xt().A, pointerMessage: gn().A, dismissedPointers: Dt().A, article: wt().A, articles: It().A, articleCollections: St().A, conversations: Lt().A, newConversation: tn().A, notificationChannels: rn().A, notificationMetrics: on().A, notificationTypeOverrides: an().A, gifs: zt().A, launcherDiscoveryMode: Gt().A, messengerCards: Yt().A, messengerSheet: en().A, messengerAlerts: Zt().A, customizationOverrides: Ut().A, accessibility: yt().A, tour: Rn().A, triggers: Mn().A, inboundSuggestions: Vt().A, banners: At().A, composer: xt().A, predictiveAnswers: mn().A, launcherSettings: Kt().Ay, composerDrafts: Rt().Ay, aiSuggestions: _t().Ay, lightweightApp: Qt().A, browseMode: Et().A, openInboundConversationIds: un().A, survey: En().A, nudge: cn().A, tooltipGroups: On().A, tickets: An().Ay, ticketTypes: kn().u, ticketForm: Tn().R, newsItems: sn().A, newsItem: nn().A, spaces: Cn().Ay, home: wn().Ay, help: Sn().A, intersection: Wt().A, router: yn().C_, routerHistory: vn().A, checklists: kt().A, checklist: Tt().A, tasks: In().Ay, realtimeConnection: fn().Ay, workflowPreview: Ln().A, typingAdmins: Nn().A, onboardingPlan: dn().A, devOverrides: jt().A, finVoiceCall: Ft().Ay, embeddedComposer: Ht().Ay, conversationSearch: Nt().Ay, sidePanel: bn().Ay, messengerModeSwitcher: ui.u_ });
      n2.d(t3, ["A", 0, s3]);
    })), Wt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { isBooted: false, isTooltipPreview: false };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().a_E:
            return Object.assign({}, e4, { isBooted: true });
          case ps().U9i:
            return Object.assign({}, e4, { isTooltipPreview: true });
          case ps().nv:
            return Object.assign({}, e4, { isTooltipPreview: false });
          default:
            return e4;
        }
      }
    })), Gt = n2.cw((function(e3, t3) {
      const { assign: s3 } = Object, i2 = { isLauncherDiscoveryModeEnabled: false, isLauncherDiscoveryModeOpening: false, isLauncherDiscoveryModeClosing: false, hasDiscoveredLauncher: false };
      function r2(e4) {
        const { app: { features: t4, inboundConversationsDisabled: n3, officeHoursResponse: s4 }, clientsideRulesetConditions: i3, role: r3 } = e4;
        return "visitor" === r3 && (!!t4.finLauncherDiscoveryMode || !!t4.launcherDiscoveryMode && (!n3 && (!!(0, ce().I)(i3) && null == s4)));
      }
      const o2 = (e4 = i2, t4) => {
        const { isLauncherDiscoveryModeEnabled: n3 } = e4;
        switch (t4.type) {
          case ps().Rwq: {
            const { user: n4 } = t4;
            return s3({}, e4, { isLauncherDiscoveryModeEnabled: r2(n4) });
          }
          case ps().ONK:
            return s3({}, e4, { isLauncherDiscoveryModeEnabled: false, hasDiscoveredLauncher: true });
          case ps().J4C:
            return s3({}, e4, { hasDiscoveredLauncher: true, isLauncherDiscoveryModeEnabled: false });
          case ps().rEX:
            return s3({}, e4, { isLauncherDiscoveryModeOpening: n3, hasDiscoveredLauncher: true });
          case ps().nnk:
            return s3({}, e4, { isLauncherDiscoveryModeOpening: false, isLauncherDiscoveryModeClosing: n3 });
          case ps().vxn:
          case ps().UY5:
            return s3({}, e4, { isLauncherDiscoveryModeClosing: false, isLauncherDiscoveryModeOpening: false });
          case ps().T92:
            return s3({}, e4, { isLauncherDiscoveryModeEnabled: false, isLauncherDiscoveryModeClosing: false });
          case ps().r2x: {
            const { launcherDiscoveryMode: n4 } = t4.state;
            return s3({}, e4, n4);
          }
          default:
            return e4;
        }
      };
      n2.dn(o2), n2.d(t3, ["A", 0, o2]);
    })), Kt = () => n2(87602), Jt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => r2 }), n2.dn(r2), Kt();
      const { assign: s3 } = Object, i2 = { isLauncherEnabled: false, launcherEnabledOverride: "not-present" };
      function r2(e4 = i2, t4) {
        switch (t4.type) {
          case ps().kff: {
            const n3 = t4.launcherEnabledOverride && "not-present" !== t4.launcherEnabledOverride ? t4.launcherEnabledOverride : e4.launcherEnabledOverride;
            return s3({}, e4, { launcherEnabledOverride: n3 });
          }
          case ps().Rwq: {
            if (!t4.user.launcherSettings) return e4;
            const { showLauncher: n3 } = t4.user.launcherSettings;
            return s3({}, e4, { isLauncherEnabled: n3 });
          }
          case ps().oJu:
            return t4.isIdentityVerificationError ? s3({}, e4, { isLauncherEnabled: false }) : e4;
          case Kt().tz.type: {
            const { showLauncher: n3 } = t4.payload;
            return s3({}, e4, { isLauncherEnabled: n3 });
          }
          case ps().r2x:
            return s3({}, e4, t4.state.launcher);
          default:
            return e4;
        }
      }
    })), Qt = n2.cw((function(e3, t3) {
      const s3 = { isActive: false }, i2 = (e4 = s3, t4) => t4.type === ps().HGK && "isActive" in t4 ? Object.assign({}, e4, { isActive: t4.isActive }) : e4;
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), Xt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = {};
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().vzP: {
            const { conversationId: e5, partId: n3 } = t4;
            return { conversationId: e5, partId: n3 };
          }
          case ps().lL:
            return s3;
          case ps().wAs:
            return t4.idChanged ? s3 : e4;
          default:
            return e4;
        }
      }
    })), Zt = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { isShown: false, alertType: void 0, alertPayload: void 0 };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().BQT:
            return Object.assign({}, e4, { isShown: true, alertType: t4.payload.alertType, alertPayload: t4.payload.alertPayload });
          case ps().oew:
            return s3;
          default:
            return e4;
        }
      }
    })), Yt = n2.cw((function(e3, t3) {
      const s3 = {};
      function i2(e4, t4) {
        const n3 = Object.assign({}, e4);
        return n3[t4] || (n3[t4] = {}), n3;
      }
      function r2(e4, t4, n3) {
        if (e4.card?.canvas.content?.components) {
          const s4 = (0, di.YI)(t4, e4.card.canvas.content.components, n3);
          s4 && (e4.card.canvas.content.components = s4);
        }
      }
      const o2 = (e4 = s3, t4) => {
        switch (t4.type) {
          case ps().kSy: {
            if (!t4.cardUri) return e4;
            const n3 = i2(e4, t4.cardUri);
            return n3[t4.cardUri].isFetching = false, r2(n3[t4.cardUri], t4.componentId, false), n3;
          }
          case ps().ZBz: {
            if (!t4.card.uri) return e4;
            const n3 = i2(e4, t4.card.uri);
            return n3[t4.card.uri].isFetching = false, n3[t4.card.uri].isFetched = true, n3[t4.card.uri].partialCard = t4.card, n3;
          }
          case ps().dIf: {
            if (!t4.cardUri) return e4;
            const n3 = i2(e4, t4.cardUri);
            return n3[t4.cardUri].isFetching = true, r2(n3[t4.cardUri], t4.componentId, true), n3;
          }
          case ps().I0U: {
            if (!t4.card.uri) return e4;
            const n3 = i2(e4, t4.card.uri);
            return n3[t4.card.uri].isContentFetching = true, n3;
          }
          case ps().UHd: {
            if (!t4.card.uri) return e4;
            const n3 = i2(e4, t4.card.uri), s4 = t4.card.uri;
            n3[s4].isFetching = false, n3[s4].isFetched = true, n3[s4].isContentFetched = true, n3[s4].isContentError = false, n3[s4].isContentFetching = false;
            const r3 = (0, oe().m)(t4.card), o3 = (0, oe().m)(t4.content);
            return n3[s4].card = r3, n3[s4].card.canvas ? n3[s4].card.canvas.content = o3 : n3[s4].card.canvas = { id: "", content: o3 }, n3[s4].card = (0, di.Sv)(n3[s4].card), n3;
          }
          case ps().$Rc: {
            if (!t4.card.uri) return e4;
            const n3 = i2(e4, t4.card.uri);
            return n3[t4.card.uri].isContentError = true, n3[t4.card.uri].isContentFetching = false, n3[t4.card.uri].partialCard = t4.card, n3;
          }
          default:
            return e4;
        }
      };
      n2.dn(o2), n2.d(t3, ["A", 0, o2]);
    })), en = n2.cw((function(e3, t3) {
      const s3 = { isOpen: false, isSheetsDataLoading: false, isSheetsDataLoaded: false, isProxyLoaded: false, isNavigating: false, sourceCard: null, data: null, url: null, sheetTitle: "" }, i2 = (e4 = s3, t4) => {
        switch (t4.type) {
          case ps().rzE:
            return Object.assign({}, e4, { isNavigating: true });
          case ps().ySz:
            return Object.assign({}, e4, { isNavigating: false });
          case ps().tXQ:
            return Object.assign({}, e4, { isProxyLoaded: t4.isLoaded });
          case ps().pSK:
            return Object.assign({}, e4, { url: t4.url, isOpen: true, sourceCard: { cardUri: t4.cardUri, componentId: t4.componentId } });
          case ps().Ub_:
            return Object.assign({}, e4, { url: t4.url, isOpen: true, sourceCard: { token: t4.token, componentId: t4.componentId } });
          case ps().lpe:
            return s3;
          case ps().wwZ:
            return Object.assign({}, e4, { sheetTitle: t4.sheetTitle });
          case ps().OXX:
            return Object.assign({}, e4, { isSheetsDataLoading: true });
          case ps().Yjr:
            return Object.assign({}, e4, { isSheetsDataLoading: false, isSheetsDataLoaded: true, data: t4.data });
          case ps().HVH:
            return Object.assign({}, e4, { isSheetsDataLoading: false });
          default:
            return e4;
        }
      };
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), tn = n2.cw((function(e3, t3) {
      hn(), Mt();
      const { assign: s3 } = Object, i2 = { isFetching: false, isUpdating: false, fetchState: "all", read: true, intercomLinkSolution: "live-chat", parts: [], introParts: [], participants: [], composerState: { visible: true, workflowActive: void 0 }, composerSuggestions: Mt().n6, botIntroId: null, articleUrl: null, fromArticleId: null, fromStandaloneArticle: false, previewWorkflowInstanceId: void 0, previewResolutionBotBehaviorVersionId: void 0, currentChannel: "messenger", lastPartCreatedAt: void 0 };
      const r2 = (0, ai.vy)(i2, ((e4) => {
        e4.addCase("messenger/fetchNewConversationContent/pending", ((e5) => {
          e5.isFetching = true;
        })).addCase("messenger/fetchNewConversationContent/fulfilled", ((e5) => {
          e5.isFetching = false;
        })).addCase("messenger/fetchNewConversationContent/rejected", ((e5) => {
          e5.isFetching = false;
        })).addDefaultCase(((e5, t4) => (function(e6 = i2, t5) {
          switch (t5.type) {
            case ps().vxn:
              return s3({}, e6, { defaultMessage: t5.defaultMessage, articleUrl: t5.articleUrl || null, fromArticleId: t5.fromArticleId, fromStandaloneArticle: t5.fromStandaloneArticle, parts: t5.parts && t5.parts.length > 0 ? t5.parts : e6.parts, botIntroId: t5.articleUrl ? null : e6.botIntroId });
            case ps().u_9:
              return s3({}, e6, { articleUrl: null });
            case ps().XWo:
            case ps().Itl: {
              let n3 = t5.welcomeParts || [];
              n3.length > 0 && (n3 = n3.map(((e7) => Object.assign({}, e7, { createdAt: t5?.part?.createdAt || /* @__PURE__ */ new Date() }))));
              const i3 = n3.length > 0 ? n3 : e6.parts;
              return s3({}, e6, { userParticipated: t5.type !== ps().Itl, parts: (0, hn().A)(i3, t5) });
            }
            case ps().zl6:
              return s3({}, e6, { composerState: Object.assign({ placeholder: e6.composerState.placeholder }, t5.composerState) });
            case ps().K20: {
              const n3 = t5?.parts ? t5.parts.map(((n4, s4) => Object.assign({}, n4, { partType: "bot_intro", createdAt: n4?.createdAt || t5.createdAt }, e6.parts?.[s4]?.clientId ? { clientId: e6.parts[s4].clientId } : {}))) : [];
              return Object.assign({}, e6, { introParts: n3, parts: n3, botIntroId: t5.fromClientMatch ? null : e6.botIntroId });
            }
            case ps().DzL:
              return s3({}, i2, { composerState: e6.composerState, previewWorkflowInstanceId: e6.previewWorkflowInstanceId, previewResolutionBotBehaviorVersionId: e6.previewResolutionBotBehaviorVersionId, introParts: e6.introParts || [], parts: e6.parts || [], teamIntro: e6.teamIntro || "", specialNotice: e6.specialNotice || "" });
            case ps().J$S:
              return s3({}, i2, { composerState: e6.composerState, previewWorkflowInstanceId: e6.previewWorkflowInstanceId, previewResolutionBotBehaviorVersionId: e6.previewResolutionBotBehaviorVersionId, introParts: e6.introParts || [], parts: e6.introParts || [], teamIntro: e6.teamIntro || "", specialNotice: e6.specialNotice || "" });
            case ps().siG:
              return s3({}, e6, { botIntroId: null });
            case ps().ufU: {
              const { conversationId: n3 } = t5;
              return void 0 !== n3 ? e6 : s3({}, e6, { parts: (0, hn().A)(e6.parts, t5) });
            }
            case ps().IKJ:
            case ps().A99:
            case ps().iDd:
            case ps().r_1:
              return Object.assign({}, e6, { composerSuggestions: (0, Mt().Ay)(e6.composerSuggestions, t5) });
            case ps().lWO: {
              const n3 = e6.parts?.some(((e7) => "bot_intro" === e7.partType));
              if (n3) return Object.assign({}, e6, { botIntroId: t5?.botIntro?.id || null });
              const s4 = e6.introParts?.some(((e7) => "bot_intro" === e7.partType));
              return s4 ? Object.assign({}, e6, { parts: e6.introParts, botIntroId: t5?.botIntro?.id || null }) : Object.assign({}, e6, { parts: t5?.botIntro ? t5?.botIntro?.parts.map(((e7, n4) => ({ id: `bot-intro-${n4}`, clientId: `bot-intro-${n4}`, author: t5?.botIntro?.operator, createdAt: t5.createdAt ? new Date(t5.createdAt) : /* @__PURE__ */ new Date(), partType: "bot_intro", body: e7, eventData: {}, replyOptions: [], isMessage: false, seenState: "not-seen-yet" }))) : [], botIntroId: t5?.botIntro?.id || null });
            }
            case ps().$Ee: {
              const n3 = e6.parts?.some(((e7) => "bot_intro" === e7.partType));
              if (n3 && !t5?.fromClientMatch) return e6;
              const s4 = e6.introParts?.some(((e7) => "bot_intro" === e7.partType));
              return s4 && !t5?.fromClientMatch ? Object.assign({}, e6, { parts: e6.introParts }) : Object.assign({}, e6, { botIntroId: null, parts: t5?.suggestionParts ? t5?.suggestionParts?.parts.map(((n4, s5) => Object.assign({ id: `suggestion-parts-${s5}`, author: t5?.suggestionParts?.operator, createdAt: t5.createdAt, partType: "bot_intro", body: n4, showCreatedAt: true }, e6.parts?.[s5]?.clientId ? { clientId: e6.parts[s5].clientId } : {}))) : [] });
            }
            case ps().HTP:
              return Object.assign({}, e6, { previewWorkflowInstanceId: t5.workflowInstanceId, previewResolutionBotBehaviorVersionId: t5.resolutionBotBehaviorVersionId });
            case ps().piI:
              return Object.assign({}, e6, { teamIntro: t5.teamIntro });
            case ps().xU3:
              return Object.assign({}, e6, { specialNotice: t5.specialNotice });
            default:
              return e6;
          }
        })(e5, t4)));
      }));
      n2.d(t3, ["A", 0, r2]);
    })), nn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { activeNewsItem: null, detailsFetchingStatus: $s().n5.notStarted };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().Pd4:
            return Object.assign({}, e4, { activeNewsItem: t4.newsItem ?? null });
          case ps().GGM:
            return Object.assign({}, e4, { detailsFetchingStatus: $s().n5.inProgress });
          case ps().cgs:
            return t4.newsItem ? { activeNewsItem: t4.newsItem, detailsFetchingStatus: $s().n5.success } : { activeNewsItem: null, detailsFetchingStatus: $s().n5.failure };
          case ps().cRm: {
            const { activeNewsItem: n3 } = e4;
            if (n3?.id === t4.newsItemId && n3.reactionsReply) return Object.assign({}, e4, { activeNewsItem: Object.assign({}, n3, { reactionsReply: Object.assign({}, n3.reactionsReply, { reactionIndex: t4.reactionIndex }) }) });
            break;
          }
        }
        return e4;
      }
    })), sn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => r2 }), n2.dn(r2);
      const s3 = null, { assign: i2 } = Object;
      function r2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().kO0:
            return i2({}, e4, { data: [], nextPage: null, fetchingStatus: $s().n5.inProgress });
          case ps().EbF:
            return i2({}, e4, { nextPage: null, fetchingStatus: $s().n5.inProgress });
          case ps().AVJ:
            return i2({}, e4, { data: t4.newsItems || [], nextPage: t4.nextPage, fetchingStatus: $s().n5.success, newsfeedVisited: false });
          case ps().kiz:
            return i2({}, e4, { data: (0, ue().h)([...e4?.data || [], ...t4.newsItems || []], "id"), nextPage: t4.nextPage, fetchingStatus: $s().n5.success });
          case ps().ZoV:
            return i2({}, e4, { data: null, fetchingStatus: $s().n5.failure });
          case ps().UOA:
            return i2({}, e4, { newsfeedVisited: true });
          case ps().cgs:
            return i2({}, e4, { data: e4?.data?.map(((e5) => t4.newsItem?.id === e5.id ? t4.newsItem : e5)) });
          case ps().cRm:
            return i2({}, e4, { data: e4?.data?.map(((e5) => t4.newsItemId === e5.id ? Object.assign({}, e5, { reactionsReply: Object.assign({}, e5.reactionsReply, { reactionIndex: t4.reactionIndex }) }) : e5)) });
          case ps().kp3: {
            const { newsfeedId: n3 } = t4;
            return i2({}, e4, { newsfeedId: n3, data: n3 !== e4?.newsfeedId ? null : e4?.data });
          }
          default:
            return e4;
        }
      }
    })), rn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => r2 }), n2.dn(r2);
      const { assign: s3 } = Object, i2 = { isSaving: false, showErrorMessage: false, errorMessage: null };
      function r2(e4 = i2, t4) {
        switch (t4.type) {
          case ps().kx:
            return s3({}, e4, { isSaving: true });
          case ps().Rwq:
          case ps()._bS:
            return s3({}, e4, { isSaving: false });
          case ps().x3s:
            return s3({}, e4, { isSaving: true, errorMessage: null, showErrorMessage: false });
          case ps().fn8:
            return s3({}, e4, { phoneNumber: t4.phoneNumber, isSaving: false });
          case ps().WEi:
            return s3({}, e4, { errorMessage: t4.message, isSaving: false, showErrorMessage: true });
          case ps().Ag7:
            return s3({}, e4, { errorMessage: null, showErrorMessage: false });
          default:
            return e4;
        }
      }
    })), on = () => n2(43817), an = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { suppress: {}, forceSnippet: {} };
      function i2(e4 = s3, t4) {
        return t4.type === ps().nP ? Object.assign({}, e4, { suppress: Object.assign({}, e4.suppress, t4.suppress), forceSnippet: Object.assign({}, e4.forceSnippet, t4.forceSnippet) }) : e4;
      }
    })), cn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = null;
      function i2(e4 = s3, t4) {
        return t4.type === ps()._L7 && t4.nudge ? Object.assign({}, t4.nudge) : e4;
      }
    })), dn = n2.cw((function(e3, t3) {
      const s3 = (0, ai.Z0)({ name: "onboardingPlan", initialState: { planData: null, isLoading: false, hasFetched: false }, reducers: {}, extraReducers: (e4) => {
        e4.addMatcher(((e5) => e5.type === ps().ycQ), ((e5, t4) => {
          var n3, s4;
          null !== t4.planData && e5.planData && (n3 = t4.planData.updated_at, s4 = e5.planData.updated_at, !n3 || s4 && !(n3 >= s4)) || (e5.planData = t4.planData), e5.hasFetched = true;
        })), e4.addMatcher(((e5) => e5.type === ps().kYN), ((e5, t4) => {
          e5.isLoading = t4.isLoading;
        }));
      } }).reducer;
      n2.d(t3, ["A", 0, s3]);
    })), un = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2), wn(), q();
      const s3 = [];
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().Wfp:
            return t4?.openInboundConversationIds || [];
          case wn().P0.type:
            if (!t4.payload.cards) return [];
            const n3 = t4.payload.cards.find(((e5) => "new_conversation" === e5.type));
            return n3 && n3.prevent_multiple_inbound_conversations_enabled && n3?.open_inbound_conversation_ids || [];
          case ps().uvI:
          case ps().DzL:
          case ps().fEC:
            const { conversation: s4 } = t4;
            return s4.shouldIncludeInOpenInboundIds ? -1 === e4.indexOf(s4.id) ? [...e4, s4.id] : e4 : e4.filter(((e5) => e5 !== s4.id));
          case ps().U2d:
            const { conversationId: i3, reason: r2 } = t4;
            if ((0, q().Xc)(r2)) return e4.filter(((e5) => e5 !== i3));
          default:
            return e4;
        }
      }
    })), ln = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), y(), yn();
      const s3 = { type: null, metadata: {}, lastOpenAtTimestamp: 0 };
      function i2(e4 = s3, t4) {
        if (yn().Uc.match(t4)) {
          const n3 = Object.assign({}, e4), s4 = t4.payload.location.pathname, i3 = /^\/tasks\/checklists\/(\d+)/.exec(s4)?.[1];
          i3 ? ((0, y().sv)(`push checklist progress ${i3} to openOnBoot`), n3.type = y().ZN, n3.metadata = { checklistProgressId: i3 }) : e4?.type === y().ZN && ((0, y().sv)(`clear checklist progress from openOnBoot with incoming path ${s4}`), n3.type = null, n3.metadata = {});
          const r2 = /^\/messages\/conversation\/(\d+|new)/.exec(s4)?.[1];
          if ("new" === r2) (0, y().sv)("push new conversation to openOnBoot"), n3.type = y().Br, n3.metadata = {};
          else if (r2) {
            (0, y().sv)(`push conversation ${r2} to openOnBoot`);
            const e5 = new URLSearchParams(t4.payload.location.search).get("visibility"), s5 = e5 === $s().cy.visible || e5 === $s().cy.collapsed || e5 === $s().cy.shrinked ? e5 : null;
            n3.type = y().yE, n3.metadata = s5 ? { conversationId: r2, visibility: s5 } : { conversationId: r2 };
          } else e4?.type !== y().yE && e4?.type !== y().Br || ((0, y().sv)(`clear conversation from openOnBoot with incoming path ${s4}`), n3.type = null, n3.metadata = {});
          return n3.lastOpenAtTimestamp = Date.now(), n3;
        }
        switch (t4.type) {
          case ps().nQ0:
            return e4.metadata.isViewingArticle ? Object.assign({}, e4, { lastOpenAtTimestamp: Date.now() }) : ((0, y().sv)(`clear openOnBoot state with action ${t4.type}`), s3);
          case y().vn:
            return Object.assign({}, e4, { lastOpenAtTimestamp: Date.now() });
          case ps().u_9:
          case ps().GvZ:
          case ps().qjS:
            return (0, y().sv)(`clear openOnBoot state with action ${t4.type}`), s3;
          case ps().wAs:
            return t4.idChanged ? ((0, y().sv)(`clear openOnBoot state with action ${t4.type}`), s3) : e4;
          case ps().pSK:
            if ("article-link" === t4.componentId) {
              const n3 = Object.assign({}, e4);
              return { type: "article", metadata: { url: t4.url, cardUri: t4.cardUri, componentId: t4.componentId, previousState: n3 }, lastOpenAtTimestamp: Date.now() };
            }
            return e4;
          case ps().lpe:
            return e4.metadata?.previousState ? Object.assign({}, e4.metadata.previousState) : s3;
          case ps().ScQ: {
            const { articleIds: n3, articleLanguages: s4 = {} } = e4.metadata, i3 = n3 ? [...n3, t4.articleId].filter(Boolean) : [t4.articleId].filter(Boolean), r2 = t4.lang ? Object.assign({}, s4, { [t4.articleId]: t4.lang }) : s4;
            if (!t4.fromBrowseMode) {
              const t5 = Object.assign({}, e4.metadata, { articleIds: i3, openArticleStandalone: true });
              return Object.keys(r2).length > 0 && (t5.articleLanguages = r2), Object.assign({}, e4, { metadata: t5, lastOpenAtTimestamp: Date.now() });
            }
            const o2 = { articleIds: i3 };
            return Object.keys(r2).length > 0 && (o2.articleLanguages = r2), { type: "search_browse_article", metadata: o2, lastOpenAtTimestamp: Date.now() };
          }
          case ps().OZy:
            if ("search_browse_article" === e4.type && e4.metadata?.articleIds && e4.metadata?.articleIds?.length > 1) {
              const t5 = { articleIds: e4.metadata.articleIds.slice(0, e4.metadata.articleIds.length - 1) };
              return e4.metadata.articleLanguages && Object.keys(e4.metadata.articleLanguages).length > 0 && (t5.articleLanguages = e4.metadata.articleLanguages), { type: "search_browse_article", metadata: t5, lastOpenAtTimestamp: Date.now() };
            }
            return s3;
          case y().CC:
            return { type: y().CC, metadata: { articleIds: [t4.articleId], openArticleStandalone: true }, lastOpenAtTimestamp: Date.now() };
          case ps().r2x:
            return Object.assign({}, e4, t4.state.openOnBoot);
          default:
            return e4;
        }
      }
    })), pn = n2.cw((function(e3, t3) {
      const s3 = { composerHasContent: false, lastComposerEvent: 0, lastArticleClosedAt: null, conversationIdOfLastViewedArticle: null, clientsideRulesetConditions: null, lastTriggerTransitionTimestamp: null, userCreatedConversationAt: null }, i2 = (e4 = s3, t4) => {
        switch (t4.type) {
          case ps().vxn:
          case ps().EmX:
            return Object.assign({}, e4, { lastArticleClosedAt: null, conversationIdOfLastViewedArticle: null });
          case ps().IKJ:
            return Object.assign({}, e4, { lastComposerEvent: t4.lastActiveAt.getTime(), composerHasContent: "" !== t4.composerContent });
          case ps().XWo:
            return Object.assign({}, e4, { userCreatedConversationAt: t4.timestamp });
          case ps().ScQ:
            return Object.assign({}, e4, { lastArticleClosedAt: null, conversationIdOfLastViewedArticle: t4.conversationId });
          case ps().OZy:
            return Object.assign({}, e4, { lastArticleClosedAt: t4.closedAt });
          case ps().Rwq:
          case ps()._bS:
            return Object.assign({}, e4, { clientsideRulesetConditions: t4.user.clientsideRulesetConditions });
          case ps().e9H:
            return Object.assign({}, e4, { lastTriggerTransitionTimestamp: t4.payload.timestamp });
          case ps().r2x:
            return Object.assign({}, e4, t4.state.operator);
          default:
            return e4;
        }
      };
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), hn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => l2 }), n2.dn(l2), q(), $t();
      const s3 = ["createdAt", "body", "clientId", "file", "isMessage", "selectedReplyOption", "composerSuggestionItem", "author", "partType"];
      const { assign: i2 } = Object, r2 = ["carousel", "item_carousel", "variants_carousel"], o2 = ["fin_answer", "composite"];
      const a2 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{6}Z$/;
      function c2(e4) {
        const t4 = e4.createdAtWithPrecision;
        return "string" == typeof t4 && a2.test(t4) ? t4 : "";
      }
      function d2(e4, t4) {
        const n3 = (e4.createdAt ? e4.createdAt.getTime() : 1 / 0) - (t4.createdAt ? t4.createdAt.getTime() : 1 / 0);
        if (0 !== n3) return n3;
        const s4 = (e4.isMessage ? 0 : 1) - (t4.isMessage ? 0 : 1);
        if (0 !== s4) return s4;
        const i3 = c2(e4), r3 = c2(t4);
        return i3 !== r3 ? i3 < r3 ? -1 : 1 : 0;
      }
      function u2(e4) {
        let { createdAt: t4, body: n3, clientId: i3, file: r3, isMessage: o3, selectedReplyOption: a3, composerSuggestionItem: c3, author: d3, partType: u3 = o3 ? "message" : "comment" } = e4, l3 = (function(e5, t5) {
          if (null == e5) return {};
          var n4 = {};
          for (var s4 in e5) if ({}.hasOwnProperty.call(e5, s4)) {
            if (-1 !== t5.indexOf(s4)) continue;
            n4[s4] = e5[s4];
          }
          return n4;
        })(e4, s3);
        return Object.assign({ body: n3, createdAt: t4, clientId: i3, isMessage: o3, file: r3, selectedReplyOption: a3, composerSuggestionItem: c3, partType: u3, eventData: {}, saveState: "saving", seenState: "pending", replyOptions: [], author: d3 || { isAdmin: false, isSelf: true } }, l3);
      }
      function l2(e4 = [], t4) {
        switch (t4.type) {
          case ps().XWo: {
            const { body: n3, createdAt: s4, file: r3, composerSuggestionItem: o3, clientId: a3, uxStyle: c3, startedViaApi: d3 } = t4.part;
            return t4.isRetry ? e4.map(((e5) => e5.author?.isSelf ? i2({}, e5, { saveState: "saving" }) : e5)) : e4.concat(u2(Object.assign({ createdAt: s4, body: n3, file: r3, isMessage: true, composerSuggestionItem: o3, clientId: a3, uxStyle: c3 }, d3 && { startedViaApi: d3 })));
          }
          case ps().Itl:
            return e4.map(((e5) => e5.author?.isSelf && "bot_intro" !== e5.partType ? i2({}, e5, { saveState: "failed", saveFailureReason: t4.reason }) : e5));
          case ps().PzS: {
            const { body: n3, createdAt: s4, clientId: r3, file: o3, selectedReplyOption: a3, uxStyle: c3 } = t4.part;
            return t4.isRetry ? e4.map(((e5) => r3 === e5.clientId ? i2({}, e5, { saveState: "saving" }) : e5)) : e4.concat(u2({ createdAt: s4, body: n3, clientId: r3, file: o3, isMessage: false, selectedReplyOption: a3, uxStyle: c3 }));
          }
          case ps().HMu:
            return e4.map(((e5) => {
              if (t4.part.clientId !== e5.clientId) return e5;
              const n3 = i2({}, e5, t4.part, { saveState: "saved" });
              if ("pending" === n3.seenState && (n3.seenState = "not-seen-yet"), e5.body && n3.body && e5.body.length === n3.body.length) {
                e5.body.every(((e6, t5) => (function(e7, t6) {
                  return "image" === e7.type && "image" === t6.type ? e7.width === t6.width && e7.height === t6.height : "code" === e7.type && "code" === t6.type ? e7.text === t6.text && e7.highlighted_html === t6.highlighted_html : e7.type === t6.type && e7.text === t6.text;
                })(e6, n3.body[t5]))) && (n3.body = e5.body);
              }
              return n3;
            })).toSorted(d2);
          case ps().U2d:
            return e4.map(((e5) => t4.part.clientId === e5.clientId ? i2({}, e5, { saveState: "failed", saveFailureReason: t4.reason }) : e5));
          case ps().onX:
          case ps().fEC:
          case ps().DzL:
            return t4.conversation.parts.map(((e5) => e5.form ? i2({}, e5, { form: (0, $t().A)(e5.form, t4), saveState: e5.saveState || "saved" }) : i2({}, e5, { saveState: e5.saveState || "saved" }))).toSorted(d2);
          case ps().alM: {
            const { part: n3 } = t4, s4 = e4.find(((e5) => e5.clientId === n3.clientId));
            if (s4?.id) return e4;
            const a3 = n3.tokenSequenceIndex, c3 = void 0 === a3;
            let d3;
            return d3 = s4 ? e4.map(((e5) => e5.clientId !== n3.clientId || e5.streamEnded ? e5 : c3 ? i2({}, e5, { tokenSequenceIndex: void 0, streamEnded: true }) : !e5.id && ("composite" === n3.partType ? a3 >= (e5?.tokenSequenceIndex ?? -1) : a3 > (e5?.tokenSequenceIndex ?? -1)) ? (function(e6, t5) {
              if ("composite" !== t5.partType || !e6.segments || !t5.segments) return t5;
              const n4 = e6.segments, s5 = t5.segments.map(((e7, t6) => {
                const s6 = n4[t6];
                return e7 && "buffering" === e7.type && s6 && -1 !== r2.indexOf(s6.type) ? s6 : e7;
              }));
              return Object.assign({}, t5, { segments: s5 });
            })(e5, n3) : e5)) : [...e4, c3 ? i2({}, n3, { streamEnded: true }) : n3], d3 = d3.filter(((e5) => !!(!e5 || !e5.clientId || void 0 === e5.tokenSequenceIndex && !e5.streamEnded || e5.id || -1 === o2.indexOf(e5.partType) || e5.clientId === n3.clientId || e5.streamGroupId && e5.streamGroupId === n3.streamGroupId))), d3;
          }
          case ps().AdL: {
            const { part: n3 } = t4, s4 = n3.form ? i2({}, n3, { form: (0, $t().A)(n3.form, t4) }) : n3, r3 = e4.findIndex(((e5) => (0, q().si)(e5, s4)));
            return -1 !== r3 ? e4.map(((e5, t5) => t5 === r3 ? s4 : e5)).toSorted(d2) : [...e4, s4].toSorted(d2);
          }
          case ps().Fn8: {
            const { clientId: n3 } = t4;
            return e4.map(((e5) => e5.clientId === n3 && void 0 !== e5.tokenSequenceIndex ? i2({}, e5, { tokenSequenceIndex: void 0, streamEnded: true }) : e5));
          }
          case ps().IDz:
          case ps().T4k:
            return e4.map(((e5) => e5.reactionsReply ? i2({}, e5, { reactionsReply: { reactionIndex: t4.reactionIndex, reactionSet: e5.reactionsReply.reactionSet } }) : e5));
          case ps().aQ5:
            return e4.map(((e5) => "conversationRating" === e5.messageType && e5.conversationRating?.uuid === t4.ratingUuid ? i2({}, e5, { conversationRating: i2({}, e5.conversationRating, { chosenRating: t4.ratingIndex }) }) : e5));
          case ps().ze_:
            return e4.map(((e5) => "conversationRating" === e5.messageType && e5.conversationRating?.uuid === t4.ratingUuid ? i2({}, e5, { conversationRating: i2({}, e5.conversationRating, { remark: t4.remark, submitted: true }) }) : e5));
          case ps().XkL:
            return e4.map(((e5) => "conversationRating" === e5.messageType && e5.conversationRating?.uuid === t4.ratingUuid ? i2({}, e5, { conversationRating: i2({}, e5.conversationRating, "remark" === t4.restore ? { remark: void 0, submitted: false } : {}, t4.blockRating ? { blockRating: true, ratingBlockedMessage: t4.ratingBlockedMessage } : {}) }) : e5));
          case ps().ufU:
            return e4.map(((e5) => t4.part.clientId === e5.clientId ? i2({}, e5, { body: e5.body.map(((e6, n3) => 0 === n3 && "image" === e6.type ? i2({}, e6, { progress: t4.progress }) : e6)) }) : e5));
          case ps().o_E:
          case ps().T$5:
            if (t4.acknowledgementPart) {
              const { acknowledgementPart: n3 } = t4, s4 = e4.find(((e5) => e5.clientId === n3.clientId));
              return s4 ? e4.map(((e5) => e5.clientId === n3.clientId ? i2({}, e5, { seenState: "seen" }) : e5)) : e4.concat(t4.acknowledgementPart);
            }
            return e4.map(((e5) => "not-seen-yet" === e5.seenState || "pending" === e5.seenState ? i2({}, e5, { seenState: "seen" }) : e5));
          case ps().PWC:
          case ps().ZS9:
          case ps().cx4:
            return e4.map(((e5) => e5.id === t4.partId ? i2({}, e5, { form: (0, $t().A)(e5.form, t4) }) : e5));
          default:
            return e4;
        }
      }
    })), gn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = {};
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().F36: {
            const { conversationId: e5, partId: n3 } = t4;
            return { conversationId: e5, partId: n3 };
          }
          case ps().Pz9:
            return s3;
          default:
            return e4;
        }
      }
    })), mn = n2.cw((function(e3, t3) {
      const s3 = { composerSuggestions: null }, i2 = (e4 = s3, t4) => t4.type === ps().Xhr ? Object.assign({}, e4, { composerSuggestions: t4.predictiveAnswersSuggestions }) : e4;
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), fn = () => n2(27656), vn = n2.cw((function(e3, t3) {
      function s3(e4 = { history: [], index: 0 }, t4) {
        let { history: n3, index: s4 } = e4, i2 = e4;
        if (yn().Uc.match(t4)) {
          switch (t4.payload.action) {
            case "POP":
              s4 = n3.findIndex(((e5) => e5.key === t4.payload.location.key)), -1 === s4 && (s4 = 0, n3 = [t4.payload.location]), i2 = { history: n3, index: s4 };
              break;
            case "REPLACE":
              n3[s4] = t4.payload.location, i2 = { history: n3, index: s4 };
              break;
            case "PUSH":
              n3.length > 0 ? s4 += 1 : s4 = 0, n3.splice(s4, n3.length - s4, t4.payload.location), i2 = { history: n3, index: s4 };
          }
          0;
        }
        return i2;
      }
      n2.d(t3, { A: () => s3 }), n2.dn(s3), yn();
    })), yn = () => n2(51883), _n = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => r2 }), n2.dn(r2);
      const { assign: s3 } = Object, i2 = null;
      function r2(e4 = i2, t4) {
        switch (t4.type) {
          case ps().P2I: {
            const { appId: n3, userId: i3, email: r3, userHash: o2, intercomUserJwt: a2, anonymousId: c2, anonymousSession: d2, sessionId: u2, messengerStyleId: l2 } = t4.session;
            return s3({}, e4, { appId: n3, userId: i3, email: r3, userHash: o2, intercomUserJwt: a2, anonymousId: c2, anonymousSession: d2, sessionId: u2, messengerStyleId: l2 });
          }
          case ps().Rwq: {
            const { anonymousId: n3, anonymousSession: i3, activeCompanyId: r3, newSession: o2, sessionExpiry: a2 } = t4.user;
            return s3({}, e4, { anonymousId: n3 || e4?.anonymousId, anonymousSession: i3 || e4?.anonymousSession, activeCompanyId: r3, newSession: o2, sessionExpiry: a2 });
          }
          case ps().qjS:
            return i2;
          case ps().ixj:
            return s3({}, e4, { authTokens: t4.authTokens });
          case ps().oK3:
            return s3({}, e4, { anonymousSession: t4.anonymousSession });
          case ps()._bS:
            return s3({}, e4, { didUserSupplyEmail: true });
          case ps().J_7:
            return s3({}, e4, { helpCenterSession: t4.helpCenterSession });
          case ps().oP9:
            return s3({}, e4, { anonymousSession: t4.anonymousSession, sessionExpiry: t4.sessionExpiry });
          default:
            return e4;
        }
      }
    })), bn = () => n2(48074), Sn = () => n2(91062), wn = () => n2(18034), In = () => n2(64807), An = () => n2(65e3), Cn = () => n2(8953), En = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = null;
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().B6d:
            return t4.survey ? Object.assign({}, t4.survey, { isSubmitting: false }) : e4;
          case ps().Wk3:
            return t4.surveyId !== e4?.id ? e4 : Object.assign({}, e4, { steps: [...e4?.steps || [], t4.surveyStep], activeStepId: t4?.surveyStep?.id, completed: t4.completed });
          case ps().Fdo:
            return t4.surveyId !== e4?.id ? e4 : Object.assign({}, e4, { isSubmitting: true });
          case ps().kKZ:
            return t4.surveyId !== e4?.id ? e4 : Object.assign({}, e4, { isSubmitting: false });
          case ps().H8G:
            return Object.assign({}, e4, { steps: e4?.steps?.map(((e5) => e5.questions.some(((e6) => e6.id === t4.questionId)) ? Object.assign({}, e5, { questions: e5.questions.map(((e6) => e6.id !== t4.questionId ? e6 : Object.assign({}, e6, { response: t4.response }))) }) : e5)) });
          case ps().uMq:
            return Object.assign({}, e4, { steps: e4?.steps?.map(((e5) => e5.id !== t4.stepId ? e5 : Object.assign({}, e5, { questions: e5.questions.map(((e6) => Object.assign({}, e6, { validationError: t4.validationResult?.[e6.id] || null }))) }))) });
          case ps().a4z:
            return Object.assign({}, e4, { firstFailedValidationQuestion: t4?.questionId });
          case ps().gYX:
            return Object.assign({}, e4, { steps: e4?.steps?.map(((e5) => e5.questions.some(((e6) => e6.id === t4.questionId)) ? Object.assign({}, e5, { questions: e5.questions.map(((e6) => e6.id !== t4.questionId ? e6 : Object.assign({}, e6, { validationError: null }))) }) : e5)) });
          case ps().WXp:
            return t4.surveyId && e4?.id === t4.surveyId ? Object.assign({}, e4, { dismissed: true }) : e4;
          case ps().Edh:
            return Object.assign({}, e4, { hidden: true, hiddenByMessengerOpen: false });
          case ps().hyi:
            return e4 ? Object.assign({}, e4, { completed: true }) : e4;
          case ps().gpI:
            return e4?.id !== t4.surveyId ? e4 : null;
          case ps().J4C:
            return e4 ? Object.assign({}, e4, { hidden: true, hiddenByMessengerOpen: !e4.hidden || !!e4.hiddenByMessengerOpen }) : e4;
          case ps().nQ0:
            return e4 && e4.hidden ? Object.assign({}, e4, { hidden: false, hiddenByMessengerOpen: false }) : e4;
          case ps().b9J:
            return e4?.hiddenByMessengerOpen ? Object.assign({}, e4, { hidden: false, hiddenByMessengerOpen: false }) : e4;
          default:
            return e4;
        }
      }
    })), Tn = n2.cw((function(e3, t3) {
      n2.d(t3, { R: () => i2 });
      const s3 = {};
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().Q4x:
            return t4.ticketForm ? Object.assign({}, e4, { [t4.ticketForm.ticketTypeId]: t4.ticketForm }) : e4;
          case ps().E_N:
            return s3;
          case ps().oO8:
            return t4.ticketForm ? Object.assign({}, e4, { [t4.ticketForm.ticketTypeId]: null }) : e4;
          default:
            return e4;
        }
      }
    })), kn = () => n2(63798), On = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = [];
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().Pat:
            if (t4.tooltipGroups) {
              const n3 = e4.map(((e5) => e5.id)), s4 = [];
              return t4.tooltipGroups.map(((e5) => {
                -1 === n3.indexOf(e5.id) && s4.push(Object.assign({}, e5, { tooltips: e5.tooltips.map(((t5) => Object.assign({}, t5, { displayBehavior: e5.displayBehavior }))) }));
              })), [...e4, ...s4];
            }
            return e4;
          case ps().NKX:
            return e4.map(((e5) => Object.assign({}, e5, { tooltips: e5.tooltips.map(((e6) => Object.assign({}, e6, { isOpen: e6.id === t4.tooltipId && !e6.isOpen }))) })));
          case ps().pU5:
            return e4.map(((e5) => Object.assign({}, e5, { tooltips: e5.tooltips.map(((e6) => Object.assign({}, e6, { isViewed: e6.isViewed || e6.id === t4.tooltipId }))) })));
          case ps().l5n:
            return e4.map(((e5) => Object.assign({}, e5, { tooltips: e5.tooltips.map(((e6) => {
              let { isMatched: n3 } = e6;
              return t4?.matches?.matched.includes(e6.id) ? n3 = true : t4?.matches?.unmatched.includes(e6.id) && (n3 = false), Object.assign({}, e6, { isMatched: n3 });
            })) })));
          case ps().U9i:
            if (t4.tooltipGroup) {
              return [...e4.filter(((e5) => Number(e5.id) !== Number(t4.tooltipGroup?.id))), t4.tooltipGroup];
            }
            return e4;
          default:
            return e4;
        }
      }
    })), Rn = n2.cw((function(e3, t3) {
      const s3 = { isFetching: false, isFetched: false, isPreviewing: false, fetchingFailed: false, activeTour: void 0, updateFailed: false, videoAudioMuted: true, userHasInteractedWithVideo: false, endTourAnimation: "", isAwaitingProgress: false }, i2 = (e4 = s3, t4) => {
        switch (t4.type) {
          case ps().G_r:
            return Object.assign({}, e4, { isFetching: true, isFetched: false, fetchingFailed: false });
          case ps().$SZ:
            return Object.assign({}, e4, { updateFailed: true });
          case ps()._jr:
            return Object.assign({}, e4, { isFetching: false, isFetched: true, fetchingFailed: false, isPreviewing: t4.isPreviewingTour, activeTour: t4.tour });
          case ps().VhF:
            return Object.assign({}, e4, { isFetching: false, isFetched: false, fetchingFailed: true });
          case ps().PVg:
            return e4.activeTour ? Object.assign({}, e4, { activeTour: Object.assign({}, e4.activeTour, { activeStepId: t4.activeStepId }) }) : Object.assign({}, e4);
          case ps().zFq:
            return Object.assign({}, e4, { isFetched: true, isPreviewing: true, activeTour: t4.tour });
          case ps().nyr:
            return Object.assign({}, e4, { isFetched: false, isPreviewing: false, activeTour: void 0 });
          case ps().h0t:
          case ps().P8i:
          case ps().yvE:
          case ps().OCd:
            return s3;
          case ps().dsE:
            return e4.activeTour ? Object.assign({}, e4, { activeTour: Object.assign({}, e4.activeTour, { isCompleted: true }) }) : Object.assign({}, e4);
          case ps().XBk:
            return Object.assign({}, e4, { videoAudioMuted: t4.muted, userHasInteractedWithVideo: true });
          case ps().xu2:
            return Object.assign({}, e4, { isAwaitingProgress: true });
          case ps().A0e:
            return Object.assign({}, e4, { isAwaitingProgress: false });
          default:
            return e4;
        }
      };
      n2.dn(i2), n2.d(t3, ["A", 0, i2]);
    })), Mn = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = { triggers: {}, active: null, failed: false };
      function i2(e4 = s3, t4) {
        switch (t4.type) {
          case ps().dJq: {
            const n3 = Object.assign({}, e4.triggers);
            return n3[t4.trigger.id] = t4.trigger, Object.assign({}, e4, { triggers: n3 });
          }
          case ps().gUy: {
            const n3 = Object.assign({}, e4.triggers);
            return delete n3[t4.triggerId], Object.assign({}, e4, { triggers: n3 });
          }
          case ps().hFk:
            return Object.assign({}, e4, { active: t4.triggerId, failed: false });
          case ps().kn4:
            return Object.assign({}, e4, { active: null });
          case ps().rlk:
            return Object.assign({}, e4, { failed: true });
          default:
            return e4;
        }
      }
    })), xn = n2.cw((function(e3, t3) {
      function s3(e4 = {}, t4) {
        if (t4.type === ps().T$5) {
          const { lastActiveAt: n3, firstName: s4, avatarUrl: i2, adminId: r2, isBot: o2, hasAI: a2, showAvatar: c2, loadingStatus: d2, openerPending: u2, clientId: l2 } = t4;
          return { id: r2, lastActiveAt: n3, firstName: s4, avatar: { square128: i2, shape: o2 ? "squircle" : null }, isBot: o2, hasAI: a2, showAvatar: c2, loadingStatus: d2, openerPending: u2, clientId: l2 || e4.clientId };
        }
        return e4;
      }
      n2.d(t3, { A: () => s3 }), n2.dn(s3);
    })), Nn = n2.cw((function(e3, t3) {
      V();
      const s3 = {}, i2 = (e4 = s3, t4) => {
        switch (t4.type) {
          case ps().T$5: {
            const n3 = t4.conversationId;
            return Object.assign({}, e4, { [n3]: (0, xn().A)(e4[n3], t4) });
          }
          case ps().alM:
          case ps().AdL: {
            const n3 = t4.conversationId, s4 = e4[n3];
            return t4.type === ps().AdL && "bot_intro" === t4.part?.partType ? e4 : s4 ? t4.type === ps().AdL && s4.openerPending && !(0, V().bx)(t4.part) ? e4 : Object.assign({}, e4, { [n3]: void 0 }) : e4;
          }
          default:
            return e4;
        }
      };
      n2.d(t3, ["A", 0, i2]);
    })), Pn = n2.cw((function(e3, t3) {
      const { assign: s3 } = Object, i2 = { isPresent: false, lastRequestAt: 0 };
      const r2 = function(e4 = i2, t4) {
        if ((0, ci.XX)(t4)) {
          const n3 = s3({}, e4.testAssignments, t4?.payload?.testAssignments);
          return s3({}, e4, { testAssignments: n3, resolutionBotBehaviorVersionId: t4?.payload?.resolutionBotBehaviorVersionId, userHasEmail: t4?.payload?.userHasEmail });
        }
        switch (t4.type) {
          case ps().P2I: {
            const { url: n3, customAttributes: i3, anonymousSessionDuration: r3, activeCompanyId: o2 } = t4;
            return s3({}, e4, { url: n3, customAttributes: i3, anonymousSessionDuration: r3, activeCompanyId: o2, lastRequestAt: Date.now() });
          }
          case ps().Rwq: {
            const { id: n3, locale: i3, countryCode: r3, role: o2, name: a2, userSuppliedEmail: c2, unreadConversationIds: d2, unreadDismissedConversationIds: u2, notificationLinkConversationId: l2, phoneNumber: p2, articleConversationId: h2, cdasBreachingLimit: g2, lastContactedAt: m2, requiresCookieConsent: f2, resolutionBotBehaviorVersionId: v2, searchRequiredBeforeConversation: y2, preventMultipleInboundConversation: _2, testAssignments: b2, newsfeedId: S2, unreadNewsItemsCount: w2, unreadTicketsCount: I2, lastUnreadNewsItemId: A2, newsfeedLastVisit: C2 } = t4.user, E2 = t4?.user?.hasConversations || (d2?.length || 0) > 0 || (u2?.length || 0) > 0, T2 = s3({}, e4.testAssignments, b2);
            return s3({}, e4, { id: n3, locale: i3, countryCode: r3, role: o2, name: a2, userSuppliedEmail: c2, hasConversations: E2, phoneNumber: p2, articleConversationId: h2, notificationLinkConversationId: l2, cdasBreachingLimit: g2, lastContactedAt: m2, requiresCookieConsent: f2, resolutionBotBehaviorVersionId: v2, searchRequiredBeforeConversation: y2, preventMultipleInboundConversation: _2, testAssignments: T2, newsfeedId: S2, unreadNewsItemsCount: w2, unreadTicketsCount: I2, lastUnreadNewsItemId: A2, newsfeedLastVisit: C2 });
          }
          case ps().XWo:
          case ps().fEC:
          case ps().uvI:
            return s3({}, e4, { hasConversations: true });
          case ps().mGX: {
            const { conversations: n3 } = t4.conversations || {}, i3 = void 0 !== n3 && n3.length > 0;
            return s3({}, e4, { hasConversations: i3 });
          }
          case ps()._bS: {
            const { userSuppliedEmail: n3 } = t4;
            return s3({}, e4, { userSuppliedEmail: n3 });
          }
          case ps().fn8: {
            const { phoneNumber: n3 } = t4;
            return s3({}, e4, { phoneNumber: n3 });
          }
          case ps().niX:
            return s3({}, e4, { isPresent: true });
          case ps().NUz:
            return s3({}, e4, { isPresent: false });
          case ps().r2x:
            return s3({}, e4, t4?.state?.user);
          case ps().UOA:
            return s3({}, e4, { newsfeedLastVisit: t4.newsfeedLastVisit, unreadNewsItemsCount: 0 });
          case ps().n2_: {
            const { unreadTicketsCount: t5 } = e4;
            return s3({}, e4, { unreadTicketsCount: t5 ? t5 - 1 : t5 });
          }
          case ps().clu: {
            const { unreadTicketsCount: t5 } = e4;
            return s3({}, e4, { unreadTicketsCount: t5 ? t5 + 1 : t5 });
          }
          default:
            return e4;
        }
      };
      n2.d(t3, ["A", 0, r2]);
    })), Ln = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => i2 }), n2.dn(i2);
      const s3 = null;
      function i2(e4 = s3, t4) {
        return (function(e5) {
          return e5.type === ps().Tc0;
        })(t4) ? { workflowInstanceId: t4.workflowInstanceId, resolutionBotBehaviorVersionId: t4.resolutionBotBehaviorVersionId, botIntro: t4.botIntro } : e4;
      }
    })), Un = n2.cw((function(e3, t3) {
      Gn(), Jn(), Kn(), jn(), Dn(), U(), qn(), ts(), as(), pe(), Cn();
      const s3 = (0, Gs().j8)({ isAppActive: qn().A, isLauncherEnabled: Gn().A, isLauncherSettingsLoading: Jn().rX, isMessengerOpen: Kn().A, customization: ei.Ay, accessibility: jn().A, colors: Dn().A, launcherLogoUrl: Jn().XK, launcherText: Jn().nC, allowSelfServeIcon: Si.Np, locale: as().A, hideLightweightAppMessenger: Si.CO, isUnifiedStyling: ts().SI, isSpotlightShell: Si.mB, messengerLayout: ei.ld }), i2 = (e4) => {
        const t4 = (0, ts().BU)(e4.getState());
        (0, oi.A5)("clicked", "launcher", "in_app", "", { is_messenger_open: false, is_custom_launcher: false, space_opened: t4 }), e4.dispatch((0, bi.kB)());
      }, r2 = (e4, t4) => {
        (0, oi.kE)((0, ei.p)(t4.getState()));
        const n3 = ((e5, t5) => ({ isMobile: (0, pe().IS)(), onLauncherClick: () => {
          const { tabNavigation: e6 } = t5.getState().accessibility;
          e6 && t5.dispatch((0, si.y8)(false)), i2(t5);
        }, onLauncherHover: () => {
          t5.dispatch((0, Cn().LV)()), t5.dispatch((0, Cn().pR)());
        }, onLauncherKeypress: () => {
          i2(t5);
        }, onClick: () => {
          const { tabNavigation: e6 } = t5.getState().accessibility;
          e6 && t5.dispatch((0, si.y8)(false));
        }, onTabKeyDown: () => {
          const { tabNavigation: e6 } = t5.getState().accessibility;
          e6 || t5.dispatch((0, si.y8)(true));
        } }))(0, t4), r3 = s3(t4.getState()), o2 = Object.assign({}, r3, n3), { updateLightweightApp: a2, removeLightweightApp: c2 } = (0, U().A)(e4, o2);
        t4.dispatch((0, h().y)(true));
        const d2 = t4.subscribe((() => {
          (0, oi.kE)((0, ei.p)(t4.getState()));
          const e5 = s3(t4.getState());
          if (e5 === r3) return;
          const i3 = Object.assign({}, e5, n3);
          a2(i3);
        }));
        return () => {
          d2(), c2(e4), t4.dispatch((0, h().y)(false));
        };
      };
      n2.d(t3, ["A", 0, r2]);
    })), jn = n2.cw((function(e3, t3) {
      const s3 = (0, Gs().Mz)([(e4) => e4.accessibility], ((e4) => e4));
      n2.d(t3, ["A", 0, s3]);
    })), Dn = n2.cw((function(e3, t3) {
      s2();
      const i2 = (0, Gs().Mz)(ei.Ay, ((e4) => e4.launcherSettings?.themeMode), (({ color: e4, secondaryColor: t4, themeMode: n3 }, s3) => {
        if (!e4 || !t4) return {};
        const i3 = s3 || n3, r2 = (0, Ae().l)(i3), o2 = (0, Ae().y)(r2), { gradient_start_color: a2, gradient_end_color: c2, launcher_icon_color: d2, primary_type: u2 } = Ei()()({ primaryColor: e4, secondaryColor: t4, darkenAmount: 20, pureBlackActionColors: true, contrastCheckMethod: o2, themeMode: r2 });
        return { primaryColor: e4, secondaryColor: t4, gradientStartColor: a2, gradientEndColor: c2, launcherIconColor: d2, isPrimaryColorLight: "light" === u2, themeMode: r2 };
      }));
      n2.d(t3, ["A", 0, i2]);
    })), Hn = () => n2(13505), Bn = () => n2(76722), Fn = () => n2(25417), $n = () => n2(1067), zn = () => n2(28824), Vn = () => n2(46495), qn = n2.cw((function(e3, t3) {
      const s3 = (0, Gs().Mz)([(e4) => e4.app, (e4) => e4.launcherSettings], ((e4, t4) => e4.isBooted || e4.bootFailed || e4.isBooting && t4?.instantBootEnabled || e4.isBooting && !t4?.isLoading && t4?.showLauncher));
      n2.d(t3, ["A", 0, s3]);
    })), Wn = n2.cw((function(e3, t3) {
      Xn(), ss(), es(), Hn();
      const s3 = (0, Gs().Mz)([(e4) => e4.app.isMessengerOpen], ((e4) => e4)), i2 = (0, Gs().Mz)([Xn().A], ((e4) => e4.length > 0)), r2 = (0, Gs().Mz)([es().A], ((e4) => e4.length > 0)), o2 = (0, Gs().Mz)([ss().A], ((e4) => e4.length > 0)), a2 = (0, Gs().Mz)([(e4) => e4.banners], ((e4) => e4.length > 0)), c2 = (0, Gs().Mz)([Hn().cV], ((e4) => e4)), d2 = (0, Gs().Mz)([(e4) => e4.launcherDiscoveryMode.isLauncherDiscoveryModeOpening], ((e4) => e4)), u2 = (0, Gs().Mz)([(e4) => e4.tour.activeTour], ((e4) => null != e4)), l2 = (0, Gs().Mz)([(e4) => e4.survey], ((e4) => !!e4)), p2 = (0, Gs().Mz)([(e4) => e4.nudge], ((e4) => !!e4)), h2 = (0, Gs().Mz)([s3, i2, r2, o2, a2, c2, d2, u2, l2, p2], ((e4, t4, n3, s4, i3, r3, o3, a3, c3, d3) => Boolean(e4 || t4 || n3 || s4 || i3 || r3 || o3 || a3 || c3 || d3)));
      n2.d(t3, ["A", 0, h2]);
    })), Gn = () => n2(87262), Kn = () => n2(94792), Jn = () => n2(40295), Qn = () => n2(40482), Xn = () => n2(57065), Zn = () => n2(36046), Yn = n2.cw((function(e3, t3) {
      n2.d(t3, ["J", 0, (e4) => e4.notificationTypeOverrides.suppress, "V", 0, (e4) => e4.notificationTypeOverrides.forceSnippet]);
    })), es = () => n2(1137), ts = () => n2(54248), ns = n2.cw((function(e3, t3) {
      const s3 = (0, Gs().Mz)(((e4) => e4.operator), ((e4) => e4.lastComposerEvent));
      n2.d(t3, ["S", 0, s3]);
    })), ss = () => n2(75765), is = () => n2(14120), rs = () => n2(56109), os = () => n2(33472), as = () => n2(46649), cs = () => n2(5977), ds = n2.cw((function(e3, t3) {
      yn(), Ht(), pe(), X(), M(), D(), pt(), dt(), Gn(), Zn(), Qn(), le(), u(), p(), w(), ls(), Cs(), _(), os(), ts(), Q(), se(), rt(), be(), B(), F(), S(), o(), N(), d(), Fn(), is(), Bn(), An(), Ce(), wn(), r(), y(), k(), ct(), we(), I(), j(), Kt(), bn();
      const { assign: s3 } = Object;
      function i2(e4, t4, n3, s4) {
        return Object.assign({ body: [{ type: "paragraph", text: e4 }], clientId: (0, qs().l)(), createdAt: /* @__PURE__ */ new Date() }, t4?.via && { via: t4.via }, n3 && { botIntroId: n3.botIntroId ?? null }, n3?.messengerOpenRequestId && { messengerOpenRequestId: n3.messengerOpenRequestId }, n3?.openUserRole && { openUserRole: n3.openUserRole }, n3 && { composerSuggestions: n3.composerSuggestions ?? null }, s4 && { startedViaApi: s4 });
      }
      const a2 = (e4) => e4.type === ps().DzL, c2 = (e4) => e4.type === ps()._dM, h2 = (e4) => e4.type === ps().eVG;
      function g2(e4, t4, n3) {
        let s4 = t4(e4.getState());
        return () => {
          const i3 = t4(e4.getState());
          s4 !== i3 && (s4 = i3, n3(i3));
        };
      }
      function m2(e4) {
        return e4.intercomSettings;
      }
      const v2 = class Session {
        constructor(e4, t4, n3) {
          this.window = void 0, this.store = void 0, this.destroyApp = void 0, this.isReady = void 0, this.isDestroyed = void 0, this.hasScrapedCookies = void 0, this.readyCallbacks = void 0, this.messengerOpenCallbacks = void 0, this.messengerCloseCallbacks = void 0, this.userEmailSuppliedCallbacks = void 0, this.unreadConversationCountChangeCallbacks = void 0, this.embeddedComposerResizeCallbacks = void 0, this.lastEmbeddedComposerResizeKey = null, this.sidePanelChangeEndCallbacks = void 0, this.conversationChangeSubscribers = (0, F().T)(), this.conversationStartCallbacks = [], this.startedConversationIds = /* @__PURE__ */ new Set(), this.conversationEndCallbacks = [], this.calendarDisplayedCallbacks = [], this.calendarDisplayedConversationIds = /* @__PURE__ */ new Set(), this.meetingBookedCallbacks = [], this.detectConversationEnds = (0, z().l)(), this.storeSubscribers = void 0, this.stopMetricsPolling = void 0, this.customLauncherClickHandler = void 0, this.cleanupThemeListener = null, this.cleanupUrlChangeListener = null, this.handleCustomLauncherClick = (e5) => {
            e5.preventDefault(), this.toggleMessenger(), this.addLauncherClickedMetric();
            const t5 = m2(this.window);
            return (0, us().Qs)(t5) && (oi.Ay.addIncrementOpMetric("legacyCustomLauncherClick"), oi.Ay.buildAndAddHcMetric("legacyCustomLauncherClick")), false;
          }, this.handleMessengerChange = (e5) => {
            const t5 = this.store.getState();
            if ((0, Qn().s)(t5)) e5 || this.messengerCloseCallbacks.forEach(((e6) => e6()));
            else {
              (e5 ? this.messengerOpenCallbacks : this.messengerCloseCallbacks).forEach(((e6) => e6()));
            }
            e5 && this.sendMessengerOpen();
          }, this.handleVisibilityStateChange = (e5) => {
            const { from: t5, to: n4, hasSpotlightLauncher: s4 } = e5;
            if (!s4) return;
            const i3 = n4 === $s().cy.collapsed || n4 === $s().cy.visible;
            t5 === $s().cy.shrinked && i3 && this.messengerOpenCallbacks.forEach(((e6) => e6()));
            (t5 === $s().cy.collapsed || t5 === $s().cy.visible) && n4 === $s().cy.shrinked && this.messengerCloseCallbacks.forEach(((e6) => e6()));
          }, this.handleUnreadConversationCountChange = (e5) => {
            this.unreadConversationCountChangeCallbacks.forEach(((t5) => t5(e5)));
          }, this.handleConversationChange = () => {
            this.conversationChangeSubscribers.handleChange(this.store.getState());
          }, this.handleConversationStart = ({ conversation: { id: e5 } }) => {
            this.startedConversationIds.has(e5) || (this.startedConversationIds.add(e5), this.conversationStartCallbacks.forEach(((t5) => t5(e5))));
          }, this.handleCalendarDisplayed = ({ conversationId: e5 }) => {
            e5 && !this.calendarDisplayedConversationIds.has(e5) && (this.calendarDisplayedConversationIds.add(e5), this.calendarDisplayedCallbacks.forEach(((t5) => t5(e5))));
          }, this.handleMeetingBooked = ({ conversationId: e5 }) => {
            e5 && this.meetingBookedCallbacks.forEach(((t5) => t5(e5)));
          }, this.handleConversationEnd = () => {
            this.detectConversationEnds(this.store.getState()).forEach(((e5) => this.conversationEndCallbacks.forEach(((t5) => t5(e5)))));
          }, this.handleUserEmailSupplied = (e5) => {
            e5 && this.userEmailSuppliedCallbacks.forEach(((e6) => e6()));
          }, this.handleEmbeddedComposerResize = () => {
            const e5 = this.buildEmbeddedComposerResizePayload();
            if (!e5) return;
            const t5 = `${e5.state}:${e5.height}`;
            t5 !== this.lastEmbeddedComposerResizeKey && (this.lastEmbeddedComposerResizeKey = t5, this.embeddedComposerResizeCallbacks.forEach(((t6) => t6(e5))));
          }, this.handleSidePanelChangeEnd = () => {
            const e5 = this.store.getState().sidePanel?.presentation;
            e5 && this.sidePanelChangeEndCallbacks.forEach(((t5) => t5(e5)));
          }, this.window = e4, this.store = t4 || (0, ls().y)({}), this.destroyApp = n3, this.isReady = false, this.isDestroyed = false, this.hasScrapedCookies = false, this.readyCallbacks = [], this.messengerOpenCallbacks = [], this.messengerCloseCallbacks = [], this.userEmailSuppliedCallbacks = [], this.unreadConversationCountChangeCallbacks = [], this.embeddedComposerResizeCallbacks = [], this.sidePanelChangeEndCallbacks = [], this.storeSubscribers = [], this.stopMetricsPolling = () => {
          }, this.customLauncherClickHandler = null, this.createMessengerChangeSubscriber(), this.createVisibilityStateSubscriber(), this.createUserEmailSuppliedSubscriber(), this.createUnreadConversationCountChangeSubscriber(), this.createEmbeddedComposerResizeSubscriber(), this.createSidePanelChangeEndSubscriber(), this.createConversationChangeSubscriber(), this.setupThemeListener(), (0, k().Z)((() => {
            this.checkOpenAndSendLastOpenAction();
          }));
        }
        setupThemeListener() {
          this.cleanupThemeListener && (this.cleanupThemeListener(), this.cleanupThemeListener = null), this.cleanupThemeListener = (0, Kt()._6)(this.store.dispatch);
        }
        setupUrlChangeListenerIfEnabled() {
          const e4 = this.store.getState(), t4 = (0, ei.Ds)(e4);
          (e4.app.features?.urlBasedClientMatching || t4) && (this.cleanupUrlChangeListener || (this.cleanupUrlChangeListener = (0, ct().X)((() => {
            this.fetchLauncherSettingsIfNecessary({}, { force: true });
          }))));
        }
        checkOpenAndSendLastOpenAction() {
          this.store.getState().app.isMessengerOpen && this.store.dispatch((0, y().UE)());
        }
        createOrUpdateUser(e4 = {}, t4, n3 = false, s4) {
          const i3 = this.getSettings(e4), r2 = this.getSession({ settings: i3, generateSessionIdIfNecessary: false });
          if (!r2) return Promise.resolve();
          (0, be().K)({ appWindow: this.window, appId: r2.appId }), (0, B().A)(window);
          const { internal: o2, hasScrapedCookies: a3 } = (0, L().V)(this.store.getState().app);
          this.hasScrapedCookies ||= a3;
          const c3 = (0, us().rR)(i3);
          c3 && this.enableCustomLauncher(c3), this.stopMetricsPolling = oi.Ay.startMetricsPolling(r2, this.window);
          const d2 = this.store.dispatch;
          let u2 = false;
          return d2(vi.Ay.createOrUpdateUser(ni.Ay, r2, this.window.document.URL, (0, us().rL)(i3), (0, us().rZ)(i3), (0, us().JU)(i3), n3, (l2 = this.window, l2.intercomEncryptedPayload), t4, o2, (0, se().t)(), this.destroyApp && ((e5) => {
            (0, pt().fW)(this.store) && this.isDestroyed || (u2 = !this.isDestroyed, this.destroyApp?.(e5));
          }), s4 && ((e5) => {
            this.isDestroyed && !u2 || (0, pt().jm)(s4, e5, u2 ? this.store : void 0);
          }))).then(((e5) => e5 && "id" in e5 && this.handleUserCreateOrUpdate(e5, i3)));
          var l2;
        }
        sendMessengerOpen() {
          this.isDemoMode() || this.whenReady((() => (0, this.store.dispatch)((0, ci.WF)())));
        }
        createCustomizationOverride(e4) {
          const t4 = this.getSettings(e4), s4 = (0, us().JU)(t4);
          return this.store.dispatch((0, n2(69269).E)(s4));
        }
        setLauncherEnabledOverride(e4) {
          const t4 = this.getSettings(e4), s4 = (0, us().Uz)(t4);
          return this.store.dispatch((0, n2(88114).m)(s4));
        }
        destroy(e4 = true) {
          this.isDestroyed = true, this.readyCallbacks = [], this.store.dispatch((0, Ht().QT)()), this.store.dispatch((0, bn().Hc)()), this.store.dispatch(vi.Ay.destroySession(e4)), this.stopMetricsPolling && this.stopMetricsPolling(), this.cleanupThemeListener && (this.cleanupThemeListener(), this.cleanupThemeListener = null), this.cleanupUrlChangeListener && (this.cleanupUrlChangeListener(), this.cleanupUrlChangeListener = null), this.disableCustomLauncher(), this.removeStoreSubscribers(), (0, I().XQ)(), vi.Ay.isDuplicateCreateOrUpdateUserRequest.reset(), p().A.resetDedup(), _().A.resetDedup(), (0, k().d)();
        }
        openMessenger() {
          this.whenReady((() => {
            const e4 = this.store.getState(), { app: t4 } = e4, n3 = this.store.dispatch, s4 = (0, ts().Ae)(e4);
            (!s4 || s4 && t4.hasTheMessengerBeenOpened) && n3(bi.Ay.showInitialScreen()), n3(bi.Ay.openMessenger());
          }));
        }
        openOnAutoOpen() {
          const e4 = this.store.getState(), t4 = (0, ei.Ay)(e4), n3 = !!t4?.embeddedComposerEnabled && !!(0, X().kr)(), s4 = (0, ei.Ds)(e4) || n3;
          if ((0, pe().IS)() && !s4) return;
          const i3 = this.store.dispatch;
          true === t4?.autoOpen && (i3((0, f().b)(true)), i3(bi.Ay.openMessenger()));
        }
        openOnBoot() {
          const e4 = this.store.dispatch, t4 = this.store.getState(), n3 = t4.openOnBoot, s4 = (0, ei.Ay)(t4);
          if (Date.now() - n3.lastOpenAtTimestamp > 36e5) (0, pe().IS)() || true !== s4?.autoOpen || (e4((0, f().b)(true)), e4(bi.Ay.openMessenger()));
          else if (void 0 === (0, ye().a)(window?.parent?.location, "intercom_survey_id") && !we().L.get("survey_pending_trigger")) {
            if (!(0, pe().IS)() && n3) switch (n3.type) {
              case y().yE:
                const s5 = n3.metadata.conversationId;
                if (s5) {
                  (0, y().sv)(`open conversation ${s5}`);
                  const t5 = n3.metadata.visibility ?? null;
                  e4(bi.Ay.openConversationInMessenger(s5, t5, false));
                }
                break;
              case y().Br: {
                (0, y().sv)("open new conversation");
                const n4 = (0, Qn().s)(t4), s6 = !!j().A.loadDraft(j().A.NEW_CONVERSATION_DRAFT_ID);
                n4 ? (e4(bi.Ay.openMessenger()), e4(bi.Ay.showNewConversation({ visibility: $s().cy.shrinked }))) : s6 ? (e4(bi.Ay.openMessenger()), e4(bi.Ay.showNewConversation())) : e4(bi.Ay.showNewConversation());
                break;
              }
              case "article":
                if ("article-link" === n3.metadata.componentId && n3.metadata.url) {
                  const t5 = n3.metadata?.previousState?.metadata;
                  if (t5) {
                    const n4 = t5.conversationId;
                    n4 && ((0, y().sv)(`open conversation ${n4} from article`), e4(bi.Ay.openConversationInMessenger(n4, null, false)));
                  }
                  (0, y().sv)(`open sheet from article ${n3.metadata.cardUri}, ${n3.metadata.componentId}, ${n3.metadata.url}`), e4((0, ri.lU)(ni.Ay, n3.metadata.cardUri, n3.metadata.componentId, n3.metadata.url, {}));
                }
                break;
              case y().ZN:
                const i3 = n3.metadata.checklistProgressId;
                (0, y().sv)(`open checklist ${i3}`), e4(bi.Ay.openMessenger()), e4((0, o().tB)(i3));
            }
            if (this.articleOpenWithNoChecklist(n3)) {
              const e5 = n3.metadata.articleIds, t5 = n3.metadata.articleLanguages;
              if (e5?.length) {
                const n4 = e5[e5.length - 1], s5 = t5?.[n4] || null;
                this.showArticle(n4, void 0, void 0, s5, false);
              }
            }
            (0, pe().IS)() || true !== s4?.autoOpen || n3.type || (e4((0, f().b)(true)), e4(bi.Ay.openMessenger()));
          }
        }
        articleOpenWithNoChecklist(e4) {
          const t4 = void 0 === (0, ye().a)(window?.parent?.location, "intercom_checklist_id"), { openArticleStandalone: n3, articleIds: s4 } = e4.metadata;
          return Boolean(n3 && s4 && t4);
        }
        openOnBootAfterUserLoaded() {
          const { getState: e4 } = this.store, t4 = e4().openOnBoot;
          if (!(0, pe().IS)() && t4 && "search_browse_article" === t4.type) return this.openIntoSearchBrowseArticle(t4);
        }
        async openIntoSearchBrowseArticle(e4) {
          const t4 = this.store.dispatch, { articleIds: n3, articleLanguages: s4 } = e4.metadata;
          if (!n3?.length) return;
          const i3 = n3.pop();
          if (!i3) return;
          const r2 = s4?.[i3] || null;
          t4((0, yn().VC)("/help")), t4((0, Ii.L7)(i3, null, true, true, null, "", false, r2)), t4(bi.Ay.openMessenger(true)), t4((0, Ii.xZ)(i3, null, true, void 0, r2, true));
        }
        async showConversation(e4) {
          this.whenReady((async () => {
            (0, this.store.dispatch)(bi.Ay.getAndOpenConversation(e4));
          }));
        }
        closeMessenger() {
          this.whenReady((() => {
            (0, this.store.dispatch)(bi.Ay.closeMessenger());
          }));
        }
        toggleMessenger() {
          this.whenReady((() => {
            (0, this.store.dispatch)(bi.Ay.toggleMessenger());
          }));
        }
        showConversations() {
          this.whenReady((() => {
            (0, this.store.dispatch)(bi.Ay.openConversations());
          }));
        }
        showNewConversation(e4, t4) {
          this.whenReady((() => {
            (0, this.store.dispatch)(bi.Ay.openNewConversation(e4, false, t4 ?? null));
          }));
        }
        async resolveAppendTarget() {
          const e4 = this.store.getState();
          try {
            return await wi.IK(e4.session, (0, ci.Zg)(e4), !!(0, se().t)(), (0, hi.e)(e4).opensDirectlyIntoConversation, (0, hi.Yx)(e4));
          } catch (e5) {
            return void (0, M().FS)("Intercom: could not resolve a conversation to append to", e5);
          }
        }
        startConversation(e4, t4) {
          this.whenReady((async () => {
            const n3 = this.store.dispatch, s4 = (0, Si.LO)(this.store.getState());
            let r2;
            if (!s4 && (0, Si.qn)(this.store.getState())) {
              const s5 = this.store.getState().openInboundConversationIds ?? [], o2 = await this.resolveAppendTarget();
              if (this.isDestroyed) return;
              r2 = o2;
              const a3 = o2?.clientsideRulesetConditions;
              if (t4?.waitForPageRules && a3?.length && (await Promise.race([Promise.resolve(n3((0, ci.hM)(a3))).catch(D().l2), new Promise(((e5) => setTimeout(e5, 1e3)))]), this.isDestroyed)) return;
              if (o2) {
                const e5 = o2.openInboundConversationIds, t5 = (this.store.getState().openInboundConversationIds ?? []).filter(((t6) => -1 === e5.indexOf(t6) && (t6 === li.Qn || -1 === s5.indexOf(t6))));
                n3((0, d().KO)(e5.concat(t5)));
              }
              if (t4?.appendToLastConversation && this.store.getState().user.preventMultipleInboundConversation) {
                const t5 = o2?.openInboundConversationIds[0];
                if (t5) return n3(bi.Ay.openConversationInMessenger(t5)), void n3((0, li.yk)(ni.Ay, t5, i2(e4)));
              }
            }
            if (s4 || (0, Si.Ei)(this.store.getState())) {
              const s5 = this.store.getState().app.features?.startConversationSkipsInboundSuggestions;
              n3(bi.Ay.openNewConversation()), n3((0, li.yk)(ni.Ay, void 0, i2(e4, t4, r2, s5)));
            }
          }));
        }
        sendMessage(e4) {
          this.whenReady((() => {
            const t4 = this.store.dispatch, s4 = this.store.getState(), i3 = (0, is().oP)(s4), r2 = (0, n2(45588).B6)({ path: `/${N().Ij.id}/conversation/:conversationId`, end: false }, i3);
            let o2 = r2?.params.conversationId || "";
            "new" === o2 && (o2 = void 0);
            const a3 = (0, Bn().VN)(s4, o2);
            "state_closed" === a3?.state && (t4(bi.Ay.showNewConversation()), o2 = void 0);
            const c3 = { body: [{ type: "paragraph", text: e4 }], clientId: (0, qs().l)(), createdAt: /* @__PURE__ */ new Date() };
            t4((0, li.yk)(ni.Ay, o2, c3));
          }));
        }
        startSurvey(e4) {
          this.whenReady((() => {
            const t4 = this.store.dispatch;
            (0, vi.re)("ruleset", e4, "API_startSurvey"), t4((0, S().Ay)(e4, P().e.triggered_from_code)), t4((0, Ai.Y6)());
          }));
        }
        startChecklist(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, o().YH)(e4, P().e.triggered_from_code, true));
          }));
        }
        startTour(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, ti.m7)(e4));
          }));
        }
        createEvent(e4, t4) {
          this.isDemoMode() || this.whenReady((() => {
            (0, this.store.dispatch)(vi.Ay.createEvent(ni.Ay, e4, t4));
          }));
        }
        createPageViewEvent() {
          this.isDemoMode() || this.whenReady((() => {
            (0, this.store.dispatch)(_().A.create());
          }));
        }
        createArticleReaction(e4, t4, n3, s4) {
          this.whenReady((() => {
            const i3 = this.store.getState(), { session: r2, app: { isMessengerOpen: o2 } } = i3, a3 = !((0, is().KS)(i3) && o2);
            ni.Ay.createArticleReaction(r2, e4, t4, a3, n3, s4);
          }));
        }
        previewInboundCustomBot(e4) {
          this.whenReady((() => {
            const t4 = ni.Ay.buildComposerSuggestions(e4);
            this.store.dispatch((0, u().MG)(t4));
          }));
        }
        previewOutboundCustomBot(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, mi.FD)(ni.Ay, e4));
          }));
        }
        previewWorkflow(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, mi.Fb)(ni.Ay, e4));
          }));
        }
        createMetric(e4, t4) {
          this.isDemoMode() || this.whenReady((() => {
            const n3 = this.store.getState(), i3 = n3.session, r2 = n3.user;
            t4 = s3({ anonymous_id: i3.anonymousId, end_user_id: r2.id, user_id: r2.id, user_role: r2.role }, t4);
            const o2 = i3.appId, a3 = [{ name: e4.toString(), id: qs().A.generateUUID(), app_id_code: o2, created_at: Math.round(Date.now() / 1e3), metadata: t4 }];
            (0, nt().I1)(r2) && ni.Ay.createMetrics(i3, a3).catch(((e5) => {
              Math.random() <= 0.01 && (0, D().l2)(e5, { context: "metrics_collection", error_type: "metrics_fetch_failed" });
            }));
          }));
        }
        trigger(e4, t4) {
          return (0, this.store.dispatch)((0, mi.hg)(e4, ni.Ay, t4));
        }
        triggerBot(e4, t4, n3) {
          const { operator: s4 } = this.store.getState(), i3 = s4.clientsideRulesetConditions.find(((t5) => t5.ruleset_id === e4));
          if (!i3 || "button_custom_bot" !== i3.ruleset_link_object_type) return;
          const r2 = i3?.serialized_object?.id;
          return r2 ? (n3 && this.store.dispatch((0, mi.cr)(i3.serialized_object)), this.trigger(r2, t4)) : void 0;
        }
        getSettings(e4) {
          return s3({}, m2(this.window), e4);
        }
        setSetting(e4, t4) {
          const n3 = this.window;
          n3.intercomSettings || (n3.intercomSettings = {});
          n3.intercomSettings[e4] = t4;
        }
        setHideNotifications(e4) {
          this.store.dispatch((0, f().b)(e4));
        }
        markHomeDataAsStale() {
          this.whenReady((() => {
            this.store.dispatch((0, wn().RM)(true));
          }));
        }
        getArticleReaction(e4, t4, n3) {
          this.whenReady((() => {
            const { session: s4 } = this.store.getState();
            ni.Ay.getArticleReaction(s4, e4, t4, n3);
          }));
        }
        enterTourPreviewMode(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, ti.fS)(ni.Ay.buildTour(e4)));
          }));
        }
        exitTourPreviewMode() {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, ti.rK)());
          }));
        }
        previewSurvey(e4) {
          this.whenReady((() => {
            const t4 = this.store.dispatch;
            (0, vi.re)("survey", e4, "API_previewSurvey"), t4((0, S().Tu)(e4));
          }));
        }
        previewBanner(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, r().Xm)(e4));
          }));
        }
        previewPost(e4) {
          this.whenReady((() => {
            (0, this.store.dispatch)((0, Ai.dT)(e4));
          }));
        }
        getSession({ settings: e4, generateSessionIdIfNecessary: t4 }) {
          let { session: n3 } = this.store.getState();
          const i3 = this.getSettings(e4), r2 = (0, us().UF)(i3);
          if (n3 = s3({}, n3, r2), (function(e5) {
            return Boolean(e5 && e5.appId);
          })(n3)) return n3 = s3({}, n3, (function(e5) {
            const t5 = {}, n4 = Ys.A.read((0, W().KK)(e5)) || Ys.A.read((0, W().nu)()), i4 = Ys.A.read((0, W().LA)(e5));
            n4 && s3(t5, { anonymousId: n4 });
            i4 && s3(t5, { anonymousSession: i4 });
            return t5;
          })(n3.appId)), t4 && !n3.sessionId && (n3.sessionId = qs().A.generateUUID()), n3;
        }
        fetchLauncherSettingsIfNecessary(e4, { force: t4 = false } = {}) {
          const n3 = this.store.getState();
          if (!t4 && n3.launcherSettings?.instantBootEnabled) return;
          const s4 = this.getSession({ settings: e4, generateSessionIdIfNecessary: true });
          if (!s4) return;
          (0, this.store.dispatch)(p().A.fetch(s4));
        }
        fetchTooltips(e4) {
          const t4 = this.getSession({ settings: e4, generateSessionIdIfNecessary: true });
          if (!t4) return;
          const n3 = this.getSettings(e4), s4 = (0, us().rL)(n3);
          (0, this.store.dispatch)((0, w().dH)({ session: t4, customAttributes: s4 }));
        }
        previewTooltipGroup(e4) {
          this.whenReady((() => {
            this.store.dispatch((0, w().Ze)(ni.Ay.buildTooltipGroup(e4)));
          }));
        }
        exitPreviewTooltipGroup() {
          this.whenReady((() => {
            this.store.dispatch((0, w().n9)());
          }));
        }
        getVisitorId() {
          const { session: e4 } = this.store.getState();
          if (!e4) return;
          const { appId: t4 } = e4;
          return Ys.A.read((0, W().KK)(t4)) || Ys.A.read((0, W().nu)());
        }
        getOngoingConversation(e4) {
          "function" == typeof e4 && this.whenReady((() => {
            this.whenConversationListLoaded().then((() => {
              if (this.isDestroyed) return;
              const t4 = (0, Fn().dI)(this.store.getState());
              e4({ conversationId: (0, n2(5950).B_)(t4, Date.now()) });
            }));
          }));
        }
        whenConversationListLoaded() {
          const { isFetching: e4, pagesFetched: t4 } = this.store.getState().conversations;
          return t4 ? Promise.resolve() : e4 ? new Promise(((e5) => {
            const t5 = this.store.subscribe((() => {
              this.store.getState().conversations.isFetching || (t5(), e5());
            }));
          })) : this.store.dispatch((0, d().lS)(ni.Ay, "getOngoingConversation"));
        }
        decodedIntercomUserJwt() {
          const { session: e4 } = this.store.getState();
          if (!e4?.intercomUserJwt) return;
          const t4 = e4.intercomUserJwt.split(".");
          if (3 === t4.length) try {
            return JSON.parse(atob(t4[1].replace(/-/g, "+").replace(/_/g, "/")));
          } catch (e5) {
            return;
          }
        }
        getUserInfo(e4) {
          const { user: t4, session: n3 } = this.store.getState();
          if (!t4?.id) return void (e4?.withLogging && (0, M().jP)("No user id found when looking up the user info."));
          const s4 = { intercom_user_id: t4?.id, role: t4?.role, app_id: n3?.appId, user_id: n3?.userId, email: n3?.email }, i3 = this.decodedIntercomUserJwt();
          return i3 && (i3.user_id && (s4.user_id = i3.user_id), i3.email && (s4.email = i3.email)), s4;
        }
        onMessengerOpen(e4) {
          this.messengerOpenCallbacks.push(e4);
        }
        onMessengerClose(e4) {
          this.messengerCloseCallbacks.push(e4);
        }
        onUnreadConversationCountChange(e4) {
          const t4 = this.store.getState(), n3 = (0, os().j)(t4);
          this.unreadConversationCountChangeCallbacks.push(e4), e4(n3);
        }
        onUserEmailSupplied(e4) {
          e4 && "function" == typeof e4 && this.userEmailSuppliedCallbacks.push(e4);
        }
        onEmbeddedComposerResize(e4) {
          if ("function" != typeof e4) return;
          this.embeddedComposerResizeCallbacks.push(e4);
          const t4 = this.buildEmbeddedComposerResizePayload();
          t4 && e4(t4);
        }
        onSidePanelChangeEnd(e4) {
          if ("function" != typeof e4) return;
          this.sidePanelChangeEndCallbacks.push(e4);
          const t4 = this.store.getState().sidePanel?.presentation;
          t4?.open && e4(t4);
        }
        collapseEmbeddedComposer() {
          this.store.dispatch((0, Ht().ap)());
        }
        buildEmbeddedComposerResizePayload() {
          const e4 = this.store.getState(), t4 = e4.embeddedComposer?.restingHeight ?? null;
          return e4.embeddedComposer?.expanded || e4.embeddedComposer?.fillsHostRegion ? { state: "expanded", height: t4 } : null == t4 ? null : { state: "resting", height: t4 };
        }
        onConversationChange(e4) {
          this.conversationChangeSubscribers.subscribe(e4, this.store.getState());
        }
        onConversationStart(e4) {
          "function" == typeof e4 && (this.conversationStartCallbacks.push(e4), this.conversationStartCallbacks.length > 1 || this.storeSubscribers.push(this.store.dispatch((0, ai.ch)({ matcher: a2, effect: this.handleConversationStart }))));
        }
        onCalendarDisplayed(e4) {
          "function" == typeof e4 && (this.calendarDisplayedCallbacks.push(e4), this.calendarDisplayedCallbacks.length > 1 || this.storeSubscribers.push(this.store.dispatch((0, ai.ch)({ matcher: c2, effect: this.handleCalendarDisplayed }))));
        }
        onMeetingBooked(e4) {
          "function" == typeof e4 && (this.meetingBookedCallbacks.push(e4), this.meetingBookedCallbacks.length > 1 || this.storeSubscribers.push(this.store.dispatch((0, ai.ch)({ matcher: h2, effect: this.handleMeetingBooked }))));
        }
        onConversationEnd(e4) {
          "function" == typeof e4 && (this.conversationEndCallbacks.push(e4), this.conversationEndCallbacks.length > 1 || (this.detectConversationEnds(this.store.getState()), this.addStoreSubscriber(this.handleConversationEnd)));
        }
        onReady(e4) {
          e4 && "function" == typeof e4 && this.whenReady(e4);
        }
        enableCustomLauncher(e4) {
          this.disableCustomLauncher();
          const t4 = this.window.document.getElementsByTagName("body")[0];
          this.customLauncherClickHandler = (0, Q().Kx)(t4, e4, this.handleCustomLauncherClick), (0, Q().q2)(t4, "click", this.customLauncherClickHandler);
        }
        disableCustomLauncher() {
          if (!this.customLauncherClickHandler) return;
          const e4 = this.window.document.getElementsByTagName("body")[0];
          (0, Q().f)(e4, "click", this.customLauncherClickHandler), this.customLauncherClickHandler = null;
        }
        whenReady(e4) {
          if (!this.isDestroyed) return this.isReady ? setTimeout((() => {
            this.isDestroyed || e4();
          }), 1) : void this.readyCallbacks.push(e4);
        }
        executeReadyCallbacks() {
          const { readyCallbacks: e4 } = this;
          for (; e4.length; ) {
            const t4 = e4.shift();
            t4 && setTimeout((() => {
              this.isDestroyed || t4();
            }), 1);
          }
          this.readyCallbacks = [];
        }
        addLauncherClickedMetric() {
          this.whenReady((() => {
            const { user: e4, app: { isMessengerOpen: t4 } } = this.store.getState(), n3 = { is_messenger_open: t4, is_custom_launcher: true };
            oi.Ay.buildAndAddMetric(e4, "clicked", "launcher", "in_app", "", n3);
          }));
        }
        handleUserCreateOrUpdate(e4, t4) {
          (0, le().CD)() || (oi.Ay.buildAndAddHcMetric("apiBoot"), (0, le().JK)(true)), this.shouldSendTrackingCookies() && this.createOrUpdateUser(t4, "apiUpdate");
          const { session: s4 } = this.store.getState(), i3 = t4?.auth_tokens ?? s4?.authTokens;
          return i3 && this.setUserAuthTokens(i3), e4.app?.plugins?.length && (0, rt().A)({ promise: () => n2.e(593).then((() => n2(88580))) }).then((({ schedulePluginLoads: e5 }) => {
            this.isDestroyed || e5(this.store, t4, (() => !this.isDestroyed));
          })).catch(D().l2), this.isReady || (this.executeReadyCallbacks(), this.isReady = true, this.setupUrlChangeListenerIfEnabled(), (0, se().t)() && this.window.parent.postMessage("messenger_session_ready", "*"), this.firePingMetrics(), this.openOnBoot(), this.openOnAutoOpen(), this.openOnBootAfterUserLoaded(), this.createLayoutChangeSubscriber()), e4;
        }
        firePingMetrics() {
          if (!(0, le().pU)()) {
            const e4 = this.store.getState(), t4 = (0, Gn().A)(e4), n3 = (0, O().Ar)();
            oi.Ay.buildAndAddHcMetric("createOrUpdateUser", { messengerIsVisible: (0, le().OV)(t4), isLauncherEnabled: t4, hasDisplayNoneSet: n3 });
            const { meta: s4 } = (0, Zn().c)(e4), i3 = (0, dt().KQ)()?.href, r2 = e4.customizationOverrides?.embedMessenger?.trim(), o2 = (0, ei.Ds)(e4), a3 = (0, hi.NI)(e4), c3 = Object.assign({}, s4, { device_type: (0, O().rr)() ? "mobile" : "desktop", configured_messenger_layout: a3 }, r2 ? { embed_messenger: r2 } : {}, i3 ? { page_url: i3 } : {}, o2 ? { fin_only: "true" } : {});
            oi.Ay.buildAndAddMetric(e4.user, "loaded", "messenger_widget", "messenger", "", c3), (0, le().i0)((0, ei.ld)(this.store.getState())), (0, le().ZE)(true);
          }
        }
        createLayoutChangeSubscriber() {
          this.addStoreSubscriber(g2(this.store, ei.ld, (() => {
            try {
              null !== (0, le().QB)() && ((0, le().ZE)(false), this.firePingMetrics());
            } catch (e4) {
              (0, D().l2)(e4);
            }
          })));
        }
        showArticle(e4, t4, n3, s4, i3 = true) {
          const { getState: r2 } = this.store, o2 = this.store.dispatch, a3 = !r2().app.isMessengerOpen;
          this.whenReady((async () => {
            let c3;
            a3 && o2((0, y().e$)(e4)), await new Promise(((e5) => {
              const t5 = () => {
                const n4 = r2();
                n4.app.isMessengerOpen || this.openMessenger(), n4.app.isMessengerOpen && n4.app.isMounted && !n4.home.isFetching ? e5() : setTimeout(t5, 100);
              };
              t5();
            }));
            await o2((0, Ii.n$)(e4, {}, false, false, n3, t4, a3, s4, "", true, ((e5) => {
              c3 = e5;
            }))) || !i3 || this.isDestroyed || (0, pt().xy)({ type: "content_load_failed", method: "showArticle", message: "Intercom Messenger failed to load article", data: { code: (0, Cs().gd)(c3), articleId: e4 } });
          }));
        }
        showNews(e4) {
          if (!e4) return void this.showSpace("news");
          const { dispatch: t4, getState: n3 } = this.store;
          this.whenReady((async () => {
            const { app: { isMessengerOpen: s4 }, router: { isInitialized: i3 } } = n3();
            i3 && t4((0, yn().VC)(`/news/details/${e4}`, s4 ? void 0 : { state: { skipPageTransition: true } })), s4 || t4(bi.Ay.openMessenger()), i3 || this.whenReady((() => {
              t4((0, yn().VC)(`/news/details/${e4}`));
            }));
          }));
        }
        showTicket(e4) {
          const { getState: t4 } = this.store, n3 = this.store.dispatch, s4 = n3((0, An().rs)(e4));
          this.whenReady((async () => {
            const { app: { isMessengerOpen: i3 } } = t4();
            i3 || n3(bi.Ay.openMessenger()), s4.then(((t5) => {
              const s5 = t5?.payload;
              s5?.id ? n3((0, yn().VC)(`/tickets/details/${s5.id}`, { state: { navigatingFrom: ht().wU } })) : e4 && !this.isDestroyed && (0, pt().xy)({ type: "content_load_failed", method: "showTicket", message: "Intercom Messenger failed to load ticket", data: { code: (0, Cs().gd)(t5?.payload), ticketId: e4 } });
            }));
          }));
        }
        showTicketForm(e4) {
          const { getState: t4 } = this.store, s4 = this.store.dispatch, i3 = s4((0, n2(21129).on)(ni.Ay));
          this.whenReady((async () => {
            const { app: { isMessengerOpen: n3 } } = t4();
            n3 || s4(bi.Ay.openMessenger()), i3.then(((t5) => {
              const n4 = t5?.find(((t6) => Number(t6.id) === Number(e4)));
              n4 && s4((0, yn().VC)((0, Ce().wo)(e4)));
            }));
          }));
        }
        showSpace(e4) {
          const t4 = this.store.dispatch, n3 = this.store.getState(), s4 = (0, ts().$B)(n3), i3 = s4.find(((t5) => t5.id === e4))?.path;
          i3 && this.whenReady((async () => {
            const { app: { isMessengerOpen: e5 }, article: { isLoaded: s5 } } = n3;
            e5 || t4(bi.Ay.openMessenger()), s5 && t4((0, Ii.nX)()), this.whenReady((() => {
              t4((0, yn().VC)(i3));
            }));
          }));
        }
        shouldSendTrackingCookies() {
          const e4 = this.store.getState().app;
          return !this.hasScrapedCookies && (e4.features.hubspotInstalled || e4.features.marketoEnrichmentInstalled);
        }
        createConversationChangeSubscriber() {
          this.addStoreSubscriber(this.handleConversationChange);
        }
        createMessengerChangeSubscriber() {
          this.addStoreSubscriber(g2(this.store, ((e4) => e4.app.isMessengerOpen), this.handleMessengerChange));
        }
        createVisibilityStateSubscriber() {
          this.addStoreSubscriber((function(e4, t4, n3, s4) {
            let i3 = t4(e4.getState()), r2 = true;
            return () => {
              const o2 = e4.getState(), a3 = t4(o2), c3 = n3(o2);
              if (i3 !== a3) {
                if (r2) return r2 = false, void (i3 = a3);
                s4({ from: i3, to: a3, hasSpotlightLauncher: c3 }), i3 = a3;
              }
            };
          })(this.store, cs().N, Qn().s, this.handleVisibilityStateChange));
        }
        createUnreadConversationCountChangeSubscriber() {
          this.addStoreSubscriber(g2(this.store, os().j, this.handleUnreadConversationCountChange));
        }
        createUserEmailSuppliedSubscriber() {
          this.addStoreSubscriber(g2(this.store, ((e4) => e4.session?.didUserSupplyEmail), this.handleUserEmailSupplied));
        }
        createEmbeddedComposerResizeSubscriber() {
          this.addStoreSubscriber(g2(this.store, ((e4) => e4.embeddedComposer?.expanded), this.handleEmbeddedComposerResize)), this.addStoreSubscriber(g2(this.store, ((e4) => e4.embeddedComposer?.restingHeight), this.handleEmbeddedComposerResize)), this.addStoreSubscriber(g2(this.store, ((e4) => e4.embeddedComposer?.fillsHostRegion), this.handleEmbeddedComposerResize));
        }
        createSidePanelChangeEndSubscriber() {
          this.addStoreSubscriber(g2(this.store, ((e4) => e4.sidePanel?.presentation), this.handleSidePanelChangeEnd));
        }
        addStoreSubscriber(e4) {
          this.storeSubscribers.push(this.store.subscribe(e4));
        }
        removeStoreSubscribers() {
          this.storeSubscribers.forEach(((e4) => !!e4 && e4()));
        }
        handleIntersectionBoot() {
          this.whenReady((() => {
            this.store.dispatch((0, l().z)());
          }));
        }
        setInstallationType(e4) {
          (0, n2(78653).b)(e4);
        }
        setInstallationVersion(e4) {
          (0, n2(31401).H)(e4);
        }
        setUserAuthTokens(e4) {
          const { session: t4 } = this.store.getState();
          t4?.authTokens !== e4 && this.store.dispatch((0, vi.Th)(e4)), t4?.appId && ni.Ay.setUserAuthTokens(t4, e4);
        }
        isDemoMode() {
          return !!this.getSettings()?.demo_mode;
        }
        validateSettings() {
          const e4 = this.getSettings();
          Object.prototype.hasOwnProperty.call(e4, "user_id") && void 0 === e4.user_id && (0, M().FS)("window.intercomSettings.user_id is set to undefined. This value should either be a string or not set at all.");
        }
      };
      n2.d(t3, ["A", 0, v2]);
    })), us = n2.cw((function(e3, t3) {
      n2.d(t3, { JU: () => _2, Qs: () => l2, UF: () => u2, Uz: () => h2, Vz: () => g2, rL: () => d2, rR: () => p2, rZ: () => m2 });
      const s3 = "#IntercomDefaultWidget", i2 = ["app_id", "user_id", "email", "user_hash", "session_duration", "nudge_display_duration", "custom_data", "user_data", "widget", "custom_launcher_selector", "hide_default_launcher", "embed_messenger", "container_selector", "messenger_embedded_composer", "alignment", "auto_open", "expand_messenger", "horizontal_padding", "vertical_padding", "cookie_domain", "background_color", "action_color", "api_base", "page_title", "installation_type", "installation_version", "z_index", "product_tours_z_index", "disabled", "disable_plugins", "handoff_with_javascript", "on_create_ticket_form", "auth_tokens", "hide_conversation_header", "hide_conversation_switcher", "conversation_list_placement", "hide_notifications", "hide_close_button", "hide_context_hub", "context_hub_mode", "hide_gradient", "theme_mode", "messenger_width", "messenger_height", "messenger_environment", "messenger_style_id", "suggestions", "do_not_shrink", "messenger_layout", "demo_mode", "link_color", "composer_stroke", "launcher_style", "launcher_text", "side_panel_behavior"];
      function r2(e4) {
        return !(0, ce().I)(e4);
      }
      function o2(e4) {
        return i2.indexOf(e4) < 0;
      }
      function a2(e4) {
        return Object.keys(e4).filter(o2).filter(r2).reduce(((t4, n3) => (void 0 !== e4[n3] && (t4[n3] = e4[n3]), t4)), {});
      }
      function c2(e4) {
        return Object.keys(e4).filter(r2).reduce(((t4, n3) => {
          const s4 = e4[n3];
          return (function(e5) {
            return null != e5;
          })(s4) && (t4[n3] = s4), t4;
        }), {});
      }
      function d2(e4) {
        return Object.assign((function(e5) {
          return e5.custom_data ? a2(e5.custom_data) : {};
        })(e4), a2(e4));
      }
      function u2(e4) {
        return (function(e5) {
          if (!e5.user_data) return;
          return c2({ appId: e5.app_id, email: e5.user_data.email, userId: e5.user_data.user_id, userHash: e5.user_data.user_hash, intercomUserJwt: e5.user_data.intercom_user_jwt, messengerStyleId: e5.messenger_style_id });
        })(e4) || (function(e5) {
          return c2({ appId: e5.app_id, email: e5.email, userId: e5.user_id, userHash: e5.user_hash, intercomUserJwt: e5.intercom_user_jwt, messengerStyleId: e5.messenger_style_id });
        })(e4);
      }
      function l2(e4) {
        return e4 && e4.widget && !(0, ce().I)(e4.widget.activator) && e4.widget.activator !== s3 ? e4.widget.activator : null;
      }
      function p2(e4) {
        return (0, ce().I)(e4.custom_launcher_selector) ? l2(e4) : e4.custom_launcher_selector;
      }
      function h2(e4) {
        return "boolean" == typeof e4.hide_default_launcher ? e4.hide_default_launcher ? "hide" : "show" : (function(e5) {
          return e5.widget && e5.widget.activator === s3 ? "show" : "not-present";
        })(e4);
      }
      function g2(e4) {
        return e4.container_selector ?? e4.embed_messenger;
      }
      function m2(e4) {
        return e4.session_duration || null;
      }
      const f2 = 1e3, v2 = 6e4;
      function y2(e4) {
        const t4 = e4.nudge_display_duration;
        if ("number" == typeof t4 && t4 > 0 && t4 !== 1 / 0) return Math.min(Math.max(t4, f2), v2);
      }
      function _2(e4) {
        const t4 = { alignment: e4.alignment, autoOpen: e4.auto_open, horizontalPadding: e4.horizontal_padding, verticalPadding: e4.vertical_padding, cookieDomain: e4.cookie_domain, embedMessenger: g2(e4), embeddedComposer: e4.messenger_embedded_composer, expandMessenger: e4.expand_messenger, color: e4.action_color, secondaryColor: e4.background_color, zIndex: e4.z_index, productToursZIndex: e4.product_tours_z_index, hideConversationHeader: e4.hide_conversation_header, hideConversationSwitcher: e4.hide_conversation_switcher, conversationListPlacement: e4.conversation_list_placement, hideNotifications: e4.hide_notifications, hideCloseButton: e4.hide_close_button, hideGradient: e4.hide_gradient, themeMode: e4.theme_mode, launcherText: e4.launcher_text, messengerLayout: e4.messenger_layout, messengerWidth: e4.messenger_width, messengerHeight: e4.messenger_height, cornerStyle: e4.corner_style, glowColor: e4.glow_color, composerStroke: e4.composer_stroke, showBookMeetingButton: e4.show_book_meeting_button, suggestions: e4.suggestions, doNotShrink: e4.do_not_shrink, linkColor: e4.link_color, nudgeDisplayDuration: y2(e4), launcherStyle: e4.launcher_style, sidePanelBehavior: e4.side_panel_behavior };
        return Object.fromEntries(Object.entries(t4).filter((([, e5]) => void 0 !== e5)));
      }
    })), ls = n2.cw((function(e3, t3) {
      Us(), Ls();
      n2.d(t3, ["y", 0, (e4) => {
        const t4 = Ls().A.createEnhancedStore(e4);
        return t4.subscribe((0, Us().A)(t4)), t4;
      }]);
    })), ps = () => n2(66274), hs = n2.cw((function(e3, t3) {
      const s3 = true === parent.__INTERCOM_REDUX_DEV_TOOLS__ && parent.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? parent.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({ trace: false, traceLimit: 25 }) : () => (e4) => e4;
      n2.d(t3, ["A", 0, s3]);
    })), gs = n2.cw((function(e3, t3) {
      we();
      const s3 = window.parent, i2 = (e4) => {
        if (s3 && s3.intercomSettings && s3.intercomSettings.app_id) {
          const t4 = s3.intercomSettings.app_id;
          -1 === e4.indexOf(t4) && (e4 = `${e4}-${t4}`);
          const n3 = s3.intercomSettings.help_center_id;
          n3 && (e4 = `${e4}-hc${n3}`);
        }
        return e4;
      }, r2 = (e4) => {
        try {
          const t4 = we().L.get(e4);
          return t4 ? JSON.parse(t4) : null;
        } catch (e5) {
          (0, oi.oS)("hydrate_read_error");
        }
      }, o2 = (e4, t4) => {
        try {
          we().L.set(e4, JSON.stringify(t4));
        } catch (e5) {
          (0, oi.oS)("hydrate_write_error");
        }
      };
      const a2 = (e4) => ({ type: ps().r2x, state: e4 }), c2 = (e4, t4 = "intercom-state") => (n3) => (...s4) => {
        const c3 = n3(...s4);
        if (t4 = i2(t4), !(0, O().G5)()) return c3;
        const d2 = r2(t4);
        if (d2) {
          const e5 = c3.getState();
          try {
            c3.dispatch(a2(d2));
          } catch (n4) {
            (0, oi.oS)("hydrate_error"), (function(e6) {
              try {
                we().L.remove(e6);
              } catch (e7) {
                (0, oi.oS)("hydrate_remove_error");
              }
            })(t4), c3.dispatch(a2(e5));
          }
        }
        return c3.subscribe((() => {
          const n4 = c3.getState(), { session: s5 } = n4;
          s5 && o2(t4, e4(n4));
        })), c3;
      };
      n2.d(t3, ["A", 0, c2, "u", 0, i2]);
    })), ms = n2.cw((function(e3, t3) {
      yn();
      n2.d(t3, ["F", 0, (e4) => (t4) => ((0, pi.ZY)(Object.assign({}, e4, { store: t4 })), (e5) => (n3) => {
        const s3 = e5(n3), i2 = n3;
        if ((function() {
          const e6 = "undefined" != typeof window && "_DATADOG_SYNTHETICS_BROWSER" in window, t5 = "undefined" != typeof window && void 0 !== window.location && ("app.intercom.test" === window.location.hostname || "intercom-js.test" === window.location.hostname || -1 !== window.location.search.indexOf("local_client=true"));
          return e6 || t5;
        })()) return s3;
        if (i2.type !== ps().J4C && i2.type !== ps().Rwq && i2.type !== ps().nQ0 && i2.type !== yn().Uc.type) return s3;
        const r2 = t4.getState();
        if (i2.type === ps().nQ0) return (0, pi.Vl)(), s3;
        if (!(r2.app.features?.nexusAbly || false)) return s3;
        if (i2.type === yn().Uc.type) {
          if (!(0, hi.e)(r2).deferAblyConnection) return s3;
          const e6 = (0, cs().N)(r2);
          return e6 === $s().cy.shrinked ? ((0, pi.Vl)(), s3) : (r2.app.isMessengerOpen && e6 === $s().cy.visible && (0, pi.Ch)(), s3);
        }
        if (i2.type === ps().J4C) return (0, hi.e)(r2).deferAblyConnection || (0, pi.Ch)(), s3;
        if (((e6) => e6.type === ps().Rwq)(i2)) {
          if (!r2.app.isMessengerOpen) return s3;
          (0, hi.e)(r2).deferAblyConnection ? (0, cs().N)(r2) === $s().cy.visible && (0, pi.Ch)() : (0, pi.Ch)();
        }
        return s3;
      })]);
    })), fs = n2.cw((function(e3, t3) {
      T(), es(), we(), Ft();
      const s3 = "played-notifications", i2 = (e4) => Boolean(e4.session?.newSession), r2 = (e4, t4, n3) => {
        if (!t4) return false;
        const s4 = ((e5) => !!e5 && (0, ke().xH)(e5.partType))(t4) || ((e5, t5) => !!(e5 && e5.author && e5.author.isBot) && a2.has(t5))(t4, e4) || ((e5, t5) => !!(e5 && e5.author && e5.author.isBot) && c2.has(t5))(t4, e4) || ((e5, t5) => true === e5?.isFinVoicePart || (0, Ft().Np)(t5))(t4, n3);
        return !!s4 && (d2(e4, t4.id), true);
      };
      let o2 = (() => {
        const e4 = we().s.get(s3);
        if (!e4) return {};
        try {
          const t4 = JSON.parse(e4);
          if (t4 && "object" == typeof t4 && !Array.isArray(t4)) return t4;
        } catch (e5) {
        }
        return {};
      })();
      const a2 = /* @__PURE__ */ new Set(), c2 = /* @__PURE__ */ new Set(), d2 = (e4, t4) => {
        o2[String(e4)] = t4, we().s.set(s3, JSON.stringify(o2));
      }, u2 = (e4, t4) => {
        if (!e4.parts || 0 === e4.parts.length) return false;
        const n3 = (0, ke().HV)(e4.parts);
        return !!n3 && (!((e5, t5) => {
          const n4 = o2[String(e5)];
          return n4 === t5 || -1 === n4;
        })(e4.id, n3.id) || ((e5, t5) => {
          const { notificationStatus: n4 } = e5;
          return n4 === x().M && t5;
        })(e4, t4));
      }, l2 = (e4, t4, n3, s4 = false) => {
        let i3 = false;
        e4.forEach(((e5) => {
          const n4 = e5.parts ? (0, ke().HV)(e5.parts) : null;
          u2(e5, t4) && (i3 = true), n4 && d2(e5.id, n4.id);
        })), i3 && !s4 && T().A.playNotification(n3);
      }, p2 = (e4, t4) => {
        switch (e4) {
          case ps().U2d:
          case ps().Itl:
            return "failed.mp3";
          case ps().PzS:
          case ps().XWo:
            return "submit.mp3";
          case ps().alM:
            return "operator.mp3";
          default:
            return t4 && t4.author && t4.author.isBot ? "operator.mp3" : "notification.mp3";
        }
      }, h2 = (e4) => (t4) => (n3) => {
        const s4 = t4(n3), o3 = n3, u3 = e4.getState();
        if (!u3.app.isAudioEnabled) return s4;
        if ((0, hi.Ad)(u3).muteSound) return s4;
        switch (o3.type) {
          case ps().PzS:
          case ps().XWo:
          case ps().U2d:
          case ps().Itl:
            T().A.playFile(p2(o3.type));
            break;
          case ps().vzP: {
            const { conversationId: e5 } = o3, t5 = u3.conversations.byId[String(e5)];
            a2.delete(e5), t5 && l2([t5], i2(u3), p2(o3.type));
            break;
          }
          case ps().fEC: {
            const { conversation: e5, skipNotification: t5 } = o3;
            if (e5.read) return s4;
            const n4 = (0, ke().HV)(e5.parts || []);
            if (true === t5 && n4) return d2(e5.id, n4.id), s4;
            if (r2(e5.id, n4 || void 0, u3)) return s4;
            l2([e5], i2(u3), p2(o3.type, n4 || void 0));
            break;
          }
          case ps().T$5: {
            const { conversationId: e5, isBot: t5, hasAI: n4 } = o3;
            t5 && n4 && c2.add(e5);
            break;
          }
          case ps().mGX: {
            const e5 = (0, es().A)(u3);
            l2(e5, i2(u3), p2(o3.type), (0, Ft().Np)(u3));
            break;
          }
          case ps().AdL: {
            const { conversationId: e5, part: t5 } = o3, n4 = u3.conversations.byId[String(e5)];
            if (!n4 || !t5.author || t5.author.isSelf) return;
            if (r2(e5, t5, u3)) return;
            l2([n4], i2(u3), p2(o3.type, t5));
            break;
          }
          case ps().alM: {
            const { conversationId: e5, part: t5 } = o3;
            0 === t5.tokenSequenceIndex && t5.author && t5.author.isBot && c2.has(e5) && (a2.add(e5), c2.delete(e5), (0, Ft().Np)(u3) || T().A.playNotification(p2(o3.type, t5)));
            break;
          }
          case ps().Rwq: {
            const { unreadDismissedConversationIds: e5 } = o3.user;
            e5 && e5.forEach(((e6) => {
              d2(e6, -1);
            }));
            break;
          }
        }
        return s4;
      };
      n2.d(t3, ["Ay", 0, h2]);
    })), vs = n2.cw((function(e3, t3) {
      Ze();
      let s3 = 0;
      const i2 = (e4) => {
        let t4, n3 = false;
        const i3 = e4, r2 = ++s3, o2 = (e5, s4) => {
          if (n3) return;
          t4 || (t4 = new (Ze()).A(i3), t4.start());
          const r3 = t4.updateClientMatches(e5, s4);
          return (0, tt().r)(t4.clientMatches.some(((e6) => "inbound_trigger" === e6.getObjectType() || "inbound_custom_bot" === e6.getObjectType()))), r3;
        };
        return (e5) => (i4) => {
          const a2 = e5(i4), c2 = i4;
          switch (c2.type) {
            case ps().P2I:
              r2 === s3 && (n3 = false);
              break;
            case ps().Rwq:
              c2?.user?.clientsideRulesetConditions && o2(c2.user.clientsideRulesetConditions, Ye().N.WEB_PING);
              break;
            case ci.WF.fulfilled.toString(): {
              const e6 = c2?.payload;
              e6?.clientsideRulesetConditions && o2(e6.clientsideRulesetConditions, Ye().N.WEB_MESSENGER_OPEN);
              break;
            }
            case ps().zCq:
              return o2(c2.clientsideRulesetConditions, Ye().N.WEB_MESSENGER_OPEN);
            case ps().cs2:
              if (c2?.response?.clientsideRulesetConditions) {
                const { clientsideRulesetConditions: e6 } = c2.response;
                e6 && e6.length > 0 && o2(e6, Ye().N.EVENT_TRIGGER);
              }
              break;
            case ps().qjS:
              if (n3) break;
              n3 = true, t4 && (t4.stop(), t4 = void 0), (0, tt().r)(false);
          }
          return a2;
        };
      };
      n2.d(t3, ["A", 0, i2]);
    })), ys = n2.cw((function(e3, t3) {
      is();
      const s3 = (e4) => (t4) => (n3) => {
        const s4 = t4(n3);
        if (!(0, Zs().ve)(n3) || n3.type !== ps().J4C) return s4;
        const i2 = e4.getState(), r2 = (0, is().Vy)(i2);
        if (!r2) return s4;
        const o2 = i2.conversations?.byId[r2], a2 = o2?.isFetching;
        return a2 || e4.dispatch((0, li.QL)(ni.Ay, r2, { isUpdating: true, requestOrigin: "Messenger open on conversation route" })), s4;
      };
      n2.d(t3, ["A", 0, s3]);
    })), _s = n2.cw((function(e3, t3) {
      n2.d(t3, { A: () => p2 }), Te(), M();
      const s3 = "/";
      var i2 = (function(e4) {
        return e4[e4.ONE_WEEK = 6048e5] = "ONE_WEEK", e4[e4.NINE_MONTHS = 2333e7] = "NINE_MONTHS", e4;
      })(i2 || {});
      const r2 = i2.NINE_MONTHS, o2 = i2.ONE_WEEK, a2 = i2.ONE_WEEK, c2 = "lax", d2 = (e4) => e4.type === ps().Rwq, u2 = (e4) => e4.type === ps().qjS, l2 = (e4) => e4.type === ps().oP9;
      function p2(e4) {
        let t4, n3;
        const i3 = ({ user: e5, cookie: s4, appId: i4, domain: c3, anonymousId: d3, anonymousSession: u3, anonymousSessionDuration: l3, crossSiteCookies: p3, cookieSecureFlag: f3, sessionExpiry: v2 }) => {
          if (h2(t4, d3)) {
            const n4 = m2(l3, (0, nt().PC)(e5) ? o2 : r2);
            g2(s4, (0, W().KK)(i4), d3, n4, c3, p3, f3), t4 = d3;
          }
          if (h2(n3, u3)) {
            const e6 = m2(l3, a2), t5 = v2;
            g2(s4, (0, W().LA)(i4), u3, e6, c3, p3, f3, t5), n3 = u3;
          }
          const y2 = s4.read((0, W().r4)(i4)) || qs().A.generateUUID();
          g2(s4, (0, W().r4)(i4), y2, r2, c3, p3, f3);
        };
        return (t5) => (n4) => (r3) => {
          const o3 = r3, a3 = t5.getState();
          if (d2(o3)) {
            if (!a3.session) return;
            const { appId: t6 } = a3.session, { anonymousSessionDuration: n5 } = a3.user, { anonymousId: s4, anonymousSession: r4, sessionExpiry: c3 } = o3.user, { originCookieDomain: d3 } = o3.user.app, { crossSiteCookies: u3, cookieSecureFlag: l3 } = o3.user.app.features, p3 = f2({ domainSetting: a3.app.cookieDomain, originCookieDomain: d3, meta: { action: o3.type, role: o3.user && o3.user.role } });
            i3({ user: o3.user, cookie: e4, appId: t6, domain: p3, anonymousId: s4, anonymousSession: r4, anonymousSessionDuration: n5, crossSiteCookies: u3 ?? false, cookieSecureFlag: l3 ?? false, sessionExpiry: c3 });
          } else if (u2(o3)) {
            const { session: t6 } = a3, { originCookieDomain: n5 } = a3.app, i4 = f2({ domainSetting: a3.app.cookieDomain, originCookieDomain: n5, meta: { action: o3.type, role: a3.user && a3.user.role } });
            if (t6 && o3.clearCookies) {
              const { appId: n6 } = t6;
              e4.clear((0, W().LA)(n6), { domain: i4, path: s3 }), e4.clear((0, W().KK)(n6), { domain: i4, path: s3 }), e4.clear((0, W().nu)(), { domain: i4, path: s3 });
            }
          } else if (l2(o3)) {
            if (!a3.session) return n4(r3);
            const { appId: t6 } = a3.session, { crossSiteCookies: s4, cookieSecureFlag: c3 } = a3.app.features, d3 = f2({ domainSetting: a3.app.cookieDomain, originCookieDomain: a3.app.originCookieDomain, meta: { action: o3.type } });
            i3({ user: a3.user, cookie: e4, appId: t6, domain: d3, anonymousSession: o3.anonymousSession, anonymousSessionDuration: null, crossSiteCookies: s4 ?? false, cookieSecureFlag: c3 ?? false, sessionExpiry: o3.sessionExpiry });
          }
          return n4(r3);
        };
      }
      function h2(e4, t4) {
        return void 0 !== t4 && t4 !== e4;
      }
      function g2(e4, t4, i3, r3, o3, a3, d3, u3) {
        e4.write(t4, i3, { domain: o3, path: s3, expires: u3 ? new Date(1e3 * u3) : new Date(n2(33048).Ay.now() + r3), sameSite: a3 ? "none" : c2, secure: a3 || d3 });
      }
      function m2(e4, t4) {
        return null != e4 ? e4 : t4;
      }
      function f2({ domainSetting: e4, originCookieDomain: t4, meta: n3 = {} }) {
        if ("none" !== e4) {
          if (void 0 !== e4 && (0, M().FS)("Intercom Messenger error: cookie_domain attribute supports only `none` option"), t4) return `.${t4}`;
          {
            const e5 = (0, Te().Um)(), t5 = (e5 || "").split(":")[0];
            return (0, oi.sq)("missingOriginDomain", Object.assign({}, n3, { host: t5, rawHost: e5 })), "localhost" === t5 ? "" : t5;
          }
        }
      }
    })), bs = n2.cw((function(e3, t3) {
      Bs();
      const s3 = () => (e4) => (t4) => {
        const n3 = t4;
        return n3.type !== ps().EmX && n3.type !== ps().vxn || Bs().f.setInteractionMode("unknown"), e4(t4);
      };
      n2.d(t3, ["A", 0, s3]);
    })), Ss = n2.cw((function(e3, t3) {
      n2.d(t3, { Rx: () => d2, oT: () => c2, wT: () => a2 }), M(), Is(), is();
      const s3 = (e4) => "function" == typeof e4;
      function i2(e4) {
        const t4 = {};
        return Object.keys(e4).forEach((function(n3) {
          if (!e4[n3]) return;
          const s4 = n3.toLowerCase().replace(/ /g, "_");
          t4[s4] = e4[n3];
        })), t4;
      }
      const r2 = (e4, t4) => ({ name: n3, metadata: s4 = {}, conversationId: r3, nonInteraction: o3 = false } = {}) => {
        try {
          e4("event", n3, Object.assign({ eventCategory: "Intercom Messenger", eventLabel: (0, Is()._m)(s4) }, i2(s4), r3 ? { conversation_id: r3 } : {}, o3 ? { nonInteraction: o3 } : {}, t4 ? { send_to: t4 } : {}));
        } catch (e5) {
          (0, M().FS)("Intercom - Something went wrong sending the Google Analytics event via gtag", e5);
        }
      }, o2 = (e4, t4) => ({ name: n3, metadata: s4 = {}, conversationId: r3, nonInteraction: o3 = false } = {}) => {
        try {
          e4.push(Object.assign({ event: n3, eventCategory: "Intercom Messenger", eventLabel: (0, Is()._m)(s4) }, i2(s4), r3 ? { conversation_id: r3 } : {}, o3 ? { nonInteraction: o3 } : {}, t4 ? { send_to: t4 } : {}));
        } catch (e5) {
          (0, M().FS)("Intercom - Something went wrong pushing the Google Analytics event to GTM", e5);
        }
      };
      function a2() {
        const e4 = window?.parent, t4 = e4 && "gtag" in e4 ? e4.gtag : void 0;
        return s3(t4) ? t4 : void 0;
      }
      function c2() {
        const e4 = window?.parent, t4 = e4 && "dataLayer" in e4 ? e4.dataLayer : void 0;
        return Array.isArray(t4) ? t4 : void 0;
      }
      function d2(e4, t4, n3, s4, i3) {
        const a3 = n3 ? r2(n3, s4) : i3 && o2(i3, s4);
        if (!a3) return;
        const c3 = (0, is().oP)(t4), d3 = (0, Is().Ox)(e4, t4.conversations, c3);
        d3 && a3(d3);
      }
    })), ws = n2.cw((function(e3, t3) {
      Is(), Ss(), As(), M();
      const s3 = (e4) => (t4) => (n3) => {
        const s4 = e4.getState(), i2 = t4(n3);
        if (!((e5) => {
          if ("object" != typeof e5 || null === e5 || !("type" in e5)) return false;
          if ("string" != typeof e5.type || -1 === Is().A3.indexOf(e5.type)) return false;
          const t5 = "conversationId" in e5 ? e5.conversationId : void 0, n4 = "partId" in e5 ? e5.partId : void 0;
          switch (e5.type) {
            case ps().HMu:
            case ps().TmQ:
              return "string" == typeof t5;
            case ps().R3U:
              return "string" == typeof t5 && (void 0 === n4 || "string" == typeof n4);
            case ps().ZBz:
              return "card" in e5 && "object" == typeof e5.card && null !== e5.card;
            case ps()._dM:
            case ps().eVG:
              return void 0 === t5 || "string" == typeof t5;
            default:
              return true;
          }
        })(n3) || !s4.app.features.googleAnalytics) return i2;
        const r2 = s4.app.customGoogleAnalyticsTrackerId;
        let o2, a2, c2;
        return !(0, Is().y0)(r2) && r2 || (o2 = (0, As().r)(r2), o2 && (0, As().t)(n3, s4, o2)), !(0, Is().gb)(r2) && r2 || !s4.app.features.googleAnalytics4Integration || (a2 = (0, Ss().wT)(), c2 = (0, Ss().oT)(), (a2 || c2) && (0, Ss().Rx)(n3, s4, a2, r2, c2)), o2 || a2 || c2 || (0, M().FS)("Intercom - Google Analytics is not installed or configured, have you forgotten to include it?"), i2;
      };
      n2.dn(s3), n2.d(t3, ["A", 0, s3]);
    })), Is = n2.cw((function(e3, t3) {
      n2.d(t3, { Ox: () => o2, gb: () => l2, y0: () => u2 }), ve();
      const s3 = /^(UA|YT|MO)-\d+-\d+$/i, i2 = /^G-[0-9A-Z]{10}$/, r2 = [ps().J4C, ps().nQ0, ps().DzL, ps().HMu, ps()._bS, ps().ZBz, ps().R3U, ps().TmQ, ps().XiA, ps()._dM, ps().eVG];
      function o2(e4, t4, n3) {
        switch (e4.type) {
          case ps().J4C:
            return { name: "Opened Messenger" };
          case ps().nQ0:
            return { name: "Closed Messenger" };
          case ps().DzL:
            return { name: "Started New Conversation" };
          case ps().HMu: {
            const n4 = t4.byId[e4.conversationId], { customBotId: s4, messageId: i3 } = a2(n4), r3 = Object.assign({}, s4 ? { "Custom Bot ID": s4 || i3 } : { "Message ID": i3 });
            return { name: "Sent a Reply", metadata: i3 || s4 ? r3 : void 0, conversationId: e4.conversationId };
          }
          case ps().XiA:
          case ps()._bS:
            return { name: "Provided Email Address" };
          case ps().ZBz:
            return { name: e4.card.completed ? "Completed App Flow" : "Interacted with App", metadata: { "App Name": e4.card.app_package_name, Location: d2(n3) } };
          case ps().R3U: {
            const n4 = t4.byId[e4.conversationId], { customBotId: s4, messageId: i3 } = c2(n4, e4.partId);
            return i3 ? { name: "Triggered Message", metadata: Object.assign({}, s4 ? { "Custom Bot ID": s4 || i3 } : { "Message ID": i3 }), conversationId: e4.conversationId, nonInteraction: true } : void 0;
          }
          case ps().TmQ: {
            if (t4.byId[e4.conversationId].read) return;
            const n4 = t4.byId[e4.conversationId], { customBotId: s4, messageId: i3 } = a2(n4);
            return { name: "Viewed Message", metadata: Object.assign({}, s4 ? { "Custom Bot ID": s4 || i3 } : { "Message ID": i3 }), conversationId: e4.conversationId, nonInteraction: true };
          }
          case ps()._dM:
            return { name: "Calendar Displayed", conversationId: e4.conversationId };
          case ps().eVG:
            return { name: "Booking Made", conversationId: e4.conversationId };
        }
      }
      const a2 = (e4) => {
        const { parts: t4 } = e4, n3 = t4[0], s4 = n3 && n3.rulesetId;
        return { customBotId: e4.analyticsMetadata?.customBotId, messageId: s4 };
      }, c2 = (e4, t4) => {
        const n3 = t4 && -1 !== t4.indexOf("message-"), { customBotId: s4, messageId: i3 } = a2(e4), r3 = { messageId: i3 };
        return Object.assign({ customBotId: s4 }, n3 ? r3 : {});
      }, d2 = (e4) => (0, ve().sB)(e4) ? "Conversation" : "Home";
      function u2(e4) {
        return e4 && e4.match(s3);
      }
      function l2(e4) {
        return e4 && e4.match(i2);
      }
      n2.d(t3, ["A3", 0, r2, "_m", 0, (e4) => Object.entries(e4).reduce(((e5, [t4, n3]) => {
        if (n3) return e5 ? e5 + `, ${t4}: ${n3}` : `${t4}: '${n3}'`;
      }), null)]);
    })), As = n2.cw((function(e3, t3) {
      n2.d(t3, { t: () => o2 }), M(), Is(), is();
      const s3 = () => {
        const e4 = window?.parent, t4 = e4 && "ga" in e4 ? e4.ga : void 0;
        return "function" == typeof (n3 = t4) && "getAll" in n3 && "function" == typeof n3.getAll && "loaded" in n3 && Boolean(n3.loaded) ? t4 : void 0;
        var n3;
      }, i2 = (e4, t4) => e4.find((function(e5) {
        const n3 = e5.b?.data?.values;
        return n3 ? n3[":trackingId"] === t4 : "function" == typeof e5.get ? t4 === e5.get("trackingId") : void 0;
      })), r2 = (e4) => ({ name: t4, metadata: n3 = {}, nonInteraction: s4 = false } = {}) => {
        try {
          e4.send("event", Object.assign({ eventCategory: "Intercom Messenger", eventAction: t4, eventLabel: (0, Is()._m)(n3) }, s4 ? { nonInteraction: s4 } : {}));
        } catch (e5) {
          (0, M().FS)("Intercom - Something went wrong sending the Google Analytics event", e5);
        }
      };
      function o2(e4, t4, n3) {
        const s4 = r2(n3), i3 = (0, is().oP)(t4), o3 = (0, Is().Ox)(e4, t4.conversations, i3);
        o3 && s4(o3);
      }
      n2.d(t3, ["r", 0, (e4) => {
        const t4 = s3();
        if (!t4) return;
        const n3 = t4.getAll();
        if (Array.isArray(n3) && n3.length) {
          if (e4) {
            const s4 = i2(n3, e4);
            return s4 || (t4("create", e4, "auto", "intercomMessenger"), i2(t4.getAll(), e4));
          }
          return n3[0];
        }
      }]);
    })), Cs = () => n2(45344), Es = n2.cw((function(e3, t3) {
      Gn(), ts(), yn(), Kt(), Ws(), Vn();
      const s3 = ii()()("intercom.middleware.messenger-form-change"), i2 = (e4) => (0, Vn().mB)(e4) ? "fin_only" : "classic", r2 = [ps().Rwq, Kt().tz.type], o2 = (e4) => (t4) => (n3) => {
        const o3 = e4.getState(), a2 = i2(o3), c2 = t4(n3);
        if ((0, Zs().ve)(n3) && ((e5) => -1 !== r2.indexOf(e5.type))(n3)) {
          const t5 = e4.getState(), r3 = i2(t5);
          if (a2 === r3) return c2;
          if ("fin_only" === r3 && (0, Gn().Y)(t5)) {
            s3(`Auto-opening messenger: formChanged=${r3}, isSpotlightShellVisible=${(0, Gn().Y)(t5)}, actionType=${n3.type}`);
            const i3 = (0, ts().BU)(t5), a3 = o3.app.isMessengerOpen ? $s().cy.visible : $s().cy.shrinked, c3 = new URL(i3, "http://placeholder");
            c3.searchParams.set("visibility", a3), e4.dispatch((0, yn().HC)(`${c3.pathname}?${c3.searchParams.toString()}`)), e4.dispatch((0, bi.qy)());
          }
        }
        return c2;
      };
      n2.d(t3, ["A", 0, o2]);
    })), Ts = n2.cw((function(e3, t3) {
      le(), is(), Qn();
      const s3 = [], i2 = [];
      const r2 = ({ getState: e4 }) => (t4) => (n3) => {
        const r3 = n3;
        return (function(e5, t5) {
          const n4 = e5(), { user: s4, article: i3 } = n4, r4 = (0, is().Vy)(n4), o2 = "spotlight" === (0, Qn().Y)(n4) ? "true" : "false";
          switch (t5.type) {
            case ps().rEX:
              return [(0, oi.fm)(s4, "received", "message", "messenger", "from_launcher_discovery_mode")];
            case ps().HMu:
              const e6 = { conversation_id: t5.conversationId, comment_id: t5.part.id, is_attachment: (0, le().s5)(t5.part.body), is_annotated: t5.isAnnotatedImage || false, within_office_hours: (0, le().h6)(t5.officeHoursResponse), teammate_status: (0, le().Xz)(t5.lastParticipatingAdmin), time_since_last_active_in_minutes: (0, le().UW)(t5.lastParticipatingAdmin), from_messenger_suggested_content: t5.fromMessengerSuggestedContent, fin_only: o2 };
              return [(0, oi.fm)(s4, "sent", "reply", "messenger", "in_conversation", e6)];
            case ps().DzL:
              const n5 = -1 !== ["custom_bot", "resolution_bot_auto_suggest"].indexOf(t5.conversationTriggerType ?? ""), a2 = "resolution_bot_auto_suggest" === t5.conversationTriggerType, c2 = { conversation_id: t5.conversation.id, is_attachment: (0, le().s5)(t5.conversation.parts[0]?.body), is_annotated: t5.isAnnotatedImage || false, within_office_hours: (0, le().h6)(t5.officeHoursResponse), from_suggestion: n5, from_messenger_suggested_content: a2, trigger_type: t5.conversationTriggerType, fin_only: o2, via: t5.via };
              return [(0, oi.fm)(s4, "sent", "message", "messenger", "in_new_conversation", c2)];
            case ps().PWC:
              return [(0, oi.fm)(s4, "sent", "reply", "messenger", "in_conversation", { type: "automated_lead_qualification", conversation_id: t5.conversationId, part_id: t5.partId, attribute_identifier: t5.identifier, reply: t5.value, attribute_type: t5.identifierType, form_type: t5.formType, attribute_is_custom_data: t5.isCustomData })];
            case ps().T4k:
              return [(0, oi.fm)(s4, "sent", "reaction", t5.isFromConversation ? "messenger" : "in_app", t5.isFromConversation ? "in_conversation" : "from_full", { conversation_id: t5.conversationId })];
            case ps().ScQ:
              if (t5.fromHomeScreenSuggestions) return [];
              const d2 = Object.assign({ owner: "educate", article_id: t5.articleId, conversation_id: t5.conversationId }, t5.metricMetadata || {}, !t5.fromBrowseMode && { article_channel: "messenger", article_source: "conversation" });
              return [t5.fromBrowseMode && (0, oi.fm)(s4, "clicked", ht().rk, ht().qY, "messenger", d2), !!t5.metricMetadata && !t5.fromBrowseMode && (0, oi.ql)(s4, "viewed", "article", "in_app", "from_conversation", d2)].filter(Boolean);
            case ps()._aJ:
              const { activeArticle: u2 } = i3, l2 = u2 && u2.reactionsReply && u2.reactionsReply.reactionSet[t5.reactionIndex] && u2.reactionsReply.reactionSet[t5.reactionIndex].emoji;
              return [(0, oi.ql)(s4, "sent", "reaction", "in_app", "on_article", { owner: "educate", reaction: l2, article_id: t5.articleId, conversation_id: r4 })];
            default:
              return [];
          }
        })(e4, r3).forEach(((e5) => (0, oi.nn)(e5))), r3.type === ps().qjS && (s3.splice(0), i2.splice(0)), t4(n3);
      };
      n2.d(t3, ["A", 0, r2]);
    })), ks = n2.cw((function(e3, t3) {
      ts(), is();
      const s3 = (e4) => (t4) => (n3) => {
        const s4 = t4(n3);
        if (!(0, Zs().ve)(n3)) return s4;
        if ((0, Si.mn)(e4.getState())) return s4;
        if (n3.type === ps().J4C) {
          const t5 = e4.getState();
          t5.app.isBooted && (0, ts().Ae)(t5) && ((0, oi.oS)("messenger_open_safety_net_dispatch", { trigger: "OPEN_MESSENGER" }), e4.dispatch((0, ci.WF)()));
        }
        if (n3.type === ps().Rwq) {
          const t5 = e4.getState(), n4 = (0, is().oP)(t5), s5 = !n4 || "/loading" === n4, i2 = t5.app.openRequestInFlightSince, r2 = !!i2 && Date.now() - i2 <= 3e4, o2 = t5.app.isMessengerOpen && t5.app.openContentLoadingFailed && !r2;
          (t5.app.isMessengerOpen && s5 && (0, ts().Ae)(t5) || o2) && ((0, oi.oS)("messenger_open_safety_net_dispatch", { trigger: "CREATE_OR_UPDATE_USER_SUCCESS" }), e4.dispatch((0, ci.WF)()));
        }
        return s4;
      };
      n2.d(t3, ["A", 0, s3]);
    })), Os = n2.cw((function(e3, t3) {
      let s3, i2, r2;
      vt(), Ie(), st();
      function o2(e4, t4, n3) {
        e4.sendEvent(t4, n3), st().NI.report((() => ({ source: "nexus", direction: "send", name: t4, data: n3 })));
      }
      const a2 = ({ updateRealtimeClient: e4, shutdownRealtimeClient: t4, getConversation: n3, userContentSeenByAdmin: a3, adminIsTyping: c2, conversationReadElsewhere: d2, retryRealtimeClient: u2, performHealthCheck: l2 }) => (p2) => (h2) => (g2) => {
        const m2 = h2(g2), f2 = g2;
        switch (f2.type) {
          case ps().Rwq: {
            const t5 = f2.user.app.realtimeConfig, o3 = f2.user.id, u3 = o3 !== r2;
            u3 && (0, Ie().L)(), s3 = e4(s3, i2, t5, p2, n3, a3, c2, d2, u3, f2.user.role), i2 = t5, r2 = o3;
            break;
          }
          case ps().qjS:
            (0, Ie().L)(), t4(s3), s3 = void 0, i2 = void 0, r2 = void 0;
            break;
          case ps().og8:
            u2(s3, p2);
        }
        if (!s3) return m2;
        switch (f2.type) {
          case ps().TmQ:
            o2(s3, vt().dt, { conversationId: f2.conversationId });
            break;
          case ps().Nfb:
            s3.throttleSendEvent(vt().Gv, { conversationId: f2.conversationId });
            break;
          case ps().ZBz:
            o2(s3, vt().bZ, { cardUri: f2.card.uri });
            break;
          case ps().Rkx:
            l2(s3);
        }
        return m2;
      };
      n2.d(t3, ["A", 0, a2]);
    })), Rs = n2.cw((function(e3, t3) {
      at(), Se(), _e(), Bn(), Ws();
      const s3 = ii()()("intercom.standalone.middleware.salesforce-messaging");
      let i2;
      const r2 = ({ appId: e4, hostname: t4, organizationId: n3, userVerificationEnabled: s4, environmentId: r3, store: o3, dispatch: a3, inAppMessagingConfig: c2 }) => (i2 = new (at()).A({ appId: e4, hostname: t4, organizationId: n3, userVerificationEnabled: s4, environmentId: r3, store: o3, dispatch: a3, inAppMessagingConfig: c2 }), i2), o2 = (e4, t4) => {
        if (i2) return i2.store = e4, i2;
        const n3 = e4.getState().session?.appId;
        if (!n3) return;
        const s4 = (0, Z().u)(), o3 = (0, Se().Sm)(n3, s4);
        if (!o3) return;
        let a3;
        try {
          a3 = JSON.parse(o3), e4 && (a3.store = e4);
        } catch (e5) {
          return;
        }
        return (0, _e().P)(a3.hostname) ? r2(Object.assign({ userVerificationEnabled: false }, a3, { dispatch: t4, store: e4 })) : void 0;
      };
      const a2 = (e4) => (t4) => async (i3) => {
        const a3 = t4(i3), c2 = i3, d2 = e4, { dispatch: u2 } = d2;
        switch (c2.type) {
          case ps().LvP: {
            const e5 = c2, { conversationId: t5, hostname: n3, organizationId: s4, userVerificationEnabled: i4 } = e5;
            let a4 = o2(d2, u2);
            if (!a4) {
              const e6 = d2.getState().session?.appId;
              if (!e6) throw new Error("App id not present in Session");
              a4 = r2({ hostname: n3, organizationId: s4, appId: e6, userVerificationEnabled: i4, dispatch: u2, store: d2 });
            }
            a4.handoverToSalesforce(Number(t5));
            break;
          }
          case ps().Rwq: {
            const e5 = o2(d2, u2);
            if (!e5) break;
            e5.getOrUpdateToken();
            break;
          }
          case ps().uvI:
          case ps().fEC:
          case ps().mGX: {
            const { conversations: e5, conversation: t5 } = c2, i4 = (e5?.conversations || [t5]).filter(((e6) => {
              const t6 = "state_closed" === e6?.state || e6?.preventEndUserReplies;
              return e6?.escalatedToSalesforce && !t6;
            }));
            if (0 === i4.length) break;
            let a4 = o2(d2, u2);
            if (!a4) {
              if (s3("unable to get client using storage, fetching config"), a4 = await (async (e6, t6) => {
                const n3 = e6.getState();
                if (!n3.session) return;
                const s4 = await (0, _e().y)(e6);
                if (!s4?.ok) return;
                const { hostname: i5, organizationId: o3, userVerificationEnabled: a5, environmentIdentifier: c3 } = s4.body, d3 = (0, Z().u)() || c3;
                return r2({ appId: n3.session.appId, hostname: i5, organizationId: o3, userVerificationEnabled: a5, environmentId: d3, dispatch: t6, store: e6 });
              })(d2, u2), !a4) {
                s3("failed to get client using config");
                break;
              }
              await a4.getOrUpdateToken();
            }
            i4.forEach(((e6) => {
              if (e6) if (e6.salesforce_external_reference) s3("performing health check for conversation %s", e6.id), a4.performHealthCheck(Number(e6.id));
              else {
                const t6 = (0, Se().bx)(d2.getState().user);
                s3("handing over conversation %s", e6.id, t6), u2((0, n2(5857).w)(t6, a4.hostname, e6.id, a4.organizationId, a4.userVerificationEnabled));
              }
            }));
            break;
          }
          case ps().HMu: {
            const { part: e5 } = c2, { body: t5, id: n3 } = e5, s4 = Number(c2.conversationId), i4 = o2(d2, u2);
            if (!i4) break;
            const r3 = d2.getState(), a4 = (0, Bn().VN)(r3, c2.conversationId);
            if (!a4?.escalatedToSalesforce) break;
            for (let e6 = 0; e6 < (t5 || []).length; e6++) {
              const r4 = t5[e6], o3 = `${n3}_${e6}`;
              switch (r4.type) {
                case "paragraph":
                  r4.text && i4.sendMessage && await i4.sendMessage(s4, o3, r4.text);
                  break;
                case "image":
                  "url" in r4 && r4.url && i4.sendFile && await i4.sendFile(s4, o3, r4.url, "attribution" in r4 ? r4.attribution : void 0);
                  break;
                case "attachmentList":
                  if ("attachments" in r4 && Array.isArray(r4.attachments) && i4.sendFile) for (let e7 = 0; e7 < r4.attachments.length; e7++) {
                    const t6 = r4.attachments[e7];
                    "url" in t6 && t6.url && await i4.sendFile(s4, `${o3}_${e7}`, t6.url, void 0);
                  }
              }
            }
            break;
          }
          case ps().Nfb: {
            const e5 = o2(d2, u2);
            e5 && "visible" === window.parent?.document.visibilityState && e5.setActiveTabId();
            break;
          }
        }
        return a3;
      };
      n2.d(t3, ["A", 0, a2]);
    })), Ms = n2.cw((function(e3, t3) {
      gs(), we();
      const s3 = () => (e4) => (t4) => {
        const n3 = e4(t4), s4 = t4;
        return ((e5) => e5.type === ps().qjS)(s4) && (0, O().G5)() && s4.clearCookies && we().L.remove((0, gs().u)("intercom-state")), n3;
      };
      n2.d(t3, ["A", 0, s3]);
    })), xs = n2.cw((function(e3, t3) {
      const s3 = (e4) => e4?.type === ps().alM, i2 = /* @__PURE__ */ new Map();
      n2.d(t3, ["f", 0, (e4) => {
        e4({ predicate: s3, effect: async ({ conversationId: e5, part: t4 }, n3) => {
          const { clientId: s4 } = t4;
          if (!s4) return;
          const r2 = `${e5}::${s4}`;
          i2.get(r2)?.cancel();
          const o2 = n3.fork((async (t5) => {
            await t5.delay(1e4), ((e6, t6, n4) => (e6.conversations.byId[t6]?.parts ?? []).some(((e7) => e7.clientId === n4 && void 0 !== e7.tokenSequenceIndex)))(n3.getState(), e5, s4) && ((0, oi.oS)("conversation_part_streaming_timeout"), n3.dispatch((0, li.KM)({ conversationId: e5, clientId: s4 })));
          }));
          i2.set(r2, o2), await o2.result, i2.get(r2) === o2 && i2.delete(r2);
        } });
      }]);
    })), Ns = n2.cw((function(e3, t3) {
      n2.d(t3, ["C", 0, (e4) => (t4) => (s3) => {
        const i2 = t4(s3), r2 = s3;
        if (r2.type === ps().WEx) {
          const t5 = r2, s4 = t5.customizationAttributes?.themeMode;
          s4 && e4.dispatch((0, n2(75121).H)(s4));
        }
        return i2;
      }]);
    })), Ps = n2.cw((function(e3, t3) {
      ns();
      const s3 = (e4) => {
        const t4 = Object.keys(e4), n3 = {};
        return t4.forEach(((t5) => {
          const { dismissed: s4, read: i2 } = e4[t5];
          n3[t5] = { fetchState: "partial", dismissed: s4, read: i2 };
        })), n3;
      };
      n2.d(t3, ["_", 0, (e4) => {
        const { app: { selfServeSuggestionsMatch: t4, openConfig: n3, name: i2, features: { anonymousInboundMessages: r2, googleAnalytics: o2, hubspotInstalled: a2, inboundMessages: c2, marketoEnrichmentInstalled: d2, googleAnalytics4Integration: u2, messengerErrorCallbacks: l2 }, helpCenterSiteUrl: p2, inboundConversationsDisabled: h2, isDeveloperWorkspace: g2, customGoogleAnalyticsTrackerId: m2 }, launcher: { isLauncherEnabled: f2 }, launcherSettings: v2, message: { conversationId: y2 }, openOnBoot: { type: _2, metadata: b2 }, user: { id: S2, role: w2, locale: I2, hasConversations: A2 }, router: C2 } = e4, { conversations: E2, launcherDiscoveryMode: T2, sidePanel: k2 } = e4, O2 = E2 ? E2.byId : {};
        return { app: { openConfig: n3, selfServeSuggestionsMatch: t4, name: i2, features: { anonymousInboundMessages: r2, googleAnalytics: o2, hubspotInstalled: a2, inboundMessages: c2, marketoEnrichmentInstalled: d2, googleAnalytics4Integration: u2, messengerErrorCallbacks: l2 }, helpCenterSiteUrl: p2, inboundConversationsDisabled: h2, isDeveloperWorkspace: g2, customGoogleAnalyticsTrackerId: m2 }, launcher: { isLauncherEnabled: f2 }, launcherDiscoveryMode: { hasDiscoveredLauncher: T2?.hasDiscoveredLauncher ?? false }, launcherSettings: v2, user: { id: S2, role: w2, locale: I2, hasConversations: A2 }, message: { conversationId: y2 }, conversations: { byId: s3(O2) }, openOnBoot: { type: _2, metadata: b2, lastOpenAtTimestamp: Date.now() }, operator: { lastComposerEvent: (0, ns().S)(e4) }, router: C2, sidePanel: { width: k2?.width ?? null } };
      }]);
    })), Ls = n2.cw((function(e3, t3) {
      qt(), ws(), _s(), D(), vt(), Ps(), hs(), ms(), Os(), Ms(), fs(), xs(), Cs(), Ts(), vs(), bs(), Rs(), Es(), ys(), ks(), gs(), M();
      const s3 = (0, _s().A)(Ys.A), i2 = (0, gs().A)(Ps()._), r2 = (0, ai.Nc)();
      (0, xs().f)(r2.startListening), (0, Cs().r8)(r2.startListening);
      const o2 = { createEnhancedStore: (e4) => {
        const t4 = (0, Os().A)({ updateRealtimeClient: vt().SV, shutdownRealtimeClient: vt().TR, getConversation: li.QL, userContentSeenByAdmin: li.e8, adminIsTyping: li.Bh, conversationReadElsewhere: li.s_, retryRealtimeClient: vt().pP, performHealthCheck: vt().uY }), n3 = (0, ms().F)({ captureError: D().l2, safeConsoleError: M().jP, intercomClient: ni.Ay });
        return (0, ai.U1)({ reducer: qt().A, preloadedState: e4, devTools: false, middleware: (e5) => e5({ thunk: true, immutableCheck: false, serializableCheck: false }).prepend(r2.middleware).concat([Ts().A, fs().Ay, ws().A, t4, n3, s3, Ms().A, D().eV, vs().A, bs().A, Rs().A, Es().A, ys().A, ks().A, Ns().C]), enhancers: (e5) => e5().concat([i2, (0, hs().A)()]) });
      } };
      n2.d(t3, ["A", 0, o2]);
    })), Us = n2.cw((function(e3, t3) {
      function s3(e4) {
        return e4.reduce(((e5, t4) => ((0, q().Q4)(t4) || (e5[(0, q().cA)(t4)] = true), e5)), {});
      }
      function i2(e4, t4) {
        const n3 = (0, es().A)(t4).length > 0 && (function(e5, t5) {
          const { forceSnippet: n4 } = t5.notificationTypeOverrides;
          return e5.filter(((e6) => {
            if ((0, q().Q4)(e6)) return false;
            const t6 = `${e6.id}-${(0, ke().HV)(e6.parts).id}`;
            return void 0 === n4[t6];
          }));
        })(e4, t4).length > 0;
        if (void 0 !== e4.find(((e5) => (0, q().Qz)(e5)))) return true;
        const s4 = /* @__PURE__ */ new Date();
        s4.setDate(s4.getDate() - 2);
        return !((t4.user ? new Date(t4.user.lastContactedAt) : /* @__PURE__ */ new Date()) < s4) && (e4.length > 1 || n3);
      }
      Xn(), es(), q();
      const r2 = function(e4) {
        return () => {
          const t4 = e4.getState(), n3 = s3((0, es().A)(t4).slice(0, -3)), r3 = (0, Xn().A)(t4).filter(((e5) => e5.parts.length > 0)), o2 = s3(i2(r3, t4) ? r3 : []);
          (Object.keys(n3).length > 0 || Object.keys(o2).length > 0) && (function(e5, t5, n4) {
            if (e5.message?.conversationId) return false;
            const s4 = (0, Yn().J)(e5), i3 = (0, Yn().V)(e5);
            return !(0, K().b)(s4, t5) || !(0, K().b)(i3, n4);
          })(t4, n3, o2) && e4.dispatch((0, m().C)(n3, o2)), (function(e5, t5, n4) {
            if (Object.keys(e5).length <= 1) return;
            const s4 = t5.filter(((e6) => !e6.dismissed));
            if (1 !== s4.length || "full" !== s4[0].parts[0].notificationType) return;
            (0, oi.sq)("fullMessageSuppressed", { messageType: s4[0].parts[0].messageType, dismissedCount: t5.length - s4.length, isLauncherEnabled: n4.isLauncherEnabled });
          })(o2, r3, t4.launcher);
        };
      };
      n2.d(t3, ["A", 0, r2]);
    })), js = () => n2(64785), Ds = () => n2(72493), Hs = () => n2(87493), Bs = () => n2(46604), Fs = () => n2(17154), $s = () => n2(7290), zs = n2.cw((function(e3, t3) {
      n2.d(t3, { L: () => s3, X: () => i2 });
      let s3 = (function(e4) {
        return e4.NotInitialized = "not-initialized", e4.Initialized = "initialized", e4.GettingToken = "getting-token", e4.CreatingConversation = "creating-conversation", e4.WaitingForAgent = "waiting-for-agent", e4.ConnectedToAgent = "connected-to-agent", e4.CheckingForMessages = "checking-for-messages", e4.ChatTerminated = "chat-terminated", e4;
      })({}), i2 = (function(e4) {
        return e4.Verified = "verified", e4.Unverified = "unverified", e4.Unknown = "unknown", e4;
      })({});
    })), Vs = () => n2(87133), qs = () => n2(38285), Ws = () => n2(17833), Gs = () => n2(97132), Ks = () => n2(67098), Js = n2.cw((function(e3, t3) {
      e3.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 32"><path d="M28 32s-4.714-1.855-8.527-3.34H3.437C1.54 28.66 0 27.026 0 25.013V3.644C0 1.633 1.54 0 3.437 0h21.125c1.898 0 3.437 1.632 3.437 3.645v18.404H28V32zm-4.139-11.982a.88.88 0 00-1.292-.105c-.03.026-3.015 2.681-8.57 2.681-5.486 0-8.517-2.636-8.571-2.684a.88.88 0 00-1.29.107 1.01 1.01 0 00-.219.708.992.992 0 00.318.664c.142.128 3.537 3.15 9.762 3.15 6.226 0 9.621-3.022 9.763-3.15a.992.992 0 00.317-.664 1.01 1.01 0 00-.218-.707z"/></svg>\n';
    })), Qs = n2.cw((function(e3, t3) {
      e3.exports = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <path fill-rule="evenodd" clip-rule="evenodd" d="M18.601 8.39897C18.269 8.06702 17.7309 8.06702 17.3989 8.39897L12 13.7979L6.60099 8.39897C6.26904 8.06702 5.73086 8.06702 5.39891 8.39897C5.06696 8.73091 5.06696 9.2691 5.39891 9.60105L11.3989 15.601C11.7309 15.933 12.269 15.933 12.601 15.601L18.601 9.60105C18.9329 9.2691 18.9329 8.73091 18.601 8.39897Z" fill="currentColor"/>\n</svg>\n';
    })), Xs = n2.cw((function(e3, t3) {
      e3.exports = '<svg aria-hidden="true" viewBox="1 1 60 60"><path d="M27.765 42.244c-8.614 0-15.622-7.008-15.622-15.622S19.151 11 27.765 11s15.622 7.008 15.622 15.622-7.007 15.622-15.622 15.622zm0-28.398c-7.045 0-12.775 5.73-12.775 12.775s5.73 12.775 12.775 12.775 12.775-5.73 12.775-12.775-5.73-12.775-12.775-12.775z"/><path d="M34.869 39.146l4.014-3.738 9.286 9.114a3.164 3.164 0 01-.07 4.562l-.071.066a3.163 3.163 0 01-4.561-.257l-8.598-9.747zM27.77 34.173c-2.882 0-5.412-.876-7.656-2.526a1.002 1.002 0 01-.35-.81c.008-.461.445-.969 1.02-.959.284.005.493.153.713.308 1.837 1.302 3.832 1.971 6.275 1.971 1.875 0 4.492-.476 6.314-2.118a.98.98 0 01.638-.261.92.92 0 01.686.241c.222.209.33.527.336.735a1.02 1.02 0 01-.318.775c-1.333 1.237-4.262 2.644-7.658 2.644z"/></svg>\n';
    })), Zs = () => n2(14644);
    n2(99078);
    we();
    var Ys = n2(84077), ei = n2(63044), ti = n2(42697), ni = n2(73637), si = n2(21190);
    function ii() {
      return ii.c || (ii.c = n2.n(Ws()));
    }
    var ri = n2(78996), oi = n2(49974), ai = n2(15452), ci = n2(93982), di = n2(45496), ui = n2(8374), li = n2(4605), pi = n2(55032), hi = n2(48213), gi = n2(68149), mi = n2(23712), fi = n2(66304), vi = n2(17783), yi = n2(82513), _i = n2(64818), bi = n2(94214), Si = n2(38475), wi = n2(43141), Ii = n2(67028), Ai = n2(13253);
    function Ci() {
      return Ci.c || (Ci.c = n2.n(i()));
    }
    function Ei() {
      return Ei.c || (Ei.c = n2.n(s2()));
    }
    n2(70342);
    function Ti() {
      return Ti.c || (Ti.c = n2.n(Ks()));
    }
    if (void 0 !== window && void 0 !== window.Object) {
      try {
        const e3 = (0, ye().a)(window?.parent?.location, "intercom_survey_id");
        e3 && we().L.set("survey_pending_trigger", e3);
      } catch {
      }
      xe();
    }
  }, 7110(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Bg: () => w });
    var s2 = n2(7736), i = n2(3298), r = n2(67098), o = n2.n(r), a = n2(1195), c = n2(38883), d = n2(73557);
    const u = ["image", "attachmentList", "video", "videoReply", "videoFile", "messengerCard"], l = ["image", "video", "videoReply", "videoFile", "notificationChannelsCard"], p = [{ user: "sent_an_image", admin: "sent_you_an_image" }, { user: "sent_an_attachment", admin: "sent_you_an_attachment" }, { user: "sent_a_video", admin: "sent_you_a_video" }, { user: "sent_a_video_reply", admin: "sent_you_a_video_reply" }, { user: "sent_a_video", admin: "sent_you_a_video" }, { user: "sent_an_app", admin: "sent_you_an_interactive_message" }], h = (e3) => l.indexOf(e3.type) > -1, g = (e3, t3 = "ticket") => {
      const n3 = (0, c.HV)(e3);
      if (!n3) return;
      const r2 = n3.body, o2 = n3.author;
      let a2, u2 = !!n3.body?.some(h);
      r2 && Array.isArray(r2) && b(r2[0]) && (a2 = v(r2));
      const l2 = f(r2), p2 = _(r2, o2);
      return a2 = 0 === l2.length && p2 ? p2 : l2, (0, s2.ii)(n3) ? g(e3.slice(0, e3.length - 1), t3) : ((0, s2.aT)(n3) && (a2 = (0, i.Tl)("operator_asked_for_attribute", { attribute: m(n3) }), u2 = true), (0, s2.k4)(n3) && (a2 = (0, d.BT)(n3.eventData?.status, t3)), ((0, s2.xM)(n3) || (0, s2.A7)(n3) || (0, s2.P5)(n3)) && (a2 = (0, i.Tl)("sent_you_an_interactive_message"), u2 = true), { author: o2, summaryText: (a2 || "").trim(), isMetadata: u2 });
    }, m = (e3) => {
      const t3 = e3.form?.attributes[0];
      return t3 ? t3.name || t3.identifier.toLowerCase().replace(".", " ") : "";
    }, f = (e3) => {
      if (!e3) return "";
      const t3 = e3.filter(((e4) => "button" !== e4.type && !b(e4))).map(((e4) => y(e4))).filter(((e4) => !!e4)).join(" ");
      return o()(t3.replace(/<br>/g, " "));
    }, v = (e3) => {
      const t3 = e3.filter(((e4) => b(e4)))[0];
      if (t3 && t3.title) return o()(t3.title);
    }, y = (e3) => {
      switch (e3.type) {
        case "videoFile":
        case "messengerCard":
          return "";
        case "orderedList":
          return e3.items ? e3.items.map(((e4, t3) => `${t3 + 1}. ${e4}`)).join(", ") : "";
        case "unorderedList":
          return e3.items ? e3.items.join(", ") : "";
        default:
          return e3.text || e3.content;
      }
    }, _ = (e3, t3) => {
      if (!e3) return "";
      const n3 = ((e4) => e4.filter(((e5) => u.indexOf(e5.type) > -1))[0])(e3);
      if (!n3) return "";
      const s3 = u.indexOf(n3.type), r2 = p[s3];
      return t3?.isAdmin ? (0, i.Tl)(r2.admin) : (0, i.Tl)(r2.user);
    }, b = (e3) => !(!e3 || !e3.type || "link" !== e3.type), S = (e3) => {
      const t3 = e3.split("\n\n");
      for (let e4 = 0; e4 < t3.length; e4++) t3[e4] = t3[e4].replace(/\n/g, "<br>");
      return t3.filter(((e4) => e4));
    };
    function w(e3, t3) {
      const n3 = [];
      let s3 = [];
      for (const i2 of e3) -1 !== t3.indexOf(i2.type) ? (s3.length > 0 && (n3.push({ type: "content", blocks: s3 }), s3 = []), n3.push({ type: "separated", block: i2 })) : s3.push(i2);
      return s3.length > 0 && n3.push({ type: "content", blocks: s3 }), n3;
    }
    n2.d(t2, ["$B", 0, (e3) => {
      const t3 = (0, a.i)(e3);
      return S(t3).map(((e4) => ({ type: "paragraph", text: e4 })));
    }, "FV", 0, (e3) => "paragraph" === e3.type && !e3.text?.trim(), "Fp", 0, (e3, t3, n3, s3, i2) => [{ type: "image", url: e3 || "", width: t3, height: n3, attribution: s3, title: i2 }], "Io", 0, ({ name: e3, contentType: t3, size: n3, id: s3, url: i2 }) => [{ type: "attachmentList", attachments: [{ id: s3, url: i2, name: e3, contentType: t3, size: n3 }] }], "N5", 0, (e3) => !(!e3 || !e3.type || "videoFile" !== e3.type), "OO", 0, g, "aN", 0, h, "hs", 0, (e3) => e3.text || e3.content]);
  }, 13709(e2, t2, n2) {
    "use strict";
    n2.d(t2, { K: () => i });
    var s2 = n2(21141);
    const i = (e3) => {
      if (!(0, s2.Q)(e3)) return e3;
      const t3 = {};
      return Object.entries(e3).forEach((([e4, n3]) => {
        let s3 = i(n3);
        var r;
        Array.isArray(s3) && (s3 = s3.map(((e5) => i(e5)))), t3[r = e4, r.trim().replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[^a-zA-Z0-9]+/).filter(Boolean).map(((e5, t4) => {
          const n4 = e5.toLowerCase();
          return 0 === t4 ? n4 : n4.charAt(0).toUpperCase() + n4.slice(1);
        })).join("")] = s3;
      })), t3;
    };
  }, 60345(e2, t2, n2) {
    "use strict";
    var s2 = n2(17833);
    const i = n2.n(s2)()("checklists:debug"), r = (e3) => {
      const t3 = [];
      return e3 && e3.taskGroups.map(((e4) => t3.push(...e4.tasks))), t3;
    }, o = (e3) => e3.filter(((e4) => true === e4.isComplete));
    n2.d(t2, ["C2", 0, i, "Gk", 0, (e3) => {
      const t3 = r(e3), n3 = o(t3);
      return t3.length - n3.length == 0;
    }, "M2", 0, (e3) => e3.sort(((e4, t3) => e4.order - t3.order))[0], "Om", 0, (e3) => {
      const t3 = /* @__PURE__ */ new Date();
      t3.setDate(t3.getDate() - 5);
      return e3.map(((e4) => e4.latestInteractionAt)).some(((e4) => !e4 || e4 > t3));
    }, "Sg", 0, r, "fp", 0, (e3) => e3.filter(((e4) => !e4.isComplete)), "jK", 0, (e3) => e3.reduce(((e4, t3) => {
      const n3 = new Date(e4.publishedAt);
      return new Date(t3.publishedAt) < n3 ? t3 : e4;
    })), "sE", 0, (e3) => e3.length ? e3.find(((e4) => !e4.isComplete)) : void 0, "zE", 0, o]);
  }, 27269(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Gl: () => a, J1: () => o, j6: () => c });
    var s2 = n2(97160), i = n2.n(s2);
    const r = ["returnTokenName", "lightColor", "darkColor"];
    function o(e3) {
      return (0, s2.tinycolor)(e3).getLuminance();
    }
    function a(e3) {
      return -1 !== ["#ffffff", "#fff", "white"].indexOf(e3.toLowerCase());
    }
    function c(e3, t3 = "light", n3) {
      const s3 = n3 || {}, { returnTokenName: o2 = true, lightColor: a2 = "#FFFFFF", darkColor: c2 = "#222222" } = s3, d = (function(e4, t4) {
        if (null == e4) return {};
        var n4 = {};
        for (var s4 in e4) if ({}.hasOwnProperty.call(e4, s4)) {
          if (-1 !== t4.indexOf(s4)) continue;
          n4[s4] = e4[s4];
        }
        return n4;
      })(s3, r), { isReadable: u } = (function(e4, t4 = "light", n4) {
        const { minimalContrastRatioLight: s4 = 1.6, minimalContrastRatioDark: r2 = 4.5, isMobilePlatform: o3 = false } = n4 || {}, a3 = o3 || "dark" === t4 ? "contrast-ratio-4.5" : "luminance", c3 = "dark" === t4 ? r2 : s4, d2 = i()({ primaryColor: e4, themeMode: t4, contrastCheckMethod: a3 }).primary_on_white_contrast, u2 = d2 > c3;
        return { isReadable: u2, textColor: u2 ? "light" : "dark", contrastRatio: d2 };
      })(e3, t3, d);
      return o2 ? u ? "textOnInverse" : "textDefault" : u ? a2 : c2;
    }
    n2.d(t2, ["Sl", 0, (e3, t3) => Math.round(1e3 * s2.tinycolor.readability(e3, t3)) / 1e3, "a", 0, (e3, t3) => (0, s2.tinycolor)(e3).lighten(t3).toHexString(), "e$", 0, (e3, t3) => (0, s2.tinycolor)(e3).darken(t3).toHexString(), "hH", 0, (e3, t3, n3) => s2.tinycolor.mix(e3, t3, 100 * n3).toHexString(), "vf", 0, (e3, t3) => (0, s2.tinycolor)(e3).setAlpha(Math.min(Math.max(t3, 0), 1)).toRgbString()]);
  }, 5950(e2, t2, n2) {
    "use strict";
    const s2 = 432e5, i = (e3, t3) => !!e3.lastPartCreatedAt && t3 - e3.lastPartCreatedAt.getTime() < s2, r = (e3, t3) => !!e3?.id && !e3.preventEndUserReplies && i(e3, t3);
    n2.d(t2, ["B_", 0, (e3, t3) => e3.find(((e4) => r(e4, t3)))?.id ?? null, "Em", 0, s2, "XG", 0, i, "Zm", 0, r]);
  }, 67751(e2, t2, n2) {
    "use strict";
    var s2 = n2(40238);
    n2.d(t2, ["F", 0, (e3 = true) => (0, s2.yJ)("conversationDemoModeEnabled", e3), "z", 0, () => {
      try {
        return !!(0, s2.zj)()?.conversationDemoModeEnabled;
      } catch {
        return false;
      }
    }]);
  }, 44949(e2, t2, n2) {
    "use strict";
    var s2 = n2(7290);
    const i = (e3) => e3?.uxStyle?.container === s2.gi.flat;
    n2.d(t2, ["EF", 0, (e3) => {
      switch (e3) {
        case "bottom":
          return "4px 20px 20px 20px";
        case "top":
          return "20px 20px 20px 4px";
        case "middle":
          return "4px 20px 20px 4px";
        default:
          return "20px";
      }
    }, "I3", 0, (e3) => {
      const { body: t3 } = e3;
      if (!t3 || 0 === t3.length) return;
      const n3 = t3[0];
      return "attribution" in n3 && "string" == typeof n3.attribution ? n3.attribution : void 0;
    }, "IM", 0, (e3) => {
      switch (e3) {
        case "bottom":
          return "20px 4px 20px 20px";
        case "top":
          return "20px 20px 4px 20px";
        case "middle":
          return "20px 4px 4px 20px";
        default:
          return "20px";
      }
    }, "MU", 0, (e3) => i(e3) || ((e4) => e4?.uxStyle?.container === s2.gi.bubble)(e3), "Qq", 0, (e3) => e3 === s2.L3.top ? s2.L3.standalone : e3 === s2.L3.middle ? s2.L3.bottom : e3, "T_", 0, (e3, t3, n3) => {
      if (!t3 && !n3) return e3;
      switch (e3) {
        case s2.L3.top:
          return t3 && n3 || t3 ? s2.L3.middle : n3 ? s2.L3.top : e3;
        case s2.L3.middle:
          return s2.L3.middle;
        case s2.L3.bottom:
          return t3 && n3 || n3 ? s2.L3.middle : t3 ? s2.L3.bottom : e3;
        case s2.L3.standalone:
          return t3 && n3 ? s2.L3.middle : t3 ? s2.L3.bottom : n3 ? s2.L3.top : e3;
        default:
          return e3;
      }
    }, "kp", 0, (e3, t3) => {
      if (t3) switch (e3) {
        case s2.L3.top:
        case s2.L3.standalone:
          return s2.L3.top;
        case s2.L3.middle:
        case s2.L3.bottom:
          return s2.L3.middle;
        default:
          return e3;
      }
      else switch (e3) {
        case s2.L3.bottom:
        case s2.L3.standalone:
          return s2.L3.bottom;
        case s2.L3.middle:
        case s2.L3.top:
          return s2.L3.middle;
        default:
          return e3;
      }
    }, "vz", 0, i, "yl", 0, (e3) => e3 === s2.L3.bottom ? s2.L3.standalone : e3 === s2.L3.middle ? s2.L3.top : e3]);
  }, 79708(e2, t2, n2) {
    "use strict";
    var s2 = n2(18299), i = n2(38883), r = n2(7110), o = n2(44949), a = n2(3298), c = n2(7290);
    const d = (e3) => (/* @__PURE__ */ new Date()).getTime() - e3.getTime(), u = 18e4, l = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], p = (e3) => !!e3?.finResponseType, h = (e3, t3) => {
      const n3 = ((e4, t4) => {
        let n4 = e4.lastActiveAt;
        return n4 && void 0 !== n4.getTime && (n4 = new Date(n4.getTime()), n4.setMilliseconds(0)), t4.find(((t5) => t5.author?.isAdmin && t5.author?.id === e4.id && (!e4.openerPending || p(t5)) && n4 && t5.createdAt > n4));
      })(e3, t3), s3 = e3.isBot ? e3.openerPending ? 15e3 : 6e4 : 1e4;
      return !n3 && !!e3.lastActiveAt && d(e3.lastActiveAt) < s3;
    }, g = (e3, t3, n3 = 18e4) => t3.getTime() - e3.getTime() <= n3, m = (e3, t3) => e3?.id === t3?.id && e3?.isAdmin === t3?.isAdmin || true === e3?.isSelf && true === t3?.isSelf || true === e3?.isBot && true === t3?.isBot, f = (e3, t3) => !(0, i.xH)(e3) && !(0, i.xH)(t3), v = (e3) => "calendarCard" === e3 || "handoverCta" === e3 || "handoverContext" === e3 || "composableSearch" === e3, y = (e3, t3) => {
      const n3 = !!t3 && f(e3.partType, t3.partType) && (i2 = e3.partType, r2 = t3.partType, "ticket_status_update" !== i2 && "ticket_status_update" !== r2) && ((e4, t4) => !v(e4.messageType) && !v(t4.messageType))(e3, t3) && (0, s2.ny)(e3.createdAt, t3.createdAt) && m(e3.author, t3.author) && ((e4, t4) => e4?.container === t4?.container)(e3.uxStyle, t3.uxStyle);
      var i2, r2;
      return e3.author?.isAdmin ? n3 : n3 && g(e3.createdAt, t3.createdAt, 36e5);
    }, _ = (e3, t3, n3) => {
      const s3 = !!n3 && y(e3, n3), i2 = !!t3 && y(t3, e3);
      return s3 || i2;
    }, b = (e3) => e3.clientId || e3.id, S = (e3) => "quick_reply" === e3.partType && (!e3.body || 0 === e3.body.length), w = (e3) => !(e3 && e3.body && e3.body[0]) || "paragraph" === e3.body[0].type && e3.body[0].text && "" === e3.body[0].text.trim(), I = (e3, t3) => {
      const { ticket: n3 } = t3;
      return n3 && "message" === e3.partType && w(e3);
    }, A = (e3, t3, n3) => I(e3, n3) && t3 < 2;
    n2.d(t2, ["J2", 0, (e3, t3, n3) => {
      if (!_(e3, t3, n3)) return c.L3.standalone;
      const s3 = !!t3 && _(e3, t3, void 0), i2 = !!n3 && _(e3, void 0, n3);
      return !s3 && i2 ? c.L3.top : s3 && !i2 ? c.L3.bottom : s3 && i2 ? c.L3.middle : c.L3.standalone;
    }, "Jm", 0, (e3) => e3.filter(((e4) => void 0 !== e4 && !S(e4) && !w(e4))), "K0", 0, (e3) => "link" === e3[0].messageType ? !e3.slice(1).every(((t3) => e3[0].sentAt && (0, s2.ny)(t3.createdAt, e3[0].sentAt))) : false !== e3[0].showCreatedAt && !e3.every(((t3) => (0, s2.ny)(t3.createdAt, e3[0].createdAt))), "LR", 0, (e3, t3) => !((e4) => e4.author?.isSelf)(e3) && "video" !== e3.messageType && !((e4, t4) => !!t4 && f(e4.partType, t4.partType) && (0, s2.ny)(e4.createdAt, t4.createdAt) && m(e4.author, t4.author) && g(e4.createdAt, t4.createdAt, u))(e3, t3), "O3", 0, (e3, t3) => {
      if (!e3 || !(0, o.MU)(e3) || !e3.body?.length || e3.answerFooter) return false;
      const n3 = ((e4) => {
        let t4 = e4.length - 1;
        for (; t4 >= 0 && (0, r.FV)(e4[t4]); ) t4--;
        return e4[t4];
      })(e3.body)?.type;
      return "table" === n3 && t3 || "code" === n3;
    }, "TS", 0, b, "Tx", 0, (e3, t3) => {
      if (!e3 || !(0, o.MU)(e3) || !e3.body?.length) return false;
      const n3 = ((e4) => {
        let t4 = 0;
        for (; t4 < e4.length && (0, r.FV)(e4[t4]); ) t4++;
        return e4[t4];
      })(e3.body)?.type;
      return "table" === n3 && t3 || "code" === n3;
    }, "Uc", 0, (e3, t3) => {
      const n3 = ((e4) => e4.findLastIndex(((e5) => "user" === e5.author?.type)))(e3);
      if (-1 === n3) return 0;
      const s3 = e3.findIndex(((e4) => e4.id === t3.id));
      return s3 > n3 ? s3 - n3 : 0;
    }, "Xl", 0, (e3, t3, n3, s3, r2 = false) => {
      const o2 = t3.length > 0 && (0, i.HV)(t3)?.id === e3.id, a2 = "comment" === e3.partType || "message" === e3.partType || "attribute_collector" === e3.partType || "bot_intro" === e3.partType, c2 = "failed" === e3.saveState, d2 = "saving" === e3.saveState;
      if (c2) return true;
      return !(!(n3?.uiFlags?.showLastPartMeta ?? true) && !e3.author?.isBot) && (!!d2 || !!o2 && ((!e3.author?.isAdmin || !s3) && (!(!e3.author?.isAdmin && r2 && a2) && a2)));
    }, "Z8", 0, I, "bx", 0, p, "i3", 0, A, "nR", 0, (e3) => {
      if ("messenger" !== e3?.currentChannel) return false;
      const { parts: t3 = [], lastTypingAdmin: n3 } = e3;
      if (n3 && n3.isBot) {
        if (e3?.footerNotice) return false;
        const s3 = t3[t3.length - 1];
        if (!n3.hasAI) {
          if (false === e3?.composerState?.workflowActive) return false;
          return s3 && s3.author && !s3.author.isAdmin && !s3.author.isBot && "failed" !== s3.saveState && h(n3, t3);
        }
        const i2 = s3 && d(s3.createdAt) >= 800;
        if (s3 && s3.author?.isBot && !i2) return false;
        const r2 = t3.some(((e4) => e4.author && !e4.author.isBot && !e4.author.isAdmin));
        return (!!n3.openerPending || r2) && h(n3, t3);
      }
      return !!n3 && h(n3, t3);
    }, "pk", 0, (e3) => (0, a.Tl)(`${l[e3.getMonth()]}_date`, { date: e3.getDate().toString() }), "tK", 0, (e3, t3) => e3 && !(0, s2.ny)(t3.createdAt, e3.sentAt || e3.createdAt), "vV", 0, (e3, t3, n3) => {
      let s3 = e3.filter(((e4) => void 0 !== e4 && !S(e4)));
      n3?.size && (s3 = s3.filter(((e4) => !e4.messageType || !n3.has(e4.messageType))));
      const i2 = s3.findIndex(((e4) => void 0 !== t3 && b(e4) === t3));
      return -1 !== i2 && (s3 = s3.filter(((e4, t4) => !(e4.author?.isAdmin && t4 > i2)))), s3;
    }, "wH", 0, _, "wV", 0, (e3, t3) => e3.findLast(((e4, n3) => e4.cart && !A(e4, n3, t3)))?.cart]);
  }, 4018(e2, t2, n2) {
    "use strict";
    n2.d(t2, { JA: () => l });
    var s2 = n2(38883), i = n2(66838), r = n2(92417), o = n2(49974), a = n2(7217), c = n2(26947);
    const d = ["type"];
    const { assign: u } = Object;
    function l(e3, t3) {
      return (function(e4) {
        return !!e4 && e4?.composerState?.workflowActive;
      })(t3) || (function(e4, t4) {
        return !t4 && e4 || e4 && "bot" === t4?.uxStyle || e4 && !t4?.uxStyle;
      })(e3, t3);
    }
    const p = (e3, t3 = true) => h(e3.parts, t3), h = (e3, t3 = true) => {
      const n3 = (e3?.filter(((e4) => e4.author?.isAdmin && (t3 || !e4.author?.isBot))) || []).sort(((e4, t4) => e4.createdAt.getTime() - t4.createdAt.getTime()));
      return (0, s2.HV)(n3);
    }, g = (e3) => {
      const t3 = (0, s2.HV)(e3.parts || []);
      return (e3.parts?.length > 1 || false === t3?.isMessage && !(0, s2.xH)(t3.partType)) && true === t3?.author?.isAdmin;
    }, m = (e3, t3) => null != e3.id && e3.id === t3.id || null != e3.clientId && e3.clientId === t3.clientId, f = (e3) => {
      const { lastParticipatingAdmin: t3 } = e3, n3 = t3 ? t3.lastActiveAt : void 0, s3 = t3 ? t3.isActive : void 0;
      return u({}, e3.parts[0], { lastActiveAt: n3, isActive: s3 });
    }, v = (e3) => e3.messageType || "adminReply", y = (e3) => (e3.parts || []).flatMap(((e4) => e4.body)).filter(((e4) => "messengerCard" === e4.type));
    n2.d(t2, ["Am", 0, v, "BL", 0, (e3, t3) => !e3.composerState?.visible || !!e3.preventEndUserReplies || !(!t3?.isInboundBotSuggestions || !t3?.composerDisabled), "Hp", 0, (e3) => y(e3).map(((e4) => (function(e5, t3) {
      if (null == e5) return {};
      var n3 = {};
      for (var s3 in e5) if ({}.hasOwnProperty.call(e5, s3)) {
        if (-1 !== t3.indexOf(s3)) continue;
        n3[s3] = e5[s3];
      }
      return n3;
    })(e4, d))), "I4", 0, f, "MF", 0, (e3, t3) => {
      const n3 = e3.attributes.find(((e4) => e4.identifier === t3));
      if (n3) return "string" === n3.type && Array.isArray(n3.options) ? "list" : "email" === n3.identifier ? "email" : "phone" === n3.identifier ? "phone" : n3.type;
    }, "P8", 0, (e3) => "inbound_conversation_already_open" === (0, c.E2)(e3), "Q4", 0, (e3) => "partial" === e3.fetchState, "Qz", 0, g, "S9", 0, (e3) => !(!e3.identifier.startsWith("custom_data.") && !e3.identifier.startsWith("company.custom_data.")), "VI", 0, (e3) => {
      const t3 = (0, s2.HV)(e3.parts || []);
      return false === t3?.isMessage && "full" === t3.notificationType && g(e3);
    }, "XN", 0, (e3) => e3.parts && "pointer" === (0, s2.HV)(e3.parts)?.messageType, "XU", 0, (e3, t3) => {
      if (e3.composerState && !(0, i.I)(t3) && t3?.composerState) {
        if (null != t3.composerState.version && null != e3.composerState.version && Number(t3.composerState.version) > Number(e3.composerState.version)) return t3.composerState;
        t3.composerState.version === e3.composerState.version && t3.composerState.visible !== e3.composerState.visible && (0, o.uo)(`Different composerState visibility with same version number for conversation with id=${e3.id}`);
      }
      return e3.composerState;
    }, "Xc", 0, (e3) => "replies_prevented" === (0, c.E2)(e3), "cA", 0, (e3) => {
      if (e3 && e3.parts && 0 !== e3.parts.length) return `${e3.id}-${(0, s2.HV)(e3.parts)?.id}`;
    }, "cG", 0, (e3) => e3.parts.reduce(((e4, t3) => e4 + (t3.author?.isAdmin ? 1 : 0)), 0), "dF", 0, p, "dT", 0, (e3) => e3.sort(((e4, t3) => t3.lastPartCreatedAt.getTime() - e4.lastPartCreatedAt.getTime())), "ht", 0, (e3) => e3.parts.filter(((e4) => e4.author?.isAdmin))[0], "iu", 0, (e3, t3) => y(e3).some(((e4) => e4.uri === t3)), "kg", 0, (e3, t3) => {
      if ((0, i.I)(t3)) return e3.parts;
      const n3 = p(e3);
      (0, a.ZQ)({ category: "get-conversation", message: "Merging conversation parts", data: { conversationId: e3.id, lastIncomingAdminPartId: n3?.id }, level: "info" });
      const s3 = t3.parts || [], o2 = s3.filter(((e4) => e4.clientId)).reduce(((e4, t4) => (e4[t4.clientId] = t4, e4)), {}), c2 = s3.filter(((e4) => e4.id)).reduce(((e4, t4) => (e4[t4.id] = t4, e4)), {}), d2 = e3.parts.some(((e4) => e4.id && !c2[e4.id])), u2 = [...e3.parts, ...s3].filter(((e4, t4, n4) => n4.findIndex(((t5) => m(t5, e4))) === t4));
      let l2 = u2;
      d2 && (l2 = u2.filter(((e4) => !((void 0 !== e4.tokenSequenceIndex || e4.streamEnded) && !e4.id)))), l2.forEach(((e4) => {
        const t4 = o2[e4.clientId];
        t4 && t4.author?.isAdmin && t4.author?.isBot && (e4.createdAt = t4.createdAt || e4.createdAt);
      }));
      const g2 = h(l2);
      return (0, a.ZQ)({ category: "get-conversation", message: "Merged parts complete", data: { conversationId: e3.id, lastMergedAdminPartId: g2?.id }, level: "info" }), (0, r.M)(l2, ["createdAt", (e4) => e4.isMessage ? 0 : 1], ["asc", "asc"]);
    }, "lY", 0, (e3) => {
      const t3 = p(e3);
      return !("attribute_collector" !== t3?.replyType || !t3.form || (n3 = t3.form, void 0 !== n3.attributes.find((({ value: e4 }) => null != e4))));
      var n3;
    }, "mn", 0, (e3) => "invalid_upload_extension" === (0, c.E2)(e3), "oK", 0, (e3) => !!(e3.ticket?.sharing ?? e3.sharing)?.canJoin, "si", 0, m, "u", 0, (e3) => {
      const t3 = p(e3);
      return 1 === e3.parts.length ? f(e3) : u({}, t3, { messageType: t3 ? v(t3) : void 0 });
    }, "wX", 0, (e3) => e3?.isFetching && !e3?.isUpdating, "wy", 0, (e3) => e3.author?.isBot, "xf", 0, (e3, t3, n3) => {
      if (n3 < 1) return;
      const s3 = e3.slice(-Math.abs(n3)), i2 = t3.slice(-Math.abs(n3));
      return s3.every(((e4) => i2.some(((t4) => m(e4, t4)))));
    }, "zN", 0, (e3) => ((e4) => !!e4.composerState?.visible && !e4.inboundConversationsDisabled && !e4.preventEndUserReplies)(e3) && !((e4) => Array.isArray(e4.parts) && e4.parts[0] && "attribute_collector" === e4.parts[0].replyType)(e3)]);
  }, 38042(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["KK", 0, (e3) => `intercom-id-${e3}`, "LA", 0, (e3) => `intercom-session-${e3}`, "nu", 0, () => "intercom-id", "r4", 0, (e3) => `intercom-device-id-${e3}`]);
  }, 12922(e2, t2, n2) {
    "use strict";
    n2.d(t2, { I: () => a, x: () => r });
    var s2 = n2(7217);
    let i;
    function r(e3) {
      i = e3;
    }
    function o(e3) {
      (0, s2.l2)(e3, { context: "on_create_ticket_form" });
    }
    function a(e3) {
      if (!i) return false;
      try {
        const n3 = i(e3);
        return "object" != typeof (t3 = n3) && "function" != typeof t3 || null === t3 || !("then" in t3) || "function" != typeof t3.then || Promise.resolve(n3).catch(o), true;
      } catch (e4) {
        return o(e4), false;
      }
      var t3;
    }
  }, 20215(e2, t2, n2) {
    "use strict";
    function s2(e3, t3) {
      const n3 = Object.getOwnPropertyDescriptor(e3, t3);
      if (n3) return "function" == typeof n3.get ? n3.get.call(e3) : n3.value;
    }
    function i(e3, t3) {
      if (e3 === t3) return true;
      if (null == e3 || null == t3) return false;
      if (typeof e3 != typeof t3) return false;
      if (e3 instanceof Date && t3 instanceof Date) return e3.getTime() === t3.getTime();
      if (e3 instanceof RegExp && t3 instanceof RegExp) return e3.toString() === t3.toString();
      if (Array.isArray(e3) && Array.isArray(t3)) return e3.length === t3.length && e3.every(((e4, n3) => i(e4, t3[n3])));
      if ("object" == typeof e3 && "object" == typeof t3) {
        const n3 = Object.keys(e3), r = Object.keys(t3);
        return n3.length === r.length && n3.every(((n4) => !!Object.prototype.hasOwnProperty.call(t3, n4) && i(s2(e3, n4), s2(t3, n4))));
      }
      return false;
    }
    n2.d(t2, { b: () => i });
  }, 72361(e2, t2, n2) {
    "use strict";
    var s2 = n2(35206);
    n2.d(t2, ["f", 0, (e3, t3, n3 = "en") => {
      if (e3.contentDocument) {
        if ((0, s2.gm)()) {
          const t4 = e3.contentDocument.open();
          t4.write("<!DOCTYPE html>"), t4.close();
        }
        ((e4, t4, n4 = "en") => {
          e4.documentElement.innerHTML = t4, e4.documentElement.setAttribute("lang", n4);
        })(e3.contentDocument, t3, n3);
      }
    }]);
  }, 44888(e2, t2, n2) {
    "use strict";
    var s2 = n2(32350), i = n2(36266);
    const r = (e3) => {
      if (window?.parent?.document) return window.parent.document.querySelector(e3);
    }, o = () => r('[name="intercom-messenger-frame"]'), a = () => o()?.contentDocument, c = () => r('[name="intercom-launcher-frame"]')?.contentDocument;
    n2.d(t2, ["Ah", 0, () => r('[name="intercom-note-frame"]'), "CZ", 0, () => {
      const e3 = a();
      return e3 && (0, s2.re)(e3)[0];
    }, "Vr", 0, o, "Z2", 0, (e3) => !(!e3?.postMessage || "function" != typeof e3.postMessage), "mJ", 0, () => (0, i.mC)()?.innerHeight || 0, "tW", 0, () => {
      const e3 = c();
      return e3 && (0, s2.re)(e3)[0];
    }, "x", 0, () => r('[name="intercom-modal-frame"]'), "x3", 0, a]);
  }, 32350(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Fp: () => m, Kx: () => I, M7: () => A, RM: () => P, Rk: () => u, T5: () => p, TV: () => l, Vz: () => N, WN: () => E, YG: () => C, _T: () => x, b$: () => S, bf: () => L, cs: () => g, di: () => k, f: () => b, f$: () => w, fo: () => h, hf: () => T, iQ: () => v, nB: () => U, nf: () => O, nx: () => R, o2: () => f, q2: () => _, re: () => M, vy: () => y });
    var s2 = n2(3298), i = n2(35206), r = n2(66854), o = n2(17833), a = n2.n(o), c = n2(7217);
    const d = a()("dom"), u = { TAB: 9, ENTER: 13, ESC: 27, SPACE: 32, BACKSPACE: 8, DELETE: 46, END: 35, HOME: 36, ARROW_LEFT: 37, ARROW_UP: 38, ARROW_RIGHT: 39, ARROW_DOWN: 40 }, l = (e3) => e3.scrollHeight - e3.clientHeight - e3.scrollTop, p = (e3) => e3.scrollTop / (e3.scrollHeight - e3.clientHeight), h = (e3, t3) => {
      let n3 = e3;
      try {
        return t3?.split(" > :shadow-root > ").reduce(((e4, t4) => {
          if (!n3) return;
          const s3 = n3.querySelector(t4);
          return n3 = s3?.shadowRoot ?? null, s3;
        }), void 0);
      } catch (e4) {
        return d('findElementFromSelector: selector "%s" threw, returning null', t3, e4), null;
      }
    }, g = (e3) => {
      if (!e3) return;
      const { scrollHeight: t3, clientHeight: n3 } = e3;
      e3.scrollTop = t3 - n3;
    }, m = (e3) => {
      if (!e3) return;
      const { scrollHeight: t3, clientHeight: n3 } = e3;
      if (!e3.scrollBy) return g(e3);
      e3.scrollBy({ top: t3 - n3, left: 0, behavior: "smooth" });
    }, f = (e3, t3) => {
      if (!t3) return;
      const { bottom: n3, top: s3, height: i2 } = e3.getBoundingClientRect(), { bottom: r2, top: o2, height: a2 } = t3.getBoundingClientRect();
      if (!(s3 < o2) && !(n3 > r2)) return;
      let c2 = e3.offsetTop, d2 = e3;
      for (; d2; ) {
        const { position: e4 } = window.getComputedStyle(d2);
        "relative" === e4 && (c2 += d2.offsetTop - d2.scrollTop + d2.clientTop), d2 = d2.offsetParent;
      }
      t3.scrollTop = c2 - Math.trunc(a2 / 2) + Math.trunc(i2 / 2);
    }, v = (e3, t3) => {
      if (!e3) return;
      const n3 = e3.className.split(" ");
      n3.some(((e4) => e4 === t3)) || (n3.push(t3), e3.className = n3.join(" ").trim());
    }, y = (e3, t3) => {
      e3 && (e3.className = e3.className.split(" ").filter(((e4) => e4 !== t3)).join(" "));
    }, _ = (e3, t3, n3, s3 = false) => {
      null != e3 && (e3.addEventListener ? e3.addEventListener(t3, n3, s3) : e3.attachEvent && e3.attachEvent(`on${t3}`, n3));
    }, b = (e3, t3, n3) => {
      null != e3 && (e3.removeEventListener ? e3.removeEventListener(t3, n3) : e3.detachEvent && e3.detachEvent(`on${t3}`, n3));
    }, S = (e3) => {
      const t3 = e3.currentTarget, { scrollTop: n3, scrollHeight: s3, clientHeight: i2 } = t3, { deltaY: r2 } = e3, o2 = r2 > 0;
      o2 && r2 > s3 - i2 - n3 ? t3.scrollTop = s3 : !o2 && -r2 > n3 ? t3.scrollTop = 0 : e3.stopPropagation();
    }, w = (e3, t3, n3) => e3.slice(0, n3) + t3 + e3.slice(n3);
    function I(e3, t3, n3) {
      const s3 = e3.document || e3.ownerDocument;
      return (e4) => {
        if (!s3) return;
        const i2 = Array.from(s3.querySelectorAll(t3));
        let r2 = e4.target;
        for (; r2; ) {
          if (i2.indexOf(r2) > -1) {
            n3.call(r2, e4);
            break;
          }
          r2 = r2.parentNode;
        }
      };
    }
    const A = (e3) => void 0 !== e3.hidden ? !e3.hidden : void 0 !== e3.mozHidden ? !e3.mozHidden : void 0 !== e3.msHidden ? !e3.msHidden : void 0 === e3.webkitHidden || !e3.webkitHidden, C = () => {
      let e3;
      const t3 = document;
      return void 0 !== t3.hidden ? e3 = "visibilitychange" : void 0 !== t3.mozHidden ? e3 = "mozvisibilitychange" : void 0 !== t3.msHidden ? e3 = "msvisibilitychange" : void 0 !== t3.webkitHidden && (e3 = "webkitvisibilitychange"), e3;
    }, E = (e3, t3) => {
      const n3 = URL.createObjectURL(e3), s3 = (() => {
        let e4 = "no_body";
        try {
          const e5 = (0, r.$)()?.document;
          if (e5?.body) return e5;
        } catch {
          e4 = "cross_origin";
        }
        return (0, c.wd)(`downloadBlob fell back to the frame document - reason: ${e4}`, { messageType: "download_blob_parent_document_unreachable" }), document;
      })(), i2 = s3.createElement("a");
      i2.href = n3, i2.download = t3, s3.body.appendChild(i2), i2.click(), s3.body.removeChild(i2), setTimeout((() => URL.revokeObjectURL(n3)), 0);
    }, T = (e3) => (t3) => {
      t3.keyCode !== u.ENTER && t3.keyCode !== u.SPACE || e3(t3);
    }, k = (e3) => {
      const t3 = e3.target;
      return e3.keyCode === u.TAB && !(-1 !== ["INPUT", "BUTTON"].indexOf(t3?.tagName ?? ""));
    }, O = (e3) => {
      if (!e3) return;
      const t3 = e3;
      return !!(t3.offsetWidth || t3.offsetHeight || e3.getClientRects().length);
    }, R = (e3) => "Escape" === e3.key, M = (e3) => Array.from(e3.querySelectorAll('button, [href], input:not([type="file"]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])')).filter(((e4) => !e4.closest('[aria-hidden="true"]'))), x = (e3) => (0, s2.Vf)(e3) ? "rtl" : "ltr", N = (e3, t3, n3) => {
      const s3 = e3.document.getElementById(t3);
      return s3 || P(e3, t3, n3);
    }, P = (e3, t3, n3) => {
      const { document: s3 } = e3, i2 = s3.createElement("div");
      return i2.id = t3, n3 && i2.classList.add(n3), s3.body.appendChild(i2), i2;
    }, L = (e3) => {
      e3?.parentNode?.removeChild(e3);
    }, U = (e3, t3 = 500) => {
      if (!i.un) return setTimeout((() => {
        e3.focus();
      }), t3);
      const n3 = document.createElement("input");
      return n3.setAttribute("type", "text"), n3.style.position = "absolute", n3.style.opacity = "0", n3.style.height = "0", n3.style.fontSize = "16px", document.body.prepend(n3), n3.focus({ preventScroll: true }), setTimeout((() => {
        e3.focus(), n3.remove();
      }), t3);
    };
  }, 9744(e2, t2, n2) {
    "use strict";
    var s2 = n2(72361), i = n2(49974), r = n2(45991);
    let o = null, a = [];
    const c = (e3, t3, n3) => {
      const s3 = `${t3}:${n3}`;
      return -1 === a.indexOf(s3) && (a.push(s3), (0, i.A5)(e3, "embedded_container", "messenger", t3, {}), true);
    };
    n2.d(t2, ["kr", 0, () => o, "tN", 0, () => {
      const e3 = o;
      return o = null, a = [], e3;
    }, "yf", 0, (e3, t3, n3) => {
      if (!t3 || o) return o;
      try {
        const i2 = e3.document.querySelectorAll(t3);
        if (0 === i2.length) return c("failed", "target_not_found", t3) && console.error(`[Intercom] container_selector: Container "${t3}" not found. The Messenger will not be mounted.`), null;
        i2.length > 1 && (console.warn(`[Intercom] container_selector: Multiple elements match selector "${t3}" (${i2.length} found). Using the first one.`), c("degraded", "multiple_targets", t3));
        const d = i2[0], u = e3.document.createElement("iframe");
        u.id = "intercom-embedded-messenger", u.setAttribute("title", "Intercom Embedded Messenger"), u.setAttribute("aria-hidden", "false");
        const l = n3?.fullPage ? "border: none; display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;" : "width: 100%; height: 100%; border: none; display: block; position: relative;";
        u.setAttribute("style", l), d.appendChild(u);
        const p = e3.document.querySelector('meta[name="referrer"]'), h = p ? `<meta name="referrer" content="${p.content}">` : "";
        (0, s2.f)(u, `<!DOCTYPE html>
      <html lang="en">
        <head>
          ${h}
          <meta name="viewport" content="initial-scale=1, width=device-width" />
          <style>
            html, body {
              margin: 0;
              padding: 0;
              width: 100%;
              height: 100%;
              overflow: hidden;
            }
          </style>
        </head>
        <body>${n3?.showLoadingSkeleton ? (0, r._y)(n3.themeMode ?? "light") : ""}</body>
      </html>`);
        const g = u.contentWindow;
        if (!g) return console.error("[Intercom] Failed to get embedded iframe window"), c("failed", "no_content_window", t3), null;
        o = { iframe: u, window: g, cleanup: () => {
          u.parentNode && u.parentNode.removeChild(u), o?.iframe === u && (o = null, a = []);
        } };
      } catch (e4) {
        return console.error("[Intercom] Failed to create embedded container:", e4), c("failed", "exception", t3), null;
      }
      return c("attached", "success", t3), o;
    }]);
  }, 57471(e2, t2, n2) {
    "use strict";
    n2.d(t2, { u: () => i });
    var s2 = n2(66854);
    function i() {
      try {
        const e3 = (0, s2.$)();
        if (e3?.intercomSettings?.messenger_environment) return e3.intercomSettings.messenger_environment;
        if (!e3?.location || "string" != typeof e3?.location?.search) return;
        const t3 = new URLSearchParams(e3?.location?.search);
        return t3?.get("messenger_environment") || void 0;
      } catch {
        return;
      }
    }
  }, 1195(e2, t2, n2) {
    "use strict";
    const s2 = (e3) => {
      const t3 = function(t4) {
        return e3[t4];
      }, n3 = "(?:" + Object.keys(e3).join("|") + ")", s3 = RegExp(n3), i2 = RegExp(n3, "g");
      return function(e4) {
        return e4 = null == e4 ? "" : "" + e4, s3.test(e4) ? e4.replace(i2, t3) : e4;
      };
    }, i = s2({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;", "`": "&#x60;" }), r = s2({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#x60;": "`", "&#39;": "'" });
    n2.d(t2, ["i", 0, i, "x", 0, r]);
  }, 91964(e2, t2, n2) {
    "use strict";
    n2.d(t2, { ds: () => r, rN: () => o });
    var s2 = n2(40238);
    const i = "intercom-snippet__fin-experimental-demo__key";
    function r(e3 = {}) {
      (0, s2.yJ)(i, e3);
    }
    function o() {
      return (0, s2.zj)()[i];
    }
  }, 4483(e2, t2, n2) {
    "use strict";
    n2.d(t2, { IE: () => o, UA: () => r });
    var s2 = n2(40238);
    const i = "intercom-snippet__preview-personality-settings__instance-id";
    function r(e3) {
      (0, s2.yJ)(i, e3);
    }
    function o() {
      return (0, s2.zj)()[i];
    }
  }, 83158(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $R: () => r, xE: () => o });
    var s2 = n2(40238);
    const i = "intercom-snippet__fin-preview-settings__instance-id";
    function r(e3) {
      const t3 = o(), n3 = Object.assign({}, t3, e3);
      (0, s2.yJ)(i, n3);
    }
    function o() {
      return (0, s2.zj)()[i];
    }
  }, 88291(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      if ("string" != typeof e3) return false;
      if (0 === e3.length) return false;
      const t3 = e3.trim().toLowerCase();
      return [/^<!doctype\s+html/i, /^<html[\s>]/i, /^<\?xml[\s\S]*<html/i, /<head[\s>]/i, /<body[\s>]/i, /<meta[\s>]/i].some(((e4) => e4.test(t3)));
    }
    function i(e3) {
      return `Browser extension intercepted API request and returned HTML instead of JSON. Snippet: ${e3.substring(0, 100)}...`;
    }
    n2.d(t2, { N: () => s2, c: () => i });
  }, 81839(e2, t2, n2) {
    "use strict";
    var s2 = n2(35206);
    const i = ["image/gif", "image/jpeg", "image/png", "image/bmp", "image/x-icon"], r = (e3) => new Promise(((t3, n3) => {
      const s3 = new Image();
      s3.onload = () => t3(s3), s3.onerror = () => n3(new Error(`Failed to load image from URL: ${e3 || "unknown"}`)), s3.src = e3;
    })), o = (e3) => !!e3 && -1 !== i.indexOf(e3.type.toLowerCase());
    n2.d(t2, ["Ff", 0, (e3) => {
      e3 && r(e3).catch((() => {
      }));
    }, "SD", 0, o, "kn", 0, (e3) => new Promise(((t3, n3) => {
      if (o(e3) && (0, s2.I1)()) {
        const s3 = new FileReader();
        s3.onload = (s4) => {
          const i2 = new Image();
          i2.onload = () => t3(i2), i2.onerror = () => n3(new Error(`Failed to load image preview for file: ${e3?.name || "unknown"}`)), i2.src = s4.target?.result;
        }, s3.onerror = () => n3(new Error(`Failed to read file as data URL: ${e3?.name || "unknown"}`)), s3.readAsDataURL(e3);
      } else t3(void 0);
    }))]);
  }, 78653(e2, t2, n2) {
    "use strict";
    let s2 = "js-snippet";
    n2.d(t2, ["b", 0, (e3) => s2 = e3, "l", 0, () => s2]);
  }, 31401(e2, t2, n2) {
    "use strict";
    let s2 = "";
    n2.d(t2, ["H", 0, (e3) => s2 = e3, "J", 0, () => s2]);
  }, 61367(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["j", 0, () => !(!window.parent || !window.parent.intercomSettings || "tx2p130c" !== window.parent.intercomSettings?.app_id)]);
  }, 95565(e2, t2, n2) {
    "use strict";
    var s2 = n2(22979);
    const i = "intercom-snippet__intersection-mode";
    n2.d(t2, ["H", 0, () => "survey-preview" === s2.s.get(i) || "survey-local-preview" === s2.s.get(i), "t", 0, () => !!s2.s.get(i)]);
  }, 21141(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["Q", 0, (e3) => {
      if ("object" != typeof e3 || null === e3) return false;
      if ("[object Object]" !== Object.prototype.toString.call(e3)) return false;
      const t3 = Object.getPrototypeOf(e3);
      if (null === t3) return true;
      const n3 = Object.prototype.hasOwnProperty.call(t3, "constructor") && t3.constructor;
      if ("function" != typeof n3) return false;
      const s2 = n3.prototype;
      if ("object" != typeof s2 || null === s2) return false;
      if (!(n3 instanceof n3)) return false;
      const i = Function.prototype.toString, r = i.call(Object);
      return i.call(n3) === r;
    }]);
  }, 87681(e2, t2, n2) {
    "use strict";
    var s2 = n2(3298);
    const i = (e3, t3) => {
      if (t3 > 0) {
        const n3 = ((e4) => 1 === e4 ? (0, s2.Tl)("launcher_new_message_singular", { count: e4.toString() }) : (0, s2.Tl)("launcher_new_messages_plural", { count: e4.toString() }))(t3);
        return `${e3}, ${n3}`;
      }
      return e3;
    };
    n2.d(t2, ["j", 0, (e3, t3) => {
      const n3 = e3 ? (0, s2.Tl)("close_intercom_messenger") : (0, s2.Tl)("open_intercom_messenger");
      return e3 ? n3 : i(n3, t3);
    }, "q", 0, (e3, t3) => i(e3, t3)]);
  }, 3531(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      if ("undefined" != typeof structuredClone) return structuredClone(e3);
      if (null === e3 || "object" != typeof e3) return e3;
      if (e3 instanceof Date) return new Date(e3.getTime());
      if (Array.isArray(e3)) return e3.map(((e4) => s2(e4)));
      const t3 = {};
      for (const n3 in e3) Object.prototype.hasOwnProperty.call(e3, n3) && (t3[n3] = s2(e3[n3]));
      return t3;
    }
    n2.d(t2, { m: () => s2 });
  }, 4117(e2, t2, n2) {
    "use strict";
    function s2(e3, t3, n3 = {}) {
      let s3, i, r, o, a, c = 0;
      const { leading: d = false, trailing: u = true, maxWait: l } = n3;
      function p(t4) {
        if (void 0 === r) return a;
        const n4 = r;
        return c = t4, a = e3.apply(o, n4), a;
      }
      function h(e4) {
        const n4 = e4 - c, s4 = t3 - (e4 - (i || 0));
        return void 0 !== l ? Math.min(s4, l - n4) : s4;
      }
      function g(e4) {
        const n4 = e4 - (i || 0);
        return void 0 === i || n4 >= t3 || n4 < 0 || void 0 !== l && e4 - c >= l;
      }
      function m() {
        const e4 = Date.now();
        g(e4) ? f(e4) : s3 = setTimeout(m, h(e4));
      }
      function f(e4) {
        s3 = void 0;
        const t4 = u ? p(e4) : a;
        return r = o = void 0, t4;
      }
      function v(...e4) {
        const n4 = Date.now(), u2 = g(n4);
        if (r = e4, o = this, u2) {
          if (i = n4, void 0 === s3) return (function(e5) {
            c = e5, s3 = setTimeout(m, t3);
            const n5 = d ? p(e5) : a;
            return d && void 0 !== l && (r = o = void 0), n5;
          })(i);
          if (void 0 !== l) return clearTimeout(s3), s3 = setTimeout(m, t3), p(i);
        }
        return void 0 === s3 ? (i = n4, s3 = setTimeout(m, t3)) : void 0 === l && d && 0 !== c || (i = n4, clearTimeout(s3), s3 = setTimeout(m, h(n4))), a;
      }
      return v.cancel = function() {
        void 0 !== s3 && clearTimeout(s3), c = 0, r = i = o = s3 = void 0;
      }, v.flush = function() {
        return void 0 === s3 ? a : f(Date.now());
      }, v.pending = function() {
        return void 0 !== s3;
      }, v;
    }
    n2.d(t2, { s: () => s2 });
  }, 66838(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["I", 0, (e3) => null == e3 || ("string" == typeof e3 || Array.isArray(e3) ? 0 === e3.length : e3 instanceof Map || e3 instanceof Set ? 0 === e3.size : "object" != typeof e3 || 0 === Object.keys(e3).length)]);
  }, 92417(e2, t2, n2) {
    "use strict";
    function s2(e3, t3, n3 = "asc") {
      if (!e3 || 0 === e3.length) return [];
      const s3 = Array.isArray(t3) ? t3 : [t3], i = Array.isArray(n3) ? [...n3] : s3.map((() => n3));
      for (; i.length < s3.length; ) i.push("asc");
      return [...e3].sort(((e4, t4) => {
        for (let n4 = 0; n4 < s3.length; n4++) {
          const r = s3[n4], o = i[n4];
          let a, c;
          if ("function" == typeof r ? (a = r(e4), c = r(t4)) : (a = e4[r], c = t4[r]), null == a && null == c) continue;
          if (null == a) return 1;
          if (null == c) return -1;
          let d = 0;
          if (a < c ? d = -1 : a > c && (d = 1), 0 !== d) return "desc" === o ? -d : d;
        }
        return 0;
      }));
    }
    n2.d(t2, { M: () => s2 });
  }, 51006(e2, t2, n2) {
    "use strict";
    n2.d(t2, { n: () => i });
    var s2 = n2(4117);
    function i(e3, t3, n3 = {}) {
      const { leading: i2 = true, trailing: r = true } = n3;
      return (0, s2.s)(e3, t3, { leading: i2, trailing: r, maxWait: t3 });
    }
  }, 84990(e2, t2, n2) {
    "use strict";
    function s2(e3, t3) {
      const n3 = /* @__PURE__ */ new Map();
      return e3.filter(((e4) => {
        const s3 = "function" == typeof t3 ? t3(e4) : e4[t3];
        return !n3.has(s3) && (n3.set(s3, true), true);
      }));
    }
    n2.d(t2, { h: () => s2 });
  }, 45496(e2, t2, n2) {
    "use strict";
    n2.d(t2, { PJ: () => d, Kz: () => h, kx: () => u, YI: () => g, Sv: () => l });
    var s2 = n2(13709);
    const i = { button: function(e3) {
      return e3.action.id ? (e3.id = e3.action.id, delete e3.action.id, e3) : e3;
    }, input: function(e3) {
      return e3.action && e3.action.id ? (e3.id = e3.action.id, delete e3.action.id, e3) : e3;
    }, list: function(e3) {
      const t3 = e3.items.map(((e4) => {
        if (e4.action) {
          if (!e4.action.id) return e4;
          e4.id = e4.action.id, delete e4.action.id;
        }
        return e4;
      }));
      return e3.items = t3, e3;
    } };
    function r(e3) {
      return e3.components ? e3.components.map(((e4) => (function(e5) {
        const t3 = Object.assign({}, e5);
        return (i[e5.type] || (() => {
        }))(t3), t3;
      })(e4))) : [];
    }
    var o = n2(57880), a = n2(3531);
    const c = (e3) => e3 ? (0, o.A)(e3.toString()) : "", d = (e3, t3) => {
      switch (e3.type) {
        case "button":
          return `button-${c(e3.id)}`;
        case "text":
          return `text-${t3}-${c(e3.text)}`;
        case "input":
          return `input-${c(e3.id)}`;
        case "spacer":
          return `spacer-${t3}`;
        case "divider":
          return `divider-${t3}`;
        case "image":
          return `image-${t3}-${c(e3.url)}`;
        case "list":
          return `list-${e3.items.map(((e4) => c(e4.id))).join("-")}`;
        case "dropdown":
          return `dropdown-${c(e3.id)}`;
        case "single-select":
          return `single-select-${c(e3.id)}`;
        default:
          return `unknown-${t3}`;
      }
    }, u = (e3) => e3.state ? { uri: e3.uri, canvas: { id: "", content: e3.state } } : e3, l = (e3) => {
      const t3 = Object.assign({}, e3);
      var n3;
      return t3.canvas.content && (t3.canvas.content = "0.1" === (n3 = (0, a.m)(t3.canvas.content)).version ? n3 : n3.components ? { version: "0.1", components: r(n3) } : n3), t3.canvas.content?.components && (t3.canvas.content.components = t3.canvas.content.components.map(s2.K)), t3;
    }, p = (e3, t3, n3) => {
      const s3 = [];
      return e3.forEach(((e4) => {
        "list" === e4.type ? s3.push(...e4.items) : s3.push(e4);
      })), s3.find(((e4) => {
        const s4 = ((e5, t4) => t4 in e5 ? e5[t4] : void 0)(e4, t3);
        return s4 && (!n3 || s4 === n3);
      }));
    }, h = (e3, t3, n3) => !!p(e3, t3, n3), g = (e3, t3, n3 = true) => {
      const s3 = ((e4, t4) => p(e4, "id", t4))(t3, e3), i2 = m(s3, t3);
      if (!i2) return t3;
      const r2 = s3 && ("type" in (o2 = s3) ? o2.type : void 0);
      var o2;
      if (!s3 || !r2) return t3;
      const c2 = (0, a.m)(t3), d2 = i2.match(/\[(\d+)\]/g);
      if (!d2 || 0 === d2.length) return t3;
      let u2 = c2;
      for (let e4 = 0; e4 < d2.length - 1; e4++) {
        const n4 = u2[parseInt(d2[e4].slice(1, -1))];
        if (!n4 || !("type" in n4) || "list" !== n4.type) return t3;
        u2 = n4.items;
      }
      const l2 = u2[parseInt(d2[d2.length - 1].slice(1, -1))];
      return l2 ? ("item" === r2 ? ((e4) => "title" in e4 && "id" in e4)(l2) && (l2.loading = n3) : "button" === r2 ? "type" in l2 && "button" === l2.type && (l2.loading = n3) : "input" !== r2 && "dropdown" !== r2 && "single-select" !== r2 || !("type" in l2) || "input" !== l2.type && "dropdown" !== l2.type && "single-select" !== l2.type || (l2.saveState = n3 ? "saving" : "unsaved"), c2) : t3;
    }, m = (e3, t3) => {
      if (Array.isArray(t3)) for (let n3 = 0; n3 < t3.length; n3++) {
        const s3 = t3[n3];
        if (e3 === s3) return `[${n3}]`;
        const i2 = m(e3, s3);
        if (i2) return `[${n3}]` + i2;
      }
      else if ("list" === t3.type) {
        const n3 = t3.items;
        for (let t4 = 0; t4 < n3.length; t4++) {
          if (e3 === n3[t4]) return `[items][${t4}]`;
        }
      }
    };
  }, 34619(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Wl: () => g, _k: () => h });
    var s2 = n2(35206), i = n2(66838), r = n2(10081), o = n2(49974);
    let a = false, c = false, d = false, u = null, l = false, p = false;
    function h(e3, t3) {
      try {
        const n3 = f(), s3 = e3.parts[e3.parts.length - 1], i2 = s3?.author?.isBot;
        if (n3 || !i2 || !t3) return;
        (0, o.sq)("timeToFirstBotResponse", { duration_ms: Date.now() - Number(t3) }), m(true);
      } catch (e4) {
        (0, r.jP)(`Failure while recording trigger transition duration ${e4}`);
      }
    }
    function g(e3, t3, n3) {
      try {
        const s3 = p, i2 = e3.parts[e3.parts.length - 1], r2 = i2?.author?.isBot, a2 = Number(t3), c2 = Number(n3);
        if (s3 || !r2 || !t3 || Math.abs(c2 - a2) > 50) return void (p = true);
        (0, o.sq)("durationFromCreateConversationToOperatorReply", { duration_ms: Date.now() - a2 }), p = true;
      } catch (e4) {
        (0, r.jP)(`Failure while recording trigger transition duration ${e4}`);
      }
    }
    const m = (e3) => {
      l = e3;
    }, f = () => l;
    n2.d(t2, ["CD", 0, () => a, "JK", 0, (e3) => {
      a = e3;
    }, "OV", 0, (e3) => !!e3 && s2.Ay.messengerIsVisible(), "QB", 0, () => u, "UW", 0, (e3) => {
      if (!e3 || !e3.lastActiveAt) return;
      const t3 = /* @__PURE__ */ new Date();
      return Math.round((t3.getTime() - e3.lastActiveAt.getTime()) / 6e4);
    }, "Xz", 0, (e3) => {
      if (e3 && null != e3.isActive) return e3.isActive ? "active" : "away";
    }, "ZE", 0, (e3) => {
      d = e3;
    }, "h6", 0, (e3) => (0, i.I)(e3), "hn", 0, () => c, "i0", 0, (e3) => {
      u = e3;
    }, "pU", 0, () => d, "s5", 0, (e3) => !!e3 && !!e3[0] && "attachmentList" === e3[0].type, "vQ", 0, (e3) => {
      c = e3;
    }]);
  }, 21498(e2, t2, n2) {
    "use strict";
    var s2 = n2(36266);
    const i = () => {
      const e3 = (0, s2.mC)();
      return e3.innerWidth <= 450 || e3.innerWidth <= 900 && e3.innerHeight <= 450;
    };
    n2.d(t2, ["BW", 0, () => {
      try {
        i() && !window.parent.navigator.standalone && window.parent.scrollTo(0, 0);
      } catch (e3) {
      }
    }, "IS", 0, i, "rx", 0, () => {
      const e3 = (0, s2.mC)();
      return i() && e3.innerWidth > e3.innerHeight;
    }]);
  }, 7736(e2, t2, n2) {
    "use strict";
    n2.d(t2, { aT: () => o, ii: () => i });
    var s2 = n2(38883);
    function i(e3) {
      return "quick_reply" === e3.partType;
    }
    const r = /* @__PURE__ */ new Set(["post", "note", "link", "finThought", "generatedPlan", "carousel", "composite", "composableSearch", "calendarCard", "conversationRating", "handoverCta", "handoverContext", "notificationChannels", "attributeCollector", "pointer", "ticketCard", "ticketStatusUpdate", "mergedPrimaryConversation", "genericHandoff"]);
    function o(e3) {
      return "attribute_collector" === e3.partType;
    }
    const a = (e3) => "ticketStatusUpdate" === e3.messageType;
    n2.d(t2, ["A7", 0, (e3) => "handoverCta" === e3.messageType, "J_", 0, (e3) => (0, s2.xH)(e3.partType) || a(e3), "P5", 0, (e3) => "handoverContext" === e3.messageType, "hK", 0, (e3) => !(0, s2.xH)(e3.partType) && (!e3.messageType || !r.has(e3.messageType)), "k4", 0, a, "xM", 0, (e3) => "calendarCard" === e3.messageType]);
  }, 62948(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Z: () => o, l: () => r });
    var s2 = n2(40238);
    const i = "intercom-snippet__preview-mode-customization__instance-id";
    function r(e3) {
      (0, s2.yJ)(i, e3);
    }
    function o() {
      return (0, s2.zj)()[i] || {};
    }
  }, 84190(e2, t2, n2) {
    "use strict";
    n2.d(t2, { IR: () => o, UF: () => r });
    var s2 = n2(40238);
    const i = "intercom-snippet__preview-settings__instance-id";
    function r(e3) {
      (0, s2.yJ)(i, e3);
    }
    function o() {
      return (0, s2.zj)()[i];
    }
  }, 12455(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $: () => r, Z: () => c });
    var s2 = n2(49974), i = n2(33048);
    function r(e3, t3, n3, s3) {
      return o(a(e3, t3, n3, s3));
    }
    const o = function(e3) {
      let t3;
      return (...n3) => {
        const s3 = () => e3(...n3);
        return t3 = Promise.resolve(t3).then(s3, s3), t3;
      };
    }, a = function(e3, t3, n3, r2) {
      let o2 = 0, a2 = 0;
      return (...c2) => {
        const d = i.Ay.now();
        return d - a2 >= n3 && (o2 = 0, a2 = d), o2++, o2 <= t3 ? e3(...c2) : ((0, s2.oS)(`rate_limiting.${r2}`), (0, s2.sq)(`rate_limit_check_${r2}`, { rate_limited: true, rate_limit_count: n3 }, true), Promise.reject("rate_limited_update"));
      };
    };
    async function c(e3, t3 = {}) {
      const { maxRetries: n3 = 3, initialDelayMs: s3 = 500, maxDelayMs: i2 = 3e4, backoffMultiplier: r2 = 2, maxTimeoutMs: o2, shouldNotRetry: a2 } = t3, c2 = Date.now();
      let d, u = s3;
      for (let t4 = 0; t4 <= n3; t4++) {
        if (o2 && Date.now() - c2 >= o2) throw new Error(`Retry timeout exceeded after ${o2}ms`);
        try {
          return await e3();
        } catch (e4) {
          if (d = e4, a2 && a2(e4)) throw e4;
          if (t4 < n3) {
            const e5 = Math.min(u, i2);
            await new Promise(((t5) => setTimeout(t5, e5))), u *= r2;
          }
        }
      }
      throw d;
    }
  }, 32095(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["P", 0, (e3, t3 = 6e4, n3 = 0) => {
      let s2;
      const i = () => {
        s2 = [];
      }, r = (...i2) => {
        const r2 = e3(...i2), o = s2.findIndex(((e4) => e4.key === r2)), a = Date.now();
        if (o > -1) {
          if (!((e4, n4) => e4 - n4.createdAt > t3)(a, s2[o])) return true;
          s2.splice(o, 1);
        }
        return n3 > 0 && s2.length === n3 && s2.shift(), s2.push({ key: r2, createdAt: a }), false;
      };
      return r.reset = i, i(), r;
    }]);
  }, 26947(e2, t2, n2) {
    "use strict";
    var s2 = n2(7217), i = n2(10081), r = n2(88291);
    const o = "browser_extension_html_injection";
    n2.d(t2, ["E2", 0, (e3) => {
      if (e3) try {
        return JSON.parse(e3 instanceof Error ? e3.message : String(e3))?.errors[0]?.code;
      } catch (e4) {
        return;
      }
    }, "Ro", 0, o, "Yi", 0, (e3) => {
      const t3 = ((e4) => {
        if (e4 instanceof Error && "status" in e4 && "number" == typeof e4.status) return e4.status;
      })(e3);
      return e3 instanceof Error && void 0 !== t3 ? e3.message === `HTTP request failed with status ${t3}` ? e3 : e3.message : e3;
    }, "eR", 0, (e3) => e3 && e3[0].code, "s3", 0, (e3, t3) => {
      if (void 0 === e3) return null;
      if ("http_post_session_empty" === e3) return null;
      if ("rate_limited_update" === e3) return null;
      if ("string" == typeof e3 && (0, r.N)(e3)) {
        const n3 = (0, r.c)(e3);
        return (0, i.jP)(n3), t3 && (async function(e4, t4) {
          try {
            const n4 = e4.substring(0, 200);
            await (0, s2.wd)("Browser extension HTML injection detected", { "error.type": "html_injection", "error.endpoint": t4, "error.attack_type": "browser_extension_intercept" }, { html_snippet: n4, detection_timestamp: (/* @__PURE__ */ new Date()).toISOString() });
          } catch (e5) {
          }
        })(e3, t3), [{ code: o }];
      }
      try {
        return e3.errors || JSON.parse(e3).errors;
      } catch (t4) {
        const n3 = (function(e4) {
          let t5 = null;
          if ("string" == typeof e4) try {
            t5 = JSON.parse(e4);
          } catch {
            return -1 !== e4.indexOf('"type":"error.list"') || -1 !== e4.indexOf('"errors":[');
          }
          else "object" == typeof e4 && null !== e4 && (t5 = e4);
          return !(!t5 || "error.list" !== t5.type && !("errors" in t5));
        })(e3);
        if (n3) {
          const t5 = "string" == typeof e3 ? e3 : JSON.stringify(e3);
          (0, i.jP)(`API error response: ${t5}`);
        } else (0, i.jP)(e3), (0, s2.l2)(e3);
        return;
      }
    }]);
  }, 68762(e2, t2, n2) {
    "use strict";
    var s2 = n2(45588), i = n2(26703);
    const r = ["/loading", `/${i.Ij.id}/conversation/trigger-screen`], o = (e3) => `/${i.Ij.id}/conversation/${e3}`, a = (e3) => {
      const t3 = (0, s2.B6)({ path: `/${i.Ij.id}/conversation/:conversationId`, end: false }, e3), n3 = t3?.params?.conversationId;
      return n3?.length ? "new" === n3 || "trigger-screen" === n3 ? null : n3 : null;
    }, c = (e3) => !!a(e3), d = (e3) => !!(0, s2.B6)(`/${i.Ij.id}/conversation/new`, e3);
    n2.d(t2, ["Nq", 0, o, "Om", 0, a, "bx", 0, (e3) => !!e3 && -1 !== r.indexOf(e3), "c6", 0, (e3) => d(e3) ? "new-conversation" : c(e3) ? "conversation" : ((e4) => (0, s2.B6)(`/${i.Ij.id}`, e4))(e3) ? "conversations" : "home-screen", "fP", 0, d, "km", 0, (e3) => `${o(e3)}/overview`, "sB", 0, c]);
  }, 17777(e2, t2, n2) {
    "use strict";
    var s2 = n2(87133);
    n2.d(t2, ["a", 0, (e3, t3) => {
      if (!e3) return;
      let n3 = (0, s2.CH)(e3)[t3];
      if (!n3) {
        const s3 = e3.toString();
        if (!s3) return;
        const i = new RegExp(`${t3}=(\\d+)`, "i"), r = s3.match(i);
        r && (n3 = r[1]);
      }
      return !n3 || n3.match(/^\d+$/) ? n3 : void 0;
    }]);
  }, 11388(e2, t2, n2) {
    "use strict";
    n2.d(t2, { O: () => i });
    var s2 = n2(21141);
    const i = (e3) => {
      if (!(0, s2.Q)(e3)) return e3;
      const t3 = {};
      return Object.entries(e3).forEach((([e4, n3]) => {
        let s3 = i(n3);
        var r;
        Array.isArray(s3) && (s3 = s3.map(((e5) => i(e5)))), t3[r = e4, r.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/([a-z])([0-9])/g, "$1_$2").replace(/([0-9])([a-zA-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase()] = s3;
      })), t3;
    };
  }, 51139(e2, t2, n2) {
    "use strict";
    var s2 = n2(22979);
    const i = "salesforce-messaging-client-state", r = (e3) => `salesforce-messaging-client-state-${e3}`, o = (e3, t3) => `salesforce-messaging-client-state-${e3}-${t3}`, a = (e3) => {
      const t3 = s2.L.get(i);
      !s2.L.get(r(e3)) && t3 && (s2.L.set(r(e3), t3), s2.L.remove(i));
    };
    n2.d(t2, ["Sm", 0, (e3, t3) => (a(e3), t3 ? s2.L.get(o(e3, t3)) : s2.L.get(r(e3))), "Wo", 0, o, "bx", 0, (e3) => {
      const t3 = { name: e3?.name || null, salesforce_identity_token: e3?.salesforce_identity_token || void 0 };
      return e3?.customAttributes?.salesforce_identity_token && (t3.salesforce_identity_token = e3.customAttributes.salesforce_identity_token.toString()), t3;
    }, "do", 0, (e3) => `salesforce-messaging-heartbeat-${e3}`, "el", 0, r, "vq", 0, "salesforce-messaging-active-tab-id"]);
  }, 22979(e2, t2, n2) {
    "use strict";
    var s2 = n2(35206);
    const i = "intercom.", r = (e3) => ({ get: (t3) => {
      try {
        return e3.getItem(`${i}${t3}`);
      } catch (e4) {
        return null;
      }
    }, set: (t3, n3) => {
      try {
        e3.setItem(`${i}${t3}`, n3?.toString() || "");
      } catch (e4) {
      }
    }, remove: (t3) => {
      try {
        e3.removeItem(`${i}${t3}`);
      } catch (e4) {
      }
    }, clear: () => {
      try {
        e3.clear();
      } catch (e4) {
      }
    } }), o = s2.Ay.hasLocalStorageSupport() ? r(localStorage) : { get: () => null, set: () => {
    }, remove: () => {
    }, clear: () => {
    } }, a = s2.Ay.hasSessionStorageSupport() ? r(sessionStorage) : { get: () => null, set: () => {
    }, remove: () => {
    }, clear: () => {
    } };
    n2.d(t2, ["L", 0, o, "s", 0, a]);
  }, 59120(e2, t2, n2) {
    "use strict";
    n2.d(t2, { L: () => d, v: () => u });
    var s2 = n2(4605), i = n2(27656);
    let r, o = [];
    const a = () => {
      const e3 = o;
      return o = [], void 0 !== r && clearTimeout(r), r = void 0, e3;
    }, c = () => {
      const e3 = a();
      e3.forEach((({ dispatch: e4, conversationId: t3, part: n3 }) => e4((0, s2.$Z)({ conversationId: t3, part: n3 })))), e3[e3.length - 1]?.dispatch((0, i.bE)("ConversationPartToken"));
    };
    function d() {
      a();
    }
    function u(e3, t3) {
      o.push(Object.assign({}, t3, { dispatch: e3 })), 0 === t3.part.tokenSequenceIndex || o.length >= 200 ? c() : r ??= setTimeout(c, 16);
    }
  }, 77234(e2, t2, n2) {
    "use strict";
    var s2 = n2(27269), i = n2(88333), r = n2(17833), o = n2.n(r), a = n2(97160), c = n2.n(a);
    const d = o()("surveys:debug");
    n2.d(t2, ["EJ", 0, (e3, t3) => e3.length <= t3 ? e3 : `${e3.slice(0, t3)}...`, "Sc", 0, d, "bG", 0, { large: "661px", medium: "556px", small: "477px" }, "dd", 0, (e3) => null != e3 && -1 !== Object.values(i.h3).indexOf(e3), "jw", 0, { container: { default: "660px", withSender: "716px" }, wrapper: { default: "484px", withSender: "540px" } }, "km", 0, (e3, t3) => {
      if (!e3) return [];
      return e3.reduce(((e4, n3, s3) => {
        const i2 = Math.floor(s3 / t3);
        return e4[i2] || (e4[i2] = []), e4[i2].push(n3), e4;
      }), []);
    }, "rQ", 0, ({ backgroundColor: e3, buttonColor: t3 }) => {
      const n3 = "#D22628", i2 = "#222", r2 = "#FFFFFF";
      t3 || (t3 = i2), e3 || (e3 = r2);
      const o2 = c()({ primaryColor: t3, secondaryColor: e3, darkenAmount: 20 });
      return { backgroundColor: e3, buttonColor: t3, backgroundTextColor: "dark" === o2.secondary_type ? r2 : i2, buttonTextColor: o2.primary_on_white_contrast > 1.6 ? r2 : i2, isBackgroundColorLight: "light" === o2.secondary_type, isButtonColorLight: "light" === o2.primary_type, buttonColorHover: o2.button_background_color_hover, buttonColorActive: o2.button_background_color_active, bannerErrorText: (0, s2.Sl)(n3, e3) > 3 ? n3 : r2, progressBarBackground: (0, s2.vf)(t3, 0.25), progressBarOverlay: "light" === o2.primary_type ? (0, s2.vf)("#222", 0.2) : "#00000000", grayBackgroundTextColor: i2, grayBackground: "#F1F1F1", grayBackgroundActive: "#D7D7D7", grayBackgroundHover: "#BEBEBE" };
    }, "yO", 0, (e3) => ({ theme: t3 }) => {
      if (t3) return t3.surveyColorPalette[e3];
    }]);
  }, 95879(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      if ("light" === e3 || "dark" === e3) return e3;
      if ("system" === e3 && "undefined" != typeof window && window.matchMedia) try {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      } catch (e4) {
        return "light";
      }
      return "light";
    }
    function i(e3, t3 = false) {
      return t3 || "dark" === e3 ? "contrast-ratio-4.5" : "luminance";
    }
    n2.d(t2, { l: () => s2, y: () => i });
  }, 73557(e2, t2, n2) {
    "use strict";
    n2.d(t2, { BT: () => u, JN: () => c, cR: () => p, fd: () => d, qY: () => l });
    var s2 = n2(7290), i = n2(3298), r = n2(39786);
    const o = { [s2.S5.submitted]: { key: "tickets_status_submitted" }, [s2.S5.inProgress]: { key: "tickets_status_in_progress" }, [s2.S5.waiting]: { key: "tickets_status_waiting_on_you" }, [s2.S5.resolved]: { key: "tickets_status_resolved" } }, a = { [s2.S5.submitted]: { key: "tickets_status_description_well_pick_up_soon" }, [s2.S5.inProgress]: { key: "tickets_status_description_working_on" }, [s2.S5.waiting]: { key: "tickets_status_description_more_info" }, [s2.S5.resolved]: { key: "tickets_status_description_completed" } };
    function c(e3) {
      return (0, i.Tl)(o[e3].key);
    }
    function d({ status: e3, statusLabel: t3 }) {
      if (t3) return t3;
      return -1 !== Object.values(s2.S5).indexOf(e3) ? c(e3) : e3;
    }
    function u(e3, t3 = "ticket") {
      return (0, i.Tl)((0, r.S)(a[e3].key, t3));
    }
    function l(e3) {
      switch (e3) {
        case s2.S5.submitted:
        case s2.S5.inProgress:
          return "inProgressFill";
        case s2.S5.waiting:
          return "waitingOnYouFill";
        case s2.S5.resolved:
          return "onlineFill";
        default:
          return "primaryColor";
      }
    }
    function p(e3) {
      switch (e3) {
        case s2.S5.submitted:
        case s2.S5.inProgress:
          return "TicketDefault";
        case s2.S5.waiting:
          return "TicketWaitingOnYou";
        case s2.S5.resolved:
          return "TicketResolved";
        default:
          return "TicketDefault";
      }
    }
  }, 39786(e2, t2, n2) {
    "use strict";
    var s2 = n2(3298);
    n2.d(t2, ["S", 0, (e3, t3) => {
      const n3 = `${e3}_case`;
      return "case" === t3 && (0, s2.yt)()[(0, s2.JK)()]?.[n3] ? n3 : e3;
    }]);
  }, 87799(e2, t2, n2) {
    "use strict";
    n2.d(t2, { ZQ: () => o, a2: () => a, sq: () => c, vn: () => u, wo: () => d });
    var s2 = n2(3298), i = n2(33048), r = n2(26703);
    function o(e3) {
      return null === e3 ? null : Array.isArray(e3) ? e3 : "object" == typeof e3 && !Array.isArray(e3) && "label" in e3 ? e3.label.toString() : e3.toString();
    }
    function a(e3, t3) {
      const n3 = (0, s2.JK)();
      switch (t3) {
        case "datetime":
          return (0, i.kU)(parseInt(e3))?.toLocaleString(n3, { dateStyle: "long", timeStyle: "short" });
        case "boolean":
          return "true" === e3 ? (0, s2.Tl)("attribute_collector_positive") : (0, s2.Tl)("attribute_collector_negative");
        default:
          return e3;
      }
    }
    function c(e3, t3 = false) {
      const n3 = `/${r.Ij.id}/tickets/${e3}`;
      return t3 ? `${n3}?submitted=true` : n3;
    }
    function d(e3, t3) {
      let n3 = `/${r.Ij.id}/tickets/create/${e3.toString()}`;
      return t3 && (n3 = `${n3}?conversationId=${t3}`), n3;
    }
    function u(e3) {
      return !e3 || !e3.sharing || !e3.sharing.canJoin;
    }
  }, 1108(e2, t2, n2) {
    "use strict";
    var s2 = n2(17833);
    const i = n2.n(s2)()("debug:tooltips");
    n2.d(t2, ["n", 0, { backgroundColor: "#FFFFFF", buttonColor: null, fontColor: "#222222" }, "v", 0, i]);
  }, 84382(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $F: () => findAndValidateInputField, CZ: () => c, EJ: () => p, L2: () => d, k7: () => l, tT: () => DelayedNodeVisibilityCheck });
    var s2 = n2(32350), i = n2(51006), r = n2(17833), o = n2.n(r), a = n2(22979);
    function c(e3) {
      const t3 = "tour_triggered_from_url", n3 = a.s.get(t3), s3 = n3 ? JSON.parse(n3) : null;
      if (s3) {
        const n4 = s3.indexOf(e3.toString());
        -1 !== n4 && (s3.splice(n4, 1), a.s.set(t3, JSON.stringify(s3)));
      }
    }
    function d(e3, t3) {
      return t3.hostname === e3.hostname && t3.pathname === e3.pathname && t3.hash === e3.hash;
    }
    const u = (e3) => e3.replace(/[\u200B-\u200D\uFEFF]/g, "");
    class findAndValidateInputField {
      constructor(e3, t3) {
        this.elements = void 0, this.callback = void 0, this.destroyed = void 0, this.validateInputs = () => {
          let e4 = true;
          this.elements.forEach(((t4) => {
            const n4 = "type" in t4 ? t4.type : "";
            "checkbox" !== n4 && "radio" !== n4 && this.elementHasEmptyValue(t4) && (e4 = false);
          })), this.onChange(e4);
        }, this.callback = t3, this.destroyed = false, this.elements = [];
        const n3 = (0, s2.fo)(window.parent.document, e3);
        if (n3) {
          const e4 = n3.tagName.toLowerCase(), t4 = "input" === e4 || "textarea" === e4 || "select" === e4 || n3.isContentEditable;
          this.elements = t4 ? [n3] : Array.from(n3.querySelectorAll("input, textarea, select, div[contenteditable]"));
        }
      }
      onChange(e3) {
        this.destroyed || this.callback(e3);
      }
      destroy() {
        this.destroyed = true, this.removeListeners();
      }
      elementHasEmptyValue(e3) {
        return "select" === e3.tagName.toLowerCase() ? !u(e3.options[e3.selectedIndex].value) : e3.isContentEditable ? !u(e3.innerText || "") : !u(e3.value);
      }
      addListeners() {
        this.elements.forEach(((e3) => {
          "select" === e3.tagName.toLowerCase() ? e3.addEventListener("change", this.validateInputs) : e3.addEventListener("input", this.validateInputs);
        }));
      }
      removeListeners() {
        this.elements.forEach(((e3) => {
          "select" === ("type" in e3 ? e3.type : "") ? e3.removeEventListener("change", this.validateInputs) : e3.removeEventListener("input", this.validateInputs);
        }));
      }
      run() {
        if (!this.elements.length) return this.callback(true);
        this.validateInputs(), this.addListeners();
      }
    }
    const l = o()("tours:debug");
    class DelayedNodeVisibilityCheck {
      constructor(e3, t3, n3, s3, r2 = false) {
        this.selector = void 0, this.timeoutValue = void 0, this.callback = void 0, this.failOnlyOnTimeout = void 0, this.resolved = void 0, this.timeout = void 0, this.waitTimeout = void 0, this.document = void 0, this.observer = void 0, this.selector = e3, this.timeoutValue = t3, this.document = window.parent.document, this.callback = s3, this.failOnlyOnTimeout = r2, this.resolved = false, this.observer = new MutationObserver((0, i.n)(this._check.bind(this), 200)), this.waitTimeout = setTimeout((() => {
          this._initObserver(), this._startTimer(), this._check();
        }), n3 || 0);
      }
      _initObserver() {
        this.document.body && this.observer.observe(this.document.body, { attributes: true, childList: true, subtree: true });
      }
      _resolve(e3) {
        this.resolved || (this.resolved = true, this.callback(e3), this.cancel());
      }
      _check() {
        if (this.resolved) return;
        const e3 = (0, s2.fo)(this.document, this.selector);
        (0, s2.nf)(e3) ? this._resolve(true) : this.failOnlyOnTimeout || this.callback(false);
      }
      _startTimer() {
        (this.timeoutValue || 0 === this.timeoutValue) && (this.timeout = setTimeout((() => {
          if (this.failOnlyOnTimeout) {
            const e3 = (0, s2.fo)(this.document, this.selector);
            this._resolve(Boolean((0, s2.nf)(e3)));
          } else this._resolve(false);
        }), this.timeoutValue));
      }
      cancel() {
        this.observer.disconnect(), this.timeout && clearTimeout(this.timeout), this.waitTimeout && clearTimeout(this.waitTimeout);
      }
    }
    const p = (e3, t3) => e3.length <= t3 ? e3 : `${e3.slice(0, t3)}...`;
  }, 91641(e2, t2, n2) {
    "use strict";
    var s2 = n2(35206);
    const i = 104857600;
    n2.d(t2, ["W$", 0, (e3) => {
      const t3 = (e3 = e3 || "").match(/[^\x00-\x7F]/);
      if (!e3 || s2.Ay.isSafari() && t3) {
        const t4 = e3.split(".");
        e3 = `File${(/* @__PURE__ */ new Date()).getTime()}`, t4.length > 1 && (e3 += `.${t4[t4.length - 1]}`);
      }
      return e3;
    }, "a4", 0, (e3) => e3?.features?.asanaLimitUploadsTo5mb ? 5242880 : i, "uB", 0, i, "v0", 0, (e3) => e3?.features?.asanaLimitUploadsTo5mb ? 5 : 100]);
  }, 86979(e2, t2, n2) {
    "use strict";
    var s2 = n2(35206), i = n2(49243), r = n2(10081), o = n2(25115);
    const a = /^(?:https?:|mailto:|tel:|intercom:|#)/i, c = Object.freeze({ LINK_CARD: "LINK_CARD", MAILTO: "MAILTO", ARTICLE: "ARTICLE", INTERCOM: "INTERCOM", EXTERNAL: "EXTERNAL" });
    let d = null;
    const u = (e3) => {
      if (!(0, o.vJ)(e3, a) && !p(e3)) return;
      const t3 = parent.window.open(e3, "_blank", "noopener");
      t3 && (t3.opener = null);
    }, l = (e3) => {
      let t3;
      try {
        t3 = new URL(e3);
      } catch (e4) {
        return false;
      }
      return "intercom:" === t3.protocol;
    }, p = (e3) => /^(?:\/(?!\/)|\.\.?\/)/.test(((e4) => e4.replace(/^[\u0000-\u0020]+|[\u0000-\u0020]+$/g, "").replace(/[\t\n\r]/g, "").replace(/\\/g, "/"))(e3)), h = (e3, t3) => ((e4) => (/\bintercom-link-card\b/.test(e4.className), false))(e3) ? c.LINK_CARD : (0, o.B5)(t3) ? c.MAILTO : ((e4) => !(e4.getAttribute("data-link-type") !== i.h || !e4.getAttribute("data-link-id")))(e3) ? c.ARTICLE : l(t3) ? c.INTERCOM : c.EXTERNAL, g = (e3) => {
      const t3 = new RegExp(/v1\/(.*)+\/([0-9]+)-?([0-9]+)?/i).exec(e3);
      if (!t3) return void (0, r.jP)(`Intercom protocol handler: Invalid URL format. Expected: intercom://show/v1/{type}/{id} or intercom://start/v1/{type}/{id}, got: ${e3}`);
      const [, n3, s3, i2] = t3;
      let o2;
      switch (n3) {
        case "survey":
          o2 = "startSurvey";
          break;
        case "checklist":
          o2 = "startChecklist";
          break;
        case "tour":
          o2 = "startTour";
          break;
        case "article":
          o2 = "showArticle";
          break;
        case "news":
          o2 = "showNews";
          break;
        case "conversation":
          o2 = "showConversation";
          break;
        default:
          return;
      }
      const a2 = window.parent, { Intercom: c2 } = a2;
      if (c2 && "function" == typeof c2) "checklist" !== n3 && "conversation" !== n3 && c2("hide"), "article" === n3 ? c2(o2, s3, i2) : c2(o2, s3);
      else {
        const t4 = void 0 === a2.Intercom ? "window.parent.Intercom is undefined" : `window.parent.Intercom is ${typeof a2.Intercom}, expected function`;
        (0, r.jP)(`Intercom protocol handler: Intercom API not available on parent window. URL: ${e3}, Type: ${n3}, ID: ${s3}, Reason: ${t4}`);
      }
    }, m = async (e3) => {
      "fetch" in window && await fetch(e3, { mode: "no-cors", keepalive: true }).catch((() => {
      }));
    }, f = (e3) => null != e3 && "" !== e3, v = () => s2.Ay.isElectron() || s2.Ay.isNativeMobile() || s2.Ay.isIOSFirefox();
    n2.d(t2, ["CV", 0, g, "Fe", 0, (e3) => {
      const t3 = e3.getAttribute("href") || "", n3 = e3.getAttribute("data-via"), s3 = n3 && (0, o.vJ)(n3, a) ? n3 : t3, i2 = window.parent, { Intercom: r2 } = i2;
      switch (h(e3, t3)) {
        case c.LINK_CARD:
        case c.MAILTO:
          return false;
        case c.ARTICLE:
          return r2?.("showArticle", e3.getAttribute("data-link-id") || void 0), true;
        case c.INTERCOM:
          return e3.removeAttribute("target"), g(t3), s3 !== t3 && m(s3), true;
        case c.EXTERNAL:
          return s3 !== t3 && m(s3), p(t3) || e3.setAttribute("href", s3), e3.setAttribute("target", "_blank"), false;
      }
    }, "Zk", 0, (e3) => {
      if (f(e3)) if (l(e3)) g(e3);
      else {
        if (!(0, o.vJ)(e3, a) && !p(e3)) return;
        v() ? null == d || d.closed ? (d = window.open(e3, "popup,width=510,height=500"), d && (d.opener = null)) : d.focus() : null == d || d.closed ? (d = window.open(e3, "VideoCallPopup", "width=510, height=500"), d && (d.opener = null)) : d.focus();
      }
    }, "bB", 0, (e3) => {
      if (f(e3)) if (l(e3)) g(e3);
      else {
        if (!(0, o.vJ)(e3, a) && !p(e3)) return;
        if (v()) {
          const t3 = window.open(e3);
          t3 && (t3.opener = null);
        } else u(e3);
      }
    }, "re", 0, u]);
  }, 25115(e2, t2, n2) {
    "use strict";
    n2.d(t2, { PV: () => I, xH: () => r });
    var s2 = n2(36266);
    const i = ["password", "passwd", "secret", "api_key", "apikey", "access_token", "auth_token", "credentials", "mysql_pwd", "stripetoken", "token"];
    function r(e3) {
      if (!e3) return e3;
      let t3 = e3;
      return i.forEach(((e4) => {
        t3 = o(t3, e4, "***");
      })), t3;
    }
    const o = (e3, t3, n3) => e3.replace(new RegExp("([?&#]" + t3 + "=)[^&#]*", "gi"), "$1" + n3), a = /^https?:\/\//i, c = /^[a-z][a-z0-9+.-]*:(?![\d/])/i, d = /^[a-z0-9_¡-￿](?:[a-z0-9_¡-￿-]*[a-z0-9_¡-￿])?$/i, u = /[\u034f\u17b4\u17b5\u180b-\u180d\ufe00-\ufe0f\u00ad\u115f\u1160\u180e\u200b\u2060-\u2064\u206a-\u206f\u3164\ufeff\uffa0]/, l = /^xn--/i, p = /[^\0-\x7f]/, h = /^\d+$/, g = /^(?:0|[1-9]\d{0,2})$/, m = /^[0-9a-f]{1,4}$/i;
    let f;
    const v = () => {
      if (void 0 === f) try {
        f = "a.example" === new URL("https://a.example").hostname;
      } catch {
        f = false;
      }
      return f;
    }, y = (e3) => {
      const t3 = e3.split(".");
      return 4 === t3.length && t3.every(((e4) => g.test(e4) && Number(e4) <= 255));
    }, _ = (e3) => {
      if ("[" === e3.charAt(0)) return "]" === e3.charAt(e3.length - 1) && ((e4) => {
        const t4 = e4.split("::");
        if (t4.length > 2) return false;
        let n3 = [];
        t4.forEach(((e5) => {
          "" !== e5 && (n3 = n3.concat(e5.split(":")));
        }));
        let s3 = n3.length;
        const i2 = n3[s3 - 1];
        if (void 0 !== i2 && -1 !== i2.indexOf(".")) {
          if (!y(i2)) return false;
          n3 = n3.slice(0, -1), s3 += 1;
        }
        return !!n3.every(((e5) => m.test(e5))) && (2 === t4.length ? s3 < 8 : 8 === s3);
      })(e3.slice(1, -1));
      const t3 = e3.split(".");
      return t3.length > 2 && "" === t3[t3.length - 1] && t3.pop(), !(t3.length < 2) && (!!t3.every(((e4) => d.test(e4) && !u.test(e4))) && (!(!v() && p.test(e3)) && (!h.test(t3[t3.length - 1]) || y(t3.join(".")))));
    }, b = /[/\\?#]/, S = (e3) => {
      const t3 = e3.trim();
      return a.test(t3) ? t3 : `https://${t3}`;
    }, w = (e3) => {
      if (!e3) return false;
      try {
        const t3 = new URL(e3);
        return "http:" === t3.protocol || "https:" === t3.protocol;
      } catch (e4) {
        return false;
      }
    };
    function I(e3) {
      if (!e3 || "string" != typeof e3) return e3;
      try {
        const t3 = new URL(e3);
        return `${t3.origin}${t3.pathname}`;
      } catch (t3) {
        return e3.split("?")[0].split("#")[0];
      }
    }
    n2.d(t2, ["A8", 0, w, "B5", 0, (e3) => /^mailto:/i.test(e3.trim()), "Bm", 0, /^(?:https?:|mailto:|tel:|intercom:|\/|#)/i, "OH", 0, (e3) => {
      const t3 = e3.trim();
      if ("" === t3 || /\s/.test(t3)) return false;
      const n3 = a.test(t3), s3 = n3 ? t3.replace(a, "") : t3, i2 = -1 !== s3.split(/[/?#]/)[0].indexOf("@");
      if (!n3 && (c.test(t3) || i2)) return false;
      const { host: r2, port: o2 } = ((e4) => {
        const t4 = e4.split(b)[0], n4 = t4.slice(t4.lastIndexOf("@") + 1);
        if ("[" === n4.charAt(0)) {
          const e5 = n4.indexOf("]");
          if (-1 === e5) return { host: "", port: "" };
          const t5 = n4.slice(e5 + 1);
          return "" !== t5 && ":" !== t5.charAt(0) ? { host: "", port: "" } : { host: n4.slice(0, e5 + 1), port: t5.slice(1) };
        }
        const [s4, ...i3] = n4.split(":");
        return { host: s4, port: i3.join(":") };
      })(s3);
      return !!("" === o2 || h.test(o2) && Number(o2) <= 65535) && (_(r2) && ((e4, t4) => {
        if (!v()) return true;
        let n4;
        try {
          n4 = new URL(e4).hostname;
        } catch {
          return false;
        }
        if ("" === n4) return false;
        if ("[" === t4.charAt(0)) return true;
        const s4 = t4.toLowerCase().split("."), i3 = n4.toLowerCase().split(".");
        return s4.length === i3.length && s4.every(((e5, t5) => i3[t5] === e5 || p.test(e5) && l.test(i3[t5])));
      })(S(t3), r2));
    }, "T7", 0, (e3) => new Error(`Invalid URL protocol. Only http:// and https:// are supported for XMLHttpRequest. URL: ${e3}`), "U8", 0, (e3) => {
      if (!e3 || "string" != typeof e3) return true;
      try {
        return new URL(e3), w(e3);
      } catch (e4) {
        return true;
      }
    }, "Um", 0, () => (0, s2.KQ)()?.host, "eF", 0, (e3) => {
      const t3 = e3.trim();
      if (!/^https?:\/\/\S+$/i.test(t3)) return false;
      try {
        return "" !== new URL(t3).hostname;
      } catch {
        return false;
      }
    }, "tI", 0, S, "vJ", 0, (e3, t3 = /^https?:\/\//i) => t3.test(e3.trim()), "x8", 0, () => (0, s2.KQ)()?.href]);
  }, 38883(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["B9", 0, (e3) => /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(e3), "HV", 0, (e3) => {
      if (e3) return e3[e3.length - 1];
    }, "qE", 0, (e3, t3, n3) => Math.min(n3, Math.max(e3, t3)), "xH", 0, (e3) => "participant_added" === e3 || "participant_removed" === e3 || "article_feedback_requested" === e3 || "temporary_expectations" === e3 || "merged_primary_conversation" === e3 || "teammate_joined" === e3, "zu", 0, (e3) => Object.keys(e3).map(((t3) => e3[t3]))]);
  }, 71444(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Nz: () => c, ZH: () => d, u5: () => o, ut: () => a });
    var s2 = n2(40238);
    const i = "intercom-snippet__workflow-preview__instance-id", r = "intercom-snippet__workflow-preview__profile-version-id";
    function o(e3) {
      (0, s2.yJ)(i, e3 ?? null);
    }
    function a() {
      return (0, s2.zj)()[i];
    }
    function c(e3) {
      (0, s2.yJ)(r, e3 ?? null);
    }
    function d() {
      return (0, s2.zj)()[r];
    }
  }, 41609(e2, t2, n2) {
    "use strict";
    var s2 = n2(97965), i = n2(15452);
    const r = s2.wA, o = s2.d4, a = i.zD.withTypes();
    n2.d(t2, ["GV", 0, o, "S4", 0, a, "jL", 0, r]);
  }, 3298(e2, t2, n2) {
    "use strict";
    n2.d(t2, { JK: () => h, Tl: () => m, Vf: () => _, id: () => y, xS: () => p, yt: () => g });
    var s2 = n2(98616), i = n2(26765);
    const r = async (e3, t3) => {
      if ("undefined" == typeof jest || "true" === process.env.TEST_SENTRY) try {
        const { logMessage: s3, addTag: i2 } = await Promise.all([n2.e(7872), n2.e(3326)]).then((() => n2(2637)));
        t3 && Object.entries(t3).forEach((([e4, t4]) => {
          i2(e4, t4);
        })), s3(e3);
      } catch (e4) {
      }
    }, o = ["ar", "az-AZ", "bg", "bn", "bs", "ca", "cs", "da", "de", "de-form", "el", "en", "es", "et", "fa-IR", "fi", "fr", "fr-CA", "he", "hi", "hr", "hu", "hy", "id", "it", "ja", "ka", "ko", "lt", "lv", "mn", "ms", "nb", "ne", "nl", "pl", "pt", "pt-BR", "ro", "ru", "si", "sk", "sl", "sr", "sv", "sw", "ta", "th", "tl", "tr", "uk", "ur", "uz", "vi", "zh-CN", "zh-TW"], a = ["ar", "he", "fa-IR"], c = { en: i };
    let d = c, u = "en";
    const l = (e3, t3) => e3 && e3.replace(/{([\s\S]+?)}/g, ((e4, n3) => t3[n3])), p = async (e3) => {
      if (-1 !== o.indexOf(e3)) {
        if (!c[e3]) try {
          const t3 = await (0, s2.A)({ promise: () => n2(63368)(`./${e3}.json`).then(((e4) => e4.default)) });
          c[e3] = t3;
        } catch (t3) {
          return r(`Failed to load locale '${e3}': ${t3}`), c.en || (c.en = i), d.en || d !== c && (d = Object.assign({}, d, { en: c.en })), void (u = "en");
        }
        d !== c && !d[e3] && c[e3] && (d = Object.assign({}, d, { [e3]: c[e3] })), u = e3;
      }
    }, h = () => u, g = () => d, m = (e3, t3) => {
      const n3 = d[u];
      if (!n3) return r(`Unknown locale '${u}'`), "";
      const s3 = n3[e3];
      if (!s3) {
        r(`Unknown key '${e3}' in locale '${u}'`, { "i18n.missing": `${e3}_in_${u}`, "i18n.key": e3, "i18n.locale": u, "i18n.error_type": "missing_key" });
        const n4 = d.en || {};
        return l(n4[e3], t3) || "";
      }
      try {
        return l(s3, t3);
      } catch (t4) {
        return r(`Interpolation failed for key '${e3}' in locale '${u}'`), "";
      }
    }, f = o, v = (e3) => -1 !== f.indexOf(e3), y = (e3) => {
      if (!e3) return;
      if (v(e3)) return e3;
      const t3 = e3.split("-")[0];
      return v(t3) ? t3 : void 0;
    }, _ = (e3) => -1 !== a.indexOf(e3);
  }, 23756(e2, t2, n2) {
    "use strict";
    const s2 = { hideComposer: false, hideIntercomLink: false, hideClassicHeader: false, hideCloseButton: false, forceLauncher: false, hideLauncherWhenOpen: false, alwaysVisible: false, conversationOnly: false, planAwareRouting: false, muteSound: false, splitTableBlocks: true, disableVideoAutoplay: false, openArticleSourcesInNewTab: false, streamingTableReveal: false, supportsFinVoiceCall: true, spotlightMetricsTag: false, messengerLayoutMetricsTag: "classic", opensDirectlyIntoConversation: false, hideExpandButton: false, hideTableExpandButton: false, hideChromeHeader: false, autoExpandCarouselItems: false, hideRealtimeStatusBanner: false, closeComposerOnConversationEnd: false, inlineFooterNotice: false, pinFooterNotice: false, markConversationReadOnVisible: false, spotlightNotificationPath: false, hideTeamIntro: false, hideSpecialNotice: false, hideTicketChrome: false, ticketPillReturnsToConversation: false, sideBySideCardLayout: false, spotlightSheetHeader: false, deferViewMetricUntilVisible: false, restrictComposerInputWhenDisabled: false, composerOwnsMobileKeyboardScroll: false, showCollapsedExpiredCalendarCard: false, spotlightPrivacyNoticeFooter: false, hasShrinkedComposerState: false, suppressLauncherUnreadBadge: false, suppressChromeGradient: false, suppressClassicNudge: false, shellVisibilityFollowsHostState: false, launcherUsesNeutralSurface: false, restrictTicketNavigationToMessagesRoute: false, compactNotificationComposerGap: false, hideConversationOverview: false, hideConversationSearch: false, hideHeaderConversationNavigation: false, deferAblyConnection: false, collapseToComposer: false, pushStreamedReplyToTop: true, showEmptyConversationTitle: false, supportsWideFrame: false, wideFrameFillsContainer: false, allowsStandaloneArticleRoute: false }, i = Object.assign({}, s2, { conversationOnly: true, openArticleSourcesInNewTab: true, allowsStandaloneArticleRoute: true, restrictTicketNavigationToMessagesRoute: true, pinFooterNotice: true, hideTeamIntro: true, hideSpecialNotice: true, showEmptyConversationTitle: true });
    n2.d(t2, ["_", 0, i, "d", 0, s2]);
  }, 4444(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["e", 0, { hideComposer: false, hideIntercomLink: true, hideClassicHeader: true, hideCloseButton: true, forceLauncher: false, hideLauncherWhenOpen: false, alwaysVisible: true, conversationOnly: true, planAwareRouting: true, muteSound: true, splitTableBlocks: false, disableVideoAutoplay: true, openArticleSourcesInNewTab: true, streamingTableReveal: true, supportsFinVoiceCall: false, spotlightMetricsTag: false, messengerLayoutMetricsTag: "full_page", opensDirectlyIntoConversation: false, hideExpandButton: false, hideTableExpandButton: false, hideChromeHeader: false, autoExpandCarouselItems: false, hideRealtimeStatusBanner: false, closeComposerOnConversationEnd: false, inlineFooterNotice: false, pinFooterNotice: true, markConversationReadOnVisible: false, spotlightNotificationPath: false, hideTeamIntro: false, hideSpecialNotice: false, hideTicketChrome: false, ticketPillReturnsToConversation: true, sideBySideCardLayout: false, spotlightSheetHeader: false, deferViewMetricUntilVisible: false, restrictComposerInputWhenDisabled: false, composerOwnsMobileKeyboardScroll: false, showCollapsedExpiredCalendarCard: false, spotlightPrivacyNoticeFooter: false, hasShrinkedComposerState: false, suppressLauncherUnreadBadge: false, suppressChromeGradient: false, suppressClassicNudge: false, shellVisibilityFollowsHostState: false, launcherUsesNeutralSurface: false, restrictTicketNavigationToMessagesRoute: false, compactNotificationComposerGap: false, hideConversationOverview: false, hideConversationSearch: false, hideHeaderConversationNavigation: false, deferAblyConnection: false, collapseToComposer: false, pushStreamedReplyToTop: true, showEmptyConversationTitle: false, supportsWideFrame: false, wideFrameFillsContainer: true, allowsStandaloneArticleRoute: false }]);
  }, 95187(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["H", 0, { hideComposer: false, hideIntercomLink: false, hideClassicHeader: false, hideCloseButton: false, forceLauncher: true, hideLauncherWhenOpen: true, alwaysVisible: false, conversationOnly: true, planAwareRouting: false, muteSound: false, splitTableBlocks: false, disableVideoAutoplay: true, openArticleSourcesInNewTab: true, streamingTableReveal: true, supportsFinVoiceCall: true, spotlightMetricsTag: false, messengerLayoutMetricsTag: "side_panel", opensDirectlyIntoConversation: false, hideExpandButton: false, hideTableExpandButton: false, hideChromeHeader: false, autoExpandCarouselItems: false, hideRealtimeStatusBanner: true, closeComposerOnConversationEnd: false, inlineFooterNotice: false, pinFooterNotice: true, markConversationReadOnVisible: false, spotlightNotificationPath: false, hideTeamIntro: false, hideSpecialNotice: false, hideTicketChrome: false, ticketPillReturnsToConversation: true, sideBySideCardLayout: false, spotlightSheetHeader: true, deferViewMetricUntilVisible: false, restrictComposerInputWhenDisabled: false, composerOwnsMobileKeyboardScroll: false, showCollapsedExpiredCalendarCard: false, spotlightPrivacyNoticeFooter: false, hasShrinkedComposerState: false, suppressLauncherUnreadBadge: false, suppressChromeGradient: false, suppressClassicNudge: false, shellVisibilityFollowsHostState: false, launcherUsesNeutralSurface: false, restrictTicketNavigationToMessagesRoute: true, compactNotificationComposerGap: false, hideConversationOverview: false, hideConversationSearch: false, hideHeaderConversationNavigation: false, deferAblyConnection: false, collapseToComposer: false, pushStreamedReplyToTop: true, showEmptyConversationTitle: true, supportsWideFrame: true, wideFrameFillsContainer: false, allowsStandaloneArticleRoute: false }]);
  }, 67554(e2, t2, n2) {
    "use strict";
    n2.d(t2, { f: () => s2 });
    const s2 = Object.assign({}, { hideComposer: true, hideIntercomLink: true, hideClassicHeader: false, hideCloseButton: false, forceLauncher: false, hideLauncherWhenOpen: false, alwaysVisible: false, conversationOnly: false, planAwareRouting: false, muteSound: false, splitTableBlocks: false, codeBlockGlassSurface: true, disableVideoAutoplay: false, openArticleSourcesInNewTab: true, streamingTableReveal: true, supportsFinVoiceCall: false, spotlightMetricsTag: true, messengerLayoutMetricsTag: "spotlight", opensDirectlyIntoConversation: true, hideExpandButton: true, hideTableExpandButton: true, hideChromeHeader: true, autoExpandCarouselItems: true, hideRealtimeStatusBanner: true, closeComposerOnConversationEnd: true, inlineFooterNotice: true, pinFooterNotice: false, markConversationReadOnVisible: true, hideTeamIntro: true, hideSpecialNotice: true, hideTicketChrome: false, ticketPillReturnsToConversation: false, sideBySideCardLayout: true, spotlightSheetHeader: true, restrictComposerInputWhenDisabled: true, composerOwnsMobileKeyboardScroll: true, showCollapsedExpiredCalendarCard: true, spotlightPrivacyNoticeFooter: true, suppressLauncherUnreadBadge: true, launcherUsesNeutralSurface: true, restrictTicketNavigationToMessagesRoute: true, hideConversationOverview: true, hideConversationSearch: true, hideHeaderConversationNavigation: false, defaultCustomization: { alignment: "center", messengerWidth: 592, messengerHeight: 571, cornerStyle: "rounded", autoOpen: true }, collapseToComposer: false, pushStreamedReplyToTop: true, showEmptyConversationTitle: false, supportsWideFrame: false, wideFrameFillsContainer: false, allowsStandaloneArticleRoute: false }, { hasShrinkedComposerState: true, suppressClassicNudge: true, suppressChromeGradient: true, spotlightNotificationPath: true, compactNotificationComposerGap: true, shellVisibilityFollowsHostState: true, deferAblyConnection: true, deferViewMetricUntilVisible: true });
  }, 56955(e2, t2, n2) {
    "use strict";
    n2.d(t2, { M: () => i, f: () => r });
    const s2 = ["widget", "spotlight", "full_page", "embedded", "side_panel"];
    function i(e3) {
      return void 0 !== e3 && -1 !== s2.indexOf(e3);
    }
    function r(e3) {
      return "full_page" === e3 || "embedded" === e3;
    }
  }, 7467(e2, t2, n2) {
    "use strict";
    var s2 = n2(27269), i = n2(74009);
    const r = (e3, t3, n3) => `0px 1px 3px 0px ${(0, s2.vf)(i.s.grey950, e3)}, ${t3} ${(0, s2.vf)(i.s.grey950, n3)}`, o = r(0.08, "0px 4px 10px 0px", 0.12), a = r(0.1, "0px 5px 14px 0px", 0.16), c = r(0.12, "0px 5px 14px 0px", 0.2);
    n2.d(t2, ["Vv", 0, a, "WI", 0, o, "v1", 0, c]);
  }, 57880(e2, t2, n2) {
    "use strict";
    const s2 = window.btoa, i = (e3) => {
      if (!s2) return String(e3);
      try {
        const t3 = encodeURIComponent(String(e3)), n3 = t3.replace(/%u[0-9A-F]{4}/gi, ((e4) => String.fromCharCode(parseInt(e4.slice(2), 16)))).replace(/%[0-9A-F]{2}/gi, ((e4) => String.fromCharCode(parseInt(e4.slice(1), 16))));
        return s2(n3);
      } catch {
        return String(e3);
      }
    };
    n2.d(t2, ["A", 0, i]);
  }, 32208(e2, t2, n2) {
    "use strict";
    let s2 = false;
    n2.d(t2, ["h", 0, () => s2, "r", 0, (e3) => {
      s2 = e3;
    }]);
  }, 97775(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Bo: () => o, I1: () => r, PC: () => i });
    var s2 = n2(84077);
    function i(e3) {
      return e3?.requiresCookieConsent || false;
    }
    function r(e3) {
      return o(e3).analytics;
    }
    function o(e3) {
      return e3?.requiresCookieConsent ? (function(e4) {
        const { advertising: t3, marketing: n3, analytics: s3, performance: i2 } = Object.fromEntries(e4.split("+").map(((e5) => [e5, true])));
        return { advertising: !!t3, analytics: !!s3, marketing: !!n3, performance: !!i2 };
      })(s2.A.read("gtm_cookie_consent") || "") : { advertising: true, analytics: true, marketing: true, performance: true };
    }
  }, 80199(e2, t2, n2) {
    "use strict";
    n2.d(t2, { F: () => o, MK: () => a });
    var s2 = n2(40238), i = n2(73637);
    const r = /* @__PURE__ */ new Map();
    function o(e3, t3, n3 = document) {
      if (r.has(t3.id)) return;
      const o2 = (n4) => {
        if (t3.match(n4)) {
          t3.handle(n4);
          const { session: r2 } = e3.getState();
          (0, i.VY)(r2, "csp_violation", { violatedDirective: n4.violatedDirective, blockedURI: n4.blockedURI }, `${(0, s2.zj)().api_base}/messenger/web/metrics/rcv`);
        }
      };
      r.set(t3.id, o2), n3.addEventListener("securitypolicyviolation", o2);
    }
    function a(e3, t3 = document) {
      const n3 = r.get(e3);
      n3 && (r.delete(e3), t3.removeEventListener("securitypolicyviolation", n3));
    }
  }, 40156(e2, t2, n2) {
    "use strict";
    function s2() {
      let e3 = [], t3 = false;
      return { active: () => e3.length > 0, report(n3) {
        if (e3.length && !t3) {
          t3 = true;
          try {
            const t4 = n3();
            e3.forEach(((e4) => {
              try {
                e4(t4);
              } catch (e5) {
                return;
              }
            }));
          } catch (e4) {
            return;
          } finally {
            t3 = false;
          }
        }
      }, subscribe(t4) {
        const n3 = (e4) => t4(e4);
        return e3 = [...e3, n3], () => {
          e3 = e3.filter(((e4) => e4 !== n3));
        };
      } };
    }
    n2.d(t2, { MF: () => u, oE: () => l });
    const i = s2(), r = s2(), o = s2();
    function a(e3) {
      if (null != e3) return "string" == typeof e3 ? e3 : "[non-text body omitted]";
    }
    function c(e3) {
      if (!e3) return;
      const t3 = {};
      return new Headers(e3).forEach(((e4, n3) => {
        t3[n3] = e4;
      })), t3;
    }
    function d(e3) {
      try {
        return "" === e3.responseType || "text" === e3.responseType ? e3.responseText : void 0;
      } catch (e4) {
        return;
      }
    }
    function u(e3, t3, n3, s3, r2) {
      if (!i.active()) return;
      const o2 = Date.now();
      try {
        e3.addEventListener("loadend", (() => i.report((() => ({ method: t3, url: n3, startedAt: o2, status: e3.status, requestHeaders: r2, requestBody: a(s3), responseText: d(e3), responseHeaders: e3.getAllResponseHeaders() })))));
      } catch (e4) {
        return;
      }
    }
    function l(e3, t3 = {}) {
      if (!i.active()) return window.fetch(e3, t3);
      const n3 = Date.now(), s3 = (s4, r2) => i.report((() => ({ method: t3.method ?? "GET", url: e3, startedAt: n3, status: s4, requestHeaders: c(t3.headers), requestBody: a(t3.body), responseText: r2 })));
      return window.fetch(e3, t3).then(((e4) => {
        if (i.active()) try {
          e4.clone().text().then(((t4) => s3(e4.status, t4)), (() => s3(e4.status)));
        } catch (t4) {
          s3(e4.status);
        }
        return e4;
      }), ((e4) => {
        throw s3(0), e4;
      }));
    }
    n2.d(t2, ["MM", 0, o, "NI", 0, r, "om", 0, i]);
  }, 66854(e2, t2, n2) {
    "use strict";
    function s2() {
      if ("undefined" == typeof window) return null;
      try {
        return window.parent;
      } catch {
        return null;
      }
    }
    n2.d(t2, { $: () => s2 });
  }, 98616(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A: () => r });
    var s2 = n2(49974), i = n2(66854);
    const r = ({ promise: e3, maxRetries: t3 = 3 }) => {
      let n3 = 0;
      const r2 = (0, i.$)()?.requestAnimationFrame, o = (i2, a) => {
        e3().then(((e4) => i2(e4)), ((e4) => {
          n3 < t3 && r2 ? (n3 += 1, window.setTimeout((() => r2((() => o(i2, a)))), 1e3 * n3)) : ((0, s2.sq)("dynamicImportCdnError", { message: e4 && e4.message }), a(e4));
        }));
      };
      return new Promise(((e4, t4) => o(e4, t4)));
    };
    n2.dn(r);
  }, 80496(e2, t2, n2) {
    "use strict";
    let s2, i, r = false;
    n2.d(t2, ["US", 0, () => !r, "Zn", 0, (e3) => r = e3, "fx", 0, () => s2, "mS", 0, () => i, "vH", 0, (e3) => i = e3, "x6", 0, (e3) => s2 = e3]);
  }, 35612(e2, t2, n2) {
    "use strict";
    n2.d(t2, { MU: () => a, lC: () => c });
    var s2 = n2(36266);
    const i = ["intercom_uid", "notification_link_uid"], r = /^([a-z][a-z0-9+.-]*:\/\/)(?:[^/?#@]*@)?([^/?#]+)/i;
    let o = false;
    function a(e3) {
      const t3 = e3?.match(r);
      return t3 ? `${t3[1]}${t3[2]}/` : void 0;
    }
    function c(e3) {
      const t3 = a(e3);
      if (!e3 || !t3) return;
      const n3 = e3.split("#")[0], s3 = n3.indexOf("?"), r2 = -1 === s3 ? [] : n3.slice(s3 + 1).split("&").filter(((e4) => -1 !== i.indexOf(e4.split("=")[0])));
      return r2.length ? `${t3}?${r2.join("&")}` : t3;
    }
    n2.d(t2, ["Tu", 0, () => o, "bS", 0, () => o ? void 0 : (0, s2.KQ)()?.href, "xO", 0, (e3) => {
      o = e3;
    }]);
  }, 68149(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A: () => PredicateChain });
    class Predicate {
      constructor(e3) {
        this.chain = void 0, this.matched = void 0, this.triggering = void 0, this.chain = e3, this.matched = false;
      }
      trigger() {
        this.triggering || (this.triggering = true, this.matched = true, this.chain.evaluate(), this.triggering = false);
      }
      evaluate() {
        return this.matched;
      }
      cancel() {
      }
    }
    class CompositePredicate extends Predicate {
      constructor(e3, t3) {
        super(e3), this.predicates = void 0, this.predicates = t3;
      }
      cancel() {
        this.predicates.forEach(((e3) => e3.cancel()));
      }
    }
    class AndPredicate extends CompositePredicate {
      evaluate() {
        return this.predicates.every(((e3) => e3.evaluate()));
      }
    }
    class DurationPredicate extends Predicate {
      constructor(e3, t3) {
        super(e3), this.interval = void 0, this.timer = void 0, this.interval = t3, this.timer = setTimeout((() => this.trigger()), t3);
      }
      cancel() {
        clearTimeout(this.timer);
      }
    }
    var s2 = n2(36266);
    class TimeOnPagePredicate extends Predicate {
      constructor(e3, t3) {
        super(e3), this.interval = void 0, this.url = void 0, this.timer = void 0, this.urlCheckInterval = void 0, this._getURL = () => (0, s2.KQ)()?.href.toLowerCase(), this._setURL = () => this.url = this._getURL(), this.interval = t3, this._setTimeOnPageTimeout();
      }
      _check() {
        this.url !== this._getURL() && this._resetTimeOnPage();
      }
      _resetTimeOnPage() {
        this.cancel(), this.matched = false, this._setTimeOnPageTimeout();
      }
      _setTimeOnPageTimeout() {
        this.timer = setTimeout((() => this.trigger()), this.interval), this.urlCheckInterval = setInterval((() => this._check()), 100), this._setURL();
      }
      evaluate() {
        return this._check(), this.matched;
      }
      cancel() {
        clearTimeout(this.timer), clearInterval(this.urlCheckInterval);
      }
    }
    class DurationDeltaPredicate extends Predicate {
      constructor(e3, t3, n3) {
        super(e3), this.attribute = void 0, this.interval = void 0, this.timer = void 0, this.attribute = n3, this.interval = t3, setTimeout((() => this._createDeltaTimer()), 0);
      }
      _createDeltaTimer() {
        this.timer = setTimeout((() => {
          this._evaluateDeltaPredicate() ? this.trigger() : this._createDeltaTimer();
        }), this._getInterval());
      }
      _getInterval() {
        const e3 = this.getTimestamp();
        if (!e3) return this.interval;
        const t3 = Date.now() - Number(e3);
        return Math.max(100, this.interval - t3);
      }
      _evaluateDeltaPredicate() {
        const e3 = this.getTimestamp();
        if (!e3) return false;
        return Date.now() - Number(e3) > this.interval;
      }
      getTimestamp() {
        return this.chain.getAttribute(this.attribute);
      }
      cancel() {
        clearTimeout(this.timer);
      }
    }
    class PeriodicPredicate extends Predicate {
      constructor(e3, t3, n3) {
        super(e3), this.missing = void 0, this.interval = void 0, this.intervalTimer = void 0, this.missing = n3 || false, this.interval = t3, this.intervalTimer = setInterval((() => {
          this._check();
        }), t3);
      }
      _check() {
        this.check() ? this.trigger() : this.matched = false;
      }
      evaluate() {
        return this._check(), this.matched;
      }
      cancel() {
        clearInterval(this.intervalTimer);
      }
    }
    class DurationSincePredicate extends PeriodicPredicate {
      constructor(e3, t3, n3, s3) {
        super(e3, t3, s3), this.attribute = void 0, this.attribute = n3;
      }
      check() {
        const e3 = this.chain.getAttribute(this.attribute);
        if (!e3) return this.missing;
        return Date.now() - Number(e3) >= this.interval;
      }
    }
    class EqualsPredicate extends PeriodicPredicate {
      constructor(e3, t3, n3, s3, i2) {
        super(e3, t3), this.attribute = void 0, this.value = void 0, this.other = void 0, this.attribute = n3, this.value = s3, this.other = i2;
      }
      check() {
        return this.other ? this.chain.getAttribute(this.other) === this.chain.getAttribute(this.attribute) : this.value === this.chain.getAttribute(this.attribute);
      }
    }
    class OrPredicate extends CompositePredicate {
      evaluate() {
        return this.predicates.some(((e3) => e3.evaluate()));
      }
    }
    var i = n2(32350);
    class CssSelectorPredicate extends Predicate {
      constructor(e3, t3) {
        super(e3), this.selector = void 0, this._check = (e4) => {
          if (this.isNodeVisible(e4)) {
            if (this.matched) return;
            this.trigger();
          } else this.matched = false;
        }, this.selector = t3;
      }
      evaluate() {
        const e3 = (0, i.fo)(window.parent.document, this.selector);
        return this._check(e3), this.matched;
      }
      isNodeVisible(e3) {
        return e3 && (0, i.nf)(e3);
      }
    }
    class StringPredicate extends Predicate {
      constructor(e3, t3, n3, s3) {
        super(e3), this.targetString = void 0, this.comparison = void 0, this.candidateString = void 0, this.targetString = t3, this.comparison = n3, this.candidateString = s3;
      }
      evaluate() {
        return this.matched = this._check(), this.matched;
      }
      _check() {
        switch (this.comparison) {
          case "eq":
            return this.candidateString === this.targetString;
          case "ne":
            return this.candidateString !== this.targetString;
          case "starts_with":
            return this.targetString.startsWith(this.candidateString);
          case "ends_with":
            return this.targetString.endsWith(this.candidateString);
          case "contains":
            return -1 !== this.targetString.indexOf(this.candidateString);
          case "not_contains":
            return !(-1 !== this.targetString.indexOf(this.candidateString));
          case "known":
            return !!this.targetString && "" !== this.targetString;
          default:
            return false;
        }
      }
    }
    class UrlPredicate extends StringPredicate {
      constructor(e3, t3, n3) {
        super(e3), this.interval = void 0, this._onHashChange = void 0, this._getURL = () => (0, s2.KQ)()?.href.toLowerCase(), this.targetString = this._getURL(), this.comparison = t3, this.candidateString = n3?.toLowerCase(), this._onHashChange = () => this.evaluate(), window.addEventListener("hashchange", this._onHashChange), setTimeout((() => this.evaluate()), 0), this.interval = setInterval((() => this.evaluate()), 1e3);
      }
      evaluate() {
        return this.targetString = this._getURL(), this._check() ? this.trigger() : this.matched = false, this.matched;
      }
      _check() {
        if ("regex" === this.comparison) {
          return new RegExp(this.candidateString).test(this.targetString);
        }
        return super._check();
      }
      cancel() {
        clearInterval(this.interval), window.removeEventListener("hashchange", this._onHashChange);
      }
    }
    class PredicateChain {
      constructor(e3, t3) {
        this.condition = void 0, this.callback = void 0, this.root = void 0, this.evaluating = void 0, this.context = void 0, this.condition = e3, this.callback = t3, this.root = new AndPredicate(this, this.processSubpredicates(e3.predicates));
      }
      evaluate() {
        if (!this.evaluating) {
          this.evaluating = true;
          const e3 = this.root.evaluate();
          return e3 && (this.cancel(), setTimeout((() => this.callback(this.condition)), 0)), this.evaluating = false, e3;
        }
      }
      cancel() {
        this.root.cancel();
      }
      setContext(e3) {
        this.context = e3;
      }
      getAttribute(e3) {
        if (this.context && void 0 !== e3) return this.context[e3];
      }
      processPredicate(e3) {
        switch (e3.type) {
          case "or":
            return new OrPredicate(this, this.processSubpredicates(e3.predicates));
          case "and":
            return new AndPredicate(this, this.processSubpredicates(e3.predicates));
          case "eq":
            return new EqualsPredicate(this, this.parseInterval(e3.interval), e3.attribute, e3.value, e3.other);
          case "string":
            if ("client_attributes.last_visited_url" === e3.attribute) return new UrlPredicate(this, e3.comparison, e3.value);
          case "duration_integer":
            return e3.attribute?.includes("time_on_page") ? new TimeOnPagePredicate(this, 1e3 * this.parseInterval(e3.value)) : new DurationPredicate(this, 1e3 * this.parseInterval(e3.value));
          case "duration_integer_ms":
            return new DurationPredicate(this, this.parseInterval(e3.value));
          case "duration_delta":
            return new DurationDeltaPredicate(this, this.parseInterval(e3.value), e3.attribute);
          case "duration_since":
            return new DurationSincePredicate(this, this.parseInterval(e3.value), e3.attribute, e3.missing);
          case "css_selector":
            return new CssSelectorPredicate(this, e3.value);
        }
      }
      parseInterval(e3) {
        return parseInt(e3 ?? "", 10);
      }
      processSubpredicates(e3) {
        return e3 ? e3.map(((e4) => this.processPredicate(e4))).filter(((e4) => Boolean(e4))) : [];
      }
    }
  }, 36266(e2, t2, n2) {
    "use strict";
    var s2 = n2(66854);
    let i = (0, s2.$)() ?? window, r = [];
    n2.d(t2, ["Jz", 0, (e3) => r = r.filter(((t3) => t3 !== e3)), "KQ", 0, () => i?.location, "UP", 0, () => i?.document?.referrer ?? "", "Ur", 0, (e3) => {
      i = e3, (0, s2.$)()?.addEventListener("resize", ((e4) => r.forEach(((t3) => t3(e4)))));
    }, "eA", 0, (e3) => {
      r.push(e3);
    }, "mC", 0, () => ({ innerWidth: i?.innerWidth ?? 0, innerHeight: i?.innerHeight ?? 0 }), "wS", 0, () => i?.intercomSettings?.page_title ?? i?.document?.title ?? ""]);
  }, 45991(e2, t2, n2) {
    "use strict";
    var s2 = n2(70342), i = n2(72493), r = n2(87493), o = n2(7467);
    const a = "intercom-embedded-skeleton", c = a, d = (e3) => `<div class="${c}-bar ${c}-${e3}"></div>`;
    n2.d(t2, ["Qw", 0, (e3) => !!e3.getElementById(a), "_y", 0, (e3) => {
      return `<div id="${a}" aria-hidden="true"><style>${t3 = "dark" === e3 ? i.e : r.m, `
  @keyframes ${c}-pulse {
    to { opacity: 0.5; }
  }
  #${a} {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: ${s2.hx};
    overflow: hidden;
    background-color: ${t3.containerBaseNeutral};
  }
  .${c}-column {
    position: relative;
    max-width: 600px;
    height: 100%;
    margin: 0 auto;
  }
  .${c}-bar {
    position: absolute;
    border-radius: 999px;
    background-color: ${t3.containerEmphasisNeutral};
    animation: ${c}-pulse 0.9s ease-in-out infinite alternate;
  }
  .${c}-avatar { top: 28px; left: 16px; width: 24px; height: 24px; border-radius: 8px; }
  .${c}-title { top: 34px; left: 48px; width: 120px; height: 11px; }
  .${c}-action { top: 32px; right: 16px; width: 16px; height: 16px; border-radius: 4px; }
  .${c}-composer {
    position: absolute;
    right: 16px;
    bottom: 40px;
    left: 16px;
    height: 99px;
    border-radius: 24px;
    background-color: ${t3.containerAlt};
    box-shadow: ${o.WI};
  }
  .${c}-placeholder { top: 25px; left: 20px; width: 70px; height: 11px; }
  @media (prefers-reduced-motion: reduce) {
    .${c}-bar { animation: none; }
  }
`}</style><div class="${c}-column">${d("avatar")}${d("title")}${d("action")}<div class="${c}-composer">${d("placeholder")}</div></div></div>`;
      var t3;
    }, "eY", 0, (e3) => {
      e3.getElementById(a)?.remove();
    }]);
  }, 51767(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Jt: () => c, R6: () => o, fW: () => a, jm: () => p, x4: () => d, xy: () => l });
    var s2 = n2(7217);
    let i, r = [];
    function o(e3) {
      i = e3;
    }
    function a(e3 = i?.()) {
      return !!e3?.getState()?.app?.features?.messengerErrorCallbacks;
    }
    function c(e3) {
      const t3 = { callback: e3, isSubscribed: true };
      return r.push(t3), () => {
        t3.isSubscribed = false, r = r.filter(((e4) => e4.isSubscribed));
      };
    }
    function d(e3) {
      r.forEach(((t3) => {
        t3.callback === e3 && (t3.isSubscribed = false);
      })), r = r.filter(((e4) => e4.isSubscribed));
    }
    function u(e3) {
      r.slice().forEach(((t3) => {
        if (t3.isSubscribed) try {
          t3.callback(e3);
        } catch (e4) {
          (0, s2.l2)(e4, { context: "onError callback" });
        }
      }));
    }
    function l(e3, t3) {
      r.length && a(t3) && u(e3);
    }
    function p(e3, t3, n3) {
      const s3 = "boot" === e3, i2 = { type: s3 ? "boot_failed" : "update_failed", method: e3, message: "Intercom Messenger failed to " + (s3 ? "boot" : "update"), data: { code: t3 } };
      if (s3) {
        if (!r.length) return;
        u(i2);
      } else l(i2, n3);
    }
  }, 8374(e2, t2, n2) {
    "use strict";
    n2.d(t2, { zi: () => E, u_: () => f, Pe: () => k.Pe, xh: () => k.xh });
    var s2 = n2(21498), i = n2(63044), r = n2(94214), o = n2(51883), a = n2(15452), c = n2(66274), d = n2(27656);
    const u = (0, a.Z0)({ name: "messengerModeSwitcher", initialState: { inputs: { lastMessageActivityAt: null, lastActiveLayout: null, lastActiveLayoutBeforeRule: null, lastUserDismissedAt: null }, override: { layout: null, autoOpen: false, ruleId: null, firedAtBoot: false } }, reducers: { hydrate(e3, t3) {
      e3.inputs = t3.payload;
    }, layoutChanged(e3, t3) {
      e3.inputs.lastActiveLayout = t3.payload;
    }, setActiveLayoutBeforeRule(e3, t3) {
      e3.inputs.lastActiveLayoutBeforeRule = t3.payload;
    }, setOverride(e3, t3) {
      e3.override = t3.payload;
    }, clearOverride(e3) {
      e3.override = { layout: null, autoOpen: false, ruleId: null, firedAtBoot: false };
    } }, extraReducers: (e3) => {
      e3.addCase(c.HMu, ((e4) => {
        e4.inputs.lastMessageActivityAt = Date.now();
      })).addCase(c.IKJ, ((e4, t3) => {
        t3.composerContent && t3.composerContent.length > 0 && (e4.inputs.lastMessageActivityAt = Date.now());
      })).addCase(c.nQ0, ((e4, t3) => {
        t3.fromCloseButton && (e4.inputs.lastUserDismissedAt = Date.now());
      })).addCase(c.WEx, ((e4, t3) => {
        const n3 = t3.customizationAttributes?.messengerLayout;
        void 0 !== n3 && "widget" !== n3 && (e4.inputs.lastActiveLayoutBeforeRule = null, e4.inputs.lastUserDismissedAt = null, e4.override = { layout: null, autoOpen: false, ruleId: null, firedAtBoot: false });
      })).addMatcher(d.bE.match, ((e4, t3) => {
        "NewComment" === t3.payload && (e4.inputs.lastMessageActivityAt = Date.now());
      }));
    } }), { hydrate: l, layoutChanged: p, setActiveLayoutBeforeRule: h, setOverride: g, clearOverride: m } = u.actions, f = u.reducer;
    var v = n2(56955);
    const y = new class MessengerModeSwitcherEngine {
      constructor(e3) {
        this.registeredRules = e3;
      }
      evaluate(e3, t3 = Date.now()) {
        for (const { id: n3, rule: s3 } of this.registeredRules) {
          const i2 = s3(e3, t3);
          if (i2) return Object.assign({ ruleId: n3 }, i2);
        }
        return null;
      }
    }([{ id: "recent_full_page_activity", rule: (e3, t3) => {
      const { inputs: n3 } = e3.messengerModeSwitcher;
      if (null !== n3.lastUserDismissedAt && null !== n3.lastMessageActivityAt && n3.lastUserDismissedAt > n3.lastMessageActivityAt) return null;
      const s3 = n3.lastActiveLayoutBeforeRule ?? n3.lastActiveLayout;
      return (0, v.f)(s3) ? null === n3.lastMessageActivityAt || t3 - n3.lastMessageActivityAt > 3e4 ? null : { targetLayout: "side_panel", autoOpen: true, reason: `activity ${t3 - n3.lastMessageActivityAt}ms ago, originating ${s3}` } : null;
    } }]);
    var _ = n2(22979);
    const b = ["widget", "spotlight", "side_panel", "full_page", "embedded"], S = (e3) => null === e3 || "number" == typeof e3 && Number.isFinite(e3), w = (e3) => null === e3 || ((e4) => "string" == typeof e4 && b.some(((t3) => t3 === e4)))(e3), I = (e3) => `messenger-mode-switcher-${e3}`, A = (e3, t3) => {
      let n3 = null, s3 = null;
      e3.subscribe((() => {
        const i2 = e3.getState().messengerModeSwitcher.inputs, r2 = JSON.stringify(i2);
        r2 !== s3 && (s3 = r2, n3 && clearTimeout(n3), n3 = setTimeout((() => {
          ((e4, t4) => {
            _.L.set(I(e4), JSON.stringify(t4));
          })(t3, i2), n3 = null;
        }), 250));
      }));
    }, C = (e3, t3) => {
      if (!t3) return;
      const n3 = ((e4) => {
        const t4 = _.L.get(I(e4));
        if (!t4) return { lastMessageActivityAt: null, lastActiveLayout: null, lastActiveLayoutBeforeRule: null, lastUserDismissedAt: null };
        try {
          const e5 = JSON.parse(t4);
          return S(e5.lastMessageActivityAt) && w(e5.lastActiveLayout) && w(e5.lastActiveLayoutBeforeRule) && S(e5.lastUserDismissedAt) ? { lastMessageActivityAt: e5.lastMessageActivityAt, lastActiveLayout: e5.lastActiveLayout, lastActiveLayoutBeforeRule: e5.lastActiveLayoutBeforeRule, lastUserDismissedAt: e5.lastUserDismissedAt } : { lastMessageActivityAt: null, lastActiveLayout: null, lastActiveLayoutBeforeRule: null, lastUserDismissedAt: null };
        } catch (e5) {
          return { lastMessageActivityAt: null, lastActiveLayout: null, lastActiveLayoutBeforeRule: null, lastUserDismissedAt: null };
        }
      })(t3);
      e3.dispatch(l(n3)), A(e3, t3), ((e4) => {
        let t4 = (0, i.ld)(e4.getState());
        e4.subscribe((() => {
          const n4 = (0, i.ld)(e4.getState());
          if (n4 === t4) return;
          const s3 = t4;
          if (t4 = n4, "widget" !== s3 && "widget" === n4) return null === e4.getState().messengerModeSwitcher.inputs.lastActiveLayoutBeforeRule && e4.dispatch(h(s3)), e4.dispatch(p(n4)), void T(e4, false);
          e4.dispatch(p(n4));
        }));
      })(e3), ((e4) => {
        let t4 = e4.getState().app?.isMessengerOpen ?? false, n4 = e4.getState().messengerModeSwitcher.inputs.lastUserDismissedAt;
        e4.subscribe((() => {
          const s3 = e4.getState(), i2 = s3.app?.isMessengerOpen ?? false, o2 = s3.messengerModeSwitcher.inputs.lastUserDismissedAt, a2 = o2 !== n4;
          n4 = o2, i2 !== t4 && (t4 = i2, i2 || a2 || s3.messengerModeSwitcher.override.autoOpen && e4.dispatch((0, r.qy)()));
        }));
      })(e3);
    }, E = (e3, t3) => {
      if (!t3) return () => {
      };
      const n3 = (e4) => true === e4.launcherSettings?.messengerModeSwitcherEnabled;
      if (n3(e3.getState())) return C(e3, t3), T(e3, true), () => {
      };
      let s3 = false;
      const i2 = () => {
        s3 || (s3 = true, r2());
      }, r2 = e3.subscribe((() => {
        if (s3) return;
        const r3 = e3.getState();
        if (n3(r3)) return i2(), C(e3, t3), void T(e3, true);
        r3.launcherSettings && false === r3.launcherSettings.isLoading && i2();
      }));
      return i2;
    }, T = (e3, t3 = false) => {
      const n3 = e3.getState(), a2 = y.evaluate(n3);
      if (!a2) return null !== n3.messengerModeSwitcher.override.layout && e3.dispatch(m()), void e3.dispatch(p((0, i.ld)(n3)));
      const c2 = n3.customizationOverrides?.messengerLayout;
      if (c2 && "widget" !== c2) return;
      if ((0, s2.IS)()) return;
      const d2 = n3.router?.location?.pathname;
      null === n3.messengerModeSwitcher.inputs.lastActiveLayoutBeforeRule && e3.dispatch(h(n3.messengerModeSwitcher.inputs.lastActiveLayout)), e3.dispatch(g({ layout: a2.targetLayout, autoOpen: a2.autoOpen, ruleId: a2.ruleId, firedAtBoot: t3 })), a2.autoOpen && e3.dispatch((0, r.qy)()), e3.dispatch(p(a2.targetLayout)), d2 && "/" !== d2 && "/home" !== d2 && (e3.dispatch((0, o.FV)()), e3.dispatch((0, o.HC)(d2)));
    };
    var k = n2(41350);
  }, 41350(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["IC", 0, (e3) => e3.messengerModeSwitcher.override.layout, "Pe", 0, (e3) => e3.messengerModeSwitcher.override.autoOpen, "xh", 0, (e3) => e3.messengerModeSwitcher.override.firedAtBoot]);
  }, 40770(e2, t2, n2) {
    "use strict";
    n2.d(t2, { oH: () => s2 });
    function s2(e3, t3, n3) {
      return { intercomSheet: { type: e3, payload: t3, meta: { proxy: n3 } } };
    }
    n2.d(t2, ["N0", 0, "set-iframe-src", "ho", 0, "finish-navigation", "ks", 0, "set-title", "m$", 0, "start-navigation", "zR", 0, "submit-sheet"]);
  }, 7501(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["$N", 0, "conversation_menu", "BU", 0, "search_browse_article", "Di", 0, "from_conversations_space", "G", 0, "help_center_suggestions", "Gm", 0, "help_center", "HZ", 0, "recent_conversation_card", "OW", 0, "ticket_pill", "V", 0, "newsfeed", "aq", 0, "newsfeed", "ef", 0, "search_browse_card_input", "eu", 0, "article_suggestion", "ik", 0, "reaction", "m4", 0, "search_browse", "mM", 0, "messenger", "oZ", 0, "messenger", "ow", 0, "help_center", "pi", 0, "article_suggestions", "qY", 0, "search_browse", "rk", 0, "article", "uV", 0, "news_item", "vU", 0, "home_screen", "wU", 0, "from_ticket_space", "zM", 0, "collection", "zU", 0, "help_center_card"]);
  }, 49974(e2, t2, n2) {
    "use strict";
    n2.d(t2, { sL: () => B, uo: () => D, oS: () => H, A2: () => j, A5: () => K, Ve: () => F, sq: () => W, Jr: () => M, ql: () => N, fm: () => P, Ay: () => J, ZJ: () => V, id: () => x, WA: () => O, nn: () => U, kE: () => T, Bd: () => E, M2: () => z });
    var s2 = n2(38285);
    const i = { received_first_streamed_token: 4 };
    var r = n2(61367), o = n2(73637), a = n2(80496), c = n2(97775), d = n2(66838), u = n2(40156), l = n2(35612);
    const p = 100;
    let h, g, m, f = 0, v = null, y = false, _ = null;
    const b = [], S = {}, w = {}, I = [], A = [], C = [], E = (e3) => _ = e3, T = (e3) => m = e3;
    function k(e3, t3) {
      return e3.splice(0, Math.min(e3.length, t3));
    }
    function O(e3 = null, t3 = false) {
      if (!(0, c.I1)(_)) return;
      if (f >= 5) return;
      const n3 = k(b, p);
      if ((0, l.Tu)() && n3.forEach(((e4) => delete e4.metadata?.page_url)), I.length > 0 || n3.length > 0) {
        const s3 = k(A, p), i2 = k(C, p), r2 = k(I, p), a2 = e3 || h;
        o.Ay.createMetrics(a2, n3, s3, i2, r2, t3).catch((() => {
          var e4, t4, o2, a3;
          f++, n3.forEach(((e5) => {
            e5.metadata || (e5.metadata = {}), e5.metadata.metricsFailedRetryCount = f;
          })), e4 = n3, t4 = s3, o2 = i2, a3 = r2, Array.prototype.unshift.apply(b, e4), Array.prototype.unshift.apply(A, t4), Array.prototype.unshift.apply(C, o2), Array.prototype.unshift.apply(I, a3);
        }));
      }
    }
    function R() {
      O(null, true);
    }
    function M(e3, t3, n3, s3, i2, r2 = {}) {
      if ((0, c.I1)(e3)) {
        U(P(e3, t3, n3, s3, i2, r2));
      }
    }
    function x() {
      return g;
    }
    function N(e3, t3, n3, s3, i2, r2 = {}) {
      return L(e3, t3, n3, s3, i2, r2, "educate_event");
    }
    function P(e3, t3, n3, s3, i2, r2 = {}) {
      return L(e3, t3, n3, s3, i2, r2);
    }
    function L(e3, t3, n3, i2, r2, o2 = {}, a2 = "m4_metric") {
      if (!(0, c.I1)(e3)) return {};
      const d2 = e3 && e3.id ? e3.id : null, u2 = Object.assign({}, o2, { version: "2b657b81d990b36d72419e0b1b04b27cebdc765e" });
      return { id: s2.A.generateUUID(), name: a2, created_at: Math.round(Date.now() / 1e3), metadata: Object.assign({ user_id: d2, action: t3, object: n3, place: i2, context: r2 }, m ? { messenger_layout: m } : {}, u2) };
    }
    function U(e3) {
      false === e3 || (0, d.I)(e3) || b.push(e3);
    }
    function j(e3) {
      u.MM.report((() => ({ level: "info", args: [e3] }))), (0, a.mS)() && A.push({ level: "info", text: e3 });
    }
    function D(e3) {
      u.MM.report((() => ({ level: "error", args: [e3] }))), (0, a.mS)() && A.length < 30 && A.push({ level: "error", text: e3 });
    }
    function H(e3, t3) {
      $({ name: e3, type: "inc" }, t3);
    }
    function B(e3, t3, n3) {
      $({ name: e3, type: "count", value: t3 }, n3);
    }
    function F(e3, t3, n3) {
      $({ name: e3, type: "timing", value: t3 }, n3);
    }
    function $(e3, t3) {
      C.length > 50 || (t3 && (e3.tags = t3), C.push(e3));
    }
    function z(e3, t3, n3 = {}) {
      w[e3] = w[e3] || {}, w[e3][t3] = { start: Date.now(), meta: n3 };
    }
    function V(e3, t3, n3 = {}) {
      if (w.hasOwnProperty(e3) && w[e3].hasOwnProperty(t3) && w[e3][t3].hasOwnProperty("start")) {
        const s3 = w[e3][t3];
        W(e3, Object.assign({ duration: Date.now() - s3.start, conversationUuid: t3 }, s3.meta, n3)), delete w[e3][t3];
      }
    }
    function q(e3, t3 = {}) {
      return { id: s2.A.generateUUID(), name: e3, createdAt: Date.now(), screenWidth: screen.width, screenHeight: screen.height, additionalMetaData: t3, sessionId: h && h.sessionId };
    }
    function W(e3, t3, n3 = false) {
      const s3 = ((e4 = false, t4 = null) => e4 ? 1 : t4 ? i[t4] ?? 20 : 20)((0, r.j)() || (0, a.mS)(), e3);
      if (void 0 === g && (g = ((e4 = 20) => 1 === e4 || Math.random() < 1 / e4)(s3)), g || n3) {
        G(q(e3, Object.assign({ sample_rate: n3 ? 1 : s3 }, t3)));
      }
    }
    function G(e3) {
      I.length < 30 && I.push(e3);
    }
    function K(e3, t3, n3, s3, i2) {
      M(_, e3, t3, n3, s3, i2);
    }
    const J = { metrics: b, hcMetrics: I, logs: A, opMetrics: C, pushMetric: U, startMetricsPolling: function(e3, t3) {
      return h = e3, null === v && (v = setInterval((() => O()), 3e4)), y || (t3.addEventListener("beforeunload", R), y = true), /* @__PURE__ */ (function(e4) {
        return () => {
          null !== v && clearInterval(v), v = null, e4.removeEventListener("beforeunload", R), y = false, O();
        };
      })(t3);
    }, buildAndAddMetric: M, buildAndAddHcMetric: W, buildMetric: P, buildHcMetric: q, addHcMetric: G, addInfoLog: j, addErrorLog: D, addIncrementOpMetric: H, addCountOpMetric: B, addTimingOpMetric: F, clearMetricsState: function() {
      b.splice(0), A.splice(0), C.splice(0), I.splice(0), I.splice(0);
      for (const e3 in S) delete S[e3];
      f = 0, m = void 0;
    }, getShouldSample: x, startTimingMetric: function(e3, t3, n3 = {}) {
      S[e3] = { start: t3, meta: n3 };
    }, endTimingMetric: function(e3, t3 = {}) {
      S.hasOwnProperty(e3) && S[e3].hasOwnProperty("start") && (W(e3, Object.assign({ duration: Date.now() - S[e3].start }, S[e3].meta, t3)), delete S[e3]);
    }, buildEducateEventMetric: N, addEducateEventMetric: function(e3, t3, n3, s3, i2) {
      if ((0, c.I1)(_)) {
        U(N(_, e3, t3, n3, s3, i2));
      }
    }, publishMetricBatch: O };
  }, 76544(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      var t3;
      e3 && e3.Element && ("function" != typeof (t3 = e3.Element.prototype).matches && (t3.matches = t3.msMatchesSelector || t3.mozMatchesSelector || t3.webkitMatchesSelector || function(e4) {
        const t4 = this, n3 = (t4.document || t4.ownerDocument).querySelectorAll(e4);
        let s3 = 0;
        for (; n3[s3] && n3[s3] !== t4; ) ++s3;
        return Boolean(n3[s3]);
      }), "function" != typeof t3.closest && (t3.closest = function(e4) {
        let t4 = this;
        for (; t4 && 1 === t4.nodeType; ) {
          if (t4.matches(e4)) return t4;
          t4 = t4.parentNode;
        }
        return null;
      }));
    }
    n2.d(t2, { A: () => s2 }), n2.dn(s2);
  }, 3663(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Gv: () => D, SV: () => se, TR: () => te, TW: () => ae, bZ: () => F, dt: () => P, pP: () => ne, uY: () => oe });
    var s2 = n2(4117), i = n2(13560), r = n2.n(i), o = n2(40156), a = n2(73637), c = n2(42697), d = n2(38883), u = n2(76722), l = n2(83528), p = n2(72683), h = n2(66799), g = n2(5857), m = n2(96719), f = n2(14471), v = n2(36577), y = n2(71424), _ = n2(17783), b = n2(27656), S = n2(38475), w = n2(49974), I = n2(34619), A = n2(7217), C = n2(4018), E = n2(11388), T = n2(59120), k = n2(54788), O = n2(47883), R = n2(7290), M = n2(46604), x = n2(55032), N = n2(51139);
    const P = "ConversationSeen", L = "NewComment", U = "ConversationPartUpdated", j = "UserContentSeenByAdmin", D = "UserIsTyping", H = "AdminIsTyping", B = "ConversationPartToken", F = "MessengerCardUpdated", $ = "StartTour", z = "NewContent", V = "PingHint", q = "ChecklistTaskCompleted", W = "ChecklistsResolveHint", G = "FinHandoffToSalesforceInAppMessaging", K = "ConversationTitleGenerated", J = "OnboardingPlanUpdated", Q = "QueuePositionUpdated", X = { increment: w.oS, count: w.sL, timing: w.Ve }, Z = { info: w.A2, error: w.uo }, Y = /* @__PURE__ */ new WeakSet(), ee = (e3) => void 0 !== e3 && Y.has(e3);
    function te(e3) {
      if (void 0 !== e3) try {
        e3.shutdown();
      } catch (e4) {
        (0, w.uo)(`shutdownRealtimeClient: ${e4}`);
      }
    }
    function ne(e3, t3) {
      if (void 0 !== e3 && !ee(e3)) try {
        t3.dispatch((0, b.uQ)(v.gK)), e3.retryConnection();
      } catch (e4) {
        (0, w.uo)(`retryRealtimeClient: ${e4}`);
      }
    }
    function se(e3, t3, n3, i2, d2, D2, ne2, se2, oe2, de2) {
      if (!ee(e3) && !ue(t3, n3, oe2)) return e3;
      if (te(e3), !ce(n3)) return;
      let le = v.FL;
      i2.dispatch((0, b.uQ)(v.FL)), (0, A.ZQ)({ category: "nexus-connection", message: "Initialising new realtime client", data: { realtimeConfig: t3, newRealtimeConfig: n3, userIdChanged: oe2 }, level: "info" });
      let pe = n3.endpoints;
      const he = () => {
        const e4 = i2.getState().app?.realtimeConfig?.endpoints ?? [];
        return e4.length > 0 && e4.join() !== pe.join() ? (pe = e4, e4) : (ge && Y.add(ge), []);
      }, ge = (function(e4, t4, n4, s3, i3, r2) {
        let o2;
        try {
          o2 = new t4(e4.endpoints, Z, X, n4, s3, i3, (() => {
          }), e4.options, r2);
        } catch (e5) {
          (0, w.uo)(`createRealtimeClient: ${e5}`), te(o2);
        }
        return o2;
      })(n3, r(), (() => {
        ge && ge.subscribeToAllTopics(), le = (function(e4, t4) {
          (0, A.ZQ)({ category: "nexus-connection", message: "Nexus connected", data: { previousConnectionState: e4 }, level: "info" }), e4 === v.w3 && (0, l.Z)(t4.getState()) && ((0, A.ZQ)({ category: "nexus-connection", message: "Nexus connected - likely to have missed updates - fetching unread conversations", data: { previousConnectionState: e4 }, level: "info" }), (0, w.sq)("nexusReconnectedGettingConversations"), ie((() => t4.dispatch((0, y.sX)(a.Ay)))));
          (0, I.hn)() || ((0, w.sq)("realTimeConnected"), (0, I.vQ)(true));
          return t4.dispatch((0, b.uQ)(v.a$)), v.a$;
        })(le, i2);
      }), (() => {
        le = (function(e4) {
          return (0, A.ZQ)({ category: "nexus-connection", message: "Nexus disconnected", level: "info" }), e4.dispatch((0, b.uQ)(v.w3)), v.w3;
        })(i2);
      }), (async () => {
        const { session: e4 } = i2.getState();
        if (!e4) return he();
        try {
          (0, A.ZQ)({ category: "nexus-connection", message: "Fetching nexus config for reconnection", level: "info" });
          const t4 = (await a.Ay.getNexusConfig({ session: e4 })).endpoints || [];
          return (0, A.ZQ)({ category: "nexus-connection", message: "Nexus config fetched for reconnection", data: { endpoints: t4 }, level: "info" }), 0 === t4.length ? he() : (pe = t4, t4);
        } catch (e5) {
          return (0, w.uo)(`getNexusConfig failed: ${e5}`), he();
        }
      }), de2);
      if (ge) {
        try {
          !(function(e4, t4, n4, i3, r2, c2, d3, l2, p2, m2) {
            const v2 = t4.getState();
            true !== v2?.app?.features?.nexusAbly ? (function(e5, t5, n5) {
              const i4 = (0, s2.s)(((e6) => e6()), 5e3);
              e5.addListener(L, ((e6) => {
                const s3 = e6, { conversationId: r3, createdByUserId: o2, deliveryChannel: c3, clientAssignedUuid: d4, customBotState: u2, isOperatorPart: l3 } = s3.eventData, { webSocketEnqueuedAt: p3 } = s3;
                if (c3 && -1 === c3.indexOf("web")) return;
                const { user: h2 } = t5.getState();
                e6.eventData?.cmr && (0, w.sq)("missing_replies_new_comment_event_received", { client_assigned_uuid: e6.eventData?.clientAssignedUuid, conversation_id: e6.eventData?.conversationId, destination: e6["nx.Destination"] }), (0, A.ZQ)({ category: "get-conversation", message: "Nexus New Comment event received", data: { conversationId: r3, createdByUserId: o2 }, level: "info" });
                const g2 = () => t5.dispatch(n5(a.Ay, r3, { isUpdating: true, clientAssignedUuid: d4, webSocketEnqueuedAt: p3, customBotState: u2, isOperatorPart: l3, requestOrigin: "Nexus New Comment", eventData: e6.eventData }));
                o2 === h2.id ? i4(g2) : g2();
              }));
            })(e4, t4, n4) : (function(e5, t5, n5) {
              const i4 = (0, s2.s)(((e6) => e6()), 5e3);
              e5.addListener(L, (async (e6) => {
                const s3 = e6, { conversationId: r3, createdByUserId: o2, deliveryChannel: c3, clientAssignedUuid: d4, customBotState: u2, isOperatorPart: l3 } = s3.eventData, { webSocketEnqueuedAt: p3 } = s3;
                if (c3 && -1 === c3.indexOf("web")) return;
                const { user: h2 } = t5.getState();
                e6.eventData?.cmr && (0, w.sq)("missing_replies_new_comment_event_received", { client_assigned_uuid: e6.eventData?.clientAssignedUuid, conversation_id: e6.eventData?.conversationId, destination: e6["nx.Destination"] }), (0, A.ZQ)({ category: "get-conversation", message: "Nexus New Comment event received - fetching conversation", data: { conversationId: r3, createdByUserId: o2 }, level: "info" });
                try {
                  if ((0, x.SK)()) return;
                  const s4 = () => t5.dispatch(n5(a.Ay, r3, { isUpdating: true, clientAssignedUuid: d4, webSocketEnqueuedAt: p3, customBotState: u2, isOperatorPart: l3, requestOrigin: "Nexus New Comment (Ably)", eventData: e6.eventData }));
                  o2 === h2.id ? i4(s4) : s4();
                } catch (e7) {
                  (0, w.uo)(`addNewCommentEventListenerWithAbly: ${e7}`);
                }
              }));
            })(e4, t4, n4);
            e4.addListener(j, ((e5) => {
              const { conversationId: n5 } = e5.eventData;
              t4.dispatch(i3(n5));
            })), e4.addListener(P, ((e5) => {
              const { conversationId: n5 } = e5.eventData;
              t4.dispatch(c2(n5));
            })), e4.addListener(H, ((e5) => {
              const { conversationId: n5, adminId: s3, adminName: i4, adminAvatar: o2, hasDefaultAvatar: c3, isBot: d4, hasAI: u2, showAvatar: l3, loadingStatus: p3, openerPending: h2, clientId: g2, acknowledgementPart: m3, writingFirstMessage: f2 } = e5.eventData;
              if (f2) return;
              if (void 0 !== p3 && -1 === Object.values(R.s1).indexOf(p3)) {
                const { session: e6 } = t4.getState();
                return void (0, A.wd)(`Unsupported loadingStatus received in adminIsTyping event - conversationId: ${n5}, appId: ${e6?.appId}, status: ${p3}`);
              }
              const { participant: v3, streamingPart: y3 } = (0, S.Lf)(t4.getState());
              let _2;
              m3 && v3 && (_2 = Object.assign({}, (0, a.wj)((0, E.O)(m3)), { author: { id: v3.id, avatar: v3.avatar, firstName: v3.firstName, initial: v3.initial, type: "admin", isAdmin: true, isBot: true, isSelf: false }, uxStyle: y3?.uxStyle, metadata: y3?.metadata })), t4.dispatch(r2(n5, { adminId: s3, firstName: i4, avatarUrl: ae(o2, c3), isBot: d4, hasAI: u2, showAvatar: l3, loadingStatus: p3, openerPending: true === h2 || void 0, lastActiveAt: _2?.createdAt ? _2.createdAt : /* @__PURE__ */ new Date(), clientId: g2, acknowledgementPart: _2 }));
            })), e4.addListener(F, ((e5) => {
              const s3 = e5.eventData.cardUri, i4 = (0, u.Gm)(t4.getState());
              i4 && (0, C.iu)(i4, s3) && t4.dispatch(n4(a.Ay, i4.id, { isUpdating: true, requestOrigin: "Nexus Messenger card update" }));
            })), e4.addListener(U, ((e5) => {
              const { conversationId: s3 } = e5.eventData, i4 = (0, u.Gm)(t4.getState());
              i4?.id === String(s3) && t4.dispatch(n4(a.Ay, s3, { isUpdating: true, requestOrigin: "Nexus Conversation part update" }));
            })), e4.addListener($, ((e5) => {
              const n5 = e5.eventData.tour, { user: s3 } = t4.getState();
              (0, w.Jr)(s3, "received_nexus", "tour", "messenger", null, { tour_id: n5.id }), s3.isPresent && t4.dispatch(d3(n5.id));
            })), e4.addListener(z, ((e5) => {
              const { entity_id: n5, entity_type: s3, event_metadata: i4 } = e5.eventData, { user: r3 } = t4.getState();
              (0, w.Jr)(r3, "received_nexus", "new_content", "messenger", null, { entity_id: n5, entity_type: s3 }), s3 === f.w.BANNER_VIEW ? t4.dispatch(l2(n5, i4)) : s3 === f.w.SURVEY_PROGRESS && t4.dispatch(p2(n5, s3));
            })), e4.addListener(V, (() => {
              const { session: e5 } = t4.getState();
              re((() => {
                t4.dispatch(m2(a.Ay, e5, window.parent.location.href, null, null, {}, true, void 0, "apiUpdate"));
              }));
            })), e4.addListener(q, ((e5) => {
              const { checklist_id: n5, checklist_progress_id: s3, task_id: i4 } = e5.eventData;
              t4.dispatch((0, h.Bd)(n5, Number(s3), i4));
            })), e4.addListener(W, (() => {
              re((() => {
                t4.dispatch((0, h.ow)());
              }));
            })), e4.addListener(G, ((e5) => {
              const { user: n5 } = t4.getState(), { conversationId: s3, hostname: i4, organizationId: r3, userVerificationEnabled: o2 } = e5.eventData;
              (0, w.Jr)(n5, "received_nexus", "handover_to_salesforce_in_app_messaging", "messenger", null, { conversation_id: s3 });
              const a2 = (0, N.bx)(n5);
              t4.dispatch((0, g.w)(a2, i4, s3, r3, o2));
            })), e4.addListener(K, ((e5) => {
              const { conversationId: n5, title: s3 } = e5.eventData;
              t4.dispatch((0, k.xJ)(n5, s3));
            })), e4.addListener(J, ((e5) => {
              const n5 = e5.eventData?.conversationId || void 0;
              re((() => t4.dispatch((0, O.Zy)({ force: true, conversationId: n5 }))));
            })), e4.addListener(Q, ((e5) => {
              const n5 = e5.eventData?.conversationId, s3 = e5.eventData?.queuePositionText;
              null != n5 && void 0 !== s3 && "" !== s3 && t4.dispatch((0, k.A9)(String(n5), s3));
            }));
            const y2 = (e5, n5) => {
              (0, T.v)(t4.dispatch, { conversationId: e5, part: n5 });
            };
            e4.addListener(B, ((e5) => {
              const n5 = (0, S.Lf)(t4.getState()), { participant: s3, streamingPart: i4 } = n5;
              if (!s3) return;
              const { conversationId: r3, tokenSequenceIndex: o2, e2eMetricId: c3, traceparent: d4 } = e5.eventData, l3 = Object.assign({}, (0, a.wj)((0, E.O)(e5.eventData)), { author: { id: s3.id, avatar: s3.avatar, firstName: s3.firstName, initial: s3.initial, type: "admin", isAdmin: true, isBot: true, isSelf: false }, uxStyle: i4?.uxStyle, metadata: i4?.metadata });
              y2(r3, l3);
              const p3 = (0, u.VN)(t4.getState(), r3);
              c3 && 0 === o2 && p3 && (0, w.sq)("received_first_streamed_token", { client_assigned_uuid: c3, timestamp: Date.now() }), M.f.onTokenReceived(e5, d4);
            })), e4.addGlobalListener(((e5) => {
              o.NI.report((() => ({ source: "nexus", direction: "receive", name: e5.eventName, data: e5 }))), (0, A.ZQ)({ category: "nexus-connection", message: "Nexus event received", data: { event: e5 }, level: "info" }), e5.eventName !== B && t4.dispatch((0, b.bE)(e5.eventName));
            }));
          })(ge, i2, d2, D2, ne2, se2, c.os, p.E3, m.$N, _.oi);
        } catch (e4) {
          (0, w.uo)(`addRealtimeListeners: ${e4}`), te(ge);
        }
        return ge;
      }
    }
    const ie = (0, s2.s)(((e3) => e3()), 5e3, { leading: true, trailing: true }), re = (0, s2.s)(((e3) => e3()), 1e3);
    function oe(e3) {
      void 0 === e3 || ee(e3) || ((0, A.ZQ)({ category: "nexus-connection", message: "Performing manual healthcheck", level: "info" }), e3.performHealthCheck());
    }
    const ae = (e3, t3) => !t3 && e3 && 0 === e3.indexOf("http") ? e3 : void 0, ce = (e3) => void 0 !== e3 && Array.isArray(e3.endpoints) && e3.endpoints.length > 0, de = (e3) => (0, d.HV)(e3.split("/"))?.split("-")[0], ue = (e3, t3, n3) => ce(e3) && ce(t3) ? n3 || ((e4, t4) => de(e4) !== de(t4))(e3.endpoints[0], t3.endpoints[0]) : !ce(e3) && ce(t3) || ce(e3) && !ce(t3);
  }, 12952(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274), r = n2(87602);
    function o(e3, t3) {
      e3.aiSuggestions = t3.map(((e4) => e4.text)), e3.aiSuggestionGroupMap = {};
      for (const n3 of t3) e3.aiSuggestionGroupMap[n3.text] = n3.groupUuid;
    }
    function a(e3, t3) {
      const n3 = t3?.ecommerceSmartSuggestionWidget;
      Array.isArray(n3) && (e3.widgetSuggestions = n3.map(((e4) => e4.text)));
    }
    const c = (0, s2.Z0)({ name: "aiSuggestions", initialState: { aiSuggestionsAvailable: false, aiSuggestions: [], aiSuggestionGroupMap: {}, widgetSuggestions: null }, reducers: { setAiSuggestionsAvailable: (e3, t3) => {
      e3.aiSuggestionsAvailable = t3.payload;
    }, setAiSuggestionGroups: (e3, t3) => {
      o(e3, t3.payload);
    } }, extraReducers: (e3) => {
      e3.addCase(i.Rwq, ((e4, t3) => {
        a(e4, t3.user.launcherSettings);
        const n3 = t3.user.launcherSettings?.layout?.aiSuggestions;
        void 0 !== n3 && o(e4, n3);
      })), e3.addCase(r.tz, ((e4, t3) => {
        a(e4, t3.payload);
        const n3 = t3.payload.layout?.aiSuggestions;
        void 0 !== n3 && o(e4, n3);
      }));
    } }), { setAiSuggestionsAvailable: d, setAiSuggestionGroups: u } = c.actions, l = c.reducer;
    n2.d(t2, ["Ay", 0, l, "Jq", 0, d, "NO", 0, u, "y4", 0, (e3) => e3.aiSuggestions.aiSuggestionGroupMap, "zg", 0, (e3) => e3.aiSuggestions.widgetSuggestions ?? []]);
  }, 3459(e2, t2, n2) {
    "use strict";
    var s2 = n2(66274), i = n2(5603), r = n2(93982), o = n2(52e3), a = n2(45199), c = n2(15452), d = n2(7290);
    const u = { lastOpenAtTimestamp: 0, isBooting: false, isBooted: false, bootFailed: false, isRehydrated: false, isMessengerOpen: false, pendingLauncherFocus: false, isMounted: false, isWaitingForOpenContent: true, openContentLoadingFailed: false, isErrorReportingDisabled: false, isOverrideSamplingEnabled: false, isIntercomLinkEnabled: false, customFont: void 0, features: { anonymousInboundMessages: false, aiTitles: false, googleAnalytics: false, inboundMessages: false, googleAnalytics4Integration: false }, cookieDomain: void 0, plugins: [], userConversationGifsEnabled: true, userConversationEmojisEnabled: true, attachmentSettings: { conversationMediaEnabled: true, conversationFilesEnabled: true, conversationGifsEnabled: true, conversationUploadExtensions: [], conversationVoiceNotesEnabled: true }, isDeveloperWorkspace: false, upfrontEmailCollection: { upfrontEmailCollectionSubmitted: false, upfrontEmailCollectionSetting: "never", upfrontEmailCollectorShowing: false }, selfServeSuggestionsMatch: false, accessToTeammateEnabled: true, activeAdmins: [], customGoogleAnalyticsTrackerId: void 0, temporaryExpectationsMessage: null, hideLightweightAppMessenger: false, hasTheMessengerBeenOpened: false, navigateToPath: null, openConfig: { unifiedStyling: true, openTo: void 0, spaces: [], userHasReceivedChecklists: false, userHasLiveNewsfeed: false, userHasTickets: false }, officeHoursResponse: void 0, path: "/", userTicketEmailFollowUpsEnabled: false, conversationStateSyncSettings: { enabled: false, syncInterval: 1e4, startTimeout: 1e4 }, userPartUxStyle: void 0, poweredBy: void 0, hideConversationHeader: false, themeMode: void 0, ticketTerminology: "ticket", hideNotifications: false, customEmojiMap: /* @__PURE__ */ new Map(), customEmojisLoading: false, openRequestInFlightSince: 0 }, l = (0, c.Z0)({ name: "app", initialState: u, reducers: { appMounted(e3) {
      e3.isMounted = true;
    } }, extraReducers: (e3) => {
      e3.addCase(s2.P2I, ((e4, t3) => {
        const { cookieDomain: n3, hideConversationHeader: s3, hideNotifications: i2 } = t3.customizationAttributes;
        e4.bootFailed = false, e4.isBooting = !e4.isBooted, e4.cookieDomain = n3, e4.hideConversationHeader = s3, e4.hideNotifications = i2;
      })), e3.addCase(s2.Rwq, ((e4, t3) => {
        const { customFont: n3, customGoogleAnalyticsTrackerId: s3, expectedResponseDelay: i2, expectedResponseDelayTranslationKey: r2, features: o2, helpCenterSiteUrl: a2, isAudioEnabled: c2, isDeveloperWorkspace: d2, isErrorReportingDisabled: u2, isIntercomLinkEnabled: l2, isOverrideSamplingEnabled: p2, lastActiveAt: h2, launcherExpectedResponseDelayTranslationKey: g, name: m, officeHoursResponse: f, originCookieDomain: v, realtimeConfig: y, plugins: _, smsEnabled: b, emailFollowUpsEnabled: S, hideReadReceipts: w, teamGreeting: I, teamIntro: A, temporaryExpectationsMessage: C, upfrontEmailCollectionSetting: E, useCacheFor: T, userConversationGifsEnabled: k, userConversationEmojisEnabled: O, openConfig: R, localizedExpectedResponseDelayShortText: M, localizedExpectedResponseDelayLongText: x, articleAutoReactionEnabled: N, conversationHistoryTtlDays: P, themeMode: L, ticketTerminology: U, logoUrl: j, logoDarkUrl: D } = t3.user.app, H = T?.includes("inbound_conversations_disabled") && (e4.isRehydrated || e4.isBooted) ? e4.inboundConversationsDisabled : t3.user.app.inboundConversationsDisabled;
        Object.assign(e4, { bootFailed: false, customFont: n3, customGoogleAnalyticsTrackerId: s3, expectedResponseDelay: i2, expectedResponseDelayTranslationKey: r2, features: o2, helpCenterSiteUrl: a2, inboundConversationsDisabled: H, isAudioEnabled: c2, isBooted: true, isBooting: false, isDeveloperWorkspace: d2, isErrorReportingDisabled: u2, isIntercomLinkEnabled: l2, isOverrideSamplingEnabled: p2, lastActiveAt: h2, launcherExpectedResponseDelayTranslationKey: g, logoUrl: "dark" === L ? D : j, name: m, officeHoursResponse: f, originCookieDomain: v, realtimeConfig: y, plugins: _ ?? [], smsEnabled: b, emailFollowUpsEnabled: S, hideReadReceipts: w, teamGreeting: I, teamIntro: A, temporaryExpectationsMessage: C, userConversationGifsEnabled: k, userConversationEmojisEnabled: O, articleAutoReactionEnabled: N, conversationHistoryTtlDays: P, upfrontEmailCollection: Object.assign({}, e4.upfrontEmailCollection, { upfrontEmailCollectionSetting: E }), openConfig: R, localizedExpectedResponseDelayShortText: M, localizedExpectedResponseDelayLongText: x, themeMode: L, ticketTerminology: U, logoLightUrl: j, logoDarkUrl: D });
      })), e3.addCase(s2.oJu, ((e4, t3) => (t3.isIdentityVerificationError ? (e4.bootFailed = true, e4.isBooting = false, e4.isBooted = false) : e4.bootFailed = e4.isBooting, e4))), e3.addCase(r.WF.pending.toString(), ((e4) => {
        e4.isWaitingForOpenContent = true, e4.openRequestInFlightSince = Date.now();
      })), e3.addCase(r.WF.fulfilled.toString(), ((e4, t3) => {
        e4.isWaitingForOpenContent = false, e4.openContentLoadingFailed = false, e4.userTicketEmailFollowUpsEnabled = t3.payload?.userTicketEmailFollowUpsEnabled, e4.attachmentSettings = t3.payload?.attachmentSettings, e4.conversationStateSyncSettings = t3.payload?.conversationStateSyncSettings, e4.messengerOpenRequestId = t3.payload?.intercomRequestId, e4.userPartUxStyle = t3.payload?.userPartUxStyle || { container: d.gi.bubble }, e4.poweredBy = t3.payload?.poweredBy, e4.openRequestInFlightSince = 0, e4.openUserRole = t3.payload?.userRole ?? null, t3.payload?.generatedPlanConversationId && (e4.generatedPlanConversationId = t3.payload.generatedPlanConversationId);
      })), e3.addCase(r.WF.rejected.toString(), ((e4, t3) => {
        e4.isWaitingForOpenContent = false, e4.openContentLoadingFailed = true, e4.messengerOpenRequestId = t3.payload?.intercomRequestId, e4.openRequestInFlightSince = 0;
      })), e3.addCase(o.fetchNewConversationContent.fulfilled, ((e4, t3) => {
        t3.payload?.userRole && (e4.openUserRole = t3.payload.userRole);
      })), e3.addCase(s2.J4C, ((e4, t3) => {
        e4.isMessengerOpen = true, e4.hideLightweightAppMessenger = t3.hideLightweightAppMessenger, e4.hasTheMessengerBeenOpened = true, e4.pendingLauncherFocus = false;
      })), e3.addCase(a.o, ((e4, t3) => {
        e4.pendingLauncherFocus = t3.payload;
      })), e3.addCase(s2.nQ0, ((e4) => {
        e4.isMessengerOpen = false, e4.lastOpenAtTimestamp = Date.now(), e4.openRequestInFlightSince = 0;
      })), e3.addCase(s2.qjS, ((e4) => {
        e4.openRequestInFlightSince = 0, e4.demoVariant = void 0, e4.plugins = [];
      })), e3.addCase(s2.r2x, ((e4, t3) => {
        Object.assign(e4, t3.state.app, { features: Object.assign({}, e4.features, t3.state.app.features), isRehydrated: true, demoVariant: void 0 });
      })), e3.addCase(s2.hp7, ((e4) => {
        e4.upfrontEmailCollection = Object.assign({}, e4.upfrontEmailCollection, { upfrontEmailCollectorShowing: !e4.upfrontEmailCollection.upfrontEmailCollectorShowing });
      })), e3.addCase(s2.n1W, ((e4, t3) => {
        e4.accessToTeammateEnabled = t3.accessToTeammateEnabled, e4.selfServeSuggestionsMatch = t3.selfServeSuggestionsMatch, e4.activeAdmins = t3.activeAdmins || [], e4.activeBot = t3.activeBot;
      })), e3.addCase(s2.XiA, ((e4) => {
        e4.upfrontEmailCollection = Object.assign({}, e4.upfrontEmailCollection, { upfrontEmailCollectionSubmitted: true });
      })), e3.addCase(s2.oIU, ((e4, t3) => {
        e4.privacyPolicyNotice = { paragraph: t3.paragraph, isDismissed: t3.isDismissed };
      })), e3.addCase(s2.uND, ((e4, t3) => {
        e4.hideNotifications = t3.hide;
      })), e3.addCase(s2.zkd, ((e4, t3) => {
        e4.customEmojiMap = t3.customEmojis, void 0 !== t3.loading && (e4.customEmojisLoading = t3.loading);
      })), e3.addCase(s2.veB, ((e4, t3) => {
        e4.isBooted = true, e4.isBooting = false, e4.bootFailed = false, e4.isWaitingForOpenContent = false, e4.accessToTeammateEnabled = true, e4.inboundConversationsDisabled = false, e4.demoVariant = t3.variant, t3.variant === i.j.sales_messenger && (e4.features = Object.assign({}, e4.features, { anonymousInboundMessages: true, inboundMessages: true, spotlightRightAlign: true }));
      })), e3.addCase(s2.zKw, ((e4, t3) => {
        e4.features = Object.assign({}, e4.features, t3.features);
      })), e3.addDefaultCase(((e4) => e4));
    } }), { appMounted: p } = l.actions, h = l.reducer;
    n2.d(t2, ["Ay", 0, h, "KI", 0, p]);
  }, 44341(e2, t2, n2) {
    "use strict";
    n2.d(t2, { A8: () => a, Sq: () => c, T8: () => o });
    var s2 = n2(15452), i = n2(66274);
    const r = ["id", "uploadType"];
    let o = (function(e3) {
      return e3.FileSizeTooLarge = "file_size", e3.UploadFailed = "upload_failed", e3.ForbiddenFileExtension = "forbidden_file_extension", e3;
    })({}), a = (function(e3) {
      return e3.NotStarted = "not_started", e3.Initialized = "initialized", e3.PreviewComplete = "preview_complete", e3.InProgress = "in_progress", e3.Completed = "completed", e3.Failed = "failed", e3;
    })({}), c = (function(e3) {
      return e3.File = "file", e3.Image = "image", e3;
    })({});
    const d = { images: [], gridImages: {}, files: {} }, u = (e3, t3) => {
      const n3 = {};
      for (const [s3, i2] of Object.entries(e3)) s3 !== t3 && (n3[s3] = i2);
      return n3;
    }, l = (e3) => {
      Object.values(e3).forEach(((e4) => {
        e4?.metadata?.previewUrl && URL.revokeObjectURL(e4.metadata.previewUrl);
      }));
    }, p = [i.vxn, i.EmX, i.u_9, i.nQ0, i.qjS], h = { id: "", file: new File([], ""), uploadType: c.File, status: a.NotStarted, uploadError: null, metadata: {} }, g = (0, s2.Z0)({ name: "composerDrafts", initialState: d, reducers: { updateFileDraft(e3, t3) {
      const n3 = t3.payload, { id: s3, uploadType: i2 } = n3, o2 = (function(e4, t4) {
        if (null == e4) return {};
        var n4 = {};
        for (var s4 in e4) if ({}.hasOwnProperty.call(e4, s4)) {
          if (-1 !== t4.indexOf(s4)) continue;
          n4[s4] = e4[s4];
        }
        return n4;
      })(n3, r), a2 = i2 === c.File ? "files" : "gridImages";
      e3[a2][s3] || (e3[a2][s3] = Object.assign({}, h, { id: s3, uploadType: i2, metadata: { fileAddedAt: Date.now() } }));
      const d2 = e3[a2][s3]?.metadata ?? {}, u2 = o2.metadata ?? {}, l2 = u2 ? Object.assign({}, d2, u2) : d2, p2 = Object.fromEntries(Object.entries(o2).filter((([e4, t4]) => void 0 !== t4 && "metadata" !== e4)));
      e3[a2][s3] = Object.assign({}, e3[a2][s3], p2, { metadata: l2 });
    }, removeFileDraft(e3, t3) {
      const n3 = t3.payload;
      if (!n3) return;
      const s3 = ((e4, t4) => t4 in e4.files ? "files" : t4 in e4.gridImages ? "gridImages" : null)(e3, n3);
      if (!s3) return;
      const i2 = e3[s3][n3];
      i2?.metadata?.previewUrl && URL.revokeObjectURL(i2.metadata.previewUrl), "files" === s3 ? e3.files = u(e3.files, n3) : "gridImages" === s3 && (e3.gridImages = u(e3.gridImages, n3));
    }, clearFileDrafts(e3) {
      l(e3.gridImages), e3.files = {}, e3.gridImages = {};
    }, appendImageDraft(e3, t3) {
      const n3 = Object.assign({}, t3.payload, { status: a.NotStarted, uploadError: null });
      var s3, i2;
      e3.images = (s3 = e3.images, i2 = n3, s3.some(((e4) => e4.id === i2.id)) ? s3 : [...s3, i2]);
    }, updateImageDraft(e3, t3) {
      e3.images = ((e4, t4, n3) => {
        const s3 = e4.findIndex(((e5) => e5.id === t4));
        if (-1 === s3) return e4;
        const i2 = [...e4];
        return i2[s3] = n3, i2;
      })(e3.images, t3.payload.id, t3.payload.image);
    }, removeImageDraft(e3, t3) {
      var n3, s3;
      e3.images = (n3 = e3.images, s3 = t3.payload, n3.filter(((e4) => e4.id !== s3)));
    }, clearImageDrafts(e3) {
      e3.images = [];
    } }, extraReducers: (e3) => {
      e3.addMatcher(((e4) => -1 !== p.indexOf(e4.type)), ((e4) => (l(e4.gridImages), Object.assign({}, e4, d))));
    } }), { appendImageDraft: m, updateImageDraft: f, removeImageDraft: v, clearImageDrafts: y, updateFileDraft: _, removeFileDraft: b, clearFileDrafts: S } = g.actions, w = g.reducer;
    n2.d(t2, ["Ay", 0, w, "Km", 0, p, "Px", 0, v, "X0", 0, y, "aw", 0, S, "nX", 0, _, "sq", 0, b, "vp", 0, m, "yy", 0, f]);
  }, 9128(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Ay: () => c }), n2.dn(c);
    var s2 = n2(22979), i = n2(66274), r = n2(66854);
    const o = (() => {
      const e3 = "composer-suggestions-disabled-at", t3 = (0, r.$)()?.intercomSettings?.app_id;
      return t3 ? `${t3}-${e3}` : e3;
    })();
    const a = { loading: false, isViewed: false, isDismissed: (function() {
      const e3 = s2.L.get(o), t3 = e3 ? parseInt(e3) : 0;
      return !!t3 && Date.now() - t3 < 2592e6;
    })() || false, suggestions: [], prompt: [], priority: 0 };
    function c(e3 = a, t3) {
      switch (t3.type) {
        case i.IKJ:
          return "" === t3.composerContent ? Object.assign({}, e3, { isViewed: false }) : e3;
        case i.A99: {
          const { priority: n4 } = t3, s3 = e3.isViewed || (t3?.composerSuggestions?.suggestions?.length || 0) > 0;
          return (n4 || 0) < (e3?.priority || 0) ? e3 : t3.composerSuggestions ? Object.assign({}, e3, t3.composerSuggestions, { priority: n4, loading: false, isViewed: s3 }) : Object.assign({}, a, { isViewed: e3.isViewed, isDismissed: e3.isDismissed, priority: n4 });
        }
        case i.r_1:
          return Object.assign({}, e3, { loading: t3.loadingStatus });
        case i.iDd:
          return n3 = Date.now(), s2.L.set(o, n3), Object.assign({}, e3, { isDismissed: true });
        default:
          return e3;
      }
      var n3;
    }
    n2.d(t2, ["n6", 0, a]);
  }, 50558(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274), r = n2(44971);
    const o = 1e9, a = { isOpen: false, query: "", activeIndex: o, navigationCount: 0, queryNavigationCount: 0 }, c = (0, s2.Z0)({ name: "conversationSearch", initialState: a, reducers: { open: (e3) => {
      e3.isOpen = true;
    }, close: () => a, setQuery: (e3, t3) => {
      e3.query = t3.payload, e3.activeIndex = o, t3.payload || (e3.navigationCount = 0), e3.queryNavigationCount = 0;
    }, step: (e3, t3) => {
      const { direction: n3, total: s3 } = t3.payload;
      if (0 === s3) return;
      const i2 = Math.min(e3.activeIndex, s3 - 1);
      e3.activeIndex = (i2 + n3 + s3) % s3, e3.navigationCount += 1, e3.queryNavigationCount += 1;
    }, resetNavigation: (e3) => {
      e3.activeIndex = o, e3.navigationCount = 0, e3.queryNavigationCount = 0;
    } }, extraReducers: (e3) => {
      e3.addMatcher(((e4) => e4.type === i.qjS || e4.type === i.nQ0), (() => a)), e3.addMatcher((0, s2.i0)(r.ap, r.Gf, r.QT), (() => a));
    } }), { open: d, close: u, setQuery: l, step: p, resetNavigation: h } = c.actions, g = c.reducer;
    n2.d(t2, ["Ay", 0, g, "Ch", 0, h, "NY", 0, l, "PM", 0, p, "VN", 0, u, "cu", 0, (e3) => e3.conversationSearch, "ho", 0, d]);
  }, 44971(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452);
    const i = (0, s2.Z0)({ name: "embeddedComposer", initialState: { embedConfigured: false, expanded: false, fillsHostRegion: false, hostRegionMounted: false, hostRegionEverReported: false, restingHeight: null, settledHeight: null, expandSource: null, collapseSource: null }, reducers: { expand: (e3, t3) => {
      e3.expanded = true, e3.hostRegionEverReported = true, e3.expandSource = t3.payload, null !== e3.settledHeight && (e3.restingHeight = e3.settledHeight);
    }, collapse: { reducer: (e3, t3) => {
      e3.expanded = false, e3.collapseSource = t3.payload;
    }, prepare: (e3 = "host_api") => ({ payload: e3 }) }, panelUnmounted: (e3) => {
      e3.expanded = false, e3.restingHeight = null;
    }, hostRegionReleased: (e3) => {
      e3.hostRegionEverReported && (e3.expanded = false, e3.fillsHostRegion = false, e3.restingHeight = 0);
    }, setFillsHostRegion: (e3, t3) => {
      const n3 = t3.payload;
      e3.embedConfigured = true, e3.fillsHostRegion = n3, n3 && (e3.hostRegionEverReported = true), ((e4) => null !== e4.restingHeight && e4.restingHeight > 0)(e3) || (e3.restingHeight = e3.settledHeight);
    }, hostRegionHandedToLayout: (e3) => {
      (e3.embedConfigured || e3.hostRegionEverReported) && (e3.fillsHostRegion = true, e3.hostRegionEverReported = true);
    }, setHostRegionMounted: (e3, t3) => {
      e3.hostRegionMounted = t3.payload;
    }, setRestingHeight: (e3, t3) => {
      e3.expanded || (e3.hostRegionEverReported = true, e3.restingHeight = t3.payload, e3.settledHeight = t3.payload);
    }, raiseRestingHeight: (e3, t3) => {
      e3.expanded || null !== e3.restingHeight && t3.payload <= e3.restingHeight || (e3.hostRegionEverReported = true, e3.restingHeight = t3.payload);
    } } }), { expand: r, collapse: o, hostRegionHandedToLayout: a, hostRegionReleased: c, panelUnmounted: d, raiseRestingHeight: u, setFillsHostRegion: l, setHostRegionMounted: p, setRestingHeight: h } = i.actions, g = i.reducer;
    n2.d(t2, ["$6", 0, p, "Ay", 0, g, "E1", 0, u, "E9", 0, a, "Gf", 0, d, "QT", 0, c, "Z6", 0, l, "aI", 0, h, "ap", 0, o, "fT", 0, r]);
  }, 19707(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(8120), r = n2(93982);
    const o = (0, s2.Z0)({ name: "expectationSetting", initialState: {}, reducers: {}, extraReducers: (e3) => {
      e3.addCase(r.WF.fulfilled.type, ((e4, t3) => {
        if (!r.WF.fulfilled.match(t3)) return e4;
        const { expectationSetting: n3 } = t3.payload;
        return n3 && (e4.newConversationPrompt = n3.newConversationPrompt, e4.header = n3.header), e4;
      }));
    } }).reducer, a = (e3) => e3.expectationSetting, c = (0, i.Mz)(a, ((e3) => e3?.newConversationPrompt?.cta)), d = (0, i.Mz)(a, ((e3) => e3?.header));
    n2.d(t2, ["Ay", 0, o, "CL", 0, d, "hH", 0, c]);
  }, 46167(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(15452).Z0)({ name: "finVoiceCall", initialState: { active: false }, reducers: { setFinVoiceCallActive(e3, t3) {
      e3.active = t3.payload;
    } } }), { setFinVoiceCallActive: i } = s2.actions, r = s2.reducer;
    n2.d(t2, ["Ay", 0, r, "Np", 0, (e3) => Boolean(e3.finVoiceCall?.active), "aQ", 0, i]);
  }, 87602(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274);
    const r = (e3) => "undefined" != typeof window && window.matchMedia ? window.matchMedia(e3) : null, o = "(prefers-color-scheme: dark)", a = (e3, t3) => {
      const { themeMode: n3 } = e3, s3 = t3 || n3, i2 = ((e4) => void 0 !== e4.colorLight ? e4 : { colorLight: e4.color, secondaryColorLight: e4.secondaryColor, launcherLogoLightUrl: e4.launcherLogoUrl })(e3), a2 = r(o), c2 = "dark" === s3 || "system" === s3 && true === a2?.matches;
      return Object.assign({}, e3, i2, { color: c2 ? e3.colorDark : i2.colorLight, secondaryColor: c2 ? e3.secondaryColorDark : i2.secondaryColorLight, launcherLogoUrl: c2 ? e3.launcherLogoDarkUrl : i2.launcherLogoLightUrl });
    }, c = (0, s2.Z0)({ name: "launcherSettings", initialState: { isLoading: true }, reducers: { requestLauncherSettings: (e3) => Object.assign({}, e3, { isLoading: true }), receiveLauncherSettings: (e3, t3) => Object.assign({}, a(t3.payload), { isLoading: false }) }, extraReducers: (e3) => {
      e3.addCase(i.Rwq, ((e4, t3) => Object.assign({}, t3.user.launcherSettings, { isLoading: false }))), e3.addCase(i.r2x, ((e4, t3) => t3.state.launcherSettings)), e3.addCase(i.Ke8, ((e4, t3) => {
        const { themeMode: n3 } = t3;
        return Object.assign({}, a(Object.assign({}, e4, { themeMode: n3 })), { isLoading: false });
      })), e3.addCase(i.veB, ((e4, t3) => {
        const { action_color: n3 = "", background_color: s3 = "" } = t3.settings;
        return { isLoading: false, alignment: "right", color: n3, colorDark: n3, colorLight: n3, hasRequiredFeatures: true, horizontalPadding: 0, instantBootEnabled: false, secondaryColor: s3, secondaryColorDark: s3, secondaryColorLight: s3, showLauncher: false, updatedAt: 0, verticalPadding: 0, zIndex: 2147483e3, glowColor: t3.settings.glow_color, linkColor: t3.settings.link_color };
      }));
    } }), { receiveLauncherSettings: d, requestLauncherSettings: u } = c.actions, l = c.reducer;
    n2.d(t2, ["Ay", 0, l, "FD", 0, a, "_6", 0, (e3) => {
      const t3 = r(o);
      if (!t3) return () => {
      };
      const n3 = () => {
        e3({ type: i.Ke8, themeMode: "system" });
      };
      return t3.addEventListener("change", n3), () => {
        t3.removeEventListener("change", n3);
      };
    }, "tX", 0, u, "tz", 0, d]);
  }, 43817(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274);
    const r = { reportedReceivedPartIds: {} }, o = (0, s2.Z0)({ name: "notificationMetrics", initialState: r, reducers: { markReceivedMetricReported(e3, t3) {
      e3.reportedReceivedPartIds[t3.payload] = true;
    } }, extraReducers: (e3) => {
      e3.addCase(i.qjS, (() => r));
    } }), { markReceivedMetricReported: a } = o.actions, c = o.reducer;
    n2.d(t2, ["A", 0, c, "c", 0, a]);
  }, 27656(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(36577);
    const r = { connectionState: i.FL, ablyConnectionState: i.FL, lastMessageType: "NONE", lastMessageReceivedAt: 0, lastNewCommentReceivedAt: 0 };
    function o(e3) {
      const t3 = [e3.nexusConnectionState, e3.ablyConnectionState];
      t3.some(((e4) => e4 === i.w3)) ? e3.connectionState = i.w3 : t3.some(((e4) => e4 === i.gK)) ? e3.connectionState = i.gK : e3.connectionState = i.a$;
    }
    const a = (0, s2.Z0)({ name: "realtimeConnection", initialState: r, reducers: { setNexusConnectionStatus(e3, t3) {
      if (e3.nexusConnectionState = t3.payload, o(e3), "undefined" != typeof window) {
        window.nexusConnectionState = t3.payload;
      }
    }, setAblyConnectionStatus(e3, t3) {
      e3.ablyConnectionState = t3.payload, o(e3);
    }, setAblyChannelState(e3, t3) {
      e3.ablyChannelState = t3.payload;
    }, messageReceived(e3, t3) {
      const n3 = t3.payload, s3 = Date.now();
      e3.lastMessageReceivedAt = s3, e3.lastMessageType = n3, "NewComment" === n3 && (e3.lastNewCommentReceivedAt = s3);
    } } }), { setNexusConnectionStatus: c, setAblyConnectionStatus: d, setAblyChannelState: u, messageReceived: l } = a.actions, p = a.reducer;
    n2.d(t2, ["Ay", 0, p, "Tp", 0, d, "bE", 0, l, "lx", 0, u, "uQ", 0, c]);
  }, 51883(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452);
    const i = (0, s2.VP)("@@router/CHANGE_LOCATION"), r = (0, s2.VP)("@@router/NAVIGATION"), o = (0, s2.VP)("@@router/INITIALIZE"), a = (0, s2.VP)("@@router/RESET"), c = (0, s2.VP)("@@router/ROUTE_RESTORED"), d = { isInitialized: false, navigationQueue: [], action: void 0, location: void 0, restoredPathname: void 0 }, u = (0, s2.Z0)({ name: "router", initialState: d, reducers: {}, extraReducers: (e3) => {
      e3.addCase(o, ((e4) => {
        e4.isInitialized = true, e4.navigationQueue = [];
      })), e3.addCase(a, ((e4) => {
        e4.isInitialized = false, e4.navigationQueue = [], e4.restoredPathname = void 0;
      })), e3.addCase(c, ((e4, t3) => {
        e4.restoredPathname = t3.payload;
      })), e3.addCase(r, ((e4, t3) => {
        if (!e4.isInitialized) {
          if (e4.restoredPathname && "string" == typeof t3.payload.to) {
            const [n3] = t3.payload.to.split(/[?#]/);
            n3 !== e4.restoredPathname && (e4.restoredPathname = void 0);
          }
          e4.navigationQueue.push(t3.payload);
        }
      })), e3.addCase(i, ((e4, t3) => {
        e4.action = t3.payload.action, e4.location = t3.payload.location;
        const n3 = t3.payload.pendingPathname ?? t3.payload.location.pathname;
        e4.restoredPathname && n3 !== e4.restoredPathname && (e4.restoredPathname = void 0);
      }));
    } }).reducer;
    n2.d(t2, ["C_", 0, u, "FV", 0, a, "HC", 0, (e3, t3) => r({ to: e3, state: Object.assign({}, t3, { replace: true }) }), "OE", 0, () => r({ to: -1 }), "U$", 0, c, "Uc", 0, i, "VC", 0, (e3, t3) => r({ to: e3, state: t3 }), "yr", 0, o, "zN", 0, r]);
  }, 48074(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274);
    const r = (0, s2.Z0)({ name: "sidePanel", initialState: { width: null, presentation: null }, reducers: { setSidePanelWidth: (e3, t3) => {
      e3.width = t3.payload;
    }, setSidePanelPresentation: (e3, { payload: t3 }) => {
      const n3 = e3.presentation;
      n3?.open === t3.open && n3.width === t3.width && n3.mode === t3.mode || (e3.presentation = t3);
    }, sidePanelReleased: (e3) => {
      e3.presentation?.open && (e3.presentation = { open: false, width: 0, mode: e3.presentation.mode });
    } }, extraReducers: (e3) => {
      e3.addCase(i.r2x, ((e4, t3) => {
        const n3 = t3.state.sidePanel?.width;
        void 0 !== n3 && (e4.width = n3);
      }));
    } }), { setSidePanelWidth: o, setSidePanelPresentation: a, sidePanelReleased: c } = r.actions, d = r.reducer;
    n2.d(t2, ["Ay", 0, d, "Hc", 0, c, "Wb", 0, a, "w", 0, o]);
  }, 91062(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(15452).Z0)({ name: "help", initialState: { searchPerformed: false }, reducers: { searchPerformed(e3) {
      e3.searchPerformed = true;
    } } }), { searchPerformed: i } = s2.actions, r = s2.reducer;
    n2.d(t2, ["A", 0, r, "J", 0, i]);
  }, 18034(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(41609), r = n2(73637), o = n2(54788), a = n2(62238), c = n2(66274), d = n2(54248), u = n2(45344);
    const l = { header: void 0, isFetched: false, isFetching: false, isFailed: false, isStale: true, cards: [] }, p = (0, i.S4)("home/getHomeData", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: i2 } = n3;
      let c2;
      try {
        c2 = await r.Ay.getHomeData(i2);
      } catch (e4) {
        return t3.rejectWithValue(e4);
      }
      (c2.cards || []).forEach(((e4) => {
        "messenger_app" === e4.type && s3((0, a._D)(r.Ay, e4));
      })), s3(v(c2));
      const d2 = h(c2);
      return d2 && (s3((0, o.Uw)(d2.conversations)), s3((0, o.o7)(r.Ay, d2.conversations)), s3(g(d2.conversations))), c2;
    }), { condition: (e3, { getState: t3 }) => {
      const n3 = t3();
      return ((e4) => {
        const { isFetching: t4, isFetched: n4, isStale: s3 } = e4.home;
        return !t4 && !n4 && s3;
      })(n3) && (0, d.XL)(n3);
    } }), h = (e3) => e3.cards.find(((e4) => "recent_conversation" === e4.type)), g = (e3) => ({ type: c._U8, conversations: e3 }), m = (e3, t3) => {
      const n3 = void 0 !== t3.colorLight ? { typeLight: t3.typeLight, colorLight: t3.colorLight, fadeToWhite: t3.fadeToWhite, imageUrlLight: t3.imageUrlLight, gradientLight: t3.gradientLight } : { typeLight: t3.type, colorLight: t3.color, fadeToWhite: t3.fadeToWhite, imageUrlLight: t3.imageUrl, gradientLight: t3.gradient }, { typeDark: s3, colorDark: i2, fadeToDark: r2, imageDarkUrl: o2, gradientDark: a2, animated: c2, enabled: d2 } = t3, u2 = "dark" === e3 ? { fadeToTheme: r2, imageUrl: o2, gradient: a2, type: s3, color: i2 } : { fadeToTheme: n3.fadeToWhite, imageUrl: n3.imageUrlLight, gradient: n3.gradientLight, type: n3.typeLight, color: n3.colorLight };
      return Object.assign({ animated: c2, enabled: d2, typeLight: n3.typeLight, typeDark: s3, colorLight: n3.colorLight, colorDark: i2, fadeToWhite: n3.fadeToWhite, fadeToDark: r2, imageUrlLight: n3.imageUrlLight, imageDarkUrl: o2, gradientLight: n3.gradientLight, gradientDark: a2 }, u2);
    }, f = (0, s2.Z0)({ name: "home", initialState: l, reducers: { setHomeHeaderContent(e3, t3) {
      const { background: n3, content: s3, themeMode: i2 } = t3.payload, r2 = m(i2, n3), { textColorType: o2, textColorTypeDark: a2, logoUrl: c2, logoDarkUrl: d2 } = s3;
      e3.header = Object.assign({}, t3.payload, { background: r2, content: Object.assign({}, s3, { textColorTypeLight: o2, textColorTypeDark: a2, textColorType: "dark" === i2 ? a2 : o2, logoUrl: "dark" === i2 ? d2 : c2, logoLightUrl: c2, logoDarkUrl: d2 }) });
    }, getHomeDataComplete(e3, t3) {
      e3.cards = t3.payload.cards || [];
    }, setHomeDataStale(e3, t3) {
      t3.payload && (e3.isFetched = false), e3.isStale = t3.payload;
    } }, extraReducers: (e3) => {
      e3.addCase(p.pending, ((e4) => {
        e4.isFetching = true, e4.isFetched = false, e4.isFailed = false, e4.isStale = false, e4.failureCode = void 0;
      })), e3.addCase(p.fulfilled, ((e4) => {
        e4.isFetching = false, e4.isFetched = true, e4.isFailed = false, e4.isStale = false;
      })), e3.addCase(p.rejected, ((e4, t3) => {
        e4.isFetching = false, e4.isFetched = false, e4.isFailed = true, e4.isStale = false, e4.failureCode = (0, u.gd)(t3.payload);
      })), e3.addCase(c.E_N, ((e4) => {
        e4.isFetched = false, e4.isStale = true, e4.cards = [];
      })), e3.addCase(c.Ke8, ((e4, t3) => {
        const { themeMode: n3 } = t3;
        if (!e4.header) return;
        const { background: s3, content: i2 } = e4.header;
        if (!s3 || !i2) return;
        const r2 = m(n3, s3), { textColorTypeLight: o2, textColorTypeDark: a2, logoLightUrl: c2, logoDarkUrl: d2 } = i2;
        let u2;
        u2 = "dark" === n3 ? { textColorType: a2, logoUrl: d2 } : { textColorType: o2, logoUrl: c2 }, e4.header = Object.assign({}, e4.header, { background: Object.assign({}, s3, r2), content: Object.assign({}, i2, u2) });
      }));
    } }), { getHomeDataComplete: v, setHomeHeaderContent: y, setHomeDataStale: _ } = f.actions, b = f.reducer;
    n2.d(t2, ["Ay", 0, b, "P0", 0, v, "RM", 0, _, "US", 0, y, "yM", 0, p]);
  }, 64807(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66799), r = n2(66838), o = n2(73637);
    const a = (0, n2(41609).S4)("tasks/getTasksData", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: a2 } = n3, { isFetching: c2, isFetched: u2 } = n3.tasks;
      if (c2 || u2 || !a2) return;
      s3(d());
      const { checklists: l } = await o.Ay.loadChecklists(a2);
      (0, r.I)(l) || s3((0, i.X_)(o.Ay.buildChecklists(l), false));
    })), c = (0, s2.Z0)({ name: "tasks", initialState: { isFetched: false, isFetching: false, isFailed: false }, reducers: { getTasksDataRequest(e3) {
      e3.isFetching = true, e3.isFetched = false, e3.isFailed = false;
    } }, extraReducers: (e3) => {
      e3.addCase(a.fulfilled.type, ((e4) => {
        e4.isFetching = false, e4.isFetched = true, e4.isFailed = false;
      }));
    } }), { getTasksDataRequest: d } = c.actions, u = c.reducer;
    n2.d(t2, ["Ay", 0, u, "ZF", 0, a]);
  }, 65e3(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(21129), r = n2(73637), o = n2(66274), a = n2(41609), c = n2(18034);
    const d = (0, a.S4)("tickets/getTicketsData", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: o2 } = n3, { isFetching: a2 } = n3.tickets;
      if (a2) return;
      s3(f());
      const { ticketsPortalUrl: c2, conversationsPortalUrl: d2 } = await r.Ay.getTicketsContent(o2), { tickets: u2, nextPage: l2 } = await r.Ay.getTickets(o2, e3);
      s3((0, i.Vf)(u2, l2)), s3((0, i.YK)(c2)), s3((0, i.V0)(d2));
    })), u = (0, a.S4)("tickets/getConversationsPortalUrl", (async (e3, t3) => {
      const { session: n3 } = t3.getState(), { conversationsPortalUrl: s3 } = await r.Ay.getTicketsContent(n3);
      t3.dispatch((0, i.V0)(s3));
    }), { condition: (e3, { getState: t3 }) => null === t3().tickets.conversationsPortalUrl }), l = (0, a.S4)("tickets/getTicketDetails", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: o2 } = n3;
      if (!e3) return;
      let a2;
      s3(v({ ticketId: e3 }));
      try {
        a2 = await r.Ay.getTicketDetails(o2, e3);
      } catch (e4) {
        return t3.rejectWithValue(e4);
      }
      return a2 ? (s3((0, i.uG)(a2)), false === a2.read && s3(p(a2.id)), a2) : void 0;
    })), p = (0, a.S4)("tickets/updateTicketAsRead", (async (e3, t3) => {
      const n3 = t3.getState(), s3 = t3.dispatch, { session: o2 } = n3;
      s3((0, i.U3)(e3));
      try {
        await r.Ay.markTicketAsRead(o2, e3);
      } catch (t4) {
        s3((0, i.Xy)(e3));
      }
    })), h = (0, s2.Z0)({ name: "tickets", initialState: { ticketsPortalUrl: null, conversationsPortalUrl: null, isFetched: false, isFetching: false, isFailed: false, dataById: {}, recentTicketIds: null }, reducers: { getTicketsDataRequest(e3) {
      e3.isFetching = true, e3.isFetched = false, e3.isFailed = false;
    }, getTicketsDetailsRequest(e3, t3) {
      e3.dataById[t3.payload.ticketId] && (e3.dataById[t3.payload.ticketId] = Object.assign({}, e3.dataById[t3.payload.ticketId], { isFetching: true }));
    } }, extraReducers: (e3) => {
      e3.addCase(d.fulfilled, ((e4) => {
        e4.isFetching = false, e4.isFetched = true, e4.isFailed = false;
      })), e3.addCase(o.fEC, ((e4, t3) => {
        const n3 = t3?.conversation?.ticket;
        n3 && m(e4, [n3]);
      })), e3.addCase(o.uvI, ((e4, t3) => {
        const n3 = t3?.conversation?.ticket;
        n3 && m(e4, [n3]);
      })), e3.addCase(o.mGX, ((e4, t3) => {
        const n3 = t3?.conversations?.conversations;
        if (!n3) return;
        m(e4, n3.map(((e5) => e5.ticket)).filter(((e5) => Boolean(e5))));
      })), e3.addCase(o._4J, ((e4, t3) => {
        m(e4, t3.tickets), void 0 !== t3.nextPage && (e4.nextPage = t3.nextPage);
      })), e3.addCase(o.$XJ, ((e4, t3) => {
        e4.ticketsPortalUrl = t3.ticketsPortalUrl;
      })), e3.addCase(o.m5t, ((e4, t3) => {
        e4.conversationsPortalUrl = t3.conversationsPortalUrl;
      })), e3.addCase(o.SvA, ((e4, t3) => {
        const n3 = t3.ticket;
        n3 && (e4.dataById[n3.id] = Object.assign({}, e4.dataById[n3.id], n3, { conversationButton: n3.conversationButton ?? null, isFetching: false }));
      })), e3.addCase(o.n2_, ((e4, t3) => {
        const n3 = t3.id, s3 = e4.dataById[n3];
        s3 && (e4.dataById[s3.id] = Object.assign({}, s3, { read: true }));
      })), e3.addCase(o.clu, ((e4, t3) => {
        const n3 = t3.id, s3 = e4.dataById[n3];
        s3 && (e4.dataById[s3.id] = Object.assign({}, s3, { read: false }));
      })), e3.addCase(c.P0, ((e4, t3) => {
        const n3 = g(t3.payload)?.tickets;
        void 0 !== n3 && (m(e4, n3), e4.recentTicketIds = n3.map(((e5) => e5.id)));
      }));
    } }), g = (e3) => e3.cards.find(((e4) => "recent_tickets" === e4.type));
    function m(e3, t3) {
      t3.forEach(((t4) => {
        e3.dataById[t4.id] ? e3.dataById[t4.id] = Object.assign({}, e3.dataById[t4.id], t4) : e3.dataById[t4.id] = t4;
      }));
    }
    const { getTicketsDataRequest: f, getTicketsDetailsRequest: v } = h.actions, y = h.reducer;
    n2.d(t2, ["Ay", 0, y, "C", 0, p, "Ip", 0, d, "mY", 0, u, "rs", 0, l]);
  }, 8953(e2, t2, n2) {
    "use strict";
    var s2 = n2(15452), i = n2(66274), r = n2(54248), o = n2(48213), a = n2(26703), c = n2(41609), d = n2(18034), u = n2(54788), l = n2(79070), p = n2(50160), h = n2(64807), g = n2(65e3);
    const m = (0, c.S4)("spaces/noop", (async () => {
    })), f = { loading: m, home: d.yM, new_conversation: m, messages: u._C, help: l.I8, news: p.L2, tasks: h.ZF, tickets: g.Ip }, v = [a.Ij, a.rK], y = (0, c.S4)("spaces/prefetchAllSpaceContent", (async (e3, t3) => {
      const n3 = t3.getState();
      ((0, o.Ad)(n3).conversationOnly ? v : (0, r.$B)(n3)).forEach(((e4) => {
        t3.dispatch(S(e4));
      }));
    })), _ = (0, c.S4)("spaces/prefetchInitialSpaceContent", (async (e3, t3) => {
      const n3 = (0, r.qB)(t3.getState());
      return n3 === a.Zh && t3.dispatch(S(a.ND)), t3.dispatch(S(n3));
    })), b = (0, c.S4)("spaces/prefetchTasksSpaceContent", (async (e3, t3) => {
      if (-1 !== (0, r.$B)(t3.getState()).map(((e4) => e4.id)).indexOf(a.Ul.id)) return t3.dispatch(S(a.Ul));
    })), S = (0, c.S4)("spaces/prefetchSpaceContent", (async (e3, t3) => {
      if (!e3) return t3.rejectWithValue("Space does not exist");
      try {
        return await t3.dispatch(f[e3.id]()), t3.fulfillWithValue(e3);
      } catch (n3) {
        return t3.rejectWithValue(e3);
      }
    }), { condition: (e3, { getState: t3 }) => ((e4, t4) => true !== e4.spaces.dataPrefetchedBySpace[t4?.id])(t3(), e3) }), w = (0, s2.Z0)({ name: "spaces", initialState: { dataPrefetchedBySpace: {} }, reducers: {}, extraReducers: (e3) => {
      e3.addCase(i.E_N, ((e4) => {
        e4.dataPrefetchedBySpace = {};
      })), e3.addCase(S.pending, ((e4, t3) => {
        const n3 = t3.meta.arg;
        n3 && (e4.dataPrefetchedBySpace[n3.id] = true);
      })), e3.addMatcher(((e4) => e4.type === i.wAs), ((e4) => {
        e4.dataPrefetchedBySpace = {};
      }));
    } }).reducer;
    n2.d(t2, ["Ay", 0, w, "KT", 0, y, "LV", 0, _, "pR", 0, b]);
  }, 63798(e2, t2, n2) {
    "use strict";
    n2.d(t2, { u: () => r });
    var s2 = n2(66274);
    const i = [];
    function r(e3 = i, t3) {
      switch (t3.type) {
        case s2.E_N:
          return i;
        case s2.xgN:
          if (t3.ticketTypes) return t3.ticketTypes;
          break;
        case s2.ATE:
          return [...e3.map(((e4) => (e4.id === t3.ticketTypeId && (e4.isFetching = true), Object.assign({}, e4))))];
        case s2.m7r:
        case s2.hrJ:
          return [...e3.map(((e4) => (e4.id === t3.ticketTypeId && (e4.isFetching = false), Object.assign({}, e4))))];
      }
      return e3;
    }
    n2.d(t2, ["r", 0, (e3) => ({ type: s2.xgN, ticketTypes: e3 })]);
  }, 1194(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(41609);
    const r = (e3) => e3.routerHistory, o = (0, s2.Mz)([r, (e3, t3) => t3], ((e3, t3) => {
      const n3 = e3.index + t3;
      return n3 >= 0 && n3 < e3.history.length ? e3.history[n3] : null;
    }));
    n2.d(t2, ["Jl", 0, (e3) => (0, i.GV)(((t3) => o(t3, e3))), "nW", 0, o]);
  }, 38475(e2, t2, n2) {
    "use strict";
    n2.d(t2, { _D: () => C, u5: () => y, Lf: () => T, Sl: () => M, qn: () => O, Ei: () => R, Np: () => x, xw: () => w, Eu: () => P, Er: () => B, rp: () => h, eI: () => V, VR: () => A, O9: () => $, uv: () => F, mn: () => q, ve: () => g, CO: () => j, LO: () => W, QS: () => S, MK: () => b, km: () => c.km, mB: () => c.mB, Tf: () => m, fB: () => D, a3: () => v, mF: () => f, ji: () => H, q2: () => l, Jh: () => U, TB: () => L, K1: () => N, ed: () => k, Nl: () => p, bA: () => z, J: () => _, Bf: () => I });
    var s2 = n2(97132), i = n2(76722), r = n2(4018), o = n2(38883), a = n2(1067), c = n2(46495), d = n2(67751);
    const u = ({ app: e3 }) => e3, l = (0, s2.Mz)(i.Gm, u, ((e3, t3) => ({ isEnabled: t3.privacyPolicyNotice && !t3.privacyPolicyNotice?.isDismissed && !e3?.userParticipated, privacyPolicyNoticeText: t3.privacyPolicyNotice?.paragraph }))), p = (0, s2.Mz)(l, i.Gm, u, ((e3, t3, n3) => {
      if (!e3.isEnabled || !e3.privacyPolicyNoticeText) return false;
      return !!!n3?.features?.newPrivacyPolicyLayout || !t3?.id;
    })), h = ({ app: e3 }) => e3, g = (0, s2.Mz)(h, ((e3) => e3?.features || {})), m = ({ app: e3 }) => e3.isWaitingForOpenContent, f = ({ app: e3 }) => e3.openContentLoadingFailed, v = ({ app: e3 }) => e3.officeHoursResponse, y = ({ app: e3 }) => e3.activeAdmins, _ = ({ app: e3 }) => e3.ticketTerminology, b = (e3) => {
      const t3 = e3.app.attachmentSettings;
      return t3?.conversationGifsEnabled ?? e3.app.userConversationGifsEnabled;
    }, S = (e3) => {
      const t3 = e3.app.attachmentSettings;
      return t3?.conversationEmojisEnabled ?? e3.app.userConversationEmojisEnabled ?? true;
    }, w = (e3) => {
      const t3 = e3.app.attachmentSettings;
      return t3?.conversationUploadExtensions.map(((e4) => "." + e4)).join(",");
    }, I = (e3) => {
      const { conversationFilesEnabled: t3, conversationMediaEnabled: n3 } = e3.app.attachmentSettings || {};
      return t3 || n3;
    }, A = (e3) => e3.app.attachmentSettings?.conversationVoiceNotesEnabled ?? false, C = (e3) => e3.app.accessToTeammateEnabled, E = { useBotUX: false }, T = (e3) => void 0 === e3.app.activeBot ? E : e3.app.activeBot, k = (e3) => !!e3.app?.activeBot?.useBotUX, O = (0, s2.Mz)(((e3) => e3.app), ((e3) => e3.user), ((e3) => e3.article), ((e3, t3, n3) => {
      if (n3.articleId && !n3.inSearchBrowse && n3.isStandalone) return false;
      if (e3.inboundConversationsDisabled) return false;
      return !("user" === t3.role ? !e3.features.inboundMessages : !e3.features.anonymousInboundMessages);
    })), R = (0, s2.Mz)(O, ((e3) => e3.user), a.A, ((e3, t3, n3) => !!e3 && !(t3.preventMultipleInboundConversation && n3))), M = (0, s2.Mz)(((e3) => e3.app), R, ((e3, t3) => e3.articleAutoReactionEnabled && t3)), x = (0, s2.Mz)([R, (e3) => e3.app.helpCenterSiteUrl], ((e3, t3) => !e3 && !!t3)), N = (e3) => {
      if (!e3) return false;
      const { officeHoursResponse: t3 } = e3.app, n3 = { only_outside_of_office_hours: !!t3, always: true, never: false }, { role: s3, userSuppliedEmail: a2 } = e3.user, { upfrontEmailCollectionSetting: c2, upfrontEmailCollectionSubmitted: d2 } = e3.app.upfrontEmailCollection, u2 = e3.session && e3.session.email, l2 = (0, i.Gm)(e3);
      return (!l2 || !l2.isEmailAttributeCollectorInserted) && (!a2 && (-1 !== ["visitor", "lead"].indexOf(s3) && (!u2 && (!d2 && (!(function(e4) {
        return !!e4 && ((0, r.Qz)(e4) && !(0, o.HV)(e4.parts).author.isBot);
      })(l2) && n3[c2])))));
    };
    const P = (e3) => e3.app.color, L = (e3) => e3.user.searchRequiredBeforeConversation, U = (0, s2.Mz)(L, R, C, ((e3, t3, n3) => e3 && t3 && n3)), j = (e3) => e3.app.hideLightweightAppMessenger, D = (e3) => e3.lightweightApp?.isActive || false, H = (e3) => e3.router?.location?.pathname, B = (e3) => e3.app.isBooted, F = (e3) => e3.app?.customFont, $ = (e3) => e3.app?.customEmojisLoading || false, z = (e3) => e3.app?.userTicketEmailFollowUpsEnabled, V = (e3) => e3.app.conversationStateSyncSettings, q = (e3) => e3.app?.demoVariant, W = (e3) => (0, d.z)() || !!e3.app?.demoVariant;
  }, 98447(e2, t2, n2) {
    "use strict";
    var s2 = n2(26703), i = n2(97132), r = n2(21498);
    const o = (e3) => e3.article || {}, a = (0, i.Mz)(o, ((e3) => e3.articles || {}), ((e3, t3) => e3?.activeArticleId ? t3[e3.activeArticleId] : void 0)), c = (e3) => !(!e3.article.inSearchBrowse || !e3.article.activeArticleId), d = (e3) => e3.article.fromHomeScreenSuggestions, u = (0, i.Mz)(c, d, ((e3, t3) => Boolean(e3 || t3))), l = (0, i.Mz)(a, u, ((e3, t3) => t3 ? e3 : null)), p = (e3) => e3.router?.location?.pathname === `/${s2.ZL.id}` || e3.router?.location?.pathname.startsWith("/help/collection/"), h = (0, i.Mz)(a, c, ((e3) => e3.article.isStandalone), p, ((e3, t3, n3, s3) => !!n3 || null !== e3 && t3 && s3)), g = (s2.ZL.id, (e3) => e3.article.isLoaded), m = (0, i.Mz)(((e3) => !!e3.chrome.expansionTransitionComplete), r.IS, ((e3, t3) => !(!t3 && !e3))), f = (0, i.Mz)(g, m, ((e3, t3) => e3 && t3)), v = (0, i.Mz)(g, m, ((e3, t3) => !e3 && t3));
    n2.d(t2, ["EB", 0, l, "Wm", 0, f, "Ws", 0, p, "ZV", 0, (e3) => e3.articleCollections, "_9", 0, a, "hb", 0, o, "jv", 0, (e3) => e3.article?.viewStack?.length ?? 0, "p8", 0, h, "th", 0, v, "vT", 0, c, "zO", 0, d]);
  }, 13505(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(33472), r = n2(31620), o = n2(53309), a = n2(87799);
    const c = (e3) => e3.user.unreadNewsItemsCount || 0, d = (0, s2.Mz)(o.BN, ((e3) => e3.user.unreadTicketsCount), ((e3, t3) => t3 || e3.filter(((e4) => false === e4.read && (0, a.vn)(e4))).length || 0)), u = (0, s2.Mz)(i.j, c, r.uT, d, ((e3, t3, n3, s3) => ({ loading: { activeNotificationCount: 0, hasPassiveNotifications: false }, new_conversation: { activeNotificationCount: 0, hasPassiveNotifications: false }, home: { activeNotificationCount: 0, hasPassiveNotifications: false }, messages: { activeNotificationCount: e3, hasPassiveNotifications: false }, help: { activeNotificationCount: 0, hasPassiveNotifications: false }, news: { activeNotificationCount: 0, hasPassiveNotifications: t3 > 0 }, tasks: { activeNotificationCount: n3, hasPassiveNotifications: false }, tickets: { activeNotificationCount: 0, hasPassiveNotifications: s3 > 0 } }))), l = (0, s2.Mz)(u, ((e3) => {
      let t3 = 0;
      return Object.values(e3).forEach(((e4) => {
        t3 += e4.activeNotificationCount;
      })), t3;
    })), p = (0, s2.Mz)(i.j, c, r.uT, d, ((e3, t3, n3, s3) => e3 + t3 + n3 + s3 > 0));
    n2.d(t2, ["KI", 0, u, "UM", 0, l, "cV", 0, p]);
  }, 79583(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132);
    const i = (e3) => e3.browseMode, r = (0, s2.Mz)(i, (({ isOpen: e3 }) => e3)), o = (0, s2.Mz)(i, (({ fetchedCollections: e3 }) => !e3)), a = (0, s2.Mz)(i, (({ hasViewedAnArticle: e3 }) => e3)), c = (0, s2.Mz)(i, (({ phrase: e3, hideResultsWithDelay: t3, searchResults: n3 }) => (e3 || t3) && 0 === n3.length)), d = (0, s2.Mz)(i, (({ closeTransitionEnded: e3 } = {}) => !e3)), u = (0, s2.Mz)(i, (({ hasSearchResults: e3, showSearchResults: t3 }) => e3 || t3));
    n2.d(t2, ["FQ", 0, (e3) => e3.browseMode?.phrase, "HQ", 0, d, "Hi", 0, u, "P5", 0, c, "Rz", 0, a, "mE", 0, (e3) => e3.browseMode?.searchResults, "qZ", 0, r, "sO", 0, (e3) => e3.browseMode?.searchedPhrase, "wc", 0, o]);
  }, 36397(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132);
    const i = (e3) => e3.checklist;
    n2.d(t2, ["F", 0, () => (0, s2.Mz)(i, ((e3) => e3?.currentlyResolvingTaskId || null))]);
  }, 31620(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(51949), r = n2(60345), o = n2(66838);
    const a = (0, s2.Mz)(((e3) => e3.checklists), ((e3) => e3)), c = (0, s2.Mz)(a, ((e3) => e3.filter(((e4) => e4.status !== i.vb.Complete)).sort(((e4, t3) => t3.publishedAt.getTime() - e4.publishedAt.getTime()))[0])), d = (0, s2.Mz)(a, ((e3) => e3.length > 1)), u = (0, s2.Mz)(a, ((e3) => (0, o.I)(e3) ? [] : e3?.flatMap(((e4) => e4.taskGroups.flatMap(((e5) => e5.tasks)))))), l = (0, s2.Mz)(u, ((e3) => e3 ? e3.filter(((e4) => e4.hasNonContentEventPredicates && !e4.isComplete)) : [])), p = (0, s2.Mz)(a, ((e3) => e3.sort(((e4, t3) => e4.status === i.vb.Complete && (0, r.Gk)(e4) ? 1 : t3.status === i.vb.Complete && (0, r.Gk)(t3) ? -1 : e4.receivedAt instanceof Date && t3.receivedAt instanceof Date ? t3.receivedAt.getTime() - e4.receivedAt.getTime() : t3.publishedAt.getTime() - e4.publishedAt.getTime())))), h = (0, s2.Mz)(a, ((e3) => e3.filter(((e4) => (e4.status === i.vb.New && "snippet" === e4.deliveryOption || e4.shouldRenotify) && !e4.dismissed)).map(((e4) => ({ type: "checklist", data: e4, receivedAt: e4.publishedAt }))))), g = (0, s2.Mz)(a, ((e3) => e3.filter(((e4) => e4.status === i.vb.New)).map(((e4) => ({ type: "checklist", data: e4, receivedAt: e4.publishedAt }))))), m = (0, s2.Mz)(g, ((e3) => e3.length || 0));
    n2.d(t2, ["A1", 0, h, "IM", 0, () => (0, s2.Mz)(a, ((e3) => {
      const t3 = e3?.filter(((e4) => e4.status === i.vb.New && "full" === e4.deliveryOption));
      if (t3?.length) return (0, r.jK)(t3);
    })), "J3", 0, d, "Ji", 0, a, "RK", 0, p, "V9", 0, c, "f$", 0, (e3) => (0, s2.Mz)(a, ((t3) => t3.length ? t3.find(((t4) => t4.checklistProgressId === e3)) : void 0)), "gH", 0, l, "uT", 0, m]);
  }, 76722(e2, t2, n2) {
    "use strict";
    n2.d(t2, { mc: () => l });
    var s2 = n2(97132), i = n2(53309), r = n2(14120), o = n2(53183);
    const a = (e3) => e3.conversations?.byId || {}, c = (e3) => e3.newConversation, d = (0, s2.Mz)([r.Vy, r.N7, a, c], ((e3, t3, n3, s3) => {
      let i2 = null;
      if (t3 ? i2 = s3 : e3 && n3[e3] && (i2 = n3[e3]), i2) return i2.composerState || (i2.composerState = s3?.composerState ?? { visible: false }), i2;
    })), u = (0, s2.Mz)([a, i.rC, (e3, t3) => t3, o.A], ((e3, t3, n3, s3) => {
      const i2 = e3[n3];
      if (i2) return i2.ticketId ? l(i2, t3) : Object.assign({}, i2, { lastTypingAdmin: s3 });
    }));
    function l(e3, t3) {
      const { ticketId: n3 } = e3;
      if (!n3) return e3;
      const s3 = t3[n3];
      return s3 ? Object.assign({}, e3, { ticket: s3 }) : e3;
    }
    n2.d(t2, ["BJ", 0, c, "Gm", 0, d, "VN", 0, u, "Vo", 0, (e3, t3) => t3 ? a(e3)[t3]?.parts : void 0]);
  }, 25417(e2, t2, n2) {
    "use strict";
    var s2 = n2(38883), i = n2(97132), r = n2(4018), o = n2(79708), a = n2(76722), c = n2(53309), d = n2(87799);
    const u = (0, i.Mz)([(e3) => (0, s2.zu)(e3.conversations.byId || {}), (e3) => e3.notificationTypeOverrides, c.rC], ((e3, t3, n3) => e3.filter(((e4) => !(0, r.Q4)(e4))).map(((e4) => (e4 = ((e5, t4) => {
      const n4 = (0, r.cA)(e5) || "", s3 = t4?.suppress && t4.suppress[n4], i2 = t4?.forceSnippet && t4.forceSnippet[n4];
      return Object.assign({}, e5, { suppress: s3 || false, forceSnippet: i2 || false });
    })(e4, t3), e4.ticketId && (e4 = (0, a.mc)(e4, n3)), e4))))), l = u, p = ["pointer"], h = (0, i.Mz)(u, ((e3) => e3.filter(((e4) => {
      if (e4.excludeFromConversationsList || !(0, d.vn)(e4.ticket) || e4.sharing?.canJoin) return false;
      const t3 = e4.parts[0];
      return !t3 || !(-1 !== p.indexOf(t3.messageType) && "disabled" === t3.replyType);
    })).sort(((e4, t3) => t3.lastPartCreatedAt.getTime() - e4.lastPartCreatedAt.getTime())))), g = (e3, t3) => !!t3.id && (e3.id === t3.ticketId || e3.conversationId === t3.id), m = (0, i.Mz)([h, c.xB], ((e3, t3) => t3?.length ? e3.filter(((e4) => !t3.some(((t4) => g(t4, e4))))) : e3)), f = (0, i.Mz)(h, ((e3) => !e3?.length)), v = (0, i.Mz)(f, ((e3) => e3.conversations.isFetching), ((e3, t3) => e3 && !t3)), y = (0, i.Mz)([(e3) => e3.conversations.byId, (e3, t3) => t3], ((e3, t3) => {
      const n3 = e3[t3];
      if (!n3) return;
      const { parts: s3 = [] } = n3, i2 = s3.find(((e4) => void 0 !== e4.tokenSequenceIndex));
      return i2 && (0, o.TS)(i2);
    }));
    n2.d(t2, ["Ay", 0, l, "DP", 0, f, "G5", 0, g, "L9", 0, y, "PE", 0, v, "Te", 0, m, "bX", 0, (e3) => e3.conversations, "dI", 0, h]);
  }, 63044(e2, t2, n2) {
    "use strict";
    n2.d(t2, { MD: () => I, b0: () => b, Ay: () => M, EO: () => A, YD: () => w, e_: () => O, Ds: () => _, ld: () => k, p: () => R, fJ: () => T, Ey: () => E, VR: () => S, YM: () => C });
    var s2 = n2(97132), i = n2(87602), r = (n2(70342), n2(67751)), o = n2(95879), a = n2(56955), c = n2(23756), d = n2(4444), u = n2(95187), l = n2(67554);
    var p = n2(48213);
    const h = (e3) => "left" === e3 || "center" === e3 || "right" === e3 ? e3 : void 0, g = (e3) => "number" == typeof e3 && Number.isFinite(e3) ? e3 : void 0, m = ({ serverValue: e3, hostValue: t3 }) => Math.min(Math.max(g(t3) ?? g(e3) ?? 0, 24), 200), f = ["left", "right", "center"], v = (e3) => Math.max(e3 || 20, 20), y = (e3) => e3 && ((e4) => f.indexOf(e4) >= 0)(e3) ? e3 : "right", _ = (e3) => !(0, r.z)() && "spotlight" === (0, p.NI)(e3), b = (0, s2.Mz)(((e3) => e3.customizationOverrides), ((e3) => e3.launcherSettings), ((e3) => e3.home), ((e3) => (0, p.e)(e3)), ((e3) => (0, p.Ad)(e3)), ((e3) => e3.app?.features), ((e3) => (0, p.Yx)(e3)), ((e3) => e3.embeddedComposer?.expanded), ((e3) => e3.embeddedComposer?.hostRegionMounted), ((e3) => _(e3)), ((e3 = {}, t3, n3, s3, r2, o2, a2, c2, d2, u2) => {
      const { alignment: l2, horizontalPadding: p2, verticalPadding: g2, zIndex: f2, productToursZIndex: _2 } = t3 || {}, { themeMode: b2 } = n3?.header || {}, { alignment: S2, autoOpen: w2, horizontalPadding: I2, verticalPadding: A2, zIndex: C2, productToursZIndex: E2, color: T2, secondaryColor: k2, themeMode: O2, launcherText: R2, hideCloseButton: M2, hideGradient: x, messengerWidth: N, messengerHeight: P, embedMessenger: L, embeddedComposer: U, cornerStyle: j, glowColor: D, composerStroke: H, linkColor: B, showBookMeetingButton: F, doNotShrink: $, launcherStyle: z } = e3, V = !!((U ?? o2?.messengerEmbeddedComposer) && a2 && L?.trim()), q = V && d2, W = q ? "light" : O2 || b2;
      let G = t3?.color, K = t3?.secondaryColor, J = t3?.launcherLogoUrl;
      if (t3 && !t3.isLoading) {
        const e4 = (0, i.FD)(t3, W);
        G = e4.color, K = e4.secondaryColor, J = e4.launcherLogoUrl;
      }
      const Q = u2 ? (({ featureEnabled: e4, serverValue: t4, hostValue: n4 }) => e4 ? h(n4) ?? h(t4) ?? "center" : "center")({ featureEnabled: !!o2?.spotlightRightAlign, serverValue: t3?.spotlightAlignment, hostValue: S2 }) : void 0, X = { sideSpacing: Q && "center" !== Q ? m({ serverValue: t3?.spotlightSideSpacing, hostValue: I2 }) : void 0, alignment: y(S2 || l2), autoOpen: void 0 !== w2 ? w2 : t3?.autoOpen, horizontalPadding: (Y = I2 || p2, Math.max(Y || 20, 20)), verticalPadding: v(A2 || g2), zIndex: C2 || f2, productToursZIndex: E2 || _2, color: T2 || G, secondaryColor: k2 || K, themeMode: W, launcherLogoUrl: J, launcherText: R2, hideCloseButton: M2, embeddedComposerEnabled: V, collapseToComposer: V && !c2, hideGradient: x, messengerWidth: void 0 !== N ? N : t3?.messengerWidth, messengerHeight: void 0 !== P ? P : t3?.messengerHeight, fullPageBackground: q ? "linear-gradient(248.35deg, #86cdff -11.3%, #f4f4fe 16.44%, #fff 28.3%, #fff 72.47%, #ebeafe 89.69%, #bec6f7 101.94%)" : void 0, embedMessenger: L, cornerStyle: void 0 !== j ? j : t3?.cornerStyle, glowColor: D || t3?.glowColor, composerStroke: H ?? !!t3?.composerStroke, linkColor: B || t3?.linkColor, showBookMeetingButton: void 0 !== F ? F : t3?.showBookMeetingButton, doNotShrink: $, launcherStyle: (Z = z, "pill" === Z ? "pill" : "button") };
      var Z, Y;
      return s3.defaultCustomization ? Object.assign({}, X, s3.defaultCustomization, { alignment: Q ?? s3.defaultCustomization.alignment }) : r2.alwaysVisible ? Object.assign({}, X, { autoOpen: true }) : X;
    })), S = (e3) => "overlay" === e3.customizationOverrides?.sidePanelBehavior ? "overlay" : "push", w = (e3) => !!e3.customizationOverrides?.hideConversationSwitcher, I = (e3) => "sidebar" !== e3.customizationOverrides?.conversationListPlacement || w(e3) ? "header" : "sidebar", A = (e3) => b(e3)?.fullPageBackground, C = (e3) => {
      const t3 = e3.customizationOverrides?.themeMode;
      return "dark" === t3 ? "dark" : "light" === t3 ? "light" : "dark" === e3.launcherSettings?.themeMode ? "dark" : "light";
    }, E = (e3, t3) => (0, o.l)(t3 || e3.customizationOverrides?.themeMode || e3.launcherSettings?.themeMode), T = (e3) => _(e3) ? C(e3) : null, k = (e3) => (0, p.Yp)(e3), O = (e3) => !!e3.launcherSettings?.isLoading && "widget" === k(e3) && !_(e3), R = (e3) => O(e3) ? void 0 : ((e4) => {
      const t3 = k(e4);
      return (0, a.f)(t3) ? d.e : "side_panel" === t3 ? u.H : _(e4) ? l.f : c.d;
    })(e3).messengerLayoutMetricsTag, M = b;
  }, 1067(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(97132).Mz)(((e3) => e3.openInboundConversationIds), ((e3) => e3?.length > 0));
    n2.d(t2, ["A", 0, s2]);
  }, 28824(e2, t2, n2) {
    "use strict";
    n2.d(t2, { $M: () => a });
    var s2 = n2(97132), i = n2(92417);
    const r = (0, s2.Mz)([(e3) => e3.inboundSuggestions], ((e3) => {
      if (!e3) return null;
      if (e3.previewSuggestions) return e3.previewSuggestions;
      return e3.allSuggestions && e3.allSuggestions.length > 0 ? (0, i.M)(e3.allSuggestions, "priority", "asc")[0] : null;
    })), o = (0, s2.Mz)([(e3) => e3.inboundSuggestions], ((e3) => {
      if (!e3) return null;
      if (e3.previewSuggestions) return e3.previewSuggestions;
      const t3 = e3.serverSideSuggestions?.rulesetId, n3 = (e3.allSuggestions ?? []).filter(((e4) => e4.rulesetId !== t3));
      return 0 === n3.length ? null : (0, i.M)(n3, "priority", "asc")[0];
    }));
    function a(e3, t3) {
      const n3 = o(e3)?.priority ?? null, s3 = t3?.priority ?? null;
      return { clientMatchPriority: n3, serverContentPriority: s3, higherPriorityCandidate: null !== n3 && null !== s3 && n3 < s3 };
    }
    n2.d(t2, ["$T", 0, r, "co", 0, o]);
  }, 46495(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(79583), r = n2(67751), o = n2(48213);
    const a = (e3) => !(0, r.z)() && "spotlight" === (0, o.NI)(e3), c = (0, s2.Mz)(((e3) => !!e3.app.isIntercomLinkEnabled), a, o.Ad, ((e3, t3, n3) => !t3 && !n3.hideIntercomLink && e3));
    (0, s2.Mz)(c, i.qZ, ((e3, t3) => e3 && !t3));
    n2.d(t2, ["km", 0, c, "mB", 0, a]);
  }, 87262(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(22979), r = n2(66838), o = n2(17238), a = n2(46495), c = n2(40482), d = n2(48213);
    const u = (0, s2.Mz)([(e3) => e3.launcher, (e3) => e3.launcherSettings, o.A, c.s, d.Ad], ((e3, t3, n3, s3, o2) => o2.forceLauncher ? "hide" !== e3.launcherEnabledOverride : !s3 && !o2.alwaysVisible && (!n3 && t3?.hasRequiredFeatures && (function(e4) {
      switch (e4.launcherEnabledOverride) {
        case "show":
          return true;
        case "hide":
          return false;
        default:
          return e4.isLauncherEnabled;
      }
    })(e3) && !(function(e4) {
      const t4 = i.s.get("intercom-snippet__intersection-mode");
      return !((0, r.I)(t4) || ("post-preview" === t4 ? e4.isLauncherEnabled : null === t4 || -1 !== ["inbound-custom-bot-preview", "outbound-custom-bot-preview", "inbound-custom-bot-local-preview", "outbound-custom-bot-local-preview"].indexOf(t4)));
    })(e3)))), l = (0, s2.Mz)([(e3) => e3.launcher, a.mB], ((e3, t3) => !t3 || "hide" !== e3.launcherEnabledOverride));
    n2.d(t2, ["A", 0, u, "Y", 0, l]);
  }, 17238(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(97132).Mz)([(e3) => e3.session], ((e3) => !(!e3 || !e3.token)));
    n2.d(t2, ["A", 0, s2]);
  }, 94792(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(97132).Mz)([(e3) => e3.app], ((e3) => e3.isMessengerOpen));
    n2.d(t2, ["A", 0, s2]);
  }, 53183(e2, t2, n2) {
    "use strict";
    const s2 = (e3, t3) => {
      if (e3.typingAdmins) {
        if ("LATEST" === t3) {
          const t4 = Object.keys(e3.typingAdmins).reduce(((e4, t5) => Math.max(e4, parseInt(t5, 10))), 0);
          return e3.typingAdmins[t4];
        }
        return e3.typingAdmins[t3];
      }
    };
    n2.d(t2, ["A", 0, s2]);
  }, 40295(e2, t2, n2) {
    "use strict";
    var s2 = n2(63044);
    n2.d(t2, ["R0", 0, (e3) => {
      const { app: t3 } = e3;
      return t3?.logoUrl;
    }, "XK", 0, (e3) => (0, s2.Ay)(e3).launcherLogoUrl || e3.launcherSettings?.launcherLogoUrl, "iH", 0, (e3) => e3.launcherSettings?.customPlaceholder, "nC", 0, (e3) => (0, s2.Ay)(e3).launcherText, "rX", 0, (e3) => e3.launcherSettings?.isLoading ?? true]);
  }, 40482(e2, t2, n2) {
    "use strict";
    var s2 = n2(63044);
    const i = (e3) => (0, s2.Ds)(e3) ? "spotlight" : "button";
    n2.d(t2, ["Y", 0, i, "s", 0, (e3) => "spotlight" === i(e3)]);
  }, 48213(e2, t2, n2) {
    "use strict";
    n2.d(t2, { e: () => v, Yx: () => y, Ad: () => f, NI: () => g, Yp: () => h });
    var s2 = n2(28802), i = n2(23756), r = n2(4444), o = n2(95187), a = n2(67554);
    function c(e3, { messengerM7: t3 = false } = {}) {
      switch (e3) {
        case "spotlight":
          return a.f;
        case "widget":
          return t3 ? i._ : i.d;
        case "full_page":
        case "embedded":
          return r.e;
        case "side_panel":
          return o.H;
        default:
          return s2.CS;
      }
    }
    var d = n2(56955), u = n2(21498), l = n2(67751), p = n2(41350);
    function h(e3) {
      return t3 = g(e3), (0, u.IS)() && !(0, d.f)(t3) ? "widget" : t3;
      var t3;
    }
    function g(e3) {
      const t3 = e3.customizationOverrides?.messengerLayout;
      if (t3?.length && "widget" !== t3) return t3;
      if (e3.messengerModeSwitcher) {
        const t4 = (0, p.IC)(e3);
        if (t4 && "widget" !== t4) return t4;
      }
      const n3 = e3.launcherSettings?.layout?.name;
      if ((0, d.M)(n3)) return n3;
      const s3 = e3.launcherSettings?.messengerLayout;
      return s3?.length && "widget" !== s3 ? s3 : "widget";
    }
    const m = (e3) => ({ messengerM7: !!e3.app?.features?.messengerM7 && ((0, l.z)() || "spotlight" !== g(e3)) }), f = (e3) => c(h(e3), m(e3)), v = (e3) => c((0, l.z)() ? "widget" : g(e3), m(e3)), y = (e3) => (0, d.f)(h(e3));
  }, 57065(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(25417), r = n2(4018);
    const o = (0, s2.Mz)(i.Ay, ((e3) => e3.filter(((e4) => {
      return !e4.read && "whatsapp" !== e4.currentChannel && !e4.forceSnippet && (t3 = e4, 1 === t3?.parts?.length && "full" === t3.parts[0]?.notificationType || (0, r.Qz)(e4)) && !(0, r.VI)(e4) && !("messageType" in e4 && "pointer" === e4.messageType) && !(0, r.XN)(e4) && !e4.preventEndUserReplies;
      var t3;
    })))), a = (0, s2.Mz)(((e3) => {
      const { conversations: { byId: t3 }, message: { conversationId: n3 } } = e3;
      return void 0 === n3 ? void 0 : t3[n3];
    }), o, ((e3, t3) => ((e4, t4) => {
      var n3;
      return void 0 === t4 || (n3 = t4, void 0 !== e4.find(((e5) => e5.id === n3.id))) || (0, r.XN)(t4) || e4.unshift(t4), e4;
    })(t3, e3))), c = a, d = (0, s2.Mz)(a, ((e3) => {
      const t3 = e3[0];
      return { isFetched: !!t3 && !(0, r.Q4)(t3), isFetching: Boolean(t3?.isFetching), conversationId: t3?.id };
    }));
    n2.d(t2, ["A", 0, c, "g", 0, d]);
  }, 71306(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132);
    const i = (e3) => e3.messengerSheet, r = ((0, s2.Mz)(i, ((e3) => e3.isSheetsDataLoading)), (0, s2.Mz)(i, ((e3) => e3.isSheetsDataLoaded))), o = (0, s2.Mz)(i, ((e3) => e3.isProxyLoaded)), a = (0, s2.Mz)(i, ((e3) => e3.sheetTitle)), c = (0, s2.Mz)(i, ((e3) => e3.isNavigating)), d = (0, s2.Mz)(i, ((e3) => e3.isOpen)), u = (0, s2.Mz)(i, ((e3) => e3.sourceCard)), l = (0, s2.Mz)(i, ((e3) => e3.url)), p = (0, s2.Mz)(i, ((e3) => e3.data)), h = (0, s2.Mz)(p, ((e3) => JSON.stringify(e3)));
    n2.d(t2, ["$I", 0, a, "IP", 0, d, "Lm", 0, o, "Uh", 0, l, "XS", 0, u, "aW", 0, c, "b0", 0, h, "d", 0, r]);
  }, 36046(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(40482);
    const r = (0, s2.Mz)(((e3) => e3.router.location), i.Y, ((e3, t3) => {
      if (!e3) return { context: "unknown", meta: {} };
      let n3 = "unknown";
      const s3 = {};
      if ("/messages/conversation/new" === e3.pathname) n3 = "new_conversation";
      else if (e3.pathname.startsWith("/messages/conversation/")) {
        const t4 = /\/messages\/conversation\/(\w+)/, i2 = e3.pathname.match(t4), r2 = i2 ? i2[1] : void 0;
        n3 = "existing_conversation", r2 && (s3.conversationId = r2);
      } else n3 = "/messages" === e3.pathname ? "conversations" : "/help" === e3.pathname ? "help" : e3.pathname;
      return "spotlight" === t3 && (s3.fin_only = "true"), { context: n3, meta: s3 };
    }));
    n2.d(t2, ["c", 0, r]);
  }, 84023(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(7290);
    const r = (e3) => e3.newsItems, o = (e3) => e3.user, a = (0, s2.Mz)(r, ((e3) => e3?.data)), c = (0, s2.Mz)(r, ((e3) => e3?.fetchingStatus)), d = (0, s2.Mz)(c, ((e3) => e3 === i.n5.inProgress)), u = (0, s2.Mz)(o, ((e3) => e3.newsfeedLastVisit)), l = (0, s2.Mz)(o, ((e3) => e3.unreadNewsItemsCount)), p = (0, s2.Mz)(l, ((e3) => e3 && e3 > 0)), h = (0, s2.Mz)(r, ((e3) => e3?.newsfeedVisited)), g = (0, s2.Mz)(r, ((e3) => e3?.newsfeedId)), m = (0, s2.Mz)(r, ((e3) => e3?.nextPage)), f = (0, s2.Mz)([d, g, a], ((e3, t3, n3) => !(e3 || !t3 || n3)));
    n2.d(t2, ["AL", 0, u, "DF", 0, l, "RT", 0, d, "Tm", 0, a, "VC", 0, m, "V_", 0, h, "Xg", 0, f, "aP", 0, g, "u9", 0, p]);
  }, 1137(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(4018), r = n2(25417), o = n2(38883), a = n2(31620);
    const c = (0, s2.Mz)(r.Ay, ((e3) => e3.filter(((e4) => {
      if ((0, i.Q4)(e4)) return false;
      const t3 = (0, o.HV)(e4.parts);
      return ("ticket_status_update" === t3?.partType && false === e4.ticket?.read || !e4.read) && !e4.dismissed && !(0, o.xH)(t3?.partType) && !e4.suppress && ((e5) => {
        const t4 = (0, o.HV)(e5.parts);
        return "ticket_status_update" === t4?.partType || "chat" === t4?.messageType && "full" === t4?.notificationType || !!(0, i.VI)(e5) || "snippet" === t4?.notificationType || e5.forceSnippet;
      })(e4) && !(0, i.XN)(e4);
    })))), d = (0, s2.Mz)(c, ((e3) => e3.map(((e4) => ({ type: "conversation", data: e4, receivedAt: e4.lastPartCreatedAt }))))), u = (0, s2.Mz)(d, a.A1, ((e3, t3) => [...e3, ...t3].sort(((e4, t4) => t4.receivedAt?.getTime?.() - e4.receivedAt?.getTime?.())).slice(0, 3).reverse())), l = c;
    n2.d(t2, ["A", 0, l, "y", 0, u]);
  }, 54248(e2, t2, n2) {
    "use strict";
    n2.d(t2, { ke: () => h, wR: () => p });
    var s2 = n2(97132), i = n2(26703), r = n2(14120), o = n2(31620), a = n2(13505), c = n2(11481), d = n2(53309), u = n2(63044), l = n2(48213);
    function p(e3) {
      const t3 = e3.split("/")[1];
      return i.mp.find(((e4) => e4.id === t3)) || i.Zh;
    }
    function h(e3) {
      return e3.startsWith(`/${i.Ul.id}/${c.TA.checklists}/complete`);
    }
    const g = (e3) => e3.app?.openConfig, m = (0, s2.Mz)(((e3) => e3.app?.openConfig.openTo), ((e3) => "conversation" === e3)), f = (0, s2.Mz)(g, ((e3) => e3 ? i.mp.find(((t3) => t3.id === e3?.openTo)) : void 0)), v = (0, s2.Mz)([f, u.Ds, l.Ad, (e3) => e3.app?.generatedPlanConversationId], ((e3, t3, n3, s3) => n3.conversationOnly ? n3.planAwareRouting && s3 ? `/messages/conversation/${s3}?visibility=visible` : "/messages/conversation/new?visibility=visible" : t3 ? "/messages/conversation/new?visibility=shrinked" : e3 ? e3.path : "/loading")), y = (0, s2.Mz)(g, ((e3) => e3?.unifiedStyling)), _ = (0, s2.Mz)(r.oP, p), b = (0, s2.Mz)(g, o.Ji, d.BN, ((e3, t3, n3) => {
      if (!e3?.spaces) return [];
      let s3 = e3.spaces.map(((e4) => {
        const t4 = i.mp.find(((t5) => t5.id === e4.type));
        if (t4) return Object.assign({}, t4, { title: e4.label, badge: e4.badge });
      })).filter(((e4) => void 0 !== e4));
      t3?.length > 0 || !!e3.userHasReceivedChecklists || (s3 = s3.filter(((e4) => e4?.id !== i.Ul.id))), e3.userHasLiveNewsfeed || (s3 = s3.filter(((e4) => e4?.id !== i.ND.id)));
      return n3.length > 0 || e3.userHasTickets || (s3 = s3.filter(((e4) => e4?.id !== i.rK.id))), s3;
    })), S = (0, s2.Mz)(b, _, a.KI, ((e3, t3, n3) => e3.filter(((e4) => "loading" !== e4.id && "new_conversation" !== e4.id)).reduce(((e4, s3) => (e4.push(Object.assign({}, s3, { isActive: s3.id === t3.id, activeNotificationCount: n3[s3.id]?.activeNotificationCount, hasPassiveNotifications: n3[s3.id]?.hasPassiveNotifications, ariaControlElementId: `spaces-${s3.id}` })), e4)), []))), w = (0, s2.Mz)(b, ((e3) => e3.some(((e4) => e4.id === i.ZL.id)))), I = (0, s2.Mz)(b, ((e3) => e3.some(((e4) => e4.id === i.rK.id)))), A = (0, s2.Mz)(b, ((e3) => e3.some(((e4) => e4.id === i.Zh.id))));
    n2.d(t2, ["$B", 0, b, "$P", 0, S, "Ae", 0, m, "BU", 0, v, "SI", 0, y, "UT", 0, I, "XL", 0, A, "j7", 0, w, "qB", 0, f]);
  }, 75765(e2, t2, n2) {
    "use strict";
    var s2 = n2(25417), i = n2(4018), r = n2(97132);
    const o = (0, r.Mz)([s2.Ay, (e3) => e3.dismissedPointers], ((e3, t3) => e3.filter(((e4) => !(e4.read && t3[e4.id]) && (0, i.XN)(e4))))), a = (0, r.Mz)(((e3) => {
      const { conversations: { byId: t3 }, pointerMessage: { conversationId: n3 } } = e3;
      return n3 ? t3[n3] : void 0;
    }), o, ((e3, t3) => ((e4, t4) => {
      var n3;
      return void 0 === t4 || (n3 = t4, void 0 !== e4.find(((e5) => e5.id === n3.id))) || (0, i.XN)(t4) || e4.unshift(t4), e4;
    })(t3, e3)));
    n2.d(t2, ["A", 0, a]);
  }, 91189(e2, t2, n2) {
    "use strict";
    const s2 = (e3) => e3.realtimeConnection, i = (0, n2(97132).Mz)(s2, ((e3) => e3.connectionState));
    n2.d(t2, ["g", 0, i, "p", 0, s2]);
  }, 83528(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(25417);
    const r = (0, s2.Mz)(((e3) => e3.app.hasTheMessengerBeenOpened), i.Ay, ((e3, t3) => e3 && !!t3.length));
    n2.d(t2, ["Z", 0, r]);
  }, 14120(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(68762), r = n2(1194);
    const o = (e3) => e3.router?.location?.pathname || "", a = (e3) => (0, r.nW)(e3, -1), c = (0, s2.Mz)(a, ((e3) => "/home" === e3?.pathname || false)), d = (0, s2.Mz)(a, ((e3) => e3?.pathname?.startsWith("/messages/conversation") || false)), u = (0, s2.Mz)(a, ((e3) => e3?.pathname?.startsWith("/tasks/checklists") || false)), l = (0, s2.Mz)(o, i.sB), p = (0, s2.Mz)(o, i.fP), h = (0, s2.Mz)(o, i.c6), g = (0, s2.Mz)(o, ((e3) => (0, i.Om)(e3)));
    n2.d(t2, ["DS", 0, h, "JG", 0, c, "KS", 0, l, "N7", 0, p, "Vy", 0, g, "oP", 0, o, "qs", 0, u, "tc", 0, d]);
  }, 67365(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(38475), r = n2(98447), o = n2(79583);
    const a = (0, s2.Mz)([r.EB, (e3) => e3.help.searchPerformed], ((e3, t3) => null !== e3 || t3)), c = (0, s2.Mz)([a, i.TB, o.Hi, i._D, i.Ei, r.EB], ((e3, t3, n3, s3, i2, r2) => null === r2 && (!!t3 && (!n3 && (!(t3 && !e3) && (s3 && i2)))))), d = (0, s2.Mz)([r.Ws, r.zO], ((e3, t3) => e3 && !t3));
    n2.d(t2, ["cI", 0, d, "ow", 0, a, "xk", 0, c]);
  }, 53309(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(87799);
    const r = (e3) => e3.tickets, o = (e3) => e3.tickets?.dataById || {}, a = (0, s2.Mz)(r, ((e3) => e3?.dataById ? Object.values(e3.dataById) : [])), c = (0, s2.Mz)(o, ((e3) => e3)), d = (0, s2.Mz)(r, ((e3) => e3?.isFetching || false)), u = (0, s2.Mz)(a, ((e3) => [...e3].filter(i.vn).sort(((e4, t3) => (t3.statusUpdatedAt?.getTime() ?? 0) - (e4.statusUpdatedAt?.getTime() ?? 0))))), l = (0, s2.Mz)(r, ((e3) => e3?.nextPage || null)), p = (0, s2.Mz)(r, ((e3) => e3?.ticketsPortalUrl)), h = (0, s2.Mz)(r, ((e3) => e3?.conversationsPortalUrl)), g = (0, s2.Mz)([r, u], ((e3, t3) => e3.isFetched ? t3.filter(((e4) => "resolved" !== e4.status)) : null)), m = (0, s2.Mz)([r, g], ((e3, t3) => {
      const n3 = e3.recentTicketIds;
      if (n3) return n3.map(((t4) => e3.dataById[t4]));
      const s3 = Date.now() - 6048e5;
      return t3?.filter(((e4) => (e4.statusUpdatedAt?.getTime() ?? 0) >= s3)).slice(0, 3) ?? null;
    }));
    n2.d(t2, ["$L", 0, l, "BN", 0, a, "Qt", 0, u, "TU", 0, h, "aw", 0, (e3) => (0, s2.Mz)(r, ((t3) => t3.dataById[e3])), "e_", 0, p, "ir", 0, m, "rC", 0, o, "tK", 0, d, "xB", 0, g, "xx", 0, c]);
  }, 42754(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(66838), r = n2(88333);
    const o = (0, s2.Mz)([(e3) => e3.survey], ((e3) => {
      if (!(0, i.I)(e3)) return e3;
    })), a = (0, s2.Mz)([o], ((e3) => {
      if (!e3) return [];
      const t3 = [];
      return e3.steps.forEach(((e4) => {
        e4.questions.forEach(((e5) => {
          t3.push({ question_id: e5.id, response: e5.response ? e5.response : null });
        }));
      })), t3;
    })), c = (0, s2.Mz)([o], ((e3) => {
      if (!e3) return;
      const { activeStepId: t3 } = e3;
      return e3.steps.find(((e4) => e4.id === t3));
    })), d = (0, s2.Mz)([o], ((e3) => {
      if (!e3) return;
      return e3.steps.filter(((e4) => e4.stepType === r.yk.question)).length - 1;
    }));
    n2.d(t2, ["E5", 0, c, "IS", 0, o, "VG", 0, a, "dF", 0, d]);
  }, 56109(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132), i = n2(66838);
    const r = (0, s2.Mz)([(e3) => e3.tooltipGroups], ((e3) => !(0, i.I)(e3))), o = (0, s2.Mz)([(e3) => e3.tooltipGroups], ((e3) => (0, i.I)(e3) ? [] : e3)), a = (0, s2.Mz)(o, ((e3) => !(0, i.I)(e3) && e3.reduce(((e4, t3) => e4 || t3.tooltips.some(((e5) => e5.isOpen))), false))), c = (0, s2.Mz)(o, ((e3) => e3.flatMap(((e4) => e4.tooltips.filter(((e5) => e5 && !(0, i.I)(e5.urlPredicates))))))), d = (0, s2.Mz)(o, ((e3) => e3.flatMap(((e4) => e4.tooltips.filter(((e5) => e5 && e5.isMatched))))));
    n2.d(t2, ["Ij", 0, a, "NO", 0, c, "Ok", 0, r, "Ov", 0, d]);
  }, 99439(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132);
    const i = (e3) => e3.tour, r = ((0, s2.Mz)(i, ((e3) => e3.isFetching)), (0, s2.Mz)(i, ((e3) => e3.isFetched))), o = ((0, s2.Mz)(i, ((e3) => e3.fetchingFailed)), (0, s2.Mz)(i, ((e3) => e3.activeTour))), a = (0, s2.Mz)(i, ((e3) => e3.isPreviewing)), c = (0, s2.Mz)(i, ((e3) => e3.updateFailed)), d = (0, s2.Mz)(i, ((e3) => {
      if (e3.activeTour) return e3.activeTour.author;
    })), u = (0, s2.Mz)(i, ((e3) => !(!e3.activeTour || !e3.activeTour.isCompleted))), l = (0, s2.Mz)(i, ((e3) => {
      if (e3.activeTour) return e3.activeTour.steps.length;
    })), p = (0, s2.Mz)(i, ((e3) => {
      const t3 = e3.activeTour;
      if (t3) return t3.steps.findIndex(((e4) => e4.id === t3.activeStepId));
    })), h = (0, s2.Mz)(i, ((e3) => {
      const t3 = e3.activeTour;
      if (!t3) return;
      const { steps: n3, activeStepId: s3 } = t3;
      return t3 ? n3.find(((e4) => e4.id === s3)) : void 0;
    })), g = (0, s2.Mz)(i, ((e3) => {
      const t3 = e3.activeTour;
      if (!t3) return;
      const { steps: n3, activeStepId: s3 } = t3, i2 = n3.findIndex(((e4) => e4.id === s3));
      return n3[i2 + 1];
    })), m = (0, s2.Mz)(i, ((e3) => e3.videoAudioMuted)), f = (0, s2.Mz)(i, ((e3) => e3.userHasInteractedWithVideo)), v = (0, s2.Mz)(i, ((e3) => {
      const t3 = e3.activeTour;
      if (t3) return t3.endTourAnimation;
    })), y = (0, s2.Mz)([p, l], ((e3, t3) => void 0 !== e3 && void 0 !== t3 && e3 + 1 === t3)), _ = (0, s2.Mz)([v, y], ((e3, t3) => "confetti" === e3 && t3)), b = (0, s2.Mz)(i, ((e3) => e3.isAwaitingProgress));
    n2.d(t2, ["CD", 0, l, "EF", 0, m, "EP", 0, u, "GQ", 0, o, "O7", 0, a, "QO", 0, h, "Rd", 0, v, "Yt", 0, _, "dW", 0, r, "d_", 0, p, "f5", 0, b, "lg", 0, f, "qN", 0, d, "sX", 0, g, "vn", 0, c]);
  }, 5792(e2, t2, n2) {
    "use strict";
    var s2 = n2(97132);
    const i = (e3) => e3.triggers, r = (0, s2.Mz)(i, ((e3) => e3.triggers)), o = (0, s2.Mz)(i, ((e3) => e3.active)), a = (0, s2.Mz)(i, ((e3) => e3.failed)), c = (0, s2.Mz)([r, o], ((e3, t3) => {
      if (!t3) throw new Error("No messenger trigger is active");
      const n3 = e3[t3];
      if (n3) return n3;
      throw new Error("No messenger trigger is active");
    }));
    n2.d(t2, ["WY", 0, a, "Zg", 0, (e3) => (0, s2.Mz)(r, ((t3) => {
      const n3 = t3[e3];
      if (n3) return n3;
      throw new Error(`Can't find the messenger trigger of id=${e3}`);
    })), "qW", 0, c]);
  }, 33472(e2, t2, n2) {
    "use strict";
    var s2 = n2(38883), i = n2(97132), r = n2(4018), o = n2(57065);
    const a = (0, i.Mz)(((e3) => (0, s2.zu)(e3.conversations.byId)), ((e3) => {
      const { app: { isMessengerOpen: t3 }, user: { isPresent: n3 } } = e3;
      if (!t3 && n3) {
        const t4 = (0, o.A)(e3);
        return 1 === t4.length ? t4[0].id : void 0;
      }
    }), ((e3, t3) => e3.reduce(((e4, n3) => (((e5, t4) => {
      const n4 = Number(e5.id) === Number(t4);
      return !e5.read && "whatsapp" !== e5.currentChannel && !n4 && (e5.dismissed || !(0, r.Q4)(e5));
    })(n3, t3) && !n3.excludeFromConversationsList && e4.push(n3.id), e4)), []))), c = (0, i.Mz)(a, ((e3) => e3.length));
    n2.d(t2, ["j", 0, c]);
  }, 46649(e2, t2, n2) {
    "use strict";
    const s2 = (0, n2(97132).Mz)([(e3) => e3.user], ((e3) => e3 ? e3.locale : void 0));
    n2.d(t2, ["A", 0, s2]);
  }, 5977(e2, t2, n2) {
    "use strict";
    var s2 = n2(7290);
    n2.d(t2, ["N", 0, (e3) => {
      const t3 = e3.router?.location?.search || "", n3 = new URLSearchParams(t3).get("visibility");
      return n3 === s2.cy.collapsed ? s2.cy.collapsed : n3 === s2.cy.shrinked ? s2.cy.shrinked : s2.cy.visible;
    }]);
  }, 66274(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["$Ee", 0, "DELIVER_COMPOSER_SUGGESTION_PARTS", "$Rc", 0, "GET_CARD_CONTENT_FAILURE", "$SZ", 0, "TOUR_UPDATE_FAILED", "$XJ", 0, "RECEIVE_TICKETS_PORTAL_URL", "$aP", 0, "RECEIVE_ARTICLE", "A0F", 0, "RECEIVE_BANNERS", "A0U", 0, "SET_ACCESSIBILITY_THEME", "A0e", 0, "PROGRESS_TOUR_REQUEST_FINISHED", "A99", 0, "SET_COMPOSER_SUGGESTIONS", "ATE", 0, "CREATE_TICKET_REQUEST", "AVJ", 0, "FETCH_ALL_NEWS_ITEMS_SUCCESS", "AXP", 0, "COMPOSER_DRAFT_UPLOAD_CANCEL", "Aa9", 0, "GET_UNREAD_CONVERSATIONS_REQUEST", "AdL", 0, "RECEIVE_CONVERSATION_PART", "Ag7", 0, "INPUT_VALUE_CHANGED", "B2F", 0, "RECEIVE_ARTICLE_COLLECTIONS", "B6d", 0, "RECEIVE_SURVEY", "BHe", 0, "ARTICLE_LOADED", "BQT", 0, "SHOW_ALERT", "BV_", 0, "JOIN_CONVERSATION_REQUEST", "C2$", 0, "RESOLVE_CHECKLIST_TASK", "D3R", 0, "REMOVE_INBOUND_SUGGESTIONS", "D8v", 0, "FETCH_NEWS_ITEM_DETAILS_FAILURE", "DzL", 0, "CREATE_CONVERSATION_SUCCESS", "E08", 0, "GET_CONVERSATION_FAILURE", "E_N", 0, "USER_LOCALE_CHANGED", "EbF", 0, "FETCH_NEXT_NEWS_ITEMS_REQUEST", "Edh", 0, "HIDE_SURVEY", "EmX", 0, "SHOW_CONVERSATION", "F36", 0, "OPEN_POINTER_MESSAGE", "Fdo", 0, "START_SUBMITTING_SURVEY", "Fn8", 0, "END_CONVERSATION_PART_STREAMING", "GGM", 0, "FETCH_NEWS_ITEM_DETAILS_REQUEST", "G_r", 0, "FETCH_TOUR_REQUEST", "GvZ", 0, "CLEAR_OPEN_ON_BOOT", "H2O", 0, "ARTICLE_LOAD_FAILURE", "H8G", 0, "RECORD_SURVEY_RESPONSE", "HGK", 0, "SET_LIGHTWEIGHT_APP_ACTIVE", "HMu", 0, "CREATE_COMMENT_SUCCESS", "HOi", 0, "CHANGE_ARTICLE_LOCALE", "HTE", 0, "CREATE_REACTION_SUCCESS", "HTP", 0, "PREVIEW_WORKFLOW", "HVH", 0, "FETCH_MESSENGER_SHEET_DATA_FAILURE", "I0U", 0, "GET_CARD_CONTENT_REQUEST", "IDz", 0, "CREATE_REACTION_FAILURE", "IKJ", 0, "COMPOSER_CONTENT_CHANGED", "Igy", 0, "DEQUEUE_ALL_AUTO_RESOLVE", "Itl", 0, "CREATE_CONVERSATION_FAILURE", "J$S", 0, "RESET_NEW_CONVERSATION_STATE", "J4C", 0, "OPEN_MESSENGER", "J_7", 0, "UPDATE_HELP_CENTER_SESSION", "K$o", 0, "FETCH_BANNER_VIEW", "K20", 0, "SET_NEW_CONVERSATION_INTRO_PARTS", "KH_", 0, "UPDATE_QUEUE_POSITION", "KU1", 0, "UPDATE_SERVER_SIDE_INBOUND_SUGGESTIONS", "Ke8", 0, "UPDATE_THEME_MODE", "LLJ", 0, "GET_CONVERSATION_REQUEST", "LvP", 0, "HANDOVER_TO_SALESFORCE_IN_APP_MESSAGING", "MkI", 0, "SET_TAB_NAVIGATION", "NKX", 0, "TOGGLE_TOOLTIP", "NUz", 0, "USER_IS_ABSENT", "Nfb", 0, "USER_IS_TYPING", "O90", 0, "CREATE_EVENT", "OCd", 0, "STOP_TOUR", "ONK", 0, "GET_CONVERSATIONS_REQUEST", "OXX", 0, "FETCH_MESSENGER_SHEET_DATA_REQUEST", "OZy", 0, "CLOSE_ARTICLE", "P2I", 0, "CREATE_OR_UPDATE_USER_REQUEST", "P5y", 0, "UPDATE_COMPOSER_STATE", "P8i", 0, "RESET_TOUR", "PIY", 0, "SEARCH_ARTICLES_REQUEST", "PRm", 0, "FETCH_BANNER_PREVIEW", "PVg", 0, "PROGRESS_TOUR", "PWC", 0, "UPDATE_CONVERSATION_FORM_REQUEST", "PYT", 0, "CREATE_BANNER_CUSTOMIZATION_OVERRIDE", "Pat", 0, "RECEIVE_TOOLTIP_GROUPS", "Pd4", 0, "SELECT_NEWS_ITEM", "Prq", 0, "DISMISS_POINTER_MESSAGE", "Pz9", 0, "CLOSE_POINTER_MESSAGE", "PzS", 0, "CREATE_COMMENT_REQUEST", "Q4x", 0, "RECEIVE_TICKET_FORM", "QKW", 0, "RESOLVE_CHECKLIST_TASK_STARTED", "QOB", 0, "UPDATED_CHECKLIST_NOTIFICATION_DETAILS", "QyU", 0, "ARTICLE_CLEAR_VIEW_STACK", "R3U", 0, "RECORD_MESSAGE_SENT", "RMQ", 0, "QUEUE_AUTO_RESOLVE", "Rkx", 0, "REALTIME_HEALTHCHECK", "Rwq", 0, "CREATE_OR_UPDATE_USER_SUCCESS", "ScQ", 0, "OPEN_ARTICLE", "Ss3", 0, "SEARCH_ARTICLES_FAILURE", "SvA", 0, "RECEIVE_TICKET_DETAILS", "T$5", 0, "ADMIN_IS_TYPING", "T4k", 0, "CREATE_REACTION_REQUEST", "T92", 0, "DISABLE_LAUNCHER_DISCOVERY_MODE", "Tc0", 0, "SET_WORKFLOW_PREVIEW_DATA", "TmQ", 0, "MARK_CONVERSATION_AS_READ_REQUEST", "U2d", 0, "CREATE_COMMENT_FAILURE", "U9i", 0, "START_TOOLTIP_GROUP_PREVIEW", "UC9", 0, "EXPANSION_TRANSITION_COMPLETE", "UHd", 0, "GET_CARD_CONTENT_SUCCESS", "UOA", 0, "NOTIFY_NEWSFEED_VISIT_SUCCESS", "UY5", 0, "OPENING_MESSENGER_FROM_LAUNCHER_DISCOVERY_MODE", "Ub_", 0, "OPEN_SHEET_WITH_TOKEN", "VhF", 0, "FETCH_TOUR_FAILURE", "WEi", 0, "UPDATE_PHONE_NUMBER_FAILURE", "WEx", 0, "CREATE_CUSTOMIZATION_OVERRIDE", "WXp", 0, "DISMISS_SURVEY", "We8", 0, "JOIN_CONVERSATION_FAILURE", "Wfp", 0, "UPDATE_OPEN_INBOUND_CONVERSATION_IDS", "Wk3", 0, "RECEIVE_SURVEY_STEP", "XBk", 0, "CHANGE_VIDEO_MUTED", "XDr", 0, "ENTER_STANDALONE_MODE", "XWo", 0, "CREATE_CONVERSATION_REQUEST", "Xhr", 0, "SET_PREDICTIVE_ANSWERS", "XiA", 0, "UPFRONT_EMAIL_COLLECTION_SUBMITTED", "XkL", 0, "CONVERSATION_RATING_FAILURE", "XmF", 0, "SHOW_CONVERSATIONS", "YdM", 0, "ADD_INBOUND_SUGGESTIONS", "Yjr", 0, "FETCH_MESSENGER_SHEET_DATA_SUCCESS", "ZBz", 0, "SUBMIT_MESSENGER_CARD_ACTION_SUCCESS", "ZS9", 0, "UPDATE_CONVERSATION_FORM_SUCCESS", "ZiH", 0, "SEARCH_GIFS_SUCCESS", "ZoV", 0, "FETCH_ALL_NEWS_ITEMS_FAILURE", "_4J", 0, "RECEIVE_TICKETS", "_L7", 0, "RECEIVE_NUDGE", "_U8", 0, "GET_RECENT_CONVERSATIONS_SUCCESS", "_aJ", 0, "CREATE_ARTICLE_REACTION_REQUEST", "_bS", 0, "UPDATE_USER_SUPPLIED_EMAIL_SUCCESS", "_dM", 0, "CALENDAR_CARD_DISPLAYED", "_jr", 0, "FETCH_TOUR_SUCCESS", "a4z", 0, "RECORD_FIRST_FAILED_VALIDATION_QUESTION", "aQ5", 0, "CHANGE_CONVERSATION_RATING_INDEX", "a_E", 0, "INTERSECTION_BOOTED", "alM", 0, "RECEIVE_CONVERSATION_PART_TOKEN", "awp", 0, "GET_UNREAD_CONVERSATIONS_SUCCESS", "b9J", 0, "UNHIDE_SURVEY", "bLk", 0, "MARK_CONVERSATION_AS_READ_FAILURE", "cRm", 0, "REACT_TO_NEWS_ITEM", "ccv", 0, "DISMISS_BANNER", "cdh", 0, "SEARCH_GIFS_FAILURE", "cgs", 0, "FETCH_NEWS_ITEM_DETAILS_SUCCESS", "clu", 0, "MARK_TICKET_AS_UNREAD", "cs2", 0, "CREATE_EVENT_SUCCESS", "cx4", 0, "UPDATE_CONVERSATION_FORM_FAILURE", "dIf", 0, "SUBMIT_MESSENGER_CARD_ACTION_REQUEST", "dJq", 0, "ADD_TRIGGER", "dQ0", 0, "CONVERSATIONS_AWAITED_BY_USER", "dsE", 0, "MARK_ACTIVE_TOUR_AS_COMPLETED", "dxz", 0, "REACT_TO_BANNER", "e9H", 0, "TRIGGER_TRANSITIONS_REQUEST", "eEn", 0, "SHOW_MESSENGER_TRIGGER_SCREEN", "eKX", 0, "CLOSE_CHECKLIST", "ePp", 0, "SET_CONVERSATION_HANDOVERED_TO", "eVG", 0, "CALENDAR_CARD_BOOKING_MADE", "exZ", 0, "ARTICLE_GO_BACK", "fEC", 0, "GET_CONVERSATION_SUCCESS", "fYk", 0, "SEARCH_BROWSE_SET_SEARCH_FOCUS", "fjm", 0, "EMAIL_ATTRIBUTE_COLLECTOR_INSERTED", "fn8", 0, "UPDATE_PHONE_NUMBER_SUCCESS", "gLH", 0, "SET_ARTICLE_RELATED_CONVERSATION_ID", "gUy", 0, "REMOVE_TRIGGER", "gYX", 0, "CLEAR_VALIDATION_STATE", "ghH", 0, "DISMISS_NOTIFICATIONS_SUCCESS", "gpI", 0, "REMOVE_SURVEY", "h0t", 0, "COMPLETE_TOUR", "hFk", 0, "ACTIVATE_TRIGGER", "hp7", 0, "TOGGLE_UPFRONT_EMAIL_COLLECTOR_STATE", "hrJ", 0, "CREATE_TICKET_FAILURE", "hyi", 0, "COMPLETE_SURVEY", "iDd", 0, "SET_COMPOSER_SUGGESTIONS_DISMISSED", "ixj", 0, "SET_STASHED_AUTH_TOKENS", "kKZ", 0, "FINISH_SUBMITTING_SURVEY", "kO0", 0, "FETCH_ALL_NEWS_ITEMS_REQUEST", "kSy", 0, "SUBMIT_MESSENGER_CARD_ACTION_FAILURE", "kYN", 0, "SET_ONBOARDING_PLAN_LOADING", "kff", 0, "LAUNCHER_ENABLED_OVERRIDE", "kiz", 0, "FETCH_NEXT_NEWS_ITEMS_SUCCESS", "kn4", 0, "DEACTIVATE_TRIGGER", "kp3", 0, "NEWSFEED_ID_RECEIVED", "kx", 0, "UPDATE_USER_SUPPLIED_EMAIL_REQUEST", "l5n", 0, "MATCH_TOOLTIPS", "lL", 0, "CLOSE_MESSAGE", "lTl", 0, "UPDATE_BOT_INTRO", "lWO", 0, "DELIVER_BOT_INTRO", "lpe", 0, "CLOSE_SHEET", "m5t", 0, "RECEIVE_CONVERSATIONS_PORTAL_URL", "m7r", 0, "CREATE_TICKET_SUCCESS", "mGX", 0, "GET_CONVERSATIONS_SUCCESS", "n1W", 0, "UPDATE_RESOLUTION_BOT_STATE_FROM_OPEN", "n2_", 0, "MARK_TICKET_AS_READ", "nP", 0, "UPDATE_NOTIFICATION_TYPE_OVERRIDES", "nQ0", 0, "CLOSE_MESSENGER", "niX", 0, "USER_IS_PRESENT", "nnk", 0, "CLOSE_LAUNCHER_DISCOVERY_MODE", "nv", 0, "END_TOOLTIP_GROUP_PREVIEW", "nyr", 0, "STOP_TOUR_PREVIEW", "oIU", 0, "CREATE_OR_UPDATE_PRIVACY_POLICY_NOTICE", "oJu", 0, "CREATE_OR_UPDATE_USER_FAILURE", "oK3", 0, "ANONYMOUS_SESSION_CHANGED", "oO8", 0, "CLEAN_TICKET_FORM", "oP9", 0, "EXTEND_ANONYMOUS_SESSION_SUCCESS", "o_E", 0, "USER_CONTENT_SEEN_BY_ADMIN", "o_L", 0, "COLLECT_EMAIL_FROM_BANNER", "oew", 0, "CLOSE_ALERT", "og8", 0, "RETRY_SESSION", "onX", 0, "TRIGGER_TRANSITIONS_SUCCESS", "pSK", 0, "OPEN_SHEET", "pU5", 0, "TOOLTIP_VIEWED", "piI", 0, "SET_NEW_CONVERSATION_TEAM_INTRO", "pnh", 0, "UPDATE_SEARCH_BROWSE_QUERY", "q$u", 0, "SET_MODAL_OPEN", "qDy", 0, "RESOLVE_CHECKLIST_TASK_COMPLETE", "qHe", 0, "RECEIVE_CHECKLISTS", "qjS", 0, "DESTROY_SESSION", "r2x", 0, "REHYDRATE", "rEX", 0, "OPEN_LAUNCHER_DISCOVERY_MODE", "rGk", 0, "SEARCH_GIFS_REQUEST", "rMw", 0, "UPDATE_PREVIEW_INBOUND_SUGGESTIONS", "rPI", 0, "SEARCH_ARTICLES_SUCCESS", "r_1", 0, "SET_COMPOSER_SUGGESTIONS_LOADING", "rlk", 0, "ACTIVATE_TRIGGER_FAILED", "rzE", 0, "START_NAVIGATION", "s30", 0, "DISMISS_CHECKLIST", "sUS", 0, "DISMISS_NOTIFICATIONS_REQUEST", "siG", 0, "RESET_NEW_CONVERSATION_BOT_INTRO", "sk5", 0, "SET_AUTO_EXPAND_BY_CONTENT", "tXQ", 0, "SET_PROXY_LOADED_STATUS", "u0c", 0, "MARK_CONVERSATION_AS_READ_SUCCESS", "uMq", 0, "RECORD_SURVEY_STEP_VALIDATION_RESULT", "uND", 0, "HIDE_NOTIFICATIONS", "u_9", 0, "MESSENGER_NAVIGATE_BACK", "ubZ", 0, "OPEN_CHECKLIST", "ufU", 0, "UPDATE_UPLOAD_PROGRESS", "uvI", 0, "RECEIVE_CONVERSATION_STATE", "v$l", 0, "SET_EXPANDED_MODE", "veB", 0, "DEMO_MODE_INIT", "vxn", 0, "SHOW_NEW_CONVERSATION", "vyP", 0, "UPDATE_CONVERSATION_TITLE", "vzP", 0, "OPEN_MESSAGE", "wAs", 0, "USER_IDENTITY_CHANGED", "wwZ", 0, "SET_SHEET_TITLE", "x06", 0, "GET_CONVERSATIONS_FAILURE", "x3s", 0, "UPDATE_PHONE_NUMBER_REQUEST", "xU3", 0, "SET_NEW_CONVERSATION_SPECIAL_NOTICE", "xgN", 0, "RECEIVE_TICKET_TYPES", "xu2", 0, "PROGRESS_TOUR_REQUEST_STARTED", "yDr", 0, "CREATE_EVENT_FAILED", "yM5", 0, "CONVERSATION_READ_ELSEWHERE", "ySz", 0, "FINISH_NAVIGATION", "ycQ", 0, "RECEIVE_LATEST_WORKSPACE_ONBOARDING_PLAN", "yqk", 0, "CONVERSATIONS_SCROLLED", "yvE", 0, "SNOOZE_TOUR", "zCq", 0, "APPLY_OPEN_READ_CLIENT_MATCHES", "zFq", 0, "START_TOUR_PREVIEW", "zH6", 0, "TRIGGER_TRANSITIONS_FAILURE", "zKw", 0, "SET_DEMO_FEATURES", "ze_", 0, "ADD_CONVERSATION_RATING_REMARK", "zkd", 0, "SET_CUSTOM_EMOJIS", "zl6", 0, "SET_NEW_CONVERSATION_COMPOSER_STATE"]);
  }, 45344(e2, t2, n2) {
    "use strict";
    var s2 = n2(51767), i = n2(66274);
    const r = (e3) => {
      if ("string" == typeof e3 && e3) try {
        const t3 = JSON.parse(e3), n3 = t3?.errors?.[0]?.code;
        return "string" == typeof n3 && n3 ? n3 : void 0;
      } catch {
        return;
      }
    }, o = (e3) => {
      if (Array.isArray(e3)) {
        const t4 = e3[0]?.code;
        if (t4) return t4;
      }
      if ("string" == typeof e3) return r(e3) ?? "unknown";
      if (!e3 || "object" != typeof e3) return "unknown";
      const { status: t3, response: n3, message: s3 } = e3, i2 = r(n3) ?? r(s3);
      if (i2) return i2;
      if ("number" == typeof t3) return `http_${t3}`;
      const o2 = "string" == typeof s3 && /^HTTP request failed with status (\d+)$/.exec(s3)?.[1];
      return o2 ? `http_${o2}` : e3 instanceof Error ? "network" : "unknown";
    }, a = [{ type: "messenger/open/rejected", toError: (e3) => ({ type: "open_failed", message: "Intercom Messenger failed to open", data: { code: o(e3.payload) } }) }, { type: i.H2O, toError: (e3) => e3.meta?.silent ? null : { type: "article_load_failed", message: "Intercom Messenger failed to load article", data: { code: o(e3.payload), articleId: e3.meta?.articleId } } }, { type: i.Itl, toError: (e3) => e3.userInitiated ? { type: "conversation_create_failed", message: "Intercom Messenger failed to start a conversation", data: { code: o(e3.error ?? e3.reason) } } : null }, { type: i.U2d, toError: (e3) => e3.userInitiated ? { type: "message_send_failed", message: "Intercom Messenger failed to send a message", data: { code: o(e3.reason) } } : null }, { type: i.E08, toError: (e3) => false === e3.background ? { type: "conversation_load_failed", message: "Intercom Messenger failed to load a conversation", data: { code: o(e3.error) } } : null }, { type: i.x06, toError: (e3) => e3.userInitiated ? { type: "conversations_load_failed", message: "Intercom Messenger failed to load the conversation list", data: { code: o(e3.error) } } : null }];
    n2.d(t2, ["gd", 0, o, "r8", 0, (e3) => {
      a.forEach(((t3) => {
        e3({ type: t3.type, effect: (e4, n3) => {
          if (!n3.getState().session || !(0, s2.fW)()) return;
          const i2 = e4;
          if (i2.meta?.condition || i2.meta?.aborted) return;
          const r2 = t3.toError(i2);
          r2 && (0, s2.xy)(r2);
        } });
      }));
    }]);
  }, 64785(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["M", 0, { default: "#2563eb", dark: "#38373e", light: "#cdcecd" }]);
  }, 70342(e2, t2, n2) {
    "use strict";
    function s2() {
      const e3 = window.document, t3 = e3.createElement("div");
      t3.style.visibility = "hidden", t3.style.width = "100px", t3.style.msOverflowStyle = "scrollbar", e3.body.appendChild(t3);
      const n3 = t3.offsetWidth;
      t3.style.overflow = "scroll";
      const s3 = e3.createElement("div");
      s3.style.width = "100%", t3.appendChild(s3);
      const i2 = s3.offsetWidth;
      return t3.parentNode?.removeChild(t3), n3 - i2;
    }
    n2.d(t2, { iQ: () => a, O2: () => o, XP: () => d, nz: () => c, hx: () => r, Ay: () => h });
    var i = n2(3298);
    const r = 2147483647, o = "'Apple Color Emoji', 'Segoe UI Emoji', 'NotoColorEmoji', 'Segoe UI Symbol', 'Android Emoji', 'EmojiSymbols', sans-serif", a = "monospace", c = "sans-serif", d = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica', 'Arial', sans-serif", u = (e3, t3, n3 = false, s3 = false) => s3 && !n3 || isNaN(e3) ? t3 : Math.max(t3, e3), l = (e3, t3, n3 = false) => n3 || isNaN(e3) ? t3 : e3, p = (e3, t3, n3, s3) => {
      switch (e3) {
        case "sharp":
          return n3;
        case "rounded":
          return s3;
        default:
          return t3;
      }
    }, h = (e3) => {
      const t3 = e3.isMobileBrowser || e3.isMobileSize, n3 = !!e3.launcherText?.trim(), r2 = u(e3.horizontalPadding, 20, false, t3), o2 = u(e3.verticalPadding, 20, e3.isHeightSetByBanner, t3), a2 = l(e3.zIndex, 2147483e3, t3), c2 = l(e3.productToursZIndex, 2147483e3, t3), d2 = e3.messengerWidth ?? 400, h2 = e3.messengerHeight ?? 704, g = p(e3.cornerStyle, 24, 2, 24), m = p(e3.cornerStyle, 12, 2, 24), f = p(e3.cornerStyle, 20, 2, 30), v = 400, y = 600;
      return { zIndex: a2, productToursZIndex: c2, horizontalPaddingPx: r2, sideSpacingPx: e3.sideSpacing ?? null, verticalPaddingPx: o2, fontSansSerif: (_ = e3.customFont, (_ ? `'${_}', ` : "") + 'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'), fontWeightRegular: v, fontWeightSemibold: y, fontWeightBold: 700, fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', messengerWidthPx: d2, messengerExpandedWidthPx: 688, messengerMaxHeightPx: h2, chatMarginPx: 0, noteMarginPercent: 7.31, tourPostMarginPx: 24, postMarginPercent: 15.27, postHeaderHeightPx: 72, postFooterHeightPx: 56, pointerFooterHeightPx: 49, chatBodyLineHeight: "1.4", noteBodyLineHeight: "1.4", postBodyLineHeight: "1.4", conversationPartBorderRadiusPx: "10px", notificationHeightPx: 120, chatComposerBorderRadiusPx: 10, notificationBorderRadiusPx: 10, finNotificationBorderRadiusPx: f, composerBorderRadiusPx: m, chatComposerHeightPx: 52, newConversationButtonBottomPx: 32, launcherSizePx: 48, launcherIconSizePxM5: 24, launcherOffsetBottomPaddingPx: 64, launcherHorizontalPaddingPx: r2, messengerBorderRadiusPx: g, globalHorizontalPadding: 20, conversationHorizontalPadding: 16, iframePaddingPx: 10, messengerSheetZIndex: e3.zIndex + 3, messengerSheetLoaderZIndex: e3.zIndex + 5, discoveryLauncherHorizontalPaddingPx: r2 - 10, discoveryLauncherVerticalPaddingPx: o2 - 10, isLeftAlign: "left" === e3.alignment, isCenterAlign: "center" === e3.alignment, isMobile: t3, isLauncherExtended: n3, visibleScrollBars: 0 !== s2(), isRtlLocale: (0, i.Vf)(e3.locale), typographyTitle: "\n      font-size: 32px;\n      line-height: 38px;\n      font-weight: 700;\n    ", typographyHeader1: "\n      font-size: 24px;\n      line-height: 36px;\n      font-weight: 700;\n    ", typographyInterfaceH1: "\n      font-size: 20px;\n      line-height: 24px;\n      font-weight: 600;\n      letter-spacing: -0.5px;\n    ", typographyHeader2: "\n      font-size: 18px;\n      line-height: 18px;\n      font-weight: 600;\n    ", typographyHeader3: "\n      font-size: 16px;\n      line-height: 24px;\n      font-weight: 600;\n    ", typographyBodyBold: "\n      font-size: 14px;\n      line-height: 20px;\n      font-weight: 600;\n    ", typographyBody: "\n      font-size: 14px;\n      line-height: 20px;\n      font-weight: 400;\n    ", typographyCaption: "\n      font-size: 13px;\n      line-height: 19px;\n      font-weight: 400;\n    ", typographyDetail: "\n      font-size: 12px;\n      line-height: 14px;\n      font-weight: 400;\n    " };
      var _;
    };
    n2.dn(h);
  }, 72493(e2, t2, n2) {
    "use strict";
    var s2 = n2(27269), i = n2(74009);
    const r = i.s.grey900, o = { base: r, baseAlpha: (0, s2.vf)(i.s.grey950, 0), alphaWhite10: (0, s2.vf)(i.s.grey950, 0.1), alphaWhite20: (0, s2.vf)(i.s.grey950, 0.2), alphaWhite30: (0, s2.vf)(i.s.grey950, 0.3), alphaWhite40: (0, s2.vf)(i.s.grey950, 0.4), alphaWhite50: (0, s2.vf)(i.s.grey950, 0.5), alphaWhite60: (0, s2.vf)(i.s.grey950, 0.6), alphaWhite70: (0, s2.vf)(i.s.grey950, 0.7), alphaWhite80: (0, s2.vf)(i.s.grey950, 0.8), alphaWhite90: (0, s2.vf)(i.s.grey950, 0.9), alphaWhite100: i.s.grey950, alphaBlack4: (0, s2.vf)(i.s.white, 0.06), alphaBlack5: (0, s2.vf)(i.s.white, 0.05), alphaBlack10: (0, s2.vf)(i.s.white, 0.1), alphaBlack20: (0, s2.vf)(i.s.white, 0.2), alphaBlack30: (0, s2.vf)(i.s.white, 0.3), alphaBlack40: (0, s2.vf)(i.s.white, 0.4), alphaBlack50: (0, s2.vf)(i.s.white, 0.5), alphaBlack60: (0, s2.vf)(i.s.white, 0.6), alphaBlack70: (0, s2.vf)(i.s.white, 0.7), alphaBlack80: (0, s2.vf)(i.s.white, 0.8), alphaBlack90: (0, s2.vf)(i.s.white, 0.9), alphaBlack100: i.s.white, elevation1: (0, s2.vf)(i.s.grey950, 0.54), elevation2: (0, s2.vf)(i.s.grey950, 0.9), elevationHover1: (0, s2.vf)(i.s.white, 0.06), uploadOverlay: (0, s2.vf)(i.s.grey950, 0.5), spinnerWhite: i.s.grey25, spinnerWhite30: (0, s2.vf)(i.s.grey25, 0.3), carouselPriceOverlay: (0, s2.vf)(i.s.grey950, 0.4), containerBaseNeutral: r, containerAlt: i.s.grey850, containerNeutral: i.s.grey850, containerEmphasisNeutral: i.s.grey700, borderNeutral: i.s.grey800, borderEmphasisNeutral: i.s.grey700, popoverBorder: (0, s2.vf)(i.s.white, 0.2), richTextPillBorder: (0, s2.vf)(i.s.white, 0.1), sidePanelStage: r, textDefault: i.s.grey50, textMuted: i.s.grey400, textMutedExtra: i.s.grey500, textDisabled: i.s.grey500, textOnInverse: i.s.grey900, textError: i.s.red100, textSuccess: i.s.green50, textWhite: i.s.grey25, textBlack: i.s.grey900, textOnRaisedSurface: i.s.grey50, textMutedOnRaisedSurface: i.s.grey400, iconDefault: i.s.grey25, iconMuted: i.s.grey400, iconMutedExtra: i.s.grey500, iconDisabled: i.s.grey500, iconOnInverse: i.s.grey900, iconError: i.s.red100, iconSuccess: i.s.green100, iconWhite: i.s.grey25, iconBlack: i.s.grey900, containerSuccess: i.s.green900, containerEmphasisSuccess: i.s.green850, borderSuccess: i.s.green800, borderEmphasisSuccess: i.s.green700, fillSuccess: i.s.green600, fillEmphasisSuccess: i.s.green100, containerError: i.s.red900, containerEmphasisError: i.s.red850, borderError: i.s.red800, borderEmphasisError: i.s.red200, fillError: i.s.red100, fillEmphasisError: i.s.red200, containerNotice: i.s.yellow900, containerEmphasisNotice: i.s.yellow850, borderNotice: i.s.yellow800, borderEmphasisNotice: i.s.yellow700, fillNotice: i.s.yellow600, fillEmphasisNotice: i.s.yellow500, highlightSearch: i.s.yellow400, highlightSearchActive: i.s.orange300, highlightSearchText: i.s.grey900, fillBeta: i.s.blue600, fillAction: i.s.indigo500, containerRed: i.s.red100, containerBlue: i.s.blue200, containerGreen: i.s.green100, containerBlack: i.s.grey25, fileTypeRed: i.s.red150, fileTypeGreen: i.s.green150, fileTypeBlue: i.s.blue300, fileTypePurple: i.s.purple200, fileTypePink: i.s.pink300, fileTypeOrange: i.s.orange250, fileTypeTeal: i.s.teal300, fileTypeNeutral: i.s.grey375, awayFill: i.s.yellow100, onlineFill: i.s.green100, inProgressFill: i.s.grey25, waitingOnYouFill: i.s.orange200, notificationFill: i.s.red100, unreadDotFill: i.s.red300, unreadDotFillShade: i.s.red350, unreadDotHighlight: (0, s2.vf)(i.s.white, 0.25), input: i.s.grey850, inputAlt: i.s.grey900, focusOutline: i.s.blue300, shimmerBase: (0, s2.vf)(i.s.white, 0.45), shimmerHighlight: (0, s2.vf)(i.s.white, 0.85), syntaxKeyword: i.s.red75, syntaxString: i.s.blue200, syntaxNumber: i.s.blue300, syntaxTitle: i.s.purple100, syntaxTag: i.s.green75 };
    n2.d(t2, ["e", 0, o]);
  }, 87493(e2, t2, n2) {
    "use strict";
    var s2 = n2(74009), i = n2(27269);
    const r = s2.s.white, o = { base: r, baseAlpha: (0, i.vf)(r, 0), containerBaseNeutral: r, containerAlt: r, containerNeutral: s2.s.grey100, containerEmphasisNeutral: s2.s.grey200, borderNeutral: s2.s.grey150, borderEmphasisNeutral: s2.s.grey200, popoverBorder: (0, i.vf)(r, 0), richTextPillBorder: (0, i.vf)(r, 0), sidePanelStage: s2.s.grey100, alphaWhite10: (0, i.vf)(r, 0.1), alphaWhite20: (0, i.vf)(r, 0.2), alphaWhite30: (0, i.vf)(r, 0.3), alphaWhite40: (0, i.vf)(r, 0.4), alphaWhite50: (0, i.vf)(r, 0.5), alphaWhite60: (0, i.vf)(r, 0.6), alphaWhite70: (0, i.vf)(r, 0.7), alphaWhite80: (0, i.vf)(r, 0.8), alphaWhite90: (0, i.vf)(r, 0.9), alphaWhite100: r, alphaBlack4: (0, i.vf)(s2.s.grey950, 0.04), alphaBlack5: (0, i.vf)(s2.s.grey950, 0.05), alphaBlack10: (0, i.vf)(s2.s.grey950, 0.1), alphaBlack20: (0, i.vf)(s2.s.grey950, 0.2), alphaBlack30: (0, i.vf)(s2.s.grey950, 0.3), alphaBlack40: (0, i.vf)(s2.s.grey950, 0.4), alphaBlack50: (0, i.vf)(s2.s.grey950, 0.5), alphaBlack60: (0, i.vf)(s2.s.grey950, 0.6), alphaBlack70: (0, i.vf)(s2.s.grey950, 0.7), alphaBlack80: (0, i.vf)(s2.s.grey950, 0.8), alphaBlack90: (0, i.vf)(s2.s.grey950, 0.9), alphaBlack100: s2.s.grey950, elevation1: (0, i.vf)(s2.s.grey950, 0.06), elevation2: (0, i.vf)(s2.s.grey950, 0.16), elevationHover1: (0, i.vf)(s2.s.grey950, 0.06), uploadOverlay: (0, i.vf)(s2.s.grey950, 0.5), spinnerWhite: s2.s.grey25, spinnerWhite30: (0, i.vf)(s2.s.grey25, 0.3), carouselPriceOverlay: (0, i.vf)(s2.s.grey950, 0.4), textDefault: s2.s.grey900, textMuted: s2.s.grey500, textMutedExtra: s2.s.grey400, textDisabled: s2.s.grey400, textOnInverse: s2.s.grey25, textError: s2.s.red600, textSuccess: s2.s.green700, textWhite: s2.s.grey25, textBlack: s2.s.grey900, textOnRaisedSurface: s2.s.grey900, textMutedOnRaisedSurface: s2.s.grey500, iconDefault: s2.s.grey900, iconMuted: s2.s.grey500, iconMutedExtra: s2.s.grey400, iconDisabled: s2.s.grey300, iconOnInverse: s2.s.grey25, iconError: s2.s.red600, iconSuccess: s2.s.green500, iconWhite: s2.s.grey25, iconBlack: s2.s.grey900, containerSuccess: s2.s.green25, containerEmphasisSuccess: s2.s.green50, borderSuccess: s2.s.green100, borderEmphasisSuccess: s2.s.green500, fillSuccess: s2.s.green600, fillEmphasisSuccess: s2.s.green700, containerError: s2.s.red25, containerEmphasisError: s2.s.red50, borderError: s2.s.red100, borderEmphasisError: s2.s.red200, fillError: s2.s.red500, fillEmphasisError: s2.s.red600, containerNotice: s2.s.yellow25, containerEmphasisNotice: s2.s.yellow50, borderNotice: s2.s.yellow100, borderEmphasisNotice: s2.s.yellow500, fillNotice: s2.s.yellow500, fillEmphasisNotice: s2.s.yellow600, highlightSearch: s2.s.yellow400, highlightSearchActive: s2.s.orange300, highlightSearchText: s2.s.grey900, fillBeta: s2.s.blue600, fillAction: s2.s.indigo500, containerRed: s2.s.red500, containerBlue: s2.s.blue600, containerGreen: s2.s.green600, containerBlack: s2.s.grey900, fileTypeRed: s2.s.red550, fileTypeGreen: s2.s.green650, fileTypeBlue: s2.s.blue700, fileTypePurple: s2.s.purple600, fileTypePink: s2.s.pink600, fileTypeOrange: s2.s.orange550, fileTypeTeal: s2.s.teal600, fileTypeNeutral: s2.s.grey575, awayFill: s2.s.grey500, onlineFill: s2.s.green600, inProgressFill: s2.s.grey900, waitingOnYouFill: s2.s.orange600, notificationFill: s2.s.red500, unreadDotFill: s2.s.red300, unreadDotFillShade: s2.s.red350, unreadDotHighlight: (0, i.vf)(s2.s.white, 0.25), input: s2.s.grey100, inputAlt: r, focusOutline: s2.s.blue700, shimmerBase: (0, i.vf)(s2.s.grey950, 0.45), shimmerHighlight: (0, i.vf)(s2.s.grey950, 0.2), syntaxKeyword: s2.s.red400, syntaxString: s2.s.blue900, syntaxNumber: s2.s.blue600, syntaxTitle: s2.s.purple500, syntaxTag: s2.s.green400 };
    n2.d(t2, ["m", 0, o]);
  }, 74009(e2, t2, n2) {
    "use strict";
    n2.d(t2, ["s", 0, { white: "#ffffff", grey25: "#fafafa", grey50: "#f7f7f7", grey100: "#f5f5f5", grey150: "#EDEDED", grey200: "#e5e5e5", grey300: "#d6d6d6", grey375: "#a1a5ad", grey400: "#a0a2a6", grey500: "#6c6f74", grey575: "#525866", grey600: "#4e5155", grey700: "#404245", grey800: "#2e3032", grey850: "#2b2d31", grey900: "#14161a", grey950: "#090e15", red25: "#ffdbdb", red50: "#ffcccc", red75: "#ff7b72", red100: "#f98686", red150: "#f87171", red200: "#f65c55", red300: "#e5484d", red350: "#c73d42", red400: "#d73a49", red500: "#df2020", red550: "#dc2626", red600: "#b21a1a", red800: "#943838", red850: "#652929", red900: "#562929", yellow25: "#fff3cb", yellow50: "#fee79a", yellow100: "#f7d669", yellow400: "#ffff00", yellow500: "#ffcf33", yellow600: "#f9c61f", yellow700: "#ddb73c", yellow800: "#86712d", yellow850: "#57460f", yellow900: "#45380c", green25: "#e7f8e6", green50: "#b4efb3", green75: "#7ee787", green100: "#69cc66", green150: "#4ade80", green400: "#22863a", green500: "#2ba329", green600: "#158613", green650: "#15803d", green700: "#117010", green800: "#2e6b2e", green850: "#2d532c", green900: "#274625", blue200: "#afc8f2", blue300: "#60a5fa", blue600: "#165FC6", blue700: "#2563eb", blue900: "#032f62", orange200: "#f59a6f", orange250: "#fb923c", orange300: "#ff9632", orange550: "#ea580c", orange600: "#cf4809", indigo500: "#5e6ad2", purple100: "#d2a8ff", purple200: "#a78bfa", purple500: "#6f42c1", purple600: "#7c3aed", pink300: "#f472b6", pink600: "#db2777", teal300: "#2dd4bf", teal600: "#0d9488" }]);
  }, 18299(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Bv: () => l, Fd: () => u, _J: () => a, iw: () => o, ny: () => c });
    var s2 = n2(3298);
    const i = { s: 1e3, m: 60, h: 60, d: 24 }, r = ["s", "m", "h", "d"];
    function o(e3) {
      if (!e3) return "";
      if (!(function(e4) {
        return "Invalid Date" !== e4.toString();
      })(e3)) return "";
      const { unit: t3, delta: n3 } = (function(e4) {
        const t4 = Date.now();
        let n4 = new Date(t4).getTime() - e4.getTime();
        n4 = Math.max(0, n4);
        let s3 = "s";
        for (let e5 = 0; e5 < r.length; e5++) {
          const t5 = r[e5];
          if (n4 < i[t5]) break;
          s3 = t5, n4 /= i[t5];
        }
        return "d" === s3 && (n4 >= 365 ? (s3 = "y", n4 /= 365) : n4 >= 30 ? (s3 = "mo", n4 /= 30) : n4 >= 7 && (s3 = "w", n4 /= 7)), n4 = Math.floor(n4), { unit: s3, delta: n4 };
      })(e3);
      switch (t3) {
        case "s":
          return (0, s2.Tl)("time_just_now");
        case "m":
          return (0, s2.Tl)("time_minute_ago", { delta: n3.toString() });
        case "h":
          return (0, s2.Tl)("time_hour_ago", { delta: n3.toString() });
        case "d":
          return (0, s2.Tl)("time_day_ago", { delta: n3.toString() });
        case "w":
          return (0, s2.Tl)("time_week_ago", { delta: n3.toString() });
        case "mo":
          return (0, s2.Tl)("time_month_ago", { delta: n3.toString() });
        case "y":
          return (0, s2.Tl)("time_year_ago", { delta: n3.toString() });
        default:
          return "";
      }
    }
    function a(e3) {
      const t3 = ((/* @__PURE__ */ new Date()).getTime() - e3.getTime()) / 6e4;
      if (t3 <= 15) return (0, s2.Tl)("active_15m_ago", { minutes: "15" });
      if (t3 <= 37) return (0, s2.Tl)("active_minute_ago", { minutes: "30" });
      if (t3 <= 52) return (0, s2.Tl)("active_minute_ago", { minutes: "45" });
      if (t3 <= 90) return (0, s2.Tl)("active_hour_ago", { hours: "1" });
      if (t3 <= 1410) {
        const e4 = Math.round((t3 - 1) / 60);
        return (0, s2.Tl)("active_hour_ago", { hours: `${e4}` });
      }
      if (t3 <= 1470) return (0, s2.Tl)("active_day_ago", { days: "1" });
      if (t3 <= 8640) {
        const e4 = Math.round((t3 - 1) / 1440);
        return (0, s2.Tl)("active_day_ago", { days: `${e4}` });
      }
      return (0, s2.Tl)("active_week_ago");
    }
    function c(e3, t3) {
      return e3.getMonth() === t3.getMonth() && e3.getDate() === t3.getDate();
    }
    const d = (e3) => `00${e3}`.slice(-2);
    function u(e3) {
      return `${Math.floor(e3 / 60)}:${d(e3 % 60)}`;
    }
    function l(e3) {
      if (!e3) return null;
      if ("en" !== (0, s2.JK)()) return `${d(e3.getHours())}:${d(e3.getMinutes())}`;
      let t3 = e3.getHours();
      0 === t3 && (t3 = 12), t3 = t3 > 12 ? t3 % 12 : t3;
      return `${t3}:${d(e3.getMinutes())} ${e3.getHours() < 12 ? "am" : "pm"}`;
    }
  }, 46604(e2, t2, n2) {
    "use strict";
    n2.d(t2, { f: () => FinTrace });
    var s2, i = n2(73096), r = n2(17154), o = n2(4117), a = n2(33048);
    class FinTrace {
      constructor(e3, t3) {
        this.conversationId = void 0, this.traceId = void 0, this.firstTokenSpan = void 0, this.createdAt = void 0, this.timeOrigin = void 0, this.commentCreatedAt = void 0, this.userPartServerCreatedAt = void 0, this.firstHiddenAt = void 0, this.firstTokenReceivedAt = void 0, this.fullReplyArrivedAt = void 0, this.spans = [], this.commentType = void 0, this.adminTypingRecorded = false, this.debouncedEndByTokenReceived = void 0;
        try {
          this.commentType = e3, this.conversationId = t3, this.createdAt = performance.now(), this.timeOrigin = performance.timeOrigin || Date.now() - this.createdAt, this.firstTokenSpan = this.startSpan({ resource: "messenger.user_comment", "messenger.comment_type": e3 }), this.traceId = this.firstTokenSpan.spanContext().traceId, this.debouncedEndByTokenReceived = (0, o.s)((() => this.endByTokenReceived()), FinTrace.TRACE_END_DELAY, { leading: false, trailing: true }), FinTrace.pushInstance(this);
        } catch (e4) {
        }
      }
      performanceToISO8601(e3) {
        const t3 = this.timeOrigin + e3;
        return new Date(t3).toISOString();
      }
      getFirstTokenSpan() {
        return this.firstTokenSpan;
      }
      static onAdminTyping(e3) {
        try {
          let t3;
          if (e3) t3 = FinTrace.getInstanceByConversationId(e3);
          else {
            const e4 = Array.from(FinTrace.instances.values());
            for (const n4 of e4) if ("create_conversation" === n4.commentType && !n4.conversationId) {
              t3 = n4;
              break;
            }
          }
          if (!t3) return;
          if (t3.adminTypingRecorded) return;
          t3.adminTypingRecorded = true;
          const n3 = performance.now() - t3.createdAt;
          t3.setAttributes({ "fin.time_to_typing_indicator_ms": Math.round(n3) });
        } catch (e4) {
        }
      }
      setAttributes(e3) {
        try {
          const t3 = {};
          Object.entries(e3).forEach((([e4, n3]) => {
            void 0 !== n3 && ("string" == typeof n3 || "number" == typeof n3 || "boolean" == typeof n3 || Array.isArray(n3)) && (t3[e4] = n3);
          })), this.spans.forEach(((e4) => {
            e4.isRecording() && e4.setAttributes(t3);
          }));
        } catch (e4) {
        }
      }
      setCommentCreatedAt(e3, t3) {
        this.conversationId || (this.conversationId = e3, FinTrace.traceIdByConversationId.set(e3, this.traceId)), this.commentCreatedAt || (this.commentCreatedAt = performance.now(), this.userPartServerCreatedAt = (0, a.kU)(t3));
      }
      startSpan(e3) {
        const t3 = FinTrace.tracer.startSpan("messenger.user_comment", { attributes: e3 });
        return this.spans.push(t3), t3;
      }
      endTrace(e3) {
        this.spans.forEach(((t3) => {
          t3.isRecording() && (e3 && t3.setAttributes(e3), t3.end());
        })), FinTrace.instances.delete(this.traceId), this.conversationId && FinTrace.traceIdByConversationId.delete(this.conversationId);
      }
      findFirstValuableFinPart(e3) {
        let t3;
        if (this.userPartServerCreatedAt) {
          const n3 = this.userPartServerCreatedAt;
          t3 = e3.filter(((e4) => !e4.createdAt || e4.createdAt > n3));
        } else t3 = e3;
        return t3.find(((e4) => e4.finSignificantResponse || e4.finErrorType));
      }
      static onTokenReceived(e3, t3) {
        try {
          const n3 = FinTrace.getInstance(t3);
          if (!n3) return;
          const { tokenSequenceIndex: s3, partType: i2, isSignificant: r2 } = e3.eventData;
          if (!r2) return;
          const o2 = "number" == typeof s3 && 1e4 !== s3;
          n3.firstTokenReceivedAt || (n3.firstTokenReceivedAt = performance.now(), n3.firstTokenSpan.setAttributes({ resource: "fin.time_to_first_token", "fin.interaction_start_time": n3.performanceToISO8601(n3.createdAt), "fin.interaction_end_time": n3.performanceToISO8601(n3.firstTokenReceivedAt), "fin.channel": "messenger_web", "fin.streamed_response": o2, "fin.answer_type": "string" == typeof i2 && i2 || "inline_answer", "fin.interaction_ended_via": "token_received", "fin.user_part_server_created_at": n3.userPartServerCreatedAt?.toJSON() })), n3.fullReplyArrivedAt = performance.now(), o2 ? n3.debouncedEndByTokenReceived() : n3.endByTokenReceived();
        } catch (e4) {
        }
      }
      endByTokenReceived() {
        this.firstTokenSpan.setAttributes({ "fin.time_to_full_reply_ms": Math.round(this.fullReplyArrivedAt - this.createdAt) }), this.firstTokenSpan.end(this.firstTokenReceivedAt), this.endTrace();
      }
      static onNewCommentViaPolling(e3) {
        try {
          const t3 = FinTrace.getInstanceByConversationId(e3.id);
          if (!t3) return;
          if (t3.firstTokenReceivedAt) return;
          if ("create_conversation" !== t3.commentType) return;
          const n3 = t3.findFirstValuableFinPart(e3.parts);
          if (!n3) return;
          const s3 = Math.round(performance.now() - t3.createdAt), i2 = performance.now(), r2 = { resource: "fin.time_to_first_token", "fin.channel": "messenger_web", "fin.answer_type": n3.finResponseType, "fin.interaction_ended_via": "polling", "fin.interaction_start_time": t3.performanceToISO8601(t3.createdAt), "fin.interaction_end_time": t3.performanceToISO8601(i2), "fin.time_to_full_reply_ms": s3, "fin.user_part_server_created_at": t3.userPartServerCreatedAt?.toJSON() };
          n3.finErrorType && (r2["error.type"] = n3.finErrorType), t3.firstTokenSpan.setAttributes(r2), t3.endTrace();
        } catch (e4) {
        }
      }
      static onNewCommentViaRealtime(e3, t3) {
        try {
          const n3 = FinTrace.getInstance(t3);
          if (!n3) return;
          if (n3.firstTokenReceivedAt) return;
          const s3 = n3.findFirstValuableFinPart(e3.parts);
          if (!s3) return;
          const i2 = Math.round(performance.now() - n3.createdAt), r2 = performance.now(), o2 = { resource: "fin.time_to_first_token", "fin.channel": "messenger_web", "fin.answer_type": s3.finResponseType, "fin.interaction_ended_via": "new_comment", "fin.interaction_start_time": n3.performanceToISO8601(n3.createdAt), "fin.interaction_end_time": n3.performanceToISO8601(r2), "fin.time_to_full_reply_ms": i2, "fin.user_part_server_created_at": n3.userPartServerCreatedAt?.toJSON() };
          s3.finErrorType && (o2["error.type"] = s3.finErrorType), n3.firstTokenSpan.setAttributes(o2), n3.endTrace();
        } catch (e4) {
        }
      }
      static isEnabled() {
        return -1 === ["talking_with_human", "waiting_for_human", "waiting_for_human_review"].indexOf(FinTrace.interactionMode);
      }
      static setInteractionMode(e3) {
        this.interactionMode = e3, r.m.set({ "fin.interaction_mode": e3 });
      }
      static resetInteractionMode() {
        this.setInteractionMode(FinTrace.DEFAULT_INTERACTION_MODE);
      }
      static trackVisibilityChange() {
        try {
          const e3 = "visible" === document.visibilityState, t3 = e3 ? "tab.became_visible" : "tab.became_hidden", n3 = performance.now();
          for (const s3 of Array.from(FinTrace.instances.values())) if (!s3.firstTokenReceivedAt) {
            e3 || void 0 !== s3.firstHiddenAt || (s3.firstHiddenAt = n3);
            for (const n4 of s3.spans) if (n4.isRecording()) {
              const i2 = { "fin.tab_visibility_changed": true, "fin.is_tab_visible": e3 };
              s3.firstHiddenAt && (i2["fin.tab_hidden_after_ms"] = Math.round(s3.firstHiddenAt - s3.createdAt)), n4.setAttributes(i2), n4.addEvent(t3);
            }
          }
        } catch (e3) {
        }
      }
      static setupVisibilityTracking() {
        try {
          if (FinTrace.visibilityChangeListener) return;
          FinTrace.visibilityChangeListener = () => FinTrace.trackVisibilityChange(), document.addEventListener("visibilitychange", FinTrace.visibilityChangeListener);
        } catch (e3) {
        }
      }
      static startCleanupTimer() {
        try {
          null === FinTrace.cleanupTimer && (FinTrace.cleanupTimer = window.setInterval((() => {
            FinTrace.cleanupInstances();
          }), FinTrace.CLEANUP_INTERVAL));
        } catch (e3) {
        }
      }
      static initTracing() {
        try {
          FinTrace.startCleanupTimer(), FinTrace.setupVisibilityTracking();
        } catch (e3) {
        }
      }
      static pushInstance(e3) {
        FinTrace.cleanupInstances(), FinTrace.instances.set(e3.traceId, e3), e3.conversationId && FinTrace.traceIdByConversationId.set(e3.conversationId, e3.traceId);
      }
      static cleanupInstances() {
        try {
          for (const e3 of Array.from(FinTrace.instances.values())) try {
            performance.now() - e3.createdAt > FinTrace.TRACE_TIMEOUT && (e3.firstTokenSpan.setAttributes({ "fin.timeout": true }), e3.firstTokenSpan.end(e3.commentCreatedAt || performance.now()), e3.endTrace());
          } catch (e4) {
          }
        } catch (e3) {
        }
      }
      static getInstance(e3) {
        const t3 = this.getTraceId(e3);
        return FinTrace.instances.get(t3);
      }
      static getInstanceByConversationId(e3) {
        const t3 = FinTrace.traceIdByConversationId.get(e3);
        if (t3) return FinTrace.instances.get(t3);
      }
      static getTraceId(e3) {
        return e3.split("-")[1];
      }
    }
    s2 = FinTrace, FinTrace.tracer = i.u.getTracer("manual-instrumentation"), FinTrace.instances = /* @__PURE__ */ new Map(), FinTrace.traceIdByConversationId = /* @__PURE__ */ new Map(), FinTrace.DEFAULT_INTERACTION_MODE = "unknown", FinTrace.interactionMode = s2.DEFAULT_INTERACTION_MODE, FinTrace.cleanupTimer = null, FinTrace.visibilityChangeListener = null, FinTrace.TRACE_TIMEOUT = 3e5, FinTrace.CLEANUP_INTERVAL = 6e4, FinTrace.TRACE_END_DELAY = 5e3;
  }, 17154(e2, t2, n2) {
    "use strict";
    const s2 = /* @__PURE__ */ (() => {
      let e3 = {};
      return { set(t3) {
        e3 = Object.assign({}, e3, t3);
      }, get() {
        return Object.assign({}, e3);
      }, clear() {
        e3 = {};
      } };
    })();
    n2.d(t2, ["m", 0, s2]);
  }, 51949(e2, t2, n2) {
    "use strict";
    n2.d(t2, { X2: () => i, vb: () => s2 });
    let s2 = (function(e3) {
      return e3[e3.Active = 0] = "Active", e3[e3.Complete = 1] = "Complete", e3[e3.New = 2] = "New", e3;
    })({}), i = (function(e3) {
      return e3[e3.ReadOnly = 0] = "ReadOnly", e3[e3.OpenUrl = 1] = "OpenUrl", e3[e3.ProductTour = 2] = "ProductTour", e3[e3.Article = 3] = "Article", e3;
    })({});
  }, 7290(e2, t2, n2) {
    "use strict";
    n2.d(t2, { Bn: () => d, Jq: () => l, L3: () => i, S5: () => a, cy: () => o, gX: () => u, gi: () => s2, n5: () => c, s1: () => r });
    let s2 = (function(e3) {
      return e3.flat = "flat", e3.bubble = "bubble", e3;
    })({}), i = (function(e3) {
      return e3.standalone = "standalone", e3.top = "top", e3.middle = "middle", e3.bottom = "bottom", e3;
    })({}), r = (function(e3) {
      return e3.THINKING = "thinking", e3.SEARCHING = "searching", e3.PLANNING = "planning", e3.FINALISING = "finalising", e3;
    })({}), o = (function(e3) {
      return e3.visible = "visible", e3.collapsed = "collapsed", e3.shrinked = "shrinked", e3;
    })({}), a = (function(e3) {
      return e3.submitted = "submitted", e3.inProgress = "in_progress", e3.waiting = "waiting_on_customer", e3.resolved = "resolved", e3;
    })({}), c = (function(e3) {
      return e3.notStarted = "not_started", e3.inProgress = "in_progress", e3.success = "success", e3.failure = "failure", e3;
    })({}), d = (function(e3) {
      return e3.teammate = "teammate", e3.bot = "bot", e3.fin = "fin", e3.facepile = "facepile", e3.layered_bubbles = "layered_bubbles", e3.logo = "logo", e3;
    })({});
    function u(e3) {
      return null !== e3.errors && void 0 !== e3.errors;
    }
    let l = (function(e3) {
      return e3.Disabled = "disabled", e3.Preserve = "preserve", e3.PreserveWithFullWidth = "preserve-with-full-width", e3;
    })({});
  }, 87133(e2, t2, n2) {
    "use strict";
    function s2(e3) {
      const t3 = document.createElement("a");
      return t3.href = e3, { protocol: t3.protocol, host: t3.host, port: t3.port, pathname: t3.pathname, hash: t3.hash, search: t3.search, hostname: t3.hostname, origin: t3.origin };
    }
    function i(e3) {
      return e3?.performance?.getEntriesByType?.("navigation")?.[0]?.name;
    }
    function r(e3) {
      const t3 = s2(e3.toString()).search;
      return t3 ? (/^[?#]/.test(t3) ? t3.slice(1) : t3).split("&").reduce(((e4, t4) => {
        const [n3, s3] = t4.split("=");
        try {
          e4[n3] = s3 ? decodeURIComponent(s3.replace(/\+/g, " ")) : "";
        } catch (t5) {
          e4[n3] = "";
        }
        return e4;
      }), {}) : {};
    }
    n2.d(t2, { CH: () => r, XA: () => i, vx: () => s2 });
    n2.d(t2, ["WC", 0, (e3) => {
      const t3 = Object.keys(e3).filter(((t4) => null !== e3[t4] && void 0 !== e3[t4]));
      return 0 === t3.length ? "" : "?" + t3.map(((t4) => `${t4}=${e3[t4]}`)).join("&");
    }]);
  }, 38285(e2, t2, n2) {
    "use strict";
    n2.d(t2, { l: () => s2 });
    function s2() {
      const e3 = (/* @__PURE__ */ new Date()).getTime();
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, ((t3) => {
        const n3 = (e3 + 16 * Math.random()) % 16 | 0;
        return ("x" === t3 ? n3 : 3 & n3 | 8).toString(16);
      }));
    }
    const i = { generateUUID: s2 };
    n2.d(t2, ["A", 0, i]);
  }, 32863(e2, t2, n2) {
    "use strict";
    e2.exports = n2.p + "audio/failed.bf68c0d255ca6d996b96.mp3";
  }, 99341(e2, t2, n2) {
    "use strict";
    e2.exports = n2.p + "audio/notification.017f82b1c7eb24df60af.mp3";
  }, 38244(e2, t2, n2) {
    "use strict";
    e2.exports = n2.p + "audio/operator.1b2a758a7eb92c631251.mp3";
  }, 44156(e2, t2, n2) {
    "use strict";
    e2.exports = n2.p + "audio/submit.d014ca836f883488e39c.mp3";
  } };
  const t = {};
  function n(s2) {
    const i = t[s2];
    if (void 0 !== i) return i.exports;
    const r = t[s2] = { id: s2, loaded: false, exports: {} };
    return e[s2].call(r.exports, r, r.exports, n), r.loaded = true, r.exports;
  }
  n.m = e, (() => {
    const e2 = [];
    n.O = (t2, s2, i) => {
      if (!s2) {
        for (var r = 0; r < e2.length; r++) {
          let [s3, i2] = e2[r], a = true;
          for (var o = 0; o < s3.length; o++) Object.keys(n.O).every(((e3) => n.O[e3](s3[o]))) ? s3.splice(o--, 1) : a = false;
          if (a) {
            e2.splice(r--, 1);
            const n2 = i2();
            void 0 !== n2 && (t2 = n2);
          }
        }
        return t2;
      }
      e2.push([s2, i]);
    };
  })(), n.n = (e2) => {
    const t2 = e2 && e2.__esModule ? () => e2.default : () => e2;
    return n.d(t2, { a: t2 }), t2;
  }, n.cw = (e2) => {
    var t2;
    return () => {
      if (e2) {
        var n2 = e2;
        e2 = 0, t2 = { exports: {} }, n2.call(t2.exports, t2, t2.exports);
      }
      return t2.exports;
    };
  }, (() => {
    const e2 = Object.getPrototypeOf;
    let t2;
    n.t = function(s2, i) {
      if (1 & i && (s2 = this(s2)), 8 & i) return s2;
      if ("object" == typeof s2 && s2) {
        if (4 & i && s2.__esModule) return s2;
        if (16 & i && "function" == typeof s2.then) return s2;
      }
      const r = /* @__PURE__ */ Object.create(null);
      n.r(r);
      const o = {};
      t2 ||= [null, e2({}), e2([]), e2(e2)];
      for (var a = 2 & i && s2; ("object" == typeof a || "function" == typeof a) && !~t2.indexOf(a); a = e2(a)) Object.getOwnPropertyNames(a).forEach(((e3) => o[e3] = () => s2[e3]));
      return o.default = () => s2, n.d(r, o), r;
    };
  })(), n.d = (e2, t2) => {
    if (Array.isArray(t2)) for (var s2 = 0; s2 < t2.length; ) {
      var i = t2[s2++], r = t2[s2++], o = 0 === r ? { enumerable: true, value: t2[s2++] } : { enumerable: true, get: r };
      n.o(e2, i) || Object.defineProperty(e2, i, o);
    }
    else for (var i in t2) n.o(t2, i) && !n.o(e2, i) && Object.defineProperty(e2, i, { enumerable: true, get: t2[i] });
  }, n.f = {}, n.e = (e2) => Promise.all(Object.keys(n.f).reduce(((t2, s2) => (n.f[s2](e2, t2), t2)), [])), n.u = (e2) => ({ 160: "vendors~locale-pl-json", 559: "vendors~locale-ur-json", 593: "plugins", 611: "vendors~locale-mn-json", 673: "vendors~locale-ru-json", 790: "vendors~locale-de-form-json", 891: "fin-voice", 1395: "vendors~locale-bg-json", 1434: "demo-mode", 1442: "vendors~locale-nl-json", 1899: "vendors~locale-ro-json", 2077: "vendors~locale-sr-json", 2493: "banner", 2499: "vendors~locale-da-json", 2529: "vendors~locale-pt-BR-json", 2864: "vendors~locale-nb-json", 2996: "vendors~locale-uk-json", 3054: "vendors~locale-tr-json", 3105: "vendors~locale-fa-IR-json", 3109: "vendors~locale-it-json", 3201: "vendors~locale-fr-CA-json", 3203: "session-recorder~app~tooltips", 3244: "vendors~locale-ca-json", 3326: "sentry", 3412: "vendors~locale-tl-json", 3524: "app", 3653: "survey", 3842: "vendors~locale-lv-json", 4071: "vendors~locale-uz-json", 4099: "vendors~locale-ar-json", 4230: "vendors~locale-zh-TW-json", 4315: "vendors~app", 4557: "vendors~session-recorder", 4643: "vendors~locale-he-json", 4783: "vendors~locale-bs-json", 4787: "vendors~locale-ta-json", 4942: "vendors~locale-sw-json", 5031: "vendors~locale-hy-json", 5300: "vendors~locale-si-json", 5305: "vendors~locale-el-json", 5400: "nudge", 5511: "vendors~resize-observer-polyfill", 5540: "vendors~locale-lt-json", 5563: "vendors~app~tooltips", 5777: "vendors~locale-fi-json", 5857: "vendors~locale-vi-json", 6227: "vendors~locale-hu-json", 6328: "vendors~locale-fr-json", 6398: "vendors~locale-ko-json", 6700: "vendors~locale-es-json", 6743: "vendors~locale-hi-json", 6915: "vendors~locale-az-AZ-json", 6996: "vendors~locale-ka-json", 7053: "vendors~locale-ne-json", 7105: "vendors~locale-et-json", 7178: "vendors~locale-hr-json", 7231: "vendors~locale-de-json", 7367: "confetti", 7420: "message", 7445: "vendors~locale-ja-json", 7697: "vendors~locale-sv-json", 7738: "vendors~locale-cs-json", 7872: "vendors~sentry~app", 8096: "vendors", 8219: "vendors~locale-sl-json", 8392: "vendors~locale-pt-json", 8462: "app~tooltips", 8635: "tooltips", 8661: "locale-package-json", 8898: "vendors~locale-sk-json", 9e3: "session-recorder", 9016: "vendors~locale-bn-json", 9162: "vendors~locale-zh-CN-json", 9269: "vendors~locale-id-json", 9444: "vendors~locale-ms-json", 9592: "vendors~locale-th-json", 9962: "launcher-discovery" })[e2] + "-modern." + { 160: "5ffa81fc", 559: "6a162919", 593: "f7b78ffc", 611: "b1d702a7", 673: "b1454c59", 790: "f6d993f2", 891: "e8775924", 1395: "310b8b18", 1434: "07300776", 1442: "946b0982", 1899: "3a50d3a3", 2077: "dfa0244a", 2493: "d430baf0", 2499: "8848d09b", 2529: "60c0b4a7", 2864: "29db204a", 2996: "50191355", 3054: "cffaae7e", 3105: "19f61734", 3109: "edbd1a3a", 3201: "5ce5cc2b", 3203: "2d031189", 3244: "a8980650", 3326: "d88e3d03", 3412: "ec4f540e", 3524: "06a82070", 3653: "4395f565", 3842: "7af2acce", 4071: "9cf99285", 4099: "4a810477", 4230: "0a98f1c4", 4315: "997271cc", 4557: "69f59f6d", 4643: "ccde30eb", 4783: "bad7ed40", 4787: "c479f8c6", 4942: "da451ded", 5031: "f2df4207", 5300: "64cc6e3e", 5305: "0fe2ee72", 5400: "cd93a169", 5511: "3ef813f2", 5540: "024e26a6", 5563: "76ffc836", 5777: "12b1a3ab", 5857: "4cf8f555", 6227: "49a6abd1", 6328: "bb5773a6", 6398: "43369bc2", 6700: "6d4cd5a3", 6743: "3ede62d8", 6915: "77b30db0", 6996: "bf6f470f", 7053: "d9b5f827", 7105: "8002c84f", 7178: "b455fe7d", 7231: "a1a8ba80", 7367: "cdfc1012", 7420: "1f6b7639", 7445: "b5a08aa1", 7697: "bee0f9c7", 7738: "a814652d", 7872: "26ef476b", 8096: "3777187e", 8219: "0892be52", 8392: "5ef29bee", 8462: "becdadeb", 8635: "3f760998", 8661: "fe8ef73c", 8898: "dbed7d52", 9e3: "30dc9b67", 9016: "1f9f01da", 9162: "ef392358", 9269: "3a602628", 9444: "7b02b534", 9592: "f7c3369f", 9962: "b73841ca" }[e2] + ".js", n.o = (e2, t2) => Object.hasOwn(e2, t2), (() => {
    const e2 = {}, t2 = "intercom-js:";
    n.l = (s2, i, r, o) => {
      if (e2[s2]) return void e2[s2].push(i);
      let a, c;
      if (void 0 !== r) {
        const e3 = document.getElementsByTagName("script");
        for (var d = 0; d < e3.length; d++) {
          const n2 = e3[d];
          if (n2.getAttribute("src") == s2 || n2.getAttribute("data-webpack") == t2 + r) {
            a = n2;
            break;
          }
        }
      }
      a || (c = true, a = document.createElement("script"), a.charset = "utf-8", n.nc && a.setAttribute("nonce", n.nc), a.setAttribute("data-webpack", t2 + r), a.src = s2, 0 !== a.src.indexOf(window.location.origin + "/") && (a.crossOrigin = "anonymous"), a.integrity = n.sriHashes[o], a.crossOrigin = "anonymous"), e2[s2] = [i];
      const u = (t3, n2) => {
        a.onerror = a.onload = null, clearTimeout(l);
        const i2 = e2[s2];
        if (delete e2[s2], a.parentNode?.removeChild(a), i2?.forEach(((e3) => e3(n2))), t3) return t3(n2);
      }, l = setTimeout(u.bind(null, void 0, { type: "timeout", target: a }), 12e4);
      a.onerror = u.bind(null, a.onerror), a.onload = u.bind(null, a.onload), c && document.head.appendChild(a);
    };
  })(), n.r = (e2) => {
    Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
  }, n.nmd = (e2) => (e2.paths = [], e2.children || (e2.children = []), e2), n.dn = (e2) => {
    var t2 = Object.getOwnPropertyDescriptor(e2, "name");
    (!t2 || !t2.writable && t2.configurable) && Object.defineProperty(e2, "name", { value: "default", configurable: true });
  }, n.p = "https://static.gamma.app/js/vendor/intercom/2b657b81d9/", n.sriHashes = { 160: "sha384-9DjsQS/lrX7ZgeSjjWwgSQU0xQ5VE2bXuKozf4k3x0udjWESoniCSgCN6kL2I0QL", 559: "sha384-sBLntDL/TcYiUcoS7UlBVBBZNa+A0fRSo6h4Xc0X06U1kln0Y8l9hLob67id24i4", 593: "sha384-nHdn08Xncs/752YSfBGbqKW5xDEuAAEqbEZWOv59qVz38gzL0fn2IzYkjCiIKiAO", 611: "sha384-QRX+hJr33foI8QLQvxUoJBPmANtPd9GXckZMbkEvrwqFktO4DvxoIF/6GYVjR47L", 673: "sha384-T62gyqSqSV07Q6hNrYdmmMIaMG2LAvORKq577Aki5I6lOpkuQuGDNln8Tqo6agCB", 790: "sha384-r5WKbHczI+thOFuBWP8NFmOjopCnhJLtQAk0DriyQmngC5rKiF4BeOUKWTlDlcch", 891: "sha384-ofbfqHLJATvNHoFuhUPYxvCotNiKSw8mZ/JTS9vgIntlXuX8ffydsZaJw3b/OfxE", 1395: "sha384-G0mDjDWW1Wg03Wz0XZq5cjVNx5IYol17lQEP25tN4cUfpfBKYgMSxG9OIEFMHzyu", 1434: "sha384-w31Dl6Ev5tKlyOvBWJR3VuQiWfmrVxALu8xoaxWM/T53PfGySWdELDMIYHxtwyBD", 1442: "sha384-zgkm+bYnG991R61HvuZNPdGwts+OgF/fy49VJq/2EGSD4gElqyANmRHee1rdPVoF", 1899: "sha384-ESAGSf7DPm78EZsfLMltIS+C7GP+32tZDaqc+cHUrWpvq+y7M3qtRwnpewJ5iGr8", 2077: "sha384-uIexBKOK0Lll3soSo7Et5H8qxRo+psxJRlCa+ZIAsklsJir5luBPo+qp70Fghokk", 2493: "sha384-/mB7zLCUxIXOU7NyedbeDkKTsALmLSOGvpaXAxfLnX88iJIeypjLSLA6fMsy2yNO", 2499: "sha384-t55iwUpQMBWD4PtVS9p4ReOAD5gOPK5z2VD/UDSpIQvQJMAUWC6HLe1KGhbDLp1l", 2529: "sha384-k5kWW4v266KfYiz2jU0+hLwe62D/WExI/RWb51Iv96CmdJeg41xY023l5YGj8x5a", 2864: "sha384-mELv62/5fcj4sO/Q0NoG5tW8nsmC2AvzYP+sP/DfZQXhaxp/6XBdRx7gsv71meso", 2996: "sha384-D4PriGvR264IJheb/idEzwxOfUtbvnFhBHdBGw8UCXwZT8JuMRLas1hLr4lBnJ3X", 3054: "sha384-SHkGSejdiQI2dIwG29oYjxoWNBMIMW7PFy/h7Y60qtfHfdLzqwhyR4FVaFevu/U4", 3105: "sha384-Omz/0TNyRj7mx6EnztOyPTRvzdHo9GsnkWBHpgJCXvc1mT16fKeGSB8wP1w3YAXf", 3109: "sha384-mJrfpQWeE5Q23XU7dtdIM1qTvIRQKe4KDsGZP+DUSuEPSOdeTHLd/3OlYKcvaUrd", 3201: "sha384-NBJhTMKKXRdub/xSaYiQZCZpnhIA4zgFZ2I8Kdjlfr0Hfo8XEy7vu/Hzj31iI/3b", 3203: "sha384-StsG3byiXpyuTaLMU349EOm3J8CV5OUMaal1H9MKjWAtTHTTytY5wGBhiQye+NDi", 3244: "sha384-01ZTJK9AfqwakJzIIr2i7sM82nFrAZDS13CaeSoxm8lp6wO8vwl9fzrwPz67mRqp", 3326: "sha384-C6n4HoZYuAm6riz3kbrmY5xL/MkdDiUvLFit27Qn4E6vAC1hEW6EVtP5kG8mv/YX", 3412: "sha384-+cN179kcgXH6Yw8rDRtcItD0q04mrBAw5sJcys8Iny9VwnPg0a46tn0CFFtixV5d", 3524: "sha384-W58SYKFo6dghylHvIT7sKkO2jAExGyciUXieY9jWJ27sDBxIZRl70VlxzL6iO3E1", 3653: "sha384-kjxSj6CXCxni5xihYF8bFrGXhWlqCpUcAd/DTHgEcdwvVQTRIuwHVuQc09iMzVqp", 3842: "sha384-NhSz0fg4YxlMe91wMbGNcEzdpPz6Kgchgxs/8h7N13dVDCgr+NkR4cU/oSyA1dya", 4071: "sha384-b+0MTtOljqr9OivGjN1vFBwPhyXSWDHl+D6MxInhLiNQ3jbOCIJj3HfsIo5bj9qy", 4099: "sha384-cgfeZMAFhK2LFVFSKTZJLKaKny7V8zhvWsRGZwCHXRSf1s0jlW8GbP+9OPH312YY", 4230: "sha384-PaWgydVH6bh5l5iNqsU8gOp0NWMygL7mNfSuCznd4jve/ylhCwVc0JJEzRMYgE3r", 4315: "sha384-ZeZb4KYXxkYkL30HgkguJwiGhPOFW6pL+FMy6eXME1cZadY4m0/3Ed8Z1XWunFCj", 4557: "sha384-bTLQa2RVvNq6094Wcv1e6Jjyon01qy6rtcDJI7qNRUOiciwNxv11T2s+lze3+pjv", 4643: "sha384-I/crgVjwijLZ5HyyRfszyevgp64lqXe1OxW/tmB3EEpOs7Xxhv8oPdS5BKEdIqLa", 4783: "sha384-RmWIm5jrNPOA0WJA1d6u9Dpcz1OYVd4AxlYyWqAQZq0fjvImv85umcflBlWLWfLm", 4787: "sha384-WGP4GGmoGfdVQOh09Q/xYiDsyMe7HQ6W4hoxXgGEiqpwVFO8JH4D1AnAYUAyEQ7t", 4942: "sha384-1J6AJh10pfy6e+4FQ3ek4F3BHGrFtGx4iCk25fmkAGULCZHWzBK6L12rXcdZbkLT", 5031: "sha384-AuHMMemXkfC1TBsTIrZRVJmYrqH0e8e1ghPiSthOe1494N6fk3jCi7yLcjXy1lQs", 5300: "sha384-lqm30JP2ANd57ZP161muBx1dr21c7Aqx+UU3XFvADq8Vnh9sDMVTVh6SwaNvGB3O", 5305: "sha384-3NWBq0T77l8rAmKfoWR4U4y1Kif1Qrs+gg8UXVsLIkpyAn1hnKwPetxahajqxEvk", 5400: "sha384-QrFsiCNEPlCgDPu3uo5CdtUx884PFaGgEtVTVcQ1DIULhSyoxoWsGUhY7Vd3+g9w", 5511: "sha384-JqcJYLN93zZd/7IDVLCIwxANdnYEoJEzuqbJ3Jyg/haC5JJ4swH5xwtcbLB4qaJf", 5540: "sha384-4nNI0ENZX/GDcLGOhdhJBrC3s2+f7WR6tKYDl75gx6be3a7BWP/wx+7jLd/0OT0W", 5563: "sha384-dO18MprLWJ0gcU/J+ITSybmtlHTH7auySF8bxcJtriIQ1oA8dLe9IssG+arWzokK", 5777: "sha384-VEI5BelJ+UmQ6FQDlaYiStKq7dPuzqgJnvDL0jlgoHuBefnBmO394xziFpkazeIV", 5857: "sha384-ZkiU8111BR+ODCkEQhMF2IDZhnth0CaEkgWjH/JTtJoj6W3cm4VLbRPkSx0DH2JT", 6227: "sha384-8/THN3ICJsjmIZFgu7wDNpjoNl8S9UQrN1eEHhZXv2jsxQsszFx8vj9g7VSNz544", 6328: "sha384-6TAlYZjIMtGVKbN35QJJFlHf3vGEUT4jQXV8J+0ODnzp0cyJuFA6gI0AdR6+TMpm", 6398: "sha384-Powmnc6V+botKxIuZQEEYp4WfuhiVn1UrYZh07POIlMLXz2i4fiGZAo+oU8HbNF+", 6700: "sha384-DNeTCeBFiaSD7VKkqjxbYzWVC3CLzAZtAac26UMfmosOgIDWp57mhCFPT8fI9vci", 6743: "sha384-T3b3E0V+B05DVCCEqqVJ6x9XXE+sa5J03rm3o8UUzVr13kSCGLxGywS7uaninW7a", 6915: "sha384-m+JJxv4jMtRF1Y2co5ic+7I84AM6WWrDTwkjSwMjY+U1HTQ6VIDgJHbhBhefiAgY", 6996: "sha384-FyjtEPjLS4HeqR6XaX4faXDGk3t7YUHhvdZ5g3TrI/RLv+dXRkDg0CN2JTIVofEC", 7053: "sha384-p8rquK8ebSDiU5a8xfr6/bWHlS9QU47hVjty13ZJe8xHmN0sVOf3A48JriKUpkMJ", 7105: "sha384-s8uywUdTTRqGd6nWes5sJ2taixKJFFINjgP8gvJzqmZFerByElYfb0+7eHpotyr4", 7178: "sha384-1OMwcB5Lgg/3b2QtLjiUk+h655XqIISIzJooLzxWXR9WMcqIwdNpgFob9c/Ipqua", 7231: "sha384-Ml/vY9tv41Ap9ZK1k2tGXoIbR4GbXQBomIdhWNyUh3goRxhmuOGrna4CNlNCDUba", 7367: "sha384-fAiYxxVTRL3Wjs/AEw+AsUP+qURwI6jDq4blKM874sxPdAdeIv4FYjhvvkJzZTJ6", 7420: "sha384-cp/j7gg6MNX4opD/QQWZsM1yWNMuhHjlKifLer+xDdcFd2Y6px6M23GcB5b/AhFw", 7445: "sha384-kTaUiD115yC+n6cahlmFbLOP4RmZjGTRYiMQr+MjFr8HwrDkF787pVe5hRXPOIgU", 7697: "sha384-sjo/QCdcWOr/UW6r29yxNgeAsKXHqswY+5OVKzkvqamSI6cwovRMiHVKQgB/MfDG", 7738: "sha384-cnAv3qBlyTTPECBMOjnHHiRAE3N5duB+1SbVOrnTBDu23LlorNU9LKDpdLDtp4W8", 7872: "sha384-GBsIxnstunOCvM03prIQYna3NzjjzgLwUjTzC0iHRVRMfNJIjxwy2zXuHAVhYxPX", 8096: "sha384-aI4BexggL4hwgn4OrvLiXzCWl4XCfERYzu6pkkKYrUoL4iFi4QjLCnyo7GxINUFM", 8219: "sha384-ICvvzWFwr1/LsHcBhhEpJhsdtydqI/zhi+ltHRl+D7oxOSFOf9y2R60kSuXPIq2E", 8392: "sha384-Wehj/justC4COOBxugo4FuFY5V5cubirN9NxQrv+ZBga7Z7uUBfmgkC/+Bfxay2G", 8462: "sha384-s3Bnp7TvjBOvJmSr/zLJItLA/1GjEmeQci07+S0+5xculyWR/+ayjZcirjfALIwJ", 8635: "sha384-wF3FQQJ6D2H/Gr0WYY+boNrcNSTizPJb3IjTOlMklAZjyj1ICxhpFLjpQsQp+O7Z", 8661: "sha384-YQk/i8TmlDOumgXBUZO8DsrpCKHO+Mr2z26hVB0nhcFuBz6te6UnDeSB+19HW/pn", 8898: "sha384-rQRpne3jFVhPTKT7sBc4+3KYm51xdWPpu8Pw4gpzHGUHzqwY3IYf/xijuPXQfhzo", 9e3: "sha384-2ecq0GJLBtH5wMOmOrdGfrUYkI+qLESwMe02oSPt/obah0et0qYglBpjL4sByQRz", 9016: "sha384-XL6TtZYK2wggIq10AZi3IqqNhxTUwf9du89uX1VSesL/7GO7rIHomSzQYfbtI3qf", 9162: "sha384-XoXj8JTZ2Fy22ndA1Qy4qVjcwIierrGLp44KiMvTn/bzEG6gU5OLbsU1Xt9GUqje", 9269: "sha384-SjgsPsi++cWkTSd+JPkY/eX7PGUAg08BHCP6DS8d8DG7E4J/i5KDUi0zw3MPJg1f", 9444: "sha384-kH+imLOlmYk8CbyNUcyMRrDcr0zH5RJ4cEleP7dT3TPjQ4AGx+lMSj6hDNeB1Qq7", 9592: "sha384-iQds/5pldWF5uXSdJRxvxBHwRfo8pGnZNKqkQkGIDKanX53Ztbk/pUyZ4Aouuoj3", 9962: "sha384-mA8NARNsbyAVbJe07iDCBaB5/1vwYQCUT0Se3/ISlw17EtrRyOQZJ1aYWlTPlmvb" }, (() => {
    const e2 = { 6018: 0 };
    n.f.j = (t3, s3) => {
      let i = n.o(e2, t3) ? e2[t3] : void 0;
      if (0 !== i) if (i) s3.push(i[2]);
      else {
        const r = new Promise(((n2, s4) => i = e2[t3] = [n2, s4]));
        s3.push(i[2] = r);
        const o = new Error(), a = (s4) => {
          if (n.o(e2, t3) && (i = e2[t3], 0 !== i && (e2[t3] = void 0), i)) {
            const e3 = s4 && ("load" === s4.type ? "missing" : s4.type), n2 = s4 && s4.target && s4.target.src;
            o.message = "Loading chunk " + t3 + " failed.\n(" + e3 + ": " + n2 + ")", o.name = "ChunkLoadError", o.type = e3, o.request = n2, o.event = s4, i[1](o);
          }
        };
        n.l(n.p + n.u(t3), a, "chunk-" + t3, t3);
      }
    }, n.O.j = (t3) => 0 === e2[t3];
    const t2 = (t3, s3) => {
      let [i, r, o] = s3;
      var a, c, d = 0;
      if (i.some(((t4) => 0 !== e2[t4]))) {
        for (a in r) n.o(r, a) && (n.m[a] = r[a]);
        if (o) var u = o(n);
      }
      for (t3 && t3(s3); d < i.length; d++) c = i[d], n.o(e2, c) && e2[c] && e2[c][0](), e2[c] = 0;
      return n.O(u);
    }, s2 = globalThis.webpackChunkintercom_js ||= [];
    s2.forEach(t2.bind(null, 0)), s2.push = t2.bind(null, s2.push.bind(s2));
  })();
  let s = n.O(void 0, [4121], (() => n(15192)));
  s = n.O(s);
})();
