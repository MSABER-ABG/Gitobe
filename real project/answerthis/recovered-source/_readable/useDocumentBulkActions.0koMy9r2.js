import { a as A, j as a, m as N, g1 as P, g2 as k, b3 as M, B as b, g0 as D, g6 as y, A as I, g_ as O } from "./index.B4KJdnIm.js";
import { r as i, L as E } from "./utils.B3KshGJL.js";
import { a as $ } from "./onboardingSession.BvFeQ556.js";
import { d as _, s as q, b as T, u as F, c as B, f as L, e as Q, g as R, a as z } from "./draftImportActivity.B4F8Zqxu.js";
import { K as J, L as K, M as j } from "./OnboardingContext.iDUeKE9X.js";
function U({ scope: e, activity: t, openWhenReady: s }) {
  const r = F(e, t.operationId), o = N(), [u, c] = i.useState(false), d = r.isFetchedAfterMount ? r.data?.status : void 0, f = d === "completed", n = d === "failed", l = r.isError, x = l && $.isAxiosError(r.error) && r.error.response?.status === 404, p = !f && !n && !l, m = r.data?.document?.id, S = m != null && P(D(), String(m)) === "deleted", g = f && !l && !r.isFetching && !S ? m : void 0, v = i.useCallback(() => {
    try {
      B(e, t.operationId);
    } catch {
      c(true);
    }
  }, [e, t.operationId]);
  i.useEffect(() => {
    if (m != null) return S ? v() : k(D(), String(m), v);
  }, [m, S, v]);
  const h = i.useRef(false);
  i.useEffect(() => {
    !s || !g || h.current || document.querySelector(j("import_dropzone")) || (h.current = true, o(`/doc/${g}`));
  }, [s, g, o]), i.useEffect(() => {
    !s || !n || h.current || document.querySelector(j("import_dropzone")) || (h.current = true, M("draft_import_failed"));
  }, [s, n]);
  const w = x ? "This imported document is no longer available." : l ? "Status unavailable. Your import may still be running." : n ? r.data?.message : f ? "Ready to edit" : "Importing your draft\u2026";
  return a.jsxs("li", { "data-onboarding": p ? "import_progress" : void 0, className: "flex flex-wrap items-center gap-3 border-b border-[var(--border-light)] py-3 last:border-0", children: [p && a.jsx(E, { "aria-hidden": true, className: "h-4 w-4 animate-spin text-[var(--text-tertiary)]" }), a.jsxs("div", { className: "min-w-0 flex-1", children: [a.jsx("p", { className: "break-words text-sm font-semibold text-[var(--text-primary)]", children: t.fileName }), a.jsx("p", { role: n || l ? "alert" : "status", className: `text-sm ${n ? "text-red-700" : "text-[var(--text-secondary)]"}`, children: w }), u && a.jsx("p", { role: "alert", className: "text-sm text-red-700", children: "This notice could not be dismissed. Please try again." }), t.sessionOnly && a.jsx("p", { role: "alert", className: "text-sm text-red-700", children: "This browser cannot save import progress. Keep this page open until the import finishes." })] }), g != null && a.jsx(b, { variant: "outline", onClick: () => o(`/doc/${g}`), children: "Open document" }), l && !x && a.jsx(b, { variant: "outline", disabled: r.isFetching, onClick: () => void r.refetch(), children: "Check status" }), !p && a.jsx(b, { variant: "ghost", onClick: v, children: "Dismiss" })] });
}
function le({ projectId: e }) {
  const { user: t } = A(), s = _(t?.id), r = i.useSyncExternalStore(q, () => T(s), () => "[]"), o = i.useMemo(() => JSON.parse(r).filter((n) => !e || n.projectId === e), [r, e]), u = J(), c = K(u) ? u?.seen.draft_import_started : void 0, d = typeof c == "object" ? c.at : void 0, f = o.reduce((n, l) => !n || l.createdAt > n.createdAt ? l : n, void 0);
  return !s || o.length === 0 ? null : a.jsxs("section", { "aria-label": "Draft imports", className: "my-4 rounded-lg border border-[var(--border-light)] bg-[var(--bg-primary)] px-4", children: [a.jsx("h2", { className: "pt-3 text-sm font-semibold text-[var(--text-primary)]", children: "Draft imports" }), a.jsx("ul", { children: o.map((n) => a.jsx(U, { scope: s, activity: n, openWhenReady: d !== void 0 && n === f && n.createdAt >= d }, s + n.operationId)) })] });
}
function Y(e) {
  return e === "delete" ? "deleted" : "moved";
}
function C(e) {
  return `${e} document${e === 1 ? "" : "s"}`;
}
function G(e, t) {
  const s = t.successfulIds.length;
  s && I.success(`${C(s)} ${Y(e)}`);
}
function H(e, t) {
  const s = t.failures.length;
  s && I.error(`${C(s)} failed to ${e}`, { description: R(t.failures) });
}
async function V(e) {
  try {
    await e.invalidateQueries({ predicate: z });
  } catch (t) {
    const s = t instanceof Error ? t.message : String(t);
    I.error("Document refresh failed", { description: s });
  }
}
async function W(e, t) {
  const s = await O(e.id, t);
  Q(s);
}
function X(e) {
  const t = Number(e);
  return Number.isInteger(t) ? t : (I.error("Invalid destination folder"), null);
}
function Z(e, t) {
  const s = new Set(e.successfulIds);
  t((r) => r.filter((o) => !s.has(o)));
}
async function ee(e) {
  e.setPending(e.action);
  try {
    const t = await L(e.ids, e.documents, e.operation);
    Z(t, e.setSelectedIds), G(e.action, t), H(e.action, t), await V(e.queryClient);
  } finally {
    e.setPending(null);
  }
}
function te(e) {
  const [t, s] = i.useState(null), r = i.useCallback((o, u, c) => ee({ action: o, documents: e.documents, ids: u, operation: c, queryClient: e.queryClient, setPending: s, setSelectedIds: e.setSelectedIds }), [e.documents, e.queryClient, e.setSelectedIds]);
  return { pendingAction: t, runBatch: r };
}
function se(e, t) {
  const [s, r] = i.useState(false), o = i.useCallback(async () => {
    await t("delete", e, (c) => y(c.id)), r(false);
  }, [t, e]), u = i.useCallback((c) => t("delete", [c.id], (d) => y(d.id)), [t]);
  return { closeDeleteConfirmation: () => r(false), confirmDelete: o, deleteConfirmationOpen: s, deleteOneDocument: u, openDeleteConfirmation: () => r(true) };
}
function re(e, t, s) {
  const [r, o] = i.useState(false), u = i.useCallback(() => o(true), []), { currentProjectId: c, currentProjectName: d, moveProjects: f, selectedIds: n } = e, l = i.useCallback(async (x) => {
    const p = X(x);
    p !== null && (await s("move", n, (m) => W(m, p)), o(false));
  }, [s, n]);
  return { moveModalProps: { isOpen: r, onClose: () => o(false), onConfirm: l, paperTitle: `${n.length} selected document${n.length === 1 ? "" : "s"}`, sourceProjectName: d || "All Documents", sourceProjectId: c || "", projects: f, isLoading: t === "move" }, openMoveModal: u };
}
function ue(e) {
  const { pendingAction: t, runBatch: s } = te(e), r = se(e.selectedIds, s), o = re(e, t, s);
  return { ...r, ...o, clearSelection: () => e.setSelectedIds([]), isBusy: t !== null };
}
export { le as D, ue as u };
