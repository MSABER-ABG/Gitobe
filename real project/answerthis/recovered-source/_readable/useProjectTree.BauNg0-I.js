import { fY as o, aH as d, ar as p, b as f, aG as m } from "./index.B4KJdnIm.js";
import { a as i, s as a } from "./onboardingSession.BvFeQ556.js";
function j(t) {
  return t.map((e) => ({ id: Number(e.id), project_name: e.project_name, subject: e.subject, parent_project_id: e.parent_project_id == null ? null : Number(e.parent_project_id), created_at: e.created_at ?? null, is_shared: e.is_shared, counts: { papers: 0, searches: 0 }, children: [] }));
}
async function _(t) {
  return (await i.get(`${a}/projectTree`, { withCredentials: true, params: { workspace_id: t } })).data;
}
async function w(t, e) {
  const r = await i.post(`${a}/moveProject`, { projectId: t, newParentId: e }, { withCredentials: true });
  return o(), r.data;
}
function g(t) {
  return { own: t.filter((e) => !e.is_shared), shared: t.filter((e) => e.is_shared) };
}
async function y(t, e) {
  if (t.children.length !== 0 || t.counts.papers !== 0 || t.counts.searches !== 0 || t.deletion_counts?.documents !== 0 || t.deletion_counts.canvases !== 0 || t.deletion_counts.reviews || t.deletion_counts.scheduled_answers) return false;
  const r = await d({ project_id: String(t.id), workspace_id: e, page: 1, limit: 1, scope: "direct" });
  return r.items.length === 0 && !r.pagination.has_more;
}
function c(t, e = 0) {
  return t.flatMap((r) => [{ id: String(r.id), project_name: r.project_name, subject: e === 0 ? r.subject : void 0, depth: e, permission_level: r.permission_level, parent_project_id: r.parent_project_id }, ...c(r.children, e + 1)]);
}
function b(t) {
  return c(t).filter((e) => e.permission_level !== "view");
}
function l(t, e) {
  for (const r of t) {
    if (String(r.id) === e) return r;
    const s = l(r.children, e);
    if (s) return s;
  }
  return null;
}
function P(t, e) {
  return e ? l(t, e)?.permission_level ?? "view" : "owner";
}
function T(t) {
  const e = {}, r = (s) => {
    for (const n of s) n.permission_level && (e[n.id] = n.permission_level), r(n.children);
  };
  return r(t), e;
}
function k(t) {
  const e = {}, r = (s) => {
    for (const n of s) e[n.id] = n.project_name, r(n.children);
  };
  return r(t), e;
}
function F(t, e) {
  return !t?.length || t.some((r) => e[r] !== "view");
}
async function S(t, e) {
  const r = await i.post(`${a}/createProject`, { projectName: t, parentProjectId: e }, { withCredentials: true });
  return o(), r.data;
}
function u(t) {
  return t.map((e) => ({ ...e, children: u(e.children ?? []) }));
}
function N(t) {
  const { activeWorkspace: e } = p(), r = e?.id, s = t ?? r, n = f({ queryKey: m.tree(s), queryFn: async () => u(await _(s)), enabled: !!s, staleTime: 2 * 60 * 1e3 });
  return { ...n, workspaceId: s, activeWorkspaceId: r, isLoading: n.isPending };
}
export { l as a, j as b, S as c, T as d, P as e, b as f, c as g, k as h, y as i, w as m, F as p, g as s, N as u };
