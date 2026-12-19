import { a as le } from "./chunk-GIUKECF7.js";
import { a as oe } from "./chunk-QD3HALKH.js";
import { a as ne } from "./chunk-HSK2FYVO.js";
import { a as x } from "./chunk-WMRSN6BI.js";
import { a as re } from "./chunk-2B3HLOVS.js";
import { Ib as pe, Ra as se, _b as me, db as ce, eb as de } from "./chunk-5S4GQOVQ.js";
import { i as ae } from "./chunk-TUP6XBKB.js";
import { F as ie, h as ee, l as O, r as te } from "./chunk-DHALEJER.js";
import { $b as C, Dc as V, Ec as N, Fa as g, Fc as R, Fd as Q, G as j, Ga as u, Gd as X, H as z, Jb as H, Kc as Y, M as S, Nb as d, O as U, Pb as J, Rd as Z, Ub as q, Zb as r, _b as n, ca as W, da as I, dc as F, ea as P, f as T, ga as M, gc as m, ic as p, jd as K, qb as o, r as w, rb as D, v as E, va as G, wc as c, xc as v, yc as A } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { a as B, b as $, k as L } from "./chunk-UD2GZIDF.js";
function ge(l, b) {
  if (l & 1) {
    let e = F();
    r(0, "div", 22)(1, "div", 33), c(2, "Filters"), n(), r(3, "div", 34)(4, "div", 35), C(5, "app-input", 36), r(6, "app-input", 37), m("optionSelected", function(t) {
      g(e);
      let i = p();
      return u(i.setCalendarFilter(t));
    }), n(), r(7, "app-input", 38), m("optionSelected", function(t) {
      g(e);
      let i = p();
      return u(i.setTypeFilter(t));
    }), n(), r(8, "app-input", 39), m("optionSelected", function(t) {
      let i;
      g(e);
      let s = p();
      return u(s.activeFilterControl.setValue((i = t) !== null && i !== void 0 ? i : null));
    }), n(), r(9, "app-input", 40), m("dateSelected", function(t) {
      g(e);
      let i = p();
      return u(i.startDateControl.setValue(t));
    }), n(), r(10, "app-input", 41), m("dateSelected", function(t) {
      g(e);
      let i = p();
      return u(i.endDateControl.setValue(t));
    }), n()(), r(11, "div", 42)(12, "button", 43), m("click", function() {
      g(e);
      let t = p();
      return u(t.onClearFilters());
    }), C(13, "i", 44), c(14, " Clear All Filters "), n()()()();
  }
  if (l & 2) {
    let e = p();
    o(5), d("hasLabel", true)("formControl", e.searchControl), o(), d("hasLabel", true)("dropdownData", e.calendarOptions), o(), d("hasLabel", true)("dropdownData", e.typeOptions), o(), d("hasLabel", true)("dropdownData", e.activeOptions), o(), d("hasLabel", true), o(), d("hasLabel", true);
  }
}
function ue(l, b) {
  l & 1 && C(0, "app-ui-loading");
}
function fe(l, b) {
  if (l & 1) {
    let e = F();
    r(0, "app-ui-empty-state", 45), m("action", function() {
      g(e);
      let t = p();
      return u(t.onRefresh());
    }), n();
  }
  if (l & 2) {
    let e = p();
    d("description", e.error);
  }
}
function _e(l, b) {
  if (l & 1) {
    let e = F();
    r(0, "app-ui-empty-state", 46), m("action", function() {
      g(e);
      let t = p();
      return u(t.onCreate());
    }), n();
  }
}
function Ce(l, b) {
  if (l & 1) {
    let e = F();
    r(0, "div", 47)(1, "app-tablev2", 48), m("onViewClick", function(t) {
      g(e);
      let i = p();
      return u(i.onView(t));
    })("onModifyClick", function(t) {
      g(e);
      let i = p();
      return u(i.onEdit(t));
    })("toggleChange", function(t) {
      g(e);
      let i = p();
      return u(i.onToggleActive(t.data, { checked: t.checked }));
    }), n()();
  }
  if (l & 2) {
    let e = p();
    o(), d("tblData", e.tableData)("tblHeader", e.tableHeader)("loading", e.loading)("canRefresh", true)("canExport", true)("hasAdd", true)("refreshData", e.refreshHolidaysPrompt.bind(e))("dialogDeletePrompt", e.deleteHolidayPrompt.bind(e))("onAddFn", e.onCreate.bind(e));
  }
}
function be(l, b) {
  if (l & 1 && (r(0, "li"), c(1), n()), l & 2) {
    let e = b.$implicit;
    o(), v(e);
  }
}
function ye(l, b) {
  if (l & 1 && (r(0, "div", 49)(1, "h4"), c(2, "Validation Errors:"), n(), r(3, "ul", 50), H(4, be, 2, 1, "li", 51), n()()), l & 2) {
    let e = p();
    o(4), d("ngForOf", e.importErrors);
  }
}
function ve(l, b) {
  if (l & 1 && (r(0, "div", 47)(1, "h4"), c(2), n(), r(3, "p"), c(4, "Ready to import."), n()()), l & 2) {
    let e = p();
    o(2), A("Preview (", e.importPreviewData.length, " items)");
  }
}
var Ae = (() => {
  class l {
    slaConfigService;
    toastr;
    router;
    cdr;
    aceActionBtnStyle = { height: "32px", border: "1px solid var(--primary-light-1, #3333ff)", background: "transparent", color: "var(--color-primary, #3333ff)", borderRadius: "999px", padding: "0 0.85rem", fontSize: "13px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", transition: "all 0.18s ease", whiteSpace: "nowrap" };
    POLLING_INTERVAL_MS = 6e4;
    SEARCH_DEBOUNCE_MS = 300;
    holidays = [];
    filteredHolidays = [];
    businessCalendars = [];
    loading = false;
    error = null;
    get totalHolidays() {
      return this.holidays.length;
    }
    get activeHolidays() {
      return this.holidays.filter((e) => e.isActive).length;
    }
    get recurringHolidays() {
      return this.holidays.filter((e) => e.type === x.RECURRING).length;
    }
    get oneTimeHolidays() {
      return this.holidays.filter((e) => e.type === x.ONE_TIME).length;
    }
    loadGrid = true;
    tableData = [];
    tableHeader = [{ displayName: "Name", property: "name", actualName: "name" }, { displayName: "Date", property: "dateLabel", actualName: "dateLabel" }, { displayName: "Calendar", property: "calendarName", actualName: "calendarName" }, { displayName: "Type", property: "typeLabel", actualName: "typeLabel" }, { displayName: "Active", property: "toggle", actualName: "isActiveToggle" }, { displayName: "Action", property: "tblAction", actualName: "action", width: "120px" }];
    rows = 50;
    totalRecords = 0;
    searchControl = new O("");
    calendarFilterControl = new O(null);
    typeFilterControl = new O(null);
    activeFilterControl = new O(null);
    startDateControl = new O(null);
    endDateControl = new O(null);
    calendarOptions = [];
    typeOptions = [{ label: "All Types", value: null }, { label: "Recurring", value: x.RECURRING }, { label: "One-time", value: x.ONE_TIME }];
    activeOptions = [{ label: "All Status", value: null }, { label: "Active", value: "true" }, { label: "Inactive", value: "false" }];
    showImportDialog = false;
    importFile = null;
    importPreviewData = [];
    importErrors = [];
    importing = false;
    showDeactivateModal = false;
    holidayToDeactivate = null;
    filtersCollapsed = true;
    HolidayType = x;
    destroy$ = new T();
    refresh$ = new T();
    constructor(e, a, t, i) {
      this.slaConfigService = e, this.toastr = a, this.router = t, this.cdr = i;
    }
    ngOnInit() {
      this.loadBusinessCalendars(), this.setupFilters(), this.setupPolling();
    }
    ngOnDestroy() {
      this.destroy$.next(), this.destroy$.complete();
    }
    loadBusinessCalendars() {
      this.slaConfigService.getAllBusinessCalendars().pipe(M((e) => {
        this.businessCalendars = e, this.calendarOptions = [{ label: "All Calendars", value: null }, ...e.map((a) => ({ label: a.name, value: a.id }))], this.cdr.markForCheck();
      }), S(() => (this.toastr.error("Failed to load business calendars"), w([]))), P(this.destroy$)).subscribe();
    }
    setupFilters() {
      z(this.searchControl.valueChanges.pipe(U(this.SEARCH_DEBOUNCE_MS)), this.calendarFilterControl.valueChanges, this.typeFilterControl.valueChanges, this.activeFilterControl.valueChanges, this.startDateControl.valueChanges, this.endDateControl.valueChanges, this.refresh$.pipe(W(null))).pipe(I(() => this.loadHolidays()), P(this.destroy$)).subscribe();
    }
    setupPolling() {
      j(this.POLLING_INTERVAL_MS).pipe(I(() => this.loadHolidays()), P(this.destroy$)).subscribe();
    }
    loadHolidays() {
      return this.loading = true, this.error = null, this.cdr.markForCheck(), this.slaConfigService.getAllHolidays().pipe(M((e) => {
        this.holidays = e, this.applyFilters(), this.loading = false, this.cdr.markForCheck();
      }), S(() => (this.error = "Failed to load holidays. Please try again.", this.loading = false, this.cdr.markForCheck(), w([]))));
    }
    applyFilters() {
      let e = [...this.holidays], a = this.searchControl.value?.toLowerCase() || "";
      a && (e = e.filter((h) => h.name.toLowerCase().includes(a)));
      let t = this.calendarFilterControl.value;
      t && (e = e.filter((h) => h.businessCalendarId === t));
      let i = this.typeFilterControl.value;
      i && (e = e.filter((h) => h.type === i));
      let s = this.activeFilterControl.value;
      if (s !== null) {
        let h = s === "true";
        e = e.filter((f) => f.isActive === h);
      }
      let y = this.startDateControl.value, _ = this.endDateControl.value;
      (y || _) && (e = e.filter((h) => {
        let f = new Date(h.date);
        return !(y && f < y || _ && f > _);
      })), this.filteredHolidays = e, this.totalRecords = e.length, this.syncTableData();
    }
    onRefresh() {
      this.refresh$.next();
    }
    onClearFilters() {
      this.searchControl.setValue(""), this.calendarFilterControl.setValue(null), this.typeFilterControl.setValue(null), this.activeFilterControl.setValue(null), this.startDateControl.setValue(null), this.endDateControl.setValue(null);
    }
    setCalendarFilter(e) {
      this.calendarFilterControl.setValue(e != null ? Number(e) : null);
    }
    setTypeFilter(e) {
      this.typeFilterControl.setValue(e ?? null);
    }
    toggleFilters() {
      this.filtersCollapsed = !this.filtersCollapsed;
    }
    get hasActiveFilters() {
      return !!(this.searchControl.value || this.calendarFilterControl.value !== null || this.typeFilterControl.value !== null || this.activeFilterControl.value !== null || this.startDateControl.value || this.endDateControl.value);
    }
    get activeFilterCount() {
      let e = 0;
      return this.searchControl.value && e++, this.calendarFilterControl.value !== null && e++, this.typeFilterControl.value !== null && e++, this.activeFilterControl.value !== null && e++, this.startDateControl.value && e++, this.endDateControl.value && e++, e;
    }
    onCreate() {
      this.router.navigate(["/main/sla/config/holidays/new"]);
    }
    refreshHolidaysPrompt() {
      return L(this, null, function* () {
        let e = yield E(this.slaConfigService.getAllHolidays());
        return this.holidays = e || [], this.applyFilters(), this.tableData;
      });
    }
    deleteHolidayPrompt(e) {
      return L(this, null, function* () {
        try {
          return yield E(this.slaConfigService.deleteHoliday(e)), yield this.refreshHolidaysPrompt(), true;
        } catch {
          return false;
        }
      });
    }
    onView(e) {
      this.router.navigate(["/main/sla/config/holidays", e.id]);
    }
    onEdit(e) {
      this.router.navigate(["/main/sla/config/holidays", e.id, "edit"]);
    }
    onToggleActive(e, a) {
      let t = a.checked;
      t ? this.updateHolidayStatus(e, t) : (this.holidayToDeactivate = e, this.showDeactivateModal = true, setTimeout(() => {
        e.isActive = !t, this.cdr.markForCheck();
      }, 0));
    }
    confirmDeactivate() {
      this.holidayToDeactivate && (this.updateHolidayStatus(this.holidayToDeactivate, false), this.showDeactivateModal = false, this.holidayToDeactivate = null);
    }
    cancelDeactivate() {
      this.holidayToDeactivate && (this.holidayToDeactivate.isActive = true, this.cdr.markForCheck()), this.showDeactivateModal = false, this.holidayToDeactivate = null;
    }
    updateHolidayStatus(e, a) {
      let t = { name: e.name, date: e.date, businessCalendarId: e.businessCalendarId, type: e.type, isActive: a, description: e.description };
      this.slaConfigService.updateHoliday(e.id, t).pipe(M(() => {
        this.toastr.success(`Holiday ${a ? "activated" : "deactivated"} successfully`), e.isActive = a, this.cdr.markForCheck();
      }), S(() => (this.toastr.error("Failed to update holiday status"), e.isActive = !a, this.cdr.markForCheck(), w(null))), P(this.destroy$)).subscribe();
    }
    onOpenImportDialog() {
      this.showImportDialog = true, this.importFile = null, this.importPreviewData = [], this.importErrors = [];
    }
    onFileSelect(e) {
      let t = e.target.files?.[0];
      if (!t) return;
      this.importFile = t, this.importErrors = [], this.importPreviewData = [];
      let i = new FileReader();
      i.onload = (s) => {
        try {
          let y = s.target.result;
          t.name.endsWith(".json") ? this.parseJsonFile(y) : t.name.endsWith(".csv") ? this.parseCsvFile(y) : this.importErrors.push("Unsupported file format. Please upload a CSV or JSON file."), this.cdr.markForCheck();
        } catch {
          this.importErrors.push("Failed to parse file. Please check the file format."), this.cdr.markForCheck();
        }
      }, i.readAsText(t);
    }
    parseJsonFile(e) {
      try {
        let a = JSON.parse(e);
        if (!Array.isArray(a)) {
          this.importErrors.push("JSON file must contain an array of holidays.");
          return;
        }
        this.importPreviewData = a.map((t, i) => {
          let s = this.validateHolidayData(t, i);
          return s.length > 0 && this.importErrors.push(...s), t;
        });
      } catch {
        this.importErrors.push("Invalid JSON format.");
      }
    }
    parseCsvFile(e) {
      let a = e.split(`
`).filter((i) => i.trim());
      if (a.length < 2) {
        this.importErrors.push("CSV file must contain a header row and data.");
        return;
      }
      let t = a[0].split(",").map((i) => i.trim());
      this.importPreviewData = a.slice(1).map((i, s) => {
        let y = i.split(",").map((f) => f.trim()), _ = {};
        t.forEach((f, he) => {
          let k = y[he];
          f === "calendarId" ? _.businessCalendarId = parseInt(k, 10) : f === "isActive" ? _.isActive = k.toLowerCase() === "true" : f === "type" ? _.type = k : _[f] = k;
        });
        let h = this.validateHolidayData(_, s + 1);
        return h.length > 0 && this.importErrors.push(...h), _;
      });
    }
    validateHolidayData(e, a) {
      let t = [], i = `Row ${a + 1}`;
      return e.name || t.push(`${i}: Name is required.`), e.date || t.push(`${i}: Date is required.`), e.businessCalendarId || t.push(`${i}: Calendar ID is required.`), t;
    }
    onImport() {
      this.importErrors.length > 0 || (this.importing = true, this.slaConfigService.importHolidays(this.importPreviewData).pipe(M((e) => {
        this.toastr.success(`Imported ${e.length} holidays`), this.showImportDialog = false, this.onRefresh();
      }), S(() => (this.toastr.error("Import failed"), w(null))), M(() => {
        this.importing = false, this.cdr.markForCheck();
      }), P(this.destroy$)).subscribe());
    }
    onCloseImportDialog() {
      this.showImportDialog = false;
    }
    formatDate(e) {
      return new Date(e).toLocaleDateString();
    }
    getCalendarName(e) {
      return this.businessCalendars.find((a) => a.id === e)?.name || "Unknown";
    }
    getTypeLabel(e) {
      return e === x.RECURRING ? "Recurring" : "One-time";
    }
    syncTableData() {
      this.tableData = this.filteredHolidays.map((e) => $(B({}, e), { dateLabel: this.formatDate(e.date), calendarName: this.getCalendarName(e.businessCalendarId), typeLabel: this.getTypeLabel(e.type), isActiveToggle: e.isActive ? "Yes" : "No", rowToolbar: "vmd" }));
    }
    static \u0275fac = function(a) {
      return new (a || l)(D(re), D(se), D(ae), D(K));
    };
    static \u0275cmp = G({ type: l, selectors: [["app-holiday-list"]], standalone: true, features: [Y], decls: 64, vars: 21, consts: [[1, "holiday-list-container", "ace-list-page"], [1, "holiday-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "holiday-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["type", "button", 1, "ace-filter-chip", 3, "click"], [1, "mdi", "mdi-tune"], ["buttonType", "button", "buttonText", "Import", "btnIcon", "mdi mdi-upload", 3, "btnClick", "buttonCustomStyle"], [1, "section-card", "metrics-section"], [1, "metrics-grid"], [1, "metric-card", "metric-total"], [1, "metric-icon"], [1, "mdi", "mdi-calendar"], [1, "metric-body"], [1, "metric-label"], [1, "metric-value"], [1, "metric-card", "metric-active"], [1, "mdi", "mdi-check-circle-outline"], [1, "metric-card", "metric-recurring"], [1, "mdi", "mdi-refresh"], [1, "metric-card", "metric-one-time"], [1, "mdi", "mdi-calendar-plus"], [1, "section-container", "ace-template-container", "ace-filter-section"], [4, "ngIf"], ["variant", "error", "title", "Error Loading Holidays", "actionLabel", "Retry", 3, "description", "action", 4, "ngIf"], ["icon", "mdi mdi-calendar-plus", "title", "No Holidays Found", "description", "Get started by creating your first holiday.", "actionLabel", "Create Holiday", "actionIcon", "mdi mdi-plus", 3, "action", 4, "ngIf"], ["class", "mt-3", 4, "ngIf"], ["title", "Import Holidays", "primaryButtonLabel", "Import", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter", "primaryButtonDisabled"], [1, "import-dialog-content"], [1, "mb-3"], ["type", "file", "accept", ".csv,.json", 3, "change"], ["class", "import-errors mt-3", 4, "ngIf"], ["title", "Confirm Deactivation", "primaryButtonLabel", "Deactivate", "secondaryButtonLabel", "Cancel", 3, "visibleChange", "primaryAction", "secondaryAction", "visible", "showFooter"], [1, "section-title"], [1, "section-content", "ace-template-container__body"], [1, "ace-filter-grid"], ["inputType", "text", "inputLabel", "Search", "inputPlaceholder", "Search by name...", 3, "hasLabel", "formControl"], ["inputType", "dropdown", "inputLabel", "Business Calendar", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Calendars", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Type", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Types", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "dropdown", "inputLabel", "Status", "dropdownOptionId", "value", "dropdownOptionValue", "label", "inputPlaceholder", "All Status", 3, "optionSelected", "hasLabel", "dropdownData"], ["inputType", "date", "inputLabel", "Start Date", "inputPlaceholder", "Select start date", 3, "dateSelected", "hasLabel"], ["inputType", "date", "inputLabel", "End Date", "inputPlaceholder", "Select end date", 3, "dateSelected", "hasLabel"], [1, "ace-filter-actions"], ["type", "button", 1, "ace-filter-clear-btn", 3, "click"], [1, "mdi", "mdi-filter-remove-outline"], ["variant", "error", "title", "Error Loading Holidays", "actionLabel", "Retry", 3, "action", "description"], ["icon", "mdi mdi-calendar-plus", "title", "No Holidays Found", "description", "Get started by creating your first holiday.", "actionLabel", "Create Holiday", "actionIcon", "mdi mdi-plus", 3, "action"], [1, "mt-3"], ["dataKey", "id", "tblToolbar", "vmd", 3, "onViewClick", "onModifyClick", "toggleChange", "tblData", "tblHeader", "loading", "canRefresh", "canExport", "hasAdd", "refreshData", "dialogDeletePrompt", "onAddFn"], [1, "import-errors", "mt-3"], [1, "m-0", "pl-3"], [4, "ngFor", "ngForOf"]], template: function(a, t) {
      a & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3), c(4, "Holidays"), n()(), r(5, "div", 4)(6, "button", 5), m("click", function() {
        return t.toggleFilters();
      }), C(7, "i", 6), r(8, "span"), c(9), n()(), r(10, "app-button", 7), m("btnClick", function() {
        return t.onOpenImportDialog();
      }), n(), C(11, "app-breadcrumb"), n()(), r(12, "div", 8)(13, "div", 9)(14, "div", 10)(15, "div", 11), C(16, "i", 12), n(), r(17, "div", 13)(18, "div", 14), c(19, "Total Holidays"), n(), r(20, "div", 15), c(21), n()()(), r(22, "div", 16)(23, "div", 11), C(24, "i", 17), n(), r(25, "div", 13)(26, "div", 14), c(27, "Active"), n(), r(28, "div", 15), c(29), n()()(), r(30, "div", 18)(31, "div", 11), C(32, "i", 19), n(), r(33, "div", 13)(34, "div", 14), c(35, "Recurring"), n(), r(36, "div", 15), c(37), n()()(), r(38, "div", 20)(39, "div", 11), C(40, "i", 21), n(), r(41, "div", 13)(42, "div", 14), c(43, "One-Time"), n(), r(44, "div", 15), c(45), n()()()()(), H(46, ge, 15, 10, "div", 22)(47, ue, 1, 0, "app-ui-loading", 23)(48, fe, 1, 1, "app-ui-empty-state", 24)(49, _e, 1, 0, "app-ui-empty-state", 25)(50, Ce, 2, 9, "div", 26), r(51, "app-ui-modal", 27), R("visibleChange", function(s) {
        return N(t.showImportDialog, s) || (t.showImportDialog = s), s;
      }), m("primaryAction", function() {
        return t.onImport();
      })("secondaryAction", function() {
        return t.onCloseImportDialog();
      }), r(52, "div", 28)(53, "p", 29), c(54, "Upload a CSV or JSON file containing holiday data."), n(), r(55, "input", 30), m("change", function(s) {
        return t.onFileSelect(s);
      }), n(), H(56, ye, 5, 1, "div", 31)(57, ve, 5, 1, "div", 26), n()(), r(58, "app-ui-modal", 32), R("visibleChange", function(s) {
        return N(t.showDeactivateModal, s) || (t.showDeactivateModal = s), s;
      }), m("primaryAction", function() {
        return t.confirmDeactivate();
      })("secondaryAction", function() {
        return t.cancelDeactivate();
      }), r(59, "p"), c(60, "Are you sure you want to deactivate "), r(61, "strong"), c(62), n(), c(63, "?"), n()()()), a & 2 && (o(6), J("active", !t.filtersCollapsed), o(3), A("Filters", t.activeFilterCount > 0 ? " (" + t.activeFilterCount + ")" : "", ""), o(), d("buttonCustomStyle", t.aceActionBtnStyle), o(11), v(t.totalHolidays), o(8), v(t.activeHolidays), o(8), v(t.recurringHolidays), o(8), v(t.oneTimeHolidays), o(), q(t.filtersCollapsed ? -1 : 46), o(), d("ngIf", t.loading && t.filteredHolidays.length === 0), o(), d("ngIf", t.error && !t.loading), o(), d("ngIf", !t.loading && !t.error && t.filteredHolidays.length === 0), o(), d("ngIf", !t.error), o(), V("visible", t.showImportDialog), d("showFooter", true)("primaryButtonDisabled", t.importing || t.importErrors.length > 0 || t.importPreviewData.length === 0), o(5), d("ngIf", t.importErrors.length > 0), o(), d("ngIf", t.importPreviewData.length > 0 && t.importErrors.length === 0), o(), V("visible", t.showDeactivateModal), d("showFooter", true), o(4), v(t.holidayToDeactivate == null ? null : t.holidayToDeactivate.name));
    }, dependencies: [Z, Q, X, ie, ee, te, ce, de, pe, ne, oe, le, me], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}.ace-filter-chip[_ngcontent-%COMP%]{height:24px;border:none;background:transparent;color:var(--label-color);border-radius:999px;padding:0 .6rem;font-size:13px;font-weight:500;display:inline-flex;align-items:center;gap:.35rem;cursor:pointer;transition:all .18s ease;position:relative;top:1px}.ace-filter-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px;color:var(--label-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover{background:var(--bs-tertiary-bg);color:var(--ace-title-color)}.ace-filter-chip[_ngcontent-%COMP%]:hover   i[_ngcontent-%COMP%]{color:var(--ace-title-color)}.ace-filter-chip.active[_ngcontent-%COMP%]{background:transparent;color:var(--primary-light-1, #3333ff);font-weight:600}.ace-filter-chip.active[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--primary-light-1, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]{height:32px;border:1px solid var(--primary-light-1, #3333ff);background:transparent;color:var(--color-primary, #3333ff);border-radius:999px;padding:0 .85rem;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:.4rem;cursor:pointer;transition:all .18s ease}.ace-action-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:13px}.ace-action-btn[_ngcontent-%COMP%]:hover:not(:disabled){background:#3333ff14;border-color:var(--color-primary, #3333ff)}.ace-action-btn[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.ace-filter-section[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_aceFilterSlide .18s ease-out;margin-bottom:0}.ace-filter-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;align-items:end}.filter-badge-inline[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;background:var(--primary-light-1, #3333ff);color:#fff;border-radius:50%;width:16px;height:16px;font-size:.65rem;font-weight:700;margin-left:.1rem;flex-shrink:0}.ace-filter-toggles[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1.5rem;margin-top:.85rem;flex-wrap:wrap}.ace-check-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;cursor:pointer;font-size:.875rem;color:var(--label-color);-webkit-user-select:none;user-select:none}.ace-check-label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{line-height:1}.ace-filter-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;margin-top:.75rem}.ace-filter-clear-btn[_ngcontent-%COMP%]{border:1px solid var(--grid-rows-border, #d7dbea);background:var(--ace-card-bg, #fff);color:var(--primary-light-1, #3333ff);border-radius:.5rem;padding:.45rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s ease,border-color .2s ease}.ace-filter-clear-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{font-size:12px}.ace-filter-clear-btn[_ngcontent-%COMP%]:hover{background:var(--primary-light-2, #ebebff);border-color:var(--color-primary, #3333ff)}.ace-filter-clear-btn[_ngcontent-%COMP%]:disabled{opacity:.45;cursor:not-allowed}@keyframes _ngcontent-%COMP%_aceFilterSlide{0%{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media (max-width: 991px){.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width: 575px){.ace-filter-chip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .ace-action-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:none}.ace-filter-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.ace-filter-actions[_ngcontent-%COMP%]{justify-content:stretch}.ace-filter-clear-btn[_ngcontent-%COMP%]{width:100%}}.metrics-section[_ngcontent-%COMP%]{padding:1rem 1.5rem}.metrics-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;align-items:center}@media (max-width: 992px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media (max-width: 480px){.metrics-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.metric-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;padding:.5rem 0 .5rem 1.25rem;border-left:4px solid transparent}.metric-card[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0}.metric-card[_ngcontent-%COMP%]   .metric-body[_ngcontent-%COMP%]{flex:1;min-width:0}.metric-card[_ngcontent-%COMP%]   .metric-label[_ngcontent-%COMP%]{font-size:.78rem;font-weight:500;color:var(--label-color, #6f8199);text-transform:uppercase;letter-spacing:.04em}.metric-card[_ngcontent-%COMP%]   .metric-value[_ngcontent-%COMP%]{font-size:1.75rem;font-weight:700;line-height:1.2;color:var(--ace-title-color)}.metric-card.metric-total[_ngcontent-%COMP%]{border-left-color:#6366f1}.metric-card.metric-total[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#6366f11f;color:#6366f1}.metric-card.metric-active[_ngcontent-%COMP%]{border-left-color:#22c55e}.metric-card.metric-active[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#22c55e1f;color:#16a34a}.metric-card.metric-recurring[_ngcontent-%COMP%]{border-left-color:#0ea5e9}.metric-card.metric-recurring[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#0ea5e91f;color:#0284c7}.metric-card.metric-one-time[_ngcontent-%COMP%]{border-left-color:#8b5cf6}.metric-card.metric-one-time[_ngcontent-%COMP%]   .metric-icon[_ngcontent-%COMP%]{background:#8b5cf61f;color:#7c3aed}"], changeDetection: 0 });
  }
  return l;
})();
export { Ae as HolidayListComponent };
