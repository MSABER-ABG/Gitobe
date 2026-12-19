import {
  MetricItemComponent
} from "./chunk-MRUROTZA.js";
import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  BreadcrumbComponent,
  ButtonComponent,
  CaseDetailsService,
  CommonModule,
  Component,
  ConfirmDialog,
  ConfirmDialogModule,
  ConfirmationService,
  DestroyRef,
  NgForOf,
  PrimeTemplate,
  Router,
  Tablev2Component,
  ToastrService,
  ViewEncapsulation$1,
  WorkflowStatus,
  inject,
  setClassMetadata,
  signal,
  takeUntilDestroyed,
  \u0275\u0275ProvidersFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275reference,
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
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
function WorkflowListComponent_app_metric_card_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-metric-card", 15);
    \u0275\u0275listener("cardClick", function WorkflowListComponent_app_metric_card_9_Template_app_metric_card_cardClick_0_listener() {
      const kpi_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.dashBoardCount(kpi_r3.filterKey));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const kpi_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("label", kpi_r3.label)("value", kpi_r3.count)("icon", kpi_r3.icon)("severity", ctx_r3.getMetricSeverity(i_r5));
  }
}
function WorkflowListComponent_ng_template_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 18);
    \u0275\u0275listener("click", function WorkflowListComponent_ng_template_16_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      \u0275\u0275nextContext(2);
      const cd_r8 = \u0275\u0275reference(15);
      return \u0275\u0275resetView(cd_r8.reject());
    });
    \u0275\u0275text(1, " Cancel ");
    \u0275\u0275elementEnd();
  }
}
function WorkflowListComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275template(0, WorkflowListComponent_ng_template_16_Conditional_0_Template, 2, 0, "button", 16);
    \u0275\u0275elementStart(1, "button", 17);
    \u0275\u0275listener("click", function WorkflowListComponent_ng_template_16_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      \u0275\u0275nextContext();
      const cd_r8 = \u0275\u0275reference(15);
      return \u0275\u0275resetView(cd_r8.accept());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const cd_r8 = \u0275\u0275reference(15);
    \u0275\u0275conditional((cd_r8.confirmation == null ? null : cd_r8.confirmation.rejectVisible) !== false ? 0 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (cd_r8.confirmation == null ? null : cd_r8.confirmation.acceptLabel) || "Confirm", " ");
  }
}
var WorkflowListComponent = class _WorkflowListComponent {
  workflowService = inject(WorkflowService);
  router = inject(Router);
  confirmationService = inject(ConfirmationService);
  toast = inject(ToastrService);
  destroyRef = inject(DestroyRef);
  caseDetailsService = inject(CaseDetailsService);
  workflows = signal([]);
  isLoading = signal(false);
  error = signal(null);
  selectedStatus = signal(void 0);
  userOptions = [];
  rows = 5;
  totalRecords = 0;
  tableHeader = [{
    fieldName: "workflowName",
    displayName: "Workflow Name",
    actualName: "workflowName",
    property: "workflowName"
  }, {
    fieldName: "entityType",
    displayName: "Entity Type",
    actualName: "entityType",
    property: "entityType"
  }, {
    fieldName: "workflowStatus",
    displayName: "Status",
    actualName: "workflowStatus",
    property: "workflowStatus"
  }, {
    fieldName: "createdByDisplay",
    displayName: "Created By",
    actualName: "createdByDisplay",
    property: "createdByDisplay"
  }, {
    fieldName: "createdAt",
    displayName: "Created Date & Time",
    actualName: "createdAt",
    property: "createdAt"
  }, {
    fieldName: "tblAction",
    displayName: "Actions",
    actualName: "tblAction",
    property: "tblAction",
    canSort: false,
    width: "140px"
  }];
  refreshWorkflowsPrompt = () => {
    this.loadWorkflows();
    return Promise.resolve();
  };
  landingjson = [{
    label: "All",
    count: 0,
    filterKey: "ALL",
    backgroundColor: "#6254b8",
    icon: "fa-list",
    color: "white"
  }, {
    label: "Active",
    count: 0,
    filterKey: "ACTIVE",
    backgroundColor: "#3B9D47",
    icon: "fa-check",
    color: "white"
  }, {
    label: "Draft",
    count: 0,
    filterKey: "DRAFT",
    backgroundColor: "#DB9000",
    icon: "fa-file",
    color: "white"
  }, {
    label: "Inactive",
    count: 0,
    filterKey: "INACTIVE",
    backgroundColor: "#F94848",
    icon: "fa-times",
    color: "white"
  }];
  title = "Work Flow Builder";
  moduleCode = "workflow-builder";
  WorkflowStatus = WorkflowStatus;
  ngOnInit() {
    this.loadUsers();
  }
  loadUsers() {
    this.caseDetailsService.getDropdownDataUsingFieldId("CREATED_BY").pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        this.userOptions = response?.data ?? [];
        this.updateCounts();
        this.loadWorkflows();
      },
      error: () => {
        this.userOptions = [];
        this.updateCounts();
        this.loadWorkflows();
      }
    });
  }
  getUserName(userId) {
    if (!userId) {
      return "-";
    }
    const user = this.userOptions.find((option) => option.id === userId || option.identity === userId || option.value === userId || option.code === userId);
    return user ? user.value || user.fullName || `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || userId : userId;
  }
  updateCounts() {
    this.workflowService.getWorkflows().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (workflows) => {
        const list = Array.isArray(workflows) ? workflows : [];
        this.landingjson[0].count = list.length;
        this.landingjson[1].count = list.filter((w) => w.workflowStatus === WorkflowStatus.ACTIVE).length;
        this.landingjson[2].count = list.filter((w) => w.workflowStatus === WorkflowStatus.DRAFT).length;
        this.landingjson[3].count = list.filter((w) => w.workflowStatus === WorkflowStatus.INACTIVE).length;
      },
      error: (err) => console.error("WorkflowList: Failed to update counts", err)
    });
  }
  loadWorkflows() {
    this.isLoading.set(true);
    this.error.set(null);
    this.workflowService.getWorkflows(this.selectedStatus()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (workflows) => {
        const list = Array.isArray(workflows) ? workflows : [];
        this.workflows.set(list.map((workflow) => __spreadProps(__spreadValues({}, workflow), {
          createdByDisplay: this.getUserName(workflow.createdBy)
        })));
        this.totalRecords = list.length;
        if (!this.selectedStatus()) {
          this.landingjson[0].count = list.length;
          this.landingjson[1].count = list.filter((w) => w.workflowStatus === WorkflowStatus.ACTIVE).length;
          this.landingjson[2].count = list.filter((w) => w.workflowStatus === WorkflowStatus.DRAFT).length;
          this.landingjson[3].count = list.filter((w) => w.workflowStatus === WorkflowStatus.INACTIVE).length;
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.message || "Failed to load workflows");
        this.workflows.set([]);
        this.isLoading.set(false);
      }
    });
  }
  createWorkflow() {
    this.router.navigate(["/main/workflow-builder/designer"]);
  }
  editWorkflow(id, status) {
    this.router.navigate(["/main/workflow-builder/designer", id]);
  }
  viewWorkflow(id) {
    this.router.navigate(["/main/workflow-builder/designer", id], {
      queryParams: {
        mode: "view"
      }
    });
  }
  manageTriggers() {
    this.router.navigate(["/main/workflow-builder/triggers"]);
  }
  viewApprovals() {
    this.router.navigate(["/main/workflow-builder/approvals"]);
  }
  executeWorkflow(id) {
    this.router.navigate(["/main/workflow-builder/execution", id]);
  }
  deleteWorkflow(id, status) {
    if (status === WorkflowStatus.ACTIVE) {
      this.showRestrictedDialog("delete");
      return;
    }
    this.confirmationService.confirm({
      message: "Are you sure you want to delete this workflow?",
      header: "Confirm Deletion",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Delete",
      accept: () => {
        this.workflowService.deleteWorkflow(id).subscribe({
          next: () => {
            this.loadWorkflows();
            this.updateCounts();
            this.toast.success("Workflow deleted successfully");
          },
          error: (err) => {
            if (err.status === 409) {
              this.toast.warning(err.error?.message || "Workflow has active triggers");
            } else {
              this.error.set(err.message);
              this.toast.error(err.message);
            }
          }
        });
      }
    });
  }
  showRestrictedDialog(action) {
    this.confirmationService.confirm({
      message: `Workflow has active triggers, so you cannot ${action}.`,
      header: "Workflow has active triggers",
      icon: "pi pi-info-circle",
      acceptLabel: "OK",
      rejectVisible: false,
      accept: () => {
      }
    });
  }
  activateWorkflow(id) {
    this.confirmationService.confirm({
      message: "Are you sure you want to activate this workflow?",
      header: "Confirm Activation",
      icon: "pi pi-check-circle",
      acceptLabel: "Activate",
      accept: () => {
        this.workflowService.activateWorkflow(id).subscribe({
          next: () => {
            this.loadWorkflows();
            this.updateCounts();
            this.toast.success("Workflow activated successfully");
          },
          error: (err) => {
            if (err.status === 409) {
              this.toast.warning(err.error?.message || "Workflow has active triggers");
            } else {
              this.error.set(err.message);
              this.toast.error(err.message);
            }
          }
        });
      }
    });
  }
  deactivateWorkflow(id) {
    this.confirmationService.confirm({
      message: "Are you sure you want to deactivate this workflow? It will no longer be available for new executions.",
      header: "Confirm Deactivation",
      icon: "pi pi-exclamation-circle",
      acceptLabel: "Deactivate",
      accept: () => {
        this.workflowService.deactivateWorkflow(id).subscribe({
          next: () => {
            this.loadWorkflows();
            this.updateCounts();
            this.toast.success("Workflow deactivated successfully");
          },
          error: (err) => {
            if (err.status === 409) {
              this.toast.warning(err.error?.message || "Workflow has active triggers");
            } else {
              this.error.set(err.message);
              this.toast.error(err.message);
            }
          }
        });
      }
    });
  }
  filterByStatus(status) {
    this.selectedStatus.set(status);
    this.loadWorkflows();
  }
  dashBoardCount(filterKey) {
    this.filterByStatus(filterKey === "ALL" ? void 0 : filterKey);
  }
  refreshTable() {
    this.loadWorkflows();
  }
  getStatusBadgeClass(status) {
    if (!status) return "";
    const statusMap = {
      "ACTIVE": "badge-green",
      "INACTIVE": "badge-red",
      "DRAFT": "badge-yellow",
      "ARCHIVED": "badge-yellow"
    };
    return statusMap[status] || "";
  }
  getPriorityBadgeClass(version) {
    if (version > 5) return "badge-red";
    if (version > 2) return "badge-yellow";
    return "badge-green";
  }
  getPriorityLabel(version) {
    if (version > 5) return "High";
    if (version > 2) return "Medium";
    return "Low";
  }
  metricSeverities = ["primary", "success", "info", "warning", "danger", "purple"];
  getMetricSeverity(index) {
    return this.metricSeverities[index % this.metricSeverities.length];
  }
  static \u0275fac = function WorkflowListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowListComponent,
    selectors: [["app-workflow-list"]],
    standalone: true,
    features: [\u0275\u0275ProvidersFeature([ConfirmationService]), \u0275\u0275StandaloneFeature],
    decls: 17,
    vars: 11,
    consts: [["cd", ""], [1, "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "header-actions", "ace-list-actions"], [1, "section-container", "metrics-section", "mb-3"], [1, "metrics-grid"], [3, "label", "value", "icon", "severity", "cardClick", 4, "ngFor", "ngForOf"], [1, "d-flex", "gap-2", "flex-wrap", "mb-3"], ["buttonType", "button", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-bolt", "buttonText", "Manage Trigger", 3, "btnClick"], ["buttonType", "button", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-check-circle", "buttonText", "Pending Approvals", 3, "btnClick"], ["tblToolbar", "mvd", 3, "onAdd", "onViewClick", "onModifyClick", "onDeleteClick", "tblHeader", "tblData", "enableColumnSort", "hasAdd", "canRefresh", "refreshData", "totalRecords", "rows"], ["styleClass", "confirm-dialog-custom", 3, "closable"], ["pTemplate", "footer"], [3, "cardClick", "label", "value", "icon", "severity"], ["type", "button", 1, "btn", "btn-sm", "btn-secondary", "text-white", "me-2"], ["type", "button", 1, "btn", "btn-sm", "btn-success", "text-white", 3, "click"], ["type", "button", 1, "btn", "btn-sm", "btn-secondary", "text-white", "me-2", 3, "click"]],
    template: function WorkflowListComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "span", 4);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5);
        \u0275\u0275element(6, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 6)(8, "div", 7);
        \u0275\u0275template(9, WorkflowListComponent_app_metric_card_9_Template, 1, 4, "app-metric-card", 8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 9)(11, "app-button", 10);
        \u0275\u0275listener("btnClick", function WorkflowListComponent_Template_app_button_btnClick_11_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.manageTriggers());
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "app-button", 11);
        \u0275\u0275listener("btnClick", function WorkflowListComponent_Template_app_button_btnClick_12_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.viewApprovals());
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "app-tablev2", 12);
        \u0275\u0275listener("onAdd", function WorkflowListComponent_Template_app_tablev2_onAdd_13_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.createWorkflow());
        })("onViewClick", function WorkflowListComponent_Template_app_tablev2_onViewClick_13_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.viewWorkflow($event.id));
        })("onModifyClick", function WorkflowListComponent_Template_app_tablev2_onModifyClick_13_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.editWorkflow($event.id, $event.workflowStatus));
        })("onDeleteClick", function WorkflowListComponent_Template_app_tablev2_onDeleteClick_13_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.deleteWorkflow($event.id, $event.workflowStatus));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "p-confirmDialog", 13, 0);
        \u0275\u0275template(16, WorkflowListComponent_ng_template_16_Template, 3, 2, "ng-template", 14);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngForOf", ctx.landingjson);
        \u0275\u0275advance(4);
        \u0275\u0275property("tblHeader", ctx.tableHeader)("tblData", ctx.workflows())("enableColumnSort", true)("hasAdd", true)("canRefresh", true)("refreshData", ctx.refreshWorkflowsPrompt)("totalRecords", ctx.totalRecords)("rows", ctx.rows);
        \u0275\u0275advance();
        \u0275\u0275property("closable", false);
      }
    },
    dependencies: [CommonModule, NgForOf, ConfirmDialogModule, ConfirmDialog, PrimeTemplate, Tablev2Component, ButtonComponent, BreadcrumbComponent, MetricItemComponent],
    styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}app-workflow-list{display:block;padding:6px 6px 0;color:var(--ace-text-color)}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1.5rem;align-items:center}::ng-deep .p-confirm-dialog .p-dialog-footer .btn-success,::ng-deep .p-confirm-dialog .p-dialog-footer .btn-secondary{color:#fff!important}::ng-deep .p-confirm-dialog .p-dialog-footer button i{color:#fff!important}:host ::ng-deep .confirm-dialog-custom{width:450px!important}\n"],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowListComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-list",
      standalone: true,
      imports: [CommonModule, ConfirmDialogModule, Tablev2Component, ButtonComponent, BreadcrumbComponent, MetricItemComponent],
      providers: [ConfirmationService],
      encapsulation: ViewEncapsulation$1.None,
      template: `<div class="ace-list-page">\r
  <div class="user-list-header ace-list-header">\r
    <div class="bread-crumbs project-font">\r
      <span class="ace-list-title">{{ title }}</span>\r
    </div>\r
    <div class="header-actions ace-list-actions">\r
      \r
      <app-breadcrumb></app-breadcrumb>\r
    </div>\r
  </div>\r
\r
  <div class="section-container metrics-section mb-3">\r
    <div class="metrics-grid">\r
      <app-metric-card\r
          *ngFor="let kpi of landingjson; let i = index"\r
          [label]="kpi.label"\r
          [value]="kpi.count"\r
          [icon]="kpi.icon"\r
          [severity]="getMetricSeverity(i)"\r
          (cardClick)="dashBoardCount(kpi.filterKey)">\r
      </app-metric-card>\r
    </div>\r
  </div>\r
  <div class="d-flex gap-2 flex-wrap mb-3">\r
    <app-button buttonType="button" buttonStyle="withLeftIcon" buttonFontawesomeIcon="fa-bolt"\r
          buttonText="Manage Trigger" (btnClick)="manageTriggers()">\r
        </app-button>\r
    <app-button buttonType="button" buttonStyle="withLeftIcon" buttonFontawesomeIcon="fa-check-circle"\r
          buttonText="Pending Approvals" (btnClick)="viewApprovals()">\r
        </app-button>\r
  </div>\r
      \r
  <app-tablev2\r
    [tblHeader]="tableHeader"\r
    [tblData]="workflows()"\r
    tblToolbar="mvd"\r
    [enableColumnSort]="true"\r
    [hasAdd]="true"\r
    [canRefresh]="true"\r
    [refreshData]="refreshWorkflowsPrompt"\r
    [totalRecords]="totalRecords"\r
    [rows]="rows"\r
    (onAdd)="createWorkflow()"\r
    (onViewClick)="viewWorkflow($event.id)"\r
    (onModifyClick)="editWorkflow($event.id, $event.workflowStatus)"\r
    (onDeleteClick)="deleteWorkflow($event.id, $event.workflowStatus)">\r
  </app-tablev2>\r
</div>\r
\r
<p-confirmDialog #cd styleClass="confirm-dialog-custom" [closable]="false">\r
  <ng-template pTemplate="footer">\r
    @if (cd.confirmation?.rejectVisible !== false) {\r
    <button type="button" class="btn btn-sm btn-secondary text-white me-2" (click)="cd.reject()">\r
      Cancel\r
    </button>\r
    }\r
    <button type="button" class="btn btn-sm btn-success text-white" (click)="cd.accept()">\r
      {{ cd.confirmation?.acceptLabel || 'Confirm' }}\r
    </button>\r
  </ng-template>\r
</p-confirmDialog>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}app-workflow-list{display:block;padding:6px 6px 0;color:var(--ace-text-color)}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1.5rem;align-items:center}::ng-deep .p-confirm-dialog .p-dialog-footer .btn-success,::ng-deep .p-confirm-dialog .p-dialog-footer .btn-secondary{color:#fff!important}::ng-deep .p-confirm-dialog .p-dialog-footer button i{color:#fff!important}:host ::ng-deep .confirm-dialog-custom{width:450px!important}\n"]
    }]
  }], null, null);
})();
export {
  WorkflowListComponent
};
