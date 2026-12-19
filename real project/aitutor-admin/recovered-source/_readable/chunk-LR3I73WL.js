import { Ib as P, Xa as D, Za as T, ba as O, nc as A, x as M } from "./chunk-5S4GQOVQ.js";
import { i as I } from "./chunk-TUP6XBKB.js";
import { E as V, h as S, m as C } from "./chunk-DHALEJER.js";
import { $b as h, Dc as p, Ec as u, Fc as m, Kc as y, Nb as l, Rd as _, Zb as o, _b as r, gc as f, qb as c, rb as d, va as w, wc as s } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as b, b as v } from "./chunk-UD2GZIDF.js";
var j = (() => {
  class g {
    availabilityService;
    toastService;
    router;
    sharedService;
    caseDetailsService;
    defaultTenantId = localStorage.getItem("tenantId") || "DEFAULT_TENANT";
    newVacation = { userId: "", tenantId: this.defaultTenantId, startAt: "", endAt: "", type: "VACATION", status: "PENDING" };
    userOptions = [];
    typeOptions = [{ label: "Vacation", value: "VACATION" }, { label: "Sick Leave", value: "SICK_LEAVE" }, { label: "Training", value: "TRAINING" }, { label: "Jury Duty", value: "JURY_DUTY" }, { label: "Unpaid Leave", value: "UNPAID_LEAVE" }];
    constructor(i, n, e, a, t) {
      this.availabilityService = i, this.toastService = n, this.router = e, this.sharedService = a, this.caseDetailsService = t;
    }
    ngOnInit() {
      this.newVacation.userId = this.sharedService.getUserIdentifier(), this.loadUsers();
    }
    loadUsers() {
      this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").subscribe({ next: (i) => {
        if (i && i.data && (this.userOptions = i.data.map((n) => ({ label: n.value || n.label, value: n.id })), !this.userOptions.some((n) => n.value === this.newVacation.userId))) {
          let n = this.sharedService.getCurrentUserDisplayName();
          this.userOptions = [{ label: n || this.newVacation.userId, value: this.newVacation.userId }, ...this.userOptions];
        }
      }, error: (i) => console.error("Failed to load users from ASSIGNED_TO lookup", i) });
    }
    onSubmit() {
      if (!this.newVacation.userId || !this.newVacation.startAt || !this.newVacation.endAt) {
        this.toastService.error("Please fill in all required fields");
        return;
      }
      let i = /* @__PURE__ */ new Date();
      i.setHours(0, 0, 0, 0);
      let n = new Date(this.newVacation.startAt), e = new Date(this.newVacation.endAt);
      if (n < i) {
        this.toastService.error("Start date must be today or a future date");
        return;
      }
      if (e < n) {
        this.toastService.error("End date must be greater than or equal to start date");
        return;
      }
      let a = v(b({}, this.newVacation), { createdBy: this.sharedService.userId });
      this.availabilityService.createVacation(a).subscribe({ next: () => {
        this.toastService.success("Vacation registered successfully"), this.router.navigate(["/main/availability/vacation"]);
      }, error: (t) => {
        console.error("Failed to create vacation", t), this.toastService.error("Failed to register vacation");
      } });
    }
    goBack() {
      this.router.navigate(["/main/availability/vacation"]);
    }
    static \u0275fac = function(n) {
      return new (n || g)(d(A), d(M), d(I), d(D), d(T));
    };
    static \u0275cmp = w({ type: g, selectors: [["app-vacation-create"]], standalone: true, features: [y], decls: 25, vars: 20, consts: [[1, "cm-container"], [1, "cm-header", "d-flex", "justify-content-between", "align-items-center"], [1, "cm-head-left"], [1, "btn", "btn-primary", 3, "click"], [1, "pi", "pi-arrow-left", "me-3"], [1, "cm-body"], [1, "grid-container", "mt-3"], [1, "grid-item", "full-width", "p-4"], [1, "form-row", "four-col"], [1, "form-group"], ["inputType", "dropdown", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder", "filterDropdown", "disabledInput"], ["inputType", "dropdown", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder"], ["inputType", "datetime-local", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], [1, "mt-4", "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-secondary", 3, "click"], [1, "btn", "btn-success", 3, "click"], [1, "pi", "pi-check", "mr-2"]], template: function(n, e) {
      n & 1 && (o(0, "div", 0)(1, "div", 1)(2, "h3", 2), s(3, "Register Leave"), r(), o(4, "button", 3), f("click", function() {
        return e.goBack();
      }), h(5, "i", 4), s(6, "Back "), r()(), o(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "div", 8)(11, "div", 9)(12, "app-input", 10), m("ngModelChange", function(t) {
        return u(e.newVacation.userId, t) || (e.newVacation.userId = t), t;
      }), r()(), o(13, "div", 9)(14, "app-input", 11), m("ngModelChange", function(t) {
        return u(e.newVacation.type, t) || (e.newVacation.type = t), t;
      }), r()(), o(15, "div", 9)(16, "app-input", 12), m("ngModelChange", function(t) {
        return u(e.newVacation.startAt, t) || (e.newVacation.startAt = t), t;
      }), r()(), o(17, "div", 9)(18, "app-input", 12), m("ngModelChange", function(t) {
        return u(e.newVacation.endAt, t) || (e.newVacation.endAt = t), t;
      }), r()()(), o(19, "div", 13)(20, "button", 14), f("click", function() {
        return e.goBack();
      }), s(21, "Cancel"), r(), o(22, "button", 15), f("click", function() {
        return e.onSubmit();
      }), h(23, "i", 16), s(24, "Submit Request "), r()()()()()()), n & 2 && (c(12), l("dropdownData", e.userOptions), p("ngModel", e.newVacation.userId), l("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "User")("inputPlaceholder", "Logged in user")("filterDropdown", true)("disabledInput", true), c(2), l("dropdownData", e.typeOptions), p("ngModel", e.newVacation.type), l("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Leave Type")("inputPlaceholder", "Select Type"), c(2), p("ngModel", e.newVacation.startAt), l("inputLabel", "Start Time")("inputPlaceholder", "Select Start Date"), c(2), p("ngModel", e.newVacation.endAt), l("inputLabel", "End Time")("inputPlaceholder", "Select End Date"));
    }, dependencies: [_, V, S, C, P, O], styles: [".cm-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent}.cm-header[_ngcontent-%COMP%]{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body[_ngcontent-%COMP%]{flex:1;overflow-y:auto}.grid-container[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr;gap:1.5rem}.grid-item[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.full-width[_ngcontent-%COMP%]{grid-column:span 1}.form-row[_ngcontent-%COMP%]{margin-bottom:1.25rem}.four-col[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.5rem}.form-group[_ngcontent-%COMP%]{display:flex;flex-direction:column}.create-btn[_ngcontent-%COMP%]{background-color:#2563eb;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-weight:600;transition:background-color .2s;display:flex;align-items:center}.create-btn[_ngcontent-%COMP%]:hover{background-color:#1d4ed8}"] });
  }
  return g;
})();
export { j as VacationCreateComponent };
