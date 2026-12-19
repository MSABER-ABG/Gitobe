import {
  InputTextareaModule
} from "./chunk-7QABASID.js";
import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
import {
  NotificationChannel
} from "./chunk-LXP3BGZX.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  ActivatedRoute,
  ButtonComponent,
  ButtonModule,
  CardModule,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DropdownModule,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  InputComponent,
  InputNumberModule,
  InputSwitchModule,
  InputTextModule,
  MessageService,
  NgControlStatus,
  NgControlStatusGroup,
  NgForOf,
  NgIf,
  RadioButtonModule,
  ReactiveFormsModule,
  Router,
  Subject,
  Toast,
  ToastModule,
  Validators,
  catchError,
  of,
  setClassMetadata,
  takeUntil,
  tap,
  \u0275NgNoValidate,
  \u0275\u0275ProvidersFeature,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275pureFunction1,
  \u0275\u0275pureFunction3,
  \u0275\u0275reference,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275templateRefExtractor,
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
  marginBottom: "15px"
});
var _c2 = (a0) => ({
  value: a0,
  label: "User"
});
var _c3 = (a0) => ({
  value: a0,
  label: "Role"
});
var _c4 = (a0) => ({
  value: a0,
  label: "Email"
});
var _c5 = (a0, a1, a2) => [a0, a1, a2];
function EscalationMatrixFormComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "app-button", 9);
    \u0275\u0275listener("btnClick", function EscalationMatrixFormComponent_div_5_Template_app_button_btnClick_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-button", 10);
    \u0275\u0275listener("btnClick", function EscalationMatrixFormComponent_div_5_Template_app_button_btnClick_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(2, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(3, _c0));
  }
}
function EscalationMatrixFormComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function EscalationMatrixFormComponent_div_7_app_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 32);
    \u0275\u0275listener("btnClick", function EscalationMatrixFormComponent_div_7_app_button_24_Template_app_button_btnClick_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addEscalationLevel());
    });
    \u0275\u0275elementEnd();
  }
}
function EscalationMatrixFormComponent_div_7_div_26_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 42);
    \u0275\u0275listener("click", function EscalationMatrixFormComponent_div_7_div_26_div_4_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.moveLevel(i_r5, "up"));
    });
    \u0275\u0275text(2, "Up");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 42);
    \u0275\u0275listener("click", function EscalationMatrixFormComponent_div_7_div_26_div_4_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.moveLevel(i_r5, "down"));
    });
    \u0275\u0275text(4, "Down");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 43);
    \u0275\u0275listener("click", function EscalationMatrixFormComponent_div_7_div_26_div_4_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const i_r5 = \u0275\u0275nextContext().index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeLevel(i_r5));
    });
    \u0275\u0275text(6, "Remove");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", i_r5 === 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", i_r5 === ctx_r1.getLevelArray().length - 1);
  }
}
function EscalationMatrixFormComponent_div_7_div_26_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "app-input", 44);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(3, _c1));
  }
}
function EscalationMatrixFormComponent_div_7_div_26_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 45);
  }
  if (rf & 2) {
    const i_r5 = \u0275\u0275nextContext().index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.getRecipientOptions(i_r5))("inputCustomStyle", \u0275\u0275pureFunction0(4, _c1));
  }
}
function EscalationMatrixFormComponent_div_7_div_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 27)(2, "span", 34);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, EscalationMatrixFormComponent_div_7_div_26_div_4_Template, 7, 2, "div", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 12)(6, "div", 21);
    \u0275\u0275element(7, "app-input", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 21);
    \u0275\u0275element(9, "app-input", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 21);
    \u0275\u0275element(11, "app-input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 21);
    \u0275\u0275template(13, EscalationMatrixFormComponent_div_7_div_26_ng_container_13_Template, 2, 4, "ng-container", 39)(14, EscalationMatrixFormComponent_div_7_div_26_ng_template_14_Template, 1, 5, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 24);
    \u0275\u0275element(17, "app-input", 40);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const level_r6 = ctx.$implicit;
    const i_r5 = ctx.index;
    const dropdownRecipient_r7 = \u0275\u0275reference(15);
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroupName", i_r5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Level ", (tmp_6_0 = level_r6.get("levelNumber")) == null ? null : tmp_6_0.value, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
    \u0275\u0275advance(3);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("minValue", 0)("maxValue", 100)("inputCustomStyle", \u0275\u0275pureFunction0(21, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.notificationChannelOptions)("inputCustomStyle", \u0275\u0275pureFunction0(22, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", \u0275\u0275pureFunction3(29, _c5, \u0275\u0275pureFunction1(23, _c2, ctx_r1.RecipientType.USER), \u0275\u0275pureFunction1(25, _c3, ctx_r1.RecipientType.ROLE), \u0275\u0275pureFunction1(27, _c4, ctx_r1.RecipientType.EMAIL_ADDRESS)))("inputCustomStyle", \u0275\u0275pureFunction0(33, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.isEmailRecipient(i_r5))("ngIfElse", dropdownRecipient_r7);
    \u0275\u0275advance(4);
    \u0275\u0275property("hasLabel", true)("rows", "2")("inputCustomStyle", \u0275\u0275pureFunction0(34, _c1));
  }
}
function EscalationMatrixFormComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "div", 15)(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17)(7, "form", 18)(8, "div", 19)(9, "h6", 20);
    \u0275\u0275text(10, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 12)(12, "div", 21);
    \u0275\u0275element(13, "app-input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 21);
    \u0275\u0275element(15, "app-input", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 24);
    \u0275\u0275element(17, "app-input", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 24);
    \u0275\u0275element(19, "app-input", 26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 19)(21, "div", 27)(22, "h6", 28);
    \u0275\u0275text(23, "Escalation Levels");
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, EscalationMatrixFormComponent_div_7_app_button_24_Template, 1, 0, "app-button", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "div", 30);
    \u0275\u0275template(26, EscalationMatrixFormComponent_div_7_div_26_Template, 18, 35, "div", 31);
    \u0275\u0275elementEnd()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.isViewMode ? "Escalation Matrix" : ctx_r1.isEditMode ? "Edit Escalation Matrix" : "Create Escalation Matrix");
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.matrixForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(16, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.slaDefinitionOptions)("inputCustomStyle", \u0275\u0275pureFunction0(17, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("rows", "3")("inputCustomStyle", \u0275\u0275pureFunction0(18, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(19, _c1));
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", !ctx_r1.isViewMode);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.getLevelArray().controls);
  }
}
var RecipientType;
(function(RecipientType2) {
  RecipientType2["USER"] = "USER";
  RecipientType2["ROLE"] = "ROLE";
  RecipientType2["EMAIL_ADDRESS"] = "EMAIL_ADDRESS";
})(RecipientType || (RecipientType = {}));
var EscalationMatrixFormComponent = class _EscalationMatrixFormComponent {
  fb;
  slaConfigService;
  messageService;
  router;
  route;
  cdr;
  MAX_NAME_LENGTH = 100;
  NotificationChannel = NotificationChannel;
  RecipientType = RecipientType;
  matrixForm;
  loading = false;
  saving = false;
  matrixId = null;
  isEditMode = false;
  isViewMode = false;
  breadcrumbItems = [];
  slaDefinitionOptions = [];
  userOptions = [];
  roleOptions = [];
  notificationChannelOptions = [{
    label: "Email",
    value: NotificationChannel.EMAIL
  }, {
    label: "SMS",
    value: NotificationChannel.SMS
  }, {
    label: "Webhook",
    value: NotificationChannel.WEBHOOK
  }, {
    label: "In-App",
    value: NotificationChannel.IN_APP
  }];
  destroy$ = new Subject();
  constructor(fb, slaConfigService, messageService, router, route, cdr) {
    this.fb = fb;
    this.slaConfigService = slaConfigService;
    this.messageService = messageService;
    this.router = router;
    this.route = route;
    this.cdr = cdr;
  }
  ngOnInit() {
    this.initializeForm();
    this.loadSlaDefinitions();
    this.loadMockData();
    this.checkRouteMode();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeForm() {
    this.matrixForm = this.fb.group({
      name: ["", [Validators.required, Validators.maxLength(100)]],
      slaDefinitionId: [null, [Validators.required]],
      isActive: [true],
      description: [""],
      escalationLevels: this.fb.array([], [Validators.required])
    });
    this.addEscalationLevel();
  }
  getLevelArray() {
    return this.matrixForm.get("escalationLevels");
  }
  addEscalationLevel() {
    const levelNumber = this.getLevelArray().length + 1;
    const group = this.fb.group({
      levelNumber: [levelNumber],
      thresholdPercentage: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      notificationChannel: [null, Validators.required],
      recipientType: [null, Validators.required],
      recipientValue: ["", Validators.required],
      messageTemplate: [""]
    });
    this.getLevelArray().push(group);
  }
  removeLevel(index) {
    if (this.getLevelArray().length <= 1) return;
    this.getLevelArray().removeAt(index);
    this.reorderLevels();
  }
  moveLevel(index, direction) {
    const arr = this.getLevelArray();
    if (direction === "up" && index > 0) {
      const current = arr.at(index);
      arr.removeAt(index);
      arr.insert(index - 1, current);
    } else if (direction === "down" && index < arr.length - 1) {
      const current = arr.at(index);
      arr.removeAt(index);
      arr.insert(index + 1, current);
    }
    this.reorderLevels();
  }
  reorderLevels() {
    this.getLevelArray().controls.forEach((c, i) => {
      c.patchValue({
        levelNumber: i + 1
      });
    });
  }
  checkRouteMode() {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.matrixId = +id;
      this.isEditMode = this.router.url.includes("/edit");
      this.isViewMode = !this.isEditMode;
      this.loadMatrix(this.matrixId);
    }
    this.updateBreadcrumbs();
  }
  updateBreadcrumbs() {
    this.breadcrumbItems = [{
      label: "Configuration",
      url: "/main/sla/config"
    }, {
      label: "Escalation Matrices",
      url: "/main/sla/config/escalation-matrices"
    }, {
      label: this.isViewMode ? "View" : this.isEditMode ? "Edit" : "Create"
    }];
  }
  loadSlaDefinitions() {
    this.slaConfigService.getAllSLADefinitions().pipe(tap((response) => {
      const defs = Array.isArray(response) ? response : response?.content || response?.data?.content || response?.data || [];
      this.slaDefinitionOptions = defs.map((d) => ({
        label: d.name || "",
        value: d.id
      }));
      this.cdr.markForCheck();
    }), takeUntil(this.destroy$)).subscribe();
  }
  loadMockData() {
    this.userOptions = [{
      label: "User 1",
      value: "user1"
    }, {
      label: "User 2",
      value: "user2"
    }];
    this.roleOptions = [{
      label: "Admin",
      value: "admin"
    }, {
      label: "Manager",
      value: "manager"
    }];
  }
  loadMatrix(id) {
    this.loading = true;
    this.cdr.markForCheck();
    this.slaConfigService.getEscalationMatrixById(id).pipe(tap((matrix) => {
      if (matrix) {
        this.matrixForm.patchValue({
          name: matrix.name,
          slaDefinitionId: matrix.slaDefinitionId,
          isActive: matrix.isActive,
          description: matrix.description
        });
        this.getLevelArray().clear();
        matrix.escalationLevels?.forEach((l) => {
          const g = this.fb.group({
            levelNumber: [l.levelNumber],
            thresholdPercentage: [l.thresholdPercentage, [Validators.required, Validators.min(0), Validators.max(100)]],
            notificationChannel: [l.notificationChannel, Validators.required],
            recipientType: [l.recipientType, Validators.required],
            recipientValue: [l.recipientValue, Validators.required],
            messageTemplate: [l.messageTemplate]
          });
          this.getLevelArray().push(g);
        });
        if (this.isViewMode) this.matrixForm.disable();
      }
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onSave() {
    if (this.matrixForm.invalid) {
      this.matrixForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const req = this.matrixForm.getRawValue();
    const obs = this.isEditMode && this.matrixId ? this.slaConfigService.updateEscalationMatrix(this.matrixId, req) : this.slaConfigService.createEscalationMatrix(req);
    obs.pipe(tap(() => {
      this.messageService.add({
        severity: "success",
        summary: "Saved"
      });
      this.router.navigate(["/main/sla/config/escalation-matrices"]);
    }), catchError(() => {
      this.saving = false;
      this.messageService.add({
        severity: "error",
        summary: "Error"
      });
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/escalation-matrices"]);
  }
  // Getters for template
  getRecipientOptions(index) {
    const type = this.getLevelArray().at(index).get("recipientType")?.value;
    if (type === RecipientType.USER) return this.userOptions;
    if (type === RecipientType.ROLE) return this.roleOptions;
    return [];
  }
  isEmailRecipient(index) {
    return this.getLevelArray().at(index).get("recipientType")?.value === RecipientType.EMAIL_ADDRESS;
  }
  static \u0275fac = function EscalationMatrixFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EscalationMatrixFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(MessageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _EscalationMatrixFormComponent,
    selectors: [["app-escalation-matrix-form"]],
    standalone: true,
    features: [\u0275\u0275ProvidersFeature([MessageService]), \u0275\u0275StandaloneFeature],
    decls: 8,
    vars: 3,
    consts: [["dropdownRecipient", ""], [1, "container-fluid", "escalation-matrix-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "text", "inputLabel", "Matrix Name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "SLA Definition", "inputPlaceholder", "Select SLA", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "slaDefinitionId", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], [1, "col-12", "mb-3"], ["inputType", "textarea", "inputLabel", "Description", "formControlName", "description", 3, "hasLabel", "rows", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "text-black", "fw-bold", "m-0"], ["buttonType", "button", "buttonText", "Add Level", 3, "btnClick", 4, "ngIf"], ["formArrayName", "escalationLevels", 1, "flex", "flex-column", "gap-3"], ["class", "p-3 border-1 border-round surface-border bg-light mb-3", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["buttonType", "button", "buttonText", "Add Level", 3, "btnClick"], [1, "p-3", "border-1", "border-round", "surface-border", "bg-light", "mb-3", 3, "formGroupName"], [1, "font-bold"], ["class", "d-flex gap-2", 4, "ngIf"], ["inputType", "number", "inputLabel", "Threshold (%)", "formControlName", "thresholdPercentage", 3, "hasLabel", "isMandatory", "minValue", "maxValue", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Channel", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notificationChannel", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Recipient Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "recipientType", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], [4, "ngIf", "ngIfElse"], ["inputType", "textarea", "inputLabel", "Message Template", "formControlName", "messageTemplate", 3, "hasLabel", "rows", "inputCustomStyle"], [1, "d-flex", "gap-2"], ["type", "button", 1, "btn", "btn-sm", "btn-light", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["inputType", "text", "inputLabel", "Recipient", "inputPlaceholder", "email@example.com", "formControlName", "recipientValue", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Recipient", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "recipientValue", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"]],
    template: function EscalationMatrixFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275element(1, "p-toast");
        \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "app-button", 4);
        \u0275\u0275listener("btnClick", function EscalationMatrixFormComponent_Template_app_button_btnClick_4_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(5, EscalationMatrixFormComponent_div_5_Template, 3, 4, "div", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, EscalationMatrixFormComponent_div_6_Template, 2, 0, "div", 6)(7, EscalationMatrixFormComponent_div_7_Template, 27, 20, "div", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", !ctx.isViewMode);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading);
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, CardModule, ButtonModule, InputTextModule, InputTextareaModule, DropdownModule, InputSwitchModule, InputNumberModule, RadioButtonModule, ToastModule, Toast, InputComponent, ButtonComponent, UiLoadingComponent],
    styles: ['.escalation-matrix-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.escalation-matrix-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1rem}.escalation-matrix-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.escalation-matrix-form-container[_ngcontent-%COMP%]     .p-dropdown, .escalation-matrix-form-container[_ngcontent-%COMP%]     .p-inputnumber{width:100%}.escalation-matrix-form-container[_ngcontent-%COMP%]   .surface-ground[_ngcontent-%COMP%]{background-color:var(--surface-hover, #f8f9fa)}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EscalationMatrixFormComponent, [{
    type: Component,
    args: [{
      selector: "app-escalation-matrix-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, CardModule, ButtonModule, InputTextModule, InputTextareaModule, DropdownModule, InputSwitchModule, InputNumberModule, RadioButtonModule, ToastModule, InputComponent, ButtonComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [MessageService],
      template: `<div class="container-fluid escalation-matrix-form-container">
    <p-toast></p-toast>

    <div class="ace-page-actions user-add-actions">
        <div class="ace-page-actions__left">
            <app-button buttonType="button" buttonMainStyle="normal-btn-border" buttonStyle="withLeftIcon"
                buttonFontawesomeIcon="fa-arrow-left" buttonText="Back to List" (btnClick)="onCancel()">
            </app-button>
        </div>

        <div class="ace-page-actions__right" *ngIf="!isViewMode">
            <app-button [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }" buttonType="button"
                buttonMainStyle="normal-btn-border" buttonText="Cancel" (btnClick)="onCancel()"></app-button>
            <app-button [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }" buttonType="button"
                buttonText="Save" (btnClick)="onSave()"></app-button>
        </div>
    </div>

    <div *ngIf="loading" class="flex justify-content-center p-5">
        <app-ui-loading></app-ui-loading>
    </div>

    <div *ngIf="!loading" class="row">
        <div class="col-lg-8">
            <div class="section-container ace-template-container">
                <div class="section-title ace-template-container__header">
                    <span class="project-font">{{ isViewMode ? 'Escalation Matrix' : (isEditMode ? 'Edit Escalation Matrix' : 'Create Escalation Matrix') }}</span>
                </div>

                <div class="section-content ace-template-container__body">
                    <form [formGroup]="matrixForm">
                        <div class="mb-4">
                            <h6 class="text-black fw-bold mb-3">Basic Information</h6>
                            <div class="row">
                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="text" [hasLabel]="true" inputLabel="Matrix Name"
                                        [isMandatory]="true" formControlName="name"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="dropdown" [hasLabel]="true" inputLabel="SLA Definition"
                                        [isMandatory]="true" inputPlaceholder="Select SLA"
                                        [dropdownData]="slaDefinitionOptions" dropdownOptionId="value"
                                        dropdownOptionValue="label" formControlName="slaDefinitionId"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>

                                <div class="col-12 mb-3">
                                    <app-input inputType="textarea" [hasLabel]="true" inputLabel="Description"
                                        [rows]="'3'" formControlName="description"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>

                                <div class="col-12 mb-3">
                                    <app-input inputType="toggle" [hasLabel]="true" inputLabel="Active Status"
                                        formControlName="isActive" [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>
                            </div>
                        </div>

                        <div class="mb-4">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h6 class="text-black fw-bold m-0">Escalation Levels</h6>
                                <app-button *ngIf="!isViewMode" buttonType="button" buttonText="Add Level"
                                    (btnClick)="addEscalationLevel()"></app-button>
                            </div>

                            <div formArrayName="escalationLevels" class="flex flex-column gap-3">
                                <div *ngFor="let level of getLevelArray().controls; let i=index" [formGroupName]="i"
                                    class="p-3 border-1 border-round surface-border bg-light mb-3">
                                    <div class="d-flex justify-content-between align-items-center mb-3">
                                        <span class="font-bold">Level {{ level.get('levelNumber')?.value }}</span>
                                        <div class="d-flex gap-2" *ngIf="!isViewMode">
                                            <button type="button" class="btn btn-sm btn-light" (click)="moveLevel(i, 'up')" [disabled]="i === 0">Up</button>
                                            <button type="button" class="btn btn-sm btn-light" (click)="moveLevel(i, 'down')" [disabled]="i === getLevelArray().length - 1">Down</button>
                                            <button type="button" class="btn btn-sm btn-outline-danger" (click)="removeLevel(i)">Remove</button>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-12 col-md-6 mb-3">
                                            <app-input inputType="number" [hasLabel]="true" inputLabel="Threshold (%)"
                                                [isMandatory]="true" [minValue]="0" [maxValue]="100"
                                                formControlName="thresholdPercentage"
                                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                        </div>

                                        <div class="col-12 col-md-6 mb-3">
                                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Channel"
                                                [isMandatory]="true" [dropdownData]="notificationChannelOptions"
                                                dropdownOptionId="value" dropdownOptionValue="label"
                                                formControlName="notificationChannel"
                                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                        </div>

                                        <div class="col-12 col-md-6 mb-3">
                                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Recipient Type"
                                                [isMandatory]="true"
                                                [dropdownData]="[{ value: RecipientType.USER, label: 'User' }, { value: RecipientType.ROLE, label: 'Role' }, { value: RecipientType.EMAIL_ADDRESS, label: 'Email' }]"
                                                dropdownOptionId="value" dropdownOptionValue="label"
                                                formControlName="recipientType"
                                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                        </div>

                                        <div class="col-12 col-md-6 mb-3">
                                            <ng-container *ngIf="isEmailRecipient(i); else dropdownRecipient">
                                                <app-input inputType="text" [hasLabel]="true" inputLabel="Recipient"
                                                    [isMandatory]="true" inputPlaceholder="email@example.com"
                                                    formControlName="recipientValue"
                                                    [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                            </ng-container>
                                            <ng-template #dropdownRecipient>
                                                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Recipient"
                                                    [isMandatory]="true" [dropdownData]="getRecipientOptions(i)"
                                                    dropdownOptionId="value" dropdownOptionValue="label"
                                                    formControlName="recipientValue"
                                                    [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                            </ng-template>
                                        </div>

                                        <div class="col-12 mb-3">
                                            <app-input inputType="textarea" [hasLabel]="true" inputLabel="Message Template"
                                                [rows]="'2'" formControlName="messageTemplate"
                                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
`,
      styles: ['.escalation-matrix-form-container{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.escalation-matrix-form-container .field{margin-bottom:1rem}.escalation-matrix-form-container .required:after{content:" *";color:red}.escalation-matrix-form-container ::ng-deep .p-dropdown,.escalation-matrix-form-container ::ng-deep .p-inputnumber{width:100%}.escalation-matrix-form-container .surface-ground{background-color:var(--surface-hover, #f8f9fa)}\n']
    }]
  }], () => [{
    type: FormBuilder
  }, {
    type: SlaConfigService
  }, {
    type: MessageService
  }, {
    type: Router
  }, {
    type: ActivatedRoute
  }, {
    type: ChangeDetectorRef
  }], null);
})();
export {
  EscalationMatrixFormComponent
};
