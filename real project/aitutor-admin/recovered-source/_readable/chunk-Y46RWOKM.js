import { a as $ } from "./chunk-UGYPJC43.js";
import { a as M } from "./chunk-7ZYXLT64.js";
import "./chunk-AKL4ELOC.js";
import "./chunk-MIBTDJ7V.js";
import "./chunk-AHHLLOTN.js";
import "./chunk-GHECFN6X.js";
import "./chunk-GVDAW3S5.js";
import { a as Y, b as Z } from "./chunk-7WX5TWQS.js";
import "./chunk-4XSBQIQD.js";
import "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import "./chunk-PTT3WOP2.js";
import { Ib as G, db as q, kf as X } from "./chunk-5S4GQOVQ.js";
import { h as Q, l as I } from "./chunk-TUP6XBKB.js";
import { E as J, h as W, m as H } from "./chunk-DHALEJER.js";
import { $b as _, Ac as N, Dc as j, Ec as z, Fa as x, Fc as K, Fd as U, Ga as S, Gd as V, Jb as b, Kc as L, Lc as A, Mc as T, Nb as d, Pb as D, Rd as P, Uc as s, Vc as l, Zb as i, _b as o, dc as B, gc as h, ic as m, ma as y, qb as r, rb as w, va as v, wa as C, wc as p, xc as f, yc as u, zc as R } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var F = class n {
  static \u0275fac = function(t) {
    return new (t || n)();
  };
  static \u0275cmp = v({ type: n, selectors: [["app-system-configuration"]], decls: 1, vars: 0, template: function(t, a) {
    t & 1 && _(0, "router-outlet");
  }, dependencies: [Q] });
};
var ne = (n5) => ({ label: n5 }), ae = (n5) => [n5], re = () => ({ standalone: true });
function ie(n5, e) {
  if (n5 & 1 && (i(0, "div", 22), p(1), s(2, "aceTranslate"), o()), n5 & 2) {
    let t = m();
    r(), u(" ", l(2, 1, t.errorMessage), " ");
  }
}
function oe(n5, e) {
  if (n5 & 1 && (i(0, "div", 23), p(1), s(2, "aceTranslate"), o()), n5 & 2) {
    let t = m();
    r(), u(" ", l(2, 1, t.successMessage), " ");
  }
}
function se(n5, e) {
  n5 & 1 && (i(0, "div", 24), _(1, "i", 25), i(2, "span"), p(3), s(4, "aceTranslate"), o()()), n5 & 2 && (r(3), f(l(4, 1, "Loading platform features...")));
}
function le(n5, e) {
  if (n5 & 1) {
    let t = B();
    i(0, "div", 28)(1, "div", 29)(2, "strong"), p(3), s(4, "aceTranslate"), o(), i(5, "span"), p(6), s(7, "aceTranslate"), o()(), i(8, "div", 30)(9, "app-input", 31), K("ngModelChange", function(c) {
      let E = x(t).$implicit;
      return z(E.enabled, c) || (E.enabled = c), S(c);
    }), h("ngModelChange", function() {
      x(t);
      let c = m(2);
      return S(c.onFeatureToggle());
    }), o(), i(10, "span", 32), p(11), s(12, "aceTranslate"), o()()();
  }
  if (n5 & 2) {
    let t = e.$implicit, a = m(2);
    r(3), f(l(4, 9, t.label)), r(3), f(l(7, 11, t.description)), r(3), d("inputId", "platform-feature-" + t.key)("disabledInput", a.saving), j("ngModel", t.enabled), d("ngModelOptions", A(15, re)), r(), D("is-enabled", t.enabled), r(), u(" ", l(12, 13, t.enabled ? "Enabled" : "Disabled"), " ");
  }
}
function pe(n5, e) {
  if (n5 & 1 && (i(0, "div", 26), b(1, le, 13, 16, "div", 27), o()), n5 & 2) {
    let t = m();
    r(), d("ngForOf", t.visibleFeatures)("ngForTrackBy", t.trackByFeatureKey);
  }
}
var g = class n2 {
  constructor(e, t) {
    this.systemConfigurationService = e;
    this.systemFeaturesStore = t;
  }
  loading = false;
  saving = false;
  errorMessage = "";
  successMessage = "";
  lastUpdatedDisplayText = "-";
  currentId;
  originalPayload = null;
  features = [{ key: "corporateMode", label: "Corporate Mode", description: "Use corporate wording and menus across the admin platform.", enabled: false }, { key: "companyPortal", label: "Company Portal", description: "Show company management and related company workflows.", enabled: false }, { key: "parentPortal", label: "Parent Portal", description: "Show guardian management and parent-facing workflows.", enabled: false }, { key: "gamification", label: "Gamification", description: "Enable game content and gamified learning areas.", enabled: false }, { key: "assessment", label: "Assessment", description: "Enable student assessments, exams, and release workflows.", enabled: false }, { key: "liveClasses", label: "Live Classes", description: "Enable live class scheduling and delivery features.", enabled: false }, { key: "scorm", label: "SCORM", description: "Enable SCORM-compatible content support.", enabled: false }];
  ngOnInit() {
    this.loadFeatures();
  }
  loadFeatures() {
    this.loading = true, this.errorMessage = "", this.successMessage = "", this.systemConfigurationService.getPlatformFeatures().subscribe({ next: (e) => {
      let t = this.normalizeResponse(e);
      this.applyFeatureData(t), this.originalPayload = this.buildPayload(), this.loading = false;
    }, error: () => {
      this.errorMessage = "Failed to load platform features.", this.loading = false;
    } });
  }
  save() {
    this.loading || this.saving || !this.hasChanges || (this.saving = true, this.errorMessage = "", this.successMessage = "", this.systemConfigurationService.updatePlatformFeatures(this.buildPayload()).subscribe({ next: () => {
      this.originalPayload = this.buildPayload(), this.successMessage = "Platform features saved.", this.refreshRuntimeFeatures();
    }, error: () => {
      this.errorMessage = "Failed to save platform features.", this.saving = false;
    } }));
  }
  reset() {
    this.originalPayload && (this.applyFeatureData(this.originalPayload), this.errorMessage = "", this.successMessage = "");
  }
  onFeatureToggle() {
    this.errorMessage = "", this.successMessage = "", this.enforceCorporateModeRules();
  }
  get enabledCount() {
    return this.visibleFeatures.filter((e) => e.enabled).length;
  }
  get visibleFeatures() {
    return this.features.filter((e) => !this.isCorporateHiddenFeature(e.key));
  }
  get hasChanges() {
    return this.originalPayload ? JSON.stringify(this.buildPayload()) !== JSON.stringify(this.originalPayload) : false;
  }
  trackByFeatureKey(e, t) {
    return t.key;
  }
  refreshRuntimeFeatures() {
    this.systemFeaturesStore.refresh().subscribe({ next: () => {
      this.saving = false;
    }, error: () => {
      this.saving = false;
    } });
  }
  applyFeatureData(e) {
    this.currentId = e?.id, this.lastUpdatedDisplayText = e?.updatedAt ? new Date(e.updatedAt).toLocaleString() : "-", this.features.forEach((t) => {
      t.enabled = e?.[t.key] === true;
    }), this.enforceCorporateModeRules();
  }
  buildPayload() {
    this.enforceCorporateModeRules();
    let e = { id: this.currentId };
    return this.features.forEach((t) => {
      e[t.key] = t.enabled;
    }), e;
  }
  normalizeResponse(e) {
    return e ? e.data && typeof e.data == "object" ? e.data : e : null;
  }
  enforceCorporateModeRules() {
    let e = !this.isCorporateModeEnabled();
    this.setFeatureEnabled("companyPortal", e), this.setFeatureEnabled("parentPortal", e);
  }
  isCorporateModeEnabled() {
    return this.features.find((e) => e.key === "corporateMode")?.enabled === true;
  }
  isCorporateHiddenFeature(e) {
    return e === "companyPortal" || e === "parentPortal";
  }
  setFeatureEnabled(e, t) {
    let a = this.features.find((c) => c.key === e);
    a && (a.enabled = t);
  }
  static \u0275fac = function(t) {
    return new (t || n2)(w(Y), w(Z));
  };
  static \u0275cmp = v({ type: n2, selectors: [["app-platform-features"]], standalone: true, features: [L], decls: 39, vars: 38, consts: [[1, "container-fluid", "platform-features-page"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "alert", 4, "ngIf"], [1, "card", "feature-card"], [1, "card-header", "feature-card__header"], [1, "mb-1"], ["type", "button", 1, "btn", "btn-outline-primary", "btn-sm", 3, "click", "disabled"], [1, "card-body"], ["class", "feature-loading", 4, "ngIf"], ["class", "feature-grid", 4, "ngIf"], [1, "card-footer", "feature-card__footer"], [1, "last-updated"], [1, "feature-actions"], ["type", "button", 1, "btn", "btn-primary", 3, "click", "disabled"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "alert", 1, "alert", "alert-success"], [1, "feature-loading"], ["aria-hidden", "true", 1, "fa-solid", "fa-spinner", "fa-spin"], [1, "feature-grid"], ["class", "feature-row", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "feature-row"], [1, "feature-row__content"], [1, "feature-row__control"], ["inputType", "toggle", 3, "ngModelChange", "inputId", "disabledInput", "ngModel", "ngModelOptions"], [1, "feature-status"]], template: function(t, a) {
    t & 1 && (i(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), p(7), s(8, "aceTranslate"), o()(), i(9, "div", 7), _(10, "app-breadcrumb", 8), s(11, "aceTranslate"), o()(), b(12, ie, 3, 3, "div", 9)(13, oe, 3, 3, "div", 10), i(14, "div", 11)(15, "div", 12)(16, "div")(17, "h6", 13), p(18), s(19, "aceTranslate"), o(), i(20, "span"), p(21), s(22, "aceTranslate"), o()(), i(23, "button", 14), h("click", function() {
      return a.loadFeatures();
    }), p(24), s(25, "aceTranslate"), s(26, "aceTranslate"), o()(), i(27, "div", 15), b(28, se, 5, 3, "div", 16)(29, pe, 2, 2, "div", 17), o(), i(30, "div", 18)(31, "span", 19), p(32), s(33, "aceTranslate"), o(), i(34, "div", 20)(35, "button", 21), h("click", function() {
      return a.save();
    }), p(36), s(37, "aceTranslate"), s(38, "aceTranslate"), o()()()()()()()()), t & 2 && (r(7), f(l(8, 16, "Platform Features")), r(3), d("items", T(36, ae, T(34, ne, l(11, 18, "Platform Features")))), r(2), d("ngIf", a.errorMessage), r(), d("ngIf", a.successMessage), r(5), f(l(19, 20, "Feature Availability")), r(3), N("", a.enabledCount, " / ", a.visibleFeatures.length, " ", l(22, 22, "Enabled"), ""), r(2), d("disabled", a.loading || a.saving), r(), u(" ", a.loading ? l(25, 24, "Loading...") : l(26, 26, "Refresh"), " "), r(4), d("ngIf", a.loading), r(), d("ngIf", !a.loading), r(3), R(" ", l(33, 28, "Last Updated On"), ": ", a.lastUpdatedDisplayText, " "), r(3), d("disabled", a.loading || a.saving || !a.hasChanges), r(), u(" ", a.saving ? l(37, 30, "Saving...") : l(38, 32, "Save"), " "));
  }, dependencies: [P, U, V, J, W, H, q, G, X], styles: [`

[_nghost-%COMP%] {
  display: block;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-card[_ngcontent-%COMP%] {
  overflow: hidden;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-card__header[_ngcontent-%COMP%], 
.platform-features-page[_ngcontent-%COMP%]   .feature-card__footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-card__header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], 
.platform-features-page[_ngcontent-%COMP%]   .last-updated[_ngcontent-%COMP%] {
  color: var(--bs-secondary-color, #6c757d);
  font-size: 0.8125rem;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-grid[_ngcontent-%COMP%] {
  display: grid;
  gap: 0.75rem;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  min-height: 72px;
  padding: 0.875rem 1rem;
  border: 1px solid var(--bs-border-color, #dee2e6);
  border-radius: 8px;
  background: var(--bs-body-bg, #ffffff);
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row__content[_ngcontent-%COMP%] {
  min-width: 0;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row__content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  display: block;
  margin-bottom: 0.2rem;
  color: var(--bs-heading-color, #3e556e);
  font-size: 0.9375rem;
  font-weight: 600;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row__content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  display: block;
  color: var(--bs-secondary-color, #6c757d);
  font-size: 0.8125rem;
  line-height: 1.4;
  text-wrap: pretty;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row__control[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 126px;
  justify-content: flex-end;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-row__control[_ngcontent-%COMP%]   app-input[_ngcontent-%COMP%] {
  display: inline-flex;
  height: 38px;
  align-items: center;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-status[_ngcontent-%COMP%] {
  min-width: 58px;
  color: var(--bs-secondary-color, #6c757d);
  font-size: 0.8125rem;
  font-weight: 600;
}
.platform-features-page[_ngcontent-%COMP%]   .feature-status.is-enabled[_ngcontent-%COMP%] {
  color: var(--default-color, #3333ff);
}
.platform-features-page[_ngcontent-%COMP%]   .feature-loading[_ngcontent-%COMP%] {
  min-height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: var(--bs-secondary-color, #6c757d);
}
.platform-features-page[_ngcontent-%COMP%]   .feature-actions[_ngcontent-%COMP%] {
  display: inline-flex;
  gap: 0.625rem;
}
@media (max-width: 640px) {
  .platform-features-page[_ngcontent-%COMP%]   .feature-card__header[_ngcontent-%COMP%], 
   .platform-features-page[_ngcontent-%COMP%]   .feature-card__footer[_ngcontent-%COMP%], 
   .platform-features-page[_ngcontent-%COMP%]   .feature-row[_ngcontent-%COMP%] {
    align-items: stretch;
    grid-template-columns: 1fr;
    flex-direction: column;
  }
  .platform-features-page[_ngcontent-%COMP%]   .feature-row__control[_ngcontent-%COMP%], 
   .platform-features-page[_ngcontent-%COMP%]   .feature-actions[_ngcontent-%COMP%] {
    width: 100%;
    justify-content: space-between;
  }
  .platform-features-page[_ngcontent-%COMP%]   .feature-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {
    flex: 1 1 0;
  }
}`] });
};
var de = [{ path: "", component: F }, { path: "daily-quotes", component: M }, { path: "terms", component: $ }, { path: "platform-features", component: g }], O = class n3 {
  static \u0275fac = function(t) {
    return new (t || n3)();
  };
  static \u0275mod = C({ type: n3 });
  static \u0275inj = y({ imports: [I.forChild(de), I] });
};
var ee = class n4 {
  static \u0275fac = function(t) {
    return new (t || n4)();
  };
  static \u0275mod = C({ type: n4 });
  static \u0275inj = y({ imports: [P, O, M, g] });
};
export { ee as SystemConfigurationModule };
