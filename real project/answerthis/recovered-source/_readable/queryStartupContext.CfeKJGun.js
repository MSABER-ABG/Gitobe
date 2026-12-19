import { fr as s } from "./index.B4KJdnIm.js";
const f = (t, r) => ({ filters: s(t), failedUploads: r.failed_uploads, startupAttemptId: r.startup_attempt_id }), o = (t) => typeof t == "object" && t !== null && !Array.isArray(t), d = (t) => o(t) && (t.filename === void 0 || typeof t.filename == "string") && (t.error === void 0 || typeof t.error == "string"), a = (t) => {
  if (!o(t) || !o(t.filters)) return;
  const { publicationTypes: r, publicationTypeMode: i } = t.filters;
  if (r != null && (!Array.isArray(r) || !r.every((p) => typeof p == "string")) || i != null && i !== "broad" && i !== "specific" || t.startupAttemptId !== void 0 && typeof t.startupAttemptId != "string" || t.failedUploads !== void 0 && (!Array.isArray(t.failedUploads) || !t.failedUploads.every(d))) return;
  const e = t;
  return { ...e, filters: s(e.filters) };
};
export { a as p, f as q };
