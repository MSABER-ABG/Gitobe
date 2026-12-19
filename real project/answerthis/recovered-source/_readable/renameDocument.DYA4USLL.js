import { a, s as i } from "./onboardingSession.BvFeQ556.js";
import { fY as c, fX as f } from "./index.B4KJdnIm.js";
function s(r) {
  return r !== null && typeof r == "object" ? r : {};
}
function m(r) {
  const e = s(r), o = s(s(e.response).data);
  for (const n of ["message", "error", "detail"]) {
    const t = o[n];
    if (typeof t == "string" && t.trim()) return t;
  }
  return r instanceof Error ? r.message : typeof e.message == "string" ? e.message : "Something went wrong. Please try again.";
}
const u = async (r) => {
  try {
    return await r();
  } catch (e) {
    throw e instanceof Error && e.name === "AbortError" ? e : new Error(m(e));
  }
}, p = (r, e) => u(async () => (await a.post(`${i}/writer/${r}`, e, { ...f() })).data);
async function d(r, e) {
  await p("edit-document", { document_id: r, title: e }), c();
}
export { m as a, d as r, u as w };
