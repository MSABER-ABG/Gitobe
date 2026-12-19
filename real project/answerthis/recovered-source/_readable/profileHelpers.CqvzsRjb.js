import { cF as a, A as p, cJ as b } from "./index.B4KJdnIm.js";
import { s as f, a as l } from "./onboardingSession.BvFeQ556.js";
const _ = { not_in_library: "This paper is no longer in your own Library folders. If you moved it, move it back to show it again. If you deleted it, remove it here and publish it again.", file_changed: "Its PDF is no longer one you uploaded yourself. Attach the PDF you published to show it again.", file_replaced: "Its PDF is not the one you published. Put that PDF back, or remove it here and publish it again." }, L = (e) => e.not_public ? _[e.not_public] ?? "It cannot be shown right now." : null;
function I(e, t) {
  const r = e.share_path ? new URL(`${f}${e.share_path}`, window.location.origin).href : e.public_url;
  return { url: t ? E(r, t) : r, tracksVisits: !!e.share_path };
}
function m({ url: e, tracksVisits: t }, r) {
  if (!t) return e;
  const s = new URL(e);
  return s.searchParams.set("via", r), s.href;
}
const A = ["researcher-profile"], d = 3, u = 40;
async function T() {
  return (await a.get("/researcher-profile")).data;
}
async function $() {
  return (await a.get("/researcher-profile/progress")).data;
}
async function M() {
  await a.post("/researcher-profile/home-banner/dismiss");
}
async function R(e) {
  return (await a.put("/researcher-profile", e)).data.profile;
}
async function F(e, t) {
  return (await a.get(`/researcher-profile/handle-available?handle=${encodeURIComponent(e)}`, { signal: t })).data;
}
async function U(e, t) {
  const { data: r } = await a.post("/researcher-profile/papers/confirm", { paper_ids: e, revision: t });
  return { papers: r.papers ?? [], skipped: r.skipped ?? [] };
}
async function x(e) {
  const { data: t } = await a.post("/researcher-profile/papers/preview", { paper_ids: e });
  if (typeof t?.revision != "string" || !t.revision) throw new Error("Missing publication revision");
  return t;
}
async function D(e) {
  const { data: t } = await a.post("/researcher-profile/papers/publishable", { paper_ids: e });
  return { ready: t.ready ?? [], skipped: t.skipped ?? [] };
}
async function N(e) {
  await a.delete(`/researcher-profile/papers/${e}`);
}
async function C(e) {
  const { data: t } = await a.post(`/researcher-profile/papers/${e}/linkedin-post`);
  if (typeof t?.text != "string") throw new Error("LinkedIn post response is missing the text");
  return t.text;
}
const n = (e, t, r) => l.isAxiosError(e) && e.response?.status === t && e.response.data?.error === r, H = (e) => n(e, 409, "preview_changed");
function G(e, t) {
  if (n(e, 409, "preview_required")) return "Nothing was published. Refresh AnswerThis and open the preview from your Library to try again.";
  const r = l.isAxiosError(e) && e.response?.status;
  return r === 404 || r === 405 || r === 501 ? "Publishing is being updated. Nothing was published. Try again in a few minutes." : t;
}
const O = (e) => n(e, 404, "not_found"), w = "You have published a lot today. Try again tomorrow.", B = (e) => n(e, 429, "rate_limited");
async function y(e, t) {
  try {
    return (await a.post(`/researcher-profile/papers/${e}/${t}/retry`)).data;
  } catch (r) {
    if (n(r, 409, "not_failed")) return null;
    throw r;
  }
}
const j = (e) => y(e, "slides"), W = (e) => y(e, "podcast"), Y = (e) => `${f}${e}`, E = (e, t) => `${e.replace(/\/+$/, "")}/${t}`, K = (e) => e.replace(/^https?:\/\//, ""), h = (e) => e === "pending" || e === "generating", q = (e) => e.some((t) => !t.not_public && (h(t.slides.status) || h(t.podcast.status) || t.slides_pdf_converting === true));
function z(e) {
  return e.length < d || e.length > u ? `Use ${d} to ${u} characters.` : /^[a-z0-9-]+$/.test(e) ? e.startsWith("-") || e.endsWith("-") || e.includes("--") ? "Hyphens cannot start, end or repeat." : null : "Use lowercase letters, numbers and hyphens only.";
}
const P = { not_owner: "It is not in a Library folder you own.", not_upload: "Only PDFs you uploaded yourself can be published.", not_ready: "It is still being read. Try again in a minute.", already_published: "It is already on your profile.", needs_title: "Its title is the same as its file name. In your Library, check the title and add its authors, then publish it from there.", rate_limited: w }, J = (e) => P[e] ?? "It could not be published.", g = { handle_taken: "That address is taken. Try another.", handle_reserved: "That address is reserved. Try another.", handle_invalid: "Use 3 to 40 lowercase letters, numbers and hyphens.", invalid_url: "Links must start with http:// or https://.", too_long: "This is too long.", too_many: "There are too many items here." }, V = (e) => e && g[e] || "That address is not available.";
function X(e) {
  const t = l.isAxiosError(e) ? e.response?.data : void 0, r = typeof t?.error == "string" ? t.error : "", c = (typeof t?.field == "string" ? t.field : null) ?? (r === "handle_taken" ? "handle" : null);
  return r ? { field: c, message: g[r] ?? (c ? "This value was not accepted. Check it and try again." : "Could not save your profile. Please try again.") } : { field: null, message: "Could not save your profile. Please try again." };
}
const Q = 20, Z = { "application/pdf": [".pdf"] }, ee = "Only PDF files can be submitted.", o = 8;
function te(e) {
  if (e.length <= o) return e.join(", ");
  const t = (e.length - o).toLocaleString("en-US");
  return `${e.slice(0, o).join(", ")} and ${t} more`;
}
async function S(e, t) {
  try {
    return await navigator.clipboard.writeText(e), p.success(t), true;
  } catch {
    return p.error("Could not copy. Select the text and copy it manually."), false;
  }
}
async function re(e, t, r, s = "Link copied.") {
  await S(m(e, r), s) && b("profile_shared", { channel: "copy", target: t, ...e.tracksVisits && { source: r } });
}
function ae(e) {
  const t = Math.max(0, Math.floor(e));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function se(e, t) {
  return [e, t ?? "Now"].filter(Boolean).join(" to ");
}
const i = [{ key: "photo", label: "Add a photo", short: "photo" }, { key: "headline", label: "Add a headline", short: "headline" }, { key: "about", label: "Say what you study", short: "about" }, { key: "paper", label: "Publish your first paper", short: "first paper" }];
function ne(e) {
  const t = i.filter((s) => !e[s.key]);
  return t.length === 0 ? "Profile complete" : `${i.length - t.length} of ${i.length} done \xB7 Left: ${t.map((s) => s.short).join(", ")}`;
}
export { te as A, Y as B, Z as C, ee as D, D as E, I as F, E as G, u as H, N as I, j as J, W as K, Q as M, i as P, A as R, q as a, $ as b, J as c, M as d, G as e, K as f, T as g, S as h, re as i, x as j, U as k, H as l, se as m, z as n, F as o, ne as p, V as q, X as r, O as s, B as t, R as u, w as v, m as w, C as x, ae as y, L as z };
