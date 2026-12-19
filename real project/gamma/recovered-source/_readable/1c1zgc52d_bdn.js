;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "c1842b9e-af46-d07b-fa11-a005d1f0e973");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 923274, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-drive.16sp3g_jy0a28.svg");
}, 968176, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-site.2dk_rpme6owqr.svg");
}, 468888, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-upload.2ibg6brujzxf-.svg");
}, 683332, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-claymation.2ov6n_ko0vgp_.png");
}, 113123, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-illustration.0unxqezxb1y88.png");
}, 941537, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-photography.3z0h2i7psg52-.png");
}, 300786, (e) => {
  e.q("/_next/static/immutable/media/create-from-template.1thzcitimi5mq.svg");
}, 306392, (e) => {
  e.q("/_next/static/immutable/media/generate-big-button-rebrand.00abvzusc-376.svg");
}, 88511, (e) => {
  e.q("/_next/static/immutable/media/import-big-button-rebrand.1kzpopwk2zupf.svg");
}, 838398, (e) => {
  e.q("/_next/static/immutable/media/paste-in-big-butotn-rebrand.3rc4odfrkp7qr.svg");
}, 994764, (e) => {
  e.q("/_next/static/immutable/media/gamma-logo-profile-image.0lor4ztmnzqex.png");
}, 471954, (e) => {
  e.q("/_next/static/immutable/media/gamma-logomark.40ah3lhx2f0xc.png");
}, 657114, 492558, (e) => {
  "use strict";
  var t = e.i(385528);
  e.s(["f", 0, function(e2) {
    let i2, n2 = /* @__PURE__ */ new Map(), o2 = () => {
      let t2 = e2.getState().messages;
      if (0 === n2.size) return t2;
      let i3 = [...t2];
      for (let { index: e3, message: t3, inStore: o3 } of n2.values()) {
        let n3 = i3.findIndex((e4) => e4.id === t3.id);
        -1 !== n3 ? i3[n3] = t3 : o3 || (i3[e3] = t3);
      }
      return i3;
    }, a2 = (t2) => {
      n2.clear(), clearTimeout(i2), i2 = void 0, e2.setState({ messages: t2 });
    }, s2 = () => {
      n2.size > 0 && a2(o2());
    };
    return { get messages() {
      return o2();
    }, set messages(e3) {
      a2(e3);
    }, get status() {
      return e2.getState().status;
    }, set status(t2) {
      s2(), e2.setState({ status: t2 });
    }, get error() {
      return e2.getState().error;
    }, set error(t2) {
      s2(), e2.setState({ error: t2 });
    }, get pendingToolCount() {
      return (0, t.n)(o2());
    }, flush: s2, pushMessage(e3) {
      a2([...o2(), e3]);
    }, popMessage() {
      a2(o2().slice(0, -1));
    }, replaceMessage(t2, o3) {
      let a3 = n2.get(o3.id)?.inStore || e2.getState().messages.some((e3) => e3.id === o3.id);
      n2.set(o3.id, { index: t2, message: o3, inStore: a3 }), i2 ??= setTimeout(s2, 0);
    }, snapshot: (e3) => Array.isArray(e3) ? [...e3] : "object" == typeof e3 && null !== e3 ? { ...e3 } : e3 };
  }], 657114), e.i(709366);
  var i = e.i(714057), n = e.i(949141), o = e.i(357454), a = e.i(367792), s = e.i(558084), r = e.i(934360), l = e.i(275316), d = e.i(161385), c = e.i(651432);
  class u extends o.G {
    constructor(e2) {
      super(e2);
    }
  }
  class m extends d.f {
    config;
    chat;
    connectorRevision;
    connectorAbortController;
    connectorResumes;
    connectorContinuationRevision;
    resettable;
    toolAbortController;
    pendingFinishMessageId;
    get interaction() {
      return this.resettable.current;
    }
    constructor(e2) {
      super(), this.config = e2, this.connectorRevision = 0, this.connectorAbortController = new AbortController(), this.connectorResumes = /* @__PURE__ */ new Set(), this.connectorContinuationRevision = 0, this.toolAbortController = null, this.pendingFinishMessageId = null, this.submit = async (e3) => {
        this.connectorContinuationRevision += 1, this.pendingFinishMessageId = null, this.emit("submit", { lastMessage: this.lastMessage, messages: this.messages }), this.interaction.start(this.config.getSpanAttributes?.() ?? {}), await this.chat.sendMessage(void 0, e3);
      }, this.regenerate = async (e3) => {
        this.invalidateConnectorActions(), this.pendingFinishMessageId = null, this.interaction.start(this.config.getSpanAttributes?.() ?? {}), await this.chat.regenerate(e3);
      }, this.resumeStream = async () => {
        await this.chat.resumeStream();
      }, this.clearError = () => {
        this.chat.clearError();
      }, this.addToolResult = async (e3) => {
        await this.chat.addToolResult(e3);
        let t2 = this.lastMessage;
        t2 && t2.id === this.pendingFinishMessageId && this.handleFinish(t2);
      }, this.resettable = new c.f(e2.interactionName);
      let s2 = e2.state.replaceMessage.bind(e2.state);
      e2.state.replaceMessage = (e3, t2) => {
        s2(e3, t2), this.detectToolInputStreaming(t2);
      }, this.chat = new u({ id: e2.chatId, state: e2.state, transport: e2.transport ?? new o.R({ api: e2.api ?? `${a.S.AI_API_HOST}/ai/agent/message/v5?agentName=${e2.agentName}`, credentials: "include", fetch: e2.fetch, headers: () => ({ "aijsx-traceparent": this.interaction.traceparent }), body: () => {
        let e3, t2;
        return { interactionId: this.interaction.id, workspaceId: this.config.getWorkspaceId(), availableTools: this.getAvailableTools(), maxSteps: 25, localTime: (t2 = 60 * (e3 = /* @__PURE__ */ new Date()).getTimezoneOffset() * 1e3, new Date(e3.getTime() - t2).toISOString()), ...this.config.buildRequestBody() };
      } }), onToolCall: async ({ toolCall: e3 }) => {
        this.handleToolCall({ toolCallId: e3.toolCallId, toolName: e3.toolName, input: e3.input });
      }, onFinish: ({ message: e3, isAbort: t2, isError: i2 }) => {
        t2 || i2 || this.handleFinish(e3);
      }, onError: (e3) => {
        this.resetToolState(), this.setMessages(t.Y);
        let i2 = this.interaction.id;
        this.interaction.error(e3), this.emit("error", { error: e3, interactionId: i2 });
      }, sendAutomaticallyWhen: ({ messages: e3 }) => !!this.shouldSendAutomatically(e3) && ("created" === this.interaction.span.status && this.interaction.start(this.config.getSpanAttributes?.() ?? {}), true) }), this.setMessages((e3) => e3.map((e4) => ({ ...e4, parts: e4.parts.map((e5) => "dynamic-tool" === e5.type && "output-available" === e5.state && (0, i.f)(e5.output)?.state === n.f.Failed ? { ...e5, output: { ...e5.output, continuationBlocked: true } } : e5) })));
    }
    get messages() {
      return this.chat.messages;
    }
    setMessages(e2) {
      "function" == typeof e2 ? this.chat.messages = e2(this.chat.messages) : this.chat.messages = e2;
    }
    get status() {
      return this.chat.status;
    }
    get lastMessage() {
      return this.chat.lastMessage;
    }
    get isLoading() {
      return "submitted" === this.status || "streaming" === this.status || this.config.state.pendingToolCount > 0;
    }
    get error() {
      return this.chat.error;
    }
    submit;
    async stop() {
      this.resetToolState(), await this.chat.stop(), this.setMessages(t.p);
      let e2 = this.interaction.id;
      this.interaction.stop(), this.emit("stop", { interactionId: e2 });
    }
    clear() {
      this.resetToolState(), this.setMessages([]), this.interaction.abort(), this.emit("clear", {});
    }
    resetToolState() {
      this.invalidateConnectorActions(), this.pendingFinishMessageId = null, this.toolAbortController?.abort(), this.toolAbortController = null;
    }
    destroy() {
      this.resetToolState(), this.setMessages(t.Y), this.chat.stop().catch(() => void 0), this.resettable.abort(), this.resettable.cleanup();
    }
    regenerate;
    resumeStream;
    clearError;
    addToolResult;
    get connectorApprovalContext() {
      return this.config.connectorApprovalContext;
    }
    async cancelConnectorApprovals() {
      let e2 = this.config.connectorApprovalContext;
      e2 && true === l.h.get("mcpToolPermissionsEnabled") && await (0, r.a)(e2, this.config.getWorkspaceId());
    }
    invalidateConnectorActions() {
      this.connectorRevision += 1, this.connectorAbortController.abort(), this.connectorAbortController = new AbortController(), this.emit("interrupt", {});
    }
    hasConnectorApproval(e2) {
      let t2 = this.getMessageForToolCall(e2.toolCallId);
      return t2?.parts.some((t3) => {
        if ("dynamic-tool" !== t3.type || t3.toolCallId !== e2.toolCallId || "output-available" !== t3.state) return false;
        let n2 = (0, i.f)(t3.output);
        return void 0 !== n2 && (0, r.f)(n2, e2);
      }) === true;
    }
    updateConnectorApproval(e2) {
      this.replaceConnectorResult(e2, null);
    }
    replaceConnectorResult(e2, t2) {
      let o2 = false;
      this.setMessages((a2) => a2.map((a3) => ({ ...a3, parts: a3.parts.map((a4) => {
        if ("dynamic-tool" !== a4.type || a4.toolCallId !== e2.toolCallId || !(0, s.W)(a4.toolName)) return a4;
        let l2 = "output-available" === a4.state ? a4.output : {}, d2 = (0, i.f)(l2);
        if (d2 && !(0, r.f)(d2, e2)) return a4;
        let c2 = (t2?.approval ?? e2).state === n.f.Failed;
        return t2 || d2?.state !== e2.state || d2?.decision !== e2.decision || c2 && true !== l2.continuationBlocked ? (o2 = true, { ...a4, state: "output-available", output: { ...t2 && true === t2.dispatched ? t2 : { ...l2, approval: t2?.approval ?? e2, ...t2 ? { dispatched: false, resumeRefused: !t2.approval } : {} }, ...c2 ? { continuationBlocked: true } : {} } }) : a4;
      }) }))), o2 && this.emit("connector:updated", {});
    }
    async resumeConnectorApproval(e2, t2 = this.connectorAbortController.signal) {
      let i2 = this.config.connectorApprovalContext;
      if (!i2 || t2.aborted || this.isLoading || this.connectorResumes.has(e2.id) || !this.hasConnectorApproval(e2) || true !== l.h.get("mcpToolPermissionsEnabled") || e2.state !== n.f.Approved || this.config.getWorkspaceId() !== e2.workspaceId) return;
      let o2 = "Buddy" === i2.agentName ? `Buddy:${i2.context.docId}` : `Gen3:${i2.context.docGenerationId}`;
      if (e2.sessionId !== o2 || "editor_chat" !== e2.surface) return;
      let a2 = this.connectorRevision, s2 = this.connectorContinuationRevision, d2 = this.lastMessage?.id;
      this.connectorResumes.add(e2.id);
      try {
        let o3 = await (0, r.M)(i2, e2, t2);
        if (t2.aborted || a2 !== this.connectorRevision || true !== l.h.get("mcpToolPermissionsEnabled") || this.config.getWorkspaceId() !== e2.workspaceId) return;
        if (!o3.approval) return this.replaceConnectorResult(e2, o3), { resumeRefused: true };
        if (!(0, r.f)(e2, o3.approval)) return;
        let c2 = this.getMessageForToolCall(e2.toolCallId), u2 = c2?.parts.find((t3) => "dynamic-tool" === t3.type && t3.toolCallId === e2.toolCallId);
        if (u2?.type !== "dynamic-tool") return;
        s2 !== this.connectorContinuationRevision || void 0 === c2 || c2 !== this.lastMessage || c2.id !== d2 || this.isLoading || true !== o3.dispatched || o3.approval.state !== n.f.Succeeded || true === o3.isError ? this.replaceConnectorResult(e2, o3) : (await this.addToolResult({ tool: u2.toolName, toolCallId: e2.toolCallId, output: o3 }), this.config.state.flush?.(), this.emit("connector:updated", {}));
      } finally {
        this.connectorResumes.delete(e2.id);
      }
    }
    getAvailableTools() {
      let e2 = this.config.toolRegistry, t2 = this.config.buildToolContext();
      return Object.entries(e2).filter(([e3, i2]) => !i2.available || i2.available(t2)).map(([e3]) => e3);
    }
    getMessageForToolCall(e2) {
      return this.messages.find((t2) => t2.parts.some((t3) => (0, o.T)(t3) && t3.toolCallId === e2));
    }
    shouldSendAutomatically(e2) {
      return !!(0, o.i)({ messages: e2 }) && !this.connectorTurnIsPaused(e2[e2.length - 1]);
    }
    connectorTurnIsPaused(e2) {
      return e2.parts.some((e3) => {
        if ("dynamic-tool" !== e3.type || "output-available" !== e3.state) return false;
        let t2 = e3.output, i2 = t2.approval?.state === n.f.Failed && true === t2.dispatched && true === t2.isError;
        return true === t2.continuationBlocked || "unknown" === t2.executionOutcome || void 0 !== t2.approval && !i2 && ("succeeded" !== t2.approval.state || false === t2.dispatched || true === t2.isError);
      });
    }
    detectToolInputStreaming(e2) {
      for (let t2 of e2.parts) (0, o.T)(t2) && "input-streaming" === t2.state && this.emit("tool:inputStreaming", { toolCall: { toolCallId: t2.toolCallId, toolName: (0, o.B)(t2), input: t2.input } });
    }
    async handleToolCall(e2) {
      this.config.state.flush?.(), this.toolAbortController = new AbortController();
      let t2 = this.config.toolRegistry[e2.toolName];
      if (!t2) {
        let t3 = Error(`Unknown tool: ${e2.toolName}`);
        this.emit("tool:error", { toolCall: e2, error: t3 }), await this.addToolResult({ tool: e2.toolName, toolCallId: e2.toolCallId, output: { error: t3.message } }), this.toolAbortController = null;
        return;
      }
      let i2 = t2.execute;
      if (!i2) {
        this.toolAbortController = null;
        return;
      }
      this.emit("tool:start", { toolCall: e2 }), await this.interaction.trace("ai.agent.toolUse", { attributes: { toolCall: e2, interactionId: this.interaction.id } }, async (t3) => {
        try {
          let n2 = this.getMessageForToolCall(e2.toolCallId), o2 = this.config.buildToolContext(), a2 = { messageId: n2?.id ?? "", abortController: this.toolAbortController ?? void 0, span: t3 }, s2 = await i2(e2.input, o2, e2, a2);
          if (this.toolAbortController?.signal.aborted) return;
          t3.setAttributes({ toolCallResult: s2 }), this.emit("tool:complete", { toolCall: e2, result: s2 }), await this.addToolResult({ state: "output-available", tool: e2.toolName, toolCallId: e2.toolCallId, output: s2 });
        } catch (i3) {
          if ("AbortError" === i3.name || i3.message?.includes("Request was cancelled") || i3.message?.includes("aborted")) return void t3.setAttributes({ status: "stopped" });
          t3.recordException(i3), console.log(i3.stack), t3.setAttributes({ toolCallError: i3.message, state: "output-error" }), this.emit("tool:error", { toolCall: e2, error: i3 }), await this.addToolResult({ tool: e2.toolName, toolCallId: e2.toolCallId, state: "output-error", errorText: i3.message });
        } finally {
          this.toolAbortController = null;
        }
      });
    }
    handleFinish(e2) {
      this.pendingFinishMessageId = null;
      let t2 = e2.metadata?.totalUsage, i2 = e2.metadata?.finishReason, n2 = this.connectorTurnIsPaused(e2);
      if ("stop" !== i2 && !n2) return;
      if (n2 && e2.parts.some((e3) => (0, o.T)(e3) && ("input-streaming" === e3.state || "input-available" === e3.state))) {
        this.pendingFinishMessageId = e2.id;
        return;
      }
      this.config.state.flush?.();
      let a2 = this.interaction.id, s2 = e2.parts.find((e3) => "text" === e3.type);
      this.interaction.complete({ finishReason: i2, result: { content: s2?.text ?? "", toolCalls: e2.parts.filter(o.T).map((e3) => ({ toolName: (0, o.B)(e3), state: e3.state, input: e3.input, output: e3.output })) } }), this.emit("finish", { message: e2, messages: this.messages, totalUsage: t2, interactionId: a2 });
    }
  }
  e.s(["f", 0, m], 492558);
}, 287029, (e) => {
  e.q("/_next/static/immutable/media/cat_butt.3rfbr85qipce9.png");
}, 624331, (e) => {
  e.q("/_next/static/immutable/media/clouds.1lrfda1u_aoo2.png");
}, 670196, (e) => {
  e.q("/_next/static/immutable/media/popup_cat.08rcnrv1j-py2.png");
}, 510932, (e) => {
  e.q("/_next/static/immutable/media/remix_popup_cat.2f4ub19pl18as.webp");
}, 429136, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(919575), i = e.i(501317), n = e.i(102302), o = e.i(683989), a = e.i(727961), s = e.i(275316), r = e.i(929362);
  let l = (e2) => {
    let i2 = e2.documentAttrs.format;
    return i2 && (0, t.f)(i2) ? i2 : null;
  }, d = async (e2) => {
    try {
      let t2 = (0, o.n)(), { data: i2 } = await t2.query({ query: a.ia, variables: { id: e2 }, returnPartialData: false, errorPolicy: "all" });
      return i2?.theme ?? null;
    } catch (e3) {
      return console.error("[headTagSettings] Failed to fetch theme:", e3), null;
    }
  };
  e.s(["f", 0, (e2) => {
    let t2 = {}, i2 = e2.documentAttrs.settings;
    if (i2?.cardDimensions === "custom") {
      let e3 = (0, n.x)(i2.customCardSize);
      e3 && (t2.cardDimensions = "custom", t2.customCardSize = e3);
    } else i2?.cardDimensions && Object.hasOwn(r.e, i2.cardDimensions) && (t2.cardDimensions = i2.cardDimensions);
    return i2?.fontSize && (t2.fontSize = i2.fontSize), i2?.verticalAlign && (t2.verticalAlign = i2.verticalAlign), "boolean" == typeof i2?.scaleContentToFit && (t2.scaleContentToFit = i2.scaleContentToFit), i2?.cardMarginSettings && (t2.cardMarginSettings = i2.cardMarginSettings), t2;
  }, "n", 0, (e2) => {
    let t2 = e2.match(/<HEAD[\s\S]*?<\/HEAD>/i);
    return t2 ? (0, i.f)(t2[0]) : null;
  }, "b", 0, d, "T", 0, (e2) => {
    let t2 = l(e2);
    return "graphic" !== t2 || s.h.get("graphicFormat") ? t2 : null;
  }, "o", 0, l]);
}, 778579, (e) => {
  e.q("/_next/static/immutable/media/quick-edits-bg.3cn92h_9hkp3p.png");
}, 435465, 884302, 305078, 215448, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), n = e.i(613616), o = e.i(555145), a = e.i(344233), s = e.i(147349), r = e.i(654656), l = e.i(892194), d = e.i(524473), c = e.i(575084), u = e.i(541075), m = e.i(408122), p = e.i(498817), h = e.i(198311), f = e.i(191788), b = e.i(730943), g = e.i(820555), x = e.i(769889);
  let v = [0, 0, 0.2, 1], j = `cubic-bezier(${v.join(", ")})`, C = `300ms ${j}`, y = `border-color ${C}`, w = `border-color ${C} 80ms`;
  e.s(["v", 0, 80, "C", 0, y, "k", 0, w, "$", 0, C, "s", 0, 300, "K", 0, j, "e", 0, v], 884302);
  let A = ({ isCollapsed: e2, ...i2 }) => {
    let n2 = (0, l.W)("blue.200", "blue.800"), o2 = (0, l.W)("gray.500", "gray.400");
    return (0, t.jsx)(a.f, { size: "sm", variant: "outline", borderRadius: "full", color: o2, borderColor: e2 ? "transparent" : n2, _active: e2 ? { bg: "transparent" } : void 0, _hover: e2 ? { bg: "transparent" } : void 0, ...i2, sx: { ...i2.sx, transition: e2 ? y : w } });
  };
  e.s(["f", 0, A], 305078);
  let S = ({ listening: e2, subscribeToVolume: i2, onClick: n2, isDisabled: o2 }) => e2 ? (0, t.jsx)(x.N, { size: "sm", subscribeToVolume: i2, onClick: n2 }) : (0, t.jsx)(A, { isCollapsed: false, icon: (0, t.jsx)(u.f, { icon: d.i$ }), "aria-label": m.X._({ id: "5rlLx5" }), "data-testid": "buddy-chat-dictation-button", isDisabled: o2, onClick: n2 }), k = ({ onClick: e2 }) => (0, t.jsx)(A, { isCollapsed: false, icon: (0, t.jsx)(u.f, { icon: d.gP }), "aria-label": m.X._({ id: "seSesk" }), "data-testid": "buddy-chat-dictation-discard-button", onClick: e2 });
  var I = e.i(71015);
  let _ = (e2) => {
    let t2 = `${e2}ms`;
    return `background-color ${C} ${t2},padding ${C} ${t2},border-radius ${C} ${t2},box-shadow ${C} ${t2},border-color ${C} ${t2},margin ${C} ${t2}`;
  }, T = _(0), E = _(80), R = { duration: 0.3, ease: v }, O = { ...R, delay: 0.08 }, M = "28px", $ = ({ children: e2 }) => (0, t.jsx)(h.f.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1, transition: O }, exit: { height: 0, opacity: 0, transition: R }, style: { overflow: "hidden", width: "100%" }, children: e2 });
  e.s(["c", 0, 112, "L", 0, ({ kbInset: e2, isCollapsed: x2, onExpand: v2, expandArrow: j2 = false, isHidden: C2 = false, isInert: A2 = false, focusInput: _2, input: z2, inputOnly: P = false, bg: q, leadingAction: N, collapsedCallout: D, collapsedCalloutBg: L, aboveComposer: F, chips: W, secondaryAction: U, dictation: B, dictationDisabled: H, attachments: G, canSubmit: V, isSubmitting: Y = false, isProcessing: X, onSubmit: Q, onStop: K, children: J }) => {
    let Z, ee = (0, l.W)("white", "gray.800"), et = q ?? ee, ei = (0, l.W)("blue.100", "blue.900"), en = (0, l.W)("blue.900", "blue.300"), eo = (0, l.W)("blue.300", "blue.700"), ea = (0, l.W)("blue.200", "blue.800"), es = (0, l.W)("blue.950", "blue.300"), er = (0, l.W)("gray.500", "gray.400"), el = (0, l.W)("blue.700", "blue.300"), { setFooterHeightPx: ed, setBottomInsetPx: ec } = (0, I.W)(), [eu, em] = (0, f.useState)(null), ep = (0, g.Q)() && !P && 0 === e2, eh = 0 === e2 ? "env(safe-area-inset-bottom, 0px)" : "0px";
    Z = ep ? `max(calc(${eh} + var(--chakra-space-3)), var(--chakra-space-8))` : x2 ? `calc(${eh} + var(--chakra-space-3))` : eh, (0, f.useEffect)(() => {
      if (!eu) return;
      let e3 = () => {
        if (ed(eu.offsetHeight), x2) {
          let e4 = eu.getBoundingClientRect();
          ec(Math.max(0, window.innerHeight - e4.top));
        }
      };
      e3();
      let t2 = new ResizeObserver(e3);
      return t2.observe(eu, { box: "border-box" }), window.addEventListener("resize", e3), () => {
        t2.disconnect(), window.removeEventListener("resize", e3), ed(0), x2 && ec(0);
      };
    }, [eu, x2, e2, ed, ec]), (0, I.v)(eu);
    let ef = x2 ? T : E, eb = x2 ? R : O, eg = { borderColor: x2 ? "transparent" : ea, sx: { transition: x2 ? y : w } }, ex = x2 && !!D && !!L;
    return (0, b.createPortal)((0, t.jsx)(r.f, { ref: em, position: "fixed", bottom: `${e2}px`, insetStart: 0, insetEnd: 0, opacity: C2 ? 0 : void 0, inert: A2 || void 0, pointerEvents: C2 ? "none" : void 0, zIndex: 1101, bg: x2 ? "transparent" : et, px: 3 * !!x2, pb: Z, spacing: 0, align: "stretch", transition: ef, children: (0, t.jsx)(i.f, { transition: ef, children: P ? (0, t.jsxs)(t.Fragment, { children: [J, (0, t.jsx)(i.f, { w: "100%", px: 2, py: 2, children: z2 })] }) : (0, t.jsxs)(t.Fragment, { children: [j2 && x2 && !F && !D && (0, t.jsx)(n.f, { justify: "center", pb: 1.5, children: (0, t.jsx)(a.f, { "aria-label": m.X._({ id: "CL_NaF" }), icon: (0, t.jsx)(u.f, { icon: d.GM, fontSize: "12px" }), size: "xs", variant: "unstyled", display: "flex", w: "44px", h: "24px", minW: 0, bg: ee, color: er, border: "2px solid", borderColor: ei, borderRadius: "full", boxShadow: "md", onClick: () => v2() }) }), F && (0, t.jsx)(i.f, { px: 2 * !x2, transition: ef, children: F }), x2 && D && (0, t.jsx)(i.f, { bg: L, mx: 4 * !!L, borderTopRadius: L ? M : void 0, mb: L ? -3 : 0, px: 3, pt: L ? 3 : 2, pb: L ? 5 : 2, boxShadow: L ? "0 -2px 8px rgba(0, 0, 0, 0.08)" : void 0, transition: ef, children: D }), (0, t.jsx)(p.f, { initial: false, children: !x2 && W && (0, t.jsx)($, { children: W }, "chips") }), J, (0, t.jsxs)(i.f, { display: "grid", gridTemplateAreas: x2 ? '"plus ta send"' : G ? '"attachments attachments attachments" "ta ta ta" "plus quick send"' : '"ta ta ta" "plus quick send"', gridTemplateColumns: "auto 1fr auto", alignItems: "center", rowGap: +!x2, columnGap: 2, mx: 2 * !x2, mb: 2 * !x2, px: x2 ? 2 : 3, py: x2 ? 2 : 3, bg: ee, borderRadius: M, border: "2px solid", borderColor: ex ? en : ei, boxShadow: x2 ? "md" : "0 2px 4px rgba(0, 0, 0, 0.08)", cursor: x2 ? "text" : "auto", onClick: x2 ? () => {
      x2 && ((0, b.flushSync)(() => v2()), _2());
    } : void 0, transition: ef, _focusWithin: x2 ? void 0 : { borderColor: eo }, children: [!x2 && G && (0, t.jsx)(h.f.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1, transition: O }, style: { gridArea: "attachments", overflow: "hidden", width: "100%" }, children: G }), (0, t.jsx)(h.f.div, { layout: true, layoutDependency: x2, transition: eb, style: { gridArea: "plus" }, children: B?.listening ? (0, t.jsx)(k, { onClick: B.cancel }) : N }), (0, t.jsx)(i.f, { gridArea: "ta", p: 1.5 * !x2, pb: 2 * !x2, transition: ef, children: z2 }), !x2 && U && (0, t.jsx)(h.f.div, { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1, transition: O }, style: { gridArea: "quick", justifySelf: "start" }, children: U }), (0, t.jsx)(h.f.div, { layout: true, layoutDependency: x2, transition: eb, style: { gridArea: "send" }, children: (0, t.jsxs)(o.f, { spacing: 2, children: [B && (B.available || B.listening) && (0, t.jsx)(S, { listening: B.listening, subscribeToVolume: B.subscribeToVolume, onClick: B.toggle, isDisabled: H }), X && (0, t.jsxs)(i.f, { position: "relative", boxSize: "32px", userSelect: "none", children: [(0, t.jsx)(a.f, { "aria-label": m.X._({ id: "jlxoSQ" }), icon: (0, t.jsx)(u.f, { icon: c.Qy }), size: "sm", variant: "outline", color: er, ...eg, _active: { bg: "transparent" }, _hover: { bg: "transparent" }, onClick: (e3) => {
      e3.stopPropagation(), K();
    }, borderRadius: "full", position: "absolute", inset: 0 }), (0, t.jsx)(s.f, { position: "absolute", inset: 0, boxSize: "32px", thickness: "2px", emptyColor: "transparent", color: es, speed: "0.8s", pointerEvents: "none" })] }), (!X || V && !x2) && (0, t.jsx)(a.f, { "aria-label": m.X._({ id: "U4Ud9_" }), icon: (0, t.jsx)(u.f, { icon: c.wW }), size: "sm", variant: "outline", color: V ? el : er, ...eg, _active: { bg: "transparent" }, _hover: { bg: "transparent" }, isDisabled: !V, isLoading: Y, onClick: Q, borderRadius: "full", pointerEvents: x2 ? "none" : void 0 })] }) })] })] }) }) }), document.body);
  }], 435465);
  var z = e.i(848809);
  e.s(["f", 0, ({ isCollapsed: e2, ...t2 }) => {
    let i2 = (0, z.f)(t2), { stop: n2 } = i2;
    return (0, f.useEffect)(() => {
      e2 && n2("sheet_collapse");
    }, [e2, n2]), i2;
  }], 215448);
}, 282854, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(892194), n = e.i(530521), o = e.i(408122), a = e.i(191788), s = e.i(492391), r = e.i(71015);
  let l = { duration: 0.3, ease: [0, 0, 0.2, 1] }, d = (e2) => 4 >= e2.y.get();
  e.s(["t", 0, ({ children: e2, kbInset: c, isOpen: u, onClose: m, binarySnap: p, disableScrollLocking: h }) => {
    let [f, b] = (0, n.s)("colors", ["white", "gray.800"]), g = (0, i.W)(f, b), x = (0, a.useRef)(null), v = (0, a.useRef)(null), j = (0, a.useRef)(null), [C, y] = (0, a.useState)(null), { setBottomInsetPx: w, footerHeightPx: A, focusInChat: S } = (0, r.W)();
    (0, r.v)(C);
    let k = (0, a.useRef)(u);
    (0, a.useEffect)(() => {
      k.current = u;
    }, [u]);
    let I = (0, a.useCallback)(() => {
      if (!k.current) return;
      let e3 = j.current;
      if (!e3) return;
      let t2 = e3.getBoundingClientRect();
      w(Math.max(0, window.innerHeight - t2.top));
    }, [w]), _ = (0, a.useCallback)((e3) => {
      j.current = e3, y(e3), e3 && I();
    }, [I]), T = (0, a.useRef)(false);
    (0, a.useEffect)(() => {
      if (!u) {
        T.current && w(0), T.current = false;
        return;
      }
      return T.current = true, window.addEventListener("resize", I), () => {
        window.removeEventListener("resize", I);
      };
    }, [u, I, w]), (0, a.useEffect)(() => () => {
      k.current && w(0);
    }, [w]);
    let E = (0, a.useRef)(null), R = (0, a.useCallback)(() => {
      E.current && clearTimeout(E.current), requestAnimationFrame(I), E.current = setTimeout(I, 350);
    }, [I]);
    (0, a.useEffect)(() => () => {
      E.current && (clearTimeout(E.current), E.current = null);
    }, [u]);
    let O = c > 0, M = S || O, $ = (0, a.useMemo)(() => ((e3, t2, i2 = false) => e3 || i2 ? [0, 1] : [0, t2 + 40, 1])(O, A, p), [O, A, p]), z = (0, a.useRef)(false), P = (0, a.useCallback)(() => {
      z.current = true;
    }, []);
    (0, a.useEffect)(() => {
      u || (z.current = false);
    }, [u]), (0, a.useEffect)(() => {
      if (!u || !z.current) return;
      let e3 = x.current, t2 = e3?.currentSnap;
      if (!e3 || void 0 === t2 || 0 === t2 || t2 === e3.snapPoints.length - 1) return;
      let i2 = e3.snapPoints[t2]?.snapValueY;
      void 0 !== i2 && Math.abs(e3.y.get() - i2) > 4 && e3.snapTo(t2);
    }, [A, u]), (0, a.useEffect)(() => {
      if (!u || c <= 0) return;
      let e3 = x.current;
      !e3 || void 0 === e3.currentSnap || d(e3) || e3.snapTo(e3.snapPoints.length - 1);
    }, [u, c]), (0, a.useEffect)(() => {
      if (!u) return;
      let e3 = x.current;
      if (!e3) return;
      let t2 = e3.snapPoints.length - 1;
      d(e3) && e3.currentSnap !== t2 && e3.snapTo(t2);
    }, [O, u]);
    let q = (0, a.useCallback)(() => {
      document.activeElement instanceof HTMLElement && document.activeElement.blur(), m();
    }, [m]);
    return (0, t.jsxs)(s.j, { ref: x, isOpen: u, onClose: q, onSnap: R, snapPoints: $, initialSnap: $.length - 1, avoidKeyboard: false, disableScrollLocking: h && !M, onOpenEnd: P, tweenConfig: l, style: { zIndex: 20 }, children: [(0, t.jsxs)(s.j.Container, { ref: _, role: "dialog", "aria-modal": false, "aria-label": o.X._({ id: "VFnqSd" }), style: { backgroundColor: g, maxHeight: "calc(100% - 100px - env(safe-area-inset-top))", overflow: "hidden", boxShadow: "0 -4px 24px rgba(0, 0, 0, 0.12)" }, children: [(0, t.jsx)("div", { onPointerDown: (e3) => {
      v.current || (v.current = { id: e3.pointerId, x: e3.clientX, y: e3.clientY });
    }, onPointerUp: (e3) => {
      let t2 = v.current;
      !t2 || t2.id !== e3.pointerId || (v.current = null, 8 >= Math.hypot(e3.clientX - t2.x, e3.clientY - t2.y) && q());
    }, children: (0, t.jsx)(s.j.Header, {}) }), (0, t.jsx)(s.j.Content, { disableDrag: true, scrollStyle: { display: "flex", flexDirection: "column" }, children: e2 })] }), (0, t.jsx)(s.j.Backdrop, { style: { backgroundColor: "transparent", pointerEvents: "none" } })] });
  }, "h", 0, () => {
    let [e2, t2] = (0, a.useState)(true), i2 = (0, a.useRef)(null), n2 = (0, a.useCallback)(() => {
      t2(false);
    }, []), o2 = (0, a.useCallback)(() => {
      i2.current?.blur(), t2(true);
    }, []);
    return { isCollapsed: e2, inputRef: i2, handleExpand: n2, handleCollapse: o2 };
  }]);
}, 641664, (e) => {
  e.q("/_next/static/immutable/media/no-navbar.08j8guqxshrei.png");
}, 731694, (e) => {
  e.q("/_next/static/immutable/media/top-navbar.0i40qc9ilkb5j.png");
}, 171468, (e) => {
  "use strict";
  var t = e.i(979021), i = e.i(131254), n = e.i(615505), o = e.i(191788), a = e.i(367792), s = e.i(44850), r = e.i(82050), l = e.i(418755);
  e.i(254884);
  var d = e.i(753801), c = e.i(673921), u = e.i(349324), m = e.i(49202), p = e.i(136484), h = e.i(980655), f = e.i(551880), b = e.i(615393), g = e.i(757222), x = e.i(75524), v = e.i(161268);
  let j = (e2) => {
    e2.classList.add(g.C), e2.classList.contains(g.W) && e2.querySelectorAll(`.${g.S}`).forEach((e3) => {
      e3.classList.add(g.C);
    });
  };
  var C = e.i(930807);
  let y = "number" == typeof a.S.EDITOR_ANIMATION_DEBUG_FACTOR ? a.S.EDITOR_ANIMATION_DEBUG_FACTOR : 1, w = "cubic-bezier(0.22, 1, 0.36, 1)", A = +y, S = 0.15 * y, k = [g.t, g.L, g.W].map((e2) => `.${e2}`).join(", "), I = (e2, t2) => {
    let i2 = (0, f.US)(t2) || "", n2 = (0, x.w)(e2, i2);
    if (n2) {
      let t3 = n2.pos + n2.node.nodeSize - 1;
      console.debug("[useAnimateOnLoad] Animating to presenting cardEndPos:", t3), e2.commands.addAnimationPositions && e2.commands.addAnimationPositions([t3], true);
    }
  };
  e.s(["G", 0, ({ scrollingParentSelector: e2, editor: a2, instanceId: u2, disabledOverride: v2 }) => {
    let C2 = (0, d.a)("editor"), y2 = (0, p.p)("edit"), _ = (0, l.g)((e3) => {
      let t2 = !!a2?.shouldUsePublishedVersion || ((0, f.C9)(e3) === b.f.SLIDE_VIEW ? false === (0, f.vN)(e3) : false === y2), i2 = false == !!(0, f.oC)(e3)?.pos, n2 = (0, f.C9)(e3) === b.f.SLIDE_VIEW || false === (0, f.VA)(e3), o2 = (0, f.YB)(e3), l2 = !(0, s.Z)(a2?.gammaDocId)(e3), d2 = (0, r.Q)(e3)?.archived !== true;
      return t2 && i2 && true !== v2 && n2 && o2 && l2 && d2;
    }), [T, E] = (0, o.useState)(A), R = (0, h.B)(), O = (0, l.g)(f.E4), M = (0, l.g)(f.qR), $ = (0, l.g)(f.XN), z = (0, l.g)((e3) => (0, f.C9)(e3) === b.f.SLIDE_VIEW && !(0, f.E4)(e3)), P = (0, l.Q)(), q = (0, l.g)(f.US) || "", N = !O && !M && !$;
    return (0, o.useEffect)(() => {
      if (!_ || !a2) return;
      let e3 = C2.scrollerForEvents, t2 = (0, i.default)(() => {
        C2.isAtBottom(5) && (a2.view instanceof n.j && a2.commands.addAnimationPositions && a2.commands.addAnimationPositions([a2.view.state.doc.content.size], O), document.querySelectorAll(k).forEach((e4) => {
          e4 instanceof HTMLElement && !e4.classList.contains(g.C) && j(e4);
        }));
      }, 500);
      return e3?.addEventListener("scroll", t2), () => {
        e3?.removeEventListener("scroll", t2);
      };
    }, [a2, C2, _, O]), (0, o.useEffect)(() => {
      z && (console.debug("[useAnimateOnLoad] Setting animation duration to 0s"), E(0));
    }, [z]), (0, o.useEffect)(() => {
      a2?.view instanceof n.j && a2?.commands.enableAnimations && a2.commands.enableAnimations(_);
    }, [a2, _]), (0, o.useEffect)(() => {
      if (!O || !a2) return;
      console.debug("[useAnimateOnLoad] PRESENT_MODE Entering present mode - Resetting animations"), a2.view instanceof n.j && a2.commands.resetAnimationPositions && a2.commands.resetAnimationPositions(true), requestAnimationFrame(() => {
        E(A);
      });
      let e3 = (0, t.default)(({ transaction: e4 }) => {
        e4.docChanged && I(a2, P.getState());
      }, 500, { leading: true, trailing: true, maxWait: 1e3 });
      return a2.on("update", e3), () => {
        a2.off("update", e3);
      };
    }, [a2, P, O]), (0, o.useEffect)(() => {
      q && a2 && setTimeout(() => {
        I(a2, P.getState());
      }, 150);
    }, [a2, P, q]), (0, o.useEffect)(() => {
      if (!R || !a2 || N || !_ || O) return;
      let t2 = document.querySelectorAll(k);
      console.debug("[useAnimateOnLoad] DOC_MODE - Setting up animations:", { isFullyInDocMode: M, rootSelectorEl: document.querySelector(e2), rootSelector: e2, elements: t2, editorId: a2.editorId, instanceId: u2 }), !window.gammaTiming?.editorAnimationsInitialized && a2?.shouldUsePublishedVersion && (0, c.f)("editorAnimationsInitialized");
      let i2 = new IntersectionObserver((e3) => {
        let t3 = [];
        for (let o3 of e3) if (o3.isIntersecting) {
          let e4 = Number(o3.target.getAttribute("data-pos") ?? o3.target.querySelector("[data-node-view-wrapper]")?.getAttribute("data-pos"));
          e4 && j(o3.target);
          let s3 = e4 || (a2.view instanceof n.j ? a2.view.posAtDOM(o3.target, 0) : 0);
          if (s3 && s3 > 0) {
            let n2 = (0, g.X)(a2, s3);
            console.debug("[useAnimateOnLoad] animate isIntersecting", { pos: s3, dataPos: e4, $closestAnimatablePos: n2, dataAttrPos: o3.target.getAttribute("data-pos") }, o3.target), e4 ? t3.push(e4) : n2 && t3.push(n2.pos), i2.unobserve(o3.target);
          }
        }
        (() => {
          if (window.gammaSiteAnimationsInitialized || !a2?.shouldUsePublishedVersion) return;
          window.gammaSiteAnimationsInitialized = true;
          let e4 = "site-animations-bootstrap";
          document.body.classList.contains(e4) ? (document.body.classList.remove(e4), console.debug("%c[useAnimateOnLoad] REMOVING site-animations-bootstrap class $$$$$$$$$$$$$$$$$$$$", "background-color: deeppink; color: white; padding: 5px; font-size: 1.5em;")) : console.debug("%c[useAnimateOnLoad] site-animations-bootstrap class not found $$$$$$$$$$$$$$$$$$$$", "background-color: deeppink; color: white; padding: 5px; font-size: 1.5em;");
        })(), requestAnimationFrame(() => {
          E(A);
        }), setTimeout(() => {
          a2.view instanceof n.j && a2.commands.addAnimationPositions && a2.commands.addAnimationPositions(t3, false);
        });
      }, { root: "body" !== e2 ? document.querySelector(e2) : void 0, rootMargin: "-100px" });
      t2.forEach((e3) => {
        i2.observe(e3);
      });
      let o2 = false, s2 = m.T.on(m.X.CARD_VIRTUALIZED_MOUNT, ({ cardId: e3 }) => {
        requestAnimationFrame(() => {
          if (o2) return;
          let t3 = (0, x.w)(a2, e3);
          if (!t3 || !(a2.view instanceof n.j)) return;
          let s3 = a2.view.nodeDOM(t3.pos);
          s3 instanceof HTMLElement && s3.querySelectorAll(k).forEach((e4) => {
            e4.classList.contains(g.C) || i2.observe(e4);
          });
        });
      });
      return () => {
        o2 = true, s2(), i2.disconnect();
      };
    }, [R, a2, u2, _, O, N, M, q, e2]), { editorAnimationsClass: _ ? "editor-animations-enabled" : "", editorAnimationsCSSVars: { "--animation-yOffset": "20px", "--animation-transition-property": "opacity, transform", "--animation-transition-duration": `${T}s`, "--animation-transition-delay": `${0 === T ? 0 : S}s`, "--animation-easing-function": w } };
  }, "l", 0, ({ disabledOverride: e2 }) => {
    let t2 = (0, l.t)(), i2 = (0, l.g)((t3) => {
      let i3 = (0, f.Fk)(t3), n2 = (0, C.f)(i3?.settings) || false == !!i3?.docId;
      return true !== e2 && n2;
    });
    return (0, o.useEffect)(() => {
      if (!i2) return;
      let e3 = document.querySelectorAll([v.A, v.G].map((e4) => `.${e4}`).join(", ")), n2 = new IntersectionObserver((e4) => {
        for (let i3 of e4) i3.isIntersecting && (console.debug("[useSiteNavAnimations] animate isIntersecting", i3.target), j(i3.target), (0, u.D)(t2)(true), n2.unobserve(i3.target));
      }, { root: document.body, rootMargin: "0px" });
      return e3.forEach((e4) => {
        n2.observe(e4);
      }), () => {
        e3.forEach((e4) => {
          n2.unobserve(e4);
        }), (0, u.D)(t2)(false);
      };
    }, [i2, t2]), { navbarAnimationsClass: i2 ? "editor-navbar-animations-enabled" : "", navbarAnimationsCSSVars: { "--animation-yOffset": "20px", "--animation-transition-property": "opacity, transform", "--animation-transition-duration": `${A}s`, "--animation-transition-delay": `${S}s`, "--animation-easing-function": w } };
  }], 171468);
}, 965107, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), n = e.i(918228), o = e.i(887527), a = e.i(809701), s = e.i(524473), r = e.i(541075), l = e.i(408122), d = e.i(979928), c = e.i(72030);
  let u = ({ onClick: e2, isSelected: s2, icon: l2, label: d2, description: c2, tooltip: u2 }) => {
    let m = (0, t.jsxs)(n.f, { cursor: "pointer", onClick: e2, p: "1.5", px: "2", alignItems: "center", spacing: "0", bg: s2 ? "trueblue.50" : "gray.50", borderWidth: "1px", borderColor: s2 ? "trueblue.500" : "gray.200", color: s2 ? "trueblue.500" : "black", borderRadius: "md", minW: "100px", justifyContent: "center", children: [(0, t.jsx)(i.f, { pb: "0", fontSize: "md", children: (0, t.jsx)(r.f, { icon: l2 }) }), (0, t.jsx)(o.f, { fontSize: "xs", w: "100%", textAlign: "center", noOfLines: 1, children: d2 }), c2 && (0, t.jsx)(o.f, { fontSize: "xs", color: "blackAlpha.600", children: c2 })] });
    return u2 ? (0, t.jsx)(a.f, { label: u2, placement: "top", children: m }) : (0, t.jsx)(t.Fragment, { children: m });
  };
  e.s(["f", 0, ({ styleTemplateKeys: e2, selectedStyleTemplateKey: i2, onSelectNewStyle: n2, onSelectCustomStyle: o2 }) => {
    let { getStyleTemplateLabel: a2 } = (0, c.f)();
    return (0, t.jsxs)(t.Fragment, { children: [e2.map((e3) => {
      let o3 = d.$[e3];
      return (0, t.jsx)(u, { label: a2(e3), icon: o3.icon, isSelected: i2 === e3, description: o3.cardDimensionsDesc(), tooltip: o3.recommendedFor(), onClick: () => n2(e3) }, e3);
    }), (0, t.jsx)(u, { label: l.X._({ id: "8Tg_JR" }), icon: s.ux, isSelected: "custom" === i2, onClick: o2 })] });
  }]);
}, 261612, 445976, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616);
  e.i(314572);
  var n = e.i(133350), o = e.i(636339), a = e.i(955312), s = e.i(835128), r = e.i(755453), l = e.i(8518), d = e.i(154258), c = e.i(676095), u = e.i(383865), m = e.i(520100), p = e.i(388773), h = e.i(191788), f = e.i(82050), b = e.i(418755), g = e.i(335884), x = e.i(672887), v = e.i(572383), j = e.i(52714);
  e.i(601019);
  var C = e.i(539106), y = e.i(414935), w = e.i(598401), A = e.i(529232), S = e.i(364247), k = e.i(385589), I = e.i(639014), _ = e.i(807727), T = e.i(864935), E = e.i(483733), R = e.i(977581);
  let O = r.Node.create({ name: "navbar", content: "navbarLinks navbarButtons", imageKeyPath: "logo", accessoryImageKey: "logo", addAttributes: () => ({ logo: { default: null, ...(0, R.W)("logo") } }), parseHTML: () => [{ tag: 'nav[class="navbar"]' }], renderHTML: ({ HTMLAttributes: e2 }) => ["nav", (0, r.mergeAttributes)(e2, { class: "navbar" }), 0] });
  var M = e.i(196444), $ = e.i(357128), z = e.i(577482), P = e.i(551880), q = e.i(395478), N = e.i(171468), D = e.i(948982), L = e.i(358280);
  e.i(838054);
  var F = e.i(432247), W = e.i(194552), U = e.i(672279), B = e.i(757451), H = e.i(309847), G = e.i(609589), V = e.i(136484), Y = e.i(45652);
  let X = () => (0, V.N)({ base: true, lg: false }) || false;
  var Q = e.i(969641), K = e.i(887527), J = e.i(717834), Z = e.i(826646);
  let ee = ({ getPos: e2, node: n2, maxButtons: o2, variant: a2, label: s2 }) => {
    let r2 = (0, b.g)(P.E6), l2 = !o2 || n2.childCount < o2, d2 = (0, J.f)((t2) => {
      let i2 = e2();
      "number" == typeof i2 && t2.commands.addButtonToGroup(i2);
    }), c2 = (0, h.useMemo)(() => ({ ...(0, Z.f)({ variant: a2 }) }), [a2]);
    if (!l2 || !r2) return null;
    let { buttonStyle: u2 } = (({ variant: e3 }) => ({ buttonStyle: { ..."solid" === e3 ? { backgroundColor: "var(--placeholder-button-bg-color) !important", backgroundImage: "none", borderColor: "var(--placeholder-button-bg-color) !important", _hover: { backgroundColor: "var(--placeholder-button-bg-hover-color) !important", borderColor: "var(--placeholder-button-bg-hover-color)" } } : "outline" === e3 ? { borderColor: "var(--placeholder-button-text-color) !important", backgroundColor: "transparent !important", _hover: { borderColor: "var(--placeholder-button-text-hover-color)" } } : {}, borderRadius: "var(--button-border-radius, var(--box-border-radius))" } }))({ variant: a2 });
    return (0, t.jsx)(i.f, { position: "relative", align: "center", children: (0, t.jsx)(Q.f, { onClick: d2, className: "button", ...c2, ...u2, role: "group", userSelect: "none", contentEditable: false, children: (0, t.jsx)(K.f, { as: "div", wordBreak: "break-all", textAlign: "center", pos: "relative", color: "var(--placeholder-button-text-color)", _groupHover: { color: "var(--placeholder-button-text-hover-color) !important" }, children: s2 }) }) });
  }, et = (e2) => {
    let { decorations: n2 } = e2, o2 = X(), a2 = (0, D.g)(n2);
    return (0, t.jsx)(W.f, { ...e2, children: (0, t.jsxs)(i.f, { w: "100%", "data-selection-ring": "padded", borderRadius: "var(--box-border-radius)", direction: o2 ? "column-reverse" : "row-reverse", fontFamily: "var(--body-font)", sx: (0, B.c)(o2), gap: "0.5em", children: [a2 && (0, t.jsx)(ee, { ...e2, variant: "solid", label: (0, t.jsx)(L.O, { id: "xe7fzh" }) }), !o2 && !a2 && (0, t.jsx)(U.f, { ...e2, direction: "row-reverse", maxButtons: 2 }), (0, t.jsx)(F.f, {})] }) });
  }, ei = r.Node.create({ name: "navbarButtons", content: "button{0, 2}", parseHTML: () => [{ tag: "div[class=navbar-buttons]" }, { tag: "buttons" }], renderHTML: ({ HTMLAttributes: e2 }) => ["div", (0, r.mergeAttributes)(e2, { class: "navbar-buttons" }), 0] });
  var en = e.i(767730);
  let eo = r.Node.create({ name: "navbarLinks", content: "button*", addAttributes: () => ({ horizontalAlign: { default: null, rendered: false } }), parseHTML: () => [{ tag: "div[class=navbar-links]", getAttrs: (e2) => (0, en.M)(e2) }], renderHTML: ({ node: e2, HTMLAttributes: t2 }) => ["div", (0, r.mergeAttributes)(t2, { class: "navbar-links", ...(0, en.f)(e2.attrs) }), 0] });
  var ea = e.i(829814);
  let es = (e2) => {
    let { node: n2, decorations: o2 } = e2, { horizontalAlign: a2 } = n2.attrs, s2 = X(), r2 = (0, ea.I)(o2), l2 = s2 ? "column" : "row", d2 = (0, b.g)(P.vN), c2 = (0, D.g)(o2), u2 = (0, t.jsx)(U.f, { ...e2, direction: l2, tooltip: (0, t.jsx)(L.O, { id: "JecGQl" }), maxButtons: 5 }), m2 = d2 || s2 ? void 0 : { _after: er };
    return (0, t.jsx)(W.f, { ...e2, children: (0, t.jsxs)(i.f, { w: "100%", "data-selection-ring": "padded", borderRadius: "var(--box-border-radius)", direction: l2, justify: (0, T.d)(a2) || "var(--flex-align)", pl: s2 ? void 0 : 4, sx: { ...(0, B.c)(s2), ".button[data-variant=link]": { outlineStyle: r2 ? "solid" : "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)", color: "var(--body-color)", fontWeight: "var(--body-font-weight)", _hover: m2, "&[data-is-current-page=true]": { color: "var(--link-color)", _after: s2 ? {} : er } } }, fontFamily: "var(--body-font)", gap: "0.5em", children: [c2 && (0, t.jsx)(ee, { ...e2, variant: "link", label: (0, t.jsx)(L.O, { id: "JecGQl" }) }), (0, t.jsx)(F.f, {}), !s2 && !c2 && u2] }) });
  }, er = { content: '""', pos: "absolute", w: "100%", left: 0, bottom: "0.125em", height: "0.25em", borderRadius: "inherit", zIndex: "0", backgroundColor: "var(--link-color)", backgroundImage: "var(--accent-gradient)" };
  var el = e.i(428683), ed = e.i(555145), ec = e.i(344233), eu = e.i(382167), em = e.i(864860), ep = e.i(406112), eh = e.i(470645), ef = e.i(408122), eb = e.i(349324), eg = e.i(97660), ex = e.i(786928), ev = e.i(959022), ej = e.i(757222), eC = e.i(967233), ey = e.i(161268), ew = e.i(367369), eA = e.i(536221), eS = e.i(267971);
  let ek = ({ active: e2 }) => (0, t.jsxs)(el.f, { boxSize: "1.5rem", pos: "relative", pointerEvents: "none", children: [(0, t.jsx)(eI, { top: e2 ? "50%" : "calc(50% + .375rem)", transform: e2 ? "rotate(45deg)" : void 0 }), (0, t.jsx)(eI, { top: "50%", opacity: +!e2 }), (0, t.jsx)(eI, { top: e2 ? "50%" : "calc(50% - .375rem)", transform: e2 ? "rotate(-45deg)" : void 0 })] }), eI = (e2) => (0, t.jsx)(el.f, { pos: "absolute", w: "1.25rem", h: "0.125rem", borderRadius: "full", bg: "currentcolor", insetStart: "0.125rem", transitionProperty: "all", transitionDuration: "normal", ...e2 }), e_ = ({ isOpen: e2, ...i2 }) => (0, t.jsx)(ec.f, { variant: "unstyled", size: "xs", icon: (0, t.jsx)(ek, { active: e2 }), contentEditable: false, ...i2 }), eT = (e2) => {
    let t2 = e2.content.content.find((e3) => "navbarLinks" === e3.type.name)?.content?.content?.[0]?.textContent, i2 = e2.content.content.find((e3) => "navbarButtons" === e3.type.name)?.content?.content?.[0]?.textContent;
    return void 0 !== t2 && "" !== t2 || void 0 !== i2 && "" !== i2;
  }, eE = (e2) => {
    let n2, o2, a2, { node: r2, getPos: l2 } = e2, { isOpen: d2, onToggle: c2 } = (0, ep.f)(), u2 = r2.attrs.logo, m2 = (0, b.g)(P.UK), { defaultContentWidth: p2, fontSize: x2 } = (0, b.g)(P.xR), { cardWidthEms: v2, baseFontSize: j2 } = (0, ew.t)({ theme: m2, fontSize: x2, isMobileDevice: false, contentWidth: p2 }), C2 = (0, eC.f)(), y2 = (0, b.g)(P.E6), w2 = (0, b.g)(eb.n), A2 = (0, g.T)(), S2 = X(), k2 = A2 ? S2 && eT(r2) : S2, I2 = u2 && u2.src, _2 = (0, h.useMemo)(() => ((e3) => {
      let t2 = { width: void 0, height: void 0, aspectRatio: void 0 };
      if (!e3) return t2;
      let i2 = e3?.meta?.width, n3 = e3?.meta?.height, o3 = i2 && n3 && i2 / n3 || 1;
      return o3 > 1 ? t2.width = "100%" : t2.width = "auto", t2.height = "100%", t2.aspectRatio = o3, t2;
    })(u2), [u2]), T2 = `${ey.l - 2 * ey.s}px`, E2 = !I2 && !eT(r2) && A2, { homeUrl: R2, handleLogoClick: O2 } = (n2 = (0, Y.Q)(), o2 = (0, b.g)((e3) => {
      let t2 = (0, f.o)(e3);
      if (!t2?.site || !n2) return "";
      let i2 = (0, G.y)(t2);
      return i2 || "";
    }), { homeUrl: (a2 = (0, H.f)({ url: o2 })).linkUrl, handleLogoClick: a2.handleClick }), M2 = (0, eS.C)(l2), $2 = (0, ex.Y)(), z2 = (0, h.useCallback)(() => {
      M2(), $2({ isOpen: true });
    }, [M2, $2]);
    return (0, s.f)((e3) => {
      k2 && (d2 || e3.commands.forceHideBubbleMenu?.(false));
    }, [k2, d2]), (0, t.jsx)(ev.f, { children: (0, t.jsxs)(i.f, { direction: "column", align: "center", justify: "center", pos: "relative", w: "100%", py: `${ey.s}px`, ps: `max(var(--doc-padding-left, 0px), ${ey.s}px)`, pe: `max(var(--doc-padding-right, 0px), ${ey.s}px)`, zIndex: "1", h: ey.D, children: [(0, t.jsx)(el.f, { pos: "absolute", "data-id": "navbar-view-backdrop", className: (0, eh.f)(ey.A, w2 && ej.C), inset: "0", sx: eg.P, style: { borderRadius: "0px" } }), E2 ? null : (0, t.jsxs)(ed.f, { className: (0, eh.f)(ey.G, w2 && ej.C), ...k2 && !d2 ? { [ey.B]: true } : {}, spacing: 4, maxW: `${v2 * C2}em`, w: "100%", fontSize: `${j2}em`, align: "center", sx: { ".header-dropdown": eg.P, "[data-node-view-content-inner=navbar]": { display: "flex", width: "100%", flexDirection: S2 ? "column" : "row", alignItems: "center" }, ".node-navbarLinks": { flexGrow: +!S2, width: S2 ? "100%" : void 0 }, ".node-navbarButtons": { marginTop: S2 ? "0.5em" : void 0, marginLeft: S2 ? void 0 : "0.5em", width: S2 ? "100%" : void 0 }, ".node-buttonGroup": { flexGrow: +!!S2, "--button-group-direction": "row-reverse", '[data-node-view-content-inner="button"]': { whiteSpace: "nowrap !important" }, width: S2 ? "100%" : void 0 } }, children: [I2 || y2 ? (0, t.jsx)(el.f, { as: eu.f, href: R2, onClick: O2, h: T2, w: _2?.aspectRatio ? `calc(${T2} * ${_2.aspectRatio})` : T2, children: (0, t.jsx)(eA.K, { image: u2, imageSx: { backgroundSize: "contain", borderRadius: u2?.src ? "none" : "md", cursor: "pointer", ..._2 }, handleEditableClick: z2, ...e2 }) }) : null, !k2 && (0, t.jsx)(F.f, { style: { flex: 1 } }), k2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(em.f, {}), (0, t.jsx)(e_, { "aria-label": ef.X._({ id: "knMf50" }), color: "var(--body-color)", onClick: c2, isOpen: d2, mr: 4 }), d2 && (0, t.jsx)(el.f, { pos: "absolute", w: "100%", left: "0", top: ey.l, backgroundColor: "var(--card-color)", transform: `translateY(${d2 ? "0" : "-100%"})`, opacity: +!!d2, pointerEvents: d2 ? "auto" : "none", transitionProperty: "transform, opacity", transitionDuration: "normal", className: "header-dropdown", p: 4, children: (0, t.jsx)(F.f, {}) })] })] })] }) });
  };
  var eR = e.i(391303);
  let eO = (0, h.memo)(({ theme: e2 = q.f, scrollingParentSelector: n2, ...s2 }) => {
    let R2 = (0, g.T)(), L2 = (0, b.g)(P.E6), F2 = (0, b.g)(f.n), W2 = (0, h.useMemo)(() => [r.Extension.create({ addCommands: () => ({ selectAllText: C.f }) }), d.Y.extend({ content: "navbar" }), O, eo, ei, S.f, u.f, I.g, l.D, m.O, c.j, E.f, p.Y, $.o, _.g, T.g, z.f, M.J, D.f, I.p, eR.f], []), U2 = (0, h.useMemo)(() => ({ navbar: (0, A.y)({ component: eE, extension: O }), navbarLinks: (0, A.y)({ component: es, extension: eo }), navbarButtons: (0, A.y)({ component: et, extension: ei }), button: (0, A.y)({ component: k.f, extension: S.f }) }), []), B2 = !R2 && L2, H2 = (0, a.f)({ ...s2, extensions: W2, editable: B2, immediatelyRender: true });
    H2.isSiteNavbarEditor = true, (0, j.f)(H2);
    let G2 = (0, v.h)(e2), V2 = (0, x.f)(e2, true), { navbarAnimationsClass: Y2, navbarAnimationsCSSVars: X2 } = (0, N.l)({ disabledOverride: false === R2 });
    return (0, t.jsx)(i.f, { flex: "1", direction: "column", "data-navbar-editor": true, className: Y2, style: X2, sx: { ...G2, ...V2 }, children: (0, t.jsxs)(o.f, { editor: H2, nodeViewComponents: U2, static: R2, children: [(0, t.jsx)(eM, { editable: B2, orgId: F2, editor: H2 }), !R2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(w.f, { editor: H2, menuContext: "navigation", scrollingParentSelector: n2 }), (0, t.jsx)(y.f, { editor: H2 })] })] }) });
  }), eM = ({ editable: e2, orgId: i2, editor: o2 }) => ((0, s.f)((t2) => {
    t2.setEditable(e2), i2 && t2.commands.initializeUploadExtension?.(i2);
  }, [i2, e2]), (0, t.jsx)(n.f, { editor: o2, style: { wordBreak: "break-word", flex: 1, display: "flex", flexDirection: "column" } }));
  eO.displayName = "NavbarEditor", e.s(["f", 0, eO], 261612);
  let e$ = new String(':root{--100vh:100%}html{min-height:var(--100vh);min-height:-webkit-fill-available;height:var(--100vh);height:-webkit-fill-available}body{--100vh:100vh;--editor-width:100vw;position:relative}[data-node-view-content-inner=paragraph]:empty:after{content:"\xA0"}');
  e$.__hash = "3b0f3b1f5b7e38c3", e.s(["f", 0, e$], 445976);
}, 969828, (e) => {
  e.q("/_next/static/immutable/media/11-50.2te_fmfm-en9t.webp");
}, 230333, (e) => {
  e.q("/_next/static/immutable/media/2-10.0ozcdj64rw8nd.webp");
}, 10087, (e) => {
  e.q("/_next/static/immutable/media/5001plus.0j_h8zdla7c2x.webp");
}, 531873, (e) => {
  e.q("/_next/static/immutable/media/501-5000.28dp5l29zla-3.webp");
}, 483002, (e) => {
  e.q("/_next/static/immutable/media/51-500.13t23e39issec.webp");
}, 624042, (e) => {
  e.q("/_next/static/immutable/media/bootcamp.0pucib_o3-hny.webp");
}, 647068, (e) => {
  e.q("/_next/static/immutable/media/course-masterclass.2nksitflr0yos.webp");
}, 617401, (e) => {
  e.q("/_next/static/immutable/media/educator.1_j2vdrufs390.webp");
}, 946616, (e) => {
  e.q("/_next/static/immutable/media/elementary-secondary.25ry1xnr28fxn.webp");
}, 844390, (e) => {
  e.q("/_next/static/immutable/media/for-education.05i6yu5uah3z4.webp");
}, 47365, (e) => {
  e.q("/_next/static/immutable/media/for-personal-use.34_iujz7i7vpf.webp");
}, 985801, (e) => {
  e.q("/_next/static/immutable/media/for-work.2818kj-i9j-4_.webp");
}, 458712, (e) => {
  e.q("/_next/static/immutable/media/graduate.1k89hrg36-r2m.webp");
}, 370418, (e) => {
  e.q("/_next/static/immutable/media/high-school.1i1tw-c_69hmp.webp");
}, 416538, (e) => {
  e.q("/_next/static/immutable/media/just-me.3o4ud-_pmdujl.webp");
}, 824897, (e) => {
  e.q("/_next/static/immutable/media/opt-in.00ncut86qg7wi.webp");
}, 17313, (e) => {
  e.q("/_next/static/immutable/media/student.3th32ird-a052.webp");
}, 104020, (e) => {
  e.q("/_next/static/immutable/media/university-postsecondary.3jncv5ma_odv4.webp");
}, 410101, (e) => {
  e.q("/_next/static/immutable/media/university.3f7qzkip4-ydn.webp");
}, 610362, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), n = e.i(191788), o = e.i(180939);
  e.i(734710);
  var a = e.i(78387), s = e.i(468738);
  e.i(910287);
  var r = e.i(88279), l = e.i(256266), d = e.i(428683), c = e.i(969641), u = e.i(335799), m = e.i(382167);
  e.i(828525);
  var p = e.i(876533), h = e.i(649543), f = e.i(358280), b = e.i(754772), g = e.i(218945);
  let x = ({ fillColorOverride: e2 }) => (0, t.jsx)(d.f, { display: "inline-block", ms: 1, children: (0, t.jsx)(h.f, { w: "61px", fillColorOverride: e2 }) }), v = { border: "var(--chakra-colors-blue-200) !important", bg: "var(--chakra-colors-blue-950)", color: "white" }, j = { border: "var(--chakra-colors-blue-700)", bg: "white", color: "var(--chakra-colors-blue-700)" }, C = ({ docId: e2, abuseReportingEnabled: i2 = true, onClick: n2, gammaUrl: o2 }) => {
    let a2 = (0, g.C)(), s2 = a2 ? j : v;
    return (0, t.jsx)(p.f, { isDark: !a2, children: (0, t.jsxs)(u.f, { isAttached: true, children: [(0, t.jsx)(c.f, { as: m.f, onClick: n2, variant: "plain", target: "_blank", href: o2, textDecoration: "none !important", size: "sm", color: s2.color, bg: s2.bg, borderColor: s2.border, "data-id": "made-with-gamma-btn", boxShadow: "none", ...i2 && { borderInlineEndRadius: "none" }, children: (0, t.jsx)(f.O, { id: "b9utUl", components: { 0: (0, t.jsx)(x, { fillColorOverride: s2.color }) } }) }), i2 && (0, t.jsx)(b.f, { docId: e2, buttonType: "iconRight", buttonProps: { bg: s2.bg, color: s2.color, borderColor: s2.border, boxShadow: "none" } })] }) });
  };
  e.s(["f", 0, ({ docWorkspace: e2, forceShow: d2 = false, abuseReportingEnabled: c2 = true, ...u2 }) => {
    let { docId: m2 } = (0, r.U)(), p2 = (0, s.T)(), h2 = (0, n.useCallback)(() => {
      p2?.track(a.o.MADE_WITH_GAMMA_CLICKED, { doc_id: m2 });
    }, [p2, m2]), f2 = (0, o.r)(e2);
    return false === d2 && false !== f2 ? null : (0, t.jsx)(i.f, { ...(0, l.r)() ? { display: "flex", justifyContent: "center", m: 6, position: "relative" } : { position: "fixed", zIndex: 1, right: [1, 6], bottom: [1, 4] }, ...u2, children: (0, t.jsx)(C, { docId: m2, onClick: h2, abuseReportingEnabled: c2, gammaUrl: "https://gamma.app" }) });
  }], 610362);
}, 349944, (e) => {
  e.q("/_next/static/immutable/media/open-on-desktop.3iab_q_x4aesx.png");
}, 49120, 739256, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799), n = e.i(428683), o = e.i(969641), a = e.i(335799), s = e.i(52307), r = e.i(387451), l = e.i(96953), d = e.i(281107), c = e.i(321872), u = e.i(279920), m = e.i(285256), p = e.i(613616), h = e.i(555145), f = e.i(676828), b = e.i(344233), g = e.i(721455), x = e.i(148318), v = e.i(285042), j = e.i(704273), C = e.i(96095), y = e.i(864860), w = e.i(918228), A = e.i(595995), S = e.i(887527), k = e.i(641295), I = e.i(406112), _ = e.i(620020), T = e.i(524473), E = e.i(541075);
  e.i(828525);
  var R = e.i(876533), O = e.i(896620), M = e.i(358280), $ = e.i(191788), z = e.i(367792), P = e.i(805580), q = e.i(248385);
  e.i(185340);
  var N = e.i(727961), D = e.i(393451), L = e.i(788416), F = e.i(82050), W = e.i(103104), U = e.i(601583), B = e.i(418755), H = e.i(237775), G = e.i(662072), V = e.i(350040), Y = e.i(583170), X = e.i(576826), Q = e.i(716597), K = e.i(897477);
  let J = (e2, t2) => {
    let i2 = (0, X.T)(e2.state.doc) && !(0, X.q)(t2.default);
    e2.chain().command(({ tr: e3 }) => (i2 && e3.setMeta(K.f, { skipGridDeleteNormalization: true }), true)).setContent(t2.default, { emitUpdate: true }).run();
    let { annotationsAbsolute: n2 } = t2;
    n2 ? e2.commands.restoreAnnotations(n2) : e2.commands.clearAnnotations();
  };
  e.s(["f", 0, J], 739256), e.i(615835);
  var Z = e.i(25747);
  e.i(910287);
  var ee = e.i(88279), et = e.i(775493), ei = e.i(704077), en = e.i(112010), eo = e.i(588183), ea = e.i(75495), es = e.i(575329), er = e.i(751827);
  let el = ({ isOpen: e2, onClose: i2, onConfirm: n2 }) => (0, t.jsxs)(et.n, { isOpen: e2, onClose: i2, children: [(0, t.jsx)(er.f, {}), (0, t.jsxs)(eo.f, { children: [(0, t.jsx)(es.f, { children: (0, t.jsx)(M.O, { id: "u6N55K" }) }), (0, t.jsx)(en.f, {}), (0, t.jsx)(ei.f, { children: (0, t.jsx)(S.f, { children: (0, t.jsx)(M.O, { id: "oKizrm", values: { GAMMA_ARTIFACT_PROPER_NOUN: W.rS } }) }) }), (0, t.jsx)(ea.f, { children: (0, t.jsxs)(a.f, { flexWrap: "wrap", gap: "3", justifyContent: "flex-end", spacing: "0", children: [(0, t.jsx)(o.f, { variant: "ghost", onClick: i2, children: (0, t.jsx)(M.O, { id: "dEgA5A" }) }), (0, t.jsx)(o.f, { variant: "solid", onClick: n2, children: (0, t.jsx)(M.O, { id: "Iaru1d" }) })] }) })] })] });
  e.i(905506);
  var ed = e.i(267158), ec = e.i(8098), eu = e.i(176130);
  let em = () => (0, t.jsxs)(w.f, { children: [(0, t.jsx)(C.f, { w: "max(350px, 30%)", h: 10 }), (0, t.jsx)(C.f, { w: "max(320px, 22%)", h: 5 })] }), ep = ({ title: e2, createdBy: i2, createdTime: n2, numSnapshots: o2 }) => {
    let a2 = i2?.displayName ? i2?.displayName : "Unknown", s2 = (0, U.C)(n2, "PPp");
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(f.f, { size: "md", children: (0, t.jsx)(M.O, { id: "yf__Op", values: { numSnapshots: o2, 0: (0, U.U)(n2), 1: (0, U.U)(n2) } }) }), (0, t.jsx)(S.f, { color: "gray.500", fontSize: "sm", fontWeight: "normal", letterSpacing: "normal", children: (0, t.jsx)(M.O, { id: "nikAXw", values: { title: e2, createdByName: a2, createdTimeString: s2 } }) })] });
  }, eh = "snapshot-editor-root", ef = ({ id: e2, doc: i2, file: n2, theme: o2, content: a2 }) => (0, t.jsx)(V.f, { reduxData: { doc: i2 }, initialContent: a2, docId: i2.id, file: n2, theme: o2, scrollingParentSelector: `.${eh}`, isInsideDrawer: true }, e2), eb = ({ content: e2 }) => {
    if (!e2) return null;
    let i2 = (0, ec.s)(e2);
    return (0, t.jsxs)(n.f, { p: 6, h: "100%", overflowY: "auto", bg: "white", children: [(0, t.jsx)(S.f, { as: "h2", fontSize: "md", fontWeight: "bold", mb: 2, children: "Text-only preview (safe mode)" }), (0, t.jsx)(S.f, { fontSize: "md", lineHeight: "1.6", whiteSpace: "pre-wrap", children: i2 || "(empty)" })] });
  }, eg = (e2, t2, i2, n2) => {
    if (!e2) return;
    let o2 = JSON.stringify(e2, null, 2), a2 = `${t2}_${n2}_${(0, U.C)(i2, "yyyy-MM-dd_HH-mm")}.json`, s2 = new Blob([o2 || "(empty)"], { type: "application/json" }), r2 = URL.createObjectURL(s2), l2 = document.createElement("a");
    l2.href = r2, l2.download = a2, document.body.appendChild(l2), l2.click(), document.body.removeChild(l2), URL.revokeObjectURL(r2);
  };
  e.s(["f", 0, ({ isOpen: e2, onClose: f2, file: C2, safeMode: w2 = false }) => {
    let V2, K2 = (0, B.g)(F.I), et2 = (0, _.f)(), { getCollaborativeEditorInstance: ei2 } = (0, ee.U)(), { isGammaOrgUser: en2 } = (0, Z.G)(), [eo2, ea2] = (0, $.useState)(false), [es2, { data: er2 }] = (0, N.$H)();
    (0, ed.f)(() => {
      K2 && e2 && es2({ variables: { id: K2.id } });
    }, [K2, es2, e2], [e2, K2?.id]);
    let ec2 = er2?.doc?.currentSnapshotId, { loading: ex, data: ev, called: ej, fetchMore: eC } = (0, N.zX)({ variables: { docId: K2?.id ?? "", first: 25 }, skip: !K2 || !e2, fetchPolicy: "network-only", nextFetchPolicy: "network-only" }), ey = ex || !K2, [ew, { loading: eA, data: eS }] = (0, N.Nd)({ fetchPolicy: "no-cache", nextFetchPolicy: "no-cache" }), ek = ev?.snapshots.edges.map((e3) => e3.node) || [], { groupedSnapshots: eI, paywalledSnapshotId: e_, paywallCount: eT } = (V2 = [], { groupedSnapshots: (0, D._)(ek), paywalledSnapshotId: V2[0]?.id, paywallCount: V2.length }), eE = ev?.snapshots.pageInfo, eR = !!(!e_ && ej && eE?.hasNextPage && eE?.endCursor), eO = (0, $.useCallback)(() => {
      eE?.hasNextPage && eE?.endCursor && (ea2(true), eC({ variables: { after: eE.endCursor } }).finally(() => {
        ea2(false);
      }));
    }, [eC, eE?.endCursor, eE?.hasNextPage]), eM = ek[0];
    (0, $.useEffect)(() => {
      eM?.id && ew({ variables: { snapshotId: eM.id } });
    }, [K2?.id, ew, eM?.id]);
    let e$ = (0, eu.J)(K2?.title), ez = K2?.createdBy, eP = K2?.createdTime, eq = eS?.snapshot, eN = eq && eq.id === ec2, eD = eq?.createdTime || "", eL = (0, L.f)() && !!eq && !(0, X.q)(eq.content.default) && (0, X.T)(ei2()?.state.doc), eF = (0, $.useCallback)(() => {
      if (!eq) return false;
      let e3 = ei2();
      return !!e3 && (J(e3, eq.content), true);
    }, [eq, ei2]), eW = () => {
      if (!eq || !eF()) return;
      !eH && C2 && eq.fileYdocVersion && eG({ variables: { input: { fileId: C2.id, snapshotId: eq.id } } }).catch(() => {
      }), f2();
      let e3 = eD ? (0, U.C)(eD, "PPp") : "selected snapshot";
      et2({ title: (0, t.jsx)(M.O, { id: "7ovf4C" }), description: (0, t.jsx)(M.O, { id: "Ak80Iz", values: { GAMMA_ARTIFACT_PROPER_NOUN: W.rS, snapshotCreatedTime: e3 } }), status: "success", duration: 5e3, isClosable: true });
    }, eU = !(0, H.C)(C2), eB = (0, Q.S)(), eH = (0, B.g)(F.u), [eG] = (0, N.eE)(), eV = (0, I.f)(), eY = !!(eH && C2 && eq?.fileYdocVersion && !eN && !C2?.archived), eX = (0, $.useCallback)(async () => {
      if (eV.onClose(), C2 && eq?.fileYdocVersion) {
        f2();
        try {
          let { data: e3 } = await eG({ variables: { input: { fileId: C2.id, snapshotId: eq.id } } });
          et2(e3?.restoreThemeFromSnapshot ? { title: (0, t.jsx)(M.O, { id: "yBOmQp" }), status: "success", duration: 5e3, isClosable: true } : { title: (0, t.jsx)(M.O, { id: "UnvtmT" }), status: "info", duration: 5e3, isClosable: true });
        } catch {
          et2({ title: (0, t.jsx)(M.O, { id: "9veJA5" }), status: "error", duration: 5e3, isClosable: true });
        }
      }
    }, [C2, eq, eG, eV, et2, f2]), eQ = (0, $.useCallback)(() => {
      eq && eU && C2 && K2 && eB({ pageId: K2.id, fileId: C2.id, initialContent: eq.content.default, source: "snapshots_drawer_duplicate" });
    }, [eq, K2, C2, eB, eU]), eK = (0, $.useCallback)(() => {
      eq && eg(eq.content.default, e$, eq.createdTime, "snapshot");
    }, [eq, e$]), eJ = (0, $.useCallback)(() => {
      eq?.theme && eg(eq.theme, e$, eq.createdTime, "snapshot_theme");
    }, [eq, e$]), eZ = (0, k.f)(G.p), e0 = en2 || "dev" === z.S.APPLICATION_ENVIRONMENT;
    return (0, t.jsxs)(R.f, { isDark: false, children: [(0, t.jsxs)(s.S, { placement: "bottom", onClose: f2, isOpen: e2, trapFocus: true, isFullHeight: true, blockScrollOnMount: false, children: [(0, t.jsx)(m.f, {}), (0, t.jsxs)(d.f, { borderTopRadius: "xl", h: "calc(var(--100vh) - 24px)", transform: "none !important", children: [(0, t.jsx)(l.f, {}), (0, t.jsxs)(u.f, { borderBottom: "1px solid #000", borderColor: "gray.200", children: [ey && (0, t.jsx)(em, {}), !ey && K2 && ek && (0, t.jsx)(ep, { numSnapshots: ek?.length || 0, createdBy: ez, createdTime: eP, title: e$ })] }), (0, t.jsx)(r.f, { p: 0, h: "100%", children: (0, t.jsxs)(p.f, { direction: "row", h: "100%", children: [(0, t.jsx)(n.f, { p: 2, w: "17rem", overflowY: "auto", bg: "gray.50", children: (0, t.jsxs)(A.i, { variant: "soft-rounded", orientation: "vertical", size: "md", children: [ey && (0, t.jsx)(D.h, {}), !ey && ek && (0, t.jsx)(D.Q, { onClick: (e3) => {
      ew({ variables: { snapshotId: e3 } });
    }, groupedSnapshots: eI, renderBadge: (e3) => eL && e3.id === eq?.id ? (0, t.jsx)(i.f, { variant: "subtle", colorScheme: "gray", fontSize: "0.65em", textTransform: "none", children: (0, t.jsx)(q.O, {}) }) : null, paywalledSnapshotId: e_, paywallCount: eT, showFetchMore: eR, onFetchMoreClick: eO, isFetchingMore: eo2 })] }) }), (0, t.jsx)(p.f, { flex: 1, bg: "gray.50", overflowY: "scroll", justifyContent: "center", alignContent: "center", alignItems: "flex-start", width: "100%", height: "100%", className: eh, css: { "--editor-width": "100%", "--editor-font-size": eZ }, children: (0, t.jsxs)(p.f, { direction: "column", position: "relative", width: "100%", height: "100%", children: [(0, t.jsx)(Y.f, {}), (!eq || eA) && (0, t.jsx)(P.f, {}), eq && !eA && (w2 ? (0, t.jsx)(eb, { content: eq?.content.default }) : K2 ? (0, t.jsx)(ef, { id: eq.id, doc: K2, file: C2, theme: eq.theme ?? C2.theme, content: eq?.content.default }) : null)] }) })] }) }), (0, t.jsx)(c.f, { borderTop: "1px solid #000", borderColor: "gray.200", bg: "var(--drawer-bg)", zIndex: 1, children: (0, t.jsxs)(h.f, { spacing: 4, children: [(0, t.jsx)(o.f, { variant: "ghost", onClick: f2, children: (0, t.jsx)(M.O, { id: "dEgA5A" }) }), (0, t.jsxs)(a.f, { variant: "solid", isAttached: true, children: [(0, t.jsx)(O.f, { isDisabled: !eq || C2?.archived, label: eN ? (0, t.jsx)(M.O, { id: "HJo72u" }) : eL && eH ? (0, t.jsx)(M.O, { id: "VIQxGT", values: { GAMMA_PROPER_NOUN: W.Wk } }) : eL ? (0, t.jsx)(M.O, { id: "x9V-bV", values: { GAMMA_ARTIFACT_PROPER_NOUN: W.rS, GAMMA_PROPER_NOUN: W.Wk } }) : (0, t.jsx)(M.O, { id: "sonTm1" }), placement: "top", children: (0, t.jsx)(o.f, { isDisabled: !eq || eN || C2?.archived, onClick: eW, children: (0, t.jsx)(M.O, { id: "yKu_3Y" }) }) }), (eU || eY || e0) && (0, t.jsxs)(g.k, { children: [(0, t.jsx)(O.f, { isDisabled: !eq || eN, label: eN ? (0, t.jsx)(M.O, { id: "HJo72u" }) : (0, t.jsx)(M.O, { id: "3Siwmw" }), placement: "top", children: (0, t.jsx)(x.f, { as: b.f, isDisabled: (!eq || eN || !C2) && !e0, icon: (0, t.jsx)(E.f, { fixedWidth: true, icon: T.dH }) }) }), (0, t.jsxs)(j.f, { children: [eY && (0, t.jsx)(v.f, { onClick: eW, children: (0, t.jsxs)(n.f, { as: "span", display: "inline-flex", gap: 2, alignItems: "center", children: [(0, t.jsx)(E.f, { fixedWidth: true, icon: T.nD }), (0, t.jsx)(M.O, { id: "bp4iU-" })] }) }), eY && (0, t.jsx)(v.f, { onClick: eV.onOpen, children: (0, t.jsxs)(n.f, { as: "span", display: "inline-flex", gap: 2, alignItems: "center", children: [(0, t.jsx)(E.f, { fixedWidth: true, icon: T.Js }), (0, t.jsx)(M.O, { id: "yIQz5n" })] }) }), eU && (0, t.jsx)(v.f, { onClick: eQ, isDisabled: !eq || eN || !C2, children: (0, t.jsxs)(n.f, { as: "span", display: "flex", flexDirection: "column", gap: 1, alignItems: "flex-start", children: [(0, t.jsxs)(n.f, { as: "span", display: "inline-flex", gap: 2, alignItems: "center", children: [(0, t.jsx)(E.f, { fixedWidth: true, icon: T.vf }), (0, t.jsx)(M.O, { id: "Kx7eca" })] }), eD && (0, t.jsx)(S.f, { fontSize: "sm", color: "gray.500", as: "span", children: (0, U.C)(eD, "PPp") })] }) }), e0 && (0, t.jsx)(v.f, { onClick: eK, color: "orange.500", children: (0, t.jsx)(O.f, { isDisabled: !eq, label: "Download snapshot JSON (Gamma employee)", placement: "top", children: (0, t.jsxs)(n.f, { as: "span", display: "inline-flex", gap: 2, alignItems: "center", children: [(0, t.jsx)(E.f, { fixedWidth: true, icon: T.zP }), (0, t.jsx)(S.f, { children: "Download snapshot content" })] }) }) }), e0 && (0, t.jsx)(v.f, { onClick: eJ, isDisabled: !eq?.theme, color: "orange.500", children: (0, t.jsx)(O.f, { label: eq?.theme ? "Download snapshot theme JSON (Gamma employee)" : "This snapshot has no saved theme", placement: "top", children: (0, t.jsxs)(n.f, { as: "span", display: "inline-flex", gap: 2, alignItems: "center", children: [(0, t.jsx)(E.f, { fixedWidth: true, icon: T.zP }), (0, t.jsx)(S.f, { children: "Download snapshot theme" })] }) }) })] })] })] }), (0, t.jsx)(y.f, { flex: 1 })] }) })] })] }), (0, t.jsx)(el, { isOpen: eV.isOpen, onClose: eV.onClose, onConfirm: eX })] });
  }], 49120);
}, 935767, (e) => {
  "use strict";
  var t = e.i(203828), i = e.i(191788), n = e.i(101904);
  e.i(500711);
  var o = e.i(500190), a = e.i(418755), s = e.i(647031), r = e.i(903986), l = e.i(551880), d = e.i(615393);
  e.i(910287);
  var c = e.i(88279), u = e.i(382136), m = e.i(576897);
  e.s(["f", 0, () => {
    let { editor: e2 } = (0, c.U)(), p = (0, t.useRouter)(), h = (0, a.Q)(), f = (0, u.c)();
    (0, i.useEffect)(function() {
      if (!e2) return;
      f && p.beforePopState(({ as: e3 }) => !e3.startsWith("/docs/"));
      let t2 = o.e.on("changed", (t3) => {
        let { cardId: i2 } = (0, m.h)(t3.url), o2 = h.getState(), a2 = (0, l.C9)(o2);
        if (console.debug("[useHandleCardHash][handleURLChange]", { payload: t3, cardId: i2 }), a2 !== d.f.SLIDE_VIEW && t3.state?.fromPos && "pop" === t3.method) {
          let { fromPos: i3, fromPct: o3 } = t3.state;
          if ((0, n.Q)({ name: "tiptapChain", steps: [{ command: "scrollToPositionInCard", args: [i3, o3 || void 0] }, { command: "setTextSelection", args: [i3] }] })) return;
          e2.chain().scrollToPositionInCard(i3, o3 || void 0).command(({ tr: e3 }) => ((0, r.a)(i3)(e3), true)).run();
        } else {
          let t4 = (0, l.sR)(o2)[0];
          (0, s.I)({ cardId: i2 || t4, editor: e2 });
        }
      });
      return () => {
        f && p.beforePopState(() => true), t2();
      };
    }, [e2, f, p, h]), (0, i.useEffect)(function() {
      if (!e2) return;
      let { cardId: t2 } = (0, m.h)(window.location.href);
      t2 && (0, s.I)({ cardId: t2, editor: e2 });
    }, [e2]);
  }]);
}, 501317, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.h]);
}]);
