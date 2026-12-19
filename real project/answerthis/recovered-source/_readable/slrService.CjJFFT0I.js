import { g as ts, s as je, a as st, c as rs, A as ss } from "./onboardingSession.BvFeQ556.js";
import { cF as q, gR as ns, fY as ft, e0 as os } from "./index.B4KJdnIm.js";
import { t as N, f as nt } from "./slrError.PIgShbWk.js";
import { k as is } from "./AnswerFetcher.GHlkUSkt.js";
const ee = (e) => e !== null && typeof e == "object" && !Array.isArray(e), V = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 0, as = (e) => typeof e == "string" && e.length > 0 && e.length <= 128, Pt = (e) => typeof e == "string" && /^[a-f0-9]{32}$/.test(e), yt = (e) => Array.isArray(e) && e.every((t) => typeof t == "string");
function cs(e, t) {
  const r = () => {
    throw new Error("Removed records could not be read. Reload the list and try again.");
  };
  if (!ee(e) || e.runId !== t || !V(e.rosterRev) || !V(e.removalRevision) || typeof e.readOnly != "boolean" || !V(e.total) || !(e.nextCursor === null || V(e.nextCursor)) || !Array.isArray(e.records) || e.records.length > 20 || e.records.length > e.total || e.nextCursor !== null && (!e.records.length || e.nextCursor >= e.total)) return r();
  const n = /* @__PURE__ */ new Set();
  for (const s of e.records) {
    if (!ee(s) || !as(s.paperId) || n.has(s.paperId) || !Pt(s.removalId) || !["title", "journal", "date", "removedAt"].every((o) => typeof s[o] == "string") || !yt(s.authors) || s.authors.length > 2 || !yt(s.sources) || s.sources.length > 8 || !V(s.additionalAuthorCount) || !V(s.additionalSourceCount) || !V(s.acquisitionCount) || typeof s.sourceAvailable != "boolean" || s.sourceAvailable !== s.acquisitionCount > 0) return r();
    n.add(s.paperId);
  }
  return e;
}
function ds(e, t, r) {
  const n = ee(e) ? e.recordRemoval : null, s = ee(e) && ee(e.state) ? e.state : null;
  if (!ee(n) || !s || s.runId !== t || n.action !== r.action || n.paperId !== r.paperId || !Pt(n.removalId) || !V(n.rosterRev) || !V(n.removalRevision) || n.removalRevision !== r.removalRevision + 1 || s.rosterRev !== n.rosterRev || !ee(s.selectionSummary) || s.selectionSummary.removalRevision !== n.removalRevision || typeof n.selected != "boolean" || r.action === "remove" && n.selected || r.action === "restore" && n.removalId !== r.removalId) throw new Error("The server confirmation could not be read. Check Removed records before trying again.");
  return n;
}
function mt(e) {
  if (!e || typeof e != "object") throw new Error("Invalid analysis settings");
  const t = e;
  if (typeof t.runId != "string" || !t.runId || t.runId.length > 128 || typeof t.workflowRev != "number" || !Number.isSafeInteger(t.workflowRev) || t.workflowRev < 0 || typeof t.readOnly != "boolean" || !t.stages || typeof t.stages != "object") throw new Error("Invalid analysis settings");
  const r = t.stages;
  for (const n of ["risk_of_bias", "meta_analysis"]) {
    const s = r[n];
    if (!s || typeof s != "object") throw new Error("Incomplete analysis settings");
    const o = s;
    if (typeof o.enabled != "boolean" || o.disabledReason !== null && (typeof o.disabledReason != "string" || o.disabledReason.length > 500)) throw new Error("Invalid analysis control");
  }
  return t;
}
const us = ["risk_of_bias", "meta_analysis", "evidence_grading", "slr_writing"];
function Aa(e) {
  return JSON.stringify([e.cancelled, e.reviewUpdateActive, e.currentStep, e.skippedSteps, us.map((t) => {
    const r = e.stepProgress[t];
    return [e.stepStatuses[t], r?.executionId, r?.status, r?.operationStatus, r?.apiExternalActive];
  })]);
}
const ye = (e) => e !== null && typeof e == "object" && !Array.isArray(e), ie = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 0, gt = (e) => e === null || ie(e), De = (e) => typeof e == "string" && /^[a-f0-9]{64}$/.test(e), ht = (e) => Array.isArray(e) && e.every((t) => typeof t == "string");
function ls(e, t) {
  const r = () => {
    throw new Error("The duplicate comparison could not be read. Reload and try again.");
  };
  if (!ye(e) || e.runId !== t || !ie(e.rosterRev) || !ie(e.reviewRevision) || typeof e.readOnly != "boolean" || !ie(e.totalGroups) || !gt(e.nextCursor) || !Array.isArray(e.groups) || e.groups.length > 10 || e.groups.length > e.totalGroups || e.screenedApart !== void 0 && !(Array.isArray(e.screenedApart) && e.screenedApart.every((s) => Array.isArray(s) && s.every((o) => ye(o) && ["id", "title", "source"].every((i) => typeof o[i] == "string"))))) return r();
  const n = /* @__PURE__ */ new Set();
  for (const s of e.groups) {
    if (!ye(s) || !De(s.id) || n.has(s.id) || typeof s.reportId != "string" || !s.reportId || !De(s.retainedRecordKey) || !ie(s.memberTotal) || s.memberTotal < 2 || !gt(s.nextMemberCursor) || !ht(s.filterReasons) || !Array.isArray(s.members) || !s.members.length || s.members.length > 3 || s.members.length > s.memberTotal) return r();
    n.add(s.id);
    const o = /* @__PURE__ */ new Set();
    for (const i of s.members) {
      if (!ye(i) || !De(i.recordKey) || o.has(i.recordKey) || !["paperId", "title", "journal", "date", "doi", "url", "source", "searchStringId"].every((c) => typeof i[c] == "string") || !ht(i.authors) || !ie(i.additionalAuthorCount) || typeof i.retained != "boolean" || i.available !== void 0 && typeof i.available != "boolean" || i.retained !== (i.recordKey === s.retainedRecordKey) || ![null, "record_id", "doi", "exact_title", "database_fuzzy"].includes(i.matchedBy)) return r();
      o.add(i.recordKey);
    }
  }
  return e.sameFiles !== void 0 && !(Array.isArray(e.sameFiles) && e.sameFiles.every((s) => ye(s) && ["name", "sameAs", "upload"].every((o) => typeof s[o] == "string" && s[o]))) ? r() : e;
}
const ot = { missing_abstract: "missing abstract", publication_date: "publication date", citation_count: "minimum citation count", journal_quality: "journal quality", publication_type: "publication type", journal_name: "journal name", publisher: "publisher", not_peer_reviewed: "peer review required", no_free_full_text: "free full text required", retracted: "retracted paper", reviewer_removed: "removed by the reviewer" };
function ps(e) {
  return Array.isArray(e) && e.length > 0 && e.every((t) => typeof t == "string" && Object.prototype.hasOwnProperty.call(ot, t)) && new Set(e).size === e.length;
}
function Nt(e, t, r = t) {
  if (e === void 0) return;
  if (!Array.isArray(e) || e.length > Math.min(t, 5e4)) throw new Error("Invalid import exclusion details");
  const n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!o || typeof o != "object" || !Array.isArray(o.inputIndices) || !o.inputIndices.length || o.inputIndices.length > Math.min(t, 5e4) || typeof o.canonicalPaperId != "string" || !o.canonicalPaperId || s.has(o.canonicalPaperId) || typeof o.title != "string" || Array.from(o.title).length > 300 || o.titleTruncated !== void 0 && typeof o.titleTruncated != "boolean" || !ps(o.filterReasons)) throw new Error("Invalid import exclusion details");
    s.add(o.canonicalPaperId);
    for (const i of o.inputIndices) {
      if (!Number.isSafeInteger(i) || i < 1 || i > t || n.has(i)) throw new Error("Invalid import exclusion details");
      n.add(i);
    }
    if (n.size > Math.min(r, 5e4)) throw new Error("Invalid import exclusion details");
  }
  return e;
}
function fs(e) {
  return `Not selected at import: ${e.map((t) => ot[t]).join(", ")}.`;
}
function Ia(e, t) {
  return `${fs(e)} ${t ? e.includes("reviewer_removed") ? "Its PDF is kept with it for when it is restored." : "Its PDF is kept with it for when it passes the filters." : "Its PDF was not attached."}`;
}
const Ea = "Known papers added via other methods bypass the review filters. Your screening decisions are kept.", xa = "Database-assigned records use the review filters, including publication date and abstract requirements. Excluded records stay in the import history.", ys = ["sensitivity", "specificity"], ms = ["g1_n", "g1_mean", "g1_sd", "g1_q1", "g1_q3", "g1_events", "g2_n", "g2_mean", "g2_sd", "g2_q1", "g2_q3", "g2_events", "change_mean", "change_sd", "ci_low", "ci_high", "effect_estimate", "effect_ci_low", "effect_ci_high", "effect_se", "ci_level", "tp", "fp", "fn", "tn", "p_value", "g1_ci_low", "g1_ci_high", "g2_ci_low", "g2_ci_high", "effect_g1_n", "effect_g2_n"], gs = ["ci_level", "tp", "fp", "fn", "tn", "p_value", "g1_ci_low", "g1_ci_high", "g2_ci_low", "g2_ci_high", "effect_g1_n", "effect_g2_n"], G = (e) => !!e && typeof e == "object" && !Array.isArray(e), F = (e) => typeof e == "string", ne = (e, t) => F(e) && t.includes(e), z = (e) => F(e) && !!e && e.trim() === e, wt = (e) => F(e) && /^[a-f0-9]{64}$/.test(e), Mt = (e) => typeof e == "number" && Number.isFinite(e), He = (e) => e === null || Mt(e), W = (e) => e === null || F(e), me = (e) => Array.isArray(e) && e.every(z) && new Set(e).size === e.length, bt = (e) => e === "full_text" || e === "abstract", Fe = (e, t) => e.length === t.length && e.every((r) => t.includes(r)), ge = (e, t, r = []) => t.every((n) => Object.prototype.hasOwnProperty.call(e, n)) && Object.keys(e).every((n) => [...t, ...r].includes(n)), $t = (e) => G(e) && Object.values(e).every(W);
function hs(e) {
  if (!G(e) || !ne(e.source_kind, ["reported_contrast", "arm_calculation"]) || !$t(e.source_values) || !He(e.source_effect) || !W(e.source_ci_low) || !W(e.source_ci_high) || !["analysis_effect", "analysis_ci_low", "analysis_ci_high"].every((t) => He(e[t])) || !["difference_factor", "measurement_factor", "instrument_factor"].every((t) => e[t] === 1 || e[t] === -1) || !ne(e.measurement_definition, ["endpoint", "post_minus_baseline", "baseline_minus_post", "as_reported"]) || !ne(e.difference_order, ["intervention_minus_comparator", "comparator_minus_intervention"]) || !ne(e.interpretation, ["normalized", "reported_unpooled"]) || !F(e.axis_context) || !(e.source_direction === void 0 || F(e.source_direction))) return false;
  if (e.standardization !== void 0) {
    const t = e.standardization;
    if (!G(t) || !ne(t.denominator, ["pooled_arm_sd", "pooled_baseline_sd", "unknown", "other"]) || !ne(t.correction, ["hedges_g", "uncorrected_d", "unknown", "other"])) return false;
  }
  return true;
}
function ws(e) {
  return G(e) && ["outcome", "comparison", "timepoint", "instrument", "analysis_population", "adjustment_model", "adjusted", "effect_type", "effect_scale", "group1_label", "group2_label"].every((t) => F(e[t])) && (e.reported_study === void 0 || W(e.reported_study)) && (e.note === void 0 || F(e.note)) && (e.values === void 0 || $t(e.values)) && (e.continuous_calculation === void 0 || hs(e.continuous_calculation)) && Array.isArray(e.sources) && e.sources.every((t) => G(t) && z(t.chunk_id) && F(t.location) && (t.page === null || Number.isInteger(t.page)));
}
function bs(e, t, r) {
  if (!G(e) || !ge(e, ["scope", "reasonNotPooled", "measure", "axisContext", "studyIds", "reportIds", "results", "passages"]) || !G(e.scope) || !ge(e.scope, ["outcome", "comparison", "timepoint", "population", "instrument"]) || !z(e.scope.outcome) || !Object.values(e.scope).every(F) || !W(e.reasonNotPooled) || !W(e.measure) || !W(e.axisContext) || !me(e.studyIds) || e.studyIds.length !== r || !e.studyIds.length || !me(e.reportIds) || !e.reportIds.length || !Array.isArray(e.results) || !Array.isArray(e.passages)) return false;
  const n = t === "narrative";
  if (!(n || t === "selected_synthesis") || (n ? e.measure !== null || e.axisContext !== null || !z(e.reasonNotPooled) : !z(e.measure) || e.reasonNotPooled !== null || e.passages.length > 0)) return false;
  const s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const a of e.results) {
    if (!G(a) || !ge(a, ["role", "resultId", "reportId", "estimateId", "sourceVersion", "contentMode", "studyIds", "row"], n ? ["rowSha256"] : []) || !["resultId", "reportId", "estimateId", "sourceVersion"].every((g) => z(a[g])) || !bt(a.contentMode) || !me(a.studyIds) || !a.studyIds.length || !ws(a.row)) return false;
    const d = a.resultId, u = a.reportId;
    if (s.has(d) || !e.reportIds.includes(u)) return false;
    s.add(d), o.add(u);
    const l = a.row;
    if (n) {
      if (a.role !== "narrative" || !wt(a.rowSha256) || !W(l.reported_study) || !F(l.direction) || !F(l.note) || !ms.every((g) => W(l[g]) || gs.includes(g) && l[g] === void 0)) return false;
    } else {
      if (!(a.role === "pooled" || a.role === "excluded") || l.result_id !== d || l.report_id !== u || l.paper_id !== u || l.estimate_id !== a.estimateId || l.source_version !== a.sourceVersion || !me(l.study_ids) || !Fe(l.study_ids, a.studyIds) || !["cohort_ids", "intervention_arm_ids", "comparator_arm_ids", "evidence_ids"].every((g) => me(l[g]))) return false;
      if (a.role === "pooled") {
        if (!Mt(l.effect) || !["n", "se", "ci_low", "ci_high"].every((g) => He(l[g])) || !F(l.variance_source)) return false;
      } else if (!z(l.reason)) return false;
    }
    a.role !== "excluded" && a.studyIds.forEach((g) => i.add(g));
  }
  const c = /* @__PURE__ */ new Set();
  for (const a of e.passages) {
    if (!G(a) || !ge(a, ["studyId", "reportId", "sourceVersion", "contentMode", "chunks"]) || !["studyId", "reportId", "sourceVersion"].every((l) => z(a[l])) || !bt(a.contentMode) || !e.reportIds.includes(a.reportId) || !Array.isArray(a.chunks) || !a.chunks.length) return false;
    const d = JSON.stringify([a.studyId, a.reportId, a.sourceVersion, a.contentMode]);
    if (c.has(d)) return false;
    c.add(d), o.add(a.reportId), i.add(a.studyId);
    const u = /* @__PURE__ */ new Set();
    for (const l of a.chunks) {
      if (!G(l) || !ge(l, ["chunkId", "contentSha256", "page", "locations", "parseRevisionId"]) || !z(l.chunkId) || u.has(l.chunkId) || !wt(l.contentSha256) || !(l.page === null || Number.isInteger(l.page)) || (a.contentMode === "abstract" ? l.chunkId !== a.sourceVersion || l.page !== null || l.locations !== null || l.parseRevisionId !== null : l.parseRevisionId !== a.sourceVersion)) return false;
      u.add(l.chunkId);
    }
  }
  return Fe([...i], e.studyIds) && Fe([...o], e.reportIds);
}
const he = { riskOfBias: "Risk of bias", inconsistency: "Inconsistency", indirectness: "Indirectness", imprecision: "Imprecision", publicationBias: "Publication bias", largeEffect: "Large effect", doseResponse: "Dose-response", plausibleConfounders: "Plausible confounders" }, Pe = "Or review this domain under Review a domain below.";
function Ca(e) {
  const t = (r) => `Under Choose the evidence to assess, add this outcome again, ${r} under Assessment context, and assess it.`;
  return e === "startingApproach" ? "Choose a starting certainty for this outcome under Choose the evidence to assess, then assess it again. If its reports are randomized trials, record their design under Risk of bias instead." : e === "imprecision" ? `Under Choose the evidence to assess, add this outcome again with the results or passages that report its effect and confidence interval or its number of participants, and assess it. ${Pe}` : e === "publicationBias" ? `Under Choose the evidence to assess, add this outcome again and assess it: a new assessment reads this review's recorded search. ${Pe}` : e === "riskOfBias" ? `${t("add a scoped reviewer assessment of its risk of bias")} ${Pe}` : "Review this domain under Review a domain below, using the evidence this assessment used.";
}
const _s = { riskOfBias: ["not_serious", "serious", "very_serious", "not_assessable"], inconsistency: ["not_serious", "serious", "very_serious", "not_assessable", "not_applicable"], indirectness: ["not_serious", "serious", "very_serious", "not_assessable"], imprecision: ["not_serious", "serious", "very_serious", "not_assessable"], publicationBias: ["not_serious", "serious", "very_serious", "not_assessable"], largeEffect: ["not_applied", "increase_one", "increase_two"], doseResponse: ["not_applied", "increase_one"], plausibleConfounders: ["not_applied", "increase_one"] }, v = (e) => !!e && typeof e == "object" && !Array.isArray(e), j = (e) => typeof e == "string" && !!e.trim(), D = (e) => j(e) && e.trim() === e, ve = (e) => typeof e == "string", J = (e) => typeof e == "string" && /^[a-f0-9]{64}$/.test(e), Ye = (e) => Number.isSafeInteger(e) && Number(e) >= 0, P = (e, t) => typeof e == "string" && t.includes(e), Ss = (e, t) => Object.keys(e).every((r) => t.includes(r)), T = (e, t, r = []) => t.every((n) => n in e) && Ss(e, [...t, ...r]), be = (e) => Array.isArray(e) && e.every(D) && new Set(e).size === e.length, A = (e) => {
  throw new Error(e);
}, Je = ["report_id", "source_version", "content_mode", "location", "assertion"];
function Ut(e) {
  return v(e) && T(e, Je) && Je.every((t) => D(e[t])) && P(e.content_mode, ["abstract", "full_text"]);
}
function Ne(e, t = false) {
  return v(e) && T(e, ["text", "evidence"]) && D(e.text) && Array.isArray(e.evidence) && (!t || e.evidence.length > 0) && e.evidence.every(Ut) && new Set(e.evidence.map((r) => JSON.stringify(Je.map((n) => r[n])))).size === e.evidence.length;
}
function qt(e) {
  if (!v(e) || !T(e, ["startingApproach"], ["methodBasis", "reviewPico", "precisionContext", "scopedReviewerAssessment", "exceptionalUpgradeReview"]) || !P(e.startingApproach, ["unassessed", "randomized_high", "nonrandomized_low"])) return A("Choose an available starting approach or leave the method unassessed.");
  const t = e.startingApproach !== "unassessed";
  if ((t || "methodBasis" in e) && !Ne(e.methodBasis, t)) return A("An assessed starting approach needs a reason and current source evidence.");
  for (const r of ["reviewPico", "precisionContext", "scopedReviewerAssessment"]) if (r in e && !Ne(e[r])) return A("Review the context note and its source references.");
  if ("exceptionalUpgradeReview" in e) {
    const r = e.exceptionalUpgradeReview;
    if (!t || !v(r) || !T(r, ["domains", "basis"]) || !be(r.domains) || !r.domains.length || !r.domains.every((n) => ["largeEffect", "doseResponse", "plausibleConfounders"].includes(n)) || !Ne(r.basis, true)) return A("Exceptional upgrading review needs named domains, an assessed method and source evidence.");
  }
  return structuredClone(e);
}
function Rs(e) {
  if (!v(e)) return A("Choose an explicit evidence body.");
  if ("assessmentContext" in e && qt(e.assessmentContext), e.mode === "selected_synthesis") return !T(e, ["mode", "expectedSynthesisOutputSha256"], ["assessmentContext", "accuracyMeasure"]) || !J(e.expectedSynthesisOutputSha256) || e.accuracyMeasure !== void 0 && !ys.includes(e.accuracyMeasure) ? A("Reload the current synthesis before choosing it for grading.") : void 0;
  if (e.mode !== "narrative" || !T(e, ["mode", "scope", "reasonNotPooled", "evidence"], ["assessmentContext"]) || !v(e.scope) || !T(e.scope, ["outcome", "comparison", "timepoint", "population", "instrument"]) || !Object.values(e.scope).every((r) => ve(r) && r.trim() === r) || !D(e.scope.outcome) || !D(e.reasonNotPooled) || !Array.isArray(e.evidence) || !e.evidence.length) return A("Name the narrative outcome, explain why it is not pooled and choose its evidence.");
  const t = /* @__PURE__ */ new Set();
  for (const r of e.evidence) {
    if (!v(r)) return A("Choose current result or source passage evidence.");
    let n;
    if (r.kind === "result") {
      if (!T(r, ["kind", "resultId", "rowSha256"]) || !D(r.resultId) || !J(r.rowSha256)) return A("Reload the current result proof before grading.");
      n = [JSON.stringify(["result", r.resultId])];
    } else {
      if (r.kind !== "passages" || !T(r, ["kind", "studyId", "reportId", "sourceVersion", "contentMode", "chunks"]) || !["studyId", "reportId", "sourceVersion"].every((s) => D(r[s])) || !P(r.contentMode, ["abstract", "full_text"]) || !Array.isArray(r.chunks) || !r.chunks.length) return A("Choose a confirmed study and exact source passages.");
      n = r.chunks.map((s) => !v(s) || !T(s, ["chunkId", "expectedContentSha256"]) || !D(s.chunkId) || !J(s.expectedContentSha256) ? A("Reload complete source passages and their content proofs.") : JSON.stringify(["passage", r.studyId, r.reportId, r.sourceVersion, r.contentMode, s.chunkId])), n.unshift(JSON.stringify(["passage-unit", r.studyId, r.reportId, r.sourceVersion, r.contentMode]));
    }
    for (const s of n) {
      if (t.has(s)) return A("The same evidence is selected twice within this outcome.");
      t.add(s);
    }
  }
}
function _t(e) {
  if (!v(e) || !D(e.runId)) return A("The review is not ready for evidence grading.");
  if ("expectedExecutionId" in e || "expectedInputRev" in e) {
    if (!T(e, ["runId", "expectedExecutionId", "expectedInputRev"]) || !D(e.expectedExecutionId) || !Ye(e.expectedInputRev)) return A("Retry must use its original execution and input revision.");
  } else if ("gradeSelection" in e || "expectedStudyIdentityRevision" in e) {
    const t = e.gradeSelection;
    if (!T(e, ["runId", "gradeSelection", "expectedStudyIdentityRevision"]) || !Ye(e.expectedStudyIdentityRevision) || !v(t) || !T(t, ["version", "bodies"]) || t.version !== 1 || !Array.isArray(t.bodies) || t.bodies.length < 1 || t.bodies.length > 5) return A("Choose one to five explicit evidence bodies with the current study identity revision.");
    t.bodies.forEach(Rs);
    const r = /* @__PURE__ */ new Map();
    for (const n of t.bodies.filter((s) => s.mode === "selected_synthesis")) {
      const { expectedSynthesisOutputSha256: s, accuracyMeasure: o } = n;
      r.set(s, [...r.get(s) ?? [], o]);
    }
    if ([...r.values()].some((n) => n.length > 1 && (n.includes(void 0) || new Set(n).size !== n.length))) return A("Each saved synthesis can be selected only once.");
  } else if (!T(e, ["runId"])) return A("Choose evidence bodies before running this assessment.");
  return structuredClone(e);
}
function Gt(e, t, r) {
  return Object.keys(he).includes(e) && v(t) && T(t, ["assessment", "basisRefs", "rationale"]) && P(t.assessment, _s[e]) && D(t.rationale) && be(t.basisRefs) && (!r || t.basisRefs.every((n) => r.has(n)));
}
function vs(e) {
  if (!v(e) || !T(e, ["runId", "gradeCorrection"]) || !D(e.runId)) return A("The review is not ready to save a correction.");
  const t = e.gradeCorrection;
  return !v(t) || !T(t, ["outcomeId", "expectedBodyInputSha256", "expectedOutputSha256", "changes"]) || !D(t.outcomeId) || !J(t.expectedBodyInputSha256) || !J(t.expectedOutputSha256) || !v(t.changes) || !Object.keys(t.changes).length || !Object.entries(t.changes).every(([r, n]) => Gt(r, n)) ? A("Review each changed domain, its evidence and explanation. Certainty is derived from the assessment.") : structuredClone(e);
}
function Bt(e) {
  if (!v(e) || !j(e.id) || !ve(e.name) || !Ye(e.studies) || !(e.effectEstimate === void 0 || e.effectEstimate === null || ve(e.effectEstimate))) return false;
  const t = P(e.certainty, ["high", "moderate", "low", "very_low"]);
  if (!("assessment" in e)) return t;
  const r = e.assessment;
  if (!v(r) || r.version !== 1 || !j(r.scopeId) || !J(r.bodyInputSha256) || !P(r.mode, ["selected_synthesis", "narrative"]) || !bs(r.body, r.mode, e.studies) || !P(r.authority, ["current", "stale"]) || !(r.authorityReason === null || j(r.authorityReason)) || !P(r.startingApproach, ["unassessed", "randomized_high", "nonrandomized_low"]) || !(r.startingLevel === null || [1, 2, 3, 4].includes(Number(r.startingLevel)) && typeof r.startingLevel == "number") || !(r.disposition === "assessed" && t && r.startingLevel !== null || r.disposition === "insufficient" && e.certainty === null) || !Array.isArray(r.basis) || !Array.isArray(r.gaps) || !Array.isArray(r.levelChanges) || !ve(r.overallExplanation) || !v(r.domains) || !T(r.domains, Object.keys(he)) || !v(r.reviewContext) || !j(r.reviewContext.reviewedBy) || !j(r.reviewContext.reviewedAt)) return false;
  try {
    if (qt(r.reviewContext.assessmentContext).startingApproach !== r.startingApproach) return false;
  } catch {
    return false;
  }
  if (r.startingApproach === "unassessed" && (r.startingLevel !== null || r.disposition !== "insufficient") || r.disposition === "assessed" && Object.values(r.domains).some((s) => v(s) && s.assessment === "not_assessable")) return false;
  const n = /* @__PURE__ */ new Set();
  for (const s of r.basis) {
    if (!v(s) || !j(s.id) || n.has(s.id) || !j(s.label) || !P(s.kind, ["source", "review_context", "scoped_assessment", "input_gap"]) || !P(s.availability, ["available", "partial", "not_supplied", "not_reported_in_reviewed_sources"]) || !Array.isArray(s.evidence) || !s.evidence.every(Ut)) return false;
    n.add(s.id);
  }
  if (!Object.entries(r.domains).every(([s, o]) => Gt(s, o, n)) || !r.gaps.every((s) => v(s) && P(s.domain, [...Object.keys(he), "startingApproach"]) && j(s.explanation) && be(s.basisRefs) && s.basisRefs.every((o) => n.has(o))) || !r.levelChanges.every((s) => v(s) && P(s.domain, Object.keys(he)) && typeof s.levels == "number" && [-2, -1, 0, 1, 2].includes(s.levels) && be(s.basisRefs) && s.basisRefs.every((o) => n.has(o)))) return false;
  if (r.correction !== null) {
    const s = r.correction;
    if (!v(s) || s.bodyInputSha256 !== r.bodyInputSha256 || !v(s.overrides) || !Object.keys(s.overrides).length || !Object.entries(s.overrides).every(([o, i]) => Object.keys(he).includes(o) && v(i) && T(i, ["reviewedBy", "reviewedAt"]) && j(i.reviewedBy) && j(i.reviewedAt))) return false;
  }
  return true;
}
function Vt(e) {
  if (!v(e) || e.version !== 1 || typeof e.canAdvance != "boolean" || e.refreshPending !== void 0 && typeof e.refreshPending != "boolean" || e.refreshNeedsReview !== void 0 && typeof e.refreshNeedsReview != "boolean" || !(e.advanceReason === null || j(e.advanceReason)) || !(e.legacyNotice === null || j(e.legacyNotice))) return A("Evidence grading status is malformed. Reload the review.");
  const t = (n) => v(n) && J(n.outputSha256) && typeof n.selectable == "boolean" && (n.unavailableReason === null || j(n.unavailableReason));
  if (e.synthesis !== null && !t(e.synthesis) || e.syntheses !== void 0 && (!Array.isArray(e.syntheses) || e.syntheses.some((n) => !t(n) || !(n.key === null || j(n.key)) || typeof n.current != "boolean" || typeof n.title != "string"))) return A("The grading synthesis context is malformed.");
  const r = e.savedOutput;
  return r !== null && (!v(r) || !J(r.outputSha256) || typeof r.operationComplete != "boolean" || !be(r.outcomeIds) || typeof r.canReuseSelection != "boolean") ? A("The saved grading context is malformed.") : structuredClone(e);
}
function zt(e, t, r, n) {
  if (!v(e) || !v(e.paperChunks) || !Array.isArray(e.paperChunks[t])) return A("The exact source passages could not be loaded. Reload the source selection.");
  const s = /* @__PURE__ */ new Set(), o = e.paperChunks[t];
  for (const i of o) {
    if (!v(i) || !j(i.chunkId) || s.has(i.chunkId) || !(typeof i.text == "string" && i.text.trim()) || !J(i.contentSha256) || !(i.page === null || typeof i.page == "number" && Number.isInteger(i.page)) || !("locations" in i) || (r === "full_text" ? i.parseRevisionId !== n : i.chunkId !== n || i.parseRevisionId !== null || i.page !== null || i.locations !== null)) return A("The source passage proof is incomplete or belongs to another source. Reload the source selection.");
    s.add(i.chunkId);
  }
  return r === "abstract" && o.length !== 1 ? A("Choose the complete saved abstract.") : structuredClone(o);
}
function As(e, t) {
  return !v(e) || !Array.isArray(e.sources) || e.sources.length !== t.length ? A("The exact source passages could not be loaded.") : e.sources.map((r, n) => {
    try {
      return Is(r, t[n]);
    } catch (s) {
      return { error: s.message };
    }
  });
}
function Is(e, t) {
  return !v(e) || e.reportId !== t.reportId || e.sourceVersion !== t.sourceVersion || e.contentMode !== t.contentMode ? A("The exact source passages answered another source.") : j(e.error) ? { error: e.error } : { chunks: Es(zt({ paperChunks: { [t.reportId]: e.chunks } }, t.reportId, t.contentMode, t.sourceVersion), t) };
}
function Es(e, t) {
  return t.chunkIds && e.some((r) => !t.chunkIds.includes(r.chunkId)) ? A("The exact source passages answered other passages.") : e;
}
const xs = 4096;
function Cs(e, t) {
  const r = t.filter((s) => e.reportIds.includes(s.id)), n = (s, o) => new Map(s.map((i) => i.trim()).filter(Boolean).map((i) => [o(i), i]).filter(([i]) => !!i));
  return { label: e.label, registrations: n(e.registrations, (s) => s.replace(/[\s-]/g, "").toUpperCase()), authors: new Map(r.flatMap((s) => s.firstAuthorSurnameKey && s.firstAuthorSurname ? [[s.firstAuthorSurnameKey, s.firstAuthorSurname]] : [])), years: n(r.map((s) => s.year ?? ""), (s) => s) };
}
const St = [["registrations", "registration", "a trial registration"], ["authors", "first-author surname", "a first-author surname"], ["years", "year", "a publication year"]];
function Os(e) {
  return e.length > 1 ? `${e.slice(0, -1).join(", ")} and ${e[e.length - 1]}` : e[0];
}
function Ts(e, t, r) {
  const n = /* @__PURE__ */ new Map(), s = (w) => {
    if (!(!w || !t[w])) return n.has(w) || n.set(w, Cs(t[w], r)), n.get(w);
  }, o = e.every((w) => s(w.leftId) && s(w.rightId)), i = e.map((w) => {
    const f = s(w.leftId), y = s(w.rightId), p = f && y ? St.flatMap(([R, b]) => [...f[R]].filter(([O]) => y[R].has(O)).map(([, O]) => `${b} ${O}`)) : [];
    return { left: w.left, right: w.right, shared: p };
  }), c = [...i.filter((w) => w.shared.length), ...i.filter((w) => !w.shared.length)];
  if (!o || !e.length) return { pairs: c, compared: o, draft: "" };
  const a = [...n.values()], d = St.flatMap(([w, , f]) => {
    const y = /* @__PURE__ */ new Map();
    for (const b of e) {
      const O = s(b.leftId), _e = s(b.rightId);
      for (const [Le, es] of O[w]) if (_e[w].has(Le)) {
        const pt = y.get(Le) ?? { value: es, labels: /* @__PURE__ */ new Set() };
        pt.labels.add(O.label).add(_e.label), y.set(Le, pt);
      }
    }
    const p = a.filter((b) => b[w].size).length, R = p < a.length ? ` (not recorded for ${(a.length - p).toLocaleString()} of them)` : "";
    return p ? y.size ? [`Sharing ${f}: ${[...y.values()].map((b) => `${Os([...b.labels].sort((O, _e) => O.localeCompare(_e)))} (${b.value})`).join("; ")}${R}.`] : [`No pair shares ${f}${R}.`] : [];
  });
  if (!d.length) return { pairs: c, compared: o, draft: "" };
  const u = `From the review's records of these ${a.length.toLocaleString()} studies:`, l = `${u} ${d.join(" ")}`, g = c.filter((w) => w.shared.length).length;
  return { pairs: c, compared: o, draft: l.length <= xs ? l : `${u} ${g ? `${g.toLocaleString()} of the pairs share a trial registration, first-author surname or publication year; the other pairs share none of these.` : "No pair shares a trial registration, first-author surname or publication year."}` };
}
function js(e, t, r) {
  const n = new Set(t.result_refs.filter((p) => r.includes(p.ref)).map((p) => `${p.paper_id}\0${p.estimate_id}`)), s = JSON.stringify([e.graph.revision, t, [...r].sort(), e.estimates.filter((p) => n.has(`${p.paperId}\0${p.estimateId}`)).map((p) => [p.paperId, p.estimateId, p.rowSha256, p.sourceVersion, p.current])]);
  if (!t.edits.some((p) => p.collection === "relations" && p.changes.relation === "disjoint" && p.changes.status === "proposed")) return { pairs: [], compared: true, draft: "", edits: t.edits, reviewKey: s };
  const o = { ...e.graph.results }, i = { ...e.graph.cohorts }, c = { ...e.graph.studies }, a = { ...e.graph.report_links };
  for (const p of t.edits) p.collection === "results" && (o[p.id] = { ...o[p.id], ...p.changes }), p.collection === "cohorts" && (i[p.id] = { ...i[p.id], ...p.changes }), p.collection === "studies" && (c[p.id] = { ...c[p.id], ...p.changes }), p.collection === "report_links" && (a[p.id] = { ...a[p.id], ...p.changes });
  const d = new Set(r.flatMap((p) => o[p]?.cohort_ids.flatMap((R) => i[R]?.study_ids ?? []) ?? [])), u = t.edits.filter((p) => p.collection === "relations" && p.changes.relation === "disjoint" && p.changes.status === "proposed" && p.changes.entity === "studies" && d.has(p.changes.left_id) && d.has(p.changes.right_id)), l = new Set(u.map((p) => p.id)), g = t.edits.filter((p) => p.collection !== "relations" || p.changes.relation !== "disjoint" || p.changes.status !== "proposed" || l.has(p.id)), w = new Set(u.flatMap((p) => [p.changes.left_id, p.changes.right_id])), f = Object.fromEntries([...w].map((p) => [p, { label: c[p]?.label ?? "", registrations: c[p]?.registrations ?? [], reportIds: Object.values(a).filter((R) => R.study_id === p && R.status !== "rejected").map((R) => R.report_id) }]));
  return { ...Ts(u.map((p) => ({ left: f[p.changes.left_id].label, right: f[p.changes.right_id].label, leftId: p.changes.left_id, rightId: p.changes.right_id })), f, e.reports), edits: g, reviewKey: s };
}
function Oa(e, t, r = []) {
  const n = new Set(Object.values(e.relations).filter((c) => c.status === "confirmed" && c.relation === "disjoint").flatMap((c) => [`${c.entity}\0${c.left_id}\0${c.right_id}`, `${c.entity}\0${c.right_id}\0${c.left_id}`])), s = (c, a, d) => a !== d && n.has(`${c}\0${a}\0${d}`), o = (c) => e.results[c]?.cohort_ids ?? [], i = (c, a) => o(c).every((d) => o(a).every((u) => s("cohorts", d, u) || (e.cohorts[d]?.study_ids ?? []).every((l) => (e.cohorts[u]?.study_ids ?? []).every((g) => s("studies", l, g)))));
  return [...t].reverse().find((c) => !r.includes(c) && t.some((a) => a !== c && !i(c, a))) ?? null;
}
const M = (e) => !!e && typeof e == "object" && !Array.isArray(e), re = (e) => typeof e == "string" && !!e.trim(), K = (e, t) => typeof e == "string" && t.includes(e), H = (e, t) => Object.keys(e).every((r) => t.includes(r)), Kt = (e) => M(e) && H(e, ["order", "basis"]) && K(e.order, ["recorded", "swapped"]) && re(e.basis), Wt = (e) => M(e) && H(e, ["basis", "evidence"]) && re(e.basis) && (!("evidence" in e) || M(e.evidence) && H(e.evidence, ["kind", "location", "wording"]) && K(e.evidence.kind, ["table_legend", "source_prose", "investigator_clarification"]) && re(e.evidence.location) && re(e.evidence.wording)), Ht = (e) => ({ basis: e.basis.trim(), ...e.evidence ? { evidence: { ...e.evidence } } : {} }), Yt = ["intervention_minus_comparator", "comparator_minus_intervention"], ks = (e) => M(e) && H(e, ["order", "basis"]) && K(e.order, Yt) && re(e.basis);
function Jt(e, t) {
  if (!M(e) || !Object.keys(e).length || Object.entries(e).some(([r, n]) => !t.includes(r) || !M(n) || !Object.keys(n).length || !H(n, ["groupOrder", "armOrder", "verification"]) || "groupOrder" in n && !ks(n.groupOrder) || "armOrder" in n && !Kt(n.armOrder) || "verification" in n && !Wt(n.verification))) throw new Error("Record which group received the intervention, and which group each value belongs to where the paper does not say, with what each rests on, for each selected result.");
  return Object.fromEntries(Object.entries(e).map(([r, n]) => {
    const s = {};
    return n.groupOrder && (s.groupOrder = { order: n.groupOrder.order, basis: n.groupOrder.basis.trim() }), n.armOrder && (s.armOrder = { order: n.armOrder.order, basis: n.armOrder.basis.trim() }), n.verification && (s.verification = Ht(n.verification)), [r, s];
  }));
}
function Qt(e, t) {
  const r = () => {
    throw new Error("Review the measurement convention and source evidence for each selected continuous result.");
  };
  if (!M(e) || !Object.keys(e).length) return r();
  const n = [];
  for (const [s, o] of Object.entries(e)) {
    if (!t.includes(s) || !M(o) || !H(o, ["measurementDefinition", "differenceOrder", "standardization", "dispersion", "armOrder", "verification", "evidence"]) || !K(o.measurementDefinition, ["endpoint", "post_minus_baseline", "baseline_minus_post", "as_reported"]) || "differenceOrder" in o && !K(o.differenceOrder, Yt) || !Array.isArray(o.evidence) || !o.evidence.length) return r();
    if ("standardization" in o) {
      const c = o.standardization;
      if (!M(c) || !H(c, ["denominator", "correction"]) || !K(c.denominator, ["pooled_arm_sd", "pooled_baseline_sd", "unknown", "other"]) || !K(c.correction, ["hedges_g", "uncorrected_d", "unknown", "other"])) return r();
    }
    if ("dispersion" in o) {
      const c = o.dispersion;
      if (!M(c) || !H(c, ["statistic", "basis"]) || !K(c.statistic, ["sd", "se"]) || !re(c.basis)) return r();
    }
    if ("armOrder" in o && !Kt(o.armOrder) || "verification" in o && !Wt(o.verification)) return r();
    for (const c of o.evidence) if (!M(c) || !H(c, ["report_id", "source_version", "content_mode", "location", "assertion"]) || !["report_id", "source_version", "location", "assertion"].every((a) => re(c[a])) || !K(c.content_mode, ["abstract", "full_text"])) return r();
    const i = o;
    n.push([s, { measurementDefinition: i.measurementDefinition, ...i.differenceOrder ? { differenceOrder: i.differenceOrder } : {}, ...i.standardization ? { standardization: { ...i.standardization } } : {}, ...i.dispersion ? { dispersion: { statistic: i.dispersion.statistic, basis: i.dispersion.basis.trim() } } : {}, ...i.armOrder ? { armOrder: { order: i.armOrder.order, basis: i.armOrder.basis.trim() } } : {}, ...i.verification ? { verification: Ht(i.verification) } : {}, evidence: i.evidence.map((c) => ({ ...c })) }]);
  }
  return Object.fromEntries(n);
}
const Xt = "Saving your study decisions", Ls = { saving_studies: Xt, checking_selection: "Checking the selected results", combining: "Combining the studies" }, Ta = { saving_studies: Xt, checking_selection: "Checking the selected evidence" };
function ja(e) {
  const t = Ls[e?.phase ?? ""];
  return t || (e?.queuedAction ? "Pooling results" : e?.serverRecovers === true ? "Finding the numbers to combine" : "Pooling results");
}
const Ds = ["RR", "OR", "HR"], we = (e, t) => `${e}\0${t ?? ""}`, ae = (e) => we(e.paper_id, e.public_estimate_id), Fs = ["design", "population", "intervention", "timepoint"], Ps = (e) => !!e.match_note && (e.match_differences ? e.match_differences.length > 0 : true);
function Ns(e, t, r) {
  const n = e.identity_proposal?.result_refs.find((o) => o.paper_id === t.paper_id && o.estimate_id === t.public_estimate_id)?.ref;
  if (n && r?.graph.results[n]?.status === "confirmed") return null;
  const s = t.match_differences ?? [];
  return s.includes("design") ? "design" : s.includes("population") && e.target.target_type !== "test_accuracy" ? "population" : null;
}
function ka(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) for (const n of r.reports) {
    const s = ae(n);
    n.public_estimate_id && n.match_note && Ps(n) && !t.has(s) && t.set(s, { note: n.match_note, off: Ns(r, n) });
  }
  return t;
}
function Ms(e) {
  const t = e.selection, r = t?.resultRefs ?? [];
  if (e.studyIdentity === void 0 == (e.expectedStudyIdentityRevision === void 0) || !e.studyIdentity && !t || t && (!r.length || new Set(r).size !== r.length || Object.keys(t.expectedRowDigests).sort().join("\0") !== [...r].sort().join("\0") || !Object.values(t.expectedRowDigests).every(le))) throw new Error("Review and select the current results before analyzing.");
  return structuredClone(e);
}
function La(e, { match: t, analyze: r, conventions: n, armJudgements: s = {}, measure: o, include: i, independence: c }) {
  const a = t.identity_proposal, d = e;
  if (!a || !d || !t.cell) throw new Error("These matched results changed. Reload and try again.");
  const u = i ? a.result_refs.filter((b) => i.includes(we(b.paper_id, b.estimate_id))) : a.result_refs;
  if (!u.length) throw new Error("Switch on at least one study to confirm or analyze.");
  const l = js(d, a, u.map((b) => b.ref));
  if (l.pairs.length && (!c?.confirmed || !c.basis.trim() || c.reviewKey !== l.reviewKey)) throw new Error("Check the participant pairs and give supporting evidence before confirming.");
  const g = l.edits.map((b) => b.collection === "relations" && b.changes.relation === "disjoint" && b.changes.status === "proposed" ? { ...b, changes: { ...b.changes, status: "confirmed", reason: c.basis.trim() } } : b), w = (b) => d.estimates.find((O) => O.paperId === b.paper_id && O.estimateId === b.estimate_id), f = g.length ? { expectedRevision: a.expected_revision, edits: g, expectedResultRows: u.map((b) => {
    const O = w(b);
    if (!O?.current || !O.sourceVersion || !le(O.rowSha256)) throw new Error("A matched result changed. Reload and review before confirming.");
    return { reportId: b.paper_id, estimateId: b.estimate_id, sourceVersion: O.sourceVersion, rowSha256: O.rowSha256 };
  }) } : void 0;
  if (!r) return f ? { studyIdentity: f } : null;
  const y = {};
  for (const b of u) {
    const O = w(b);
    if (!O?.rowSha256) throw new Error("A matched result changed. Reload and try again.");
    y[b.ref] = O.rowSha256;
  }
  const p = Object.fromEntries(u.flatMap((b) => n[b.ref] ? [[b.ref, n[b.ref]]] : [])), R = Object.fromEntries(u.flatMap((b) => s[b.ref] ? [[b.ref, s[b.ref]]] : []));
  return { ...f ? { studyIdentity: f } : { expectedStudyIdentityRevision: d.graph.revision }, selection: { resultRefs: u.map((b) => b.ref), expectedRowDigests: y, cell: t.cell, ...Object.keys(p).length ? { measure: o, continuousConventions: p } : {}, ...Object.keys(R).length ? { measure: o, armJudgements: R } : {} } };
}
function Da(e) {
  const t = /* @__PURE__ */ new Set(["selectedResultIds", "expectedStudyIdentityRevision", "expectedRowDigests", "cell", "measure", "continuousConventions", "armJudgements"]), { selectedResultIds: r, expectedStudyIdentityRevision: n, expectedRowDigests: s, cell: o, measure: i, continuousConventions: c, armJudgements: a } = e;
  return !r?.length || n === void 0 || !s || Object.entries(e).some(([d, u]) => u !== void 0 && !t.has(d)) ? null : { expectedStudyIdentityRevision: n, selection: { resultRefs: [...r], expectedRowDigests: { ...s }, ...o ? { cell: o } : {}, ...i ? { measure: i } : {}, ...c ? { continuousConventions: c } : {}, ...a ? { armJudgements: a } : {} } };
}
function $s(e, t) {
  const r = e.identity_proposal, n = new Map((r?.result_refs ?? []).map((f) => [we(f.paper_id, f.estimate_id), f.ref])), s = new Map((r?.blocked ?? []).map((f) => [we(f.paper_id, f.estimate_id), f.reason])), o = new Map((r?.result_refs ?? []).flatMap((f) => f.studies ? [[we(f.paper_id, f.estimate_id), f.studies]] : [])), i = e.reports.filter((f) => f.status === "selected"), c = i.filter((f) => n.has(ae(f)) && !s.has(ae(f))), a = c.filter((f) => t.estimates.some((y) => y.paperId === f.paper_id && y.estimateId === f.public_estimate_id && (y.effectType === "two_arm_continuous" || y.effectType === "generic" && (t.discovery?.outcome_matrix ?? []).some((p) => p.key === e.cell && p.estimand === "continuous_diff")))), d = {};
  for (const f of a) {
    const y = n.get(ae(f)), p = r?.conventions?.[y];
    p && (d[y] = p);
  }
  const u = c.filter((f) => t.estimates.some((y) => y.paperId === f.paper_id && y.estimateId === f.public_estimate_id && (y.effectType === "two_arm_binary" || y.effectType === "generic" && (t.discovery?.outcome_matrix ?? []).some((p) => p.key === e.cell && (p.estimand === "binary" || p.estimand === "time_to_event"))))), l = {};
  for (const f of u) {
    const y = n.get(ae(f)), p = r?.arm_judgements?.[y];
    p?.groupOrder && (l[y] = p);
  }
  const g = a.length > 0 && Object.keys(d).length === a.length && !!r?.measure, w = u.length > 0 && Object.keys(l).length === u.length && !!r?.measure;
  return { ready: c, usable: r ? c.length : e.independent_study_count, blocked: s, studies: o, needsReview: i.filter((f) => s.has(ae(f))).length, continuous: a.length > 0 && !g || u.length > 0 && !w, conventions: g ? d : {}, armJudgements: w ? l : {}, ...g || w ? { measure: r.measure } : {} };
}
function Us(e, t, r) {
  if (t) return "Confirm study identity";
  const n = e === 1 ? "show result" : `combine ${e} studies`;
  return r ? `Confirm and ${n}` : n[0].toUpperCase() + n.slice(1);
}
function qs(e) {
  return `Accuracy of ${e.intervention} for ${e.outcome}, against ${e.comparator}`;
}
const Rt = (e) => (e ?? "").trim().replace(/\s+/g, " "), Gs = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function Bs(e, t) {
  const r = Rt(t);
  return r ? new RegExp(`(?<![\\p{L}\\p{N}_])${Gs(r)}(?![\\p{L}\\p{N}_])`, "iu").test(Rt(e)) ? e : `${e} at ${r}` : e;
}
function Zt(e) {
  if (e.target.target_type === "test_accuracy") return qs(e.target);
  const { outcome: t, timepoint: r } = e.target;
  return `${Bs(t, r)} \u2014 ${e.comparison}`;
}
const er = { MD: "mean differences", SMD: "standardized mean differences", SMC: "standardized mean changes", RR: "risk ratios", OR: "odds ratios", HR: "hazard ratios" }, Vs = { per_unit: "per unit of exposure", non_randomized: "non-randomized studies", measured_quantity: "one measured quantity", subgroup: "subgroup analysis" };
function zs(e, t = []) {
  const r = new Map(t.map((a) => [a.key, a])), n = (a, d) => {
    const u = a.cell ? r.get(a.cell) : void 0, l = er[(u?.measure ?? "").toUpperCase()];
    return l ? `as ${d && ["adjusted", "unadjusted"].includes(u?.adjusted ?? "") ? `${u.adjusted} ` : ""}${l}` : "";
  }, s = [(a) => n(a, false), (a) => n(a, true), (a) => [n(a, true), a.target.analysis && Vs[a.target.analysis]].filter(Boolean).join(", ")], o = e.map(Zt), i = e.map(() => ""), c = /* @__PURE__ */ new Map();
  o.forEach((a, d) => c.set(a, [...c.get(a) ?? [], d]));
  for (const a of c.values()) {
    if (a.length < 2) continue;
    const d = (l) => l.every(Boolean) && new Set(l).size === l.length, u = s.map((l) => a.map((g) => l(e[g]))).find(d);
    a.forEach((l, g) => i[l] = u?.[g] ?? `analysis ${g + 1}`);
  }
  return i;
}
function Ks(e, t) {
  const r = zs(e, t);
  return e.map((n, s) => `${Zt(n)}${r[s] ? `, ${r[s]}` : ""}`);
}
function Ws(e) {
  return e?.effect_family === "diagnostic_accuracy";
}
const Hs = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0;
function Fa(e) {
  return e.studies.filter((t) => !!t && typeof t == "object" && ["tp", "fp", "fn", "tn"].every((r) => Hs(t[r])));
}
function it(e) {
  return e.currentResults ?? e.estimates.some((t) => t.current);
}
function tr(e) {
  return e.extractedResults ?? (e.estimates.length > 0 || it(e));
}
function Ys(e) {
  const t = e.discovery;
  return !!t && t.question_matching !== "failed" && !tr(e) && !Object.keys(e.readFailures ?? {}).length && !e.reportsToRead?.length && !(t.question_matches ?? []).some((r) => !!r.identity_proposal?.blocked?.length || r.reports.some((n) => n.status === "candidate" || n.status === "selected"));
}
const Pa = "Results were extracted from the included reports, but none can be combined until they are checked against their reports again. Extract reported results checks them.";
function Js(e) {
  const t = e.discovery?.question_matching;
  return it(e) ? t === "not_run" : t !== "failed" && !!e.reportsToRead?.length;
}
function Qs(e) {
  const t = e.discovery;
  if (!t || t.question_matching === "failed") return { kind: "review", choose: false };
  const r = t.question_matches ?? [], n = (d) => d.primary ?? !d.target.analysis_of, s = new Map(Ks(r, t.outcome_matrix).map((d, u) => [r[u], d]));
  let o = false, i = false;
  const c = !t.not_combined;
  for (const d of c ? [...r.filter(n).sort((u, l) => l.independent_study_count - u.independent_study_count), ...r.filter((u) => !n(u))] : []) {
    if (o && !n(d)) break;
    const u = $s(d, e), l = d.identity_proposal;
    if (e.canEdit && l && u.ready.length && !(u.continuous && !l.edits.length)) return { kind: "confirm", action: Us(u.ready.length, u.continuous, l.edits.length > 0), analysis: s.get(d), studies: u.ready.length, continuous: u.continuous };
    u.ready.length && (i = true), (u.usable || u.needsReview || d.reports.some((g) => g.status === "candidate")) && (o = true);
  }
  if (o) return { kind: "review", choose: i };
  if (Js(e)) return { kind: "extraction_unfinished" };
  if (!it(e)) return Ys(e) ? { kind: "continue_without", reason: "no_numeric_results" } : { kind: "unchecked", extracted: tr(e) };
  const a = t.outcome_choices?.length ?? 0;
  return a ? { kind: "choose_outcome", outcomes: a } : { kind: "choose", reason: t.question_matches?.length ? "no_combinable_results" : "no_matched_results" };
}
const Ee = { no_numeric_results: "No numeric results were extracted from the included reports, so there is nothing to combine.", no_combinable_results: "None of the results matched to your research question can be combined.", no_matched_results: "No reported result matched a comparison in your research question, so no matched result can be combined." };
function Na(e) {
  const t = Qs(e);
  return t.kind === "continue_without" ? { reason: t.reason, message: Ee[t.reason], byHand: false } : t.kind !== "choose" || e.reportsToRead?.length || Object.keys(e.reportsReadAgain ?? {}).length || e.groupOrdersToRead?.length || Object.keys(e.readFailures ?? {}).length || Object.values(e.graph.results).some((r) => r.status === "confirmed") ? null : { reason: t.reason, message: e.discovery?.not_combined?.message ?? Ee[t.reason], byHand: true };
}
function Ma(e, t, r = { chosen: false, outcomes: 0 }) {
  const n = "It stays skipped until an analysis pools results.";
  return e === "not_requested" ? `Meta-analysis was skipped: the review question asked for screening and data extraction only. To pool results after all, select ${t}. ${n}` : r.chosen ? `Meta-analysis was skipped. To pool the outcome you chose, confirm the studies proposed for it. ${n}` : r.outcomes ? `Meta-analysis was skipped. To pool results after all, choose an outcome under ${Xs}. ${n}` : `Meta-analysis was skipped.${e && e !== "reviewer_choice" && e !== "included_list" && e in Ee ? ` ${Ee[e]}` : ""} To pool results after all, select ${t}; it stays skipped if none can be combined.`;
}
const $a = "Extract reported results", Ua = "Extracting reported results hasn\u2019t finished, so they haven\u2019t been matched to your research question yet.", Xs = "Outcomes reported in the included studies", qa = "Numbers read when you choose this outcome";
function Ga(e, t) {
  const r = `${t.toLocaleString()} ${t === 1 ? "report" : "reports"}`;
  return e < t ? `Numbers read from ${e.toLocaleString()} of ${r}` : e < 2 ? `Numbers read from ${r}. It can't be pooled yet: pooling needs 2 or more reports with combinable numbers.` : `Numbers read from ${r}`;
}
const Ba = "Match results to this outcome";
function Va(e) {
  const t = e.measures.map((r) => er[r]).filter(Boolean);
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} or ${t[t.length - 1]}` : t[0] ?? "";
}
const Zs = 10, za = "Funnel plot needs at least 10 pooled studies", Ka = "The selected results do not have a plottable effect.", Wa = "This review has no meta-analysis result to export.", Ha = "There is no pooled meta-analysis result to export.";
function Ya(e) {
  return e.some((t) => t.assessment?.mode === "selected_synthesis");
}
function Ja(e) {
  return !!e && e?.status !== "selection_required";
}
function Qa(e) {
  return !e || ke(e) ? false : e.subgroups?.length ? e.subgroups.some((t) => !!t.studies?.length) : !!e.studies?.length;
}
function Xa(e) {
  return !!e && !ke(e) && Ws(e) && !!e.diagnostic_accuracy;
}
function Za(e) {
  return !e || ke(e) ? false : typeof e.funnel_available == "boolean" ? e.funnel_available : Array.isArray(e.studies) && e.studies.length >= Zs;
}
const en = /* @__PURE__ */ new Set(["two_arm_continuous", "two_arm_binary", "pre_post_change"]);
function ke(e) {
  if (!e) return null;
  if (typeof e.output_review_reason == "string" && e.output_review_reason.trim()) return e.output_review_reason;
  const t = "The saved analysis has unreadable result rows. Review the saved inputs before using this synthesis.", r = e.subgroups ?? [];
  if ("subgroups" in e && !Array.isArray(e.subgroups)) return t;
  const n = [e.studies ?? []];
  if ("studies" in e && !Array.isArray(e.studies)) return t;
  for (const s of r) {
    if (!s || typeof s != "object" || Array.isArray(s)) return t;
    const o = s.studies;
    if (o !== void 0 && !Array.isArray(o)) return t;
    n.push(o ?? []);
  }
  for (const s of n) {
    if (!Array.isArray(s)) return t;
    for (const o of s) {
      if (!o || typeof o != "object" || Array.isArray(o)) return t;
      if (en.has(String(o.effect_type)) && (String(o.adjusted ?? "").trim().toLowerCase() === "adjusted" || String(o.adjustment_model ?? "").trim())) return "This saved analysis includes arm-summary calculations with unsupported or contradictory adjustment metadata. Review the sources and choose reported contrasts or raw arm results before using this synthesis. Your saved work is retained.";
    }
  }
  return null;
}
function ec(e, t) {
  return (t.length ? t.map((n) => ({ key: n.key, current: n.current, view: n.current ? e : n.analysis, reason: n.reviewReason })) : e ? [{ key: null, current: true, view: e, reason: null }] : []).flatMap(({ key: n, current: s, view: o, reason: i }) => (o?.status === "completed" || o?.status === "no_poolable_studies") && o.selection_manifest ? [{ key: n, current: s, resultIds: o.selection_manifest.result_ids, rerunnable: !i && !ke(o) }] : []);
}
function tc(e) {
  switch (e) {
    case "MD":
    case "SMD":
    case "RR":
    case "OR":
    case "HR":
      return e;
    case "SMC":
    case "smc":
      return "SMD";
    case "mean_change":
      return "MD";
    default:
      return;
  }
}
const le = (e) => typeof e == "string" && e.length === 64 && /^[0-9a-f]{64}$/.test(e), tn = 300, Me = (e) => typeof e == "string" ? e.trim().split(/\s+/).join(" ") : "";
function rn(e) {
  const t = { outcome: Me(e.outcome), intervention: Me(e.intervention), comparator: Me(e.comparator) };
  return Object.values(t).every((r) => r && r.length <= tn) ? t : null;
}
function sn(e) {
  if (e.recheckResultSource !== void 0) {
    const a = e.recheckResultSource;
    if (!a || typeof a != "object" || Array.isArray(a) || Object.keys(a).sort().join(",") !== "estimateId,reportId,rowSha256,sourceVersion" || [a.reportId, a.estimateId, a.sourceVersion].some((d) => typeof d != "string" || !d || d !== d.trim()) || !le(a.rowSha256) || Object.entries(e).some(([d, u]) => d !== "recheckResultSource" && u !== void 0)) throw new Error("Reload the exact saved result before checking its source. Source checks take no analysis choices.");
    return { recheckResultSource: { ...a } };
  }
  const t = e.selectedResultIds, r = e.expectedRowDigests, n = e.continuousConventions, s = e.armJudgements, o = "Review and select the current results before analyzing.";
  if ([e.readGroupOrders, e.confirmGroupOrders].some((a) => a !== void 0 && typeof a != "boolean") || e.readGroupOrders && Object.entries(e).some(([a, d]) => a !== "readGroupOrders" && d !== void 0) || e.confirmGroupOrders && Object.entries(e).some(([a, d]) => a !== "confirmGroupOrders" && a !== "measure" && a !== "analysisKey" && d !== void 0)) throw new Error("Group orders read from the reports apply only to the saved analysis.");
  const c = e.chosenOutcome;
  if (c !== void 0) {
    const a = rn(c);
    if (!a || e.discoveryOnly !== true || Object.entries(e).some(([d, u]) => d !== "discoveryOnly" && d !== "chosenOutcome" && u !== void 0)) throw new Error("Choose an outcome with its intervention and comparator, then match its results.");
    return { discoveryOnly: true, chosenOutcome: a };
  }
  if (e.analysisKey !== void 0 && (typeof e.analysisKey != "string" || !e.analysisKey.trim() || t !== void 0 || e.estimateSelections != null || e.discoveryOnly || e.reExtract)) throw new Error("Choose a saved analysis to run again.");
  if (e.discoveryOnly !== void 0 && typeof e.discoveryOnly != "boolean" || e.discoveryOnly === true && (t !== void 0 || e.estimateSelections != null || e.expectedStudyIdentityRevision != null || r != null || n !== void 0 || s !== void 0)) throw new Error("Discovery cannot include selected results or their preconditions.");
  if (t === void 0) {
    if (r !== void 0 || n !== void 0 || s !== void 0) throw new Error(o);
  } else if (!Array.isArray(t) || !t.length || new Set(t).size !== t.length || t.some((a) => typeof a != "string" || !a || a !== a.trim()) || !Number.isSafeInteger(e.expectedStudyIdentityRevision) || Number(e.expectedStudyIdentityRevision) < 0 || !r || typeof r != "object" || Array.isArray(r) || Object.keys(r).length !== t.length || t.some((a) => !Object.prototype.hasOwnProperty.call(r, a) || !le(r[a]))) throw new Error(o);
  if (n !== void 0 && (e.reExtract || e.measure !== void 0 && !["MD", "SMD"].includes(e.measure))) throw new Error(o);
  if (s !== void 0 && (e.reExtract || n !== void 0 || e.measure !== void 0 && !Ds.includes(e.measure))) throw new Error(o);
  return { ...e, ...n !== void 0 ? { continuousConventions: Qt(n, t) } : {}, ...s !== void 0 ? { armJudgements: Jt(s, t) } : {}, ...t !== void 0 ? { selectedResultIds: [...t], expectedRowDigests: Object.fromEntries(t.map((a) => [a, r[a]])) } : {} };
}
const rr = /* @__PURE__ */ new WeakSet();
function rc(e) {
  return te(e) && rr.has(e);
}
const nn = /^[0-9a-f]{64}$/, on = /\]\(slr-figure:([0-9a-f]{64})/g;
function te(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function an(e) {
  if (!te(e) || e.version !== 1 || typeof e.references != "boolean" || !Array.isArray(e.figures) || !e.references && e.figures.length > 0 || e.figures.some((t) => typeof t != "string" || !nn.test(t)) || typeof e.answer != "boolean" || !Array.isArray(e.sharedTurns) || e.sharedTurns.some((t) => !Number.isInteger(t) || t < 0) || e.unsentTurns !== void 0 && (!Array.isArray(e.unsentTurns) || e.unsentTurns.some((t) => !Number.isInteger(t) || t < 0 || e.sharedTurns.includes(t))) || e.sourceDetailsWithheld !== void 0 && e.sourceDetailsWithheld !== true) throw new Error("Invalid SLR manuscript wire");
  return e;
}
function cn(e) {
  let t = "";
  for (let r = 0; r < e.length; r += 32768) t += String.fromCharCode(...e.subarray(r, r + 32768));
  return btoa(t);
}
async function dn(e) {
  const t = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e));
  return Array.from(new Uint8Array(t), (r) => r.toString(16).padStart(2, "0")).join("");
}
async function un(e, t) {
  const r = cn(new Uint8Array(await t(e)));
  if (await dn(r) !== e) throw new Error("SLR manuscript figure does not match its digest");
  return `data:image/png;base64,${r}`;
}
async function ln(e, t) {
  if (!te(e) || !("wire" in e)) return e;
  const r = an(e.wire), n = new Map(await Promise.all(r.figures.map(async (d) => [d, await un(d, t)]))), s = (d) => r.references ? d.replace(on, (u, l) => {
    const g = n.get(l);
    if (g === void 0) throw new Error("SLR manuscript names a figure it did not send");
    return `](${g}`;
  }) : d, o = { ...e };
  delete o.wire;
  const i = { ...o };
  typeof o.fullText == "string" && (i.fullText = s(o.fullText));
  let c = o.answerObject;
  if (te(c)) {
    if (r.answer) {
      if (typeof i.fullText != "string") throw new Error("SLR manuscript answer names a missing full text");
      c = { ...c, answer: i.fullText };
    } else typeof c.answer == "string" && (c = { ...c, answer: s(c.answer) });
    i.answerObject = c, r.sourceDetailsWithheld && te(c) && rr.add(c);
  } else if (r.answer || r.sharedTurns.length || r.sourceDetailsWithheld) throw new Error("SLR manuscript wire names a missing answer");
  const a = o.turns;
  if (Array.isArray(a)) {
    const d = new Set(r.unsentTurns ?? []);
    if ([...r.sharedTurns, ...d].some((l) => l >= a.length)) throw new Error("SLR manuscript wire names a missing turn");
    const u = new Set(r.sharedTurns);
    i.turns = a.map((l, g) => {
      if (!te(l)) return l;
      if (u.has(g)) return { ...l, answerObject: c };
      if (d.has(g)) return l;
      const w = l.answerObject;
      return te(w) && typeof w.answer == "string" ? { ...l, answerObject: { ...w, answer: s(w.answer) } } : l;
    });
  } else if (r.sharedTurns.length || r.unsentTurns?.length) throw new Error("SLR manuscript wire names missing turns");
  return i;
}
function $e(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const vt = (e) => e == null || typeof e == "string";
function pn(e, t) {
  const r = new Set(t);
  if (!$e(e) || Object.entries(e).some(([n, s]) => !r.has(n) || !$e(s) || !vt(s.abstract) || !vt(s.whole_content) || s.sections !== void 0 && (!Array.isArray(s.sections) || s.sections.some((o) => !$e(o) || typeof o.id != "string" || typeof o.content != "string")))) throw new Error("The cited passages did not match their request");
  return Object.fromEntries(Object.entries(e).map(([n, s]) => [n, { sections: [], ...s }]));
}
function At(e, t) {
  if (!t) return e;
  const r = new Map(t.sections.map((n) => [n.id, n.content]));
  return { ...e, ..."abstract" in t ? { abstract: t.abstract ?? null } : {}, ..."whole_content" in t ? { whole_content: t.whole_content } : {}, sections: e.sections?.map((n) => r.has(n.id) ? { ...n, content: r.get(n.id) } : n) };
}
const It = /* @__PURE__ */ new WeakMap();
function sc(e, t, r) {
  let n = null;
  return { async cited(s) {
    n ??= is(t);
    const o = n[s];
    if (!o || !t[o]) return;
    const i = It.get(e) ?? /* @__PURE__ */ new Map();
    It.set(e, i);
    let c = i.get(o);
    return c || (c = r([o]).then((a) => a[o]), i.set(o, c), c.catch(() => i.delete(o))), At(t[o], await c);
  }, async complete(s) {
    const o = s.answerObject.sources?.result ?? {};
    if (!Object.keys(o).length) return s;
    const i = await r(Object.keys(o)), c = new Map(Object.entries(o).map(([a, d]) => [d, At(d, i[a])]));
    return { ...s, answerObject: { ...s.answerObject, sources: { ...s.answerObject.sources, result: Object.fromEntries(Object.entries(o).map(([a, d]) => [a, c.get(d)])) } }, papersArraySorted: s.papersArraySorted.map((a) => c.get(a) ?? a) };
  } };
}
const fn = ["fetchFailures", "fullTextRetrieval", "stoppedFetch"], yn = { fetchFailures: (e) => `slr-autorun-fetch-failures:${e}`, fullTextRetrieval: (e) => `slr-autorun-full-text-retrieval:${e}`, stoppedFetch: (e) => `slr-autorun-stopped-fetch:${e}` };
function mn(e) {
  if (e === void 0) return {};
  if (typeof e != "object" || e === null || Array.isArray(e)) throw new Error("Invalid accepted review gaps");
  const t = Object.entries(e).filter(([r]) => fn.includes(r));
  if (t.some(([, r]) => typeof r != "string" || r.length === 0)) throw new Error("Invalid accepted review gaps");
  return Object.fromEntries(t);
}
function gn(e) {
  const t = mn(e.acceptedGaps), r = e.stoppedFetchKept;
  if (r == null) return t;
  if (typeof r != "string" || r.length === 0) throw new Error("Invalid accepted review gaps");
  return { ...t, stoppedFetch: r };
}
function nc(e, t, r) {
  if (e.planningState?.acceptedGaps?.[t] === r) return true;
  if (e.runId === null) return false;
  try {
    return localStorage.getItem(yn[t](e.runId)) === r;
  } catch {
    return false;
  }
}
const sr = { criteria_exclude_registry_records: "your eligibility criteria exclude trial-registry records", designs_exclude_trials: "your study-design criterion names no trial designs" };
function hn(e) {
  return typeof e == "string" && e in sr ? e : null;
}
function oc(e, t) {
  if (!e) return null;
  const r = sr[e];
  return t ? `ClinicalTrials.gov is selected, but ${r}, so screening will exclude its records.` : `ClinicalTrials.gov is off because ${r}. Select it to search trial registries anyway.`;
}
function wn(e) {
  return { rosterRev: e.rosterRev, workflowRev: e.workflowRev ?? 0, datasetRevs: e.datasetRevs };
}
function Et(e, t, r) {
  const n = r ? 1 : 0, s = ["screening", "extraction", "rob"];
  return e.rosterRev === t.rosterRev && (e.workflowRev ?? 0) === (t.workflowRev ?? 0) + n && e.autosaveRev === t.autosaveRev + n && s.every((o) => e.datasetRevs[o] === t.datasetRevs[o] + (o === "extraction" ? n : 0));
}
function ic(e, t, r) {
  return e.runId === t.runId && r.runId === t.runId && e.currentStep === "data_extraction" && t.currentStep === "data_extraction" && !e.stepLoading && e.loadedScopes.includes("extraction") && Et(e, t, false) && Et(r, t, true);
}
function h(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
const S = (e) => typeof e == "string" && e.trim().length > 0, $ = (e) => Array.isArray(e) && e.every(S) && new Set(e).size === e.length, x = (e, t) => t.every((r) => typeof e[r] == "string"), k = (e, t) => typeof e == "string" && t.includes(e), nr = ["two_arm_binary", "two_arm_continuous", "pre_post_change", "generic", "diagnostic_2x2", "unknown"], C = (e) => Number.isSafeInteger(e) && Number(e) >= 0, or = (e, t) => (e === void 0 || e === "unverified") && (t === void 0 || Array.isArray(t) && t.every(S)), bn = ["selected", "excluded", "overlapping", "candidate"], de = (e) => Array.isArray(e) && e.every((t) => typeof t == "string"), _n = (e) => e == null || typeof e == "string", Sn = ["estimate_id", "public_estimate_id", "source_outcome", "source_comparison", "source_timepoint", "source_population", "source_study", "match_note"];
function Rn(e, t, r, n) {
  if (e === void 0 && t === void 0) return r === void 0;
  if (e !== void 0 && t !== void 0 || !k(r, e !== void 0 ? ["MD", "SMD"] : ["RR", "OR", "HR"]) || !Array.isArray(n)) return false;
  const s = n.flatMap((o) => h(o) && S(o.ref) ? [o.ref] : []);
  try {
    return e !== void 0 ? Qt(e, s) : Object.values(Jt(t, s)).forEach((o) => {
      if (!o.groupOrder) throw new Error("A group order is missing.");
    }), true;
  } catch {
    return false;
  }
}
const ir = (e) => e === void 0 || h(e) && Object.entries(e).every(([t, r]) => k(t, ["intervention", "comparator"]) && typeof r == "string");
function vn(e, t) {
  return Array.isArray(e) && e.every((r) => h(r) && S(r.result_id) && S(r.paper_id) && t.has(r.paper_id) && x(r, ["label", "group1_label", "group2_label"]) && typeof r.needs_reading == "boolean" && h(r.order) && x(r.order, ["difference_order", "group1", "location", "content_source", "reason"]) && de(r.order.quotes) && ir(r.order.conflict));
}
const An = ["kind", "measurement", "direction", "instrument", "data", "location", "content_source", "reason"], In = /* @__PURE__ */ new Set(["merge", "move", "source", "registration"]), ar = (e) => h(e) && S(e.collection) && S(e.id) && h(e.changes);
function En(e, t) {
  return h(e) && typeof e.kind == "string" && In.has(e.kind) && typeof e.text == "string" && !!e.text.trim() && $(e.reports) && e.reports.every((r) => t.has(r)) && Array.isArray(e.edits) && e.edits.length > 0 && e.edits.every(ar);
}
function xn(e, t) {
  const r = h(e) ? e.summary : void 0;
  return h(e) && C(e.expected_revision) && Array.isArray(e.edits) && e.edits.every(ar) && Array.isArray(e.result_refs) && e.result_refs.every((n) => h(n) && S(n.paper_id) && t.has(n.paper_id) && S(n.estimate_id) && S(n.ref) && (n.studies === void 0 || de(n.studies))) && Array.isArray(e.blocked) && e.blocked.every((n) => h(n) && S(n.paper_id) && t.has(n.paper_id) && S(n.estimate_id) && S(n.reason)) && (r === void 0 || h(r) && de(r.studies) && Array.isArray(r.separate_participants) && r.separate_participants.every(de) && (r.same_study_reports === void 0 || Array.isArray(r.same_study_reports) && r.same_study_reports.every((n) => h(n) && x(n, ["report", "study", "basis"]) && (n.report_id === void 0 || typeof n.report_id == "string") && typeof n.confirmed == "boolean"))) && Rn(e.conventions, e.arm_judgements, e.measure, e.result_refs);
}
function Cn(e, t, r) {
  return Array.isArray(e) && e.every((n) => h(n) && (n.cell === void 0 || S(n.cell) && t.has(n.cell)) && h(n.target) && x(n.target, ["target_id", "outcome", "timepoint", "intervention", "comparator"]) && typeof n.comparison == "string" && (n.primary === void 0 || typeof n.primary == "boolean") && (n.analysis_key === void 0 || S(n.analysis_key)) && C(n.independent_study_count) && Array.isArray(n.reports) && n.reports.every((s) => h(s) && S(s.paper_id) && r.has(s.paper_id) && k(s.status, bn) && x(s, ["label", "reason"]) && de(s.trials) && Sn.every((o) => _n(s[o])) && (s.match_differences === void 0 || Array.isArray(s.match_differences) && s.match_differences.every((o) => k(o, [...Fs]))) && (s.measurement === void 0 || h(s.measurement) && x(s.measurement, An) && de(s.measurement.quotes) && ir(s.measurement.conflict))) && (n.identity_proposal === void 0 || xn(n.identity_proposal, r)));
}
const On = (e) => e === "diagnostic_accuracy" ? ["SENS_SPEC"] : ["MD", "SMD", "SMC", "RR", "OR", "HR"];
function Qe(e, t, r) {
  if (!Array.isArray(e)) return false;
  const n = /* @__PURE__ */ new Set();
  for (const s of e) {
    if (!h(s) || !S(s.estimate_id) || !S(s.paper_id) || !r.has(s.paper_id) || !S(s.cell) || t !== null && !t.has(s.cell) || typeof s.selected != "boolean" || !x(s, ["outcome", "timepoint", "comparison", "instrument", "group1_label", "group2_label", "effect_scale", "adjusted", "adjustment_model", "analysis_population"]) || !k(s.effect_type, nr) || s.note !== void 0 && typeof s.note != "string" || s.pooling_block_reason !== void 0 && !S(s.pooling_block_reason) || !or(s.verification, s.value_notes) || s.values !== void 0 && (!h(s.values) || !Object.values(s.values).every((i) => i === null || typeof i == "string")) || !Array.isArray(s.sources) || !s.sources.every((i) => h(i) && S(i.chunk_id) && typeof i.location == "string" && (i.page === null || Number.isSafeInteger(i.page) && Number(i.page) > 0))) return false;
    const o = JSON.stringify([s.paper_id, s.estimate_id]);
    if (n.has(o)) return false;
    n.add(o);
  }
  return true;
}
const cr = (e) => Array.isArray(e) && e.every((t) => h(t) && x(t, ["outcome", "timepoint", "comparison", "effect_type"]) && C(t.available_report_count) && C(t.reports_with_numbers) && (t.study_count === null || C(t.study_count))), Tn = (e) => h(e) && h(e.estimate_catalog) && C(e.estimate_catalog.results) && C(e.estimate_catalog.reports) && h(e.reported_outcomes) && C(e.reported_outcomes.outcomes) && C(e.reported_outcomes.with_numbers);
function jn(e, t) {
  if (!h(e) || e.status !== "selection_required" || !Array.isArray(e.outcome_matrix) || !Array.isArray(e.excluded_from_pooling) || !h(e.extraction_failures) || !Object.entries(e.extraction_failures).every(([n, s]) => t.has(n) && typeof s == "string") || e.extraction_notes !== void 0 && (!Array.isArray(e.extraction_notes) || !e.extraction_notes.every((n) => h(n) && S(n.paper_id) && t.has(n.paper_id) && x(n, ["label", "note"])))) return false;
  const r = /* @__PURE__ */ new Set();
  for (const n of e.outcome_matrix) {
    if (!h(n) || !S(n.key) || r.has(n.key) || !x(n, ["outcome", "comparison", "timepoint", "estimand", "adjusted", "measure"]) || !$(n.measure_options) || !n.measure_options.every((s) => k(s, On(n.estimand))) || !["available_report_count", "available_result_count", "numeric_result_count", "poolable_count"].every((s) => C(n[s])) || !(n.study_count === null || C(n.study_count)) || typeof n.selected != "boolean") return false;
    r.add(n.key);
  }
  return e.estimate_catalog !== void 0 && !Qe(e.estimate_catalog, r, t) || e.recorded_estimate_catalog !== void 0 && !Qe(e.recorded_estimate_catalog, r, t) || e.reported_outcomes !== void 0 && !cr(e.reported_outcomes) || e.review_lists !== void 0 && !Tn(e.review_lists) || e.question_matches !== void 0 && !Cn(e.question_matches, r, t) || e.saved_group_orders !== void 0 && !vn(e.saved_group_orders, t) ? false : (e.available_outcomes === void 0 || Array.isArray(e.available_outcomes) && e.available_outcomes.every((n) => h(n) && x(n, ["outcome", "timepoint", "family"]) && C(n.available_report_count) && C(n.available_result_count) && (n.study_count === null || C(n.study_count)))) && e.excluded_from_pooling.every((n) => h(n) && S(n.paper_id) && t.has(n.paper_id) && x(n, ["label", "reason"]));
}
function kn(e, t, r, n) {
  const s = new Set(r.reports.map((a) => a.id)), o = () => new Error("This list does not match the loaded review. Reload the review and open it again.");
  if (!h(t) || !C(t.revision) || !S(t.digest) || !h(t.totals) || !(t.nextOffset === null || "offset" in n && Number.isSafeInteger(t.nextOffset) && Number(t.nextOffset) > n.offset)) throw o();
  if (t.revision !== r.graph.revision) throw new Error("Study identity changed since this review loaded. Reload the review to see this list.");
  const { totals: i } = t;
  if (!(e === "estimate_catalog" ? C(i.results) && C(i.reports) && Ln(t, s, n) : C(i.outcomes) && C(i.with_numbers) && C(i.unread) && cr(t.reported_outcomes))) throw o();
  return t;
}
function Ln(e, t, r) {
  if (!Qe(e.estimate_catalog, null, t) || !Array.isArray(e.reports)) return false;
  const n = /* @__PURE__ */ new Map();
  for (const o of e.reports) {
    if (!h(o) || !S(o.paper_id) || !t.has(o.paper_id) || n.has(o.paper_id) || !Number.isSafeInteger(o.results) || Number(o.results) < 1) return false;
    n.set(o.paper_id, Number(o.results));
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of e.estimate_catalog) s.set(o.paper_id, (s.get(o.paper_id) ?? 0) + 1);
  return ("offset" in r || n.size <= 1 && [...n.keys()].every((o) => o === r.reportId)) && [...s].every(([o, i]) => i <= (n.get(o) ?? 0)) && [...n].every(([o, i]) => "offset" in r ? (s.get(o) ?? 0) > 0 : s.get(o) === i);
}
function dr(e) {
  const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (!h(s) || !S(s.id) || t.has(s.id) || !x(s, ["title"]) || typeof s.included != "boolean" || s.retainedOnly !== void 0 && typeof s.retainedOnly != "boolean" || s.retainedOnly === true && s.included || !Array.isArray(s.sources)) return null;
    t.add(s.id), s.retainedOnly && r.add(s.id);
    const o = /* @__PURE__ */ new Set();
    n.set(s.id, o);
    for (const i of s.sources) {
      if (!h(i) || !S(i.id) || o.has(i.id) || !x(i, ["label"]) || !k(i.contentMode, ["abstract", "full_text"]) || typeof i.current != "boolean" || s.retainedOnly === true && i.current) return null;
      o.add(i.id);
    }
  }
  return { ids: t, retained: r, sources: n };
}
function ur(e, t) {
  const { ids: r, retained: n, sources: s } = t, o = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (!h(i) || !x(i, ["paperId", "estimateId", "label", "outcome", "comparison", "timepoint"]) || !r.has(String(i.paperId)) || n.has(String(i.paperId)) || !S(i.estimateId) || typeof i.current != "boolean" || i.canRecheckSource !== void 0 && typeof i.canRecheckSource != "boolean" || i.canRecheckSource === true && (!i.current || !i.sourceVersion || i.verification === "unverified" || !le(i.rowSha256)) || !(i.sourceVersion === null || S(i.sourceVersion)) || i.sourceVersion !== null && !s.get(String(i.paperId))?.has(String(i.sourceVersion)) || !(i.reportedStudy === null || typeof i.reportedStudy == "string") || i.effectType !== void 0 && !k(i.effectType, nr) || i.sourceStatus !== void 0 && !k(i.sourceStatus, ["unverified", "recorded", "reviewer_confirmed", "stale", "read_failed"]) || i.note !== void 0 && typeof i.note != "string" || i.participants !== void 0 && !(typeof i.participants == "number" && Number.isFinite(i.participants)) || i.poolingBlockReason !== void 0 && !S(i.poolingBlockReason) || i.standardizationBlockReason !== void 0 && !S(i.standardizationBlockReason) || !or(i.verification, i.valueNotes) || i.cell !== void 0 && !S(i.cell) || "rowSha256" in i && !le(i.rowSha256) || i.values !== void 0 && (!h(i.values) || !Object.values(i.values).every((a) => a === null || typeof a == "string"))) return false;
    const c = JSON.stringify([i.paperId, i.estimateId]);
    if (o.has(c)) return false;
    o.add(c);
  }
  return true;
}
function Ue(e) {
  const t = () => {
    throw new Error("Study identity review is incomplete. Reload it before editing.");
  };
  if (!h(e) || !h(e.graph)) return t();
  const r = e.graph;
  if (r.version !== 1 || !Number.isSafeInteger(r.revision) || Number(r.revision) < 0 || typeof e.canEdit != "boolean" || !Array.isArray(e.reports) || !Array.isArray(e.estimates)) return t();
  for (const f of ["evidence", "studies", "cohorts", "arms", "report_links", "results", "relations"]) {
    const y = r[f];
    if (!h(y)) return t();
    for (const [p, R] of Object.entries(y)) {
      if (!S(p) || !h(R)) return t();
      if (f === "evidence") {
        if (!x(R, ["report_id", "source_version", "location", "assertion"]) || !k(R.content_mode, ["abstract", "full_text"])) return t();
        continue;
      }
      if (!k(R.status, ["proposed", "confirmed", "rejected"]) || !$(R.evidence_ids) || !x(R, ["reason", "reviewed_by"]) || f === "studies" && (!x(R, ["label"]) || !$(R.registrations)) || f === "cohorts" && (!x(R, ["label"]) || !$(R.study_ids) || !k(R.coverage, ["full", "subset", "unknown"])) || f === "arms" && !x(R, ["label", "study_id"]) || f === "report_links" && !x(R, ["report_id", "study_id"]) || f === "results" && (!x(R, ["report_id", "estimate_id", "source_version"]) || !["cohort_ids", "intervention_arm_ids", "comparator_arm_ids"].every((b) => $(R[b]))) || f === "relations" && (!x(R, ["left_id", "right_id"]) || !k(R.entity, ["studies", "cohorts"]) || !k(R.relation, ["equivalent", "subset", "overlap", "disjoint"]))) return t();
    }
  }
  const n = dr(e.reports);
  if (!n || !ur(e.estimates, n)) return t();
  const s = n.ids;
  if (e.discovery !== void 0 && e.discovery !== null && !jn(e.discovery, s)) return t();
  const o = e.sameStudy ?? [];
  if (!Array.isArray(o) || !o.every((f) => h(f) && $(f.reportIds) && f.reportIds.length === 2 && f.reportIds.every((y) => s.has(y)) && typeof f.conclusive == "boolean" && k(f.basis, ["registration", "matching_corroborated", "matching", "authors_and_participants"]) && S(f.explanation))) return t();
  const i = e.reportsToRead;
  if (i !== void 0 && (!$(i) || !i.every((f) => s.has(f)))) return t();
  const c = e.readFailures;
  if (c !== void 0 && (!h(c) || !Object.entries(c).every(([f, y]) => s.has(f) && h(y) && S(y.reason) && typeof y.needsNewSource == "boolean"))) return t();
  const a = e.reportsReadAgain;
  if (a !== void 0 && (!h(a) || !Object.entries(a).every(([f, y]) => s.has(f) && h(y) && k(y.reason, ["partly_read", "group_intervals"]) && (y.readNoFurther === void 0 || typeof y.readNoFurther == "boolean") && (y.parts === void 0 || C(y.parts) && C(y.partsRead) && y.partsRead <= y.parts)))) return t();
  const d = e.groupOrdersToRead;
  if (d !== void 0 && (!$(d) || !d.every((f) => s.has(f))) || e.studyReadingCurrent !== void 0 && typeof e.studyReadingCurrent != "boolean") return t();
  const u = e.studyReadingMainReports;
  if (u !== void 0 && (!$(u) || !u.every((f) => s.has(f)))) return t();
  const l = e.studyReadingProposals;
  if (l !== void 0 && (!Array.isArray(l) || !l.every((f) => En(f, s))) || e.studyReadingUnread !== void 0 && !(Number.isSafeInteger(e.studyReadingUnread) && Number(e.studyReadingUnread) > 0) || e.currentResults !== void 0 && typeof e.currentResults != "boolean" || e.extractedResults !== void 0 && typeof e.extractedResults != "boolean") return t();
  const g = e.view;
  if (g !== void 0 && !k(g, ["card", "step", "grade"])) return t();
  const w = e.addableResults;
  return w !== void 0 && (!h(w) || !Object.entries(w).every(([f, y]) => s.has(f) && Number.isSafeInteger(y) && Number(y) > 0)) ? t() : structuredClone({ graph: r, reports: e.reports, estimates: e.estimates, canEdit: e.canEdit, discovery: e.discovery ?? null, ...e.sameStudy === void 0 ? {} : { sameStudy: o }, ...i === void 0 ? {} : { reportsToRead: i }, ...c === void 0 ? {} : { readFailures: c }, ...a === void 0 ? {} : { reportsReadAgain: a }, ...d === void 0 ? {} : { groupOrdersToRead: d }, ...e.studyReadingCurrent === void 0 ? {} : { studyReadingCurrent: e.studyReadingCurrent }, ...e.studyReadingUnread === void 0 ? {} : { studyReadingUnread: Number(e.studyReadingUnread) }, ...u === void 0 ? {} : { studyReadingMainReports: u }, ...l === void 0 ? {} : { studyReadingProposals: l }, ...e.currentResults === void 0 ? {} : { currentResults: e.currentResults }, ...e.extractedResults === void 0 ? {} : { extractedResults: e.extractedResults }, ...g === void 0 ? {} : { view: g }, ...w === void 0 ? {} : { addableResults: w } });
}
function Dn(e) {
  const t = h(e) && Number.isSafeInteger(e.revision) && Number(e.revision) >= 0 && Array.isArray(e.reports) && e.reports.length <= 1 && Array.isArray(e.estimates) ? dr(e.reports) : null;
  if (!h(e) || !t || !ur(e.estimates, t)) throw new Error("This report's results are incomplete. Retry loading them.");
  return structuredClone({ revision: e.revision, reports: e.reports, estimates: e.estimates });
}
function Fn(e, t) {
  if (!h(e) || t.contentMode !== "abstract" || e.contentMode !== "abstract" || e.paperId !== t.reportId || e.sourceVersion !== t.sourceVersion || typeof e.text != "string") throw new Error("The returned source does not match this saved evidence. Reload the review.");
  return e.text;
}
function Pn(e) {
  const t = () => {
    throw new Error("Evidence grading could not be checked. Reload the review.");
  };
  return !h(e) || !Array.isArray(e.bodies) ? t() : e.bodies.map((r) => h(r) && r.mode === "selected_synthesis" ? { mode: "selected_synthesis" } : !h(r) || r.mode !== "narrative" || !Array.isArray(r.resultIds) || !r.resultIds.every(S) || !Array.isArray(r.passages) || !r.passages.every((n) => h(n) && S(n.reportId) && S(n.studyId)) ? t() : { mode: "narrative", resultIds: [...r.resultIds], passages: r.passages.map(({ reportId: n, studyId: s }) => ({ reportId: n, studyId: s })) });
}
const Nn = ["kept", "lost", "lost_unrepaired", "too_few_glyphs", "source_missing", "unreadable"], Xe = (e) => e === null || typeof e == "string" && e.trim().length > 0;
function Mn(e) {
  if (!e || typeof e != "object") return false;
  const t = e;
  return typeof t.id == "string" && t.id.trim().length > 0 && typeof t.createdAt == "string" && Number.isFinite(Date.parse(t.createdAt)) && Xe(t.parser) && Xe(t.pdfPath) && [t.sourceSha256, t.recipeSha256].every((r) => r === null || typeof r == "string" && /^[a-f0-9]{64}$/.test(r)) && typeof t.verified == "boolean" && (t.notation == null || Nn.includes(t.notation));
}
function $n(e) {
  if (!e || typeof e != "object") throw new Error("Source history is missing. Try loading it again.");
  const t = e;
  if (!Xe(t.selectedRevisionId) || typeof t.canRefresh != "boolean" || !Array.isArray(t.versions) || !t.versions.every(Mn)) throw new Error("Source history is incomplete. Try loading it again.");
  const r = [...t.versions].map((n) => ({ ...n, notation: n.notation ?? null })).sort((n, s) => Date.parse(n.createdAt) - Date.parse(s.createdAt) || n.id.localeCompare(s.id));
  if (new Set(r.map((n) => n.id)).size !== r.length || t.selectedRevisionId !== null && !r.some((n) => n.id === t.selectedRevisionId)) throw new Error("The selected source could not be found. Try loading the history again.");
  return { selectedRevisionId: t.selectedRevisionId, versions: r, canRefresh: t.canRefresh };
}
function ac(e) {
  const { acceptedRecords: t, addedProvenance: r, sameSourceExisting: n } = e;
  return n === 0 ? `${t.toLocaleString()} ${t === 1 ? "record" : "records"}` : `${r.toLocaleString()} new \xB7 ${n.toLocaleString()} already imported`;
}
const Y = (e) => e !== null && typeof e == "object" && !Array.isArray(e), U = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 0, X = (e, t) => typeof e == "string" && e.length <= t, Un = (e) => typeof e == "string" && /^[a-f0-9]{32}$/.test(e), qn = (e) => typeof e == "string" && /^[a-f0-9]{64}$/.test(e), ue = () => {
  throw new Error("Source contributions could not be read. Reload the saved review.");
};
function lr(e, t, r) {
  return !Y(e) || e.runId !== t || e.kind !== r.kind || e.targetId !== r.targetId || e.action !== r.action || !U(e.rosterRev) || !U(e.contributionRevision) || !qn(e.querySourcesFingerprint) || typeof e.readOnly != "boolean" || !["acquisitionsChanged", "reportsRemoved", "reportsRestored", "reportsWithChangedEvidence", "additionalReportCount"].every((n) => U(e[n])) || !Array.isArray(e.reportTitles) || e.reportTitles.length > 10 || e.reportTitles.some((n) => !X(n, 2e3)) ? ue() : e;
}
function Gn(e, t) {
  if (!Y(e) || e.runId !== t || !U(e.rosterRev) || !U(e.contributionRevision) || typeof e.readOnly != "boolean" || !U(e.total) || e.total > 100 || !(e.nextCursor === null || U(e.nextCursor)) || !Array.isArray(e.receipts) || e.receipts.length > 20 || e.receipts.length > e.total || e.nextCursor !== null && (!e.receipts.length || e.nextCursor >= e.total)) return ue();
  const r = /* @__PURE__ */ new Set(), n = ["inputRecords", "acceptedRecords", "rejectedRecords", "sameSourceExisting", "addedProvenance", "selectedAdded", "crossSourceDuplicates", "filtered", "enrichedEntries", "unmatchedConflicts", "fileDuplicates"];
  for (const s of e.receipts) {
    if (!Y(s) || !Un(s.id) || r.has(s.id) || !X(s.filename, 255) || !s.filename || !X(s.sourceDatabase, 64) || !X(s.searchStringId, 128) || s.searchStringIds !== void 0 && (!Array.isArray(s.searchStringIds) || s.searchStringIds.some((i) => !X(i, 128) || !i) || new Set(s.searchStringIds).size !== s.searchStringIds.length || s.searchStringId !== "" && s.searchStringId !== s.searchStringIds[0]) || !X(s.createdAt, 64) || typeof s.active != "boolean" || !Y(s.accounting) || !n.every((i) => U(s.accounting[i])) || !(s.accounting.filteredWithoutAbstract === void 0 || U(s.accounting.filteredWithoutAbstract)) || !(s.accounting.unstorableRecords === void 0 || U(s.accounting.unstorableRecords) && s.accounting.unstorableRecords <= s.accounting.rejectedRecords) || !(s.accounting.sameFiles === void 0 || Array.isArray(s.accounting.sameFiles) && s.accounting.sameFiles.every((i) => Y(i) && X(i.name, 255) && !!i.name && X(i.sameAs, 255) && !!i.sameAs))) return ue();
    const o = s.accounting;
    if (Nt(o.excludedRecords, Number(o.inputRecords), Number(o.acceptedRecords)), o.acceptedRecords + o.rejectedRecords !== o.inputRecords || o.addedProvenance + o.sameSourceExisting !== o.acceptedRecords) return ue();
    r.add(s.id);
  }
  return e;
}
function Bn(e, t, r) {
  if (!Y(e) || !Y(e.state)) return ue();
  const n = lr(e.contributionResult, t, r), s = e.state;
  return (s.runId ?? s.id) !== t || s.rosterRev !== n.rosterRev || n.rosterRev < r.rosterRev || n.readOnly || n.contributionRevision !== r.contributionRevision + 1 || !Y(s.selectionSummary) || s.selectionSummary.contributionRevision !== n.contributionRevision || !Y(s.planningState) || s.planningState.querySourcesFingerprint !== n.querySourcesFingerprint ? ue() : n;
}
function Vn(e) {
  return e?.sanitizedError ? e.status === "failed" || e.operationStatus === "failed" || e.operationStatus === "input_changed" : false;
}
function zn(e) {
  const t = e;
  return t?.errorCode === "STEP_INPUT_CHANGED" || t?.response?.data?.code === "STEP_INPUT_CHANGED" || t?.response?.data?.errorCode === "STEP_INPUT_CHANGED";
}
function Kn(e) {
  const t = e;
  return t?.errorCode === "INCOMPLETE_STAGE_COVERAGE" || t?.response?.data?.code === "INCOMPLETE_STAGE_COVERAGE" || t?.response?.data?.errorCode === "INCOMPLETE_STAGE_COVERAGE";
}
function Wn(e) {
  const t = e;
  return t?.errorCode === "GRADE_BODY_TOO_LARGE" || t?.response?.data?.code === "GRADE_BODY_TOO_LARGE";
}
const Hn = "Before pooling these results, compare their participants under Studies and participant coverage. Record a source-backed participant relationship, save the review, then select the results again.", Yn = "These results share or may share participants. Compare them under Studies and participant coverage, then select only independent results.", Jn = "Confirm each selected result's study, participant cohort and treatment arms from source evidence, save the review, then select the results again.", Qn = "The selected results changed or are no longer available. Clear the prior choices, reload the saved review, then select current included results.";
function Xn(e) {
  const t = e, r = t?.response?.data, n = typeof t?.message == "string" ? t.message : "";
  if (r?.code !== "META_ANALYSIS_REVIEW_REQUIRED" && !n.startsWith("Selected results require review:")) return null;
  const s = Array.isArray(r?.issues) ? r.issues.filter((o) => typeof o == "string") : n.match(/empty_selection|duplicate_result|unknown_result|unconfirmed_identity|stale_source|ineligible_report|overlapping_populations|unknown_coverage|shared_comparator/g) ?? [];
  return s.includes("unknown_coverage") ? Hn : s.includes("overlapping_populations") || s.includes("shared_comparator") ? Yn : s.includes("unconfirmed_identity") ? Jn : typeof r?.error == "string" && r.error.trim() ? r.error.trim() : Qn;
}
class pr extends Error {
}
const fr = [{ id: "eligibility", label: "Eligibility criteria", description: "Define population, intervention, comparator, and outcome criteria", order: 0 }, { id: "search_strings", label: "Search strings", description: "Build boolean search queries for database retrieval", order: 1 }, { id: "fetch_papers", label: "Fetch papers", description: "Papers retrieved from search queries across target databases", order: 2 }, { id: "deduplication", label: "Deduplication & filters", description: "Remove duplicates and apply abstract, date, and citation filters before screening", order: 3 }, { id: "title_abstract", label: "Title & abstract screening", description: "Evaluate papers against eligibility criteria at the title and abstract level", order: 4 }, { id: "full_text", label: "Full text screening", description: "Deep evaluation of papers that passed title & abstract screening", order: 5, optional: true }, { id: "data_extraction", label: "Data extraction", description: "Extract structured data from included papers", order: 6 }, { id: "risk_of_bias", label: "Risk of bias", description: "Assess methodological quality across bias domains", order: 7 }, { id: "meta_analysis", label: "Meta-analysis", description: "Pool effect sizes from the included studies (random-effects); qualitative synthesis when pooling is not appropriate", order: 8, optional: true }, { id: "evidence_grading", label: "Evidence grading", description: "Assess certainty of evidence per outcome", order: 9 }, { id: "slr_writing", label: "Write review", description: "Draft the systematic literature review", order: 10 }], yr = ["extraction", "rob", "evidence", "meta", "writing"], mr = ["evidence", "writing"];
function gr(e) {
  return e === "fetch_papers" || e === "deduplication" ? "selection" : e === "title_abstract" || e === "full_text" ? "screening" : e === "data_extraction" ? "extraction" : e === "risk_of_bias" ? "rob" : e === "evidence_grading" ? "evidence" : e === "meta_analysis" ? "meta" : e === "slr_writing" ? "writing" : null;
}
function Zn(e) {
  const t = gr(e);
  return t === "screening" || t === "extraction" || t === "rob" ? t : null;
}
const eo = { population: "retrieval", intervention: "retrieval", comparator: "screening_only", outcome: "screening_only", study_design: "screening_only", subject: "retrieval", method: "retrieval", metric: "screening_only", context: "screening_only", custom: "screening_only" };
function hr(e) {
  return eo[e];
}
function wr(e) {
  return e.searchUse ?? hr(e.type);
}
function br(e) {
  return { ...e, searchUse: wr(e) };
}
function Ze(e) {
  return e.map(br);
}
function to(e, t) {
  if (e.id === t) return true;
  if (!t) return false;
  const r = t.toLowerCase();
  return (e.type || "").toLowerCase() === r || (e.name || "").toLowerCase() === r;
}
const ro = /(?<![^\s(])(?:AND|OR|NOT)(?![^\s)])/, so = /^(?:NEAR|ADJ)(?=\s|$)/, no = /(?<![^\s(])XOR(?![^\s)])|(?<![^\s(])(?:NEAR|ADJ|N|W)\s*\/\s*\d+(?![^\s)])|\S\s+(?:NEAR|ADJ)(?![^\s)])|(?<![^\s(])\/(?:[^/\\]|\\.)+\/(?![^\s)])/i;
function oo(e) {
  if (!e.startsWith("(") || !e.endsWith(")")) return false;
  let t = 0, r = false, n = false;
  for (let s = 0; s < e.length; s++) {
    const o = e[s];
    if (r && n) n = false;
    else if (r && o === "\\") n = true;
    else if (o === '"') r = !r;
    else if (!r && o === "(") t++;
    else if (!r && o === ")" && (t--, t === 0 && s !== e.length - 1 || t < 0)) return false;
  }
  return t === 0 && !r;
}
function io(e, t) {
  const r = e.trim();
  return r && (ro.test(r) ? t && !oo(r) ? `(${r})` : r : so.test(r) || no.test(r) ? r : /\s/.test(r) && !/["\\():*?[\]{}<>]/.test(r) ? `"${r}"` : r);
}
function _r(e) {
  const t = e.map((s) => ({ ...s, value: s.value.trim() })).filter((s) => s.value), r = t.length > 1, n = [];
  return t.forEach((s, o) => {
    const i = io(s.value, r);
    o > 0 && s.operator === "OR" ? n[n.length - 1].values.push(i) : n.push({ operator: s.operator, values: [i] });
  }), n.map((s, o) => {
    const i = s.values.join(" OR "), c = n.length > 1 && s.values.length > 1 ? `(${i})` : i;
    return o === 0 ? c : `${s.operator} ${c}`;
  }).join(" ");
}
function Sr(e) {
  const t = _r(e.terms);
  return t || e.generatedQuery.trim();
}
const et = 2048;
function ao(e) {
  const t = [...e.trim()].length;
  return t > et ? `Search strings can be at most ${et.toLocaleString()} characters; this one has ${t.toLocaleString()}.` : null;
}
function Rr(e) {
  return !!Sr(e);
}
function co(e) {
  return e.some(Rr);
}
function uo(e) {
  return e.id === "rob2" && e.everyStudy !== true;
}
function lo(e) {
  return e.questions ?? [e.question];
}
const po = { id: "none", name: "Not assessed", description: "No standard risk-of-bias tool fits this study design.", ratings: [], domains: [] }, Z = { count: 1, aiReviewer: 1 };
function fe(e) {
  if (e && typeof e == "object") {
    const t = e, r = t.count === 2 || t.count === 3 ? t.count : 1;
    if (r === 1) return { count: 1, aiReviewer: 1 };
    const n = typeof t.aiReviewer == "number" && t.aiReviewer >= 1 && t.aiReviewer <= r ? t.aiReviewer : t.aiReviewer === null ? null : 1;
    return { count: r, aiReviewer: n };
  }
  return { ...Z };
}
function fo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = {};
  for (const [r, n] of Object.entries(e)) n && typeof n == "object" && (t[r] = n);
  return t;
}
const vr = "prefilter";
function yo(e) {
  return e?.titleAbstract?.method === vr && L(e, "titleAbstract") === "excluded";
}
function mo({ paperId: e, screening: t, decision: r, criteriaResults: n, reason: s = t?.titleAbstract.reason ?? "" }) {
  const o = t?.titleAbstract, i = o?.aiDecision ?? (o && o.method !== "manual" && o.decision !== "pending" ? { decision: o.decision, reason: o.reason ?? "", method: o.method ?? "" } : void 0);
  return { paperId: e, titleAbstract: { decision: r, criteriaResults: n, reason: s, method: "manual", ...i ? { aiDecision: i } : {} }, fullText: t?.fullText ?? { status: "pending", criteriaResults: [], reason: "" } };
}
function go({ paperId: e, screening: t, status: r, criteriaResults: n, reason: s, contentSource: o }) {
  return { paperId: e, titleAbstract: t?.titleAbstract ?? { decision: "included", criteriaResults: [], reason: "" }, fullText: { ...t?.fullText ?? {}, status: r, criteriaResults: n ?? t?.fullText.criteriaResults ?? [], reason: s !== void 0 ? s : t?.fullText.status === "manual_review_required" && r !== "manual_review_required" ? "" : t?.fullText.reason ?? "", method: "manual", ...o !== void 0 ? { contentSource: o, preferredContentSource: t?.fullText.preferredContentSource || o } : {} } };
}
function ho(e, t) {
  if (!t) return e;
  const { reviewers: r, adjudicated: n, conflict: s } = t.titleAbstract, { reviewers: o, adjudicated: i, conflict: c } = t.fullText;
  return { ...e, titleAbstract: { reviewers: r, adjudicated: n, conflict: s, ...e.titleAbstract }, fullText: { reviewers: o, adjudicated: i, conflict: c, ...e.fullText } };
}
function wo({ paperId: e, screening: t, contentSource: r }) {
  return { paperId: e, titleAbstract: t?.titleAbstract ?? { decision: "pending", criteriaResults: [] }, fullText: { status: "pending", criteriaResults: [], ...t?.fullText, preferredContentSource: r } };
}
function bo(e) {
  return Ar(e) && e?.fullText.contentSource !== "abstract";
}
function _o(e) {
  const t = e?.fullText;
  return !!(t && ["confirmed", "excluded"].includes(t.status) && t.contentSource !== "abstract" && (t.method === "manual" || t.contentSource === "whole_content"));
}
function Ar(e) {
  return !!(e && (["confirmed", "excluded"].includes(e.fullText.status) || e.fullText.contentSource && e.fullText.method === "llm" || Object.values(e.fullText.reviewers ?? {}).some((t) => t.method === "llm" || t.method === "manual")));
}
const Ir = ["extracted", "not_reported", "unverified", "not_processed", "error"], Er = "Discarding saved results is not available yet: AnswerThis is being updated. Try again in a few minutes.", So = /* @__PURE__ */ new Set(["", "not_assessed"]);
function Ro(e) {
  return Object.values(e).some((t) => Object.values(t.domains ?? {}).some((r) => !So.has(String(r.rating).trim().toLowerCase())));
}
const xr = { id: "rob2", name: "Cochrane RoB 2", description: "Randomized controlled trials. Five Cochrane RoB 2 bias domains.", revision: 0, ratings: [{ id: "low", label: "Low risk", severity: 0 }, { id: "some_concerns", label: "Some concerns", severity: 1 }, { id: "high", label: "High risk", severity: 2 }], domains: [{ id: "randomization_process", name: "Randomization process", question: "Was allocation generated and concealed in a way that reduces selection bias?" }, { id: "deviations_from_interventions", name: "Deviations from intended interventions", question: "Did departures from intended interventions create bias in the estimated effect?" }, { id: "missing_outcome_data", name: "Missing outcome data", question: "Could missing outcome data have materially distorted the result?" }, { id: "measurement_of_outcome", name: "Measurement of the outcome", question: "Were outcomes measured in a way that could introduce bias or differential assessment?" }, { id: "selection_of_reported_result", name: "Selection of the reported result", question: "Is there evidence that the reported analysis or outcome was selectively chosen?" }] };
function Cr(e) {
  const t = [], r = /* @__PURE__ */ new Set();
  for (const s of e.searchStringIds ?? []) {
    const o = s.trim();
    o && !r.has(o) && (t.push(o), r.add(o));
  }
  const n = e.searchStringId?.trim() ?? "";
  return n && !r.has(n) && t.push(n), t;
}
function vo(e, t) {
  const r = t?.trim() ?? "";
  return r ? e.map((n) => Cr(n).length > 0 ? n : { ...n, searchStringId: r, searchStringIds: [r] }) : e;
}
const Ao = ["slr_writing", "meta_analysis", "data_extraction", "risk_of_bias", "evidence_grading"];
function xe(e) {
  return { id: e, runId: null, projectId: null, researchQuestion: "", title: null, currentStep: "eligibility", cancelled: false, apiProcessingEnabled: false, reviewUpdateActive: false, reviewUpdateAwaitsRecords: false, stepStatuses: { eligibility: "active", search_strings: "pending", fetch_papers: "pending", deduplication: "pending", title_abstract: "pending", full_text: "pending", data_extraction: "pending", risk_of_bias: "pending", evidence_grading: "pending", meta_analysis: "pending", slr_writing: "pending" }, criteria: [], suggestedCriteria: [], searchStrings: [], papers: [], paperCount: 0, extractionFailures: {}, gradeFailures: [], stepPaperStatuses: {}, skippedSteps: [], sourceCounts: {}, resultTotals: {}, resultTotalEstimates: {}, resultTotalStatuses: {}, cursorState: {}, fetchQueries: {}, protectedSearchStringIds: [], savedOutputs: {}, stepProgress: {}, fetchWarnings: [], fetchOutcomes: [], fetchCanContinue: false, apiFetch: null, apiSearchCounting: false, reviewRecordLimit: null, searchAgainForYears: [], dedupStats: { total: 0, unique: 0, duplicatesRemoved: 0, byDoi: 0, byTitle: 0 }, mechanicalFilters: { startDate: "", endDate: "", minCitationCount: 0, requireAbstract: true, journalQuality: [], publicationTypes: [], journal: "", publisher: "", peerReviewedOnly: false, freeFullTextOnly: false, hideRetracted: true, journalIds: [], journalCountryCodes: [], journalPolicyVersion: "journal-evidence-v1", journalReferenceVersion: null }, selectionSummary: { rawTotal: 0, rawDatabaseTotal: 0, rawManualTotal: 0, identifiedByDatabase: {}, journalEvidenceReferenceVersions: [], dedupedTotal: 0, retainedTotal: 0, duplicatesRemoved: 0, byDoi: 0, byTitle: 0, excludedMissingAbstract: 0, excludedPublicationDate: 0, excludedCitationCount: 0, excludedTotal: 0, removedRecordsTotal: 0, reviewerRemovedTotal: 0, removalRevision: 0, appliedFilters: { startDate: "", endDate: "", minCitationCount: 0, requireAbstract: true, journalQuality: [], publicationTypes: [], journal: "", publisher: "", peerReviewedOnly: false, freeFullTextOnly: false, hideRetracted: true, journalIds: [], journalCountryCodes: [], journalPolicyVersion: "journal-evidence-v1", journalReferenceVersion: null } }, screeningResults: {}, extractionColumns: [], extractions: {}, robAssessments: {}, robFailures: [], robFramework: xr, robFrameworkAssignments: {}, robStudyDesigns: {}, documentTemplate: null, gradeOutcomes: [], gradeContext: null, metaAnalysis: null, metaAnalyses: [], paperChunks: {}, sources: ["semanticscholar", "pubmed", "openalex", "arxiv", "clinicaltrials"], fullTextEnabled: true, fullTextOffKeepsDecisions: false, reviewerConfig: { ...Z }, autosaveRev: 0, rosterRev: 0, datasetRevs: { screening: 0, extraction: 0, rob: 0 }, runStats: { selectedCount: 0, titleResolvedCount: 0, titleScreenedCount: 0, titleExcludedCount: 0, titleManualCount: 0, fullTextResolvedCount: 0, fullTextScreenedCount: 0, fullTextExcludedCount: 0, fullTextNotRetrievedCount: 0, fullTextManualCount: 0, includedCount: 0, extractionCount: 0, robCount: 0, gradeOutcomeCount: 0, recordsAwaitingScreeningCount: 0, recordsAwaitingDecisionCount: 0, reportsSoughtCount: 0, reportsNotRetrievedCount: 0, reportsAssessedOnAbstractCount: 0, reportsIncludedOnAbstractCount: 0, reportsAssessedCount: 0, reportsExcludedCount: 0, reportsAwaitingCount: 0, reportsSkippedCount: 0, studiesIncludedCount: 0, reportsWithoutStudyCount: 0, fullTextAppliedIncludedCount: 0, fullTextAppliedExcludedCount: 0, extractionUnconfirmedValueCount: 0, extractionUnreadReportCount: 0, robNoToolCount: 0, robToolNotAssessedCount: 0, titlePrefilteredCount: 0, titleSentOnUnconfirmedCount: 0 }, loadedScopes: [], reviewerRoster: {}, viewerRole: "owner", viewerSlot: void 0, loading: false, stepLoading: null };
}
function Io(e) {
  const t = L(e, "fullText");
  return t === "included" || t === "excluded";
}
function Eo(e) {
  const t = e?.fullText;
  if (!t) return;
  const r = t.preferredContentSource;
  if (r === "abstract" || r === "whole_content") return r;
  const n = t.contentSource;
  if (n === "abstract" || n === "whole_content") return n;
}
function xo(e) {
  const t = L(e, "titleAbstract");
  return t === "included" || t === "excluded";
}
function Co(e) {
  return String(e?.titleAbstract?.method ?? "").trim().toLowerCase() === "manual" && xo(e);
}
function Oo(e) {
  return String(e?.fullText?.method ?? "").trim().toLowerCase() === "manual" && Io(e);
}
function Or(e = []) {
  return e.includes("title_abstract");
}
function To(e) {
  if (!e || L({ titleAbstract: e }, "titleAbstract") !== "manual_review_required") return false;
  const t = String(e.method ?? "").toLowerCase();
  if (t === "abstract_missing") return true;
  const r = e.criteriaResults ?? [];
  return t === "llm" && r.length > 0 && r.every((n) => Fr.has(String(n.eligibility)));
}
function Tr(e, t = Z, r = true) {
  const n = e?.titleAbstract;
  if (!n || L(e, "titleAbstract") !== "manual_review_required") return false;
  const s = Object.values(n.reviewers ?? {}), o = String(n.method ?? "").toLowerCase() === "conflict", i = [n, ...s].some(To);
  if (!(o && r) && !i) return false;
  const c = fe(t);
  for (let a = 1; a <= c.count; a++) {
    if (a === c.aiReviewer) continue;
    const d = n.reviewers?.[String(a)];
    if (d && (L({ titleAbstract: d }, "titleAbstract") === "manual_review_required" || Ce(d))) return false;
  }
  return true;
}
function jr(e, t, r, n, s) {
  const o = Or(r);
  return o && Tr(t[e.id], n, s) ? true : tt(t[e.id], "titleAbstract", o, n);
}
function L(e, t) {
  if (e == null) return "pending";
  if (typeof e != "object" || Array.isArray(e)) return "unresolved";
  const r = e[t];
  if (r == null) return "pending";
  if (typeof r != "object" || Array.isArray(r)) return "unresolved";
  const n = r;
  if (String(n.method || "").trim().toLowerCase() === "conflict") return "manual_review_required";
  const s = t === "fullText" ? n.status : void 0, o = s == null || s === "" ? n.decision : s;
  if (o == null || o === "") return "pending";
  if (typeof o != "string") return "unresolved";
  const i = o.trim().toLowerCase();
  return t === "fullText" && i === "confirmed" ? "included" : i;
}
function Ce(e) {
  return Array.isArray(e.criteriaResults) ? e.criteriaResults.some((t) => {
    if (t == null || typeof t != "object" || Array.isArray(t)) return false;
    const r = "method" in t ? t.method : e.method;
    return typeof t.eligibility == "string" && t.eligibility.trim().toLowerCase() === "pending" && typeof r == "string" && r.trim().toLowerCase() === "manual";
  }) : false;
}
const jo = "error";
function xt(e) {
  return String(e?.method || "").trim().toLowerCase() === jo;
}
function ko(e, t) {
  if (xt(e)) return true;
  const r = e.reviewers;
  if (e.adjudicated || String(e.method || "").trim() || !r || typeof r != "object" || Array.isArray(r)) return false;
  const n = fe(t);
  if (n.count < 2 || n.aiReviewer === null) return false;
  for (let s = 1; s <= n.count; s++) {
    const o = String(r[String(s)]?.decision ?? "").trim().toLowerCase();
    if (s === n.aiReviewer ? o !== "manual_review_required" : o === "manual_review_required" || o === "excluded") return false;
  }
  return xt(r[String(n.aiReviewer)]);
}
function kr(e, t, r = Z) {
  const n = e?.[t];
  return L(e, t) === "manual_review_required" && !!n && ko(n, r);
}
function Lr(e, t, r) {
  return kr(e, t, r) ? "pending" : L(e, t);
}
function Dr(e, t, r = Z) {
  if (Lr(e, t, r) !== "pending") return false;
  const n = e?.[t];
  if (!n || typeof n != "object") return false;
  if (L(e, t) === "pending" && Ce(n)) return true;
  const s = fe(r);
  for (let o = 1; o <= s.count; o++) {
    if (o === s.aiReviewer) continue;
    const i = n.reviewers?.[String(o)];
    if (i && L({ [t]: i }, t) === "pending" && Ce(i)) return true;
  }
  return false;
}
function tt(e, t, r, n) {
  return L(e, t) === "included" || r && Lr(e, t, n) === "pending" && !Dr(e, t, n);
}
const Lo = /* @__PURE__ */ new Set(["llm", "not_retrieved"]), Fr = /* @__PURE__ */ new Set(["eligible", "not_eligible", "pending"]);
function Pr(e) {
  const t = String(e?.method ?? "").toLowerCase();
  if (!Lo.has(t)) return null;
  const r = L({ fullText: e }, "fullText");
  if (r !== "included" && r !== "excluded" && r !== "manual_review_required") return null;
  const n = e?.criteriaResults ?? [];
  if (!n.length || n.some((i) => !Fr.has(String(i.eligibility)))) return null;
  const s = String(e?.contentSource ?? "").toLowerCase() === "abstract", o = n.some((i) => i.eligibility === "not_eligible") ? "excluded" : s && n.some((i) => i.eligibility !== "eligible") ? "not_retrieved" : n.some((i) => i.eligibility === "eligible") ? "included" : "excluded";
  if (o === "not_retrieved") {
    if (r === "excluded" && t === "not_retrieved") return null;
    const i = n.some((c) => c.eligibility === "eligible") ? "included" : "excluded";
    return t === "llm" && r === i ? null : o;
  }
  return o === r && t === "llm" ? null : o;
}
function Nr(e, t) {
  const r = e?.reviewers?.[t];
  return r && { contentSource: e?.contentSource, ...r };
}
function Mr(e) {
  const t = e?.fullText;
  return !t || String(t.method ?? "").toLowerCase() === "manual" ? false : [t, ...Object.keys(t.reviewers ?? {}).map((r) => Nr(t, r))].some((r) => Pr(r) !== null);
}
function Do(e, t) {
  const r = fe(t);
  for (let n = 1; n <= r.count; n++) {
    if (n === r.aiReviewer) continue;
    const s = e?.fullText?.reviewers?.[String(n)];
    if (s && (L({ fullText: s }, "fullText") !== "pending" || Ce(s))) return true;
  }
  return false;
}
function Fo(e, t, r = [], n = true, s = Z) {
  const o = typeof n == "boolean" ? n ? "on" : "off" : n;
  if (o === "off") return $r(e, t, r, s, false);
  const i = o === "off_keeps_decisions" || r.includes("full_text");
  return [...new Set(e.filter((c) => jr(c, t, r, s, !i)).filter((c) => Mr(t[c.id]) ? i && (!Do(t[c.id], s) || tt(t[c.id], "fullText", true, s)) : tt(t[c.id], "fullText", i, s)).map((c) => c.id.trim()).filter(Boolean))];
}
function $r(e, t, r = [], n = Z, s = !r.includes("full_text")) {
  return [...new Set(e.filter((o) => jr(o, t, r, n, s)).map((o) => o.id.trim()).filter(Boolean))];
}
function Oe(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = t.runId;
  if (typeof r == "string") return r;
  const n = t.run;
  return n && typeof n == "object" && typeof n.id == "string" ? n.id : null;
}
function Q(e) {
  return e === "eligibility" || e === "search_strings" || e === "fetch_papers" || e === "deduplication" || e === "title_abstract" || e === "full_text" || e === "data_extraction" || e === "risk_of_bias" || e === "evidence_grading" || e === "meta_analysis" || e === "slr_writing";
}
function Po(e) {
  return e === "pending" || e === "active" || e === "completed" || e === "failed" || e === "cancelled";
}
function at(e, t) {
  if (e === void 0) return t ? { ...t } : null;
  if (!e || typeof e != "object") throw new Error("Invalid SLR stepStatuses");
  const r = e, n = fr.map(({ id: s }) => [s, r[s]]);
  if (n.some(([, s]) => !Po(s))) throw new Error("SLR stepStatuses was incomplete or invalid");
  return Object.fromEntries(n);
}
function No(e, t) {
  if (e === void 0) return t;
  if (!_(e) || !I(e.revision) || !_(e.querySources) || Object.values(e.querySources).some((r) => !Array.isArray(r) || r.length === 0 || r.some((n) => typeof n != "string"))) throw new Error("Invalid review query databases");
  if (e.serverManagedAutoRun !== void 0 && typeof e.serverManagedAutoRun != "boolean") throw new Error("Invalid Auto-run controller");
  if (e.querySourcesFingerprint !== void 0 && (typeof e.querySourcesFingerprint != "string" || !/^[a-f0-9]{64}$/.test(e.querySourcesFingerprint))) throw new Error("Invalid query database policy fingerprint");
  if (e.disabledSources !== void 0 && (!Array.isArray(e.disabledSources) || e.disabledSources.length > 64 || e.disabledSources.some((r) => typeof r != "string" || !/^[a-z][a-z0-9_-]{0,63}$/.test(r)))) throw new Error("Invalid removed databases");
  if (e.manualScreening !== void 0 && (!Array.isArray(e.manualScreening) || e.manualScreening.some((r) => r !== "title_abstract" && r !== "full_text"))) throw new Error("Invalid Manual mode stages");
  return { revision: e.revision, querySources: e.querySources, ...e.serverManagedAutoRun !== void 0 ? { serverManagedAutoRun: e.serverManagedAutoRun } : {}, disabledSources: e.disabledSources ?? [], ...typeof e.querySourcesFingerprint == "string" ? { querySourcesFingerprint: e.querySourcesFingerprint } : {}, manualScreening: e.manualScreening ?? [], acceptedGaps: gn(e), ..."stoppedFetchKept" in e ? { stoppedFetchSupported: true } : {} };
}
function Mo(e) {
  return /* @__PURE__ */ new Set([...Object.keys(e.fetchQueries), ...e.protectedSearchStringIds ?? []]);
}
function $o(e, t) {
  if (e === void 0) return t ?? [];
  if (!Array.isArray(e) || e.some((r) => typeof r != "string" || !r.trim())) throw new Error("Invalid protected search string IDs");
  return [...new Set(e)].sort();
}
function ct(e) {
  if (e === void 0) return false;
  if (typeof e != "boolean") throw new Error("Invalid SLR retained manuscript flag");
  return e;
}
function Uo(e, t) {
  if (e === void 0) return t ?? {};
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Invalid saved SLR outputs");
  const r = { ...t };
  for (const n of Ao) {
    const s = e[n];
    if (s !== void 0) {
      if (typeof s != "boolean") throw new Error("Invalid saved SLR outputs");
      r[n] = s;
    }
  }
  return r;
}
function Se(e, t) {
  if (!e || typeof e != "object") return null;
  const r = e, n = r.state ?? r.run ?? r;
  if (!n || typeof n != "object") return null;
  const s = n;
  ut(s.metaAnalysis), Qr(s.metaAnalyses), rt(s.gradeOutcomes, "gradeOutcomes", Bt), s.gradeContext !== void 0 && s.gradeContext !== null && Vt(s.gradeContext), Hr(s);
  const o = Oe(e) ?? Oe(n) ?? t.runId, i = typeof s.projectId == "string" || typeof s.projectId == "number" ? String(s.projectId) : t.projectId;
  if (typeof s.id == "string" && typeof s.currentStep == "string" && Q(s.currentStep)) {
    const c = Pi(s, r), a = at(s.stepStatuses, t.stepStatuses);
    if (s.title !== void 0 && s.title !== null && typeof s.title != "string") throw new Error("Invalid SLR review title");
    if (s.workflowRev !== void 0 && typeof s.workflowRev != "number") throw new Error("Invalid SLR workflowRev");
    if (s.cancelled !== void 0 && typeof s.cancelled != "boolean") throw new Error("Invalid SLR cancellation state");
    if (s.fullTextOffKeepsDecisions !== void 0 && typeof s.fullTextOffKeepsDecisions != "boolean") throw new Error("Invalid SLR full-text rule");
    if (s.rosterRev !== void 0 && !I(s.rosterRev)) throw new Error("Invalid SLR rosterRev");
    const d = pe(s.datasetRevs, t.datasetRevs), u = Kr(s.runStats, s.screeningFlowStats, t.runStats), l = { ...s }, g = Uo(s.savedOutputs, o === t.runId ? t.savedOutputs : void 0), w = s.savedOutputs, f = o === t.runId;
    "slrDraft" in s && s.slrDraft == null && f && t.slrDraft?.fullText?.trim() ? (l.slrDraft = t.slrDraft, l.slrDraftRetained = true) : "slrDraft" in s ? l.slrDraftRetained = ct(s.slrDraftRetained) : w?.slr_writing === false ? (l.slrDraft = void 0, l.slrDraftRetained = false) : delete l.slrDraftRetained, w?.meta_analysis === false && !("metaAnalysis" in s) && (l.metaAnalysis = null, l.metaAnalyses = []), delete l.screeningFlowStats, !("metaAnalyses" in s) && "metaAnalysis" in s && (l.metaAnalyses = []);
    const y = { ...t, ...l, lifecycleWorkflowRev: void 0, runId: o, projectId: i, title: s.title === void 0 ? t.title : s.title, id: s.id, currentStep: s.currentStep, stepStatuses: a ?? t.stepStatuses, savedOutputs: g, stepProgress: Gr(s.stepProgress, t.stepProgress), fetchOutcomes: Yo(s.fetchOutcomes, t.fetchOutcomes), searchAgainForYears: Jo(s.searchAgainForYears, t.searchAgainForYears), protectedSearchStringIds: $o(s.protectedSearchStringIds, t.protectedSearchStringIds), planningState: No(s.planningState, t.planningState), resultTotalEstimates: Qo(s.resultTotalEstimates, t.resultTotalEstimates), resultTotalStatuses: ei(s.resultTotalStatuses, t.resultTotalStatuses), apiFetch: Xo(s.apiFetch, t.apiFetch), apiSearchCounting: typeof s.apiSearchCounting == "boolean" ? s.apiSearchCounting : t.apiSearchCounting };
    return { ...y, criteria: Array.isArray(y.criteria) ? Ze(y.criteria) : t.criteria, suggestedCriteria: Array.isArray(y.suggestedCriteria) ? Ze(y.suggestedCriteria) : t.suggestedCriteria, registrySourceConflict: hn(s.registrySourceConflict), reviewerConfig: fe(s.reviewerConfig), autosaveRev: typeof s.autosaveRev == "number" ? s.autosaveRev : t.autosaveRev, workflowRev: typeof s.workflowRev == "number" ? s.workflowRev : t.workflowRev, apiProcessingEnabled: s.apiProcessingEnabled === true, reviewUpdateActive: s.reviewUpdateActive === true, reviewUpdateAwaitsRecords: s.reviewUpdateActive === true && s.reviewUpdateAwaitsRecords === true, rosterRev: typeof s.rosterRev == "number" ? s.rosterRev : t.rosterRev, datasetRevs: d, runStats: u, loadedScopes: gi(s.loadedScopes, t.loadedScopes), reviewerRoster: fo(s.reviewerRoster) ?? t.reviewerRoster, viewerRole: Fi(s, r) ?? t.viewerRole, viewerSlot: c === void 0 ? t.viewerSlot : c, loading: false, stepLoading: null };
  }
  return null;
}
function I(e) {
  return Number.isSafeInteger(e) && Number(e) >= 0;
}
const qo = ["inputRecords", "acceptedRecords", "sameSourceExisting", "addedProvenance", "selectedAdded", "crossSourceDuplicates", "filtered", "rosterRev"];
function Go(e) {
  const t = e;
  if (!t || !Number.isSafeInteger(t.inputIndex) || Number(t.inputIndex) < 1) throw new Error("Invalid rejected reference index");
  if (t.reason !== "missing_title" && t.reason !== "unstorable") throw new Error("Invalid rejected reference reason");
  return { inputIndex: Number(t.inputIndex), reason: t.reason };
}
function Ur(e) {
  if (!e || typeof e != "object") throw new Error("Invalid import response");
  const t = e, r = t.importResult;
  if (!r || qo.some((o) => !I(r[o]))) throw new Error("Invalid import accounting counts");
  const n = Array.isArray(r.rejected) ? r.rejected.map(Go) : null;
  if (!n) throw new Error("Invalid rejected references");
  const s = { ...r, rejected: n, excludedRecords: Nt(r.excludedRecords, Number(r.inputRecords), Number(r.acceptedRecords)), enrichedEntries: I(r.enrichedEntries) ? r.enrichedEntries : 0, unmatchedConflicts: I(r.unmatchedConflicts) ? r.unmatchedConflicts : 0, fileDuplicates: I(r.fileDuplicates) ? r.fileDuplicates : 0, filteredWithoutAbstract: I(r.filteredWithoutAbstract) ? r.filteredWithoutAbstract : 0, unstorableRecords: I(r.unstorableRecords) ? r.unstorableRecords : 0 };
  return Wo(s, t.state), s;
}
const Bo = /* @__PURE__ */ new Set(["doi", "exact_title", "database_fuzzy"]), Vo = new Set(Object.keys(ot));
function qr(e) {
  if (!e || typeof e != "object") throw new Error("Invalid manual paper response");
  const t = e, r = t.manualPaperResult;
  if (!Ko(r)) throw new Error("Invalid manual paper result");
  if (t.state?.rosterRev !== r.rosterRev) throw new Error("Manual paper roster revision mismatch");
  const n = r.pdfError, s = qe(r.addedDetails), o = qe(r.identityConflict);
  if (o.length && r.disposition === "existing" && (s.length || r.pdfAttached)) throw new Error("Manual paper conflict reported with additions");
  return { ...r, addedDetails: s, keptDetails: qe(r.keptDetails), identityConflict: o, pdfReplaced: r.pdfReplaced === true, pdfError: typeof n?.error == "string" && n.error.trim() ? n : null, doiCheck: zo(r.doiCheck) };
}
function zo(e) {
  const t = e ?? {};
  return t.status === "matched" ? { status: "matched", ...t.metadata_status === "aligned" || t.metadata_status === "confirmed" ? { metadataStatus: t.metadata_status } : {} } : t.status === "unchecked" && (t.reason === "not_found" || t.reason === "unavailable") ? { status: "unchecked", reason: t.reason } : null;
}
function qe(e) {
  return Array.isArray(e) ? e.filter((t) => typeof t == "string") : [];
}
function Ko(e) {
  const t = e?.filterReasons, r = e?.matchedBy, n = Array.isArray(t) ? t.length : -1, s = Array.isArray(t) && t.every((o) => Vo.has(o)) && new Set(t).size === t.length;
  return !!(e && (e.disposition === "added" || e.disposition === "existing") && typeof e.canonicalPaperId == "string" && e.canonicalPaperId && (r === null || Bo.has(r)) && typeof e.provenanceAdded == "boolean" && typeof e.selected == "boolean" && s && typeof e.pdfAttached == "boolean" && I(e.rosterRev) && e.disposition === "existing" == (r !== null) && (e.selected ? n === 0 : n > 0));
}
function Wo(e, t) {
  if (e.inputRecords !== e.acceptedRecords + e.rejected.length) throw new Error("Invalid import record total");
  if (e.acceptedRecords !== e.sameSourceExisting + e.addedProvenance) throw new Error("Invalid accepted import total");
  if (Ho(e), t?.rosterRev !== e.rosterRev) throw new Error("Import roster revision mismatch");
}
function Ho(e) {
  if ([e.crossSourceDuplicates, e.filtered, e.fileDuplicates].some((s) => s > e.addedProvenance) || e.filteredWithoutAbstract > e.filtered || e.selectedAdded > e.addedProvenance + e.enrichedEntries || e.unstorableRecords !== e.rejected.filter((s) => s.reason === "unstorable").length) throw new Error("Invalid import subset count");
  const r = e.rejected.map((s) => s.inputIndex), n = new Set(r);
  if (r.some((s) => s > e.inputRecords) || n.size !== r.length || e.excludedRecords?.some((s) => s.inputIndices.some((o) => n.has(o)))) throw new Error("Invalid rejected reference indexes");
}
function Yo(e, t) {
  if (e === void 0) return t;
  if (!Array.isArray(e)) throw new Error("Invalid SLR fetchOutcomes");
  return e.map((r, n) => {
    if (!r || typeof r != "object") throw new Error(`Invalid SLR fetchOutcomes[${n}]`);
    const s = r;
    if (typeof s.source != "string" || typeof s.searchStringId != "string" || !ti(s.status) || typeof s.resultCount != "number" || s.total !== null && typeof s.total != "number" || typeof s.nextCursorAvailable != "boolean" || typeof s.reason != "string" || typeof s.retryable != "boolean" || s.nativeOpenAlexSupplement !== void 0 && s.nativeOpenAlexSupplement !== true || s.recentRecordsSince !== void 0 && (typeof s.recentRecordsSince != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s.recentRecordsSince)) || s.serviceFailures !== void 0 && (!Array.isArray(s.serviceFailures) || s.serviceFailures.some((o) => !o || typeof o != "object" || Array.isArray(o) || typeof o.code != "string" || o.code.length === 0 || typeof o.retryable != "boolean")) || !Array.isArray(s.warnings) || s.warnings.some((o) => typeof o != "string")) throw new Error(`Invalid SLR fetchOutcomes[${n}]`);
    return s;
  });
}
function Jo(e, t) {
  if (e === void 0) return t;
  if (!Array.isArray(e) || e.some((r) => !r || typeof r != "object" || typeof r.searchStringId != "string" || typeof r.source != "string")) throw new Error("Invalid SLR searchAgainForYears");
  return e.map((r) => ({ searchStringId: r.searchStringId, source: r.source }));
}
function Qo(e, t) {
  if (e === void 0) return t;
  const r = () => new Error("Invalid SLR resultTotalEstimates");
  if (!e || typeof e != "object" || Array.isArray(e)) throw r();
  return Object.fromEntries(Object.entries(e).map(([n, s]) => {
    if (!s || typeof s != "object" || Array.isArray(s)) throw r();
    return [n, Object.fromEntries(Object.entries(s).map(([o, i]) => {
      const c = i, a = [c?.low, c?.value, c?.high];
      if (!a.every((d) => typeof d == "number" && d >= 0) || !(a[0] <= a[1] && a[1] <= a[2]) || typeof c.confidence != "number") throw r();
      return [o, c];
    }))];
  }));
}
function Ct(e) {
  const t = e;
  return typeof t == "object" && !Array.isArray(t) && ["searchStringId", "source", "code", "message"].every((r) => typeof t[r] == "string");
}
function Xo(e, t) {
  if (e === void 0) return t;
  if (e === null) return null;
  const r = e, n = (o) => typeof o == "number" && Number.isInteger(o) && o >= 0;
  if (typeof r != "object" || Array.isArray(r) || typeof r.executionId != "string" || typeof r.status != "string" || !n(r.records) || !(r.expectedTotal === null || n(r.expectedTotal)) || !(r.maxRecords === null || n(r.maxRecords)) || !(r.blockReason === null || typeof r.blockReason == "string") || !(r.error == null || Ct(r.error)) || !(r.failures === void 0 || Array.isArray(r.failures) && r.failures.every(Ct)) || !(r.recordsInReview === void 0 || typeof r.recordsInReview == "boolean")) throw new Error("Invalid SLR apiFetch");
  const s = r.error ?? null;
  return { ...r, error: s, failures: r.failures ?? (s ? [s] : []), recordsInReview: typeof r.recordsInReview == "boolean" ? r.recordsInReview : Zo(r) };
}
function Zo(e) {
  return e.blockReason === "review_record_limit" ? true : e.status === "failed" || e.status === "cancelled" || e.blockReason === "record_limit_reached" ? false : null;
}
function ei(e, t) {
  if (e === void 0) return t;
  const r = () => new Error("Invalid SLR resultTotalStatuses");
  if (!e || typeof e != "object" || Array.isArray(e)) throw r();
  return Object.fromEntries(Object.entries(e).map(([n, s]) => {
    if (!s || typeof s != "object" || Array.isArray(s)) throw r();
    return [n, Object.fromEntries(Object.entries(s).map(([o, i]) => {
      if (i !== "counting" && i !== "unavailable") throw r();
      return [o, i];
    }))];
  }));
}
function ti(e) {
  return e === "success" || e === "zero" || e === "throttled" || e === "failed" || e === "partial" || e === "skipped";
}
function Gr(e, t = {}) {
  if (e === void 0) return t;
  if (!e || typeof e != "object") throw new Error("Invalid SLR stepProgress");
  return Object.fromEntries(Object.entries(e).map(([r, n]) => [r, ri(r, n)]));
}
function ri(e, t) {
  if (!Q(e) || !t || typeof t != "object") throw new Error("Invalid SLR step progress entry");
  const r = t;
  if (typeof r.completed != "number" || typeof r.total != "number") throw new Error("Invalid SLR step progress counters");
  return ii(r), r;
}
const si = ["executionId", "phase", "operation", "operationStatus", "errorCode", "errorBoundary", "sanitizedError", "notice", "correlationId", "sourcePaperId", "skipReason", "queuedAction", "actionId"], ni = ["startedAt", "updatedAt", "finishedAt"], oi = ["attempt", "inputRev", "claimWorkflowRev", "phaseCompleted", "recordsRetrieved", "recordsFound", "recordLimit", "phaseTotal", "phaseProgress", "addedReportCount", "pendingPaperCount", "finishingPaperCount"];
function ii(e) {
  if (Ge(e, si, "string", false, "text field"), Ge(e, ni, "string", true, "timestamp"), Ge(e, oi, "number", false, "number field"), ["retryable", "retrySupported", "serverRecovers", "apiExecution", "apiExternalActive"].some((u) => e[u] !== void 0 && typeof e[u] != "boolean")) throw new Error("Invalid SLR progress retry flag");
  const r = e.aiRecheckPaperIds;
  if (r != null && !(Array.isArray(r) && r.every((u) => typeof u == "string"))) throw new Error("Invalid SLR progress AI recheck scope");
  const n = e.prefilter;
  if (n !== void 0 && (!n || typeof n != "object" || !["removed", "kept", "errors"].every((u) => typeof n[u] == "number"))) throw new Error("Invalid SLR progress pre-screen counts");
  const s = e.reconfirmPaperIds;
  if (s !== void 0 && !(Array.isArray(s) && s.every((u) => typeof u == "string"))) throw new Error("Invalid SLR progress decisions to keep");
  const o = e.waitingOn;
  if (o !== void 0 && !(Array.isArray(o) && o.every((u) => typeof u == "object" && u !== null && typeof u.activity == "string" && typeof u.papers == "number" && (u.sites === void 0 || Array.isArray(u.sites) && u.sites.every((l) => typeof l == "string"))))) throw new Error("Invalid SLR progress preparation wait");
  const i = e.reportsInProgress;
  if (i !== void 0 && !(Array.isArray(i) && i.every((u) => typeof u == "object" && u !== null && typeof u.paperId == "string" && typeof u.title == "string" && typeof u.activity == "string" && ["results", "done", "total"].every((l) => u[l] === void 0 || typeof u[l] == "number")))) throw new Error("Invalid SLR progress reports in progress");
  const c = e.actionResult;
  if (c !== void 0 && !(typeof c == "object" && c !== null && typeof c.actionId == "string" && typeof c.action == "string" && ["succeeded", "failed", "cancelled"].includes(c.result) && (c.studyIdentityRevision === void 0 || typeof c.studyIdentityRevision == "number") && ["errorCode", "message"].every((u) => c[u] === void 0 || typeof c[u] == "string"))) throw new Error("Invalid SLR progress action result");
  const a = e.creditWait;
  if (a !== void 0 && !(typeof a == "object" && a !== null && typeof a.reason == "string" && typeof a.papers == "number" && (a.renewsAt === void 0 || typeof a.renewsAt == "string") && a.requiredCredits === void 0 == (a.availableCredits === void 0) && ["requiredCredits", "availableCredits"].every((u) => a[u] === void 0 || typeof a[u] == "number"))) throw new Error("Invalid SLR progress credit wait");
  const d = e.queueWait;
  if (d !== void 0 && !(typeof d == "object" && d !== null && typeof d.reason == "string" && typeof d.papers == "number" && ["otherReviews", "otherJobs", "ahead", "aheadYours", "aheadReviews"].every((u) => d[u] === void 0 || typeof d[u] == "number") && (d.reviews === void 0 || Array.isArray(d.reviews) && d.reviews.every((u) => typeof u == "object" && u !== null && typeof u.id == "string" && typeof u.name == "string")))) throw new Error("Invalid SLR progress queue wait");
  ai(e);
}
function Ge(e, t, r, n, s) {
  if (t.some((i) => {
    const c = e[i];
    return c !== void 0 && !(n && c === null) && typeof c !== r;
  })) throw new Error(`Invalid SLR progress ${s}`);
}
function ai(e) {
  if (e.status !== void 0 && !ci(e.status)) throw new Error("Invalid SLR progress status");
  if (e.operationStatus !== void 0 && !di(e.operationStatus)) throw new Error("Invalid SLR progress operation status");
}
function ci(e) {
  return ["running", "completed", "failed", "cancelled", "skipped"].includes(String(e));
}
function di(e) {
  return ["running", "completed", "failed", "cancelled", "input_changed", "skipped"].includes(String(e));
}
const ui = /* @__PURE__ */ new Set(["selection", "screening", "extraction", "rob", "evidence", "meta", "writing"]), Br = ["screening", "extraction", "rob"], li = { selection: [], screening: ["screening"], extraction: ["screening", "extraction"], rob: ["screening", "rob"], evidence: ["screening", "extraction", "rob"], meta: ["screening", "extraction", "rob"], writing: ["screening", "extraction", "rob"] };
function Vr(e) {
  return li[e];
}
const zr = ["recordsAwaitingScreeningCount", "recordsAwaitingDecisionCount", "reportsSoughtCount", "reportsNotRetrievedCount", "reportsAssessedOnAbstractCount", "reportsIncludedOnAbstractCount", "reportsAssessedCount", "reportsExcludedCount", "reportsAwaitingCount", "reportsSkippedCount", "studiesIncludedCount", "reportsWithoutStudyCount", "fullTextAppliedIncludedCount", "fullTextAppliedExcludedCount", "extractionUnconfirmedValueCount", "extractionUnreadReportCount", "robNoToolCount", "robToolNotAssessedCount", "titlePrefilteredCount", "titleSentOnUnconfirmedCount"], Ot = ["fullTextNotRetrievedCount", ...zr], Tt = ["selectedCount", "titleResolvedCount", "titleScreenedCount", "titleExcludedCount", "titleManualCount", "fullTextResolvedCount", "fullTextScreenedCount", "fullTextExcludedCount", "fullTextManualCount", "includedCount", "extractionCount", "robCount", "gradeOutcomeCount"];
function pe(e, t) {
  if (e === void 0) return { ...t };
  if (!e || typeof e != "object") throw new Error("Invalid SLR datasetRevs");
  const r = e;
  if (![r.screening, r.extraction, r.rob].every(I)) throw new Error("Invalid SLR datasetRevs");
  return r;
}
function pi(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && Object.values(e).every((t) => typeof t == "string");
}
function jt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e) && Object.values(e).every((t) => !!t && typeof t == "object" && !Array.isArray(t));
}
function fi(e) {
  const t = e ?? {}, r = [t.clearedAssessments, t.reratedAssessments, t.clearedOverrides];
  if (typeof t.changed != "boolean" || !r.every(I) || !Array.isArray(t.outOfDate) || !t.outOfDate.every(Q) || t.clearedOutputs !== void 0 && (!Array.isArray(t.clearedOutputs) || !t.clearedOutputs.every(Q))) throw new Error("Invalid risk of bias change summary");
  return { ...t, clearedOutputs: t.clearedOutputs ?? [] };
}
function yi(e) {
  const t = e ?? {};
  if (!Q(t.step) || !I(t.count) || !Array.isArray(t.outOfDate) || !t.outOfDate.every(Q) || !Array.isArray(t.clearedOutputs) || !t.clearedOutputs.every(Q)) throw new Error("Invalid summary of retained results");
  return t;
}
function mi(e) {
  const t = e.robFramework;
  if (!t || typeof t.id != "string" || !Array.isArray(t.domains) || !Array.isArray(t.ratings) || !pi(e.robFrameworkAssignments) || !jt(e.robAssessments) || !Array.isArray(e.robFailures) || !jt(e.stepPaperStatuses) || !I(e.rosterRev)) throw new Error("Invalid risk of bias tool response");
  const r = xe(String(e.runId ?? ""));
  return { lifecycle: e.lifecycle, robFramework: t, robFrameworkAssignments: e.robFrameworkAssignments, robAssessments: e.robAssessments, robFailures: e.robFailures, stepPaperStatuses: e.stepPaperStatuses, datasetRevs: pe(e.datasetRevs, r.datasetRevs), rosterRev: e.rosterRev, runStats: Kr(e.runStats, e.screeningFlowStats, r.runStats) };
}
function Kr(e, t, r) {
  if (e === void 0) return { ...r };
  if (!e || typeof e != "object") throw new Error("Invalid SLR runStats");
  const n = e, s = Ot.filter((c) => n[c] !== void 0);
  if (Object.keys(n).length !== Tt.length + s.length || [...Tt, ...s].some((c) => !I(n[c]))) throw new Error("Invalid SLR runStats");
  const o = t ?? {}, i = zr.filter((c) => o[c] !== void 0);
  if (typeof o != "object" || i.some((c) => !I(o[c]))) throw new Error("Invalid SLR screeningFlowStats");
  return { ...Object.fromEntries(Ot.map((c) => [c, 0])), ...n, ...Object.fromEntries(i.map((c) => [c, o[c]])) };
}
function gi(e, t) {
  if (e === void 0) return [...t];
  if (!Array.isArray(e) || e.some((r) => !ui.has(r))) throw new Error("Invalid SLR loadedScopes");
  return e;
}
function _(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function B(e) {
  return e === void 0 || typeof e == "string";
}
function se(e) {
  return e === void 0 || Array.isArray(e) && e.every((t) => typeof t == "string");
}
function hi(e) {
  if (!_(e)) return false;
  const t = ["eligible", "not_eligible", "pending"].includes(String(e.eligibility));
  return typeof e.criterionId == "string" && t && B(e.reason) && se(e.supportingChunks);
}
function kt(e) {
  return Array.isArray(e) && e.every(hi);
}
function wi(e, t) {
  if (!_(e) || e.paperId !== t) return false;
  const r = e.titleAbstract, n = e.fullText;
  return !_(r) || !_(n) ? false : ["included", "excluded", "pending", "manual_review_required"].includes(String(r.decision)) && ["confirmed", "pending", "excluded", "manual_review_required"].includes(String(n.status)) && kt(r.criteriaResults) && kt(n.criteriaResults);
}
function bi(e) {
  return e === void 0 ? true : _(e) ? typeof e.by == "string" && typeof e.at == "string" && (e.userId === void 0 || Number.isInteger(e.userId)) && (e.page === void 0 || Number.isInteger(e.page)) && B(e.note) && B(e.fromSheet) && (e.aiCell === void 0 || Wr(e.aiCell) && e.aiCell.reviewerEdit === void 0) : false;
}
function Wr(e) {
  if (!_(e) || typeof e.value != "string") return false;
  const t = e.confidence === void 0 || ["high", "medium", "low"].includes(String(e.confidence)), r = e.status === void 0 || Ir.includes(String(e.status));
  return t && r && B(e.quote) && B(e.verification) && B(e.unverifiedReason) && B(e.checkReason) && se(e.unverifiedNumbers) && se(e.sourceChunks) && bi(e.reviewerEdit);
}
function _i(e, t) {
  return !_(e) || e.paperId !== t || !_(e.cells) ? false : Object.values(e.cells).every(Wr) && se(e.extractedColumnIds);
}
function Si(e, t) {
  return !_(e) || e.paperId !== t || !_(e.domains) ? false : Object.values(e.domains).every((r) => _(r) && typeof r.rating == "string" && typeof r.justification == "string" && se(r.supportingChunks));
}
function Ri(e) {
  return _(e) ? typeof e.id == "string" && typeof e.title == "string" && Array.isArray(e.authors) && e.authors.every((r) => typeof r == "string") && typeof e.pdfAvailable == "boolean" && typeof e.source == "string" && typeof e.sourceId == "string" && se(e.searchStringIds) && se(e.manualProvenanceIds) : false;
}
function vi(e) {
  if (!_(e)) return false;
  const t = e.source === void 0 || e.source === "user" || e.source === "ai";
  return typeof e.id == "string" && typeof e.name == "string" && B(e.description) && t;
}
function ce(e, t, r, n) {
  if (e === void 0) return;
  if (!_(e)) throw new Error(`Invalid SLR data page ${r}`);
  if (Object.entries(e).some(([o, i]) => !t.has(o) || !n(i, o))) throw new Error(`Invalid SLR data page ${r}`);
}
function Ai(e, t) {
  if (e !== void 0) {
    if (!_(e)) throw new Error("Invalid SLR data page stepPaperStatuses");
    for (const [r, n] of Object.entries(e)) {
      if (!Q(r)) throw new Error("Invalid SLR data page stepPaperStatuses");
      ce(n, t, "stepPaperStatuses", (s) => _(s) && ["completed", "failed"].includes(String(s.status)) && B(s.reason) && B(s.contentSource));
    }
  }
}
function Hr(e) {
  if (Array.isArray(e.gradeOutcomes) && e.gradeOutcomes.some((t) => _(t) && "assessment" in t) && !_(e.gradeContext)) throw new Error("Bound GRADE outcomes require their current grading context");
}
function rt(e, t, r) {
  if (e !== void 0 && (!Array.isArray(e) || e.some((n) => !r(n)))) throw new Error(`Invalid SLR data page ${t}`);
}
function dt(e, t) {
  ce(e.screeningResults, t, "screeningResults", wi), ce(e.extractions, t, "extractions", _i), ce(e.robAssessments, t, "robAssessments", Si), ce(e.robFrameworkAssignments, t, "robFrameworkAssignments", (r) => typeof r == "string"), ce(e.robStudyDesigns, t, "robStudyDesigns", (r) => _(r) && typeof r.design == "string"), Ai(e.stepPaperStatuses, t), rt(e.extractionColumns, "extractionColumns", vi), rt(e.gradeOutcomes, "gradeOutcomes", Bt), e.gradeContext !== void 0 && e.gradeContext !== null && Vt(e.gradeContext), Hr(e);
}
function Yr(e, t) {
  if (e.runId !== t.runId || e.scope !== t.scope) throw new Error("SLR data page did not match its request");
  if (!Array.isArray(e.papers) || e.papers.some((s) => !Ri(s))) throw new Error("Invalid SLR data page papers");
  const r = e.papers.map((s) => s.id);
  if (new Set(r).size !== r.length || r.length > t.limit) throw new Error("Invalid SLR data page paper roster");
  if (!I(e.total) || e.rosterRev !== t.rosterRev || !(t.newerResults ? I(e.workflowRev) && e.workflowRev >= t.workflowRev : e.workflowRev === t.workflowRev)) throw new Error("Invalid SLR data generation");
  if (e.pageSet !== void 0 && (typeof e.pageSet != "string" || !e.pageSet || !t.newerResults || t.pageSet !== void 0 && e.pageSet !== t.pageSet)) throw new Error("Invalid SLR data page set");
  if (e.nextCursor !== null && (!I(e.nextCursor) || e.nextCursor <= t.cursor)) throw new Error("Invalid SLR data cursor");
  if (e.changesCursor !== void 0 && !I(e.changesCursor)) throw new Error("Invalid SLR data changes cursor");
  if (Ii(e, t, r.length), e.stepPapers !== void 0 && e.stepPapers !== t.stepPapers) throw new Error("SLR data page held another step's papers");
  const n = ji(e.datasetRevs);
  return ki(n, t), Li(e, t.scope, { first: t.cursor === 0, final: e.nextCursor === null }, new Set(r)), { ...e, datasetRevs: n };
}
function Ii(e, t, r) {
  if (e.segments === void 0) return;
  const n = e.segments;
  if (!t.askSegments || t.cursor !== 0 || !Array.isArray(n) || n.length === 0 || n.some((s, o) => !_(s) || !I(s.cursor) || !Number.isInteger(s.studies) || s.studies < 1 || (o === 0 ? s.cursor !== e.nextCursor : s.cursor <= n[o - 1].cursor)) || n.reduce((s, o) => s + o.studies, r) !== e.total) throw new Error("Invalid SLR data page segments");
}
const Ei = ["selection", "screening"], Lt = { screening: 0, extraction: 0, rob: 0 };
function xi(e, t, r) {
  const n = e.changes;
  if (n == null) return null;
  const s = e.state, o = () => new Error("Invalid SLR review changes");
  if (!_(n) || !Array.isArray(n.paperIds) || !n.paperIds.every((g) => typeof g == "string") || !Array.isArray(n.pages) || n.pages.length !== r.length || !_(n.baseRevisions) || !I(s.rosterRev)) throw o();
  const i = n.baseRevisions, c = pe(i.datasetRevs, Lt);
  if (i.workflowRev !== (t.workflowRev ?? 0) || i.rosterRev !== t.rosterRev || Br.some((g) => c[g] !== t.datasetRevs[g])) throw o();
  const a = n.paperIds, d = new Set(a), u = { rosterRev: s.rosterRev, workflowRev: s.workflowRev, datasetRevs: pe(s.datasetRevs, Lt) }, l = n.pages.map((g, w) => {
    if (!_(g)) throw o();
    const f = Yr(g, { runId: e.runId, scope: r[w], cursor: 0, limit: Math.max(1, a.length), ...u });
    if (f.nextCursor !== null || f.papers.some((y) => !d.has(y.id))) throw o();
    return f;
  });
  return { base: t, paperIds: a, pages: l };
}
const Ci = { screening: "screeningResults", extraction: "extractions", rob: "robAssessments" };
function Oi(e, t) {
  const r = e[Ci[t.dataset]];
  if (e.runId !== t.runId || e.dataset !== t.dataset || !I(e.cursor) || e.cursor < t.after || !_(r) || !_(e.stepPaperStatuses)) throw new Error("Invalid SLR result changes");
  return dt(e, new Set(Object.keys(r))), e;
}
const Ti = ["screeningResults", "extractions", "robAssessments", "robFrameworkAssignments", "robStudyDesigns", "stepPaperStatuses", "paperChunks"];
function Jr(e) {
  const { changes: t, baseRevisions: r } = e;
  if (t === void 0 && r === void 0 && typeof e.runId == "string" && _(e.state) && Array.isArray(e.state.papers) && _(e.state.screeningResults)) return { runId: e.runId, state: e.state };
  if (typeof e.runId != "string" || !_(e.state) || !_(t) || !_(r) || !Array.isArray(t.paperIds) || !t.paperIds.every((s) => typeof s == "string") || !Ti.every((s) => _(t[s])) || !I(r.workflowRev) || !I(r.rosterRev) || !_(r.datasetRevs)) throw new Error("The decision was saved but its answer was incomplete. Reload the review.");
  const n = new Set(t.paperIds);
  if (dt(t, n), Object.entries(t.paperChunks).some(([s, o]) => !n.has(s) || !Array.isArray(o))) throw new Error("Invalid SLR decision passages");
  return { runId: e.runId, state: e.state, changes: t, baseRevisions: { workflowRev: r.workflowRev, rosterRev: r.rosterRev, datasetRevs: pe(r.datasetRevs, { screening: 0, extraction: 0, rob: 0 }) } };
}
function ji(e) {
  if (!_(e) || !Object.keys(e).every((t) => Br.includes(t)) || Object.values(e).some((t) => !I(t))) throw new Error("Invalid SLR data page revisions");
  return e;
}
function ki(e, t) {
  const r = Vr(t.scope), n = (s) => t.newerResults ? (e[s] ?? -1) >= t.datasetRevs[s] : e[s] === t.datasetRevs[s];
  if (Object.keys(e).length !== r.length || !r.every(n)) throw new Error("SLR data page generation changed");
}
function ut(e) {
  if (_(e) && "output_review_reason" in e && (typeof e.output_review_reason != "string" || !e.output_review_reason.trim())) throw new Error("Invalid SLR meta-analysis review reason");
  if (_(e) && "saved_by_newer_version" in e && (e.saved_by_newer_version !== true || typeof e.output_review_reason != "string")) throw new Error("Invalid SLR meta-analysis newer-version flag");
}
function Qr(e) {
  if (e !== void 0) {
    if (!Array.isArray(e) || e.some((t) => !_(t) || !(t.key === null || typeof t.key == "string") || typeof t.current != "boolean" || ["outcome", "timepoint", "comparison"].some((r) => typeof t[r] != "string") || !(t.reviewReason === null || typeof t.reviewReason == "string") || !(t.notice === void 0 || t.notice === null || typeof t.notice == "string") || t.analysis !== void 0 && !_(t.analysis))) throw new Error("Invalid SLR saved meta-analyses");
    for (const t of e) ut(t.analysis);
  }
}
function Li(e, t, r, n) {
  const { first: s, final: o } = r;
  if (dt(e, n), ut(e.metaAnalysis), Qr(e.metaAnalyses), Di[t].some((c) => !(c in e))) throw new Error("SLR data page omitted required fields");
  if (o && mr.includes(t) && !Array.isArray(e.gradeOutcomes)) throw new Error("SLR data page omitted GRADE outcomes");
  if ("metaAnalysis" in e && e.metaAnalysis !== null && !_(e.metaAnalysis)) throw new Error("Invalid SLR meta-analysis page");
  if (o && ["evidence", "meta", "writing"].includes(t) && !("metaAnalysis" in e)) throw new Error("SLR data page omitted meta-analysis output");
  if (s && t === "writing" && !("slrDraft" in e)) throw new Error("SLR data page omitted its draft");
  "slrDraft" in e && ct(e.slrDraftRetained);
}
const Di = { selection: [], screening: ["screeningResults", "stepPaperStatuses"], extraction: ["screeningResults", "extractionColumns", "extractions", "stepPaperStatuses"], rob: ["screeningResults", "robAssessments", "robFrameworkAssignments", "stepPaperStatuses"], evidence: ["screeningResults", "extractionColumns", "extractions", "robAssessments", "robFrameworkAssignments", "stepPaperStatuses"], meta: ["screeningResults", "extractionColumns", "extractions", "robAssessments", "robFrameworkAssignments", "stepPaperStatuses"], writing: ["screeningResults", "extractionColumns", "extractions", "robAssessments", "robFrameworkAssignments", "stepPaperStatuses"] };
function Fi(...e) {
  for (const t of e) {
    const r = t.viewerRole;
    if (r === "owner" || r === "reviewer") return r;
  }
  return null;
}
function Pi(...e) {
  for (const t of e) if (typeof t.viewerSlot == "number" || t.viewerSlot === null) return t.viewerSlot;
}
function Ni(e) {
  if (!e || typeof e != "object") throw new Error("SLR run list response was not an object");
  const t = e;
  if (!Array.isArray(t.runs)) throw new Error("SLR run list response did not include runs");
  const r = t.runs.map((s, o) => {
    if (!s || typeof s != "object") throw new Error(`SLR run list item at index ${o} was not an object`);
    const i = s, c = typeof i.runId == "string" ? i.runId : "", a = typeof i.currentStep == "string" && Q(i.currentStep) ? i.currentStep : null;
    if (!c) throw new Error(`SLR run list item at index ${o} did not include runId`);
    if (!a) throw new Error(`SLR run list item at index ${o} did not include a valid currentStep`);
    if (typeof i.paperCount != "number") throw new Error(`SLR run list item at index ${o} did not include paperCount`);
    if (typeof i.createdAt != "string" || typeof i.updatedAt != "string") throw new Error(`SLR run list item at index ${o} did not include timestamps`);
    if (typeof i.fullTextEnabled != "boolean") throw new Error(`SLR run list item at index ${o} did not include fullTextEnabled`);
    if (typeof i.cancelled != "boolean") throw new Error(`SLR run list item at index ${o} did not include cancelled`);
    const d = at(i.stepStatuses);
    if (!d) throw new Error(`SLR run list item at index ${o} did not include stepStatuses`);
    return { runId: c, projectId: typeof i.projectId == "string" ? i.projectId : typeof i.projectId == "number" ? String(i.projectId) : null, researchQuestion: typeof i.researchQuestion == "string" ? i.researchQuestion : "", title: typeof i.title == "string" ? i.title : null, currentStep: a, paperCount: i.paperCount, stepStatuses: d, fullTextEnabled: i.fullTextEnabled, cancelled: i.cancelled, createdAt: i.createdAt, updatedAt: i.updatedAt };
  });
  if (typeof t.count != "number") throw new Error("SLR run list response did not include count");
  const n = t.nextOffset ?? null;
  if (n !== null && typeof n != "number") throw new Error("SLR run list response had an invalid nextOffset");
  return { count: t.count, runs: r, nextOffset: n };
}
function Mi(e) {
  return e?.response?.status;
}
const Dt = 4;
async function $i(e, t) {
  try {
    const r = await Te.getGradeSourceChunks(e, t);
    return { chunks: t.chunkIds ? r.filter((n) => t.chunkIds.includes(n.chunkId)) : r };
  } catch (r) {
    return { error: nt(r, "The exact source passages could not be loaded.") };
  }
}
function Be(e) {
  try {
    return e();
  } catch (t) {
    throw new pr(nt(t, "Invalid response"));
  }
}
const Ve = (e) => ({ Accept: `application/json; catalog=${e}` });
function Ui(e) {
  return Ae(e);
}
function qi(e) {
  const t = e?.response;
  return t?.status === 400 && _(t.data) && t.data.code === "INVALID_REQUEST";
}
function Gi(e) {
  return e?.response?.status;
}
function Ae(e) {
  const t = e?.response;
  return t?.status === 404 && !(_(t.data) && "code" in t.data);
}
function Bi(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "STALE_FETCH";
}
function Vi(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "source_database_mismatch";
}
function zi(e) {
  const t = e?.response;
  return t?.status === 429 && !!t.data?.limit_type;
}
const Ki = /* @__PURE__ */ new Set(["unreadable_reference_file", "malformed_reference_file", "unsupported_file_type", "no_usable_records"]);
function Wi(e) {
  const t = e?.response;
  return t?.status === 413 || t?.status === 422 && Ki.has(String(t.data?.code));
}
function Hi(e) {
  const t = e?.response?.data?.foundDatabase;
  return typeof t == "string" && /^[a-z][a-z0-9_]{0,63}$/.test(t) ? t : void 0;
}
function Yi(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "STALE_STUDY_IDENTITY";
}
function Ji(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "STALE_DECISION";
}
function Qi(e) {
  const t = e?.response?.data?.paperIds;
  return Array.isArray(t) && t.length ? new Set(t.map(String)) : null;
}
function Xi(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "slr_reviewer_config_locked";
}
function Zi(e) {
  const t = e?.response;
  return t?.status === 409 && t.data?.code === "slr_data_generation_changed";
}
async function ea(e) {
  const t = e && typeof e == "object" ? e.response : void 0;
  if (t?.data instanceof Blob) try {
    t.data = JSON.parse(await t.data.text());
  } catch {
  }
  return e;
}
const ta = 3e3, ze = /* @__PURE__ */ new Map();
async function m(e, t, r, n) {
  try {
    return (await (n ? q.post(e, t, n) : q.post(e, t))).data ?? {};
  } catch (s) {
    const o = n?.timeout && rs(s);
    throw o || (os(s) ? s : N(s, r));
  }
}
function Ft(e, t) {
  const r = { action: "save", runId: e.runId, saveGeneration: wn(e), autosaveRev: t.fields.length ? t.autosaveRev : e.autosaveRev };
  for (const n of t.fields) r[n] = e[n];
  return t.bases.size && (r.autosaveBase = Object.fromEntries(t.bases)), t.paperIds.extractions.length && (r.extractions = Object.fromEntries(t.paperIds.extractions.map((n) => [n, e.extractions[n]]))), t.paperIds.robAssessments.length && (r.robAssessments = Object.fromEntries(t.paperIds.robAssessments.map((n) => [n, e.robAssessments[n]]))), r;
}
const ra = 6e4;
let Ke = 0;
async function oe(e, t, r = {}, n = "/slr/manual-decisions") {
  const s = { ...e, acceptsChanges: true }, o = r.leaving ? await lt(n, s, t, r.signal) : await m(n, s, t, r.signal ? { signal: r.signal } : void 0);
  return { ...o, ...Jr(o) };
}
async function lt(e, t, r, n) {
  const s = JSON.stringify(t), o = new Blob([s]).size, i = Ke + o <= ra;
  i && (Ke += o);
  try {
    const c = ts(), a = await fetch(`${je}${e}`, { method: "POST", credentials: "include", keepalive: i, signal: n, headers: { "Content-Type": "application/json", ...c ? { "X-AT-Browser-Id": c } : {} }, body: s }), d = await a.json().catch(() => ({}));
    if (!a.ok) throw N({ response: { status: a.status, data: d } }, r);
    return d ?? {};
  } finally {
    i && (Ke -= o);
  }
}
const sa = 3;
async function na(e, t, r) {
  return (await st.get(`${je}/slr/run/${encodeURIComponent(e)}/manuscript-figures/${t}`, { withCredentials: true, responseType: "arraybuffer", signal: r, timeout: 6e4 })).data;
}
async function E(e, t, r, n) {
  try {
    return (r ? await st.get(`${je}${e}`, { withCredentials: true, signal: r.signal, timeout: r.timeout, timeoutErrorMessage: "Timed out loading systematic review data", headers: n }) : n ? await q.get(e, { headers: n }) : await q.get(e)).data ?? {};
  } catch (s) {
    throw N(s, t);
  }
}
const We = /* @__PURE__ */ new Map(), oa = 5e3, Xr = 2e4, ia = 12 * 60 * 6e4;
function aa(e, t) {
  return new Promise((r, n) => {
    if (t?.aborted) return n(t.reason);
    const s = () => {
      clearTimeout(o), n(t?.reason);
    }, o = setTimeout(() => {
      t?.removeEventListener("abort", s), r();
    }, e);
    t?.addEventListener("abort", s, { once: true });
  });
}
const ca = /* @__PURE__ */ new Set(["update_in_progress", "review_step_in_progress", "auto_run_in_progress", "upstream_incomplete", "grade_selection_required", "processing_unavailable", "stale_revision"]);
function da(e) {
  const t = e?.response?.status;
  return t === void 0 || t === 502 || t === 503 || t === 504;
}
async function Re(e, t) {
  const r = e.execution_id;
  if (typeof r != "string") return e;
  const n = Date.now() + ia;
  for (let s = e; ; ) {
    if (s.status === "completed") return e;
    if (s.status === "failed" || s.status === "cancelled") throw ua(s);
    if (Date.now() > n) return e;
    await aa(oa, t);
    try {
      s = await E(`/slr/api/executions/${encodeURIComponent(r)}`, "Failed to read the stage", { signal: t, timeout: Xr });
    } catch (o) {
      if (t?.aborted || !da(o)) throw o;
    }
  }
}
function ua(e) {
  const t = e.native_stage?.error, r = typeof t?.code == "string" ? t.code : null;
  return Object.assign(new Error(typeof t?.detail == "string" ? t.detail : e.status === "cancelled" ? "The stage was stopped." : "The stage did not finish. Run it again."), { errorCode: r === "inputs_changed" ? "STEP_INPUT_CHANGED" : r, retryable: t?.retryable === true });
}
function la(e) {
  const t = e?.response;
  return (t?.status === 409 || t?.status === 503) && typeof t.data?.code == "string" && ca.has(t.data.code);
}
function pa(e) {
  const t = e?.response, r = t?.data?.current_revision;
  return t?.status === 409 && t.data?.code === "stale_revision" && Number.isSafeInteger(r) && r >= 0 ? r : null;
}
function fa(e) {
  const t = e.counts;
  return e.status === "completed" && typeof t?.total == "number" && t.total > 0 && t.reused === t.total;
}
async function Ie(e, t, r, n, s = false, o = crypto.randomUUID()) {
  const i = { "Idempotency-Key": o };
  if (n) {
    if (s) return m(`/slr/api/sessions/${encodeURIComponent(e)}/steps/${t}/retry-native`, { expected_execution_id: n.expectedExecutionId, expected_input_rev: n.expectedInputRev }, "Failed to resume review processing", { headers: i });
    try {
      return await m(`/slr/api/executions/${encodeURIComponent(n.expectedExecutionId)}/retry`, { expected_revision: n.expectedInputRev }, "Failed to resume review processing", { headers: i });
    } catch (a) {
      const d = pa(a);
      if (d === null) throw a;
      return Ie(e, t, { expectedRevision: d });
    }
  }
  const c = `/slr/api/sessions/${encodeURIComponent(e)}`;
  if (!Number.isSafeInteger(r.expectedRevision) || Number(r.expectedRevision) < 0) throw new Error("The review is missing its saved revision. Reload before processing.");
  return m(`${c}/steps/${t}/resume`, { expected_revision: r.expectedRevision, ...r.paperIds?.length ? { paper_ids: r.paperIds } : {}, ...r.force ? { force: true } : {}, ...r.framework ? { framework: r.framework } : {} }, "Failed to resume review processing", { headers: i });
}
async function ya(e, t) {
  const r = `/slr/run/${encodeURIComponent(e)}/bootstrap`;
  if (t) return E(r, "Failed to load SLR run", { signal: t, timeout: 3e4 });
  let n = We.get(e);
  return n || (n = E(r, "Failed to load SLR run", { timeout: 3e4 }).finally(() => {
    We.delete(e);
  }), We.set(e, n)), n;
}
const ma = ["papers", "screeningResults", "extractionColumns", "extractions", "robAssessments", "robFrameworkAssignments", "robStudyDesigns", "gradeOutcomes", "stepPaperStatuses", "slrDraft", "metaAnalysis", "metaAnalyses", "paperChunks"];
function ga(e, t) {
  const r = e.state;
  if (!_(r) || r.id !== t || e.runId !== t) throw new Error("SLR bootstrap did not match its request");
  if (ma.some((n) => n in r)) throw new Error("SLR bootstrap included paged data");
  if (!("datasetRevs" in r) || !("runStats" in r) || !Array.isArray(r.loadedScopes) || r.loadedScopes.length) throw new Error("SLR bootstrap omitted its loading contract");
  if (!I(r.workflowRev)) throw new Error("SLR bootstrap omitted workflowRev");
}
async function ha(e, t) {
  try {
    await q.delete(e);
  } catch (r) {
    throw N(r, t);
  }
}
function Zr(e) {
  const t = e ?? {}, r = (n) => typeof t[n] == "string" ? t[n] : "";
  return r("title").trim() ? { title: r("title"), authors: Array.isArray(t.authors) ? t.authors.filter((n) => typeof n == "string") : [], doi: r("doi"), journal: r("journal"), date: r("date"), abstract: r("abstract") } : null;
}
function wa(e) {
  const { status: t, paper: r } = e;
  if (t === "not_found" || t === "unavailable") return { status: t };
  const n = Zr(r);
  if (t !== "found" || !n) throw new Error("The DOI lookup returned an unexpected response");
  return { status: t, paper: n };
}
function ba(e) {
  const t = e?.response, r = t?.data ?? {};
  if (t?.status !== 409 || !["doi_identity_mismatch", "doi_metadata_review_required"].includes(String(r.code))) return null;
  const n = Zr(r.doiRecord);
  if (!n) return null;
  const s = r.metadataReview ?? {};
  return r.code === "doi_metadata_review_required" && (typeof s.confirmation != "string" || !/^[0-9a-f]{64}$/.test(s.confirmation)) ? null : { message: nt(e, "This DOI belongs to another paper"), record: n, ...r.code === "doi_metadata_review_required" ? { metadataConfirmation: s.confirmation } : {} };
}
const Te = { createInitialSlrState: xe, async createRun(e) {
  const t = await m("/slr/run", e, "Failed to create SLR run"), r = Oe(t);
  if (!r) throw new Error("SLR run creation response did not include runId");
  const n = Se(t, xe(r));
  return ft(), { runId: r, state: n };
}, async getRun(e, t, r, n) {
  const s = n ? await E(`/slr/run/${encodeURIComponent(e)}/bootstrap?${new URLSearchParams({ changesSince: JSON.stringify({ workflowRev: n.since.workflowRev ?? 0, rosterRev: n.since.rosterRev, datasetRevs: n.since.datasetRevs }), changeScopes: n.scopes.join(",") })}`, "Failed to load SLR run", { signal: r, timeout: 3e4 }) : await ya(e, r);
  ga(s, e);
  const o = Se(s, t());
  if (!o || o.id !== e || o.runId !== e) throw new Error("SLR bootstrap did not match its request");
  if (!n) return o;
  try {
    return { ...o, reviewChanges: xi(s, n.since, n.scopes) };
  } catch (i) {
    return console.error("SLR review changes were invalid; reloading studies", i), { ...o, reviewChanges: null };
  }
}, async getDataPage(e) {
  const t = { ...e, limit: e.limit ?? 250 }, r = new URLSearchParams({ scope: t.scope, cursor: String(t.cursor), limit: String(t.limit), rosterRev: String(t.rosterRev), workflowRev: String(t.workflowRev), datasetRevs: JSON.stringify(t.datasetRevs) });
  yr.includes(t.scope) && r.set("acceptsIncludedReports", "1"), t.newerResults && r.set("acceptsNewerResults", "1"), t.pageSet !== void 0 && r.set("pageSet", t.pageSet), t.askSegments && r.set("acceptsSegments", "1"), t.stepPapers && r.set("stepPapers", t.stepPapers), r.set("acceptsCompactDraft", "1"), r.set("acceptsSourceDetailsOnRequest", "1");
  for (let n = 1; ; n += 1) {
    const s = await E(`/slr/run/${encodeURIComponent(t.runId)}/data?${r}`, "Failed to load SLR review data", { signal: t.signal, timeout: t.timeout ?? 3e4 }), o = Yr(s, t);
    if (o.slrDraft == null) return o;
    try {
      const i = await ln(o.slrDraft, (c) => na(t.runId, c, t.signal));
      return { ...o, slrDraft: i };
    } catch (i) {
      if (i.response?.status !== 404 || n >= sa) throw N(i, "Failed to load the manuscript figures");
    }
  }
}, async getManuscriptSources(e, t) {
  const r = await m(`/slr/run/${encodeURIComponent(e)}/manuscript-sources`, { keys: t }, "Failed to load the cited passages", { timeout: 12e4 });
  return pn(r.sources, t);
}, async getResultChanges(e) {
  const t = new URLSearchParams({ dataset: e.dataset, after: String(e.after) }), r = await E(`/slr/run/${encodeURIComponent(e.runId)}/result-changes?${t}`, "Failed to load the latest results", { signal: e.signal, timeout: 3e4 });
  return Oi(r, e);
}, async saveRun(e, t) {
  const r = await m("/slr/run", Ft(e, t), "Failed to save SLR run"), n = r ?? {};
  if (typeof n.autosaveBaseAccepted != "boolean") throw new Error("SLR save response omitted autosave ownership");
  const s = (o) => Array.isArray(o) ? o : [];
  return { state: Se(r, e), autosaveBaseAccepted: n.autosaveBaseAccepted, preserveExtractionScope: n.preserveExtractionScope === true, staleFields: s(n.staleFields), conflictFields: s(n.conflictFields), mergedFields: s(n.mergedFields) };
}, async saveRobRatingsWhileLeaving(e, t) {
  await lt("/slr/run", Ft(e, { fields: [], autosaveRev: e.autosaveRev, bases: /* @__PURE__ */ new Map(), paperIds: { extractions: [], robAssessments: t } }), "Failed to save SLR run");
}, async deleteRun(e) {
  await ha(`/slr/run/${encodeURIComponent(e)}`, "Failed to delete SLR run"), ns("slr", [e]), ft();
}, async listRuns(e = {}) {
  const t = new URLSearchParams(), { projectId: r, search: n, limit: s, offset: o } = e;
  r != null && String(r).trim() && t.set("projectId", String(r)), n?.trim() && t.set("search", n.trim()), s !== void 0 && t.set("limit", String(s)), o && t.set("offset", String(o));
  const i = t.toString() ? `/slr/runs?${t.toString()}` : "/slr/runs", c = await E(i, "Failed to list SLR runs");
  return Ni(c);
}, async suggestCriteria(e) {
  return m("/slr/suggest-criteria", e, "Failed to suggest criteria");
}, async generateSearchStrings(e) {
  return m("/slr/search-strings", e, "Failed to generate search strings");
}, async fetchPapers(e) {
  return m("/slr/fetch-papers", { ...e, acceptsQueued: true }, "Failed to fetch papers");
}, async retryFetch(e) {
  return m("/slr/fetch-papers", { ...e, acceptsQueued: true }, "Failed to retry paper fetch");
}, async deleteSearchString(e) {
  return m("/slr/search-strings/delete", e, "Failed to delete search string");
}, async addSearchString(e) {
  return m("/slr/search-strings/add", e, "Failed to add search string");
}, async refreshSelection(e) {
  return m("/slr/selection", e, "Failed to refresh SLR paper selection");
}, async resolveScreenedApart(e) {
  return m("/slr/screened-apart", e, "Failed to save your choice for these papers");
}, async getOutdatedAiResultCount(e, t, r) {
  const n = await E(`/slr/api/sessions/${encodeURIComponent(e)}`, "Failed to load screening counts", { signal: r?.signal, timeout: Xr }), s = n.stage_summaries?.[t], o = s?.outdated, i = s?.manual_needing_reconfirmation;
  if (n.review_id !== e || !I(o) || !I(i) || i > o) throw new Error("Invalid screening counts");
  return o - i;
}, async getRemovedRecords(e, t = {}, r) {
  const n = new URLSearchParams({ runId: e });
  for (const [s, o] of Object.entries(t)) o !== void 0 && n.set(s, String(o));
  return cs(await E(`/slr/removed-records?${n}`, "Failed to load removed records", r), e);
}, async changeRecordRemoval(e) {
  const t = await m("/slr/removed-records", e, "Failed to change record removal");
  return { payload: t, result: ds(t, e.runId, e) };
}, async getDuplicateGroups(e, t = {}, r) {
  const n = new URLSearchParams({ runId: e });
  for (const [o, i] of Object.entries(t)) i !== void 0 && n.set(o, String(i));
  const s = await E(`/slr/deduplication?${n}`, "Failed to load duplicate records", r);
  return ls(s, e);
}, async chooseDuplicateRecord(e) {
  return m("/slr/deduplication", e, "Failed to save the retained duplicate record");
}, async screen(e) {
  if (!e.useApi) {
    const t = { ...e, acceptsQueued: true };
    return delete t.useApi, delete t.expectedRevision, delete t.nativeRetry, delete t.idempotencyKey, m("/slr/screen", t, "Failed to run screening");
  }
  return Ie(e.runId, e.type, "expectedExecutionId" in e ? {} : { expectedRevision: e.expectedRevision, paperIds: e.paperIds, force: e.forceRescreen }, "expectedExecutionId" in e ? e : void 0, e.nativeRetry, e.idempotencyKey);
}, async setManualScreening(e, t) {
  const r = await oe(e, "Manual mode could not be changed", t, "/slr/screening/manual-mode");
  if (typeof r.clearedCount != "number" || !Number.isInteger(r.clearedCount) || r.clearedCount < 0) throw new Error("The Manual mode response was incomplete. Reload the review.");
  return { ...r, clearedCount: r.clearedCount };
}, async restorePrefilteredRecords(e, t) {
  const r = await oe(e, "The records could not be restored", t, "/slr/screening/prefilter-restore");
  if (typeof r.restoredCount != "number" || !Number.isInteger(r.restoredCount) || r.restoredCount < 0) throw new Error("The restore response was incomplete. Reload the review.");
  return { ...r, restoredCount: r.restoredCount };
}, async applyManualDecisions(e, t) {
  const { criterionEdit: r, ...n } = e;
  if (r) {
    const { paperId: s, type: o, criterionId: i } = r, c = e.decisions[s], d = (o === "full_text" ? c?.fullText : c?.titleAbstract)?.criteriaResults.find((u) => u.criterionId === i);
    if (!d) throw new Error("The edited criterion is missing. Reload the review and try again.");
    return oe({ runId: e.runId, type: o, reviewer: e.reviewer, decisions: [{ paperId: s, criterionId: i, eligibility: d.eligibility, ...r.expectedEligibility ? { expectedEligibility: r.expectedEligibility } : {} }] }, "Failed to apply manual decisions", t);
  }
  return oe(n, "Failed to apply manual decisions", t);
}, async revertScreeningDecision(e, t) {
  const r = e.stage === "full_text" ? "fullText" : "titleAbstract";
  return oe({ runId: e.runId, type: e.stage, decisions: [{ paperId: e.paperId, revert: true }], ...e.expectedDecision ? { expectedDecisions: { [e.paperId]: { [r]: e.expectedDecision } } } : {} }, "Failed to revert the screening decision", t);
}, async recordRobRatings({ note: e, ...t }) {
  return m("/slr/rob/ratings", e === void 0 ? t : { ...t, note: e }, "Failed to save risk-of-bias ratings");
}, async inviteReviewer(e) {
  return m("/slr/reviewers/invite", e, "Failed to send the reviewer invitation");
}, async revokeReviewer(e) {
  return m("/slr/reviewers/revoke", e, "Failed to revoke the reviewer invitation");
}, async resetReviewerSlot(e) {
  return m("/slr/reviewers/reset-slot", e, "Failed to reset the reviewer's votes");
}, async acceptReviewerInvitation(e) {
  const t = await m("/slr/reviewers/accept", e, "Failed to respond to the reviewer invitation", { timeout: ss });
  return { runId: Oe(t) };
}, async skipStep(e) {
  try {
    return await m("/slr/skip", e, "Failed to skip step");
  } catch (t) {
    const r = t?.response;
    if (r?.status !== 409 || r.data?.code !== "STALE_WORKFLOW") throw t;
    return { lifecycle: r.data.lifecycle, workflowConflict: true };
  }
}, async retainedResultsImpact(e) {
  const t = new URLSearchParams(e).toString();
  try {
    const r = await E(`/slr/retained-results?${t}`, "Could not check the results this step saved");
    return yi(r.impact);
  } catch (r) {
    if (Ae(r) || Gi(r) === 405) return null;
    throw r;
  }
}, async discardRetainedResults(e) {
  try {
    return await m("/slr/retained-results/discard", e, "Could not discard the saved results");
  } catch (t) {
    const r = t?.response;
    if (Ae(t)) throw new Error(Er);
    if (r?.status !== 409 || r.data?.code !== "STALE_WORKFLOW") throw t;
    return { lifecycle: r.data.lifecycle, workflowConflict: true };
  }
}, async getAnalysisStageConfiguration(e, t) {
  return mt(await E(`/slr/analysis-stage-configuration?runId=${encodeURIComponent(e)}`, "Could not load analysis controls", { signal: t }));
}, async configureAnalysisStage(e) {
  return mt(await m("/slr/analysis-stage-configuration", e, "Could not update analysis settings"));
}, async resumeReview(e) {
  return m("/slr/resume-review", e, "Failed to resume the review");
}, async stopStep(e) {
  return m("/slr/cancel", e, "Failed to stop the step");
}, async extract(e) {
  if (!e.useApi) {
    const t = { ...e, acceptsQueued: true };
    return delete t.useApi, delete t.expectedRevision, delete t.nativeRetry, delete t.idempotencyKey, m("/slr/extract", t, "Failed to run extraction");
  }
  return Ie(e.runId, "extraction", "expectedExecutionId" in e ? {} : { expectedRevision: e.expectedRevision, paperIds: e.paperIds, force: e.forceReextract }, "expectedExecutionId" in e ? e : void 0, e.nativeRetry, e.idempotencyKey);
}, async editExtractionCell(e) {
  return m("/slr/extraction/cell", e, "Failed to save the extracted value");
}, async suggestExtractionColumns(e) {
  return m("/slr/suggest-extraction-columns", e, "Failed to suggest fields");
}, async startReviewStage(e) {
  const t = await Ie(e.runId, e.stage, { expectedRevision: e.expectedRevision, framework: e.framework });
  return Re(t, e.signal);
}, async runRobAssessment(e) {
  const { signal: t, ...r } = e, n = await m("/slr/rob", r.autoRun ? r : { ...r, acceptsQueued: true }, "Failed to run risk of bias assessment");
  return Re(n, t);
}, async getRobFrameworks() {
  const e = await E("/slr/rob/frameworks", "Failed to load risk of bias frameworks");
  if (!Array.isArray(e.frameworks)) throw new Error("Risk of bias frameworks response was malformed");
  return e.frameworks;
}, async getStudyIdentity(e, t) {
  const r = new URLSearchParams({ runId: e });
  return Ue(await E(`/slr/study-identity?${r}`, "Could not load study identity review", void 0, Ve(t.view)));
}, async getStudyIdentityReport(e, t) {
  const r = new URLSearchParams({ runId: e, reportId: t });
  return Dn(await E(`/slr/study-identity/report?${r}`, "Could not load this report's results. Retry loading them."));
}, async getStudyIdentityReportChoices(e, t, r, n) {
  const s = new URLSearchParams({ runId: e, query: t, offset: String(r) }), { reports: o, nextOffset: i } = await E(`/slr/study-identity/report-choices?${s}`, "Could not look up reports", { signal: n });
  if (!Array.isArray(o) || i !== null && (typeof i != "number" || !Number.isSafeInteger(i) || i <= r)) throw new Error("Invalid study identity report page");
  return { reports: o.map((c) => {
    if (!c || typeof c.id != "string" || !c.id || typeof c.title != "string") throw new Error("Invalid study identity report choice");
    return { id: c.id, title: c.title };
  }), nextOffset: i };
}, async getCurrentGradeBodies(e) {
  const t = new URLSearchParams({ runId: e });
  try {
    return Pn(await E(`/slr/study-identity/grade-bodies?${t}`, "Could not check Evidence grading"));
  } catch (r) {
    if (Ae(r)) return null;
    throw r;
  }
}, async getStudyIdentityList(e, t, r, n) {
  const s = new URLSearchParams({ runId: e, list: t, ..."reportId" in n ? { reportId: n.reportId } : { offset: String(n.offset) } });
  return kn(t, await E(`/slr/study-identity/list?${s}`, "Could not load this list. Retry loading it."), r, n);
}, async groupReportsIntoStudies(e) {
  const t = "Couldn't start grouping the reports into studies.";
  if ((await m("/slr/study-reading", { runId: e }, t)).queued !== true) throw new Error(`${t} Try again.`);
}, async saveStudyIdentity(e, t, r) {
  const n = await m("/slr/study-identity", { runId: e, ...t }, "Could not save study identity review", { headers: Ve(r.view) });
  if (!Number.isSafeInteger(n.workflowRev) || Number(n.workflowRev) < 0) throw new Error("The saved review revision is missing. Reload before continuing.");
  const s = n.createdIds ?? {};
  if (typeof s != "object" || Array.isArray(s) || !Object.values(s).every((o) => typeof o == "string")) throw new Error("The saved study identity IDs are invalid. Reload.");
  return { catalog: Ue(n), workflowRev: Number(n.workflowRev), createdIds: s };
}, async addStudyResult(e, t, r) {
  const n = await m("/slr/study-identity/result", { runId: e, ...t }, "Could not add this result", { headers: Ve(r.view) });
  if (!Number.isSafeInteger(n.workflowRev) || Number(n.workflowRev) < 0 || typeof n.resultId != "string" || !n.resultId) throw new Error("The added result is missing. Reload before continuing.");
  return { catalog: Ue(n), workflowRev: Number(n.workflowRev), resultId: n.resultId };
}, async previewStudyResult(e, t) {
  const r = await m("/slr/study-identity/result/preview", { runId: e, ...t }, "Could not check participant pairs");
  if (typeof r.proposalSha256 != "string" || !/^[a-f0-9]{64}$/.test(r.proposalSha256) || !Array.isArray(r.pairs) || !r.pairs.every((n) => n && typeof n == "object" && "left" in n && "right" in n && typeof n.left == "string" && !!n.left && typeof n.right == "string" && !!n.right && ["leftId", "rightId"].every((s) => !(s in n) || typeof n[s] == "string")) || r.studies !== void 0 && (!r.studies || typeof r.studies != "object" || !Object.values(r.studies).every((n) => !!n && typeof n == "object" && typeof n.label == "string" && ["registrations", "reportIds"].every((s) => Array.isArray(n[s]) && n[s].every((o) => typeof o == "string"))))) throw new Error("The participant proposal is invalid. Reload before adding this result.");
  return r;
}, async getStudyIdentityAbstract(e, t) {
  const r = new URLSearchParams({ runId: e, paperId: t.reportId, sourceVersion: t.sourceVersion });
  return Fn(await E(`/slr/study-identity/source?${r}`, "Could not load the saved abstract"), t);
}, async saveRobTools(e) {
  const t = await m("/slr/rob/tools", e, "Failed to save the risk of bias tool");
  return mi(t);
}, async robFrameworkImpact(e) {
  const t = await m("/slr/rob/framework-impact", e, "Could not check what this change affects");
  return fi(t.impact);
}, async runEvidenceGrading(e) {
  const { autoRun: t, signal: r, ...n } = e, s = _t(n), o = "Failed to run evidence grading";
  if (t) return m("/slr/grade", { ...s, autoRun: true }, o);
  let i;
  try {
    i = await m("/slr/grade", { ...s, acceptsQueued: true }, o);
  } catch (c) {
    if (!qi(c)) throw c;
    i = await m("/slr/grade", s, o);
  }
  return Re(i, r);
}, async assessEvidence(e) {
  const { actionId: t, autoRun: r, studyIdentity: n, ...s } = e;
  return m("/slr/grade/assess", { ..._t(s), actionId: t, ...n ? { studyIdentity: { expectedRevision: n.expectedRevision, edits: structuredClone(n.edits) } } : {}, ...r ? { autoRun: true } : {} }, "Failed to run evidence grading");
}, async confirmGradeStudies(e) {
  return m("/slr/grade/studies", { runId: e.runId, actionId: e.actionId, expectedRevision: e.expectedRevision, edits: structuredClone(e.edits) }, "Could not save study identity review");
}, async poolStudies(e) {
  const { runId: t, actionId: r, autoRun: n, ...s } = e;
  return m("/slr/meta-analysis/pool", { runId: t, actionId: r, ...Ms(s), ...n ? { autoRun: true } : {} }, "Failed to run meta-analysis");
}, async correctGradeOutcome(e) {
  return m("/slr/run", { action: "save", ...vs(e) }, "Failed to save the domain correction");
}, async runMetaAnalysis(e) {
  let t = e;
  if (!("expectedExecutionId" in e)) {
    const { runId: r, autoRun: n, ...s } = e;
    t = { runId: r, ...sn(s), ...n ? { autoRun: true } : {} };
  }
  return m("/slr/meta-analysis", { ...t, acceptsQueued: true }, "Failed to run meta-analysis");
}, async removeMetaAnalysis(e) {
  return m("/slr/meta-analysis/remove", { runId: e.runId, analysisKey: e.analysisKey }, "Failed to remove the meta-analysis");
}, async runSlrWriting(e) {
  const { signal: t, ...r } = e, n = await m("/slr/write", r.autoRun ? r : { ...r, acceptsQueued: true }, "Failed to write the review");
  return Re(n, t);
}, getChunks(e, t, r) {
  const n = new URLSearchParams({ runId: e });
  t && t.length > 0 && n.set("paperIds", t.join(",")), r && r.length > 0 && n.set("chunkIds", r.join(","));
  const s = n.toString(), o = ze.get(s);
  if (o) return o;
  const i = (s.length > ta ? m("/slr/chunks", { runId: e, paperIds: t ?? [], chunkIds: r ?? [] }, "Failed to load paper chunks") : E(`/slr/chunks?${s}`, "Failed to load paper chunks")).finally(() => ze.delete(s));
  return ze.set(s, i), i;
}, async getGradeSourceChunks(e, t) {
  const r = new URLSearchParams({ runId: e, paperIds: t.reportId, contentMode: t.contentMode, sourceVersion: t.sourceVersion }), n = await E(`/slr/chunks?${r.toString()}`, "Failed to load the selected grading source");
  return zt(n, t.reportId, t.contentMode, t.sourceVersion);
}, async getGradeOutcomeColumns(e, t) {
  const r = await m("/slr/grade/outcome-columns", { runId: e, outcome: t }, "Could not find the extraction columns that record this outcome");
  if (!Array.isArray(r.columnIds) || !r.columnIds.every((n) => typeof n == "string") || typeof r.reason != "string") throw new Error("The outcome column response was malformed.");
  return { columnIds: [...r.columnIds], reason: r.reason };
}, async readGradeSources(e, t) {
  let r;
  try {
    r = await m("/slr/chunks", { runId: e, sources: t }, "Failed to load the cited grading sources");
  } catch (n) {
    if (Mi(n) !== 400) throw n;
    const s = [];
    for (let o = 0; o < t.length; o += Dt) {
      const i = t.slice(o, o + Dt);
      s.push(...await Promise.all(i.map((c) => $i(e, c))));
    }
    return s;
  }
  return As(r, t);
}, getExportUrl(e, t, r, n, s) {
  const o = new URLSearchParams({ runId: e, stage: t });
  return r && o.set("format", r), n && o.set("plot", n), s && o.set("analysis", s), `${je}/slr/export?${o.toString()}`;
}, async fetchExportBlob(e) {
  try {
    return (await st.get(Te.getExportUrl(e.runId, e.stage, e.format, e.plot, e.analysis), { withCredentials: true, responseType: "blob" })).data;
  } catch (t) {
    throw N(await ea(t), "Failed to load export image");
  }
}, async downloadExportBlob(e) {
  const t = await Te.fetchExportBlob(e), r = window.URL.createObjectURL(t), n = document.createElement("a");
  n.href = r, n.download = e.filename, document.body.appendChild(n), n.click(), setTimeout(() => {
    document.body.removeChild(n), window.URL.revokeObjectURL(r);
  }, 150);
}, async matchPdf(e) {
  const t = new FormData();
  t.append("runId", e.runId), t.append("file", e.file), t.append("candidatePaperIds", JSON.stringify(e.candidatePaperIds)), e.attachedPaperIds !== void 0 && t.append("attached_paper_ids", JSON.stringify(e.attachedPaperIds));
  try {
    return (await q.post("/slr/match-pdf", t)).data;
  } catch (r) {
    throw N(r, "Failed to match PDF");
  }
}, async uploadPdf(e) {
  const t = new FormData();
  t.append("runId", e.runId), t.append("paperId", e.paperId), t.append("file", e.file), e.expectedRevisionId !== void 0 && t.append("expectedRevisionId", e.expectedRevisionId ?? ""), t.append("acceptsChanges", "true"), e.uploadAttemptId && t.append("uploadAttemptId", e.uploadAttemptId), e.confirmIdentity && t.append("confirm_identity", "true");
  try {
    let r = false;
    return (await q.post("/slr/upload-pdf", t, { onUploadProgress: (s) => {
      r || !s.total || s.loaded < s.total || (r = true, e.onSent?.());
    } })).data ?? {};
  } catch (r) {
    throw N(r, "Failed to upload PDF");
  }
}, async getPaperSourceVersions(e, t) {
  const r = new URLSearchParams({ runId: e, paperId: t }), n = await E(`/slr/paper-source-versions?${r}`, "Could not load source history");
  return $n(n);
}, async changePaperSource(e) {
  return m("/slr/paper-source-version", e, "Could not update the paper source");
}, async lookupDoiMetadata(e) {
  const t = await m("/slr/doi-metadata", { doi: e }, "Could not look up this DOI");
  return wa(t);
}, async updatePaperMetadata(e) {
  try {
    await q.post("/slr/paper-metadata", e);
  } catch (t) {
    throw N(t, "Failed to save paper details");
  }
}, async addManualPaper(e) {
  const t = new FormData();
  t.append("runId", e.runId), t.append("title", e.title);
  const r = { sourceDatabase: "source_database", searchStringId: "search_string_id", doiMetadataConfirmation: "doi_metadata_confirmation" };
  for (const s of ["authors", "doi", "journal", "date", "abstract", "url", "sourceDatabase", "searchStringId", "doiMetadataConfirmation"]) {
    const o = e[s]?.trim();
    o && t.append(r[s] ?? s, o);
  }
  e.file && t.append("file", e.file);
  let n;
  try {
    n = (await q.post("/slr/manual-paper", t)).data ?? {};
  } catch (s) {
    throw N(s, "Failed to add paper");
  }
  return { payload: n, result: Be(() => qr(n)) };
}, async importReferences(e) {
  const t = new FormData();
  t.append("runId", e.runId), t.append("sourceDatabase", e.sourceDatabase), e.searchStringId?.trim() && t.append("searchStringId", e.searchStringId.trim()), e.acceptDatabaseMismatch && t.append("acceptDatabaseMismatch", "true"), e.searchString?.trim() && t.append("searchString", e.searchString.trim()), t.append("file", e.file), e.importKey && t.append("importKey", e.importKey), t.append("acceptsRejectionReasons", "true");
  let r;
  const { onUploadProgress: n } = e;
  try {
    r = (await q.post("/slr/import-references", t, n ? { onUploadProgress: (o) => {
      o.total && n(o.loaded, o.total);
    } } : void 0)).data ?? {};
  } catch (s) {
    throw N(s, "Failed to import references");
  }
  return { payload: r, result: Be(() => Ur(r)) };
}, async getImportReceipts(e, t = {}, r) {
  const n = new URLSearchParams({ runId: e });
  for (const [s, o] of Object.entries(t)) o !== void 0 && n.set(s, String(o));
  return Gn(await E(`/slr/import-receipts?${n}`, "Failed to load imported files", r), e);
}, async previewContribution(e, t, r) {
  const n = new URLSearchParams({ runId: e, ...t });
  return lr(await E(`/slr/contributions?${n}`, "Failed to preview the source change", r), e, t);
}, async changeContribution(e, t) {
  const { kind: r, targetId: n, action: s, rosterRev: o, contributionRevision: i, querySourcesFingerprint: c } = t, a = await m("/slr/contributions", { runId: e, kind: r, targetId: n, action: s, rosterRev: o, contributionRevision: i, querySourcesFingerprint: c }, "Failed to save the source change");
  return { payload: a, result: Be(() => Bn(a, e, t)) };
}, async reconfirmScreeningDecisions(e) {
  return oe(e, "Your decisions could not be kept. Reload the review and try again.", {}, "/slr/screening/reconfirm");
}, async removeManualPaper(e) {
  return m("/slr/manual-paper/delete", e, "Failed to remove manually added paper");
}, async getLibrarySource(e) {
  const t = new URLSearchParams({ runId: e.runId, paperId: e.paperId }), n = (await E(`/slr/library-source?${t}`, "Failed to load this paper\u2019s Library link")).libraryPaperId;
  return typeof n == "string" && n.trim() ? n : null;
}, async saveLibrarySource(e) {
  const t = Number(e.projectId);
  if (!e.runId.trim() || !e.paperId.trim() || e.sourceVersionId !== null && !e.sourceVersionId.trim() || !Number.isSafeInteger(t) || t <= 0) throw new Error("Select a project and reload the exact saved source.");
  const r = await m("/slr/library-source", { runId: e.runId, paperId: e.paperId, sourceVersionId: e.sourceVersionId, projectId: t }, "Failed to save this PDF source to the library");
  if (!Array.isArray(r.paperIds) || r.paperIds.length !== 1 || typeof r.paperIds[0] != "string" || !r.paperIds[0].trim() || !Number.isSafeInteger(r.saved) || !Number.isSafeInteger(r.skipped) || Number(r.saved) < 0 || Number(r.skipped) < 0 || Number(r.saved) + Number(r.skipped) !== 1) throw new Error("The saved source could not be verified. Reload the report and try again.");
  return { paperIds: r.paperIds, saved: Number(r.saved), skipped: Number(r.skipped) };
}, async saveToLibrary(e) {
  return m("/slr/save-to-library", e, "Failed to save systematic review to library");
}, parseState(e, t) {
  return Se(e, t);
} }, cc = Object.freeze(Object.defineProperty({ __proto__: null, CHANGED_STUDY_SCOPES: Ei, DEFAULT_REVIEWER_CONFIG: Z, DEFAULT_ROB_FRAMEWORK: xr, DISCARD_NOT_YET_AVAILABLE: Er, EXTRACTION_CELL_STATUSES: Ir, GRADE_SCOPES: mr, INCLUDED_REPORT_SCOPES: yr, NOT_ASSESSED_ROB_FRAMEWORK: po, PREFILTER_METHOD: vr, SEARCH_QUERY_MAX_CHARS: et, SLR_STEPS: fr, SlrSavedResponseUnreadable: pr, advancesPastSkippedTitleAbstract: Tr, buildFullTextSourcePreference: wo, buildManualFullTextScreeningDecision: go, buildManualTitleAbstractScreeningDecision: mo, buildSearchQueryFromTerms: _r, createInitialSlrState: xe, domainQuestions: lo, fullTextDecisionFromPdfOrReviewer: _o, getCriterionSearchUse: wr, getDefaultCriterionSearchUse: hr, getEffectiveContentSource: Eo, getExecutableSearchQuery: Sr, getFullTextScreeningPaperIds: $r, getIncludedPaperIds: Fo, getPaperSearchStringIds: Cr, getProtectedSearchStringIds: Mo, getSlrDataRevisionKeys: Vr, getSlrDataScope: gr, getSlrStepDataset: Zn, hasExecutableSearchString: Rr, hasExecutableSearchStrings: co, hasFullTextJudgment: Ar, hasHumanPendingDecision: Dr, hasRenderableRobAssessment: Ro, hasSkippedTitleAbstractScreening: Or, isFailedScreen: kr, isManualFullTextDecision: Oo, isManualTitleAbstractDecision: Co, isPrefilterExclusion: yo, isSlrDataGenerationConflict: Zi, isSlrDatabaseMismatch: Vi, isSlrFetchPublicationConflict: Bi, isSlrGradeBodyTooLarge: Wn, isSlrIncompleteStageCoverage: Kn, isSlrPlanRefusal: zi, isSlrReferenceFileRejected: Wi, isSlrReviewerConfigLocked: Xi, isSlrStaleDecision: Ji, isSlrStaleStudyIdentity: Yi, isSlrStepFailureReceipt: Vn, isSlrStepInputChanged: zn, isStepApiRuleRefusal: la, isUnknownRoute: Ui, keptEveryResult: fa, matchCriterion: to, matchesStudyDesigns: uo, normalizeCriteria: Ze, normalizeCriterion: br, outdatedFullTextResult: Mr, parseDatasetRevs: pe, parseDecisionResponse: Jr, parseReviewerConfig: fe, parseSlrDraftRetained: ct, parseSlrImportResult: Ur, parseSlrManualPaperResult: qr, parseSlrStepProgress: Gr, parseSlrStepStatuses: at, postWhileLeaving: lt, preserveServerOwnedScreeningFields: ho, ruledFullTextDecision: Pr, screeningDecision: L, searchQueryLengthProblem: ao, slrDatabaseMismatchFound: Hi, slrDoiResolution: ba, slrMetaAnalysisReviewMessage: Xn, slrService: Te, sourceChoiceKeepsScreening: bo, sourcedFullTextVote: Nr, staleDecisionPaperIds: Qi, tagPapersWithSearchStringId: vo }, Symbol.toStringTag, { value: "Module" }));
export { vs as $, Wn as A, Xn as B, Ei as C, Xi as D, Mo as E, Bi as F, mr as G, pr as H, yr as I, ba as J, Vi as K, Hi as L, Wi as M, po as N, zi as O, Ls as P, wo as Q, fa as R, fr as S, Fo as T, _t as U, sn as V, Da as W, Ui as X, Ms as Y, Ji as Z, Qi as _, to as a, qa as a$, Er as a0, Qs as a1, Na as a2, Or as a3, la as a4, ho as a5, ic as a6, vo as a7, Xt as a8, Ee as a9, Oo as aA, Co as aB, Ua as aC, $a as aD, Xs as aE, Ba as aF, go as aG, hr as aH, wr as aI, ao as aJ, _r as aK, lt as aL, gn as aM, at as aN, pe as aO, Gr as aP, Ar as aQ, _o as aR, Eo as aS, bo as aT, lo as aU, le as aV, Ks as aW, js as aX, Us as aY, rn as aZ, Va as a_, sc as aa, $s as ab, ae as ac, Ps as ad, Ns as ae, Wa as af, Ka as ag, za as ah, Ha as ai, Ro as aj, Ja as ak, Qa as al, Za as am, ke as an, Ya as ao, ps as ap, Ur as aq, Ea as ar, xa as as, ac as at, fs as au, Ia as av, Pr as aw, Nr as ax, yo as ay, kr as az, L as b, tn as b0, zs as b1, Js as b2, Pa as b3, Bs as b4, ec as b5, La as b6, ja as b7, Aa as b8, Ts as b9, Yi as ba, he as bb, Ca as bc, _s as bd, ms as be, oc as bf, Ws as bg, Xa as bh, Ma as bi, Ga as bj, Fa as bk, ka as bl, Oa as bm, Jt as bn, Qt as bo, tc as bp, cc as bq, mo as c, Zn as d, gr as e, Cr as f, Vr as g, rc as h, co as i, Rr as j, Vn as k, Ta as l, uo as m, $r as n, nc as o, Zi as p, ot as q, Jr as r, Te as s, Sr as t, xe as u, Bt as v, Vt as w, ct as x, zn as y, Kn as z };
