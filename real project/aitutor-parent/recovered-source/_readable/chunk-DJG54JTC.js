import {
  AvailabilityService$1,
  ButtonModule,
  CaseDetailsService,
  CommonModule,
  Component,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgModel,
  Router,
  SharedService,
  ToastrService,
  setClassMetadata,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275listener,
  \u0275\u0275property,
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
var VacationCreateComponent = class _VacationCreateComponent {
  availabilityService;
  toastService;
  router;
  sharedService;
  caseDetailsService;
  defaultTenantId = localStorage.getItem("tenantId") || "DEFAULT_TENANT";
  newVacation = {
    userId: "",
    tenantId: this.defaultTenantId,
    startAt: "",
    endAt: "",
    type: "VACATION",
    status: "PENDING"
  };
  userOptions = [];
  typeOptions = [{
    label: "Vacation",
    value: "VACATION"
  }, {
    label: "Sick Leave",
    value: "SICK_LEAVE"
  }, {
    label: "Training",
    value: "TRAINING"
  }, {
    label: "Jury Duty",
    value: "JURY_DUTY"
  }, {
    label: "Unpaid Leave",
    value: "UNPAID_LEAVE"
  }];
  constructor(availabilityService, toastService, router, sharedService, caseDetailsService) {
    this.availabilityService = availabilityService;
    this.toastService = toastService;
    this.router = router;
    this.sharedService = sharedService;
    this.caseDetailsService = caseDetailsService;
  }
  ngOnInit() {
    this.newVacation.userId = this.sharedService.getUserIdentifier();
    this.loadUsers();
  }
  loadUsers() {
    this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").subscribe({
      next: (response) => {
        if (response && response.data) {
          this.userOptions = response.data.map((t) => ({
            label: t.value || t.label,
            value: t.id
          }));
          if (!this.userOptions.some((user) => user.value === this.newVacation.userId)) {
            const currentUserName = this.sharedService.getCurrentUserDisplayName();
            this.userOptions = [{
              label: currentUserName || this.newVacation.userId,
              value: this.newVacation.userId
            }, ...this.userOptions];
          }
        }
      },
      error: (err) => console.error("Failed to load users from ASSIGNED_TO lookup", err)
    });
  }
  onSubmit() {
    if (!this.newVacation.userId || !this.newVacation.startAt || !this.newVacation.endAt) {
      this.toastService.error("Please fill in all required fields");
      return;
    }
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const startDate = new Date(this.newVacation.startAt);
    const endDate = new Date(this.newVacation.endAt);
    if (startDate < today) {
      this.toastService.error("Start date must be today or a future date");
      return;
    }
    if (endDate < startDate) {
      this.toastService.error("End date must be greater than or equal to start date");
      return;
    }
    const payload = __spreadProps(__spreadValues({}, this.newVacation), {
      createdBy: this.sharedService.userId
    });
    this.availabilityService.createVacation(payload).subscribe({
      next: () => {
        this.toastService.success("Vacation registered successfully");
        this.router.navigate(["/main/availability/vacation"]);
      },
      error: (err) => {
        console.error("Failed to create vacation", err);
        this.toastService.error("Failed to register vacation");
      }
    });
  }
  goBack() {
    this.router.navigate(["/main/availability/vacation"]);
  }
  static \u0275fac = function VacationCreateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VacationCreateComponent)(\u0275\u0275directiveInject(AvailabilityService$1), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(SharedService), \u0275\u0275directiveInject(CaseDetailsService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _VacationCreateComponent,
    selectors: [["app-vacation-create"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 25,
    vars: 20,
    consts: [[1, "cm-container"], [1, "cm-header", "d-flex", "justify-content-between", "align-items-center"], [1, "cm-head-left"], [1, "btn", "btn-primary", 3, "click"], [1, "pi", "pi-arrow-left", "me-3"], [1, "cm-body"], [1, "grid-container", "mt-3"], [1, "grid-item", "full-width", "p-4"], [1, "form-row", "four-col"], [1, "form-group"], ["inputType", "dropdown", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "disabledInput"], ["inputType", "dropdown", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder"], ["inputType", "datetime-local", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], [1, "mt-4", "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-success", 3, "click"], [1, "pi", "pi-check", "mr-2"]],
    template: function VacationCreateComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3, "Register Leave");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 3);
        \u0275\u0275listener("click", function VacationCreateComponent_Template_button_click_4_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(5, "i", 4);
        \u0275\u0275text(6, "Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "div", 8)(11, "div", 9)(12, "app-input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function VacationCreateComponent_Template_app_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newVacation.userId, $event) || (ctx.newVacation.userId = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "div", 9)(14, "app-input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function VacationCreateComponent_Template_app_input_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newVacation.type, $event) || (ctx.newVacation.type = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 9)(16, "app-input", 12);
        \u0275\u0275twoWayListener("ngModelChange", function VacationCreateComponent_Template_app_input_ngModelChange_16_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newVacation.startAt, $event) || (ctx.newVacation.startAt = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 9)(18, "app-input", 12);
        \u0275\u0275twoWayListener("ngModelChange", function VacationCreateComponent_Template_app_input_ngModelChange_18_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newVacation.endAt, $event) || (ctx.newVacation.endAt = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "div", 13)(20, "button", 14);
        \u0275\u0275listener("click", function VacationCreateComponent_Template_button_click_20_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(21, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "button", 15);
        \u0275\u0275listener("click", function VacationCreateComponent_Template_button_click_22_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(23, "i", 16);
        \u0275\u0275text(24, "Submit Request ");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(12);
        \u0275\u0275property("dropdownData", ctx.userOptions);
        \u0275\u0275twoWayProperty("ngModel", ctx.newVacation.userId);
        \u0275\u0275property("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "User")("inputPlaceholder", "Logged in user")("filterDropdown", true)("disabledInput", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("dropdownData", ctx.typeOptions);
        \u0275\u0275twoWayProperty("ngModel", ctx.newVacation.type);
        \u0275\u0275property("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Leave Type")("inputPlaceholder", "Select Type");
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.newVacation.startAt);
        \u0275\u0275property("inputLabel", "Start Time")("inputPlaceholder", "Select Start Date");
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.newVacation.endAt);
        \u0275\u0275property("inputLabel", "End Time")("inputPlaceholder", "Select End Date");
      }
    },
    dependencies: [CommonModule, FormsModule, NgControlStatus, NgModel, InputComponent, ButtonModule],
    styles: [".cm-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent}.cm-header[_ngcontent-%COMP%]{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body[_ngcontent-%COMP%]{flex:1;overflow-y:auto}.grid-container[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr;gap:1.5rem}.grid-item[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.full-width[_ngcontent-%COMP%]{grid-column:span 1}.form-row[_ngcontent-%COMP%]{margin-bottom:1.25rem}.four-col[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.5rem}.form-group[_ngcontent-%COMP%]{display:flex;flex-direction:column}.create-btn[_ngcontent-%COMP%]{background-color:#2563eb;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-weight:600;transition:background-color .2s;display:flex;align-items:center}.create-btn[_ngcontent-%COMP%]:hover{background-color:#1d4ed8}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VacationCreateComponent, [{
    type: Component,
    args: [{
      selector: "app-vacation-create",
      standalone: true,
      imports: [CommonModule, FormsModule, InputComponent, ButtonModule],
      template: `<div class="cm-container">\r
    <div class="cm-header d-flex justify-content-between align-items-center">\r
        <h3 class="cm-head-left">Register Leave</h3>\r
        <button class="btn  btn-primary" (click)="goBack()">\r
            <i class="pi pi-arrow-left  me-3 "></i>Back\r
        </button>\r
    </div>\r
\r
    <div class="cm-body">\r
        <div class="grid-container mt-3">\r
            <div class="grid-item full-width p-4">\r
                <div class="form-row four-col">\r
                    <div class="form-group">\r
                        <app-input inputType="dropdown" [dropdownData]="userOptions" [(ngModel)]="newVacation.userId"\r
                            [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'" [inputLabel]="'User'"\r
                            [inputPlaceholder]="'Logged in user'" [filterDropdown]="true" [disabledInput]="true"></app-input>\r
                    </div>\r
\r
                    <div class="form-group">\r
                        <app-input inputType="dropdown" [dropdownData]="typeOptions" [(ngModel)]="newVacation.type"\r
                            [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'" [inputLabel]="'Leave Type'"\r
                            [inputPlaceholder]="'Select Type'"></app-input>\r
                    </div>\r
\r
                    <div class="form-group">\r
                        <app-input inputType="datetime-local" [(ngModel)]="newVacation.startAt"\r
                            [inputLabel]="'Start Time'" [inputPlaceholder]="'Select Start Date'"></app-input>\r
                    </div>\r
\r
                    <div class="form-group">\r
                        <app-input inputType="datetime-local" [(ngModel)]="newVacation.endAt"\r
                            [inputLabel]="'End Time'" [inputPlaceholder]="'Select End Date'"></app-input>\r
                    </div>\r
                </div>\r
\r
                <div class="mt-4 d-flex justify-content-end gap-2">\r
                    <button class="btn  btn-secondary" (click)="goBack()">Cancel</button>\r
                    <button class="btn  btn-success" (click)="onSubmit()">\r
                        <i class="pi pi-check mr-2"></i>Submit Request\r
                    </button>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
`,
      styles: [".cm-container{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent}.cm-header{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body{flex:1;overflow-y:auto}.grid-container{display:grid;grid-template-columns:1fr;gap:1.5rem}.grid-item{background-color:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.full-width{grid-column:span 1}.form-row{margin-bottom:1.25rem}.four-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.5rem}.form-group{display:flex;flex-direction:column}.create-btn{background-color:#2563eb;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-weight:600;transition:background-color .2s;display:flex;align-items:center}.create-btn:hover{background-color:#1d4ed8}\n"]
    }]
  }], () => [{
    type: AvailabilityService$1
  }, {
    type: ToastrService
  }, {
    type: Router
  }, {
    type: SharedService
  }, {
    type: CaseDetailsService
  }], null);
})();
export {
  VacationCreateComponent
};
