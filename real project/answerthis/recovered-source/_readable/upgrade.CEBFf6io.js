import { a2 as o, bu as l, bv as c, bw as u, bx as d, p, by as b, e as _, bz as h, z as y, b2 as m, s as g, F as f, r as w } from "./utils.B3KshGJL.js";
import { a as n, aI as I } from "./index.B4KJdnIm.js";
const q = { "research-answer": { label: "Research question", icon: f, actionId: "quick_qa" }, "search-evidence": { label: "Find papers", icon: g, actionId: "find_papers" }, "research-plan": { label: "Research gaps", icon: m, actionId: "research_gaps" }, "reading-sources": { label: "Chat with papers", icon: y, actionId: "paper_chat" }, "data-and-figures": { label: "Data analysis", icon: h, actionId: "data_analysis" }, "literature-review": { label: "Literature review", icon: _, actionId: "literature_review" }, "academic-writing": { label: "Write a section", icon: b }, "grant-and-protocol": { label: "Draft a research proposal", icon: p, actionId: "quick_qa", answerStyle: "grant" }, "drug-discovery": { label: "Drug discovery", icon: d, actionId: "quick_qa" }, presentations: { label: "Presentation", icon: u, actionId: "presentation" }, documents: { label: "Convert or export", icon: c }, citations: { label: "Check my citations", icon: l }, "create-skill": { label: "Create my own skill", icon: o } };
function s(e) {
  return typeof e == "object" && e !== null;
}
function F(e) {
  return s(e) ? `mine:${e.id}` : e;
}
function x(e, a) {
  const i = { ...e };
  return delete i.skill, delete i.userSkillId, s(a) ? i.userSkillId = a.id : a && (i.skill = a), i;
}
var v = ((e) => (e.TopBarPill = "top_bar_pill", e.ModelPillMax = "model_pill_max", e.HomeBanner = "home_banner", e.SidebarFooter = "sidebar_footer", e.SidebarGem = "sidebar_gem", e.FileSize = "file_size", e.LegacyHome = "legacy_home", e.LegacyReview = "legacy_review", e.LegacySearch = "legacy_search", e.GettingStarted = "getting_started", e))(v || {});
function k() {
  const { openUpgradePopup: e } = n();
  return w.useCallback((a) => e(a), [e]);
}
function S(e) {
  const { user: a } = n(), { openModal: i } = I(), r = k(), t = a?.paywalled === true && a.subscription_paused === true;
  return { paused: t, openPlan: () => t ? i("settings") : r(e) };
}
export { q as S, v as U, k as a, s as i, F as s, S as u, x as w };
