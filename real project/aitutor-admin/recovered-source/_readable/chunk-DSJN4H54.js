import { a as R } from "./chunk-JRVWMEMN.js";
import { a as G } from "./chunk-7SMFM2NG.js";
import { a as B } from "./chunk-HSK2FYVO.js";
import { a as A } from "./chunk-2B3HLOVS.js";
import { Ib as H } from "./chunk-5S4GQOVQ.js";
import { g as k, i as q } from "./chunk-TUP6XBKB.js";
import { D as O, F as j, e as p, h as U, i as V, n as D, s as P, v as $ } from "./chunk-DHALEJER.js";
import { $b as s, Fa as I, Ga as x, Gd as M, Jb as g, Kc as w, Lc as _, M as h, Nb as o, Nc as L, Rd as N, Zb as r, _b as m, dc as F, ea as u, f as T, ga as y, gc as C, ic as b, qb as a, r as v, rb as c, va as S, wc as l, yc as E, zb as f } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var J = () => ({ id: "ACTIVE", value: "Active" }), K = () => ({ id: "INACTIVE", value: "Inactive" }), Q = (i, d) => [i, d];
function W(i, d) {
  i & 1 && (r(0, "div", 5), s(1, "app-ui-loading"), m());
}
function X(i, d) {
  if (i & 1 && (r(0, "div", 23), l(1), m()), i & 2) {
    let e = b(2);
    a(), E(" ", e.error(), " ");
  }
}
function Y(i, d) {
  i & 1 && (r(0, "div", 24), l(1, " Team ID is required. "), m());
}
function Z(i, d) {
  i & 1 && (r(0, "div", 24), l(1, " Team Name is required. "), m());
}
function ee(i, d) {
  if (i & 1) {
    let e = F();
    r(0, "div", 6), g(1, X, 2, 1, "div", 7), r(2, "form", 8), C("ngSubmit", function() {
      I(e);
      let n = b();
      return x(n.onSubmit());
    }), r(3, "div", 9)(4, "h3", 10), l(5, "Team Details"), m(), r(6, "div", 11)(7, "div", 12), s(8, "app-input", 13), g(9, Y, 2, 0, "div", 14), m(), r(10, "div", 12), s(11, "app-input", 15), m(), r(12, "div", 16), s(13, "app-input", 17), g(14, Z, 2, 0, "div", 14), m(), r(15, "div", 16), s(16, "app-input", 18), r(17, "p", 19), l(18, "Enter the numeric ID of the user."), m()()()(), r(19, "div", 20)(20, "app-ui-button", 21), C("onClick", function() {
      I(e);
      let n = b();
      return x(n.onCancel());
    }), m(), s(21, "app-ui-button", 22), m()()();
  }
  if (i & 2) {
    let e = b();
    a(), o("ngIf", e.error()), a(), o("formGroup", e.teamForm), a(6), o("hasLabel", true)("isMandatory", true)("disabledInput", e.isEditMode()), a(), o("ngIf", e.isInvalid("teamId")), a(2), o("hasLabel", true)("isMandatory", true)("dropdownData", L(17, Q, _(15, J), _(16, K))), a(2), o("hasLabel", true)("isMandatory", true), a(), o("ngIf", e.isInvalid("teamName")), a(2), o("hasLabel", true), a(5), o("label", e.isEditMode() ? "Update Team" : "Create Team")("loading", e.submitting());
  }
}
var be = (() => {
  class i {
    fb;
    slaConfigService;
    router;
    route;
    teamForm;
    isEditMode = f(false);
    loading = f(false);
    submitting = f(false);
    error = f(null);
    teamId = null;
    destroy$ = new T();
    constructor(e, t, n, z) {
      this.fb = e, this.slaConfigService = t, this.router = n, this.route = z, this.teamForm = this.fb.group({ teamId: ["", [p.required, p.maxLength(50)]], teamName: ["", [p.required, p.maxLength(200)]], teamLeadUserId: [""], status: ["ACTIVE", p.required] });
    }
    ngOnInit() {
      this.route.params.pipe(u(this.destroy$)).subscribe((e) => {
        e.id && (this.isEditMode.set(true), this.teamId = +e.id, this.loadTeam(this.teamId), this.teamForm.get("teamId")?.disable());
      });
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadTeam(e) {
      this.loading.set(true), this.slaConfigService.getTeamById(e).pipe(y((t) => {
        t && this.teamForm.patchValue({ teamId: t.teamId, teamName: t.teamName, teamLeadUserId: t.teamLeadUserId, status: t.status }), this.loading.set(false);
      }), h((t) => (this.error.set("Failed to load team details."), this.loading.set(false), v(null))), u(this.destroy$)).subscribe();
    }
    onSubmit() {
      if (this.teamForm.invalid) {
        this.teamForm.markAllAsTouched();
        return;
      }
      this.submitting.set(true), this.error.set(null);
      let e = this.teamForm.getRawValue();
      if (this.isEditMode()) {
        let t = { teamName: e.teamName, teamLeadUserId: e.teamLeadUserId || null, status: e.status };
        this.slaConfigService.updateTeam(this.teamId, t).pipe(y(() => {
          this.submitting.set(false), this.router.navigate(["/main/sla/config/teams"]);
        }), h((n) => (this.error.set("Failed to update team. " + (n.error?.message || "")), this.submitting.set(false), v(null))), u(this.destroy$)).subscribe();
      } else {
        let t = { teamId: e.teamId, teamName: e.teamName, teamLeadUserId: e.teamLeadUserId || null, status: e.status };
        this.slaConfigService.createTeam(t).pipe(y(() => {
          this.submitting.set(false), this.router.navigate(["/main/sla/config/teams"]);
        }), h((n) => (this.error.set("Failed to create team. " + (n.error?.message || "")), this.submitting.set(false), v(null))), u(this.destroy$)).subscribe();
      }
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/teams"]);
    }
    isInvalid(e) {
      let t = this.teamForm.get(e);
      return !!(t && t.invalid && (t.dirty || t.touched));
    }
    static \u0275fac = function(t) {
      return new (t || i)(c(O), c(A), c(q), c(k));
    };
    static \u0275cmp = S({ type: i, selectors: [["app-team-form"]], standalone: true, features: [w], decls: 5, vars: 4, consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-users", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-3xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-3xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "form-section"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "Team ID", "inputPlaceholder", "e.g. T-001", "formControlName", "teamId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "status", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "form-group", "md:col-span-2"], ["inputType", "text", "inputLabel", "Team Name", "inputPlaceholder", "Enter team name", "formControlName", "teamName", 3, "hasLabel", "isMandatory"], ["inputType", "number", "inputLabel", "Team Lead User ID", "inputPlaceholder", "Enter user ID (optional)", "formControlName", "teamLeadUserId", 3, "hasLabel"], [1, "text-xs", "text-gray-500", "mt-1"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]], template: function(t, n) {
      t & 1 && (r(0, "div", 0), s(1, "app-page-header", 1), r(2, "div", 2), g(3, W, 2, 0, "div", 3)(4, ee, 22, 20, "div", 4), m()()), t & 2 && (a(), o("title", n.isEditMode() ? "Edit Team" : "Create Team")("showBreadcrumbs", true), a(2), o("ngIf", n.loading()), a(), o("ngIf", !n.loading()));
    }, dependencies: [N, M, j, D, U, V, P, $, H, R, G, B], styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"] });
  }
  return i;
})();
export { be as TeamFormComponent };
