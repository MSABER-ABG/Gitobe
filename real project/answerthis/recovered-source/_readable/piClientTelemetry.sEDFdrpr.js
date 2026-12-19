import { dJ as u, dK as d, a1 as p, dL as f, dM as m, dN as h } from "./index.B4KJdnIm.js";
const y = 256, S = "answerthis.browser.pi_client.anomaly.count", w = /* @__PURE__ */ new Set(["pi_frontend_control_failed", "pi_frontend_start_failed", "pi_frontend_start_uncertain", "pi_frontend_stream_gave_up", "pi_frontend_turn_failed"]), i = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(["pi_frontend_control_failed", "pi_frontend_start_failed", "pi_frontend_start_uncertain", "pi_frontend_stop_failed", "pi_frontend_stream_gave_up", "pi_frontend_stream_identity_mismatch", "pi_frontend_turn_failed"]), A = (r) => {
  const t = r.split("/").filter(Boolean), e = t[0] === "slr" ? t[0] : t[1];
  return e === "slr" ? "slr" : t[0] === "doc" || t[0] === "documents" || e === "doc" || e === "documents" ? "writer" : t[0] === "canvas" || e === "canvas" ? "canvas" : "answer";
}, I = () => A(window.location.pathname), b = (r) => {
  if (i.has(r)) return false;
  if (i.size >= y) {
    const t = i.values().next().value;
    t !== void 0 && i.delete(t);
  }
  return i.add(r), true;
}, o = (r) => {
  const t = {};
  return Object.entries({ query_hash: r.queryHash, startup_attempt_id: r.startupAttemptId, turn_id: r.turnId, tracker_job_id: r.trackerJobId, client_instance_id: r.clientInstanceId, elapsed_ms: r.elapsedMs, retry_count: r.retryCount, poll_count: r.pollCount, attachment_count: r.attachmentCount, failed_upload_count: r.failedUploadCount }).forEach(([e, a]) => {
    (typeof a == "string" || typeof a == "number") && (t[e] = a);
  }), t;
}, c = (r, t) => ({ surface: t.surface ?? I(), phase: r, dispatch_owner: t.dispatchOwner ?? "unknown", dispatch_protocol: t.dispatchProtocol ?? "unknown", error_kind: t.errorKind ?? "none", http_status: t.httpStatus ?? 0, online: navigator.onLine, visibility: document.visibilityState, ...t.controlIntent ? { control_intent: t.controlIntent } : {}, ...t.controlFailure ? { control_failure: t.controlFailure } : {} }), O = (r, t = {}) => {
  try {
    d({ category: "pi.client", type: "info", level: "info", message: r, data: { ...c(r, t), ...o(t) } });
  } catch {
  }
}, P = (r, t = {}) => {
  const e = g.has(r) ? r : "pi_frontend_unknown_anomaly", a = [e, t.queryHash ?? "", t.startupAttemptId ?? "", t.turnId ?? ""].join(":");
  if (b(a)) try {
    if (w.has(e)) {
      const n = c(e, { ...t, errorKind: e });
      p(S, 1, { attributes: n }), d({ category: "pi.client", type: "error", level: "warning", message: e, data: { ...n, ...o(t) } });
      return;
    }
    f((n) => {
      Object.entries(c(e, { ...t, errorKind: e })).forEach(([s, l]) => n.setTag(s, l)), n.setContext("pi_client", o(t)), m(e, "warning");
    });
  } catch {
  }
}, C = 1, v = 2, _ = (r, t) => {
  r?.setStatus(t === "ok" ? { code: C } : { code: v, message: t });
}, T = async (r, t, e) => {
  let a = false;
  try {
    return await h({ name: r, op: "pi.client", attributes: { ...c(r, t), ...o(t) } }, async (n) => {
      a = true;
      try {
        const s = await e();
        return _(n, "ok"), s;
      } catch (s) {
        throw _(n, "unknown_error"), s;
      }
    });
  } catch (n) {
    if (a) throw n;
    return e();
  }
}, E = (r, t) => {
  try {
    return u({ name: r, op: "pi.client", attributes: { ...c(r, t), ...o(t) } });
  } catch {
    return;
  }
};
export { _ as a, P as b, O as r, E as s, T as t };
