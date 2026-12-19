import { a as J } from "./chunk-JRVWMEMN.js";
import { a as H } from "./chunk-7SMFM2NG.js";
import { a as z } from "./chunk-HSK2FYVO.js";
import { a as B } from "./chunk-2B3HLOVS.js";
import { Ib as K } from "./chunk-5S4GQOVQ.js";
import { g as q, i as G } from "./chunk-TUP6XBKB.js";
import { D as j, F as k, e as m, h as P, i as D, n as V, s as R, v as $ } from "./chunk-DHALEJER.js";
import { $b as l, Fa as C, Ga as _, Gd as U, Jb as f, Kc as w, Lc as b, M as h, Nb as o, Nc as A, Rd as O, V as x, Zb as n, _b as a, dc as M, ea as u, f as L, ga as v, gc as I, ic as E, qb as r, r as g, rb as y, va as F, wc as d, yc as T, zb as c } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var W = () => ({ id: "ACTIVE", value: "Active" }), X = () => ({ id: "INACTIVE", value: "Inactive" }), Y = (i, p) => [i, p], S = () => ({ marginBottom: "15px" });
function Z(i, p) {
  i & 1 && (n(0, "div", 5), l(1, "app-ui-loading"), a());
}
function ee(i, p) {
  if (i & 1 && (n(0, "div", 31), d(1), a()), i & 2) {
    let e = E(2);
    r(), T(" ", e.error(), " ");
  }
}
function te(i, p) {
  i & 1 && (n(0, "div", 32), d(1, " User ID is required. "), a());
}
function ie(i, p) {
  i & 1 && (n(0, "div", 32), d(1, " Username is required. "), a());
}
function ne(i, p) {
  i & 1 && (n(0, "div", 32), d(1, " Valid email is required. "), a());
}
function re(i, p) {
  if (i & 1) {
    let e = M();
    n(0, "div", 6), f(1, ee, 2, 1, "div", 7), n(2, "form", 8), I("ngSubmit", function() {
      C(e);
      let s = E();
      return _(s.onSubmit());
    }), n(3, "div", 9)(4, "div", 10)(5, "h3", 11), d(6, "Basic Information"), a(), n(7, "div", 12)(8, "div", 13), l(9, "app-input", 14), f(10, te, 2, 0, "div", 15), a(), n(11, "div", 13), l(12, "app-input", 16), f(13, ie, 2, 0, "div", 15), a(), n(14, "div", 13), l(15, "app-input", 17), f(16, ne, 2, 0, "div", 15), a(), n(17, "div", 13), l(18, "app-input", 18), a(), n(19, "div", 13), l(20, "app-input", 19), a(), n(21, "div", 13), l(22, "app-input", 20), a()()(), n(23, "div", 21)(24, "h3", 11), d(25, "Role & Team"), a(), n(26, "div", 13), l(27, "app-input", 22), a(), n(28, "div", 13), l(29, "app-input", 23), a()(), n(30, "div", 21)(31, "h3", 11), d(32, "Notification Preferences"), a(), n(33, "div", 24), l(34, "app-input", 25)(35, "app-input", 26)(36, "app-input", 27), a()()(), n(37, "div", 28)(38, "app-ui-button", 29), I("onClick", function() {
      C(e);
      let s = E();
      return _(s.onCancel());
    }), a(), l(39, "app-ui-button", 30), a()()();
  }
  if (i & 2) {
    let e = E();
    r(), o("ngIf", e.error()), r(), o("formGroup", e.userForm), r(7), o("hasLabel", true)("isMandatory", true)("disabledInput", e.isEditMode()), r(), o("ngIf", e.isInvalid("userId")), r(2), o("hasLabel", true)("isMandatory", true), r(), o("ngIf", e.isInvalid("username")), r(2), o("hasLabel", true)("isMandatory", true), r(), o("ngIf", e.isInvalid("email")), r(2), o("hasLabel", true), r(2), o("hasLabel", true), r(2), o("hasLabel", true)("isMandatory", true)("dropdownData", A(32, Y, b(30, W), b(31, X))), r(5), o("hasLabel", true)("isMandatory", true)("dropdownData", e.userRoleOptions), r(2), o("hasLabel", true)("dropdownData", e.teams()), r(5), o("hasLabel", true)("inputCustomStyle", b(35, S)), r(), o("hasLabel", true)("inputCustomStyle", b(36, S)), r(), o("hasLabel", true)("inputCustomStyle", b(37, S)), r(3), o("label", e.isEditMode() ? "Update User" : "Create User")("loading", e.submitting());
  }
}
var N = (function(i) {
  return i.ADMIN = "ADMIN", i.SLA_MANAGER = "SLA_MANAGER", i.TEAM_LEAD = "TEAM_LEAD", i.AGENT = "AGENT", i.REPORTER = "REPORTER", i;
})(N || {}), Ee = (() => {
  class i {
    fb;
    slaConfigService;
    router;
    route;
    userForm;
    isEditMode = c(false);
    loading = c(false);
    submitting = c(false);
    error = c(null);
    userId = null;
    teams = c([]);
    userRoles = Object.values(N);
    userRoleOptions = Object.values(N).map((e) => ({ id: e, value: e }));
    destroy$ = new L();
    constructor(e, t, s, Q) {
      this.fb = e, this.slaConfigService = t, this.router = s, this.route = Q, this.userForm = this.fb.group({ userId: ["", [m.required, m.maxLength(50)]], username: ["", [m.required, m.maxLength(100)]], email: ["", [m.required, m.email, m.maxLength(100)]], fullName: ["", m.maxLength(200)], role: [N.AGENT, m.required], teamId: [null], phoneNumber: ["", m.maxLength(20)], status: ["ACTIVE", m.required], emailNotificationsEnabled: [true], smsNotificationsEnabled: [false], inAppNotificationsEnabled: [true] });
    }
    ngOnInit() {
      this.loadTeams(), this.route.params.pipe(u(this.destroy$)).subscribe((e) => {
        e.id && (this.isEditMode.set(true), this.userId = +e.id, this.loadUser(this.userId), this.userForm.get("userId")?.disable(), this.userForm.get("username")?.disable());
      });
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadTeams() {
      this.slaConfigService.getAllTeams(0, 100).pipe(v((e) => {
        this.teams.set(e.content || []);
      }), h(() => g([])), u(this.destroy$)).subscribe();
    }
    loadUser(e) {
      this.loading.set(true), this.slaConfigService.getUserById(e).pipe(v((t) => {
        t && (this.userForm.patchValue({ userId: t.userId, username: t.username, email: t.email, fullName: t.fullName, role: t.role, teamId: t.teamId, phoneNumber: t.phoneNumber, status: t.status, emailNotificationsEnabled: t.emailNotificationsEnabled, smsNotificationsEnabled: t.smsNotificationsEnabled, inAppNotificationsEnabled: t.inAppNotificationsEnabled }), this.isEditMode() && this.userForm.get("username")?.enable()), this.loading.set(false);
      }), h((t) => (this.error.set("Failed to load user details."), this.loading.set(false), g(null))), u(this.destroy$)).subscribe();
    }
    onSubmit() {
      if (this.userForm.invalid) {
        this.userForm.markAllAsTouched();
        return;
      }
      this.submitting.set(true), this.error.set(null);
      let e = this.userForm.getRawValue();
      if (this.isEditMode()) {
        let t = { username: e.username, email: e.email, fullName: e.fullName, role: e.role, teamId: e.teamId || null, phoneNumber: e.phoneNumber, status: e.status, emailNotificationsEnabled: e.emailNotificationsEnabled, smsNotificationsEnabled: e.smsNotificationsEnabled, inAppNotificationsEnabled: e.inAppNotificationsEnabled };
        this.slaConfigService.updateUser(this.userId, t).pipe(v(() => {
          this.router.navigate(["/main/sla/config/users"]);
        }), h((s) => (this.error.set("Failed to update user. " + (s.error?.message || "")), g(null))), x(() => this.submitting.set(false)), u(this.destroy$)).subscribe();
      } else {
        let t = { userId: e.userId, username: e.username, email: e.email, fullName: e.fullName, role: e.role, teamId: e.teamId || null, phoneNumber: e.phoneNumber, status: e.status, emailNotificationsEnabled: e.emailNotificationsEnabled, smsNotificationsEnabled: e.smsNotificationsEnabled, inAppNotificationsEnabled: e.inAppNotificationsEnabled };
        this.slaConfigService.createUser(t).pipe(v(() => {
          this.router.navigate(["/main/sla/config/users"]);
        }), h((s) => (this.error.set("Failed to create user. " + (s.error?.message || "")), g(null))), x(() => this.submitting.set(false)), u(this.destroy$)).subscribe();
      }
    }
    onCancel() {
      this.router.navigate(["/main/sla/config/users"]);
    }
    isInvalid(e) {
      let t = this.userForm.get(e);
      return !!(t && t.invalid && (t.dirty || t.touched));
    }
    static \u0275fac = function(t) {
      return new (t || i)(y(j), y(B), y(G), y(q));
    };
    static \u0275cmp = F({ type: i, selectors: [["app-user-form"]], standalone: true, features: [w], decls: 5, vars: 4, consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-user", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-4xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-4xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-6"], [1, "form-section", "md:col-span-2"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "User ID", "inputPlaceholder", "e.g. U-001", "formControlName", "userId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "text", "inputLabel", "Username", "inputPlaceholder", "Enter username", "formControlName", "username", 3, "hasLabel", "isMandatory"], ["inputType", "email", "inputLabel", "Email", "inputPlaceholder", "email@example.com", "formControlName", "email", 3, "hasLabel", "isMandatory"], ["inputType", "text", "inputLabel", "Full Name", "inputPlaceholder", "John Doe", "formControlName", "fullName", 3, "hasLabel"], ["inputType", "text", "inputLabel", "Phone Number", "inputPlaceholder", "+1234567890", "formControlName", "phoneNumber", 3, "hasLabel"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "status", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "form-section"], ["inputType", "dropdown", "inputLabel", "Role", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "role", 3, "hasLabel", "isMandatory", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Team", "inputPlaceholder", "Select a team...", "dropdownOptionId", "id", "dropdownOptionValue", "teamName", "formControlName", "teamId", 3, "hasLabel", "dropdownData"], [1, "form-checkbox-group"], ["inputType", "toggle", "inputLabel", "Email Notifications", "formControlName", "emailNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "SMS Notifications", "formControlName", "smsNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], ["inputType", "toggle", "inputLabel", "In-App Notifications", "formControlName", "inAppNotificationsEnabled", 3, "hasLabel", "inputCustomStyle"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]], template: function(t, s) {
      t & 1 && (n(0, "div", 0), l(1, "app-page-header", 1), n(2, "div", 2), f(3, Z, 2, 0, "div", 3)(4, re, 40, 38, "div", 4), a()()), t & 2 && (r(), o("title", s.isEditMode() ? "Edit User" : "Create User")("showBreadcrumbs", true), r(2), o("ngIf", s.loading()), r(), o("ngIf", !s.loading()));
    }, dependencies: [O, U, k, V, P, D, R, $, K, J, H, z], styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.form-checkbox-group[_ngcontent-%COMP%]{@apply flex flex-col space-y-2;}.checkbox-label[_ngcontent-%COMP%]{@apply flex items-center space-x-2 text-sm text-gray-700;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"] });
  }
  return i;
})();
export { Ee as UserFormComponent };
