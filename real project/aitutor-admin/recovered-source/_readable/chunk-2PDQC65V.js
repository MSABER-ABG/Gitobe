import { b as ne } from "./chunk-GWP6E3B7.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import { a as oe } from "./chunk-HSK2FYVO.js";
import { a as y } from "./chunk-WMRSN6BI.js";
import { a as ie } from "./chunk-2B3HLOVS.js";
import { Da as ee, Ea as te, Ib as ae, Z as z, ba as W, ea as J, eb as re, fa as K, ia as Q, la as Y, o as E, sa as Z } from "./chunk-5S4GQOVQ.js";
import { g as U, i as X } from "./chunk-TUP6XBKB.js";
import { D as G, F as q, e as h, h as B, i as P, n as R, s as $, v as j } from "./chunk-DHALEJER.js";
import { $b as d, Fa as I, Ga as x, Gd as V, Jb as u, Jc as L, Kc as N, Lc as l, M as g, Nb as s, Rd as D, Zb as a, _b as n, dc as T, ea as S, f as k, ga as M, gc as C, ic as m, jd as A, qb as o, r as _, rb as p, va as O, wc as c, xc as v } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var w = () => ({ minWidth: "136px", height: "44px" }), b = () => ({ marginBottom: "15px" });
function le(i, f) {
  if (i & 1) {
    let e = T();
    a(0, "app-button", 11), C("btnClick", function() {
      I(e);
      let r = m(2);
      return x(r.resetForm());
    }), n();
  }
  i & 2 && s("buttonCustomStyle", l(1, w));
}
function de(i, f) {
  if (i & 1) {
    let e = T();
    a(0, "div", 7)(1, "app-button", 8), C("btnClick", function() {
      I(e);
      let r = m();
      return x(r.onCancel());
    }), n(), u(2, le, 1, 2, "app-button", 9), a(3, "app-button", 10), C("btnClick", function() {
      I(e);
      let r = m();
      return x(r.onSave());
    }), n()();
  }
  if (i & 2) {
    let e = m();
    o(), s("buttonCustomStyle", l(3, w)), o(), s("ngIf", !e.isEditMode), o(), s("buttonCustomStyle", l(4, w));
  }
}
function me(i, f) {
  i & 1 && (a(0, "div", 12), d(1, "app-ui-loading"), n());
}
function pe(i, f) {
  if (i & 1 && (a(0, "small", 31), c(1), n()), i & 2) {
    let e = m(2);
    o(), v(e.getErrorMessage("name"));
  }
}
function ue(i, f) {
  if (i & 1 && (a(0, "small", 31), c(1), n()), i & 2) {
    let e = m(2);
    o(), v(e.getErrorMessage("date"));
  }
}
function ce(i, f) {
  if (i & 1 && (a(0, "small", 31), c(1), n()), i & 2) {
    let e = m(2);
    o(), v(e.getErrorMessage("businessCalendarId"));
  }
}
function he(i, f) {
  if (i & 1 && (a(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "div", 16)(4, "span", 17), c(5), n()(), a(6, "div", 18)(7, "form", 19)(8, "div", 20)(9, "h6", 21), c(10, "Basic Information"), n(), a(11, "div", 13)(12, "div", 22), d(13, "app-input", 23), u(14, pe, 2, 1, "small", 24), n(), a(15, "div", 25), d(16, "app-input", 26), u(17, ue, 2, 1, "small", 24), n(), a(18, "div", 25), d(19, "app-input", 27), u(20, ce, 2, 1, "small", 24), n(), a(21, "div", 25), d(22, "app-input", 28), n(), a(23, "div", 25), d(24, "app-input", 29), n()()(), a(25, "div", 20)(26, "h6", 21), c(27, "Details"), n(), a(28, "div", 13)(29, "div", 22), d(30, "app-input", 30), n()()()()()()()()), i & 2) {
    let e = m();
    o(5), v(e.isViewMode ? "Holiday" : e.isEditMode ? "Edit Holiday" : "Create Holiday"), o(2), s("formGroup", e.holidayForm), o(6), s("hasLabel", true)("isMandatory", true)("inputCustomStyle", l(24, b)), o(), s("ngIf", e.hasError("name")), o(2), s("hasLabel", true)("isMandatory", true)("inputCustomStyle", l(25, b)), o(), s("ngIf", e.hasError("date")), o(2), s("hasLabel", true)("isMandatory", true)("dropdownData", e.calendarOptions)("inputCustomStyle", l(26, b)), o(), s("ngIf", e.hasError("businessCalendarId")), o(2), s("hasLabel", true)("isMandatory", true)("dropdownData", e.typeOptions)("inputCustomStyle", l(27, b)), o(2), s("hasLabel", true)("inputCustomStyle", l(28, b)), o(6), s("hasLabel", true)("rows", "4")("inputCustomStyle", l(29, b));
  }
}
var Pe = (() => {
  class i {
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
    typeOptions = [{ label: "One-time", value: y.ONE_TIME }, { label: "Recurring (Annual)", value: y.RECURRING }];
    HolidayType = y;
    destroy$ = new k();
    constructor(e, t, r, F, H, se) {
      this.fb = e, this.slaConfigService = t, this.messageService = r, this.router = F, this.route = H, this.cdr = se;
    }
    ngOnInit() {
      this.initializeForm(), this.loadBusinessCalendars(), this.detectMode();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeForm() {
      this.holidayForm = this.fb.group({ name: ["", [h.required, h.maxLength(this.MAX_NAME_LENGTH)]], date: [null, [h.required]], businessCalendarId: [null, [h.required]], type: [y.ONE_TIME, [h.required]], isActive: [true], description: ["", [h.maxLength(this.MAX_DESCRIPTION_LENGTH)]] });
    }
    loadBusinessCalendars() {
      this.slaConfigService.getAllBusinessCalendars().pipe(M((e) => {
        this.businessCalendars = e.filter((t) => t.isActive), this.calendarOptions = e.map((t) => ({ label: t.name, value: t.id })), this.cdr.markForCheck();
      }), g((e) => (this.messageService.add({ severity: "error", summary: "Error", detail: "Failed to load calendars" }), _([]))), S(this.destroy$)).subscribe();
    }
    detectMode() {
      let e = this.route.snapshot.paramMap.get("id"), t = this.route.snapshot.url.some((r) => r.path === "edit");
      if (e) {
        this.holidayId = parseInt(e, 10);
        let r = this.router.url;
        this.isEditMode = r.endsWith("/edit"), this.isViewMode = !this.isEditMode, this.loadHoliday(this.holidayId);
      }
      this.updateBreadcrumb();
    }
    updateBreadcrumb() {
      this.breadcrumbItems = [{ label: "Configuration", url: "/main/sla/config" }, { label: "Holidays", url: "/main/sla/config/holidays" }], this.isViewMode ? this.breadcrumbItems.push({ label: "View Holiday" }) : this.isEditMode ? this.breadcrumbItems.push({ label: "Edit Holiday" }) : this.breadcrumbItems.push({ label: "Create Holiday" });
    }
    loadHoliday(e) {
      this.loading = true, this.cdr.markForCheck(), this.slaConfigService.getHolidayById(e).pipe(M((t) => {
        t && (this.patchFormValues(t), this.isViewMode && this.holidayForm.disable()), this.loading = false, this.cdr.markForCheck();
      }), g(() => (this.loading = false, this.cdr.markForCheck(), _(null))), S(this.destroy$)).subscribe();
    }
    patchFormValues(e) {
      this.holidayForm.patchValue({ name: e.name, date: new Date(e.date), businessCalendarId: e.businessCalendarId, type: e.type, isActive: e.isActive, description: e.description || "" });
    }
    onSave(e = false) {
      if (this.holidayForm.invalid) {
        this.holidayForm.markAllAsTouched();
        return;
      }
      this.saving = true, this.cdr.markForCheck();
      let t = this.holidayForm.value, r = { name: t.name, date: this.formatDateForApi(t.date), businessCalendarId: t.businessCalendarId, type: t.type, isActive: t.isActive, description: t.description };
      (this.isEditMode && this.holidayId ? this.slaConfigService.updateHoliday(this.holidayId, r) : this.slaConfigService.createHoliday(r)).pipe(M((H) => {
        this.messageService.add({ severity: "success", summary: "Success", detail: "Saved successfully" }), this.saving = false, e ? this.holidayForm.reset({ isActive: true, type: y.ONE_TIME }) : this.router.navigate(["/main/sla/config/holidays"]), this.cdr.markForCheck();
      }), g(() => (this.messageService.add({ severity: "error", summary: "Error", detail: "Failed to save" }), this.saving = false, this.cdr.markForCheck(), _(null))), S(this.destroy$)).subscribe();
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/holidays"]);
    }
    resetForm() {
      this.holidayForm.reset({ isActive: true, type: y.ONE_TIME });
    }
    hasError(e) {
      let t = this.holidayForm.get(e);
      return !!(t && t.invalid && (t.dirty || t.touched));
    }
    getErrorMessage(e) {
      let t = this.holidayForm.get(e);
      return t?.hasError("required") ? "Field is required" : t?.hasError("maxlength") ? "Too long" : "";
    }
    formatDateForApi(e) {
      return e ? e.toISOString().split("T")[0] : "";
    }
    static \u0275fac = function(t) {
      return new (t || i)(p(G), p(ie), p(E), p(X), p(U), p(A));
    };
    static \u0275cmp = O({ type: i, selectors: [["app-holiday-form"]], standalone: true, features: [L([E]), N], decls: 8, vars: 3, consts: [[1, "container-fluid", "holiday-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reset", 3, "buttonCustomStyle", "btnClick", 4, "ngIf"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Reset", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "holiday-form", 3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "mb-3"], ["inputType", "text", "inputLabel", "Holiday Name", "inputPlaceholder", "Enter name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error block", 4, "ngIf"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "date", "inputLabel", "Date", "formControlName", "date", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "inputPlaceholder", "Select calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "businessCalendarId", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "type", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], ["inputType", "textarea", "inputLabel", "Description", "formControlName", "description", 3, "hasLabel", "rows", "inputCustomStyle"], [1, "p-error", "block"]], template: function(t, r) {
      t & 1 && (a(0, "div", 0), d(1, "p-toast"), a(2, "div", 1)(3, "div", 2)(4, "app-button", 3), C("btnClick", function() {
        return r.onCancel();
      }), n()(), u(5, de, 4, 5, "div", 4), n(), u(6, me, 2, 0, "div", 5)(7, he, 31, 30, "div", 6), n()), t & 2 && (o(5), s("ngIf", !r.isViewMode), o(), s("ngIf", r.loading), o(), s("ngIf", !r.loading));
    }, dependencies: [D, V, q, R, B, P, $, j, W, z, J, K, Y, ne, Q, te, ee, Z, ae, re, oe], styles: ['.holiday-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.holiday-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1.5rem}.holiday-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:var(--danger-color, red)}.holiday-form-container[_ngcontent-%COMP%]     .p-calendar{width:100%}.holiday-form-container[_ngcontent-%COMP%]     .p-dropdown{width:100%}.holiday-form-container[_ngcontent-%COMP%]     .p-inputtext{width:100%}'], changeDetection: 0 });
  }
  return i;
})();
export { Pe as HolidayFormComponent };
