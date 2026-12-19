import { b as K } from "./chunk-F6DGBMOA.js";
import { a as q } from "./chunk-GIUKECF7.js";
import { a as G } from "./chunk-QD3HALKH.js";
import { a as Y } from "./chunk-HSK2FYVO.js";
import { a as W } from "./chunk-2B3HLOVS.js";
import { Ib as Q, Ra as Z, _b as X, db as J } from "./chunk-5S4GQOVQ.js";
import { i as U } from "./chunk-TUP6XBKB.js";
import { F as H } from "./chunk-DHALEJER.js";
import { $b as h, Dc as V, Ec as z, Fa as p, Fc as B, G as D, Ga as m, Gd as R, H as T, Jb as E, Kc as N, M as x, Nb as d, Pb as F, Rd as $, Ub as I, Zb as i, _b as r, da as A, dc as C, ea as O, f as v, ga as w, gc as g, ic as c, jd as j, qb as s, r as y, rb as f, v as M, va as L, wc as l, xc as _ } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as S, b as k, k as P } from "./chunk-UD2GZIDF.js";
function ee(o, b) {
  if (o & 1) {
    let e = C();
    i(0, "div", 19)(1, "div", 24), l(2, "Filters"), r(), i(3, "div", 25)(4, "div", 26)(5, "app-input", 27), g("optionSelected", function(t) {
      p(e);
      let a = c();
      return m(a.onTimezoneFilter(t));
    }), r(), i(6, "app-input", 28), g("optionSelected", function(t) {
      p(e);
      let a = c();
      return m(a.onStatusFilter(t));
    }), r()(), i(7, "div", 29)(8, "button", 30), g("click", function() {
      p(e);
      let t = c();
      return m(t.onClearFilters());
    }), h(9, "i", 31), l(10, " Clear All Filters "), r()()()();
  }
  if (o & 2) {
    let e = c();
    s(5), d("hasLabel", true)("dropdownData", e.timezoneOptions), s(), d("hasLabel", true)("dropdownData", e.activeStatusOptions);
  }
}
function te(o, b) {
  o & 1 && (i(0, "div"), h(1, "app-ui-loading"), r());
}
function ne(o, b) {
  if (o & 1) {
    let e = C();
    i(0, "div", 32)(1, "app-ui-empty-state", 33), g("action", function() {
      p(e);
      let t = c();
      return m(t.refresh());
    }), r()();
  }
  if (o & 2) {
    let e = c();
    s(), d("description", e.error);
  }
}
function ie(o, b) {
  if (o & 1) {
    let e = C();
    i(0, "div")(1, "app-ui-empty-state", 34), g("action", function() {
      p(e);
      let t = c();
      return m(t.onCreate());
    }), r()();
  }
}
function ae(o, b) {
  if (o & 1) {
    let e = C();
    i(0, "div", 35)(1, "app-tablev2", 36), g("onViewClick", function(t) {
      p(e);
      let a = c();
      return m(a.onView(t));
    })("onModifyClick", function(t) {
      p(e);
      let a = c();
      return m(a.onEdit(t));
    })("toggleChange", function(t) {
      p(e);
      let a = c();
      return m(a.onToggleActive(t.data, { checked: t.checked }));
    }), r()();
  }
  if (o & 2) {
    let e = c();
    s(), d("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", e.refreshCalendarsPrompt.bind(e))("dialogDeletePrompt", e.deleteCalendarPrompt.bind(e))("onAddFn", e.onCreate.bind(e));
  }
}
var _e = (() => {
  class o {
    slaConfigService;
    toastr;
    router;
    cdr;
    POLLING_INTERVAL_MS = 6e4;
    showFilters = false;
    calendars = [];
    filteredCalendars = [];
    loading = false;
    error = null;
    get totalCalendars() {
      return this.calendars.length;
    }
    get activeCalendars() {
      return this.calendars.filter((e) => e.isActive).length;
    }
    get inactiveCalendars() {
      return this.calendars.filter((e) => !e.isActive).length;
    }
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "Name", property: "name", actualName: "name" }, { displayName: "Timezone", property: "timezone", actualName: "timezone" }, { displayName: "Working Days", property: "workingDaysLabel", actualName: "workingDaysLabel" }, { displayName: "Working Hours", property: "workingHoursLabel", actualName: "workingHoursLabel" }, { displayName: "Active", property: "toggle", actualName: "isActiveToggle" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    rows = 10;
    selectedTimezone = null;
    selectedActiveStatus = null;
    timezoneOptions = [];
    activeStatusOptions = [{ label: "Active", value: "ACTIVE" }, { label: "Inactive", value: "INACTIVE" }];
    sortColumn = null;
    sortDirection = "asc";
    showDeleteDialog = false;
    selectedCalendar = null;
    destroy$ = new v();
    manualRefresh$ = new v();
    filterChange$ = new v();
    constructor(e, n, t, a) {
      this.slaConfigService = e, this.toastr = n, this.router = t, this.cdr = a, this.timezoneOptions = K.map((u) => ({ label: u, value: u }));
    }
    ngOnInit() {
      this.setupPolling();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    setupPolling() {
      T(this.filterChange$, this.manualRefresh$, D(this.POLLING_INTERVAL_MS)).pipe(A(() => this.loadCalendars()), O(this.destroy$)).subscribe(), this.manualRefresh$.next();
    }
    loadCalendars() {
      return this.loading = true, this.error = null, this.cdr.markForCheck(), this.slaConfigService.getAllBusinessCalendars().pipe(w((e) => {
        this.calendars = e, this.applyClientSideFilters(), this.loading = false, this.cdr.markForCheck();
      }), x(() => (this.error = "Failed to load calendars", this.loading = false, this.cdr.markForCheck(), y([]))));
    }
    applyClientSideFilters() {
      let e = [...this.calendars];
      this.selectedTimezone && (e = e.filter((n) => n.timezone === this.selectedTimezone)), this.selectedActiveStatus && (e = e.filter((n) => (n.isActive ? "ACTIVE" : "INACTIVE") === this.selectedActiveStatus)), this.filteredCalendars = e, this.applySorting(), this.syncTableData();
    }
    onTimezoneFilter(e) {
      this.selectedTimezone = e || null, this.applyClientSideFilters();
    }
    onStatusFilter(e) {
      this.selectedActiveStatus = e || null, this.applyClientSideFilters();
    }
    onClearFilters() {
      this.selectedTimezone = null, this.selectedActiveStatus = null, this.applyClientSideFilters();
    }
    onSortColumn(e) {
      this.sortColumn === e ? this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc" : (this.sortColumn = e, this.sortDirection = "asc"), this.applySorting();
    }
    applySorting() {
      this.sortColumn && this.filteredCalendars.sort((e, n) => {
        let t = e[this.sortColumn], a = n[this.sortColumn];
        return typeof t == "string" && (t = t.toLowerCase()), typeof a == "string" && (a = a.toLowerCase()), t < a ? this.sortDirection === "asc" ? -1 : 1 : t > a ? this.sortDirection === "asc" ? 1 : -1 : 0;
      });
    }
    refresh() {
      this.manualRefresh$.next();
    }
    onCreate() {
      this.router.navigate(["/main/sla/config/business-calendars/new"]);
    }
    refreshCalendarsPrompt() {
      return P(this, null, function* () {
        let e = yield M(this.slaConfigService.getAllBusinessCalendars());
        return this.calendars = e || [], this.applyClientSideFilters(), this.tableData;
      });
    }
    deleteCalendarPrompt(e) {
      return P(this, null, function* () {
        try {
          return yield M(this.slaConfigService.deleteBusinessCalendar(e)), yield this.refreshCalendarsPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    onView(e) {
      this.router.navigate(["/main/sla/config/business-calendars", e.id]);
    }
    onEdit(e) {
      this.router.navigate(["/main/sla/config/business-calendars", e.id, "edit"]);
    }
    confirmDelete(e) {
      this.selectedCalendar = e, this.showDeleteDialog = true;
    }
    onDelete() {
      this.selectedCalendar && this.slaConfigService.deleteBusinessCalendar(this.selectedCalendar.id).pipe(w(() => {
        this.manualRefresh$.next(), this.showDeleteDialog = false, this.selectedCalendar = null;
      }), x(() => y(null)), O(this.destroy$)).subscribe();
    }
    onCancelDelete() {
      this.showDeleteDialog = false, this.selectedCalendar = null;
    }
    onToggleActive(e, n) {
      let t = n.checked, a = { name: e.name, timezone: e.timezone, workingDays: e.workingDays, startTime: e.startTime, endTime: e.endTime, isActive: t };
      this.slaConfigService.updateBusinessCalendar(e.id, a).pipe(x(() => (e.isActive = !t, this.cdr.markForCheck(), y(null))), O(this.destroy$)).subscribe();
    }
    formatWorkingDays(e) {
      if (!e || e.length === 0) return "None";
      let n = { MONDAY: "Mon", TUESDAY: "Tue", WEDNESDAY: "Wed", THURSDAY: "Thu", FRIDAY: "Fri", SATURDAY: "Sat", SUNDAY: "Sun" };
      return e.map((t) => n[t] || t).join(", ");
    }
    formatWorkingHours(e, n) {
      return `${e} - ${n}`;
    }
    syncTableData() {
      this.tableData = this.filteredCalendars.map((e) => k(S({}, e), { workingDaysLabel: this.formatWorkingDays(e.workingDays), workingHoursLabel: this.formatWorkingHours(e.startTime, e.endTime), isActiveToggle: e.isActive ? "Yes" : "No", rowToolbar: "vmd" }));
    }
    static \u0275fac = function(n) {
      return new (n || o)(f(W), f(Z), f(U), f(j));
    };
    static \u0275cmp = L({ type: o, selectors: [["app-business-calendar-list"]], standalone: true, features: [N], decls: 48, vars: 13, consts: [[1, "business-calendar-list-container", "ace-list-page"], [1, "business-calendar-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "calendar-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-calendar"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-inactive"], [1, "mdi", "mdi-close-circle-outline"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["class", "mt-1", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Confirm Delete", "primaryButtonLabel", "Delete", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "dropdown", "inputLabel", "Timezone", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Timezones", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], [1, "mt-1"], ["variant", "error", "title", "Error Loading Data", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-calendar", "title", "No Calendars Found", "description", "You haven't created any calendars yet. Create your first calendar to get started.", "actionLabel", "Create Calendar", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"]], template: function(n, t) {
      n & 1 && (i(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), l(4, "Business Calendars"), r()(), i(5, "div", 4)(6, "button", 5), g("click", function() {
        return t.showFilters = !t.showFilters;
      }), h(7, "i", 6), i(8, "span"), l(9, "Filters"), r()(), h(10, "app-breadcrumb"), r()(), i(11, "div", 7)(12, "div", 8)(13, "div", 9)(14, "div", 10), h(15, "i", 11), r(), i(16, "div", 12)(17, "div", 13), l(18, "Total Calendars"), r(), i(19, "div", 14), l(20), r()()(), i(21, "div", 15)(22, "div", 10), h(23, "i", 16), r(), i(24, "div", 12)(25, "div", 13), l(26, "Active"), r(), i(27, "div", 14), l(28), r()()(), i(29, "div", 17)(30, "div", 10), h(31, "i", 18), r(), i(32, "div", 12)(33, "div", 13), l(34, "Inactive"), r(), i(35, "div", 14), l(36), r()()()()(), E(37, ee, 11, 4, "div", 19)(38, te, 2, 0, "div", 20)(39, ne, 2, 1, "div", 21)(40, ie, 2, 0, "div", 20)(41, ae, 2, 9, "div", 22), i(42, "app-ui-modal", 23), B("visibleChange", function(u) {
        return z(t.showDeleteDialog, u) || (t.showDeleteDialog = u), u;
      }), g("primaryAction", function() {
        return t.onDelete();
      })("secondaryAction", function() {
        return t.onCancelDelete();
      }), i(43, "p"), l(44, "Are you sure you want to delete "), i(45, "strong"), l(46), r(), l(47, "?"), r()()()), n & 2 && (s(6), F("active", t.showFilters), s(14), _(t.totalCalendars), s(8), _(t.activeCalendars), s(8), _(t.inactiveCalendars), s(), I(t.showFilters ? 37 : -1), s(), d("ngIf", t.loading && (!t.filteredCalendars || t.filteredCalendars.length === 0)), s(), d("ngIf", t.error && !t.loading), s(), d("ngIf", !t.loading && !t.error && t.filteredCalendars.length === 0), s(), d("ngIf", !t.error), s(), V("visible", t.showDeleteDialog), d("showFooter", true), s(4), _(t.selectedCalendar == null ? null : t.selectedCalendar.name));
    }, dependencies: [$, R, H, J, Q, Y, G, q, X], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:center}@media (max-width: 768px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-inactive[_ngcontent-%COMP%]{border-left-color:#94a3b8}.metric-card.metric-inactive[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#94a3b81f;color:#475569}"], changeDetection: 0 });
  }
  return o;
})();
export { _e as BusinessCalendarListComponent };
