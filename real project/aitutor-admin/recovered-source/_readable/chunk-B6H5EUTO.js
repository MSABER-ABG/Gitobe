import { b as x } from "./chunk-D36NLVQR.js";
import { b as ve } from "./chunk-GWP6E3B7.js";
import "./chunk-JRVWMEMN.js";
import "./chunk-7SMFM2NG.js";
import { a as de } from "./chunk-HSK2FYVO.js";
import { a as ue } from "./chunk-2B3HLOVS.js";
import { Da as ce, Ea as me, Ib as be, Z as ne, ba as oe, ca as ae, ea as re, eb as fe, fa as le, ia as se, o as F, sa as pe } from "./chunk-5S4GQOVQ.js";
import { g as te, i as ie } from "./chunk-TUP6XBKB.js";
import { D as Z, F as ee, e as s, h as W, i as z, n as K, s as X, t as J, u as Q, v as Y } from "./chunk-DHALEJER.js";
import { $b as m, Fa as h, Fd as j, Ga as g, Gd as G, Jb as y, Jc as P, Kc as q, Lc as u, M as I, Mc as w, Nb as r, Oc as U, Rd as H, Xc as $, Zb as l, _b as o, ac as V, bc as O, dc as L, ea as M, f as A, ga as E, gc as b, ic as c, jd as B, qb as a, r as T, rb as C, va as k, vc as D, wc as _, xc as N, yc as R } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var _e = () => ({ minWidth: "136px", height: "44px" }), v = () => ({ marginBottom: "15px" }), ge = (t) => ({ value: t, label: "User" }), Ce = (t) => ({ value: t, label: "Role" }), ye = (t) => ({ value: t, label: "Email" }), xe = (t, d, e) => [t, d, e];
function Se(t, d) {
  if (t & 1) {
    let e = L();
    l(0, "div", 8)(1, "app-button", 9), b("btnClick", function() {
      h(e);
      let i = c();
      return g(i.onCancel());
    }), o(), l(2, "app-button", 10), b("btnClick", function() {
      h(e);
      let i = c();
      return g(i.onSave());
    }), o()();
  }
  t & 2 && (a(), r("buttonCustomStyle", u(2, _e)), a(), r("buttonCustomStyle", u(3, _e)));
}
function Me(t, d) {
  t & 1 && (l(0, "div", 11), m(1, "app-ui-loading"), o());
}
function Ee(t, d) {
  if (t & 1) {
    let e = L();
    l(0, "app-button", 32), b("btnClick", function() {
      h(e);
      let i = c(2);
      return g(i.addEscalationLevel());
    }), o();
  }
}
function Le(t, d) {
  if (t & 1) {
    let e = L();
    l(0, "div", 41)(1, "button", 42), b("click", function() {
      h(e);
      let i = c().index, p = c(2);
      return g(p.moveLevel(i, "up"));
    }), _(2, "Up"), o(), l(3, "button", 42), b("click", function() {
      h(e);
      let i = c().index, p = c(2);
      return g(p.moveLevel(i, "down"));
    }), _(4, "Down"), o(), l(5, "button", 43), b("click", function() {
      h(e);
      let i = c().index, p = c(2);
      return g(p.removeLevel(i));
    }), _(6, "Remove"), o()();
  }
  if (t & 2) {
    let e = c().index, n = c(2);
    a(), r("disabled", e === 0), a(2), r("disabled", e === n.getLevelArray().length - 1);
  }
}
function we(t, d) {
  t & 1 && (V(0), m(1, "app-input", 44), O()), t & 2 && (a(), r("hasLabel", true)("isMandatory", true)("inputCustomStyle", u(3, v)));
}
function Fe(t, d) {
  if (t & 1 && m(0, "app-input", 45), t & 2) {
    let e = c().index, n = c(2);
    r("hasLabel", true)("isMandatory", true)("dropdownData", n.getRecipientOptions(e))("inputCustomStyle", u(4, v));
  }
}
function Te(t, d) {
  if (t & 1 && (l(0, "div", 33)(1, "div", 27)(2, "span", 34), _(3), o(), y(4, Le, 7, 2, "div", 35), o(), l(5, "div", 12)(6, "div", 21), m(7, "app-input", 36), o(), l(8, "div", 21), m(9, "app-input", 37), o(), l(10, "div", 21), m(11, "app-input", 38), o(), l(12, "div", 21), y(13, we, 2, 4, "ng-container", 39)(14, Fe, 1, 5, "ng-template", null, 0, $), o(), l(16, "div", 24), m(17, "app-input", 40), o()()()), t & 2) {
    let e, n = d.$implicit, i = d.index, p = D(15), f = c(2);
    r("formGroupName", i), a(3), R("Level ", (e = n.get("levelNumber")) == null ? null : e.value, ""), a(), r("ngIf", !f.isViewMode), a(3), r("hasLabel", true)("isMandatory", true)("minValue", 0)("maxValue", 100)("inputCustomStyle", u(21, v)), a(2), r("hasLabel", true)("isMandatory", true)("dropdownData", f.notificationChannelOptions)("inputCustomStyle", u(22, v)), a(2), r("hasLabel", true)("isMandatory", true)("dropdownData", U(29, xe, w(23, ge, f.RecipientType.USER), w(25, Ce, f.RecipientType.ROLE), w(27, ye, f.RecipientType.EMAIL_ADDRESS)))("inputCustomStyle", u(33, v)), a(2), r("ngIf", f.isEmailRecipient(i))("ngIfElse", p), a(4), r("hasLabel", true)("rows", "2")("inputCustomStyle", u(34, v));
  }
}
function Ie(t, d) {
  if (t & 1 && (l(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "div", 15)(4, "span", 16), _(5), o()(), l(6, "div", 17)(7, "form", 18)(8, "div", 19)(9, "h6", 20), _(10, "Basic Information"), o(), l(11, "div", 12)(12, "div", 21), m(13, "app-input", 22), o(), l(14, "div", 21), m(15, "app-input", 23), o(), l(16, "div", 24), m(17, "app-input", 25), o(), l(18, "div", 24), m(19, "app-input", 26), o()()(), l(20, "div", 19)(21, "div", 27)(22, "h6", 28), _(23, "Escalation Levels"), o(), y(24, Ee, 1, 0, "app-button", 29), o(), l(25, "div", 30), y(26, Te, 18, 35, "div", 31), o()()()()()()()), t & 2) {
    let e = c();
    a(5), N(e.isViewMode ? "Escalation Matrix" : e.isEditMode ? "Edit Escalation Matrix" : "Create Escalation Matrix"), a(2), r("formGroup", e.matrixForm), a(6), r("hasLabel", true)("isMandatory", true)("inputCustomStyle", u(16, v)), a(2), r("hasLabel", true)("isMandatory", true)("dropdownData", e.slaDefinitionOptions)("inputCustomStyle", u(17, v)), a(2), r("hasLabel", true)("rows", "3")("inputCustomStyle", u(18, v)), a(2), r("hasLabel", true)("inputCustomStyle", u(19, v)), a(5), r("ngIf", !e.isViewMode), a(2), r("ngForOf", e.getLevelArray().controls);
  }
}
var S = (function(t) {
  return t.USER = "USER", t.ROLE = "ROLE", t.EMAIL_ADDRESS = "EMAIL_ADDRESS", t;
})(S || {}), tt = (() => {
  class t {
    fb;
    slaConfigService;
    messageService;
    router;
    route;
    cdr;
    MAX_NAME_LENGTH = 100;
    NotificationChannel = x;
    RecipientType = S;
    matrixForm;
    loading = false;
    saving = false;
    matrixId = null;
    isEditMode = false;
    isViewMode = false;
    breadcrumbItems = [];
    slaDefinitionOptions = [];
    userOptions = [];
    roleOptions = [];
    notificationChannelOptions = [{ label: "Email", value: x.EMAIL }, { label: "SMS", value: x.SMS }, { label: "Webhook", value: x.WEBHOOK }, { label: "In-App", value: x.IN_APP }];
    destroy$ = new A();
    constructor(e, n, i, p, f, he) {
      this.fb = e, this.slaConfigService = n, this.messageService = i, this.router = p, this.route = f, this.cdr = he;
    }
    ngOnInit() {
      this.initializeForm(), this.loadSlaDefinitions(), this.loadMockData(), this.checkRouteMode();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    initializeForm() {
      this.matrixForm = this.fb.group({ name: ["", [s.required, s.maxLength(100)]], slaDefinitionId: [null, [s.required]], isActive: [true], description: [""], escalationLevels: this.fb.array([], [s.required]) }), this.addEscalationLevel();
    }
    getLevelArray() {
      return this.matrixForm.get("escalationLevels");
    }
    addEscalationLevel() {
      let e = this.getLevelArray().length + 1, n = this.fb.group({ levelNumber: [e], thresholdPercentage: [null, [s.required, s.min(0), s.max(100)]], notificationChannel: [null, s.required], recipientType: [null, s.required], recipientValue: ["", s.required], messageTemplate: [""] });
      this.getLevelArray().push(n);
    }
    removeLevel(e) {
      this.getLevelArray().length <= 1 || (this.getLevelArray().removeAt(e), this.reorderLevels());
    }
    moveLevel(e, n) {
      let i = this.getLevelArray();
      if (n === "up" && e > 0) {
        let p = i.at(e);
        i.removeAt(e), i.insert(e - 1, p);
      } else if (n === "down" && e < i.length - 1) {
        let p = i.at(e);
        i.removeAt(e), i.insert(e + 1, p);
      }
      this.reorderLevels();
    }
    reorderLevels() {
      this.getLevelArray().controls.forEach((e, n) => {
        e.patchValue({ levelNumber: n + 1 });
      });
    }
    checkRouteMode() {
      let e = this.route.snapshot.paramMap.get("id");
      e && (this.matrixId = +e, this.isEditMode = this.router.url.includes("/edit"), this.isViewMode = !this.isEditMode, this.loadMatrix(this.matrixId)), this.updateBreadcrumbs();
    }
    updateBreadcrumbs() {
      this.breadcrumbItems = [{ label: "Configuration", url: "/main/sla/config" }, { label: "Escalation Matrices", url: "/main/sla/config/escalation-matrices" }, { label: this.isViewMode ? "View" : this.isEditMode ? "Edit" : "Create" }];
    }
    loadSlaDefinitions() {
      this.slaConfigService.getAllSLADefinitions().pipe(E((e) => {
        let n = Array.isArray(e) ? e : e?.content || e?.data?.content || e?.data || [];
        this.slaDefinitionOptions = n.map((i) => ({ label: i.name || "", value: i.id })), this.cdr.markForCheck();
      }), M(this.destroy$)).subscribe();
    }
    loadMockData() {
      this.userOptions = [{ label: "User 1", value: "user1" }, { label: "User 2", value: "user2" }], this.roleOptions = [{ label: "Admin", value: "admin" }, { label: "Manager", value: "manager" }];
    }
    loadMatrix(e) {
      this.loading = true, this.cdr.markForCheck(), this.slaConfigService.getEscalationMatrixById(e).pipe(E((n) => {
        n && (this.matrixForm.patchValue({ name: n.name, slaDefinitionId: n.slaDefinitionId, isActive: n.isActive, description: n.description }), this.getLevelArray().clear(), n.escalationLevels?.forEach((i) => {
          let p = this.fb.group({ levelNumber: [i.levelNumber], thresholdPercentage: [i.thresholdPercentage, [s.required, s.min(0), s.max(100)]], notificationChannel: [i.notificationChannel, s.required], recipientType: [i.recipientType, s.required], recipientValue: [i.recipientValue, s.required], messageTemplate: [i.messageTemplate] });
          this.getLevelArray().push(p);
        }), this.isViewMode && this.matrixForm.disable()), this.loading = false, this.cdr.markForCheck();
      }), I(() => (this.loading = false, this.cdr.markForCheck(), T(null))), M(this.destroy$)).subscribe();
    }
    onSave() {
      if (this.matrixForm.invalid) {
        this.matrixForm.markAllAsTouched();
        return;
      }
      this.saving = true;
      let e = this.matrixForm.getRawValue();
      (this.isEditMode && this.matrixId ? this.slaConfigService.updateEscalationMatrix(this.matrixId, e) : this.slaConfigService.createEscalationMatrix(e)).pipe(E(() => {
        this.messageService.add({ severity: "success", summary: "Saved" }), this.router.navigate(["/main/sla/config/escalation-matrices"]);
      }), I(() => (this.saving = false, this.messageService.add({ severity: "error", summary: "Error" }), this.cdr.markForCheck(), T(null))), M(this.destroy$)).subscribe();
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/escalation-matrices"]);
    }
    getRecipientOptions(e) {
      let n = this.getLevelArray().at(e).get("recipientType")?.value;
      return n === S.USER ? this.userOptions : n === S.ROLE ? this.roleOptions : [];
    }
    isEmailRecipient(e) {
      return this.getLevelArray().at(e).get("recipientType")?.value === S.EMAIL_ADDRESS;
    }
    static \u0275fac = function(n) {
      return new (n || t)(C(Z), C(ue), C(F), C(ie), C(te), C(B));
    };
    static \u0275cmp = k({ type: t, selectors: [["app-escalation-matrix-form"]], standalone: true, features: [P([F]), q], decls: 8, vars: 3, consts: [["dropdownRecipient", ""], [1, "container-fluid", "escalation-matrix-form-container"], [1, "ace-page-actions", "user-add-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], ["class", "ace-page-actions__right", 4, "ngIf"], ["class", "flex justify-content-center p-5", 4, "ngIf"], ["class", "row", 4, "ngIf"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save", 3, "btnClick", "buttonCustomStyle"], [1, "flex", "justify-content-center", "p-5"], [1, "row"], [1, "col-lg-8"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [3, "formGroup"], [1, "mb-4"], [1, "text-black", "fw-bold", "mb-3"], [1, "col-12", "col-md-6", "mb-3"], ["inputType", "text", "inputLabel", "Matrix Name", "formControlName", "name", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "SLA Definition", "inputPlaceholder", "Select SLA", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "slaDefinitionId", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], [1, "col-12", "mb-3"], ["inputType", "textarea", "inputLabel", "Description", "formControlName", "description", 3, "hasLabel", "rows", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "Active Status", "formControlName", "isActive", 3, "hasLabel", "inputCustomStyle"], [1, "d-flex", "justify-content-between", "align-items-center", "mb-3"], [1, "text-black", "fw-bold", "m-0"], ["buttonType", "button", "buttonText", "Add Level", 3, "btnClick", 4, "ngIf"], ["formArrayName", "escalationLevels", 1, "flex", "flex-column", "gap-3"], ["class", "p-3 border-1 border-round surface-border bg-light mb-3", 3, "formGroupName", 4, "ngFor", "ngForOf"], ["buttonType", "button", "buttonText", "Add Level", 3, "btnClick"], [1, "p-3", "border-1", "border-round", "surface-border", "bg-light", "mb-3", 3, "formGroupName"], [1, "font-bold"], ["class", "d-flex gap-2", 4, "ngIf"], ["inputType", "number", "inputLabel", "Threshold (%)", "formControlName", "thresholdPercentage", 3, "hasLabel", "isMandatory", "minValue", "maxValue", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Channel", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "notificationChannel", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Recipient Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "recipientType", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"], [4, "ngIf", "ngIfElse"], ["inputType", "textarea", "inputLabel", "Message Template", "formControlName", "messageTemplate", 3, "hasLabel", "rows", "inputCustomStyle"], [1, "d-flex", "gap-2"], ["type", "button", 1, "btn", "btn-sm", "btn-light", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["inputType", "text", "inputLabel", "Recipient", "inputPlaceholder", "email@example.com", "formControlName", "recipientValue", 3, "hasLabel", "isMandatory", "inputCustomStyle"], ["inputType", "dropdown", "inputLabel", "Recipient", "dropdownOptionId", "value", "dropdownOptionValue", "label", "formControlName", "recipientValue", 3, "hasLabel", "isMandatory", "dropdownData", "inputCustomStyle"]], template: function(n, i) {
      n & 1 && (l(0, "div", 1), m(1, "p-toast"), l(2, "div", 2)(3, "div", 3)(4, "app-button", 4), b("btnClick", function() {
        return i.onCancel();
      }), o()(), y(5, Se, 3, 4, "div", 5), o(), y(6, Me, 2, 0, "div", 6)(7, Ie, 27, 20, "div", 7), o()), n & 2 && (a(5), r("ngIf", !i.isViewMode), a(), r("ngIf", i.loading), a(), r("ngIf", !i.loading));
    }, dependencies: [H, j, G, ee, K, W, z, X, Y, J, Q, pe, oe, ne, ve, re, le, ae, se, me, ce, be, fe, de], styles: ['.escalation-matrix-form-container[_ngcontent-%COMP%]{padding:var(--spacing-md, 1rem);max-width:1000px;margin:0 auto}.escalation-matrix-form-container[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]{margin-bottom:1rem}.escalation-matrix-form-container[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]:after{content:" *";color:red}.escalation-matrix-form-container[_ngcontent-%COMP%]     .p-dropdown, .escalation-matrix-form-container[_ngcontent-%COMP%]     .p-inputnumber{width:100%}.escalation-matrix-form-container[_ngcontent-%COMP%]   .surface-ground[_ngcontent-%COMP%]{background-color:var(--surface-hover, #f8f9fa)}'], changeDetection: 0 });
  }
  return t;
})();
export { tt as EscalationMatrixFormComponent };
