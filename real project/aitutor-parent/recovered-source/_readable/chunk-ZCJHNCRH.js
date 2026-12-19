import {
  MetricItemComponent
} from "./chunk-MRUROTZA.js";
import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  AceNotificationService,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  Component,
  NgForOf,
  Router,
  Tablev2Component,
  firstValueFrom,
  inject,
  setClassMetadata,
  signal,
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
  \u0275\u0275text,
  \u0275\u0275textInterpolate
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  padding: "6px 16px",
  height: "36px"
});
function WorkflowTriggerListComponent_app_metric_card_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-metric-card", 10);
    \u0275\u0275listener("cardClick", function WorkflowTriggerListComponent_app_metric_card_10_Template_app_metric_card_cardClick_0_listener() {
      const kpi_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.dashBoardCount(kpi_r2.filterKey));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const kpi_r2 = ctx.$implicit;
    const i_r4 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("label", kpi_r2.label)("value", kpi_r2.count)("icon", kpi_r2.icon)("severity", ctx_r2.getMetricSeverity(i_r4));
  }
}
var WorkflowTriggerListComponent = class _WorkflowTriggerListComponent {
  workflowService = inject(WorkflowService);
  router = inject(Router);
  aceNotification = inject(AceNotificationService);
  triggers = signal([]);
  isLoading = signal(false);
  error = signal(null);
  userOptions = [];
  allTriggers = [];
  totalRecords = 0;
  rows = 10;
  title = "Workflow Triggers";
  landingjson = [{
    label: "All Triggers",
    count: 0,
    filterKey: "ALL",
    icon: "fa-bolt"
  }, {
    label: "Active",
    count: 0,
    filterKey: "ACTIVE",
    icon: "fa-check"
  }, {
    label: "Inactive",
    count: 0,
    filterKey: "INACTIVE",
    icon: "fa-ban"
  }];
  tblHeader = [{
    displayName: "Source",
    property: "eventSource",
    actualName: "eventSource"
  }, {
    displayName: "Event Type",
    property: "eventType",
    actualName: "eventType"
  }, {
    displayName: "Target Workflow",
    property: "workflowName",
    actualName: "workflowName"
  }, {
    displayName: "Status",
    property: "statusLabel",
    actualName: "statusLabel"
  }, {
    displayName: "Priority",
    property: "priority",
    actualName: "priority"
  }, {
    displayName: "Created By",
    property: "createdBy",
    actualName: "createdBy"
  }, {
    displayName: "Created Date & Time",
    property: "createdAtFormatted",
    actualName: "createdAtFormatted"
  }, {
    displayName: "Action",
    property: "tblAction",
    actualName: "action",
    width: "100px"
  }];
  ngOnInit() {
    this.loadTriggers();
  }
  loadTriggers() {
    this.isLoading.set(true);
    this.workflowService.getTriggers().subscribe({
      next: (data) => {
        this.allTriggers = Array.isArray(data) ? data : [];
        this.totalRecords = this.allTriggers.length;
        this.updateCounts();
        this.triggers.set(this.mapTriggers(this.allTriggers));
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.message || "Failed to load triggers");
        this.isLoading.set(false);
      }
    });
  }
  dashBoardCount(filter) {
    if (filter === "ALL") {
      this.triggers.set(this.mapTriggers(this.allTriggers));
    } else {
      const isActive = filter === "ACTIVE";
      this.triggers.set(this.mapTriggers(this.allTriggers.filter((t) => t.isActive === isActive)));
    }
  }
  refreshTriggers() {
    return __async(this, null, function* () {
      this.loadTriggers();
    });
  }
  deleteTriggerPrompt(row) {
    return __async(this, null, function* () {
      yield firstValueFrom(this.workflowService.deleteTrigger(row.id));
      this.aceNotification.success("Trigger deleted successfully");
      this.loadTriggers();
    });
  }
  createNewTrigger() {
    this.router.navigate(["/main/workflow-builder/triggers/new"]);
  }
  editTrigger(row) {
    this.router.navigate(["/main/workflow-builder/triggers", row.id]);
  }
  goBack() {
    this.router.navigate(["/main/workflow-builder/list"]);
  }
  metricSeverities = ["primary", "success", "info", "warning", "danger", "purple"];
  getMetricSeverity(index) {
    return this.metricSeverities[index % this.metricSeverities.length];
  }
  updateCounts() {
    this.landingjson[0].count = this.allTriggers.length;
    this.landingjson[1].count = this.allTriggers.filter((t) => t.isActive).length;
    this.landingjson[2].count = this.allTriggers.filter((t) => !t.isActive).length;
  }
  mapTriggers(data) {
    return data.map((t) => __spreadProps(__spreadValues({}, t), {
      statusLabel: t.isActive ? "Active" : "Inactive",
      createdAtFormatted: t.createdAt ? new Date(t.createdAt).toLocaleString() : "-"
    }));
  }
  static \u0275fac = function WorkflowTriggerListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowTriggerListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowTriggerListComponent,
    selectors: [["app-workflow-trigger-list"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 12,
    vars: 12,
    consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "ace-list-actions"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back", 3, "btnClick", "buttonCustomStyle"], [1, "section-container", "metrics-section", "mb-3"], [1, "metrics-grid"], [3, "label", "value", "icon", "severity", "cardClick", 4, "ngFor", "ngForOf"], ["tblToolbar", "md", "dataKey", "id", 3, "onModifyClick", "tblHeader", "tblData", "loading", "hasAdd", "canRefresh", "onAddFn", "refreshData", "dialogDeletePrompt"], [3, "cardClick", "label", "value", "icon", "severity"]],
    template: function WorkflowTriggerListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 4)(6, "app-button", 5);
        \u0275\u0275listener("btnClick", function WorkflowTriggerListComponent_Template_app_button_btnClick_6_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "app-breadcrumb");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 6)(9, "div", 7);
        \u0275\u0275template(10, WorkflowTriggerListComponent_app_metric_card_10_Template, 1, 4, "app-metric-card", 8);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "app-tablev2", 9);
        \u0275\u0275listener("onModifyClick", function WorkflowTriggerListComponent_Template_app_tablev2_onModifyClick_11_listener($event) {
          return ctx.editTrigger($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance(2);
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(11, _c0));
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", ctx.landingjson);
        \u0275\u0275advance();
        \u0275\u0275property("tblHeader", ctx.tblHeader)("tblData", ctx.triggers())("loading", ctx.isLoading())("hasAdd", true)("canRefresh", true)("onAddFn", ctx.createNewTrigger.bind(ctx))("refreshData", ctx.refreshTriggers.bind(ctx))("dialogDeletePrompt", ctx.deleteTriggerPrompt.bind(ctx));
      }
    },
    dependencies: [CommonModule, NgForOf, Tablev2Component, ButtonComponent, BreadcrumbComponent, MetricItemComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1.5rem;align-items:center}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowTriggerListComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-trigger-list",
      standalone: true,
      imports: [CommonModule, Tablev2Component, ButtonComponent, BreadcrumbComponent, MetricItemComponent],
      template: `<div class="ace-list-page">\r
\r
    <!-- \u2500\u2500 Header \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <div class="ace-list-header">\r
        <div class="bread-crumbs project-font">\r
            <span class="ace-list-title">{{ title }}</span>\r
        </div>\r
        <div class="ace-list-actions">\r
            <app-button\r
                buttonType="button"\r
                buttonMainStyle="normal-btn-border"\r
                buttonStyle="withLeftIcon"\r
                buttonFontawesomeIcon="fa-arrow-left"\r
                buttonText="Back"\r
                [buttonCustomStyle]="{ padding: '6px 16px', height: '36px' }"\r
                (btnClick)="goBack()">\r
            </app-button>\r
            <app-breadcrumb></app-breadcrumb>\r
        </div>\r
    </div>\r
\r
    <!-- \u2500\u2500 Metric cards \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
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
\r
    <!-- \u2500\u2500 Triggers grid \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <app-tablev2\r
        [tblHeader]="tblHeader"\r
        [tblData]="triggers()"\r
        [loading]="isLoading()"\r
        tblToolbar="md"\r
        [hasAdd]="true"\r
        [canRefresh]="true"\r
        [onAddFn]="createNewTrigger.bind(this)"\r
        [refreshData]="refreshTriggers.bind(this)"\r
        [dialogDeletePrompt]="deleteTriggerPrompt.bind(this)"\r
        (onModifyClick)="editTrigger($event)"\r
        dataKey="id">\r
    </app-tablev2>\r
\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.metrics-section{padding:1rem 1.5rem}.metrics-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1.5rem;align-items:center}\n"]
    }]
  }], null, null);
})();
export {
  WorkflowTriggerListComponent
};
