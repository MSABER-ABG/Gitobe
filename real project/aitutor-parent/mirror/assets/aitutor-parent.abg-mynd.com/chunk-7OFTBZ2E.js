import {
  GuardianLearnersService
} from "./chunk-4R7AD2I6.js";
import {
  getHttpErrorMessage
} from "./chunk-KM2KU6HN.js";
import "./chunk-L2HA4C4Y.js";
import "./chunk-N3WNIVRV.js";
import {
  AceTranslatePipe,
  ActivatedRoute,
  AppCookieService,
  BehaviorSubject,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  NgForOf,
  NgIf,
  Router,
  RouterModule,
  Subject,
  TabPanelComponent,
  TabViewComponent,
  Tablev2Component,
  ToastrService,
  TranslationService,
  debounceTime,
  delay,
  firstValueFrom,
  forkJoin,
  of,
  shareReplay,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// src/app/layouts/learner-management/learners/learners.component.ts
var _c0 = (a0) => ({ label: a0 });
var _c1 = (a0) => [a0];
function LearnersComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage, " ");
  }
}
var LearnersComponent = class _LearnersComponent {
  cookieService;
  guardianLearnersService;
  router;
  toastr;
  ts;
  errorMessage = null;
  items = [];
  currentPage = 0;
  pageSize = 10;
  totalRecords = 0;
  tblHeader;
  tblData = [];
  constructor(cookieService, guardianLearnersService, router, toastr, ts) {
    this.cookieService = cookieService;
    this.guardianLearnersService = guardianLearnersService;
    this.router = router;
    this.toastr = toastr;
    this.ts = ts;
    this.tblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false },
      { fieldName: "displayNameEn", displayName: "Learner (En)", actualName: "displayNameEn", property: "displayNameEn", canExport: true, canSort: true },
      { fieldName: "displayNameNative", displayName: "Learner (Native Name)", actualName: "displayNameNative", property: "displayNameNative", canExport: true, canSort: true },
      { fieldName: "email", displayName: "Email", actualName: "email", property: "email", canExport: true, canSort: true },
      { fieldName: "mobile", displayName: "Mobile", actualName: "mobile", property: "mobile", canExport: true, canSort: false },
      { fieldName: "learnerNumber", displayName: "Learner Number", actualName: "learnerNumber", property: "learnerNumber", canExport: true, canSort: true },
      { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction", canExport: false, width: "15%", canSort: false }
    ];
  }
  ngOnInit() {
    void this.reloadPageData();
  }
  reloadPageData() {
    return __async(this, null, function* () {
      yield this.loadItems(this.currentPage);
    });
  }
  onView(ev) {
    const row = ev?.data ?? ev;
    const learnerId = row?.learnerId;
    if (!learnerId) {
      return;
    }
    void this.router.navigate(["/main/learner-management/learners", learnerId], { state: { learnerName: row?.displayNameEn || this.composeName(row) } });
  }
  refreshData = () => __async(this, null, function* () {
    yield this.loadItems(this.currentPage);
    return this.tblData;
  });
  onPageChange(event) {
    const nextPageSize = Number(event?.pageSize || this.pageSize || 10);
    const nextPage = Number(event?.pageIndex || 0);
    this.pageSize = nextPageSize;
    void this.loadItems(nextPage);
  }
  loadItems(page = 0) {
    return __async(this, null, function* () {
      this.errorMessage = null;
      const parentId = this.resolveParentId();
      try {
        const pageData = yield firstValueFrom(this.guardianLearnersService.getLearnersByGuardian(parentId, page, this.pageSize));
        this.applyPage(pageData || this.emptyPage(page));
      } catch (error) {
        this.items = [];
        this.tblData = [];
        this.totalRecords = 0;
        this.showLoadError(error, "Failed to load learners.");
      }
    });
  }
  showLoadError(error, fallback) {
    this.toastr.error(getHttpErrorMessage(error, this.ts.translate(fallback)), "", {
      positionClass: "toast-top-right"
    });
  }
  applyPage(pageData) {
    this.currentPage = Number(pageData.number || 0);
    this.pageSize = Number(pageData.size || 10);
    this.totalRecords = Number(pageData.totalElements || 0);
    this.items = Array.isArray(pageData.content) ? pageData.content : [];
    this.tblData = this.items.map((item, index) => __spreadProps(__spreadValues({}, item), {
      id: item.learnerId || item.learnerNumber || `${index + 1}`,
      rowNumber: this.currentPage * this.pageSize + index + 1,
      displayNameEn: item.displayNameEn || this.composeName(item),
      displayNameNative: item.displayNameNative || "-",
      email: item.email || "-",
      mobile: item.mobile || "-",
      learnerNumber: item.learnerNumber || "-",
      preferredLanguage: item.preferredLanguage || "-",
      timezone: item.timezone || "-"
    }));
  }
  composeName(item) {
    const fullName = [item.firstName, item.lastName].filter(Boolean).join(" ").trim();
    return fullName || "-";
  }
  resolveParentId() {
    const candidates = [
      this.cookieService.getCookie("identity"),
      localStorage.getItem("identity") || "",
      sessionStorage.getItem("identity") || ""
    ];
    return (candidates.find((value) => (value || "").trim()) || "27").trim();
  }
  emptyPage(page) {
    return {
      content: [],
      totalElements: 0,
      totalPages: 0,
      size: this.pageSize,
      number: page,
      first: page === 0,
      last: true,
      numberOfElements: 0,
      empty: true
    };
  }
  static \u0275fac = function LearnersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LearnersComponent)(\u0275\u0275directiveInject(AppCookieService), \u0275\u0275directiveInject(GuardianLearnersService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LearnersComponent, selectors: [["app-learners-component"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 20, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["dataKey", "learnerNumber", "tblToolbar", "v", 3, "pageChange", "onViewClick", "tblHeader", "tblData", "refreshData", "rows", "paginator", "serverSidePaging", "totalRecords", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort"], ["role", "alert", 1, "alert", "alert-danger"]], template: function LearnersComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 7);
      \u0275\u0275element(10, "app-breadcrumb", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(11, LearnersComponent_div_11_Template, 2, 1, "div", 9);
      \u0275\u0275elementStart(12, "app-tablev2", 10);
      \u0275\u0275listener("pageChange", function LearnersComponent_Template_app_tablev2_pageChange_12_listener($event) {
        return ctx.onPageChange($event);
      })("onViewClick", function LearnersComponent_Template_app_tablev2_onViewClick_12_listener($event) {
        return ctx.onView($event);
      });
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 14, "My Children"));
      \u0275\u0275advance(3);
      \u0275\u0275property("items", \u0275\u0275pureFunction1(18, _c1, \u0275\u0275pureFunction1(16, _c0, ctx.ts.translate("My Children"))));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("tblHeader", ctx.tblHeader)("tblData", ctx.tblData)("refreshData", ctx.refreshData)("rows", ctx.pageSize)("paginator", true)("serverSidePaging", true)("totalRecords", ctx.totalRecords)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
    }
  }, dependencies: [CommonModule, NgIf, AceTranslatePipe, Tablev2Component, BreadcrumbComponent] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LearnersComponent, { className: "LearnersComponent", filePath: "src/app/layouts/learner-management/learners/learners.component.ts", lineNumber: 21 });
})();

// src/app/core/utils/friendly-label.ts
var LABEL_OVERRIDES = {};
function friendlyLabel(value, fallback = "-") {
  if (value == null || value === "")
    return fallback;
  const override = LABEL_OVERRIDES[value];
  if (override)
    return override;
  return value.split("_").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");
}

// src/app/core/utils/layout.service.ts
var LayoutService = class _LayoutService {
  layoutSize$ = new Subject();
  layoutSizeChange$ = this.layoutSize$.pipe(shareReplay({ refCount: true }));
  changeLayoutSize() {
    this.layoutSize$.next();
  }
  onChangeLayoutSize() {
    return this.layoutSizeChange$.pipe(delay(1));
  }
  onSafeChangeLayoutSize() {
    return this.layoutSizeChange$.pipe(debounceTime(350));
  }
  static \u0275fac = function LayoutService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LayoutService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LayoutService, factory: _LayoutService.\u0275fac });
};

// src/app/core/utils/state.service.ts
var StateService = class _StateService {
  alive = true;
  layouts = [
    {
      name: "One Column",
      icon: "nb-layout-default",
      id: "one-column",
      selected: true
    },
    {
      name: "Two Column",
      icon: "nb-layout-two-column",
      id: "two-column"
    },
    {
      name: "Center Column",
      icon: "nb-layout-centre",
      id: "center-column"
    }
  ];
  sidebars = [
    {
      name: "Sidebar at layout start",
      icon: "nb-layout-sidebar-left",
      id: "start",
      selected: true
    },
    {
      name: "Sidebar at layout end",
      icon: "nb-layout-sidebar-right",
      id: "end"
    }
  ];
  layoutState$ = new BehaviorSubject(this.layouts[0]);
  sidebarState$ = new BehaviorSubject(this.sidebars[0]);
  ngOnDestroy() {
    this.alive = false;
  }
  setLayoutState(state) {
    this.layoutState$.next(state);
  }
  getLayoutStates() {
    return of(this.layouts);
  }
  onLayoutState() {
    return this.layoutState$.asObservable();
  }
  setSidebarState(state) {
    this.sidebarState$.next(state);
  }
  getSidebarStates() {
    return of(this.sidebars);
  }
  onSidebarState() {
    return this.sidebarState$.asObservable();
  }
  static \u0275fac = function StateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StateService, factory: _StateService.\u0275fac });
};

// src/app/layouts/learner-management/learner-detail/learner-detail.component.ts
var _c02 = (a0) => ({ label: a0, url: "/main/learner-management/learners" });
var _c12 = (a0) => ({ label: a0 });
var _c2 = (a0, a1) => [a0, a1];
function LearnerDetailComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function LearnerDetailComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "div", 37)(3, "span", 38);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 39);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 40);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 41);
    \u0275\u0275element(12, "i");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const card_r2 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 7, card_r2.label));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(card_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 9, card_r2.description));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("background-color", card_r2.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(card_r2.icon);
  }
}
function LearnerDetailComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 43)(2, "h6", 23);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-tablev2", 44);
    \u0275\u0275listener("onViewClick", function LearnerDetailComponent_div_17_Template_app_tablev2_onViewClick_5_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onClassView($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 10, "Enrolled Classes"));
    \u0275\u0275advance(2);
    \u0275\u0275property("tblHeader", ctx_r0.classTblHeader)("tblData", ctx_r0.classTblData)("refreshData", ctx_r0.refreshClasses)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
  }
}
function LearnerDetailComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 42)(2, "div", 43)(3, "h6", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-button", 45);
    \u0275\u0275listener("btnClick", function LearnerDetailComponent_div_18_Template_app_button_btnClick_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeCoursesView());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "app-tablev2", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(5, 10, "Courses"), " \u2014 ", ctx_r0.selectedClass.classNameEn || ctx_r0.selectedClass.classNameNative, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("buttonText", ctx_r0.ts.translate("Back to Classes"));
    \u0275\u0275advance();
    \u0275\u0275property("tblHeader", ctx_r0.courseTblHeader)("tblData", ctx_r0.courseTblData)("rows", 10)("paginator", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
  }
}
function LearnerDetailComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.statsError);
  }
}
function LearnerDetailComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "div", 49);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "Loading time stats\u2026"), " ");
  }
}
function LearnerDetailComponent_div_22_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 21);
    \u0275\u0275element(2, "i", 57);
    \u0275\u0275elementStart(3, "h6", 23);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(6, "app-tablev2", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 8, "Last 7 Days"));
    \u0275\u0275advance(2);
    \u0275\u0275property("tblHeader", ctx_r0.last7DaysTblHeader)("tblData", ctx_r0.last7DaysTblData)("rows", 10)("paginator", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
  }
}
function LearnerDetailComponent_div_22_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No study sessions recorded in the last 7 days."), " ");
  }
}
function LearnerDetailComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 50)(2, "div", 21);
    \u0275\u0275element(3, "i", 51);
    \u0275\u0275elementStart(4, "h6", 23);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 24)(8, "div", 52)(9, "span", 53);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 54);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 55);
    \u0275\u0275element(16, "div", 56);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(17, LearnerDetailComponent_div_22_div_17_Template, 7, 10, "div", 14)(18, LearnerDetailComponent_div_22_div_18_Template, 3, 3, "div", 33);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 10, "Monthly Activity"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 12, "Active days this month"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate4(" ", (tmp_3_0 = ctx_r0.loginStats == null ? null : ctx_r0.loginStats.daysActiveThisMonth) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0, " / ", (tmp_3_0 = ctx_r0.loginStats == null ? null : ctx_r0.loginStats.totalDaysInMonth) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : 0, " ", \u0275\u0275pipeBind1(14, 14, "days"), " (", ctx_r0.activeMonthPercent(), "%) ");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r0.activeMonthPercent(), "%");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.studyStats == null ? null : ctx_r0.studyStats.last7Days == null ? null : ctx_r0.studyStats.last7Days.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !(ctx_r0.studyStats == null ? null : ctx_r0.studyStats.last7Days == null ? null : ctx_r0.studyStats.last7Days.length) && !ctx_r0.statsError);
  }
}
function LearnerDetailComponent_div_33_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.friendlyProfileLabel(item_r5), " ");
  }
}
function LearnerDetailComponent_div_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275template(1, LearnerDetailComponent_div_33_span_1_Template, 2, 1, "span", 61);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.learnerStrengths);
  }
}
function LearnerDetailComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No strengths set by this learner."), " ");
  }
}
function LearnerDetailComponent_div_43_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.friendlyProfileLabel(item_r6), " ");
  }
}
function LearnerDetailComponent_div_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275template(1, LearnerDetailComponent_div_43_span_1_Template, 2, 1, "span", 64);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.learnerWeaknesses);
  }
}
function LearnerDetailComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No areas to improve set by this learner."), " ");
  }
}
function LearnerDetailComponent_div_53_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 67);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.friendlyProfileLabel(item_r7), " ");
  }
}
function LearnerDetailComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275template(1, LearnerDetailComponent_div_53_span_1_Template, 2, 1, "span", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.learnerInterests);
  }
}
function LearnerDetailComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No interests set by this learner."), " ");
  }
}
function LearnerDetailComponent_div_63_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.friendlyProfileLabel(item_r8), " ");
  }
}
function LearnerDetailComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275template(1, LearnerDetailComponent_div_63_span_1_Template, 2, 1, "span", 68);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.learnerGoals);
  }
}
function LearnerDetailComponent_div_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No goals set by this learner."), " ");
  }
}
function LearnerDetailComponent_div_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.settingsError);
  }
}
function LearnerDetailComponent_div_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275element(1, "div", 49);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "Loading reminder settings\u2026"), " ");
  }
}
function LearnerDetailComponent_div_71_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75)(1, "span", 53);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "Reminder time"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatTime12Hour(ctx_r0.settings.bedtimeTime));
  }
}
function LearnerDetailComponent_div_71_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No bedtime reminder set for this learner."), " ");
  }
}
function LearnerDetailComponent_div_71_div_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 75)(1, "span", 53);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "Break interval"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.formatIntervalLabel(ctx_r0.settings));
  }
}
function LearnerDetailComponent_div_71_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No break reminder set for this learner."), " ");
  }
}
function LearnerDetailComponent_div_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70)(1, "div", 19)(2, "div", 20)(3, "div", 21);
    \u0275\u0275element(4, "i", 71);
    \u0275\u0275elementStart(5, "h6", 23);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 72);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "aceTranslate");
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 24);
    \u0275\u0275template(13, LearnerDetailComponent_div_71_div_13_Template, 6, 4, "div", 73)(14, LearnerDetailComponent_div_71_div_14_Template, 3, 3, "div", 26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 19)(16, "div", 20)(17, "div", 21);
    \u0275\u0275element(18, "i", 74);
    \u0275\u0275elementStart(19, "h6", 23);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 72);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "aceTranslate");
    \u0275\u0275pipe(25, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 24);
    \u0275\u0275template(27, LearnerDetailComponent_div_71_div_27_Template, 6, 4, "div", 73)(28, LearnerDetailComponent_div_71_div_28_Template, 3, 3, "div", 26);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 16, "Bedtime Reminder"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-soft-success", ctx_r0.settings.bedtimeEnabled)("badge-soft-secondary", !ctx_r0.settings.bedtimeEnabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.settings.bedtimeEnabled ? \u0275\u0275pipeBind1(10, 18, "Enabled") : \u0275\u0275pipeBind1(11, 20, "Disabled"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.settings.bedtimeEnabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.settings.bedtimeEnabled);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 22, "Break Reminder"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("badge-soft-success", ctx_r0.settings.breakReminderEnabled)("badge-soft-secondary", !ctx_r0.settings.breakReminderEnabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.settings.breakReminderEnabled ? \u0275\u0275pipeBind1(24, 24, "Enabled") : \u0275\u0275pipeBind1(25, 26, "Disabled"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r0.settings.breakReminderEnabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.settings.breakReminderEnabled);
  }
}
function LearnerDetailComponent_div_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No reminder settings found for this learner."), " ");
  }
}
var LearnerDetailComponent = class _LearnerDetailComponent {
  route;
  router;
  guardianLearnersService;
  toastr;
  ts;
  learnerId = "";
  learnerName = "";
  errorMessage = null;
  metricCards = [];
  // Classes tab
  classesRaw = [];
  classTblData = [];
  classTblHeader;
  selectedClass = null;
  courseTblData = [];
  publishStatusSeverity = [
    { value: "Published", severity: "green" },
    { value: "Draft", severity: "yellow" },
    { value: "Unpublished", severity: "red" }
  ];
  courseTblHeader;
  // Stats tab
  studyStats = null;
  loginStats = null;
  statsLoading = false;
  statsError = null;
  last7DaysTblHeader;
  last7DaysTblData = [];
  // Profile attributes
  learnerStrengths = [];
  learnerWeaknesses = [];
  learnerInterests = [];
  learnerGoals = [];
  // Reminders
  settings = null;
  settingsLoading = false;
  settingsError = null;
  constructor(route, router, guardianLearnersService, toastr, ts) {
    this.route = route;
    this.router = router;
    this.guardianLearnersService = guardianLearnersService;
    this.toastr = toastr;
    this.ts = ts;
    this.classTblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false },
      { fieldName: "classNameEn", displayName: "Class Name", actualName: "classNameEn", property: "classNameEn", canExport: true, canSort: true },
      { fieldName: "subjectNameEn", displayName: "Subject", actualName: "subjectNameEn", property: "subjectNameEn", canExport: true, canSort: true },
      { fieldName: "programStageNameEn", displayName: "Programme Stage", actualName: "programStageNameEn", property: "programStageNameEn", canExport: true, canSort: true },
      { fieldName: "schoolNameEn", displayName: "School", actualName: "schoolNameEn", property: "schoolNameEn", canExport: true, canSort: true },
      { fieldName: "courseCount", displayName: "Courses", actualName: "courseCount", property: "courseCount", canExport: true, canSort: true },
      { fieldName: "tblAction", displayName: "Action", actualName: "tblAction", property: "tblAction", canExport: false, width: "12%", canSort: false }
    ];
    this.courseTblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false },
      { fieldName: "courseNameEn", displayName: "Course Name", actualName: "courseNameEn", property: "courseNameEn", canExport: true, canSort: true },
      { fieldName: "instructorDisplayNameEn", displayName: "Instructor", actualName: "instructorDisplayNameEn", property: "instructorDisplayNameEn", canExport: true, canSort: true },
      { fieldName: "topicDescriptionEn", displayName: "Topic", actualName: "topicDescriptionEn", property: "topicDescriptionEn", canExport: true, canSort: true },
      { fieldName: "publishedStatus", displayName: "Status", actualName: "publishedStatus", property: "publishedStatus", canExport: true, canSort: true, severityInfo: this.publishStatusSeverity }
    ];
    this.last7DaysTblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: false, canSort: false },
      { fieldName: "date", displayName: "Date", actualName: "date", property: "date", canExport: true, canSort: true },
      { fieldName: "studyTime", displayName: "Study Time", actualName: "studyTime", property: "studyTime", canExport: true, canSort: false }
    ];
  }
  ngOnInit() {
    this.learnerId = this.route.snapshot.paramMap.get("id") ?? "";
    if (!this.learnerId) {
      void this.router.navigate(["/main/learner-management/learners"]);
      return;
    }
    const navState = history.state;
    if (navState?.learnerName) {
      this.learnerName = navState.learnerName;
    }
    void this.loadAll();
  }
  goBack() {
    void this.router.navigate(["/main/learner-management/learners"]);
  }
  formatDuration(minutes) {
    if (minutes <= 0)
      return "0m";
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    if (h > 0 && m > 0)
      return `${h}h ${m}m`;
    if (h > 0)
      return `${h}h`;
    return `${m}m`;
  }
  formatIntervalLabel(s) {
    if (!s.breakReminderEnabled)
      return this.ts.translate("\u2014");
    switch (s.breakIntervalOption) {
      case "30":
        return this.ts.translate("Every 30 minutes");
      case "45":
        return this.ts.translate("Every 45 minutes");
      case "60":
        return this.ts.translate("Every 1 hour");
      case "custom": {
        const h = Math.floor(s.breakCustomMinutes / 60);
        const m = s.breakCustomMinutes % 60;
        const parts = [];
        if (h > 0)
          parts.push(`${h}h`);
        if (m > 0)
          parts.push(`${m}m`);
        return `${this.ts.translate("Every")} ${parts.join(" ")}`;
      }
      default:
        return s.breakIntervalOption;
    }
  }
  formatTime12Hour(time24) {
    try {
      const [hours, minutes] = time24.split(":").map(Number);
      const period = hours >= 12 ? "PM" : "AM";
      const hours12 = hours % 12 || 12;
      return `${hours12}:${String(minutes).padStart(2, "0")} ${period}`;
    } catch {
      return time24;
    }
  }
  activeMonthPercent() {
    const total = this.loginStats?.totalDaysInMonth ?? 0;
    if (total === 0)
      return 0;
    return Math.round((this.loginStats?.daysActiveThisMonth ?? 0) / total * 100);
  }
  friendlyProfileLabel(value) {
    if (!value)
      return value;
    return value.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase()).trim();
  }
  onClassView(ev) {
    const row = ev?.data ?? ev;
    const classId = row?.classId;
    if (!classId)
      return;
    this.selectedClass = this.classesRaw.find((c) => c.classId === classId) ?? null;
    if (!this.selectedClass)
      return;
    const courses = this.selectedClass.courses ?? [];
    this.courseTblData = courses.map((course, index) => __spreadProps(__spreadValues({}, course), {
      rowNumber: index + 1,
      courseNameEn: course.courseNameEn || course.courseNameNative || "-",
      instructorDisplayNameEn: course.instructorDisplayNameEn || course.instructorDisplayNameNative || "-",
      topicDescriptionEn: course.topicDescriptionEn || course.topicDescriptionNative || "-",
      publishedStatus: friendlyLabel(course.publishedStatus)
    }));
  }
  closeCoursesView() {
    this.selectedClass = null;
    this.courseTblData = [];
  }
  refreshClasses = () => __async(this, null, function* () {
    yield this.loadClasses();
    return this.classTblData;
  });
  loadAll() {
    return __async(this, null, function* () {
      yield Promise.all([
        this.loadLearnerInfo(),
        this.loadClasses(),
        this.loadStats(),
        this.loadSettings()
      ]);
      this.buildMetricCards();
    });
  }
  loadLearnerInfo() {
    return __async(this, null, function* () {
      try {
        const learner = yield firstValueFrom(this.guardianLearnersService.getLearnerById(this.learnerId));
        if (!this.learnerName) {
          this.learnerName = learner?.displayNameEn || [learner?.firstName, learner?.lastName].filter(Boolean).join(" ") || this.learnerId;
        }
        this.learnerStrengths = learner?.strengths ?? [];
        this.learnerWeaknesses = learner?.weaknesses ?? [];
        this.learnerInterests = learner?.interests ?? [];
        this.learnerGoals = learner?.goals ?? [];
      } catch {
        if (!this.learnerName) {
          this.learnerName = this.learnerId;
        }
      }
    });
  }
  buildMetricCards() {
    this.metricCards = [
      {
        label: "Today",
        value: this.formatDuration(this.studyStats?.todayMinutes ?? 0),
        icon: "mdi mdi-clock-outline",
        color: "#3333ff",
        description: "Study time"
      },
      {
        label: "This Week",
        value: this.formatDuration(this.studyStats?.weekMinutes ?? 0),
        icon: "mdi mdi-calendar-week",
        color: "#27ebb0",
        description: "Total study time"
      },
      {
        label: "Streak",
        value: `${this.loginStats?.currentStreak ?? 0} days`,
        icon: "mdi mdi-fire",
        color: "#f97316",
        description: "Current login streak"
      },
      {
        label: "Active Days",
        value: `${this.loginStats?.daysActiveThisMonth ?? 0}/${this.loginStats?.totalDaysInMonth ?? 0}`,
        icon: "mdi mdi-calendar-check",
        color: "#8145f5",
        description: "This month"
      }
    ];
  }
  loadClasses() {
    return __async(this, null, function* () {
      this.errorMessage = null;
      if (!this.learnerId) {
        this.errorMessage = this.ts.translate("Missing learner id.");
        return;
      }
      try {
        const response = yield firstValueFrom(this.guardianLearnersService.getClassesWithCoursesByLearner(this.learnerId));
        this.classesRaw = Array.isArray(response) ? response : [];
        this.classTblData = this.classesRaw.map((item, index) => __spreadProps(__spreadValues({}, item), {
          rowNumber: index + 1,
          classNameEn: item.classNameEn || item.classNameNative || "-",
          subjectNameEn: item.subjectNameEn || item.subjectNameNative || "-",
          programStageNameEn: item.programStageNameEn || item.programStageNameNative || "-",
          schoolNameEn: item.schoolNameEn || "-",
          courseCount: item.courses?.length ?? 0
        }));
      } catch (error) {
        this.errorMessage = null;
        this.showLoadError(error, "Failed to load classes.");
      }
    });
  }
  loadStats() {
    return __async(this, null, function* () {
      this.statsLoading = true;
      this.statsError = null;
      try {
        const [study, login] = yield firstValueFrom(forkJoin([
          this.guardianLearnersService.getStudyStats(this.learnerId),
          this.guardianLearnersService.getLoginStats(this.learnerId)
        ]));
        this.studyStats = study;
        this.loginStats = login;
        this.buildLast7DaysTable();
      } catch (error) {
        this.statsError = null;
        this.showLoadError(error, "Failed to load time stats.");
      } finally {
        this.statsLoading = false;
      }
    });
  }
  buildLast7DaysTable() {
    const days = this.studyStats?.last7Days ?? [];
    this.last7DaysTblData = days.map((day, index) => ({
      rowNumber: index + 1,
      date: day.date,
      studyTime: this.formatDuration(day.minutes)
    }));
  }
  loadSettings() {
    return __async(this, null, function* () {
      this.settingsLoading = true;
      this.settingsError = null;
      try {
        this.settings = yield firstValueFrom(this.guardianLearnersService.getLearnerSettings(this.learnerId));
      } catch (error) {
        this.settingsError = null;
        this.showLoadError(error, "Failed to load reminder settings.");
      } finally {
        this.settingsLoading = false;
      }
    });
  }
  showLoadError(error, fallback) {
    this.toastr.error(getHttpErrorMessage(error, this.ts.translate(fallback)), "", {
      positionClass: "toast-top-right"
    });
  }
  trackMetricCard(index, card) {
    return `${index}-${card.label}`;
  }
  static \u0275fac = function LearnerDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LearnerDetailComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(GuardianLearnersService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LearnerDetailComponent, selectors: [["app-learner-detail"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 73, vars: 50, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", 1, "ace-header-back-button", 3, "btnClick", "buttonText"], [3, "items"], ["class", "alert alert-danger mt-2", "role", "alert", 4, "ngIf"], [1, "metrics-grid", "mb-3"], ["class", "metric-card-wrapper", 4, "ngFor", "ngForOf", "ngForTrackBy"], [3, "header"], ["class", "card", 4, "ngIf"], [4, "ngIf"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "text-center py-5 text-muted", 4, "ngIf"], [1, "row", "g-3", "mb-4"], [1, "col-md-6"], [1, "card", "h-100"], [1, "card-header", "d-flex", "align-items-center", "gap-2"], [1, "mdi", "mdi-arm-flex", "form-section-icon"], [1, "mb-0"], [1, "card-body"], ["class", "tag-badges", 4, "ngIf"], ["class", "text-muted fs-13 py-1", 4, "ngIf"], [1, "mdi", "mdi-target", "form-section-icon"], [1, "mdi", "mdi-heart-outline", "form-section-icon"], [1, "mdi", "mdi-flag-outline", "form-section-icon"], [1, "mt-2", "mb-3", "text-muted"], [1, "mdi", "mdi-bell-outline", "me-1"], ["class", "row g-3", 4, "ngIf"], ["class", "text-center text-muted py-4 fs-14", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger", "mt-2"], [1, "metric-card-wrapper"], [1, "metric-box"], [1, "metric-info"], [1, "metric-label", "project-font"], [1, "metric-value", "project-font"], [1, "metric-description", "project-font"], [1, "metric-icon"], [1, "card"], [1, "card-header", "d-flex", "justify-content-between", "align-items-center"], ["dataKey", "classId", "tblToolbar", "v", 3, "onViewClick", "tblHeader", "tblData", "refreshData", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort"], ["buttonMainStyle", "btn btn-outline-secondary btn-sm", "buttonType", "button", 3, "btnClick", "buttonText"], ["dataKey", "courseId", 3, "tblHeader", "tblData", "rows", "paginator", "canExport", "enableColumnSort", "caseInsensitiveSort"], ["role", "alert", 1, "alert", "alert-danger"], [1, "text-center", "py-5", "text-muted"], ["role", "status", 1, "spinner-border", "spinner-border-sm", "text-primary", "me-2"], [1, "card", "mb-4"], [1, "mdi", "mdi-chart-line", "form-section-icon"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-1"], [1, "text-muted", "fs-13"], [1, "fw-semibold", "fs-13"], [1, "progress", 2, "height", "8px", "border-radius", "4px"], [1, "progress-bar", "bg-primary"], [1, "mdi", "mdi-history", "form-section-icon"], ["dataKey", "date", 3, "tblHeader", "tblData", "rows", "paginator", "canExport", "enableColumnSort", "caseInsensitiveSort"], [1, "text-center", "text-muted", "py-4", "fs-14"], [1, "tag-badges"], ["class", "tag-badge tag-badge--success", 4, "ngFor", "ngForOf"], [1, "tag-badge", "tag-badge--success"], [1, "text-muted", "fs-13", "py-1"], ["class", "tag-badge tag-badge--warning", 4, "ngFor", "ngForOf"], [1, "tag-badge", "tag-badge--warning"], ["class", "tag-badge tag-badge--info", 4, "ngFor", "ngForOf"], [1, "tag-badge", "tag-badge--info"], ["class", "tag-badge tag-badge--primary", 4, "ngFor", "ngForOf"], [1, "tag-badge", "tag-badge--primary"], [1, "row", "g-3"], [1, "mdi", "mdi-weather-night", "form-section-icon"], [1, "ms-auto", "badge"], ["class", "d-flex justify-content-between align-items-center py-1", 4, "ngIf"], [1, "mdi", "mdi-coffee-outline", "form-section-icon"], [1, "d-flex", "justify-content-between", "align-items-center", "py-1"], [1, "fw-semibold", "fs-14"]], template: function LearnerDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 7)(10, "app-button", 8);
      \u0275\u0275listener("btnClick", function LearnerDetailComponent_Template_app_button_btnClick_10_listener() {
        return ctx.goBack();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(11, "app-breadcrumb", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(12, LearnerDetailComponent_div_12_Template, 2, 1, "div", 10);
      \u0275\u0275elementStart(13, "div", 11);
      \u0275\u0275template(14, LearnerDetailComponent_div_14_Template, 13, 11, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "app-tab-view")(16, "app-tab-panel", 13);
      \u0275\u0275template(17, LearnerDetailComponent_div_17_Template, 6, 12, "div", 14)(18, LearnerDetailComponent_div_18_Template, 8, 12, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "app-tab-panel", 13);
      \u0275\u0275template(20, LearnerDetailComponent_div_20_Template, 2, 1, "div", 16)(21, LearnerDetailComponent_div_21_Template, 4, 3, "div", 17)(22, LearnerDetailComponent_div_22_Template, 19, 16, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "app-tab-panel", 13)(24, "div", 18)(25, "div", 19)(26, "div", 20)(27, "div", 21);
      \u0275\u0275element(28, "i", 22);
      \u0275\u0275elementStart(29, "h6", 23);
      \u0275\u0275text(30);
      \u0275\u0275pipe(31, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 24);
      \u0275\u0275template(33, LearnerDetailComponent_div_33_Template, 2, 1, "div", 25)(34, LearnerDetailComponent_div_34_Template, 3, 3, "div", 26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 19)(36, "div", 20)(37, "div", 21);
      \u0275\u0275element(38, "i", 27);
      \u0275\u0275elementStart(39, "h6", 23);
      \u0275\u0275text(40);
      \u0275\u0275pipe(41, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div", 24);
      \u0275\u0275template(43, LearnerDetailComponent_div_43_Template, 2, 1, "div", 25)(44, LearnerDetailComponent_div_44_Template, 3, 3, "div", 26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "div", 19)(46, "div", 20)(47, "div", 21);
      \u0275\u0275element(48, "i", 28);
      \u0275\u0275elementStart(49, "h6", 23);
      \u0275\u0275text(50);
      \u0275\u0275pipe(51, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "div", 24);
      \u0275\u0275template(53, LearnerDetailComponent_div_53_Template, 2, 1, "div", 25)(54, LearnerDetailComponent_div_54_Template, 3, 3, "div", 26);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "div", 19)(56, "div", 20)(57, "div", 21);
      \u0275\u0275element(58, "i", 29);
      \u0275\u0275elementStart(59, "h6", 23);
      \u0275\u0275text(60);
      \u0275\u0275pipe(61, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(62, "div", 24);
      \u0275\u0275template(63, LearnerDetailComponent_div_63_Template, 2, 1, "div", 25)(64, LearnerDetailComponent_div_64_Template, 3, 3, "div", 26);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(65, "h6", 30);
      \u0275\u0275element(66, "i", 31);
      \u0275\u0275text(67);
      \u0275\u0275pipe(68, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275template(69, LearnerDetailComponent_div_69_Template, 2, 1, "div", 16)(70, LearnerDetailComponent_div_70_Template, 4, 3, "div", 17)(71, LearnerDetailComponent_div_71_Template, 29, 28, "div", 32)(72, LearnerDetailComponent_div_72_Template, 3, 3, "div", 33);
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 31, "My Children"));
      \u0275\u0275advance(3);
      \u0275\u0275property("buttonText", ctx.ts.translate("Back to Children"));
      \u0275\u0275advance();
      \u0275\u0275property("items", \u0275\u0275pureFunction2(47, _c2, \u0275\u0275pureFunction1(43, _c02, ctx.ts.translate("My Children")), \u0275\u0275pureFunction1(45, _c12, ctx.learnerName || ctx.learnerId)));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.metricCards)("ngForTrackBy", ctx.trackMetricCard);
      \u0275\u0275advance(2);
      \u0275\u0275property("header", ctx.ts.translate("Classes"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.selectedClass);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedClass);
      \u0275\u0275advance();
      \u0275\u0275property("header", ctx.ts.translate("Time Stats"));
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.statsError);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.statsLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.statsLoading);
      \u0275\u0275advance();
      \u0275\u0275property("header", ctx.ts.translate("Profile & Settings"));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 33, "Strengths"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.learnerStrengths.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.learnerStrengths.length === 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(41, 35, "Areas to Improve"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.learnerWeaknesses.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.learnerWeaknesses.length === 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(51, 37, "Interests"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.learnerInterests.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.learnerInterests.length === 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(61, 39, "Goals"));
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.learnerGoals.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.learnerGoals.length === 0);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(68, 41, "Reminder Settings"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.settingsError);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.settingsLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.settingsLoading && ctx.settings);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.settingsLoading && !ctx.settings && !ctx.settingsError);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, AceTranslatePipe, BreadcrumbComponent, ButtonComponent, Tablev2Component, TabViewComponent, TabPanelComponent], styles: ['\n\n.metrics-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  width: 100%;\n}\n.metric-card-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n}\n.metric-box[_ngcontent-%COMP%] {\n  min-height: 120px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  padding: 0 20px;\n  border-radius: 5px;\n  background-color: #fff;\n  box-shadow: 3px 3px 3px rgba(15, 23, 42, 0.06);\n  border: 1px solid #eef2f7;\n}\n.metric-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n  min-width: 0;\n}\n.metric-label[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 700;\n  line-height: normal;\n  color: #222;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.metric-value[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  font-weight: 400;\n  line-height: 18px;\n  color: #333fff;\n  font-feature-settings:\n    "ss01" on,\n    "cv01" on,\n    "cv11" on;\n}\n.metric-description[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 400;\n  line-height: 14px;\n  color: #666666;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.metric-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0;\n  border-radius: 5px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n.metric-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #fff;\n}\n@media (max-width: 991px) {\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 575px) {\n  .metrics-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .metric-box[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n}\n.tag-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.tag-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 5px 12px;\n  background: var(--primary-light, #33f);\n  color: #fff;\n  border-radius: 20px;\n  font-size: 12px;\n  font-weight: 500;\n}\n.tag-badge--success[_ngcontent-%COMP%] {\n  background: #1bc47d;\n}\n.tag-badge--warning[_ngcontent-%COMP%] {\n  background: #f97316;\n}\n.tag-badge--info[_ngcontent-%COMP%] {\n  background: #3333ff;\n}\n.tag-badge--primary[_ngcontent-%COMP%] {\n  background: #8145f5;\n}\n.form-section-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: #3333ff;\n  line-height: 1;\n}\n[_nghost-%COMP%]     app-tablev2 .table-responsive.box-color.mb-3.relative {\n  margin-bottom: 0 !important;\n}\n[_nghost-%COMP%]     app-tablev2 .table-responsive.box-color {\n  border-top: 0 !important;\n  border-radius: 0 !important;\n  border: none !important;\n}\n/*# sourceMappingURL=learner-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LearnerDetailComponent, { className: "LearnerDetailComponent", filePath: "src/app/layouts/learner-management/learner-detail/learner-detail.component.ts", lineNumber: 24 });
})();

// src/app/layouts/learner-management/learner-management-routing.module.ts
var routes = [
  { path: "", redirectTo: "learners", pathMatch: "full" },
  { path: "learners", component: LearnersComponent },
  { path: "learners/:id", component: LearnerDetailComponent }
];
var LearnerManagementRoutingModule = class _LearnerManagementRoutingModule {
  static \u0275fac = function LearnerManagementRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LearnerManagementRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LearnerManagementRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/layouts/learner-management/learner-management.module.ts
var LearnerManagementModule = class _LearnerManagementModule {
  static \u0275fac = function LearnerManagementModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LearnerManagementModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _LearnerManagementModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, LearnerManagementRoutingModule] });
};
export {
  LearnerManagementModule
};
//# sourceMappingURL=chunk-7OFTBZ2E.js.map
