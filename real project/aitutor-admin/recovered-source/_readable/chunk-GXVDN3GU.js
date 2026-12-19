import { a as f } from "./chunk-WMRSN6BI.js";
import { a as k } from "./chunk-2B3HLOVS.js";
import { Ib as L, Xa as E, x as O } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { E as T, F as I, h as v, m as P } from "./chunk-DHALEJER.js";
import { $b as h, Bd as H, Dc as s, Ec as c, Fc as u, Kc as b, Nb as l, Rd as M, Zb as a, _b as r, gc as g, jd as S, qb as d, rb as p, va as _, wc as m } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as C, b as w } from "./chunk-UD2GZIDF.js";
var Y = (() => {
  class y {
    slaConfigService;
    toastService;
    cdr;
    location;
    sharedService;
    newHoliday = { name: "", date: "", businessCalendarId: null, type: f.RECURRING, isActive: true, description: "" };
    calendars = [];
    holidayTypes = [{ label: "Recurring", value: f.RECURRING }, { label: "One Time", value: f.ONE_TIME }];
    constructor(n, i, e, o, t) {
      this.slaConfigService = n, this.toastService = i, this.cdr = e, this.location = o, this.sharedService = t;
    }
    ngOnInit() {
      this.loadCalendars();
    }
    loadCalendars() {
      this.slaConfigService.getAllBusinessCalendars().subscribe({ next: (n) => {
        this.calendars = n.map((i) => ({ label: i.name, value: i.id })), this.cdr.detectChanges();
      }, error: (n) => {
        console.error("Failed to load calendars", n), this.toastService.error("Failed to load business calendars");
      } });
    }
    onSubmit() {
      if (!this.newHoliday.name || !this.newHoliday.date || this.newHoliday.businessCalendarId === null || this.newHoliday.businessCalendarId === void 0) {
        this.toastService.error("Please fill in all required fields (Name, Date, Calendar)");
        return;
      }
      let n = this.newHoliday.date;
      if (n) {
        let e = new Date(n), o = e.getFullYear(), t = String(e.getMonth() + 1).padStart(2, "0"), W = String(e.getDate()).padStart(2, "0"), x = String(e.getHours()).padStart(2, "0"), B = String(e.getMinutes()).padStart(2, "0"), D = String(e.getSeconds()).padStart(2, "0");
        n = `${o}-${t}-${W}T${x}:${B}:${D}`;
      }
      let i = w(C({}, this.newHoliday), { date: n, createdBy: this.sharedService.userId });
      this.slaConfigService.createHoliday(i).subscribe({ next: () => {
        this.toastService.success("Holiday added successfully"), this.goBack();
      }, error: (e) => {
        console.error("Failed to create holiday", e), this.toastService.error("Failed to add holiday");
      } });
    }
    goBack() {
      this.location.back();
    }
    static \u0275fac = function(i) {
      return new (i || y)(p(k), p(O), p(S), p(H), p(E));
    };
    static \u0275cmp = _({ type: y, selectors: [["app-holiday-create"]], standalone: true, features: [b], decls: 23, vars: 21, consts: [[1, "cm-container"], [1, "cm-header", "d-flex", "justify-content-between", "align-items-center"], [1, "cm-head-left"], [1, "btn", "btn-secondary", 3, "click"], [1, "pi", "pi-arrow-left", "me-3"], [1, "cm-body"], [1, "grid-container", "mt-3"], [1, "grid-item", "full-width", "p-4"], [1, "form-row", "three-col", "mb-4"], ["inputType", "text", 1, "flex-1", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], ["inputType", "datetime-local", 1, "flex-1", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], ["inputType", "dropdown", 1, "flex-1", 3, "ngModelChange", "dropdownData", "ngModel", "dropdownOptionValue", "dropdownOptionId", "inputLabel", "inputPlaceholder"], [1, "form-row", "three-col", "mb-0"], ["inputType", "textarea", 1, "flex-2", 3, "ngModelChange", "ngModel", "inputLabel", "inputPlaceholder"], [1, "mt-4", "d-flex", "justify-content-end", "gap-2"], [1, "btn", "btn-success", 3, "click"], [1, "pi", "pi-check", "mr-2"]], template: function(i, e) {
      i & 1 && (a(0, "div", 0)(1, "div", 1)(2, "h3", 2), m(3, "Add Organization Holiday"), r(), a(4, "button", 3), g("click", function() {
        return e.goBack();
      }), h(5, "i", 4), m(6, "Back "), r()(), a(7, "div", 5)(8, "div", 6)(9, "div", 7)(10, "div", 8)(11, "app-input", 9), u("ngModelChange", function(t) {
        return c(e.newHoliday.name, t) || (e.newHoliday.name = t), t;
      }), r(), a(12, "app-input", 10), u("ngModelChange", function(t) {
        return c(e.newHoliday.date, t) || (e.newHoliday.date = t), t;
      }), r(), a(13, "app-input", 11), u("ngModelChange", function(t) {
        return c(e.newHoliday.businessCalendarId, t) || (e.newHoliday.businessCalendarId = t), t;
      }), r()(), a(14, "div", 12)(15, "app-input", 11), u("ngModelChange", function(t) {
        return c(e.newHoliday.type, t) || (e.newHoliday.type = t), t;
      }), r(), a(16, "app-input", 13), u("ngModelChange", function(t) {
        return c(e.newHoliday.description, t) || (e.newHoliday.description = t), t;
      }), r()(), a(17, "div", 14)(18, "button", 3), g("click", function() {
        return e.goBack();
      }), m(19, "Cancel"), r(), a(20, "button", 15), g("click", function() {
        return e.onSubmit();
      }), h(21, "i", 16), m(22, "Save Holiday "), r()()()()()()), i & 2 && (d(11), s("ngModel", e.newHoliday.name), l("inputLabel", "Holiday Name")("inputPlaceholder", "Eg. New Year"), d(), s("ngModel", e.newHoliday.date), l("inputLabel", "Date")("inputPlaceholder", "Select Date"), d(), l("dropdownData", e.calendars), s("ngModel", e.newHoliday.businessCalendarId), l("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Business Calendar")("inputPlaceholder", "Select Calendar"), d(2), l("dropdownData", e.holidayTypes), s("ngModel", e.newHoliday.type), l("dropdownOptionValue", "label")("dropdownOptionId", "value")("inputLabel", "Holiday Type")("inputPlaceholder", "Select Type"), d(), s("ngModel", e.newHoliday.description), l("inputLabel", "Description")("inputPlaceholder", "Enter description (optional)"));
    }, dependencies: [M, T, v, P, I, L], styles: [".cm-container[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column;overflow:hidden;background-color:transparent;padding:1rem}.cm-header[_ngcontent-%COMP%]{border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;background:#fff;border-radius:8px 8px 0 0}.cm-head-left[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:600;margin:0;color:#1e293b}.cm-body[_ngcontent-%COMP%]{flex:1;overflow-y:auto}.grid-item[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #e2e8f0;border-radius:0 0 12px 12px;padding:1.5rem;box-shadow:0 1px 3px #0000000d}.form-row[_ngcontent-%COMP%]{display:flex;gap:1.5rem}.three-col[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{flex:1}.flex-2[_ngcontent-%COMP%]{flex:2!important}"] });
  }
  return y;
})();
export { Y as HolidayCreateComponent };
