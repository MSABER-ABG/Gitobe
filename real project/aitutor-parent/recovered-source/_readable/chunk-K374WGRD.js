import {
  HolidayType
} from "./chunk-F7OYOQ5Z.js";
import {
  SlaConfigService
} from "./chunk-B7LYGKCN.js";
import {
  ChangeDetectorRef,
  CommonModule,
  Component,
  FormsModule,
  InputComponent,
  Location,
  NgControlStatus,
  NgModel,
  ReactiveFormsModule,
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
var HolidayCreateComponent = class _HolidayCreateComponent {
  slaConfigService;
  toastService;
  cdr;
  location;
  sharedService;
  newHoliday = {
    name: "",
    date: "",
    businessCalendarId: null,
    type: HolidayType.RECURRING,
    isActive: true,
    description: ""
  };
  calendars = [];
  holidayTypes = [{
    label: "Recurring",
    value: HolidayType.RECURRING
  }, {
    label: "One Time",
    value: HolidayType.ONE_TIME
  }];
  constructor(slaConfigService, toastService, cdr, location, sharedService) {
    this.slaConfigService = slaConfigService;
    this.toastService = toastService;
    this.cdr = cdr;
    this.location = location;
    this.sharedService = sharedService;
  }
  ngOnInit() {
    this.loadCalendars();
  }
  loadCalendars() {
    this.slaConfigService.getAllBusinessCalendars().subscribe({
      next: (data) => {
        this.calendars = data.map((c) => ({
          label: c.name,
          value: c.id
        }));
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Failed to load calendars", err);
        this.toastService.error("Failed to load business calendars");
      }
    });
  }
  onSubmit() {
    if (!this.newHoliday.name || !this.newHoliday.date || this.newHoliday.businessCalendarId === null || this.newHoliday.businessCalendarId === void 0) {
      this.toastService.error("Please fill in all required fields (Name, Date, Calendar)");
      return;
    }
    let formattedDate = this.newHoliday.date;
    if (formattedDate) {
      const d = new Date(formattedDate);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      const seconds = String(d.getSeconds()).padStart(2, "0");
      formattedDate = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    }
    const payload = __spreadProps(__spreadValues({}, this.newHoliday), {
      date: formattedDate,
      createdBy: this.sharedService.userId
    });
    this.slaConfigService.createHoliday(payload).subscribe({
      next: () => {
        this.toastService.success("Holiday added successfully");
        this.goBack();
      },
      error: (err) => {
        console.error("Failed to create holiday", err);
        this.toastService.error("Failed to add holiday");
      }
    });
  }
  goBack() {
    this.location.back();
  }
  static \u0275fac = function HolidayCreateComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HolidayCreateComponent)(\u0275\u0275directiveInject(SlaConfigService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(ChangeDetectorRef), \u0275\u0275directiveInject(Location), \u0275\u0275directiveInject(SharedService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _HolidayCreateComponent,
    selectors: [["app-holiday-create"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 23,
    vars: 21,
    consts: [[1, "cm-container"], [1, "cm-header", "d-flex", "justify-content-between", "align-items-center"], [1, "cm-head-left"], [1, "btn", "btn-secondary", 3, "click"], [1, "pi", "pi-arrow-left", "me-3"], [1, "cm-body"], [1, "grid-container", "mt-3"], [1, "grid-item", "full-width", "p-4"], [1, "form-row", "three-col", "mb-4"], ["inputType", "text", 1, "flex-1", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], ["inputType", "datetime-local", 1, "flex-1", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], ["inputType", "dropdown", 1, "flex-1", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder"], [1, "form-row", "three-col", "mb-0"], ["inputType", "textarea", 1, "flex-2", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], [1, "mt-4", "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-success", 3, "click"], [1, "pi", "pi-check", "mr-2"]],
    template: function HolidayCreateComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h3", 2);
        \u0275\u0275text(3, "Add Organization Holiday");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "button", 3);
        \u0275\u0275listener("click", function HolidayCreateComponent_Template_button_click_4_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(5, "i", 4);
        \u0275\u0275text(6, "Back ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "div", 8)(11, "app-input", 9);
        \u0275\u0275twoWayListener("ngModelChange", function HolidayCreateComponent_Template_app_input_ngModelChange_11_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newHoliday.name, $event) || (ctx.newHoliday.name = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "app-input", 10);
        \u0275\u0275twoWayListener("ngModelChange", function HolidayCreateComponent_Template_app_input_ngModelChange_12_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newHoliday.date, $event) || (ctx.newHoliday.date = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "app-input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function HolidayCreateComponent_Template_app_input_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newHoliday.businessCalendarId, $event) || (ctx.newHoliday.businessCalendarId = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "div", 12)(15, "app-input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function HolidayCreateComponent_Template_app_input_ngModelChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newHoliday.type, $event) || (ctx.newHoliday.type = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "app-input", 13);
        \u0275\u0275twoWayListener("ngModelChange", function HolidayCreateComponent_Template_app_input_ngModelChange_16_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.newHoliday.description, $event) || (ctx.newHoliday.description = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 14)(18, "button", 3);
        \u0275\u0275listener("click", function HolidayCreateComponent_Template_button_click_18_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(19, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "button", 15);
        \u0275\u0275listener("click", function HolidayCreateComponent_Template_button_click_20_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(21, "i", 16);
        \u0275\u0275text(22, "Save Holiday ");
        \u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.newHoliday.name);
        \u0275\u0275property("inputLabel", "Holiday Name")("inputPlaceholder", "Eg. New Year");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.newHoliday.date);
        \u0275\u0275property("inputLabel", "Date")("inputPlaceholder", "Select Date");
        \u0275\u0275advance();
        \u0275\u0275property("dropdownData", ctx.calendars);
        \u0275\u0275twoWayProperty("ngModel", ctx.newHoliday.businessCalendarId);
        \u0275\u0275property("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Business Calendar")("inputPlaceholder", "Select Calendar");
        \u0275\u0275advance(2);
        \u0275\u0275property("dropdownData", ctx.holidayTypes);
        \u0275\u0275twoWayProperty("ngModel", ctx.newHoliday.type);
        \u0275\u0275property("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Holiday Type")("inputPlaceholder", "Select Type");
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.newHoliday.description);
        \u0275\u0275property("inputLabel", "Description")("inputPlaceholder", "Enter description (optional)");
      }
    },
    dependencies: [CommonModule, FormsModule, NgControlStatus, NgModel, ReactiveFormsModule, InputComponent],
    styles: [".cm-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent;padding:1rem}.cm-header[_ngcontent-%COMP%]{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body[_ngcontent-%COMP%]{flex:1;overflow-y:auto}.grid-item[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #e2e8f0;border-radius:0 0 12px 12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.form-row[_ngcontent-%COMP%]{display:flex;gap:1.5rem}.three-col[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{flex:1}.flex-2[_ngcontent-%COMP%]{flex:2!important}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HolidayCreateComponent, [{
    type: Component,
    args: [{
      selector: "app-holiday-create",
      standalone: true,
      imports: [CommonModule, FormsModule, ReactiveFormsModule, InputComponent],
      template: `<div class="cm-container">\r
    <div class="cm-header d-flex justify-content-between align-items-center">\r
        <h3 class="cm-head-left">Add Organization Holiday</h3>\r
        <button class="btn btn-secondary" (click)="goBack()">\r
            <i class="pi pi-arrow-left me-3 "></i>Back\r
        </button>\r
    </div>\r
\r
    <div class="cm-body">\r
        <div class="grid-container mt-3">\r
            <div class="grid-item full-width p-4">\r
                <div class="form-row three-col mb-4">\r
                    <app-input inputType="text" [(ngModel)]="newHoliday.name" [inputLabel]="'Holiday Name'"\r
                        [inputPlaceholder]="'Eg. New Year'" class="flex-1"></app-input>\r
\r
                    <app-input inputType="datetime-local" [(ngModel)]="newHoliday.date" [inputLabel]="'Date'"\r
                        [inputPlaceholder]="'Select Date'" class="flex-1"></app-input>\r
\r
                    <app-input inputType="dropdown" [dropdownData]="calendars" [(ngModel)]="newHoliday.businessCalendarId"\r
                        [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'" [inputLabel]="'Business Calendar'"\r
                        [inputPlaceholder]="'Select Calendar'" class="flex-1"></app-input>\r
                </div>\r
\r
                <div class="form-row three-col mb-0">\r
                    <app-input inputType="dropdown" [dropdownData]="holidayTypes" [(ngModel)]="newHoliday.type"\r
                        [dropdownOptionValue]="'label'" [dropdownOptionId]="'value'" [inputLabel]="'Holiday Type'"\r
                        [inputPlaceholder]="'Select Type'" class="flex-1"></app-input>\r
\r
                    <app-input inputType="textarea" [(ngModel)]="newHoliday.description" [inputLabel]="'Description'"\r
                        [inputPlaceholder]="'Enter description (optional)'" class="flex-2"></app-input>\r
                </div>\r
\r
                <div class="mt-4 d-flex justify-content-end gap-2">\r
                    <button class="btn btn-secondary" (click)="goBack()">Cancel</button>\r
                    <button class="btn btn-success" (click)="onSubmit()">\r
                        <i class="pi pi-check mr-2"></i>Save Holiday\r
                    </button>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
</div>`,
      styles: [".cm-container{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent;padding:1rem}.cm-header{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body{flex:1;overflow-y:auto}.grid-item{background-color:#fff;border:1px solid #e2e8f0;border-radius:0 0 12px 12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.form-row{display:flex;gap:1.5rem}.three-col>*{flex:1}.flex-2{flex:2!important}\n"]
    }]
  }], () => [{
    type: SlaConfigService
  }, {
    type: ToastrService
  }, {
    type: ChangeDetectorRef
  }, {
    type: Location
  }, {
    type: SharedService
  }], null);
})();
export {
  HolidayCreateComponent
};
