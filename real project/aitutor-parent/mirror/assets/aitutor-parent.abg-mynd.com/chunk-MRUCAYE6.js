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
  ChangeDetectorRef,
  CommonModule,
  DialogContainerComponent,
  FormControl,
  FormGroup,
  FormGroupDirective,
  HttpClient,
  HttpHeaders,
  InputComponent,
  NgControlStatusGroup,
  NgIf,
  ReactiveFormsModule,
  RouterModule,
  Tablev2Component,
  ToastrService,
  TranslationService,
  Validators,
  firstValueFrom,
  map,
  ɵNgNoValidate,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// src/app/layouts/generate-report-modal.component.ts
function GenerateReportModalComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage, "\n");
  }
}
var GenerateReportModalComponent = class _GenerateReportModalComponent {
  cdr;
  ts;
  learners = [];
  onGenerate = null;
  onClose = null;
  errorMessage = "";
  formSubmitted = false;
  submitting = false;
  lastAppliedLearners = null;
  wakeScheduled = false;
  learnerErrors;
  reportTypes;
  timeScopes;
  form = new FormGroup({
    learnerId: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
    reportType: new FormControl("FULL_ACADEMIC", { nonNullable: true }),
    timeScope: new FormControl("ALL_TIME", { nonNullable: true })
  });
  constructor(cdr, ts) {
    this.cdr = cdr;
    this.ts = ts;
    this.learnerErrors = { required: this.ts.translate("Learner is required.") };
    this.reportTypes = [{ value: "FULL_ACADEMIC", label: this.ts.translate("Full Academic") }];
    this.timeScopes = [{ value: "ALL_TIME", label: this.ts.translate("All Time") }];
  }
  ngDoCheck() {
    if (this.lastAppliedLearners !== this.learners) {
      this.lastAppliedLearners = this.learners;
      this.wakeInputs();
    }
  }
  submit() {
    return __async(this, null, function* () {
      this.formSubmitted = true;
      if (this.form.invalid || this.submitting || !this.onGenerate) {
        this.form.markAllAsTouched();
        return;
      }
      this.submitting = true;
      this.errorMessage = "";
      try {
        yield this.onGenerate(this.form.getRawValue().learnerId);
      } catch {
        this.errorMessage = this.ts.translate("Failed to generate child report.");
      } finally {
        this.submitting = false;
      }
    });
  }
  cancel() {
    this.onClose?.();
  }
  wakeInputs() {
    if (this.wakeScheduled)
      return;
    this.wakeScheduled = true;
    setTimeout(() => {
      this.wakeScheduled = false;
      for (const key of Object.keys(this.form.controls)) {
        const ctrl = this.form.get(key);
        if (!ctrl)
          continue;
        ctrl.setValue(ctrl.value, { emitEvent: true });
      }
      this.cdr.detectChanges();
    }, 0);
  }
  static \u0275fac = function GenerateReportModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GenerateReportModalComponent)(\u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GenerateReportModalComponent, selectors: [["app-generate-report-modal"]], inputs: { learners: "learners", onGenerate: "onGenerate", onClose: "onClose" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 18, vars: 26, consts: [["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body"], [1, "row"], [1, "col-md-12"], ["inputType", "dropdown", "parentFormControl", "learnerId", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "hasLabel", "inputLabel", "inputPlaceholder", "parentFormGroup", "dropdownData", "formSubmitted", "errorMessages"], [1, "col-md-6"], ["inputType", "dropdown", "parentFormControl", "reportType", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup", "dropdownData"], ["inputType", "dropdown", "parentFormControl", "timeScope", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "hasLabel", "inputLabel", "disabledInput", "parentFormGroup", "dropdownData"], [1, "d-flex", "justify-content-end", "gap-2"], ["buttonMainStyle", "btn btn-danger", "buttonType", "button", 3, "btnClick", "buttonText", "disabled"], ["buttonMainStyle", "btn btn-primary", "buttonType", "submit", 3, "buttonText", "disabled"], ["role", "alert", 1, "alert", "alert-danger"]], template: function GenerateReportModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, GenerateReportModalComponent_div_0_Template, 2, 1, "div", 0);
      \u0275\u0275elementStart(1, "form", 1);
      \u0275\u0275listener("ngSubmit", function GenerateReportModalComponent_Template_form_ngSubmit_1_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "h6", 4);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div", 7);
      \u0275\u0275element(10, "app-input", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 9);
      \u0275\u0275element(12, "app-input", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275element(14, "app-input", 11);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(15, "div", 12)(16, "app-button", 13);
      \u0275\u0275listener("btnClick", function GenerateReportModalComponent_Template_app_button_btnClick_16_listener() {
        return ctx.cancel();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(17, "app-button", 14);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 24, "Report Details"));
      \u0275\u0275advance(5);
      \u0275\u0275property("hasLabel", true)("inputLabel", ctx.ts.translate("Learner"))("inputPlaceholder", ctx.ts.translate("-- Select Learner --"))("parentFormGroup", ctx.form)("dropdownData", ctx.learners)("formSubmitted", ctx.formSubmitted)("errorMessages", ctx.learnerErrors);
      \u0275\u0275advance(2);
      \u0275\u0275property("hasLabel", true)("inputLabel", ctx.ts.translate("Report Type"))("disabledInput", true)("parentFormGroup", ctx.form)("dropdownData", ctx.reportTypes);
      \u0275\u0275advance(2);
      \u0275\u0275property("hasLabel", true)("inputLabel", ctx.ts.translate("Time Scope"))("disabledInput", true)("parentFormGroup", ctx.form)("dropdownData", ctx.timeScopes);
      \u0275\u0275advance(2);
      \u0275\u0275property("buttonText", ctx.ts.translate("Cancel"))("disabled", ctx.submitting);
      \u0275\u0275advance();
      \u0275\u0275property("buttonText", ctx.ts.translate("Generate"))("disabled", ctx.submitting || ctx.form.invalid);
    }
  }, dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatusGroup, FormGroupDirective, AceTranslatePipe, InputComponent, ButtonComponent] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GenerateReportModalComponent, { className: "GenerateReportModalComponent", filePath: "src/app/layouts/generate-report-modal.component.ts", lineNumber: 24 });
})();

// src/app/services/parent-child-reports.service.ts
var ParentChildReportsService = class _ParentChildReportsService {
  http;
  headers = new HttpHeaders({ "X-User-Role": "GUARDIAN" });
  reportsBaseUrl = environment.parentReportsBaseUrl || environment.baseUrl;
  reportEndpoint = `${this.reportsBaseUrl}${environment.endpoints.learnerManagement.parentReports}`;
  constructor(http) {
    this.http = http;
  }
  getReports() {
    return this.http.get(this.reportEndpoint, {
      headers: this.headers
    }).pipe(map((response) => this.normalizeList(response)));
  }
  createReport(learnerId) {
    return this.http.post(this.reportEndpoint, { learnerId }, { headers: this.headers }).pipe(map((response) => this.normalizeItem(response)));
  }
  downloadReport(reportId) {
    return this.http.get(`${this.reportEndpoint}/${reportId}/download`, {
      headers: this.headers,
      responseType: "blob"
    });
  }
  normalizeList(response) {
    if (Array.isArray(response)) {
      return response;
    }
    return Array.isArray(response?.data) ? response.data : [];
  }
  normalizeItem(response) {
    return response?.data ?? response;
  }
  static \u0275fac = function ParentChildReportsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParentChildReportsService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParentChildReportsService, factory: _ParentChildReportsService.\u0275fac, providedIn: "root" });
};

// src/app/layouts/child-reports.component.ts
function ChildReportsComponent_div_11_Template(rf, ctx) {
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
function ChildReportsComponent_app_dialog_container_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-dialog-container", 12);
    \u0275\u0275listener("closeEvent", function ChildReportsComponent_app_dialog_container_13_Template_app_dialog_container_closeEvent_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.closeGenerateDialog());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("component", ctx_r0.dialogComponent)("componentParams", ctx_r0.dialogParams)("isFullViewModal", true)("modalTitle", ctx_r0.modalTitle);
  }
}
var ChildReportsComponent = class _ChildReportsComponent {
  cookieService;
  guardianLearnersService;
  parentChildReportsService;
  toastr;
  ts;
  errorMessage = null;
  learners = [];
  reports = [];
  tblData = [];
  modalTitle;
  dialogComponent = null;
  dialogParams = null;
  tblHeader;
  pollingHandle = null;
  constructor(cookieService, guardianLearnersService, parentChildReportsService, toastr, ts) {
    this.cookieService = cookieService;
    this.guardianLearnersService = guardianLearnersService;
    this.parentChildReportsService = parentChildReportsService;
    this.toastr = toastr;
    this.ts = ts;
    this.modalTitle = this.ts.translate("Generate Child Report");
    this.tblHeader = [
      { fieldName: "rowNumber", displayName: "No.", actualName: "rowNumber", property: "rowNumber", canExport: true, canSort: true },
      { fieldName: "learnerName", displayName: "Learner Name", actualName: "learnerName", property: "learnerName", canExport: true, canSort: true },
      { fieldName: "dateGenerated", displayName: "Date Generated", actualName: "dateGenerated", property: "dateGenerated", canExport: true, canSort: true },
      {
        fieldName: "statusOrAction",
        displayName: "Status / Action",
        actualName: "status",
        property: "customButton",
        canExport: false,
        canSort: false,
        width: "170px",
        buttonText: (row) => this.getActionLabel(row),
        buttonDisabled: (row) => row.status !== "READY",
        buttonMainStyle: "report-action-btn",
        buttonCustomStyle: (row) => this.getButtonStyle(row),
        onClick: (row) => this.handleDownload(row)
      }
    ];
  }
  ngOnInit() {
    void this.loadInitialData();
  }
  ngOnDestroy() {
    this.stopPolling();
  }
  reloadPageData() {
    return __async(this, null, function* () {
      this.stopPolling();
      yield this.loadInitialData();
    });
  }
  refreshData = () => __async(this, null, function* () {
    yield this.loadReports();
    return this.tblData;
  });
  openGenerateDialog = () => {
    this.dialogParams = {
      learners: this.learners,
      onGenerate: (learnerId) => this.generateReport(learnerId),
      onClose: () => this.closeGenerateDialog()
    };
    this.dialogComponent = GenerateReportModalComponent;
  };
  closeGenerateDialog() {
    this.dialogComponent = null;
    this.dialogParams = null;
  }
  loadInitialData() {
    return __async(this, null, function* () {
      yield Promise.all([this.loadLearners(), this.loadReports()]);
    });
  }
  loadLearners() {
    return __async(this, null, function* () {
      const parentId = this.resolveParentId();
      try {
        const learnerPage = yield firstValueFrom(this.guardianLearnersService.getLearnersByGuardian(parentId, 0, 100, "displayNameEn,asc"));
        this.learners = (learnerPage?.content ?? []).map((learner) => ({
          value: learner.learnerId || "",
          label: learner.displayNameEn || this.composeLearnerName(learner)
        })).filter((learner) => learner.value);
      } catch {
        this.learners = [];
      }
    });
  }
  loadReports() {
    return __async(this, null, function* () {
      this.errorMessage = null;
      try {
        this.reports = yield firstValueFrom(this.parentChildReportsService.getReports());
        this.tblData = this.reports.map((report, index) => __spreadProps(__spreadValues({}, report), {
          rowNumber: index + 1,
          dateGenerated: this.formatDate(report.completedAt || report.requestedAt)
        }));
        this.togglePolling();
      } catch (error) {
        this.errorMessage = null;
        this.tblData = [];
        this.stopPolling();
        this.showLoadError(error, "Failed to load child reports.");
      }
    });
  }
  showLoadError(error, fallback) {
    this.toastr.error(getHttpErrorMessage(error, this.ts.translate(fallback)), "", {
      positionClass: "toast-top-right"
    });
  }
  generateReport(learnerId) {
    return __async(this, null, function* () {
      yield firstValueFrom(this.parentChildReportsService.createReport(learnerId));
      this.closeGenerateDialog();
      yield this.loadReports();
    });
  }
  handleDownload(row) {
    return __async(this, null, function* () {
      if (row.status !== "READY") {
        return;
      }
      const blob = yield firstValueFrom(this.parentChildReportsService.downloadReport(row.id));
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `child-report-${row.id}.pdf`;
      anchor.click();
      window.URL.revokeObjectURL(url);
    });
  }
  togglePolling() {
    const hasGeneratingRows = this.tblData.some((row) => row.status === "GENERATING");
    if (hasGeneratingRows && !this.pollingHandle) {
      this.pollingHandle = setInterval(() => {
        void this.loadReports();
      }, 1e4);
      return;
    }
    if (!hasGeneratingRows) {
      this.stopPolling();
    }
  }
  stopPolling() {
    if (this.pollingHandle) {
      clearInterval(this.pollingHandle);
      this.pollingHandle = null;
    }
  }
  getActionLabel(row) {
    if (row.status === "READY") {
      return this.ts.translate("Download PDF");
    }
    if (row.status === "FAILED") {
      return this.ts.translate("Failed");
    }
    return this.ts.translate("Generating...");
  }
  getButtonStyle(row) {
    if (row.status === "READY") {
      return { "background-color": "#3333ff", color: "#fff" };
    }
    if (row.status === "FAILED") {
      return { "background-color": "#dc3545", color: "#fff" };
    }
    return { "background-color": "#f0ad4e", color: "#fff" };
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
    return (candidates.find((value) => (value || "").trim()) || "27").trim();
  }
  formatDate(value) {
    if (!value) {
      return "-";
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return value;
    }
    return parsed.toLocaleString();
  }
  static \u0275fac = function ChildReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildReportsComponent)(\u0275\u0275directiveInject(AppCookieService), \u0275\u0275directiveInject(GuardianLearnersService), \u0275\u0275directiveInject(ParentChildReportsService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChildReportsComponent, selectors: [["app-child-reports"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 16, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["dataKey", "id", 3, "tblHeader", "tblData", "refreshData", "hasAdd", "onAddFn", "rows", "paginator", "canRefresh", "canExport", "enableColumnSort", "caseInsensitiveSort"], [3, "component", "componentParams", "isFullViewModal", "modalTitle", "closeEvent", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], [3, "closeEvent", "component", "componentParams", "isFullViewModal", "modalTitle"]], template: function ChildReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 7);
      \u0275\u0275element(10, "app-breadcrumb");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(11, ChildReportsComponent_div_11_Template, 2, 1, "div", 8);
      \u0275\u0275element(12, "app-tablev2", 9);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(13, ChildReportsComponent_app_dialog_container_13_Template, 1, 4, "app-dialog-container", 10);
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 14, "Child Reports"));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("tblHeader", ctx.tblHeader)("tblData", ctx.tblData)("refreshData", ctx.refreshData)("hasAdd", true)("onAddFn", ctx.openGenerateDialog)("rows", 10)("paginator", true)("canRefresh", true)("canExport", true)("enableColumnSort", true)("caseInsensitiveSort", true);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.dialogComponent);
    }
  }, dependencies: [CommonModule, NgIf, AceTranslatePipe, BreadcrumbComponent, Tablev2Component, DialogContainerComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n[_nghost-%COMP%]     .table-toolbar {\n  align-items: center;\n}\n[_nghost-%COMP%]     .table-toolbar .tool-add {\n  border-color: var(--ace-btn-primary, #50c878);\n}\n[_nghost-%COMP%]     .report-action-btn {\n  display: inline-block;\n  padding: 5px 14px;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: 6px;\n  border: none;\n  cursor: pointer;\n  text-align: center;\n  min-width: 120px;\n}\n[_nghost-%COMP%]     .report-action-btn:disabled {\n  cursor: default;\n  opacity: 0.85;\n}\n/*# sourceMappingURL=child-reports.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChildReportsComponent, { className: "ChildReportsComponent", filePath: "src/app/layouts/child-reports.component.ts", lineNumber: 33 });
})();

// src/app/layouts/child-reports-routing.module.ts
var routes = [
  {
    path: "",
    component: ChildReportsComponent
  }
];
var ChildReportsRoutingModule = class _ChildReportsRoutingModule {
  static \u0275fac = function ChildReportsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildReportsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChildReportsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/layouts/child-reports.module.ts
var ChildReportsModule = class _ChildReportsModule {
  static \u0275fac = function ChildReportsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChildReportsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChildReportsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, ChildReportsRoutingModule] });
};
export {
  ChildReportsModule
};
//# sourceMappingURL=chunk-MRUCAYE6.js.map
