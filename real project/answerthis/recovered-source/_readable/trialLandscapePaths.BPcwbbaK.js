import { aN as n } from "./index.B4KJdnIm.js";
const c = ["/:workspaceId/project/:projectId", "/:workspaceId/slr", "/:workspaceId/slr/new", "/:workspaceId/slr/:id", "/:workspaceId/ask-answerthis", "/:workspaceId/trial-landscape", "/:workspaceId/trial-landscape/new", "/:workspaceId/trial-landscape/:runId"];
function o(a) {
  for (const r of c) {
    const e = n(r, a)?.params.workspaceId;
    if (e) return e;
  }
  return null;
}
function s(a, r) {
  const e = o(a);
  return e ? `/${e}${r}` : r;
}
function p(a) {
  return s(a, "/trial-landscape/new");
}
function d(a, r) {
  return s(a, `/trial-landscape/${r}`);
}
export { d as a, p as g };
