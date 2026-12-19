import { Ib as I, Ra as D, Za as S, eb as T, nc as k } from "./chunk-5S4GQOVQ.js";
import { i as x } from "./chunk-TUP6XBKB.js";
import { E as P, h as v, m as O } from "./chunk-DHALEJER.js";
import { Dc as p, Ec as g, Fc as h, Kc as y, Lc as d, Nb as s, Rd as w, Zb as o, _b as i, gc as m, qb as l, rb as c, va as M, wc as _ } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as C, b as f } from "./chunk-UD2GZIDF.js";
var A = () => ({ minWidth: "136px", height: "44px" }), F = () => ({ minWidth: "160px", height: "44px" }), b = () => ({ marginBottom: "15px" }), z = (() => {
  class u {
    availabilityService;
    aceNotification;
    caseDetailsService;
    router;
    userOptions = [];
    delegations = [];
    defaultTenantId;
    newDelegation = { userId: "", delegateToUserId: "", tenantId: "DEFAULT_TENANT", startAt: "", endAt: "" };
    constructor(r, a, t, n) {
      this.availabilityService = r, this.aceNotification = a, this.caseDetailsService = t, this.router = n, this.defaultTenantId = this.availabilityService.getTenantId(), this.newDelegation.tenantId = this.defaultTenantId;
    }
    ngOnInit() {
      this.loadUsers(), this.loadDelegations();
    }
    loadUsers() {
      this.caseDetailsService.getDropdownDataUsingFieldId("ASSIGNED_TO").subscribe({ next: (r) => {
        this.userOptions = (r?.data || []).map((a) => ({ label: a?.value || a?.label || a?.id, value: a?.id }));
      }, error: () => {
        this.userOptions = [], this.aceNotification.error("Failed to load users");
      } });
    }
    loadDelegations() {
      this.availabilityService.getAllDelegations().subscribe({ next: (r) => {
        this.delegations = r ?? [];
      }, error: () => {
        this.delegations = [];
      } });
    }
    addDelegation() {
      if (!this.newDelegation.userId || !this.newDelegation.delegateToUserId || !this.newDelegation.startAt) {
        this.aceNotification.warning("Please fill in the required delegation fields");
        return;
      }
      if (this.newDelegation.delegateToUserId === this.newDelegation.userId) {
        this.aceNotification.warning("Delegated user must be different from the source user");
        return;
      }
      if (this.newDelegation.endAt && new Date(this.newDelegation.endAt) < new Date(this.newDelegation.startAt)) {
        this.aceNotification.warning("End time must be greater than or equal to start time");
        return;
      }
      if (this.hasDuplicateDelegation()) {
        this.aceNotification.warning("An overlapping delegation already exists for the selected users");
        return;
      }
      this.availabilityService.createDelegation(f(C({}, this.newDelegation), { tenantId: this.defaultTenantId })).subscribe({ next: () => {
        this.aceNotification.success("Delegation created successfully"), this.router.navigate(["/main/availability/delegation"]);
      }, error: () => this.aceNotification.error("Failed to create delegation") });
    }
    goBack() {
      this.router.navigate(["/main/availability/delegation"]);
    }
    hasDuplicateDelegation() {
      let r = new Date(this.newDelegation.startAt).getTime(), a = this.newDelegation.endAt ? new Date(this.newDelegation.endAt).getTime() : Number.MAX_SAFE_INTEGER;
      return this.delegations.some((t) => {
        if (t.userId !== this.newDelegation.userId || t.delegateToUserId !== this.newDelegation.delegateToUserId) return false;
        let n = t.startAt ? new Date(t.startAt).getTime() : 0, e = t.endAt ? new Date(t.endAt).getTime() : Number.MAX_SAFE_INTEGER;
        return n <= a && e >= r;
      });
    }
    static \u0275fac = function(a) {
      return new (a || u)(c(k), c(D), c(S), c(x));
    };
    static \u0275cmp = M({ type: u, selectors: [["app-delegation-form"]], standalone: true, features: [y], decls: 28, vars: 24, consts: [[1, "delegation-form-page"], [1, "ace-page-actions"], [1, "ace-page-actions__left"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonStyle", "withLeftIcon", "buttonFontawesomeIcon", "fa-arrow-left", "buttonText", "Back to List", 3, "btnClick"], [1, "ace-page-actions__right"], ["buttonType", "button", "buttonMainStyle", "normal-btn-border", "buttonText", "Cancel", 3, "btnClick", "buttonCustomStyle"], ["buttonType", "button", "buttonText", "Save Delegation", 3, "btnClick", "buttonCustomStyle"], [1, "row", "g-3"], [1, "col-lg-6"], [1, "section-container", "ace-template-container"], [1, "section-title", "ace-template-container__header"], [1, "project-font"], [1, "section-content", "ace-template-container__body"], [1, "mb-3"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "User", "inputPlaceholder", "Select User", 3, "ngModelChange", "dropdownData", "ngModel", "filterDropdown", "hasLabel", "inputCustomStyle"], ["inputType", "dropdown", "dropdownOptionValue", "label", "dropdownOptionId", "value", "inputLabel", "Delegate To", "inputPlaceholder", "Select Delegate", 3, "ngModelChange", "dropdownData", "ngModel", "filterDropdown", "hasLabel", "inputCustomStyle"], ["inputType", "datetime-local", "inputLabel", "Start Time", "inputPlaceholder", "Select Start", 3, "ngModelChange", "ngModel", "hasLabel", "inputCustomStyle"], ["inputType", "datetime-local", "inputLabel", "End Time", "inputPlaceholder", "Select End", 3, "ngModelChange", "ngModel", "hasLabel", "inputCustomStyle"]], template: function(a, t) {
      a & 1 && (o(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "app-button", 3), m("btnClick", function() {
        return t.goBack();
      }), i()(), o(4, "div", 4)(5, "app-button", 5), m("btnClick", function() {
        return t.goBack();
      }), i(), o(6, "app-button", 6), m("btnClick", function() {
        return t.addDelegation();
      }), i()()(), o(7, "div", 7)(8, "div", 8)(9, "div", 9)(10, "div", 10)(11, "span", 11), _(12, "Delegation Details"), i()(), o(13, "div", 12)(14, "div", 13)(15, "app-input", 14), h("ngModelChange", function(e) {
        return g(t.newDelegation.userId, e) || (t.newDelegation.userId = e), e;
      }), i()(), o(16, "div")(17, "app-input", 15), h("ngModelChange", function(e) {
        return g(t.newDelegation.delegateToUserId, e) || (t.newDelegation.delegateToUserId = e), e;
      }), i()()()()(), o(18, "div", 8)(19, "div", 9)(20, "div", 10)(21, "span", 11), _(22, "Delegation Period"), i()(), o(23, "div", 12)(24, "div", 13)(25, "app-input", 16), h("ngModelChange", function(e) {
        return g(t.newDelegation.startAt, e) || (t.newDelegation.startAt = e), e;
      }), i()(), o(26, "div")(27, "app-input", 17), h("ngModelChange", function(e) {
        return g(t.newDelegation.endAt, e) || (t.newDelegation.endAt = e), e;
      }), i()()()()()()()), a & 2 && (l(5), s("buttonCustomStyle", d(18, A)), l(), s("buttonCustomStyle", d(19, F)), l(9), s("dropdownData", t.userOptions), p("ngModel", t.newDelegation.userId), s("filterDropdown", true)("hasLabel", true)("inputCustomStyle", d(20, b)), l(2), s("dropdownData", t.userOptions), p("ngModel", t.newDelegation.delegateToUserId), s("filterDropdown", true)("hasLabel", true)("inputCustomStyle", d(21, b)), l(8), p("ngModel", t.newDelegation.startAt), s("hasLabel", true)("inputCustomStyle", d(22, b)), l(2), p("ngModel", t.newDelegation.endAt), s("hasLabel", true)("inputCustomStyle", d(23, b)));
    }, dependencies: [w, P, v, O, T, I], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}"] });
  }
  return u;
})();
export { z as DelegationFormComponent };
