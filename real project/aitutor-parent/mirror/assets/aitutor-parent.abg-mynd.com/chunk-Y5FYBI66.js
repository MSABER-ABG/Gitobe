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
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgModel,
  Router,
  Tablev2Component,
  WorkflowMetadataService,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtext
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";

// node_modules/@ace/ace/fesm2022/ace-ace-workflow-execution.component-kEzTPXpx.mjs
var _c0 = () => ({
  height: "44px"
});
var _c1 = () => ({
  height: "44px",
  minWidth: "180px"
});
var WorkflowExecutionComponent = class _WorkflowExecutionComponent {
  route = inject(ActivatedRoute);
  workflowService = inject(WorkflowService);
  router = inject(Router);
  workflowMetadataService = inject(WorkflowMetadataService);
  aceNotification = inject(AceNotificationService);
  workflowId = signal(null);
  instances = signal([]);
  isLoading = signal(false);
  isExecuting = signal(false);
  entityType = signal("CASE");
  entityId = signal("");
  inputData = signal("{}");
  entityTypeOptions = signal([]);
  tblHeader = [{
    displayName: "Instance ID",
    property: "id",
    actualName: "id"
  }, {
    displayName: "Entity Type",
    property: "entityType",
    actualName: "entityType"
  }, {
    displayName: "Entity ID",
    property: "entityId",
    actualName: "entityId"
  }, {
    displayName: "Status",
    property: "status",
    actualName: "status"
  }, {
    displayName: "Current Step",
    property: "currentStepLabel",
    actualName: "currentStepLabel"
  }, {
    displayName: "Started At",
    property: "startedAtFormatted",
    actualName: "startedAtFormatted"
  }, {
    displayName: "Completed At",
    property: "completedAtFormatted",
    actualName: "completedAtFormatted"
  }];
  mappedInstances = computed(() => this.instances().map((i) => __spreadProps(__spreadValues({}, i), {
    currentStepLabel: i.currentStep || "N/A",
    startedAtFormatted: i.startedAt ? new Date(i.startedAt).toLocaleString() : "N/A",
    completedAtFormatted: i.completedAt ? new Date(i.completedAt).toLocaleString() : "N/A"
  })));
  ngOnInit() {
    this.workflowMetadataService.getEntityFieldsMetadata().subscribe({
      next: () => this.updateEntityTypeOptions(),
      error: () => {
        this.entityTypeOptions.set([{
          label: "Case",
          value: "CASE"
        }, {
          label: "Assignment",
          value: "ASSIGNMENT"
        }, {
          label: "SLA",
          value: "SLA"
        }, {
          label: "Vacation",
          value: "VACATION"
        }]);
      }
    });
    this.workflowMetadataService.getEntityActionsMetadata().subscribe({
      next: () => this.updateEntityTypeOptions()
    });
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.workflowId.set(id);
      this.loadInstances(id);
    }
  }
  loadInstances(workflowId) {
    this.isLoading.set(true);
    this.workflowService.getWorkflowInstances(workflowId).subscribe({
      next: (instances) => {
        this.instances.set(instances);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.aceNotification.error(err.message || "Failed to load instances");
        this.isLoading.set(false);
      }
    });
  }
  executeWorkflow() {
    const workflowId = this.workflowId();
    if (!workflowId) return;
    let parsedData;
    try {
      parsedData = JSON.parse(this.inputData());
    } catch {
      this.aceNotification.error("Invalid JSON in input data");
      return;
    }
    const request = {
      workflowDefinitionId: workflowId,
      entityType: this.entityType(),
      entityId: this.entityId(),
      inputData: parsedData
    };
    this.isExecuting.set(true);
    this.workflowService.executeWorkflow(request).subscribe({
      next: (instance) => {
        this.instances.update((list) => [instance, ...list]);
        this.isExecuting.set(false);
        this.entityId.set("");
        this.inputData.set("{}");
        this.aceNotification.success("Workflow executed successfully.");
      },
      error: (err) => {
        this.aceNotification.error(err.message || "Execution failed");
        this.isExecuting.set(false);
      }
    });
  }
  refreshInstances() {
    return __async(this, null, function* () {
      const workflowId = this.workflowId();
      if (workflowId) this.loadInstances(workflowId);
    });
  }
  back() {
    this.router.navigate(["/main/workflow-builder"]);
  }
  updateEntityTypeOptions() {
    const fieldEntityTypes = Object.keys(this.workflowMetadataService.entityFields());
    const actionEntityTypes = Object.keys(this.workflowMetadataService.entityActions());
    const options = Array.from(/* @__PURE__ */ new Set([...fieldEntityTypes, ...actionEntityTypes])).sort((a, b) => this.formatEntityTypeLabel(a).localeCompare(this.formatEntityTypeLabel(b))).map((type) => ({
      label: this.formatEntityTypeLabel(type),
      value: type
    }));
    this.entityTypeOptions.set(options);
  }
  formatEntityTypeLabel(entityType) {
    return entityType.split("_").filter(Boolean).map((s) => s.charAt(0) + s.slice(1).toLowerCase()).join(" ");
  }
  static \u0275fac = function WorkflowExecutionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowExecutionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowExecutionComponent,
    selectors: [["app-workflow-execution"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 25,
    vars: 21,
    consts: [[1, "workflow-execution-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to Workflows", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-rotate", "buttonText", "Refresh", 3, "btnClick", "buttonCustomStyle"], [1, "row", "g-3"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "col-md-6"], ["inputType", "dropdown", "inputLabel", "Entity Type", "inputPlaceholder", "Select Entity", "dropdownOptionValue", "label", "dropdownOptionId", "value", 3, "optionSelected", "hasLabel", "dropdownData", "filterDropdown", "ngModel"], ["inputType", "text", "inputLabel", "Entity ID", "inputPlaceholder", "Enter entity ID", 3, "ngModelChange", "hasLabel", "ngModel"], [1, "col-12"], ["inputType", "textarea", "inputLabel", "Input Data (JSON)", "inputPlaceholder", '{"priority": "HIGH", "amount": 50000}', 3, "ngModelChange", "hasLabel", "ngModel"], [1, "execution-hint"], ["buttonType", "button", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-play", 3, "btnClick", "buttonText", "disabled", "buttonCustomStyle"], ["dataKey", "id", "tblToolbar", "d", 3, "tblHeader", "tblData", "loading", "canRefresh", "refreshData", "canExport", "hasAdd"]],
    template: function WorkflowExecutionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3);
        \u0275\u0275listener("btnClick", function WorkflowExecutionComponent_Template_app_button_btnClick_3_listener() {
          return ctx.back();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 4)(5, "app-button", 5);
        \u0275\u0275listener("btnClick", function WorkflowExecutionComponent_Template_app_button_btnClick_5_listener() {
          return ctx.refreshInstances();
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "div", 6)(7, "div", 7)(8, "div", 8)(9, "div", 9)(10, "span", 10);
        \u0275\u0275text(11, "Execute Workflow");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 11)(13, "div", 6)(14, "div", 12)(15, "app-input", 13);
        \u0275\u0275listener("optionSelected", function WorkflowExecutionComponent_Template_app_input_optionSelected_15_listener($event) {
          return ctx.entityType.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 12)(17, "app-input", 14);
        \u0275\u0275listener("ngModelChange", function WorkflowExecutionComponent_Template_app_input_ngModelChange_17_listener($event) {
          return ctx.entityId.set($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 15)(19, "app-input", 16);
        \u0275\u0275listener("ngModelChange", function WorkflowExecutionComponent_Template_app_input_ngModelChange_19_listener($event) {
          return ctx.inputData.set($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "small", 17);
        \u0275\u0275text(21, "Enter workflow input data as JSON");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "div", 15)(23, "app-button", 18);
        \u0275\u0275listener("btnClick", function WorkflowExecutionComponent_Template_app_button_btnClick_23_listener() {
          return ctx.executeWorkflow();
        });
        \u0275\u0275elementEnd()()()()()()();
        \u0275\u0275element(24, "app-tablev2", 19);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(19, _c0));
        \u0275\u0275advance(10);
        \u0275\u0275property("hasLabel", true)("dropdownData", ctx.entityTypeOptions())("filterDropdown", true)("ngModel", ctx.entityType());
        \u0275\u0275advance(2);
        \u0275\u0275property("hasLabel", true)("ngModel", ctx.entityId());
        \u0275\u0275advance(2);
        \u0275\u0275property("hasLabel", true)("ngModel", ctx.inputData());
        \u0275\u0275advance(4);
        \u0275\u0275property("buttonText", ctx.isExecuting() ? "Executing..." : "Execute Workflow")("disabled", ctx.isExecuting() || !ctx.entityId())("buttonCustomStyle", \u0275\u0275pureFunction0(20, _c1));
        \u0275\u0275advance();
        \u0275\u0275property("tblHeader", ctx.tblHeader)("tblData", ctx.mappedInstances())("loading", ctx.isLoading())("canRefresh", true)("refreshData", ctx.refreshInstances.bind(ctx))("canExport", false)("hasAdd", false);
      }
    },
    dependencies: [CommonModule, FormsModule, NgControlStatus, NgModel, InputComponent, ButtonComponent, Tablev2Component],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.execution-hint[_ngcontent-%COMP%]{display:block;margin-top:4px;font-size:12px;color:var(--ace-text-color, #64748b);font-family:Courier New,monospace}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowExecutionComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-execution",
      standalone: true,
      imports: [CommonModule, FormsModule, InputComponent, ButtonComponent, BreadcrumbComponent, Tablev2Component],
      template: `<div class="workflow-execution-page">\r
\r
    <!-- \u2500\u2500 Page action bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <div class="ace-page-actions">\r
        <div class="ace-page-actions__left">\r
            <app-button\r
                buttonType="button"\r
                buttonMainStyle="normal-btn-border"\r
                buttonStyle="withLeftIcon"\r
                buttonFontawesomeIcon="fa-arrow-left"\r
                buttonText="Back to Workflows"\r
                (btnClick)="back()">\r
            </app-button>\r
        </div>\r
        <div class="ace-page-actions__right">\r
            <app-button\r
                buttonType="button"\r
                buttonMainStyle="normal-btn-border"\r
                buttonStyle="withLeftIcon"\r
                buttonFontawesomeIcon="fa-rotate"\r
                buttonText="Refresh"\r
                [buttonCustomStyle]="{ height: '44px' }"\r
                (btnClick)="refreshInstances()">\r
            </app-button>\r
        </div>\r
    </div>\r
\r
    <!-- \u2500\u2500 Execute form card \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <div class="row g-3">\r
        <div class="col-lg-8">\r
            <div class="section-container ace-template-container">\r
                <div class="section-title ace-template-container__header">\r
                    <span class="project-font">Execute Workflow</span>\r
                </div>\r
                <div class="section-content ace-template-container__body">\r
                    <div class="row g-3">\r
\r
                        <!-- Entity Type -->\r
                        <div class="col-md-6">\r
                            <app-input\r
                                inputType="dropdown"\r
                                [hasLabel]="true"\r
                                inputLabel="Entity Type"\r
                                inputPlaceholder="Select Entity"\r
                                [dropdownData]="entityTypeOptions()"\r
                                dropdownOptionValue="label"\r
                                dropdownOptionId="value"\r
                                [filterDropdown]="true"\r
                                [ngModel]="entityType()"\r
                                (optionSelected)="entityType.set($event)">\r
                            </app-input>\r
                        </div>\r
\r
                        <!-- Entity ID -->\r
                        <div class="col-md-6">\r
                            <app-input\r
                                inputType="text"\r
                                [hasLabel]="true"\r
                                inputLabel="Entity ID"\r
                                inputPlaceholder="Enter entity ID"\r
                                [ngModel]="entityId()"\r
                                (ngModelChange)="entityId.set($event)">\r
                            </app-input>\r
                        </div>\r
\r
                        <!-- Input Data -->\r
                        <div class="col-12">\r
                            <app-input\r
                                inputType="textarea"\r
                                [hasLabel]="true"\r
                                inputLabel="Input Data (JSON)"\r
                                inputPlaceholder='{"priority": "HIGH", "amount": 50000}'\r
                                [ngModel]="inputData()"\r
                                (ngModelChange)="inputData.set($event)">\r
                            </app-input>\r
                            <small class="execution-hint">Enter workflow input data as JSON</small>\r
                        </div>\r
\r
                        <!-- Execute button -->\r
                        <div class="col-12">\r
                            <app-button\r
                                buttonType="button"\r
                                [buttonText]="isExecuting() ? 'Executing...' : 'Execute Workflow'"\r
                                buttonStyle="withLeftIcon"\r
                                buttonFontawesomeIcon="fa-play"\r
                                [disabled]="isExecuting() || !entityId()"\r
                                [buttonCustomStyle]="{ height: '44px', minWidth: '180px' }"\r
                                (btnClick)="executeWorkflow()">\r
                            </app-button>\r
                        </div>\r
\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- \u2500\u2500 Instances table \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <app-tablev2\r
        [tblHeader]="tblHeader"\r
        [tblData]="mappedInstances()"\r
        [loading]="isLoading()"\r
        [canRefresh]="true"\r
        [refreshData]="refreshInstances.bind(this)"\r
        [canExport]="false"\r
        [hasAdd]="false"\r
        dataKey="id"\r
        tblToolbar="d">\r
    </app-tablev2>\r
\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.execution-hint{display:block;margin-top:4px;font-size:12px;color:var(--ace-text-color, #64748b);font-family:Courier New,monospace}\n"]
    }]
  }], null, null);
})();
export {
  WorkflowExecutionComponent
};
//# sourceMappingURL=chunk-Y5FYBI66.js.map
