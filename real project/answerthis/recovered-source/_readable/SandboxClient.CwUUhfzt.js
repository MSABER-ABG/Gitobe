import { fh as A, fi as Pt } from "./index.B4KJdnIm.js";
import { a as _, s as T, b as Q } from "./onboardingSession.BvFeQ556.js";
import { r as S, b as X, t as Rt } from "./piClientTelemetry.sEDFdrpr.js";
class Y {
  pending = /* @__PURE__ */ new Map();
  run(e, n, r) {
    const a = this.pending.get(e);
    if (a) return a.promise;
    const s = { context: n, promise: r() };
    return this.pending.set(e, s), s.promise = s.promise.finally(() => this.release(e, s)), s.promise;
  }
  release(e, n) {
    this.pending.get(e) === n && this.pending.delete(e);
  }
}
const $t = new Y();
async function Lt(t, e) {
  await _.post(`${T}/api/agent/provision`, { query_hash: t, thread_id: e }, { withCredentials: true, timeout: 3e4 });
}
function Ce(t, e = t) {
  return $t.run(t, void 0, () => Lt(t, e));
}
const Dt = ["requested", "saving", "paused", "resuming", "resumed", "rejected", "superseded"], Ft = ["processing", "saved", "failed", "pausing", "paused", "resuming"], q = (t) => {
  if (!t || typeof t != "object") return false;
  const e = t;
  return typeof e.pause_id == "string" && e.pause_id.length > 0 && Dt.includes(e.state) && typeof e.checkpoint_ready == "boolean" && (e.startup_attempt_id === null || typeof e.startup_attempt_id == "string") && (e.error === null || typeof e.error == "string") && (e.continue_retryable === void 0 || typeof e.continue_retryable == "boolean") && (e.continue_retryable !== true || e.state === "paused" && e.checkpoint_ready === true && typeof e.startup_attempt_id == "string" && e.startup_attempt_id.length > 0 && typeof e.error == "string" && e.error.length > 0);
}, Nt = (t) => {
  if (!t || typeof t != "object") return false;
  const e = t;
  return typeof e.id == "string" && e.id.length > 0 && typeof e.title == "string" && (e.sections === void 0 || Array.isArray(e.sections) && e.sections.every((n) => !!n && typeof n.id == "string"));
}, Jt = (t) => t !== null && typeof t == "object" && !Array.isArray(t) && Object.values(t).every(Nt);
function lt(t, e) {
  if (t?.query_hash !== e || !Ft.includes(t.state) || !(t.tracker_job_id === null || Number.isSafeInteger(t.tracker_job_id) && t.tracker_job_id > 0) || !(t.turn_id === null || typeof t.turn_id == "string") || !(t.stream === void 0 || t.stream === null || ["sandbox", "legacy"].includes(t.stream)) || !(t.startup_attempt_id === void 0 || t.startup_attempt_id === null || typeof t.startup_attempt_id == "string" && t.startup_attempt_id.length > 0) || !(t.ending === void 0 || t.ending === null || typeof t.ending == "string") || t.state === "failed" && (typeof t.message != "string" || typeof t.retryable != "boolean") || ["pausing", "paused", "resuming"].includes(t.state) && !q(t.pause) || t.pause !== void 0 && !q(t.pause)) throw new Error("Invalid saved-answer response");
}
async function pt(t, e) {
  const { data: n } = await _.get(`${Q}/answer_settlement/${encodeURIComponent(t)}`, { withCredentials: true, signal: e, timeout: 5e3, params: { view: "receipt" } });
  return lt(n, t), n;
}
async function Oe(t, e) {
  const { data: n } = await _.get(`${Q}/answer_settlement/${encodeURIComponent(t)}`, { withCredentials: true, signal: e, timeout: 3e4 });
  if (lt(n, t), n.state === "saved" && (!n.answer || n.answer.query_hash !== t || typeof n.answer.answer != "string" || n.answer.failure_receipt === true)) throw new Error("Invalid saved-answer response");
  if (n.answer !== void 0 && (n.answer.query_hash !== t || typeof n.answer.answer != "string" || n.answer.failure_receipt === true)) throw new Error("Invalid saved-answer response");
  if (n.pause_sources !== void 0 && !Jt(n.pause_sources)) throw new Error("Invalid saved-answer response");
  return n;
}
const V = (t) => {
  if (t === void 0 || t === "legacy") return "legacy";
  if (t === "generation") return "generation";
  throw new Error("The sandbox returned an unsupported browser protocol.");
}, tt = /* @__PURE__ */ new WeakMap(), ut = async (t, e, n, r, a = n === "stop" ? "reader_stop" : "reader_steer", s, c = () => true) => {
  const i = tt.get(e) ?? /* @__PURE__ */ new Map(), o = i.get(n), d = s ? { queryHash: t, feedback: r, source: a, id: s } : o?.queryHash === t && o.feedback === r && o.source === a ? o : { queryHash: t, feedback: r, source: a, id: window.crypto.randomUUID() }, l = d.id;
  e.controlProtocol === "generation" && (i.set(n, d), tt.set(e, i));
  const f = { query_hash: t, turn_id: e.turnId, claim_token: e.claimToken, control_id: l, intent: n, feedback: r, client_instance_id: e.clientInstanceId, source: a }, w = () => _.post(`${e.streamUrl}/interrupt`, f, { headers: { Authorization: `Bearer ${e.token}` }, withCredentials: false }), p = () => w().catch((u) => {
    if (_.isAxiosError(u) && c() && u.response?.status === 422 && u.response.data?.detail === "control request must contain the exact control contract") return delete f.source, w();
    throw u;
  });
  try {
    const u = await (e.controlProtocol === "legacy" ? p() : p().catch((v) => {
      if (!c()) throw v;
      return Bt(p, v, c);
    })), b = Wt(u.data, l, e.controlProtocol, n);
    return i.get(n) === d && i.delete(n), b;
  } catch (u) {
    throw _.isAxiosError(u) && u.response && u.response.status < 500 && i.get(n) === d && i.delete(n), u;
  }
}, Bt = async (t, e, n) => {
  if (!_.isAxiosError(e) || e.response && e.response.status < 500 || !n()) throw e;
  return t();
}, Wt = (t, e, n, r) => {
  const a = t;
  if (n === "legacy") return Kt(t, e, r);
  if (a?.control_id !== e || typeof a.accepted != "boolean" || typeof a.reason != "string" || !["starting", "running", "pausing", "stopping", "finalizing", "terminal"].includes(a.phase ?? "")) throw new Error("The sandbox returned an invalid control result.");
  return a;
}, Kt = (t, e, n) => {
  const r = t;
  if (r?.ok !== true || typeof r.steered != "boolean") throw new Error("The sandbox returned an invalid legacy control result.");
  return { control_id: e, accepted: r.steered, reason: r.steered ? "accepted" : "no_active_turn", phase: r.steered ? n === "stop" ? "stopping" : "running" : "terminal" };
}, zt = 1, ft = 65e3, Qt = ft;
class O extends Error {
  backendStartUncertain = true;
}
const _t = (t) => {
  const e = t.dispatch_protocol;
  if (e === void 0) return "legacy";
  if (e !== "legacy" && e !== "receipt") throw new Error("The server returned an unsupported dispatch protocol.");
  const n = t.tracker_job_id;
  if (n !== void 0 && (!Number.isInteger(n) || Number(n) <= 0)) throw new Error("The server returned an invalid dispatch tracker.");
  if (e === "receipt" && n === void 0) throw new Error("The server returned an invalid dispatch tracker.");
  return e;
}, Xt = (t) => !D(t) && _.isAxiosError(t) && !_.isCancel(t) && t.code !== "ERR_CANCELED" && (!t.response || Number(t.response.status) >= 500), D = (t) => mt(t) === "join_acceptance_timeout", Yt = (t) => ["join_acceptance_timeout", "join_acceptance_settled"].includes(mt(t) ?? ""), wt = (t) => t instanceof O || _.isAxiosError(t) && (t.backendStartUncertain === true || t.response?.data?.dispatch_uncertain === true), G = (t) => _.isAxiosError(t) && (!t.response || Number(t.response.status) >= 500 && t.response.data?.dispatch_rejected !== true), mt = (t) => _.isAxiosError(t) ? t.response?.data?.detail?.code : void 0, Vt = 2500, Gt = async (t, e, n, r) => {
  if (r?.aborted) return "fallback";
  const a = n - Date.now();
  if (a <= 0) return "fallback";
  const s = new AbortController(), c = () => s.abort();
  r?.addEventListener("abort", c, { once: true });
  let i = false;
  const o = setTimeout(() => {
    i = true, c();
  }, Math.min(a, Vt));
  let d;
  try {
    const l = new URLSearchParams({ query_hash: t, startup_attempt_id: e }), f = await fetch(`${Q}/startup_attachment_wait?${l}`, { credentials: "include", signal: s.signal, headers: { Accept: "text/event-stream" } });
    if (!f.ok) return f.status === 404 || f.status === 405 ? "fallback" : "retry";
    if (!f.body || !f.headers.get("content-type")?.includes("text/event-stream")) return "fallback";
    d = f.body.getReader();
    const w = new TextDecoder();
    let p = "";
    for (; ; ) {
      const { value: u, done: b } = await d.read();
      if (b) return "retry";
      if (p += w.decode(u, { stream: true }).replace(/\r\n/g, `
`), p.length > 8192) return "fallback";
      let v;
      for (; (v = p.indexOf(`

`)) >= 0; ) {
        const Ot = p.slice(0, v);
        p = p.slice(v + 2);
        const j = Ot.split(`
`).find((jt) => jt.startsWith("event:"))?.slice(6).trim();
        if (j === "startup_changed") return "changed";
        if (j === "startup_wait_expired") return "expired";
        if (j === "startup_wait_fallback") return "retry";
        if (j === "startup_wait_unsupported") return "fallback";
      }
    }
  } catch {
    return r?.aborted ? "fallback" : i ? "expired" : "retry";
  } finally {
    clearTimeout(o), r?.removeEventListener("abort", c), s.abort(), d?.cancel().catch(() => {
    });
  }
}, P = 5e3, R = 30 * 1e3, Zt = 35 * 60 * 1e3, Ht = Zt + R + P, et = "answerthis.sandbox-client-instance";
let y = "";
const F = () => {
  if (y) return y;
  try {
    const t = window.sessionStorage.getItem(et);
    if (t) return y = t;
    window.sessionStorage.setItem(et, y = window.crypto.randomUUID());
  } catch {
    y = window.crypto.randomUUID();
  }
  return y;
}, qt = async (t, e, n, r = false, a, s) => {
  const c = a?.writerOwner;
  A(c);
  const i = c ? AbortSignal.any([c.signal, ...s ? [s] : []]) : s;
  h(i);
  const o = Date.now() + Ht;
  if (a?.backendStartupOwned) try {
    return await gt(t, a.startupAttemptId, o, i, a.refreshTransport, c);
  } catch (l) {
    if (!re(l)) throw l;
    return await rt(t, r, o, i, c) === "legacy-post" ? ot(t, e, n, r, o, a, i) : at(t, e, n, r, o, a, i);
  }
  const d = await rt(t, r, o, i, c);
  return h(i), d === "legacy-post" ? ot(t, e, n, r, o, a, i) : at(t, e, n, r, o, a, i);
};
async function te(t, e, n, r) {
  r && (n = AbortSignal.any([r.signal, ...n ? [n] : []]));
  const a = await _.post(`${T}/api/agent/startup/attach`, { query_hash: t, startup_attempt_id: e }, { withCredentials: true, timeout: 5e3, ...A(r), ...n && { signal: n } });
  if (B(a.data, r, n), a.status !== 202) return N(a.data, true);
}
const gt = async (t, e, n, r, a = false, s) => {
  let c = 0, i = 0, o = true;
  S("pi.start.attach_polling", { queryHash: t, startupAttemptId: e });
  try {
    for (; ; ) {
      h(r);
      const d = n - Date.now(), l = d <= 0;
      let f;
      try {
        f = await _.post(`${T}/api/agent/startup/attach`, { query_hash: t, startup_attempt_id: e, ...a && { refresh_transport: true } }, { withCredentials: true, ...A(s), timeout: l ? R : Math.min(d, R), ...r && { signal: r } });
      } catch (p) {
        if (h(r), !G(p) || _.isCancel(p)) throw p;
        if (l) throw W([]);
        i += 1, i & i - 1 || S("pi.start.attach_retry", { queryHash: t, startupAttemptId: e, httpStatus: _.isAxiosError(p) ? p.response?.status : void 0, retryCount: i }), await nt(Math.min(500 * 2 ** (i - 1), P), n, r);
        continue;
      }
      if (B(f.data, s, r), c += 1, i = 0, f.status !== 202) {
        const p = N(f.data, true), u = { ...p, startup_attempt_id: p.startup_attempt_id || e };
        return S("pi.start.attach_ready", { queryHash: t, startupAttemptId: e, turnId: u.turn_id, trackerJobId: u.tracker_job_id, dispatchOwner: u.dispatch_owner, dispatchProtocol: u.dispatch_protocol, pollCount: c }), u;
      }
      if (l) throw W([]);
      if (o && f.data?.startup_wait_version === 1) {
        const p = await Gt(t, e, n, r);
        if (h(r), p === "changed" || p === "expired") continue;
        p === "fallback" && (o = false);
      }
      const w = Number(f.data?.retry_after_ms);
      await nt(Number.isFinite(w) && w > 0 ? Math.min(w, P) : 500, n, r);
    }
  } catch (d) {
    throw d instanceof At ? new O(d.message) : d;
  }
}, nt = async (t, e, n) => {
  const r = Math.max(e - Date.now(), 0);
  h(n), await new Promise((a, s) => {
    const i = setTimeout(() => {
      n?.removeEventListener("abort", o), a();
    }, Math.min(t, r)), o = () => {
      clearTimeout(i), n?.removeEventListener("abort", o), s($());
    };
    n?.addEventListener("abort", o, { once: true });
  });
}, rt = async (t, e, n, r, a) => {
  let s;
  for (; ; ) {
    h(r);
    const c = await ee(t, e, n, s?.pendingUploadIds ?? [], r, a);
    if (c === "legacy-post") return c;
    if (c.status === "ready") return "ready";
    s = St(c, s), await vt(c, n, s.delayMs, r);
  }
}, ee = async (t, e, n, r, a, s) => {
  h(a);
  const c = Math.min(L(n, r), R), i = { query_hash: t, ...e && { retry_terminal_failure: "true" } }, o = await _.get(`${T}/api/agent/materials-status`, { params: i, timeout: c, withCredentials: true, ...A(s), ...a && { signal: a } }).catch((d) => {
    if (ne(d)) return "legacy-post";
    throw d;
  });
  return h(a), o === "legacy-post" ? o : (L(n, r), oe(o.data), o.data);
}, ne = (t) => _.isAxiosError(t) && (t.response?.status === 404 || t.response?.status === 405), re = (t) => _.isAxiosError(t) && (t.response?.status === 404 || t.response?.status === 405), at = async (t, e, n, r, a, s, c) => {
  const i = await bt(t, e, n, r, s, c);
  if (B(i.data, s?.writerOwner, c), i.status === 202) {
    if (i.data?.status === "starting") return ht(t, i.data, a, s, c);
    throw se(i.data);
  }
  return N(i.data, !!s);
}, ae = (t) => {
  const e = t?.startup_attempt_id;
  if (typeof e != "string" || !e) throw new O("The server did not identify the startup to attach to.");
  return e;
}, ht = (t, e, n, r, a) => {
  const s = ae(e);
  return r && (r.startupAttemptId = s, r.backendStartupOwned = true), gt(t, s, n, a, r?.refreshTransport, r?.writerOwner);
}, N = (t, e = false) => {
  const n = t;
  try {
    if (!n || typeof n != "object") throw new Error("The server returned an invalid session response.");
    if (_t(n), V(n.control_protocol), !("answered" in n || "regenerating" in n) && [n.sandbox_url, n.token, n.thread_id, n.claim_token].some((r) => typeof r != "string" || !r)) throw new Error("The server returned incomplete session credentials.");
    if (n.dispatch_owner !== void 0 && (n.dispatch_owner !== "backend" || typeof n.turn_id != "string" || !n.turn_id)) throw new Error("The server returned an invalid backend turn identity.");
    return n;
  } catch (r) {
    throw e ? new O(r.message) : r;
  }
}, bt = (t, e, n, r, a, s) => {
  const c = { query_hash: t, thread_id: e, filters: n, dispatch_receipt_version: zt, startup_attach_response_version: 1, ...a && { backend_dispatch_version: 1, startup_attempt_id: a.startupAttemptId, query_text: a.queryText, failed_uploads: a.failedUploads ?? [], client_instance_id: F(), permission_opt_out: true }, ...r && { retry_terminal_failure: true } }, i = () => _.post(`${T}/api/agent/session`, c, { withCredentials: true, ...A(a?.writerOwner), timeout: ft, ...s && { signal: s } });
  return (r ? Pt()(i) : i()).catch((o) => {
    throw a && (!o.response || o.response.status >= 500 && !o.response.data?.dispatch_rejected) && (o.backendStartUncertain = true), o;
  });
}, ot = async (t, e, n, r, a, s, c) => {
  let i;
  for (; ; ) {
    h(c), L(a, i?.pendingUploadIds ?? []);
    const o = await bt(t, e, n, r, s, c);
    if (B(o.data, s?.writerOwner, c), o.status !== 202) return N(o.data, !!s);
    if (o.data?.status === "starting") return ht(t, o.data, a, s, c);
    const d = o.data;
    J(d), i = St(d, i), await vt(d, a, i.delayMs, c);
  }
}, vt = async (t, e, n = t.retry_after_ms, r) => {
  J(t);
  const a = L(e, t.pending_upload_ids);
  h(r), await new Promise((s, c) => {
    let i = () => c($());
    const o = () => r?.removeEventListener("abort", i), l = setTimeout(() => {
      o(), s();
    }, Math.min(n, a));
    r && (i = () => {
      clearTimeout(l), o(), c($());
    }, r.addEventListener("abort", i, { once: true }), r.aborted && i());
  });
}, h = (t) => {
  if (t?.aborted) throw $();
}, $ = () => {
  const t = new Error("The sandbox startup was cancelled.");
  return t.name = "AbortError", t;
}, St = (t, e) => {
  const n = t.pending_upload_ids.join("\0"), r = Math.max(t.retry_after_ms, (e?.delayMs ?? 0) * 2), a = Math.max(t.retry_after_ms, Math.min(r, P)), s = e?.signature === n ? a : t.retry_after_ms;
  return { signature: n, delayMs: s, pendingUploadIds: t.pending_upload_ids };
}, L = (t, e) => {
  const n = t - Date.now();
  if (n <= 0) throw W(e);
  return n;
}, oe = (t) => {
  t?.status === "ready" && Array.isArray(t.pending_upload_ids) && t.pending_upload_ids.length === 0 && t.retry_after_ms === 0 || J(t);
}, J = (t) => {
  if (t?.status !== "materials_preparing" || !Array.isArray(t.pending_upload_ids) || t.pending_upload_ids.length === 0 || !Number.isFinite(t.retry_after_ms) || t.retry_after_ms <= 0) throw new Error("The server returned an invalid document preparation status.");
};
class At extends Error {
}
const W = (t) => new At(t.length ? `Timed out waiting for ${t.length} uploaded document(s) to finish preparing. Please retry.` : "Timed out waiting for uploaded documents to finish preparing. Please retry."), se = (t) => (J(t), new Error("An uploaded document returned to preparation while starting. Please retry."));
function B(t, e, n) {
  A(e), t && typeof t == "object" && ("answered" in t && t.answered === true || "regenerating" in t && t.regenerating === true) || h(n);
}
class ie {
  signals = /* @__PURE__ */ new Map();
  controls = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Map();
  get(e) {
    return this.signals.get(e);
  }
  getTarget(e) {
    const n = this.get(e);
    return ce(n) ? n : void 0;
  }
  getFailure(e) {
    const n = this.get(e);
    return de(n) ? n : void 0;
  }
  register(e, n) {
    typeof n == "object" && ("streamUrl" in n || "starting" in n) ? this.controls.set(e, n) : this.controls.delete(e), this.signals.set(e, n), this.listeners.get(e)?.forEach((r) => r(n));
  }
  clear(e) {
    this.signals.delete(e), this.controls.delete(e);
  }
  subscribe(e, n) {
    const r = this.listeners.get(e) ?? /* @__PURE__ */ new Set();
    return r.add(n), this.listeners.set(e, r), () => this.unsubscribe(e, r, n);
  }
  unsubscribe(e, n, r) {
    n.delete(r), n.size === 0 && this.listeners.delete(e);
  }
}
const m = new ie(), ce = (t) => typeof t == "object" && t !== null && "streamUrl" in t, de = (t) => typeof t == "object" && t !== null && "failed" in t, K = (t) => m.get(t), g = (t) => m.getTarget(t), Et = (t) => m.getFailure(t), It = (t) => m.clear(t), je = (t, e) => m.subscribe(t, e), Z = (t, e) => m.register(t, e), Tt = (t, e) => m.register(t, { starting: true, request: e }), le = (t) => {
  const e = m.get(t);
  return typeof e == "object" && ("streamUrl" in e || "starting" in e) ? e : void 0;
}, E = (t, e) => {
  const n = m.controls.get(t);
  return !e || !n ? e === n : "starting" in e ? "starting" in n ? n.request === e.request : n.startupAttemptId === e.request.startupAttemptId : "streamUrl" in n && n.turnId === e.turnId && n.claimToken === e.claimToken;
}, pe = (t) => t === "saved" || t === "failed" || t === "paused", ue = (t, e) => {
  if (e.query_hash !== t || !pe(e.state)) return false;
  const n = m.controls.get(t);
  if (!n) return false;
  const r = "starting" in n ? !!e.startup_attempt_id && n.request.startupAttemptId === e.startup_attempt_id : (() => {
    const a = e.turn_id === n.turnId && (!n.startupAttemptId || !e.startup_attempt_id || e.startup_attempt_id === n.startupAttemptId), s = n.trackerJobId !== void 0 && e.tracker_job_id !== null && e.tracker_job_id > n.trackerJobId;
    return a || s;
  })();
  return r && m.controls.delete(t), r;
}, fe = (t, e, n) => {
  if (e.state !== "saved" && e.state !== "failed" || m.getTarget(t) !== n || !ue(t, e)) return false;
  if (e.state === "failed" && e.retryable === true && e.turn_id === n.turnId && e.tracker_job_id === (n.trackerJobId ?? null) && (!n.startupAttemptId || e.startup_attempt_id === n.startupAttemptId)) {
    const r = structuredClone({ queryText: n.queryText, threadId: n.threadId, filters: n.filters, failedUploads: [...n.failedUploads ?? [], ...n.pendingUploadFailures ?? []] });
    m.register(t, { failed: e.message || "This answer did not finish.", request: r });
  } else m.register(t, "settled");
  return true;
}, _e = (t) => m.register(t, "regenerating"), yt = (t) => m.register(t, "answered"), we = (t, e) => m.register(t, e);
function kt(t, e, n, r, a) {
  return { ...e.writerOwner && { writerOwner: e.writerOwner }, capabilities: t.capabilities, streamUrl: t.sandbox_url, token: t.token, threadId: t.thread_id, queryText: e.queryText, filters: t.filters ?? e.filters, claimToken: t.claim_token, claimAcquired: t.claim_acquired, trackerJobId: t.tracker_job_id, turnId: n, controlProtocol: V(t.control_protocol), dispatchProtocol: _t(t), clientInstanceId: a, dispatchOwner: t.dispatch_owner, startupAttemptId: t.startup_attempt_id ?? e.startupAttemptId, failedUploads: r, pendingUploadFailures: e.pendingUploadFailures };
}
async function Pe(t, e, n, r) {
  const a = K(t), s = le(t), c = E(t, s), i = g(t) ?? (a && typeof a == "object" && "starting" in a ? a.request : void 0);
  if (!i || !n()) return false;
  const o = await te(t, e.startupAttemptId, r, i.writerOwner);
  if (!o || !n() || c && !E(t, s) || K(t) !== a) return false;
  if (o.answered) return yt(t), true;
  if (o.dispatch_owner !== "backend" || o.tracker_job_id !== e.trackerJobId || o.turn_id !== e.turnId || o.startup_attempt_id !== e.startupAttemptId) throw new Error("The accepted sandbox identity changed during attachment.");
  return Z(t, kt(o, i, e.turnId, o.failed_uploads ?? [], F())), true;
}
const me = 1e4;
class I extends Error {
  constructor() {
    super("The sandbox startup was cancelled."), this.name = "StartupCancelledError";
  }
}
const x = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), k = new Y(), z = new Y();
function st(t) {
  const e = k.pending.get(t);
  if (e) return e;
  const n = z.pending.get(t);
  return n?.context.activeRequest ? { context: n.context.activeRequest, promise: n.promise } : void 0;
}
const xt = (t, e) => e === "answered" ? yt(t) : _e(t), Re = (t) => !!(t && t.model !== "instant" && (t.use_pi_cli || t.use_pi_sandbox)), it = async (t, e, n, r, a, s, c) => {
  const i = V(t.control_protocol);
  let o = false;
  const { data: d } = await _.post(`${t.sandbox_url}/query`, { query_text: n, thread_id: t.thread_id, query_hash: e, filters: r, answer_style: t.answer_style, backend_url: t.backend_url, backend_jwt: t.backend_jwt, claim_token: t.claim_token, dispatch_receipt: t.dispatch_protocol === "receipt", client_instance_id: s, permission_opt_out: true, live_document_base_sha256: t.live_document_base_sha256 ?? "", live_document_attestation_token: t.live_document_attestation_token ?? "", failed_uploads: a ?? [] }, { headers: { Authorization: `Bearer ${t.token}` }, withCredentials: false, timeout: Qt, ...c && { signal: c } }).catch((l) => {
    if (c?.aborted) throw new I();
    if (!Yt(l) && i === "legacy" && t.claim_acquired === false && _.isAxiosError(l) && l.response?.status === 409) return o = true, { data: { turn_id: "", from_seq: 0 } };
    throw l;
  });
  if (typeof d?.turn_id != "string" || !d.turn_id && !o) throw new Error("The sandbox did not return a turn identity.");
  return d;
}, Ut = async (t, e) => {
  if (!(!e.claim_acquired || e.dispatch_protocol !== "receipt" || !e.tracker_job_id)) return ke(t, e.claim_token, e.tracker_job_id);
}, ge = async (t, e, n, r, a, s) => {
  const c = [...n.failedUploads ?? []];
  try {
    const i = await it(t, e, n.queryText, r, c, a, s);
    return { session: t, started: i, failedUploads: c };
  } catch (i) {
    if (t.dispatch_protocol !== "receipt" || !Xt(i)) throw i;
    const o = await it(t, e, n.queryText, r, c, a, s);
    return { session: t, started: o, failedUploads: c };
  }
}, H = async (t, e, n = false, r = false) => {
  A(e.writerOwner);
  const { threadId: a, filters: s } = e;
  e.startupAttemptId ??= window.crypto.randomUUID();
  const c = new AbortController(), i = () => c.abort();
  e.writerOwner?.signal.addEventListener("abort", i, { once: true }), U.set(t, c), (!g(t) || n) && Tt(t, e);
  try {
    const o = await qt(t, a, s, n, e, c.signal);
    if (A(e.writerOwner), o.answered) {
      if (!r) return "answered";
      const u = await pt(t, c.signal).catch((b) => {
        S("pi.start.settled_receipt_unread", { queryHash: t, startupAttemptId: e.startupAttemptId, errorKind: b instanceof Error ? b.name : "unknown", httpStatus: _.isAxiosError(b) ? b.response?.status : void 0 });
      });
      if (c.signal.aborted) throw new I();
      if (!u) throw new Mt();
      return he(u, e.startupAttemptId) ? (e.startupAttemptId = window.crypto.randomUUID(), e.backendStartupOwned = false, e.refreshTransport = void 0, S("pi.start.settled_receipt_retry", { queryHash: t, startupAttemptId: e.startupAttemptId }), await H(t, e, true)) : "answered";
    }
    if (o.regenerating) return "regenerating";
    if (c.signal.aborted) throw new I();
    o.dispatch_owner === "backend" && o.startup_attempt_id && (e.startupAttemptId = o.startup_attempt_id, e.backendStartupOwned = true);
    const d = o.filters ?? s, l = F(), f = o.dispatch_owner === "backend" ? { session: o, started: { turn_id: o.turn_id, from_seq: 0 }, failedUploads: o.failed_uploads ?? [] } : await ge(o, t, e, d, l, c.signal).catch(async (u) => {
      if (u instanceof I || D(u) || G(u)) throw u;
      let b = u;
      try {
        const v = await Ut(t, o);
        x.delete(t), v?.accepted && (b = new Error("This answer started, but its live connection was lost. Reload in a moment to see its progress."));
      } catch (v) {
        x.set(t, o), console.error("Resolve sandbox dispatch failed:", v);
      }
      throw b;
    });
    if (c.signal.aborted) throw new I();
    const w = f.session, p = kt(w, e, f.started.turn_id, f.failedUploads, l);
    return S("pi.start.target_ready", { queryHash: t, startupAttemptId: e.startupAttemptId, turnId: p.turnId, trackerJobId: p.trackerJobId, clientInstanceId: p.clientInstanceId, dispatchOwner: p.dispatchOwner, dispatchProtocol: p.dispatchProtocol, failedUploadCount: p.failedUploads?.length }), Z(t, p), be(t, p, e.failedUploads ?? []);
  } catch (o) {
    throw c.signal.aborted ? new I() : o;
  } finally {
    e.writerOwner?.signal.removeEventListener("abort", i), U.get(t) === c && U.delete(t);
  }
}, he = (t, e) => t.state === "failed" && t.retryable === true && t.ending !== "stopped" && !!e && t.startup_attempt_id === e;
class Mt extends O {
  constructor() {
    super("We couldn't check this answer's status. Please try again."), this.name = "SettledReceiptUnreadError";
  }
}
const be = async (t, e, n) => {
  const r = new Set((e.failedUploads ?? []).map((l) => C(l)[0])), a = [...new Map([...n.filter((l) => !r.has(C(l)[0])), ...e.pendingUploadFailures ?? []].map(C)).values()];
  if (!a.length) return e;
  const s = `Some attached files could not be read: ${a.map((l) => `${l.filename ?? "attachment"} (${l.error ?? "unavailable"})`).join("; ")}.`, c = () => g(t) === e && E(t, e);
  if (!c()) return g(t) ?? e;
  const i = await ut(t, e, "steer", `${s} Acknowledge these attachment failures and treat the files as unavailable sources.`, "reader_steer", void 0, c).catch(() => {
    console.error("Attachment failure guidance was not delivered.");
  }), o = { ...e, failedUploads: i?.accepted ? [...e.failedUploads ?? [], ...a] : e.failedUploads, pendingUploadFailures: i?.accepted ? [] : a, startupWarning: i?.accepted ? void 0 : s }, d = g(t);
  return d !== e ? d ?? o : E(t, e) ? (Z(t, o), g(t) ?? o) : o;
}, ve = (t) => t instanceof Mt ? t.message : D(t) || wt(t) ? "This answer is still starting. Reconnect to check its progress." : !_.isAxiosError(t) && t instanceof Error ? t.message : Se(t) ?? "We couldn't start this answer. Please try again.", Se = (t) => {
  if (!_.isAxiosError(t)) return;
  const e = t.response?.data?.reader_message;
  return typeof e == "string" && e.trim() ? e : void 0;
}, Ae = (t, e, n) => {
  const r = D(n) || wt(n) || G(n);
  throw we(t, { failed: ve(n), request: e, uncertain: r }), X(r ? "pi_frontend_start_uncertain" : "pi_frontend_start_failed", { queryHash: t, startupAttemptId: e.startupAttemptId, errorKind: n instanceof Error ? n.name : "unknown", httpStatus: _.isAxiosError(n) ? n.response?.status : void 0 }), n;
}, ct = async (t, e, n, r, a, s = false, c, i, o = false) => {
  A(i);
  const d = g(t);
  if (d) return d;
  const l = K(t);
  if (l === "regenerating" || l === "answered") return l;
  if (M.has(t) && !s) return "cancelled";
  const f = Et(t);
  if (f && !s && !f.uncertain) throw new Error(f.failed);
  const w = k.pending.get(t)?.context ?? (f?.uncertain ? f.request : { queryText: e, threadId: n, filters: r, startupAttemptId: c, ...i !== void 0 && { writerOwner: i }, ...c && { backendStartupOwned: true } });
  return Ee(w, a), k.run(t, w, () => Ct(t, w, s, o));
}, $e = async (t, e, n, r, a) => {
  const s = g(t);
  if (s?.startupAttemptId === a) return s;
  const c = k.pending.get(t);
  if (c) {
    if (c.context.startupAttemptId === a) {
      const d = await c.promise;
      return typeof d == "string" && d === "cancelled" ? Promise.reject(new Error("The continued answer could not attach to its workspace.")) : d;
    }
    throw new Error("Another workspace startup is already being attached.");
  }
  const i = { queryText: e, threadId: n, filters: r, startupAttemptId: a, backendStartupOwned: true };
  It(t), Tt(t, i);
  const o = await k.run(t, i, () => Ct(t, i, false));
  if (o === "cancelled") throw new Error("The continued answer could not attach to its workspace.");
  return o;
};
function Ee(t, e) {
  if (!e?.length) return;
  const n = new Map((t.failedUploads ?? []).map(C));
  for (const r of e) n.set(...C(r));
  t.failedUploads = [...n.values()];
}
function C(t) {
  return [JSON.stringify([t.filename, t.error]), t];
}
const Ct = async (t, e, n, r = false) => {
  It(t), S("pi.start.requested", { queryHash: t, startupAttemptId: e.startupAttemptId, attachmentCount: e.failedUploads?.length });
  const a = await Rt("pi.start.acceptance", { queryHash: t, startupAttemptId: e.startupAttemptId }, () => H(t, e, n, r)).catch((s) => s instanceof I ? (M.set(t, { ...e }), "cancelled") : Ae(t, e, s));
  return (a === "answered" || a === "regenerating") && xt(t, a), a;
}, Le = async (t) => {
  const e = Et(t);
  if (!e && M.has(t)) {
    await k.pending.get(t)?.promise?.catch(() => {
    });
    const o = M.get(t);
    return o ? (M.delete(t), await ct(t, o.queryText, o.threadId, o.filters, o.failedUploads, true, void 0, o.writerOwner) === "answered" ? "answered" : true) : false;
  }
  if (!e) return false;
  x.has(t) && (await Ut(t, x.get(t)), x.delete(t));
  const { queryText: n, threadId: r, filters: a, failedUploads: s } = e.request;
  return await ct(t, n, r, a, s, !e.uncertain, void 0, e.request.writerOwner, !!e.uncertain) === "answered" ? "answered" : true;
}, De = async (t, e = false) => {
  const n = z.pending.get(t);
  if (n) return n.promise;
  const r = g(t);
  if (!r) return;
  const a = { target: r, retryTerminalFailure: e };
  return z.run(t, a, () => Ie(t, a));
}, Ie = async (t, e) => {
  const n = e.retryTerminalFailure ? { ...e.target, startupAttemptId: window.crypto.randomUUID(), backendStartupOwned: false } : { ...e.target, backendStartupOwned: e.target.dispatchOwner === "backend", refreshTransport: true }, r = await H(t, e.activeRequest = n, e.retryTerminalFailure);
  return (r === "answered" || r === "regenerating") && xt(t, r), r === "cancelled" ? void 0 : r;
}, Te = async (t, e, n, r, a = e === "stop" ? "reader_stop" : "reader_steer", s) => {
  if (S(`pi.control.${e}.requested`, { queryHash: t }), !E(t, r)) return { control_id: "", accepted: false, reason: "stale_target", phase: "terminal" };
  const c = g(t), i = r && "streamUrl" in r ? r : r && "starting" in r && c?.startupAttemptId === r.request.startupAttemptId ? c : void 0;
  if (!i) {
    if (e !== "stop") return { control_id: "", accepted: false, reason: "no_target", phase: "terminal" };
    const o = st(t);
    if (!r || !("starting" in r) || o?.context !== r.request) return { control_id: "", accepted: false, reason: r ? "stale_target" : "no_target", phase: "terminal" };
    const d = o?.context.startupAttemptId;
    if (!d) return { control_id: "", accepted: false, reason: "no_target", phase: "terminal" };
    const l = U.get(t), w = (await ye(t, d, a).catch((u) => {
      throw X("pi_frontend_stop_failed", { queryHash: t, startupAttemptId: d, errorKind: u instanceof Error ? u.name : "unknown" }), u;
    })).data;
    if (typeof w?.accepted != "boolean" || typeof w.reason != "string" || !["running", "terminal"].includes(w.phase ?? "")) throw new Error("The server returned an invalid startup cancellation result.");
    const p = { control_id: "", accepted: w.accepted, reason: w.reason, phase: w.phase };
    if (!E(t, r)) return { ...p, accepted: false, reason: "stale_target" };
    if (p.reason === "stale" && r.request.startupAttemptId !== d) return Te(t, e, n, r, a, s);
    if (p.reason === "already_started") {
      await o.promise.catch(() => {
      });
      const u = g(t);
      if (E(t, r) && u && u.startupAttemptId === r.request.startupAttemptId) return dt(t, u, e, n, r, a, s);
    }
    return l && st(t)?.context === r.request && U.get(t) === l && (p.accepted || p.reason === "stale") && l.abort(), S(`pi.control.${e}.result`, { queryHash: t, startupAttemptId: d, errorKind: p.accepted ? void 0 : p.reason }), p;
  }
  return dt(t, i, e, n, r, a, s);
}, dt = (t, e, n, r, a, s, c) => {
  const i = () => E(t, a), o = () => ({ control_id: "", accepted: false, reason: "stale_target", phase: "terminal" });
  return ut(t, e, n, r, s, c, i).then((d) => (S(`pi.control.${n}.result`, { queryHash: t, startupAttemptId: e.startupAttemptId, turnId: e.turnId, errorKind: d.accepted ? void 0 : d.reason }), d)).catch(async (d) => {
    if (!i()) return o();
    const l = _.isAxiosError(d);
    if (!l || !d.response || d.response.status >= 500) try {
      const f = await pt(t, new AbortController().signal);
      if (!i()) return o();
      const w = g(t);
      if (w && fe(t, f, w)) return { control_id: "", accepted: false, reason: "already_terminal", phase: "terminal" };
    } catch {
    }
    throw X("pi_frontend_control_failed", { queryHash: t, startupAttemptId: e.startupAttemptId, turnId: e.turnId, errorKind: d instanceof Error ? d.name : "unknown", httpStatus: l ? d.response?.status : void 0, controlIntent: n, controlFailure: l ? d.response ? "http_error" : "transport_error" : "invalid_acknowledgement" }), d;
  });
}, ye = async (t, e, n) => {
  const r = { query_hash: t, startup_attempt_id: e, control_id: window.crypto.randomUUID(), client_instance_id: F(), source: n };
  for (let a = 0; a < 2; a += 1) try {
    return await _.post(`${T}/api/agent/session/cancel`, r, { withCredentials: true, timeout: me });
  } catch (s) {
    if (!(_.isAxiosError(s) && (!s.response || s.response.status >= 500)) || a === 1) throw s;
  }
  throw new Error("The startup cancellation request did not complete.");
}, ke = async (t, e, n) => {
  if (!e) throw new Error("A sandbox claim token is required.");
  return (await _.post(`${T}/api/agent/release`, { query_hash: t, claim_token: e, ...n ? { tracker_job_id: n, dispatch_failed: true } : {} }, { withCredentials: true })).data;
};
export { Te as a, g as b, de as c, ce as d, K as e, De as f, le as g, ue as h, E as i, Oe as j, pt as k, Le as l, Pe as m, Re as n, ct as o, $e as p, Ce as q, ke as r, je as s };
