;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "cf366bf8-eac4-8e15-7479-3fa27a9e5397");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 723844, (e) => {
  "use strict";
  var t = e.i(757257), r = e.i(692221), n = e.i(197490);
  e.i(852439);
  var s = e.i(14335);
  let i = (e2) => {
    let t2, r2 = /* @__PURE__ */ new Set(), n2 = (e3, n3) => {
      let s3 = "function" == typeof e3 ? e3(t2) : e3;
      if (!Object.is(s3, t2)) {
        let e4 = t2;
        t2 = (null != n3 ? n3 : "object" != typeof s3 || null === s3) ? s3 : Object.assign({}, t2, s3), r2.forEach((r3) => r3(t2, e4));
      }
    }, s2 = () => t2, i2 = { setState: n2, getState: s2, getInitialState: () => a2, subscribe: (e3) => (r2.add(e3), () => r2.delete(e3)) }, a2 = t2 = e2(n2, s2, i2);
    return i2;
  };
  var a = e.i(478656), o = e.i(802818), l = (0, t.t)((e2) => {
    Object.defineProperty(e2, "__esModule", { value: true }), e2.Allow = e2.ALL = e2.COLLECTION = e2.ATOM = e2.SPECIAL = e2.INF = e2._INFINITY = e2.INFINITY = e2.NAN = e2.BOOL = e2.NULL = e2.OBJ = e2.ARR = e2.NUM = e2.STR = void 0, e2.STR = 1, e2.NUM = 2, e2.ARR = 4, e2.OBJ = 8, e2.NULL = 16, e2.BOOL = 32, e2.NAN = 64, e2.INFINITY = 128, e2._INFINITY = 256, e2.INF = e2.INFINITY | e2._INFINITY, e2.SPECIAL = e2.NULL | e2.BOOL | e2.INF | e2.NAN, e2.ATOM = e2.STR | e2.NUM | e2.SPECIAL, e2.COLLECTION = e2.ARR | e2.OBJ, e2.ALL = e2.ATOM | e2.COLLECTION, e2.Allow = { STR: e2.STR, NUM: e2.NUM, ARR: e2.ARR, OBJ: e2.OBJ, NULL: e2.NULL, BOOL: e2.BOOL, NAN: e2.NAN, INFINITY: e2.INFINITY, _INFINITY: e2._INFINITY, INF: e2.INF, SPECIAL: e2.SPECIAL, ATOM: e2.ATOM, COLLECTION: e2.COLLECTION, ALL: e2.ALL }, e2.default = e2.Allow;
  }), u = (0, t.t)((e2, t2, r2) => {
    var n2 = r2 && r2.__createBinding || (Object.create ? function(e3, t3, r3, n3) {
      void 0 === n3 && (n3 = r3);
      var s3 = Object.getOwnPropertyDescriptor(t3, r3);
      (!s3 || ("get" in s3 ? !t3.__esModule : s3.writable || s3.configurable)) && (s3 = { enumerable: true, get: function() {
        return t3[r3];
      } }), Object.defineProperty(e3, n3, s3);
    } : function(e3, t3, r3, n3) {
      void 0 === n3 && (n3 = r3), e3[n3] = t3[r3];
    }), s2 = r2 && r2.__exportStar || function(e3, t3) {
      for (var r3 in e3) "default" === r3 || Object.prototype.hasOwnProperty.call(t3, r3) || n2(t3, e3, r3);
    };
    Object.defineProperty(e2, "__esModule", { value: true }), e2.Allow = e2.MalformedJSON = e2.PartialJSON = e2.parseJSON = e2.parse = void 0;
    let i2 = l();
    Object.defineProperty(e2, "Allow", { enumerable: true, get: function() {
      return i2.Allow;
    } }), s2(l(), e2);
    var a2 = class extends Error {
    };
    e2.PartialJSON = a2;
    var o2 = class extends Error {
    };
    function u2(e3, t3 = i2.Allow.ALL) {
      if ("string" != typeof e3) throw TypeError(`expecting str, got ${typeof e3}`);
      if (!e3.trim()) throw Error(`${e3} is empty`);
      return c2(e3.trim(), t3);
    }
    e2.MalformedJSON = o2, e2.parseJSON = u2;
    let c2 = (e3, t3) => {
      let r3 = e3.length, n3 = 0, s3 = (e4) => {
        throw new a2(`${e4} at position ${n3}`);
      }, l2 = (e4) => {
        throw new o2(`${e4} at position ${n3}`);
      }, u3 = () => (m2(), n3 >= r3 && s3("Unexpected end of input"), '"' === e3[n3]) ? c3() : "{" === e3[n3] ? d2() : "[" === e3[n3] ? p2() : "null" === e3.substring(n3, n3 + 4) || i2.Allow.NULL & t3 && r3 - n3 < 4 && "null".startsWith(e3.substring(n3)) ? (n3 += 4, null) : "true" === e3.substring(n3, n3 + 4) || i2.Allow.BOOL & t3 && r3 - n3 < 4 && "true".startsWith(e3.substring(n3)) ? (n3 += 4, true) : "false" === e3.substring(n3, n3 + 5) || i2.Allow.BOOL & t3 && r3 - n3 < 5 && "false".startsWith(e3.substring(n3)) ? (n3 += 5, false) : "Infinity" === e3.substring(n3, n3 + 8) || i2.Allow.INFINITY & t3 && r3 - n3 < 8 && "Infinity".startsWith(e3.substring(n3)) ? (n3 += 8, 1 / 0) : "-Infinity" === e3.substring(n3, n3 + 9) || i2.Allow._INFINITY & t3 && 1 < r3 - n3 && r3 - n3 < 9 && "-Infinity".startsWith(e3.substring(n3)) ? (n3 += 9, -1 / 0) : "NaN" === e3.substring(n3, n3 + 3) || i2.Allow.NAN & t3 && r3 - n3 < 3 && "NaN".startsWith(e3.substring(n3)) ? (n3 += 3, 0 / 0) : f2(), c3 = () => {
        let a3 = n3, o3 = false;
        for (n3++; n3 < r3 && ('"' !== e3[n3] || o3 && "\\" === e3[n3 - 1]); ) o3 = "\\" === e3[n3] && !o3, n3++;
        if ('"' == e3.charAt(n3)) try {
          return JSON.parse(e3.substring(a3, ++n3 - Number(o3)));
        } catch (e4) {
          l2(String(e4));
        }
        else if (i2.Allow.STR & t3) try {
          return JSON.parse(e3.substring(a3, n3 - Number(o3)) + '"');
        } catch (t4) {
          return JSON.parse(e3.substring(a3, e3.lastIndexOf("\\")) + '"');
        }
        s3("Unterminated string literal");
      }, d2 = () => {
        n3++, m2();
        let a3 = {};
        try {
          for (; "}" !== e3[n3]; ) {
            if (m2(), n3 >= r3 && i2.Allow.OBJ & t3) return a3;
            let s4 = c3();
            m2(), n3++;
            try {
              a3[s4] = u3();
            } catch (e4) {
              if (i2.Allow.OBJ & t3) return a3;
              throw e4;
            }
            m2(), "," === e3[n3] && n3++;
          }
        } catch (e4) {
          if (i2.Allow.OBJ & t3) return a3;
          s3("Expected '}' at end of object");
        }
        return n3++, a3;
      }, p2 = () => {
        n3++;
        let r4 = [];
        try {
          for (; "]" !== e3[n3]; ) r4.push(u3()), m2(), "," === e3[n3] && n3++;
        } catch (e4) {
          if (i2.Allow.ARR & t3) return r4;
          s3("Expected ']' at end of array");
        }
        return n3++, r4;
      }, f2 = () => {
        if (0 === n3) {
          "-" === e3 && l2("Not sure what '-' is");
          try {
            return JSON.parse(e3);
          } catch (r4) {
            if (i2.Allow.NUM & t3) try {
              return JSON.parse(e3.substring(0, e3.lastIndexOf("e")));
            } catch (e4) {
            }
            l2(String(r4));
          }
        }
        let a3 = n3;
        for ("-" === e3[n3] && n3++; e3[n3] && -1 === ",]}".indexOf(e3[n3]); ) n3++;
        n3 != r3 || i2.Allow.NUM & t3 || s3("Unterminated number literal");
        try {
          return JSON.parse(e3.substring(a3, n3));
        } catch (t4) {
          "-" === e3.substring(a3, n3) && s3("Not sure what '-' is");
          try {
            return JSON.parse(e3.substring(a3, e3.lastIndexOf("e")));
          } catch (e4) {
            l2(String(e4));
          }
        }
      }, m2 = () => {
        for (; n3 < r3 && " \n\r	".includes(e3[n3]); ) n3++;
      };
      return u3();
    };
    e2.parse = u2;
  })();
  let c = /* @__PURE__ */ new Set(['"', "\\", "/", "b", "f", "n", "r", "t"]);
  function d(e2) {
    let t2 = "", r2 = false;
    for (let n2 = 0; n2 < e2.length; n2++) {
      let s2 = e2[n2];
      if (!r2) {
        t2 += s2, '"' === s2 && (r2 = true);
        continue;
      }
      if ('"' === s2) {
        t2 += s2, r2 = false;
        continue;
      }
      if ("\\" === s2) {
        let r3 = e2[n2 + 1];
        if (void 0 === r3) {
          t2 += "\\\\";
          continue;
        }
        if ("u" === r3) {
          let r4 = e2.slice(n2 + 2, n2 + 6);
          if (/^[0-9a-fA-F]{4}$/.test(r4)) {
            t2 += `\\u${r4}`, n2 += 5;
            continue;
          }
        }
        if (c.has(r3)) {
          t2 += `\\${r3}`, n2 += 1;
          continue;
        }
        t2 += "\\\\";
        continue;
      }
      t2 += !(function(e3) {
        let t3 = e3.codePointAt(0);
        return void 0 !== t3 && t3 >= 0 && t3 <= 31;
      })(s2) ? s2 : (function(e3) {
        switch (e3) {
          case "\b":
            return "\\b";
          case "\f":
            return "\\f";
          case "\n":
            return "\\n";
          case "\r":
            return "\\r";
          case "	":
            return "\\t";
          default:
            return `\\u${e3.codePointAt(0)?.toString(16).padStart(4, "0") ?? "0000"}`;
        }
      })(s2);
    }
    return t2;
  }
  let p = () => ({ isStreaming: false, isCompacting: false, model: null, thinkingLevel: "off", planMode: true, messages: [], streamingMessage: null, pendingToolCalls: [], toolUpdates: {}, toolResults: {}, errorMessage: null, stopReason: null, tools: [], actions: [], capabilities: [] });
  function f(e2) {
    return { isStreaming: !!e2.isStreaming, isCompacting: !!e2.isCompacting, model: e2.model ?? null, supportModels: e2.supportModels, thinkingLevel: e2.thinkingLevel ?? "off", subagentModels: e2.subagentModels, imageModel: e2.imageModel, deepResearch: e2.deepResearch, planMode: false !== e2.planMode, messages: e2.messages ?? [], streamingMessage: e2.streamingMessage ?? null, pendingToolCalls: e2.pendingToolCalls ?? [], toolUpdates: e2.toolUpdates ?? {}, toolResults: e2.toolResults ?? {}, errorMessage: e2.errorMessage ?? null, stopReason: e2.stopReason ?? null, tools: e2.tools ?? [], actions: e2.actions ?? [], capabilities: e2.capabilities ?? [], ...e2.messageQueue ? { messageQueue: m(e2.messageQueue) } : {}, ...e2.interactionId ? { interactionId: e2.interactionId } : {} };
  }
  function m({ entries: e2 = [], pauseReason: t2, supportsResumeUserStop: r2, deliveredIds: n2, clearedIds: s2 }) {
    return { entries: e2, ...t2 ? { pauseReason: (function(e3, t3) {
      switch (e3) {
        case "stop":
          return "user_stopped";
        case "restart":
          return "session_restarted";
        case "start_refused":
          return t3.some((e4) => "insufficient_credits" === e4.status) ? "out_of_credits" : "run_failed";
        default:
          return e3;
      }
    })(t2, e2) } : {}, ...r2 ? { supportsResumeUserStop: r2 } : {}, ...n2?.length ? { deliveredIds: n2 } : {}, ...s2?.length ? { clearedIds: s2 } : {} };
  }
  let g = (e2 = [], t2 = []) => [...e2, ...t2.filter((t3) => !e2.includes(t3))].slice(-100);
  function h(e2) {
    return [...e2].sort((e3, t2) => t2.lastActivity - e3.lastActivity);
  }
  function y(e2, t2) {
    var r2, s2, i2, a2;
    switch (t2.event) {
      case "agent_state":
        return f(t2.data);
      case "agent_start": {
        let { interactionId: r3, ...n2 } = e2;
        return { ...n2, ...t2.data.interactionId ? { interactionId: t2.data.interactionId } : {}, isStreaming: true, streamingMessage: null, toolUpdates: {}, toolResults: {}, errorMessage: null, stopReason: null };
      }
      case "message_start":
        return { ...e2, streamingMessage: t2.data.message };
      case "message_update":
      case "message_delta":
        return { ...e2, streamingMessage: (function(e3, t3) {
          if ("message_update" === t3.event) return t3.data.message;
          let r3 = e3.streamingMessage;
          if (r3?.role !== "assistant") return r3;
          let n2 = t3.data.assistantMessageEvent;
          if ("text_delta" !== n2.type && "thinking_delta" !== n2.type && "toolcall_delta" !== n2.type) return r3;
          let s3 = [...r3.content], i3 = s3[n2.contentIndex];
          if ("text_delta" === n2.type && i3?.type === "text") s3[n2.contentIndex] = { ...i3, text: i3.text + n2.delta };
          else if ("thinking_delta" === n2.type && i3?.type === "thinking") s3[n2.contentIndex] = { ...i3, thinking: i3.thinking + n2.delta };
          else if ("toolcall_delta" === n2.type && i3?.type === "toolCall") {
            let e4 = i3.partialJson ?? i3.partialArgs;
            if (void 0 === e4) return r3;
            let t4 = e4 + n2.delta, a3 = performance.now(), o3 = i3.parseDueAt ?? 0, l3 = i3.parsedJsonLength ?? 0;
            if (!(t4.length <= 64 || a3 >= o3 || t4.length >= 2 * l3)) return s3[n2.contentIndex] = { ...i3, partialJson: t4 }, { ...r3, content: s3 };
            let c3 = (function(e5) {
              if (!e5 || "" === e5.trim()) return {};
              try {
                try {
                  return JSON.parse(e5);
                } catch (r4) {
                  let t5 = d(e5);
                  if (t5 !== e5) return JSON.parse(t5);
                  throw r4;
                }
              } catch {
                try {
                  return (0, u.parse)(e5) ?? {};
                } catch {
                  try {
                    return (0, u.parse)(d(e5)) ?? {};
                  } catch {
                    return {};
                  }
                }
              }
            })(t4) ?? {}, p3 = performance.now();
            s3[n2.contentIndex] = { ...i3, arguments: c3, parseDueAt: p3 + Math.max(50, (p3 - a3) * 10), parsedJsonLength: t4.length, partialJson: t4 };
          }
          return { ...r3, content: s3 };
        })(e2, t2) };
      case "message_end":
        return { ...e2, messages: (function(e3, t3) {
          if ("user" === t3.role) for (let r3 = e3.length - 1; r3 >= 0; r3--) {
            let n2 = e3[r3];
            if ("user" !== n2.role) break;
            if ("user" === n2.role && "user" === t3.role && n2.content === t3.content) return [...e3.slice(0, r3), ...e3.slice(r3 + 1), t3];
          }
          return [...e3, t3];
        })(e2.messages, t2.data.message), streamingMessage: null };
      case "tool_execution_start":
        return { ...e2, pendingToolCalls: (r2 = e2.pendingToolCalls, s2 = t2.data.toolCallId, r2.includes(s2) ? r2 : [...r2, s2]) };
      case "tool_execution_end": {
        let { [t2.data.toolCallId]: r3, ...s3 } = e2.toolUpdates, i3 = (0, n.c)(t2.data);
        return { ...e2, pendingToolCalls: e2.pendingToolCalls.filter((e3) => e3 !== t2.data.toolCallId), toolUpdates: s3, toolResults: i3 ? { ...e2.toolResults, [t2.data.toolCallId]: i3 } : e2.toolResults };
      }
      case "turn_end": {
        let r3 = t2.data.message, n2 = "assistant" === r3.role && "errorMessage" in r3 && r3.errorMessage ? { errorMessage: r3.errorMessage, stopReason: r3.stopReason } : null;
        return { ...e2, errorMessage: n2 ? n2.errorMessage : e2.errorMessage, stopReason: n2 ? n2.stopReason : e2.stopReason };
      }
      case "agent_end": {
        let { interactionId: t3, ...r3 } = e2;
        return { ...r3, isStreaming: false, streamingMessage: null, pendingToolCalls: [], toolUpdates: {}, toolResults: {} };
      }
      case "agent_settled":
        if (t2.data.state) return f(t2.data.state);
        return { ...e2, isStreaming: false, streamingMessage: null, pendingToolCalls: [], toolUpdates: {}, toolResults: {} };
      case "thinking_level_changed":
        return { ...e2, thinkingLevel: t2.data.level };
      case "tool_execution_update":
        return { ...e2, toolUpdates: { ...e2.toolUpdates, [t2.data.toolCallId]: t2.data.partialResult?.details } };
      case "message_queue_changed":
        let o2, l2, c2, p2, h2;
        return { ...e2, messageQueue: (i2 = e2.messageQueue, a2 = t2.data, o2 = i2 ?? { entries: [] }, l2 = new Map(a2.updated?.map(({ userMessageId: e3, status: t3 }) => [e3, t3])), c2 = /* @__PURE__ */ new Set([...a2.deliveredIds ?? [], ...a2.clearedIds ?? []]), p2 = new Set(o2.entries.map(({ userMessageId: e3 }) => e3)), h2 = (a2.added ?? []).filter(({ userMessageId: e3 }) => !p2.has(e3)), m({ entries: [...o2.entries, ...h2].map((e3) => {
          let t3 = l2.get(e3.userMessageId);
          return t3 ? { ...e3, status: t3 } : e3;
        }).filter(({ userMessageId: e3 }) => !c2.has(e3)), pauseReason: void 0 === a2.pauseReasonChanged ? o2.pauseReason : a2.pauseReasonChanged ?? void 0, supportsResumeUserStop: o2.supportsResumeUserStop, deliveredIds: g(o2.deliveredIds, a2.deliveredIds), clearedIds: g(o2.clearedIds, a2.clearedIds) })) };
      default:
        return e2;
    }
  }
  function b(e2, t2) {
    let r2 = Object.fromEntries(e2.map((e3) => [e3.id, e3]));
    return { ids: e2.map((e3) => e3.id), byId: r2, activeId: t2 && r2[t2] ? t2 : null, ready: true };
  }
  function v(e2, t2) {
    return { ...e2, lastSeq: Math.max(e2.lastSeq, t2), lastSeenAt: Date.now() };
  }
  var x = class extends Error {
    status;
    reason;
    body;
    constructor(e2, t2, r2, n2) {
      super(e2), this.status = t2, this.reason = r2, this.body = n2, this.name = "AgentClientRequestError";
    }
  };
  function w(e2) {
    return "string" == typeof e2 ? e2.trim() || null : Array.isArray(e2) && e2.filter((e3) => "string" == typeof e3).map((e3) => e3.trim()).filter(Boolean).join("; ") || null;
  }
  function _(e2) {
    return e2 >= 500 || 408 === e2 || 429 === e2;
  }
  async function A(e2, t2) {
    let r2, n2 = await e2.text().catch(() => ""), s2 = null, i2 = n2;
    try {
      let e3 = JSON.parse(n2);
      i2 = e3, s2 = w(e3?.message) ?? w(e3?.error), r2 = "string" == typeof e3?.reason && e3.reason ? e3.reason : void 0;
    } catch {
      s2 = null;
    }
    if (s2) return new x(s2, e2.status, r2, i2);
    let a2 = n2.trim().split("\n")[0]?.trim().slice(0, 200) || e2.statusText;
    return new x(a2 ? `${t2}: ${a2} (${e2.status})` : `${t2} (${e2.status})`, e2.status, r2, i2);
  }
  function O(e2, t2) {
    return `${e2.replace(/\/$/, "")}${t2}`;
  }
  function S(e2) {
    return e2.split("/").map(encodeURIComponent).join("/");
  }
  var I = class {
    baseUrl;
    sessionId;
    credentials;
    constructor(e2, t2, r2 = "same-origin") {
      this.baseUrl = e2, this.sessionId = t2, this.credentials = r2;
    }
    async listDir(e2 = "") {
      let t2 = e2 ? `/${S(e2)}` : "", r2 = await fetch(O(this.baseUrl, `/workspace${t2}`), { credentials: this.credentials });
      if (!r2.ok) throw await A(r2, "failed to list workspace");
      return await r2.json();
    }
    async readText(e2) {
      let t2 = await fetch(this.url(e2), { credentials: this.credentials });
      if (!t2.ok) throw await A(t2, "failed to read file");
      return t2.text();
    }
    async writeText(e2, t2) {
      let r2 = await fetch(this.url(e2), { method: "PUT", body: t2, credentials: this.credentials });
      if (!r2.ok) throw await A(r2, "write failed");
    }
    url(e2) {
      return O(this.baseUrl, `/workspace/files/${S(e2)}`);
    }
    blobUrl(e2) {
      return O(this.baseUrl, `/sessions/${this.sessionId}/blobs/${encodeURIComponent(e2)}`);
    }
    async upload(e2) {
      if (e2.length > 50) throw new x("Too many files", 400, "upload_count_exceeded", { reason: "upload_count_exceeded", limit: 50, actual: e2.length });
      let t2 = e2.reduce((e3, t3) => e3 + t3.size, 0);
      if (t2 > 262144e3) throw new x("Upload payload exceeds the byte limit", 413, "upload_size_exceeded", { reason: "upload_size_exceeded", limit: r.s, actual: t2 });
      let n2 = new FormData();
      for (let t3 of e2) n2.append("file", t3);
      let s2 = await fetch(O(this.baseUrl, "/workspace/upload"), { method: "POST", body: n2, credentials: this.credentials });
      if (!s2.ok) throw await A(s2, "upload failed");
      return (await s2.json()).files;
    }
    async rename(e2, t2) {
      let r2 = await fetch(O(this.baseUrl, "/workspace/rename"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: e2, newName: t2 }), credentials: this.credentials });
      if (!r2.ok) throw await A(r2, "rename failed");
      return await r2.json();
    }
    async delete(e2) {
      let t2 = await fetch(this.url(e2), { method: "DELETE", credentials: this.credentials });
      if (!t2.ok) throw await A(t2, "delete failed");
    }
  };
  let R = /* @__PURE__ */ new Set(["agent_start", "agent_end", "agent_settled", "message_end"]);
  var E = class {
    onMessage;
    onError;
    intervalMs;
    pendingMessages = [];
    flushTimer = null;
    epoch = 0;
    lastFlushAt = -1 / 0;
    constructor(e2) {
      this.onMessage = e2.onMessage, this.onError = e2.onError, this.intervalMs = e2.intervalMs ?? 50;
    }
    push(e2) {
      if (this.pendingMessages.push(e2), null !== this.flushTimer) return;
      let t2 = performance.now() - this.lastFlushAt, r2 = Math.min(this.intervalMs, Math.max(0, this.intervalMs - t2));
      this.flushTimer = setTimeout(() => this.flush(), r2);
    }
    discard(e2) {
      this.pendingMessages = this.pendingMessages.filter((t2) => !e2(t2));
    }
    clear() {
      this.epoch += 1, this.clearFlushTimer(), this.pendingMessages = [];
    }
    flush() {
      this.clearFlushTimer();
      let e2 = this.epoch, t2 = this.pendingMessages, n2 = 0;
      for (let s2 of t2) {
        let t3 = (0, r.M)(s2.topic) && R.has(s2.event);
        if (e2 !== this.epoch || t3 && n2 > 0) break;
        n2 += 1;
        try {
          this.onMessage(s2);
        } catch {
          try {
            this.onError?.(s2);
          } catch {
          }
        }
        if (t3) break;
      }
      e2 === this.epoch && (this.pendingMessages = t2.slice(n2), this.lastFlushAt = performance.now(), this.pendingMessages.length > 0 && (this.flushTimer = setTimeout(() => this.flush(), 0)));
    }
    clearFlushTimer() {
      null !== this.flushTimer && (clearTimeout(this.flushTimer), this.flushTimer = null);
    }
  };
  function k(e2, t2) {
    return `${e2.replace(/\/$/, "")}${t2}`;
  }
  async function T(e2) {
    if (503 !== e2.status) return e2.body?.cancel().catch(() => {
    }), null;
    try {
      return (await e2.json())?.reason === "no_holder" ? "no_holder" : null;
    } catch {
      return null;
    }
  }
  function P(e2) {
    return [...new Set(e2)];
  }
  var M = class {
    options;
    eventSource = null;
    topics = [];
    lastEventId = null;
    closed = true;
    reconnectTimer = null;
    watchdogTimer = null;
    reconnectDelayMs = 1e3;
    lastMessageAt = 0;
    snapshotTopics = /* @__PURE__ */ new Set();
    polling = false;
    pollingUnsupported = false;
    pollAbort = null;
    pollDelayMs = 5e3;
    pollNotBefore = 0;
    probeAbort = null;
    probeTimer = null;
    handshakes = 0;
    constructor(e2) {
      this.options = e2;
    }
    start(e2) {
      this.closeEventSource(), this.cancelPoll(), this.cancelProbe(), this.polling = false, this.pollingUnsupported = false, this.pollNotBefore = 0, this.pollDelayMs = 5e3, this.snapshotTopics.clear(), this.lastMessageAt = Date.now(), this.closed = false, this.topics = P(e2), this.open();
    }
    setTopics(e2) {
      let t2 = P(e2);
      if (!(t2.length === this.topics.length && t2.every((e3, t3) => e3 === this.topics[t3]))) {
        if (!this.closed) {
          let e3 = t2.filter((e4) => !this.topics.includes(e4));
          for (let r2 of (this.topics = t2, this.snapshotTopics = new Set([...this.snapshotTopics].filter((e4) => t2.includes(e4))), e3)) "system" !== r2 && this.snapshotTopics.add(r2);
          this.polling ? this.restartPollLoop() : this.open();
          return;
        }
        this.topics = t2;
      }
    }
    close() {
      this.closed = true, this.polling = false, this.cancelPoll(), this.cancelProbe(), this.closeEventSource(), this.options.onStatus?.("closed");
    }
    open(e2 = false) {
      if (this.closeEventSource(), this.closed) return;
      if (null !== this.pollInterval() && Date.now() - this.lastMessageAt >= 3e4) return void this.startPolling();
      if (0 === this.topics.length) return;
      this.options.onStatus?.(e2 || this.lastEventId ? "reconnecting" : "connecting", null);
      let t2 = new EventSource(this.eventUrl("/events").toString(), { withCredentials: this.options.withCredentials });
      this.eventSource = t2;
      let r2 = null, n2 = () => {
        null !== this.watchdogTimer && clearTimeout(this.watchdogTimer);
        let e3 = null === this.pollInterval() ? 3e4 : Math.max(0, this.lastMessageAt + 3e4 - Date.now());
        this.watchdogTimer = setTimeout(() => {
          null !== this.pollInterval() ? this.startPolling() : this.reconnect("watchdog");
        }, e3);
      };
      n2(), t2.onopen = () => {
        this.eventSource !== t2 || this.closed || (r2 ??= Date.now(), this.options.onStatus?.("connected", r2));
      }, t2.onerror = (e3) => {
        this.closed || this.eventSource !== t2 || (this.options.onStatus?.("reconnecting"), t2.readyState === EventSource.CLOSED && this.reconnect("closed"), this.options.onError?.(e3));
      }, t2.onmessage = (e3) => {
        if (this.eventSource !== t2 || this.closed) return;
        this.lastMessageAt = Date.now(), n2(), e3.lastEventId && (this.lastEventId = e3.lastEventId);
        let r3 = "parse";
        try {
          let t3 = JSON.parse(e3.data);
          if ("system" === t3.topic && "server_shutdown" === t3.event && "planned" === t3.data.reason) return void this.close();
          "system" === t3.topic && "connected" === t3.event && (this.reconnectDelayMs = 1e3, this.handshakes++), r3 = "apply", this.options.onMessage(t3, e3), this.satisfySnapshot(t3);
        } catch {
          try {
            this.options.onStreamError?.({ phase: r3 });
          } catch {
          }
        }
      };
    }
    reconnect(e2) {
      if (this.closeEventSource(), this.closed) return;
      if (null !== this.pollInterval() && Date.now() - this.lastMessageAt >= 3e4) return void this.startPolling();
      this.options.onStatus?.("reconnecting");
      let t2 = Math.min(this.reconnectDelayMs * (0.5 + 0.5 * Math.random()), null === this.pollInterval() ? 3e4 : Math.max(0, this.lastMessageAt + 3e4 - Date.now()));
      this.reconnectTimer = setTimeout(() => {
        this.open(true), this.probeAvailability();
      }, t2), this.reconnectDelayMs = Math.min(2 * this.reconnectDelayMs, 3e4);
      try {
        this.options.onReconnect?.(e2);
      } catch {
      }
    }
    probeAvailability() {
      if (this.closed || null === this.eventSource) return;
      this.cancelProbe();
      let e2 = new AbortController(), t2 = this.handshakes;
      this.probeAbort = e2, this.probeTimer = setTimeout(() => e2.abort(), 3e4), fetch(k(this.options.sseBaseUrl, "/info"), { credentials: this.options.withCredentials ? "include" : "same-origin", cache: "no-store", signal: e2.signal }).then(T).catch(() => null).then((r2) => {
        !r2 || e2.signal.aborted || this.closed || this.handshakes !== t2 || this.stopUnavailable(r2);
      });
    }
    cancelProbe() {
      null !== this.probeTimer && clearTimeout(this.probeTimer), this.probeTimer = null, this.probeAbort?.abort(), this.probeAbort = null;
    }
    stopUnavailable(e2) {
      this.close();
      try {
        this.options.onUnavailable?.(e2);
      } catch {
      }
    }
    eventUrl(e2) {
      let t2 = new URL(k(this.options.sseBaseUrl, e2), globalThis.location?.origin ?? "http://localhost");
      for (let e3 of this.topics) t2.searchParams.append("topic", e3);
      for (let e3 of this.snapshotTopics) t2.searchParams.append("snapshotTopic", e3);
      return this.lastEventId && t2.searchParams.set("lastEventId", this.lastEventId), t2.searchParams.set("clientVersion", "0.82.0"), t2;
    }
    satisfySnapshot(e2) {
      ["sessions_replaced", "workspace_rescan_required", "agent_state", "yjs_sync"].includes(e2.event) && this.snapshotTopics.delete(e2.topic);
    }
    pollInterval() {
      try {
        let e2 = this.options.pollingFallback?.();
        if (this.pollingUnsupported || e2?.enabled !== true) return null;
        return "number" == typeof e2.intervalMs && Number.isFinite(e2.intervalMs) ? Math.max(5e3, Math.min(6e4, e2.intervalMs)) : 5e3;
      } catch {
        return null;
      }
    }
    startPolling() {
      let e2 = this.polling;
      if (this.closeEventSource(), this.polling = true, this.pollDelayMs = this.pollInterval() ?? 5e3, this.pollNotBefore = Math.max(this.pollNotBefore, Date.now() + 5e3 * Math.random()), this.restartPollLoop(), !e2) try {
        this.options.onReconnect?.("polling");
      } catch {
      }
    }
    resumeStream() {
      this.polling = false, this.cancelPoll(), this.lastMessageAt = Date.now(), this.open(true);
    }
    restartPollLoop() {
      this.cancelPoll();
      let e2 = new AbortController();
      this.pollAbort = e2, this.pollLoop(e2.signal);
    }
    async pollLoop(e2) {
      for (; !e2.aborted; ) {
        if (await (function(e3, t3) {
          return new Promise((r2) => {
            if (t3.aborted) return r2();
            let n3 = () => {
              clearTimeout(s3), t3.removeEventListener("abort", n3), r2();
            }, s3 = setTimeout(n3, e3);
            t3.addEventListener("abort", n3, { once: true });
          });
        })(Math.min(5e3, Math.max(0, this.pollNotBefore - Date.now())), e2), e2.aborted) return;
        let t2 = this.pollInterval();
        if (null === t2) return void this.resumeStream();
        if (Date.now() < this.pollNotBefore) continue;
        if (0 === this.topics.length) return;
        let n2 = [...this.snapshotTopics], s2 = new AbortController(), i2 = () => s2.abort();
        e2.addEventListener("abort", i2, { once: true }), this.pollNotBefore = Date.now() + t2;
        let a2 = setTimeout(i2, 3e4);
        try {
          let i3 = await fetch(this.eventUrl("/events/poll"), { credentials: this.options.withCredentials ? "include" : "same-origin", cache: "no-store", signal: s2.signal });
          if (e2.aborted) return;
          s2.signal.throwIfAborted();
          let a3 = i3.headers.get("Retry-After")?.trim();
          if (a3) {
            let e3 = /^\d+$/.test(a3) ? Math.min(1e3 * Number(a3), Number.MAX_SAFE_INTEGER) : Date.parse(a3) - Date.now();
            Number.isFinite(e3) && (this.pollNotBefore = Math.max(this.pollNotBefore, Date.now() + e3));
          }
          let o2 = i3.ok ? null : await T(i3);
          if (e2.aborted) return;
          if (o2) return void this.stopUnavailable(o2);
          if (404 === i3.status || 405 === i3.status) {
            this.pollingUnsupported = true, this.resumeStream();
            return;
          }
          if (!i3.ok) throw Error("Event poll failed");
          let l2 = await i3.json();
          if (e2.aborted) return;
          if (s2.signal.throwIfAborted(), !(0, r.bt)(r.d, l2)) throw Error("Invalid event poll response");
          for (let t3 of l2.messages) {
            if (e2.aborted) return;
            if ("system" === t3.topic && "server_shutdown" === t3.event && "planned" === t3.data.reason) return void this.close();
            this.options.onMessage(t3);
          }
          if (e2.aborted) return;
          for (let e3 of (this.lastEventId = l2.cursor, n2)) this.snapshotTopics.delete(e3);
          this.pollDelayMs = t2, this.options.onStatus?.("connected");
        } catch {
          if (e2.aborted) return;
          this.pollDelayMs = Math.min(6e4, Math.max(t2, 2 * this.pollDelayMs)), this.options.onStatus?.("reconnecting"), this.options.onError?.(new Event("error"));
        } finally {
          clearTimeout(a2), e2.removeEventListener("abort", i2), e2.aborted || (this.pollNotBefore = Math.max(this.pollNotBefore, Date.now() + this.pollDelayMs) + this.pollDelayMs * Math.random() * 0.2);
        }
      }
    }
    cancelPoll() {
      this.pollAbort?.abort(), this.pollAbort = null;
    }
    closeEventSource() {
      null !== this.reconnectTimer && clearTimeout(this.reconnectTimer), null !== this.watchdogTimer && clearTimeout(this.watchdogTimer), this.reconnectTimer = null, this.watchdogTimer = null, this.eventSource && (this.eventSource.onopen = null, this.eventSource.onerror = null, this.eventSource.onmessage = null, this.eventSource.close(), this.eventSource = null);
    }
  };
  function N(e2, t2) {
    return `${e2.replace(/\/$/, "")}${t2}`;
  }
  async function C(e2, t2, r2) {
    let n2 = await fetch(e2, t2);
    if (!n2.ok) throw await A(n2, r2);
    return await n2.json();
  }
  function L(e2) {
    return e2.replace(/\/+$/, "");
  }
  var U = class {
    store;
    baseUrl;
    credentials;
    transport;
    sessions = /* @__PURE__ */ new Map();
    started = false;
    streamBatcher;
    constructor(e2) {
      var t2;
      let n2, l2, u2;
      this.baseUrl = e2.baseUrl, this.credentials = e2.withCredentials ? "include" : "same-origin", this.store = (t2 = { sendUiSync: (e3, t3) => this.sendUiSync(e3, t3) }, n2 = /* @__PURE__ */ new Map(), l2 = /* @__PURE__ */ new Set(), (u2 = (e3, i2) => ({ connection: { status: "idle", protocolVersion: null, streamId: null, lastSeq: 0, lastSeenAt: null, openedAt: null, reconnectAttempt: 0, errorMessage: null }, topics: { subscribed: [] }, sessions: { ids: [], byId: {}, activeId: null, ready: false }, agents: {}, uiSessions: {}, workspace: { serverInfo: null, version: 0, lastChange: null, rescanRequired: false }, commands: { inFlight: {} }, setConnection: (t3) => {
        e3((e4) => ({ connection: { ...e4.connection, ...t3 } }));
      }, setSubscribedTopics: (t3) => {
        e3({ topics: { subscribed: t3 } });
      }, setServerInfo: (t3) => {
        e3((e4) => ({ workspace: { ...e4.workspace, serverInfo: t3 } }));
      }, setActiveSession: (t3) => {
        e3((e4) => ({ sessions: { ...e4.sessions, activeId: t3 } }));
      }, setAgentState: (t3, r2, n3 = i2().connection.lastSeq) => {
        e3((e4) => ({ agents: { ...e4.agents, [t3]: { state: f(r2), ready: true, lastSeq: n3 } } }));
      }, setAgentThinkingLevel: (t3, r2) => {
        e3((e4) => {
          let n3 = e4.agents[t3]?.state ?? p();
          return { agents: { ...e4.agents, [t3]: { state: { ...n3, thinkingLevel: r2 }, ready: true, lastSeq: e4.agents[t3]?.lastSeq ?? e4.connection.lastSeq } } };
        });
      }, setAgentDeepResearch: (t3, r2) => {
        e3((e4) => {
          let n3 = e4.agents[t3]?.state ?? p();
          return { agents: { ...e4.agents, [t3]: { state: { ...n3, deepResearch: r2 }, ready: true, lastSeq: e4.agents[t3]?.lastSeq ?? e4.connection.lastSeq } } };
        });
      }, removeAgent: (t3) => {
        e3((e4) => {
          let { [t3]: r2, ...n3 } = e4.agents;
          return { agents: n3 };
        });
      }, setSessions: (t3) => {
        e3((e4) => ({ sessions: b(t3, e4.sessions.activeId) }));
      }, applyStreamMessage: (t3) => {
        if ("system" === t3.topic) return "connected" === t3.event ? e3((e4) => ({ connection: { ...e4.connection.streamId === t3.data.streamId ? v(e4.connection, t3.seq) : { ...e4.connection, lastSeq: t3.seq, lastSeenAt: Date.now() }, status: "connected", protocolVersion: t3.data.protocolVersion, streamId: t3.data.streamId, errorMessage: null }, agents: e4.connection.streamId === t3.data.streamId ? e4.agents : Object.fromEntries(Object.entries(e4.agents).map(([e5, r2]) => [e5, { ...r2, lastSeq: t3.seq }])) })) : e3((e4) => ({ connection: v(e4.connection, t3.seq) })), true;
        if ("sessions" === t3.topic) return e3((e4) => {
          let r2 = (function(e5, t4) {
            switch (t4.event) {
              case "sessions_replaced":
                return h(t4.data.sessions);
              case "session_added":
              case "session_updated":
                return h([...e5.filter((e6) => e6.id !== t4.data.session.id), t4.data.session]);
              case "session_removed":
                return e5.filter((e6) => e6.id !== t4.data.id);
              default:
                return e5;
            }
          })(e4.sessions.ids.map((t4) => e4.sessions.byId[t4]).filter((e5) => !!e5), t3);
          return { connection: v(e4.connection, t3.seq), sessions: b(r2, e4.sessions.activeId) };
        }), true;
        if ("workspace" === t3.topic) return e3((e4) => ({ connection: v(e4.connection, t3.seq), workspace: (function(e5, t4) {
          switch (t4.event) {
            case "workspace_changed":
              return { ...e5, version: t4.data.version, lastChange: { paths: t4.data.paths, reason: t4.data.reason, receivedAt: Date.now() }, rescanRequired: false };
            case "workspace_rescan_required":
              return { ...e5, version: t4.data.version, lastChange: { reason: t4.data.reason, receivedAt: Date.now() }, rescanRequired: true };
            default:
              return e5;
          }
        })(e4.workspace, t3) })), true;
        if ((0, r.M)(t3.topic)) {
          let n3 = (0, r.rt)(t3.topic), s2 = true;
          return e3((e4) => {
            let r2 = e4.agents[n3];
            if ("agent_state" !== t3.event && r2 && t3.seq <= r2.lastSeq) return s2 = false, e4;
            let i3 = r2?.state ?? p();
            return { connection: v(e4.connection, t3.seq), agents: { ...e4.agents, [n3]: { state: y(i3, t3), ready: true, lastSeq: Math.max(r2?.lastSeq ?? 0, t3.seq) } } };
          }), s2;
        }
        return (0, r.H)(t3.topic) && i2().applyYjsMessage(t3), true;
      }, ensureUiSession: (o2) => {
        let u3 = i2().uiSessions[o2];
        if (u3) return u3;
        let c2 = (0, r.x)(), d2 = (0, s.n)(c2), p2 = (e4, r2) => {
          if ("remote" !== r2 && "preview-seed" !== r2 && t2.sendUiSync) {
            l2.add(o2);
            try {
              let r3, s2, i3 = d2.getMap("ui").toJSON();
              r3 = Promise.resolve(t2.sendUiSync(o2, { update: (0, a.M)(e4), snapshot: i3 })).then(() => {
              }, () => {
              }), (s2 = n2.get(o2)) || (s2 = /* @__PURE__ */ new Set(), n2.set(o2, s2)), s2.add(r3), r3.then(() => {
                s2.delete(r3);
              });
            } catch {
            }
          }
        };
        d2.on("update", p2);
        let f2 = { doc: d2, store: c2, ready: false, version: 0, dispose: () => {
          d2.off("update", p2), d2.destroy();
        } };
        return e3((e4) => ({ uiSessions: { ...e4.uiSessions, [o2]: f2 } })), f2;
      }, seedUiSession: (t3, n3) => {
        let s2 = i2().ensureUiSession(t3);
        s2.doc.transact(() => {
          s2.store.ui.panes = n3.panes?.map((e4) => ({ tabs: [...e4.tabs], ...void 0 !== e4.activeTab ? { activeTab: e4.activeTab } : {} })), void 0 !== n3.expandedDirs && (s2.store.ui.expandedDirs = [...n3.expandedDirs]), void 0 !== n3.form && (0, r.dt)(s2.store, n3.form), void 0 !== n3.viewableFiles && (0, r.pt)(s2.store, n3.viewableFiles), void 0 !== n3.sources && (s2.store.ui.sources = Object.fromEntries(Object.entries(n3.sources).map(([e4, t4]) => [e4, { ...t4 }]))), void 0 !== n3.recentlyViewed && (s2.store.ui.recentlyViewed = n3.recentlyViewed.map((e4) => ({ ...e4 }))), void 0 !== n3.mobileStackState && (s2.store.ui.mobileStackState = n3.mobileStackState), void 0 !== n3.cta && (0, r.ut)(s2.store, n3.cta), void 0 !== n3.voiceSummary && (0, r.ft)(s2.store, n3.voiceSummary), void 0 !== n3.declinedConnectorOffers && (s2.store.ui.declinedConnectorOffers = { ...n3.declinedConnectorOffers });
        }, "preview-seed"), e3((e4) => ({ uiSessions: { ...e4.uiSessions, [t3]: { ...s2, ready: true, version: s2.version + 1 } } }));
      }, flushUiSync: async (e4) => {
        let r2 = i2().uiSessions[e4];
        if (!r2 || !t2.sendUiSync || !l2.has(e4)) return;
        let s2 = n2.get(e4);
        s2 && s2.size > 0 && await Promise.allSettled(s2);
        let u3 = (0, a.M)(o.encodeStateAsUpdate(r2.doc)), c2 = r2.doc.getMap("ui").toJSON();
        await t2.sendUiSync(e4, { update: u3, snapshot: c2 }), l2.delete(e4);
      }, applyYjsMessage: (t3) => {
        let n3 = (0, r.it)(t3.topic), s2 = i2().ensureUiSession(n3);
        o.applyUpdate(s2.doc, (0, a.T)(t3.data.update), "remote"), e3((e4) => ({ connection: v(e4.connection, t3.seq), uiSessions: { ...e4.uiSessions, [n3]: { ...s2, ready: true, version: s2.version + 1 } } }));
      }, disposeUiSession: (t3) => {
        let r2 = i2().uiSessions[t3];
        r2 && (r2.dispose(), n2.delete(t3), l2.delete(t3), e3((e4) => {
          let { [t3]: r3, ...n3 } = e4.uiSessions;
          return { uiSessions: n3 };
        }));
      }, beginCommand: (t3, r2) => {
        e3((e4) => ({ commands: { inFlight: { ...e4.commands.inFlight, [t3]: r2 } } }));
      }, endCommand: (t3) => {
        e3((e4) => {
          let { [t3]: r2, ...n3 } = e4.commands.inFlight;
          return { commands: { inFlight: n3 } };
        });
      } })) ? i(u2) : i), this.streamBatcher = new E({ intervalMs: e2.streamBatchIntervalMs, onMessage: (e3) => this.handleStreamMessage(e3), onError: (t3) => e2.onStreamError?.({ phase: "apply", topic: t3.topic, event: t3.event }) }), this.transport = new M({ sseBaseUrl: e2.sseBaseUrl ?? e2.baseUrl, withCredentials: e2.withCredentials, pollingFallback: e2.pollingFallback, onMessage: (e3) => this.streamBatcher.push(e3), onStreamError: e2.onStreamError, onReconnect: e2.onReconnect, onUnavailable: e2.onUnavailable, onStatus: (e3, t3) => {
        this.store.getState().setConnection({ status: e3, ...void 0 !== t3 ? { openedAt: t3 } : {} });
      }, onError: () => {
        this.store.getState().setConnection({ errorMessage: "stream connection failed" });
      } });
    }
    fetchJson(e2, t2, r2) {
      return C(e2, { ...t2, credentials: this.credentials }, r2);
    }
    async start() {
      if (this.started || (this.started = true, this.store.getState().setConnection({ status: "connecting" }), await Promise.all([this.loadServerInfo().catch(() => {
      }), this.loadSessions().catch(() => {
      })]), !this.started)) return;
      let e2 = ["system", "sessions", "workspace"];
      this.store.getState().setSubscribedTopics(e2), this.transport.start(e2);
    }
    stop() {
      this.started = false, this.streamBatcher.clear(), this.transport.close(), this.store.getState().setConnection({ status: "closed" });
    }
    relativePath(e2, t2 = "display") {
      var r2 = this.pathRoot(t2);
      let n2 = r2 ? L(r2) : "";
      if (!n2 || !e2) return e2;
      let s2 = L(e2);
      return s2 === n2 ? "." : s2.startsWith(`${n2}/`) ? s2.slice(n2.length + 1) : e2;
    }
    async createSession(e2 = {}) {
      let t2 = await this.fetchJson(N(this.baseUrl, "/sessions"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e2) }, "failed to create session");
      return this.connectSession(t2.id);
    }
    async getModelCatalog() {
      return this.fetchJson(N(this.baseUrl, "/models"), void 0, "failed to fetch models");
    }
    async importSession(e2) {
      let t2 = await this.fetchJson(N(this.baseUrl, "/sessions/import"), { method: "POST", headers: { "Content-Type": "application/x-ndjson" }, body: e2 }, "failed to import session");
      return this.connectSession(t2.id);
    }
    async connectSession(e2) {
      let [t2] = await Promise.all([this.fetchJson(N(this.baseUrl, `/sessions/${e2}/state`), void 0, `Session ${e2} not found`), this.started ? Promise.resolve() : this.start()]);
      return this.store.getState().setAgentState(e2, t2), this.store.getState().ensureUiSession(e2), this.store.getState().setActiveSession(e2), this.addTopics([(0, r.h)(e2), (0, r._t)(e2)]), this.session(e2);
    }
    session(e2) {
      let t2 = this.sessions.get(e2);
      if (t2) return t2;
      let r2 = new X(this, e2);
      return this.sessions.set(e2, r2), r2;
    }
    async runAction(e2, t2, r2) {
      if (!this.getAgentWireState(e2).actions?.includes(t2)) throw Error(`Action ${t2} is not available`);
      return this.fetchJson(N(this.baseUrl, `/sessions/${encodeURIComponent(e2)}/actions/${encodeURIComponent(t2)}`), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r2) }, `Action ${t2} failed`);
    }
    async deleteSession(e2) {
      await this.fetchJson(N(this.baseUrl, `/sessions/${e2}`), { method: "DELETE" }, "failed to delete session"), this.sessions.get(e2)?.disconnect(), this.sessions.delete(e2), this.store.getState().removeAgent(e2), this.store.getState().disposeUiSession(e2);
    }
    releaseSession(e2) {
      let t2 = /* @__PURE__ */ new Set([(0, r.h)(e2), (0, r._t)(e2)]);
      this.streamBatcher.discard((e3) => t2.has(e3.topic)), this.sessions.delete(e2), this.store.getState().removeAgent(e2);
      let n2 = this.store.getState().topics.subscribed.filter((e3) => !t2.has(e3));
      this.setTopics(n2);
    }
    getAgentWireState(e2) {
      return this.store.getState().agents[e2]?.state ?? p();
    }
    getAgentToolUpdates(e2) {
      return new Map(Object.entries(this.getAgentWireState(e2).toolUpdates));
    }
    async sendMessage(e2, t2) {
      return this.fetchJson(N(this.baseUrl, `/sessions/${e2}/prompt`), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: t2.message, skillIds: t2.skillIds, files: t2.files, clientContext: t2.clientContext, userAttachments: t2.userAttachments, ...void 0 === t2.clientId ? {} : { clientId: t2.clientId }, ...t2.exclusiveTurn ? { exclusiveTurn: true } : {}, ...void 0 === t2.resumeUserStop ? {} : { resumeUserStop: t2.resumeUserStop } }) }, "failed to send message");
    }
    async abort(e2, t2 = {}) {
      await this.fetchJson(N(this.baseUrl, `/sessions/${e2}/abort`), false === t2.pauseMessageQueue ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pauseMessageQueue: false }) } : { method: "POST" }, "failed to abort session");
    }
    async flushUiSync(e2) {
      await this.store.getState().flushUiSync(e2);
    }
    async setThinkingLevel(e2, t2) {
      let r2 = this.getAgentWireState(e2).thinkingLevel;
      this.store.getState().setAgentThinkingLevel(e2, t2);
      try {
        await this.fetchJson(N(this.baseUrl, `/sessions/${e2}/thinking-level`), { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ level: t2 }) }, "failed to set thinking level");
      } catch (t3) {
        throw this.store.getState().setAgentThinkingLevel(e2, r2), t3;
      }
    }
    async setDeepResearch(e2, t2) {
      let r2 = this.getAgentWireState(e2).deepResearch ?? false;
      this.store.getState().setAgentDeepResearch(e2, t2);
      try {
        await this.fetchJson(N(this.baseUrl, `/sessions/${e2}/deep-research`), { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ enabled: t2 }) }, "failed to set deep research");
      } catch (t3) {
        throw this.store.getState().setAgentDeepResearch(e2, r2), t3;
      }
    }
    files(e2) {
      return new I(this.baseUrl, e2, this.credentials);
    }
    setTopics(e2) {
      let t2 = [...new Set(e2)];
      this.store.getState().setSubscribedTopics(t2), this.started && this.transport.setTopics(t2);
    }
    addTopics(e2) {
      this.setTopics([...this.store.getState().topics.subscribed, ...e2]);
    }
    async loadServerInfo() {
      let e2 = (function(e3) {
        if (!e3 || "object" != typeof e3) return null;
        let t2 = "string" == typeof e3.workspaceDir ? e3.workspaceDir : null, r2 = "string" == typeof e3.repoRoot ? e3.repoRoot : null, n2 = "string" == typeof e3.sessionDir ? e3.sessionDir : null;
        return t2 && n2 ? { workspaceDir: t2, repoRoot: r2, sessionDir: n2 } : null;
      })(await this.fetchJson(N(this.baseUrl, "/info"), void 0, "failed to fetch server info"));
      if (!e2) throw Error("invalid server info payload");
      this.store.getState().setServerInfo(e2);
    }
    async loadSessions() {
      let e2 = await this.fetchJson(N(this.baseUrl, "/sessions"), void 0, "failed to fetch sessions");
      this.store.getState().setSessions(e2);
    }
    pathRoot(e2) {
      let t2 = this.store.getState().workspace.serverInfo;
      if (!t2) return null;
      switch (e2) {
        case "display":
          return t2.repoRoot ?? t2.workspaceDir;
        case "workspace":
          return t2.workspaceDir;
        case "repo":
          return t2.repoRoot;
        case "sessions":
          return t2.sessionDir;
      }
    }
    async sendUiSync(e2, t2) {
      await this.fetchJson(N(this.baseUrl, `/sessions/${e2}/ui/sync`), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ update: t2.update, snapshot: t2.snapshot }) }, "failed to sync UI state");
    }
    handleStreamMessage(e2) {
      if (((0, r.M)(e2.topic) || (0, r.H)(e2.topic)) && !this.store.getState().topics.subscribed.includes(e2.topic) || !this.store.getState().applyStreamMessage(e2) || !(0, r.M)(e2.topic)) return;
      let t2 = (0, r.rt)(e2.topic);
      if ("message_queue_changed" === e2.event) return void this.sessions.get(t2)?.emitMessageQueueChange(e2.data);
      let n2 = (function(e3, t3) {
        switch (e3.event) {
          case "agent_state":
          case "agent_settled":
          case "thinking_level_changed":
          case "message_queue_changed":
            return null;
          case "agent_start":
            return { type: "agent_start" };
          case "agent_end":
            return { type: "agent_end", messages: e3.data.messages };
          case "turn_start":
            return { type: "turn_start" };
          case "turn_end":
            return { type: "turn_end", message: e3.data.message, toolResults: e3.data.toolResults };
          case "message_start":
            return { type: "message_start", message: e3.data.message };
          case "message_update":
          case "message_delta":
            if (t3?.role !== "assistant") return null;
            return { type: "message_update", message: t3, assistantMessageEvent: { ...e3.data.assistantMessageEvent, partial: t3 } };
          case "message_end":
            return { type: "message_end", message: e3.data.message };
          case "tool_execution_start":
            return { type: "tool_execution_start", toolCallId: e3.data.toolCallId, toolName: e3.data.toolName, args: e3.data.args };
          case "tool_execution_update":
            return { type: "tool_execution_update", toolCallId: e3.data.toolCallId, toolName: e3.data.toolName, args: e3.data.args, partialResult: e3.data.partialResult };
          case "tool_execution_end":
            return { type: "tool_execution_end", toolCallId: e3.data.toolCallId, toolName: e3.data.toolName, result: e3.data.result, isError: e3.data.isError };
        }
      })(e2, this.store.getState().agents[t2]?.state.streamingMessage);
      n2 && this.sessions.get(t2)?.emit(n2);
    }
  }, X = class {
    sessionId;
    id;
    files;
    client;
    listeners = /* @__PURE__ */ new Set();
    messageQueueListeners = /* @__PURE__ */ new Set();
    abortController = new AbortController();
    constructor(e2, t2) {
      this.client = e2, this.sessionId = t2, this.id = t2, this.files = e2.files(t2);
    }
    actions(e2) {
      if (this.client.getAgentWireState(this.sessionId).actions?.includes(e2)) return { run: (t2) => this.client.runAction(this.sessionId, e2, t2) };
    }
    hasCapability(e2) {
      return this.client.getAgentWireState(this.sessionId).capabilities?.includes(e2) ?? false;
    }
    get state() {
      var e2, t2;
      let r2;
      return e2 = this.client.getAgentWireState(this.sessionId), t2 = (e3) => this.setThinkingLevel(e3), r2 = e2.tools.map((e3) => ({ name: e3.name, label: e3.label, description: e3.description ?? "", parameters: e3.parameters ?? { type: "object", properties: {} }, execute: async () => ({ content: [], details: {} }) })), { systemPrompt: "", get model() {
        return e2.model;
      }, set model(e3) {
      }, get thinkingLevel() {
        return e2.thinkingLevel;
      }, set thinkingLevel(e3) {
        t2(e3);
      }, get tools() {
        return r2;
      }, set tools(e3) {
      }, get messages() {
        return e2.messages;
      }, set messages(e3) {
      }, isStreaming: e2.isStreaming, streamingMessage: e2.streamingMessage ?? void 0, pendingToolCalls: new Set(e2.pendingToolCalls), errorMessage: e2.errorMessage ?? void 0 };
    }
    streamFn = void 0;
    getApiKey = void 0;
    subscribe(e2) {
      return this.listeners.add(e2), () => this.listeners.delete(e2);
    }
    subscribeState(e2) {
      return this.client.store.subscribe((t2, r2) => {
        let n2 = t2.agents[this.sessionId], s2 = r2.agents[this.sessionId];
        (n2?.state !== s2?.state || n2?.ready !== s2?.ready) && e2();
      });
    }
    subscribeMessageQueueChanges(e2) {
      return this.messageQueueListeners.add(e2), () => this.messageQueueListeners.delete(e2);
    }
    async sendMessage(e2) {
      return this.client.sendMessage(this.sessionId, e2);
    }
    async prompt(e2) {
      let t2 = "string" == typeof e2 ? e2 : JSON.stringify(e2);
      await this.sendMessage({ message: t2 });
    }
    async promptWithFiles(e2, t2) {
      await this.sendMessage({ message: e2, files: t2 });
    }
    async upload(e2) {
      return this.files.upload(e2);
    }
    async abort(e2) {
      await this.client.abort(this.sessionId, e2);
    }
    async flushUiSync() {
      await this.client.flushUiSync(this.sessionId);
    }
    async setThinkingLevel(e2) {
      await this.client.setThinkingLevel(this.sessionId, e2);
    }
    async setDeepResearch(e2) {
      await this.client.setDeepResearch(this.sessionId, e2);
    }
    getToolUpdates() {
      return this.client.getAgentToolUpdates(this.sessionId);
    }
    steer(e2) {
    }
    reset() {
    }
    disconnect() {
      this.listeners.clear(), this.messageQueueListeners.clear(), this.abortController.abort(), this.client.releaseSession(this.sessionId);
    }
    emitMessageQueueChange(e2) {
      for (let t2 of this.messageQueueListeners) t2(e2);
    }
    emit(e2) {
      for (let t2 of this.listeners) t2(e2, this.abortController.signal);
    }
    ui = { setActiveTab: (e2) => {
      let t2 = this.client.store.getState().ensureUiSession(this.sessionId);
      t2.doc.transact(() => {
        let n2 = (t2.store.ui.panes ?? []).flatMap((e3) => e3.tabs.map((t3) => ({ pane: e3, tab: t3 }))), s2 = n2.find(({ tab: t3 }) => t3.ref === e2) ?? n2.find(({ tab: t3 }) => (0, r.g)(t3.ref) === (0, r.g)(e2));
        s2 && (s2.pane.activeTab = (0, r.gt)(s2.tab), (0, r.X)(t2.store, s2.tab.ref));
      }, "local");
    }, setMobileStackState: (e2) => {
      let t2 = this.client.store.getState().ensureUiSession(this.sessionId);
      t2.doc.transact(() => {
        (0, r.lt)(t2.store, e2);
      }, "local");
    }, replaceRef: (e2, t2) => {
      let n2 = this.client.store.getState().ensureUiSession(this.sessionId);
      n2.doc.transact(() => {
        (0, r.et)(n2.store.ui.panes ?? [], e2, t2);
      }, "local");
    }, openTab: (e2, t2 = {}) => {
      let n2 = (0, r.J)(e2);
      if (!n2) return;
      let s2 = this.client.store.getState().ensureUiSession(this.sessionId);
      s2.doc.transact(() => {
        let i2 = s2.store.ui.panes ?? [], a2 = Math.max(0, Math.min(Number.isFinite(t2.pane) ? Math.floor(t2.pane ?? 0) : 0, Math.min(i2.length, 2))), o2 = s2.store.ui.form, l2 = o2 && "open" === o2.status && "tab" === o2.surface ? `form:${o2.id}` : null, u2 = l2 && (0, r.g)(e2) !== l2 ? i2.findIndex((e3) => e3.tabs.some((e4) => (0, r.g)(e4.ref) === l2)) : -1;
        if (u2 === a2) {
          let e3 = u2 + 1 < i2.length ? u2 + 1 : -1, t3 = u2 > 0 ? 0 : -1;
          a2 = -1 !== e3 ? e3 : -1 !== t3 ? t3 : i2.length;
        }
        let c2 = (0, r.S)(s2.store, a2), d2 = "file" === n2.scheme ? n2.path.split("/").pop() ?? n2.path : e2, p2 = (0, r.K)(c2, { ref: e2, label: t2.label ?? d2 });
        (0, r.X)(s2.store, p2.ref);
      }, "local");
    }, closeTab: (e2) => {
      let t2 = this.client.store.getState().ensureUiSession(this.sessionId);
      t2.doc.transact(() => {
        let n2 = t2.store.ui.panes ?? [];
        for (let t3 = n2.length - 1; t3 >= 0; t3--) (0, r.y)(n2, t3, e2);
      }, "local");
    } };
  };
  e.s(["s", 0, x, "F", 0, "client_id_mismatch", "M", 0, I, "n", 0, function(e2) {
    return new U(e2);
  }, "W", 0, p, "V", 0, function(e2) {
    return e2 instanceof x ? _(e2.status) : !(e2 instanceof Error && "AbortError" === e2.name);
  }, "b", 0, _, "x", 0, function(e2) {
    if (!("ok" in e2)) return e2.userMessageId;
  }, "k", 0, y], 723844);
}, 757257, (e) => {
  "use strict";
  e.s(["t", 0, (e2, t) => () => (t || (e2((t = { exports: {} }).exports, t, t.exports), e2 = null), t.exports)]);
}, 197490, 14335, 692221, (e) => {
  "use strict";
  let t, r;
  function n() {
    return (n = Object.assign || function(e10) {
      for (var t10 = 1; t10 < arguments.length; t10++) {
        var r10 = arguments[t10];
        for (var n10 in r10) Object.prototype.hasOwnProperty.call(r10, n10) && (e10[n10] = r10[n10]);
      }
      return e10;
    }).apply(this, arguments);
  }
  function s(e10, t10) {
    return (s = Object.setPrototypeOf || function(e11, t11) {
      return e11.__proto__ = t11, e11;
    })(e10, t10);
  }
  var i, a = (function() {
    function e10(e11) {
      this.trigger = e11, this.observing = /* @__PURE__ */ new Map();
    }
    var t10 = e10.prototype;
    return t10.registerConnection = function(e11) {
      var t11 = this.observing.get(e11.observable);
      t11 || (t11 = { byKey: /* @__PURE__ */ new Set(), iterate: false }, this.observing.set(e11.observable, t11)), "iterate" === e11.type ? t11.iterate = true : t11.byKey.add(e11.key);
    }, t10.removeObservers = function() {
      var e11 = this;
      this.observing.forEach(function(t11, r10) {
        t11.iterate && r10[A].connections.iterate.delete(e11), t11.byKey.forEach(function(t12) {
          r10[A].connections.byKey.get(t12).delete(e11);
        });
      }), this.observing.clear();
    }, e10;
  })(), o = [], l = (function(e10) {
    function t10(t11, r10, n10) {
      var s10;
      if ((s10 = e10.call(this, function() {
        return s10._trigger();
      }) || this).func = t11, s10.options = r10, s10.effect = n10, s10.isInitial = true, s10.reaction = function() {
        o.push((function(e11) {
          if (void 0 === e11) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
          return e11;
        })(s10));
        try {
          s10.func();
        } finally {
          o.pop();
        }
        s10.effect && (!s10.isInitial || s10.options.fireImmediately) && s10.effect(), s10.isInitial = false;
      }, !n10 && !s10.options.fireImmediately) throw Error("if no effect function passed, should always fireImmediately");
      return s10.reaction(), s10;
    }
    return t10.prototype = Object.create(e10.prototype), t10.prototype.constructor = t10, s(t10, e10), t10.prototype._trigger = function() {
      if (o.includes(this)) throw Error("already running reaction");
      this.removeObservers(), this.reaction();
    }, t10;
  })(a);
  function u() {
    return !!o.length;
  }
  function c() {
    return o.length ? o[o.length - 1] : void 0;
  }
  var d = 0;
  function p() {
    return d > 0;
  }
  function f(e10) {
    d++;
    try {
      return e10();
    } finally {
      var t10;
      0 == --d && (t10 = [].concat(y), y = [], b(t10));
    }
  }
  var m = false;
  function g() {
    return m;
  }
  function h(e10) {
    m = true;
    try {
      e10();
    } finally {
      m = false;
    }
  }
  var y = [];
  function b(e10) {
    var t10 = /* @__PURE__ */ new Set();
    e10.forEach(function(e11) {
      var r10;
      ("add" === e11.type || "delete" === e11.type) && e11.observable[A].connections.iterate.forEach(function(e12) {
        t10.add(e12);
      }), null == (r10 = e11.observable[A].connections.byKey.get(e11.key)) || r10.forEach(function(e12) {
        t10.add(e12);
      });
    }), t10.forEach(function(e11) {
      e11.trigger();
    });
  }
  function v(e10) {
    p() ? y.push(e10) : b([e10]);
  }
  function x(e10, t10) {
    if ("iterate" === e10.type) e10.observable[A].connections.iterate.add(t10);
    else {
      var r10 = e10.observable[A].connections.byKey.get(e10.key);
      r10 || (r10 = /* @__PURE__ */ new Set(), e10.observable[A].connections.byKey.set(e10.key, r10)), r10.add(t10);
    }
  }
  function w(e10, t10) {
    if (!g()) {
      var r10 = c();
      r10 && (x(e10, r10), r10.registerConnection(e10)), t10 && (x(e10, t10), t10.registerConnection(e10));
    }
  }
  var _ = /* @__PURE__ */ Symbol("$skipreactive"), A = /* @__PURE__ */ Symbol("$reactive"), O = /* @__PURE__ */ Symbol("$reactiveproxy");
  function S(e10, t10) {
    return !!(e10 && e10[O] && e10[O].implicitObserver === t10);
  }
  function I(e10) {
    return e10[_] = true, e10;
  }
  function R(e10) {
    return !!(e10 && !S(e10) && e10[A]);
  }
  function E(e10, t10, r10) {
    if (void 0 === r10 && (r10 = false), e10[_] || S(e10, t10)) return e10;
    var n10 = (function(e11, t11) {
      if (void 0 === t11 && (t11 = false), S(e11)) return e11;
      if (R(e11)) return e11[A].proxy;
      if (e11[A] || e11[O]) throw Error("unexpected");
      var r11 = { connections: { iterate: /* @__PURE__ */ new Set(), byKey: /* @__PURE__ */ new Map() }, proxy: {}, raw: e11, proxiesWithImplicitObserver: /* @__PURE__ */ new Map(), shallow: t11 };
      Object.defineProperty(e11, A, { enumerable: false, writable: true, configurable: true, value: r11 });
      var n11 = new Proxy(e11, k);
      return r11.proxy = n11, n11;
    })(e10, r10);
    if (!t10) return n10;
    var s10 = n10[A].proxiesWithImplicitObserver.get(t10);
    if (!s10) {
      var i2 = { implicitObserver: t10 };
      Object.setPrototypeOf(i2, k), s10 = new Proxy(n10[A].raw, i2), n10[A].proxiesWithImplicitObserver.set(t10, s10);
    }
    return s10;
  }
  var k = { has: function(e10, t10) {
    var r10 = Reflect.has(e10, t10);
    return "symbol" == typeof t10 || w({ observable: e10, key: t10, type: "has" }, this.implicitObserver), r10;
  }, get: function(e10, t10, r10) {
    if (t10 === O) return { implicitObserver: this.implicitObserver };
    var n10 = Reflect.get(e10, t10, r10);
    if ("symbol" == typeof t10) return "Symbol($reactiveproxy)" === t10.toString() && console.error("warning, Symbol($reactiveproxy) passed, but does not match $reactiveproxy. Multiple Reactive libraries loaded?"), n10;
    if ("length" === t10 && Array.isArray(e10) ? w({ observable: e10, type: "iterate" }, this.implicitObserver) : w({ observable: e10, key: t10, type: "get" }, this.implicitObserver), R(n10)) return E(n10, this.implicitObserver);
    if (e10[A].shallow) return n10;
    if ("object" == typeof n10 && null !== n10 && !S(n10, this.implicitObserver) && !Object.isFrozen(n10)) {
      var s10 = Reflect.getOwnPropertyDescriptor(e10, t10);
      if ((!s10 || false !== s10.writable || false !== s10.configurable) && (u() || this.implicitObserver)) return E(n10, this.implicitObserver);
    }
    return n10;
  }, ownKeys: function(e10) {
    return w({ observable: e10, type: "iterate" }, this.implicitObserver), Reflect.ownKeys(e10);
  }, set: function(e10, t10, r10, n10) {
    return f(function() {
      if ("symbol" == typeof t10) return Reflect.set(e10, t10, r10, n10);
      var s10 = Object.hasOwnProperty.call(e10, t10), i2 = Reflect.get(e10, t10, n10), a2 = Reflect.set(e10, t10, r10, n10);
      if (s10) {
        if (r10 !== i2) if ("length" === t10 && Array.isArray(e10)) if (i2 < r10) ;
        else for (var o2 = r10 + 1; o2 <= i2; o2++) v({ observable: e10, key: "" + (o2 - 1), oldValue: void 0, type: "delete" });
        else v({ observable: e10, key: t10, value: r10, oldValue: i2, type: "update" });
      } else v({ observable: e10, key: t10, value: r10, type: "add" });
      return a2;
    });
  }, deleteProperty: function(e10, t10) {
    return f(function() {
      if ("symbol" == typeof t10) return Reflect.deleteProperty(e10, t10);
      var r10 = Object.hasOwnProperty.call(e10, t10), n10 = Reflect.get(e10, t10), s10 = Reflect.deleteProperty(e10, t10);
      return r10 && v({ observable: e10, key: t10, oldValue: n10, type: "delete" }), s10;
    });
  }, preventExtensions: function(e10) {
    throw Error("Dynamic observable objects cannot be frozen");
  } }, T = (function() {
    function e10() {
      this._observable = E({ _key: 1 });
    }
    var t10 = e10.prototype;
    return t10.reportObserved = function(e11) {
      return E(this._observable, e11)._key;
    }, t10.reportChanged = function() {
      this._observable._key++;
    }, e10;
  })();
  e.s(["$reactive", 0, A, "$reactiveproxy", 0, O, "$skipreactive", 0, _, "Atom", 0, T, "Observer", 0, a, "Reaction", 0, l, "autorun", 0, function(e10, t10) {
    return new l(e10, n({ name: "unnamed", fireImmediately: true }, t10));
  }, "autorunAsync", 0, function(e10, t10, r10) {
    var s10 = n({ name: "unnamed", fireImmediately: true }, r10), i2 = new l(function() {
      e10(t10);
    }, s10);
    return t10 = E(t10, i2), s10.fireImmediately && i2.trigger(), i2;
  }, "createAtom", 0, function(e10, t10, r10) {
    return new T();
  }, "hasRunningReaction", 0, u, "isActionRunning", 0, p, "isReactive", 0, S, "isTrackingDisabled", 0, g, "markRaw", 0, I, "reaction", 0, function(e10, t10, r10) {
    return new l(e10, n({ name: "unnamed", fireImmediately: true }, r10), t10);
  }, "reactive", 0, E, "runInAction", 0, f, "runningReaction", 0, c, "untracked", 0, h, "untrackedCB", 0, function(e10) {
    return function() {
      return h(e10);
    };
  }], 684559);
  var P = e.i(684559), M = e.i(802818);
  function N(e10, r10, n10) {
    if (t) return t.apply(null, arguments);
    throw Error("observable implementation not provided. Call enableReactiveBindings, enableVueBindings or enableMobxBindings.");
  }
  let C = /* @__PURE__ */ new WeakSet(), L = /* @__PURE__ */ new WeakSet(), U = /* @__PURE__ */ new WeakSet(), X = /* @__PURE__ */ new WeakSet();
  function $(e10) {
    let t10;
    if (X.has(e10)) return e10;
    X.add(e10);
    let r10 = (e11) => {
      t10.reportChanged();
    };
    function n10(r11) {
      let n11 = e10[r11];
      e10[r11] = function() {
        t10.reportObserved(this._implicitObserver);
        let e11 = Reflect.apply(n11, this, arguments);
        return e11;
      };
    }
    return t10 = N("text", () => {
      e10.observe(r10);
    }, () => {
      e10.unobserve(r10);
    }), n10("toString"), n10("toJSON"), e10;
  }
  let F = /* @__PURE__ */ new WeakSet();
  function j(e10) {
    let t10;
    if (F.has(e10)) return e10;
    F.add(e10);
    let r10 = (e11) => {
      (e11.changes.added.size || e11.changes.deleted.size || e11.changes.keys.size || e11.changes.delta.length) && t10.reportChanged();
    };
    function n10(r11) {
      let n11 = e10[r11];
      e10[r11] = function() {
        t10.reportObserved(this._implicitObserver);
        let e11 = Reflect.apply(n11, this, arguments);
        return e11;
      };
    }
    t10 = N("xml", () => {
      e10.observe(r10);
    }, () => {
      e10.unobserve(r10);
    }), n10("toString"), n10("toDOM"), n10("toArray"), n10("getAttribute");
    var s10 = "firstChild";
    let i2 = e10, a2 = Object.getOwnPropertyDescriptor(i2, s10);
    if (a2 || (a2 = Object.getOwnPropertyDescriptor(i2 = Object.getPrototypeOf(i2), s10)), a2 || (a2 = Object.getOwnPropertyDescriptor(i2 = Object.getPrototypeOf(i2), s10)), !a2) throw Error("property not found");
    let o2 = a2.get;
    return a2.get = function() {
      t10.reportObserved(this._implicitObserver);
      let e11 = Reflect.apply(o2, this, arguments);
      return e11;
    }, Object.defineProperty(e10, s10, a2), e10;
  }
  function D(e10) {
    if (e10 instanceof M.XmlText || e10 instanceof M.Text) return $(e10);
    if (e10 instanceof M.Array) return (function(e11) {
      let t10;
      if (C.has(e11)) return e11;
      C.add(e11);
      let r10 = /* @__PURE__ */ new Map();
      function n10() {
        if (!t10) {
          let r11 = (e12) => {
            (e12.changes.added.size || e12.changes.deleted.size || e12.changes.keys.size || e12.changes.delta.length) && t10.reportChanged();
          };
          t10 = N("map", () => {
            e11.observe(r11);
          }, () => {
            e11.unobserve(r11);
          });
        }
        t10.reportObserved(e11._implicitObserver);
      }
      let s10 = e11.get;
      function i2(t11) {
        let r11 = e11[t11];
        e11[t11] = function() {
          n10();
          let e12 = Reflect.apply(r11, this, arguments);
          return e12;
        };
      }
      e11.get = function(t11) {
        if ("number" != typeof t11) throw Error("unexpected");
        let n11 = r10.get(t11);
        if (!n11) {
          let s11 = (e12) => {
            n11.reportChanged();
          };
          n11 = N(t11 + "", () => {
            e11.observe(s11);
          }, () => {
            e11.unobserve(s11);
          }), r10.set(t11, n11);
        }
        n11.reportObserved(e11._implicitObserver);
        let i3 = Reflect.apply(s10, this, arguments);
        return i3;
      }, i2("forEach"), i2("toJSON"), i2("toArray"), i2("slice"), i2("map");
      var a2 = "length";
      let o2 = e11, l2 = Object.getOwnPropertyDescriptor(o2, a2);
      if (l2 || (l2 = Object.getOwnPropertyDescriptor(o2 = Object.getPrototypeOf(o2), a2)), l2 || (l2 = Object.getOwnPropertyDescriptor(o2 = Object.getPrototypeOf(o2), a2)), !l2) throw Error("property not found");
      Object.defineProperty(e11, "lengthUntracked", l2);
      var u2 = "length";
      let c2 = e11, d2 = Object.getOwnPropertyDescriptor(c2, u2);
      if (d2 || (d2 = Object.getOwnPropertyDescriptor(c2 = Object.getPrototypeOf(c2), u2)), d2 || (d2 = Object.getOwnPropertyDescriptor(c2 = Object.getPrototypeOf(c2), u2)), !d2) throw Error("property not found");
      let p2 = d2.get;
      d2.get = function() {
        this._disableTracking || n10();
        let e12 = Reflect.apply(p2, this, arguments);
        return e12;
      }, Object.defineProperty(e11, u2, d2);
      let f2 = e11.push;
      e11.push = function(e12) {
        this._disableTracking = true;
        let t11 = f2.call(this, e12);
        return this._disableTracking = false, t11;
      };
      let m2 = e11.slice;
      return e11.slice = function(e12, t11) {
        this._disableTracking = true;
        let r11 = m2.call(this, e12, t11);
        return this._disableTracking = false, r11;
      }, e11;
    })(e10);
    if (e10 instanceof M.Map) {
      let t10 = function(t11) {
        let n11 = e10[t11];
        e10[t11] = function() {
          if (!r10) {
            let t13 = (e11) => {
              (e11.changes.added.size || e11.changes.deleted.size || e11.changes.keys.size || e11.changes.delta.length) && r10.reportChanged();
            };
            r10 = N("map", () => {
              e10.observe(t13);
            }, () => {
              e10.unobserve(t13);
            });
          }
          r10.reportObserved(e10._implicitObserver);
          let t12 = Reflect.apply(n11, this, arguments);
          return t12;
        };
      };
      let r10;
      if (U.has(e10)) return e10;
      U.add(e10);
      let n10 = /* @__PURE__ */ new Map(), s10 = e10.get;
      return e10.get = function(t11) {
        if ("string" != typeof t11) throw Error("unexpected");
        let r11 = n10.get(t11);
        if (!r11) {
          let s11 = (e11) => {
            e11.keysChanged.has(t11) && (e11.changes.added.size || e11.changes.deleted.size || e11.changes.keys.size || e11.changes.delta.length) && r11.reportChanged();
          };
          r11 = N(t11, () => {
            e10.observe(s11);
          }, () => {
            e10.unobserve(s11);
          }), n10.set(t11, r11);
        }
        r11.reportObserved(e10._implicitObserver);
        let i2 = Reflect.apply(s10, this, arguments);
        return i2;
      }, t10("values"), t10("entries"), t10("keys"), t10("forEach"), t10("toJSON"), e10;
    }
    if (e10 instanceof M.Doc || Object.prototype.hasOwnProperty.call(e10, "autoLoad")) return (function(e11) {
      let t10, n10, s10;
      if (L.has(e11)) return e11;
      function i2() {
        if (!t10) {
          let r10 = Array.from(e11.share.keys()), n11 = (n12) => {
            let s11 = Array.from(e11.share.keys());
            JSON.stringify(r10) !== JSON.stringify(s11) && (r10 = s11, t10.reportChanged());
          };
          t10 = N("map", () => {
            e11.on("beforeObserverCalls", n11);
          }, () => {
            e11.off("beforeObserverCalls", n11);
          });
        }
        t10.reportObserved(e11._implicitObserver);
      }
      L.add(e11);
      let a2 = e11.get;
      return e11.get = function(e12) {
        if ("string" != typeof e12) throw Error("unexpected");
        let t11 = Reflect.apply(a2, this, arguments);
        return D(t11), t11;
      }, s10 = e11.toJSON, e11.toJSON = function() {
        let a3, o2 = arguments;
        return i2(), n10 && n10.removeObservers(), n10 = (function(e12, t11) {
          if (r) return r(e12, t11);
          e12();
        })(() => a3 = Reflect.apply(s10, e11, o2), () => t10.reportChanged()), a3;
      }, Object.defineProperty(e11, "keys", { get: () => (i2(), Object.keys(e11.share)) }), e11;
    })(e10);
    else if (e10 instanceof M.XmlFragment) return j(e10);
    else if (e10 instanceof M.XmlElement) return j(e10);
    return e10;
  }
  function B(e10) {
    e10.share.forEach((e11) => {
      e11.constructor !== M.AbstractType && D(e11);
    });
  }
  function H(e10, t10) {
    for (let n10 = e10.length - 1; n10 >= t10; n10--) {
      let t11 = e10[n10];
      if (!t11.deleted) {
        var r10;
        if (t11 instanceof M.GC) continue;
        null == (r10 = t11.content) || r10.getContent().forEach((e11) => {
          e11 instanceof M.AbstractType && D(e11);
        });
      }
    }
  }
  let z = /* @__PURE__ */ new WeakSet();
  class G {
    constructor(e10) {
      this.value = void 0, this.value = e10;
    }
  }
  function J(e10) {
    if ("string" == typeof e10 && e10.trim().length) {
      let t10 = Number(e10);
      if (Number.isInteger(t10)) return t10;
    }
    return e10;
  }
  function W(e10, t10 = new M.Array()) {
    if (t10[A]) throw Error("unexpected");
    let r10 = (function(e11) {
      let t11 = function() {
        var t12;
        let r12 = null == (t12 = this[O]) ? void 0 : t12.implicitObserver;
        e11._implicitObserver = r12;
        let n12 = e11.slice.bind(e11).apply(e11, arguments);
        return n12.map((e12) => {
          let t13 = K(e12, r12);
          return r12 && "object" == typeof t13 ? E(t13, r12) : t13;
        });
      }, r11 = function(e12) {
        return e12.map((e13) => {
          let t12 = Q(e13), r12 = ee(t12) || t12;
          if (r12 instanceof G && (r12 = r12.value), r12 instanceof M.AbstractType && r12.parent) throw Error("Not supported: reassigning object that already occurs in the tree.");
          return r12;
        });
      }, n11 = function() {
        return [].findIndex.apply(t11.apply(this), arguments);
      }, s10 = { slice: t11, unshift: (...t12) => (e11.unshift(r11(t12)), e11.lengthUntracked), push: (...t12) => (e11.push(r11(t12)), e11.lengthUntracked), insert: e11.insert.bind(e11), toJSON: e11.toJSON.bind(e11), forEach: function() {
        return [].forEach.apply(t11.apply(this), arguments);
      }, every: function() {
        return [].every.apply(t11.apply(this), arguments);
      }, filter: function() {
        return [].filter.apply(t11.apply(this), arguments);
      }, find: function() {
        return [].find.apply(t11.apply(this), arguments);
      }, findIndex: n11, some: function() {
        return [].some.apply(t11.apply(this), arguments);
      }, includes: function() {
        return [].includes.apply(t11.apply(this), arguments);
      }, map: function() {
        return [].map.apply(t11.apply(this), arguments);
      }, indexOf: function() {
        let e12 = arguments[0];
        return n11.call(this, (t12) => (function(e13, t13) {
          if (e13 === t13) return true;
          if ("object" == typeof e13 && "object" == typeof t13) {
            let r12 = ee(e13), n12 = ee(t13);
            return !!r12 && !!n12 && r12 === n12;
          }
          return false;
        })(t12, e12));
      }, splice: function() {
        let n12 = arguments[0] < 0 ? e11.length - Math.abs(arguments[0]) : arguments[0], s11 = arguments[1], i3 = Array.from(Array.from(arguments).slice(2)), a2 = t11.apply(this, [n12, Number.isInteger(s11) ? n12 + s11 : void 0]);
        return e11.doc ? e11.doc.transact(() => {
          e11.delete(n12, s11), e11.insert(n12, r11(i3));
        }) : (e11.delete(n12, s11), e11.insert(n12, r11(i3))), a2;
      } }, i2 = [];
      for (let e12 in s10) i2[e12] = s10[e12];
      return i2;
    })(t10), n10 = new Proxy(r10, { set: (e11, t11, r11) => {
      if ("number" != typeof J(t11)) throw Error();
      throw Error("array assignment is not implemented / supported");
    }, get: (e11, r11, n11) => {
      let s10 = J(r11);
      if (s10 === Z) return t10;
      if ("number" == typeof s10) {
        let e12;
        if (n11 && n11[O]) {
          var i2;
          t10._implicitObserver = e12 = null == (i2 = n11[O]) ? void 0 : i2.implicitObserver;
        }
        let r12 = t10.get(s10);
        return K(r12, e12);
      }
      return s10 === Symbol.toStringTag ? "Array" : s10 === Symbol.iterator ? Reflect.get(t10.slice(), s10) : "length" === s10 ? t10.length : Reflect.get(e11, s10, n11);
    }, deleteProperty: (e11, r11) => {
      let n11 = J(r11);
      if ("number" != typeof n11) throw Error();
      return n11 < t10.lengthUntracked && n11 >= 0 && (t10.delete(n11), true);
    }, has: (e11, r11) => {
      let n11 = J(r11);
      return "number" != typeof n11 ? Reflect.has(e11, n11) : !!(n11 < t10.lengthUntracked) && !!(n11 >= 0);
    }, getOwnPropertyDescriptor(e11, r11) {
      let n11 = J(r11);
      return "length" === n11 ? { enumerable: false, configurable: false, writable: true } : "number" == typeof n11 && n11 >= 0 && n11 < t10.lengthUntracked ? { enumerable: true, configurable: true, writable: true } : void 0;
    }, ownKeys: (e11) => {
      let r11 = [];
      for (let e12 = 0; e12 < t10.length; e12++) r11.push(e12 + "");
      return r11.push("length"), r11;
    } });
    return r10.push.apply(n10, e10), n10;
  }
  function q(e10, t10 = new M.Map()) {
    if (t10[A]) throw Error("unexpected");
    let r10 = new Proxy({}, { set: (e11, r11, n10) => {
      if ("string" != typeof r11) throw Error();
      let s10 = Q(n10), i2 = ee(s10) || s10;
      if (i2 instanceof G && (i2 = i2.value), i2 instanceof M.AbstractType && i2.parent) throw Error("Not supported: reassigning object that already occurs in the tree.");
      return t10.set(r11, i2), true;
    }, get: (e11, r11, n10) => {
      let s10;
      if (r11 === Z) return t10;
      if ("string" != typeof r11) return Reflect.get(e11, r11);
      if (n10 && n10[O]) {
        var i2;
        t10._implicitObserver = s10 = null == (i2 = n10[O]) ? void 0 : i2.implicitObserver;
      }
      let a2 = t10.get(r11);
      return K(a2, s10);
    }, deleteProperty: (e11, r11) => {
      if ("string" != typeof r11) throw Error();
      return !!t10.has(r11) && (t10.delete(r11), true);
    }, has: (e11, r11) => !!("string" == typeof r11 && t10.has(r11)), getOwnPropertyDescriptor(e11, r11) {
      if ("string" == typeof r11 && t10.has(r11)) return { enumerable: true, configurable: true };
    }, ownKeys: (e11) => Array.from(t10.keys()) });
    for (let n10 in V.set(t10, r10), e10) r10[n10] = e10[n10];
    return r10;
  }
  let V = /* @__PURE__ */ new WeakMap();
  function K(e10, t10) {
    if (e10 instanceof M.AbstractType) if (e10._implicitObserver = t10, e10 instanceof M.Array || e10 instanceof M.Map) {
      if (!V.has(e10)) {
        let t11 = Q(e10);
        V.set(e10, t11);
      }
      e10 = V.get(e10);
    } else if (e10 instanceof M.XmlElement || e10 instanceof M.XmlFragment || e10 instanceof M.XmlText || e10 instanceof M.XmlHook || e10 instanceof M.Text) I(e10), e10.__v_skip = true;
    else throw Error("unknown YType");
    else if (null === e10) return null;
    else if ("object" == typeof e10) {
      var r10;
      return new G(ArrayBuffer.isView(r10 = e10) ? r10 : Object.freeze(r10));
    }
    return e10;
  }
  function Q(e10) {
    if (null == e10) return e10;
    if ((e10 = ee(e10) || e10) instanceof M.Array) return W([], e10);
    if (e10 instanceof M.Map) return q({}, e10);
    if ("string" == typeof e10) return e10;
    if (Array.isArray(e10)) return W(e10);
    if (e10 instanceof M.XmlElement || e10 instanceof M.XmlFragment || e10 instanceof M.XmlText || e10 instanceof M.XmlHook) return e10;
    else if (e10 instanceof M.Text) return e10;
    else if ("object" == typeof e10) if (e10 instanceof G) return e10;
    else return q(e10);
    else if ("number" == typeof e10 || "boolean" == typeof e10) return e10;
    else throw Error("invalid");
  }
  function Y(e10, t10, r10) {
    let n10 = t10[r10];
    if (!n10) {
      "__v_raw" !== r10 && "__v_isRef" !== r10 && "__v_isReadonly" !== r10 && console.warn("property not found on root doc", r10);
      return;
    }
    return "xml" === n10 ? e10.getXmlFragment(r10) : "text" === n10 ? e10.getText(r10) : Array.isArray(n10) ? e10.getArray(r10) : e10.getMap(r10);
  }
  t = function(e10, t10, r10) {
    let n10 = P.createAtom(e10);
    return t10 && t10(), n10;
  }, r = (e10, t10) => P.reaction(e10, t10, { fireImmediately: false });
  let Z = /* @__PURE__ */ Symbol("INTERNAL_SYMBOL");
  function ee(e10) {
    if ("object" != typeof e10 || null === e10) return;
    let t10 = e10[Z];
    return t10 && (I(t10), t10.__v_skip = true), t10;
  }
  function et(e10, t10 = new M.Doc()) {
    if (z.has(t10) || (z.add(t10), D(t10), t10.store.clients.forEach((e11) => {
      e11 && H(e11, 0);
    }), B(t10), t10.on("beforeObserverCalls", (e11) => {
      B(t10), e11.afterState.forEach((t11, r11) => {
        let n10 = e11.beforeState.get(r11) || 0;
        if (n10 !== t11) {
          let t12 = e11.doc.store.clients.get(r11);
          if (!t12) return;
          let s10 = M.findIndexSS(t12, n10);
          H(t12, s10);
        }
      });
    })), t10[A]) throw Error("unexpected");
    for (let [t11, r11] of Object.entries(e10)) if (Array.isArray(r11)) {
      if (0 !== r11.length) throw Error("Root Array initializer must always be empty array");
    } else if (r11 && "object" == typeof r11) {
      if (0 !== Object.keys(r11).length || Object.getPrototypeOf(r11) !== Object.prototype) throw Error("Root Object initializer must always be {}");
    } else if ("xml" !== r11 && "text" !== r11) throw Error("unknown Root initializer");
    let r10 = new Proxy({}, { set: (e11, t11, r11) => {
      if ("string" != typeof t11) throw Error();
      throw Error("cannot set new elements on root doc");
    }, get: (r11, n10, s10) => {
      let i2;
      if (n10 === Z) return t10;
      if ("string" != typeof n10) return Reflect.get(r11, n10);
      if (s10 && s10[O]) {
        var a2;
        t10._implicitObserver = i2 = null == (a2 = s10[O]) ? void 0 : a2.implicitObserver;
      }
      if ("toJSON" === n10) {
        for (let r12 of Object.keys(e10)) Y(t10, e10, r12);
        return Reflect.get(t10, n10);
      }
      let o2 = Y(t10, e10, n10);
      return K(o2, i2);
    }, deleteProperty: (e11, t11) => {
      throw Error("deleteProperty not available for doc");
    }, has: (e11, r11) => !!("string" == typeof r11 && t10.share.has(r11)), getOwnPropertyDescriptor(e11, r11) {
      if ("string" == typeof r11 && t10.share.has(r11) || "toJSON" === r11) return { enumerable: true, configurable: true };
    }, ownKeys: (e11) => Array.from(t10.share.keys()) });
    return V.set(t10, r10), r10;
  }
  function er(e10) {
    return e10?.role === "custom";
  }
  e.s(["n", 0, ee, "o", 0, et], 14335);
  let en = /^skl_[a-z0-9]{15}$/, es = "dynamic-skills";
  var ei = class extends Error {
    reason;
    status = 400;
    constructor(e10, t10) {
      super(t10), this.reason = e10, this.name = "SkillSelectionError";
    }
  };
  let ea = { assign: 0, create: 0, clone: 0, discard: 0, update: 0 };
  function eo(e10) {
    let t10 = 0, r10 = 0, n10 = 0;
    for (; r10 < e10.length; ) {
      let s10 = e10.charCodeAt(r10++) >> 10;
      t10 += +((n10 << 8 | s10) != 13879), n10 = s10;
    }
    return t10;
  }
  function el(e10) {
    return Array.isArray(e10);
  }
  function eu(e10) {
    return "bigint" == typeof e10;
  }
  function ec(e10) {
    return "boolean" == typeof e10;
  }
  function ed(e10) {
    if (ex(e10) || !ep(e10)) return false;
    let t10 = Function.prototype.toString.call(e10);
    return !!(/^class\s/.test(t10) || /\[native code\]/.test(t10));
  }
  function ep(e10) {
    return "function" == typeof e10;
  }
  function ef(e10) {
    return Number.isInteger(e10);
  }
  function em(e10) {
    return null === e10;
  }
  function eg(e10) {
    return Number.isFinite(e10);
  }
  function eh(e10) {
    return ey(e10) && !el(e10);
  }
  function ey(e10) {
    return "object" == typeof e10 && !em(e10);
  }
  function eb(e10) {
    return "string" == typeof e10;
  }
  function ev(e10) {
    return "symbol" == typeof e10;
  }
  function ex(e10) {
    return void 0 === e10;
  }
  function ew(e10) {
    return eu(e10) || ec(e10) || em(e10) || eg(e10) || eb(e10) || ex(e10);
  }
  function e_(e10, t10, r10) {
    return e10.every((e11, n10) => n10 < t10 || r10(e11, n10));
  }
  function eA(e10, t10) {
    return e10.some((e11, r10) => t10(e11, r10));
  }
  function eO(e10, t10) {
    return e10.reduce((e11, r10, n10) => t10(r10, n10) ? ++e11 : e11, 0);
  }
  function eS(e10, t10, r10) {
    return 0 === e10.length ? r10() : t10(e10[0], e10.slice(1));
  }
  function eI(e10) {
    return "__proto__" === e10 || "constructor" === e10 || "prototype" === e10;
  }
  function eR(e10, t10) {
    return eI(t10) ? Object.prototype.hasOwnProperty.call(e10, t10) : t10 in e10;
  }
  function eE(e10) {
    return Object.entries(e10);
  }
  function ek(e10) {
    return Object.getOwnPropertyNames(e10);
  }
  function eT(e10) {
    return Object.values(e10);
  }
  function eP(e10, t10) {
    return el(e10) ? el(t10) && e10.length === t10.length && e10.every((r10, n10) => eP(e10[n10], t10[n10])) : ey(e10) ? (function(e11, t11) {
      if (!ey(t11)) return false;
      let r10 = ek(e11);
      return r10.length === ek(t11).length && r10.every((r11) => eP(e11[r11], t11[r11]));
    })(e10, t10) : e10 === t10;
  }
  function eM(e10) {
    return globalThis.ArrayBuffer.isView(e10);
  }
  function eN(e10) {
    return e10 instanceof globalThis.RegExp;
  }
  let eC = { immutableTypes: false, maxErrors: 8, maxParseErrors: 1, maxInstantiationCount: 128, useAcceleration: true, exactOptionalPropertyTypes: false, enumerableKind: false, correctiveParse: false, unionPrioritySort: true };
  function eL(e10) {
    return eC.immutableTypes ? Object.freeze(e10) : e10;
  }
  function eU(e10, t10) {
    return ea.assign += 1, eL({ ...e10, ...t10 });
  }
  function eX(e10) {
    return ea.clone += 1, (function e11(t10) {
      return eM(t10) ? t10.slice() : eN(t10) ? new RegExp(t10.source, t10.flags) : t10 instanceof globalThis.Map ? new Map(e11([...t10.entries()])) : t10 instanceof globalThis.Set ? new Set(e11([...t10.values()])) : el(t10) ? t10.map((t11) => e11(t11)) : ey(t10) ? (function(t11) {
        return !(function(e12) {
          if (!ey(e12)) return false;
          let t12 = globalThis.Object.getPrototypeOf(e12);
          return !em(t12) && "function" == typeof t12.constructor && t12.constructor !== globalThis.Object && "Object" !== t12.constructor.name;
        })(t11) ? eR(t11, "~kind") || eR(t11, "~unsafe") ? (function(t12) {
          let r10 = {};
          for (let n10 of ek(t12)) {
            if (eI(n10)) continue;
            let s10 = Object.getOwnPropertyDescriptor(t12, n10);
            (s10.value = e11(s10.value), true === s10.enumerable) ? r10[n10] = s10.value : Object.defineProperty(r10, n10, s10);
          }
          return r10;
        })(t11) : (function(t12) {
          let r10 = {};
          for (let n10 of ek(t12)) eI(n10) || (r10[n10] = e11(t12[n10]));
          for (let n10 of Object.getOwnPropertySymbols(t12)) r10[n10] = e11(t12[n10]);
          return r10;
        })(t11) : t11;
      })(t10) : t10;
    })(e10);
  }
  function e$(e10, t10, r10 = {}) {
    ea.create += 1;
    let n10 = { ...t10, ...r10 };
    return eL(eC.enumerableKind ? { ...n10, ...e10 } : (function(e11, t11) {
      for (let r11 of Object.keys(t11)) Object.defineProperty(e11, r11, { configurable: true, writable: true, enumerable: false, value: t11[r11] });
      return e11;
    })(n10, e10));
  }
  function eF(e10, t10) {
    ea.discard += 1;
    let r10 = {};
    for (let n10 of ek(e10)) {
      if (t10.includes(n10)) continue;
      let s10 = Object.getOwnPropertyDescriptor(e10, n10);
      s10.value = eX(s10.value), Object.defineProperty(r10, n10, s10);
    }
    return eL(r10);
  }
  function ej(e10, t10, r10) {
    ea.update += 1;
    let n10 = eX(e10);
    for (let e11 of Object.keys(t10)) Object.defineProperty(n10, e11, { configurable: true, writable: true, enumerable: eC.enumerableKind, value: t10[e11] });
    for (let e11 of Object.keys(r10)) Object.defineProperty(n10, e11, { configurable: true, enumerable: true, writable: true, value: r10[e11] });
    return eL(n10);
  }
  function eD(e10, t10) {
    return ey(e10) && eR(e10, "~kind") && e10["~kind"] === t10;
  }
  function eB(e10, t10, r10) {
    return e$({ "~kind": "Deferred" }, { type: "deferred", action: e10, parameters: t10, options: r10 }, {});
  }
  function eH(e10) {
    return eD(e10, "Deferred");
  }
  function ez(e10, t10) {
    return ej(ej(e10, { "~readonly": true }, {}), {}, t10);
  }
  function eG(e10, t10) {
    return ej(ej(e10, { "~optional": true }, {}), {}, t10);
  }
  function eJ(e10, t10) {
    return e$({ "~kind": "Array" }, { type: "array", items: e10 }, t10);
  }
  function eW(e10) {
    return eD(e10, "Array");
  }
  function eq(e10) {
    return eF(e10, ["~kind", "type", "items"]);
  }
  function eV(e10, t10, r10 = {}) {
    return e$({ "~kind": "Constructor" }, { type: "constructor", parameters: e10, instanceType: t10 }, r10);
  }
  function eK(e10) {
    return eD(e10, "Constructor");
  }
  function eQ(e10, t10, r10 = {}) {
    return e$({ "~kind": "Function" }, { type: "function", parameters: e10, returnType: t10 }, r10);
  }
  function eY(e10) {
    return eD(e10, "Function");
  }
  function eZ(e10, t10) {
    return e$({ "~kind": "Ref" }, { $ref: e10 }, t10);
  }
  function e0(e10) {
    return eD(e10, "Ref");
  }
  function e1(e10) {
    return eD(e10, "Generic");
  }
  function e4(e10) {
    return eD(e10, "Any");
  }
  function e2(e10) {
    return e$({ "~kind": "Never" }, { not: {} }, e10);
  }
  function e9(e10) {
    return eD(e10, "Never");
  }
  function e3(e10, t10 = {}) {
    return eG(e10, t10);
  }
  function e5(e10) {
    return ey(e10) && eR(e10, "~optional");
  }
  function e6(e10, t10 = {}) {
    let r10 = ek(e10).filter((t11) => !e5(e10[t11]));
    return e$({ "~kind": "Object" }, { type: "object", ...r10.length > 0 ? { required: r10 } : {}, properties: e10 }, t10);
  }
  function e8(e10) {
    return eD(e10, "Object");
  }
  function e7(e10) {
    return e$({ "~kind": "Unknown" }, {}, e10);
  }
  function te(e10) {
    return eD(e10, "Unknown");
  }
  function tt(e10, t10, r10) {
    return e$({ "~kind": "Cyclic" }, { $defs: ek(e10).reduce((t11, r11) => ({ ...t11, [r11]: ej(e10[r11], {}, { $id: r11 }) }), {}), $ref: t10 }, r10);
  }
  function tr(e10) {
    return eD(e10, "Cyclic");
  }
  function tn(e10, t10) {
    return t10[e10.length]?.(...e10) ?? (() => {
      throw Error("Invalid Arguments");
    })();
  }
  function ts(e10) {
    return eD(e10, "Infer");
  }
  function ti(e10) {
    return eD(e10, "Dependent");
  }
  function ta(e10) {
    return eD(e10, "Enum");
  }
  function to(e10, t10 = {}) {
    return e$({ "~kind": "Intersect" }, { allOf: e10 }, t10);
  }
  function tl(e10) {
    return eD(e10, "Intersect");
  }
  function tu() {
    throw Error("Unreachable");
  }
  let tc = BigInt("14695981039346656037"), [td, tp] = [BigInt("1099511628211"), BigInt("18446744073709551616")], tf = Array.from({ length: 256 }).map((e10, t10) => BigInt(t10)), tm = new Float64Array(1), tg = new DataView(tm.buffer), th = new Uint8Array(tm.buffer);
  function ty(e10) {
    tc ^= tf[e10], tc = tc * td % tp;
  }
  function tb(e10) {
    ty(2), ty(+!!e10);
  }
  function tv(e10) {
    for (let t10 of (ty(7), tg.setFloat64(0, e10, true), th)) ty(t10);
  }
  let tx = new TextEncoder();
  function tw(e10) {
    for (let t10 of (ty(10), tx.encode(e10))) ty(t10);
  }
  function t_(e10) {
    return (tc = BigInt("14695981039346656037"), (function e11(t10) {
      return eM(t10) ? (function(e12) {
        ty(12);
        let t11 = new Uint8Array(e12.buffer);
        for (let e13 = 0; e13 < t11.length; e13++) ty(t11[e13]);
      })(t10) : t10 instanceof globalThis.Date ? void (ty(3), e11(t10.getTime())) : eN(t10) ? void (ty(9), tw(t10.toString())) : t10 instanceof Boolean ? tb(t10.valueOf()) : t10 instanceof String ? tw(t10.valueOf()) : t10 instanceof Number ? tv(t10.valueOf()) : "number" == typeof t10 ? tv(t10) : el(t10) ? (function(t11) {
        for (let r10 of (ty(0), t11)) e11(r10);
      })(t10) : ec(t10) ? tb(t10) : eu(t10) ? (function(e12) {
        for (let t11 of (ty(1), tg.setBigInt64(0, e12), th)) ty(t11);
      })(t10) : ed(t10) ? void (ty(4), e11(t10.toString())) : em(t10) ? void ty(6) : ey(t10) ? (function(t11) {
        for (let r10 of (ty(8), (function(e12) {
          let t12 = /* @__PURE__ */ new Set(), r11 = e12;
          for (; r11 && r11 !== Object.prototype; ) {
            for (let e13 of Reflect.ownKeys(r11)) "constructor" !== e13 && "symbol" != typeof e13 && t12.add(e13);
            r11 = Object.getPrototypeOf(r11);
          }
          return [...t12];
        })(t11).sort())) e11(r10), e11(t11[r10]);
      })(t10) : eb(t10) ? tw(t10) : ev(t10) ? void (ty(11), e11(t10.toString())) : ex(t10) ? ty(13) : ep(t10) ? void (ty(5), e11(t10.toString())) : tu();
    })(e10), tc).toString(16).padStart(16, "0");
  }
  function tA(e10) {
    return ey(e10) && eR(e10, "~immutable");
  }
  function tO(e10, t10 = {}) {
    return ez(e10, t10);
  }
  function tS(e10) {
    return ey(e10) && eR(e10, "~readonly");
  }
  function tI(e10) {
    return eD(e10, "BigInt");
  }
  function tR(e10) {
    return e$({ "~kind": "Boolean" }, { type: "boolean" }, e10);
  }
  function tE(e10) {
    return eD(e10, "Boolean");
  }
  let tk = "-?(?:0|[1-9][0-9]*)";
  function tT(e10) {
    return e$({ "~kind": "Integer" }, { type: "integer" }, e10);
  }
  function tP(e10) {
    return eD(e10, "Integer");
  }
  var tM = class extends Error {
    constructor(e10) {
      super("Invalid Literal value"), Object.defineProperty(this, "cause", { value: { value: e10 }, writable: false, configurable: false, enumerable: false });
    }
  };
  function tN(e10, t10) {
    return e$({ "~kind": "Literal" }, { type: eu(e10) ? "bigint" : ec(e10) ? "boolean" : eg(e10) ? "number" : eb(e10) ? "string" : (() => {
      throw new tM(e10);
    })(), const: e10 }, t10);
  }
  function tC(e10) {
    return eD(e10, "Literal");
  }
  function tL(e10) {
    return e$({ "~kind": "Null" }, { type: "null" }, e10);
  }
  let tU = "-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";
  function tX(e10) {
    return e$({ "~kind": "Number" }, { type: "number" }, e10);
  }
  function t$(e10) {
    return eD(e10, "Number");
  }
  function tF(e10) {
    return eD(e10, "Symbol");
  }
  function tj(e10) {
    return e$({ "~kind": "String" }, { type: "string" }, e10);
  }
  function tD(e10) {
    return eD(e10, "String");
  }
  function tB(e10, t10 = {}) {
    return e$({ "~kind": "Union" }, { anyOf: e10 }, t10);
  }
  function tH(e10) {
    return eD(e10, "Union");
  }
  function tz(e10) {
    let t10 = rI(e10);
    return 2 === t10.length ? t10[0] : [];
  }
  function tG(e10) {
    return 0 !== e10.length && (function e11(t10) {
      return eS(t10, (t11, r10) => {
        var n10;
        return !!(tH(n10 = t11) ? tG(n10.anyOf) : !!tC(n10) && (n10.const, true)) && e11(r10);
      }, () => true);
    })(e10);
  }
  function tJ(e10) {
    return e$({ "~kind": "TemplateLiteral" }, { type: "string", pattern: e10 }, {});
  }
  function tW(e10) {
    var t10;
    let r10 = tz(e10);
    return 0 === r10.length ? tj() : tG(r10) ? 0 === (t10 = r10).length ? tu() : 1 === t10.length && tC(t10[0]) ? t10[0] : tB((function e11(t11, r11) {
      return eS(r11, (r12, n10) => e11((function e12(t12, r13) {
        var n11, s10;
        return tH(r13) ? (function t13(r14, n12, s11 = []) {
          return eS(n12, (n13, i2) => t13(r14, i2, [...s11, ...e12(r14, n13)]), () => s11);
        })(t12, r13.anyOf) : tC(r13) ? (n11 = t12, s10 = r13.const, 0 === n11.length ? [`${s10}`] : (function e13(t13, r14, n12 = []) {
          return eS(t13, (t14, s11) => e13(s11, r14, [...n12, `${t14}${r14}`]), () => n12);
        })(n11, s10)) : tu();
      })(t11, r12), n10), () => t11);
    })([], t10).map((e11) => tN(e11))) : tJ(e10);
  }
  function tq(e10, t10) {
    return e$({ "~kind": "Record" }, { type: "object", patternProperties: { [e10]: t10 } });
  }
  function tV(e10, t10 = {}) {
    let [r10, n10, s10] = [e10, e10.length, false];
    return e$({ "~kind": "Tuple" }, { type: "array", additionalItems: s10, items: r10, minItems: n10 }, t10);
  }
  function tK(e10) {
    return eD(e10, "Tuple");
  }
  function tQ(e10, t10) {
    return ej(eF(e10, ["~readonly"]), {}, t10);
  }
  function tY(e10, t10) {
    return ej(eF(e10, ["~optional"]), {}, t10);
  }
  function tZ(e10, t10 = {}) {
    return tY(e10, t10);
  }
  function t0(e10) {
    return e10.reduceRight((e11, t10, r10) => ({ [r10]: t10, ...e11 }), {});
  }
  function t1(e10) {
    return e8(e10) ? e10.properties : tK(e10) ? t0(e10.items) : {};
  }
  function t4(e10, t10) {
    let r10 = t8(e10);
    return t6((function e11(t11, r11, n10 = []) {
      return eS(t11, (t12, s10) => e11(s10, r11, [...n10, ...rL(r3({}, t12, r11)) ? [] : [t12]]), () => n10);
    })(tH(r10) ? r10.anyOf : [r10], t10));
  }
  function t2(e10, t10, r10) {
    return t6([t3([e10, t10]), t4(r10, e10)]);
  }
  function t9(e10, t10 = []) {
    return eS(e10, (e11, r10) => t9(r10, [...t10, tN(e11)]), () => t6(t10));
  }
  function t3(e10) {
    return t6(re(r6((function e11(t10, r10 = []) {
      return eS(t10, (t11, n10) => tH(t11) ? e11(n10, (function t12(r11, n11, s10 = []) {
        return eS(r11, (r12, i2) => t12(i2, n11, [...s10, ...e11([r12], n11)]), () => s10);
      })(t11.anyOf, r10)) : e11(n10, (function e12(t12, r11, n11 = []) {
        return eS(r11, (r12, s10) => {
          var i2, a2, o2, l2;
          let u2, c2, d2, p2, f2;
          return e12(t12, s10, [...n11, (u2 = t8(r12), (c2 = t8(t12), tH(u2) || tH(c2)) ? t3([u2, c2]) : e9(u2) || e4(u2) ? u2 : te(u2) || e9(c2) || e4(c2) ? c2 : te(c2) ? u2 : (d2 = e8(u2) || tK(u2), p2 = e8(c2) || tK(c2), d2 && p2 ? e6((i2 = t1(u2), a2 = t1(c2), [.../* @__PURE__ */ new Set([...ek(i2), ...ek(a2)])].reduce((e13, t13) => {
            var r13, n12;
            let s11, o3, l3;
            return { ...e13, [t13]: t13 in i2 ? t13 in a2 ? (r13 = i2[t13], n12 = a2[t13], s11 = !!tS(r13) && !!tS(n12), o3 = !!e5(r13) && !!e5(n12), l3 = (function(e14, t14 = {}) {
              return tQ(e14, t14);
            })(tZ(t3([r13, n12]))), s11 && o3 ? tO(e3(l3)) : s11 && !o3 ? tO(l3) : !s11 && o3 ? e3(l3) : l3) : i2[t13] : t13 in a2 ? a2[t13] : e2() };
          }, {}))) : d2 && !p2 ? u2 : !d2 && p2 ? c2 : 2 === (f2 = r5(o2 = u2, l2 = c2)) ? o2 : 3 === f2 || 0 === f2 ? l2 : e2()))]);
        }, () => 0 === n11.length ? [t12] : n11);
      })(t11, r10)), () => r10);
    })(e10))));
  }
  function t5(e10) {
    let t10;
    return t8(rk(t10 = tW(e10)) ? tj() : t10);
  }
  function t6(e10) {
    return t7(re(r6(e10)));
  }
  function t8(e10) {
    return ti(e10) ? t2(e10.if, e10.then, e10.else) : ta(e10) ? t9(e10.enum) : tl(e10) ? t3(e10.allOf) : rk(e10) ? t5(e10.pattern) : tH(e10) ? t6(e10.anyOf) : e10;
  }
  function t7(e10) {
    return 1 === e10.length ? e10[0] : 0 === e10.length ? e2() : tB(e10);
  }
  function re(e10, t10 = []) {
    return eS(e10, (e11, r10) => re(r10, [...t10, ...tH(e11) ? re(e11.anyOf) : [e11]]), () => t10);
  }
  function rt(e10, t10, r10) {
    return nA([e10]) ? ej((function e11(t11, r11) {
      var n10, s10, i2, a2, o2, l2;
      return e4(t11) ? tq(rs, r11) : tE(t11) ? e6({ true: r11, false: r11 }) : ta(t11) ? (n10 = t11.enum, e11(t9(n10), r11)) : tP(t11) ? tq(rr, r11) : tl(t11) ? (s10 = t11.allOf, e11(t3(s10), r11)) : tC(t11) ? (i2 = t11.const, a2 = r11, eb(i2) || eg(i2) ? e6({ [i2]: a2 }) : false === i2 ? e6({ false: a2 }) : true === i2 ? e6({ true: a2 }) : e6({})) : t$(t11) ? tq(rn, r11) : tH(t11) ? (function(e12, t12) {
        var r12, n11;
        let s11 = re(e12), i3 = (r12 = s11, n11 = t12, true === r12.some((e13) => tD(e13) || t$(e13) || tP(e13)) ? tq(rs, n11) : void 0);
        return ey(i3) ? i3 : e6(s11.reduce((e13, r13) => tC(r13) && (eb(r13.const) || eg(r13.const)) ? { ...e13, [r13.const]: t12 } : e13, {}));
      })(t11.anyOf, r11) : tD(t11) ? eR(t11, "pattern") && (eb(t11.pattern) || t11.pattern instanceof RegExp) ? tq(t11.pattern.toString(), r11) : tq(rs, r11) : rk(t11) ? (o2 = t11.pattern, l2 = r11, tG(tz(o2)) ? e11(t5(o2), l2) : tq(o2, l2)) : e6({});
    })(e10, t10), {}, r10) : (function(e11, t11, r11 = {}) {
      return eB("Record", [e11, t11], r11);
    })(e10, t10, r10);
  }
  let rr = `^${tk}$`, rn = `^${tU}$`, rs = "^.*$";
  function ri(e10, t10, r10 = {}) {
    return rt(e10, t10, r10);
  }
  function ra(e10) {
    return e10 === rs ? tj() : e10 === rr ? tT() : e10 === rn ? tX() : tW(e10);
  }
  function ro(e10) {
    return ek(e10.patternProperties)[0];
  }
  function rl(e10) {
    return e10.patternProperties[ro(e10)];
  }
  function ru(e10) {
    return eD(e10, "Record");
  }
  function rc(e10) {
    return eD(e10, "Rest");
  }
  function rd(e10) {
    return eD(e10, "Undefined");
  }
  function rp(e10) {
    return eD(e10, "Void");
  }
  function rf(e10) {
    return 2 === e10.length;
  }
  function rm(e10, t10, r10) {
    return rf(e10) ? t10(e10[0], e10[1]) : r10();
  }
  function rg(e10, t10) {
    return Array.from({ length: t10 - e10 + 1 }, (t11, r10) => String.fromCharCode(e10 + r10));
  }
  let rh = [...rg(97, 122), ...rg(65, 90)], ry = ["0", ...rg(49, 57)];
  function rb(e10) {
    let t10 = e10.indexOf("*/");
    return -1 === t10 ? "" : e10.slice(t10 + 2);
  }
  function rv(e10) {
    let t10 = e10.indexOf("\n");
    return -1 === t10 ? "" : e10.slice(t10);
  }
  function rx(e10, t10) {
    var r10, n10, s10 = [e10];
    for (let e11 = 0; e11 < s10.length; e11++) {
      let i2 = (r10 = s10[e11], 0 === (n10 = t10).indexOf(r10) ? [r10, n10.slice(r10.length)] : []);
      if (rf(i2)) return i2;
    }
    return [];
  }
  function rw(e10, t10) {
    return "" === e10 ? ["", t10] : e10.startsWith("\n") ? rx(e10, (function e11(t11) {
      let r10 = t11.replace(/^[ \t\r\f\v]+/, "");
      return r10.startsWith("/*") ? e11(rb(r10.slice(2))) : r10.startsWith("//") ? e11(rv(r10.slice(2))) : r10;
    })(t10)) : e10.startsWith(" ") ? rx(e10, t10) : rx(e10, (function e11(t11) {
      let r10 = t11.trimStart();
      return r10.startsWith("/*") ? e11(rb(r10.slice(2))) : r10.startsWith("//") ? e11(rv(r10.slice(2))) : r10;
    })(t10));
  }
  [...ry], [...rh, ...ry], [...ry];
  let r_ = (e10, t10, r10 = () => []) => 2 === e10.length ? t10(e10) : r10(), rA = (e10) => r_(r_(r_(rO(e10), ([e11, t10]) => r_(rw("|", t10), ([t11, r10]) => r_(rA(r10), ([r11, n10]) => [[e11, t11, r11], n10]))), ([e11, t10]) => [e11, t10], () => r_(r_(rO(e10), ([e11, t10]) => [[e11], t10]), ([e11, t10]) => [e11, t10], () => r_([[], e10], ([e11, t10]) => [e11, t10], () => []))), ([e11, t10]) => [3 === e11.length ? [...e11[0], ...e11[2]] : 1 === e11.length ? [...e11[0]] : [], t10]), rO = (e10) => {
    let t10;
    return r_(r_(r_(r_(r_(rw("-?(?:0|[1-9][0-9]*)n", t10 = e10), ([e11, t11]) => [e$({ "~kind": "BigInt" }, { type: "bigint" }, void 0), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(rw(".*", t10), ([e11, t11]) => [tj(), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(rw("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?", t10), ([e11, t11]) => [tX(), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(rw("-?(?:0|[1-9][0-9]*)", t10), ([e11, t11]) => [tT(), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(rw("(?!)", t10), ([e11, t11]) => [e2(), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(r_(rw("(", t10), ([e11, t11]) => r_(rS(t11), ([t12, r10]) => r_(rw(")", r10), ([r11, n10]) => [[e11, t12, r11], n10]))), ([e11, t11]) => [tB(e11[1]), t11]), ([e11, t11]) => [e11, t11], () => r_(r_(rm((function e11(t11, r10, n10 = "") {
      var s10;
      return rm("" === (s10 = r10) ? [] : [s10.slice(0, 1), s10.slice(1)], (s11, i2) => !(function e12(t12, r11) {
        return eS(t12, (t13, n11) => !!r11.startsWith(t13) || e12(n11, r11), () => false);
      })(t11, r10) ? e11(t11, i2, `${n10}${s11}`) : [n10, r10], () => []);
    })(["-?(?:0|[1-9][0-9]*)n", ".*", "-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?", "-?(?:0|[1-9][0-9]*)", "(?!)", "(", ")", "$", "|"], t10), (e11, t11) => "" === e11 ? [] : [e11, t11], () => []), ([e11, t11]) => [tN(e11), t11]), ([e11, t11]) => [e11, t11], () => []))))))), ([e11, t11]) => [e11, t11]), ([e11, t11]) => r_(rS(t11), ([t12, r10]) => [[e11, t12], r10])), ([e11, t11]) => [[e11[0], ...e11[1]], t11]);
  }, rS = (e10) => r_(r_(rA(e10), ([e11, t10]) => [e11, t10], () => r_(rO(e10), ([e11, t10]) => [e11, t10], () => [])), ([e11, t10]) => [e11, t10]), rI = (e10) => r_(r_(rw("^", e10), ([e11, t10]) => r_(rS(t10), ([t11, r10]) => r_(rw("$", r10), ([r11, n10]) => [[e11, t11, r11], n10]))), ([e11, t10]) => [e11[1], t10]);
  function rR(e10, t10) {
    return eS(e10, (e11, r10) => (function e12(t11, r11, n10) {
      var s10, i2, a2, o2, l2;
      return ta(t11) ? (s10 = t11.enum, e12(t9(s10), r11, n10)) : tP(t11) ? rR(r11, `${n10}${tk}`) : tC(t11) ? (i2 = t11.const, rR(r11, `${n10}${i2}`)) : tI(t11) ? rR(r11, `${n10}-?(?:0|[1-9][0-9]*)n`) : tE(t11) ? e12(tB([tN("false"), tN("true")]), r11, n10) : t$(t11) ? rR(r11, `${n10}${tU}`) : tD(t11) ? rR(r11, `${n10}.*`) : rk(t11) ? (a2 = t11.pattern, rR(r11, `${n10}${a2.slice(1, a2.length - 1)}`)) : ey(l2 = t11) && eR(l2, "action") && "TemplateLiteral" === l2.action ? (o2 = t11.parameters[0], e12(rE(o2, {}), r11, n10)) : tH(t11) ? (function t12(r12, n11, s11, i3 = []) {
        return eS(r12, (r13, a3) => t12(a3, n11, s11, [...i3, e12(r13, [], "")]), () => rR(n11, `${s11}(${i3.join("|")})`));
      })(t11.anyOf, r11, n10) : "(?!)";
    })(e11, r10, t10), () => t10);
  }
  function rE(e10, t10) {
    return nA(e10) ? ej(tJ(`^${rR(e10, "")}$`), {}, t10) : (function(e11, t11 = {}) {
      return eB("TemplateLiteral", [e11], t11);
    })(e10, t10);
  }
  function rk(e10) {
    return eD(e10, "TemplateLiteral");
  }
  function rT(e10) {
    return ey(e10) && eR(e10, "~kind") && eR(e10, "inferred") && "ExtendsUnion" === e10["~kind"] && ey(e10.inferred);
  }
  function rP(e10) {
    return e$({ "~kind": "ExtendsTrue" }, { inferred: e10 });
  }
  function rM(e10) {
    return ey(e10) && eR(e10, "~kind") && eR(e10, "inferred") && "ExtendsTrue" === e10["~kind"] && ey(e10.inferred);
  }
  function rN() {
    return e$({ "~kind": "ExtendsFalse" }, {});
  }
  function rC(e10) {
    return ey(e10) && eR(e10, "~kind") && "ExtendsFalse" === e10["~kind"];
  }
  function rL(e10) {
    return rT(e10) || rM(e10);
  }
  function rU(e10, t10, r10) {
    return rL(e10) ? t10(e10.inferred) : r10();
  }
  function rX(e10, t10, r10) {
    var n10, s10, i2, a2;
    return e4(r10) ? rP(e10) : ti(r10) ? (n10 = r10.if, s10 = r10.then, i2 = r10.else, rU(rV(e10, t10, n10), (e11) => rU(rV(e11, t10, s10), (e12) => rP(e12), () => rN()), () => rU(rV(e10, t10, i2), (e11) => rP(e11), () => rN()))) : ta(r10) ? rV(e10, t10, t9(r10.enum)) : ts(r10) ? (a2 = r10.name, rU(rV(e10, t10, r10.extends), (r11) => rP(eU(eU(e10, r11), { [a2]: t10 })), () => rN())) : tl(r10) ? (function e11(t11, r11, n11) {
      return eS(n11, (n12, s11) => rU(rV(t11, r11, n12), (t12) => e11(t12, r11, s11), () => rN()), () => rP(t11));
    })(e10, t10, r10.allOf) : rk(r10) ? rV(e10, t10, t5(r10.pattern)) : tH(r10) ? (function e11(t11, r11, n11) {
      return eS(n11, (n12, s11) => rU(rV(t11, r11, n12), (e12) => rP(e12), () => e11(t11, r11, s11)), () => rN());
    })(e10, t10, r10.anyOf) : te(r10) ? rP(e10) : rN();
  }
  function r$(e10, t10, r10) {
    return eS(t10, (t11, n10) => eS(r10, (r11, s10) => {
      let i2, a2, o2, l2;
      return i2 = ts(r11) ? t11 : r11, a2 = ts(r11) ? r11 : t11, o2 = e5(t11), l2 = e5(r11), !o2 && l2 ? rN() : rU(rV(e10, i2, a2), (e11) => r$(e11, n10, s10), () => rN());
    }, () => e5(t11) ? rP(e10) : rN()), () => rP(e10));
  }
  function rF(e10, t10, r10) {
    return rp(r10) ? rP(e10) : rV(e10, t10, r10);
  }
  function rj(e10, t10, r10) {
    return t10 === r10 ? rP(e10) : rN();
  }
  function rD(e10, t10) {
    return e$({ "~kind": "Inferrable" }, { name: e10, type: t10 }, {});
  }
  function rB(e10) {
    return ey(e10) && eR(e10, "~kind") && eR(e10, "name") && eR(e10, "type") && "Inferrable" === e10["~kind"] && eb(e10.name) && ey(e10.type);
  }
  function rH(e10) {
    return rc(e10) ? ts(e10.items) ? eW(e10.items.extends) ? rD(e10.items.name, e10.items.extends.items) : te(e10.items.extends) ? rD(e10.items.name, e10.items.extends) : void 0 : tu() : void 0;
  }
  function rz(e10) {
    return ts(e10) ? rD(e10.name, e10.extends) : void 0;
  }
  function rG(e10, t10) {
    let r10 = [];
    for (let n10 of e10) {
      if (!rL(rV({}, n10, t10))) return;
      r10.push(n10);
    }
    return r10;
  }
  function rJ(e10, t10, r10, n10) {
    let s10 = rG(r10, n10);
    return el(s10) ? rP(eU(e10, { [t10]: tB(s10) })) : rN();
  }
  function rW(e10, t10) {
    return t10 ? [...e10].reverse() : e10;
  }
  function rq(e10, t10, r10) {
    return eS(t10, (t11, n10) => rU((function e11(t12, r11, n11) {
      return eS(n11, (n12, s10) => rU(rV(t12, r11, n12), (e12) => rP(e12), () => e11(t12, r11, s10)), () => rN());
    })(e10, t11, r10), (e11) => rq(e11, n10, r10), () => rN()), () => rP(e10));
  }
  function rV(e10, t10, r10) {
    var n10, s10, i2, a2, o2, l2, u2, c2, d2, p2, f2, m2, g2, h2, y2, b2, v2, x2, w2, _2, A2, O2, S2, I2, R2, E2, k2, T2, P2, M2, N2, C2;
    let L2, U2, X2, $2, F2, j2, D2, B2, H2;
    return e4(t10) ? (I2 = e10, R2 = t10, ts(E2 = r10) ? rX(I2, R2, E2) : e4(E2) || te(E2) ? rP(I2) : e$({ "~kind": "ExtendsUnion" }, { inferred: I2 })) : eW(t10) ? (n10 = t10.items, eW(r10) ? (L2 = tA(t10), U2 = tA(r10), L2 && U2 || !L2 && U2 || !L2 || U2) ? rV(e10, n10, r10.items) : rN() : rX(e10, t10, r10)) : tI(t10) ? tI(r10) ? rP(e10) : rX(e10, t10, r10) : tE(t10) ? tE(r10) ? rP(e10) : rX(e10, t10, r10) : eK(t10) ? (s10 = t10.parameters, i2 = t10.instanceType, e4(r10) || te(r10) ? rP(e10) : eK(r10) ? rU(r$(e10, s10, r10.parameters), (e11) => rF(e11, i2, r10.instanceType), () => rN()) : rN()) : ti(t10) ? (a2 = t10.if, o2 = t10.then, l2 = t10.else, rU(rV(e10, a2, r10), () => rV(e10, o2, r10), () => rV(e10, l2, r10))) : ta(t10) ? (u2 = t10.enum, rV(e10, t9(u2), r10)) : eY(t10) ? (c2 = t10.parameters, d2 = t10.returnType, e4(r10) || te(r10) ? rP(e10) : eY(r10) ? rU(r$(e10, c2, r10.parameters), (e11) => rF(e11, d2, r10.returnType), () => rN()) : rN()) : tP(t10) ? tP(r10) || t$(r10) ? rP(e10) : rX(e10, t10, r10) : tl(t10) ? (p2 = t10.allOf, rV(e10, t3(p2), r10)) : tC(t10) ? eu(t10.const) ? (f2 = t10.const, tC(r10) ? rj(e10, f2, r10.const) : tI(r10) ? rP(e10) : rX(e10, tN(f2), r10)) : ec(t10.const) ? (m2 = t10.const, tC(r10) ? rj(e10, m2, r10.const) : tE(r10) ? rP(e10) : rX(e10, tN(m2), r10)) : eg(t10.const) ? (g2 = t10.const, tC(r10) ? rj(e10, g2, r10.const) : t$(r10) ? rP(e10) : rX(e10, tN(g2), r10)) : eb(t10.const) ? (h2 = t10.const, tC(r10) ? rj(e10, h2, r10.const) : tD(r10) ? rP(e10) : rX(e10, tN(h2), r10)) : tu() : e9(t10) ? ts(r10) ? rX(e10, t10, r10) : rP(e10) : eD(t10, "Null") ? (k2 = e10, T2 = t10, eD(P2 = r10, "Null") ? rP(k2) : rX(k2, T2, P2)) : t$(t10) ? t$(r10) ? rP(e10) : rX(e10, t10, r10) : e8(t10) ? (y2 = t10.properties, ru(r10) ? (ro(r10), b2 = rl(r10), (function e11(t11, r11, n11, s11) {
      return eS(r11, (r12, i3) => rU(rV({}, t11[r12], n11), (r13) => e11(t11, i3, n11, ek(r13).reduce((e12, t12) => ({ ...e12, [t12]: eR(s11, t12) ? tH(e12[t12]) ? tB([...e12[t12].anyOf, r13[t12]]) : tB([s11[t12], r13[t12]]) : r13[t12] }), s11)), () => rN()), () => rP(s11));
    })(y2, ek(y2), b2, e10)) : e8(r10) ? (X2 = (function(e11, t11, r11) {
      var n11;
      let s11 = {};
      for (let n12 of ek(r11)) s11[n12] = n12 in t11 ? (function(e12, t12, r12) {
        return ts(r12) && e9(r12.extends) ? rN() : rU(rV(e12, t12, r12), (e13) => e5(t12) ? e5(r12) ? rP(e13) : rN() : rP(e13), () => rN());
      })({}, t11[n12], r11[n12]) : e5(r11[n12]) ? ts(r11[n12]) ? rP(eU(e11, { [r11[n12].name]: r11[n12].extends })) : rP(e11) : rN();
      let i3 = eT(s11).every((e12) => rL(e12)), a3 = i3 ? (n11 = ek(s11), n11.reduce((e12, t12) => t12 in s11 && rL(s11[t12]) ? { ...e12, ...s11[t12].inferred } : tu(), {})) : {};
      return i3 ? rP(a3) : rN();
    })(e10, y2, r10.properties), rL(X2) ? rP(eU(e10, X2.inferred)) : rN()) : rX(e10, e6(y2), r10)) : ru(t10) ? (v2 = ro(t10), x2 = rl(t10), ru(r10) ? (ra(v2), ra(ro(r10)), rV(e10, x2, rl(r10))) : e8(r10) ? (M2 = e10, 0 === ek(r10.properties).length ? rP(M2) : rN()) : e4(r10) || te(r10) ? rP(e10) : rN()) : tD(t10) ? tD(r10) ? rP(e10) : rX(e10, t10, r10) : tF(t10) ? tF(r10) ? rP(e10) : rX(e10, t10, r10) : rk(t10) ? (w2 = t10.pattern, rV(e10, t5(w2), r10)) : tK(t10) ? (_2 = t10.items, $2 = nS(e10, n_([], []), _2), tK(r10) ? (A2 = r10.items, C2 = ey(H2 = (N2 = F2 = nS(e10, n_([], []), A2)).length > 0 ? N2[0] : void 0) ? rH(H2) : void 0, (function e11(t11, r11, n11, s11) {
      return eS(s11, (s12, i3) => {
        var a3;
        let o3, l3;
        return rB(o3 = rH(s12)) ? (a3 = o3.name, el(l3 = rG(rW(n11, r11), o3.type)) ? rP(eU(t11, { [a3]: tV(l3) })) : rN()) : eS(n11, (n12, a4) => rU(rV(t11, n12, s12), (t12) => e11(t12, r11, a4, i3), () => rN()), () => rN());
      }, () => 0 === n11.length ? rP(t11) : rN());
    })(e10, j2 = ey(C2), rW($2, j2), rW(F2, j2))) : eW(r10) ? rB(D2 = rz(O2 = r10.items)) ? rJ(e10, D2.name, $2, D2.type) : (function(e11, t11, r11) {
      for (let n11 of t11) {
        let t12 = rV(e11, n11, r11);
        if (!rL(t12)) return t12;
        e11 = t12.inferred;
      }
      return rP(e11);
    })(e10, $2, O2) : rX(e10, tV($2), r10)) : rd(t10) ? rp(r10) || rd(r10) ? rP(e10) : rX(e10, t10, r10) : tH(t10) ? (S2 = t10.anyOf, rB(B2 = rz(r10)) ? rJ(e10, B2.name, S2, B2.type) : tH(r10) ? rq(e10, S2, r10.anyOf) : rq(e10, S2, [r10])) : te(t10) ? ts(r10) ? rX(e10, t10, r10) : e4(r10) || te(r10) ? rP(e10) : rN() : rp(t10) ? rp(r10) ? rP(e10) : rX(e10, t10, r10) : rN();
  }
  function rK(e10) {
    return ey(e10) && eR(e10, "action") && "Interface" === e10.action;
  }
  function rQ(e10, t10, r10) {
    return eS(r10, (r11, n10) => !!rY(e10, t10, r11) || rQ(e10, t10, n10), () => false);
  }
  function rY(e10, t10, r10) {
    var n10;
    return e0(r10) ? (n10 = r10.$ref, !!e10.includes(n10) || rY([...e10, n10], t10, t10[n10])) : eW(r10) ? rY(e10, t10, r10.items) : eK(r10) ? rQ(e10, t10, [...r10.parameters, r10.instanceType]) : eY(r10) ? rQ(e10, t10, [...r10.parameters, r10.returnType]) : rK(r10) ? rQ(e10, t10, eT(r10.parameters[1])) : tl(r10) ? rQ(e10, t10, r10.allOf) : e8(r10) ? rQ(e10, t10, eT(r10.properties)) : tH(r10) ? rQ(e10, t10, r10.anyOf) : tK(r10) ? rQ(e10, t10, r10.items) : !!ru(r10) && rY(e10, t10, rl(r10));
  }
  function rZ(e10, t10, r10) {
    return t10.reduce((t11, r11) => r0(e10, r11, t11), r10);
  }
  function r0(e10, t10, r10) {
    var n10, s10, i2, a2, o2, l2, u2;
    return e0(t10) ? (n10 = t10.$ref, r10.includes(n10) ? r10 : n10 in e10 ? r0(e10, e10[n10], [...r10, n10]) : tu()) : eW(t10) ? r0(e10, t10.items, r10) : eK(t10) ? rZ(e10, [...t10.parameters, t10.instanceType], r10) : eY(t10) ? rZ(e10, [...t10.parameters, t10.returnType], r10) : rK(t10) ? (s10 = e10, i2 = t10.parameters[1], a2 = r10, rZ(s10, eT(i2), a2)) : tl(t10) ? rZ(e10, t10.allOf, r10) : e8(t10) ? (o2 = e10, l2 = t10.properties, u2 = r10, rZ(o2, eT(l2), u2)) : tH(t10) ? rZ(e10, t10.anyOf, r10) : tK(t10) ? rZ(e10, t10.items, r10) : ru(t10) ? r0(e10, rl(t10), r10) : r10;
  }
  function r1(e10) {
    return e10.reduce((e11, t10) => [...e11, r4(t10)], []);
  }
  function r4(e10) {
    var t10;
    return e0(e10) ? (e10.$ref, e$({ "~kind": "Any" }, {}, void 0)) : eW(e10) ? eJ(r4(e10.items), eq(e10)) : eK(e10) ? eV(r1(e10.parameters), r4(e10.instanceType)) : eY(e10) ? eQ(r1(e10.parameters), r4(e10.returnType)) : tl(e10) ? to(r1(e10.allOf)) : e8(e10) ? e6(ek(t10 = e10.properties).reduce((e11, r10) => ({ ...e11, [r10]: r4(t10[r10]) }), {})) : ru(e10) ? ri(ra(ro(e10)), r4(rl(e10))) : tH(e10) ? tB(r1(e10.anyOf)) : tK(e10) ? tV(r1(e10.items)) : e10;
  }
  function r2(e10, t10) {
    return (function e11(t11, r10) {
      return r10 in t11 ? e0(t11[r10]) ? e11(t11, t11[r10].$ref) : t11[r10] : e2();
    })(e10, t10);
  }
  function r9(e10) {
    var t10, r10;
    return tr(e10) ? (t10 = e10.$defs, (r10 = e10.$ref) in t10 ? r4(t10[r10]) : e7()) : eh(e10) && eR(e10, "~unsafe") && em(e10["~unsafe"]) ? e7() : e10;
  }
  function r3(e10, t10, r10) {
    return rV(e10, r9(t10), r9(r10));
  }
  function r5(e10, t10) {
    let r10 = [r3({}, e10, t10), r3({}, t10, e10)];
    return rL(r10[0]) && rL(r10[1]) ? 0 : rL(r10[0]) && rC(r10[1]) ? 2 : rC(r10[0]) && rL(r10[1]) ? 3 : 1;
  }
  function r6(e10, t10 = []) {
    return eS(e10, (e11, r10) => {
      let n10;
      return e4(n10 = t8(e11)) || te(n10) ? [n10] : e9(n10) ? r6(r10, t10) : e8(n10) ? r6(r10, [...t10, n10]) : r6(r10, (function e12(t11, r11, n11 = [], s10 = r11) {
        return eS(r11, (r12, i2) => {
          let a2 = r5(t11, r12);
          return 2 === a2 || 0 === a2 ? s10 : 1 === a2 ? e12(t11, i2, [...n11, r12], s10) : e12(t11, i2, n11, s10);
        }, () => [...n11, t11]);
      })(n10, t10));
    }, () => t10);
  }
  function r8(e10, t10) {
    return t10.reduce((t11, r10) => [...t11, ...e10.reduce((e11, t12) => [...e11, [...t12, r10]], [])], []);
  }
  function r7(e10, t10, r10, n10, s10) {
    let i2 = nR(e10, t10, s10);
    return !(function(e11, t11, r11) {
      if (!(ts(t11) || eD(t11, "Call") || rL(r3({}, t11, r11)))) throw Error(`Argument for parameter ${e11} does not satisfy constraint`, { cause: { parameter: e11, expect: r11, actual: t11 } });
    })(r10, i2, n10), eU(e10, { [r10]: i2 });
  }
  let ne = 0, nt = 0;
  function nr(e10, t10) {
    return e$({ "~kind": "Call" }, { type: "call", target: e10, arguments: t10 }, {});
  }
  function nn(e10, t10) {
    var r10, n10;
    return tC(t10) ? (r10 = e10, eb(n10 = t10.const) ? tN(r10(n10)) : tN(n10)) : rk(t10) ? nn(e10, t5(t10.pattern)) : tH(t10) ? tB(t10.anyOf.map((t11) => nn(e10, t11))) : t10;
  }
  let ns = (e10) => e10[0].toUpperCase() + e10.slice(1), ni = (e10) => e10.toLowerCase(), na = (e10) => e10[0].toLowerCase() + e10.slice(1), no = (e10) => e10.toUpperCase();
  function nl(e10, t10, r10) {
    return nA([e10, t10]) ? ej(t4(e10, t10), {}, r10) : (function(e11, t11, r11 = {}) {
      return eB("Exclude", [e11, t11], r11);
    })(e10, t10, r10);
  }
  function nu(e10) {
    var t10;
    return tr(e10) ? nu(r2(e10.$defs, e10.$ref)) : ti(e10) ? (t10 = e10.if, nu(t2(t10, e10.then, e10.else))) : tl(e10) ? e10.allOf.reduce((e11, t11) => {
      var r10;
      let n10, s10, i2, a2, o2, l2;
      return r10 = nu(t11), n10 = ek(e11).filter((e12) => !eR(r10, e12)), s10 = ek(r10).filter((t12) => !eR(e11, t12)), i2 = ek(e11).filter((e12) => eR(r10, e12)), a2 = n10.reduce((t12, r11) => ({ ...t12, [r11]: e11[r11] }), {}), o2 = s10.reduce((e12, t12) => ({ ...e12, [t12]: r10[t12] }), {}), l2 = i2.reduce((t12, n11) => ({ ...t12, [n11]: t3([e11[n11], r10[n11]]) }), {}), eU(eU(a2, o2), l2);
    }, {}) : tH(e10) ? eS(e10.anyOf, (e11, t11) => (function e12(t12, r10) {
      return eS(t12, (t13, n10) => {
        var s10;
        return e12(n10, (s10 = nu(t13), ek(r10).filter((e13) => e13 in s10).reduce((e13, t14) => ({ ...e13, [t14]: t6([r10[t14], s10[t14]]) }), {})));
      }, () => r10);
    })(t11, nu(e11)), () => tu()) : tK(e10) ? nu(e6(t0(tV(e10.items).items))) : e8(e10) ? e10.properties : {};
  }
  let nc = RegExp("^(?:0|[1-9][0-9]*)$");
  function nd(e10) {
    let t10 = `${e10}`;
    return nc.test(t10) ? parseInt(t10) : e10;
  }
  function np(e10) {
    return e10.map((e11) => nf(e11));
  }
  function nf(e10) {
    return tl(e10) ? to(np(e10.allOf)) : tH(e10) ? tB(np(e10.anyOf)) : tC(e10) ? tN(nd(e10.const)) : e10;
  }
  function nm(e10) {
    var t10, r10;
    return tr(e10) ? nm(r2(e10.$defs, e10.$ref)) : ti(e10) ? (t10 = e10.if, nm(t2(t10, e10.then, e10.else))) : ta(e10) ? nm(t9(e10.enum)) : tl(e10) ? nm(t3(e10.allOf)) : tC(e10) ? (r10 = e10.const, [`${r10}`]) : rk(e10) ? nm(t5(e10.pattern)) : tH(e10) ? e10.anyOf.reduce((e11, t11) => [...e11, ...nm(t11)], []) : [];
  }
  function ng(e10, t10) {
    return t10.map((t11) => nh(e10, t11));
  }
  function nh(e10, t10) {
    return eW(t10) ? eJ(nh(e10, t10.items)) : eK(t10) ? eV(ng(e10, t10.parameters), nh(e10, t10.instanceType)) : eY(t10) ? eQ(ng(e10, t10.parameters), nh(e10, t10.returnType)) : tK(t10) ? tV(ng(e10, t10.items)) : tH(t10) ? tB(ng(e10, t10.anyOf)) : tl(t10) ? to(ng(e10, t10.allOf)) : eD(t10, "This") ? e6(e10) : t10;
  }
  function ny(e10, t10) {
    return t10.reduce((t11, r10) => {
      var n10, s10;
      return [...t11, nh(n10 = e10, (s10 = r10) in n10 ? n10[s10] : e2())];
    }, []);
  }
  let nb = new RegExp(rr);
  function nv(e10) {
    return e10.map((e11) => nx(e11));
  }
  function nx(e10) {
    return tl(e10) ? to(nv(e10.allOf)) : tH(e10) ? tB(nv(e10.anyOf)) : tC(e10) ? tN(nd(e10.const)) : e10;
  }
  function nw(e10) {
    let t10 = e6(nu(e10));
    return e8(t10) ? t10.properties : tu();
  }
  function n_(e10, t10) {
    return { callstack: e10, visited: t10 };
  }
  function nA(e10) {
    return eS(e10, (e11, t10) => !e0(e11) && nA(t10), () => true);
  }
  function nO(e10, t10, r10) {
    return ek(r10).reduce((n10, s10) => ({ ...n10, [s10]: nR(e10, t10, r10[s10]) }), {});
  }
  function nS(e10, t10, r10) {
    return (function e11(t11) {
      return t11.reduce((t12, r11) => [...t12, ...rc(r11) ? tK(r11.items) ? e11(r11.items.items) : ts(r11.items) || e0(r11.items) ? [r11] : [e2()] : [r11]], []);
    })(nI(e10, t10, r10));
  }
  function nI(e10, t10, r10) {
    return r10.map((r11) => nR(e10, t10, r11));
  }
  function nR(e10, t10, r10) {
    return eH(r10) ? (function(e11, t11, r11, n10, s10) {
      var i2, a2, o2, l2, u2, c2, d2, p2, f2, m2, g2, h2, y2, b2, v2, x2, w2, _2, A2, O2, S2, I2, R2, E2, k2, T2, P2, M2, N2, C2, L2, U2, X2, $2, F2, j2, D2, B2, H2, z2, G2, J2, W2, q2, V2, K2, Q2, Y2, Z2, ee2, et2, er2, en2, es2, ei2, ea2, eo2, el2, ed2, ep2, ef2, em2, eh2, ey2, ev2, ex2, ew2, e_2, eA2, eO2, eI2, eR2, eE2, eT2, eP2, eM2, eN2, eC2, eL2, eX2, eD2, eH2, eq2, eV2, eQ2, eZ2, e02, e12, e92, e52;
      let e72, te2, tn2, ts2, to2, tc2, td2, tp2, tf2;
      return "AddImmutable" === r11 ? (eE2 = e11, eT2 = t11, eP2 = n10[0], eM2 = s10, nE(nR(eE2, eT2, eP2), eM2)) : "RemoveImmutable" === r11 ? (i2 = n10[0], a2 = nR(e11, t11, i2), ej(eF(a2, ["~immutable"]), {}, s10)) : "AddReadonly" === r11 ? (o2 = n10[0], ez(nR(e11, t11, o2), s10)) : "RemoveReadonly" === r11 ? (l2 = n10[0], tQ(nR(e11, t11, l2), s10)) : "AddOptional" === r11 ? (u2 = n10[0], eG(nR(e11, t11, u2), s10)) : "RemoveOptional" === r11 ? (c2 = n10[0], tY(nR(e11, t11, c2), s10)) : "Capitalize" === r11 ? (d2 = n10[0], p2 = nR(e11, t11, d2), nA([p2]) ? ej(nn(ns, p2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Capitalize", [e13], t12);
      })(p2, s10)) : "Conditional" === r11 ? (f2 = n10[0], m2 = n10[1], g2 = n10[2], h2 = n10[3], y2 = nR(e11, t11, f2), b2 = nR(e11, t11, m2), nA([y2, b2]) ? ej(rT(e72 = r3(e11, y2, b2)) ? tB([nR(e72.inferred, t11, g2), nR(e11, t11, h2)]) : rM(e72) ? nR(e72.inferred, t11, g2) : nR(e11, t11, h2), {}, s10) : (function(e13, t12, r12, n11, s11 = {}) {
        return eB("Conditional", [e13, t12, r12, n11], s11);
      })(y2, b2, g2, h2, s10)) : "ConstructorParameters" === r11 ? (v2 = n10[0], x2 = nR(e11, t11, v2), nA([x2]) ? ej((te2 = eK(x2) ? x2.parameters : [], tV(nS({}, n_([], []), te2))), {}, s10) : (function(e13, t12 = {}) {
        return eB("ConstructorParameters", [e13], t12);
      })(x2, s10)) : "Evaluate" === r11 ? (w2 = n10[0], _2 = nR(e11, t11, w2), ej(t8(_2), {}, s10)) : "Exclude" === r11 ? (A2 = n10[0], O2 = n10[1], nl(nR(e11, t11, A2), nR(e11, t11, O2), s10)) : "Extract" === r11 ? (S2 = n10[0], I2 = n10[1], R2 = nR(e11, t11, S2), E2 = nR(e11, t11, I2), nA([R2, E2]) ? ej(t6((function e13(t12, r12, n11 = []) {
        return eS(t12, (t13, s11) => e13(s11, r12, [...n11, ...rL(r3({}, t13, r12)) ? [t13] : []]), () => n11);
      })(tH(tn2 = t8(R2)) ? tn2.anyOf : [tn2], E2)), {}, s10) : (function(e13, t12, r12 = {}) {
        return eB("Extract", [e13, t12], r12);
      })(R2, E2, s10)) : "Index" === r11 ? (k2 = n10[0], T2 = n10[1], P2 = nR(e11, t11, k2), M2 = nR(e11, t11, T2), nA([P2, M2]) ? ej((N2 = tr(eN2 = P2) || ti(eN2) || tl(eN2) || tH(eN2) ? e6(nu(eN2)) : eN2, eW(N2) ? (eC2 = N2.items, rL(r3({}, nf(eL2 = M2), tX())) ? eC2 : tC(eL2) && "length" === eL2.const ? tX() : e2()) : e8(N2) ? (C2 = N2.properties, t$(M2) ? t6(ny(eX2 = C2, ek(eX2).filter((e13) => nb.test(e13)))) : t6(ny(C2, nm(M2)))) : tK(N2) ? (function(e13, t12) {
        var r12;
        return tC(t12) && "length" === t12.const ? tN(e13.length) : t$(t12) || tP(t12) ? t7(e13) : t7((r12 = nx(t12), e13.reduceRight((e14, t13, n11) => rL(r3({}, tN(n11), r12)) ? [t13, ...e14] : e14, [])));
      })(N2.items, M2) : e2()), {}, s10) : (function(e13, t12, r12 = {}) {
        return eB("Index", [e13, t12], r12);
      })(P2, M2, s10)) : "InstanceType" === r11 ? (function(e13, t12, r12, n11 = {}) {
        var s11;
        return s11 = nR(e13, t12, r12), nA([s11]) ? ej(eK(s11) ? s11.instanceType : e2(), {}, n11) : (function(e14, t13 = {}) {
          return eB("InstanceType", [e14], t13);
        })(s11, n11);
      })(e11, t11, n10[0], s10) : "Interface" === r11 ? (L2 = n10[0], U2 = n10[1], X2 = nI(e11, t11, L2), $2 = nO(e11, t11, U2), nA(X2) ? ej(t3([...X2, e6($2)]), {}, s10) : (function(e13, t12, r12 = {}) {
        return eB("Interface", [e13, t12], r12);
      })(X2, $2, s10)) : "KeyOf" === r11 ? (F2 = n10[0], j2 = nR(e11, t11, F2), nA([j2]) ? ej(e4(eH2 = tr(eD2 = j2) || ti(eD2) || tl(eD2) || tH(eD2) ? e6(nu(eD2)) : eD2) ? tB([tX(), tj(), e$({ "~kind": "Symbol" }, { type: "symbol" }, void 0)]) : eW(eH2) ? (eH2.items, tX()) : e8(eH2) ? t7(ek(eH2.properties).reduce((e13, t12) => eu(t12) || ec(t12) || eg(t12) || eb(t12) ? [...e13, tN(nd(t12))] : tu(), [])) : ru(eH2) ? ra(ro(eH2)) : tK(eH2) ? t7(eH2.items.map((e13, t12) => tN(t12))) : e2(), {}, s10) : (function(e13, t12 = {}) {
        return eB("KeyOf", [e13], t12);
      })(j2, s10)) : "Lowercase" === r11 ? (D2 = n10[0], B2 = nR(e11, t11, D2), nA([B2]) ? ej(nn(ni, B2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Lowercase", [e13], t12);
      })(B2, s10)) : "Mapped" === r11 ? (H2 = n10[0], z2 = n10[1], G2 = n10[2], J2 = n10[3], W2 = nR(e11, t11, z2), nA([W2]) ? ej((function(e13, t12, r12, n11, s11, i3) {
        var a3;
        return t3((a3 = (function e14(t13) {
          var r13;
          return ta(t13) ? e14(t9(t13.enum)) : tC(t13) ? eg(r13 = t13.const) ? [tN(`${r13}`)] : [tN(r13)] : rk(t13) ? e14(t5(t13.pattern)) : tH(t13) ? t13.anyOf.reduce((t14, r14) => [...t14, ...e14(r14)], []) : [t13];
        })(n11), a3.reduce((n12, a4) => {
          var o3;
          let l3, u3, c3;
          return [...n12, (u3 = rk(o3 = nR(l3 = eU(e13, { [r12.name]: a4 }), t12, s11)) ? t5(o3.pattern) : o3, c3 = nR(l3, t12, i3), tC(u3) && eg(u3.const) || tC(u3) && eb(u3.const) ? { [u3.const]: c3 } : {})];
        }, [])).reduce((e14, t13) => [...e14, e6(t13)], []));
      })(e11, t11, H2, W2, G2, J2), {}, s10) : (function(e13, t12, r12, n11, s11 = {}) {
        return eB("Mapped", [e13, t12, r12, n11], s11);
      })(H2, W2, G2, J2, s10)) : "Module" === r11 ? (q2 = n10[0], ts2 = (function(e13) {
        return ek(e13).reduce((t12, r12) => rY([r12], e13, e13[r12]) ? [...t12, r12] : t12, []);
      })(q2), to2 = eU(e11, q2), tc2 = ek(q2).filter((e13) => ts2.includes(e13)).reduce((e13, t12) => ({ ...e13, [t12]: (function(e14, t13, r12) {
        var n11;
        return tt((n11 = r0(e14, r12, [t13]), ek(e14).filter((e15) => n11.includes(e15)).reduce((t14, r13) => {
          var n12, s11;
          let i3 = e14[r13], a3 = rK(i3) ? (n12 = i3.parameters[0], s11 = i3.parameters[1], t3([...nI(e14, n_([], []), n12), e6(nO({}, n_([], []), s11))])) : i3;
          return { ...t14, [r13]: a3 };
        }, {})), t13);
      })(to2, t12, q2[t12]) }), {}), td2 = eU(e11, q2), tp2 = ek(q2).filter((e13) => !ts2.includes(e13)).reduce((e13, t12) => ({ ...e13, [t12]: nR(td2, n_([], []), q2[t12]) }), {}), ej({ ...tc2, ...tp2 }, {}, s10)) : "NonNullable" === r11 ? (V2 = n10[0], K2 = nR(e11, t11, V2), nA([K2]) ? ej(nl(K2, tB([tL(), e$({ "~kind": "Undefined" }, { type: "undefined" }, void 0)]), {}), {}, s10) : (function(e13, t12 = {}) {
        return eB("NonNullable", [e13], t12);
      })(K2, s10)) : "Pick" === r11 ? (Q2 = n10[0], Y2 = n10[1], Z2 = nR(e11, t11, Q2), ee2 = nR(e11, t11, Y2), nA([Z2, ee2]) ? ej((eq2 = Z2, eV2 = ee2, e6((eQ2 = nw(eq2), eZ2 = nm(eV2), ek(eQ2).reduce((e13, t12) => eZ2.includes(t12) ? eU(e13, { [t12]: eQ2[t12] }) : e13, {})))), {}, s10) : (function(e13, t12, r12 = {}) {
        return eB("Pick", [e13, t12], r12);
      })(Z2, ee2, s10)) : "Parameters" === r11 ? (et2 = n10[0], er2 = nR(e11, t11, et2), nA([er2]) ? ej((tf2 = eY(er2) ? er2.parameters : [], tV(nS({}, n_([], []), tf2))), {}, s10) : (function(e13, t12 = {}) {
        return eB("Parameters", [e13], t12);
      })(er2, s10)) : "Partial" === r11 ? (en2 = n10[0], es2 = nR(e11, t11, en2), nA([es2]) ? ej((function e13(t12) {
        var r12, n11, s11, i3;
        let a3;
        return tr(t12) ? (a3 = e13(r2(r12 = t12.$defs, n11 = t12.$ref)), tt(eU(r12, { [n11]: a3 }), n11)) : ti(t12) ? (s11 = t12.if, e13(t2(s11, t12.then, t12.else))) : tl(t12) ? e13(t3(t12.allOf)) : tH(t12) ? tB(t12.anyOf.map((t13) => e13(t13))) : e8(t12) ? e6(ek(i3 = t12.properties).reduce((e14, t13) => ({ ...e14, [t13]: e3(i3[t13]) }), {})) : e6({});
      })(es2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Partial", [e13], t12);
      })(es2, s10)) : "Omit" === r11 ? (ei2 = n10[0], ea2 = n10[1], eo2 = nR(e11, t11, ei2), el2 = nR(e11, t11, ea2), nA([eo2, el2]) ? ej((e02 = eo2, e12 = el2, e6((e92 = nw(e02), e52 = nm(e12), ek(e92).reduce((e13, t12) => e52.includes(t12) ? e13 : { ...e13, [t12]: e92[t12] }, {})))), {}, s10) : (function(e13, t12, r12 = {}) {
        return eB("Omit", [e13, t12], r12);
      })(eo2, el2, s10)) : "ReadonlyObject" === r11 ? (ed2 = n10[0], ep2 = nR(e11, t11, ed2), nA([ep2]) ? ej((function e13(t12) {
        var r12, n11, s11, i3;
        let a3;
        return eW(t12) ? nk(eJ(t12.items)) : tr(t12) ? (a3 = e13(r2(r12 = t12.$defs, n11 = t12.$ref)), tt(eU(r12, { [n11]: a3 }), n11)) : ti(t12) ? (s11 = t12.if, e13(t2(s11, t12.then, t12.else))) : tl(t12) ? e13(t3(t12.allOf)) : e8(t12) ? e6(ek(i3 = t12.properties).reduce((e14, t13) => ({ ...e14, [t13]: tO(i3[t13]) }), {})) : tK(t12) ? nk(tV(t12.items)) : tH(t12) ? tB(t12.anyOf.map((t13) => e13(t13))) : t12;
      })(ep2), {}, s10) : (function(e13, t12 = {}) {
        return eB("ReadonlyObject", [e13], t12);
      })(ep2)) : "Record" === r11 ? (ef2 = n10[0], em2 = n10[1], rt(nR(e11, t11, ef2), nR(e11, t11, em2), s10)) : "Required" === r11 ? (eh2 = n10[0], ey2 = nR(e11, t11, eh2), nA([ey2]) ? ej((function e13(t12) {
        var r12, n11, s11, i3;
        let a3;
        return tr(t12) ? (a3 = e13(r2(r12 = t12.$defs, n11 = t12.$ref)), tt(eU(r12, { [n11]: a3 }), n11)) : ti(t12) ? (s11 = t12.if, e13(t2(s11, t12.then, t12.else))) : tl(t12) ? e13(t3(t12.allOf)) : tH(t12) ? tB(t12.anyOf.map((t13) => e13(t13))) : e8(t12) ? e6(ek(i3 = t12.properties).reduce((e14, t13) => ({ ...e14, [t13]: tZ(i3[t13]) }), {})) : e6({});
      })(ey2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Required", [e13], t12);
      })(ey2, s10)) : "ReturnType" === r11 ? (function(e13, t12, r12, n11 = {}) {
        var s11;
        return s11 = nR(e13, t12, r12), nA([s11]) ? ej(eY(s11) ? s11.returnType : e2(), {}, n11) : (function(e14, t13 = {}) {
          return eB("ReturnType", [e14], t13);
        })(s11, n11);
      })(e11, t11, n10[0], s10) : "TemplateLiteral" === r11 ? (ev2 = n10[0], rE(nI(e11, t11, ev2), s10)) : "Uncapitalize" === r11 ? (ex2 = n10[0], ew2 = nR(e11, t11, ex2), nA([ew2]) ? ej(nn(na, ew2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Uncapitalize", [e13], t12);
      })(ew2, s10)) : "Uppercase" === r11 ? (e_2 = n10[0], eA2 = nR(e11, t11, e_2), nA([eA2]) ? ej(nn(no, eA2), {}, s10) : (function(e13, t12 = {}) {
        return eB("Uppercase", [e13], t12);
      })(eA2, s10)) : "With" === r11 ? (eO2 = n10[0], eI2 = n10[1], eR2 = nR(e11, t11, eO2), nA([eR2]) ? ej(eR2, {}, eI2) : eB("With", [eR2, eI2], {})) : eB(r11, n10, s10);
    })(e10, t10, r10.action, r10.parameters, r10.options) : (function(e11, t11, r11) {
      var n10, s10;
      let i2, a2;
      return s10 = e0(r11) ? (n10 = r11.$ref, t11.visited.includes(n10) ? r11 : n10 in e11 ? nR(e11, n_(t11.callstack, [...t11.visited, n10]), e11[n10]) : r11) : eW(r11) ? eJ(nR(e11, t11, r11.items), eq(r11)) : eD(r11, "Call") ? (function(e12, t12, r12, n11) {
        var s11;
        let i3 = nI(e12, t12, n11), a3 = (function e13(t13, r13, n12, s12) {
          var i4, a4;
          return e1(n12) ? (i4 = n12.parameters, [r13, e$({ "~kind": "Generic" }, { type: "generic", parameters: i4, expression: n12.expression })]) : e0(n12) ? (a4 = n12.$ref, a4 in t13 ? e13(t13, a4, t13[a4], s12) : ["(not-resolvable)", e2()]) : ["(not-generic)", e2()];
        })(e12, "(anonymous)", r12, n11), o2 = a3[0], l2 = a3[1];
        return e1(l2) ? ((s11 = t12).callstack.length > 0 ? s11.callstack[s11.callstack.length - 1] : "") === o2 ? nr(eZ(o2), i3) : (function(e13, t13, r13, n12, s12, i4) {
          let a4 = (function(e14, t14, r14) {
            var n13;
            let s13 = (function e15(t15, r15, n14 = []) {
              return eS(t15, (t16, s14) => eS(r15, (r16, i5) => e15(s14, i5, [...n14, [r16, t16]]), () => n14), () => n14);
            })(t14, (n13 = (function e15(t15, r15 = []) {
              return eH(t15) && "Conditional" === t15.action ? e0(t15.parameters[0]) ? e15(t15.parameters[2], e15(t15.parameters[3], [...r15, t15.parameters[0].$ref])) : e15(t15.parameters[2], e15(t15.parameters[3], r15)) : eH(t15) && "Mapped" === t15.action && eH(t15.parameters[1]) && "KeyOf" === t15.parameters[1].action && e0(t15.parameters[1].parameters[0]) ? [...r15, t15.parameters[1].parameters[0].$ref] : r15;
            })(r14), e14.reduce((e15, t15) => [...e15, n13.includes(t15.name)], [])));
            return eH(r14) && "Conditional" === r14.action || eH(r14) && "Mapped" === r14.action ? s13.reduce((e15, t15) => {
              var r15;
              let n14;
              return true === t15[0] ? r8(e15, tH(n14 = rk(r15 = t15[1]) ? t5(r15.pattern) : ta(r15) ? t9(r15.enum) : r15) ? [...n14.anyOf] : [n14]) : r8(e15, [t15[1]]);
            }, [[]]) : [t14];
          })(n12, i4, s12).reduce((i5, a5) => [...i5, (function(e14, t14, r14, n13, s13, i6) {
            if (!(nt < eC.maxInstantiationCount)) throw Error("Type instantiation is excessively deep and possibly infinite");
            nt++, ne++;
            try {
              let a6 = (function e15(t15, r15, n14, s14) {
                return eS(n14, (n15, i7) => {
                  let a7, o4;
                  return a7 = nR(t15, r15, n15.extends), o4 = nR(t15, r15, n15.equals), eS(s14, (s15, o5) => e15(r7(t15, r15, n15.name, a7, s15), r15, i7, o5), () => e15(r7(t15, r15, n15.name, a7, o4), r15, i7, []));
                }, () => t15);
              })(e14, t14, n13, i6), o3 = nR(a6, n_([...t14.callstack, r14.$ref], t14.visited), s13);
              return nR(a6, n_([], []), o3);
            } finally {
              0 == --ne && (nt = 0);
            }
          })(e13, t13, r13, n12, s12, a5)], []);
          return 1 === a4.length ? a4[0] : t6(a4);
        })(e12, t12, eZ(o2), l2.parameters, l2.expression, i3) : nr(r12, i3);
      })(e11, t11, r11.target, r11.arguments) : eK(r11) ? eV(nI(e11, t11, r11.parameters), nR(e11, t11, r11.instanceType), eF(r11, ["~kind", "type", "parameters", "instanceType"])) : eY(r11) ? eQ(nI(e11, t11, r11.parameters), nR(e11, t11, r11.returnType), eF(r11, ["~kind", "type", "parameters", "returnType"])) : ti(r11) ? (function(e12, t12, r12, n11 = {}) {
        return e$({ "~kind": "Dependent" }, { if: e12, then: t12, else: r12 }, n11);
      })(nR(e11, t11, r11.if), nR(e11, t11, r11.then), nR(e11, t11, r11.else), eF(r11, ["~kind", "if", "then", "else"])) : tl(r11) ? to(nI(e11, t11, r11.allOf), eF(r11, ["~kind", "allOf"])) : e8(r11) ? e6(nO(e11, t11, r11.properties), eF(r11, ["~kind", "type", "properties", "required"])) : ru(r11) ? tq(ro(r11), nR(e11, t11, rl(r11))) : rc(r11) ? e$({ "~kind": "Rest" }, { type: "rest", items: nR(e11, t11, r11.items) }, {}) : tK(r11) ? tV(nS(e11, t11, r11.items), eF(r11, ["~kind", "type", "items", "minItems", "additionalItems"])) : tH(r11) ? tB(nI(e11, t11, r11.anyOf), eF(r11, ["~kind", "anyOf"])) : r11, i2 = e5(r11) ? eG(s10, {}) : s10, a2 = tS(r11) ? ez(i2, {}) : i2, tA(r11) ? nE(a2, {}) : a2;
    })(e10, t10, r10);
  }
  function nE(e10, t10) {
    return ej(ej(e10, { "~immutable": true }, {}), {}, t10);
  }
  function nk(e10, t10 = {}) {
    return nE(e10, t10);
  }
  let nT = e6({ id: tj(), workspaceId: tj(), connectorKey: tj(), toolKey: tj(), toolName: tj(), sessionId: tj(), toolCallId: tj(), surface: tB([tN("agent"), tN("editor_chat")]), state: tB([tN("pending"), tN("approved"), tN("executing"), tN("succeeded"), tN("failed"), tN("unknown"), tN("denied"), tN("expired"), tN("cancelled")]), decision: tB([tN("allow_once"), tN("always_allow"), tN("deny"), tL()]), expiresTime: tj() });
  e6({ approvalId: tj({ minLength: 1, maxLength: 256 }), toolCallId: tj({ minLength: 1, maxLength: 256 }) }, { additionalProperties: false }), e6({ ok: tN(true) }, { additionalProperties: false });
  let nP = e6({ name: tj(), value: tj(), role: e3(tj()), from: e3(tB([e6({ name: tj(), value: tj() }), tL()])) }), nM = e6({ family: tj(), role: tj(), weight: tT(), note: e3(tj()), fontId: e3(tj()) }), nN = e6({ src: tj(), background: e3(tj()) }), nC = (e10, t10) => e6({ [e10]: t10 }, { additionalProperties: false }), nL = (function(e10) {
    return e$({ "~kind": "Enum" }, { enum: eh(e10) ? ek(e10).filter((e11) => isNaN(e11)).reduce((t10, r10) => [...t10, e10[r10]], []) : e10 }, void 0);
  })(["name", "favicon", "summary", "palette", "typography", "logos", "instructions", "section", "topic"]), nU = tB([nC("name", tj()), nC("favicon", tj()), nC("summary", tj()), nC("palette", eJ(nP)), nC("typography", eJ(nM)), nC("logos", eJ(nN)), nC("instructions", e6({ part: tj(), text: tj() }, { additionalProperties: false })), nC("section", e6({ title: tj(), occurrence: tT({ minimum: 1 }), text: tj() }, { additionalProperties: false })), nC("topic", e6({ key: tj(), text: tj() }, { additionalProperties: false }))]);
  function nX(e10) {
    return ey(e10) && !el(e10);
  }
  e6({ brand: tj({ minLength: 1, maxLength: 256 }), boardSha256: tj({ pattern: "^[0-9a-f]{64}$" }), edits: eJ(nU, { minItems: 1, maxItems: 64 }) }, { additionalProperties: false }), e6({ applied: tT({ minimum: 0 }), skipped: eJ(nL), failed: eJ(nL) }, { additionalProperties: false }), e6({ deckDir: tj({ minLength: 1 }), clientContext: e3(e7()) }, { additionalProperties: false }), e6({ started: tR() }, { additionalProperties: false }), e6({ ref: tj({ minLength: 1 }) }, { additionalProperties: false }), e6({ selectedRef: tj(), archivedFileIds: eJ(tj()) }, { additionalProperties: false }), ri(tj(), e2()), e6({ ok: tN(true) }, { additionalProperties: false }), e6({ deckDir: tj({ minLength: 1 }), source: tj({ minLength: 1 }) }, { additionalProperties: false }), e6({ ok: tN(true) }, { additionalProperties: false }), e6({ deckDir: tj({ minLength: 1 }) }, { additionalProperties: false }), e6({ status: tB([tN("ready"), tN("failed"), tN("unavailable")]) }, { additionalProperties: false }), e6({ pageId: tj({ minLength: 1 }), cardId: tj({ minLength: 1 }), requestId: e3(tj({ minLength: 1 })), count: e3(tT({ minimum: 1, maximum: 3 })), batch: e3(tT({ minimum: 0 })), userRequest: e3(tj({ minLength: 1, maxLength: 300 })) }, { additionalProperties: false }), e6({ variants: eJ(e6({ direction: tj(), gml: tj() }, { additionalProperties: false })), costUsd: e3(tX({ minimum: 0 })) }, { additionalProperties: false }), e6({ requestId: tj({ minLength: 1 }) }, { additionalProperties: false }), e6({ cancelled: tR() }, { additionalProperties: false }), e6({ pageId: tj({ minLength: 1 }), cardId: tj({ minLength: 1 }), number: tT({ minimum: 1 }), before: tj({ minLength: 1, maxLength: 25e4 }), after: tj({ minLength: 1, maxLength: 25e4 }), ref: e3(tj({ minLength: 1, maxLength: 500 })), afterIsLive: e3(tR()), layoutSessionId: e3(tj({ minLength: 1, maxLength: 100 })), summarize: e3(tR()) }, { additionalProperties: false }), e6({ recorded: tR() }, { additionalProperties: false }), tB([e6({ formId: tj({ minLength: 1 }), dismiss: tN(true) }, { additionalProperties: false }), e6({ formId: tj({ minLength: 1 }), answers: (i = ri(tj(), e6({ values: eJ(tj()), displayValues: e3(eJ(tj())) }, { additionalProperties: false })), e3(i)), deferRest: e3(tR()), dismiss: e3(tN(false)) }, { additionalProperties: false })]), e6({ status: tN("accepted"), userMessageId: e3(tj()) }, { additionalProperties: false });
  function n$(e10) {
    return nX(e10) || ec(e10);
  }
  function nF(e10) {
    return eR(e10, "contains") && n$(e10.contains);
  }
  function nj(e10) {
    return eR(e10, "$dynamicAnchor") && eb(e10.$dynamicAnchor);
  }
  function nD(e10) {
    return eR(e10, "$id") && eb(e10.$id);
  }
  function nB(e10) {
    return eR(e10, "items") && (n$(e10.items) || el(e10.items) && e10.items.every((e11) => n$(e11)));
  }
  function nH(e10) {
    return eR(e10, "minContains") && eg(e10.minContains);
  }
  function nz(e10) {
    return eR(e10, "patternProperties") && ey(e10.patternProperties) && Object.values(e10.patternProperties).every((e11) => n$(e11));
  }
  function nG(e10) {
    return eR(e10, "prefixItems") && el(e10.prefixItems) && e10.prefixItems.every((e11) => n$(e11));
  }
  function nJ(e10) {
    return eR(e10, "properties") && ey(e10.properties) && Object.values(e10.properties).every((e11) => n$(e11));
  }
  function nW(e10) {
    return eR(e10, "$recursiveAnchor") && ec(e10.$recursiveAnchor) && true === e10.$recursiveAnchor;
  }
  function nq(e10) {
    return eR(e10, "required") && el(e10.required) && e10.required.every((e11) => eb(e11));
  }
  var nV = class {
    constructor() {
      let e10 = /* @__PURE__ */ new Set(), t10 = /* @__PURE__ */ new Set();
      this.stack = [{ indices: e10, keys: t10 }];
    }
    Push() {
      let e10 = /* @__PURE__ */ new Set(), t10 = /* @__PURE__ */ new Set();
      return this.stack.push({ indices: e10, keys: t10 }), true;
    }
    Pop() {
      return this.stack.pop(), true;
    }
    AddIndex(e10) {
      return this.GetIndices().add(e10), true;
    }
    AddKey(e10) {
      return this.GetKeys().add(e10), true;
    }
    GetIndices() {
      return this.stack[this.stack.length - 1].indices;
    }
    GetKeys() {
      return this.stack[this.stack.length - 1].keys;
    }
    Merge(e10) {
      for (let t10 of e10) t10.GetIndices().forEach((e11) => this.GetIndices().add(e11)), t10.GetKeys().forEach((e11) => this.GetKeys().add(e11));
      return true;
    }
  };
  let nK = "urn:typebox:root";
  function nQ(e10, t10) {
    return URL.canParse(e10, t10) ? new URL(e10, t10) : new URL("urn:typebox:root" === t10 ? `${t10}:${e10}` : `${t10.slice(0, t10.lastIndexOf(":"))}:${e10}`);
  }
  function nY(e10, t10) {
    return e10.resourceEntries.get(t10);
  }
  function nZ(e10, t10) {
    return e10.enteredResource || void 0 !== nY(e10, t10);
  }
  function n0(e10, t10) {
    let r10 = nY(e10, t10);
    return r10 ? r10.base : nD(t10) ? nQ(t10.$id, e10.lexicalBase).href : e10.lexicalBase;
  }
  function n1(e10, t10) {
    let r10 = nY(e10, t10);
    return r10 ? r10.base : nD(t10) && e10.pendingResource ? nQ(t10.$id, e10.resourceBase).href : e10.resourceBase;
  }
  function n4(e10, t10) {
    return nD(t10) ? !!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(t10.$id) : e10.useResourceBaseForReference;
  }
  function n2(e10, t10) {
    let r10, n10, s10, i2;
    return nX(t10) && (nD(t10) || nj(t10) || ex(e10.recursiveAnchor) && nW(t10) || !ex(nY(e10, t10))) ? { ...e10, ids: nD(t10) ? [...e10.ids, t10] : e10.ids, dynamicAnchors: (r10 = nD(t10) ? (function e11(t11, r11, n11 = true) {
      if (ec(r11)) return t11;
      if (Array.isArray(r11)) return r11.reduce((t12, r12) => e11(t12, r12, false), t11);
      if (!nX(r11) || !n11 && nD(r11)) return t11;
      let s11 = !n11 && nj(r11) ? [...t11, r11] : t11;
      return Object.keys(r11).reduce((t12, n12) => e11(t12, r11[n12], false), s11);
    })(e10.dynamicAnchors, t10) : e10.dynamicAnchors, nj(t10) ? [...r10, t10] : r10), recursiveAnchor: e10.recursiveAnchor ?? (nW(t10) ? t10 : void 0), pendingResource: !nD(t10) && e10.pendingResource, lexicalBase: n0(e10, t10), resourceBase: n1(e10, t10), useResourceBaseForReference: n4(e10, t10), referenceBase: (n10 = nZ(e10, t10), s10 = n4(e10, t10), n10 || s10 ? n1(e10, t10) : n0(e10, t10)), lexicalSchema: (i2 = nY(e10, t10)) ? i2.root : nD(t10) ? t10 : e10.lexicalSchema, enteredResource: nZ(e10, t10) } : e10;
  }
  function n9(e10) {
    return RegExp(e10, "u");
  }
  function n3(e10) {
    return `^${e10.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`;
  }
  function n5(e10, t10) {
    return nX(e10) && nD(e10) ? nQ(e10.$id, t10.href) : t10;
  }
  function n6(e10) {
    return e10.href.split("#")[0];
  }
  function n8(e10, t10) {
    if (t10.href.endsWith("#")) return e10;
    if (!t10.hash.startsWith("#")) return;
    let r10 = decodeURIComponent(t10.hash.slice(1));
    if (r10.startsWith("/")) {
      let t11, n10 = e10;
      for (let e11 of "" === (t11 = r10.split("/").map((e12) => e12.replace(/~1/g, "/").replace(/~0/g, "~")))[0] ? t11.slice(1) : t11) {
        if (!ey(n10) || eI(e11)) return;
        n10 = n10[e11];
      }
      return n10;
    }
  }
  function n7(e10, t10, r10) {
    let n10 = n5(e10, t10);
    return (function(e11, t11, r11) {
      if (nX(e11)) return (function(e12, t12, r12) {
        if (!nD(e12)) return;
        if (e12.$id === r12.hash) return e12;
        let n11 = new URL(r12.href, t12.href);
        if (t12.pathname === n11.pathname) return r12.hash.startsWith("#") ? n8(e12, r12) : e12;
      })(e11, t11, r11) ?? (function(e12, t12, r12) {
        if (!(eR(e12, "$anchor") && eb(e12.$anchor))) return;
        let n11 = new URL(`#${e12.$anchor}`, t12.href), s10 = new URL(r12.href, t12.href);
        return n11.href === s10.href ? e12 : void 0;
      })(e11, t11, r11) ?? (function(e12, t12, r12) {
        if (!nj(e12)) return;
        let n11 = new URL(`#${e12.$dynamicAnchor}`, t12.href), s10 = new URL(r12.href, t12.href);
        return n11.href === s10.href ? e12 : void 0;
      })(e11, t11, r11) ?? n8(e11, r11);
    })(e10, n10, r10) ?? (function(e11, t11, r11) {
      if (el(e11)) return e11.reduce((e12, n11) => {
        let s10 = n7(n11, t11, r11);
        return ex(s10) ? e12 : s10;
      }, void 0);
    })(e10, n10, r10) ?? (function(e11, t11, r11) {
      if (ey(e11)) return ek(e11).reduce((n11, s10) => {
        if ("const" === s10 || "enum" === s10) return n11;
        let i2 = n7(e11[s10], t11, r11);
        return ex(i2) ? n11 : i2;
      }, void 0);
    })(e10, n10, r10);
  }
  function se(e10, t10, r10, n10) {
    let s10 = nQ(r10, nK), i2 = nQ(n10, s10.href);
    return (eR(e10, n10) ? e10[n10] : void 0) ?? n7(t10, s10, i2) ?? (function(e11, t11, r11) {
      let n11 = n6(r11);
      if (!eR(e11, n11) || n11 === n6(t11)) return;
      let s11 = e11[n11], i3 = n5(s11, new URL(n11));
      return "" === r11.hash ? s11 : n7(s11, i3, r11);
    })(e10, s10, i2);
  }
  function st(e10, t10, r10, n10) {
    var s10;
    return s10 = (function(e11, t11) {
      if (!t11) return e11;
      let r11 = new Map(e11.resourceEntries);
      return r11.set(t11.target, { base: t11.base, root: t11.root }), { ...e11, resourceEntries: r11 };
    })({ ...e10, pendingResource: t10 }, r10), n10 ? n2(s10, n10.resource) : s10;
  }
  function sr(e10, t10) {
    return nQ(t10.$dynamicRef, nQ(e10.lexicalBase, nK).href).hash;
  }
  function sn(e10, t10) {
    return e10.dynamicAnchors.find((e11) => e11.$dynamicAnchor === t10) ?? (function e11(t11, r10) {
      if (ey(t11) && nj(t11) && t11.$dynamicAnchor === r10) return t11;
      if (ey(t11)) for (let n10 of ek(t11)) {
        let s10 = e11(t11[n10], r10);
        if (s10) return s10;
      }
    })(e10.schema, t10);
  }
  let ss = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], si = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
  function sa(e10) {
    var t10;
    let r10 = si.exec(e10);
    if (!r10) return false;
    let n10 = +r10[1], s10 = +r10[2], i2 = +r10[3];
    return s10 >= 1 && s10 <= 12 && i2 >= 1 && i2 <= (2 === s10 && (t10 = n10) % 4 == 0 && (t10 % 100 != 0 || t10 % 400 == 0) ? 29 : ss[s10]);
  }
  let so = /^(\d\d):(\d\d):(\d\d)(?:\.\d+)?(?:([Zz])|([+-])(\d\d):(\d\d))?$/;
  function sl(e10, t10 = true) {
    let r10 = so.exec(e10);
    if (!r10 || t10 && !r10[4] && !r10[5]) return false;
    let n10 = +r10[1], s10 = +r10[2], i2 = +r10[3];
    if (n10 > 23 || s10 > 59 || i2 > 60) return false;
    if (r10[5]) {
      let e11 = +r10[6], t11 = +r10[7];
      if (e11 > 23 || t11 > 59) return false;
    }
    return !!(i2 < 60) || ((60 * n10 + s10 - ("-" === r10[5] ? -1 : 1) * (60 * (r10[6] || 0) + +(r10[7] || 0))) % 1440 + 1440) % 1440 == 1439;
  }
  let su = /^P((\d+Y(\d+M(\d+D)?)?|\d+M(\d+D)?|\d+D)(T(\d+H(\d+M(\d+S)?)?|\d+M(\d+S)?|\d+S))?|T(\d+H(\d+M(\d+S)?)?|\d+M(\d+S)?|\d+S)|\d+W)$/, sc = /^(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[^"\\]|\\[\x20-\x7e])*")@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*|\[(?:IPv6:[a-f0-9:]+|(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(?:\.(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3})\])$/i, sd = /^(?!-).*(?<!-)$/, sp = /^(?!..--)/, sf = /^[a-zA-Z0-9-]*$/, sm = /[^\p{ASCII}]/u, sg = /[\u{0660}-\u{0669}]/u, sh = /\p{Mn}/u, sy = /[\p{Mn}\p{Mc}\p{Me}]/u, sb = /\p{L}/u, sv = /\p{Script=Greek}/u, sx = /\p{Script=Hebrew}/u, sw = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, s_ = /[\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Mandaic}]/u, sA = /[\u{094d}\u{09cd}\u{0a4d}\u{0acd}\u{0b4d}\u{0bcd}\u{0c4d}\u{0ccd}\u{0d3b}\u{0d3c}\u{0d4d}\u{0dca}\u{1b44}\u{1baa}\u{1bab}\u{a9c0}\u{11046}\u{1107f}\u{110b9}\u{11133}\u{11134}\u{111c0}\u{11235}\u{1134d}\u{11442}\u{114c2}\u{115bf}\u{1163f}\u{116b6}\u{11c3f}\u{11d44}\u{11d45}]/u, sO = /[\u{0640}\u{07fa}\u{302e}\u{302f}\u{3031}\u{3032}\u{3033}\u{3034}\u{3035}\u{303b}]/u, sS = RegExp([/[0-9]/, /[\u{06f0}-\u{06f9}]/u].map((e10) => e10.source).join("|"), "u"), sI = RegExp([sb, /[\u{002d}\u{002b}]/u, /[\u{002e}\u{002c}\u{003a}\u{002f}]/u, /\p{Nd}/u, sh, /\p{Mc}/u, /[\u{00b7}\u{0375}\u{05f3}\u{05f4}\u{200c}\u{200d}\u{30fb}]/u, /[\u{00df}\u{03c2}\u{06fd}\u{06fe}\u{0f0b}\u{3007}]/u].map((e10) => e10.source).join("|"), "u");
  function sR() {
    throw null;
  }
  function sE(e10) {
    return e10.toLowerCase().startsWith("xn--");
  }
  function sk(e10, t10, r10) {
    e10 = r10 ? Math.floor(e10 / 700) : e10 >> 1, e10 += Math.floor(e10 / t10);
    let n10 = 0;
    for (; e10 > 455; ) e10 = Math.floor(e10 / 35), n10 += 36;
    return n10 + Math.floor(36 * e10 / (e10 + 38));
  }
  function sT(e10) {
    let t10 = [], r10 = 128, n10 = 0, s10 = 72, i2 = e10.lastIndexOf("-");
    if (i2 > 0) for (let r11 = 0; r11 < i2; r11++) {
      let n11 = e10.charCodeAt(r11);
      n11 >= 128 && sR(), t10.push(n11);
    }
    let a2 = i2 < 0 ? 0 : i2 + 1;
    for (; a2 < e10.length; ) {
      let i3 = n10, o2 = 1, l2 = 36;
      for (; ; ) {
        let t11;
        a2 >= e10.length && sR();
        let r11 = e10.charCodeAt(a2++);
        r11 >= 97 && r11 <= 122 ? t11 = r11 - 97 : r11 >= 48 && r11 <= 57 ? t11 = r11 - 48 + 26 : sR(), n10 += t11 * o2;
        let i4 = l2 <= s10 ? 1 : l2 >= s10 + 26 ? 26 : l2 - s10;
        if (t11 < i4) break;
        o2 *= 36 - i4, l2 += 36;
      }
      let u2 = t10.length + 1;
      s10 = sk(n10 - i3, u2, 0 === i3), r10 += Math.floor(n10 / u2), n10 %= u2, t10.splice(n10, 0, r10), n10++;
    }
    return String.fromCodePoint(...t10);
  }
  function sP(e10) {
    return e10 < 26 ? String.fromCharCode(e10 + 97) : String.fromCharCode(e10 - 26 + 48);
  }
  let sM = RegExp(sm.source, "gu"), sN = /^(?:R|AL|AN|EN|ES|CS|ET|ON|BN|NSM)$/, sC = /^(?:L|EN|ES|CS|ET|ON|BN|NSM)$/, sL = /^(?:R|AL|AN)$/;
  function sU(e10) {
    let t10 = String.fromCodePoint(e10);
    return sS.test(t10) ? "EN" : sg.test(t10) ? "AN" : sh.test(t10) ? "NSM" : sx.test(t10) ? "R" : s_.test(t10) ? "AL" : sb.test(t10) ? "L" : "ON";
  }
  function sX(e10) {
    for (let t10 of e10) if (sL.test(sU(t10.codePointAt(0)))) return true;
    return false;
  }
  function s$(e10) {
    let t10 = false, r10 = sC, n10 = false, s10 = false, i2 = true;
    for (let a2 of e10) {
      let e11 = sU(a2.codePointAt(0));
      if (i2) {
        if ("L" !== e11 && "R" !== e11 && "AL" !== e11) return false;
        r10 = (t10 = "R" === e11 || "AL" === e11) ? sN : sC, i2 = false;
      }
      if (!r10.test(e11)) return false;
      "EN" === e11 ? n10 = true : "AN" === e11 && (s10 = true);
    }
    return !t10 || !n10 || !s10;
  }
  function sF(e10) {
    if (sm.test(e10) && (function(e11) {
      let t11 = e11.replace(sM, ""), r11 = t11.length, n11 = r11 > 0 ? [t11, "-"] : [], s11 = Array.from(e11, (e12) => e12.codePointAt(0)), i2 = 128, a2 = 0, o2 = 72, l2 = r11;
      for (; l2 < s11.length; ) {
        let e12 = 1 / 0;
        for (let t12 of s11) t12 >= i2 && t12 < e12 && (e12 = t12);
        for (let t12 of (a2 += (e12 - i2) * (l2 + 1), i2 = e12, s11)) if (t12 < i2 && a2++, t12 === i2) {
          let e13 = a2;
          for (let t13 = 36; ; t13 += 36) {
            let r12 = t13 <= o2 ? 1 : t13 >= o2 + 26 ? 26 : t13 - o2;
            if (e13 < r12) break;
            let s12 = r12 + (e13 - r12) % (36 - r12);
            n11.push(sP(s12)), e13 = Math.floor((e13 - r12) / (36 - r12));
          }
          n11.push(sP(e13)), o2 = sk(a2, l2 + 1, l2 === r11), a2 = 0, l2++;
        }
        a2++, i2++;
      }
      return n11.join("");
    })(e10).length + 4 > 63 || sX(e10) && !s$(e10)) return false;
    let t10 = [...e10], r10 = t10.map((e11) => e11.codePointAt(0)), n10 = r10.length;
    if ("-" === t10[0] || "-" === t10[t10.length - 1] || t10.slice(2).join("").startsWith("--") || sy.test(t10[0])) return false;
    let s10 = false;
    for (let e11 = 0; e11 < n10; e11++) {
      let n11 = r10[e11], i2 = t10[e11];
      if (sO.test(i2) || !sI.test(i2)) return false;
      sw.test(i2) && (s10 = true);
      let a2 = r10[e11 - 1], o2 = r10[e11 + 1];
      switch (n11) {
        case 183:
          if (108 !== a2 || 108 !== o2) return false;
          break;
        case 885:
          if (!o2 || !sv.test(t10[e11 + 1])) return false;
          break;
        case 1523:
        case 1524:
          if (!a2 || !sx.test(t10[e11 - 1])) return false;
          break;
        case 8204:
          if (!a2 || a2 < 128 && !sA.test(t10[e11 - 1])) return false;
          break;
        case 8205:
          if (!a2 || !sA.test(t10[e11 - 1])) return false;
      }
    }
    return !e10.includes("\u30FB") || !!s10;
  }
  function sj(e10) {
    if (!sE(e10)) return false;
    try {
      let t10 = e10.slice(4).toLowerCase();
      if (0 === t10.lastIndexOf("-")) return false;
      let r10 = sT(t10);
      if (!sm.test(r10)) return false;
      return sF(r10);
    } catch {
      return false;
    }
  }
  let sD = /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~\u{0080}-\u{10FFFF}-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~\u{0080}-\u{10FFFF}-]+)*|"(?:[^"\\]|\\.)*")@[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62})(?<!-)(?:\.[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62})(?<!-))*$/iu, sB = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/, sH = /^(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:)?[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)$/i, sz = /[\x00-\x20\x7F\\]|%(?![0-9a-fA-F]{2})/, sG = /^[a-zA-Z][a-zA-Z0-9+\-.]*\/\//, sJ = /[\x00-\x20<>\^`{|}\\]/, sW = /%(?![0-9a-fA-F]{2})/, sq = /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i, sV = /^(?:\/(?:[^~/]|~0|~1)*)*$/, sK = /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/, sQ = /^(?:[a-z][a-z0-9+\-.]*:(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?)(?:\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i, sY = /^(?:(?:[^\x00-\x20"<>%\\^`{|}\x7f]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\d{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9]\d{0,3}|\*)?)*\})*$/i, sZ = /^[a-z][a-z0-9+\-.]*:(?:\/\/(?:(?:[-a-z0-9._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:[\da-f]{1,4}:){6}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|::(?:[\da-f]{1,4}:){5}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:[\da-f]{1,4})?::(?:[\da-f]{1,4}:){4}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,1}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){3}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,2}[\da-f]{1,4})?::(?:[\da-f]{1,4}:){2}(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,3}[\da-f]{1,4})?::[\da-f]{1,4}:(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,4}[\da-f]{1,4})?::(?:[\da-f]{1,4}:[\da-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d))|(?:(?:[\da-f]{1,4}:){0,5}[\da-f]{1,4})?::[\da-f]{1,4}|(?:(?:[\da-f]{1,4}:){0,6}[\da-f]{1,4})?::)|v[0-9a-f]+\.[-a-z0-9._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)|(?:[-a-z0-9._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[-a-z0-9._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[-a-z0-9._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i, s0 = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i, s1 = /* @__PURE__ */ new Map();
  function s4(e10, t10, r10, n10, s10) {
    return "object" === r10 ? eh(s10) : "array" === r10 ? el(s10) : "boolean" === r10 ? ec(s10) : "integer" === r10 ? ef(s10) : "number" === r10 ? eg(s10) : "null" === r10 ? em(s10) : "string" === r10 ? eb(s10) : "bigint" === r10 ? eu(s10) : "constructor" === r10 ? ed(s10) : "function" === r10 ? ep(s10) : "symbol" === r10 ? ev(s10) : "undefined" === r10 ? ex(s10) : "void" !== r10 || ex(s10);
  }
  function s2(e10, t10, r10, n10) {
    return t10.Push() && s9(e10, t10, r10, n10) && t10.Pop();
  }
  function s9(e10, t10, r10, n10) {
    var s10, i2, a2, o2, l2, u2, c2, d2, p2, f2, m2, g2, h2, y2, b2, v2, x2, w2, _2, A2, O2, S2, I2, R2, E2, k2, T2, P2, M2, N2, C2, L2, U2, X2, $2, F2, j2, D2, B2, H2, z2, G2;
    let J2, W2, q2, V2, K2, Q2, Y2, Z2, ee2, et2, er2, en2, es2, ei2, ea2, ed2, em2, eh2, ev2, eS2, eI2, eT2, eM2, eN2, eL2, eU2, eX2, e$2, eF2, ej2, eD2 = n2(e10, r10);
    return ec(r10) ? r10 : (!(eR(r10, "type") && (eb(r10.type) || el(r10.type) && r10.type.every((e11) => eb(e11)))) || (el(r10.type) ? (s10 = r10.type, eA(s10, (e11) => s4(eD2, t10, e11, r10, n10))) : s4(eD2, t10, r10.type, r10, n10))) && (!(ey(n10) && !el(n10)) || (!nq(r10) || e_(r10.required, 0, (e11) => eR(n10, e11))) && (!(eR(r10, "additionalProperties") && n$(r10.additionalProperties)) || (et2 = n9((J2 = [], nz(l2 = r10) && J2.push(...ek(l2.patternProperties)), nJ(l2) && J2.push(...ek(l2.properties).map(n3)), 0 === J2.length ? "(?!)" : `(${J2.join("|")})`)), e_(ek(n10), 0, (e11, s11) => et2.test(e11) || s2(eD2, t10, r10.additionalProperties, n10[e11]) && t10.AddKey(e11)))) && (!(eR(r10, "dependencies") && ey(r10.dependencies) && Object.values(r10.dependencies).every((e11) => n$(e11) || el(e11) && e11.every((e12) => eb(e12)))) || (u2 = eD2, c2 = t10, d2 = r10, W2 = 0 === ek(p2 = n10).length, q2 = e_(eE(d2.dependencies), 0, ([e11, t11]) => !eR(p2, e11) || (el(t11) ? t11.every((e12) => eR(p2, e12)) : s9(u2, c2, t11, p2))), W2 || q2)) && (!(eR(r10, "dependentRequired") && ey(r10.dependentRequired) && Object.values(r10.dependentRequired).every((e11) => el(e11) && e11.every((e12) => eb(e12)))) || (f2 = r10, V2 = 0 === ek(m2 = n10).length, K2 = e_(eE(f2.dependentRequired), 0, ([e11, t11]) => !eR(m2, e11) || t11.every((e12) => eR(m2, e12))), V2 || K2)) && (!(eR(r10, "dependentSchemas") && ey(r10.dependentSchemas) && Object.values(r10.dependentSchemas).every((e11) => n$(e11))) || (g2 = eD2, h2 = t10, y2 = r10, Q2 = 0 === ek(b2 = n10).length, Y2 = e_(eE(y2.dependentSchemas), 0, ([e11, t11]) => !eR(b2, e11) || s9(g2, h2, t11, b2)), Q2 || Y2)) && (!nz(r10) || e_(eE(r10.patternProperties), 0, ([e11, r11]) => {
      let s11 = n9(e11);
      return e_(eE(n10), 0, ([e12, n11]) => !s11.test(e12) || s2(eD2, t10, r11, n11) && t10.AddKey(e12));
    })) && (!nJ(r10) || (er2 = nq(r10) ? r10.required : [], e_(eE(r10.properties), 0, ([e11, r11]) => {
      let s11 = !eR(n10, e11) || s2(eD2, t10, r11, n10[e11]) && t10.AddKey(e11);
      return er2.includes(e11) || eC.exactOptionalPropertyTypes ? s11 : ex(n10[e11]) || s11;
    }))) && (!(eR(r10, "propertyNames") && (ey(r10.propertyNames) || n$(r10.propertyNames))) || e_(ek(n10), 0, (e11, n11) => s9(eD2, t10, r10.propertyNames, e11))) && (!(eR(r10, "minProperties") && eg(r10.minProperties)) || ek(n10).length >= r10.minProperties) && (!(eR(r10, "maxProperties") && eg(r10.maxProperties)) || ek(n10).length <= r10.maxProperties)) && (!el(n10) || (!(eR(r10, "additionalItems") && n$(r10.additionalItems)) || !(nB(r10) && el(r10.items)) || e_(n10, 0, (e11, n11) => n11 < r10.items.length || s2(eD2, t10, r10.additionalItems, e11) && t10.AddIndex(n11))) && (!nF(r10) || (function(e11, t11, r11, n11) {
      var s11, i3;
      let a3;
      return !!nH(i3 = r11) && 0 === i3.minContains || 0 !== n11.length && (s11 = (n12, s12) => s9(e11, t11, r11.contains, n12) && t11.AddIndex(s12), a3 = false, n11.forEach((e12, t12) => {
        s11(e12, t12) && (a3 = true);
      }), a3);
    })(eD2, t10, r10, n10)) && (!nB(r10) || (nB(r10) && el(r10.items) ? e_(r10.items, 0, (e11, r11) => n10.length <= r11 || s2(eD2, t10, e11, n10[r11]) && t10.AddIndex(r11)) : e_(n10, nG(r10) ? r10.prefixItems.length : 0, (e11, n11) => s2(eD2, t10, r10.items, e11) && t10.AddIndex(n11)))) && (!nH(r10) || (v2 = eD2, x2 = t10, w2 = r10, _2 = n10, !nF(w2) || eO(_2, (e11, t11) => s9(v2, x2, w2.contains, e11) && x2.AddIndex(t11)) >= w2.minContains)) && (!(eR(r10, "maxContains") && eg(r10.maxContains)) || (A2 = eD2, O2 = t10, S2 = r10, I2 = n10, !nF(S2) || eO(I2, (e11) => s9(A2, O2, S2.contains, e11)) <= S2.maxContains)) && (!(eR(r10, "minItems") && eg(r10.minItems)) || n10.length >= r10.minItems) && (!(eR(r10, "maxItems") && eg(r10.maxItems)) || n10.length <= r10.maxItems) && (!nG(r10) || (R2 = eD2, E2 = t10, k2 = r10, 0 === (T2 = n10).length || e_(k2.prefixItems, 0, (e11, t11) => T2.length <= t11 || s2(R2, E2, e11, T2[t11]) && E2.AddIndex(t11)))) && (!(eR(r10, "uniqueItems") && ec(r10.uniqueItems)) || (P2 = r10, M2 = n10, false === P2.uniqueItems || new Set(M2.map(t_)).size === M2.length))) && (!eb(n10) || (!(eR(r10, "minLength") && eg(r10.minLength)) || (i2 = r10.minLength, n10.length >= i2 << 1 || n10.length >= i2 && eo(n10) >= i2)) && (!(eR(r10, "maxLength") && eg(r10.maxLength)) || (a2 = r10.maxLength, n10.length <= a2 || n10.length <= a2 << 1 && eo(n10) <= a2)) && (!(eR(r10, "format") && eb(r10.format)) || (o2 = r10.format, s1.get(o2)?.(n10) ?? true)) && (!(eR(r10, "pattern") && (eb(r10.pattern) || r10.pattern instanceof RegExp)) || (eb(r10.pattern) ? n9(r10.pattern) : r10.pattern).test(n10))) && (!(eg(n10) || eu(n10)) || (!(eR(r10, "exclusiveMinimum") && (eg(r10.exclusiveMinimum) || eu(r10.exclusiveMinimum))) || n10 > r10.exclusiveMinimum) && (!(eR(r10, "exclusiveMaximum") && (eg(r10.exclusiveMaximum) || eu(r10.exclusiveMaximum))) || n10 < r10.exclusiveMaximum) && (!(eR(r10, "minimum") && (eg(r10.minimum) || eu(r10.minimum))) || n10 >= r10.minimum) && (!(eR(r10, "maximum") && (eg(r10.maximum) || eu(r10.maximum))) || n10 <= r10.maximum) && (!(eR(r10, "multipleOf") && (eg(r10.multipleOf) || eu(r10.multipleOf))) || (function(e11, t11) {
      var r11 = e11.multipleOf;
      if (eu(t11) || eu(r11)) return BigInt(t11) % BigInt(r11) === 0n;
      if (!eg(t11) || ef(t11) && 1 / r11 % 1 == 0) return true;
      let n11 = t11 % r11;
      return 1e-10 > Math.min(Math.abs(n11), Math.abs(n11 - r11), Math.abs(n11 + r11));
    })(r10, n10))) && (!(eR(r10, "$ref") && eb(r10.$ref)) || (ei2 = (es2 = nX(en2 = se(eD2.context, r10.$ref.startsWith("#") || eD2.enteredResource ? eD2.lexicalSchema : eD2.schema, eD2.referenceBase, r10.$ref)) ? (function(e11, t11, r11) {
      let n11, s11 = n6(nQ(t11.$ref, e11.referenceBase)), i3 = s11 !== e11.resourceBase;
      return { schema: r11, stack: st(e11, true, ex(n11 = i3 ? (function(e12, t12, r12) {
        let n12 = e12.context[t12];
        if (nX(n12)) return { target: r12, base: t12, root: n12 };
      })(e11, s11, r11) : void 0) ? (function(e12, t12, r12) {
        var n12, s12, i4;
        if (!t12.$ref.startsWith("#") || !nX(e12.schema) || eR(e12.schema, "$schema")) return;
        let a3 = (n12 = e12.lexicalSchema, s12 = e12.referenceBase, i4 = r12, (function e13(t13, r13, n13) {
          if (t13 === n13) return r13.href;
          let s13 = n5(t13, r13);
          if (el(t13)) for (let r14 of t13) {
            let t14 = e13(r14, s13, n13);
            if (!ex(t14)) return t14;
          }
          else if (ey(t13)) for (let r14 of ek(t13)) {
            let i5 = e13(t13[r14], s13, n13);
            if (!ex(i5)) return i5;
          }
        })(n12, nQ(s12, nK), i4));
        if (!(ex(a3) || a3 === e12.referenceBase)) return { target: r12, base: a3, root: e12.lexicalSchema };
      })(e11, t11, r11) : n11, i3 ? (function(e12, t12, r12) {
        var n12, s12;
        let i4;
        if (nD(r12)) return;
        let a3 = (n12 = e12.context, s12 = e12.schema, nX(i4 = se(n12, s12, e12.referenceBase, t12)) && nD(i4) ? i4 : void 0);
        if (!(!a3 || e12.ids.includes(a3))) return { resource: a3 };
      })(e11, s11, r11) : void 0) };
    })(eD2, r10, en2) : { schema: en2, stack: st(eD2, !ex(en2)) }).schema ?? false, ea2 = new nV(), (ed2 = n$(ei2) && s9(es2.stack, ea2, ei2, n10)) && t10.Merge([ea2]), ed2)) && (!(eR(r10, "$recursiveRef") && eb(r10.$recursiveRef)) || (em2 = nX(eD2.lexicalSchema) && nW(eD2.lexicalSchema) ? eD2.recursiveAnchor : eD2.lexicalSchema, ev2 = (eh2 = se(eD2.context, em2, eD2.lexicalBase, r10.$recursiveRef) ?? false) ? { ...eD2, pendingResource: true } : eD2, n$(eh2) && s9(ev2, t10, eh2, n10))) && (!(eR(r10, "$dynamicRef") && eb(r10.$dynamicRef)) || (eS2 = r10.$dynamicRef.startsWith("#") ? eD2.lexicalSchema : eD2.schema, eN2 = (eM2 = (ex(eI2 = se(eD2.context, eS2, eD2.lexicalBase, r10.$dynamicRef)) ? (eT2 = sr(eD2, r10), sn(eD2, decodeURIComponent(eT2.slice(1)))) : (N2 = eD2, C2 = r10, nX(L2 = eI2) && nj(L2) ? sr(N2, C2).startsWith("#/") ? L2 : sn(N2, L2.$dynamicAnchor) : L2)) ?? false) ? { ...eD2, pendingResource: true } : eD2, n$(eM2) && s9(eN2, t10, eM2, n10))) && (!eR(r10, "const") || (U2 = r10, X2 = n10, ew(U2.const) ? X2 === U2.const : eP(X2, U2.const))) && (!(eR(r10, "enum") && el(r10.enum)) || eA(r10.enum, (e11) => ew(e11) ? n10 === e11 : eP(n10, e11))) && (!(eR(r10, "if") && n$(r10.if)) || (eL2 = !(eR(r10, "then") && n$(r10.then)) || r10.then, eU2 = !(eR(r10, "else") && n$(r10.else)) || r10.else, s9(eD2, t10, r10.if, n10) ? s9(eD2, t10, eL2, n10) : s9(eD2, t10, eU2, n10))) && (!(eR(r10, "not") && n$(r10.not)) || !s9(eD2, eX2 = new nV(), r10.not, n10) && t10.Merge([eX2])) && (!(eR(r10, "allOf") && el(r10.allOf) && r10.allOf.every((e11) => n$(e11))) || (e$2 = r10.allOf.reduce((e11, t11) => {
      let r11 = new nV();
      return s9(eD2, r11, t11, n10) ? [...e11, r11] : e11;
    }, [])).length === r10.allOf.length && t10.Merge(e$2)) && (!(eR(r10, "anyOf") && el(r10.anyOf) && r10.anyOf.every((e11) => n$(e11))) || ($2 = eD2, F2 = t10, j2 = r10, D2 = n10, (Z2 = j2.anyOf.reduce((e11, t11) => {
      let r11 = new nV();
      return s9($2, r11, t11, D2) ? [...e11, r11] : e11;
    }, [])).length > 0 && F2.Merge(Z2))) && (!(eR(r10, "oneOf") && el(r10.oneOf) && r10.oneOf.every((e11) => n$(e11))) || (B2 = eD2, H2 = t10, z2 = r10, G2 = n10, 1 === (ee2 = z2.oneOf.reduce((e11, t11) => {
      let r11 = new nV();
      return s9(B2, r11, t11, G2) ? [...e11, r11] : e11;
    }, [])).length && H2.Merge(ee2))) && (!(eR(r10, "unevaluatedItems") && n$(r10.unevaluatedItems)) || !el(n10) || (eF2 = t10.GetIndices(), e_(n10, 0, (e11, n11) => (eF2.has(n11) || s9(eD2, t10, r10.unevaluatedItems, e11)) && t10.AddIndex(n11)))) && (!(eR(r10, "unevaluatedProperties") && n$(r10.unevaluatedProperties)) || !ey(n10) || (ej2 = t10.GetKeys(), e_(eE(n10), 0, ([e11, n11]) => ej2.has(e11) || s9(eD2, t10, r10.unevaluatedProperties, n11) && t10.AddKey(e11)))) && (!(eR(r10, "~refine") && el(r10["~refine"]) && e_(r10["~refine"], 0, (e11) => ey(e11) && eR(e11, "check") && eR(e11, "error") && ep(e11.check) && ep(e11.error))) || e_(r10["~refine"], 0, (e11, t11) => e11.check(n10)));
  }
  s1.clear(), s1.set("date-time", function(e10) {
    let t10 = e10.split(/T/i);
    return 2 === t10.length && sa(t10[0]) && sl(t10[1]);
  }), s1.set("date", sa), s1.set("duration", function(e10) {
    return su.test(e10);
  }), s1.set("email", function(e10) {
    return sc.test(e10);
  }), s1.set("hostname", function(e10) {
    return 0 !== e10.length && !(e10.length > 253) && 46 !== e10.charCodeAt(e10.length - 1) && e10.split(".").every((e11) => e11.length > 0 && e11.length <= 63 && (sj(e11) || sd.test(e11) && sp.test(e11) && sf.test(e11)));
  }), s1.set("idn-email", function(e10) {
    return sD.test(e10.normalize("NFC"));
  }), s1.set("idn-hostname", function(e10) {
    if (0 === e10.length || e10.includes(" ")) return false;
    let t10 = e10.replace(/[\uff01-\uff5e]/g, (e11) => String.fromCharCode(e11.charCodeAt(0) - 65248)).normalize("NFC").replace(/[\u00ad\u034f\u180b-\u180d\u200b\ufe00-\ufe0f\u{e0100}-\u{e01ef}]/gu, "").replace(/[\u002E\u3002\uFF0E\uFF61]/g, ".");
    if (t10.length > 253) return false;
    let r10 = t10.split("."), n10 = r10.some((e11) => (function(e12) {
      if (sE(e12)) try {
        return sX(sT(e12.slice(4).toLowerCase()));
      } catch {
        return false;
      }
      return sX(e12);
    })(e11));
    return r10.every((e11) => e11.length > 0 && e11.length <= 63 && (sj(e11) || sF(e11)) && (!n10 || s$(e11)));
  }), s1.set("ipv4", function(e10) {
    return sB.test(e10);
  }), s1.set("ipv6", function(e10) {
    return sH.test(e10);
  }), s1.set("iri-reference", function(e10) {
    return !sz.test(e10) && !sG.test(e10) && URL.canParse(e10, "http://example.com");
  }), s1.set("iri", function(e10) {
    return !(sJ.test(e10) || sW.test(e10)) && URL.canParse(e10);
  }), s1.set("json-pointer-uri-fragment", function(e10) {
    return sq.test(e10);
  }), s1.set("json-pointer", function(e10) {
    return sV.test(e10);
  }), s1.set("regex", function(e10) {
    try {
      return RegExp(e10, "u"), true;
    } catch {
      return false;
    }
  }), s1.set("relative-json-pointer", function(e10) {
    return sK.test(e10);
  }), s1.set("time", sl), s1.set("uri-reference", function(e10) {
    return sQ.test(e10);
  }), s1.set("uri-template", function(e10) {
    return sY.test(e10);
  }), s1.set("uri", function(e10) {
    return sZ.test(e10);
  }), s1.set("url", function(e10) {
    return URL.canParse(e10);
  }), s1.set("uuid", function(e10) {
    return s0.test(e10);
  }), BigInt(Number.MAX_SAFE_INTEGER), BigInt(Number.MIN_SAFE_INTEGER), tB([e6({ type: tN("insert"), path: tj(), value: e7() }), Object({ type: tN("update"), path: tj(), value: e7() }), e6({ type: tN("delete"), path: tj() })]);
  let s3 = /^fo_[A-Za-z0-9_-]+(?![\s\S])/, s5 = ["generation-variations", es, "voice-summary"], s6 = e6({ cursor: tj({ pattern: "^.+:\\d+$" }), messages: eJ(e6({ topic: tj(), event: tj(), seq: tT({ minimum: 0, maximum: Number.MAX_SAFE_INTEGER }), data: e6({}, { additionalProperties: true }) })) });
  function s8({ fileId: e10, pageId: t10, address: r10 }) {
    return { ...r10, scheme: "gamma", entity: "file", fileId: e10, ...t10 ? { pageId: t10 } : {} };
  }
  function s7({ source: e10, templateId: t10, address: r10 }) {
    return { ...r10, scheme: "gamma", entity: "template", source: e10, templateId: t10 };
  }
  function ie({ savedMediaId: e10, address: t10 }) {
    return { ...t10, scheme: "gamma", entity: "media", savedMediaId: e10 };
  }
  function it({ libraryId: e10, iconId: t10, address: r10 }) {
    return { ...r10, scheme: "gamma", entity: "icon", libraryId: e10, iconId: t10 };
  }
  function ir({ folderId: e10, address: t10 }) {
    return { ...t10, scheme: "gamma", entity: "folder", folderId: e10 };
  }
  function is({ skillId: e10, address: t10 }) {
    return { ...t10, scheme: "gamma", entity: "skill", skillId: e10 };
  }
  function ii(e10) {
    return e10?.scheme === "gamma" && "file" === e10.entity;
  }
  let ia = ["standard", "workspace"], io = "gamma:template:", il = "gamma:media:", iu = RegExp("^[A-Za-z0-9_-]+$"), ic = "gamma:icon:", id = "gamma:folder:";
  function ip(e10) {
    return ia.includes(e10);
  }
  function im(e10) {
    if ("string" != typeof e10) return null;
    let { base: t10, params: r10, location: n10 } = ib(e10), s10 = { ...Object.keys(r10).length > 0 ? { params: r10 } : {}, ...Object.keys(n10).length > 0 ? { location: n10 } : {} };
    if (t10.startsWith("file:")) {
      let e11 = t10.slice(5).replace(/%25|%3f|%23/gi, decodeURIComponent);
      return e11 ? { scheme: "file", path: e11, ...s10 } : null;
    }
    if (t10.startsWith("gamma:file:")) {
      let [e11, r11] = t10.slice(11).split(":");
      return e11 ? s8({ fileId: e11, pageId: r11, address: s10 }) : null;
    }
    if (t10.startsWith(io)) {
      let e11 = t10.slice(15), r11 = e11.indexOf(":"), n11 = e11.slice(0, r11), i2 = e11.slice(r11 + 1);
      return -1 !== r11 && i2 && ip(n11) ? s7({ source: n11, templateId: i2, address: s10 }) : null;
    }
    if (t10.startsWith(il)) {
      let e11 = t10.slice(12);
      return iu.test(e11) ? ie({ savedMediaId: e11, address: s10 }) : null;
    }
    if (t10.startsWith(ic)) {
      let e11 = t10.slice(11).split(":");
      if (2 !== e11.length || e11.some((e12) => !/^[A-Za-z0-9_-]+$/.test(e12))) return null;
      let [r11, n11] = e11;
      return it({ libraryId: r11, iconId: n11, address: s10 });
    }
    if (t10.startsWith("gamma:folder:")) {
      let e11 = t10.slice(13);
      return s3.test(e11) ? ir({ folderId: e11, address: s10 }) : null;
    }
    if (t10.startsWith("gamma:skill:")) {
      let e11 = t10.slice(12);
      return en.test(e11) ? is({ skillId: e11, address: s10 }) : null;
    }
    if (t10.startsWith("form:")) {
      let e11 = t10.slice(5);
      return e11 ? { scheme: "form", formId: e11, ...s10 } : null;
    }
    if (t10.startsWith("builtin:")) {
      let e11 = t10.slice(8);
      return e11 ? { scheme: "builtin", name: e11, ...s10 } : null;
    }
    return null;
  }
  function ig(e10) {
    return iv((function(e11) {
      switch (e11.scheme) {
        case "file":
          return `file:${e11.path.replace(/[%?#]/g, encodeURIComponent)}`;
        case "gamma":
          if ("template" === e11.entity) return `${io}${e11.source}:${e11.templateId}`;
          if ("media" === e11.entity) return `${il}${e11.savedMediaId}`;
          if ("icon" === e11.entity) return `${ic}${e11.libraryId}:${e11.iconId}`;
          if ("folder" === e11.entity) return `${id}${e11.folderId}`;
          if ("skill" === e11.entity) return `gamma:skill:${e11.skillId}`;
          return e11.pageId ? `gamma:file:${e11.fileId}:${e11.pageId}` : `gamma:file:${e11.fileId}`;
        case "form":
          return `form:${e11.formId}`;
        case "builtin":
          return `builtin:${e11.name}`;
      }
    })(e10), e10.params, e10.location);
  }
  function ih(e10) {
    return Object.fromEntries(Array.from(new URLSearchParams(e10)).filter(([, e11]) => e11.length > 0));
  }
  function iy(e10) {
    let t10 = new URLSearchParams();
    for (let r10 of Object.keys(e10 ?? {}).sort()) {
      let n10 = e10?.[r10];
      n10 && t10.set(r10, n10);
    }
    return t10.toString();
  }
  function ib(e10) {
    let t10 = "string" == typeof e10 ? e10 : "", r10 = t10.indexOf("#"), n10 = -1 === r10 ? t10 : t10.slice(0, r10), s10 = -1 === r10 ? "" : t10.slice(r10 + 1), i2 = n10.indexOf("?");
    return { base: -1 === i2 ? n10 : n10.slice(0, i2), params: ih(-1 === i2 ? "" : n10.slice(i2 + 1)), location: ih(s10) };
  }
  function iv(e10, t10, r10) {
    let n10 = iy(t10), s10 = iy(r10);
    return `${e10}${n10 ? `?${n10}` : ""}${s10 ? `#${s10}` : ""}`;
  }
  function ix(e10) {
    return ib(e10).base;
  }
  function iw(e10) {
    return ib(e10).params;
  }
  function i_(e10) {
    return ib(e10).location;
  }
  function iA(e10, t10) {
    return iv(ix(e10), iw(e10), t10);
  }
  let iO = ig({ scheme: "builtin", name: "sources" }), iS = "opened";
  function iI(e10) {
    return `${e10.type}|${e10.id}`;
  }
  let iR = /^[a-z0-9][a-z0-9-]*$/, iE = /^[a-f0-9]{8,64}$/;
  function ik(e10, t10) {
    if (t10) {
      if ("deferred" === t10.source) {
        if (0 !== t10.values.length) return;
        if (void 0 === e10.preferredAnswer) return t10;
        t10 = { values: [e10.preferredAnswer], source: "picked" };
      }
      if ((e10.allowEmpty || 0 !== t10.values.length) && ("media" !== e10.definition.kind || (function(e11, t11) {
        if ("deferred" === t11.source) return 0 === t11.values.length;
        let r10 = t11.values, n10 = "picked" === t11.source && !!e11.folderIds?.length;
        return ("picked" === t11.source || "chat" === t11.source) && r10.length <= (false === e11.multiple ? 1 : n10 ? 1 / 0 : e11.options.length) && new Set(r10).size === r10.length && r10.every((t12) => n10 ? t12.length <= 256 && /^gamma:media:[A-Za-z0-9_-]+(?![\s\S])/.test(t12) : e11.options.some((e12) => e12.ref === t12));
      })(e10.definition, t10))) return t10;
    }
  }
  function iT(e10, t10, r10) {
    var n10, s10;
    let i2 = e10.ui.form, a2 = i2?.schema.questions.find((e11) => e11.id === t10);
    if (!i2 || !a2) return;
    let o2 = ik(a2, r10);
    o2 && (i2.answers[t10] = { values: [...o2.values], ...o2.displayValues ? { displayValues: [...o2.displayValues] } : {}, source: (n10 = i2.answers[t10], "written" === (s10 = o2).source && n10?.source === "chat" && n10.values.length === s10.values.length && n10.values.every((e11, t11) => e11 === s10.values[t11])) ? "chat" : o2.source });
  }
  function iP(e10, t10) {
    let r10 = /* @__PURE__ */ new Map();
    for (let n10 of e10.schema.questions) {
      let s10 = n10.showWhen;
      if (s10) {
        let t11 = e10.schema.questions.find((e11) => e11.id === s10.questionId), i2 = true === r10.get(s10.questionId), a2 = t11 && i2 ? (function(e11, t12) {
          let r11 = /* @__PURE__ */ new Set(), n11 = e11.definition;
          if (!(t12 = ik(e11, t12)) || "text" !== n11.kind && "number" !== n11.kind) return r11;
          for (let e12 of "number" === n11.kind ? n11.options.map((e13) => ({ id: e13.id, canonical: String(e13.value) })) : n11.options.map((e13) => ({ id: e13.id, canonical: e13.text }))) void 0 !== e12.id && t12.values.includes(e12.canonical) && r11.add(e12.id);
          return r11;
        })(t11, e10.answers[s10.questionId]) : /* @__PURE__ */ new Set();
        r10.set(n10.id, i2 && s10.optionIds.some((e11) => a2.has(e11)));
      } else r10.set(n10.id, true);
      if (n10.id === t10) return true === r10.get(t10);
    }
    return false;
  }
  function iM() {
    let e10 = new Uint8Array(8);
    crypto.getRandomValues(e10);
    let t10 = "";
    for (let r10 of e10) t10 += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[r10 % 62];
    return t10;
  }
  function iN(e10) {
    return e10.id ?? e10.ref;
  }
  function iC(e10) {
    let t10 = e10.activeTab;
    if (t10) return e10.tabs.find((e11) => iN(e11) === t10) ?? e10.tabs.find((e11) => e11.ref === t10);
  }
  function iL(e10) {
    return "string" == typeof e10?.ref && e10.ref.length > 0;
  }
  function iU(e10, t10) {
    let r10 = im(e10), n10 = im(t10);
    return ii(r10) && ii(n10) && r10.fileId === n10.fileId;
  }
  function iX(e10) {
    let t10 = void 0 !== e10.phase ? { phase: e10.phase } : {};
    return "pill" === e10.kind ? { kind: "pill", label: e10.label, ...void 0 !== e10.description ? { description: e10.description } : {}, ...void 0 !== e10.icon ? { icon: e10.icon } : {}, ...t10 } : { kind: "plain", ...t10 };
  }
  e.s(["$", 0, function(e10, t10, r10) {
    for (let n10 of e10) {
      let e11 = n10.tabs.find((e12) => iN(e12) === t10);
      if (e11) return e11.label = r10, e11;
    }
  }, "A", 0, is, "B", 0, iU, "C", 0, function(e10, t10, r10 = {}) {
    let n10 = e10.ui.form;
    if (n10) {
      if (r10.deferUnresolved) for (let t11 of n10.schema.questions) iP(n10, t11.id) && !ik(t11, n10.answers[t11.id]) && iT(e10, t11.id, { values: [], source: "deferred" });
      void 0 !== n10.active && delete n10.active, n10.status = t10;
    }
  }, "Ct", 0, es, "D", 0, ir, "Dt", 0, function(e10) {
    return er(e10) && "gamma.userSkills" === e10.customType;
  }, "E", 0, s8, "Et", 0, "gamma.userSkills", "F", 0, function(e10) {
    return e10?.scheme === "gamma" && "folder" === e10.entity;
  }, "G", 0, (e10) => {
    if (!Array.isArray(e10) || e10.length > 2e3) return "unavailable";
    let t10 = e10.filter((e11) => "string" == typeof e11 && e11.length > 0);
    return t10.length === e10.length && new Set(t10).size === t10.length ? t10 : "unavailable";
  }, "H", 0, function(e10) {
    return /^session:[^:]+:ui$/.test(e10);
  }, "I", 0, function(e10) {
    return e10?.scheme === "gamma" && "icon" === e10.entity;
  }, "J", 0, im, "K", 0, function(e10, t10) {
    if (!iL(t10)) throw Error("Cannot open a tab without a ref");
    for (let t11 = e10.tabs.length - 1; t11 >= 0; t11--) iL(e10.tabs[t11]) || e10.tabs.splice(t11, 1);
    let r10 = e10.tabs.find((e11) => ix(e11.ref) === ix(t10.ref));
    if (r10) {
      (Object.keys(iw(t10.ref)).length > 0 || Object.keys(i_(t10.ref)).length > 0) && (r10.ref = t10.ref);
      let n11 = { ...r10, id: iN(r10) };
      return e10.activeTab = n11.id, n11;
    }
    let n10 = { id: t10.id ?? iM(), ref: t10.ref, label: t10.label };
    return e10.tabs.push(n10), e10.activeTab = n10.id, n10;
  }, "L", 0, function(e10) {
    return e10?.scheme === "gamma" && "media" === e10.entity;
  }, "M", 0, function(e10) {
    return /^session:[^:]+:agent$/.test(e10);
  }, "N", 0, function(e10) {
    if ("string" != typeof e10) return false;
    let t10 = e10.lastIndexOf("-");
    if (t10 < 1) return false;
    let r10 = e10.slice(0, t10), n10 = e10.slice(t10 + 1);
    return "string" == typeof r10 && iR.test(r10) && iE.test(n10);
  }, "O", 0, it, "Ot", 0, function(e10) {
    if (void 0 === e10) return [];
    if (!Array.isArray(e10) || e10.some((e11) => "string" != typeof e11 || !en.test(e11))) throw new ei("invalid_skills", "Selected skills must be valid skill IDs.");
    let t10 = [...new Set(e10)];
    if (t10.length > 10) throw new ei("too_many_skills", "Select at most 10 skills.");
    return t10;
  }, "P", 0, ii, "Q", 0, iw, "R", 0, function(e10) {
    return e10?.scheme === "gamma" && "skill" === e10.entity;
  }, "S", 0, function(e10, t10 = 0) {
    let r10 = Math.min(Math.max(t10, 0), 2);
    e10.ui.panes ??= [];
    let n10 = e10.ui.panes;
    for (; n10.length <= r10; ) n10.push({ tabs: [] });
    return n10[r10];
  }, "St", 0, nT, "T", 0, ig, "Tt", 0, ei, "U", 0, iM, "V", 0, ip, "W", 0, function(e10) {
    if (e10.mobileStackState) return e10.mobileStackState;
    let t10 = e10.panes?.[0];
    return t10 && iC(t10) ? "filePane" : "chat";
  }, "X", 0, function(e10, t10, r10 = Date.now()) {
    if (!iL({ ref: t10 })) return;
    let n10 = im(t10)?.scheme;
    if ("form" === n10 || "builtin" === n10) return;
    e10.ui.recentlyViewed ??= [];
    let s10 = e10.ui.recentlyViewed, i2 = ix(t10);
    for (let e11 = s10.length - 1; e11 >= 0; e11--) iL(s10[e11]) && ix(s10[e11].ref) !== i2 || s10.splice(e11, 1);
    for (s10.push({ ref: t10, at: r10 }); s10.length > 20; ) {
      let e11 = 0;
      for (let t11 = 1; t11 < s10.length; t11++) s10[t11].at < s10[e11].at && (e11 = t11);
      s10.splice(e11, 1);
    }
  }, "Y", 0, function(e10) {
    for (let t10 = e10.length - 1; t10 >= 0; t10--) 0 === e10[t10].tabs.length && e10.length > 1 && e10.splice(t10, 1);
  }, "Z", 0, i_, "_", 0, function(e10, t10, r10) {
    let n10 = e10.ui._activityIndicators;
    if (!n10) return false;
    let s10 = iI(t10), i2 = n10[s10];
    return void 0 !== i2 && (r10?.onlyIfOrigin === void 0 || i2.origin === r10.onlyIfOrigin) && (delete n10[s10], true);
  }, "_t", 0, (e10) => `session:${e10}:ui`, "a", 0, 2e3, "at", 0, function(e10, t10) {
    let r10 = iX(t10.indicator);
    e10.ui._activityIndicators ??= {}, e10.ui._activityIndicators[iI(t10.target)] = { target: { type: t10.target.type, id: t10.target.id }, origin: t10.origin, ...void 0 !== t10.lifecycle ? { lifecycle: t10.lifecycle } : {}, indicator: r10 };
  }, "b", 0, iX, "bt", 0, function(...e10) {
    let [t10, r10, n10] = tn(e10, { 3: (e11, t11, r11) => [e11, t11, r11], 2: (e11, t11) => [{}, e11, t11] });
    return (function(...e11) {
      let t11, [r11, n11, s10] = tn(e11, { 3: (e12, t12, r12) => [e12, t12, r12], 2: (e12, t12) => [{}, e12, t12] });
      return s9((t11 = nX(n11) && nD(n11) ? nQ(n11.$id, nK).href : nK, { context: r11, schema: n11, lexicalSchema: n11, lexicalBase: t11, resourceBase: t11, referenceBase: t11, ids: [], useResourceBaseForReference: true, recursiveAnchor: void 0, dynamicAnchors: [], resourceEntries: /* @__PURE__ */ new Map(), pendingResource: true, enteredResource: false }), new nV(), n11, s10);
    })(t10, r10, n10);
  }, "c", 0, iS, "ct", 0, iT, "d", 0, s6, "dt", 0, function(e10, t10) {
    e10.ui.form = { ...t10, schema: { ...t10.schema, questions: t10.schema.questions.map((e11) => ({ ...e11, ...e11.showWhen ? { showWhen: { questionId: e11.showWhen.questionId, optionIds: [...e11.showWhen.optionIds] } } : {}, definition: (function(e12) {
      switch (e12.kind) {
        case "text":
          return { ...e12, ...e12.multiple && "object" == typeof e12.multiple ? { multiple: true } : {}, options: e12.options.map((e13) => ({ ...e13 })) };
        case "number":
          return { ...e12, ...e12.freeform ? { freeform: { ...e12.freeform } } : {}, options: e12.options.map((e13) => ({ ...e13 })) };
        case "template":
          return { ...e12, ...e12.theming ? { theming: { ...e12.theming } } : {}, options: e12.options.map((e13) => ({ ...e13 })) };
        case "media":
          return { ...e12, ...e12.folderIds ? { folderIds: [...e12.folderIds] } : {}, options: e12.options.map((e13) => ({ ...e13 })) };
        case "imageModel":
          return { ...e12 };
      }
    })(e11.definition) })) }, answers: Object.fromEntries(Object.entries(t10.answers).map(([e11, t11]) => [e11, { values: [...t11.values], ...t11.displayValues ? { displayValues: [...t11.displayValues] } : {}, source: t11.source }])) };
  }, "et", 0, function(e10, t10, r10) {
    for (let n10 of e10) {
      let e11 = n10.tabs.find((e12) => iN(e12) === t10);
      if (!e11) continue;
      let s10 = ix(r10);
      if (ix(e11.ref) !== s10) {
        if (!iU(e11.ref, r10)) return;
        let t11 = iN(e11);
        e11.id ??= t11;
        let i2 = iC(n10);
        i2 && (iN(i2) === t11 || ix(i2.ref) === s10) && n10.activeTab !== t11 && (n10.activeTab = t11);
        for (let e12 = n10.tabs.length - 1; e12 >= 0; e12 -= 1) {
          let r11 = n10.tabs[e12];
          iN(r11) !== t11 && ix(r11.ref) === s10 && n10.tabs.splice(e12, 1);
        }
      }
      return e11.ref = r10, e11;
    }
  }, "f", 0, ia, "ft", 0, function(e10, t10) {
    let r10 = t10.slice(0, 5).map((e11) => ({ title: e11.title, description: e11.description }));
    eP(r10, e10.ui.voiceSummary ?? []) || (e10.ui.voiceSummary = r10);
  }, "g", 0, ix, "gt", 0, iN, "h", 0, (e10) => `session:${e10}:agent`, "ht", 0, function(e10) {
    let t10 = e10.ui._activityIndicators;
    if (!t10) return 0;
    let r10 = /* @__PURE__ */ new Set();
    for (let t11 of e10.ui.panes ?? []) for (let e11 of t11.tabs) r10.add(iN(e11));
    let n10 = 0;
    for (let e11 of Object.keys(t10)) {
      let s10 = t10[e11], i2 = "tab" === s10.target.type && !r10.has(s10.target.id);
      ("turn" === s10.lifecycle || i2) && (delete t10[e11], n10++);
    }
    return n10;
  }, "i", 0, 200, "it", 0, function(e10) {
    return e10.slice(8, -3);
  }, "j", 0, s7, "k", 0, ie, "kt", 0, er, "l", 0, 20, "lt", 0, function(e10, t10) {
    e10.ui.mobileStackState = t10;
  }, "m", 0, iI, "mt", 0, function(e10) {
    return e10 ? iA(iO, { [iS]: e10 }) : iO;
  }, "n", 0, id, "nt", 0, function(e10, t10) {
    return e10.kind === t10.kind && e10.phase === t10.phase && ("plain" === e10.kind || "plain" === t10.kind || e10.label === t10.label && e10.description === t10.description && e10.icon === t10.icon);
  }, "o", 0, 3, "ot", 0, function(e10, t10, r10) {
    if (!t10) return;
    e10.ui.expandedDirs ??= [];
    let n10 = e10.ui.expandedDirs, s10 = n10.indexOf(t10);
    r10 && -1 === s10 ? n10.push(t10) : r10 || -1 === s10 || n10.splice(s10, 1);
  }, "p", 0, iC, "pt", 0, function(e10, t10) {
    e10.ui.viewableFiles = t10.map((e11) => ({ ...e11 }));
  }, "q", 0, function(e10) {
    return e10.opened ?? null;
  }, "r", 0, s5, "rt", 0, function(e10) {
    return e10.slice(8, -6);
  }, "s", 0, 262144e3, "st", 0, function(e10, t10) {
    let r10 = e10.ui.form;
    !r10 || (!t10 || r10.schema.questions.some((e11) => e11.id === t10)) && (t10 ? r10.active = t10 : void 0 !== r10.active && delete r10.active);
  }, "t", 0, 1, "tt", 0, ik, "u", 0, iO, "ut", 0, function(e10, t10) {
    e10.ui.cta = { id: t10.id, label: t10.label, message: t10.message };
  }, "v", 0, function(e10) {
    void 0 !== e10.ui.cta && delete e10.ui.cta;
  }, "vt", 0, iA, "w", 0, function(e10) {
    let t10 = e10.schema.questions.filter((t11) => iP(e10, t11.id));
    return { answered: t10.filter((t11) => ik(t11, e10.answers[t11.id])).length, total: t10.length };
  }, "wt", 0, 10, "x", 0, function() {
    return et({ ui: {} });
  }, "xt", 0, "board_changed", "y", 0, function(e10, t10, r10) {
    let n10 = e10[t10];
    if (!n10) return false;
    let s10 = n10.tabs.findIndex((e11) => ix(e11.ref) === ix(r10));
    if (-1 === s10) return false;
    let i2 = n10.tabs[s10], a2 = iC(n10) === i2;
    if (n10.tabs.splice(s10, 1), a2) {
      let e11 = n10.tabs[n10.tabs.length - 1];
      n10.activeTab = e11 ? iN(e11) : "";
    }
    return 0 === n10.tabs.length && e10.length > 1 && e10.splice(t10, 1), true;
  }, "yt", 0, function(e10, t10) {
    return iv(ix(e10), t10, i_(e10));
  }, "z", 0, function(e10) {
    return e10?.scheme === "gamma" && "template" === e10.entity;
  }], 692221);
  let i$ = /\suser-turn(?:[\s=]|$)/, iF = /^<system-reminder((?:\s[^>]*)?)>\s*([\s\S]*?)\s*<\/system-reminder>$/;
  function ij(e10) {
    let t10 = e10.indexOf("?"), r10 = t10 < 0 ? e10 : e10.slice(0, t10);
    if (!r10 || r10 !== r10.trim() || r10.includes("#")) throw Error("Invalid template reference");
    if (t10 < 0) return { base: r10 };
    let n10 = new URLSearchParams(e10.slice(t10 + 1));
    if (!n10.has("theme")) return { base: r10 };
    if (1 !== n10.getAll("theme").length) throw Error("A themed template reference requires exactly one theme parameter");
    let s10 = n10.get("theme");
    if (!s10.trim() || s10 !== s10.trim() || s10.includes("#")) throw Error("Invalid saved theme ID");
    return { base: r10, theme: s10 };
  }
  e.s(["a", 0, ij, "c", 0, function(e10) {
    let t10 = e10.result;
    if (t10) return "toolResult" === t10.role && t10.toolCallId && t10.toolName ? t10 : { role: "toolResult", toolCallId: e10.toolCallId, toolName: e10.toolName, content: Array.isArray(t10.content) ? t10.content : [], details: t10.details, isError: t10.isError ?? e10.isError ?? false, timestamp: "number" == typeof t10.timestamp ? t10.timestamp : Date.now() };
  }, "i", 0, function({ base: e10, theme: t10 }) {
    let r10 = ij(e10);
    if (r10.theme) throw Error("Expected an unthemed template base");
    if (void 0 === t10) return r10.base;
    let n10 = `${r10.base}?theme=${encodeURIComponent(t10)}`;
    return ij(n10), n10;
  }, "n", 0, function(e10) {
    return er(e10) && "gamma.sidecar" === e10.customType;
  }, "o", 0, iF, "r", 0, function(e10, t10) {
    return e10.brandBase ? { ok: true } : { ok: false, reason: "not-a-brand-base" };
  }, "s", 0, (e10) => {
    let t10 = e10.trim().match(iF);
    if (null === t10) return false;
    let [, r10, n10] = t10;
    return !i$.test(r10) && !n10.startsWith("The user attached files without a message");
  }, "t", 0, "gamma.sidecar"], 197490);
}, 852439, (e) => {
  "use strict";
  var t = e.i(692221);
  e.s(["a", 0, function(e2) {
    if ("object" != typeof e2 || null === e2 || "assistant" !== e2.role) return false;
    let t2 = e2.gammaRetryContext;
    return "object" == typeof t2 && null !== t2 && true === t2.superseded;
  }, "i", 0, function(e2) {
    return (0, t.kt)(e2) && "gamma.userAttachments" === e2.customType;
  }, "n", 0, function(e2) {
    return (0, t.kt)(e2) && "gamma.skillContext" === e2.customType;
  }, "o", 0, "gamma.hostActivity", "r", 0, "gamma.userAttachments", "s", 0, function(e2) {
    if (!(0, t.kt)(e2) || "gamma.hostActivity" !== e2.customType) return null;
    let r = e2.details;
    return "string" != typeof r?.id || "updateGamma" !== r.activity ? null : { activity: "updateGamma", id: r.id, ..."string" == typeof r.ref ? { ref: r.ref } : {}, ..."string" == typeof r.layoutSessionId ? { layoutSessionId: r.layoutSessionId } : {} };
  }, "t", 0, "gamma.skillContext"]);
}, 699383, (e) => {
  "use strict";
  var t = e.i(723844), r = e.i(408122), n = e.i(367792), s = e.i(702230), i = e.i(400340), a = e.i(103104), o = e.i(807912), l = e.i(107749);
  let u = (e2) => e2 && "object" == typeof e2 && !Array.isArray(e2) ? e2 : {}, c = (e2) => {
    let t2 = u(e2), r2 = u(t2.body), n2 = r2.reason ?? t2.reason, s2 = r2.limit ?? t2.limit, i2 = r2.actual ?? t2.actual;
    return { status: "number" == typeof t2.status ? t2.status : void 0, reason: "string" == typeof n2 ? n2 : void 0, limit: "number" == typeof s2 && Number.isSafeInteger(s2) && s2 > 0 ? s2 : void 0, actual: "number" == typeof i2 && Number.isSafeInteger(i2) && i2 > 0 ? i2 : void 0, body: t2.body };
  }, d = (e2, t2) => {
    if (e2 instanceof p) return e2.message;
    let { status: i2, reason: u2, limit: d2, actual: f2 } = c(e2);
    switch (u2) {
      case "skills_unsupported":
      case "invalid_skills":
      case "too_many_skills":
        return (0, l.C)(u2);
      case "upload_count_exceeded": {
        let e3 = d2 ?? o.y;
        return r.X._({ id: "5fhBFe", values: { count: e3 } });
      }
      case "upload_size_exceeded": {
        let e3 = (d2 ?? o.W) / 1048576;
        return r.X._({ id: "4VN5yu", values: { size: e3 } });
      }
      case "image_pixels_exceeded":
        return (0, o.d)({ actual: f2, limit: d2 });
      case "upload_metadata_too_large":
        return r.X._({ id: "ainRAj" });
      case "session_upload_quota_exceeded": {
        let e3 = (d2 ?? o.l) / 1073741824;
        return r.X._({ id: "hWxCLD", values: { size: e3 } });
      }
      case "session_upload_size_exceeded": {
        let e3 = Math.floor((d2 ?? o._) / 1048576);
        return r.X._({ id: "LACjl1", values: { size: e3 } });
      }
      case "upload_busy":
        return r.X._({ id: "bLtIFx" });
      case "upload_name_too_long":
        return r.X._({ id: "mh8YBt" });
      case "brand_unavailable":
        return r.X._({ id: "WpqsyZ" });
      case "supergamma_unavailable":
        return "Supergamma isn't enabled for your account. Switch HTML to Artifact, or ask for the harnessSupergamma flag.";
    }
    switch (i2) {
      case 401:
        return r.X._({ id: "htdzCx" });
      case 403:
        return r.X._({ id: "41ag2y" });
      case 429:
        return r.X._({ id: "KZ4fTN" });
      case 413:
        return r.X._({ id: "UPoagv" });
    }
    if ("send" !== t2 && void 0 === i2 && (0, s.T)(e2)) {
      let e3 = new URL(n.S.API_HOST).host;
      return "create" === t2 ? r.X._({ id: "2BsUvK", values: { GAMMA_PROPER_NOUN: a.Wk, apiHost: e3 } }) : r.X._({ id: "64-XVK", values: { GAMMA_PROPER_NOUN: a.Wk, apiHost: e3 } });
    }
    switch (t2) {
      case "create":
        return r.X._({ id: "JffuX0" });
      case "upload":
        return r.X._({ id: "iFYp4t" });
      case "send":
        if (404 === i2) return r.X._({ id: "UGqsxZ" });
        return r.X._({ id: "GVpwVf" });
    }
  };
  class p extends Error {
    operation;
    status;
    reason;
    body;
    constructor(e2, t2) {
      super(d(e2, t2), { cause: e2 }), this.operation = t2, this.name = "LocalizedAgentRequestError";
      let r2 = c(e2);
      this.status = r2.status, this.reason = r2.reason, this.body = r2.body;
    }
  }
  let f = async (e2, t2) => {
    let r2 = await i.t.fromResponse(e2);
    return r2.message = d(r2, t2), r2;
  };
  e.s(["Q", 0, d, "k", 0, f, "o", 0, (e2, r2) => e2 instanceof t.s ? "insufficient_credits" === u(e2.body).code ? r2 : d(e2, "send") : e2 instanceof Error ? e2.message : String(e2), "w", 0, (e2) => "brand_unavailable" === c(e2).reason, "h", 0, (e2) => "upload_busy" === c(e2).reason, "m", 0, (e2) => "upload_not_found" === c(e2).reason, "n", 0, (e2, t2) => new p(e2, t2), "r", 0, (e2) => e2 instanceof p && "create" === e2.operation ? e2.cause : e2]);
}, 951895, (e) => {
  "use strict";
  var t = e.i(926660), r = e.i(367792);
  e.i(144786);
  var n = e.i(275316);
  let s = (0, t.f)(4), i = /^[A-Za-z0-9_-]{1,256}\.[A-Za-z0-9_-]{1,4096}\.[A-Za-z0-9_-]{1,1024}$/, a = { pdf: "application/pdf", md: "text/markdown", markdown: "text/markdown" }, o = (e2) => {
    let t2 = e2.type.split(";")[0].trim().toLowerCase();
    return t2 && "application/octet-stream" !== t2 ? t2 : a[/\.([^.]+)$/.exec(e2.name)?.[1].toLowerCase() ?? ""] ?? t2;
  }, l = { "application/pdf": async (e2, t2, n2) => {
    let s2, a2 = new FormData();
    a2.set("workspaceId", t2), a2.set("file", e2.slice(0, e2.size, "application/pdf"), e2.name);
    try {
      let e3 = await fetch(`${r.S.API_HOST}/harness-sessions/uploads`, { method: "POST", credentials: "include", body: a2, signal: n2 });
      if (!e3.ok) return [];
      s2 = await e3.json();
    } catch {
      return [];
    }
    return s2 && "object" == typeof s2 && "processing" in s2 && Array.isArray(s2.processing) ? s2.processing.flatMap((e3) => e3 && "object" == typeof e3 && "extract" === e3.purpose && "string" == typeof e3.jobId && i.test(e3.jobId) && "string" == typeof e3.label && e3.label.trim() ? [{ purpose: "extract", jobId: e3.jobId, label: e3.label }] : []) : [];
  } }, u = (e2, t2) => {
    if (t2 && n.h.get("harnessEagerPdfExtraction")) for (let r2 of e2) {
      if ("file" !== r2.kind) continue;
      let e3 = l[o(r2.file)];
      if (!e3 || r2.file.size > 104857600 || r2.processing?.workspaceId === t2 && r2.processing.file === r2.file) continue;
      r2.processing?.abort?.abort();
      let n2 = r2.file, i2 = new AbortController(), a2 = AbortSignal.any([i2.signal, AbortSignal.timeout(13e4)]);
      r2.processing = { workspaceId: t2, file: n2, abort: i2, started: s(() => a2.aborted ? [] : e3(n2, t2, a2)).catch(() => []) };
    }
  }, c = async (e2, t2) => {
    u(e2, t2);
    let r2 = e2.filter((e3) => "file" === e3.kind);
    return (await Promise.all(r2.map(async (e3, r3) => {
      let n2 = e3.processing;
      return n2 && n2.workspaceId === t2 && n2.file === e3.file ? (await n2.started).map((e4) => ({ ...e4, fileIndex: r3 })) : [];
    }))).flat();
  };
  e.s(["d", 0, c, "k", 0, (e2) => {
    for (let t2 of e2) "file" === t2.kind && t2.processing?.abort?.abort();
  }, "C", 0, o, "T", 0, u]);
}, 807912, (e) => {
  "use strict";
  var t = e.i(408122);
  let r = 5e7;
  e.s(["_", 0, 1048576e3, "w", 0, r, "l", 0, 1073741824, "y", 0, 50, "W", 0, 262144e3, "d", 0, ({ actual: e2, limit: n = r } = {}) => {
    let s = n / 1e6;
    if (void 0 === e2) return t.X._({ id: "b41gUb", values: { maximum: s } });
    let i = Math.ceil(e2 / 1e6);
    return t.X._({ id: "FapBAQ", values: { megapixels: i, maximum: s } });
  }, "B", 0, (e2) => {
    let r2 = e2.length;
    if (r2 > 50) return t.X._({ id: "Zos2-D", values: { count: r2 } });
    let n = e2.reduce((e3, t2) => e3 + t2.size, 0);
    if (n > 262144e3) {
      let e3 = Math.ceil(n / 1048576);
      return t.X._({ id: "vSzvcb", values: { size: e3 } });
    }
    return null;
  }]);
}, 990820, (e) => {
  "use strict";
  var t = e.i(367792), r = e.i(702230), n = e.i(934360), s = e.i(400340), i = e.i(699383), a = e.i(951895), o = e.i(807912), l = e.i(498402);
  async function u(e2, r2, s2) {
    return (0, n.p)((i2) => (0, n.j)(`${t.S.API_HOST}/harness-sessions/${encodeURIComponent(e2)}/connector-approvals?${new URLSearchParams({ workspaceId: r2, ...i2 ? { after: i2 } : {} })}`, { signal: s2 }));
  }
  let c = (e2 = "") => `${t.S.API_HOST}/harness-sessions${e2}`, d = (e2, r2 = false) => `${t.S.API_HOST}/harness-sessions/${encodeURIComponent(e2)}${r2 ? "/preview" : ""}/api`, p = async (e2) => {
    let t2 = await fetch(c(`/${encodeURIComponent(e2)}/transcript/raw`), { credentials: "include" });
    if (!t2.ok) throw await h(t2);
    let r2 = await t2.blob(), n2 = URL.createObjectURL(r2), s2 = document.createElement("a");
    s2.href = n2, s2.download = `${e2}.jsonl`, s2.click(), URL.revokeObjectURL(n2);
  }, f = async (e2, t2) => {
    let r2 = await fetch(c(`/${encodeURIComponent(e2)}/file-provenance`), { credentials: "include", signal: t2 });
    if (!r2.ok) throw await h(r2);
    let { files: n2 } = await r2.json();
    return n2;
  }, m = async (e2, t2) => {
    let n2 = await (0, r.D)(c(`/for-file?fileId=${encodeURIComponent(e2)}`), { credentials: "include", signal: t2 });
    if (!n2.ok) throw await h(n2);
    let { session: s2 } = await n2.json();
    return s2;
  }, g = async (e2, t2) => {
    let r2 = await fetch(c(`/${encodeURIComponent(e2)}/preview`), { credentials: "include", signal: t2 });
    if (!r2.ok) throw await h(r2);
    return await r2.json();
  }, h = async (e2) => {
    let t2 = await s.t.fromResponse(e2), r2 = t2.body, n2 = y(r2?.message) ?? y(r2?.error);
    return t2.message = n2 ? `(${e2.status}) ${n2}` : `Harness request failed (${e2.status})`, t2;
  }, y = (e2) => {
    if ("string" == typeof e2 && e2.length > 0) return e2;
    if (Array.isArray(e2)) {
      let t2 = e2.filter((e3) => "string" == typeof e3);
      return t2.length > 0 ? t2.join("; ") : null;
    }
    return null;
  }, b = { retryOnNetworkError: true, isRetryableStatus: () => false }, v = (e2, t2, n2) => (n2 ? (0, r.D)(e2, t2, b) : fetch(e2, t2)).catch((e3) => {
    throw (0, i.n)(e3, "create");
  }), x = async (e2, t2, r2, n2, s2 = true) => {
    let a2 = { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", ...r2 }, body: JSON.stringify(t2) }, o2 = "create" === n2 ? await v(e2, a2, s2) : await fetch(e2, a2);
    if (!o2.ok) throw await ("create" === n2 ? (0, i.k)(o2, "create") : h(o2));
    return await o2.json();
  }, w = (e2) => {
    let t2 = l.w.get();
    return !t2 || t2.expiresAt <= Date.now() ? {} : { snapshot: t2.template, target: `cubesandbox:${t2.slot}`, ..."create" === e2 ? { provider: "cubesandbox" } : {} };
  }, _ = async ({ origin: e2 = "generate", files: t2, staged: r2, sourceProcessing: n2, modelConfig: s2, powerLevel: l2, clientContext: u2, traceparent: d2, datadogTraceHeaders: p2, ...f2 }) => {
    let m2 = d2 || p2 ? { ...d2 ? { "aijsx-traceparent": d2 } : {}, ...p2 } : void 0;
    if (!t2 || 0 === t2.length) return x(c(), { ...f2, origin: e2, ...w("create"), ...s2 ? { modelConfig: s2 } : {}, ...l2 ? { powerLevel: l2 } : {}, ...u2 ? { clientContext: u2 } : {} }, m2, "create");
    let g2 = (0, o.B)(t2);
    if (g2) throw Error(g2);
    let h2 = r2 ?? { inline: t2, stored: [] };
    if (0 === h2.inline.length) return x(c(), { ...f2, origin: e2, ...w("create"), hostedSourceUploads: h2.stored, ...n2?.length ? { sourceProcessing: n2 } : {}, ...s2 ? { modelConfig: s2 } : {}, ...l2 ? { powerLevel: l2 } : {}, ...u2 ? { clientContext: u2 } : {} }, m2, "create", false);
    let y2 = new FormData();
    for (let [t3, r3] of (y2.set("workspaceId", f2.workspaceId), y2.set("firstPrompt", f2.firstPrompt), y2.set("origin", e2), f2.size && y2.set("size", f2.size), Object.entries(w("create")))) y2.set(t3, r3);
    f2.clientInstructions && y2.set("clientInstructions", f2.clientInstructions), f2.entryTask && y2.set("entryTask", f2.entryTask), f2.profile && y2.set("profile", f2.profile), f2.userAttachments && y2.set("userAttachments", JSON.stringify(f2.userAttachments)), f2.skillIds?.length && y2.set("skillIds", JSON.stringify(f2.skillIds)), f2.anchorFileId && y2.set("anchorFileId", f2.anchorFileId), f2.brandId && y2.set("brandId", f2.brandId), s2 && y2.set("modelConfig", JSON.stringify(s2)), l2 && y2.set("powerLevel", l2), u2 && y2.set("clientContext", JSON.stringify(u2)), h2.stored.length > 0 && y2.set("hostedSourceUploads", JSON.stringify(h2.stored)), y2.set("initialPayloadBytes", String(h2.inline.reduce((e3, t3) => e3 + t3.size, 0))), y2.set("initialPayloadFileCount", String(h2.inline.length)), n2?.length && y2.set("sourceProcessing", JSON.stringify(n2)), h2.inline.forEach((e3) => {
      let t3 = (0, a.C)(e3);
      y2.append("files", e3.type === t3 ? e3 : e3.slice(0, e3.size, t3), e3.name);
    });
    let b2 = c(), _2 = await v(b2, { method: "POST", credentials: "include", ...m2 ? { headers: m2 } : {}, body: y2 }, 0 === h2.stored.length);
    if (!_2.ok) throw await (0, i.k)(_2, "create");
    return await _2.json();
  }, A = async (e2) => {
    let t2 = await fetch(c(`/${e2.harnessSessionId}/hosted-source-uploads`), { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ uploads: e2.uploads, ...e2.sourceProcessing?.length ? { sourceProcessing: e2.sourceProcessing } : {}, ...e2.inline ? { inline: e2.inline } : {} }) });
    if (!t2.ok) throw await (0, i.k)(t2, "upload");
    return (await t2.json()).files;
  }, O = async (e2) => {
    await fetch(`${d(e2)}/sessions/${encodeURIComponent(e2)}/prepare`, { method: "POST", credentials: "include" });
  }, S = async (e2) => {
    let t2 = await fetch(c(`/${encodeURIComponent(e2.harnessSessionId)}`), { method: "DELETE", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceId: e2.workspaceId }) });
    if (!t2.ok) throw Error(`Failed to delete harness session (${t2.status})`);
  }, I = async (e2, t2 = {}) => {
    let r2 = new URLSearchParams({ workspaceId: e2 });
    t2.archived && r2.set("archived", "true");
    let n2 = await fetch(`${c()}?${r2.toString()}`, { credentials: "include" });
    if (!n2.ok) throw Error(`Failed to list harness sessions (${n2.status})`);
    let { sessions: s2 } = await n2.json();
    return s2;
  };
  class R extends Error {
    status;
    retryAfterMs;
    constructor(e2, t2) {
      super(`Failed to fetch harness liveness (${e2})`), this.status = e2, this.retryAfterMs = t2, this.name = "HarnessLivenessError";
    }
  }
  let E = async (e2) => {
    let t2 = await fetch(`${c("/liveness")}?workspaceId=${encodeURIComponent(e2)}`, { credentials: "include" });
    if (!t2.ok) throw new R(t2.status, ((e3) => {
      if (null === e3) return;
      let t3 = e3.trim();
      if ("" === t3) return;
      if (/^\d+$/.test(t3)) return 1e3 * Number(t3);
      let r3 = Date.parse(t3);
      if (!Number.isNaN(r3)) return Math.max(0, r3 - Date.now());
    })(t2.headers.get("retry-after")));
    let { liveness: r2 } = await t2.json();
    return r2;
  };
  e.s(["v", 0, R, "I", 0, A, "m", 0, (e2) => x(c(`/${encodeURIComponent(e2.harnessSessionId)}/archive`), { workspaceId: e2.workspaceId }), "E", 0, c, "T", 0, _, "R", 0, S, "u", 0, p, "x", 0, u, "H", 0, f, "g", 0, m, "Z", 0, E, "y", 0, g, "J", 0, d, "Y", 0, (e2, { frozenWindow: t2 = false } = {}) => {
    let r2 = new URLSearchParams({ query: `@harness_session_id:${e2}` });
    if (t2) {
      let e3 = Date.now();
      r2.set("start", String(e3 - 36e5)), r2.set("end", String(e3)), r2.set("paused", "true"), r2.set("historicalData", "true");
    }
    return `https://app.datadoghq.com/apm/traces?${r2.toString()}`;
  }, "C", 0, I, "t", 0, O, "K", 0, (e2, t2 = {}) => {
    fetch(c("/prewarm"), { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceId: e2, ...t2 }) }).catch(() => void 0);
  }, "P", 0, (e2) => (0, s.m)(c(`/${e2.harnessSessionId}/resume`), { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workspaceId: e2.workspaceId, ...w("resume") }), signal: e2.signal }, { parseResponse: (e3) => e3.json(), captureException: false, maxDuration: 12e4 }), "B", 0, (e2) => x(c(`/${encodeURIComponent(e2.harnessSessionId)}/stop`), { workspaceId: e2.workspaceId }), "V", 0, (e2) => x(c(`/${encodeURIComponent(e2.harnessSessionId)}/unarchive`), { workspaceId: e2.workspaceId })]);
}, 267153, (e) => {
  "use strict";
  e.i(144786);
  var t = e.i(849187);
  e.i(195305);
  var r = e.i(25747);
  let n = ["oh0vd6a866w1c8u"];
  e.s(["f", 0, ({ allowPartnerWorkspaces: e2 = false } = {}) => {
    let s = (0, t.S)("gamma5EmployeeTools"), { user: i, isGammaOrgUser: a } = (0, r.G)(), o = !!(e2 && i?.workspaceMemberships?.some((e3) => (0, r.k)(e3) && e3.workspace?.id && n.includes(e3.workspace.id)));
    return (a || o) && s;
  }]);
}, 96265, (e) => {
  "use strict";
  var t = e.i(297391);
  let r = ["off", "minimal", "low", "medium", "high", "xhigh"], n = { off: "Off", minimal: "Minimal", low: "Low", medium: "Medium", high: "High", xhigh: "Extra high" }, s = ["off", "minimal", "low", "medium", "high"], i = (e2, t2) => {
    let n2 = t2.find((t3) => t3.value === e2)?.defaultThinkingLevel, s2 = r.some((e3) => e3 === n2);
    return void 0 !== n2 && s2 ? n2 : "medium";
  }, a = (e2) => t.G[e2]?.label(), o = /* @__PURE__ */ new Set(["flux-2-pro", "ideogram-v4"]), l = (e2, t2) => t2.has(e2.model) && !e2.isVideoModel && ("new" === e2.badge || o.has(e2.model)), u = (e2) => e2.flatMap((e3) => {
    let t2 = a(e3);
    return t2 ? [{ value: e3, label: t2 }] : [];
  }), c = (e2) => "object" == typeof e2 && null !== e2 && !Array.isArray(e2), d = (e2) => {
    if (!c(e2)) return;
    let t2 = {};
    "string" == typeof e2.model && (t2.model = e2.model);
    let n2 = r.find((t3) => t3 === e2.thinking);
    return n2 && (t2.thinking = n2), Object.keys(t2).length > 0 ? t2 : void 0;
  }, p = { anthropic: "Anthropic", openai: "OpenAI", zai: "Z.ai", moonshotai: "Moonshot AI", deepseek: "DeepSeek" }, f = (e2, t2) => {
    let r2 = new Map(t2.models.map((e3) => [e3.value, e3])), n2 = e2.model && !r2.has(e2.model) ? t2.defaultModel : e2.model, s2 = Object.fromEntries(Object.entries(e2.supportModels ?? {}).filter(([, e3]) => r2.has(e3))), i2 = Object.keys(s2).length > 0, a2 = Object.keys(e2.supportModels ?? {}).length, o2 = Object.keys(s2).length !== a2, l2 = n2 !== e2.model, c2 = false, d2 = {};
    for (let [t3, n3] of Object.entries(e2.subagentModels ?? {})) if (n3.model && !r2.has(n3.model)) {
      c2 = true;
      let { model: e3, ...r3 } = n3;
      Object.keys(r3).length > 0 && (d2[t3] = r3);
    } else d2[t3] = n3;
    let p2 = Object.keys(d2).length > 0, f2 = new Set(u(t2.imageModels).map((e3) => e3.value)), m = e2.imageModel && !f2.has(e2.imageModel) ? void 0 : e2.imageModel, g = m !== e2.imageModel;
    return l2 || o2 || c2 || g ? { ...e2, model: n2, supportModels: i2 ? s2 : void 0, subagentModels: p2 ? d2 : void 0, imageModel: m } : e2;
  };
  e.s(["v", 0, s, "Z", 0, ["compaction"], "M", 0, r, "f", 0, s, "r", 0, (e2) => {
    let t2 = a(e2);
    return t2 ? `Default (${t2})` : "Default";
  }, "$", 0, (e2, t2) => void 0 !== t2 && e2.includes(t2) ? a(t2) : void 0, "D", 0, u, "h", 0, (e2) => e2 && r.includes(e2) ? n[e2] : void 0, "E", 0, i, "A", 0, (e2, t2) => {
    let r2 = f(e2, t2), n2 = r2.model ?? t2.defaultModel;
    return { ...r2, model: n2, imageModel: r2.imageModel ?? t2.defaultImageModel, thinkingLevel: r2.thinkingLevel ?? i(n2, t2.models) };
  }, "i", 0, (e2) => [...new Set(e2.map((e3) => e3.provider))].map((t2) => ({ provider: t2, label: p[t2] ?? t2.charAt(0).toUpperCase() + t2.slice(1), options: e2.filter((e3) => e3.provider === t2).sort((e3, t3) => e3.label.localeCompare(t3.label)) })), "B", 0, a, "L", 0, l, "C", 0, (e2, r2) => {
    let n2 = t.G[e2];
    return !!n2 && l({ ...n2, model: e2 }, r2);
  }, "s", 0, f, "e", 0, (e2) => {
    let t2 = {};
    if (c(e2.subagentModels)) for (let [r2, n2] of Object.entries(e2.subagentModels)) {
      let e3 = d(n2);
      e3 && (t2[r2] = e3);
    }
    if (!t2.writer) {
      let r2 = d({ model: e2.writerModel, thinking: e2.writerThinking });
      r2 && (t2.writer = r2);
    }
    return Object.keys(t2).length > 0 ? t2 : void 0;
  }, "O", 0, (e2, t2) => ({ ...e2, imageModel: t2 }), "S", 0, (e2, t2, r2) => {
    let n2 = { ...e2.subagentModels?.[t2] };
    for (let [e3, t3] of Object.entries(r2)) void 0 === t3 ? delete n2[e3] : Object.assign(n2, { [e3]: t3 });
    let s2 = { ...e2.subagentModels };
    return Object.keys(n2).length > 0 ? s2[t2] = n2 : delete s2[t2], { ...e2, subagentModels: Object.keys(s2).length > 0 ? s2 : void 0 };
  }, "G", 0, (e2, t2, r2) => {
    let n2 = { ...e2.supportModels };
    r2 ? n2[t2] = r2 : delete n2[t2];
    let s2 = Object.keys(n2).length > 0;
    return { ...e2, supportModels: s2 ? n2 : void 0 };
  }]);
}, 134939, (e) => {
  "use strict";
  e.i(144786);
  var t = e.i(849187), r = e.i(25747);
  let n = ["low", "medium", "high", "custom"], s = ["low", "medium", "high"], i = (e2) => s.some((t2) => t2 === e2), a = ["high"];
  e.s(["J", 0, s, "S", 0, { low: { id: "Pqz0mh" }, medium: { id: "FwUL_r" }, high: { id: "OtOpdO" }, custom: { id: "Uwk72Q" } }, "d", 0, { low: { id: "B9gQS3" }, medium: { id: "GHOZfx" }, high: { id: "4JBfT2" }, custom: { id: "hC-rv1" } }, "N", 0, "low", "X", 0, "medium", "B", 0, { high: "agent_premium_models" }, "M", 0, i, "j", 0, (e2) => n.some((t2) => t2 === e2), "g", 0, (e2) => a.some((t2) => t2 === e2), "k", 0, () => {
    let { isGammaOrgUser: e2 } = (0, r.G)(), n2 = (0, t.S)("agentCustomModelPicker");
    return e2 || n2;
  }, "K", 0, () => {
    let e2 = (0, t.S)("agentModelPresets.default");
    return i(e2) ? e2 : "low";
  }]);
}, 498402, (e) => {
  "use strict";
  var t = e.i(191788), r = e.i(180939), n = e.i(267153), s = e.i(96265), i = e.i(134939), a = e.i(872563);
  let o = (0, a.K)({ key: "agents:debug:v1", defaultValue: false, parse: (e2) => "boolean" == typeof e2 ? e2 : void 0 }), l = ["blue", "green"], u = /^tpl-[0-9a-f]{24}$/, c = (e2) => {
    if ("object" != typeof e2 || null === e2) return null;
    let { template: t2, slot: r2, expiresAt: n2 } = e2;
    return "string" == typeof t2 && u.test(t2) && l.some((e3) => e3 === r2) && "number" == typeof n2 && n2 > Date.now() ? { template: t2, slot: r2, expiresAt: n2 } : null;
  }, d = (0, a.K)({ key: "agents:sandbox-template:v2", defaultValue: null, parse: c }), p = (0, a.K)({ key: "agents:effort-warning-seen:v1", defaultValue: false, parse: (e2) => "boolean" == typeof e2 ? e2 : void 0 }), f = (0, a.K)({ key: "agents:model-defaults:v1", defaultValue: {}, parse: (e2) => {
    if ("object" != typeof e2 || null === e2 || Array.isArray(e2)) return;
    let t2 = {};
    "string" == typeof e2.model && (t2.model = e2.model);
    let r2 = s.M.find((t3) => t3 === e2.thinkingLevel);
    r2 && (t2.thinkingLevel = r2);
    let n2 = (0, s.e)(e2);
    if (n2 && (t2.subagentModels = n2), "string" == typeof e2.imageModel && (t2.imageModel = e2.imageModel), e2.supportModels && "object" == typeof e2.supportModels) {
      let r3 = {};
      for (let t3 of s.Z) {
        let n3 = e2.supportModels[t3];
        "string" == typeof n3 && (r3[t3] = n3);
      }
      Object.keys(r3).length > 0 && (t2.supportModels = r3);
    }
    return t2;
  } }), m = (0, a.K)({ key: "agents:model-preset:v1", defaultValue: null, parse: (e2) => (0, i.j)(e2) ? e2 : void 0 }), g = () => ({ high: (0, r.m)(i.B.high) }), h = ({ storedPreset: e2, defaultPreset: t2, canUseCustomPreset: r2, premiumPresetAccess: n2 }) => {
    let s2 = e2 ?? t2, a2 = "custom" !== s2 || r2 ? s2 : t2;
    return (0, i.g)(a2) && !n2[a2] ? i.X : a2;
  }, y = () => [f.useValue(), f.set], b = (0, a.K)({ key: "agents:chat-hidden-by-session:v1", defaultValue: {}, parse: (e2) => {
    if (!("object" != typeof e2 || null === e2 || Array.isArray(e2))) return Object.fromEntries(Object.entries(e2).filter((e3) => "boolean" == typeof e3[1]));
  } }), v = (0, a.K)({ key: "agents:sources-opened:v1", defaultValue: {}, parse: (e2) => {
    if (!("object" != typeof e2 || null === e2 || Array.isArray(e2))) return Object.fromEntries(Object.entries(e2).filter((e3) => "string" == typeof e3[1]));
  } }), x = (e2, t2, r2) => {
    let n2 = { ...e2 };
    return (delete n2[t2], r2) ? Object.fromEntries(Object.entries({ ...n2, [t2]: true }).slice(-50)) : n2;
  };
  e.s(["o", 0, o, "g", 0, p, "_", 0, m, "u", 0, (e2, t2 = Date.now()) => Math.min(e2 && /^[0-9]{13}$/.test(e2) ? Number(e2) : t2, t2) + 864e5, "w", 0, d, "r", 0, b, "q", 0, c, "Q", 0, x, "p", 0, h, "Z", 0, ({ sessionId: e2, workspaceId: r2, sessionlessSetting: n2 }) => {
    let s2 = b.useValue(), i2 = n2.useValue();
    return [!(e2 ? s2[e2] ?? false : !!r2 && (i2[r2] ?? false)), (0, t.useCallback)((t2) => {
      e2 ? b.update((r3) => x(r3, e2, !t2)) : r2 && n2.update((e3) => {
        let n3 = { ...e3 };
        return t2 ? delete n3[r2] : n3[r2] = true, n3;
      });
    }, [e2, n2, r2])];
  }, "L", 0, () => {
    let e2 = (0, n.f)(), t2 = o.useValue();
    return !!e2 && t2;
  }, "E", 0, y, "v", 0, (e2) => {
    let [t2, r2] = [m.useValue(), m.set], n2 = (0, i.K)(), [s2] = y(), a2 = h({ storedPreset: t2, defaultPreset: n2, canUseCustomPreset: e2, premiumPresetAccess: g() });
    return { preset: a2, setPreset: r2, modelConfig: "custom" === a2 ? s2 : void 0 };
  }, "d", 0, g, "T", 0, (e2) => {
    let r2 = v.useValue();
    return [e2 ? r2[e2] ?? null : null, (0, t.useCallback)((t2) => {
      e2 && v.update((r3) => {
        let n2;
        return n2 = { ...r3 }, (delete n2[e2], null === t2) ? n2 : Object.fromEntries(Object.entries({ ...n2, [e2]: t2 }).slice(-50));
      });
    }, [e2])];
  }]);
}, 872563, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["K", 0, ({ key: e2, defaultValue: r, parse: n }) => {
    let s, i = /* @__PURE__ */ new Set(), a = () => (void 0 === s && (s = (() => {
      try {
        let t2 = window.localStorage.getItem(e2);
        if (null === t2) return r;
        return n(JSON.parse(t2)) ?? r;
      } catch {
        return r;
      }
    })()), s), o = () => {
      for (let e3 of i) e3();
    }, l = (t2) => {
      s = t2;
      try {
        window.localStorage.setItem(e2, JSON.stringify(t2));
      } catch {
      }
      o();
    }, u = (t2) => {
      t2.key === e2 && (s = void 0, o());
    }, c = (e3) => (0 === i.size && window.addEventListener("storage", u), i.add(e3), () => {
      i.delete(e3), 0 === i.size && window.removeEventListener("storage", u);
    });
    return { key: e2, get: a, set: l, update: (e3) => {
      l(e3(a()));
    }, subscribe: c, useValue: () => (0, t.useSyncExternalStore)(c, a, () => r) };
  }, "V", 0, (e2) => {
    let r = /* @__PURE__ */ new Set(), n = e2, s = (e3) => {
      for (let t2 of (n = e3, r)) t2();
    }, i = (e3) => (r.add(e3), () => {
      r.delete(e3);
    }), a = () => n;
    return { key: "memory", get: a, set: s, update: (e3) => s(e3(n)), subscribe: i, useValue: () => (0, t.useSyncExternalStore)(i, a, () => e2) };
  }]);
}, 107749, 724656, 314033, (e) => {
  "use strict";
  e.i(723844);
  var t = e.i(692221);
  e.s(["f", () => t.wt], 724656);
  var t = t, r = t, n = t;
  e.s(["f", () => n.Tt], 314033);
  var n = t, s = e.i(408122);
  let i = (e2 = []) => (0, r.Ot)(e2.map(({ skillId: e3 }) => e3)), a = (e2) => {
    switch (e2) {
      case "skills_unsupported":
        return s.X._({ id: "f_dM9t" });
      case "too_many_skills":
        return s.X._({ id: "jfAMdZ", values: { MAX_SELECTED_SKILLS: t.wt } });
      case "invalid_skills":
        return s.X._({ id: "e7SxWv" });
    }
  };
  e.s(["B", 0, (...e2) => [...new Map(e2.flat().map((e3) => [e3.skillId, e3])).values()], "z", 0, i, "O", 0, (e2) => {
    try {
      return i(e2), null;
    } catch (e3) {
      if (!(e3 instanceof n.Tt)) throw e3;
      return a(e3.reason);
    }
  }, "C", 0, a], 107749);
}, 702230, (e) => {
  "use strict";
  let t = { baseDelayMs: 1e3, maxDelayMs: 4e3 };
  function r(e2) {
    return e2 >= 500;
  }
  function n(e2) {
    if (!(e2 instanceof Error)) return false;
    let t2 = e2.message.toLowerCase();
    return t2.includes("failed to fetch") || t2.includes("load failed") || t2.includes("terminated") || t2.includes("networkerror") || t2.includes("network error");
  }
  function s(e2) {
    let { baseDelayMs: r2, maxDelayMs: n2 } = t;
    return Math.min(r2 * Math.pow(2, e2), n2) * (0.5 + Math.random());
  }
  function i(e2, t2) {
    return new Promise((r2, n2) => {
      if (t2?.aborted) return void n2(new DOMException("The operation was aborted.", "AbortError"));
      let s2 = setTimeout(() => {
        t2?.removeEventListener("abort", i2), r2();
      }, e2), i2 = () => {
        clearTimeout(s2), n2(new DOMException("The operation was aborted.", "AbortError"));
      };
      t2?.addEventListener("abort", i2, { once: true });
    });
  }
  async function a(e2, t2, o = {}) {
    let l, u, { retryOnNetworkError: c = true, isRetryableStatus: d = r } = o;
    for (let r2 = 0; r2 <= 2; r2++) {
      var p;
      if (p = t2?.signal, p?.aborted === true) throw new DOMException("The operation was aborted.", "AbortError");
      let a2 = r2 > 0 ? { ...t2, headers: { ...Object.fromEntries(new Headers(t2?.headers).entries()), "x-retry-attempt": String(r2) } } : t2;
      try {
        let n2 = await fetch(e2, a2);
        if (n2.ok || !d(n2.status)) return n2;
        u = n2, l = Error(`HTTP ${n2.status}`), r2 < 2 && (console.warn(`[fetchWithRetry] Retryable status ${n2.status}, attempt ${r2 + 1}/2`), await i(s(r2), t2?.signal));
      } catch (e3) {
        if (e3 instanceof DOMException && "AbortError" === e3.name || !c || !n(e3)) throw e3;
        l = e3, r2 < 2 && (console.warn(`[fetchWithRetry] Retryable network error, attempt ${r2 + 1}/2:`, e3.message), await i(s(r2), t2?.signal));
      }
    }
    if (u) return u;
    throw l;
  }
  e.s(["D", 0, a, "T", 0, n]);
}, 934360, (e) => {
  "use strict";
  var t, r, n, s, i = e.i(367792), a = e.i(974994), o = e.i(400340), l = e.i(275316), u = ((t = {}).AllowOnce = "allow_once", t.AlwaysAllow = "always_allow", t.Deny = "deny", t), c = ((r = {}).AlwaysAllowReadOnly = "always_allow_read_only", r), d = ((n = {}).Destructive = "destructive", n.AdminLocked = "admin_locked", n.ChangedContract = "changed_contract", n), p = ((s = {}).Agent = "agent", s.EditorChat = "editor_chat", s);
  async function f(e2) {
    let t2, r2 = [], n2 = /* @__PURE__ */ new Set();
    for (; ; ) {
      let s2 = await e2(t2);
      if (r2.push(...s2), s2.length < 100) return r2;
      if (t2 = s2[s2.length - 1].id, n2.has(t2)) throw Error("Approval recovery did not advance");
      n2.add(t2);
    }
  }
  async function m(e2, t2, r2) {
    return f((n2) => y(`${(0, a.R)("Buddy" === e2.agentName ? "buddy-chat" : "generator-v3-chat")}/ai/agent/mcp/approvals/list`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: r2, body: JSON.stringify({ ...e2, workspaceId: t2, after: n2 }) }));
  }
  async function g(e2, t2, r2) {
    return y(`${(0, a.R)("Buddy" === e2.agentName ? "buddy-chat" : "generator-v3-chat")}/ai/agent/mcp/approvals/resume`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: r2, body: JSON.stringify({ ...e2, workspaceId: t2.workspaceId, approvalId: t2.id, toolCallId: t2.toolCallId }) });
  }
  async function h(e2, t2) {
    await y(`${(0, a.R)("Buddy" === e2.agentName ? "buddy-chat" : "generator-v3-chat")}/ai/agent/mcp/approvals/cancel-session`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...e2, workspaceId: t2 }) });
  }
  async function y(e2, t2) {
    if (true !== l.h.get("mcpToolPermissionsEnabled")) throw Error("Connector approvals are unavailable");
    return (0, o.m)(e2, { ...t2, credentials: "include" }, { parseResponse: (e3) => e3.json(), captureException: false });
  }
  function b(e2) {
    return { workspaceId: e2.workspaceId, surface: e2.surface, sessionId: e2.sessionId, toolCallId: e2.toolCallId };
  }
  async function v(e2, t2) {
    return y(`${i.S.API_HOST}/mcp/approvals/${encodeURIComponent(e2.id)}?${new URLSearchParams(b(e2))}`, { signal: t2 });
  }
  async function x(e2, t2, r2) {
    return y(`${i.S.API_HOST}/mcp/approvals/${encodeURIComponent(e2.id)}/decision`, { method: "POST", headers: { "Content-Type": "application/json" }, signal: r2, body: JSON.stringify({ ...b(e2), decision: t2 }) });
  }
  e.s(["P", () => d, "D", () => u, "o", () => c, "h", () => p, "s", 0, function(e2, t2) {
    return e2.workspaceId === t2.workspaceId && e2.surface === t2.surface && e2.sessionId === t2.sessionId;
  }, "j", 0, y, "a", 0, h, "p", 0, f, "Q", 0, x, "L", 0, m, "K", 0, v, "M", 0, g, "f", 0, function(e2, t2) {
    return e2.id === t2.id && e2.workspaceId === t2.workspaceId && e2.surface === t2.surface && e2.sessionId === t2.sessionId && e2.toolCallId === t2.toolCallId && e2.connectorKey === t2.connectorKey && e2.toolKey === t2.toolKey;
  }]);
}, 297391, 486962, (e) => {
  "use strict";
  var t = e.i(408122), r = e.i(929508), n = e.i(974994);
  e.i(185340);
  var s = e.i(976154), i = e.i(400340);
  e.i(144786);
  var a = e.i(275316), o = e.i(103104), l = e.i(842368);
  let u = { src: e.i(507349).default, width: 2561, height: 2256, blurWidth: 8, blurHeight: 7, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAHCAYAAAA1WQxeAAAA0ElEQVR42mVNvQqCYAD8llpaK6ipKXqJ6IcaWxqioSAyhBQJHGxqcJIgENIk8APBQXRwcBVE8CXEyUlBXV10MZECoeE47oc7UBQF+CHLsmYcx526B+rCsqw5QRDPJEnaf4UwDHs0Td8URdmKonhK07Tled6wCvM8b3AchzuOM3Zdd0SS5EPX9bUgCOeqYNv2hOd5XNO0TXkzwzDsRVHUPYqiLgiCoI8gCFRVdQMhPBqGsWIY5oqi6Jtl2QvwfX8gSdJBluX9FzvTNJfl6rTkxQeXOI3Rh1kXyAAAAABJRU5ErkJggg==" }, c = { src: e.i(589080).default, width: 128, height: 128, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAA00lEQVR42gHIADf/AAMEBQQEBRkVGkY7R11OXnFdckNAUgUGCAAEBQYyKzKegJnBmbvGnsDDncJzepkIDhAAGBUZnoCXvpnAmJ2zgpGbe4+XUW93CQ4QAD0zP8Obt6WWvlhrdIV1h5Z/lnZsiBQYIwBPP1rGnLmbj7ZOUWmvmK3Kn72djLUlLEwARTdjupKuso+yfWuNloGbwJezmIewJzFjABgbXnJfi6uFo66KpauKpaaIpIB/oxwzcAADH2gNJ2wyRHpAWH84VX0tTnseRnkML22VNE+efFJHngAAAABJRU5ErkJggg==" }, d = { src: e.i(663484).default, width: 28, height: 28, blurWidth: 0, blurHeight: 0 }, p = { src: e.i(989101).default, width: 1e3, height: 1e3, blurWidth: 0, blurHeight: 0 }, f = { src: e.i(670350).default, width: 180, height: 180, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRoIBAABXRUJQVlA4THUBAAAvB8ABEM1VICICHgiADQIAAID3mPyUCqBCApBABYArEAAAAAAAAAAAAAAAAAAAnHQhIERdQSkAdPIOAADAAwHAQQQAADj/3V1b1bQV1hICAAEAAAAAAAAAAAAAAAAAAAAAAAA8AADAQwAqlNa6Zh4IgA0CAADA+f/b761CJRQBCIIAEIEAAAAAAAAAAAAAAAAAAAAAAAACIvQQPV68nOeBYMAgAAAAnP/CRR7AQQgAABAIAAAgAXQAISrBAQAUKAAACgAAxEkEgFCAAAAQ54kECyCLMIU8ywqR03Jje799jnQq5D8QRGVVdC3C2iltWPaGPenWnO9AwMs6yYJ2obedVY45RCyN8OyurCZpK+3K4lIVCIxVzHi3EpyB0MwEB5M5k/5UlPorQn4KfP8YRtDHcd2NSlViWNrkH7zWwO8Nl3Sc1BL51WsrDh7sdFD87kvjBurg1CPmwYmx/npc5rV/rgXO+m71OA3jPU7T89TXIoNt5E4WAA==" }, m = { src: e.i(799718).default, width: 103, height: 128, blurWidth: 6, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAYAAADaxo44AAAA00lEQVR42gHIADf/ABmj5P8Wjcf/EJ/h/w6e4f8Udaj/EpTT/wAmotz/H1h//x9+qP8Xdaf/HDhS/xqBtf8AS6TS/zllbv9EaVD/P1xD/yErMf80eJ3/AGWavP8zU1//Lj1I/zFEOv8dIyn/SWqA/wB3l67/ITBL/xwjNP8YHCj/GBkj/0lWYv8Agpil/x8sQv8aHiv/Fhgg/xYWH/85PkX/AHeHkv8dK0T/GSAx/xYYIf8VFR3/Jigv/wBpdoL/HytD/xwjNP8ZHCb/FxYe/xwdJf/FD1s0ErCF9AAAAABJRU5ErkJggg==" }, g = { src: e.i(896614).default, width: 320, height: 320, blurWidth: 0, blurHeight: 0 }, h = { src: e.i(83950).default, width: 112, height: 112, blurWidth: 0, blurHeight: 0 }, y = { src: e.i(766775).default, width: 576, height: 576, blurWidth: 0, blurHeight: 0 };
  function b(e2) {
    return "object" == typeof e2 && null !== e2 && "error" in e2 && "plan_restricted" === e2.error;
  }
  e.s(["f", 0, b], 486962);
  let v = "Recraft", x = { creatorLabel: () => "Ideogram", image: p, flag: "ideogram", provider: "ideogram" }, w = { "gemini-2.5-flash-image": { label: () => "Gemini 2.5 Flash Image", description: () => t.X._({ id: "fkCuQM", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_plus", flag: "gemini25FlashImage", provider: "google", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "1TSz1T" }), speed: 2, cost: 20, isLegacy: true, supportsMasklessEdit: true, supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-3-pro-image": { label: () => "Nano Banana Pro", description: () => t.X._({ id: "NfpkaQ", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_premium_models", flag: "gemini3ProImage", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 2, cost: 70, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 40, alwaysChargeCredits: true, supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-3-pro-image-hd": { label: () => "Nano Banana Pro HD", description: () => t.X._({ id: "58I3-N", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_ultra", flag: "gemini3ProImage", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 1, cost: 120, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 90, supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-3.1-flash-lite-image": { label: () => "Nano Banana 2 Lite", description: () => t.X._({ id: "o_Vw-M", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, flag: "gemini31FlashLiteImage", provider: "google", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 4, cost: 17, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 15, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-3.1-flash-image-mini": { label: () => "Nano Banana 2 Mini", description: () => t.X._({ id: "FcnQ_x", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, flag: "gemini31FlashImageMini", provider: "google", productFeature: "ai_models_plus", freeForSources: ["image.ai-infographic", "image.ai-image-card"], bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 4, cost: 34, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 20, badge: "new", isRecommended: true, supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "spicy-mayo": { label: () => "Spicy Mayo (preview)", description: () => t.X._({ id: "UrgXEq", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, flag: "spicyMayo", provider: "google", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 4, cost: 34, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 20, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-3.1-flash-image": { label: () => "Nano Banana 2", description: () => t.X._({ id: "bxrjWo", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_premium_models", flag: "gemini31FlashImage", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 3, cost: 50, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 40, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"], isRecommended: true }, "gemini-3.1-flash-image-hd": { label: () => "Nano Banana 2 HD", description: () => t.X._({ id: "Qywxv3", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_ultra", flag: "gemini31FlashImageHd", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 2, cost: 75, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 70, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-nano-banana-2.1-mini": { label: () => "Nano Banana 2.1 Mini", description: () => t.X._({ id: "AAzoyg", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, flag: "geminiNanoBanana21", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 4, cost: 18, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 15, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-nano-banana-2.1": { label: () => "Nano Banana 2.1", description: () => t.X._({ id: "8NhAAJ", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_plus", flag: "geminiNanoBanana21", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 3, cost: 26, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 25, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-nano-banana-2.1-hd": { label: () => "Nano Banana 2.1 HD", description: () => t.X._({ id: "8n7K3d", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_premium_models", flag: "geminiNanoBanana21", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 2, cost: 58, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 40, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-nano-banana-3-mini": { label: () => "Nano Banana 3 Mini", description: () => t.X._({ id: "mXe7hL", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_plus", flag: "geminiNanoBanana3", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 4, cost: 25, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 12, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "gemini-nano-banana-3": { label: () => "Nano Banana 3", description: () => t.X._({ id: "N13WzF", values: { GOOGLE_PROPER_NOUN: o.XS } }), creatorLabel: () => "Google", image: d, productFeature: "ai_models_plus", flag: "geminiNanoBanana3", provider: "google", bestStyle: () => t.X._({ id: "RO7y9L" }), bestType: () => t.X._({ id: "aL-u3T" }), speed: 3, cost: 35, alwaysChargeCredits: true, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, estimatedTimeSeconds: 20, badge: "new", supportedAspectRatios: ["portrait4x5", "portrait9x16", "landscape4x3", "landscape16x9"] }, "flux-1-quick": { label: () => "Flux Fast 1.1", description: () => t.X._({ id: "hpqgA9" }), creatorLabel: () => "Black Forest", image: u, flag: "flux1Quick", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "1HfW_F" }), speed: 4, cost: 2, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-kontext-fast": { label: () => "Flux Kontext Fast", description: () => t.X._({ id: "Cw1xXb" }), creatorLabel: () => "Black Forest", image: u, flag: "fluxKontextFast", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "UUMdE6" }), speed: 4, cost: 2, isLegacy: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-kontext-pro": { label: () => "Flux Kontext Pro", description: () => t.X._({ id: "lM7MEX" }), creatorLabel: () => "Black Forest", image: u, flag: "fluxKontextPro", productFeature: "ai_premium_models", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "UUMdE6" }), speed: 2, cost: 20, isLegacy: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-2-pro": { label: () => "Flux 2 Pro", description: () => t.X._({ id: "eMkEZn" }), creatorLabel: () => "Black Forest", image: u, flag: "flux2Pro", productFeature: "ai_models_plus", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "bsUkOQ" }), speed: 3, cost: 8, supportsHexPrompts: true, supportsExactText: true, supportsMasklessEdit: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-2-flex": { label: () => "Flux 2 Flex", description: () => t.X._({ id: "Tbqd0J" }), creatorLabel: () => "Black Forest", image: u, flag: "flux2Flex", productFeature: "ai_premium_models", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "bsUkOQ" }), speed: 1, cost: 20, supportsHexPrompts: true, supportsExactText: true, supportsMasklessEdit: true, estimatedTimeSeconds: 60, alwaysChargeCredits: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-2-max": { label: () => "Flux 2 Max", description: () => t.X._({ id: "6Z5kGo", values: { FLUX_PROPER_NOUN: o.rN } }), creatorLabel: () => "Black Forest", image: u, flag: "flux2Max", productFeature: "ai_premium_models", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "bsUkOQ" }), speed: 2, cost: 20, supportsHexPrompts: true, supportsExactText: true, supportsMasklessEdit: true, estimatedTimeSeconds: 15, alwaysChargeCredits: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-3-image": { label: () => "Flux 3", description: () => t.X._({ id: "3KNTFt", values: { FLUX_PROPER_NOUN: o.rN } }), creatorLabel: () => "Black Forest", image: u, flag: "flux3", productFeature: "ai_models_plus", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "bsUkOQ" }), speed: 2, cost: 40, supportsHexPrompts: true, supportsExactText: true, supportsMasklessEdit: false, estimatedTimeSeconds: 60, alwaysChargeCredits: true, badge: "new", supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-3-image-klein": { label: () => "Flux 3 Fast", description: () => t.X._({ id: "RNggan", values: { FLUX_PROPER_NOUN: o.rN } }), creatorLabel: () => "Black Forest", image: u, flag: "flux3Klein", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "bsUkOQ" }), speed: 3, cost: 6, supportsHexPrompts: true, supportsExactText: true, supportsMasklessEdit: false, estimatedTimeSeconds: 15, alwaysChargeCredits: true, badge: "new", supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "flux-2-klein": { label: () => "Flux 2 Fast", description: () => t.X._({ id: "HSVQNg", values: { FLUX_PROPER_NOUN: o.rN } }), creatorLabel: () => "Black Forest", image: u, flag: "flux2Klein", provider: "flux", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "1HfW_F" }), speed: 4, cost: 2, supportsMasklessEdit: true, badge: "new", supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "ideogram-v3-turbo": { ...x, label: () => "Ideogram 3.0 Turbo", description: () => t.X._({ id: "YiuHAi", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram3", freeFlag: "ideogramTurboFree", productFeature: "ai_models_plus", isLegacy: true, bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 3, cost: 6, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v3-flash": { ...x, label: () => "Ideogram 3.0 Flash", description: () => t.X._({ id: "nzTHCG", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram3Flash", isLegacy: true, bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 4, cost: 3, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v3": { ...x, label: () => "Ideogram 3.0", description: () => t.X._({ id: "pKUvA_", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram3", productFeature: "ai_premium_models", isLegacy: true, bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 20, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v3-quality": { ...x, label: () => "Ideogram 3.0 Quality", description: () => t.X._({ id: "XDomDb", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram3", productFeature: "ai_models_ultra", isLegacy: true, bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 45, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-gamma-custom": { ...x, label: () => "Gamma Style (Ideogram version)", description: () => t.X._({ id: "dMiA90", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogramV3Custom", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "UEtIGq" }), bestType: () => t.X._({ id: "CzrLyb" }), speed: 2, cost: 45, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v4-turbo": { ...x, label: () => "Ideogram 4.0 Turbo", description: () => t.X._({ id: "ig5t0h", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram4", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 3, cost: 10, supportsExactText: true, supportsHexPrompts: true, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v4": { ...x, label: () => "Ideogram 4.0", description: () => t.X._({ id: "tcC5BC", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram4", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 20, supportsExactText: true, supportsHexPrompts: true, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v4-quality": { ...x, label: () => "Ideogram 4.0 Quality", description: () => t.X._({ id: "7CeSJK", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram4", productFeature: "ai_models_ultra", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 1, cost: 30, supportsExactText: true, supportsHexPrompts: true, supportedAspectRatios: ["portrait9x16", "landscape4x3", "landscape16x9"] }, "ideogram-v4.5-mini": { ...x, label: () => "Ideogram 4.5 Mini", description: () => t.X._({ id: "QK4pTO", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram45", isRecommended: true, bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 3, estimatedTimeSeconds: 10, supportsExactText: true, supportsHexPrompts: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 12, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "ideogram-v4.5": { ...x, label: () => "Ideogram 4.5", description: () => t.X._({ id: "7Li5UQ", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram45", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 3, estimatedTimeSeconds: 12, supportsExactText: true, supportsHexPrompts: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 24, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "ideogram-v4.5-hd": { ...x, label: () => "Ideogram 4.5 HD", description: () => t.X._({ id: "mj1PCH", values: { IDEOGRAM_PROPER_NOUN: o.PE } }), flag: "ideogram45", productFeature: "ai_models_ultra", bestStyle: () => t.X._({ id: "6M03-0" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 80, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2-mini": { label: () => "GPT Image 2 Mini", description: () => t.X._({ id: "HKeuMp", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage2Mini", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 5, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2": { label: () => "GPT Image 2", description: () => t.X._({ id: "TxHduA", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, productFeature: "ai_premium_models", flag: "gptImage2", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 2, estimatedTimeSeconds: 40, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, isRecommended: true, alwaysChargeCredits: true, badge: "new", cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2-hd": { label: () => "GPT Image 2 HD", description: () => t.X._({ id: "S5MIBH", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, productFeature: "ai_models_ultra", flag: "gptImage2Hd", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 1, estimatedTimeSeconds: 60, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 115, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-flare-mini": { label: () => "GPT Image 2.5 Flare Mini", description: () => t.X._({ id: "Dt3JgX", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Flare", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 15, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 5, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-flare": { label: () => "GPT Image 2.5 Flare", description: () => t.X._({ id: "flbano", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Flare", provider: "openai", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 10, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-flare-hd": { label: () => "GPT Image 2.5 Flare HD", description: () => t.X._({ id: "o389SY", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Flare", provider: "openai", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 2, estimatedTimeSeconds: 25, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-sunburst-mini": { label: () => "GPT Image 2.5 Sunburst Mini", description: () => t.X._({ id: "Y3fwir", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Sunburst", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 15, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 5, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-sunburst": { label: () => "GPT Image 2.5 Sunburst", description: () => t.X._({ id: "A-O24K", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Sunburst", provider: "openai", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 10, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.5-sunburst-hd": { label: () => "GPT Image 2.5 Sunburst HD", description: () => t.X._({ id: "hGrq7F", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage25Sunburst", provider: "openai", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 2, estimatedTimeSeconds: 25, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-flare-mini": { label: () => "GPT Image 2.6 Flare Mini", description: () => t.X._({ id: "fizJx_", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Flare", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 15, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 15, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-flare": { label: () => "GPT Image 2.6 Flare", description: () => t.X._({ id: "Tupb5f", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Flare", provider: "openai", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-flare-hd": { label: () => "GPT Image 2.6 Flare HD", description: () => t.X._({ id: "V_2-Ox", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Flare", provider: "openai", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 2, estimatedTimeSeconds: 25, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 45, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-sunburst-mini": { label: () => "GPT Image 2.6 Sunburst Mini", description: () => t.X._({ id: "G4e0e5", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Sunburst", provider: "openai", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 15, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 15, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-sunburst": { label: () => "GPT Image 2.6 Sunburst", description: () => t.X._({ id: "NeR1sV", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Sunburst", provider: "openai", productFeature: "ai_models_plus", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 3, estimatedTimeSeconds: 20, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "gpt-image-2.6-sunburst-hd": { label: () => "GPT Image 2.6 Sunburst HD", description: () => t.X._({ id: "Yug9qo", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, flag: "gptImage26Sunburst", provider: "openai", productFeature: "ai_premium_models", bestStyle: () => t.X._({ id: "HSEky6" }), bestType: () => t.X._({ id: "7uXRvn" }), speed: 2, estimatedTimeSeconds: 25, supportsExactText: true, supportsHexPrompts: true, supportsFontReferenceImage: true, supportsMasklessEdit: true, alwaysChargeCredits: true, badge: "new", cost: 45, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "leonardo-phoenix": { label: () => "Leonardo Phoenix", description: () => t.X._({ id: "iEAL9X" }), creatorLabel: () => "Leonardo", image: f, flag: "leonardoPhoenix", productFeature: "ai_models_plus", provider: "leonardo", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 15, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "leonardo-sdxl-gamma-lora": { label: () => t.X._({ id: "-U_o8H", values: { GAMMA_PROPER_NOUN: o.Wk } }), description: () => t.X._({ id: "IV4GSU", values: { GAMMA_PROPER_NOUN: o.Wk } }), creatorLabel: () => "Leonardo", image: c, flag: "leonardoGammaLora", productFeature: "ai_models_plus", provider: "leonardo", bestStyle: () => t.X._({ id: "_xRMbA", values: { GAMMA_PROPER_NOUN: o.Wk } }), bestType: () => t.X._({ id: "vRaIg9" }), speed: 2, cost: 25 }, "leonardo-sdxl-mrpeepers-lora": { label: () => "Mr Peepers", description: () => t.X._({ id: "5iX44k", values: { GAMMA_PROPER_NOUN: o.Wk } }), creatorLabel: () => "Leonardo", image: m, flag: "leonardoMrpeepersLora", productFeature: "ai_models_plus", provider: "leonardo", bestStyle: () => t.X._({ id: "SEElti" }), bestType: () => t.X._({ id: "rfby1C" }), speed: 2, cost: 25 }, "recraft-v3": { label: () => "Recraft V3", description: () => t.X._({ id: "z-qo6V" }), creatorLabel: () => "Recraft", image: h, flag: "recraftModel", productFeature: "ai_premium_models", provider: "recraft", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "1HfW_F" }), speed: 2, cost: 20, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "recraft-v3-svg": { label: () => "Recraft V3 Vector", description: () => t.X._({ id: "SLi7QF" }), creatorLabel: () => "Recraft", image: h, flag: "recraftSvgModel", productFeature: "ai_premium_models", provider: "recraft", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 40, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "recraft-v4": { label: () => "Recraft V4", description: () => t.X._({ id: "_zdlaB", values: { RECRAFT_PROPER_NOUN: v } }), creatorLabel: () => "Recraft", image: h, flag: "recraftV4Model", productFeature: "ai_models_plus", provider: "recraft", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "1HfW_F" }), speed: 2, cost: 12, badge: "new", isRecommended: true, supportsExactText: true, supportsHexPrompts: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "recraft-v4-svg": { label: () => "Recraft V4 Vector", description: () => t.X._({ id: "i6r3Zw", values: { RECRAFT_PROPER_NOUN: v } }), creatorLabel: () => "Recraft", image: h, flag: "recraftV4SvgModel", productFeature: "ai_premium_models", provider: "recraft", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "xeiujy" }), speed: 2, cost: 40, badge: "new", supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "recraft-v4-pro": { label: () => "Recraft V4 Pro", description: () => t.X._({ id: "hMvJ2e", values: { RECRAFT_PROPER_NOUN: v } }), creatorLabel: () => "Recraft", image: h, flag: "recraftV4ProModel", productFeature: "ai_models_ultra", provider: "recraft", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "1HfW_F" }), speed: 2, cost: 125, badge: "new", supportsExactText: true, supportsHexPrompts: true, supportedAspectRatios: ["portrait9x16", "portrait4x5", "landscape4x3", "landscape16x9"] }, "dall-e-3": { label: () => "DALL\xB7E 3", description: () => t.X._({ id: "wPYsgu", values: { OPENAI_PROPER_NOUN: o.WU } }), creatorLabel: () => "OpenAI", image: g, productFeature: "ai_premium_models", flag: "dalle3", provider: "azure", bestStyle: () => t.X._({ id: "-hJIb3" }), bestType: () => t.X._({ id: "1TSz1T" }), speed: 1, cost: 33 }, "veo-3.1-fast": { provider: "runway", label: () => "Veo 3.1 Fast", description: () => t.X._({ id: "ipHeu7", values: { GOOGLE_PROPER_NOUN: o.XS } }), productFeature: "ai_models_ultra", bestStyle: () => t.X._({ id: "zmt2Qh" }), bestType: () => t.X._({ id: "u1a67H" }), speed: 2, flag: "veo3Fast", cost: 300, isVideoModel: true, image: d, creatorLabel: () => "Google" }, "veo-3.1": { provider: "runway", label: () => "Veo 3.1", description: () => t.X._({ id: "KO79Gc", values: { GOOGLE_PROPER_NOUN: o.XS } }), productFeature: "ai_models_ultra", bestStyle: () => t.X._({ id: "zmt2Qh" }), bestType: () => t.X._({ id: "u1a67H" }), speed: 1, flag: "veo3", cost: 800, isVideoModel: true, image: d, creatorLabel: () => "Google" }, "runway-gen4.5": { provider: "runway", label: () => "Runway Gen-4.5", description: () => t.X._({ id: "nT1nPf" }), productFeature: "ai_models_ultra", bestStyle: () => t.X._({ id: "Hx3Iv8" }), bestType: () => t.X._({ id: "u1a67H" }), speed: 1, flag: "runwayGen45", cost: 300, isVideoModel: true, badge: "new", image: y, creatorLabel: () => "Runway" }, "leonardo-motion-2-fast": { label: () => "Leonardo Motion 2 Fast", description: () => t.X._({ id: "Y8CeOV" }), creatorLabel: () => "Leonardo", image: f, flag: "leonardoMotion2", productFeature: "ai_models_ultra", provider: "leonardo", bestStyle: () => t.X._({ id: "zmt2Qh" }), bestType: () => t.X._({ id: "u1a67H" }), speed: 2, cost: 98, isVideoModel: true }, "leonardo-motion-2": { label: () => "Leonardo Motion 2", description: () => t.X._({ id: "CtoHkW" }), creatorLabel: () => "Leonardo", image: f, flag: "leonardoMotion2", productFeature: "ai_models_ultra", provider: "leonardo", bestStyle: () => t.X._({ id: "zmt2Qh" }), bestType: () => t.X._({ id: "u1a67H" }), speed: 1, cost: 195, isVideoModel: true } }, _ = () => a.h.get("aiGeneratedImagesDefaultModel"), A = (e2) => w[e2] || w[_()], O = async (e2, t2) => {
    let { savedStyleReference: a2, imageStyle: o2, ...l2 } = e2, { themeId: u2, docId: c2, traceparent: d2, ...p2 } = l2, f2 = u2 ? { context: s.or.Theme, themeId: l2.themeId } : c2 ? { context: s.or.Doc, docId: l2.docId } : { context: l2.context }, m2 = _(), g2 = l2.model ?? m2, h2 = `${(0, n.C)()}/media/images/generate`, y2 = { interactionId: l2.interactionId, interface: "generate-image", streaming: false, inputContent: l2.prompt, docId: l2.docId, generateImageOptions: l2 };
    (0, r.T)(y2);
    let v2 = performance.now(), x2 = { "Content-Type": "application/json" };
    d2 && (x2["aijsx-traceparent"] = d2);
    try {
      let e3 = await (0, i.m)(h2, { signal: t2?.signal, method: "POST", headers: x2, body: JSON.stringify({ model: g2, ...p2, ...f2 }), credentials: "include" }, { parseResponse: (e4) => e4.json(), captureException: (e4) => {
        I(e4) || e4.logToErrorTracker();
      } });
      return (0, r.P)({ ...y2, latency: performance.now() - v2, generateImageUrls: e3.map((e4) => e4.attrs.src) }), e3;
    } catch (e3) {
      if (e3 instanceof i.t && "forbidden" === e3.type && b(e3.body)) return e3.body;
      throw console.error("(caught) [AIGenerateImage] error:", e3), (0, r.J)({ ...y2, latency: performance.now() - v2, errorName: "GenerateImageError", errorMessage: e3.message, outputMessage: "" }), e3;
    }
  }, S = { sexual: () => t.X._({ id: "gHG6wD" }), violence: () => t.X._({ id: "x40BeZ" }), prohibited: () => t.X._({ id: "UiRApc" }) };
  function I(e2) {
    return e2.body?.code === "prohibited_input";
  }
  let R = ["square", "portrait", "landscape"], E = (e2) => {
    if (!e2) return R;
    let t2 = w[e2], r2 = t2?.supportedAspectRatios;
    return r2 ? [...R, ...r2] : R;
  }, k = ["square", "landscape", "landscape4x3", "portrait", "portrait4x5", "portrait9x16"], T = { REMIX: "remix", MEDIA_DRAWER: "media-drawer", TEMPLATE_EDITOR: "template-editor", GENERATOR: "generator", PLAYGROUND: "playground" }, P = /* @__PURE__ */ new Set([T.REMIX, T.TEMPLATE_EDITOR]), M = (e2, t2) => {
    let r2 = w[e2];
    return !r2 || r2.freeFlag && a.h.get(r2.freeFlag) || t2 && r2.freeForSources?.includes(t2) ? "free" : r2.productFeature ? (0, l.A)(r2.productFeature) : "free";
  };
  e.s(["G", 0, w, "Z", 0, T, "z", 0, { "playground-2.5": "flux-2-klein", "stable-diffusion-xl-v1-0": "flux-2-klein", "playground-3": "flux-2-klein", "ideogram-v2-turbo": "ideogram-v3-turbo", "ideogram-v2": "ideogram-v3-turbo", "hidream-i1-fast": "flux-2-klein", "hidream-i1-dev": "flux-2-klein", "hidream-i1-full": "flux-2-klein", "qwen-image": "flux-2-klein", "qwen-image-fast": "flux-2-klein", "flux-1-pro": "flux-2-pro", "flux-kontext-max": "flux-2-flex", "flux-1-ultra": "flux-2-max", "imagen-3-flash": "flux-2-klein", "imagen-3-pro": "flux-2-pro", "imagen-4-fast": "flux-2-pro", "imagen-4-pro": "flux-2-pro", "imagen-4-ultra": "gemini-3-pro-image", "flux-1-schnell": "flux-2-klein", "gpt-image-1-low": "gpt-image-2-mini", "gpt-image-1-medium": "gpt-image-2", "gpt-image-1-high": "gpt-image-2-hd", "gpt-image-1-mini-low": "gpt-image-2-mini", "gpt-image-1-mini-medium": "gpt-image-2-mini", "gpt-image-1-mini-high": "gpt-image-2", "luma-photon-1": "flux-2-klein", "luma-photon-flash-1": "flux-2-klein", "luma-ray-2": "leonardo-motion-2-fast", "luma-ray-2-flash": "leonardo-motion-2-fast" }, "I", 0, (e2) => {
    let t2 = w[e2];
    return !!t2 && !!(t2.supportsExactText && (t2.supportsHexPrompts || t2.supportsFontReferenceImage));
  }, "k", 0, O, "W", 0, E, "w", 0, (e2) => {
    let t2 = E(e2);
    return k.filter((e3) => t2.includes(e3));
  }, "x", 0, _, "o", 0, A, "d", 0, M, "p", 0, function(e2) {
    var r2;
    let n2;
    return (e2 instanceof i.t && (n2 = I(e2) ? S[(r2 = e2.body?.categories ?? {}).sexual || r2["sexual/minors"] ? "sexual" : r2.violence || r2["violence/graphic"] ? "violence" : "prohibited"]() : e2.userFacingErrorDescription()), n2) ? t.X._({ id: "ZJbOi7", values: { additionalErrorContext: n2 } }) : t.X._({ id: "Id-8aq" });
  }, "J", 0, (e2) => {
    let t2 = w[e2];
    return !(!t2 || t2.flag && !a.h.get(t2.flag) || t2.disabledFlag && a.h.get(t2.disabledFlag));
  }, "e", 0, (e2, t2) => E(e2).includes(t2), "N", 0, () => Object.keys(w).map((e2) => ({ model: e2, ...w[e2] })).sort((e2, t2) => e2.label().localeCompare(t2.label(), "en-US", { sensitivity: "base" })), "a", 0, (e2, t2, r2) => {
    if (r2 && P.has(r2) || r2 === T.MEDIA_DRAWER || r2 === T.GENERATOR && a.h.get("chargeGeneratorCredits")) return true;
    let n2 = M(e2), s2 = A(e2);
    return "ultra" === n2 || (s2.alwaysChargeCredits ?? false);
  }], 297391);
}]);
