import { a as s, s as o } from "./onboardingSession.BvFeQ556.js";
import "./index.B4KJdnIm.js";
const a = () => `${o}/api/library/saved-searches`, d = { types: [], folderIds: [] };
async function p(e, r) {
  return (await s.get(`${a()}/facets`, { withCredentials: true, params: { ...n(e), search_term: r || void 0 } })).data;
}
const n = ({ workspaceId: e, projectId: r }) => ({ workspace_id: e, project_id: r || void 0 });
async function u(e, r) {
  return (await s.get(a(), { withCredentials: true, paramsSerializer: { indexes: null }, params: { ...n(e), search_term: r.searchTerm || void 0, types: r.filters?.types.length ? JSON.stringify(r.filters.types) : void 0, folder_id: r.filters?.folderIds.length ? r.filters.folderIds : void 0, sort_by: r.sort.sort_by, sort_order: r.sort.sort_order, page: r.page, limit: r.limit ?? 20 } })).data;
}
async function l(e) {
  return (await s.get(`${a()}/count`, { withCredentials: true, params: n(e) })).data.count;
}
async function v(e) {
  return (await s.get(`${a()}/${encodeURIComponent(e)}`, { withCredentials: true })).data.entry;
}
async function h(e, r) {
  return (await s.put(`${a()}/${encodeURIComponent(e)}`, r === void 0 ? {} : { project_id: r }, { withCredentials: true })).data.entry;
}
async function S(e) {
  await s.delete(`${a()}/${encodeURIComponent(e)}`, { withCredentials: true });
}
async function m(e) {
  return (await s.post(`${a()}/remove`, { canvas_ids: e }, { withCredentials: true })).data;
}
async function y(e, r) {
  return (await s.post(`${a()}/move`, { canvas_ids: e, project_id: r }, { withCredentials: true })).data;
}
async function f(e) {
  return (await s.get(`${a()}/${encodeURIComponent(e)}/preview`, { withCredentials: true })).data;
}
function w(e, r) {
  if (s.isAxiosError(e)) {
    const t = e.response?.data?.error;
    if (t) return t;
  }
  return r;
}
const g = { all: ["savedSearches"], entry: (e) => ["savedSearches", "entry", e], count: (e) => ["savedSearches", "count", e.workspaceId, e.projectId ?? null], preview: (e) => ["savedSearches", "preview", e] };
export { d as E, w as a, h as b, v as c, p as d, m as e, l as f, f as g, u as l, y as m, S as r, g as s };
