import { a as s, s as e } from "./onboardingSession.BvFeQ556.js";
import "./index.B4KJdnIm.js";
const c = ["#A53E5A", "#1F7A48", "#9C1E4B", "#5240B0", "#04499D", "#B54708"];
function p({ workspaceId: a, projectId: t }) {
  return ["library-tags", a, t || "all"];
}
async function g(a = {}) {
  return (await s.get(`${e}/api/tags`, { withCredentials: true, params: { workspace_id: a.workspaceId, project_id: a.projectId || "all" } })).data.tags;
}
async function n(a, t) {
  return (await s.post(a, t, { withCredentials: true })).data.tag;
}
async function d(a, t) {
  return n(`${e}/api/tags`, { name: a, color: t });
}
async function u(a, t, r) {
  return n(`${e}/api/papers/${a}/tags`, { name: t, color: r });
}
function l(a, t) {
  return s.isAxiosError(a) ? a.response?.data?.error || t : a instanceof Error ? a.message : t;
}
async function f(a) {
  await s.delete(`${e}/api/tags/${a}`, { withCredentials: true });
}
async function w(a, t) {
  await s.post(`${e}/api/papers/${a}/tags`, { tag_id: t }, { withCredentials: true });
}
async function $(a, t) {
  await s.delete(`${e}/api/papers/${a}/tags/${t}`, { withCredentials: true });
}
export { c as T, p as a, u as b, d as c, f as d, $ as e, w as f, g as l, l as t };
