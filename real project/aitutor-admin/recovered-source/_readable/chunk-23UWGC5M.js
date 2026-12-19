import { a as ae, b as oe } from "./chunk-F6DGBMOA.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import { a as re } from "./chunk-HSK2FYVO.js";
import { a as ne } from "./chunk-2B3HLOVS.js";
import { Da as te, Ea as ie, Ib as le, Z as X, ba as K, ea as Z, eb as se, fa as J, ha as Q, o as x, sa as ee } from "./chunk-5S4GQOVQ.js";
import { g as q, i as G } from "./chunk-TUP6XBKB.js";
import { D as W, E as Y, F as j, e as _, h as $, i as P, n as R, s as z, v as H } from "./chunk-DHALEJER.js";
import { $b as f, Fa as T, Fd as O, Ga as E, Gd as N, Jb as u, Jc as L, Kc as B, Lc as v, M, Nb as o, Rd as U, Zb as a, _b as r, dc as k, ea as I, f as w, ga as D, gc as b, ic as l, jd as V, qb as n, r as F, rb as h, va as A, wc as m, xc as g } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var me = () => ({ minWidth: "136px", height: "44px" }), y = () => ({ marginBottom: "15px" });
function de(t, d) {
  if (t & 1) {
    let e = k();
    a(0, "div", 7)(1, "app-button", 8), b("btnClick", function() {
      T(e);
      let s = l();
      return E(s.onCancel());
    }), r(), a(2, "app-button", 9), b("btnClick", function() {
      T(e);
      let s = l();
      return E(s.onSave());
    }), r()();
  }
  t & 2 && (n(), o("buttonCustomStyle", v(2, me)), n(), o("buttonCustomStyle", v(3, me)));
}
function ce(t, d) {
  t & 1 && (a(0, "div", 10), f(1, "app-ui-loading"), r());
}
function ue(t, d) {
  if (t & 1 && (a(0, "small", 31), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getErrorMessage("name"));
  }
}
function pe(t, d) {
  if (t & 1 && (a(0, "small", 31), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getErrorMessage("timezone"));
  }
}
function fe(t, d) {
  if (t & 1) {
    let e = k();
    a(0, "div", 23)(1, "app-input", 32), b("toggleClick", function(s) {
      let c = T(e).$implicit, p = l(2);
      return E(p.onWorkingDayToggle(c.value, s));
    }), r()();
  }
  if (t & 2) {
    let e = d.$implicit, i = l(2);
    n(), o("hasLabel", true)("inputLabel", e.label)("toggleValue", i.isWorkingDaySelected(e.value));
  }
}
function ge(t, d) {
  if (t & 1 && (a(0, "small", 31), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getErrorMessage("workingDays"));
  }
}
function ve(t, d) {
  if (t & 1 && (a(0, "small", 31), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getErrorMessage("startTime"));
  }
}
function he(t, d) {
  if (t & 1 && (a(0, "small", 31), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getErrorMessage("endTime"));
  }
}
function _e(t, d) {
  if (t & 1 && (a(0, "div", 33), m(1), r()), t & 2) {
    let e = l(2);
    n(), g(e.getFormError());
  }
}
function Ce(t, d) {
  if (t & 1 && (a(0, "div", 11)(1, "div", 12)(2, "div", 13)(3, "div", 14)(4, "span", 15), m(5), r()(), a(6, "div", 16)(7, "form", 17)(8, "div", 18)(9, "h6", 19), m(10, "Basic Information"), r(), a(11, "div", 11)(12, "div", 20), f(13, "app-input", 21), u(14, ue, 2, 1, "small", 22), r(), a(15, "div", 23), f(16, "app-input", 24), u(17, pe, 2, 1, "small", 22), r(), a(18, "div", 23), f(19, "app-input", 25), r()()(), a(20, "div", 18)(21, "h6", 19), m(22, "Working Schedule"), r(), a(23, "div", 11)(24, "div", 20)(25, "label", 26), m(26, "Working Days"), r(), a(27, "div", 11), u(28, fe, 2, 3, "div", 27), r(), u(29, ge, 2, 1, "small", 22), r(), a(30, "div", 23), f(31, "app-input", 28), u(32, ve, 2, 1, "small", 22), r(), a(33, "div", 23), f(34, "app-input", 29), u(35, he, 2, 1, "small", 22), r()(), u(36, _e, 2, 1, "div", 30), r()()()()()()), t & 2) {
    let e = l();
    n(5), g(e.isViewMode ? "Business Calendar" : e.isEditMode ? "Edit Business Calendar" : "Create Business Calendar"), n(2), o("formGroup", e.calendarForm), n(6), o("hasLabel", true)("isMandatory", true)("inputCustomStyle", v(24, y)), n(), o("ngIf", e.hasError("name")), n(2), o("hasLabel", true)("isMandatory", true)("dropdownData", e.timezoneOptions)("inputCustomStyle", v(25, y)), n(), o("ngIf", e.hasError("timezone")), n(2), o("hasLabel", true)("inputCustomStyle", v(26, y)), n(9), o("ngForOf", e.workingDayOptions), n(), o("ngIf", e.hasError("workingDays")), n(2), o("hasLabel", true)("isMandatory", true)("inputCustomStyle", v(27, y)), n(), o("ngIf", e.hasError("startTime")), n(2), o("hasLabel", true)("isMandatory", true)("inputCustomStyle", v(28, y)), n(), o("ngIf", e.hasError("endTime")), n(), o("ngIf", e.getFormError());
  }
}
var ze = (() => {
  class t {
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
    destroy$ = new w();
    constructor(e, i, s, c, p, S) {
      this.fb = e, this.slaConfigService = i, this.messageService = s, this.router = c, this.route = p, this.cdr = S, this.timezoneOptions = oe.map((C) => ({ label: C, value: C })), this.workingDayOptions = ae.map((C) => ({ label: this.formatDayLabel(C), value: C }));
    }
    ngOnInit() {
      this.initializeForm(), this.detectMode();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeForm() {
      this.calendarForm = this.fb.group({ name: ["", [_.required, _.maxLength(this.MAX_NAME_LENGTH)]], timezone: [null, [_.required]], isActive: [true], workingDays: [["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"], [this.atLeastOneDayValidator]], startTime: [this.DEFAULT_START_TIME, [_.required, this.timeFormatValidator]], endTime: [this.DEFAULT_END_TIME, [_.required, this.timeFormatValidator]] }, { validators: this.endTimeAfterStartTimeValidator });
    }
    detectMode() {
      let e = this.route.snapshot.paramMap.get("id");
      e && (this.calendarId = +e, this.isEditMode = this.router.url.includes("/edit"), this.isViewMode = !this.isEditMode, this.loadCalendar(this.calendarId)), this.updateBreadcrumb();
    }
    updateBreadcrumb() {
      this.breadcrumbItems = [{ label: "Configuration", url: "/main/sla/config" }, { label: "Business Calendars", url: "/main/sla/config/business-calendars" }, { label: this.isViewMode ? "View" : this.isEditMode ? "Edit" : "Create" }];
    }
    loadCalendar(e) {
      this.loading = true, this.cdr.markForCheck(), this.slaConfigService.getBusinessCalendarById(e).pipe(D((i) => {
        i && (this.calendarForm.patchValue(i), this.isViewMode && this.calendarForm.disable()), this.loading = false, this.cdr.markForCheck();
      }), M(() => (this.loading = false, this.cdr.markForCheck(), F(null))), I(this.destroy$)).subscribe();
    }
    onSave() {
      if (this.calendarForm.invalid) {
        this.calendarForm.markAllAsTouched();
        return;
      }
      this.saving = true;
      let e = this.calendarForm.value;
      (this.isEditMode && this.calendarId ? this.slaConfigService.updateBusinessCalendar(this.calendarId, e) : this.slaConfigService.createBusinessCalendar(e)).pipe(D(() => {
        this.messageService.add({ severity: "success", summary: "Success", detail: "Saved successfully" }), this.saving = false, this.router.navigate(["/main/sla/config/business-calendars"]);
      }), M(() => (this.saving = false, this.messageService.add({ severity: "error", summary: "Error", detail: "Failed to save" }), this.cdr.markForCheck(), F(null))), I(this.destroy$)).subscribe();
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/business-calendars"]);
    }
    resetForm() {
      this.calendarForm.reset({ name: "", timezone: null, isActive: true, workingDays: ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"], startTime: this.DEFAULT_START_TIME, endTime: this.DEFAULT_END_TIME });
    }
    hasError(e) {
      let i = this.calendarForm.get(e);
      return !!(i && i.invalid && (i.dirty || i.touched));
    }
    getErrorMessage(e) {
      let i = this.calendarForm.get(e);
      return i?.hasError("required") ? "Required" : i?.hasError("invalidTimeFormat") ? "Invalid time format (HH:MM)" : i?.hasError("atLeastOneDay") ? "Select at least one day" : "Invalid";
    }
    getFormError() {
      return this.calendarForm.errors?.endTimeBeforeStartTime ? "End time must be after start time" : "";
    }
    atLeastOneDayValidator = (e) => e.value && e.value.length > 0 ? null : { atLeastOneDay: true };
    timeFormatValidator = (e) => /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/.test(e.value) ? null : { invalidTimeFormat: true };
    endTimeAfterStartTimeValidator = (e) => {
      let i = e.get("startTime")?.value, s = e.get("endTime")?.value;
      return i && s && i >= s ? { endTimeBeforeStartTime: true } : null;
    };
    formatDayLabel(e) {
      return e.charAt(0) + e.slice(1).toLowerCase();
    }
    isWorkingDaySelected(e) {
      let i = this.calendarForm.get("workingDays")?.value ?? [];
      return Array.isArray(i) && i.includes(e);
    }
    onWorkingDayToggle(e, i) {
      let s = !!i?.target?.checked, c = this.calendarForm.get("workingDays"), p = Array.isArray(c?.value) ? [...c.value] : [];
      if (s && !p.includes(e)) p.push(e);
      else if (!s) {
        let S = p.indexOf(e);
        S >= 0 && p.splice(S, 1);
      }
      c?.setValue(p), c?.markAsTouched(), c?.updateValueAndValidity();
    }
    static \u0275fac = function(i) {
      return new (i || t)(h(W), h(ne), h(x), h(G), h(q), h(V));
    };
    static \u0275cmp = A({ type: t, selectors: [["app-business-calendar-form"]], standalone: true, features: [L([x]), B], decls: 8, vars: 3, consts: [[1, "container-fluid", "business-calendar-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "calendar-form", 3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "mb-3"], ["inputType", "text", "inputLabel", "Calendar Name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error block", 4, "ngIf"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "dropdown", "inputLabel", "Timezone", "inputPlaceholder", "Select timezone", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "timezone", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], [1, "d-block", "mb-3", "required"], ["class", "col-12 col-md-6 mb-3", 4, "ngFor", "ngForOf"], ["inputType", "text", "inputLabel", "Start Time", "inputPlaceholder", "HH:MM", "formControlName", "startTime", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "text", "inputLabel", "End Time", "inputPlaceholder", "HH:MM", "formControlName", "endTime", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["class", "p-error mt-2", 4, "ngIf"], [1, "p-error", "block"], ["inputType", "toggle", 3, "toggleClick", "hasLabel", "inputLabel", "toggleValue"], [1, "p-error", "mt-2"]], template: function(i, s) {
      i & 1 && (a(0, "div", 0), f(1, "p-toast"), a(2, "div", 1)(3, "div", 2)(4, "app-button", 3), b("btnClick", function() {
        return s.onCancel();
      }), r()(), u(5, de, 3, 4, "div", 4), r(), u(6, ce, 2, 0, "div", 5)(7, Ce, 37, 29, "div", 6), r()), i & 2 && (n(5), o("ngIf", !s.isViewMode), n(), o("ngIf", s.loading), n(), o("ngIf", !s.loading));
    }, dependencies: [U, O, N, j, R, $, P, z, H, Y, K, X, Z, J, Q, ie, te, ee, le, se, re], styles: ['.business-calendar-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.business-calendar-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1.5rem}.business-calendar-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.business-calendar-form-container[_ngcontent-%COMP%]     .p-dropdown{width:100%}'], changeDetection: 0 });
  }
  return t;
})();
export { ze as BusinessCalendarFormComponent };
