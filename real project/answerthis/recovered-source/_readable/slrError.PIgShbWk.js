const d = /Contact support with the reference below\.$/;
function u(t, e) {
  return typeof e == "string" && /^[a-f0-9]{32}$/.test(e) ? `${t} Reference: ${e}` : t.replace(d, "Contact support.");
}
function s(t, e = /* @__PURE__ */ new Set()) {
  if (t == null) return null;
  if (typeof t == "string") {
    const o = t.trim();
    return /^<(!doctype|html)\b/i.test(o) ? null : o || null;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (t instanceof Error) {
    const o = t, n = s(o.cause, e);
    if (n) return n;
    const i = s(o.response, e);
    if (i) return i;
    const a = t.message.trim();
    return a ? u(a, o.correlationId) : null;
  }
  if (typeof t != "object" || e.has(t)) return null;
  if (e.add(t), Array.isArray(t)) {
    const o = t.map((n) => s(n, e)).filter((n) => !!n);
    return o.length > 0 ? o.join("; ") : null;
  }
  const r = t;
  for (const o of ["message", "detail", "error", "title", "sanitizedError"]) {
    const n = s(r[o], e);
    if (n) return u(n, r.correlationId);
  }
  for (const o of ["errors", "messages", "issues"]) {
    const n = s(r[o], e);
    if (n) return n;
  }
  for (const o of ["response", "data", "payload", "body"]) {
    const n = s(r[o], e);
    if (n) return n;
  }
  return null;
}
function f(t) {
  const { response: e, code: r } = t ?? {};
  return e ? null : r === "ECONNABORTED" || r === "ETIMEDOUT" ? "the server didn\u2019t answer in time" : r === "ERR_NETWORK" ? "the connection to the server was lost" : null;
}
function E(t) {
  const e = t ?? {}, r = e.response?.data ?? e.data;
  if (!r || typeof r != "object" || r.code !== "INVALID_SEARCH_QUERY") return null;
  const { searchStringId: o, reason: n } = r;
  return typeof o == "string" && typeof n == "string" ? { searchStringId: o, reason: n } : null;
}
function y(t) {
  const e = t?.response?.data;
  return !e || e.code !== "human_review_required" || !e.held_decisions || !Array.isArray(e.paper_ids) ? [] : e.paper_ids.filter((r) => typeof r == "string");
}
function h(t, e) {
  const r = f(e);
  return r ? `Auto-run stopped at ${t}: ${r}, so the step may still have finished. Continue Auto-run to check and go on.` : c(e, `Auto-run stopped at ${t}.`);
}
function c(t, e) {
  return f(t) ? e : s(t) ?? e;
}
function m(t, e) {
  const r = new Error(c(t, e));
  if (t && typeof t == "object") {
    const { response: o, code: n } = t;
    Object.assign(r, { ...o !== void 0 ? { response: o } : {}, ...n !== void 0 ? { code: n } : {} });
  }
  return r;
}
function S(t, e, r) {
  const o = t?.response, n = o?.data;
  if (!n || typeof n != "object") return o?.status === 413 ? "This file is too large to upload. Choose a smaller file." : r;
  if (n.code !== "SLR_OPERATION_RUNNING") return c(t, e);
  const i = n.retry_after_seconds, a = typeof i == "number" && i > 0 ? Math.ceil(i / 60) : null;
  return `Another operation on this review has not finished. Try again in ${a === null ? "a few minutes" : a === 1 ? "about a minute" : `about ${a} minutes`}.`;
}
const l = /* @__PURE__ */ new Set(["UPSTREAM_UNAVAILABLE", "DEPENDENCY_TIMEOUT"]);
function R(t) {
  const e = t, r = e?.errorCode ?? e?.response?.data?.code;
  return typeof r == "string" && l.has(r);
}
const A = "This review was deleted. It is no longer among your systematic reviews.";
export { A as S, S as a, h as b, c as f, y as h, R as i, E as r, m as t, u as w };
