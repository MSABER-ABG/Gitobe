import {
  AceNotificationService,
  AvailabilityService$1,
  BreadcrumbComponent,
  ButtonComponent,
  CaseDetailsService,
  CommonModule,
  Component,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgModel,
  Router,
  setClassMetadata,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275listener,
  \u0275\u0275property,
  \u0275\u0275pureFunction0,
  \u0275\u0275text,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  minWidth: "136px",
  height: "44px"
});
var _c1 = () => ({
  minWidth: "160px",
  height: "44px"
});
var _c2 = () => ({
  marginBottom: "15px"
});
var DelegationFormComponent = class _DelegationFormComponent {
  availabilityService;
  aceNotification;
  caseDetailsService;
  router;
  userOptions = [];
  delegations = [];
  defaultTenantId;
  newDelegation = {
    userId: "",
    delegateToUserId: "",
    tenantId: "DEFAULT_TENANT",
    startAt: "",
    endAt: ""
  };
  constructor(availabilityService, aceNotification, caseDetailsService, router) {
    this.availabilityService = availabilityService;
    this.aceNotification = aceNotification;
    this.caseDetailsService = caseDetailsService;
    this.router = router;
    this.defaultTenantId = this.availabilityService.getTenantId();
    this.newDelegation.tenantId = this.defaultTenantId;
  }
  ngOnInit() {
    this.loadUsers();
    this.loadDelegations();
  }
  loadUsers() {
    this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").subscribe({
      next: (response) => {
        this.userOptions = (response?.data || []).map((user) => ({
          label: user?.value || user?.label || user?.id,
          value: user?.id
        }));
      },
      error: () => {
        this.userOptions = [];
        this.aceNotification.error("Failed to load users");
      }
    });
  }
  loadDelegations() {
    this.availabilityService.getAllDelegations().subscribe({
      next: (delegations) => {
        this.delegations = delegations ?? [];
      },
      error: () => {
        this.delegations = [];
      }
    });
  }
  addDelegation() {
    if (!this.newDelegation.userId || !this.newDelegation.delegateToUserId || !this.newDelegation.startAt) {
      this.aceNotification.warning("Please fill in the required delegation fields");
      return;
    }
    if (this.newDelegation.delegateToUserId === this.newDelegation.userId) {
      this.aceNotification.warning("Delegated user must be different from the source user");
      return;
    }
    if (this.newDelegation.endAt && new Date(this.newDelegation.endAt) < new Date(this.newDelegation.startAt)) {
      this.aceNotification.warning("End time must be greater than or equal to start time");
      return;
    }
    if (this.hasDuplicateDelegation()) {
      this.aceNotification.warning("An overlapping delegation already exists for the selected users");
      return;
    }
    this.availabilityService.createDelegation(__spreadProps(__spreadValues({}, this.newDelegation), {
      tenantId: this.defaultTenantId
    })).subscribe({
      next: () => {
        this.aceNotification.success("Delegation created successfully");
        this.router.navigate(["/main/availability/delegation"]);
      },
      error: () => this.aceNotification.error("Failed to create delegation")
    });
  }
  goBack() {
    this.router.navigate(["/main/availability/delegation"]);
  }
  hasDuplicateDelegation() {
    const newStart = new Date(this.newDelegation.startAt).getTime();
    const newEnd = this.newDelegation.endAt ? new Date(this.newDelegation.endAt).getTime() : Number.MAX_SAFE_INTEGER;
    return this.delegations.some((delegation) => {
      if (delegation.userId !== this.newDelegation.userId || delegation.delegateToUserId !== this.newDelegation.delegateToUserId) {
        return false;
      }
      const startAt = delegation.startAt ? new Date(delegation.startAt).getTime() : 0;
      const endAt = delegation.endAt ? new Date(delegation.endAt).getTime() : Number.MAX_SAFE_INTEGER;
      return startAt <= newEnd && endAt >= newStart;
    });
  }
  static \u0275fac = function DelegationFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DelegationFormComponent)(\u0275\u0275directiveInject(AvailabilityService$1), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(CaseDetailsService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _DelegationFormComponent,
    selectors: [["app-delegation-form"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 28,
    vars: 24,
    consts: [[1, "delegation-form-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save Delegation", 3, "btnClick", "buttonCustomStyle"], [1, "row", "g-3"], [1, "col-lg-6"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "mb-3"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "User", "inputPlaceholder", "Select User", 3, "ngModelChange", "dropdownData", "ngModel", "filterDropdown", "hasLabel", "inputCustomStyle"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Delegate To", "inputPlaceholder", "Select Delegate", 3, "ngModelChange", "dropdownData", "ngModel", "filterDropdown", "hasLabel", "inputCustomStyle"], ["inputType", "datetime-local", "inputLabel", "Start Time", "inputPlaceholder", "Select Start", 3, "ngModelChange", "ngModel", "hasLabel", "inputCustomStyle"], ["inputType", "datetime-local", "inputLabel", "End Time", "inputPlaceholder", "Select End", 3, "ngModelChange", "ngModel", "hasLabel", "inputCustomStyle"]],
    template: function DelegationFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3);
        \u0275\u0275listener("btnClick", function DelegationFormComponent_Template_app_button_btnClick_3_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 4)(5, "app-button", 5);
        \u0275\u0275listener("btnClick", function DelegationFormComponent_Template_app_button_btnClick_5_listener() {
          return ctx.goBack();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "app-button", 6);
        \u0275\u0275listener("btnClick", function DelegationFormComponent_Template_app_button_btnClick_6_listener() {
          return ctx.addDelegation();
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "div", 7)(8, "div", 8)(9, "div", 9)(10, "div", 10)(11, "span", 11);
        \u0275\u0275text(12, "Delegation Details");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 12)(14, "div", 13)(15, "app-input", 14);
        \u0275\u0275twoWayListener("ngModelChange", function DelegationFormComponent_Template_app_input_ngModelChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newDelegation.userId, $event) || (ctx.newDelegation.userId = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div")(17, "app-input", 15);
        \u0275\u0275twoWayListener("ngModelChange", function DelegationFormComponent_Template_app_input_ngModelChange_17_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newDelegation.delegateToUserId, $event) || (ctx.newDelegation.delegateToUserId = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(18, "div", 8)(19, "div", 9)(20, "div", 10)(21, "span", 11);
        \u0275\u0275text(22, "Delegation Period");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 12)(24, "div", 13)(25, "app-input", 16);
        \u0275\u0275twoWayListener("ngModelChange", function DelegationFormComponent_Template_app_input_ngModelChange_25_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newDelegation.startAt, $event) || (ctx.newDelegation.startAt = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "div")(27, "app-input", 17);
        \u0275\u0275twoWayListener("ngModelChange", function DelegationFormComponent_Template_app_input_ngModelChange_27_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newDelegation.endAt, $event) || (ctx.newDelegation.endAt = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(18, _c0));
        \u0275\u0275advance();
        \u0275\u0275property("buttonCustomStyle", \u0275\u0275pureFunction0(19, _c1));
        \u0275\u0275advance(9);
        \u0275\u0275property("dropdownData", ctx.userOptions);
        \u0275\u0275twoWayProperty("ngModel", ctx.newDelegation.userId);
        \u0275\u0275property("filterDropdown", true)("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(20, _c2));
        \u0275\u0275advance(2);
        \u0275\u0275property("dropdownData", ctx.userOptions);
        \u0275\u0275twoWayProperty("ngModel", ctx.newDelegation.delegateToUserId);
        \u0275\u0275property("filterDropdown", true)("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(21, _c2));
        \u0275\u0275advance(8);
        \u0275\u0275twoWayProperty("ngModel", ctx.newDelegation.startAt);
        \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(22, _c2));
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.newDelegation.endAt);
        \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(23, _c2));
      }
    },
    dependencies: [CommonModule, FormsModule, NgControlStatus, NgModel, ButtonComponent, InputComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DelegationFormComponent, [{
    type: Component,
    args: [{
      selector: "app-delegation-form",
      standalone: true,
      imports: [CommonModule, FormsModule, BreadcrumbComponent, ButtonComponent, InputComponent],
      template: `<div class="delegation-form-page">\r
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
                buttonText="Save Delegation"\r
                (btnClick)="addDelegation()">\r
            </app-button>\r
        </div>\r
    </div>\r
\r
    <!-- \u2500\u2500 Two-card form body \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 -->\r
    <div class="row g-3">\r
\r
        <!-- Left: who is delegating and to whom -->\r
        <div class="col-lg-6">\r
            <div class="section-container ace-template-container">\r
                <div class="section-title ace-template-container__header">\r
                    <span class="project-font">Delegation Details</span>\r
                </div>\r
                <div class="section-content ace-template-container__body">\r
\r
                    <div class="mb-3">\r
                        <app-input\r
                            inputType="dropdown"\r
                            [dropdownData]="userOptions"\r
                            [(ngModel)]="newDelegation.userId"\r
                            dropdownOptionValue="label"\r
                            dropdownOptionId="value"\r
                            inputLabel="User"\r
                            inputPlaceholder="Select User"\r
                            [filterDropdown]="true"\r
                            [hasLabel]="true"\r
                            [inputCustomStyle]="{ marginBottom: '15px' }">\r
                        </app-input>\r
                    </div>\r
\r
                    <div>\r
                        <app-input\r
                            inputType="dropdown"\r
                            [dropdownData]="userOptions"\r
                            [(ngModel)]="newDelegation.delegateToUserId"\r
                            dropdownOptionValue="label"\r
                            dropdownOptionId="value"\r
                            inputLabel="Delegate To"\r
                            inputPlaceholder="Select Delegate"\r
                            [filterDropdown]="true"\r
                            [hasLabel]="true"\r
                            [inputCustomStyle]="{ marginBottom: '15px' }">\r
                        </app-input>\r
                    </div>\r
\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Right: time window for the delegation -->\r
        <div class="col-lg-6">\r
            <div class="section-container ace-template-container">\r
                <div class="section-title ace-template-container__header">\r
                    <span class="project-font">Delegation Period</span>\r
                </div>\r
                <div class="section-content ace-template-container__body">\r
\r
                    <div class="mb-3">\r
                        <app-input\r
                            inputType="datetime-local"\r
                            [(ngModel)]="newDelegation.startAt"\r
                            inputLabel="Start Time"\r
                            inputPlaceholder="Select Start"\r
                            [hasLabel]="true"\r
                            [inputCustomStyle]="{ marginBottom: '15px' }">\r
                        </app-input>\r
                    </div>\r
\r
                    <div>\r
                        <app-input\r
                            inputType="datetime-local"\r
                            [(ngModel)]="newDelegation.endAt"\r
                            inputLabel="End Time"\r
                            inputPlaceholder="Select End"\r
                            [hasLabel]="true"\r
                            [inputCustomStyle]="{ marginBottom: '15px' }">\r
                        </app-input>\r
                    </div>\r
\r
                </div>\r
            </div>\r
        </div>\r
\r
    </div>\r
\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}\n"]
    }]
  }], () => [{
    type: AvailabilityService$1
  }, {
    type: AceNotificationService
  }, {
    type: CaseDetailsService
  }, {
    type: Router
  }], null);
})();
export {
  DelegationFormComponent
};
