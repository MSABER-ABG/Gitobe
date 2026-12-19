import { cF as a } from "./index.B4KJdnIm.js";
async function i(r) {
  const e = await a.get("/default_write_project", { signal: r }), t = e.data.project;
  return { project: t ? { ...t, id: String(t.id) } : null, outsideProject: e.data.outside_project === true, paperChatPrivateDefault: e.data.paper_chat_private_default === true };
}
const o = ["edit", "contribute", "owner"];
function n({ can_write: r, is_shared: e, permission_level: t = "" }) {
  return r !== void 0 ? r : e ? o.includes(t) : !["view", "read"].includes(t);
}
export { n as c, i as g };
