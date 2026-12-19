import { r } from "./utils.B3KshGJL.js";
const m = (o, n) => `${o} ${n}${o === 1 ? "" : "s"}`;
function f({ failed: o, skipped: n, pdfFailures: e = [], placementFailures: i = [], pdfMissing: t = [], pdfAttached: a = 0, alreadyInLibrary: l = 0 }, d = "export") {
  const p = e.length, c = i.length, s = d === "import" ? Math.min(l, n) : 0;
  return [...o > 0 ? [`${o} failed`] : [], ...s > 0 ? [`${s} already in your Library`] : [], ...n - s > 0 ? [`${n - s} skipped`] : [], ...c > 0 ? [`${c} not added to the folder`] : [], ...a > 0 ? [`${m(a, "PDF")} attached`] : [], ...p > 0 ? [`${m(p, "PDF")} not ${d === "import" ? "imported" : "uploaded"}`] : [], ...t.length > 0 ? [`${t.length} without a PDF to import`] : []];
}
const w = (o) => o === "completed" || o === "failed" || o === "unknown", x = () => {
  const o = r.useCallback((i) => {
    const t = { ...i, startTime: /* @__PURE__ */ new Date() };
    return window.importNotifications && window.importNotifications.addImport(t), t.id;
  }, []), n = r.useCallback((i, t) => {
    window.importNotifications && window.importNotifications.updateImport(i, { ...t, ...w(t.status) ? { endTime: /* @__PURE__ */ new Date() } : {} });
  }, []), e = r.useCallback((i) => {
    window.importNotifications && window.importNotifications.dismissImport(i);
  }, []);
  return { addImport: o, updateImport: n, dismissImport: e };
}, N = () => {
  const o = r.useCallback((i) => {
    const t = { ...i, startTime: /* @__PURE__ */ new Date() };
    return window.exportNotifications && window.exportNotifications.addExport(t), t.id;
  }, []), n = r.useCallback((i, t) => {
    window.exportNotifications && window.exportNotifications.updateExport(i, { ...t, ...w(t.status) ? { endTime: /* @__PURE__ */ new Date() } : {} });
  }, []), e = r.useCallback((i) => {
    window.exportNotifications && window.exportNotifications.dismissExport(i);
  }, []);
  return { addExport: o, updateExport: n, dismissExport: e };
};
export { x as a, f as r, N as u };
