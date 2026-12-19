import { aN as o } from "./index.B4KJdnIm.js";
function d(e) {
  return ["/slr", "/slr/new", "/slr/:id", "/:workspaceId/slr", "/:workspaceId/slr/new", "/:workspaceId/slr/:id"].some((r) => !!o(r, e));
}
function a(e) {
  const r = ["/:workspaceId/project/:projectId", "/:workspaceId/slr", "/:workspaceId/slr/new", "/:workspaceId/slr/:id", "/:workspaceId/ask-answerthis", "/:workspaceId/recents"];
  for (const s of r) {
    const t = o(s, e)?.params.workspaceId;
    if (t) return t;
  }
  return null;
}
function n(e, r) {
  const s = a(e);
  return s ? `/${s}${r}` : r;
}
function i(e, r) {
  const s = n(e, "/slr/new");
  return r ? `${s}?projectId=${encodeURIComponent(r)}` : s;
}
function l(e, r) {
  const s = n(e, "/slr");
  return r ? `${s}?projectId=${encodeURIComponent(r)}` : s;
}
function w(e, r) {
  return n(e, `/slr/${encodeURIComponent(r)}`);
}
export { w as a, i as b, l as g, d as i };
