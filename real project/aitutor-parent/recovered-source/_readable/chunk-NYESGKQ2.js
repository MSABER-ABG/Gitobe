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
function TeamFormComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function TeamFormComponent_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function TeamFormComponent_div_4_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1, " Team ID is required. ");
    \u0275\u0275elementEnd();
  }
}
function TeamFormComponent_div_4_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1, " Team Name is required. ");
    \u0275\u0275elementEnd();
  }
}
function TeamFormComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, TeamFormComponent_div_4_div_1_Template, 2, 1, "div", 7);
    \u0275\u0275elementStart(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function TeamFormComponent_div_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(3, "div", 9)(4, "h3", 10);
    \u0275\u0275text(5, "Team Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 11)(7, "div", 12);
    \u0275\u0275element(8, "app-input", 13);
    \u0275\u0275template(9, TeamFormComponent_div_4_div_9_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 12);
    \u0275\u0275element(11, "app-input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 16);
    \u0275\u0275element(13, "app-input", 17);
    \u0275\u0275template(14, TeamFormComponent_div_4_div_14_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 16);
    \u0275\u0275element(16, "app-input", 18);
    \u0275\u0275elementStart(17, "p", 19);
    \u0275\u0275text(18, "Enter the numeric ID of the user.");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(19, "div", 20)(20, "app-ui-button", 21);
    \u0275\u0275listener("onClick", function TeamFormComponent_div_4_Template_app_ui_button_onClick_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "app-ui-button", 22);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.teamForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("disabledInput", ctx_r1.isEditMode());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("teamId"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", \u0275\u0275pureFunction2(17, _c2, \u0275\u0275pureFunction0(15, _c0), \u0275\u0275pureFunction0(16, _c1)));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("teamName"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true);
    \u0275\u0275advance(5);
    \u0275\u0275property("label", ctx_r1.isEditMode() ? "Update Team" : "Create Team")("loading", ctx_r1.submitting());
  }
}
var TeamFormComponent = class _TeamFormComponent {
  fb;
  slaConfigService;
  router;
  route;
  teamForm;
  isEditMode = signal(false);
  loading = signal(false);
  submitting = signal(false);
  error = signal(null);
  teamId = null;
  destroy$ = new Subject();
  constructor(fb, slaConfigService, router, route) {
    this.fb = fb;
    this.slaConfigService = slaConfigService;
    this.router = router;
    this.route = route;
    this.teamForm = this.fb.group({
      teamId: ["", [Validators.required, Validators.maxLength(50)]],
      teamName: ["", [Validators.required, Validators.maxLength(200)]],
      teamLeadUserId: [""],
      // Optional
      status: ["ACTIVE", Validators.required]
    });
  }
  ngOnInit() {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      if (params["id"]) {
        this.isEditMode.set(true);
        this.teamId = +params["id"];
        this.loadTeam(this.teamId);
        this.teamForm.get("teamId")?.disable();
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadTeam(id) {
    this.loading.set(true);
    this.slaConfigService.getTeamById(id).pipe(tap((team) => {
      if (team) {
        this.teamForm.patchValue({
          teamId: team.teamId,
          teamName: team.teamName,
          teamLeadUserId: team.teamLeadUserId,
          status: team.status
        });
      }
      this.loading.set(false);
    }), catchError((err) => {
      this.error.set("Failed to load team details.");
      this.loading.set(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onSubmit() {
    if (this.teamForm.invalid) {
      this.teamForm.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    const formValue = this.teamForm.getRawValue();
    if (this.isEditMode()) {
      const request = {
        teamName: formValue.teamName,
        teamLeadUserId: formValue.teamLeadUserId || null,
        status: formValue.status
      };
      this.slaConfigService.updateTeam(this.teamId, request).pipe(tap(() => {
        this.submitting.set(false);
        this.router.navigate(["/main/sla/config/teams"]);
      }), catchError((err) => {
        this.error.set("Failed to update team. " + (err.error?.message || ""));
        this.submitting.set(false);
        return of(null);
      }), takeUntil(this.destroy$)).subscribe();
    } else {
      const request = {
        teamId: formValue.teamId,
        teamName: formValue.teamName,
        teamLeadUserId: formValue.teamLeadUserId || null,
        status: formValue.status
      };
      this.slaConfigService.createTeam(request).pipe(tap(() => {
        this.submitting.set(false);
        this.router.navigate(["/main/sla/config/teams"]);
      }), catchError((err) => {
        this.error.set("Failed to create team. " + (err.error?.message || ""));
        this.submitting.set(false);
        return of(null);
      }), takeUntil(this.destroy$)).subscribe();
    }
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/teams"]);
  }
  isInvalid(fieldName) {
    const field = this.teamForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
  static \u0275fac = function TeamFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TeamFormComponent,
    selectors: [["app-team-form"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 5,
    vars: 4,
    consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-users", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-3xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-3xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "form-section"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "Team ID", "inputPlaceholder", "e.g. T-001", "formControlName", "teamId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "status", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "form-group", "md:col-span-2"], ["inputType", "text", "inputLabel", "Team Name", "inputPlaceholder", "Enter team name", "formControlName", "teamName", 3, "hasLabel", "isMandatory"], ["inputType", "number", "inputLabel", "Team Lead User ID", "inputPlaceholder", "Enter user ID (optional)", "formControlName", "teamLeadUserId", 3, "hasLabel"], [1, "text-xs", "text-gray-500", "mt-1"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]],
    template: function TeamFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-page-header", 1);
        \u0275\u0275elementStart(2, "div", 2);
        \u0275\u0275template(3, TeamFormComponent_div_3_Template, 2, 0, "div", 3)(4, TeamFormComponent_div_4_Template, 22, 20, "div", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? "Edit Team" : "Create Team")("showBreadcrumbs", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    },
    dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
    styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TeamFormComponent, [{
    type: Component,
    args: [{
      selector: "app-team-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      template: `<div class="h-full flex flex-col">
    <app-page-header [title]="isEditMode() ? 'Edit Team' : 'Create Team'" icon="pi pi-users" [showBreadcrumbs]="true">
    </app-page-header>

    <div class="flex-1 overflow-auto p-4">
        <div *ngIf="loading()" class="flex justify-center p-8">
            <app-ui-loading></app-ui-loading>
        </div>

        <div *ngIf="!loading()" class="max-w-3xl mx-auto">
            <div *ngIf="error()" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative">
                {{ error() }}
            </div>

            <form [formGroup]="teamForm" (ngSubmit)="onSubmit()">
                <div class="form-section">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">Team Details</h3>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <!-- Team ID -->
                        <div class="form-group">
                            <app-input inputType="text" [hasLabel]="true" inputLabel="Team ID" [isMandatory]="true"
                                inputPlaceholder="e.g. T-001" [disabledInput]="isEditMode()" formControlName="teamId">
                            </app-input>
                            <div *ngIf="isInvalid('teamId')" class="error-message">
                                Team ID is required.
                            </div>
                        </div>

                        <!-- Status -->
                        <div class="form-group">
                            <app-input inputType="dropdown" [hasLabel]="true" inputLabel="Status" [isMandatory]="true"
                                [dropdownData]="[{ id: 'ACTIVE', value: 'Active' }, { id: 'INACTIVE', value: 'Inactive' }]"
                                dropdownOptionId="id" dropdownOptionValue="value" formControlName="status"></app-input>
                        </div>

                        <!-- Team Name -->
                        <div class="form-group md:col-span-2">
                            <app-input inputType="text" [hasLabel]="true" inputLabel="Team Name" [isMandatory]="true"
                                inputPlaceholder="Enter team name" formControlName="teamName"></app-input>
                            <div *ngIf="isInvalid('teamName')" class="error-message">
                                Team Name is required.
                            </div>
                        </div>

                        <!-- Team Lead User ID -->
                        <div class="form-group md:col-span-2">
                            <app-input inputType="number" [hasLabel]="true" inputLabel="Team Lead User ID"
                                inputPlaceholder="Enter user ID (optional)" formControlName="teamLeadUserId">
                            </app-input>
                            <p class="text-xs text-gray-500 mt-1">Enter the numeric ID of the user.</p>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end gap-3 mt-6">
                    <app-ui-button label="Cancel" variant="secondary" type="button" (onClick)="onCancel()">
                    </app-ui-button>
                    <app-ui-button [label]="isEditMode() ? 'Update Team' : 'Create Team'" variant="primary"
                        type="submit" [loading]="submitting()">
                    </app-ui-button>
                </div>
            </form>
        </div>
    </div>
</div>
`,
      styles: [":host{display:block;height:100%}.form-section{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group{@apply mb-4;}.form-label{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message{@apply mt-1 text-sm text-red-600;}\n"]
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
  TeamFormComponent
};
