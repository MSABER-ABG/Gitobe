import "./chunk-WJOIPVYG.js";
import { a as f } from "./chunk-PTT3WOP2.js";
import { $a as B, Ib as x, db as H, kf as F } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { E as W, h as O, m as _ } from "./chunk-DHALEJER.js";
import { $b as d, Dc as w, Ec as L, Fc as E, Gd as Q, Jb as y, Kc as T, Mc as b, Nb as p, Rd as G, Uc as l, Vc as s, Zb as n, _b as r, ae as D, ic as C, la as h, qa as I, qb as a, rb as v, va as M, wc as m, x as S, xc as u } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var c = class e {
  constructor(t) {
    this.http = t;
  }
  endpoints = f.generalSetting;
  get() {
    return this.http.get(`${f.baseUrl}${this.endpoints.base}`).pipe(S((t) => t.data));
  }
  static \u0275fac = function(i) {
    return new (i || e)(I(D));
  };
  static \u0275prov = h({ token: e, factory: e.\u0275fac, providedIn: "root" });
};
var P = (e3) => ({ label: e3 }), R = (e3) => [e3];
function k(e3, t) {
  if (e3 & 1 && (n(0, "div", 17), m(1), r()), e3 & 2) {
    let i = C();
    a(), u(i.errorMessage);
  }
}
var j = class e2 {
  constructor(t, i) {
    this.svc = t;
    this.translationService = i;
  }
  enabledOptions = [];
  aiQuotaEnabled = false;
  aiMessageLimit = "";
  aiQuotaWindowHours = "";
  loading = false;
  errorMessage = "";
  ngOnInit() {
    this.enabledOptions = [{ value: true, label: this.translationService.translate("Enabled") }, { value: false, label: this.translationService.translate("Disabled") }], this.loadData();
  }
  loadData() {
    this.loading = true, this.errorMessage = "", this.svc.get().subscribe({ next: (t) => {
      this.aiQuotaEnabled = t?.aiQuotaEnabled ?? false, this.aiMessageLimit = t?.aiMessageLimit != null ? String(t.aiMessageLimit) : "", this.aiQuotaWindowHours = t?.aiQuotaWindowHours != null ? String(t.aiQuotaWindowHours) : "", this.loading = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load settings."), this.loading = false;
    } });
  }
  static \u0275fac = function(i) {
    return new (i || e2)(v(c), v(B));
  };
  static \u0275cmp = M({ type: e2, selectors: [["app-general-settings"]], standalone: true, features: [T], decls: 28, vars: 33, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [1, "card", "mb-4"], [1, "card-header"], [1, "mb-0"], [1, "card-body", "row", "g-3"], [1, "col-md-4"], ["inputType", "dropdown", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "ngModelChange", "hasLabel", "inputLabel", "dropdownData", "disabledInput", "ngModel"], ["inputType", "number", 3, "hasLabel", "inputLabel", "disabledInput", "value"], ["role", "alert", 1, "alert", "alert-danger"]], template: function(i, o) {
    i & 1 && (n(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), m(7), l(8, "aceTranslate"), r()(), n(9, "div", 7), d(10, "app-breadcrumb", 8), l(11, "aceTranslate"), r()(), y(12, k, 2, 1, "div", 9), n(13, "div", 10)(14, "div", 11)(15, "h6", 12), m(16), l(17, "aceTranslate"), r()(), n(18, "div", 13)(19, "div", 14)(20, "app-input", 15), l(21, "aceTranslate"), E("ngModelChange", function(g) {
      return L(o.aiQuotaEnabled, g) || (o.aiQuotaEnabled = g), g;
    }), r()(), n(22, "div", 14), d(23, "app-input", 16), l(24, "aceTranslate"), r(), n(25, "div", 14), d(26, "app-input", 16), l(27, "aceTranslate"), r()()()()()()()), i & 2 && (a(7), u(s(8, 17, "General Settings")), a(3), p("items", b(31, R, b(29, P, s(11, 19, "General Settings")))), a(2), p("ngIf", o.errorMessage), a(4), u(s(17, 21, "AI Message Quota")), a(4), p("hasLabel", true)("inputLabel", s(21, 23, "Enable AI Message Quota"))("dropdownData", o.enabledOptions)("disabledInput", true), w("ngModel", o.aiQuotaEnabled), a(3), p("hasLabel", true)("inputLabel", s(24, 25, "AI Message Limit"))("disabledInput", true)("value", o.aiMessageLimit), a(3), p("hasLabel", true)("inputLabel", s(27, 27, "Quota Window (hours)"))("disabledInput", true)("value", o.aiQuotaWindowHours));
  }, dependencies: [G, Q, W, O, _, x, H, F] });
};
export { j as GeneralSettingsComponent };
