import { f4 as $, ee as N } from "./index.B4KJdnIm.js";
import { e as w, f as x } from "./authoredBibliography.DvGhVVQ-.js";
const m = (t) => t.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase(), p = (t) => {
  const e = w(t.doi)?.name;
  return e ? x(e) : "";
}, y = (t) => m(N(t)).replace(/[^\p{L}\p{N}]+/gu, " ").trim(), f = (t) => y(t.title), d = (t) => m(A(t.author)[0] ?? "").match(/\p{L}{2,}/gu) ?? [];
function R(t, e) {
  const [a, n] = [p(t), p(e)];
  if (a && n) return a === n;
  const r = f(t);
  if (!r || r !== f(e)) return false;
  const [i, o] = [t, e].map((l) => $(l.date_of_publication));
  if (i && o && i !== o) return false;
  const s = d(t), c = d(e);
  return !s.length || !c.length || s.some((l) => c.includes(l));
}
function A(t) {
  const e = (t ?? "").replace(/\s*\bet al\.?$/i, "").trim(), a = e.split(";"), n = e.split(",");
  return (a.length > 1 ? a : n.length > 1 && n.every((r) => r.trim().includes(" ")) ? n : [e]).map((r) => r.trim()).filter(Boolean);
}
const T = "data-citation-group", u = String.raw`<a href="#([^"]+)">([^<]*)</a>`, b = new RegExp(`${u}(?:[ \\t]*,?[ \\t]*${u})*`, "g"), L = new RegExp(`([ \\t]*,?[ \\t]*)${u}`, "g");
function _(t, e) {
  const a = /* @__PURE__ */ new Map();
  for (const n of e) for (const r of n.sections ?? []) r.id && a.set(r.id, n.id);
  return t.replace(b, (n) => {
    const r = [...n.matchAll(L)].map(([, o, s, c]) => ({ separator: o, id: s, text: c })), i = /* @__PURE__ */ new Map();
    for (const o of r) {
      const s = a.get(o.id) ?? o.id;
      i.set(s, [...i.get(s) ?? [], o]);
    }
    return i.size === r.length ? n : [...i.values()].map(([o, ...s], c) => {
      const l = c === 0 ? "" : o.separator;
      if (!s.length) return `${l}<a href="#${o.id}">${o.text}</a>`;
      const g = [o, ...s].map((h) => h.id).join(" ");
      return `${l}<a href="#${o.id}" ${T}="${g}">${o.text}</a>`;
    }).join("");
  });
}
export { T as C, A as a, _ as g, p, R as s, y as w };
