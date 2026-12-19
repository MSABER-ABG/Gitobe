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
  CommonModule,
  Component,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgIf,
  ReactiveFormsModule,
  Router,
  Subject,
  Validators,
  catchError,
  finalize,
  of,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  \u0275NgNoValidate,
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
  \u0275\u0275pureFunction2,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
var _c0 = () => ({
  id: "ACTIVE",
  value: "Active"
});
var _c1 = () => ({
  id: "INACTIVE",
  value: "Inactive"
});
var _c2 = (a0, a1) => [a0, a1];
var _c3 = () => ({
  marginBottom: "15px"
});
function UserFormComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function UserFormComponent_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function UserFormComponent_div_4_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1, " User ID is required. ");
    \u0275\u0275elementEnd();
  }
}
function UserFormComponent_div_4_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1, " Username is required. ");
    \u0275\u0275elementEnd();
  }
}
function UserFormComponent_div_4_div_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1, " Valid email is required. ");
    \u0275\u0275elementEnd();
  }
}
function UserFormComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, UserFormComponent_div_4_div_1_Template, 2, 1, "div", 7);
    \u0275\u0275elementStart(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function UserFormComponent_div_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(3, "div", 9)(4, "div", 10)(5, "h3", 11);
    \u0275\u0275text(6, "Basic Information");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 12)(8, "div", 13);
    \u0275\u0275element(9, "app-input", 14);
    \u0275\u0275template(10, UserFormComponent_div_4_div_10_Template, 2, 0, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 13);
    \u0275\u0275element(12, "app-input", 16);
    \u0275\u0275template(13, UserFormComponent_div_4_div_13_Template, 2, 0, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 13);
    \u0275\u0275element(15, "app-input", 17);
    \u0275\u0275template(16, UserFormComponent_div_4_div_16_Template, 2, 0, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 13);
    \u0275\u0275element(18, "app-input", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 13);
    \u0275\u0275element(20, "app-input", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 13);
    \u0275\u0275element(22, "app-input", 20);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 21)(24, "h3", 11);
    \u0275\u0275text(25, "Role & Team");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 13);
    \u0275\u0275element(27, "app-input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 13);
    \u0275\u0275element(29, "app-input", 23);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 21)(31, "h3", 11);
    \u0275\u0275text(32, "Notification Preferences");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 24);
    \u0275\u0275element(34, "app-input", 25)(35, "app-input", 26)(36, "app-input", 27);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 28)(38, "app-ui-button", 29);
    \u0275\u0275listener("onClick", function UserFormComponent_div_4_Template_app_ui_button_onClick_38_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(39, "app-ui-button", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.userForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("disabledInput", ctx_r1.isEditMode());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("userId"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("username"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("email"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", \u0275\u0275pureFunction2(32, _c2, \u0275\u0275pureFunction0(30, _c0), \u0275\u0275pureFunction0(31, _c1)));
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.userRoleOptions);
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("dropdownData", ctx_r1.teams());
    \u0275\u0275advance(5);
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(35, _c3));
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(36, _c3));
    \u0275\u0275advance();
    \u0275\u0275property("hasLabel", true)("inputCustomStyle", \u0275\u0275pureFunction0(37, _c3));
    \u0275\u0275advance(3);
    \u0275\u0275property("label", ctx_r1.isEditMode() ? "Update User" : "Create User")("loading", ctx_r1.submitting());
  }
}
var UserRole;
(function(UserRole2) {
  UserRole2["ADMIN"] = "ADMIN";
  UserRole2["SLA_MANAGER"] = "SLA_MANAGER";
  UserRole2["TEAM_LEAD"] = "TEAM_LEAD";
  UserRole2["AGENT"] = "AGENT";
  UserRole2["REPORTER"] = "REPORTER";
})(UserRole || (UserRole = {}));
var UserFormComponent = class _UserFormComponent {
  fb;
  slaConfigService;
  router;
  route;
  userForm;
  isEditMode = signal(false);
  loading = signal(false);
  submitting = signal(false);
  error = signal(null);
  userId = null;
  teams = signal([]);
  userRoles = Object.values(UserRole);
  userRoleOptions = Object.values(UserRole).map((role) => ({
    id: role,
    value: role
  }));
  destroy$ = new Subject();
  constructor(fb, slaConfigService, router, route) {
    this.fb = fb;
    this.slaConfigService = slaConfigService;
    this.router = router;
    this.route = route;
    this.userForm = this.fb.group({
      userId: ["", [Validators.required, Validators.maxLength(50)]],
      username: ["", [Validators.required, Validators.maxLength(100)]],
      email: ["", [Validators.required, Validators.email, Validators.maxLength(100)]],
      fullName: ["", Validators.maxLength(200)],
      role: [UserRole.AGENT, Validators.required],
      teamId: [null],
      phoneNumber: ["", Validators.maxLength(20)],
      status: ["ACTIVE", Validators.required],
      emailNotificationsEnabled: [true],
      smsNotificationsEnabled: [false],
      inAppNotificationsEnabled: [true]
    });
  }
  ngOnInit() {
    this.loadTeams();
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      if (params["id"]) {
        this.isEditMode.set(true);
        this.userId = +params["id"];
        this.loadUser(this.userId);
        this.userForm.get("userId")?.disable();
        this.userForm.get("username")?.disable();
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadTeams() {
    this.slaConfigService.getAllTeams(0, 100).pipe(tap((response) => {
      this.teams.set(response.content || []);
    }), catchError(() => of([])), takeUntil(this.destroy$)).subscribe();
  }
  loadUser(id) {
    this.loading.set(true);
    this.slaConfigService.getUserById(id).pipe(tap((user) => {
      if (user) {
        this.userForm.patchValue({
          userId: user.userId,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          teamId: user.teamId,
          phoneNumber: user.phoneNumber,
          status: user.status,
          emailNotificationsEnabled: user.emailNotificationsEnabled,
          smsNotificationsEnabled: user.smsNotificationsEnabled,
          inAppNotificationsEnabled: user.inAppNotificationsEnabled
        });
        if (this.isEditMode()) {
          this.userForm.get("username")?.enable();
        }
      }
      this.loading.set(false);
    }), catchError((err) => {
      this.error.set("Failed to load user details.");
      this.loading.set(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    const formValue = this.userForm.getRawValue();
    if (this.isEditMode()) {
      const request = {
        // userId is not updatable
        username: formValue.username,
        email: formValue.email,
        fullName: formValue.fullName,
        role: formValue.role,
        teamId: formValue.teamId || null,
        phoneNumber: formValue.phoneNumber,
        status: formValue.status,
        emailNotificationsEnabled: formValue.emailNotificationsEnabled,
        smsNotificationsEnabled: formValue.smsNotificationsEnabled,
        inAppNotificationsEnabled: formValue.inAppNotificationsEnabled
      };
      this.slaConfigService.updateUser(this.userId, request).pipe(tap(() => {
        this.router.navigate(["/main/sla/config/users"]);
      }), catchError((err) => {
        this.error.set("Failed to update user. " + (err.error?.message || ""));
        return of(null);
      }), finalize(() => this.submitting.set(false)), takeUntil(this.destroy$)).subscribe();
    } else {
      const request = {
        userId: formValue.userId,
        username: formValue.username,
        email: formValue.email,
        fullName: formValue.fullName,
        role: formValue.role,
        teamId: formValue.teamId || null,
        phoneNumber: formValue.phoneNumber,
        status: formValue.status,
        emailNotificationsEnabled: formValue.emailNotificationsEnabled,
        smsNotificationsEnabled: formValue.smsNotificationsEnabled,
        inAppNotificationsEnabled: formValue.inAppNotificationsEnabled
      };
      this.slaConfigService.createUser(request).pipe(tap(() => {
        this.router.navigate(["/main/sla/config/users"]);
      }), catchError((err) => {
        this.error.set("Failed to create user. " + (err.error?.message || ""));
        return of(null);
      }), finalize(() => this.submitting.set(false)), takeUntil(this.destroy$)).subscribe();
    }
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/users"]);
  }
  isInvalid(fieldName) {
    const field = this.userForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
  static \u0275fac = function UserFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UserFormComponent,
    selectors: [["app-user-form"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 5,
    vars: 4,
    consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-user", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-4xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-4xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-6"], [1, "form-section", "md:col-span-2"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "User ID", "inputPlaceholder", "e.g. U-001", "formControlName", "userId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "text", "inputLabel", "Username", "inputPlaceholder", "Enter username", "formControlName", "username", 3, "hasLabel", "isMandatory"], ["inputType", "email", "inputLabel", "Email", "inputPlaceholder", "email@example.com", "formControlName", "email", 3, "hasLabel", "isMandatory"], ["inputType", "text", "inputLabel", "Full Name", "inputPlaceholder", "John Doe", "formControlName", "fullName", 3, "hasLabel"], ["inputType", "text", "inputLabel", "Phone Number", "inputPlaceholder", "+1234567890", "formControlName", "phoneNumber", 3, "hasLabel"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "status", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "form-section"], ["inputType", "dropdown", "inputLabel", "Role", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "role", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Team", "inputPlaceholder", "Select a team...", "dropdownOptionId", "id", "dropdownOptionValue", "teamName", "formControlName", "teamId", 3, "hasLabel", "dropdownData"], [1, "form-checkbox-group"], ["inputType", "toggle", "inputLabel", "Email Notifications", "formControlName", "emailNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "SMS Notifications", "formControlName", "smsNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "In-App Notifications", "formControlName", "inAppNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]],
    template: function UserFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-page-header", 1);
        \u0275\u0275elementStart(2, "div", 2);
        \u0275\u0275template(3, UserFormComponent_div_3_Template, 2, 0, "div", 3)(4, UserFormComponent_div_4_Template, 40, 38, "div", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? "Edit User" : "Create User")("showBreadcrumbs", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    },
    dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
    styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.form-checkbox-group[_ngcontent-%COMP%]{@apply flex flex-col space-y-2;}.checkbox-label[_ngcontent-%COMP%]{@apply flex items-center space-x-2 text-sm text-gray-700;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserFormComponent, [{
    type: Component,
    args: [{
      selector: "app-user-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      template: `<div class="h-full flex flex-col">
    <app-page-header [title]="isEditMode() ? 'Edit User' : 'Create User'" icon="pi pi-user" [showBreadcrumbs]="true">
    </app-page-header>

    <div class="flex-1 overflow-auto p-4">
        <div *ngIf="loading()" class="flex justify-center p-8">
            <app-ui-loading></app-ui-loading>
        </div>

        <div *ngIf="!loading()" class="max-w-4xl mx-auto">
            <div *ngIf="error()" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative">
                {{ error() }}
            </div>

            <form [formGroup]="userForm" (ngSubmit)="onSubmit()">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Basic Info -->
                    <div class="form-section md:col-span-2">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <!-- User ID -->
                            <div class="form-group">
                                <app-input inputType="text" [hasLabel]="true" inputLabel="User ID"
                                    [isMandatory]="true" inputPlaceholder="e.g. U-001"
                                    [disabledInput]="isEditMode()" formControlName="userId"></app-input>
                                <div *ngIf="isInvalid('userId')" class="error-message">
                                    User ID is required.
                                </div>
                            </div>

                            <!-- Username -->
                            <div class="form-group">
                                <app-input inputType="text" [hasLabel]="true" inputLabel="Username"
                                    [isMandatory]="true" inputPlaceholder="Enter username"
                                    formControlName="username"></app-input>
                                <div *ngIf="isInvalid('username')" class="error-message">
                                    Username is required.
                                </div>
                            </div>

                            <!-- Email -->
                            <div class="form-group">
                                <app-input inputType="email" [hasLabel]="true" inputLabel="Email"
                                    [isMandatory]="true" inputPlaceholder="email@example.com"
                                    formControlName="email"></app-input>
                                <div *ngIf="isInvalid('email')" class="error-message">
                                    Valid email is required.
                                </div>
                            </div>

                            <!-- Full Name -->
                            <div class="form-group">
                                <app-input inputType="text" [hasLabel]="true" inputLabel="Full Name"
                                    inputPlaceholder="John Doe" formControlName="fullName"></app-input>
                            </div>

                            <!-- Phone Number -->
                            <div class="form-group">
                                <app-input inputType="text" [hasLabel]="true" inputLabel="Phone Number"
                                    inputPlaceholder="+1234567890" formControlName="phoneNumber"></app-input>
                            </div>

                            <!-- Status -->
                            <div class="form-group">
                                <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Status"
                                    [isMandatory]="true"
                                    [dropdownData]="[{ id: 'ACTIVE', value: 'Active' }, { id: 'INACTIVE', value: 'Inactive' }]"
                                    dropdownOptionId="id" dropdownOptionValue="value"
                                    formControlName="status"></app-input>
                            </div>
                        </div>
                    </div>

                    <!-- Role & Team -->
                    <div class="form-section">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Role & Team</h3>

                        <!-- Role -->
                        <div class="form-group">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Role" [isMandatory]="true"
                                [dropdownData]="userRoleOptions" dropdownOptionId="id" dropdownOptionValue="value"
                                formControlName="role"></app-input>
                        </div>

                        <!-- Team -->
                        <div class="form-group">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Team"
                                inputPlaceholder="Select a team..." [dropdownData]="teams()" dropdownOptionId="id"
                                dropdownOptionValue="teamName" formControlName="teamId"></app-input>
                        </div>
                    </div>

                    <!-- Notifications -->
                    <div class="form-section">
                        <h3 class="text-lg font-medium text-gray-900 mb-4">Notification Preferences</h3>

                        <div class="form-checkbox-group">
                            <app-input inputType="toggle" [hasLabel]="true" inputLabel="Email Notifications"
                                formControlName="emailNotificationsEnabled"
                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>

                            <app-input inputType="toggle" [hasLabel]="true" inputLabel="SMS Notifications"
                                formControlName="smsNotificationsEnabled"
                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>

                            <app-input inputType="toggle" [hasLabel]="true" inputLabel="In-App Notifications"
                                formControlName="inAppNotificationsEnabled"
                                [inputCustomStyle]="{marginBottom: '15px'}"></app-input>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end gap-3 mt-6">
                    <app-ui-button label="Cancel" variant="secondary" type="button" (onClick)="onCancel()">
                    </app-ui-button>
                    <app-ui-button [label]="isEditMode() ? 'Update User' : 'Create User'" variant="primary"
                        type="submit" [loading]="submitting()">
                    </app-ui-button>
                </div>
            </form>
        </div>
    </div>
</div>
`,
      styles: [":host{display:block;height:100%}.form-section{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group{@apply mb-4;}.form-label{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.form-checkbox-group{@apply flex flex-col space-y-2;}.checkbox-label{@apply flex items-center space-x-2 text-sm text-gray-700;}.error-message{@apply mt-1 text-sm text-red-600;}\n"]
    }]
  }], () => [{
    type: FormBuilder
  }, {
    type: SlaConfigService
  }, {
    type: Router
  }, {
    type: ActivatedRoute
  }], null);
})();
export {
  UserFormComponent
};
