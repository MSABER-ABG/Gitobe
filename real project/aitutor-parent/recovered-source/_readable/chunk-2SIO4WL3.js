import {
  TIMEZONES,
  WORKING_DAYS
} from "./chunk-HHTJS3LB.js";
import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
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
  CheckboxModule,
  CommonModule,
  Component,
  DropdownModule,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  InputSwitchModule,
  InputTextModule,
  MessageService,
  NgControlStatus,
  NgControlStatusGroup,
  NgForOf,
  NgIf,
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
import "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  minWidth: "136px",
  height: "44px"
});
var _c1 = () => ({
  marginBottom: "15px"
});
function BusinessCalendarFormComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-button", 8);
    \u0275\u0275listener("btnClick", function BusinessCalendarFormComponent_div_5_Template_app_button_btnClick_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-button", 9);
    \u0275\u0275listener("btnClick", function BusinessCalendarFormComponent_div_5_Template_app_button_btnClick_2_listener() {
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
function BusinessCalendarFormComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function BusinessCalendarFormComponent_div_7_small_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("name"));
  }
}
function BusinessCalendarFormComponent_div_7_small_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("timezone"));
  }
}
function BusinessCalendarFormComponent_div_7_div_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "app-input", 32);
    \u0275\u0275listener("toggleClick", function BusinessCalendarFormComponent_div_7_div_28_Template_app_input_toggleClick_1_listener($event) {
      const day_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onWorkingDayToggle(day_r4.value, $event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("inputLabel", day_r4.label)("toggleValue", ctx_r1.isWorkingDaySelected(day_r4.value));
  }
}
function BusinessCalendarFormComponent_div_7_small_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("workingDays"));
  }
}
function BusinessCalendarFormComponent_div_7_small_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("startTime"));
  }
}
function BusinessCalendarFormComponent_div_7_small_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("endTime"));
  }
}
function BusinessCalendarFormComponent_div_7_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getFormError());
  }
}
function BusinessCalendarFormComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "div", 14)(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 16)(7, "form", 17)(8, "div", 18)(9, "h6", 19);
    \u0275\u0275text(10, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 11)(12, "div", 20);
    \u0275\u0275element(13, "app-input", 21);
    \u0275\u0275template(14, BusinessCalendarFormComponent_div_7_small_14_Template, 2, 1, "small", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 23);
    \u0275\u0275element(16, "app-input", 24);
    \u0275\u0275template(17, BusinessCalendarFormComponent_div_7_small_17_Template, 2, 1, "small", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 23);
    \u0275\u0275element(19, "app-input", 25);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 18)(21, "h6", 19);
    \u0275\u0275text(22, "Working Schedule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 11)(24, "div", 20)(25, "label", 26);
    \u0275\u0275text(26, "Working Days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 11);
    \u0275\u0275template(28, BusinessCalendarFormComponent_div_7_div_28_Template, 2, 3, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(29, BusinessCalendarFormComponent_div_7_small_29_Template, 2, 1, "small", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 23);
    \u0275\u0275element(31, "app-input", 28);
    \u0275\u0275template(32, BusinessCalendarFormComponent_div_7_small_32_Template, 2, 1, "small", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 23);
    \u0275\u0275element(34, "app-input", 29);
    \u0275\u0275template(35, BusinessCalendarFormComponent_div_7_small_35_Template, 2, 1, "small", 22);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(36, BusinessCalendarFormComponent_div_7_div_36_Template, 2, 1, "div", 30);
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.isViewMode ? "Business Calendar" : ctx_r1.isEditMode ? "Edit Business Calendar" : "Create Business Calendar");
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.calendarForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(24, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("name"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.timezoneOptions)("inputCustomStyle", \u0275\u0275pureFunction0(25, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("timezone"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(26, _c1));
    \u0275\u0275advance(9);
    \u0275\u0275property("ngForOf", ctx_r1.workingDayOptions);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("workingDays"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(27, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("startTime"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(28, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("endTime"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getFormError());
  }
}
var BusinessCalendarFormComponent = class _BusinessCalendarFormComponent {
  fb;
  slaConfigService;
  messageService;
  router;
  route;
  cdr;
  MAX_NAME_LENGTH = 100;
  DEFAULT_START_TIME = "09:00";
  DEFAULT_END_TIME = "17:00";
  calendarForm;
  loading = false;
  saving = false;
  calendarId = null;
  isEditMode = false;
  isViewMode = false;
  breadcrumbItems = [];
  timezoneOptions = [];
  workingDayOptions = [];
  destroy$ = new Subject();
  constructor(fb, slaConfigService, messageService, router, route, cdr) {
    this.fb = fb;
    this.slaConfigService = slaConfigService;
    this.messageService = messageService;
    this.router = router;
    this.route = route;
    this.cdr = cdr;
    this.timezoneOptions = TIMEZONES.map((tz) => ({
      label: tz,
      value: tz
    }));
    this.workingDayOptions = WORKING_DAYS.map((day) => ({
      label: this.formatDayLabel(day),
      value: day
    }));
  }
  ngOnInit() {
    this.initializeForm();
    this.detectMode();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeForm() {
    this.calendarForm = this.fb.group({
      name: ["", [Validators.required, Validators.maxLength(this.MAX_NAME_LENGTH)]],
      timezone: [null, [Validators.required]],
      isActive: [true],
      workingDays: [["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"], [this.atLeastOneDayValidator]],
      startTime: [this.DEFAULT_START_TIME, [Validators.required, this.timeFormatValidator]],
      endTime: [this.DEFAULT_END_TIME, [Validators.required, this.timeFormatValidator]]
    }, {
      validators: this.endTimeAfterStartTimeValidator
    });
  }
  detectMode() {
    const idParam = this.route.snapshot.paramMap.get("id");
    if (idParam) {
      this.calendarId = +idParam;
      this.isEditMode = this.router.url.includes("/edit");
      this.isViewMode = !this.isEditMode;
      this.loadCalendar(this.calendarId);
    }
    this.updateBreadcrumb();
  }
  updateBreadcrumb() {
    this.breadcrumbItems = [{
      label: "Configuration",
      url: "/main/sla/config"
    }, {
      label: "Business Calendars",
      url: "/main/sla/config/business-calendars"
    }, {
      label: this.isViewMode ? "View" : this.isEditMode ? "Edit" : "Create"
    }];
  }
  loadCalendar(id) {
    this.loading = true;
    this.cdr.markForCheck();
    this.slaConfigService.getBusinessCalendarById(id).pipe(tap((calendar) => {
      if (calendar) {
        this.calendarForm.patchValue(calendar);
        if (this.isViewMode) this.calendarForm.disable();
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
    if (this.calendarForm.invalid) {
      this.calendarForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    const request = this.calendarForm.value;
    const obs = this.isEditMode && this.calendarId ? this.slaConfigService.updateBusinessCalendar(this.calendarId, request) : this.slaConfigService.createBusinessCalendar(request);
    obs.pipe(tap(() => {
      this.messageService.add({
        severity: "success",
        summary: "Success",
        detail: "Saved successfully"
      });
      this.saving = false;
      this.router.navigate(["/main/sla/config/business-calendars"]);
    }), catchError(() => {
      this.saving = false;
      this.messageService.add({
        severity: "error",
        summary: "Error",
        detail: "Failed to save"
      });
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/business-calendars"]);
  }
  resetForm() {
    this.calendarForm.reset({
      name: "",
      timezone: null,
      isActive: true,
      workingDays: ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"],
      startTime: this.DEFAULT_START_TIME,
      endTime: this.DEFAULT_END_TIME
    });
  }
  hasError(field) {
    const c = this.calendarForm.get(field);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }
  getErrorMessage(field) {
    const c = this.calendarForm.get(field);
    if (c?.hasError("required")) return "Required";
    if (c?.hasError("invalidTimeFormat")) return "Invalid time format (HH:MM)";
    if (c?.hasError("atLeastOneDay")) return "Select at least one day";
    return "Invalid";
  }
  getFormError() {
    return this.calendarForm.errors?.["endTimeBeforeStartTime"] ? "End time must be after start time" : "";
  }
  // Validators
  atLeastOneDayValidator = (control) => {
    return control.value && control.value.length > 0 ? null : {
      atLeastOneDay: true
    };
  };
  timeFormatValidator = (control) => {
    return /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/.test(control.value) ? null : {
      invalidTimeFormat: true
    };
  };
  endTimeAfterStartTimeValidator = (g) => {
    const start = g.get("startTime")?.value;
    const end = g.get("endTime")?.value;
    if (start && end && start >= end) return {
      endTimeBeforeStartTime: true
    };
    return null;
  };
  formatDayLabel(day) {
    return day.charAt(0) + day.slice(1).toLowerCase();
  }
  isWorkingDaySelected(day) {
    const days = this.calendarForm.get("workingDays")?.value ?? [];
    return Array.isArray(days) && days.includes(day);
  }
  onWorkingDayToggle(day, event) {
    const checked = !!event?.target?.checked;
    const control = this.calendarForm.get("workingDays");
    const currentDays = Array.isArray(control?.value) ? [...control.value] : [];
    if (checked && !currentDays.includes(day)) {
      currentDays.push(day);
    } else if (!checked) {
      const index = currentDays.indexOf(day);
      if (index >= 0) {
        currentDays.splice(index, 1);
      }
    }
    control?.setValue(currentDays);
    control?.markAsTouched();
    control?.updateValueAndValidity();
  }
  static \u0275fac = function BusinessCalendarFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BusinessCalendarFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(MessageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _BusinessCalendarFormComponent,
    selectors: [["app-business-calendar-form"]],
    standalone: true,
    features: [\u0275\u0275ProvidersFeature([MessageService]), \u0275\u0275StandaloneFeature],
    decls: 8,
    vars: 3,
    consts: [[1, "container-fluid", "business-calendar-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "calendar-form", 3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "mb-3"], ["inputType", "text", "inputLabel", "Calendar Name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error block", 4, "ngIf"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "dropdown", "inputLabel", "Timezone", "inputPlaceholder", "Select timezone", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "timezone", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], [1, "d-block", "mb-3", "required"], ["class", "col-12 col-md-6 mb-3", 4, "ngFor", "ngForOf"], ["inputType", "text", "inputLabel", "Start Time", "inputPlaceholder", "HH:MM", "formControlName", "startTime", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "text", "inputLabel", "End Time", "inputPlaceholder", "HH:MM", "formControlName", "endTime", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error mt-2", 4, "ngIf"], [1, "p-error", "block"], ["inputType", "toggle", 3, "toggleClick", "hasLabel", "inputLabel", "toggleValue"], [1, "p-error", "mt-2"]],
    template: function BusinessCalendarFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "p-toast");
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "app-button", 3);
        \u0275\u0275listener("btnClick", function BusinessCalendarFormComponent_Template_app_button_btnClick_4_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(5, BusinessCalendarFormComponent_div_5_Template, 3, 4, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, BusinessCalendarFormComponent_div_6_Template, 2, 0, "div", 5)(7, BusinessCalendarFormComponent_div_7_Template, 37, 29, "div", 6);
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
    dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, FormsModule, ButtonModule, InputTextModule, DropdownModule, InputSwitchModule, CheckboxModule, ToastModule, Toast, CardModule, InputComponent, ButtonComponent, UiLoadingComponent],
    styles: ['.business-calendar-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.business-calendar-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1.5rem}.business-calendar-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.business-calendar-form-container[_ngcontent-%COMP%]     .p-dropdown{width:100%}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessCalendarFormComponent, [{
    type: Component,
    args: [{
      selector: "app-business-calendar-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, FormsModule, ButtonModule, InputTextModule, DropdownModule, InputSwitchModule, CheckboxModule, ToastModule, CardModule, InputComponent, ButtonComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [MessageService],
      template: `<div class="container-fluid business-calendar-form-container">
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
                    <span class="project-font">{{ isViewMode ? 'Business Calendar' : (isEditMode ? 'Edit Business Calendar' : 'Create Business Calendar') }}</span>
                </div>

                <div class="section-content ace-template-container__body">
                    <form [formGroup]="calendarForm" class="calendar-form">
                        <div class="mb-4">
                            <h6 class="text-black fw-bold mb-3">Basic Information</h6>
                            <div class="row">
                                <div class="col-12 mb-3">
                                    <app-input inputType="text" [hasLabel]="true" inputLabel="Calendar Name"
                                        [isMandatory]="true" formControlName="name"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('name')" class="p-error block">{{ getErrorMessage('name') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Timezone"
                                        [isMandatory]="true" inputPlaceholder="Select timezone"
                                        [dropdownData]="timezoneOptions" dropdownOptionId="value"
                                        dropdownOptionValue="label" formControlName="timezone"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('timezone')" class="p-error block">{{ getErrorMessage('timezone') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="toggle" [hasLabel]="true" inputLabel="Active Status"
                                        formControlName="isActive" [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>
                            </div>
                        </div>

                        <div class="mb-4">
                            <h6 class="text-black fw-bold mb-3">Working Schedule</h6>
                            <div class="row">
                                <div class="col-12 mb-3">
                                    <label class="d-block mb-3 required">Working Days</label>
                                    <div class="row">
                                        <div *ngFor="let day of workingDayOptions" class="col-12 col-md-6 mb-3">
                                            <app-input inputType="toggle" [hasLabel]="true" [inputLabel]="day.label"
                                                [toggleValue]="isWorkingDaySelected(day.value)"
                                                (toggleClick)="onWorkingDayToggle(day.value, $event)">
                                            </app-input>
                                        </div>
                                    </div>
                                    <small *ngIf="hasError('workingDays')" class="p-error block">{{ getErrorMessage('workingDays') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="text" [hasLabel]="true" inputLabel="Start Time"
                                        [isMandatory]="true" inputPlaceholder="HH:MM" formControlName="startTime"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('startTime')" class="p-error block">{{ getErrorMessage('startTime') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="text" [hasLabel]="true" inputLabel="End Time"
                                        [isMandatory]="true" inputPlaceholder="HH:MM" formControlName="endTime"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('endTime')" class="p-error block">{{ getErrorMessage('endTime') }}</small>
                                </div>
                            </div>
                            <div *ngIf="getFormError()" class="p-error mt-2">{{ getFormError() }}</div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
`,
      styles: ['.business-calendar-form-container{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.business-calendar-form-container .field{margin-bottom:1.5rem}.business-calendar-form-container .required:after{content:" *";color:red}.business-calendar-form-container ::ng-deep .p-dropdown{width:100%}\n']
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
  BusinessCalendarFormComponent
};
