import {
  GuardianLearnersService
} from "./chunk-4R7AD2I6.js";
import {
  getHttpErrorMessage
} from "./chunk-KM2KU6HN.js";
import {
  environment
} from "./chunk-L2HA4C4Y.js";
import "./chunk-N3WNIVRV.js";
import {
  AceTranslatePipe,
  AppCookieService,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  HttpClient,
  HttpHeaders,
  NgClass,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  TabPanelComponent,
  TabViewComponent,
  ToastrService,
  TranslationService,
  firstValueFrom,
  jspdf_es_min_default,
  map,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-SQ427LGM.js";
import {
  require_html2canvas
} from "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues,
  __toESM
} from "./chunk-SNAWSAZB.js";

// src/app/services/child-feedbacks.service.ts
var ChildFeedbacksService = class _ChildFeedbacksService {
  http;
  headers = new HttpHeaders({ "X-User-Role": "GUARDIAN" });
  feedbackBaseUrl = environment.parentFeedbackBaseUrl || environment.baseUrl;
  feedbackEndpoint = `${this.feedbackBaseUrl}${environment.endpoints.learnerManagement.learnerFeedback}`;
  learnersFeedbackEndpoint = `${this.feedbackBaseUrl}${environment.endpoints.learnerManagement.learnersFeedback}`;
  constructor(http) {
    this.http = http;
  }
  getParentLearnerFeedback(parentId, page = 0, size = 100, sort = "updatedAt,desc") {
    return this.http.get(`${this.feedbackEndpoint}/parent/${parentId}`, {
      headers: this.headers,
      params: { page, size, sort }
    }).pipe(map((response) => this.normalizePage(response)));
  }
  getLearnerFeedback(learnerId, page = 0, size = 100, sort = "updatedAt,desc") {
    return this.http.get(`${this.feedbackEndpoint}/learner/${learnerId}`, {
      headers: this.headers,
      params: { page, size, sort }
    }).pipe(map((response) => this.normalizePage(response)));
  }
  getParentLearnersFeedback(parentId, page = 0, size = 100, sort = "createdAt,desc") {
    return this.http.get(`${this.learnersFeedbackEndpoint}/parent/${parentId}`, { headers: this.headers, params: { page, size, sort } }).pipe(map((response) => this.normalizeParentLearnersPage(response)));
  }
  getLearnerLearnersFeedback(learnerId, page = 0, size = 100, sort = "createdAt,desc") {
    return this.http.get(`${this.learnersFeedbackEndpoint}/learner/${learnerId}`, { headers: this.headers, params: { page, size, sort } }).pipe(map((response) => this.normalizeParentLearnersPage(response)));
  }
  normalizePage(response) {
    const payload = response?.data || response || {};
    return {
      content: Array.isArray(payload.content) ? payload.content : [],
      totalElements: Number(payload.totalElements || 0),
      totalPages: Number(payload.totalPages || 0),
      size: Number(payload.size || 0),
      number: Number(payload.number || 0),
      first: Boolean(payload.first),
      last: Boolean(payload.last),
      numberOfElements: Number(payload.numberOfElements || 0),
      empty: Boolean(payload.empty)
    };
  }
  normalizeParentLearnersPage(response) {
    const payload = response?.data || response || {};
    return {
      content: Array.isArray(payload.content) ? payload.content : [],
      totalElements: Number(payload.totalElements || 0),
      totalPages: Number(payload.totalPages || 0),
      size: Number(payload.size || 0),
      number: Number(payload.number || 0),
      first: Boolean(payload.first),
      last: Boolean(payload.last),
      numberOfElements: Number(payload.numberOfElements || 0),
      empty: Boolean(payload.empty)
    };
  }
  static \u0275fac = function ChildFeedbacksService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbacksService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChildFeedbacksService, factory: _ChildFeedbacksService.\u0275fac, providedIn: "root" });
};

// src/app/layouts/child-feedbacks.component.ts
var _c0 = (a0, a1) => [a0, a1];
function ChildFeedbacksComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage, " ");
  }
}
function ChildFeedbacksComponent_div_21_article_1_div_25_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 38)(1, "div", 39)(2, "div", 40)(3, "div", 41);
    \u0275\u0275element(4, "i", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 43);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h4", 44);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 45)(10, "div", 46)(11, "span", 47);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 48);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 49);
    \u0275\u0275listener("click", function ChildFeedbacksComponent_div_21_article_1_div_25_article_1_Template_button_click_16_listener() {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.openReportFromCard(row_r5));
    });
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(row_r5.term);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", row_r5.term, " - ", row_r5.academicYear, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 6, "Updated At"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(row_r5.updatedAt);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(19, 8, "View Report"));
  }
}
function ChildFeedbacksComponent_div_21_article_1_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275template(1, ChildFeedbacksComponent_div_21_article_1_div_25_article_1_Template, 20, 10, "article", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", card_r3.reports)("ngForTrackBy", ctx_r0.trackByReportId);
  }
}
function ChildFeedbacksComponent_div_21_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 20)(1, "div", 21)(2, "div", 22)(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 23);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 24)(8, "div", 25)(9, "h3", 26);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 27);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 28);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 29)(17, "div", 30)(18, "span", 31);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "strong", 32);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbacksComponent_div_21_article_1_Template_button_click_23_listener() {
      const card_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleLearnerCard(card_r3.learnerName));
    });
    \u0275\u0275element(24, "i", 34);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(25, ChildFeedbacksComponent_div_21_article_1_div_25_Template, 2, 2, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r3 = ctx.$implicit;
    const i_r6 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(15, _c0, "feedback-card--tone-" + ctx_r0.getCardTone(i_r6), ctx_r0.isLearnerExpanded(card_r3.learnerName) ? "feedback-learner-card--expanded" : ""));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(card_r3.learnerInitials);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r3.reportCount);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(card_r3.learnerName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", card_r3.reportCount, " REPORT COUNT ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(15, 11, "Feedback Report"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(20, 13, "Updated At"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r3.lastUpdatedAt);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", ctx_r0.isLearnerExpanded(card_r3.learnerName));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.isLearnerExpanded(card_r3.learnerName) ? "mdi-chevron-up" : "mdi-chevron-down");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isLearnerExpanded(card_r3.learnerName));
  }
}
function ChildFeedbacksComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275template(1, ChildFeedbacksComponent_div_21_article_1_Template, 26, 18, "article", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.learnerCards)("ngForTrackBy", ctx_r0.trackByLearnerName);
  }
}
function ChildFeedbacksComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "div", 51);
    \u0275\u0275element(2, "i", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h5", 53);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 54);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "Child Feedbacks"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage || "No feedback reports available yet.");
  }
}
var ChildFeedbacksComponent = class _ChildFeedbacksComponent {
  cookieService;
  guardianLearnersService;
  childFeedbacksService;
  router;
  toastr;
  ts;
  errorMessage = null;
  tblData = [];
  learnerCards = [];
  expandedLearners = {};
  constructor(cookieService, guardianLearnersService, childFeedbacksService, router, toastr, ts) {
    this.cookieService = cookieService;
    this.guardianLearnersService = guardianLearnersService;
    this.childFeedbacksService = childFeedbacksService;
    this.router = router;
    this.toastr = toastr;
    this.ts = ts;
  }
  ngOnInit() {
    void this.reloadPageData();
  }
  reloadPageData() {
    return __async(this, null, function* () {
      yield this.loadFeedback();
    });
  }
  refreshData = () => __async(this, null, function* () {
    yield this.loadFeedback();
    return this.tblData;
  });
  reloadFeedback() {
    return __async(this, null, function* () {
      yield this.reloadPageData();
    });
  }
  openReportFromCard(row) {
    this.openReport(row);
  }
  trackByReportId(index, row) {
    return row.id;
  }
  trackByLearnerName(index, card) {
    return card.learnerName;
  }
  getCardTone(index) {
    return index % 4;
  }
  getLearnerInitials(name) {
    const parts = (name || "").split(" ").map((item) => item.trim()).filter(Boolean);
    if (!parts.length) {
      return "L";
    }
    return parts.slice(0, 2).map((item) => item.charAt(0).toUpperCase()).join("");
  }
  toggleLearnerCard(learnerName) {
    this.expandedLearners[learnerName] = !this.expandedLearners[learnerName];
  }
  isLearnerExpanded(learnerName) {
    return Boolean(this.expandedLearners[learnerName]);
  }
  openReport(row) {
    void this.router.navigate(["/main/child-feedbacks/report"], { state: { report: row } });
  }
  loadFeedback() {
    return __async(this, null, function* () {
      this.errorMessage = null;
      const parentId = this.resolveParentId();
      if (!parentId) {
        this.tblData = [];
        this.showLoadError(null, "Failed to load learner feedback.");
        return;
      }
      try {
        const learnerPage = yield firstValueFrom(this.guardianLearnersService.getLearnersByGuardian(parentId, 0, 100, "displayNameEn,asc"));
        const learners = learnerPage?.content ?? [];
        const learnerNameMap = /* @__PURE__ */ new Map();
        for (const learner of learners) {
          const learnerId = (learner.learnerId || "").trim();
          if (learnerId) {
            learnerNameMap.set(learnerId, learner.displayNameEn || this.composeLearnerName(learner));
          }
        }
        const courseMetaMap = yield this.buildCourseMetaMap(learners);
        const learnerIds = learners.map((item) => (item.learnerId || "").trim()).filter((item) => item.length > 0);
        const feedbackRows = yield this.fetchAllFeedbackRows(parentId, learnerIds);
        const learnersFeedbackRows = yield this.fetchAllLearnersFeedbackRows(parentId, learnerIds);
        const grouped = /* @__PURE__ */ new Map();
        const termYearHints = this.buildTermAcademicYearHints(feedbackRows);
        for (const row of feedbackRows) {
          const learnerName = learnerNameMap.get(row.learnerId) || row.learnerId;
          const academicYear = this.resolveAcademicYearLabel(row.academicYearName, row.academicYearId);
          const term = row.termName || row.term || "-";
          const termKey = this.resolveTermKey(row.termId, term);
          const academicYearKey = (row.academicYearId || "").trim() || `name:${academicYear}`;
          const groupKey = `${learnerName}__${academicYearKey}__${termKey}`;
          const detail = {
            id: row.id,
            feedbackCategory: this.resolveFeedbackCategory(row),
            courseName: this.resolveCourseName(row.courseName, row.courseId, courseMetaMap),
            courseSubjectLabel: this.resolveCourseSubjectLabel(row.courseId, courseMetaMap),
            instructor: this.resolveInstructorLabel(row.instructorName, row.instructorId),
            overallScore: row.overallScore == null ? "-" : `${row.overallScore}`,
            generalRemarks: row.generalRemarks || "-",
            strengths: (row.strengths || []).join(", ") || "-",
            weaknesses: (row.weaknesses || []).join(", ") || "-",
            updatedAt: this.formatDate(row.updatedAt || row.createdAt)
          };
          const existing = grouped.get(groupKey);
          if (!existing) {
            grouped.set(groupKey, {
              id: groupKey,
              rowNumber: 0,
              reportKey: `${learnerName} | ${academicYear} | ${term}`,
              learnerName,
              term,
              academicYear,
              feedbackCount: 0,
              updatedAt: detail.updatedAt,
              terms: []
            });
          }
          const report = grouped.get(groupKey);
          let termBucket = report.terms.find((item) => item.term === term);
          if (!termBucket) {
            termBucket = {
              term,
              termOrder: this.resolveTermOrder(term),
              feedbackCount: 0,
              updatedAt: detail.updatedAt,
              details: []
            };
            report.terms.push(termBucket);
          }
          termBucket.details.push(detail);
          termBucket.feedbackCount = termBucket.details.length;
          if (detail.updatedAt > termBucket.updatedAt) {
            termBucket.updatedAt = detail.updatedAt;
          }
          report.feedbackCount += 1;
          if (detail.updatedAt > report.updatedAt) {
            report.updatedAt = detail.updatedAt;
          }
        }
        for (const row of learnersFeedbackRows) {
          const learnerName = row.learnerName || learnerNameMap.get(row.learnerId) || row.learnerId;
          const directAcademicYear = (row.academicYearName || "").trim() || (row.academicYearId || "").trim();
          const academicYear = directAcademicYear || this.resolveAcademicYearForLearnersFeedback(row, termYearHints);
          const term = row.termName || row.term || "-";
          const termKey = this.resolveTermKey(row.termId, term);
          const academicYearKey = (row.academicYearId || "").trim() || `name:${academicYear}`;
          const groupKey = `${learnerName}__${academicYearKey}__${termKey}`;
          const detail = {
            id: row.feedbackId,
            feedbackCategory: this.ts.translate("General"),
            courseName: "-",
            courseSubjectLabel: "Core Subject",
            instructor: this.resolveInstructorLabel(row.instructorName, row.instructorId),
            overallScore: row.overallScore == null ? "-" : `${row.overallScore}`,
            generalRemarks: row.generalRemarks || "-",
            strengths: (row.strengths || []).join(", ") || "-",
            weaknesses: (row.weaknesses || []).join(", ") || "-",
            updatedAt: this.formatDate(row.createdAt)
          };
          const existing = grouped.get(groupKey);
          if (!existing) {
            grouped.set(groupKey, {
              id: groupKey,
              rowNumber: 0,
              reportKey: `${learnerName} | ${academicYear} | ${term}`,
              learnerName,
              term,
              academicYear,
              feedbackCount: 0,
              updatedAt: detail.updatedAt,
              terms: []
            });
          }
          const report = grouped.get(groupKey);
          let termBucket = report.terms.find((item) => item.term === term);
          if (!termBucket) {
            termBucket = {
              term,
              termOrder: this.resolveTermOrder(term),
              feedbackCount: 0,
              updatedAt: detail.updatedAt,
              details: []
            };
            report.terms.push(termBucket);
          }
          if (!termBucket.details.some((item) => item.id === detail.id)) {
            termBucket.details.push(detail);
            termBucket.feedbackCount = termBucket.details.length;
            report.feedbackCount += 1;
          }
          if (detail.updatedAt > termBucket.updatedAt) {
            termBucket.updatedAt = detail.updatedAt;
          }
          if (detail.updatedAt > report.updatedAt) {
            report.updatedAt = detail.updatedAt;
          }
        }
        this.tblData = Array.from(grouped.values()).map((row) => {
          const sortedTerms = row.terms.map((termItem) => __spreadProps(__spreadValues({}, termItem), {
            details: termItem.details.sort((a, b) => this.resolveCategoryOrder(a.feedbackCategory) - this.resolveCategoryOrder(b.feedbackCategory))
          })).sort((a, b) => a.termOrder - b.termOrder);
          return __spreadProps(__spreadValues({}, row), {
            term: sortedTerms.map((item) => item.term).join(", "),
            terms: sortedTerms
          });
        }).sort((a, b) => {
          if (a.learnerName !== b.learnerName)
            return a.learnerName.localeCompare(b.learnerName);
          if (a.academicYear !== b.academicYear)
            return b.academicYear.localeCompare(a.academicYear);
          const aTermOrder = a.terms[0]?.termOrder ?? this.resolveTermOrder(a.term);
          const bTermOrder = b.terms[0]?.termOrder ?? this.resolveTermOrder(b.term);
          if (aTermOrder !== bTermOrder)
            return aTermOrder - bTermOrder;
          return a.updatedAt < b.updatedAt ? 1 : -1;
        }).map((row, index) => __spreadProps(__spreadValues({}, row), { rowNumber: index + 1 }));
        this.learnerCards = this.buildLearnerCards(this.tblData);
        this.expandedLearners = this.learnerCards.reduce((acc, card, index) => {
          acc[card.learnerName] = index === 0;
          return acc;
        }, {});
      } catch (error) {
        this.errorMessage = null;
        this.tblData = [];
        this.learnerCards = [];
        this.showLoadError(error, "Failed to load learner feedback.");
      }
    });
  }
  showLoadError(error, fallback) {
    this.toastr.error(getHttpErrorMessage(error, this.ts.translate(fallback)), "", {
      positionClass: "toast-top-right"
    });
  }
  buildLearnerCards(rows) {
    const groupedByLearner = /* @__PURE__ */ new Map();
    for (const row of rows) {
      const existing = groupedByLearner.get(row.learnerName) || [];
      existing.push(row);
      groupedByLearner.set(row.learnerName, existing);
    }
    return Array.from(groupedByLearner.entries()).map(([learnerName, reports]) => ({
      learnerName,
      learnerInitials: this.getLearnerInitials(learnerName),
      reportCount: reports.length,
      lastUpdatedAt: reports.map((item) => item.updatedAt).sort((a, b) => a < b ? 1 : -1)[0] || "-",
      reports: reports.sort((a, b) => {
        if (a.academicYear !== b.academicYear)
          return b.academicYear.localeCompare(a.academicYear);
        const aTermOrder = a.terms[0]?.termOrder ?? this.resolveTermOrder(a.term);
        const bTermOrder = b.terms[0]?.termOrder ?? this.resolveTermOrder(b.term);
        return aTermOrder - bTermOrder;
      })
    }));
  }
  fetchAllFeedbackRows(parentId, learnerIds) {
    return __async(this, null, function* () {
      const dedupe = /* @__PURE__ */ new Map();
      const parentRows = yield this.fetchAllFromParent(parentId);
      parentRows.forEach((row) => dedupe.set(row.id, row));
      for (const learnerId of learnerIds) {
        const learnerRows = yield this.fetchAllFromLearner(learnerId);
        learnerRows.forEach((row) => dedupe.set(row.id, row));
      }
      return Array.from(dedupe.values());
    });
  }
  fetchAllLearnersFeedbackRows(parentId, learnerIds) {
    return __async(this, null, function* () {
      const dedupe = /* @__PURE__ */ new Map();
      const parentRows = yield this.fetchAllLearnersFromParent(parentId);
      parentRows.forEach((row) => dedupe.set(row.feedbackId, row));
      for (const learnerId of learnerIds) {
        const learnerRows = yield this.fetchAllLearnersFromLearner(learnerId);
        learnerRows.forEach((row) => dedupe.set(row.feedbackId, row));
      }
      return Array.from(dedupe.values());
    });
  }
  buildTermAcademicYearHints(feedbackRows) {
    const hints = /* @__PURE__ */ new Map();
    for (const row of feedbackRows) {
      const learnerId = (row.learnerId || "").trim();
      const termKey = this.resolveTermKey(row.termId, row.termName || row.term || "");
      const academicYear = (row.academicYearName || "").trim();
      if (!learnerId || !termKey || !academicYear) {
        continue;
      }
      const key = `${learnerId}__${termKey}`;
      if (!hints.has(key)) {
        hints.set(key, /* @__PURE__ */ new Set());
      }
      hints.get(key).add(academicYear);
    }
    return hints;
  }
  resolveAcademicYearForLearnersFeedback(row, hints) {
    const directName = (row.academicYearName || "").toString().trim();
    if (directName) {
      return directName;
    }
    const learnerId = (row.learnerId || "").trim();
    const termKey = this.resolveTermKey(row.termId, row.termName || row.term || "");
    const key = `${learnerId}__${termKey}`;
    const candidates = hints.get(key);
    if (!candidates || candidates.size !== 1) {
      return "-";
    }
    return Array.from(candidates)[0] || "-";
  }
  resolveAcademicYearLabel(academicYearName, academicYearId) {
    return (academicYearName || "").trim() || (academicYearId || "").trim() || "-";
  }
  resolveInstructorLabel(instructorName, instructorId) {
    return (instructorName || "").trim() || (instructorId || "").trim() || "-";
  }
  resolveCourseName(apiCourseName, courseId, courseMetaMap) {
    const normalizedApiCourseName = (apiCourseName || "").trim();
    if (normalizedApiCourseName) {
      return normalizedApiCourseName;
    }
    const normalizedCourseId = (courseId || "").trim();
    if (!normalizedCourseId) {
      return "-";
    }
    return courseMetaMap.get(normalizedCourseId)?.courseName || "-";
  }
  resolveCourseSubjectLabel(courseId, courseMetaMap) {
    const normalizedCourseId = (courseId || "").trim();
    if (!normalizedCourseId) {
      return "Core Course";
    }
    return courseMetaMap.get(normalizedCourseId)?.courseSubjectLabel || "Core Course";
  }
  fetchAllFromParent(parentId) {
    return __async(this, null, function* () {
      const size = 100;
      let page = 0;
      const allRows = [];
      while (true) {
        const response = yield firstValueFrom(this.childFeedbacksService.getParentLearnerFeedback(parentId, page, size, "updatedAt,desc"));
        const content = response?.content ?? [];
        allRows.push(...content);
        if (response.last || content.length === 0) {
          break;
        }
        page += 1;
      }
      return allRows;
    });
  }
  fetchAllFromLearner(learnerId) {
    return __async(this, null, function* () {
      const size = 100;
      let page = 0;
      const allRows = [];
      while (true) {
        const response = yield firstValueFrom(this.childFeedbacksService.getLearnerFeedback(learnerId, page, size, "updatedAt,desc"));
        const content = response?.content ?? [];
        allRows.push(...content);
        if (response.last || content.length === 0) {
          break;
        }
        page += 1;
      }
      return allRows;
    });
  }
  fetchAllLearnersFromParent(parentId) {
    return __async(this, null, function* () {
      const size = 100;
      let page = 0;
      const allRows = [];
      while (true) {
        const response = yield firstValueFrom(this.childFeedbacksService.getParentLearnersFeedback(parentId, page, size, "createdAt,desc"));
        const content = response?.content ?? [];
        allRows.push(...content);
        if (response.last || content.length === 0) {
          break;
        }
        page += 1;
      }
      return allRows;
    });
  }
  fetchAllLearnersFromLearner(learnerId) {
    return __async(this, null, function* () {
      const size = 100;
      let page = 0;
      const allRows = [];
      while (true) {
        const response = yield firstValueFrom(this.childFeedbacksService.getLearnerLearnersFeedback(learnerId, page, size, "createdAt,desc"));
        const content = response?.content ?? [];
        allRows.push(...content);
        if (response.last || content.length === 0) {
          break;
        }
        page += 1;
      }
      return allRows;
    });
  }
  buildCourseMetaMap(learners) {
    return __async(this, null, function* () {
      const map2 = /* @__PURE__ */ new Map();
      try {
        const allCourses = yield firstValueFrom(this.guardianLearnersService.getAllCourses());
        for (const course of allCourses || []) {
          const courseId = (course.courseId || course.id || "").trim();
          const courseName = (course.courseNameEn || course.courseNameNative || "").trim();
          if (!courseId || !courseName || map2.has(courseId)) {
            continue;
          }
          map2.set(courseId, {
            courseName,
            courseSubjectLabel: this.resolveCourseSubjectLabelFromMeta(course)
          });
        }
      } catch {
      }
      for (const learner of learners) {
        const learnerId = (learner.learnerId || "").trim();
        if (!learnerId) {
          continue;
        }
        let classes = [];
        try {
          classes = yield firstValueFrom(this.guardianLearnersService.getClassesWithCoursesByLearner(learnerId));
        } catch {
          classes = [];
        }
        for (const classItem of classes || []) {
          for (const course of classItem.courses || []) {
            const courseId = (course.courseId || "").trim();
            const courseName = (course.courseNameEn || course.courseNameNative || "").trim();
            if (courseId && courseName && !map2.has(courseId)) {
              map2.set(courseId, {
                courseName,
                courseSubjectLabel: this.resolveCourseSubjectLabelFromMeta(course)
              });
            }
          }
        }
      }
      return map2;
    });
  }
  resolveCourseSubjectLabelFromMeta(course) {
    const rawType = [
      course?.courseType,
      course?.courseCategory,
      course?.subjectType,
      course?.requirementType
    ].map((value) => value == null ? "" : `${value}`.trim().toLowerCase()).find((value) => value.length > 0);
    const mandatoryFlag = course?.mandatory === true || course?.isMandatory === true;
    const electiveFlag = course?.elective === true || course?.isElective === true;
    if (mandatoryFlag || rawType && rawType.includes("mandatory")) {
      return "Mandatory Course";
    }
    if (electiveFlag || rawType && (rawType.includes("elective") || rawType.includes("optional"))) {
      return "Elective Course";
    }
    return "Core Course";
  }
  composeLearnerName(learner) {
    return [learner.firstName, learner.lastName].filter(Boolean).join(" ").trim() || this.ts.translate("Learner");
  }
  resolveParentId() {
    const candidates = [
      this.cookieService.getCookie("identity"),
      localStorage.getItem("identity") || "",
      sessionStorage.getItem("identity") || ""
    ];
    return (candidates.find((value) => (value || "").trim()) || "").trim();
  }
  formatDate(value) {
    if (!value) {
      return "-";
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return value;
    }
    return parsed.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }
  resolveFeedbackCategory(row) {
    const hasCourse = Boolean((row.courseId || "").trim());
    const hasInstructor = Boolean((row.instructorId || "").trim());
    if (!hasCourse && !hasInstructor)
      return this.ts.translate("General");
    if (hasCourse && hasInstructor)
      return this.ts.translate("Instructor Course Feedback");
    if (hasCourse)
      return this.ts.translate("Course");
    return this.ts.translate("Instructor");
  }
  resolveCategoryOrder(category) {
    if (category === this.ts.translate("General"))
      return 1;
    if (category === this.ts.translate("Course"))
      return 2;
    if (category === this.ts.translate("Instructor"))
      return 3;
    return 4;
  }
  resolveTermOrder(term) {
    const normalized = (term || "").toLowerCase().trim();
    if (normalized.includes("term 1") || normalized === "t1")
      return 1;
    if (normalized.includes("term 2") || normalized === "t2")
      return 2;
    if (normalized.includes("term 3") || normalized === "t3")
      return 3;
    if (normalized.includes("term 4") || normalized === "t4")
      return 4;
    if (normalized.includes("semester 1") || normalized === "s1")
      return 1;
    if (normalized.includes("semester 2") || normalized === "s2")
      return 2;
    return 99;
  }
  resolveTermKey(termId, termLabel) {
    const normalizedTermId = (termId || "").trim();
    if (normalizedTermId) {
      return `id:${normalizedTermId}`;
    }
    const normalizedTermLabel = (termLabel || "").trim().toLowerCase();
    return normalizedTermLabel ? `name:${normalizedTermLabel}` : "name:-";
  }
  static \u0275fac = function ChildFeedbacksComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbacksComponent)(\u0275\u0275directiveInject(AppCookieService), \u0275\u0275directiveInject(GuardianLearnersService), \u0275\u0275directiveInject(ChildFeedbacksService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChildFeedbacksComponent, selectors: [["app-child-feedbacks"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 24, vars: 6, consts: [["noFeedbackCards", ""], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [1, "feedback-info-card"], [1, "feedback-info-header"], [1, "feedback-info-copy"], [1, "feedback-info-title", "mb-1"], ["aria-hidden", "true", 1, "mdi", "mdi-information-outline"], [1, "feedback-info-text", "mb-0"], ["class", "feedback-learner-list", 4, "ngIf", "ngIfElse"], ["role", "alert", 1, "alert", "alert-danger"], [1, "feedback-learner-list"], ["class", "feedback-learner-card", 3, "ngClass", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "feedback-learner-card", 3, "ngClass"], [1, "feedback-learner-card__summary"], ["aria-hidden", "true", 1, "feedback-card__avatar", "feedback-card__avatar--large"], [1, "feedback-card__avatar-count"], [1, "feedback-learner-card__identity"], [1, "feedback-learner-card__heading"], [1, "feedback-card__title", "mb-0"], [1, "feedback-card__badge"], [1, "feedback-card__subtitle", "mb-0"], [1, "feedback-learner-card__meta-wrap"], [1, "feedback-learner-card__meta"], [1, "feedback-learner-card__meta-label"], [1, "feedback-learner-card__meta-value"], ["type", "button", 1, "feedback-learner-card__toggle", 3, "click"], ["aria-hidden", "true", 1, "mdi", 3, "ngClass"], ["class", "feedback-report-grid", 4, "ngIf"], [1, "feedback-report-grid"], ["class", "feedback-report-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "feedback-report-card"], [1, "feedback-report-card__content"], [1, "feedback-report-card__header"], ["aria-hidden", "true", 1, "feedback-report-card__icon"], [1, "mdi", "mdi-file-document-outline"], [1, "feedback-report-card__term"], [1, "feedback-report-card__title", "mb-0"], [1, "feedback-report-card__footer"], [1, "feedback-report-card__updated-group"], [1, "feedback-report-card__updated-label"], [1, "feedback-report-card__updated"], ["type", "button", 1, "feedback-card__action", "feedback-card__action--subcard", 3, "click"], [1, "feedback-empty-state"], [1, "feedback-empty-state__icon"], ["aria-hidden", "true", 1, "mdi", "mdi-file-document-outline"], [1, "mb-2"], [1, "mb-0"]], template: function ChildFeedbacksComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "div", 5)(5, "div", 6)(6, "span", 7);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 8);
      \u0275\u0275element(10, "app-breadcrumb");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(11, ChildFeedbacksComponent_div_11_Template, 2, 1, "div", 9);
      \u0275\u0275elementStart(12, "div", 10)(13, "div", 11)(14, "div", 12)(15, "h6", 13);
      \u0275\u0275element(16, "i", 14);
      \u0275\u0275elementStart(17, "span");
      \u0275\u0275text(18, "Child Feedbacks Overview");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "p", 15);
      \u0275\u0275text(20, " Review each child's feedback reports by term and academic year. Expand a learner card to see available reports, then select View Report to open the full details. ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(21, ChildFeedbacksComponent_div_21_Template, 2, 2, "div", 16)(22, ChildFeedbacksComponent_ng_template_22_Template, 8, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      const noFeedbackCards_r7 = \u0275\u0275reference(23);
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 4, "Child Feedbacks"));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngIf", ctx.learnerCards.length)("ngIfElse", noFeedbackCards_r7);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, AceTranslatePipe, BreadcrumbComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.feedback-info-card[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n  padding: 20px 22px;\n  border: 1px solid #d9e7ff;\n  border-radius: 8px;\n  background: #eef5ff;\n}\n.feedback-info-header[_ngcontent-%COMP%] {\n  display: block;\n}\n.feedback-info-copy[_ngcontent-%COMP%] {\n  max-width: 980px;\n}\n.feedback-info-title[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #2450bc;\n  font-size: 16px;\n  font-weight: 700;\n}\n.feedback-info-title[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: #3d6df2;\n}\n.feedback-info-text[_ngcontent-%COMP%] {\n  max-width: 900px;\n  margin-left: 27px;\n  color: #4161a8;\n  font-size: 13px;\n  line-height: 1.65;\n  text-wrap: pretty;\n}\n.feedback-learner-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 16px;\n}\n.feedback-learner-card[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 16px 18px 20px;\n  border: 1px solid #dfe7f5;\n  border-radius: 8px;\n  background: #ffffff;\n  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.02), 0 6px 18px rgba(15, 23, 42, 0.04);\n}\n.feedback-card--tone-0[_ngcontent-%COMP%] {\n  --feedback-card-accent: #3d6df2;\n  --feedback-card-soft: #eaf2ff;\n  --feedback-card-soft-2: #f6f9ff;\n}\n.feedback-card--tone-1[_ngcontent-%COMP%] {\n  --feedback-card-accent: #11a36b;\n  --feedback-card-soft: #e6fbf2;\n  --feedback-card-soft-2: #f4fffa;\n}\n.feedback-card--tone-2[_ngcontent-%COMP%] {\n  --feedback-card-accent: #d18a2e;\n  --feedback-card-soft: #fff3e3;\n  --feedback-card-soft-2: #fffaf4;\n}\n.feedback-card--tone-3[_ngcontent-%COMP%] {\n  --feedback-card-accent: #8455c5;\n  --feedback-card-soft: #f3edff;\n  --feedback-card-soft-2: #faf7ff;\n}\n.feedback-learner-card__summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 14px;\n}\n.feedback-card__avatar[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 999px;\n  background: var(--feedback-card-soft, #eaf2ff);\n  color: var(--feedback-card-accent, #3d6df2);\n}\n.feedback-card__avatar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 17px;\n  font-weight: 800;\n  letter-spacing: 0.02em;\n}\n.feedback-card__avatar-count[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -4px;\n  right: -6px;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: var(--feedback-card-accent, #3d6df2);\n  color: #ffffff;\n  font-size: 9px !important;\n  line-height: 18px;\n  text-align: center;\n  letter-spacing: 0;\n}\n.feedback-learner-card__identity[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding-top: 2px;\n}\n.feedback-learner-card__heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 5px;\n}\n.feedback-card__title[_ngcontent-%COMP%] {\n  color: #122b5c;\n  font-size: 17px;\n  font-weight: 800;\n  line-height: 1.2;\n  text-wrap: pretty;\n}\n.feedback-card__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 9px;\n  border-radius: 4px;\n  background: color-mix(in srgb, var(--feedback-card-accent, #3d6df2) 10%, white);\n  color: var(--feedback-card-accent, #3d6df2);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.feedback-card__subtitle[_ngcontent-%COMP%] {\n  color: #6b7c9d;\n  font-size: 12px;\n  font-weight: 500;\n}\n.feedback-learner-card__meta-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.feedback-learner-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 100px;\n  padding-top: 2px;\n  text-align: right;\n}\n.feedback-learner-card__meta-label[_ngcontent-%COMP%] {\n  color: #8d99b3;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.feedback-learner-card__meta-value[_ngcontent-%COMP%] {\n  color: #1a3060;\n  font-size: 14px;\n  font-weight: 700;\n}\n.feedback-learner-card__toggle[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: #8090b2;\n}\n.feedback-learner-card__toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 17px;\n}\n.feedback-learner-card__toggle[_ngcontent-%COMP%]:hover {\n  background: #f4f7fd;\n  color: #4b6fcf;\n}\n.feedback-report-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 220px));\n  gap: 12px;\n}\n.feedback-report-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-height: 136px;\n  padding: 12px;\n  border: 1px solid color-mix(in srgb, var(--feedback-card-accent, #3d6df2) 14%, #dfe7f5);\n  border-radius: 8px;\n  background: var(--feedback-card-soft-2, #f6f9ff);\n}\n.feedback-report-card__content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.feedback-report-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n.feedback-report-card__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  background: color-mix(in srgb, var(--feedback-card-accent, #3d6df2) 10%, white);\n}\n.feedback-report-card__icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 18px;\n  color: var(--feedback-card-accent, #3d6df2);\n}\n.feedback-report-card__term[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 3px 9px;\n  border-radius: 4px;\n  background: color-mix(in srgb, var(--feedback-card-accent, #3d6df2) 10%, white);\n  color: var(--feedback-card-accent, #3d6df2);\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.feedback-report-card__title[_ngcontent-%COMP%] {\n  color: #122b5c;\n  max-width: 175px;\n  font-size: 15px;\n  font-weight: 800;\n  line-height: 1.25;\n  text-wrap: pretty;\n}\n.feedback-report-card__footer[_ngcontent-%COMP%] {\n  margin-top: auto;\n  display: flex;\n  align-items: end;\n  justify-content: space-between;\n  gap: 8px;\n  padding-top: 8px;\n  border-top: 1px solid rgba(221, 229, 241, 0.86);\n}\n.feedback-report-card__updated-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.feedback-report-card__updated-label[_ngcontent-%COMP%] {\n  color: #8d99b3;\n  font-size: 9px;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n.feedback-report-card__updated[_ngcontent-%COMP%] {\n  color: #3e4f78;\n  font-size: 10px;\n  font-weight: 600;\n}\n.feedback-card__action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 7px 12px;\n  border: none;\n  border-radius: 6px;\n  background: var(--feedback-card-accent, #3d6df2);\n  color: #ffffff;\n  font-size: 10px;\n  font-weight: 700;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.feedback-card__action[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 10px 20px color-mix(in srgb, var(--feedback-card-accent, #3d6df2) 22%, transparent);\n}\n.feedback-empty-state[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  gap: 10px;\n  padding: 40px 24px;\n  border: 1px dashed #d4deee;\n  border-radius: 12px;\n  background: #ffffff;\n  text-align: center;\n  color: #617291;\n}\n.feedback-empty-state__icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 58px;\n  height: 58px;\n  border-radius: 18px;\n  background: #eef4ff;\n  color: #5676c8;\n  font-size: 24px;\n}\n@media (max-width: 991px) {\n  .feedback-learner-card__summary[_ngcontent-%COMP%] {\n    grid-template-columns: auto 1fr;\n  }\n  .feedback-learner-card__meta-wrap[_ngcontent-%COMP%] {\n    grid-column: 2/3;\n    justify-content: space-between;\n    width: 100%;\n  }\n}\n@media (max-width: 767px) {\n  .feedback-info-text[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .feedback-learner-card[_ngcontent-%COMP%] {\n    padding: 14px;\n  }\n  .feedback-learner-card__summary[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .feedback-learner-card__heading[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .feedback-learner-card__meta-wrap[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .feedback-learner-card__meta[_ngcontent-%COMP%] {\n    min-width: 0;\n    text-align: left;\n  }\n  .feedback-report-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .feedback-report-card__footer[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .feedback-card__action[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=child-feedbacks.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChildFeedbacksComponent, { className: "ChildFeedbacksComponent", filePath: "src/app/layouts/child-feedbacks.component.ts", lineNumber: 75 });
})();

// src/app/layouts/child-feedback-report-modal.component.ts
var import_html2canvas = __toESM(require_html2canvas());
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbackReportModalComponent_div_0_div_23_div_2_button_5_Template_button_click_0_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectGeneralFeedback(item_r4.id));
    });
    \u0275\u0275elementStart(1, "span", 34);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("feedback-selector__item--active", ctx_r1.isGeneralFeedbackSelected(item_r4.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.instructor !== "-" ? item_r4.instructor : \u0275\u0275pipeBind1(3, 3, "General Feedback"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r5);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r6.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r7);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r6.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r6.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r6.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r6.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r6.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 35)(2, "div", 36)(3, "div", 37)(4, "h6", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 39);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "p", 40);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_12_Template, 3, 2, "div", 41)(13, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_div_13_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r6.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(8, 6, "Date"), ": ", ctx_r1.getLongDate(item_r6.updatedAt), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r6.generalRemarks) ? item_r6.generalRemarks : \u0275\u0275pipeBind1(11, 8, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r6.strengths) || ctx_r1.hasWeaknesses(item_r6.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r6.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "span", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ChildFeedbackReportModalComponent_div_0_div_23_div_2_button_5_Template, 4, 5, "button", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_23_div_2_ng_container_6_Template, 14, 10, "ng-container", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "General Feedbacks"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.allGeneralFeedback)("ngForTrackBy", ctx_r1.trackFeedbackItem);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.selectedGeneralFeedback);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r8);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r9.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r10);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r9.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r9.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r9.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r9.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r9.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "div", 37)(3, "h6", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "p", 40);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_11_Template, 3, 2, "div", 41)(12, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_div_12_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r9.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 6, "Date"), ": ", ctx_r1.getLongDate(item_r9.updatedAt), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r9.generalRemarks) ? item_r9.generalRemarks : \u0275\u0275pipeBind1(10, 8, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r9.strengths) || ctx_r1.hasWeaknesses(item_r9.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r9.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_div_0_Template, 13, 10, "div", 58);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("ngForOf", ctx_r1.allGeneralFeedback)("ngForTrackBy", ctx_r1.trackFeedbackItem);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "div", 26);
    \u0275\u0275template(2, ChildFeedbackReportModalComponent_div_0_div_23_div_2_Template, 7, 6, "div", 27)(3, ChildFeedbackReportModalComponent_div_0_div_23_ng_template_3_Template, 1, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const singleGeneralFeedback_r11 = \u0275\u0275reference(4);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.allGeneralFeedback.length > 1)("ngIfElse", singleGeneralFeedback_r11);
  }
}
function ChildFeedbackReportModalComponent_div_0_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No general feedback available for this term."), " ");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_button_5_Template_button_click_0_listener() {
      const item_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const group_r14 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectCourseFeedback(group_r14.courseName, item_r13.id));
    });
    \u0275\u0275elementStart(1, "span", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    const group_r14 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("feedback-selector__item--active", ctx_r1.isCourseFeedbackSelected(group_r14.courseName, item_r13.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r13.instructor);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r15);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r16.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r17);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r16.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r16.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r16.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r16 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r16.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r16.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 63)(2, "div", 36)(3, "div", 37)(4, "h6", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 39);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 64)(10, "span", 65);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "p", 40);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_16_Template, 3, 2, "div", 41)(17, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_div_17_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r16 = ctx.ngIf;
    const group_r14 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(group_r14.courseName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(8, 7, "Date"), ": ", ctx_r1.getLongDate(item_r16.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, item_r16.courseSubjectLabel));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r16.generalRemarks) ? item_r16.generalRemarks : \u0275\u0275pipeBind1(15, 11, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r16.strengths) || ctx_r1.hasWeaknesses(item_r16.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r16.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "span", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_button_5_Template, 3, 3, "button", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_ng_container_6_Template, 18, 13, "ng-container", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "Instructor"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", group_r14.items)("ngForTrackBy", ctx_r1.trackFeedbackItem);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getSelectedCourseFeedback(group_r14));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r18);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r19.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r20 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r20);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r19.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r19.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r19.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r19 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r19.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r19.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 36)(2, "div", 37)(3, "h6", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 64)(9, "span", 65);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "p", 40);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_15_Template, 3, 2, "div", 41)(16, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_div_16_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r19 = ctx.$implicit;
    const group_r14 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r14.courseName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 7, "Date"), ": ", ctx_r1.getLongDate(item_r19.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 9, item_r19.courseSubjectLabel));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r19.generalRemarks) ? item_r19.generalRemarks : \u0275\u0275pipeBind1(14, 11, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r19.strengths) || ctx_r1.hasWeaknesses(item_r19.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r19.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_div_0_Template, 17, 13, "div", 66);
  }
  if (rf & 2) {
    const group_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngForOf", group_r14.items)("ngForTrackBy", ctx_r1.trackFeedbackItem);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_div_1_Template, 7, 6, "div", 27)(2, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_ng_template_2_Template, 1, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const group_r14 = ctx.$implicit;
    const singleCourseFeedback_r21 = \u0275\u0275reference(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", group_r14.items.length > 1)("ngIfElse", singleCourseFeedback_r21);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_div_1_ng_container_1_Template, 4, 2, "ng-container", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.allCourseFeedbackGroups)("ngForTrackBy", ctx_r1.trackCourseGroup);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_button_9_Template_button_click_0_listener() {
      const group_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.selectCourseGroup(group_r24.courseName));
    });
    \u0275\u0275elementStart(1, "span", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r24 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275classProp("feedback-selector__item--active", ctx_r1.isCourseGroupSelected(group_r24.courseName));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r24.courseName);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r25 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r25);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r26.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r27 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r27);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r26.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r26.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r26.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r26 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r26.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r26.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 36)(2, "div", 37)(3, "h6", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 64)(9, "span", 65);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "p", 40);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_15_Template, 3, 2, "div", 41)(16, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_div_16_Template, 10, 5, "div", 42);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r26 = ctx.$implicit;
    const group_r28 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r28.courseName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 7, "Date"), ": ", ctx_r1.getLongDate(item_r26.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 9, item_r26.courseSubjectLabel));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r26.generalRemarks) ? item_r26.generalRemarks : \u0275\u0275pipeBind1(14, 11, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r26.strengths) || ctx_r1.hasWeaknesses(item_r26.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r26.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_ng_container_1_Template, 17, 13, "ng-container", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r28 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", group_r28.items)("ngForTrackBy", ctx_r1.trackFeedbackItem);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_div_1_Template, 2, 2, "div", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.allCourseFeedbackGroups)("ngForTrackBy", ctx_r1.trackCourseGroup);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_button_5_Template_button_click_0_listener() {
      const item_r30 = \u0275\u0275restoreView(_r29).$implicit;
      const group_r31 = \u0275\u0275nextContext(2).ngIf;
      const ctx_r1 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r1.selectCourseFeedback(group_r31.courseName, item_r30.id));
    });
    \u0275\u0275elementStart(1, "span", 34);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r30 = ctx.$implicit;
    const group_r31 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275classProp("feedback-selector__item--active", ctx_r1.isCourseFeedbackSelected(group_r31.courseName, item_r30.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r30.instructor);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r32 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r32);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r33 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r33.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r34 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r34);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r33 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r33.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r33 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r33.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r33.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r33 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r33.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r33.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 63)(2, "div", 36)(3, "div", 37)(4, "h6", 38);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 39);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 64)(10, "span", 65);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "p", 40);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_16_Template, 3, 2, "div", 41)(17, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_div_17_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const item_r33 = ctx.ngIf;
    const group_r31 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(group_r31.courseName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(8, 7, "Date"), ": ", ctx_r1.getLongDate(item_r33.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, item_r33.courseSubjectLabel));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r33.generalRemarks) ? item_r33.generalRemarks : \u0275\u0275pipeBind1(15, 11, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r33.strengths) || ctx_r1.hasWeaknesses(item_r33.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r33.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "span", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_button_5_Template, 3, 3, "button", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_ng_container_6_Template, 18, 13, "ng-container", 32);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r31 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "Instructor"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", group_r31.items)("ngForTrackBy", ctx_r1.trackFeedbackItem);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getSelectedCourseFeedback(group_r31));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_1_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r35 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r35);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "span", 47);
    \u0275\u0275element(2, "i", 48);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_1_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r36 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Strengths"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r36.strengths));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const point_r37 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(point_r37);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275element(2, "i", 53);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "ul", 49);
    \u0275\u0275template(6, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_2_li_6_Template, 2, 1, "li", 50);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r36 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(4, 2, "Areas to Improve"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngForOf", ctx_r1.getPointList(item_r36.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_1_Template, 7, 4, "div", 44)(2, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_div_2_Template, 7, 4, "div", 45);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r36 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r36.strengths));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasWeaknesses(item_r36.weaknesses));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54)(1, "div", 55)(2, "span", 56);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57)(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "small");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r36 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(7);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.getInitials(item_r36.instructor));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r36.instructor);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, "Instructor"));
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 36)(2, "div", 37)(3, "h6", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 39);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 64)(9, "span", 65);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "p", 40);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_15_Template, 3, 2, "div", 41)(16, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_div_16_Template, 10, 5, "div", 42);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r36 = ctx.$implicit;
    const group_r31 = \u0275\u0275nextContext(2).ngIf;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(group_r31.courseName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 7, "Date"), ": ", ctx_r1.getLongDate(item_r36.updatedAt), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 9, item_r36.courseSubjectLabel));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.hasRemarks(item_r36.generalRemarks) ? item_r36.generalRemarks : \u0275\u0275pipeBind1(14, 11, "No written feedback provided."), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.hasStrengths(item_r36.strengths) || ctx_r1.hasWeaknesses(item_r36.weaknesses));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r36.instructor !== "-");
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_div_0_Template, 17, 13, "div", 66);
  }
  if (rf & 2) {
    const group_r31 = \u0275\u0275nextContext().ngIf;
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngForOf", group_r31.items)("ngForTrackBy", ctx_r1.trackFeedbackItem);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_div_1_Template, 7, 6, "div", 27)(2, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_ng_template_2_Template, 1, 2, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r31 = ctx.ngIf;
    const selectedCourseSingleFeedback_r38 = \u0275\u0275reference(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", group_r31.items.length > 1)("ngIfElse", selectedCourseSingleFeedback_r38);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_div_0_Template, 4, 2, "div", 67);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngIf", ctx_r1.selectedCourseGroup);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "span", 30);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 33);
    \u0275\u0275listener("click", function ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectCourseGroup(ctx_r1.allCoursesKey));
    });
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_button_9_Template, 3, 3, "button", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_div_10_Template, 2, 2, "div", 60)(11, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_ng_template_11_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const selectedCourseView_r39 = \u0275\u0275reference(12);
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 8, "Courses Feedbacks"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("feedback-selector__item--active", ctx_r1.isAllCoursesSelected);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 10, "All Courses"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.allCourseFeedbackGroups)("ngForTrackBy", ctx_r1.trackCourseGroup);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isAllCoursesSelected)("ngIfElse", selectedCourseView_r39);
  }
}
function ChildFeedbackReportModalComponent_div_0_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275template(1, ChildFeedbackReportModalComponent_div_0_div_27_div_1_Template, 2, 2, "div", 60)(2, ChildFeedbackReportModalComponent_div_0_div_27_ng_template_2_Template, 13, 12, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const multiCourseSelector_r40 = \u0275\u0275reference(3);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.allCourseFeedbackGroups.length === 1)("ngIfElse", multiCourseSelector_r40);
  }
}
function ChildFeedbackReportModalComponent_div_0_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No course feedback available for this term."), " ");
  }
}
function ChildFeedbackReportModalComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "div", 9)(2, "div", 10)(3, "div", 11)(4, "h2", 12);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 13);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 15)(12, "div", 16)(13, "span", 17);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 17);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 18)(20, "app-button", 19);
    \u0275\u0275listener("btnClick", function ChildFeedbackReportModalComponent_div_0_Template_app_button_btnClick_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.downloadReport());
    });
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(21, "app-tab-view", 20)(22, "app-tab-panel", 21);
    \u0275\u0275template(23, ChildFeedbackReportModalComponent_div_0_div_23_Template, 5, 2, "div", 22)(24, ChildFeedbackReportModalComponent_div_0_ng_template_24_Template, 3, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "app-tab-panel", 21);
    \u0275\u0275template(27, ChildFeedbackReportModalComponent_div_0_div_27_Template, 4, 2, "div", 22)(28, ChildFeedbackReportModalComponent_div_0_ng_template_28_Template, 3, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 23)(31, "app-button", 24);
    \u0275\u0275listener("btnClick", function ChildFeedbackReportModalComponent_div_0_Template_app_button_btnClick_31_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const noGeneralFeedback_r41 = \u0275\u0275reference(25);
    const noCourseFeedback_r42 = \u0275\u0275reference(29);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(6, 17, "Report for"), ": ", ctx_r1.report.learnerName, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r1.report.term, " - ", ctx_r1.report.academicYear, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", "This is your child's comprehensive feedback report for the selected " + ctx_r1.report.term + ", " + ctx_r1.report.academicYear + ".", " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(15, 19, "Feedback Count"), ": ", ctx_r1.report.feedbackCount, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(18, 21, "Updated At"), ": ", ctx_r1.reportUpdatedAtLabel, "");
    \u0275\u0275advance(3);
    \u0275\u0275property("buttonText", ctx_r1.ts.translate("Download Report"));
    \u0275\u0275advance(2);
    \u0275\u0275property("header", ctx_r1.ts.translate("General Feedbacks"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getGeneralFeedbackCount() > 0)("ngIfElse", noGeneralFeedback_r41);
    \u0275\u0275advance(3);
    \u0275\u0275property("header", ctx_r1.ts.translate("Courses Feedbacks"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getCourseFeedbackCount() > 0)("ngIfElse", noCourseFeedback_r42);
    \u0275\u0275advance(4);
    \u0275\u0275property("buttonText", ctx_r1.ts.translate("Close"));
  }
}
var ChildFeedbackReportModalComponent = class _ChildFeedbackReportModalComponent {
  ts;
  allCoursesKey = "__all_courses__";
  _report;
  selectedGeneralFeedbackId = null;
  selectedCourseName = null;
  selectedCourseFeedbackIds = {};
  set report(value) {
    this._report = this.addRowNumbers(value);
    this.initializeSelections();
  }
  get report() {
    return this._report;
  }
  onClose = null;
  tblHeader;
  constructor(ts) {
    this.ts = ts;
    this.tblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: true, canSort: true },
      { fieldName: "feedbackCategory", displayName: "Feedback Category", actualName: "feedbackCategory", property: "feedbackCategory", canExport: true, canSort: true },
      { fieldName: "courseName", displayName: "Course Name", actualName: "courseName", property: "courseName", canExport: true, canSort: true },
      { fieldName: "instructor", displayName: "Instructor", actualName: "instructor", property: "instructor", canExport: true, canSort: true },
      { fieldName: "overallScore", displayName: "Score", actualName: "overallScore", property: "overallScore", canExport: true, canSort: true },
      { fieldName: "generalRemarks", displayName: "General Feedback", actualName: "generalRemarks", property: "generalRemarks", canExport: true, canSort: false },
      { fieldName: "strengths", displayName: "Strengths", actualName: "strengths", property: "strengths", canExport: true, canSort: false },
      { fieldName: "weaknesses", displayName: "Areas to Improve", actualName: "weaknesses", property: "weaknesses", canExport: true, canSort: false },
      { fieldName: "updatedAt", displayName: "Updated At", actualName: "updatedAt", property: "updatedAt", canExport: true, canSort: true }
    ];
  }
  get reportUpdatedAtLabel() {
    return this.formatPdfDate(this.report?.updatedAt || "-");
  }
  get reportMetricCards() {
    return [
      {
        label: "Academic Year",
        value: this.report?.academicYear || "-",
        description: "Report scope",
        icon: "mdi mdi-calendar-range",
        color: "#3333ff"
      },
      {
        label: "Term",
        value: this.report?.term || "-",
        description: "Selected term",
        icon: "mdi mdi-book-open-page-variant-outline",
        color: "#1bc47d"
      },
      {
        label: "Feedback Count",
        value: `${this.report?.feedbackCount ?? 0}`,
        description: "Entries in this report",
        icon: "mdi mdi-message-text-outline",
        color: "#f97316"
      },
      {
        label: "Updated At",
        value: this.reportUpdatedAtLabel,
        description: "Latest report update",
        icon: "mdi mdi-clock-outline",
        color: "#8145f5"
      }
    ];
  }
  close() {
    this.onClose?.();
  }
  download() {
    if (!this.report) {
      return;
    }
    const html = this.buildReportHtml(true);
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    tempDiv.style.position = "absolute";
    tempDiv.style.left = "-9999px";
    tempDiv.style.width = "297mm";
    tempDiv.style.minHeight = "210mm";
    tempDiv.style.backgroundColor = "#ffffff";
    tempDiv.style.boxShadow = "none";
    tempDiv.style.padding = "0";
    tempDiv.style.overflow = "hidden";
    tempDiv.style.fontFamily = "Arial, sans-serif";
    tempDiv.style.lineHeight = "1.6";
    tempDiv.style.color = "#333";
    document.body.appendChild(tempDiv);
    tempDiv.style.backgroundColor = "#ffffff";
    tempDiv.style.boxShadow = "none";
    tempDiv.style.padding = "0";
    tempDiv.style.overflow = "hidden";
    (0, import_html2canvas.default)(tempDiv, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff"
    }).then((canvas) => {
      document.body.removeChild(tempDiv);
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jspdf_es_min_default({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
      });
      const pageHeight = pdf.internal.pageSize.getHeight();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgWidth = pageWidth - 20;
      const imgHeight = canvas.height * imgWidth / canvas.width;
      let heightLeft = imgHeight;
      let position = 10;
      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight - 20;
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight - 20;
      }
      pdf.save(this.buildFileName());
    });
  }
  downloadReport() {
    this.download();
  }
  buildReportHtml(forPdf = false) {
    const report = this.report;
    const reportUpdated = this.formatPdfDate(report.updatedAt);
    const termSections = (report.terms || []).slice().sort((a, b) => a.termOrder - b.termOrder);
    const totalFeedback = report.feedbackCount || 0;
    const bodyBackground = forPdf ? "#ffffff" : "#f3f5f8";
    const reportShellStyles = forPdf ? "max-width: none; margin: 0; padding: 0; background: #ffffff;" : "max-width: 900px; margin: 0 auto; padding: 24px; background: #f8fafc;";
    const pageStyles = forPdf ? "background: #ffffff; padding: 32px; margin-bottom: 0; box-shadow: none;" : "background: #ffffff; padding: 32px; margin-bottom: 24px; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);";
    const termHtml = termSections.map((term) => {
      const generalFeedbacks = (term.details || []).filter((item) => !item.courseName || item.courseName === "-");
      const courseFeedbacks = (term.details || []).filter((item) => item.courseName && item.courseName !== "-");
      const generalTable = generalFeedbacks.length > 0 ? `
          <section>
            <h3 class="section-subtitle">General Feedbacks</h3>
            <table class="data-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Instructor</th>
                  <th>Remarks</th>
                  <th>Strengths</th>
                  <th>Areas to Improve</th>
                  <th>Updated At</th>
                </tr>
              </thead>
              <tbody>
                ${generalFeedbacks.map((item, index) => `
                  <tr class="${index % 2 === 0 ? "even-row" : "odd-row"}">
                    <td>${this.escapeHtml(String(item.rowNumber || "-"))}</td>
                    <td>${this.escapeHtml(item.instructor)}</td>
                    <td>${this.escapeHtml(item.generalRemarks)}</td>
                    <td>${this.escapeHtml(item.strengths)}</td>
                    <td>${this.escapeHtml(item.weaknesses)}</td>
                    <td>${this.escapeHtml(this.formatPdfDate(item.updatedAt))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </section>
        ` : "";
      const courseTable = courseFeedbacks.length > 0 ? `
          <section>
            <h3 class="section-subtitle">Course Feedbacks</h3>
            <table class="data-table">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Course</th>
                  <th>Instructor</th>
                  <th>Remarks</th>
                  <th>Strengths</th>
                  <th>Areas to Improve</th>
                  <th>Updated At</th>
                </tr>
              </thead>
              <tbody>
                ${courseFeedbacks.map((item, index) => `
                  <tr class="${index % 2 === 0 ? "even-row" : "odd-row"}">
                    <td>${this.escapeHtml(String(item.rowNumber || "-"))}</td>
                    <td>${this.escapeHtml(item.courseName)}</td>
                    <td>${this.escapeHtml(item.instructor)}</td>
                    <td>${this.escapeHtml(item.generalRemarks)}</td>
                    <td>${this.escapeHtml(item.strengths)}</td>
                    <td>${this.escapeHtml(item.weaknesses)}</td>
                    <td>${this.escapeHtml(this.formatPdfDate(item.updatedAt))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </section>
        ` : "";
      return `
        <section class="page-break-before">
          <h2 class="section-title">${this.escapeHtml(term.term || "-")} - Feedbacks</h2>
          ${generalTable}
          ${courseTable}
        </section>
      `;
    }).join("");
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Child Feedback Report</title>
        <style>
          @page {
            size: A4 landscape;
            margin: 12mm 12mm 12mm 12mm;
          }
          body {
            font-family: Arial, Helvetica, sans-serif;
            color: #344054;
            font-size: 11px;
            line-height: 1.5;
            margin: 0;
            padding: 0;
            background: ${bodyBackground};
          }
          .report-shell {
            ${reportShellStyles}
            width: 297mm;
            min-height: 210mm;
          }
          .page {
            ${pageStyles}
            width: 100%;
          }
          .cover-page {
            background-color: #ffffff;
            color: #1f2937;
            border-top: 14px solid #3333ff;
            padding: 30px 40px;
            min-height: 210mm;
            page-break-after: always;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: stretch;
            text-align: left;
          }
          .cover-top-accent-bar {
            background-color: #27ebb0;
            height: 6px;
            width: 98px;
            margin: 42px 0 24px 0px;
          }
          .cover-content {
            width: 100%;
            max-width: 780px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            margin: 0;
            padding-left: 10px;
          }
          .cover-header {
            width: 100%;
            text-align: left;
            margin-bottom: 28px;
            padding-left: 10px;
          }
          .cover-accent-bar {
            background-color: #27ebb0;
            height: 6px;
            width: calc(100% + 80px);
            margin: 24px 0 0 -50px;
          }
          .cover-eyebrow {
            text-transform: uppercase;
            letter-spacing: 4px;
            font-size: 12px;
            color: #3333ff;
            font-weight: 700;
            padding-bottom: 0px;
            text-align: left;
            margin-bottom: -14px;
          }
          .cover-title {
            font-size: 36px;
            font-weight: bold;
            margin: 0 0 0 0;
            color: #1f2937;
            line-height: 1.2;
          }
          .cover-subtitle {
            font-size: 16px;
            color: #3333ff;
            margin: 2px 0 20px 0;
            font-weight: bold;
          }
          .cover-meta-table {
            border-collapse: collapse;
            width: auto;
            margin: 30px 0 0 0;
            text-align: left;
          }
          .cover-meta-table td {
            padding: 7px 0;
            font-size: 12px;
            color: #344054;
            vertical-align: top;
            border: none;
            font-weight: normal;
          }
          .cover-meta-table .meta-label {
            color: #667085;
            text-transform: uppercase;
            font-size: 12px;
            letter-spacing: 1px;
            padding-right: 80px;
            width: 250px;
            font-weight: normal;
          }
          .cover-footer {
            margin-top: 100px;
            margin-bottom: 50px;
            font-size: 11px;
            color: #667085;
            padding-left: 10px;
          }
          .page-break-before {
            page-break-before: always;
          }
          section {
            margin-bottom: 24px;
            page-break-inside: avoid;
          }
          h2.section-title {
            color: #3333ff;
            font-size: 17px;
            font-weight: bold;
            margin: 24px 0 14px 0;
            padding: 0 0 0 12px;
            border-left: 4px solid #3333ff;
            line-height: 1.3;
          }
          h3.section-subtitle {
            font-size: 13px;
            font-weight: 600;
            color: #1f2937;
            margin: 16px 0 10px 0;
            padding: 0;
            border: none;
            line-height: 1.3;
          }
          .detail-table,
          .data-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 14px;
            font-size: 11px;
          }
          .detail-table td,
          .data-table th,
          .data-table td {
            padding: 10px 12px;
            border-bottom: 1px solid #e5e7eb;
            vertical-align: top;
          }
          .detail-table .label-cell {
            width: 35%;
            color: #6b7280;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            background: #f8fafc;
            font-weight: bold;
          }
          .detail-table .value-cell {
            color: #1f2937;
            font-size: 12px;
          }
          .data-table th {
            background-color: #3333ff;
            color: #ffffff;
            text-align: left;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.3px;
            border: none;
          }
          .data-table tr, .data-table th, .data-table td {
            page-break-inside: avoid;
          }
          .data-table tr.even-row td {
            background-color: #f8f9fa;
          }
          .data-table tr.odd-row td {
            background-color: #ffffff;
          }
          .section-footer {
            font-size: 9px;
            color: #9ca3af;
            text-align: center;
            padding-top: 10px;
            margin-top: 20px;
            border-top: 1px solid #e5e7eb;
          }
          @media print {
            body { background: #ffffff; }
            .report-shell { box-shadow: none; margin: 0; padding: 0; }
            .page { box-shadow: none; margin: 0; }
          }
        </style>
      </head>
      <body>
        <div class="report-shell">
          <div class="page cover-page">
            <div class="cover-header">
              <div class="cover-top-accent-bar"></div>
              <div class="cover-eyebrow">Parent Portal</div>
            </div>
            <div class="cover-content">
              <div class="cover-title">Child Feedback Report</div>
              <div class="cover-subtitle">${this.escapeHtml(report.learnerName)}</div>
              <table class="cover-meta-table">
                <tr><td class="meta-label">Academic Year</td><td>${this.escapeHtml(report.academicYear)}</td></tr>
                <tr><td class="meta-label">Term</td><td>${this.escapeHtml(report.term)}</td></tr>
                <tr><td class="meta-label">Feedback Count</td><td>${this.escapeHtml(String(totalFeedback))}</td></tr>
                <tr><td class="meta-label">Generated</td><td>${this.escapeHtml(reportUpdated)}</td></tr>
              </table>
            </div>
            <div class="cover-footer">Confidential - For authorized guardians only</div>
            <div class="cover-accent-bar"></div>
          </div>
          ${termHtml}
          <div class="page">
            <div class="section-footer">Report generated by AITutor guardian portal</div>
          </div>
        </div>
      </body>
      </html>
    `;
  }
  escapeHtml(value) {
    const str = String(value ?? "");
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  buildFileName() {
    const learner = (this.report.learnerName || "learner").replace(/[^a-zA-Z0-9-_]/g, "_");
    const term = (this.report.term || "term").replace(/[^a-zA-Z0-9-_]/g, "_");
    const year = (this.report.academicYear || "year").replace(/[^a-zA-Z0-9-_]/g, "_");
    return `feedback-report-${learner}-${year}-${term}.pdf`;
  }
  formatPdfDate(value) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return value || "-";
    }
    const options = { year: "numeric", month: "long", day: "numeric" };
    return parsed.toLocaleDateString("en-US", options);
  }
  formatPdfDateTime(value) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return value || "-";
    }
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    };
    return parsed.toLocaleString("en-US", options);
  }
  getTermUpdatedAt(termSection) {
    return this.formatPdfDate(termSection.updatedAt || "-");
  }
  get allGeneralFeedback() {
    return (this.report?.terms || []).flatMap((termSection) => this.getGeneralFeedback(termSection));
  }
  get generalFeedbackUpdatedAt() {
    return this.getLatestUpdatedAt(this.allGeneralFeedback);
  }
  get allCourseFeedbackGroups() {
    const grouped = /* @__PURE__ */ new Map();
    for (const termSection of this.report?.terms || []) {
      for (const group of this.getCourseFeedbackGroups(termSection)) {
        if (!grouped.has(group.courseName)) {
          grouped.set(group.courseName, {
            courseName: group.courseName,
            feedbackCount: 0,
            updatedAt: group.updatedAt,
            items: []
          });
        }
        const existing = grouped.get(group.courseName);
        existing.items.push(...group.items);
        existing.feedbackCount = existing.items.length;
        existing.updatedAt = this.pickLatestDate(existing.updatedAt, group.updatedAt);
      }
    }
    return Array.from(grouped.values()).sort((a, b) => a.courseName.localeCompare(b.courseName));
  }
  get courseFeedbackUpdatedAt() {
    return this.getLatestUpdatedAt(this.allCourseFeedbackGroups.flatMap((group) => group.items));
  }
  get selectedCourseGroup() {
    if (!this.allCourseFeedbackGroups.length) {
      return null;
    }
    if (this.selectedCourseName === this.allCoursesKey) {
      return null;
    }
    return this.allCourseFeedbackGroups.find((group) => group.courseName === this.selectedCourseName) || this.allCourseFeedbackGroups[0];
  }
  get isAllCoursesSelected() {
    return this.selectedCourseName === this.allCoursesKey;
  }
  get selectedGeneralFeedback() {
    if (!this.allGeneralFeedback.length) {
      return null;
    }
    return this.allGeneralFeedback.find((item) => item.id === this.selectedGeneralFeedbackId) || this.allGeneralFeedback[0];
  }
  getGeneralFeedback(termSection) {
    return (termSection.details || []).filter((item) => !this.hasCourse(item));
  }
  getGeneralFeedbackCount() {
    return (this.report?.terms || []).reduce((sum, termSection) => sum + this.getGeneralFeedback(termSection).length, 0);
  }
  getCourseFeedbackGroups(termSection) {
    const grouped = /* @__PURE__ */ new Map();
    for (const item of termSection.details || []) {
      if (!this.hasCourse(item)) {
        continue;
      }
      const courseName = item.courseName;
      if (!grouped.has(courseName)) {
        grouped.set(courseName, {
          courseName,
          feedbackCount: 0,
          updatedAt: item.updatedAt,
          items: []
        });
      }
      const group = grouped.get(courseName);
      group.items.push(item);
      group.feedbackCount = group.items.length;
      group.updatedAt = this.pickLatestDate(group.updatedAt, item.updatedAt);
    }
    return Array.from(grouped.values()).sort((a, b) => a.courseName.localeCompare(b.courseName));
  }
  getCourseFeedbackCount() {
    return (this.report?.terms || []).reduce((sum, termSection) => sum + this.getCourseFeedbackGroups(termSection).reduce((groupSum, group) => groupSum + group.items.length, 0), 0);
  }
  getCourseFeedbackItemCount(termSection) {
    return this.getCourseFeedbackGroups(termSection).reduce((sum, group) => sum + group.items.length, 0);
  }
  selectGeneralFeedback(itemId) {
    this.selectedGeneralFeedbackId = itemId;
  }
  isGeneralFeedbackSelected(itemId) {
    return this.selectedGeneralFeedback?.id === itemId;
  }
  getSelectedCourseFeedback(group) {
    if (!group.items.length) {
      return null;
    }
    return group.items.find((item) => item.id === this.selectedCourseFeedbackIds[group.courseName]) || group.items[0];
  }
  selectCourseFeedback(courseName, itemId) {
    this.selectedCourseFeedbackIds[courseName] = itemId;
  }
  selectCourseGroup(courseName) {
    this.selectedCourseName = courseName;
  }
  isCourseGroupSelected(courseName) {
    return this.selectedCourseGroup?.courseName === courseName;
  }
  isCourseFeedbackSelected(courseName, itemId) {
    return this.getSelectedCourseFeedbackByName(courseName)?.id === itemId;
  }
  getFeedbackSelectorBadge(item, index) {
    return item.overallScore !== "-" ? item.overallScore : `${index + 1}`;
  }
  getScoreValue(score) {
    const parsed = Number(score);
    return Number.isFinite(parsed) ? parsed : null;
  }
  getScoreWidth(score) {
    const value = this.getScoreValue(score);
    const normalized = value === null ? 0 : Math.max(0, Math.min(100, value));
    return `${normalized}%`;
  }
  getPointList(value) {
    if (!this.hasText(value) || value === "-") {
      return [];
    }
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  getLongDate(value) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return value || "-";
    }
    return parsed.toLocaleDateString(void 0, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }
  getInitials(value) {
    const parts = (value || "").trim().split(/\s+/).filter(Boolean).slice(0, 2);
    if (!parts.length) {
      return "IN";
    }
    return parts.map((part) => part.charAt(0).toUpperCase()).join("");
  }
  hasStrengths(value) {
    return this.hasText(value) && value !== "-";
  }
  hasWeaknesses(value) {
    return this.hasText(value) && value !== "-";
  }
  hasRemarks(value) {
    return this.hasText(value) && value !== "-";
  }
  trackFeedbackItem(index, item) {
    return item.id || `${item.courseName}-${index}`;
  }
  trackCourseGroup(index, group) {
    return `${group.courseName}-${index}`;
  }
  addRowNumbers(report) {
    return __spreadProps(__spreadValues({}, report), {
      terms: (report.terms || []).map((termSection) => __spreadProps(__spreadValues({}, termSection), {
        details: (termSection.details || []).map((detail, index) => __spreadProps(__spreadValues({}, detail), {
          rowNumber: index + 1
        }))
      }))
    });
  }
  hasCourse(item) {
    return this.hasText(item.courseName) && item.courseName !== "-";
  }
  hasText(value) {
    return Boolean((value || "").trim());
  }
  initializeSelections() {
    this.selectedGeneralFeedbackId = this.allGeneralFeedback[0]?.id || null;
    this.selectedCourseName = this.allCourseFeedbackGroups.length > 1 ? this.allCoursesKey : this.allCourseFeedbackGroups[0]?.courseName || null;
    this.selectedCourseFeedbackIds = {};
    for (const group of this.allCourseFeedbackGroups) {
      if (group.items.length) {
        this.selectedCourseFeedbackIds[group.courseName] = group.items[0].id;
      }
    }
  }
  getLatestUpdatedAt(items) {
    const latest = items.reduce((currentLatest, item) => this.pickLatestDate(currentLatest, item.updatedAt), "");
    return this.formatPdfDate(latest || "-");
  }
  getSelectedCourseFeedbackByName(courseName) {
    const group = this.allCourseFeedbackGroups.find((item) => item.courseName === courseName);
    if (!group?.items.length) {
      return null;
    }
    return group.items.find((item) => item.id === this.selectedCourseFeedbackIds[courseName]) || group.items[0];
  }
  pickLatestDate(currentValue, candidateValue) {
    const currentDate = new Date(currentValue);
    const candidateDate = new Date(candidateValue);
    if (Number.isNaN(candidateDate.getTime())) {
      return currentValue || candidateValue;
    }
    if (Number.isNaN(currentDate.getTime()) || candidateDate > currentDate) {
      return candidateValue;
    }
    return currentValue;
  }
  static \u0275fac = function ChildFeedbackReportModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbackReportModalComponent)(\u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChildFeedbackReportModalComponent, selectors: [["app-child-feedback-report-modal"]], inputs: { report: "report", onClose: "onClose" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [["noGeneralFeedback", ""], ["noCourseFeedback", ""], ["singleGeneralFeedback", ""], ["multiCourseSelector", ""], ["singleCourseFeedback", ""], ["selectedCourseView", ""], ["selectedCourseSingleFeedback", ""], ["class", "report-modal", 4, "ngIf"], [1, "report-modal"], [1, "report-summary-card", "mb-3"], [1, "report-summary-card__content"], [1, "report-summary-card__main"], [1, "report-summary-card__title", "mb-0"], [1, "report-summary-card__eyebrow"], [1, "report-summary-text", "mb-0"], [1, "report-summary-card__actions-group"], [1, "report-summary-card__meta"], [1, "report-summary-chip"], [1, "report-summary-card__actions"], ["buttonMainStyle", "btn btn-success", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-download", "buttonType", "button", 3, "btnClick", "buttonText"], [1, "feedback-tabs"], [3, "header"], ["class", "tab-body", 4, "ngIf", "ngIfElse"], [1, "d-flex", "justify-content-end", "gap-2", "mt-3"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText"], [1, "tab-body"], [1, "general-feedback-list"], ["class", "feedback-selector-layout", 4, "ngIf", "ngIfElse"], [1, "feedback-selector-layout"], [1, "feedback-selector"], [1, "feedback-selector__title"], ["type", "button", "class", "feedback-selector__item", 3, "feedback-selector__item--active", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [4, "ngIf"], ["type", "button", 1, "feedback-selector__item", 3, "click"], [1, "feedback-selector__label"], [1, "feedback-reading-card"], [1, "feedback-reading-card__hero"], [1, "feedback-reading-card__hero-main"], [1, "feedback-reading-card__title", "mb-0"], [1, "feedback-reading-card__subline"], [1, "feedback-reading-card__remarks", "mb-0"], ["class", "feedback-reading-card__support-grid", 4, "ngIf"], ["class", "feedback-reading-card__footer", 4, "ngIf"], [1, "feedback-reading-card__support-grid"], ["class", "feedback-reading-card__support-panel", 4, "ngIf"], ["class", "feedback-reading-card__support-panel feedback-reading-card__support-panel--improve", 4, "ngIf"], [1, "feedback-reading-card__support-panel"], [1, "feedback-reading-card__support-label"], [1, "mdi", "mdi-thumb-up-outline"], [1, "feedback-reading-card__list", "mb-0"], [4, "ngFor", "ngForOf"], [1, "feedback-reading-card__support-panel", "feedback-reading-card__support-panel--improve"], [1, "feedback-reading-card__support-label", "feedback-reading-card__support-label--improve"], [1, "mdi", "mdi-trending-up"], [1, "feedback-reading-card__footer"], [1, "feedback-reading-card__instructor"], [1, "feedback-reading-card__avatar"], [1, "feedback-reading-card__instructor-text"], ["class", "feedback-reading-card", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "feedback-empty"], ["class", "feedback-item-list", 4, "ngIf", "ngIfElse"], [1, "feedback-item-list"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "feedback-reading-card", "feedback-reading-card--nested"], [1, "feedback-reading-card__hero-extra"], [1, "feedback-reading-card__eyebrow", "feedback-reading-card__eyebrow--badge"], ["class", "feedback-reading-card feedback-reading-card--nested", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "feedback-item-list", 4, "ngIf"]], template: function ChildFeedbackReportModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ChildFeedbackReportModalComponent_div_0_Template, 32, 23, "div", 7);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.report);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, AceTranslatePipe, ButtonComponent, TabViewComponent, TabPanelComponent], styles: ['\n\n.report-summary-card[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  padding: 18px 20px;\n  border: 1px solid #e9edf5;\n  border-radius: 12px;\n  background: #fff;\n  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);\n}\n.report-summary-card__content[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n}\n.report-summary-card__main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n}\n.report-summary-card__eyebrow[_ngcontent-%COMP%] {\n  color: #2554d9;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.report-summary-card__title[_ngcontent-%COMP%] {\n  color: #1f2a44;\n  font-size: 20px;\n  font-weight: 700;\n  line-height: 1.2;\n}\n.report-summary-card__actions-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  align-items: flex-end;\n  gap: 10px;\n  max-width: 520px;\n}\n.report-summary-card__meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 10px;\n}\n.report-summary-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.report-summary-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 7px 12px;\n  border: 1px solid #dbe4f0;\n  border-radius: 999px;\n  background: #fff;\n  color: #50627f;\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n.report-summary-text[_ngcontent-%COMP%] {\n  color: #50627f;\n  font-size: 13px;\n  line-height: 1.4;\n  white-space: normal;\n}\n.metrics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  margin-top: 18px;\n  width: 100%;\n}\n.metric-card-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n.metric-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  min-height: 120px;\n  padding: 0 20px;\n  border-radius: 5px;\n  background-color: #fff;\n  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);\n  border: 1px solid #eef2f7;\n}\n.metric-info[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-rows: 40px 40px 32px;\n  row-gap: 8px;\n  align-content: start;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n.metric-label[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  line-height: 1.25;\n  padding-top: 12px;\n  color: #222;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.metric-value[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  font-weight: 400;\n  line-height: 1.2;\n  color: #333fff;\n  padding-bottom: 12px;\n  font-feature-settings:\n    "ss01" on,\n    "cv01" on,\n    "cv11" on;\n  display: flex;\n  align-items: center;\n}\n.metric-description[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 400;\n  line-height: 14px;\n  color: #666666;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.metric-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0;\n  border-radius: 5px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #fff;\n}\n.feedback-tabs[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 10px;\n}\n[_nghost-%COMP%]     .feedback-tabs .p-tabview-panels, \n[_nghost-%COMP%]     .feedback-tabs .tab-content {\n  padding: 20px 0 0;\n}\n.tab-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.tab-body-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px 18px;\n  color: #64748b;\n  font-size: 12px;\n  font-weight: 600;\n}\n.general-feedback-list[_ngcontent-%COMP%], \n.course-section-list[_ngcontent-%COMP%], \n.feedback-item-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.feedback-selector-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 280px minmax(0, 1fr);\n  gap: 20px;\n  align-items: start;\n}\n.feedback-selector[_ngcontent-%COMP%] {\n  padding: 18px;\n  border: 1px solid #e9edf5;\n  border-radius: 16px;\n  background: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.feedback-selector__title[_ngcontent-%COMP%] {\n  color: #1d3b78;\n  font-size: 14px;\n  font-weight: 700;\n}\n.feedback-selector__item[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 0;\n  background: transparent;\n  border-radius: 14px;\n  padding: 6px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: flex-start;\n  gap: 12px;\n  text-align: left;\n  color: #1e3a6d;\n  transition: background-color 0.2s ease, color 0.2s ease;\n}\n.feedback-selector__item[_ngcontent-%COMP%]:hover {\n  background: #f5f7ff;\n}\n.feedback-selector__item--active[_ngcontent-%COMP%] {\n  background: #eef2ff;\n}\n.feedback-selector__label[_ngcontent-%COMP%] {\n  min-width: 0;\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n.feedback-selector__badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  margin-left: auto;\n  padding: 0.2rem 0.5rem;\n  border-radius: 999px;\n  background-color: #eef2ff;\n  color: #1d4ed8;\n  font-size: 0.75rem;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n.course-section[_ngcontent-%COMP%] {\n  padding: 18px 20px;\n  border: 1px solid #e9edf5;\n  border-radius: 12px;\n  background: #fff;\n}\n.course-section__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.course-section__title[_ngcontent-%COMP%], \n.feedback-reading-card__title[_ngcontent-%COMP%] {\n  color: #1e293b;\n  font-size: 18px;\n  font-weight: 600;\n  line-height: 1.35;\n}\n.course-section__meta[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 12px;\n  font-weight: 600;\n}\n.feedback-reading-card[_ngcontent-%COMP%] {\n  padding: 20px;\n  border: 1px solid #e9edf5;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.feedback-reading-card--nested[_ngcontent-%COMP%] {\n  border-color: #eef2f7;\n  box-shadow: none;\n}\n.feedback-reading-card__hero[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n  margin-bottom: 16px;\n}\n.feedback-reading-card__hero-main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n.feedback-reading-card__eyebrow[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.feedback-reading-card__eyebrow--badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.35rem 0.75rem;\n  border-radius: 999px;\n  background-color: #eff6ff;\n  color: #1d4ed8;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.feedback-reading-card__subline[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 13px;\n  line-height: 1.5;\n}\n.feedback-reading-card__score[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n  flex-shrink: 0;\n}\n.feedback-reading-card__score-label[_ngcontent-%COMP%], \n.feedback-reading-card__score-caption[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  text-align: right;\n}\n.feedback-reading-card__score-value[_ngcontent-%COMP%] {\n  color: #163974;\n  font-size: 36px;\n  font-weight: 700;\n  line-height: 1;\n}\n.feedback-reading-card__score-value--fraction[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: flex-end;\n  gap: 2px;\n}\n.feedback-reading-card__score-value--fraction[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 1.2;\n  color: #163974;\n}\n.feedback-reading-card__rule[_ngcontent-%COMP%] {\n  height: 4px;\n  border-radius: 999px;\n  background: #15386c;\n  margin-bottom: 18px;\n  min-width: 96px;\n  max-width: 100%;\n}\n.feedback-reading-card__remarks[_ngcontent-%COMP%] {\n  color: #334155;\n  font-size: 15px;\n  line-height: 1.85;\n}\n.feedback-reading-card__support-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  margin-top: 16px;\n}\n.feedback-reading-card__support-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n  padding: 14px 16px;\n  border-radius: 8px;\n  background: #f3f6fb;\n  border: 1px solid #e1e8f2;\n  color: #475569;\n  font-size: 14px;\n  line-height: 1.7;\n}\n.feedback-reading-card__list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-left: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.feedback-reading-card__list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  color: #334155;\n}\n.feedback-reading-card__support-label[_ngcontent-%COMP%] {\n  color: #163974;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.feedback-reading-card__support-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 15px;\n  display: inline-flex;\n}\n.feedback-reading-card__support-label--improve[_ngcontent-%COMP%] {\n  color: #c73636;\n}\n.feedback-reading-card__support-panel--improve[_ngcontent-%COMP%] {\n  background: #fcf1f1;\n  border-color: #efcaca;\n}\n.feedback-reading-card__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.feedback-reading-card__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 4px 10px;\n  border: 1px solid #d5dde8;\n  border-radius: 4px;\n  background: #fff;\n  color: #274472;\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n}\n.feedback-reading-card__chip--improve[_ngcontent-%COMP%] {\n  color: #c73636;\n  border-color: #efc2c2;\n  background: #fff7f7;\n}\n.feedback-reading-card__footer[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  padding-top: 14px;\n  border-top: 1px solid #e5ebf3;\n}\n.feedback-reading-card__instructor[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.feedback-reading-card__avatar[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  flex-shrink: 0;\n  border-radius: 12px;\n  background: #e8eef7;\n  color: #163974;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 13px;\n  font-weight: 700;\n}\n.feedback-reading-card__instructor-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  color: #163974;\n}\n.feedback-reading-card__instructor-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n}\n.feedback-reading-card__instructor-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n}\n.feedback-empty[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border: 1px dashed #cbd5e1;\n  border-radius: 10px;\n  color: #64748b;\n  font-size: 13px;\n  background: #f8fafc;\n}\n@media (max-width: 767px) {\n  .report-summary-card__content[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .report-summary-card__meta[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n    max-width: none;\n  }\n  .feedback-selector-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .course-section__header[_ngcontent-%COMP%], \n   .feedback-reading-card__hero[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .feedback-reading-card__support-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 575px) {\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .metric-box[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .metric-info[_ngcontent-%COMP%] {\n    grid-template-rows: auto auto auto;\n  }\n}\n/*# sourceMappingURL=child-feedback-report-modal.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChildFeedbackReportModalComponent, { className: "ChildFeedbackReportModalComponent", filePath: "src/app/layouts/child-feedback-report-modal.component.ts", lineNumber: 57 });
})();

// src/app/layouts/child-feedback-report-page.component.ts
var _c02 = (a0) => ({ label: a0, url: "/main/child-feedbacks" });
var _c1 = (a0) => ({ label: a0 });
var _c2 = (a0, a1) => [a0, a1];
function ChildFeedbackReportPageComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage, " ");
  }
}
function ChildFeedbackReportPageComponent_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "app-child-feedback-report-modal", 14);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("report", ctx_r0.report)("onClose", ctx_r0.goBack.bind(ctx_r0));
  }
}
var ChildFeedbackReportPageComponent = class _ChildFeedbackReportPageComponent {
  router;
  ts;
  report = null;
  errorMessage = null;
  constructor(router, ts) {
    this.router = router;
    this.ts = ts;
  }
  ngOnInit() {
    this.report = history.state?.report || null;
    if (!this.report) {
      this.errorMessage = this.ts.translate("Report data is missing. Please open the report again from Child Feedbacks.");
    }
  }
  get pageTitle() {
    if (!this.report?.learnerName) {
      return this.ts.translate("Learner Feedback Report");
    }
    return this.ts.translate("Learner Feedback Report");
  }
  get pageSubtitle() {
    const term = (this.report?.term || "").trim();
    const academicYear = (this.report?.academicYear || "").trim();
    if (term && academicYear) {
      return `${term} - ${academicYear}`;
    }
    if (term) {
      return term;
    }
    if (academicYear) {
      return academicYear;
    }
    return "";
  }
  goBack() {
    void this.router.navigate(["/main/child-feedbacks"]);
  }
  static \u0275fac = function ChildFeedbackReportPageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbackReportPageComponent)(\u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChildFeedbackReportPageComponent, selectors: [["app-child-feedback-report-page"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 12, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-report-title-wrap"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], [3, "report", "onClose"]], template: function ChildFeedbackReportPageComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "div", 6)(7, "span", 7);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "div", 8)(10, "app-button", 9);
      \u0275\u0275listener("btnClick", function ChildFeedbackReportPageComponent_Template_app_button_btnClick_10_listener() {
        return ctx.goBack();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(11, "app-breadcrumb", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(12, ChildFeedbackReportPageComponent_div_12_Template, 2, 1, "div", 11)(13, ChildFeedbackReportPageComponent_ng_container_13_Template, 2, 2, "ng-container", 12);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.pageTitle);
      \u0275\u0275advance(2);
      \u0275\u0275property("buttonText", ctx.ts.translate("Back to Feedbacks"));
      \u0275\u0275advance();
      \u0275\u0275property("items", \u0275\u0275pureFunction2(9, _c2, \u0275\u0275pureFunction1(5, _c02, ctx.ts.translate("Child Feedbacks")), \u0275\u0275pureFunction1(7, _c1, ctx.pageTitle)));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.report);
    }
  }, dependencies: [CommonModule, NgIf, BreadcrumbComponent, ButtonComponent, ChildFeedbackReportModalComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.ace-report-title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.ace-report-subtitle[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n/*# sourceMappingURL=child-feedback-report-page.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChildFeedbackReportPageComponent, { className: "ChildFeedbackReportPageComponent", filePath: "src/app/layouts/child-feedback-report-page.component.ts", lineNumber: 45 });
})();

// src/app/layouts/child-feedbacks-routing.module.ts
var routes = [
  {
    path: "report",
    component: ChildFeedbackReportPageComponent
  },
  {
    path: "",
    component: ChildFeedbacksComponent
  }
];
var ChildFeedbacksRoutingModule = class _ChildFeedbacksRoutingModule {
  static \u0275fac = function ChildFeedbacksRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbacksRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChildFeedbacksRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/layouts/child-feedbacks.module.ts
var ChildFeedbacksModule = class _ChildFeedbacksModule {
  static \u0275fac = function ChildFeedbacksModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildFeedbacksModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChildFeedbacksModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, ChildFeedbacksRoutingModule] });
};
export {
  ChildFeedbacksModule
};
//# sourceMappingURL=chunk-LNNEDCGT.js.map
