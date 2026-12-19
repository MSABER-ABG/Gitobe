import { ei as s, b as n, gt as d, gu as i } from "./index.B4KJdnIm.js";
const p = (e) => [...new Set(e)];
function c(e) {
  const a = e.map((r) => u(r)).filter((r) => r.paperIds.length).sort((r, t) => t.paperIds.length - r.paperIds.length);
  return { searches: a, providerIds: p(a.flatMap((r) => r.providers.map((t) => t.id))), paperIds: p(a.flatMap((r) => r.paperIds)) };
}
function u(e) {
  const a = Object.entries(e.paper_ids_by_provider).flatMap(([r, t]) => t?.length ? [{ id: r, label: d(r), paperIds: p(e.paper_ids).filter((o) => t.includes(o)) }] : []);
  return { id: e.id, query: e.query, providers: a, paperIds: p(e.paper_ids) };
}
function f(e) {
  const a = s();
  return n({ queryKey: ["answer-methodology", e, ...a ? [a] : []], queryFn: () => i(e, ...a ? [a] : []), enabled: !!e });
}
const g = (e, a, r = `${a}s`) => `${e} ${e === 1 ? a : r}`;
function h(e) {
  return e >= 1024 * 1024 ? `${(e / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(e / 1024))} KB`;
}
export { g as c, h as f, c as s, f as u };
