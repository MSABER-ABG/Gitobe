import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  AceNotificationService,
  ActivatedRoute,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  Component,
  DatePipe,
  DefaultValueAccessor,
  DestroyRef,
  FormsModule,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  Router,
  computed,
  inject,
  setClassMetadata,
  signal,
  takeUntilDestroyed,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  height: "40px",
  color: "var(--danger-color, #ef4444)",
  borderColor: "var(--danger-color, #ef4444)"
});
var _c1 = () => ({
  height: "40px"
});
function WorkflowApprovalDetailComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "p");
    \u0275\u0275text(2, "Loading approval details...");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowApprovalDetailComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "h2");
    \u0275\u0275text(2, "Approval Request Not Found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "This request may already have been processed or is no longer available.");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowApprovalDetailComponent_div_8_div_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1, " No submitted field payload is available for this request. ");
    \u0275\u0275elementEnd();
  }
}
function WorkflowApprovalDetailComponent_div_8_div_58_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "pre");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r2.field);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r2.value);
  }
}
function WorkflowApprovalDetailComponent_div_8_div_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "div", 29)(2, "span");
    \u0275\u0275text(3, "Field");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Value");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, WorkflowApprovalDetailComponent_div_8_div_58_div_6_Template, 5, 2, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approvalRequest_r3 = \u0275\u0275nextContext().ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r3.getPayloadRows(approvalRequest_r3));
  }
}
function WorkflowApprovalDetailComponent_div_8_div_59_p_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approvalRequest_r3 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(approvalRequest_r3.decisionRemarks);
  }
}
function WorkflowApprovalDetailComponent_div_8_div_59_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approvalRequest_r3 = \u0275\u0275nextContext(2).ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(approvalRequest_r3.processingError);
  }
}
function WorkflowApprovalDetailComponent_div_8_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "span", 33);
    \u0275\u0275text(2, "Previous Details");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, WorkflowApprovalDetailComponent_div_8_div_59_p_3_Template, 2, 1, "p", 34)(4, WorkflowApprovalDetailComponent_div_8_div_59_p_4_Template, 2, 1, "p", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approvalRequest_r3 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", approvalRequest_r3.decisionRemarks);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", approvalRequest_r3.processingError);
  }
}
function WorkflowApprovalDetailComponent_div_8_div_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275elementEnd();
  }
}
function WorkflowApprovalDetailComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11)(2, "div")(3, "span", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 13)(10, "div", 14)(11, "span");
    \u0275\u0275text(12, "Action");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "strong");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 14)(16, "span");
    \u0275\u0275text(17, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "strong");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 14)(21, "span");
    \u0275\u0275text(22, "Request Sent By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "strong");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 14)(26, "span");
    \u0275\u0275text(27, "Request Identity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "strong");
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 14)(31, "span");
    \u0275\u0275text(32, "Created At");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "strong");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 14)(37, "span");
    \u0275\u0275text(38, "Workflow Instance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "strong");
    \u0275\u0275text(40);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 14)(42, "span");
    \u0275\u0275text(43, "Reference Entity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "strong");
    \u0275\u0275text(45);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "div", 14)(47, "span");
    \u0275\u0275text(48, "Result Entity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "strong");
    \u0275\u0275text(50);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "div", 15)(52, "div", 16)(53, "h3");
    \u0275\u0275text(54, "Submitted Fields");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "span");
    \u0275\u0275text(56);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(57, WorkflowApprovalDetailComponent_div_8_div_57_Template, 2, 0, "div", 17)(58, WorkflowApprovalDetailComponent_div_8_div_58_Template, 7, 1, "div", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(59, WorkflowApprovalDetailComponent_div_8_div_59_Template, 5, 2, "div", 19);
    \u0275\u0275elementStart(60, "div", 20)(61, "label", 21);
    \u0275\u0275text(62, "Checker Comments");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "textarea", 22);
    \u0275\u0275listener("ngModelChange", function WorkflowApprovalDetailComponent_div_8_Template_textarea_ngModelChange_63_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.comment.set($event));
    });
    \u0275\u0275text(64, "      ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(65, "div", 23)(66, "app-button", 24);
    \u0275\u0275listener("btnClick", function WorkflowApprovalDetailComponent_div_8_Template_app_button_btnClick_66_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.submitDecision(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(67, "app-button", 25);
    \u0275\u0275listener("btnClick", function WorkflowApprovalDetailComponent_div_8_Template_app_button_btnClick_67_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.submitDecision(true));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(68, WorkflowApprovalDetailComponent_div_8_div_68_Template, 2, 0, "div", 26);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const approvalRequest_r3 = ctx.ngIf;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", ctx_r3.getEntityTypeLabel(approvalRequest_r3), " Approval Details");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.getApprovalTitle(approvalRequest_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(approvalRequest_r3.summaryDescription || "Review all submitted values before approving or rejecting.");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(approvalRequest_r3.actionType);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(approvalRequest_r3.status);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(approvalRequest_r3.makerUserName || approvalRequest_r3.makerUserIdentity);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(approvalRequest_r3.requestIdentity);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(35, 23, approvalRequest_r3.createdAt, "medium"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(approvalRequest_r3.workflowInstanceId || "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(approvalRequest_r3.referenceEntityId || "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(approvalRequest_r3.resultEntityId || "-");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r3.getPayloadRows(approvalRequest_r3).length, " fields");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.getPayloadRows(approvalRequest_r3).length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.getPayloadRows(approvalRequest_r3).length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", approvalRequest_r3.decisionRemarks || approvalRequest_r3.processingError);
    \u0275\u0275advance(2);
    \u0275\u0275property("for", "comment-" + approvalRequest_r3.id);
    \u0275\u0275advance(2);
    \u0275\u0275property("id", "comment-" + approvalRequest_r3.id)("ngModel", ctx_r3.comment());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r3.isProcessing())("buttonCustomStyle", \u0275\u0275pureFunction0(26, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.isProcessing())("buttonCustomStyle", \u0275\u0275pureFunction0(27, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.isProcessing());
  }
}
var WorkflowApprovalDetailComponent = class _WorkflowApprovalDetailComponent {
  workflowService = inject(WorkflowService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  destroyRef = inject(DestroyRef);
  aceNotification = inject(AceNotificationService);
  requestId = computed(() => Number(this.route.snapshot.paramMap.get("id")));
  request = signal(null);
  isLoading = signal(false);
  isProcessing = signal(false);
  comment = signal("");
  constructor() {
    this.loadRequest();
  }
  loadRequest() {
    const requestId = this.requestId();
    if (!Number.isFinite(requestId) || requestId <= 0) {
      this.aceNotification.error("Invalid workflow approval request.");
      void this.router.navigate(["/main/workflow-builder/approvals"]);
      return;
    }
    this.isLoading.set(true);
    this.workflowService.getPendingBusinessApprovals().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (requests) => {
        const request = requests.find((item) => item.id === requestId) ?? null;
        this.request.set(request);
        this.isLoading.set(false);
        if (!request) {
          this.aceNotification.warning("This workflow approval request is no longer available.");
        }
      },
      error: (err) => {
        console.error("Failed to load approval request:", err);
        this.isLoading.set(false);
        this.aceNotification.error("Could not load workflow approval details.");
      }
    });
  }
  backToList() {
    void this.router.navigate(["/main/workflow-builder/approvals"]);
  }
  submitDecision(approved) {
    const request = this.request();
    if (!request) {
      return;
    }
    this.isProcessing.set(true);
    const request$ = approved ? this.workflowService.approveBusinessRequest(request.id, this.comment()) : this.workflowService.rejectBusinessRequest(request.id, this.comment());
    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.aceNotification.success(`Request #${request.id} has been ${approved ? "approved" : "rejected"}.`);
        this.isProcessing.set(false);
        this.backToList();
      },
      error: (err) => {
        console.error("Approval submission failed:", err);
        this.isProcessing.set(false);
        this.aceNotification.error("Failed to submit decision: " + err.message);
      }
    });
  }
  getEntityTypeLabel(request) {
    return request.entityType || "General Workflow";
  }
  getApprovalTitle(request) {
    return request.summaryTitle || request.screenKey || `Request #${request.id}`;
  }
  getPayloadRows(request) {
    if (!request?.payload) {
      return [];
    }
    return Object.entries(request.payload).map(([field, value]) => ({
      field: this.toLabel(field),
      value: this.formatValue(value)
    }));
  }
  toLabel(value) {
    if (!value) {
      return "-";
    }
    return value.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
  }
  formatValue(value) {
    if (value === null || value === void 0 || value === "") {
      return "-";
    }
    if (typeof value === "object") {
      return JSON.stringify(value, null, 2);
    }
    return String(value);
  }
  static \u0275fac = function WorkflowApprovalDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowApprovalDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowApprovalDetailComponent,
    selectors: [["app-workflow-approval-detail"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 9,
    vars: 3,
    consts: [[1, "ace-list-page"], [1, "ace-page-actions", "workflow-approval-detail-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["class", "section-container workflow-approval-loading", 4, "ngIf"], ["class", "section-container workflow-approval-empty", 4, "ngIf"], ["class", "section-container approval-details-panel", 4, "ngIf"], [1, "section-container", "workflow-approval-loading"], [1, "section-container", "workflow-approval-empty"], [1, "section-container", "approval-details-panel"], [1, "details-header"], [1, "details-kicker"], [1, "details-grid"], [1, "details-item"], [1, "payload-section"], [1, "payload-title"], ["class", "payload-empty", 4, "ngIf"], ["class", "payload-table", 4, "ngIf"], ["class", "approval-existing-comment", 4, "ngIf"], [1, "approval-comment-area"], [1, "approval-info-label", 3, "for"], ["rows", "3", "placeholder", "Add your comments here...", 1, "form-control", 3, "ngModelChange", "id", "ngModel"], [1, "approval-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reject", 3, "btnClick", "disabled", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Approve", 3, "btnClick", "disabled", "buttonCustomStyle"], ["class", "approval-panel-overlay", 4, "ngIf"], [1, "payload-empty"], [1, "payload-table"], [1, "payload-row", "payload-row--header"], ["class", "payload-row", 4, "ngFor", "ngForOf"], [1, "payload-row"], [1, "approval-existing-comment"], [1, "approval-info-label"], [4, "ngIf"], [1, "approval-panel-overlay"], [1, "fa-solid", "fa-spinner", "fa-spin"]],
    template: function WorkflowApprovalDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3);
        \u0275\u0275listener("btnClick", function WorkflowApprovalDetailComponent_Template_app_button_btnClick_3_listener() {
          return ctx.backToList();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 4);
        \u0275\u0275element(5, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, WorkflowApprovalDetailComponent_div_6_Template, 3, 0, "div", 5)(7, WorkflowApprovalDetailComponent_div_7_Template, 5, 0, "div", 6)(8, WorkflowApprovalDetailComponent_div_8_Template, 69, 28, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.isLoading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading() && !ctx.request());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.request());
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, DatePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ButtonComponent, BreadcrumbComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.workflow-approval-detail-actions[_ngcontent-%COMP%]{align-items:center;margin-bottom:1rem}.workflow-approval-loading[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]{padding:2rem;text-align:center}.workflow-approval-loading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-bottom:.5rem;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.workflow-approval-loading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .workflow-approval-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--ace-text-color, #64748b);font-size:14px}.approval-details-panel[_ngcontent-%COMP%]{position:relative;padding:1.25rem;border-left:4px solid var(--color-primary, #3333ff)}.details-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--ace-card-border, #e3e7ef)}.details-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.2rem 0;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.details-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--ace-text-color, #64748b);font-size:13px}.details-kicker[_ngcontent-%COMP%]{color:var(--color-primary, #3333ff);display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.details-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:1rem 0}.details-item[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc);border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;padding:.75rem;min-width:0}.details-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;color:var(--ace-text-color, #94a3b8);font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:.25rem;text-transform:uppercase}.details-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);display:block;font-size:13px;overflow-wrap:anywhere}.payload-section[_ngcontent-%COMP%]{margin-top:1rem}.payload-title[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}.payload-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:700;color:var(--ace-title-color, #3e556e)}.payload-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-text-color, #64748b);font-size:12px}.payload-empty[_ngcontent-%COMP%]{border:1px dashed var(--ace-card-border, #dce3ef);border-radius:10px;color:var(--ace-text-color, #64748b);padding:1rem}.payload-table[_ngcontent-%COMP%]{border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;overflow:hidden}.payload-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(180px,.35fr) minmax(0,1fr);border-top:1px solid var(--ace-card-border, #e3e7ef)}.payload-row[_ngcontent-%COMP%]:first-child{border-top:0}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;padding:.7rem .85rem;font-size:13px}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-weight:700;background:#3333ff06}.payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.payload-row--header[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc)}.payload-row--header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background:transparent;color:var(--ace-text-color, #64748b);font-size:11px;letter-spacing:.05em;text-transform:uppercase}.approval-existing-comment[_ngcontent-%COMP%]{margin-top:1rem;padding:.75rem 1rem;background:#3333ff0a;border:1px solid rgba(51,51,255,.12);border-radius:8px}.approval-existing-comment[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:.875rem;color:var(--ace-title-color, #3e556e)}.approval-info-label[_ngcontent-%COMP%]{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ace-text-color, #94a3b8);font-weight:700;margin-bottom:.35rem}.approval-comment-area[_ngcontent-%COMP%]{margin-top:1rem}.approval-comment-area[_ngcontent-%COMP%]   textarea.form-control[_ngcontent-%COMP%]{resize:vertical;font-size:.875rem}.approval-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:.75rem;padding-top:1rem}.approval-panel-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;background:#ffffffa6;backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;z-index:10;font-size:1.5rem;color:var(--color-primary, #3333ff)}@media (max-width: 992px){.details-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.payload-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowApprovalDetailComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-approval-detail",
      standalone: true,
      imports: [CommonModule, FormsModule, ButtonComponent, BreadcrumbComponent],
      template: `<div class="ace-list-page">\r
  <div class="ace-page-actions workflow-approval-detail-actions">\r
    <div class="ace-page-actions__left">\r
      <app-button\r
        buttonType="button"\r
        buttonMainStyle="normal-btn-border"\r
        buttonStyle="withLeftIcon"\r
        buttonFontawesomeIcon="fa-arrow-left"\r
        buttonText="Back to List"\r
        (btnClick)="backToList()">\r
      </app-button>\r
    </div>\r
\r
    <div class="ace-page-actions__right">\r
      <app-breadcrumb></app-breadcrumb>\r
    </div>\r
  </div>\r
\r
  <div *ngIf="isLoading()" class="section-container workflow-approval-loading">\r
    <p>Loading approval details...</p>\r
  </div>\r
\r
  <div *ngIf="!isLoading() && !request()" class="section-container workflow-approval-empty">\r
    <h2>Approval Request Not Found</h2>\r
    <p>This request may already have been processed or is no longer available.</p>\r
  </div>\r
\r
  <div *ngIf="!isLoading() && request() as approvalRequest" class="section-container approval-details-panel">\r
    <div class="details-header">\r
      <div>\r
        <span class="details-kicker">{{ getEntityTypeLabel(approvalRequest) }} Approval Details</span>\r
        <h2>{{ getApprovalTitle(approvalRequest) }}</h2>\r
        <p>{{ approvalRequest.summaryDescription || 'Review all submitted values before approving or rejecting.' }}</p>\r
      </div>\r
    </div>\r
\r
    <div class="details-grid">\r
      <div class="details-item">\r
        <span>Action</span>\r
        <strong>{{ approvalRequest.actionType }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Status</span>\r
        <strong>{{ approvalRequest.status }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Request Sent By</span>\r
        <strong>{{ approvalRequest.makerUserName || approvalRequest.makerUserIdentity }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Request Identity</span>\r
        <strong>{{ approvalRequest.requestIdentity }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Created At</span>\r
        <strong>{{ approvalRequest.createdAt | date:'medium' }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Workflow Instance</span>\r
        <strong>{{ approvalRequest.workflowInstanceId || '-' }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Reference Entity</span>\r
        <strong>{{ approvalRequest.referenceEntityId || '-' }}</strong>\r
      </div>\r
      <div class="details-item">\r
        <span>Result Entity</span>\r
        <strong>{{ approvalRequest.resultEntityId || '-' }}</strong>\r
      </div>\r
    </div>\r
\r
    <div class="payload-section">\r
      <div class="payload-title">\r
        <h3>Submitted Fields</h3>\r
        <span>{{ getPayloadRows(approvalRequest).length }} fields</span>\r
      </div>\r
\r
      <div *ngIf="getPayloadRows(approvalRequest).length === 0" class="payload-empty">\r
        No submitted field payload is available for this request.\r
      </div>\r
\r
      <div *ngIf="getPayloadRows(approvalRequest).length > 0" class="payload-table">\r
        <div class="payload-row payload-row--header">\r
          <span>Field</span>\r
          <span>Value</span>\r
        </div>\r
        <div *ngFor="let row of getPayloadRows(approvalRequest)" class="payload-row">\r
          <span>{{ row.field }}</span>\r
          <pre>{{ row.value }}</pre>\r
        </div>\r
      </div>\r
    </div>\r
\r
    <div *ngIf="approvalRequest.decisionRemarks || approvalRequest.processingError" class="approval-existing-comment">\r
      <span class="approval-info-label">Previous Details</span>\r
      <p *ngIf="approvalRequest.decisionRemarks">{{ approvalRequest.decisionRemarks }}</p>\r
      <p *ngIf="approvalRequest.processingError">{{ approvalRequest.processingError }}</p>\r
    </div>\r
\r
    <div class="approval-comment-area">\r
      <label class="approval-info-label" [for]="'comment-' + approvalRequest.id">Checker Comments</label>\r
      <textarea\r
        class="form-control"\r
        [id]="'comment-' + approvalRequest.id"\r
        rows="3"\r
        placeholder="Add your comments here..."\r
        [ngModel]="comment()"\r
        (ngModelChange)="comment.set($event)">\r
      </textarea>\r
    </div>\r
\r
    <div class="approval-actions">\r
      <app-button\r
        buttonType="button"\r
        buttonMainStyle="normal-btn-border"\r
        buttonText="Reject"\r
        [disabled]="isProcessing()"\r
        [buttonCustomStyle]="{ height: '40px', color: 'var(--danger-color, #ef4444)', borderColor: 'var(--danger-color, #ef4444)' }"\r
        (btnClick)="submitDecision(false)">\r
      </app-button>\r
      <app-button\r
        buttonType="button"\r
        buttonText="Approve"\r
        [disabled]="isProcessing()"\r
        [buttonCustomStyle]="{ height: '40px' }"\r
        (btnClick)="submitDecision(true)">\r
      </app-button>\r
    </div>\r
\r
    <div *ngIf="isProcessing()" class="approval-panel-overlay">\r
      <i class="fa-solid fa-spinner fa-spin"></i>\r
    </div>\r
  </div>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.workflow-approval-detail-actions{align-items:center;margin-bottom:1rem}.workflow-approval-loading,.workflow-approval-empty{padding:2rem;text-align:center}.workflow-approval-loading h2,.workflow-approval-empty h2{margin-bottom:.5rem;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.workflow-approval-loading p,.workflow-approval-empty p{margin:0;color:var(--ace-text-color, #64748b);font-size:14px}.approval-details-panel{position:relative;padding:1.25rem;border-left:4px solid var(--color-primary, #3333ff)}.details-header{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--ace-card-border, #e3e7ef)}.details-header h2{margin:.2rem 0;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.details-header p{margin:0;color:var(--ace-text-color, #64748b);font-size:13px}.details-kicker{color:var(--color-primary, #3333ff);display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.details-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:1rem 0}.details-item{background:var(--bs-tertiary-bg, #f8f9fc);border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;padding:.75rem;min-width:0}.details-item span{display:block;color:var(--ace-text-color, #94a3b8);font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:.25rem;text-transform:uppercase}.details-item strong{color:var(--ace-title-color, #3e556e);display:block;font-size:13px;overflow-wrap:anywhere}.payload-section{margin-top:1rem}.payload-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}.payload-title h3{margin:0;font-size:1rem;font-weight:700;color:var(--ace-title-color, #3e556e)}.payload-title span{color:var(--ace-text-color, #64748b);font-size:12px}.payload-empty{border:1px dashed var(--ace-card-border, #dce3ef);border-radius:10px;color:var(--ace-text-color, #64748b);padding:1rem}.payload-table{border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;overflow:hidden}.payload-row{display:grid;grid-template-columns:minmax(180px,.35fr) minmax(0,1fr);border-top:1px solid var(--ace-card-border, #e3e7ef)}.payload-row:first-child{border-top:0}.payload-row span,.payload-row pre{margin:0;padding:.7rem .85rem;font-size:13px}.payload-row span{color:var(--ace-title-color, #3e556e);font-weight:700;background:#3333ff06}.payload-row pre{color:var(--ace-title-color, #3e556e);font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.payload-row--header{background:var(--bs-tertiary-bg, #f8f9fc)}.payload-row--header span{background:transparent;color:var(--ace-text-color, #64748b);font-size:11px;letter-spacing:.05em;text-transform:uppercase}.approval-existing-comment{margin-top:1rem;padding:.75rem 1rem;background:#3333ff0a;border:1px solid rgba(51,51,255,.12);border-radius:8px}.approval-existing-comment p{margin:.25rem 0 0;font-size:.875rem;color:var(--ace-title-color, #3e556e)}.approval-info-label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ace-text-color, #94a3b8);font-weight:700;margin-bottom:.35rem}.approval-comment-area{margin-top:1rem}.approval-comment-area textarea.form-control{resize:vertical;font-size:.875rem}.approval-actions{display:flex;justify-content:flex-end;gap:.75rem;padding-top:1rem}.approval-panel-overlay{position:absolute;inset:0;background:#ffffffa6;backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;z-index:10;font-size:1.5rem;color:var(--color-primary, #3333ff)}@media (max-width: 992px){.details-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.payload-row{grid-template-columns:1fr}}\n"]
    }]
  }], () => [], null);
})();
export {
  WorkflowApprovalDetailComponent
};
