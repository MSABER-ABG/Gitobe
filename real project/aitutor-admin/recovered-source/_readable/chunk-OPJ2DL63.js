import { a as ui } from "./chunk-R5ZOH5LU.js";
import { a as ci, b as Kn, d as Wn, e as an, f as di, g as Yn, h as Lt } from "./chunk-MIBTDJ7V.js";
import { b as Rt } from "./chunk-4XSBQIQD.js";
import { a as Qn } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as Qe } from "./chunk-PTT3WOP2.js";
import { $a as it, Ib as si, Rb as oi, Sb as li, Va as Un, _b as mi, db as st, eb as Nt, ib as Dt, kf as ot, z as ii } from "./chunk-5S4GQOVQ.js";
import { g as At, h as ai, i as Tt, l as Cn } from "./chunk-TUP6XBKB.js";
import { E as It, F as ri, c as Wa, h as jn, i as Ya, j as Xa, l as ne, m as Vn, n as Za, s as Ja, w as ei, x as ti, y as ni } from "./chunk-DHALEJER.js";
import { $b as z, Bc as ja, D as Oe, Dc as tn, Ea as Fa, Ec as nn, Ed as Ot, Fa as se, Fc as rn, Fd as Pt, Ga as oe, Gd as Et, Jb as q, Kc as Ue, M as ye, Mc as _n, Nb as y, Nc as Va, Oa as Ba, Pb as de, Pd as Ua, Rb as qa, Rd as Fe, Uc as k, Vc as O, Wc as yn, Xc as at, Xd as Qa, Zb as h, _b as p, ac as Pe, ae as Ka, bc as Ee, da as nt, dc as he, ea as Ve, f as St, gc as le, ic as E, kb as kt, la as za, ma as Gn, pc as Ga, qa as Vt, qb as c, qc as $a, r as ie, rb as W, rc as Ha, s as tt, va as ze, vc as rt, wa as $n, wc as v, wd as Hn, x as ke, xc as w, yc as U, zc as Ze } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as xe, b as Ge } from "./chunk-UD2GZIDF.js";
var Xn = class r {
  static \u0275fac = function(t) {
    return new (t || r)();
  };
  static \u0275cmp = ze({ type: r, selectors: [["app-students-exams"]], decls: 1, vars: 0, template: function(t, n) {
    t & 1 && z(0, "router-outlet");
  }, dependencies: [ai], encapsulation: 2 });
};
function Xs(r15, e) {
  if (r15 & 1 && (h(0, "div", 15), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.errorMessage);
  }
}
function Zs(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "article", 18)(1, "div", 19)(2, "div", 20)(3, "div", 21)(4, "div", 22)(5, "div", 23), v(6), p(), h(7, "div", 24), v(8), p()(), h(9, "div", 25), z(10, "i", 26), p()(), h(11, "div", 27), v(12), p()()(), h(13, "button", 28), le("click", function() {
      let a = se(t).$implicit, i = E(2);
      return oe(i.openMetricView(a.id));
    }), v(14), k(15, "aceTranslate"), p()();
  }
  if (r15 & 2) {
    let t = e.$implicit, n = E(2);
    de("students-exams-metric-card--active", n.isMetricActive(t.id)), c(6), w(t.label), c(2), w(t.value), c(), y("ngClass", t.iconClass), c(), y("ngClass", t.iconName), c(2), w(t.description), c(2), U(" ", O(15, 8, "Open"), " ");
  }
}
function Js(r15, e) {
  if (r15 & 1 && (h(0, "div", 16), q(1, Zs, 16, 10, "article", 17), p()), r15 & 2) {
    let t = E();
    c(), y("ngForOf", t.metricCards);
  }
}
function e0(r15, e) {
  r15 & 1 && (h(0, "div", 29), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "Loading exams..."), " "));
}
function t0(r15, e) {
  r15 & 1 && (h(0, "div", 30)(1, "div", 31), v(2), k(3, "aceTranslate"), p()()), r15 & 2 && (c(2), w(O(3, 1, "No exams match the current filters.")));
}
function n0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "div", 32)(1, "div", 33)(2, "div")(3, "div", 34), v(4), p(), h(5, "div", 35), v(6), p()(), h(7, "app-button", 36), k(8, "aceTranslate"), le("btnClick", function() {
      se(t);
      let a = E();
      return oe(a.closeMetricView());
    }), p()(), h(9, "div", 37)(10, "app-tablev2", 38), le("onViewClick", function(a) {
      se(t);
      let i = E();
      return oe(i.onView(a));
    }), p()()();
  }
  if (r15 & 2) {
    let t = E();
    c(4), w(t.caseViewLabel), c(2), U(" ", t.caseViewCountLabel, " "), c(), y("buttonText", O(8, 11, "Back")), c(3), y("tblHeader", t.tblHeader)("tblData", t.tblData)("rows", 10)("paginator", true)("canRefresh", false)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
  }
}
function r0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "article", 56)(1, "div", 57)(2, "div", 58)(3, "span", 59), z(4, "span", 60), v(5), p(), h(6, "div", 61)(7, "div", 62), v(8), p(), h(9, "div", 63), v(10), p()()()(), h(11, "div", 64)(12, "h3", 65), v(13), p(), h(14, "div", 66)(15, "span"), v(16), p()(), h(17, "div", 66)(18, "span"), v(19), p()(), h(20, "div", 67)(21, "div", 68), z(22, "i", 69), h(23, "span"), v(24), p()(), h(25, "div", 70), z(26, "i", 71), h(27, "span"), v(28), p()()(), z(29, "div", 72), h(30, "div", 73)(31, "div", 74)(32, "div", 75), z(33, "i", 76), h(34, "span"), v(35), k(36, "aceTranslate"), p()(), h(37, "div", 77)(38, "span"), v(39), p()()(), h(40, "div", 74)(41, "div", 75), z(42, "i", 76), h(43, "span"), v(44), k(45, "aceTranslate"), p()(), h(46, "div", 77)(47, "span"), v(48), p()()()()(), h(49, "div", 78)(50, "button", 79), le("click", function() {
      let a = se(t).$implicit, i = E(4);
      return oe(i.openExam(a, "all"));
    }), h(51, "span"), v(52), p(), z(53, "i", 80), p()()();
  }
  if (r15 & 2) {
    let t, n = e.$implicit, a = E(2).$implicit, i = E(2);
    c(3), y("ngClass", i.assessmentStateClass(n)), c(2), U(" ", i.assessmentStateLabel(n), " "), c(3), w(i.markLabel(n.assessment.type)), c(), y("ngClass", i.courseAccentClass(a.courseId)), c(), U(" ", (t = n.assessment.totalMarks) !== null && t !== void 0 ? t : "--", " "), c(3), w(i.assessmentDisplayName(n)), c(3), w(i.assessmentTypeLabel(n.assessment.type)), c(3), w(i.creatorName(n)), c(5), w(i.displayCardDate(n.assessment.type, n.assessment.scheduledStartAt, n.assessment.scheduledEndAt)), c(4), w(i.displayTimeRange(n.assessment.scheduledStartAt, n.assessment.scheduledEndAt)), c(7), w(O(36, 15, "First Marker")), c(4), w(i.localizedInstructorName(n.assessment.firstMarkerId, n.assessment.firstMarkerName, n.assessment.firstMarkerNameNative, n.assessment.instructorId, n.assessment.instructorName, n.assessment.instructorNameNative)), c(5), w(O(45, 17, "Second Marker")), c(4), w(i.localizedInstructorName(n.assessment.secondMarkerId, n.assessment.secondMarkerName, n.assessment.secondMarkerNameNative)), c(4), w(i.openAssessmentLabel(n.assessment.type));
  }
}
function a0(r15, e) {
  if (r15 & 1 && (h(0, "div", 50)(1, "div", 51)(2, "div", 52), z(3, "i", 53), h(4, "span"), v(5), p()()(), h(6, "div", 54), q(7, r0, 54, 19, "article", 55), p()()), r15 & 2) {
    let t = e.$implicit, n = E(3);
    c(3), qa(n.assessmentTypeIcon(t.key)), c(2), w(t.label), c(2), y("ngForOf", t.cards)("ngForTrackBy", n.trackByAssessment);
  }
}
function i0(r15, e) {
  if (r15 & 1 && (h(0, "section", 42)(1, "div", 43)(2, "div", 44)(3, "div", 45)(4, "div", 46), v(5), p()(), h(6, "div", 47)(7, "span", 48), v(8), p(), h(9, "span", 48), v(10), p(), h(11, "span", 48), v(12), p()()()(), q(13, a0, 8, 5, "div", 49), p()), r15 & 2) {
    let t = e.$implicit, n = E(2);
    c(2), de("students-exams-course-group__title-row--rtl", n.isArabic), c(3), w(t.courseName), c(), de("students-exams-card__meta-badges--rtl", n.isArabic), c(2), w(t.programName || "--"), c(2), w(t.stageName || "--"), c(2), w(t.subjectName || "--"), c(), y("ngForOf", n.cardTypeGroups(t.cards));
  }
}
function s0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 84), le("click", function() {
      let a = se(t).$implicit, i = E(3);
      return oe(i.goToPage(a));
    }), v(1), p();
  }
  if (r15 & 2) {
    let t = e.$implicit, n = E(3);
    de("students-exams-pagination__page--active", n.pageIndex + 1 === t), c(), U(" ", t, " ");
  }
}
function o0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "div", 81)(1, "button", 82), le("click", function() {
      se(t);
      let a = E(2);
      return oe(a.goToPage(a.pageIndex));
    }), v(2), k(3, "aceTranslate"), p(), q(4, s0, 2, 3, "button", 83), h(5, "button", 82), le("click", function() {
      se(t);
      let a = E(2);
      return oe(a.goToPage(a.pageIndex + 2));
    }), v(6), k(7, "aceTranslate"), p()();
  }
  if (r15 & 2) {
    let t = E(2);
    c(), y("disabled", t.pageIndex === 0), c(), U(" ", O(3, 5, "Prev"), " "), c(2), y("ngForOf", t.pageNumbers), c(), y("disabled", t.pageIndex + 1 === t.totalPages), c(), U(" ", O(7, 7, "Next"), " ");
  }
}
function l0(r15, e) {
  if (r15 & 1 && (h(0, "div", 39), q(1, i0, 14, 9, "section", 40)(2, o0, 8, 9, "div", 41), p()), r15 & 2) {
    let t = E();
    c(), y("ngForOf", t.groupedRows)("ngForTrackBy", t.trackByCourse), c(), y("ngIf", t.totalPages > 1);
  }
}
var on = class r2 {
  constructor(e, t, n, a, i, l) {
    this.studentExamsService = e;
    this.pageRefreshService = t;
    this.route = n;
    this.router = a;
    this.translationService = i;
    this.appLanguageService = l;
  }
  brandingTerms = Rt(Qe);
  destroy$ = new St();
  selectedLanguage = (localStorage.getItem("appLang") || "en").toLowerCase();
  rows = [];
  filteredRows = [];
  tblHeader = [];
  tblData = [];
  loading = false;
  errorMessage = null;
  activeCaseView = "all";
  pageSize = 12;
  pageIndex = 0;
  filters = { release: "", search: "" };
  ngOnInit() {
    this.initializeHeaders(), this.appLanguageService.selectedLanguage$.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.selectedLanguage = (e?.isoCode || this.selectedLanguage || "en").toLowerCase(), this.initializeHeaders(), this.refreshTable();
    }), this.route.queryParamMap.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.activeCaseView = this.parseCaseView(e.get("caseView")) ?? "all", this.refreshTable();
    }), this.pageRefreshService.onMenuRefresh("students-exams-list").pipe(Ve(this.destroy$)).subscribe(() => this.reloadPageData()), this.reloadPageData();
  }
  ngOnDestroy() {
    this.destroy$.next(), this.destroy$.complete();
  }
  get groupedRows() {
    let e = /* @__PURE__ */ new Map();
    return this.pagedAssessmentRows.forEach((t) => {
      let n = t.course?.id || t.assessment.courseId || "__unknown__", a = e.get(n);
      if (a) {
        a.cards.push(t);
        return;
      }
      e.set(n, { courseId: n, courseName: this.displayCourseName(t), programName: this.readCourseProgramName(t), stageName: this.displayStageName(t), subjectName: this.displaySubjectName(t), cards: [t] });
    }), Array.from(e.values()).map((t) => Ge(xe({}, t), { cards: [...t.cards].sort((n, a) => this.compareAssessmentsByMostRecent(n, a)) }));
  }
  get pagedAssessmentRows() {
    if (this.activeCaseView !== "all") return this.visibleAssessmentRows;
    let e = this.pageIndex * this.pageSize;
    return this.visibleAssessmentRows.slice(e, e + this.pageSize);
  }
  get totalPages() {
    return Math.max(Math.ceil(this.visibleAssessmentRows.length / this.pageSize), 1);
  }
  get pageNumbers() {
    let e = this.totalPages, t = this.pageIndex + 1, n = Math.max(1, t - 2), a = Math.min(e, n + 4), i = Math.max(1, a - 4);
    return Array.from({ length: a - i + 1 }, (l, m) => i + m);
  }
  get visibleAssessmentRows() {
    switch (this.activeCaseView) {
      case "submitted":
        return this.filteredRows.filter((e) => this.isSubmittedAssessment(e));
      case "needs_decision":
        return this.filteredRows.filter((e) => this.isNeedsDecisionAssessment(e));
      case "needs_publish":
        return this.filteredRows.filter((e) => this.isNeedsPublishAssessment(e));
      case "released":
        return this.filteredRows.filter((e) => this.isReleasedAssessment(e));
      case "pending":
        return this.filteredRows.filter((e) => this.isPendingAssessment(e));
      case "all":
      default:
        return this.filteredRows;
    }
  }
  get metricCards() {
    let e = this.metricsForAssessments(this.filteredRows);
    return [{ id: "needs_publish", label: this.translationService.translate("Pending Publish"), value: e.needsPublish, iconClass: "students-exams-metric-card__icon--orange", iconName: "mdi mdi-upload", description: this.translationService.translate("Assessments marked completed by Instructor and waiting for Admin to publish for learners to see.") }, { id: "submitted", label: this.translationService.translate("Pending Release"), value: e.needsRelease, iconClass: "students-exams-metric-card__icon--indigo", iconName: "mdi mdi-send", description: this.translationService.translate("Assessments that have final marker grade and are ready to be released for learner to see.") }, { id: "needs_decision", label: this.translationService.translate("Pending Decision"), value: e.needsDecision, iconClass: "students-exams-metric-card__icon--orange", iconName: "mdi mdi-gavel", description: this.translationService.translate("Assessments where Admin needs to decide between 1st marker and 2nd marker grading.") }, { id: "released", label: this.translationService.translate("Released"), value: e.released, iconClass: "students-exams-metric-card__icon--green", iconName: "mdi mdi-check-circle", description: this.translationService.translate("Assessments where all learner results have already been released.") }, { id: "pending", label: this.translationService.translate("Pending"), value: e.pending, iconClass: "students-exams-metric-card__icon--purple", iconName: "mdi mdi-timer-sand", description: this.translationService.translate("Assessments with missing submissions or marking still in progress.") }];
  }
  get caseViewLabel() {
    switch (this.activeCaseView) {
      case "submitted":
        return this.translationService.translate("Pending Release Assessments");
      case "needs_decision":
        return this.translationService.translate("Pending Decision Assessments");
      case "needs_publish":
        return this.translationService.translate("Pending Publish Assessments");
      case "released":
        return this.translationService.translate("Released Assessments");
      case "pending":
        return this.translationService.translate("Pending Assessments");
      case "all":
        return this.translationService.translate("All Assessments");
      default:
        return "";
    }
  }
  get caseViewCountLabel() {
    return `${this.translationService.translate("Showing")} ${this.visibleAssessmentRows.length} ${this.translationService.translate("of")} ${this.filteredRows.length} ${this.translationService.translate(this.filteredRows.length === 1 ? "assessment" : "assessments")}.`;
  }
  get pageTitle() {
    return this.translationService.translate("Assessments List");
  }
  get breadcrumbItems() {
    return [{ label: this.translationService.translate("Assessments List") }];
  }
  get isArabic() {
    return this.selectedLanguage === "ar";
  }
  cardTypeGroups(e) {
    return ["EXAM", "QUIZ", "ASSIGNMENT"].map((n) => ({ key: n, label: this.assessmentTypeLabel(n), cards: e.filter((a) => this.normalizedAssessmentType(a.assessment.type) === n).sort((a, i) => this.compareAssessmentsByMostRecent(a, i)) })).filter((n) => n.cards.length > 0);
  }
  load() {
    this.loading = true, this.errorMessage = null, this.studentExamsService.getExamSummaries().subscribe({ next: (e) => {
      this.rows = e.sort((t, n) => this.compareAssessmentsByMostRecent(t, n)), this.applyFilters(), this.loading = false;
    }, error: () => {
      this.rows = [], this.filteredRows = [], this.tblData = [], this.loading = false, this.errorMessage = this.translationService.translate("Failed to load exams.");
    } });
  }
  applyFilters() {
    let e = this.filters.search.trim().toLowerCase();
    this.filteredRows = this.rows.filter((t) => {
      let n = t.releasedCases === t.totalCases && t.totalCases > 0 ? "released" : "pending", a = !this.filters.release || n === this.filters.release, i = !e || [t.assessment.nameEn, t.assessment.nameNative, t.course?.courseNameEn, t.course?.courseNameNative, t.assessment.courseName, t.assessment.courseNameNative, t.course?.programmeStageNameEn, t.course?.programmeStageNameNative, t.course?.subjectNameEn, t.course?.subjectNameNative, t.assessment.firstMarkerName, t.assessment.firstMarkerNameNative, t.assessment.secondMarkerName, t.assessment.secondMarkerNameNative, t.assessment.instructorName, t.assessment.instructorNameNative].filter(Boolean).join(" ").toLowerCase().includes(e);
      return a && i;
    }), this.pageIndex = 0, this.refreshTable();
  }
  openExam(e, t = "all") {
    this.router.navigate(["/main/students-exams/list", e.assessment.id], { queryParams: { view: t === "all" ? null : t } });
  }
  openMetricView(e) {
    this.router.navigate(["/main/students-exams/list"], { queryParams: { caseView: e }, queryParamsHandling: "merge" });
  }
  closeMetricView() {
    this.router.navigate(["/main/students-exams/list"], { queryParams: { caseView: null }, queryParamsHandling: "merge" });
  }
  goToPage(e) {
    e < 1 || e > this.totalPages || (this.pageIndex = e - 1);
  }
  displayMarkerName(e, t) {
    return e?.trim() || t?.trim() || this.translationService.translate("Unassigned");
  }
  creatorName(e) {
    return this.localizedInstructorName(e.assessment.instructorId, e.assessment.instructorName, e.assessment.instructorNameNative, e.assessment.firstMarkerId, e.assessment.firstMarkerName, e.assessment.firstMarkerNameNative);
  }
  assessmentDisplayName(e) {
    return this.pickNameForSurface(e.assessment.nameEn, e.assessment.nameNative, e.assessment.nameEn || e.assessment.id || "--");
  }
  personName(e, t) {
    return e?.trim() || t?.trim() || this.translationService.translate("Unassigned");
  }
  localizedPersonName(e, t, n, a) {
    let i = this.readString(e, n), l = this.readString(t, a);
    return this.pickNameForSurface(i, l, this.translationService.translate("Unassigned"));
  }
  localizedInstructorName(e, t, n, a, i, l) {
    let m = this.readString(t, i, e, a), u = this.readString(n, l);
    return this.pickNameForSurface(m, u, this.translationService.translate("Unassigned"));
  }
  readCourseProgramName(e) {
    return this.pickNameForSurface(this.readString(e.course?.programNameEn), this.readString(e.course?.programNameNative), this.readString(e.course?.programId, "--"));
  }
  displayCourseName(e) {
    return this.pickNameForSurface(this.readString(e.course?.courseNameEn, e.assessment.courseName), this.readString(e.course?.courseNameNative, e.assessment.courseNameNative), this.readString(e.assessment.courseId, this.translationService.translate("Unassigned Course")));
  }
  displayStageName(e) {
    return this.pickNameForSurface(this.readString(e.course?.programmeStageNameEn), this.readString(e.course?.programmeStageNameNative), "--");
  }
  displaySubjectName(e) {
    return this.pickNameForSurface(this.readString(e.course?.subjectNameEn), this.readString(e.course?.subjectNameNative), "--");
  }
  pendingReleaseCount(e) {
    return Math.max(this.metricsFor(e).pending, 0);
  }
  needsDecisionCount(e) {
    return this.metricsFor(e).needsDecision;
  }
  trackByCourse(e, t) {
    return t.courseId;
  }
  trackByAssessment(e, t) {
    return t.assessment.id;
  }
  submittedCount(e) {
    return this.metricsFor(e).needsRelease;
  }
  isMetricActive(e) {
    return this.activeCaseView === e;
  }
  displayDateTime(e) {
    if (!e) return "--";
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? e : new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(t);
  }
  displayDateRange(e, t) {
    let n = this.parseDate(e), a = this.parseDate(t);
    if (!n && !a) return "--";
    if (n && a) {
      let i = n.getFullYear() === a.getFullYear(), l = new Intl.DateTimeFormat(this.dateLocale, xe({ day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true }, i ? {} : { year: "numeric" })), m = new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
      return `${l.format(n)} - ${m.format(a)}`;
    }
    return this.displayDateTime(e ?? t);
  }
  displayDateOnly(e, t) {
    let n = this.parseDate(e), a = this.parseDate(t);
    if (!n && !a) return "--";
    if (n && a) {
      let i = n.getFullYear() === a.getFullYear(), l = new Intl.DateTimeFormat(this.dateLocale, xe({ day: "2-digit", month: "short" }, i ? {} : { year: "numeric" })), m = new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric" });
      return `${l.format(n)} - ${m.format(a)}`;
    }
    return new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric" }).format(n ?? a);
  }
  displayCardDate(e, t, n) {
    let a = this.parseDate(t), i = this.parseDate(n);
    return e !== "ASSIGNMENT" && a && i && this.isSameCalendarDay(a, i) ? new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric" }).format(a) : this.displayDateOnly(t, n);
  }
  displayTimeRange(e, t) {
    let n = this.parseDate(e), a = this.parseDate(t);
    if (!n && !a) return "--";
    let i = new Intl.DateTimeFormat(this.dateLocale, { hour: "2-digit", minute: "2-digit", hour12: true });
    return n && a ? `${i.format(n)} - ${i.format(a)}` : i.format(n ?? a);
  }
  assessmentTypeLabel(e) {
    switch (this.normalizedAssessmentType(e)) {
      case "QUIZ":
        return this.translationService.translate("Quiz");
      case "ASSIGNMENT":
        return this.translationService.translate("Homework");
      case "EXAM":
      default:
        return this.translationService.translate("Exam");
    }
  }
  openAssessmentLabel(e) {
    return `${this.translationService.translate("Open")} ${this.assessmentTypeLabel(e)}`;
  }
  assessmentTypeIcon(e) {
    switch (this.normalizedAssessmentType(e)) {
      case "QUIZ":
        return "fa fa-files-o";
      case "ASSIGNMENT":
        return "fa fa-pencil-square-o";
      case "EXAM":
      default:
        return "fa fa-file-text-o";
    }
  }
  markLabel(e) {
    return this.normalizedAssessmentType(e) === "QUIZ" ? this.translationService.translate("Points") : this.translationService.translate("Total Mark");
  }
  courseAccentClass(e) {
    let t = ["students-exams-course-accent--blue", "students-exams-course-accent--green", "students-exams-course-accent--orange", "students-exams-course-accent--pink", "students-exams-course-accent--teal"], n = e || "", a = Array.from(n).reduce((i, l) => i + l.charCodeAt(0), 0);
    return t[a % t.length];
  }
  assessmentStateLabel(e) {
    return this.isNeedsPublishAssessment(e) ? this.translationService.translate("Pending Publish") : this.isReleasedAssessment(e) ? this.translationService.translate("Released") : this.isNeedsDecisionAssessment(e) ? this.translationService.translate("Pending Decision") : this.isNeedsReleaseAssessment(e) ? this.translationService.translate("Pending Release") : this.translationService.translate("Pending");
  }
  assessmentStateClass(e) {
    return this.isReleasedAssessment(e) ? "students-exams-card__state--success" : this.isNeedsDecisionAssessment(e) ? "students-exams-card__state--warning" : this.isNeedsPublishAssessment(e) ? "students-exams-card__state--danger" : this.isNeedsReleaseAssessment(e) ? "students-exams-card__state--info" : this.isPendingAssessment(e) ? "students-exams-card__state--neutral" : "students-exams-card__state--danger";
  }
  onView(e) {
    let t = e?.data ?? e;
    if (!t?.id) return;
    let n = this.visibleAssessmentRows.find((a) => a.assessment.id === t.id);
    n && this.openExam(n, "all");
  }
  pickNameForSurface(e, t, n = "--") {
    let a = (e ?? "").trim(), i = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? i || a || n : a || i || n;
  }
  reloadPageData() {
    this.studentExamsService.resetExamCaches(), this.load();
  }
  metricsFor(e) {
    return { total: e.totalCases, needsRelease: e.readyToReleaseCases, needsDecision: e.needsDecisionCases, needsPublish: this.isNeedsPublishAssessment(e) ? 1 : 0, released: e.releasedCases, pending: e.pendingCases };
  }
  metricsForAssessments(e) {
    return { total: e.length, needsRelease: e.filter((t) => this.isNeedsReleaseAssessment(t)).length, needsDecision: e.filter((t) => this.isNeedsDecisionAssessment(t)).length, needsPublish: e.filter((t) => this.isNeedsPublishAssessment(t)).length, released: e.filter((t) => this.isReleasedAssessment(t)).length, pending: e.filter((t) => this.isPendingAssessment(t)).length };
  }
  initializeHeaders() {
    this.tblHeader = [{ fieldName: "rowNumber", displayName: this.translationService.translate("No."), actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false }, { fieldName: "assessmentName", displayName: this.translationService.translate("Assessment"), actualName: "assessmentName", property: "assessmentName", canExport: true, canSort: true }, { fieldName: "assessmentType", displayName: this.translationService.translate("Type"), actualName: "assessmentType", property: "assessmentType", canExport: true, canSort: true }, { fieldName: "courseName", displayName: this.translationService.translate("Course"), actualName: "courseName", property: "courseName", canExport: true, canSort: true }, { fieldName: "stageSubject", displayName: this.translationService.translate("Stage / Subject"), actualName: "stageSubject", property: "stageSubject", canExport: true, canSort: true }, { fieldName: "markers", displayName: this.translationService.translate("Markers"), actualName: "markers", property: "markers", canExport: true, canSort: false }, { fieldName: "releaseSummary", displayName: this.translationService.translate("Release"), actualName: "releaseSummary", property: "releaseSummary", canExport: true, canSort: false }, { fieldName: "tblAction", displayName: this.translationService.translate("Action"), actualName: "tblAction", property: "tblAction", canExport: false, canSort: false, width: "10%" }];
  }
  refreshTable() {
    this.ensureValidPageIndex(), this.tblData = this.visibleAssessmentRows.map((e, t) => ({ id: e.assessment.id, rowNumber: t + 1, assessmentName: this.assessmentDisplayName(e), assessmentNameNative: e.assessment.nameNative || "-", assessmentType: this.assessmentTypeLabel(e.assessment.type), courseName: this.displayCourseName(e), stageSubject: [this.displayStageName(e), this.displaySubjectName(e)].join(" / "), markers: [`${this.translationService.translate("1st:")} ${this.localizedInstructorName(e.assessment.firstMarkerId, e.assessment.firstMarkerName, e.assessment.firstMarkerNameNative, e.assessment.instructorId, e.assessment.instructorName, e.assessment.instructorNameNative)}`, `${this.translationService.translate("2nd:")} ${this.localizedInstructorName(e.assessment.secondMarkerId, e.assessment.secondMarkerName, e.assessment.secondMarkerNameNative)}`].join(" | "), releaseSummary: `${this.metricsFor(e).released}/${this.metricsFor(e).total} ${this.translationService.translate("Released")}`, tblAction: true }));
  }
  isSubmittedAssessment(e) {
    return this.metricsFor(e).needsRelease > 0;
  }
  isNeedsReleaseAssessment(e) {
    return this.metricsFor(e).needsRelease > 0;
  }
  isNeedsDecisionAssessment(e) {
    return this.metricsFor(e).needsDecision > 0;
  }
  isNeedsPublishAssessment(e) {
    return (e.assessment.status ?? "").toUpperCase() === "COMPLETED";
  }
  isReleasedAssessment(e) {
    let t = this.metricsFor(e);
    return t.total > 0 && t.released === t.total;
  }
  isPendingAssessment(e) {
    return this.metricsFor(e).pending > 0;
  }
  parseCaseView(e) {
    switch (e) {
      case "all":
      case "submitted":
      case "needs_decision":
      case "needs_publish":
      case "released":
      case "pending":
        return e;
      default:
        return null;
    }
  }
  ensureValidPageIndex() {
    if (this.activeCaseView !== "all") {
      this.pageIndex = 0;
      return;
    }
    let e = this.visibleAssessmentRows.length, t = e > 0 ? Math.floor((e - 1) / this.pageSize) : 0;
    this.pageIndex > t && (this.pageIndex = t);
  }
  parseDate(e) {
    if (!e) return null;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? null : t;
  }
  readString(...e) {
    return e.map((n) => n?.trim() ?? "").find((n) => n.length > 0) ?? "";
  }
  get dateLocale() {
    switch (this.selectedLanguage) {
      case "ar":
        return "ar";
      case "de":
        return "de-DE";
      case "fr":
        return "fr-FR";
      case "en":
      default:
        return "en-GB";
    }
  }
  isSameCalendarDay(e, t) {
    return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
  }
  compareAssessmentsByMostRecent(e, t) {
    let n = this.assessmentSortTimestamp(t) - this.assessmentSortTimestamp(e);
    return n !== 0 ? n : (e.assessment.nameEn || "").localeCompare(t.assessment.nameEn || "");
  }
  assessmentSortTimestamp(e) {
    return this.parseDate(e.assessment.scheduledStartAt ?? e.assessment.scheduledEndAt ?? e.latestSubmittedAt ?? null)?.getTime() ?? 0;
  }
  normalizedAssessmentType(e) {
    let t = (e ?? "").toString().trim().toUpperCase();
    return t === "QUIZ" ? "QUIZ" : t === "ASSIGNMENT" || t === "HOMEWORK" ? "ASSIGNMENT" : "EXAM";
  }
  static \u0275fac = function(t) {
    return new (t || r2)(W(Lt), W(Qn), W(At), W(Tt), W(it), W(Dt));
  };
  static \u0275cmp = ze({ type: r2, selectors: [["app-exams-list"]], standalone: true, features: [Ue], decls: 16, vars: 8, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "students-exams-page", "ace-list-page"], [1, "students-exams-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "students-exams-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger mt-3", 4, "ngIf"], ["class", "students-exams-metrics mt-3", 4, "ngIf"], ["class", "text-center py-4 project-font mt-3", 4, "ngIf"], ["class", "card students-exams-empty mt-3", 4, "ngIf"], ["class", "students-exams-case-view mt-3", 4, "ngIf"], ["class", "students-exams-course-groups mt-3", 4, "ngIf"], [1, "alert", "alert-danger", "mt-3"], [1, "students-exams-metrics", "mt-3"], ["class", "students-exams-metric-card", 3, "students-exams-metric-card--active", 4, "ngFor", "ngForOf"], [1, "students-exams-metric-card"], [1, "students-exams-metric-card__content"], [1, "students-exams-metric-card__copy"], [1, "students-exams-metric-card__header"], [1, "students-exams-metric-card__headline"], [1, "students-exams-metric-card__label"], [1, "students-exams-metric-card__value"], [1, "students-exams-metric-card__icon", 3, "ngClass"], ["aria-hidden", "true", 3, "ngClass"], [1, "students-exams-metric-card__description"], ["type", "button", 1, "students-exams-metric-card__button", 3, "click"], [1, "text-center", "py-4", "project-font", "mt-3"], [1, "card", "students-exams-empty", "mt-3"], [1, "card-body", "text-muted"], [1, "students-exams-case-view", "mt-3"], [1, "students-exams-case-view__heading"], [1, "students-exams-case-table__title"], [1, "students-exams-case-table__subtitle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonFontawesomeIcon", "fa fa-arrow-left", 3, "btnClick", "buttonText"], [1, "card", "students-exams-case-table"], ["dataKey", "id", "tblToolbar", "v", 3, "onViewClick", "tblHeader", "tblData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort"], [1, "students-exams-course-groups", "mt-3"], ["class", "students-exams-course-group", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "students-exams-pagination", 4, "ngIf"], [1, "students-exams-course-group"], [1, "students-exams-course-group__header"], [1, "students-exams-course-group__title-row"], [1, "students-exams-course-group__title-wrap"], [1, "students-exams-course-group__title", 2, "margin-top", "50px !important"], [1, "students-exams-card__meta-badges"], [1, "students-exams-card__meta-badge"], ["class", "students-exams-type-group", 4, "ngFor", "ngForOf"], [1, "students-exams-type-group"], [1, "students-exams-type-group__header"], [1, "students-exams-type-group__title"], ["aria-hidden", "true"], [1, "students-exams-card-grid"], ["class", "students-exams-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "students-exams-card"], [1, "students-exams-card__header"], [1, "students-exams-card__topline"], [1, "students-exams-card__state", 3, "ngClass"], ["aria-hidden", "true", 1, "students-exams-card__state-dot"], [1, "students-exams-card__mark"], [1, "students-exams-card__mark-label"], [1, "students-exams-card__mark-value", 3, "ngClass"], [1, "students-exams-card__body"], [1, "students-exams-card__title"], [1, "students-exams-card__creator-name"], [1, "students-exams-card__schedule", 2, "padding-top", "10px !important", "padding-bottom", "10px !important"], [1, "students-exams-card__schedule-row"], ["aria-hidden", "true", 1, "fa", "fa-calendar"], [1, "students-exams-card__schedule-row", "students-exams-card__schedule-row--time"], ["aria-hidden", "true", 1, "fa", "fa-clock"], [1, "students-exams-card__divider"], [1, "students-exams-card__info-grid"], [1, "students-exams-card__info-item"], [1, "students-exams-card__info-label"], ["aria-hidden", "true", 1, "fa", "fa-user"], [1, "students-exams-card__info-value"], [1, "students-exams-card__footer"], ["type", "button", 1, "students-exams-card__button", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-arrow-right"], [1, "students-exams-pagination"], ["type", "button", 1, "students-exams-pagination__nav", 3, "click", "disabled"], ["type", "button", "class", "students-exams-pagination__page", 3, "students-exams-pagination__page--active", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "students-exams-pagination__page", 3, "click"]], template: function(t, n) {
    t & 1 && (h(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), p()(), h(8, "div", 7), z(9, "app-breadcrumb", 8), p()(), q(10, Xs, 2, 1, "div", 9)(11, Js, 2, 1, "div", 10)(12, e0, 3, 3, "div", 11)(13, t0, 4, 3, "div", 12)(14, n0, 11, 13, "div", 13)(15, l0, 3, 3, "div", 14), p()()()()), t & 2 && (c(7), w(n.pageTitle), c(2), y("items", n.breadcrumbItems), c(), y("ngIf", n.errorMessage), c(), y("ngIf", n.metricCards.length), c(), y("ngIf", n.loading && !n.groupedRows.length && !n.tblData.length), c(), y("ngIf", !n.loading && !n.groupedRows.length), c(), y("ngIf", n.activeCaseView !== "all" && (n.tblData.length || !n.loading)), c(), y("ngIf", n.activeCaseView === "all" && n.groupedRows.length));
  }, dependencies: [Fe, Ot, Pt, Et, It, st, ot, Nt, mi], styles: [`

.students-exams-page[_ngcontent-%COMP%] {
  padding: 1.5rem;
  zoom: 0.9;
}
@supports not (zoom: 1) {
  .students-exams-page[_ngcontent-%COMP%] {
    transform: scale(0.9);
    transform-origin: top left;
    width: 111.1111111111%;
  }
}
.students-exams-filters[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}
.students-exams-filters__search[_ngcontent-%COMP%] {
  width: min(100%, 420px);
}
.students-exams-filters__release[_ngcontent-%COMP%] {
  width: min(100%, 300px);
}
.students-exams-filters__search[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%], 
.students-exams-filters__release[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%] {
  margin-bottom: 0.45rem;
  color: #486581;
  font-weight: 600;
}
.students-exams-filters__search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], 
.students-exams-filters__release[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {
  min-height: 3rem;
  border-radius: 0.625rem;
  border: 1px solid #d9e2ec;
  box-shadow: none;
}
.students-exams-metrics[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.students-exams-metric-card[_ngcontent-%COMP%] {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 0.8rem;
  min-height: 218px;
  padding: 1rem 1rem 1.05rem;
  border: 1px solid #e6ecf7;
  border-radius: 0.3rem;
  background: #fff;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
}
.students-exams-metric-card--active[_ngcontent-%COMP%] {
  border-color: #4554ff;
  box-shadow: 0 14px 28px rgba(69, 84, 255, 0.14);
}
.students-exams-metric-card__content[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-height: 0;
}
.students-exams-metric-card__copy[_ngcontent-%COMP%] {
  min-width: 0;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  height: 100%;
}
.students-exams-metric-card__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}
.students-exams-metric-card__headline[_ngcontent-%COMP%] {
  min-width: 0;
  display: grid;
  grid-template-rows: 2.25rem 2.4rem;
  align-items: start;
}
.students-exams-metric-card__label[_ngcontent-%COMP%] {
  color: #737686;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.students-exams-metric-card__value[_ngcontent-%COMP%] {
  margin-top: 0;
  color: #191c1e;
  font-size: 1.85rem;
  font-weight: 700;
  line-height: 1;
  display: flex;
  align-items: flex-end;
}
.students-exams-metric-card__description[_ngcontent-%COMP%] {
  margin-top: 0.3rem;
  color: #64748b;
  font-size: 0.8rem;
  line-height: 1.35;
  min-height: 4.8rem;
  text-align: justify;
  text-align-last: left;
  text-wrap: pretty;
}
.students-exams-metric-card__icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  border-radius: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex: 0 0 auto;
}
.students-exams-metric-card__icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 1rem;
}
.students-exams-metric-card__icon--blue[_ngcontent-%COMP%] {
  background: #4554ff;
}
.students-exams-metric-card__icon--indigo[_ngcontent-%COMP%] {
  background: #3b82f6;
}
.students-exams-metric-card__icon--orange[_ngcontent-%COMP%] {
  background: #f59e0b;
}
.students-exams-metric-card__icon--green[_ngcontent-%COMP%] {
  background: #10b981;
}
.students-exams-metric-card__icon--purple[_ngcontent-%COMP%] {
  background: #8b5cf6;
}
.students-exams-metric-card__button[_ngcontent-%COMP%] {
  align-self: flex-start;
  margin-top: 0;
  min-width: 90px;
  padding: 0.55rem 0.9rem;
  border: 0;
  border-radius: 999px;
  background: rgba(51, 51, 255, 0.1);
  color: var(--color-primary, #3333ff);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.students-exams-course-groups[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}
.students-exams-pagination[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.students-exams-pagination__nav[_ngcontent-%COMP%], 
.students-exams-pagination__page[_ngcontent-%COMP%] {
  min-width: 2.25rem;
  height: 2.25rem;
  padding: 0 0.8rem;
  border: 1px solid #d9e2ec;
  border-radius: 0.6rem;
  background: #fff;
  color: #52606d;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1;
  transition:
    border-color 140ms ease,
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease;
}
.students-exams-pagination__nav[_ngcontent-%COMP%]:hover:not(:disabled), 
.students-exams-pagination__page[_ngcontent-%COMP%]:hover:not(.students-exams-pagination__page--active) {
  border-color: #bfd0ff;
  background: #f8faff;
  color: #2f43ff;
}
.students-exams-pagination__page--active[_ngcontent-%COMP%] {
  border-color: #2f43ff;
  background: #2f43ff;
  color: #fff;
  box-shadow: 0 8px 18px rgba(47, 67, 255, 0.2);
}
.students-exams-pagination__nav[_ngcontent-%COMP%]:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.students-exams-empty[_ngcontent-%COMP%] {
  border: 1px solid #e8edf5;
  border-radius: 0.875rem;
  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.05);
}
.students-exams-course-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}
.students-exams-case-table[_ngcontent-%COMP%] {
  border: 1px solid #e8edf5;
  border-radius: 0.875rem;
  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.05);
}
.students-exams-case-view[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.students-exams-case-view__heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
[_nghost-%COMP%]     app-button .btn.btn-success {
  min-height: 42px;
  border-radius: 0.625rem;
  font-weight: 600;
  min-width: 160px;
  padding: 0.55rem 1rem;
}
.students-exams-case-table__title[_ngcontent-%COMP%] {
  color: #334e68;
  font-size: 1rem;
  font-weight: 700;
}
.students-exams-case-table__subtitle[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.82rem;
}
.students-exams-case-table__name[_ngcontent-%COMP%] {
  color: #243b53;
  font-weight: 600;
}
.students-exams-case-table__subname[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.8rem;
}
.students-exams-case-table__status[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.32rem 0.62rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #4554ff;
  font-size: 0.72rem;
  font-weight: 700;
}
.students-exams-course-group__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.45rem;
}
.students-exams-course-group__title-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #2f43ff;
}
.students-exams-course-group__title-row--rtl[_ngcontent-%COMP%] {
  flex-direction: row;
}
.students-exams-course-group__title-wrap[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}
.students-exams-course-group__icon[_ngcontent-%COMP%] {
  color: #2f43ff;
  font-size: 1.15rem;
  flex: 0 0 auto;
}
.students-exams-course-group__title[_ngcontent-%COMP%] {
  color: #2f3e54;
  font-size: 25px;
  font-weight: 500;
  line-height: 1.2;
}
.students-exams-course-group__meta[_ngcontent-%COMP%], 
.students-exams-course-group__count[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.82rem;
}
.students-exams-course-group__meta[_ngcontent-%COMP%] {
  margin-top: 0.3rem;
  padding-left: 1.45rem;
}
.students-exams-type-group[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
.students-exams-type-group__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.85rem;
  flex-wrap: wrap;
}
.students-exams-type-group__title[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: #8b93a4;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.students-exams-type-group__title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.98rem;
}
.students-exams-card-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  justify-content: start;
  gap: 1rem 1.1rem;
}
.students-exams-card[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 315px;
  width: 100%;
  max-width: none;
  padding: 1.1rem 1.1rem 1rem;
  border: 1px solid #dce4f2;
  border-radius: 0.9rem;
  background: #fff;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    border-color 160ms ease;
}
.students-exams-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-1px);
  border-color: #c8d6f5;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.08);
}
.students-exams-card__header[_ngcontent-%COMP%] {
  display: block;
}
.students-exams-card__topline[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}
.students-exams-card__schedule[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  color: #7f8da3;
  font-size: 0.74rem !important;
  font-weight: 300 !important;
  line-height: 1.2;
  margin-top: 0.8rem;
  width: 100%;
  text-align: left;
}
.students-exams-card__schedule-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.28rem;
  width: 100%;
  font-size: 0.74rem !important;
  font-weight: 300 !important;
  text-align: left;
}
.students-exams-card__schedule[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #97a1b2;
  font-size: 0.68rem;
  width: auto;
  margin: 0;
  padding: 0;
  flex: 0 0 auto;
  line-height: 1;
  text-align: center;
}
.students-exams-card__schedule-row--time[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.68rem;
}
.students-exams-card__body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: stretch;
}
.students-exams-card__title[_ngcontent-%COMP%] {
  margin: 0;
  color: #3a4350;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.22;
  text-wrap: pretty;
}
.students-exams-card__meta-badges[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.45rem;
  flex: 0 0 auto;
  flex-wrap: wrap;
  margin-left: auto;
}
.students-exams-card__meta-badges--rtl[_ngcontent-%COMP%] {
  margin-left: 0;
  margin-right: auto;
  justify-content: flex-start;
}
.students-exams-card__meta-badge[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  min-height: 1.55rem;
  padding: 0.18rem 0.52rem;
  border: 1px solid #c8d0dc;
  border-radius: 999px;
  background: transparent;
  color: #7b8794;
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}
.students-exams-card__creator-name[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  color: #7f8a9b;
  font-size: 0.74rem;
  font-weight: 300;
  line-height: 1.25;
}
.students-exams-card__divider[_ngcontent-%COMP%] {
  width: 100%;
  height: 1px;
  margin: 0.35rem 0 0.2rem;
  background: #e3eaf4;
}
.students-exams-card__state[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  align-self: flex-start;
  padding: 0.34rem 0.62rem;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
}
.students-exams-card__state-dot[_ngcontent-%COMP%] {
  width: 0.35rem;
  height: 0.35rem;
  border-radius: 999px;
  background: currentColor;
  flex: 0 0 auto;
}
.students-exams-card__state--success[_ngcontent-%COMP%] {
  background: #eaf9f0;
  color: #22a35a;
}
.students-exams-card__state--warning[_ngcontent-%COMP%] {
  background: #fff3e7;
  color: #ef8d27;
}
.students-exams-card__state--info[_ngcontent-%COMP%] {
  background: #eef2ff;
  color: #3d4fff;
}
.students-exams-card__state--neutral[_ngcontent-%COMP%] {
  background: #f1f3f8;
  color: #7e8798;
}
.students-exams-card__state--danger[_ngcontent-%COMP%] {
  background: #fdecec;
  color: #e75a5a;
}
.students-exams-card__mark[_ngcontent-%COMP%] {
  text-align: right;
}
.students-exams-card__mark-label[_ngcontent-%COMP%] {
  color: #b0b7c4;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.students-exams-card__mark-value[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  font-size: 1.56rem;
  font-weight: 700;
  line-height: 1;
}
.students-exams-card__info-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
  margin-top: 0.15rem;
}
.students-exams-card__info-item[_ngcontent-%COMP%] {
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 118px) minmax(0, 1fr);
  gap: 0.85rem;
  align-items: center;
  width: 100%;
}
.students-exams-card__info-label[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #b0b7c4;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding-top: 0.18rem;
}
.students-exams-card__info-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #97a1b2;
  font-size: 0.64rem;
  width: 0.64rem;
  text-align: center;
}
.students-exams-card__info-value[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  max-width: 100%;
  color: #3e4654;
  font-size: 0.77rem;
  font-weight: 600;
  line-height: 1.35;
  text-align: right;
}
.students-exams-card__info-value[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #99a3b3;
  font-size: 0.84rem;
  flex: 0 0 auto;
}
.students-exams-card__info-value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.students-exams-card__info-value--muted[_ngcontent-%COMP%] {
  color: #687588;
}
.students-exams-card__info-value--accent[_ngcontent-%COMP%] {
  font-size: 1.1rem;
  font-weight: 700;
}
.students-exams-course-accent--blue[_ngcontent-%COMP%], 
.students-exams-course-accent--blue[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #2f43ff;
}
.students-exams-course-accent--green[_ngcontent-%COMP%], 
.students-exams-course-accent--green[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #17a34a;
}
.students-exams-course-accent--orange[_ngcontent-%COMP%], 
.students-exams-course-accent--orange[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #ea8a1a;
}
.students-exams-course-accent--pink[_ngcontent-%COMP%], 
.students-exams-course-accent--pink[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #d94680;
}
.students-exams-course-accent--teal[_ngcontent-%COMP%], 
.students-exams-course-accent--teal[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: #0f9fa8;
}
.students-exams-card__footer[_ngcontent-%COMP%] {
  display: block;
  margin-top: auto;
  padding-top: 0.2rem;
}
.students-exams-card__button[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 2.2rem;
  padding: 0.65rem 0.9rem;
  border: 0;
  border-radius: 0.45rem;
  background:
    linear-gradient(
      180deg,
      #2f43ff 0%,
      #2539f5 100%);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  box-shadow: 0 10px 24px rgba(47, 67, 255, 0.26);
  transition:
    transform 140ms ease,
    box-shadow 140ms ease,
    filter 140ms ease;
}
.students-exams-card__button[_ngcontent-%COMP%]:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px rgba(47, 67, 255, 0.3);
  filter: saturate(1.04);
}
.students-exams-card__button[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 0.74rem;
}
@media (max-width: 1399px) {
  .students-exams-card-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 991px) {
  .students-exams-card-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .students-exams-page[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .students-exams-course-group__title[_ngcontent-%COMP%] {
    font-size: 1.15rem;
  }
  .students-exams-card-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .students-exams-card__title[_ngcontent-%COMP%] {
    font-size: 1.16rem;
  }
  .students-exams-card[_ngcontent-%COMP%] {
    min-height: auto;
  }
  .students-exams-card__meta-badges[_ngcontent-%COMP%] {
    justify-content: flex-start;
    margin-left: 0;
  }
  .students-exams-card__info-item[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
  .students-exams-card__info-value[_ngcontent-%COMP%] {
    justify-content: flex-start;
    text-align: left;
  }
}`] });
};
var er = class r3 {
  constructor(e) {
    this.translationService = e;
  }
  card;
  assessmentTypeOverride = null;
  assessmentLabelOverride = null;
  courseLabelOverride = null;
  programLabelOverride = null;
  stageLabelOverride = null;
  subjectLabelOverride = null;
  open = new Ba();
  get assessmentLabel() {
    return this.assessmentLabelOverride?.trim() || this.card.examName?.trim() || "--";
  }
  get courseLabel() {
    return this.courseLabelOverride?.trim() || this.card.courseName?.trim() || this.translationService.translate("Unassigned Course");
  }
  get programLabel() {
    return this.programLabelOverride?.trim() || this.card.programName?.trim() || "--";
  }
  get stageLabel() {
    return this.stageLabelOverride?.trim() || this.card.stageName?.trim() || "--";
  }
  get subjectLabel() {
    return this.subjectLabelOverride?.trim() || this.card.subjectName?.trim() || "--";
  }
  get assessmentTypeLabel() {
    switch (this.normalizedAssessmentType) {
      case "QUIZ":
        return this.translationService.translate("Quiz");
      case "ASSIGNMENT":
        return this.translationService.translate("Homework");
      case "EXAM":
      default:
        return this.translationService.translate("Exam");
    }
  }
  get openAssessmentLabel() {
    return `${this.translationService.translate("Open")} ${this.assessmentTypeLabel}`;
  }
  get statusLabel() {
    switch (this.card.cardState) {
      case "NEEDS_DECISION":
        return this.translationService.translate("Needs Admin Decision");
      case "READY_TO_RELEASE":
        return this.translationService.translate("Ready to Release");
      case "RELEASED":
        return this.translationService.translate("Released");
      case "PENDING_MARKER_WORK":
      default:
        return this.translationService.translate("Pending Marker Work");
    }
  }
  get statusClass() {
    switch (this.card.cardState) {
      case "NEEDS_DECISION":
        return "exam-discrepancy-card__status--danger";
      case "READY_TO_RELEASE":
        return "exam-discrepancy-card__status--primary";
      case "RELEASED":
        return "exam-discrepancy-card__status--success";
      case "PENDING_MARKER_WORK":
      default:
        return "exam-discrepancy-card__status--warning";
    }
  }
  emitOpen() {
    this.open.emit(this.card);
  }
  get normalizedAssessmentType() {
    let e = (this.assessmentTypeOverride ?? this.card.type ?? "").toString().trim().toUpperCase();
    return e === "QUIZ" ? "QUIZ" : e === "ASSIGNMENT" || e === "HOMEWORK" ? "ASSIGNMENT" : "EXAM";
  }
  static \u0275fac = function(t) {
    return new (t || r3)(W(it));
  };
  static \u0275cmp = ze({ type: r3, selectors: [["app-exam-discrepancy-card"]], inputs: { card: "card", assessmentTypeOverride: "assessmentTypeOverride", assessmentLabelOverride: "assessmentLabelOverride", courseLabelOverride: "courseLabelOverride", programLabelOverride: "programLabelOverride", stageLabelOverride: "stageLabelOverride", subjectLabelOverride: "subjectLabelOverride" }, outputs: { open: "open" }, standalone: true, features: [Ue], decls: 42, vars: 21, consts: [[1, "exam-discrepancy-card"], [1, "exam-discrepancy-card__header"], [1, "exam-discrepancy-card__eyebrow"], [1, "exam-discrepancy-card__status", 3, "ngClass"], [1, "exam-discrepancy-card__status-dot"], [1, "exam-discrepancy-card__body"], [1, "exam-discrepancy-card__title"], [1, "exam-discrepancy-card__info"], [1, "exam-discrepancy-card__info-row"], [1, "exam-discrepancy-card__info-label"], [1, "exam-discrepancy-card__info-value"], [1, "exam-discrepancy-card__footer"], ["type", "button", 1, "exam-discrepancy-card__button", 3, "click"], ["aria-hidden", "true", 1, "exam-discrepancy-card__button-arrow"]], template: function(t, n) {
    t & 1 && (h(0, "article", 0)(1, "div", 1)(2, "div", 2), v(3), p(), h(4, "div", 3), z(5, "span", 4), h(6, "span"), v(7), p()()(), h(8, "div", 5)(9, "h3", 6), v(10), p(), h(11, "div", 7)(12, "div", 8)(13, "span", 9), v(14), k(15, "aceTranslate"), p(), h(16, "span", 10), v(17), p()(), h(18, "div", 8)(19, "span", 9), v(20), k(21, "aceTranslate"), p(), h(22, "span", 10), v(23), p()(), h(24, "div", 8)(25, "span", 9), v(26), k(27, "aceTranslate"), p(), h(28, "span", 10), v(29), p()(), h(30, "div", 8)(31, "span", 9), v(32), k(33, "aceTranslate"), p(), h(34, "span", 10), v(35), p()()()(), h(36, "div", 11)(37, "button", 12), le("click", function() {
      return n.emitOpen();
    }), h(38, "span"), v(39), p(), h(40, "span", 13), v(41, ">"), p()()()()), t & 2 && (c(3), w(n.assessmentTypeLabel), c(), y("ngClass", n.statusClass), c(3), w(n.statusLabel), c(3), w(n.assessmentLabel), c(4), w(O(15, 13, "Course")), c(3), w(n.courseLabel), c(3), w(O(21, 15, "Program")), c(3), w(n.programLabel), c(3), w(O(27, 17, "Stage")), c(3), w(n.stageLabel), c(3), w(O(33, 19, "Subject")), c(3), w(n.subjectLabel), c(4), w(n.openAssessmentLabel));
  }, dependencies: [Fe, Ot, ot], styles: [`

[_nghost-%COMP%] {
  display: block;
  height: 100%;
}
.exam-discrepancy-card[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  height: 100%;
  min-height: 100%;
  padding: 1rem;
  border: 1px solid #dbe4f0;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
  color: #0f172a;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}
.exam-discrepancy-card[_ngcontent-%COMP%]:hover {
  transform: translateY(-1px);
  border-color: #cedaeb;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08);
}
.exam-discrepancy-card__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.exam-discrepancy-card__eyebrow[_ngcontent-%COMP%] {
  padding: 0.24rem 0.42rem;
  border-radius: 0.3rem;
  border: 1px solid #d8e0ec;
  background: #f8fafc;
  color: #6b7b93;
  font-size: 0.58rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
.exam-discrepancy-card__status[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.32rem 0.56rem;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1;
}
.exam-discrepancy-card__status-dot[_ngcontent-%COMP%] {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 9999px;
  background: currentColor;
  flex: 0 0 auto;
}
.exam-discrepancy-card__status--danger[_ngcontent-%COMP%] {
  background: #ffecea;
  color: #ab0b1c;
}
.exam-discrepancy-card__status--primary[_ngcontent-%COMP%] {
  background: rgba(51, 51, 255, 0.12);
  color: var(--color-primary, #3333ff);
}
.exam-discrepancy-card__status--success[_ngcontent-%COMP%] {
  background: #e7f8f1;
  color: #006c49;
}
.exam-discrepancy-card__status--warning[_ngcontent-%COMP%] {
  background: #ffeceb;
  color: #c2410c;
}
.exam-discrepancy-card__title[_ngcontent-%COMP%] {
  margin: 0.35rem 0 20px;
  color: #3a4350;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.22;
  text-wrap: pretty;
}
.exam-discrepancy-card__info[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1rem;
  margin-top: 0.95rem;
}
.exam-discrepancy-card__info-row[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.24rem;
  min-width: 0;
}
.exam-discrepancy-card__info-label[_ngcontent-%COMP%] {
  color: #94a3b8;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.exam-discrepancy-card__info-value[_ngcontent-%COMP%] {
  color: #334e68;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  text-wrap: pretty;
}
.exam-discrepancy-card__stats[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.6rem;
  padding: 0.85rem 0;
  border-top: 1px solid #edf2f7;
  border-bottom: 1px solid #edf2f7;
}
.exam-discrepancy-card__stat[_ngcontent-%COMP%] {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.15rem 0.25rem;
}
.exam-discrepancy-card__stat-label[_ngcontent-%COMP%] {
  color: #94a3b8;
  font-size: 0.52rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: center;
}
.exam-discrepancy-card__stat-value[_ngcontent-%COMP%] {
  margin-top: 0.34rem;
  color: #111827;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.1;
}
.exam-discrepancy-card__footer[_ngcontent-%COMP%] {
  display: flex;
  width: 100%;
  margin-top: auto;
}
.exam-discrepancy-card__button[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  padding: 0.72rem 1rem;
  border: 0;
  border-radius: 0.72rem;
  background: #eef2ff;
  color: var(--color-primary, #3333ff);
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    transform 0.15s ease;
}
.exam-discrepancy-card__button[_ngcontent-%COMP%]:hover {
  background: #e2e8ff;
  color: #2424d6;
  transform: translateY(-1px);
}
.exam-discrepancy-card__button[_ngcontent-%COMP%]:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(51, 51, 255, 0.14);
}
.exam-discrepancy-card__button-arrow[_ngcontent-%COMP%] {
  font-size: 0.95rem;
}
@media (max-width: 1199.98px) {
  .exam-discrepancy-card__title[_ngcontent-%COMP%] {
    font-size: 1.08rem;
  }
}
@media (max-width: 767.98px) {
  .exam-discrepancy-card__info[_ngcontent-%COMP%], 
   .exam-discrepancy-card__stats[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
html[data-bs-theme=dark]   [_nghost-%COMP%] {
  --students-exams-surface-1: #121a2b;
  --students-exams-surface-2: #192235;
  --students-exams-surface-3: #212c43;
  --students-exams-border: #2d3954;
  --students-exams-text: #edf3ff;
  --students-exams-text-muted: #9aabc4;
  --students-exams-text-soft: #c9d5e8;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
  background: var(--students-exams-surface-2);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.28);
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card[_ngcontent-%COMP%]:hover {
  border-color: #48577a;
  box-shadow: 0 22px 40px rgba(0, 0, 0, 0.34);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__eyebrow[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__eyebrow[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
  background: var(--students-exams-surface-1);
  color: var(--students-exams-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__stat-value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__stat-value[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__info-value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__info-value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%] {
  color: var(--students-exams-text-soft);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__info-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__info-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__stat-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__stat-label[_ngcontent-%COMP%] {
  color: var(--students-exams-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__stats[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__stats[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-1);
  border: 1px solid var(--students-exams-border);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-discrepancy-card__button[_ngcontent-%COMP%]:hover {
  background: var(--students-exams-surface-3);
  color: var(--students-exams-text);
}`] });
};
var ln = class r4 {
  constructor(e, t, n, a, i, l) {
    this.http = e;
    this.userConfigService = t;
    this.learnerManagementService = n;
    this.instructorManagementService = a;
    this.courseManagementService = i;
    this.cohortManagementService = l;
  }
  notificationUrl = `${Qe.baseUrl.replace(/\/+$/, "")}/ace-common/api/notification/sendNotification`;
  headers = new Qa({ "Content-Type": "application/json", "x-app-var": "ace" });
  notifyGradeReleased(e, t) {
    let n = this.assessmentTypeLabel(t.assessmentType);
    return this.sendToLearners(t.assessmentId, e, "Your grade is now available", `Your grade for the ${n} "${t.assessmentName}" has been released and is now available to view.`);
  }
  notifyAssessmentPublished(e, t) {
    return this.courseManagementService.getCourseById(e).pipe(ke((n) => this.unwrapObject(n)), nt((n) => {
      if (!n) return tt(() => new Error("Course details were not found."));
      if ((n.requirementType ?? n.courseRequirement ?? "MANDATORY").toString().trim().toUpperCase() === "OPTIONAL") return this.courseManagementService.getEnrolledLearnerIdsByCourse(e);
      let i = n.cohortId?.trim();
      return i ? this.cohortManagementService.getCohortLearnersByCohortId(i).pipe(ke((l) => this.normalizeList(l).map((m) => m.learnerId))) : tt(() => new Error("The course has no cohort."));
    }), nt((n) => {
      let a = this.assessmentTypeLabel(t.assessmentType);
      return this.sendToLearners(t.assessmentId, n, `New ${a} published: ${t.assessmentName}`, `A new ${a}, "${t.assessmentName}", has been published. Log in to view the details.`);
    }));
  }
  notifyPublishedMarkerAssignments(e, t) {
    let n = e.filter((i, l, m) => !!i.instructorId?.trim() && m.findIndex((u) => u.role === i.role && u.instructorId.trim() === i.instructorId.trim()) === l);
    if (!n.length) return tt(() => new Error("No marker recipients were found."));
    let a = this.assessmentTypeLabel(t.assessmentType);
    return this.loadInstructorNotificationContext().pipe(nt(({ instructors: i, notifiedBy: l }) => Oe(n.map((m) => {
      let u = this.findInstructor(i, m.instructorId), f = m.role === "FIRST_MARKER" ? "first marker" : "second marker";
      return this.sendToInstructor(t.assessmentId, u, l, `${this.capitalize(a)} published: You are the ${f}`, `The ${a} "${t.assessmentName}" has been published. You are assigned as its ${f}.`);
    }))), ke(() => {
    }));
  }
  notifyAssessmentCreatorPublished(e, t) {
    if (!e?.trim()) return tt(() => new Error("No assessment creator was found."));
    let n = this.assessmentTypeLabel(t.assessmentType);
    return this.loadInstructorNotificationContext().pipe(nt(({ instructors: a, notifiedBy: i }) => this.sendToInstructor(t.assessmentId, this.findInstructor(a, e), i, `Your ${n} has been published`, `Your ${n} "${t.assessmentName}" has been published successfully.`)));
  }
  sendToLearners(e, t, n, a) {
    let i = this.uniqueNonBlank(t), l = e?.trim();
    return l ? i.length ? Oe({ learners: this.learnerManagementService.getLearners(0, 5e3), profile: this.userConfigService.getUserProfile().pipe(ye(() => ie(null))) }).pipe(ke(({ learners: m, profile: u }) => {
      let f = new Set(i), _ = this.normalizeList(m).filter((S) => !!S.id && f.has(S.id)), M = this.uniqueNonBlank(_.map((S) => S.userId));
      if (!M.length) throw new Error("No valid learner recipients were found.");
      return { referenceId: this.buildReferenceId(l), notifiedBy: this.resolveAdminName(u), sourceService: "Admin-Portal", notificationChannels: ["IN_APP"], toInAppId: M, subject: n, body: a, serviceType: "INFO", createdBy: "ADMIN" };
    }), nt((m) => this.http.post(this.notificationUrl, m, { headers: this.headers })), ke(() => {
    })) : tt(() => new Error("No learner recipients were found.")) : tt(() => new Error("No assessment reference was found."));
  }
  loadInstructorNotificationContext() {
    return Oe({ instructors: this.instructorManagementService.getInstructors(0, 5e3), profile: this.userConfigService.getUserProfile().pipe(ye(() => ie(null))) }).pipe(ke(({ instructors: e, profile: t }) => ({ instructors: this.normalizeList(e), notifiedBy: this.resolveAdminName(t) })));
  }
  sendToInstructor(e, t, n, a, i) {
    let l = e?.trim();
    if (!l) return tt(() => new Error("No assessment reference was found."));
    if (!t) return tt(() => new Error("The instructor recipient could not be resolved."));
    let m = this.uniqueNonBlank([t.userId]);
    if (!m.length) return tt(() => new Error("The instructor has no in-app identity."));
    let u = { referenceId: this.buildReferenceId(l), notifiedBy: n, sourceService: "Admin-Portal", notificationChannels: ["IN_APP"], toInAppId: m, subject: a, body: i, serviceType: "INFO", createdBy: "ADMIN" };
    return this.http.post(this.notificationUrl, u, { headers: this.headers }).pipe(ke(() => {
    }));
  }
  findInstructor(e, t) {
    let n = t.trim();
    return e.find((a) => [a.id, a.userId].some((i) => i?.trim() === n)) ?? null;
  }
  assessmentTypeLabel(e) {
    switch ((e ?? "").trim().toUpperCase()) {
      case "QUIZ":
        return "quiz";
      case "ASSIGNMENT":
      case "HOMEWORK":
        return "homework";
      case "EXAM":
      default:
        return "exam";
    }
  }
  capitalize(e) {
    return e && e.charAt(0).toUpperCase() + e.slice(1);
  }
  buildReferenceId(e) {
    let t = e.trim(), n = Math.floor(1e5 + Math.random() * 9e5);
    return `${t}_${n}`;
  }
  resolveAdminName(e) {
    let t = this.unwrapObject(e) ?? {}, n = this.readString(t.firstNameEn, t.firstName), a = this.readString(t.lastNameEn, t.lastName), i = [n, a].filter(Boolean).join(" ").trim();
    return this.readString(t.displayNameEn, t.displayName, i, t.userName, t.username, t.emailId, t.email, "ADMIN");
  }
  uniqueNonBlank(e) {
    return [...new Set(e.filter((t) => typeof t == "string" && t.trim().length > 0).map((t) => t.trim()))];
  }
  normalizeList(e) {
    if (Array.isArray(e)) return e;
    let t = e && typeof e == "object" ? e : null;
    if (!t) return [];
    if (Array.isArray(t.data)) return t.data;
    if (Array.isArray(t.content)) return t.content;
    let n = t.data;
    return n && typeof n == "object" && Array.isArray(n.content) ? n.content : [];
  }
  unwrapObject(e) {
    if (!e || typeof e != "object") return null;
    let t = e, n = t.data ?? t.content ?? t;
    return n && typeof n == "object" && !Array.isArray(n) ? n : null;
  }
  readString(...e) {
    for (let t of e) if (typeof t == "string" && t.trim()) return t.trim();
    return "";
  }
  static \u0275fac = function(t) {
    return new (t || r4)(Vt(Ka), Vt(Un), Vt(Kn), Vt(an), Vt(Wn), Vt(di));
  };
  static \u0275prov = za({ token: r4, factory: r4.\u0275fac, providedIn: "root" });
};
var Tr = (r15) => ({ label: r15 }), p0 = (r15, e) => [r15, e], h0 = (r15) => [r15];
function g0(r15, e) {
  if (r15 & 1) {
    let t = he();
    Pe(0), h(1, "div", 11)(2, "div", 12)(3, "span", 13), v(4), p()(), h(5, "div", 14)(6, "app-button", 15), k(7, "aceTranslate"), le("btnClick", function() {
      se(t);
      let a = E();
      return oe(a.goBack());
    }), p(), z(8, "app-breadcrumb", 16), k(9, "aceTranslate"), k(10, "aceTranslate"), p()(), Ee();
  }
  if (r15 & 2) {
    let t = E();
    c(4), w(t.pageTitle), c(2), y("buttonText", O(7, 3, "Back")), c(2), y("items", Va(13, p0, _n(9, Tr, O(9, 5, "Pending Release Assessments")), _n(11, Tr, O(10, 7, "Assessment Details"))));
  }
}
function f0(r15, e) {
  if (r15 & 1 && (h(0, "div", 11)(1, "div", 12)(2, "span", 13), v(3), p()(), h(4, "div", 14), z(5, "app-breadcrumb", 16), k(6, "aceTranslate"), p()()), r15 & 2) {
    let t = E();
    c(3), w(t.pageTitle), c(2), y("items", _n(6, h0, _n(4, Tr, O(6, 2, "Pending Release Assessments"))));
  }
}
function v0(r15, e) {
  if (r15 & 1 && (h(0, "div", 17), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.errorMessage);
  }
}
function x0(r15, e) {
  if (r15 & 1 && (h(0, "div", 18), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.successMessage);
  }
}
function b0(r15, e) {
  if (r15 & 1 && (h(0, "div", 19)(1, "div", 20), v(2), k(3, "aceTranslate"), k(4, "aceTranslate"), p()()), r15 & 2) {
    let t = E();
    c(2), U(" ", t.assessmentId ? O(3, 1, "Loading assessment discrepancy detail...") : O(4, 3, "Loading assessment discrepancy dashboard..."), " ");
  }
}
function _0(r15, e) {
  r15 & 1 && (h(0, "div", 19)(1, "div", 22)(2, "div", 23), v(3), k(4, "aceTranslate"), p()()()), r15 & 2 && (c(3), w(O(4, 1, "No assessments match the selected filter.")));
}
function y0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "app-exam-discrepancy-card", 33), le("open", function(a) {
      se(t);
      let i = E(4);
      return oe(i.openExam(a));
    }), p();
  }
  if (r15 & 2) {
    let t = e.$implicit, n = E(4);
    y("card", t)("assessmentTypeOverride", n.dashboardAssessmentType(t))("assessmentLabelOverride", n.dashboardAssessmentLabel(t))("courseLabelOverride", n.dashboardCourseLabel(t))("programLabelOverride", n.dashboardProgramLabel(t))("stageLabelOverride", n.dashboardStageLabel(t))("subjectLabelOverride", n.dashboardSubjectLabel(t));
  }
}
function C0(r15, e) {
  if (r15 & 1 && (h(0, "section", 26)(1, "div", 27)(2, "div")(3, "h2", 28), v(4), p(), h(5, "p", 29), v(6), p()(), h(7, "div", 30), v(8), p()(), h(9, "div", 31), q(10, y0, 1, 7, "app-exam-discrepancy-card", 32), p()()), r15 & 2) {
    let t = e.$implicit, n = E(3);
    c(4), w(t.title), c(2), w(t.subtitle), c(2), w(n.dashboardCountLabel(t.cards.length)), c(2), y("ngForOf", t.cards);
  }
}
function w0(r15, e) {
  if (r15 & 1 && (h(0, "div", 24), q(1, C0, 11, 4, "section", 25), p()), r15 & 2) {
    let t = E(2);
    c(), y("ngForOf", t.dashboardSections);
  }
}
function M0(r15, e) {
  if (r15 & 1 && (Pe(0), q(1, _0, 5, 3, "div", 9)(2, w0, 2, 1, "div", 21), Ee()), r15 & 2) {
    let t = E();
    c(), y("ngIf", !t.dashboardSections.length), c(), y("ngIf", t.dashboardSections.length);
  }
}
function S0(r15, e) {
  if (r15 & 1 && (h(0, "span"), z(1, "i", 66), v(2), k(3, "aceTranslate"), p()), r15 & 2) {
    let t = E(3);
    c(2), Ze(" ", O(3, 2, "Stage:"), " ", t.detailStageLabel(), "");
  }
}
function k0(r15, e) {
  r15 & 1 && (h(0, "span", 67), v(1, "|"), p());
}
function O0(r15, e) {
  if (r15 & 1 && (h(0, "span"), z(1, "i", 68), v(2), k(3, "aceTranslate"), p()), r15 & 2) {
    let t = E(3);
    c(2), Ze(" ", O(3, 2, "Subject:"), " ", t.detailSubjectLabel(), "");
  }
}
function P0(r15, e) {
  if (r15 & 1 && (h(0, "div", 64), q(1, S0, 4, 4, "span", 10)(2, k0, 2, 0, "span", 65)(3, O0, 4, 4, "span", 10), p()), r15 & 2) {
    let t = E(2);
    c(), y("ngIf", t.detailStageLabel() !== "--"), c(), y("ngIf", t.detailStageLabel() !== "--" && t.detailSubjectLabel() !== "--"), c(), y("ngIf", t.detailSubjectLabel() !== "--");
  }
}
function E0(r15, e) {
  if (r15 & 1 && (h(0, "div", 69), v(1), k(2, "aceTranslate"), p()), r15 & 2) {
    let t = E(2);
    c(), Ze(" ", O(2, 2, "Blocked because"), " ", t.releaseAllBlockerLabel(), " ");
  }
}
function I0(r15, e) {
  r15 & 1 && (h(0, "div", 70), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "No learner submissions match the current view."), " "));
}
function A0(r15, e) {
  if (r15 & 1 && (h(0, "div", 97), v(1), p()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), w(n.learnerSecondaryName(t));
  }
}
function T0(r15, e) {
  r15 & 1 && (h(0, "div", 98), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Cheating attempt detected")));
}
function N0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 99), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.openAttemptReview(a, "FIRST_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  r15 & 2 && (c(), U(" ", O(2, 1, "View Correction"), " "));
}
function D0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 99), le("click", function() {
      se(t);
      let a = E(2).$implicit, i = E(3);
      return oe(i.openAttemptReview(a, "SECOND_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  r15 & 2 && (c(), U(" ", O(2, 1, "View Correction"), " "));
}
function R0(r15, e) {
  if (r15 & 1 && (Pe(0), h(1, "div", 83), v(2), p(), h(3, "div", 83), v(4), k(5, "aceTranslate"), p(), h(6, "div", 84), v(7), p(), h(8, "div", 84), v(9), k(10, "date"), p(), h(11, "div", 89)(12, "span", 90), v(13), p()(), q(14, D0, 3, 3, "button", 91), Ee()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(2), w(n.reviewMarkerLabel(t, "SECOND_MARKER")), c(2), Ze("", O(5, 13, "Score"), " ", n.scoreWithPercentage(t.secondReview.score), ""), c(3), w(t.secondReview.submitted ? n.outcomeLabel(t.secondReview.passed) : "--"), c(2), w(t.secondReview.gradedAt ? yn(10, 15, t.secondReview.gradedAt, "short") : "--"), c(3), de("text-bg-danger", t.secondReview.submitted && t.secondReview.passed === false)("text-bg-success", t.secondReview.submitted && t.secondReview.passed === true)("text-bg-secondary", !t.secondReview.submitted), c(), U(" ", t.secondReview.submitted ? n.outcomeLabel(t.secondReview.passed) : n.secondReviewStateLabel(t), " "), c(), y("ngIf", n.hasReviewDetails(t.secondReview));
  }
}
function L0(r15, e) {
  r15 & 1 && (h(0, "span", 100), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "Not Needed"), " "));
}
function z0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 101), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.select(a, "FIRST_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  if (r15 & 2) {
    let t = E(4);
    y("disabled", t.actionBusy), c(), U(" ", O(2, 2, "Choose First Marker"), " ");
  }
}
function F0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 101), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.select(a, "SECOND_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  if (r15 & 2) {
    let t = E(4);
    y("disabled", t.actionBusy), c(), U(" ", O(2, 2, "Choose Second Marker"), " ");
  }
}
function B0(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 102), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.release(a));
    }), v(1), k(2, "aceTranslate"), p();
  }
  if (r15 & 2) {
    let t = E(4);
    y("disabled", t.actionBusy), c(), U(" ", O(2, 2, "Release"), " ");
  }
}
function q0(r15, e) {
  if (r15 & 1 && (Pe(0), h(1, "tr")(2, "td", 75)(3, "div", 76)(4, "div", 77), v(5), p(), h(6, "div", 78)(7, "div", 79), v(8), p(), q(9, A0, 2, 1, "div", 80)(10, T0, 3, 3, "div", 81), p()()(), h(11, "td", 82)(12, "div", 83), v(13), k(14, "date"), p(), h(15, "div", 84), v(16), k(17, "date"), p()(), h(18, "td", 85)(19, "span", 86), v(20), p()(), h(21, "td", 87)(22, "div", 88)(23, "div", 83), v(24), p(), h(25, "div", 83), v(26), k(27, "aceTranslate"), p(), h(28, "div", 84), v(29), p(), h(30, "div", 84), v(31), k(32, "date"), p(), h(33, "div", 89)(34, "span", 90), v(35), k(36, "aceTranslate"), p()(), q(37, N0, 3, 3, "button", 91), p()(), h(38, "td", 87)(39, "div", 88), q(40, R0, 15, 18, "ng-container", 6)(41, L0, 3, 3, "ng-template", null, 1, at), p()(), h(43, "td", 92)(44, "div", 88)(45, "div", 83), v(46), p(), h(47, "div", 84), v(48), p()()(), h(49, "td", 93)(50, "div", 94), q(51, z0, 3, 4, "button", 95)(52, F0, 3, 4, "button", 95)(53, B0, 3, 4, "button", 96), p()()(), Ee()), r15 & 2) {
    let t = e.$implicit, n = rt(42), a = E(3);
    c(5), U(" ", (t.learnerNameEn || "U").slice(0, 2).toUpperCase(), " "), c(3), w(a.learnerPrimaryName(t)), c(), y("ngIf", a.learnerSecondaryName(t)), c(), y("ngIf", t.cheated), c(3), w(t.submittedAt ? yn(14, 28, t.submittedAt, "dd MMM yyyy") : "--"), c(3), w(t.submittedAt ? yn(17, 31, t.submittedAt, "shortTime") : ""), c(3), y("ngClass", a.badgeClassForAction(t.adminActionState)), c(), U(" ", a.actionStateLabel(t.adminActionState), " "), c(4), w(a.reviewMarkerLabel(t, "FIRST_MARKER")), c(2), Ze("", O(27, 34, "Score"), " ", a.scoreWithPercentage(t.firstReview.score), ""), c(3), w(a.outcomeLabel(t.firstReview.passed)), c(2), w(t.firstReview.gradedAt ? yn(32, 36, t.firstReview.gradedAt, "short") : "--"), c(3), de("text-bg-danger", t.firstReview.submitted && t.firstReview.passed === false)("text-bg-success", t.firstReview.submitted && t.firstReview.passed === true)("text-bg-secondary", !t.firstReview.submitted), c(), U(" ", t.firstReview.submitted ? a.outcomeLabel(t.firstReview.passed) : O(36, 39, "Pending"), " "), c(2), y("ngIf", a.hasReviewDetails(t.firstReview)), c(3), y("ngIf", !a.isSecondReviewNotNeeded(t))("ngIfElse", n), c(6), w(a.displayOfficialResult(t)), c(2), w(a.officialResultLabel(t)), c(3), y("ngIf", a.canChooseFirstMarkerAction(t)), c(), y("ngIf", a.canChooseSecondMarkerAction(t)), c(), y("ngIf", a.canRelease(t));
  }
}
function G0(r15, e) {
  if (r15 & 1 && (Pe(0), h(1, "div", 71)(2, "div", 72)(3, "table", 73)(4, "thead")(5, "tr")(6, "th"), v(7), k(8, "aceTranslate"), p(), h(9, "th"), v(10), k(11, "aceTranslate"), p(), h(12, "th"), v(13), k(14, "aceTranslate"), p(), h(15, "th"), v(16), k(17, "aceTranslate"), p(), h(18, "th"), v(19), k(20, "aceTranslate"), p(), h(21, "th"), v(22), k(23, "aceTranslate"), p(), h(24, "th", 74), v(25), k(26, "aceTranslate"), p()()(), h(27, "tbody"), q(28, q0, 54, 41, "ng-container", 62), p()()()(), Ee()), r15 & 2) {
    let t = e.$implicit, n = E(2);
    c(7), w(O(8, 9, "Learner")), c(3), w(O(11, 11, "Submitted")), c(3), w(O(14, 13, "Workflow")), c(3), w(O(17, 15, "First Review")), c(3), w(O(20, 17, "Second Review")), c(3), w(O(23, 19, "Official Result")), c(3), w(O(26, 21, "Actions")), c(3), y("ngForOf", t.rows)("ngForTrackBy", n.trackByLearnerRow);
  }
}
function $0(r15, e) {
  if (r15 & 1 && (h(0, "div", 103), v(1), p()), r15 & 2) {
    let t = E(2);
    c(), U(" ", t.actionableLearnerCountLabel, " ");
  }
}
function H0(r15, e) {
  if (r15 & 1) {
    let t = he();
    Pe(0), h(1, "div", 34)(2, "div", 22)(3, "div", 35)(4, "div", 36)(5, "div", 37), v(6), k(7, "aceTranslate"), p(), h(8, "h2", 38), v(9), p(), h(10, "div", 39), v(11), k(12, "aceTranslate"), p(), q(13, P0, 4, 3, "div", 40), p(), h(14, "div", 41)(15, "div", 42)(16, "app-button", 43), k(17, "aceTranslate"), le("btnClick", function() {
      se(t);
      let a = E();
      return oe(a.releaseAll());
    }), p(), q(18, E0, 3, 4, "div", 44), p()()(), h(19, "div", 45)(20, "div", 46)(21, "div", 47), z(22, "i", 48), p(), h(23, "div", 49)(24, "div", 50), v(25), k(26, "aceTranslate"), p(), h(27, "div", 51), v(28), p()()(), h(29, "div", 46)(30, "div", 52), z(31, "i", 48), p(), h(32, "div", 49)(33, "div", 50), v(34), k(35, "aceTranslate"), p(), h(36, "div", 51), v(37), p()()()()()(), h(38, "div", 53)(39, "div", 22)(40, "div", 54)(41, "div", 55)(42, "h3", 56), v(43), k(44, "aceTranslate"), p(), h(45, "span", 57), v(46), p()(), h(47, "div", 58), z(48, "i", 59), h(49, "input", 60), k(50, "aceTranslate"), rn("ngModelChange", function(a) {
      se(t);
      let i = E();
      return nn(i.learnerSearch, a) || (i.learnerSearch = a), oe(a);
    }), p()()(), q(51, I0, 3, 3, "div", 61)(52, G0, 29, 23, "ng-container", 62)(53, $0, 2, 1, "div", 63), p()(), Ee();
  }
  if (r15 & 2) {
    let t = E();
    c(6), w(O(7, 20, "Assessment")), c(3), w(t.detailAssessmentLabel()), c(2), Ze("", O(12, 22, "Course:"), " ", t.detailCourseLabel(), ""), c(2), y("ngIf", t.detailStageLabel() !== "--" || t.detailSubjectLabel() !== "--"), c(3), y("buttonText", O(17, 24, "Release All"))("disabled", !t.canReleaseAllResults), c(2), y("ngIf", t.detail && !t.detail.canReleaseAll && t.detail.releaseAllBlockers.length), c(7), w(O(26, 26, "First Marker")), c(3), w(t.detailFirstMarkerLabel()), c(6), w(O(35, 28, "Second Marker")), c(3), w(t.detailSecondMarkerLabel()), c(6), w(O(44, 30, "Learner submissions")), c(3), w(t.actionableLearnerCount), c(3), y("placeholder", O(50, 32, "Search learners...")), tn("ngModel", t.learnerSearch), c(2), y("ngIf", !t.actionableLearnerSections.length), c(), y("ngForOf", t.actionableLearnerSections)("ngForTrackBy", t.trackByLearnerSection), c(), y("ngIf", t.actionableLearnerSections.length);
  }
}
var Ut = class r5 {
  constructor(e, t, n, a, i, l, m, u, f, _, M, S) {
    this.studentExamsService = e;
    this.userConfigService = t;
    this.tokenStorageService = n;
    this.cookieService = a;
    this.pageRefreshService = i;
    this.route = l;
    this.router = m;
    this.instructorManagementService = u;
    this.assessmentNotificationService = f;
    this.dialogService = _;
    this.translationService = M;
    this.appLanguageService = S;
  }
  brandingTerms = Rt(Qe);
  destroy$ = new St();
  selectedLanguage = (localStorage.getItem("appLang") || "en").toLowerCase();
  notSubmittedLearnerTab = "NOT_SUBMITTED";
  actionableDashboardStates = ["NEEDS_DECISION", "READY_TO_RELEASE"];
  dashboardSearch = "";
  dashboardFilter = "";
  filterOptions = [{ id: "submitted", label: "Submitted", group: "submission" }, { id: "not_submitted", label: "Not Submitted", group: "submission" }, { id: "released", label: "Released", group: "release" }, { id: "not_released", label: "Not Released", group: "release" }, { id: "needs_decision", label: "Needs Decision", group: "workflow" }, { id: "ready_to_release", label: "Ready to Release", group: "workflow" }, { id: "pending_marker_work", label: "Pending Marker Work", group: "workflow" }, { id: "first_review_graded", label: "First Review Graded", group: "firstReview" }, { id: "first_review_pending", label: "First Review Pending", group: "firstReview" }, { id: "second_review_graded", label: "Second Review Graded", group: "secondReview" }, { id: "second_review_pending", label: "Second Review Pending", group: "secondReview" }, { id: "second_review_not_needed", label: "Second Review Not Needed", group: "secondReview" }];
  dashboard = [];
  detail = null;
  loading = false;
  errorMessage = null;
  successMessage = null;
  actionBusy = false;
  assessmentId = null;
  expandedLearnerIds = /* @__PURE__ */ new Set();
  activeReviewPanels = /* @__PURE__ */ new Map();
  pendingLearners = [];
  pendingLearnerLabel = "";
  pendingLearnersLoading = false;
  activeLearnerTab = "RELEASED";
  learnerSearch = "";
  filtersOpen = false;
  activeFilterIds = [];
  dashboardDefinitionCourses = /* @__PURE__ */ new Map();
  dashboardAssessmentDetails = /* @__PURE__ */ new Map();
  instructorById = /* @__PURE__ */ new Map();
  userProfile = null;
  userProfileLoaded = false;
  resolvedAdminId = "";
  ngOnInit() {
    this.appLanguageService.selectedLanguage$.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.selectedLanguage = (e?.isoCode || this.selectedLanguage || "en").toLowerCase(), this.pendingLearnerLabel = this.translationService.translate("Learners not attempted yet");
    }), this.loadCurrentUserProfile(), this.route.paramMap.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.assessmentId = e.get("assessmentId"), this.expandedLearnerIds.clear(), this.activeReviewPanels.clear(), this.activeLearnerTab = "RELEASED", this.learnerSearch = "", this.activeFilterIds = [], this.load();
    }), this.pageRefreshService.onMenuRefresh("students-exams-discrepancies").pipe(Ve(this.destroy$)).subscribe(() => this.reloadPageData());
  }
  ngOnDestroy() {
    this.destroy$.next(), this.destroy$.complete();
  }
  get learnerSections() {
    let e = this.detail?.learners ?? [];
    return [{ key: "RELEASED", title: this.translationService.translate("Released"), subtitle: this.translationService.translate("Official result has already been released."), rows: e.filter((n) => n.adminActionState === "RELEASED") }, { key: "NEEDS_DECISION", title: this.translationService.translate("Needs Decision"), subtitle: this.translationService.translate("Grades differ between both markers. Admin must choose the official result."), rows: e.filter((n) => n.adminActionState === "NEEDS_DECISION") }, { key: "READY_TO_RELEASE", title: this.translationService.translate("Ready to Release"), subtitle: this.translationService.translate("Official result is finalized and can now be released to learners."), rows: e.filter((n) => n.adminActionState === "READY_TO_RELEASE") }, { key: "PENDING_MARKER_WORK", title: this.translationService.translate("Pending Marker Work"), subtitle: this.translationService.translate("Still waiting for first or second marker review before admin can act."), rows: e.filter((n) => n.adminActionState === "PENDING_MARKER_WORK") }].filter((n) => n.rows.length > 0);
  }
  get filteredLearnerSections() {
    let e = this.learnerSections.map((n) => Ge(xe({}, n), { rows: n.rows.filter((a) => this.matchesActiveFilters(a)) })).filter((n) => n.rows.length > 0), t = this.learnerSearch.trim().toLowerCase();
    return t ? e.map((n) => Ge(xe({}, n), { rows: n.rows.filter((a) => [a.learnerNameEn, a.learnerNameNative, this.reviewMarkerLabel(a, "FIRST_MARKER"), this.reviewMarkerLabel(a, "SECOND_MARKER")].filter(Boolean).join(" ").toLowerCase().includes(t)) })).filter((n) => n.rows.length > 0) : e;
  }
  get actionableLearnerSections() {
    return this.filteredLearnerSections.filter((e) => e.key === "NEEDS_DECISION" || e.key === "READY_TO_RELEASE");
  }
  get actionableLearnerCount() {
    return this.actionableLearnerSections.reduce((e, t) => e + t.rows.length, 0);
  }
  get actionableLearnerCountLabel() {
    return `${this.translationService.translate("Showing")} ${this.actionableLearnerCount} ${this.translationService.translate(this.actionableLearnerCount === 1 ? "actionable learner" : "actionable learners")}`;
  }
  dashboardCountLabel(e) {
    return `${e} ${this.translationService.translate(e === 1 ? "assessment" : "assessments")}`;
  }
  get pageTitle() {
    return this.translationService.translate("Pending Release Assessments");
  }
  get filteredPendingLearnerNames() {
    let e = this.learnerSearch.trim().toLowerCase(), t = this.pendingLearners.map((n) => this.pendingLearnerDisplayName(n)).filter((n) => !!n && n !== "--");
    return e ? t.filter((n) => n.toLowerCase().includes(e)) : t;
  }
  get filteredDashboard() {
    let e = this.dashboardSearch.trim().toLowerCase();
    return this.dashboard.filter((t) => {
      let n = this.actionableDashboardStates.includes(t.cardState), a = !this.dashboardFilter || t.cardState === this.dashboardFilter, i = !e || [t.examName, t.courseName, t.subjectName, t.stageName, t.programName].filter(Boolean).join(" ").toLowerCase().includes(e);
      return n && a && i;
    });
  }
  get groupedDashboard() {
    let e = /* @__PURE__ */ new Map();
    return this.filteredDashboard.forEach((t) => {
      let n = t.courseId || "__unknown__", a = this.dashboardDefinitionCourse(t), i = this.dashboardCourseLabel(t, a), l = e.get(n);
      if (l) {
        l.cards.push(t);
        return;
      }
      e.set(n, { courseId: n, courseName: i, programName: this.readCourseProgramName(t, a), stageName: this.dashboardStageLabel(t), subjectName: this.dashboardSubjectLabel(t), cards: [t] });
    }), Array.from(e.values()).map((t) => Ge(xe({}, t), { cards: [...t.cards].sort((n, a) => this.compareDashboardCardsByMostRecent(n, a)) })).sort((t, n) => t.courseName.localeCompare(n.courseName));
  }
  get dashboardSections() {
    return [{ key: "NEEDS_DECISION", title: this.translationService.translate("Needs Decision"), subtitle: "", cards: this.filteredDashboard.filter((t) => t.cardState === "NEEDS_DECISION") }, { key: "READY_TO_RELEASE", title: this.translationService.translate("Ready to Release"), subtitle: "", cards: this.filteredDashboard.filter((t) => t.cardState === "READY_TO_RELEASE") }].map((t) => Ge(xe({}, t), { cards: [...t.cards].sort((n, a) => this.compareDashboardCardsByMostRecent(n, a)) })).filter((t) => t.cards.length > 0);
  }
  get visibleLearnerSections() {
    return this.activeLearnerTab === this.notSubmittedLearnerTab ? [] : this.filteredLearnerSections.filter((t) => t.key === this.activeLearnerTab).filter((t) => t.rows.length > 0);
  }
  get visibleLearnerCount() {
    return this.activeLearnerTab === this.notSubmittedLearnerTab ? this.filteredPendingLearnerNames.length : this.visibleLearnerSections.reduce((e, t) => e + t.rows.length, 0);
  }
  get allLearnerCount() {
    return this.detail?.learners?.length ?? 0;
  }
  get canReleaseAllResults() {
    return !!this.detail?.canReleaseAll && (this.detail?.readyToReleaseCount ?? 0) > 0 && !this.actionBusy;
  }
  load() {
    if (this.loading = true, this.errorMessage = null, this.successMessage = null, this.assessmentId) {
      this.studentExamsService.getDiscrepancyDetail(this.assessmentId).subscribe({ next: (e) => {
        this.detail = e, this.pendingLearnerLabel = this.pendingLearnerLabelFor(e), this.pendingLearners = e.pendingLearners ?? [], this.dashboard = [], this.activeLearnerTab = this.resolveInitialLearnerTab(e), this.pendingLearnersLoading = false, this.loading = false;
      }, error: () => {
        this.dashboard = [], this.detail = null, this.resetPendingLearners(), this.loading = false, this.errorMessage = this.translationService.translate("Failed to load exam discrepancy detail.");
      } });
      return;
    }
    Oe({ dashboard: this.studentExamsService.getDiscrepancyDashboard(), definitions: this.studentExamsService.getExamDefinitions(), instructors: this.instructorManagementService.getInstructors(0, 1e3).pipe(ke((e) => this.normalizeInstructorList(e)), ye(() => ie([]))) }).subscribe({ next: ({ dashboard: e, definitions: t, instructors: n }) => {
      this.indexInstructors(n), this.dashboard = e, this.detail = null, this.resetPendingLearners(), this.dashboardAssessmentDetails.clear(), this.dashboardDefinitionCourses.clear(), t.forEach(({ assessment: a }) => {
        this.dashboardAssessmentDetails.set(a.id, a);
      }), t.forEach(({ assessment: a, course: i }) => {
        this.dashboardDefinitionCourses.set(a.id, i ?? null);
      }), this.loading = false;
    }, error: () => {
      this.dashboard = [], this.detail = null, this.resetPendingLearners(), this.dashboardDefinitionCourses.clear(), this.dashboardAssessmentDetails.clear(), this.loading = false, this.errorMessage = this.translationService.translate("Failed to load discrepancy dashboard.");
    } });
  }
  reloadPageData() {
    this.studentExamsService.resetExamCaches(), this.load();
  }
  openExam(e) {
    this.router.navigate(["/main/students-exams/discrepancies", e.assessmentId]);
  }
  dashboardAssessmentLabel(e) {
    let t = this.dashboardAssessment(e);
    return this.pickNameForSurface(t?.nameEn, t?.nameNative, e.examName || "--");
  }
  dashboardCourseLabel(e, t = this.dashboardDefinitionCourse(e)) {
    return this.pickNameForSurface(this.readString(t?.courseNameEn, e.courseName), this.readString(t?.courseNameNative), this.translationService.translate("Unassigned Course"));
  }
  dashboardProgramLabel(e) {
    return this.readCourseProgramName(e, this.dashboardDefinitionCourse(e));
  }
  dashboardStageLabel(e) {
    let t = this.dashboardDefinitionCourse(e);
    return this.pickNameForSurface(this.readString(t?.programmeStageNameEn, e.stageName), this.readString(t?.programmeStageNameNative), "--");
  }
  dashboardSubjectLabel(e) {
    let t = this.dashboardDefinitionCourse(e);
    return this.pickNameForSurface(this.readString(t?.subjectNameEn, e.subjectName), this.readString(t?.subjectNameNative), "--");
  }
  detailAssessmentLabel() {
    return this.pickNameForSurface(this.detail?.examName, this.detail?.examNameNative, this.detail?.examName || "--");
  }
  detailCourseLabel() {
    return this.pickNameForSurface(this.readString(this.detail?.courseName, this.detail?.subjectName), this.readString(this.detail?.courseNameNative), "--");
  }
  detailStageLabel() {
    return this.pickNameForSurface(this.readString(this.detail?.stageName), this.readString(this.detail?.stageNameNative), "--");
  }
  detailSubjectLabel() {
    return this.pickNameForSurface(this.readString(this.detail?.subjectName), this.readString(this.detail?.subjectNameNative), "--");
  }
  detailFirstMarkerLabel() {
    return this.localizedInstructorName(this.detail?.firstMarkerId, this.detail?.firstMarkerName, this.detail?.firstMarkerNameNative);
  }
  detailSecondMarkerLabel() {
    return this.localizedInstructorName(this.detail?.secondMarkerId, this.detail?.secondMarkerName, this.detail?.secondMarkerNameNative);
  }
  releaseAllBlockerLabel() {
    return this.translateReleaseAllBlocker(this.detail?.releaseAllBlockers?.[0]);
  }
  dashboardAssessmentType(e) {
    let t = (e.assessmentId ?? "").trim();
    return t ? this.dashboardAssessmentDetails.get(t)?.type ?? e.type ?? null : e.type ?? null;
  }
  goBack() {
    this.router.navigate(["/main/students-exams/discrepancies"]);
  }
  setLearnerTab(e) {
    this.activeLearnerTab = e;
  }
  learnerTabCount(e) {
    return e === this.notSubmittedLearnerTab ? this.detail?.pendingLearnerCount ?? this.pendingLearners.length : this.learnerSections.find((t) => t.key === e)?.rows.length ?? 0;
  }
  trackByLearnerSection(e, t) {
    return t.key;
  }
  trackByLearnerRow(e, t) {
    return t.learnerResultId;
  }
  trackByPendingLearnerName(e, t) {
    return t;
  }
  toggleFilter(e) {
    this.activeFilterIds = this.activeFilterIds.includes(e) ? this.activeFilterIds.filter((t) => t !== e) : [...this.activeFilterIds, e];
  }
  clearFilters() {
    this.activeFilterIds = [];
  }
  isFilterActive(e) {
    return this.activeFilterIds.includes(e);
  }
  get hasActiveFilters() {
    return this.activeFilterIds.length > 0;
  }
  manageMarkers() {
    this.assessmentId && this.router.navigate(["/main/students-exams/list", this.assessmentId]);
  }
  select(e, t) {
    this.actionBusy || this.ensureAdminId() && (this.actionBusy = true, this.studentExamsService.selectOfficialResult(e.learnerResultId, t, this.adminIdForRequest).subscribe({ next: () => {
      this.actionBusy = false, this.successMessage = `${this.translationService.translate("Official result set to")} ${t === "FIRST_MARKER" ? this.translationService.translate("first marker") : this.translationService.translate("second marker")}.`, this.load();
    }, error: () => {
      this.actionBusy = false, this.errorMessage = this.translationService.translate("Failed to select official result.");
    } }));
  }
  release(e) {
    this.actionBusy || !this.canRelease(e) || this.openConfirmationDialog(this.translationService.translate("Release Official Result"), `${this.translationService.translate("Release the official result for")} ${this.learnerDisplayName(e) || this.translationService.translate("this learner")}?`, () => {
      this.ensureAdminId() && (this.actionBusy = true, this.studentExamsService.releaseResult(e.learnerResultId, this.adminIdForRequest).subscribe({ next: () => {
        this.finishGradeReleaseNotification([e.learnerId], this.translationService.translate("Official result released."));
      }, error: () => {
        this.actionBusy = false, this.errorMessage = this.translationService.translate("Failed to release official result.");
      } }));
    });
  }
  releaseAll() {
    if (!this.detail || !this.canReleaseAllResults) return;
    let e = this.detail.readyToReleaseCount, t = this.detail.learners.filter((n) => this.canRelease(n)).map((n) => n.learnerId);
    this.openConfirmationDialog(this.translationService.translate("Release All Results"), this.releaseAllConfirmationMessage(e), () => {
      this.ensureAdminId() && (this.actionBusy = true, this.studentExamsService.releaseAllResults(this.detail.assessmentId, this.adminIdForRequest).subscribe({ next: (n) => {
        this.finishGradeReleaseNotification(t, n.message || this.translationService.translate("All finalized learner results released."));
      }, error: () => {
        this.actionBusy = false, this.errorMessage = this.translationService.translate("Failed to release all learner results.");
      } }));
    });
  }
  finishGradeReleaseNotification(e, t) {
    let n = { assessmentId: this.detail?.assessmentId?.trim() || this.assessmentId?.trim() || "", assessmentName: this.detail?.examName?.trim() || "assessment", assessmentType: this.detail?.assessmentType || "EXAM" };
    this.assessmentNotificationService.notifyGradeReleased(e, n).subscribe({ next: () => this.completeGradeRelease(t), error: () => this.completeGradeRelease(t, this.translationService.translate("The action succeeded, but learner notifications could not be sent.")) });
  }
  completeGradeRelease(e, t = null) {
    this.actionBusy = false, this.load(), this.successMessage = e, this.errorMessage = t;
  }
  toggleDetails(e) {
    if (this.expandedLearnerIds.has(e.learnerResultId)) {
      this.expandedLearnerIds.delete(e.learnerResultId), this.activeReviewPanels.delete(e.learnerResultId);
      return;
    }
    this.expandedLearnerIds.add(e.learnerResultId), this.activeReviewPanels.set(e.learnerResultId, "official");
  }
  isExpanded(e) {
    return this.expandedLearnerIds.has(e.learnerResultId);
  }
  openReview(e, t) {
    this.expandedLearnerIds.add(e.learnerResultId), this.activeReviewPanels.set(e.learnerResultId, t);
  }
  openAttemptReview(e, t) {
    if (!this.assessmentId) return;
    let n = this.reviewMarkerLabel(e, t);
    this.router.navigate(["/main/students-exams/discrepancies", this.assessmentId, "reviews", e.learnerResultId], { queryParams: { markerRole: t, markerName: n !== "--" ? n : null } });
  }
  isActiveReview(e, t) {
    return this.activeReviewPanels.get(e.learnerResultId) === t;
  }
  hasReviewDetails(e) {
    return e.score != null || !!e.gradedAt;
  }
  canChooseOfficial(e, t) {
    return e.adminActionState === "PENDING_MARKER_WORK" ? false : t ? t === "SECOND_MARKER" ? e.secondReview.submitted : e.firstReview.submitted : e.firstReview.submitted || e.secondReview.submitted;
  }
  canChooseFirstMarkerAction(e) {
    return !e.release.released && (e.adminActionState === "NEEDS_DECISION" || e.adminActionState === "READY_TO_RELEASE") && e.firstReview.submitted && e.officialResult.status !== "FIRST_MARKER_SELECTED";
  }
  canChooseSecondMarkerAction(e) {
    return !e.release.released && (e.adminActionState === "NEEDS_DECISION" || e.adminActionState === "READY_TO_RELEASE") && e.secondReview.submitted && e.officialResult.status !== "SECOND_MARKER_SELECTED";
  }
  canRelease(e) {
    return e.adminActionState === "READY_TO_RELEASE" && !e.release.released;
  }
  actionStateLabel(e) {
    switch (e) {
      case "NEEDS_DECISION":
        return this.translationService.translate("Needs Admin Decision");
      case "READY_TO_RELEASE":
        return this.translationService.translate("Ready to Release");
      case "RELEASED":
        return this.translationService.translate("Released");
      case "PENDING_MARKER_WORK":
      default:
        return this.translationService.translate("Pending Marker Work");
    }
  }
  officialResultLabel(e) {
    if (this.shouldHideOfficialResult(e)) return "--";
    switch (e.officialResult.status) {
      case "FIRST_MARKER_SELECTED":
        return this.translationService.translate("First Marker Selected");
      case "SECOND_MARKER_SELECTED":
        return this.translationService.translate("Second Marker Selected");
      case "FINALIZED":
        return this.translationService.translate("Finalized");
      default:
        return this.translationService.translate("Pending");
    }
  }
  reviewStateLabel(e) {
    return e.submitted ? this.translationService.translate("Graded") : this.translationService.translate("Pending");
  }
  secondReviewStateLabel(e) {
    return e.secondReview.submitted ? this.translationService.translate("Graded") : this.isSecondReviewNotNeeded(e) ? this.translationService.translate("Not Needed") : this.translationService.translate("Pending");
  }
  isSecondReviewNotNeeded(e) {
    return e.firstReview.submitted && e.firstReview.passed === true && !e.secondReview.submitted;
  }
  displayOfficialResult(e) {
    return `${this.scoreWithPercentage(e.officialResult.score)} / ${this.outcomeLabel(e.officialResult.passed)}`;
  }
  matchesActiveFilters(e) {
    if (!this.activeFilterIds.length) return true;
    let t = /* @__PURE__ */ new Map();
    return this.activeFilterIds.forEach((n) => {
      let a = this.filterOptions.find((l) => l.id === n);
      if (!a) return;
      let i = t.get(a.group) ?? [];
      i.push(n), t.set(a.group, i);
    }), Array.from(t.entries()).every(([, n]) => n.some((a) => this.rowMatchesFilter(e, a)));
  }
  rowMatchesFilter(e, t) {
    switch (t) {
      case "submitted":
        return !!e.submittedAt;
      case "not_submitted":
        return !e.submittedAt;
      case "released":
        return e.release.released;
      case "not_released":
        return !e.release.released;
      case "needs_decision":
        return e.adminActionState === "NEEDS_DECISION";
      case "ready_to_release":
        return e.adminActionState === "READY_TO_RELEASE";
      case "pending_marker_work":
        return e.adminActionState === "PENDING_MARKER_WORK";
      case "first_review_graded":
        return e.firstReview.submitted;
      case "first_review_pending":
        return !e.firstReview.submitted;
      case "second_review_graded":
        return e.secondReview.submitted;
      case "second_review_pending":
        return !e.secondReview.submitted && !(e.firstReview.submitted && e.firstReview.passed === true);
      case "second_review_not_needed":
        return !e.secondReview.submitted && e.firstReview.submitted && e.firstReview.passed === true;
      default:
        return true;
    }
  }
  shouldHideOfficialResult(e) {
    let t = e.officialResult.status;
    if (t !== "FIRST_MARKER_SELECTED" && t !== "SECOND_MARKER_SELECTED") return false;
    let n = e.firstReview.score, a = e.secondReview.score;
    return n == null || a == null ? false : Math.abs(n - a) < 1e-6;
  }
  reviewMarkerLabel(e, t) {
    let n = t === "SECOND_MARKER" ? e.secondReview : e.firstReview, a = t === "SECOND_MARKER" ? this.detail?.secondMarkerId : this.detail?.firstMarkerId, i = t === "SECOND_MARKER" ? this.detail?.secondMarkerName : this.detail?.firstMarkerName;
    return this.localizedInstructorName(n.markerId ?? a, n.markerName ?? i, n.markerNameNative ?? (t === "SECOND_MARKER" ? this.detail?.secondMarkerNameNative : this.detail?.firstMarkerNameNative));
  }
  outcomeLabel(e) {
    return e === true ? this.translationService.translate("Passed") : e === false ? this.translationService.translate("Failed") : "--";
  }
  displayValue(e) {
    let t = (e ?? "").trim();
    return t || "--";
  }
  scoreWithPercentage(e) {
    if (e == null) return "--";
    let t = this.detail?.totalMarks ?? null;
    if (t == null || t <= 0) return this.formatNumber(e);
    let n = e > t, a = n ? e / 100 * t : e, i = Math.min(a, t), l = Math.max(a - t, 0), m = n ? e : e / t * 100, u = this.formatNumber(i), f = l > 0 ? ` (+${this.formatNumber(l)} bonus)` : "", _ = this.formatNumber(t);
    return `${u} / ${_}${f}  (${this.formatPercentage(m)})`;
  }
  formatNumber(e) {
    return Number.isInteger(e) ? `${e}` : e.toFixed(2).replace(/\.?0+$/, "");
  }
  formatPercentage(e) {
    return `${e.toFixed(1).replace(/\.0$/, "")}%`;
  }
  badgeClassForStatus(e) {
    switch (e) {
      case "COMPLETED":
        return "text-bg-success";
      case "APPROVED":
        return "text-bg-primary";
      case "WAITING_FOR_APPROVAL":
        return "text-bg-warning";
      case "SUBMITTED":
        return "text-bg-info";
      default:
        return "text-bg-secondary";
    }
  }
  badgeClassForAction(e) {
    switch (e) {
      case "NEEDS_DECISION":
        return "text-bg-danger";
      case "READY_TO_RELEASE":
        return "text-bg-primary";
      case "RELEASED":
        return "text-bg-success";
      default:
        return "text-bg-secondary";
    }
  }
  get currentAdminId() {
    if (this.resolvedAdminId) return this.resolvedAdminId;
    let e = this.tokenStorageService.getUser(), t = this.readCurrentUser();
    return this.readString(this.userProfile?.adminId, this.userProfile?.id, this.userProfile?.userId, this.userProfile?.identity, this.userProfile?.userName, this.userProfile?.emailId, this.cookieService.get("identity"), t?.identity, t?.userId, t?.id, e?.adminId, e?.id, e?.userId, e?.userIdentity, e?.sub, e?.user?.adminId, e?.user?.id, e?.user?.userId, e?.content?.adminId, e?.content?.id, this.readAdminIdFromToken());
  }
  get adminIdForRequest() {
    return this.currentAdminId || "";
  }
  ensureAdminId() {
    return this.adminIdForRequest ? true : (this.errorMessage = this.userProfileLoaded ? this.translationService.translate("Unable to determine the current admin ID from the logged-in user profile.") : this.translationService.translate("User profile is still loading. Please try again."), false);
  }
  loadCurrentUserProfile() {
    this.userConfigService.getUserProfile().subscribe({ next: (e) => {
      this.userProfile = e?.content ?? null, this.userProfileLoaded = true, this.primeResolvedAdminId();
    }, error: () => {
      this.userProfile = null, this.userProfileLoaded = true, this.primeResolvedAdminId();
    } });
  }
  primeResolvedAdminId() {
    if (this.resolvedAdminId) return;
    let e = this.readString(this.userProfile?.adminId, this.userProfile?.id, this.userProfile?.userId, this.userProfile?.identity, this.cookieService.get("identity"), this.readCurrentUser()?.identity, this.readCurrentUser()?.userId, this.readCurrentUser()?.id, this.readAdminIdFromToken());
    if (e) {
      this.resolvedAdminId = e;
      return;
    }
  }
  readCurrentUser() {
    try {
      let e = window.sessionStorage.getItem("currentUser");
      return e ? JSON.parse(e) : null;
    } catch {
      return null;
    }
  }
  readAdminIdFromToken() {
    let e = this.tokenStorageService.getToken() || this.cookieService.get("accessToken");
    if (!e) return "";
    let n = (e.startsWith("Bearer ") ? e.slice(7) : e).split(".");
    if (n.length < 2) return "";
    try {
      let a = n[1].replace(/-/g, "+").replace(/_/g, "/"), i = a.padEnd(Math.ceil(a.length / 4) * 4, "="), l = JSON.parse(window.atob(i));
      return this.readString(l?.adminId, l?.id, l?.userId, l?.userIdentity, l?.sub);
    } catch {
      return "";
    }
  }
  readString(...e) {
    for (let t of e) if (typeof t == "string" && t.trim()) return t.trim();
    return "";
  }
  resetPendingLearners() {
    this.pendingLearners = [], this.pendingLearnerLabel = this.translationService.translate("Learners not attempted yet"), this.pendingLearnersLoading = false;
  }
  readCourseProgramName(e, t) {
    return this.pickNameForSurface(this.readString(t?.programNameEn, t?.programName, e.programName), this.readString(t?.programNameNative), "--");
  }
  dashboardDefinitionCourse(e) {
    let t = (e.assessmentId ?? "").trim();
    return t ? this.dashboardDefinitionCourses.get(t) ?? null : null;
  }
  detailDefinitionCourse() {
    let e = (this.assessmentId ?? "").trim();
    return e ? this.dashboardDefinitionCourses.get(e) ?? null : null;
  }
  dashboardAssessment(e) {
    let t = (e.assessmentId ?? "").trim();
    return t ? this.dashboardAssessmentDetails.get(t) ?? null : null;
  }
  openConfirmationDialog(e, t, n) {
    this.dialogService.openDialog({ title: e, content: t }).afterClosed().subscribe((a) => {
      (a?.event === "confirm" || a === true) && n();
    });
  }
  compareDashboardCardsByMostRecent(e, t) {
    let n = this.dashboardCardSortTimestamp(t) - this.dashboardCardSortTimestamp(e);
    return n !== 0 ? n : e.examName.localeCompare(t.examName);
  }
  dashboardCardSortTimestamp(e) {
    let t = this.dashboardAssessmentDetails.get(e.assessmentId);
    return this.parseDate(t?.scheduledStartAt ?? t?.scheduledEndAt ?? null)?.getTime() ?? 0;
  }
  resolveInitialLearnerTab(e) {
    let t = e.learners ?? [];
    return t.some((n) => n.adminActionState === "RELEASED") ? "RELEASED" : t.some((n) => n.adminActionState === "NEEDS_DECISION") ? "NEEDS_DECISION" : t.some((n) => n.adminActionState === "READY_TO_RELEASE") ? "READY_TO_RELEASE" : t.some((n) => n.adminActionState === "PENDING_MARKER_WORK") ? "PENDING_MARKER_WORK" : "RELEASED";
  }
  normalizeList(e) {
    let t = e?.data ?? e;
    return Array.isArray(t) ? t : Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : [];
  }
  normalizeInstructorList(e) {
    let t = e?.data ?? e;
    return Array.isArray(t) ? t : Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : [];
  }
  indexInstructors(e) {
    this.instructorById.clear(), e.forEach((t) => {
      [t.id, t.userId].filter((n) => !!n && n.trim().length > 0).forEach((n) => this.instructorById.set(n.trim(), t));
    });
  }
  findInstructor(e) {
    let t = (e ?? "").trim();
    return t ? this.instructorById.get(t) ?? null : null;
  }
  localizedInstructorName(e, t, n) {
    let a = this.findInstructor(e);
    return this.pickNameForSurface(this.readString(a?.displayNameEn, t, a?.userName, e), this.readString(a?.displayNameNative, n), "--");
  }
  pendingLearnerDisplayName(e) {
    return this.pickNameForSurface(e.learnerNameEn, e.learnerNameNative, e.learnerId || "--");
  }
  pendingLearnerLabelFor(e) {
    return this.readString(e.courseRequirementType).toUpperCase() === "OPTIONAL" ? this.translationService.translate("Enrolled learners not attempted yet") : this.translationService.translate("Learners not attempted");
  }
  learnerPrimaryName(e) {
    return this.pickNameForSurface(e.learnerNameEn, e.learnerNameNative, this.translationService.translate("Unknown Learner"));
  }
  learnerSecondaryName(e) {
    let t = this.readString(e.learnerNameEn), n = this.readString(e.learnerNameNative);
    return this.selectedLanguage === "ar" ? t && t !== n ? t : "" : n && n !== t ? n : "";
  }
  learnerDisplayName(e) {
    return this.pickNameForSurface(e.learnerNameEn, e.learnerNameNative, "--");
  }
  releaseAllConfirmationText(e) {
    return this.selectedLanguage === "ar" ? `\u0633\u064A\u062A\u0645 \u0625\u0635\u062F\u0627\u0631 \u062C\u0645\u064A\u0639 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0644\u0639\u062F\u062F ${e} \u0645\u0646 \u0627\u0644\u0645\u062A\u0639\u0644\u0645\u064A\u0646 \u0644\u0647\u0630\u0627 \u0627\u0644\u062A\u0642\u064A\u064A\u0645. \u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629\u061F` : `Release all ${e} finalized learner results for this assessment?`;
  }
  releaseAllConfirmationMessage(e) {
    return `${this.translationService.translate("All finalized learner results for this assessment will be released. Continue?")} (${e})`;
  }
  translateReleaseAllBlocker(e) {
    let t = (e ?? "").trim();
    if (!t) return "--";
    let n = t.match(/\d+/), a = n ? Number(n[0]) : null;
    return t.toLowerCase().includes("learners still need official result selection") ? a != null ? `${a} ${this.translationService.translate(a === 1 ? "learner" : "learners")} ${this.translationService.translate("still need official result selection")}` : this.translationService.translate("still need official result selection") : t;
  }
  pickNameForSurface(e, t, n = "--") {
    let a = (e ?? "").trim(), i = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? i || a || n : a || i || n;
  }
  parseDate(e) {
    if (!e) return null;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? null : t;
  }
  static \u0275fac = function(t) {
    return new (t || r5)(W(Lt), W(Un), W(ui), W(ii), W(Qn), W(At), W(Tt), W(an), W(ln), W(Yn), W(it), W(Dt));
  };
  static \u0275cmp = ze({ type: r5, selectors: [["app-exam-grade-discrepancies"]], standalone: true, features: [Ue], decls: 12, vars: 7, consts: [["dashboardHeader", ""], ["secondReviewNotNeeded", ""], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "students-exams-page", "ace-list-page"], [4, "ngIf", "ngIfElse"], ["class", "alert alert-danger mt-3", 4, "ngIf"], ["class", "alert alert-success mt-3", 4, "ngIf"], ["class", "card mt-3", 4, "ngIf"], [4, "ngIf"], [1, "students-exams-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], [1, "alert", "alert-danger", "mt-3"], [1, "alert", "alert-success", "mt-3"], [1, "card", "mt-3"], [1, "card-body", "text-muted"], ["class", "exam-dashboard-sections mt-4 ", 4, "ngIf"], [1, "card-body"], [1, "text-muted"], [1, "exam-dashboard-sections", "mt-4"], ["class", "exam-dashboard-section", 4, "ngFor", "ngForOf"], [1, "exam-dashboard-section"], [1, "exam-dashboard-section__header"], [1, "exam-dashboard-section__title"], [1, "exam-dashboard-section__subtitle"], [1, "exam-dashboard-section__count"], [1, "exam-dashboard-section__grid"], [3, "card", "assessmentTypeOverride", "assessmentLabelOverride", "courseLabelOverride", "programLabelOverride", "stageLabelOverride", "subjectLabelOverride", "open", 4, "ngFor", "ngForOf"], [3, "open", "card", "assessmentTypeOverride", "assessmentLabelOverride", "courseLabelOverride", "programLabelOverride", "stageLabelOverride", "subjectLabelOverride"], [1, "card", "exam-detail-overview-card", "mt-3"], [1, "exam-detail-overview"], [1, "exam-detail-overview__left"], [1, "exam-detail-kicker"], [1, "exam-detail-overview__title"], [1, "exam-detail-overview__course"], ["class", "exam-detail-overview__meta", 4, "ngIf"], [1, "exam-detail-overview__right"], [1, "exam-detail-overview__actions"], ["buttonType", "button", "buttonMainStyle", "btn btn-success", "buttonFontawesomeIcon", "fa fa-paper-plane-o", 1, "exam-release-all-btn", 3, "btnClick", "buttonText", "disabled"], ["class", "exam-detail-toolbar__hint", 4, "ngIf"], ["id", "marking-setup-panel", 1, "exam-marker-strip__grid"], [1, "exam-marker-item"], [1, "exam-marker-item__icon"], ["aria-hidden", "true", 1, "fa", "fa-user"], [1, "exam-marker-item__content"], [1, "exam-marker-item__label"], [1, "exam-marker-item__value"], [1, "exam-marker-item__icon", "exam-marker-item__icon--orange"], [1, "card", "exam-submissions-card", "mt-3"], [1, "exam-submissions-header"], [1, "exam-submissions-header__title-wrap"], [1, "exam-submissions-title"], [1, "badge", "text-bg-primary", "exam-submissions-title__count"], [1, "exam-submissions-search"], ["aria-hidden", "true", 1, "fa", "fa-search"], ["type", "text", 1, "form-control", 3, "ngModelChange", "placeholder", "ngModel"], ["class", "text-muted py-4", 4, "ngIf"], [4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "exam-submissions-footer", 4, "ngIf"], [1, "exam-detail-overview__meta"], ["class", "exam-detail-overview__separator", 4, "ngIf"], ["aria-hidden", "true", 1, "fa", "fa-calendar-o"], [1, "exam-detail-overview__separator"], ["aria-hidden", "true", 1, "fa", "fa-book"], [1, "exam-detail-toolbar__hint"], [1, "text-muted", "py-4"], [1, "exam-submission-section"], [1, "table-responsive", "exam-submission-table-wrap"], [1, "table", "align-middle", "mb-0", "exam-submission-table"], [1, "text-end"], [1, "exam-submission-table__learner"], [1, "exam-learner-cell"], [1, "exam-learner-avatar"], [1, "exam-learner-meta"], [1, "exam-learner-name"], ["class", "exam-learner-native", 4, "ngIf"], ["class", "exam-learner-alert", 4, "ngIf"], [1, "exam-submission-table__submitted"], [1, "exam-cell-strong"], [1, "exam-cell-muted"], [1, "exam-submission-table__workflow"], [1, "badge", "exam-chip", "exam-workflow-chip", 3, "ngClass"], [1, "exam-submission-table__review"], [1, "exam-review-cell"], [1, "mt-1"], [1, "badge", "exam-chip", "exam-chip--light", "exam-result-chip"], ["class", "btn btn-link btn-sm exam-review-cell__link", "type", "button", 3, "click", 4, "ngIf"], [1, "exam-submission-table__official"], [1, "text-end", "exam-submission-table__actions"], [1, "exam-row-actions"], ["class", "btn btn-sm btn-outline-success", "type", "button", 3, "disabled", "click", 4, "ngIf"], ["class", "btn btn-sm btn-success", "type", "button", 3, "disabled", "click", 4, "ngIf"], [1, "exam-learner-native"], [1, "exam-learner-alert"], ["type", "button", 1, "btn", "btn-link", "btn-sm", "exam-review-cell__link", 3, "click"], [1, "badge", "exam-chip", "exam-chip--light", "exam-result-chip", "text-bg-secondary"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-success", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-sm", "btn-success", 3, "click", "disabled"], [1, "exam-submissions-footer"]], template: function(t, n) {
    if (t & 1 && (h(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5), q(4, g0, 11, 16, "ng-container", 6)(5, f0, 7, 8, "ng-template", null, 0, at)(7, v0, 2, 1, "div", 7)(8, x0, 2, 1, "div", 8)(9, b0, 5, 5, "div", 9)(10, M0, 3, 2, "ng-container", 10)(11, H0, 54, 34, "ng-container", 10), p()()()()), t & 2) {
      let a = rt(6);
      c(4), y("ngIf", n.assessmentId)("ngIfElse", a), c(3), y("ngIf", n.errorMessage), c(), y("ngIf", n.successMessage), c(), y("ngIf", n.loading && !n.dashboardSections.length && !n.detail), c(), y("ngIf", !n.assessmentId && (n.dashboardSections.length || !n.loading)), c(), y("ngIf", n.assessmentId && n.detail);
    }
  }, dependencies: [Fe, Ot, Pt, Et, Ua, It, Wa, jn, Vn, st, ot, Nt, er], styles: [`

.students-exams-page[_ngcontent-%COMP%] {
  padding: 1.5rem;
  zoom: 0.9;
}
@supports not (zoom: 1) {
  .students-exams-page[_ngcontent-%COMP%] {
    transform: scale(0.9);
    transform-origin: top left;
    width: 111.1111111111%;
  }
}
.students-exams-title[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 2rem;
  font-weight: 700;
}
.exam-dashboard-hero[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  margin-top: 1rem;
  padding: 1rem 0 1.1rem;
  border-bottom: 1px solid #dfe7f1;
  flex-wrap: wrap;
}
.exam-dashboard-hero__copy[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1 1 360px;
}
.exam-dashboard-hero__eyebrow[_ngcontent-%COMP%] {
  color: #52647a;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.exam-dashboard-hero__summary[_ngcontent-%COMP%] {
  margin: 0.75rem 0 0;
  max-width: 42rem;
  color: #7b8794;
  font-size: 0.92rem;
  line-height: 1.6;
  text-wrap: pretty;
}
.exam-detail-toolbar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
  margin: 1rem 0 1.25rem;
}
.exam-detail-toolbar__copy[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1 1 520px;
}
.exam-detail-toolbar__actions[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: stretch;
  width: auto;
  max-width: 220px;
  margin-right: auto;
}
.exam-detail-toolbar__hint[_ngcontent-%COMP%] {
  font-size: 0.78rem;
  line-height: 1.35;
  color: #7b8794;
}
.metrics-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  width: 100%;
}
.metric-card-wrapper[_ngcontent-%COMP%] {
  display: flex;
  min-width: 0;
}
.metric-box[_ngcontent-%COMP%] {
  min-height: 120px;
  display: flex;
  align-items: center;
  border-radius: 5px;
  background-color: var(--white-color, #fff);
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  padding: 0 20px;
  justify-content: space-between;
  width: 100%;
  border: 1px solid #eef2f7;
  min-width: 0;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 0;
}
.metric-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
  color: #222;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.metric-value[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: #333fff;
  font-feature-settings:
    "ss01" on,
    "cv01" on,
    "cv11" on;
}
.metric-description[_ngcontent-%COMP%] {
  font-size: 0.72rem;
  font-weight: 400;
  line-height: 14px;
  color: #666666;
}
.metric-icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 20px;
  color: #fff;
}
.exam-card-grid[_ngcontent-%COMP%] {
  display: grid;
  gap: 0.85rem;
}
.exam-dashboard-sections[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.exam-dashboard-section[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.exam-dashboard-section__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #2f43ff;
  flex-wrap: wrap;
}
.exam-dashboard-section__title[_ngcontent-%COMP%] {
  margin: 0;
  color: #3a4350;
  font-size: 1.25rem;
  margin-top: 20px;
  font-weight: 500;
  line-height: 1.2;
}
.exam-dashboard-section__subtitle[_ngcontent-%COMP%] {
  margin: 0.35rem 0 0;
  max-width: 44rem;
  color: #7b8794;
  font-size: 0.88rem;
  line-height: 1.55;
  text-wrap: pretty;
}
.exam-dashboard-section__count[_ngcontent-%COMP%] {
  padding: 0.38rem 0.75rem;
  border-radius: 999px;
  background: #eef2f6;
  color: #52647a;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  white-space: nowrap;
}
.exam-dashboard-section__grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
  align-items: stretch;
}
@media (max-width: 1399.98px) {
  .exam-dashboard-section__grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.exam-course-groups[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}
.exam-course-group[_ngcontent-%COMP%] {
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
.exam-course-group__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 0.95rem;
  border-bottom: 1px solid #dfe7f1;
  flex-wrap: wrap;
}
.exam-course-group__identity[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 0.95rem;
  min-width: 0;
}
.exam-course-group__icon[_ngcontent-%COMP%] {
  width: 2rem;
  height: 2rem;
  border-radius: 0.55rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      180deg,
      #f58220 0%,
      #cf5f0a 100%);
  color: #fff;
  flex: 0 0 auto;
  box-shadow: 0 10px 18px rgba(207, 95, 10, 0.18);
}
.exam-course-group__title[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1.15;
  text-wrap: pretty;
}
.exam-course-group__meta[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.35rem;
  color: #7b8794;
  font-size: 0.82rem;
  line-height: 1.5;
}
.exam-course-group__meta-separator[_ngcontent-%COMP%] {
  color: #c1cbd8;
}
.exam-course-group__count[_ngcontent-%COMP%] {
  padding: 0.34rem 0.7rem;
  border-radius: 999px;
  background: #eef2f6;
  color: #52647a;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: lowercase;
}
.exam-dashboard-filter-row[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.exam-dashboard-header-actions[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.85rem;
  flex-wrap: wrap;
}
.exam-dashboard-filter[_ngcontent-%COMP%] {
  width: min(100%, 180px);
}
.exam-dashboard-filter--search[_ngcontent-%COMP%] {
  width: min(100%, 360px);
}
.exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {
  min-height: 2.75rem;
  border-radius: 0.85rem;
  border: 1px solid #d6e0ec;
  box-shadow: none;
  font-size: 0.9rem;
}
.exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  min-height: 2.75rem;
  border-radius: 0.85rem;
  border: 1px solid #d6e0ec;
  box-shadow: none;
  font-size: 0.9rem;
}
.exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus, 
.exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:focus {
  border-color: #4554ff;
  box-shadow: 0 0 0 0.14rem rgba(69, 84, 255, 0.12);
}
.exam-detail-page-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}
.exam-detail-page-header__main[_ngcontent-%COMP%] {
  min-width: 0;
}
.exam-detail-page-title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.95rem;
  font-weight: 700;
  color: #334e68;
}
.exam-detail-page-subtitle[_ngcontent-%COMP%] {
  margin: 0.3rem 0 0;
  color: #7b8794;
  font-size: 0.9rem;
}
.exam-detail-page-back-btn[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.625rem;
  font-weight: 600;
  min-height: 40px;
  padding: 0.55rem 1rem;
}
.exam-detail-overview-card[_ngcontent-%COMP%], 
.exam-submissions-card[_ngcontent-%COMP%] {
  border-radius: 0.875rem;
  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.05);
}
.exam-detail-overview[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.exam-detail-overview__left[_ngcontent-%COMP%] {
  flex: 1 1 420px;
  min-width: 0;
}
.exam-detail-overview__right[_ngcontent-%COMP%] {
  flex: 0 0 auto;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  align-items: flex-start;
}
.exam-detail-kicker[_ngcontent-%COMP%], 
.exam-submission-tab[_ngcontent-%COMP%], 
.exam-metric-card__label[_ngcontent-%COMP%], 
.exam-marker-item__label[_ngcontent-%COMP%] {
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.7rem;
  font-weight: 700;
  color: #6b7280;
}
.exam-detail-overview__title[_ngcontent-%COMP%] {
  margin: 0.4rem 0 0;
  font-size: 1.5rem;
  line-height: 1.15;
  font-weight: 700;
  color: #243b53;
}
.exam-detail-overview__course[_ngcontent-%COMP%] {
  margin-top: 0.45rem;
  font-size: 1rem;
  font-weight: 600;
  color: #486581;
}
.exam-detail-overview__meta[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  align-items: center;
  margin-top: 0.9rem;
  color: #7b8794;
  font-size: 0.85rem;
}
.exam-detail-overview__meta[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  margin-right: 0.35rem;
}
.exam-detail-overview__separator[_ngcontent-%COMP%] {
  color: #c4ccd6;
}
.exam-detail-overview__actions[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-end;
}
.exam-marker-strip__grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0;
  margin-top: 1.5rem;
  padding-top: 1.35rem;
  border-top: 1px solid #edf1f5;
}
.exam-review-cell__link[_ngcontent-%COMP%], 
.exam-review-panel__link[_ngcontent-%COMP%] {
  align-self: flex-start;
  padding: 0;
  margin-top: 0.35rem;
  font-weight: 600;
  text-decoration: none;
}
.exam-status-badge[_ngcontent-%COMP%] {
  align-self: flex-end;
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.74rem;
}
.exam-release-all-btn[_ngcontent-%COMP%] {
  min-width: 160px;
}
[_nghost-%COMP%]     app-button .btn.btn-success {
  min-height: 42px;
  border-radius: 0.625rem;
  font-weight: 600;
  min-width: 160px;
  padding: 0.55rem 1rem;
}
[_nghost-%COMP%]     app-button .normal-btn-border {
  min-height: 40px;
  border-radius: 0.625rem;
  font-weight: 600;
}
.exam-metric-grid[_ngcontent-%COMP%] {
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.exam-metric-card[_ngcontent-%COMP%] {
  min-width: 0;
  background-color: #fff;
}
.exam-metric-card__content[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1 1 auto;
  gap: 20px;
}
.exam-metric-card__icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  border-radius: 5px;
  flex-shrink: 0;
}
.exam-metric-card__icon--blue[_ngcontent-%COMP%] {
  background: #4554ff;
}
.exam-metric-card__icon--orange[_ngcontent-%COMP%] {
  background: #f59e0b;
}
.exam-metric-card__icon--green[_ngcontent-%COMP%] {
  background: #10b981;
}
.exam-metric-card__icon--indigo[_ngcontent-%COMP%] {
  background: #3b82f6;
}
.exam-metric-card__icon--purple[_ngcontent-%COMP%] {
  background: #8b5cf6;
}
.exam-metric-card__content[_ngcontent-%COMP%] {
  min-width: 0;
}
.exam-metric-card__value[_ngcontent-%COMP%] {
  margin-top: 0;
}
.exam-metric-card__description[_ngcontent-%COMP%] {
  min-height: 28px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.exam-marker-item[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  padding: 0 1.25rem;
}
.exam-marker-item[_ngcontent-%COMP%]:first-child {
  padding-left: 0;
  border-right: 1px solid #edf1f5;
}
.exam-marker-item[_ngcontent-%COMP%]:last-child {
  padding-right: 0;
}
.exam-marker-item__icon[_ngcontent-%COMP%] {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.9rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #eef2ff;
  color: #5968ff;
}
.exam-marker-item__icon--orange[_ngcontent-%COMP%] {
  background: #fff2e8;
  color: #ef8d27;
}
.exam-marker-item__value[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #334e68;
  word-break: break-word;
}
.exam-submissions-header[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
}
.exam-submissions-header__title-wrap[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.exam-submissions-title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #334e68;
}
.exam-submissions-title__count[_ngcontent-%COMP%] {
  border-radius: 999px;
  min-width: 1.6rem;
}
.exam-submissions-toolbar[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}
.exam-submissions-search[_ngcontent-%COMP%] {
  position: relative;
  min-width: 270px;
}
.exam-submissions-search[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  position: absolute;
  top: 50%;
  left: 0.85rem;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.85rem;
}
.exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  padding-left: 2.35rem;
  border-radius: 0.625rem;
  min-height: 2.45rem;
  font-size: 0.9rem;
}
.exam-submissions-filter-btn[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  border-radius: 0.625rem;
  font-weight: 600;
  min-height: 40px;
  padding: 0.52rem 0.85rem;
}
.exam-submissions-filters[_ngcontent-%COMP%] {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid #e7edf5;
  border-radius: 0.875rem;
  background:
    linear-gradient(
      180deg,
      #fbfcff 0%,
      #f6f9fc 100%);
}
.exam-submissions-filters__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.85rem;
}
.exam-submissions-filters__clear[_ngcontent-%COMP%] {
  padding: 0;
  color: #4554ff;
  font-weight: 600;
  text-decoration: none;
}
.exam-submissions-filters__chips[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}
.exam-filter-chip[_ngcontent-%COMP%] {
  appearance: none;
  border: 1px solid #d9e2ec;
  background: #fff;
  color: #486581;
  border-radius: 999px;
  padding: 0.48rem 0.85rem;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.2;
  transition: all 0.18s ease;
}
.exam-filter-chip[_ngcontent-%COMP%]:hover {
  border-color: #4554ff;
  color: #334e68;
}
.exam-filter-chip--active[_ngcontent-%COMP%] {
  background: #4554ff;
  border-color: #4554ff;
  color: #fff;
  box-shadow: 0 8px 20px rgba(69, 84, 255, 0.18);
}
.exam-submission-tabs[_ngcontent-%COMP%] {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #edf1f5;
}
.exam-submission-tab[_ngcontent-%COMP%] {
  appearance: none;
  border: none;
  background: transparent;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  color: #64748b;
  position: relative;
  font-size: 0.78rem;
}
.exam-submission-tab[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -0.9rem;
  width: 100%;
  height: 2px;
  border-radius: 999px;
  background: transparent;
}
.exam-submission-tab--active[_ngcontent-%COMP%] {
  color: #4554ff;
}
.exam-submission-tab--active[_ngcontent-%COMP%]::after {
  background: #4554ff;
}
.exam-submission-tab__count[_ngcontent-%COMP%] {
  min-width: 1.15rem;
  height: 1.15rem;
  padding: 0 0.28rem;
  border-radius: 999px;
  background: #eef2f7;
  color: #64748b;
  font-size: 0.62rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.exam-submission-tab--active[_ngcontent-%COMP%]   .exam-submission-tab__count[_ngcontent-%COMP%] {
  background: #eef0ff;
  color: #4554ff;
}
.exam-submission-section[_ngcontent-%COMP%] {
  margin-top: 1rem;
}
.exam-submission-section__header[_ngcontent-%COMP%] {
  margin-bottom: 0.85rem;
}
.exam-submission-section__title[_ngcontent-%COMP%] {
  color: #334e68;
  font-size: 0.98rem;
  font-weight: 700;
}
.exam-submission-section__subtitle[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  color: #7b8794;
  font-size: 0.82rem;
  line-height: 1.4;
}
.exam-pending-learners-list[_ngcontent-%COMP%] {
  display: grid;
  gap: 0.75rem;
}
.exam-pending-learners-list__item[_ngcontent-%COMP%] {
  padding: 0.9rem 1rem;
  border: 1px solid #edf1f5;
  border-radius: 0.85rem;
  background: #fff;
}
.exam-submission-table-wrap[_ngcontent-%COMP%] {
  border: 1px solid #edf1f5;
  border-radius: 0.85rem;
  overflow-x: auto;
}
.exam-submission-table[_ngcontent-%COMP%] {
  min-width: 1160px;
}
.exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  padding: 0.9rem 1rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: none;
  color: #64748b;
  border-bottom: 1px solid #edf1f5;
  white-space: nowrap;
}
.exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  padding: 0.9rem 1rem;
  vertical-align: middle;
  border-color: #f1f5f9;
}
.exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover    > td[_ngcontent-%COMP%] {
  background: #fbfcff;
}
.exam-submission-table__learner[_ngcontent-%COMP%] {
  min-width: 220px;
}
.exam-submission-table__submitted[_ngcontent-%COMP%] {
  min-width: 116px;
}
.exam-submission-table__workflow[_ngcontent-%COMP%] {
  min-width: 132px;
}
.exam-submission-table__review[_ngcontent-%COMP%] {
  min-width: 142px;
}
.exam-submission-table__official[_ngcontent-%COMP%] {
  min-width: 164px;
}
.exam-submission-table__release[_ngcontent-%COMP%] {
  min-width: 110px;
}
.exam-submission-table__actions[_ngcontent-%COMP%] {
  min-width: 210px;
}
.exam-learner-cell[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.exam-learner-avatar[_ngcontent-%COMP%] {
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  background: #eef0ff;
  color: #5968ff;
  font-size: 0.72rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
.exam-learner-name[_ngcontent-%COMP%], 
.exam-cell-strong[_ngcontent-%COMP%] {
  font-size: 0.88rem;
  font-weight: 700;
  color: #334e68;
}
.exam-learner-native[_ngcontent-%COMP%], 
.exam-cell-muted[_ngcontent-%COMP%] {
  font-size: 0.8rem;
  color: #7b8794;
  margin-top: 0.1rem;
}
.exam-learner-alert[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  font-size: 0.76rem;
  font-weight: 700;
  color: #c81e1e;
}
.exam-review-cell[_ngcontent-%COMP%] {
  min-width: 0;
  line-height: 1.35;
}
.exam-chip[_ngcontent-%COMP%] {
  border-radius: 999px;
  padding: 0.28rem 0.56rem;
  font-weight: 600;
  font-size: 0.7rem;
}
.exam-chip--light[_ngcontent-%COMP%] {
  box-shadow: none;
  border: 1px solid transparent;
}
.exam-workflow-chip.text-bg-primary[_ngcontent-%COMP%] {
  background: #eef0ff !important;
  color: #4554ff !important;
}
.exam-workflow-chip.text-bg-danger[_ngcontent-%COMP%] {
  background: #fff0f0 !important;
  color: #e25c5c !important;
}
.exam-workflow-chip.text-bg-success[_ngcontent-%COMP%] {
  background: #e9f8ef !important;
  color: #1f9d57 !important;
}
.exam-workflow-chip.text-bg-secondary[_ngcontent-%COMP%] {
  background: #f0f3f7 !important;
  color: #7b8794 !important;
}
.exam-result-chip.text-bg-danger[_ngcontent-%COMP%] {
  background: #fff1f1 !important;
  color: #e06060 !important;
}
.exam-result-chip.text-bg-success[_ngcontent-%COMP%] {
  background: #ebf8f0 !important;
  color: #1e9f59 !important;
}
.exam-result-chip.text-bg-warning[_ngcontent-%COMP%] {
  background: #fff5e8 !important;
  color: #ef8d27 !important;
}
.exam-result-chip.text-bg-secondary[_ngcontent-%COMP%] {
  background: #f1f5f9 !important;
  color: #708090 !important;
}
.exam-row-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.exam-row-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {
  border-radius: 0.55rem;
  font-weight: 600;
  white-space: nowrap;
  min-height: 34px;
  padding: 0.36rem 0.72rem;
  font-size: 0.76rem;
}
.exam-row-menu[_ngcontent-%COMP%] {
  position: relative;
}
.exam-row-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {
  list-style: none;
}
.exam-row-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker {
  display: none;
}
.exam-row-menu__toggle[_ngcontent-%COMP%] {
  width: 2rem;
  height: 2rem;
  border: 1px solid #dbe4ee;
  border-radius: 0.55rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #64748b;
  cursor: pointer;
}
.exam-row-menu__toggle[_ngcontent-%COMP%]:hover, 
.exam-row-menu[open][_ngcontent-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], 
.exam-row-menu__toggle[_ngcontent-%COMP%]:focus-visible {
  border-color: #4554ff;
  color: #4554ff;
  outline: none;
}
.exam-row-menu__panel[_ngcontent-%COMP%] {
  position: absolute;
  top: calc(100% + 0.35rem);
  right: 0;
  z-index: 10;
  min-width: 200px;
  padding: 0.45rem;
  border: 1px solid #e5ebf2;
  border-radius: 0.7rem;
  background: #fff;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}
.exam-row-menu__item[_ngcontent-%COMP%] {
  display: block;
  width: 100%;
  padding: 0.6rem 0.72rem;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: #334e68;
  font-size: 0.83rem;
  font-weight: 600;
  text-align: left;
}
.exam-row-menu__item[_ngcontent-%COMP%]:hover:not(:disabled), 
.exam-row-menu__item[_ngcontent-%COMP%]:focus-visible {
  background: #f8fafc;
  color: #4554ff;
  outline: none;
}
.exam-submission-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  background: #fafbff;
}
.exam-review-panels[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
.exam-review-panel[_ngcontent-%COMP%] {
  padding: 0.95rem;
  border: 1px solid #e7ecf2;
  border-radius: 0.8rem;
  background: #fff;
  color: #52647a;
}
.exam-review-panel--active[_ngcontent-%COMP%] {
  border-color: #4554ff;
  box-shadow: 0 0 0 2px rgba(69, 84, 255, 0.08);
}
.exam-review-panel[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {
  margin: 0.32rem 0 0.55rem;
  font-size: 0.98rem;
  font-weight: 700;
  color: #334e68;
}
.exam-review-panel__feedback[_ngcontent-%COMP%] {
  margin-top: 0.55rem;
  color: #7b8794;
  font-size: 0.82rem;
  line-height: 1.45;
}
.exam-submissions-footer[_ngcontent-%COMP%] {
  margin-top: 0.85rem;
  color: #7b8794;
  font-size: 0.84rem;
}
@media (max-width: 1399.98px) {
  .metrics-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 1199.98px) {
  .exam-detail-overview__right[_ngcontent-%COMP%] {
    max-width: none;
    flex: 1 1 100%;
    justify-content: space-between;
  }
  .exam-marker-strip__grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr 1fr;
  }
  .exam-review-panels[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 991.98px) {
  .students-exams-page[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .students-exams-title[_ngcontent-%COMP%] {
    font-size: 1.7rem;
  }
  .exam-dashboard-hero[_ngcontent-%COMP%] {
    align-items: stretch;
  }
  .exam-course-group__title[_ngcontent-%COMP%] {
    font-size: 1.45rem;
  }
  .exam-dashboard-section__title[_ngcontent-%COMP%] {
    font-size: 1.3rem;
  }
  .exam-metric-grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, 1fr);
  }
  .exam-dashboard-section__grid[_ngcontent-%COMP%] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .exam-detail-page-header[_ngcontent-%COMP%] {
    align-items: stretch;
  }
  .exam-detail-page-back-btn[_ngcontent-%COMP%] {
    align-self: flex-start;
  }
}
@media (max-width: 767.98px) {
  .exam-dashboard-filter-row[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: stretch;
  }
  .exam-dashboard-filter[_ngcontent-%COMP%], 
   .exam-dashboard-filter--search[_ngcontent-%COMP%] {
    width: 100%;
  }
  .exam-course-group__identity[_ngcontent-%COMP%] {
    width: 100%;
  }
  .exam-course-group__title[_ngcontent-%COMP%] {
    font-size: 1.25rem;
  }
  .exam-dashboard-section__grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .exam-detail-page-title[_ngcontent-%COMP%] {
    font-size: 1.6rem;
  }
  .exam-detail-overview__title[_ngcontent-%COMP%] {
    font-size: 1.3rem;
  }
  .exam-detail-overview__right[_ngcontent-%COMP%] {
    flex-direction: column;
  }
  .exam-status-badge[_ngcontent-%COMP%] {
    align-self: flex-start;
  }
  .exam-metric-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .exam-marker-strip__grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .exam-marker-item[_ngcontent-%COMP%] {
    padding: 0;
  }
  .exam-marker-item[_ngcontent-%COMP%]:first-child {
    border-right: none;
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid #edf1f5;
  }
  .exam-submissions-header[_ngcontent-%COMP%], 
   .exam-submissions-toolbar[_ngcontent-%COMP%] {
    align-items: stretch;
  }
  .exam-submissions-search[_ngcontent-%COMP%] {
    min-width: 0;
    width: 100%;
  }
}
[dir=rtl][_ngcontent-%COMP%]   .exam-detail-page-back-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  transform: scaleX(-1);
}
[dir=rtl][_ngcontent-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  left: auto;
  right: 0.85rem;
}
[dir=rtl][_ngcontent-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {
  padding-left: 0.75rem;
  padding-right: 2.35rem;
}
[dir=rtl][_ngcontent-%COMP%]   .exam-row-menu__panel[_ngcontent-%COMP%] {
  right: auto;
  left: 0;
}
[dir=rtl][_ngcontent-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%] {
  text-align: right;
}
html[data-bs-theme=dark]   [_nghost-%COMP%] {
  --students-exams-surface-1: #121a2b;
  --students-exams-surface-2: #192235;
  --students-exams-surface-3: #212c43;
  --students-exams-border: #2d3954;
  --students-exams-text: #edf3ff;
  --students-exams-text-muted: #9aabc4;
  --students-exams-text-soft: #c9d5e8;
  --students-exams-accent-soft: rgba(102, 124, 255, 0.18);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-section__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-section__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-course-group__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-course-group__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-page-title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-page-title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-overview__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-overview__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-section__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-section__title[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-hero[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-hero[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-course-group__header[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-course-group__header[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-marker-strip__grid[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-marker-strip__grid[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-tabs[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-tabs[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resources[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resources[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-section__header[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-section__header[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-hero__eyebrow[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-hero__eyebrow[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-hero__summary[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-hero__summary[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-section__subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-section__subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-course-group__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-course-group__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-page-subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-page-subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-overview__course[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-overview__course[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-overview__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-overview__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-section__subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-section__subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-footer[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-footer[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-panel__subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-panel__subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-section-note[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-section-note[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-panel__subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-panel__subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-toolbar__hint[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-toolbar__hint[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .form-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   i[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-learner-native[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-learner-native[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cell-muted[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cell-muted[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resource__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resource__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resource__desc[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resource__desc[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__body[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-section__count[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-section__count[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-course-group__count[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-course-group__count[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-tab[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-tab[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-tab__count[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-tab__count[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-kicker[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-kicker[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-tab[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-tab[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-metric-card__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-metric-card__label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-marker-item__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-marker-item__label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile__label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item__label[_ngcontent-%COMP%] {
  color: var(--students-exams-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-metric-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-metric-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-state-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-state-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-panel[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-pending-learners-list__item[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-pending-learners-list__item[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table-wrap[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table-wrap[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__panel[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-filters[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-filters[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
  border-color: var(--students-exams-border);
  box-shadow: none;
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-filters[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-filters[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover    > td[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover    > td[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card--question[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card--question[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-1);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card--optional[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card--optional[_ngcontent-%COMP%] {
  background: rgba(194, 101, 29, 0.14);
  border-color: rgba(239, 141, 39, 0.4);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option--correct[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option--correct[_ngcontent-%COMP%] {
  background: rgba(69, 84, 255, 0.14);
  border-color: rgba(102, 124, 255, 0.38);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resource__name[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resource__name[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-table__name[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-table__name[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-learner-name[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-learner-name[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cell-strong[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cell-strong[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-marker-item__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-marker-item__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-meta__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-meta__label[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-meta__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-meta__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__meta-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__meta-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__meta-value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__meta-value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__course[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__course[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option__copy[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option__copy[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-group__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-group__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resources__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resources__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-table__subname[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-table__subname[_ngcontent-%COMP%] {
  color: var(--students-exams-text-soft);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .form-select[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-select[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-1);
  border-color: var(--students-exams-border);
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]::placeholder {
  color: var(--students-exams-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:focus, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-dashboard-filter[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]:focus, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submissions-search[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus, 
html[data-bs-theme=dark][_nghost-%COMP%]   .form-select[_ngcontent-%COMP%]:focus, html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-select[_ngcontent-%COMP%]:focus {
  background: var(--students-exams-surface-1);
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
  color: var(--students-exams-text-soft);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-filter-chip[_ngcontent-%COMP%]:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%]:hover, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%]:hover, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu[open][_ngcontent-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu[open][_ngcontent-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%]:focus-visible, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%]:focus-visible, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%]:hover:not(:disabled), html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%]:hover:not(:disabled), 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%]:focus-visible, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%]:focus-visible {
  background: var(--students-exams-surface-3);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__toggle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__item[_ngcontent-%COMP%] {
  color: var(--students-exams-text-soft);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-row-menu__panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-row-menu__panel[_ngcontent-%COMP%] {
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-marker-item[_ngcontent-%COMP%]:first-child, html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-marker-item[_ngcontent-%COMP%]:first-child, 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-submission-table-wrap[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-submission-table-wrap[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-pending-learners-list__item[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-pending-learners-list__item[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-review-panel[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]    > .card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]    > .card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .card.mt-3[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .card.mt-3[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
  border-color: var(--students-exams-border);
  box-shadow: none;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]    > .card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]    > .card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .card.mt-3[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .card.mt-3[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .exam-detail-overview-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%]   .text-muted[_ngcontent-%COMP%] {
  color: var(--students-exams-text-muted) !important;
}`] });
};
var N = class r6 extends Error {
  constructor(e, t) {
    var n = "KaTeX parse error: " + e, a, i, l = t && t.loc;
    if (l && l.start <= l.end) {
      var m = l.lexer.input;
      a = l.start, i = l.end, a === m.length ? n += " at end of input: " : n += " at position " + (a + 1) + ": ";
      var u = m.slice(a, i).replace(/[^]/g, "$&\u0332"), f;
      a > 15 ? f = "\u2026" + m.slice(a - 15, a) : f = m.slice(0, a);
      var _;
      i + 15 < m.length ? _ = m.slice(i, i + 15) + "\u2026" : _ = m.slice(i), n += f + u + _;
    }
    super(n), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, r6.prototype), this.position = a, a != null && i != null && (this.length = i - a), this.rawMessage = e;
  }
}, j0 = /([A-Z])/g, V0 = (r15) => r15.replace(j0, "-$1").toLowerCase(), U0 = { "&": "&amp;", ">": "&gt;", "<": "&lt;", '"': "&quot;", "'": "&#x27;" }, Q0 = /[&><"']/g, Ae = (r15) => String(r15).replace(Q0, (e) => U0[e]), dr = (r15) => r15.type === "ordgroup" || r15.type === "color" ? r15.body.length === 1 ? dr(r15.body[0]) : r15 : r15.type === "font" ? dr(r15.body) : r15, K0 = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), bt = (r15) => K0.has(dr(r15).type), W0 = (r15) => {
  var e = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(r15);
  return e ? e[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1]) ? null : e[1].toLowerCase() : "_relative";
}, Qr = { displayMode: { type: "boolean", description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.", cli: "-d, --display-mode" }, output: { type: { enum: ["htmlAndMathml", "html", "mathml"] }, description: "Determines the markup language of the output.", cli: "-F, --format <type>" }, leqno: { type: "boolean", description: "Render display math in leqno style (left-justified tags)." }, fleqn: { type: "boolean", description: "Render display math flush left." }, throwOnError: { type: "boolean", default: true, cli: "-t, --no-throw-on-error", cliDescription: "Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error." }, errorColor: { type: "string", default: "#cc0000", cli: "-c, --error-color <color>", cliDescription: "A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.", cliProcessor: (r15) => "#" + r15 }, macros: { type: "object", cli: "-m, --macro <def>", cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).", cliDefault: [], cliProcessor: (r15, e) => (e.push(r15), e) }, minRuleThickness: { type: "number", description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.", processor: (r15) => Math.max(0, r15), cli: "--min-rule-thickness <size>", cliProcessor: parseFloat }, colorIsTextColor: { type: "boolean", description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.", cli: "-b, --color-is-text-color" }, strict: { type: [{ enum: ["warn", "ignore", "error"] }, "boolean", "function"], description: "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.", cli: "-S, --strict", cliDefault: false }, trust: { type: ["boolean", "function"], description: "Trust the input, enabling all HTML features such as \\url.", cli: "-T, --trust" }, maxSize: { type: "number", default: 1 / 0, description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large", processor: (r15) => Math.max(0, r15), cli: "-s, --max-size <n>", cliProcessor: parseInt }, maxExpand: { type: "number", default: 1e3, description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.", processor: (r15) => Math.max(0, r15), cli: "-e, --max-expand <n>", cliProcessor: (r15) => r15 === "Infinity" ? 1 / 0 : parseInt(r15) }, globalGroup: { type: "boolean", cli: false } };
function Y0(r15) {
  if (typeof r15 != "string") return r15.enum[0];
  switch (r15) {
    case "boolean":
      return false;
    case "string":
      return "";
    case "number":
      return 0;
    case "object":
      return {};
    default:
      throw new Error("Unexpected schema type; settings must declare an explicit default.");
  }
}
function X0(r15) {
  if (r15.default !== void 0) return r15.default;
  var e = Array.isArray(r15.type) ? r15.type[0] : r15.type;
  return Y0(e);
}
function Z0(r15, e, t, n) {
  var a = t[e];
  r15[e] = a !== void 0 ? n.processor ? n.processor(a) : a : X0(n);
}
var Pn = class {
  constructor(e) {
    e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e = e || {};
    for (var t of Object.keys(Qr)) {
      var n = Qr[t];
      n && Z0(this, t, e, n);
    }
  }
  reportNonstrict(e, t, n) {
    var a = this.strict;
    if (typeof a == "function" && (a = a(e, t, n)), !(!a || a === "ignore")) {
      if (a === true || a === "error") throw new N("LaTeX-incompatible input and strict mode is set to 'error': " + (t + " [" + e + "]"), n);
      a === "warn" ? typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (t + " [" + e + "]")) : typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to " + ("unrecognized '" + a + "': " + t + " [" + e + "]"));
    }
  }
  useStrictBehavior(e, t, n) {
    var a = this.strict;
    if (typeof a == "function") try {
      a = a(e, t, n);
    } catch {
      a = "error";
    }
    return !a || a === "ignore" ? false : a === true || a === "error" ? true : a === "warn" ? (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (t + " [" + e + "]")), false) : (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to " + ("unrecognized '" + a + "': " + t + " [" + e + "]")), false);
  }
  isTrusted(e) {
    if ("url" in e && e.url && !e.protocol) {
      var t = W0(e.url);
      if (t == null) return false;
      e.protocol = t;
    }
    var n = typeof this.trust == "function" ? this.trust(e) : this.trust;
    return !!n;
  }
}, lt = class {
  constructor(e, t, n) {
    this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = t, this.cramped = n;
  }
  sup() {
    return mt[J0[this.id]];
  }
  sub() {
    return mt[eo[this.id]];
  }
  fracNum() {
    return mt[to[this.id]];
  }
  fracDen() {
    return mt[no[this.id]];
  }
  cramp() {
    return mt[ro[this.id]];
  }
  text() {
    return mt[ao[this.id]];
  }
  isTight() {
    return this.size >= 2;
  }
}, ha = 0, pr = 1, cn = 2, xt = 3, En = 4, Ke = 5, dn = 6, Ne = 7, mt = [new lt(ha, 0, false), new lt(pr, 0, true), new lt(cn, 1, false), new lt(xt, 1, true), new lt(En, 2, false), new lt(Ke, 2, true), new lt(dn, 3, false), new lt(Ne, 3, true)], J0 = [En, Ke, En, Ke, dn, Ne, dn, Ne], eo = [Ke, Ke, Ke, Ke, Ne, Ne, Ne, Ne], to = [cn, xt, En, Ke, dn, Ne, dn, Ne], no = [xt, xt, Ke, Ke, Ne, Ne, Ne, Ne], ro = [pr, pr, xt, xt, Ke, Ke, Ne, Ne], ao = [ha, pr, cn, xt, cn, xt, cn, xt], Q = { DISPLAY: mt[ha], TEXT: mt[cn], SCRIPT: mt[En], SCRIPTSCRIPT: mt[dn] }, Kr = [{ name: "latin", blocks: [[256, 591], [768, 879]] }, { name: "cyrillic", blocks: [[1024, 1279]] }, { name: "armenian", blocks: [[1328, 1423]] }, { name: "brahmic", blocks: [[2304, 4255]] }, { name: "georgian", blocks: [[4256, 4351]] }, { name: "cjk", blocks: [[12288, 12543], [19968, 40879], [65280, 65376]] }, { name: "hangul", blocks: [[44032, 55215]] }];
function io(r15) {
  for (var e = 0; e < Kr.length; e++) for (var t = Kr[e], n = 0; n < t.blocks.length; n++) {
    var a = t.blocks[n];
    if (r15 >= a[0] && r15 <= a[1]) return t.name;
  }
  return null;
}
var ur = [];
Kr.forEach((r15) => r15.blocks.forEach((e) => ur.push(...e)));
function Yi(r15) {
  for (var e = 0; e < ur.length; e += 2) if (r15 >= ur[e] && r15 <= ur[e + 1]) return true;
  return false;
}
var Me = (r15) => r15 + " " + r15, mn = 80, so = function(e, t) {
  return "M95," + (622 + e + t) + `
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l` + e / 2.075 + " -" + e + `
c5.3,-9.3,12,-14,20,-14
H400000v` + (40 + e) + `H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M` + (834 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, oo = function(e, t) {
  return "M263," + (601 + e + t) + `c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l` + e / 2.084 + " -" + e + `
c4.7,-7.3,11,-11,19,-11
H40000v` + (40 + e) + `H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M` + (1001 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, lo = function(e, t) {
  return "M983 " + (10 + e + t) + `
l` + e / 3.13 + " -" + e + `
c4,-6.7,10,-10,18,-10 H400000v` + (40 + e) + `
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M` + (1001 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, mo = function(e, t) {
  return "M424," + (2398 + e + t) + `
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l` + e / 4.223 + " -" + e + `c4,-6.7,10,-10,18,-10 H400000
v` + (40 + e) + `H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M` + (1001 + e) + " " + t + `
h400000v` + (40 + e) + "h-400000z";
}, co = function(e, t) {
  return "M473," + (2713 + e + t) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + " -" + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + " " + t + "h400000v" + (40 + e) + "H1017.7z";
}, uo = function(e) {
  var t = e / 2;
  return "M400000 " + e + " H0 L" + t + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, po = function(e, t, n) {
  var a = n - 54 - t - e;
  return "M702 " + (e + t) + "H400000" + (40 + e) + `
H742v` + a + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + t + "H400000v" + (40 + e) + "H742z";
}, ho = function(e, t, n) {
  t = 1e3 * t;
  var a = "";
  switch (e) {
    case "sqrtMain":
      a = so(t, mn);
      break;
    case "sqrtSize1":
      a = oo(t, mn);
      break;
    case "sqrtSize2":
      a = lo(t, mn);
      break;
    case "sqrtSize3":
      a = mo(t, mn);
      break;
    case "sqrtSize4":
      a = co(t, mn);
      break;
    case "sqrtTall":
      a = po(t, mn, n);
  }
  return a;
}, go = function(e, t) {
  switch (e) {
    case "\u239C":
      return Me("M291 0 H417 V" + t + " H291z");
    case "\u2223":
      return Me("M145 0 H188 V" + t + " H145z");
    case "\u2225":
      return Me("M145 0 H188 V" + t + " H145z") + Me("M367 0 H410 V" + t + " H367z");
    case "\u239F":
      return Me("M457 0 H583 V" + t + " H457z");
    case "\u23A2":
      return Me("M319 0 H403 V" + t + " H319z");
    case "\u23A5":
      return Me("M263 0 H347 V" + t + " H263z");
    case "\u23AA":
      return Me("M384 0 H504 V" + t + " H384z");
    case "\u23D0":
      return Me("M312 0 H355 V" + t + " H312z");
    case "\u2016":
      return Me("M257 0 H300 V" + t + " H257z") + Me("M478 0 H521 V" + t + " H478z");
    default:
      return "";
  }
}, gi = { doubleleftarrow: `M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`, doublerightarrow: `M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`, leftarrow: `M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`, leftbrace: `M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`, leftbraceunder: `M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`, leftgroup: `M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`, leftgroupunder: `M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`, leftharpoon: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`, leftharpoonplus: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`, leftharpoondown: `M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`, leftharpoondownplus: `M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`, lefthook: `M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`, leftlinesegment: Me("M40 281 V428 H0 V94 H40 V241 H400000 v40z"), leftbracketunder: Me("M0 0 h120 V290 H399995 v120 H0z"), leftbracketover: Me("M0 440 h120 V150 H399995 v-120 H0z"), leftmapsto: Me("M40 281 V448H0V74H40V241H400000v40z"), leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`, longequal: Me("M0 50 h400000 v40H0z m0 194h40000v40H0z"), midbrace: `M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`, midbraceunder: `M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`, oiintSize1: `M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`, oiintSize2: `M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`, oiiintSize1: `M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`, oiiintSize2: `M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`, rightarrow: `M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`, rightbrace: `M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`, rightbraceunder: `M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`, rightgroup: `M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`, rightgroupunder: `M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`, rightharpoon: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`, rightharpoonplus: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`, rightharpoondown: `M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`, rightharpoondownplus: `M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`, righthook: `M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`, rightlinesegment: Me("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"), rightbracketunder: Me("M399995 0 h-120 V290 H0 v120 H400000z"), rightbracketover: Me("M399995 440 h-120 V150 H0 v-120 H399995z"), rightToFrom: `M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`, twoheadleftarrow: `M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`, twoheadrightarrow: `M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`, tilde1: `M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`, tilde2: `M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`, tilde3: `M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`, tilde4: `M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`, vec: `M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`, widehat1: `M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`, widehat2: `M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat3: `M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat4: `M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widecheck1: `M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`, widecheck2: `M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck3: `M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck4: `M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, baraboveleftarrow: `M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`, rightarrowabovebar: `M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`, baraboveshortleftharpoon: `M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`, rightharpoonaboveshortbar: `M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`, shortbaraboveleftharpoon: `M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`, shortrightharpoonabovebar: `M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z` }, fo = function(e, t) {
  switch (e) {
    case "lbrack":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + t + ` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v` + t + " v1759 v84 h84z";
    case "rbrack":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + t + ` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v` + t + " v1759 h84z";
    case "vert":
      return "M145 15 v585 v" + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + t + " v585 h43z";
    case "doublevert":
      return "M145 15 v585 v" + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + t + ` v585 h43z
M367 15 v585 v` + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v` + t + " v585 h43z";
    case "lfloor":
      return "M319 602 V0 H403 V602 v" + t + ` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v` + t + " v1715 H319z";
    case "rfloor":
      return "M319 602 V0 H403 V602 v" + t + ` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v` + t + " v1715 H319z";
    case "lceil":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + t + ` v602 h84z
M403 1759 V0 H319 V1759 v` + t + " v602 h84z";
    case "rceil":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + t + ` v602 h84z
M347 1759 V0 h-84 V1759 v` + t + " v602 h84z";
    case "lparen":
      return `M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,` + (t + 84) + `c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-` + (t + 92) + `c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;
    case "rparen":
      return `M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,` + (t + 9) + `
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-` + (t + 144) + `c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;
    default:
      throw new Error("Unknown stretchy delimiter.");
  }
};
function vo(r15) {
  return "toText" in r15;
}
var Bt = class {
  constructor(e) {
    this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    for (var e = document.createDocumentFragment(), t = 0; t < this.children.length; t++) e.appendChild(this.children[t].toNode());
    return e;
  }
  toMarkup() {
    for (var e = "", t = 0; t < this.children.length; t++) e += this.children[t].toMarkup();
    return e;
  }
  toText() {
    return this.children.map((e) => {
      if (vo(e)) return e.toText();
      throw new Error("Expected MathDomNode with toText, got " + e.constructor.name);
    }).join("");
  }
}, Wr = { pt: 1, mm: 7227 / 2540, cm: 7227 / 254, in: 72.27, bp: 803 / 800, pc: 12, dd: 1238 / 1157, cc: 14856 / 1157, nd: 685 / 642, nc: 1370 / 107, sp: 1 / 65536, px: 803 / 800 }, xo = { ex: true, em: true, mu: true }, Xi = function(e) {
  return typeof e != "string" && (e = e.unit), e in Wr || e in xo || e === "ex";
}, ve = function(e, t) {
  var n;
  if (e.unit in Wr) n = Wr[e.unit] / t.fontMetrics().ptPerEm / t.sizeMultiplier;
  else if (e.unit === "mu") n = t.fontMetrics().cssEmPerMu;
  else {
    var a;
    if (t.style.isTight() ? a = t.havingStyle(t.style.text()) : a = t, e.unit === "ex") n = a.fontMetrics().xHeight;
    else if (e.unit === "em") n = a.fontMetrics().quad;
    else throw new N("Invalid unit: '" + e.unit + "'");
    a !== t && (n *= a.sizeMultiplier / t.sizeMultiplier);
  }
  return Math.min(e.number * n, t.maxSize);
}, D = function(e) {
  return +e.toFixed(4) + "em";
}, qt = function(e) {
  return e.filter((t) => t).join(" ");
}, ga = function(e) {
  var t = "";
  for (var n of Object.keys(e)) {
    var a = e[n];
    a !== void 0 && (t += V0(n) + ":" + a + ";");
  }
  return t;
}, Zi = function(e, t, n) {
  if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n || {}, t) {
    t.style.isTight() && this.classes.push("mtight");
    var a = t.getColor();
    a && (this.style.color = a);
  }
}, Ji = function(e) {
  var t = document.createElement(e);
  t.className = qt(this.classes), Object.assign(t.style, this.style);
  for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
  for (var a = 0; a < this.children.length; a++) t.appendChild(this.children[a].toNode());
  return t;
}, bo = /[\s"'>/=\x00-\x1f]/, es = function(e) {
  var t = "<" + e;
  this.classes.length && (t += ' class="' + Ae(qt(this.classes)) + '"');
  var n = ga(this.style);
  n && (t += ' style="' + Ae(n) + '"');
  for (var a of Object.keys(this.attributes)) {
    if (bo.test(a)) throw new N("Invalid attribute name '" + a + "'");
    t += " " + a + '="' + Ae(this.attributes[a]) + '"';
  }
  t += ">";
  for (var i = 0; i < this.children.length; i++) t += this.children[i].toMarkup();
  return t += "</" + e + ">", t;
}, Gt = class {
  constructor(e, t, n, a) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, Zi.call(this, e, n, a), this.children = t || [];
  }
  setAttribute(e, t) {
    this.attributes[e] = t;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return Ji.call(this, "span");
  }
  toMarkup() {
    return es.call(this, "span");
  }
}, un = class {
  constructor(e, t, n, a) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, Zi.call(this, t, a), this.children = n || [], this.setAttribute("href", e);
  }
  setAttribute(e, t) {
    this.attributes[e] = t;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return Ji.call(this, "a");
  }
  toMarkup() {
    return es.call(this, "a");
  }
}, Yr = class {
  constructor(e, t, n) {
    this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = t, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createElement("img");
    return e.src = this.src, e.alt = this.alt, e.className = "mord", Object.assign(e.style, this.style), e;
  }
  toMarkup() {
    var e = '<img src="' + Ae(this.src) + '"' + (' alt="' + Ae(this.alt) + '"'), t = ga(this.style);
    return t && (e += ' style="' + Ae(t) + '"'), e += "'/>", e;
  }
}, _o = { \u00EE: "\u0131\u0302", \u00EF: "\u0131\u0308", \u00ED: "\u0131\u0301", \u00EC: "\u0131\u0300" }, De = class {
  constructor(e, t, n, a, i, l, m, u) {
    this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = t || 0, this.depth = n || 0, this.italic = a || 0, this.skew = i || 0, this.width = l || 0, this.classes = m || [], this.style = u || {}, this.maxFontSize = 0;
    var f = io(this.text.charCodeAt(0));
    f && this.classes.push(f + "_fallback"), /[îïíì]/.test(this.text) && (this.text = _o[this.text]);
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createTextNode(this.text), t = null;
    return this.italic > 0 && (t = document.createElement("span"), t.style.marginRight = D(this.italic)), this.classes.length > 0 && (t = t || document.createElement("span"), t.className = qt(this.classes)), Object.keys(this.style).length > 0 && (t = t || document.createElement("span"), Object.assign(t.style, this.style)), t ? (t.appendChild(e), t) : e;
  }
  toMarkup() {
    var e = false, t = "<span";
    this.classes.length && (e = true, t += ' class="', t += Ae(qt(this.classes)), t += '"');
    var n = "";
    this.italic > 0 && (n += "margin-right:" + D(this.italic) + ";"), n += ga(this.style), n && (e = true, t += ' style="' + Ae(n) + '"');
    var a = Ae(this.text);
    return e ? (t += ">", t += a, t += "</span>", t) : a;
  }
}, Je = class {
  constructor(e, t) {
    this.children = void 0, this.attributes = void 0, this.children = e || [], this.attributes = t || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", t = document.createElementNS(e, "svg");
    for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
    for (var a = 0; a < this.children.length; a++) t.appendChild(this.children[a].toNode());
    return t;
  }
  toMarkup() {
    var e = '<svg xmlns="http://www.w3.org/2000/svg"';
    for (var t of Object.keys(this.attributes)) e += " " + t + '="' + Ae(this.attributes[t]) + '"';
    e += ">";
    for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
    return e += "</svg>", e;
  }
}, dt = class {
  constructor(e, t) {
    this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = t;
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", t = document.createElementNS(e, "path");
    return this.alternate ? t.setAttribute("d", this.alternate) : t.setAttribute("d", gi[this.pathName]), t;
  }
  toMarkup() {
    return this.alternate ? '<path d="' + Ae(this.alternate) + '"/>' : '<path d="' + Ae(gi[this.pathName]) + '"/>';
  }
}, In = class {
  constructor(e) {
    this.attributes = void 0, this.attributes = e || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", t = document.createElementNS(e, "line");
    for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
    return t;
  }
  toMarkup() {
    var e = "<line";
    for (var t of Object.keys(this.attributes)) e += " " + t + '="' + Ae(this.attributes[t]) + '"';
    return e += "/>", e;
  }
};
function yo(r15) {
  if (r15 instanceof De) return r15;
  throw new Error("Expected symbolNode but got " + String(r15) + ".");
}
function Co(r15) {
  if (r15 instanceof Gt) return r15;
  throw new Error("Expected span<HtmlDomNode> but got " + String(r15) + ".");
}
var wo = (r15) => r15 instanceof Gt || r15 instanceof un || r15 instanceof Bt, ct = { "AMS-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68889, 0, 0, 0.72222], 66: [0, 0.68889, 0, 0, 0.66667], 67: [0, 0.68889, 0, 0, 0.72222], 68: [0, 0.68889, 0, 0, 0.72222], 69: [0, 0.68889, 0, 0, 0.66667], 70: [0, 0.68889, 0, 0, 0.61111], 71: [0, 0.68889, 0, 0, 0.77778], 72: [0, 0.68889, 0, 0, 0.77778], 73: [0, 0.68889, 0, 0, 0.38889], 74: [0.16667, 0.68889, 0, 0, 0.5], 75: [0, 0.68889, 0, 0, 0.77778], 76: [0, 0.68889, 0, 0, 0.66667], 77: [0, 0.68889, 0, 0, 0.94445], 78: [0, 0.68889, 0, 0, 0.72222], 79: [0.16667, 0.68889, 0, 0, 0.77778], 80: [0, 0.68889, 0, 0, 0.61111], 81: [0.16667, 0.68889, 0, 0, 0.77778], 82: [0, 0.68889, 0, 0, 0.72222], 83: [0, 0.68889, 0, 0, 0.55556], 84: [0, 0.68889, 0, 0, 0.66667], 85: [0, 0.68889, 0, 0, 0.72222], 86: [0, 0.68889, 0, 0, 0.72222], 87: [0, 0.68889, 0, 0, 1], 88: [0, 0.68889, 0, 0, 0.72222], 89: [0, 0.68889, 0, 0, 0.72222], 90: [0, 0.68889, 0, 0, 0.66667], 107: [0, 0.68889, 0, 0, 0.55556], 160: [0, 0, 0, 0, 0.25], 165: [0, 0.675, 0.025, 0, 0.75], 174: [0.15559, 0.69224, 0, 0, 0.94666], 240: [0, 0.68889, 0, 0, 0.55556], 295: [0, 0.68889, 0, 0, 0.54028], 710: [0, 0.825, 0, 0, 2.33334], 732: [0, 0.9, 0, 0, 2.33334], 770: [0, 0.825, 0, 0, 2.33334], 771: [0, 0.9, 0, 0, 2.33334], 989: [0.08167, 0.58167, 0, 0, 0.77778], 1008: [0, 0.43056, 0.04028, 0, 0.66667], 8245: [0, 0.54986, 0, 0, 0.275], 8463: [0, 0.68889, 0, 0, 0.54028], 8487: [0, 0.68889, 0, 0, 0.72222], 8498: [0, 0.68889, 0, 0, 0.55556], 8502: [0, 0.68889, 0, 0, 0.66667], 8503: [0, 0.68889, 0, 0, 0.44445], 8504: [0, 0.68889, 0, 0, 0.66667], 8513: [0, 0.68889, 0, 0, 0.63889], 8592: [-0.03598, 0.46402, 0, 0, 0.5], 8594: [-0.03598, 0.46402, 0, 0, 0.5], 8602: [-0.13313, 0.36687, 0, 0, 1], 8603: [-0.13313, 0.36687, 0, 0, 1], 8606: [0.01354, 0.52239, 0, 0, 1], 8608: [0.01354, 0.52239, 0, 0, 1], 8610: [0.01354, 0.52239, 0, 0, 1.11111], 8611: [0.01354, 0.52239, 0, 0, 1.11111], 8619: [0, 0.54986, 0, 0, 1], 8620: [0, 0.54986, 0, 0, 1], 8621: [-0.13313, 0.37788, 0, 0, 1.38889], 8622: [-0.13313, 0.36687, 0, 0, 1], 8624: [0, 0.69224, 0, 0, 0.5], 8625: [0, 0.69224, 0, 0, 0.5], 8630: [0, 0.43056, 0, 0, 1], 8631: [0, 0.43056, 0, 0, 1], 8634: [0.08198, 0.58198, 0, 0, 0.77778], 8635: [0.08198, 0.58198, 0, 0, 0.77778], 8638: [0.19444, 0.69224, 0, 0, 0.41667], 8639: [0.19444, 0.69224, 0, 0, 0.41667], 8642: [0.19444, 0.69224, 0, 0, 0.41667], 8643: [0.19444, 0.69224, 0, 0, 0.41667], 8644: [0.1808, 0.675, 0, 0, 1], 8646: [0.1808, 0.675, 0, 0, 1], 8647: [0.1808, 0.675, 0, 0, 1], 8648: [0.19444, 0.69224, 0, 0, 0.83334], 8649: [0.1808, 0.675, 0, 0, 1], 8650: [0.19444, 0.69224, 0, 0, 0.83334], 8651: [0.01354, 0.52239, 0, 0, 1], 8652: [0.01354, 0.52239, 0, 0, 1], 8653: [-0.13313, 0.36687, 0, 0, 1], 8654: [-0.13313, 0.36687, 0, 0, 1], 8655: [-0.13313, 0.36687, 0, 0, 1], 8666: [0.13667, 0.63667, 0, 0, 1], 8667: [0.13667, 0.63667, 0, 0, 1], 8669: [-0.13313, 0.37788, 0, 0, 1], 8672: [-0.064, 0.437, 0, 0, 1.334], 8674: [-0.064, 0.437, 0, 0, 1.334], 8705: [0, 0.825, 0, 0, 0.5], 8708: [0, 0.68889, 0, 0, 0.55556], 8709: [0.08167, 0.58167, 0, 0, 0.77778], 8717: [0, 0.43056, 0, 0, 0.42917], 8722: [-0.03598, 0.46402, 0, 0, 0.5], 8724: [0.08198, 0.69224, 0, 0, 0.77778], 8726: [0.08167, 0.58167, 0, 0, 0.77778], 8733: [0, 0.69224, 0, 0, 0.77778], 8736: [0, 0.69224, 0, 0, 0.72222], 8737: [0, 0.69224, 0, 0, 0.72222], 8738: [0.03517, 0.52239, 0, 0, 0.72222], 8739: [0.08167, 0.58167, 0, 0, 0.22222], 8740: [0.25142, 0.74111, 0, 0, 0.27778], 8741: [0.08167, 0.58167, 0, 0, 0.38889], 8742: [0.25142, 0.74111, 0, 0, 0.5], 8756: [0, 0.69224, 0, 0, 0.66667], 8757: [0, 0.69224, 0, 0, 0.66667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8765: [-0.13313, 0.37788, 0, 0, 0.77778], 8769: [-0.13313, 0.36687, 0, 0, 0.77778], 8770: [-0.03625, 0.46375, 0, 0, 0.77778], 8774: [0.30274, 0.79383, 0, 0, 0.77778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8778: [0.08167, 0.58167, 0, 0, 0.77778], 8782: [0.06062, 0.54986, 0, 0, 0.77778], 8783: [0.06062, 0.54986, 0, 0, 0.77778], 8785: [0.08198, 0.58198, 0, 0, 0.77778], 8786: [0.08198, 0.58198, 0, 0, 0.77778], 8787: [0.08198, 0.58198, 0, 0, 0.77778], 8790: [0, 0.69224, 0, 0, 0.77778], 8791: [0.22958, 0.72958, 0, 0, 0.77778], 8796: [0.08198, 0.91667, 0, 0, 0.77778], 8806: [0.25583, 0.75583, 0, 0, 0.77778], 8807: [0.25583, 0.75583, 0, 0, 0.77778], 8808: [0.25142, 0.75726, 0, 0, 0.77778], 8809: [0.25142, 0.75726, 0, 0, 0.77778], 8812: [0.25583, 0.75583, 0, 0, 0.5], 8814: [0.20576, 0.70576, 0, 0, 0.77778], 8815: [0.20576, 0.70576, 0, 0, 0.77778], 8816: [0.30274, 0.79383, 0, 0, 0.77778], 8817: [0.30274, 0.79383, 0, 0, 0.77778], 8818: [0.22958, 0.72958, 0, 0, 0.77778], 8819: [0.22958, 0.72958, 0, 0, 0.77778], 8822: [0.1808, 0.675, 0, 0, 0.77778], 8823: [0.1808, 0.675, 0, 0, 0.77778], 8828: [0.13667, 0.63667, 0, 0, 0.77778], 8829: [0.13667, 0.63667, 0, 0, 0.77778], 8830: [0.22958, 0.72958, 0, 0, 0.77778], 8831: [0.22958, 0.72958, 0, 0, 0.77778], 8832: [0.20576, 0.70576, 0, 0, 0.77778], 8833: [0.20576, 0.70576, 0, 0, 0.77778], 8840: [0.30274, 0.79383, 0, 0, 0.77778], 8841: [0.30274, 0.79383, 0, 0, 0.77778], 8842: [0.13597, 0.63597, 0, 0, 0.77778], 8843: [0.13597, 0.63597, 0, 0, 0.77778], 8847: [0.03517, 0.54986, 0, 0, 0.77778], 8848: [0.03517, 0.54986, 0, 0, 0.77778], 8858: [0.08198, 0.58198, 0, 0, 0.77778], 8859: [0.08198, 0.58198, 0, 0, 0.77778], 8861: [0.08198, 0.58198, 0, 0, 0.77778], 8862: [0, 0.675, 0, 0, 0.77778], 8863: [0, 0.675, 0, 0, 0.77778], 8864: [0, 0.675, 0, 0, 0.77778], 8865: [0, 0.675, 0, 0, 0.77778], 8872: [0, 0.69224, 0, 0, 0.61111], 8873: [0, 0.69224, 0, 0, 0.72222], 8874: [0, 0.69224, 0, 0, 0.88889], 8876: [0, 0.68889, 0, 0, 0.61111], 8877: [0, 0.68889, 0, 0, 0.61111], 8878: [0, 0.68889, 0, 0, 0.72222], 8879: [0, 0.68889, 0, 0, 0.72222], 8882: [0.03517, 0.54986, 0, 0, 0.77778], 8883: [0.03517, 0.54986, 0, 0, 0.77778], 8884: [0.13667, 0.63667, 0, 0, 0.77778], 8885: [0.13667, 0.63667, 0, 0, 0.77778], 8888: [0, 0.54986, 0, 0, 1.11111], 8890: [0.19444, 0.43056, 0, 0, 0.55556], 8891: [0.19444, 0.69224, 0, 0, 0.61111], 8892: [0.19444, 0.69224, 0, 0, 0.61111], 8901: [0, 0.54986, 0, 0, 0.27778], 8903: [0.08167, 0.58167, 0, 0, 0.77778], 8905: [0.08167, 0.58167, 0, 0, 0.77778], 8906: [0.08167, 0.58167, 0, 0, 0.77778], 8907: [0, 0.69224, 0, 0, 0.77778], 8908: [0, 0.69224, 0, 0, 0.77778], 8909: [-0.03598, 0.46402, 0, 0, 0.77778], 8910: [0, 0.54986, 0, 0, 0.76042], 8911: [0, 0.54986, 0, 0, 0.76042], 8912: [0.03517, 0.54986, 0, 0, 0.77778], 8913: [0.03517, 0.54986, 0, 0, 0.77778], 8914: [0, 0.54986, 0, 0, 0.66667], 8915: [0, 0.54986, 0, 0, 0.66667], 8916: [0, 0.69224, 0, 0, 0.66667], 8918: [0.0391, 0.5391, 0, 0, 0.77778], 8919: [0.0391, 0.5391, 0, 0, 0.77778], 8920: [0.03517, 0.54986, 0, 0, 1.33334], 8921: [0.03517, 0.54986, 0, 0, 1.33334], 8922: [0.38569, 0.88569, 0, 0, 0.77778], 8923: [0.38569, 0.88569, 0, 0, 0.77778], 8926: [0.13667, 0.63667, 0, 0, 0.77778], 8927: [0.13667, 0.63667, 0, 0, 0.77778], 8928: [0.30274, 0.79383, 0, 0, 0.77778], 8929: [0.30274, 0.79383, 0, 0, 0.77778], 8934: [0.23222, 0.74111, 0, 0, 0.77778], 8935: [0.23222, 0.74111, 0, 0, 0.77778], 8936: [0.23222, 0.74111, 0, 0, 0.77778], 8937: [0.23222, 0.74111, 0, 0, 0.77778], 8938: [0.20576, 0.70576, 0, 0, 0.77778], 8939: [0.20576, 0.70576, 0, 0, 0.77778], 8940: [0.30274, 0.79383, 0, 0, 0.77778], 8941: [0.30274, 0.79383, 0, 0, 0.77778], 8994: [0.19444, 0.69224, 0, 0, 0.77778], 8995: [0.19444, 0.69224, 0, 0, 0.77778], 9416: [0.15559, 0.69224, 0, 0, 0.90222], 9484: [0, 0.69224, 0, 0, 0.5], 9488: [0, 0.69224, 0, 0, 0.5], 9492: [0, 0.37788, 0, 0, 0.5], 9496: [0, 0.37788, 0, 0, 0.5], 9585: [0.19444, 0.68889, 0, 0, 0.88889], 9586: [0.19444, 0.74111, 0, 0, 0.88889], 9632: [0, 0.675, 0, 0, 0.77778], 9633: [0, 0.675, 0, 0, 0.77778], 9650: [0, 0.54986, 0, 0, 0.72222], 9651: [0, 0.54986, 0, 0, 0.72222], 9654: [0.03517, 0.54986, 0, 0, 0.77778], 9660: [0, 0.54986, 0, 0, 0.72222], 9661: [0, 0.54986, 0, 0, 0.72222], 9664: [0.03517, 0.54986, 0, 0, 0.77778], 9674: [0.11111, 0.69224, 0, 0, 0.66667], 9733: [0.19444, 0.69224, 0, 0, 0.94445], 10003: [0, 0.69224, 0, 0, 0.83334], 10016: [0, 0.69224, 0, 0, 0.83334], 10731: [0.11111, 0.69224, 0, 0, 0.66667], 10846: [0.19444, 0.75583, 0, 0, 0.61111], 10877: [0.13667, 0.63667, 0, 0, 0.77778], 10878: [0.13667, 0.63667, 0, 0, 0.77778], 10885: [0.25583, 0.75583, 0, 0, 0.77778], 10886: [0.25583, 0.75583, 0, 0, 0.77778], 10887: [0.13597, 0.63597, 0, 0, 0.77778], 10888: [0.13597, 0.63597, 0, 0, 0.77778], 10889: [0.26167, 0.75726, 0, 0, 0.77778], 10890: [0.26167, 0.75726, 0, 0, 0.77778], 10891: [0.48256, 0.98256, 0, 0, 0.77778], 10892: [0.48256, 0.98256, 0, 0, 0.77778], 10901: [0.13667, 0.63667, 0, 0, 0.77778], 10902: [0.13667, 0.63667, 0, 0, 0.77778], 10933: [0.25142, 0.75726, 0, 0, 0.77778], 10934: [0.25142, 0.75726, 0, 0, 0.77778], 10935: [0.26167, 0.75726, 0, 0, 0.77778], 10936: [0.26167, 0.75726, 0, 0, 0.77778], 10937: [0.26167, 0.75726, 0, 0, 0.77778], 10938: [0.26167, 0.75726, 0, 0, 0.77778], 10949: [0.25583, 0.75583, 0, 0, 0.77778], 10950: [0.25583, 0.75583, 0, 0, 0.77778], 10955: [0.28481, 0.79383, 0, 0, 0.77778], 10956: [0.28481, 0.79383, 0, 0, 0.77778], 57350: [0.08167, 0.58167, 0, 0, 0.22222], 57351: [0.08167, 0.58167, 0, 0, 0.38889], 57352: [0.08167, 0.58167, 0, 0, 0.77778], 57353: [0, 0.43056, 0.04028, 0, 0.66667], 57356: [0.25142, 0.75726, 0, 0, 0.77778], 57357: [0.25142, 0.75726, 0, 0, 0.77778], 57358: [0.41951, 0.91951, 0, 0, 0.77778], 57359: [0.30274, 0.79383, 0, 0, 0.77778], 57360: [0.30274, 0.79383, 0, 0, 0.77778], 57361: [0.41951, 0.91951, 0, 0, 0.77778], 57366: [0.25142, 0.75726, 0, 0, 0.77778], 57367: [0.25142, 0.75726, 0, 0, 0.77778], 57368: [0.25142, 0.75726, 0, 0, 0.77778], 57369: [0.25142, 0.75726, 0, 0, 0.77778], 57370: [0.13597, 0.63597, 0, 0, 0.77778], 57371: [0.13597, 0.63597, 0, 0, 0.77778] }, "Caligraphic-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.68333, 0, 0.19445, 0.79847], 66: [0, 0.68333, 0.03041, 0.13889, 0.65681], 67: [0, 0.68333, 0.05834, 0.13889, 0.52653], 68: [0, 0.68333, 0.02778, 0.08334, 0.77139], 69: [0, 0.68333, 0.08944, 0.11111, 0.52778], 70: [0, 0.68333, 0.09931, 0.11111, 0.71875], 71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 72: [0, 0.68333, 965e-5, 0.11111, 0.84452], 73: [0, 0.68333, 0.07382, 0, 0.54452], 74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 75: [0, 0.68333, 0.01445, 0.05556, 0.76195], 76: [0, 0.68333, 0, 0.13889, 0.68972], 77: [0, 0.68333, 0, 0.13889, 1.2009], 78: [0, 0.68333, 0.14736, 0.08334, 0.82049], 79: [0, 0.68333, 0.02778, 0.11111, 0.79611], 80: [0, 0.68333, 0.08222, 0.08334, 0.69556], 81: [0.09722, 0.68333, 0, 0.11111, 0.81667], 82: [0, 0.68333, 0, 0.08334, 0.8475], 83: [0, 0.68333, 0.075, 0.13889, 0.60556], 84: [0, 0.68333, 0.25417, 0, 0.54464], 85: [0, 0.68333, 0.09931, 0.08334, 0.62583], 86: [0, 0.68333, 0.08222, 0, 0.61278], 87: [0, 0.68333, 0.08222, 0.08334, 0.98778], 88: [0, 0.68333, 0.14643, 0.13889, 0.7133], 89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 90: [0, 0.68333, 0.07944, 0.13889, 0.72473], 160: [0, 0, 0, 0, 0.25] }, "Fraktur-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69141, 0, 0, 0.29574], 34: [0, 0.69141, 0, 0, 0.21471], 38: [0, 0.69141, 0, 0, 0.73786], 39: [0, 0.69141, 0, 0, 0.21201], 40: [0.24982, 0.74947, 0, 0, 0.38865], 41: [0.24982, 0.74947, 0, 0, 0.38865], 42: [0, 0.62119, 0, 0, 0.27764], 43: [0.08319, 0.58283, 0, 0, 0.75623], 44: [0, 0.10803, 0, 0, 0.27764], 45: [0.08319, 0.58283, 0, 0, 0.75623], 46: [0, 0.10803, 0, 0, 0.27764], 47: [0.24982, 0.74947, 0, 0, 0.50181], 48: [0, 0.47534, 0, 0, 0.50181], 49: [0, 0.47534, 0, 0, 0.50181], 50: [0, 0.47534, 0, 0, 0.50181], 51: [0.18906, 0.47534, 0, 0, 0.50181], 52: [0.18906, 0.47534, 0, 0, 0.50181], 53: [0.18906, 0.47534, 0, 0, 0.50181], 54: [0, 0.69141, 0, 0, 0.50181], 55: [0.18906, 0.47534, 0, 0, 0.50181], 56: [0, 0.69141, 0, 0, 0.50181], 57: [0.18906, 0.47534, 0, 0, 0.50181], 58: [0, 0.47534, 0, 0, 0.21606], 59: [0.12604, 0.47534, 0, 0, 0.21606], 61: [-0.13099, 0.36866, 0, 0, 0.75623], 63: [0, 0.69141, 0, 0, 0.36245], 65: [0, 0.69141, 0, 0, 0.7176], 66: [0, 0.69141, 0, 0, 0.88397], 67: [0, 0.69141, 0, 0, 0.61254], 68: [0, 0.69141, 0, 0, 0.83158], 69: [0, 0.69141, 0, 0, 0.66278], 70: [0.12604, 0.69141, 0, 0, 0.61119], 71: [0, 0.69141, 0, 0, 0.78539], 72: [0.06302, 0.69141, 0, 0, 0.7203], 73: [0, 0.69141, 0, 0, 0.55448], 74: [0.12604, 0.69141, 0, 0, 0.55231], 75: [0, 0.69141, 0, 0, 0.66845], 76: [0, 0.69141, 0, 0, 0.66602], 77: [0, 0.69141, 0, 0, 1.04953], 78: [0, 0.69141, 0, 0, 0.83212], 79: [0, 0.69141, 0, 0, 0.82699], 80: [0.18906, 0.69141, 0, 0, 0.82753], 81: [0.03781, 0.69141, 0, 0, 0.82699], 82: [0, 0.69141, 0, 0, 0.82807], 83: [0, 0.69141, 0, 0, 0.82861], 84: [0, 0.69141, 0, 0, 0.66899], 85: [0, 0.69141, 0, 0, 0.64576], 86: [0, 0.69141, 0, 0, 0.83131], 87: [0, 0.69141, 0, 0, 1.04602], 88: [0, 0.69141, 0, 0, 0.71922], 89: [0.18906, 0.69141, 0, 0, 0.83293], 90: [0.12604, 0.69141, 0, 0, 0.60201], 91: [0.24982, 0.74947, 0, 0, 0.27764], 93: [0.24982, 0.74947, 0, 0, 0.27764], 94: [0, 0.69141, 0, 0, 0.49965], 97: [0, 0.47534, 0, 0, 0.50046], 98: [0, 0.69141, 0, 0, 0.51315], 99: [0, 0.47534, 0, 0, 0.38946], 100: [0, 0.62119, 0, 0, 0.49857], 101: [0, 0.47534, 0, 0, 0.40053], 102: [0.18906, 0.69141, 0, 0, 0.32626], 103: [0.18906, 0.47534, 0, 0, 0.5037], 104: [0.18906, 0.69141, 0, 0, 0.52126], 105: [0, 0.69141, 0, 0, 0.27899], 106: [0, 0.69141, 0, 0, 0.28088], 107: [0, 0.69141, 0, 0, 0.38946], 108: [0, 0.69141, 0, 0, 0.27953], 109: [0, 0.47534, 0, 0, 0.76676], 110: [0, 0.47534, 0, 0, 0.52666], 111: [0, 0.47534, 0, 0, 0.48885], 112: [0.18906, 0.52396, 0, 0, 0.50046], 113: [0.18906, 0.47534, 0, 0, 0.48912], 114: [0, 0.47534, 0, 0, 0.38919], 115: [0, 0.47534, 0, 0, 0.44266], 116: [0, 0.62119, 0, 0, 0.33301], 117: [0, 0.47534, 0, 0, 0.5172], 118: [0, 0.52396, 0, 0, 0.5118], 119: [0, 0.52396, 0, 0, 0.77351], 120: [0.18906, 0.47534, 0, 0, 0.38865], 121: [0.18906, 0.47534, 0, 0, 0.49884], 122: [0.18906, 0.47534, 0, 0, 0.39054], 160: [0, 0, 0, 0, 0.25], 8216: [0, 0.69141, 0, 0, 0.21471], 8217: [0, 0.69141, 0, 0, 0.21471], 58112: [0, 0.62119, 0, 0, 0.49749], 58113: [0, 0.62119, 0, 0, 0.4983], 58114: [0.18906, 0.69141, 0, 0, 0.33328], 58115: [0.18906, 0.69141, 0, 0, 0.32923], 58116: [0.18906, 0.47534, 0, 0, 0.50343], 58117: [0, 0.69141, 0, 0, 0.33301], 58118: [0, 0.62119, 0, 0, 0.33409], 58119: [0, 0.47534, 0, 0, 0.50073] }, "Main-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.35], 34: [0, 0.69444, 0, 0, 0.60278], 35: [0.19444, 0.69444, 0, 0, 0.95833], 36: [0.05556, 0.75, 0, 0, 0.575], 37: [0.05556, 0.75, 0, 0, 0.95833], 38: [0, 0.69444, 0, 0, 0.89444], 39: [0, 0.69444, 0, 0, 0.31944], 40: [0.25, 0.75, 0, 0, 0.44722], 41: [0.25, 0.75, 0, 0, 0.44722], 42: [0, 0.75, 0, 0, 0.575], 43: [0.13333, 0.63333, 0, 0, 0.89444], 44: [0.19444, 0.15556, 0, 0, 0.31944], 45: [0, 0.44444, 0, 0, 0.38333], 46: [0, 0.15556, 0, 0, 0.31944], 47: [0.25, 0.75, 0, 0, 0.575], 48: [0, 0.64444, 0, 0, 0.575], 49: [0, 0.64444, 0, 0, 0.575], 50: [0, 0.64444, 0, 0, 0.575], 51: [0, 0.64444, 0, 0, 0.575], 52: [0, 0.64444, 0, 0, 0.575], 53: [0, 0.64444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0, 0.64444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0, 0.64444, 0, 0, 0.575], 58: [0, 0.44444, 0, 0, 0.31944], 59: [0.19444, 0.44444, 0, 0, 0.31944], 60: [0.08556, 0.58556, 0, 0, 0.89444], 61: [-0.10889, 0.39111, 0, 0, 0.89444], 62: [0.08556, 0.58556, 0, 0, 0.89444], 63: [0, 0.69444, 0, 0, 0.54305], 64: [0, 0.69444, 0, 0, 0.89444], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0, 0, 0.81805], 67: [0, 0.68611, 0, 0, 0.83055], 68: [0, 0.68611, 0, 0, 0.88194], 69: [0, 0.68611, 0, 0, 0.75555], 70: [0, 0.68611, 0, 0, 0.72361], 71: [0, 0.68611, 0, 0, 0.90416], 72: [0, 0.68611, 0, 0, 0.9], 73: [0, 0.68611, 0, 0, 0.43611], 74: [0, 0.68611, 0, 0, 0.59444], 75: [0, 0.68611, 0, 0, 0.90138], 76: [0, 0.68611, 0, 0, 0.69166], 77: [0, 0.68611, 0, 0, 1.09166], 78: [0, 0.68611, 0, 0, 0.9], 79: [0, 0.68611, 0, 0, 0.86388], 80: [0, 0.68611, 0, 0, 0.78611], 81: [0.19444, 0.68611, 0, 0, 0.86388], 82: [0, 0.68611, 0, 0, 0.8625], 83: [0, 0.68611, 0, 0, 0.63889], 84: [0, 0.68611, 0, 0, 0.8], 85: [0, 0.68611, 0, 0, 0.88472], 86: [0, 0.68611, 0.01597, 0, 0.86944], 87: [0, 0.68611, 0.01597, 0, 1.18888], 88: [0, 0.68611, 0, 0, 0.86944], 89: [0, 0.68611, 0.02875, 0, 0.86944], 90: [0, 0.68611, 0, 0, 0.70277], 91: [0.25, 0.75, 0, 0, 0.31944], 92: [0.25, 0.75, 0, 0, 0.575], 93: [0.25, 0.75, 0, 0, 0.31944], 94: [0, 0.69444, 0, 0, 0.575], 95: [0.31, 0.13444, 0.03194, 0, 0.575], 97: [0, 0.44444, 0, 0, 0.55902], 98: [0, 0.69444, 0, 0, 0.63889], 99: [0, 0.44444, 0, 0, 0.51111], 100: [0, 0.69444, 0, 0, 0.63889], 101: [0, 0.44444, 0, 0, 0.52708], 102: [0, 0.69444, 0.10903, 0, 0.35139], 103: [0.19444, 0.44444, 0.01597, 0, 0.575], 104: [0, 0.69444, 0, 0, 0.63889], 105: [0, 0.69444, 0, 0, 0.31944], 106: [0.19444, 0.69444, 0, 0, 0.35139], 107: [0, 0.69444, 0, 0, 0.60694], 108: [0, 0.69444, 0, 0, 0.31944], 109: [0, 0.44444, 0, 0, 0.95833], 110: [0, 0.44444, 0, 0, 0.63889], 111: [0, 0.44444, 0, 0, 0.575], 112: [0.19444, 0.44444, 0, 0, 0.63889], 113: [0.19444, 0.44444, 0, 0, 0.60694], 114: [0, 0.44444, 0, 0, 0.47361], 115: [0, 0.44444, 0, 0, 0.45361], 116: [0, 0.63492, 0, 0, 0.44722], 117: [0, 0.44444, 0, 0, 0.63889], 118: [0, 0.44444, 0.01597, 0, 0.60694], 119: [0, 0.44444, 0.01597, 0, 0.83055], 120: [0, 0.44444, 0, 0, 0.60694], 121: [0.19444, 0.44444, 0.01597, 0, 0.60694], 122: [0, 0.44444, 0, 0, 0.51111], 123: [0.25, 0.75, 0, 0, 0.575], 124: [0.25, 0.75, 0, 0, 0.31944], 125: [0.25, 0.75, 0, 0, 0.575], 126: [0.35, 0.34444, 0, 0, 0.575], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.86853], 168: [0, 0.69444, 0, 0, 0.575], 172: [0, 0.44444, 0, 0, 0.76666], 176: [0, 0.69444, 0, 0, 0.86944], 177: [0.13333, 0.63333, 0, 0, 0.89444], 184: [0.17014, 0, 0, 0, 0.51111], 198: [0, 0.68611, 0, 0, 1.04166], 215: [0.13333, 0.63333, 0, 0, 0.89444], 216: [0.04861, 0.73472, 0, 0, 0.89444], 223: [0, 0.69444, 0, 0, 0.59722], 230: [0, 0.44444, 0, 0, 0.83055], 247: [0.13333, 0.63333, 0, 0, 0.89444], 248: [0.09722, 0.54167, 0, 0, 0.575], 305: [0, 0.44444, 0, 0, 0.31944], 338: [0, 0.68611, 0, 0, 1.16944], 339: [0, 0.44444, 0, 0, 0.89444], 567: [0.19444, 0.44444, 0, 0, 0.35139], 710: [0, 0.69444, 0, 0, 0.575], 711: [0, 0.63194, 0, 0, 0.575], 713: [0, 0.59611, 0, 0, 0.575], 714: [0, 0.69444, 0, 0, 0.575], 715: [0, 0.69444, 0, 0, 0.575], 728: [0, 0.69444, 0, 0, 0.575], 729: [0, 0.69444, 0, 0, 0.31944], 730: [0, 0.69444, 0, 0, 0.86944], 732: [0, 0.69444, 0, 0, 0.575], 733: [0, 0.69444, 0, 0, 0.575], 915: [0, 0.68611, 0, 0, 0.69166], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0, 0, 0.89444], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0, 0, 0.76666], 928: [0, 0.68611, 0, 0, 0.9], 931: [0, 0.68611, 0, 0, 0.83055], 933: [0, 0.68611, 0, 0, 0.89444], 934: [0, 0.68611, 0, 0, 0.83055], 936: [0, 0.68611, 0, 0, 0.89444], 937: [0, 0.68611, 0, 0, 0.83055], 8211: [0, 0.44444, 0.03194, 0, 0.575], 8212: [0, 0.44444, 0.03194, 0, 1.14999], 8216: [0, 0.69444, 0, 0, 0.31944], 8217: [0, 0.69444, 0, 0, 0.31944], 8220: [0, 0.69444, 0, 0, 0.60278], 8221: [0, 0.69444, 0, 0, 0.60278], 8224: [0.19444, 0.69444, 0, 0, 0.51111], 8225: [0.19444, 0.69444, 0, 0, 0.51111], 8242: [0, 0.55556, 0, 0, 0.34444], 8407: [0, 0.72444, 0.15486, 0, 0.575], 8463: [0, 0.69444, 0, 0, 0.66759], 8465: [0, 0.69444, 0, 0, 0.83055], 8467: [0, 0.69444, 0, 0, 0.47361], 8472: [0.19444, 0.44444, 0, 0, 0.74027], 8476: [0, 0.69444, 0, 0, 0.83055], 8501: [0, 0.69444, 0, 0, 0.70277], 8592: [-0.10889, 0.39111, 0, 0, 1.14999], 8593: [0.19444, 0.69444, 0, 0, 0.575], 8594: [-0.10889, 0.39111, 0, 0, 1.14999], 8595: [0.19444, 0.69444, 0, 0, 0.575], 8596: [-0.10889, 0.39111, 0, 0, 1.14999], 8597: [0.25, 0.75, 0, 0, 0.575], 8598: [0.19444, 0.69444, 0, 0, 1.14999], 8599: [0.19444, 0.69444, 0, 0, 1.14999], 8600: [0.19444, 0.69444, 0, 0, 1.14999], 8601: [0.19444, 0.69444, 0, 0, 1.14999], 8636: [-0.10889, 0.39111, 0, 0, 1.14999], 8637: [-0.10889, 0.39111, 0, 0, 1.14999], 8640: [-0.10889, 0.39111, 0, 0, 1.14999], 8641: [-0.10889, 0.39111, 0, 0, 1.14999], 8656: [-0.10889, 0.39111, 0, 0, 1.14999], 8657: [0.19444, 0.69444, 0, 0, 0.70277], 8658: [-0.10889, 0.39111, 0, 0, 1.14999], 8659: [0.19444, 0.69444, 0, 0, 0.70277], 8660: [-0.10889, 0.39111, 0, 0, 1.14999], 8661: [0.25, 0.75, 0, 0, 0.70277], 8704: [0, 0.69444, 0, 0, 0.63889], 8706: [0, 0.69444, 0.06389, 0, 0.62847], 8707: [0, 0.69444, 0, 0, 0.63889], 8709: [0.05556, 0.75, 0, 0, 0.575], 8711: [0, 0.68611, 0, 0, 0.95833], 8712: [0.08556, 0.58556, 0, 0, 0.76666], 8715: [0.08556, 0.58556, 0, 0, 0.76666], 8722: [0.13333, 0.63333, 0, 0, 0.89444], 8723: [0.13333, 0.63333, 0, 0, 0.89444], 8725: [0.25, 0.75, 0, 0, 0.575], 8726: [0.25, 0.75, 0, 0, 0.575], 8727: [-0.02778, 0.47222, 0, 0, 0.575], 8728: [-0.02639, 0.47361, 0, 0, 0.575], 8729: [-0.02639, 0.47361, 0, 0, 0.575], 8730: [0.18, 0.82, 0, 0, 0.95833], 8733: [0, 0.44444, 0, 0, 0.89444], 8734: [0, 0.44444, 0, 0, 1.14999], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.31944], 8741: [0.25, 0.75, 0, 0, 0.575], 8743: [0, 0.55556, 0, 0, 0.76666], 8744: [0, 0.55556, 0, 0, 0.76666], 8745: [0, 0.55556, 0, 0, 0.76666], 8746: [0, 0.55556, 0, 0, 0.76666], 8747: [0.19444, 0.69444, 0.12778, 0, 0.56875], 8764: [-0.10889, 0.39111, 0, 0, 0.89444], 8768: [0.19444, 0.69444, 0, 0, 0.31944], 8771: [222e-5, 0.50222, 0, 0, 0.89444], 8773: [0.027, 0.638, 0, 0, 0.894], 8776: [0.02444, 0.52444, 0, 0, 0.89444], 8781: [222e-5, 0.50222, 0, 0, 0.89444], 8801: [222e-5, 0.50222, 0, 0, 0.89444], 8804: [0.19667, 0.69667, 0, 0, 0.89444], 8805: [0.19667, 0.69667, 0, 0, 0.89444], 8810: [0.08556, 0.58556, 0, 0, 1.14999], 8811: [0.08556, 0.58556, 0, 0, 1.14999], 8826: [0.08556, 0.58556, 0, 0, 0.89444], 8827: [0.08556, 0.58556, 0, 0, 0.89444], 8834: [0.08556, 0.58556, 0, 0, 0.89444], 8835: [0.08556, 0.58556, 0, 0, 0.89444], 8838: [0.19667, 0.69667, 0, 0, 0.89444], 8839: [0.19667, 0.69667, 0, 0, 0.89444], 8846: [0, 0.55556, 0, 0, 0.76666], 8849: [0.19667, 0.69667, 0, 0, 0.89444], 8850: [0.19667, 0.69667, 0, 0, 0.89444], 8851: [0, 0.55556, 0, 0, 0.76666], 8852: [0, 0.55556, 0, 0, 0.76666], 8853: [0.13333, 0.63333, 0, 0, 0.89444], 8854: [0.13333, 0.63333, 0, 0, 0.89444], 8855: [0.13333, 0.63333, 0, 0, 0.89444], 8856: [0.13333, 0.63333, 0, 0, 0.89444], 8857: [0.13333, 0.63333, 0, 0, 0.89444], 8866: [0, 0.69444, 0, 0, 0.70277], 8867: [0, 0.69444, 0, 0, 0.70277], 8868: [0, 0.69444, 0, 0, 0.89444], 8869: [0, 0.69444, 0, 0, 0.89444], 8900: [-0.02639, 0.47361, 0, 0, 0.575], 8901: [-0.02639, 0.47361, 0, 0, 0.31944], 8902: [-0.02778, 0.47222, 0, 0, 0.575], 8968: [0.25, 0.75, 0, 0, 0.51111], 8969: [0.25, 0.75, 0, 0, 0.51111], 8970: [0.25, 0.75, 0, 0, 0.51111], 8971: [0.25, 0.75, 0, 0, 0.51111], 8994: [-0.13889, 0.36111, 0, 0, 1.14999], 8995: [-0.13889, 0.36111, 0, 0, 1.14999], 9651: [0.19444, 0.69444, 0, 0, 1.02222], 9657: [-0.02778, 0.47222, 0, 0, 0.575], 9661: [0.19444, 0.69444, 0, 0, 1.02222], 9667: [-0.02778, 0.47222, 0, 0, 0.575], 9711: [0.19444, 0.69444, 0, 0, 1.14999], 9824: [0.12963, 0.69444, 0, 0, 0.89444], 9825: [0.12963, 0.69444, 0, 0, 0.89444], 9826: [0.12963, 0.69444, 0, 0, 0.89444], 9827: [0.12963, 0.69444, 0, 0, 0.89444], 9837: [0, 0.75, 0, 0, 0.44722], 9838: [0.19444, 0.69444, 0, 0, 0.44722], 9839: [0.19444, 0.69444, 0, 0, 0.44722], 10216: [0.25, 0.75, 0, 0, 0.44722], 10217: [0.25, 0.75, 0, 0, 0.44722], 10815: [0, 0.68611, 0, 0, 0.9], 10927: [0.19667, 0.69667, 0, 0, 0.89444], 10928: [0.19667, 0.69667, 0, 0, 0.89444], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Main-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.11417, 0, 0.38611], 34: [0, 0.69444, 0.07939, 0, 0.62055], 35: [0.19444, 0.69444, 0.06833, 0, 0.94444], 37: [0.05556, 0.75, 0.12861, 0, 0.94444], 38: [0, 0.69444, 0.08528, 0, 0.88555], 39: [0, 0.69444, 0.12945, 0, 0.35555], 40: [0.25, 0.75, 0.15806, 0, 0.47333], 41: [0.25, 0.75, 0.03306, 0, 0.47333], 42: [0, 0.75, 0.14333, 0, 0.59111], 43: [0.10333, 0.60333, 0.03306, 0, 0.88555], 44: [0.19444, 0.14722, 0, 0, 0.35555], 45: [0, 0.44444, 0.02611, 0, 0.41444], 46: [0, 0.14722, 0, 0, 0.35555], 47: [0.25, 0.75, 0.15806, 0, 0.59111], 48: [0, 0.64444, 0.13167, 0, 0.59111], 49: [0, 0.64444, 0.13167, 0, 0.59111], 50: [0, 0.64444, 0.13167, 0, 0.59111], 51: [0, 0.64444, 0.13167, 0, 0.59111], 52: [0.19444, 0.64444, 0.13167, 0, 0.59111], 53: [0, 0.64444, 0.13167, 0, 0.59111], 54: [0, 0.64444, 0.13167, 0, 0.59111], 55: [0.19444, 0.64444, 0.13167, 0, 0.59111], 56: [0, 0.64444, 0.13167, 0, 0.59111], 57: [0, 0.64444, 0.13167, 0, 0.59111], 58: [0, 0.44444, 0.06695, 0, 0.35555], 59: [0.19444, 0.44444, 0.06695, 0, 0.35555], 61: [-0.10889, 0.39111, 0.06833, 0, 0.88555], 63: [0, 0.69444, 0.11472, 0, 0.59111], 64: [0, 0.69444, 0.09208, 0, 0.88555], 65: [0, 0.68611, 0, 0, 0.86555], 66: [0, 0.68611, 0.0992, 0, 0.81666], 67: [0, 0.68611, 0.14208, 0, 0.82666], 68: [0, 0.68611, 0.09062, 0, 0.87555], 69: [0, 0.68611, 0.11431, 0, 0.75666], 70: [0, 0.68611, 0.12903, 0, 0.72722], 71: [0, 0.68611, 0.07347, 0, 0.89527], 72: [0, 0.68611, 0.17208, 0, 0.8961], 73: [0, 0.68611, 0.15681, 0, 0.47166], 74: [0, 0.68611, 0.145, 0, 0.61055], 75: [0, 0.68611, 0.14208, 0, 0.89499], 76: [0, 0.68611, 0, 0, 0.69777], 77: [0, 0.68611, 0.17208, 0, 1.07277], 78: [0, 0.68611, 0.17208, 0, 0.8961], 79: [0, 0.68611, 0.09062, 0, 0.85499], 80: [0, 0.68611, 0.0992, 0, 0.78721], 81: [0.19444, 0.68611, 0.09062, 0, 0.85499], 82: [0, 0.68611, 0.02559, 0, 0.85944], 83: [0, 0.68611, 0.11264, 0, 0.64999], 84: [0, 0.68611, 0.12903, 0, 0.7961], 85: [0, 0.68611, 0.17208, 0, 0.88083], 86: [0, 0.68611, 0.18625, 0, 0.86555], 87: [0, 0.68611, 0.18625, 0, 1.15999], 88: [0, 0.68611, 0.15681, 0, 0.86555], 89: [0, 0.68611, 0.19803, 0, 0.86555], 90: [0, 0.68611, 0.14208, 0, 0.70888], 91: [0.25, 0.75, 0.1875, 0, 0.35611], 93: [0.25, 0.75, 0.09972, 0, 0.35611], 94: [0, 0.69444, 0.06709, 0, 0.59111], 95: [0.31, 0.13444, 0.09811, 0, 0.59111], 97: [0, 0.44444, 0.09426, 0, 0.59111], 98: [0, 0.69444, 0.07861, 0, 0.53222], 99: [0, 0.44444, 0.05222, 0, 0.53222], 100: [0, 0.69444, 0.10861, 0, 0.59111], 101: [0, 0.44444, 0.085, 0, 0.53222], 102: [0.19444, 0.69444, 0.21778, 0, 0.4], 103: [0.19444, 0.44444, 0.105, 0, 0.53222], 104: [0, 0.69444, 0.09426, 0, 0.59111], 105: [0, 0.69326, 0.11387, 0, 0.35555], 106: [0.19444, 0.69326, 0.1672, 0, 0.35555], 107: [0, 0.69444, 0.11111, 0, 0.53222], 108: [0, 0.69444, 0.10861, 0, 0.29666], 109: [0, 0.44444, 0.09426, 0, 0.94444], 110: [0, 0.44444, 0.09426, 0, 0.64999], 111: [0, 0.44444, 0.07861, 0, 0.59111], 112: [0.19444, 0.44444, 0.07861, 0, 0.59111], 113: [0.19444, 0.44444, 0.105, 0, 0.53222], 114: [0, 0.44444, 0.11111, 0, 0.50167], 115: [0, 0.44444, 0.08167, 0, 0.48694], 116: [0, 0.63492, 0.09639, 0, 0.385], 117: [0, 0.44444, 0.09426, 0, 0.62055], 118: [0, 0.44444, 0.11111, 0, 0.53222], 119: [0, 0.44444, 0.11111, 0, 0.76777], 120: [0, 0.44444, 0.12583, 0, 0.56055], 121: [0.19444, 0.44444, 0.105, 0, 0.56166], 122: [0, 0.44444, 0.13889, 0, 0.49055], 126: [0.35, 0.34444, 0.11472, 0, 0.59111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0.11473, 0, 0.59111], 176: [0, 0.69444, 0, 0, 0.94888], 184: [0.17014, 0, 0, 0, 0.53222], 198: [0, 0.68611, 0.11431, 0, 1.02277], 216: [0.04861, 0.73472, 0.09062, 0, 0.88555], 223: [0.19444, 0.69444, 0.09736, 0, 0.665], 230: [0, 0.44444, 0.085, 0, 0.82666], 248: [0.09722, 0.54167, 0.09458, 0, 0.59111], 305: [0, 0.44444, 0.09426, 0, 0.35555], 338: [0, 0.68611, 0.11431, 0, 1.14054], 339: [0, 0.44444, 0.085, 0, 0.82666], 567: [0.19444, 0.44444, 0.04611, 0, 0.385], 710: [0, 0.69444, 0.06709, 0, 0.59111], 711: [0, 0.63194, 0.08271, 0, 0.59111], 713: [0, 0.59444, 0.10444, 0, 0.59111], 714: [0, 0.69444, 0.08528, 0, 0.59111], 715: [0, 0.69444, 0, 0, 0.59111], 728: [0, 0.69444, 0.10333, 0, 0.59111], 729: [0, 0.69444, 0.12945, 0, 0.35555], 730: [0, 0.69444, 0, 0, 0.94888], 732: [0, 0.69444, 0.11472, 0, 0.59111], 733: [0, 0.69444, 0.11472, 0, 0.59111], 915: [0, 0.68611, 0.12903, 0, 0.69777], 916: [0, 0.68611, 0, 0, 0.94444], 920: [0, 0.68611, 0.09062, 0, 0.88555], 923: [0, 0.68611, 0, 0, 0.80666], 926: [0, 0.68611, 0.15092, 0, 0.76777], 928: [0, 0.68611, 0.17208, 0, 0.8961], 931: [0, 0.68611, 0.11431, 0, 0.82666], 933: [0, 0.68611, 0.10778, 0, 0.88555], 934: [0, 0.68611, 0.05632, 0, 0.82666], 936: [0, 0.68611, 0.10778, 0, 0.88555], 937: [0, 0.68611, 0.0992, 0, 0.82666], 8211: [0, 0.44444, 0.09811, 0, 0.59111], 8212: [0, 0.44444, 0.09811, 0, 1.18221], 8216: [0, 0.69444, 0.12945, 0, 0.35555], 8217: [0, 0.69444, 0.12945, 0, 0.35555], 8220: [0, 0.69444, 0.16772, 0, 0.62055], 8221: [0, 0.69444, 0.07939, 0, 0.62055] }, "Main-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.12417, 0, 0.30667], 34: [0, 0.69444, 0.06961, 0, 0.51444], 35: [0.19444, 0.69444, 0.06616, 0, 0.81777], 37: [0.05556, 0.75, 0.13639, 0, 0.81777], 38: [0, 0.69444, 0.09694, 0, 0.76666], 39: [0, 0.69444, 0.12417, 0, 0.30667], 40: [0.25, 0.75, 0.16194, 0, 0.40889], 41: [0.25, 0.75, 0.03694, 0, 0.40889], 42: [0, 0.75, 0.14917, 0, 0.51111], 43: [0.05667, 0.56167, 0.03694, 0, 0.76666], 44: [0.19444, 0.10556, 0, 0, 0.30667], 45: [0, 0.43056, 0.02826, 0, 0.35778], 46: [0, 0.10556, 0, 0, 0.30667], 47: [0.25, 0.75, 0.16194, 0, 0.51111], 48: [0, 0.64444, 0.13556, 0, 0.51111], 49: [0, 0.64444, 0.13556, 0, 0.51111], 50: [0, 0.64444, 0.13556, 0, 0.51111], 51: [0, 0.64444, 0.13556, 0, 0.51111], 52: [0.19444, 0.64444, 0.13556, 0, 0.51111], 53: [0, 0.64444, 0.13556, 0, 0.51111], 54: [0, 0.64444, 0.13556, 0, 0.51111], 55: [0.19444, 0.64444, 0.13556, 0, 0.51111], 56: [0, 0.64444, 0.13556, 0, 0.51111], 57: [0, 0.64444, 0.13556, 0, 0.51111], 58: [0, 0.43056, 0.0582, 0, 0.30667], 59: [0.19444, 0.43056, 0.0582, 0, 0.30667], 61: [-0.13313, 0.36687, 0.06616, 0, 0.76666], 63: [0, 0.69444, 0.1225, 0, 0.51111], 64: [0, 0.69444, 0.09597, 0, 0.76666], 65: [0, 0.68333, 0, 0, 0.74333], 66: [0, 0.68333, 0.10257, 0, 0.70389], 67: [0, 0.68333, 0.14528, 0, 0.71555], 68: [0, 0.68333, 0.09403, 0, 0.755], 69: [0, 0.68333, 0.12028, 0, 0.67833], 70: [0, 0.68333, 0.13305, 0, 0.65277], 71: [0, 0.68333, 0.08722, 0, 0.77361], 72: [0, 0.68333, 0.16389, 0, 0.74333], 73: [0, 0.68333, 0.15806, 0, 0.38555], 74: [0, 0.68333, 0.14028, 0, 0.525], 75: [0, 0.68333, 0.14528, 0, 0.76888], 76: [0, 0.68333, 0, 0, 0.62722], 77: [0, 0.68333, 0.16389, 0, 0.89666], 78: [0, 0.68333, 0.16389, 0, 0.74333], 79: [0, 0.68333, 0.09403, 0, 0.76666], 80: [0, 0.68333, 0.10257, 0, 0.67833], 81: [0.19444, 0.68333, 0.09403, 0, 0.76666], 82: [0, 0.68333, 0.03868, 0, 0.72944], 83: [0, 0.68333, 0.11972, 0, 0.56222], 84: [0, 0.68333, 0.13305, 0, 0.71555], 85: [0, 0.68333, 0.16389, 0, 0.74333], 86: [0, 0.68333, 0.18361, 0, 0.74333], 87: [0, 0.68333, 0.18361, 0, 0.99888], 88: [0, 0.68333, 0.15806, 0, 0.74333], 89: [0, 0.68333, 0.19383, 0, 0.74333], 90: [0, 0.68333, 0.14528, 0, 0.61333], 91: [0.25, 0.75, 0.1875, 0, 0.30667], 93: [0.25, 0.75, 0.10528, 0, 0.30667], 94: [0, 0.69444, 0.06646, 0, 0.51111], 95: [0.31, 0.12056, 0.09208, 0, 0.51111], 97: [0, 0.43056, 0.07671, 0, 0.51111], 98: [0, 0.69444, 0.06312, 0, 0.46], 99: [0, 0.43056, 0.05653, 0, 0.46], 100: [0, 0.69444, 0.10333, 0, 0.51111], 101: [0, 0.43056, 0.07514, 0, 0.46], 102: [0.19444, 0.69444, 0.21194, 0, 0.30667], 103: [0.19444, 0.43056, 0.08847, 0, 0.46], 104: [0, 0.69444, 0.07671, 0, 0.51111], 105: [0, 0.65536, 0.1019, 0, 0.30667], 106: [0.19444, 0.65536, 0.14467, 0, 0.30667], 107: [0, 0.69444, 0.10764, 0, 0.46], 108: [0, 0.69444, 0.10333, 0, 0.25555], 109: [0, 0.43056, 0.07671, 0, 0.81777], 110: [0, 0.43056, 0.07671, 0, 0.56222], 111: [0, 0.43056, 0.06312, 0, 0.51111], 112: [0.19444, 0.43056, 0.06312, 0, 0.51111], 113: [0.19444, 0.43056, 0.08847, 0, 0.46], 114: [0, 0.43056, 0.10764, 0, 0.42166], 115: [0, 0.43056, 0.08208, 0, 0.40889], 116: [0, 0.61508, 0.09486, 0, 0.33222], 117: [0, 0.43056, 0.07671, 0, 0.53666], 118: [0, 0.43056, 0.10764, 0, 0.46], 119: [0, 0.43056, 0.10764, 0, 0.66444], 120: [0, 0.43056, 0.12042, 0, 0.46389], 121: [0.19444, 0.43056, 0.08847, 0, 0.48555], 122: [0, 0.43056, 0.12292, 0, 0.40889], 126: [0.35, 0.31786, 0.11585, 0, 0.51111], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.66786, 0.10474, 0, 0.51111], 176: [0, 0.69444, 0, 0, 0.83129], 184: [0.17014, 0, 0, 0, 0.46], 198: [0, 0.68333, 0.12028, 0, 0.88277], 216: [0.04861, 0.73194, 0.09403, 0, 0.76666], 223: [0.19444, 0.69444, 0.10514, 0, 0.53666], 230: [0, 0.43056, 0.07514, 0, 0.71555], 248: [0.09722, 0.52778, 0.09194, 0, 0.51111], 338: [0, 0.68333, 0.12028, 0, 0.98499], 339: [0, 0.43056, 0.07514, 0, 0.71555], 710: [0, 0.69444, 0.06646, 0, 0.51111], 711: [0, 0.62847, 0.08295, 0, 0.51111], 713: [0, 0.56167, 0.10333, 0, 0.51111], 714: [0, 0.69444, 0.09694, 0, 0.51111], 715: [0, 0.69444, 0, 0, 0.51111], 728: [0, 0.69444, 0.10806, 0, 0.51111], 729: [0, 0.66786, 0.11752, 0, 0.30667], 730: [0, 0.69444, 0, 0, 0.83129], 732: [0, 0.66786, 0.11585, 0, 0.51111], 733: [0, 0.69444, 0.1225, 0, 0.51111], 915: [0, 0.68333, 0.13305, 0, 0.62722], 916: [0, 0.68333, 0, 0, 0.81777], 920: [0, 0.68333, 0.09403, 0, 0.76666], 923: [0, 0.68333, 0, 0, 0.69222], 926: [0, 0.68333, 0.15294, 0, 0.66444], 928: [0, 0.68333, 0.16389, 0, 0.74333], 931: [0, 0.68333, 0.12028, 0, 0.71555], 933: [0, 0.68333, 0.11111, 0, 0.76666], 934: [0, 0.68333, 0.05986, 0, 0.71555], 936: [0, 0.68333, 0.11111, 0, 0.76666], 937: [0, 0.68333, 0.10257, 0, 0.71555], 8211: [0, 0.43056, 0.09208, 0, 0.51111], 8212: [0, 0.43056, 0.09208, 0, 1.02222], 8216: [0, 0.69444, 0.12417, 0, 0.30667], 8217: [0, 0.69444, 0.12417, 0, 0.30667], 8220: [0, 0.69444, 0.1685, 0, 0.51444], 8221: [0, 0.69444, 0.06961, 0, 0.51444], 8463: [0, 0.68889, 0, 0, 0.54028] }, "Main-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.27778], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.77778], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.19444, 0.10556, 0, 0, 0.27778], 45: [0, 0.43056, 0, 0, 0.33333], 46: [0, 0.10556, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.64444, 0, 0, 0.5], 49: [0, 0.64444, 0, 0, 0.5], 50: [0, 0.64444, 0, 0, 0.5], 51: [0, 0.64444, 0, 0, 0.5], 52: [0, 0.64444, 0, 0, 0.5], 53: [0, 0.64444, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0, 0.64444, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0, 0.64444, 0, 0, 0.5], 58: [0, 0.43056, 0, 0, 0.27778], 59: [0.19444, 0.43056, 0, 0, 0.27778], 60: [0.0391, 0.5391, 0, 0, 0.77778], 61: [-0.13313, 0.36687, 0, 0, 0.77778], 62: [0.0391, 0.5391, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.77778], 65: [0, 0.68333, 0, 0, 0.75], 66: [0, 0.68333, 0, 0, 0.70834], 67: [0, 0.68333, 0, 0, 0.72222], 68: [0, 0.68333, 0, 0, 0.76389], 69: [0, 0.68333, 0, 0, 0.68056], 70: [0, 0.68333, 0, 0, 0.65278], 71: [0, 0.68333, 0, 0, 0.78472], 72: [0, 0.68333, 0, 0, 0.75], 73: [0, 0.68333, 0, 0, 0.36111], 74: [0, 0.68333, 0, 0, 0.51389], 75: [0, 0.68333, 0, 0, 0.77778], 76: [0, 0.68333, 0, 0, 0.625], 77: [0, 0.68333, 0, 0, 0.91667], 78: [0, 0.68333, 0, 0, 0.75], 79: [0, 0.68333, 0, 0, 0.77778], 80: [0, 0.68333, 0, 0, 0.68056], 81: [0.19444, 0.68333, 0, 0, 0.77778], 82: [0, 0.68333, 0, 0, 0.73611], 83: [0, 0.68333, 0, 0, 0.55556], 84: [0, 0.68333, 0, 0, 0.72222], 85: [0, 0.68333, 0, 0, 0.75], 86: [0, 0.68333, 0.01389, 0, 0.75], 87: [0, 0.68333, 0.01389, 0, 1.02778], 88: [0, 0.68333, 0, 0, 0.75], 89: [0, 0.68333, 0.025, 0, 0.75], 90: [0, 0.68333, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.27778], 92: [0.25, 0.75, 0, 0, 0.5], 93: [0.25, 0.75, 0, 0, 0.27778], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.31, 0.12056, 0.02778, 0, 0.5], 97: [0, 0.43056, 0, 0, 0.5], 98: [0, 0.69444, 0, 0, 0.55556], 99: [0, 0.43056, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.55556], 101: [0, 0.43056, 0, 0, 0.44445], 102: [0, 0.69444, 0.07778, 0, 0.30556], 103: [0.19444, 0.43056, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.55556], 105: [0, 0.66786, 0, 0, 0.27778], 106: [0.19444, 0.66786, 0, 0, 0.30556], 107: [0, 0.69444, 0, 0, 0.52778], 108: [0, 0.69444, 0, 0, 0.27778], 109: [0, 0.43056, 0, 0, 0.83334], 110: [0, 0.43056, 0, 0, 0.55556], 111: [0, 0.43056, 0, 0, 0.5], 112: [0.19444, 0.43056, 0, 0, 0.55556], 113: [0.19444, 0.43056, 0, 0, 0.52778], 114: [0, 0.43056, 0, 0, 0.39167], 115: [0, 0.43056, 0, 0, 0.39445], 116: [0, 0.61508, 0, 0, 0.38889], 117: [0, 0.43056, 0, 0, 0.55556], 118: [0, 0.43056, 0.01389, 0, 0.52778], 119: [0, 0.43056, 0.01389, 0, 0.72222], 120: [0, 0.43056, 0, 0, 0.52778], 121: [0.19444, 0.43056, 0.01389, 0, 0.52778], 122: [0, 0.43056, 0, 0, 0.44445], 123: [0.25, 0.75, 0, 0, 0.5], 124: [0.25, 0.75, 0, 0, 0.27778], 125: [0.25, 0.75, 0, 0, 0.5], 126: [0.35, 0.31786, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 163: [0, 0.69444, 0, 0, 0.76909], 167: [0.19444, 0.69444, 0, 0, 0.44445], 168: [0, 0.66786, 0, 0, 0.5], 172: [0, 0.43056, 0, 0, 0.66667], 176: [0, 0.69444, 0, 0, 0.75], 177: [0.08333, 0.58333, 0, 0, 0.77778], 182: [0.19444, 0.69444, 0, 0, 0.61111], 184: [0.17014, 0, 0, 0, 0.44445], 198: [0, 0.68333, 0, 0, 0.90278], 215: [0.08333, 0.58333, 0, 0, 0.77778], 216: [0.04861, 0.73194, 0, 0, 0.77778], 223: [0, 0.69444, 0, 0, 0.5], 230: [0, 0.43056, 0, 0, 0.72222], 247: [0.08333, 0.58333, 0, 0, 0.77778], 248: [0.09722, 0.52778, 0, 0, 0.5], 305: [0, 0.43056, 0, 0, 0.27778], 338: [0, 0.68333, 0, 0, 1.01389], 339: [0, 0.43056, 0, 0, 0.77778], 567: [0.19444, 0.43056, 0, 0, 0.30556], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.62847, 0, 0, 0.5], 713: [0, 0.56778, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.66786, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.75], 732: [0, 0.66786, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.68333, 0, 0, 0.625], 916: [0, 0.68333, 0, 0, 0.83334], 920: [0, 0.68333, 0, 0, 0.77778], 923: [0, 0.68333, 0, 0, 0.69445], 926: [0, 0.68333, 0, 0, 0.66667], 928: [0, 0.68333, 0, 0, 0.75], 931: [0, 0.68333, 0, 0, 0.72222], 933: [0, 0.68333, 0, 0, 0.77778], 934: [0, 0.68333, 0, 0, 0.72222], 936: [0, 0.68333, 0, 0, 0.77778], 937: [0, 0.68333, 0, 0, 0.72222], 8211: [0, 0.43056, 0.02778, 0, 0.5], 8212: [0, 0.43056, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5], 8224: [0.19444, 0.69444, 0, 0, 0.44445], 8225: [0.19444, 0.69444, 0, 0, 0.44445], 8230: [0, 0.123, 0, 0, 1.172], 8242: [0, 0.55556, 0, 0, 0.275], 8407: [0, 0.71444, 0.15382, 0, 0.5], 8463: [0, 0.68889, 0, 0, 0.54028], 8465: [0, 0.69444, 0, 0, 0.72222], 8467: [0, 0.69444, 0, 0.11111, 0.41667], 8472: [0.19444, 0.43056, 0, 0.11111, 0.63646], 8476: [0, 0.69444, 0, 0, 0.72222], 8501: [0, 0.69444, 0, 0, 0.61111], 8592: [-0.13313, 0.36687, 0, 0, 1], 8593: [0.19444, 0.69444, 0, 0, 0.5], 8594: [-0.13313, 0.36687, 0, 0, 1], 8595: [0.19444, 0.69444, 0, 0, 0.5], 8596: [-0.13313, 0.36687, 0, 0, 1], 8597: [0.25, 0.75, 0, 0, 0.5], 8598: [0.19444, 0.69444, 0, 0, 1], 8599: [0.19444, 0.69444, 0, 0, 1], 8600: [0.19444, 0.69444, 0, 0, 1], 8601: [0.19444, 0.69444, 0, 0, 1], 8614: [0.011, 0.511, 0, 0, 1], 8617: [0.011, 0.511, 0, 0, 1.126], 8618: [0.011, 0.511, 0, 0, 1.126], 8636: [-0.13313, 0.36687, 0, 0, 1], 8637: [-0.13313, 0.36687, 0, 0, 1], 8640: [-0.13313, 0.36687, 0, 0, 1], 8641: [-0.13313, 0.36687, 0, 0, 1], 8652: [0.011, 0.671, 0, 0, 1], 8656: [-0.13313, 0.36687, 0, 0, 1], 8657: [0.19444, 0.69444, 0, 0, 0.61111], 8658: [-0.13313, 0.36687, 0, 0, 1], 8659: [0.19444, 0.69444, 0, 0, 0.61111], 8660: [-0.13313, 0.36687, 0, 0, 1], 8661: [0.25, 0.75, 0, 0, 0.61111], 8704: [0, 0.69444, 0, 0, 0.55556], 8706: [0, 0.69444, 0.05556, 0.08334, 0.5309], 8707: [0, 0.69444, 0, 0, 0.55556], 8709: [0.05556, 0.75, 0, 0, 0.5], 8711: [0, 0.68333, 0, 0, 0.83334], 8712: [0.0391, 0.5391, 0, 0, 0.66667], 8715: [0.0391, 0.5391, 0, 0, 0.66667], 8722: [0.08333, 0.58333, 0, 0, 0.77778], 8723: [0.08333, 0.58333, 0, 0, 0.77778], 8725: [0.25, 0.75, 0, 0, 0.5], 8726: [0.25, 0.75, 0, 0, 0.5], 8727: [-0.03472, 0.46528, 0, 0, 0.5], 8728: [-0.05555, 0.44445, 0, 0, 0.5], 8729: [-0.05555, 0.44445, 0, 0, 0.5], 8730: [0.2, 0.8, 0, 0, 0.83334], 8733: [0, 0.43056, 0, 0, 0.77778], 8734: [0, 0.43056, 0, 0, 1], 8736: [0, 0.69224, 0, 0, 0.72222], 8739: [0.25, 0.75, 0, 0, 0.27778], 8741: [0.25, 0.75, 0, 0, 0.5], 8743: [0, 0.55556, 0, 0, 0.66667], 8744: [0, 0.55556, 0, 0, 0.66667], 8745: [0, 0.55556, 0, 0, 0.66667], 8746: [0, 0.55556, 0, 0, 0.66667], 8747: [0.19444, 0.69444, 0.11111, 0, 0.41667], 8764: [-0.13313, 0.36687, 0, 0, 0.77778], 8768: [0.19444, 0.69444, 0, 0, 0.27778], 8771: [-0.03625, 0.46375, 0, 0, 0.77778], 8773: [-0.022, 0.589, 0, 0, 0.778], 8776: [-0.01688, 0.48312, 0, 0, 0.77778], 8781: [-0.03625, 0.46375, 0, 0, 0.77778], 8784: [-0.133, 0.673, 0, 0, 0.778], 8801: [-0.03625, 0.46375, 0, 0, 0.77778], 8804: [0.13597, 0.63597, 0, 0, 0.77778], 8805: [0.13597, 0.63597, 0, 0, 0.77778], 8810: [0.0391, 0.5391, 0, 0, 1], 8811: [0.0391, 0.5391, 0, 0, 1], 8826: [0.0391, 0.5391, 0, 0, 0.77778], 8827: [0.0391, 0.5391, 0, 0, 0.77778], 8834: [0.0391, 0.5391, 0, 0, 0.77778], 8835: [0.0391, 0.5391, 0, 0, 0.77778], 8838: [0.13597, 0.63597, 0, 0, 0.77778], 8839: [0.13597, 0.63597, 0, 0, 0.77778], 8846: [0, 0.55556, 0, 0, 0.66667], 8849: [0.13597, 0.63597, 0, 0, 0.77778], 8850: [0.13597, 0.63597, 0, 0, 0.77778], 8851: [0, 0.55556, 0, 0, 0.66667], 8852: [0, 0.55556, 0, 0, 0.66667], 8853: [0.08333, 0.58333, 0, 0, 0.77778], 8854: [0.08333, 0.58333, 0, 0, 0.77778], 8855: [0.08333, 0.58333, 0, 0, 0.77778], 8856: [0.08333, 0.58333, 0, 0, 0.77778], 8857: [0.08333, 0.58333, 0, 0, 0.77778], 8866: [0, 0.69444, 0, 0, 0.61111], 8867: [0, 0.69444, 0, 0, 0.61111], 8868: [0, 0.69444, 0, 0, 0.77778], 8869: [0, 0.69444, 0, 0, 0.77778], 8872: [0.249, 0.75, 0, 0, 0.867], 8900: [-0.05555, 0.44445, 0, 0, 0.5], 8901: [-0.05555, 0.44445, 0, 0, 0.27778], 8902: [-0.03472, 0.46528, 0, 0, 0.5], 8904: [5e-3, 0.505, 0, 0, 0.9], 8942: [0.03, 0.903, 0, 0, 0.278], 8943: [-0.19, 0.313, 0, 0, 1.172], 8945: [-0.1, 0.823, 0, 0, 1.282], 8968: [0.25, 0.75, 0, 0, 0.44445], 8969: [0.25, 0.75, 0, 0, 0.44445], 8970: [0.25, 0.75, 0, 0, 0.44445], 8971: [0.25, 0.75, 0, 0, 0.44445], 8994: [-0.14236, 0.35764, 0, 0, 1], 8995: [-0.14236, 0.35764, 0, 0, 1], 9136: [0.244, 0.744, 0, 0, 0.412], 9137: [0.244, 0.745, 0, 0, 0.412], 9651: [0.19444, 0.69444, 0, 0, 0.88889], 9657: [-0.03472, 0.46528, 0, 0, 0.5], 9661: [0.19444, 0.69444, 0, 0, 0.88889], 9667: [-0.03472, 0.46528, 0, 0, 0.5], 9711: [0.19444, 0.69444, 0, 0, 1], 9824: [0.12963, 0.69444, 0, 0, 0.77778], 9825: [0.12963, 0.69444, 0, 0, 0.77778], 9826: [0.12963, 0.69444, 0, 0, 0.77778], 9827: [0.12963, 0.69444, 0, 0, 0.77778], 9837: [0, 0.75, 0, 0, 0.38889], 9838: [0.19444, 0.69444, 0, 0, 0.38889], 9839: [0.19444, 0.69444, 0, 0, 0.38889], 10216: [0.25, 0.75, 0, 0, 0.38889], 10217: [0.25, 0.75, 0, 0, 0.38889], 10222: [0.244, 0.744, 0, 0, 0.412], 10223: [0.244, 0.745, 0, 0, 0.412], 10229: [0.011, 0.511, 0, 0, 1.609], 10230: [0.011, 0.511, 0, 0, 1.638], 10231: [0.011, 0.511, 0, 0, 1.859], 10232: [0.024, 0.525, 0, 0, 1.609], 10233: [0.024, 0.525, 0, 0, 1.638], 10234: [0.024, 0.525, 0, 0, 1.858], 10236: [0.011, 0.511, 0, 0, 1.638], 10815: [0, 0.68333, 0, 0, 0.75], 10927: [0.13597, 0.63597, 0, 0, 0.77778], 10928: [0.13597, 0.63597, 0, 0, 0.77778], 57376: [0.19444, 0.69444, 0, 0, 0] }, "Math-BoldItalic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.44444, 0, 0, 0.575], 49: [0, 0.44444, 0, 0, 0.575], 50: [0, 0.44444, 0, 0, 0.575], 51: [0.19444, 0.44444, 0, 0, 0.575], 52: [0.19444, 0.44444, 0, 0, 0.575], 53: [0.19444, 0.44444, 0, 0, 0.575], 54: [0, 0.64444, 0, 0, 0.575], 55: [0.19444, 0.44444, 0, 0, 0.575], 56: [0, 0.64444, 0, 0, 0.575], 57: [0.19444, 0.44444, 0, 0, 0.575], 65: [0, 0.68611, 0, 0, 0.86944], 66: [0, 0.68611, 0.04835, 0, 0.8664], 67: [0, 0.68611, 0.06979, 0, 0.81694], 68: [0, 0.68611, 0.03194, 0, 0.93812], 69: [0, 0.68611, 0.05451, 0, 0.81007], 70: [0, 0.68611, 0.15972, 0, 0.68889], 71: [0, 0.68611, 0, 0, 0.88673], 72: [0, 0.68611, 0.08229, 0, 0.98229], 73: [0, 0.68611, 0.07778, 0, 0.51111], 74: [0, 0.68611, 0.10069, 0, 0.63125], 75: [0, 0.68611, 0.06979, 0, 0.97118], 76: [0, 0.68611, 0, 0, 0.75555], 77: [0, 0.68611, 0.11424, 0, 1.14201], 78: [0, 0.68611, 0.11424, 0, 0.95034], 79: [0, 0.68611, 0.03194, 0, 0.83666], 80: [0, 0.68611, 0.15972, 0, 0.72309], 81: [0.19444, 0.68611, 0, 0, 0.86861], 82: [0, 0.68611, 421e-5, 0, 0.87235], 83: [0, 0.68611, 0.05382, 0, 0.69271], 84: [0, 0.68611, 0.15972, 0, 0.63663], 85: [0, 0.68611, 0.11424, 0, 0.80027], 86: [0, 0.68611, 0.25555, 0, 0.67778], 87: [0, 0.68611, 0.15972, 0, 1.09305], 88: [0, 0.68611, 0.07778, 0, 0.94722], 89: [0, 0.68611, 0.25555, 0, 0.67458], 90: [0, 0.68611, 0.06979, 0, 0.77257], 97: [0, 0.44444, 0, 0, 0.63287], 98: [0, 0.69444, 0, 0, 0.52083], 99: [0, 0.44444, 0, 0, 0.51342], 100: [0, 0.69444, 0, 0, 0.60972], 101: [0, 0.44444, 0, 0, 0.55361], 102: [0.19444, 0.69444, 0.11042, 0, 0.56806], 103: [0.19444, 0.44444, 0.03704, 0, 0.5449], 104: [0, 0.69444, 0, 0, 0.66759], 105: [0, 0.69326, 0, 0, 0.4048], 106: [0.19444, 0.69326, 0.0622, 0, 0.47083], 107: [0, 0.69444, 0.01852, 0, 0.6037], 108: [0, 0.69444, 88e-4, 0, 0.34815], 109: [0, 0.44444, 0, 0, 1.0324], 110: [0, 0.44444, 0, 0, 0.71296], 111: [0, 0.44444, 0, 0, 0.58472], 112: [0.19444, 0.44444, 0, 0, 0.60092], 113: [0.19444, 0.44444, 0.03704, 0, 0.54213], 114: [0, 0.44444, 0.03194, 0, 0.5287], 115: [0, 0.44444, 0, 0, 0.53125], 116: [0, 0.63492, 0, 0, 0.41528], 117: [0, 0.44444, 0, 0, 0.68102], 118: [0, 0.44444, 0.03704, 0, 0.56666], 119: [0, 0.44444, 0.02778, 0, 0.83148], 120: [0, 0.44444, 0, 0, 0.65903], 121: [0.19444, 0.44444, 0.03704, 0, 0.59028], 122: [0, 0.44444, 0.04213, 0, 0.55509], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68611, 0.15972, 0, 0.65694], 916: [0, 0.68611, 0, 0, 0.95833], 920: [0, 0.68611, 0.03194, 0, 0.86722], 923: [0, 0.68611, 0, 0, 0.80555], 926: [0, 0.68611, 0.07458, 0, 0.84125], 928: [0, 0.68611, 0.08229, 0, 0.98229], 931: [0, 0.68611, 0.05451, 0, 0.88507], 933: [0, 0.68611, 0.15972, 0, 0.67083], 934: [0, 0.68611, 0, 0, 0.76666], 936: [0, 0.68611, 0.11653, 0, 0.71402], 937: [0, 0.68611, 0.04835, 0, 0.8789], 945: [0, 0.44444, 0, 0, 0.76064], 946: [0.19444, 0.69444, 0.03403, 0, 0.65972], 947: [0.19444, 0.44444, 0.06389, 0, 0.59003], 948: [0, 0.69444, 0.03819, 0, 0.52222], 949: [0, 0.44444, 0, 0, 0.52882], 950: [0.19444, 0.69444, 0.06215, 0, 0.50833], 951: [0.19444, 0.44444, 0.03704, 0, 0.6], 952: [0, 0.69444, 0.03194, 0, 0.5618], 953: [0, 0.44444, 0, 0, 0.41204], 954: [0, 0.44444, 0, 0, 0.66759], 955: [0, 0.69444, 0, 0, 0.67083], 956: [0.19444, 0.44444, 0, 0, 0.70787], 957: [0, 0.44444, 0.06898, 0, 0.57685], 958: [0.19444, 0.69444, 0.03021, 0, 0.50833], 959: [0, 0.44444, 0, 0, 0.58472], 960: [0, 0.44444, 0.03704, 0, 0.68241], 961: [0.19444, 0.44444, 0, 0, 0.6118], 962: [0.09722, 0.44444, 0.07917, 0, 0.42361], 963: [0, 0.44444, 0.03704, 0, 0.68588], 964: [0, 0.44444, 0.13472, 0, 0.52083], 965: [0, 0.44444, 0.03704, 0, 0.63055], 966: [0.19444, 0.44444, 0, 0, 0.74722], 967: [0.19444, 0.44444, 0, 0, 0.71805], 968: [0.19444, 0.69444, 0.03704, 0, 0.75833], 969: [0, 0.44444, 0.03704, 0, 0.71782], 977: [0, 0.69444, 0, 0, 0.69155], 981: [0.19444, 0.69444, 0, 0, 0.7125], 982: [0, 0.44444, 0.03194, 0, 0.975], 1009: [0.19444, 0.44444, 0, 0, 0.6118], 1013: [0, 0.44444, 0, 0, 0.48333], 57649: [0, 0.44444, 0, 0, 0.39352], 57911: [0.19444, 0.44444, 0, 0, 0.43889] }, "Math-Italic": { 32: [0, 0, 0, 0, 0.25], 48: [0, 0.43056, 0, 0, 0.5], 49: [0, 0.43056, 0, 0, 0.5], 50: [0, 0.43056, 0, 0, 0.5], 51: [0.19444, 0.43056, 0, 0, 0.5], 52: [0.19444, 0.43056, 0, 0, 0.5], 53: [0.19444, 0.43056, 0, 0, 0.5], 54: [0, 0.64444, 0, 0, 0.5], 55: [0.19444, 0.43056, 0, 0, 0.5], 56: [0, 0.64444, 0, 0, 0.5], 57: [0.19444, 0.43056, 0, 0, 0.5], 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: [0, 0.68333, 0.08125, 0.05556, 0.83125], 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: [0, 0.68333, 0.02778, 0.08334, 0.76278], 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: [0, 0.43056, 0, 0.05556, 0.48472], 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 160: [0, 0, 0, 0, 0.25], 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: [0, 0.68333, 0.02778, 0.08334, 0.76278], 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: [0, 0.68333, 0.08125, 0.05556, 0.83125], 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: [0, 0.43056, 0, 0.05556, 0.48472], 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: [0.19444, 0.43056, 0, 0.08334, 0.51702], 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: [0.19444, 0.43056, 0, 0.08334, 0.51702], 1013: [0, 0.43056, 0, 0.05556, 0.4059], 57649: [0, 0.43056, 0, 0.02778, 0.32246], 57911: [0.19444, 0.43056, 0, 0.08334, 0.38403] }, "SansSerif-Bold": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.36667], 34: [0, 0.69444, 0, 0, 0.55834], 35: [0.19444, 0.69444, 0, 0, 0.91667], 36: [0.05556, 0.75, 0, 0, 0.55], 37: [0.05556, 0.75, 0, 0, 1.02912], 38: [0, 0.69444, 0, 0, 0.83056], 39: [0, 0.69444, 0, 0, 0.30556], 40: [0.25, 0.75, 0, 0, 0.42778], 41: [0.25, 0.75, 0, 0, 0.42778], 42: [0, 0.75, 0, 0, 0.55], 43: [0.11667, 0.61667, 0, 0, 0.85556], 44: [0.10556, 0.13056, 0, 0, 0.30556], 45: [0, 0.45833, 0, 0, 0.36667], 46: [0, 0.13056, 0, 0, 0.30556], 47: [0.25, 0.75, 0, 0, 0.55], 48: [0, 0.69444, 0, 0, 0.55], 49: [0, 0.69444, 0, 0, 0.55], 50: [0, 0.69444, 0, 0, 0.55], 51: [0, 0.69444, 0, 0, 0.55], 52: [0, 0.69444, 0, 0, 0.55], 53: [0, 0.69444, 0, 0, 0.55], 54: [0, 0.69444, 0, 0, 0.55], 55: [0, 0.69444, 0, 0, 0.55], 56: [0, 0.69444, 0, 0, 0.55], 57: [0, 0.69444, 0, 0, 0.55], 58: [0, 0.45833, 0, 0, 0.30556], 59: [0.10556, 0.45833, 0, 0, 0.30556], 61: [-0.09375, 0.40625, 0, 0, 0.85556], 63: [0, 0.69444, 0, 0, 0.51945], 64: [0, 0.69444, 0, 0, 0.73334], 65: [0, 0.69444, 0, 0, 0.73334], 66: [0, 0.69444, 0, 0, 0.73334], 67: [0, 0.69444, 0, 0, 0.70278], 68: [0, 0.69444, 0, 0, 0.79445], 69: [0, 0.69444, 0, 0, 0.64167], 70: [0, 0.69444, 0, 0, 0.61111], 71: [0, 0.69444, 0, 0, 0.73334], 72: [0, 0.69444, 0, 0, 0.79445], 73: [0, 0.69444, 0, 0, 0.33056], 74: [0, 0.69444, 0, 0, 0.51945], 75: [0, 0.69444, 0, 0, 0.76389], 76: [0, 0.69444, 0, 0, 0.58056], 77: [0, 0.69444, 0, 0, 0.97778], 78: [0, 0.69444, 0, 0, 0.79445], 79: [0, 0.69444, 0, 0, 0.79445], 80: [0, 0.69444, 0, 0, 0.70278], 81: [0.10556, 0.69444, 0, 0, 0.79445], 82: [0, 0.69444, 0, 0, 0.70278], 83: [0, 0.69444, 0, 0, 0.61111], 84: [0, 0.69444, 0, 0, 0.73334], 85: [0, 0.69444, 0, 0, 0.76389], 86: [0, 0.69444, 0.01528, 0, 0.73334], 87: [0, 0.69444, 0.01528, 0, 1.03889], 88: [0, 0.69444, 0, 0, 0.73334], 89: [0, 0.69444, 0.0275, 0, 0.73334], 90: [0, 0.69444, 0, 0, 0.67223], 91: [0.25, 0.75, 0, 0, 0.34306], 93: [0.25, 0.75, 0, 0, 0.34306], 94: [0, 0.69444, 0, 0, 0.55], 95: [0.35, 0.10833, 0.03056, 0, 0.55], 97: [0, 0.45833, 0, 0, 0.525], 98: [0, 0.69444, 0, 0, 0.56111], 99: [0, 0.45833, 0, 0, 0.48889], 100: [0, 0.69444, 0, 0, 0.56111], 101: [0, 0.45833, 0, 0, 0.51111], 102: [0, 0.69444, 0.07639, 0, 0.33611], 103: [0.19444, 0.45833, 0.01528, 0, 0.55], 104: [0, 0.69444, 0, 0, 0.56111], 105: [0, 0.69444, 0, 0, 0.25556], 106: [0.19444, 0.69444, 0, 0, 0.28611], 107: [0, 0.69444, 0, 0, 0.53056], 108: [0, 0.69444, 0, 0, 0.25556], 109: [0, 0.45833, 0, 0, 0.86667], 110: [0, 0.45833, 0, 0, 0.56111], 111: [0, 0.45833, 0, 0, 0.55], 112: [0.19444, 0.45833, 0, 0, 0.56111], 113: [0.19444, 0.45833, 0, 0, 0.56111], 114: [0, 0.45833, 0.01528, 0, 0.37222], 115: [0, 0.45833, 0, 0, 0.42167], 116: [0, 0.58929, 0, 0, 0.40417], 117: [0, 0.45833, 0, 0, 0.56111], 118: [0, 0.45833, 0.01528, 0, 0.5], 119: [0, 0.45833, 0.01528, 0, 0.74445], 120: [0, 0.45833, 0, 0, 0.5], 121: [0.19444, 0.45833, 0.01528, 0, 0.5], 122: [0, 0.45833, 0, 0, 0.47639], 126: [0.35, 0.34444, 0, 0, 0.55], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.69444, 0, 0, 0.55], 176: [0, 0.69444, 0, 0, 0.73334], 180: [0, 0.69444, 0, 0, 0.55], 184: [0.17014, 0, 0, 0, 0.48889], 305: [0, 0.45833, 0, 0, 0.25556], 567: [0.19444, 0.45833, 0, 0, 0.28611], 710: [0, 0.69444, 0, 0, 0.55], 711: [0, 0.63542, 0, 0, 0.55], 713: [0, 0.63778, 0, 0, 0.55], 728: [0, 0.69444, 0, 0, 0.55], 729: [0, 0.69444, 0, 0, 0.30556], 730: [0, 0.69444, 0, 0, 0.73334], 732: [0, 0.69444, 0, 0, 0.55], 733: [0, 0.69444, 0, 0, 0.55], 915: [0, 0.69444, 0, 0, 0.58056], 916: [0, 0.69444, 0, 0, 0.91667], 920: [0, 0.69444, 0, 0, 0.85556], 923: [0, 0.69444, 0, 0, 0.67223], 926: [0, 0.69444, 0, 0, 0.73334], 928: [0, 0.69444, 0, 0, 0.79445], 931: [0, 0.69444, 0, 0, 0.79445], 933: [0, 0.69444, 0, 0, 0.85556], 934: [0, 0.69444, 0, 0, 0.79445], 936: [0, 0.69444, 0, 0, 0.85556], 937: [0, 0.69444, 0, 0, 0.79445], 8211: [0, 0.45833, 0.03056, 0, 0.55], 8212: [0, 0.45833, 0.03056, 0, 1.10001], 8216: [0, 0.69444, 0, 0, 0.30556], 8217: [0, 0.69444, 0, 0, 0.30556], 8220: [0, 0.69444, 0, 0, 0.55834], 8221: [0, 0.69444, 0, 0, 0.55834] }, "SansSerif-Italic": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0.05733, 0, 0.31945], 34: [0, 0.69444, 316e-5, 0, 0.5], 35: [0.19444, 0.69444, 0.05087, 0, 0.83334], 36: [0.05556, 0.75, 0.11156, 0, 0.5], 37: [0.05556, 0.75, 0.03126, 0, 0.83334], 38: [0, 0.69444, 0.03058, 0, 0.75834], 39: [0, 0.69444, 0.07816, 0, 0.27778], 40: [0.25, 0.75, 0.13164, 0, 0.38889], 41: [0.25, 0.75, 0.02536, 0, 0.38889], 42: [0, 0.75, 0.11775, 0, 0.5], 43: [0.08333, 0.58333, 0.02536, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0.01946, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0.13164, 0, 0.5], 48: [0, 0.65556, 0.11156, 0, 0.5], 49: [0, 0.65556, 0.11156, 0, 0.5], 50: [0, 0.65556, 0.11156, 0, 0.5], 51: [0, 0.65556, 0.11156, 0, 0.5], 52: [0, 0.65556, 0.11156, 0, 0.5], 53: [0, 0.65556, 0.11156, 0, 0.5], 54: [0, 0.65556, 0.11156, 0, 0.5], 55: [0, 0.65556, 0.11156, 0, 0.5], 56: [0, 0.65556, 0.11156, 0, 0.5], 57: [0, 0.65556, 0.11156, 0, 0.5], 58: [0, 0.44444, 0.02502, 0, 0.27778], 59: [0.125, 0.44444, 0.02502, 0, 0.27778], 61: [-0.13, 0.37, 0.05087, 0, 0.77778], 63: [0, 0.69444, 0.11809, 0, 0.47222], 64: [0, 0.69444, 0.07555, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0.08293, 0, 0.66667], 67: [0, 0.69444, 0.11983, 0, 0.63889], 68: [0, 0.69444, 0.07555, 0, 0.72223], 69: [0, 0.69444, 0.11983, 0, 0.59722], 70: [0, 0.69444, 0.13372, 0, 0.56945], 71: [0, 0.69444, 0.11983, 0, 0.66667], 72: [0, 0.69444, 0.08094, 0, 0.70834], 73: [0, 0.69444, 0.13372, 0, 0.27778], 74: [0, 0.69444, 0.08094, 0, 0.47222], 75: [0, 0.69444, 0.11983, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0.08094, 0, 0.875], 78: [0, 0.69444, 0.08094, 0, 0.70834], 79: [0, 0.69444, 0.07555, 0, 0.73611], 80: [0, 0.69444, 0.08293, 0, 0.63889], 81: [0.125, 0.69444, 0.07555, 0, 0.73611], 82: [0, 0.69444, 0.08293, 0, 0.64584], 83: [0, 0.69444, 0.09205, 0, 0.55556], 84: [0, 0.69444, 0.13372, 0, 0.68056], 85: [0, 0.69444, 0.08094, 0, 0.6875], 86: [0, 0.69444, 0.1615, 0, 0.66667], 87: [0, 0.69444, 0.1615, 0, 0.94445], 88: [0, 0.69444, 0.13372, 0, 0.66667], 89: [0, 0.69444, 0.17261, 0, 0.66667], 90: [0, 0.69444, 0.11983, 0, 0.61111], 91: [0.25, 0.75, 0.15942, 0, 0.28889], 93: [0.25, 0.75, 0.08719, 0, 0.28889], 94: [0, 0.69444, 0.0799, 0, 0.5], 95: [0.35, 0.09444, 0.08616, 0, 0.5], 97: [0, 0.44444, 981e-5, 0, 0.48056], 98: [0, 0.69444, 0.03057, 0, 0.51667], 99: [0, 0.44444, 0.08336, 0, 0.44445], 100: [0, 0.69444, 0.09483, 0, 0.51667], 101: [0, 0.44444, 0.06778, 0, 0.44445], 102: [0, 0.69444, 0.21705, 0, 0.30556], 103: [0.19444, 0.44444, 0.10836, 0, 0.5], 104: [0, 0.69444, 0.01778, 0, 0.51667], 105: [0, 0.67937, 0.09718, 0, 0.23889], 106: [0.19444, 0.67937, 0.09162, 0, 0.26667], 107: [0, 0.69444, 0.08336, 0, 0.48889], 108: [0, 0.69444, 0.09483, 0, 0.23889], 109: [0, 0.44444, 0.01778, 0, 0.79445], 110: [0, 0.44444, 0.01778, 0, 0.51667], 111: [0, 0.44444, 0.06613, 0, 0.5], 112: [0.19444, 0.44444, 0.0389, 0, 0.51667], 113: [0.19444, 0.44444, 0.04169, 0, 0.51667], 114: [0, 0.44444, 0.10836, 0, 0.34167], 115: [0, 0.44444, 0.0778, 0, 0.38333], 116: [0, 0.57143, 0.07225, 0, 0.36111], 117: [0, 0.44444, 0.04169, 0, 0.51667], 118: [0, 0.44444, 0.10836, 0, 0.46111], 119: [0, 0.44444, 0.10836, 0, 0.68334], 120: [0, 0.44444, 0.09169, 0, 0.46111], 121: [0.19444, 0.44444, 0.10836, 0, 0.46111], 122: [0, 0.44444, 0.08752, 0, 0.43472], 126: [0.35, 0.32659, 0.08826, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0.06385, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.73752], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0.04169, 0, 0.23889], 567: [0.19444, 0.44444, 0.04169, 0, 0.26667], 710: [0, 0.69444, 0.0799, 0, 0.5], 711: [0, 0.63194, 0.08432, 0, 0.5], 713: [0, 0.60889, 0.08776, 0, 0.5], 714: [0, 0.69444, 0.09205, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0.09483, 0, 0.5], 729: [0, 0.67937, 0.07774, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.73752], 732: [0, 0.67659, 0.08826, 0, 0.5], 733: [0, 0.69444, 0.09205, 0, 0.5], 915: [0, 0.69444, 0.13372, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0.07555, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0.12816, 0, 0.66667], 928: [0, 0.69444, 0.08094, 0, 0.70834], 931: [0, 0.69444, 0.11983, 0, 0.72222], 933: [0, 0.69444, 0.09031, 0, 0.77778], 934: [0, 0.69444, 0.04603, 0, 0.72222], 936: [0, 0.69444, 0.09031, 0, 0.77778], 937: [0, 0.69444, 0.08293, 0, 0.72222], 8211: [0, 0.44444, 0.08616, 0, 0.5], 8212: [0, 0.44444, 0.08616, 0, 1], 8216: [0, 0.69444, 0.07816, 0, 0.27778], 8217: [0, 0.69444, 0.07816, 0, 0.27778], 8220: [0, 0.69444, 0.14205, 0, 0.5], 8221: [0, 0.69444, 316e-5, 0, 0.5] }, "SansSerif-Regular": { 32: [0, 0, 0, 0, 0.25], 33: [0, 0.69444, 0, 0, 0.31945], 34: [0, 0.69444, 0, 0, 0.5], 35: [0.19444, 0.69444, 0, 0, 0.83334], 36: [0.05556, 0.75, 0, 0, 0.5], 37: [0.05556, 0.75, 0, 0, 0.83334], 38: [0, 0.69444, 0, 0, 0.75834], 39: [0, 0.69444, 0, 0, 0.27778], 40: [0.25, 0.75, 0, 0, 0.38889], 41: [0.25, 0.75, 0, 0, 0.38889], 42: [0, 0.75, 0, 0, 0.5], 43: [0.08333, 0.58333, 0, 0, 0.77778], 44: [0.125, 0.08333, 0, 0, 0.27778], 45: [0, 0.44444, 0, 0, 0.33333], 46: [0, 0.08333, 0, 0, 0.27778], 47: [0.25, 0.75, 0, 0, 0.5], 48: [0, 0.65556, 0, 0, 0.5], 49: [0, 0.65556, 0, 0, 0.5], 50: [0, 0.65556, 0, 0, 0.5], 51: [0, 0.65556, 0, 0, 0.5], 52: [0, 0.65556, 0, 0, 0.5], 53: [0, 0.65556, 0, 0, 0.5], 54: [0, 0.65556, 0, 0, 0.5], 55: [0, 0.65556, 0, 0, 0.5], 56: [0, 0.65556, 0, 0, 0.5], 57: [0, 0.65556, 0, 0, 0.5], 58: [0, 0.44444, 0, 0, 0.27778], 59: [0.125, 0.44444, 0, 0, 0.27778], 61: [-0.13, 0.37, 0, 0, 0.77778], 63: [0, 0.69444, 0, 0, 0.47222], 64: [0, 0.69444, 0, 0, 0.66667], 65: [0, 0.69444, 0, 0, 0.66667], 66: [0, 0.69444, 0, 0, 0.66667], 67: [0, 0.69444, 0, 0, 0.63889], 68: [0, 0.69444, 0, 0, 0.72223], 69: [0, 0.69444, 0, 0, 0.59722], 70: [0, 0.69444, 0, 0, 0.56945], 71: [0, 0.69444, 0, 0, 0.66667], 72: [0, 0.69444, 0, 0, 0.70834], 73: [0, 0.69444, 0, 0, 0.27778], 74: [0, 0.69444, 0, 0, 0.47222], 75: [0, 0.69444, 0, 0, 0.69445], 76: [0, 0.69444, 0, 0, 0.54167], 77: [0, 0.69444, 0, 0, 0.875], 78: [0, 0.69444, 0, 0, 0.70834], 79: [0, 0.69444, 0, 0, 0.73611], 80: [0, 0.69444, 0, 0, 0.63889], 81: [0.125, 0.69444, 0, 0, 0.73611], 82: [0, 0.69444, 0, 0, 0.64584], 83: [0, 0.69444, 0, 0, 0.55556], 84: [0, 0.69444, 0, 0, 0.68056], 85: [0, 0.69444, 0, 0, 0.6875], 86: [0, 0.69444, 0.01389, 0, 0.66667], 87: [0, 0.69444, 0.01389, 0, 0.94445], 88: [0, 0.69444, 0, 0, 0.66667], 89: [0, 0.69444, 0.025, 0, 0.66667], 90: [0, 0.69444, 0, 0, 0.61111], 91: [0.25, 0.75, 0, 0, 0.28889], 93: [0.25, 0.75, 0, 0, 0.28889], 94: [0, 0.69444, 0, 0, 0.5], 95: [0.35, 0.09444, 0.02778, 0, 0.5], 97: [0, 0.44444, 0, 0, 0.48056], 98: [0, 0.69444, 0, 0, 0.51667], 99: [0, 0.44444, 0, 0, 0.44445], 100: [0, 0.69444, 0, 0, 0.51667], 101: [0, 0.44444, 0, 0, 0.44445], 102: [0, 0.69444, 0.06944, 0, 0.30556], 103: [0.19444, 0.44444, 0.01389, 0, 0.5], 104: [0, 0.69444, 0, 0, 0.51667], 105: [0, 0.67937, 0, 0, 0.23889], 106: [0.19444, 0.67937, 0, 0, 0.26667], 107: [0, 0.69444, 0, 0, 0.48889], 108: [0, 0.69444, 0, 0, 0.23889], 109: [0, 0.44444, 0, 0, 0.79445], 110: [0, 0.44444, 0, 0, 0.51667], 111: [0, 0.44444, 0, 0, 0.5], 112: [0.19444, 0.44444, 0, 0, 0.51667], 113: [0.19444, 0.44444, 0, 0, 0.51667], 114: [0, 0.44444, 0.01389, 0, 0.34167], 115: [0, 0.44444, 0, 0, 0.38333], 116: [0, 0.57143, 0, 0, 0.36111], 117: [0, 0.44444, 0, 0, 0.51667], 118: [0, 0.44444, 0.01389, 0, 0.46111], 119: [0, 0.44444, 0.01389, 0, 0.68334], 120: [0, 0.44444, 0, 0, 0.46111], 121: [0.19444, 0.44444, 0.01389, 0, 0.46111], 122: [0, 0.44444, 0, 0, 0.43472], 126: [0.35, 0.32659, 0, 0, 0.5], 160: [0, 0, 0, 0, 0.25], 168: [0, 0.67937, 0, 0, 0.5], 176: [0, 0.69444, 0, 0, 0.66667], 184: [0.17014, 0, 0, 0, 0.44445], 305: [0, 0.44444, 0, 0, 0.23889], 567: [0.19444, 0.44444, 0, 0, 0.26667], 710: [0, 0.69444, 0, 0, 0.5], 711: [0, 0.63194, 0, 0, 0.5], 713: [0, 0.60889, 0, 0, 0.5], 714: [0, 0.69444, 0, 0, 0.5], 715: [0, 0.69444, 0, 0, 0.5], 728: [0, 0.69444, 0, 0, 0.5], 729: [0, 0.67937, 0, 0, 0.27778], 730: [0, 0.69444, 0, 0, 0.66667], 732: [0, 0.67659, 0, 0, 0.5], 733: [0, 0.69444, 0, 0, 0.5], 915: [0, 0.69444, 0, 0, 0.54167], 916: [0, 0.69444, 0, 0, 0.83334], 920: [0, 0.69444, 0, 0, 0.77778], 923: [0, 0.69444, 0, 0, 0.61111], 926: [0, 0.69444, 0, 0, 0.66667], 928: [0, 0.69444, 0, 0, 0.70834], 931: [0, 0.69444, 0, 0, 0.72222], 933: [0, 0.69444, 0, 0, 0.77778], 934: [0, 0.69444, 0, 0, 0.72222], 936: [0, 0.69444, 0, 0, 0.77778], 937: [0, 0.69444, 0, 0, 0.72222], 8211: [0, 0.44444, 0.02778, 0, 0.5], 8212: [0, 0.44444, 0.02778, 0, 1], 8216: [0, 0.69444, 0, 0, 0.27778], 8217: [0, 0.69444, 0, 0, 0.27778], 8220: [0, 0.69444, 0, 0, 0.5], 8221: [0, 0.69444, 0, 0, 0.5] }, "Script-Regular": { 32: [0, 0, 0, 0, 0.25], 65: [0, 0.7, 0.22925, 0, 0.80253], 66: [0, 0.7, 0.04087, 0, 0.90757], 67: [0, 0.7, 0.1689, 0, 0.66619], 68: [0, 0.7, 0.09371, 0, 0.77443], 69: [0, 0.7, 0.18583, 0, 0.56162], 70: [0, 0.7, 0.13634, 0, 0.89544], 71: [0, 0.7, 0.17322, 0, 0.60961], 72: [0, 0.7, 0.29694, 0, 0.96919], 73: [0, 0.7, 0.19189, 0, 0.80907], 74: [0.27778, 0.7, 0.19189, 0, 1.05159], 75: [0, 0.7, 0.31259, 0, 0.91364], 76: [0, 0.7, 0.19189, 0, 0.87373], 77: [0, 0.7, 0.15981, 0, 1.08031], 78: [0, 0.7, 0.3525, 0, 0.9015], 79: [0, 0.7, 0.08078, 0, 0.73787], 80: [0, 0.7, 0.08078, 0, 1.01262], 81: [0, 0.7, 0.03305, 0, 0.88282], 82: [0, 0.7, 0.06259, 0, 0.85], 83: [0, 0.7, 0.19189, 0, 0.86767], 84: [0, 0.7, 0.29087, 0, 0.74697], 85: [0, 0.7, 0.25815, 0, 0.79996], 86: [0, 0.7, 0.27523, 0, 0.62204], 87: [0, 0.7, 0.27523, 0, 0.80532], 88: [0, 0.7, 0.26006, 0, 0.94445], 89: [0, 0.7, 0.2939, 0, 0.70961], 90: [0, 0.7, 0.24037, 0, 0.8212], 160: [0, 0, 0, 0, 0.25] }, "Size1-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.35001, 0.85, 0, 0, 0.45834], 41: [0.35001, 0.85, 0, 0, 0.45834], 47: [0.35001, 0.85, 0, 0, 0.57778], 91: [0.35001, 0.85, 0, 0, 0.41667], 92: [0.35001, 0.85, 0, 0, 0.57778], 93: [0.35001, 0.85, 0, 0, 0.41667], 123: [0.35001, 0.85, 0, 0, 0.58334], 125: [0.35001, 0.85, 0, 0, 0.58334], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.72222, 0, 0, 0.55556], 732: [0, 0.72222, 0, 0, 0.55556], 770: [0, 0.72222, 0, 0, 0.55556], 771: [0, 0.72222, 0, 0, 0.55556], 8214: [-99e-5, 0.601, 0, 0, 0.77778], 8593: [1e-5, 0.6, 0, 0, 0.66667], 8595: [1e-5, 0.6, 0, 0, 0.66667], 8657: [1e-5, 0.6, 0, 0, 0.77778], 8659: [1e-5, 0.6, 0, 0, 0.77778], 8719: [0.25001, 0.75, 0, 0, 0.94445], 8720: [0.25001, 0.75, 0, 0, 0.94445], 8721: [0.25001, 0.75, 0, 0, 1.05556], 8730: [0.35001, 0.85, 0, 0, 1], 8739: [-599e-5, 0.606, 0, 0, 0.33333], 8741: [-599e-5, 0.606, 0, 0, 0.55556], 8747: [0.30612, 0.805, 0.19445, 0, 0.47222], 8748: [0.306, 0.805, 0.19445, 0, 0.47222], 8749: [0.306, 0.805, 0.19445, 0, 0.47222], 8750: [0.30612, 0.805, 0.19445, 0, 0.47222], 8896: [0.25001, 0.75, 0, 0, 0.83334], 8897: [0.25001, 0.75, 0, 0, 0.83334], 8898: [0.25001, 0.75, 0, 0, 0.83334], 8899: [0.25001, 0.75, 0, 0, 0.83334], 8968: [0.35001, 0.85, 0, 0, 0.47222], 8969: [0.35001, 0.85, 0, 0, 0.47222], 8970: [0.35001, 0.85, 0, 0, 0.47222], 8971: [0.35001, 0.85, 0, 0, 0.47222], 9168: [-99e-5, 0.601, 0, 0, 0.66667], 10216: [0.35001, 0.85, 0, 0, 0.47222], 10217: [0.35001, 0.85, 0, 0, 0.47222], 10752: [0.25001, 0.75, 0, 0, 1.11111], 10753: [0.25001, 0.75, 0, 0, 1.11111], 10754: [0.25001, 0.75, 0, 0, 1.11111], 10756: [0.25001, 0.75, 0, 0, 0.83334], 10758: [0.25001, 0.75, 0, 0, 0.83334] }, "Size2-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.65002, 1.15, 0, 0, 0.59722], 41: [0.65002, 1.15, 0, 0, 0.59722], 47: [0.65002, 1.15, 0, 0, 0.81111], 91: [0.65002, 1.15, 0, 0, 0.47222], 92: [0.65002, 1.15, 0, 0, 0.81111], 93: [0.65002, 1.15, 0, 0, 0.47222], 123: [0.65002, 1.15, 0, 0, 0.66667], 125: [0.65002, 1.15, 0, 0, 0.66667], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1], 732: [0, 0.75, 0, 0, 1], 770: [0, 0.75, 0, 0, 1], 771: [0, 0.75, 0, 0, 1], 8719: [0.55001, 1.05, 0, 0, 1.27778], 8720: [0.55001, 1.05, 0, 0, 1.27778], 8721: [0.55001, 1.05, 0, 0, 1.44445], 8730: [0.65002, 1.15, 0, 0, 1], 8747: [0.86225, 1.36, 0.44445, 0, 0.55556], 8748: [0.862, 1.36, 0.44445, 0, 0.55556], 8749: [0.862, 1.36, 0.44445, 0, 0.55556], 8750: [0.86225, 1.36, 0.44445, 0, 0.55556], 8896: [0.55001, 1.05, 0, 0, 1.11111], 8897: [0.55001, 1.05, 0, 0, 1.11111], 8898: [0.55001, 1.05, 0, 0, 1.11111], 8899: [0.55001, 1.05, 0, 0, 1.11111], 8968: [0.65002, 1.15, 0, 0, 0.52778], 8969: [0.65002, 1.15, 0, 0, 0.52778], 8970: [0.65002, 1.15, 0, 0, 0.52778], 8971: [0.65002, 1.15, 0, 0, 0.52778], 10216: [0.65002, 1.15, 0, 0, 0.61111], 10217: [0.65002, 1.15, 0, 0, 0.61111], 10752: [0.55001, 1.05, 0, 0, 1.51112], 10753: [0.55001, 1.05, 0, 0, 1.51112], 10754: [0.55001, 1.05, 0, 0, 1.51112], 10756: [0.55001, 1.05, 0, 0, 1.11111], 10758: [0.55001, 1.05, 0, 0, 1.11111] }, "Size3-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [0.95003, 1.45, 0, 0, 0.73611], 41: [0.95003, 1.45, 0, 0, 0.73611], 47: [0.95003, 1.45, 0, 0, 1.04445], 91: [0.95003, 1.45, 0, 0, 0.52778], 92: [0.95003, 1.45, 0, 0, 1.04445], 93: [0.95003, 1.45, 0, 0, 0.52778], 123: [0.95003, 1.45, 0, 0, 0.75], 125: [0.95003, 1.45, 0, 0, 0.75], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.75, 0, 0, 1.44445], 732: [0, 0.75, 0, 0, 1.44445], 770: [0, 0.75, 0, 0, 1.44445], 771: [0, 0.75, 0, 0, 1.44445], 8730: [0.95003, 1.45, 0, 0, 1], 8968: [0.95003, 1.45, 0, 0, 0.58334], 8969: [0.95003, 1.45, 0, 0, 0.58334], 8970: [0.95003, 1.45, 0, 0, 0.58334], 8971: [0.95003, 1.45, 0, 0, 0.58334], 10216: [0.95003, 1.45, 0, 0, 0.75], 10217: [0.95003, 1.45, 0, 0, 0.75] }, "Size4-Regular": { 32: [0, 0, 0, 0, 0.25], 40: [1.25003, 1.75, 0, 0, 0.79167], 41: [1.25003, 1.75, 0, 0, 0.79167], 47: [1.25003, 1.75, 0, 0, 1.27778], 91: [1.25003, 1.75, 0, 0, 0.58334], 92: [1.25003, 1.75, 0, 0, 1.27778], 93: [1.25003, 1.75, 0, 0, 0.58334], 123: [1.25003, 1.75, 0, 0, 0.80556], 125: [1.25003, 1.75, 0, 0, 0.80556], 160: [0, 0, 0, 0, 0.25], 710: [0, 0.825, 0, 0, 1.8889], 732: [0, 0.825, 0, 0, 1.8889], 770: [0, 0.825, 0, 0, 1.8889], 771: [0, 0.825, 0, 0, 1.8889], 8730: [1.25003, 1.75, 0, 0, 1], 8968: [1.25003, 1.75, 0, 0, 0.63889], 8969: [1.25003, 1.75, 0, 0, 0.63889], 8970: [1.25003, 1.75, 0, 0, 0.63889], 8971: [1.25003, 1.75, 0, 0, 0.63889], 9115: [0.64502, 1.155, 0, 0, 0.875], 9116: [1e-5, 0.6, 0, 0, 0.875], 9117: [0.64502, 1.155, 0, 0, 0.875], 9118: [0.64502, 1.155, 0, 0, 0.875], 9119: [1e-5, 0.6, 0, 0, 0.875], 9120: [0.64502, 1.155, 0, 0, 0.875], 9121: [0.64502, 1.155, 0, 0, 0.66667], 9122: [-99e-5, 0.601, 0, 0, 0.66667], 9123: [0.64502, 1.155, 0, 0, 0.66667], 9124: [0.64502, 1.155, 0, 0, 0.66667], 9125: [-99e-5, 0.601, 0, 0, 0.66667], 9126: [0.64502, 1.155, 0, 0, 0.66667], 9127: [1e-5, 0.9, 0, 0, 0.88889], 9128: [0.65002, 1.15, 0, 0, 0.88889], 9129: [0.90001, 0, 0, 0, 0.88889], 9130: [0, 0.3, 0, 0, 0.88889], 9131: [1e-5, 0.9, 0, 0, 0.88889], 9132: [0.65002, 1.15, 0, 0, 0.88889], 9133: [0.90001, 0, 0, 0, 0.88889], 9143: [0.88502, 0.915, 0, 0, 1.05556], 10216: [1.25003, 1.75, 0, 0, 0.80556], 10217: [1.25003, 1.75, 0, 0, 0.80556], 57344: [-499e-5, 0.605, 0, 0, 1.05556], 57345: [-499e-5, 0.605, 0, 0, 1.05556], 57680: [0, 0.12, 0, 0, 0.45], 57681: [0, 0.12, 0, 0, 0.45], 57682: [0, 0.12, 0, 0, 0.45], 57683: [0, 0.12, 0, 0, 0.45] }, "Typewriter-Regular": { 32: [0, 0, 0, 0, 0.525], 33: [0, 0.61111, 0, 0, 0.525], 34: [0, 0.61111, 0, 0, 0.525], 35: [0, 0.61111, 0, 0, 0.525], 36: [0.08333, 0.69444, 0, 0, 0.525], 37: [0.08333, 0.69444, 0, 0, 0.525], 38: [0, 0.61111, 0, 0, 0.525], 39: [0, 0.61111, 0, 0, 0.525], 40: [0.08333, 0.69444, 0, 0, 0.525], 41: [0.08333, 0.69444, 0, 0, 0.525], 42: [0, 0.52083, 0, 0, 0.525], 43: [-0.08056, 0.53055, 0, 0, 0.525], 44: [0.13889, 0.125, 0, 0, 0.525], 45: [-0.08056, 0.53055, 0, 0, 0.525], 46: [0, 0.125, 0, 0, 0.525], 47: [0.08333, 0.69444, 0, 0, 0.525], 48: [0, 0.61111, 0, 0, 0.525], 49: [0, 0.61111, 0, 0, 0.525], 50: [0, 0.61111, 0, 0, 0.525], 51: [0, 0.61111, 0, 0, 0.525], 52: [0, 0.61111, 0, 0, 0.525], 53: [0, 0.61111, 0, 0, 0.525], 54: [0, 0.61111, 0, 0, 0.525], 55: [0, 0.61111, 0, 0, 0.525], 56: [0, 0.61111, 0, 0, 0.525], 57: [0, 0.61111, 0, 0, 0.525], 58: [0, 0.43056, 0, 0, 0.525], 59: [0.13889, 0.43056, 0, 0, 0.525], 60: [-0.05556, 0.55556, 0, 0, 0.525], 61: [-0.19549, 0.41562, 0, 0, 0.525], 62: [-0.05556, 0.55556, 0, 0, 0.525], 63: [0, 0.61111, 0, 0, 0.525], 64: [0, 0.61111, 0, 0, 0.525], 65: [0, 0.61111, 0, 0, 0.525], 66: [0, 0.61111, 0, 0, 0.525], 67: [0, 0.61111, 0, 0, 0.525], 68: [0, 0.61111, 0, 0, 0.525], 69: [0, 0.61111, 0, 0, 0.525], 70: [0, 0.61111, 0, 0, 0.525], 71: [0, 0.61111, 0, 0, 0.525], 72: [0, 0.61111, 0, 0, 0.525], 73: [0, 0.61111, 0, 0, 0.525], 74: [0, 0.61111, 0, 0, 0.525], 75: [0, 0.61111, 0, 0, 0.525], 76: [0, 0.61111, 0, 0, 0.525], 77: [0, 0.61111, 0, 0, 0.525], 78: [0, 0.61111, 0, 0, 0.525], 79: [0, 0.61111, 0, 0, 0.525], 80: [0, 0.61111, 0, 0, 0.525], 81: [0.13889, 0.61111, 0, 0, 0.525], 82: [0, 0.61111, 0, 0, 0.525], 83: [0, 0.61111, 0, 0, 0.525], 84: [0, 0.61111, 0, 0, 0.525], 85: [0, 0.61111, 0, 0, 0.525], 86: [0, 0.61111, 0, 0, 0.525], 87: [0, 0.61111, 0, 0, 0.525], 88: [0, 0.61111, 0, 0, 0.525], 89: [0, 0.61111, 0, 0, 0.525], 90: [0, 0.61111, 0, 0, 0.525], 91: [0.08333, 0.69444, 0, 0, 0.525], 92: [0.08333, 0.69444, 0, 0, 0.525], 93: [0.08333, 0.69444, 0, 0, 0.525], 94: [0, 0.61111, 0, 0, 0.525], 95: [0.09514, 0, 0, 0, 0.525], 96: [0, 0.61111, 0, 0, 0.525], 97: [0, 0.43056, 0, 0, 0.525], 98: [0, 0.61111, 0, 0, 0.525], 99: [0, 0.43056, 0, 0, 0.525], 100: [0, 0.61111, 0, 0, 0.525], 101: [0, 0.43056, 0, 0, 0.525], 102: [0, 0.61111, 0, 0, 0.525], 103: [0.22222, 0.43056, 0, 0, 0.525], 104: [0, 0.61111, 0, 0, 0.525], 105: [0, 0.61111, 0, 0, 0.525], 106: [0.22222, 0.61111, 0, 0, 0.525], 107: [0, 0.61111, 0, 0, 0.525], 108: [0, 0.61111, 0, 0, 0.525], 109: [0, 0.43056, 0, 0, 0.525], 110: [0, 0.43056, 0, 0, 0.525], 111: [0, 0.43056, 0, 0, 0.525], 112: [0.22222, 0.43056, 0, 0, 0.525], 113: [0.22222, 0.43056, 0, 0, 0.525], 114: [0, 0.43056, 0, 0, 0.525], 115: [0, 0.43056, 0, 0, 0.525], 116: [0, 0.55358, 0, 0, 0.525], 117: [0, 0.43056, 0, 0, 0.525], 118: [0, 0.43056, 0, 0, 0.525], 119: [0, 0.43056, 0, 0, 0.525], 120: [0, 0.43056, 0, 0, 0.525], 121: [0.22222, 0.43056, 0, 0, 0.525], 122: [0, 0.43056, 0, 0, 0.525], 123: [0.08333, 0.69444, 0, 0, 0.525], 124: [0.08333, 0.69444, 0, 0, 0.525], 125: [0.08333, 0.69444, 0, 0, 0.525], 126: [0, 0.61111, 0, 0, 0.525], 127: [0, 0.61111, 0, 0, 0.525], 160: [0, 0, 0, 0, 0.525], 176: [0, 0.61111, 0, 0, 0.525], 184: [0.19445, 0, 0, 0, 0.525], 305: [0, 0.43056, 0, 0, 0.525], 567: [0.22222, 0.43056, 0, 0, 0.525], 711: [0, 0.56597, 0, 0, 0.525], 713: [0, 0.56555, 0, 0, 0.525], 714: [0, 0.61111, 0, 0, 0.525], 715: [0, 0.61111, 0, 0, 0.525], 728: [0, 0.61111, 0, 0, 0.525], 730: [0, 0.61111, 0, 0, 0.525], 770: [0, 0.61111, 0, 0, 0.525], 771: [0, 0.61111, 0, 0, 0.525], 776: [0, 0.61111, 0, 0, 0.525], 915: [0, 0.61111, 0, 0, 0.525], 916: [0, 0.61111, 0, 0, 0.525], 920: [0, 0.61111, 0, 0, 0.525], 923: [0, 0.61111, 0, 0, 0.525], 926: [0, 0.61111, 0, 0, 0.525], 928: [0, 0.61111, 0, 0, 0.525], 931: [0, 0.61111, 0, 0, 0.525], 933: [0, 0.61111, 0, 0, 0.525], 934: [0, 0.61111, 0, 0, 0.525], 936: [0, 0.61111, 0, 0, 0.525], 937: [0, 0.61111, 0, 0, 0.525], 8216: [0, 0.61111, 0, 0, 0.525], 8217: [0, 0.61111, 0, 0, 0.525], 8242: [0, 0.61111, 0, 0, 0.525], 9251: [0.11111, 0.21944, 0, 0, 0.525] } }, tr = { slant: [0.25, 0.25, 0.25], space: [0, 0, 0], stretch: [0, 0, 0], shrink: [0, 0, 0], xHeight: [0.431, 0.431, 0.431], quad: [1, 1.171, 1.472], extraSpace: [0, 0, 0], num1: [0.677, 0.732, 0.925], num2: [0.394, 0.384, 0.387], num3: [0.444, 0.471, 0.504], denom1: [0.686, 0.752, 1.025], denom2: [0.345, 0.344, 0.532], sup1: [0.413, 0.503, 0.504], sup2: [0.363, 0.431, 0.404], sup3: [0.289, 0.286, 0.294], sub1: [0.15, 0.143, 0.2], sub2: [0.247, 0.286, 0.4], supDrop: [0.386, 0.353, 0.494], subDrop: [0.05, 0.071, 0.1], delim1: [2.39, 1.7, 1.98], delim2: [1.01, 1.157, 1.42], axisHeight: [0.25, 0.25, 0.25], defaultRuleThickness: [0.04, 0.049, 0.049], bigOpSpacing1: [0.111, 0.111, 0.111], bigOpSpacing2: [0.166, 0.166, 0.166], bigOpSpacing3: [0.2, 0.2, 0.2], bigOpSpacing4: [0.6, 0.611, 0.611], bigOpSpacing5: [0.1, 0.143, 0.143], sqrtRuleThickness: [0.04, 0.04, 0.04], ptPerEm: [10, 10, 10], doubleRuleSep: [0.2, 0.2, 0.2], arrayRuleWidth: [0.04, 0.04, 0.04], fboxsep: [0.3, 0.3, 0.3], fboxrule: [0.04, 0.04, 0.04] }, fi = { \u00C5: "A", \u00D0: "D", \u00DE: "o", \u00E5: "a", \u00F0: "d", \u00FE: "o", \u0410: "A", \u0411: "B", \u0412: "B", \u0413: "F", \u0414: "A", \u0415: "E", \u0416: "K", \u0417: "3", \u0418: "N", \u0419: "N", \u041A: "K", \u041B: "N", \u041C: "M", \u041D: "H", \u041E: "O", \u041F: "N", \u0420: "P", \u0421: "C", \u0422: "T", \u0423: "y", \u0424: "O", \u0425: "X", \u0426: "U", \u0427: "h", \u0428: "W", \u0429: "W", \u042A: "B", \u042B: "X", \u042C: "B", \u042D: "3", \u042E: "X", \u042F: "R", \u0430: "a", \u0431: "b", \u0432: "a", \u0433: "r", \u0434: "y", \u0435: "e", \u0436: "m", \u0437: "e", \u0438: "n", \u0439: "n", \u043A: "n", \u043B: "n", \u043C: "m", \u043D: "n", \u043E: "o", \u043F: "n", \u0440: "p", \u0441: "c", \u0442: "o", \u0443: "y", \u0444: "b", \u0445: "x", \u0446: "n", \u0447: "n", \u0448: "w", \u0449: "w", \u044A: "a", \u044B: "m", \u044C: "a", \u044D: "e", \u044E: "m", \u044F: "r" };
function Mo(r15, e) {
  ct[r15] = e;
}
function fa(r15, e, t) {
  if (!ct[e]) throw new Error("Font metrics not found for font: " + e + ".");
  var n = r15.charCodeAt(0), a = ct[e][n];
  if (!a && r15[0] in fi && (n = fi[r15[0]].charCodeAt(0), a = ct[e][n]), !a && t === "text" && Yi(n) && (a = ct[e][77]), a) return { depth: a[0], height: a[1], italic: a[2], skew: a[3], width: a[4] };
}
var Nr = {};
function So(r15) {
  var e;
  if (r15 >= 5 ? e = 0 : r15 >= 3 ? e = 1 : e = 2, !Nr[e]) {
    var t = Nr[e] = { cssEmPerMu: tr.quad[e] / 18 };
    for (var n in tr) tr.hasOwnProperty(n) && (t[n] = tr[n][e]);
  }
  return Nr[e];
}
var ue = { math: {}, text: {} };
function s(r15, e, t, n, a, i) {
  ue[r15][a] = { font: e, group: t, replace: n }, i && n && (ue[r15][n] = ue[r15][a]);
}
var o = "math", I = "text", d = "main", x = "ams", pe = "accent-token", G = "bin", Re = "close", gn = "inner", H = "mathord", we = "op-token", He = "open", Dn = "punct", b = "rel", _t = "spacing", C = "textord";
s(o, d, b, "\u2261", "\\equiv", true);
s(o, d, b, "\u227A", "\\prec", true);
s(o, d, b, "\u227B", "\\succ", true);
s(o, d, b, "\u223C", "\\sim", true);
s(o, d, b, "\u22A5", "\\perp");
s(o, d, b, "\u2AAF", "\\preceq", true);
s(o, d, b, "\u2AB0", "\\succeq", true);
s(o, d, b, "\u2243", "\\simeq", true);
s(o, d, b, "\u2223", "\\mid", true);
s(o, d, b, "\u226A", "\\ll", true);
s(o, d, b, "\u226B", "\\gg", true);
s(o, d, b, "\u224D", "\\asymp", true);
s(o, d, b, "\u2225", "\\parallel");
s(o, d, b, "\u22C8", "\\bowtie", true);
s(o, d, b, "\u2323", "\\smile", true);
s(o, d, b, "\u2291", "\\sqsubseteq", true);
s(o, d, b, "\u2292", "\\sqsupseteq", true);
s(o, d, b, "\u2250", "\\doteq", true);
s(o, d, b, "\u2322", "\\frown", true);
s(o, d, b, "\u220B", "\\ni", true);
s(o, d, b, "\u221D", "\\propto", true);
s(o, d, b, "\u22A2", "\\vdash", true);
s(o, d, b, "\u22A3", "\\dashv", true);
s(o, d, b, "\u220B", "\\owns");
s(o, d, Dn, ".", "\\ldotp");
s(o, d, Dn, "\u22C5", "\\cdotp");
s(o, d, Dn, "\u22C5", "\xB7");
s(I, d, C, "\u22C5", "\xB7");
s(o, d, C, "#", "\\#");
s(I, d, C, "#", "\\#");
s(o, d, C, "&", "\\&");
s(I, d, C, "&", "\\&");
s(o, d, C, "\u2135", "\\aleph", true);
s(o, d, C, "\u2200", "\\forall", true);
s(o, d, C, "\u210F", "\\hbar", true);
s(o, d, C, "\u2203", "\\exists", true);
s(o, d, C, "\u2207", "\\nabla", true);
s(o, d, C, "\u266D", "\\flat", true);
s(o, d, C, "\u2113", "\\ell", true);
s(o, d, C, "\u266E", "\\natural", true);
s(o, d, C, "\u2663", "\\clubsuit", true);
s(o, d, C, "\u2118", "\\wp", true);
s(o, d, C, "\u266F", "\\sharp", true);
s(o, d, C, "\u2662", "\\diamondsuit", true);
s(o, d, C, "\u211C", "\\Re", true);
s(o, d, C, "\u2661", "\\heartsuit", true);
s(o, d, C, "\u2111", "\\Im", true);
s(o, d, C, "\u2660", "\\spadesuit", true);
s(o, d, C, "\xA7", "\\S", true);
s(I, d, C, "\xA7", "\\S");
s(o, d, C, "\xB6", "\\P", true);
s(I, d, C, "\xB6", "\\P");
s(o, d, C, "\u2020", "\\dag");
s(I, d, C, "\u2020", "\\dag");
s(I, d, C, "\u2020", "\\textdagger");
s(o, d, C, "\u2021", "\\ddag");
s(I, d, C, "\u2021", "\\ddag");
s(I, d, C, "\u2021", "\\textdaggerdbl");
s(o, d, Re, "\u23B1", "\\rmoustache", true);
s(o, d, He, "\u23B0", "\\lmoustache", true);
s(o, d, Re, "\u27EF", "\\rgroup", true);
s(o, d, He, "\u27EE", "\\lgroup", true);
s(o, d, G, "\u2213", "\\mp", true);
s(o, d, G, "\u2296", "\\ominus", true);
s(o, d, G, "\u228E", "\\uplus", true);
s(o, d, G, "\u2293", "\\sqcap", true);
s(o, d, G, "\u2217", "\\ast");
s(o, d, G, "\u2294", "\\sqcup", true);
s(o, d, G, "\u25EF", "\\bigcirc", true);
s(o, d, G, "\u2219", "\\bullet", true);
s(o, d, G, "\u2021", "\\ddagger");
s(o, d, G, "\u2240", "\\wr", true);
s(o, d, G, "\u2A3F", "\\amalg");
s(o, d, G, "&", "\\And");
s(o, d, b, "\u27F5", "\\longleftarrow", true);
s(o, d, b, "\u21D0", "\\Leftarrow", true);
s(o, d, b, "\u27F8", "\\Longleftarrow", true);
s(o, d, b, "\u27F6", "\\longrightarrow", true);
s(o, d, b, "\u21D2", "\\Rightarrow", true);
s(o, d, b, "\u27F9", "\\Longrightarrow", true);
s(o, d, b, "\u2194", "\\leftrightarrow", true);
s(o, d, b, "\u27F7", "\\longleftrightarrow", true);
s(o, d, b, "\u21D4", "\\Leftrightarrow", true);
s(o, d, b, "\u27FA", "\\Longleftrightarrow", true);
s(o, d, b, "\u21A6", "\\mapsto", true);
s(o, d, b, "\u27FC", "\\longmapsto", true);
s(o, d, b, "\u2197", "\\nearrow", true);
s(o, d, b, "\u21A9", "\\hookleftarrow", true);
s(o, d, b, "\u21AA", "\\hookrightarrow", true);
s(o, d, b, "\u2198", "\\searrow", true);
s(o, d, b, "\u21BC", "\\leftharpoonup", true);
s(o, d, b, "\u21C0", "\\rightharpoonup", true);
s(o, d, b, "\u2199", "\\swarrow", true);
s(o, d, b, "\u21BD", "\\leftharpoondown", true);
s(o, d, b, "\u21C1", "\\rightharpoondown", true);
s(o, d, b, "\u2196", "\\nwarrow", true);
s(o, d, b, "\u21CC", "\\rightleftharpoons", true);
s(o, x, b, "\u226E", "\\nless", true);
s(o, x, b, "\uE010", "\\@nleqslant");
s(o, x, b, "\uE011", "\\@nleqq");
s(o, x, b, "\u2A87", "\\lneq", true);
s(o, x, b, "\u2268", "\\lneqq", true);
s(o, x, b, "\uE00C", "\\@lvertneqq");
s(o, x, b, "\u22E6", "\\lnsim", true);
s(o, x, b, "\u2A89", "\\lnapprox", true);
s(o, x, b, "\u2280", "\\nprec", true);
s(o, x, b, "\u22E0", "\\npreceq", true);
s(o, x, b, "\u22E8", "\\precnsim", true);
s(o, x, b, "\u2AB9", "\\precnapprox", true);
s(o, x, b, "\u2241", "\\nsim", true);
s(o, x, b, "\uE006", "\\@nshortmid");
s(o, x, b, "\u2224", "\\nmid", true);
s(o, x, b, "\u22AC", "\\nvdash", true);
s(o, x, b, "\u22AD", "\\nvDash", true);
s(o, x, b, "\u22EA", "\\ntriangleleft");
s(o, x, b, "\u22EC", "\\ntrianglelefteq", true);
s(o, x, b, "\u228A", "\\subsetneq", true);
s(o, x, b, "\uE01A", "\\@varsubsetneq");
s(o, x, b, "\u2ACB", "\\subsetneqq", true);
s(o, x, b, "\uE017", "\\@varsubsetneqq");
s(o, x, b, "\u226F", "\\ngtr", true);
s(o, x, b, "\uE00F", "\\@ngeqslant");
s(o, x, b, "\uE00E", "\\@ngeqq");
s(o, x, b, "\u2A88", "\\gneq", true);
s(o, x, b, "\u2269", "\\gneqq", true);
s(o, x, b, "\uE00D", "\\@gvertneqq");
s(o, x, b, "\u22E7", "\\gnsim", true);
s(o, x, b, "\u2A8A", "\\gnapprox", true);
s(o, x, b, "\u2281", "\\nsucc", true);
s(o, x, b, "\u22E1", "\\nsucceq", true);
s(o, x, b, "\u22E9", "\\succnsim", true);
s(o, x, b, "\u2ABA", "\\succnapprox", true);
s(o, x, b, "\u2246", "\\ncong", true);
s(o, x, b, "\uE007", "\\@nshortparallel");
s(o, x, b, "\u2226", "\\nparallel", true);
s(o, x, b, "\u22AF", "\\nVDash", true);
s(o, x, b, "\u22EB", "\\ntriangleright");
s(o, x, b, "\u22ED", "\\ntrianglerighteq", true);
s(o, x, b, "\uE018", "\\@nsupseteqq");
s(o, x, b, "\u228B", "\\supsetneq", true);
s(o, x, b, "\uE01B", "\\@varsupsetneq");
s(o, x, b, "\u2ACC", "\\supsetneqq", true);
s(o, x, b, "\uE019", "\\@varsupsetneqq");
s(o, x, b, "\u22AE", "\\nVdash", true);
s(o, x, b, "\u2AB5", "\\precneqq", true);
s(o, x, b, "\u2AB6", "\\succneqq", true);
s(o, x, b, "\uE016", "\\@nsubseteqq");
s(o, x, G, "\u22B4", "\\unlhd");
s(o, x, G, "\u22B5", "\\unrhd");
s(o, x, b, "\u219A", "\\nleftarrow", true);
s(o, x, b, "\u219B", "\\nrightarrow", true);
s(o, x, b, "\u21CD", "\\nLeftarrow", true);
s(o, x, b, "\u21CF", "\\nRightarrow", true);
s(o, x, b, "\u21AE", "\\nleftrightarrow", true);
s(o, x, b, "\u21CE", "\\nLeftrightarrow", true);
s(o, x, b, "\u25B3", "\\vartriangle");
s(o, x, C, "\u210F", "\\hslash");
s(o, x, C, "\u25BD", "\\triangledown");
s(o, x, C, "\u25CA", "\\lozenge");
s(o, x, C, "\u24C8", "\\circledS");
s(o, x, C, "\xAE", "\\circledR");
s(I, x, C, "\xAE", "\\circledR");
s(o, x, C, "\u2221", "\\measuredangle", true);
s(o, x, C, "\u2204", "\\nexists");
s(o, x, C, "\u2127", "\\mho");
s(o, x, C, "\u2132", "\\Finv", true);
s(o, x, C, "\u2141", "\\Game", true);
s(o, x, C, "\u2035", "\\backprime");
s(o, x, C, "\u25B2", "\\blacktriangle");
s(o, x, C, "\u25BC", "\\blacktriangledown");
s(o, x, C, "\u25A0", "\\blacksquare");
s(o, x, C, "\u29EB", "\\blacklozenge");
s(o, x, C, "\u2605", "\\bigstar");
s(o, x, C, "\u2222", "\\sphericalangle", true);
s(o, x, C, "\u2201", "\\complement", true);
s(o, x, C, "\xF0", "\\eth", true);
s(I, d, C, "\xF0", "\xF0");
s(o, x, C, "\u2571", "\\diagup");
s(o, x, C, "\u2572", "\\diagdown");
s(o, x, C, "\u25A1", "\\square");
s(o, x, C, "\u25A1", "\\Box");
s(o, x, C, "\u25CA", "\\Diamond");
s(o, x, C, "\xA5", "\\yen", true);
s(I, x, C, "\xA5", "\\yen", true);
s(o, x, C, "\u2713", "\\checkmark", true);
s(I, x, C, "\u2713", "\\checkmark");
s(o, x, C, "\u2136", "\\beth", true);
s(o, x, C, "\u2138", "\\daleth", true);
s(o, x, C, "\u2137", "\\gimel", true);
s(o, x, C, "\u03DD", "\\digamma", true);
s(o, x, C, "\u03F0", "\\varkappa");
s(o, x, He, "\u250C", "\\@ulcorner", true);
s(o, x, Re, "\u2510", "\\@urcorner", true);
s(o, x, He, "\u2514", "\\@llcorner", true);
s(o, x, Re, "\u2518", "\\@lrcorner", true);
s(o, x, b, "\u2266", "\\leqq", true);
s(o, x, b, "\u2A7D", "\\leqslant", true);
s(o, x, b, "\u2A95", "\\eqslantless", true);
s(o, x, b, "\u2272", "\\lesssim", true);
s(o, x, b, "\u2A85", "\\lessapprox", true);
s(o, x, b, "\u224A", "\\approxeq", true);
s(o, x, G, "\u22D6", "\\lessdot");
s(o, x, b, "\u22D8", "\\lll", true);
s(o, x, b, "\u2276", "\\lessgtr", true);
s(o, x, b, "\u22DA", "\\lesseqgtr", true);
s(o, x, b, "\u2A8B", "\\lesseqqgtr", true);
s(o, x, b, "\u2251", "\\doteqdot");
s(o, x, b, "\u2253", "\\risingdotseq", true);
s(o, x, b, "\u2252", "\\fallingdotseq", true);
s(o, x, b, "\u223D", "\\backsim", true);
s(o, x, b, "\u22CD", "\\backsimeq", true);
s(o, x, b, "\u2AC5", "\\subseteqq", true);
s(o, x, b, "\u22D0", "\\Subset", true);
s(o, x, b, "\u228F", "\\sqsubset", true);
s(o, x, b, "\u227C", "\\preccurlyeq", true);
s(o, x, b, "\u22DE", "\\curlyeqprec", true);
s(o, x, b, "\u227E", "\\precsim", true);
s(o, x, b, "\u2AB7", "\\precapprox", true);
s(o, x, b, "\u22B2", "\\vartriangleleft");
s(o, x, b, "\u22B4", "\\trianglelefteq");
s(o, x, b, "\u22A8", "\\vDash", true);
s(o, x, b, "\u22AA", "\\Vvdash", true);
s(o, x, b, "\u2323", "\\smallsmile");
s(o, x, b, "\u2322", "\\smallfrown");
s(o, x, b, "\u224F", "\\bumpeq", true);
s(o, x, b, "\u224E", "\\Bumpeq", true);
s(o, x, b, "\u2267", "\\geqq", true);
s(o, x, b, "\u2A7E", "\\geqslant", true);
s(o, x, b, "\u2A96", "\\eqslantgtr", true);
s(o, x, b, "\u2273", "\\gtrsim", true);
s(o, x, b, "\u2A86", "\\gtrapprox", true);
s(o, x, G, "\u22D7", "\\gtrdot");
s(o, x, b, "\u22D9", "\\ggg", true);
s(o, x, b, "\u2277", "\\gtrless", true);
s(o, x, b, "\u22DB", "\\gtreqless", true);
s(o, x, b, "\u2A8C", "\\gtreqqless", true);
s(o, x, b, "\u2256", "\\eqcirc", true);
s(o, x, b, "\u2257", "\\circeq", true);
s(o, x, b, "\u225C", "\\triangleq", true);
s(o, x, b, "\u223C", "\\thicksim");
s(o, x, b, "\u2248", "\\thickapprox");
s(o, x, b, "\u2AC6", "\\supseteqq", true);
s(o, x, b, "\u22D1", "\\Supset", true);
s(o, x, b, "\u2290", "\\sqsupset", true);
s(o, x, b, "\u227D", "\\succcurlyeq", true);
s(o, x, b, "\u22DF", "\\curlyeqsucc", true);
s(o, x, b, "\u227F", "\\succsim", true);
s(o, x, b, "\u2AB8", "\\succapprox", true);
s(o, x, b, "\u22B3", "\\vartriangleright");
s(o, x, b, "\u22B5", "\\trianglerighteq");
s(o, x, b, "\u22A9", "\\Vdash", true);
s(o, x, b, "\u2223", "\\shortmid");
s(o, x, b, "\u2225", "\\shortparallel");
s(o, x, b, "\u226C", "\\between", true);
s(o, x, b, "\u22D4", "\\pitchfork", true);
s(o, x, b, "\u221D", "\\varpropto");
s(o, x, b, "\u25C0", "\\blacktriangleleft");
s(o, x, b, "\u2234", "\\therefore", true);
s(o, x, b, "\u220D", "\\backepsilon");
s(o, x, b, "\u25B6", "\\blacktriangleright");
s(o, x, b, "\u2235", "\\because", true);
s(o, x, b, "\u22D8", "\\llless");
s(o, x, b, "\u22D9", "\\gggtr");
s(o, x, G, "\u22B2", "\\lhd");
s(o, x, G, "\u22B3", "\\rhd");
s(o, x, b, "\u2242", "\\eqsim", true);
s(o, d, b, "\u22C8", "\\Join");
s(o, x, b, "\u2251", "\\Doteq", true);
s(o, x, G, "\u2214", "\\dotplus", true);
s(o, x, G, "\u2216", "\\smallsetminus");
s(o, x, G, "\u22D2", "\\Cap", true);
s(o, x, G, "\u22D3", "\\Cup", true);
s(o, x, G, "\u2A5E", "\\doublebarwedge", true);
s(o, x, G, "\u229F", "\\boxminus", true);
s(o, x, G, "\u229E", "\\boxplus", true);
s(o, x, G, "\u22C7", "\\divideontimes", true);
s(o, x, G, "\u22C9", "\\ltimes", true);
s(o, x, G, "\u22CA", "\\rtimes", true);
s(o, x, G, "\u22CB", "\\leftthreetimes", true);
s(o, x, G, "\u22CC", "\\rightthreetimes", true);
s(o, x, G, "\u22CF", "\\curlywedge", true);
s(o, x, G, "\u22CE", "\\curlyvee", true);
s(o, x, G, "\u229D", "\\circleddash", true);
s(o, x, G, "\u229B", "\\circledast", true);
s(o, x, G, "\u22C5", "\\centerdot");
s(o, x, G, "\u22BA", "\\intercal", true);
s(o, x, G, "\u22D2", "\\doublecap");
s(o, x, G, "\u22D3", "\\doublecup");
s(o, x, G, "\u22A0", "\\boxtimes", true);
s(o, x, b, "\u21E2", "\\dashrightarrow", true);
s(o, x, b, "\u21E0", "\\dashleftarrow", true);
s(o, x, b, "\u21C7", "\\leftleftarrows", true);
s(o, x, b, "\u21C6", "\\leftrightarrows", true);
s(o, x, b, "\u21DA", "\\Lleftarrow", true);
s(o, x, b, "\u219E", "\\twoheadleftarrow", true);
s(o, x, b, "\u21A2", "\\leftarrowtail", true);
s(o, x, b, "\u21AB", "\\looparrowleft", true);
s(o, x, b, "\u21CB", "\\leftrightharpoons", true);
s(o, x, b, "\u21B6", "\\curvearrowleft", true);
s(o, x, b, "\u21BA", "\\circlearrowleft", true);
s(o, x, b, "\u21B0", "\\Lsh", true);
s(o, x, b, "\u21C8", "\\upuparrows", true);
s(o, x, b, "\u21BF", "\\upharpoonleft", true);
s(o, x, b, "\u21C3", "\\downharpoonleft", true);
s(o, d, b, "\u22B6", "\\origof", true);
s(o, d, b, "\u22B7", "\\imageof", true);
s(o, x, b, "\u22B8", "\\multimap", true);
s(o, x, b, "\u21AD", "\\leftrightsquigarrow", true);
s(o, x, b, "\u21C9", "\\rightrightarrows", true);
s(o, x, b, "\u21C4", "\\rightleftarrows", true);
s(o, x, b, "\u21A0", "\\twoheadrightarrow", true);
s(o, x, b, "\u21A3", "\\rightarrowtail", true);
s(o, x, b, "\u21AC", "\\looparrowright", true);
s(o, x, b, "\u21B7", "\\curvearrowright", true);
s(o, x, b, "\u21BB", "\\circlearrowright", true);
s(o, x, b, "\u21B1", "\\Rsh", true);
s(o, x, b, "\u21CA", "\\downdownarrows", true);
s(o, x, b, "\u21BE", "\\upharpoonright", true);
s(o, x, b, "\u21C2", "\\downharpoonright", true);
s(o, x, b, "\u21DD", "\\rightsquigarrow", true);
s(o, x, b, "\u21DD", "\\leadsto");
s(o, x, b, "\u21DB", "\\Rrightarrow", true);
s(o, x, b, "\u21BE", "\\restriction");
s(o, d, C, "\u2018", "`");
s(o, d, C, "$", "\\$");
s(I, d, C, "$", "\\$");
s(I, d, C, "$", "\\textdollar");
s(o, d, C, "%", "\\%");
s(I, d, C, "%", "\\%");
s(o, d, C, "_", "\\_");
s(I, d, C, "_", "\\_");
s(I, d, C, "_", "\\textunderscore");
s(o, d, C, "\u2220", "\\angle", true);
s(o, d, C, "\u221E", "\\infty", true);
s(o, d, C, "\u2032", "\\prime");
s(o, d, C, "\u25B3", "\\triangle");
s(o, d, C, "\u0393", "\\Gamma", true);
s(o, d, C, "\u0394", "\\Delta", true);
s(o, d, C, "\u0398", "\\Theta", true);
s(o, d, C, "\u039B", "\\Lambda", true);
s(o, d, C, "\u039E", "\\Xi", true);
s(o, d, C, "\u03A0", "\\Pi", true);
s(o, d, C, "\u03A3", "\\Sigma", true);
s(o, d, C, "\u03A5", "\\Upsilon", true);
s(o, d, C, "\u03A6", "\\Phi", true);
s(o, d, C, "\u03A8", "\\Psi", true);
s(o, d, C, "\u03A9", "\\Omega", true);
s(o, d, C, "A", "\u0391");
s(o, d, C, "B", "\u0392");
s(o, d, C, "E", "\u0395");
s(o, d, C, "Z", "\u0396");
s(o, d, C, "H", "\u0397");
s(o, d, C, "I", "\u0399");
s(o, d, C, "K", "\u039A");
s(o, d, C, "M", "\u039C");
s(o, d, C, "N", "\u039D");
s(o, d, C, "O", "\u039F");
s(o, d, C, "P", "\u03A1");
s(o, d, C, "T", "\u03A4");
s(o, d, C, "X", "\u03A7");
s(o, d, C, "\xAC", "\\neg", true);
s(o, d, C, "\xAC", "\\lnot");
s(o, d, C, "\u22A4", "\\top");
s(o, d, C, "\u22A5", "\\bot");
s(o, d, C, "\u2205", "\\emptyset");
s(o, x, C, "\u2205", "\\varnothing");
s(o, d, H, "\u03B1", "\\alpha", true);
s(o, d, H, "\u03B2", "\\beta", true);
s(o, d, H, "\u03B3", "\\gamma", true);
s(o, d, H, "\u03B4", "\\delta", true);
s(o, d, H, "\u03F5", "\\epsilon", true);
s(o, d, H, "\u03B6", "\\zeta", true);
s(o, d, H, "\u03B7", "\\eta", true);
s(o, d, H, "\u03B8", "\\theta", true);
s(o, d, H, "\u03B9", "\\iota", true);
s(o, d, H, "\u03BA", "\\kappa", true);
s(o, d, H, "\u03BB", "\\lambda", true);
s(o, d, H, "\u03BC", "\\mu", true);
s(o, d, H, "\u03BD", "\\nu", true);
s(o, d, H, "\u03BE", "\\xi", true);
s(o, d, H, "\u03BF", "\\omicron", true);
s(o, d, H, "\u03C0", "\\pi", true);
s(o, d, H, "\u03C1", "\\rho", true);
s(o, d, H, "\u03C3", "\\sigma", true);
s(o, d, H, "\u03C4", "\\tau", true);
s(o, d, H, "\u03C5", "\\upsilon", true);
s(o, d, H, "\u03D5", "\\phi", true);
s(o, d, H, "\u03C7", "\\chi", true);
s(o, d, H, "\u03C8", "\\psi", true);
s(o, d, H, "\u03C9", "\\omega", true);
s(o, d, H, "\u03B5", "\\varepsilon", true);
s(o, d, H, "\u03D1", "\\vartheta", true);
s(o, d, H, "\u03D6", "\\varpi", true);
s(o, d, H, "\u03F1", "\\varrho", true);
s(o, d, H, "\u03C2", "\\varsigma", true);
s(o, d, H, "\u03C6", "\\varphi", true);
s(o, d, G, "\u2217", "*", true);
s(o, d, G, "+", "+");
s(o, d, G, "\u2212", "-", true);
s(o, d, G, "\u22C5", "\\cdot", true);
s(o, d, G, "\u2218", "\\circ", true);
s(o, d, G, "\xF7", "\\div", true);
s(o, d, G, "\xB1", "\\pm", true);
s(o, d, G, "\xD7", "\\times", true);
s(o, d, G, "\u2229", "\\cap", true);
s(o, d, G, "\u222A", "\\cup", true);
s(o, d, G, "\u2216", "\\setminus", true);
s(o, d, G, "\u2227", "\\land");
s(o, d, G, "\u2228", "\\lor");
s(o, d, G, "\u2227", "\\wedge", true);
s(o, d, G, "\u2228", "\\vee", true);
s(o, d, C, "\u221A", "\\surd");
s(o, d, He, "\u27E8", "\\langle", true);
s(o, d, He, "\u2223", "\\lvert");
s(o, d, He, "\u2225", "\\lVert");
s(o, d, Re, "?", "?");
s(o, d, Re, "!", "!");
s(o, d, Re, "\u27E9", "\\rangle", true);
s(o, d, Re, "\u2223", "\\rvert");
s(o, d, Re, "\u2225", "\\rVert");
s(o, d, b, "=", "=");
s(o, d, b, ":", ":");
s(o, d, b, "\u2248", "\\approx", true);
s(o, d, b, "\u2245", "\\cong", true);
s(o, d, b, "\u2265", "\\ge");
s(o, d, b, "\u2265", "\\geq", true);
s(o, d, b, "\u2190", "\\gets");
s(o, d, b, ">", "\\gt", true);
s(o, d, b, "\u2208", "\\in", true);
s(o, d, b, "\uE020", "\\@not");
s(o, d, b, "\u2282", "\\subset", true);
s(o, d, b, "\u2283", "\\supset", true);
s(o, d, b, "\u2286", "\\subseteq", true);
s(o, d, b, "\u2287", "\\supseteq", true);
s(o, x, b, "\u2288", "\\nsubseteq", true);
s(o, x, b, "\u2289", "\\nsupseteq", true);
s(o, d, b, "\u22A8", "\\models");
s(o, d, b, "\u2190", "\\leftarrow", true);
s(o, d, b, "\u2264", "\\le");
s(o, d, b, "\u2264", "\\leq", true);
s(o, d, b, "<", "\\lt", true);
s(o, d, b, "\u2192", "\\rightarrow", true);
s(o, d, b, "\u2192", "\\to");
s(o, x, b, "\u2271", "\\ngeq", true);
s(o, x, b, "\u2270", "\\nleq", true);
s(o, d, _t, "\xA0", "\\ ");
s(o, d, _t, "\xA0", "\\space");
s(o, d, _t, "\xA0", "\\nobreakspace");
s(I, d, _t, "\xA0", "\\ ");
s(I, d, _t, "\xA0", " ");
s(I, d, _t, "\xA0", "\\space");
s(I, d, _t, "\xA0", "\\nobreakspace");
s(o, d, _t, "", "\\nobreak");
s(o, d, _t, "", "\\allowbreak");
s(o, d, Dn, ",", ",");
s(o, d, Dn, ";", ";");
s(o, x, G, "\u22BC", "\\barwedge", true);
s(o, x, G, "\u22BB", "\\veebar", true);
s(o, d, G, "\u2299", "\\odot", true);
s(o, d, G, "\u2295", "\\oplus", true);
s(o, d, G, "\u2297", "\\otimes", true);
s(o, d, C, "\u2202", "\\partial", true);
s(o, d, G, "\u2298", "\\oslash", true);
s(o, x, G, "\u229A", "\\circledcirc", true);
s(o, x, G, "\u22A1", "\\boxdot", true);
s(o, d, G, "\u25B3", "\\bigtriangleup");
s(o, d, G, "\u25BD", "\\bigtriangledown");
s(o, d, G, "\u2020", "\\dagger");
s(o, d, G, "\u22C4", "\\diamond");
s(o, d, G, "\u22C6", "\\star");
s(o, d, G, "\u25C3", "\\triangleleft");
s(o, d, G, "\u25B9", "\\triangleright");
s(o, d, He, "{", "\\{");
s(I, d, C, "{", "\\{");
s(I, d, C, "{", "\\textbraceleft");
s(o, d, Re, "}", "\\}");
s(I, d, C, "}", "\\}");
s(I, d, C, "}", "\\textbraceright");
s(o, d, He, "{", "\\lbrace");
s(o, d, Re, "}", "\\rbrace");
s(o, d, He, "[", "\\lbrack", true);
s(I, d, C, "[", "\\lbrack", true);
s(o, d, Re, "]", "\\rbrack", true);
s(I, d, C, "]", "\\rbrack", true);
s(o, d, He, "(", "\\lparen", true);
s(o, d, Re, ")", "\\rparen", true);
s(I, d, C, "<", "\\textless", true);
s(I, d, C, ">", "\\textgreater", true);
s(o, d, He, "\u230A", "\\lfloor", true);
s(o, d, Re, "\u230B", "\\rfloor", true);
s(o, d, He, "\u2308", "\\lceil", true);
s(o, d, Re, "\u2309", "\\rceil", true);
s(o, d, C, "\\", "\\backslash");
s(o, d, C, "\u2223", "|");
s(o, d, C, "\u2223", "\\vert");
s(I, d, C, "|", "\\textbar", true);
s(o, d, C, "\u2225", "\\|");
s(o, d, C, "\u2225", "\\Vert");
s(I, d, C, "\u2225", "\\textbardbl");
s(I, d, C, "~", "\\textasciitilde");
s(I, d, C, "\\", "\\textbackslash");
s(I, d, C, "^", "\\textasciicircum");
s(o, d, b, "\u2191", "\\uparrow", true);
s(o, d, b, "\u21D1", "\\Uparrow", true);
s(o, d, b, "\u2193", "\\downarrow", true);
s(o, d, b, "\u21D3", "\\Downarrow", true);
s(o, d, b, "\u2195", "\\updownarrow", true);
s(o, d, b, "\u21D5", "\\Updownarrow", true);
s(o, d, we, "\u2210", "\\coprod");
s(o, d, we, "\u22C1", "\\bigvee");
s(o, d, we, "\u22C0", "\\bigwedge");
s(o, d, we, "\u2A04", "\\biguplus");
s(o, d, we, "\u22C2", "\\bigcap");
s(o, d, we, "\u22C3", "\\bigcup");
s(o, d, we, "\u222B", "\\int");
s(o, d, we, "\u222B", "\\intop");
s(o, d, we, "\u222C", "\\iint");
s(o, d, we, "\u222D", "\\iiint");
s(o, d, we, "\u220F", "\\prod");
s(o, d, we, "\u2211", "\\sum");
s(o, d, we, "\u2A02", "\\bigotimes");
s(o, d, we, "\u2A01", "\\bigoplus");
s(o, d, we, "\u2A00", "\\bigodot");
s(o, d, we, "\u222E", "\\oint");
s(o, d, we, "\u222F", "\\oiint");
s(o, d, we, "\u2230", "\\oiiint");
s(o, d, we, "\u2A06", "\\bigsqcup");
s(o, d, we, "\u222B", "\\smallint");
s(I, d, gn, "\u2026", "\\textellipsis");
s(o, d, gn, "\u2026", "\\mathellipsis");
s(I, d, gn, "\u2026", "\\ldots", true);
s(o, d, gn, "\u2026", "\\ldots", true);
s(o, d, gn, "\u22EF", "\\@cdots", true);
s(o, d, gn, "\u22F1", "\\ddots", true);
s(o, d, C, "\u22EE", "\\varvdots");
s(I, d, C, "\u22EE", "\\varvdots");
s(o, d, pe, "\u02CA", "\\acute");
s(o, d, pe, "\u02CB", "\\grave");
s(o, d, pe, "\xA8", "\\ddot");
s(o, d, pe, "~", "\\tilde");
s(o, d, pe, "\u02C9", "\\bar");
s(o, d, pe, "\u02D8", "\\breve");
s(o, d, pe, "\u02C7", "\\check");
s(o, d, pe, "^", "\\hat");
s(o, d, pe, "\u20D7", "\\vec");
s(o, d, pe, "\u02D9", "\\dot");
s(o, d, pe, "\u02DA", "\\mathring");
s(o, d, H, "\uE131", "\\@imath");
s(o, d, H, "\uE237", "\\@jmath");
s(o, d, C, "\u0131", "\u0131");
s(o, d, C, "\u0237", "\u0237");
s(I, d, C, "\u0131", "\\i", true);
s(I, d, C, "\u0237", "\\j", true);
s(I, d, C, "\xDF", "\\ss", true);
s(I, d, C, "\xE6", "\\ae", true);
s(I, d, C, "\u0153", "\\oe", true);
s(I, d, C, "\xF8", "\\o", true);
s(I, d, C, "\xC6", "\\AE", true);
s(I, d, C, "\u0152", "\\OE", true);
s(I, d, C, "\xD8", "\\O", true);
s(I, d, pe, "\u02CA", "\\'");
s(I, d, pe, "\u02CB", "\\`");
s(I, d, pe, "\u02C6", "\\^");
s(I, d, pe, "\u02DC", "\\~");
s(I, d, pe, "\u02C9", "\\=");
s(I, d, pe, "\u02D8", "\\u");
s(I, d, pe, "\u02D9", "\\.");
s(I, d, pe, "\xB8", "\\c");
s(I, d, pe, "\u02DA", "\\r");
s(I, d, pe, "\u02C7", "\\v");
s(I, d, pe, "\xA8", '\\"');
s(I, d, pe, "\u02DD", "\\H");
s(I, d, pe, "\u25EF", "\\textcircled");
var ts = { "--": true, "---": true, "``": true, "''": true };
s(I, d, C, "\u2013", "--", true);
s(I, d, C, "\u2013", "\\textendash");
s(I, d, C, "\u2014", "---", true);
s(I, d, C, "\u2014", "\\textemdash");
s(I, d, C, "\u2018", "`", true);
s(I, d, C, "\u2018", "\\textquoteleft");
s(I, d, C, "\u2019", "'", true);
s(I, d, C, "\u2019", "\\textquoteright");
s(I, d, C, "\u201C", "``", true);
s(I, d, C, "\u201C", "\\textquotedblleft");
s(I, d, C, "\u201D", "''", true);
s(I, d, C, "\u201D", "\\textquotedblright");
s(o, d, C, "\xB0", "\\degree", true);
s(I, d, C, "\xB0", "\\degree");
s(I, d, C, "\xB0", "\\textdegree", true);
s(o, d, C, "\xA3", "\\pounds");
s(o, d, C, "\xA3", "\\mathsterling", true);
s(I, d, C, "\xA3", "\\pounds");
s(I, d, C, "\xA3", "\\textsterling", true);
s(o, x, C, "\u2720", "\\maltese");
s(I, x, C, "\u2720", "\\maltese");
var vi = '0123456789/@."';
for (nr = 0; nr < vi.length; nr++) Dr = vi.charAt(nr), s(o, d, C, Dr, Dr);
var Dr, nr, xi = '0123456789!@*()-=+";:?/.,';
for (rr = 0; rr < xi.length; rr++) Rr = xi.charAt(rr), s(I, d, C, Rr, Rr);
var Rr, rr, hr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
for (ar = 0; ar < hr.length; ar++) Mn = hr.charAt(ar), s(o, d, H, Mn, Mn), s(I, d, C, Mn, Mn);
var Mn, ar;
s(o, x, C, "C", "\u2102");
s(I, x, C, "C", "\u2102");
s(o, x, C, "H", "\u210D");
s(I, x, C, "H", "\u210D");
s(o, x, C, "N", "\u2115");
s(I, x, C, "N", "\u2115");
s(o, x, C, "P", "\u2119");
s(I, x, C, "P", "\u2119");
s(o, x, C, "Q", "\u211A");
s(I, x, C, "Q", "\u211A");
s(o, x, C, "R", "\u211D");
s(I, x, C, "R", "\u211D");
s(o, x, C, "Z", "\u2124");
s(I, x, C, "Z", "\u2124");
s(o, d, H, "h", "\u210E");
s(I, d, H, "h", "\u210E");
var V;
for (Ie = 0; Ie < hr.length; Ie++) ge = hr.charAt(Ie), V = String.fromCharCode(55349, 56320 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56372 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56424 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56580 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56684 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56736 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56788 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56840 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56944 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), Ie < 26 && (V = String.fromCharCode(55349, 56632 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V), V = String.fromCharCode(55349, 56476 + Ie), s(o, d, H, ge, V), s(I, d, C, ge, V));
var ge, Ie;
V = "\u{1D55C}";
s(o, d, H, "k", V);
s(I, d, C, "k", V);
for (zt = 0; zt < 10; zt++) ft = zt.toString(), V = String.fromCharCode(55349, 57294 + zt), s(o, d, H, ft, V), s(I, d, C, ft, V), V = String.fromCharCode(55349, 57314 + zt), s(o, d, H, ft, V), s(I, d, C, ft, V), V = String.fromCharCode(55349, 57324 + zt), s(o, d, H, ft, V), s(I, d, C, ft, V), V = String.fromCharCode(55349, 57334 + zt), s(o, d, H, ft, V), s(I, d, C, ft, V);
var ft, zt, Xr = "\xD0\xDE\xFE";
for (ir = 0; ir < Xr.length; ir++) Sn = Xr.charAt(ir), s(o, d, H, Sn, Sn), s(I, d, C, Sn, Sn);
var Sn, ir, Zr = { mathClass: "mathbf", textClass: "textbf", font: "Main-Bold" }, bi = { mathClass: "mathnormal", textClass: "textit", font: "Math-Italic" }, _i = { mathClass: "boldsymbol", textClass: "boldsymbol", font: "Main-BoldItalic" }, ko = { mathClass: "mathscr", textClass: "textscr", font: "Script-Regular" }, Kt = { mathClass: "", textClass: "", font: "" }, yi = { mathClass: "mathfrak", textClass: "textfrak", font: "Fraktur-Regular" }, Ci = { mathClass: "mathbb", textClass: "textbb", font: "AMS-Regular" }, wi = { mathClass: "mathboldfrak", textClass: "textboldfrak", font: "Fraktur-Regular" }, Jr = { mathClass: "mathsf", textClass: "textsf", font: "SansSerif-Regular" }, ea = { mathClass: "mathboldsf", textClass: "textboldsf", font: "SansSerif-Bold" }, Mi = { mathClass: "mathitsf", textClass: "textitsf", font: "SansSerif-Italic" }, ta = { mathClass: "mathtt", textClass: "texttt", font: "Typewriter-Regular" }, Si = [Zr, Zr, bi, bi, _i, _i, ko, Kt, Kt, Kt, yi, yi, Ci, Ci, wi, wi, Jr, Jr, ea, ea, Mi, Mi, Kt, Kt, ta, ta], Oo = [Zr, Kt, Jr, ea, ta], Po = (r15) => {
  var e = r15.charCodeAt(0), t = r15.charCodeAt(1), n = (e - 55296) * 1024 + (t - 56320) + 65536;
  if (119808 <= n && n < 120484) {
    var a = Math.floor((n - 119808) / 26);
    return Si[a];
  } else if (120782 <= n && n <= 120831) {
    var i = Math.floor((n - 120782) / 10);
    return Oo[i];
  } else {
    if (n === 120485 || n === 120486) return Si[0];
    if (120486 < n && n < 120782) return Kt;
    throw new N("Unsupported character: " + r15);
  }
}, br = function(e, t, n) {
  if (ue[n][e]) {
    var a = ue[n][e].replace;
    a && (e = a);
  }
  return { value: e, metrics: fa(e, t, n) };
}, Te = function(e, t, n, a, i) {
  var l = br(e, t, n), m = l.metrics;
  e = l.value;
  var u;
  if (m) {
    var f = m.italic;
    (n === "text" || a && a.font === "mathit") && (f = 0), u = new De(e, m.height, m.depth, f, m.skew, m.width, i);
  } else typeof console < "u" && console.warn("No character metrics " + ("for '" + e + "' in style '" + t + "' and mode '" + n + "'")), u = new De(e, 0, 0, 0, 0, 0, i);
  if (a) {
    u.maxFontSize = a.sizeMultiplier, a.style.isTight() && u.classes.push("mtight");
    var _ = a.getColor();
    _ && (u.style.color = _);
  }
  return u;
}, va = function(e, t, n, a) {
  return a === void 0 && (a = []), n.font === "boldsymbol" && br(e, "Main-Bold", t).metrics ? Te(e, "Main-Bold", t, n, a.concat(["mathbf"])) : e === "\\" || ue[t][e].font === "main" ? Te(e, "Main-Regular", t, n, a) : Te(e, "AMS-Regular", t, n, a.concat(["amsrm"]));
}, Eo = function(e, t, n) {
  return n !== "textord" && br(e, "Math-BoldItalic", t).metrics ? { fontName: "Math-BoldItalic", fontClass: "boldsymbol" } : { fontName: "Main-Bold", fontClass: "mathbf" };
}, _r = function(e, t) {
  var n = e.type === "mathord" ? "mathord" : "textord", a = e.mode, i = e.text, l = ["mord"], { font: m, fontFamily: u, fontWeight: f, fontShape: _ } = t, M = a === "math" || a === "text" && !!m, S = M ? m : u, P = "", R = "";
  if (i.charCodeAt(0) === 55349) {
    var L = Po(i);
    P = L.font, R = L[a + "Class"];
  }
  if (P) return Te(i, P, a, t, l.concat(R));
  if (S) {
    var F, $;
    if (S === "boldsymbol") {
      var j = Eo(i, a, n);
      F = j.fontName, $ = [j.fontClass];
    } else M ? (F = na[m].fontName, $ = [m]) : (F = sr(u, f, _), $ = [u, f, _]);
    if (br(i, F, a).metrics) return Te(i, F, a, t, l.concat($));
    if (ts.hasOwnProperty(i) && F.slice(0, 10) === "Typewriter") {
      for (var K = [], X = 0; X < i.length; X++) K.push(Te(i[X], F, a, t, l.concat($)));
      return yt(K);
    }
  }
  if (n === "mathord") return Te(i, "Math-Italic", a, t, l.concat(["mathnormal"]));
  if (n === "textord") {
    var Z = ue[a][i] && ue[a][i].font;
    if (Z === "ams") {
      var J = sr("amsrm", f, _);
      return Te(i, J, a, t, l.concat("amsrm", f, _));
    } else if (Z === "main" || !Z) {
      var ee = sr("textrm", f, _);
      return Te(i, ee, a, t, l.concat(f, _));
    } else {
      var me = sr(Z, f, _);
      return Te(i, me, a, t, l.concat(me, f, _));
    }
  } else throw new Error("unexpected type: " + n + " in makeOrd");
}, Io = (r15, e) => {
  if (qt(r15.classes) !== qt(e.classes) || r15.skew !== e.skew || r15.maxFontSize !== e.maxFontSize || r15.italic !== 0 && r15.hasClass("mathnormal")) return false;
  if (r15.classes.length === 1) {
    var t = r15.classes[0];
    if (t === "mbin" || t === "mord") return false;
  }
  for (var n of Object.keys(r15.style)) if (r15.style[n] !== e.style[n]) return false;
  for (var a of Object.keys(e.style)) if (r15.style[a] !== e.style[a]) return false;
  return true;
}, ns = (r15) => {
  for (var e = 0; e < r15.length - 1; e++) {
    var t = r15[e], n = r15[e + 1];
    t instanceof De && n instanceof De && Io(t, n) && (t.text += n.text, t.height = Math.max(t.height, n.height), t.depth = Math.max(t.depth, n.depth), t.italic = n.italic, r15.splice(e + 1, 1), e--);
  }
  return r15;
}, xa = function(e) {
  for (var t = 0, n = 0, a = 0, i = 0; i < e.children.length; i++) {
    var l = e.children[i];
    l.height > t && (t = l.height), l.depth > n && (n = l.depth), l.maxFontSize > a && (a = l.maxFontSize);
  }
  e.height = t, e.depth = n, e.maxFontSize = a;
}, A = function(e, t, n, a) {
  var i = new Gt(e, t, n, a);
  return xa(i), i;
}, $t = (r15, e, t, n) => new Gt(r15, e, t, n), pn = function(e, t, n) {
  var a = A([e], [], t);
  return a.height = Math.max(n || t.fontMetrics().defaultRuleThickness, t.minRuleThickness), a.style.borderBottomWidth = D(a.height), a.maxFontSize = 1, a;
}, Ao = function(e, t, n, a) {
  var i = new un(e, t, n, a);
  return xa(i), i;
}, yt = function(e) {
  var t = new Bt(e);
  return xa(t), t;
}, hn = function(e, t) {
  return e instanceof Bt ? A([], [e], t) : e;
}, To = function(e) {
  if (e.positionType === "individualShift") {
    for (var t = e.children, n = [t[0]], a = -t[0].shift - t[0].elem.depth, i = a, l = 1; l < t.length; l++) {
      var m = -t[l].shift - i - t[l].elem.depth, u = m - (t[l - 1].elem.height + t[l - 1].elem.depth);
      i = i + m, n.push({ type: "kern", size: u }), n.push(t[l]);
    }
    return { children: n, depth: a };
  }
  var f;
  if (e.positionType === "top") {
    for (var _ = e.positionData, M = 0; M < e.children.length; M++) {
      var S = e.children[M];
      _ -= S.type === "kern" ? S.size : S.elem.height + S.elem.depth;
    }
    f = _;
  } else if (e.positionType === "bottom") f = -e.positionData;
  else {
    var P = e.children[0];
    if (P.type !== "elem") throw new Error('First child must have type "elem".');
    if (e.positionType === "shift") f = -P.elem.depth - e.positionData;
    else if (e.positionType === "firstBaseline") f = -P.elem.depth;
    else throw new Error("Invalid positionType " + e.positionType + ".");
  }
  return { children: e.children, depth: f };
}, re = function(e, t) {
  for (var { children: n, depth: a } = To(e), i = 0, l = 0; l < n.length; l++) {
    var m = n[l];
    if (m.type === "elem") {
      var u = m.elem;
      i = Math.max(i, u.maxFontSize, u.height);
    }
  }
  i += 2;
  var f = A(["pstrut"], []);
  f.style.height = D(i);
  for (var _ = [], M = a, S = a, P = a, R = 0; R < n.length; R++) {
    var L = n[R];
    if (L.type === "kern") P += L.size;
    else {
      var F = L.elem, $ = L.wrapperClasses || [], j = L.wrapperStyle || {}, K = A($, [f, F], void 0, j);
      K.style.top = D(-i - P - F.depth), L.marginLeft && (K.style.marginLeft = L.marginLeft), L.marginRight && (K.style.marginRight = L.marginRight), _.push(K), P += F.height + F.depth;
    }
    M = Math.min(M, P), S = Math.max(S, P);
  }
  var X = A(["vlist"], _);
  X.style.height = D(S);
  var Z;
  if (M < 0) {
    var J = A([], []), ee = A(["vlist"], [J]);
    ee.style.height = D(-M);
    var me = A(["vlist-s"], [new De("\u200B")]);
    Z = [A(["vlist-r"], [X, me]), A(["vlist-r"], [ee])];
  } else Z = [A(["vlist-r"], [X])];
  var te = A(["vlist-t"], Z);
  return Z.length === 2 && te.classes.push("vlist-t2"), te.height = S, te.depth = -M, te;
}, rs = (r15, e) => {
  var t = A(["mspace"], [], e), n = ve(r15, e);
  return t.style.marginRight = D(n), t;
}, sr = (r15, e, t) => {
  var n, a;
  switch (r15) {
    case "amsrm":
      n = "AMS";
      break;
    case "textrm":
      n = "Main";
      break;
    case "textsf":
      n = "SansSerif";
      break;
    case "texttt":
      n = "Typewriter";
      break;
    default:
      n = r15;
  }
  return e === "textbf" && t === "textit" ? a = "BoldItalic" : e === "textbf" ? a = "Bold" : t === "textit" ? a = "Italic" : a = "Regular", n + "-" + a;
}, na = { mathbf: { variant: "bold", fontName: "Main-Bold" }, mathrm: { variant: "normal", fontName: "Main-Regular" }, textit: { variant: "italic", fontName: "Main-Italic" }, mathit: { variant: "italic", fontName: "Main-Italic" }, mathnormal: { variant: "italic", fontName: "Math-Italic" }, mathsfit: { variant: "sans-serif-italic", fontName: "SansSerif-Italic" }, mathbb: { variant: "double-struck", fontName: "AMS-Regular" }, mathcal: { variant: "script", fontName: "Caligraphic-Regular" }, mathfrak: { variant: "fraktur", fontName: "Fraktur-Regular" }, mathscr: { variant: "script", fontName: "Script-Regular" }, mathsf: { variant: "sans-serif", fontName: "SansSerif-Regular" }, mathtt: { variant: "monospace", fontName: "Typewriter-Regular" } }, as = { vec: ["vec", 0.471, 0.714], oiintSize1: ["oiintSize1", 0.957, 0.499], oiintSize2: ["oiintSize2", 1.472, 0.659], oiiintSize1: ["oiiintSize1", 1.304, 0.499], oiiintSize2: ["oiiintSize2", 1.98, 0.659] }, is = function(e, t) {
  var [n, a, i] = as[e], l = new dt(n), m = new Je([l], { width: D(a), height: D(i), style: "width:" + D(a), viewBox: "0 0 " + 1e3 * a + " " + 1e3 * i, preserveAspectRatio: "xMinYMin" }), u = $t(["overlay"], [m], t);
  return u.height = i, u.style.height = D(i), u.style.width = D(a), u;
}, fe = { number: 3, unit: "mu" }, Qt = { number: 4, unit: "mu" }, vt = { number: 5, unit: "mu" }, No = { mord: { mop: fe, mbin: Qt, mrel: vt, minner: fe }, mop: { mord: fe, mop: fe, mrel: vt, minner: fe }, mbin: { mord: Qt, mop: Qt, mopen: Qt, minner: Qt }, mrel: { mord: vt, mop: vt, mopen: vt, minner: vt }, mopen: {}, mclose: { mop: fe, mbin: Qt, mrel: vt, minner: fe }, mpunct: { mord: fe, mop: fe, mrel: vt, mopen: fe, mclose: fe, mpunct: fe, minner: fe }, minner: { mord: fe, mop: fe, mbin: Qt, mrel: vt, mopen: fe, mpunct: fe, minner: fe } }, Do = { mord: { mop: fe }, mop: { mord: fe, mop: fe }, mbin: {}, mrel: {}, mopen: {}, mclose: { mop: fe }, mpunct: {}, minner: { mop: fe } }, ss = {}, An = {}, Tn = {};
function B(r15) {
  for (var { type: e, names: t, htmlBuilder: n, mathmlBuilder: a } = r15, i = 0; i < t.length; ++i) ss[t[i]] = r15;
  e && (n && (An[e] = n), a && (Tn[e] = a));
}
function Wt(r15) {
  var { type: e, htmlBuilder: t, mathmlBuilder: n } = r15;
  t && (An[e] = t), n && (Tn[e] = n);
}
var gr = function(e) {
  return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, Ce = function(e) {
  return e.type === "ordgroup" ? e.body : [e];
}, Ro = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), Lo = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), zo = { display: Q.DISPLAY, text: Q.TEXT, script: Q.SCRIPT, scriptscript: Q.SCRIPTSCRIPT }, Fo = { mord: "mord", mop: "mop", mbin: "mbin", mrel: "mrel", mopen: "mopen", mclose: "mclose", mpunct: "mpunct", minner: "minner" }, Se = function(e, t, n, a) {
  a === void 0 && (a = [null, null]);
  for (var i = [], l = 0; l < e.length; l++) {
    var m = ae(e[l], t);
    if (m instanceof Bt) {
      var u = m.children;
      i.push(...u);
    } else i.push(m);
  }
  if (ns(i), !n) return i;
  var f = t;
  if (e.length === 1) {
    var _ = e[0];
    _.type === "sizing" ? f = t.havingSize(_.size) : _.type === "styling" && (f = t.havingStyle(zo[_.style]));
  }
  var M = A([a[0] || "leftmost"], [], t), S = A([a[1] || "rightmost"], [], t), P = n === "root";
  return ra(i, (R, L) => {
    var F = L.classes[0], $ = R.classes[0];
    F === "mbin" && Lo.has($) ? L.classes[0] = "mord" : $ === "mbin" && Ro.has(F) && (R.classes[0] = "mord");
  }, { node: M }, S, P), ra(i, (R, L) => {
    var F, $, j = ia(L), K = ia(R), X = j && K ? R.hasClass("mtight") ? (F = Do[j]) == null ? void 0 : F[K] : ($ = No[j]) == null ? void 0 : $[K] : null;
    if (X) return rs(X, f);
  }, { node: M }, S, P), i;
}, ra = function(e, t, n, a, i) {
  a && e.push(a);
  for (var l = 0; l < e.length; l++) {
    var m = e[l], u = os(m);
    if (u) {
      ra(u.children, t, n, null, i);
      continue;
    }
    var f = !m.hasClass("mspace");
    if (f) {
      var _ = t(m, n.node);
      _ && (n.insertAfter ? n.insertAfter(_) : (e.unshift(_), l++));
    }
    f ? n.node = m : i && m.hasClass("newline") && (n.node = A(["leftmost"])), n.insertAfter = /* @__PURE__ */ ((M) => (S) => {
      e.splice(M + 1, 0, S), l++;
    })(l);
  }
  a && e.pop();
}, os = function(e) {
  return e instanceof Bt || e instanceof un || e instanceof Gt && e.hasClass("enclosing") ? e : null;
}, aa = function(e, t) {
  var n = os(e);
  if (n) {
    var a = n.children;
    if (a.length) {
      if (t === "right") return aa(a[a.length - 1], "right");
      if (t === "left") return aa(a[0], "left");
    }
  }
  return e;
}, ia = function(e, t) {
  if (!e) return null;
  t && (e = aa(e, t));
  var n = e.classes[0];
  return Fo[n] || null;
}, Nn = function(e, t) {
  var n = ["nulldelimiter"].concat(e.baseSizingClasses());
  return A(t.concat(n));
}, ae = function(e, t, n) {
  if (!e) return A();
  if (An[e.type]) {
    var a = An[e.type](e, t);
    if (n && t.size !== n.size) {
      a = A(t.sizingClasses(n), [a], t);
      var i = t.sizeMultiplier / n.sizeMultiplier;
      a.height *= i, a.depth *= i;
    }
    return a;
  } else throw new N("Got group of unknown type: '" + e.type + "'");
};
function or(r15, e) {
  var t = A(["base"], r15, e), n = A(["strut"]);
  return n.style.height = D(t.height + t.depth), t.depth && (n.style.verticalAlign = D(-t.depth)), t.children.unshift(n), t;
}
function sa(r15, e) {
  var t = null;
  r15.length === 1 && r15[0].type === "tag" && (t = r15[0].tag, r15 = r15[0].body);
  var n = Se(r15, e, "root"), a;
  n.length === 2 && n[1].hasClass("tag") && (a = n.pop());
  for (var i = [], l = [], m = 0; m < n.length; m++) if (l.push(n[m]), n[m].hasClass("mbin") || n[m].hasClass("mrel") || n[m].hasClass("allowbreak")) {
    for (var u = false; m < n.length - 1 && n[m + 1].hasClass("mspace") && !n[m + 1].hasClass("newline"); ) m++, l.push(n[m]), n[m].hasClass("nobreak") && (u = true);
    u || (i.push(or(l, e)), l = []);
  } else n[m].hasClass("newline") && (l.pop(), l.length > 0 && (i.push(or(l, e)), l = []), i.push(n[m]));
  l.length > 0 && i.push(or(l, e));
  var f;
  t ? (f = or(Se(t, e, true), e), f.classes = ["tag"], i.push(f)) : a && i.push(a);
  var _ = A(["katex-html"], i);
  if (_.setAttribute("aria-hidden", "true"), f) {
    var M = f.children[0];
    M.style.height = D(_.height + _.depth), _.depth && (M.style.verticalAlign = D(-_.depth));
  }
  return _;
}
function ls(r15) {
  return new Bt(r15);
}
var T = class {
  constructor(e, t, n) {
    this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = t || [], this.classes = n || [];
  }
  setAttribute(e, t) {
    this.attributes[e] = t;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  toNode() {
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
    for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && e.setAttribute(t, this.attributes[t]);
    this.classes.length > 0 && (e.className = qt(this.classes));
    for (var n = 0; n < this.children.length; n++) if (this.children[n] instanceof be && this.children[n + 1] instanceof be) {
      for (var a = this.children[n].toText() + this.children[++n].toText(); this.children[n + 1] instanceof be; ) a += this.children[++n].toText();
      e.appendChild(new be(a).toNode());
    } else e.appendChild(this.children[n].toNode());
    return e;
  }
  toMarkup() {
    var e = "<" + this.type;
    for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && (e += " " + t + '="', e += Ae(this.attributes[t]), e += '"');
    this.classes.length > 0 && (e += ' class ="' + Ae(qt(this.classes)) + '"'), e += ">";
    for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
    return e += "</" + this.type + ">", e;
  }
  toText() {
    return this.children.map((e) => e.toText()).join("");
  }
}, be = class {
  constructor(e) {
    this.text = void 0, this.text = e;
  }
  toNode() {
    return document.createTextNode(this.text);
  }
  toMarkup() {
    return Ae(this.toText());
  }
  toText() {
    return this.text;
  }
}, fr = class {
  constructor(e) {
    this.width = void 0, this.character = void 0, this.width = e, e >= 0.05555 && e <= 0.05556 ? this.character = "\u200A" : e >= 0.1666 && e <= 0.1667 ? this.character = "\u2009" : e >= 0.2222 && e <= 0.2223 ? this.character = "\u2005" : e >= 0.2777 && e <= 0.2778 ? this.character = "\u2005\u200A" : e >= -0.05556 && e <= -0.05555 ? this.character = "\u200A\u2063" : e >= -0.1667 && e <= -0.1666 ? this.character = "\u2009\u2063" : e >= -0.2223 && e <= -0.2222 ? this.character = "\u205F\u2063" : e >= -0.2778 && e <= -0.2777 ? this.character = "\u2005\u2063" : this.character = null;
  }
  toNode() {
    if (this.character) return document.createTextNode(this.character);
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
    return e.setAttribute("width", D(this.width)), e;
  }
  toMarkup() {
    return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + D(this.width) + '"/>';
  }
  toText() {
    return this.character ? this.character : " ";
  }
}, Bo = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), qo = /* @__PURE__ */ new Set(["mrow", "mtable"]), We = function(e, t, n) {
  return ue[t][e] && ue[t][e].replace && e.charCodeAt(0) !== 55349 && !(ts.hasOwnProperty(e) && n && (n.fontFamily && n.fontFamily.slice(4, 6) === "tt" || n.font && n.font.slice(4, 6) === "tt")) && (e = ue[t][e].replace), new be(e);
}, ba = function(e) {
  return e.length === 1 ? e[0] : new T("mrow", e);
}, Go = { mathit: "italic", boldsymbol: (r15) => r15.type === "textord" ? "bold" : "bold-italic", mathbf: "bold", mathbb: "double-struck", mathsfit: "sans-serif-italic", mathfrak: "fraktur", mathscr: "script", mathcal: "script", mathsf: "sans-serif", mathtt: "monospace" }, _a = (r15, e) => {
  if (r15.mode === "text") {
    if (e.fontFamily === "texttt") return "monospace";
    if (e.fontFamily === "textsf") return e.fontShape === "textit" && e.fontWeight === "textbf" ? "sans-serif-bold-italic" : e.fontShape === "textit" ? "sans-serif-italic" : e.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
    if (e.fontShape === "textit" && e.fontWeight === "textbf") return "bold-italic";
    if (e.fontShape === "textit") return "italic";
    if (e.fontWeight === "textbf") return "bold";
  }
  var t = e.font;
  if (!t || t === "mathnormal") return null;
  var n = r15.mode, a = Go[t];
  if (a) return typeof a == "function" ? a(r15) : a;
  var i = r15.text;
  if (Bo.has(i)) return null;
  if (ue[n][i]) {
    var l = ue[n][i].replace;
    l && (i = l);
  }
  var m = na[t].fontName;
  return fa(i, m, n) ? na[t].variant : null;
};
function Lr(r15) {
  if (!r15) return false;
  if (r15.type === "mi" && r15.children.length === 1) {
    var e = r15.children[0];
    return e instanceof be && e.text === ".";
  } else if (r15.type === "mo" && r15.children.length === 1 && r15.getAttribute("separator") === "true" && r15.getAttribute("lspace") === "0em" && r15.getAttribute("rspace") === "0em") {
    var t = r15.children[0];
    return t instanceof be && t.text === ",";
  } else return false;
}
var je = function(e, t, n) {
  if (e.length === 1) {
    var a = ce(e[0], t);
    return n && a instanceof T && a.type === "mo" && (a.setAttribute("lspace", "0em"), a.setAttribute("rspace", "0em")), [a];
  }
  for (var i = [], l, m = 0; m < e.length; m++) {
    var u = ce(e[m], t);
    if (u instanceof T && l instanceof T) {
      if (u.type === "mtext" && l.type === "mtext" && u.getAttribute("mathvariant") === l.getAttribute("mathvariant")) {
        l.children.push(...u.children);
        continue;
      } else if (u.type === "mn" && l.type === "mn") {
        l.children.push(...u.children);
        continue;
      } else if (Lr(u) && l.type === "mn") {
        l.children.push(...u.children);
        continue;
      } else if (u.type === "mn" && Lr(l)) u.children = [...l.children, ...u.children], i.pop();
      else if ((u.type === "msup" || u.type === "msub") && u.children.length >= 1 && (l.type === "mn" || Lr(l))) {
        var f = u.children[0];
        f instanceof T && f.type === "mn" && (f.children = [...l.children, ...f.children], i.pop());
      } else if (l.type === "mi" && l.children.length === 1) {
        var _ = l.children[0];
        if (_ instanceof be && _.text === "\u0338" && (u.type === "mo" || u.type === "mi" || u.type === "mn")) {
          var M = u.children[0];
          M instanceof be && M.text.length > 0 && (M.text = M.text.slice(0, 1) + "\u0338" + M.text.slice(1), i.pop());
        }
      }
    }
    i.push(u), l = u;
  }
  return i;
}, Ht = function(e, t, n) {
  return ba(je(e, t, n));
}, ce = function(e, t) {
  if (!e) return new T("mrow");
  if (Tn[e.type]) return Tn[e.type](e, t);
  throw new N("Got group of unknown type: '" + e.type + "'");
};
function ki(r15, e, t, n, a) {
  var i = je(r15, t), l;
  i.length === 1 && i[0] instanceof T && qo.has(i[0].type) ? l = i[0] : l = new T("mrow", i);
  var m = new T("annotation", [new be(e)]);
  m.setAttribute("encoding", "application/x-tex");
  var u = new T("semantics", [l, m]), f = new T("math", [u]);
  f.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), n && f.setAttribute("display", "block");
  var _ = a ? "katex" : "katex-mathml";
  return A([_], [f]);
}
var $o = [[1, 1, 1], [2, 1, 1], [3, 1, 1], [4, 2, 1], [5, 2, 1], [6, 3, 1], [7, 4, 2], [8, 6, 3], [9, 7, 6], [10, 8, 7], [11, 10, 9]], Oi = [0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], Pi = function(e, t) {
  return t.size < 2 ? e : $o[e - 1][t.size - 1];
}, Ho = (() => {
  class r15 {
    constructor(t) {
      this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.style = t.style, this.color = t.color, this.size = t.size || r15.BASESIZE, this.textSize = t.textSize || this.size, this.phantom = !!t.phantom, this.font = t.font || "", this.fontFamily = t.fontFamily || "", this.fontWeight = t.fontWeight || "", this.fontShape = t.fontShape || "", this.sizeMultiplier = Oi[this.size - 1], this.maxSize = t.maxSize, this.minRuleThickness = t.minRuleThickness, this._fontMetrics = void 0;
    }
    extend(t) {
      var n = { style: this.style, size: this.size, textSize: this.textSize, color: this.color, phantom: this.phantom, font: this.font, fontFamily: this.fontFamily, fontWeight: this.fontWeight, fontShape: this.fontShape, maxSize: this.maxSize, minRuleThickness: this.minRuleThickness };
      return Object.assign(n, t), new r15(n);
    }
    havingStyle(t) {
      return this.style === t ? this : this.extend({ style: t, size: Pi(this.textSize, t) });
    }
    havingCrampedStyle() {
      return this.havingStyle(this.style.cramp());
    }
    havingSize(t) {
      return this.size === t && this.textSize === t ? this : this.extend({ style: this.style.text(), size: t, textSize: t, sizeMultiplier: Oi[t - 1] });
    }
    havingBaseStyle(t) {
      t = t || this.style.text();
      var n = Pi(r15.BASESIZE, t);
      return this.size === n && this.textSize === r15.BASESIZE && this.style === t ? this : this.extend({ style: t, size: n });
    }
    havingBaseSizing() {
      var t;
      switch (this.style.id) {
        case 4:
        case 5:
          t = 3;
          break;
        case 6:
        case 7:
          t = 1;
          break;
        default:
          t = 6;
      }
      return this.extend({ style: this.style.text(), size: t });
    }
    withColor(t) {
      return this.extend({ color: t });
    }
    withPhantom() {
      return this.extend({ phantom: true });
    }
    withFont(t) {
      return this.extend({ font: t });
    }
    withTextFontFamily(t) {
      return this.extend({ fontFamily: t, font: "" });
    }
    withTextFontWeight(t) {
      return this.extend({ fontWeight: t, font: "" });
    }
    withTextFontShape(t) {
      return this.extend({ fontShape: t, font: "" });
    }
    sizingClasses(t) {
      return t.size !== this.size ? ["sizing", "reset-size" + t.size, "size" + this.size] : [];
    }
    baseSizingClasses() {
      return this.size !== r15.BASESIZE ? ["sizing", "reset-size" + this.size, "size" + r15.BASESIZE] : [];
    }
    fontMetrics() {
      return this._fontMetrics || (this._fontMetrics = So(this.size)), this._fontMetrics;
    }
    getColor() {
      return this.phantom ? "transparent" : this.color;
    }
  }
  return r15.BASESIZE = 6, r15;
})(), ms = function(e) {
  return new Ho({ style: e.displayMode ? Q.DISPLAY : Q.TEXT, maxSize: e.maxSize, minRuleThickness: e.minRuleThickness });
}, cs = function(e, t) {
  if (t.displayMode) {
    var n = ["katex-display"];
    t.leqno && n.push("leqno"), t.fleqn && n.push("fleqn"), e = A(n, [e]);
  }
  return e;
}, jo = function(e, t, n) {
  var a = ms(n), i;
  if (n.output === "mathml") return ki(e, t, a, n.displayMode, true);
  if (n.output === "html") {
    var l = sa(e, a);
    i = A(["katex"], [l]);
  } else {
    var m = ki(e, t, a, n.displayMode, false), u = sa(e, a);
    i = A(["katex"], [m, u]);
  }
  return cs(i, n);
}, Vo = function(e, t, n) {
  var a = ms(n), i = sa(e, a), l = A(["katex"], [i]);
  return cs(l, n);
}, Uo = { widehat: "^", widecheck: "\u02C7", widetilde: "~", utilde: "~", overleftarrow: "\u2190", underleftarrow: "\u2190", xleftarrow: "\u2190", overrightarrow: "\u2192", underrightarrow: "\u2192", xrightarrow: "\u2192", underbrace: "\u23DF", overbrace: "\u23DE", underbracket: "\u23B5", overbracket: "\u23B4", overgroup: "\u23E0", undergroup: "\u23E1", overleftrightarrow: "\u2194", underleftrightarrow: "\u2194", xleftrightarrow: "\u2194", Overrightarrow: "\u21D2", xRightarrow: "\u21D2", overleftharpoon: "\u21BC", xleftharpoonup: "\u21BC", overrightharpoon: "\u21C0", xrightharpoonup: "\u21C0", xLeftarrow: "\u21D0", xLeftrightarrow: "\u21D4", xhookleftarrow: "\u21A9", xhookrightarrow: "\u21AA", xmapsto: "\u21A6", xrightharpoondown: "\u21C1", xleftharpoondown: "\u21BD", xrightleftharpoons: "\u21CC", xleftrightharpoons: "\u21CB", xtwoheadleftarrow: "\u219E", xtwoheadrightarrow: "\u21A0", xlongequal: "=", xtofrom: "\u21C4", xrightleftarrows: "\u21C4", xrightequilibrium: "\u21CC", xleftequilibrium: "\u21CB", "\\cdrightarrow": "\u2192", "\\cdleftarrow": "\u2190", "\\cdlongequal": "=" }, yr = function(e) {
  var t = new T("mo", [new be(Uo[e.replace(/^\\/, "")])]);
  return t.setAttribute("stretchy", "true"), t;
}, Qo = { overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"], xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"], Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"], xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"], xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"], overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"], overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"], xlongequal: [["longequal"], 0.888, 334, "xMinYMin"], "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"], xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"], xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"], overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548], underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548], underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560], xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522], xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522], overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440], underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410], overgroup: [["leftgroup", "rightgroup"], 0.888, 342], undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342], xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522], xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528], xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716] }, Ko = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), Cr = function(e, t) {
  function n() {
    var m = 4e5, u = e.label.slice(1);
    if (Ko.has(u) && "base" in e) {
      var f = e.base.type === "ordgroup" ? e.base.body.length : 1, _, M, S;
      if (f > 5) u === "widehat" || u === "widecheck" ? (_ = 420, m = 2364, S = 0.42, M = u + "4") : (_ = 312, m = 2340, S = 0.34, M = "tilde4");
      else {
        var P = [1, 1, 2, 2, 3, 3][f];
        u === "widehat" || u === "widecheck" ? (m = [0, 1062, 2364, 2364, 2364][P], _ = [0, 239, 300, 360, 420][P], S = [0, 0.24, 0.3, 0.3, 0.36, 0.42][P], M = u + P) : (m = [0, 600, 1033, 2339, 2340][P], _ = [0, 260, 286, 306, 312][P], S = [0, 0.26, 0.286, 0.3, 0.306, 0.34][P], M = "tilde" + P);
      }
      var R = new dt(M), L = new Je([R], { width: "100%", height: D(S), viewBox: "0 0 " + m + " " + _, preserveAspectRatio: "none" });
      return { span: $t([], [L], t), minWidth: 0, height: S };
    } else {
      var F = [], $ = Qo[u];
      if (!$) throw new Error('No SVG data for "' + u + '".');
      var [j, K, X] = $, Z = X / 1e3, J = j.length, ee, me;
      if (J === 1) {
        if ($.length !== 4) throw new Error('Expected 4-tuple for single-path SVG data "' + u + '".');
        ee = ["hide-tail"], me = [$[3]];
      } else if (J === 2) ee = ["halfarrow-left", "halfarrow-right"], me = ["xMinYMin", "xMaxYMin"];
      else if (J === 3) ee = ["brace-left", "brace-center", "brace-right"], me = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else throw new Error(`Correct katexImagesData or update code here to support
                    ` + J + " children.");
      for (var te = 0; te < J; te++) {
        var Le = new dt(j[te]), qe = new Je([Le], { width: "400em", height: D(Z), viewBox: "0 0 " + m + " " + X, preserveAspectRatio: me[te] + " slice" }), _e = $t([ee[te]], [qe], t);
        if (J === 1) return { span: _e, minWidth: K, height: Z };
        _e.style.height = D(Z), F.push(_e);
      }
      return { span: A(["stretchy"], F, t), minWidth: K, height: Z };
    }
  }
  var { span: a, minWidth: i, height: l } = n();
  return a.height = l, a.style.height = D(l), i > 0 && (a.style.minWidth = D(i)), a;
}, Wo = function(e, t, n, a, i) {
  var l, m = e.height + e.depth + n + a;
  if (/fbox|color|angl/.test(t)) {
    if (l = A(["stretchy", t], [], i), t === "fbox") {
      var u = i.color && i.getColor();
      u && (l.style.borderColor = u);
    }
  } else {
    var f = [];
    /^[bx]cancel$/.test(t) && f.push(new In({ x1: "0", y1: "0", x2: "100%", y2: "100%", "stroke-width": "0.046em" })), /^x?cancel$/.test(t) && f.push(new In({ x1: "0", y1: "100%", x2: "100%", y2: "0", "stroke-width": "0.046em" }));
    var _ = new Je(f, { width: "100%", height: D(m) });
    l = $t([], [_], i);
  }
  return l.height = m, l.style.height = D(m), l;
}, Yo = { bin: 1, close: 1, inner: 1, open: 1, punct: 1, rel: 1 }, Xo = { "accent-token": 1, mathord: 1, "op-token": 1, spacing: 1, textord: 1 };
function Zo(r15) {
  return r15 in Yo;
}
function Y(r15, e) {
  if (!r15 || r15.type !== e) throw new Error("Expected node of type " + e + ", but got " + (r15 ? "node of type " + r15.type : String(r15)));
  return r15;
}
function wr(r15) {
  var e = Mr(r15);
  if (!e) throw new Error("Expected node of symbol group type, but got " + (r15 ? "node of type " + r15.type : String(r15)));
  return e;
}
function Mr(r15) {
  return r15 && (r15.type === "atom" || Xo.hasOwnProperty(r15.type)) ? r15 : null;
}
var ds = (r15) => {
  if (r15 instanceof De) return r15;
  if (wo(r15) && r15.children.length === 1) return ds(r15.children[0]);
}, us = (r15, e) => {
  var t, n, a;
  r15 && r15.type === "supsub" ? (n = Y(r15.base, "accent"), t = n.base, r15.base = t, a = Co(ae(r15, e)), r15.base = n) : (n = Y(r15, "accent"), t = n.base);
  var i = ae(t, e.havingCrampedStyle()), l = n.isShifty && bt(t), m = 0;
  if (l) {
    var u, f;
    m = (u = (f = ds(i)) == null ? void 0 : f.skew) != null ? u : 0;
  }
  var _ = n.label === "\\c", M = _ ? i.height + i.depth : Math.min(i.height, e.fontMetrics().xHeight), S;
  if (n.isStretchy) S = Cr(n, e), S = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: i }, { type: "elem", elem: S, wrapperClasses: ["svg-align"], wrapperStyle: m > 0 ? { width: "calc(100% - " + D(2 * m) + ")", marginLeft: D(2 * m) } : void 0 }] });
  else {
    var P, R;
    n.label === "\\vec" ? (P = is("vec", e), R = as.vec[1]) : (P = _r({ type: "textord", mode: n.mode, text: n.label }, e), P = yo(P), P.italic = 0, R = P.width, _ && (M += P.depth)), S = A(["accent-body"], [P]);
    var L = n.label === "\\textcircled";
    L && (S.classes.push("accent-full"), M = i.height);
    var F = m;
    L || (F -= R / 2), S.style.left = D(F), n.label === "\\textcircled" && (S.style.top = ".2em"), S = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: i }, { type: "kern", size: -M }, { type: "elem", elem: S }] });
  }
  var $ = A(["mord", "accent"], [S], e);
  return a ? (a.children[0] = $, a.height = Math.max($.height, a.height), a.classes[0] = "mord", a) : $;
}, Jo = (r15, e) => {
  var t = r15.isStretchy ? yr(r15.label) : new T("mo", [We(r15.label, r15.mode)]), n = new T("mover", [ce(r15.base, e), t]);
  return n.setAttribute("accent", "true"), n;
}, el = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((r15) => "\\" + r15).join("|"));
B({ type: "accent", names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"], numArgs: 1, handler: (r15, e) => {
  var t = gr(e[0]), n = !el.test(r15.funcName), a = !n || r15.funcName === "\\widehat" || r15.funcName === "\\widetilde" || r15.funcName === "\\widecheck";
  return { type: "accent", mode: r15.parser.mode, label: r15.funcName, isStretchy: n, isShifty: a, base: t };
}, htmlBuilder: us, mathmlBuilder: Jo });
B({ type: "accent", names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"], numArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["primitive"], handler: (r15, e) => {
  var t = e[0], n = r15.parser.mode;
  return n === "math" && (r15.parser.settings.reportNonstrict("mathVsTextAccents", "LaTeX's accent " + r15.funcName + " works only in text mode"), n = "text"), { type: "accent", mode: n, label: r15.funcName, isStretchy: false, isShifty: true, base: t };
} });
B({ type: "accentUnder", names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"], numArgs: 1, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "accentUnder", mode: t.mode, label: n, base: a };
}, htmlBuilder: (r15, e) => {
  var t = ae(r15.base, e), n = Cr(r15, e), a = r15.label === "\\utilde" ? 0.12 : 0, i = re({ positionType: "top", positionData: t.height, children: [{ type: "elem", elem: n, wrapperClasses: ["svg-align"] }, { type: "kern", size: a }, { type: "elem", elem: t }] });
  return A(["mord", "accentunder"], [i], e);
}, mathmlBuilder: (r15, e) => {
  var t = yr(r15.label), n = new T("munder", [ce(r15.base, e), t]);
  return n.setAttribute("accentunder", "true"), n;
} });
var lr = (r15) => {
  var e = new T("mpadded", r15 ? [r15] : []);
  return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
};
B({ type: "xArrow", names: ["\\xleftarrow", "\\xrightarrow", "\\xLeftarrow", "\\xRightarrow", "\\xleftrightarrow", "\\xLeftrightarrow", "\\xhookleftarrow", "\\xhookrightarrow", "\\xmapsto", "\\xrightharpoondown", "\\xrightharpoonup", "\\xleftharpoondown", "\\xleftharpoonup", "\\xrightleftharpoons", "\\xleftrightharpoons", "\\xlongequal", "\\xtwoheadrightarrow", "\\xtwoheadleftarrow", "\\xtofrom", "\\xrightleftarrows", "\\xrightequilibrium", "\\xleftequilibrium", "\\\\cdrightarrow", "\\\\cdleftarrow", "\\\\cdlongequal"], numArgs: 1, numOptionalArgs: 1, handler(r15, e, t) {
  var { parser: n, funcName: a } = r15;
  return { type: "xArrow", mode: n.mode, label: a, body: e[0], below: t[0] };
}, htmlBuilder(r15, e) {
  var t = e.style, n = e.havingStyle(t.sup()), a = hn(ae(r15.body, n, e), e), i = r15.label.slice(0, 2) === "\\x" ? "x" : "cd";
  a.classes.push(i + "-arrow-pad");
  var l;
  r15.below && (n = e.havingStyle(t.sub()), l = hn(ae(r15.below, n, e), e), l.classes.push(i + "-arrow-pad"));
  var m = Cr(r15, e), u = -e.fontMetrics().axisHeight + 0.5 * m.height, f = -e.fontMetrics().axisHeight - 0.5 * m.height - 0.111;
  (a.depth > 0.25 || r15.label === "\\xleftequilibrium") && (f -= a.depth);
  var _;
  if (l) {
    var M = -e.fontMetrics().axisHeight + l.height + 0.5 * m.height + 0.111;
    _ = re({ positionType: "individualShift", children: [{ type: "elem", elem: a, shift: f }, { type: "elem", elem: m, shift: u, wrapperClasses: ["svg-align"] }, { type: "elem", elem: l, shift: M }] });
  } else _ = re({ positionType: "individualShift", children: [{ type: "elem", elem: a, shift: f }, { type: "elem", elem: m, shift: u, wrapperClasses: ["svg-align"] }] });
  return A(["mrel", "x-arrow"], [_], e);
}, mathmlBuilder(r15, e) {
  var t = yr(r15.label);
  t.setAttribute("minsize", r15.label.charAt(0) === "x" ? "1.75em" : "3.0em");
  var n;
  if (r15.body) {
    var a = lr(ce(r15.body, e));
    if (r15.below) {
      var i = lr(ce(r15.below, e));
      n = new T("munderover", [t, i, a]);
    } else n = new T("mover", [t, a]);
  } else if (r15.below) {
    var l = lr(ce(r15.below, e));
    n = new T("munder", [t, l]);
  } else n = lr(), n = new T("mover", [t, n]);
  return n;
} });
function tl(r15, e) {
  var t = Se(r15.body, e, true);
  return A([r15.mclass], t, e);
}
function nl(r15, e) {
  var t, n = je(r15.body, e);
  return r15.mclass === "minner" ? t = new T("mpadded", n) : r15.mclass === "mord" ? r15.isCharacterBox ? (t = n[0], t.type = "mi") : t = new T("mi", n) : (r15.isCharacterBox ? (t = n[0], t.type = "mo") : t = new T("mo", n), r15.mclass === "mbin" ? (t.attributes.lspace = "0.22em", t.attributes.rspace = "0.22em") : r15.mclass === "mpunct" ? (t.attributes.lspace = "0em", t.attributes.rspace = "0.17em") : (r15.mclass === "mopen" || r15.mclass === "mclose") && (t.attributes.lspace = "0em", t.attributes.rspace = "0em")), t;
}
B({ type: "mclass", names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"], numArgs: 1, primitive: true, handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "mclass", mode: t.mode, mclass: "m" + n.slice(5), body: Ce(a), isCharacterBox: bt(a) };
}, htmlBuilder: tl, mathmlBuilder: nl });
var Sr = (r15) => {
  var e = r15.type === "ordgroup" && r15.body.length ? r15.body[0] : r15;
  return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
};
B({ type: "mclass", names: ["\\@binrel"], numArgs: 2, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "mclass", mode: t.mode, mclass: Sr(e[0]), body: Ce(e[1]), isCharacterBox: bt(e[1]) };
} });
B({ type: "mclass", names: ["\\stackrel", "\\overset", "\\underset"], numArgs: 2, handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = e[1], i = e[0], l;
  n !== "\\stackrel" ? l = Sr(a) : l = "mrel";
  var m = { type: "op", mode: a.mode, limits: true, alwaysHandleSupSub: true, parentIsSupSub: false, symbol: false, suppressBaseShift: n !== "\\stackrel", body: Ce(a) }, u = n === "\\underset" ? { type: "supsub", mode: i.mode, base: m, sub: i } : { type: "supsub", mode: i.mode, base: m, sup: i };
  return { type: "mclass", mode: t.mode, mclass: l, body: [u], isCharacterBox: bt(u) };
} });
B({ type: "pmb", names: ["\\pmb"], numArgs: 1, allowedInText: true, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "pmb", mode: t.mode, mclass: Sr(e[0]), body: Ce(e[0]) };
}, htmlBuilder(r15, e) {
  var t = Se(r15.body, e, true), n = A([r15.mclass], t, e);
  return n.style.textShadow = "0.02em 0.01em 0.04px", n;
}, mathmlBuilder(r15, e) {
  var t = je(r15.body, e), n = new T("mstyle", t);
  return n.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), n;
} });
var rl = { ">": "\\\\cdrightarrow", "<": "\\\\cdleftarrow", "=": "\\\\cdlongequal", A: "\\uparrow", V: "\\downarrow", "|": "\\Vert", ".": "no arrow" }, Ei = () => ({ type: "styling", body: [], mode: "math", style: "display", resetFont: true }), Ii = (r15) => r15.type === "textord" && r15.text === "@", al = (r15, e) => (r15.type === "mathord" || r15.type === "atom") && r15.text === e;
function il(r15, e, t) {
  var n = rl[r15];
  switch (n) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return t.callFunction(n, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow": {
      var a = t.callFunction("\\\\cdleft", [e[0]], []), i = { type: "atom", text: n, mode: "math", family: "rel" }, l = t.callFunction("\\Big", [i], []), m = t.callFunction("\\\\cdright", [e[1]], []), u = { type: "ordgroup", mode: "math", body: [a, l, m] };
      return t.callFunction("\\\\cdparent", [u], []);
    }
    case "\\\\cdlongequal":
      return t.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert": {
      var f = { type: "textord", text: "\\Vert", mode: "math" };
      return t.callFunction("\\Big", [f], []);
    }
    default:
      return { type: "textord", text: " ", mode: "math" };
  }
}
function sl(r15) {
  var e = [];
  for (r15.gullet.beginGroup(), r15.gullet.macros.set("\\cr", "\\\\\\relax"), r15.gullet.beginGroup(); ; ) {
    e.push(r15.parseExpression(false, "\\\\")), r15.gullet.endGroup(), r15.gullet.beginGroup();
    var t = r15.fetch().text;
    if (t === "&" || t === "\\\\") r15.consume();
    else if (t === "\\end") {
      e[e.length - 1].length === 0 && e.pop();
      break;
    } else throw new N("Expected \\\\ or \\cr or \\end", r15.nextToken);
  }
  for (var n = [], a = [n], i = 0; i < e.length; i++) {
    for (var l = e[i], m = Ei(), u = 0; u < l.length; u++) if (!Ii(l[u])) m.body.push(l[u]);
    else {
      n.push(m), u += 1;
      var f = wr(l[u]).text, _ = new Array(2);
      if (_[0] = { type: "ordgroup", mode: "math", body: [] }, _[1] = { type: "ordgroup", mode: "math", body: [] }, !"=|.".includes(f)) if ("<>AV".includes(f)) for (var M = 0; M < 2; M++) {
        for (var S = true, P = u + 1; P < l.length; P++) {
          if (al(l[P], f)) {
            S = false, u = P;
            break;
          }
          if (Ii(l[P])) throw new N("Missing a " + f + " character to complete a CD arrow.", l[P]);
          _[M].body.push(l[P]);
        }
        if (S) throw new N("Missing a " + f + " character to complete a CD arrow.", l[u]);
      }
      else throw new N('Expected one of "<>AV=|." after @', l[u]);
      var R = il(f, _, r15), L = { type: "styling", body: [R], mode: "math", style: "display", resetFont: true };
      n.push(L), m = Ei();
    }
    i % 2 === 0 ? n.push(m) : n.shift(), n = [], a.push(n);
  }
  r15.gullet.endGroup(), r15.gullet.endGroup();
  var F = new Array(a[0].length).fill({ type: "align", align: "c", pregap: 0.25, postgap: 0.25 });
  return { type: "array", mode: "math", body: a, arraystretch: 1, addJot: true, rowGaps: [null], cols: F, colSeparationType: "CD", hLinesBeforeRow: new Array(a.length + 1).fill([]) };
}
B({ type: "cdlabel", names: ["\\\\cdleft", "\\\\cdright"], numArgs: 1, handler(r15, e) {
  var { parser: t, funcName: n } = r15;
  return { type: "cdlabel", mode: t.mode, side: n.slice(4), label: e[0] };
}, htmlBuilder(r15, e) {
  var t = e.havingStyle(e.style.sup()), n = hn(ae(r15.label, t, e), e);
  return n.classes.push("cd-label-" + r15.side), n.style.bottom = D(0.8 - n.depth), n.height = 0, n.depth = 0, n;
}, mathmlBuilder(r15, e) {
  var t = new T("mrow", [ce(r15.label, e)]);
  return t = new T("mpadded", [t]), t.setAttribute("width", "0"), r15.side === "left" && t.setAttribute("lspace", "-1width"), t.setAttribute("voffset", "0.7em"), t = new T("mstyle", [t]), t.setAttribute("displaystyle", "false"), t.setAttribute("scriptlevel", "1"), t;
} });
B({ type: "cdlabelparent", names: ["\\\\cdparent"], numArgs: 1, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "cdlabelparent", mode: t.mode, fragment: e[0] };
}, htmlBuilder(r15, e) {
  var t = hn(ae(r15.fragment, e), e);
  return t.classes.push("cd-vert-arrow"), t;
}, mathmlBuilder(r15, e) {
  return new T("mrow", [ce(r15.fragment, e)]);
} });
B({ type: "textord", names: ["\\@char"], numArgs: 1, allowedInText: true, handler(r15, e) {
  for (var { parser: t } = r15, n = Y(e[0], "ordgroup"), a = n.body, i = "", l = 0; l < a.length; l++) {
    var m = Y(a[l], "textord");
    i += m.text;
  }
  var u = parseInt(i), f;
  if (isNaN(u)) throw new N("\\@char has non-numeric argument " + i);
  if (u < 0 || u >= 1114111) throw new N("\\@char with invalid code point " + i);
  return u <= 65535 ? f = String.fromCharCode(u) : (u -= 65536, f = String.fromCharCode((u >> 10) + 55296, (u & 1023) + 56320)), { type: "textord", mode: t.mode, text: f };
} });
var ol = (r15, e) => {
  var t = Se(r15.body, e.withColor(r15.color), false);
  return yt(t);
}, ll = (r15, e) => {
  var t = je(r15.body, e.withColor(r15.color)), n = new T("mstyle", t);
  return n.setAttribute("mathcolor", r15.color), n;
};
B({ type: "color", names: ["\\textcolor"], numArgs: 2, allowedInText: true, argTypes: ["color", "original"], handler(r15, e) {
  var { parser: t } = r15, n = Y(e[0], "color-token").color, a = e[1];
  return { type: "color", mode: t.mode, color: n, body: Ce(a) };
}, htmlBuilder: ol, mathmlBuilder: ll });
B({ type: "color", names: ["\\color"], numArgs: 1, allowedInText: true, argTypes: ["color"], handler(r15, e) {
  var { parser: t, breakOnTokenText: n } = r15, a = Y(e[0], "color-token").color;
  t.gullet.macros.set("\\current@color", a);
  var i = t.parseExpression(true, n);
  return { type: "color", mode: t.mode, color: a, body: i };
} });
B({ type: "cr", names: ["\\\\"], numArgs: 0, numOptionalArgs: 0, allowedInText: true, handler(r15, e, t) {
  var { parser: n } = r15, a = n.gullet.future().text === "[" ? n.parseSizeGroup(true) : null, i = !n.settings.displayMode || !n.settings.useStrictBehavior("newLineInDisplayMode", "In LaTeX, \\\\ or \\newline does nothing in display mode");
  return { type: "cr", mode: n.mode, newLine: i, size: a && Y(a, "size").value };
}, htmlBuilder(r15, e) {
  var t = A(["mspace"], [], e);
  return r15.newLine && (t.classes.push("newline"), r15.size && (t.style.marginTop = D(ve(r15.size, e)))), t;
}, mathmlBuilder(r15, e) {
  var t = new T("mspace");
  return r15.newLine && (t.setAttribute("linebreak", "newline"), r15.size && t.setAttribute("height", D(ve(r15.size, e)))), t;
} });
var oa = { "\\global": "\\global", "\\long": "\\\\globallong", "\\\\globallong": "\\\\globallong", "\\def": "\\gdef", "\\gdef": "\\gdef", "\\edef": "\\xdef", "\\xdef": "\\xdef", "\\let": "\\\\globallet", "\\futurelet": "\\\\globalfuture" }, ps = (r15) => {
  var e = r15.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(e)) throw new N("Expected a control sequence", r15);
  return e;
}, ml = (r15) => {
  var e = r15.gullet.popToken();
  return e.text === "=" && (e = r15.gullet.popToken(), e.text === " " && (e = r15.gullet.popToken())), e;
}, hs = (r15, e, t, n) => {
  var a = r15.gullet.macros.get(t.text);
  a == null && (t.noexpand = true, a = { tokens: [t], numArgs: 0, unexpandable: !r15.gullet.isExpandable(t.text) }), r15.gullet.macros.set(e, a, n);
};
B({ type: "internal", names: ["\\global", "\\long", "\\\\globallong"], numArgs: 0, allowedInText: true, handler(r15) {
  var { parser: e, funcName: t } = r15;
  e.consumeSpaces();
  var n = e.fetch();
  if (oa[n.text]) return (t === "\\global" || t === "\\\\globallong") && (n.text = oa[n.text]), Y(e.parseFunction(), "internal");
  throw new N("Invalid token after macro prefix", n);
} });
B({ type: "internal", names: ["\\def", "\\gdef", "\\edef", "\\xdef"], numArgs: 0, allowedInText: true, primitive: true, handler(r15) {
  var { parser: e, funcName: t } = r15, n = e.gullet.popToken(), a = n.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(a)) throw new N("Expected a control sequence", n);
  for (var i = 0, l, m = [[]]; e.gullet.future().text !== "{"; ) if (n = e.gullet.popToken(), n.text === "#") {
    if (e.gullet.future().text === "{") {
      l = e.gullet.future(), m[i].push("{");
      break;
    }
    if (n = e.gullet.popToken(), !/^[1-9]$/.test(n.text)) throw new N('Invalid argument number "' + n.text + '"');
    if (parseInt(n.text) !== i + 1) throw new N('Argument number "' + n.text + '" out of order');
    i++, m.push([]);
  } else {
    if (n.text === "EOF") throw new N("Expected a macro definition");
    m[i].push(n.text);
  }
  var { tokens: u } = e.gullet.consumeArg();
  return l && u.unshift(l), (t === "\\edef" || t === "\\xdef") && (u = e.gullet.expandTokens(u), u.reverse()), e.gullet.macros.set(a, { tokens: u, numArgs: i, delimiters: m }, t === oa[t]), { type: "internal", mode: e.mode };
} });
B({ type: "internal", names: ["\\let", "\\\\globallet"], numArgs: 0, allowedInText: true, primitive: true, handler(r15) {
  var { parser: e, funcName: t } = r15, n = ps(e.gullet.popToken());
  e.gullet.consumeSpaces();
  var a = ml(e);
  return hs(e, n, a, t === "\\\\globallet"), { type: "internal", mode: e.mode };
} });
B({ type: "internal", names: ["\\futurelet", "\\\\globalfuture"], numArgs: 0, allowedInText: true, primitive: true, handler(r15) {
  var { parser: e, funcName: t } = r15, n = ps(e.gullet.popToken()), a = e.gullet.popToken(), i = e.gullet.popToken();
  return hs(e, n, i, t === "\\\\globalfuture"), e.gullet.pushToken(i), e.gullet.pushToken(a), { type: "internal", mode: e.mode };
} });
var kn = function(e, t, n) {
  var a = ue.math[e] && ue.math[e].replace, i = fa(a || e, t, n);
  if (!i) throw new Error("Unsupported symbol " + e + " and font size " + t + ".");
  return i;
}, ya = function(e, t, n, a) {
  var i = n.havingBaseStyle(t), l = A(a.concat(i.sizingClasses(n)), [e], n), m = i.sizeMultiplier / n.sizeMultiplier;
  return l.height *= m, l.depth *= m, l.maxFontSize = i.sizeMultiplier, l;
}, gs = function(e, t, n) {
  var a = t.havingBaseStyle(n), i = (1 - t.sizeMultiplier / a.sizeMultiplier) * t.fontMetrics().axisHeight;
  e.classes.push("delimcenter"), e.style.top = D(i), e.height -= i, e.depth += i;
}, cl = function(e, t, n, a, i, l) {
  var m = Te(e, "Main-Regular", i, a), u = ya(m, t, a, l);
  return n && gs(u, a, t), u;
}, dl = function(e, t, n, a) {
  return Te(e, "Size" + t + "-Regular", n, a);
}, fs = function(e, t, n, a, i, l) {
  var m = dl(e, t, i, a), u = ya(A(["delimsizing", "size" + t], [m], a), Q.TEXT, a, l);
  return n && gs(u, a, Q.TEXT), u;
}, zr = function(e, t, n) {
  var a;
  t === "Size1-Regular" ? a = "delim-size1" : a = "delim-size4";
  var i = A(["delimsizinginner", a], [A([], [Te(e, t, n)])]);
  return { type: "elem", elem: i };
}, Fr = function(e, t, n) {
  var a = ct["Size4-Regular"][e.charCodeAt(0)] ? ct["Size4-Regular"][e.charCodeAt(0)][4] : ct["Size1-Regular"][e.charCodeAt(0)][4], i = new dt("inner", go(e, Math.round(1e3 * t))), l = new Je([i], { width: D(a), height: D(t), style: "width:" + D(a), viewBox: "0 0 " + 1e3 * a + " " + Math.round(1e3 * t), preserveAspectRatio: "xMinYMin" }), m = $t([], [l], n);
  return m.height = t, m.style.height = D(t), m.style.width = D(a), { type: "elem", elem: m };
}, la = 8e-3, mr = { type: "kern", size: -1 * la }, ul = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), pl = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), vs = function(e, t, n, a, i, l) {
  var m, u, f, _, M = "", S = 0;
  m = f = _ = e, u = null;
  var P = "Size1-Regular";
  e === "\\uparrow" ? f = _ = "\u23D0" : e === "\\Uparrow" ? f = _ = "\u2016" : e === "\\downarrow" ? m = f = "\u23D0" : e === "\\Downarrow" ? m = f = "\u2016" : e === "\\updownarrow" ? (m = "\\uparrow", f = "\u23D0", _ = "\\downarrow") : e === "\\Updownarrow" ? (m = "\\Uparrow", f = "\u2016", _ = "\\Downarrow") : ul.has(e) ? (f = "\u2223", M = "vert", S = 333) : pl.has(e) ? (f = "\u2225", M = "doublevert", S = 556) : e === "[" || e === "\\lbrack" ? (m = "\u23A1", f = "\u23A2", _ = "\u23A3", P = "Size4-Regular", M = "lbrack", S = 667) : e === "]" || e === "\\rbrack" ? (m = "\u23A4", f = "\u23A5", _ = "\u23A6", P = "Size4-Regular", M = "rbrack", S = 667) : e === "\\lfloor" || e === "\u230A" ? (f = m = "\u23A2", _ = "\u23A3", P = "Size4-Regular", M = "lfloor", S = 667) : e === "\\lceil" || e === "\u2308" ? (m = "\u23A1", f = _ = "\u23A2", P = "Size4-Regular", M = "lceil", S = 667) : e === "\\rfloor" || e === "\u230B" ? (f = m = "\u23A5", _ = "\u23A6", P = "Size4-Regular", M = "rfloor", S = 667) : e === "\\rceil" || e === "\u2309" ? (m = "\u23A4", f = _ = "\u23A5", P = "Size4-Regular", M = "rceil", S = 667) : e === "(" || e === "\\lparen" ? (m = "\u239B", f = "\u239C", _ = "\u239D", P = "Size4-Regular", M = "lparen", S = 875) : e === ")" || e === "\\rparen" ? (m = "\u239E", f = "\u239F", _ = "\u23A0", P = "Size4-Regular", M = "rparen", S = 875) : e === "\\{" || e === "\\lbrace" ? (m = "\u23A7", u = "\u23A8", _ = "\u23A9", f = "\u23AA", P = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (m = "\u23AB", u = "\u23AC", _ = "\u23AD", f = "\u23AA", P = "Size4-Regular") : e === "\\lgroup" || e === "\u27EE" ? (m = "\u23A7", _ = "\u23A9", f = "\u23AA", P = "Size4-Regular") : e === "\\rgroup" || e === "\u27EF" ? (m = "\u23AB", _ = "\u23AD", f = "\u23AA", P = "Size4-Regular") : e === "\\lmoustache" || e === "\u23B0" ? (m = "\u23A7", _ = "\u23AD", f = "\u23AA", P = "Size4-Regular") : (e === "\\rmoustache" || e === "\u23B1") && (m = "\u23AB", _ = "\u23A9", f = "\u23AA", P = "Size4-Regular");
  var R = kn(m, P, i), L = R.height + R.depth, F = kn(f, P, i), $ = F.height + F.depth, j = kn(_, P, i), K = j.height + j.depth, X = 0, Z = 1;
  if (u !== null) {
    var J = kn(u, P, i);
    X = J.height + J.depth, Z = 2;
  }
  var ee = L + K + X, me = Math.max(0, Math.ceil((t - ee) / (Z * $))), te = ee + me * Z * $, Le = a.fontMetrics().axisHeight;
  n && (Le *= a.sizeMultiplier);
  var qe = te / 2 - Le, _e = [];
  if (M.length > 0) {
    var xn = te - L - K, et = Math.round(te * 1e3), Ye = fo(M, Math.round(xn * 1e3)), Ct = new dt(M, Ye), Xt = D(S / 1e3), Zt = D(et / 1e3), Er = new Je([Ct], { width: Xt, height: Zt, viewBox: "0 0 " + S + " " + et }), wt = $t([], [Er], a);
    wt.height = et / 1e3, wt.style.width = Xt, wt.style.height = Zt, _e.push({ type: "elem", elem: wt });
  } else {
    if (_e.push(zr(_, P, i)), _e.push(mr), u === null) {
      var Mt = te - L - K + 2 * la;
      _e.push(Fr(f, Mt, a));
    } else {
      var bn = (te - L - K - X) / 2 + 2 * la;
      _e.push(Fr(f, bn, a)), _e.push(mr), _e.push(zr(u, P, i)), _e.push(mr), _e.push(Fr(f, bn, a));
    }
    _e.push(mr), _e.push(zr(m, P, i));
  }
  var Xe = a.havingBaseStyle(Q.TEXT), Rn = re({ positionType: "bottom", positionData: qe, children: _e });
  return ya(A(["delimsizing", "mult"], [Rn], Xe), Q.TEXT, a, l);
}, Br = 80, qr = 0.08, Gr = function(e, t, n, a, i) {
  var l = ho(e, a, n), m = new dt(e, l), u = new Je([m], { width: "400em", height: D(t), viewBox: "0 0 400000 " + n, preserveAspectRatio: "xMinYMin slice" });
  return $t(["hide-tail"], [u], i);
}, hl = function(e, t) {
  var n = t.havingBaseSizing(), a = Cs("\\surd", e * n.sizeMultiplier, ys, n), i = n.sizeMultiplier, l = Math.max(0, t.minRuleThickness - t.fontMetrics().sqrtRuleThickness), m, u, f, _, M;
  return a.type === "small" ? (_ = 1e3 + 1e3 * l + Br, e < 1 ? i = 1 : e < 1.4 && (i = 0.7), u = (1 + l + qr) / i, f = (1 + l) / i, m = Gr("sqrtMain", u, _, l, t), m.style.minWidth = "0.853em", M = 0.833 / i) : a.type === "large" ? (_ = (1e3 + Br) * On[a.size], f = (On[a.size] + l) / i, u = (On[a.size] + l + qr) / i, m = Gr("sqrtSize" + a.size, u, _, l, t), m.style.minWidth = "1.02em", M = 1 / i) : (u = e + l + qr, f = e + l, _ = Math.floor(1e3 * e + l) + Br, m = Gr("sqrtTall", u, _, l, t), m.style.minWidth = "0.742em", M = 1.056), m.height = f, m.style.height = D(u), { span: m, advanceWidth: M, ruleWidth: (t.fontMetrics().sqrtRuleThickness + l) * i };
}, xs = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "\\surd"]), gl = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1"]), bs = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), On = [0, 1.2, 1.8, 2.4, 3], _s = function(e, t, n, a, i) {
  if (e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle"), xs.has(e) || bs.has(e)) return fs(e, t, false, n, a, i);
  if (gl.has(e)) return vs(e, On[t], false, n, a, i);
  throw new N("Illegal delimiter: '" + e + "'");
}, fl = [{ type: "small", style: Q.SCRIPTSCRIPT }, { type: "small", style: Q.SCRIPT }, { type: "small", style: Q.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }], vl = [{ type: "small", style: Q.SCRIPTSCRIPT }, { type: "small", style: Q.SCRIPT }, { type: "small", style: Q.TEXT }, { type: "stack" }], ys = [{ type: "small", style: Q.SCRIPTSCRIPT }, { type: "small", style: Q.SCRIPT }, { type: "small", style: Q.TEXT }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }, { type: "stack" }], xl = function(e) {
  if (e.type === "small") return "Main-Regular";
  if (e.type === "large") return "Size" + e.size + "-Regular";
  if (e.type === "stack") return "Size4-Regular";
  var t = e.type;
  throw new Error("Add support for delim type '" + t + "' here.");
}, Cs = function(e, t, n, a) {
  for (var i = Math.min(2, 3 - a.style.size), l = i; l < n.length; l++) {
    var m = n[l];
    if (m.type === "stack") break;
    var u = kn(e, xl(m), "math"), f = u.height + u.depth;
    if (m.type === "small") {
      var _ = a.havingBaseStyle(m.style);
      f *= _.sizeMultiplier;
    }
    if (f > t) return m;
  }
  return n[n.length - 1];
}, ma = function(e, t, n, a, i, l) {
  e === "<" || e === "\\lt" || e === "\u27E8" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "\u27E9") && (e = "\\rangle");
  var m;
  bs.has(e) ? m = fl : xs.has(e) ? m = ys : m = vl;
  var u = Cs(e, t, m, a);
  return u.type === "small" ? cl(e, u.style, n, a, i, l) : u.type === "large" ? fs(e, u.size, n, a, i, l) : vs(e, t, n, a, i, l);
}, $r = function(e, t, n, a, i, l) {
  var m = a.fontMetrics().axisHeight * a.sizeMultiplier, u = 901, f = 5 / a.fontMetrics().ptPerEm, _ = Math.max(t - m, n + m), M = Math.max(_ / 500 * u, 2 * _ - f);
  return ma(e, M, true, a, i, l);
}, Ai = { "\\bigl": { mclass: "mopen", size: 1 }, "\\Bigl": { mclass: "mopen", size: 2 }, "\\biggl": { mclass: "mopen", size: 3 }, "\\Biggl": { mclass: "mopen", size: 4 }, "\\bigr": { mclass: "mclose", size: 1 }, "\\Bigr": { mclass: "mclose", size: 2 }, "\\biggr": { mclass: "mclose", size: 3 }, "\\Biggr": { mclass: "mclose", size: 4 }, "\\bigm": { mclass: "mrel", size: 1 }, "\\Bigm": { mclass: "mrel", size: 2 }, "\\biggm": { mclass: "mrel", size: 3 }, "\\Biggm": { mclass: "mrel", size: 4 }, "\\big": { mclass: "mord", size: 1 }, "\\Big": { mclass: "mord", size: 2 }, "\\bigg": { mclass: "mord", size: 3 }, "\\Bigg": { mclass: "mord", size: 4 } }, bl = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "\u230A", "\u230B", "\\lceil", "\\rceil", "\u2308", "\u2309", "<", ">", "\\langle", "\u27E8", "\\rangle", "\u27E9", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "\u27EE", "\u27EF", "\\lmoustache", "\\rmoustache", "\u23B0", "\u23B1", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
function Ti(r15) {
  return "isMiddle" in r15;
}
function kr(r15, e) {
  var t = Mr(r15);
  if (t && bl.has(t.text)) return t;
  throw t ? new N("Invalid delimiter '" + t.text + "' after '" + e.funcName + "'", r15) : new N("Invalid delimiter type '" + r15.type + "'", r15);
}
B({ type: "delimsizing", names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"], numArgs: 1, argTypes: ["primitive"], handler: (r15, e) => {
  var t = kr(e[0], r15);
  return { type: "delimsizing", mode: r15.parser.mode, size: Ai[r15.funcName].size, mclass: Ai[r15.funcName].mclass, delim: t.text };
}, htmlBuilder: (r15, e) => r15.delim === "." ? A([r15.mclass]) : _s(r15.delim, r15.size, e, r15.mode, [r15.mclass]), mathmlBuilder: (r15) => {
  var e = [];
  r15.delim !== "." && e.push(We(r15.delim, r15.mode));
  var t = new T("mo", e);
  r15.mclass === "mopen" || r15.mclass === "mclose" ? t.setAttribute("fence", "true") : t.setAttribute("fence", "false"), t.setAttribute("stretchy", "true");
  var n = D(On[r15.size]);
  return t.setAttribute("minsize", n), t.setAttribute("maxsize", n), t;
} });
function Ni(r15) {
  if (!r15.body) throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
B({ type: "leftright-right", names: ["\\right"], numArgs: 1, primitive: true, handler: (r15, e) => {
  var t = r15.parser.gullet.macros.get("\\current@color");
  if (t && typeof t != "string") throw new N("\\current@color set to non-string in \\right");
  return { type: "leftright-right", mode: r15.parser.mode, delim: kr(e[0], r15).text, color: t };
} });
B({ type: "leftright", names: ["\\left"], numArgs: 1, primitive: true, handler: (r15, e) => {
  var t = kr(e[0], r15), n = r15.parser;
  ++n.leftrightDepth;
  var a = n.parseExpression(false);
  --n.leftrightDepth, n.expect("\\right", false);
  var i = Y(n.parseFunction(), "leftright-right");
  return { type: "leftright", mode: n.mode, body: a, left: t.text, right: i.delim, rightColor: i.color };
}, htmlBuilder: (r15, e) => {
  Ni(r15);
  for (var t = Se(r15.body, e, true, ["mopen", "mclose"]), n = 0, a = 0, i = false, l = 0; l < t.length; l++) {
    var m = t[l];
    Ti(m) ? i = true : (n = Math.max(t[l].height, n), a = Math.max(t[l].depth, a));
  }
  n *= e.sizeMultiplier, a *= e.sizeMultiplier;
  var u;
  if (r15.left === "." ? u = Nn(e, ["mopen"]) : u = $r(r15.left, n, a, e, r15.mode, ["mopen"]), t.unshift(u), i) for (var f = 1; f < t.length; f++) {
    var _ = t[f];
    if (Ti(_)) {
      var M = _.isMiddle;
      t[f] = $r(M.delim, n, a, M.options, r15.mode, []);
    }
  }
  var S;
  if (r15.right === ".") S = Nn(e, ["mclose"]);
  else {
    var P = r15.rightColor ? e.withColor(r15.rightColor) : e;
    S = $r(r15.right, n, a, P, r15.mode, ["mclose"]);
  }
  return t.push(S), A(["minner"], t, e);
}, mathmlBuilder: (r15, e) => {
  Ni(r15);
  var t = je(r15.body, e);
  if (r15.left !== ".") {
    var n = new T("mo", [We(r15.left, r15.mode)]);
    n.setAttribute("fence", "true"), t.unshift(n);
  }
  if (r15.right !== ".") {
    var a = new T("mo", [We(r15.right, r15.mode)]);
    a.setAttribute("fence", "true"), r15.rightColor && a.setAttribute("mathcolor", r15.rightColor), t.push(a);
  }
  return ba(t);
} });
B({ type: "middle", names: ["\\middle"], numArgs: 1, primitive: true, handler: (r15, e) => {
  var t = kr(e[0], r15);
  if (!r15.parser.leftrightDepth) throw new N("\\middle without preceding \\left", t);
  return { type: "middle", mode: r15.parser.mode, delim: t.text };
}, htmlBuilder: (r15, e) => {
  var t;
  return r15.delim === "." ? t = Nn(e, []) : (t = _s(r15.delim, 1, e, r15.mode, []), t.isMiddle = { delim: r15.delim, options: e }), t;
}, mathmlBuilder: (r15, e) => {
  var t = r15.delim === "\\vert" || r15.delim === "|" ? We("|", "text") : We(r15.delim, r15.mode), n = new T("mo", [t]);
  return n.setAttribute("fence", "true"), n.setAttribute("lspace", "0.05em"), n.setAttribute("rspace", "0.05em"), n;
} });
var _l = (r15, e) => {
  var t = hn(ae(r15.body, e), e), n = r15.label.slice(1), a = e.sizeMultiplier, i, l, m = bt(r15.body);
  if (n === "sout") i = A(["stretchy", "sout"]), i.height = e.fontMetrics().defaultRuleThickness / a, l = -0.5 * e.fontMetrics().xHeight;
  else if (n === "phase") {
    var u = ve({ number: 0.6, unit: "pt" }, e), f = ve({ number: 0.35, unit: "ex" }, e), _ = e.havingBaseSizing();
    a = a / _.sizeMultiplier;
    var M = t.height + t.depth + u + f;
    t.style.paddingLeft = D(M / 2 + u);
    var S = Math.floor(1e3 * M * a), P = uo(S), R = new Je([new dt("phase", P)], { width: "400em", height: D(S / 1e3), viewBox: "0 0 400000 " + S, preserveAspectRatio: "xMinYMin slice" });
    i = $t(["hide-tail"], [R], e), i.style.height = D(M), l = t.depth + u + f;
  } else {
    /cancel/.test(n) ? m || t.classes.push("cancel-pad") : n === "angl" ? t.classes.push("anglpad") : t.classes.push("boxpad");
    var L, F, $ = 0;
    /box/.test(n) ? ($ = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness), L = e.fontMetrics().fboxsep + (n === "colorbox" ? 0 : $), F = L) : n === "angl" ? ($ = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), L = 4 * $, F = Math.max(0, 0.25 - t.depth)) : (L = m ? 0.2 : 0, F = L), i = Wo(t, n, L, F, e), /fbox|boxed|fcolorbox/.test(n) ? (i.style.borderStyle = "solid", i.style.borderWidth = D($)) : n === "angl" && $ !== 0.049 && (i.style.borderTopWidth = D($), i.style.borderRightWidth = D($)), l = t.depth + F, r15.backgroundColor && (i.style.backgroundColor = r15.backgroundColor, r15.borderColor && (i.style.borderColor = r15.borderColor));
  }
  var j;
  if (r15.backgroundColor) j = re({ positionType: "individualShift", children: [{ type: "elem", elem: i, shift: l }, { type: "elem", elem: t, shift: 0 }] });
  else {
    var K = /cancel|phase/.test(n) ? ["svg-align"] : [];
    j = re({ positionType: "individualShift", children: [{ type: "elem", elem: t, shift: 0 }, { type: "elem", elem: i, shift: l, wrapperClasses: K }] });
  }
  return /cancel/.test(n) && (j.height = t.height, j.depth = t.depth), /cancel/.test(n) && !m ? A(["mord", "cancel-lap"], [j], e) : A(["mord"], [j], e);
}, yl = (r15, e) => {
  var t, n = new T(r15.label.includes("colorbox") ? "mpadded" : "menclose", [ce(r15.body, e)]);
  switch (r15.label) {
    case "\\cancel":
      n.setAttribute("notation", "updiagonalstrike");
      break;
    case "\\bcancel":
      n.setAttribute("notation", "downdiagonalstrike");
      break;
    case "\\phase":
      n.setAttribute("notation", "phasorangle");
      break;
    case "\\sout":
      n.setAttribute("notation", "horizontalstrike");
      break;
    case "\\fbox":
      n.setAttribute("notation", "box");
      break;
    case "\\angl":
      n.setAttribute("notation", "actuarial");
      break;
    case "\\fcolorbox":
    case "\\colorbox":
      if (t = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, n.setAttribute("width", "+" + 2 * t + "pt"), n.setAttribute("height", "+" + 2 * t + "pt"), n.setAttribute("lspace", t + "pt"), n.setAttribute("voffset", t + "pt"), r15.label === "\\fcolorbox") {
        var a = Math.max(e.fontMetrics().fboxrule, e.minRuleThickness);
        n.setAttribute("style", "border: " + D(a) + " solid " + r15.borderColor);
      }
      break;
    case "\\xcancel":
      n.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
      break;
  }
  return r15.backgroundColor && n.setAttribute("mathbackground", r15.backgroundColor), n;
};
B({ type: "enclose", names: ["\\colorbox"], numArgs: 2, allowedInText: true, argTypes: ["color", "hbox"], handler(r15, e, t) {
  var { parser: n, funcName: a } = r15, i = Y(e[0], "color-token").color, l = e[1];
  return { type: "enclose", mode: n.mode, label: a, backgroundColor: i, body: l };
}, htmlBuilder: _l, mathmlBuilder: yl });
B({ type: "enclose", names: ["\\fcolorbox"], numArgs: 3, allowedInText: true, argTypes: ["color", "color", "hbox"], handler(r15, e, t) {
  var { parser: n, funcName: a } = r15, i = Y(e[0], "color-token").color, l = Y(e[1], "color-token").color, m = e[2];
  return { type: "enclose", mode: n.mode, label: a, backgroundColor: l, borderColor: i, body: m };
} });
B({ type: "enclose", names: ["\\fbox"], numArgs: 1, argTypes: ["hbox"], allowedInText: true, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "enclose", mode: t.mode, label: "\\fbox", body: e[0] };
} });
B({ type: "enclose", names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"], numArgs: 1, handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "enclose", mode: t.mode, label: n, body: a };
} });
B({ type: "enclose", names: ["\\sout"], numArgs: 1, allowedInText: true, handler(r15, e) {
  var { parser: t, funcName: n } = r15;
  t.mode === "math" && t.settings.reportNonstrict("mathVsSout", "LaTeX's \\sout works only in text mode");
  var a = e[0];
  return { type: "enclose", mode: t.mode, label: n, body: a };
} });
B({ type: "enclose", names: ["\\angl"], numArgs: 1, argTypes: ["hbox"], allowedInText: false, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "enclose", mode: t.mode, label: "\\angl", body: e[0] };
} });
var ws = {};
function ut(r15) {
  for (var { type: e, names: t, props: n, handler: a, htmlBuilder: i, mathmlBuilder: l } = r15, m = { type: e, numArgs: n.numArgs || 0, allowedInText: false, numOptionalArgs: 0, handler: a }, u = 0; u < t.length; ++u) ws[t[u]] = m;
  i && (An[e] = i), l && (Tn[e] = l);
}
var Ms = {};
function g(r15, e) {
  Ms[r15] = e;
}
var Be = class r7 {
  constructor(e, t, n) {
    this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = t, this.end = n;
  }
  static range(e, t) {
    return t ? !e || !e.loc || !t.loc || e.loc.lexer !== t.loc.lexer ? null : new r7(e.loc.lexer, e.loc.start, t.loc.end) : e && e.loc;
  }
}, $e = class r8 {
  constructor(e, t) {
    this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = t;
  }
  range(e, t) {
    return new r8(t, Be.range(this, e));
  }
};
function Di(r15) {
  var e = [];
  r15.consumeSpaces();
  var t = r15.fetch().text;
  for (t === "\\relax" && (r15.consume(), r15.consumeSpaces(), t = r15.fetch().text); t === "\\hline" || t === "\\hdashline"; ) r15.consume(), e.push(t === "\\hdashline"), r15.consumeSpaces(), t = r15.fetch().text;
  return e;
}
var Or = (r15) => {
  var e = r15.parser.settings;
  if (!e.displayMode) throw new N("{" + r15.envName + "} can be used only in display mode.");
}, Cl = /* @__PURE__ */ new Set(["gather", "gather*"]);
function Ca(r15) {
  if (!r15.includes("ed")) return !r15.includes("*");
}
function jt(r15, e, t) {
  var { hskipBeforeAndAfter: n, addJot: a, cols: i, arraystretch: l, colSeparationType: m, autoTag: u, singleRow: f, emptySingleRow: _, maxNumCols: M, leqno: S } = e;
  if (r15.gullet.beginGroup(), f || r15.gullet.macros.set("\\cr", "\\\\\\relax"), !l) {
    var P = r15.gullet.expandMacroAsText("\\arraystretch");
    if (P == null) l = 1;
    else if (l = parseFloat(P), !l || l < 0) throw new N("Invalid \\arraystretch: " + P);
  }
  r15.gullet.beginGroup();
  var R = [], L = [R], F = [], $ = [], j = u != null ? [] : void 0;
  function K() {
    u && r15.gullet.macros.set("\\@eqnsw", "1", true);
  }
  function X() {
    j && (r15.gullet.macros.get("\\df@tag") ? (j.push(r15.subparse([new $e("\\df@tag")])), r15.gullet.macros.set("\\df@tag", void 0, true)) : j.push(!!u && r15.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (K(), $.push(Di(r15)); ; ) {
    var Z = r15.parseExpression(false, f ? "\\end" : "\\\\");
    r15.gullet.endGroup(), r15.gullet.beginGroup();
    var J = { type: "ordgroup", mode: r15.mode, body: Z };
    t && (J = { type: "styling", mode: r15.mode, style: t, resetFont: true, body: [J] }), R.push(J);
    var ee = r15.fetch().text;
    if (ee === "&") {
      if (M && R.length === M) {
        if (f || m) throw new N("Too many tab characters: &", r15.nextToken);
        r15.settings.reportNonstrict("textEnv", "Too few columns specified in the {array} column argument.");
      }
      r15.consume();
    } else if (ee === "\\end") {
      X(), R.length === 1 && J.type === "styling" && J.body.length === 1 && J.body[0].type === "ordgroup" && J.body[0].body.length === 0 && (L.length > 1 || !_) && L.pop(), $.length < L.length + 1 && $.push([]);
      break;
    } else if (ee === "\\\\") {
      r15.consume();
      var me = void 0;
      r15.gullet.future().text !== " " && (me = r15.parseSizeGroup(true)), F.push(me ? me.value : null), X(), $.push(Di(r15)), R = [], L.push(R), K();
    } else throw new N("Expected & or \\\\ or \\cr or \\end", r15.nextToken);
  }
  return r15.gullet.endGroup(), r15.gullet.endGroup(), { type: "array", mode: r15.mode, addJot: a, arraystretch: l, body: L, cols: i, rowGaps: F, hskipBeforeAndAfter: n, hLinesBeforeRow: $, colSeparationType: m, tags: j, leqno: S };
}
function wa(r15) {
  return r15.slice(0, 1) === "d" ? "display" : "text";
}
var pt = function(e, t) {
  var n, a, i = e.body.length, l = e.hLinesBeforeRow, m = 0, u = new Array(i), f = [], _ = Math.max(t.fontMetrics().arrayRuleWidth, t.minRuleThickness), M = 1 / t.fontMetrics().ptPerEm, S = 5 * M;
  if (e.colSeparationType && e.colSeparationType === "small") {
    var P = t.havingStyle(Q.SCRIPT).sizeMultiplier;
    S = 0.2778 * (P / t.sizeMultiplier);
  }
  var R = e.colSeparationType === "CD" ? ve({ number: 3, unit: "ex" }, t) : 12 * M, L = 3 * M, F = e.arraystretch * R, $ = 0.7 * F, j = 0.3 * F, K = 0;
  function X(Bn) {
    for (var qn = 0; qn < Bn.length; ++qn) qn > 0 && (K += 0.25), f.push({ pos: K, isDashed: Bn[qn] });
  }
  for (X(l[0]), n = 0; n < e.body.length; ++n) {
    var Z = e.body[n], J = $, ee = j;
    m < Z.length && (m = Z.length);
    var me = { cells: new Array(Z.length), height: 0, depth: 0, pos: 0 };
    for (a = 0; a < Z.length; ++a) {
      var te = ae(Z[a], t);
      ee < te.depth && (ee = te.depth), J < te.height && (J = te.height), me.cells[a] = te;
    }
    var Le = e.rowGaps[n], qe = 0;
    Le && (qe = ve(Le, t), qe > 0 && (qe += j, ee < qe && (ee = qe), qe = 0)), e.addJot && n < e.body.length - 1 && (ee += L), me.height = J, me.depth = ee, K += J, me.pos = K, K += ee + qe, u[n] = me, X(l[n + 1]);
  }
  var _e = K / 2 + t.fontMetrics().axisHeight, xn = e.cols || [], et = [], Ye, Ct, Xt = [];
  if (e.tags && e.tags.some((Bn) => Bn)) for (n = 0; n < i; ++n) {
    var Zt = u[n], Er = Zt.pos - _e, wt = e.tags[n], Mt = void 0;
    wt === true ? Mt = A(["eqn-num"], [], t) : wt === false ? Mt = A([], [], t) : Mt = A([], Se(wt, t, true), t), Mt.depth = Zt.depth, Mt.height = Zt.height, Xt.push({ type: "elem", elem: Mt, shift: Er });
  }
  for (a = 0, Ct = 0; a < m || Ct < xn.length; ++a, ++Ct) {
    for (var bn, Xe = xn[Ct], Rn = true; ((Pa = Xe) == null ? void 0 : Pa.type) === "separator"; ) {
      var Pa;
      if (Rn || (Ye = A(["arraycolsep"], []), Ye.style.width = D(t.fontMetrics().doubleRuleSep), et.push(Ye)), Xe.separator === "|" || Xe.separator === ":") {
        var $s = Xe.separator === "|" ? "solid" : "dashed", Jt = A(["vertical-separator"], [], t);
        Jt.style.height = D(K), Jt.style.borderRightWidth = D(_), Jt.style.borderRightStyle = $s, Jt.style.margin = "0 " + D(-_ / 2);
        var Ea = K - _e;
        Ea && (Jt.style.verticalAlign = D(-Ea)), et.push(Jt);
      } else throw new N("Invalid separator type: " + Xe.separator);
      Ct++, Xe = xn[Ct], Rn = false;
    }
    if (!(a >= m)) {
      var en = void 0;
      if (a > 0 || e.hskipBeforeAndAfter) {
        var Ia, Aa;
        en = (Ia = (Aa = Xe) == null ? void 0 : Aa.pregap) != null ? Ia : S, en !== 0 && (Ye = A(["arraycolsep"], []), Ye.style.width = D(en), et.push(Ye));
      }
      var Ta = [];
      for (n = 0; n < i; ++n) {
        var Ln = u[n], zn = Ln.cells[a];
        if (zn) {
          var Hs = Ln.pos - _e;
          zn.depth = Ln.depth, zn.height = Ln.height, Ta.push({ type: "elem", elem: zn, shift: Hs });
        }
      }
      var js = re({ positionType: "individualShift", children: Ta }), Vs = A(["col-align-" + (((bn = Xe) == null ? void 0 : bn.align) || "c")], [js]);
      if (et.push(Vs), a < m - 1 || e.hskipBeforeAndAfter) {
        var Na, Da;
        en = (Na = (Da = Xe) == null ? void 0 : Da.postgap) != null ? Na : S, en !== 0 && (Ye = A(["arraycolsep"], []), Ye.style.width = D(en), et.push(Ye));
      }
    }
  }
  var Fn = A(["mtable"], et);
  if (f.length > 0) {
    for (var Us = pn("hline", t, _), Qs = pn("hdashline", t, _), Ir = [{ type: "elem", elem: Fn, shift: 0 }]; f.length > 0; ) {
      var Ra = f.pop(), La = Ra.pos - _e;
      Ra.isDashed ? Ir.push({ type: "elem", elem: Qs, shift: La }) : Ir.push({ type: "elem", elem: Us, shift: La });
    }
    Fn = re({ positionType: "individualShift", children: Ir });
  }
  if (Xt.length === 0) return A(["mord"], [Fn], t);
  var Ks = re({ positionType: "individualShift", children: Xt }), Ws = A(["tag"], [Ks], t);
  return yt([Fn, Ws]);
}, wl = { c: "center ", l: "left ", r: "right " }, ht = function(e, t) {
  for (var n = [], a = new T("mtd", [], ["mtr-glue"]), i = new T("mtd", [], ["mml-eqn-num"]), l = 0; l < e.body.length; l++) {
    for (var m = e.body[l], u = [], f = 0; f < m.length; f++) u.push(new T("mtd", [ce(m[f], t)]));
    e.tags && e.tags[l] && (u.unshift(a), u.push(a), e.leqno ? u.unshift(i) : u.push(i)), n.push(new T("mtr", u));
  }
  var _ = new T("mtable", n), M = e.arraystretch === 0.5 ? 0.1 : 0.16 + e.arraystretch - 1 + (e.addJot ? 0.09 : 0);
  _.setAttribute("rowspacing", D(M));
  var S = "", P = "";
  if (e.cols && e.cols.length > 0) {
    var R = e.cols, L = "", F = false, $ = 0, j = R.length;
    R[0].type === "separator" && (S += "top ", $ = 1), R[R.length - 1].type === "separator" && (S += "bottom ", j -= 1);
    for (var K = $; K < j; K++) {
      var X = R[K];
      X.type === "align" ? (P += wl[X.align], F && (L += "none "), F = true) : X.type === "separator" && F && (L += X.separator === "|" ? "solid " : "dashed ", F = false);
    }
    _.setAttribute("columnalign", P.trim()), /[sd]/.test(L) && _.setAttribute("columnlines", L.trim());
  }
  if (e.colSeparationType === "align") {
    for (var Z = e.cols || [], J = "", ee = 1; ee < Z.length; ee++) J += ee % 2 ? "0em " : "1em ";
    _.setAttribute("columnspacing", J.trim());
  } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? _.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? _.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? _.setAttribute("columnspacing", "0.5em") : _.setAttribute("columnspacing", "1em");
  var me = "", te = e.hLinesBeforeRow;
  S += te[0].length > 0 ? "left " : "", S += te[te.length - 1].length > 0 ? "right " : "";
  for (var Le = 1; Le < te.length - 1; Le++) me += te[Le].length === 0 ? "none " : te[Le][0] ? "dashed " : "solid ";
  return /[sd]/.test(me) && _.setAttribute("rowlines", me.trim()), S !== "" && (_ = new T("menclose", [_]), _.setAttribute("notation", S.trim())), e.arraystretch && e.arraystretch < 1 && (_ = new T("mstyle", [_]), _.setAttribute("scriptlevel", "1")), _;
}, Ss = function(e, t) {
  e.envName.includes("ed") || Or(e);
  var n = [], a = e.envName === "split", i = jt(e.parser, { cols: n, addJot: true, autoTag: a ? void 0 : Ca(e.envName), emptySingleRow: true, colSeparationType: e.envName.includes("at") ? "alignat" : "align", maxNumCols: a ? 2 : void 0, leqno: e.parser.settings.leqno }, "display"), l = 0, m = 0, u = { type: "ordgroup", mode: e.mode, body: [] };
  if (t[0] && t[0].type === "ordgroup") {
    for (var f = "", _ = 0; _ < t[0].body.length; _++) {
      var M = Y(t[0].body[_], "textord");
      f += M.text;
    }
    l = Number(f), m = l * 2;
  }
  var S = !m;
  i.body.forEach(function(F) {
    for (var $ = 1; $ < F.length; $ += 2) {
      var j = Y(F[$], "styling"), K = Y(j.body[0], "ordgroup");
      K.body.unshift(u);
    }
    if (S) m < F.length && (m = F.length);
    else {
      var X = F.length / 2;
      if (l < X) throw new N("Too many math in a row: " + ("expected " + l + ", but got " + X), F[0]);
    }
  });
  for (var P = 0; P < m; ++P) {
    var R = "r", L = 0;
    P % 2 === 1 ? R = "l" : P > 0 && S && (L = 1), n[P] = { type: "align", align: R, pregap: L, postgap: 0 };
  }
  return i.colSeparationType = S ? "align" : "alignat", i;
};
ut({ type: "array", names: ["array", "darray"], props: { numArgs: 1 }, handler(r15, e) {
  var t = Mr(e[0]), n = t ? [e[0]] : Y(e[0], "ordgroup").body, a = n.map(function(l) {
    var m = wr(l), u = m.text;
    if ("lcr".includes(u)) return { type: "align", align: u };
    if (u === "|") return { type: "separator", separator: "|" };
    if (u === ":") return { type: "separator", separator: ":" };
    throw new N("Unknown column alignment: " + u, l);
  }), i = { cols: a, hskipBeforeAndAfter: true, maxNumCols: a.length };
  return jt(r15.parser, i, wa(r15.envName));
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"], props: { numArgs: 0 }, handler(r15) {
  var e = { matrix: null, pmatrix: ["(", ")"], bmatrix: ["[", "]"], Bmatrix: ["\\{", "\\}"], vmatrix: ["|", "|"], Vmatrix: ["\\Vert", "\\Vert"] }[r15.envName.replace("*", "")], t = "c", n = { hskipBeforeAndAfter: false, cols: [{ type: "align", align: t }] };
  if (r15.envName.charAt(r15.envName.length - 1) === "*") {
    var a = r15.parser;
    if (a.consumeSpaces(), a.fetch().text === "[") {
      if (a.consume(), a.consumeSpaces(), t = a.fetch().text, !"lcr".includes(t)) throw new N("Expected l or c or r", a.nextToken);
      a.consume(), a.consumeSpaces(), a.expect("]"), a.consume(), n.cols = [{ type: "align", align: t }];
    }
  }
  var i = jt(r15.parser, n, wa(r15.envName)), l = Math.max(0, ...i.body.map((m) => m.length));
  return i.cols = new Array(l).fill({ type: "align", align: t }), e ? { type: "leftright", mode: r15.mode, body: [i], left: e[0], right: e[1], rightColor: void 0 } : i;
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["smallmatrix"], props: { numArgs: 0 }, handler(r15) {
  var e = { arraystretch: 0.5 }, t = jt(r15.parser, e, "script");
  return t.colSeparationType = "small", t;
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["subarray"], props: { numArgs: 1 }, handler(r15, e) {
  var t = Mr(e[0]), n = t ? [e[0]] : Y(e[0], "ordgroup").body, a = n.map(function(m) {
    var u = wr(m), f = u.text;
    if ("lc".includes(f)) return { type: "align", align: f };
    throw new N("Unknown column alignment: " + f, m);
  });
  if (a.length > 1) throw new N("{subarray} can contain only one column");
  var i = { cols: a, hskipBeforeAndAfter: false, arraystretch: 0.5 }, l = jt(r15.parser, i, "script");
  if (l.body.length > 0 && l.body[0].length > 1) throw new N("{subarray} can contain only one column");
  return l;
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["cases", "dcases", "rcases", "drcases"], props: { numArgs: 0 }, handler(r15) {
  var e = { arraystretch: 1.2, cols: [{ type: "align", align: "l", pregap: 0, postgap: 1 }, { type: "align", align: "l", pregap: 0, postgap: 0 }] }, t = jt(r15.parser, e, wa(r15.envName));
  return { type: "leftright", mode: r15.mode, body: [t], left: r15.envName.includes("r") ? "." : "\\{", right: r15.envName.includes("r") ? "\\}" : ".", rightColor: void 0 };
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["align", "align*", "aligned", "split"], props: { numArgs: 0 }, handler: Ss, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["gathered", "gather", "gather*"], props: { numArgs: 0 }, handler(r15) {
  Cl.has(r15.envName) && Or(r15);
  var e = { cols: [{ type: "align", align: "c" }], addJot: true, colSeparationType: "gather", autoTag: Ca(r15.envName), emptySingleRow: true, leqno: r15.parser.settings.leqno };
  return jt(r15.parser, e, "display");
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["alignat", "alignat*", "alignedat"], props: { numArgs: 1 }, handler: Ss, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["equation", "equation*"], props: { numArgs: 0 }, handler(r15) {
  Or(r15);
  var e = { autoTag: Ca(r15.envName), emptySingleRow: true, singleRow: true, maxNumCols: 1, leqno: r15.parser.settings.leqno };
  return jt(r15.parser, e, "display");
}, htmlBuilder: pt, mathmlBuilder: ht });
ut({ type: "array", names: ["CD"], props: { numArgs: 0 }, handler(r15) {
  return Or(r15), sl(r15.parser);
}, htmlBuilder: pt, mathmlBuilder: ht });
g("\\nonumber", "\\gdef\\@eqnsw{0}");
g("\\notag", "\\nonumber");
B({ type: "text", names: ["\\hline", "\\hdashline"], numArgs: 0, allowedInText: true, allowedInMath: true, handler(r15, e) {
  throw new N(r15.funcName + " valid only within array environment");
} });
var Ri = ws;
B({ type: "environment", names: ["\\begin", "\\end"], numArgs: 1, argTypes: ["text"], handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = e[0];
  if (a.type !== "ordgroup") throw new N("Invalid environment name", a);
  for (var i = "", l = 0; l < a.body.length; ++l) i += Y(a.body[l], "textord").text;
  if (n === "\\begin") {
    if (!Ri.hasOwnProperty(i)) throw new N("No such environment: " + i, a);
    var m = Ri[i], { args: u, optArgs: f } = t.parseArguments("\\begin{" + i + "}", m), _ = { mode: t.mode, envName: i, parser: t }, M = m.handler(_, u, f);
    t.expect("\\end", false);
    var S = t.nextToken, P = Y(t.parseFunction(), "environment");
    if (P.name !== i) throw new N("Mismatch: \\begin{" + i + "} matched by \\end{" + P.name + "}", S);
    return M;
  }
  return { type: "environment", mode: t.mode, name: i, nameGroup: a };
} });
var Ml = (r15, e) => {
  var t = r15.font, n = e.withFont(t);
  return ae(r15.body, n);
}, Sl = (r15, e) => {
  var t = r15.font, n = e.withFont(t);
  return ce(r15.body, n);
}, Li = { "\\Bbb": "\\mathbb", "\\bold": "\\mathbf", "\\frak": "\\mathfrak" };
B({ type: "font", names: ["\\mathrm", "\\mathit", "\\mathbf", "\\mathnormal", "\\mathsfit", "\\mathbb", "\\mathcal", "\\mathfrak", "\\mathscr", "\\mathsf", "\\mathtt", "\\Bbb", "\\bold", "\\frak"], numArgs: 1, allowedInArgument: true, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = gr(e[0]), i = n in Li ? Li[n] : n;
  return { type: "font", mode: t.mode, font: i.slice(1), body: a };
}, htmlBuilder: Ml, mathmlBuilder: Sl });
B({ type: "mclass", names: ["\\boldsymbol", "\\bm"], numArgs: 1, handler: (r15, e) => {
  var { parser: t } = r15, n = e[0];
  return { type: "mclass", mode: t.mode, mclass: Sr(n), body: [{ type: "font", mode: t.mode, font: "boldsymbol", body: n }], isCharacterBox: bt(n) };
} });
B({ type: "font", names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"], numArgs: 0, allowedInText: true, handler: (r15, e) => {
  var { parser: t, funcName: n, breakOnTokenText: a } = r15, { mode: i } = t, l = t.parseExpression(true, a);
  return { type: "font", mode: i, font: "math" + n.slice(1), body: { type: "ordgroup", mode: t.mode, body: l } };
} });
var kl = (r15, e) => {
  var t = e.style, n = t.fracNum(), a = t.fracDen(), i;
  i = e.havingStyle(n);
  var l = ae(r15.numer, i, e);
  if (r15.continued) {
    var m = 8.5 / e.fontMetrics().ptPerEm, u = 3.5 / e.fontMetrics().ptPerEm;
    l.height = l.height < m ? m : l.height, l.depth = l.depth < u ? u : l.depth;
  }
  i = e.havingStyle(a);
  var f = ae(r15.denom, i, e), _, M, S;
  r15.hasBarLine ? (r15.barSize ? (M = ve(r15.barSize, e), _ = pn("frac-line", e, M)) : _ = pn("frac-line", e), M = _.height, S = _.height) : (_ = null, M = 0, S = e.fontMetrics().defaultRuleThickness);
  var P, R, L;
  t.size === Q.DISPLAY.size ? (P = e.fontMetrics().num1, M > 0 ? R = 3 * S : R = 7 * S, L = e.fontMetrics().denom1) : (M > 0 ? (P = e.fontMetrics().num2, R = S) : (P = e.fontMetrics().num3, R = 3 * S), L = e.fontMetrics().denom2);
  var F;
  if (_) {
    var j = e.fontMetrics().axisHeight;
    P - l.depth - (j + 0.5 * M) < R && (P += R - (P - l.depth - (j + 0.5 * M))), j - 0.5 * M - (f.height - L) < R && (L += R - (j - 0.5 * M - (f.height - L)));
    var K = -(j - 0.5 * M);
    F = re({ positionType: "individualShift", children: [{ type: "elem", elem: f, shift: L }, { type: "elem", elem: _, shift: K }, { type: "elem", elem: l, shift: -P }] });
  } else {
    var $ = P - l.depth - (f.height - L);
    $ < R && (P += 0.5 * (R - $), L += 0.5 * (R - $)), F = re({ positionType: "individualShift", children: [{ type: "elem", elem: f, shift: L }, { type: "elem", elem: l, shift: -P }] });
  }
  i = e.havingStyle(t), F.height *= i.sizeMultiplier / e.sizeMultiplier, F.depth *= i.sizeMultiplier / e.sizeMultiplier;
  var X;
  t.size === Q.DISPLAY.size ? X = e.fontMetrics().delim1 : t.size === Q.SCRIPTSCRIPT.size ? X = e.havingStyle(Q.SCRIPT).fontMetrics().delim2 : X = e.fontMetrics().delim2;
  var Z, J;
  return r15.leftDelim == null ? Z = Nn(e, ["mopen"]) : Z = ma(r15.leftDelim, X, true, e.havingStyle(t), r15.mode, ["mopen"]), r15.continued ? J = A([]) : r15.rightDelim == null ? J = Nn(e, ["mclose"]) : J = ma(r15.rightDelim, X, true, e.havingStyle(t), r15.mode, ["mclose"]), A(["mord"].concat(i.sizingClasses(e)), [Z, A(["mfrac"], [F]), J], e);
}, Ol = (r15, e) => {
  var t = new T("mfrac", [ce(r15.numer, e), ce(r15.denom, e)]);
  if (!r15.hasBarLine) t.setAttribute("linethickness", "0px");
  else if (r15.barSize) {
    var n = ve(r15.barSize, e);
    t.setAttribute("linethickness", D(n));
  }
  if (r15.leftDelim != null || r15.rightDelim != null) {
    var a = [];
    if (r15.leftDelim != null) {
      var i = new T("mo", [new be(r15.leftDelim.replace("\\", ""))]);
      i.setAttribute("fence", "true"), a.push(i);
    }
    if (a.push(t), r15.rightDelim != null) {
      var l = new T("mo", [new be(r15.rightDelim.replace("\\", ""))]);
      l.setAttribute("fence", "true"), a.push(l);
    }
    return ba(a);
  }
  return t;
}, ks = (r15, e) => {
  if (!e) return r15;
  var t = { type: "styling", mode: r15.mode, style: e, body: [r15] };
  return t;
};
B({ type: "genfrac", names: ["\\cfrac", "\\dfrac", "\\frac", "\\tfrac", "\\dbinom", "\\binom", "\\tbinom", "\\\\atopfrac", "\\\\bracefrac", "\\\\brackfrac"], numArgs: 2, allowedInArgument: true, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = e[0], i = e[1], l, m = null, u = null;
  switch (n) {
    case "\\cfrac":
    case "\\dfrac":
    case "\\frac":
    case "\\tfrac":
      l = true;
      break;
    case "\\\\atopfrac":
      l = false;
      break;
    case "\\dbinom":
    case "\\binom":
    case "\\tbinom":
      l = false, m = "(", u = ")";
      break;
    case "\\\\bracefrac":
      l = false, m = "\\{", u = "\\}";
      break;
    case "\\\\brackfrac":
      l = false, m = "[", u = "]";
      break;
    default:
      throw new Error("Unrecognized genfrac command");
  }
  var f = n === "\\cfrac", _ = null;
  return f || n.startsWith("\\d") ? _ = "display" : n.startsWith("\\t") && (_ = "text"), ks({ type: "genfrac", mode: t.mode, numer: a, denom: i, continued: f, hasBarLine: l, leftDelim: m, rightDelim: u, barSize: null }, _);
}, htmlBuilder: kl, mathmlBuilder: Ol });
B({ type: "infix", names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"], numArgs: 0, infix: true, handler(r15) {
  var { parser: e, funcName: t, token: n } = r15, a;
  switch (t) {
    case "\\over":
      a = "\\frac";
      break;
    case "\\choose":
      a = "\\binom";
      break;
    case "\\atop":
      a = "\\\\atopfrac";
      break;
    case "\\brace":
      a = "\\\\bracefrac";
      break;
    case "\\brack":
      a = "\\\\brackfrac";
      break;
    default:
      throw new Error("Unrecognized infix genfrac command");
  }
  return { type: "infix", mode: e.mode, replaceWith: a, token: n };
} });
var zi = ["display", "text", "script", "scriptscript"], Fi = function(e) {
  var t = null;
  return e.length > 0 && (t = e, t = t === "." ? null : t), t;
};
B({ type: "genfrac", names: ["\\genfrac"], numArgs: 6, allowedInArgument: true, argTypes: ["math", "math", "size", "text", "math", "math"], handler(r15, e) {
  var { parser: t } = r15, n = e[4], a = e[5], i = gr(e[0]), l = i.type === "atom" && i.family === "open" ? Fi(i.text) : null, m = gr(e[1]), u = m.type === "atom" && m.family === "close" ? Fi(m.text) : null, f = Y(e[2], "size"), _, M = null;
  f.isBlank ? _ = true : (M = f.value, _ = M.number > 0);
  var S = null, P = e[3];
  if (P.type === "ordgroup") {
    if (P.body.length > 0) {
      var R = Y(P.body[0], "textord");
      S = zi[Number(R.text)];
    }
  } else P = Y(P, "textord"), S = zi[Number(P.text)];
  return ks({ type: "genfrac", mode: t.mode, numer: n, denom: a, continued: false, hasBarLine: _, barSize: M, leftDelim: l, rightDelim: u }, S);
} });
B({ type: "infix", names: ["\\above"], numArgs: 1, argTypes: ["size"], infix: true, handler(r15, e) {
  var { parser: t, funcName: n, token: a } = r15;
  return { type: "infix", mode: t.mode, replaceWith: "\\\\abovefrac", size: Y(e[0], "size").value, token: a };
} });
B({ type: "genfrac", names: ["\\\\abovefrac"], numArgs: 3, argTypes: ["math", "size", "math"], handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = e[0], i = Y(e[1], "infix").size;
  if (!i) throw new Error("\\\\abovefrac expected size, but got " + String(i));
  var l = e[2], m = i.number > 0;
  return { type: "genfrac", mode: t.mode, numer: a, denom: l, continued: false, hasBarLine: m, barSize: i, leftDelim: null, rightDelim: null };
} });
var Os = (r15, e) => {
  var t = e.style, n, a;
  r15.type === "supsub" ? (n = r15.sup ? ae(r15.sup, e.havingStyle(t.sup()), e) : ae(r15.sub, e.havingStyle(t.sub()), e), a = Y(r15.base, "horizBrace")) : a = Y(r15, "horizBrace");
  var i = ae(a.base, e.havingBaseStyle(Q.DISPLAY)), l = Cr(a, e), m;
  if (a.isOver ? m = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: i }, { type: "kern", size: 0.1 }, { type: "elem", elem: l, wrapperClasses: ["svg-align"] }] }) : m = re({ positionType: "bottom", positionData: i.depth + 0.1 + l.height, children: [{ type: "elem", elem: l, wrapperClasses: ["svg-align"] }, { type: "kern", size: 0.1 }, { type: "elem", elem: i }] }), n) {
    var u = A(["minner", a.isOver ? "mover" : "munder"], [m], e);
    a.isOver ? m = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: u }, { type: "kern", size: 0.2 }, { type: "elem", elem: n }] }) : m = re({ positionType: "bottom", positionData: u.depth + 0.2 + n.height + n.depth, children: [{ type: "elem", elem: n }, { type: "kern", size: 0.2 }, { type: "elem", elem: u }] });
  }
  return A(["minner", a.isOver ? "mover" : "munder"], [m], e);
}, Pl = (r15, e) => {
  var t = yr(r15.label);
  return new T(r15.isOver ? "mover" : "munder", [ce(r15.base, e), t]);
};
B({ type: "horizBrace", names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"], numArgs: 1, handler(r15, e) {
  var { parser: t, funcName: n } = r15;
  return { type: "horizBrace", mode: t.mode, label: n, isOver: n.includes("\\over"), base: e[0] };
}, htmlBuilder: Os, mathmlBuilder: Pl });
B({ type: "href", names: ["\\href"], numArgs: 2, argTypes: ["url", "original"], allowedInText: true, handler: (r15, e) => {
  var { parser: t } = r15, n = e[1], a = Y(e[0], "url").url;
  return t.settings.isTrusted({ command: "\\href", url: a }) ? { type: "href", mode: t.mode, href: a, body: Ce(n) } : t.formatUnsupportedCmd("\\href");
}, htmlBuilder: (r15, e) => {
  var t = Se(r15.body, e, false);
  return Ao(r15.href, [], t, e);
}, mathmlBuilder: (r15, e) => {
  var t = Ht(r15.body, e);
  return t instanceof T || (t = new T("mrow", [t])), t.setAttribute("href", r15.href), t;
} });
B({ type: "href", names: ["\\url"], numArgs: 1, argTypes: ["url"], allowedInText: true, handler: (r15, e) => {
  var { parser: t } = r15, n = Y(e[0], "url").url;
  if (!t.settings.isTrusted({ command: "\\url", url: n })) return t.formatUnsupportedCmd("\\url");
  for (var a = [], i = 0; i < n.length; i++) {
    var l = n[i];
    l === "~" && (l = "\\textasciitilde"), a.push({ type: "textord", mode: "text", text: l });
  }
  var m = { type: "text", mode: t.mode, font: "\\texttt", body: a };
  return { type: "href", mode: t.mode, href: n, body: Ce(m) };
} });
B({ type: "hbox", names: ["\\hbox"], numArgs: 1, argTypes: ["text"], allowedInText: true, primitive: true, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "hbox", mode: t.mode, body: Ce(e[0]) };
}, htmlBuilder(r15, e) {
  var t = Se(r15.body, e.withFont(""), false);
  return yt(t);
}, mathmlBuilder(r15, e) {
  return new T("mrow", je(r15.body, e.withFont("")));
} });
B({ type: "html", names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"], numArgs: 2, argTypes: ["raw", "original"], allowedInText: true, handler: (r15, e) => {
  var { parser: t, funcName: n, token: a } = r15, i = Y(e[0], "raw").string, l = e[1];
  t.settings.strict && t.settings.reportNonstrict("htmlExtension", "HTML extension is disabled on strict mode");
  var m, u = {};
  switch (n) {
    case "\\htmlClass":
      u.class = i, m = { command: "\\htmlClass", class: i };
      break;
    case "\\htmlId":
      u.id = i, m = { command: "\\htmlId", id: i };
      break;
    case "\\htmlStyle":
      u.style = i, m = { command: "\\htmlStyle", style: i };
      break;
    case "\\htmlData": {
      for (var f = i.split(","), _ = 0; _ < f.length; _++) {
        var M = f[_], S = M.indexOf("=");
        if (S < 0) throw new N("\\htmlData key/value '" + M + "' missing equals sign");
        var P = M.slice(0, S), R = M.slice(S + 1);
        u["data-" + P.trim()] = R;
      }
      m = { command: "\\htmlData", attributes: u };
      break;
    }
    default:
      throw new Error("Unrecognized html command");
  }
  return t.settings.isTrusted(m) ? { type: "html", mode: t.mode, attributes: u, body: Ce(l) } : t.formatUnsupportedCmd(n);
}, htmlBuilder: (r15, e) => {
  var t = Se(r15.body, e, false), n = ["enclosing"];
  r15.attributes.class && n.push(...r15.attributes.class.trim().split(/\s+/));
  var a = A(n, t, e);
  for (var i in r15.attributes) i !== "class" && r15.attributes.hasOwnProperty(i) && a.setAttribute(i, r15.attributes[i]);
  return a;
}, mathmlBuilder: (r15, e) => Ht(r15.body, e) });
B({ type: "htmlmathml", names: ["\\html@mathml"], numArgs: 2, allowedInArgument: true, allowedInText: true, handler: (r15, e) => {
  var { parser: t } = r15;
  return { type: "htmlmathml", mode: t.mode, html: Ce(e[0]), mathml: Ce(e[1]) };
}, htmlBuilder: (r15, e) => {
  var t = Se(r15.html, e, false);
  return yt(t);
}, mathmlBuilder: (r15, e) => Ht(r15.mathml, e) });
var Hr = function(e) {
  if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return { number: +e, unit: "bp" };
  var t = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
  if (!t) throw new N("Invalid size: '" + e + "' in \\includegraphics");
  var n = { number: +(t[1] + t[2]), unit: t[3] };
  if (!Xi(n)) throw new N("Invalid unit: '" + n.unit + "' in \\includegraphics.");
  return n;
};
B({ type: "includegraphics", names: ["\\includegraphics"], numArgs: 1, numOptionalArgs: 1, argTypes: ["raw", "url"], allowedInText: false, handler: (r15, e, t) => {
  var { parser: n } = r15, a = { number: 0, unit: "em" }, i = { number: 0.9, unit: "em" }, l = { number: 0, unit: "em" }, m = "";
  if (t[0]) for (var u = Y(t[0], "raw").string, f = u.split(","), _ = 0; _ < f.length; _++) {
    var M = f[_].split("=");
    if (M.length === 2) {
      var S = M[1].trim();
      switch (M[0].trim()) {
        case "alt":
          m = S;
          break;
        case "width":
          a = Hr(S);
          break;
        case "height":
          i = Hr(S);
          break;
        case "totalheight":
          l = Hr(S);
          break;
        default:
          throw new N("Invalid key: '" + M[0] + "' in \\includegraphics.");
      }
    }
  }
  var P = Y(e[0], "url").url;
  return m === "" && (m = P, m = m.replace(/^.*[\\/]/, ""), m = m.substring(0, m.lastIndexOf("."))), n.settings.isTrusted({ command: "\\includegraphics", url: P }) ? { type: "includegraphics", mode: n.mode, alt: m, width: a, height: i, totalheight: l, src: P } : n.formatUnsupportedCmd("\\includegraphics");
}, htmlBuilder: (r15, e) => {
  var t = ve(r15.height, e), n = 0;
  r15.totalheight.number > 0 && (n = ve(r15.totalheight, e) - t);
  var a = 0;
  r15.width.number > 0 && (a = ve(r15.width, e));
  var i = { height: D(t + n) };
  a > 0 && (i.width = D(a)), n > 0 && (i.verticalAlign = D(-n));
  var l = new Yr(r15.src, r15.alt, i);
  return l.height = t, l.depth = n, l;
}, mathmlBuilder: (r15, e) => {
  var t = new T("mglyph", []);
  t.setAttribute("alt", r15.alt);
  var n = ve(r15.height, e), a = 0;
  if (r15.totalheight.number > 0 && (a = ve(r15.totalheight, e) - n, t.setAttribute("valign", D(-a))), t.setAttribute("height", D(n + a)), r15.width.number > 0) {
    var i = ve(r15.width, e);
    t.setAttribute("width", D(i));
  }
  return t.setAttribute("src", r15.src), t;
} });
B({ type: "kern", names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"], numArgs: 1, argTypes: ["size"], primitive: true, allowedInText: true, handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = Y(e[0], "size");
  if (t.settings.strict) {
    var i = n[1] === "m", l = a.value.unit === "mu";
    i ? (l || t.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " supports only mu units, " + ("not " + a.value.unit + " units")), t.mode !== "math" && t.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " works only in math mode")) : l && t.settings.reportNonstrict("mathVsTextUnits", "LaTeX's " + n + " doesn't support mu units");
  }
  return { type: "kern", mode: t.mode, dimension: a.value };
}, htmlBuilder(r15, e) {
  return rs(r15.dimension, e);
}, mathmlBuilder(r15, e) {
  var t = ve(r15.dimension, e);
  return new fr(t);
} });
B({ type: "lap", names: ["\\mathllap", "\\mathrlap", "\\mathclap"], numArgs: 1, allowedInText: true, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "lap", mode: t.mode, alignment: n.slice(5), body: a };
}, htmlBuilder: (r15, e) => {
  var t;
  r15.alignment === "clap" ? (t = A([], [ae(r15.body, e)]), t = A(["inner"], [t], e)) : t = A(["inner"], [ae(r15.body, e)]);
  var n = A(["fix"], []), a = A([r15.alignment], [t, n], e), i = A(["strut"]);
  return i.style.height = D(a.height + a.depth), a.depth && (i.style.verticalAlign = D(-a.depth)), a.children.unshift(i), a = A(["thinbox"], [a], e), A(["mord", "vbox"], [a], e);
}, mathmlBuilder: (r15, e) => {
  var t = new T("mpadded", [ce(r15.body, e)]);
  if (r15.alignment !== "rlap") {
    var n = r15.alignment === "llap" ? "-1" : "-0.5";
    t.setAttribute("lspace", n + "width");
  }
  return t.setAttribute("width", "0px"), t;
} });
B({ type: "styling", names: ["\\(", "$"], numArgs: 0, allowedInText: true, allowedInMath: false, handler(r15, e) {
  var { funcName: t, parser: n } = r15, a = n.mode;
  n.switchMode("math");
  var i = t === "\\(" ? "\\)" : "$", l = n.parseExpression(false, i);
  return n.expect(i), n.switchMode(a), { type: "styling", mode: n.mode, style: "text", resetFont: true, body: l };
} });
B({ type: "text", names: ["\\)", "\\]"], numArgs: 0, allowedInText: true, allowedInMath: false, handler(r15, e) {
  throw new N("Mismatched " + r15.funcName);
} });
var Bi = (r15, e) => {
  switch (e.style.size) {
    case Q.DISPLAY.size:
      return r15.display;
    case Q.TEXT.size:
      return r15.text;
    case Q.SCRIPT.size:
      return r15.script;
    case Q.SCRIPTSCRIPT.size:
      return r15.scriptscript;
    default:
      return r15.text;
  }
};
B({ type: "mathchoice", names: ["\\mathchoice"], numArgs: 4, primitive: true, handler: (r15, e) => {
  var { parser: t } = r15;
  return { type: "mathchoice", mode: t.mode, display: Ce(e[0]), text: Ce(e[1]), script: Ce(e[2]), scriptscript: Ce(e[3]) };
}, htmlBuilder: (r15, e) => {
  var t = Bi(r15, e), n = Se(t, e, false);
  return yt(n);
}, mathmlBuilder: (r15, e) => {
  var t = Bi(r15, e);
  return Ht(t, e);
} });
var Ps = (r15, e, t, n, a, i, l) => {
  r15 = A([], [r15]);
  var m = t && bt(t), u, f;
  if (e) {
    var _ = ae(e, n.havingStyle(a.sup()), n);
    f = { elem: _, kern: Math.max(n.fontMetrics().bigOpSpacing1, n.fontMetrics().bigOpSpacing3 - _.depth) };
  }
  if (t) {
    var M = ae(t, n.havingStyle(a.sub()), n);
    u = { elem: M, kern: Math.max(n.fontMetrics().bigOpSpacing2, n.fontMetrics().bigOpSpacing4 - M.height) };
  }
  var S;
  if (f && u) {
    var P = n.fontMetrics().bigOpSpacing5 + u.elem.height + u.elem.depth + u.kern + r15.depth + l;
    S = re({ positionType: "bottom", positionData: P, children: [{ type: "kern", size: n.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: u.elem, marginLeft: D(-i) }, { type: "kern", size: u.kern }, { type: "elem", elem: r15 }, { type: "kern", size: f.kern }, { type: "elem", elem: f.elem, marginLeft: D(i) }, { type: "kern", size: n.fontMetrics().bigOpSpacing5 }] });
  } else if (u) {
    var R = r15.height - l;
    S = re({ positionType: "top", positionData: R, children: [{ type: "kern", size: n.fontMetrics().bigOpSpacing5 }, { type: "elem", elem: u.elem, marginLeft: D(-i) }, { type: "kern", size: u.kern }, { type: "elem", elem: r15 }] });
  } else if (f) {
    var L = r15.depth + l;
    S = re({ positionType: "bottom", positionData: L, children: [{ type: "elem", elem: r15 }, { type: "kern", size: f.kern }, { type: "elem", elem: f.elem, marginLeft: D(i) }, { type: "kern", size: n.fontMetrics().bigOpSpacing5 }] });
  } else return r15;
  var F = [S];
  if (u && i !== 0 && !m) {
    var $ = A(["mspace"], [], n);
    $.style.marginRight = D(i), F.unshift($);
  }
  return A(["mop", "op-limits"], F, n);
}, Es = /* @__PURE__ */ new Set(["\\smallint"]), Is = (r15, e) => {
  var t, n, a = false, i;
  r15.type === "supsub" ? (t = r15.sup, n = r15.sub, i = Y(r15.base, "op"), a = true) : i = Y(r15, "op");
  var l = e.style, m = false;
  l.size === Q.DISPLAY.size && i.symbol && !Es.has(i.name) && (m = true);
  var u, f;
  if (i.symbol) {
    var _ = m ? "Size2-Regular" : "Size1-Regular", M = "";
    if ((i.name === "\\oiint" || i.name === "\\oiiint") && (M = i.name.slice(1), i.name = M === "oiint" ? "\\iint" : "\\iiint"), u = Te(i.name, _, "math", e, ["mop", "op-symbol", m ? "large-op" : "small-op"]), f = u.italic, M.length > 0) {
      var S = is(M + "Size" + (m ? "2" : "1"), e);
      u = re({ positionType: "individualShift", children: [{ type: "elem", elem: u, shift: 0 }, { type: "elem", elem: S, shift: m ? 0.08 : 0 }] }), i.name = "\\" + M, u.classes.unshift("mop"), u.italic = f;
    }
  } else if (i.body) {
    var P = Se(i.body, e, true);
    P.length === 1 && P[0] instanceof De ? (u = P[0], u.classes[0] = "mop") : u = A(["mop"], P, e);
  } else {
    for (var R = [], L = 1; L < i.name.length; L++) R.push(va(i.name[L], i.mode, e));
    u = A(["mop"], R, e);
  }
  var F = 0, $ = 0;
  if ((u instanceof De || i.name === "\\oiint" || i.name === "\\oiiint") && !i.suppressBaseShift) {
    var j;
    F = (u.height - u.depth) / 2 - e.fontMetrics().axisHeight, $ = (j = u.italic) != null ? j : 0;
  }
  return a ? Ps(u, t, n, e, l, $, F) : (F && (u.style.position = "relative", u.style.top = D(F)), u);
}, El = (r15, e) => {
  var t;
  if (r15.symbol) t = new T("mo", [We(r15.name, r15.mode)]), Es.has(r15.name) && t.setAttribute("largeop", "false");
  else if (r15.body) t = new T("mo", je(r15.body, e));
  else {
    t = new T("mi", [new be(r15.name.slice(1))]);
    var n = new T("mo", [We("\u2061", "text")]);
    r15.parentIsSupSub ? t = new T("mrow", [t, n]) : t = ls([t, n]);
  }
  return t;
}, Il = { "\u220F": "\\prod", "\u2210": "\\coprod", "\u2211": "\\sum", "\u22C0": "\\bigwedge", "\u22C1": "\\bigvee", "\u22C2": "\\bigcap", "\u22C3": "\\bigcup", "\u2A00": "\\bigodot", "\u2A01": "\\bigoplus", "\u2A02": "\\bigotimes", "\u2A04": "\\biguplus", "\u2A06": "\\bigsqcup" };
B({ type: "op", names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "\u220F", "\u2210", "\u2211", "\u22C0", "\u22C1", "\u22C2", "\u22C3", "\u2A00", "\u2A01", "\u2A02", "\u2A04", "\u2A06"], numArgs: 0, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = n;
  return a.length === 1 && (a = Il[a]), { type: "op", mode: t.mode, limits: true, parentIsSupSub: false, symbol: true, name: a };
}, htmlBuilder: Is, mathmlBuilder: El });
B({ type: "op", names: ["\\mathop"], numArgs: 1, primitive: true, handler: (r15, e) => {
  var { parser: t } = r15, n = e[0];
  return { type: "op", mode: t.mode, limits: false, parentIsSupSub: false, symbol: false, body: Ce(n) };
} });
var Al = { "\u222B": "\\int", "\u222C": "\\iint", "\u222D": "\\iiint", "\u222E": "\\oint", "\u222F": "\\oiint", "\u2230": "\\oiiint" };
B({ type: "op", names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"], numArgs: 0, handler(r15) {
  var { parser: e, funcName: t } = r15;
  return { type: "op", mode: e.mode, limits: false, parentIsSupSub: false, symbol: false, name: t };
} });
B({ type: "op", names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"], numArgs: 0, handler(r15) {
  var { parser: e, funcName: t } = r15;
  return { type: "op", mode: e.mode, limits: true, parentIsSupSub: false, symbol: false, name: t };
} });
B({ type: "op", names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "\u222B", "\u222C", "\u222D", "\u222E", "\u222F", "\u2230"], numArgs: 0, allowedInArgument: true, handler(r15) {
  var { parser: e, funcName: t } = r15, n = t;
  return n.length === 1 && (n = Al[n]), { type: "op", mode: e.mode, limits: false, parentIsSupSub: false, symbol: true, name: n };
} });
var As = (r15, e) => {
  var t, n, a = false, i;
  r15.type === "supsub" ? (t = r15.sup, n = r15.sub, i = Y(r15.base, "operatorname"), a = true) : i = Y(r15, "operatorname");
  var l;
  if (i.body.length > 0) {
    for (var m = i.body.map((M) => {
      var S = "text" in M ? M.text : void 0;
      return typeof S == "string" ? { type: "textord", mode: M.mode, text: S } : M;
    }), u = Se(m, e.withFont("mathrm"), true), f = 0; f < u.length; f++) {
      var _ = u[f];
      _ instanceof De && (_.text = _.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
    }
    l = A(["mop"], u, e);
  } else l = A(["mop"], [], e);
  return a ? Ps(l, t, n, e, e.style, 0, 0) : l;
}, Tl = (r15, e) => {
  for (var t = je(r15.body, e.withFont("mathrm")), n = true, a = 0; a < t.length; a++) {
    var i = t[a];
    if (!(i instanceof fr)) if (i instanceof T) switch (i.type) {
      case "mi":
      case "mn":
      case "mspace":
      case "mtext":
        break;
      case "mo": {
        var l = i.children[0];
        i.children.length === 1 && l instanceof be ? l.text = l.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : n = false;
        break;
      }
      default:
        n = false;
    }
    else n = false;
  }
  if (n) {
    var m = t.map((_) => _.toText()).join("");
    t = [new be(m)];
  }
  var u = new T("mi", t);
  u.setAttribute("mathvariant", "normal");
  var f = new T("mo", [We("\u2061", "text")]);
  return r15.parentIsSupSub ? new T("mrow", [u, f]) : ls([u, f]);
};
B({ type: "operatorname", names: ["\\operatorname@", "\\operatornamewithlimits"], numArgs: 1, handler: (r15, e) => {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "operatorname", mode: t.mode, body: Ce(a), alwaysHandleSupSub: n === "\\operatornamewithlimits", limits: false, parentIsSupSub: false };
}, htmlBuilder: As, mathmlBuilder: Tl });
g("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
Wt({ type: "ordgroup", htmlBuilder(r15, e) {
  return r15.semisimple ? yt(Se(r15.body, e, false)) : A(["mord"], Se(r15.body, e, true), e);
}, mathmlBuilder(r15, e) {
  return Ht(r15.body, e, true);
} });
B({ type: "overline", names: ["\\overline"], numArgs: 1, handler(r15, e) {
  var { parser: t } = r15, n = e[0];
  return { type: "overline", mode: t.mode, body: n };
}, htmlBuilder(r15, e) {
  var t = ae(r15.body, e.havingCrampedStyle()), n = pn("overline-line", e), a = e.fontMetrics().defaultRuleThickness, i = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: t }, { type: "kern", size: 3 * a }, { type: "elem", elem: n }, { type: "kern", size: a }] });
  return A(["mord", "overline"], [i], e);
}, mathmlBuilder(r15, e) {
  var t = new T("mo", [new be("\u203E")]);
  t.setAttribute("stretchy", "true");
  var n = new T("mover", [ce(r15.body, e), t]);
  return n.setAttribute("accent", "true"), n;
} });
B({ type: "phantom", names: ["\\phantom"], numArgs: 1, allowedInText: true, handler: (r15, e) => {
  var { parser: t } = r15, n = e[0];
  return { type: "phantom", mode: t.mode, body: Ce(n) };
}, htmlBuilder: (r15, e) => {
  var t = Se(r15.body, e.withPhantom(), false);
  return yt(t);
}, mathmlBuilder: (r15, e) => {
  var t = je(r15.body, e);
  return new T("mphantom", t);
} });
g("\\hphantom", "\\smash{\\phantom{#1}}");
B({ type: "vphantom", names: ["\\vphantom"], numArgs: 1, allowedInText: true, handler: (r15, e) => {
  var { parser: t } = r15, n = e[0];
  return { type: "vphantom", mode: t.mode, body: n };
}, htmlBuilder: (r15, e) => {
  var t = A(["inner"], [ae(r15.body, e.withPhantom())]), n = A(["fix"], []);
  return A(["mord", "rlap"], [t, n], e);
}, mathmlBuilder: (r15, e) => {
  var t = je(Ce(r15.body), e), n = new T("mphantom", t), a = new T("mpadded", [n]);
  return a.setAttribute("width", "0px"), a;
} });
B({ type: "raisebox", names: ["\\raisebox"], numArgs: 2, argTypes: ["size", "hbox"], allowedInText: true, handler(r15, e) {
  var { parser: t } = r15, n = Y(e[0], "size").value, a = e[1];
  return { type: "raisebox", mode: t.mode, dy: n, body: a };
}, htmlBuilder(r15, e) {
  var t = ae(r15.body, e), n = ve(r15.dy, e);
  return re({ positionType: "shift", positionData: -n, children: [{ type: "elem", elem: t }] });
}, mathmlBuilder(r15, e) {
  var t = new T("mpadded", [ce(r15.body, e)]), n = r15.dy.number + r15.dy.unit;
  return t.setAttribute("voffset", n), t;
} });
B({ type: "internal", names: ["\\relax"], numArgs: 0, allowedInText: true, allowedInArgument: true, handler(r15) {
  var { parser: e } = r15;
  return { type: "internal", mode: e.mode };
} });
B({ type: "rule", names: ["\\rule"], numArgs: 2, numOptionalArgs: 1, allowedInText: true, allowedInMath: true, argTypes: ["size", "size", "size"], handler(r15, e, t) {
  var { parser: n } = r15, a = t[0], i = Y(e[0], "size"), l = Y(e[1], "size");
  return { type: "rule", mode: n.mode, shift: a && Y(a, "size").value, width: i.value, height: l.value };
}, htmlBuilder(r15, e) {
  var t = A(["mord", "rule"], [], e), n = ve(r15.width, e), a = ve(r15.height, e), i = r15.shift ? ve(r15.shift, e) : 0;
  return t.style.borderRightWidth = D(n), t.style.borderTopWidth = D(a), t.style.bottom = D(i), t.width = n, t.height = a + i, t.depth = -i, t.maxFontSize = a * 1.125 * e.sizeMultiplier, t;
}, mathmlBuilder(r15, e) {
  var t = ve(r15.width, e), n = ve(r15.height, e), a = r15.shift ? ve(r15.shift, e) : 0, i = e.color && e.getColor() || "black", l = new T("mspace");
  l.setAttribute("mathbackground", i), l.setAttribute("width", D(t)), l.setAttribute("height", D(n));
  var m = new T("mpadded", [l]);
  return a >= 0 ? m.setAttribute("height", D(a)) : (m.setAttribute("height", D(a)), m.setAttribute("depth", D(-a))), m.setAttribute("voffset", D(a)), m;
} });
function Ts(r15, e, t) {
  for (var n = Se(r15, e, false), a = e.sizeMultiplier / t.sizeMultiplier, i = 0; i < n.length; i++) {
    var l = n[i].classes.indexOf("sizing");
    l < 0 ? Array.prototype.push.apply(n[i].classes, e.sizingClasses(t)) : n[i].classes[l + 1] === "reset-size" + e.size && (n[i].classes[l + 1] = "reset-size" + t.size), n[i].height *= a, n[i].depth *= a;
  }
  return yt(n);
}
var qi = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], Nl = (r15, e) => {
  var t = e.havingSize(r15.size);
  return Ts(r15.body, t, e);
};
B({ type: "sizing", names: qi, numArgs: 0, allowedInText: true, handler: (r15, e) => {
  var { breakOnTokenText: t, funcName: n, parser: a } = r15, i = a.parseExpression(false, t);
  return { type: "sizing", mode: a.mode, size: qi.indexOf(n) + 1, body: i };
}, htmlBuilder: Nl, mathmlBuilder: (r15, e) => {
  var t = e.havingSize(r15.size), n = je(r15.body, t), a = new T("mstyle", n);
  return a.setAttribute("mathsize", D(t.sizeMultiplier)), a;
} });
B({ type: "smash", names: ["\\smash"], numArgs: 1, numOptionalArgs: 1, allowedInText: true, handler: (r15, e, t) => {
  var { parser: n } = r15, a = false, i = false, l = t[0] && Y(t[0], "ordgroup");
  if (l) for (var m, u = 0; u < l.body.length; ++u) {
    var f = l.body[u];
    if (m = wr(f).text, m === "t") a = true;
    else if (m === "b") i = true;
    else {
      a = false, i = false;
      break;
    }
  }
  else a = true, i = true;
  var _ = e[0];
  return { type: "smash", mode: n.mode, body: _, smashHeight: a, smashDepth: i };
}, htmlBuilder: (r15, e) => {
  var t = A([], [ae(r15.body, e)]);
  if (!r15.smashHeight && !r15.smashDepth) return t;
  if (r15.smashHeight && (t.height = 0), r15.smashDepth && (t.depth = 0), r15.smashHeight && r15.smashDepth) return A(["mord", "smash"], [t], e);
  if (t.children) for (var n = 0; n < t.children.length; n++) r15.smashHeight && (t.children[n].height = 0), r15.smashDepth && (t.children[n].depth = 0);
  var a = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: t }] });
  return A(["mord"], [a], e);
}, mathmlBuilder: (r15, e) => {
  var t = new T("mpadded", [ce(r15.body, e)]);
  return r15.smashHeight && t.setAttribute("height", "0px"), r15.smashDepth && t.setAttribute("depth", "0px"), t;
} });
B({ type: "sqrt", names: ["\\sqrt"], numArgs: 1, numOptionalArgs: 1, handler(r15, e, t) {
  var { parser: n } = r15, a = t[0], i = e[0];
  return { type: "sqrt", mode: n.mode, body: i, index: a };
}, htmlBuilder(r15, e) {
  var t = ae(r15.body, e.havingCrampedStyle());
  t.height === 0 && (t.height = e.fontMetrics().xHeight), t = hn(t, e);
  var n = e.fontMetrics(), a = n.defaultRuleThickness, i = a;
  e.style.id < Q.TEXT.id && (i = e.fontMetrics().xHeight);
  var l = a + i / 4, m = t.height + t.depth + l + a, { span: u, ruleWidth: f, advanceWidth: _ } = hl(m, e), M = u.height - f;
  M > t.height + t.depth + l && (l = (l + M - t.height - t.depth) / 2);
  var S = u.height - t.height - l - f;
  t.style.paddingLeft = D(_);
  var P = re({ positionType: "firstBaseline", children: [{ type: "elem", elem: t, wrapperClasses: ["svg-align"] }, { type: "kern", size: -(t.height + S) }, { type: "elem", elem: u }, { type: "kern", size: f }] });
  if (r15.index) {
    var R = e.havingStyle(Q.SCRIPTSCRIPT), L = ae(r15.index, R, e), F = 0.6 * (P.height - P.depth), $ = re({ positionType: "shift", positionData: -F, children: [{ type: "elem", elem: L }] }), j = A(["root"], [$]);
    return A(["mord", "sqrt"], [j, P], e);
  } else return A(["mord", "sqrt"], [P], e);
}, mathmlBuilder(r15, e) {
  var { body: t, index: n } = r15;
  return n ? new T("mroot", [ce(t, e), ce(n, e)]) : new T("msqrt", [ce(t, e)]);
} });
var ca = { display: Q.DISPLAY, text: Q.TEXT, script: Q.SCRIPT, scriptscript: Q.SCRIPTSCRIPT };
function Dl(r15) {
  return r15 in ca;
}
B({ type: "styling", names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"], numArgs: 0, allowedInText: true, primitive: true, handler(r15, e) {
  var { breakOnTokenText: t, funcName: n, parser: a } = r15, i = a.parseExpression(true, t), l = n.slice(1, n.length - 5);
  if (!Dl(l)) throw new Error("Unknown style: " + l);
  return { type: "styling", mode: a.mode, style: l, body: i };
}, htmlBuilder(r15, e) {
  var t = ca[r15.style], n = e.havingStyle(t);
  return r15.resetFont && (n = n.withFont("")), Ts(r15.body, n, e);
}, mathmlBuilder(r15, e) {
  var t = ca[r15.style], n = e.havingStyle(t);
  r15.resetFont && (n = n.withFont(""));
  var a = je(r15.body, n), i = new T("mstyle", a), l = { display: ["0", "true"], text: ["0", "false"], script: ["1", "false"], scriptscript: ["2", "false"] }, m = l[r15.style];
  return i.setAttribute("scriptlevel", m[0]), i.setAttribute("displaystyle", m[1]), i;
} });
var Rl = function(e, t) {
  var n = e.base;
  if (n) if (n.type === "op") {
    var a = n.limits && (t.style.size === Q.DISPLAY.size || n.alwaysHandleSupSub);
    return a ? Is : null;
  } else if (n.type === "operatorname") {
    var i = n.alwaysHandleSupSub && (t.style.size === Q.DISPLAY.size || n.limits);
    return i ? As : null;
  } else {
    if (n.type === "accent") return bt(n.base) ? us : null;
    if (n.type === "horizBrace") {
      var l = !e.sub;
      return l === n.isOver ? Os : null;
    } else return null;
  }
  else return null;
};
Wt({ type: "supsub", htmlBuilder(r15, e) {
  var t = Rl(r15, e);
  if (t) return t(r15, e);
  var { base: n, sup: a, sub: i } = r15, l = ae(n, e), m, u, f = e.fontMetrics(), _ = 0, M = 0, S = n && bt(n);
  if (a) {
    var P = e.havingStyle(e.style.sup());
    m = ae(a, P, e), S || (_ = l.height - P.fontMetrics().supDrop * P.sizeMultiplier / e.sizeMultiplier);
  }
  if (i) {
    var R = e.havingStyle(e.style.sub());
    u = ae(i, R, e), S || (M = l.depth + R.fontMetrics().subDrop * R.sizeMultiplier / e.sizeMultiplier);
  }
  var L;
  e.style === Q.DISPLAY ? L = f.sup1 : e.style.cramped ? L = f.sup3 : L = f.sup2;
  var F = e.sizeMultiplier, $ = D(0.5 / f.ptPerEm / F), j = null;
  if (u) {
    var K = r15.base && r15.base.type === "op" && r15.base.name && (r15.base.name === "\\oiint" || r15.base.name === "\\oiiint");
    if (l instanceof De || K) {
      var X;
      j = D(-((X = l.italic) != null ? X : 0));
    }
  }
  var Z;
  if (m && u) {
    _ = Math.max(_, L, m.depth + 0.25 * f.xHeight), M = Math.max(M, f.sub2);
    var J = f.defaultRuleThickness, ee = 4 * J;
    if (_ - m.depth - (u.height - M) < ee) {
      M = ee - (_ - m.depth) + u.height;
      var me = 0.8 * f.xHeight - (_ - m.depth);
      me > 0 && (_ += me, M -= me);
    }
    var te = [{ type: "elem", elem: u, shift: M, marginRight: $, marginLeft: j }, { type: "elem", elem: m, shift: -_, marginRight: $ }];
    Z = re({ positionType: "individualShift", children: te });
  } else if (u) {
    M = Math.max(M, f.sub1, u.height - 0.8 * f.xHeight);
    var Le = [{ type: "elem", elem: u, marginLeft: j, marginRight: $ }];
    Z = re({ positionType: "shift", positionData: M, children: Le });
  } else if (m) _ = Math.max(_, L, m.depth + 0.25 * f.xHeight), Z = re({ positionType: "shift", positionData: -_, children: [{ type: "elem", elem: m, marginRight: $ }] });
  else throw new Error("supsub must have either sup or sub.");
  var qe = ia(l, "right") || "mord";
  return A([qe], [l, A(["msupsub"], [Z])], e);
}, mathmlBuilder(r15, e) {
  var t = false, n, a;
  r15.base && r15.base.type === "horizBrace" && (a = !!r15.sup, a === r15.base.isOver && (t = true, n = r15.base.isOver)), r15.base && (r15.base.type === "op" || r15.base.type === "operatorname") && (r15.base.parentIsSupSub = true);
  var i = [ce(r15.base, e)];
  r15.sub && i.push(ce(r15.sub, e)), r15.sup && i.push(ce(r15.sup, e));
  var l;
  if (t) l = n ? "mover" : "munder";
  else if (r15.sub) if (r15.sup) {
    var f = r15.base;
    f && f.type === "op" && f.limits && e.style === Q.DISPLAY || f && f.type === "operatorname" && f.alwaysHandleSupSub && (e.style === Q.DISPLAY || f.limits) ? l = "munderover" : l = "msubsup";
  } else {
    var u = r15.base;
    u && u.type === "op" && u.limits && (e.style === Q.DISPLAY || u.alwaysHandleSupSub) || u && u.type === "operatorname" && u.alwaysHandleSupSub && (u.limits || e.style === Q.DISPLAY) ? l = "munder" : l = "msub";
  }
  else {
    var m = r15.base;
    m && m.type === "op" && m.limits && (e.style === Q.DISPLAY || m.alwaysHandleSupSub) || m && m.type === "operatorname" && m.alwaysHandleSupSub && (m.limits || e.style === Q.DISPLAY) ? l = "mover" : l = "msup";
  }
  return new T(l, i);
} });
Wt({ type: "atom", htmlBuilder(r15, e) {
  return va(r15.text, r15.mode, e, ["m" + r15.family]);
}, mathmlBuilder(r15, e) {
  var t = new T("mo", [We(r15.text, r15.mode)]);
  if (r15.family === "bin") {
    var n = _a(r15, e);
    n === "bold-italic" && t.setAttribute("mathvariant", n);
  } else r15.family === "punct" ? t.setAttribute("separator", "true") : (r15.family === "open" || r15.family === "close") && t.setAttribute("stretchy", "false");
  return t;
} });
var Ns = { mi: "italic", mn: "normal", mtext: "normal" };
Wt({ type: "mathord", htmlBuilder(r15, e) {
  return _r(r15, e);
}, mathmlBuilder(r15, e) {
  var t = new T("mi", [We(r15.text, r15.mode, e)]), n = _a(r15, e) || "italic";
  return n !== Ns[t.type] && t.setAttribute("mathvariant", n), t;
} });
Wt({ type: "textord", htmlBuilder(r15, e) {
  return _r(r15, e);
}, mathmlBuilder(r15, e) {
  var t = We(r15.text, r15.mode, e), n = _a(r15, e) || "normal", a;
  return r15.mode === "text" ? a = new T("mtext", [t]) : /[0-9]/.test(r15.text) ? a = new T("mn", [t]) : r15.text === "\\prime" ? a = new T("mo", [t]) : a = new T("mi", [t]), n !== Ns[a.type] && a.setAttribute("mathvariant", n), a;
} });
var jr = { "\\nobreak": "nobreak", "\\allowbreak": "allowbreak" }, Vr = { " ": {}, "\\ ": {}, "~": { className: "nobreak" }, "\\space": {}, "\\nobreakspace": { className: "nobreak" } };
Wt({ type: "spacing", htmlBuilder(r15, e) {
  if (Vr.hasOwnProperty(r15.text)) {
    var t = Vr[r15.text].className || "";
    if (r15.mode === "text") {
      var n = _r(r15, e);
      return n.classes.push(t), n;
    } else return A(["mspace", t], [va(r15.text, r15.mode, e)], e);
  } else {
    if (jr.hasOwnProperty(r15.text)) return A(["mspace", jr[r15.text]], [], e);
    throw new N('Unknown type of space "' + r15.text + '"');
  }
}, mathmlBuilder(r15, e) {
  var t;
  if (Vr.hasOwnProperty(r15.text)) t = new T("mtext", [new be("\xA0")]);
  else {
    if (jr.hasOwnProperty(r15.text)) return new T("mspace");
    throw new N('Unknown type of space "' + r15.text + '"');
  }
  return t;
} });
var Gi = () => {
  var r15 = new T("mtd", []);
  return r15.setAttribute("width", "50%"), r15;
};
Wt({ type: "tag", mathmlBuilder(r15, e) {
  var t = new T("mtable", [new T("mtr", [Gi(), new T("mtd", [Ht(r15.body, e)]), Gi(), new T("mtd", [Ht(r15.tag, e)])])]);
  return t.setAttribute("width", "100%"), t;
} });
var $i = { "\\text": void 0, "\\textrm": "textrm", "\\textsf": "textsf", "\\texttt": "texttt", "\\textnormal": "textrm" }, Hi = { "\\textbf": "textbf", "\\textmd": "textmd" }, Ll = { "\\textit": "textit", "\\textup": "textup" }, ji = (r15, e) => {
  var t = r15.font;
  if (t) {
    if ($i[t]) return e.withTextFontFamily($i[t]);
    if (Hi[t]) return e.withTextFontWeight(Hi[t]);
    if (t === "\\emph") return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
  } else return e;
  return e.withTextFontShape(Ll[t]);
};
B({ type: "text", names: ["\\text", "\\textrm", "\\textsf", "\\texttt", "\\textnormal", "\\textbf", "\\textmd", "\\textit", "\\textup", "\\emph"], numArgs: 1, argTypes: ["text"], allowedInArgument: true, allowedInText: true, handler(r15, e) {
  var { parser: t, funcName: n } = r15, a = e[0];
  return { type: "text", mode: t.mode, body: Ce(a), font: n };
}, htmlBuilder(r15, e) {
  var t = ji(r15, e), n = Se(r15.body, t, true);
  return A(["mord", "text"], n, t);
}, mathmlBuilder(r15, e) {
  var t = ji(r15, e);
  return Ht(r15.body, t);
} });
B({ type: "underline", names: ["\\underline"], numArgs: 1, allowedInText: true, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "underline", mode: t.mode, body: e[0] };
}, htmlBuilder(r15, e) {
  var t = ae(r15.body, e), n = pn("underline-line", e), a = e.fontMetrics().defaultRuleThickness, i = re({ positionType: "top", positionData: t.height, children: [{ type: "kern", size: a }, { type: "elem", elem: n }, { type: "kern", size: 3 * a }, { type: "elem", elem: t }] });
  return A(["mord", "underline"], [i], e);
}, mathmlBuilder(r15, e) {
  var t = new T("mo", [new be("\u203E")]);
  t.setAttribute("stretchy", "true");
  var n = new T("munder", [ce(r15.body, e), t]);
  return n.setAttribute("accentunder", "true"), n;
} });
B({ type: "vcenter", names: ["\\vcenter"], numArgs: 1, argTypes: ["original"], allowedInText: false, handler(r15, e) {
  var { parser: t } = r15;
  return { type: "vcenter", mode: t.mode, body: e[0] };
}, htmlBuilder(r15, e) {
  var t = ae(r15.body, e), n = e.fontMetrics().axisHeight, a = 0.5 * (t.height - n - (t.depth + n));
  return re({ positionType: "shift", positionData: a, children: [{ type: "elem", elem: t }] });
}, mathmlBuilder(r15, e) {
  var t = new T("mpadded", [ce(r15.body, e)], ["vcenter"]);
  return new T("mrow", [t]);
} });
B({ type: "verb", names: ["\\verb"], numArgs: 0, allowedInText: true, handler(r15, e, t) {
  throw new N("\\verb ended by end of line instead of matching delimiter");
}, htmlBuilder(r15, e) {
  for (var t = Vi(r15), n = [], a = e.havingStyle(e.style.text()), i = 0; i < t.length; i++) {
    var l = t[i];
    l === "~" && (l = "\\textasciitilde"), n.push(Te(l, "Typewriter-Regular", r15.mode, a, ["mord", "texttt"]));
  }
  return A(["mord", "text"].concat(a.sizingClasses(e)), ns(n), a);
}, mathmlBuilder(r15, e) {
  var t = new be(Vi(r15)), n = new T("mtext", [t]);
  return n.setAttribute("mathvariant", "monospace"), n;
} });
var Vi = (r15) => r15.body.replace(/ /g, r15.star ? "\u2423" : "\xA0"), Ft = ss, Ds = `[ \r
	]`, zl = "\\\\[a-zA-Z@]+", Fl = "\\\\[^\uD800-\uDFFF]", Bl = "(" + zl + ")" + Ds + "*", ql = `\\\\(
|[ \r	]+
?)[ \r	]*`, da = "[\u0300-\u036F]", Gl = new RegExp(da + "+$"), $l = "(" + Ds + "+)|" + (ql + "|") + "([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]" + (da + "*") + "|[\uD800-\uDBFF][\uDC00-\uDFFF]" + (da + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + Bl) + ("|" + Fl + ")"), vr = class {
  constructor(e, t) {
    this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = t, this.tokenRegex = new RegExp($l, "g"), this.catcodes = { "%": 14, "~": 13 };
  }
  setCatcode(e, t) {
    this.catcodes[e] = t;
  }
  lex() {
    var e = this.input, t = this.tokenRegex.lastIndex;
    if (t === e.length) return new $e("EOF", new Be(this, t, t));
    var n = this.tokenRegex.exec(e);
    if (n === null || n.index !== t) throw new N("Unexpected character: '" + e[t] + "'", new $e(e[t], new Be(this, t, t + 1)));
    var a = n[6] || n[3] || (n[2] ? "\\ " : " ");
    if (this.catcodes[a] === 14) {
      var i = e.indexOf(`
`, this.tokenRegex.lastIndex);
      return i === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict("commentAtEnd", "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")) : this.tokenRegex.lastIndex = i + 1, this.lex();
    }
    return new $e(a, new Be(this, t, this.tokenRegex.lastIndex));
  }
}, ua = class {
  constructor(e, t) {
    e === void 0 && (e = {}), t === void 0 && (t = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = t, this.builtins = e, this.undefStack = [];
  }
  beginGroup() {
    this.undefStack.push({});
  }
  endGroup() {
    if (this.undefStack.length === 0) throw new N("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
    var e = this.undefStack.pop();
    for (var t in e) e.hasOwnProperty(t) && (e[t] == null ? delete this.current[t] : this.current[t] = e[t]);
  }
  endGroups() {
    for (; this.undefStack.length > 0; ) this.endGroup();
  }
  has(e) {
    return this.current.hasOwnProperty(e) || this.builtins.hasOwnProperty(e);
  }
  get(e) {
    return this.current.hasOwnProperty(e) ? this.current[e] : this.builtins[e];
  }
  set(e, t, n) {
    if (n === void 0 && (n = false), n) {
      for (var a = 0; a < this.undefStack.length; a++) delete this.undefStack[a][e];
      this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = t);
    } else {
      var i = this.undefStack[this.undefStack.length - 1];
      i && !i.hasOwnProperty(e) && (i[e] = this.current[e]);
    }
    t == null ? delete this.current[e] : this.current[e] = t;
  }
}, Hl = Ms;
g("\\noexpand", function(r15) {
  var e = r15.popToken();
  return r15.isExpandable(e.text) && (e.noexpand = true, e.treatAsRelax = true), { tokens: [e], numArgs: 0 };
});
g("\\expandafter", function(r15) {
  var e = r15.popToken();
  return r15.expandOnce(true), { tokens: [e], numArgs: 0 };
});
g("\\@firstoftwo", function(r15) {
  var e = r15.consumeArgs(2);
  return { tokens: e[0], numArgs: 0 };
});
g("\\@secondoftwo", function(r15) {
  var e = r15.consumeArgs(2);
  return { tokens: e[1], numArgs: 0 };
});
g("\\@ifnextchar", function(r15) {
  var e = r15.consumeArgs(3);
  r15.consumeSpaces();
  var t = r15.future();
  return e[0].length === 1 && e[0][0].text === t.text ? { tokens: e[1], numArgs: 0 } : { tokens: e[2], numArgs: 0 };
});
g("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}");
g("\\TextOrMath", function(r15) {
  var e = r15.consumeArgs(2);
  return r15.mode === "text" ? { tokens: e[0], numArgs: 0 } : { tokens: e[1], numArgs: 0 };
});
var Ui = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, a: 10, A: 10, b: 11, B: 11, c: 12, C: 12, d: 13, D: 13, e: 14, E: 14, f: 15, F: 15 };
g("\\char", function(r15) {
  var e = r15.popToken(), t, n = 0;
  if (e.text === "'") t = 8, e = r15.popToken();
  else if (e.text === '"') t = 16, e = r15.popToken();
  else if (e.text === "`") if (e = r15.popToken(), e.text[0] === "\\") n = e.text.charCodeAt(1);
  else {
    if (e.text === "EOF") throw new N("\\char` missing argument");
    n = e.text.charCodeAt(0);
  }
  else t = 10;
  if (t) {
    if (n = Ui[e.text], n == null || n >= t) throw new N("Invalid base-" + t + " digit " + e.text);
    for (var a; (a = Ui[r15.future().text]) != null && a < t; ) n *= t, n += a, r15.popToken();
  }
  return "\\@char{" + n + "}";
});
var Ma = (r15, e, t, n) => {
  var a = r15.consumeArg().tokens;
  if (a.length !== 1) throw new N("\\newcommand's first argument must be a macro name");
  var i = a[0].text, l = r15.isDefined(i);
  if (l && !e) throw new N("\\newcommand{" + i + "} attempting to redefine " + (i + "; use \\renewcommand"));
  if (!l && !t) throw new N("\\renewcommand{" + i + "} when command " + i + " does not yet exist; use \\newcommand");
  var m = 0;
  if (a = r15.consumeArg().tokens, a.length === 1 && a[0].text === "[") {
    for (var u = "", f = r15.expandNextToken(); f.text !== "]" && f.text !== "EOF"; ) u += f.text, f = r15.expandNextToken();
    if (!u.match(/^\s*[0-9]+\s*$/)) throw new N("Invalid number of arguments: " + u);
    m = parseInt(u), a = r15.consumeArg().tokens;
  }
  return l && n || r15.macros.set(i, { tokens: a, numArgs: m }), "";
};
g("\\newcommand", (r15) => Ma(r15, false, true, false));
g("\\renewcommand", (r15) => Ma(r15, true, false, false));
g("\\providecommand", (r15) => Ma(r15, true, true, true));
g("\\message", (r15) => {
  var e = r15.consumeArgs(1)[0];
  return console.log(e.reverse().map((t) => t.text).join("")), "";
});
g("\\errmessage", (r15) => {
  var e = r15.consumeArgs(1)[0];
  return console.error(e.reverse().map((t) => t.text).join("")), "";
});
g("\\show", (r15) => {
  var e = r15.popToken(), t = e.text;
  return console.log(e, r15.macros.get(t), Ft[t], ue.math[t], ue.text[t]), "";
});
g("\\bgroup", "{");
g("\\egroup", "}");
g("~", "\\nobreakspace");
g("\\lq", "`");
g("\\rq", "'");
g("\\aa", "\\r a");
g("\\AA", "\\r A");
g("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`\xA9}");
g("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");
g("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");
g("\u212C", "\\mathscr{B}");
g("\u2130", "\\mathscr{E}");
g("\u2131", "\\mathscr{F}");
g("\u210B", "\\mathscr{H}");
g("\u2110", "\\mathscr{I}");
g("\u2112", "\\mathscr{L}");
g("\u2133", "\\mathscr{M}");
g("\u211B", "\\mathscr{R}");
g("\u212D", "\\mathfrak{C}");
g("\u210C", "\\mathfrak{H}");
g("\u2128", "\\mathfrak{Z}");
g("\\Bbbk", "\\Bbb{k}");
g("\\llap", "\\mathllap{\\textrm{#1}}");
g("\\rlap", "\\mathrlap{\\textrm{#1}}");
g("\\clap", "\\mathclap{\\textrm{#1}}");
g("\\mathstrut", "\\vphantom{(}");
g("\\underbar", "\\underline{\\text{#1}}");
g("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');
g("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");
g("\\ne", "\\neq");
g("\u2260", "\\neq");
g("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");
g("\u2209", "\\notin");
g("\u2258", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");
g("\u2259", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");
g("\u225A", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");
g("\u225B", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");
g("\u225D", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");
g("\u225E", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");
g("\u225F", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");
g("\u27C2", "\\perp");
g("\u203C", "\\mathclose{!\\mkern-0.8mu!}");
g("\u220C", "\\notni");
g("\u231C", "\\ulcorner");
g("\u231D", "\\urcorner");
g("\u231E", "\\llcorner");
g("\u231F", "\\lrcorner");
g("\xA9", "\\copyright");
g("\xAE", "\\textregistered");
g("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');
g("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');
g("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');
g("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');
g("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}");
g("\u22EE", "\\vdots");
g("\\varGamma", "\\mathit{\\Gamma}");
g("\\varDelta", "\\mathit{\\Delta}");
g("\\varTheta", "\\mathit{\\Theta}");
g("\\varLambda", "\\mathit{\\Lambda}");
g("\\varXi", "\\mathit{\\Xi}");
g("\\varPi", "\\mathit{\\Pi}");
g("\\varSigma", "\\mathit{\\Sigma}");
g("\\varUpsilon", "\\mathit{\\Upsilon}");
g("\\varPhi", "\\mathit{\\Phi}");
g("\\varPsi", "\\mathit{\\Psi}");
g("\\varOmega", "\\mathit{\\Omega}");
g("\\substack", "\\begin{subarray}{c}#1\\end{subarray}");
g("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");
g("\\boxed", "\\fbox{$\\displaystyle{#1}$}");
g("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;");
g("\\implies", "\\DOTSB\\;\\Longrightarrow\\;");
g("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
g("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");
g("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
var Qi = { ",": "\\dotsc", "\\not": "\\dotsb", "+": "\\dotsb", "=": "\\dotsb", "<": "\\dotsb", ">": "\\dotsb", "-": "\\dotsb", "*": "\\dotsb", ":": "\\dotsb", "\\DOTSB": "\\dotsb", "\\coprod": "\\dotsb", "\\bigvee": "\\dotsb", "\\bigwedge": "\\dotsb", "\\biguplus": "\\dotsb", "\\bigcap": "\\dotsb", "\\bigcup": "\\dotsb", "\\prod": "\\dotsb", "\\sum": "\\dotsb", "\\bigotimes": "\\dotsb", "\\bigoplus": "\\dotsb", "\\bigodot": "\\dotsb", "\\bigsqcup": "\\dotsb", "\\And": "\\dotsb", "\\longrightarrow": "\\dotsb", "\\Longrightarrow": "\\dotsb", "\\longleftarrow": "\\dotsb", "\\Longleftarrow": "\\dotsb", "\\longleftrightarrow": "\\dotsb", "\\Longleftrightarrow": "\\dotsb", "\\mapsto": "\\dotsb", "\\longmapsto": "\\dotsb", "\\hookrightarrow": "\\dotsb", "\\doteq": "\\dotsb", "\\mathbin": "\\dotsb", "\\mathrel": "\\dotsb", "\\relbar": "\\dotsb", "\\Relbar": "\\dotsb", "\\xrightarrow": "\\dotsb", "\\xleftarrow": "\\dotsb", "\\DOTSI": "\\dotsi", "\\int": "\\dotsi", "\\oint": "\\dotsi", "\\iint": "\\dotsi", "\\iiint": "\\dotsi", "\\iiiint": "\\dotsi", "\\idotsint": "\\dotsi", "\\DOTSX": "\\dotsx" }, jl = /* @__PURE__ */ new Set(["bin", "rel"]);
g("\\dots", function(r15) {
  var e = "\\dotso", t = r15.expandAfterFuture().text;
  return t in Qi ? e = Qi[t] : (t.slice(0, 4) === "\\not" || t in ue.math && jl.has(ue.math[t].group)) && (e = "\\dotsb"), e;
});
var Sa = { ")": true, "]": true, "\\rbrack": true, "\\}": true, "\\rbrace": true, "\\rangle": true, "\\rceil": true, "\\rfloor": true, "\\rgroup": true, "\\rmoustache": true, "\\right": true, "\\bigr": true, "\\biggr": true, "\\Bigr": true, "\\Biggr": true, $: true, ";": true, ".": true, ",": true };
g("\\dotso", function(r15) {
  var e = r15.future().text;
  return e in Sa ? "\\ldots\\," : "\\ldots";
});
g("\\dotsc", function(r15) {
  var e = r15.future().text;
  return e in Sa && e !== "," ? "\\ldots\\," : "\\ldots";
});
g("\\cdots", function(r15) {
  var e = r15.future().text;
  return e in Sa ? "\\@cdots\\," : "\\@cdots";
});
g("\\dotsb", "\\cdots");
g("\\dotsm", "\\cdots");
g("\\dotsi", "\\!\\cdots");
g("\\dotsx", "\\ldots\\,");
g("\\DOTSI", "\\relax");
g("\\DOTSB", "\\relax");
g("\\DOTSX", "\\relax");
g("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");
g("\\,", "\\tmspace+{3mu}{.1667em}");
g("\\thinspace", "\\,");
g("\\>", "\\mskip{4mu}");
g("\\:", "\\tmspace+{4mu}{.2222em}");
g("\\medspace", "\\:");
g("\\;", "\\tmspace+{5mu}{.2777em}");
g("\\thickspace", "\\;");
g("\\!", "\\tmspace-{3mu}{.1667em}");
g("\\negthinspace", "\\!");
g("\\negmedspace", "\\tmspace-{4mu}{.2222em}");
g("\\negthickspace", "\\tmspace-{5mu}{.277em}");
g("\\enspace", "\\kern.5em ");
g("\\enskip", "\\hskip.5em\\relax");
g("\\quad", "\\hskip1em\\relax");
g("\\qquad", "\\hskip2em\\relax");
g("\\tag", "\\@ifstar\\tag@literal\\tag@paren");
g("\\tag@paren", "\\tag@literal{({#1})}");
g("\\tag@literal", (r15) => {
  if (r15.macros.get("\\df@tag")) throw new N("Multiple \\tag");
  return "\\gdef\\df@tag{\\text{#1}}";
});
g("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");
g("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");
g("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}");
g("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");
g("\\newline", "\\\\\\relax");
g("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
var Rs = D(ct["Main-Regular"][84][1] - 0.7 * ct["Main-Regular"][65][1]);
g("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + Rs + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
g("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + Rs + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
g("\\hspace", "\\@ifstar\\@hspacer\\@hspace");
g("\\@hspace", "\\hskip #1\\relax");
g("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax");
g("\\ordinarycolon", ":");
g("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}");
g("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');
g("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');
g("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');
g("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');
g("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');
g("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');
g("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');
g("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');
g("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');
g("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');
g("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');
g("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');
g("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');
g("\u2237", "\\dblcolon");
g("\u2239", "\\eqcolon");
g("\u2254", "\\coloneqq");
g("\u2255", "\\eqqcolon");
g("\u2A74", "\\Coloneqq");
g("\\ratio", "\\vcentcolon");
g("\\coloncolon", "\\dblcolon");
g("\\colonequals", "\\coloneqq");
g("\\coloncolonequals", "\\Coloneqq");
g("\\equalscolon", "\\eqqcolon");
g("\\equalscoloncolon", "\\Eqqcolon");
g("\\colonminus", "\\coloneq");
g("\\coloncolonminus", "\\Coloneq");
g("\\minuscolon", "\\eqcolon");
g("\\minuscoloncolon", "\\Eqcolon");
g("\\coloncolonapprox", "\\Colonapprox");
g("\\coloncolonsim", "\\Colonsim");
g("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
g("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");
g("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
g("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");
g("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");
g("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}");
g("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}");
g("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}");
g("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}");
g("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}");
g("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}");
g("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}");
g("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}");
g("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{\u2269}");
g("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{\u2268}");
g("\\ngeqq", "\\html@mathml{\\@ngeqq}{\u2271}");
g("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{\u2271}");
g("\\nleqq", "\\html@mathml{\\@nleqq}{\u2270}");
g("\\nleqslant", "\\html@mathml{\\@nleqslant}{\u2270}");
g("\\nshortmid", "\\html@mathml{\\@nshortmid}{\u2224}");
g("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{\u2226}");
g("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{\u2288}");
g("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{\u2289}");
g("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{\u228A}");
g("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{\u2ACB}");
g("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{\u228B}");
g("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{\u2ACC}");
g("\\imath", "\\html@mathml{\\@imath}{\u0131}");
g("\\jmath", "\\html@mathml{\\@jmath}{\u0237}");
g("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");
g("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");
g("\u27E6", "\\llbracket");
g("\u27E7", "\\rrbracket");
g("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");
g("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");
g("\u2983", "\\lBrace");
g("\u2984", "\\rBrace");
g("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");
g("\u29B5", "\\minuso");
g("\\darr", "\\downarrow");
g("\\dArr", "\\Downarrow");
g("\\Darr", "\\Downarrow");
g("\\lang", "\\langle");
g("\\rang", "\\rangle");
g("\\uarr", "\\uparrow");
g("\\uArr", "\\Uparrow");
g("\\Uarr", "\\Uparrow");
g("\\N", "\\mathbb{N}");
g("\\R", "\\mathbb{R}");
g("\\Z", "\\mathbb{Z}");
g("\\alef", "\\aleph");
g("\\alefsym", "\\aleph");
g("\\Alpha", "\\mathrm{A}");
g("\\Beta", "\\mathrm{B}");
g("\\bull", "\\bullet");
g("\\Chi", "\\mathrm{X}");
g("\\clubs", "\\clubsuit");
g("\\cnums", "\\mathbb{C}");
g("\\Complex", "\\mathbb{C}");
g("\\Dagger", "\\ddagger");
g("\\diamonds", "\\diamondsuit");
g("\\empty", "\\emptyset");
g("\\Epsilon", "\\mathrm{E}");
g("\\Eta", "\\mathrm{H}");
g("\\exist", "\\exists");
g("\\harr", "\\leftrightarrow");
g("\\hArr", "\\Leftrightarrow");
g("\\Harr", "\\Leftrightarrow");
g("\\hearts", "\\heartsuit");
g("\\image", "\\Im");
g("\\infin", "\\infty");
g("\\Iota", "\\mathrm{I}");
g("\\isin", "\\in");
g("\\Kappa", "\\mathrm{K}");
g("\\larr", "\\leftarrow");
g("\\lArr", "\\Leftarrow");
g("\\Larr", "\\Leftarrow");
g("\\lrarr", "\\leftrightarrow");
g("\\lrArr", "\\Leftrightarrow");
g("\\Lrarr", "\\Leftrightarrow");
g("\\Mu", "\\mathrm{M}");
g("\\natnums", "\\mathbb{N}");
g("\\Nu", "\\mathrm{N}");
g("\\Omicron", "\\mathrm{O}");
g("\\plusmn", "\\pm");
g("\\rarr", "\\rightarrow");
g("\\rArr", "\\Rightarrow");
g("\\Rarr", "\\Rightarrow");
g("\\real", "\\Re");
g("\\reals", "\\mathbb{R}");
g("\\Reals", "\\mathbb{R}");
g("\\Rho", "\\mathrm{P}");
g("\\sdot", "\\cdot");
g("\\sect", "\\S");
g("\\spades", "\\spadesuit");
g("\\sub", "\\subset");
g("\\sube", "\\subseteq");
g("\\supe", "\\supseteq");
g("\\Tau", "\\mathrm{T}");
g("\\thetasym", "\\vartheta");
g("\\weierp", "\\wp");
g("\\Zeta", "\\mathrm{Z}");
g("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}");
g("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}");
g("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits");
g("\\bra", "\\mathinner{\\langle{#1}|}");
g("\\ket", "\\mathinner{|{#1}\\rangle}");
g("\\braket", "\\mathinner{\\langle{#1}\\rangle}");
g("\\Bra", "\\left\\langle#1\\right|");
g("\\Ket", "\\left|#1\\right\\rangle");
var Ls = (r15) => (e) => {
  var t = e.consumeArg().tokens, n = e.consumeArg().tokens, a = e.consumeArg().tokens, i = e.consumeArg().tokens, l = e.macros.get("|"), m = e.macros.get("\\|");
  e.macros.beginGroup();
  var u = (M) => (S) => {
    r15 && (S.macros.set("|", l), a.length && S.macros.set("\\|", m));
    var P = M;
    if (!M && a.length) {
      var R = S.future();
      R.text === "|" && (S.popToken(), P = true);
    }
    return { tokens: P ? a : n, numArgs: 0 };
  };
  e.macros.set("|", u(false)), a.length && e.macros.set("\\|", u(true));
  var f = e.consumeArg().tokens, _ = e.expandTokens([...i, ...f, ...t]);
  return e.macros.endGroup(), { tokens: _.reverse(), numArgs: 0 };
};
g("\\bra@ket", Ls(false));
g("\\bra@set", Ls(true));
g("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");
g("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");
g("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");
g("\\angln", "{\\angl n}");
g("\\blue", "\\textcolor{##6495ed}{#1}");
g("\\orange", "\\textcolor{##ffa500}{#1}");
g("\\pink", "\\textcolor{##ff00af}{#1}");
g("\\red", "\\textcolor{##df0030}{#1}");
g("\\green", "\\textcolor{##28ae7b}{#1}");
g("\\gray", "\\textcolor{gray}{#1}");
g("\\purple", "\\textcolor{##9d38bd}{#1}");
g("\\blueA", "\\textcolor{##ccfaff}{#1}");
g("\\blueB", "\\textcolor{##80f6ff}{#1}");
g("\\blueC", "\\textcolor{##63d9ea}{#1}");
g("\\blueD", "\\textcolor{##11accd}{#1}");
g("\\blueE", "\\textcolor{##0c7f99}{#1}");
g("\\tealA", "\\textcolor{##94fff5}{#1}");
g("\\tealB", "\\textcolor{##26edd5}{#1}");
g("\\tealC", "\\textcolor{##01d1c1}{#1}");
g("\\tealD", "\\textcolor{##01a995}{#1}");
g("\\tealE", "\\textcolor{##208170}{#1}");
g("\\greenA", "\\textcolor{##b6ffb0}{#1}");
g("\\greenB", "\\textcolor{##8af281}{#1}");
g("\\greenC", "\\textcolor{##74cf70}{#1}");
g("\\greenD", "\\textcolor{##1fab54}{#1}");
g("\\greenE", "\\textcolor{##0d923f}{#1}");
g("\\goldA", "\\textcolor{##ffd0a9}{#1}");
g("\\goldB", "\\textcolor{##ffbb71}{#1}");
g("\\goldC", "\\textcolor{##ff9c39}{#1}");
g("\\goldD", "\\textcolor{##e07d10}{#1}");
g("\\goldE", "\\textcolor{##a75a05}{#1}");
g("\\redA", "\\textcolor{##fca9a9}{#1}");
g("\\redB", "\\textcolor{##ff8482}{#1}");
g("\\redC", "\\textcolor{##f9685d}{#1}");
g("\\redD", "\\textcolor{##e84d39}{#1}");
g("\\redE", "\\textcolor{##bc2612}{#1}");
g("\\maroonA", "\\textcolor{##ffbde0}{#1}");
g("\\maroonB", "\\textcolor{##ff92c6}{#1}");
g("\\maroonC", "\\textcolor{##ed5fa6}{#1}");
g("\\maroonD", "\\textcolor{##ca337c}{#1}");
g("\\maroonE", "\\textcolor{##9e034e}{#1}");
g("\\purpleA", "\\textcolor{##ddd7ff}{#1}");
g("\\purpleB", "\\textcolor{##c6b9fc}{#1}");
g("\\purpleC", "\\textcolor{##aa87ff}{#1}");
g("\\purpleD", "\\textcolor{##7854ab}{#1}");
g("\\purpleE", "\\textcolor{##543b78}{#1}");
g("\\mintA", "\\textcolor{##f5f9e8}{#1}");
g("\\mintB", "\\textcolor{##edf2df}{#1}");
g("\\mintC", "\\textcolor{##e0e5cc}{#1}");
g("\\grayA", "\\textcolor{##f6f7f7}{#1}");
g("\\grayB", "\\textcolor{##f0f1f2}{#1}");
g("\\grayC", "\\textcolor{##e3e5e6}{#1}");
g("\\grayD", "\\textcolor{##d6d8da}{#1}");
g("\\grayE", "\\textcolor{##babec2}{#1}");
g("\\grayF", "\\textcolor{##888d93}{#1}");
g("\\grayG", "\\textcolor{##626569}{#1}");
g("\\grayH", "\\textcolor{##3b3e40}{#1}");
g("\\grayI", "\\textcolor{##21242c}{#1}");
g("\\kaBlue", "\\textcolor{##314453}{#1}");
g("\\kaGreen", "\\textcolor{##71B307}{#1}");
var zs = { "^": true, _: true, "\\limits": true, "\\nolimits": true }, pa = class {
  constructor(e, t, n) {
    this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = t, this.expansionCount = 0, this.feed(e), this.macros = new ua(Hl, t.macros), this.mode = n, this.stack = [];
  }
  feed(e) {
    this.lexer = new vr(e, this.settings);
  }
  switchMode(e) {
    this.mode = e;
  }
  beginGroup() {
    this.macros.beginGroup();
  }
  endGroup() {
    this.macros.endGroup();
  }
  endGroups() {
    this.macros.endGroups();
  }
  future() {
    return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
  }
  popToken() {
    return this.future(), this.stack.pop();
  }
  pushToken(e) {
    this.stack.push(e);
  }
  pushTokens(e) {
    this.stack.push(...e);
  }
  scanArgument(e) {
    var t, n, a;
    if (e) {
      if (this.consumeSpaces(), this.future().text !== "[") return null;
      t = this.popToken(), { tokens: a, end: n } = this.consumeArg(["]"]);
    } else ({ tokens: a, start: t, end: n } = this.consumeArg());
    return this.pushToken(new $e("EOF", n.loc)), this.pushTokens(a), new $e("", Be.range(t, n));
  }
  consumeSpaces() {
    for (; ; ) {
      var e = this.future();
      if (e.text === " ") this.stack.pop();
      else break;
    }
  }
  consumeArg(e) {
    var t = [], n = e && e.length > 0;
    n || this.consumeSpaces();
    var a = this.future(), i, l = 0, m = 0;
    do {
      if (i = this.popToken(), t.push(i), i.text === "{") ++l;
      else if (i.text === "}") {
        if (--l, l === -1) throw new N("Extra }", i);
      } else if (i.text === "EOF") throw new N("Unexpected end of input in a macro argument, expected '" + (e && n ? e[m] : "}") + "'", i);
      if (e && n) if ((l === 0 || l === 1 && e[m] === "{") && i.text === e[m]) {
        if (++m, m === e.length) {
          t.splice(-m, m);
          break;
        }
      } else m = 0;
    } while (l !== 0 || n);
    return a.text === "{" && t[t.length - 1].text === "}" && (t.pop(), t.shift()), t.reverse(), { tokens: t, start: a, end: i };
  }
  consumeArgs(e, t) {
    if (t) {
      if (t.length !== e + 1) throw new N("The length of delimiters doesn't match the number of args!");
      for (var n = t[0], a = 0; a < n.length; a++) {
        var i = this.popToken();
        if (n[a] !== i.text) throw new N("Use of the macro doesn't match its definition", i);
      }
    }
    for (var l = [], m = 0; m < e; m++) l.push(this.consumeArg(t && t[m + 1]).tokens);
    return l;
  }
  countExpansion(e) {
    if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new N("Too many expansions: infinite loop or need to increase maxExpand setting");
  }
  expandOnce(e) {
    var t = this.popToken(), n = t.text, a = t.noexpand ? null : this._getExpansion(n);
    if (a == null || e && a.unexpandable) {
      if (e && a == null && n[0] === "\\" && !this.isDefined(n)) throw new N("Undefined control sequence: " + n);
      return this.pushToken(t), false;
    }
    this.countExpansion(1);
    var i = a.tokens, l = this.consumeArgs(a.numArgs, a.delimiters);
    if (a.numArgs) {
      i = i.slice();
      for (var m = i.length - 1; m >= 0; --m) {
        var u = i[m];
        if (u.text === "#") {
          if (m === 0) throw new N("Incomplete placeholder at end of macro body", u);
          if (u = i[--m], u.text === "#") i.splice(m + 1, 1);
          else if (/^[1-9]$/.test(u.text)) i.splice(m, 2, ...l[+u.text - 1]);
          else throw new N("Not a valid argument number", u);
        }
      }
    }
    return this.pushTokens(i), i.length;
  }
  expandAfterFuture() {
    return this.expandOnce(), this.future();
  }
  expandNextToken() {
    for (; ; ) if (this.expandOnce() === false) {
      var e = this.stack.pop();
      return e.treatAsRelax && (e.text = "\\relax"), e;
    }
  }
  expandMacro(e) {
    return this.macros.has(e) ? this.expandTokens([new $e(e)]) : void 0;
  }
  expandTokens(e) {
    var t = [], n = this.stack.length;
    for (this.pushTokens(e); this.stack.length > n; ) if (this.expandOnce(true) === false) {
      var a = this.stack.pop();
      a.treatAsRelax && (a.noexpand = false, a.treatAsRelax = false), t.push(a);
    }
    return this.countExpansion(t.length), t;
  }
  expandMacroAsText(e) {
    var t = this.expandMacro(e);
    return t && t.map((n) => n.text).join("");
  }
  _getExpansion(e) {
    var t = this.macros.get(e);
    if (t == null) return t;
    if (e.length === 1) {
      var n = this.lexer.catcodes[e];
      if (n != null && n !== 13) return;
    }
    var a = typeof t == "function" ? t(this) : t;
    if (typeof a == "string") {
      var i = 0;
      if (a.includes("#")) for (var l = a.replace(/##/g, ""); l.includes("#" + (i + 1)); ) ++i;
      for (var m = new vr(a, this.settings), u = [], f = m.lex(); f.text !== "EOF"; ) u.push(f), f = m.lex();
      u.reverse();
      var _ = { tokens: u, numArgs: i };
      return _;
    }
    return a;
  }
  isDefined(e) {
    return this.macros.has(e) || Ft.hasOwnProperty(e) || ue.math.hasOwnProperty(e) || ue.text.hasOwnProperty(e) || zs.hasOwnProperty(e);
  }
  isExpandable(e) {
    var t = this.macros.get(e);
    return t != null ? typeof t == "string" || typeof t == "function" || !t.unexpandable : Ft.hasOwnProperty(e) && !Ft[e].primitive;
  }
}, Ki = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, cr = Object.freeze({ "\u208A": "+", "\u208B": "-", "\u208C": "=", "\u208D": "(", "\u208E": ")", "\u2080": "0", "\u2081": "1", "\u2082": "2", "\u2083": "3", "\u2084": "4", "\u2085": "5", "\u2086": "6", "\u2087": "7", "\u2088": "8", "\u2089": "9", "\u2090": "a", "\u2091": "e", "\u2095": "h", "\u1D62": "i", "\u2C7C": "j", "\u2096": "k", "\u2097": "l", "\u2098": "m", "\u2099": "n", "\u2092": "o", "\u209A": "p", "\u1D63": "r", "\u209B": "s", "\u209C": "t", "\u1D64": "u", "\u1D65": "v", "\u2093": "x", "\u1D66": "\u03B2", "\u1D67": "\u03B3", "\u1D68": "\u03C1", "\u1D69": "\u03D5", "\u1D6A": "\u03C7", "\u207A": "+", "\u207B": "-", "\u207C": "=", "\u207D": "(", "\u207E": ")", "\u2070": "0", "\xB9": "1", "\xB2": "2", "\xB3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u1D2C": "A", "\u1D2E": "B", "\u1D30": "D", "\u1D31": "E", "\u1D33": "G", "\u1D34": "H", "\u1D35": "I", "\u1D36": "J", "\u1D37": "K", "\u1D38": "L", "\u1D39": "M", "\u1D3A": "N", "\u1D3C": "O", "\u1D3E": "P", "\u1D3F": "R", "\u1D40": "T", "\u1D41": "U", "\u2C7D": "V", "\u1D42": "W", "\u1D43": "a", "\u1D47": "b", "\u1D9C": "c", "\u1D48": "d", "\u1D49": "e", "\u1DA0": "f", "\u1D4D": "g", \u02B0: "h", "\u2071": "i", \u02B2: "j", "\u1D4F": "k", \u02E1: "l", "\u1D50": "m", \u207F: "n", "\u1D52": "o", "\u1D56": "p", \u02B3: "r", \u02E2: "s", "\u1D57": "t", "\u1D58": "u", "\u1D5B": "v", \u02B7: "w", \u02E3: "x", \u02B8: "y", "\u1DBB": "z", "\u1D5D": "\u03B2", "\u1D5E": "\u03B3", "\u1D5F": "\u03B4", "\u1D60": "\u03D5", "\u1D61": "\u03C7", "\u1DBF": "\u03B8" }), Ur = { "\u0301": { text: "\\'", math: "\\acute" }, "\u0300": { text: "\\`", math: "\\grave" }, "\u0308": { text: '\\"', math: "\\ddot" }, "\u0303": { text: "\\~", math: "\\tilde" }, "\u0304": { text: "\\=", math: "\\bar" }, "\u0306": { text: "\\u", math: "\\breve" }, "\u030C": { text: "\\v", math: "\\check" }, "\u0302": { text: "\\^", math: "\\hat" }, "\u0307": { text: "\\.", math: "\\dot" }, "\u030A": { text: "\\r", math: "\\mathring" }, "\u030B": { text: "\\H" }, "\u0327": { text: "\\c" } }, Wi = { \u00E1: "a\u0301", \u00E0: "a\u0300", \u00E4: "a\u0308", \u01DF: "a\u0308\u0304", \u00E3: "a\u0303", \u0101: "a\u0304", \u0103: "a\u0306", \u1EAF: "a\u0306\u0301", \u1EB1: "a\u0306\u0300", \u1EB5: "a\u0306\u0303", \u01CE: "a\u030C", \u00E2: "a\u0302", \u1EA5: "a\u0302\u0301", \u1EA7: "a\u0302\u0300", \u1EAB: "a\u0302\u0303", \u0227: "a\u0307", \u01E1: "a\u0307\u0304", \u00E5: "a\u030A", \u01FB: "a\u030A\u0301", \u1E03: "b\u0307", \u0107: "c\u0301", \u1E09: "c\u0327\u0301", \u010D: "c\u030C", \u0109: "c\u0302", \u010B: "c\u0307", \u00E7: "c\u0327", \u010F: "d\u030C", \u1E0B: "d\u0307", \u1E11: "d\u0327", \u00E9: "e\u0301", \u00E8: "e\u0300", \u00EB: "e\u0308", \u1EBD: "e\u0303", \u0113: "e\u0304", \u1E17: "e\u0304\u0301", \u1E15: "e\u0304\u0300", \u0115: "e\u0306", \u1E1D: "e\u0327\u0306", \u011B: "e\u030C", \u00EA: "e\u0302", \u1EBF: "e\u0302\u0301", \u1EC1: "e\u0302\u0300", \u1EC5: "e\u0302\u0303", \u0117: "e\u0307", \u0229: "e\u0327", \u1E1F: "f\u0307", \u01F5: "g\u0301", \u1E21: "g\u0304", \u011F: "g\u0306", \u01E7: "g\u030C", \u011D: "g\u0302", \u0121: "g\u0307", \u0123: "g\u0327", \u1E27: "h\u0308", \u021F: "h\u030C", \u0125: "h\u0302", \u1E23: "h\u0307", \u1E29: "h\u0327", \u00ED: "i\u0301", \u00EC: "i\u0300", \u00EF: "i\u0308", \u1E2F: "i\u0308\u0301", \u0129: "i\u0303", \u012B: "i\u0304", \u012D: "i\u0306", \u01D0: "i\u030C", \u00EE: "i\u0302", \u01F0: "j\u030C", \u0135: "j\u0302", \u1E31: "k\u0301", \u01E9: "k\u030C", \u0137: "k\u0327", \u013A: "l\u0301", \u013E: "l\u030C", \u013C: "l\u0327", \u1E3F: "m\u0301", \u1E41: "m\u0307", \u0144: "n\u0301", \u01F9: "n\u0300", \u00F1: "n\u0303", \u0148: "n\u030C", \u1E45: "n\u0307", \u0146: "n\u0327", \u00F3: "o\u0301", \u00F2: "o\u0300", \u00F6: "o\u0308", \u022B: "o\u0308\u0304", \u00F5: "o\u0303", \u1E4D: "o\u0303\u0301", \u1E4F: "o\u0303\u0308", \u022D: "o\u0303\u0304", \u014D: "o\u0304", \u1E53: "o\u0304\u0301", \u1E51: "o\u0304\u0300", \u014F: "o\u0306", \u01D2: "o\u030C", \u00F4: "o\u0302", \u1ED1: "o\u0302\u0301", \u1ED3: "o\u0302\u0300", \u1ED7: "o\u0302\u0303", \u022F: "o\u0307", \u0231: "o\u0307\u0304", \u0151: "o\u030B", \u1E55: "p\u0301", \u1E57: "p\u0307", \u0155: "r\u0301", \u0159: "r\u030C", \u1E59: "r\u0307", \u0157: "r\u0327", \u015B: "s\u0301", \u1E65: "s\u0301\u0307", \u0161: "s\u030C", \u1E67: "s\u030C\u0307", \u015D: "s\u0302", \u1E61: "s\u0307", \u015F: "s\u0327", \u1E97: "t\u0308", \u0165: "t\u030C", \u1E6B: "t\u0307", \u0163: "t\u0327", \u00FA: "u\u0301", \u00F9: "u\u0300", \u00FC: "u\u0308", \u01D8: "u\u0308\u0301", \u01DC: "u\u0308\u0300", \u01D6: "u\u0308\u0304", \u01DA: "u\u0308\u030C", \u0169: "u\u0303", \u1E79: "u\u0303\u0301", \u016B: "u\u0304", \u1E7B: "u\u0304\u0308", \u016D: "u\u0306", \u01D4: "u\u030C", \u00FB: "u\u0302", \u016F: "u\u030A", \u0171: "u\u030B", \u1E7D: "v\u0303", \u1E83: "w\u0301", \u1E81: "w\u0300", \u1E85: "w\u0308", \u0175: "w\u0302", \u1E87: "w\u0307", \u1E98: "w\u030A", \u1E8D: "x\u0308", \u1E8B: "x\u0307", \u00FD: "y\u0301", \u1EF3: "y\u0300", \u00FF: "y\u0308", \u1EF9: "y\u0303", \u0233: "y\u0304", \u0177: "y\u0302", \u1E8F: "y\u0307", \u1E99: "y\u030A", \u017A: "z\u0301", \u017E: "z\u030C", \u1E91: "z\u0302", \u017C: "z\u0307", \u00C1: "A\u0301", \u00C0: "A\u0300", \u00C4: "A\u0308", \u01DE: "A\u0308\u0304", \u00C3: "A\u0303", \u0100: "A\u0304", \u0102: "A\u0306", \u1EAE: "A\u0306\u0301", \u1EB0: "A\u0306\u0300", \u1EB4: "A\u0306\u0303", \u01CD: "A\u030C", \u00C2: "A\u0302", \u1EA4: "A\u0302\u0301", \u1EA6: "A\u0302\u0300", \u1EAA: "A\u0302\u0303", \u0226: "A\u0307", \u01E0: "A\u0307\u0304", \u00C5: "A\u030A", \u01FA: "A\u030A\u0301", \u1E02: "B\u0307", \u0106: "C\u0301", \u1E08: "C\u0327\u0301", \u010C: "C\u030C", \u0108: "C\u0302", \u010A: "C\u0307", \u00C7: "C\u0327", \u010E: "D\u030C", \u1E0A: "D\u0307", \u1E10: "D\u0327", \u00C9: "E\u0301", \u00C8: "E\u0300", \u00CB: "E\u0308", \u1EBC: "E\u0303", \u0112: "E\u0304", \u1E16: "E\u0304\u0301", \u1E14: "E\u0304\u0300", \u0114: "E\u0306", \u1E1C: "E\u0327\u0306", \u011A: "E\u030C", \u00CA: "E\u0302", \u1EBE: "E\u0302\u0301", \u1EC0: "E\u0302\u0300", \u1EC4: "E\u0302\u0303", \u0116: "E\u0307", \u0228: "E\u0327", \u1E1E: "F\u0307", \u01F4: "G\u0301", \u1E20: "G\u0304", \u011E: "G\u0306", \u01E6: "G\u030C", \u011C: "G\u0302", \u0120: "G\u0307", \u0122: "G\u0327", \u1E26: "H\u0308", \u021E: "H\u030C", \u0124: "H\u0302", \u1E22: "H\u0307", \u1E28: "H\u0327", \u00CD: "I\u0301", \u00CC: "I\u0300", \u00CF: "I\u0308", \u1E2E: "I\u0308\u0301", \u0128: "I\u0303", \u012A: "I\u0304", \u012C: "I\u0306", \u01CF: "I\u030C", \u00CE: "I\u0302", \u0130: "I\u0307", \u0134: "J\u0302", \u1E30: "K\u0301", \u01E8: "K\u030C", \u0136: "K\u0327", \u0139: "L\u0301", \u013D: "L\u030C", \u013B: "L\u0327", \u1E3E: "M\u0301", \u1E40: "M\u0307", \u0143: "N\u0301", \u01F8: "N\u0300", \u00D1: "N\u0303", \u0147: "N\u030C", \u1E44: "N\u0307", \u0145: "N\u0327", \u00D3: "O\u0301", \u00D2: "O\u0300", \u00D6: "O\u0308", \u022A: "O\u0308\u0304", \u00D5: "O\u0303", \u1E4C: "O\u0303\u0301", \u1E4E: "O\u0303\u0308", \u022C: "O\u0303\u0304", \u014C: "O\u0304", \u1E52: "O\u0304\u0301", \u1E50: "O\u0304\u0300", \u014E: "O\u0306", \u01D1: "O\u030C", \u00D4: "O\u0302", \u1ED0: "O\u0302\u0301", \u1ED2: "O\u0302\u0300", \u1ED6: "O\u0302\u0303", \u022E: "O\u0307", \u0230: "O\u0307\u0304", \u0150: "O\u030B", \u1E54: "P\u0301", \u1E56: "P\u0307", \u0154: "R\u0301", \u0158: "R\u030C", \u1E58: "R\u0307", \u0156: "R\u0327", \u015A: "S\u0301", \u1E64: "S\u0301\u0307", \u0160: "S\u030C", \u1E66: "S\u030C\u0307", \u015C: "S\u0302", \u1E60: "S\u0307", \u015E: "S\u0327", \u0164: "T\u030C", \u1E6A: "T\u0307", \u0162: "T\u0327", \u00DA: "U\u0301", \u00D9: "U\u0300", \u00DC: "U\u0308", \u01D7: "U\u0308\u0301", \u01DB: "U\u0308\u0300", \u01D5: "U\u0308\u0304", \u01D9: "U\u0308\u030C", \u0168: "U\u0303", \u1E78: "U\u0303\u0301", \u016A: "U\u0304", \u1E7A: "U\u0304\u0308", \u016C: "U\u0306", \u01D3: "U\u030C", \u00DB: "U\u0302", \u016E: "U\u030A", \u0170: "U\u030B", \u1E7C: "V\u0303", \u1E82: "W\u0301", \u1E80: "W\u0300", \u1E84: "W\u0308", \u0174: "W\u0302", \u1E86: "W\u0307", \u1E8C: "X\u0308", \u1E8A: "X\u0307", \u00DD: "Y\u0301", \u1EF2: "Y\u0300", \u0178: "Y\u0308", \u1EF8: "Y\u0303", \u0232: "Y\u0304", \u0176: "Y\u0302", \u1E8E: "Y\u0307", \u0179: "Z\u0301", \u017D: "Z\u030C", \u1E90: "Z\u0302", \u017B: "Z\u0307", \u03AC: "\u03B1\u0301", \u1F70: "\u03B1\u0300", \u1FB1: "\u03B1\u0304", \u1FB0: "\u03B1\u0306", \u03AD: "\u03B5\u0301", \u1F72: "\u03B5\u0300", \u03AE: "\u03B7\u0301", \u1F74: "\u03B7\u0300", \u03AF: "\u03B9\u0301", \u1F76: "\u03B9\u0300", \u03CA: "\u03B9\u0308", \u0390: "\u03B9\u0308\u0301", \u1FD2: "\u03B9\u0308\u0300", \u1FD1: "\u03B9\u0304", \u1FD0: "\u03B9\u0306", \u03CC: "\u03BF\u0301", \u1F78: "\u03BF\u0300", \u03CD: "\u03C5\u0301", \u1F7A: "\u03C5\u0300", \u03CB: "\u03C5\u0308", \u03B0: "\u03C5\u0308\u0301", \u1FE2: "\u03C5\u0308\u0300", \u1FE1: "\u03C5\u0304", \u1FE0: "\u03C5\u0306", \u03CE: "\u03C9\u0301", \u1F7C: "\u03C9\u0300", \u038E: "\u03A5\u0301", \u1FEA: "\u03A5\u0300", \u03AB: "\u03A5\u0308", \u1FE9: "\u03A5\u0304", \u1FE8: "\u03A5\u0306", \u038F: "\u03A9\u0301", \u1FFA: "\u03A9\u0300" }, xr = class r9 {
  constructor(e, t) {
    this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new pa(e, t, this.mode), this.settings = t, this.leftrightDepth = 0, this.nextToken = null;
  }
  expect(e, t) {
    if (t === void 0 && (t = true), this.fetch().text !== e) throw new N("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
    t && this.consume();
  }
  consume() {
    this.nextToken = null;
  }
  fetch() {
    return this.nextToken == null && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
  }
  switchMode(e) {
    this.mode = e, this.gullet.switchMode(e);
  }
  parse() {
    this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
    try {
      var e = this.parseExpression(false);
      return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
    } finally {
      this.gullet.endGroups();
    }
  }
  subparse(e) {
    var t = this.nextToken;
    this.consume(), this.gullet.pushToken(new $e("}")), this.gullet.pushTokens(e);
    var n = this.parseExpression(false);
    return this.expect("}"), this.nextToken = t, n;
  }
  parseExpression(e, t) {
    for (var n = []; ; ) {
      this.mode === "math" && this.consumeSpaces();
      var a = this.fetch();
      if (r9.endOfExpression.has(a.text) || t && a.text === t || e && Ft[a.text] && Ft[a.text].infix) break;
      var i = this.parseAtom(t);
      if (i) {
        if (i.type === "internal") continue;
      } else break;
      n.push(i);
    }
    return this.mode === "text" && this.formLigatures(n), this.handleInfixNodes(n);
  }
  handleInfixNodes(e) {
    for (var t = -1, n, a = 0; a < e.length; a++) {
      var i = e[a];
      if (i.type === "infix") {
        if (t !== -1) throw new N("only one infix operator per group", i.token);
        t = a, n = i.replaceWith;
      }
    }
    if (t !== -1 && n) {
      var l, m, u = e.slice(0, t), f = e.slice(t + 1);
      u.length === 1 && u[0].type === "ordgroup" ? l = u[0] : l = { type: "ordgroup", mode: this.mode, body: u }, f.length === 1 && f[0].type === "ordgroup" ? m = f[0] : m = { type: "ordgroup", mode: this.mode, body: f };
      var _;
      return n === "\\\\abovefrac" ? _ = this.callFunction(n, [l, e[t], m], []) : _ = this.callFunction(n, [l, m], []), [_];
    } else return e;
  }
  handleSupSubscript(e) {
    var t = this.fetch(), n = t.text;
    this.consume(), this.consumeSpaces();
    var a;
    do {
      var i;
      a = this.parseGroup(e);
    } while (((i = a) == null ? void 0 : i.type) === "internal");
    if (!a) throw new N("Expected group after '" + n + "'", t);
    return a;
  }
  formatUnsupportedCmd(e) {
    for (var t = [], n = 0; n < e.length; n++) t.push({ type: "textord", mode: "text", text: e[n] });
    var a = { type: "text", mode: this.mode, body: t }, i = { type: "color", mode: this.mode, color: this.settings.errorColor, body: [a] };
    return i;
  }
  parseAtom(e) {
    var t = this.parseGroup("atom", e);
    if (t?.type === "internal" || this.mode === "text") return t;
    for (var n, a; ; ) {
      this.consumeSpaces();
      var i = this.fetch();
      if (i.text === "\\limits" || i.text === "\\nolimits") {
        if (t && t.type === "op") t.limits = i.text === "\\limits", t.alwaysHandleSupSub = true;
        else if (t && t.type === "operatorname") t.alwaysHandleSupSub && (t.limits = i.text === "\\limits");
        else throw new N("Limit controls must follow a math operator", i);
        this.consume();
      } else if (i.text === "^") {
        if (n) throw new N("Double superscript", i);
        n = this.handleSupSubscript("superscript");
      } else if (i.text === "_") {
        if (a) throw new N("Double subscript", i);
        a = this.handleSupSubscript("subscript");
      } else if (i.text === "'") {
        if (n) throw new N("Double superscript", i);
        var l = { type: "textord", mode: this.mode, text: "\\prime" }, m = [l];
        for (this.consume(); this.fetch().text === "'"; ) m.push(l), this.consume();
        this.fetch().text === "^" && m.push(this.handleSupSubscript("superscript")), n = { type: "ordgroup", mode: this.mode, body: m };
      } else if (cr[i.text]) {
        var u = Ki.test(i.text), f = [];
        for (f.push(new $e(cr[i.text])), this.consume(); ; ) {
          var _ = this.fetch().text;
          if (!cr[_] || Ki.test(_) !== u) break;
          f.unshift(new $e(cr[_])), this.consume();
        }
        var M = this.subparse(f);
        u ? a = { type: "ordgroup", mode: "math", body: M } : n = { type: "ordgroup", mode: "math", body: M };
      } else break;
    }
    return n && a ? { type: "supsub", mode: this.mode, base: t, sup: n, sub: a } : n ? { type: "supsub", mode: this.mode, base: t, sup: n } : a ? { type: "supsub", mode: this.mode, base: t, sub: a } : t;
  }
  parseFunction(e, t) {
    var n = this.fetch(), a = n.text, i = Ft[a];
    if (!i) return null;
    if (this.consume(), t && t !== "atom" && !i.allowedInArgument) throw new N("Got function '" + a + "' with no arguments" + (t ? " as " + t : ""), n);
    if (this.mode === "text" && !i.allowedInText) throw new N("Can't use function '" + a + "' in text mode", n);
    if (this.mode === "math" && i.allowedInMath === false) throw new N("Can't use function '" + a + "' in math mode", n);
    var { args: l, optArgs: m } = this.parseArguments(a, i);
    return this.callFunction(a, l, m, n, e);
  }
  callFunction(e, t, n, a, i) {
    var l = { funcName: e, parser: this, token: a, breakOnTokenText: i }, m = Ft[e];
    if (m && m.handler) return m.handler(l, t, n);
    throw new N("No function handler for " + e);
  }
  parseArguments(e, t) {
    var n, a = (n = t.numOptionalArgs) != null ? n : 0, i = t.numArgs + a;
    if (i === 0) return { args: [], optArgs: [] };
    for (var l = [], m = [], u = 0; u < i; u++) {
      var f, _ = (f = t.argTypes) == null ? void 0 : f[u], M = u < a;
      ("primitive" in t && t.primitive && _ == null || t.type === "sqrt" && u === 1 && m[0] == null) && (_ = "primitive");
      var S = this.parseGroupOfType("argument to '" + e + "'", _, M);
      if (M) m.push(S);
      else if (S != null) l.push(S);
      else throw new N("Null argument, please report this as a bug");
    }
    return { args: l, optArgs: m };
  }
  parseGroupOfType(e, t, n) {
    switch (t) {
      case "color":
        return this.parseColorGroup(n);
      case "size":
        return this.parseSizeGroup(n);
      case "url":
        return this.parseUrlGroup(n);
      case "math":
      case "text":
        return this.parseArgumentGroup(n, t);
      case "hbox": {
        var a = this.parseArgumentGroup(n, "text");
        return a != null ? { type: "styling", mode: a.mode, body: [a], style: "text", resetFont: true } : null;
      }
      case "raw": {
        var i = this.parseStringGroup(n);
        return i != null ? { type: "raw", mode: "text", string: i.text } : null;
      }
      case "primitive": {
        if (n) throw new N("A primitive argument cannot be optional");
        var l = this.parseGroup(e);
        if (l == null) throw new N("Expected group as " + e, this.fetch());
        return l;
      }
      case "original":
      case void 0:
        return this.parseArgumentGroup(n);
      default:
        throw new N("Unknown group type as " + e, this.fetch());
    }
  }
  consumeSpaces() {
    for (; this.fetch().text === " "; ) this.consume();
  }
  parseStringGroup(e) {
    var t = this.gullet.scanArgument(e);
    if (t == null) return null;
    for (var n = "", a; (a = this.fetch()).text !== "EOF"; ) n += a.text, this.consume();
    return this.consume(), t.text = n, t;
  }
  parseRegexGroup(e, t) {
    for (var n = this.fetch(), a = n, i = "", l; (l = this.fetch()).text !== "EOF" && e.test(i + l.text); ) a = l, i += a.text, this.consume();
    if (i === "") throw new N("Invalid " + t + ": '" + n.text + "'", n);
    return n.range(a, i);
  }
  parseColorGroup(e) {
    var t = this.parseStringGroup(e);
    if (t == null) return null;
    var n = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);
    if (!n) throw new N("Invalid color: '" + t.text + "'", t);
    var a = n[0];
    return /^[0-9a-f]{6}$/i.test(a) && (a = "#" + a), { type: "color-token", mode: this.mode, color: a };
  }
  parseSizeGroup(e) {
    var t, n = false;
    if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? t = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : t = this.parseStringGroup(e), !t) return null;
    !e && t.text.length === 0 && (t.text = "0pt", n = true);
    var a = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);
    if (!a) throw new N("Invalid size: '" + t.text + "'", t);
    var i = { number: +(a[1] + a[2]), unit: a[3] };
    if (!Xi(i)) throw new N("Invalid unit: '" + i.unit + "'", t);
    return { type: "size", mode: this.mode, value: i, isBlank: n };
  }
  parseUrlGroup(e) {
    this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
    var t = this.parseStringGroup(e);
    if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), t == null) return null;
    var n = t.text.replace(/\\([#$%&~_^{}])/g, "$1");
    return { type: "url", mode: this.mode, url: n };
  }
  parseArgumentGroup(e, t) {
    var n = this.gullet.scanArgument(e);
    if (n == null) return null;
    var a = this.mode;
    t && this.switchMode(t), this.gullet.beginGroup();
    var i = this.parseExpression(false, "EOF");
    this.expect("EOF"), this.gullet.endGroup();
    var l = { type: "ordgroup", mode: this.mode, loc: n.loc, body: i };
    return t && this.switchMode(a), l;
  }
  parseGroup(e, t) {
    var n = this.fetch(), a = n.text, i;
    if (a === "{" || a === "\\begingroup") {
      this.consume();
      var l = a === "{" ? "}" : "\\endgroup";
      this.gullet.beginGroup();
      var m = this.parseExpression(false, l), u = this.fetch();
      this.expect(l), this.gullet.endGroup(), i = { type: "ordgroup", mode: this.mode, loc: Be.range(n, u), body: m, semisimple: a === "\\begingroup" || void 0 };
    } else if (i = this.parseFunction(t, e) || this.parseSymbol(), i == null && a[0] === "\\" && !zs.hasOwnProperty(a)) {
      if (this.settings.throwOnError) throw new N("Undefined control sequence: " + a, n);
      i = this.formatUnsupportedCmd(a), this.consume();
    }
    return i;
  }
  formLigatures(e) {
    for (var t = e.length - 1, n = 0; n < t; ++n) {
      var a = e[n];
      if (a.type === "textord") {
        var i = a.text, l = e[n + 1];
        if (!(!l || l.type !== "textord")) {
          if (i === "-" && l.text === "-") {
            var m = e[n + 2];
            n + 1 < t && m && m.type === "textord" && m.text === "-" ? (e.splice(n, 3, { type: "textord", mode: "text", loc: Be.range(a, m), text: "---" }), t -= 2) : (e.splice(n, 2, { type: "textord", mode: "text", loc: Be.range(a, l), text: "--" }), t -= 1);
          }
          (i === "'" || i === "`") && l.text === i && (e.splice(n, 2, { type: "textord", mode: "text", loc: Be.range(a, l), text: i + i }), t -= 1);
        }
      }
    }
  }
  parseSymbol() {
    var e = this.fetch(), t = e.text;
    if (/^\\verb[^a-zA-Z]/.test(t)) {
      this.consume();
      var n = t.slice(5), a = n.charAt(0) === "*";
      if (a && (n = n.slice(1)), n.length < 2 || n.charAt(0) !== n.slice(-1)) throw new N(`\\verb assertion failed --
                    please report what input caused this bug`);
      return n = n.slice(1, -1), { type: "verb", mode: "text", body: n, star: a };
    }
    Wi.hasOwnProperty(t[0]) && !ue[this.mode][t[0]] && (this.settings.strict && this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Accented Unicode text character "' + t[0] + '" used in math mode', e), t = Wi[t[0]] + t.slice(1));
    var i = Gl.exec(t);
    i && (t = t.substring(0, i.index), t === "i" ? t = "\u0131" : t === "j" && (t = "\u0237"));
    var l;
    if (ue[this.mode][t]) {
      this.settings.strict && this.mode === "math" && Xr.includes(t) && this.settings.reportNonstrict("unicodeTextInMathMode", 'Latin-1/Unicode text character "' + t[0] + '" used in math mode', e);
      var m = ue[this.mode][t].group, u = Be.range(e), f;
      Zo(m) ? f = { type: "atom", mode: this.mode, family: m, loc: u, text: t } : f = { type: m, mode: this.mode, loc: u, text: t }, l = f;
    } else if (t.charCodeAt(0) >= 128) this.settings.strict && (Yi(t.charCodeAt(0)) ? this.mode === "math" && this.settings.reportNonstrict("unicodeTextInMathMode", 'Unicode text character "' + t[0] + '" used in math mode', e) : this.settings.reportNonstrict("unknownSymbol", 'Unrecognized Unicode character "' + t[0] + '"' + (" (" + t.charCodeAt(0) + ")"), e)), l = { type: "textord", mode: "text", loc: Be.range(e), text: t };
    else return null;
    if (this.consume(), i) for (var _ = 0; _ < i[0].length; _++) {
      var M = i[0][_];
      if (!Ur[M]) throw new N("Unknown accent ' " + M + "'", e);
      var S = Ur[M][this.mode] || Ur[M].text;
      if (!S) throw new N("Accent " + M + " unsupported in " + this.mode + " mode", e);
      l = { type: "accent", mode: this.mode, loc: Be.range(e), label: S, isStretchy: false, isShifty: true, base: l };
    }
    return l;
  }
};
xr.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
var ka = function(e, t) {
  if (!(typeof e == "string" || e instanceof String)) throw new TypeError("KaTeX can only parse string typed expression");
  var n = new xr(e, t);
  delete n.gullet.macros.current["\\df@tag"];
  var a = n.parse();
  if (delete n.gullet.macros.current["\\current@color"], delete n.gullet.macros.current["\\color"], n.gullet.macros.get("\\df@tag")) {
    if (!t.displayMode) throw new N("\\tag works only in display equations");
    a = [{ type: "tag", mode: "text", body: a, tag: n.subparse([new $e("\\df@tag")]) }];
  }
  return a;
}, Fs = function(e, t, n) {
  t.textContent = "";
  var a = Oa(e, n).toNode();
  t.appendChild(a);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), Fs = function() {
  throw new N("KaTeX doesn't work in quirks mode.");
});
var Vl = function(e, t) {
  var n = Oa(e, t).toMarkup();
  return n;
}, Ul = function(e, t) {
  var n = new Pn(t);
  return ka(e, n);
}, Bs = function(e, t, n) {
  if (n.throwOnError || !(e instanceof N)) throw e;
  var a = A(["katex-error"], [new De(t)]);
  return a.setAttribute("title", e.toString()), a.setAttribute("style", "color:" + n.errorColor), a;
}, Oa = function(e, t) {
  var n = new Pn(t);
  try {
    var a = ka(e, n);
    return jo(a, e, n);
  } catch (i) {
    return Bs(i, e, n);
  }
}, Ql = function(e, t) {
  var n = new Pn(t);
  try {
    var a = ka(e, n);
    return Vo(a, e, n);
  } catch (i) {
    return Bs(i, e, n);
  }
}, Kl = "0.17.0", Wl = { Span: Gt, Anchor: un, SymbolNode: De, SvgNode: Je, PathNode: dt, LineNode: In }, qs = { version: Kl, render: Fs, renderToString: Vl, ParseError: N, SETTINGS_SCHEMA: Qr, __parse: Ul, __renderToDomTree: Oa, __renderToHTMLTree: Ql, __setFontMetrics: Mo, __defineSymbol: s, __defineFunction: B, __defineMacro: g, __domTree: Wl };
var Yl = ["content"], fn = class r10 {
  html = "";
  contentRef;
  ngAfterViewInit() {
    this.render();
  }
  ngOnChanges(e) {
    e.html && this.render();
  }
  render() {
    let e = this.contentRef?.nativeElement;
    if (!e) return;
    e.innerHTML = this.html ?? "", e.querySelectorAll(".ql-formula[data-value]").forEach((n) => {
      let a = n.getAttribute("data-value");
      if (a) try {
        qs.render(a, n, { displayMode: false, throwOnError: false, errorColor: "#dc3545" });
        let i = n.querySelector(".katex-mathml");
        i && (i.style.border = "0", i.style.clip = "rect(1px, 1px, 1px, 1px)", i.style.clipPath = "inset(50%)", i.style.height = "1px", i.style.margin = "0", i.style.overflow = "hidden", i.style.padding = "0", i.style.position = "absolute", i.style.whiteSpace = "nowrap", i.style.width = "1px");
        let l = n.querySelector(".katex-html");
        l && (l.style.display = "inline-block", l.style.position = "relative");
      } catch {
        n.textContent = a;
      }
    });
  }
  static \u0275fac = function(t) {
    return new (t || r10)();
  };
  static \u0275cmp = ze({ type: r10, selectors: [["app-exam-attempt-rich-content"]], viewQuery: function(t, n) {
    if (t & 1 && Ga(Yl, 7), t & 2) {
      let a;
      $a(a = Ha()) && (n.contentRef = a.first);
    }
  }, inputs: { html: "html" }, standalone: true, features: [Fa, Ue], decls: 2, vars: 0, consts: [["content", ""], [1, "exam-attempt-rich-content__content"]], template: function(t, n) {
    t & 1 && z(0, "div", 1, 0);
  }, dependencies: [Fe], styles: [`

[_nghost-%COMP%] {
  display: block;
  width: 100%;
}`] });
};
function Xl(r15, e) {
  if (r15 & 1 && (h(0, "div", 20), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.errorMessage);
  }
}
function Zl(r15, e) {
  if (r15 & 1 && (h(0, "div", 21), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.successMessage);
  }
}
function Jl(r15, e) {
  r15 & 1 && (h(0, "div", 22)(1, "div", 23), v(2), k(3, "aceTranslate"), p()()), r15 & 2 && (c(2), w(O(3, 1, "Loading exam details...")));
}
function em(r15, e) {
  if (r15 & 1) {
    let t = he();
    Pe(0), h(1, "app-button", 106), k(2, "aceTranslate"), le("btnClick", function() {
      se(t);
      let a = E(2);
      return oe(a.publishAssessment());
    }), p(), Ee();
  }
  if (r15 & 2) {
    let t = E(2);
    c(), y("buttonText", O(2, 2, t.publishButtonLabel))("disabled", t.actionBusy || t.hasDuplicateMarkerSelection);
  }
}
function tm(r15, e) {
  if (r15 & 1 && (h(0, "span", 107), v(1), p()), r15 & 2) {
    let t, n = E().ngIf, a = E();
    y("ngClass", a.assessmentStatusClass(n.status)), c(), U(" ", ((t = a.overviewForm.get("assessmentStatus")) == null ? null : t.value) || a.displayValue(n.status), " ");
  }
}
function nm(r15, e) {
  if (r15 & 1 && (h(0, "option"), v(1), p()), r15 & 2) {
    let t = e.$implicit;
    c(), w(t);
  }
}
function rm(r15, e) {
  if (r15 & 1 && (h(0, "option"), v(1), p()), r15 & 2) {
    let t = e.$implicit;
    c(), w(t);
  }
}
function am(r15, e) {
  r15 & 1 && (h(0, "div", 108), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Loading assessment preview...")));
}
function im(r15, e) {
  r15 & 1 && (h(0, "div", 108), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "No assessment preview is available for this item.")));
}
function sm(r15, e) {
  if (r15 & 1 && (Pe(0), z(1, "app-exam-attempt-rich-content", 113), Ee()), r15 & 2) {
    let t = E(3);
    c(), y("html", t.renderDisplayHtml(t.previewInstructionText));
  }
}
function om(r15, e) {
  if (r15 & 1 && v(0), r15 & 2) {
    let t = E(3);
    w(t.previewInstructionText);
  }
}
function lm(r15, e) {
  if (r15 & 1 && (h(0, "div", 109)(1, "div", 110), v(2), k(3, "aceTranslate"), p(), h(4, "div", 111)(5, "div", 112), q(6, sm, 2, 1, "ng-container", 38)(7, om, 1, 1, "ng-template", null, 1, at), p()()()), r15 & 2) {
    let t = rt(8), n = E(2);
    c(2), w(O(3, 3, "Homework Instructions")), c(4), y("ngIf", n.hasDisplayRichContent(n.previewInstructionText))("ngIfElse", t);
  }
}
function mm(r15, e) {
  if (r15 & 1 && (h(0, "span", 123), v(1), p()), r15 & 2) {
    let t = E().$implicit;
    c(), U("", t.marks, " pt");
  }
}
function cm(r15, e) {
  if (r15 & 1 && (h(0, "span", 124), v(1), p()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), w(n.formatDateOnly(t.createdAt));
  }
}
function dm(r15, e) {
  if (r15 & 1 && (h(0, "div", 125)(1, "a", 126), v(2), k(3, "aceTranslate"), p()()), r15 & 2) {
    let t = e.ngIf;
    c(), y("href", t, kt), c(), w(O(3, 2, "Open attachment"));
  }
}
function um(r15, e) {
  if (r15 & 1 && (h(0, "span", 124), v(1), p()), r15 & 2) {
    let t = e.$implicit;
    c(), U(" ", t, " ");
  }
}
function pm(r15, e) {
  if (r15 & 1 && (h(0, "div", 127)(1, "div", 128), v(2), k(3, "aceTranslate"), p(), h(4, "div", 118), q(5, um, 2, 1, "span", 129), p()()), r15 & 2) {
    let t = E(4);
    c(2), w(O(3, 2, "Allowed Submission Formats")), c(3), y("ngForOf", t.homeworkSubmissionFormats);
  }
}
function hm(r15, e) {
  if (r15 & 1 && (h(0, "div", 111)(1, "div", 116)(2, "div", 117), v(3), k(4, "aceTranslate"), p(), h(5, "div", 118), q(6, mm, 2, 1, "span", 119)(7, cm, 2, 1, "span", 120), p()(), q(8, dm, 4, 4, "div", 121)(9, pm, 6, 4, "div", 122), p()), r15 & 2) {
    let t = e.$implicit, n = E(3);
    c(3), w(n.displayValue(t.fileName, O(4, 5, "Homework Attachment"))), c(3), y("ngIf", t.marks != null), c(), y("ngIf", t.createdAt), c(), y("ngIf", n.attachmentUrl(t.filePath)), c(), y("ngIf", n.homeworkSubmissionFormats.length);
  }
}
function gm(r15, e) {
  if (r15 & 1 && (h(0, "div", 109)(1, "div", 110), v(2), k(3, "aceTranslate"), p(), h(4, "div", 114), q(5, hm, 10, 7, "div", 115), p()()), r15 & 2) {
    let t = E(2);
    c(2), w(O(3, 3, "Homework Files and Submission Rules")), c(3), y("ngForOf", t.homeworkAttachments)("ngForTrackBy", t.trackByAttachment);
  }
}
function fm(r15, e) {
  r15 & 1 && (h(0, "span", 124), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Multiple Answers")));
}
function vm(r15, e) {
  if (r15 & 1 && (h(0, "span", 124), v(1), p()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), w(n.formatDifficulty(t.question == null ? null : t.question.difficulty));
  }
}
function xm(r15, e) {
  if (r15 & 1 && (Pe(0), z(1, "app-exam-attempt-rich-content", 113), Ee()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), y("html", n.renderDisplayHtml(n.questionText(t)));
  }
}
function bm(r15, e) {
  if (r15 & 1 && v(0), r15 & 2) {
    let t = E().$implicit, n = E(3);
    w(n.questionText(t));
  }
}
function _m(r15, e) {
  if (r15 & 1 && (z(0, "img", 134), k(1, "aceTranslate")), r15 & 2) {
    let t = e.ngIf;
    y("src", t, kt)("alt", O(1, 2, "Question reference image"));
  }
}
function ym(r15, e) {
  if (r15 & 1 && (Pe(0), z(1, "app-exam-attempt-rich-content", 113), Ee()), r15 & 2) {
    let t = E().$implicit, n = E(5);
    c(), y("html", n.renderDisplayHtml(n.optionLabel(t)));
  }
}
function Cm(r15, e) {
  if (r15 & 1 && v(0), r15 & 2) {
    let t = E().$implicit, n = E(5);
    w(n.optionLabel(t));
  }
}
function wm(r15, e) {
  r15 & 1 && (h(0, "span", 140), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Correct Answer")));
}
function Mm(r15, e) {
  if (r15 & 1 && (h(0, "div", 137)(1, "div", 138), q(2, ym, 2, 1, "ng-container", 38)(3, Cm, 1, 1, "ng-template", null, 3, at), p(), q(5, wm, 3, 3, "span", 139), p()), r15 & 2) {
    let t = e.$implicit, n = rt(4), a = E(5);
    de("exam-preview-option--correct", t.isCorrect), c(2), y("ngIf", a.hasDisplayRichContent(a.optionLabel(t)))("ngIfElse", n), c(3), y("ngIf", t.isCorrect);
  }
}
function Sm(r15, e) {
  if (r15 & 1 && (h(0, "div", 135)(1, "div", 128), v(2), k(3, "aceTranslate"), p(), q(4, Mm, 6, 5, "div", 136), p()), r15 & 2) {
    let t = E().$implicit;
    c(2), w(O(3, 2, "Answer Options")), c(2), y("ngForOf", t.options);
  }
}
function km(r15, e) {
  if (r15 & 1 && (h(0, "div", 131)(1, "div", 116)(2, "div", 117), v(3), p(), h(4, "div", 118)(5, "span", 123), v(6), p(), q(7, fm, 3, 3, "span", 120)(8, vm, 2, 1, "span", 120), h(9, "span", 124), v(10), p()()(), h(11, "div", 112), q(12, xm, 2, 1, "ng-container", 38)(13, bm, 1, 1, "ng-template", null, 2, at), p(), q(15, _m, 2, 4, "img", 132)(16, Sm, 5, 4, "div", 133), p()), r15 & 2) {
    let t = e.$implicit, n = e.index, a = rt(14), i = E(3);
    c(3), w(i.questionLabel(n + 1)), c(3), w(i.questionTypeLabel(t.question == null ? null : t.question.type)), c(), y("ngIf", t.question == null ? null : t.question.allowMultipleSelection), c(), y("ngIf", t.question == null ? null : t.question.difficulty), c(2), w(i.questionMarks(t)), c(2), y("ngIf", i.hasDisplayRichContent(i.questionText(t)))("ngIfElse", a), c(3), y("ngIf", i.questionImageUrl(t)), c(), y("ngIf", t.options.length);
  }
}
function Om(r15, e) {
  if (r15 & 1 && (h(0, "div", 109)(1, "div", 110), v(2), k(3, "aceTranslate"), p(), h(4, "div", 114), q(5, km, 17, 9, "div", 130), p()()), r15 & 2) {
    let t = E(2);
    c(2), w(O(3, 3, "Mandatory Questions")), c(3), y("ngForOf", t.mandatoryPreviewQuestions)("ngForTrackBy", t.trackByPreviewQuestion);
  }
}
function Pm(r15, e) {
  r15 & 1 && (h(0, "span", 124), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Multiple Answers")));
}
function Em(r15, e) {
  if (r15 & 1 && (h(0, "span", 124), v(1), p()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), w(n.formatDifficulty(t.question == null ? null : t.question.difficulty));
  }
}
function Im(r15, e) {
  if (r15 & 1 && (Pe(0), z(1, "app-exam-attempt-rich-content", 113), Ee()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), y("html", n.renderDisplayHtml(n.questionText(t)));
  }
}
function Am(r15, e) {
  if (r15 & 1 && v(0), r15 & 2) {
    let t = E().$implicit, n = E(3);
    w(n.questionText(t));
  }
}
function Tm(r15, e) {
  if (r15 & 1 && (z(0, "img", 134), k(1, "aceTranslate")), r15 & 2) {
    let t = e.ngIf;
    y("src", t, kt)("alt", O(1, 2, "Question reference image"));
  }
}
function Nm(r15, e) {
  if (r15 & 1 && (Pe(0), z(1, "app-exam-attempt-rich-content", 113), Ee()), r15 & 2) {
    let t = E().$implicit, n = E(5);
    c(), y("html", n.renderDisplayHtml(n.optionLabel(t)));
  }
}
function Dm(r15, e) {
  if (r15 & 1 && v(0), r15 & 2) {
    let t = E().$implicit, n = E(5);
    w(n.optionLabel(t));
  }
}
function Rm(r15, e) {
  r15 & 1 && (h(0, "span", 140), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Correct Answer")));
}
function Lm(r15, e) {
  if (r15 & 1 && (h(0, "div", 137)(1, "div", 138), q(2, Nm, 2, 1, "ng-container", 38)(3, Dm, 1, 1, "ng-template", null, 5, at), p(), q(5, Rm, 3, 3, "span", 139), p()), r15 & 2) {
    let t = e.$implicit, n = rt(4), a = E(5);
    de("exam-preview-option--correct", t.isCorrect), c(2), y("ngIf", a.hasDisplayRichContent(a.optionLabel(t)))("ngIfElse", n), c(3), y("ngIf", t.isCorrect);
  }
}
function zm(r15, e) {
  if (r15 & 1 && (h(0, "div", 135)(1, "div", 128), v(2), k(3, "aceTranslate"), p(), q(4, Lm, 6, 5, "div", 136), p()), r15 & 2) {
    let t = E().$implicit;
    c(2), w(O(3, 2, "Answer Options")), c(2), y("ngForOf", t.options);
  }
}
function Fm(r15, e) {
  if (r15 & 1 && (h(0, "div", 143)(1, "div", 116)(2, "div", 144), v(3), p(), h(4, "div", 118)(5, "span", 145), v(6), k(7, "aceTranslate"), p(), h(8, "span", 124), v(9), p(), q(10, Pm, 3, 3, "span", 120)(11, Em, 2, 1, "span", 120), h(12, "span", 124), v(13), p()()(), h(14, "div", 112), q(15, Im, 2, 1, "ng-container", 38)(16, Am, 1, 1, "ng-template", null, 4, at), p(), q(18, Tm, 2, 4, "img", 132)(19, zm, 5, 4, "div", 133), p()), r15 & 2) {
    let t = e.$implicit, n = e.index, a = rt(17), i = E(3);
    c(3), w(i.questionLabel(n + 1)), c(3), w(O(7, 10, "Optional")), c(3), w(i.questionTypeLabel(t.question == null ? null : t.question.type)), c(), y("ngIf", t.question == null ? null : t.question.allowMultipleSelection), c(), y("ngIf", t.question == null ? null : t.question.difficulty), c(2), w(i.questionMarks(t)), c(2), y("ngIf", i.hasDisplayRichContent(i.questionText(t)))("ngIfElse", a), c(3), y("ngIf", i.questionImageUrl(t)), c(), y("ngIf", t.options.length);
  }
}
function Bm(r15, e) {
  if (r15 & 1 && (h(0, "div", 109)(1, "div", 141), v(2), k(3, "aceTranslate"), p(), h(4, "div", 114), q(5, Fm, 20, 12, "div", 142), p()()), r15 & 2) {
    let t = E(2);
    c(2), w(O(3, 3, "Optional Questions")), c(3), y("ngForOf", t.optionalPreviewQuestions)("ngForTrackBy", t.trackByPreviewQuestion);
  }
}
function qm(r15, e) {
  r15 & 1 && (h(0, "div", 108), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "No rows match this metric view.")));
}
function Gm(r15, e) {
  if (r15 & 1 && (h(0, "div", 155), v(1), p()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), U(" ", n.learnerSecondaryName(t), " ");
  }
}
function $m(r15, e) {
  r15 & 1 && (h(0, "div", 156), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "Cheating attempt detected"), " "));
}
function Hm(r15, e) {
  if (r15 & 1 && (h(0, "div", 157)(1, "span", 158), v(2), p()()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), de("text-bg-danger", n.markerPassed(t, "FIRST_MARKER") === false)("text-bg-success", n.markerPassed(t, "FIRST_MARKER") === true), c(), U(" ", n.markerOutcomeLabel(t, "FIRST_MARKER"), " ");
  }
}
function jm(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 159), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.openCaseAttemptReview(a, "FIRST_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  r15 & 2 && (c(), U(" ", O(2, 1, "View Correction"), " "));
}
function Vm(r15, e) {
  if (r15 & 1 && (h(0, "div", 157)(1, "span", 158), v(2), p()()), r15 & 2) {
    let t = E().$implicit, n = E(3);
    c(), de("text-bg-danger", n.markerPassed(t, "SECOND_MARKER") === false)("text-bg-success", n.markerPassed(t, "SECOND_MARKER") === true), c(), U(" ", n.markerOutcomeLabel(t, "SECOND_MARKER"), " ");
  }
}
function Um(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 159), le("click", function() {
      se(t);
      let a = E().$implicit, i = E(3);
      return oe(i.openCaseAttemptReview(a, "SECOND_MARKER"));
    }), v(1), k(2, "aceTranslate"), p();
  }
  r15 & 2 && (c(), U(" ", O(2, 1, "View Correction"), " "));
}
function Qm(r15, e) {
  if (r15 & 1 && (h(0, "tr")(1, "td")(2, "div", 149), v(3), p(), q(4, Gm, 2, 1, "div", 150)(5, $m, 3, 3, "div", 151), p(), h(6, "td")(7, "span", 152), v(8), p()(), h(9, "td"), v(10), p(), h(11, "td")(12, "div"), v(13), p(), q(14, Hm, 3, 5, "div", 153)(15, jm, 3, 3, "button", 154), p(), h(16, "td")(17, "div"), v(18), p(), q(19, Vm, 3, 5, "div", 153)(20, Um, 3, 3, "button", 154), p(), h(21, "td"), v(22), p(), h(23, "td"), v(24), p()()), r15 & 2) {
    let t = e.$implicit, n = E(3);
    c(3), w(n.learnerPrimaryName(t)), c(), y("ngIf", n.learnerSecondaryName(t)), c(), y("ngIf", t.result.cheated), c(3), w(n.caseWorkflowLabel(t)), c(2), w(n.formatDateTime(t.result.submittedAt) || "--"), c(3), w(n.displayMarkerScore(t, "FIRST_MARKER")), c(), y("ngIf", n.markerPassed(t, "FIRST_MARKER") !== null), c(), y("ngIf", n.hasMarkerCorrection(t, "FIRST_MARKER")), c(3), w(n.displayMarkerScore(t, "SECOND_MARKER")), c(), y("ngIf", n.markerPassed(t, "SECOND_MARKER") !== null), c(), y("ngIf", n.hasMarkerCorrection(t, "SECOND_MARKER")), c(2), w(n.scoreWithPercentage(t.result.officialScore)), c(2), w(n.formatDateTime(t.result.releasedAt) || "--");
  }
}
function Km(r15, e) {
  if (r15 & 1 && (h(0, "div", 146)(1, "table", 147)(2, "thead")(3, "tr")(4, "th"), v(5), k(6, "aceTranslate"), p(), h(7, "th"), v(8), k(9, "aceTranslate"), p(), h(10, "th"), v(11), k(12, "aceTranslate"), p(), h(13, "th"), v(14), k(15, "aceTranslate"), p(), h(16, "th"), v(17), k(18, "aceTranslate"), p(), h(19, "th"), v(20), k(21, "aceTranslate"), p(), h(22, "th"), v(23), k(24, "aceTranslate"), p()()(), h(25, "tbody"), q(26, Qm, 25, 13, "tr", 148), p()()()), r15 & 2) {
    let t = E(2);
    c(5), w(O(6, 9, "Learner")), c(3), w(O(9, 11, "Workflow")), c(3), w(O(12, 13, "Submitted")), c(3), w(O(15, 15, "First Marker")), c(3), w(O(18, 17, "Second Marker")), c(3), w(O(21, 19, "Official")), c(3), w(O(24, 21, "Released")), c(3), y("ngForOf", t.filteredRows)("ngForTrackBy", t.trackByCaseRow);
  }
}
function Wm(r15, e) {
  r15 & 1 && (h(0, "div", 160), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "Marker assignment is locked after publish."), " "));
}
function Ym(r15, e) {
  if (r15 & 1 && (h(0, "option", 161), v(1), p()), r15 & 2) {
    let t = e.$implicit, n = E(2);
    y("value", n.markerValue(t)), c(), w(n.displayMarkerOption(t));
  }
}
function Xm(r15, e) {
  if (r15 & 1 && (h(0, "option", 161), v(1), p()), r15 & 2) {
    let t = e.$implicit, n = E(2);
    y("value", n.markerValue(t)), c(), w(n.displayMarkerOption(t));
  }
}
function Zm(r15, e) {
  r15 & 1 && (h(0, "div", 162), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), U(" ", O(2, 1, "First marker and second marker must be different."), " "));
}
function Jm(r15, e) {
  if (r15 & 1) {
    let t = he();
    Pe(0), h(1, "div", 24)(2, "div", 25)(3, "div", 26)(4, "div", 27)(5, "div", 28), v(6), p(), h(7, "h2", 29), v(8), p(), h(9, "div", 30)(10, "div", 31), v(11), k(12, "aceTranslate"), p(), h(13, "div", 32)(14, "span", 33)(15, "span", 34), v(16), k(17, "aceTranslate"), p(), h(18, "span", 35), v(19), p()(), h(20, "span", 36), v(21, "|"), p(), h(22, "span", 33)(23, "span", 34), v(24), k(25, "aceTranslate"), p(), h(26, "span", 35), v(27), p()(), h(28, "span", 36), v(29, "|"), p(), h(30, "span", 33)(31, "span", 34), v(32), k(33, "aceTranslate"), p(), h(34, "span", 35), v(35), p()()()()(), h(36, "div", 37), q(37, em, 3, 4, "ng-container", 38)(38, tm, 2, 2, "ng-template", null, 0, at), p()()()(), h(40, "app-tab-view", 39), rn("activeIndexChange", function(a) {
      se(t);
      let i = E();
      return nn(i.activeTabIndex, a) || (i.activeTabIndex = a), oe(a);
    }), h(41, "app-tab-panel", 40), k(42, "aceTranslate"), h(43, "form", 41)(44, "div", 42)(45, "div", 43)(46, "div", 44)(47, "div", 45)(48, "div", 46)(49, "h6", 47), v(50), p()(), h(51, "div", 25)(52, "div", 42)(53, "div", 48), z(54, "app-input", 49), p(), h(55, "div", 48), z(56, "app-input", 50), k(57, "aceTranslate"), p(), h(58, "div", 48), z(59, "app-input", 51), p()()()(), h(60, "div", 45)(61, "div", 46)(62, "h6", 47), v(63), k(64, "aceTranslate"), p()(), h(65, "div", 25)(66, "div", 42)(67, "div", 48), z(68, "app-input", 52), p(), h(69, "div", 48), z(70, "app-input", 53), k(71, "aceTranslate"), p(), h(72, "div", 48), z(73, "app-input", 54), k(74, "aceTranslate"), p()()()(), h(75, "div", 45)(76, "div", 46)(77, "h6", 47), v(78), k(79, "aceTranslate"), p()(), h(80, "div", 25)(81, "div", 42)(82, "div", 48), z(83, "app-input", 55), k(84, "aceTranslate"), p(), h(85, "div", 48), z(86, "app-input", 56), k(87, "aceTranslate"), p(), h(88, "div", 48), z(89, "app-input", 57), k(90, "aceTranslate"), p(), h(91, "div", 48), z(92, "app-input", 58), k(93, "aceTranslate"), p(), h(94, "div", 48), z(95, "app-input", 59), k(96, "aceTranslate"), p(), h(97, "div", 48), z(98, "app-input", 60), k(99, "aceTranslate"), p(), h(100, "div", 61), z(101, "app-input", 62), k(102, "aceTranslate"), p(), h(103, "div", 61), z(104, "app-input", 63), k(105, "aceTranslate"), p()()()(), h(106, "div", 45)(107, "div", 46)(108, "h6", 47), v(109), k(110, "aceTranslate"), p()(), h(111, "div", 25)(112, "div", 42)(113, "div", 61), z(114, "app-input", 64), k(115, "aceTranslate"), p(), h(116, "div", 61), z(117, "app-input", 65), k(118, "aceTranslate"), p(), h(119, "div", 61), z(120, "app-input", 66), k(121, "aceTranslate"), p(), h(122, "div", 61), z(123, "app-input", 67), k(124, "aceTranslate"), p(), h(125, "div", 8), z(126, "app-input", 68), k(127, "aceTranslate"), p()()()()()(), h(128, "div", 69)(129, "div", 44)(130, "div", 45)(131, "div", 46)(132, "h6", 47), v(133), k(134, "aceTranslate"), p()(), h(135, "div", 25)(136, "div", 42)(137, "div", 8), z(138, "app-input", 70), k(139, "aceTranslate"), p(), h(140, "div", 8), z(141, "app-input", 71), k(142, "aceTranslate"), p(), h(143, "div", 8), z(144, "app-input", 72), k(145, "aceTranslate"), p(), h(146, "div", 8)(147, "label", 73), v(148), k(149, "aceTranslate"), p(), h(150, "select", 74)(151, "option", 75), v(152), p(), q(153, nm, 2, 1, "option", 76), p()(), h(154, "div", 8)(155, "label", 73), v(156), k(157, "aceTranslate"), p(), h(158, "select", 74)(159, "option", 75), v(160), p(), q(161, rm, 2, 1, "option", 76), p()()()()(), h(162, "div", 45)(163, "div", 46)(164, "h6", 47), v(165), k(166, "aceTranslate"), p()(), h(167, "div", 25)(168, "div", 42)(169, "div", 8), z(170, "app-input", 77), k(171, "aceTranslate"), p(), h(172, "div", 8), z(173, "app-input", 78), k(174, "aceTranslate"), p(), h(175, "div", 8), z(176, "app-input", 79), k(177, "aceTranslate"), p(), h(178, "div", 8), z(179, "app-input", 80), k(180, "aceTranslate"), p()()()()()()()()(), h(181, "app-tab-panel", 40), k(182, "aceTranslate"), h(183, "div", 45)(184, "div", 81)(185, "div")(186, "h6", 47), v(187), k(188, "aceTranslate"), p()()(), h(189, "div", 25), q(190, am, 3, 3, "div", 82)(191, im, 3, 3, "div", 82)(192, lm, 9, 5, "div", 83)(193, gm, 6, 5, "div", 83)(194, Om, 6, 5, "div", 83)(195, Bm, 6, 5, "div", 83), p()()(), h(196, "app-tab-panel", 40), k(197, "aceTranslate"), h(198, "div", 45)(199, "div", 84)(200, "div")(201, "h6", 47), v(202), p(), h(203, "div", 85), v(204), p()()(), h(205, "div", 25), q(206, qm, 3, 3, "div", 82)(207, Km, 27, 23, "div", 86), p()()(), h(208, "app-tab-panel", 40), k(209, "aceTranslate"), h(210, "div", 42)(211, "div", 8)(212, "div", 45)(213, "div", 46)(214, "h6", 47), v(215), k(216, "aceTranslate"), p()(), h(217, "div", 25)(218, "div", 87)(219, "div", 88)(220, "div", 89), z(221, "i", 90), p(), h(222, "div", 91)(223, "div", 92), v(224), k(225, "aceTranslate"), p(), h(226, "div", 93), v(227), p()()(), h(228, "div", 88)(229, "div", 94), z(230, "i", 90), p(), h(231, "div", 91)(232, "div", 92), v(233), k(234, "aceTranslate"), p(), h(235, "div", 93), v(236), p()()()()()()(), h(237, "div", 8)(238, "div", 45)(239, "div", 46)(240, "h6", 47), v(241), k(242, "aceTranslate"), p()(), h(243, "div", 25), q(244, Wm, 3, 3, "div", 95), h(245, "app-tab-view")(246, "app-tab-panel", 40), k(247, "aceTranslate"), h(248, "div", 42)(249, "div", 96)(250, "div", 97)(251, "h6", 98), v(252), k(253, "aceTranslate"), p(), h(254, "p", 47), v(255), k(256, "aceTranslate"), p()()(), h(257, "div", 99)(258, "label", 73), v(259), k(260, "aceTranslate"), p(), h(261, "select", 100), rn("ngModelChange", function(a) {
      se(t);
      let i = E();
      return nn(i.assignmentForm.firstMarkerId, a) || (i.assignmentForm.firstMarkerId = a), oe(a);
    }), h(262, "option", 101), v(263), p(), q(264, Ym, 2, 2, "option", 102), p()()()(), h(265, "app-tab-panel", 40), k(266, "aceTranslate"), h(267, "div", 42)(268, "div", 96)(269, "div", 97)(270, "h6", 98), v(271), k(272, "aceTranslate"), p(), h(273, "p", 47), v(274), k(275, "aceTranslate"), p()()(), h(276, "div", 99)(277, "label", 73), v(278), k(279, "aceTranslate"), p(), h(280, "select", 100), rn("ngModelChange", function(a) {
      se(t);
      let i = E();
      return nn(i.assignmentForm.secondMarkerId, a) || (i.assignmentForm.secondMarkerId = a), oe(a);
    }), h(281, "option", 101), v(282), k(283, "aceTranslate"), p(), q(284, Xm, 2, 2, "option", 102), p(), q(285, Zm, 3, 3, "div", 103), p()()()(), h(286, "div", 104)(287, "app-button", 105), k(288, "aceTranslate"), le("btnClick", function() {
      se(t);
      let a = E();
      return oe(a.saveAssignment());
    }), p()()()()()()()(), Ee();
  }
  if (r15 & 2) {
    let t = e.ngIf, n = rt(39), a = E();
    c(6), w(a.heroAssessmentType(t.type)), c(2), w(a.displayAssessmentNameForHero()), c(3), Ze(" ", O(12, 173, "Course:"), " ", a.displayCourseName(), " "), c(5), w(O(17, 175, "Program:")), c(3), w(a.displayProgramName()), c(5), w(O(25, 177, "Stage:")), c(3), w(a.displayStageName()), c(5), w(O(33, 179, "Subject:")), c(3), w(a.displaySubjectName()), c(2), y("ngIf", a.needsPublishAssessment)("ngIfElse", n), c(3), tn("activeIndex", a.activeTabIndex), c(), y("header", O(42, 181, "Overview")), c(2), y("formGroup", a.overviewForm), c(7), w(a.assessmentDetailsTitle(t.type)), c(4), y("hasLabel", true)("inputLabel", a.assessmentNameLabel(t.type))("disabledInput", true)("parentFormGroup", a.overviewForm), c(2), y("hasLabel", true)("inputLabel", O(57, 183, "Native Name"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", a.assessmentTypeFieldLabel(t.type))("disabledInput", true)("parentFormGroup", a.overviewForm), c(4), w(O(64, 185, "Schedule")), c(5), y("hasLabel", true)("inputLabel", a.assessmentStatusFieldLabel(t.type))("disabledInput", true)("parentFormGroup", a.overviewForm), c(2), y("hasLabel", true)("inputLabel", O(71, 187, "Scheduled Start"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(74, 189, "Scheduled End"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(5), w(O(79, 191, "Assessment Rules")), c(5), y("hasLabel", true)("inputLabel", O(84, 193, "Total Marks"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(87, 195, "Pass Mark"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(90, 197, "Time Limit"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(93, 199, "Question Count"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(96, 201, "Optional Questions"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(99, 203, "Max Attempts"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(102, 205, "Difficulty"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(105, 207, "Review After Due Date"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(5), w(O(110, 209, "Assessment Totals")), c(5), y("hasLabel", true)("inputLabel", O(115, 211, "Total Learners"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(118, 213, "Submitted"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(121, 215, "Released"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(124, 217, "Pending"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(127, 219, "Needs Decision"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(7), w(O(134, 221, "Curriculum Context")), c(5), y("hasLabel", true)("inputLabel", O(139, 223, "Stage"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(142, 225, "Subject"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(145, 227, "Course"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(4), w(O(149, 229, "Topics")), c(2), y("value", ""), c(2), w(a.topicsPlaceholder), c(), y("ngForOf", a.topicOptions), c(3), w(O(157, 231, "Lessons")), c(2), y("value", ""), c(2), w(a.lessonsPlaceholder), c(), y("ngForOf", a.lessonOptions), c(4), w(O(166, 233, "Marker Assignment")), c(5), y("hasLabel", true)("inputLabel", O(171, 235, "Default Instructor"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(174, 237, "First Marker"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(177, 239, "Second Marker"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(3), y("hasLabel", true)("inputLabel", O(180, 241, "Latest Submission"))("disabledInput", true)("parentFormGroup", a.overviewForm), c(2), y("header", O(182, 243, "Preview")), c(6), w(O(188, 245, "Assessment Preview")), c(3), y("ngIf", a.assessmentPreviewLoading), c(), y("ngIf", !a.assessmentPreviewLoading && !a.hasAssessmentPreview), c(), y("ngIf", !a.assessmentPreviewLoading && t.type === "ASSIGNMENT" && a.previewInstructionText), c(), y("ngIf", !a.assessmentPreviewLoading && t.type === "ASSIGNMENT" && a.homeworkAttachments.length), c(), y("ngIf", !a.assessmentPreviewLoading && a.mandatoryPreviewQuestions.length), c(), y("ngIf", !a.assessmentPreviewLoading && a.optionalPreviewQuestions.length), c(), y("header", O(197, 247, "Cases")), c(6), w(a.caseViewLabel), c(2), U(" ", a.caseCountLabel, " "), c(2), y("ngIf", !a.filteredRows.length), c(), y("ngIf", a.filteredRows.length), c(), y("header", O(209, 249, "Marker Setup")), c(7), w(O(216, 251, "Current Marker Rules")), c(9), w(O(225, 253, "First Marker")), c(3), w(a.displayMarkerName(a.assignmentForm.firstMarkerId, t.firstMarkerName || t.instructorName, t.firstMarkerNameNative || t.instructorNameNative)), c(6), w(O(234, 255, "Second Marker")), c(3), w(a.displayMarkerName(a.assignmentForm.secondMarkerId, t.secondMarkerName, t.secondMarkerNameNative)), c(5), w(O(242, 257, "Assignment Controls")), c(3), y("ngIf", a.isPublishedAssessment), c(2), y("header", O(247, 259, "First Marker")), c(6), w(O(253, 261, "First Marker Assignment")), c(3), w(O(256, 263, "The course instructor remains the default first marker unless Admin assigns a different instructor for this assessment.")), c(4), w(O(260, 265, "First Marker")), c(2), tn("ngModel", a.assignmentForm.firstMarkerId), y("disabled", a.isPublishedAssessment), c(2), w(a.defaultInstructorOptionLabel()), c(), y("ngForOf", a.firstMarkerOptions), c(), y("header", O(266, 267, "Second Marker")), c(6), w(O(272, 269, "Second Marker Assignment")), c(3), w(O(275, 271, "Assign a different instructor who will take over moderated submissions when second review is required.")), c(4), w(O(279, 273, "Second Marker")), c(2), tn("ngModel", a.assignmentForm.secondMarkerId), y("disabled", a.isPublishedAssessment), c(2), w(O(283, 275, "Not assigned")), c(2), y("ngForOf", a.eligibleMarkers), c(), y("ngIf", a.hasDuplicateMarkerSelection), c(2), y("buttonText", O(288, 277, "Save"))("disabled", a.actionBusy || a.isPublishedAssessment || !a.hasUnsavedMarkerChanges || a.hasDuplicateMarkerSelection);
  }
}
var vn = class r11 {
  constructor(e, t, n, a, i, l, m, u, f, _, M) {
    this.document = e;
    this.route = t;
    this.router = n;
    this.studentExamsService = a;
    this.curriculumService = i;
    this.dialogService = l;
    this.assessmentNotificationService = m;
    this.courseManagementService = u;
    this.learnerManagementService = f;
    this.translationService = _;
    this.appLanguageService = M;
  }
  brandingTerms = Rt(Qe);
  destroy$ = new St();
  selectedLanguage = (localStorage.getItem("appLang") || "en").toLowerCase();
  examId = "";
  rows = [];
  summary = null;
  loading = false;
  actionBusy = false;
  errorMessage = null;
  successMessage = null;
  eligibleMarkers = [];
  activeTab = "first";
  activeTabIndex = 0;
  activeCaseView = "all";
  assessmentPreviewLoading = false;
  previewQuestions = [];
  homeworkAttachments = [];
  topicName = null;
  lessonName = null;
  topicOptions = [];
  lessonOptions = [];
  curriculumDebug = { topicIds: [], lessonIds: [], topicLookup: "idle", lessonLookup: "idle", topicResolvedName: "--", lessonResolvedName: "--", topicSource: "--", lessonSource: "--" };
  overviewForm = new Xa({ assessmentId: new ne(""), assessmentName: new ne(""), assessmentNameNative: new ne(""), assessmentType: new ne(""), assessmentStatus: new ne(""), course: new ne(""), courseId: new ne(""), stage: new ne(""), subject: new ne(""), scheduledStart: new ne(""), scheduledEnd: new ne(""), totalMarks: new ne(""), passMark: new ne(""), timeLimit: new ne(""), questionCount: new ne(""), optionalQuestionCount: new ne(""), maxAttempts: new ne(""), difficulty: new ne(""), reviewAfterDue: new ne(""), topicId: new ne(""), lessonId: new ne(""), defaultInstructor: new ne(""), firstMarker: new ne(""), secondMarker: new ne(""), latestSubmission: new ne(""), totalLearners: new ne(""), submittedLearners: new ne(""), releasedLearners: new ne(""), pendingLearners: new ne(""), needsDecisionLearners: new ne("") });
  assignmentForm = { firstMarkerId: "", secondMarkerId: "" };
  savedAssignmentForm = { firstMarkerId: "", secondMarkerId: "" };
  ngOnInit() {
    this.examId = this.route.snapshot.paramMap.get("assessmentId") ?? "", this.appLanguageService.selectedLanguage$.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.selectedLanguage = (e?.isoCode || this.selectedLanguage || "en").toLowerCase(), this.refreshOverviewForm();
    }), this.route.queryParamMap.subscribe((e) => {
      this.activeCaseView = this.parseCaseView(e.get("view"));
    }), this.load();
  }
  ngOnDestroy() {
    this.destroy$.next(), this.destroy$.complete();
  }
  get primaryRow() {
    return this.rows[0] ?? null;
  }
  get primaryAssessment() {
    return this.primaryRow?.assessment ?? this.summary?.assessment ?? null;
  }
  get primaryCourse() {
    return this.primaryRow?.course ?? this.summary?.course ?? null;
  }
  get needsOfficialSelectionCount() {
    return this.rows.filter((e) => e.result.firstMarkerScore != null && e.result.secondMarkerScore != null && e.result.officialMarkerRole == null).length;
  }
  get releasedCount() {
    return this.rows.filter((e) => !!e.result.releasedAt).length;
  }
  get submittedCount() {
    return this.rows.filter((e) => !!e.result.submittedAt).length;
  }
  get pendingReleaseCount() {
    return this.rows.filter((e) => this.isPending(e)).length;
  }
  get filteredRows() {
    switch (this.activeCaseView) {
      case "submitted":
        return this.rows.filter((e) => this.isSubmitted(e));
      case "needs_decision":
        return this.rows.filter((e) => this.isNeedsDecision(e));
      case "released":
        return this.rows.filter((e) => this.isReleased(e));
      case "pending":
        return this.rows.filter((e) => this.isPending(e));
      case "all":
      default:
        return this.rows;
    }
  }
  get caseViewLabel() {
    switch (this.activeCaseView) {
      case "submitted":
        return this.translationService.translate("Submitted");
      case "needs_decision":
        return this.translationService.translate("Needs Decision");
      case "released":
        return this.translationService.translate("Released");
      case "pending":
        return this.translationService.translate("Pending");
      case "all":
      default:
        return this.translationService.translate("Total Cases");
    }
  }
  get caseCountLabel() {
    return `${this.translationService.translate("Showing")} ${this.filteredRows.length} ${this.translationService.translate("of")} ${this.rows.length} ${this.translationService.translate(this.rows.length === 1 ? "learner case" : "learner cases")}.`;
  }
  get breadcrumbItems() {
    return [{ label: this.translationService.translate("Assessments List"), url: "/main/students-exams/list" }, { label: this.translationService.translate("Assessment Detail") }];
  }
  get topicsPlaceholder() {
    return this.optionsPlaceholder(this.topicOptions.length, this.primaryAssessment?.topicId);
  }
  get lessonsPlaceholder() {
    return this.optionsPlaceholder(this.lessonOptions.length, this.primaryAssessment?.lessonId);
  }
  get latestSubmissionLabel() {
    return this.formatDateTime(this.summary?.latestSubmittedAt) || "--";
  }
  get mandatoryPreviewQuestions() {
    return this.previewQuestions.filter((e) => !e.assessmentQuestion.optionalQuestion);
  }
  get optionalPreviewQuestions() {
    return this.previewQuestions.filter((e) => !!e.assessmentQuestion.optionalQuestion);
  }
  get previewInstructionText() {
    return this.homeworkAttachments.map((t) => this.pickContentText(t.instructionsEn, void 0, "").trim()).find((t) => t.length > 0) ?? "";
  }
  get homeworkSubmissionFormats() {
    let e = this.homeworkAttachments.flatMap((t) => this.normalizeSubmissionFormats(t.allowedSubmissionFormats));
    return [...new Set(e)];
  }
  get hasAssessmentPreview() {
    return this.previewQuestions.length > 0 || this.homeworkAttachments.length > 0 || this.previewInstructionText.length > 0;
  }
  pickNameForSurface(e, t, n = "--") {
    let a = (e ?? "").trim(), i = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? i || a || n : a || i || n;
  }
  pickContentText(e, t, n = "--") {
    let a = (e ?? "").trim(), i = (t ?? "").trim();
    return this.selectedLanguage === "en" ? a || i || n : i || a || n;
  }
  primaryLearnerName(e, t) {
    let n = (e ?? "").trim(), a = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? a || n || "--" : n || a || "--";
  }
  secondaryLearnerName(e, t) {
    let n = (e ?? "").trim(), a = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? a && n && a !== n ? n : "" : this.selectedLanguage === "en" && n && a && n !== a ? a : "";
  }
  displayMarkerName(e, t, n) {
    if (!e && !t && !n) return "--";
    let a = this.eligibleMarkers.find((i) => this.sameMarkerIdentity(i, e));
    return this.pickNameForSurface(a?.display_name_en ?? a?.displayNameEn ?? t ?? a?.userName ?? a?.username ?? a?.email ?? e ?? "--", a?.display_name_native ?? a?.displayNameNative ?? n ?? null, "--");
  }
  displayValue(e, t = "--") {
    return e?.trim() ? e : t;
  }
  displayProgramName() {
    let e = this.primaryCourse;
    return this.pickNameForSurface(e?.programNameEn ?? e?.programName, e?.programNameNative, e?.programId ?? "--");
  }
  displayAssessmentNameEn() {
    return this.pickNameForSurface(this.primaryAssessment?.nameEn, this.primaryAssessment?.nameNative, this.primaryAssessment?.id ?? "--");
  }
  displayAssessmentNameNative() {
    return this.displayValue(this.primaryAssessment?.nameNative);
  }
  displayAssessmentNameForHero() {
    return this.pickNameForSurface(this.primaryAssessment?.nameEn, this.primaryAssessment?.nameNative, this.primaryAssessment?.id ?? "--");
  }
  displayCourseName() {
    return this.pickNameForSurface(this.primaryCourse?.courseNameEn ?? this.primaryAssessment?.courseName, this.primaryCourse?.courseNameNative ?? this.primaryAssessment?.courseNameNative, this.primaryAssessment?.courseId ?? "--");
  }
  displayStageName() {
    return this.pickNameForSurface(this.primaryCourse?.programmeStageNameEn, this.primaryCourse?.programmeStageNameNative, "--");
  }
  displaySubjectName() {
    return this.pickNameForSurface(this.primaryCourse?.subjectNameEn, this.primaryCourse?.subjectNameNative, "--");
  }
  learnerPrimaryName(e) {
    return this.primaryLearnerName(e.result.learnerDisplayNameEn, e.result.learnerDisplayNameNative);
  }
  learnerSecondaryName(e) {
    return this.secondaryLearnerName(e.result.learnerDisplayNameEn, e.result.learnerDisplayNameNative);
  }
  assessmentDetailsTitle(e) {
    return `${this.assessmentEntityLabel(e)} ${this.translationService.translate("Details")}`;
  }
  assessmentNameLabel(e) {
    return `${this.assessmentEntityLabel(e)} ${this.translationService.translate("Name")}`;
  }
  assessmentTypeFieldLabel(e) {
    return `${this.assessmentEntityLabel(e)} ${this.translationService.translate("Type")}`;
  }
  assessmentStatusFieldLabel(e) {
    return `${this.assessmentEntityLabel(e)} ${this.translationService.translate("Status")}`;
  }
  formatAssessmentStatus(e) {
    switch ((e ?? "").toUpperCase()) {
      case "PUBLISHED":
        return this.translationService.translate("Published");
      case "COMPLETED":
        return this.translationService.translate("Completed");
      case "DRAFT":
        return this.translationService.translate("Draft");
      default:
        return this.displayValue(e);
    }
  }
  get needsPublishAssessment() {
    return (this.primaryAssessment?.status ?? "").toUpperCase() === "COMPLETED";
  }
  assessmentStatusClass(e) {
    let t = (e ?? "").toUpperCase();
    return t === "PUBLISHED" ? "exam-status-badge--published" : t === "DRAFT" ? "exam-status-badge--draft" : "exam-status-badge--default";
  }
  get isPublishedAssessment() {
    return (this.primaryAssessment?.status ?? "").toUpperCase() === "PUBLISHED";
  }
  get hasUnsavedMarkerChanges() {
    return this.normalizeMarkerSelection(this.assignmentForm.firstMarkerId) !== this.normalizeMarkerSelection(this.savedAssignmentForm.firstMarkerId) || this.normalizeMarkerSelection(this.assignmentForm.secondMarkerId) !== this.normalizeMarkerSelection(this.savedAssignmentForm.secondMarkerId);
  }
  get hasDuplicateMarkerSelection() {
    return this.markersRepresentSamePerson();
  }
  get firstMarkerOptions() {
    return this.eligibleMarkers.filter((e) => !this.isDefaultInstructorMarker(e));
  }
  get publishButtonLabel() {
    return this.hasUnsavedMarkerChanges ? "Publish & Save" : "Publish";
  }
  publishAssessment() {
    let e = this.primaryAssessment;
    if (!e || this.actionBusy || this.isPublishedAssessment || this.hasDuplicateMarkerSelection) {
      this.hasDuplicateMarkerSelection && (this.errorMessage = this.translationService.translate("First marker and second marker must be different."));
      return;
    }
    let t = this.hasUnsavedMarkerChanges ? this.translationService.translate("This will save the updated marker assignment and publish the assessment. Do you want to continue?") : this.translationService.translate("This will publish the assessment. Do you want to continue?");
    this.dialogService.openDialog({ title: this.translationService.translate("Confirm Publish"), content: t }).afterClosed().subscribe((n) => {
      n?.event === "confirm" && this.executePublishAssessment(e);
    });
  }
  executePublishAssessment(e) {
    let t = this.hasUnsavedMarkerChanges;
    this.actionBusy = true, this.errorMessage = null, this.successMessage = null, this.persistMarkerAssignment(e).pipe(nt(() => this.studentExamsService.updateAssessmentStatus(e.id, "PUBLISHED"))).subscribe({ next: (n) => {
      this.applyUpdatedAssessment(n), this.studentExamsService.resetExamCaches(), this.loadEligibleMarkers(), this.refreshOverviewForm();
      let a = t ? this.translationService.translate("Marker assignment saved and assessment published.") : this.translationService.translate("Assessment published."), i = this.assessmentNotificationDetails(e), l = [this.assessmentNotificationService.notifyAssessmentPublished(e.courseId, i), this.assessmentNotificationService.notifyAssessmentCreatorPublished(e.instructorId ?? "", i), this.assessmentNotificationService.notifyPublishedMarkerAssignments(this.markerNotificationAssignments(n), i)];
      Oe(l).subscribe({ next: () => this.completeSuccessfulAssessmentAction(a), error: () => this.completeSuccessfulAssessmentAction(a, true) });
    }, error: () => {
      this.actionBusy = false, this.errorMessage = t ? this.translationService.translate("Failed to save marker assignment and publish assessment.") : this.translationService.translate("Failed to publish assessment.");
    } });
  }
  formatDateTime(e) {
    if (!e) return "";
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? e : new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(t);
  }
  formatDateOnly(e) {
    if (!e) return "--";
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? e : new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric" }).format(t);
  }
  formatAssessmentType(e) {
    switch ((e ?? "").toUpperCase()) {
      case "QUIZ":
        return this.translationService.translate("Quiz");
      case "EXAM":
        return this.translationService.translate("Exam");
      case "ASSIGNMENT":
      case "HOMEWORK":
        return this.translationService.translate("Homework");
      default:
        return this.displayValue(e);
    }
  }
  heroAssessmentType(e) {
    switch ((e ?? "").toUpperCase()) {
      case "QUIZ":
        return this.translationService.translate("Quiz");
      case "EXAM":
        return this.translationService.translate("Exam");
      case "ASSIGNMENT":
        return this.translationService.translate("Homework");
      default:
        return this.displayValue(e);
    }
  }
  assessmentEntityLabel(e) {
    let t = this.heroAssessmentType(e);
    return t === "--" ? this.translationService.translate("Assessment") : t;
  }
  formatDifficulty(e) {
    switch ((e ?? "").toUpperCase()) {
      case "EASY":
        return this.translationService.translate("Easy");
      case "MEDIUM":
        return this.translationService.translate("Medium");
      case "HARD":
        return this.translationService.translate("Hard");
      default:
        return this.displayValue(e);
    }
  }
  formatMinutes(e) {
    return e != null ? `${e} ${this.translationService.translate("min")}` : "--";
  }
  formatBoolean(e, t = "Yes", n = "No") {
    return e == null ? "--" : this.translationService.translate(e ? t : n);
  }
  displayMarkerOption(e) {
    return this.pickNameForSurface(e.display_name_en ?? e.displayNameEn ?? e.userName ?? e.username ?? e.email ?? e.id, e.display_name_native ?? e.displayNameNative ?? null, e.id);
  }
  defaultInstructorOptionLabel() {
    let e = this.primaryAssessment, t = this.displayMarkerName(e?.instructorId, e?.instructorName, e?.instructorNameNative), n = this.translationService.translate("Default Instructor");
    return t !== "--" ? `${t} (${n})` : this.translationService.translate("Use default instructor");
  }
  markerValue(e) {
    return this.markerIdentityKey(e) ?? "";
  }
  questionText(e) {
    return this.pickContentText(e.question?.questionTextEn, e.question?.questionTextNative, this.translationService.translate("Question text unavailable"));
  }
  questionLabel(e) {
    return `${this.translationService.translate("Question")} ${e}`;
  }
  questionTypeLabel(e) {
    switch ((e ?? "").toUpperCase()) {
      case "MCQ":
        return this.translationService.translate("MCQ");
      case "SHORT_ANSWER":
        return this.translationService.translate("Short Answer");
      case "ESSAY":
        return this.translationService.translate("Essay");
      case "TRUE_FALSE":
        return this.translationService.translate("True False");
      case "MATCHING":
        return this.translationService.translate("Matching");
      default:
        return this.displayValue(e, this.translationService.translate("Question"));
    }
  }
  optionLabel(e) {
    return this.pickContentText(e.optionTextEn, e.optionTextNative, e.id);
  }
  questionMarks(e) {
    let t = e.assessmentQuestion.marks;
    return t != null ? `${t} ${this.translationService.translate("Points")}` : e.question?.marks != null ? `${e.question.marks} ${this.translationService.translate("Points")}` : "--";
  }
  correctOptions(e) {
    return e.options.filter((t) => t.isCorrect);
  }
  hasDisplayRichContent(e) {
    return this.hasFormulaOrHtml(this.normalizeDisplayContent(e));
  }
  renderDisplayHtml(e) {
    return this.normalizeDisplayContent(e);
  }
  questionImageUrl(e) {
    return this.mediaUrl(e.question?.questionImagePath);
  }
  attachmentUrl(e) {
    return this.mediaUrl(e);
  }
  trackByCaseRow(e, t) {
    return t.result.id;
  }
  trackByPreviewQuestion(e, t) {
    return t.assessmentQuestion.id;
  }
  trackByAttachment(e, t) {
    return t.id;
  }
  load() {
    if (!this.examId) {
      this.errorMessage = this.translationService.translate("Exam not found.");
      return;
    }
    this.loading = true, this.errorMessage = null, this.successMessage = null, Oe({ summaries: this.studentExamsService.getExamSummaries(), rows: this.studentExamsService.getExamCasesForAssessment(this.examId) }).subscribe({ next: ({ summaries: e, rows: t }) => {
      if (this.summary = e.find((n) => n.assessment.id === this.examId) ?? null, !this.summary) {
        this.errorMessage = this.translationService.translate("Exam not found."), this.loading = false;
        return;
      }
      this.populateRows(t);
    }, error: () => {
      this.rows = [], this.summary = null, this.topicName = null, this.lessonName = null, this.refreshOverviewForm(), this.previewQuestions = [], this.homeworkAttachments = [], this.loading = false, this.errorMessage = this.translationService.translate("Failed to load exam detail.");
    } });
  }
  saveAssignment() {
    let e = this.primaryAssessment;
    if (!e || this.actionBusy || this.isPublishedAssessment || this.hasDuplicateMarkerSelection) {
      this.hasDuplicateMarkerSelection && (this.errorMessage = this.translationService.translate("First marker and second marker must be different."));
      return;
    }
    this.actionBusy = true, this.errorMessage = null, this.successMessage = null, this.persistMarkerAssignment(e).subscribe({ next: (t) => {
      this.applyUpdatedAssessment(t), this.refreshOverviewForm(), this.actionBusy = false, this.successMessage = this.translationService.translate("Marker assignment updated.");
    }, error: () => {
      this.actionBusy = false, this.errorMessage = this.translationService.translate("Failed to update marker assignment.");
    } });
  }
  goBack() {
    this.router.navigate(["/main/students-exams/list"]);
  }
  caseWorkflowLabel(e) {
    return this.isReleased(e) ? this.translationService.translate("Released") : this.isNeedsDecision(e) ? this.translationService.translate("Needs Admin Decision") : this.isPendingMarkerWork(e) ? this.translationService.translate("Pending Marker Work") : this.isSubmitted(e) ? this.translationService.translate("Ready to Release") : this.translationService.translate("Haven\u2019t Submitted");
  }
  scoreWithPercentage(e) {
    if (e == null) return "--";
    let t = this.primaryAssessment?.totalMarks ?? null;
    if (t == null || t <= 0) return this.formatScoreNumber(e);
    let n = Math.min(e, t), a = Math.max(e - t, 0), i = e / t * 100, l = this.formatScoreNumber(n), m = a > 0 ? ` (+${this.formatScoreNumber(a)} bonus)` : "", u = this.formatScoreNumber(t);
    return `${l} / ${u}${m}  (${this.formatScorePercentage(i)})`;
  }
  displayMarkerScore(e, t) {
    let n = t === "SECOND_MARKER" ? e.result.secondMarkerScore : e.result.firstMarkerScore;
    return n == null ? "--" : this.isAutoGradedMcq(e) ? this.formatMarkerScore(n) : (t === "SECOND_MARKER" ? this.hasSecondMarkerReview(e) : this.hasFirstMarkerReview(e)) ? this.formatMarkerScore(n) : "--";
  }
  markerOutcomeLabel(e, t) {
    let n = this.markerPassed(e, t);
    return n === true ? this.translationService.translate("Passed") : n === false ? this.translationService.translate("Failed") : "--";
  }
  markerPassed(e, t) {
    let n = t === "SECOND_MARKER" ? e.result.secondMarkerScore : e.result.firstMarkerScore;
    if (n == null || !this.isAutoGradedMcq(e) && !(t === "SECOND_MARKER" ? this.hasSecondMarkerReview(e) : this.hasFirstMarkerReview(e))) return null;
    let a = this.primaryAssessment?.passMark, i = this.primaryAssessment?.totalMarks;
    return a == null ? null : (i != null && i > 0 ? n / i * 100 : n) >= a;
  }
  hasMarkerCorrection(e, t) {
    return t === "SECOND_MARKER" ? this.hasSecondMarkerReview(e) : this.hasFirstMarkerReview(e);
  }
  openCaseAttemptReview(e, t) {
    if (!this.examId || !e.result.id) return;
    let n = this.primaryAssessment, a = t === "SECOND_MARKER" ? this.displayMarkerName(n?.secondMarkerId, n?.secondMarkerName, n?.secondMarkerNameNative) : this.displayMarkerName(n?.firstMarkerId ?? n?.instructorId, n?.firstMarkerName ?? n?.instructorName, n?.firstMarkerNameNative ?? n?.instructorNameNative);
    this.router.navigate(["/main/students-exams/list", this.examId, "reviews", e.result.id], { queryParams: { markerRole: t, markerName: a !== "--" ? a : null } });
  }
  populateRows(e) {
    let t = this.summary?.assessment.courseId?.trim();
    if (!t) {
      this.applyCaseRows(e);
      return;
    }
    Oe({ enrolledLearnerIds: this.courseManagementService.getEnrolledLearnerIdsByCourse(t).pipe(ye(() => ie([]))), learners: this.learnerManagementService.getLearners(0, 5e3).pipe(ye(() => ie([]))) }).subscribe({ next: ({ enrolledLearnerIds: n, learners: a }) => {
      let i = this.normalizeList(a), l = /* @__PURE__ */ new Map();
      i.forEach((S) => {
        [S.id, S.userId].map((P) => P?.trim()).filter((P) => !!P).forEach((P) => l.set(P, S));
      });
      let m = /* @__PURE__ */ new Set(), u = (S) => {
        let P = S?.trim();
        if (!P) return;
        m.add(P);
        let R = l.get(P);
        [R?.id, R?.userId].map((L) => L?.trim()).filter((L) => !!L).forEach((L) => m.add(L));
      };
      e.forEach((S) => u(S.result.learnerId));
      let f = new Set(e.map((S) => this.learnerNameKey(S.result.learnerDisplayNameEn, S.result.learnerDisplayNameNative)).filter((S) => !!S)), _ = new Map(i.flatMap((S) => [S.id, S.userId].map((P) => P?.trim()).filter((P) => !!P).map((P) => [P, { en: S.displayNameEn ?? S.userName ?? S.id ?? "--", native: S.displayNameNative ?? null }]))), M = n.map((S) => S?.trim()).filter((S) => {
        if (!S || m.has(S)) return false;
        let P = _.get(S), R = this.learnerNameKey(P?.en, P?.native);
        return !R || !f.has(R);
      }).map((S) => {
        let P = _.get(S);
        return { assessment: this.summary.assessment, course: this.summary.course, result: { id: `not-submitted:${this.examId}:${S}`, assessmentId: this.examId, learnerId: S, learnerDisplayNameEn: P?.en ?? S, learnerDisplayNameNative: P?.native ?? null, status: "IN_PROGRESS", submittedAt: null, firstMarkerScore: null, secondMarkerScore: null, officialScore: null, releasedAt: null } };
      });
      this.applyCaseRows([...e, ...M]);
    }, error: () => this.applyCaseRows(e) });
  }
  applyCaseRows(e) {
    this.rows = e.sort((n, a) => {
      let i = (a.result.submittedAt ?? "").localeCompare(n.result.submittedAt ?? "");
      return i !== 0 ? i : (n.result.learnerDisplayNameEn ?? "").localeCompare(a.result.learnerDisplayNameEn ?? "");
    });
    let t = this.primaryAssessment;
    this.assignmentForm = { firstMarkerId: this.initialFirstMarkerSelection(t), secondMarkerId: t?.secondMarkerId ?? "" }, this.savedAssignmentForm = xe({}, this.assignmentForm), this.loadEligibleMarkers(), this.loadTopicAndLessonNames(), this.refreshOverviewForm(), this.loadAssessmentPreview(), this.loading = false;
  }
  loadEligibleMarkers() {
    let e = this.primaryAssessment;
    if (!e) {
      this.eligibleMarkers = [];
      return;
    }
    this.studentExamsService.getEligibleMarkers(this.primaryCourse?.programmeStageId, this.primaryCourse?.subjectId).subscribe({ next: (t) => {
      let n = [{ id: e.instructorId, displayNameEn: e.instructorName }, { id: e.firstMarkerId ?? e.instructorId, displayNameEn: e.firstMarkerName ?? e.instructorName }, { id: e.secondMarkerId, displayNameEn: e.secondMarkerName }], a = [];
      n.forEach((l) => {
        l.id && a.push({ id: l.id, displayNameEn: l.displayNameEn });
      });
      let i = a.filter((l) => !t.some((m) => this.sameMarkerIdentity(m, l.id))).map((l) => ({ id: l.id, instructorId: l.id, displayNameEn: l.displayNameEn ?? l.id }));
      this.eligibleMarkers = this.dedupeEligibleMarkers([...i, ...t]), this.assignmentForm.firstMarkerId = this.normalizeFirstMarkerSelection(this.readAssignedMarkerValue(this.assignmentForm.firstMarkerId) || this.readAssignedMarkerValue(e.firstMarkerId) || this.assignmentForm.firstMarkerId || e.firstMarkerId || ""), this.assignmentForm.secondMarkerId = this.readAssignedMarkerValue(this.assignmentForm.secondMarkerId) || this.readAssignedMarkerValue(e.secondMarkerId) || this.assignmentForm.secondMarkerId || e.secondMarkerId || "", this.savedAssignmentForm = xe({}, this.assignmentForm);
    }, error: () => {
      this.eligibleMarkers = [];
    } });
  }
  readAssignedMarkerValue(e) {
    if (!e) return "";
    let t = this.eligibleMarkers.find((n) => this.sameMarkerIdentity(n, e));
    return t ? this.markerValue(t) : e;
  }
  initialFirstMarkerSelection(e) {
    return this.normalizeFirstMarkerSelection(e?.firstMarkerId ?? "");
  }
  normalizeFirstMarkerSelection(e) {
    let t = this.normalizeMarkerSelection(e);
    return this.isDefaultInstructorId(t) ? "" : t;
  }
  markersRepresentSamePerson() {
    let e = this.primaryAssessment, t = this.normalizeMarkerSelection(this.assignmentForm.firstMarkerId) || e?.firstMarkerId || e?.instructorId || "", n = this.normalizeMarkerSelection(this.assignmentForm.secondMarkerId);
    if (!t || !n) return false;
    let a = this.eligibleMarkers.find((u) => this.sameMarkerIdentity(u, t)) ?? null, i = this.eligibleMarkers.find((u) => this.sameMarkerIdentity(u, n)) ?? null;
    if (a && i && this.shareMarkerIdentity(a, i) || i && this.sameMarkerIdentity(i, t)) return true;
    let l = this.normalizedMarkerDisplayName(a, e?.firstMarkerName ?? e?.instructorName, e?.firstMarkerNameNative ?? e?.instructorNameNative), m = this.normalizedMarkerDisplayName(i, null, null);
    return !!l && l === m;
  }
  dedupeEligibleMarkers(e) {
    let t = /* @__PURE__ */ new Set(), n = [];
    return e.forEach((a) => {
      let i = this.markerIdentityKey(a);
      !i || t.has(i) || (t.add(i), n.push(a));
    }), n;
  }
  sameMarkerIdentity(e, t) {
    if (!t) return false;
    let n = this.normalizeMarkerIdentityValue(t);
    return this.markerIdentityValues(e).some((a) => a === n);
  }
  isDefaultInstructorMarker(e) {
    return this.sameMarkerIdentity(e, this.primaryAssessment?.instructorId);
  }
  isDefaultInstructorId(e) {
    let t = this.primaryAssessment;
    if (!t?.instructorId || !e) return false;
    let n = this.eligibleMarkers.find((a) => this.isDefaultInstructorMarker(a));
    return n ? this.sameMarkerIdentity(n, e) : this.normalizeMarkerIdentityValue(e) === this.normalizeMarkerIdentityValue(t.instructorId);
  }
  markerIdentityKey(e) {
    return [e.id, e.instructorId, e.userId, e.userName, e.username, e.email].filter((n) => !!n && n.trim().length > 0).map((n) => n.trim())[0] ?? null;
  }
  markerIdentityValues(e) {
    return [e.id, e.instructorId, e.userId, e.userName, e.username, e.email].map((t) => this.normalizeMarkerIdentityValue(t)).filter((t) => !!t);
  }
  shareMarkerIdentity(e, t) {
    let n = new Set(this.markerIdentityValues(t));
    return this.markerIdentityValues(e).some((a) => n.has(a));
  }
  normalizeMarkerIdentityValue(e) {
    return e?.trim().toLowerCase() || null;
  }
  normalizedMarkerDisplayName(e, t, n) {
    return this.normalizeMarkerIdentityValue(e?.displayNameEn ?? e?.display_name_en ?? t ?? e?.displayNameNative ?? e?.display_name_native ?? n ?? null);
  }
  persistMarkerAssignment(e) {
    let t = this.normalizeMarkerSelection(this.assignmentForm.firstMarkerId), n = this.normalizeMarkerSelection(this.assignmentForm.secondMarkerId), a = t || e.instructorId || null, i = t || "", l = n || "";
    return this.studentExamsService.assignMarkers(e.id, { firstMarkerId: a, secondMarkerId: n || null }).pipe(ke((m) => {
      let u = this.readAssignedMarkerValue(m.firstMarkerId) || this.readAssignedMarkerValue(m.instructorId) || i, f = this.readAssignedMarkerValue(m.secondMarkerId) || l;
      return this.assignmentForm = { firstMarkerId: u, secondMarkerId: f }, this.savedAssignmentForm = xe({}, this.assignmentForm), Ge(xe({}, m), { firstMarkerId: a, secondMarkerId: n || null });
    }));
  }
  assessmentNotificationDetails(e) {
    return { assessmentId: e.id, assessmentName: e.nameEn?.trim() || e.nameNative?.trim() || "assessment", assessmentType: e.type };
  }
  markerNotificationAssignments(e) {
    let t = [], n = e.firstMarkerId || e.instructorId;
    return n && t.push({ instructorId: n, role: "FIRST_MARKER" }), e.secondMarkerId && t.push({ instructorId: e.secondMarkerId, role: "SECOND_MARKER" }), t;
  }
  completeSuccessfulAssessmentAction(e, t = false) {
    this.actionBusy = false, this.successMessage = e;
  }
  applyUpdatedAssessment(e) {
    this.summary?.assessment.id === e.id && (this.summary = Ge(xe({}, this.summary), { assessment: xe(xe({}, this.summary.assessment), e) })), this.rows = this.rows.map((t) => Ge(xe({}, t), { assessment: t.assessment.id === e.id ? xe(xe({}, t.assessment), e) : t.assessment }));
  }
  normalizeMarkerSelection(e) {
    return (e ?? "").trim();
  }
  isSubmitted(e) {
    return !!e.result.submittedAt || e.result.status === "READY_FOR_REVIEW";
  }
  isReleased(e) {
    return !!e.result.releasedAt;
  }
  isNeedsDecision(e) {
    return this.hasFirstMarkerReview(e) && this.hasSecondMarkerReview(e) && e.result.officialMarkerRole == null && !this.isReleased(e);
  }
  isPendingMarkerWork(e) {
    return this.isSubmitted(e) && !this.isReleased(e) && !this.isNeedsDecision(e) && e.result.officialScore == null;
  }
  isPending(e) {
    return !this.isSubmitted(e) || this.isPendingMarkerWork(e);
  }
  hasFirstMarkerReview(e) {
    return !!e.result.firstMarkerGradedAt;
  }
  hasSecondMarkerReview(e) {
    return !!e.result.secondMarkerGradedAt;
  }
  isAutoGradedMcq(e) {
    let t = e.result;
    return !!(t.autoGradedFromMcq || t.autoGraded || t.autoResolved || t.autoGradedMCQ || t.mcqAutoGraded || t.auto_graded_from_mcq);
  }
  formatScoreNumber(e) {
    return Number.isInteger(e) ? `${e}` : e.toFixed(2).replace(/\.?0+$/, "");
  }
  formatMarkerScore(e) {
    let t = this.primaryAssessment?.totalMarks ?? null;
    if (t == null || t <= 0) return this.formatScoreNumber(e);
    let a = e > t ? e / 100 * t : e, i = Math.min(a, t), l = Math.max(a - t, 0), m = l > 0 ? ` (+${this.formatScoreNumber(l)} bonus)` : "";
    return `${this.formatScoreNumber(i)} / ${this.formatScoreNumber(t)}${m}`;
  }
  formatScorePercentage(e) {
    return `${e.toFixed(1).replace(/\.0$/, "")}%`;
  }
  normalizeList(e) {
    return Array.isArray(e) ? e : Array.isArray(e?.data) ? e.data : Array.isArray(e?.content) ? e.content : Array.isArray(e?.data?.content) ? e.data.content : [];
  }
  learnerNameKey(e, t) {
    return [this.normalizeNamePart(e), this.normalizeNamePart(t)].filter((n) => !!n).join("|");
  }
  normalizeNamePart(e) {
    return (e ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  }
  parseCaseView(e) {
    switch (e) {
      case "submitted":
      case "needs_decision":
      case "released":
      case "pending":
        return e;
      default:
        return "all";
    }
  }
  loadTopicAndLessonNames() {
    let e = this.primaryAssessment;
    if (!e) {
      this.setCurriculumSelections([], []), this.resetCurriculumDebug(), this.refreshOverviewForm();
      return;
    }
    let t = this.collectAssessmentIds(e.topicIds, e.topicId), n = this.collectAssessmentIds(e.lessonIds, e.lessonId);
    if (this.curriculumDebug = { topicIds: [...t], lessonIds: [...n], topicLookup: t.length ? "pending" : "no topic id", lessonLookup: n.length ? "pending" : "no lesson id", topicResolvedName: "--", lessonResolvedName: "--", topicSource: "--", lessonSource: "--" }, !t.length && !n.length) {
      this.setCurriculumSelections([], []), this.refreshOverviewForm();
      return;
    }
    if (t.length <= 1 && n.length <= 1) {
      let a = t[0] ?? null, i = n[0] ?? null;
      Oe({ topic: a ? this.curriculumService.getTopicById(a).pipe(ye(() => ie(null))) : ie(null), lesson: i ? this.curriculumService.getLessonById(i).pipe(ye(() => ie(null))) : ie(null) }).subscribe({ next: ({ topic: l, lesson: m }) => {
        let u = this.unwrapCurriculumItem(l), f = this.unwrapCurriculumItem(m), _ = this.formatCurriculumName(u?.nameEn ?? f?.topicNameEn ?? null, u?.nameNative ?? f?.topicNameNative ?? null, a ?? f?.topicId ?? null), M = this.formatCurriculumName(f?.nameEn, f?.nameNative, i);
        if (this.setCurriculumSelections(_ ? [_] : [], M ? [M] : []), this.curriculumDebug.topicLookup = this.topicName ? "resolved" : a ? "not found" : "no topic id", this.curriculumDebug.lessonLookup = this.lessonName ? "resolved" : i ? "not found" : "no lesson id", this.curriculumDebug.topicResolvedName = this.topicName ?? "--", this.curriculumDebug.lessonResolvedName = this.lessonName ?? "--", this.curriculumDebug.topicSource = this.topicName ? "getTopicById/getLessonById" : "--", this.curriculumDebug.lessonSource = this.lessonName ? "getLessonById" : "--", this.topicName || this.lessonName) {
          this.refreshOverviewForm();
          return;
        }
        this.loadTopicAndLessonNamesFromSubject(t, n);
      }, error: () => {
        this.curriculumDebug.topicLookup = a ? "error" : "no topic id", this.curriculumDebug.lessonLookup = i ? "error" : "no lesson id", this.curriculumDebug.topicSource = "getTopicById/getLessonById", this.curriculumDebug.lessonSource = "getLessonById", this.loadTopicAndLessonNamesFromSubject(t, n);
      } });
      return;
    }
    this.loadTopicAndLessonNamesFromSubject(t, n);
  }
  loadTopicAndLessonNamesFromSubject(e, t) {
    let n = this.primaryCourse?.subjectId?.trim();
    if (n) {
      Oe({ topics: e.length ? this.curriculumService.getTopicsBySubjectId(n, 0, 5e3).pipe(ye(() => ie([]))) : ie([]), lessons: t.length ? this.curriculumService.getLessonsBySubject(n).pipe(ye(() => ie([]))) : ie([]) }).subscribe({ next: ({ topics: a, lessons: i }) => {
        let l = new Map(this.normalizeCurriculumList(a).filter((u) => !!u.id).map((u) => [u.id, u])), m = new Map(this.normalizeCurriculumList(i).filter((u) => !!u.id).map((u) => [u.id, u]));
        this.setCurriculumSelections(e.map((u) => {
          let f = l.get(u);
          return this.formatCurriculumName(f?.nameEn, f?.nameNative, u);
        }), t.map((u) => {
          let f = m.get(u);
          return this.formatCurriculumName(f?.nameEn, f?.nameNative, u);
        })), this.curriculumDebug.topicLookup = this.topicName ? "resolved" : e.length ? "not found" : "no topic id", this.curriculumDebug.lessonLookup = this.lessonName ? "resolved" : t.length ? "not found" : "no lesson id", this.curriculumDebug.topicResolvedName = this.topicName ?? "--", this.curriculumDebug.lessonResolvedName = this.lessonName ?? "--", this.curriculumDebug.topicSource = "getTopicsBySubjectId", this.curriculumDebug.lessonSource = "getLessonsBySubject", this.refreshOverviewForm();
      }, error: () => {
        this.curriculumDebug.topicLookup = e.length ? "error" : "no topic id", this.curriculumDebug.lessonLookup = t.length ? "error" : "no lesson id", this.curriculumDebug.topicSource = "getTopicsBySubjectId", this.curriculumDebug.lessonSource = "getLessonsBySubject", this.loadTopicAndLessonNamesByIds(e, t);
      } });
      return;
    }
    this.loadTopicAndLessonNamesByIds(e, t);
  }
  loadTopicAndLessonNamesByIds(e, t) {
    Oe({ topics: e.length ? this.curriculumService.getTopicsByIds(e).pipe(ye(() => ie(null))) : ie([]), lessons: t.length ? this.curriculumService.getLessonsByIds(t).pipe(ye(() => ie(null))) : ie([]) }).subscribe({ next: ({ topics: n, lessons: a }) => {
      let i = new Map(this.extractBatchTopics(n).filter((f) => !!f.id).map((f) => [f.id, f])), l = new Map(this.extractBatchLessons(a).filter((f) => !!f.id).map((f) => [f.id, f])), m = e.filter((f) => !i.has(f)), u = t.filter((f) => !l.has(f));
      Oe({ topics: m.length ? Oe(m.map((f) => this.curriculumService.getTopicById(f).pipe(ye(() => ie({ id: f }))))) : ie([]), lessons: u.length ? Oe(u.map((f) => this.curriculumService.getLessonById(f).pipe(ye(() => ie({ id: f }))))) : ie([]) }).subscribe({ next: ({ topics: f, lessons: _ }) => {
        f.forEach((M, S) => {
          let P = this.unwrapCurriculumItem(M);
          if (P?.id) {
            i.set(P.id, P);
            return;
          }
          let R = m[S];
          R && P && i.set(R, Ge(xe({}, P), { id: R }));
        }), _.forEach((M, S) => {
          let P = this.unwrapCurriculumItem(M);
          if (P?.id) {
            l.set(P.id, P);
            return;
          }
          let R = u[S];
          R && P && l.set(R, Ge(xe({}, P), { id: R }));
        }), this.setCurriculumSelections(e.map((M) => {
          let S = i.get(M);
          return this.formatCurriculumName(S?.nameEn, S?.nameNative, M);
        }), t.map((M) => {
          let S = l.get(M);
          return this.formatCurriculumName(S?.nameEn, S?.nameNative, M);
        })), this.curriculumDebug.topicLookup = this.topicName ? "resolved" : e.length ? "not found" : "no topic id", this.curriculumDebug.lessonLookup = this.lessonName ? "resolved" : t.length ? "not found" : "no lesson id", this.curriculumDebug.topicResolvedName = this.topicName ?? "--", this.curriculumDebug.lessonResolvedName = this.lessonName ?? "--", this.curriculumDebug.topicSource = "batch-by-ids/fallback-by-id", this.curriculumDebug.lessonSource = "batch-by-ids/fallback-by-id", this.refreshOverviewForm();
      }, error: () => {
        this.setCurriculumSelections(e.map((f) => {
          let _ = i.get(f);
          return this.formatCurriculumName(_?.nameEn, _?.nameNative, f);
        }), t.map((f) => {
          let _ = l.get(f);
          return this.formatCurriculumName(_?.nameEn, _?.nameNative, f);
        })), this.curriculumDebug.topicLookup = this.topicName ? "resolved" : e.length ? "not found" : "error", this.curriculumDebug.lessonLookup = this.lessonName ? "resolved" : t.length ? "not found" : "error", this.curriculumDebug.topicResolvedName = this.topicName ?? "--", this.curriculumDebug.lessonResolvedName = this.lessonName ?? "--", this.curriculumDebug.topicSource = "batch-by-ids/fallback-by-id", this.curriculumDebug.lessonSource = "batch-by-ids/fallback-by-id", this.refreshOverviewForm();
      } });
    }, error: () => {
      this.setCurriculumSelections(e, t), this.curriculumDebug.topicLookup = e.length ? "error" : "no topic id", this.curriculumDebug.lessonLookup = t.length ? "error" : "no lesson id", this.curriculumDebug.topicResolvedName = this.topicName ?? "--", this.curriculumDebug.lessonResolvedName = this.lessonName ?? "--", this.curriculumDebug.topicSource = "batch-by-ids", this.curriculumDebug.lessonSource = "batch-by-ids", this.refreshOverviewForm();
    } });
  }
  loadAssessmentPreview() {
    let e = this.primaryAssessment;
    if (!e) {
      this.previewQuestions = [], this.homeworkAttachments = [];
      return;
    }
    this.assessmentPreviewLoading = true, this.previewQuestions = [], this.homeworkAttachments = [], this.studentExamsService.getAssessmentPreview(e.id).subscribe({ next: ({ assessmentQuestions: t, homeworkAttachments: n }) => {
      this.previewQuestions = t, this.homeworkAttachments = e.type === "ASSIGNMENT" ? n : [], this.assessmentPreviewLoading = false;
    }, error: () => {
      this.previewQuestions = [], this.homeworkAttachments = [], this.assessmentPreviewLoading = false;
    } });
  }
  normalizeSubmissionFormats(e) {
    if (Array.isArray(e)) return e.map((n) => n?.trim()).filter((n) => !!n);
    if (typeof e != "string") return [];
    let t = e.trim();
    if (!t) return [];
    try {
      let n = JSON.parse(t);
      if (Array.isArray(n)) return n.map((a) => `${a}`.trim()).filter((a) => a.length > 0);
    } catch {
    }
    return t.split(",").map((n) => n.trim()).filter((n) => n.length > 0);
  }
  refreshOverviewForm() {
    let e = this.primaryAssessment, t = this.primaryCourse;
    this.overviewForm.patchValue({ assessmentId: e?.id ?? "--", assessmentName: this.displayAssessmentNameEn(), assessmentNameNative: this.displayAssessmentNameNative(), assessmentType: this.formatAssessmentType(e?.type), assessmentStatus: this.formatAssessmentStatus(e?.status), course: this.displayCourseName(), courseId: this.displayValue(e?.courseId), stage: this.displayStageName(), subject: this.displaySubjectName(), scheduledStart: this.formatDateTime(e?.scheduledStartAt) || "--", scheduledEnd: this.formatDateTime(e?.scheduledEndAt) || "--", totalMarks: e?.totalMarks != null ? String(e.totalMarks) : "--", passMark: e?.passMark != null ? String(e.passMark) : "--", timeLimit: this.formatMinutes(e?.timeLimitMinutes), questionCount: e?.questionCount != null ? String(e.questionCount) : "--", optionalQuestionCount: e?.optionalQuestionCount != null ? String(e.optionalQuestionCount) : "--", maxAttempts: e?.maxAttempts != null ? String(e.maxAttempts) : "--", difficulty: this.formatDifficulty(e?.difficulty), reviewAfterDue: this.formatBoolean(e?.allowReviewAfterDue, "Allowed", "Not Allowed"), topicId: this.displayValue(this.topicName || e?.topicId), lessonId: this.displayValue(this.lessonName || e?.lessonId), defaultInstructor: this.displayMarkerName(e?.instructorId, e?.instructorName, e?.instructorNameNative), firstMarker: this.displayMarkerName(e?.firstMarkerId, e?.firstMarkerName || e?.instructorName, e?.firstMarkerNameNative || e?.instructorNameNative), secondMarker: this.displayMarkerName(e?.secondMarkerId, e?.secondMarkerName, e?.secondMarkerNameNative), latestSubmission: this.latestSubmissionLabel, totalLearners: String(this.rows.length), submittedLearners: String(this.submittedCount), releasedLearners: String(this.releasedCount), pendingLearners: String(this.pendingReleaseCount), needsDecisionLearners: String(this.needsOfficialSelectionCount) }, { emitEvent: false });
  }
  get dateLocale() {
    switch (this.selectedLanguage) {
      case "ar":
        return "ar";
      case "de":
        return "de-DE";
      case "fr":
        return "fr-FR";
      case "en":
      default:
        return "en-GB";
    }
  }
  setCurriculumSelections(e, t) {
    this.topicOptions = e.filter((n) => !!n && n.trim().length > 0), this.lessonOptions = t.filter((n) => !!n && n.trim().length > 0), this.topicName = this.joinResolvedNames(this.topicOptions), this.lessonName = this.joinResolvedNames(this.lessonOptions);
  }
  optionsPlaceholder(e, t) {
    return e > 0 ? `${e} ${this.translationService.translate(e === 1 ? "option" : "options")}` : this.displayValue(t);
  }
  mediaUrl(e) {
    let t = (e ?? "").trim();
    return t ? /^https?:\/\//i.test(t) ? t : `${Qe.baseUrl}/media/${t.replace(/^\/+/, "")}` : null;
  }
  hasFormulaOrHtml(e) {
    return e ? /ql-formula/.test(e) || /<[a-z][\s\S]*>/i.test(e) : false;
  }
  containsLatexExpression(e) {
    return !!(e && (/\\[a-zA-Z]+/.test(e) || /(\{[^{}]+\}|[A-Za-z0-9]+)\s*[\^_]/.test(e)));
  }
  normalizeDisplayContent(e) {
    if (!e || /ql-formula/.test(e) || !this.containsLatexExpression(e)) return e ?? "";
    if (/<[a-z][\s\S]*>/i.test(e)) {
      let m = this.document.createElement("div");
      return m.innerHTML = e, this.convertLatexTextNodes(m) ? m.innerHTML : e;
    }
    let t = [], n = "", a = 0, i = false, l = () => {
      n && (t.push(this.escapeHtml(n).replace(/\r?\n/g, "<br>")), n = "");
    };
    for (; a < e.length; ) {
      let m = this.readFormulaExpression(e, a);
      if (m) {
        l(), t.push(this.renderFormulaEmbedHtml(m)), a += m.length, i = true;
        continue;
      }
      n += e[a], a += 1;
    }
    return l(), i ? `<p>${t.join("")}</p>` : e;
  }
  convertLatexTextNodes(e) {
    let t = false;
    return Array.from(e.childNodes).forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        let i = a.textContent ?? "";
        if (!this.containsLatexExpression(i)) return;
        let l = this.createFormulaFragmentFromText(i);
        l && (a.parentNode?.replaceChild(l, a), t = true);
        return;
      }
      a.nodeType === Node.ELEMENT_NODE && (t = this.convertLatexTextNodes(a) || t);
    }), t;
  }
  createFormulaFragmentFromText(e) {
    let t = this.document.createDocumentFragment(), n = "", a = 0, i = false, l = () => {
      n && (t.appendChild(this.document.createTextNode(n)), n = "");
    };
    for (; a < e.length; ) {
      let m = this.readFormulaExpression(e, a);
      if (m) {
        l();
        let u = this.document.createElement("div");
        u.innerHTML = this.renderFormulaEmbedHtml(m);
        let f = u.firstChild;
        f ? (t.appendChild(f), i = true) : n += m, a += m.length;
        continue;
      }
      n += e[a], a += 1;
    }
    return l(), i ? t : null;
  }
  readFormulaExpression(e, t) {
    return this.readLatexExpression(e, t) ?? this.readExponentExpression(e, t);
  }
  readLatexExpression(e, t) {
    if (e[t] !== "\\") return null;
    let n = t + 1;
    for (; n < e.length && /[a-zA-Z]/.test(e[n]); ) n += 1;
    if (n === t + 1) return null;
    let a = 0;
    for (; n < e.length; ) {
      let i = e[n];
      if (i === "{") {
        a += 1, n += 1;
        continue;
      }
      if (i === "}") {
        if (a === 0) break;
        a -= 1, n += 1;
        continue;
      }
      if (a === 0 && /\s/.test(i)) break;
      n += 1;
    }
    return e.slice(t, n);
  }
  readExponentExpression(e, t) {
    if (!e.slice(t).match(/^(\{[^{}]+\}|[A-Za-z0-9]+)\s*[\^_]/)) return null;
    let i = t;
    for (; i < e.length; ) {
      let m = e[i], u = e[i + 1] ?? "", f = e[i + 2] ?? "";
      if (/[A-Za-z0-9{}^_=+\-*/()\\\s]/.test(m)) {
        i += 1;
        continue;
      }
      if (m === "." && /\s/.test(u) && /[A-Za-z]/.test(f)) break;
      break;
    }
    let l = e.slice(t, i).trimEnd().replace(/[.,;:!?]+$/, "");
    return /[\^_]/.test(l) ? l : null;
  }
  renderFormulaEmbedHtml(e) {
    return `<span class="ql-formula" data-value="${this.escapeHtml(e)}"></span>`;
  }
  escapeHtml(e) {
    return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  unwrapCurriculumItem(e) {
    return e ? typeof e == "object" && "data" in e ? e.data ?? null : typeof e == "object" && "content" in e ? e.content ?? null : e : null;
  }
  normalizeCurriculumList(e) {
    let t = e?.data ?? e;
    return Array.isArray(t) ? t : Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : [];
  }
  extractBatchTopics(e) {
    let t = this.unwrapCurriculumItem(e);
    return Array.isArray(t?.topics) ? t.topics : this.normalizeCurriculumList(e);
  }
  extractBatchLessons(e) {
    let t = this.unwrapCurriculumItem(e);
    return Array.isArray(t?.lessons) ? t.lessons : this.normalizeCurriculumList(e);
  }
  formatCurriculumName(e, t, n) {
    return this.pickNameForSurface(e, t, n ?? "--");
  }
  collectAssessmentIds(e, t) {
    let n = [...e ?? [], t ?? ""].map((a) => a.trim()).filter((a) => a.length > 0);
    return [...new Set(n)];
  }
  joinResolvedNames(e) {
    let t = e.map((n) => (n ?? "").trim()).filter((n) => n.length > 0);
    return t.length ? [...new Set(t)].join(" | ") : null;
  }
  resetCurriculumDebug() {
    this.curriculumDebug = { topicIds: [], lessonIds: [], topicLookup: "idle", lessonLookup: "idle", topicResolvedName: "--", lessonResolvedName: "--", topicSource: "--", lessonSource: "--" };
  }
  static \u0275fac = function(t) {
    return new (t || r11)(W(Hn), W(At), W(Tt), W(Lt), W(ci), W(Yn), W(ln), W(Wn), W(Kn), W(it), W(Dt));
  };
  static \u0275cmp = ze({ type: r11, selectors: [["app-exam-detail"]], standalone: true, features: [Ue], decls: 17, vars: 11, consts: [["publishedStatusBlock", ""], ["plainInstructionText", ""], ["plainQuestionText", ""], ["plainOptionText", ""], ["plainOptionalQuestionText", ""], ["plainOptionalOptionText", ""], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "students-exams-page", "ace-list-page"], [1, "exam-detail-page-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger mt-3", 4, "ngIf"], ["class", "alert alert-success mt-3", 4, "ngIf"], ["class", "card exam-state-card mt-3", 4, "ngIf"], [4, "ngIf"], [1, "alert", "alert-danger", "mt-3"], [1, "alert", "alert-success", "mt-3"], [1, "card", "exam-state-card", "mt-3"], [1, "card-body", "text-muted"], [1, "card", "exam-panel", "exam-overview-hero", "mb-3", "mt-3"], [1, "card-body"], [1, "exam-overview-hero__content"], [1, "exam-overview-hero__copy"], [1, "exam-overview-hero__kicker"], [1, "exam-overview-hero__title"], [1, "exam-overview-hero__details"], [1, "exam-overview-hero__course"], [1, "exam-overview-hero__meta", "exam-overview-hero__meta--compact"], [1, "exam-overview-hero__meta-item"], [1, "exam-overview-hero__meta-label"], [1, "exam-overview-hero__meta-value"], [1, "exam-overview-hero__meta-separator"], [1, "exam-overview-hero__status"], [4, "ngIf", "ngIfElse"], [3, "activeIndexChange", "activeIndex"], [3, "header"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-xl-8"], [1, "exam-overview-stack"], [1, "card", "exam-panel"], [1, "card-header"], [1, "mb-0"], [1, "col-md-4"], ["inputType", "text", "modeType", "view", "parentFormControl", "assessmentName", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "assessmentNameNative", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "assessmentType", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "assessmentStatus", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "scheduledStart", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "scheduledEnd", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "totalMarks", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "passMark", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "timeLimit", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "questionCount", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "optionalQuestionCount", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "maxAttempts", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], [1, "col-md-6"], ["inputType", "text", "modeType", "view", "parentFormControl", "difficulty", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "reviewAfterDue", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "totalLearners", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "submittedLearners", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "releasedLearners", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "pendingLearners", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "needsDecisionLearners", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], [1, "col-xl-4"], ["inputType", "text", "modeType", "view", "parentFormControl", "stage", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "subject", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "course", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], [1, "form-label"], [1, "form-select", 3, "value"], ["value", "", "disabled", "", "selected", ""], [4, "ngFor", "ngForOf"], ["inputType", "text", "modeType", "view", "parentFormControl", "defaultInstructor", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "firstMarker", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "secondMarker", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], ["inputType", "text", "modeType", "view", "parentFormControl", "latestSubmission", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup"], [1, "card-header", "exam-preview-panel__header"], ["class", "text-muted", 4, "ngIf"], ["class", "exam-preview-group", 4, "ngIf"], [1, "card-header", "exam-cases-panel__header"], [1, "exam-cases-panel__subtitle"], ["class", "table-responsive", 4, "ngIf"], [1, "marker-summary-grid"], [1, "marker-summary-item"], [1, "marker-summary-item__icon", "marker-summary-item__icon--blue"], ["aria-hidden", "true", 1, "fa", "fa-user"], [1, "marker-summary-item__content"], [1, "marker-summary-item__label"], [1, "marker-summary-item__value"], [1, "marker-summary-item__icon", "marker-summary-item__icon--orange"], ["class", "alert alert-info mb-3", 4, "ngIf"], [1, "col-lg-7"], [1, "exam-copy-block"], [1, "mb-2"], [1, "col-lg-5"], [1, "form-select", 3, "ngModelChange", "ngModel", "disabled"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "text-danger small mt-1", 4, "ngIf"], [1, "exam-setup-actions"], ["buttonType", "button", "buttonMainStyle", "btn btn-primary", 3, "btnClick", "buttonText", "disabled"], ["buttonType", "button", "buttonMainStyle", "btn btn-success", 3, "btnClick", "buttonText", "disabled"], [1, "exam-status-badge", 3, "ngClass"], [1, "text-muted"], [1, "exam-preview-group"], [1, "exam-preview-group__title"], [1, "exam-preview-card"], [1, "exam-preview-card__body", "exam-preview-card__body--rich"], [3, "html"], [1, "exam-preview-stack"], ["class", "exam-preview-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "exam-preview-card__header"], [1, "exam-preview-card__title"], [1, "exam-preview-chip-row"], ["class", "exam-preview-chip", 4, "ngIf"], ["class", "exam-preview-chip exam-preview-chip--neutral", 4, "ngIf"], ["class", "exam-preview-resource__desc", 4, "ngIf"], ["class", "exam-preview-resources", 4, "ngIf"], [1, "exam-preview-chip"], [1, "exam-preview-chip", "exam-preview-chip--neutral"], [1, "exam-preview-resource__desc"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], [1, "exam-preview-resources"], [1, "exam-preview-resources__title"], ["class", "exam-preview-chip exam-preview-chip--neutral", 4, "ngFor", "ngForOf"], ["class", "exam-preview-card exam-preview-card--question", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "exam-preview-card", "exam-preview-card--question"], ["class", "exam-preview-image", 3, "src", "alt", 4, "ngIf"], ["class", "exam-preview-options", 4, "ngIf"], [1, "exam-preview-image", 3, "src", "alt"], [1, "exam-preview-options"], ["class", "exam-preview-option", 3, "exam-preview-option--correct", 4, "ngFor", "ngForOf"], [1, "exam-preview-option"], [1, "exam-preview-option__copy"], ["class", "exam-preview-option__badge", 4, "ngIf"], [1, "exam-preview-option__badge"], [1, "exam-preview-group__title", "exam-preview-group__title--optional"], ["class", "exam-preview-card exam-preview-card--question exam-preview-card--optional", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "exam-preview-card", "exam-preview-card--question", "exam-preview-card--optional"], [1, "exam-preview-card__title", "exam-preview-card__title--optional"], [1, "exam-preview-chip", "exam-preview-chip--optional"], [1, "table-responsive"], [1, "table", "align-middle", "mb-0", "exam-cases-table"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "exam-cases-table__name"], ["class", "exam-cases-table__subname", 4, "ngIf"], ["class", "exam-cases-table__alert", 4, "ngIf"], [1, "exam-cases-table__status"], ["class", "mt-1", 4, "ngIf"], ["class", "btn btn-link btn-sm exam-review-cell__link px-0", "type", "button", 3, "click", 4, "ngIf"], [1, "exam-cases-table__subname"], [1, "exam-cases-table__alert"], [1, "mt-1"], [1, "badge", "exam-chip", "exam-chip--light", "exam-result-chip"], ["type", "button", 1, "btn", "btn-link", "btn-sm", "exam-review-cell__link", "px-0", 3, "click"], [1, "alert", "alert-info", "mb-3"], [3, "value"], [1, "text-danger", "small", "mt-1"]], template: function(t, n) {
    t & 1 && (h(0, "div", 6)(1, "div", 7)(2, "div", 8)(3, "div", 9)(4, "div", 10)(5, "div", 11)(6, "span", 12), v(7), k(8, "aceTranslate"), p()(), h(9, "div", 13)(10, "app-button", 14), k(11, "aceTranslate"), le("btnClick", function() {
      return n.goBack();
    }), p(), z(12, "app-breadcrumb", 15), p()(), q(13, Xl, 2, 1, "div", 16)(14, Zl, 2, 1, "div", 17)(15, Jl, 4, 3, "div", 18)(16, Jm, 289, 279, "ng-container", 19), p()()()()), t & 2 && (c(7), U(" ", O(8, 7, "Assessment Detail"), " "), c(3), y("buttonText", O(11, 9, "Back")), c(2), y("items", n.breadcrumbItems), c(), y("ngIf", n.errorMessage), c(), y("ngIf", n.successMessage), c(), y("ngIf", n.loading), c(), y("ngIf", !n.loading && n.primaryAssessment));
  }, dependencies: [Fe, Ot, Pt, Et, It, Za, ti, ni, ei, jn, Ya, Vn, ri, Ja, st, ot, Nt, si, li, oi, fn], styles: [`

.students-exams-page[_ngcontent-%COMP%] {
  padding: 1.5rem;
}
.exam-detail-page-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.exam-detail-page-title[_ngcontent-%COMP%] {
  color: #334e68;
  font-size: 1.95rem;
  font-weight: 700;
}
.exam-detail-toolbar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
  margin: 1rem 0 1.25rem;
}
.exam-detail-toolbar__copy[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1 1 520px;
}
.exam-detail-page-subtitle[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.92rem;
  line-height: 1.6;
}
.exam-detail-meta[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  color: #52647a;
  font-size: 0.96rem;
  line-height: 1.5;
}
.exam-detail-meta__item[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-width: 0;
}
.exam-detail-meta__label[_ngcontent-%COMP%] {
  font-weight: 700;
  color: #334e68;
}
.exam-detail-meta__value[_ngcontent-%COMP%] {
  color: #7b8794;
}
.exam-detail-meta__separator[_ngcontent-%COMP%] {
  color: #9aa5b1;
  font-weight: 600;
}
.exam-state-card[_ngcontent-%COMP%], 
.exam-panel[_ngcontent-%COMP%] {
  border: 1px solid #e8edf5;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.05);
  overflow: hidden;
}
.exam-overview-hero[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      180deg,
      #fbfcff 0%,
      #f5f8ff 100%);
}
.exam-overview-hero__content[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.exam-overview-hero__copy[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1 1 560px;
}
.exam-overview-hero__kicker[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.exam-overview-hero__title[_ngcontent-%COMP%] {
  margin: 0.45rem 0 0;
  color: #243b53;
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.2;
}
.exam-overview-hero__course[_ngcontent-%COMP%] {
  color: #52647a;
  font-size: 0.95rem;
  font-weight: 600;
}
.exam-overview-hero__details[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  margin-top: 0.55rem;
}
.exam-overview-hero__meta[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  justify-content: flex-start;
}
.exam-overview-hero__meta--compact[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.78rem;
  line-height: 1.35;
}
.exam-overview-hero__meta-item[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  min-width: 0;
}
.exam-overview-hero__meta-label[_ngcontent-%COMP%] {
  font-weight: 700;
  color: #7b8794;
}
.exam-overview-hero__meta-value[_ngcontent-%COMP%] {
  color: #9aa5b1;
}
.exam-overview-hero__meta-separator[_ngcontent-%COMP%] {
  color: #c2cbd6;
}
.exam-overview-hero__status[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  flex-direction: column;
  gap: 0.65rem;
  flex: 0 0 auto;
}
.exam-overview-stack[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.metrics-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  width: 100%;
}
.metric-card-wrapper[_ngcontent-%COMP%] {
  display: flex;
  min-width: 0;
}
.metric-box[_ngcontent-%COMP%] {
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 20px;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);
  border: 1px solid #eef2f7;
  min-width: 0;
}
.metric-info[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 0;
}
.metric-label[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 700;
  line-height: normal;
  color: #222;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.metric-value[_ngcontent-%COMP%] {
  font-size: 1.6rem;
  font-weight: 400;
  line-height: 18px;
  color: #333fff;
  font-feature-settings:
    "ss01" on,
    "cv01" on,
    "cv11" on;
}
.metric-description[_ngcontent-%COMP%] {
  font-size: 0.72rem;
  font-weight: 400;
  line-height: 14px;
  color: #666666;
}
.metric-icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 20px;
  color: #fff;
}
.exam-metric-icon--blue[_ngcontent-%COMP%] {
  background: #4554ff;
}
.exam-metric-icon--orange[_ngcontent-%COMP%] {
  background: #f59e0b;
}
.exam-metric-icon--green[_ngcontent-%COMP%] {
  background: #10b981;
}
.exam-metric-icon--indigo[_ngcontent-%COMP%] {
  background: #3b82f6;
}
.exam-metric-icon--purple[_ngcontent-%COMP%] {
  background: #8b5cf6;
}
.exam-case-metric-card[_ngcontent-%COMP%] {
  align-items: stretch;
}
.exam-case-metric-card--active[_ngcontent-%COMP%] {
  border-color: #4554ff;
  box-shadow: 0 12px 28px rgba(69, 84, 255, 0.14);
}
.exam-case-metric-card[_ngcontent-%COMP%]   .metric-info[_ngcontent-%COMP%] {
  flex: 1 1 auto;
}
.exam-case-metric-card__button[_ngcontent-%COMP%] {
  align-self: flex-start;
  min-width: 90px;
  padding: 0.65rem 0.95rem;
  border: 0;
  border-radius: 0.625rem;
  background: var(--color-primary, #3333ff);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(51, 51, 255, 0.18);
}
.exam-info-tile[_ngcontent-%COMP%] {
  border: 1px solid #edf1f6;
  border-radius: 10px;
  background: #fbfcfe;
  padding: 14px 16px;
  min-height: 70%;
}
.exam-info-tile__label[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.35rem;
}
.exam-info-tile__value[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.exam-status-panel[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.exam-status-badge[_ngcontent-%COMP%] {
  align-self: flex-start;
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: capitalize;
}
.exam-status-badge--published[_ngcontent-%COMP%] {
  background: #eef2ff;
  color: #4554ff;
}
.exam-status-badge--draft[_ngcontent-%COMP%] {
  background: #fff3e7;
  color: #ef8d27;
}
.exam-status-badge--default[_ngcontent-%COMP%] {
  background: #eef2f6;
  color: #52647a;
}
.marker-summary-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.marker-summary-item[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  border: 1px solid #edf1f6;
  border-radius: 12px;
  background: #fff;
  padding: 1rem 1.1rem;
  min-width: 0;
}
.marker-summary-item__icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}
.marker-summary-item__icon--blue[_ngcontent-%COMP%] {
  color: #4554ff;
  background: #eef0ff;
}
.marker-summary-item__icon--orange[_ngcontent-%COMP%] {
  color: #ef8d27;
  background: #fff3e7;
}
.marker-summary-item__icon--purple[_ngcontent-%COMP%] {
  color: #8b5cf6;
  background: #f3edff;
}
.marker-summary-item__content[_ngcontent-%COMP%] {
  min-width: 0;
}
.marker-summary-item__label[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.35rem;
}
.marker-summary-item__value[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 1rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.exam-copy-block[_ngcontent-%COMP%] {
  border: 1px solid #edf1f6;
  border-radius: 10px;
  background: #fbfcfe;
  padding: 14px 16px;
  height: 100%;
}
.exam-copy-block[_ngcontent-%COMP%]   h6[_ngcontent-%COMP%] {
  color: #334e68;
  font-weight: 700;
}
.exam-copy-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  color: #7b8794;
  line-height: 1.6;
}
.form-label[_ngcontent-%COMP%] {
  color: #52647a;
  font-size: 0.85rem;
  font-weight: 700;
}
.form-select[_ngcontent-%COMP%] {
  min-height: 44px;
  border-radius: 10px;
  border-color: #d9e2ec;
  box-shadow: none;
}
.form-select[_ngcontent-%COMP%]:focus {
  border-color: #4554ff;
  box-shadow: 0 0 0 0.2rem rgba(69, 84, 255, 0.12);
}
.exam-setup-actions[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
}
.exam-cases-panel__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.exam-cases-panel__subtitle[_ngcontent-%COMP%] {
  margin-top: 0.25rem;
  color: #7b8794;
  font-size: 0.82rem;
}
.exam-cases-table__name[_ngcontent-%COMP%] {
  color: #243b53;
  font-weight: 600;
}
.exam-cases-table__subname[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.82rem;
}
.exam-cases-table__alert[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  color: #c81e1e;
  font-size: 0.76rem;
  font-weight: 700;
}
.exam-cases-table__status[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.32rem 0.62rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #4554ff;
  font-size: 0.72rem;
  font-weight: 700;
}
.exam-section-note[_ngcontent-%COMP%] {
  color: #7b8794;
  font-size: 0.84rem;
  line-height: 1.6;
}
.exam-preview-panel__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.exam-preview-panel__subtitle[_ngcontent-%COMP%] {
  margin-top: 0.2rem;
  color: #7b8794;
  font-size: 0.78rem;
}
.exam-preview-group[_ngcontent-%COMP%]    + .exam-preview-group[_ngcontent-%COMP%] {
  margin-top: 1rem;
}
.exam-preview-group__title[_ngcontent-%COMP%] {
  margin-bottom: 0.75rem;
  color: #334e68;
  font-size: 0.84rem;
  font-weight: 700;
}
.exam-preview-group__title--optional[_ngcontent-%COMP%] {
  color: #b45309;
}
.exam-preview-stack[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.exam-preview-card[_ngcontent-%COMP%] {
  border: 1px solid #edf1f6;
  border-radius: 10px;
  background: #fbfcfe;
  padding: 0.95rem 1rem;
}
.exam-preview-card--question[_ngcontent-%COMP%] {
  background: #fff;
}
.exam-preview-card--optional[_ngcontent-%COMP%] {
  border-color: #fed7aa;
  background: #fff7ed;
}
.exam-preview-card__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}
.exam-preview-card__title[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 0.92rem;
  font-weight: 700;
  line-height: 1.4;
}
.exam-preview-card__title--optional[_ngcontent-%COMP%] {
  color: #9a3412;
}
.exam-preview-card__meta[_ngcontent-%COMP%] {
  margin-top: 0.18rem;
  color: #7b8794;
  font-size: 0.74rem;
}
.exam-preview-card__body[_ngcontent-%COMP%] {
  margin-top: 0.55rem;
  color: #52647a;
  font-size: 0.84rem;
  line-height: 1.6;
  white-space: pre-wrap;
}
.exam-preview-card__body--rich[_ngcontent-%COMP%] {
  white-space: normal;
}
.exam-preview-card__body--rich[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:is(p, ul[_ngcontent-%COMP%], ol)[_ngcontent-%COMP%] {
  margin-bottom: 0.5rem;
}
.exam-preview-card__body--rich[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:is(p, li[_ngcontent-%COMP%], span[_ngcontent-%COMP%], strong[_ngcontent-%COMP%], em)[_ngcontent-%COMP%] {
  color: inherit;
  font-size: inherit;
  line-height: inherit;
}
.exam-preview-chip-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-left: auto;
}
.exam-preview-chip[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.26rem 0.6rem;
  border-radius: 999px;
  background: #eef2ff;
  color: #4554ff;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1;
}
.exam-preview-chip--optional[_ngcontent-%COMP%] {
  background: #ffedd5;
  color: #c2410c;
}
.exam-preview-chip--neutral[_ngcontent-%COMP%] {
  background: #f3f6fb;
  color: #52647a;
}
.exam-preview-image[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 100%;
  margin-top: 0.85rem;
  border: 1px solid #e6edf7;
  border-radius: 10px;
  display: block;
}
.exam-preview-options[_ngcontent-%COMP%] {
  margin-top: 0.95rem;
}
.exam-preview-option[_ngcontent-%COMP%]    + .exam-preview-option[_ngcontent-%COMP%] {
  margin-top: 0.6rem;
}
.exam-preview-option[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 0.85rem;
  border: 1px solid #e8edf5;
  border-radius: 10px;
  background: #fff;
}
.exam-preview-option--correct[_ngcontent-%COMP%] {
  border-color: rgba(69, 84, 255, 0.28);
  background: #f7f8ff;
}
.exam-preview-option__copy[_ngcontent-%COMP%] {
  min-width: 0;
  color: #334e68;
  font-size: 0.82rem;
  line-height: 1.6;
  flex: 1 1 auto;
}
.exam-preview-option__badge[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  background: #4554ff;
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  white-space: nowrap;
}
.exam-preview-resources[_ngcontent-%COMP%] {
  margin-top: 0.8rem;
  padding-top: 0.8rem;
  border-top: 1px solid #e6edf7;
}
.exam-preview-resources__title[_ngcontent-%COMP%] {
  margin-bottom: 0.55rem;
  color: #334e68;
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.exam-preview-resource[_ngcontent-%COMP%]    + .exam-preview-resource[_ngcontent-%COMP%] {
  margin-top: 0.7rem;
}
.exam-preview-resource__name[_ngcontent-%COMP%] {
  color: #243b53;
  font-size: 0.82rem;
  font-weight: 600;
}
.exam-preview-resource__meta[_ngcontent-%COMP%] {
  margin-top: 0.15rem;
  color: #7b8794;
  font-size: 0.72rem;
}
.exam-preview-resource__desc[_ngcontent-%COMP%] {
  margin-top: 0.3rem;
  color: #52647a;
  font-size: 0.8rem;
  line-height: 1.5;
  white-space: pre-wrap;
}
@media (max-width: 991px) {
  .marker-summary-grid[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 767px) {
  .students-exams-page[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .exam-detail-page-title[_ngcontent-%COMP%] {
    font-size: 1.6rem;
  }
  .exam-overview-hero__title[_ngcontent-%COMP%] {
    font-size: 1.3rem;
  }
  .exam-overview-hero__details[_ngcontent-%COMP%] {
    align-items: flex-start;
  }
  .exam-overview-hero__meta[_ngcontent-%COMP%] {
    margin-left: 0;
    justify-content: flex-start;
  }
  .exam-preview-panel__header[_ngcontent-%COMP%] {
    align-items: flex-start;
  }
  .metric-box[_ngcontent-%COMP%] {
    padding: 16px;
  }
  .exam-preview-option[_ngcontent-%COMP%] {
    flex-direction: column;
  }
}
html[data-bs-theme=dark]   [_nghost-%COMP%] {
  --students-exams-surface-1: #121a2b;
  --students-exams-surface-2: #192235;
  --students-exams-surface-3: #212c43;
  --students-exams-border: #2d3954;
  --students-exams-text: #edf3ff;
  --students-exams-text-muted: #9aabc4;
  --students-exams-text-soft: #c9d5e8;
}
html[data-bs-theme=dark][_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .students-exams-page[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-page-title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-page-title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-table__name[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-table__name[_ngcontent-%COMP%] {
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-page-subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-page-subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-detail-meta__value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-detail-meta__value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__kicker[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__kicker[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__course[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__course[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__meta-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__meta-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero__meta-value[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero__meta-value[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card__body[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card__body[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resource__meta[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resource__meta[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resource__desc[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resource__desc[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-table__subname[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-table__subname[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-group__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-group__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-resources__title[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-resources__title[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .form-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-section-note[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-section-note[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-cases-panel__subtitle[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-cases-panel__subtitle[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-description[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile__label[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item__label[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item__label[_ngcontent-%COMP%] {
  color: var(--students-exams-text-muted);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-state-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-state-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-panel[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-panel[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .metric-box[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .marker-summary-item[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .marker-summary-item[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
  border-color: var(--students-exams-border);
  box-shadow: none;
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-overview-hero[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-overview-hero[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card--question[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card--question[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-2);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-info-tile[_ngcontent-%COMP%], 
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-copy-block[_ngcontent-%COMP%] {
  border-color: var(--students-exams-border);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-card--optional[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-card--optional[_ngcontent-%COMP%] {
  background: rgba(194, 101, 29, 0.14);
  border-color: rgba(239, 141, 39, 0.4);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .exam-preview-option--correct[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .exam-preview-option--correct[_ngcontent-%COMP%] {
  background: rgba(69, 84, 255, 0.14);
  border-color: rgba(102, 124, 255, 0.38);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .form-select[_ngcontent-%COMP%], html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-select[_ngcontent-%COMP%] {
  background: var(--students-exams-surface-1);
  border-color: var(--students-exams-border);
  color: var(--students-exams-text);
}
html[data-bs-theme=dark][_nghost-%COMP%]   .form-select[_ngcontent-%COMP%]:focus, html[data-bs-theme=dark]   [_nghost-%COMP%]   .form-select[_ngcontent-%COMP%]:focus {
  background: var(--students-exams-surface-1);
  color: var(--students-exams-text);
}`] });
};
function ec(r15, e) {
  if (r15 & 1 && (h(0, "div", 10), v(1), p()), r15 & 2) {
    let t = E();
    c(), w(t.errorMessage);
  }
}
function tc(r15, e) {
  r15 & 1 && (h(0, "div", 11)(1, "div", 12), v(2), k(3, "aceTranslate"), p()()), r15 & 2 && (c(2), w(O(3, 1, "Loading attempt review...")));
}
function nc(r15, e) {
  r15 & 1 && (h(0, "span", 59), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Optional")));
}
function rc(r15, e) {
  if (r15 & 1 && (z(0, "img", 60), k(1, "aceTranslate")), r15 & 2) {
    let t = e.ngIf;
    y("src", t, kt)("alt", O(1, 2, "Question image"));
  }
}
function ac(r15, e) {
  if (r15 & 1 && (h(0, "div", 64), v(1), p()), r15 & 2) {
    let t = E(2).$implicit, n = E(2);
    c(), U(" ", n.partialCorrectSelectionNote(t), " ");
  }
}
function ic(r15, e) {
  if (r15 & 1 && (h(0, "div", 65)(1, "div", 66)(2, "span", 67), v(3), p()(), h(4, "div", 68), z(5, "input", 69), p(), h(6, "div", 70)(7, "div", 71), z(8, "app-exam-attempt-rich-content", 49), p()()()), r15 & 2) {
    let t = e.$implicit, n = e.index, a = E(2).$implicit, i = E(2);
    de("attempt-mcq-option--selected-correct", i.isSelectedCorrectOption(a, t))("attempt-mcq-option--selected-incorrect", i.isSelectedIncorrectOption(a, t)), c(3), w(i.optionLetter(n)), c(2), y("checked", i.isOptionSelected(a, t.id)), c(3), y("html", i.renderDisplayHtml(i.optionLabel(t)));
  }
}
function sc(r15, e) {
  if (r15 & 1 && (h(0, "div", 61), q(1, ac, 2, 1, "div", 62)(2, ic, 9, 7, "div", 63), p()), r15 & 2) {
    let t = E().$implicit, n = E(2);
    c(), y("ngIf", n.partialCorrectSelectionNote(t)), c(), y("ngForOf", t.options);
  }
}
function oc(r15, e) {
  r15 & 1 && (h(0, "div", 74), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Multiple answers selected")));
}
function lc(r15, e) {
  if (r15 & 1 && (h(0, "div", 75)(1, "div", 71), z(2, "app-exam-attempt-rich-content", 49), p()()), r15 & 2) {
    let t = e.$implicit, n = E(4);
    c(), de("attempt-review-rich--surface", n.hasDisplayRichContent(n.optionLabel(t))), c(), y("html", n.renderDisplayHtml(n.optionLabel(t)));
  }
}
function mc(r15, e) {
  if (r15 & 1 && (h(0, "div"), q(1, oc, 3, 3, "div", 72)(2, lc, 3, 3, "div", 73), p()), r15 & 2) {
    let t = E().$implicit, n = E(2);
    c(), y("ngIf", n.isMultiSelectQuestion(t)), c(), y("ngForOf", n.selectedOptions(t));
  }
}
function cc(r15, e) {
  if (r15 & 1 && (h(0, "div")(1, "div", 71), z(2, "app-exam-attempt-rich-content", 49), p()()), r15 & 2) {
    let t = E().$implicit, n = E(2);
    c(), de("attempt-review-rich--surface", n.hasDisplayRichContent(t.response == null ? null : t.response.answerText)), c(), y("html", n.renderDisplayHtml(t.response == null ? null : t.response.answerText));
  }
}
function dc(r15, e) {
  if (r15 & 1 && (h(0, "div")(1, "a", 76), v(2), k(3, "aceTranslate"), p()()), r15 & 2) {
    let t = e.ngIf;
    c(), y("href", t, kt), c(), w(O(3, 2, "Open submitted file"));
  }
}
function uc(r15, e) {
  r15 & 1 && (h(0, "div"), v(1, " -- "), p());
}
function pc(r15, e) {
  r15 & 1 && (h(0, "span"), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Correct option")));
}
function hc(r15, e) {
  r15 & 1 && (h(0, "span"), v(1), k(2, "aceTranslate"), p()), r15 & 2 && (c(), w(O(2, 1, "Option")));
}
function gc(r15, e) {
  if (r15 & 1 && (h(0, "div", 80)(1, "div", 71), z(2, "app-exam-attempt-rich-content", 49), p(), h(3, "div", 50), q(4, pc, 3, 3, "span", 9)(5, hc, 3, 3, "span", 9), p()()), r15 & 2) {
    let t = e.$implicit, n = E(2).$implicit, a = E(2);
    de("option-row--selected", a.isOptionSelected(n, t.id))("option-row--correct", t.isCorrect), c(2), y("html", a.renderDisplayHtml(a.optionLabel(t))), c(2), y("ngIf", t.isCorrect), c(), y("ngIf", !t.isCorrect);
  }
}
function fc(r15, e) {
  if (r15 & 1 && (h(0, "div", 77)(1, "div", 78), v(2), k(3, "aceTranslate"), p(), q(4, gc, 6, 7, "div", 79), p()), r15 & 2) {
    let t = E().$implicit;
    c(2), w(O(3, 2, "Options")), c(2), y("ngForOf", t.options);
  }
}
function vc(r15, e) {
  if (r15 & 1 && (h(0, "div", 43)(1, "div", 44)(2, "div", 45)(3, "div")(4, "div", 46)(5, "div", 16), v(6), p(), q(7, nc, 3, 3, "span", 47), p(), h(8, "div", 48), z(9, "app-exam-attempt-rich-content", 49), p(), h(10, "div", 50), v(11), k(12, "aceTranslate"), k(13, "aceTranslate"), p()(), h(14, "div", 51)(15, "div", 16), v(16), k(17, "aceTranslate"), p(), h(18, "div", 52), v(19), p(), h(20, "div", 53), v(21), k(22, "aceTranslate"), k(23, "aceTranslate"), p()()(), q(24, rc, 2, 4, "img", 54), h(25, "div", 55)(26, "div", 56), v(27), k(28, "aceTranslate"), p(), q(29, sc, 3, 2, "div", 57)(30, mc, 3, 2, "div", 9)(31, cc, 3, 3, "div", 9)(32, dc, 4, 4, "div", 9)(33, uc, 2, 0, "div", 9), p(), q(34, fc, 5, 4, "div", 58), p()()), r15 & 2) {
    let t, n = e.$implicit, a = e.index, i = E(2);
    de("question-card--optional", i.isOptionalQuestion(n)), c(5), de("attempt-review-label--optional", i.isOptionalQuestion(n)), c(), w(i.questionLabel(i.questionDisplayIndex(a))), c(), y("ngIf", i.isOptionalQuestion(n)), c(), de("attempt-review-rich--surface", i.hasDisplayRichContent(i.questionText(n))), c(), y("html", i.renderDisplayHtml(i.questionText(n))), c(2), ja(" ", O(12, 28, "Type:"), " ", i.questionTypeLabel(n.question == null ? null : n.question.type), " | ", O(13, 30, "Max Score:"), " ", (t = (t = n.attemptQuestion.marks) !== null && t !== void 0 ? t : n.question == null ? null : n.question.marks) !== null && t !== void 0 ? t : "--", " "), c(5), w(O(17, 32, "Awarded")), c(3), w(i.questionScore(n)), c(), de("text-success", i.questionCorrect(n) === true)("text-danger", i.questionCorrect(n) === false), c(), U(" ", i.questionCorrect(n) === null ? "--" : i.questionCorrect(n) ? O(22, 34, "Correct") : O(23, 36, "Incorrect"), " "), c(3), y("ngIf", i.questionImageUrl(n)), c(3), w(O(28, 38, "Learner Answer")), c(2), y("ngIf", i.isSelectableChoiceQuestion(n) && n.options.length), c(), y("ngIf", !i.isSelectableChoiceQuestion(n) && i.selectedOptions(n).length), c(), y("ngIf", !i.isSelectableChoiceQuestion(n) && !i.selectedOptions(n).length && (n.response == null ? null : n.response.answerText)), c(), y("ngIf", !i.isSelectableChoiceQuestion(n) && !i.selectedOptions(n).length && !(n.response != null && n.response.answerText) && i.answerFileUrl(n.response == null ? null : n.response.answerFilePath)), c(), y("ngIf", !i.isSelectableChoiceQuestion(n) && !i.selectedOptions(n).length && !(n.response != null && n.response.answerText) && !(n.response != null && n.response.answerFilePath)), c(), y("ngIf", n.options.length && !i.isSelectableChoiceQuestion(n));
  }
}
function xc(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "button", 84), le("click", function() {
      let a = se(t).$implicit, i = E(3);
      return oe(i.goToQuestionPage(a));
    }), v(1), p();
  }
  if (r15 & 2) {
    let t = e.$implicit, n = E(3);
    de("students-exams-pagination__page--active", n.questionPageIndex + 1 === t), c(), U(" ", t, " ");
  }
}
function bc(r15, e) {
  if (r15 & 1) {
    let t = he();
    h(0, "div", 81)(1, "button", 82), le("click", function() {
      se(t);
      let a = E(2);
      return oe(a.goToQuestionPage(a.questionPageIndex));
    }), v(2), k(3, "aceTranslate"), p(), q(4, xc, 2, 3, "button", 83), h(5, "button", 82), le("click", function() {
      se(t);
      let a = E(2);
      return oe(a.goToQuestionPage(a.questionPageIndex + 2));
    }), v(6), k(7, "aceTranslate"), p()();
  }
  if (r15 & 2) {
    let t = E(2);
    c(), y("disabled", t.questionPageIndex === 0), c(), U(" ", O(3, 5, "Prev"), " "), c(2), y("ngForOf", t.questionPageNumbers), c(), y("disabled", t.questionPageIndex + 1 === t.totalQuestionPages), c(), U(" ", O(7, 7, "Next"), " ");
  }
}
function _c(r15, e) {
  if (r15 & 1 && (h(0, "a", 76), v(1), k(2, "aceTranslate"), p()), r15 & 2) {
    let t = e.ngIf;
    y("href", t, kt), c(), U(" ", O(2, 2, "Open file"), " ");
  }
}
function yc(r15, e) {
  if (r15 & 1 && (h(0, "div", 86)(1, "div")(2, "div"), v(3), k(4, "aceTranslate"), p(), h(5, "div", 53), v(6), k(7, "aceTranslate"), k(8, "aceTranslate"), p()(), q(9, _c, 3, 4, "a", 87), p()), r15 & 2) {
    let t = e.$implicit, n = E(3);
    c(3), Ze("", O(4, 8, "Score:"), " ", n.formatScoreWithPercentage(n.markerRole === "SECOND_MARKER" ? t.secondMarkerScore : t.firstMarkerScore, n.assessmentTotalMarks), ""), c(2), de("text-success", n.fileResponseCorrect(t) === true)("text-danger", n.fileResponseCorrect(t) === false), c(), U(" ", n.fileResponseCorrect(t) === null ? "--" : n.fileResponseCorrect(t) ? O(7, 10, "Correct") : O(8, 12, "Incorrect"), " "), c(3), y("ngIf", n.answerFileUrl(t.answerFilePath));
  }
}
function Cc(r15, e) {
  if (r15 & 1 && (h(0, "div", 11)(1, "div", 44)(2, "div", 78), v(3), k(4, "aceTranslate"), p(), q(5, yc, 10, 14, "div", 85), p()()), r15 & 2) {
    let t = E(2);
    c(3), w(O(4, 2, "Additional File Responses")), c(2), y("ngForOf", t.fileResponses);
  }
}
function wc(r15, e) {
  if (r15 & 1 && (Pe(0), h(1, "div", 13)(2, "div", 14)(3, "div", 15)(4, "div", 16), v(5), k(6, "aceTranslate"), p(), h(7, "div", 17), z(8, "i", 18), p()(), h(9, "div", 19), v(10), p()(), h(11, "div", 14)(12, "div", 15)(13, "div", 16), v(14), k(15, "aceTranslate"), p(), h(16, "div", 20), z(17, "i", 21), p()(), h(18, "div", 19), v(19), p(), h(20, "div", 22), v(21), p()(), h(22, "div", 14)(23, "div", 15)(24, "div", 16), v(25), k(26, "aceTranslate"), p(), h(27, "div", 23), z(28, "i", 24), p()(), h(29, "div", 19), v(30), p()(), h(31, "div", 14)(32, "div", 15)(33, "div", 16), v(34), k(35, "aceTranslate"), p(), h(36, "div", 25), z(37, "i", 26), p()(), h(38, "div", 19), v(39), p()(), h(40, "div", 14)(41, "div", 15)(42, "div", 16), v(43), k(44, "aceTranslate"), p(), h(45, "div", 27), z(46, "i", 28), p()(), h(47, "div", 19), v(48), p()()(), h(49, "div", 29)(50, "div", 30)(51, "div", 31)(52, "div", 32), z(53, "i", 33), p()(), h(54, "div", 34)(55, "div", 16), v(56), k(57, "aceTranslate"), p(), h(58, "div", 35), v(59), p()()(), z(60, "div", 36), h(61, "div", 37)(62, "div", 31)(63, "div", 38), z(64, "i", 39), p()(), h(65, "div", 34)(66, "div", 16), v(67), k(68, "aceTranslate"), p(), h(69, "div", 40), v(70), k(71, "aceTranslate"), p()()()(), q(72, vc, 35, 40, "div", 41)(73, bc, 8, 9, "div", 42)(74, Cc, 6, 4, "div", 8), Ee()), r15 & 2) {
    let t = e.ngIf, n = E();
    c(5), w(O(6, 18, "Learner Name")), c(5), w(n.learnerPrimaryName), c(4), w(O(15, 20, "Marker")), c(5), w(n.markerPrimaryName), c(2), w(n.markerTitle), c(4), w(O(26, 22, "Submitted")), c(5), w(n.formatDateTime(t.submittedAt)), c(4), w(O(35, 24, "Graded At")), c(5), w(n.formatDateTime(n.markerGradedAt)), c(4), w(O(44, 26, "Status")), c(5), w(n.reviewStatusLabel(t.status)), c(8), w(O(57, 28, "Marker Score")), c(3), w(n.markerScoreDisplay), c(8), w(O(68, 30, "Marker Comment")), c(3), w(n.markerFeedback || O(71, 32, "No marker comment provided.")), c(2), y("ngForOf", n.pagedQuestions), c(), y("ngIf", n.totalQuestionPages > 1), c(), y("ngIf", n.fileResponses.length);
  }
}
var Yt = class r12 {
  constructor(e, t, n, a, i, l, m) {
    this.document = e;
    this.route = t;
    this.router = n;
    this.studentExamsService = a;
    this.instructorManagementService = i;
    this.translationService = l;
    this.appLanguageService = m;
  }
  brandingTerms = Rt(Qe);
  destroy$ = new St();
  selectedLanguage = (localStorage.getItem("appLang") || "en").toLowerCase();
  assessmentId = "";
  resultId = "";
  markerRole = "FIRST_MARKER";
  returnTo = "discrepancies";
  loading = false;
  errorMessage = null;
  result = null;
  assessmentNameEn = null;
  assessmentNameNative = null;
  assessmentMarkerId = null;
  assessmentMarkerName = null;
  assessmentTotalMarks = null;
  homeworkAttachments = [];
  questions = [];
  fileResponses = [];
  questionPageSize = 5;
  questionPageIndex = 0;
  instructorById = /* @__PURE__ */ new Map();
  ngOnInit() {
    this.appLanguageService.selectedLanguage$.pipe(Ve(this.destroy$)).subscribe((e) => {
      this.selectedLanguage = (e?.isoCode || this.selectedLanguage || "en").toLowerCase();
    }), this.route.paramMap.pipe(ke((e) => ({ assessmentId: e.get("assessmentId") ?? "", resultId: e.get("resultId") ?? "", returnTo: this.route.snapshot.routeConfig?.path?.startsWith("list/") ? "list" : "discrepancies" })), nt(({ assessmentId: e, resultId: t, returnTo: n }) => this.route.queryParamMap.pipe(ke((a) => ({ assessmentId: e, resultId: t, markerRole: a.get("markerRole") === "SECOND_MARKER" ? "SECOND_MARKER" : "FIRST_MARKER", markerName: a.get("markerName")?.trim() || null, returnTo: n }))))).subscribe(({ assessmentId: e, resultId: t, markerRole: n, markerName: a, returnTo: i }) => {
      this.assessmentId = e, this.resultId = t, this.markerRole = n, this.assessmentMarkerName = a, this.returnTo = i, this.load();
    });
  }
  ngOnDestroy() {
    this.destroy$.next(), this.destroy$.complete();
  }
  get breadcrumbItems() {
    let e = this.returnTo === "list" ? "/main/students-exams/list" : "/main/students-exams/discrepancies", t = this.assessmentId ? `${e}/${this.assessmentId}` : e;
    return [{ label: this.returnTo === "list" ? this.translationService.translate("Assessments List") : this.translationService.translate("Pending Release Assessments"), url: e }, { label: this.assessmentDisplayName, url: t }, { label: this.translationService.translate("View Correction") }];
  }
  get assessmentDisplayName() {
    let e = this.assessmentNameEn?.trim(), t = this.assessmentNameNative?.trim();
    return this.selectedLanguage === "ar" ? t || e || this.translationService.translate("Assessment Detail") : e || t || this.translationService.translate("Assessment Detail");
  }
  get markerTitle() {
    return this.markerRole === "SECOND_MARKER" ? this.translationService.translate("Second Marker Review") : this.translationService.translate("First Marker Review");
  }
  get markerScore() {
    return this.result ? this.markerRole === "SECOND_MARKER" ? this.result.secondMarkerScore ?? null : this.result.firstMarkerScore ?? null : null;
  }
  get markerFeedback() {
    return this.result ? this.markerRole === "SECOND_MARKER" ? this.result.secondMarkerFeedback ?? null : this.result.firstMarkerFeedback ?? null : null;
  }
  get markerGradedAt() {
    return this.result ? this.markerRole === "SECOND_MARKER" ? this.result.secondMarkerGradedAt ?? null : this.result.firstMarkerGradedAt ?? null : null;
  }
  get markerInstructorId() {
    return this.result ? this.markerRole === "SECOND_MARKER" ? this.result.secondMarkerInstructorId ?? null : this.result.firstMarkerInstructorId ?? null : null;
  }
  get markerDisplayName() {
    let e = this.markerInstructorRecord?.displayNameEn?.trim() || this.assessmentMarkerName?.trim();
    if (e) return e;
    let t = this.markerInstructorId?.trim();
    return t || "--";
  }
  get learnerPrimaryName() {
    let e = this.result?.learnerDisplayNameNative?.trim(), t = this.result?.learnerDisplayNameEn?.trim();
    return this.selectedLanguage === "ar" ? e || t || this.translationService.translate("Unknown Learner") : t || e || this.translationService.translate("Unknown Learner");
  }
  get learnerSecondaryName() {
    let e = this.result?.learnerDisplayNameNative?.trim(), t = this.result?.learnerDisplayNameEn?.trim();
    return this.selectedLanguage === "ar" ? !t || t === e ? "" : t : !e || e === t ? "" : e;
  }
  get markerPrimaryName() {
    let e = this.markerInstructorRecord?.displayNameNative?.trim(), t = this.markerDisplayName?.trim();
    return this.selectedLanguage === "ar" ? e || t || "--" : t || e || "--";
  }
  get markerSecondaryName() {
    let e = this.markerInstructorRecord?.displayNameNative?.trim(), t = this.markerDisplayName?.trim();
    return this.selectedLanguage === "ar" ? !t || t === e ? "" : t : !e || e === t ? "" : e;
  }
  get resultLearnerName() {
    let e = this.result?.learnerDisplayNameEn?.trim(), t = this.result?.learnerDisplayNameNative?.trim();
    return this.selectedLanguage === "ar" ? t || e || this.translationService.translate("Attempt Review") : e || t || this.translationService.translate("Attempt Review");
  }
  get markerInstructorRecord() {
    let e = [this.markerInstructorId?.trim(), this.assessmentMarkerId?.trim()].filter((t) => !!t);
    for (let t of e) {
      let n = this.instructorById.get(t);
      if (n) return n;
    }
    return null;
  }
  get markerScoreDisplay() {
    let e = this.totalAwardedScore;
    return e == null ? this.formatMarkerScore(this.markerScore) : this.formatMarkerScore(e);
  }
  get totalAwardedScore() {
    let e = this.questions.reduce((a, i) => a + this.questionScore(i), 0), t = this.fileResponses.reduce((a, i) => {
      let l = this.markerRole === "SECOND_MARKER" ? i.secondMarkerScore : i.firstMarkerScore;
      return a + (l ?? 0);
    }, 0), n = e + t;
    return n > 0 ? n : null;
  }
  get totalAvailableMarks() {
    let e = this.questions.reduce((a, i) => {
      let l = i.attemptQuestion.marks ?? i.question?.marks ?? 0;
      return a + l;
    }, 0), t = this.fileResponses.reduce((a, i) => {
      let l = this.homeworkAttachments.find((m) => m.id === i.homeworkAttachmentId)?.marks ?? 0;
      return a + l;
    }, 0), n = e + t;
    return n > 0 ? n : this.assessmentTotalMarks;
  }
  get pagedQuestions() {
    let e = this.questionPageIndex * this.questionPageSize;
    return this.questions.slice(e, e + this.questionPageSize);
  }
  get totalQuestionPages() {
    return Math.max(Math.ceil(this.questions.length / this.questionPageSize), 1);
  }
  get questionPageNumbers() {
    let e = this.totalQuestionPages, t = this.questionPageIndex + 1, n = Math.max(1, t - 2), a = Math.min(e, n + 4), i = Math.max(1, a - 4);
    return Array.from({ length: a - i + 1 }, (l, m) => i + m);
  }
  goBack() {
    if (!this.assessmentId) {
      this.router.navigate([this.returnTo === "list" ? "/main/students-exams/list" : "/main/students-exams/discrepancies"]);
      return;
    }
    this.router.navigate([this.returnTo === "list" ? "/main/students-exams/list" : "/main/students-exams/discrepancies", this.assessmentId]);
  }
  optionLabel(e) {
    return this.localizedText(e.optionTextEn, e.optionTextNative, e.id);
  }
  questionText(e) {
    return this.localizedText(e.question?.questionTextEn, e.question?.questionTextNative, this.translationService.translate("Question text unavailable"));
  }
  questionLabel(e) {
    return `${this.translationService.translate("Question")} ${e}`;
  }
  questionDisplayIndex(e) {
    return this.questionPageIndex * this.questionPageSize + e + 1;
  }
  isOptionalQuestion(e) {
    return e.isOptional;
  }
  questionTypeLabel(e) {
    switch ((e ?? "").toUpperCase()) {
      case "MCQ":
        return this.translationService.translate("MCQ");
      case "SHORT_ANSWER":
        return this.translationService.translate("Short Answer");
      case "ESSAY":
        return this.translationService.translate("Essay");
      case "TRUE_FALSE":
        return this.translationService.translate("True False");
      case "MATCHING":
        return this.translationService.translate("Matching");
      default:
        return e?.trim() || "--";
    }
  }
  reviewStatusLabel(e) {
    switch ((e ?? "").toUpperCase()) {
      case "SUBMITTED":
        return this.translationService.translate("Submitted");
      case "PUBLISHED":
        return this.translationService.translate("Published");
      case "COMPLETED":
        return this.translationService.translate("Completed");
      case "READY_FOR_REVIEW":
        return this.translationService.translate("Ready for Review");
      case "READY_TO_RELEASE":
        return this.translationService.translate("Ready to Release");
      case "RELEASED":
        return this.translationService.translate("Released");
      case "NEEDS_ADMIN_DECISION":
        return this.translationService.translate("Needs Admin Decision");
      case "PENDING":
        return this.translationService.translate("Pending");
      default:
        return e?.trim() || "--";
    }
  }
  formatDateTime(e) {
    if (!e) return "--";
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? e : new Intl.DateTimeFormat(this.dateLocale, { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }).format(t);
  }
  hasDisplayRichContent(e) {
    return this.hasFormulaOrHtml(this.normalizeDisplayContent(e));
  }
  renderDisplayHtml(e) {
    return this.normalizeDisplayContent(e);
  }
  questionScore(e) {
    return e.response ? this.markerRole === "SECOND_MARKER" ? e.response.secondMarkerScore ?? 0 : e.response.firstMarkerScore ?? 0 : 0;
  }
  questionCorrect(e) {
    return e.response ? this.markerRole === "SECOND_MARKER" ? e.response.secondMarkerIsCorrect ?? null : e.response.firstMarkerIsCorrect ?? null : null;
  }
  fileResponseCorrect(e) {
    return this.markerRole === "SECOND_MARKER" ? e.secondMarkerIsCorrect ?? e.isCorrect ?? null : e.firstMarkerIsCorrect ?? e.isCorrect ?? null;
  }
  selectedOption(e) {
    let [t] = this.selectedOptions(e);
    return t ?? null;
  }
  selectedOptions(e) {
    let t = this.selectedOptionIds(e);
    if (!t.length) return [];
    let n = new Set(t);
    return e.options.filter((a) => n.has(a.id));
  }
  isOptionSelected(e, t) {
    return this.selectedOptionIds(e).includes(t);
  }
  isMultiSelectQuestion(e) {
    return e.question?.type === "MCQ" && !!e.question?.allowMultipleSelection;
  }
  isTrueFalseQuestion(e) {
    return e.question?.type === "TRUE_FALSE";
  }
  isSelectableChoiceQuestion(e) {
    return this.isMcqQuestion(e) || this.isTrueFalseQuestion(e);
  }
  isMcqQuestion(e) {
    return e.question?.type === "MCQ";
  }
  optionLetter(e) {
    return ["A", "B", "C", "D", "E", "F"][e] ?? `${e + 1}`;
  }
  isSelectedCorrectOption(e, t) {
    return this.isOptionSelected(e, t.id) && !!t.isCorrect;
  }
  isSelectedIncorrectOption(e, t) {
    return this.isOptionSelected(e, t.id) && !t.isCorrect;
  }
  partialCorrectSelectionNote(e) {
    if (!this.isMultiSelectQuestion(e)) return "";
    let t = this.selectedOptions(e);
    if (!t.length) return "";
    let n = t.every((i) => !!i.isCorrect), a = e.options.some((i) => !!i.isCorrect && !this.isOptionSelected(e, i.id));
    return !n || !a ? "" : this.translationService.translate("Learner selected a correct answer, but there are other correct answers not selected.");
  }
  goToQuestionPage(e) {
    e < 1 || e > this.totalQuestionPages || (this.questionPageIndex = e - 1);
  }
  selectedOptionIds(e) {
    let t = e.response;
    if (!t) return [];
    let n = (t.selectedOptionIds ?? []).map((i) => i?.trim()).filter((i) => !!i);
    if (n.length) return n;
    let a = t.selectedOptionId?.trim();
    return a ? [a] : [];
  }
  questionImageUrl(e) {
    return this.mediaUrl(e.question?.questionImagePath);
  }
  answerFileUrl(e) {
    return this.mediaUrl(e);
  }
  load() {
    if (!this.resultId) {
      this.errorMessage = this.translationService.translate("Attempt review not found.");
      return;
    }
    this.loading = true, this.errorMessage = null, this.result = null, this.assessmentNameEn = null, this.assessmentNameNative = null, this.assessmentMarkerId = null, this.assessmentMarkerName = null, this.assessmentTotalMarks = null, this.homeworkAttachments = [], this.questions = [], this.fileResponses = [], this.questionPageIndex = 0, Oe({ assessmentEntry: this.assessmentId ? this.studentExamsService.getExamDefinitions().pipe(ke((e) => e.find((t) => t.assessment.id === this.assessmentId) ?? null), ye(() => ie(null))) : ie(null), assessmentPreview: this.assessmentId ? this.studentExamsService.getAssessmentPreview(this.assessmentId).pipe(ye(() => ie({ assessmentQuestions: [], homeworkAttachments: [] }))) : ie({ assessmentQuestions: [], homeworkAttachments: [] }), result: this.studentExamsService.getLearnerAssessmentResultForInstructor(this.resultId), attemptQuestions: this.studentExamsService.getLearnerAttemptQuestions(this.resultId), responses: this.studentExamsService.getLearnerQuestionResponses(this.resultId, this.markerRole), fileResponses: this.studentExamsService.getLearnerFileQuestionResponses(this.resultId, this.markerRole), instructors: this.instructorManagementService.getInstructors(0, 1e3).pipe(ke((e) => this.normalizeInstructorList(e)), ye(() => ie([]))) }).pipe(ke(({ assessmentEntry: e, assessmentPreview: t, result: n, attemptQuestions: a, responses: i, fileResponses: l, instructors: m }) => {
      this.result = n, this.assessmentNameEn = e?.assessment.nameEn ?? null, this.assessmentNameNative = e?.assessment.nameNative ?? null, this.fileResponses = l, this.homeworkAttachments = t.homeworkAttachments ?? [], this.indexInstructors(m), this.assessmentMarkerId = this.markerRole === "SECOND_MARKER" ? e?.assessment.secondMarkerId ?? null : e?.assessment.firstMarkerId ?? e?.assessment.instructorId ?? null, this.assessmentMarkerName = this.markerRole === "SECOND_MARKER" ? e?.assessment.secondMarkerName ?? null : e?.assessment.firstMarkerName ?? e?.assessment.instructorName ?? null, this.assessmentTotalMarks = e?.assessment.totalMarks ?? null;
      let u = new Set(t.assessmentQuestions.filter((M) => !!M.assessmentQuestion.optionalQuestion).map((M) => M.assessmentQuestion.questionId?.trim()).filter((M) => !!M)), f = new Map(t.assessmentQuestions.map((M) => [M.assessmentQuestion.questionId?.trim() ?? "", M])), _ = [...a].sort((M, S) => (M.orderIndex ?? 0) - (S.orderIndex ?? 0));
      return _.length ? _.map((M) => {
        let S = f.get(M.questionBankItemId?.trim() ?? "");
        return { attemptQuestion: M, question: S?.question ?? null, options: S?.options ?? [], response: i.find((P) => P.questionBankItemId === M.questionBankItemId) ?? null, isOptional: u.has(M.questionBankItemId?.trim() ?? "") };
      }) : [];
    })).subscribe({ next: (e) => {
      this.questions = e, this.questionPageIndex = 0, this.loading = false;
    }, error: () => {
      this.loading = false, this.errorMessage = this.translationService.translate("Failed to load attempt review.");
    } });
  }
  formatScoreWithPercentage(e, t) {
    if (e == null) return "--";
    if (t == null || t <= 0) return this.formatNumber(e);
    let n = Math.min(e, t), a = Math.max(e - t, 0), i = this.formatNumber(n), l = a > 0 ? ` (+${this.formatNumber(a)} bonus)` : "", m = this.formatNumber(t), u = e / t * 100;
    return `${i} / ${m}${l}  (${this.formatPercentage(u)})`;
  }
  localizedText(e, t, n = "--") {
    let a = (e ?? "").trim(), i = (t ?? "").trim();
    return this.selectedLanguage === "ar" ? i || a || n : a || i || n;
  }
  normalizeInstructorList(e) {
    let t = e?.data ?? e;
    return Array.isArray(t) ? t : Array.isArray(t?.content) ? t.content : Array.isArray(e?.content) ? e.content : [];
  }
  indexInstructors(e) {
    this.instructorById.clear(), e.forEach((t) => {
      [t.id, t.userId].filter((n) => !!n && n.trim().length > 0).forEach((n) => this.instructorById.set(n.trim(), t));
    });
  }
  get dateLocale() {
    switch (this.selectedLanguage) {
      case "ar":
        return "ar";
      case "de":
        return "de-DE";
      case "fr":
        return "fr-FR";
      case "en":
      default:
        return "en-GB";
    }
  }
  formatNumber(e) {
    return Number.isInteger(e) ? `${e}` : e.toFixed(2).replace(/\.?0+$/, "");
  }
  formatMarkerScore(e) {
    if (e == null) return "--";
    if (this.assessmentTotalMarks == null || this.assessmentTotalMarks <= 0) return this.formatNumber(e);
    let t = Math.min(e, this.assessmentTotalMarks), n = Math.max(e - this.assessmentTotalMarks, 0), a = n > 0 ? ` (+${this.formatNumber(n)} bonus)` : "";
    return `${this.formatNumber(t)} / ${this.formatNumber(this.assessmentTotalMarks)}${a}`;
  }
  formatPercentage(e) {
    return `${e.toFixed(1).replace(/\.0$/, "")}%`;
  }
  mediaUrl(e) {
    let t = (e ?? "").trim();
    return t ? /^https?:\/\//i.test(t) ? t : `${Qe.baseUrl}/media/${t.replace(/^\/+/, "")}` : null;
  }
  hasFormulaOrHtml(e) {
    return e ? /ql-formula/.test(e) || /<[a-z][\s\S]*>/i.test(e) : false;
  }
  containsLatexExpression(e) {
    return !!(e && (/\\[a-zA-Z]+/.test(e) || /(\{[^{}]+\}|[A-Za-z0-9]+)\s*[\^_]/.test(e)));
  }
  normalizeDisplayContent(e) {
    if (!e || /ql-formula/.test(e) || !this.containsLatexExpression(e)) return e ?? "";
    if (/<[a-z][\s\S]*>/i.test(e)) {
      let m = this.document.createElement("div");
      return m.innerHTML = e, this.convertLatexTextNodes(m) ? m.innerHTML : e;
    }
    let t = [], n = "", a = 0, i = false, l = () => {
      n && (t.push(this.escapeHtml(n).replace(/\r?\n/g, "<br>")), n = "");
    };
    for (; a < e.length; ) {
      let m = this.readFormulaExpression(e, a);
      if (m) {
        l(), t.push(this.renderFormulaEmbedHtml(m)), a += m.length, i = true;
        continue;
      }
      n += e[a], a += 1;
    }
    return l(), i ? `<p>${t.join("")}</p>` : e;
  }
  convertLatexTextNodes(e) {
    let t = false;
    return Array.from(e.childNodes).forEach((a) => {
      if (a.nodeType === Node.TEXT_NODE) {
        let i = a.textContent ?? "";
        if (!this.containsLatexExpression(i)) return;
        let l = this.createFormulaFragmentFromText(i);
        l && (a.parentNode?.replaceChild(l, a), t = true);
        return;
      }
      a.nodeType === Node.ELEMENT_NODE && (t = this.convertLatexTextNodes(a) || t);
    }), t;
  }
  createFormulaFragmentFromText(e) {
    let t = this.document.createDocumentFragment(), n = "", a = 0, i = false, l = () => {
      n && (t.appendChild(this.document.createTextNode(n)), n = "");
    };
    for (; a < e.length; ) {
      let m = this.readFormulaExpression(e, a);
      if (m) {
        l();
        let u = this.document.createElement("div");
        u.innerHTML = this.renderFormulaEmbedHtml(m);
        let f = u.firstChild;
        f ? (t.appendChild(f), i = true) : n += m, a += m.length;
        continue;
      }
      n += e[a], a += 1;
    }
    return l(), i ? t : null;
  }
  readFormulaExpression(e, t) {
    return this.readLatexExpression(e, t) ?? this.readExponentExpression(e, t);
  }
  readLatexExpression(e, t) {
    if (e[t] !== "\\") return null;
    let n = t + 1;
    for (; n < e.length && /[a-zA-Z]/.test(e[n]); ) n += 1;
    if (n === t + 1) return null;
    let a = 0;
    for (; n < e.length; ) {
      let i = e[n];
      if (i === "{") {
        a += 1, n += 1;
        continue;
      }
      if (i === "}") {
        if (a === 0) break;
        a -= 1, n += 1;
        continue;
      }
      if (a === 0 && /\s/.test(i)) break;
      n += 1;
    }
    return e.slice(t, n);
  }
  readExponentExpression(e, t) {
    if (!e.slice(t).match(/^(\{[^{}]+\}|[A-Za-z0-9]+)\s*[\^_]/)) return null;
    let i = t;
    for (; i < e.length; ) {
      let m = e[i], u = e[i + 1] ?? "", f = e[i + 2] ?? "";
      if (/[A-Za-z0-9{}^_=+\-*/()\\\s]/.test(m)) {
        i += 1;
        continue;
      }
      if (m === "." && /\s/.test(u) && /[A-Za-z]/.test(f)) break;
      break;
    }
    let l = e.slice(t, i).trimEnd().replace(/[.,;:!?]+$/, "");
    return /[\^_]/.test(l) ? l : null;
  }
  renderFormulaEmbedHtml(e) {
    return `<span class="ql-formula" data-value="${this.escapeHtml(e)}"></span>`;
  }
  escapeHtml(e) {
    return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  static \u0275fac = function(t) {
    return new (t || r12)(W(Hn), W(At), W(Tt), W(Lt), W(an), W(it), W(Dt));
  };
  static \u0275cmp = ze({ type: r12, selectors: [["app-exam-attempt-review"]], standalone: true, features: [Ue], decls: 13, vars: 10, consts: [[1, "students-exams-page"], [1, "students-exams-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger mt-3", 4, "ngIf"], ["class", "card mt-3", 4, "ngIf"], [4, "ngIf"], [1, "alert", "alert-danger", "mt-3"], [1, "card", "mt-3"], [1, "card-body", "text-muted"], [1, "attempt-review-stats", "mt-3"], [1, "attempt-review-stat"], [1, "attempt-review-stat__header"], [1, "attempt-review-label"], [1, "attempt-review-stat__icon", "attempt-review-stat__icon--orange"], ["aria-hidden", "true", 1, "fa", "fa-user-graduate"], [1, "attempt-review-value", "value-small"], [1, "attempt-review-stat__icon", "attempt-review-stat__icon--purple"], ["aria-hidden", "true", 1, "fa", "fa-user-check"], [1, "attempt-review-stat__secondary"], [1, "attempt-review-stat__icon", "attempt-review-stat__icon--indigo"], ["aria-hidden", "true", 1, "fa", "fa-paper-plane"], [1, "attempt-review-stat__icon", "attempt-review-stat__icon--green"], ["aria-hidden", "true", 1, "fa", "fa-check"], [1, "attempt-review-stat__icon", "attempt-review-stat__icon--slate"], ["aria-hidden", "true", 1, "fa", "fa-flag"], [1, "attempt-review-summary", "mt-3"], [1, "attempt-review-summary__section", "attempt-review-summary__section--score"], [1, "attempt-review-summary__icon-shell"], [1, "attempt-review-score-panel__icon"], ["aria-hidden", "true", 1, "fa", "fa-percent"], [1, "attempt-review-summary__content"], [1, "attempt-review-score-panel__value"], ["aria-hidden", "true", 1, "attempt-review-summary__divider"], [1, "attempt-review-summary__section", "attempt-review-summary__section--comment"], [1, "attempt-review-comment-panel__icon"], ["aria-hidden", "true", 1, "mdi", "mdi-message-text-outline"], [1, "attempt-review-comment-panel__text"], ["class", "card question-card mt-3", 3, "question-card--optional", 4, "ngFor", "ngForOf"], ["class", "students-exams-pagination mt-3", 4, "ngIf"], [1, "card", "question-card", "mt-3"], [1, "card-body"], [1, "question-card-header"], [1, "attempt-review-heading"], ["class", "attempt-review-chip attempt-review-chip--optional", 4, "ngIf"], [1, "attempt-review-rich", "attempt-review-rich--question", "mb-2"], [3, "html"], [1, "small", "text-muted"], [1, "question-score-box"], [1, "question-score-value"], [1, "small"], ["class", "question-image mt-3", 3, "src", "alt", 4, "ngIf"], [1, "answer-block", "mt-3"], [1, "attempt-review-label", "mb-1"], ["class", "attempt-mcq-list", 4, "ngIf"], ["class", "options-list mt-3", 4, "ngIf"], [1, "attempt-review-chip", "attempt-review-chip--optional"], [1, "question-image", "mt-3", 3, "src", "alt"], [1, "attempt-mcq-list"], ["class", "attempt-mcq-note attempt-mcq-note--warning", 4, "ngIf"], ["class", "attempt-mcq-option", 3, "attempt-mcq-option--selected-correct", "attempt-mcq-option--selected-incorrect", 4, "ngFor", "ngForOf"], [1, "attempt-mcq-note", "attempt-mcq-note--warning"], [1, "attempt-mcq-option"], [1, "attempt-mcq-option__stem"], [1, "attempt-mcq-option__letter"], [1, "attempt-mcq-option__checkbox-wrap"], ["type", "checkbox", "disabled", "", 1, "form-check-input", "attempt-mcq-option__checkbox", 3, "checked"], [1, "attempt-mcq-option__content"], [1, "attempt-review-rich"], ["class", "small text-muted mb-2", 4, "ngIf"], ["class", "mb-2", 4, "ngFor", "ngForOf"], [1, "small", "text-muted", "mb-2"], [1, "mb-2"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], [1, "options-list", "mt-3"], [1, "attempt-review-label", "mb-2"], ["class", "option-row", 3, "option-row--selected", "option-row--correct", 4, "ngFor", "ngForOf"], [1, "option-row"], [1, "students-exams-pagination", "mt-3"], ["type", "button", 1, "students-exams-pagination__nav", 3, "click", "disabled"], ["type", "button", "class", "students-exams-pagination__page", 3, "students-exams-pagination__page--active", "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "students-exams-pagination__page", 3, "click"], ["class", "file-response-row", 4, "ngFor", "ngForOf"], [1, "file-response-row"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href", 4, "ngIf"]], template: function(t, n) {
    t & 1 && (h(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), v(4), k(5, "aceTranslate"), p()(), h(6, "div", 4)(7, "app-button", 5), k(8, "aceTranslate"), le("btnClick", function() {
      return n.goBack();
    }), p(), z(9, "app-breadcrumb", 6), p()(), q(10, ec, 2, 1, "div", 7)(11, tc, 4, 3, "div", 8)(12, wc, 75, 34, "ng-container", 9), p()), t & 2 && (c(4), w(O(5, 6, "Attempt Review")), c(3), y("buttonText", O(8, 8, "Back")), c(2), y("items", n.breadcrumbItems), c(), y("ngIf", n.errorMessage), c(), y("ngIf", n.loading), c(), y("ngIf", !n.loading && n.result));
  }, dependencies: [Fe, Pt, Et, st, ot, Nt, fn], styles: [`

.students-exams-page[_ngcontent-%COMP%] {
  padding: 1.5rem;
  max-width: 1440px;
  margin: 0 auto;
}
.attempt-review-toolbar[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
}
.attempt-review-footer[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  padding-bottom: 0.5rem;
}
[_nghost-%COMP%]     app-button .normal-btn-border {
  min-height: 40px;
  border-radius: 0.625rem;
  font-weight: 600;
  padding: 0.55rem 1rem;
}
.attempt-review-card[_ngcontent-%COMP%], 
.question-card[_ngcontent-%COMP%] {
  border: 1px solid #d9e2f2;
  border-radius: 1rem;
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.07);
  overflow: hidden;
}
.attempt-review-card[_ngcontent-%COMP%] {
  background:
    radial-gradient(
      circle at top right,
      rgba(51, 51, 255, 0.08),
      transparent 28%),
    linear-gradient(
      180deg,
      #fdfefe 0%,
      #f8fbff 100%);
}
.question-card--optional[_ngcontent-%COMP%] {
  border-color: #fed7aa;
  background: #fff7ed;
}
.attempt-review-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], 
.question-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {
  padding: 1.35rem 1.4rem;
}
.attempt-review-header[_ngcontent-%COMP%], 
.question-card-header[_ngcontent-%COMP%], 
.file-response-row[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-start;
}
.attempt-review-header[_ngcontent-%COMP%] {
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(217, 226, 242, 0.75);
}
.question-card-header[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 150px;
  align-items: start;
  gap: 1.25rem;
}
.question-card-header[_ngcontent-%COMP%]    > [_ngcontent-%COMP%]:first-child {
  min-width: 0;
}
.attempt-review-heading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
  margin-bottom: 0.35rem;
}
.attempt-review-label[_ngcontent-%COMP%] {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.72rem;
  font-weight: 700;
  color: #6b7280;
}
.attempt-review-label--optional[_ngcontent-%COMP%] {
  color: #b45309;
}
.attempt-review-badge[_ngcontent-%COMP%] {
  padding: 0.6rem 0.9rem;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
  box-shadow: inset 0 0 0 1px rgba(29, 78, 216, 0.08);
}
.attempt-review-chip[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: 0.26rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1;
}
.attempt-review-chip--optional[_ngcontent-%COMP%] {
  background: #ffedd5;
  color: #c2410c;
}
.attempt-review-stats[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.9rem;
  margin-top: 1.25rem;
}
.attempt-review-stat[_ngcontent-%COMP%] {
  min-height: 96px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.35rem;
  padding: 0.8rem 1.05rem 0.75rem;
  border-radius: 0.5rem;
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(247, 250, 255, 0.98) 100%);
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.05);
  border: 1px solid #e7edf7;
}
.attempt-review-stat__header[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}
.attempt-review-stat__icon[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  border-radius: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex: 0 0 auto;
}
.attempt-review-stat__icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 1rem;
}
.attempt-review-stat__secondary[_ngcontent-%COMP%] {
  color: #6b7280;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.25;
}
.attempt-review-stat__icon--blue[_ngcontent-%COMP%] {
  background: #4554ff;
}
.attempt-review-stat__icon--indigo[_ngcontent-%COMP%] {
  background: #3b82f6;
}
.attempt-review-stat__icon--orange[_ngcontent-%COMP%] {
  background: #f59e0b;
}
.attempt-review-stat__icon--green[_ngcontent-%COMP%] {
  background: #10b981;
}
.attempt-review-stat__icon--purple[_ngcontent-%COMP%] {
  background: #8b5cf6;
}
.attempt-review-stat__icon--lavender[_ngcontent-%COMP%] {
  background: #c4b5fd;
  color: #fff;
}
.attempt-review-stat__icon--slate[_ngcontent-%COMP%] {
  background: #475569;
}
.option-row[_ngcontent-%COMP%] {
  padding: 1rem 1.05rem;
  border-radius: 0.85rem;
  background:
    linear-gradient(
      180deg,
      #fbfdff 0%,
      #f6faff 100%);
  border: 1px solid #d7e4fb;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
.attempt-review-summary[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(150px, 0.45fr) auto minmax(0, 1.55fr);
  gap: 0;
  align-items: stretch;
  padding: 1.25rem 1.4rem;
  border-radius: 1rem;
  border: 1px solid #dbe6f7;
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(247, 250, 255, 0.98) 100%);
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.06);
}
.attempt-review-summary__section[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}
.attempt-review-summary__section--score[_ngcontent-%COMP%] {
  padding-right: 0.95rem;
}
.attempt-review-summary__section--comment[_ngcontent-%COMP%] {
  padding-left: 1.25rem;
}
.attempt-review-summary__divider[_ngcontent-%COMP%] {
  width: 1px;
  align-self: stretch;
  background:
    linear-gradient(
      180deg,
      rgba(217, 226, 242, 0) 0%,
      rgb(217, 226, 242) 18%,
      rgb(217, 226, 242) 82%,
      rgba(217, 226, 242, 0) 100%);
}
.attempt-review-summary__icon-shell[_ngcontent-%COMP%] {
  width: 3.3rem;
  height: 3.3rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(
      circle at 30% 30%,
      rgba(255, 255, 255, 0.9),
      rgba(232, 238, 255, 0.85));
  flex: 0 0 auto;
}
.attempt-review-summary__content[_ngcontent-%COMP%] {
  min-width: 0;
}
.attempt-review-score-panel__icon[_ngcontent-%COMP%] {
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #4554ff;
  color: #fff;
  flex: 0 0 auto;
  box-shadow: 0 10px 24px rgba(69, 84, 255, 0.24);
}
.attempt-review-comment-panel__icon[_ngcontent-%COMP%] {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #eef2ff;
  color: #2f43ff;
  flex: 0 0 auto;
}
.attempt-review-score-panel__value[_ngcontent-%COMP%] {
  margin-top: 0.4rem;
  font-size: clamp(0.95rem, 1.1vw, 1.35rem);
  font-weight: 700;
  line-height: 1.12;
  color: #2436d8;
  text-wrap: pretty;
}
.attempt-review-comment-panel__text[_ngcontent-%COMP%] {
  margin-top: 0.4rem;
  font-size: 1rem;
  line-height: 1.6;
  color: #52606d;
  text-wrap: pretty;
}
.attempt-review-rich[_ngcontent-%COMP%] {
  color: #0f172a;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.attempt-review-rich--question[_ngcontent-%COMP%] {
  font-size: 1.15rem;
  line-height: 1.7;
}
.attempt-review-rich--surface[_ngcontent-%COMP%] {
  padding: 0.9rem 1rem;
  border-radius: 0.85rem;
  background: #f8fbff;
  border: 1px solid #d7e4fb;
}
.attempt-review-rich[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:last-child {
  margin-bottom: 0;
}
.attempt-review-value[_ngcontent-%COMP%] {
  margin-top: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.25;
  color: #2436d8;
  font-feature-settings:
    "ss01" on,
    "cv01" on,
    "cv11" on;
  text-wrap: pretty;
}
.value-small[_ngcontent-%COMP%] {
  font-size: 0.88rem;
  line-height: 1.2;
  font-weight: 600;
  color: #243b53;
}
.question-score-box[_ngcontent-%COMP%] {
  width: 150px;
  min-width: 150px;
  justify-self: end;
  padding: 0.95rem 1rem;
  border-radius: 0.85rem;
  border: 1px solid #d7e4fb;
  background:
    linear-gradient(
      180deg,
      #ffffff 0%,
      #f7faff 100%);
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.05);
  text-align: right;
}
.question-score-value[_ngcontent-%COMP%] {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f172a;
}
.question-image[_ngcontent-%COMP%] {
  max-width: 100%;
  max-height: 280px;
  object-fit: contain;
  border-radius: 0.75rem;
  border: 1px solid #d7e4fb;
  background: #fff;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
}
.answer-block[_ngcontent-%COMP%] {
  margin-top: 1.1rem;
  padding: 1rem 1.05rem;
  border-radius: 1rem;
  background:
    linear-gradient(
      180deg,
      #ffffff 0%,
      #f9fbff 100%);
  border: 1px solid #e5edf9;
}
.attempt-mcq-list[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
.attempt-mcq-option[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.95rem 1rem;
  border-radius: 1rem;
  border: 1px solid #d7e4fb;
  background: #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);
}
.attempt-mcq-option--selected-correct[_ngcontent-%COMP%] {
  border-color: #b7ebc6;
  background: #eefcf2;
}
.attempt-mcq-option--selected-incorrect[_ngcontent-%COMP%] {
  border-color: #f3c2c0;
  background: #fef3f2;
}
.attempt-mcq-option__stem[_ngcontent-%COMP%], 
.attempt-mcq-option__checkbox-wrap[_ngcontent-%COMP%] {
  flex-shrink: 0;
}
.attempt-mcq-option__letter[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.45rem;
  height: 2.45rem;
  border-radius: 999px;
  border: 1px solid #d7e4fb;
  background: #fff;
  color: #193c7a;
  font-size: 0.95rem;
  font-weight: 700;
}
.attempt-mcq-option--selected-correct[_ngcontent-%COMP%]   .attempt-mcq-option__letter[_ngcontent-%COMP%] {
  border-color: #9ddfb1;
  background: #dcf5e5;
  color: #0f7b42;
}
.attempt-mcq-option--selected-incorrect[_ngcontent-%COMP%]   .attempt-mcq-option__letter[_ngcontent-%COMP%] {
  border-color: #f2c1bf;
  background: #fde8e7;
  color: #c0392b;
}
.attempt-mcq-option__checkbox[_ngcontent-%COMP%] {
  width: 1.2rem;
  height: 1.2rem;
  margin: 0;
  accent-color: #8b8ff2;
  cursor: default;
}
.attempt-mcq-option--selected-correct[_ngcontent-%COMP%]   .attempt-mcq-option__checkbox[_ngcontent-%COMP%] {
  accent-color: #0f7b42;
}
.attempt-mcq-option--selected-incorrect[_ngcontent-%COMP%]   .attempt-mcq-option__checkbox[_ngcontent-%COMP%] {
  accent-color: #c0392b;
}
.attempt-mcq-option__content[_ngcontent-%COMP%] {
  min-width: 0;
  flex: 1;
}
.attempt-mcq-note[_ngcontent-%COMP%] {
  margin-bottom: 0.75rem;
  padding: 0.8rem 0.95rem;
  border-radius: 0.85rem;
  font-size: 0.84rem;
  font-weight: 700;
  line-height: 1.45;
}
.attempt-mcq-note--warning[_ngcontent-%COMP%] {
  border: 1px solid #f7d58d;
  background: #fff7e6;
  color: #9a6700;
}
.option-row[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.5rem;
}
.option-row--selected[_ngcontent-%COMP%] {
  border-color: #93c5fd;
  background: #eff6ff;
}
.option-row--correct[_ngcontent-%COMP%] {
  border-color: #b7ebc6;
  background: #eefcf2;
}
.file-response-row[_ngcontent-%COMP%] {
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
}
.students-exams-pagination[_ngcontent-%COMP%] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}
.students-exams-pagination__nav[_ngcontent-%COMP%], 
.students-exams-pagination__page[_ngcontent-%COMP%] {
  min-width: 2.25rem;
  height: 2.25rem;
  padding: 0 0.8rem;
  border: 1px solid #d9e2ec;
  border-radius: 0.6rem;
  background: #fff;
  color: #52606d;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1;
  transition:
    border-color 140ms ease,
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease;
}
.students-exams-pagination__nav[_ngcontent-%COMP%]:hover:not(:disabled), 
.students-exams-pagination__page[_ngcontent-%COMP%]:hover:not(.students-exams-pagination__page--active) {
  border-color: #bfd0ff;
  background: #f8faff;
  color: #2f43ff;
}
.students-exams-pagination__page--active[_ngcontent-%COMP%] {
  border-color: #2f43ff;
  background: #2f43ff;
  color: #fff;
  box-shadow: 0 8px 18px rgba(47, 67, 255, 0.2);
}
.students-exams-pagination__nav[_ngcontent-%COMP%]:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.file-response-row[_ngcontent-%COMP%]:last-child {
  border-bottom: none;
}
@media (max-width: 991px) {
  .students-exams-page[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .attempt-review-summary[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1rem;
  }
  .attempt-review-summary__section--score[_ngcontent-%COMP%], 
   .attempt-review-summary__section--comment[_ngcontent-%COMP%] {
    padding: 0;
  }
  .attempt-review-summary__divider[_ngcontent-%COMP%] {
    width: 100%;
    height: 1px;
  }
  .attempt-review-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%], 
   .question-card[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%] {
    padding: 1rem;
  }
  .question-card-header[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr) 140px;
    gap: 1rem;
  }
  .question-score-box[_ngcontent-%COMP%] {
    width: 140px;
    min-width: 140px;
  }
  .attempt-mcq-option[_ngcontent-%COMP%] {
    align-items: flex-start;
    flex-wrap: wrap;
  }
}
@media (max-width: 767px) {
  .question-card-header[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .question-score-box[_ngcontent-%COMP%] {
    width: 100%;
    min-width: 0;
    justify-self: stretch;
  }
}`] });
};
var Mc = [{ path: "", component: Xn, children: [{ path: "", redirectTo: "list", pathMatch: "full" }, { path: "list", component: on }, { path: "list/:assessmentId", component: vn }, { path: "list/:assessmentId/reviews/:resultId", component: Yt }, { path: "discrepancies", component: Ut }, { path: "discrepancies/:assessmentId", component: Ut }, { path: "discrepancies/:assessmentId/reviews/:resultId", component: Yt }] }], Pr = class r13 {
  static \u0275fac = function(t) {
    return new (t || r13)();
  };
  static \u0275mod = $n({ type: r13 });
  static \u0275inj = Gn({ imports: [Cn.forChild(Mc), Cn] });
};
var Gs = class r14 {
  static \u0275fac = function(t) {
    return new (t || r14)();
  };
  static \u0275mod = $n({ type: r14 });
  static \u0275inj = Gn({ imports: [Fe, It, Cn, Pr, on, vn, Ut, Yt, st] });
};
export { Gs as StudentsExamsModule };
