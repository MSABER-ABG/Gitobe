import { r as y } from "./utils.B3KshGJL.js";
import { c as h, hh as w, b as g, fY as v, ho as D, hk as I, hR as S, hS as b, hT as E, hU as k } from "./index.B4KJdnIm.js";
import { s as R } from "./onboardingSession.BvFeQ556.js";
const M = 5, O = /* @__PURE__ */ new Set(["documents", "libraryAllDocuments", "writer-documents", "projectTree"]);
function m(e) {
  return e.title?.trim() || `Document ${e.id}`;
}
function C(e) {
  return e instanceof Error ? e.message : String(e);
}
function F(e) {
  return { id: e, title: `Document ${e}`, reason: "Document is no longer available" };
}
function N(e) {
  return { id: e.id, title: m(e), reason: "Document is not owned by you" };
}
function T(e, t) {
  const r = t.get(e);
  return r ? r.is_owner === false ? N(r) : r : F(e);
}
function A(e) {
  return "reason" in e;
}
async function L(e, t) {
  return A(e) ? { failure: e } : t(e).then(() => ({ successfulId: e.id }), (r) => ({ failure: $(e, r) }));
}
function $(e, t) {
  return { id: e.id, title: m(e), reason: C(t) };
}
function U(e) {
  return { successfulIds: e.flatMap((t) => t.successfulId ?? []), failures: e.flatMap((t) => t.failure ?? []) };
}
async function x(e, t) {
  const r = new Array(e.length);
  let n = 0;
  const a = async () => {
    for (; n < e.length; ) {
      const o = n++;
      r[o] = await t(e[o]);
    }
  };
  return await Promise.all(Array.from({ length: Math.min(M, e.length) }, a)), r;
}
async function B(e, t, r) {
  const n = new Map(t.map((i) => [i.id, i])), a = e.map((i) => T(i, n)), o = await x(a, (i) => L(i, r));
  return U(o);
}
function J(e) {
  return e.map(({ id: t, title: r, reason: n }) => `${r} (${t}): ${n}`).join(`
`);
}
function K(e) {
  if (!e.status) throw new Error(e.message || "Failed to move document");
}
function W(e) {
  return O.has(String(e.queryKey[0]));
}
const d = /* @__PURE__ */ new WeakMap();
function P(e, t) {
  const r = h(), { addTask: n, removeTask: a } = w(), o = g({ queryKey: ["writer-import-status", e, t], queryFn: ({ signal: s }) => E(t, s), enabled: !!(e && t), retry: b, retryDelay: S, staleTime: 1e3, refetchOnMount: "always", refetchInterval: (s) => {
    if (s.state.status === "error") return false;
    const c = s.state.data?.status;
    return c === "queued" || c === "processing" ? 5e3 : false;
  } }), i = o.data?.status === "completed" && o.isFetchedAfterMount && !o.isFetching && !o.isError;
  return y.useEffect(() => {
    if (!i) return;
    r.invalidateQueries({ predicate: W }), v(r);
    const s = D(), c = o.data;
    if (!s || s.aborted || !c || !t) return;
    const l = d.get(s) ?? /* @__PURE__ */ new Set();
    l.has(t) || (l.add(t), d.set(s, l), I(c.library_upload, c.document?.imported_from ?? "", r, { addTask: n, removeTask: a }, s, t));
  }, [r, i, t, n, a, o.data]), o;
}
const f = "answerthis:draft-imports", u = /* @__PURE__ */ new Map(), _ = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function Y(e, t = R) {
  return e == null ? null : `writer-import:v1:${encodeURIComponent(k(t))}:${e}:`;
}
function p(e) {
  if (!e || typeof e != "object") return false;
  const t = e;
  return typeof t.operationId == "string" && _.test(t.operationId) && typeof t.fileName == "string" && t.fileName.length <= 512 && (t.projectId === null || typeof t.projectId == "string") && Number.isFinite(t.createdAt);
}
function z(e, t) {
  if (!p(t)) throw new Error("Invalid draft import operation");
  const r = e + t.operationId, n = JSON.stringify(t);
  let a = true;
  try {
    localStorage.setItem(r, n), u.delete(r);
  } catch {
    u.set(r, n), a = false;
  }
  return window.dispatchEvent(new Event(f)), a;
}
function G(e, t) {
  const r = e + t;
  localStorage.removeItem(r), u.delete(r), window.dispatchEvent(new Event(f));
}
function H(e) {
  if (!e) return "[]";
  const t = new Map(u);
  try {
    for (let n = 0; n < localStorage.length; n++) {
      const a = localStorage.key(n);
      if (a?.startsWith(e)) {
        const o = localStorage.getItem(a);
        o && !u.has(a) && t.set(a, o);
      }
    }
  } catch {
  }
  const r = [];
  for (const [n, a] of t) if (n.startsWith(e)) try {
    const o = JSON.parse(a);
    p(o) && n === e + o.operationId && r.push({ ...o, sessionOnly: u.has(n) });
  } catch {
  }
  return JSON.stringify(r.sort((n, a) => a.createdAt - n.createdAt || n.operationId.localeCompare(a.operationId)));
}
function V(e) {
  return window.addEventListener(f, e), window.addEventListener("storage", e), () => {
    window.removeEventListener(f, e), window.removeEventListener("storage", e);
  };
}
export { W as a, H as b, G as c, Y as d, K as e, B as f, J as g, z as r, V as s, P as u };
