import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  AceNotificationService,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  Component,
  DestroyRef,
  FormsModule,
  NgIf,
  Router,
  Tablev2Component,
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
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  height: "36px",
  padding: "6px 16px"
});
function WorkflowApprovalListComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 10);
    \u0275\u0275element(2, "i", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "All Caught Up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "You have no pending approval requests at this time.");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowApprovalListComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "app-tablev2", 13);
    \u0275\u0275listener("onViewClick", function WorkflowApprovalListComponent_div_11_Template_app_tablev2_onViewClick_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.viewApproval($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("tblHeader", ctx_r1.tableHeader)("tblData", ctx_r1.approvalRows())("loading", ctx_r1.isLoading())("canRefresh", true)("refreshData", ctx_r1.refreshApprovalsPrompt)("enableColumnSort", true);
  }
}
var WorkflowApprovalListComponent = class _WorkflowApprovalListComponent {
  workflowService = inject(WorkflowService);
  destroyRef = inject(DestroyRef);
  aceNotification = inject(AceNotificationService);
  router = inject(Router);
  approvals = signal([]);
  approvalRows = signal([]);
  isLoading = signal(false);
  processingIds = signal(/* @__PURE__ */ new Set());
  tableHeader = [{
    fieldName: "summaryTitle",
    displayName: "Request",
    actualName: "summaryTitle",
    property: "summaryTitle"
  }, {
    fieldName: "entityTypeLabel",
    displayName: "Entity",
    actualName: "entityTypeLabel",
    property: "entityTypeLabel"
  }, {
    fieldName: "actionTypeLabel",
    displayName: "Action",
    actualName: "actionTypeLabel",
    property: "actionTypeLabel"
  }, {
    fieldName: "statusLabel",
    displayName: "Status",
    actualName: "statusLabel",
    property: "statusLabel"
  }, {
    fieldName: "makerDisplay",
    displayName: "Request Sent By",
    actualName: "makerDisplay",
    property: "makerDisplay"
  }, {
    fieldName: "createdAtLabel",
    displayName: "Created At",
    actualName: "createdAtLabel",
    property: "createdAtLabel"
  }, {
    fieldName: "tblAction",
    displayName: "Actions",
    actualName: "tblAction",
    property: "tblAction",
    canSort: false,
    width: "110px"
  }];
  refreshApprovalsPrompt = () => {
    this.loadApprovals();
    return Promise.resolve();
  };
  ngOnInit() {
    this.loadApprovals();
  }
  loadApprovals() {
    this.isLoading.set(true);
    this.workflowService.getPendingBusinessApprovals().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (list) => {
        this.approvals.set(list);
        this.approvalRows.set(list.map((request) => this.toTableRow(request)));
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error("Failed to load approvals:", err);
        this.isLoading.set(false);
        this.aceNotification.error("Could not load pending approvals.");
      }
    });
  }
  getEntityTypeLabel(request) {
    return request.entityType || "General Workflow";
  }
  getApprovalTitle(request) {
    return request.summaryTitle || request.screenKey || `Request #${request.id}`;
  }
  viewApproval(row) {
    const request = row?.originalRequest;
    if (request) {
      void this.router.navigate(["/main/workflow-builder/approvals", request.id]);
    }
  }
  toTableRow(request) {
    return {
      id: request.id,
      summaryTitle: this.getApprovalTitle(request),
      entityTypeLabel: this.toLabel(this.getEntityTypeLabel(request)),
      actionTypeLabel: this.toLabel(request.actionType),
      statusLabel: this.toLabel(request.status),
      makerDisplay: request.makerUserName || request.makerUserIdentity || "-",
      createdAtLabel: request.createdAt ? new Date(request.createdAt).toLocaleString() : "-",
      originalRequest: request
    };
  }
  toLabel(value) {
    if (!value) {
      return "-";
    }
    return value.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
  }
  static \u0275fac = function WorkflowApprovalListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowApprovalListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowApprovalListComponent,
    selectors: [["app-workflow-approval-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 12,
    vars: 5,
    consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "approval-subtitle"], [1, "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-rotate", "buttonText", "Refresh", 3, "btnClick", "disabled", "buttonCustomStyle"], ["class", "section-container approval-empty-state", 4, "ngIf"], ["class", "section-container approval-table-section", 4, "ngIf"], [1, "section-container", "approval-empty-state"], [1, "approval-empty-icon"], [1, "fa-solid", "fa-circle-check"], [1, "section-container", "approval-table-section"], ["tblToolbar", "v", "dataKey", "id", 3, "onViewClick", "tblHeader", "tblData", "loading", "canRefresh", "refreshData", "enableColumnSort"]],
    template: function WorkflowApprovalListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4, "Workflow Approvals");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275text(6, "Review pending workflow requests and inspect the submitted data before deciding.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 5)(8, "app-button", 6);
        \u0275\u0275listener("btnClick", function WorkflowApprovalListComponent_Template_app_button_btnClick_8_listener() {
          return ctx.loadApprovals();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(9, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(10, WorkflowApprovalListComponent_div_10_Template, 7, 0, "div", 7)(11, WorkflowApprovalListComponent_div_11_Template, 2, 6, "div", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275property("disabled", ctx.isLoading())("buttonCustomStyle", \u0275\u0275pureFunction0(4, _c0));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", !ctx.isLoading() && ctx.approvals().length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.isLoading() || ctx.approvals().length > 0);
      }
    },
    dependencies: [CommonModule, NgIf, FormsModule, ButtonComponent, BreadcrumbComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.approval-subtitle[_ngcontent-%COMP%]{font-size:13px;color:var(--ace-text-color, #64748b);margin:2px 0 0;font-weight:400}.approval-empty-state[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4rem 2rem;text-align:center}.approval-empty-state[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:1.25rem 0 .5rem;font-size:1.25rem;font-weight:700}.approval-empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{max-width:320px;margin:0;font-size:14px}.approval-empty-icon[_ngcontent-%COMP%]{width:72px;height:72px;background:#22c55e1a;color:#22c55e;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem}.approval-table-section[_ngcontent-%COMP%]{padding:0;overflow:hidden}.approval-details-panel[_ngcontent-%COMP%]{position:relative;margin-top:1rem;padding:1.25rem;border-left:4px solid var(--color-primary, #3333ff)}.details-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--ace-card-border, #e3e7ef)}.details-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.2rem 0;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.details-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--ace-text-color, #64748b);font-size:13px}.details-kicker[_ngcontent-%COMP%]{color:var(--color-primary, #3333ff);display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.details-close[_ngcontent-%COMP%]{width:34px;height:34px;border:1px solid var(--ace-card-border, #dce3ef);border-radius:50%;background:#fff;color:var(--ace-text-color, #64748b)}.details-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:1rem 0}.details-item[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc);border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;padding:.75rem;min-width:0}.details-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block;color:var(--ace-text-color, #94a3b8);font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:.25rem;text-transform:uppercase}.details-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);display:block;font-size:13px;overflow-wrap:anywhere}.payload-section[_ngcontent-%COMP%]{margin-top:1rem}.payload-title[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}.payload-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:700;color:var(--ace-title-color, #3e556e)}.payload-title[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-text-color, #64748b);font-size:12px}.payload-empty[_ngcontent-%COMP%]{border:1px dashed var(--ace-card-border, #dce3ef);border-radius:10px;color:var(--ace-text-color, #64748b);padding:1rem}.payload-table[_ngcontent-%COMP%]{border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;overflow:hidden}.payload-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(180px,.35fr) minmax(0,1fr);border-top:1px solid var(--ace-card-border, #e3e7ef)}.payload-row[_ngcontent-%COMP%]:first-child{border-top:0}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{margin:0;padding:.7rem .85rem;font-size:13px}.payload-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-weight:700;background:#3333ff06}.payload-row[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%]{color:var(--ace-title-color, #3e556e);font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.payload-row--header[_ngcontent-%COMP%]{background:var(--bs-tertiary-bg, #f8f9fc)}.payload-row--header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{background:transparent;color:var(--ace-text-color, #64748b);font-size:11px;letter-spacing:.05em;text-transform:uppercase}.approval-existing-comment[_ngcontent-%COMP%]{margin-top:1rem;padding:.75rem 1rem;background:#3333ff0a;border:1px solid rgba(51,51,255,.12);border-radius:8px}.approval-existing-comment[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:.875rem;color:var(--ace-title-color, #3e556e)}.approval-info-label[_ngcontent-%COMP%]{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ace-text-color, #94a3b8);font-weight:700;margin-bottom:.35rem}.approval-comment-area[_ngcontent-%COMP%]{margin-top:1rem}.approval-comment-area[_ngcontent-%COMP%]   textarea.form-control[_ngcontent-%COMP%]{resize:vertical;font-size:.875rem}.approval-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:.75rem;padding-top:1rem}.approval-panel-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;background:#ffffffa6;backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;z-index:10;font-size:1.5rem;color:var(--color-primary, #3333ff)}@media (max-width: 992px){.details-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.payload-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowApprovalListComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-approval-list",
      standalone: true,
      imports: [CommonModule, FormsModule, ButtonComponent, BreadcrumbComponent, Tablev2Component],
      template: `<div class="ace-list-page">\r
  <div class="ace-list-header">\r
    <div class="bread-crumbs project-font">\r
      <span class="ace-list-title">Workflow Approvals</span>\r
      <p class="approval-subtitle">Review pending workflow requests and inspect the submitted data before deciding.</p>\r
    </div>\r
    <div class="ace-list-actions">\r
      <app-button\r
        buttonType="button"\r
        buttonMainStyle="normal-btn-border"\r
        buttonStyle="withLeftIcon"\r
        buttonFontawesomeIcon="fa-rotate"\r
        buttonText="Refresh"\r
        [disabled]="isLoading()"\r
        [buttonCustomStyle]="{ height: '36px', padding: '6px 16px' }"\r
        (btnClick)="loadApprovals()">\r
      </app-button>\r
      <app-breadcrumb></app-breadcrumb>\r
    </div>\r
  </div>\r
\r
  <div *ngIf="!isLoading() && approvals().length === 0" class="section-container approval-empty-state">\r
    <div class="approval-empty-icon">\r
      <i class="fa-solid fa-circle-check"></i>\r
    </div>\r
    <h2>All Caught Up</h2>\r
    <p>You have no pending approval requests at this time.</p>\r
  </div>\r
\r
  <div *ngIf="isLoading() || approvals().length > 0" class="section-container approval-table-section">\r
    <app-tablev2\r
      [tblHeader]="tableHeader"\r
      [tblData]="approvalRows()"\r
      tblToolbar="v"\r
      dataKey="id"\r
      [loading]="isLoading()"\r
      [canRefresh]="true"\r
      [refreshData]="refreshApprovalsPrompt"\r
      [enableColumnSort]="true"\r
      (onViewClick)="viewApproval($event)">\r
    </app-tablev2>\r
  </div>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.approval-subtitle{font-size:13px;color:var(--ace-text-color, #64748b);margin:2px 0 0;font-weight:400}.approval-empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4rem 2rem;text-align:center}.approval-empty-state h2{margin:1.25rem 0 .5rem;font-size:1.25rem;font-weight:700}.approval-empty-state p{max-width:320px;margin:0;font-size:14px}.approval-empty-icon{width:72px;height:72px;background:#22c55e1a;color:#22c55e;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem}.approval-table-section{padding:0;overflow:hidden}.approval-details-panel{position:relative;margin-top:1rem;padding:1.25rem;border-left:4px solid var(--color-primary, #3333ff)}.details-header{display:flex;justify-content:space-between;gap:1rem;padding-bottom:1rem;border-bottom:1px solid var(--ace-card-border, #e3e7ef)}.details-header h2{margin:.2rem 0;color:var(--ace-title-color, #3e556e);font-size:1.2rem;font-weight:700}.details-header p{margin:0;color:var(--ace-text-color, #64748b);font-size:13px}.details-kicker{color:var(--color-primary, #3333ff);display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.details-close{width:34px;height:34px;border:1px solid var(--ace-card-border, #dce3ef);border-radius:50%;background:#fff;color:var(--ace-text-color, #64748b)}.details-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.75rem;margin:1rem 0}.details-item{background:var(--bs-tertiary-bg, #f8f9fc);border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;padding:.75rem;min-width:0}.details-item span{display:block;color:var(--ace-text-color, #94a3b8);font-size:11px;font-weight:700;letter-spacing:.05em;margin-bottom:.25rem;text-transform:uppercase}.details-item strong{color:var(--ace-title-color, #3e556e);display:block;font-size:13px;overflow-wrap:anywhere}.payload-section{margin-top:1rem}.payload-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}.payload-title h3{margin:0;font-size:1rem;font-weight:700;color:var(--ace-title-color, #3e556e)}.payload-title span{color:var(--ace-text-color, #64748b);font-size:12px}.payload-empty{border:1px dashed var(--ace-card-border, #dce3ef);border-radius:10px;color:var(--ace-text-color, #64748b);padding:1rem}.payload-table{border:1px solid var(--ace-card-border, #e3e7ef);border-radius:10px;overflow:hidden}.payload-row{display:grid;grid-template-columns:minmax(180px,.35fr) minmax(0,1fr);border-top:1px solid var(--ace-card-border, #e3e7ef)}.payload-row:first-child{border-top:0}.payload-row span,.payload-row pre{margin:0;padding:.7rem .85rem;font-size:13px}.payload-row span{color:var(--ace-title-color, #3e556e);font-weight:700;background:#3333ff06}.payload-row pre{color:var(--ace-title-color, #3e556e);font-family:inherit;white-space:pre-wrap;overflow-wrap:anywhere}.payload-row--header{background:var(--bs-tertiary-bg, #f8f9fc)}.payload-row--header span{background:transparent;color:var(--ace-text-color, #64748b);font-size:11px;letter-spacing:.05em;text-transform:uppercase}.approval-existing-comment{margin-top:1rem;padding:.75rem 1rem;background:#3333ff0a;border:1px solid rgba(51,51,255,.12);border-radius:8px}.approval-existing-comment p{margin:.25rem 0 0;font-size:.875rem;color:var(--ace-title-color, #3e556e)}.approval-info-label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ace-text-color, #94a3b8);font-weight:700;margin-bottom:.35rem}.approval-comment-area{margin-top:1rem}.approval-comment-area textarea.form-control{resize:vertical;font-size:.875rem}.approval-actions{display:flex;justify-content:flex-end;gap:.75rem;padding-top:1rem}.approval-panel-overlay{position:absolute;inset:0;background:#ffffffa6;backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;z-index:10;font-size:1.5rem;color:var(--color-primary, #3333ff)}@media (max-width: 992px){.details-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.payload-row{grid-template-columns:1fr}}\n"]
    }]
  }], null, null);
})();
export {
  WorkflowApprovalListComponent
};
