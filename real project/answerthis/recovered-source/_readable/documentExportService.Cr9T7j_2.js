import { a as d, s as u } from "./onboardingSession.BvFeQ556.js";
import { e3 as m, iU as y, kd as R, ke as T, kf as x, kg as S, kh as I, A as p, ki as $, jr as k } from "./index.B4KJdnIm.js";
import { d as P } from "./downloadFile.P66wmhz-.js";
const A = /* @__PURE__ */ new Set(["ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK"]), E = [1e3, 4e3, 1e4], M = [3e4, 6e4, 12e4, 12e4];
function g(e) {
  const { response: t, code: o } = e ?? {};
  return t ? [502, 503, 504].includes(t.status ?? 0) : A.has(o ?? "");
}
function D(e, t) {
  return new Promise((o, r) => {
    if (t?.aborted) return r(t.reason);
    const n = () => {
      clearTimeout(s), r(t.reason);
    }, s = setTimeout(() => {
      t?.removeEventListener("abort", n), o();
    }, e);
    t?.addEventListener("abort", n, { once: true });
  });
}
async function G(e, t = {}) {
  for (let o = 0; ; o += 1) try {
    return await e(M[o]);
  } catch (r) {
    if (t.signal?.aborted || !g(r) || o >= E.length) throw r;
    t.onRetry?.(r), await D(E[o], t.signal);
  }
}
const O = "EndNote Desktop: File \u2192 Import \u2192 Reference Manager (RIS). EndNote Web: Import references \u2192 RIS.", v = "Could not export references to EndNote. Please try again.", H = (e) => `Exported ${e === void 0 ? "references" : `${e} reference${e === 1 ? "" : "s"}`} to EndNote. ${O}`, B = { ris: { path: "export.ris", filename: "answerthis_references.ris", mime: "application/x-research-info-systems; charset=utf-8", failure: v }, bib: { path: "export.bib", filename: "answerthis_references.bib", mime: "application/x-bibtex; charset=utf-8", failure: "Could not export references to BibTeX. Please try again." } };
async function N(e, t) {
  if (t.some(m)) throw new Error(y);
  const o = B[e];
  try {
    const r = await d.post(`${u}/api/references/${o.path}`, { sources: t }, { withCredentials: true, responseType: "blob" });
    await P(r.data, o.filename, o.mime);
  } catch (r) {
    if (d.isAxiosError(r) && !r.response) throw new Error("Couldn't reach the server. Please try again.");
    const n = await I(r);
    throw new Error(n === R.export_failed ? o.failure : n);
  }
}
const K = (e) => N("ris", e), V = (e) => N("bib", e);
function L(e) {
  if (!e || typeof e != "object") return false;
  const { code: t, request: o, response: r } = e;
  if (t === "ECONNABORTED" || t === "ERR_CANCELED") return false;
  if (!r) return o !== void 0;
  const n = r.data;
  return r.status === 400 && (n == null || n instanceof Blob && n.size === 0 || typeof n == "string" && !n.trim());
}
async function f(e, t) {
  try {
    return await e();
  } catch (o) {
    if (t?.aborted || !L(o)) throw o;
    return e();
  }
}
const F = async (e, t) => {
  if ((e.format === "bibtex" || e.format === "ris") && !e.document_id && Object.values(e.sources?.result ?? {}).some(m)) throw new Error(y);
  const o = { title: e.title || "Untitled Document", format: e.format };
  e.document_id && (o.document_id = e.document_id), e.omit_reference_list && (o.omit_reference_list = true), e.document_record && (o.document_record = true);
  const r = e.markdown ?? e.answer;
  if (typeof r == "string" && !r.trim()) o.answer = "", o.sources = { result: {} }, e.citation_style && (o.citation_style = e.citation_style);
  else if (e.markdown) o.markdown = e.markdown, e.citation_style?.filename && (o.csl_path = e.citation_style.filename);
  else if (e.answer && e.sources) o.answer = e.answer, o.sources = e.sources, e.writer_markup && (o.writer_markup = true), e.template && (o.template = e.template), e.citation_style && (o.citation_style = e.citation_style);
  else if (!e.document_id) throw new Error("Provide markdown or (answer + sources) for export");
  const n = await f(() => d.post(`${u}/api/documents/generate`, o, { withCredentials: true, headers: { "Content-Type": "application/json" }, responseType: "blob", timeout: 3e5, ...t ? { signal: t } : {} }), t);
  if (e.template && n.headers["x-document-template"] !== "applied") throw new Error(R.export_template_unavailable);
  if (e.omit_reference_list && n.headers["x-reference-list-omitted"] !== "true") throw new Error("Reference-free export is not available yet. Please try again after the app is updated.");
  const s = T(x(n.headers)), { contentType: a, filename: c } = S(e.format, n.headers, "document");
  return { blob: new Blob([n.data], { type: a }), filename: c, contentType: a, notice: s };
}, b = { pdf: "PDF", docx: "Word (DOCX)", latex: "LaTeX", markdown: "Markdown", bibtex: "BibTeX", ris: "RIS" }, W = (e) => `Document exported as ${e} in a ZIP file, with the characteristics of included studies as Supplementary Table S1 (XLSX and CSV)`;
async function C(e, t, o, r) {
  try {
    const { blob: n, filename: s, contentType: a, notice: c } = await o(), l = window.URL.createObjectURL(n), i = document.createElement("a");
    i.href = l, i.download = s, i.style.display = "none", document.body.appendChild(i), i.click(), setTimeout(() => {
      i.remove(), window.URL.revokeObjectURL(l);
    }, 100);
    const w = [c, t].filter(Boolean).join(" ");
    w ? p.warning(w) : e !== "latex" && $(a) ? p.success(W(b[e])) : p.success(`Document exported as ${b[e]}${e === "ris" ? `. ${O}` : ""}`);
  } catch (n) {
    if (r?.aborted) return;
    const s = await I(n);
    throw p.error(s), new k(s);
  }
}
const J = (e) => C(e.format, e.notice, () => F(e));
function X(e) {
  const t = e?.response?.status;
  return t === 404 || t === 405;
}
function _(e, t) {
  const o = T(x(t.headers)), { contentType: r, filename: n } = S(e, t.headers, "document");
  return { blob: new Blob([t.data], { type: r }), filename: n, contentType: r, notice: o };
}
const h = { first: 1e3, longest: 5e3 }, j = 20 * 6e4, q = 5;
async function U(e, t) {
  const o = Date.now() + j;
  let r = h.first, n = 0;
  for (; ; ) {
    await D(r, t);
    try {
      const { data: s } = await d.get(e, { withCredentials: true, timeout: 3e4, ...t ? { signal: t } : {} });
      if (n = 0, s.state === "finished") return s;
    } catch (s) {
      const a = g(s) || L(s);
      if (n += 1, t?.aborted || !a || n >= q) throw s;
    }
    if (Date.now() + r > o) throw Object.assign(new Error("The export took too long"), { code: "ECONNABORTED" });
    r = Math.min(r * 1.5, h.longest);
  }
}
const Q = (e) => C(e.format, void 0, async () => {
  const { signal: t } = e, o = { withCredentials: true, ...t ? { signal: t } : {} }, r = { runId: e.runId, format: e.format, ...e.citationStyleId ? { style: e.citationStyleId } : {} };
  let n;
  try {
    n = await f(() => d.post(`${u}/slr/write-up/exports`, r, { ...o, timeout: 6e4 }), t);
  } catch (i) {
    if (!X(i)) throw i;
    const w = await f(() => d.get(`${u}/slr/write-up`, { ...o, params: r, responseType: "blob", timeout: 3e5 }), t);
    return _(e.format, w);
  }
  const { exportId: s } = n.data, { result: a, failure: c } = await U(`${u}/slr/write-up/exports/${encodeURIComponent(s)}`, t);
  if (a !== "succeeded") throw { response: { status: c?.status ?? 502, data: c?.body ?? null } };
  const l = await f(() => d.get(`${u}/slr/write-up/exports/${encodeURIComponent(s)}/file`, { ...o, responseType: "blob", timeout: 3e5 }), t);
  return _(e.format, l);
}, e.signal);
async function ee(e) {
  const { signal: t } = e, o = { withCredentials: true, ...t ? { signal: t } : {} }, r = `${u}/slr/rob-figure/exports`, n = await f(() => d.post(r, { runId: e.runId, plot: e.plot }, { ...o, timeout: 6e4 }), t), s = `${r}/${encodeURIComponent(n.data.exportId)}`, { result: a, failure: c, figure: l } = await U(s, t);
  if (a !== "succeeded") throw { response: { status: c?.status ?? 502, data: c?.body ?? null } };
  const i = await f(() => d.get(`${s}/file`, { ...o, responseType: "blob", timeout: 3e5 }), t);
  return { blob: new Blob([i.data], { type: "image/png" }), figure: l ?? e.plot };
}
export { H as a, V as b, G as c, K as d, J as e, ee as f, Q as g, X as q, F as r, D as w };
