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
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  HolidayType
} from "./chunk-F7OYOQ5Z.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  ActivatedRoute,
  ButtonComponent,
  ButtonModule,
  CalendarModule,
  CardModule,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  CommonModule,
  Component,
  DropdownModule,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  InputSwitchModule,
  InputTextModule,
  MessageService,
  NgControlStatus,
  NgControlStatusGroup,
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
function HolidayFormComponent_div_5_app_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 11);
    \u0275\u0275listener("btnClick", function HolidayFormComponent_div_5_app_button_2_Template_app_button_btnClick_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.resetForm());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(1, _c0));
  }
}
function HolidayFormComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-button", 8);
    \u0275\u0275listener("btnClick", function HolidayFormComponent_div_5_Template_app_button_btnClick_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, HolidayFormComponent_div_5_app_button_2_Template, 1, 2, "app-button", 9);
    \u0275\u0275elementStart(3, "app-button", 10);
    \u0275\u0275listener("btnClick", function HolidayFormComponent_div_5_Template_app_button_btnClick_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSave());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(3, _c0));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.isEditMode);
    \u0275\u0275advance();
    \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(4, _c0));
  }
}
function HolidayFormComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function HolidayFormComponent_div_7_small_14_Template(rf, ctx) {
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
function HolidayFormComponent_div_7_small_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("date"));
  }
}
function HolidayFormComponent_div_7_small_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getErrorMessage("businessCalendarId"));
  }
}
function HolidayFormComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "div", 16)(4, "span", 17);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 18)(7, "form", 19)(8, "div", 20)(9, "h6", 21);
    \u0275\u0275text(10, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 13)(12, "div", 22);
    \u0275\u0275element(13, "app-input", 23);
    \u0275\u0275template(14, HolidayFormComponent_div_7_small_14_Template, 2, 1, "small", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 25);
    \u0275\u0275element(16, "app-input", 26);
    \u0275\u0275template(17, HolidayFormComponent_div_7_small_17_Template, 2, 1, "small", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 25);
    \u0275\u0275element(19, "app-input", 27);
    \u0275\u0275template(20, HolidayFormComponent_div_7_small_20_Template, 2, 1, "small", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 25);
    \u0275\u0275element(22, "app-input", 28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 25);
    \u0275\u0275element(24, "app-input", 29);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 20)(26, "h6", 21);
    \u0275\u0275text(27, "Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 13)(29, "div", 22);
    \u0275\u0275element(30, "app-input", 30);
    \u0275\u0275elementEnd()()()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.isViewMode ? "Holiday" : ctx_r1.isEditMode ? "Edit Holiday" : "Create Holiday");
    \u0275\u0275advance(2);
    \u0275\u0275property("formGroup", ctx_r1.holidayForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(24, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("name"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("inputCustomStyle", \u0275\u0275pureFunction0(25, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("date"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.calendarOptions)("inputCustomStyle", \u0275\u0275pureFunction0(26, _c1));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.hasError("businessCalendarId"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.typeOptions)("inputCustomStyle", \u0275\u0275pureFunction0(27, _c1));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(28, _c1));
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("rows", "4")("inputCustomStyle", \u0275\u0275pureFunction0(29, _c1));
  }
}
var HolidayFormComponent = class _HolidayFormComponent {
  fb;
  slaConfigService;
  messageService;
  router;
  route;
  cdr;
  MAX_NAME_LENGTH = 100;
  MAX_DESCRIPTION_LENGTH = 500;
  holidayForm;
  loading = false;
  saving = false;
  holidayId = null;
  isEditMode = false;
  isViewMode = false;
  breadcrumbItems = [];
  businessCalendars = [];
  calendarOptions = [];
  typeOptions = [{
    label: "One-time",
    value: HolidayType.ONE_TIME
  }, {
    label: "Recurring (Annual)",
    value: HolidayType.RECURRING
  }];
  HolidayType = HolidayType;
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
    this.loadBusinessCalendars();
    this.detectMode();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  initializeForm() {
    this.holidayForm = this.fb.group({
      name: ["", [Validators.required, Validators.maxLength(this.MAX_NAME_LENGTH)]],
      date: [null, [Validators.required]],
      businessCalendarId: [null, [Validators.required]],
      type: [HolidayType.ONE_TIME, [Validators.required]],
      isActive: [true],
      description: ["", [Validators.maxLength(this.MAX_DESCRIPTION_LENGTH)]]
    });
  }
  loadBusinessCalendars() {
    this.slaConfigService.getAllBusinessCalendars().pipe(tap((calendars) => {
      this.businessCalendars = calendars.filter((cal) => cal.isActive);
      this.calendarOptions = calendars.map((cal) => ({
        label: cal.name,
        value: cal.id
      }));
      this.cdr.markForCheck();
    }), catchError((error) => {
      this.messageService.add({
        severity: "error",
        summary: "Error",
        detail: "Failed to load calendars"
      });
      return of([]);
    }), takeUntil(this.destroy$)).subscribe();
  }
  detectMode() {
    const id = this.route.snapshot.paramMap.get("id");
    const isEditRoute = this.route.snapshot.url.some((segment) => segment.path === "edit");
    if (id) {
      this.holidayId = parseInt(id, 10);
      const url = this.router.url;
      this.isEditMode = url.endsWith("/edit");
      this.isViewMode = !this.isEditMode;
      this.loadHoliday(this.holidayId);
    }
    this.updateBreadcrumb();
  }
  updateBreadcrumb() {
    this.breadcrumbItems = [{
      label: "Configuration",
      url: "/main/sla/config"
    }, {
      label: "Holidays",
      url: "/main/sla/config/holidays"
    }];
    if (this.isViewMode) {
      this.breadcrumbItems.push({
        label: "View Holiday"
      });
    } else if (this.isEditMode) {
      this.breadcrumbItems.push({
        label: "Edit Holiday"
      });
    } else {
      this.breadcrumbItems.push({
        label: "Create Holiday"
      });
    }
  }
  loadHoliday(id) {
    this.loading = true;
    this.cdr.markForCheck();
    this.slaConfigService.getHolidayById(id).pipe(tap((holiday) => {
      if (holiday) {
        this.patchFormValues(holiday);
        if (this.isViewMode) {
          this.holidayForm.disable();
        }
      } else {
      }
      this.loading = false;
      this.cdr.markForCheck();
    }), catchError(() => {
      this.loading = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  patchFormValues(holiday) {
    this.holidayForm.patchValue({
      name: holiday.name,
      date: new Date(holiday.date),
      businessCalendarId: holiday.businessCalendarId,
      type: holiday.type,
      isActive: holiday.isActive,
      description: holiday.description || ""
    });
  }
  onSave(createAnother = false) {
    if (this.holidayForm.invalid) {
      this.holidayForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.cdr.markForCheck();
    const formValue = this.holidayForm.value;
    const request = {
      name: formValue.name,
      date: this.formatDateForApi(formValue.date),
      businessCalendarId: formValue.businessCalendarId,
      type: formValue.type,
      isActive: formValue.isActive,
      description: formValue.description
    };
    const saveObs = this.isEditMode && this.holidayId ? this.slaConfigService.updateHoliday(this.holidayId, request) : this.slaConfigService.createHoliday(request);
    saveObs.pipe(tap((res) => {
      this.messageService.add({
        severity: "success",
        summary: "Success",
        detail: "Saved successfully"
      });
      this.saving = false;
      if (createAnother) {
        this.holidayForm.reset({
          isActive: true,
          type: HolidayType.ONE_TIME
        });
      } else {
        this.router.navigate(["/main/sla/config/holidays"]);
      }
      this.cdr.markForCheck();
    }), catchError(() => {
      this.messageService.add({
        severity: "error",
        summary: "Error",
        detail: "Failed to save"
      });
      this.saving = false;
      this.cdr.markForCheck();
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/holidays"]);
  }
  resetForm() {
    this.holidayForm.reset({
      isActive: true,
      type: HolidayType.ONE_TIME
    });
  }
  hasError(field) {
    const control = this.holidayForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
  getErrorMessage(field) {
    const control = this.holidayForm.get(field);
    if (control?.hasError("required")) return "Field is required";
    if (control?.hasError("maxlength")) return "Too long";
    return "";
  }
  formatDateForApi(date) {
    if (!date) return "";
    return date.toISOString().split("T")[0];
  }
  static \u0275fac = function HolidayFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HolidayFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(MessageService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _HolidayFormComponent,
    selectors: [["app-holiday-form"]],
    standalone: true,
    features: [\u0275\u0275ProvidersFeature([MessageService]), \u0275\u0275StandaloneFeature],
    decls: 8,
    vars: 3,
    consts: [[1, "container-fluid", "holiday-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reset", 3, "buttonCustomStyle", "btnClick", 4, "ngIf"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reset", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "holiday-form", 3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "mb-3"], ["inputType", "text", "inputLabel", "Holiday Name", "inputPlaceholder", "Enter name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error block", 4, "ngIf"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "date", "inputLabel", "Date", "formControlName", "date", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "inputPlaceholder", "Select calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "businessCalendarId", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "type", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], ["inputType", "textarea", "inputLabel", "Description", "formControlName", "description", 3, "hasLabel", "rows", "inputCustomStyle"], [1, "p-error", "block"]],
    template: function HolidayFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "p-toast");
        \u0275\u0275elementStart(2, "div", 1)(3, "div", 2)(4, "app-button", 3);
        \u0275\u0275listener("btnClick", function HolidayFormComponent_Template_app_button_btnClick_4_listener() {
          return ctx.onCancel();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(5, HolidayFormComponent_div_5_Template, 4, 5, "div", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, HolidayFormComponent_div_6_Template, 2, 0, "div", 5)(7, HolidayFormComponent_div_7_Template, 31, 30, "div", 6);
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
    dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, ButtonModule, InputTextModule, DropdownModule, InputSwitchModule, CalendarModule, InputTextareaModule, RadioButtonModule, ToastModule, Toast, CardModule, InputComponent, ButtonComponent, UiLoadingComponent],
    styles: ['.holiday-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.holiday-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1.5rem}.holiday-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:var(--danger-color, red)}.holiday-form-container[_ngcontent-%COMP%]     .p-calendar{width:100%}.holiday-form-container[_ngcontent-%COMP%]     .p-dropdown{width:100%}.holiday-form-container[_ngcontent-%COMP%]     .p-inputtext{width:100%}'],
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayFormComponent, [{
    type: Component,
    args: [{
      selector: "app-holiday-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, DropdownModule, InputSwitchModule, CalendarModule, InputTextareaModule, RadioButtonModule, ToastModule, CardModule, InputComponent, ButtonComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [MessageService],
      template: `<div class="container-fluid holiday-form-container">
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
            <app-button *ngIf="!isEditMode" [buttonCustomStyle]="{ minWidth: '136px', height: '44px' }"
                buttonType="button" buttonMainStyle="normal-btn-border" buttonText="Reset"
                (btnClick)="resetForm()"></app-button>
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
                    <span class="project-font">{{ isViewMode ? 'Holiday' : (isEditMode ? 'Edit Holiday' : 'Create Holiday') }}</span>
                </div>

                <div class="section-content ace-template-container__body">
                    <form [formGroup]="holidayForm" class="holiday-form">
                        <div class="mb-4">
                            <h6 class="text-black fw-bold mb-3">Basic Information</h6>
                            <div class="row">
                                <div class="col-12 mb-3">
                                    <app-input inputType="text" [hasLabel]="true" inputLabel="Holiday Name"
                                        [isMandatory]="true" inputPlaceholder="Enter name" formControlName="name"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('name')" class="p-error block">{{ getErrorMessage('name') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="date" [hasLabel]="true" inputLabel="Date"
                                        [isMandatory]="true" formControlName="date"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('date')" class="p-error block">{{ getErrorMessage('date') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Business Calendar"
                                        [isMandatory]="true" inputPlaceholder="Select calendar" [dropdownData]="calendarOptions"
                                        dropdownOptionId="value" dropdownOptionValue="label"
                                        formControlName="businessCalendarId"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                    <small *ngIf="hasError('businessCalendarId')" class="p-error block">{{ getErrorMessage('businessCalendarId') }}</small>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Type"
                                        [isMandatory]="true" [dropdownData]="typeOptions"
                                        dropdownOptionId="value" dropdownOptionValue="label"
                                        formControlName="type" [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>

                                <div class="col-12 col-md-6 mb-3">
                                    <app-input inputType="toggle" [hasLabel]="true" inputLabel="Active Status"
                                        formControlName="isActive" [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                                </div>
                            </div>
                        </div>

                        <div class="mb-4">
                            <h6 class="text-black fw-bold mb-3">Details</h6>
                            <div class="row">
                                <div class="col-12 mb-3">
                                    <app-input inputType="textarea" [hasLabel]="true" inputLabel="Description"
                                        [rows]="'4'" formControlName="description"
                                        [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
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
      styles: ['.holiday-form-container{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.holiday-form-container .field{margin-bottom:1.5rem}.holiday-form-container .required:after{content:" *";color:var(--danger-color, red)}.holiday-form-container ::ng-deep .p-calendar{width:100%}.holiday-form-container ::ng-deep .p-dropdown{width:100%}.holiday-form-container ::ng-deep .p-inputtext{width:100%}\n']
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
  HolidayFormComponent
};
