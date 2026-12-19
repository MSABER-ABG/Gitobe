import { a as p } from "./chunk-WMRSN6BI.js";
import { a as v } from "./chunk-2B3HLOVS.js";
import { Ra as x, Xa as w, _b as k, db as S, nc as N } from "./chunk-5S4GQOVQ.js";
import { i as M } from "./chunk-TUP6XBKB.js";
import "./chunk-DHALEJER.js";
import { $b as d, Kc as O, Nb as u, Rd as P, Zb as c, _b as l, jd as _, qb as C, rb as r, v as b, va as f, wc as y } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as g, b as h, k as m } from "./chunk-UD2GZIDF.js";
var F = (() => {
  class i {
    availabilityService;
    slaConfigService;
    toastr;
    cdr;
    router;
    sharedService;
    holidays = [];
    allHolidaysCache = [];
    defaultTenantId = localStorage.getItem("tenantId") || "DEFAULT_TENANT";
    loading = false;
    searchTerm = "";
    rows = 5;
    first = 0;
    totalRecords = 0;
    lastSortedColumn = "";
    sortOrder = "DESC";
    showTable = false;
    calendars = [];
    tblHeader = [{ displayName: "Holiday Name", property: "name", actualName: "name" }, { displayName: "Date", property: "date", actualName: "date" }, { displayName: "Status", property: "isActive", actualName: "isActive", displayFn: (e) => e ? "Active" : "Inactive" }, { displayName: "Type", property: "type", actualName: "type" }, { displayName: "Calendar", property: "businessCalendarName", actualName: "businessCalendarName" }, { displayName: "Created By", property: "createdBy", actualName: "createdBy" }, { displayName: "Created Date", property: "createdAt", actualName: "createdAt" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "100px" }];
    constructor(e, t, a, o, s, n) {
      this.availabilityService = e, this.slaConfigService = t, this.toastr = a, this.cdr = o, this.router = s, this.sharedService = n;
    }
    ngOnInit() {
      this.loadCalendars(), this.loadHolidays();
    }
    loadCalendars() {
      this.slaConfigService.getAllBusinessCalendars().subscribe({ next: (e) => {
        this.calendars = e || [], this.allHolidaysCache.length > 0 && this.filterAndSortHolidays();
      }, error: (e) => console.error("Failed to load calendars", e) });
    }
    NavigateToAdd() {
      this.router.navigate(["/main/availability/organization/create"]);
    }
    loadHolidays(e = true) {
      if (!e && this.allHolidaysCache.length > 0) {
        this.filterAndSortHolidays();
        return;
      }
      this.sharedService.isLoading.next(true), this.slaConfigService.getAllHolidays().subscribe({ next: (t) => {
        this.allHolidaysCache = t || [], this.filterAndSortHolidays(), this.sharedService.isLoading.next(false), this.cdr.detectChanges();
      }, error: (t) => {
        console.error("Failed to load holidays", t), this.sharedService.isLoading.next(false), this.holidays = [], this.showTable = false, this.cdr.detectChanges();
      } });
    }
    deleteHolidayPrompt(e) {
      return m(this, null, function* () {
        let t = Number(e);
        if (isNaN(t)) throw this.toastr.error("Invalid holiday ID"), new Error("Invalid holiday ID");
        yield b(this.slaConfigService.deleteHoliday(t)), this.toastr.success("Holiday deleted successfully");
      });
    }
    refreshHolidays() {
      return this.loadHolidays(), Promise.resolve();
    }
    sort(e) {
      this.lastSortedColumn === e && (this.sortOrder = this.sortOrder === "ASC" ? "DESC" : "ASC"), this.lastSortedColumn = e, this.loadHolidays();
    }
    filterAndSortHolidays() {
      let e = [...this.allHolidaysCache];
      this.searchTerm && (e = e.filter((t) => t.name.toLowerCase().includes(this.searchTerm.toLowerCase()))), this.lastSortedColumn && e.sort((t, a) => {
        let o = t[this.lastSortedColumn], s = a[this.lastSortedColumn], n = 0;
        return o < s && (n = -1), o > s && (n = 1), this.sortOrder === "ASC" ? n : -n;
      }), this.holidays = e.map((t) => {
        let a = this.calendars.find((o) => o.id === t.businessCalendarId);
        return h(g({}, t), { type: t.type === p.RECURRING ? "Recurring" : t.type === p.ONE_TIME ? "One Time" : t.type, businessCalendarName: a ? a.name : t.businessCalendarName || t.businessCalendarId });
      }), this.totalRecords = e.length, this.showTable = this.totalRecords > 0, this.cdr.detectChanges();
    }
    applyFilter(e) {
      this.searchTerm = e.target.value.trim().toLowerCase(), this.first = 0, this.loadHolidays(false);
    }
    pageChange(e) {
      this.rows = e.rows, this.first = e.first, this.loadHolidays(false);
    }
    static \u0275fac = function(t) {
      return new (t || i)(r(N), r(v), r(x), r(_), r(M), r(w));
    };
    static \u0275cmp = f({ type: i, selectors: [["app-organization-calendar"]], standalone: true, features: [O], decls: 9, vars: 8, consts: [[1, "ace-list-page"], [1, "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "ace-list-title"], [1, "ace-list-actions"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "d", 3, "tblData", "tblHeader", "loading", "canRefresh", "hasAdd", "onAddFn", "refreshData", "dialogDeletePrompt"]], template: function(t, a) {
      t & 1 && (c(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), y(4, "Organization Holidays"), l()(), c(5, "div", 4), d(6, "app-breadcrumb"), l()(), c(7, "div", 5), d(8, "app-tablev2", 6), l()()), t & 2 && (C(8), u("tblData", a.holidays)("tblHeader", a.tblHeader)("loading", a.loading)("canRefresh", true)("hasAdd", true)("onAddFn", a.NavigateToAdd.bind(a))("refreshData", a.refreshHolidays.bind(a))("dialogDeletePrompt", a.deleteHolidayPrompt.bind(a)));
    }, dependencies: [P, k, S], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}"] });
  }
  return i;
})();
export { F as OrganizationCalendarComponent };
