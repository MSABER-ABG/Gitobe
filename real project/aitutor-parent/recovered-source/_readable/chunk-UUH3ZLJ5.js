import {
  ExpressionBuilderComponent
} from "./chunk-QNJUGEUS.js";
import {
  WorkflowService
} from "./chunk-4ERPQUM4.js";
import {
  AceNotificationService,
  ActivatedRoute,
  BreadcrumbComponent,
  ButtonComponent,
  CaseDetailsService,
  CommonModule,
  Component,
  DatePipe,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  LogicalOperator,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Router,
  SharedService,
  Validators,
  WorkflowMetadataService,
  catchError,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  \u0275NgNoValidate,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275conditional,
  \u0275\u0275defineComponent,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind2,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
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
  minWidth: "136px",
  height: "44px"
});
var _c1 = () => ({
  minWidth: "160px",
  height: "44px"
});
function WorkflowTriggerConfigComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275element(1, "i", 9);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "Loading configuration...");
    \u0275\u0275elementEnd()();
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, "Source is required");
    \u0275\u0275elementEnd();
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275text(1, "Event type is required");
    \u0275\u0275elementEnd();
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 27);
    \u0275\u0275element(2, "i", 28);
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", ctx_r0.currentEventInfo.displayName, ":");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.currentEventInfo.description, " ");
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Conditional_24_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 30)(1, "span", 31);
    \u0275\u0275text(2, "Last Updated By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 30)(6, "span", 31);
    \u0275\u0275text(7, "Last Updated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 32);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.getUserName((tmp_3_0 = ctx_r0.triggerData()) == null ? null : tmp_3_0.updatedBy));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 2, (tmp_4_0 = ctx_r0.triggerData()) == null ? null : tmp_4_0.updatedAt, "medium"));
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 11)(2, "div", 12)(3, "span", 13);
    \u0275\u0275text(4, "Audit Info");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 14)(6, "div", 29)(7, "div", 30)(8, "span", 31);
    \u0275\u0275text(9, "Created By");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 32);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 30)(13, "span", 31);
    \u0275\u0275text(14, "Created Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 32);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(18, WorkflowTriggerConfigComponent_Conditional_8_Conditional_24_Conditional_18_Template, 11, 5);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(ctx_r0.getUserName((tmp_2_0 = ctx_r0.triggerData()) == null ? null : tmp_2_0.createdBy));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 3, (tmp_3_0 = ctx_r0.triggerData()) == null ? null : tmp_3_0.createdAt, "medium"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((tmp_4_0 = ctx_r0.triggerData()) == null ? null : tmp_4_0.updatedBy) ? 18 : -1);
  }
}
function WorkflowTriggerConfigComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "form", 8)(1, "div", 10)(2, "div")(3, "div", 11)(4, "div", 12)(5, "span", 13);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 14)(8, "div", 10)(9, "div", 15);
    \u0275\u0275element(10, "app-input", 16);
    \u0275\u0275template(11, WorkflowTriggerConfigComponent_Conditional_8_Conditional_11_Template, 2, 0, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 15);
    \u0275\u0275element(13, "app-input", 18);
    \u0275\u0275template(14, WorkflowTriggerConfigComponent_Conditional_8_Conditional_14_Template, 2, 0, "div", 17);
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, WorkflowTriggerConfigComponent_Conditional_8_Conditional_15_Template, 7, 2, "div", 19);
    \u0275\u0275elementStart(16, "div", 20);
    \u0275\u0275element(17, "app-input", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 22);
    \u0275\u0275element(19, "app-input", 23);
    \u0275\u0275elementStart(20, "div", 24);
    \u0275\u0275text(21, "Higher numbers run first.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 19);
    \u0275\u0275element(23, "app-input", 25);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(24, WorkflowTriggerConfigComponent_Conditional_8_Conditional_24_Template, 19, 6, "div", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_11_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r0.triggerForm);
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.triggerData() ? "col-lg-8" : "col-12");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.triggerId() ? "Edit Trigger" : "New Trigger");
    \u0275\u0275advance(4);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r0.availableEntityTypesMapped);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r0.triggerForm.get("eventSource")) == null ? null : tmp_7_0.invalid) && ((tmp_7_0 = ctx_r0.triggerForm.get("eventSource")) == null ? null : tmp_7_0.touched) ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r0.filteredEventsMapped);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_11_0 = ctx_r0.triggerForm.get("eventType")) == null ? null : tmp_11_0.invalid) && ((tmp_11_0 = ctx_r0.triggerForm.get("eventType")) == null ? null : tmp_11_0.touched) ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.currentEventInfo ? 15 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r0.workflowsMapped);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("minValue", 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.triggerData() ? 24 : -1);
  }
}
var WorkflowTriggerConfigComponent = class _WorkflowTriggerConfigComponent {
  fb = inject(FormBuilder);
  workflowService = inject(WorkflowService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  aceNotification = inject(AceNotificationService);
  sharedService = inject(SharedService);
  workflowMetadataService = inject(WorkflowMetadataService);
  caseDetailsService = inject(CaseDetailsService);
  triggerForm;
  triggerId = signal(null);
  workflows = signal([]);
  eventTypes = signal([]);
  filteredEvents = signal([]);
  triggerData = signal(null);
  userOptions = signal([]);
  triggerConditions = signal([]);
  triggerLogicalOperator = signal(LogicalOperator.AND);
  isLoading = signal(false);
  isSaving = signal(false);
  error = signal(null);
  constructor() {
    this.initForm();
  }
  initForm() {
    this.triggerForm = this.fb.group({
      eventSource: ["", Validators.required],
      eventType: ["", Validators.required],
      workflowId: ["", Validators.required],
      priority: [1, [Validators.required, Validators.min(0)]],
      isActive: [true]
    });
    this.triggerForm.get("eventSource")?.valueChanges.subscribe((source) => {
      this.filterEvents(source);
    });
  }
  ngOnInit() {
    this.workflowMetadataService.getEntityFieldsMetadata().subscribe({
      error: (err) => console.error("Failed to pre-load metadata", err)
    });
    this.loadInitialData();
  }
  loadInitialData() {
    this.isLoading.set(true);
    forkJoin({
      workflows: this.workflowService.getWorkflows(""),
      eventTypes: this.workflowService.getEventTypes(),
      users: this.caseDetailsService.getDropdownDataUsingFieldId("CREATED_BY").pipe(catchError(() => of({
        data: []
      })))
    }).subscribe({
      next: (result) => {
        this.workflows.set(result.workflows);
        this.eventTypes.set(result.eventTypes);
        this.userOptions.set(result.users?.data?.map((item) => this.sharedService.normalizeUserOption(item)) ?? []);
        const id = this.route.snapshot.paramMap.get("id");
        if (id && id !== "new") {
          this.triggerId.set(id);
          this.loadTrigger(id);
        } else {
          this.isLoading.set(false);
        }
      },
      error: (err) => {
        this.error.set("Failed to load initial data: " + err.message);
        this.isLoading.set(false);
      }
    });
  }
  loadTrigger(id) {
    this.workflowService.getTrigger(id).subscribe({
      next: (trigger) => {
        this.triggerData.set(trigger);
        this.triggerForm.patchValue({
          eventSource: trigger.eventSource,
          eventType: trigger.eventType,
          workflowId: String(trigger.workflowId),
          priority: trigger.priority,
          isActive: trigger.isActive
        });
        if (trigger.conditions) {
          const conds = trigger.conditions;
          this.triggerLogicalOperator.set(conds["operator"] || LogicalOperator.AND);
          this.triggerConditions.set(conds["rules"] || []);
        } else {
          this.triggerLogicalOperator.set(LogicalOperator.AND);
          this.triggerConditions.set([]);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.isLoading.set(false);
      }
    });
  }
  filterEvents(source) {
    const filtered = this.eventTypes().filter((e) => e.eventSource === source);
    this.filteredEvents.set(filtered);
    if (!filtered.some((e) => e.eventType === this.triggerForm.get("eventType")?.value)) {
      this.triggerForm.patchValue({
        eventType: ""
      });
    }
  }
  canSave() {
    const formValue = this.triggerForm.getRawValue();
    const priority = Number(formValue.priority);
    return Boolean(formValue.eventSource && formValue.eventType && formValue.workflowId && Number.isFinite(priority) && priority >= 0 && !this.isSaving());
  }
  saveTrigger() {
    if (!this.canSave()) return;
    this.isSaving.set(true);
    const formValue = this.triggerForm.value;
    let parsedConditions = null;
    if (this.triggerConditions().length > 0) {
      parsedConditions = {
        operator: this.triggerLogicalOperator(),
        rules: this.triggerConditions()
      };
    }
    const selectedWorkflow = this.workflows().find((wf) => String(wf.id) === String(formValue.workflowId));
    const workflowName = selectedWorkflow ? selectedWorkflow.workflowName : "";
    const userIdentifier = this.sharedService.getUserIdentifier();
    const id = this.triggerId();
    const request = {
      eventSource: formValue.eventSource,
      eventType: formValue.eventType,
      workflowId: String(formValue.workflowId),
      workflowName,
      priority: formValue.priority,
      isActive: formValue.isActive,
      conditions: parsedConditions,
      createdBy: userIdentifier,
      updatedBy: userIdentifier
    };
    if (id) {
      this.workflowService.updateTrigger(id, request).subscribe({
        next: (res) => this.onSuccess(res),
        error: (err) => this.onError(err)
      });
    } else {
      this.workflowService.createTrigger(request).subscribe({
        next: (res) => this.onSuccess(res),
        error: (err) => this.onError(err)
      });
    }
  }
  onSuccess(res) {
    if (res?.hasError || res?.status === 409) {
      this.onError(res);
      return;
    }
    this.isSaving.set(false);
    this.aceNotification.success(res?.message || "Trigger saved successfully");
    this.router.navigate(["/main/workflow-builder/triggers"]);
  }
  onError(err) {
    const errorMsg = err?.error?.message || err?.message || "Failed to save trigger";
    this.error.set(errorMsg);
    this.aceNotification.error(errorMsg);
    this.isSaving.set(false);
  }
  goBack() {
    this.router.navigate(["/main/workflow-builder/triggers"]);
  }
  updateConditions(conditions) {
    this.triggerConditions.set(conditions);
  }
  updateLogicalOperator(operator) {
    this.triggerLogicalOperator.set(operator);
  }
  get availableEntityTypes() {
    const validEntities = Object.keys(this.workflowMetadataService.entityFields());
    const sources = [...new Set(this.eventTypes().map((e) => e.eventSource))];
    return sources.filter((s) => validEntities.includes(s));
  }
  get currentEventInfo() {
    const type = this.triggerForm.get("eventType")?.value;
    return this.eventTypes().find((e) => e.eventType === type);
  }
  get availableEntityTypesMapped() {
    return this.availableEntityTypes.map((t) => ({
      id: t,
      name: t
    }));
  }
  get filteredEventsMapped() {
    return this.filteredEvents().map((e) => ({
      id: e.eventType,
      name: e.displayName
    }));
  }
  get workflowsMapped() {
    return this.workflows().map((wf) => ({
      id: String(wf.id),
      name: `${wf.workflowName} (v${wf.versionNo})`
    }));
  }
  getUserName(userId) {
    if (!userId) {
      return "N/A";
    }
    const user = this.userOptions().find((option) => option.id === userId || option.identity === userId || option.value === userId || option.code === userId);
    return user ? this.sharedService.formatUserDisplayName(user, userId) : userId;
  }
  static \u0275fac = function WorkflowTriggerConfigComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowTriggerConfigComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _WorkflowTriggerConfigComponent,
    selectors: [["app-workflow-trigger-config"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 9,
    vars: 7,
    consts: [[1, "trigger-config-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", 3, "btnClick", "buttonCustomStyle", "buttonText", "disabled"], [1, "trigger-loading-state"], [3, "formGroup"], [1, "pi", "pi-spin", "pi-spinner"], [1, "row", "g-3"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "col-md-6"], ["inputType", "dropdown", "inputLabel", "Entity Type (Source)", "inputPlaceholder", "Select Entity", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "eventSource", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "trigger-field-error"], ["inputType", "dropdown", "inputLabel", "Event Type", "inputPlaceholder", "Select Event", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "eventType", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-12"], [1, "col-md-8"], ["inputType", "dropdown", "inputLabel", "Run Workflow (Active Only)", "inputPlaceholder", "Select Workflow", "dropdownOptionId", "id", "dropdownOptionValue", "name", "formControlName", "workflowId", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "col-md-4"], ["inputType", "number", "inputLabel", "Trigger Priority", "inputPlaceholder", "0", "formControlName", "priority", 3, "hasLabel", "isMandatory", "minValue"], [1, "trigger-field-hint"], ["inputType", "toggle", "inputLabel", "Activate Trigger", "formControlName", "isActive", 3, "hasLabel"], [1, "col-lg-4"], [1, "trigger-event-info"], [1, "pi", "pi-info-circle"], [1, "trigger-metadata"], [1, "trigger-metadata-item"], [1, "trigger-metadata-label"], [1, "trigger-metadata-value"]],
    template: function WorkflowTriggerConfigComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3);
        \u0275\u0275listener("btnClick", function WorkflowTriggerConfigComponent_Template_app_button_btnClick_3_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 4)(5, "app-button", 5);
        \u0275\u0275listener("btnClick", function WorkflowTriggerConfigComponent_Template_app_button_btnClick_5_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "app-button", 6);
        \u0275\u0275listener("btnClick", function WorkflowTriggerConfigComponent_Template_app_button_btnClick_6_listener() {
          return ctx.saveTrigger();
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, WorkflowTriggerConfigComponent_Conditional_7_Template, 4, 0, "div", 7)(8, WorkflowTriggerConfigComponent_Conditional_8_Template, 25, 21, "form", 8);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(5, _c0));
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(6, _c1))("buttonText", ctx.isSaving() ? "Saving..." : "Save Trigger")("disabled", !ctx.canSave());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isLoading() ? 7 : 8);
      }
    },
    dependencies: [CommonModule, DatePipe, FormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, ReactiveFormsModule, FormGroupDirective, FormControlName, InputComponent, ButtonComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.trigger-loading-state[_ngcontent-%COMP%]{padding:3rem;text-align:center;color:var(--ace-text-color, #94a3b8)}.trigger-loading-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:2rem;margin-bottom:.75rem;display:block}.trigger-event-info[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:.5rem;padding:.75rem 1rem;background:#3333ff0d;border:1px solid rgba(51,51,255,.15);border-radius:var(--ace-radius, 6px);font-size:13px;color:var(--ace-text-color, #334155)}.trigger-event-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--color-primary, #3333ff);margin-top:2px;flex-shrink:0}.trigger-field-error[_ngcontent-%COMP%]{font-size:12px;color:var(--danger-color, #dc2626);margin-top:4px;margin-left:4px}.trigger-field-hint[_ngcontent-%COMP%]{font-size:12px;color:var(--ace-text-color, #64748b);margin-top:4px;margin-left:4px}.trigger-metadata[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.1rem}.trigger-metadata-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.2rem}.trigger-metadata-label[_ngcontent-%COMP%]{font-size:11px;color:var(--ace-text-color, #64748b);text-transform:uppercase;font-weight:600;letter-spacing:.5px}.trigger-metadata-value[_ngcontent-%COMP%]{font-size:14px;color:var(--ace-title-color, #1e293b);font-weight:500}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowTriggerConfigComponent, [{
    type: Component,
    args: [{
      selector: "app-workflow-trigger-config",
      standalone: true,
      imports: [CommonModule, FormsModule, ReactiveFormsModule, InputComponent, ButtonComponent, BreadcrumbComponent, ExpressionBuilderComponent],
      template: `<div class="trigger-config-page">\r
\r
    <!-- \u2500\u2500 Top action bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <div class="ace-page-actions">\r
        <div class="ace-page-actions__left">\r
            <app-button\r
                buttonType="button"\r
                buttonMainStyle="normal-btn-border"\r
                buttonStyle="withLeftIcon"\r
                buttonFontawesomeIcon="fa-arrow-left"\r
                buttonText="Back to List"\r
                (btnClick)="goBack()">\r
            </app-button>\r
        </div>\r
        <div class="ace-page-actions__right">\r
            <app-button\r
                buttonType="button"\r
                buttonMainStyle="normal-btn-border"\r
                [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }"\r
                buttonText="Cancel"\r
                (btnClick)="goBack()">\r
            </app-button>\r
            <app-button\r
                buttonType="button"\r
                [buttonCustomStyle]="{ minWidth: '160px', height: '44px' }"\r
                [buttonText]="isSaving() ? 'Saving...' : 'Save Trigger'"\r
                [disabled]="!canSave()"\r
                (btnClick)="saveTrigger()">\r
            </app-button>\r
        </div>\r
    </div>\r
\r
    <!-- \u2500\u2500 Loading state \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    @if (isLoading()) {\r
    <div class="trigger-loading-state">\r
        <i class="pi pi-spin pi-spinner"></i>\r
        <p>Loading configuration...</p>\r
    </div>\r
    } @else {\r
\r
    <form [formGroup]="triggerForm">\r
        <div class="row g-3">\r
\r
            <!-- \u2500\u2500 Main form card \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
            <div [class]="triggerData() ? 'col-lg-8' : 'col-12'">\r
                <div class="section-container ace-template-container">\r
                    <div class="section-title ace-template-container__header">\r
                        <span class="project-font">{{ triggerId() ? 'Edit Trigger' : 'New Trigger' }}</span>\r
                    </div>\r
                    <div class="section-content ace-template-container__body">\r
                        <div class="row g-3">\r
\r
                            <!-- Entity Type (Source) -->\r
                            <div class="col-md-6">\r
                                <app-input inputType="dropdown" [hasLabel]="true"\r
                                    inputLabel="Entity Type (Source)"\r
                                    inputPlaceholder="Select Entity"\r
                                    [isMandatory]="true"\r
                                    [dropdownData]="availableEntityTypesMapped"\r
                                    dropdownOptionId="id" dropdownOptionValue="name"\r
                                    formControlName="eventSource">\r
                                </app-input>\r
                                @if (triggerForm.get('eventSource')?.invalid && triggerForm.get('eventSource')?.touched) {\r
                                <div class="trigger-field-error">Source is required</div>\r
                                }\r
                            </div>\r
\r
                            <!-- Event Type -->\r
                            <div class="col-md-6">\r
                                <app-input inputType="dropdown" [hasLabel]="true"\r
                                    inputLabel="Event Type"\r
                                    inputPlaceholder="Select Event"\r
                                    [isMandatory]="true"\r
                                    [dropdownData]="filteredEventsMapped"\r
                                    dropdownOptionId="id" dropdownOptionValue="name"\r
                                    formControlName="eventType">\r
                                </app-input>\r
                                @if (triggerForm.get('eventType')?.invalid && triggerForm.get('eventType')?.touched) {\r
                                <div class="trigger-field-error">Event type is required</div>\r
                                }\r
                            </div>\r
\r
                            <!-- Event description -->\r
                            @if (currentEventInfo) {\r
                            <div class="col-12">\r
                                <div class="trigger-event-info">\r
                                    <i class="pi pi-info-circle"></i>\r
                                    <span>\r
                                        <strong>{{ currentEventInfo.displayName }}:</strong>\r
                                        {{ currentEventInfo.description }}\r
                                    </span>\r
                                </div>\r
                            </div>\r
                            }\r
\r
                            <!-- Target Workflow -->\r
                            <div class="col-md-8">\r
                                <app-input inputType="dropdown" [hasLabel]="true"\r
                                    inputLabel="Run Workflow (Active Only)"\r
                                    inputPlaceholder="Select Workflow"\r
                                    [isMandatory]="true"\r
                                    [dropdownData]="workflowsMapped"\r
                                    dropdownOptionId="id" dropdownOptionValue="name"\r
                                    formControlName="workflowId">\r
                                </app-input>\r
                            </div>\r
\r
                            <!-- Priority -->\r
                            <div class="col-md-4">\r
                                <app-input inputType="number" [hasLabel]="true"\r
                                    inputLabel="Trigger Priority"\r
                                    inputPlaceholder="0"\r
                                    [isMandatory]="true"\r
                                    [minValue]="0"\r
                                    formControlName="priority">\r
                                </app-input>\r
                                <div class="trigger-field-hint">Higher numbers run first.</div>\r
                            </div>\r
\r
                            <!-- Active toggle -->\r
                            <div class="col-12">\r
                                <app-input inputType="toggle" [hasLabel]="true"\r
                                    inputLabel="Activate Trigger"\r
                                    formControlName="isActive">\r
                                </app-input>\r
                            </div>\r
\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- \u2500\u2500 Audit info card (edit mode only) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
            @if (triggerData()) {\r
            <div class="col-lg-4">\r
                <div class="section-container ace-template-container">\r
                    <div class="section-title ace-template-container__header">\r
                        <span class="project-font">Audit Info</span>\r
                    </div>\r
                    <div class="section-content ace-template-container__body">\r
                        <div class="trigger-metadata">\r
                            <div class="trigger-metadata-item">\r
                                <span class="trigger-metadata-label">Created By</span>\r
                                <span class="trigger-metadata-value">{{ getUserName(triggerData()?.createdBy) }}</span>\r
                            </div>\r
                            <div class="trigger-metadata-item">\r
                                <span class="trigger-metadata-label">Created Date</span>\r
                                <span class="trigger-metadata-value">{{ triggerData()?.createdAt | date:'medium' }}</span>\r
                            </div>\r
                            @if (triggerData()?.updatedBy) {\r
                            <div class="trigger-metadata-item">\r
                                <span class="trigger-metadata-label">Last Updated By</span>\r
                                <span class="trigger-metadata-value">{{ getUserName(triggerData()?.updatedBy) }}</span>\r
                            </div>\r
                            <div class="trigger-metadata-item">\r
                                <span class="trigger-metadata-label">Last Updated</span>\r
                                <span class="trigger-metadata-value">{{ triggerData()?.updatedAt | date:'medium' }}</span>\r
                            </div>\r
                            }\r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
            }\r
\r
        </div>\r
    </form>\r
\r
    }\r
\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}.trigger-loading-state{padding:3rem;text-align:center;color:var(--ace-text-color, #94a3b8)}.trigger-loading-state i{font-size:2rem;margin-bottom:.75rem;display:block}.trigger-event-info{display:flex;align-items:flex-start;gap:.5rem;padding:.75rem 1rem;background:#3333ff0d;border:1px solid rgba(51,51,255,.15);border-radius:var(--ace-radius, 6px);font-size:13px;color:var(--ace-text-color, #334155)}.trigger-event-info i{color:var(--color-primary, #3333ff);margin-top:2px;flex-shrink:0}.trigger-field-error{font-size:12px;color:var(--danger-color, #dc2626);margin-top:4px;margin-left:4px}.trigger-field-hint{font-size:12px;color:var(--ace-text-color, #64748b);margin-top:4px;margin-left:4px}.trigger-metadata{display:flex;flex-direction:column;gap:1.1rem}.trigger-metadata-item{display:flex;flex-direction:column;gap:.2rem}.trigger-metadata-label{font-size:11px;color:var(--ace-text-color, #64748b);text-transform:uppercase;font-weight:600;letter-spacing:.5px}.trigger-metadata-value{font-size:14px;color:var(--ace-title-color, #1e293b);font-weight:500}\n"]
    }]
  }], () => [], null);
})();
export {
  WorkflowTriggerConfigComponent
};
